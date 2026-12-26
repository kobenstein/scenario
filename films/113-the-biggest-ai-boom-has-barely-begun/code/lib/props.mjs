// lib/props.mjs · film 113 · the shared things of this film: they look the same in every station (meaning of each: docs/MOTION.md, lexicon).
//   WHO.you / baker / plumber / grandma / roofer / student / coder / coderHood = looks for personF / personS / personT:  personF(ctx, x, y, h, { ...WHO.baker, arms: 'down', t })
//   stone(ctx, x, y, r, { gen: 1…8, t, lit, socket })          the model: a cut cyan stone, more facets with every generation
//   slit(ctx, x, y, w, h, { open: 0 … 1, t, rot, view })        the opening: a tear in dark paper, its two sheets go apart, light from below behind them. slitPts() = its outline for clips and morphs, view(c) = a place behind it. Never an almond: that reads as an eye
//   shoebox(ctx, x, y, w, { lid: 0 closed … 1 off, deep: 1 = from above, all months readable, glow, neat, paper, t })    your work: twelve months of receipts. origin = middle of the bottom edge
//   leaf(ctx, x, y, w, { day, next, tear, t })                  tear-off calendar. day falls off with tear 0…1 and shows next
//   loaf(ctx, x, y, w, { slices: (i) => ({ dx, dy, rot, tint, a }), t })   the working week, MON to FRI. origin = middle of the bottom edge
//   rolls(ctx, x, y, w, { pop: (i) => 0…1, t })                 one roll for software (i 0), six for services (i 1–6), on a tray seen from above; rollAt(i, …) = where each one lies, roll() = a single one
//   lolly(ctx, x, y, h, { melt: 0 whole … 1 bare stick, marks: ['JAN', …] on the stick, drops, floor, side, rot, t })      the head start: an ice lolly in the sun. origin = lower end of the stick · puddle(ctx, x, y, w, { flat, dry, t })
//   twoClock(ctx, x, y, r, { fast, slow })                      one clock, two speeds (angles in turns)
//   storyPage(ctx, x, y, w, { struck: ['in San Francisco'] or { phrase: 0…1 } }) · storyBox(ctx, x, y, w, phrase) → boxes · strike(ctx, boxes, u)      the wrong story, always the same wording and layout
//   spot(ctx, x, y, r, { a, flat })                             everything falls into the dark except one pool of lamp light
//   phone(ctx, x, y, s, { screen, rot }) · palm / grip / pinch   big hands in one drawing style
import { P, LOOK, form, sh, orb, orbIn, halo, aura, blob, limb, mix, lin, clamp, xo, s2, c3o, osc, memo, art, plate, scaled, type, widthOf, mixHex, rgba, trace, circlePts, prng, unit, pixels, W, H } from './kit.mjs';

// ═════ PEOPLE ═════
const cap = (col, lit, dark) => (c, { turn, q, sg, back, l, r, flat }) => {
  const f = flat || null, dome = (k) => blob(k, [[-61 - 5 * q * (sg > 0), -22, 1], [-62, -58], [-34, -96], [6 * sg * q, -102], [38, -94], [62, -56], [61 + 5 * q * (sg < 0), -22, 1]]);
  form(c, dome, f || col, !f && sh(0, 0, 0, -70, dark, .7), !f && l && sh(-66, 0, -26, 0, lit, l), !f && r && sh(66, 0, 26, 0, lit, r));
  if (back > .5) form(c, (k) => blob(k, [[-24, -22, 1], [-18, -40], [18, -40], [24, -22, 1]]), f || dark);
  else form(c, (k) => blob(k, [[mix(-56, 10, q) * (sg > 0 ? 1 : -1), -30], [mix(0, 60, q) * sg, -34 - 2 * q], [mix(56, 112, q) * sg, mix(-28, -20, q)], [mix(50, 106, q) * sg, mix(-10, -12, q)], [mix(0, 52, q) * sg, mix(2, -14, q)], [mix(-50, 12, q) * sg, mix(-10, -20, q)]]), f || dark, !f && sh(0, -36, 0, -12, lit, .5 * Math.max(l, r)));
};
const beanie = (col, lit, dark) => (c, { l, r, flat }) => {
  const f = flat || null; form(c, (k) => blob(k, [[-62, -18, 1], [-64, -62], [-34, -104], [0, -112], [34, -104], [64, -62], [62, -18, 1]]), f || col, !f && l && sh(-68, 0, -20, 0, lit, l), !f && r && sh(68, 0, 20, 0, lit, r));
  form(c, (k) => k.roundRect(-66, -44, 132, 32, 15), f || dark, !f && l && sh(-68, 0, -30, 0, lit, l * .7), !f && r && sh(68, 0, 30, 0, lit, r * .7)); if (!f) form(c, circlePts(0, -116, 15), col, sh(0, -134, 0, -110, lit, .8));
};
const phones = (col, lit) => (c, { q, sg, l, r, flat }) => {
  c.save(); c.strokeStyle = flat || col; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); c.ellipse(-5 * sg * q, -14, mix(62, 3, q), 78, 0, Math.PI * 1.02, Math.PI * 1.98); c.stroke(); c.restore();
  const cup = (x, w, k) => form(c, (p) => p.roundRect(x - w / 2, -26, w, 54, Math.min(w, 24) / 2), flat || col, !flat && k && sh(x - w, 0, x + w * .4, 0, lit, k)); if (q > .5) cup(-6 * sg, 46, Math.max(l, r)); else { cup(-60, 26, l); cup(60, 26, r); }
};
// apron: bib and skirt over the coat. dungarees: bib, straps and hips in the colour of the trousers
const apron = (col, lit, dark) => (c, v, { l, r, hem, flat, fx = 90, hl = 0, hr = 0 }) => {
  const f = flat || null; if (v === 'B') { if (f) return; c.save(); c.strokeStyle = col; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(-116, -590); c.quadraticCurveTo(0, -566, 116, -590); c.moveTo(-4, -574); c.quadraticCurveTo(-40, -520, -26, -468); c.moveTo(6, -574); c.quadraticCurveTo(34, -524, 30, -480); c.moveTo(-58, -838); c.lineTo(-36, -700); c.moveTo(58, -838); c.lineTo(36, -700); c.stroke(); c.restore(); return; }
  if (v === 'S') return form(c, (k) => blob(k, [[66, -770, 1], [92, -690], [86, -590], [fx + 14, hem - 40], [fx + 6, hem - 6, 1], [18, hem + 2, 1], [6, -520], [20, -600], [40, -660]]), f || col, !f && sh(0, hem + 20, 0, hem - 200, dark, .7), !f && r && sh(fx + 20, 0, fx - 40, 0, lit, r));
  if (!f) { c.save(); c.strokeStyle = dark; c.lineWidth = 11; c.beginPath(); c.moveTo(-58, -752); c.lineTo(-40, -846); c.moveTo(58, -752); c.lineTo(40, -846); c.stroke(); c.restore(); }
  form(c, (k) => blob(k, [[-64, -756, 1], [64, -756, 1], [72, -640], [112, -584], [134 + hr * .6, hem - 34, 1], [hr * .4, hem - 16], [-134 + hl * .6, hem - 34, 1], [-112, -584], [-72, -640]]), f || col, !f && orb(20, -520, 260, dark, .55), !f && l && sh(-140, 0, -76, 0, lit, l), !f && r && sh(140, 0, 80, 0, lit, r), !f && sh(0, -770, 0, -690, lit, .5));
};
const dungarees = (col, lit, dark) => (c, v, { l, r, flat }) => {
  const f = flat || null, X = v === 'S' ? 1 : 0; c.save(); c.strokeStyle = f || (X ? dark : col); c.lineWidth = 26; c.beginPath(); if (X) { c.moveTo(52, -742); c.quadraticCurveTo(6, -846, -46, -740); } else for (const s of [-1, 1]) { c.moveTo(s * 50, -700); c.lineTo(s * 66, -838); } c.stroke(); c.restore();
  if (X) return form(c, (k) => blob(k, [[78, -746, 1], [84, -600], [92, -430, 1], [-98, -430, 1], [-86, -560], [-30, -620], [20, -720], [30, -746, 1]]), f || col, !f && sh(0, -420, 0, -600, dark, .7), !f && l && sh(-100, 0, -50, 0, lit, l), !f && r && sh(96, 0, 50, 0, lit, r));
  form(c, (k) => blob(k, [[-66, v === 'B' ? -690 : -748, 1], [66, v === 'B' ? -690 : -748, 1], [74, -640], [122, -590], [120, -430, 1], [-120, -430, 1], [-122, -590], [-74, -640]]), f || col, !f && orb(0, -470, 220, dark, .6), !f && l && sh(-126, 0, -70, 0, lit, l), !f && r && sh(126, 0, 70, 0, lit, r));
  if (!f && v === 'F') { form(c, (k) => k.roundRect(-34, -704, 68, 58, 8), dark, sh(0, -640, 0, -710, col, .8)); for (const s of [-1, 1]) form(c, circlePts(s * 50, -728, 10), P.g2, sh(-8 + s * 50, 0, 8 + s * 50, 0, P.g0, .8)); }
};
const legs = (a) => [a[0], a[1], a[2]], dark = ['#1a2352', '#5a78d0', '#0b1030'], blue = ['#2f58b4', '#bcd4ff', '#152a66'], rust = ['#a95a28', '#ffcf96', '#532613'];
export const WHO = {
  you: { look: LOOK.coat, hair: 'short' },                                                                                   // the only yellow in the film
  baker: { hair: 'bun', look: { coat: ['#1d6f74', '#a9efe0', '#0b3340'], legs: ['#2a2250', '#a58ad0', '#141034'], shoe: '#120f2c', hair: '#3a2130', skin: ['#a8704e', '#ffd3a0', '#5b3428'], over: apron('#efe4cd', '#fff8e4', '#a8957f') } },
  plumber: { hair: 'short', look: { coat: ['#ddd3c0', '#fff6de', '#8a7f88'], arms: ['#ddd3c0', '#fff6de', '#8a7f88'], legs: legs(blue), shoe: '#1c1626', hair: '#231a2a', skin: ['#b9805a', '#f6cc9a', '#6a4032'], short: 1, over: dungarees(...blue), hat: cap('#2f58b4', '#bcd4ff', '#152a66') } },
  grandma: { hair: 'bun', look: { coat: ['#9a83cc', '#efe0ff', '#4c3a7c'], legs: ['#5a4a86', '#cdb8f0', '#2a2150'], shoe: '#1d1638', hair: '#ded8ea', skin: ['#c79a78', '#ffe0ba', '#7a5144'] } },
  roofer: { hair: 'short', look: { coat: ['#5a6b52', '#dbe8b8', '#2b3730'], arms: ['#5a6b52', '#dbe8b8', '#2b3730'], legs: legs(rust), shoe: '#241812', hair: '#2a1c18', skin: ['#8a5a40', '#f0bd88', '#462a20'], short: 1, over: dungarees(...rust), hat: beanie('#23406e', '#a9c4ee', '#152849') } },
  student: { hair: 'bob', look: { coat: ['#5f8a45', '#e6f3a8', '#294420'], legs: ['#222b5c', '#6f86d6', '#0e1336'], shoe: '#e9e2d2', hair: '#1c1430', skin: ['#d09a70', '#ffe0b4', '#7c4e3a'], short: 1, hat: phones('#efe6cf', '#fffbe8') } },
  coder: { hair: 'curl', look: { coat: ['#6a50b4', '#dcc8ff', '#2e2162'], legs: dark, shoe: '#0d1030', hair: '#151036', skin: ['#c08a64', '#f8d0a0', '#6d4336'], short: 1 } },
  coderHood: { hair: 'short', hood: 1, look: { coat: ['#5a42a4', '#d2bcff', '#261a58'], legs: dark, shoe: '#0d1030', hair: '#151036', skin: ['#8a5c45', '#f0bd88', '#43292c'], short: 1 } },
  indigo: { look: LOOK.indigo }, plum: { look: LOOK.plum }, slate: { look: LOOK.slate },
};

// ═════ STONE = the model ═════
// a real cut solid, turned slowly and shaded facet by facet: the facets flash as it turns
const cut = (n) => memo('cut' + n, () => {
  const p = (r, k, z) => [r * Math.cos(Math.PI * k / n), r * Math.sin(Math.PI * k / n), z], T = [], G = [], M = [], F = [], C = [0, 0, -.98]; for (let i = 0; i < n; i++) { T.push(p(.56, 2 * i, .42)); M.push(p(.52, 2 * i, -.5)); } for (let j = 0; j < 2 * n; j++) G.push(p(1, j, .02));
  const t = (i) => T[(i + n) % n], g = (j) => G[(j + 2 * n) % (2 * n)], m = (i) => M[(i + n) % n]; F.push(T);
  for (let i = 0; i < n; i++) F.push([t(i), g(2 * i + 1), t(i + 1)], [t(i), g(2 * i), g(2 * i + 1)], [t(i), g(2 * i - 1), g(2 * i)], [m(i), g(2 * i + 1), g(2 * i)], [m(i), g(2 * i), g(2 * i - 1)], [m(i), m(i + 1), g(2 * i + 1)], [C, m(i + 1), m(i)]);
  return F;
});
const GEM = ['#052037', '#083a58', '#0c5f80', '#1487aa', '#2fb4d8', '#6fd8f4', '#b4f0ff', '#f2feff'];
export function stone(ctx, x, y, r, { gen = 3, t = 0, lit = 1, socket: so = 0, tilt = .52, spin = null, glow = 1, a = 1 } = {}) {
  if (r <= .5 || a <= 0) return; const n = 4 + Math.round(gen), rot = spin ?? t * .16 + gen * 1.7, cz = Math.cos(rot), sz = Math.sin(rot), ct = Math.cos(tilt), st = Math.sin(tilt), pr = ([X, Y, Z]) => { const u = X * cz - Y * sz, v = X * sz + Y * cz; return [u, -(Z * ct + v * st), v * ct - Z * st]; };
  ctx.save(); ctx.globalAlpha *= a; if (glow * lit > 0) halo(ctx, x, y, r * 2.7, P.c2, .55 * glow * lit); if (so) socket(ctx, x, y, r, 0);
  scaled(ctx, x, y, r / 100, (c) => {
    const list = cut(n).map((f, k) => { const q = f.map(pr), [A, B, D] = q, ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], vx = D[0] - A[0], vy = D[1] - A[1], vz = D[2] - A[2]; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const L = Math.hypot(nx, ny, nz) || 1; nx /= L; ny /= L; nz /= L; const cx = q.reduce((s, p) => s + p[0], 0) / q.length, cy = q.reduce((s, p) => s + p[1], 0) / q.length, cq = q.reduce((s, p) => s + p[2], 0) / q.length; if (nx * cx + ny * (cy - .28 * ct) + nz * (cq - .28 * st) < 0) { nx = -nx; ny = -ny; nz = -nz; } return { q, k, nx, ny, nz, cx, cy }; }).filter((f) => f.nz < .02);
    for (const f of list) {
      const day = clamp(.42 - .52 * f.nx - .46 * f.ny - .1 * f.nz), fire = .5 + .5 * Math.sin(7 * f.nx + 5 * f.ny + 3.1 * f.k + rot * 2.2), b = clamp((.03 + .64 * day + .36 * fire * (f.k ? 1 : .4)) * (.34 + .66 * lit)) * 7, i = Math.min(6, b | 0), base = mixHex(GEM[i], GEM[i + 1], b - i), hi = mixHex(GEM[Math.min(7, i + 2)], GEM[Math.min(7, i + 3)], b - i), P2 = f.q.map((p) => [p[0] * 100, p[1] * 100]), near = Math.min(...P2.map((p) => p[0] + p[1])), wt = P2.map((p) => Math.exp((near - p[0] - p[1]) / 14)), ws = wt.reduce((s, w) => s + w, 0), far = [0, 1].map((q) => P2.reduce((s, p, j) => s + p[q] * wt[j], 0) / ws);
      ctx.lineJoin = 'round'; form(c, P2, base, sh(far[0], far[1], f.cx * 100 + 14, f.cy * 100 + 14, hi, .75)); c.save(); c.strokeStyle = rgba(mixHex(base, '#eafcff', .5), .55); c.lineWidth = 1.1 / unit(); c.beginPath(); trace(c, P2); c.stroke(); c.restore();
    }
    if (lit > 0) halo(c, 0, 16, 74, P.c0, .34 * lit * (.9 + .1 * Math.sin(t * 1.7)), { grain: .2 });
  });
  if (so) socket(ctx, x, y, r, 1); ctx.restore();
}
// the setting of a stone: dark metal ring with claws. part 0 = behind the stone, 1 = in front of it
export function socket(ctx, x, y, r, part = 1, { lit = 1 } = {}) {
  scaled(ctx, x, y + r * .06, r / 100, (c) => { const claw = (X, Y, s) => form(c, (k) => blob(k, [[X - 13, Y + 26, 1], [X - 13, Y - 12], [X - 5 * s, Y - 34], [X + 12, Y - 14], [X + 13, Y + 26, 1]]), '#2a3064', sh(X - 14, 0, X + 8, 0, '#8fd6f2', .7 * lit), sh(0, Y + 30, 0, Y - 6, '#0c1034', .8));
    if (!part) { form(c, (k) => k.ellipse(0, 0, 122, 62, 0, 0, 7), '#161b46', sh(0, -66, 0, 0, '#3a4688', .8)); form(c, (k) => k.ellipse(0, 2, 100, 48, 0, 0, 7), '#080b26'); claw(-58, -44, -1); claw(58, -44, 1); return; }
    form(c, (k) => { k.ellipse(0, 0, 122, 62, 0, 0, Math.PI); k.lineTo(-122, 0); k.ellipse(0, 26, 122, 62, 0, Math.PI, 0, true); k.lineTo(122, 0); k.ellipse(0, 0, 100, 46, 0, 0, Math.PI); }, null);
    form(c, (k) => { k.moveTo(-122, 0); k.ellipse(0, 0, 122, 62, 0, Math.PI, 0, true); k.lineTo(122, 30); k.ellipse(0, 30, 122, 62, 0, 0, Math.PI); k.closePath(); }, '#1d2456', sh(-126, 0, -20, 0, '#6f8fd8', .8 * lit), sh(0, 100, 0, 30, '#0a0e30', .9)); claw(-86, 30, -1); claw(0, 58, 1); claw(86, 30, 1); });
}

// ═════ SLIT = the opening: dark paper, torn along a line, and its two sheets go apart ═════
// Both edges have the same run, so closed they fit together again and leave only a seam. The length of the tear = how long the opening lasts
const torn = (seed, a, b, c, d) => { const r = prng(seed), N = 72, Q = Array.from({ length: N + 1 }, (_, i) => a * Math.sin(i / N * b + seed) + c * Math.sin(i / N * b * 2.9 + seed * 1.7) + d * (r() * 2 - 1)); return (v) => { const u = clamp(v) * N, i = Math.min(N - 1, u | 0); return mix(Q[i], Q[i + 1], u - i); }; };
const RUN = torn(3, .62, 5.2, .30, .24), FIBRE = torn(8, .14, 31, .10, .42), BEHIND = [torn(5, .5, 4.1, .4, .20), torn(12, .5, 6.3, .35, .22), torn(21, .5, 3.4, .4, .18)], EDGE = Array.from({ length: 73 }, (_, i) => i / 72);
const gape = (v, up) => Math.min(1, clamp(v / (up ? .15 : .29)) ** .80, clamp((1 - v) / (up ? .33 : .17)) ** .80) * mix(up ? 1.04 : .94, up ? .94 : 1.05, v);
const tearY = (v, w, h, side) => w * .010 * RUN(v) * Math.min(1, v * 9, (1 - v) * 9) + side * h / 2 * gape(v, side < 0);
export const slitPts = (x, y, w, h, n = 160) => Array.from({ length: n }, (_, i) => { const u = i / n, up = u < .5, v = up ? u * 2 : 2 - u * 2; return [x - w / 2 + w * v, y + tearY(v, w, h, up ? -1 : 1)]; });
// open 0 (a seam) … 1. Behind the tear hang three more sheets, each one lower and warmer; the light comes from below. view(c) draws the place behind the tear instead of the light, clipped
const SHEETS = [['#2c2560', .15], ['#5c3064', .31], ['#a9543f', .46]];
export function slit(ctx, x, y, w, h, { open = 1, t = 0, glow = 1, paper = '#121a46', rot = 0, view = null } = {}) {
  if (w < 2) return; const o = clamp(open), hh = Math.max(h * Math.max(open, 0), 1.4), X = (v) => (v - .5) * w, top = (v) => tearY(v, w, hh, -1), bot = (v) => tearY(v, w, hh, 1), band = (f, g) => [...EDGE.map((v) => [X(v), f(v)]), ...EDGE.map((v) => [X(1 - v), g(1 - v)])], lit = clamp(o * 3), fib = (v, k) => Math.min(w * .012, 1.2 + h * .05) * (.35 + .65 * lit) * k * Math.min(1, v * 7, (1 - v) * 7) * (.62 + .9 * Math.abs(FIBRE(k > .9 ? v : 1 - v))), core = mixHex(mixHex(paper, '#aab6e6', .55), '#ffe9bd', .9 * lit * Math.min(1, glow * 2));
  scaled(ctx, x, y, 1, (c) => {
    if (glow) halo(c, 0, hh * .2, w * .74, P.g3, .55 * glow * Math.min(1, o + .12), { flat: clamp(.30 + hh / w, 0, 1) });
    if (o <= .004) { form(c, band((v) => top(v) - 1, (v) => bot(v) + 1), mixHex(paper, '#03040e', .7)); form(c, band((v) => bot(v) + .6, (v) => bot(v) + 1.2 + fib(v, .8)), rgba(core, .55)); return; }
    const reach = Math.min(hh * .62, w * .075) * lit * Math.min(1, glow * 1.6), hull = [0, .05, .15, .67, .84].map((v) => [X(v), -hh / 2 * gape(v, 1)]).concat([1, .95, .83, .29, .13].map((v) => [X(v), hh / 2 * gape(v, 0)])); aura(c, hull, reach, '#d08a45', .62);      // the paper near the tear takes the light
    c.save(); c.beginPath(); trace(c, slitPts(0, 0, w, hh, 288)); c.clip();
    if (view) view(c); else { c.fillStyle = P.g2; c.fillRect(-w / 2 - 2, -hh, w + 4, 2 * hh); const q = (c) => { sh(0, hh * .5, 0, -hh * .06, P.g0, 1)(c); sh(-w / 2, 0, -w * .16, 0, P.g3, .8)(c); sh(w / 2, 0, w * .20, 0, P.g3, .8)(c); }; q(c); form(c, band((v) => bot(v) - hh * .085 * gape(v, 0) + w * .004 * BEHIND[1](v), (v) => bot(v) + 2), '#efae55', sh(0, hh * .36, 0, hh * .5, P.g0, .8)); }
    for (let i = 2; i >= 0; i--) { const [col, a] = SHEETS[i], f = (v) => top(v) + hh * a * gape(v, 1) + w * .008 * BEHIND[i](v) * Math.min(1, hh / w * 6), y0 = -hh * .5 + hh * a, lip = Math.max(1, hh * .012); form(c, band((v) => top(v) - 4, (v) => f(v) + hh * .11), null, sh(0, y0 - hh * .02, 0, y0 + hh * .13, mixHex(col, '#12082a', .5), .75)); form(c, band((v) => top(v) - 4, (v) => f(v) + lip * (1.2 + FIBRE(v))), mixHex(col, '#ffdf9e', .72)); form(c, band((v) => top(v) - 4, f), col, sh(0, y0 + hh * .01, 0, y0 - hh * .13, mixHex(col, '#ffb765', .5), .6), sh(0, y0 - hh * .19, 0, y0 - hh * .02, mixHex(col, '#0b0624', .6), .7)); }
    c.restore(); if (glow && !view) halo(c, w * (.03 + .01 * Math.sin(t * 1.1)), hh * .30, w * .40, P.g1, .42 * o * glow, { flat: clamp(.16 + .8 * hh / w, 0, 1), grain: .5 });
    form(c, band((v) => top(v) - fib(v, 1), (v) => top(v) + .6), core, sh(0, -hh * .5 - h * .07, 0, -hh * .5, mixHex(paper, '#7f8fd6', .5), .5)); form(c, band((v) => bot(v) - .6, (v) => bot(v) + fib(v, .85)), mixHex(core, '#ffffff', .25 * lit));      // the torn edges: the pale inside of the paper
  }, rot);
}

// ═════ SHOEBOX = your work ═════
export const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'], DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
export function shoebox(ctx, x, y, w, { lid = 1, glow = 0, t = 0, paper = 1, neat = 0, deep = 0, label = 'RECEIPTS', l = 1, a = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= a; scaled(ctx, x, y, w / 1000, (c) => {
    const big = w > 240, up = s2(lin(0, .3, lid)), hw = 500, h = mix(350, 300, deep), d = mix(230, 640, deep), bk = mix(410, 440, deep), card = '#b07f52', r = prng(77);                                       // front face −hw…hw, top edge at −h, the back edge −h − d
    form(c, [[-hw, -h], [hw, -h], [bk, -h - d], [-bk, -h - d]], '#38231c', sh(0, -h - d, 0, -h, '#6e4a33', .9), glow && orb(0, -h - 40, 560, P.g1, .95 * glow)); if (glow) halo(c, 0, -h - 120, 700, P.g2, .7 * glow, { flat: .8 });
    for (let i = 11; i >= 0; i--) { const u = i / 11, W2 = mix(hw - 22, bk - 14, u), Y = -h - d * u + 26, tab = (j) => { const w2 = mix(hw - 22, bk - 14, j / 11); return mix(-w2 + 118, w2 - 118, ((11 - j) % 4) / 3); }, X = tab(i), free = (q0, q1) => { for (let j = i + 1; j < Math.min(12, i + 1 + Math.ceil(70 / (d / 11))); j++) if (q1 > tab(j) - 70 && q0 < tab(j) + 70) return false; return true; };
      if (paper && up) for (let k = 0; k < 7; k++) { const q = r(), v = r(), px = mix(-W2 + 40, W2 - 90, (k + .15 + .7 * q) / 7), ph2 = (84 + 70 * v) * mix(1, .8, u) * paper * up * (1 - .45 * neat) * mix(1, .62, deep), tl = (q - .5) * .22 * (1 - neat) + .012 * Math.sin(t * 1.1 + i + k * 2.1), pw = mix(66, 84, v); if (!free(px, px + pw)) continue; c.save(); c.translate(px + pw / 2, Y); c.rotate(tl); form(c, [[-pw / 2, 30], [-pw / 2, -ph2], [pw / 2 - 6, -ph2 - 7 * (1 - neat)], [pw / 2, 30]], v > .75 ? '#e2d6bd' : '#f4eee0', sh(pw / 2, 0, -pw * .2, 0, '#a99b93', .55), glow && sh(0, 20, 0, -ph2, P.g1, .8 * glow)); if (big) { c.fillStyle = rgba('#5a5a7a', .55); for (let z = 0; z < 4; z++) c.fillRect(-pw / 2 + 9, -ph2 + 18 + z * 14, (pw - 22) * (.5 + .5 * ((z * 7 + k) % 3) / 2), 3.4); } c.restore(); }
      if (up) form(c, (k) => { k.moveTo(-W2, Y + 40); k.lineTo(-W2, Y - 34 * up); k.lineTo(X - 74, Y - 34 * up); k.quadraticCurveTo(X - 66, Y - 84 * up, X - 46, Y - 84 * up); k.lineTo(X + 46, Y - 84 * up); k.quadraticCurveTo(X + 66, Y - 84 * up, X + 74, Y - 34 * up); k.lineTo(W2, Y - 34); k.lineTo(W2, Y + 40); }, i % 2 ? '#d6b98c' : '#e3c99c', sh(0, Y + 40, 0, Y - 60, '#8a6444', .8), glow && sh(0, Y - 88, 0, Y - 20, P.g0, .6 * glow)); if (big && up > .55) type(c, MONTHS[11 - i], X, Y - 45, { size: 32, font: 'inter', weight: 600, color: '#3a2520', align: 'center', sp: 1, a: lin(.55, 1, up) }); }
    form(c, [[-hw, -h], [hw, -h], [hw * .985, 0], [-hw * .985, 0]], card, sh(0, 20, 0, -h, '#5d3a28', .75), l && sh(-hw, 0, -hw + 330, 0, P.cardLit, .9 * l), sh(hw, 0, hw - 130, 0, '#6e4630', .7)); c.fillStyle = rgba('#fff0c8', .6); c.fillRect(-hw, -h, 2 * hw, 5);
    if (big && label) { form(c, (k) => k.roundRect(-190, -232, 380, 126, 8), P.cream, sh(200, 0, -60, 0, '#c9bba4', .7)); type(c, label, 0, -152, { size: 58, font: 'inter', weight: 600, color: '#2a2340', align: 'center', sp: 4 }); }
    if (lid < 1) { const u = lid, Y = mix(-h - 6, -h - d - 520, xo(u)), k = 1 + .02 * (1 - u); c.save(); c.translate(mix(0, 120, s2(u)), Y); c.rotate(mix(0, .32, s2(u))); form(c, [[-hw * k - 14, 0], [hw * k + 14, 0], [bk + 10, -d], [-bk - 10, -d]], '#c59463', sh(-hw, 0, hw * .5, 0, P.cardLit, .8)); form(c, [[-hw * k - 14, 0], [hw * k + 14, 0], [hw * k + 10, 92], [-hw * k - 10, 92]], '#9a6b45', sh(0, 96, 0, 0, '#5d3a28', .8), sh(-hw, 0, -hw + 300, 0, P.cardLit, .8)); c.restore(); }
  }); ctx.restore();
}

// ═════ CALENDAR LEAF = a new Tuesday ═════
const page = (c, w, h, day, top) => { const gold = day === 'TUESDAY', s = Math.min(w * .86 / (widthOf(c, day, { size: 1 }) || 1), h * .5); form(c, [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]], P.paper, sh(w / 2, h, -w * .1, h * .2, '#b9a88e', .8), sh(-w / 2, 0, w * .1, h * .3, '#fffaf0', .8)); c.fillStyle = '#2a3270'; c.fillRect(-w / 2, 0, w, h * .13); type(c, top, 0, h * .098, { size: h * .075, font: 'inter', weight: 600, color: P.cream, align: 'center', sp: h * .012 }); type(c, day, 0, h * .55 + s * .34, { size: s, color: gold ? '#c07f1c' : '#1b2350', align: 'center' }); };
export function leaf(ctx, x, y, w, { day = 'TUESDAY', next = null, tear = 0, t = 0, top = '', a = 1, block = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= a; const h = w * .92; scaled(ctx, x, y - h / 2, 1, (c) => {
    if (block) { for (let i = 4; i > 0; i--) form(c, [[-w / 2 + i * w * .006, i * h * .008], [w / 2 + i * w * .008, i * h * .008], [w / 2 + i * w * .008, h + i * h * .012], [-w / 2 + i * w * .006, h + i * h * .012]], i % 2 ? '#cfc0a4' : '#a99a86'); }
    if (tear > 0 || next) page(c, w, h, next || day, top);
    if (tear < 1) { const u = clamp(tear), k = c3o(u); if (u > 0) form(c, [[-w / 2, h * .12], [w / 2, h * .12], [w / 2, h], [-w / 2, h]], null, sh(0, h * .1, 0, h * mix(.5, 1.1, u), '#4a3c4e', .8 * (1 - u))); c.save(); c.translate(w * .42 * (u > 0 ? 1 : 0), 0); c.translate(w * .5 * k * u, h * 1.9 * u * u); c.rotate(-.95 * k * u - .06 * s2(u * 4)); c.translate(-w * .42 * (u > 0 ? 1 : 0), 0); c.transform(1, 0, -.22 * s2(u * 2), mix(1, .72, s2(u)), 0, 0); page(c, w, h, day, top); c.restore(); }
    form(c, (k) => k.roundRect(-w / 2 - w * .02, -h * .1, w * 1.04, h * .13, h * .03), '#1a2152', sh(-w / 2, 0, w * .2, 0, '#6d84d8', .8), sh(0, h * .05, 0, -h * .04, '#090d2c', .8)); for (const s of [-.3, .3]) form(c, circlePts(w * s, -h * .035, h * .026), P.g3, sh(w * s - h * .03, 0, w * s + h * .02, 0, P.g0, .9));
  }); ctx.restore();
}

// ═════ LOAF = the working week ═════
const crust = (x) => 400 * (1 - Math.abs(x / 560) ** 3.4) ** .52 * (1 + .035 * Math.sin(x * .031 + .6)), base = (x) => 70 * Math.abs(x / 560) ** 5;
export function loaf(ctx, x, y, w, { slices = () => ({}), t = 0, labels = 1, l = 1 } = {}) {
  const sw = 1112 / 5; scaled(ctx, x, y, w / 1112, (c) => { for (let i = 0; i < 5; i++) { const q = { dx: 0, dy: 0, rot: 0, tint: 0, a: 1, ...slices(i) }; if (q.a <= 0) continue; const x0 = -556 + i * sw, x1 = x0 + sw, xm = (x0 + x1) / 2, col = (p, z) => mixHex(p, z, q.tint), top = [], bot = [], N = 16; for (let k = 0; k <= N; k++) { const X = mix(x0, x1, k / N); top.push([X, -crust(X)]); bot.unshift([X, -base(X)]); }
    c.save(); c.globalAlpha *= q.a; c.translate(xm + q.dx, q.dy - 180); c.rotate(q.rot); c.translate(-xm, 180); if (q.tint > 0) halo(c, xm, -200, 360, P.c2, .6 * q.tint);
    if (i < 4) { const hh = crust(x1); form(c, (k) => k.ellipse(x1, -hh / 2 - base(x1) / 2, 46, hh / 2 - 1, 0, 0, 7), col('#8a4a1c', '#0c5f80')); form(c, (k) => k.ellipse(x1 + 3, -hh / 2 - base(x1) / 2, 36, hh / 2 - 15, 0, 0, 7), col('#f3dfb4', '#c8f6ff'), sh(x1, 0, x1, -hh * .7, col('#c9a26a', '#6fd8f4'), .7)); }      // the crumb of the cut face, seen as soon as the next slice has gone
    form(c, [...top, ...bot], col('#bd7330', '#1b93b8'), sh(xm, 30, xm, -230, col('#5f3012', '#07405c'), .85), l && sh(xm - 60, -430, xm - 20, -200, col('#f4bd6c', '#a8f0ff'), .95), i === 4 && sh(560, -100, 400, -140, col('#6b3514', '#07405c'), .8));
    form(c, (k) => { const a = -crust(xm - 36), b = -crust(xm + 58); blob(k, [[xm - 74, a + 92], [xm - 30, a + 26], [xm + 66, b + 12], [xm + 40, b + 54], [xm - 40, a + 104]]); }, col('#f1cf95', '#d4faff'), sh(xm + 60, 0, xm - 60, 0, col('#d79a50', '#6fd8f4'), .7));
    if (labels) { form(c, (k) => k.roundRect(xm - 66, -168, 132, 74, 8), P.cream, sh(xm + 70, 0, xm - 40, 0, '#cbbca2', .7)); type(c, DAYS[i], xm, -113, { size: 50, font: 'inter', weight: 600, color: '#2a2340', align: 'center', sp: 2 }); } c.restore(); } });
}

// ═════ TRAY = one dollar for software, six for services ═════
export const roll = (ctx, x, y, r, { a = 1, seed = 0 } = {}) => scaled(ctx, x, y, r / 100, (c) => { c.globalAlpha *= a; form(c, (k) => k.ellipse(16, 20, 104, 92, 0, 0, 7), '#0b0d24'); form(c, (k) => blob(k, [[0, -92], [66, -72], [98, -6], [72, 66], [4, 90], [-68, 70], [-98, 4], [-70, -68]]), '#c07a30', sh(90, 90, -20, -10, '#6b3514', .95), orb(-34, -36, 96, '#f3bd6c', .95)); form(c, (k) => { blob(k, [[-62, -20], [0, -12], [60, -26], [10, 4], [-54, 0]]); }, '#f2cf96', sh(0, 10, 0, -20, '#d79a50', .8)); form(c, (k) => { blob(k, [[-12, -64], [2, -10], [-6, 58], [-24, 20], [-26, -30]]); }, '#f2cf96', sh(6, 0, -20, 0, '#d79a50', .8)); const r2 = prng(9 + seed); c.fillStyle = rgba('#fff6e0', .8); for (let i = 0; i < 26; i++) { const q = r2() * 6.28, d = Math.sqrt(r2()) * 74; c.fillRect(Math.cos(q) * d, Math.sin(q) * d, 2.6, 2.6); } });
export const rollAt = (i, x, y, w) => (i === 0 ? [x - w * .33, y] : [x + w * (-.05 + .17 * ((i - 1) % 3)), y + w * (i < 4 ? -.105 : .105)]);
export function rolls(ctx, x, y, w, { pop = () => 1, t = 0 } = {}) {
  const h = w * .52; scaled(ctx, x, y, 1, (c) => { form(c, (k) => k.roundRect(-w / 2 + 14, -h / 2 + 20, w, h, w * .04), '#080a20'); form(c, (k) => k.roundRect(-w / 2, -h / 2, w, h, w * .04), '#39406e', sh(-w / 2, -h / 2, w * .1, h * .2, '#9aa6dc', .8)); form(c, (k) => k.roundRect(-w / 2 + w * .022, -h / 2 + w * .022, w * .956, h - w * .044, w * .028), '#1d2350', sh(-w / 2, -h / 2, w * .1, h * .3, '#0c1034', .9), sh(w / 2, h / 2, w * .05, -h * .1, '#4a5494', .7)); });
  for (let i = 0; i < 7; i++) { const u = clamp(pop(i)); if (u <= 0) continue; const [X, Y] = rollAt(i, x, y, w); roll(ctx, X, Y, w * .068 * (1 + .5 * (1 - u)), { a: Math.min(1, u * 3), seed: i }); }
}

// ═════ LOLLY = the head start ═════
// 1000 units tall when whole. The ice goes from the top down, so the stick (and the marks on it, top first) comes free; the words shrink with the ice.
const ICE = ['#f3a23c', '#ffeaa6', '#b0501a'], WOOD = ['#dcb478', '#fff0c8', '#8f6038'];
export function lolly(ctx, x, y, h, { melt = 0, t = 0, rot = 0, marks = [], drops = 1, floor = .5, side = 1 } = {}) {
  const m = clamp(melt), left = 1 - s2(lin(.88, 1, m)), top = mix(-1000, -372, m), low = -330, w = mix(232, 96, m ** 1.5) * left, tall = low - top, wob = (i, k) => k * Math.sin(i * 2.4 + 1.3 * m * 6 + .5 * t);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); scaled(ctx, 0, 0, h / 1000, (c) => {
    form(c, (k) => k.roundRect(-58, -884, 116, 884, 56), WOOD[0], sh(-70 * side, 0, 20 * side, 0, WOOD[2], .85), sh(66 * side, 0, 6 * side, 0, WOOD[1], .85), melt > 0 && sh(0, top - 30, 0, top + 200, '#c06a2a', .7));
    marks.forEach((q, i) => type(c, q, 0, -790 + i * 112, { size: 42, font: 'inter', weight: 600, color: '#4a2a18', align: 'center' }));
    if (left <= .02) return; const drip = [-.66, -.2, .3, .74].map((q, i) => [q * w, low + (26 + 58 * Math.min(1, .25 + m * 2) * (.5 + .5 * Math.sin(t * (.9 + .13 * i) + i * 2))) * left]);
    if (drops) drip.forEach(([X, Y], i) => { const T = 1.25 + .22 * i, v = ((t + i * .41) % T) - .25, Z = Y + 1500 * v * v; if (v > 0 && Z < floor * 1000) form(c, (k) => blob(k, [[X, Z - 24], [X + 13, Z + 4], [X, Z + 17], [X - 13, Z + 4]]), ICE[0], orb(X + 4 * side, Z, 12, ICE[1], .9)); });
    const body = (k) => blob(k, [[-w, low - .24 * tall], [-w + wob(1, 12 * m), low - .62 * tall], [-w * mix(.86, .7, m), top + .1 * tall], [-w * .4, top + wob(2, 14 * m)], [w * .1, top + .02 * tall + wob(3, 18 * m)], [w * .6, top + .03 * tall + wob(4, 14 * m)], [w * mix(.95, .8, m), top + .16 * tall], [w + wob(5, 12 * m), low - .56 * tall], [w, low - .2 * tall], [w * .93, low - 8],
      ...[...drip].reverse().flatMap(([X, Y]) => [[X + 24 * left, low - 2], [X, Y], [X - 24 * left, low - 2]]), [-w * .95, low - 10]]);
    form(c, body, ICE[0], sh(-w * 1.1 * side, 0, w * .2 * side, 0, ICE[2], .95), sh(0, low + 90, 0, low - .4 * tall, ICE[2], .6), orb(w * .45 * side, top + .3 * tall, w * 1.15, ICE[1], .9), sh(w * 1.08 * side, 0, w * .62 * side, 0, '#fffbe0', .8));
    c.save(); c.beginPath(); body(c); c.clip(); for (const g of [-.36, .36]) form(c, (k) => k.roundRect(g * w - .055 * w, top + .13 * tall, .11 * w, tall * .8, .05 * w), '#d07a26', sh(g * w + .06 * w * side, 0, g * w - .06 * w * side, 0, ICE[1], .8));
    c.translate(0, low); c.scale(w / 232, tall / 670); for (const [q, Y] of [['HEAD', -366], ['START', -236]]) { type(c, q, 2, Y + 4, { size: 122, font: 'inter', weight: 600, color: '#ffe7a4', align: 'center', sp: -1 }); type(c, q, 0, Y, { size: 122, font: 'inter', weight: 600, color: '#6e2c10', align: 'center', sp: -1 }); } c.restore();
  }); ctx.restore();
}
// the melted ice: a flat amber pool seen from the side of the ground; dry 0…1 shrinks it
export function puddle(ctx, x, y, w, { flat = .26, dry = 0, t = 0, sky = '#fff3c8' } = {}) {
  const k = 1 - .82 * clamp(dry); if (k <= .02 || w <= 0) return; const r = [.98, 1, .93, .99, 1.05, .95, .9, 1.01, 1.04, .97, 1.03, .92, 1.06, 1, .92, 1.01];
  scaled(ctx, x, y, w / 1000, (c) => { const pool = (q) => (p) => blob(p, r.map((v, i) => { const a = i / 8 * Math.PI, R = 500 * k * q * (v + .012 * Math.sin(t * 1.4 + i)); return [R * Math.cos(a), R * flat * Math.sin(a)]; })); form(c, pool(1.02), '#7a3412'); c.translate(0, -6); form(c, pool(1), ICE[0], sh(0, 500 * flat * k, 0, -120 * k, ICE[2], .9), sh(-500 * k, 0, 100, 0, ICE[2], .5), orb(120 * k, -60 * flat, 360 * k, sky, .95)); });
}

// ═════ CLOCK = two speeds ═════
export function twoClock(ctx, x, y, r, { fast = 0, slow = .12, t = 0, trail = .22, face = '#f0e6cf' } = {}) {
  scaled(ctx, x, y, r / 500, (c) => { const T2 = 2 * Math.PI, hand = (a, len, w, col, lit, dk) => { c.save(); c.rotate(a * T2); form(c, (k) => { k.moveTo(-w, 40); k.lineTo(-w * .5, -len + w); k.quadraticCurveTo(0, -len - w, w * .5, -len + w); k.lineTo(w, 40); k.arc(0, 40 + w * .2, w * 1.02, 0, Math.PI); k.closePath(); }, col, sh(-w, 0, w * .7, 0, lit, .9), dk && sh(0, 70, 0, -120, dk, .7)); c.restore(); };
    form(c, circlePts(22, 30, 520), '#070a22'); form(c, circlePts(0, 0, 520), '#8f6126', sh(-480, -380, 260, 260, P.g1, .95), sh(480, 420, 60, 40, '#4a3019', .8)); form(c, circlePts(0, 0, 462), face, sh(400, 380, -160, -120, '#bba888', .85), orbIn(0, 0, 470, '#8f7a5e', .5));
    for (let i = 0; i < 60; i++) { c.save(); c.rotate(i / 60 * T2); c.fillStyle = i % 5 ? rgba('#2a3270', .5) : '#1b2350'; i % 5 ? c.fillRect(-2, -436, 4, 18) : c.fillRect(-8, -440, 16, 62); c.restore(); }
    c.save(); c.globalAlpha *= .3; hand(slow + .004, 292, 34, '#5a4a60', '#5a4a60'); c.restore(); hand(slow, 290, 32, '#d98a2c', '#ffd99a', '#7a4012');
    if (trail > 0) { c.save(); c.beginPath(); c.arc(0, 0, 470, 0, 7); c.clip(); const N = 28; for (let i = 0; i < N; i++) { const a1 = (fast - trail * i / N) * T2 - Math.PI / 2, a0 = a1 - trail / N * T2 * 1.08; c.globalAlpha = .34 * (1 - i / N) ** 1.6; c.fillStyle = P.c2; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 420, a0, a1); c.fill(); } c.restore(); }
    hand(fast, 420, 15, P.c2, P.c0); form(c, circlePts(0, 0, 40), '#1b2350', sh(-40, -40, 20, 20, '#8fa0e8', .8)); });
}

// ═════ THE STORY = the wrong tale, one page, always the same ═════
// lines are fixed, so every strike lands on the same spot in every station. w = width of the page, origin = middle of the page, height = 1.18 w
export const STORY = ['A couple of years ago,', 'in San Francisco, there was', 'one moment. A few young', 'programmers were standing', 'in the right place, and', 'they took all of it.', 'The end.'];
const SZ = .082, LH = .118, Y0 = -.355, LAST = .115;
export function storyWords(ctx, x, y, w) { return memo(`story${x}|${y}|${w}`, () => { const o = [], size = w * SZ; STORY.forEach((s, i) => { const big = i === 6, z = big ? size * 1.5 : size, f = big ? 'serif' : 'serif', sp = widthOf(ctx, ' ', { size: z, font: f }) || z * .22, ws = s.split(' '), tw = ws.map((q) => widthOf(ctx, q, { size: z, font: f })), all = tw.reduce((p, q) => p + q, 0) + sp * (ws.length - 1); let X = big ? x - all / 2 : x - w * .405; const yy = y + w * (Y0 + i * LH + (big ? LAST : 0)); ws.forEach((q, k) => { o.push({ w: q, x: X, y: yy, wd: tw[k], size: z, line: i, font: f }); X += tw[k] + sp; }); }); return o; }); }
// boxes of a phrase, one per line it runs over: [{x, y (baseline), w, size}]
export function storyBox(ctx, x, y, w, phrase) { const all = storyWords(ctx, x, y, w), q = phrase.split(' '), k = all.findIndex((_, i) => q.every((s, j) => all[i + j] && all[i + j].w.replace(/[.,]/g, '') === s.replace(/[.,]/g, ''))); if (k < 0) throw new Error('not in the story: ' + phrase); const out = []; for (const b of all.slice(k, k + q.length)) { const L = out[out.length - 1]; if (L && L.line === b.line) L.w = b.x + b.wd - L.x; else out.push({ x: b.x, y: b.y, w: b.wd, size: b.size, line: b.line }); } return out; }
// gold ink stroke through boxes, u 0…1 runs over all of them
export function strike(ctx, boxes, u, { col = P.g3, lit = P.g0, th = .17 } = {}) {
  const L = boxes.reduce((s, b) => s + b.w, 0); let p = clamp(u) * L; for (const b of boxes) { const k = clamp(p / b.w); p -= b.w; if (k <= 0) break; const h = b.size * th, x0 = b.x - b.size * .12, x1 = x0 + (b.w + b.size * .24) * k, y = b.y - b.size * .24, pt = []; for (let i = 0; i <= 12; i++) pt.push([mix(x0, x1, i / 12), y + Math.sin(i * 1.3 + b.x) * h * .16 - (i / 12 - .5) * h * .5]);
    if (x1 - x0 < h * .3) continue; const R = pt.map((_, i) => h * .5 * (.8 + .2 * Math.sin(i * 2.1 + b.y)) * (i === 0 ? .7 : 1)); form(ctx, limb(pt, R, 24), col, sh(0, y - h * .5, 0, y + h * .3, lit, .9), sh(0, y + h * .7, 0, y, P.g4, .7)); halo(ctx, x1, y, b.size * 1.1, P.g1, .5 * (k < 1 ? 1 : 0)); }
}
export function storyPage(ctx, x, y, w, { struck = {}, t = 0, tint = null, edge = 1, a = 1, text = 1 } = {}) {
  const h = w * 1.18; ctx.save(); ctx.globalAlpha *= a; if (edge) for (let i = 5; i > 0; i--) form(ctx, [[x - w / 2 + i * 3, y - h / 2 + i * 4], [x + w / 2 + i * 4, y - h / 2 + i * 4], [x + w / 2 + i * 4, y + h / 2 + i * 5], [x - w / 2 + i * 3, y + h / 2 + i * 5]], i % 2 ? '#c4b393' : '#8f7f72');
  form(ctx, [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], P.paper, sh(x - w / 2, y, x - w * .3, y, '#a8957c', .7), sh(x + w / 2, y + h / 2, x + w * .1, y - h * .1, '#cdbc9d', .7));
  ctx.save(); ctx.strokeStyle = rgba(P.g4, .55); ctx.lineWidth = Math.max(1, w * .0035); ctx.strokeRect(x - w * .455, y - h * .463, w * .91, h * .926); ctx.lineWidth = Math.max(.7, w * .0014); ctx.strokeRect(x - w * .443, y - h * .453, w * .886, h * .906); ctx.restore();
  if (text) { const orn = (Y) => { form(ctx, [[x, Y - w * .012], [x + w * .012, Y], [x, Y + w * .012], [x - w * .012, Y]], P.g4); ctx.fillStyle = rgba(P.g4, .7); ctx.fillRect(x - w * .13, Y - 1, w * .1, 2); ctx.fillRect(x + w * .03, Y - 1, w * .1, 2); }; orn(y - h * .405); for (const b of storyWords(ctx, x, y, w)) type(ctx, b.w, b.x, b.y, { size: b.size, color: tint ? tint(b) : '#251d3c' }); }
  for (const [p, u] of Object.entries(Array.isArray(struck) ? Object.fromEntries(struck.map((s) => [s, 1])) : struck)) if (u > 0) strike(ctx, storyBox(ctx, x, y, w, p), u);
  ctx.restore();
}

// ═════ LAMP LIGHT ═════
const pool = () => pixels('pool', 768, 768, (X, Y, n) => { const q = clamp((Math.hypot(X - 383.5, Y - 383.5) / 384 - .42) / .56), v = q * q * (3 - 2 * q); return [255, 255, 255, clamp(v + n * 1.5 * v * (1 - v) * 1.6)]; });
const poolIn = (col) => art('pool' + col, 768, 768, (c) => { c.fillStyle = col; c.fillRect(0, 0, 768, 768); c.globalCompositeOperation = 'destination-in'; c.drawImage(pool(), 0, 0); });
export function spot(ctx, x, y, r, { a = .9, col = '#080b26', flat = 1, warm = .35 } = {}) {
  const R = r * flat; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); ctx.rect(-80, -80, W + 160, H + 160); ctx.rect(x + r - .5, y - R + .5, -2 * r + 1, 2 * R - 1); ctx.fill('evenodd'); ctx.beginPath(); ctx.rect(-80, -80, W + 160, H + 160); ctx.clip(); ctx.drawImage(poolIn(col), x - r, y - R, 2 * r, 2 * R); ctx.restore(); if (warm) halo(ctx, x, y, r * .8, P.amber, warm * .5, { flat, grain: .2 });
}

// ═════ PHONE AND HANDS (close-ups) ═════
// phone: 100 wide, 208 high at s = 1, origin = its middle. screen(c): draws in −46…46 × −98…98, clipped
export function phone(ctx, x, y, s, { screen = null, rot = 0, glow = .6, light = P.c1, flip = 0 } = {}) {
  scaled(ctx, x, y, s, (c) => { if (glow) halo(c, 0, 0, 190, light, .45 * glow); form(c, (k) => k.roundRect(-46, -100, 100, 208, 15), '#05071c'); form(c, (k) => k.roundRect(-50, -104, 100, 208, 15), '#20285c', sh(-52, 0, -36, 0, '#9fb2f2', .9), sh(52, 60, 30, 40, '#0a0e2e', .8)); c.save(); c.beginPath(); c.roundRect(-46, -99, 92, 198, 11); c.clip(); c.fillStyle = '#0b1036'; c.fillRect(-50, -104, 100, 208); if (screen) screen(c); c.restore(); if (!flip) form(c, (k) => k.roundRect(-13, -95, 26, 6, 3), '#05071c'); }, rot);
}
const SKIN = LOOK.coat.skin, CUFF = LOOK.coat.coat, seg = (c, pts, rad, K, l, dk = 1) => { const o = limb(pts, rad, 16), x0 = Math.min(...o.map((p) => p[0])), x1 = Math.max(...o.map((p) => p[0])); form(c, o, K[0], dk && sh(x1 + 4, 0, mix(x1, x0, .55), 0, K[2], .8 * dk), l && sh(x0 - 3, 0, mix(x0, x1, .42), 0, K[1], .9 * l)); };
// the sleeve goes on for `long` behind (x0, y0): a forearm leaves the picture, it never ends inside it
const sleeve = (c, x0, y0, x1, y1, w0, w1, K, l, long = 0) => { const a = Math.atan2(y1 - y0, x1 - x0), n = [-Math.sin(a), Math.cos(a)], X = x0 - long * Math.cos(a), Y = y0 - long * Math.sin(a), w = w0 + (w0 - w1) * Math.min(3, long / Math.hypot(x1 - x0, y1 - y0)); form(c, [[X + n[0] * w, Y + n[1] * w], [X - n[0] * w, Y - n[1] * w], [x0 - n[0] * w0, y0 - n[1] * w0], [x1 - n[0] * w1, y1 - n[1] * w1], [x1 + n[0] * w1, y1 + n[1] * w1], [x0 + n[0] * w0, y0 + n[1] * w0]], K[0], sh(x0 + n[0] * w0, y0 + n[1] * w0, x0 - n[0] * w0 * .2, y0 - n[1] * w0 * .2, l > 0 ? K[1] : K[2], .85), sh(x0 - n[0] * w0, y0 - n[1] * w0, x0 + n[0] * w0 * .1, y0 + n[1] * w0 * .1, K[2], .8)); };
// palm: an open hand, palm to us, fingers up. origin = middle of the palm, about 500 high at s = 1. curl 0…1 per finger [thumb, index, middle, ring, little] bends them in; tips(i) = where a finger ends
const FIN = [[-92, 30, -1.02, 158, 36], [-66, -92, -.19, 196, 31], [-20, -108, -.045, 222, 32], [28, -100, .10, 204, 30], [70, -76, .27, 158, 26]];
const finger = (i, curl, spread) => { const [bx, by, a0, L, r] = FIN[i], a = a0 * spread, k = curl, A = [bx, by], p = (q, d) => [q[0] + Math.sin(a) * d, q[1] - Math.cos(a) * d], B = p(A, L * .46 * (1 - .25 * k)), C = p(B, L * .30 * Math.max(.12, 1 - 1.1 * k)), D = p(C, L * .24 * Math.max(.14, 1 - 1.4 * k)); return { pts: [A, B, C, D], r }; };
export const tips = (i, { curl = [0, 0, 0, 0, 0], spread = 1 } = {}) => finger(i, curl[i], spread).pts[3];
export function palm(ctx, x, y, s, { curl = [0, 0, 0, 0, 0], spread = 1, rot = 0, flip = false, skin = SKIN, cuff = CUFF, l = 1, arm = 1, long = 1500 } = {}) {
  scaled(ctx, x, y, s, (c) => {
    seg(c, [[0, 270], [0, 170], [0, 60]], [70, 66, 78], skin, l * .6); if (arm) sleeve(c, 0, 420, 0, 200, 118, 104, cuff, l, long);
    for (const i of [4, 3, 2, 1]) { const f = finger(i, curl[i], spread); seg(c, f.pts, [f.r + 3, f.r + 1, f.r - 2, f.r - 6], skin, l * .8); }
    form(c, (k) => blob(k, [[-96, -70], [-40, -118], [30, -116], [92, -78], [100, 10], [78, 116], [30, 160], [-40, 158], [-88, 100], [-108, 10]]), skin[0], orb(6, 20, 110, skin[2], .55), sh(108, 0, 30, 0, skin[2], .6), l && sh(-112, 0, -50, 0, skin[1], .9 * l), sh(0, -124, 0, -70, skin[1], .35));
    const f = finger(0, curl[0], spread); seg(c, [[-34, 74], ...f.pts], [40, 44, f.r + 2, f.r - 2, f.r - 8], skin, l, .45); c.save(); c.strokeStyle = rgba(skin[2], .75); c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-62, -54); c.quadraticCurveTo(-34, 8, -56, 84); c.moveTo(-58, -34); c.quadraticCurveTo(10, -14, 82, -52); c.moveTo(-50, -8); c.quadraticCurveTo(16, 24, 74, 40); c.stroke(); c.restore();
  }, rot, flip);
}
// grip: a hand holding something flat (phone, page, box edge) from below right: hold(c) draws the thing between the thumb (in front) and the fingers (behind), origin = where the thumb rests
export function grip(ctx, x, y, s, { hold = null, rot = 0, flip = false, skin = SKIN, cuff = CUFF, l = 1, arm = 1, long = 1500, thumb = 0 } = {}) {
  scaled(ctx, x, y, s, (c) => {
    seg(c, [[186, 360], [118, 240], [70, 150]], [68, 64, 74], skin, 0, .7); if (arm) sleeve(c, 250, 470, 128, 272, 112, 92, cuff, l, long);
    for (const [i, yy] of [[3, 96], [2, 34], [1, -30], [0, -92]]) seg(c, [[96, yy + 30], [30, yy + 4], [-92 + i * 7, yy - 6], [-128 + i * 10, yy - 4]], [32, 32, 29, 25], skin, l);
    form(c, (k) => blob(k, [[60, -120], [116, -70], [138, 20], [142, 116], [166, 194], [112, 232], [54, 250], [14, 176], [6, 80], [26, -50]]), skin[0], sh(178, 60, 66, 100, skin[2], .75)); if (hold) hold(c);
    seg(c, [[92, 168], [70, 92], [36 - 6 * thumb, 20 - 22 * thumb], [6 - 10 * thumb, -32 - 30 * thumb]], [48, 45, 35, 27], skin, l, .32); form(c, (k) => k.ellipse(6 - 10 * thumb, -36 - 30 * thumb, 13, 18, -.5, 0, 7), mixHex(skin[1], '#ffffff', .25), sh(14, -20, -4, -44, skin[0], .6));
  }, rot, flip);
}
// pinch: thumb and index finger hold a small thing by its edge, the hand comes from the right. hold(c) = the thing, origin = the pinched spot
export function pinch(ctx, x, y, s, { hold = null, rot = 0, flip = false, skin = SKIN, cuff = CUFF, l = 1, arm = 1, long = 1500, open = 0 } = {}) {
  scaled(ctx, x, y, s, (c) => {
    for (const [i, dy] of [[2, 86], [1, 58], [0, 28]]) seg(c, [[210, 10 + dy * .7], [120, 26 + dy], [70 + i * 16, 62 + dy], [104 + i * 14, 88 + dy]], [32, 30, 27, 23], skin, l * .5);
    seg(c, [[232, 60], [150, 78], [66, 52 + 26 * open], [4, 14 + 26 * open]], [48, 40, 31, 23], skin, 0); if (hold) hold(c);
    form(c, (k) => blob(k, [[150, -62], [236, -74], [310, -40], [326, 40], [290, 108], [210, 112], [150, 60]]), skin[0], sh(0, 120, 0, 10, skin[2], .8), l && sh(0, -80, 0, -30, skin[1], .9 * l)); if (arm) sleeve(c, 470, 110, 300, 50, 104, 86, cuff, l, long); seg(c, [[206, -28], [120, -76], [42, -46 - 20 * open], [0, -14 - 26 * open]], [38, 35, 29, 22], skin, l, .32);
  }, rot, flip);
}
