"""Walk through the CHO simulator in English and save one screenshot per step."""
import os
import sys
import tempfile
import time

from cdp import Browser

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
URL = "http://localhost:8766/"

b = Browser(profile_dir=tempfile.mkdtemp(prefix="chrome_cho_"), port=9333)


def shot(name, element_js=None):
    b.screenshot(os.path.join(OUT, f"{name}.png"), element_js)


def set_sliders(temp, ph, glucose):
    """Move the three bioreactor sliders as a user would (input events)."""
    b.eval(f"""(() => {{
        for (const [id, v] of [['slider-temp', {temp}], ['slider-ph', {ph}], ['slider-glucose', {glucose}]]) {{
            const s = document.getElementById(id); s.value = v; s.dispatchEvent(new Event('input'));
        }}
    }})()""")


def run_sample(temp, ph, glucose):
    """Incubate a sample and stain it with trypan blue."""
    set_sliders(temp, ph, glucose)
    b.click("document.getElementById('btn-incubate')", pause=1.0)
    b.click("document.getElementById('btn-trypan')", pause=0.3)
    b.wait_for("!document.getElementById('btn-trypan').disabled")
    time.sleep(0.4)


def close_modal():
    b.eval("document.getElementById('modal-success').classList.contains('flex') && document.getElementById('modal-close').click()")


try:
    b.goto(URL, settle=0.5)
    b.eval("localStorage.clear(); localStorage.setItem('skn_bc_lang', 'en')")
    b.goto(URL, settle=3)
    b.eval("document.head.insertAdjacentHTML('beforeend', '<style>header.sticky{position:relative!important}</style>')")
    workspace = "document.getElementById('microscope-canvas').closest('.grid')"

    # 1. Start screen
    b.eval("scrollTo(0, 0)")
    shot("01_lab_overview")

    # 2. Background knowledge card
    b.click("document.getElementById('btn-toggle-cho-info')")
    shot("02_cho_background", "document.getElementById('btn-toggle-cho-info').closest('.glass-panel')")
    b.click("document.getElementById('btn-toggle-cho-info')")

    # 3-4. First manual run: incubation, then trypan blue
    set_sliders(34.0, 6.60, 2.0)
    b.click("document.getElementById('btn-incubate')", pause=1.0)
    shot("03_incubated", workspace)
    b.click("document.getElementById('btn-trypan')", pause=0.3)
    b.wait_for("!document.getElementById('btn-trypan').disabled")
    time.sleep(0.4)
    shot("04_trypan_result", workspace)

    # 5. More manual runs fill the lab log
    run_sample(39.5, 7.45, 7.0)
    close_modal()
    run_sample(36.5, 7.10, 3.8)
    close_modal()
    time.sleep(4)  # let the confetti from a successful run finish
    shot("05_run_log", "document.getElementById('history-table-body').closest('.glass-panel')")

    # 6-9. Digital biology page
    b.click("document.getElementById('tab-nav-ml')", pause=1.5)
    shot("06_problem", "document.querySelector('[data-i18n=\"ml.step1.title\"]').closest('.glass-panel')")
    shot("07_2d_charts", "document.getElementById('plot-2d-temp').closest('.glass-panel')")
    shot("08_gradient_idea", "document.querySelector('[data-i18n=\"ml.step3.metaphor\"]').closest('.grid')")
    shot("09_model", "document.querySelector('[data-i18n=\"ml.model.intro\"]').parentElement")
    shot("10_3d_before", "document.getElementById('landscape-canvas').closest('.grid')")

    # 10-11. Gradient ascent
    b.click("document.getElementById('btn-run-optimizer')", pause=0.5)
    b.wait_for("!document.getElementById('btn-run-optimizer').disabled", timeout=60)
    time.sleep(0.8)
    shot("11_3d_after", "document.getElementById('landscape-canvas').closest('.grid')")
    shot("12_calc_table", "document.getElementById('calc-steps-body').closest('.glass-panel')")

    # 12-13. Back in the lab: verify the computed optimum
    b.click("document.getElementById('btn-apply-optimal')", pause=1.5)
    shot("13_optimum_applied", workspace)
    b.click("document.getElementById('btn-incubate')", pause=1.0)
    b.click("document.getElementById('btn-trypan')", pause=0.3)
    b.wait_for("document.getElementById('modal-success').classList.contains('flex')")
    time.sleep(0.5)
    shot("14_success")
finally:
    b.close()
