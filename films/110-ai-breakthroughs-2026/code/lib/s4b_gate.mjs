// Place one, rows 4.25 to 4.27. The opening of the schoolyard stands up as a gate, and in it burns the scan of the very first picture. You step onto the last slab.
// Then the camera walks past your shoulder until there is only grey, and at last the fine line draws itself round the one spot that has been there all along. After that nothing moves.
import {
  castShadow, clamp, flatLook, form, freeze, H, halo, lin, memo, mix, osc, personF, plate, prng, q4, rgba, s2, scaled, sh, stage, trace, W,
} from '../../../../bausatz/index.mjs';
import { GOLD, WHO } from './look.mjs';
import { slab, SLAB } from './path.mjs';
import { FILM_LIGHT, RATIO, scan, spotPts } from './scan.mjs';
import { ALL, fineLine, gloom, inside, onQuad, quadMap, ROUND, scanAt, sheet } from './s4b_parts.mjs';

export const when = (s) => {
  const w = (phrase, row) => s.T.G(phrase, 0, s.r(row) - 0.05);
  return { a: s.r('4.25'), step: w('one', '4.25'), look: s.r('4.26'), again: s.r('4.27'), line: w('the thin line', '4.27'), e: s.r('4.28') };
};

// ── the place: night, a gate as high as a house, the end of the path ──
const S = stage({ x: 1.12, h: 2, d: 5.2, yh: 330, f: 1500 });
/** Opening of the gate on the screen, and the scan in it */
const GATE = { x0: 540, x1: 1716, y0: -90, y1: 742 };
const OVAL = { x: 1128, y: 372, w: 1010 };
const JAMB = 92;
const FLOOR = 700; // where the ground behind the gate begins

const sky = () => memo('4b gate sky', () => plate(W + 240, FLOOR + 160, (x, y) => (
  0.1 + 0.62 * Math.exp(-((Math.hypot((x - 120 - OVAL.x) / 1.5, y - 120 - OVAL.y) / 620) ** 2)) + 0.1 * (y / FLOOR)
), [[0, '#050926'], [0.4, '#0d1a5c'], [0.75, '#26419f'], [1, '#5b7cc9']], { grain: 0.32, seed: 41 }));
const ground = () => memo('4b gate ground', () => plate(W + 240, H - FLOOR + 160, (x, y) => {
  const depth = (S.h * S.f) / Math.max(40, y + FLOOR - S.yh);
  const across = (x - 120 - W / 2) / (S.f / depth) + S.x;
  const middle = (OVAL.x - W / 2) / (S.f / 8.4) + S.x;
  return 0.04 + 0.74 * Math.exp(-((Math.abs(across - middle) / 2.6) ** 2)) * Math.exp(-(((8.1 - depth) / 3.4) ** 2)) + 0.05 * (1 - y / 400);
}, [[0, '#040720'], [0.35, '#0d1a54'], [0.7, '#33509f'], [1, '#a9bfe6']], { grain: 0.34, seed: 42 }));
const STARS = memo('4b gate stars', () => { const random = prng(4251); return Array.from({ length: 46 }, () => ({ x: random() * W, y: random() * 520, r: 0.8 + 1.4 * random(), p: random() * 7 })); });
const HILLS = [[-120, 600], [80, 560], [260, 596], [420, 540], [560, 600], [1700, 590], [1840, 530], [2040, 586], [2040, 760], [-120, 760]];

/** The scan in its gate, without anything in front. lit 0..1 = the lamp behind it */
function gate(c, t, lit, { label = 1 } = {}) {
  const { x0, x1, y0, y1 } = GATE;
  form(c, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], '#070b2c', sh(0, y1 + 30, 0, 300, '#1b2f7c', 0.5 * lit));
  scan(c, OVAL.x, OVAL.y, OVAL.w, { lit: 0.12 + 0.86 * lit, glow: 0.62 * lit, label: label * lit, labelSize: 27, labelAt: [x1 - 30, y1 - 26], labelColor: '#aebbe0' });
}
/** Two posts of dark stone. Their inner sides catch the light of the scan */
function posts(c, lit) {
  const { x0, x1, y0, y1 } = GATE;
  for (const [x, side] of [[x0, -1], [x1, 1]]) {
    const out = x + side * JAMB;
    form(c, [[x, y0], [out, y0], [out + side * 10, y1 + 34], [x, y1]], '#131c4d', sh(x, 0, out, 0, '#8fa6de', 0.8 * lit, 2.4), sh(0, y1 + 40, 0, y1 - 260, '#050822', 0.7));
    form(c, [[x, y0], [x - side * 20, y0], [x - side * 20, y1 - 12], [x, y1]], '#6f8bd0', sh(0, y0, 0, y1, '#dfe9ff', 0.8 * lit));
    for (let i = 0; i < 5; i++) form(c, [[x, 60 + i * 150], [out, 66 + i * 150], [out, 70 + i * 150], [x, 64 + i * 150]], '#060a2a');
  }
}
/** Everything behind you */
function behind(c, t, lit) {
  c.drawImage(sky(), -120, -120);
  for (const { x, y, r, p } of STARS) form(c, (q) => q.arc(x, y, r, 0, 7), rgba('#cfdcff', 0.35 + 0.3 * Math.sin(t * 1.3 + p)));
  form(c, HILLS, '#0a1242', sh(0, 530, 0, 680, '#3f5bb4', 0.75 * lit));
  c.drawImage(ground(), -120, FLOOR);
  gate(c, t, lit);
  posts(c, lit);
}
/** The slabs and you. The path comes from the right, the 2 still glows behind you */
function path(c, t, m) {
  const go = s2(lin(m.a - 0.5, m.step + 0.75, t));
  slab(c, S, 0.34, 0, 1);
  slab(c, S, 0.86, -SLAB.deep - 0.34, 2, { lit: 1 });
  slab(c, S, 1.5, -2 * (SLAB.deep + 0.34), 3, { lit: 1 });
  const [X, Z] = [mix(0.02, -0.42, go), mix(-1.1, 0.86, go)];
  const [x, y] = S.pt(X, SLAB.thick, Z);
  const h = 1.75 * S.k(Z);
  const walk = { ph: 0.5 + go * 1.5, amp: 4 * go * (1 - go) > 0.02 ? Math.min(1, 6 * go * (1 - go)) : 0 };
  castShadow(c, S, X, Z, { tip: [x + mix(-130, -168, go), y + h * 0.92], col: '#060a2c', a: 0.82, fig: (q) => personF(q, 0, 0, 1000, { t, look: flatLook('#060a2c'), back: 1, ...walk }) });
  personF(c, x, y, h, { ...WHO.you, t, back: 1, away: 1, nod: mix(0.1, 0.6, go), ...walk, l: 0.35, r: 1, shade: 0.75 });
}
/** A corner of light from all the others, warm, from behind us */
const others = (c, t) => halo(c, 1500, H + 210, 760, GOLD.base, 0.5 + 0.05 * osc(t, 1, 3), { flat: 0.6, grain: 0.3 });

// ── the way in ──
/** The spot on the screen when we have arrived, and how wide the scan is then */
const CLOSE = { at: [1190, 452], w: 3650 };
const FROM_SPOT = [OVAL.x + 0.14 * OVAL.w, OVAL.y - 0.08 * OVAL.w * RATIO];
export const lens = (t, m) => {
  const u = q4(lin(m.look - 0.1, m.again + 0.85, t));
  const w = Math.exp(mix(Math.log(OVAL.w), Math.log(CLOSE.w), u));
  const s = w / OVAL.w;
  const near = 1 + 0.07 * lin(m.again + 0.2, m.line + 1.05, t); // on and on towards it, until the line is closed
  const breath = 1 + 0.005 * Math.sin((t - m.line - 1.05) * 1.9) * s2(lin(m.line + 1.05, m.line + 1.6, t)); // after that nothing moves but your breath
  const drift = (1 + 0.075 * lin(m.a - 0.6, m.look + 0.2, t) * (1 - u)) * near * breath;
  return { u, s: s * drift, w: w * drift, spot: [mix(FROM_SPOT[0], CLOSE.at[0], s2(u)), mix(FROM_SPOT[1], CLOSE.at[1], s2(u))] };
};
/** The line runs once round while "the thin line" is said */
export const drawn = (t, m) => s2(lin(m.line + 0.02, m.line + 1.0, t));

/** instead = (ctx) => … draws something else where the fine line would be */
export function gateScene(ctx, t, s, { instead = null } = {}) {
  const m = when(s);
  const { u, s: size, w, spot } = lens(t, m);
  const to = (c, k, draw) => scaled(c, spot[0] - FROM_SPOT[0] * k, spot[1] - FROM_SPOT[1] * k, k, draw);
  if (size < 2.2) to(ctx, size, (c) => behind(c, t, 1));
  else {
    form(ctx, ALL, '#070b2c');
    const [x, y] = scanAt(spot, w);
    scan(ctx, x, y, w, { lit: mix(0.98, 1, u) });
  }
  const near = size ** 2.1; // what stands close to us passes faster than the wall behind it
  if (near < 7) {
    to(ctx, near, (c) => {
      c.translate(-120 * s2(u) * 3, 60 * u);
      others(c, t);
      path(c, t, m);
    });
  }
  if (u > 0.55) labelled(ctx, s2(lin(0.8, 1, u)));
  const line = drawn(t, m);
  gloom(ctx, mix(OVAL.x, 960, u), mix(OVAL.y, 500, u), { a: mix(0.45, 0.62, u), near: mix(420, 480, u), far: mix(1300, 1330, u), tone: '#232a62' });
  if (line > 0) goldLight(ctx, spot, spotPts(...scanAt(spot, w), w, ROUND, 96), line);
  if (instead) instead(ctx);
  else if (line > 0) fineLine(ctx, ...scanAt(spot, w), w, line, { wide: 7.5, glow: 0.25 });
}
/** While the line closes, the grey round it sinks into the night and its gold falls on what lies next to the spot: it is the only lamp left. Inside the ring the grey stays grey, or the spot would drown in the light */
function goldLight(ctx, [x, y], ring, line) {
  gloom(ctx, x, y, { a: 0.9 * line, near: 130, far: 1040, tone: '#0e1338' });
  ctx.save();
  ctx.beginPath();
  ctx.rect(-W, -H, 3 * W, 3 * H);
  trace(ctx, ring);
  ctx.clip('evenodd');
  halo(ctx, x, y, 560, GOLD.base, 0.3 * line, { grain: 0.35 });
  halo(ctx, x, y, 250, GOLD.light, 0.3 * line, { grain: 0.3 });
  ctx.restore();
}
/** ILLUSTRATION once more: the scan fills the picture now */
function labelled(ctx, a) {
  scan(ctx, -4000, 0, 20, { label: a, labelSize: 27, labelAt: [1850, 92], labelColor: '#dfe7f8' });
}

// ── 4.24 ⇒ 4.25: the light in the depth goes out, the opening in the ground swings up and is the gate ──
const LYING = [[715, 195], [1165, 195], [1252, 712], [688, 712]];
export const wayIn = {
  k: 'fn', lead: 0.62, dur: 1.35,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    before(ctx);
    const { x0, x1, y0, y1 } = GATE;
    const standing = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
    const out = s2(lin(0, 0.22, u)); // the word loses its light
    form(ctx, ALL, rgba('#0a0f36', 0.62 * out));
    const up = q4(lin(0.02, 0.56, u));
    const quad = LYING.map((p, i) => [mix(p[0], standing[i][0], up), mix(p[1], standing[i][1], up) - (i < 2 ? 0 : 50 * Math.sin(Math.PI * up))]);
    const now = freeze(sheet(3, after));
    if (up < 1) {
      ctx.save();
      ctx.globalAlpha *= out;
      form(ctx, quad, '#070b2c');
      ctx.restore();
      inside(ctx, quad, (c) => {
        const [place, top] = [quadMap(quad), -y0 / (y1 - y0)]; // the opening reaches above the picture, the picture begins a little lower
        const bent = sheet(2, (q) => onQuad(q, now, [place(0, top), place(1, top), quad[2], quad[3]], { crop: [x0 * k(now), 0, (x1 - x0) * k(now), y1 * k(now)], nu: 10, nv: 8 }));
        c.globalAlpha *= s2(lin(0.12, 0.4, u));
        c.drawImage(bent, 0, 0);
      });
      frame(ctx, quad, out);
      halo(ctx, (quad[0][0] + quad[1][0]) / 2, (quad[0][1] + quad[2][1]) / 2, 900, FILM_LIGHT, 0.34 * s2(lin(0.2, 0.45, u)) * (1 - s2(lin(0.72, 1, up))), { grain: 0.2 });
    }
    const wide = q4(lin(0.55, 1, u)); // from the gate the night runs outwards over the yard
    if (wide > 0) {
      const grow = [[mix(x0 - 4, -140, wide), -140], [mix(x1 + 4, W + 140, wide), -140], [mix(x1 + 4, W + 140, wide), mix(y1, H + 160, wide)], [mix(x0 - 4, -140, wide), mix(y1, H + 160, wide)]];
      if (up >= 1) inside(ctx, grow, (c) => c.drawImage(now, 0, 0, W, H));
      if (up >= 1) frame(ctx, grow, 1 - s2(lin(0.75, 1, u)));
    }
    return null;
  },
};
const k = (picture) => picture.width / W;
/** The edge of the opening while it stands up: a thick rim, lit from inside */
function frame(ctx, quad, a) {
  if (a <= 0) return;
  const mid = [0, 1].map((i) => quad.reduce((sum, p) => sum + p[i], 0) / 4);
  const outer = quad.map(([x, y]) => [x + clamp(x - mid[0], -1, 1) * 46, y + clamp(y - mid[1], -1, 1) * 34]);
  ctx.save();
  ctx.globalAlpha *= a;
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    form(ctx, [quad[i], quad[j], outer[j], outer[i]], '#1a2560', sh(...quad[i], ...outer[i], '#a9bff0', 0.7));
  }
  ctx.restore();
}
