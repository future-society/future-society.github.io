/*
 * The spinning FuSo cookie shown in the hologram.
 *
 * Cookie.draw(ctx, t, view) draws one picture into a 640 x 360 box (the caller scales it).
 * The pyramid has four sides and each side gets its own picture: view i shows the cookie
 * as seen from a viewer standing at that side, 90 degrees further round each time.
 * The cookie spins about its upright axis once every TURN seconds: the photographed top
 * with the FuSo logo, then the plain baked underside, with the edge in between.
 * Sprinkles drift down around it and the greeting sits above it.
 *
 * Picture layout follows hologram.js: the bottom edge of the picture sits at the
 * pyramid's small opening, black is invisible, only bright parts float.
 */
(() => {
  'use strict';

  // A page can set window.SPIN before this script to spin something else (see /logo/).
  const cfg = Object.assign({
    face: 'cookie.webp',       // picture of the top face
    bothSides: false,          // true: the back shows the picture too; false: plain underside
    thick: 16,                 // thickness, picture px
    edge: '#e2b06c', edgeDark: '#a8743a', underside: '#d39a55',
    sprinkles: ['#ff6f91', '#ffffff', '#9ad7ff', '#ffe27a', '#ff4d4d', '#c8a2ff'],
  }, window.SPIN || {});

  const W = 640, H = 360;
  const TURN = 7;                       // seconds per full spin
  const CX = 320, CY = 206, R = 118;    // centre and radius on the picture
  const THICK = cfg.thick;
  const BOB = 5;                        // gentle float up and down

  const DOUGH = cfg.edge, DOUGH_DARK = cfg.edgeDark, UNDERSIDE = cfg.underside;
  const SPRINKLES = cfg.sprinkles;
  const GREETING = 'Happy holidays from FuSo';

  const face = new Image();
  face.src = cfg.face;

  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // Falling sprinkles: little rounded sticks that tumble as they fall.
  const falling = Array.from({ length: 34 }, () => ({
    x: 30 + rnd() * 580,
    phase: rnd() * 400,
    speed: 18 + rnd() * 22,
    spin: (rnd() - 0.5) * 6,
    angle: rnd() * Math.PI,
    color: SPRINKLES[Math.floor(rnd() * SPRINKLES.length)],
  }));

  // Speckles on the plain underside, in cookie units (-1..1).
  const speckles = Array.from({ length: 40 }, () => {
    const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 0.9;
    return { x: Math.cos(a) * r, y: Math.sin(a) * r, s: 1 + rnd() * 2 };
  });

  function drawSprinkles(ctx, time, fade) {
    ctx.lineCap = 'round';
    ctx.lineWidth = 3.2;
    for (const f of falling) {
      const y = ((time * f.speed + f.phase) % 400) - 20;
      const x = f.x + Math.sin(time * 0.7 + f.phase) * 6;
      // Keep sprinkles out of the text band so the greeting stays readable.
      const a = 0.75 * fade * clamp((y - 70) / 30, 0, 1);
      if (a <= 0) continue;
      const ang = f.angle + time * f.spin;
      ctx.globalAlpha = a;
      ctx.strokeStyle = f.color;
      ctx.beginPath();
      ctx.moveTo(x - Math.cos(ang) * 4, y - Math.sin(ang) * 4);
      ctx.lineTo(x + Math.cos(ang) * 4, y + Math.sin(ang) * 4);
      ctx.stroke();
    }
  }

  function ellipse(ctx, x, y, rx) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(rx, 0.01), R, 0, 0, Math.PI * 2);
  }

  function drawCookie(ctx, time, view, fade) {
    const turn = (time / TURN) * Math.PI * 2 - view * Math.PI / 2;
    const c = Math.cos(turn), s = Math.sin(turn);
    const cy = CY + Math.sin(time * 1.4) * BOB;
    const rx = R * Math.abs(c);
    // A face at depth z ends up at x = z * sin(turn): the two faces sit either side of the centre.
    const topX = CX + (THICK / 2) * s, bottomX = CX - (THICK / 2) * s;
    const nearX = c >= 0 ? topX : bottomX, farX = c >= 0 ? bottomX : topX;

    ctx.globalAlpha = fade;

    // The edge: the far face plus the band joining it to the near face.
    ctx.fillStyle = DOUGH_DARK;
    ellipse(ctx, farX, cy, rx);
    ctx.fill();
    const edge = ctx.createLinearGradient(0, cy - R, 0, cy + R);
    edge.addColorStop(0, DOUGH_DARK);
    edge.addColorStop(0.5, DOUGH);
    edge.addColorStop(1, DOUGH_DARK);
    ctx.fillStyle = edge;
    ctx.fillRect(Math.min(nearX, farX), cy - R, Math.abs(nearX - farX), 2 * R);

    // The near face, squeezed to the width it shows at this angle.
    ctx.save();
    ellipse(ctx, nearX, cy, rx);
    ctx.clip();
    if ((c >= 0 || cfg.bothSides) && face.complete && face.naturalWidth) {
      ctx.translate(nearX, cy);
      // The back of a two-sided disc shows its own picture the right way round.
      ctx.scale(cfg.bothSides ? Math.abs(c) : c, 1);
      ctx.drawImage(face, -R, -R, 2 * R, 2 * R);
    } else {
      const under = ctx.createRadialGradient(nearX, cy, R * 0.2, nearX, cy, R);
      under.addColorStop(0, UNDERSIDE);
      under.addColorStop(1, DOUGH_DARK);
      ctx.fillStyle = under;
      ctx.fillRect(nearX - R, cy - R, 2 * R, 2 * R);
      ctx.fillStyle = DOUGH_DARK;
      for (const p of speckles) {
        ctx.beginPath();
        ctx.arc(nearX + p.x * rx, cy + p.y * R, p.s * Math.max(Math.abs(c), 0.3), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // Shade the face as it turns away: darker reads dimmer in the hologram.
    ctx.globalAlpha = fade * (1 - Math.abs(c)) * 0.55;
    ctx.fillStyle = '#000';
    ellipse(ctx, nearX, cy, rx);
    ctx.fill();

    // A soft highlight that sweeps across while the face turns.
    ctx.save();
    ellipse(ctx, nearX, cy, rx);
    ctx.clip();
    const hx = nearX + s * rx * 0.8;
    const shine = ctx.createRadialGradient(hx, cy - R * 0.4, 0, hx, cy - R * 0.4, R * 0.9);
    shine.addColorStop(0, 'rgba(255,245,225,0.28)');
    shine.addColorStop(1, 'rgba(255,245,225,0)');
    ctx.globalAlpha = fade;
    ctx.fillStyle = shine;
    ctx.fillRect(nearX - R, cy - R, 2 * R, 2 * R);
    ctx.restore();
  }

  function drawGreeting(ctx, time) {
    const a = clamp((time - 1.2) / 1.2, 0, 1);
    if (a <= 0) return;
    ctx.globalAlpha = a;
    ctx.fillStyle = '#ffffff';
    ctx.font = 'italic 34px Georgia, "Times New Roman", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(GREETING, W / 2, 52);
  }

  function draw(ctx, time, view) {
    const fade = clamp(time / 0.6, 0, 1);
    drawSprinkles(ctx, time, fade);
    drawCookie(ctx, time, view, fade);
    drawGreeting(ctx, time);
    ctx.globalAlpha = 1;
  }

  window.Cookie = { draw, WIDTH: W, HEIGHT: H };
})();
