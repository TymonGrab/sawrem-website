// Hero background: a 19th-century tenement facade drawn in gold hairlines behind the logo.
// It builds itself on a loop — foundations, structure, windows & doors, façade ornament,
// roof — then the windows light up, it holds, fades out, and starts again.
// Every line is an SVG path with pathLength=1, so its stroke-dashoffset (1 → 0) draws it.

(() => {
  const svgHost = document.getElementById('hero-build');
  if (!svgHost) return;

  // ---------- Geometry (viewBox 600 × 760) ----------
  const L = 80, R = 520;                       // facade walls
  const GROUND = 700, F1 = 570, F2 = 450, F3 = 340, CORNICE = 240, EAVES = 212;
  const COLS = [124, 212, 300, 388, 476];      // window axes
  const parts = [[], [], [], [], []];          // stroke paths per stage: [d, cls]
  const windows = [];                          // glowing panes for the final stage
  const line = (st, x1, y1, x2, y2, cls = '') => parts[st].push([`M${x1} ${y1}L${x2} ${y2}`, cls]);
  const path = (st, d, cls = '') => parts[st].push([d, cls]);
  const rect = (st, x, y, w, h, cls = '') => path(st, `M${x} ${y}h${w}v${h}h${-w}Z`, cls);
  const arch = (x, top, w, h) => { const r = w / 2; return `M${x - r} ${top + h}V${top + r}A${r} ${r} 0 0 1 ${x + r} ${top + r}V${top + h}Z`; };

  // Stage 0 — foundations: ground line, footing, plinth, dimension line
  line(0, 20, GROUND, 580, GROUND, 'gold');
  rect(0, 66, GROUND, 468, 14, 'gold');
  line(0, 66, GROUND + 28, 66, GROUND + 40, 'fine'); line(0, 534, GROUND + 28, 534, GROUND + 40, 'fine');
  line(0, 66, GROUND + 34, 534, GROUND + 34, 'fine');
  line(0, 62, GROUND + 30, 70, GROUND + 38, 'fine'); line(0, 530, GROUND + 30, 538, GROUND + 38, 'fine');
  line(0, L - 6, GROUND - 14, R + 6, GROUND - 14, 'fine');

  // Stage 1 — structure: walls, floor lines, corner quoins
  line(1, L, GROUND, L, CORNICE, 'gold'); line(1, R, GROUND, R, CORNICE, 'gold');
  [F1, F2, F3].forEach((y) => line(1, L, y, R, y, 'gold'));
  for (let y = F1 - 4, i = 0; y > CORNICE + 12; y -= 22, i++) {
    const w = i % 2 ? 14 : 24;
    rect(1, L, y - 18, w, 18, 'fine'); rect(1, R - w, y - 18, w, 18, 'fine');
  }

  // Stage 2 — windows & doors
  const win = (st, x, top, w, h) => {                     // casement window with cross bars
    rect(st, x - w / 2, top, w, h, 'gold');
    line(st, x, top, x, top + h, 'fine');
    line(st, x - w / 2, top + h * .32, x + w / 2, top + h * .32, 'fine');
    windows.push([x - w / 2 + 2, top + 2, w - 4, h - 4]);
  };
  COLS.forEach((x) => win(2, x, F1 - 104, 44, 86));         // piano nobile — tallest
  COLS.forEach((x) => win(2, x, F2 - 90, 42, 76));
  COLS.forEach((x) => win(2, x, F3 - 78, 40, 64));
  path(2, arch(300, GROUND - 112, 70, 112), 'gold');        // main portal
  line(2, 300, GROUND - 77, 300, GROUND, 'fine');
  [124, 212, 388, 476].forEach((x) => {                     // arched ground-floor openings
    path(2, arch(x, GROUND - 98, 52, 84), 'gold');
    windows.push([x - 23, GROUND - 70, 46, 54]);
  });

  // Stage 3 — façade ornament: pediments, hoods, balcony, rustication, cornice with dentils
  COLS.forEach((x) => path(3, `M${x - 30} ${F1 - 110}L${x} ${F1 - 132}L${x + 30} ${F1 - 110}Z`, 'gold'));
  COLS.forEach((x) => { line(3, x - 28, F2 - 96, x + 28, F2 - 96, 'gold'); line(3, x - 24, F2 - 100, x + 24, F2 - 100, 'fine'); });
  COLS.forEach((x) => line(3, x - 24, F1 - 4, x + 24, F1 - 4, 'fine'));   // sills
  rect(3, 262, F1 - 2, 76, 8, 'gold');                                    // balcony slab
  for (let x = 266; x <= 334; x += 8) line(3, x, F1 + 6, x, F1 + 24, 'fine');
  line(3, 262, F1 + 24, 338, F1 + 24, 'fine');
  const openings = [[124, 26], [212, 26], [300, 35], [388, 26], [476, 26]];
  for (let y = GROUND - 16; y > F1 + 8; y -= 16) {                       // rusticated ground floor
    let x0 = L;
    openings.forEach(([cx, hw]) => { if (cx - hw - 4 > x0) line(3, x0, y, cx - hw - 4, y, 'fine'); x0 = cx + hw + 4; });
    line(3, x0, y, R, y, 'fine');
  }
  [F1, F2, F3].forEach((y) => line(3, L - 6, y - 5, R + 6, y - 5, 'fine')); // string courses
  line(3, L - 12, CORNICE, R + 12, CORNICE, 'gold');
  line(3, L - 18, CORNICE - 12, R + 18, CORNICE - 12, 'gold');
  line(3, L - 24, EAVES, R + 24, EAVES, 'gold');
  for (let x = L - 6; x <= R + 6; x += 12) rect(3, x, CORNICE, 6, 7, 'fine'); // dentils

  // Stage 4 — roof: mansard, dormers, chimneys
  path(4, `M${L - 24} ${EAVES}L${L + 16} 128H${R - 16}L${R + 24} ${EAVES}`, 'gold');
  path(4, `M${L + 16} 128L${L + 60} 100H${R - 60}L${R - 16} 128`, 'gold');
  [180, 300, 420].forEach((x) => {
    path(4, `M${x - 22} ${EAVES - 2}V156A22 22 0 0 1 ${x + 22} 156V${EAVES - 2}`, 'gold');
    rect(4, x - 13, 160, 26, 40, 'fine');
    windows.push([x - 11, 162, 22, 36]);
  });
  rect(4, 150, 66, 18, 34, 'gold'); rect(4, 432, 66, 18, 34, 'gold');
  line(4, 146, 66, 172, 66, 'fine'); line(4, 428, 66, 454, 66, 'fine');

  // ---------- Build the SVG ----------
  const grid = [];
  for (let x = 20; x <= 580; x += 40) grid.push(`M${x} 40V740`);
  for (let y = 40; y <= 740; y += 40) grid.push(`M20 ${y}H580`);
  svgHost.innerHTML = `
    <svg viewBox="0 0 600 760" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="pane" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffe9a6"/><stop offset="1" stop-color="#e6c84a"/>
        </linearGradient>
      </defs>
      <path class="b-grid" d="${grid.join('')}"/>
      <path class="b-axis" d="M300 40V740"/>
      <text class="b-dim" x="300" y="${GROUND + 30}">21,40 m</text>
      <g class="b-panes">${windows.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</g>
      ${parts.map((list, st) => `<g class="b-stage" data-stage="${st}">${
        list.map(([d, cls]) => `<path d="${d}" class="${cls}" pathLength="1"/>`).join('')}</g>`).join('')}
    </svg>`;

  const stageEls = [...svgHost.querySelectorAll('.b-stage')].map((g) => [...g.querySelectorAll('path')]);
  const panes = [...svgHost.querySelectorAll('.b-panes rect')];
  const paneOrder = panes.map((_, i) => i).sort(() => Math.random() - .5); // lights come on in random order
  const svg = svgHost.querySelector('svg');

  // Each stage owns a slice of the scroll progress; inside it, its lines draw one after another
  const SLICES = [[0, .14], [.14, .32], [.32, .52], [.52, .72], [.72, .88], [.88, 1]];
  const clamp = (v) => Math.min(1, Math.max(0, v));
  function draw(p) {
    stageEls.forEach((paths, st) => {
      const [a, b] = SLICES[st];
      const sp = clamp((p - a) / (b - a));
      const n = paths.length;
      paths.forEach((el, i) => {
        const start = (i / n) * .55;
        el.style.strokeDashoffset = 1 - clamp((sp - start) / .45);
      });
    });
    const light = clamp((p - SLICES[5][0]) / (SLICES[5][1] - SLICES[5][0]));
    paneOrder.forEach((idx, k) => {
      panes[idx].style.opacity = clamp(light * 1.6 - (k / panes.length) * .6) * .85;
    });
    svg.style.setProperty('--grid', 1 - light);       // grid fades as the lights come on
  }

  // Timeline (ms): wait for the logo to settle, build, hold lit, fade out, short pause, repeat
  const START = 1800, BUILD = 9500, HOLD = 3500, FADE = 1400, GAP = 900;
  const CYCLE = BUILD + HOLD + FADE + GAP;
  const ease = (x) => (x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { draw(1); return; } // finished drawing, no motion

  let t0 = null, visible = true, raf = 0;
  function frame(now) {
    if (t0 === null) t0 = now + START;
    const t = now - t0;
    if (t < 0) { draw(0); } else {
      const c = t % CYCLE;
      if (c < BUILD) { draw(ease(c / BUILD)); svg.style.opacity = 1; }
      else if (c < BUILD + HOLD) { draw(1); svg.style.opacity = 1; }
      else if (c < BUILD + HOLD + FADE) { draw(1); svg.style.opacity = 1 - (c - BUILD - HOLD) / FADE; }
      else { draw(0); svg.style.opacity = 1; }
    }
    if (visible) raf = requestAnimationFrame(frame);
  }
  // Only animate while the hero is on screen
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
  }).observe(svgHost);
})();
