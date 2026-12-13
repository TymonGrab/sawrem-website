// Shared layout (header, menu, footer, lightbox, logo intro) so every page stays in sync.
// Needs logo.js and i18n.js loaded first.

const NAV = [
  ['index.html', 'nav.company'],      // home page
  ['realizacje.html', 'nav.projects'],
  ['referencje.html', 'nav.references'],
  ['kontakt.html', 'nav.contact'],
];

const FLAGS = {
  pl: `<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="8" fill="#fff"/><rect y="8" width="24" height="8" fill="#dc143c"/></svg>`,
  en: `<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#fff"/>${
    [0, 2, 4, 6, 8, 10, 12].map((i) => `<rect y="${(i * 16) / 13}" width="24" height="${16 / 13}" fill="#b22234"/>`).join('')
  }<rect width="10.4" height="8.62" fill="#3c3b6e"/>${
    [[1.3,1.2],[3.5,1.2],[5.7,1.2],[7.9,1.2],[2.4,2.9],[4.6,2.9],[6.8,2.9],[1.3,4.6],[3.5,4.6],[5.7,4.6],[7.9,4.6],[2.4,6.3],[4.6,6.3],[6.8,6.3],[1.3,7.8],[3.5,7.8],[5.7,7.8],[7.9,7.8]]
      .map(([x, y]) => `<circle cx="${x + .4}" cy="${y}" r=".45" fill="#fff"/>`).join('')
  }</svg>`,
  de: `<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="5.34" fill="#000"/><rect y="5.33" width="24" height="5.34" fill="#dd0000"/><rect y="10.66" width="24" height="5.34" fill="#ffce00"/></svg>`,
};

function currentPage() {
  const file = location.pathname.split('/').pop() || 'index.html';
  return file === 'projekt.html' ? 'realizacje.html' : file;
}

function langSwitch() {
  return `<div class="lang-switch" role="group" aria-label="Language">${
    LANGS.map((l) => `<button data-lang="${l}" aria-pressed="${l === LANG}" title="${I18N[l]['lang.name']}" aria-label="${I18N[l]['lang.name']}">${FLAGS[l]}</button>`).join('')
  }</div>`;
}

// Dark / light switch next to the flags: a moon in dark mode, a sun in light mode.
// The choice is kept in localStorage; each page applies it in <head> before it draws.
const THEME_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true">
  <path class="th-moon" d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a7 7 0 0 0 10.7 10.7Z"/>
  <g class="th-sun"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.4M12 19.6V22M2 12h2.4M19.6 12H22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/></g>
</svg>`;
const isLight = () => document.documentElement.dataset.theme === 'light';
function themeLabel() { return t(isLight() ? 'theme.toDark' : 'theme.toLight'); }
function setTheme(light) {
  const root = document.documentElement;
  root.classList.add('theme-fade');                      // soft colour change instead of a jump
  if (light) root.dataset.theme = 'light'; else delete root.dataset.theme;
  try { localStorage.setItem('sawrem-theme', light ? 'light' : 'dark'); } catch (e) {}
  const b = document.querySelector('.theme-switch');
  b.setAttribute('aria-pressed', light); b.setAttribute('aria-label', themeLabel()); b.title = themeLabel();
  setTimeout(() => root.classList.remove('theme-fade'), 600);
}

function renderChrome() {
  const here = currentPage();
  const links = NAV.map(([href, key]) =>
    `<a href="${href}" data-i18n="${key}"${href === here ? ' aria-current="page"' : ''}>${t(key)}</a>`).join('');

  document.body.insertAdjacentHTML('afterbegin', `
    <header class="site-header">
      <a class="logo" href="index.html" data-i18n-aria="logo.label" aria-label="${t('logo.label')}">${SAWREM_LOGO}</a>
      <nav class="nav-inline">${links}</nav>
      <div class="header-right">
        ${langSwitch()}
        <button class="theme-switch" aria-pressed="${isLight()}" aria-label="${themeLabel()}" title="${themeLabel()}">${THEME_ICON}</button>
        <button class="burger" data-i18n-aria="menu.label" aria-label="${t('menu.label')}" aria-expanded="false"><i></i><i></i><i></i></button>
      </div>
    </header>
    <div class="menu-overlay" aria-hidden="true" data-lenis-prevent>
      ${links}
      <div class="meta" data-i18n="addr">${t('addr')}</div>
    </div>`);

  document.body.insertAdjacentHTML('beforeend', `
    <footer class="site-footer">
      <span>© ${new Date().getFullYear()} Przedsiębiorstwo Budowlane „SAWREM” sp. z o.o. sp. k.</span>
      <span>ul. Grota Roweckiego 115 B, 52-232 Wrocław · <span data-i18n="taxid">${t('taxid')}</span> 899-28-23-067</span>
    </footer>`);

  const burger = document.querySelector('.burger');
  const overlay = document.querySelector('.menu-overlay');
  burger.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    if (window.lenis) open ? lenis.stop() : lenis.start(); // freeze the page behind the menu
    burger.setAttribute('aria-expanded', open);
    overlay.setAttribute('aria-hidden', !open);
  });

  document.addEventListener('click', (e) => {
    const b = e.target.closest('.lang-switch button');
    if (b) setLang(b.dataset.lang);
  });
  const themeBtn = document.querySelector('.theme-switch');
  themeBtn.addEventListener('click', () => setTheme(!isLight()));
  onLang(() => { themeBtn.setAttribute('aria-label', themeLabel()); themeBtn.title = themeLabel(); });

  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Adds the hover circles to every .btn (once per button). The label moves into its own span so
// translations can replace the text without wiping out the circles.
const BTN_DELAYS = [0, .07, .03, .1, .05, .12]; // staggered so the circles don't grow in lockstep
function enhanceButtons(root = document) {
  root.querySelectorAll('.btn:not([data-enhanced])').forEach((btn) => {
    btn.dataset.enhanced = '';
    const label = document.createElement('span');
    label.className = 'btn-label';
    label.innerHTML = btn.innerHTML;
    if (btn.dataset.i18n) { label.dataset.i18n = btn.dataset.i18n; delete btn.dataset.i18n; }
    const fill = document.createElement('span');
    fill.className = 'btn-fill';
    fill.setAttribute('aria-hidden', 'true');
    fill.innerHTML = BTN_DELAYS.map((d, i) =>
      `<i class="top" style="left:${i * 20}%;--d:${d}s"></i>` +
      `<i class="bottom" style="left:${10 + i * 20}%;--d:${BTN_DELAYS[(i + 3) % 6]}s"></i>`).join('');
    btn.replaceChildren(fill, label);
  });
}

// Lightbox: lightbox.open(urls, startIndex, captionFn?)
// captionFn(i) may return HTML for a side panel (used for reference letters).
const lightbox = (() => {
  let urls = [], idx = 0, el, img, count, panel, captionFn = null;
  function build() {
    document.body.insertAdjacentHTML('beforeend', `
      <div class="lightbox" role="dialog" aria-modal="true" data-i18n-aria="lb.label" aria-label="${t('lb.label')}">
        <div class="lb-stage" data-lenis-prevent><img alt=""><aside class="lb-panel"></aside></div>
        <button class="lb-btn lb-close" data-i18n="lb.close">${t('lb.close')}</button>
        <button class="lb-btn lb-prev" data-i18n="lb.prev">${t('lb.prev')}</button>
        <button class="lb-btn lb-next" data-i18n="lb.next">${t('lb.next')}</button>
        <span class="lb-btn lb-count"></span>
      </div>`);
    el = document.querySelector('.lightbox');
    img = el.querySelector('img');
    count = el.querySelector('.lb-count');
    panel = el.querySelector('.lb-panel');
    el.querySelector('.lb-stage').addEventListener('click', (e) => { if (e.target.classList.contains('lb-stage')) close(); });
    el.querySelector('.lb-close').onclick = close;
    el.querySelector('.lb-prev').onclick = () => show(idx - 1);
    el.querySelector('.lb-next').onclick = () => show(idx + 1);
    el.addEventListener('click', (e) => { if (e.target === el) close(); });
    addEventListener('keydown', (e) => {
      if (!el.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }
  function show(i) {
    idx = (i + urls.length) % urls.length;
    img.src = urls[idx];
    count.textContent = `${idx + 1} / ${urls.length}`;
    const html = captionFn ? captionFn(idx) : '';
    panel.innerHTML = html || '';
    el.classList.toggle('has-panel', !!html);
  }
  function open(list, start = 0, caption = null) {
    if (!el) build();
    urls = list; captionFn = caption; show(start);
    el.classList.toggle('single', urls.length < 2); // no prev/next/count for a single image
    el.classList.add('open');
    document.body.style.overflow = 'hidden';
    window.lenis?.stop();
  }
  function close() { el.classList.remove('open'); document.body.style.overflow = ''; window.lenis?.start(); }
  return { open };
})();

// ---------- Logo intro ----------
// Plays once per browser session: the house is traced, fills with yellow and drains back to
// an outline, "sawrem" slides out from behind the house, the two small lines drop/rise in,
// then the whole logo flies into its place in the header while the curtain lifts.
// Click/tap or any key skips it. Skipped entirely for reduced-motion users.
function playIntro() {
  let seen = false;
  try { seen = sessionStorage.getItem('sawrem-intro') === '1'; } catch (e) {}
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const force = new URLSearchParams(location.search).has('intro');
  if ((seen || reduce) && !force) return;
  try { sessionStorage.setItem('sawrem-intro', '1'); } catch (e) {}

  document.body.insertAdjacentHTML('beforeend', `
    <div class="intro-splash" aria-hidden="true">
      <div class="intro-logo">${SAWREM_LOGO}</div>
    </div>`);
  const splash = document.querySelector('.intro-splash');
  const holder = splash.querySelector('.intro-logo');
  const svg = holder.querySelector('svg');
  document.body.classList.add('intro-running');

  // Extra layers for the house: a traced outline and a rising fill
  const house = svg.querySelector('.lg-house');
  const NS = 'http://www.w3.org/2000/svg';
  const trace = document.createElementNS(NS, 'path');
  trace.setAttribute('d', 'M-23.35 32.1 L-23.35 -19.7 L0 -31.65 L23.5 -19.7 L23.5 32.1 Z');
  trace.setAttribute('class', 'lg-trace');
  trace.setAttribute('pathLength', '1');
  const fill = document.createElementNS(NS, 'path');
  fill.setAttribute('d', 'M-25.6 34.3L-25.6 -21.1L0 -34.2L25.8 -21.1L25.8 34.3Z');
  fill.setAttribute('class', 'lg-fill');
  house.append(fill, trace);

  // "sawrem" is revealed from behind the house's right wall
  const clip = document.createElementNS(NS, 'clipPath');
  clip.id = 'lg-reveal';
  // Coordinates are local to the "sawrem" group; x = -121.5 lines up with the house's right wall
  clip.innerHTML = '<rect x="-121.5" y="-30" width="260" height="60"/>';
  svg.prepend(clip);
  svg.querySelector('.lg-main').setAttribute('clip-path', 'url(#lg-reveal)');

  requestAnimationFrame(() => requestAnimationFrame(() => splash.classList.add('play')));

  let done = false;
  const timers = [];
  function finish(skip) {
    if (done) return; done = true;
    timers.forEach(clearTimeout);
    // On the home page the intro lands on the big hero logo; elsewhere on the header logo
    const target = document.querySelector('.head-logo svg') || document.querySelector('.site-header .logo svg');
    const from = svg.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    if (!skip && to.width) {
      const s = to.width / from.width;
      holder.style.transformOrigin = '0 0';
      holder.style.transform = `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${s})`;
      holder.classList.add('fly');
    }
    splash.classList.add('lift');
    setTimeout(() => {
      splash.remove();
      window.lenis?.start();
      document.body.classList.remove('intro-running');
    }, skip ? 450 : 1100);
  }
  timers.push(setTimeout(() => finish(false), 2600));
  splash.addEventListener('click', () => finish(true));
  addEventListener('keydown', () => finish(true), { once: true });
}

// .reveal elements animate in (CSS adds the motion) the first time they scroll into view.
// Inside a [data-reveal-group] they all start together when the group appears (their
// --d delays stagger them) — needed because a fully clipped element never counts as visible.
function revealOnScroll() {
  const groups = [...document.querySelectorAll('[data-reveal-group]')];
  const loose = [...document.querySelectorAll('.reveal')].filter((e) => !e.closest('[data-reveal-group]'));
  const show = (el) => (el.matches('[data-reveal-group]') ? el.querySelectorAll('.reveal') : [el]).forEach((x) => x.classList.add('in'));
  if (!('IntersectionObserver' in window)) { [...groups, ...loose].forEach(show); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  [...groups, ...loose].forEach((e) => io.observe(e));
}

// Weighted scrolling in the home-page hero only. At the top of the hero the page glides a beat
// behind the wheel or swipe and eases to a stop, so it feels heavy and "resists". From a quarter
// of the way into the hero to just past it, that weight blends smoothly away (no sudden switch),
// and below the hero scrolling feels normal. Other pages use plain browser scrolling. Uses Lenis; skipped
// for reduced motion. Elements with data-lenis-prevent always scroll normally.
const SCROLL_HEAVY = { lerp: 0.035, wheel: 0.55, touchLerp: 0.032, touch: 0.6 };
const SCROLL_LIGHT = { lerp: 0.12,  wheel: 1,    touchLerp: 0.1,   touch: 1 };
function smoothScroll() {
  const hero = document.querySelector('.page-head.has-logo');
  if (!hero || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/lenis@1.3.28/dist/lenis.min.js';
  s.onload = () => {
    const H = SCROLL_HEAVY, Lt = SCROLL_LIGHT;
    window.lenis = new Lenis({
      autoRaf: true, anchors: { offset: -72 },
      syncTouch: true, // touch always goes through Lenis so swipes never change behaviour mid-gesture
      lerp: H.lerp, wheelMultiplier: H.wheel, syncTouchLerp: H.touchLerp, touchMultiplier: H.touch,
    });
    const mix = (a, b, f) => a + (b - a) * f;
    const mixLog = (a, b, f) => Math.exp(mix(Math.log(a), Math.log(b), f)); // even-feeling change for lerp
    const smooth = (x) => x * x * (3 - 2 * x);
    function blend() {
      const h = hero.offsetHeight;
      // blend from 25% into the hero to 40% past its height: 0 = heavy … 1 = light
      const f = smooth(Math.min(1, Math.max(0, (lenis.scroll - h * 0.25) / (h * 1.15))));
      lenis.options.lerp = mixLog(H.lerp, Lt.lerp, f);
      lenis.options.syncTouchLerp = mixLog(H.touchLerp, Lt.touchLerp, f);
      lenis.options.wheelMultiplier = mix(H.wheel, Lt.wheel, f);
      lenis.options.touchMultiplier = mix(H.touch, Lt.touch, f);
      // Lenis keeps its own copy of the wheel/touch distances, so update that too
      if (lenis.virtualScroll?.options) {
        lenis.virtualScroll.options.wheelMultiplier = lenis.options.wheelMultiplier;
        lenis.virtualScroll.options.touchMultiplier = lenis.options.touchMultiplier;
      }
    }
    lenis.on('scroll', blend);
    blend();
    if (document.body.classList.contains('intro-running') || document.body.classList.contains('menu-open')) lenis.stop();
  };
  document.head.appendChild(s);
}

renderChrome();
enhanceButtons();
applyStatic();
playIntro();
revealOnScroll();
smoothScroll();
