"""Build captioned English storyboard PDFs (one page per view) from the screenshots.

Usage: python3 build_pdf.py <work_dir> <output_dir>

<work_dir> must contain the screenshot folders shots_cho/ and shots_histo/.
"""
import html
import os
import sys
import tempfile

from PIL import Image

from cdp import Browser

HERE = os.path.abspath(sys.argv[1])
OUT_DIR = sys.argv[2]

CHO = {
    "file": "CHO_Simulator_walkthrough_EN.pdf",
    "shots": "shots_cho",
    "title": "CHO Cell Culture Simulator",
    "subtitle": "From manual lab trials to digital bioprocess optimisation",
    "intro": ("An interactive simulator of mammalian CHO cell culture. The player first tries to find good "
              "culture conditions by hand, like in a real lab, paying for every run. Then a gradient ascent "
              "algorithm finds the optimum, which the player verifies back at the microscope."),
    "parts": [("Part 1", "Laboratory", "manual runs, microscope and trypan blue test"),
              ("Part 2", "Digital biology", "the model, 2D and 3D plots and gradient ascent"),
              ("Part 3", "Verification", "testing the computed optimum in the lab")],
    "steps": [
        ("01_lab_overview", "Laboratory", "The bioengineer challenge",
         "The start screen sets the goal: reach at least 90% viable cells and a viable cell density (VCD) of "
         "4.0 million cells/mL. Counters at the top track the number of attempts and the total lab cost."),
        ("02_cho_background", "Laboratory", "Why CHO cells, and why lab runs are expensive",
         "An expandable knowledge card explains why CHO cells produce most biological drugs (human-like "
         "glycosylation, suspension growth, biosafety) and where the cost of each experimental run comes from."),
        ("03_incubated", "Laboratory", "Setting the bioreactor and incubating a sample",
         "The player sets temperature, pH and glucose with sliders and incubates a sample (3.5 simulated days, "
         "about 180 PLN). Cells appear under the microscope, but live and dead cells still look the same."),
        ("04_trypan_result", "Laboratory", "Trypan blue viability test",
         "Adding trypan blue stains dead cells blue, because their membranes are leaky. The simulator counts "
         "live and dead cells, reports viability and VCD, and rates the culture. Here the conditions were poor."),
        ("05_run_log", "Laboratory", "Lab run log",
         "Every run is saved in a log with its parameters, results and status. Finding the optimum by trial "
         "and error is slow and expensive, which motivates the digital approach."),
        ("06_problem", "Digital biology", "Step 1: the optimisation problem",
         "The second part reframes the lab task as mathematics: find the temperature, pH and glucose setpoints "
         "that maximise the viability function."),
        ("07_2d_charts", "Digital biology", "Step 2: the effect of each parameter",
         "Classical one-factor plots show how viability depends on each parameter, based on prior knowledge "
         "from the literature. The player's own manual runs appear as orange points."),
        ("08_gradient_idea", "Digital biology", "Step 3: the idea behind gradient ascent",
         "A 'climbing in the fog' metaphor introduces the gradient as a compass pointing towards the steepest "
         "ascent, together with the parameter update rule."),
        ("09_model", "Digital biology", "The mathematical model",
         "The exact form of the objective function: a product of thermal, pH and glucose factors, with notes "
         "on the simplifying assumptions and on how the gradient is computed numerically."),
        ("10_3d_before", "Digital biology", "3D viability landscape",
         "An interactive surface plot (rotatable with the mouse or a finger) shows viability as a landscape, "
         "with the player's runs and the optimum summit marked."),
        ("11_3d_after", "Digital biology", "Gradient ascent reaches the summit",
         "After 'Run Gradient Climbing' the algorithm walks uphill step by step, with the tangent plane shown "
         "at each point, until the gradient is zero at T = 37.0 °C, pH 7.20 and glucose 4.5 g/L."),
        ("12_calc_table", "Digital biology", "Step-by-step calculations",
         "Every step of the climb is logged: the current point, viability, partial derivatives, gradient norm "
         "and displacement vector, so the mathematics can be followed in full."),
        ("13_optimum_applied", "Verification", "Back to the lab with the computed optimum",
         "'Apply the computed optimum' takes the player back to the bioreactor with the optimal settings "
         "already in place, and highlights the next steps: incubate, then stain."),
        ("14_success", "Verification", "Success",
         "The trypan blue test confirms the result: very high viability and maximum productivity. A summary "
         "highlights the lab time and reagent budget saved by combining digital and experimental biology."),
    ],
}

HISTO = {
    "file": "HistoPuzzle_walkthrough_EN.pdf",
    "shots": "shots_histo",
    "title": "HistoPuzzle",
    "subtitle": "How a computer reads a histology slide, tile by tile",
    "intro": ("An exhibition game about digital pathology. Visitors solve a jigsaw puzzle made from a real "
              "H&E-stained tissue slide (TCGA), see how a computer turns the image into numbers and compares "
              "tile edges, watch an algorithm solve the puzzle, and finally discover the scale of a whole slide."),
    "parts": [("Act 0–1", "Puzzles", "a warm-up and a real tissue puzzle"),
              ("Act 2–3", "Computer vision", "pixels, stains, edge matching and the solver"),
              ("Act 4", "Scale", "the whole slide, tiling and an AI map")],
    "steps": [
        ("01_intro", "Start", "Can you solve a tissue puzzle?",
         "The start screen introduces digital pathology: scanned slides are analysed tile by tile. A short "
         "explainer describes H&E staining: haematoxylin stains nuclei purple, eosin stains cytoplasm pink."),
        ("02_warmup", "Act 0 · Warm-up", "Something easy first",
         "A 3×3 puzzle of the club logo. Players tap two tiles to swap them or drag a tile to another square. "
         "Time and moves are counted."),
        ("03_warmup_solved", "Act 0 · Warm-up", "Warm-up solved",
         "A celebration and the result. The logo is easy, because its shapes and colours give clear clues."),
        ("04_choose", "Act 1 · Build the tissue", "Choosing a slide",
         "Three real slides from The Cancer Genome Atlas with increasing difficulty: skin, large intestine and "
         "a lymph node with lymphoma. The tiles are square, so their shape gives nothing away."),
        ("05_puzzle_easy", "Act 1 · Build the tissue", "The tissue puzzle in easy mode",
         "A 5×5 puzzle from a real slide. Optional aids: a preview of the solved image and an easy mode that "
         "marks correctly placed tiles (green) and well-matched pairs in the wrong place (yellow)."),
        ("06_pixels", "Act 2 · Through computer eyes", "Pixels are numbers",
         "Touching a tile shows the red, green and blue values of each pixel. A 5×5 fragment is split into "
         "three matrices of numbers, which is what the computer actually sees."),
        ("07_stains", "Act 2 · Through computer eyes", "Separating the stains",
         "Colour deconvolution separates haematoxylin (nuclei) from eosin (cytoplasm, collagen). The panel "
         "explains what a pathologist looks for in each stain and why computers need this separation."),
        ("08_edges", "Act 2 · Through computer eyes", "Comparing edges",
         "For a chosen tile and direction, the computer ranks every other tile by how well its edge continues "
         "the image. The board is coloured by match strength and the true neighbour is marked."),
        ("09_helper", "Act 1 · Build the tissue", "Computer helper",
         "Back at the puzzle, the computer helper marks the best-matching tiles around the selected one with "
         "arrows and its confidence (→ right, ← left, ↓ below, ↑ above)."),
        ("10_puzzle_solved", "Act 1 · Build the tissue", "Tissue puzzle solved",
         "The player's time and number of moves are recorded for the comparison with the algorithm."),
        ("11_solver_running", "Act 3 · Computer solves", "The algorithm at work",
         "The solver places tiles one by one. At each step it tries several candidates, rejects weaker matches "
         "(✗) and keeps the best one. The animation can be sped up or skipped."),
        ("12_solver_result", "Act 3 · Computer solves", "Human vs algorithm",
         "The computer solves the puzzle in milliseconds using only the pixels along the tile edges. The "
         "result is compared with the player's time and moves; any misplaced tiles are marked in red."),
        ("13_scale", "Act 4 · Scale", "Your puzzle is a dot on the slide",
         "The view zooms out from the puzzle to the whole slide. Statistics show how many tiles the whole "
         "slide contains and how large the uncompressed image is."),
        ("14_tiles", "Act 4 · Scale", "Splitting the slide into tiles",
         "The tile grid shows how a computer divides the whole slide into thousands of small images that can "
         "be analysed one by one."),
        ("15_heatmap", "Act 4 · Scale", "An AI model map",
         "An illustrative heat map shows how a model's per-tile scores are assembled into a map of the whole "
         "slide, pointing the pathologist to areas worth checking first (illustration only, not a diagnosis)."),
        ("16_why_tiles", "Act 4 · Scale", "Why tiles? And join the club",
         "A summary of why slides are analysed in tiles, a QR code linking to the club's website, and a button "
         "to restart the game for the next visitor."),
    ],
}

CSS = """
@page { size: A4 landscape; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: -apple-system, 'Helvetica Neue', Arial, sans-serif; color: #1B1D3A; }
.page { width: 297mm; height: 210mm; position: relative; overflow: hidden; page-break-after: always;
        display: flex; flex-direction: column; background: #ffffff; }
.bar { background: #1B1D3A; color: #DFEFF6; padding: 5mm 12mm; display: flex; align-items: center;
       justify-content: space-between; font-size: 9.5pt; letter-spacing: .02em; }
.bar b { color: #fff; }
.bar .count { color: #C4455C; font-weight: 700; }
.content { flex: 1; padding: 7mm 12mm 8mm; display: flex; flex-direction: column; min-height: 0; }
.section { color: #C4455C; font-weight: 700; font-size: 9pt; text-transform: uppercase; letter-spacing: .08em; }
h2 { font-size: 19pt; margin: 1mm 0 4mm; color: #1B1D3A; }
.shot { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center;
        background: #eef3f8; border-radius: 3mm; padding: 4mm; }
.shot img { max-width: 100%; max-height: 100%; object-fit: contain; border-radius: 2mm;
            box-shadow: 0 1mm 4mm rgba(27, 29, 58, .25); }
.caption { margin-top: 4mm; font-size: 11pt; line-height: 1.45; color: #2a2d55; max-width: 250mm; }
.cover { background: #1B1D3A; color: #DFEFF6; justify-content: center; padding: 0 22mm; }
.cover .kicker { color: #C4455C; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; font-size: 10pt; }
.cover h1 { font-size: 40pt; color: #fff; margin: 4mm 0 2mm; }
.cover .sub { font-size: 16pt; color: #DFEFF6; margin-bottom: 9mm; }
.cover .intro { font-size: 12pt; line-height: 1.55; max-width: 200mm; color: rgba(223, 239, 246, .9); }
.parts { display: flex; gap: 6mm; margin-top: 12mm; }
.part { flex: 1; border: .4mm solid #4043A0; border-radius: 3mm; padding: 5mm; background: #282C55; }
.part .p { color: #C4455C; font-weight: 700; font-size: 9pt; text-transform: uppercase; letter-spacing: .08em; }
.part .t { color: #fff; font-weight: 700; font-size: 13pt; margin: 1.5mm 0; }
.part .d { font-size: 10pt; color: rgba(223, 239, 246, .85); }
.cover .foot { position: absolute; bottom: 12mm; left: 22mm; right: 22mm; font-size: 9pt;
               color: rgba(223, 239, 246, .6); display: flex; justify-content: space-between; }
"""


def to_jpeg(src, dst):
    """Convert a PNG screenshot to a compact JPEG for the PDF."""
    Image.open(src).convert("RGB").save(dst, "JPEG", quality=86, optimize=True)


def build_html(app):
    """Return the storyboard HTML (cover + one page per step) for an app definition."""
    e = html.escape
    total = len(app["steps"])
    parts = "".join(f'<div class="part"><div class="p">{e(p)}</div><div class="t">{e(t)}</div>'
                    f'<div class="d">{e(d)}</div></div>' for p, t, d in app["parts"])
    pages = [f"""<section class="page cover">
      <div class="kicker">Digital Biologists Student Club · University of Lodz</div>
      <h1>{e(app['title'])}</h1>
      <div class="sub">{e(app['subtitle'])}</div>
      <p class="intro">{e(app['intro'])}</p>
      <div class="parts">{parts}</div>
      <div class="foot"><span>Step-by-step walkthrough · English version</span><span>{total} views</span></div>
    </section>"""]
    jpg_dir = os.path.join(HERE, app["shots"] + "_jpg")
    os.makedirs(jpg_dir, exist_ok=True)
    for i, (name, section, title, caption) in enumerate(app["steps"], start=1):
        jpg = os.path.join(jpg_dir, f"{name}.jpg")
        to_jpeg(os.path.join(HERE, app["shots"], f"{name}.png"), jpg)
        pages.append(f"""<section class="page">
      <div class="bar"><span><b>{e(app['title'])}</b> · step-by-step walkthrough</span>
        <span class="count">{i} / {total}</span></div>
      <div class="content">
        <div class="section">{e(section)}</div>
        <h2>{e(title)}</h2>
        <div class="shot"><img src="file://{jpg}"></div>
        <p class="caption">{e(caption)}</p>
      </div>
    </section>""")
    return f"<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><style>{CSS}</style></head><body>{''.join(pages)}</body></html>"


os.makedirs(OUT_DIR, exist_ok=True)
browser = Browser(profile_dir=tempfile.mkdtemp(prefix="chrome_pdf_"), port=9336)
try:
    for app in (CHO, HISTO):
        page = os.path.join(HERE, app["file"].replace(".pdf", ".html"))
        with open(page, "w", encoding="utf-8") as f:
            f.write(build_html(app))
        browser.goto(f"file://{page}", settle=1.5)
        browser.print_pdf(os.path.join(OUT_DIR, app["file"]))
finally:
    browser.close()
