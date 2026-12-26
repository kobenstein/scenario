// Film 118 · station 3 · own drawings (3.01 – 3.47). Everything shared comes from f118_kit.mjs.
//
// FOR OTHER STATIONS (station 6 comes back to the hallway, the daughter and the envelope). import * as L from '../lib/f118_s3.mjs';
//
//  The hallway is one place in its own world: pixels of the hook at zoom 1, 270 px per metre, floor line y = 872, wall corner x = 470. A camera is
//  C = L.cam([cx, cy, zoom]): it looks at (cx, cy); C.X(x), C.Y(y), C.p(x, y) lead to the screen, C.z is the zoom. [700, 700, 0.78] shows all of it.
//  hallway(ctx, C, t, o)   back wall, window, left wall, floor, light. o.sun 0…1, o.eve 0…1 (evening), o.hands [h, m], o.clock / o.rail false = leave out,
//                          o.door 0…1 (open), o.out(ctx, pt) = what stands outside the door, o.patch 0…1 and o.patchAt = quad of the light on the wall,
//                          o.wall(ctx, quad) = shadows on the back wall, o.dust = number of motes
//                          L.hallway(ctx, C, t, { sun: 0.8, clock: false, door: 0 });
//  hallClock(ctx, x, y, r, { h, m, second 0…1 | null, marks, hands, eve })   its place is HALL.clock
//                          L.hallClock(ctx, C.X(1016), C.Y(268), 134 * C.z, { h: 8, m: 47 });
//  hallRail(ctx, C, eve)   the rail with four hooks (HALL.rail, HALL.hooks), is drawn by hallway itself
//  raincoat(ctx, x, y, s, turn)   your yellow coat on a hook (HALL.hooks): L.raincoat(ctx, C.X(1784), C.Y(500), C.z);
//  hallDoor(ctx, C, t, open, out, { eve, sun })   the front door in the left wall, is drawn by hallway itself
//  doorLight(ctx, C, t, open, a)   the slab of light through the open door, over the floor, after hallway and before the people
//  floorScale(y)           how much bigger people are who stand on the floor line y than at the back wall (a grown-up there: 459 px = 1.70 m)
//  hallStairs(ctx, C, { eve, part: 'all' | 'back' | 'front' })   foot of the stairs on the right; people who sit there go between back and front
//                          stairAt(i) = [x of the front edge, y of the tread] of step i
//  daughter(ctx, x, y, h, t, o)   (x, y) = floor between her feet, h = height in px. o.dir -1 | 1, o.tell 0…1 her hands speak, o.sheet 'back' | 'front' | null,
//                          o.lower 0…1 the sheet sinks, o.look, o.light, o.rim, o.glint 0…1 the golden thing shines. In the hallway: x 300, y 1062, h 540 * C.z
//                          L.daughter(ctx, C.X(300), C.Y(1062), 540 * C.z, t, { tell: 1, sheet: 'back' });
//  kid3(…)                 the same girl in any pose of the kit (K.person with her jacket, bag and pony tail) · goldSheet(ctx, x, y, size, turn, { glint }) her sheet alone
//  silhouette(ctx, colour, draw, a)   any drawing as one flat shadow: L.silhouette(ctx, '#6a5494', (s) => L.daughter(s, …), 0.8);
//  walkSoft                the walk of the kit with a calm hem, for figures larger than a third of the picture: K.du(ctx, x, y, h, t, { pose: L.walkSoft, dir: -1 })
//  shadowTale(…), storyBubble(…)   what the shadow tells, and the bubble
//  THE ENVELOPE  flat on the screen: L.envelopeAt(ctx, 960, 500, 900, -0.05, { dark: 0.6 });   (x, y) = middle, wide = px, turn; heat 0…1 lets the seal shine
//                lying on a table in space (metres): const at = L.envelope(ctx, V, x, z, turn); L.sealOf(ctx, V, at, { dark, heat });   V = L.view({ x, y, z, pitch })
//                It is 0.25 × 0.156 m, closed, seal of wax in the middle, HIS REASON in Instrument Serif in the lower third. Nobody has opened it in station 3.
//
import * as K from './f118_kit.mjs';
import { hw, hwW, hwTip, sheet, bent, bentMesh, wood } from './f118_s1.mjs'; // your handwriting and your sheet, as station 1 made them
import { canvas } from '../../../../bausatz/base.mjs';
export { hw, hwW, hwTip, sheet, bent, bentMesh, wood };
const { P, E, seg, go, lerp, clamp, prng, fill, clipTo, line, wire, poly, blob, circ, ell, rrect, solid, form, curve, curveOpen, limb, xf, speck, glow, halo, grad, gradR, rgba, mixc, type, textW, drop, tickbox, check } = K;

// ---------- plates: painted once, then only drawn ----------
// The canvas library keeps every stroke and paints them all again whenever the picture is read. K.plate freezes its picture after painting, so a plate costs that
// only once. For a layer that is new on every frame: draw it, use it one time, never read it in between.
// One key, one picture: two plates under one name would show whichever was painted first, so a second size under the same key stops the render.
const SIZE = new Map();
export const plate = (key, w, h, paint) => {
  const size = Math.ceil(w) * 1e5 + Math.ceil(h), was = SIZE.get(key);
  if (was === undefined) SIZE.set(key, size);
  else if (was !== size) throw new Error(`[s3] plate "${key}" is used for two pictures`);
  return K.plate(key, w, h, paint);
};
/** A thing that only moves but never changes its shape (a hand that comes in): painted once, w × h with its origin at (ox, oy), then only carried around */
export const carried = (ctx, key, x, y, [w, h, ox, oy], paint) => ctx.drawImage(plate(key, w, h, (c) => { c.translate(ox, oy); paint(c); }), x - ox, y - oy);
/** The walk of the kit with a calm hem: there the front of the coat jumps by a twentieth of the height in one picture whenever the front knee stretches. Here the cloth gives way a little before the knee comes and
 *  falls back slowly after it. For figures larger than a third of the picture: K.du(ctx, x, y, h, t, { pose: L.walkSoft, dir: -1, … }), with or without phase */
export const walkSoft = (t, o = {}) => {
  const p = o.phase ?? t * 0.92, S = Array.from({ length: 13 }, (_, i) => K.POSES.walk(t, { ...o, phase: p + (i - 6) * 0.03 }));
  const mean = (f) => Array.from({ length: 7 }, (_, i) => f(S.slice(i, i + 7))).reduce((a, b) => a + b) / 7, hem = (k, far) => [mean((w) => far(...w.map((j) => j[k][0]))), mean((w) => w[3][k][1])];
  // the thigh that swings forward lifts the front of the coat instead of coming through it
  const J = S[6], hemF = hem('hemF', Math.max), up = clamp((hemF[0] - 14) / 8);
  return { ...J, hemF, hemB: hem('hemB', Math.min), belly: [J.belly[0] + 3.3 * up, J.belly[1] - 5 * up] };
};
const LAY = [];
let deep = 0;
/** A whole picture as one layer, laid over what is there with the alpha a. A layer may hold other layers. own: a layer of its own even at full strength (for 'source-atop' on what was drawn in it) */
export function layer(ctx, draw, a = 1, own = false) {
  if (a <= 0) return;
  if (a >= 1 && !own) return draw(ctx);
  const [im, x] = (LAY[deep] ??= canvas(1920, 1080));
  deep++;
  x.save(); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, 1920, 1080); draw(x); x.restore();
  deep--;
  ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(im, 0, 0); ctx.restore();
}

/** Grain that changes its colour from A to B (u 0 … 1). A new colour is a new grain picture (30 ms and more), so the two colours lie over each other instead of being mixed */
export const speck2 = (ctx, x0, y0, x1, y1, A, B, u, a = 1) => { const b = a * clamp(u); if (u < 1) speck(ctx, x0, y0, x1, y1, A, b > 0 ? (a - b) / (1 - b) : a); if (b > 0) speck(ctx, x0, y0, x1, y1, B, b); };

// ---------- small tools ----------
const RND = (() => { const r = prng(3303); return Array.from({ length: 1009 }, () => r()); })();
/** A table of chance: rn(i) 0…1, always the same */
export const rn = (i) => RND[((Math.floor(i) % 1009) + 1009) % 1009];
export const TAU = Math.PI * 2, RAD = Math.PI / 180;
/** A flat camera [centre x, centre y, zoom]: C.p(x, y), C.X(x), C.Y(y), C.m(points), C.z */
export const cam = ([cx, cy, z = 1]) => ({ z, cx, cy, p: (x, y) => [(x - cx) * z + 960, (y - cy) * z + 540], X: (x) => (x - cx) * z + 960, Y: (y) => (y - cy) * z + 540, m: (pts) => pts.map((q) => [(q[0] - cx) * z + 960, (q[1] - cy) * z + 540, ...q.slice(2)]) });
/** Numbers or points along moves: [[t0, duration, target, ease?], …] */
export const along = (t, first, moves) => {
  let c = first;
  for (const [t0, d, to, e] of moves) {
    if (t <= t0) break;
    const u = (e || E.sio)(seg(t, t0, t0 + d));
    c = Array.isArray(c) ? c.map((v, i) => lerp(v, to[i] ?? v, u)) : lerp(c, to, u);
  }
  return c;
};
/** The lower edge of a picture lies in its own shade, so white subtitles stay readable */
export const shadeLow = (ctx, a = 0.5, col = '#3a2338', y0 = 800, y1 = 1100) => { if (a <= 0) return; ctx.fillStyle = grad(ctx, 0, y0, 0, y1, rgba(col, 0), [0.45, rgba(col, a * 0.72)], [1, rgba(col, a)]); ctx.fillRect(-1920, y0, 5760, 2400); };

// ---------- clothes and skin by the light of the day. Nobody but you wears yellow ----------
const legs = (f, l, s) => ({ fill: f, lit: l, shade: s, dark: s });
Object.assign(K.WEAR, {
  d3tweed: { m: { fill: '#8a6152', lit: '#e3b58c', shade: '#4c3346', dark: '#38263a', seam: '#432c3c' }, hem: 41, leg: legs('#3c4078', '#7a86c8', '#1f2350') },
  d3lilac: { m: { fill: '#8f7fbe', lit: '#d9ccf2', shade: '#51437f', dark: '#3b3064', seam: '#4d3f78' }, hem: 41, leg: legs('#3a3f7c', '#7683c6', '#1e2250') },
  d3rose: { m: { fill: '#c08189', lit: '#f6c6b8', shade: '#734459', dark: '#573248', seam: '#6d4055' }, hem: 21, leg: legs('#4a3f6e', '#8a7bb0', '#2a2350') },
  d3clay: { m: { fill: '#b4714f', lit: '#f0b688', shade: '#6b3c3a', dark: '#512c32', seam: '#643836' }, hem: 24, leg: legs('#513b5c', '#8d6f98', '#2e2140') },
  d3sage: { m: { fill: '#8d8f86', lit: '#dcd6bb', shade: '#52505f', dark: '#3d3b4c', seam: '#4c4a59' }, hem: 21, leg: legs('#43406a', '#7f7cb2', '#262348') },
  d3navy: { m: { fill: '#35437f', lit: '#8093d8', shade: '#1a2250', dark: '#12183e', seam: '#1a2250' }, hem: 41, leg: legs('#2a2f60', '#5c68a8', '#14183e') },
  d3kid: { m: { fill: '#cf7f7c', lit: '#ffcdb4', shade: '#86465c', dark: '#5f3148', seam: '#844a5e' }, hem: 40, leg: legs('#4a4f94', '#8d97dc', '#2a2d64') },
});
export const SK4 = {
  deep: { fill: '#7a4a3a', lit: '#c98d6c', shade: '#43262e', dark: '#2f1a26', line: '#3a2028', nail: '#b98470', nailLit: '#e6bca4', rim: '#fff0d8' },
  brown: { fill: '#9c6448', lit: '#e2ac84', shade: '#593440', dark: '#41263a', line: '#4f2e36', nail: '#cf9f86', nailLit: '#f3cdb4', rim: '#fff0d8' },
  tan: { fill: '#b87c60', lit: '#f3c6a4', shade: '#724750', dark: '#543244', line: '#663e46', nail: '#dcae96', nailLit: '#ffe0ca', rim: '#fff0d8' },
  light: { fill: '#d3a18a', lit: '#ffe4d2', shade: '#8f6168', dark: '#6b4658', line: '#805558', nail: '#eec9b8', nailLit: '#fff2e8', rim: '#fff0d8' },
};
export const KIDSKIN = { fill: '#e2a06c', lit: '#ffe0b4', shade: '#a3624c' }, KIDPACK = { fill: '#7f74c0', lit: '#d3cbf6', shade: '#463c86' };
/** Your daughter as a figure of the kit: coral jacket, lilac school bag, pony tail, your skin. Bigger and with her sheet: daughter() below */
export const kid3 = (ctx, x, y, h, t, o = {}) => K.person(ctx, x, y, h, t, { wear: 'd3kid', kid: true, hair: 'pony', skin: KIDSKIN, dir: -1, light: [-0.8, -0.45], rim: '#fff3cf', rimA: 1, ...o, pack: o.pack === false ? false : KIDPACK });

// ---------- YOUR PAGE as stations 1 and 2 know it: eight rows, the ninth breaks off. PG = where it lies on the table (contract of 1.01) ----------
export const PG = { x: 960, y: 520, w: 600, h: 800 }, ROWS = ['SMALL TALK', 'MENTAL MATH', 'TRANSLATE', 'A NEW GAME', 'WRITE A LETTER', 'COMFORT A CHILD', 'PLAN A TRIP', 'FOLD A TOWEL'], RY = (i) => 200 + 78 * i, BX = 722, TX = 764, CAP = 30, BS = 42, HAD = [0, 1, 2, 3, 4, 6];
/** The torn beginning of the ninth line */
export const squig = (C, y, z, X0 = TX) => curveOpen([[0, 0.1], [0.08, -0.55], [0.15, 0.45], [0.24, -0.35], [0.31, 0.4], [0.42, -0.18], [0.5, 0.3], [0.62, 0.02], [0.74, 0.2], [1, 0.12]].map(([a, b]) => [C.X(X0 + a * 74), y + b * 14 * z]), 7);
/** The small line of the man from Google, squeezed in between two rows */
export const SMALL = { y: RY(6) + 40, x: TX + 10, cap: 17, box: 22, text: 'BOOK A RESTAURANT' };
export function smallLine(ctx, C, ub, ut) {
  const z = C.z, x = C.X(SMALL.x), y = C.Y(SMALL.y), b = SMALL.box * z;
  tickbox(ctx, x, y, b, ub, { seed: 5, w: b * 0.095, col: '#26357c' });
  hw(ctx, SMALL.text, x + b * 0.5 + 12 * z, y + SMALL.cap * z * 0.5, SMALL.cap * z, ut, { col: '#26357c', w: 0.12 });
}
/** o = { had: rows with a check, extra 0…1 (box of the small line), extraT 0…1 (its words), ninth: 'squig' | false, glowBox 0…1 (light in the ninth box), lift, dim 0…1, rows: false, all: also the rows outside the frame, on(C) } */
export function myPage(ctx, C, o = {}) {
  const z = C.z, seen = (y, h = 60) => o.all || (y > -h * z && y < (o.H ?? 1080) + h * z);
  sheet(ctx, C, PG, { fold: [0.42], foldV: [0.5], lift: o.lift, on: () => {
    ctx.save();
    if (o.dim) ctx.globalAlpha *= 1 - 0.75 * o.dim;
    if (o.rows !== false) ROWS.forEach((s, i) => {
      const y = C.Y(RY(i));
      if (!seen(y)) return;
      tickbox(ctx, C.X(BX), y, BS * z, 1, { seed: i + 3, w: BS * z * 0.088 });
      hw(ctx, s, C.X(TX), y + CAP * z * 0.5, CAP * z, 1);
      if ((o.had || HAD).includes(i)) check(ctx, C.X(BX), y, BS * z, 1);
    });
    ctx.restore();
    if ((o.extra ?? 0) > 0) smallLine(ctx, C, o.extra, o.extraT ?? o.extra);
    const y = C.Y(RY(8));
    if (o.ninth !== false && seen(y)) {
      if (o.glowBox) { fill(ctx, rrect(C.X(BX) - (BS * z) / 2, y - (BS * z) / 2, BS * z, BS * z, 2), rgba('#fbbd4a', 0.85 * o.glowBox)); glow(ctx, C.X(BX), y, BS * z * 1.5, '#e08a2a', 0.4 * o.glowBox); }
      tickbox(ctx, C.X(BX), y, BS * z, 1, { seed: 23, w: BS * z * 0.088, lean: 0.035 });
      if (o.ninth == null || o.ninth === 'squig') K.stroke(ctx, squig(C, y, z), 3.5 * z, 1, { taper: [1, 0.1], press: (k) => (k < 0.55 ? 1 : lerp(1, 0.12, (k - 0.55) / 0.45)), n: 60 });
    }
    if (o.on) o.on(C);
  } });
}
/** The page as a picture (for views in space), k pixels per unit */
export const pagePlate = (k = 2, o = {}) => plate(`3 page|${k}|${JSON.stringify(o)}`, PG.w * k, PG.h * k, (x) => myPage(x, cam([PG.x - PG.w / 2 + 960 / k, PG.y - PG.h / 2 + 540 / k, k]), { ...o, H: PG.h * k }));

/** The page for pictures in which it only moves: everything on it comes from a plate of the right size, only the small line is written live (600 ms → 15 ms). o = { ninth, extra, extraT } as in myPage */
export function pageFast(ctx, C, o = {}) {
  const k = C.z < 1.3 ? 1.25 : C.z < 2.1 ? 2 : 3.2;
  ctx.drawImage(pagePlate(k, { all: true, ninth: o.ninth ?? 'squig' }), C.X(PG.x - PG.w / 2), C.Y(PG.y - PG.h / 2), PG.w * C.z, PG.h * C.z);
  if ((o.extra ?? 0) > 0) smallLine(ctx, C, o.extra, o.extraT ?? o.extra);
}

/** Your hand with a pen, its sleeve reaches out of the picture. (x, y) = tip of the pen, lift 0…1 off the paper */
export function longPen(ctx, x, y, s, t, o = {}) {
  const lift = o.lift ?? 0, r = o.r ?? 0, M = (p) => xf(p, { x: x + (10 + 60 * lift) * s, y: y + (14 + 80 * lift) * s, s, r: r + 0.1 });
  if (o.shadow !== false) {
    const shape = [[30, -26], [96, -104], [190, -140], [300, -118], [420, -40], [1000, 330], [1500, 640], [1500, 880], [900, 470], [420, 168], [250, 116], [150, 90], [92, 58], [80, 6]];
    ctx.save(); ctx.globalAlpha *= (o.sa ?? 0.3) * (1 - 0.4 * lift);
    for (const [g, k] of [[1.08, 0.35], [1, 0.4], [0.9, 0.5]]) { ctx.save(); ctx.globalAlpha *= k; fill(ctx, blob(M(shape.map((p) => [220 + (p[0] - 220) * g, 20 + (p[1] - 20) * g])), 0.9), o.shadow || '#4a2a24'); ctx.restore(); }
    ctx.restore();
  }
  return K.hand(ctx, 'pinch', x, y - lift * 18 * s, s, t, { close: o.close ?? 1, light: o.light, m: o.m, sl: o.sl, r, sleeveLen: o.sleeveLen ?? 1500, item: o.pen === false ? null : (c, k) => K.pen(c, k.x, k.y, k.s, -52 * RAD + r, { light: o.light }) });
}
/** Your keys on their ring, hanging from (x, y). part: 0 whole · 1 only the ring behind a hand · 2 only the front */
export function keys3(ctx, x, y, s, a = 0, part = 0, thumb = Math.PI + 0.35) {
  const light = [-0.6, -0.7], arc = (dx, dy) => (g) => { g.moveTo(dx + 24 * s * Math.cos(-0.35), dy + 24 * s * Math.sin(-0.35)); g.arc(dx, dy, 24 * s, -0.35, thumb); };
  ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  if (part !== 1) {
    K.key(ctx, 12 * s, 84 * s, s * 0.84, Math.PI / 2 - 0.16 - a * 0.5, { kind: 'house', ring: false, light });
    K.key(ctx, -10 * s, 88 * s, s, Math.PI / 2 + 0.1 + a * 0.4, { kind: 'car', ring: false, light });
  }
  wire(ctx, part === 2 ? arc(s, 22 * s) : circ(s, 22 * s, 24 * s), '#6f5a48', 6.4 * s);
  wire(ctx, part === 2 ? arc(0, 21 * s) : circ(0, 21 * s, 24 * s), '#f3dfae', 3 * s);
  ctx.restore();
}

// =====================================================================================================================
// THE GRIPPER: only a hand and its arm, never more. Porcelain shell, dark joints, the ring of light at the wrist.
// (x, y) = the point where its fingers meet; the hand hangs above it, r turns it round that point. s = 1: 330 px from finger tip to wrist
// o: { open 0…1, r, arm: [X, Y] where the arm goes, w0 / w1 radii of the arm, light, think 0…1 (the ring), m: GRIP, only: 'front', noArm }
// =====================================================================================================================
export const GRIP = { shell: { fill: '#c4bcdc', lit: '#fffaf0', shade: '#6e659c', rim: '#fff3d6' }, dark: { fill: '#3b3b6c', lit: '#8d90cc', shade: '#191a40' }, pad: '#23234c' };
export function gripper(ctx, x, y, s, t, o = {}) {
  const q = o.m || GRIP, r = o.r ?? 0, op = o.open ?? 0, L0 = o.light || [-0.5, -0.85], th = o.think ?? 0.5, front = o.only === 'front';
  const M = (p) => xf(p, { x, y, s, r }), P1 = (a, b) => M([[a, b]])[0];
  const S = (sh, m, w = 1, more = {}) => solid(ctx, sh, { fill: m.fill, light: L0, lit: m.lit, litW: 20 * s * w, shade: m.shade, shadeW: 26 * s * w, rim: m.rim, rimW: Math.max(1, 1.8 * s), ...more });
  const wr = P1(0, -322), arm = o.arm || P1(0, -1200);
  if (o.noArm !== true && !front) { // the arm behind the wrist
    const a = limb([wr, [(wr[0] * 2 + arm[0]) / 3 + (o.bow?.[0] ?? 0), (wr[1] * 2 + arm[1]) / 3 + (o.bow?.[1] ?? 0)], arm], [(o.w0 ?? 50) * s, (o.w0 ?? 50) * 1.16 * s, (o.w1 ?? 74) * s], { capA: 0.4, capB: 0, n: 22 });
    S(a, q.shell, 1.5);
    const dx = arm[0] - wr[0], dy = arm[1] - wr[1], d = Math.hypot(dx, dy) || 1, n = [-dy / d, dx / d], c = (u, w) => [wr[0] + (dx / d) * u * s + n[0] * w * s, wr[1] + (dy / d) * u * s + n[1] * w * s];
    clipTo(ctx, a, () => {
      line(ctx, [c(120, -90), c(132, 0), c(120, 90)], q.dark.fill, 7 * s);
      line(ctx, [c(128, -90), c(140, 0), c(128, 90)], q.shell.lit, 2.5 * s, { a: 0.8 });
      line(ctx, [c(150, 30), c(460, 40)], q.shell.shade, 3 * s, { a: 0.5 });
    });
  }
  const finger = (J0, J1, T, k, dim) => { // base, knuckle, tip
    const A = P1(...J0), B = P1(...J1), D = P1(...T), e = [lerp(B[0], D[0], 0.9), lerp(B[1], D[1], 0.9)];
    const m = dim ? { fill: mixc(q.shell.fill, q.shell.shade, 0.55), lit: mixc(q.shell.lit, q.shell.fill, 0.5), shade: mixc(q.shell.shade, q.dark.fill, 0.5) } : q.shell;
    S(limb([A, B], [26 * s, 22 * s], { n: 8 }), m, 0.8);
    S(limb([B, e, D], [21 * s, 17 * s, 12.5 * s], { n: 12 }), m, 0.7);
    const u = [D[0] - B[0], D[1] - B[1]], l = Math.hypot(u[0], u[1]) || 1, nn = [(-u[1] / l) * k, (u[0] / l) * k], at = (v, w) => [B[0] + u[0] * v + nn[0] * w * s, B[1] + u[1] * v + nn[1] * w * s];
    fill(ctx, limb([at(0.5, 9), at(0.78, 10), at(1.0, 6)], [6 * s, 8.5 * s, 6.5 * s], { n: 8 }), q.pad);
    for (const [c, R] of [[A, 20], [B, 15.5]]) { S(circ(c[0], c[1], R * s), q.dark, 0.5); fill(ctx, circ(c[0], c[1], R * 0.34 * s), q.dark.lit); }
  };
  if (front) { finger([-50, -212], [-(82 + 34 * op), -118 + 6 * op], [-(7 + 74 * op), -4 - 16 * op], -1); return; }
  finger([4, -214], [10 + 14 * op, -122 + 6 * op], [6 + 10 * op, -26 + 4 * op], 1, true);
  finger([-50, -212], [-(82 + 34 * op), -118 + 6 * op], [-(7 + 74 * op), -4 - 16 * op], -1);
  finger([50, -212], [82 + 34 * op, -118 + 6 * op], [7 + 74 * op, -4 - 16 * op], 1);
  // palm, collar, ring of light, and the eye of light in the palm
  const pal = blob(M([[-74, -206, 1], [-60, -188], [0, -180], [60, -188], [74, -206, 1], [70, -262], [52, -300, 1], [0, -308], [-52, -300, 1], [-70, -262]]), 0.8), pc = P1(0, -252);
  S(pal, q.shell, 1.2, { inside: () => line(ctx, curveOpen(M([[-66, -222], [0, -208], [66, -222]]), 8), q.shell.shade, 3 * s, { a: 0.7 }) });
  S(circ(pc[0], pc[1], 21 * s), q.dark, 0.5);
  S(poly(M([[-49, -300], [49, -300], [47, -328], [-47, -328]])), q.dark, 0.6);
  const ca = P1(-50, -314), cb = P1(50, -314), cc = P1(0, -314);
  line(ctx, [ca, cb], '#19a6cf', 13 * s);
  line(ctx, [ca, cb], '#d9fbff', 6 * s, { a: 0.75 + 0.25 * Math.sin(t * 5) * th });
  glow(ctx, cc[0], cc[1], (78 + 20 * th) * s, P.cyanM, 0.5 + 0.25 * th * Math.sin(t * 5));
  fill(ctx, circ(pc[0], pc[1], 11 * s), '#7fe6ff');
  fill(ctx, circ(pc[0], pc[1], 6 * s), '#eafdff');
  return { wrist: wr, palm: pc, P: P1 };
}

// =====================================================================================================================
// SPACE: a pinhole camera anywhere in a room, in metres. X to the right, Y up, Z away from us.
// yaw > 0 looks to the right, pitch > 0 looks down, roll > 0 tilts the picture clockwise.
// =====================================================================================================================
const VIEW = { x: 0, y: 1.6, z: 0, yaw: 0, pitch: 0, roll: 0, F: 1400, cx: 960, cy: 540, near: 0.06 };
export function view(q) {
  const v = { ...VIEW, ...q };
  const [sy, cy, sp, cp, sr, cr] = [v.yaw, v.pitch, v.roll].flatMap((a) => [Math.sin(a), Math.cos(a)]);
  const local = ([X, Y, Z]) => { // right, up, depth as the eye sees them
    const [dx, dy, dz] = [X - v.x, Y - v.y, Z - v.z];
    const ahead = dx * sy + dz * cy;
    return [dx * cy - dz * sy, dy * cp + ahead * sp, ahead * cp - dy * sp];
  };
  const put = ([a, b, d]) => {
    const k = v.F / Math.max(v.near, d);
    return [v.cx + (a * cr + b * sr) * k, v.cy + (a * sr - b * cr) * k, k, d];
  };
  const p = (X, Y, Z) => put(local([X, Y, Z]));
  /** The outline of a flat polygon on the screen, cut off where it runs behind the eye. Empty if nothing of it lies in front. */
  const cut = (corners) => {
    const all = corners.map(local);
    const seen = [];
    all.forEach((a, i) => {
      const b = all[(i + 1) % all.length];
      if (a[2] >= v.near) seen.push(a);
      if ((a[2] >= v.near) !== (b[2] >= v.near)) {
        const u = (v.near - a[2]) / (b[2] - a[2]);
        seen.push([0, 1, 2].map((k) => lerp(a[k], b[k], u)));
      }
    });
    return seen.map(put);
  };
  return { ...v, p, cut, depth: (X, Y, Z) => local([X, Y, Z])[2] };
}
export const viewMix = (a, b, u) => Object.fromEntries(Object.keys(VIEW).map((k) => [k, lerp(a[k] ?? VIEW[k], b[k] ?? VIEW[k], u)]));
/** The camera on its way: moves = [[start, duration, target, ease], …] */
export const viewWay = (t, first, moves) => {
  let now = first;
  for (const [t0, d, to, ease = E.sio] of moves) {
    if (t <= t0) break;
    now = viewMix(now, { ...now, ...to }, ease(seg(t, t0, t0 + d)));
  }
  return now;
};
/** Does any of these screen points' frame touch the picture? */
const inSight = (q) => { let [a, b, c, d] = [1e9, -1e9, 1e9, -1e9]; for (const [x, y] of q) { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); } return b > -240 && a < 2160 && d > -240 && c < 1320; };
const trace = (ctx, q) => { ctx.beginPath(); q.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); };
/**
 * A flat face in space. fill = a colour or [A, B, colour at A, …, colour at B] with two points in space.
 * grains = [[A, B, colour, alpha], …]: stipple, dense at A and gone at B. more(outline) draws inside the clip.
 */
export function face(ctx, V, corners, fill, grains = [], more) {
  const q = V.cut(corners);
  if (q.length < 3 || !inSight(q)) return null;
  trace(ctx, q);
  if (fill) {
    if (typeof fill === 'string') ctx.fillStyle = fill;
    else {
      const [A, B, ...colours] = fill;
      const [a, b] = [V.p(...A), V.p(...B)];
      ctx.fillStyle = grad(ctx, a[0], a[1], b[0], b[1], ...colours.map((c, i) => [i / (colours.length - 1), c]));
    }
    ctx.fill();
  }
  if (grains.length || more) {
    ctx.save();
    ctx.clip();
    for (const [A, B, colour, alpha = 1, colour2, u = 0] of grains) {
      const [a, b] = [V.p(...A), V.p(...B)];
      speck2(ctx, a[0], a[1], b[0], b[1], colour, colour2, u, alpha);
    }
    if (more) more(q);
    ctx.restore();
  }
  return q;
}
/** A box standing in the room, light from the left. m = { left, front, right, top, under } colours, g = grain colour on the front, dense at its left or lower edge */
export function box3(ctx, V, [x0, x1, y0, y1, z0, z1], m, o = {}) {
  const faces = [
    [V.y > y1, m.top, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]],
    [V.y < y0, m.under ?? m.right, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]],
    [V.x < x0, m.left, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]]],
    [V.x > x1, m.right, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]],
    [V.z < z0, m.front, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]]],
  ];
  for (const [seen, colour, corners] of faces) {
    if (!seen || !colour) continue;
    const front = colour === m.front;
    face(ctx, V, corners, colour, front ? (o.grains ?? []) : (o.side ?? []), front ? o.more : null);
  }
}
/** Something flat that stands upright and faces us, drawn in metres round its foot point: x to the right, y down (so up is negative) */
export function stand(ctx, V, X, Z, draw, { y = 0, turn = 0, min = 0.12 } = {}) {
  const [x, sy, k, d] = V.p(X, y, Z);
  if (d < min || x < -3000 || x > 4900) return;
  ctx.save();
  ctx.translate(x, sy);
  if (V.roll || turn) ctx.rotate(V.roll + turn);
  draw(ctx, k);
  ctx.restore();
}
/** Where the shadow of a point lies on the floor. sun = [dx, dy, dz], the way the light travels (dy < 0) */
export const shadeOf = ([X, Y, Z], sun, floor = 0) => { const k = (Y - floor) / -sun[1]; return [X + sun[0] * k, floor, Z + sun[2] * k]; };
/** Light of a window on the floor: the window is the rectangle z0 … z1, y0 … y1 in the wall X = x. n × m panes */
export function floorPanes(ctx, V, { x, z0, z1, y0, y1, sun, n = 2, m = 2, bar = 0.05, floor = 0 }, colour, alpha = 1, grains = [], cut = null) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    const [za, zb] = [lerp(z0, z1, i / n) + bar / 2, lerp(z0, z1, (i + 1) / n) - bar / 2];
    const [ya, yb] = [lerp(y0, y1, j / m) + bar / 2, lerp(y0, y1, (j + 1) / m) - bar / 2];
    const at = (y, z) => { const q = shadeOf([x, y, z], sun, floor); return cut ? cut(q) : q; };
    face(ctx, V, [at(ya, za), at(yb, za), at(yb, zb), at(ya, zb)], colour, grains);
  }
  ctx.restore();
}
/** Dust in a beam of light. area = [x0, y0, x1, y1] on the screen */
export function dust(ctx, t, [x0, y0, x1, y1], n, colour = '#fff0cf', a = 0.6, seed = 0) {
  ctx.save();
  ctx.fillStyle = colour;
  const base = ctx.globalAlpha;
  for (let i = 0; i < n; i++) {
    const u = (rn(i * 7 + seed) + t * (0.006 + 0.014 * rn(i * 3 + 1 + seed))) % 1;
    const v = (rn(i * 5 + 2 + seed) + t * (0.004 + 0.012 * rn(i + 9 + seed)) + 0.02 * Math.sin(t * 0.7 + i)) % 1;
    const r = 1.2 + 2.6 * rn(i * 11 + 4 + seed) ** 2;
    ctx.globalAlpha = base * a * (0.35 + 0.65 * Math.abs(Math.sin(t * 0.8 + i * 1.7))) * Math.min(1, 6 * u, 6 * (1 - u));
    ctx.beginPath();
    ctx.arc(lerp(x0, x1, u), lerp(y1, y0, v), r, 0, 7);
    ctx.fill();
  }
  ctx.restore();
}
/** A smooth wide light without grain: cheap at any size */
export function wash(ctx, x, y, r, colour, a, { op = 'lighter', sy = 1, core = 0.25 } = {}) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = op;
  ctx.translate(x, y);
  ctx.scale(1, sy);
  ctx.fillStyle = gradR(ctx, 0, 0, r, [0, rgba(colour, a)], [core, rgba(colour, a * 0.62)], [0.6, rgba(colour, a * 0.16)], [1, rgba(colour, 0)]);
  ctx.fillRect(-r, -r, 2 * r, 2 * r);
  ctx.restore();
}
/** A wide light with grain, painted once and only moved and scaled afterwards */
export function grainLight(ctx, x, y, r, colour, a, { sy = 1, pow = 1.7, op = 'source-over' } = {}) {
  if (a <= 0) return;
  const R = 640;
  const im = plate(`3 light ${colour} ${pow}`, 2 * R, 2 * R, (g) => { g.translate(R, R); K.stipple(g, 0, 0, R, colour, 1, { pow, top: 0.74 }); });
  ctx.save();
  ctx.globalCompositeOperation = op;
  ctx.globalAlpha *= a;
  ctx.drawImage(im, x - r, y - r * sy, 2 * r, 2 * r * sy);
  ctx.restore();
}

// ---------- solid things that can lie, tip and fly: a box with eight corners, shaded by the way each side faces the sun ----------
const FACES = [[0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7], [1, 5, 6, 2], [3, 2, 6, 7], [4, 5, 1, 0]]; // front, back, left, right, top, bottom
/** Turn a point round the three axes, in the order z (tilt), x (nod), y (turn) */
export const spin = ([x, y, z], [ax = 0, ay = 0, az = 0]) => {
  let a = x * Math.cos(az) - y * Math.sin(az), b = x * Math.sin(az) + y * Math.cos(az), c = z;
  [b, c] = [b * Math.cos(ax) - c * Math.sin(ax), b * Math.sin(ax) + c * Math.cos(ax)];
  return [a * Math.cos(ay) + c * Math.sin(ay), b, -a * Math.sin(ay) + c * Math.cos(ay)];
};
/** Corners of a box of half sizes [hx, hy, hz], turned round `pivot` (in its own units) and moved to `at` */
export const boxCorners = (at, [hx, hy, hz], turn = [0, 0, 0], pivot = [0, 0, 0]) => [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]]
  .map(([x, y, z]) => spin([x * hx - pivot[0], y * hy - pivot[1], z * hz - pivot[2]], turn).map((v, i) => v + pivot[i] + at[i]));
const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const crossed = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unitOf = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); };
/** The colour of a side with the normal n under a sun that stands in the direction `sun` */
export const toneOf = (m, n, sun) => { const l = dot(n, unitOf(sun)); return l > 0 ? mixc(m.fill, m.lit, clamp(0.12 + l * 1.05)) : mixc(m.fill, m.shade, clamp(0.35 - l * 0.8)); };
/**
 * m = { fill, lit, shade }, sun = direction to the sun. o.grain = alpha of the stipple that darkens every side away from the light,
 * o.on(side, corners of the side, colour) draws on a side (0 front, 1 back, 2 left, 3 right, 4 top, 5 bottom), inside its clip.
 */
export function solidBox(ctx, V, corners, m, sun, o = {}) {
  const eyeAt = [V.x, V.y, V.z];
  const sides = FACES.map((f, side) => {
    const q = f.map((i) => corners[i]);
    const mid = [0, 1, 2].map((k) => (q[0][k] + q[2][k]) / 2);
    let n = unitOf(crossed(minus(q[1], q[0]), minus(q[3], q[0])));
    const out = minus(mid, [0, 1, 2].map((k) => (corners[0][k] + corners[6][k]) / 2));
    if (dot(n, out) < 0) n = n.map((v) => -v);
    return { side, q, mid, n, seen: dot(n, minus(eyeAt, mid)) > 0, far: Math.hypot(...minus(mid, eyeAt)) };
  }).filter((s) => s.seen).sort((a, b) => b.far - a.far);
  for (const s of sides) {
    const colour = toneOf(m, s.n, sun);
    const dark = (c) => mixc(c, '#0d0a2c', 0.25), grains = o.grain ? [m.shades ? [s.q[2], s.q[0], dark(m.shades[0]), o.grain, dark(m.shades[1]), m.shades[2]] : [s.q[2], s.q[0], dark(m.shade), o.grain]] : [];
    face(ctx, V, s.q, colour, grains, o.on ? () => o.on(s.side, s.q, colour) : null);
  }
}
/** The shadow of a box on the floor: hull of its corners pushed along the light */
export function boxShade(ctx, V, corners, light, colour = 'rgba(14,8,44,.6)', floor = 0) {
  const pts = [...corners.map(([x, , z]) => [x, z]), ...corners.map((c) => { const s = shadeOf(c, light, floor); return [s[0], s[2]]; })];
  face(ctx, V, hull2(pts).map(([x, z]) => [x, floor, z]), colour);
}
export const hull2 = (pts) => {
  const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), side = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list) => { const h = []; for (const q of list) { while (h.length > 1 && side(h.at(-2), h.at(-1), q) <= 0) h.pop(); h.push(q); } h.pop(); return h; };
  return [...half(p), ...half(p.slice().reverse())];
};
/** Draws on a plane in space: O = its origin, U = one metre to the right on it, D = one metre down on it. fn draws in metres times `unit` */
export function onPlane(ctx, V, O, U, D, fn, { h = 0.02, unit = 1 } = {}) {
  const at = (a, b) => V.p(...[0, 1, 2].map((k) => O[k] + U[k] * a + D[k] * b));
  const o = at(0, 0);
  if (o[3] < V.near * 1.5) return;
  const [a, b] = [at(h, 0), at(0, h)];
  ctx.save();
  ctx.transform((a[0] - o[0]) / h / unit, (a[1] - o[1]) / h / unit, (b[0] - o[0]) / h / unit, (b[1] - o[1]) / h / unit, o[0], o[1]);
  fn(ctx);
  ctx.restore();
}
/** Lettering painted on a plane, letter by letter in true perspective. (0, 0) of the plane is the middle of the base line, size in metres */
export function planeText(ctx, V, str, O, U, D, size, o = {}) {
  const px = 200, style = { size: px, font: o.font ?? 'sans', weight: o.weight ?? 700, col: o.col ?? '#fff3d6' };
  const wide = (s) => (textW(s, style) / px) * size, gap = (o.track ?? 0) * size;
  const whole = wide(str) + gap * (str.length - 1);
  let x = o.align === 'left' ? 0 : -whole / 2;
  [...str].forEach((ch, i) => {
    const w = wide(ch), u = o.show ? clamp(o.show(i, str.length)) : 1;
    if (ch !== ' ' && u > 0) {
      const at = [0, 1, 2].map((k) => O[k] + U[k] * (x + w / 2));
      onPlane(ctx, V, at, U, D, (c) => { c.globalAlpha *= u * (o.a ?? 1); type(c, ch, 0, 0, { ...style, align: 'center' }); }, { unit: px / size, h: 0.01 });
    }
    x += w + gap;
  });
  return whole;
}
/** A painted picture on a plane in space, in upright strips, so that it keeps its true perspective. at(u, v) = the point in space, u and v = 0…1 */
export function hang(ctx, V, im, at, n = 12) {
  const [w, h] = [im.width, im.height], s = w / n;
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [[i / n, 0], [(i + 1) / n, 0], [i / n, 1], [(i + 1) / n, 1]].map(([u, v]) => V.p(...at(u, v)));
    if (Math.min(a[3], b[3]) < V.near * 2 || Math.max(a[0], b[0], c[0], d[0]) < -90 || Math.min(a[0], b[0], c[0], d[0]) > 2010) continue;
    ctx.save();
    ctx.transform((b[0] - a[0] + d[0] - c[0]) / 2 / s, (b[1] - a[1] + d[1] - c[1]) / 2 / s, (c[0] - a[0]) / h, (c[1] - a[1]) / h, a[0], a[1]);
    ctx.drawImage(im, i * s, 0, Math.min(s + 1, w - i * s), h, 0, 0, Math.min(s + 1, w - i * s), h);
    ctx.restore();
  }
}

// =====================================================================================================================
// THE LECTURE HALL (3.01 – 3.03): the board of the night before, now by morning. Metres. Your desk top is Y = 0, the hall lies far below it.
// The low sun stands in five tall windows of the left wall; where its panes lie is computed, not drawn by eye.
// =====================================================================================================================
export const LECT = { floor: -1.35, wall: 9, x0: -9.6, x1: 8.6, top: 5.3, px: 170, slate: 4.41, ledge: -0.55, win: -8, panes: [[8.325, 7.6], [7.05, 6.325], [5.775, 5.05], [4.5, 3.775], [3.225, 2.5], [1.95, 1.225]], y0: 2.2, y1: 5.9 };
/** The way of the light: one metre to the right goes dy down and dz into the room */
export const lectSun = (creep = 0) => ({ dy: 0.42 - 0.012 * creep, dz: 0.5 });
const cutBy = (pts, inside) => { // one edge of a half plane, inside(p) >= 0
  const out = [];
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length], [u, v] = [inside(a), inside(b)];
    if (u >= 0) out.push(a);
    if ((u >= 0) !== (v >= 0)) out.push(a.map((q, k) => lerp(q, b[k], u / (u - v))));
  });
  return out;
};
/** Panes of light on the wall and on the floor: [{ wall: [[X, Y] …], floor: [[X, Z] …] }], two panes per window with the bar between them */
export function lectPanes(sun) {
  const { floor, wall, win, y0, y1 } = LECT, bar = lerp(y0, y1, 0.6);
  return LECT.panes.flatMap(([za, zb]) => [[y0, bar - 0.035], [bar + 0.035, y1]].map(([a, b]) => {
    const quad = [[za, a], [za, b], [zb, b], [zb, a]];
    const onWall = quad.map(([z, y]) => { const s = (wall - z) / sun.dz; return [win + s, y - sun.dy * s]; });
    const onFloor = quad.map(([z, y]) => { const s = (y - floor) / sun.dy; return [win + s, z + sun.dz * s]; });
    return { wall: cutBy(onWall, (p) => p[1] - floor), floor: cutBy(onFloor, (p) => wall - p[1]) };
  }));
}
// ---------- chalk: the open questions, each with its question mark and its empty box ----------
const chalkSigns = [
  (l, d) => { for (const y of [-26, -9, 9, 26]) for (let i = 0; i < 9; i++) d(-60 + i * 15, y, 3); for (const x of [-60, -30, 15, 45]) l([[x, -26], [x + 15, -26]]); l([[-45, -9], [-15, -9]]); },
  (l, d) => { l([[-68, 28], [68, 28]]); [10, 26, 16, 30, 44, 22, 52, 34, 40].forEach((h, i) => { l([[-60 + i * 15, 28], [-60 + i * 15, 28 - h]]); d(-60 + i * 15, 28 - h, 4); }); },
  (l, d) => { l([[-58, 24], [2, -28], [58, 22], [-58, 24]]); l([[2, -28], [2, 23]]); for (const p of [[-58, 24], [2, -28], [58, 22], [2, 23]]) d(...p, 4.5); },
  (l) => { l([[-68, -28], [68, -26]]); l([[-70, 28], [66, 28]]); l([[-56, 28], [-42, -27], [-28, 28], [-12, -27], [2, 28], [18, -27], [32, 28], [48, -27], [60, 27]]); },
  (l, d) => { const p = (x, r, a) => Array.from({ length: 5 }, (_, i) => [x + r * Math.sin(a + (i * TAU) / 5), -r * Math.cos(a + (i * TAU) / 5)]); const a = p(-36, 29, 0.1), b = p(38, 29, 0); l([...a, a[0]]); l([...b, b[0]]); l([b[0], b[2], b[4], b[1], b[3], b[0]]); [...a, ...b].forEach((q) => d(...q, 4)); },
  (l, d) => { const c = (x, r) => l(Array.from({ length: 29 }, (_, i) => [x + r * Math.cos((i * TAU) / 28), r * Math.sin((i * TAU) / 28)])); c(-34, 28); c(-34, 13); d(-34, 0, 4); c(34, 28); l([[34, -28], [58, 14], [10, 14], [34, -28]]); d(34, 2, 4); },
  (l) => { for (let i = 0; i < 9; i++) l([[-64 + i * 16, -28], [-63 + i * 16, 28]]); },
  (l, d) => { l(Array.from({ length: 60 }, (_, i) => { const a = i * 0.32, r = 4 + i * 0.42; return [-30 + r * Math.cos(a), r * Math.sin(a)]; })); for (const y of [-24, -4, 16]) l([[-26, 0], [66, y]]); d(-30, 0, 4); },
  (l, d) => { for (const y of [-27, -13, 0, 13, 27]) { l([[-62, 0], [62, y]]); for (const u of [0.45, 0.72, 1]) d(-62 + 124 * u, y * u, 3.4); } },
  (l, d) => { l([[-64, 27], [-44, -24], [42, -26], [64, 26], [-64, 27]]); l([[-44, -24], [-18, 27], [6, -25], [30, 26], [42, -26]]); for (const p of [[-64, 27], [-44, -24], [42, -26], [64, 26], [-18, 27], [6, -25], [30, 26]]) d(...p, 4); },
];
const signOrder = [[1, 4, 7, 8, 9], [8, 3, 6, 5, 3], [1, 3, 6, 5, 3], [2, 4, 3, 1, 9], [0, 5, 9, 2, 6], [6, 7, 2, 0, 4], [4, 9, 0, 3, 7]];
function chalkBoard(x, X, Y, k, colour, alpha) {
  x.save();
  x.globalAlpha *= alpha;
  const u = k / 155.6, l = (o) => (pts) => line(x, pts.map(([a, b]) => [o[0] + a * u, o[1] + b * u]), colour, 2.7 * u);
  signOrder.forEach((row, r) => row.forEach((sign, c) => {
    const [cx, cy] = [X(-6.03 + 1.85 * c), Y(3.32 - 0.552 * r)], late = c === 4 && r > 4; // the last ones he wiped away in the night
    if (late) return;
    chalkSigns[sign](l([cx, cy]), (a, b, w) => fill(x, circ(cx + a * u, cy + b * u, w * u), colour));
    type(x, '?', cx + 102 * u, cy + 19 * u, { size: 56 * u, font: 'sans', weight: 500, col: colour, align: 'center' });
    const b = 19 * u, bx = cx + 150 * u;
    line(x, [[bx - b, cy - b], [bx + b, cy - b - 1], [bx + b - 1, cy + b], [bx - b, cy + b - 1]], colour, 2.7 * u, { close: true });
  }));
  x.restore();
}
/** The far wall as a picture, once in the shade and once in the sun: slate, ledge, ladder, panels */
const lectWall = (sunny) => plate(`3.01 wall ${sunny}`, (LECT.x1 - LECT.x0) * LECT.px, (LECT.top - LECT.floor) * LECT.px, (x, w, h) => {
  const { px, x0, top, slate, ledge, floor } = LECT, X = (v) => (v - x0) * px, Y = (v) => (top - v) * px, on = (a, b) => (sunny ? b : a);
  x.fillStyle = on(grad(x, 0, 0, 0, h, '#2c2260', '#241a4e'), grad(x, 0, 0, w, h, '#f0b48c', '#c98694'));
  x.fillRect(0, 0, w, h);
  speck(x, w, 0, X(slate), 0, on('#150f38', '#a7668a'), on(0.7, 0.4));
  // panels under the board
  for (let v = x0; v < LECT.x1; v += 0.92) line(x, [[X(v), Y(ledge)], [X(v), h]], on('#1a1240', '#a3606f'), 3, { a: 0.7 });
  line(x, [[0, Y(floor + 0.13)], [w, Y(floor + 0.13)]], on('#3f3376', '#ffd9a6'), 3, { a: 0.8 });
  // the slate
  const board = [0, 0, X(slate), Y(ledge)];
  x.fillStyle = on(grad(x, 0, 0, X(slate), 0, '#1f4a50', [0.6, '#1a3d48'], [1, '#17323f']), grad(x, 0, 0, X(slate), h, '#93ae63', '#6d8f58'));
  x.fillRect(...board);
  speck(x, 0, Y(ledge), 0, Y(ledge + 2.4), on('#123039', '#fff0b0'), on(0.55, 0.4));
  speck(x, X(slate), 0, X(slate - 5), 0, on('#1c1a4a', '#dfe39a'), on(0.7, 0.25));
  x.save();
  x.beginPath();
  x.rect(...board);
  x.clip();
  for (let i = 0; i < 26; i++) { // yesterday's dust: wide soft strokes of a sponge
    const cx = X(-9 + 13 * rn(i + 40)), cy = Y(-0.3 + 5 * rn(i + 71)), r = px * (0.5 + 0.7 * rn(i + 9));
    line(x, Array.from({ length: 9 }, (_, q) => [cx - r + (2 * r * q) / 8, cy + r * 0.24 * Math.sin((q / 8) * Math.PI) * (i % 2 ? 1 : -1)]), on('#5a8c8c', '#fffbe0'), px * 0.2, { a: on(0.05, 0.075) });
  }
  // the last column, wiped away in the night: streaks that ran down and dried
  fill(x, blob([[X(2.32), Y(5.4)], [X(3.4), Y(5.4)], [X(3.5), Y(2.4)], [X(3.3), Y(0.75)], [X(2.5), Y(0.62)], [X(2.28), Y(2.2)]], 0.6), on('rgba(16,44,54,.55)', 'rgba(88,128,96,.5)'));
  for (const [v, a] of [[2.42, 0.8], [2.6, -0.4], [2.9, -0.55], [3.12, 0.3], [3.32, -0.2]]) line(x, curveOpen([[X(v), Y(3.8)], [X(v + 0.03), Y(2.2)], [X(v - 0.02), Y(1)], [X(v + 0.02), Y(a)]]), on('#6fa5a6', '#fffbe0'), 3.2, { a: 0.35 });
  chalkBoard(x, X, Y, px, on('#9cc6c4', '#fffdf0'), on(0.8, 1));
  for (const v of [-5.05, -0.3]) { line(x, [[X(v), 0], [X(v), Y(ledge)]], on('#0f2832', '#557a5a'), 4); line(x, [[X(v) + 4, 0], [X(v) + 4, Y(ledge)]], on('#3a6a6c', '#d6e6a4'), 1.6, { a: 0.6 }); }
  x.restore();
  // frame and ledge with what lay there in the night
  const wood = on({ fill: '#54315a', lit: '#8a5a80', shade: '#2a1840' }, { fill: '#e2965a', lit: '#fff0c4', shade: '#a2583e' });
  solid(x, rrect(X(slate), -20, 0.11 * px, Y(ledge) + 20, 0), { ...wood, light: [-1, 0], litW: 7, shadeW: 9 });
  solid(x, rrect(-20, Y(ledge), X(slate) + 0.11 * px + 20, 0.115 * px, 0), { ...wood, light: [0, -1], litW: 6, shadeW: 9 });
  for (const [v, l] of [[-4.6, 0.2], [-1.2, 0.14], [0.2, 0.24], [1.9, 0.12]]) line(x, [[X(v), Y(ledge) - 4], [X(v + l), Y(ledge) - 4]], on('#a9b6d8', '#fffdf0'), 7);
  solid(x, rrect(X(2.62), Y(ledge) - 25, 0.34 * px, 25, 7), { fill: on('#7c6c84', '#ffd98c'), lit: on('#b0a0b4', '#fff6d6'), shade: on('#4c3c62', '#c98d52'), light: [-0.6, -1], litW: 8, shadeW: 9 });
  // the ladder still leans there
  const rail = on({ fill: '#7a4a55', lit: '#b3786c', shade: '#40264a' }, { fill: '#f0a35c', lit: '#fff3cc', shade: '#a85e3e' });
  const at = (u, v) => [X(lerp(3.62, 3.7, v) + u * lerp(0.8, 0.72, v)), Y(lerp(floor, top + 0.2, v))];
  if (sunny) for (const u of [0, 1]) { const [a, b] = [at(u, 0), at(u, 1)]; line(x, [[a[0] + 34, a[1] + 6], [b[0] + 34, b[1] + 60]], '#4d3a62', 13, { a: 0.45, cap: 'butt' }); }
  if (sunny) for (let i = 0; i < 17; i++) { const [a, b] = [at(0, (i + 0.55) / 17), at(1, (i + 0.55) / 17)]; line(x, [[a[0] + 34, a[1] + 24], [b[0] + 34, b[1] + 24]], '#4d3a62', 9, { a: 0.35, cap: 'butt' }); }
  for (let i = 0; i < 17; i++) { const [a, b] = [at(0, (i + 0.55) / 17), at(1, (i + 0.55) / 17)]; solid(x, poly([[a[0], a[1] - 5], [b[0], b[1] - 5], [b[0], b[1] + 6], [a[0], a[1] + 6]]), { ...rail, light: [0, -1], litW: 4, shadeW: 5 }); }
  for (const u of [0, 1]) { const [a, b] = [at(u, 0), at(u, 1)]; solid(x, poly([[a[0] - 8, a[1]], [a[0] + 8, a[1]], [b[0] + 8, b[1]], [b[0] - 8, b[1]]]), { ...rail, light: [-1, -0.2], litW: 5, shadeW: 6 }); }
});
/** A row of benches from behind, as a flat piece of scenery: smiles a little, because the rows bend round the board. Origin of the plate = its middle, top edge at y = 40 */
const benchRow = (key, wide, high, px, seats, thing) => plate(`3.01 bench ${key}`, wide * px, high * px, (x, w, h) => {
  const bend = 0.16 * px, top = (u) => 40 + bend * (1 - (2 * u - 1) ** 2), edge = (dy) => Array.from({ length: 41 }, (_, i) => [(w * i) / 40, top(i / 40) + dy]);
  const plank = 0.075 * px, body = poly([...edge(plank), [w, h], [0, h]]);
  fill(x, body, grad(x, 0, 40, 0, h, '#241749', [0.5, '#170e36'], [1, '#0e0826']));
  clipTo(x, body, () => {
    for (let i = 0; i <= seats; i++) { // the backs of the folded seats
      const u = i / seats, X = w * u, y = top(u) + plank;
      line(x, [[X, y + 0.05 * px], [X, h]], '#0a0620', 0.028 * px);
      line(x, [[X + 0.022 * px, y + 0.05 * px], [X + 0.022 * px, h]], '#4a3580', 0.006 * px, { a: 0.55 });
      speck(x, X + 0.03 * px, 0, X + (w / seats) * 0.55, 0, '#3d2a70', 0.5);
    }
    speck(x, 0, 40 + plank, 0, 40 + plank + 0.2 * px, '#080418', 0.8);
  });
  const face1 = poly([...edge(0), ...edge(plank).reverse()]);
  fill(x, face1, '#3a2560');
  clipTo(x, face1, () => { speck(x, 0, 0, w * 0.75, 0, '#c9785a', 0.75); speck(x, w, 0, w * 0.4, 0, '#150c34', 0.7); });
  if (thing) thing(x, w, px, top);
  // the light of the windows runs along the upper edge
  const g = x.createLinearGradient(0, 0, w, 0);
  for (const [p, c] of [[0, 'rgba(255,224,160,.9)'], [0.24, 'rgba(255,224,160,.35)'], [0.33, 'rgba(255,236,190,1)'], [0.47, 'rgba(255,236,190,1)'], [0.52, 'rgba(255,214,150,.25)'], [0.68, 'rgba(255,226,170,.85)'], [0.8, 'rgba(255,214,150,.2)'], [1, 'rgba(255,214,150,.1)']]) g.addColorStop(p, c);
  line(x, edge(0), g, 0.013 * px);
});
export const lectBenches = [
  { Z: 4.1, Y: -0.7, wide: 7.4, px: 340, high: 1, plate: () => benchRow('far', 7.4, 1, 340, 9) },
  { Z: 2.45, Y: -0.4, wide: 4.8, px: 560, high: 1.1, plate: () => benchRow('near', 4.8, 1.1, 560, 5, (x, w, px, top) => {
    // forgotten on the last row but one: a paper cup and a pile of sheets
    const at = (u) => [w * u, top(u)], [cx, cy] = at(0.21), [bx, by] = at(0.76), dark = { fill: '#3a2766', lit: '#ffd9a0', shade: '#150b34', light: [-1, -0.35], rim: '#ffe9b8', rimW: 0.008 * px, rimA: 0.95 };
    solid(x, poly([[cx - 0.036 * px, cy - 0.13 * px], [cx + 0.036 * px, cy - 0.13 * px], [cx + 0.027 * px, cy + 0.012 * px], [cx - 0.027 * px, cy + 0.012 * px]]), { ...dark, litW: 0.016 * px, shadeW: 0.03 * px });
    solid(x, rrect(cx - 0.041 * px, cy - 0.142 * px, 0.082 * px, 0.017 * px, 4), { ...dark, litW: 5, shadeW: 6 });
    for (let i = 0; i < 6; i++) solid(x, poly(xf([[-0.15, -0.011], [0.15, -0.013], [0.152, 0.001], [-0.148, 0.002]], { x: bx + 14 * (rn(i + 3) - 0.5), y: by - i * 0.0125 * px, s: px, r: 0.03 * (rn(i + 8) - 0.5) })), { ...dark, litW: 4, shadeW: 4 });
  }) },
];
/** The whole hall behind your desk. o = { sun, dim 0…1 (it falls back into the shade when we look at your page), room(ctx) draws people between floor and benches } */
export function lecture(ctx, V, o = {}) {
  const { floor, wall, x0, x1, top } = LECT, sun = o.sun ?? lectSun(), dim = o.dim ?? 0;
  const put = (im) => { if (V.pitch < 0.01) { const [a, b] = [V.p(x0, top, wall), V.p(x1, floor, wall)]; ctx.drawImage(im, a[0], a[1], b[0] - a[0], b[1] - a[1]); } else bent(ctx, im, (v) => ({ a: V.p(x0, lerp(top, floor, v), wall), b: V.p(x1, lerp(top, floor, v), wall) }), 16, { ov: 1 }); };
  put(lectWall(false));
  const panes = lectPanes(sun);
  ctx.save();
  ctx.beginPath();
  for (const { wall: q } of panes) V.cut(q.map(([X, Y]) => [X, Y, wall])).forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)));
  ctx.clip();
  put(lectWall(true));
  ctx.restore();
  // the floor: waxed, darker towards us
  face(ctx, V, [[x0, floor, wall], [x1, floor, wall], [x1, floor, 2.6], [x0, floor, 2.6]], [[0, floor, wall], [0, floor, 3.4], '#3b2a6a', '#1a1138']);
  for (let i = -9; i <= 9; i++) { const [a, b] = [V.p(i, floor, wall), V.p(i, floor, 3)]; line(ctx, [a, b], '#120a2e', 2, { a: 0.55 }); }
  for (const { floor: q } of panes) if (q.length > 2) {
    const far = q.reduce((a, b) => (b[1] > a[1] ? b : a)), near = q.reduce((a, b) => (b[1] < a[1] ? b : a));
    face(ctx, V, q.map(([X, Z]) => [X, floor, Z]), [[far[0], floor, far[1]], [near[0], floor, near[1] - 0.4], '#ffc98a', '#c4705e'], [[[near[0], floor, near[1]], [far[0], floor, far[1]], '#8a4a72', 0.45]]);
  }
  if (o.room) o.room(ctx);
  // the beams themselves, thin, from the windows outside the frame to their panes
  if (dim < 1) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha *= 0.13 * (1 - dim);
    LECT.panes.slice(0, 5).forEach(([za, zb]) => {
      const s = [za, zb].map((z) => (wall - z) / sun.dz), hit = (i, y) => V.p(LECT.win + s[i], y - sun.dy * s[i], wall), from = (z, y) => V.p(LECT.win + 1.2, y - sun.dy * 1.2, z + 1.2 * sun.dz);
      const [a, b, c, d] = [from(za, LECT.y1), hit(1, LECT.y1), hit(1, Math.max(LECT.y0, floor + sun.dy * s[1])), from(za, LECT.y0)];
      fill(ctx, poly([a, b, hit(1, Math.max(LECT.y0, floor + sun.dy * s[1])), c, d]), grad(ctx, a[0], 0, b[0], 0, '#000000', [0.35, '#6b4a3a'], [1, '#7c5236']));
    });
    ctx.restore();
  }
  if (dim > 0) { ctx.save(); ctx.globalAlpha *= dim; ctx.fillStyle = '#160d36'; ctx.fillRect(-100, -100, 2120, 1280); ctx.restore(); }
  for (const b of lectBenches) {
    const [x, y, k] = V.p(0, b.Y, b.Z);
    if (y > 1200) continue;
    const im = b.plate(), s = k / b.px;
    ctx.drawImage(im, x - (im.width / 2) * s, y - 40 * s, im.width * s, im.height * s);
  }
}
/** A reading lamp on the table, metres, origin = its foot. on 0…1, pull 0…1 (the little chain) */
export function readingLamp(ctx, k, on, pull = 0) {
  const p = (a, b) => [a * k, -b * k], brass = { fill: '#a8743f', lit: '#ffe6ad', shade: '#4c2b48', light: [-0.8, -0.5], litW: 0.02 * k, shadeW: 0.03 * k };
  if (on > 0) { wash(ctx, ...p(-0.02, 0.25), 1.5 * k, '#ff9d2e', 0.62 * on, { core: 0.2 }); wash(ctx, ...p(0, 0), 0.8 * k, '#ffc45c', 0.8 * on, { sy: 0.2 }); }
  solid(ctx, ell(...p(0, 0.012), 0.12 * k, 0.026 * k), brass);
  line(ctx, [p(0, 0.02), p(0, 0.4)], '#4c2b48', 0.034 * k);
  line(ctx, [p(-0.004, 0.02), p(-0.004, 0.4)], '#ffd48a', 0.014 * k);
  const chain = p(0.1, 0.24 - 0.035 * pull);
  line(ctx, [p(0.1, 0.36), chain], '#ffe2a6', Math.max(1.4, 0.008 * k));
  fill(ctx, circ(...chain, 0.015 * k), '#fff0c4');
  const shade = blob([[...p(-0.21, 0.35), 1], p(-0.2, 0.43), p(-0.12, 0.49), p(0.12, 0.49), p(0.2, 0.43), [...p(0.21, 0.35), 1]], 0.8);
  solid(ctx, shade, { fill: mixc('#2f6a62', '#74c89a', on), lit: mixc('#9fd0b8', '#f4ffd8', on), shade: mixc('#17323f', '#2f7a5c', on), light: [-0.7, -0.8], litW: 0.04 * k, shadeW: 0.05 * k });
  if (on > 0) { fill(ctx, ell(...p(0, 0.35), 0.19 * k, 0.022 * k), mixc('#7a5340', '#fffbe0', on)); glow(ctx, ...p(0, 0.33), 0.7 * k, '#ffc65c', 0.55 * on); }
  return chain;
}

// ---------- your desk in the last row, and what lies on it: everything is painted in full light, then the shade is laid over it and only narrow strips stay open ----------
export const DESK = { near: -0.7, far: 0.86, x: 2.2 };
/** Things lying on a table at (X, Z), turned by r: at(a, b) = the point in space a metres to their right and b metres away from us */
const lies = (X, Z, r = 0, y = 0) => { const c = Math.cos(r), s = Math.sin(r); return (a, b) => [X + a * c - b * s, y, Z + b * c + a * s]; };
const PLANKS = Array.from({ length: 12 }, (_, i) => ({ z: DESK.near + i * 0.132, tone: rn(i + 610), lines: Array.from({ length: 9 }, (_, j) => ({ z: 0.008 + 0.0135 * j + 0.006 * rn(i * 9 + j), a: 6 * rn(i * 5 + j + 200), m: 0.0008 + 0.0024 * rn(i + j * 7 + 90), dark: rn(i * 3 + j + 31) < 0.6 })) }));
export function deskTop(ctx, V) {
  const { near, far, x } = DESK, all = [[-x, 0, far], [x, 0, far], [x, 0, near], [-x, 0, near]];
  face(ctx, V, all, [[0, 0, far], [0, 0, 0.02], '#f2ab70', '#d98852', '#b8653f'], [], () => {
    for (const b of PLANKS) {
      if (V.depth(0, 0, b.z + 0.132) < V.near * 1.3) continue;
      const q = V.cut([[-x, 0, b.z], [x, 0, b.z], [x, 0, b.z + 0.132], [-x, 0, b.z + 0.132]]);
      if (q.length < 3 || Math.min(...q.map((p) => p[1])) > 1100) continue;
      ctx.save(); ctx.globalAlpha *= 0.3 * Math.abs(b.tone - 0.5); fill(ctx, poly(q.map((p) => [p[0], p[1]])), b.tone < 0.5 ? '#6b2f34' : '#ffd99a'); ctx.restore();
      for (const l of b.lines) {
        const z = b.z + l.z, d = V.depth(0, 0, z);
        if (d < V.near * 1.5) continue;
        const k = V.F / d, pts = Array.from({ length: 33 }, (_, i) => { const X = -x + (2 * x * i) / 32; return V.p(X, 0, z + l.m * Math.sin(i * 0.9 + l.a) + l.m * Math.sin(i * 0.37 + l.a * 2)); });
        line(ctx, pts, l.dark ? '#8a4638' : '#ffd09a', clamp(k * 0.00045, 0.6, 3.2), { a: 0.35 });
      }
      if (V.depth(0, 0, b.z) > V.near * 1.5) line(ctx, [V.p(-x, 0, b.z), V.p(x, 0, b.z)], '#4a1f33', clamp(V.p(0, 0, b.z)[2] * 0.0011, 1, 6), { a: 0.8 });
    }
  });
  const [a, b] = [V.p(-x, 0, far), V.p(x, 0, far)];
  line(ctx, [a, b], '#ffd9a6', 2.6, { a: 0.9 });
}
/** The shade over desk and paper. strips = [{ z, w, m }]: sun lies on z … z + w (at X = 0), and climbs m metres per metre to the right */
export function deskShade(ctx, V, strips, { a = 1, colour = '#7461b6', deep = 0.24 } = {}) {
  const { near, far, x } = DESK, all = V.cut([[-x, 0, far], [x, 0, far], [x, 0, near], [-x, 0, near]]);
  const open = strips.filter((s) => s.w > 0.0005).map((s) => ({ ...s, q: [[-x, s.z + s.w - s.m * x], [x, s.z + s.w + s.m * x], [x, s.z + s.m * x], [-x, s.z - s.m * x]].map(([X, Z]) => [X, 0, Z]) }));
  const path = () => {
    ctx.beginPath();
    for (const q of [all, ...open.map((s) => V.cut(s.q))]) if (q.length > 2) { q.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); }
  };
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.globalCompositeOperation = 'multiply';
  path();
  ctx.fillStyle = colour;
  ctx.fill('evenodd');
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha *= deep;
  path();
  ctx.fillStyle = '#1b1048';
  ctx.fill('evenodd');
  ctx.restore();
  for (const s of open) { // the edges of the light are grain, not a cut
    if (V.depth(0, 0, s.z) < V.near * 1.5) continue;
    const X = clamp(V.x, -0.3, 0.3), at = (u, side) => V.p(X + side, 0, s.z + s.w * u + s.m * (X + side));
    face(ctx, V, s.q, null, [], () => {
      for (const u of [0, 1]) {
        const [p, q, o] = [at(u, -0.05), at(u, 0.05), at(1 - u, 0)], d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, n = [-(q[1] - p[1]) / d, (q[0] - p[0]) / d], m = at(u, 0);
        const deepness = (o[0] - m[0]) * n[0] + (o[1] - m[1]) * n[1];
        speck(ctx, m[0], m[1], m[0] + n[0] * deepness * 0.3, m[1] + n[1] * deepness * 0.3, '#4c3a86', 0.9 * a);
      }
      const [p, q] = [at(0.5, -0.5), at(0.5, 0.6)];
      speck(ctx, p[0], p[1], q[0], q[1], '#fff2c4', 0.3 * a);
    });
  }
}
/** Your page lying on a table: 0.3 × 0.4 m, paper and handwriting as lines in space, sharp at any distance. o = { had, ninth: false, extra } */
export function pageOnDesk(ctx, V, X, Z, { r = 0, had = HAD, shadow = 0.5 } = {}) {
  const at = lies(X, Z, r), g = lies(X + 0.006, Z - 0.007, r), all = (f) => [f(-0.15, 0.2), f(0.15, 0.2), f(0.15, -0.2), f(-0.15, -0.2)];
  if (shadow > 0) { ctx.save(); ctx.globalAlpha *= shadow; face(ctx, V, all(g), '#3a1838'); ctx.restore(); }
  face(ctx, V, all(at), [at(0, 0.2), at(0, -0.2), '#f7e8c2', '#fff4d6', '#f6e6bf'], [[at(0.15, 0), at(-0.02, 0), '#d9b98c', 0.4], [at(0, 0.032), at(0, -0.03), '#d3b083', 0.45]]);
  line(ctx, [V.p(...at(-0.15, 0.032)), V.p(...at(0.15, 0.032))], '#fffdf0', 2.4, { a: 0.8 });
  line(ctx, [V.p(...at(0.15, 0.2)), V.p(...at(0.15, -0.2)), V.p(...at(-0.15, -0.2))], '#b98f66', 2, { a: 0.7 });
  const [c, s] = [Math.cos(r), Math.sin(r)], row = (y, draw) => onPlane(ctx, V, at(0, (PG.y - y) / 2000), [c, 0, s], [s, 0, -c], draw, { unit: 2000, h: 0.01 });
  ROWS.forEach((text, i) => row(RY(i), (x) => {
    tickbox(x, BX - PG.x, 0, BS, 1, { seed: i + 3, w: BS * 0.088 });
    hw(x, text, TX - PG.x, CAP * 0.5, CAP, 1);
    if (had.includes(i)) check(x, BX - PG.x, 0, BS, 1);
  }));
  row(RY(8), (x) => {
    tickbox(x, BX - PG.x, 0, BS, 1, { seed: 23, w: BS * 0.088, lean: 0.035 });
    K.stroke(x, squig({ X: (v) => v - PG.x }, 0, 1), 3.5, 1, { taper: [1, 0.1], press: (k) => (k < 0.55 ? 1 : lerp(1, 0.12, (k - 0.55) / 0.45)), n: 60 });
  });
  return (i) => V.p(...at((BX - PG.x) / 2000, (PG.y - RY(i)) / 2000)); // the middle of the box of row i on the screen
}

// ---------- THE ENVELOPE of Thomas Bloom (3.03, comes back in station 6): closed, its flap held by a seal of wax ----------
export const ENV = { w: 0.25, h: 0.156, seal: [0, 0.0056], tip: [0, -0.0062], r: 0.0165 }; // metres; seal and tip of the flap from the middle, b away from us
/** The wax: a round, warm drop with a pressed ring, radius R on the screen, flattened by sy. heat 0…1: it begins to shine like a sun. dark 0…1: it lies in the shade */
export function seal(ctx, x, y, R, { sy = 1, heat = 0, dark = 0 } = {}) {
  const drop1 = blob(Array.from({ length: 14 }, (_, i) => { const g = (i / 14) * TAU, q = R * (1.05 + 0.07 * Math.sin(i * 2.3) + 0.05 * Math.sin(i * 5.1)); return [x + Math.cos(g) * q, y + Math.sin(g) * q * sy]; }), 1);
  const c = (a, b) => mixc(a, b, dark);
  drop(ctx, drop1, R * 0.12, R * 0.2 * sy, '#3a1a3c', 0.6, 4);
  solid(ctx, drop1, { fill: c('#e8913a', '#7a3d5a'), light: [-0.5, -0.8], lit: c('#ffdf98', '#b9718a'), litW: R * 0.34, shade: c('#a04e28', '#3d1c48'), shadeW: R * 0.42, rim: c('#fff4cc', '#d79aa6'), rimW: Math.max(1.4, R * 0.04) });
  solid(ctx, ell(x, y, R * 0.7, R * 0.7 * sy), { fill: c('#dc8433', '#6b3350'), light: [0.5, 0.8], lit: c('#ffcd82', '#a5627c'), litW: R * 0.16, shade: c('#a04e28', '#3d1c48'), shadeW: R * 0.2 });
  wire(ctx, ell(x, y, R * 0.7, R * 0.7 * sy), c('#a04e28', '#3d1c48'), Math.max(1.2, R * 0.035), 0.8);
  if (heat > 0) {
    ctx.save();
    ctx.globalAlpha *= heat;
    fill(ctx, ell(x, y, R * lerp(0.6, 1.04, heat), R * lerp(0.6, 1.04, heat) * sy), '#fffbe2');
    ctx.restore();
    glow(ctx, x, y, R * 8, '#ffb95c', 0.5 * heat, { hard: 0.2 });
  }
}
/**
 * The envelope lying on a table at (X, Z), turned by r, seen by the camera V, in full light. Paper, flap and HIS REASON are lines in space, sharp at any distance.
 * Returns at(a, b) = the screen point a metres right and b metres away from its middle. The seal comes on top with sealOf(ctx, V, at, { heat, dark }).
 */
export function envelope(ctx, V, X, Z, r = 0, { y = 0, shadow = 0.5, text = 1 } = {}) {
  const at = lies(X, Z, r, y), { w, h, tip } = ENV, [W, H] = [w / 2, h / 2], g = lies(X + 0.005 + y, Z - 0.007 - y, r), all = (f) => [f(-W, H), f(W, H), f(W, -H), f(-W, -H)], p = (a, b) => V.p(...at(a, b)), k = p(0, 0)[2];
  if (shadow > 0) { ctx.save(); ctx.globalAlpha *= shadow; face(ctx, V, all(g), '#3a1838'); ctx.restore(); }
  face(ctx, V, all(at), [at(-W, H), at(W, -H), '#fff3d2', '#f8e4b8', '#e9c994'], [[at(-W, -H), at(-0.03, -0.012), '#c48f60', 0.34], [at(W, -H), at(0.03, -0.012), '#c48f60', 0.42]], () => {
    for (const s of [-1, 1]) { // the two side flaps under the big one
      line(ctx, [p(s * W, -H), p(s * 0.037, -0.0156)], '#a97a52', Math.max(1.2, 0.0006 * k), { a: 0.6 });
      line(ctx, [p(s * W, -H + 0.001), p(s * 0.037, -0.0146)], '#fffdf0', Math.max(1, 0.0004 * k), { a: 0.6 });
    }
    for (const [d, a] of [[0.0052, 0.16], [0.0034, 0.2], [0.0016, 0.26]]) { ctx.save(); ctx.globalAlpha *= a; face(ctx, V, [at(-W, H), at(W, H), at(W, H - d), at(0.4 * d, tip[1] - d * 1.5), at(-W, H - d)], '#6a3c4a'); ctx.restore(); } // the flap throws a small soft shadow
    face(ctx, V, [at(-W, H), at(W, H), at(...tip)], [at(0, H), at(0, tip[1]), '#fff9e4', '#f6dcaa'], [[at(0, tip[1]), at(0, 0.045), '#cf9d66', 0.55]]);
    line(ctx, [p(-W, H), p(...tip), p(W, H)], '#94643f', Math.max(1.4, 0.0007 * k), { a: 0.85 });
    line(ctx, [p(-W, H), p(0, tip[1] + 0.0012), p(W, H)], '#fffef4', Math.max(1.2, 0.0006 * k), { a: 0.9 });
  });
  line(ctx, [p(W, H), p(W, -H), p(-W, -H)], '#a0704a', Math.max(1.4, 0.0007 * k), { a: 0.65 });
  if (text > 0) planeText(ctx, V, 'HIS REASON', at(0, -0.0632), [Math.cos(r), 0, Math.sin(r)], [Math.sin(r), 0, -Math.cos(r)], 0.0297, { font: 'serif', weight: 400, col: '#241a52', track: 0.03, a: text });
  return p;
}
export function sealOf(ctx, V, at, o = {}) { const p = at(...ENV.seal); seal(ctx, p[0], p[1], ENV.r * p[2], { sy: Math.max(0.12, Math.sin(V.pitch)), ...o }); return p; }
/** The same envelope flat on the screen, for cameras without space: (x, y) = its middle, wide = its width in pixels, r = its turn. dark 0…1: it lies in the shade, heat 0…1: the seal glows */
export function envelopeAt(ctx, x, y, wide, r = 0, { dark = 0, heat = 0, shadow = 0.5, text = 1 } = {}) {
  const V = view({ x: 0, y: (1400 * ENV.w) / wide, z: 0, pitch: Math.PI / 2, cx: x, cy: y }), at = envelope(ctx, V, 0, 0, -r, { shadow, text });
  if (dark > 0) { ctx.save(); ctx.globalAlpha *= dark; ctx.globalCompositeOperation = 'multiply'; const [W, H] = [ENV.w / 2, ENV.h / 2]; fill(ctx, poly([at(-W, H), at(W, H), at(W, -H), at(-W, -H)]), '#6250a6'); ctx.restore(); }
  sealOf(ctx, V, at, { heat, dark: 0.75 * dark });
  return at;
}

// ---------- a pen that can roll: the clip goes round with it. (x, y) = tip, a = direction up the shaft, roll in radians, 352 units long and 20.8 thick ----------
export function rollPen(ctx, x, y, s, a, roll = 0, { shadow = '#3a1838', light = [-0.5, -0.85] } = {}) {
  const M = (p) => xf(p, { x, y, s, r: a }), c = Math.cos(roll), off = -12.5 * Math.sin(roll);
  if (shadow) for (const [d, al] of [[9, 0.34], [16, 0.18]]) line(ctx, M([[6, 0], [350, 0]]).map((p) => [p[0] + d * s * 0.8, p[1] + d * s]), shadow, 20 * s, { a: al });
  if (c <= 0) line(ctx, M([[258, off], [322, off]]), '#a87a3a', 4 * s);
  fill(ctx, poly(M([[0, 0], [22, -5.4], [22, 5.4]])), '#e3b768');
  fill(ctx, poly(M([[0, 0], [7, -1.8], [7, 1.8]])), P.ink);
  const barrel = curve(M([[20, -6], [34, -9.6], [70, -10.4], [330, -10.4], [348, -8.4], [352, 0], [348, 8.4], [330, 10.4], [70, 10.4], [34, 9.6], [20, 6]]).map((p, i) => [p[0], p[1], 1, i === 0 || i === 10 ? 1 : 0]), 0.9, 6);
  form(ctx, barrel, { fill: '#1c2a6c', light, lit: '#8ea6f2', litW: 9 * s, shade: '#090e2e', shadeW: 12 * s, rim: '#dbe5ff', rimW: 1.6 * s, inside: () => { for (const [q, w] of [[252, 5], [262, 2]]) line(ctx, M([[q, -11], [q, 11]]), '#e3b768', w * s, { cap: 'butt' }); } });
  if (c > 0) { line(ctx, M([[258, off + 1.5], [322, off + 1.5]]), '#5a3a26', 4.6 * s, { a: 0.5 }); line(ctx, M([[258, off], [322, off]]), '#f0c878', 4 * s); }
}

// ---------- the machine's small light: a cone from its eye to the place it looks at, and a spot of cyan with a grainy edge ----------
/** from, to = points on the screen, R = radius of the spot, sy = how flat the lit surface lies */
export function feelLight(ctx, from, to, R, { a = 1, sy = 0.8, cone = 1 } = {}) {
  if (a <= 0) return;
  const d = Math.atan2(to[1] - from[1], to[0] - from[0]), n = [-Math.sin(d) * R * 0.86, Math.cos(d) * R * 0.86 * lerp(sy, 1, Math.abs(Math.cos(d)))];
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.beginPath();
  ctx.moveTo(...from);
  ctx.lineTo(to[0] + n[0], to[1] + n[1]);
  ctx.lineTo(to[0] - n[0], to[1] - n[1]);
  ctx.closePath();
  ctx.fillStyle = grad(ctx, from[0], from[1], to[0], to[1], [0, rgba('#5fdcf6', 0.4 * a * cone)], [0.7, rgba('#2ba6d2', 0.1 * a * cone)], [1, rgba('#2ba6d2', 0)]);
  ctx.fill();
  ctx.restore();
  wash(ctx, to[0], to[1], R * 1.7, '#1f9cc8', 0.34 * a, { sy, core: 0.5 });
  grainLight(ctx, to[0], to[1], R * 1.12, '#6fe2f8', 0.62 * a, { sy, pow: 0.9, op: 'lighter' });
}

// ---------- a towel that somebody crumpled: thick folds that wind over each other, a loose end with the blue border ----------
const HEAPS = [ // folds from back to front: [way of the fold, its half width there], then the four corners of the loose end
  { folds: [[[[-0.98, 0.0], [-0.72, -0.62], [-0.1, -0.98], [0.5, -0.72], [0.66, -0.4]], [0.1, 0.3, 0.32, 0.26, 0.08]], [[[0.2, -0.94], [0.74, -0.66], [1.02, -0.22], [0.98, 0.08]], [0.06, 0.26, 0.27, 0.14]], [[[-0.5, -0.86], [-0.2, -1.12], [0.16, -1.06], [0.36, -0.8]], [0.04, 0.17, 0.18, 0.04]], [[[-0.62, -0.5], [-0.12, -0.72], [0.36, -0.56], [0.3, -0.22], [-0.1, -0.22]], [0.05, 0.22, 0.24, 0.2, 0.05]], [[[-1.06, 0.1], [-0.72, -0.24], [-0.1, -0.24], [0.42, 0.0], [0.9, 0.06]], [0.08, 0.26, 0.3, 0.24, 0.06]]], end: [[0.3, 0.04], [1.0, -0.16], [1.66, 0.16], [0.92, 0.42]], band: 4 },
  { folds: [[[[0.98, 0.02], [0.8, -0.56], [0.24, -0.92], [-0.42, -0.8], [-0.7, -0.4]], [0.1, 0.28, 0.32, 0.28, 0.06]], [[[-0.3, -0.98], [-0.8, -0.72], [-1.04, -0.24], [-0.96, 0.08]], [0.06, 0.24, 0.27, 0.12]], [[[0.0, -0.96], [0.3, -1.16], [0.62, -1.0], [0.72, -0.7]], [0.04, 0.16, 0.17, 0.04]], [[[0.66, -0.6], [0.1, -0.7], [-0.36, -0.46], [-0.18, -0.18], [0.24, -0.2]], [0.05, 0.22, 0.23, 0.19, 0.05]], [[[1.08, 0.08], [0.6, -0.2], [0.02, -0.16], [-0.5, -0.02], [-0.92, 0.1]], [0.07, 0.25, 0.28, 0.22, 0.06]]], end: [[-0.32, 0.04], [-1.0, -0.14], [-1.62, 0.18], [-0.9, 0.42]], band: 4 },
  { folds: [[[[-0.9, -0.1], [-0.4, -0.78], [0.3, -0.84], [0.86, -0.42], [1.0, 0.04]], [0.08, 0.3, 0.33, 0.27, 0.08]], [[[-1.04, 0.06], [-0.92, -0.46], [-0.48, -0.64], [-0.12, -0.42]], [0.1, 0.24, 0.24, 0.05]], [[[-0.1, -0.92], [0.2, -1.2], [0.42, -0.94], [0.34, -0.66]], [0.05, 0.15, 0.17, 0.05]], [[[0.76, -0.3], [0.34, -0.5], [-0.1, -0.34], [0.02, -0.08], [0.4, -0.08]], [0.05, 0.21, 0.23, 0.18, 0.04]], [[[-1.1, 0.12], [-0.6, -0.12], [-0.06, -0.06], [0.5, 0.1], [0.92, 0.12]], [0.06, 0.24, 0.26, 0.18, 0.04]]], end: [[0.3, 0.08], [1.0, -0.18], [1.62, 0.06], [0.98, 0.4]], band: 1 },
];
const HEAPCOL = { fill: '#cc9088', lit: '#ffe3b4', shade: '#5a3873', deep: '#2f1a58', blue: '#3d57a6', orange: '#c8743a' };
function paintHeap(ctx, seed, S, glowA) {
  const h = HEAPS[seed % HEAPS.length], c = { ...HEAPCOL, fill: mixc(HEAPCOL.fill, '#f0ae78', glowA), lit: mixc(HEAPCOL.lit, '#fff4d0', glowA), shade: mixc(HEAPCOL.shade, '#7c4064', glowA) };
  const at = ([x, y]) => [x * S, y * S];
  // what lies between the folds is dark
  fill(ctx, blob([[-1.0, 0.14], [-0.98, -0.3], [-0.6, -0.8], [0, -1.02], [0.6, -0.8], [1.0, -0.28], [1.02, 0.14], [0, 0.22]].map(at), 0.9), c.deep);
  const [p, q, m, n] = h.end, across = (u, w, colour) => line(ctx, [[p, q], [n, m]].map(([a, b]) => at([lerp(a[0], b[0], u), lerp(a[1], b[1], u)])), colour, w * S, { cap: 'butt' });
  solid(ctx, blob([[...at(p), 0.3], [...at(q), 1], [...at(m), 1], [...at(n), 0.3]], 0.5), { fill: c.fill, light: [-1, -0.5], lit: c.lit, litW: 0.24 * S, shade: c.shade, shadeW: 0.34 * S, inside: () => { across(0.66, 0.11, c.blue); across(0.55, 0.022, c.orange); across(0.77, 0.022, c.orange); } });
  h.folds.forEach(([way, wide], i) => {
    const shape = limb(way.map(at), wide.map((w) => w * S), { n: 26, k: 0.9 }), mid = at(way[way.length >> 1]), w = Math.max(...wide) * S;
    fill(ctx, (g, dx = 0, dy = 0) => shape(g, dx + 0.05 * S, dy + 0.07 * S), rgba(c.deep, 0.55)); // the shade it throws on the fold below
    solid(ctx, shape, { fill: mixc(c.fill, c.shade, i < 2 ? 0.16 : 0), light: [-0.75, -1], lit: c.lit, litW: 0.62 * w, shade: c.shade, shadeW: 0.95 * w, inside: () => {
      const soft = curveOpen(way.map(at), 8);
      if (i === h.band) { const lift = (d) => soft.map(([x, y]) => [x, y + d * S]); line(ctx, lift(0.05), c.blue, 0.1 * S); line(ctx, lift(-0.02), c.orange, 0.022 * S); line(ctx, lift(0.12), c.orange, 0.022 * S); } else line(ctx, soft.slice(6, -4).map(([x, y]) => [x + 0.04 * S, y + 0.06 * S]), c.shade, Math.max(1.4, 0.022 * S), { a: 0.7 });
    } });
    void mid;
  });
}
/** s = half its width in px, (x, y) = middle of its foot. glow 0…1 (three steps) turns it golden. live: painted anew, for the big ones */
export function towelHeap(ctx, x, y, s, seed = 0, { glow: g = 0, live = false, flip = 1, high = 1, turn = 0 } = {}) {
  const S = 210, W2 = 760, H2 = 460, step = Math.round(clamp(g) * 3) / 3, k = s / (1.2 * S);
  ctx.save();
  ctx.translate(x, y);
  if (turn) ctx.rotate(turn);
  if (live) { ctx.scale(flip, high); paintHeap(ctx, seed, s / 1.2, step); } else {
    const im = plate(`3 heap ${seed % 3} ${step}`, W2, H2, (c) => { c.translate(W2 / 2, H2 - 120); paintHeap(c, seed % 3, S, step); });
    ctx.scale(k * flip, k * high);
    ctx.drawImage(im, -W2 / 2, -(H2 - 120));
  }
  ctx.restore();
}

// =====================================================================================================================
// YOUR PAGE HANGS OVER THE EDGE OF A TABLE (3.08, 3.09). The front edge is the line Y = 0, Z = 0; one unit of the page is a millimetre
// =====================================================================================================================
export const EDGE = 473; // the page bends here: rows 1 to 4 lie on the table, the others hang down
/** The camera of the hanging part as a flat mapping, so that ink stays sharp at every distance (only for a view without pitch) */
export const hangCam = (V) => { const k = V.p(V.x, V.y, 0)[2], z = k * 0.001; return cam([960 + V.x * 1000 - (V.cx - 960) / z, EDGE - V.y * 1000 - (V.cy - 540) / z, z]); };
/** Where a point of the page lies in space */
export const pageAt = (u, v) => { const px = PG.x - PG.w / 2 + PG.w * u, py = PG.y - PG.h / 2 + PG.h * v; return py < EDGE ? [(px - PG.x) * 0.001, 0.0015, (EDGE - py) * 0.001] : [(px - PG.x) * 0.001, (EDGE - py) * 0.001, -0.002]; };
const NU = 9, NV = 13;
/** The page wrapped round a ball: its middle looks at the camera of 3.08, its edges are gathered behind; every corner stands in or out a little, that makes the facets */
const CRUMPLED = Array.from({ length: (NU + 1) * (NV + 1) }, (_, n) => {
  const i = n % (NU + 1), j = (n / (NU + 1)) | 0, r = (k) => rn(n * 7 + k) - 0.5, dx = (i / NU - 0.5) * 0.66 + 0.022 * r(1), dy = (j / NV - 0.5) * 0.94 + 0.022 * r(2), th = Math.min(2.75, Math.hypot(dx, dy) * 5.6), ph = Math.atan2(dy, dx);
  const R = 0.172 * (1 + 0.34 * r(3) * (0.5 + 0.5 * Math.min(1, th)) - 0.05 * Math.cos(3 * ph + 1)), [a, b, c] = [Math.sin(th) * Math.cos(ph) * 1.12, Math.sin(th) * Math.sin(ph), Math.cos(th)]; // right, down the page, towards the camera
  return [R * a, 0.15 + R * (0.806 * c - 0.59 * b), 0.44 + R * (-0.59 * c - 0.806 * b)];
});
/** A triangle of a picture, moved to three points of the screen */
function triangle(ctx, im, s, d) {
  const [[x0, y0], [x1, y1], [x2, y2]] = s, [[X0, Y0], [X1, Y1], [X2, Y2]] = d, q = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0);
  const a = ((X1 - X0) * (y2 - y0) - (X2 - X0) * (y1 - y0)) / q, b = ((Y1 - Y0) * (y2 - y0) - (Y2 - Y0) * (y1 - y0)) / q, c = ((X2 - X0) * (x1 - x0) - (X1 - X0) * (x2 - x0)) / q, e = ((Y2 - Y0) * (x1 - x0) - (Y1 - Y0) * (x2 - x0)) / q;
  const mx = (X0 + X1 + X2) / 3, my = (Y0 + Y1 + Y2) / 3, grow = ([x, y]) => { const l = Math.hypot(x - mx, y - my) || 1; return [x + ((x - mx) / l) * 0.9, y + ((y - my) / l) * 0.9]; };
  ctx.save();
  ctx.beginPath(); [d[0], d[1], d[2]].map(grow).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.clip();
  ctx.transform(a, b, c, e, X0 - a * x0 - c * y0, Y0 - b * x0 - e * y0);
  ctx.drawImage(im, 0, 0);
  ctx.restore();
}
/** The page as a net of small faces: open 0 = a crumpled ball, 1 = flat. rows = which part of the page, 0 … 1 */
const netPoint = (open) => (i, j) => {
    const u = i / NU, v = j / NV, n = j * (NU + 1) + i, far = Math.hypot(u - 0.5, (v - 0.45) * 1.2);
    const e = E.io(seg(open, 0.42 * far, 0.42 * far + 0.62)), a = CRUMPLED[n], b = pageAt(u, v), k = 0.018 * Math.sin(Math.PI * e) * (rn(n * 5) - 0.3);
    return [lerp(a[0], b[0], e), lerp(a[1], b[1], e) + k, lerp(a[2], b[2], e) - Math.abs(k), e];
};
/** The frame of the net on the screen: middle, lower edge, width */
export function netBox(V, open) {
  const at = netPoint(open), p = Array.from({ length: (NU + 1) * (NV + 1) }, (_, n) => at(n % (NU + 1), (n / (NU + 1)) | 0)).map((q) => V.p(q[0], q[1], q[2])), x = p.map((q) => q[0]), y = p.map((q) => q[1]);
  return { x: (Math.min(...x) + Math.max(...x)) / 2, y0: Math.min(...y), y1: Math.max(...y), w: Math.max(...x) - Math.min(...x) };
}
/** born(x, y) 0 … 1: how much of the small face round (x, y) on the screen is there yet, it grows out of its middle */
export function pageNet(ctx, V, im, open, { to = 1, born = null } = {}) {
  const at = netPoint(open), cells = [];
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) {
    if (j / NV >= to) continue;
    const c = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)];
    cells.push({ i, j, c, far: c.reduce((s, p) => s + V.depth(p[0], p[1], p[2]), 0) });
  }
  if (open < 1) cells.sort((a, b) => b.far - a.far);
  for (const { i, j, c } of cells) {
    const at4 = c.map((p) => V.p(p[0], p[1], p[2])), x = [i, i + 1].map((n) => (n / NU) * im.width), y = [j, j + 1].map((n) => (n / NV) * im.height), S = [[x[0], y[0]], [x[1], y[0]], [x[1], y[1]], [x[0], y[1]]];
    for (const [n, tri] of [[0, 1, 2], [0, 2, 3]].entries()) {
      let d = at4;
      if (born) { const m = [0, 1].map((a) => tri.reduce((v, k) => v + at4[k][a], 0) / 3), g = born(m[0], m[1]); if (g <= 0) continue; if (g < 1) d = at4.map((q) => [lerp(m[0], q[0], g), lerp(m[1], q[1], g), ...q.slice(2)]); }
      triangle(ctx, im, tri.map((k) => S[k]), tri.map((k) => d[k]));
      const rough = 1 - (c[0][3] + c[2][3]) / 2;
      if (rough > 0.02) { // every small face stands differently to the light
        const [p, q, r] = tri.map((k) => c[k]), ux = q[0] - p[0], uy = q[1] - p[1], uz = q[2] - p[2], vx = r[0] - p[0], vy = r[1] - p[1], vz = r[2] - p[2];
        let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1, s = nz > 0 ? -1 : 1; [nx, ny, nz] = [nx, ny, nz].map((w) => (w / l) * s);
        const sun = -0.8 * nx + 0.5 * ny - 0.2 * nz; void n;
        fill(ctx, poly(tri.map((k) => d[k])), sun > 0.3 ? rgba('#fff3cf', 0.55 * sun * rough) : rgba(sun > -0.1 ? '#c9a09a' : '#8b6a98', clamp((0.34 + 0.42 * (0.3 - sun)) * rough))); // cream, rose and mauve: it stays paper
        if (rough > 0.3) line(ctx, [d[tri[0]], d[tri[2]]].map((v) => v.slice(0, 2)), sun > 0 ? '#fff8e0' : '#7a5a8c', 1.6, { a: 0.4 * rough });
      }
    }
  }
}
/** Shade that lies over bright paper: multiplied, so ink and paper stay what they are. stops from the light side to the dark side */
export function paperShade(ctx, shape, [x0, y0, x1, y1], stops, a = 1) {
  if (a <= 0) return;
  ctx.save();
  ctx.beginPath(); shape(ctx); ctx.clip();
  ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= a;
  ctx.fillStyle = grad(ctx, x0, y0, x1, y1, ...stops);
  ctx.fillRect(-400, -400, 2720, 1880);
  ctx.restore();
}

// ---------- a wooden sign: hand-painted capitals, lit from the left. (x, y) = its middle, h = height of the board ----------
/** While we fly into a picture: only what lies in the box [x0, y0, x1, y1] is drawn. unseen(x, y, r) = the thing with radius r lies outside */
let BOX = null;
export const only = (box, draw) => { BOX = box; try { draw(); } finally { BOX = null; } };
export const unseen = (x, y, r) => BOX !== null && (x + r < BOX[0] || x - r > BOX[2] || y + r < BOX[1] || y - r > BOX[3]);
const PLANK = { fill: '#c98a62', lit: '#ffe1a6', shade: '#54305f', ink: '#1c1140', line: '#8b5358' };
const FROST = { fill: '#2f7f9f', lit: '#c4f6ff', shade: '#133c6e', ink: '#e9fdff', line: '#1f5f86' };
export function sign(ctx, x, y, h, text, { r = 0, cold = false, bright = 0, pad = 0.55, ropes = null, u = 1 } = {}) {
  const cap = h * 0.44, w = (hwW(text, cap) + 2 * pad * h) * u, m = cold ? FROST : PLANK;
  if (u <= 0.02 || unseen(x, y, w * 0.62)) return w;
  if (ropes) for (const k of [-0.36, 0.36]) { const low = [x + k * w * Math.cos(r) + 0.45 * h * Math.sin(r), y - 0.45 * h + k * w * Math.sin(r)]; if (low[1] > ropes[1] + 2) line(ctx, [[ropes[0] + 0.3 * k * w, ropes[1]], low], cold ? '#6fd3ea' : '#7a4a58', h * 0.05); } // a rope only hangs
  ctx.save();
  ctx.translate(x, y); ctx.rotate(r);
  const board = poly([[-w / 2, -h * 0.47], [w / 2 - h * 0.1, -h * 0.5], [w / 2, -h * 0.36], [w / 2 - h * 0.03, h * 0.5], [-w / 2 + h * 0.08, h * 0.48], [-w / 2 - h * 0.02, h * 0.3]]);
  solid(ctx, board, { fill: mixc(m.fill, m.lit, 0.35 * bright), light: [-1, -0.2], lit: m.lit, litW: w * (0.3 + 0.3 * bright), litA: 0.9, shade: m.shade, shadeW: w * 0.36, shadeA: 0.85 - 0.45 * bright, inside: () => {
    for (const v of [-0.22, 0.12, 0.3]) line(ctx, [[-w / 2, h * v], [w * 0.1, h * (v + 0.03)], [w / 2, h * (v - 0.02)]], m.line, h * 0.02, { a: 0.45 });
  } });
  const letters = () => hw(ctx, text, -hwW(text, cap) / 2, cap / 2, cap, 1, { col: m.ink, w: 0.15 });
  if (u > 0.98) letters(); else clipTo(ctx, board, letters); // while the board opens, the writing opens with it
  ctx.restore();
  return w;
}
// ---------- a tree that grows. Trunk along `way`, branches at their heights, leaves in soft clouds; `grown` 0…1 ----------
const LEAFGOLD = [{ fill: '#3b3a72', lit: '#ffc98a', shade: '#1a1648' }, { fill: '#4a3f7c', lit: '#ffd79a', shade: '#211a50' }];
const LEAFCYAN = [{ fill: '#1f6d96', lit: '#aef2ff', shade: '#0f2f66' }, { fill: '#2a83a8', lit: '#c9faff', shade: '#123a72' }];
const pointOn = (way, u) => { const n = way.length - 1, i = Math.min(n - 1, Math.floor(u * n)), k = u * n - i; return [lerp(way[i][0], way[i + 1][0], k), lerp(way[i][1], way[i + 1][1], k)]; };
export function tree(ctx, C, t, { way, wide, limbs, grown, cold = false, light = [-1, -0.15], seed = 0 }) {
  if (grown <= 0) return [];
  const z = C.z, dense = curveOpen(way, 10), upTo = Math.max(2, Math.ceil(grown * (dense.length - 1)) + 1), part = dense.slice(0, upTo), leaf = cold ? LEAFCYAN : LEAFGOLD;
  part[part.length - 1] = pointOn(dense, grown);
  const bark = cold ? { fill: '#1d5f8a', lit: '#9ceeff', shade: '#0e2a5e' } : { fill: '#4a2f58', lit: '#ffbf80', shade: '#1b1138' };
  const thick = (u) => lerp(wide[0], wide[1], u) * z * (0.35 + 0.65 * Math.min(1, (grown - u) * 5 + 0.1));
  const heads = [];
  const cloud = (x, y, r, i) => { // a head of leaves: three soft balls that breathe
    if (r < 4 || unseen(x, y, 1.5 * r)) return;
    const m = leaf[i % 2], sw = 0.03 * r * Math.sin(t * 1.3 + i * 2);
    for (const [k, [a, b, s]] of [[-0.55, 0.12, 0.66], [0.5, 0.2, 0.6], [0, -0.22, 0.86]].entries()) {
      const pts = Array.from({ length: 9 }, (_, j) => { const w = (j / 9) * TAU, q = 1 + 0.16 * (rn(seed + i * 31 + k * 11 + j) - 0.5) + 0.02 * Math.sin(t * 2 + j * 2 + i); return [x + sw + (a + Math.cos(w) * s * q) * r, y + (b + Math.sin(w) * s * 0.82 * q) * r]; });
      solid(ctx, blob(pts, 0.95), { fill: m.fill, light, lit: m.lit, litW: 0.34 * r, shade: m.shade, shadeW: 0.95 * r });
    }
  };
  // branches behind the trunk
  const out = [];
  limbs.forEach((b, i) => {
    const u = b.u ?? clamp((grown - b.at) / 0.16); if (u <= 0) return; // u: how far this branch has come, if it grows by its own clock
    const root = pointOn(dense, b.at), e = E.back(u), end = [root[0] + b.to[0] * e, root[1] + b.to[1] * e], mid = [root[0] + b.to[0] * 0.5 * e, root[1] + b.to[1] * 0.2 * e];
    const sh = limb(C.m([root, mid, end]), [thick(b.at) * 0.62, thick(b.at) * 0.42, 5 * z], { n: 14 });
    solid(ctx, sh, { fill: bark.fill, light, lit: bark.lit, litW: 7 * z, shade: bark.shade, shadeW: 14 * z });
    out.push({ ...b, end, u, i });
  });
  const P2 = C.m(part), sizes = part.map((_, i) => thick(i / (dense.length - 1)));
  const trunk = limb(P2, sizes.length > 1 ? sizes : [sizes[0], sizes[0]], { n: Math.min(60, P2.length * 2), k: 0.4 });
  solid(ctx, trunk, { fill: bark.fill, light, lit: bark.lit, litW: 15 * z, shade: bark.shade, shadeW: 34 * z });
  for (const o of out) for (const [n, l] of (o.leaves ?? []).entries()) { const [x, y] = C.p(o.end[0] + l[0], o.end[1] + l[1]); cloud(x, y, l[2] * z * E.back(clamp(o.u * 1.4 - 0.15 * n)), o.i * 3 + n); }
  const top = part[part.length - 1], [tx, ty] = C.p(...top);
  cloud(tx, ty, (cold ? 118 : 108) * z * clamp(0.18 + grown * 1.05), 77);
  heads.push(top);
  return out;
}
/** Tufts of grass right in front of the lens, dark */
export function grassFront(ctx, t, y, n, { col = '#120a30', high = 150, seed = 0, x0 = -80, x1 = 2000 } = {}) {
  ctx.save(); ctx.fillStyle = col; ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const x = lerp(x0, x1, (i + rn(i + seed)) / n), h = high * (0.4 + rn(i * 3 + seed) * 0.9), lean = (rn(i * 7 + seed) - 0.4) * 70 + 9 * Math.sin(t * 1.4 + i * 0.7), w = 7 + 9 * rn(i * 5 + seed);
    ctx.moveTo(x - w, y + 60); ctx.quadraticCurveTo(x + lean * 0.3, y - h * 0.5, x + lean, y - h); ctx.quadraticCurveTo(x + lean * 0.3 + w, y - h * 0.45, x + w, y + 60);
  }
  ctx.rect(x0 - 400, y + 30, x1 - x0 + 800, 700);
  ctx.fill(); ctx.restore();
}

// =====================================================================================================================
// CLOTH AS A LANDSCAPE: draw() paints light itself (black = deep shade, white = full sun) at half size, and the grain
// decides for every pixel which colour of the ramp it takes. For waving sheets, towels from above and heaps of coins.
// =====================================================================================================================
const MAPW = 960, MAPH = 540;
const mapNoise = (() => { const r = prng(90118); return Uint8Array.from({ length: 65536 }, () => 255 * clamp((r() - 0.5) * 1.18 + 0.5)); })();
let lightCanvas = null;
const ramps = new Map();
const rampOf = (colours) => { const key = colours.join(); let q = ramps.get(key); if (!q) { q = Uint32Array.from(colours, (c) => { const [r, g, b] = c.match(/\w\w/g).map((h) => parseInt(h, 16)); return (b << 16) | (g << 8) | r; }); ramps.set(key, q); } return q; };
/** box = the part of the picture that is painted: [x0, y0, x1, y1]. other = a second ramp for all that is painted with full blue (see inkOf) */
export function lightMap(ctx, colours, draw, { box = [0, 0, 1920, 1080], other = null } = {}) {
  lightCanvas ??= canvas(MAPW, MAPH);
  const [cv, g] = lightCanvas, x0 = Math.max(0, Math.floor(box[0] / 2)), y0 = Math.max(0, Math.floor(box[1] / 2)), x1 = Math.min(MAPW, Math.ceil(box[2] / 2)), y1 = Math.min(MAPH, Math.ceil(box[3] / 2)), w = x1 - x0, h = y1 - y0;
  if (w <= 0 || h <= 0) return;
  g.save(); g.clearRect(0, 0, MAPW, MAPH); g.beginPath(); g.rect(x0, y0, w, h); g.clip(); g.scale(0.5, 0.5); draw(g); g.restore();
  const im = g.getImageData(x0, y0, w, h), d = new Uint32Array(im.data.buffer), ramp = rampOf(colours), n = ramp.length, m = n - 1, second = other ? rampOf(other) : null;
  for (let y = 0, i = 0; y < h; y++) { const row = ((y + y0) & 255) << 8; for (let x = 0; x < w; x++, i++) { const p = d[i], a = p >>> 24; if (a === 0) continue; let k = ((p & 255) * m + mapNoise[row | ((x + x0) & 255)]) / 255 | 0; if (k > m) k = m; d[i] = ((a << 24) | (second && ((p >>> 16) & 255) > 127 ? second[k] : ramp[k])) >>> 0; } }
  g.clearRect(0, 0, MAPW, MAPH); // forgets the strokes, or they would all be painted a second time
  g.putImageData(im, x0, y0);
  ctx.drawImage(cv, x0, y0, w, h, x0 * 2, y0 * 2, w * 2, h * 2);
}
const grey = (v) => { const g = Math.round(255 * clamp(v)); return `rgb(${g},${g},${g})`; };
/** light v on something of the first or (second = true) of the second colour; only inside a lightMap with two ramps */
export const inkOf = (v, second) => { const g = Math.round(255 * clamp(v)); return `rgb(${g},${g},${second ? 255 : 0})`; };
/**
 * A cloth over the ground x0 … x1, z0 … z1 (metres), its height above `floor` is h(x, z), light(x, z, n) = 0 … 1.
 * Painted from far to near in strips, so that a wave hides what lies behind it. Only for use inside lightMap.
 */
export function relief(g, V, { x0, x1, z0, z1, floor = 0, h, light, nx = 46, nz = 64, near = 1.9, hem = null }) {
  const e = 0.012, row = (v) => { const z = lerp(z0, z1, v); return Array.from({ length: nx + 1 }, (_, i) => { const x = lerp(x0, x1, i / nx), y = h(x, z), n = unitOf([-(h(x + e, z) - y) / e, 1, -(h(x, z + e) - y) / e]); return { p: V.p(x, floor + y, z), v: light(x, z, n, y) }; }); };
  let far = row(1);
  for (let j = nz - 1; j >= 0; j--) {
    const goal = row((j / nz) ** near), from = far, tall = Math.max(...goal.map((q, i) => Math.abs(q.p[1] - from[i].p[1]))), cuts = Math.min(8, Math.max(1, Math.round(tall / 12)));
    for (let c = 1; c <= cuts; c++) { const next = c === cuts ? goal : goal.map((q, i) => ({ p: [lerp(from[i].p[0], q.p[0], c / cuts), lerp(from[i].p[1], q.p[1], c / cuts)], v: lerp(from[i].v, q.v, c / cuts) }));
    const a = next[0].p[0], b = next[nx].p[0], style = g.createLinearGradient(a, 0, b, 0);
    let last = 0; next.forEach((q, i) => { last = Math.max(last, clamp((q.p[0] - a) / (b - a || 1))); style.addColorStop(last, grey((q.v + far[i].v) / 2)); });
    g.beginPath(); far.forEach((q, i) => (i ? g.lineTo(q.p[0], q.p[1] - 1) : g.moveTo(q.p[0], q.p[1] - 1))); for (let i = nx; i >= 0; i--) g.lineTo(next[i].p[0], next[i].p[1] + 2.5); g.closePath(); g.fillStyle = style; g.fill();
    far = next; }
  }
  // the end that hangs over the edge towards us
  if (hem) { const n = 40, top = Array.from({ length: n + 1 }, (_, i) => { const x = lerp(x0, x1, i / n); return { x, y: floor + h(x, z0) }; }), a = V.p(x0, floor, z0), b = V.p(x1, floor, z0), style = g.createLinearGradient(a[0], 0, b[0], 0); for (let i = 0; i <= 80; i++) style.addColorStop(i / 80, grey(hem.light(lerp(x0, x1, i / 80)))); g.beginPath(); top.forEach(({ x, y }, i) => { const q = V.p(x, y, z0); if (i) g.lineTo(q[0], q[1] - 2); else g.moveTo(q[0], q[1] - 2); }); top.slice().reverse().forEach(({ x, y }) => { const q = V.p(x, y - hem.drop(x), z0); g.lineTo(q[0], q[1]); }); g.closePath(); g.fillStyle = style; g.fill(); }
}
export const SHEETS = ['#1d1650', '#33296f', '#51438f', '#7c68ac', '#b28db4', '#e8ae9c', '#ffd49a', '#fff0c6'];

// ---------- you make your bed: from the side, bent far over it, both hands on the cloth, the phone wedged between ear and shoulder ----------
const COAT13 = { fill: '#d9962f', lit: '#ffe08c', shade: '#6a3c4c', line: '#7c4640' }, SKIN13 = { fill: K.SKIN.you.fill, lit: K.SKIN.you.lit, shade: '#94504a' }, HAIR13 = { fill: '#1e1a5a', lit: '#9a88cc', shade: '#0b0832' };
/** An arm in space: from the shoulder to the wrist, the elbow gives way towards `out`. Too far away = the arm gets a little longer instead of tearing off */
const elbowOf = (S, W, out, UP, FORE) => { const way = minus(W, S), far = Math.hypot(...way), stretch = Math.max(1, far / (UP + FORE - 0.004)), d = Math.max(0.16, far / stretch), along = (UP * UP - FORE * FORE + d * d) / (2 * d), bow = Math.sqrt(Math.max(0, UP * UP - along * along)), dir = unitOf(way), o = dot(out, dir), side = unitOf(out.map((v, i) => v - o * dir[i])); return S.map((v, i) => v + (dir[i] * along + side[i] * bow) * stretch); };
/** A hand that lies on a cloth, joint by joint in space. [x, y, z] = middle of the palm on the cloth, a = which way the fingers point in the plan (0 = to the left), thumb 1 = its thumb lies away from us, −1 = towards us */
function handOnCloth(ctx, V, [x, y, z], a, thumb, { size = 1.25, skin = SKIN13, light = [-0.8, -0.8], press = 1, wrist = null } = {}) {
  const F = [-Math.cos(a), Math.sin(a)], S = [Math.sin(a), Math.cos(a)], tip = 0.05 * (1 - press), q = (f, s, h) => V.p(x + (F[0] * f + S[0] * s) * size, y + (h + 0.42 * s) * size, z + (F[1] * f + S[1] * s) * size), xy = (f, s, h) => q(f, s, h).slice(0, 2), k = q(0, 0, 0.02)[2] * size;
  const part = (pts, r) => solid(ctx, limb(pts, r.map((v) => v * k), { n: 14 }), { ...skin, light, litW: r[0] * 0.8 * k, shadeW: r[0] * 1.15 * k });
  fill(ctx, blob([xy(-0.05, -0.05, -0.004), xy(0.06, -0.075, -0.004), xy(0.135, -0.062, -0.004), xy(0.13, 0.03, -0.004), xy(0.02, 0.05, -0.004)].map(([u, v]) => [u + 0.02 * k, v + 0.006 * k]), 0.9), 'rgba(24,12,66,.5)');
  const thumbNow = () => part([xy(-0.02, thumb * 0.03, 0.02), xy(0.026, thumb * 0.064, 0.016), xy(0.064, thumb * 0.076, 0.008 - tip)], [0.016, 0.0135, 0.0105]);
  if (thumb > 0) thumbNow();
  const fingers = [[0.032, 0.076, 0.2], [0.0105, 0.086, 0.05], [-0.011, 0.079, -0.1], [-0.031, 0.061, -0.28]].map(([s, l, w]) => [thumb * s, l, thumb * w]).sort((m, n) => n[0] - m[0]); // the far ones first
  for (const [s, l, w] of fingers) part([xy(0.036, s, 0.026), xy(0.05 + l * 0.52 * Math.cos(w), s + l * 0.52 * Math.sin(w), 0.024 - tip * 0.4), xy(0.05 + l * Math.cos(w), s + l * Math.sin(w), 0.008 - tip)], [0.0125, 0.0115, 0.0092]);
  // the back of the hand runs into the wrist, the wrist into the sleeve
  const [w0, w1] = wrist ? wrist.map((v) => { const p = V.p(...v); return [p[0], p[1]]; }) : [xy(-0.08, 0, 0.05), xy(-0.12, 0, 0.09)], n = Math.atan2(w1[1] - w0[1], w1[0] - w0[0]) + Math.PI / 2, rw = 0.027 * k, side = (p, v) => [p[0] + Math.cos(n) * rw * v, p[1] + Math.sin(n) * rw * v];
  solid(ctx, blob([side(w1, 1), side(w0, 1), xy(-0.03, -0.034, 0.014), xy(0.044, -0.045, 0.014), xy(0.064, -0.012, 0.03), xy(0.056, 0.03, 0.036), xy(-0.012, 0.036, 0.044), side(w0, -1), side(w1, -1)], 0.85), { ...skin, light, litW: 0.026 * k, shadeW: 0.032 * k });
  if (thumb < 0) thumbNow();
}
/**
 * V = the camera, at = [x, z] = where you stand (you look to the left), hands = the near and the far palm in space, lean = how far the back is bent (0 upright, 1.1 far over the bed), nod 0…1 the head sinks,
 * lift 0…1 = shoulder at the phone, call 0…1 = somebody talks, light = towards the window
 */
export function youMakingBed(ctx, V, t, { at: [X, Z], hands, lean = 0.95, nod = 0, lift = 1, call = 0, light = [-1, -0.55], press = [1, 1] } = {}) {
  const U1 = 0.0178, breathe = 0.5 * Math.sin(t * 1.9), H = [X + 0.05 * lean, 0.9 - 0.03 * lean], sn = Math.sin(lean), cs = Math.cos(lean), k = V.p(X, 1, Z)[2] * U1;
  // units of the kit (100 = your height): f forward, d down, from the hip · s along the back, b out of the back
  const W3 = (f, d, dz = 0) => [H[0] - f * U1, H[1] - d * U1, Z + dz], w2 = (f, d, dz = 0) => V.p(...W3(f, d, dz)).slice(0, 2), along = (s, b) => [s * sn - b * cs, -s * cs - b * sn], P3 = (s, b, dz = 0) => W3(...along(s, b), dz), p2 = (s, b, dz = 0) => V.p(...P3(s, b, dz)).slice(0, 2);
  const mat = { ...COAT13, light }, dim = { fill: mixc(COAT13.fill, COAT13.shade, 0.5), lit: mixc(COAT13.lit, COAT13.fill, 0.5), shade: mixc(COAT13.shade, '#1d1650', 0.4), light };
  // legs and shoes: the bed hides most of them
  for (const [dz, col, f] of [[0.05, '#0d1238', 3], [-0.05, '#17205a', -2]]) { solid(ctx, limb([w2(-1, 15, dz), w2(1 + f * 0.5, 26, dz), w2(f - 1.5, 47, dz)], [5 * k, 4.6 * k, 3.8 * k], { capB: 0.4 }), { fill: col, light, lit: '#4458a8', litW: 2.6 * k, shade: '#070b28', shadeW: 5 * k }); const a = w2(f, 49, dz); solid(ctx, blob([[-5, -3], [-3, -5], [2, -4.4], [8, -1], [9.6, 2.4, 1], [-5, 2.4, 1]].map(([u, v, c]) => [a[0] - u * k, a[1] + v * k, ...(c ? [1] : [])]), 0.8), { fill: '#0a0e30', light, lit: '#38488e', litW: 2 * k, shade: '#04061a', shadeW: 3 * k }); }
  // arms
  const arm = (i, dz, m, up) => { const S = P3(27.4 + up * 2.6, -1.4 + up * 1.2, dz), h = hands[i], W = [h[0] + 0.082, h[1] + 0.05, h[2] + (i ? -0.004 : 0.01)], E3 = elbowOf(S, W, [0.75, 0.25, i ? 0.5 : -0.6], 0.31, 0.27), [a, e, w] = [S, E3, W].map((v) => V.p(...v)), up1 = W.map((v, j) => lerp(v, E3[j], 0.24)); return { a, e, w, m, h, wrist: [W, up1] }; };
  const sleeve = ({ a, e, w, m }, near) => {
    const [A, B, C] = [a, e, w].map((v) => v.slice(0, 2)), mid = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)], cuff = mid(B, C, 0.93), r = 0.066 * e[2], cloth = limb([A, B, cuff], [0.078 * a[2], r, 0.057 * w[2]], { n: 26, k: 0.55, capB: 0.1 });
    solid(ctx, cloth, { ...m, litW: 0.04 * k / U1, shadeW: 0.07 * k / U1 });
    const across = (u, over = 1) => { const p = mid(B, C, u), n = Math.atan2(C[1] - B[1], C[0] - B[0]) + Math.PI / 2, q = 0.058 * w[2] * over; return [[p[0] - Math.cos(n) * q, p[1] - Math.sin(n) * q], [p[0] + Math.cos(n) * q, p[1] + Math.sin(n) * q]]; };
    clipTo(ctx, cloth, () => {
      line(ctx, across(0.76), COAT13.line, 0.008 * k / U1, { a: 0.7 }); line(ctx, across(0.8), COAT13.lit, 0.005 * k / U1, { a: near ? 0.55 : 0.25 });
      // the bend of the elbow: two folds that start on its inner side, the cloth between them in shade
      const d1 = unitOf([B[0] - A[0], B[1] - A[1], 0]), d2 = unitOf([C[0] - B[0], C[1] - B[1], 0]), inn = unitOf([d2[0] - d1[0], d2[1] - d1[1], 0]), at3 = (u, v) => [B[0] + inn[0] * r * u + d2[0] * r * v, B[1] + inn[1] * r * u + d2[1] * r * v];
      const s0 = at3(1.1, 0); K.speckR(ctx, s0[0], s0[1], 0, r * 1.05, COAT13.shade, near ? 0.55 : 0.4, { soft: 0.8, grain: 0.4 });
      for (const [u0, v0, u1, v1] of [[1.05, -0.35, -0.2, -0.85], [1.05, 0.3, -0.05, 0.62]]) line(ctx, curveOpen([at3(u0, v0), at3(lerp(u0, u1, 0.5), lerp(v0, v1, 0.5) + 0.08), at3(u1, v1)], 7), COAT13.line, 0.007 * k / U1, { a: near ? 0.55 : 0.35 });
    });
  };
  const far = arm(1, 0.17, dim, 0), near = arm(0, -0.19, mat, lift);
  handOnCloth(ctx, V, far.h, 0.12, -1, { light: [-0.8, -0.8], press: press[1], wrist: far.wrist, skin: { fill: mixc(SKIN13.fill, SKIN13.shade, 0.3), lit: SKIN13.lit, shade: SKIN13.shade } }); sleeve(far, false);
  // the coat: one piece from the collar over the round back down to the hem
  const trunk = blob([p2(33.4, 3), p2(27, 8.2), p2(16, 10.8 + breathe * 0.4), p2(5, 10.8), w2(-11.6, -1.5), w2(-13, 9), w2(-12.4, 23.5).concat(1), w2(0, 25.6), w2(11.4, 22.6).concat(1), w2(10.4, 11), p2(5.6, -8.8), p2(14, -9.4 + breathe * 0.3), p2(23, -8.4), p2(31.6, -4.4)], 0.95);
  solid(ctx, trunk, { ...mat, litW: 5 * k, shadeW: 15 * k });
  clipTo(ctx, trunk, () => { const a = w2(6, 26), b = p2(12, 3); speck(ctx, a[0], a[1], b[0], b[1], '#46264c', 0.9); const c = p2(20, -10), d = p2(20, 1); speck(ctx, c[0], c[1], d[0], d[1], '#5b3350', 0.75);
    for (const [q0, q1, q2] of [[p2(6, -9), p2(6.5, -3), p2(9, 2)], [p2(3.6, -9), p2(2.4, -2.6), p2(3, 4)], [w2(9, 8), w2(4, 7), w2(-1, 9)]]) line(ctx, curveOpen([q0, q1, q2], 7), COAT13.line, 0.5 * k, { a: 0.6 }); line(ctx, curveOpen([w2(-12, 21), w2(0, 23.2), w2(11, 20.4)], 8), COAT13.line, 0.42 * k, { a: 0.55 }); });
  // the head hangs, sinks to the shoulder and holds the phone there. round = its hair as in the whole film, only still in the shape of the pillow
  const turn = 0.7 * lean + 0.3 * nod + 0.012 * Math.sin(t * 1.4), N3 = P3(33, -0.6), hs = 1.08, C2 = (() => { const a = lean + 0.1 + 0.16 * nod, r = 11.2 - 1.8 * lift; const [f, d] = along(33, -0.6); return w2(f + r * Math.sin(a) - 1.2 * lift, d - r * Math.cos(a) + 1.2 * lift + 1.4 * nod); })(), M = (pts) => xf(pts, { x: C2[0], y: C2[1], s: k * hs, r: -turn, flip: -1 }), at2 = (a, b) => M([[a, b]])[0].slice(0, 2);
  const nk = V.p(...N3).slice(0, 2); solid(ctx, limb([p2(31, -0.4), [lerp(nk[0], C2[0], 0.75), lerp(nk[1], C2[1], 0.75) + 1.2 * k]], [4.2 * k, 3.7 * k]), { ...SKIN13, light, litW: 1.6 * k, shadeW: 4 * k });
  const hood = blob([p2(26.5, 3), p2(27.4, 9.4), p2(32.6, 9.8), p2(36.4, 5.6), p2(35.6, 0.8), p2(31.4, -1)], 0.95); solid(ctx, hood, { ...mat, fill: '#e6a63a', litW: 2.6 * k, shadeW: 5 * k });
  solid(ctx, blob(M([[-1, -7.4], [4.8, -6.4], [7, -2.6], [7.3, -0.2], [8.7, 1.7], [7.5, 2.7], [7.1, 5], [5, 7.3], [1, 7.4], [-2, 4]]), 0.9), { ...SKIN13, light, litW: 2.6 * k, shadeW: 4.4 * k });
  const w = 0.5 * Math.sin(t * 2.6), hair = blob(M([[5.8, -6.4], [1.6, -8.6], [-4.6, -7.5], [-8.1, -2.6], [-7.8, 2.6], [-5.4, 6.2], [-2, 7], [-0.8, 3.4], [0.8, 0.4], [3.6, -2.8]]), 0.95);
  for (const [deg, len, out] of [[-104, 2.6, 1.0], [-136, 3.6, 1.7], [-166, 3.1, 1.3], [-196, 2.4, 0.9]]) { const g = (deg * Math.PI) / 180, o = [Math.cos(g), Math.sin(g)], b = [Math.sin(g), -Math.cos(g)], v = (r, u) => [o[0] * r + b[0] * u, o[1] * r + b[1] * u]; fill(ctx, blob(M([v(7.2, -2.4), v(8.4, -0.8), [...v(8 + out + 0.3 * w, len), 1], v(7.6, 1.2), v(6.4, 1.4)]), 0.85), HAIR13.fill); }
  solid(ctx, hair, { ...HAIR13, light, litW: 3 * k, shadeW: 6 * k }); clipTo(ctx, hair, () => { for (let i = 0; i < 9; i++) { const u = i / 8; line(ctx, curveOpen(M([[4.6 - 2.4 * u, -6.6 + 5 * u], [-1.6 - 1.6 * u, -6.4 + 7.4 * u], [-6.2 + 0.6 * u, -3.4 + 8.6 * u]]), 7), i % 2 ? '#4c449a' : HAIR13.shade, 0.3 * k, { a: 0.6 }); } });
  // the phone: its lit side lies on the cheek, its back looks at us
  const pc = at2(1.2, 2.6), pa = Math.atan2(at2(1.2 + 0.2, 2.6 + 1)[1] - pc[1], at2(1.2 + 0.2, 2.6 + 1)[0] - pc[0]) - Math.PI / 2 + 0.02 * Math.sin(t * 2.2);
  wash(ctx, pc[0], pc[1], 21 * k, '#4cc8ee', 0.55 * (0.65 + 0.35 * call));
  ctx.save(); ctx.translate(pc[0], pc[1]); ctx.rotate(pa); fill(ctx, rrect(-3.8 * k, -5.9 * k, 6 * k, 11.8 * k, 1.05 * k), '#c9f6ff'); solid(ctx, rrect(-2.9 * k, -5.9 * k, 5.9 * k, 11.8 * k, 1.05 * k), { fill: '#a3adf0', light: [-1, -0.5], lit: '#f1f4ff', litW: 1.2 * k, shade: '#5457b0', shadeW: 2.6 * k }); fill(ctx, rrect(-2.2 * k, -5.2 * k, 2.3 * k, 3.5 * k, 0.65 * k), '#7d82d2'); for (const y of [-4.4, -2.75]) fill(ctx, circ(-1.05 * k, y * k, 0.62 * k), '#14123e'); ctx.restore();
  // the near arm: its shoulder is up at the phone and holds it from below
  handOnCloth(ctx, V, near.h, -0.1, 1, { press: press[0], wrist: near.wrist }); sleeve(near, true);
  { const [x0, y0] = near.a, r = 0.15 * near.a[2]; clipTo(ctx, limb([near.a, near.e].map((v) => v.slice(0, 2)), [0.078 * near.a[2], 0.068 * near.e[2]], { n: 18 }), () => { const g = p2(24, 3); ctx.fillStyle = grad(ctx, g[0], g[1], lerp(x0, near.e[0], 0.42), lerp(y0, near.e[1], 0.42), rgba(COAT13.fill, 0.95), [0.35, rgba(COAT13.fill, 0.7)], [1, rgba(COAT13.fill, 0)]); ctx.fillRect(x0 - r, y0 - r, 2 * r, 2 * r); }); }
  // somebody talks
  const m0 = at2(4.6, 5.4); for (let i = 0; i < 3; i++) { const u = (t * 1.1 + i / 3) % 1, r = (6.4 + 8.6 * u) * k; ctx.save(); ctx.globalAlpha *= call * Math.sin(Math.PI * u) * 0.85; ctx.beginPath(); ctx.strokeStyle = '#a5e6fa'; ctx.lineWidth = 0.72 * k; ctx.lineCap = 'round'; ctx.arc(m0[0], m0[1], r, 2.86, 3.72); ctx.stroke(); ctx.restore(); }
}

/**
 * A near arm in the side view that ends in a hand with a pen, seen from its thumb side: thumb and curled index finger hold it, two more fingers stand behind them.
 * sh, el, wr = shoulder, elbow, wrist on the picture, k = px per body unit (100 = the standing height), dir = the way he looks (1 right, −1 left),
 * pen = { a: direction from its tip up the shaft, at: how far from the tip it is held (body units), s: size }, cloth and skin = colours
 */
export function penArm(ctx, sh, el, wr, k, { dir = -1, pen, cloth, skin, light = [-1, -0.35], rim = '#ffd9a6' }) {
  const f = unitOf([wr[0] - el[0], wr[1] - el[1], 0]), b = [-dir * f[1], dir * f[0]], T = (u, v) => [wr[0] + (f[0] * u + b[0] * v) * k, wr[1] + (f[1] * u + b[1] * v) * k], TT = (pts) => pts.map(([u, v, c]) => (c ? [...T(u, v), 1] : T(u, v)));
  const paint = (sh2, m, w = 1) => solid(ctx, sh2, { fill: m.fill, light, lit: m.lit, litW: 1.5 * k * w, litA: 0.85, shade: m.shade, shadeW: 2 * k * w, shadeA: 0.9, soft: 0.8, grain: 0.3, rim, rimW: Math.max(1, 0.22 * k), rimA: 0.7 }), finger = (pts, r, m, w = 0.6) => paint(limb(TT(pts), r.map((v) => v * k), { n: 12, k: 0.9 }), m, w);
  const far = { fill: mixc(skin.fill, skin.shade, 0.38), lit: mixc(skin.lit, skin.fill, 0.35), shade: skin.shade }, crease = mixc(skin.shade, '#2a1448', 0.35);
  // the fingers behind: ring and middle finger, bent the same way, a little higher and further out
  finger([[4.2, 2.5], [7.6, 3.5], [9.5, 1.5], [8.6, -0.8]], [1.2, 1.1, 0.95, 0.75], far);
  finger([[4.6, 2.2], [8.7, 2.5], [10.3, 0.4], [9.2, -1.6]], [1.3, 1.18, 1.02, 0.8], far);
  // wrist and back of the hand
  const palm = blob(TT([[-3, 1.7], [0.2, 1.75], [3, 2.7], [5.6, 3.1], [6.7, 2], [6, -0.4], [4, -1.9], [1.8, -2.5], [-0.4, -1.8], [-3, -1.7]]), 0.95); paint(palm, skin, 1.2);
  if (pen) { const g = T(8.1, -1.7); K.pen(ctx, g[0] - Math.cos(pen.a) * pen.at * k, g[1] - Math.sin(pen.a) * pen.at * k, pen.s * k, pen.a, { light: [-1, -0.4] }); }
  finger([[4.6, 1.7], [8.2, 1.3], [9.3, -0.7], [7.9, -2.1]], [1.42, 1.26, 1.08, 0.84], skin); // the index finger curls over the pen
  finger([[1.4, -1.2], [4.3, -2.3], [6.4, -2.6], [8.2, -2.2]], [1.75, 1.42, 1.2, 0.92], skin, 0.7); // the thumb from below
  for (const q of [[[5.1, 0.7], [4.3, 0.1], [3.2, -0.1]], [[8.9, 1.2], [8.6, 0.5], [8.7, -0.1]]]) line(ctx, curveOpen(TT(q), 7), crease, 0.2 * k, { a: 0.6 });
  { const n = TT([[7.7, -2.9], [8.7, -2.75], [8.75, -2.1], [7.8, -2.1]]); fill(ctx, blob(n, 0.9), rgba(mixc(skin.lit, '#ffffff', 0.25), 0.75)); } // its nail
  // the sleeve in one piece, round at the elbow, with a cuff and the folds of the bend
  const mid = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)], end = mid(el, wr, 0.95), R = [4.7, 4.5, 3.15], sleeve = limb([sh, el, end], R.map((v) => v * k), { n: 26, k: 0.6, capB: 0.12 });
  solid(ctx, sleeve, { fill: cloth.fill, light, lit: cloth.lit, litW: 3.4 * k, litA: 0.75, shade: cloth.shade, shadeW: 5 * k, shadeA: 0.9, soft: 0.85, grain: 0.3, rim, rimW: Math.max(1, 0.4 * k), rimA: 0.8 });
  clipTo(ctx, sleeve, () => {
    const across = (u) => { const c = mid(el, wr, u); return [[c[0] + b[0] * 4 * k, c[1] + b[1] * 4 * k], [c[0] - b[0] * 4 * k, c[1] - b[1] * 4 * k]]; };
    line(ctx, across(0.78), cloth.dark, 0.34 * k, { a: 0.75 }); line(ctx, across(0.805), cloth.lit, 0.2 * k, { a: 0.5 });
    const d1 = unitOf([el[0] - sh[0], el[1] - sh[1], 0]), inn = unitOf([f[0] - d1[0], f[1] - d1[1], 0]), crook = Math.min(15, 4.2 / Math.max(0.2, Math.sqrt((1 + d1[0] * f[0] + d1[1] * f[1]) / 2) < 0.999 ? Math.sin(Math.acos(clamp(-(d1[0] * f[0] + d1[1] * f[1]), -1, 1)) / 2) : 1)); // how far the inner corner of the bend lies from the joint
    const out = [-inn[1], inn[0]], at = (u, v) => [el[0] + (inn[0] * (crook - u) + out[0] * v) * k, el[1] + (inn[1] * (crook - u) + out[1] * v) * k], g = at(1, 0);
    K.speckR(ctx, g[0], g[1], 0, 6 * k, cloth.dark, 0.62, { soft: 0.8, grain: 0.35 });
    for (const [[u0, v0], [u1, v1], [u2, v2]] of [[[0.4, 0.3], [3.4, 1.1], [6, 2.9]], [[0.4, 0], [4, -0.2], [7.4, 0.3]], [[0.4, -0.3], [2.8, -1.5], [4.8, -3.2]]]) line(ctx, curveOpen([at(u0, v0), at(u1, v1), at(u2, v2)], 8), cloth.dark, 0.3 * k, { a: 0.6 });
  });
  return { pinch: T(8.1, -1.7) };
}

// =====================================================================================================================
// THE TOWER OF BLANKETS under your bed: folded cloth of everybody before you, older and older the deeper it lies
// =====================================================================================================================
const PX32 = 720, WIDE32 = 1.96, DEEP32 = 1.62;
const PATCHES = ['#d58f7c', '#8f7cc4', '#e2b076', '#5f66b4', '#c59cbc', '#7e8fae', '#b9798e', '#e6c6a0'];
const CLOTHS = { // colour, number of folds, what is woven into it. (0, 0) = upper left corner, w × h in px
  ticking: ['#d9cbe2', 1, (c, w, h) => { for (let x = 10; x < w; x += 58) { line(c, [[x, -9], [x, h + 9]], '#6f78c0', 11); line(c, [[x + 18, -9], [x + 18, h + 9]], '#a99cd0', 4); } for (let x = 150; x < w; x += 290) { fill(c, circ(x, h * 0.5, 13), '#6b5a9c'); fill(c, circ(x - 3, h * 0.5 - 3, 7), '#e9d8e4'); } }],
  patchwork: ['#c59cbc', 2, (c, w, h) => { const s = h / 2; for (let i = 0; i * s < w; i++) for (let j = 0; j < 2; j++) { const col = PATCHES[Math.floor(rn(i * 5 + j * 11 + 3) * 8)], x = i * s, y = j * s; fill(c, rrect(x, y, s, s, 0), col); if ((i + j) % 3 === 0) for (let d = 1; d < 5; d++) line(c, [[x + d * s / 5, y], [x + d * s / 5, y + s]], '#f3dcc0', 4, { a: 0.5 }); if ((i * 2 + j) % 5 === 1) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) fill(c, circ(x + (a + 0.5) * s / 3, y + (b + 0.5) * s / 3, 6), '#f6e0c4'); line(c, [[x + 5, y + 5], [x + s - 5, y + 5], [x + s - 5, y + s - 5]], '#fbe9d2', 2.4, { dash: [9, 7], a: 0.8 }); } }],
  plaid: ['#7a6cc0', 3, (c, w, h) => { for (let x = 30; x < w; x += 150) { c.globalAlpha *= 0.55; fill(c, rrect(x, -5, 54, h + 10, 0), '#e6b67c'); c.globalAlpha /= 0.55; line(c, [[x + 92, -5], [x + 92, h + 5]], '#f7dfb6', 5, { a: 0.8 }); line(c, [[x + 104, -5], [x + 104, h + 5]], '#3d3488', 7, { a: 0.8 }); } for (let y = 12; y < h; y += h / 3) line(c, [[0, y], [w, y]], '#3d3488', 8, { a: 0.55 }); }],
  knit: ['#d9a27a', 2, (c, w, h) => { for (let y = 8; y < h; y += 17) { const p = []; for (let x = 0; x <= w; x += 15) p.push([x, y + ((x / 15) % 2 ? 7 : -7)]); line(c, p, y % 51 < 17 ? '#7a4f86' : '#f2d1a8', 4.4, { a: 0.6 }); } }],
  diamonds: ['#4d4498', 2, (c, w, h) => { const s = h / 2; for (let j = 0; j < 2; j++) for (let x = 0; x < w; x += s * 1.3) { const cy = (j + 0.5) * s; fill(c, poly([[x, cy], [x + s * 0.52, cy - s * 0.42], [x + s * 1.04, cy], [x + s * 0.52, cy + s * 0.42]]), '#eeb583'); fill(c, poly([[x + s * 0.24, cy], [x + s * 0.52, cy - s * 0.22], [x + s * 0.8, cy], [x + s * 0.52, cy + s * 0.22]]), '#8a4f8c'); } }],
  felt: ['#9a6f9e', 2, (c, w, h) => { for (let x = 60; x < w; x += 190) { const y = h * 0.5; line(c, Array.from({ length: 30 }, (_, i) => { const a = i * 0.36, r = 5 + i * 1.55; return [x + r * Math.cos(a), y + r * Math.sin(a) * 0.86]; }), '#f0c79a', 9); fill(c, blob([[x + 74, y - 34], [x + 112, y], [x + 74, y + 34], [x + 88, y]], 0.8), '#f0c79a'); } }],
  weave: ['#cfa676', 2, (c, w, h) => { const s = 34; for (let y = 0, j = 0; y < h; y += s, j++) for (let x = (j % 2) * s - s; x < w; x += 2 * s) { fill(c, rrect(x + 2, y + 3, s * 2 - 4, s * 0.8, 7), '#e6c08c'); line(c, [[x + 6, y + s * 0.42], [x + 2 * s - 8, y + s * 0.42]], '#a87c5c', 3, { a: 0.6 }); } }],
  stripes: ['#b98a9c', 3, (c, w, h) => { for (let x = 0, i = 0; x < w; i++) { const d = 16 + 40 * rn(i * 3 + 2); fill(c, rrect(x, -5, d, h + 10, 0), ['#6a58a8', '#e3b47e', '#a5688a', '#f1d6b0', '#8a86c4'][i % 5]); x += d + 10; } }],
  reeds: ['#b9976c', 3, (c, w, h) => { for (let i = 0; i < 90; i++) { const y = h * rn(i * 7), x = w * rn(i * 13); line(c, [[x, y], [x + 260, y + 6 * (rn(i) - 0.5)]], rn(i * 5) > 0.5 ? '#ddbf8a' : '#7d5f5c', 5, { a: 0.8 }); } for (let x = 40; x < w; x += 130) line(c, [[x, -5], [x + 5, h + 5]], '#6d4f5c', 7); }],
  fur: ['#83606a', 1, (c, w, h) => { for (let i = 0; i < 620; i++) { const x = w * rn(i * 3 + 1), y = h * rn(i * 7 + 5), l = 24 + 26 * rn(i * 11); line(c, [[x, y], [x + 7 * (rn(i * 17) - 0.2), y + l]], ['#a98078', '#5d4258', '#c79c86'][i % 3], 4.6, { a: 0.75 }); } }],
  hide: ['#6c4c62', 1, (c, w, h) => { for (let i = 0; i < 12; i++) fill(c, blob([[w * rn(i * 9) - 60, h * rn(i * 5)], [w * rn(i * 9), h * rn(i * 5) - 34], [w * rn(i * 9) + 80, h * rn(i * 5) + 6], [w * rn(i * 9) + 10, h * rn(i * 5) + 34]], 0.9), i % 2 ? '#8b6a72' : '#523a58'); for (let i = 0; i < 260; i++) { const x = w * rn(i * 3 + 7), y = h * rn(i * 5 + 2); line(c, [[x, y], [x + 3, y + 17]], '#a27c78', 3.4, { a: 0.5 }); } }],
};
// from your mattress downwards: [cloth, height in metres, whose it is]
const FIRST32 = [['ticking', 0.3, 'YOU'], ['patchwork', 0.27, 'YOUR MOTHER'], ['plaid', 0.24, 'HER MOTHER'], ['knit', 0.22, 'HER MOTHER'], ['diamonds', 0.23, 'HER MOTHER'], ['stripes', 0.2, 'HER MOTHER'], ['felt', 0.2, 'HER MOTHER'], ['weave', 0.17, 'HER MOTHER'], ['patchwork', 0.2, 'HER MOTHER'], ['reeds', 0.17, 'HER MOTHER'], ['fur', 0.24, 'HER MOTHER'], ['weave', 0.16, 'HER MOTHER'], ['hide', 0.2, 'HER MOTHER'], ['reeds', 0.15, 'HER MOTHER'], ['fur', 0.24, 'HER MOTHER'], ['hide', 0.18, 'HER MOTHER']];
export const TOWER = (() => {
  const all = []; let y = 0.58;
  for (let i = 0; i < 46; i++) { const [cloth, th, who] = FIRST32[i] ?? [['hide', 'reeds', 'fur', 'weave', 'hide', 'fur'][i % 6], 0.15 + 0.09 * rn(i * 3), null]; all.push({ i, cloth, th, who, y1: y, y0: y - th, dx: i ? 0.05 * (rn(i * 7 + 1) - 0.5) - 0.012 : 0, dz: i ? 0.05 * (rn(i * 5 + 3) - 0.5) : 0 }); y -= th * (i ? 0.97 : 1); }
  return Object.assign(all, { foot: y });
})();
const mip = (key, w, h, paint, level) => (level ? plate(`${key} /${1 << level}`, Math.max(2, w >> level), Math.max(2, h >> level), (c) => { const from = mip(key, w, h, paint, level - 1); c.imageSmoothingQuality = 'high'; c.drawImage(from, 0, 0, Math.max(2, w >> level), Math.max(2, h >> level)); }) : plate(key, w, h, paint));
/** One folded cloth from the front (in shade, light only grazes it) or from its sunny left side */
function paintCloth(c, name, w, h, side) {
  const [colour, folds, pattern] = CLOTHS[name], n = side ? folds * 2 : folds, bar = h / n, shapes = Array.from({ length: n }, (_, i) => rrect(4 + 9 * rn(i * 3 + h), i * bar + 1, w - 8 - 18 * rn(i * 5 + h), bar - 1.5, Math.min(bar * 0.48, 46)));
  const shaggy = name === 'fur' || name === 'hide';
  if (shaggy) { shapes[0] = poly([...Array.from({ length: 90 }, (_, i) => [6 + (w - 12) * i / 89, 3 + 9 * rn(i * 3)]), ...Array.from({ length: 150 }, (_, i) => [w - 6 - (w - 12) * i / 149, h - (i % 2 ? 3 : 24) - 9 * rn(i * 5)])]); shapes.length = 1; }
  shapes.forEach((s, i) => { const y0 = i * (shaggy ? 0 : bar), hb = shaggy ? h : bar;
    fill(c, s, colour); clipTo(c, s, () => {
      c.save(); pattern(c, w, h); c.restore();
      if (!side) { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = grad(c, 0, 0, w, 0, '#c0a0c4', [0.12, '#8a77b8'], [0.5, '#6d5fae'], [1, '#544a9c']); c.fillRect(0, 0, w, h); c.restore(); }
      else { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = grad(c, 0, 0, w, 0, '#f0b592', [1, '#fff0d8']); c.fillRect(0, 0, w, h); c.restore(); }
      speck(c, 0, y0 + hb + 4, 0, y0 + hb * 0.3, side ? '#7a3f63' : '#17113f', side ? 0.75 : 0.95); speck(c, 0, y0 - 3, 0, y0 + hb * 0.42, side ? '#fff0c4' : '#ffbf96', side ? 0.9 : 0.42);
      if (!side) speck(c, -20, 0, 250, 0, '#ffcf9a', 0.95);
    });
    line(c, [[20, y0 + 4], [w - 26, y0 + 4]], side ? '#fff3cf' : '#f0b48e', side ? 5 : 3.4, { a: side ? 0.9 : 0.5, cap: 'round' });
  });
}
const label32 = (who) => plate(`3 tower label ${who}`, 640, 190, (c) => {
  const s = poly([[6, 8], [634, 4], [636, 182], [320, 187], [4, 184]]); solid(c, s, { fill: '#f3dcc6', light: [-1, -0.4], lit: '#fff4d8', litW: 90, shade: '#a884ac', shadeW: 120 });
  for (const y of [16, 174]) line(c, [[16, y], [624, y]], '#8d6fa4', 4, { dash: [15, 11] });
  type(c, who, 320, who === 'YOU' ? 134 : 124, { size: who === 'YOU' ? 112 : who === 'YOUR MOTHER' ? 76 : 84, font: 'sans', weight: 800, col: '#2a1f66', align: 'center', track: 0.02 });
});
/** V = camera, from … to = the layers that can be seen; tags = their labels are sewn on */
export function tower(ctx, V, { from = 0, to = TOWER.length, tags = true } = {}) {
  const X0 = -WIDE32 / 2, Z0 = -0.04, corners = [[X0, Z0], [-X0, Z0], [X0, Z0 + DEEP32]], seen = TOWER.slice(from, to).filter((l) => corners.some(([x, z]) => V.p(x, l.y1, z)[1] < 1180) && corners.some(([x, z]) => V.p(x, l.y0, z)[1] > -120));
  if (!seen.length) return;
  const a = seen[0].y1, b = seen.at(-1).y0;
  face(ctx, V, [[X0 + 0.03, a, Z0 + 0.03], [-X0 - 0.03, a, Z0 + 0.03], [-X0 - 0.03, b, Z0 + 0.03], [X0 + 0.03, b, Z0 + 0.03]], '#120d38'); if (V.x < X0) face(ctx, V, [[X0 + 0.03, a, Z0 + 0.03], [X0 + 0.03, a, Z0 + DEEP32], [X0 + 0.03, b, Z0 + DEEP32], [X0 + 0.03, b, Z0 + 0.03]], '#3f2752');
  for (const l of seen.slice().reverse()) {
    const c = V.p(X0, (l.y0 + l.y1) / 2, Z0), lv = Math.max(0, Math.min(4, Math.floor(Math.log2(PX32 / c[2]) + 0.35))), H = Math.round(l.th * PX32), n = Math.max(3, Math.min(14, Math.round(c[2] / 55)));
    if (V.x < X0 + l.dx) hang(ctx, V, mip(`3 cloth side ${l.cloth} ${H}`, Math.round(DEEP32 * PX32), H, (g, w, h) => paintCloth(g, l.cloth, w, h, true), lv), (u, v) => [X0 + l.dx, l.y1 - v * l.th, Z0 + l.dz + DEEP32 * (1 - u)], n);
    hang(ctx, V, mip(`3 cloth front ${l.cloth} ${H}`, Math.round(WIDE32 * PX32), H, (g, w, h) => paintCloth(g, l.cloth, w, h, false), lv), (u, v) => [X0 + l.dx + WIDE32 * u, l.y1 - v * l.th, Z0 + l.dz], n);
    if (tags && l.who && c[2] > 200) { const s = l.i ? 0.44 : 0.4, x = X0 + 0.34 + 0.1 * (l.i % 2) + 0.05 * rn(l.i * 3), y = l.y1 - l.th * (l.i ? 0.5 : 0.72) + s * 0.15; hang(ctx, V, label32(l.who), (u, v) => [x + s * u, y - s * 0.3 * v - 0.008 * Math.sin(u * 3), Z0 + l.dz - 0.012], 3); }
  }
}
/**
 * A picture on a moving cloth: at(u, v) = point in space, tone(u) = −1 dark … 1 light, seen(u) = 0…1 which of two pictures shows there.
 * A net of n × rows small pieces; the light lies over all of it as one run of colour, so that neither steps nor seams show
 */
export function flagCloth(ctx, V, [im, later], at, { n = 60, rows = 3, tone, seen } = {}) {
  const P = Array.from({ length: rows + 1 }, (_, j) => Array.from({ length: n + 1 }, (_, i) => V.p(...at(i / n, j / rows)))), half = (a, b, k) => (a[k] + b[k]) / 2;
  for (let i = 0; i < n; i++) {
    const src = later && seen((i + 0.5) / n) > 0.5 ? later : im, s = src.width / n, h = src.height / rows;
    for (let j = 0; j < rows; j++) {
      const [a, b, c, d] = [P[j][i], P[j][i + 1], P[j + 1][i], P[j + 1][i + 1]]; if (Math.max(a[0], b[0], c[0], d[0]) < -60 || Math.min(a[0], b[0], c[0], d[0]) > 1980 || Math.max(a[1], b[1], c[1], d[1]) < -60 || Math.min(a[1], b[1], c[1], d[1]) > 1140) continue;
      const [ux, uy, vx, vy] = [[half(b, d, 0) - half(a, c, 0), s], [half(b, d, 1) - half(a, c, 1), s], [half(c, d, 0) - half(a, b, 0), h], [half(c, d, 1) - half(a, b, 1), h]].map(([q, l]) => q / l), more = Math.max(1.5, 1.3 / Math.max(0.05, Math.hypot(ux, uy)));
      const w = Math.min(s + more, src.width - i * s), hh = Math.min(h + more, src.height - j * h), mid = [0, 1].map((k) => (a[k] + b[k] + c[k] + d[k]) / 4);
      ctx.save(); ctx.transform(ux, uy, vx, vy, mid[0] - (ux * s + vx * h) / 2, mid[1] - (uy * s + vy * h) / 2); ctx.drawImage(src, i * s, j * h, w, hh, 0, 0, w, hh); ctx.restore();
    }
  }
  const [top, low] = [P[0], P[rows]], X = top.map((p, i) => half(p, low[i], 0)), wide = X[n] - X[0]; if (!tone || Math.abs(wide) < 2) return;
  let last = 0; const stops = X.map((x, i) => { const k = tone(i / n); last = Math.max(last, clamp((x - X[0]) / wide)); return [last, k < 0 ? rgba('#2a1a62', -k * 0.62) : rgba('#fff0c0', k * 0.42)]; });
  fill(ctx, poly([...top, ...low.slice().reverse()].map((p) => p.slice(0, 2))), grad(ctx, X[0], 0, X[n], 0, ...stops));
}
/** Lettering on cloth. lines = [[text, y, size, font], …] */
export const bannerPlate = (key, w, h, colours, lines) => plate(`3 banner ${key}`, w, h, (c) => {
  fill(c, rrect(0, 0, w, h, 0), colours[0]); speck(c, 0, h, 0, h * 0.3, colours[1], 0.6); speck(c, w, 0, w * 0.4, 0, colours[1], 0.5); speck(c, 0, 0, w * 0.5, 0, colours[2], 0.7);
  for (const y of [h * 0.05, h * 0.95]) line(c, [[0, y], [w, y]], colours[1], h * 0.012, { a: 0.8 }); line(c, [[w - 12, 0], [w - 12, h]], colours[1], 7, { a: 0.8 });
  for (const [s, x, y, size, font] of lines) type(c, s, x, y, { size, font: font ?? 'serif', col: '#241a5c', align: 'left', weight: font === 'sans' ? 800 : 400 });
});

// =====================================================================================================================
// THE NURSERY YOU WERE A CHILD IN: wallpaper with three framed certificates, and on the floor what nobody ever praised
// =====================================================================================================================
export const NURSERY = { wall: 3, left: -2.5, right: 2.7, high: 3.0 };
export const FRAMED = [['ALGEBRA', -1.0, 1.76, -0.025], ['SPELLING', 0.02, 1.83, 0.02], ['CHESS', 1.03, 1.74, -0.018]].map(([word, x, y, r]) => ({ word, x, y, r, w: 0.86, h: 0.62 }));
/** A certificate in its frame, 900 × 650 px. bare: only the sheet */
export const certificate = (word) => plate(`3 certificate ${word}`, 900, 650, (c) => {
  solid(c, rrect(4, 4, 892, 642, 7), { fill: '#a8683c', light: [-1, -0.6], lit: '#ffcb8a', litW: 30, shade: '#4e2a4c', shadeW: 46 }); fill(c, rrect(34, 34, 832, 582, 2), '#4b2a4e');
  const s = rrect(42, 42, 816, 566, 1); fill(c, s, '#ecd8ca'); clipTo(c, s, () => { speck(c, 860, 620, 420, 250, '#a48ab8', 0.7); speck(c, 40, 40, 420, 320, '#fff8e2', 0.8); });
  wire(c, rrect(66, 66, 768, 518, 2), '#8d6fa4', 5); wire(c, rrect(78, 78, 744, 494, 2), '#8d6fa4', 2);
  for (const [x, y, a] of [[78, 78, 0], [822, 78, 1], [822, 572, 2], [78, 572, 3]]) { c.save(); c.translate(x, y); c.rotate(a * Math.PI / 2); line(c, curveOpen([[0, 74], [44, 62], [62, 44], [74, 0]], 8), '#8d6fa4', 4); fill(c, circ(26, 26, 8), '#8d6fa4'); c.restore(); }
  type(c, word, 450, 300, { size: word.length > 7 ? 138 : 150, font: 'serif', col: '#241a5c', align: 'center' }); line(c, [[206, 338], [694, 338]], '#8d6fa4', 4);
  for (const [y, w] of [[392, 330], [432, 250]]) line(c, Array.from({ length: 30 }, (_, i) => [450 - w / 2 + w * i / 29 - 90, y + 6 * Math.sin(i * 1.3 + y)]), '#6d5a9c', 4.4, { a: 0.8 });
  c.save(); c.translate(664, 470); for (const s of [-1, 1]) solid(c, poly([[s * 8, 40], [s * 58, 26], [s * 70, 122], [s * 42, 104], [s * 24, 128]]), { fill: '#7a5fb4', light: [-1, -0.4], lit: '#c4aee0', litW: 10, shade: '#3f3080', shadeW: 16 });
  solid(c, poly(Array.from({ length: 36 }, (_, i) => { const a = i * Math.PI / 18, r = i % 2 ? 78 : 67; return [r * Math.cos(a), r * Math.sin(a)]; })), { fill: '#f0b144', light: [-1, -0.6], lit: '#fff0b0', litW: 26, shade: '#a8613c', shadeW: 34 }); wire(c, circ(0, 0, 52), '#a8613c', 3); type(c, 'A', 0, 28, { size: 82, font: 'serif', col: '#4b2a4e', align: 'center' }); c.restore();
});
/** Where the window lies on the wall: four panes, slanted. (u, v) → [x, y] on the wall */
const lightAt33 = (u, v) => [-1.72 + 2.0 * u + 0.42 * v, 2.66 - 1.5 * v - 0.22 * u];
const wallpaper = () => plate('3 wallpaper', 2600, 1560, (c) => { // 500 px = 1 metre, x from −2.6, top 3.05
  const X = (x) => (x + 2.6) * 500, Y = (y) => (3.05 - y) * 500;
  const stars = (col, a) => { for (let i = 0; i < 27; i++) for (let j = 0; j < 14; j++) { const x = 50 + i * 100, y = 56 + j * 116 + (i % 2) * 58; c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(0.3 * Math.sin(i * 3 + j)); if ((i + j * 2) % 3 === 0) { fill(c, poly(Array.from({ length: 10 }, (_, k) => { const g = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 7 : 17; return [r * Math.cos(g), r * Math.sin(g)]; })), col); } else if ((i + j * 2) % 3 === 1) { fill(c, circ(0, 0, 14), col); c.globalCompositeOperation = 'source-over'; } else line(c, [[-12, 6], [0, -12], [12, 6]], col, 6); c.restore(); } };
  const paper = (base, stripe, star) => { c.fillStyle = base; c.fillRect(0, 0, 2600, 1560); for (let i = 0; i < 26; i += 2) { c.fillStyle = stripe; c.fillRect(i * 100, 0, 100, 1560); } stars(star, 0.9); };
  paper('#5b4d9c', '#64559f', '#8574ba');
  speck(c, 2600, 0, 900, 700, '#1d1650', 0.95); speck(c, 1300, 1600, 1300, 900, '#1d1650', 0.9); speck(c, 1300, -40, 1300, 330, '#2c2368', 0.75);
  // the low sun through the window
  const M = (u, v) => { const [x, y] = lightAt33(u, v); return [X(x), Y(y)]; }; c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = gradR(c, ...M(0.45, 0.5), 900, [0, 'rgba(255,140,80,.34)'], [1, 'rgba(255,120,80,0)']); c.fillRect(0, 0, 2600, 1560); c.restore();
  for (const [u0, v0, u1, v1] of [[0, 0, 0.48, 0.46], [0.53, 0, 1, 0.46], [0, 0.54, 0.48, 1], [0.53, 0.54, 1, 1]]) { const s = poly([M(u0, v0), M(u1, v0), M(u1, v1), M(u0, v1)]); clipTo(c, s, () => { paper('#e79f86', '#eeac8c', '#ffd6a6'); speck(c, ...M(0, 0.1), ...M(1, 0.9), '#ffe2a6', 0.85); }); }
});
/** The paper behind a frame has never seen the sun: its colours are as strong as on the first day */
const dots33 = (c, col) => { for (let a = 0; a < 5; a++) for (let b = 0; b < 3; b++) { c.save(); c.translate(56 + a * 88, 50 + b * 104 + (a % 2) * 40); fill(c, (a + b) % 2 ? circ(0, 0, 13) : poly(Array.from({ length: 10 }, (_, k) => { const g = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 7 : 17; return [r * Math.cos(g), r * Math.sin(g)]; })), col); c.restore(); } };
const fresh = (i) => plate(`3 fresh paper ${i}`, 430, 310, (c) => { c.fillStyle = '#8a68cf'; c.fillRect(0, 0, 430, 310); for (let k = 0; k < 5; k += 2) { c.fillStyle = '#9a7ada'; c.fillRect(k * 100 + 10, 0, 100, 310); } dots33(c, '#ecdcff'); speck(c, 430, 310, 160, 80, '#6a56a4', 0.6);
  const f = FRAMED[i], K0 = 430 / (f.w * 0.965), M = (u, v) => { const [x, y] = lightAt33(u, v), a = x - f.x, b = f.y - y, co = Math.cos(f.r), si = Math.sin(f.r); return [215 + (a * co - b * si) * K0, 155 + (a * si + b * co) * K0]; };
  for (const [u0, v0, u1, v1] of [[0, 0, 0.48, 0.46], [0.53, 0, 1, 0.46], [0, 0.54, 0.48, 1], [0.53, 0.54, 1, 1]]) { const q = poly([M(u0, v0), M(u1, v0), M(u1, v1), M(u0, v1)]); clipTo(c, q, () => { c.save(); c.globalAlpha *= 0.9; c.fillStyle = '#cf6680'; c.fillRect(0, 0, 430, 310); c.restore(); for (let k = 0; k < 5; k += 2) { c.fillStyle = 'rgba(224,128,136,.6)'; c.fillRect(k * 100 + 10, 0, 100, 310); } dots33(c, '#ffe2a0'); speck(c, 0, 0, 430, 310, '#ffb98a', 0.6); }); }
  wire(c, rrect(3, 3, 424, 304, 0), '#5b4a94', 5); });
const slant = (V, n, k, most) => Math.min(most, Math.round(n + k * Math.abs(Math.sin(V.yaw)))); // seen at an angle a picture needs finer strips
const flatIm = (ctx, V, im, x, y, w, h, z, r = 0) => { const co = Math.cos(r), si = Math.sin(r); hang(ctx, V, im, (u, v) => { const a = (u - 0.5) * w, b = (0.5 - v) * h; return [x + a * co - b * si, y + a * si + b * co, z]; }, slant(V, 6, 240, 70)); };
/** What stands before the lens in the nursery, dark against the bright wall. The sun comes from the left. Table with lamp and pencils: 900 × 1900 px, the table top lies at y = 760 */
export const deskThings = () => plate('3 desk things', 900, 1900, (c) => {
  const L1 = [-1, -0.8], metal = { fill: '#2b2160', light: L1, lit: '#ffb184', shade: '#0d0a2c' }, rod = (pts, r) => solid(c, limb(pts, pts.map(() => r), { n: 12 }), { ...metal, litW: 7, shadeW: 9 });
  // the table, its far corner on the right
  solid(c, poly([[-60, 742], [742, 742], [806, 790], [806, 850], [-60, 850]]), { fill: '#2c215f', light: [-0.4, -1], lit: '#d98a74', litW: 16, shade: '#120d38', shadeW: 60 }); solid(c, poly([[-60, 800], [806, 790], [806, 864], [790, 876], [-60, 890]]), { fill: '#1b1549', light: [-0.2, -1], lit: '#f3a87f', litW: 9, shade: '#0b0828', shadeW: 50 }); for (const [x0, x1] of [[40, 96], [716, 780]]) solid(c, poly([[x0, 1000], [x1, 1000], [x1 - 14, 1880], [x0 + 14, 1880]]), { fill: '#1a1446', light: [-1, 0], lit: '#b87a86', litW: 8, shade: '#0b0828', shadeW: 30 }); solid(c, poly([[-60, 884], [772, 872], [772, 1110], [-60, 1120]]), { fill: '#120d3a', light: [-1, -0.6], lit: '#3f3280', litW: 14, shade: '#0a0626', shadeW: 90 }); wire(c, rrect(120, 930, 560, 140, 8), '#2c2260', 5); fill(c, ell(400, 1000, 26, 12), '#5a4794');
  // pencils in a cup
  for (const [x, top, w, col, r] of [[590, 560, 15, '#8a5a76', -0.16], [622, 530, 16, '#4b3f92', 0.03], [652, 576, 14, '#9a6a4c', 0.17], [606, 596, 13, '#5c4c9c', -0.05]]) { c.save(); c.translate(x, 690); c.rotate(r); const h = 690 - top; solid(c, poly([[-w / 2, 0], [-w / 2, -h + 26], [0, -h], [w / 2, -h + 26], [w / 2, 0]]), { fill: col, light: L1, lit: '#ffc79a', litW: 5, shade: '#1a1446', shadeW: 8 }); fill(c, poly([[-3, -h + 6], [0, -h], [3, -h + 6]]), '#120d38'); c.restore(); }
  solid(c, blob([[562, 650, 0.4], [680, 650, 0.4], [672, 768, 0.5], [570, 768, 0.5]], 0.5), { fill: '#33286e', light: L1, lit: '#ffb890', litW: 14, shade: '#110c36', shadeW: 46 }); line(c, curveOpen([[564, 652], [620, 660], [678, 652]], 8), '#d99a90', 4, { a: 0.7 }); line(c, curveOpen([[676, 676], [716, 690], [708, 738], [672, 742]], 8), '#2b2160', 14); line(c, curveOpen([[676, 672], [718, 686]], 8), '#b87a86', 4, { a: 0.7 });
  // the lamp: foot, two pairs of rods, the head looks down on the table
  fill(c, ell(312, 768, 150, 20), 'rgba(8,4,32,.55)'); solid(c, blob([[176, 766, 0.4], [196, 728], [290, 704], [384, 728], [404, 766, 0.4], [290, 780]], 0.85), { ...metal, litW: 18, shadeW: 40 });
  rod([[284, 716], [140, 452]], 9); rod([[308, 708], [168, 440]], 6); rod([[146, 452], [318, 190]], 9); rod([[172, 462], [340, 206]], 6);
  line(c, Array.from({ length: 23 }, (_, i) => { const u = i / 22; return [lerp(196, 262, u) + (i % 2 ? 8 : -8) * 0.86, lerp(520, 642, u) + (i % 2 ? -8 : 8) * 0.5]; }), '#8f6c96', 4, { a: 0.8 });
  for (const [x, y, r] of [[156, 454, 25], [328, 196, 21]]) { solid(c, circ(x, y, r), { ...metal, litW: 9, shadeW: 12 }); fill(c, circ(x + 1, y + 1, r * 0.34), '#0d0a2c'); }
  c.save(); c.translate(330, 200); c.rotate(0.82); // its axis points along +x
  solid(c, blob([[-66, -26, 0.5], [-34, -40], [4, -48], [60, -104], [176, -150, 0.5], [176, 150, 0.5], [60, 104], [4, 48], [-34, 40], [-66, 26, 0.5]], 0.7), { fill: '#30256a', light: [-0.9, -0.35], lit: '#ffb98c', litW: 26, shade: '#0c0829', shadeW: 150 });
  fill(c, ell(176, 0, 34, 150), '#0a0626'); solid(c, ell(180, 6, 25, 132), { fill: '#241b56', light: [1, 0.8], lit: '#5a4794', litW: 14, shade: '#0a0626', shadeW: 60 }); fill(c, circ(166, 0, 40), '#171040'); line(c, curveOpen([[176, -150], [160, -104], [146, -40], [144, 0]], 10), '#f0a27c', 5, { a: 0.9 });
  for (const y of [-14, 0, 14]) line(c, [[-60, y], [-40, y]], '#0c0829', 5);
  c.restore();
});
/** Your chair, and on it your jacket: you are not in the picture, only it. 760 × 1900 px, the rail lies at y = 110 */
export const jacketChair = () => plate('3 jacket chair', 760, 1900, (c) => {
  const L1 = [-1, -0.7], wood1 = { fill: '#33276c', light: L1, lit: '#ffb184', shade: '#0f0a33' };
  for (const x of [112, 646]) { solid(c, poly([[x - 26, 74], [x + 26, 74], [x + 26, 1880], [x - 26, 1880]]), { ...wood1, litW: 14, shadeW: 26 }); solid(c, blob([[x - 30, 70], [x - 20, 26], [x + 20, 26], [x + 30, 70], [x, 84]], 0.9), { ...wood1, litW: 14, shadeW: 22 }); }
  solid(c, blob([[100, 96, 0.4], [380, 58], [660, 96, 0.4], [660, 178, 0.4], [380, 142], [100, 178, 0.4]], 0.7), { ...wood1, litW: 14, shadeW: 40 });
  solid(c, blob([[96, 1150, 0.4], [664, 1150, 0.4], [668, 1230, 0.4], [92, 1230, 0.4]], 0.4), { ...wood1, litW: 14, shadeW: 40 });
  const cloth = { fill: '#8d5a34', light: L1, lit: '#ffd080', shade: '#2e1a48' };
  // sleeves behind, body, hood
  solid(c, blob([[198, 128, 0.6], [150, 220], [128, 380], [122, 560], [160, 620, 0.6], [226, 600, 0.6], [240, 420], [262, 220]], 0.85), { ...cloth, fill: '#7e4f34', litW: 26, shadeW: 60 }); solid(c, blob([[560, 128, 0.6], [612, 220], [636, 380], [642, 540], [604, 600, 0.6], [540, 584, 0.6], [520, 420], [500, 220]], 0.85), { ...cloth, fill: '#5f3a3e', litW: 10, shadeW: 76 });
  const body = blob([[186, 132, 0.5], [270, 62], [380, 44], [492, 62], [574, 132, 0.5], [566, 340], [592, 1100, 0.5], [380, 1122], [166, 1100, 0.5], [196, 340]], 0.8); solid(c, body, { ...cloth, litW: 46, shadeW: 250 });
  clipTo(c, body, () => { speck(c, 620, 700, 230, 260, '#26163f', 0.95); line(c, curveOpen([[380, 200], [384, 480], [380, 1120]], 8), '#5c3440', 5, { a: 0.75 }); for (const [a, b, e, f] of [[244, 300, 262, 640], [500, 320, 520, 700], [300, 420, 310, 800], [452, 520, 440, 820]]) line(c, curveOpen([[a, b], [(a + e) / 2 - 10, (b + f) / 2], [e, f]], 8), '#5c3440', 7, { a: 0.4 }); line(c, curveOpen([[196, 170], [260, 214], [380, 232], [500, 214], [562, 170]], 8), '#5c3440', 5, { a: 0.55 }); });
  fill(c, blob([[262, 110], [300, 250], [390, 336], [492, 262], [516, 110]], 0.9), 'rgba(40,16,58,.5)');
  solid(c, blob([[250, 72, 0.6], [306, 28], [380, 18], [456, 28], [510, 72, 0.6], [496, 190], [446, 276], [380, 312], [314, 276], [264, 190]], 0.9), { ...cloth, fill: '#a06a36', litW: 42, shadeW: 170 });
  solid(c, blob([[286, 74], [330, 50], [380, 44], [432, 50], [474, 74], [430, 112], [380, 124], [330, 112]], 0.9), { fill: '#4b2a4c', light: [1, 0.6], lit: '#8a5a4a', litW: 10, shade: '#23123c', shadeW: 40 }); line(c, curveOpen([[380, 126], [376, 210], [380, 304]], 8), '#5c3440', 5, { a: 0.7 });
  for (const s of [-1, 1]) line(c, curveOpen([[380 + s * 62, 112], [380 + s * 74, 190], [380 + s * 66, 268]], 8), s < 0 ? '#ffe7b0' : '#8a5a3a', 6, { a: 0.9 });
  line(c, [[326, 336], [434, 336]], '#5c3440', 9, { a: 0.6 }); line(c, curveOpen([[262, 96], [282, 52], [330, 26], [380, 18]], 10), '#ffdf9a', 5, { a: 0.85 });
});
/** The blue light on its other side, the same size: laid over it with the strength of the light */
const jacketBlue = () => plate('3 jacket chair blue', 760, 1900, (c) => {
  c.drawImage(jacketChair(), 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = '#58c4ea'; c.fillRect(0, 0, 760, 1900);
  c.globalCompositeOperation = 'destination-in'; const m = plate('3 jacket chair blue mask', 760, 1900, (g) => { const body = blob([[186, 132, 0.5], [270, 62], [380, 44], [492, 62], [574, 132, 0.5], [612, 220], [640, 380], [650, 900], [560, 900], [200, 900]], 0.8); clipTo(g, body, () => speck(g, 640, 240, 470, 330, '#fff', 0.7)); clipTo(g, rrect(646, 20, 60, 1100, 0), () => speck(g, 680, 0, 640, 0, '#fff', 0.8)); clipTo(g, blob([[380, 18], [456, 28], [510, 72, 0.6], [496, 190], [446, 276], [420, 200]], 0.9), () => speck(g, 512, 100, 440, 150, '#fff', 0.8)); });
  c.drawImage(m, 0, 0); c.globalCompositeOperation = 'source-over';
});
/** Both, standing in space: V = the camera that sees them, blue 0 … 1 = the machine's light, apart 0 → 1 = we dive between them, the desk goes out to the left, the chair to the right */
export function beforeTheLens(ctx, V, { blue = 0, apart = 0 } = {}) {
  const put = (im, at, ox, oy, k0, more) => { const p = V.p(...at), s = p[2] / k0, x = p[0] - ox * s, y = p[1] - oy * s, w = im.width * s, h = im.height * s; if (p[3] < 0.2 || x > 2000 || x + w < -80 || y > 1160 || y + h < -80) return; ctx.drawImage(im, x, y, w, h); if (more && blue > 0) { ctx.save(); ctx.globalAlpha *= blue; ctx.drawImage(more, x, y, w, h); ctx.restore(); } };
  put(deskThings(), [-1.51 - 0.95 * apart, 1.2, 1.46], 310, 765, 1316); put(jacketChair(), [-0.6 + 0.75 * apart, 1.4, 1.03], 380, 110, 1389, jacketBlue());
}
/** V = camera; gone(i) = 0 … 1: certificate i has left its nail; sun 0 … 1 */
export function childRoom(ctx, V, t, { gone = () => 0, glint = () => 0 } = {}) {
  const { wall, left } = NURSERY;
  ctx.fillStyle = '#1d174f'; ctx.fillRect(-80, -80, 2080, 1240);
  // side wall and ceiling: the corner on the right
  face(ctx, V, [[2.6, 0, -1.2], [2.6, 0, wall], [2.6, 3.05, wall], [2.6, 3.05, -1.2]], [[2.6, 1.4, wall], [2.6, 1.4, wall - 2.4], '#2f256c', '#1c1650', '#120d38'], [[[2.6, 1.4, wall - 0.05], [2.6, 1.4, wall - 1.3], '#4a3a86', 0.5]]);
  face(ctx, V, [[-2.6, 3.05, -1.2], [2.6, 3.05, -1.2], [2.6, 3.05, wall], [-2.6, 3.05, wall]], [[0, 3.05, wall], [0, 3.05, wall - 2.2], '#43357e', '#241b58', '#151040'], [[[-1.6, 3.05, wall], [0.6, 3.05, wall - 1.2], '#8f6288', 0.6]]);
  hang(ctx, V, wallpaper(), (u, v) => [-2.6 + 5.2 * u, 3.05 - 3.12 * v, wall], slant(V, 12, 900, 340));
  if (V.p(0, 2.95, wall)[1] > -40 || V.p(2.6, 2.95, wall)[1] > -40) face(ctx, V, [[-2.6, 2.95, wall - 0.02], [2.6, 2.95, wall - 0.02], [2.6, 3.05, wall - 0.02], [-2.6, 3.05, wall - 0.02]], [[-2.6, 3, wall], [2.6, 3, wall], '#a184bc', '#4b3e88', '#2a2160']);
  // floor boards, dark, and on them the long band of sun
  const FL = [[left, 0, -1.4], [4.4, 0, -1.4], [4.4, 0, wall], [left, 0, wall]]; face(ctx, V, FL, [[0, 0, wall], [0, 0, -0.6], '#4a3a78', '#33285f', '#1a1444'], [[[-1.6, 0, wall], [1.2, 0, wall - 1.4], '#8a5f8c', 0.7]]);
  for (let i = 0; i < 19; i++) { const x = left + i * 0.36; const a = V.cut([[x, 0, -1.4], [x + 0.012, 0, -1.4], [x + 0.012, 0, wall], [x, 0, wall]]); if (a.length > 2) fill(ctx, poly(a.map((p) => p.slice(0, 2))), 'rgba(18,12,52,.6)'); }
  face(ctx, V, [[left, 0, wall - 0.02], [4, 0, wall - 0.02], [4, 0.13, wall - 0.02], [left, 0.13, wall - 0.02]], '#7d6bb0', [[[2.6, 0, wall], [0, 0, wall], '#2b2160', 0.9]]); face(ctx, V, [[left, 0.13, wall - 0.03], [4, 0.13, wall - 0.03], [4, 0.142, wall - 0.03], [left, 0.142, wall - 0.03]], '#c6a8cc');
  FRAMED.forEach((f, i) => { const g = gone(i), n = V.p(f.x, f.y + f.h / 2 + 0.012, wall - 0.01);
    if (g > 0) { if (g < 0.3) { const o = g / 0.3, s = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].map(([a, b]) => V.p(f.x + a * f.w + 0.06 + 0.3 * o, f.y - b * f.h - 0.045 - 0.2 * o, wall - 0.004).slice(0, 2)); fill(ctx, poly(s), rgba('#140c3c', 0.5 * (1 - o))); }
      flatIm(ctx, V, fresh(i), f.x, f.y, f.w * 0.965, f.h * 0.955, wall - 0.004, f.r); solid(ctx, circ(n[0], n[1] + 0.05 * n[2], 0.011 * n[2]), { fill: '#d9b27c', light: [-1, -1], lit: '#fff0c4', litW: 0.006 * n[2], shade: '#6b4060', shadeW: 0.008 * n[2] }); }
    else { const s = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].map(([a, b]) => V.p(f.x + a * f.w + 0.06, f.y - b * f.h - 0.045, wall - 0.004).slice(0, 2)); fill(ctx, poly(s), 'rgba(20,12,60,.5)'); flatIm(ctx, V, certificate(f.word), f.x, f.y, f.w, f.h, wall - 0.03, f.r); const c = V.p(f.x + 0.205, f.y - 0.14, wall - 0.04), gl = glint(i); if (gl > 0) { wash(ctx, c[0], c[1], 0.42 * c[2], '#ffcf6a', 0.75 * gl); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + 0.2, r0 = 0.1 * c[2], r1 = (0.12 + 0.07 * gl * (k % 2 ? 0.6 : 1)) * c[2]; line(ctx, [[c[0] + r0 * Math.cos(a), c[1] + r0 * Math.sin(a)], [c[0] + r1 * Math.cos(a), c[1] + r1 * Math.sin(a)]], '#fff0b8', 0.011 * c[2], { a: gl }); } } }
  });
  void t;
}
/** One certificate on its way: e 0 … 1 from its nail to the light at `to` (a point in space) */
export function liftedFrame(ctx, V, i, e, to) {
  const f = FRAMED[i], out = Math.sin(Math.PI * Math.min(1, e * 1.15)) ** 1.2, p = [lerp(f.x, to[0], e), lerp(f.y, to[1], e) + 0.16 * Math.sin(Math.PI * e), lerp(NURSERY.wall - 0.05, to[2], e) - 0.62 * out], s = lerp(1, 0.16, E.in(e)), r = f.r + 0.42 * out * (i - 0.7), ya = 0.55 * e, co = Math.cos(r), si = Math.sin(r);
  hang(ctx, V, certificate(f.word), (u, v) => { const a = (u - 0.5) * f.w * s, b = (0.5 - v) * f.h * s, x = a * co - b * si, y = a * si + b * co; return [p[0] + x * Math.cos(ya), p[1] + y, p[2] - x * Math.sin(ya)]; }, 40);
  return V.p(...p);
}
// ---------- a child's shoe, untied, seen from the floor: 1300 × 800 px, the sole stands on y = 700 ----------
export const openShoe = () => plate('3 open shoe', 1300, 860, (c) => {
  const cloth = { fill: '#c98a34', light: [-1, -0.7], lit: '#ffe094', shade: '#4f2a52' }, L1 = [-1, -0.7];
  // inside of the shaft, dark
  fill(c, blob([[760, 170], [860, 96], [1010, 78], [1126, 120], [1140, 220], [980, 270], [820, 250]], 0.9), '#2a1746');
  // tongue
  solid(c, blob([[640, 330], [700, 180], [770, 70], [850, 34], [906, 70], [880, 190], [800, 330]], 0.9), { ...cloth, fill: '#b87a36', litW: 40, shadeW: 60 });
  // upper: toe to the left
  const up = blob([[110, 640, 0.4], [120, 540], [190, 450], [330, 404], [520, 376], [650, 316], [730, 214], [776, 160, 0.6], [850, 206], [960, 214], [1080, 172], [1146, 118, 0.6], [1190, 250], [1204, 440], [1196, 640, 0.6]], 0.85); solid(c, up, { ...cloth, litW: 90, shadeW: 190 });
  clipTo(c, up, () => { speck(c, 700, 720, 620, 430, '#3a1f52', 0.7); // seams, eyelet strip
    line(c, curveOpen([[520, 376], [600, 440], [640, 540], [620, 640]], 10), '#fff0c0', 5, { dash: [16, 11], a: 0.7 }); line(c, curveOpen([[1010, 210], [986, 360], [1010, 520], [1000, 640]], 10), '#fff0c0', 5, { dash: [16, 11], a: 0.6 });
    solid(c, blob([[590, 420], [660, 330], [742, 206], [806, 226], [760, 340], [680, 470], [640, 500]], 0.8), { fill: '#a96c32', light: L1, lit: '#ffd58a', litW: 26, shade: '#4f2a52', shadeW: 40 });
    solid(c, circ(1080, 420, 74), { fill: '#e8c9a8', light: L1, lit: '#fff6dc', litW: 24, shade: '#8a608c', shadeW: 34 }); for (let k = 0; k < 5; k++) { const g = -Math.PI / 2 + (k * Math.PI * 2) / 5; fill(c, ell(1080 + 25 * Math.cos(g), 421 + 25 * Math.sin(g), 21, 15.5, g), '#5a4aa0'); } fill(c, circ(1080, 421, 11), '#f3dcb8'); // a flower, sewn on: nobody's trade mark
  });
  // toe cap and sole of rubber
  solid(c, blob([[96, 650, 0.4], [98, 560], [160, 472], [270, 424], [356, 470], [392, 560], [386, 650, 0.4]], 0.85), { fill: '#d9bfb0', light: L1, lit: '#fff8e4', litW: 70, shade: '#6d4a80', shadeW: 110 });
  solid(c, blob([[70, 628, 0.5], [640, 616], [1222, 618, 0.5], [1240, 668], [1216, 716, 0.6], [640, 722], [92, 720, 0.6], [62, 676]], 0.7), { fill: '#d4b8ae', light: [-1, -1], lit: '#fff6dc', litW: 30, shade: '#5f4078', shadeW: 60 }); line(c, curveOpen([[84, 664], [640, 658], [1226, 662]], 8), '#7d5fa4', 9); for (let i = 0; i < 26; i++) line(c, [[110 + i * 43, 684], [118 + i * 43, 712]], '#8a6a9c', 5, { a: 0.7 });
  // eyelets
  for (const [x, y] of [[664, 392], [704, 326], [738, 262]]) { fill(c, circ(x, y, 13), '#f3dcb8'); fill(c, circ(x + 1, y + 1, 7), '#2a1746'); }
});
/** Loose laces: a = the end that something tries to lift, 0 … 1 */
export function shoeLaces(ctx, lift = 0, t = 0) { // in the units of openShoe
  // each lace is one strand from its eyelet to its end; the second one lies in a loop
  const w = 4 * Math.sin(t * 2), a = [[738, 262], [668, 300], [600, 356], [556, 432], [470, 520], [400, 640], [300, 752], [170, 782], [40, 760 - 330 * lift + w], [-90 + 60 * lift, 778 - 560 * lift + w]], b = [[704, 326], [640, 358], [604, 420], [596, 500], [610, 610], [700, 738], [850, 782], [972, 770], [1022, 722], [962, 688], [856, 716], [776, 776], [826, 830], [960, 838], [1120, 822]];
  const by = (q, dx, dy) => q.map(([x, y]) => [x + dx, y + dy]), strand = (q) => { line(ctx, by(q, 2, 4), '#7d5a90', 21); line(ctx, q, '#ead5bf', 20); line(ctx, by(q, -2.5, -5), '#fffaf0', 6, { a: 0.85 }); }, sh = (pts) => line(ctx, by(curveOpen(pts, 10), 26, 16), '#100830', 19, { a: 0.5 });
  sh(a.slice(6)); sh(b.slice(5)); strand(curveOpen(a, 12)); strand(curveOpen(b, 12));
  { const over = curveOpen(b.slice(9, 13), 14).slice(8, -8); line(ctx, by(over.slice(9, -6), 3, 5), '#4c3570', 26, { a: 0.6, cap: 'butt' }); line(ctx, over, '#ead5bf', 20); line(ctx, by(over, -2.5, -5), '#fffaf0', 6, { a: 0.85 }); }
  for (const [[x0, y0], [x1, y1]] of [[a.at(-2), a.at(-1)], [b.at(-2), b.at(-1)]]) { const d = Math.atan2(y1 - y0, x1 - x0); solid(ctx, limb([[x1 - 6 * Math.cos(d), y1 - 6 * Math.sin(d)], [x1 + 46 * Math.cos(d), y1 + 46 * Math.sin(d)]], [9, 8], { n: 8 }), { fill: '#7f78c4', light: [-1, -0.8], lit: '#e6e0ff', litW: 6, shade: '#3f3684', shadeW: 8 }); }
}
/** The bed nobody has made: pillow, a mountain of blanket that slides to the floor. (x, y) = its lower left corner, s px per metre, lift = a corner something tugs at */
export function unmadeBed(ctx, x, y, s, lift = 0) {
  const m = (pts) => pts.map(([a, b, ...r]) => [x + a * s, y + b * s, ...r]), wood = { fill: '#7a4c5c', light: [-1, -0.4], lit: '#ffc08a', shade: '#2a1746' };
  solid(ctx, poly(m([[0.02, -0.92], [0.1, -0.95], [0.1, 0], [0.02, 0]])), { ...wood, litW: 0.03 * s, shadeW: 0.05 * s }); solid(ctx, poly(m([[0.02, -0.36], [2.3, -0.36], [2.3, -0.2], [0.02, -0.2]])), { ...wood, litW: 0.03 * s, shadeW: 0.09 * s }); solid(ctx, poly(m([[0.02, -0.88], [0.1, -0.9], [0.1, -0.36], [0.02, -0.36]])), { ...wood, litW: 0.03 * s, shadeW: 0.04 * s });
  solid(ctx, blob(m([[0.08, -0.38, 0.4], [0.08, -0.55, 0.5], [2.3, -0.57, 0.5], [2.3, -0.38, 0.4]]), 0.5), { fill: '#b79ac0', light: [-0.8, -1], lit: '#ffe6c4', litW: 0.05 * s, shade: '#4a3782', shadeW: 0.12 * s });
  solid(ctx, blob(m([[0.12, -0.56], [0.13, -0.74], [0.28, -0.84], [0.52, -0.8], [0.64, -0.66], [0.6, -0.54], [0.36, -0.52]]), 0.9), { fill: '#c9aac4', light: [-1, -0.7], lit: '#fff0cc', litW: 0.09 * s, shade: '#5a4590', shadeW: 0.14 * s });
  const cl = { fill: '#7565b2', light: [-1, -0.8], lit: '#ffcf9e', shade: '#2a1f62' }, f = (pts, o = {}) => solid(ctx, blob(m(pts), 0.92), { ...cl, litW: 0.09 * s, shadeW: 0.2 * s, ...o });
  f([[0.62, -0.5], [0.7, -0.78], [0.96, -0.98], [1.28, -0.9], [1.6, -1.02], [1.98, -0.86], [2.3, -0.8], [2.3, -0.44], [1.5, -0.4]]); f([[0.86, -0.48], [1.0, -0.74], [1.34, -0.8], [1.66, -0.68], [1.74, -0.44], [1.3, -0.36]], { fill: '#8473bd' }); f([[1.4, -0.5], [1.62, -0.78], [2.0, -0.74], [2.3, -0.62], [2.3, -0.36], [1.7, -0.34]], { fill: '#6d5dab' });
  const u = 0.34 * lift; f([[0.72, -0.5], [0.94, -0.6], [1.18, -0.5], [1.2, -0.24], [1.1, -0.03 - u * 0.3], [0.86 - 0.1 * lift, -0.02 - u], [0.62 - 0.16 * lift, -0.05 - u * 1.5, 0.4], [0.74, -0.26]], { fill: '#8c7ac4' });
  for (const [a, b, c2, d] of [[0.82, -0.42, 0.78, -0.12], [0.98, -0.46, 0.96, -0.1], [1.42, -0.72, 1.6, -0.46], [1.86, -0.7, 2.02, -0.48], [1.12, -0.86, 1.02, -0.66]]) line(ctx, curveOpen(m([[a, b], [(a + c2) / 2 + 0.02, (b + d) / 2], [c2, d - u * 0.8]]), 8), '#2f2468', 0.014 * s, { a: 0.6 });
  for (let i = 0; i < 9; i++) fill(ctx, circ(...m([[0.92 + 0.16 * i, -0.62 - 0.12 * Math.abs(Math.sin(i * 2.2))]])[0], 0.018 * s), i % 2 ? '#e7b27c' : '#c4b2e8');
}

// =====================================================================================================================
// OUT IN THE LAST LIGHT: a meadow with two ways to the sun, and the long table on which a proof stands in stones.
// All of it is one place (metres): the ways run along AWAY, the sun stands where they end.
// =====================================================================================================================
export const AWAY = [0.1, 1]; // sideways metres for every metre into the depth
export const YOURWAY = -1.35, ITSWAY = 2.3; // where both ways cross Z = 0
export const wayAt = (x0, z, side = 0) => [x0 + AWAY[0] * z + side, 0, z];
const FAR34 = 420;
/** The sky above the hills. kind: 0 evening · 1 night · 2 morning. 2800 × 1100 px, the horizon lies at y = 900 */
const skyPlate = (kind) => plate(`3 sky ${kind}`, 2800, 1100, (c) => {
  const S = [['#2f2768', '#7d4c86', '#d97f78', '#ffc27e', '#ffe2a0'], ['#080a2c', '#111544', '#1f2768', '#343f8c', '#4a56a4'], ['#3e3c8c', '#8d74ae', '#e39c94', '#ffcb8c', '#fff0bc']][kind];
  c.fillStyle = grad(c, 0, 0, 0, 910, S[0], [0.38, S[1]], [0.7, S[2]], [0.9, S[3]], [1, S[4]]); c.fillRect(0, 0, 2800, 1100);
  speck(c, 2800, 0, 1500, 620, S[0], 0.9); speck(c, 0, 0, 500, 420, S[0], 0.7);
  if (kind === 1) for (let i = 0; i < 260; i++) fill(c, circ(2800 * rn(i * 3), 830 * rn(i * 7 + 1) ** 0.8, 1.1 + 2.2 * rn(i * 11) ** 3), rgba('#f4ecff', 0.35 + 0.65 * rn(i * 5)));
  if (kind !== 1) for (const [x, y, w, h] of [[500, 470, 900, 34], [1500, 330, 1000, 30], [1180, 610, 760, 24], [2150, 540, 900, 34], [300, 700, 520, 18], [1900, 730, 640, 18], [2500, 380, 600, 24]]) { const s = blob([[x - w / 2, y, 1], [x - w * 0.2, y - h * 0.8], [x + w * 0.1, y - h * 0.4], [x + w * 0.26, y - h], [x + w / 2, y, 1], [x, y + h * 0.5]], 0.9); fill(c, s, mixc(S[1], S[0], 0.25)); clipTo(c, s, () => speck(c, x, y + h, x, y - h * 0.7, S[3], 0.95)); }
  const hills = [['#8d5a8a', '#f2a47c', 846, 26, 0.7], ['#5f3f7c', '#d68474', 872, 20, 2.1], ['#3d2a66', '#b0687a', 890, 11, 4.0]], night = [['#232c6c', '#4a58a4', 846, 26, 0.7], ['#181f56', '#333f88', 872, 20, 2.1], ['#10153f', '#242e6c', 890, 11, 4.0]];
  for (const [col, lit, y, h, p] of kind === 1 ? night : hills) { const s = poly([...Array.from({ length: 57 }, (_, i) => [i * 50, y - h * Math.sin(i * 0.33 + p) - h * 0.5 * Math.sin(i * 0.81 + p * 2)]), [2800, 1100], [0, 1100]]); fill(c, s, col); clipTo(c, s, () => speck(c, 0, y - h, 0, y + 46, lit, 0.85)); }
});
/** day = 0 evening … 1 night … 2 morning, sun = height of the sun over the horizon in degrees */
export function farSky(ctx, V, day, sun = 2, t = 0) {
  const h = V.p(AWAY[0] * FAR34, 0, FAR34), x = h[0] - 1400, y = V.p(0, V.y, FAR34)[1] - 900, a = Math.floor(clamp(day, 0, 1.999)), m = clamp(day - a);
  ctx.drawImage(skyPlate(a), x, y); if (m > 0) { ctx.save(); ctx.globalAlpha *= m; ctx.drawImage(skyPlate(a + 1), x, y); ctx.restore(); }
  const light = 1 - clamp(1.25 - Math.abs(day - 1) * 1.6), sy = y + 884 - sun * 30;
  if (light > 0) { L34glow(ctx, h[0], sy, light, sun); }
  const moon = clamp(1 - Math.abs(day - 1) * 1.5); if (moon > 0) { const mx = h[0] - 250 + 300 * (day - 1), my = y + 722 + 150 * (day - 1) ** 2; ctx.save(); ctx.globalAlpha *= moon; wash(ctx, mx, my, 420, '#6f8ae0', 0.5); solid(ctx, circ(mx, my, 46), { fill: '#e7e4f0', light: [-1, -0.4], lit: '#fffdf2', litW: 26, shade: '#8f8fc4', shadeW: 34 }); for (const [a1, b1, r] of [[-12, -7, 8], [14, 12, 11], [7, -20, 5]]) fill(ctx, circ(mx + a1, my + b1, r), 'rgba(150,150,205,.5)'); ctx.restore(); }
  void t; return [h[0], sy];
}
const L34glow = (ctx, x, y, a, sun) => { const up = clamp((sun + 2.2) / 1.6); wash(ctx, x, y, 1150, '#ff9a4e', 0.42 * a * (0.5 + 0.5 * up), { core: 0.3 }); grainLight(ctx, x, y, 620, '#ffe2a0', 0.85 * a * up, { sy: 0.8 }); if (sun > -2.4) { ctx.save(); ctx.beginPath(); ctx.rect(-80, -80, 2080, y + sun * 30 + 4 + 80); ctx.clip(); fill(ctx, circ(x, y, 66), rgba('#fff8dc', a)); ctx.restore(); } };
/** The meadow in the backlight; both ways are trodden into it. near = where the grass begins: outside the window of the workshop it is far */
export function meadow(ctx, V, t, a = 1, near = 1.1) {
  if (a <= 0) return;
  const hy = V.p(0, 0, FAR34)[1], sx = V.p(AWAY[0] * FAR34, 0, FAR34)[0]; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = grad(ctx, 0, hy - 2, 0, 1120, '#f0a56e', [0.05, '#c97a6a'], [0.2, '#7c4a74'], [0.5, '#46306c'], [1, '#1c1546']); ctx.fillRect(-80, hy - 2, 2080, 1200);
  clipTo(ctx, rrect(-80, hy - 2, 2080, 1200, 0), () => { grainLight(ctx, sx, hy + 10, 900, '#ffcf86', 0.9, { sy: 0.24 }); speck(ctx, 960, 1130, 960, hy + 120, '#120c36', 0.9); });
  for (const x0 of [YOURWAY, ITSWAY]) { const q = V.cut([wayAt(x0, -1.5, -0.62), wayAt(x0, -1.5, 0.62), wayAt(x0, FAR34, 0.62), wayAt(x0, FAR34, -0.62)]); if (q.length < 3) continue; const s = poly(q.map((p) => p.slice(0, 2))); fill(ctx, s, grad(ctx, 0, hy, 0, 1100, '#ffe0a0', [0.1, '#eaa379'], [0.36, '#a96a80'], [1, '#54397c'])); clipTo(ctx, s, () => speck(ctx, 960, hy, 960, 980, '#ffdf9e', 0.8)); }
  // grass: the light comes from behind, only the tips burn
  for (let i = 210; i >= 0; i--) { const z = near + 26 * (i / 210) ** 1.7, x = V.x + (rn(i * 7) - 0.5) * (2.6 + z * 1.6) + AWAY[0] * z, off = (x0) => Math.abs(x - x0 - AWAY[0] * z) < 0.68; if (off(YOURWAY) || off(ITSWAY)) continue; const [px, py, k] = V.p(x, 0, z), h = (0.16 + 0.16 * rn(i * 3)) * k; if (px < -80 || px > 2000) continue; for (let j = -1; j < 2; j++) { const b = 0.05 * k * j, s = 0.02 * k * Math.sin(t * 1.4 + i + j); line(ctx, [[px + b, py + 2], [px + b * 1.5 + s, py - h * (1 - 0.2 * Math.abs(j))]], z < 5 ? '#241a52' : '#5b3a68', Math.max(1.4, 0.014 * k)); line(ctx, [[px + b * 1.32 + s * 0.7, py - h * 0.68], [px + b * 1.5 + s, py - h * (1 - 0.2 * Math.abs(j))]], '#ffcf8a', Math.max(1, 0.009 * k), { a: 0.75 }); } }
  ctx.restore();
}
const OLDER = [['d3rose', 'bun', 0.97], ['d3navy', 'short', 1.02], ['d3lilac', 'long', 0.95], ['d3tweed', 'short', 1], ['d3clay', 'bun', 0.94], ['d3sage', 'curly', 0.99], ['d3tweed', 'long', 0.95], ['d3clay', 'short', 0.98], ['d3rose', 'long', 0.92], ['d3sage', 'short', 0.96], ['d3clay', 'curly', 0.93], ['d3tweed', 'bun', 0.9], ['d3clay', 'long', 0.93], ['d3sage', 'short', 0.92], ['d3tweed', 'short', 0.9], ['d3clay', 'bun', 0.9]];
const SKINS34 = [['#d79a78', '#ffd6a8', '#8a5358'], ['#7a4a4a', '#c98a72', '#3a2342'], ['#bd8770', '#f6cda2', '#6f4358'], ['#8f5d4e', '#dba27e', '#4a2c46']].map(([f, l, s]) => ({ fill: f, lit: l, shade: s, dark: '#2a1c3c', line: s }));
/** One of those before you, in the backlight: a dark shape with burning edges */
const forebear = (i) => { const [wear, hair, hh] = OLDER[i % OLDER.length], q = i < 3 ? 1.5 : 0.8; return plate(`3 forebear ${i}`, 420 * q, 680 * q, (c) => {
  c.scale(q, q); const who = (g) => K.person(g, 220, 650, 548 * hh, 1.7 * i, { wear, hair, dir: -1, light: [0.5, -0.8], rim: '#ffe0a0', rimA: 1, skin: SKINS34[i % 4], ph: i }); who(c);
  c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = grad(c, 0, 90, 0, 660, 'rgba(38,22,78,.66)', [1, 'rgba(24,14,60,.86)']); c.fillRect(0, 0, 420, 680); c.restore(); }); };
/** They stand behind each other up to the sun, n of them; from is the depth of the first */
export function forebears(ctx, V, t, { from = 2.5, n = 15, grow = 1.27 } = {}) {
  const S = V.p(AWAY[0] * FAR34, 0, FAR34), row = Array.from({ length: n }, (_, i) => from * grow ** i);
  for (let i = n - 1; i >= 0; i--) { const [x, y, k, d] = V.p(...wayAt(YOURWAY, row[i], 0.1 * Math.sin(i * 2.1))); if (d < 0.5 || x < -700 || x > 2500) continue;
    const s = (1.72 / 548) * k, im = forebear(i), q = i < 3 ? 1.5 : 0.8, far = [x + (x - S[0]) * 0.9, y + (y - S[1]) * 0.9];
    fill(ctx, poly([[x - 0.16 * k, y - 0.01 * k], [x + 0.2 * k, y - 0.01 * k], [far[0] + 0.42 * k, far[1]], [far[0] - 0.36 * k, far[1]]]), 'rgba(18,10,48,.5)');
    ctx.save(); ctx.translate(x, y + 0.02 * k); ctx.rotate(0.006 * Math.sin(t * 0.9 + i)); ctx.scale(s / q, s / q); ctx.drawImage(im, -220 * q, -650 * q); ctx.restore();
    if (i > 3) { ctx.save(); ctx.globalAlpha *= Math.min(0.5, (i - 3) * 0.05); wash(ctx, x, y - 0.9 * k, 1.1 * k, '#ffb870', 0.7); ctx.restore(); } }
}

// ---------- the stones of the proof ----------
const SIGN34 = { // strokes in a box of −0.5 … 0.5, y downwards
  all: [[[-0.4, -0.5], [0, 0.5], [0.4, -0.5]], [[-0.24, -0.1], [0.24, -0.1]]], is: [[[-0.28, -0.5], [0.3, -0.5], [0.3, 0.5], [-0.28, 0.5]], [[0.3, 0], [-0.16, 0]]], then: [[[-0.48, 0], [0.46, 0]], [[0.18, -0.28], [0.46, 0], [0.18, 0.28]]],
  and: [[[-0.38, 0.42], [0, -0.42], [0.38, 0.42]]], or: [[[-0.38, -0.42], [0, 0.42], [0.38, -0.42]]], not: [[[-0.42, -0.16], [0.42, -0.16], [0.42, 0.26]]], eq: [[[-0.4, -0.16], [0.4, -0.16]], [[-0.4, 0.16], [0.4, 0.16]]], proves: [[[-0.3, -0.5], [-0.3, 0.5]], [[-0.3, 0], [0.42, 0]]],
  x: [[[-0.34, -0.36], [0.34, 0.4]], [[0.34, -0.36], [-0.34, 0.4]]], y: [[[-0.34, -0.4], [0, 0.04]], [[0.34, -0.4], [-0.2, 0.5]]], one: [[[-0.2, -0.28], [0.04, -0.48], [0.04, 0.48]]], less: [[[0.34, -0.38], [-0.34, 0], [0.34, 0.38]]], plus: [[[-0.38, 0], [0.38, 0]], [[0, -0.38], [0, 0.38]]], zero: [Array.from({ length: 17 }, (_, i) => [0.28 * Math.cos(i * TAU / 16), 0.44 * Math.sin(i * TAU / 16)])],
  p: [[[-0.24, -0.34], [-0.24, 0.52]], Array.from({ length: 13 }, (_, i) => [-0.24 + 0.5 * Math.sin(i * Math.PI / 12), -0.1 - 0.24 * Math.cos(i * Math.PI / 12)])], in: [Array.from({ length: 13 }, (_, i) => [0.3 - 0.62 * Math.sin(i * Math.PI / 12), -0.42 * Math.cos(i * Math.PI / 12)]), [[-0.28, 0], [0.24, 0]]],
};
const PAIRS34 = [['all', 'x'], ['is', 'y'], ['x', 'less'], ['p', 'then'], ['and', 'one'], ['not', 'p'], ['zero', 'eq'], ['or', 'x'], ['proves', 'p'], ['in', 'y'], ['plus', 'one'], ['then', 'all'], ['eq', 'x'], ['less', 'y'], ['is', 'zero'], ['p', 'and']];
export const STONE = { w: 0.2, h: 0.4, d: 0.055 }; // half sizes
const NIGHT34 = { fill: '#5a62a8', lit: '#bfe6ff', shade: '#161a4c' }, DAY34 = { fill: '#8a78b2', lit: '#ffdca2', shade: '#2c2260' };
/** pose = { x, z, turn, fall (radians, towards us), drop (height over the table) }, night 0…1 */
export function stone34(ctx, V, i, pose, { night = 0, shadeTo = null, shadeA = 1, glow: g = 0 } = {}) {
  const { w, h, d } = STONE, c = boxCorners([pose.x, h + (pose.drop ?? 0), pose.z], [w, h, d], [-(pose.fall ?? 0), pose.turn ?? 0, 0], [0, -h, -d]), m = { fill: mixc(DAY34.fill, NIGHT34.fill, night), lit: mixc(DAY34.lit, NIGHT34.lit, night), shade: mixc(DAY34.shade, NIGHT34.shade, night), shades: [DAY34.shade, NIGHT34.shade, night] }, k = V.p(pose.x, h, pose.z);
  if (k[3] < 0.35) return;
  if (shadeTo && shadeA > 0) boxShade(ctx, V, c, shadeTo, rgba('#0d0834', 0.5 * shadeA));
  solidBox(ctx, V, c, m, [lerp(-0.8, -0.3, night), lerp(0.42, 0.9, night), lerp(0.44, 0.2, night)], { grain: 0.55, on: (side, q) => {
    if (side === 2 || side === 4) { const a = V.p(...q[0]), b = V.p(...q[2]); speck2(ctx, a[0], a[1], b[0], b[1], '#fff0c0', '#e8f8ff', night, 0.6); }
    if (side > 1) return; // both broad sides carry the signs
    const mid = [0, 1, 2].map((n) => (q[0][n] + q[2][n]) / 2), U = [0, 1, 2].map((n) => (q[1][n] - q[0][n]) / (2 * w) * (side ? 1 : 1)), D = [0, 1, 2].map((n) => (q[0][n] - q[3][n]) / (2 * h)), col = mixc('#fbe6cf', '#e2f4ff', night), thick = 0.034;
    onPlane(ctx, V, mid, U, D, (n) => { n.lineCap = 'round'; n.lineJoin = 'round'; n.strokeStyle = col; const draw = (name, y) => { n.lineWidth = thick; for (const s of SIGN34[name]) { n.beginPath(); s.forEach(([a, b], j) => (j ? n.lineTo(a * 0.2, y + b * 0.2) : n.moveTo(a * 0.2, y + b * 0.2))); n.stroke(); } }; const [a, b] = PAIRS34[i % PAIRS34.length]; n.globalAlpha *= side ? 0.55 : 0.95; draw(a, -0.2); draw(b, 0.2); n.lineWidth = 0.012; n.globalAlpha *= 0.7; n.beginPath(); n.moveTo(-w + 0.04, 0); n.lineTo(w - 0.04, 0); n.stroke(); n.strokeRect(-w + 0.022, -h + 0.022, 2 * w - 0.044, 2 * h - 0.044); });
  } });
  if (g > 0) { const p = V.p(pose.x, h * 1.1, pose.z); wash(ctx, p[0], p[1], 0.9 * p[2], '#49c8f0', 0.6 * g); }
}
/** Where a stone is missing: only its outline blinks */
export function missing34(ctx, V, pose, a) { if (a <= 0) return; const { w, h, d } = STONE, c = boxCorners([pose.x, h, pose.z], [w, h, d], [0, pose.turn ?? 0, 0]), q = c.slice(0, 4).map((p) => V.p(...p)); if (q[0][3] < 0.4) return; const k = q[0][2]; ctx.save(); ctx.globalAlpha *= a; fill(ctx, poly(q.map((p) => p.slice(0, 2))), 'rgba(90,214,246,.13)'); for (let i = 0; i < 4; i++) line(ctx, [q[i].slice(0, 2), q[(i + 1) % 4].slice(0, 2)], '#8fe9ff', Math.max(2.4, 0.014 * k), { dash: [0.05 * k, 0.04 * k] }); ctx.restore(); }
/** The board at the end of the row: an empty box, and nothing else decides */
export function verdict(ctx, V, X, Z, t, { tick = 0, lit = 0, night = 0, shake: sh = 0, s = 0.46 } = {}) {
  const f = V.p(X, 0, Z), k = f[2], n6 = Math.round(night * 6) / 6 /* its grain changes in six steps, every colour costs a new grain picture */; if (f[3] < 0.3) return; ctx.save(); ctx.translate(f[0], f[1]); ctx.rotate(0.02 + sh * 0.05 * Math.sin(t * 46));
  fill(ctx, poly([[-0.05 * k, 0], [0.12 * k, 0.0], [0.62 * k, 0.12 * k], [0.4 * k, 0.15 * k]]), 'rgba(13,8,52,.5)');
  solid(ctx, rrect(-0.028 * k, -0.36 * k, 0.056 * k, 0.36 * k, 0), { fill: '#7a4c5c', light: [-1, -0.2], lit: '#ffbf8a', litW: 0.02 * k, shade: '#2a1746', shadeW: 0.03 * k }); solid(ctx, rrect(-0.15 * k, -0.035 * k, 0.3 * k, 0.045 * k, 0.01 * k), { fill: '#7a4c5c', light: [-1, -0.8], lit: '#ffbf8a', litW: 0.02 * k, shade: '#2a1746', shadeW: 0.03 * k });
  const y = -0.36 * k - s * k / 2, b = poly([[-s / 2 * k, y - s / 2 * k], [s / 2 * k, y - s * 0.51 * k], [s * 0.505 * k, y + s * 0.49 * k], [-s * 0.49 * k, y + s / 2 * k]]);
  if (lit > 0) wash(ctx, 0, y, 1.1 * k, '#ffb45e', 0.7 * lit);
  solid(ctx, b, { fill: mixc(mixc('#cdb2c4', '#8d92cc', night), '#ffe6b0', lit), light: [-1, -0.6], lit: mixc('#ffeac0', '#e6f6ff', n6), litW: 0.11 * k, shade: mixc('#6a4f8e', '#343a80', n6), shadeW: 0.16 * k });
  tickbox(ctx, 0, y, s * 0.6 * k, 1, { seed: 77, w: s * 0.055 * k, col: '#241a5c' }); if (tick > 0) check(ctx, 0, y, s * 0.66 * k, tick, { col: '#241a5c' });
  ctx.restore();
}
// ---------- one coin in space: it stands, spins, rolls and lies, always in true perspective, with its own long shadow ----------
const GOLD35 = { fill: '#e9a53c', lit: '#ffe39a', shade: '#a8601f', edge: '#8a4a22', mark: '#a8601f' };
/**
 * P = the point where it touches the ground, r = radius (metres). turn: its face round the upright axis (0 = it faces us and rolls sideways),
 * lean: 0 upright … π/2 it lies on its back, roll = the angle of the mark on it, sun = the way the light travels (for the shadow, null = none),
 * maxX = where the table ends that carries the shadow
 */
export function coinInSpace(ctx, V, P, r, { turn = 0, lean = 0, roll = 0, sun = [0.34, -0.42, -0.62], floor = 0, shade = 'rgba(13,8,52,.55)', maxX = 1e9, dim = 0, th = 0.16 } = {}) {
  const u = [Math.cos(turn), 0, Math.sin(turn)], n0 = [Math.sin(turn), 0, -Math.cos(turn)], cl = Math.cos(lean), sl = Math.sin(lean);
  const v = [-n0[0] * sl, cl, -n0[2] * sl], n = [n0[0] * cl, sl, n0[2] * cl], T = th * r, C = P.map((p, i) => p + v[i] * r + n[i] * T * 0.5 * sl);
  const at = (a, b, o) => [0, 1, 2].map((i) => C[i] + (u[i] * a + v[i] * b) * r + n[i] * o), ring = (o, q = 1, m = Math.round(clamp(20 + (0.3 * r * V.F) / Math.max(0.2, V.depth(...P)), 26, 80))) => Array.from({ length: m }, (_, i) => at(q * Math.cos((i * TAU) / m), q * Math.sin((i * TAU) / m), o));
  const c = V.p(...C); if (c[3] < 0.12) return null; const R = r * c[2]; if (c[0] < -4 * R - 200 || c[0] > 2120 + 4 * R) return c;
  const front = ring(T / 2), back = ring(-T / 2), facing = [0, 1, 2].reduce((s, i) => s + n[i] * ([V.x, V.y, V.z][i] - C[i]), 0) > 0, near = facing ? front : back, o = facing ? T / 2 : -T / 2;
  if (sun && shade) face(ctx, V, hull2([...front, ...back].map((p) => { const s = shadeOf(p, sun, floor); return [s[0], s[2]]; })).map(([x, z]) => [Math.min(x, maxX), floor, z]), shade);
  const flat = (list) => list.map((p) => V.p(...p).slice(0, 2)), m = dim ? { fill: mixc(GOLD35.fill, '#5a3f70', dim), lit: mixc(GOLD35.lit, '#a07a90', dim), shade: mixc(GOLD35.shade, '#30204e', dim), edge: mixc(GOLD35.edge, '#24183f', dim) } : GOLD35;
  fill(ctx, poly(hull2(flat([...front, ...back]))), m.edge);
  solid(ctx, poly(flat(near)), { fill: m.fill, light: [-0.7, -0.7], lit: m.lit, litW: R * 0.55, shade: m.shade, shadeW: R * 0.5 });
  if (R > 7) { line(ctx, flat([...ring(o, 0.74)]), m.shade, Math.max(1.2, R * 0.075), { a: 0.75, close: true }); const mk = (a, b) => { const q = Math.cos(roll), s = Math.sin(roll); return V.p(...at((facing ? 1 : 1) * (a * q - b * s), a * s + b * q, o)).slice(0, 2); }; line(ctx, [mk(-0.36, 0.0), mk(-0.08, -0.3), mk(0.42, 0.34)], m.shade, Math.max(1.6, R * 0.15), { cap: 'round' }); }
  return [...c.slice(0, 2), R, c[3]];
}
// =====================================================================================================================
// THE ROUND TABLE: a towel as a net of points that can lie flat, be folded and be crumpled, seen from the side and from
// exactly above · a robot arm and a person from above · a room that folds up · coins until nothing else can be seen
// =====================================================================================================================
const fold36 = (x) => Math.sqrt(Math.sin(x) ** 2 + 0.004);
export const TOWEL = { w: 1.5, d: 1.0 };
/** Folded: fold 0 … 1 lays its left half over the right one, fold 1 … 2 the lower half over the upper one */
export function foldedAt(u, v, fold) {
  const { w, d } = TOWEL, a = clamp(fold), b = clamp(fold - 1), t1 = Math.PI * E.sio(a), t2 = Math.PI * E.sio(b);
  let x = (u - 0.5) * w, z = (v - 0.5) * d, y = 0.012 + 0.006 * Math.sin(u * 23 + v * 9) * (1 - a);
  if (u < 0.5) { const l = -x; x = -l * Math.cos(t1); y += l * Math.sin(t1) * 0.92 + 0.03 * a; }
  x -= 0.25 * w * E.sio(a);
  if (v < 0.5) { const l = -z; z = -l * Math.cos(t2); y = lerp(y, 0.1 - y, E.sio(b)) + l * Math.sin(t2) * 0.92; }
  z -= 0.25 * d * E.sio(b);
  return [x, y, z];
}
/** Crumpled: a heap of thick folds, round on top and with sharp dark valleys between them. seed makes another heap. The fourth number says how deep in a valley the point lies */
export function crumpledAt(u, v, seed = 0) {
  const s = seed * 1.7, a = (u - 0.5) * 2, b = (v - 0.5) * 2, r0 = (Math.abs(a) ** 3 + Math.abs(b) ** 3) ** (1 / 3), r = Math.min(1, r0), swirl = 1.5 * (1 - r) + 0.35 * Math.sin(s + 2 * a), q = Math.atan2(b, a) + swirl;
  const e = 0.86 * r0 ** 0.86 * (1 + 0.12 * Math.sin(3 * q + s) + 0.05 * Math.sin(5 * q + 2 * s)), top = (1 - r ** 2.4) ** 0.8;
  const w1 = 2.5 * a + 1.2 * b + 0.5 * Math.sin(2.4 * b + s) + s, w2 = 3.1 * b - 1.3 * a + 0.6 * Math.sin(2 * a + 1) + 1.1 + s * 2, f1 = fold36(w1), f2 = fold36(w2), f3 = fold36(4.6 * a - 2.4 * b + 0.6 + s);
  const y = 0.012 + top * (0.12 + 0.24 * f1 * (0.72 + 0.28 * f2) + 0.13 * f2 + 0.035 * f3) + 0.05 * (1 - top) * f3 * (1 - r ** 6);
  return [0.62 * e * Math.cos(q) + 0.05 * Math.sin(5 * b + s), y, 0.5 * e * Math.sin(q) + 0.04 * Math.sin(5 * a + s), Math.max((1 - f1) ** 3, 0.8 * (1 - f2) ** 3) * (0.35 + 0.65 * top)];
}
export const TOWELS = ['#24124c', '#4a2a68', '#7f4a7c', '#b8708a', '#dd9a8c', '#f6c396', '#ffe2b4', '#fff6dc'], STRIPE = ['#12123f', '#1d2560', '#2d3f8c', '#4460ae', '#6d8bcb', '#a9bfe2', '#dbe6f2', '#f6f8ff'];
/**
 * at(u, v) = a point of the towel in space (metres), sun = the way to the sun. dark 0 … 1 takes the light away.
 * What lies nearer to the eye hides what lies behind it. The blue border takes its colours from a second ramp.
 */
export function towelNet(ctx, V, at, { sun = [-0.72, 0.5, 0.42], nu = 44, nv = 30, dark = 0, ramp = TOWELS, stripe = STRIPE, flat = 0.0 } = {}) {
  const S = unitOf(sun), P = [], Q = []; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const p = at(i / nu, j / nv), q = V.p(...p); P.push(p); Q.push(q); if (q[3] > 0.1) { x0 = Math.min(x0, q[0]); y0 = Math.min(y0, q[1]); x1 = Math.max(x1, q[0]); y1 = Math.max(y1, q[1]); } }
  if (x1 < -40 || x0 > 1960 || y1 < -40 || y0 > 1120) return;
  const tiles = [], eyeAt = [V.x, V.y, V.z], m = nu + 1, at2 = (i, j) => P[clamp(j, 0, nv) * m + clamp(i, 0, nu)];
  const tones = P.map((p, id) => { const i = id % m, j = (id - i) / m; let n = unitOf(crossed(minus(at2(i + 1, j), at2(i - 1, j)), minus(at2(i, j + 1), at2(i, j - 1)))); if (dot(n, minus(eyeAt, p)) < 0) n = n.map((k) => -k); const l = dot(n, S); return clamp((l > 0 ? 0.3 + 0.78 * l : 0.3 + 0.3 * l) + 0.1 * (p[1] / 0.45 - 0.5) + flat - 0.42 * (p[3] ?? 0)) * (1 - dark); });
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * m + i, b = a + 1, c = a + m + 1, d = a + m, far = (Q[a][3] + Q[b][3] + Q[c][3] + Q[d][3]) / 4, v = (j + 0.5) / nv; if (Math.min(Q[a][3], Q[b][3], Q[c][3], Q[d][3]) < 0.08) continue; tiles.push([far, a, b, c, d, 0, (v > 0.77 && v < 0.87) || (v > 0.13 && v < 0.23)]); }
  tiles.sort((p, q) => q[0] - p[0]);
  const box = [x0 - 6, y0 - 6, x1 + 6, y1 + 6], half = (a, b) => [(Q[a][0] + Q[b][0]) / 2, (Q[a][1] + Q[b][1]) / 2], paint = (g) => { g.lineWidth = 1.4; g.lineJoin = 'round'; for (const [, a, b, c, d, , s] of tiles) {
    const across = tones[b] + tones[c] - tones[a] - tones[d], along2 = tones[c] + tones[d] - tones[a] - tones[b], wide = Math.max(Math.abs(across), Math.abs(along2)); let col;
    if (wide < 0.06) col = inkOf((tones[a] + tones[b] + tones[c] + tones[d]) / 4, s); else { const [p, q, l0, l1] = Math.abs(across) > Math.abs(along2) ? [half(a, d), half(b, c), (tones[a] + tones[d]) / 2, (tones[b] + tones[c]) / 2] : [half(a, b), half(d, c), (tones[a] + tones[b]) / 2, (tones[c] + tones[d]) / 2]; col = g.createLinearGradient(p[0], p[1], q[0], q[1]); col.addColorStop(0, inkOf(l0, s)); col.addColorStop(1, inkOf(l1, s)); }
    g.fillStyle = col; g.strokeStyle = col; g.beginPath(); g.moveTo(Q[a][0], Q[a][1]); g.lineTo(Q[b][0], Q[b][1]); g.lineTo(Q[c][0], Q[c][1]); g.lineTo(Q[d][0], Q[d][1]); g.closePath(); g.fill(); g.stroke(); } };
  lightMap(ctx, ramp, paint, { box, other: stripe });
}
/** The shade the towel throws on the plane below it */
export function netShade(ctx, V, at, light, floor, colour = 'rgba(13,8,52,.5)') {
  const pts = []; for (let i = 0; i <= 12; i++) for (let j = 0; j <= 8; j++) { const p = at(i / 12, j / 8), s = shadeOf(p, light, floor); pts.push([p[0], p[2]], [s[0], s[2]]); }
  face(ctx, V, hull2(pts).map(([x, z]) => [x, floor, z]), colour);
}
const WOOD36 = { lit: '#e2a27c', mid: '#a5667a', low: '#573468', deep: '#2c1a4a' };
/** The round table: c = [x, y, z] of its middle, R = radius, turn = how far it has been turned. inside(ctx) draws on its top (light, shade) */
export function roundTop(ctx, V, [cx, y, cz], R, turn = 0, { inside = null, dim = 0 } = {}) {
  const ring = (r, h = 0, n = 150) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i * TAU) / n), y + h, cz + r * Math.sin((i * TAU) / n)]), d = (c) => mixc(c, '#1a1344', dim);
  const low = V.cut(ring(R, -0.085)); if (low.length > 2) { const s = poly(low.map((p) => p.slice(0, 2))); fill(ctx, s, d('#3a2154')); if (V.pitch < 1.2) { const mid = V.cut(ring(R, -0.045)); fill(ctx, poly(mid.map((p) => p.slice(0, 2))), d('#5a3565')); } }
  face(ctx, V, ring(R), [[cx - R, y, cz + 0.4 * R], [cx + R, y, cz - 0.4 * R], d(WOOD36.mid), d(WOOD36.low), d(WOOD36.deep)], [[[cx - R, y, cz + 0.3 * R], [cx - 0.1 * R, y, cz], WOOD36.lit, 0.8, '#1a1344', dim]], () => {
    const co = Math.cos(turn), si = Math.sin(turn), at = (a, b) => [cx + a * co - b * si, y, cz + a * si + b * co];
    for (let i = -3; i <= 3; i++) { const o = i * 0.34, l = Math.sqrt(Math.max(0, (0.9 * R) ** 2 - o * o)), q = V.cut([at(-l, o), at(l, o), at(l, o + 0.009), at(-l, o + 0.009)]); if (q.length > 2) fill(ctx, poly(q.map((p) => p.slice(0, 2))), 'rgba(24,12,56,.62)'); const j = 0.55 * Math.sin(i * 2.3), e = V.cut([at(j, o), at(j + 0.008, o), at(j + 0.008, o + 0.34), at(j, o + 0.34)]); if (e.length > 2 && i < 3) fill(ctx, poly(e.map((p) => p.slice(0, 2))), 'rgba(24,12,56,.5)'); }
    for (const [r, w, col] of [[0.905 * R, 0.022, 'rgba(24,12,56,.6)'], [0.985 * R, 0.014, d('#ffc995')]]) { const a = V.cut(ring(r)), b = V.cut(ring(r - w)); if (a.length > 2 && b.length > 2) { ctx.beginPath(); for (const q of [a, b]) { q.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); } ctx.fillStyle = col; ctx.fill('evenodd'); } }
    for (let i = 0; i < 16; i++) { const a = turn + (i * TAU) / 16, p = V.p(cx + 0.95 * R * Math.cos(a), y, cz + 0.95 * R * Math.sin(a)); if (p[3] > 0.1) { ctx.beginPath(); ctx.ellipse(p[0], p[1], 0.017 * p[2], 0.017 * p[2] * Math.max(0.12, Math.sin(V.pitch)), 0, 0, TAU); ctx.fillStyle = d(i % 8 ? '#d9a06c' : '#8fe9ff'); ctx.fill(); } }
    if (inside) inside(ctx);
  });
}
const SHELL36 = { fill: '#a79dcb', lit: '#fff1d8', shade: '#4d4286' }, DARK36 = { fill: '#34336a', lit: '#8c86c8', shade: '#15143a' };
/** The robot arm, from above as well as from the side: base and tip are points in space; two links, a wrist, two fingers. plane = height on which its shade falls */
export function robotArm(ctx, V, base, tip, t, { reach = 1.15, side = 1, open = 0.4, high = 0.62, light = [0.8, -0.42, -0.1], plane = 0, a = 1, only = null } = {}) {
  const dx = tip[0] - base[0], dz = tip[2] - base[2], d = Math.min(Math.hypot(dx, dz), 1.96 * reach), u = [dx / (Math.hypot(dx, dz) || 1), dz / (Math.hypot(dx, dz) || 1)], h = Math.sqrt(Math.max(0, reach * reach - (d / 2) ** 2)), wrist = [tip[0] - u[0] * 0.3, tip[1] + 0.24, tip[2] - u[1] * 0.3], el = [base[0] + (u[0] * d) / 2 - u[1] * h * side, Math.max(base[1], high), base[2] + (u[1] * d) / 2 + u[0] * h * side];
  const Q = [base, el, wrist, tip].map((p) => V.p(...p)), S = [base, el, wrist, tip].map((p) => V.p(...shadeOf(p, light, plane)).slice(0, 2)); if (Math.min(...Q.map((q) => q[3])) < 0.15) return null;
  ctx.save(); ctx.globalAlpha *= a;
  if (only !== 'arm') line(ctx, S, 'rgba(13,8,52,.42)', 0.13 * Q[2][2], { cap: 'round' });
  if (only === 'shade') { ctx.restore(); return Q[3]; }
  const L1 = [-1, -0.45], link = (p, q, r0, r1) => { const s = limb([p.slice(0, 2), q.slice(0, 2)], [r0 * p[2], r1 * q[2]], { n: 10 }); solid(ctx, s, { ...SHELL36, light: L1, litW: 0.05 * q[2], shadeW: 0.075 * q[2] }); const mx = (v) => lerp(p[0], q[0], v), my = (v) => lerp(p[1], q[1], v), n = Math.atan2(q[1] - p[1], q[0] - p[0]) + Math.PI / 2, w = 0.05 * q[2]; line(ctx, [[mx(0.2), my(0.2)], [mx(0.8), my(0.8)]], '#4d4286', 0.012 * q[2], { a: 0.6 }); for (const v of [0.24, 0.76]) line(ctx, [[mx(v) - Math.cos(n) * w, my(v) - Math.sin(n) * w], [mx(v) + Math.cos(n) * w, my(v) + Math.sin(n) * w]], DARK36.fill, 0.024 * q[2]); };
  const joint = (p, r, on = 1) => { solid(ctx, circ(p[0], p[1], r * p[2]), { ...DARK36, light: L1, litW: 0.4 * r * p[2], shadeW: 0.6 * r * p[2] }); line(ctx, Array.from({ length: 25 }, (_, i) => [p[0] + 0.62 * r * p[2] * Math.cos((i * TAU) / 24), p[1] + 0.62 * r * p[2] * Math.sin((i * TAU) / 24)]), '#6fe6ff', 0.02 * p[2], { a: on }); };
  // fingers and palm lie lowest
  const va = Math.atan2(Q[3][1] - Q[1][1], Q[3][0] - Q[1][0]), kT = Q[3][2], n = [-Math.sin(va), Math.cos(va)], f = [Math.cos(va), Math.sin(va)], at = (p, a1, b1, k) => [p[0] + f[0] * a1 * k + n[0] * b1 * k, p[1] + f[1] * a1 * k + n[1] * b1 * k];
  const w2 = Q[2][2], palm = poly([at(Q[2], 0.04, -0.09, w2), at(Q[2], 0.13, -0.105, w2), at(Q[2], 0.15, 0, w2), at(Q[2], 0.13, 0.105, w2), at(Q[2], 0.04, 0.09, w2)]);
  for (const s of [-1, 1]) { solid(ctx, limb([at(Q[2], 0.12, s * 0.085, w2), at(Q[2], 0.24, s * (0.1 + 0.05 * open), w2), at(Q[3], 0.05, s * (0.03 + 0.075 * open), kT)], [0.036 * kT, 0.034 * kT, 0.022 * kT], { n: 14 }), { ...SHELL36, light: L1, litW: 0.02 * kT, shadeW: 0.03 * kT }); fill(ctx, circ(...at(Q[2], 0.24, s * (0.1 + 0.05 * open), w2), 0.02 * w2), DARK36.fill); fill(ctx, circ(...at(Q[3], 0.045, s * (0.028 + 0.075 * open), kT), 0.017 * kT), '#8fe9ff'); }
  solid(ctx, palm, { ...DARK36, light: L1, litW: 0.03 * w2, shadeW: 0.05 * w2 });
  link(Q[1], Q[2], 0.075, 0.062); joint(Q[2], 0.088, 0.7 + 0.3 * Math.sin(t * 6)); link(Q[0], Q[1], 0.105, 0.085); joint(Q[1], 0.12, 0.8);
  ctx.restore(); return Q[3];
}
/** The card on its stand beside the table: here the machine grades. An empty box, a check in it, and wiped clean again. [x, y, z] = the middle of its top */
export function gradeStand(ctx, V, [x, y, z], floor, { tick = 0, wiped = 0, light = [0.8, -0.42, -0.1], sun = [-0.72, 0.5, 0.42], half = 0.42, only = null } = {}) {
  if (V.depth(x, y, z) < 0.4) return; const hy = (y - floor) / 2, c = boxCorners([x, floor + hy, z], [half, hy, half], [0, 0.06, 0]);
  if (only !== 'stand') boxShade(ctx, V, c, light, 'rgba(14,8,46,.6)', floor); if (only === 'shade') return; solidBox(ctx, V, c, { fill: '#7d4c69', lit: '#c98a7c', shade: '#38204f' }, sun, { grain: 0.5 });
  const mid = [3, 6].reduce((s, i) => s.map((v, k) => v + c[i][k] / 2), [0, 0, 0]), U = [0, 1, 2].map((k) => (c[2][k] - c[3][k]) / (2 * half)), D = [0, 1, 2].map((k) => (c[3][k] - c[7][k]) / (2 * half)), at = (a, b, h = 0.002) => [mid[0] + U[0] * a + D[0] * b, mid[1] + h, mid[2] + U[2] * a + D[2] * b], w = half * 0.88, on = E.sio(clamp(tick * 1.4)) * (1 - wiped), sheet4 = (dx, dy) => [at(-w + dx, -w + dy), at(w + dx, -w + dy), at(w + dx, w + dy), at(-w + dx, w + dy)];
  face(ctx, V, sheet4(0.02, 0.012), 'rgba(20,10,48,.55)'); face(ctx, V, sheet4(0, 0), [at(-w, w * 0.4), at(w, -w * 0.3), '#fff0cf', mixc('#ecc7b0', '#ffe2a8', on), mixc('#c795a4', '#f6c088', on)], [[at(w, w * 0.6), at(-w * 0.2, -w * 0.2), '#8a5c8e', 0.55 - 0.3 * on]]);
  planeText(ctx, V, 'GRADE', at(0, -0.19), U, D, 0.155, { font: 'sans', weight: 700, col: '#241a5c', track: 0.08 });
  onPlane(ctx, V, at(0, 0.1), U, D, (g) => { tickbox(g, 0, 0, 390, 1, { seed: 77, w: 38, col: '#241a5c' }); if (tick > 0 && wiped < 1) { g.globalAlpha *= 1 - wiped; check(g, 0, 0, 450, tick, { col: '#241a5c' }); } }, { unit: 1000 });
}
/**
 * Somebody seen from above. at = [x, z], dir = the way he faces (angle in the plan, 0 = to the right, up = +), y0 = the floor, hands = two points in space, step = walking phase,
 * lean 0 upright … 1 bent over a table: shoulders and head come forward, the back shows. Every arm has a shoulder, an elbow and a cuff.
 * part: 'floor' = only shadow and shoes (before the table is drawn), 'body' = all the rest
 */
export function personAbove(ctx, V, [x, z], dir, t, { y0 = -1.1, hands = null, lean = 0.5, step = 0, coat = { fill: '#8d8f86', lit: '#f3e2b8', shade: '#45425c' }, skin = { fill: '#a06a54', lit: '#f0b98c', shade: '#54324c' }, hair = { fill: '#2c1e46', lit: '#b07a8c', shade: '#120c2c' }, light = [0.8, -0.42, -0.1], part = null } = {}) {
  const F = [Math.cos(dir), Math.sin(dir)], S = [F[1], -F[0]], W = (f, s, y) => [x + F[0] * f + S[0] * s, y0 + y, z + F[1] * f + S[1] * s], p = (f, s, y) => V.p(...W(f, s, y)), q = (f, s, y) => p(f, s, y).slice(0, 2), k = p(0, 0, 1.4)[2]; if (p(0, 0, 1.7)[3] < 0.2) return;
  const sh = (list) => poly(hull2(list.map((w) => V.p(...shadeOf(w, light, y0)).slice(0, 2)))); if (part !== 'body') fill(ctx, sh([W(-0.14, -0.2, 0), W(0.1, -0.2, 0), W(0.1, 0.2, 0), W(-0.14, 0.2, 0), W(0, -0.24, 1.4), W(0, 0.24, 1.4), W(0.1, 0, 1.7)]), 'rgba(13,8,52,.42)');
  const L1 = [-1, -0.4], st = Math.sin(step ?? 0), c0 = { ...coat, light: L1, litW: 0.07 * k, shadeW: 0.12 * k };
  if (step !== null && part !== 'body') for (const s of [-1, 1]) solid(ctx, blob([q(0.2 + 0.2 * st * s, s * 0.09 - 0.04, 0.03), q(0.2 + 0.2 * st * s, s * 0.09 + 0.04, 0.03), q(-0.06 + 0.2 * st * s, s * 0.09 + 0.045, 0.03), q(-0.06 + 0.2 * st * s, s * 0.09 - 0.045, 0.03)], 0.8), { fill: '#2c2560', light: L1, lit: '#8a7fc0', litW: 0.03 * k, shade: '#120d38', shadeW: 0.05 * k });
  if (part === 'floor') return;
  solid(ctx, blob([[-0.16, -0.19], [-0.17, 0.19], [0.06, 0.2], [0.12, 0], [0.06, -0.2]].map(([f, s]) => q(f, s, 0.95)), 0.9), { ...c0, fill: mixc(coat.fill, coat.shade, 0.4) });
  const f0 = 0.3 * lean, low = 0.14 * lean, UP = 0.3, FORE = 0.27, H = hands ?? [-1, 1].map((s) => W(0.24, s * 0.26, 0.95));
  // the back, from the hips to the shoulders
  solid(ctx, limb([q(-0.03, 0, 0.98), q(f0 * 0.5 - 0.03, 0, 1.24 - low * 0.4), q(f0 - 0.01, 0, 1.36 - low)], [0.155 * k, 0.165 * k, 0.17 * k], { n: 24 }), { ...c0, litW: 0.09 * k, shadeW: 0.14 * k }); if (lean > 0.4) line(ctx, [q(-0.12, 0.01, 1.02), q(f0 * 0.5 - 0.04, 0.014, 1.3 - low * 0.4), q(f0 - 0.06, 0, 1.4 - low)], coat.shade, 0.012 * k, { a: 0.45 * seg(lean, 0.4, 0.8), cap: 'round' });
  H.forEach((h, i) => { const s = i ? 1 : -1, a3 = W(f0 + 0.01, s * 0.185, 1.36 - low), way = minus(h, a3), far = Math.hypot(...way), stretch = Math.max(1, far / (UP + FORE - 0.004)), d = Math.max(0.14, far / stretch), along3 = (UP * UP - FORE * FORE + d * d) / (2 * d), bow = Math.sqrt(Math.max(0, UP * UP - along3 * along3)), dir3 = unitOf(way), o0 = [S[0] * s, -0.5, S[1] * s], side = unitOf(o0.map((v, j) => v - dot(o0, dir3) * dir3[j])), el3 = a3.map((v, j) => v + (dir3[j] * along3 + side[j] * bow) * stretch), a = V.p(...a3), b = V.p(...h), m = V.p(...el3), an = Math.atan2(b[1] - m[1], b[0] - m[0]), R = 0.052 * b[2], g = (u, v) => [b[0] + u * R * Math.cos(an) - v * R * Math.sin(an), b[1] + u * R * Math.sin(an) + v * R * Math.cos(an)], sk = { fill: skin.fill, light: L1, lit: skin.lit, shade: skin.shade };
    for (const v of [-0.7, -0.24, 0.24, 0.7]) solid(ctx, limb([g(0.5, v), g(1.9 - 0.4 * Math.abs(v), v * 1.25)], [0.27 * R, 0.21 * R], { n: 8 }), { ...sk, litW: 0.2 * R, shadeW: 0.24 * R }); solid(ctx, limb([g(-0.1, -s * 0.9), g(0.9, -s * 1.5)], [0.28 * R, 0.22 * R], { n: 8 }), { ...sk, litW: 0.2 * R, shadeW: 0.24 * R });
    solid(ctx, blob([g(-0.9, -0.62), g(0.7, -0.95), g(0.95, 0), g(0.7, 0.95), g(-0.9, 0.62)], 0.8), { ...sk, litW: 0.5 * R, shadeW: 0.6 * R });
    // sleeve: the forearm with its cuff, the elbow with its folds, the upper arm over it
    const wr = g(-1.0, 0), e2 = m.slice(0, 2), a2 = a.slice(0, 2), re = 0.066 * m[2], fold = (t0, deg, len) => { const u1 = [e2[0] - a2[0], e2[1] - a2[1]], u2 = [wr[0] - e2[0], wr[1] - e2[1]], l1 = Math.hypot(...u1) || 1, l2 = Math.hypot(...u2) || 1, inn = [u2[0] / l2 - u1[0] / l1, u2[1] / l2 - u1[1] / l1], l3 = Math.hypot(...inn) || 1, w0 = Math.atan2(inn[1] / l3, inn[0] / l3) + deg, p0 = [e2[0] + inn[0] / l3 * re * t0, e2[1] + inn[1] / l3 * re * t0]; line(ctx, [p0, [p0[0] - Math.cos(w0) * len * re, p0[1] - Math.sin(w0) * len * re]], coat.shade, 0.014 * m[2], { a: 0.7, cap: 'round' }); };
    solid(ctx, limb([e2, wr], [0.066 * m[2], 0.05 * b[2]], { n: 14 }), c0); const cx2 = (v) => [lerp(e2[0], wr[0], v), lerp(e2[1], wr[1], v)], nn = Math.atan2(wr[1] - e2[1], wr[0] - e2[0]) + Math.PI / 2, cw = 0.052 * b[2], cc = cx2(0.84); line(ctx, [[cc[0] - Math.cos(nn) * cw, cc[1] - Math.sin(nn) * cw], [cc[0] + Math.cos(nn) * cw, cc[1] + Math.sin(nn) * cw]], coat.shade, 0.012 * b[2], { a: 0.8 });
    solid(ctx, limb([a2, e2], [0.084 * a[2], 0.07 * m[2]], { n: 14 }), c0); fold(0.95, 0.35, 1.1); fold(0.95, -0.45, 0.9); });
  solid(ctx, blob([[-0.12, -0.15], [-0.13, 0.15], [-0.05, 0.245], [0.06, 0.215], [0.1, 0], [0.06, -0.215], [-0.05, -0.245]].map(([f, s]) => q(f + f0, s, 1.42 - low)), 0.9), c0);
  for (const s of [-1, 1]) line(ctx, [q(f0 - 0.09, s * 0.165, 1.43 - low), q(f0 + 0.0, s * 0.188, 1.43 - low), q(f0 + 0.06, s * 0.17, 1.42 - low)], coat.shade, 0.01 * k, { a: 0.55, cap: 'round' }); /* seams of the sleeves */
  const hx = f0 * 1.45 + 0.05, nod = 0.01 * Math.sin(t * 1.7), kH = p(hx, 0, 1.66)[2]; solid(ctx, circ(...q(hx + 0.115 + nod, 0, 1.56), 0.022 * kH), { fill: skin.fill, light: L1, lit: skin.lit, litW: 0.01 * kH, shade: skin.shade, shadeW: 0.016 * kH }); for (const s of [-1, 1]) fill(ctx, circ(...q(hx - 0.005, s * 0.1, 1.56), 0.022 * kH), skin.shade);
  const head = blob([[-0.12, 0], [-0.08, 0.085], [0.02, 0.095], [0.1, 0.055], [0.115, 0], [0.1, -0.055], [0.02, -0.095], [-0.08, -0.085]].map(([f, s]) => q(hx + f + nod, s, 1.66)), 1); solid(ctx, head, { ...hair, light: L1, litW: 0.045 * kH, shadeW: 0.07 * kH }); solid(ctx, circ(...q(hx - 0.13 + nod, 0, 1.68), 0.052 * kH), { ...hair, light: L1, litW: 0.03 * kH, shadeW: 0.04 * kH }); line(ctx, [q(hx + 0.1 + nod, 0.01, 1.7), q(hx - 0.02, 0.018, 1.72), q(hx - 0.09, 0, 1.7)], hair.lit, 0.008 * kH, { a: 0.5 });
}
/** Four walls that fold up round the table like the sides of a box. b = [x0, x1, z0, z1], up(i) 0 … 1 for left, far, right, near, seen(i) = how far each of them has come up out of the floor */
export function foldedRoom(ctx, V, [x0, x1, z0, z1], floor, high, up, { door = [-0.42, 0.42, 2.05], dark = 0, seen = (i) => E.sio(clamp(up(i) / 0.35)) } = {}) {
  const c = (z0 + z1) / 2, sides = [[[x0, z1], [x0, z0], [-1, 0], '#33276e', '#241a56'], [[x0, z1], [x1, z1], [0, 1], '#5d4890', '#3b2d74'], [[x1, z0], [x1, z1], [1, 0], '#c98683', '#6d4a80'], [[x1, z0], [x0, z0], [0, -1], '#46377e', '#2a1f5c']];
  sides.forEach(([[ax, az], [bx, bz], n, lit0, low0], i) => { const u = up(i), lit = mixc(lit0, '#33276b', dark), low = mixc(low0, '#1f1850', dark); const shown = seen(i); if (shown <= 0) return; ctx.save(); ctx.globalAlpha *= shown; const a = Math.PI / 2 * Math.min(1.06, u), out = high * Math.cos(a), h = high * Math.sin(a), P0 = (s, v) => [lerp(ax, bx, s) + n[0] * out * v, floor + h * v, lerp(az, bz, s) + n[1] * out * v];
    face(ctx, V, [P0(0, 0), P0(1, 0), P0(1, 1), P0(0, 1)], [P0(0.5, 0), P0(0.5, 1), low, lit], [[P0(0.5, 1), P0(0.5, 0.1), mixc(lit0, '#ffd9a4', i === 2 ? 0.6 : 0.25), i === 2 ? 0.7 : 0.4, mixc('#33276b', '#ffd9a4', i === 2 ? 0.6 : 0.25), dark]], () => {
      const bar = (v0, v1, col) => { const q = V.cut([P0(0, v0), P0(1, v0), P0(1, v1), P0(0, v1)]); if (q.length > 2) fill(ctx, poly(q.map((p) => p.slice(0, 2))), col); }; bar(0, 0.045, mixc(low, '#120b38', 0.5)); bar(0.045, 0.055, mixc(lit, '#ffe0b0', 0.4));
      if (i === 2) { const s0 = (c + door[0] - z0) / (z1 - z0), s1 = (c + door[1] - z0) / (z1 - z0), v1 = door[2] / high, q = (p0, p1, v, col) => { const r = V.cut([P0(p0, 0), P0(p1, 0), P0(p1, v), P0(p0, v)]); if (r.length > 2) fill(ctx, poly(r.map((p) => p.slice(0, 2))), col); }; q(s0 - 0.03, s1 + 0.03, v1 + 0.03, '#ffd9a4'); q(s0, s1, v1, '#170f3c'); } });
    const e = V.cut([P0(0, 1), P0(1, 1), P0(1, 0.985), P0(0, 0.985)]); if (e.length > 2) fill(ctx, poly(e.map((p) => p.slice(0, 2))), mixc(lit, '#ffe6b8', 0.6)); ctx.restore(); });
  // the corners of the room lie in shade
  for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) { const a = V.p(x, floor, z), b = V.p(x, floor + high, z), u = Math.min(up(0), up(1), up(2), up(3)); if (u > 0.9 && b[3] > 0.1) line(ctx, [a.slice(0, 2), b.slice(0, 2)], '#170f3c', 3, { a: 0.55 * seg(u, 0.9, 1) }); }
}
// ---------- coins, more and more of them, until the towel has gone: a heap reckoned coin by coin, every one slides down until it comes to rest on those below it ----------
/** The near left corner of the towel stays free: no coin reaches to the left of x and before z at the same time */
const FREE36 = [-0.13, -0.09];
export const HEAP36 = (() => {
  const G = 84, S = 2.1, cell = S / G, H = new Float64Array(G * G), TH = 0.034, out = [], mid = (i) => (i + 0.5) * cell - S / 2;
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) if (Math.abs(mid(i)) < 0.375 && Math.abs(mid(j)) < 0.25) H[j * G + i] = 0.1;
  const under = (x, z, r, f) => { const i0 = Math.max(0, Math.floor((x - r + S / 2) / cell)), i1 = Math.min(G - 1, Math.ceil((x + r + S / 2) / cell)), j0 = Math.max(0, Math.floor((z - r + S / 2) / cell)), j1 = Math.min(G - 1, Math.ceil((z + r + S / 2) / cell)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const dx = mid(i) - x, dz = mid(j) - z; if (dx * dx + dz * dz < r * r) f(dx, dz, j * G + i); } };
  const rest = (x, z, r) => { let n = 0, h = 0, xx = 0, zz = 0, hx = 0, hz = 0; under(x, z, r * 0.94, (dx, dz, k) => { n++; h += H[k]; xx += dx * dx; zz += dz * dz; hx += dx * H[k]; hz += dz * H[k]; }); let b = hx / xx, c = hz / zz; const m = h / n, g = Math.hypot(b, c), q = g > 0.62 ? 0.62 / g : 1; b *= q; c *= q; let up = 0; under(x, z, r * 0.94, (dx, dz, k) => { up = Math.max(up, H[k] - m - b * dx - c * dz); }); return [m + 0.72 * up, b, c, g]; };
  const N = 112; let dice = 0;
  for (let i = 0; i < N; i++) {
    const g = i / (N - 1), r = 0.1 + 0.022 * rn(i * 5 + 1); let x = 0.24, z = -0.5; // the first one lies on the bare wood, before the towel
    for (let go = 0; i && go < 30; go++) {
      const q = (0.12 + 0.13 * g ** 0.6) * Math.sqrt(-2 * Math.log(1 - 0.88 * rn(++dice * 11 + 3))), a = TAU * rn(dice * 7 + 2); x = 1.35 * q * Math.cos(a) + 0.07; z = 1.05 * q * Math.sin(a) + 0.05;
      for (let n = 0; n < 18; n++) { const [, b, c, s] = rest(x, z, r); if (s < 0.3) break; x -= (b / s) * 0.026; z -= (c / s) * 0.026; }
      if (!(x - r < FREE36[0] && z - r < FREE36[1]) && z > -0.42) break;
    }
    const [y, b, c] = rest(x, z, r), l = Math.hypot(b, 1, c); out.push({ x, y: y + TH / 2, z, n: [-b / l, 1 / l, -c / l], r, spin: 1.1 * (rn(i * 13 + 4) - 0.5) });
    under(x, z, r, (ex, ez, k) => { H[k] = Math.max(H[k], y + b * ex + c * ez + TH); });
  }
  return out;
})();
const GOLD36 = [['#5a2c4c', '#a35d3c', '#e3a043', '#ffd577', '#fff0b4'], ['#3a1c44', '#7a3f38', '#b06a30', '#dd9a44', '#f6c974']], gold36 = (row, l) => { const x = clamp(l) * 3.999, i = Math.floor(x); return mixc(GOLD36[row][i], GOLD36[row][i + 1], x - i); };
/** One coin that lies or tumbles: P = its middle, n = the way its face looks, r = radius, l = how much light it gets. all in metres and in space */
export function flatCoin(ctx, V, P, n, r, l, { spin = 0, th = 0.034, sun = [-0.72, 0.5, 0.42], dim = 0, tint = '#231a58' } = {}) {
  const far = V.depth(...P); if (far < 0.2) return; const R = (r * V.F) / far, N = R > 90 ? 64 : R > 40 ? 44 : 28, S = unitOf(sun), d = (c) => mixc(c, tint, dim);
  const a = unitOf(crossed(Math.abs(n[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], n)), b = crossed(n, a), up = dot(n, minus([V.x, V.y, V.z], P)) > 0 ? 1 : -1;
  const at = (q, w, o) => { const u = r * q * Math.cos(w), v = r * q * Math.sin(w); return V.p(P[0] + a[0] * u + b[0] * v + n[0] * o, P[1] + a[1] * u + b[1] * v + n[1] * o, P[2] + a[2] * u + b[2] * v + n[2] * o).slice(0, 2); }, ring = (o, q = 1, m = N) => Array.from({ length: m }, (_, j) => at(q, (j * TAU) / m, o));
  const top = (th / 2) * up, near = ring(top), back = ring(-top), phi = Math.atan2(dot(b, S), dot(a, S));
  fill(ctx, poly(hull2([...near, ...back])), d(gold36(1, l * 0.8)));
  if (R > 26) line(ctx, Array.from({ length: 13 }, (_, j) => at(1, phi - 1.5 + j * 0.25, -top * 0.1)), d(gold36(1, l * 0.8 + 0.4)), Math.max(1.2, th * 0.3 * (R / r)), { a: 0.8, cap: 'round' });
  fill(ctx, poly(near), d(gold36(0, l)));
  const moon = (w0, w1, deep, col) => { const m = 18, o = [], i = []; for (let j = 0; j <= m; j++) { const v = j / m, w = lerp(w0, w1, v); o.push(at(1, w, top)); i.push(at(1 - deep * Math.sin(Math.PI * v) ** 0.8, w, top)); } fill(ctx, poly([...o, ...i.reverse()]), col); };
  if (R > 12) { moon(phi + 2.0, phi + 4.3, 0.2, d(gold36(0, l - 0.24))); moon(phi - 1.25, phi + 1.25, 0.15, d(gold36(0, l + 0.3))); line(ctx, ring(top, 0.73, Math.max(24, N * 0.7 | 0)), d(gold36(0, l - 0.34)), Math.max(1.1, 0.045 * R), { close: true }); }
  if (R > 30) { const nf = n.map((v) => v * up), h = minus([0, 0.35, 1], nf.map((v) => v * (nf[1] * 0.35 + nf[2]))), eu = unitOf(h), er = crossed(nf, eu), c = Math.cos(spin), s = Math.sin(spin), mk = (u, v) => { const x = r * (u * c - v * s), y = r * (u * s + v * c); return V.p(...P.map((p, q) => p + er[q] * x + eu[q] * y + n[q] * top)).slice(0, 2); }; line(ctx, [mk(-0.33, 0.0), mk(-0.09, -0.25), mk(0.36, 0.28)], d(gold36(0, l - 0.36)), Math.max(1.6, 0.11 * R), { cap: 'round' }); }
}
/** when(i) = the moment coin i lands, to(x, y, z) brings a point of the heap into the room (turn = how far it is turned). dim 0 … 1 = the light goes */
export function coinHeap(ctx, V, to, t, when, { dim = 0, sun = [-0.72, 0.5, 0.42], drop = 0.3, from = 1.9, turn = 0, tint = '#231a58' } = {}) {
  const co = Math.cos(turn), si = Math.sin(turn), S = unitOf(sun), list = [], lying = [];
  for (let i = 0; i < HEAP36.length; i++) {
    const w = when(i); if (t < w - drop) continue; const c = HEAP36[i], u = seg(t, w - drop, w), hop = u >= 1 ? 0.045 * Math.abs(Math.sin((t - w) * 17)) * Math.exp(-(t - w) * 10) : 0, up = (1 - u ** 1.7) * from + hop, P = to(c.x, c.y + up, c.z), roll = (1 - u) * (4 + 5 * rn(i)) + (u >= 1 ? 0.16 * Math.sin((t - w) * 31 + i) * Math.exp(-(t - w) * 9) : 0), k = rn(i * 3) * TAU;
    let n = [c.n[0] * co - c.n[2] * si, c.n[1], c.n[0] * si + c.n[2] * co]; if (Math.abs(roll) > 1e-3) { const e = [Math.cos(k), 0, Math.sin(k)], cr = crossed(e, n), dt = dot(e, n), cs = Math.cos(roll), sn = Math.sin(roll); n = n.map((v, q) => v * cs + cr[q] * sn + e[q] * dt * (1 - cs)); }
    if (u >= 1) lying.push([P[0], P[1], P[2], c.r]); list.push([V.depth(...P) - 0.55 * (c.y + up), P, n, c, u]);
  }
  if (!list.length) return; list.sort((p, q) => q[0] - p[0]);
  for (const [, P, n, c, u] of list) { const side = clamp((c.x + 0.42) / 0.95), l = clamp(0.34 + 0.6 * Math.abs(dot(n, S)) - (u >= 1 ? 0.5 * side * side : 0) + 0.12 * (c.y / 0.4)); flatCoin(ctx, V, P, n, c.r, l, { spin: c.spin, sun, dim, tint }); }
}
/** The long shade of what lies there so far, on the plane y: every coin throws its own, all in one stroke */
export function heapShade(ctx, V, to, t, when, light, y, colour = 'rgba(13,8,52,.5)') {
  ctx.beginPath(); let any = false;
  HEAP36.forEach((c, i) => { const w0 = when(i); if (t < w0 - 0.02) return; const pts = [], out = E.out(seg(t, w0 - 0.02, w0 + 0.12)); /* it runs out from under the coin when that has landed */ for (let k = 0; k < 9; k++) { const w = (k * TAU) / 9, p = to(c.x + c.r * Math.cos(w), c.y + 0.015, c.z + c.r * Math.sin(w)), s = shadeOf(p, light, y); pts.push([lerp(p[0], s[0], out), lerp(p[2], s[2], out)]); if (c.y < 0.16) pts.push([p[0], p[2]]); } const q = V.cut(hull2(pts).map(([x, z]) => [x, y, z])); if (q.length > 2) { any = true; q.forEach((p, j) => (j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); } });
  if (any) { ctx.fillStyle = colour; ctx.fill(); }
}
/** The towel once it is neatly folded: two thick folds of terry with a blue border. to(x, y, z) brings it into the room, its near edge lies at z = -0.25 */
export const CLOTH36 = { cream: ['#ffdcae', '#f4b896', '#d08c8c', '#5f7dc4'], lilac: ['#e6d2f2', '#b9a0d8', '#8a73b8', '#f0b08e'], rose: ['#ffd0b8', '#dc9a9a', '#a8688a', '#5a4a98'], teal: ['#bfe6da', '#6fa8b0', '#41718e', '#ffd9a8'] };
export function foldedStack(ctx, V, to, { w = 0.75, d = 0.5, h = 0.1, dim = 0, back = 0, cloth = 'cream' } = {}) {
  const hue = CLOTH36[cloth], own = (x) => (cloth === 'cream' ? x : mixc(x, hue[1], 0.62)), c = (x, side = 0) => mixc(mixc(own(x), '#1b1348', side ? 0.12 * back : 0.78 * back), '#231a58', dim), R = 0.035, x0 = -w / 2, x1 = w / 2, z0 = -d / 2, z1 = d / 2, flat = (list) => V.cut(list.map((p) => to(...p))).map((p) => p.slice(0, 2));
  const rim = (y, o = 0) => { const pts = []; for (const [cx, cz, a0] of [[x1 - R, z0 + R, -Math.PI / 2], [x1 - R, z1 - R, 0], [x0 + R, z1 - R, Math.PI / 2], [x0 + R, z0 + R, Math.PI]]) for (let i = 0; i <= 5; i++) { const a = a0 + (i / 5) * (Math.PI / 2); pts.push([cx + (R + o) * Math.cos(a), y, cz + (R + o) * Math.sin(a)]); } return pts; };
  const k = V.p(...to(x0, 0, z0))[2];
  for (const [y0, y1] of [[0.004, 0.052], [0.05, h]]) { // two folds, each a soft roll: a dark crease below, a light back above
    const b = [], m = 5; for (let i = 0; i <= m; i++) { const v = i / m; b.push(rim(lerp(y0, y1, v), 0.014 * Math.sin(Math.PI * v))); }
    const whole = poly(hull2(flat([...b[0], ...b[2], ...b[3], ...b[5]]))); fill(ctx, whole, c('#a8627a')); ctx.save(); whole(ctx.beginPath() ?? ctx); ctx.clip();
    const side = (i0, i1, lo, hi, sun = 0) => { for (let i = 0; i < m; i++) { const e = b[i], f = b[i + 1], q = flat([...e.slice(i0, i1 + 1), ...f.slice(i0, i1 + 1).reverse()]); if (q.length > 2) { const tone = c(mixc(lo, hi, ((i + 0.6) / m) ** 1.4), sun); fill(ctx, poly(q), tone); ctx.strokeStyle = tone; ctx.lineWidth = 1; ctx.stroke(); } } };
    b.forEach((r) => r.push(r[0])); side(23, 24, '#9c5674', '#f0b08e'); side(18, 23, '#b0667a', '#ffcf9c', 1); side(12, 18, '#c98084', '#ffe6b8', 1); side(0, 6, '#6d3d68', '#b8708a'); ctx.restore();
  }
  const top = rim(h), q = flat(top); if (q.length < 3) return; const sh = poly(q), A = V.p(...to(x0, h, 0)), B = V.p(...to(x1, h, 0));
  fill(ctx, sh, grad(ctx, A[0], A[1], B[0], B[1], c(hue[0]), [0.45, c(hue[1])], [1, c(hue[2])]));
  clipTo(ctx, sh, () => {
    for (const [a, b2, col] of [[z0 + 0.075, z0 + 0.135, '#5f7dc4'], [z0 + 0.15, z0 + 0.163, '#5f7dc4']]) { const s = flat([[x0 - 0.02, h, a], [x1 + 0.02, h, a], [x1 + 0.02, h, b2], [x0 - 0.02, h, b2]]); if (s.length > 2) fill(ctx, poly(s), grad(ctx, A[0], A[1], B[0], B[1], c(mixc(hue[3], '#ffffff', 0.45)), [0.5, c(mixc(col, hue[3], cloth === 'cream' ? 0 : 1))], [1, c(mixc(hue[3], '#231a58', 0.35))])); }
    if (k > 120) speck2(ctx, B[0], B[1], lerp(A[0], B[0], 0.2), A[1], mixc(own('#a4567a'), '#1b1348', 0.78 * back), '#231a58', dim, 0.6);
  });
  const e = flat([...rim(h, 0.001).slice(12), rim(h, 0.001)[0]]); if (e.length > 2) line(ctx, e, c('#fff0c8', 1), Math.max(1.2, 0.006 * k), { a: 0.85 });
}
// =====================================================================================================================
// 3.04  A TOWEL AS A MOUNTAIN RANGE, the sun in the notch behind it: crests glow, everything that looks at us lies in the shade.
// The folds run down from the places where the cloth is pulled up, so a hand from the sky can really pull a mountain higher.
// =====================================================================================================================
export const RIDGES = ['#0d0830', '#1c1249', '#33216b', '#573a8c', '#8a5f9f', '#c98a9c', '#f6b98c', '#ffe0a4', '#fffbe2'], BORDER = ['#090c30', '#0f1850', '#1b2f7c', '#3052a6', '#5c7fc6', '#93aede', '#c9d3ea', '#fff0cf', '#fffbe2'];
const ridge = (a, round = 0.03) => 1 - Math.sqrt(Math.sin(a) ** 2 + round);
/** Where the cloth is pulled up: x, z, height, width, number of folds, seed. The second one is the mountain the machine goes for */
export const PEAKS = [
  { x: -1.62, z: 3.05, h: 1.18, r: 1.5, n: 7, s: 0.4 },
  { x: 1.12, z: 2.75, h: 1.02, r: 1.3, n: 7, s: 2.1 },
  { x: -3.7, z: 3.7, h: 1.42, r: 1.7, n: 6, s: 4.2 },
  { x: 3.7, z: 3.6, h: 1.36, r: 1.7, n: 6, s: 5.3 },
];
/** o = { pull −1 … 1: how far the second mountain is pulled up (or has slumped), wave: { u seconds since it fell, a } } */
export const rangeHeight = ({ pull = 0, wave = null } = {}) => {
  const P0 = PEAKS.map((p, i) => (i === 1 ? { ...p, h: p.h + (pull > 0 ? 0.44 : 0.42) * pull, r: p.r * (1 + 0.1 * Math.max(0, pull)), e: 1.25 - 0.45 * Math.max(0, pull) + 0.7 * Math.max(0, -pull), deep: 1 + 0.7 * Math.max(0, pull) } : { ...p, e: 1.25, deep: 1 }));
  return (x, z) => {
    let sum = 0;
    for (const p of P0) {
      const dx = x - p.x, dz = (z - p.z) * 1.25, d = Math.hypot(dx, dz), q = d / p.r;
      if (q > 3) continue;
      const a = Math.atan2(dz, dx), folds = ridge((p.n * a) / 2 + 0.7 * Math.sin(2 * a + p.s) + p.s + 0.5 * q, 0.03 + 0.16 * q * q) * 0.36 * p.deep * Math.min(1, q * 1.5) * Math.exp(-0.75 * q) * clamp(2.6 - q);
      sum += Math.exp(9 * p.h * (Math.exp(-(q ** p.e)) + folds * 0.62));
    }
    const near = clamp((2.5 - z) / 1.6);
    let y = Math.log(sum + 1) / 9 + 0.17 * near * ridge(1.75 * z + 0.75 * Math.sin(0.9 * x + 0.6) + 0.35 * Math.sin(2.1 * x + 2), 0.12) + 0.05 * near * ridge(2.6 * x + 1.2 * z + 1, 0.2);
    if (wave && wave.u > 0) { const d = Math.hypot(x - P0[1].x, (z - P0[1].z) * 1.25), f = d - 1.7 * wave.u; y += wave.a * 0.2 * Math.exp(-3.2 * f * f) * Math.cos(6 * f) * Math.exp(-1.1 * wave.u) * clamp(3 * d); }
    return y;
  };
};
/** The highest point of a net above every step-th column of the picture */
const skyline = (rows, step) => {
  const n = Math.ceil(1980 / step), out = Array.from({ length: n + 1 }, (_, k) => [-30 + k * step, 1e9]);
  for (const row of rows) for (let i = 1; i < row.length; i++) {
    const [ax, ay] = row[i - 1].p, [bx, by] = row[i].p;
    for (let k = Math.max(0, Math.ceil((ax + 30) / step)); k <= n && -30 + k * step <= bx; k++) { const y = lerp(ay, by, clamp((out[k][0] - ax) / (bx - ax || 1))); if (y < out[k][1]) out[k][1] = y; }
  }
  return out.filter((p) => p[1] < 1e8);
};
/** The range itself. sun = [x, y, z] in space */
export function towelRange(ctx, V, height, { sun = [0, 1, 9], x0 = -4.2, x1 = 4.2, z0 = 0.62, z1 = 4.3, nx = 128, nz = 84, haze = 1, dark = 0 } = {}) {
  // more points where the machine pulls
  const rows = [], across = (() => { const w = Array.from({ length: nx + 1 }, (_, i) => 1 + 1.6 * Math.exp(-(((lerp(x0, x1, i / nx) - PEAKS[1].x) / 0.75) ** 2))), sum = w.reduce((a, b) => a + b, 0) - w[0]; let at = 0; return w.map((v, i) => { if (i) at += v / sum; return lerp(x0, x1, at); }); })();
  for (let j = 0; j <= nz; j++) {
    const z = lerp(z0, z1, (j / nz) ** 1.45), wide = lerp(0.36, 1, clamp((z - z0) / (z1 - z0)) ** 0.8);
    rows.push(across.map((a) => { const x = a * wide, y = height(x, z); return { x, y, z, p: V.p(x, y, z), l: 0 }; }));
  }
  // the way each spot faces, taken from its neighbours in the net: never finer than the net itself, so no fold can fall through it
  rows.forEach((row, j) => row.forEach((q, i) => {
    const a = row[Math.max(0, i - 1)], b = row[Math.min(nx, i + 1)], c = rows[Math.max(0, j - 1)][i], d = rows[Math.min(nz, j + 1)][i];
    const n = unitOf(crossed([d.x - c.x, d.y - c.y, d.z - c.z], [b.x - a.x, b.y - a.y, b.z - a.z]));
    q.l = dot(n, unitOf([(sun[0] - q.x) * 0.55, 0.32, 0.62]));
  }));
  // from far to near: how far below the last crest does a point lie on the screen? Close to a crest the cloth is thin and the sun shines through
  const crest = Array(nx + 1).fill(1e9), last = Array(nx + 1).fill(1e9), foot0 = Array(nx + 1).fill(0);
  for (let j = nz; j >= 0; j--) rows[j].forEach((q, i) => {
    const y = q.p[1];
    if (y < last[i] - 0.01) { crest[i] = y; foot0[i] = 0; } else foot0[i] = y - crest[i];
    last[i] = y;
    const away = clamp((q.z - 1.0) / 3.1), side = Math.exp(-(((q.x - sun[0]) / 2.6) ** 2));
    q.v = clamp(0.1 + 0.2 * away * haze + 0.62 * clamp(q.l) * (0.45 + 0.55 * side) - 0.16 * clamp(-q.l) + (0.3 + 0.42 * side) * Math.exp(-foot0[i] / (14 + 10 * side)) * (0.35 + 0.65 * away)) * (1 - dark);
  });
  const band = (z) => (z > 1.86 && z < 2.05) || (z > 2.14 && z < 2.18);
  lightMap(ctx, RIDGES, (g) => {
    for (let j = nz - 1; j >= 0; j--) {
      const far = rows[j + 1], near = rows[j], blue = band((far[0].z + near[0].z) / 2);
      const tall = Math.max(...near.map((q, i) => Math.abs(q.p[1] - far[i].p[1]))), cuts = Math.min(6, Math.max(1, Math.round(tall / 14)));
      let from = far.map((q) => ({ X: q.p[0], Y: q.p[1], v: q.v }));
      for (let c = 1; c <= cuts; c++) {
        const to = near.map((q, i) => ({ X: lerp(far[i].p[0], q.p[0], c / cuts), Y: lerp(far[i].p[1], q.p[1], c / cuts), v: lerp(far[i].v, q.v, c / cuts) }));
        const a = to[0].X, b = to[nx].X, style = g.createLinearGradient(a, 0, b, 0);
        if (Math.min(...from.map((q) => q.Y)) > 1090) break;
        let u0 = 0;
        for (let i = 0; i <= nx; i++) { u0 = Math.max(u0, clamp((to[i].X - a) / (b - a || 1))); style.addColorStop(u0, inkOf((to[i].v + from[i].v) / 2, blue)); }
        g.beginPath();
        from.forEach((q, i) => (i ? g.lineTo(q.X, q.Y - 0.8) : g.moveTo(q.X, q.Y - 0.8)));
        for (let i = nx; i >= 0; i--) g.lineTo(to[i].X, to[i].Y + 2.4);
        g.closePath();
        g.fillStyle = style;
        g.fill();
        from = to;
      }
    }
  }, { other: BORDER });
  // the outline against the sky: loops of terry, lit from behind
  if (dark < 1) { const mid = V.p(sun[0], sun[1], sun[2])[0]; terry(ctx, skyline(rows, 12), V.F * 0.0075, ['#8a5a94', '#ffe9b4'], { a: 0.8 * (1 - dark), seed: 5, lit: (x) => 0.25 + 0.85 * Math.exp(-(((x - mid) / 620) ** 2)) }); }
  return rows;
}
/** Loops of terry along a line of points: up close a towel is a meadow of small loops. colours = [in the shade, in the light], lit(x) = how much light falls there */
export function terry(ctx, pts, size, colours, { a = 1, seed = 0, lit = () => 1, gap = 0.42 } = {}) {
  const steps = 5, paths = Array.from({ length: steps }, () => []);
  let rest = 0, n = 0;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], l = Math.hypot(x1 - x0, y1 - y0), step = size * gap;
    if (Math.abs(y1 - y0) > 3 * Math.abs(x1 - x0) + 6) { rest = 0; continue; } // here one mountain stands before another
    let u = rest;
    for (; u < l; u += step, n++) {
      const x = lerp(x0, x1, u / l), y = lerp(y0, y1, u / l) + size * 0.3 * (rn(n * 7 + seed) - 0.3), h = size * (0.55 + 0.75 * rn(n * 3 + seed)), s = size * (0.22 + 0.16 * rn(n * 11 + seed)), lean = size * 0.75 * (rn(n * 5 + seed + 1) - 0.5);
      paths[Math.min(steps - 1, Math.floor(steps * clamp(lit(x) * (0.55 + 0.6 * rn(n * 13 + seed)))))].push([x, y, h, s, lean]);
    }
    rest = u - l;
  }
  ctx.save();
  ctx.globalAlpha *= a; ctx.lineWidth = Math.max(1, size * 0.15); ctx.lineCap = 'round';
  paths.forEach((list, k) => {
    if (!list.length) return;
    ctx.strokeStyle = mixc(colours[0], colours[1], k / (steps - 1));
    ctx.beginPath();
    for (const [x, y, h, s, lean] of list) { ctx.moveTo(x - s * 0.5, y + s); ctx.bezierCurveTo(x - s * 1.7 + lean, y - h, x + s * 1.7 + lean, y - h, x + s * 0.5, y + s); }
    ctx.stroke();
  });
  ctx.restore();
}
/** The morning behind the range: haze, sun, two far folds. (x, y) = the sun on the screen, r = its radius */
export function rangeSky(ctx, x, y, r) {
  ctx.fillStyle = grad(ctx, 0, 0, 0, 760, '#5b4a9c', [0.34, '#a877ac'], [0.62, '#f0a58e'], [0.84, '#ffd08a'], [1, '#ffe6b0']);
  ctx.fillRect(-100, -100, 2120, 1280);
  grainLight(ctx, x, y, 1150, '#ffd79a', 0.8, { sy: 0.6, pow: 2.3 });
  wash(ctx, x, y, r * 9, '#ffb65c', 0.55, { core: 0.2 });
  fill(ctx, circ(x, y, r), '#fffbe6');
  halo(ctx, circ(x, y, r), '#fff0bc', r * 0.5, 0.6);
}

// =====================================================================================================================
// THE SLOPE (3.26 to 3.28, reused by station 4 for its edge of light): terraces with fields, crest far and high, valley near and low.
// u = 0 in the valley … 1 on the crest. Everything is a pure function of the camera and of the line where the light ends.
// =====================================================================================================================
export const SLOPE = { z0: 8, z1: 62, top: 26, wide: 70 };
const slopeZ = (u) => lerp(SLOPE.z0, SLOPE.z1, u);
const swell = (X, Z) => 0.5 * Math.sin(X * 0.16 + Z * 0.07) + 0.3 * Math.sin(X * 0.31 - Z * 0.11 + 1.7);
/** The hill is highest at X = 7 and falls away to both sides */
const crown = (X) => 1 - 0.3 * Math.min(1.4, ((X - 7) / 60) ** 2) - 0.018 * Math.sin(X * 0.13 + 1) - 0.01 * Math.sin(X * 0.31);
export const slopeY = (X, u) => (u <= 0 ? 0.12 * swell(X, slopeZ(u)) : SLOPE.top * crown(X) * u ** 1.32 + swell(X, slopeZ(u)) * Math.sin(Math.PI * Math.min(1, u)) + 0.12 * swell(X, slopeZ(u)));
/** A point on the slope: X to the right, u up the slope, h metres above the ground */
export const onSlope = (X, u, h = 0) => [X, slopeY(X, u) + h, slopeZ(u)];
/** How far the light has come down at X: `edge` is the height of its line, a ridge on our side throws the bumps */
export const lightAt = (X, edge) => edge + 0.05 * Math.sin(X * 0.071 + 0.8) + 0.032 * Math.sin(X * 0.17 + 2.1) + 0.012 * Math.sin(X * 0.43);
const STEPS = [-0.22, 0.02, 0.15, 0.28, 0.41, 0.53, 0.65, 0.77, 0.885, 1], BANK = 1.15;
const stepU = (j, X) => (j === 0 || j === STEPS.length - 1 ? STEPS[j] : STEPS[j] + 0.016 * Math.sin(X * 0.09 + j * 1.9) + 0.009 * Math.sin(X * 0.23 + j));
const SHADED = ['#2c2566', '#352c70', '#272060', '#3d3277', '#31296c', '#443579', '#2a2a68'];
const SUNNY = ['#eeb083', '#f7d38c', '#dd9580', '#e6bd7e', '#ffdc9c', '#cf8c93', '#d8b274'];
const FIELDS = [];
for (let j = STEPS.length - 2; j >= 0; j--) {
  let x = -SLOPE.wide - 6 * rn(j * 3 + 1);
  for (let c = 0; x < SLOPE.wide; c++) {
    const w = lerp(9, 21, rn(j * 17 + c * 5 + 2)), lean = [(rn(j * 7 + c) - 0.5) * 5, (rn(j * 7 + c + 1) - 0.5) * 5], n = 6;
    const up = (v, X) => { const a = stepU(j, X), b = stepU(j + 1, X); return [X, slopeY(X, lerp(a, b, v)) + BANK * (1 - v), slopeZ(lerp(a, b, v))]; };
    const at = (s, v) => up(v, lerp(x + lean[0] * v, x + w + lean[1] * v, s));
    const rows = rn(j * 5 + c * 3) < 0.55 ? Array.from({ length: 9 }, (_, i) => Array.from({ length: n }, (_, q) => at((i + 0.6) / 9.4, 0.04 + (q / (n - 1)) * 0.92))) : Array.from({ length: 6 }, (_, i) => Array.from({ length: n }, (_, q) => at(0.02 + (q / (n - 1)) * 0.96, (i + 0.6) / 6.2)));
    FIELDS.push({ j, tone: Math.floor(rn(j * 11 + c * 7 + 4) * 7), rows, crop: rn(j * 13 + c) < 0.72, w, mid: at(0.5, 0.5),
      out: [...Array.from({ length: n }, (_, i) => at(i / (n - 1), 0)), ...Array.from({ length: n }, (_, i) => at(1 - i / (n - 1), 1))],
      bank: [...Array.from({ length: n }, (_, i) => at(i / (n - 1), 0)), ...Array.from({ length: n }, (_, i) => { const q = at(1 - i / (n - 1), 0); return [q[0], q[1] - BANK, q[2]]; })],
      bushes: Array.from({ length: 5 }, (_, i) => [rn(j * 19 + c * 3 + i), 0.55 + 0.75 * rn(j * 23 + c + i * 5)]).filter(([, r]) => r > 0.86).map(([s, r]) => [at(s, 0), r]).filter(([[X, , Z]]) => Z < 22 || Z > 44 || Math.abs(X - 5) > 3 + 0.95 * (Z - 22)).filter(([[X, , Z]]) => Z < 14 || Z > 30 || Math.abs(X - 4) > 5 + 0.9 * (Z - 14)) }); // none right in front of the lens of 3.26
    x += w;
  }
}
const seenOn = (q) => { let [a, b, c, d] = [1e9, -1e9, 1e9, -1e9]; for (const [x, y] of q) { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); } return b > -40 && a < 1960 && d > -40 && c < 1120 && q.length > 2; };
const run = (ctx, V, pts) => { let pen = false; for (const [X, Y, Z] of pts) { const q = V.p(X, Y, Z); if (q[3] < 0.5) { pen = false; continue; } if (pen) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); pen = true; } };
/** All fields once, by night or by day */
export function slopeFields(ctx, V, day) {
  const tones = day ? SUNNY : SHADED;
  for (const f of FIELDS) {
    const q = V.cut(f.out);
    if (!seenOn(q)) continue;
    const k = V.p(...f.mid)[2];
    trace(ctx, q); ctx.fillStyle = tones[f.tone]; ctx.fill();
    ctx.strokeStyle = tones[f.tone]; ctx.lineWidth = 1.5; ctx.stroke();
    if (f.crop) { ctx.beginPath(); f.rows.forEach((r) => run(ctx, V, r)); ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1, Math.min(70, k * 0.26)); ctx.strokeStyle = day ? rgba(f.tone % 2 ? '#b8706c' : '#fff0c2', 0.5) : rgba(f.tone % 2 ? '#181345' : '#5a4a92', 0.55); ctx.stroke(); }
    const b = V.cut(f.bank);
    if (b.length > 2) { trace(ctx, b); ctx.fillStyle = day ? '#7c3f66' : '#171143'; ctx.fill(); ctx.beginPath(); run(ctx, V, f.out.slice(0, 6)); ctx.lineWidth = Math.max(1, Math.min(14, k * 0.09)); ctx.strokeStyle = day ? '#fff0c0' : '#5d4d96'; ctx.stroke(); }
    for (const [[X, Y, Z], r] of f.bushes) { const p = V.p(X, Y + r * 0.35, Z), s = r * p[2]; if (p[3] < 1 || p[0] < -200 || p[0] > 2120) continue; bush(ctx, p[0], p[1], s, day, X * 7 + r); }
  }
  const way = V.cut(PATH);
  if (seenOn(way)) { trace(ctx, way); ctx.fillStyle = day ? 'rgba(255,244,208,.92)' : 'rgba(104,88,158,.75)'; ctx.fill(); }
}
function bush(ctx, x, y, r, day, seed) {
  const tall = rn(seed * 3 + 1) > 0.62, [w, h] = tall ? [0.5, 2.1] : [1.12, 0.86], cy = tall ? y - r * 1.5 : y;
  const pts = Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * TAU - Math.PI / 2, q = 1 + (tall ? 0.1 : 0.2) * (rn(seed + i) - 0.5); return [x + Math.cos(a) * r * w * q * (tall && Math.sin(a) < -0.5 ? 0.6 : 1), cy + Math.sin(a) * r * h * q]; }), sh = blob(pts, 0.95);
  fill(ctx, sh, day ? '#4a2a5e' : '#130e3c');
  if (r < 3) return;
  ctx.save(); sh(ctx.beginPath() ?? ctx); ctx.clip(); ctx.beginPath(); ctx.ellipse(x - r * w * 0.78, cy - r * h * 0.3, r * w * 0.86, r * h * 1.05, 0, 0, TAU); ctx.fillStyle = day ? '#f0a676' : '#2c2462'; ctx.fill(); ctx.restore();
}
/** A pale path that climbs the hill, beside it lies the price */
const PATHX = (u) => 9.4 + 3.4 * Math.sin(u * 7.2 + 0.4) * (1 - 0.35 * u);
const PATH = (() => { const l = [], r = []; for (let i = 0; i <= 40; i++) { const u = lerp(-0.2, 0.985, i / 40), X = PATHX(u), w = 0.55; l.push(onSlope(X - w, u, 0.62)); r.push(onSlope(X + w, u, 0.62)); } return [...l, ...r.reverse()]; })();
/** The line where the light ends, as points in space */
export const lightLine = (edge, n = 72) => Array.from({ length: n + 1 }, (_, i) => { const X = lerp(-SLOPE.wide, SLOPE.wide, i / n); return onSlope(X, lightAt(X, edge), BANK * 0.4); });
/**
 * The slope in the last shade before sunrise, and the light that comes down on it to `edge` (1.1 = none yet, 0 = all of it).
 * Between night and day lies the first, red light: a grainy seam along the line. heat 0…1 = the line itself glows like a wave that rolls towards us.
 */
export function slope(ctx, V, edge, { heat = 0, t = 0 } = {}) {
  const crest = V.p(0, SLOPE.top, SLOPE.z1), foot = V.p(0, 0, SLOPE.z0), low = Math.max(crest[1] + 200, Math.min(foot[1], 1400));
  slopeFields(ctx, V, false);
  const all = V.cut([...Array.from({ length: 41 }, (_, i) => onSlope(lerp(-SLOPE.wide, SLOPE.wide, i / 40), 1, 0.4)), [SLOPE.wide, -2, slopeZ(-0.22)], [-SLOPE.wide, -2, slopeZ(-0.22)]]);
  ctx.save(); trace(ctx, all); ctx.clip();
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = grad(ctx, 0, crest[1], 0, low, [0, '#ffffff'], [0.4, '#c3b7ea'], [1, '#6d5fae']); ctx.fillRect(-60, -60, 2040, 1200); ctx.restore();
  const born = E.sio(seg(1.155 - edge, 0, 0.075)); if (born <= 0) { ctx.restore(); return; } // the very first light on the crest comes up out of nothing
  const line3 = lightLine(edge, 110), lit = V.cut([...line3, ...Array.from({ length: 41 }, (_, i) => onSlope(lerp(SLOPE.wide, -SLOPE.wide, i / 40), 1, 2.5))]);
  if (lit.length < 3) { ctx.restore(); return; }
  const seam = line3.map((q) => V.p(...q)).filter((q) => q[3] > 0.5 && q[0] > -900 && q[0] < 2800), mid = seam[Math.floor(seam.length / 2)], kSeam = mid ? mid[2] : 0, ys = seam.map((q) => q[1]), hi = Math.min(...ys), lo = Math.max(...ys);
  ctx.save(); trace(ctx, lit); ctx.clip();
  slopeFields(ctx, V, true);
  // warm, low, from the left: the right side of the slope keeps a violet breath, near the seam the light is red
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = grad(ctx, 0, 0, 1920, 260, [0, '#fff6e4'], [0.55, '#ffeadb'], [1, '#d9a9bb']); ctx.fillRect(-60, -60, 2040, 1200);
  ctx.globalCompositeOperation = 'source-over';
  const up = (h) => poly([...seam.map(([x, y]) => [x, y + 4]), ...seam.map(([x, y, k]) => [x, y - h(k)]).reverse()]);
  if (seam.length > 2) {
    const deep = Math.min(lerp(420, 210, heat), Math.max(26, 3.4 * kSeam));
    for (const [w, a, col] of [[1, 0.26, '#e06a63'], [0.62, 0.28, '#e8715f'], [0.3, 0.4, '#f08a62']]) fill(ctx, up(() => deep * w), rgba(col, a * (1 - 0.55 * heat)));
    clipTo(ctx, up(() => deep * 1.5), () => speck(ctx, 960, lo, 960, hi - deep * 1.3, '#d9625f', 0.5 * (1 - 0.6 * heat)));
    if (heat > 0) { // the wave: right behind its front the hill is at its hottest
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 12; i++) { const v = (i + 1) / 12; fill(ctx, up((k) => clamp(3.6 * k, 40, 300) * v), rgba(mixc('#ffd27a', '#ff8a3c', v), 0.075 * heat)); }
      ctx.restore();
    }
  }
  ctx.restore();
  // the light spills a little over the line, as grain
  if (seam.length > 2) {
    const down = (h) => poly([...seam.map(([x, y]) => [x, y - 1]), ...seam.map(([x, y, k]) => [x, y + h(k)]).reverse()]), deep = Math.min(260, 1.7 * kSeam) * (1 - 0.42 * heat);
    ctx.save(); ctx.globalAlpha *= born; clipTo(ctx, down(() => deep), () => speck(ctx, 960, hi, 960, lo + deep, '#ff9c74', 0.62)); ctx.restore();
    if (heat > 0) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 9; i++) { const v = (i + 1) / 9; fill(ctx, down((k) => clamp(1.9 * k, 26, 150) * v * v), rgba('#ff7a3a', 0.06 * heat)); }
      ctx.restore();
      // its crest: nearly white, thick where it is near
      const edgeOf = (h) => poly([...seam.map(([x, y, k], i) => [x, y - h * clamp(0.075 * k, 2, 13) * (1 + 0.35 * Math.sin(i * 0.9 + 3 * t))]), ...seam.map(([x, y, k]) => [x, y + h * clamp(0.05 * k, 1.4, 8)]).reverse()]);
      fill(ctx, edgeOf(2.6), rgba('#ffb95e', 0.5 * heat)); fill(ctx, edgeOf(1), rgba('#fff8d8', 0.95 * heat));
    }
    line(ctx, seam.map(([x, y]) => [x, y]), '#ffd9a0', Math.min(6, 0.09 * kSeam), { a: 0.75 * (1 - heat) * born });
  }
  ctx.restore();
}
/**
 * EDGE OF LIGHT for any other picture (4.10: it lies over your list): pts = the line on the screen from left to right, `lit(ctx)` draws the
 * same picture in sunlight, it is shown above the line only; below it stays what is there already.
 */
export function edgeOfLight(ctx, pts, lit, { deep = 90, red = '#e8715f', spill = '#ff9c74', rim = '#ffd9a0', w = 3 } = {}) {
  const shape = poly([...pts, [pts.at(-1)[0], -200], [pts[0][0], -200]]), lo = Math.max(...pts.map((p) => p[1])), hi = Math.min(...pts.map((p) => p[1]));
  clipTo(ctx, shape, () => { lit(ctx); ctx.save(); ctx.globalCompositeOperation = 'multiply'; for (const [q, a] of [[1, 0.2], [0.6, 0.22], [0.28, 0.3]]) fill(ctx, poly([...pts.map(([x, y]) => [x, y + 3]), ...pts.map(([x, y]) => [x, y - deep * q]).reverse()]), rgba(red, a)); ctx.restore(); });
  clipTo(ctx, poly([...pts, ...pts.map(([x, y]) => [x, y + deep * 0.6]).reverse()]), () => speck(ctx, 960, hi, 960, lo + deep * 0.6, spill, 0.6));
  line(ctx, pts, rim, w, { a: 0.8 });
}
/**
 * A marker of the testers: a board with an empty box on a post, (0, 0) = its foot, k = pixels in one metre. tick = 0…1, planted 0…1 it drops into the ground from lift metres, post = its height in metres.
 * lit 0…1: near ones are lit from their upper edge downwards, just as the shade of the hills behind us sinks
 */
export function marker(ctx, k, t, { lit = 0, tick = 0, size = 1.5, planted = 1, seed = 0, flash = 0, face: name = null, post = 0.9, lift = 1.1, grow = 1 } = {}) {
  const s = size * k, drop = planted < 1 ? (1 - E.back(clamp(planted))) * -lift * k : 0, lean = 0.05 * (rn(seed) - 0.5) + (planted < 1 ? 0.16 * Math.sin(planted * 14) * (1 - planted) : 0);
  const y = -post * k - s / 2, sh = poly([[-s / 2, y - s / 2], [s / 2, y - s * 0.52], [s * 0.51, y + s * 0.49], [-s * 0.49, y + s / 2]]), pole = poly([[-0.07 * k, 0.12 * k], [0.07 * k, 0.12 * k], [0.06 * k, -(post + 0.05) * k], [-0.06 * k, -(post + 0.05) * k]]);
  const near = s > 120, board = (day) => {
    const ink = mixc('#1b1548', '#241a5c', day);
    fill(ctx, pole, mixc('#1a1446', '#8a4c5e', day));
    if (near) fill(ctx, poly([[s * 0.5, y - s * 0.52], [s * 0.5 + 0.07 * k, y - s * 0.5], [s * 0.51 + 0.07 * k, y + s * 0.5], [-s * 0.45, y + s * 0.5 + 0.07 * k], [-s * 0.49, y + s * 0.49], [s * 0.51, y + s * 0.49]]), day > 0.5 ? '#a65a5c' : '#120d38'); // the thickness of the wood
    fill(ctx, sh, mixc('#6a5aa2', '#fff1c6', day));
    if (s > 34) clipTo(ctx, sh, () => { speck2(ctx, s * 0.6, y + s * 0.4, -s * 0.2, y - s * 0.1, '#2e2566', '#e2a77e', day, 0.75); if (near) { speck(ctx, -s * 0.52, 0, -s * 0.2, 0, day > 0.5 ? '#ffffff' : '#9a86c8', 0.7); for (const v of [-0.17, 0.18]) line(ctx, [[-s * 0.5, y + v * s], [s * 0.52, y + (v + 0.01) * s]], day > 0.5 ? '#c98d6e' : '#3a2f78', 0.008 * s, { a: 0.55 }); } });
    if (!name) tickbox(ctx, 0, y, s * 0.6, 1, { col: ink, w: s * 0.06, seed: 3 + (seed % 7) });
  };
  ctx.save(); ctx.rotate(lean); ctx.translate(0, drop); if (grow < 1) ctx.scale(grow, grow);
  if (flash > 0) glow(ctx, 0, y, s * (near ? 1.25 : 1.9), '#ffd27a', 0.95 * flash);
  if (!near || lit <= 0 || lit >= 1) board(near ? (lit < 1 ? 0 : 1) : E.sio(seg(lit, 0.1, 0.55))); // a far one grows bright as a whole
  else { board(0); const cut = lerp(y - 0.6 * s, y + 0.62 * s, lit); clipTo(ctx, rrect(-s, y - s, 2 * s, cut - y + s, 0), () => board(1)); line(ctx, [[-s * 0.5, cut], [s * 0.52, cut]], '#ffe9a8', Math.max(2, 0.02 * s), { a: 0.9 }); }
  if (!name && tick > 0) check(ctx, 0, y, s * 0.68, tick, { col: '#241a5c' });
  ctx.restore();
}
/** Coins in stacks, (0, 0) = the ground under the pile, k = pixels in one metre, n coins; they are the price of a grade, never a number. come 0 → 1: they drop onto their places one after the other */
export function coinPile(ctx, k, n, { lit = 0, r = 0.5, seed = 0, per = 6, a = 1, come = 1 } = {}) {
  const h = 0.115 * k, R = r * k, cols = Math.ceil(n / per), tone = [['#b08a5c', '#ffdc84'], ['#5d3f5c', '#c47c2e'], ['#e2ba7e', '#fff6cf']].map(([a0, b0]) => mixc(a0, b0, clamp(lit)));
  const at = Array.from({ length: cols }, (_, i) => [(i - (cols - 1) / 2) * R * 1.75 + (rn(seed + i) - 0.5) * R * 0.4, (i % 2) * -R * 0.42, Math.min(per - (i % 3), n - i * per), i * per]).filter((c) => c[2] > 0).sort((p, q) => p[1] - q[1]), slow = Math.max(1, 0.45 * n), full = r * k;
  ctx.save(); ctx.globalAlpha *= a;
  for (const [x, y, m, first] of at) for (let i = 0; i < m; i++) {
    const part = clamp((come * (n + slow) - first - i) / slow); if (part <= 0) break; // coming down it is still small and a little above its place
    const R = full * lerp(0.08, 1, E.sio(part)), X = x + (rn(seed + i * 5 + first * 3) - 0.5) * full * 0.22, /* how crooked it lies: never from x, that moves with the camera and the stack would jump */ Y = y - i * h - (1 - E.sio(part)) * 0.7 * full, e = R * 0.4;
    ctx.beginPath(); ctx.ellipse(X, Y, R, e, 0, 0, Math.PI); ctx.lineTo(X - R, Y - h); ctx.ellipse(X, Y - h, R, e, 0, Math.PI, 0, true); ctx.closePath(); ctx.fillStyle = tone[1]; ctx.fill();
    ctx.beginPath(); ctx.moveTo(X - R, Y - h); ctx.lineTo(X - R, Y); ctx.ellipse(X, Y, R, e, 0, Math.PI, Math.PI * 0.62, true); ctx.lineTo(X - R * 0.37, Y - h + e * 0.92); ctx.ellipse(X, Y - h, R, e, 0, Math.PI * 0.62, Math.PI); ctx.closePath(); ctx.fillStyle = tone[2]; ctx.globalAlpha *= 0.7; ctx.fill(); ctx.globalAlpha /= 0.7;
    ctx.beginPath(); ctx.ellipse(X, Y - h, R, e, 0, 0, TAU); ctx.fillStyle = tone[0]; ctx.fill();
    if (i === m - 1 && R > 9) { ctx.beginPath(); ctx.ellipse(X, Y - h, R * 0.68, e * 0.68, 0, 0, TAU); ctx.strokeStyle = tone[1]; ctx.lineWidth = Math.max(1, R * 0.06); ctx.stroke(); }
  }
  ctx.restore();
}
/** Hand lettering that fills exactly the width w */
export function lettering(ctx, text, x, y, w, cap, col) { const size = Math.min(cap, cap * (w / hwW(text, cap))); hw(ctx, text, x, y - (cap - size) / 2, size, 1, { col, w: 0.15 }); }

// =====================================================================================================================
// THE HALLWAY (H.14, 3.30 to 3.37, 3.44 to 3.46, station 6). The numbers are those of the hook; the picture only goes on further to all sides:
// the front door in the left wall, nearer to us than the window, and the foot of the stairs on the right.
// World = pixels of the hook at zoom 1, back wall 270 px per metre. C = cam({ cx, cy, z }) or cam([cx, cy, z]).
// =====================================================================================================================
export const HALL = {
  window: [[70, 116], [372, 232], [372, 660], [70, 742]], patch: [[1130, 452], [1452, 414], [1518, 788], [1196, 826]], clock: [1016, 268, 134], rail: [1600, 440, 620], hooks: [1668, 1784, 1900, 2016],
  floor: 872, corner: 470, vp: [1060, 500], door: { far: -60, near: -560, top: 250 }, metre: 270,
};
/** Point on the left wall: x where it stands in the picture, y = its height measured on the back wall */
export const onLeftWall = (x, y) => [x, HALL.vp[1] + ((y - HALL.vp[1]) * (x - HALL.vp[0])) / (HALL.corner - HALL.vp[0])];
/** How much bigger things are on the floor line y than on the back wall */
export const floorScale = (y) => (y - HALL.vp[1]) / (HALL.floor - HALL.vp[1]);
const HP = [-900, -420, 3600, 1960];
const HWALL = { morning: { wall: ['#34438f', '#6169b2', '#b293a4'], side: ['#2f3c88', '#232d74', '#171f58'], skirt: ['#c0abc2', '#8379b0'], sskirt: ['#9a8cb4', '#524d88'], floor: ['#5d4a63', '#221a44'], warm: '#e8b58c', cold: '#1a2159' }, evening: { wall: ['#1d1a52', '#433068', '#7d4c62'], side: ['#1f1b54', '#171447', '#0f0d38'], skirt: ['#7f5a74', '#4b3666'], sskirt: ['#4d3a6a', '#2b2352'], floor: ['#4a2f4c', '#170f34'], warm: '#e2925c', cold: '#100d3a' } };
const hallPlate = (kind) => plate(`3.30 hall ${kind}`, HP[2], HP[3], (x) => {
  const m = HWALL[kind], [x0, y0, w, h] = HP, F = HALL.floor, X = HALL.corner; x.translate(-x0, -y0);
  x.fillStyle = grad(x, 0, -140, 0, F, [0, m.wall[0]], [0.6, m.wall[1]], [1, m.wall[2]]); x.fillRect(x0, y0, w, F - y0);
  x.save(); x.beginPath(); x.rect(X, y0, w, F - y0); x.clip();
  speck(x, 2160, 0, 900, 500, m.cold, 0.85); speck(x, 2760, 300, 1700, 500, m.cold, 0.7); speck(x, 960, F, 960, F - 420, m.warm, 0.4); speck(x, 960, -300, 960, 300, m.cold, 0.7); x.restore();
  x.fillStyle = grad(x, 0, F - 34, 0, F, ...m.skirt); x.fillRect(X, F - 36, w, 36); line(x, [[X, F - 36], [x0 + w, F - 36]], '#fff0e0', 2, { a: 0.6 });
  // floor
  x.fillStyle = grad(x, 0, F, 0, F + 380, ...m.floor); x.fillRect(x0, F, w, h);
  const [vx, vy] = HALL.vp;
  for (let i = -44; i < 40; i++) { const bx = vx + i * 92; line(x, [[bx, F], [vx + (bx - vx) * 4.2, vy + (F - vy) * 4.2]], '#1c163c', 2.4, { a: 0.6 }); }
  for (let i = 0; i < 60; i++) { const s = 1.12 + 3 * rn(i * 3) ** 1.6, c = Math.floor((rn(i) - 0.5) * 60), a = vx + c * 92 * s, y = vy + (F - vy) * s; line(x, [[a, y], [a + 92 * s, y]], '#1c163c', 2 * Math.min(2, s), { a: 0.5 }); }
  x.save(); x.beginPath(); x.rect(x0, F, w, h); x.clip(); speck(x, 960, F, 960, F + 190, m.warm, 0.5); speck(x, 2700, F + 100, 1300, F + 60, m.cold, 0.7); speck(x, 960, F + 640, 960, F + 200, m.cold, 0.8); x.restore();
  // the left wall
  const f = onLeftWall, lw = poly([[X, y0], [x0, y0], f(x0, F), [X, F]]);
  fill(x, lw, grad(x, X, 0, -300, 0, [0, m.side[0]], [0.5, m.side[1]], [1, m.side[2]]));
  clipTo(x, lw, () => { speck(x, X, 400, X - 420, 400, kind === 'morning' ? '#5f6ab4' : '#4a3a78', 0.5); speck(x, 0, F + 200, 0, 400, kind === 'morning' ? '#7a6a9c' : '#7a4a6a', 0.45); });
  fill(x, poly([f(x0, F - 36), [X, F - 36], [X, F], f(x0, F)]), grad(x, X, 0, -300, 0, ...m.sskirt)); line(x, [f(x0, F - 36), [X, F - 36]], '#e4d6e6', 2, { a: 0.6 });
  line(x, [[X, y0], [X, F - 36]], '#141c54', 3, { a: 0.55 }); line(x, [[X + 2.4, y0], [X + 2.4, F - 36]], kind === 'morning' ? '#93a0e0' : '#6a5490', 1.6, { a: 0.5 });
});
/** What stands outside the window: the orange hills of the hook, in the evening the same hills in blue */
const outside = (sun, eve) => (q, M) => {
  const [sx, sy] = M(0.62, 0.56), z = Math.abs(M(1, 0)[0] - M(0, 0)[0]) / 302, hl = []; for (let i = 0; i <= 12; i++) hl.push(M(i / 12, 0.74 - 0.06 * Math.sin(i * 0.62 + 0.4) + 0.03 * Math.sin(i * 1.3)));
  if (eve < 1) { q.save(); q.globalAlpha *= 1 - eve; wash(q, sx, sy, 270 * z, '#ffd9ae', 0.95 * sun, { op: 'source-over', core: 0.3 }); fill(q, circ(sx, sy, 34 * z), '#fffbe6'); q.restore(); }
  if (eve > 0) for (const [u, v, r] of [[0.28, 0.2, 3.4], [0.7, 0.12, 2.6], [0.45, 0.36, 2.2], [0.86, 0.34, 2.8]]) { const [a, b] = M(u, v); fill(q, circ(a, b, r * z), rgba('#fff3d0', eve)); }
  const h = poly([...hl, M(1, 1.1), M(0, 1.1)]); fill(q, h, mixc('#c98f86', '#2b2a68', eve)); clipTo(q, h, () => speck2(q, sx, M(0.6, 0.7)[1], sx, M(0.6, 1)[1], '#ffdca0', '#6a5a9c', eve, 0.8));
};
/**
 * The whole place. o: { sun 0…1 the light through the window, eve 0…1 evening, hands [hour, minute] of the clock, second 0…1, clock: false, rail: false,
 * patch: 0…1, patchAt: quad (another place of the light on the wall), wall(ctx): drawn on the back wall, under the shaft of light, dust, door 0…1 (open), out(ctx, P): what is seen through it }
 */
export function hallway(ctx, C, t, o = {}) {
  const { p, z, X, Y } = C, sun = o.sun ?? 1, eve = o.eve ?? 0, put = (im) => ctx.drawImage(im, X(HP[0]), Y(HP[1]), HP[2] * z, HP[3] * z);
  const right = X(HP[0] + HP[2]); // further to the right the wall goes on as its own mirror picture
  if (right < 1960) { ctx.save(); ctx.translate(2 * right - 2, 0); ctx.scale(-1, 1); if (eve < 1) put(hallPlate('morning')); if (eve > 0) { ctx.globalAlpha *= eve; put(hallPlate('evening')); } ctx.restore(); }
  if (eve < 1) put(hallPlate('morning'));
  if (eve > 0) { ctx.save(); ctx.globalAlpha *= eve; put(hallPlate('evening')); ctx.restore(); }
  const wq = HALL.window.map((q) => p(...q)), P4 = (o.patchAt ?? HALL.patch).map((q) => p(...q)), pa = (o.patch ?? 1) * sun * (1 - eve);
  if (X(400) > -80) {
    K.windowSide(ctx, wq, t, { jamb: 0.08, cross: 1, col: mixc('#d8cde2', '#4c4080', eve), lit: mixc('#fffaf0', '#8f7fc0', eve), dark: mixc('#7d74a8', '#1f1a50', eve), sky: ['#8fb0ec', '#f4dccd', '#ffc987'].map((c, i) => mixc(c, ['#1a1f5c', '#3a3580', '#8a5a8c'][i], eve)), inside: outside(sun, eve) });
  }
  if (X(222) + 680 * z > -10) wash(ctx, ...p(222, 430), 680 * z, '#ffd592', 0.34 * sun * (1 - eve)); // its shine stays a while after the window itself has left the picture
  if (o.door != null || X(HALL.door.far) > 0) hallDoor(ctx, C, t, o.door ?? 0, o.out, { eve, sun });
  if (pa > 0) { K.patch(ctx, P4, pa * 0.92, { op: 'over', col: '#ffe2aa', cross: o.cross ?? 1, gap: 0.022 }); wash(ctx, (P4[0][0] + P4[2][0]) / 2, (P4[0][1] + P4[2][1]) / 2, 480 * z, '#ffc98a', 0.22 * pa); }
  if (o.rail !== false && X(1600) < 1960) hallRail(ctx, C, eve);
  if (o.wall) o.wall(ctx, P4);
  if (o.clock !== false) { const [cx, cy, r] = HALL.clock; K.clock(ctx, X(cx), Y(cy), r * z, o.hands?.[0] ?? 8, o.hands?.[1] ?? 47, { rim: mixc('#4a5cae', '#3a2f6e', eve), shadow: mixc('#1d2560', '#120e3c', eve), sec: o.second, face: eve > 0 ? ['#fffdf0', '#f6ead0', '#d9c6a0'].map((c) => mixc(c, '#8f6f8c', 0.75 * eve)) : undefined, under: o.under }); }
  if (pa > 0) K.shaft(ctx, wq, P4, t, pa * 0.95, { n: o.dust ?? 30 });
}
/** The rail with its four hooks; the ring with the car key hangs on the second one in the hook of the film */
export function hallRail(ctx, C, eve = 0) {
  const { z, X, Y, p } = C, [x, y, w] = HALL.rail; solid(ctx, rrect(X(x), Y(y), w * z, 34 * z, 5 * z), { fill: mixc('#8a5a48', '#4c2f4c', eve), light: [-0.6, -0.8], lit: mixc('#e8b58c', '#a86a5c', eve), litW: 12 * z, shade: '#4a2f45', shadeW: 16 * z });
  for (const hx of HALL.hooks) { const c = curveOpen([[0, -10], [0, 22], [-3, 35], [-12, 40], [-21, 34], [-24, 21]].map(([a, b]) => p(hx + a, 470 + b)), 8); line(ctx, c, '#3b2540', 13 * z); line(ctx, c, mixc('#d9a65a', '#8a5a50', eve), 9.5 * z); line(ctx, c.map((q) => [q[0] - 1.6 * z, q[1] - 1.4 * z]), mixc('#fff0c4', '#d99a72', eve), 3.2 * z, { a: 0.9 }); const e = c[c.length - 1]; fill(ctx, circ(e[0], e[1], 8 * z), mixc('#d9a65a', '#8a5a50', eve)); }
}
/** Your raincoat on a hook of the rail: (x, y) = the hook, s = pixels per world pixel of the hall, turn = how far it swings. Its shadow falls to the right */
export function raincoat(ctx, x, y, s, turn = 0) {
  const M = (pts) => xf(pts, { x, y, s, r: turn }), M2 = (pts, dx, dy) => xf(pts, { x: x + dx * s, y: y + dy * s, s, r: turn });
  const body = [[-15, 40, 1], [-47, 62], [-55, 120], [-60, 210], [-70, 318, 0.4], [-24, 330], [30, 327], [72, 314, 0.4], [62, 210], [55, 120], [46, 60], [14, 40, 1]], hood = [[-3, -6], [-24, 12], [-35, 42], [-24, 70], [2, 82], [27, 68], [34, 40], [22, 10], [5, -6]], arm = (k) => [[k * 43, 66], [k * 64, 150], [k * 66, 236]];
  const shadow = (dx, dy) => { fill(ctx, blob(M2(body, dx, dy), 0.9), '#2c2c6c'); fill(ctx, blob(M2(hood, dx, dy), 1), '#2c2c6c'); for (const k of [-1, 1]) fill(ctx, limb(M2(arm(k), dx, dy), [19 * s, 18 * s, 17 * s]), '#2c2c6c'); };
  ctx.save(); ctx.globalAlpha *= 0.42; ctx.globalCompositeOperation = 'multiply'; shadow(44, 20); ctx.restore();
  const m = { fill: '#e0a032', light: [-1, -0.35], lit: '#ffe9a0', litW: 17 * s, shade: '#8a4a45', shadeW: 30 * s };
  solid(ctx, limb(M(arm(1)), [19 * s, 18 * s, 17 * s], { capB: 0.3 }), { ...m, fill: '#c98a2e', litW: 6 * s });
  solid(ctx, blob(M(body), 0.9), { ...m, shadeW: 46 * s, inside: () => {
    for (const [a, w] of [[-26, 5], [16, 4]]) line(ctx, curveOpen(M([[a * 0.5, 96], [a, 190], [a * 1.25, 322]]), 8), '#b9762c', w * s, { a: 0.5 });
    line(ctx, M([[1, 80], [3, 326]]), '#8f5628', 2.6 * s, { a: 0.8 }); for (let i = 0; i < 4; i++) { const c = M([[10, 116 + i * 48]])[0]; fill(ctx, circ(c[0], c[1], 4.6 * s), '#8f5628'); }
    line(ctx, M([[-46, 226], [-18, 232]]), '#8f5628', 3 * s, { a: 0.7 }); line(ctx, M([[22, 232], [50, 226]]), '#8f5628', 3 * s, { a: 0.7 });
  } });
  solid(ctx, limb(M(arm(-1)), [19 * s, 18 * s, 17 * s], { capB: 0.3 }), { ...m, litW: 13 * s });
  for (const k of [-1, 1]) { const c = M([[k * 66 - 17, 226], [k * 66 + 17, 226]]); line(ctx, c, '#8f5628', 2.6 * s, { a: 0.7 }); }
  solid(ctx, blob(M(hood), 1), { ...m, fill: '#eaaa3a', litW: 15 * s, shadeW: 22 * s }); fill(ctx, blob(M([[-14, 24], [-20, 48], [-6, 68], [14, 62], [19, 40], [8, 22]]), 1), '#7a3f42');
  line(ctx, curveOpen(M([[-5, -4], [0, -16], [6, -4]]), 6), '#8f5628', 4 * s);
}
/** The front door in the left wall. open 0…1: the leaf hangs on the near side and swings outwards, so the gap closes away from us, towards the window */
export function hallDoor(ctx, C, t, open, out, { eve = 0, sun = 1 } = {}) {
  const { far, near, top } = HALL.door, F = HALL.floor, f = onLeftWall, q = (x, y) => C.p(...f(x, y)), [z] = [C.z], edge = lerp(far, near, clamp(open)), fr = 40;
  const R = (xa, ya, xb, yb) => poly([q(xa, ya), q(xb, ya), q(xb, yb), q(xa, yb)]);
  if (C.X(far) < -90) return;
  // frame
  fill(ctx, poly([q(near - 90, top - 26), q(far + fr, top - 22), q(far + fr, F), q(far, F), q(far, top), q(near, top), q(near, F), q(near - 90, F)]), mixc('#b9aed0', '#4c4080', eve)); line(ctx, [q(far + fr, top - 22), q(far + fr, F)], mixc('#fff3e0', '#8f7fc0', eve), 3 * z, { a: 0.8 });
  // the leaf, seen from inside, in shade
  const leaf = R(near, top, far, F); fill(ctx, leaf, mixc('#3a3a7c', '#241c50', eve));
  clipTo(ctx, leaf, () => { const a = q(far, 500), b = q(near, 500); speck(ctx, b[0], b[1], a[0], a[1], '#1a1950', 0.8); for (const [y0, y1] of [[290, 520], [560, 830]]) { const xa = lerp(far, near, 0.14), xb = lerp(far, near, 0.86); fill(ctx, R(xa, y0, xb, y1), rgba('#24225c', 0.9)); line(ctx, [q(xa, y0), q(xa, y1), q(xb, y1)], '#6a68b0', 3 * z, { a: 0.7 }); } const k = q(lerp(far, near, 0.09), 590); fill(ctx, circ(k[0], k[1], 17 * z), '#d9a65a'); fill(ctx, circ(k[0] - 5 * z, k[1] - 5 * z, 6 * z), '#fff0c4'); });
  if (open > 0.004) {
    const gap = R(far, top, edge, F), a = q(far, top), b = q(far, F); fill(ctx, gap, grad(ctx, 0, a[1], 0, b[1], ...[['#9fc0f0', '#1a1f5c'], ['#fbe6cf', '#3a3580'], ['#ffd59a', '#7a4f86'], ['#ffe9bd', '#5a4078']].map(([m, e], i) => [[0, 0.4, 0.75, 1][i], mixc(m, e, eve)])));
    clipTo(ctx, gap, () => { const s = q(lerp(far, near, 0.42), 470); wash(ctx, s[0], s[1], 420 * z, '#fff0c4', 0.9 * sun * (1 - eve), { op: 'source-over' }); const hills = curveOpen([0, 0.25, 0.5, 0.75, 1].map((u, i) => q(lerp(far + 20, near - 40, u), 610 - [0, 26, 8, 30, 4][i])), 6); fill(ctx, poly([...hills, q(near - 40, F + 60), q(far + 20, F + 60)]), mixc('#cf9a88', '#2b2a68', eve)); fill(ctx, poly([q(far + 10, 760), q(near - 40, 740), q(near - 40, F + 40), q(far + 10, F + 40)]), mixc('#e9c7a0', '#3a2f68', eve)); if (out) out(ctx, q); });
    line(ctx, [q(edge, top), q(edge, F)], '#fff6d8', 4 * z, { a: 0.9 * (1 - 0.7 * eve) });
  }
}
/** The light that falls through the gap of the front door: a slab with two upright sides. Returns the strip on the floor [[far line], [near line]] in the world of the hall */
export const doorStrip = (open) => { const { far, near } = HALL.door, e = lerp(far, near, clamp(open)), vpS = 5200, run = (x) => { const [a, b] = onLeftWall(x, HALL.floor); return (X) => b + ((HALL.vp[1] - b) * (X - a)) / (vpS - a); }; return [run(far), run(e), far, e]; };
/** x on the depth line y where the slab of light begins and ends: things that stand there are lit between the two */
export const slabAt = (open, y) => { const { far, near } = HALL.door, e = lerp(far, near, clamp(open)), at = (x) => { const [a, b] = onLeftWall(x, HALL.floor); return a + ((b - y) / (b - HALL.vp[1])) * (5200 - a); }; return [at(far), at(e)]; };
export function doorLight(ctx, C, t, open, a = 1) {
  if (open <= 0 || a <= 0) return;
  const [f0, f1, x0, x1] = doorStrip(open), p = C.p, xs = [0, 0.2, 0.4, 0.6, 0.8, 1], top = xs.map((u) => { const x = lerp(x0, 2700, u); return p(x, f0(x)); }), low = xs.map((u) => { const x = lerp(x1, 2700, u); return p(x, f1(x)); }), sh = poly([...top, ...low.reverse()]);
  ctx.save(); ctx.globalAlpha *= a; fill(ctx, sh, grad(ctx, C.X(-100), 0, C.X(2500), 0, [0, 'rgba(255,240,196,.95)'], [0.5, 'rgba(255,220,160,.85)'], [1, 'rgba(255,190,130,.55)']));
  if (open > 0.02) clipTo(ctx, sh, () => speck(ctx, C.X(2300), 0, C.X(500), 0, '#e39a78', 0.6)); line(ctx, top, '#fff8dc', 3 * C.z, { a: 0.9 }); ctx.restore();
}
/** The foot of the stairs on the right, near to us. step(i) = [x of its front edge, y of its tread] in the world of the hall */
export const HSTAIR = { x: 1235, y: 1196, run: 138, rise: 88, n: 9, deep: 0.8 };
export const stairAt = (i) => [HSTAIR.x + i * HSTAIR.run, HSTAIR.y - (i + 1) * HSTAIR.rise];
export function hallStairs(ctx, C, { eve = 0, part = 'all' } = {}) {
  const { p, z } = C, S = HSTAIR, [vx, vy] = HALL.vp, back = (x, y) => [lerp(x, vx, 0.17), lerp(y, vy, 0.17)], F = S.y;
  if (C.X(S.x) > 2000) return;
  const c = { tread: mixc('#a9704e', '#6a3f4c', eve), lit: mixc('#ffd9a6', '#d98a62', eve), front: mixc('#8a7cb4', '#4a3a74', eve), side: mixc('#2f2868', '#1d1646', eve), dark: '#120d3a' };
  // shadow on the floor, then step by step from far to near ones on top
  if (part !== 'front') fill(ctx, poly([p(S.x - 10, F + 4), p(S.x + 1500, F + 4), p(S.x + 1500, F + 120), p(S.x + 120, F + 70)]), 'rgba(14,8,44,.6)');
  if (part !== 'front') for (let i = S.n - 1; i >= 0; i--) {
    const [x, y] = stairAt(i), x1 = x + S.run + 14, y1 = y + S.rise;
    fill(ctx, poly([p(...back(x, y)), p(...back(x1, y)), p(x1, y), p(x, y)]), c.tread); // tread
    line(ctx, [p(...back(x + 2, y)), p(x + 2, y)], c.lit, 5 * z, { a: 0.9 });
    fill(ctx, poly([p(...back(x, y + 10)), p(x, y + 10), p(x, y1), p(...back(x, y1))]), c.front); // riser, it looks to the window
  }
  if (part === 'back') return;
  const cheek = [[S.x, F]]; for (let i = 0; i < S.n; i++) { const [x, y] = stairAt(i); cheek.push([x, y + 12], [x + S.run, y + 12]); } cheek.push([S.x + S.n * S.run, F]);
  const side = poly(cheek.map((q) => p(...q))); fill(ctx, side, c.side); clipTo(ctx, side, () => { const a = p(S.x, F), b = p(S.x + 620, F - 200); speck(ctx, b[0], b[1], a[0], a[1], c.dark, 0.85); speck(ctx, a[0], a[1] - 200 * z, a[0] + 230 * z, a[1] - 120 * z, mixc('#a3789c', '#6a3f5c', eve), 0.6); });
  for (let i = 0; i < S.n; i++) { const [x, y] = stairAt(i); solid(ctx, poly([p(x - 16, y - 2), p(x + S.run + 4, y - 2), p(x + S.run + 4, y + 15), p(x - 16, y + 15)]), { fill: c.tread, light: [-0.7, -1], lit: c.lit, litW: 9 * z, shade: '#4a2d3c', shadeW: 8 * z }); }
}
// ---------- shadows: any drawing as a flat silhouette ----------
const [SILC, SILX] = canvas(1920, 1080);
/** Draws `draw(ctx)` as one flat shape in one colour: the shadow of a person on a wall. a = strength */
export function silhouette(ctx, colour, draw, a = 1) {
  if (a <= 0) return;
  SILX.save(); SILX.globalAlpha = 1; SILX.globalCompositeOperation = 'source-over'; SILX.clearRect(0, 0, 1920, 1080); draw(SILX); SILX.restore();
  SILX.save(); SILX.globalAlpha = 1; SILX.globalCompositeOperation = 'source-in'; SILX.fillStyle = colour; SILX.fillRect(0, 0, 1920, 1080); SILX.restore();
  ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(SILC, 0, 0); ctx.restore();
}

/** A picture out of focus: drawn small and blown up again. b = 0 … 1 */
const [BLA, BLX] = canvas(960, 540), [BLB, BLY] = canvas(480, 270);
export function blurred(ctx, b, draw) {
  if (b < 0.03) return draw(ctx);
  const q = 1 / (4 + 15 * b), w = 1920 * q, h = 1080 * q;
  BLX.save(); BLX.globalAlpha = 1; BLX.globalCompositeOperation = 'source-over'; BLX.clearRect(0, 0, 960, 540); BLX.scale(0.5, 0.5); draw(BLX); BLX.restore();
  BLY.save(); BLY.globalAlpha = 1; BLY.globalCompositeOperation = 'source-over'; BLY.clearRect(0, 0, 480, 270); BLY.imageSmoothingEnabled = true; BLY.imageSmoothingQuality = 'medium'; BLY.drawImage(BLA, 0, 0, 960, 540, 0, 0, w, h); BLY.restore();
  ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(BLB, 0, 0, w, h, 0, 0, 1920, 1080); ctx.restore();
}

/** The clock of the hallway, drawn like the one in the hook. marks 0…1: its twelve strokes, hands 0…1: they spring from twelve to h:m, u = daylight 0…1 (0 = the pale blank board of 3.29) */
export function hallClock(ctx, x, y, r, { h = 8, m = 47, hands = 1, marks = 1, second = null, eve = 0, u = 1 } = {}) {
  if (x < -2 * r || x > 1920 + 2 * r || y < -2 * r) return;
  const LT = [-0.6, -0.7], ink = '#1a214e', f = circ(x, y, r * 0.95), day = mixc('#a99cc9', '#fffdf0', u);
  K.drop(ctx, circ(x, y, r * 1.08), r * 0.16, r * 0.22, '#1d2560', 0.55, 5);
  solid(ctx, circ(x, y, r * 1.08), { fill: mixc('#4a5cae', '#3a2f6e', eve), light: LT, lit: '#93a9ec', litW: r * 0.09, shade: '#0c1240', shadeW: r * 0.12, rim: '#dbe5ff', rimW: 2 });
  fill(ctx, f, gradR(ctx, x - r * 0.3, y - r * 0.35, r * 1.5, [0, mixc(day, '#8f6f8c', 0.7 * eve)], [0.6, mixc(mixc('#8f82b8', '#f6ead0', u), '#8f6f8c', 0.75 * eve)], [1, mixc(mixc('#6b5f9e', '#d9c6a0', u), '#5a4470', 0.8 * eve)]));
  clipTo(ctx, f, () => K.crescent(ctx, f, LT[0], LT[1], r * 0.2, '#8d7a78', 0.75));
  if (marks > 0) for (let i = 0; i < 12; i++) { const v = E.back(clamp(marks * 2.4 - i * 0.12)); if (v <= 0) continue; const a = (i / 12) * TAU - Math.PI / 2, q = i % 3 === 0, P2 = (d) => [x + Math.cos(a) * d, y + Math.sin(a) * d]; line(ctx, [P2(r * 0.84), P2(r * lerp(0.84, q ? 0.68 : 0.76, v))], ink, r * (q ? 0.05 : 0.026), { cap: 'butt' }); }
  if (hands > 0) {
    const e = 1 + Math.exp(-6 * hands) * Math.sin(hands * 21) * 0.09 - Math.max(0, 1 - hands * 2.6) ** 2, grow = E.back(clamp(hands * 3)), at = ((((h % 12) + m / 60) / 12) * TAU) * e, am = (m / 60) * TAU * e;
    const hand = (a0, l, w) => { const a = a0 - Math.PI / 2, n = [-Math.sin(a) * w, Math.cos(a) * w], P2 = (d) => [x + Math.cos(a) * d, y + Math.sin(a) * d], [p, q] = [P2(-r * 0.12), P2(l * grow)]; fill(ctx, poly([[p[0] + n[0], p[1] + n[1]], [q[0] + n[0] * 0.55, q[1] + n[1] * 0.55], [q[0] - n[0] * 0.55, q[1] - n[1] * 0.55], [p[0] - n[0], p[1] - n[1]]]), ink); };
    hand(at, r * 0.47, r * 0.04); hand(am, r * 0.72, r * 0.03);
    if (second != null) { const a = second * TAU - Math.PI / 2; line(ctx, [[x - Math.cos(a) * r * 0.16, y - Math.sin(a) * r * 0.16], [x + Math.cos(a) * r * 0.76, y + Math.sin(a) * r * 0.76]], '#d98a24', r * 0.014); }
    fill(ctx, circ(x, y, r * 0.05), second != null ? '#d98a24' : ink);
  }
}

// =====================================================================================================================
// YOUR DAUGHTER in the hallway, her shadow that tells, the bubble. `kid3` is the figure itself (coral jacket, lilac school bag, pony tail, never a face).
// =====================================================================================================================
/** Her sheet from school, something golden is stuck on it. s = size (1 = 68 × 92 px), glint 0…1 */
export function goldSheet(ctx, x, y, s, r, { glint = 0, shade = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(r); const q = poly([[-34 * s, -45 * s], [33 * s, -47 * s], [35 * s, 46 * s], [-33 * s, 47 * s]]), c = (a, b) => mixc(a, b, shade);
  solid(ctx, q, { fill: c('#fff3d2', '#8a7db4'), light: [-1, -0.4], lit: c('#fffdf0', '#a99ccc'), litW: 16 * s, shade: c('#d9a88c', '#4b3f80'), shadeW: 26 * s, shadeA: 0.8 });
  for (let i = 0; i < 4; i++) line(ctx, [[-22 * s, (-30 + i * 12) * s], [(i === 3 ? 0 : 21) * s, (-30 + i * 12) * s]], c('#7a80ae', '#54488a'), 3.6 * s);
  const st = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * TAU) / 10, R = (i % 2 ? 6.6 : 15) * s; return [9 * s + Math.cos(a) * R, 26 * s + Math.sin(a) * R]; });
  if (glint > 0) glow(ctx, 9 * s, 26 * s, 60 * s, '#ffd36a', 0.9 * glint);
  solid(ctx, poly(st), { fill: c('#eba92e', '#8f6a6c'), light: [-0.6, -0.8], lit: c('#fff0a8', '#b08a86'), litW: 7 * s, shade: '#a2622c', shadeW: 7 * s });
  if (glint > 0) for (const [a, l] of [[0, 1], [Math.PI / 2, 1], [Math.PI / 4, 0.5], [-Math.PI / 4, 0.5]]) line(ctx, [[9 * s - Math.cos(a) * 34 * s * l * glint, 26 * s - Math.sin(a) * 34 * s * l * glint], [9 * s + Math.cos(a) * 34 * s * l * glint, 26 * s + Math.sin(a) * 34 * s * l * glint]], '#fffbe0', 2.6 * s, { a: 0.9 });
  ctx.restore();
}
/**
 * She stands with her feet at (x, y), h = height, looking to the left (dir -1) or right. tell 0…1: how much her hands speak.
 * sheet: 'back' (hidden behind her), 'front' (held out; lower 0…1 lets it sink), null
 */
export function daughter(ctx, x, y, h, t, { dir = -1, tell = 0, sheet = 'back', lower = 0, look = 0.35, light = [-1, -0.3], rim = '#fff3cf', rimA = 1, glint = 0, shade = 0, pack = true, hop = 0, hands = null } = {}) {
  const k = h / 100, w1 = Math.sin(t * 5.2) * tell, w2 = Math.sin(t * 5.2 + 1.9) * tell, up = Math.max(0, w1) * 1.4 * hop, Y = y - up * k;
  const near = sheet === 'front' ? [lerp(27, 12, lower), lerp(-66, -40, lower)] : [lerp(4, 17 + 6 * w1, tell), lerp(-41, -62 - 13 * w1, tell)], far = sheet === 'back' ? [-11.5, -43] : sheet ? [lerp(24, 13, lower), lerp(-64, -39, lower)] : [lerp(5, 21 + 7 * w2, tell), lerp(-41, -66 - 15 * w2, tell)];
  if (sheet === 'back') goldSheet(ctx, x - dir * 16.5 * k, Y - 38 * k, 0.17 * k, dir * 0.3, { glint, shade });
  kid3(ctx, x, Y, h, t, { dir, look, hand: hands?.[0] ?? near, handF: hands?.[1] ?? far, light, rim, rimA, pack });
  if (sheet === 'front') { const at = [x + dir * lerp(32, 15, lower) * k, Y + lerp(-68, -37, lower) * k]; goldSheet(ctx, at[0], at[1], 0.2 * k, dir * lerp(-0.16, 0.3, lower), { glint, shade }); }
}
// ---------- what the shadow tells: figures cut from one dark paper. Units: 100 = the height of a door; (0, 0) = left foot, up is negative ----------
const hole = (ctx, sh, light) => fill(ctx, sh, light);
/** What a school bag holds, as small dark shapes of radius 1: a star, a pencil, a paper plane, an apple, an open book, a ball, a kite */
const LOOSE = [
  (c, k) => fill(c, poly(Array.from({ length: 10 }, (_, e) => { const q = -Math.PI / 2 + (e * Math.PI) / 5, R = e % 2 ? 0.46 : 1.08; return [Math.cos(q) * R, Math.sin(q) * R]; })), k),
  (c, k, hi) => { fill(c, poly([[-1.3, -0.24], [0.75, -0.24], [1.3, 0], [0.75, 0.24], [-1.3, 0.24]]), k); fill(c, rrect(-0.98, -0.24, 0.12, 0.48, 0), hi); },
  (c, k, hi) => { fill(c, poly([[-1.15, -0.5], [1.25, 0], [-1.15, 0.62], [-0.72, 0.06]]), k); line(c, [[-0.72, 0.06], [1.05, 0]], hi, 0.09); },
  (c, k) => { fill(c, blob([[0, -0.5], [0.55, -0.72], [0.95, -0.1], [0.55, 0.8], [0, 0.68], [-0.55, 0.8], [-0.95, -0.1], [-0.55, -0.72]], 0.95), k); line(c, [[0, -0.5], [0.12, -1.08]], k, 0.17); fill(c, blob([[0.12, -0.88], [0.5, -1.22], [0.72, -0.98], [0.42, -0.76]], 0.9), k); },
  (c, k, hi) => { fill(c, poly([[0, -0.42], [-1.15, -0.62], [-1.15, 0.5], [0, 0.72], [1.15, 0.5], [1.15, -0.62]]), k); line(c, [[0, -0.36], [0, 0.66]], hi, 0.1); for (const v of [-0.2, 0.1]) for (const d of [-1, 1]) line(c, [[d * 0.28, v], [d * 0.88, v - 0.1]], hi, 0.08); },
  (c, k, hi) => { fill(c, circ(0, 0, 0.86), k); line(c, curveOpen([[-0.78, -0.3], [0, 0.02], [0.78, -0.3]], 8), hi, 0.1); line(c, curveOpen([[-0.7, 0.42], [0, 0.26], [0.7, 0.42]], 8), hi, 0.1); },
  (c, k) => { fill(c, poly([[0, -1], [0.72, -0.12], [0, 0.95], [-0.72, -0.12]]), k); line(c, curveOpen([[0, 0.95], [0.3, 1.25], [0.05, 1.5], [0.32, 1.8]], 6), k, 0.12); },
];
const TALE = [
  { w: 118, draw(ctx, t, c, hi) { // the school
    fill(ctx, poly([[4, 0], [4, -58], [-3, -58], [30, -80], [42, -88], [42, -104], [37, -104], [50, -124], [63, -104], [58, -104], [58, -88], [70, -80], [103, -58], [96, -58], [96, 0]]), c);
    line(ctx, [[50, -124], [50, -140]], c, 2.4); fill(ctx, poly([[50, -140], [66 + 2 * Math.sin(t * 6), -135], [50, -129]]), c);
    for (const x of [12, 28, 62, 78]) hole(ctx, rrect(x, -46, 10, 17, 1), hi); hole(ctx, rrect(44, -30, 12, 30, 2), hi); hole(ctx, circ(50, -78, 6), hi); hole(ctx, poly([[46, -100], [54, -100], [54, -92], [46, -92]]), hi); fill(ctx, circ(50 + 2.4 * Math.sin(t * 9), -94, 2.6), c);
  } },
  { w: 92, draw(ctx, t, c) { // a dog that runs along
    const r = t * 9, y = -4 * Math.abs(Math.sin(r / 2)); ctx.save(); ctx.translate(0, y);
    for (const [hx, ph] of [[18, 0], [24, 0.7], [58, 2.4], [63, 3.1]]) { const a = Math.sin(r + ph) * 0.75, kx = hx + Math.sin(a) * 14, ky = -26 + Math.cos(a) * 14; fill(ctx, limb([[hx, -28], [kx, ky], [kx + Math.sin(a - 0.5) * 13, ky + Math.cos(a - 0.5) * 12]], [9, 6, 4.6], { n: 10 }), c); }
    fill(ctx, blob([[10, -36], [26, -44], [52, -44], [70, -48], [72, -30], [56, -22], [28, -22], [12, -26]], 0.95), c); fill(ctx, limb([[12, -36], [2, -48], [-6 - 3 * Math.sin(t * 16), -58]], [6, 5, 3], { n: 10 }), c);
    fill(ctx, blob([[64, -46], [66, -60], [78, -66], [90, -60], [104, -54], [104, -47], [90, -46], [80, -42], [70, -40]], 0.8), c); fill(ctx, blob([[70, -62], [64, -52 + 3 * Math.sin(r)], [68, -44 + 3 * Math.sin(r)], [76, -52]], 0.9), c); ctx.restore();
  } },
  { w: 104, draw(ctx, t, c) { // a friend: two girls and a skipping rope
    const j = Math.abs(Math.sin(t * 5)) * 11, girl = (x, y, tails, arm) => { fill(ctx, circ(x, y - 66, 11), c); for (const s of [-1, 1]) if (tails) fill(ctx, blob([[x + s * 8, y - 72], [x + s * 18, y - 74 + 2 * Math.sin(t * 10)], [x + s * 21, y - 62], [x + s * 13, y - 62]], 0.9), c); fill(ctx, poly([[x - 6, y - 57], [x + 6, y - 57], [x + 17, y - 20], [x - 17, y - 20]]), c); for (const s of [-1, 1]) { fill(ctx, limb([[x + s * 6, y - 22], [x + s * 7, y - 9], [x + s * 6, y]], [6, 5, 5], { n: 8 }), c); fill(ctx, limb([[x + s * 4, y - 54], [x + s * 16, y - 46], [x + s * (arm ? 26 : 20), y - (arm ? 54 : 34)]], [5, 4.4, 4], { n: 8 }), c); } };
    girl(32, -j, true, true); girl(80, -j * 0.6, false, false);
    const a = t * 5 * 2, ry = -32 - 44 * Math.cos(a) - j; line(ctx, curveOpen([[6, -54 - j], [2, (ry - 40) / 2 - 10], [32, ry], [62, (ry - 40) / 2 - 10], [58, -54 - j]], 8), c, 2.2);
  } },
  { w: 128, draw(ctx, t, c) { // rain, and one umbrella for two
    fill(ctx, blob([[6, -118], [16, -140], [40, -146], [62, -152], [88, -144], [112, -138], [122, -118], [96, -110], [60, -112], [28, -108]], 0.95), c);
    for (let i = 0; i < 22; i++) { const u = (rn(i * 3) + t * (1.3 + 0.4 * rn(i))) % 1, x = 6 + 116 * rn(i * 7) - 16 * u, y = -108 + 108 * u; if (Math.abs(x - 62) < 40 && y > -78 + Math.abs(x - 62) * 0.4) continue; line(ctx, [[x, y], [x - 2.4, y + 11]], c, 2.1); }
    fill(ctx, poly([...Array.from({ length: 13 }, (_, i) => { const a = Math.PI + (i / 12) * Math.PI; return [62 + 41 * Math.cos(a), -56 + 31 * Math.sin(a)]; }), [90, -51], [76, -56], [62, -51], [48, -56], [34, -51]]), c); line(ctx, [[62, -88], [62, -20]], c, 2.6);
    for (const [x, s] of [[48, 1], [74, 0.88]]) { fill(ctx, circ(x, -45 * s, 7.5), c); fill(ctx, poly([[x - 5, -39 * s], [x + 5, -39 * s], [x + 11, -14], [x - 11, -14]]), c); for (const q of [-4, 4]) fill(ctx, limb([[x + q, -15], [x + q, 0]], [5, 5], { n: 4 }), c); }
  } },
  { w: 190, draw(ctx, t, c, hi) { // the bus home, too long for the picture
    const b = -1.2 * Math.abs(Math.sin(t * 11)); fill(ctx, rrect(4, -74 + b, 180, 62, 9), c); for (let i = 0; i < 6; i++) { hole(ctx, rrect(14 + i * 27, -64 + b, 20, 22, 3), hi); if (i % 2 === 0) { fill(ctx, circ(24 + i * 27, -48 + b, 6.5), c); fill(ctx, rrect(17 + i * 27, -44 + b, 14, 6, 2), c); } } for (const x of [38, 146]) { fill(ctx, circ(x, -11, 13), c); hole(ctx, circ(x, -11, 5), hi); }
  } },
  { w: 120, draw(ctx, t, c) { // and a tree, and so on
    fill(ctx, poly([[50, 0], [54, -52], [66, -52], [72, 0]]), c); fill(ctx, blob([[8, -70], [16, -112], [50, -140], [92, -128], [114, -92], [100, -58], [60, -46], [24, -50]], 0.95), c); line(ctx, curveOpen([[86, -66], [90, -44], [88, -22]], 5), c, 2.4); fill(ctx, rrect(78, -22, 22, 4, 1), c);
  } },
];
/** x where the figures begin (units) */
const TALEX = TALE.reduce((l, f) => [...l, l.at(-1) + f.w + 10], [0]);
/**
 * HER SHADOW TELLS: the figures stand on one dark ribbon that runs to the right, each grows out of the end of the one before.
 * (x, y) = the left end of its base line, s = px per unit, front(i) = 0…1 how far figure i has grown, light = colour of the wall that shines through the holes
 * from = the open school bag on the screen: what is in it springs out in a small arc and tumbles down to the base line, pour = seconds since the lid is open
 */
export function shadowTale(ctx, x, y, s, t, front, { colour = '#4a3578', light = '#ffe9b4', from = null, pour = 1 } = {}) {
  const n = TALE.length; let last = -1; for (let i = 0; i < n; i++) if (front(i) > 0) last = i;
  if (from && pour > 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const [a, b] = [(from[0] - x) / s, (from[1] - y) / s], sw = 3 * Math.sin(t * 2.6), way = curveOpen([[a - 1, b + 2], [a + 5, b - 18], [a + 22, b - 22 + 0.4 * sw], [a + 38, b + 12 + sw], [a + 45 - sw, b * 0.5], [-10 + 0.5 * sw, b * 0.24], [4, -10], [12, -3]], 9), m = way.length - 1, gone = 0.32 * pour + 1.02 * (1 - Math.exp(-4.2 * pour));
    for (let i = Math.max(0, Math.ceil((gone - 1) / 0.132)); i * 0.132 < gone; i++) { const v = gone - i * 0.132, j = Math.min(m - 1, Math.floor(v * m)), f = v * m - j, p = [lerp(way[j][0], way[j + 1][0], f), lerp(way[j][1], way[j + 1][1], f)], r = lerp(6.5, 11.5, Math.min(1, v * 1.6)) * Math.min(1, v * 14) * (1 - 0.7 * E.inQ(seg(v, 0.9, 1)));
      ctx.save(); ctx.translate(p[0] + 4 * (rn(i + 5) - 0.5), p[1] + 3 * (rn(i + 9) - 0.5)); ctx.rotate(1.1 * Math.sin(i * 2.3) + (i % 2 ? 1 : -1) * 1.4 * v); ctx.scale(r, r); LOOSE[i % LOOSE.length](ctx, colour, light); ctx.restore(); }
    ctx.restore(); }
  if (last < 0) return;
  const end = TALEX[last] + (TALE[last].w + 4) * E.sio(clamp(front(last) * 1.3));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const top = [], N = 60; for (let i = 0; i <= N; i++) { const X = (end * i) / N; top.push([X, -1.6 - 1.5 * Math.sin(X * 0.05 + t * 3) - 3 * Math.exp(-(((X - end) / 14) ** 2)) * 2]); }
  fill(ctx, poly([...top, [end + 5, 2], [0, 7]]), colour);
  for (let i = 0; i <= last; i++) { const u = front(i); if (u <= 0) continue; ctx.save(); ctx.translate(TALEX[i], 0); const g = E.back(clamp(u)), w = 1 - clamp(u); ctx.transform(0.55 + 0.45 * Math.min(1, g), 0, -0.5 * w, g, 0, 0); TALE[i].draw(ctx, t, colour, light); ctx.restore(); }
  ctx.restore();
}
/** The story as a soap bubble, small dark figures drift in it. pop 0…1 = it bursts */
export function storyBubble(ctx, x, y, r, t, pop = 0, colour = '#5a4590') {
  if (pop <= 0) {
    const sh = blob(Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * TAU, q = r * (1 + 0.022 * Math.sin(t * 5 + i * 2.4)); return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }), 1);
    fill(ctx, sh, gradR(ctx, x - r * 0.2, y - r * 0.25, r * 1.24, [0, 'rgba(255,250,236,.10)'], [0.6, 'rgba(255,226,214,.20)'], [0.84, 'rgba(176,222,255,.42)'], [1, 'rgba(255,196,224,.78)']));
    clipTo(ctx, sh, () => {
      ctx.save(); ctx.globalAlpha *= 0.62; const u = (t * 0.16) % 1; [0, 1, 2].forEach((i) => { const a = ((i / 3 + u) % 1), px = x + (a * 2.6 - 1.5) * r, sc = r * 0.0068; ctx.save(); ctx.translate(px, y + r * 0.42 - 0.16 * r * Math.sin(a * 6)); ctx.scale(sc, sc); TALE[i].draw(ctx, t, colour, 'rgba(255,240,220,.8)'); ctx.restore(); }); ctx.restore();
      line(ctx, Array.from({ length: 16 }, (_, i) => { const a = 0.25 + (i / 15) * 1.25; return [x + Math.cos(a) * r * 0.86, y + Math.sin(a) * r * 0.86]; }), '#ffd3a4', r * 0.07, { a: 0.75 }); line(ctx, Array.from({ length: 16 }, (_, i) => { const a = 3.4 + (i / 15) * 1.1; return [x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9]; }), '#bff0ff', r * 0.05, { a: 0.8 });
    });
    wire(ctx, sh, '#fffaf0', Math.max(1.6, r * 0.022), 0.95);
    // the window of the hallway shines in it
    for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const px = x + (-0.62 + a * 0.17) * r, py = y + (-0.56 + b * 0.19 - a * 0.05) * r; fill(ctx, poly([[px, py], [px + 0.15 * r, py - 0.045 * r], [px + 0.14 * r, py + 0.13 * r], [px - 0.01 * r, py + 0.17 * r]]), 'rgba(255,255,250,.95)'); }
  } else if (pop < 1) {
    for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU + 0.2 * rn(i), d = r * (1 + (0.35 + 0.5 * rn(i + 3)) * E.outC(pop)), l = r * 0.2 * (1 - pop) * (0.5 + rn(i + 7)); line(ctx, [[x + Math.cos(a) * d, y + Math.sin(a) * d + 60 * pop * pop], [x + Math.cos(a) * (d + l), y + Math.sin(a) * (d + l) + 60 * pop * pop]], i % 3 ? '#fffaf0' : '#ffd3e6', (r * 0.045 + 1) * (1 - pop)); }
    wire(ctx, circ(x, y, r * (1 + 0.16 * pop)), '#fffaf0', r * 0.03 * (1 - pop), 0.8 * (1 - pop));
  }
}

// =====================================================================================================================
// WHAT THE MACHINE GUESSES (3.44): figures that are not there, drawn in its own light
// =====================================================================================================================
/** The outline of whatever each draw paints, broken like a drawing that is not sure, with a thin veil inside; the later ones stand in front. w × h px, its origin at (ox, oy) */
export const guess = (key, [w, h, ox, oy], ...draws) => plate(`3 guess ${key}`, w, h, (c) => draws.forEach((draw, n) => {
  const id = `${key} ${n}`, raw = plate(`3 guess raw ${id}`, w, h, (g) => { g.translate(ox, oy); draw(g); });
  const fat = (r) => plate(`3 guess fat ${id} ${r}`, w, h, (g) => { for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU; g.drawImage(raw, r * Math.cos(a), r * Math.sin(a)); } g.drawImage(raw, 0, 0); });
  const ring = (r, col) => plate(`3 guess ring ${id} ${r}`, w, h, (g) => { g.drawImage(fat(r), 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'destination-out'; g.drawImage(raw, 0, 0); });
  const veil = plate(`3 guess veil ${id}`, w, h, (g) => { g.drawImage(raw, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = grad(g, 0, 0, 0, h, 'rgba(84,204,240,.50)', [1, 'rgba(52,150,214,.36)']); g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-atop'; for (let y = 0; y < h; y += 13) { g.fillStyle = 'rgba(206,250,255,.34)'; g.fillRect(0, y, w, 4); } });
  const l = plate(`3 guess line ${id}`, w, h, (g) => { g.drawImage(ring(8, '#e2fdff'), 0, 0); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; for (let i = -h; i < w + h; i += 76) { g.save(); g.translate(i, 0); g.transform(1, 0, 0.62, 1, 0, 0); g.fillRect(0, 0, 12, h); g.restore(); } });
  if (n) { c.globalCompositeOperation = 'destination-out'; c.drawImage(fat(15), 0, 0); c.globalCompositeOperation = 'source-over'; } else c.drawImage(ring(30, 'rgba(56,186,236,.13)'), 0, 0);
  c.drawImage(ring(18, 'rgba(70,196,238,.22)'), 0, 0); c.drawImage(veil, 0, 0); c.drawImage(l, 0, 0);
}));
/** v 0 … 1: drawn from the feet up · gone 0 … 1: it comes apart into scraps of light · a = strength. (x, y) = where its origin stands, z = scale */
export function showGuess(ctx, im, [ox, oy], x, y, z, { v = 1, gone = 0, a = 1, t = 0, seed = 1 } = {}) {
  if (a <= 0 || v <= 0 || gone >= 1) return;
  const w = im.width, h = im.height;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(z, z); ctx.translate(-ox, -oy);
  if (gone <= 0) {
    const top = h * (1 - v); ctx.save(); if (v < 1) { ctx.beginPath(); ctx.rect(0, top, w, h - top); ctx.clip(); } ctx.drawImage(im, 0, 0); ctx.restore();
    if (v < 1) { ctx.globalCompositeOperation = 'lighter'; fill(ctx, rrect(w * 0.16, top - 3, w * 0.68, 6, 3), 'rgba(200,250,255,.75)'); wash(ctx, w / 2, top, w * 0.56, '#49c8ee', 0.6, { sy: 0.14 }); }
  } else {
    const s = 38, n0 = seed * 97; for (let j = 0; j * s < h; j++) for (let i = 0; i * s < w; i++) { const n = n0 + i * 31 + j * 57, late = clamp(gone * 1.7 - 0.7 * rn(n + 4)); if (late >= 1) continue; const d = late ** 1.6, dx = (rn(n) - 0.45) * 190 * d, dy = -(rn(n + 1) * 150 + 20) * d + 20 * Math.sin(t * 2 + n) * d, k = 1 - 0.5 * d; ctx.save(); ctx.globalAlpha *= (1 - late) ** 0.8; ctx.translate(i * s + s / 2 + dx, j * s + s / 2 + dy); ctx.rotate((rn(n + 2) - 0.5) * 1.6 * d); ctx.scale(k, k); ctx.drawImage(im, i * s, j * s, Math.min(s, w - i * s), Math.min(s, h - j * s), -s / 2, -s / 2, Math.min(s, w - i * s), Math.min(s, h - j * s)); ctx.restore(); }
  }
  ctx.restore();
}

// =====================================================================================================================
// THE CAR IN FRONT OF YOUR HOUSE (3.47): seen from the back seat. You at the wheel from behind, the key in your hand, and behind the
// windscreen the house in the morning with one bright window.
//   carBeforeHouse(ctx, t, { pull, from, push, key, swing, glint, look, shadow, lamp })
//   pull 0…1   0 = nothing but the window, exactly in the rectangle from = [x, y, w, h] on the screen; 1 = we sit in the car
//   push 0…1   slow way in · key 0…1 your hand comes up with the key · swing how much the key still swings · glint 0…1 on the key · look 0…1 your head turns to the window
//   shadow(ctx, x, y, h)   draws who stands in the window: foot point and height; only the outline is used
// =====================================================================================================================
const PANE = { x: 1250, y: 372, w: 256, h: 310, sx: 1062, sy: 372 }; // middle of the window in the painting, its size, its place on the screen
const housePlate = () => plate('3.47 house', 2300, 1000, (x) => {
  x.fillStyle = grad(x, 0, 0, 0, 640, '#5a66b0', [0.45, '#bfa0c6'], [0.75, '#f7bd96'], [1, '#ffe0a8']); x.fillRect(0, 0, 2300, 1000);
  speck(x, 2300, 0, 1000, 420, '#454a98', 0.75); K.stipple(x, 330, 560, 900, '#ffe9b4', 0.9, { pow: 1.6 }); fill(x, circ(330, 520, 46), '#fff6d8');
  for (const [cx, cy, w, h] of [[520, 190, 560, 34], [1900, 100, 700, 30], [760, 330, 420, 20]]) { const s = blob([[cx - w / 2, cy, 1], [cx - w * 0.2, cy - h], [cx + w * 0.2, cy - h * 0.6], [cx + w / 2, cy, 1], [cx, cy + h * 0.5]], 0.9); fill(x, s, '#8a6fae'); clipTo(x, s, () => speck(x, cx - w * 0.4, cy + h, cx + w * 0.1, cy - h, '#ffd2a4', 0.9)); }
  const F = 650, tree = (cx, cy, r, c, l) => { fill(x, poly([[cx - r * 0.07, cy], [cx + r * 0.07, cy], [cx + r * 0.1, F + 8], [cx - r * 0.1, F + 8]]), c); solid(x, blob(Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * TAU, q = r * (0.86 + 0.26 * rn(cx + i * 3)); return [cx + Math.cos(a) * q, cy + Math.sin(a) * q * 0.9]; }), 0.95), { fill: c, light: [-1, -0.3], lit: l, litW: r * 0.8, shade: '#2a2358', shadeW: r }); };
  // hills and neighbours in the haze
  fill(x, poly([[0, 560], [330, 520], [760, 556], [1200, 520], [1700, 548], [2300, 512], [2300, 1000], [0, 1000]]), '#a07a98'); clipTo(x, poly([[0, 560], [330, 520], [760, 556], [1200, 520], [1700, 548], [2300, 512], [2300, 1000], [0, 1000]]), () => speck(x, 250, 520, 900, 560, '#ffcf9a', 0.8));
  tree(610, 520, 84, '#6f5486', '#ffcf98'); tree(2010, 430, 150, '#4b3b74', '#eba786'); tree(2230, 500, 96, '#53427c', '#eba786');
  // the house: its narrow side in the sun, its front in shade, the light only grazes it
  const [L0, R0] = [900, 1850], side = poly([[L0 - 170, 318], [L0, 262], [L0, F], [L0 - 170, F - 8]]), front = rrect(L0, 226, R0 - L0, F - 226, 0);
  fill(x, side, '#ffc992'); clipTo(x, side, () => { speck(x, L0, F, L0 - 190, 400, '#e2876d', 0.75); for (let i = 0; i < 16; i++) line(x, [[L0 - 170, 330 + i * 24], [L0, 276 + i * 27]], '#c97f68', 2, { a: 0.4 }); });
  fill(x, front, grad(x, L0, 0, R0, 0, '#8d79b8', [0.4, '#7a69ac'], [1, '#544a8c'])); clipTo(x, front, () => { for (let i = 0; i < 17; i++) line(x, [[L0, 250 + i * 25], [R0, 250 + i * 25]], '#463c80', 2.2, { a: 0.42 }); speck(x, R0, 240, L0 + 300, 560, '#352c6a', 0.8); speck(x, L0, 640, L0 + 220, 520, '#f0b09a', 0.75); });
  fill(x, poly([[L0 - 40, 252], [R0 + 50, 252], [R0 + 50, 276], [L0, 290]]), 'rgba(38,28,88,.5)');
  const roof = poly([[L0 - 226, 330], [L0 - 40, 20], [R0 - 130, 20], [R0 + 60, 254], [L0 - 12, 254]]); fill(x, roof, '#453871'); clipTo(x, roof, () => { for (let i = 0; i < 12; i++) line(x, [[L0 - 300, 36 + i * 22], [R0 + 80, 36 + i * 22]], '#2c2456', 3, { a: 0.7 }); speck(x, L0 - 240, 260, L0 + 330, 130, '#ffb38c', 0.85); speck(x, R0, 30, L0 + 500, 200, '#2a2254', 0.7); });
  fill(x, poly([[L0 - 230, 330], [L0 - 12, 254], [L0 - 12, 266], [L0 - 230, 342]]), '#fff0dc'); fill(x, rrect(L0 - 14, 252, R0 - L0 + 76, 11, 0), '#9d8cc2');
  // front door, two steps, a path
  const dx = 1610, dw = 136, dy = 330; solid(x, rrect(dx - 14, dy - 14, dw + 28, F - dy + 14, 2), { fill: '#b9a7d0', light: [-1, -0.3], lit: '#ffeedd', litW: 9, shade: '#8573a8', shadeW: 10 }); fill(x, rrect(dx, dy, dw, F - dy, 1), '#2f2f6c'); clipTo(x, rrect(dx, dy, dw, F - dy, 1), () => { speck(x, dx + dw, F, dx + 20, dy + 40, '#1b1b52', 0.85); speck(x, dx, F, dx + 50, dy + 60, '#8a7ac0', 0.5); }); for (const y0 of [dy + 20, dy + 160]) wire(x, rrect(dx + 20, y0, dw - 40, 118, 1), '#6562ac', 3); fill(x, circ(dx + 20, dy + 152, 6), '#ffd28a');
  // the window: only frame and sill, its light is alive
  const [wx, wy] = [PANE.x - PANE.w / 2, PANE.y - PANE.h / 2]; solid(x, rrect(wx - 17, wy - 17, PANE.w + 34, PANE.h + 34, 2), { fill: '#d9c8df', light: [-1, -0.4], lit: '#fff5e6', litW: 9, shade: '#8a78ac', shadeW: 12 }); fill(x, rrect(wx - 32, wy + PANE.h + 15, PANE.w + 64, 15, 1), '#fff0e4'); fill(x, rrect(wx - 26, wy + PANE.h + 30, PANE.w + 52, 10, 0), 'rgba(38,28,88,.5)');
  // garden: hedge, lawn, path
  const lawn = poly([[0, 662], [900, 646], [1850, 646], [2300, 656], [2300, 1000], [0, 1000]]); fill(x, lawn, '#6f5a86'); clipTo(x, lawn, () => { speck(x, 200, 670, 1200, 780, '#ffc08e', 0.8); });
  fill(x, poly([[dx - 26, 650], [dx + dw + 26, 650], [dx + dw + 90, 780], [dx - 150, 780]]), '#cbaab4'); fill(x, poly([[dx - 30, F - 4], [dx + dw + 30, F - 4], [dx + dw + 40, F + 14], [dx - 44, F + 14]]), '#e9cfcf');
  const hedge = (x0, x1, c, l, s) => { const n = Math.round((x1 - x0) / 74), top = Array.from({ length: n + 1 }, (_, i) => [lerp(x0, x1, i / n), 652 - 26 * rn(i * 5 + x0) - (i % 2 ? 14 : 0)]); solid(x, blob([[x0 - 10, 770, 1], ...top, [x1 + 10, 770, 1]], 0.8), { fill: c, light: [-0.7, -1], lit: l, litW: 26, shade: s, shadeW: 70 }); };
  hedge(-30, 820, '#5a4680', '#ffc592', '#2a2156'); hedge(980, 1500, '#40356a', '#eba786', '#211a4c'); hedge(1850, 2340, '#3f3468', '#d9917c', '#211a4c');
});
/** Everything round the windscreen, and the dashboard with the low sun on its edge. (100, 60) = upper left corner of the screen */
const cabin = () => plate('3.47 cabin', 2120, 1240, (x) => {
  x.translate(100, 60);
  const glass = blob([[150, 90], [540, 40], [960, 28], [1380, 40], [1772, 90], [1868, 380], [1908, 660, 1], [1500, 640], [960, 630], [420, 640], [12, 660, 1], [52, 380]], 0.72);
  x.save(); x.beginPath(); x.rect(-100, -60, 2120, 1240); glass(x); x.clip('evenodd');
  x.fillStyle = grad(x, 0, -60, 0, 1080, '#241d56', [0.3, '#1c1648'], [0.6, '#151037'], [1, '#0a0726']); x.fillRect(-100, -60, 2120, 1240);
  speck(x, 1920, 200, 1700, 420, '#7a4a68', 0.55); speck(x, 0, -60, 0, 60, '#0d0a2c', 0.8); x.restore();
  line(x, curveOpen([[12, 660], [52, 380], [150, 90], [540, 40], [960, 28], [1380, 40], [1772, 90], [1868, 380], [1908, 660]], 12), '#0b0826', 17); line(x, curveOpen([[1380, 53], [1762, 102], [1856, 384], [1895, 656]], 12), '#ffbd8e', 3.6, { a: 0.85 });
  // the sun visor
  solid(x, blob([[300, 20], [330, 104], [800, 86], [812, 14]], 0.35), { fill: '#2b2360', light: [-0.4, 1], lit: '#7a5a86', litW: 14, shade: '#120e38', shadeW: 30 });
  const top = [[-100, 700, 1], [260, 664], [960, 646], [1660, 664], [2020, 700, 1]], dash = blob([...top, [2020, 1200, 1], [-100, 1200, 1]], 0.7); fill(x, dash, grad(x, 0, 650, 0, 960, '#2a2056', [0.25, '#1b1546'], [1, '#0b0828']));
  clipTo(x, dash, () => { speck(x, 150, 650, 900, 730, '#ffb487', 0.95); speck(x, 0, 640, 0, 700, '#c98070', 0.6); fill(x, blob([[-100, 790, 1], [300, 742], [960, 726], [1660, 742], [2020, 790, 1], [2020, 1200, 1], [-100, 1200, 1]], 0.7), grad(x, 0, 730, 0, 1000, '#1b1546', [1, '#0a0724'])); });
  line(x, curveOpen([[-100, 700], [260, 664], [960, 646], [1660, 664], [2020, 700]], 12), '#ffcf9e', 3.4, { a: 0.75 }); line(x, curveOpen([[-100, 790], [300, 742], [960, 726], [1660, 742], [2020, 790]], 12), '#8a5a74', 2.6, { a: 0.7 });
  for (const a of [1150, 1330]) { solid(x, rrect(a, 764, 156, 56, 9), { fill: '#0f0a30', light: [-0.4, -1], lit: '#5a4070', litW: 4, shade: '#060318', shadeW: 10 }); for (let i = 1; i < 5; i++) line(x, [[a + i * 31, 771], [a + i * 31 - 4, 813]], '#30266a', 4.4); }
  // steering wheel
  const [sx, sy, R] = [566, 846, 262]; x.save(); x.translate(sx, sy); x.scale(1, 0.9); wire(x, circ(0, 0, R), '#0a0626', 40); wire(x, circ(0, 0, R + 13), '#2c2258', 7); x.restore(); line(x, Array.from({ length: 24 }, (_, i) => { const a = 4.9 + (i / 23) * 1.1; return [sx + Math.cos(a) * (R + 15), sy + Math.sin(a) * (R + 15) * 0.9]; }), '#ffb98a', 6, { a: 0.9 }); for (const a of [0.15, 1.57]) line(x, [[sx, sy], [sx + Math.cos(a) * R, sy + Math.sin(a) * R * 0.9]], '#0a0626', 46);
});
/** You from behind: dark hair, neck, the hood of the yellow coat, before it the headrest and the back of the seat. (430, 300) = middle of the head */
const driver = () => plate('3.47 driver', 860, 1060, (x) => {
  x.translate(430, 300);
  const coat = blob([[-330, 800, 1], [-318, 420], [-250, 262], [-120, 208], [120, 208], [250, 262], [318, 420], [330, 800, 1]], 0.85);
  solid(x, coat, { fill: '#dc9a2c', light: [-1, -0.35], lit: '#ffdf86', litW: 46, shade: '#6e3f3a', shadeW: 230 });
  // neck, ear, hair
  fill(x, blob([[-58, 60, 1], [-50, 180, 1], [62, 180, 1], [66, 60, 1]], 0.6), '#a2614a'); clipTo(x, blob([[-58, 60, 1], [-50, 180, 1], [62, 180, 1], [66, 60, 1]], 0.6), () => speck(x, -70, 120, 20, 130, '#ffca98', 0.8));
  const ear = blob([[104, -14], [128, -24], [138, 0], [126, 34], [102, 40]], 0.9); solid(x, ear, { fill: '#c98058', light: [-1, -0.3], lit: '#ffd9a8', litW: 6, shade: '#8a4c44', shadeW: 14 });
  const hair = blob([[-116, 6], [-104, -78], [-50, -128], [22, -136], [86, -104], [116, -36], [112, 40], [92, 92], [50, 128], [-6, 134], [-62, 116], [-100, 70]], 0.95);
  solid(x, hair, { fill: '#1d1a56', light: [-1, -0.45], lit: '#7f86d6', litW: 60, shade: '#0b0830', shadeW: 130 }); clipTo(x, hair, () => { for (let i = 0; i < 9; i++) line(x, curveOpen([[-86 + i * 22, -96 - 16 * Math.sin(i / 2.6)], [-98 + i * 25, 0], [-66 + i * 17, 118]], 8), '#3a3a8c', 2.4, { a: 0.34 }); });
  line(x, curveOpen([[-117, 10], [-105, -78], [-50, -129], [10, -137]], 10), '#ffd9a0', 6, { a: 0.95 });
  // the hood, thrown back
  const hood = blob([[-196, 196], [-150, 128], [-70, 106], [0, 118], [74, 106], [156, 130], [200, 198], [150, 262], [0, 306], [-150, 262]], 0.95); solid(x, hood, { fill: '#eda92f', light: [-1, -0.5], lit: '#ffe795', litW: 52, shade: '#8a4f38', shadeW: 120 });
  line(x, curveOpen([[-168, 190], [-90, 150], [0, 160], [96, 150], [172, 192]], 10), '#9a5c34', 5, { a: 0.75 }); line(x, curveOpen([[-120, 236], [0, 262], [120, 238]], 10), '#9a5c34', 4, { a: 0.5 }); line(x, curveOpen([[-197, 192], [-151, 126], [-70, 104]], 8), '#fff0bc', 5, { a: 0.9 });
  // headrest and seat
  for (const a of [-52, 40]) line(x, [[a, 330], [a, 400]], '#5a4f8c', 13); solid(x, blob([[-150, 262], [-128, 214], [0, 204], [128, 214], [150, 262], [146, 330], [116, 362], [-116, 362], [-146, 330]], 0.8), { fill: '#241c52', light: [-1, -0.5], lit: '#a8789a', litW: 17, shade: '#0c0828', shadeW: 110 });
  const seat = blob([[-262, 800, 1], [-256, 480], [-216, 404], [-110, 384], [110, 384], [216, 404], [256, 480], [262, 800, 1]], 0.8); solid(x, seat, { fill: '#1f184a', light: [-1, -0.6], lit: '#a8789a', litW: 22, shade: '#0a0624', shadeW: 220 }); line(x, curveOpen([[-190, 800], [-184, 500], [-120, 440], [120, 440], [184, 500], [190, 800]], 12), '#0c0828', 6, { a: 0.8 });
});
const nextSeat = () => plate('3.47 next seat', 560, 640, (x) => {
  x.translate(280, 40); for (const a of [-44, 44]) line(x, [[a, 110], [a, 190]], '#4a4078', 12); solid(x, blob([[-136, 62], [-116, 14], [0, 4], [116, 14], [136, 62], [132, 124], [104, 150], [-104, 150], [-132, 124]], 0.8), { fill: '#1b1546', light: [-1, -0.4], lit: '#c98a86', litW: 15, shade: '#090521', shadeW: 90 });
  solid(x, blob([[-246, 640, 1], [-240, 270], [-200, 194], [-100, 174], [100, 174], [200, 194], [240, 270], [246, 640, 1]], 0.8), { fill: '#181240', light: [-1, -0.4], lit: '#b87c84', litW: 20, shade: '#080420', shadeW: 190 });
});
/** Your hand with the key ring between two fingers; TIPS = where thumb and forefinger meet in this drawing */
const TIPS = [521, 143];
const keyHand = () => plate('3.47 hand', 760, 620, (x) => K.hand(x, 'pinch', 560, 200, 0.86, 0, { m: K.SKIN.you, sl: K.SLEEVE.coat, light: [-1, -0.5], rim: '#ffe6b0', rimA: 1, sleeveLen: 700, r: 0.12, flip: -1 }));
export function carBeforeHouse(ctx, t, { pull = 1, from = null, push = 0, key = 1, swing = 0, glint = 0, look = 0, shadow = null, lamp = 1 } = {}) {
  const zEnd = lerp(1, 1.07, push), z0 = from ? from[3] / PANE.h : zEnd, Z = z0 ** (1 - pull) * zEnd ** pull, mid = from ? [from[0] + from[2] / 2, from[1] + from[3] / 2] : [PANE.sx, PANE.sy], cx = lerp(mid[0], PANE.sx, pull), cy = lerp(mid[1], PANE.sy, pull);
  ctx.drawImage(housePlate(), cx - PANE.x * Z, cy - PANE.y * Z, 2300 * Z, 1000 * Z);
  // the window and who stands in it
  const [w, h] = [PANE.w * Z, PANE.h * Z], [x0, y0] = [cx - w / 2, cy - h / 2], win = rrect(x0, y0, w, h, 0);
  wash(ctx, cx, cy, 1.3 * h, '#ffc26a', 0.42 * lamp); fill(ctx, win, grad(ctx, 0, y0, 0, y0 + h, '#ffe9b0', [1, '#ffc67c']));
  const bar = seg(pull, 0.05, 0.4); if (bar > 0) { ctx.save(); ctx.globalAlpha *= bar; for (const b of [rrect(cx - 3.4 * Z, y0, 6.8 * Z, h, 0), rrect(x0, y0 + h * 0.4, w, 6.8 * Z, 0)]) fill(ctx, b, '#cf9560'); ctx.restore(); }
  if (shadow) clipTo(ctx, win, () => silhouette(ctx, '#5d3a63', (c) => shadow(c, x0 + w * 0.52, y0 + h * 1.04, h * 0.88), 0.94));
  if (pull < 0.02) return;
  // glass: two bands of sun
  const e = pull, S = (k) => lerp(k, 1, e) * (1 + 0.03 * push * k), about = (s, dx, dy, fn) => { ctx.save(); ctx.translate(PANE.sx + dx, PANE.sy + dy); ctx.scale(s, s); ctx.translate(-PANE.sx, -PANE.sy); fn(); ctx.restore(); };
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= e; fill(ctx, poly([[1240, 20], [1420, 24], [1130, 660], [930, 660]]), 'rgba(255,226,176,.10)'); fill(ctx, poly([[1480, 30], [1536, 32], [1262, 660], [1196, 660]]), 'rgba(255,226,176,.08)'); ctx.restore();
  // the dashboard rises into the picture from below, the roof with the visor comes in from above; the cut between them lies in the two pillars, and they arrive last
  const C = cabin(), low = 290 * (1 - e) ** 1.6, kx = C.width / 2120, ky = C.height / 1240;
  if (low > 0.5) about(S(2.1), 0, low, () => ctx.drawImage(C, 0, 436 * ky, 2120 * kx, 804 * ky, -100, 376, 2120, 804));
  about(S(2.1), 0, 0, () => (low > 0.5 ? ctx.drawImage(C, 0, 0, 2120 * kx, 440 * ky, -100, -60, 2120, 440) : ctx.drawImage(C, -100, -60)));
  about(S(3.2), 0, 0, () => { ctx.drawImage(nextSeat(), 1600 - 280, 560 - 40);
    // the hand with the key comes up from behind the seat: it is further away than your head and so smaller, and the yellow sleeve leads to it
    const up = 1 - key, hx = 1090 - 130 * up, hy = 612 + 290 * up + 3 * Math.sin(t * 1.7) * swing, a = 0.3 * swing * Math.sin(t * 8.2) + 0.03;
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(-0.34 + 0.25 * up); ctx.scale(0.72, 0.72); ctx.translate(-TIPS[0], -TIPS[1]); const ring = (part) => { ctx.save(); ctx.translate(...TIPS); ctx.rotate(0.34 - 0.25 * up); keys3(ctx, 1, 0, 1.24, a, part, Math.PI - 0.1 - a); ctx.restore(); };
    ring(1); ctx.drawImage(keyHand(), 0, 0); ring(2); ctx.restore();
    if (glint > 0.02) { wash(ctx, hx + 4, hy + 60, 120, '#ffe6a8', 0.75 * glint); for (const r of [0, Math.PI / 2]) { const l = 62 * glint; line(ctx, [[hx + 2 - Math.cos(r) * l, hy + 58 - Math.sin(r) * l], [hx + 2 + Math.cos(r) * l, hy + 58 + Math.sin(r) * l]], '#fff8e2', 3.4, { a: glint }); } }
    ctx.save(); ctx.translate(500 + 7 * look, 404); ctx.rotate(0.03 * look); ctx.drawImage(driver(), -430, -300); ctx.restore(); });
}

// =====================================================================================================================
// THE DINNER (3.40) AND ITS WINDOW IN THE MORNING (3.41): one room, one camera
// =====================================================================================================================
export const PANES40 = { x: -60, y: 96, w: 480, h: 370 }; // the window in the units of the dinner room
/** Your street behind the window; night and morning have the same outlines, so the light may change while we look */
const acrossStreet = (night) => plate(`3.40 street ${night ? 'night' : 'morning'}`, 1536, 1184, (g) => {
  g.scale(3.2, 3.2); const c = (a, b) => (night ? a : b), [W, H] = [480, 370];
  g.fillStyle = night ? grad(g, 0, 0, 0, 300, '#0c1140', [1, '#38408c']) : grad(g, 0, 0, 0, 300, '#6a79c2', [0.42, '#c99ac0'], [0.72, '#ffbd8c'], [1, '#ffd29a']); g.fillRect(0, 0, W, H);
  if (night) { for (let i = 0; i < 26; i++) fill(g, circ(480 * rn(i + 5), 170 * rn(i * 3 + 1), 0.7 + rn(i * 7)), '#e8ecff'); solid(g, circ(384, 62, 21), { fill: '#f3ead0', light: [-0.6, -0.6], lit: '#ffffff', litW: 12, shade: '#b9a8c8', shadeW: 14 }); }
  else { K.stipple(g, 34, 200, 230, '#ffc48a', 0.8, { pow: 1.5 }); for (const [x, y, w] of [[250, 60, 170], [410, 120, 150], [60, 90, 110]]) { const s = blob([[x - w / 2, y, 1], [x - w * 0.2, y - 13], [x + w * 0.2, y - 9], [x + w / 2, y, 1], [x, y + 5]], 0.9); fill(g, s, '#a98fc0'); clipTo(g, s, () => speck(g, x - w * 0.4, y + 12, x + w * 0.1, y - 12, '#ffd9b0', 0.9)); } }
  // hills, then the houses across the street
  const far = poly([[0, 250], [90, 228], [200, 246], [330, 222], [480, 244], [480, 370], [0, 370]]); fill(g, far, c('#1d2360', '#b98aa0')); clipTo(g, far, () => speck(g, 60, 220, 330, 260, c('#2c3480', '#ffcf9a'), 0.8));
  const house = (x, w, h, roof, m) => { const y = 318, wall = rrect(x, y - h, w, h, 0), side = poly([[x - w * 0.22, y - h + 8], [x, y - h], [x, y], [x - w * 0.22, y - 4]]); fill(g, side, c(m[0], m[2])); if (!night) clipTo(g, side, () => speck(g, x, y, x - w * 0.24, y - h, '#e58f70', 0.6)); fill(g, wall, c(m[1], m[3])); clipTo(g, wall, () => speck(g, x + w, y - h * 0.4, x + w * 0.1, y, c('#0a0d36', '#3c3276'), 0.8)); const top = poly([[x - w * 0.3, y - h + 10], [x + w * 0.42, y - h - roof], [x + w + 6, y - h + 3], [x + w + 6, y - h + 7], [x, y - h + 5], [x - w * 0.3, y - h + 14]]); fill(g, top, c('#141848', '#4a3a72')); clipTo(g, top, () => speck(g, x - w * 0.3, y - h, x + w * 0.4, y - h - roof * 0.4, c('#2a3074', '#ffb088'), 0.8)); return [x, y, w, h]; };
  const pane = (x, y, w, h, on) => { fill(g, rrect(x - 1.6, y - 1.6, w + 3.2, h + 3.2, 0.5), c('#3a3f80', '#e9d6e2')); fill(g, rrect(x, y, w, h, 0), on ? c('#f3bd66', '#ffdf9a') : c('#1b2058', '#54488c')); fill(g, rrect(x + w / 2 - 0.7, y, 1.4, h, 0), c('#3a3f80', '#d9c4da')); };
  house(330, 104, 66, 40, ['#1f2562', '#171b50', '#f2b48c', '#7b69a6']); pane(350, 272, 15, 19, true); pane(394, 272, 15, 19, false);
  house(206, 92, 78, 34, ['#232968', '#1a1f58', '#f5c096', '#8676b2']); pane(222, 258, 14, 18, false); pane(258, 258, 14, 18, true); fill(g, rrect(238, 288, 16, 30, 0.6), c('#10133e', '#3a3f86'));
  house(62, 100, 70, 38, ['#1f2562', '#171b50', '#ffd0a0', '#75639f']); pane(80, 268, 15, 19, true); pane(122, 268, 15, 19, true);
  const tree = (x, y, r) => { fill(g, poly([[x - 2.4, y], [x + 2.4, y], [x + 3.4, 320], [x - 3.4, 320]]), c('#0f1238', '#4a3560')); solid(g, blob(Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * TAU, q = r * (0.86 + 0.26 * rn(x + i * 3)); return [x + Math.cos(a) * q, y + Math.sin(a) * q * 0.92]; }), 0.95), { fill: c('#171c50', '#6b5488'), light: [-1, -0.3], lit: c('#333a86', '#ffc592'), litW: r * 0.8, shade: c('#0a0d34', '#33296a'), shadeW: r }); }; tree(182, 262, 24); tree(454, 250, 30); tree(24, 274, 20);
  // the street in front of them, long shadows to the right
  fill(g, rrect(0, 318, W, 52, 0), c('#161a4c', '#a78aa8')); if (!night) { for (const x of [62, 206, 330]) fill(g, poly([[x, 318], [x + 104, 318], [x + 220, 342], [x + 96, 342]]), '#7a659a'); speck(g, 0, 330, 220, 344, '#ffd3a0', 0.8); } fill(g, rrect(0, 342, W, 30, 0), c('#101340', '#6d5a92')); fill(g, rrect(0, 340, W, 2.4, 0), c('#2c3174', '#e8c4b4')); for (let i = 0; i < 6; i++) fill(g, rrect(14 + i * 84, 355, 40, 2.4, 0), c('#2c3174', '#c7aabf'));
  // a lantern post
  fill(g, rrect(306, 214, 2.6, 128, 0), c('#0d1038', '#4a3a72')); fill(g, poly([[300, 214], [314, 214], [311, 203], [303, 203]]), c('#ffd98c', '#6a5a92')); if (night) K.glow(g, 307, 210, 40, '#ffc870', 0.7);
});
const dinnerRoom = () => plate('3.40 room', 2500, 1500, (x) => {
  x.translate(290, 210); const F = 850; fill(x, rrect(-290, -210, 2500, F + 210), grad(x, 0, -100, 0, F, '#1f1c4e', [0.6, '#35265c'], [1, '#4c2f5c'])); speck(x, 0, F, 0, 300, '#6d3d5a', 0.45, { soft: 0.5, grain: 0.5 });
  solid(x, rrect(1540, 372, 250, 15, 3), { fill: '#5b3b5e', light: [-0.8, 0.5], lit: '#d79a7c', litW: 7, shade: '#2a1f48', shadeW: 8 });
  for (const [a, w, h, c] of [[1560, 26, 92, '#594a8c'], [1590, 20, 78, '#7a4a64'], [1614, 30, 100, '#4a4686'], [1650, 22, 84, '#8a5a5c']]) solid(x, rrect(a, 372 - h, w, h, 2), { fill: c, light: [-1, 0.2], lit: '#e2a88c', litW: 8, shade: '#231c48', shadeW: 9 });
  solid(x, blob([[1702, 372, 1], [1692, 330], [1716, 306], [1744, 330], [1734, 372, 1]], 0.9), { fill: '#6f4f86', light: [-1, 0.2], lit: '#e2a88c', litW: 12, shade: '#231c48', shadeW: 14 });
  fill(x, rrect(-290, F, 2500, 700), grad(x, 0, F, 0, 1120, '#3a2450', [1, '#170f30'])); line(x, [[-290, F], [2210, F]], '#7a4a68', 3, { a: 0.7 });
});
/** The wall with its window. dawn 0…1: night turns to morning; between(ctx) = what floats outside, behind the bars */
export function eveningWall(ctx, C, t, { dawn = 0, between = null } = {}) {
  const { X, Y, z } = C, { x, y, w, h } = PANES40, [ax, ay] = C.p(-290, -210); ctx.drawImage(dinnerRoom(), ax, ay, 2500 * z, 1500 * z);
  if (dawn > 0) { ctx.save(); ctx.globalAlpha *= dawn; ctx.fillStyle = grad(ctx, X(-300), 0, X(700), 0, '#4d3f82', [0.5, '#5c4a8e'], [1, '#3a2f70']); ctx.fillRect(-80, -80, 2080, 1240); ctx.restore(); }
  const W = rrect(X(x), Y(y), w * z, h * z, 0);
  if (dawn > 0) wash(ctx, X(x + w * 0.4), Y(y + h * 0.5), 560 * z, '#ffc592', 0.42 * dawn);
  solid(ctx, rrect(X(x - 17), Y(y - 17), (w + 34) * z, (h + 34) * z, 2), { fill: mixc('#54407a', '#8c79b4', dawn), light: [0.8, 0.5], lit: mixc('#d79a7c', '#ffd9b8', dawn), litW: 9 * z, shade: mixc('#2a2152', '#4a3d84', dawn), shadeW: 11 * z });
  clipTo(ctx, W, () => { ctx.drawImage(acrossStreet(true), X(x), Y(y), w * z, h * z); if (dawn > 0) { ctx.save(); ctx.globalAlpha *= dawn; ctx.drawImage(acrossStreet(false), X(x), Y(y), w * z, h * z); ctx.restore(); } if (between) between(ctx); });
  for (const b of [rrect(X(x + w / 2 - 5), Y(y), 10 * z, h * z, 0), rrect(X(x), Y(y + 150), w * z, 9 * z, 0)]) solid(ctx, b, { fill: mixc('#4a3870', '#75639f', dawn), light: [-1, -0.4], lit: mixc('#8a6a96', '#ffdcb8', dawn), litW: 3 * z, shade: '#33296a', shadeW: 4 * z });
  solid(ctx, rrect(X(x - 30), Y(y + h + 15), (w + 60) * z, 16 * z, 2), { fill: mixc('#5b3b5e', '#9d86b8', dawn), light: [-0.4, -1], lit: mixc('#d79a7c', '#ffe6cc', dawn), litW: 6 * z, shade: '#33296a', shadeW: 8 * z });
}
/** Table, lamp, the two at dinner. C may be closer to us than the wall: they leave the picture first */
export function eveningTable(ctx, C, t, { lookL = 0, lookR = 0, handL, handR, lamp = 1 } = {}) {
  const { X, Y, z, p } = C, F = 850, T = 582, [x0, x1] = [600, 1320], R = (x, y, w, h, r = 2) => rrect(X(x), Y(y), w * z, h * z, r * z);
  if (X(330) > 1990) return;
  wash(ctx, X(960), Y(F + 30), 640 * z, '#e8a25c', 0.5 * lamp, { sy: 0.16 });
  const wood = { fill: '#8a5247', light: [0, -1], lit: '#ffd08c', litW: 14 * z, shade: '#3a2148', shadeW: 14 * z };
  K.lamp(ctx, X(960), Y(214), 1.18 * z, t, { coneW: 1060, coneH: 540, coneA: 0.92 * lamp, on: lamp, m: { fill: '#7c3f54', lit: '#f2a47c', shade: '#34193f', rim: '#ffd9b0' }, cord: '#160f34' });
  const chair = { fill: '#53376a', lit: '#e3a07e', shade: '#241a44', rim: '#ffd9b0' }; K.chair(ctx, X(468), Y(F - 184), 1.22 * z, { view: 'side', dir: 1, light: [1, -1], m: chair }); K.chair(ctx, X(1452), Y(F - 184), 1.22 * z, { view: 'side', dir: -1, light: [-1, -1], m: chair });
  K.person(ctx, X(468), Y(F), 660 * z, t, { pose: 'sit', wear: 'd3rose', hair: 'curly', skin: { fill: '#c98a68', lit: '#ffdcb0', shade: '#74425a' }, dir: 1, look: lookL, light: [0.8, -0.5], rim: '#ffe0a8', rimA: 1, ph: 2.2, hand: handL });
  K.du(ctx, X(1452), Y(F), 660 * z, t, { pose: 'sit', dir: -1, look: lookR, light: [-0.8, -0.5], rim: '#ffe9b8', rimA: 1, hand: handR });
  for (const x of [x0 + 46, x1 - 74]) solid(ctx, poly([p(x, T + 20), p(x + 28, T + 20), p(x + 23, F), p(x + 6, F)]), { ...wood, light: [x < 960 ? 1 : -1, -0.2], litW: 7 * z });
  solid(ctx, R(x0, T, x1 - x0, 22, 6), wood); line(ctx, [p(x0 + 90, T + 2), p(x1 - 90, T + 2)], '#fff0c4', 4 * z, { a: 0.9 });
  for (const x of [716, 1204]) solid(ctx, blob([p(x - 62, T - 13), p(x - 31, T - 3), p(x, T - 1), p(x + 31, T - 3), p(x + 62, T - 13), p(x, T - 8)], 0.6), { fill: '#efe0e6', light: [0, -1], lit: '#ffffff', litW: 6 * z, shade: '#a886a8', shadeW: 6 * z });
  const bowl = blob([[...p(872, T - 44), 1], p(880, T - 14), [...p(910, T - 1), 1], [...p(1010, T - 1), 1], p(1040, T - 14), [...p(1048, T - 44), 1]], 0.8); solid(ctx, bowl, { fill: '#7f6fb8', light: [0, -1], lit: '#efd6e8', litW: 12 * z, shade: '#33265e', shadeW: 18 * z }); fill(ctx, ell(X(960), Y(T - 44), 88 * z, 11 * z), '#ffd9a0');
  for (const [i, k] of [[0, -34], [1, 6], [2, 40]]) line(ctx, Array.from({ length: 12 }, (_, j) => p(960 + k + 11 * Math.sin(j * 0.62 + t * 1.5 + i * 2), T - 56 - j * 8.5)), '#fff0d8', 7 * z, { a: 0.24 * (1 - i * 0.1) });
  for (const [x, u] of [[806, 0.5], [1118, 0.38]]) { solid(ctx, R(x - 15, T - 62, 30, 61, 4), { fill: '#a98fc0', light: [x < 960 ? 1 : -1, -0.6], lit: '#fff3e2', litW: 9 * z, shade: '#4f3d7c', shadeW: 10 * z }); fill(ctx, R(x - 12, T - 61 * u, 24, 61 * u - 4, 3), rgba('#d58a62', 0.8)); }
}

// ---------- the letter with the job in the other city, held against the light ----------
const LET = { w: 600, h: 700, hold: 70 };
const holdLetter = (part) => plate(`3.41 hands ${part}`, 1500, 1240, (g) => { for (const f of [-1, 1]) K.hand(g, 'type', 750 + f * (LET.w / 2 - 84), 420, 1.12, 0, { flip: f, layer: part, tip: [36, 40], m: K.SKIN.you, sl: K.SLEEVE.coat, light: [-0.9, -0.5], rim: '#fff0c4', rimA: 1, sleeveLen: 700 }); });
/** (x, y) = middle of the sheet. city 0…1: the skyline shines through the paper and comes up. bars = [x of the upright bar, y of the level bar] of the window behind it, on the screen */
export function jobLetter(ctx, x, y, s, r, { city = 0, fold = 0, bars = null, barsA = 1, hands = true, text = 1 } = {}) {
  const { w, h } = LET, page = rrect(-w / 2, -h / 2, w, h, 3); ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s);
  if (hands) ctx.drawImage(holdLetter(1), -750, LET.hold - 420);
  fill(ctx, page, grad(ctx, -w / 2, -h / 2, w / 2, h / 2, '#fff2cf', [0.45, '#ffe0b4'], [1, '#e9b3a8']));
  clipTo(ctx, page, () => {
    speck(ctx, w / 2, h / 2, -w * 0.1, -h * 0.1, '#c98a9c', 0.75);
    // what stands behind the paper darkens it: the bars of the window …
    ctx.save(); ctx.globalCompositeOperation = 'multiply';
    if (bars && barsA > 0) { ctx.save(); ctx.globalAlpha *= barsA; ctx.rotate(-r); ctx.scale(1 / s, 1 / s); ctx.translate(-x, -y); for (const [grow, a] of [[16, 0.35], [4, 0.45]]) { ctx.fillStyle = rgba('#c79aa4', a); ctx.fillRect(bars[0] - 16 - grow, -200, 32 + 2 * grow, 1600); ctx.fillRect(-200, bars[1] - 13 - grow, 2400, 26 + 2 * grow); } ctx.restore(); }
    ctx.restore();
    // … and the other city
    if (city > 0) for (const [layer, c, top] of [[0, '#dcb7bd', 1.12], [1, '#b193be', 0.92], [2, '#8672b4', 0.6]]) { const n = 9 - layer; for (let i = 0; i < n; i++) { const bw = (w / n) * 1.04, bx = -w / 2 + (i * w) / n, tall = (130 + 250 * rn(i * 13 + layer * 31)) * top, up = E.back(clamp(city * 1.7 - 0.09 * ((i * 5 + layer * 3) % 8)), 1.1), by = h / 2 + 20 - tall * up, k = Math.floor(3.99 * rn(i * 7 + layer * 17)); if (up <= 0) continue; const roof = k === 0 ? [[bx + bw * 0.5, by - 58 * up]] : k === 1 ? [[bx + bw, by - 40 * up]] : k === 2 ? [[bx + bw * 0.3, by], [bx + bw * 0.3, by - 34 * up], [bx + bw * 0.7, by - 34 * up], [bx + bw * 0.7, by]] : []; fill(ctx, poly([[bx, h], [bx, by], ...roof, [bx + bw, by], [bx + bw, h]]), c); } }
    if (city > 0.4) for (let i = 0; i < 46; i++) { const a = -w / 2 + 14 + rn(i * 11) * (w - 40), b = h / 2 - 14 - rn(i * 17) * 170 * clamp(city * 1.4 - 0.4); fill(ctx, rrect(a, b, 9, 13, 0), rgba('#fff3cf', 0.75 * clamp(city * 3 - 1.2 - rn(i)))); }
    // the ink of the letter itself
    type(ctx, 'JOB OFFER', 0, -h / 2 + 126, { size: 100, font: 'serif', weight: 400, col: '#241f5a', align: 'center', a: text });
    for (const [i, u] of [[0, 1], [1, 0.94], [2, 0.98], [3, 0.6]]) fill(ctx, rrect(-w / 2 + 70, -h / 2 + 172 + i * 36, (w - 140) * u, 9, 4), rgba('#3a3474', 0.78 * text));
    // folded once: the crease, and the lower half turns out of the light
    if (fold > 0) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= fold; fill(ctx, rrect(-w / 2, 0, w, h, 0), grad(ctx, 0, 0, 0, h / 2, '#a48bc4', [1, '#7a66ac'])); ctx.restore(); }
    line(ctx, [[-w / 2, 0], [w / 2, 0]], '#a8748c', 2.4, { a: 0.55 }); line(ctx, [[-w / 2, 3], [w / 2, 3]], '#fffbe6', 2.4, { a: 0.9 });
  });
  line(ctx, [[-w / 2, h / 2], [-w / 2, -h / 2], [w / 2, -h / 2]], '#fffbe8', 4, { a: 0.95 });
  if (hands) ctx.drawImage(holdLetter(2), -750, LET.hold - 420);
  ctx.restore();
}

// =====================================================================================================================
// THINGS THAT STAND ON THE INK LINE (3.42). (0, 0) = middle of the foot, up is negative; a grown-up is 330 high
// =====================================================================================================================
const LEFT = [-1, -0.28], sunned = (fillC, lit = '#ffe0a8', shade = '#2e2460', litW = 14, shadeW = 26) => ({ fill: fillC, light: LEFT, lit, litW, shade, shadeW });
export const ONLINE = {
  /** The box of the ninth line is the bright window of the house. box = [middle x, middle y, size] */
  house(c, t, { box = [0, -72, 126], glow: a = 1 } = {}) {
    const wall = rrect(-176, -224, 356, 224, 0), side = poly([[-228, -206], [-176, -224], [-176, 0], [-228, -4]]), roof = poly([[-262, -200], [-110, -388], [98, -388], [212, -216], [-176, -216], [-262, -188]]);
    solid(c, rrect(66, -440, 42, 110, 0), sunned('#6a5088')); solid(c, side, sunned('#f0b48e', '#ffe6b0', '#b5708a', 12, 20)); fill(c, wall, '#8575b8'); clipTo(c, wall, () => { speck(c, 190, -80, -120, 0, '#4a3d88', 0.9); speck(c, -180, 0, -80, 0, '#ffc9a0', 0.7); for (let i = 0; i < 8; i++) line(c, [[-176, -200 + i * 27], [180, -200 + i * 27]], '#5a4c98', 2, { a: 0.5 }); });
    solid(c, roof, sunned('#4d3b78', '#ffb98c', '#2a2054', 30, 60)); fill(c, rrect(92, -128, 58, 128, 1), '#33336f'); wire(c, rrect(92, -128, 58, 128, 1), '#d9c6df', 5); fill(c, circ(138, -62, 4), '#ffd28a');
    const [x, y, s] = box; if (a > 0) { glow(c, x, y, s * 1.5, '#ff9f3e', 0.45 * a); fill(c, rrect(x - s / 2, y - s / 2, s, s, 2), grad(c, x - s / 2, y - s / 2, x + s / 2, y + s / 2, '#ffe39c', [1, '#ffb04a'])); }
  },
  /** A table, two who sit at it, and the steam of a bowl */
  table(c, t) {
    K.person(c, -118, 0, 316, t, { pose: 'sit', wear: 'd3rose', hair: 'bun', dir: 1, look: -0.1, light: LEFT, rim: '#fff0c0', rimA: 1 }); K.person(c, 124, 0, 316, t, { pose: 'sit', wear: 'd3navy', hair: 'round', dir: -1, look: 0.1 + 0.2 * Math.sin(t * 1.3), light: LEFT, rim: '#fff0c0', rimA: 1, hand: [22, -56 - 4 * Math.sin(t * 2.6)] });
    for (const x of [-158, 128]) for (const k of [0, 34]) line(c, [[x + k, -84], [x + k, 0]], '#4d3b78', 6); for (const x of [-60, 60]) solid(c, rrect(x - 6, -118, 12, 118, 1), sunned('#a5685f')); solid(c, rrect(-98, -130, 196, 14, 5), sunned('#c98468', '#ffe0a8', '#5a3763', 8, 8)); solid(c, blob([[-28, -152, 1], [-22, -136], [0, -130], [22, -136], [28, -152, 1]], 0.7), sunned('#7f86cc', '#fff0d0', '#3a3a80', 9, 14));
    for (const k of [-9, 8]) line(c, Array.from({ length: 9 }, (_, j) => [k + 6 * Math.sin(j * 0.7 + t * 1.8 + k), -160 - j * 7]), '#fff3d8', 5, { a: 0.4 });
  },
  bicycle(c, t) {
    for (const x of [-68, 70]) { wire(c, circ(x, -50, 48), '#3a3078', 8); wire(c, circ(x - 2, -51, 50), '#ffe0a8', 2.4, 0.7); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI + t * 0.1; line(c, [[x - Math.cos(a) * 45, -50 - Math.sin(a) * 45], [x + Math.cos(a) * 45, -50 + Math.sin(a) * 45]], '#6c5fae', 1.6); } }
    const f = (p, w = 9, col = '#d97a5c') => { line(c, p, col, w); line(c, p.map(([a, b]) => [a - 2, b - 2]), '#ffd9a0', 2.4, { a: 0.85 }); }; f([[-68, -50], [-26, -116], [48, -116], [-4, -50], [-68, -50]]); f([[-26, -116], [-4, -50]]); f([[70, -50], [44, -134]]); f([[44, -134], [28, -146], [58, -148]], 7, '#3a3078'); f([[-26, -116], [-30, -130]], 7, '#3a3078'); fill(c, blob([[-52, -134], [-30, -140], [-8, -134], [-28, -126]], 0.9), '#2a2060'); fill(c, circ(-4, -50, 11), '#3a3078');
    solid(c, poly([[50, -122], [104, -122], [96, -82], [58, -82]]), sunned('#a5685f', '#ffe0a8', '#5a3763', 8, 12)); for (const [x, y, r] of [[66, -130, 10], [80, -134, 12], [94, -129, 9]]) fill(c, circ(x, y, r), '#f0b8c0');
  },
  /** An old tree. Its long branch on the left carries the swing; the crown takes the sun from below */
  tree(c) {
    const bark = { fill: '#6d4a70', light: [-1, 0.2], lit: '#ffcf90', shade: '#2a1a50' }, arm = (pts, r) => solid(c, limb(pts, r, { n: 34, k: 0.9 }), { ...bark, litW: 10, shadeW: 16 });
    for (const [x, y, r] of [[-84, 2, 15], [78, 4, 14], [-34, 6, 18], [34, 6, 17]]) arm([[x * 0.2, -70], [x * 0.55, -26], [x, y]], [26, r, 6]);
    arm([[0, -330], [96, -430], [196, -476], [270, -486]], [24, 17, 12, 6]); arm([[4, -360], [26, -470], [16, -600]], [30, 20, 9]); arm([[0, 0], [6, -120], [-6, -250], [4, -380]], [46, 34, 32, 30]);
    arm([[-2, -318], [-90, -398], [-190, -430], [-330, -436]], [27, 19, 15, 8]);
    const lumps = [[-300, -560, 122], [-190, -650, 150], [-30, -716, 164], [140, -690, 156], [286, -610, 132], [330, -520, 92], [180, -560, 130], [20, -590, 150], [-140, -548, 120], [-236, -500, 78]];
    // leaves round the edge, so that it is no ball
    for (let i = 0; i < 260; i++) { const [x, y, r] = lumps[i % lumps.length], a = rn(i * 3 + 1) * TAU, d = r * (0.9 + 0.2 * rn(i * 7)), px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * 0.92, l = 11 + 12 * rn(i * 5); fill(c, blob(xf([[-1, 0, 1], [0, -0.42], [1, 0, 1], [0, 0.42]], { x: px, y: py, s: l, r: a + rn(i) * 1.4 }), 0.9), ['#6b4a7c', '#5a3f74', '#7d5682'][i % 3]); }
    lumps.forEach(([x, y, r], i) => solid(c, blob(Array.from({ length: 11 }, (_, k) => { const a = (k / 11) * TAU, q = r * (0.93 + 0.12 * rn(i * 13 + k)); return [x + q * Math.cos(a), y + q * 0.92 * Math.sin(a)]; }), 0.95), { fill: ['#5d4278', '#64477c', '#573d74'][i % 3], light: [-0.35, 1], lit: '#f3a672', litW: r * 0.62, shade: '#33235e', shadeW: r * 0.8 }));
    // and leaves on it, bright where the sun gets in from below
    for (let i = 0; i < 230; i++) { const [x, y, r] = lumps[(i * 7) % lumps.length], a = rn(i * 11 + 2) * TAU, d = r * 0.86 * Math.sqrt(rn(i * 17 + 5)), px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * 0.9, low = clamp((py - y) / r * 0.7 + 0.4), l = 8 + 9 * rn(i * 5 + 3); fill(c, blob(xf([[-1, 0, 1], [0, -0.44], [1, 0, 1], [0, 0.44]], { x: px, y: py, s: l, r: a * 1.3 }), 0.9), mixc('#4d3570', '#e0946c', low * (0.4 + 0.6 * rn(i * 23)))); }
  },
  cradle(c, t) {
    c.save(); c.rotate(0.05 * Math.sin(t * 2.2)); for (const x of [-46, 46]) line(c, [[x, -40], [x * 1.15, -6]], '#7a5080', 9); line(c, curveOpen([[-76, -14], [-40, -1], [0, 2], [40, -1], [76, -14]], 6), '#5a3763', 9);
    solid(c, blob([[-74, -98, 1], [-62, -40], [-40, -26], [40, -26], [62, -40], [74, -84, 1]], 0.6), sunned('#c98468', '#ffe6b0', '#5a3763', 12, 24)); solid(c, blob([[-80, -92, 1], [-82, -132], [-52, -156], [-18, -140], [-16, -92, 1]], 0.8), sunned('#e6cfdc', '#fff6dc', '#8a76b0', 10, 20)); solid(c, blob([[-16, -92], [20, -106], [70, -92], [66, -76], [-12, -78]], 0.8), sunned('#f1e2e4', '#fffbe8', '#a48fc0', 8, 12)); c.restore();
  },
  suitcase(c) {
    wire(c, rrect(-20, -110, 40, 24, 6), '#5a3763', 6); solid(c, rrect(-62, -92, 124, 88, 8), sunned('#a5685f', '#ffe0a8', '#4a2f5c', 14, 30)); for (const x of [-36, 26]) fill(c, rrect(x, -92, 10, 88, 0), '#6a4468'); fill(c, rrect(-8, -56, 16, 11, 2), '#ffd28a');
  },
  /** A boat; the line under it is water */
  boat(c, t) {
    c.save(); c.translate(0, 3 * Math.sin(t * 1.5)); c.rotate(0.03 * Math.sin(t * 1.1)); solid(c, poly([[-4, -46], [-4, -262], [102, -62]]), sunned('#e6cfdc', '#fff3cf', '#9a84b8', 26, 40)); solid(c, poly([[-14, -60], [-14, -234], [-84, -60]]), sunned('#d9a090', '#ffe0a8', '#8a5a80', 18, 24)); line(c, [[-9, -40], [-9, -272]], '#4d3b78', 7); solid(c, blob([[-112, -40, 1], [118, -40, 1], [86, 6, 1], [-78, 6, 1]], 0.3), sunned('#a5685f', '#ffe0a8', '#4a2f5c', 12, 22)); c.restore();
  },
};
/** The same things against the sun, painted once: dark, with a gold edge towards the light. [scale, plate w, h, foot at ox, oy, way to the sun] */
const AGAINST = { house: [1.3, 700, 640, 380, 620, [0.94, -0.34]], table: [1.28, 580, 480, 290, 466, [0.9, -0.44]], bicycle: [1.24, 400, 270, 200, 250, [-0.9, -0.44]], tree: [1.06, 1100, 980, 560, 978, [-0.62, 0.78]], cradle: [1.3, 320, 270, 160, 254, [-0.92, -0.4]], suitcase: [1.36, 250, 210, 125, 198, [-0.94, -0.34]], boat: [1.6, 480, 520, 236, 486, [-0.96, -0.28]] };
const againstRaw = (k) => { const [s, w, h, ox, oy] = AGAINST[k]; return plate(`3.42 raw ${k}`, w, h, (c) => { c.translate(ox, oy); c.scale(s, s); ONLINE[k](c, 1.1, k === 'house' ? { glow: 0 } : {}); }); };
/** what the light leaves of a thing: tinted dark, and the edge that looks to the sun */
const rimOf = (key, im, [dx, dy], d, col) => plate(key, im.width, im.height, (g) => { g.drawImage(im, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, im.width, im.height); g.globalCompositeOperation = 'destination-out'; g.drawImage(im, -dx * d, -dy * d); });
const against = (k) => { const [, w, h, , oy, dir] = AGAINST[k], raw = againstRaw(k); return plate(`3.42 against ${k}`, w, h, (c) => {
  c.drawImage(raw, 0, 0); c.globalCompositeOperation = 'source-atop'; c.fillStyle = grad(c, 0, 0, 0, oy, k === 'tree' ? 'rgba(44,24,96,.42)' : 'rgba(64,30,104,.58)', [1, 'rgba(42,22,92,.74)']); c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'source-over';
  c.save(); c.globalAlpha *= 0.4; c.drawImage(rimOf(`3.42 soft edge ${k}`, raw, dir, 11, '#ff9a5e'), 0, 0); c.restore(); c.drawImage(rimOf(`3.42 edge ${k}`, raw, dir, 4.2, '#ffe3a0'), 0, 0);
}); };
const againstShade = (k) => rimOf(`3.42 shade ${k}`, againstRaw(k), [9, 9], 1000, '#241658');
/** thing k on the line: shade true = only its outline in the colour of the shadow */
export const onLife = (ctx, k, shade = false) => { const [, , , ox, oy] = AGAINST[k]; ctx.drawImage(shade ? againstShade(k) : against(k), -ox, -oy); };
export const SWINGAT = [-262, -462];
/** Your daughter on the swing: (0, 0) = where the ropes hang from the branch */
export function swing(c, t, s = 1.24) {
  const a = 0.36 * Math.sin(t * 2.5), l = 330, S = [Math.sin(a) * l, Math.cos(a) * l]; for (const k of [-15, 15]) line(c, [[k, 0], [S[0] + k * Math.cos(a), S[1] - k * Math.sin(a)]], '#2a1a50', 4);
  c.save(); c.translate(...S); c.rotate(-a); c.scale(s, s); fill(c, rrect(-28, -4, 56, 9, 2), '#8a5a70'); K.person(c, -4, 70, 196, t, { pose: 'sit', wear: 'd3kid', hair: 'pony', kid: true, dir: -1, look: 0.25, skin: KIDSKIN, light: [0.2, -1], rimA: 0, hand: [6, -61], handF: [-3, -62], bend: -1 }); c.restore();
}
const [LA, LAX] = canvas(1000, 800), [LB, LBX] = canvas(1000, 800);
/** Living figures against the sun: draw paints them in a field that is w wide and .8 w high, laid at (x, y). They keep more of their colour than the things */
export function figuresAgainst(ctx, x, y, w, dir, draw, { tint = 'rgba(66,28,100,.46)', edge = 4 } = {}) {
  const k = 1000 / w; LAX.save(); LAX.globalAlpha = 1; LAX.globalCompositeOperation = 'source-over'; LAX.clearRect(0, 0, 1000, 800); LAX.save(); LAX.scale(k, k); LAX.translate(-x, -y); draw(LAX); LAX.restore();
  LBX.save(); LBX.globalAlpha = 1; LBX.globalCompositeOperation = 'source-over'; LBX.clearRect(0, 0, 1000, 800); LBX.drawImage(LA, 0, 0); LBX.globalCompositeOperation = 'source-in'; LBX.fillStyle = '#ffe6a6'; LBX.fillRect(0, 0, 1000, 800); LBX.globalCompositeOperation = 'destination-out'; LBX.drawImage(LA, -dir[0] * edge * k, -dir[1] * edge * k); LBX.restore();
  LAX.globalCompositeOperation = 'source-atop'; LAX.fillStyle = tint; LAX.fillRect(0, 0, 1000, 800); LAX.restore();
  ctx.drawImage(LA, x, y, w, 800 / k); ctx.drawImage(LB, x, y, w, 800 / k);
}
/** Rises out of the line and sinks back into it. h = its height */
export function fromLine(ctx, x, u, h, draw) {
  if (u <= 0) return; ctx.save(); ctx.translate(x, 0); if (u < 1) { ctx.beginPath(); ctx.rect(-900, -1200, 1800, 1200); ctx.clip(); ctx.translate(0, (1 - u) * h * 1.06); } draw(ctx); ctx.restore();
}

// ---------- you from behind, large and close (3.43, 3.47). (0, 0) = middle of the head, the head is 270 high ----------
export function youBehind(x) {
  const coat = blob([[-420, 900, 1], [-372, 470], [-280, 282], [-120, 208], [120, 208], [280, 282], [372, 470], [420, 900, 1]], 0.85); solid(x, coat, { fill: '#dc9a2c', light: [-1, -0.35], lit: '#ffdf86', litW: 46, shade: '#6e3f3a', shadeW: 250 });
  const neck = blob([[-58, 60, 1], [-50, 180, 1], [62, 180, 1], [66, 60, 1]], 0.6); fill(x, neck, '#a2614a'); clipTo(x, neck, () => speck(x, -70, 120, 20, 130, '#ffca98', 0.8));
  solid(x, blob([[104, -14], [128, -24], [138, 0], [126, 34], [102, 40]], 0.9), { fill: '#c98058', light: [-1, -0.3], lit: '#ffd9a8', litW: 6, shade: '#8a4c44', shadeW: 14 });
  const hair = blob([[-116, 6], [-104, -78], [-50, -128], [22, -136], [86, -104], [116, -36], [112, 40], [92, 92], [50, 128], [-6, 134], [-62, 116], [-100, 70]], 0.95); solid(x, hair, { fill: '#1d1a56', light: [-1, -0.45], lit: '#7f86d6', litW: 60, shade: '#0b0830', shadeW: 130 }); clipTo(x, hair, () => { for (let i = 0; i < 9; i++) line(x, curveOpen([[-86 + i * 22, -96 - 16 * Math.sin(i / 2.6)], [-98 + i * 25, 0], [-66 + i * 17, 118]], 8), '#3a3a8c', 2.4, { a: 0.34 }); });
  line(x, curveOpen([[-117, 10], [-105, -78], [-50, -129], [10, -137]], 10), '#ffd9a0', 6, { a: 0.95 });
  const hood = blob([[-196, 196], [-150, 128], [-70, 106], [0, 118], [74, 106], [156, 130], [200, 198], [150, 262], [0, 306], [-150, 262]], 0.95); solid(x, hood, { fill: '#eda92f', light: [-1, -0.5], lit: '#ffe795', litW: 52, shade: '#8a4f38', shadeW: 120 });
  line(x, curveOpen([[-168, 190], [-90, 150], [0, 160], [96, 150], [172, 192]], 10), '#9a5c34', 5, { a: 0.75 }); line(x, curveOpen([[-120, 236], [0, 262], [120, 238]], 10), '#9a5c34', 4, { a: 0.5 }); line(x, curveOpen([[-197, 192], [-151, 126], [-70, 104]], 8), '#fff0bc', 5, { a: 0.9 });
}
/** One line of an answer made of light: a small sign, a long bar, a short one. sign: 'clock' | 'key' | 'girl' | 'door' | 'scales' */
const SIGNS = {
  clock(c) { wire(c, circ(0, 0, 25), '#eafcff', 6); line(c, [[0, 0], [-17, -4.6]], '#eafcff', 4); line(c, [[0, 0], [-10.6, 4.4]], '#eafcff', 5); for (const a of [0, 1.5708, 3.1416]) line(c, [[18 * Math.sin(a), -18 * Math.cos(a)], [20 * Math.sin(a), -20 * Math.cos(a)]], '#eafcff', 3); }, // 8:47,
  key(c) { wire(c, circ(-13, -9, 12), '#eafcff', 7); line(c, [[-4, 0], [24, 22]], '#eafcff', 7); line(c, [[14, 14], [20, 6]], '#eafcff', 6); },
  girl(c) { fill(c, circ(-3, -14, 13), '#eafcff'); fill(c, blob([[8, -22], [24, -16], [25, 6], [16, -2]], 0.9), '#eafcff'); fill(c, blob([[-24, 28, 1], [-20, 8], [-3, 1], [14, 8], [18, 28, 1]], 0.8), '#eafcff'); },
  door(c) { wire(c, rrect(-17, -27, 34, 54, 2), '#eafcff', 6); fill(c, circ(8, 2, 4), '#eafcff'); },
  scales(c) { line(c, [[0, -26], [0, 24]], '#eafcff', 5); line(c, [[-14, 25], [14, 25]], '#eafcff', 6); line(c, [[-24, -16], [24, -20]], '#eafcff', 5); for (const [x, y] of [[-24, -16], [24, -20]]) { line(c, [[x - 10, y + 22], [x, y], [x + 10, y + 22]], '#eafcff', 3); fill(c, poly([[x - 13, y + 21], [x + 13, y + 21], [x + 6, y + 30], [x - 6, y + 30]]), '#eafcff'); } },
};
export function lightLine2(ctx, x, y, w1, w2, u, sign, a = 1) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= a; const v = E.outQ(clamp(u * 1.15)), pop = E.back(clamp(u * 3)); wash(ctx, x + 60 + w1 * v * 0.5, y + 12, w1 * 0.62 * v + 60, '#39b8e6', 0.34, { sy: 0.16 }); if (sign) { ctx.save(); ctx.translate(x, y + 8); ctx.scale(pop, pop); SIGNS[sign](ctx); ctx.restore(); }
  fill(ctx, rrect(x + 62, y - 18, w1 * v, 24, 11), '#effcff'); fill(ctx, rrect(x + 62, y + 18, w2 * clamp(u * 1.6 - 0.6), 13, 6), '#a5e6fa'); ctx.restore();
}
/** One of the small signs alone, s = size (1 = as in front of a line) */
export function lightSign(ctx, sign, x, y, s, a = 1) {
  if (s <= 0.01 || a <= 0) return; ctx.save(); ctx.globalAlpha *= a; wash(ctx, x, y, 66 * s, '#39b8e6', 0.5); ctx.translate(x, y); ctx.scale(s, s); SIGNS[sign](ctx); ctx.restore();
}
