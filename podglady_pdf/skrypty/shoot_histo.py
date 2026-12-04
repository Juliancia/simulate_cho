"""Walk through HistoPuzzle in English and save one screenshot per step."""
import os
import sys
import tempfile
import time

from cdp import Browser

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
URL = "http://localhost:8765/"

b = Browser(profile_dir=tempfile.mkdtemp(prefix="chrome_histo_"), port=9335)

# JS: for board `id`, find the first slot holding a wrong tile; return [tile at that slot, tile that belongs there]
NEXT_SWAP = """((id) => {
  const tiles = [...document.querySelectorAll('#' + id + ' .puzzle-tile')];
  const n = Math.round(Math.sqrt(tiles.length));
  const slotOf = (el) => Math.round(parseFloat(el.style.top) / (100 / n)) * n + Math.round(parseFloat(el.style.left) / (100 / n));
  for (const el of tiles) {
    const slot = slotOf(el);
    if (Number(el.dataset.tile) !== slot) return [Number(el.dataset.tile), slot];
  }
  return null;
})"""


def shot(name, element_js=None):
    b.screenshot(os.path.join(OUT, f"{name}.png"), element_js)


def tile(board_id, number):
    return f"document.querySelector('#{board_id} .puzzle-tile[data-tile=\"{number}\"]')"


def solve(board_id, max_swaps=None):
    """Swap tiles into place by tapping them, like a player would."""
    swaps = 0
    while max_swaps is None or swaps < max_swaps:
        pair = b.eval(f"{NEXT_SWAP}('{board_id}')")
        if not pair:
            return
        wrong, slot = pair
        b.click(tile(board_id, wrong), pause=0.15)
        b.click(tile(board_id, slot), pause=0.45)
        swaps += 1


try:
    b.goto(URL, settle=0.5)
    b.eval("localStorage.clear(); localStorage.setItem('skn_bc_lang', 'en')")
    b.goto(URL, settle=3)
    b.eval("document.head.insertAdjacentHTML('beforeend', '<style>header.sticky{position:relative!important}</style>')")

    # 1. Start screen (with the H&E explainer open)
    b.click("document.querySelector('#screen-intro summary')")
    b.eval("scrollTo(0, 0)")
    shot("01_intro")

    # 2-3. Warm-up: logo puzzle, then solved
    b.click("document.getElementById('btn-start')", pause=1.5)
    shot("02_warmup", "document.getElementById('screen-warmup')")
    solve("board-warmup")
    time.sleep(0.6)
    shot("03_warmup_solved", "document.getElementById('screen-warmup')")

    # 4. Choosing a slide
    b.click("document.getElementById('btn-warmup-next')", pause=0.5)
    b.wait_for("document.querySelectorAll('#tissue-cards .tissue-card').length === 3", timeout=30)
    time.sleep(1.5)
    shot("04_choose", "document.getElementById('screen-choose')")

    # 5. Tissue puzzle in easy mode, partly solved
    b.click("document.querySelector('#tissue-cards .tissue-card')", pause=1.5)
    solve("board-tissue", max_swaps=7)
    b.click("document.getElementById('toggle-correct')")
    b.click("document.getElementById('toggle-preview-tissue')")
    b.eval("scrollTo(0, 0)")
    shot("05_puzzle_easy", "document.getElementById('screen-puzzle')")
    b.click("document.getElementById('toggle-preview-tissue')")

    # 6-8. Through computer eyes
    b.click("document.getElementById('btn-puzzle-skip')", pause=1.5)
    panels = "document.querySelectorAll('#screen-vision .glass-panel')"
    shot("06_pixels", f"{panels}[0]")
    shot("07_stains", f"{panels}[1]")
    shot("08_edges", f"{panels}[2]")

    # 9. Back to the puzzle with the computer helper
    b.click("document.getElementById('btn-back-helper')", pause=1.0)
    pair = b.eval(f"{NEXT_SWAP}('board-tissue')")
    b.click(tile("board-tissue", pair[1]), pause=0.8)
    b.eval("scrollTo(0, 0)")
    shot("09_helper", "document.getElementById('screen-puzzle')")
    b.click(tile("board-tissue", pair[1]), pause=0.3)  # deselect

    # 10. Player finishes the puzzle
    solve("board-tissue")
    time.sleep(0.6)
    shot("10_puzzle_solved", "document.getElementById('screen-puzzle')")

    # 11-12. The computer solves the puzzle
    b.click("document.querySelector('#stepper [data-step=\"solver\"]')", pause=0.2)
    time.sleep(9.5)
    shot("11_solver_running", "document.getElementById('screen-solver')")
    b.click("document.getElementById('btn-solver-skip')", pause=0.2)
    b.wait_for("!document.getElementById('solver-result').classList.contains('hidden')", timeout=30)
    time.sleep(0.5)
    shot("12_solver_result", "document.getElementById('screen-solver')")

    # 13-15. Scale of the whole slide
    b.click("document.getElementById('btn-go-scale')", pause=0.2)
    b.wait_for("document.getElementById('scale-explain').innerHTML.length > 0", timeout=30)
    time.sleep(0.5)
    top = "document.querySelector('#screen-scale > .grid')"
    shot("13_scale", top)
    b.click("document.getElementById('btn-show-tiles')", pause=1.2)
    shot("14_tiles", top)
    b.click("document.getElementById('btn-show-heatmap')", pause=1.2)
    shot("15_heatmap", top)
    shot("16_why_tiles", "document.querySelector('#screen-scale > .glass-panel')")
finally:
    b.close()
