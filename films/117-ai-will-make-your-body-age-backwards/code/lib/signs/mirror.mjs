// The mirror: a glowing glass in a heavy golden oval. What it shows comes from a function, so it can hold your young self, water, cells or nothing.
import { art, blob, clamp, form, halo, memo, mix, mixHex, P, plate, scaled } from '../../../../../bausatz/index.mjs';
import { body, fade, rim } from './grain.mjs';

const SIZE = [600, 800]; // the glass is painted once at this size
const ring = (rx, ry) => (c) => c.ellipse(0, 0, rx, ry, 0, 0, 7);
/** The golden frame around an opening of rx × ry, painted once */
const frameArt = () => art('117 mirror frame', 900, 1100, (c) => {
  c.translate(450, 550);
  const [rx, ry] = [SIZE[0] / 2, SIZE[1] / 2];
  const outer = ring(rx + 74, ry + 74);
  const band = (q) => { outer(q); q.moveTo(rx, 0); q.ellipse(0, 0, rx, ry, 0, 0, -7, true); };
  c.save();
  c.beginPath();
  outer(c);
  c.moveTo(rx, 0);
  c.ellipse(0, 0, rx, ry, 0, 0, 7);
  c.clip('evenodd');
  body(c, outer, '#b77a25', fade(-300, -500, 120, 60, P.g2, 0.95), fade(330, 480, -40, 40, P.g5, 0.95), rim(outer, P.g5, 24, 0.95), rim(ring(rx + 74, ry + 74), P.g1, 7, 0.85));
  body(c, ring(rx + 50, ry + 50), P.g3, fade(-280, -480, 60, 0, P.g1, 0.95), fade(330, 460, 0, 60, P.g4, 0.95), rim(ring(rx + 50, ry + 50), P.g5, 9, 0.9));
  body(c, ring(rx + 24, ry + 24), P.g4, fade(300, 460, -40, 0, P.g1, 0.9), fade(-300, -470, 60, 0, P.g5, 0.95), rim(ring(rx + 24, ry + 24), P.g0, 5, 0.8));
  rim(ring(rx, ry), P.g0, 9, 0.95)(c);
  // light that lies on the band
  for (const [from, to, alpha] of [[3.5, 4.35, 0.95], [4.42, 4.56, 0.8], [0.35, 0.7, 0.5]]) rim((q) => q.ellipse(0, 0, rx + 60, ry + 60, 0, from, to), P.g0, 13, alpha, { open: true, fall: 1.2 })(c);
  c.restore();
});
/** The glowing glass, painted once */
const glassArt = () => memo('117 mirror glass', () => plate(...SIZE, (x, y) => {
  const [u, v] = [(x - 300) / 300, (y - 330) / 420];
  const streak = Math.max(0, 1 - Math.abs(u * 0.85 + v * 0.62 + 0.42) / 0.16) * 0.3 + Math.max(0, 1 - Math.abs(u * 0.85 + v * 0.62 + 0.02) / 0.05) * 0.2;
  return 1.02 - 0.62 * Math.hypot(u, v) ** 1.6 + streak;
}, [[0, P.g4], [0.28, P.g3], [0.55, P.g2], [0.8, P.g1], [1, P.g0]], { grain: 0.22 }));

/**
 * mirror(ctx, x, y, h, options): (x, y) = middle, h = height of the glass in px, the glass is 0.75 h wide, the frame adds 0.09 h all around.
 *
 * inside(ctx, w, h) draws what the mirror shows, clipped to the glass, origin in its middle, in px of the page · shine 0..1 = streaks of light over it
 * lit     0 dark … 1 glowing · glow 0..1 = light it throws around itself
 * turn    −1 … 1 = turned away to the left or right around its upright axis · rot = leaning
 * ripple  0..1 = rings run over it as over water, from [x, y] = at (in shares of the glass, −.5 … .5) · t
 * frame   0..1 how solid the frame is, only = true draws nothing but the frame · back = true shows it from behind
 */
export function mirror(ctx, x, y, h, { t = 0, inside = null, lit = 1, glow = 1, turn = 0, rot = 0, ripple = 0, at = [0, 0], shine = 0.6, frame = 1, only = false, back = false } = {}) {
  const s = h / SIZE[1];
  const squeeze = Math.cos(clamp(turn, -1, 1) * 1.35);
  const [w, high] = [SIZE[0] * s, h];
  if (glow > 0) halo(ctx, x, y, h * 1.05, '#c98a35', 0.34 * glow * lit, { grain: 0.45 });
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  const deep = turn * 46 * s;
  if (Math.abs(turn) > 0.03 && frame > 0) { // the side of the frame
    ctx.save();
    ctx.globalAlpha *= frame;
    ctx.translate(deep, 0);
    ctx.scale(squeeze, 1);
    body(ctx, ring((SIZE[0] / 2 + 74) * s, (SIZE[1] / 2 + 74) * s), P.g5, rim(ring((SIZE[0] / 2 + 74) * s, (SIZE[1] / 2 + 74) * s), P.g3, 9 * s, 0.9));
    ctx.restore();
  }
  ctx.scale(squeeze, 1);
  ctx.save();
  ctx.beginPath();
  ring(w / 2 + 1, high / 2 + 1)(ctx);
  ctx.clip();
  if (only) {
    // the glass stays open
  } else if (back) {
    form(ctx, ring(w, high), '#241a3a', fade(-w * 0.5, -high * 0.5, w * 0.2, high * 0.2, '#4a3658', 0.8));
  } else {
    ctx.fillStyle = '#0d143c';
    ctx.fillRect(-w, -high, 2 * w, 2 * high);
    ctx.save();
    ctx.globalAlpha *= clamp(lit);
    ctx.drawImage(glassArt(), -w / 2, -high / 2, w, high);
    ctx.restore();
    if (inside) {
      ctx.save();
      inside(ctx, w, high);
      ctx.restore();
      if (shine > 0) scaled(ctx, 0, 0, s, (c) => {
        c.globalCompositeOperation = 'screen';
        c.globalAlpha *= shine * lit;
        form(c, [[-330, -180], [-120, -430], [10, -430], [-330, 10]], null, fade(-300, -300, 60, 60, P.g0, 0.6));
        form(c, [[-330, 60], [60, -430], [90, -430], [-330, 100]], null, fade(-300, -300, 60, 60, P.g0, 0.5));
      });
    }
    if (ripple > 0) scaled(ctx, at[0] * w, at[1] * high, s, (c) => {
      for (let i = 0; i < 4; i++) {
        const r = 40 + ((t * 150 + i * 130) % 520);
        const fading = ripple * clamp(1 - r / 560) * clamp(r / 90);
        rim((q) => q.ellipse(0, 0, r, r * 0.92, 0, 0, 7), P.g0, 15, 0.85 * fading, { fall: 1 })(c);
        rim((q) => q.ellipse(0, 12, r * 0.95, r * 0.88, 0, 0, 7), '#a5672a', 15, 0.7 * fading, { fall: 1 })(c);
      }
    });
  }
  ctx.restore();
  if (frame > 0) {
    ctx.save();
    ctx.globalAlpha *= frame;
    ctx.drawImage(frameArt(), -450 * s, -550 * s, 900 * s, 1100 * s);
    if (back) {
      ctx.globalAlpha *= 0.55;
      ctx.fillStyle = '#0c1138';
      ctx.beginPath();
      ring((SIZE[0] / 2 + 74) * s, (SIZE[1] / 2 + 74) * s)(ctx);
      ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
}

// ── the notes ──
/** A hand from its back in one line, wrist in the origin, 100 units from wrist to fingertip. The same line lies on the note and around the big hand of the cut */
export const HAND_LINE = [
  [-15, 4], [-16, -8], [-27, -20], [-39, -35], [-49, -49], [-53, -57], [-48, -63], [-41, -58], [-30, -46], [-24, -42],
  [-25, -52], [-28, -68], [-30, -84], [-27, -91], [-21, -89], [-18, -76], [-13, -56],
  [-12, -74], [-11, -92], [-6, -99], [-1, -95], [-1, -78], [1, -57],
  [5, -74], [9, -89], [14, -94], [19, -89], [17, -72], [14, -54],
  [20, -64], [27, -76], [32, -78], [35, -72], [31, -58], [25, -42], [24, -28], [18, -12], [15, 4],
];
const LINES = {
  hand: (c) => { blob(c, HAND_LINE.map(([x, y]) => [x + 3, y + 52]), { close: false, k: 0.45 }); c.moveTo(-9, 21); c.lineTo(10, 12); for (const u of [0.2, 0.5, 0.8]) { c.moveTo(-9 + 19 * u - 3, 21 - 9 * u - 5); c.lineTo(-9 + 19 * u + 3, 21 - 9 * u + 5); } },
  chest: (c) => {
    c.arc(0, -36, 13, 0, 7);
    blob(c, [[-40, 46], [-38, 12], [-28, -8], [-7, -16], [-5, -23]], { close: false });
    blob(c, [[40, 46], [38, 12], [28, -8], [7, -16], [5, -23]], { close: false });
    c.moveTo(18, 18); c.arc(0, 18, 18, 0, 7);
    for (let i = 0; i < 3; i++) { const a = (i * Math.PI) / 3 + 0.2; c.moveTo(Math.cos(a) * 11, 18 + Math.sin(a) * 11); c.lineTo(-Math.cos(a) * 11, 18 - Math.sin(a) * 11); }
  },
  suitcase: (c) => { // tipped on the edges of a staircase
    c.moveTo(-46, 46); c.lineTo(-20, 46); c.lineTo(-20, 26); c.lineTo(8, 26); c.lineTo(8, 6); c.lineTo(36, 6); c.lineTo(36, -14); c.lineTo(47, -14);
    const [cos, sin] = [Math.cos(-0.62), Math.sin(-0.62)];
    const at = (x, y) => [-12 + x * cos - y * sin, -6 + x * sin + y * cos];
    const line = (...points) => points.forEach(([x, y], i) => (i ? c.lineTo(...at(x, y)) : c.moveTo(...at(x, y))));
    blob(c, [[-32, -17], [-26, -23], [26, -23], [32, -17], [32, 17], [26, 23], [-26, 23], [-32, 17]].map(([x, y]) => at(x, y)), { k: 0.3 });
    line([-14, -23], [-14, 23]);
    line([14, -23], [14, 23]);
    line([32, -10], [43, -10], [43, 10], [32, 10]);
  },
  eye: (c) => { blob(c, [[-40, 2], [-20, -20], [0, -26], [20, -20], [40, 2]], { close: false }); blob(c, [[-40, 2], [-20, 18], [0, 22], [20, 18], [40, 2]], { close: false }); c.moveTo(15, -2); c.arc(0, -2, 15, 0, 7); c.moveTo(5, -2); c.arc(0, -2, 5, 0, 7); },
  arm: (c) => { blob(c, [[-44, 30], [-20, 28], [6, 34], [30, 20], [34, -10], [40, -34]], { close: false }); blob(c, [[-42, 6], [-22, -2], [-4, -16], [10, -2], [12, -16], [18, -38]], { close: false }); },
};
/** Where the hand of the note 'hand' lies on the sheet: its wrist and its size for a unit of HAND_LINE, both in shares of the width of the note */
export const NOTE_HAND = { x: 0.0258, y: 0.9572, unit: 0.0086 };
/**
 * note(ctx, x, y, w, kind, options): a small sheet of paper with a drawing, (x, y) = the middle of its upper edge where it sticks, w = width in px, it is as high as wide.
 *
 * kind    'hand' (with a cut) | 'chest' (with a snowflake) | 'suitcase' | 'eye' | 'arm'
 * glow    0 = drawing in dark ink … 1 = golden light · drawn 0..1 = how much of the drawing is there · ink 0..1 = how strong its lines are
 * flutter 0..1 with t = the lower edge lifts and falls · curl 0..1 = the lower corners bend up · rot = hangs crooked · turn = turned around its upright axis, −1..1, at ±2.4 we see its back
 * lit     0..1 = light on the paper · behind = true: seen from its back, the light shines through · tape = true · paper 0..1 = how solid the sheet is, at 0 only its drawing hangs in the air
 */
export function note(ctx, x, y, w, kind, { t = 0, glow = 0, drawn = 1, ink = 1, flutter = 0, curl = 0.25, rot = 0, turn = 0, lit = 1, behind: from = false, tape = true, paper: solid = 1 } = {}) {
  const wave = flutter * (Math.sin(t * 6.1 + x * 0.01) * 0.6 + Math.sin(t * 9.7) * 0.4);
  const facing = Math.cos(turn * 1.3) * (from ? -1 : 1);
  const behind = facing < 0;
  scaled(ctx, x, y, w / 100, (c) => {
    c.scale(facing, 1);
    const lift = 5 * curl + 9 * Math.abs(wave) + 5 * wave;
    const side = 7 * wave;
    const sheet = (q) => {
      q.moveTo(-50, 0);
      q.lineTo(50, 0);
      q.bezierCurveTo(50 + side * 0.2, 34, 49 + side * 0.5, 70 - lift * 0.4, 48 + side, 99 - lift * 1.3);
      q.bezierCurveTo(24 + side, 101 - lift * 0.3, -14 + side, 101 + lift * 0.2, -49 + side * 0.8, 99 - lift * 0.4);
      q.bezierCurveTo(-49 + side * 0.4, 70, -50, 34, -50, 0);
      q.closePath();
    };
    const step = Math.round(clamp(lit) * 10) / 10;
    if (solid > 0) {
      c.save();
      c.globalAlpha *= solid;
      scaled(c, 3, 4 + lift * 0.5, 1, (q) => form(q, sheet, 'rgba(6,9,36,.45)'));
      body(c, sheet, behind ? '#d9b56a' : mixHex('#6c6a94', '#efe6cf', step), fade(0, 104, 0, 40, behind ? P.g4 : '#8d7a86', 0.75), fade(-50, -4, 14, 50, '#fffdf0', 0.7 * step), rim(sheet, behind ? P.g1 : '#a99a86', 2.2, 0.7));
      if (lift > 7) body(c, sheet, null, rim((q) => { q.moveTo(50, 78 - lift); q.quadraticCurveTo(24, 88 - lift, -4, 104); }, '#8d7a86', 9, 0.7, { open: true }));
      c.restore();
    }
    c.save();
    if (solid > 0) {
      c.beginPath();
      sheet(c);
      c.clip();
    }
    c.translate(side * 0.35, 51);
    c.scale(0.86, 0.86);
    c.globalAlpha *= ink * (behind ? mix(1, 0.4, solid) : 1);
    c.lineCap = 'round';
    c.lineJoin = 'round';
    if (drawn < 1) c.setLineDash([700 * drawn, 1000]);
    const stroke = (width, colour, alpha = 1) => {
      c.save();
      c.globalAlpha *= alpha;
      c.strokeStyle = colour;
      c.lineWidth = width;
      c.beginPath();
      LINES[kind](c);
      c.stroke();
      c.restore();
    };
    stroke(4, '#3b2f55', 1 - glow);
    if (glow > 0) {
      stroke(9, P.g3, 0.3 * glow);
      stroke(5, '#a8640f', glow);
      stroke(2.6, P.g1, glow);
    }
    c.restore();
    if (tape && !behind && solid > 0.5) form(c, [[-15, -6], [15, -8], [16, 7], [-14, 9]], 'rgba(255,240,196,.62)', fade(-16, 0, 16, 4, '#b9945a', 0.5));
  }, rot + wave * 0.03);
}
