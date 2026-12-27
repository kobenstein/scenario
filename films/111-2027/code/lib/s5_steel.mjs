// What the pictures of the building site share (5.30 to 5.35): pipes, steel frames, a crane, the floodlight, what Kyle wears on his head, steam, and a new picture that grows out of any shape.
import { blob, canvas, circlePts, clamp, form, H, halo, limb, memo, mix, mixHex, orb, P, rgba, scaled, sh, trace, W } from '../../../../bausatz/index.mjs';

const TURN = 2 * Math.PI;
const MORE = 60;

// ── a new picture that grows out of a shape ──
/** Like lightOver() in s2_light.mjs, but mask(m) may paint any number of soft black shapes: where they are, one sees picture(c) */
export function grownFrom(ctx, name, picture, mask) {
  const [sheet, c] = memo(`sheet for ${name}`, () => canvas(W + 2 * MORE, H + 2 * MORE));
  const [cover, m] = memo(`cover for ${name}`, () => canvas(W + 2 * MORE, H + 2 * MORE));
  for (const q of [c, m]) { q.reset(); q.translate(MORE, MORE); }
  c.save();
  picture(c);
  c.restore();
  mask(m);
  c.globalCompositeOperation = 'destination-in';
  c.drawImage(cover, -MORE, -MORE);
  ctx.drawImage(sheet, -MORE, -MORE);
}
const EDGE = 10;
/** Paints something several times, the largest first, so that its edge goes from nothing to everything: paint(m, u) with u from 1 = outermost to 0 = where all of it is there */
export function softly(m, paint) {
  let before = 0;
  for (let i = 1; i <= EDGE; i++) {
    const u = i / EDGE;
    const all = i === EDGE ? 1 : u * u * (3 - 2 * u);
    m.globalAlpha = 1 - (1 - all) / (1 - before);
    before = all;
    paint(m, 1 - u);
  }
  m.globalAlpha = 1;
}
/** A soft mask around the line from a to b: everything nearer than r */
export const roundLine = ([ax, ay], [bx, by], r, soft) => (m) => softly(m, (q, u) => {
  q.lineCap = 'round';
  q.lineWidth = Math.max(0.1, 2 * (r + soft * u));
  q.beginPath();
  q.moveTo(ax, ay);
  q.lineTo(bx, by);
  q.stroke();
});
/** A soft mask like the light of a lamp at (x, y): everything within `half` radians on both sides of the direction `middle` (0 = to the right, a quarter turn = down) */
export const beamOf = (x, y, middle, half, soft) => (m) => {
  if (half < Math.PI) {
    const g = m.createConicGradient(middle - Math.PI / 2, x, y); // this canvas begins its round at the top, not at the right
    const there = (away) => { const u = clamp((half + soft - away) / soft); return u * u * (3 - 2 * u); };
    for (let i = 0; i <= 24; i++) { // evenly over the soft edge, on both sides
      const away = Math.min(Math.PI, half + (soft * i) / 24);
      for (const s of [-1, 1]) g.addColorStop(clamp(0.5 + (s * away) / TURN), `rgba(0,0,0,${there(away)})`);
      if (away >= Math.PI) break;
    }
    for (const end of [0, 1]) g.addColorStop(end, `rgba(0,0,0,${there(Math.PI)})`);
    m.fillStyle = g;
  }
  m.fillRect(-MORE, -MORE, W + 2 * MORE, H + 2 * MORE);
};

// ── pipes ──
/** [base, lit by the sky, dark, warm light from the ground] */
export const PIPE = ['#cfd3ee', '#ffffff', '#6268b4', '#ffd3a0'];
/** A round pipe from a to b on the screen, ra and rb = its radius there. Its light turns with it, so it may swing round. sun = direction the light comes from */
export function tube(ctx, [ax, ay], [bx, by], ra, { rb = ra, tones = PIPE, sun = [0.5, -0.86], bands = [], open = 0 } = {}) {
  const long = Math.hypot(bx - ax, by - ay) || 1;
  const [dx, dy] = [(bx - ax) / long, (by - ay) / long];
  const s = -dy * sun[0] + dx * sun[1] < 0 ? -1 : 1;
  const [nx, ny] = [-dy * s, dx * s]; // to the lit side
  const put = (u, w) => { const r = mix(ra, rb, u); return [ax + long * u * dx + nx * r * w, ay + long * u * dy + ny * r * w]; };
  const [mx, my] = put(0.5, 0);
  const r = Math.max(ra, rb);
  const at = (w) => [mx + nx * r * w, my + ny * r * w];
  const [base, lit, dark, warm] = tones;
  form(ctx, [put(0, 1), put(1, 1), put(1, -1), put(0, -1)], base, sh(...at(-1.15), ...at(0.2), dark, 0.95), sh(...at(1.1), ...at(0.2), lit, 0.95), warm && sh(...at(-1.08), ...at(-0.62), warm, 0.7));
  if (r > 7) form(ctx, limb([put(0, 0.46), put(1, 0.46)], [0.085 * ra, 0.085 * rb], 4), rgba('#ffffff', 0.85));
  for (const [from, to, wider = 1.16, tone = '#8f95d6'] of bands) {
    const ring = [[from, wider], [to, wider], [to, -wider], [from, -wider]].map(([u, w]) => put(u, w));
    form(ctx, ring, tone, sh(...at(-1.3), ...at(0.2), dark, 0.95), sh(...at(1.3), ...at(0.25), lit, 0.9));
  }
  if (open > 0) { // we look a little into its end at a
    const way = Math.atan2(dy, dx);
    form(ctx, (c) => c.ellipse(ax, ay, open * ra, ra, way, 0, TURN), lit, sh(...at(-1), ...at(0.8), dark, 0.6));
    form(ctx, (c) => c.ellipse(ax, ay, 0.72 * open * ra, 0.74 * ra, way, 0, TURN), '#2c2f74', sh(ax - nx * ra, ay - ny * ra, ax, ay, '#8f86cc', 0.7));
  }
}

// ── steel ──
/** One beam from a to b (metres), w = its height in metres, as a shape on the screen. aside: moves it sideways by so many of its own widths, share: how much of the width, for its lit edge */
export function beam(see, a, b, w, aside = 0, share = 1) {
  const [ax, ay, ak] = see(a);
  const [bx, by, bk] = see(b);
  const long = Math.hypot(bx - ax, by - ay) || 1;
  const [nx, ny] = [-(by - ay) / long, (bx - ax) / long];
  const edge = (x, y, k, s) => { const out = k * w * (aside + (s * share) / 2); return [x + nx * out, y + ny * out]; };
  return [edge(ax, ay, ak, 1), edge(bx, by, bk, 1), edge(bx, by, bk, -1), edge(ax, ay, ak, -1)];
}
/** All of them in one colour, in one go */
export const beams = (ctx, list, colour, ...steps) => { if (list.length) form(ctx, (c) => { for (const one of list) trace(c, one); }, colour, ...steps); };

/** A tower crane, flat, for the distance. x, y = its foot on the screen, k = px per metre, high = its height, way = 1 | −1 where the arm points, turn 0..1 = how much of the arm we see from the side */
export function crane(ctx, x, y, k, tone, { high = 46, way = -1, turn = 1, rope = 10, load = null } = {}) {
  const top = y - high * k;
  const [w, arm, back] = [1.3 * k, 34 * k * turn * way, -11 * k * turn * way];
  const lines = [[[x - w / 2, y], [x - w / 2, top]], [[x + w / 2, y], [x + w / 2, top]], [[x + back, top], [x + arm, top]], [[x + back, top - 1.4 * k], [x + 0.9 * arm, top - 1.4 * k]], [[x, top - 7 * k], [x + 0.62 * arm, top - 1.2 * k]], [[x, top - 7 * k], [x + 0.9 * back, top - 1.2 * k]]];
  for (let i = 0; i < high / 2.6; i++) { const [low, up] = [y - i * 2.6 * k, y - (i + 1) * 2.6 * k]; lines.push(i % 2 ? [[x - w / 2, low], [x + w / 2, up]] : [[x + w / 2, low], [x - w / 2, up]]); }
  for (let i = 0; i < 15; i++) { const [from, to] = [(i / 15) * 0.9 * arm, ((i + 1) / 15) * 0.9 * arm]; lines.push([[x + from, top - (i % 2 ? 1.4 : 0) * k], [x + to, top - (i % 2 ? 0 : 1.4) * k]]); }
  const thick = Math.max(0.55, 0.13 * k);
  form(ctx, (c) => {
    for (const line of lines) trace(c, limb(line, [thick, thick], 2));
    c.rect(x - 0.9 * w, top - 2.6 * k, 1.8 * w, 2.8 * k);
    c.rect(x + back - 1.2 * k, top - 0.6 * k, 2.8 * k, 3 * k);
    c.moveTo(x - 0.5 * w, top); c.lineTo(x, top - 7.2 * k); c.lineTo(x + 0.5 * w, top); c.closePath();
  }, tone);
  const hook = x + 0.7 * arm;
  form(ctx, limb([[hook, top], [hook, top + rope * k]], [Math.max(0.4, 0.05 * k), Math.max(0.4, 0.05 * k)], 2), tone);
  load?.(hook, top + rope * k);
}

// ── the floodlight: two rows of four lamps. The same thing stands over the football field and hangs next to Kyle on the steel ──
/** (x, y) = its middle, wide = its width in px, lit 0..1, tones = [frame, its lit edge, its shadow] */
export function bank(ctx, x, y, wide, lit, { tilt = 0, glow = 1, tones = ['#5159a8', '#ffe2b4', '#20245f'] } = {}) {
  if (lit > 0) halo(ctx, x, y, 1.5 * wide, '#ffeec2', 0.85 * lit * glow, { flat: 0.18, grain: 0.3 });
  scaled(ctx, x, y, wide / 100, (c) => {
    form(c, (q) => q.roundRect(-50, -28, 100, 56, 5), tones[0], sh(0, -34, 0, 6, tones[1], 0.7), sh(0, 34, 0, -8, tones[2], 0.8));
    for (let i = 0; i < 8; i++) {
      const [cx, cy] = [-36 + 24 * (i % 4), i < 4 ? -13 : 13];
      form(c, circlePts(cx, cy, 11, 28), mixHex('#262b6b', '#fff6d8', Math.round(12 * lit) / 12), lit < 0.95 && sh(cx - 12, cy - 12, cx + 2, cy + 2, '#8f97dc', 0.7 * (1 - lit)), lit > 0.05 && orb(cx, cy, 11, '#ffffff', lit));
    }
  }, tilt);
  if (lit > 0) halo(ctx, x, y, 0.8 * wide, '#fffbe8', 0.8 * lit * glow, { flat: 0.3, grain: 0 });
}

// ── what he wears on his head. Origin = the middle of the head, in the units of head and body, he looks to the right; from the left: mirror it ──
/** A white safety helmet from the side */
export function hardHat(c, { l = 0.3, r = 1 } = {}) {
  const shell = [[-88, -14, 1], [-92, -56], [-66, -104], [-18, -128], [36, -122], [76, -88], [88, -40], [90, -16, 1]];
  form(c, (q) => blob(q, shell), '#e4e8fa', sh(0, 10, 0, -70, '#7f88cc', 0.75), sh(-104, -40, -50, -44, l > 0.5 ? '#ffffff' : '#8f97d4', 0.8), sh(108, -76, 34, -60, '#fff3da', 0.95 * r), sh(0, -140, 0, -92, '#ffffff', 0.9),
    (q) => { for (const [from, high] of [[-44, -114], [2, -126], [46, -114]]) form(q, limb([[from - 16, -22], [from - 9, -80], [from + 4, high]], [3.2, 4, 2.4], 20), rgba('#7f88cc', 0.6)); });
  form(c, (q) => blob(q, [[-96, -6, 1], [-94, -24, 1], [60, -26], [104, -20], [138, -4], [132, 6], [92, -2], [0, -4]]), '#f6f8ff', sh(0, 8, 0, -14, '#8b95d6', 0.85), sh(146, -20, 80, -12, '#fff0d0', r));
  form(c, limb([[-52, -4], [-40, 36], [-8, 62], [12, 66]], [3, 3, 3, 3], 24), rgba('#4a4f9c', 0.75)); // the strap under the chin
}
/** A cap in the green of his team */
export function teamCap(c, { r = 1, tones = ['#1f9a68', '#a9f7d2', '#0b4a40'] } = {}) {
  const [base, lit, dark] = tones;
  form(c, (q) => blob(q, [[-76, -10, 1], [-80, -48], [-56, -88], [-8, -106], [40, -96], [68, -62], [74, -22, 1], [0, -18]]), base, sh(0, 4, 0, -56, dark, 0.8), sh(-92, -40, -40, -40, dark, 0.6), sh(94, -60, 26, -48, lit, 0.95 * r), sh(0, -116, 0, -78, lit, 0.7),
    (q) => { form(q, limb([[-16, -106], [-26, -60], [-24, -16]], [1.4, 2.2, 1.6], 18), rgba(dark, 0.7)); form(q, limb([[30, -100], [36, -62], [34, -18]], [1.4, 2.2, 1.6], 18), rgba(dark, 0.7)); });
  form(c, (q) => blob(q, [[50, -30], [96, -30], [140, -14], [142, -6], [98, -12], [52, -12]]), dark, sh(146, -36, 70, -20, lit, 0.9 * r));
}

// ── steam ──
/**
 * A cloud that shoots out of a pipe at (x, y), k = px per metre, age = seconds since it burst out, up = its direction [x, y].
 * tones = [base, lit, shadow], sun = where the light comes from. It rises, grows and thins out
 */
export function steam(ctx, x, y, k, age, { tones = ['#eef0ff', '#fffaf0', '#a7a6dc'], sun = [0.8, -0.6], seed = 0, size = 1, last = 1.5, wind = 0.25, count = 15 } = {}) {
  if (age <= 0 || age >= last) return;
  const puffs = [];
  for (let i = 0; i < count; i++) {
    const born = 0.32 * (i / count);
    const own = age - born;
    if (own <= 0) continue;
    const a = 2.399 * i + seed;
    const way = 1 - Math.exp(-3.4 * own);
    const far = (0.35 + 0.75 * ((i * 0.618) % 1)) * way * size;
    const px = x + k * (0.55 * far * Math.cos(a) + wind * own * own * 0.8);
    const py = y - k * (1.25 * far * (0.6 + 0.4 * Math.sin(a)) + 0.22 * own);
    const r = k * size * (0.05 + 0.27 * way * (0.72 + 0.28 * Math.cos(1.7 * a))) * (1 - 0.75 * clamp((age - 0.62 * last) / (0.38 * last)));
    if (r > 0.6) puffs.push([px, py, r]);
  }
  if (!puffs.length) return;
  const [base, lit, dark] = tones;
  const xs = puffs.map(([px]) => px);
  const ys = puffs.map(([, py]) => py);
  const [left, right, top, low] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const [cx, cy, reach] = [(left + right) / 2, (top + low) / 2, 0.5 * Math.hypot(right - left, low - top) + 0.25 * k * size];
  ctx.save();
  ctx.globalAlpha *= 0.94 * (1 - clamp((age - 0.55 * last) / (0.45 * last)));
  form(ctx, (c) => { for (const [px, py, r] of puffs) { c.moveTo(px + r, py); c.arc(px, py, r, 0, TURN); } }, base,
    sh(cx - sun[0] * reach, cy - sun[1] * reach, cx + 0.2 * sun[0] * reach, cy + 0.2 * sun[1] * reach, dark, 0.9), sh(cx + sun[0] * reach, cy + sun[1] * reach, cx, cy, lit, 0.95));
  // a few rounder ones in front, so that the cloud has a body
  for (const [i, [px, py, r]] of puffs.entries()) if (i % 3 === 1) form(ctx, circlePts(px, py, 0.8 * r, 40), base, sh(px - sun[0] * r, py - sun[1] * r, px + 0.3 * sun[0] * r, py + 0.3 * sun[1] * r, dark, 0.7), sh(px + sun[0] * r, py + sun[1] * r, px, py, lit, 0.9));
  ctx.restore();
}

/** The football: (x, y) = its middle, long = its length in px, tilt = radians, roll = how far it has turned round its long axis */
export function football(ctx, x, y, long, tilt, { roll = 0, l = 0.3, r = 1, squash = 1 } = {}) {
  scaled(ctx, x, y, long / 100, (c) => {
    c.scale(squash, 1);
    const skin = (q) => { q.moveTo(-50, 0); q.bezierCurveTo(-36, -30, -16, -31, 0, -31); q.bezierCurveTo(16, -31, 36, -30, 50, 0); q.bezierCurveTo(36, 30, 16, 31, 0, 31); q.bezierCurveTo(-16, 31, -36, 30, -50, 0); q.closePath(); };
    const [cos, sin] = [Math.cos(tilt), Math.sin(tilt)];
    const sun = ([px, py]) => [px * cos + py * sin, -px * sin + py * cos]; // the light stays where it is while the ball tilts
    // its light stays darker than the evening sky: in the colour of the sky the tip was gone, and the ball ended at its white stripe
    form(c, skin, '#a5552f', sh(...sun([-34, 30]), ...sun([8, -8]), '#4f2138', 0.95), sh(...sun([40, -30]), ...sun([-6, 6]), '#d98f58', 0.9 * r), sh(...sun([-50, -10]), ...sun([-20, 0]), '#d98f58', 0.6 * l), (q) => {
      for (const s of [-1, 1]) form(q, limb([[s * 31, -34], [s * 35, 0], [s * 31, 34]], [2.6, 3, 2.6], 16), P.cream);
      const front = Math.cos(roll);
      if (front > 0.05) { // the lace
        const high = -27 * Math.sin(roll);
        form(q, limb([[-15, high], [15, high]], [1.3, 1.3], 4), P.cream);
        for (const at of [-12, -6, 0, 6, 12]) form(q, limb([[at, high - 5 * front], [at, high + 5 * front]], [1.3, 1.3], 4), P.cream);
      }
    });
  }, tilt);
}
