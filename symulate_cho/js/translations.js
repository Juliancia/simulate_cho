/**
 * translations.js - Tłumaczenia symulatora hodowli komórek CHO.
 *
 * - ``en``: angielskie wersje wszystkich elementów oznaczonych w ``index.html``
 *   atrybutami ``data-i18n`` / ``data-i18n-attr`` oraz tekstów z JavaScriptu.
 * - ``pl``: wyłącznie teksty generowane w JavaScripcie. Polskie teksty statyczne
 *   moduł ``i18n.js`` odczytuje bezpośrednio z HTML-a.
 *
 * Wymaga wcześniejszego wczytania ``js/i18n.js``.
 */
I18n.register({
  pl: {
    // Karta wiedzy CHO
    'info.toggle.show': 'Rozwiń wiedzę bioinżynierską',
    'info.toggle.hide': 'Zwiń wiedzę bioinżynierską',

    // Laboratorium
    'confirm.clear': 'Czy na pewno chcesz zresetować historię prób i koszty na tym urządzeniu?',
    'bio.incubating': 'Inkubacja w toku (3.5 dnia)...',
    'res.badge.idle': 'Oczekiwanie',
    'res.badge.ready': 'Próbka gotowa',
    'res.badge.optimumSet': 'Optimum wstawione',
    'res.counts.empty': 'Zliczenie: --',
    'res.counts.waiting': 'Zliczenie: oczekiwanie na inkubację',
    'res.counts.alive': '{n} żywych',
    'res.counts.dead': '{n} martwych',
    'res.counts.total': '({n} łącznie)',
    'res.desc.idle': 'Dopasuj parametry i kliknij <strong>Zainkubuj Próbkę</strong>, a następnie zbadaj żywotność błękitem trypanu.',
    'res.desc.incubated': '<span class="text-cyan-300 font-bold">Próbka pobrana z bioreaktora!</span><br>Komórki są w polu widzenia. Kliknij poniżej <strong>Wpuść Błękit Trypanu</strong>, aby policzyć komórki żywe i martwe.',
    'res.desc.incubatedAI.title': 'Próbka z optymalnego bioreaktora zainkubowana (3.5 dnia)!',
    'res.desc.incubatedAI.body': 'Komórki CHO namnożyły się w warunkach optimum wyliczonego cyfrowo. Teraz kliknij podświetlony przycisk <strong>„Wpuść Błękit Trypanu”</strong> poniżej, aby policzyć żywe komórki i zweryfikować szczelność błon komórkowych!',
    'res.desc.optimumSet.title': 'Parametry optymalne ustawione w bioreaktorze: 37.0°C, pH 7.20, glukoza 4.5 g/L!',
    'res.desc.optimumSet.body': '<strong>Krok 1:</strong> Kliknij podświetlony przycisk <strong>„Zainkubuj Próbkę”</strong> poniżej, aby uruchomić hodowlę.<br><strong>Krok 2:</strong> Następnie wpuść <strong>Błękit Trypanu</strong>, aby zweryfikować żywotność pod mikroskopem!',

    // Ocena hodowli (model.js -> evaluateCulture)
    'eval.success.title': 'Doskonała hodowla!',
    'eval.success.message': 'Parametry zbliżone do optimum bioreaktora przemysłowego. Wysoka ekspresja białka!',
    'eval.success.badge': 'Sukces przemysłowy',
    'eval.warning.title': 'Hodowla umiarkowana',
    'eval.warning.message': 'Komórki przeżyły, ale stres środowiskowy ogranicza tempo podziałów i plon.',
    'eval.warning.badge': 'Wymaga optymalizacji',
    'eval.danger.title': 'Krytyczny stan hodowli',
    'eval.danger.message': 'Większość komórek obumarła lub uległa lizie. Błękit trypanu wniknął do cytoplazmy.',
    'eval.danger.badge': 'Liza / Apoptoza',

    // Optymalizacja
    'opt.status.idle': 'Oczekiwanie',
    'opt.status.running': 'Wspinaczka 3D w toku...',
    'opt.status.done': 'Szczyt Osiągnięty!',
    'opt.grad.ready': 'Gotowy do startu',
    'opt.grad.flat': '(Szczyt płaski)',
    'calc.slope.peak': '★ Wierzchołek (Optimum: ∇f ≈ 0)',
    'calc.slope.climb': '↗ Wspinaczka pod górę',

    // Wykresy (optimizer.js)
    'chart.temp': 'Temperatura (°C)',
    'chart.ph': 'Kwasowość (pH)',
    'chart.glucose': 'Glukoza (g/L)',
    'chart.peak': 'SZCZYT OPTIMUM (98.2%)',
    'chart.drag': '🖱️ Przeciągnij myszką, aby obrócić wykres 3D',
    'chart.tangent': 'Płaszczyzna styczna ∇f',

    // Okno sukcesu
    'modal.ai.title': 'Triumf Biologii Cyfrowej i Doświadczalnej!',
    'modal.ai.desc': 'Po wyliczeniu optimum przez algorytm gradientowy i zweryfikowaniu próby błękitem trypanu w laboratorium uzyskałeś {v} żywotności i maksymalną wydajność bioreaktora!',
    'modal.manual.title': 'Znakomity Wynik Hodowli!',
    'modal.manual.desc': 'Uzyskałeś znakomitą żywotność {v} komórek CHO!',
  },

  en: {
    // --- Meta i nagłówek ---
    'meta.title': 'CHO Cell Culture Simulator & Optimisation | Digital Biologists Student Club, University of Lodz',
    'meta.desc': 'A simulator of mammalian CHO cell culture with a trypan blue viability test and bioprocess optimisation, created by the Digital Biologists Student Research Club at the University of Lodz.',
    'header.siteLinkTitle': 'Official website of the Digital Biologists Student Club',
    'header.logoAlt': 'Digital Biologists Student Club logo',
    'header.logo': 'digital biologists club',
    'header.uni': 'Student Research Club, University of Lodz',
    'nav.lab': '1. Laboratory',
    'nav.ml': '2. Digital Biology (Optimisation)',

    // --- Baner wyzwania ---
    'hero.badge': 'Bioengineer Challenge',
    'hero.title': 'Find the optimal culture conditions for mammalian CHO cells',
    'hero.desc': 'Cells of the <strong>CHO line (Chinese hamster ovary)</strong> produce most of the world\'s biological drugs. Your goal: reach <span class="text-emerald-400 font-bold">viability &ge; 90% live cells</span> and <span class="text-cyan-300 font-bold">a VCD density &ge; 4.0 M/mL</span>.',
    'stats.attempts': 'Attempts',
    'stats.cost': 'Lab cost',

    // --- Karta wiedzy CHO ---
    'info.title': 'Why Chinese hamster ovary (CHO) cells, and why are lab experiments so expensive?',
    'info.subtitle': 'The global biopharma standard and the economics of bioprocess research',
    'info.toggle.show': 'Expand bioengineering background',
    'info.toggle.hide': 'Collapse bioengineering background',
    'info.why.title': '1. Why CHO (Chinese Hamster Ovary) cells?',
    'info.why.list': `
            <li><strong>The gold standard of biopharma:</strong> <strong>over 70–80% of all biological drugs</strong> worldwide (including monoclonal antibodies (mAbs) against cancer and autoimmune diseases, enzymes and erythropoietin) are produced in CHO cell lines.</li>
            <li><strong>Human-like glycosylation:</strong> as mammalian cells, CHO cells can carry out key <em>post-translational modifications</em> (above all, attaching the right sugar chains). As a result, the protein drugs they produce are not rejected by the patient's immune system and do not trigger anaphylactic shock.</li>
            <li><strong>Suspension culture:</strong> CHO cells have been adapted to grow in suspension in large bioreactors (from 5 litres up to 20,000 litres), with no need to attach to vessel surfaces (adhesion).</li>
            <li><strong>Biosafety:</strong> they are naturally resistant to most dangerous human viruses (including HIV and the hepatitis viruses HBV/HCV), which greatly simplifies drug approval by the FDA and EMA.</li>
          `,
    'info.cost.title': '2. Where does the cost of each run come from (180 PLN micro-scale / thousands of PLN pilot-scale)?',
    'info.cost.list': `
            <li><strong>Chemically defined serum-free media (CD CHO):</strong> pharmaceutical-grade culture media with synthetic growth factors, amino acids and vitamins cost from a few hundred to over 1,500 PLN per litre.</li>
            <li><strong>Single-use sterile consumables:</strong> every run requires sterile 0.22 µm membrane filters, a bioreactor vessel, certified pipettes, sterile trypan blue and Bürker counting chambers.</li>
            <li><strong>CO₂ incubator infrastructure:</strong> incubation requires a constant 37.0°C, a 5% CO₂ atmosphere, continuous orbital shaking and HEPA filtration for 3.5 to 7 days without interruption.</li>
            <li><strong>The cost of wrong parameters:</strong> at pilot scale (5–50 L) a single test batch costs <strong>15,000 – 50,000 PLN</strong>! Poorly chosen parameters (e.g. medium acidified to pH 6.6 or overheated to 40°C) kill the cells, and the whole batch goes straight to costly biohazard disposal.</li>
          `,

    // --- Mikroskop ---
    'micro.title': 'Microscope View',
    'micro.grid': 'Bürker grid',
    'micro.trypan': 'Add Trypan Blue (Viability Test)',
    'micro.alive': '<strong>Live:</strong> bright (intact membrane)',
    'micro.dead': '<strong>Dead:</strong> blue (trypan blue uptake)',

    // --- Bioreaktor ---
    'bio.title': 'Bioreactor Parameters',
    'bio.subtitle': 'Manual settings',
    'bio.temp': 'Incubator temperature',
    'bio.tempMin': '20°C (Hypothermia)',
    'bio.tempMax': '45°C (Denaturation)',
    'bio.ph': 'Medium acidity (pH)',
    'bio.phMin': '5.5 (Acidosis)',
    'bio.phMax': '9.0 (Alkalinity)',
    'bio.glucose': 'Glucose in medium (g/L)',
    'bio.glucoseMin': '0 g/L (Starvation)',
    'bio.glucoseMax': '10 g/L (Osm. stress)',
    'bio.incubate': 'Incubate Sample (3.5 days in the lab)',
    'bio.incubating': 'Incubating (3.5 days)...',

    // --- Wyniki ---
    'res.title': 'Viability Analysis Result',
    'res.viability': 'Viability (% live cells):',
    'res.vcd': 'VCD density:',
    'res.vcdGoal': 'Goal: &ge; 4.0 M/mL',
    'units.mlnPerMl': 'M/mL',
    'res.badge.idle': 'Waiting',
    'res.badge.ready': 'Sample ready',
    'res.badge.optimumSet': 'Optimum applied',
    'res.counts.empty': 'Count: --',
    'res.counts.waiting': 'Count: waiting for incubation',
    'res.counts.alive': '{n} live',
    'res.counts.dead': '{n} dead',
    'res.counts.total': '({n} total)',
    'res.desc.idle': 'Adjust the parameters and click <strong>Incubate Sample</strong>, then test viability with trypan blue.',
    'res.desc.incubated': '<span class="text-cyan-300 font-bold">Sample taken from the bioreactor!</span><br>The cells are in the field of view. Click <strong>Add Trypan Blue</strong> below to count live and dead cells.',
    'res.desc.incubatedAI.title': 'Sample from the optimal bioreactor incubated (3.5 days)!',
    'res.desc.incubatedAI.body': 'The CHO cells have multiplied under the digitally computed optimum. Now click the highlighted <strong>“Add Trypan Blue”</strong> button below to count live cells and verify cell membrane integrity!',
    'res.desc.optimumSet.title': 'Optimal parameters set in the bioreactor: 37.0°C, pH 7.20, glucose 4.5 g/L!',
    'res.desc.optimumSet.body': '<strong>Step 1:</strong> Click the highlighted <strong>“Incubate Sample”</strong> button below to start the culture.<br><strong>Step 2:</strong> Then add <strong>Trypan Blue</strong> to verify viability under the microscope!',

    'eval.success.title': 'Excellent culture!',
    'eval.success.message': 'Parameters close to an industrial bioreactor optimum. High protein expression!',
    'eval.success.badge': 'Industrial success',
    'eval.warning.title': 'Moderate culture',
    'eval.warning.message': 'The cells survived, but environmental stress limits the division rate and yield.',
    'eval.warning.badge': 'Needs optimisation',
    'eval.danger.title': 'Critical culture state',
    'eval.danger.message': 'Most cells have died or lysed. Trypan blue has entered the cytoplasm.',
    'eval.danger.badge': 'Lysis / Apoptosis',

    // --- Dziennik prób ---
    'hist.title': 'Laboratory Run Log',
    'hist.subtitle': 'Each manual run costs about 180 PLN and 3.5 days of waiting for culture results.',
    'hist.clearTitle': 'Reset the statistics and run history on this device',
    'hist.clear': 'Clear data',
    'hist.jumpMl': 'Switch on Digital Biology (Optimisation) &rarr;',
    'hist.th.temp': 'Temp.',
    'hist.th.glucose': 'Glucose',
    'hist.th.viability': 'Viability',
    'hist.th.vcd': 'VCD density',
    'hist.empty': 'No runs yet. Start by setting the sliders!',
    'confirm.clear': 'Are you sure you want to reset the run history and costs on this device?',

    // --- Strona 2: Biologia cyfrowa ---
    'ml.back': 'Back to the microscope and bioreactor',
    'ml.badge': 'Digital Biology Learning Module',
    'ml.step1.title': `
            Step 1: Formulating the culture optimisation problem
          `,
    'ml.step1.desc': `
            In the lab, every mammalian CHO cell responds to its environment according to a complex, non-linear survival function:
            <span class="text-cyan-300 font-mono font-semibold">f(T, pH, Glucose)</span>.
            The traditional trial-and-error approach in the lab means months of work and high reagent costs.
          `,
    'ml.goalLabel': 'Our mathematical goal:',
    'ml.goalFormula': `
          $$\\max_{T, \\, \\text{pH}, \\, G} \\; \\text{Viability}(T, \\text{pH}, G)$$
        `,
    'ml.goalDesc': `
          We want to find the bioreactor setpoint vector
          <span class="text-cyan-300 font-semibold">\\(\\mathbf{x}^* = [T^*, \\, \\text{pH}^*, \\, G^*]\\)</span>
          at which the viability function reaches its <strong>global maximum (&ge; 98%)</strong>.
        `,
    'ml.step2.badge': 'Classical 2D Factor Analysis',
    'ml.step2.title': `
          Step 2: The effect of each parameter on its own
        `,
    'ml.step2.desc': `
          Below are classical statistical plots of the CHO cell response to each individual parameter.
          The orange points <span class="inline-block w-2.5 h-2.5 rounded-full bg-[#ea580c] mx-1 border border-white"></span> are <strong>your manual runs so far</strong>!
        `,
    'ml.note.title': 'Where does the plotted data come from, and how do we know the glucose concentration?',
    'ml.note.badge': 'Prior knowledge from the literature',
    'ml.note.intro': `
            In digital biology and bioprocess optimisation we rarely start from scratch. The shape of these curves is <strong>prior knowledge</strong> (a priori knowledge) taken from bioprocess publications, enzyme biophysics and consultations with experimental biologists:
          `,
    'ml.note.grid': `
            <div class="bg-[#14162e] p-3.5 rounded-xl border border-[#4043A0]/60 space-y-1">
              <strong class="text-emerald-300 block mb-1 text-sm font-bold">Glucose in the medium (why a 0–10 g/L range and a 4.5 g/L optimum?):</strong>
              Glucose is the main fuel of CHO cells. Below 1.0 g/L the cells starve to death (Monod kinetics, constant \\(K_s \\approx 0.5\\text{ g/L}\\)). Above 6.0 g/L, however, the so-called <em>Crabtree effect</em> appears: cells produce an excess of toxic lactate (lactic acid) and osmolality rises. The biotechnology literature clearly points to a balance point around <strong>4.0 – 4.5 g/L</strong>.
            </div>
            <div class="bg-[#14162e] p-3.5 rounded-xl border border-[#4043A0]/60 space-y-1">
              <strong class="text-orange-300 block mb-1 text-sm font-bold">Temperature (37.0°C) and pH (7.20):</strong>
              These follow directly from the thermodynamics of mammalian proteins. Above 39°C respiratory enzymes denature rapidly (hence the asymmetric drop), and the narrow pH window (7.0 – 7.4) is imposed by the physiological bicarbonate buffer of mammalian blood and cytoplasm.
            </div>
          `,
    'ml.chart.tempLabel': 'Temperature (T)',
    'ml.chart.phLabel': 'Acidity (pH)',
    'ml.chart.glucoseLabel': 'Glucose in medium (G)',
    'ml.chart.tempDesc': `
            <strong>Thermal asymmetry:</strong> below 32°C metabolism slows down sharply. Above 39°C proteins denature rapidly and heat shock sets in.
          `,
    'ml.chart.phDesc': `
            <strong>Narrow physiological window:</strong> acidosis (&lt;6.8) blocks enzymes. Alkalinity (&gt;7.8) breaks down cell membrane lipids.
          `,
    'ml.chart.glucoseDesc': `
            <strong>Monod kinetics:</strong> no glucose means starvation. An excess (&gt;7 g/L) causes osmotic stress and toxic lactic acid.
          `,
    'ml.step3.badge': 'Hill-Climbing Algorithm',
    'ml.step3.title': `
          Step 3: How does the Gradient Ascent algorithm (climbing to the summit) work?
        `,
    'ml.step3.metaphor': `
          <p>
            In a real bioreactor the parameters <strong>affect each other at the same time</strong> (e.g. a higher temperature speeds up glucose consumption and acidifies the medium). This creates a multidimensional “mountain landscape”.
          </p>
          <div class="p-4 bg-[#1B1D3A] rounded-xl border border-[#4043A0] space-y-2 shadow-inner">
            <strong class="text-white flex items-center gap-2 font-sans text-sm sm:text-base">
              <i data-lucide="mountain" class="w-4 h-4 text-[#C4455C]"></i>
              Metaphor: climbing in the fog
            </strong>
            <p class="text-xs sm:text-sm text-[#DFEFF6]/80 leading-relaxed">
              Imagine you are standing on a mountainside in thick fog. You cannot see where the summit is. What do you do?
              You feel the slope of the ground with your foot in every direction.
              <strong>The gradient \\(\\nabla f\\) is a compass pointing in the direction of the steepest ascent!</strong>
            </p>
          </div>
        `,
    'ml.updateLabel': 'Parameter update rule:',
    'ml.updateLegend': `
            <div>&bull; <span class="text-cyan-300 font-semibold">\\(\\mathbf{x}_k = [T, \\text{pH}, G]\\)</span>: current bioreactor settings</div>
            <div>&bull; <span class="text-emerald-400 font-semibold">\\(\\nabla f = [\\frac{\\partial f}{\\partial T}, \\frac{\\partial f}{\\partial \\text{pH}}, \\frac{\\partial f}{\\partial G}]\\)</span>: gradient vector</div>
            <div>&bull; <span class="text-[#C4455C] font-bold">\\(\\gamma\\)</span>: step size (the <em>learning rate</em>)</div>
          `,
    'ml.model.header': `
            <h4 class="text-sm sm:text-base font-bold text-white flex items-center gap-2">
              <i data-lucide="binary" class="w-5 h-5 text-emerald-400"></i>
              Exact Mathematical Form of the Objective Function \\(f(T, \\text{pH}, G)\\)
            </h4>
            <p class="text-xs sm:text-sm text-[#DFEFF6]/80 mt-0.5">
              An analytical kinetic-thermodynamic model describing the response of CHO cells to culture parameters
            </p>
          `,
    'ml.model.intro': `
          The overall CHO cell viability \\(f(T, \\text{pH}, G)\\) is the product of the maximum biological survival under optimal conditions (\\(98.2\\%\\)) and three independent environmental components:
        `,
    'ml.model.components': `
          <div class="bg-[#1B1D3A] p-4 rounded-xl border border-[#4043A0] space-y-2.5">
            <span class="text-orange-400 font-bold block flex items-center gap-1.5 text-sm">
              <i data-lucide="thermometer" class="w-4 h-4"></i>
              1. Thermal factor \\(f_T(T)\\)
            </span>
            <div class="text-xs text-[#DFEFF6] py-1.5 font-mono text-center bg-[#14162e] rounded p-2">
              $$f_T(T) = \\exp\\left( -\\frac{(T - 37.0)^2}{2\\sigma_T^2} \\right)$$
            </div>
            <p class="text-xs sm:text-sm text-[#DFEFF6]/85 leading-relaxed">
              <strong>Thermal asymmetry:</strong><br>
              &bull; \\(\\sigma_T = 6.0\\) for \\(T \\le 37.0^\\circ\\text{C}\\) (metabolic slowdown in hypothermia)<br>
              &bull; \\(\\sigma_T = 2.4\\) for \\(T > 37.0^\\circ\\text{C}\\) (rapid protein denaturation and heat shock).
            </p>
          </div>
          <div class="bg-[#1B1D3A] p-4 rounded-xl border border-[#4043A0] space-y-2.5">
            <span class="text-purple-300 font-bold block flex items-center gap-1.5 text-sm">
              <i data-lucide="beaker" class="w-4 h-4"></i>
              2. Acidity factor \\(f_{\\text{pH}}(\\text{pH})\\)
            </span>
            <div class="text-xs text-[#DFEFF6] py-1.5 font-mono text-center bg-[#14162e] rounded p-2">
              $$f_{\\text{pH}}(\\text{pH}) = \\exp\\left( -\\frac{(\\text{pH} - 7.20)^2}{2 \\cdot 0.55^2} \\right)$$
            </div>
            <p class="text-xs sm:text-sm text-[#DFEFF6]/85 leading-relaxed">
              <strong>Narrow physiological window:</strong><br>
              A Gaussian with standard deviation \\(\\sigma_{\\text{pH}} = 0.55\\). Maximum enzyme activity and cell membrane lipid stability occur at \\(\\text{pH} = 7.20\\).
            </p>
          </div>
          <div class="bg-[#1B1D3A] p-4 rounded-xl border border-[#4043A0] space-y-2.5">
            <span class="text-emerald-400 font-bold block flex items-center gap-1.5 text-sm">
              <i data-lucide="candy" class="w-4 h-4"></i>
              3. Glucose factor \\(f_G(G)\\)
            </span>
            <div class="text-[11px] text-[#DFEFF6] py-1.5 font-mono text-center bg-[#14162e] rounded p-2 overflow-x-auto">
              $$f_G(G) = \\begin{cases} \\frac{G / (G + 0.5)}{4.5 / (4.5 + 0.5)} & G \\le 4.5 \\\\ \\frac{1}{1 + 0.12(G - 4.5)^{1.6}} & G > 4.5 \\end{cases}$$
            </div>
            <p class="text-xs sm:text-sm text-[#DFEFF6]/85 leading-relaxed">
              <strong>Monod kinetics &amp; inhibition:</strong><br>
              Enzymatic saturation by the substrate up to \\(4.5\\text{ g/L}\\). Above that, growth is inhibited non-linearly by toxic lactate and medium hyperosmolality.
            </p>
          </div>
        `,
    'ml.model.assumption': `
          <div class="flex items-center gap-2 text-amber-300 font-bold text-sm sm:text-base">
            <i data-lucide="info" class="w-5 h-5 text-amber-400 shrink-0"></i>
            <span>Engineering assumption: simplified interactions between parameters</span>
          </div>
          <p class="text-xs sm:text-sm text-[#DFEFF6]/90 leading-relaxed">
            In a living mammalian cell the parameters show <em>dynamic mutual interactions</em> (e.g. a higher temperature speeds up cell metabolism, which leads to faster glucose consumption and increased lactic acid production, which in turn acidifies the medium and lowers the pH). This simulator uses a <strong>multiplicative model</strong> without higher-order non-linear cross-interactions (\\(T \\times \\text{pH} \\times G\\)).
          </p>
          <p class="text-xs sm:text-sm text-[#DFEFF6]/85 leading-relaxed">
            This is a <strong>deliberate engineering simplification</strong> (standard practice in <em>Response Surface Methodology – RSM</em>) that allows an intuitive demonstration of gradient climbing and the calculation of partial derivatives without the unnecessary complexity of non-linear systems of kinetic differential equations (ODEs). In a real industrial bioreactor this isolation of parameters is ensured by process control (PID controllers dosing alkaline NaOH buffer and oxygen).
          </p>
        `,
    'ml.model.gradCalc': `
            <strong class="text-white flex items-center gap-2 font-sans text-sm sm:text-base">
              <i data-lucide="calculator" class="w-4 h-4 text-cyan-300"></i>
              Computing the gradient vector \\(\\nabla f\\):
            </strong>
            <p class="text-xs sm:text-sm text-[#DFEFF6]/85 leading-relaxed">
              The partial derivatives \\(\\nabla f = [\\frac{\\partial f}{\\partial T}, \\frac{\\partial f}{\\partial \\text{pH}}, \\frac{\\partial f}{\\partial G}]^T\\) give the direction of the fastest increase. The algorithm computes them numerically using central difference quotients:
              \\(\\frac{\\partial f}{\\partial x_i} \\approx \\frac{f(x_i + \\epsilon) - f(x_i - \\epsilon)}{2\\epsilon}\\).
            </p>
          `,
    'ml.3d.title': 'Interactive 3D Viability Landscape (Surface Plot)',
    'ml.3d.overlay': `
              3D Surface: pH &bull; Temp &bull; Viability
            `,
    'ml.3d.formula': 'Z = f(T, pH, Glucose)',
    'ml.3d.axes': 'Axes: pH (left to right), Temp (depth), Viability (height)',
    'ml.3d.rotate': 'Rotate the plot with your mouse or finger!',
    'ml.opt.title': 'Gradient Optimisation Status',
    'ml.opt.step': 'Optimisation step:',
    'ml.opt.grad': 'Gradient vector \\(\\nabla f\\):',
    'ml.opt.viab': 'Viability at point:',
    'ml.opt.whyZero': `
              <strong class="text-white text-sm">Why is the gradient [0, 0, 0] at the summit?</strong><br>
              The gradient vector \\(\\nabla f\\) measures the <em>slope of the hillside</em>. At the very top of the mountain the ground becomes flat (\\(\\nabla f = \\mathbf{0}\\)). The vector of <strong>resulting optimal parameters</strong> is:
              <span class="text-emerald-400 font-mono font-bold block mt-1">[T = 37.0°C, pH = 7.20, G = 4.5 g/L]</span>
            `,
    'ml.opt.resT': 'Optimal T',
    'ml.opt.resPH': 'Optimal pH',
    'ml.opt.resG': 'Optimal glucose',
    'ml.opt.run': 'Run Gradient Climbing',
    'ml.opt.apply': 'Apply the Computed Optimum in the Bioreactor! &rarr;',
    'ml.calc.header': `
            <h4 class="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <i data-lucide="calculator" class="w-5 h-5 text-emerald-400"></i>
              Detailed Step-by-Step Mathematical Calculations (Gradient Ascent)
            </h4>
            <p class="text-xs sm:text-sm text-[#DFEFF6]/80 mt-1">
              Below, the exact values of the partial derivatives, the gradient norm and the displacement vector are logged live for every climbing step.
            </p>
          `,
    'ml.calc.thead': `
                <th class="py-2.5 px-3">Step \\(k\\)</th>
                <th class="py-2.5 px-3">Point \\(\\mathbf{x}_k = (T, \\text{pH}, G)\\)</th>
                <th class="py-2.5 px-3">Viability \\(f(\\mathbf{x}_k)\\)</th>
                <th class="py-2.5 px-3">Derivatives \\([\\frac{\\partial f}{\\partial T}, \\frac{\\partial f}{\\partial \\text{pH}}, \\frac{\\partial f}{\\partial G}]\\)</th>
                <th class="py-2.5 px-3">Norm \\(\\|\\nabla f\\|\\)</th>
                <th class="py-2.5 px-3">Displacement \\(\\Delta \\mathbf{x}\\)</th>
                <th class="py-2.5 px-3">Slope state</th>
              `,
    'ml.calc.empty': `
                  Click <strong>"Run Gradient Climbing"</strong> above to see the full mathematical calculations logged step by step!
                `,
    'opt.status.idle': 'Waiting',
    'opt.status.running': '3D climbing in progress...',
    'opt.status.done': 'Summit Reached!',
    'opt.grad.ready': 'Ready to start',
    'opt.grad.flat': '(Flat summit)',
    'calc.slope.peak': '★ Summit (Optimum: ∇f ≈ 0)',
    'calc.slope.climb': '↗ Climbing uphill',

    'chart.temp': 'Temperature (°C)',
    'chart.ph': 'Acidity (pH)',
    'chart.glucose': 'Glucose (g/L)',
    'chart.peak': 'OPTIMUM SUMMIT (98.2%)',
    'chart.drag': '🖱️ Drag with the mouse to rotate the 3D plot',
    'chart.tangent': 'Tangent plane ∇f',

    // --- Stopka ---
    'footer.credit': 'Project prepared for the <a href="https://biologiacyfrowa.github.io/website_BC/" target="_blank" rel="noopener noreferrer" class="font-bold underline hover:text-[#C4455C] transition-colors">Digital Biologists Student Research Club, University of Lodz</a>',
    'footer.program': 'Degree programme: Digital Biology and Biomedicine, University of Lodz',

    // --- Okno sukcesu ---
    'modal.ai.title': 'A Triumph of Digital and Experimental Biology!',
    'modal.ai.desc': 'After the gradient algorithm computed the optimum and you verified the sample with trypan blue in the lab, you achieved {v} viability and maximum bioreactor productivity!',
    'modal.manual.title': 'Outstanding Culture Result!',
    'modal.manual.desc': 'You achieved an outstanding viability of {v} CHO cells!',
    'modal.stats': `
        <div class="flex justify-between">
          <span class="text-[#DFEFF6]/70 font-sans">Cell membrane integrity:</span>
          <span class="text-emerald-400 font-bold font-sans">✓ Almost 100% intact</span>
        </div>
        <div class="flex justify-between">
          <span class="text-[#DFEFF6]/70 font-sans">Viable cell density (VCD):</span>
          <span class="text-cyan-300 font-bold">~8.5 M/mL</span>
        </div>
        <div class="flex justify-between">
          <span class="text-[#DFEFF6]/70 font-sans">Lab time saved:</span>
          <span class="text-emerald-400 font-bold">~4 weeks</span>
        </div>
        <div class="flex justify-between">
          <span class="text-[#DFEFF6]/70 font-sans">Reagent budget saved:</span>
          <span class="text-amber-300 font-bold">~15,000 – 40,000 PLN</span>
        </div>
      `,
    'modal.close': `
          Great! Keep exploring
        `,
  },
});

// Teksty statyczne są już w DOM-ie: zapamiętaj wersję PL i zastosuj zapisany język.
I18n.init();
