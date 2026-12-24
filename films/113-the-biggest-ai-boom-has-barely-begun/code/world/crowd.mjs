// world/crowd.mjs · film 113 · the whole world as one disc of people on a steep stand, seen from behind. Every person holds a light: from afar the lights are the picture (a disc, five slices,
// letters), from near they are people. Projected coordinates (px, py): what the far camera sees, disc radius = 1, y up. py > LINE is the fifth that stands above the water.
import { createRequire } from 'node:module';
import { V, M, clamp, lerp, smooth, ease, wander, hash, lin, mixc, TAU, MAIN } from '../../../../engine/index.mjs';
import * as T from './type.mjs';
const require = createRequire(import.meta.url), { createCanvas } = require('@napi-rs/canvas');
export const R = 62.7, FAR = 248, DX = .66, DY = .70, SLOPE = .5, LINE = .492, CUTS = [LINE, .158, -.158, -LINE];
export const rise = (py) => py * R / (1 - py * R * SLOPE / FAR);                            // projected height -> height on the stand
export const across = (px, y) => px * R * (FAR + y * SLOPE) / FAR;
export const place = (px, py, up = 0) => { const y = rise(py); return [across(px, y), y + up, y * SLOPE]; };

// ---------- the people: where they stand, which slice and which letter they belong to ----------
function build() {
  const L = [], rows = Math.ceil(1.2 * R / DY); let n = 0;
  for (let r = -rows; r <= rows; r++) { const y = r * DY, k = FAR / (FAR + y * SLOPE) / R, py = y * k; if (Math.abs(py) >= 1) continue; const half = Math.sqrt(1 - py * py) / k, c1 = Math.ceil(half / DX);
    for (let c = -c1; c <= c1; c++) { const h1 = hash(n * 1.31 + 7), h2 = hash(n * 2.17 + 3), x = (c + (r & 1 ? .5 : 0)) * DX + (h1 - .5) * .17, px = x * k; n++; if (px * px + py * py > .998) continue; L.push([x, y + (h2 - .5) * .10, y * SLOPE + (hash(n * 3.3) - .5) * .10, px, py, py > CUTS[0] ? 0 : py > CUTS[1] ? 1 : py > CUTS[2] ? 2 : py > CUTS[3] ? 3 : 4, hash(n * 4.7 + 1), hash(n * 5.9 + 2)]); } }
  return L;
}
const L = build(); export const COUNT = L.length;
const col = (k) => Float32Array.from(L, (q) => q[k]), X = col(0), Y = col(1), Z = col(2), PX = col(3), PY = col(4), BAND = Uint8Array.from(L, (q) => q[5]), H1 = col(6), H2 = col(7);
// letters that the people form: for every person 0 outside, 1.. = number of the letter group (so groups can light up on their own word)
function letters(groups, h, cx, base) {
  const S = 700, c = createCanvas(2 * S, 2 * S), x = c.getContext('2d'), out = new Uint8Array(COUNT), gap = .19 * h, W = groups.map((s) => T.width(s) * h), all = W.reduce((a, b) => a + b, 0) + gap * (groups.length - 1); let x0 = cx - all / 2; const box = [];
  groups.forEach((s, i) => { x.clearRect(0, 0, 2 * S, 2 * S); x.fillStyle = '#fff'; x.font = `${h * S / .8594}px Anton`; x.letterSpacing = `${.012 * h * S / .8594}px`; x.fillText(s, (x0 + 1) * S, (1 - base) * S); const d = x.getImageData(0, 0, 2 * S, 2 * S).data; for (let k = 0; k < COUNT; k++) { const a = Math.round((PX[k] + 1) * S), b = Math.round((1 - PY[k]) * S); if (a > 0 && b > 0 && a < 2 * S && b < 2 * S && d[4 * (b * 2 * S + a) + 3] > 110) out[k] = i + 1; } box.push([x0, x0 + W[i]]); x0 += W[i] + gap; });
  return { of: out, box };
}
export const FOUR = letters(['4', 'IN', '5'], .76, 0, -.44), ONE = letters(['1', 'IN', '5'], .335, 0, .555);

// ---------- one light per person ----------
const PALE = lin('#c9dcff'), DIM = lin('#3560cc'), CREAM = lin('#fff2c4'), GOLD = lin('#ffc845'), WARM = lin('#ffdf92');
const buf = [new Float32Array(COUNT * 12), new Float32Array(COUNT * 12)]; let flip = 0;
// st: { shift(band) -> metres up the stand, light(k) -> [brightness 0..1.4, warmth 0 pale | 1 cream | 2 gold | 3 warm], streak: camera movement in one sub-sample [x,y,z] }
const LAMP = [.187, .285, .068];                                                           // where the light is held, seen from the head
export function lights(g, t, st) {
  const a = buf[flip ^= 1], cam = g.cam, C = cam.pos, f = cam.f; let o = 0; const str = st.streak || null, sl = str ? V.len(str) : 0;
  for (let k = 0; k < COUNT; k++) {
    const [b, w] = st.light(k), sh = st.shift(BAND[k]), z = Z[k] + sh * SLOPE + LAMP[2], d = z - C[2], px = d > .3 ? f / d : 0, s = DX * px, near = clamp((s - 14) / 20);        // near: 0 a point in the print .. 1 a lamp in a hand
    const x = X[k] + LAMP[0] * near, y = Y[k] + sh + LAMP[1] * near, on = clamp((b - .12) / .5), tw = 1 + .16 * Math.sin(t * (1.3 + 2 * H1[k]) + H2[k] * 40);
    const c = w < 1 ? mix3(PALE, CREAM, w) : w < 2 ? mix3(CREAM, GOLD, w - 1) : mix3(GOLD, WARM, w - 2), e = b * tw; const r = lerp(.215, .052, Math.sqrt(near)), al = 1 - smooth(.35, .75, near);
    a[o] = x; a[o + 1] = y; a[o + 2] = z; a[o + 3] = r * (.75 + .35 * on); a[o + 4] = lerp(DIM[0] * .8, c[0] * e, on); a[o + 5] = lerp(DIM[1] * .8, c[1] * e, on); a[o + 6] = lerp(DIM[2] * .8, c[2] * e, on); a[o + 7] = al * lerp(.62, 1, on); a[o + 8] = 0; a[o + 9] = lerp(1.15, 1.95, on) * (st.dot ?? 1); a[o + 10] = 0; a[o + 11] = 0; o += 12;
  }
  g.dotField(a, COUNT, { flags: MAIN }); return sl;
}
const mix3 = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];

// ---------- the people near by: a back, a neck, a head of hair. Large quiet forms, one crease for each sleeve ----------
const ring = (y, hw, hd, z = 0, n = 2.4, x = 0) => ({ o: [x, y, z], x: [hw, 0, 0], z: [0, 0, hd], n });
const crease = (k) => (a) => 1 - k * (Math.exp(-(((a - 5.36) / .085) ** 2)) + Math.exp(-(((a - 4.06) / .085) ** 2)));
const BACK = [[-.128, .050, .050, 2], [-.160, .056, .054, 2], [-.188, .078, .062, 2.1], [-.212, .122, .072, 2.2], [-.238, .176, .083, 2.3], [-.270, .220, .094, 2.4], [-.320, .249, .105, 2.5], [-.42, .262, .113, 2.6], [-.58, .264, .117, 2.7], [-.78, .252, .118, 2.7], [-1.80, .270, .126, 2.7]].map(([y, ...q]) => [y + .026, ...q]);
// up: the right sleeve is raised, so the back is narrower on that side
const coat = (G, { seg = 36, up = 0 } = {}) => G.loft(BACK.map(([y, w, d, n], i) => { const q = up * smooth(-.27, -.44, y); return { ...ring(y, w - .030 * q, d, 0, n, -.030 * q), f: seg > 20 ? crease(.10 * smooth(-.34, -.46, y)) : undefined }; }), { seg, cap0: false, cap1: false });
const blob = (G, m, [rx, ry, rz], amp, f1, f2, seg = 26, rows = 16) => { const g = []; for (let r = 0; r <= rows; r++) { const a = -Math.PI / 2 + (.02 + .96 * r / rows) * Math.PI, y = Math.sin(a), k = Math.cos(a), q = []; for (let i = 0; i <= seg; i++) { const b = i / seg * TAU, n = 1 + amp * (Math.sin(b * f1 + y * 5) * Math.sin(y * f2 + b * 2) + .6 * Math.sin(b * (f1 + 5) - y * 9)); q.push(M.p(m, [Math.cos(b) * k * rx * n, y * ry * n, Math.sin(b) * k * rz * n])); } g.push(q); } G.grid(g, { closed: true, flip: true }); };
const neck = (G) => { G.ell(M.at(0, 0, .004), [.074, .100, .088], { seg: 14, rows: 9 }); G.tube([[0, -.05, -.004], [0, -.175, -.002]], [.048, .053], { seg: 12, round: false }); for (const q of [-1, 1]) G.ell(M.mul(M.at(q * .084, -.004, .006), M.rz(q * .12)), [.010, .027, .018], { seg: 8, rows: 6 }); };
const cap = (G, k = 1, y = .020) => G.ell(M.mul(M.at(0, y, -.010), M.rx(-.12)), [.089 * k, .110 * k, .104 * k], { seg: 16, rows: 10 });
const drape = (G, L_) => G.loft(L_.map(([y, w, d, z, n]) => ring(y, w, d, z - .030 * smooth(-.05, -.16, y), n || 2.4)), { seg: 20, cap0: false, dome1: .02 });
const HAIR = [                                                                             // [turns with the head, lies on the back]
  [(G) => cap(G)],
  [(G) => cap(G, 1.07, .022), (G) => drape(G, [[.03, .092, .082, -.020], [-.08, .108, .074, -.038], [-.18, .122, .060, -.068], [-.27, .130, .046, -.092], [-.35, .118, .034, -.106], [-.41, .086, .022, -.112]])],
  [(G) => { cap(G, 1.0); G.ell(M.at(0, .122, -.052), [.046, .042, .046], { seg: 14, rows: 8 }); }],
  [(G) => { cap(G, 1.0, .012); G.loft([ring(.010, .101, .110, -.008, 2), ring(.050, .104, .113, -.008, 2), ring(.095, .094, .102, -.010, 2), ring(.132, .066, .072, -.012, 2), ring(.150, .030, .034, -.012, 2)], { seg: 20, cap0: false }); G.ell(M.at(0, .168, -.012), [.026, .024, .026], { seg: 10, rows: 7 }); }],
  [(G) => { cap(G, .97, .006); G.loft([ring(.046, .190, .186, 0, 2), ring(.056, .196, .192, 0, 2), ring(.064, .104, .112, 0, 2), ring(.142, .094, .102, 0, 2.1), ring(.164, .072, .080, 0, 2.1)], { seg: 26 }); }],
  [(G) => blob(G, M.at(0, .050, -.016), [.150, .146, .146], .022, 7, 11)],
  [(G) => cap(G, 1.10, .020), (G) => drape(G, [[.02, .096, .096, -.010], [-.09, .098, .092, -.012], [-.16, .122, .090, -.014], [-.21, .176, .098, -.010], [-.27, .226, .108, -.006], [-.34, .236, .112, -.006]])],
  [(G) => { cap(G, 1.0); G.ell(M.at(0, .048, -.112), [.024, .024, .020], { seg: 10, rows: 7 }); }, (G) => G.tube([[0, .040, -.118], [.006, -.03, -.150], [.004, -.16, -.146], [-.004, -.28, -.138], [0, -.36, -.128]], [.022, .034, .036, .028, .010], { seg: 12, sub: 4 })],
  [(G) => cap(G, 1.06, .018), (G) => drape(G, [[.03, .094, .084, -.018], [-.06, .110, .080, -.024], [-.13, .116, .072, -.030], [-.175, .100, .056, -.034]])],
];
const ramp = (dark, mid, lit, hot, o) => ({ dark, mid, lit, hot, amb0: .0, amb1: .7, side: .06, key: 1, wrap: .05, rim: 1.4, rimP: 2.4, stip: .55, stipA: .55, haze: 1, noShadow: 1, ...o });
const LIT = { amb0: .02, amb1: .92, key: 1.7, wrap: .16, rim: 2.1, rimP: 2.0, stipA: .5 }, OFF = { amb1: .55, key: .60, rim: 1.0 };
const TON = [['#5a78d8', '#1a2a72'], ['#3f60c4', '#121e5c'], ['#7f95e2', '#2a3a86'], ['#2f4fb0', '#0d1748'], ['#4a55b4', '#151a52']], TOFF = [['#22409a', '#060b2c'], ['#1a3384', '#050926'], ['#2c4cae', '#080f36'], ['#152a70', '#04081f'], ['#1e2c78', '#050824']];
// who is lit how: 0 no light, 1 pale (not counted yet), 2 warm
const COAT = [TOFF.map(([m, d]) => ramp(d, m, '#5f86ea', '#cfe0ff', OFF)), TON.map(([m, d]) => ramp(d, m, '#a9c6ff', '#f4f9ff', { ...LIT, key: 1.45 })), TON.map(([m, d]) => ramp(d, m, '#ffcf74', '#fff6d2', LIT))];
const HAIRM = [ramp('#03061a', '#0e1a50', '#5f86ea', '#cfe0ff', { ...OFF, amb1: .5 }), ramp('#070b26', '#1e2c70', '#a9c6ff', '#f4f9ff', { ...LIT, amb1: .7 }), ramp('#0a0c26', '#26306e', '#ffcf74', '#fff6d2', { ...LIT, amb1: .7 })];
const SKIN = [ramp('#070a26', '#22357c', '#6f92ee', '#dfe9ff', OFF), ramp('#1c1c44', '#6b6b98', '#c9dcff', '#f4f9ff', { ...LIT, key: 1.4 }), ramp('#2a1a34', '#8a5c58', '#ffd78c', '#fff3cc', { ...LIT, key: 1.5 })];
// everybody whose place in the picture is wider than `from` pixels, as a body. camQ: the camera at the time of the frame (the same choice for both ends of the shutter)
export function bodies(g, t, camQ, st, { from = 22, full = 74 } = {}) {
  const glow = [], core = [], arms = [], C = camQ.pos, f = camQ.f; let n = 0;
  for (let k = 0; k < COUNT; k++) {
    const sh = st.shift(BAND[k]), d = Z[k] + sh * SLOPE - C[2]; if (d < .5) continue; const p = f / d, s = DX * p; if (s < from) continue;
    const sx = (X[k] - C[0]) * p, sy = (Y[k] + sh - C[1]) * p; if (Math.abs(sx) > 960 + s * 1.2 || sy > camQ.cy + s * 1.2 || sy < camQ.cy - 1080 - s * 1.2) continue;
    if (++n > 2600) break; const [b, w] = st.light(k), on = b > .45 ? (w < .6 ? 1 : 2) : 0, grow = smooth(from, from * 1.7, s), i = k * 7 + 3, h = hash(i), tone = (h * 5) | 0, wide = .92 + .15 * hash(i + 1), sway = wander(t * .55 + 9 * H1[k], k % 17);
    const tall = .07 * (hash(i + 6) - .35), breath = .006 * Math.sin(t * 1.7 + H2[k] * 30), base = M.mul(M.at(X[k] + .012 * sway, Y[k] + sh + breath + tall, Z[k] + sh * SLOPE), M.ry((H1[k] - .5) * .55 + .05 * sway), M.scale(grow * (.95 + .10 * H2[k]))), body = M.mul(base, M.scale(wide, 1, 1));
    const cm = COAT[on][tone], v = (hash(i + 2) * HAIR.length) | 0, [hh, hb] = HAIR[v], up = M.mul(base, M.at(.195, -.285, .01), M.rz(-(.06 * Math.sin(t * 1.25 + H1[k] * 20) + .05 * sway)));
    if (s < full) g.draw(g.mesh(`cr.low${v}`, (G) => { coat(G, { seg: 12 }); neck(G); hh(G); hb?.(G); }), body, cm, MAIN);
    else {
      g.draw(g.mesh(`cr.coat${on ? 1 : 0}`, (G) => coat(G, { up: on ? 1 : 0 })), body, cm, MAIN); const hd = M.mul(base, M.at(0, -.012, 0), M.ry(.60 * wander(t * .33 + 20 * H2[k], k % 23) + .3 * (hash(i + 4) - .5)), M.rx(-.20 - .05 * sway));
      g.draw(g.mesh('cr.neck', neck), hd, SKIN[on], MAIN); g.draw(g.mesh(`cr.hair${v}`, hh), hd, HAIRM[on], MAIN); if (hb) g.draw(g.mesh(`cr.drape${v}`, hb), base, HAIRM[on], MAIN);
    }
    if (on) {
      if (s >= full) { g.draw(g.mesh('cr.up', (G) => G.tube([[-.030, -.030, 0], [.022, .040, .010], [.066, .150, .030], [.040, .310, .050], [.002, .455, .055]], [.054, .058, .047, .040, .031], { seg: 12, sub: 4 })), up, cm, MAIN); g.draw(g.mesh('cr.hand', (G) => G.ell(M.at(-.004, .492, .055), [.028, .040, .024], { seg: 10, rows: 7 })), up, SKIN[on], MAIN); }
      else { const q0 = M.O(up), q1 = M.p(up, [.06, .15, .03]), q2 = M.p(up, [0, .50, .055]), c = lin(on > 1 ? '#5a6fc0' : '#6f8ad8'); arms.push([...q0, ...q1, .088 * grow, ...c, 1, .6], [...q1, ...q2, .070 * grow, ...c, 1, .6]); }
      const l = M.p(up, [-.008, .570, .058]), e = clamp((b - .3) * 1.4), c = on > 1 ? [.95, .60, .22] : [.34, .50, .95]; glow.push([...l, .38 * grow, c[0] * .42 * e, c[1] * .42 * e, c[2] * .42 * e, 1, 1, 0, 0]); const q = on > 1 ? CREAM : PALE; core.push([...l, .046, q[0] * b, q[1] * b, q[2] * b, smooth(.35, .75, clamp((s - 14) / 20)), 0, 1.5, 0, 0]); }
  }
  g.lines(arms, { flags: MAIN, haze: 0 }); g.dots(glow, { add: true, flags: MAIN }); g.dots(core, { flags: MAIN }); return n;
}
// ---------- a few heads right before the lens, against the light ----------
const EDGE = { amb1: .5, key: 1.1, wrap: -.1, rim: 2.2, rimP: 2.6, stip: .5, haze: 0 }, FCOAT = ramp('#04071c', '#0c1746', '#ffb340', '#fff0b0', EDGE), FHAIR = ramp('#03051a', '#0a123c', '#ffb340', '#fff0b0', { ...EDGE, amb1: .45, rim: 2.4 }), FSKIN = ramp('#0c0a26', '#241f50', '#ffb86a', '#fff0c0', EDGE);
const YOU = ramp('#8a480a', '#eda21c', '#ffdc62', '#fff6c8', { amb0: .02, amb1: .86, side: 0, key: 1.5, wrap: .05, rim: 1.9, rimP: 2.2, stip: .55, haze: 0 });
export function head(g, m, i, t, { you = false } = {}) {
  const v = you ? 0 : (i * 5 + 1) % HAIR.length, [hh, hb] = HAIR[v], hd = M.mul(m, M.ry(.34 * wander(t * .4, i)), M.rx(-.24)); g.draw(g.mesh('cr.coat0', (G) => coat(G)), m, you ? YOU : FCOAT, MAIN); g.draw(g.mesh('cr.neck', neck), hd, FSKIN, MAIN); g.draw(g.mesh(`cr.hair${v}`, hh), hd, FHAIR, MAIN); if (hb) g.draw(g.mesh(`cr.drape${v}`, hb), m, FHAIR, MAIN);
  if (you) g.draw(g.mesh('cr.hood', (G) => G.loft([ring(-.150, .098, .072, -.028), ring(-.175, .124, .086, -.040), ring(-.215, .138, .080, -.056), ring(-.262, .112, .058, -.074), ring(-.292, .060, .032, -.084)], { seg: 24, cap0: false, dome1: .01 })), m, YOU, MAIN);
}
export { X, Y, Z, PX, PY, BAND, H1, H2 };
