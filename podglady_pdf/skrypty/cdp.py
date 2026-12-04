"""Minimal Chrome DevTools Protocol driver for scripted screenshots and PDF printing.

Launches the locally installed Google Chrome in headless mode with a throwaway
profile, so the user's own browser profile is never touched.
"""
import base64
import json
import subprocess
import time
import urllib.request

import websocket

CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"


class Browser:
    """A headless Chrome page controlled over the DevTools Protocol.

    Parameters
    ----------
    profile_dir : str
        Directory for the temporary Chrome profile.
    port : int
        Remote debugging port.
    width, height : int
        Viewport size in CSS pixels.
    scale : float
        Device scale factor (2 gives sharp screenshots).
    """

    def __init__(self, profile_dir, port=9333, width=1280, height=800, scale=2):
        self.proc = subprocess.Popen(
            [CHROME, "--headless=new", f"--remote-debugging-port={port}", f"--user-data-dir={profile_dir}",
             "--remote-allow-origins=*", "--hide-scrollbars", "--no-first-run", "--no-default-browser-check",
             f"--window-size={width},{height}"],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        ws_url = self._wait_for_page(port)
        self.ws = websocket.create_connection(ws_url, timeout=120)
        self.msg_id = 0
        self.send("Page.enable")
        self.send("Runtime.enable")
        self.send("Network.enable")
        self.send("Network.setCacheDisabled", {"cacheDisabled": True})
        self.width, self.height = width, height
        self.send("Emulation.setDeviceMetricsOverride",
                  {"width": width, "height": height, "deviceScaleFactor": scale, "mobile": False})

    @staticmethod
    def _wait_for_page(port):
        """Return the WebSocket URL of the first page target, waiting for Chrome to start."""
        for _ in range(100):
            try:
                with urllib.request.urlopen(f"http://127.0.0.1:{port}/json") as resp:
                    pages = [t for t in json.load(resp) if t["type"] == "page"]
                if pages:
                    return pages[0]["webSocketDebuggerUrl"]
            except OSError:
                pass
            time.sleep(0.2)
        raise RuntimeError("Chrome did not start")

    def send(self, method, params=None):
        """Send a DevTools command and return its result, skipping unrelated events.

        Raises
        ------
        RuntimeError
            If Chrome reports an error for the command.
        """
        self.msg_id += 1
        my_id = self.msg_id
        self.ws.send(json.dumps({"id": my_id, "method": method, "params": params or {}}))
        while True:
            msg = json.loads(self.ws.recv())
            if msg.get("id") == my_id:
                if "error" in msg:
                    raise RuntimeError(f"{method}: {msg['error']}")
                return msg.get("result", {})

    def eval(self, expression):
        """Evaluate JavaScript in the page (promises are awaited) and return the value."""
        result = self.send("Runtime.evaluate",
                           {"expression": expression, "awaitPromise": True, "returnByValue": True})
        if "exceptionDetails" in result:
            raise RuntimeError(f"JS error: {result['exceptionDetails']}\n{expression[:300]}")
        return result["result"].get("value")

    def goto(self, url, settle=2.5):
        """Navigate to a URL and wait for the page and its CDN assets to settle."""
        self.send("Page.navigate", {"url": url})
        for _ in range(100):
            time.sleep(0.2)
            if self.eval("document.readyState") == "complete":
                break
        time.sleep(settle)

    def wait_for(self, expression, timeout=30):
        """Poll until a JavaScript expression becomes truthy.

        Raises
        ------
        TimeoutError
            If the condition is not met within ``timeout`` seconds.
        """
        end = time.time() + timeout
        while time.time() < end:
            if self.eval(expression):
                return
            time.sleep(0.25)
        raise TimeoutError(expression)

    def _rect(self, element_js, scroll=True):
        """Return the document-relative rectangle of the element given by a JS expression."""
        return self.eval(f"""(() => {{
            const el = {element_js};
            if (!el) throw new Error('element not found: ' + {json.dumps(element_js)});
            {"el.scrollIntoView({block: 'center'});" if scroll else ""}
            const r = el.getBoundingClientRect();
            return {{x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height,
                     vx: r.left + r.width / 2, vy: r.top + r.height / 2}};
        }})()""")

    def click(self, element_js, pause=0.4):
        """Click the centre of an element with real mouse events (pointer events included)."""
        r = self._rect(element_js)
        time.sleep(0.15)
        r = self._rect(element_js, scroll=False)
        for kind in ("mouseMoved", "mousePressed", "mouseReleased"):
            self.send("Input.dispatchMouseEvent",
                      {"type": kind, "x": r["vx"], "y": r["vy"], "button": "left", "clickCount": 1})
        time.sleep(pause)

    def screenshot(self, path, element_js=None, pad=12):
        """Save a PNG of the viewport or of one element (with a small margin).

        Parameters
        ----------
        path : str
            Output PNG path.
        element_js : str, optional
            JS expression returning the element to capture; the viewport if omitted.
        pad : int
            Margin around the element in CSS pixels.
        """
        if element_js is None:
            sx, sy = self.eval("[scrollX, scrollY]")
            clip = {"x": sx, "y": sy, "width": self.width, "height": self.height, "scale": 1}
        else:
            r = self._rect(element_js)
            time.sleep(0.3)
            x, y = max(0, r["x"] - pad), max(0, r["y"] - pad)
            clip = {"x": x, "y": y, "width": r["w"] + 2 * pad, "height": r["h"] + 2 * pad, "scale": 1}
        data = self.send("Page.captureScreenshot",
                         {"format": "png", "clip": clip, "captureBeyondViewport": True})["data"]
        with open(path, "wb") as f:
            f.write(base64.b64decode(data))
        print("saved", path)

    def print_pdf(self, path):
        """Print the current page to PDF using its CSS @page size."""
        data = self.send("Page.printToPDF", {"printBackground": True, "preferCSSPageSize": True})["data"]
        with open(path, "wb") as f:
            f.write(base64.b64decode(data))
        print("saved", path)

    def close(self):
        """Close the connection and stop Chrome."""
        try:
            self.ws.close()
        finally:
            self.proc.terminate()
            self.proc.wait(timeout=10)
