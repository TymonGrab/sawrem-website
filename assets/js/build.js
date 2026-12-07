// Hero background: a small street of historic buildings drawn in gold hairlines behind the logo.
// The tall 19th-century tenement in the middle is flanked by two smaller neighbours: a Baroque
// townhouse with a stepped, scrolled gable (left) and a neoclassical house with a pediment (right).
// They build themselves on a loop — foundations, structure, windows & doors, façade ornament,
// roof — then the windows light up, it holds, fades out, and starts again.
// Every line is an SVG path with pathLength=1, so its stroke-dashoffset (1 → 0) draws it.

(() => {
  const svgHost = document.getElementById('hero-build');
  if (!svgHost) return;

  // Each building is drawn in its own local coordinates (ground line at y = 700) and then
  // placed along the street. parts[stage] holds [d, cls] pairs; windows are the panes that glow.
  function building() {
    const b = { parts: [[], [], [], [], []], windows: [] };
    b.path = (st, d, cls = '') => b.parts[st].push([d, cls]);
    b.line = (st, x1, y1, x2, y2, cls = '') => b.path(st, `M${x1} ${y1}L${x2} ${y2}`, cls);
    b.rect = (st, x, y, w, h, cls = '') => b.path(st, `M${x} ${y}h${w}v${h}h${-w}Z`, cls);
    b.circle = (st, cx, cy, r, cls = '') => b.path(st, `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`, cls);
    b.win = (st, x, top, w, h) => {                       // casement window with cross bars
      b.rect(st, x - w / 2, top, w, h, 'gold');
      b.line(st, x, top, x, top + h, 'fine');
      b.line(st, x - w / 2, top + h * .32, x + w / 2, top + h * .32, 'fine');
      b.windows.push([x - w / 2 + 2, top + 2, w - 4, h - 4]);
    };
    // horizontal joints of a rusticated ground floor, skipping the openings [[centre, half-width]]
    b.rustication = (st, l, r, from, to, openings) => {
      for (let y = from; y > to; y -= 16) {
        let x0 = l;
        openings.forEach(([cx, hw]) => { if (cx - hw - 4 > x0) b.line(st, x0, y, cx - hw - 4, y, 'fine'); x0 = cx + hw + 4; });
        b.line(st, x0, y, r, y, 'fine');
      }
    };
    return b;
  }
  const arch = (x, top, w, h) => { const r = w / 2; return `M${x - r} ${top + h}V${top + r}A${r} ${r} 0 0 1 ${x + r} ${top + r}V${top + h}Z`; };
  const GROUND = 700;

  // ---------- Centre: tall tenement (local width 600) ----------
  const main = building();
  {
    const { line, path, rect, win } = main;
    const L = 80, R = 520, F1 = 570, F2 = 450, F3 = 340, CORNICE = 240, EAVES = 212;
    const COLS = [124, 212, 300, 388, 476];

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
    COLS.forEach((x) => win(2, x, F1 - 104, 44, 86));         // piano nobile — tallest
    COLS.forEach((x) => win(2, x, F2 - 90, 42, 76));
    COLS.forEach((x) => win(2, x, F3 - 78, 40, 64));
    path(2, arch(300, GROUND - 112, 70, 112), 'gold');        // main portal
    line(2, 300, GROUND - 77, 300, GROUND, 'fine');
    [124, 212, 388, 476].forEach((x) => {                     // arched ground-floor openings
      path(2, arch(x, GROUND - 98, 52, 84), 'gold');
      main.windows.push([x - 23, GROUND - 70, 46, 54]);
    });

    // Stage 3 — façade ornament: pediments, hoods, balcony, rustication, cornice with dentils
    COLS.forEach((x) => path(3, `M${x - 30} ${F1 - 110}L${x} ${F1 - 132}L${x + 30} ${F1 - 110}Z`, 'gold'));
    COLS.forEach((x) => { line(3, x - 28, F2 - 96, x + 28, F2 - 96, 'gold'); line(3, x - 24, F2 - 100, x + 24, F2 - 100, 'fine'); });
    COLS.forEach((x) => line(3, x - 24, F1 - 4, x + 24, F1 - 4, 'fine'));   // sills
    rect(3, 262, F1 - 2, 76, 8, 'gold');                                    // balcony slab
    for (let x = 266; x <= 334; x += 8) line(3, x, F1 + 6, x, F1 + 24, 'fine');
    line(3, 262, F1 + 24, 338, F1 + 24, 'fine');
    main.rustication(3, L, R, GROUND - 16, F1 + 8, [[124, 26], [212, 26], [300, 35], [388, 26], [476, 26]]);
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
      main.windows.push([x - 11, 162, 22, 36]);
    });
    rect(4, 150, 66, 18, 34, 'gold'); rect(4, 432, 66, 18, 34, 'gold');
    line(4, 146, 66, 172, 66, 'fine'); line(4, 428, 66, 454, 66, 'fine');
  }

  // ---------- Left: Baroque townhouse with a stepped, scrolled gable (local width 300) ----------
  const left = building();
  {
    const { line, path, rect, win, circle } = left;
    const L = 20, R = 280, G1 = 604, U1 = 514, CORNICE = 430;
    const COLS = [80, 150, 220];

    line(0, -120, GROUND, 320, GROUND, 'gold');
    rect(0, L - 14, GROUND, R - L + 28, 12, 'gold');
    line(0, L - 6, GROUND - 14, R + 6, GROUND - 14, 'fine');

    line(1, L, GROUND, L, CORNICE, 'gold'); line(1, R, GROUND, R, CORNICE, 'gold');
    [G1, U1].forEach((y) => line(1, L, y, R, y, 'gold'));
    for (let y = G1 - 4, i = 0; y > CORNICE + 10; y -= 20, i++) {
      const w = i % 2 ? 10 : 18;
      rect(1, L, y - 16, w, 16, 'fine'); rect(1, R - w, y - 16, w, 16, 'fine');
    }

    COLS.forEach((x) => win(2, x, G1 - 78, 36, 64));
    COLS.forEach((x) => win(2, x, U1 - 70, 34, 56));
    path(2, arch(150, GROUND - 92, 48, 92), 'gold');           // door
    line(2, 150, GROUND - 68, 150, GROUND, 'fine');
    [80, 220].forEach((x) => {
      path(2, arch(x, GROUND - 82, 40, 66), 'gold');
      left.windows.push([x - 17, GROUND - 60, 34, 42]);
    });
    win(2, 150, 390, 30, 34);                                  // gable window

    COLS.forEach((x) => path(3, `M${x - 24} ${G1 - 84}Q${x} ${G1 - 102} ${x + 24} ${G1 - 84}`, 'gold')); // arched hoods
    COLS.forEach((x) => line(3, x - 21, U1 - 76, x + 21, U1 - 76, 'gold'));
    COLS.forEach((x) => { line(3, x - 21, G1 - 10, x + 21, G1 - 10, 'fine'); line(3, x - 20, U1 - 10, x + 20, U1 - 10, 'fine'); });
    [115, 185].forEach((x) => line(3, x, G1, x, CORNICE, 'fine'));                 // pilaster lines
    left.rustication(3, L, R, GROUND - 16, G1 + 8, [[80, 20], [150, 24], [220, 20]]);
    [G1, U1].forEach((y) => line(3, L - 5, y - 4, R + 5, y - 4, 'fine'));
    line(3, L - 10, CORNICE, R + 10, CORNICE, 'gold');
    line(3, L - 6, CORNICE - 6, R + 6, CORNICE - 6, 'fine');

    // Stage 4 — the gable: scrolled steps rising to a curved crown, ledges, oculus and finial
    path(4, `M30 ${CORNICE - 6}C30 404 62 404 62 384V350C62 330 92 330 92 314V292Q150 246 208 292V314C208 330 238 330 238 350V384C238 404 270 404 270 ${CORNICE - 6}`, 'gold');
    line(4, 62, 384, 238, 384, 'fine'); line(4, 92, 314, 208, 314, 'fine');
    circle(4, 150, 349, 14, 'gold');
    left.windows.push([141, 340, 18, 18]);
    line(4, 150, 269, 150, 240, 'gold'); circle(4, 150, 234, 5, 'fine');
    [[62, 384], [238, 384], [92, 314], [208, 314]].forEach(([x, y]) => circle(4, x, y - 5, 3, 'fine')); // small urns
  }

  // ---------- Right: neoclassical house with pilasters and a pediment (local width 300) ----------
  const right = building();
  {
    const { line, path, rect, win, circle } = right;
    const L = 20, R = 280, G1 = 600, U1 = 510, CORNICE = 420;
    const COLS = [78, 150, 222];

    line(0, -20, GROUND, 420, GROUND, 'gold');
    rect(0, L - 14, GROUND, R - L + 28, 12, 'gold');
    line(0, L - 6, GROUND - 14, R + 6, GROUND - 14, 'fine');

    line(1, L, GROUND, L, CORNICE, 'gold'); line(1, R, GROUND, R, CORNICE, 'gold');
    [G1, U1].forEach((y) => line(1, L, y, R, y, 'gold'));

    COLS.forEach((x) => win(2, x, G1 - 76, 36, 62));
    COLS.forEach((x) => win(2, x, U1 - 70, 34, 54));
    path(2, arch(150, GROUND - 94, 48, 94), 'gold');           // door
    line(2, 150, GROUND - 70, 150, GROUND, 'fine');
    [78, 222].forEach((x) => {
      path(2, arch(x, GROUND - 84, 40, 68), 'gold');
      right.windows.push([x - 17, GROUND - 62, 34, 44]);
    });

    COLS.forEach((x) => path(3, `M${x - 24} ${G1 - 80}L${x} ${G1 - 94}L${x + 24} ${G1 - 80}Z`, 'gold')); // window pediments
    COLS.forEach((x) => { line(3, x - 20, G1 - 10, x + 20, G1 - 10, 'fine'); line(3, x - 20, U1 - 10, x + 20, U1 - 10, 'fine'); });
    [36, 114, 186, 264].forEach((x) => {                       // giant-order pilasters with capitals
      rect(3, x - 5, CORNICE + 6, 10, G1 - CORNICE - 6, 'fine');
      line(3, x - 8, CORNICE + 6, x + 8, CORNICE + 6, 'gold');
    });
    right.rustication(3, L, R, GROUND - 16, G1 + 8, [[78, 20], [150, 24], [222, 20]]);
    line(3, L - 5, G1 - 4, R + 5, G1 - 4, 'fine');
    line(3, L - 10, CORNICE, R + 10, CORNICE, 'gold');
    line(3, L - 16, CORNICE - 8, R + 16, CORNICE - 8, 'gold');
    for (let x = L - 4; x <= R + 4; x += 12) rect(3, x, CORNICE, 5, 6, 'fine'); // dentils

    // Stage 4 — pediment with tympanum oculus and acroteria
    path(4, `M${L - 16} ${CORNICE - 8}L150 350L${R + 16} ${CORNICE - 8}Z`, 'gold');
    path(4, `M${L + 14} ${CORNICE - 14}L150 364L${R - 14} ${CORNICE - 14}Z`, 'fine');
    circle(4, 150, 392, 10, 'gold');
    right.windows.push([144, 386, 12, 12]);
    rect(4, 145, 338, 10, 12, 'gold');
    rect(4, L - 16, CORNICE - 20, 10, 12, 'fine'); rect(4, R + 6, CORNICE - 20, 10, 12, 'fine');
  }

  // ---------- Street layout (viewBox 1400 × 760) ----------
  // x: where each building's local origin sits; delay: how far into the build it starts;
  // dim: side buildings are a touch fainter so the centre stays the focus.
  const W = 1400;
  const street = [
    { b: left, x: 160, delay: .07, dim: .82 },
    { b: main, x: 400, delay: 0, dim: 1 },
    { b: right, x: 940, delay: .12, dim: .82 },
  ];

  const grid = [];
  for (let x = 20; x <= W - 20; x += 40) grid.push(`M${x} 40V740`);
  for (let y = 40; y <= 740; y += 40) grid.push(`M20 ${y}H${W - 20}`);
  const rectsOf = (b) => b.windows.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('');
  svgHost.innerHTML = `
    <svg viewBox="400 0 600 760" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="pane" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffe9a6"/><stop offset="1" stop-color="#e6c84a"/>
        </linearGradient>
      </defs>
      <path class="b-grid" d="${grid.join('')}"/>
      <path class="b-axis" d="M700 40V740"/>
      <text class="b-dim" x="700" y="${GROUND + 30}">21,40 m</text>
      ${street.map(({ b, x, dim }) => `<g class="b-house" transform="translate(${x} 0)" opacity="${dim}">
        <g class="b-panes">${rectsOf(b)}</g>
        ${b.parts.map((list, st) => `<g class="b-stage" data-stage="${st}">${
          list.map(([d, cls]) => `<path d="${d}" class="${cls}" pathLength="1"/>`).join('')}</g>`).join('')}
      </g>`).join('')}
    </svg>`;

  const svg = svgHost.querySelector('svg');
  const houses = [...svg.querySelectorAll('.b-house')].map((g, i) => ({
    delay: street[i].delay,
    stages: [...g.querySelectorAll('.b-stage')].map((s) => [...s.querySelectorAll('path')]),
  }));
  const panes = [...svg.querySelectorAll('.b-panes rect')];
  const paneOrder = panes.map((_, i) => i).sort(() => Math.random() - .5); // lights come on in random order

  // Show as much of the street as the hero's shape allows: the full street on wide screens,
  // just the centre building on phones (the neighbours are cropped at the screen edges).
  function fit() {
    const { width, height } = svgHost.getBoundingClientRect();
    if (!width || !height) return;
    const vw = Math.min(W, Math.max(600, (760 * width) / height));
    svg.setAttribute('viewBox', `${(W - vw) / 2} 0 ${vw} 760`);
  }
  fit();
  new ResizeObserver(fit).observe(svgHost);

  // Each stage owns a slice of the build progress; inside it, its lines draw one after another
  const SLICES = [[0, .14], [.14, .32], [.32, .52], [.52, .72], [.72, .88], [.88, 1]];
  const clamp = (v) => Math.min(1, Math.max(0, v));
  function draw(p) {
    houses.forEach(({ delay, stages }) => {
      const hp = clamp((p - delay) / (SLICES[5][0] - delay) * SLICES[5][0]); // neighbours start later, all finish together
      stages.forEach((paths, st) => {
        const [a, b] = SLICES[st];
        const sp = clamp((hp - a) / (b - a));
        const n = paths.length;
        paths.forEach((el, i) => {
          const start = (i / n) * .55;
          el.style.strokeDashoffset = 1 - clamp((sp - start) / .45);
        });
      });
    });
    const light = clamp((p - SLICES[5][0]) / (SLICES[5][1] - SLICES[5][0]));
    paneOrder.forEach((idx, k) => {
      panes[idx].style.opacity = clamp(light * 1.6 - (k / panes.length) * .6) * .85;
    });
    svg.style.setProperty('--grid', 1 - light);       // grid fades as the lights come on
  }

  // Timeline (ms): wait for the logo to settle, build, hold lit, fade out, short pause, repeat
  const START = 1800, BUILD = 10500, HOLD = 3500, FADE = 1400, GAP = 900;
  const CYCLE = BUILD + HOLD + FADE + GAP;
  const ease = (x) => (x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { draw(1); return; } // finished drawing, no motion

  let t0 = null, visible = true, raf = 0, built = false;
  function frame(now) {
    if (t0 === null) t0 = now + START;
    const t = now - t0;
    // Tell the page once the first build has finished (the hero logo then moves aside)
    if (!built && t >= BUILD) { built = true; document.dispatchEvent(new CustomEvent('hero:built')); }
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
