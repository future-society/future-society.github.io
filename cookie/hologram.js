/*
 * Pepper's-ghost hologram for a four-sided foil pyramid standing tip-down on a phone.
 *
 * How the picture has to be laid out (all sizes in millimetres):
 *  - The pyramid's small opening (2 * INNER wide) sits on the centre of the screen,
 *    the large opening (2 * OUTER wide) is up in the air. Sides lean at 45 degrees.
 *  - Each side reflects the strip of screen underneath it. A screen point that is
 *    `d` mm outside the small opening shows up `d` mm above the screen, so the top
 *    of each picture must point away from the centre.
 *  - A mirror flips left and right, so each picture is shown mirrored.
 *  - Black is invisible in the reflection: only the bright parts of the clip float.
 *
 * The picture is the spinning FuSo cookie from cookie.js, drawn four times, once under each side
 * of the pyramid, each time seen from that side.
 */
(() => {
  'use strict';

  // ---------- Physical model ----------
  const INNER = 5;          // half width of the small opening, mm
  const OUTER = 30;         // half width of the large opening, mm
  const CONTENT_TOP = 28.8; // farthest the picture reaches from the centre, mm
  const PX_PER_MM = 6.25;   // CSS px per mm on a typical phone (about 0.16 mm per px)

  // ---------- Personalisation: ?to=Anna puts the name in the title ----------
  const query = new URLSearchParams(location.search);
  const recipient = (query.get('to') || '').replace(/\s+/g, ' ').trim().slice(0, 24);

  // ---------- Elements ----------
  const $ = (id) => document.getElementById(id);
  const canvas = $('stage');
  const ctx = canvas.getContext('2d');
  const startPanel = $('start');
  const viewsBox = $('views');
  const views = Array.from(viewsBox.querySelectorAll('canvas'));
  const hint = $('hint');
  const exitBtn = $('exit-btn');
  const adjustBar = $('adjust');
  const scaleOut = $('scale-out');

  if (recipient) {
    $('title').textContent = recipient + ', here is your own spinning FuSo cookie';
    document.title = 'A Holiday Cookie Hologram For ' + recipient;
  }

  // ---------- Size calibration (kept between visits) ----------
  let calibration = 1;
  try {
    const saved = parseFloat(localStorage.getItem('fuso-holo-scale'));
    if (saved >= 0.7 && saved <= 1.4) calibration = saved;
  } catch (e) { /* storage unavailable: use default */ }

  // ---------- Sizing ----------
  let mode = 'start'; // 'start' | 'holo' | 'adjust'
  let raf = 0;        // pending animation frame, 0 if none
  let W = 0, H = 0, dpr = 1;
  let unit = PX_PER_MM;  // CSS px per millimetre
  const aspect = Cookie.WIDTH / Cookie.HEIGHT; // width / height of the picture
  let viewScale = 1;     // canvas pixels per picture px

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 3);
    const w = window.innerWidth, h = window.innerHeight;
    W = canvas.width = Math.round(w * dpr);
    H = canvas.height = Math.round(h * dpr);
    const half = Math.min(w, h) / 2;
    unit = PX_PER_MM * calibration;
    // On small screens shrink just enough that the top of the picture stays on screen.
    if (mode !== 'adjust') unit *= Math.min(1, half / (CONTENT_TOP * unit));
    layoutViews();
    // Resizing wipes the canvas, so draw the guide again.
    if (!raf && mode !== 'start') raf = requestAnimationFrame(frame);
  }

  // Put one copy of the clip under each side of the pyramid.
  function layoutViews() {
    const inner = INNER * unit;
    const h = (CONTENT_TOP - INNER) * unit; // the clip fills the side from bottom to top
    const w = h * aspect;
    const gap = 0.25 * unit;                // keeps neighbouring copies from touching
    // Each side only reflects the strip beneath it: narrow at the opening, wide at the top.
    const strip = `polygon(${w / 2 - inner + gap}px ${h}px, ${w / 2 + inner - gap}px ${h}px, `
      + `${w / 2 + inner + h - gap}px 0px, ${w / 2 - inner - h + gap}px 0px)`;
    viewScale = (w * dpr) / Cookie.WIDTH;
    views.forEach((view, i) => {
      view.width = Math.round(w * dpr);
      view.height = Math.round(h * dpr);
      const s = view.style;
      s.width = w + 'px';
      s.height = h + 'px';
      s.marginLeft = -w / 2 + 'px';
      s.marginTop = -h + 'px';
      // Read right to left: mirror, move out to the edge of the opening, turn to this side.
      s.transform = `rotate(${i * 90}deg) translateY(${-inner}px) scaleX(-1)`;
      s.clipPath = strip;
      s.webkitClipPath = strip;
    });
  }

  // ---------- The cookie, redrawn every frame while the hologram shows ----------
  let sceneRaf = 0;
  function sceneFrame(now) {
    sceneRaf = 0;
    if (mode !== 'holo') return;
    const t = now / 1000 - holoStart;
    views.forEach((view, i) => {
      const c = view.getContext('2d');
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, view.width, view.height);
      c.setTransform(viewScale, 0, 0, viewScale, 0, 0);
      Cookie.draw(c, t, i);
    });
    sceneRaf = requestAnimationFrame(sceneFrame);
  }

  // ---------- Placement guide ----------
  // Marks where the pyramid goes: a cross on the centre plus the outline of the small opening.
  // `alpha` fades the outline; the cross never drops below CROSS_DIM, so the pyramid can be
  // put back if it gets knocked. `full` also shows the large opening.
  const CROSS = 3.5;      // half length of the cross arms, mm (fits inside the small opening)
  const CROSS_DIM = 0.35; // kept low so the cross does not glow inside the hologram
  function drawGuide(alpha, full) {
    const mm = unit * dpr;
    ctx.setTransform(mm, 0, 0, mm, W / 2, H / 2);
    ctx.strokeStyle = '#ffd27a';
    ctx.lineCap = 'round';
    ctx.globalAlpha = Math.max(CROSS_DIM, alpha);
    ctx.lineWidth = 0.45;
    ctx.beginPath();
    ctx.moveTo(-CROSS, 0);
    ctx.lineTo(CROSS, 0);
    ctx.moveTo(0, -CROSS);
    ctx.lineTo(0, CROSS);
    ctx.stroke();
    ctx.globalAlpha = 1;
    if (alpha <= 0) return;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = 0.3;
    ctx.strokeRect(-INNER, -INNER, INNER * 2, INNER * 2);
    if (full) {
      ctx.strokeRect(-OUTER, -OUTER, OUTER * 2, OUTER * 2);
      ctx.globalAlpha = alpha * 0.35;
      ctx.beginPath();
      for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        ctx.moveTo(x * INNER, y * INNER);
        ctx.lineTo(x * OUTER, y * OUTER);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  let holoStart = 0;
  const GUIDE_SECONDS = 8;

  function frame(now) {
    raf = 0;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, W, H);
    let again = false;
    if (mode === 'holo') {
      const left = GUIDE_SECONDS - (now / 1000 - holoStart);
      drawGuide(Math.max(0, Math.min(1, left)) * 0.8, false);
      again = left > 0; // once the outline has faded the dim cross stays and nothing is redrawn
    } else if (mode === 'adjust') {
      drawGuide(1, true);
      again = true;
    }
    if (again) raf = requestAnimationFrame(frame);
  }

  function setMode(next) {
    mode = next;
    resize();
    startPanel.hidden = mode !== 'start';
    viewsBox.hidden = mode !== 'holo';
    adjustBar.hidden = mode !== 'adjust';
    exitBtn.hidden = mode !== 'holo';
    hint.hidden = mode !== 'holo';
    if (!raf) raf = requestAnimationFrame(frame);
    if (mode === 'holo' && !sceneRaf) sceneRaf = requestAnimationFrame(sceneFrame);
  }

  function startHologram() {
    holoStart = performance.now() / 1000;
    setMode('holo');
    hint.classList.remove('fade');
    setTimeout(() => hint.classList.add('fade'), (GUIDE_SECONDS - 1.5) * 1000);
  }

  // ---------- Keep the screen on ----------
  let wakeLock = null;
  async function keepAwake() {
    try {
      if ('wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen');
    } catch (e) { /* not allowed (e.g. low battery): nothing we can do */ }
  }
  function releaseAwake() {
    if (wakeLock) wakeLock.release().catch(() => {});
    wakeLock = null;
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && mode === 'holo') keepAwake();
  });

  // ---------- Buttons ----------
  $('start-btn').addEventListener('click', () => {
    startHologram();
    keepAwake();
    const root = document.documentElement;
    if (root.requestFullscreen) root.requestFullscreen().catch(() => {}); // not on iPhone: fine
  });

  function backToInstructions() {
    releaseAwake();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    setMode('start');
  }

  // The hologram gets its own history entry, so the phone's Back gesture returns to the
  // instructions instead of leaving the card.
  $('start-btn').addEventListener('click', () => history.pushState({ holo: true }, ''));
  window.addEventListener('popstate', () => { if (mode === 'holo') backToInstructions(); });
  exitBtn.addEventListener('click', () => {
    if (history.state && history.state.holo) history.back(); // popstate then goes back
    else backToInstructions();
  });

  function showScale() { scaleOut.textContent = Math.round(calibration * 100) + '%'; }
  function nudge(step) {
    calibration = Math.max(0.7, Math.min(1.4, Math.round((calibration + step) * 100) / 100));
    try { localStorage.setItem('fuso-holo-scale', String(calibration)); } catch (e) { /* ignore */ }
    showScale();
    resize();
  }
  $('adjust-btn').addEventListener('click', () => { showScale(); setMode('adjust'); });
  $('minus').addEventListener('click', () => nudge(-0.02));
  $('plus').addEventListener('click', () => nudge(0.02));
  $('adjust-done').addEventListener('click', () => setMode('start'));

  // The pyramid resting on the glass must not scroll, zoom or select anything.
  canvas.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
  document.addEventListener('gesturestart', (e) => e.preventDefault());

  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', resize);

  // Always open on the instructions, also after a reload while the hologram was showing.
  if (history.state && history.state.holo) history.replaceState(null, '');
  resize();
})();
