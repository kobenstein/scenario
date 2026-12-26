// Film 118 · station 6 · WHAT REMAINS · 6.01 to 6.52 (13:52.7 to 16:57.8), the finale
// Nobody knows when the page will be full. And while you filled it, what matters most stood behind it.
import * as K from '../lib/f118_kit.mjs';
import * as L from '../lib/f118_s6.mjs';
import * as S3 from '../lib/f118_s3.mjs';
import * as S4 from '../lib/f118_s4.mjs';
import { R, timed } from '../lib/f118_rows.mjs';

const { P, E, seg, lerp, clamp, sway, breath, fill, clipTo, line, wire, poly, circ, grad, gradR, rgba, mixc, type } = K;
const { ease, flash, TAU } = S4;

let LOOK = null;
const looker = (T) => (row) => {
  const find = (kind, phrase, nth) => { try { return T[kind](phrase, nth ?? 0, R[row] - 0.06); } catch { console.warn(`[s6] phrase not found: ${row} "${phrase}"`); return R[row] + 0.5; } };
  return { T, r: (id) => R[id], w: (p, n) => find('G', p, n), we: (p, n) => find('GE', p, n) };
};
const memo = (make) => { let kept = null; return () => (kept ??= make()); };
const times = (row, make) => memo(() => make(LOOK(row), LOOK));
const SHOTS = [], shot = (one) => SHOTS.push(one.creep ? creeping(one) : one);
// ---------- a slow camera for the quiet pictures: near things grow faster than far ones ----------
/** Seconds the camera has been on its way since `from`, with a soft start */
const since = (t, from, soft = 0.8) => { const T = Math.max(0, t - from); return T < soft ? (T * T) / (2 * soft) : T - soft / 2; };
/** The picture from closer: z times larger round the point (x, y) */
const closer = (ctx, [x, y], z, draw) => { if (z === 1) return draw(ctx); ctx.save(); ctx.translate(x, y); ctx.scale(z, z); ctx.translate(-x, -y); draw(ctx); ctx.restore(); };
var CREEP = null, RAWSHOT = null; // where the slow camera stands in the picture that is being painted
/** A layer in front (k > 1) or far behind (k < 1) */
const depth = (ctx, k, draw) => (CREEP ? closer(ctx, CREEP.at, CREEP.z ** (k - 1), draw) : draw(ctx));
/**
 * one.creep() → [{ at: [x, y], from, rate, stop, until, back }]: from `from` on the camera comes closer to `at`, `rate` per second, and rests from `stop` on. If `at` lies outside of the picture it also moves sideways, and that is what one feels as depth.
 * From `until` on it goes back within `back` seconds, if the shot has a move of its own there.
 * In the transition behind the shot it goes back to where it started, so everything that is painted on top there fits. out.own: the transition deals with it itself and gets { at, z }.
 */
function creeping(one) {
  const raw = one.draw, go = one.out.fn, ways = memo(one.creep);
  const now = (t) => { for (const { at, from, rate, soft = 0.8, stop = Infinity, until = Infinity, back = 1 } of ways()) { const T = Math.min(t, until), z = Math.exp(rate * (since(T, from, soft) - since(T, stop, soft)) * (t > until ? 1 - E.sio(seg(t, until, until + back)) : 1)); if (z > 1.00001) return { at, z }; } return null; };
  const under = (ctx, C, draw) => { const old = CREEP; CREEP = C; if (C) closer(ctx, C.at, C.z, draw); else draw(ctx); CREEP = old; };
  const draw = (ctx, t, s) => (RAWSHOT === one ? raw(ctx, t, s) : under(ctx, now(t), (c) => raw(c, t, s)));
  const out = !go ? one.out : one.out.own ? { ...one.out, fn: (ctx, u, before, after, t, s) => go(ctx, u, before, after, t, s, now(t)) } : { ...one.out, fn(ctx, u, before, after, t, s) { const C = u > 0 && u < 1 ? now(t) : null; if (!C) return go(ctx, u, before, after, t, s); under(ctx, { at: C.at, z: C.z ** (1 - E.sio(u)) }, (c) => go(c, u, (d) => { RAWSHOT = one; before(d); RAWSHOT = null; }, (d) => { const old = CREEP; CREEP = null; after(d); CREEP = old; }, t, s)); } };
  return { ...one, draw, out };
}
const DOWN47 = 1.75; // seconds from the falling sheet to the first picture of the film
let HERNOW = null; // your daughter as the last picture of the hallway has drawn her
const ROWS6 = Object.keys(R).filter((id) => id.startsWith('6.'));
/** A row that is not built yet: its number on a quiet night */
const later = (id) => shot({ id, draw(ctx, t) { K.night(ctx, t, {}); type(ctx, id, 960, 560, { size: 120, align: 'center' }); }, out: { k: 'cut' } });

const BUILT = { '6.45': scene645, '6.46': scene646, '6.42': scene642, '6.43': null, '6.44': null, '6.26': scene626, '6.27': null, '6.28': null, '6.05': scene605, '6.06': null, '6.03': scene603, '6.04': null, '6.17': scene617, '6.18': null, '6.19': null, '6.15': scene615, '6.16': null, '6.13': scene613, '6.14': null, '6.01': scene601, '6.02': null, '6.07': scene607, '6.08': null, '6.09': null, '6.11': scene611, '6.12': null, '6.20': scene620, '6.21': null, '6.22': null, '6.23': null, '6.24': null, '6.25': null, '6.29': scene629, '6.30': scene630, '6.31': null, '6.32': null, '6.33': null, '6.34': null, '6.35': scene635, '6.36': null, '6.37': null, '6.38': scene638, '6.39': scene639, '6.40': null, '6.41': scene641, '6.47': scene647, '6.48': null, '6.49': null, '6.50': scene650, '6.51': null, '6.52': null, '6.10': null };
for (const id of ROWS6) { if (!(id in BUILT)) later(id); else BUILT[id]?.(); }

// =====================================================================================================================
// A · 6.01 and 6.02 · hard cut out of the break: the disc from the hood stands at the same place over a lake of cyan light. Ten cards fall on it, it does not mind. On its shore the sun rises, but only for you
// =====================================================================================================================
function scene601() {
  const H = times('6.01', (S, at) => { const b = at('6.02'); return { r: S.r('6.01'), a: S.T.MR(5), ten: S.w('ten'), cases: S.w('cases'), r2: S.r('6.02'), wiser: b.w('wiser'), morning: b.w('morning'), machine: b.w('machine'), wont: b.w("won't"), next: S.r('6.03') }; });
  shot({ id: '6.01', rows: ['6.01', '6.02'], creep: () => { const q = H(); return [{ at: [960, 520], from: q.a + 0.5, rate: 0.03, until: q.r2 - 0.32, back: 1.3 }, { at: [-260, 372], from: q.morning + 0.15, rate: 0.026, soft: 0.5 }]; }, pre: (R0, T) => R0['6.01'] - T.MR(5), draw(ctx, t) {
    const q = H(), back = E.sio(seg(t, q.r2 - 0.32, q.morning + 0.55)), day = E.sio(seg(t, q.wiser + 0.1, q.wont + 0.35)), land = (i) => q.ten - 0.52 + 0.118 * i;
    L.glassLake(ctx, t, back, 1 - E.sio(seg(t, q.a, q.a + 0.9))); L.tenCards(ctx, t, land, back);
    L.yourShore(ctx, t, { back, day, up: seg(t, q.morning - 0.25, q.morning + 0.85), arms: seg(t, q.machine - 0.2, q.wont + 0.35) });
    depth(ctx, 2.4, (c) => L.lakeGrass(c, t, back, day));
  }, out: { k: 'fn', lead: 0.42, dur: 1.3, fn(ctx, u, before, after) { // the morning draws together into its sun, and the sun is a lamp in a dark workshop
    if (u <= 0) return before(ctx); if (u >= 1) return after(ctx); const [x, y, r] = L.SUN602, w = E.sio(seg(u, 0.02, 0.94)), Q = 2150 * (1 - w) ** 1.35 + r * 0.7, soft = Math.min(0.5, 46 / Q + 0.1); after(ctx); const rest = 1 - seg(u, 0.8, 0.96);
    if (rest > 0) L.onSheet(ctx, (c) => before(c), (c) => { c.translate(-960, -540); c.scale(2, 2); c.globalCompositeOperation = 'destination-in'; c.globalAlpha = rest; c.fillStyle = gradR(c, (x + 960) / 2, (y + 540) / 2, Q / 2, [0, '#000'], [1 - soft, '#000'], [1, 'rgba(0,0,0,0)']); c.fillRect(0, 0, 1920, 1080); }, 4);
    const g = Math.sin(Math.PI * clamp(u)); wire(ctx, circ(x, y, Math.max(4, Q * 0.95)), '#ffcf8a', 60, 0.14 * g * seg(u, 0.1, 0.4)); S4.wash(ctx, x, y, 380, '#ffd08a', 0.5 * g, { op: 'screen' }); ctx.save(); ctx.globalAlpha *= E.sio(seg(u, 0.08, 0.5)) * (1 - seg(u, 0.84, 0.99)); L.lamp03(ctx, 0, L.LAMP03, { cord: E.sio(seg(u, 0.5, 0.84)), on: 1 }); ctx.restore();
  } } });
}

// =====================================================================================================================
// D · 6.07 to 6.10 · the page, half full. Up into the clouds, then close along the lower lines: a checkmark finds no box to sit in. At the foot of the page a table for one, and a man who shakes his head
// =====================================================================================================================
function scene607() {
  const H = times('6.07', (S, at) => { const b = at('6.08'), c = at('6.09'); return { r: S.r('6.07'), whole: S.w('whole'), full: S.w('full'), r8: S.r('6.08'), isnt: b.w("isn't"), test: b.w('test'), yet: b.w('yet'), r9: S.r('6.09'), man: c.w('man'), book: c.w('book'), rest: c.w('restaurant'), doubts: c.w('doubts'), ever: c.w('ever'), whole9: c.w('whole'), end: S.T.clip('C3').start }; });
  const NEAR8 = { x: -3.75, y: 1.75, z: -3.94, yaw: 0.663, F: 1300, cx: 960, cy: 600 }, MID9 = { x: 0.28, y: 0.95, z: -3.35, yaw: 0.244, F: 1300, cx: 960, cy: 420 }, WIDE9 = { x: 0.5, y: 1.32, z: -7.65, yaw: 0, F: 1300, cx: 960, cy: 718 };
  const mixV = (a, b, e) => { const o = {}; for (const k of ['x', 'y', 'yaw', 'F', 'cx', 'cy']) o[k] = lerp(a[k], b[k], e); o.z = -Math.exp(lerp(Math.log(-a.z), Math.log(-b.z), e)); return o; };
  const cam07 = (t) => { const q = H(), u = ease(t, q.r + 0.1, 1.85, E.sio); return [lerp(960, 966, u), lerp(604, 380, u), lerp(1.05, 1.13, u) + 0.006 * (t - q.r)]; };
  const FRONT8 = { x: 0.05, y: 2.45, z: -4.72, yaw: 0, F: 1300, cx: 960, cy: 540 }; // first straight on until the paper fills the picture, then round to its side
  const WAY9 = 1.95, go8 = () => H().r8 - 0.46, go9 = () => H().r9 - 0.45, back9 = () => H().ever + 0.55;
  const view = (t) => { const q = H(); let v = mixV(L.wallCam(cam07(t)), FRONT8, ease(t, go8(), 1.02, E.sio)); v = mixV(v, { ...NEAR8, x: NEAR8.x + 0.1 * (t - q.isnt) }, ease(t, go8() + 0.6, 0.94, E.sio)); if (t >= back9() + WAY9) return { ...S4.view(WIDE9), still: 'wide' }; if (t >= go9() + 1.4 && t <= back9()) return { ...S4.view(MID9), still: 'mid' }; v = mixV(v, MID9, ease(t, go9(), 1.4, E.sio)); v = mixV(v, WIDE9, ease(t, back9(), WAY9, E.sio)); return S4.view(v); };
  const picture = (ctx, t) => {
    const q = H(), V = view(t), up = ease(t, q.r + 0.1, 1.85, E.sio), swap = E.sio(seg(t, go8() + 0.1, go8() + 0.52)), dusk = E.sio(seg(t, go8() + 0.22, q.r8 + 0.7)) * (1 - ease(t, go9() + 0.2, 1.1, E.sio)); // the paper's own light sinks as we come down to it
    const glare = 0.45 * E.sio(seg(t, go8() + 0.12, go8() + 0.42)) * (1 - E.sio(seg(t, go8() + 0.72, go8() + 1.3)));
    if (V.yaw < 1e-6 && t < go8() + 0.72) {
      const c = [V.x * L.MPX + 948.7, 918 - V.y * L.MPX, 1300 / (-V.z * L.MPX)];
      L.halfPage(ctx, t, { cam: c, glint: ease(t, q.whole - 0.1, 1.5, E.sio), pool: 1 - 0.5 * up, over: swap > 0 ? (k) => { k.save(); k.globalAlpha *= swap; L.onSheet(k, (o) => L.footOfPage(o, t, V, { dusk }), null, 4); k.restore(); } : null });
      L.pageGlare(ctx, V, glare); if (up > 0) L.nearClouds(ctx, t, lerp(-560, 40, up) - 1100 * E.inQ(seg(t, go8(), go8() + 0.58)));
    } else {
      L.footOfPage(ctx, t, V, { dusk }); L.pageGlare(ctx, V, glare);
      const land = q.isnt + 0.1, slip = q.test + 0.02, G = [-2.03, 1.8, -0.05];
      if (t > land - 0.75 && t < slip + 0.9) { // the straggler: in over the lens, no box, down it goes
        const u = E.outC(seg(t, land - 0.72, land)), w = 1 - u, d = Math.max(0, t - slip), drop = d < 0.16 ? 0.5 * d * d * 4 : 0.05 + 0.64 * (d - 0.16) + 5.6 * (d - 0.16) ** 2, p = V.p(G[0] - 2.1 * w - 0.35 * Math.sin(3 * w), G[1] + 2.0 * w * w + 0.25 * Math.sin(5 * w) - drop, G[2] - 2.6 * w), size = 0.52 * p[2], knock = flash(t, land, { up: 0.05, down: 0.16 });
        if (d > 0) { const a = V.p(G[0] - 0.03, G[1] - 0.13, 0), b = V.p(G[0] + 0.02, Math.max(0.1, G[1] - 0.13 - Math.min(drop, 0.5)), 0); line(ctx, [a, b], '#b87a2e', 0.018 * a[2], { a: 0.5 * (1 - seg(d, 0.35, 0.8)) }); }
        if (p[3] > 0.25) L.strayTick(ctx, p[0], p[1], size, -0.5 * w + 0.22 * knock + 1.5 * E.inQ(seg(d, 0.05, 0.7)), u < 0.98 ? Math.sin(t * 27) * (1 - 0.7 * u) : 0);
      }
      const m = V.p(L.TABLE.X + 0.62, 0, L.TABLE.Z), T = V.p(L.TABLE.X, 0, L.TABLE.Z);
      if (t > back9()) { const p = V.p(G[0] + 0.1, 0.26, -0.16); L.strayTick(ctx, p[0], p[1], 0.5 * p[2], 0.42); }
      if (m[3] > 0.4 && m[0] < 2300) {
        const s0 = q.doubts - 0.04, v = Math.sin(((t - s0) * TAU) / 1.12) * E.sio(seg(t, s0, s0 + 0.35)) * (1 - E.sio(seg(t, s0 + 1.95, s0 + 2.5)));
        L.manAtTable(ctx, m[0], m[1], 1.78 * m[2], t, { look: lerp(0.02, 0.62, ease(t, q.rest + 0.3, 0.75, E.sio)), shake: 0.95 * v });
        L.smallTable(ctx, T[0], T[1], T[2], t, { eye: Math.max(0.02, (V.y - 0.76) / T[3]), sign: seg(t, q.rest - 0.16, q.rest + 0.34) });
      }
      const card = q.man + 0.62; depth(ctx, 0, (c) => K.nameCard(c, t, card, { name: 'Koray Kavukcuoglu', role: 'SENIOR VICE PRESIDENT, GOOGLE DEEPMIND', out: back9() - 0.15 }, 96, 712));
    }
  };
  shot({ id: '6.07', rows: ['6.07', '6.08', '6.09'], creep: () => [{ at: [2350, 560], from: go9() + 1.15, rate: 0.024, soft: 0.5, until: back9(), back: 1.4 }], fast: () => { const q = H(); return [[go8(), go8() + 1.3], [go9(), go9() + 1.4], [back9(), back9() + WAY9], [q.test, q.test + 0.7]]; }, draw: picture, out: { k: 'fn', lead: 0.42, dur: 1.02, fn(ctx, u, before, after, t) { // the empty box is a window: a light goes on in it and we go through it into the clip (its first three frames belong to another camera, they stay hidden)
    if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
    const [x0, y0, x1, y1] = L.boxOnWall(S4.view(WIDE9), 2), w = x1 - x0, h = y1 - y0, bx = (x0 + x1) / 2, by = (y0 + y1) / 2, e = E.ioC(u), z = (1080 / h) ** e, g = E.sio(clamp(e * 1.15)), cx = lerp(bx, 960, g), cy = lerp(by, 540, g), H2 = h * z, W2 = lerp(w * z, 1920, e ** 3), open = E.outC(clamp(u * 4)), live = clamp((t - H().end - 0.1) / 0.1);
    ctx.save(); ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-bx, -by); before(ctx); ctx.restore();
    ctx.save(); ctx.globalAlpha *= open; ctx.beginPath(); ctx.rect(cx - W2 / 2, cy - H2 / 2, W2, H2); ctx.clip(); if (live < 1) { ctx.fillStyle = K.gradR(ctx, cx, cy, Math.max(W2, H2) * 0.75, [0, '#fffdf0'], [0.55, '#fff0bd'], [1, '#ffd27e']); ctx.fillRect(cx - W2 / 2, cy - H2 / 2, W2, H2); }
    if (live > 0) { ctx.globalAlpha *= live; const k = Math.max(W2 / 1920, H2 / 1080), half = W2 / (2 * k); ctx.translate(cx, cy); ctx.scale(k, k); ctx.translate(-clamp(1200, half, 1920 - half), -540); after(ctx); } ctx.restore();
    const lw = 7 * (1300 / (7.65 * L.MPX)) * z * (1 - E.sio(seg(u, 0.72, 1))); if (lw > 0.5) K.wire(ctx, K.rrect(cx - W2 / 2, cy - H2 / 2, W2, H2, 2), '#1a2150', lw, E.sio(clamp(u * 6)));
  } } });
}

// =====================================================================================================================
// E · 6.11 and 6.12 · hopscotch in the last flat sun: his chalk hops along A FEW SHORT YEARS towards a golden half circle that seems quite near. Then it rains, the chalk runs away, and in the wet ground stands one sentence
// =====================================================================================================================
function scene611() {
  const H = times('6.11', (S, at) => { const b = at('6.12'); return { a: S.T.clip('C3').end, r: S.r('6.11'), men: S.w('men'), only: S.w('only'), few: S.w('few'), short: S.w('short'), years: S.w('years'), away: S.w('away'), r12: S.r('6.12'), essay: b.w('essay'), he: b.w('he'), admits: b.w('admits'), nobody: b.w('nobody'), inn: b.w('in the world'), world: b.w('world'), knows: b.w('knows'), forr: b.w('for sure'), sure: b.w('sure'), end: S.r('6.13') }; });
  const DOWN = -410, UP = L.HOPUP, FROM = [-1.253, 3.18, 1.2];
  const lands = () => { const q = H(); return [q.few - 0.13, q.few + 0.13, q.short + 0.02, q.years + 0.02, q.away + 0.28]; };
  /** Where the chalk is at t: out of his hand, then hop by hop, at last it slides into the half circle and stays */
  const stone = (t) => { const L5 = lands(), t0 = H().only - 0.12; if (t < t0) return null; const at = [FROM, ...[0, 1, 2, 3, 4].map((i) => [...L.boxMid(i), 0])], T = [t0, ...L5], up = [0.42, 0.27, 0.26, 0.24, 0]; for (let i = 0; i < 5; i++) if (t < T[i + 1]) { const u = seg(t, T[i], T[i + 1]), v = i === 4 ? E.outQ(u) : u, [x0, z0, y0] = at[i], [x1, z1] = at[i + 1]; return { X: lerp(x0, x1, v), Z: lerp(z0, z1, v), Y: lerp(y0 ?? 0, 0, i ? 0 : u) + 4 * up[i] * u * (1 - u), spin: i === 4 ? lerp(0.4, -0.16, v) : u * (i ? 2.4 : 5) }; } return { X: at[5][0], Z: at[5][1], Y: 0, spin: -0.16 }; };
  const say = (ctx, t, dy = 0, a = 1) => { const q = H(), w = [q.nobody, q.inn, q.inn + 0.1, q.world, q.knows, q.forr, q.sure]; L.sentenceInWater(ctx, t, { a, show: (i) => E.sio(seg(t, w[i] - 0.1, w[i] + 0.16)), rough: (i) => 22 * (1 - E.outC(seg(t, w[i] - 0.1, w[i] + 0.36))) + 0.6, /* the water lies still soon after each word: the whole sentence has to stand */ ys: [392, 566, 768].map((y) => y + dy) }); };
  shot({ id: '6.11', rows: ['6.11', '6.12'], creep: () => { const q = H(); return [{ at: [1010, 206], from: q.a + 0.75, rate: 0.014, stop: q.only - 0.3, until: q.he - 0.12, back: 1.35 }]; }, pre: (R0, T) => R0['6.11'] - T.clip('C3').end, screen: [984, 679, 318], fast: () => { const q = H(); return [[q.only - 0.5, q.away + 0.4], [q.he - 0.2, q.nobody + 0.35]]; }, draw(ctx, t) {
    const q = H(), l5 = lands(), dy = lerp(UP, DOWN, ease(t, q.he - 0.12, 1.35, E.sio)), V = L.plainCam({ ...L.HOP, hz: L.HOP.hz + dy }), wet = E.sio(seg(t, q.he + 0.05, q.nobody + 0.1)), rain = seg(t, q.admits - 0.25, q.nobody - 0.05) * lerp(1, 0.34, E.sio(seg(t, q.world, q.sure + 0.2))), lean = 1 + 0.04 * ease(t, q.only - 0.2, 2.6, E.sio) * (1 - seg(UP - dy, 0, 226));
    ctx.save(); ctx.translate(1040, 440); ctx.scale(lean, lean); ctx.translate(-1040, -440);
    L.schoolyard(ctx, t, { dy, wet });
    L.hopscotch(ctx, t, V, { words: (i) => seg(t, l5[i] - 0.03, l5[i] + 0.42), gone: (i) => seg(t, q.admits - 0.3 + i * 0.12, q.admits + 0.3 + i * 0.12), glow: flash(t, q.a + 0.55, { up: 0.3, down: 0.6 }) + 0.9 * flash(t, q.away + 0.3, { up: 0.3, down: 1.1 }) });
    const [px, py, k] = L.HOP.g(-1.893, 3.21), mirror = E.sio(seg(t, q.admits, q.nobody + 0.3)); L.inTheWater(ctx, t, px, py + dy, 1.8 * k, 0.8 * mirror, 3 + 9 * (1 - seg(t, q.nobody, q.sure)));
    const drops = [[q.r12 + 0.2, 0.33, 2.2], [q.essay + 0.12, 0.8, 3.06], [q.he + 0.02, 0.24, 1.7]]; for (const [t0, X, Z] of drops) if (t > t0 - 0.25 && wet < 1) L.oneDrop(ctx, V, t, t0, X, Z, 1 - wet);
    L.rainRings(ctx, t, { ...V, H: 0.9 }, 0.95 * rain, { calm: [600, 230, 1760, 850, 0.96 * E.sio(seg(t, q.nobody + 0.2, q.sure))] });
    const s = stone(t), melt = 1 - E.sio(seg(t, q.he + 0.2, q.admits + 0.3)); if (s && melt > 0.01) { ctx.save(); ctx.globalAlpha *= melt; L.hopChalk(ctx, V, s.X, s.Z, s.Y, 0.17 * (0.5 + 0.5 * melt), { spin: s.spin }); ctx.restore(); }
    if (t > q.nobody - 0.2) say(ctx, t, dy - DOWN);
    if (py + dy > -20) { const back = E.sio(seg(t, q.only - 0.62, q.only - 0.3)) * (1 - E.inQ(seg(t, q.only - 0.3, q.only - 0.12))), reach = E.outC(seg(t, q.only - 0.26, q.only + 0.02)) * (1 - ease(t, q.away + 0.35, 0.9, E.sio)); L.himWithChalk(ctx, px, py + dy, 1.8 * k, t, { back, reach, idle: seg(t, q.only + 0.03, q.only + 0.1), look: 0.14 * reach + 0.5 * ease(t, q.r12 + 0.3, 0.5, E.sio) * (1 - ease(t, q.he, 0.6, E.sio)), shadow: 1 - wet, toss: t >= q.only - 0.12 ? -2 : t > q.men + 1.75 ? seg(t, q.men + 1.75, q.men + 2.3) : seg(t, q.men + 0.8, q.men + 1.35) }); }
    depth(ctx, 2.2, (c) => L.yardFront(c, t, ((dy - UP) * DOWN) / (DOWN - UP))); L.rainFall(ctx, t, rain); ctx.restore();
    depth(ctx, 0, (c) => K.nameCard(c, t, q.men + 0.2, { name: 'Demis Hassabis', role: 'CO-FOUNDER AND CHAIR, GOOGLE DEEPMIND', out: q.only - 0.2 }, 62, 726));
  }, out: { k: 'fn', lead: 0.0, dur: 1.2, fn(ctx, u, before, after, t) { // light comes from the upper left: where it falls, the wet ground is a bright wall. The letters of his sentence rise and are the little flags of the garland
    if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
    const p = lerp(-0.02, 1.4, E.sio(seg(u, 0.03, 0.94))), W = 2374, lit = (x, y) => E.sio(clamp((p - (x + 0.42 * y) / W) / 0.36)), n = [1 / 1.0846, 0.42 / 1.0846], D = W / 1.0846, at = (s) => [n[0] * D * s, n[1] * D * s], [ax, ay] = at(p), [bx, by] = at(p - 0.36);
    L.NOSURE.on = true; before(ctx); L.NOSURE.on = false; const old = 1 - E.sio(seg(u, 0.05, 0.2)); if (old > 0) say(ctx, t, 0, old); const pan = panAt(t);
    L.lettersToFlags(ctx, t, u, lit, pan);
    L.NOFLAGS.on = true; L.NOFLAGS.draw = (c) => L.lettersToFlags(c, t, u, lit, pan); L.onSheet(ctx, (c) => after(c), (c) => { c.translate(-960, -540); c.scale(2, 2); c.globalCompositeOperation = 'destination-in'; const q = (v) => (v + 480 * 2) / 2, qy = (v) => (v + 270 * 2) / 2; c.fillStyle = grad(c, q(ax), qy(ay), q(bx), qy(by), 'rgba(0,0,0,0)', [0.25, 'rgba(0,0,0,.16)'], [0.5, 'rgba(0,0,0,.5)'], [0.75, 'rgba(0,0,0,.84)'], '#000'); c.fillRect(0, 0, 1920, 1080); }, 4); L.NOFLAGS.on = false; L.NOFLAGS.draw = null;
    const [mx, my] = at(p - 0.12), [wx, wy] = [n[0] * 420, n[1] * 420]; ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= 0.42 * Math.sin(Math.PI * clamp(u * 1.06)); ctx.fillStyle = grad(ctx, mx - wx, my - wy, mx + wx, my + wy, 'rgba(255,150,80,0)', [0.5, 'rgba(255,150,80,1)'], 'rgba(255,150,80,0)'); ctx.fillRect(-80, -80, 2080, 1240); ctx.restore();
  } } });
}

// =====================================================================================================================
// I · 6.20 to 6.25 · up the full page, over its upper edge, and behind it rises a disc beside which the page is a till receipt. In its shadow stand people: is it right by them, too?
// =====================================================================================================================
var VIEW620, LIFT620 = 0; // the camera of the page, for the way in from the envelope · how far the bright spot has left the ground (it takes its word with it)
function scene620() {
  const H = times('6.20', (S, at) => { const b = at('6.21'), c = at('6.23'), d = at('6.24'); return { r: S.r('6.20'), page: S.w('page'), end: S.w('end'), machine: b.w('machine'), past: b.w('past'), too: b.w('too'), sup: S.r('6.22'), r23: S.r('6.23'), right: c.w('right'), by: c.w('by'), every: c.w('everybody'), r24: S.r('6.24'), help: d.w('help'), check: d.w('check'), sub: S.r('6.25'), out: S.r('6.26') }; });
  const CA = { D: 0.76, H: 1.86, hz: 540, x0: 0 }, CB = { D: 0.85, H: 2.72, hz: 560, x0: 0 }, CC = { D: 9, H: 1.4, hz: 380, x0: 0 }, CD = { D: 3.76, H: 0.34, hz: 430, x0: -0.5 }, CE = { D: 3.72, H: 0.34, hz: 424, x0: -0.4 };
  const WORD = { X: 0.02, Z: -5.89, W: 4.7, deep: 1.78, vy: 230 }, LINE = { X: -0.39, Z: -2.925, W: 1.2, deep: 0.24, vy: 230 }, CLOUDS = [[-0.62, 1.32, 0, 0.95], [0.6, 1.72, 1, 1.05], [-0.5, 2.05, 2, 0.8], [0.9, 2.34, 0, 0.62], [-0.95, 2.5, 1, 0.7]];
  const view = VIEW620 = (t) => { const q = H(); let V = L.camOver(CA, CB, ease(t, q.r - 0.4, q.end + 0.45 - q.r + 0.4, E.sio)); V = L.camOver(V, CC, 0.955 * ease(t, q.end + 0.75, q.too + 0.35 - q.end - 0.75, E.sio) + 0.045 * slow(t, q.too - 0.5, q.r23 + 0.3)); V = L.camOver(V, CD, 0.87 * ease(t, q.r23 - 0.25, 2.35, E.sio) + 0.13 * slow(t, q.r23 + 0.8, q.r24 + 0.3)); return L.plainCam(L.camOver(V, CE, ease(t, q.r24 - 0.3, 1.6, E.sio))); };
  shot({ id: '6.20', rows: ['6.20', '6.21', '6.22', '6.23', '6.24', '6.25'], fast: () => { const q = H(); return [[q.r - 0.4, q.end + 0.5], [q.end + 0.75, q.too + 0.35], [q.r23 - 0.25, q.r23 + 2.1], [q.r24 - 0.35, q.sub + 0.4]]; }, draw(ctx, t) {
    const q = H(), V = view(t), fly = ease(t, q.r23 - 0.25, 2.35, E.sio), aside = ease(t, q.r24 - 0.3, 1.6, E.sio), rise = 0.06 * ease(t, q.end - 0.2, 1.1, E.sio) + 0.94 * ease(t, q.machine - 0.05, q.sup - 0.25 - q.machine, E.sio), R0 = 640;
    const D = { x: 1040 - 140 * fly - 60 * aside, y: lerp(V.hz + R0 + 14, 330, rise) + 2.5 * sway(t, 1, 0.3), r: R0 }, lit = clamp(rise * 1.12 - 0.08), near = seg(t, q.sup - 0.35, q.sup + 0.1);
    L.nightTo(ctx, t, V.hz, { starA: 1 - 0.85 * lit, glowA: 1 - lit }); L.greatDisc(ctx, t, D, V.hz, 1, { halo: (0.35 + 0.65 * rise) * E.sio(seg(rise, 0.012, 0.075)) }); L.landUnder(ctx, V, lit, D); L.castShadow(ctx, V, D, 0.95 * E.sio(seg(rise, 0.35, 1)));
    if (near > 0) L.slabWord(ctx, V, 'SUPERINTELLIGENCE', WORD, { a: near, show: (i) => E.outC(seg(t, q.sup + 0.04 + i * 0.05, q.sup + 0.32 + i * 0.05)) });
    L.nearRidge(ctx, t, 30 + 420 * (1 - ease(t, q.past, q.sup + 1.1 - q.past, E.sio)) + 900 * E.inQ(seg(t, q.r23 - 0.25, q.r23 + 1.2)), lit);
    const word = (i) => (i < 5 ? q.right + i * 0.04 : i < 8 ? q.by - 0.04 + (i - 6) * 0.05 : q.every - 0.06 + (i - 9) * 0.034), M = ease(t, q.r24 - 0.04, 0.72, E.outC), hot = ease(t, q.help + 0.08, 0.34, E.sio), go = ease(t, q.help + 0.2, q.sub - q.help - 0.36, E.sio), knob = ease(t, q.sub - 0.32, 0.34, E.sio);
    L.groundWord(ctx, V, 'RIGHT BY EVERYBODY', LINE, { disc: D, a: 1 - E.sio(seg(go, 0.25, 0.85)), show: (i) => E.outC(seg(t, word(i) - 0.05, word(i) + 0.2)) * (i > 8 ? 1 - seg(t, q.sub - 0.12 + (i - 9) * 0.03, q.sub + (i - 9) * 0.03) : 1) });
    L.fullPage(ctx, V, { back: E.outQ(clamp(rise * 1.5 - 0.12)) }); for (const [X, Y, i, s] of CLOUDS) { const Z = i === 1 ? 0.35 : -0.16, d = V.D + Z; if (d < 0.1) continue; const [x, y, k] = V.g(X + 0.012 * (t - q.r) * (i - 0.7), Z, Y); const ca = clamp((d - 0.1) / 0.25); L.cloud(ctx, i, x, y, k * 0.00058 * s, ca * E.sio(seg(lit, 0.04, 0.3)), 'flat'); L.cloud(ctx, i, x, y, k * 0.00058 * s, ca * (1 - E.sio(seg(lit, 0.3, 0.6)))); }
    const spot = { X: lerp(-1.25, -0.25, go), Z: LINE.Z + 0.122, w: lerp(0.34, 0.68, go), d: lerp(0.3, 0.33, go), r: lerp(1, 0.72, knob), vy: 230 }, sx = 960 + (spot.X - V.x0) * V.g(0, spot.Z)[2];
    if (hot > 0) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= 0.36 * hot; ctx.fillStyle = '#5f7cc4'; ctx.fillRect(-60, -60, 2040, 1200); ctx.restore(); }
    if (hot > 0 && LIFT620 < 1) L.mirrorSpot(ctx, V, { ...spot, w: spot.w * lerp(0.3, 1, hot), d: spot.d * lerp(0.4, 1, hot) }, hot * (1 - LIFT620), knob, t); L.folk(ctx, V, t, { turn: 1 - 0.5 * hot, up: 0, warm: (p) => ease(t, q.check + 0.05 + 0.62 * (p.X + 0.33), 0.5) });
    if (knob > 0 && LIFT620 < 1) L.groundWord(ctx, V, 'SUBSCRIBE', { X: spot.X, Z: LINE.Z, W: 0.585, deep: 0.24, vy: 230 }, { ink: '#1c2257', a: 1 - LIFT620, disc: D, show: (i) => E.outC(seg(t, q.sub - 0.3 + i * 0.016, q.sub - 0.14 + i * 0.016)) });
    if (M > 0) L.mirrorHand(ctx, t, lerp(60, 286, M), lerp(1420, 610, M), { a: 0.3 - 0.5 * (1 - M) + 0.05 * sway(t, 3, 0.8) - 0.1 * go, hot, to: [sx, V.g(0, spot.Z)[1]], beam: hot * (1 - 0.3 * knob) * (1 - LIFT620), flareAt: flash(t, q.help + 0.3, { up: 0.16, down: 0.7 }) });
  }, out: { k: 'fn', lead: 0.36, dur: 0.9, fn(ctx, u, before, after, t) { // the bright spot stands up and is a slit in a dark drum: the drum tips upright with it, and it grows out of the slit's own light while the plain sinks into dusk
    if (u <= 0) return before(ctx); if (u >= 1) return after(ctx); const [sx, sy, sw, sh] = slitNow(t), e = E.sio(seg(u, 0.11, 0.8)), x = lerp(1133, sx, e), y = lerp(810, sy, e) - 40 * Math.sin(Math.PI * e), long = lerp(866, sh, e), thin = lerp(144, sw, e), a = -Math.PI / 2 * e, z = long / sh, Q = 2700 * E.inQ(seg(u, 0.06, 0.92)) + 420 * E.outC(seg(u, 0.16, 0.38)), on = E.sio(seg(u, 0, 0.19)) * (1 - E.sio(seg(u, 0.66, 0.97)));
    if (Q < 2600) { LIFT620 = E.sio(seg(u, 0.16, 0.24)); before(ctx); LIFT620 = 0; ctx.save(); ctx.globalAlpha *= 0.8 * E.sio(seg(u, 0.04, 0.6)); ctx.fillStyle = '#0d0930'; ctx.fillRect(-100, -100, 2120, 1280); ctx.restore(); }
    if (Q > 2) { const go = (c) => { c.save(); c.translate(x, y); c.rotate(a + Math.PI / 2); c.scale(z, z); c.translate(-sx, -sy); after(c); c.restore(); }; if (Q >= 2600) go(ctx); else L.onSheet(ctx, go, (c) => { c.translate(-960, -540); c.scale(2, 2); c.globalCompositeOperation = 'destination-in'; c.fillStyle = gradR(c, (x + 960) / 2, (y + 540) / 2, Q / 2, [0, '#000'], [0.45, '#000'], [0.72, 'rgba(0,0,0,.62)'], [1, 'rgba(0,0,0,0)']); c.fillRect(0, 0, 1920, 1080); }, 4, Q < 900 ? [x - Q, y - Q, x + Q, y + Q] : null); }
    if (on > 0) { ctx.save(); ctx.globalAlpha *= on; S4.wash(ctx, x, y, 620, '#ffcf86', 0.55, { op: 'screen' }); ctx.translate(x, y); ctx.rotate(a); fill(ctx, K.rrect(-long / 2, -thin / 2, long, thin, thin / 2), '#fff1c8'); ctx.restore(); }
  } } });
}

// =====================================================================================================================
// K · 6.29 to 6.34 · the envelope opens. Without a sound: a checkmark puts a question out, his sponge lights it again. Then the slate is the sky and the questions are the stars in it
// =====================================================================================================================
function scene629() {
  const H = times('6.29', (S) => ({ r: S.r('6.29'), wiped: S.w('wiped'), own: S.w('own'), clean: S.w('clean'), next: S.r('6.30') }));
  const letter = (ctx, t, o = {}) => { const q = H(), b = q.clean - 0.06, T1 = t - b - 0.9, turn = E.sio(seg(t, b + 0.06, b + 0.9)) + (T1 > 0 ? 0.03 * Math.exp(-6 * T1) * Math.sin(13 * T1) : 0); L.openingLetter(ctx, t, { crack: E.outC(seg(t, q.own - 0.1, b - 0.04)), shake: seg(t, q.own, b) * (t < b ? 1 : 0), T: t - b, turn, z: 1 + 0.03 * seg(t, q.r - 0.5, b), ...o }); };
  shot({ id: '6.29', fast: () => { const q = H(); return [[q.clean - 0.1, q.clean + 0.4], [q.next - 0.3, q.next + 0.9]]; }, draw(ctx, t) { letter(ctx, t); }, out: { k: 'fn', lead: 0.42, dur: 1.42, fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx); if (u >= 1) return after(ctx); const e = E.ioC(u), z = 1.03 * ((IN630 * wide630(t)) / 1.03) ** e, m = lerp(0.8, 1, E.sio(u)), [fx, fy] = L.LETTER.fix;
    letter(ctx, t, { z, veil: 1 - E.sio(seg(u, 0, 0.34)), inside: (c) => { c.save(); c.setTransform(ctx.getTransform()); const w = c.getTransform(); c.setTransform(w); c.translate(fx, fy); c.scale(m / z, m / z); c.translate(-fx, -fy); BARE630 = true; after(c); BARE630 = false; c.restore(); } });
  } } });
}
function wide630(t) { const q = R630(); return 1 + 0.05 * seg(t, q.r, q.r31); }
const R630 = times('6.30', (S, at) => ({ r: S.r('6.30'), r31: S.r('6.31') }));
let BARE630 = false; const IN630 = 2.9; // during the flight through the opening the paper is drawn by the envelope itself
function scene630() {
  const H = times('6.30', (S, at) => { const b = at('6.31'), c = at('6.32'), d = at('6.33'), e = at('6.34'); return { r: S.r('6.30'), wrong: S.w('wrong'), marks: S.w('checkmarks'), r31: S.r('6.31'), said: b.w('said'), stopped: b.w('stopped'), worth: b.w('worth'), any: b.w('anything'), proof: b.w('proof'), r32: S.r('6.32'), goOn: c.w('go'), wonder: c.w('wondering'), r33: S.r('6.33'), page: d.w('page'), way: d.w('way'), r34: S.r('6.34'), up: e.w('up'), one: e.w('one'), mark: e.w('checkmark'), next: S.r('6.35') }; });
  const TRACES = [7, 14, 3, 11, 0, 16, 5, 9, 13, 2], ORDER = [8, 3, 13, 10, 1, 15, 6, 12, 4, 17, 9, 0, 14, 7, 2, 11, 16, 5], RANK = ORDER.reduce((m, j, i) => ((m[j] = i), m), []);
  const plan = memo(() => { const q = H(), marks = ORDER.map((_, i) => (i === 0 ? q.stopped - 0.26 : i === 1 ? q.worth - 0.36 : i === 2 ? q.worth + 0.02 : i === 3 ? q.any + 0.02 : i < 7 ? q.any + 0.02 + 0.2 * (i - 3) : 0)); const a = q.any + 0.62, b = q.proof - 0.02; for (let i = 7; i < 18; i++) marks[i] = a + ((b - a) * (i - 6)) / 11; const w0 = q.proof + 0.44, w1 = q.goOn - 0.1; return { mark: (j) => marks[RANK[j]], w0, w1, sky: w1 - 0.18 }; });
  /** Where his sponge is: one round over the whole slate, in one go */
  const run = (t) => { const p = plan(), v = seg(t, p.w0, p.w1), e = E.sio(v); return lerp(v, e, e); }, way = (t) => L.spongeAt(run(t)); // starts in full swing out of the lift, ends softly
  /** When a question burns again: as soon as the sponge has been there. The lower right ones are wiped by his sleeve, when the arm stands upright before them */
  const passed = memo(() => { const p = plan(); return L.SLATE.map((f) => { if (f.col === 2 && f.row > 1) { let t = p.w0; while (t < p.w1 && way(t)[0] < 1530) t += 0.01; return t + 0.02 * (f.row - 2); } let best = p.w1, near = 9; for (let t = p.w0; t <= p.w1; t += 0.01) { const [x, y] = way(t), d = Math.hypot((x - f.box[0]) / 185, (y - f.box[1]) / 132); if (d < 1) return t; if (d < near) { near = d; best = t; } } return best; }); });
  const fire = (t, j) => { const q = H(), p = plan(), f = L.SLATE[j], on = E.outC(seg(t, q.said + f.col * 0.24 + f.row * 0.075, q.said + 0.42 + f.col * 0.24 + f.row * 0.075)), dead = E.outC(seg(t, p.mark(j) + 0.16, p.mark(j) + 0.42)), again = E.outC(seg(t, passed()[j] + 0.03, passed()[j] + 0.42)); return Math.max(on * (1 - dead), again); };
  shot({ id: '6.30', rows: ['6.30', '6.31', '6.32', '6.33', '6.34'], creep: () => { const q = H(); return [{ at: [560, 560], from: q.r + 0.9, rate: 0.021, stop: q.r + 4.4, until: q.r32 + 0.25, back: 1.0 }, { at: [740, 720], from: q.wonder + 0.2, rate: 0.0085 }]; }, fast: () => { const q = H(), p = plan(); return [[p.w0 - 0.35, p.w1 + 0.1], [p.sky, q.wonder + 0.5], [q.r33, q.way + 0.5], [q.up - 0.2, q.one + 0.1]]; }, draw(ctx, t) {
    const q = H(), p = plan(), W = passed(), out = E.ioC(seg(t, p.sky, q.wonder + 0.42)), gone = E.sio(seg(t, p.sky + 0.12, p.sky + 0.68)), k = (1 / 8.6) ** out, order = t - q.r33 - 0.05;
    if (gone > 0) L.questionSky(ctx, t, { out, order: order > 0 ? order : -1, tick: { j: 7, u: E.sio(seg(t, q.one - 0.22, q.mark + 0.06)), glow: flash(t, q.mark + 0.12, { up: 0.2, down: 1.6 }) + 0.25 * seg(t, q.mark, q.mark + 0.5), fresh: 1 - E.sio(seg(t, q.mark + 0.3, q.mark + 1.3)) } });
    if (gone < 1) L.slateByFire(ctx, t, (j) => fire(t, j) * (1 - gone), { amb: 0.9 * (1 - E.sio(seg(t, q.marks + 0.4, q.said + 0.7))) + 0.12 * (1 - seg(t, q.said, q.said + 1)), a: 1 - gone, k: 4.7 * k ** 0.4 });
    const pageDim = 1 - E.sio(seg(order, 0, 0.8)), S = 88;
    L.SLATE.forEach((f, j) => {
      const F = fire(t, j), e = E.sio(out), x0 = 960 + (f.q[0] - 960) * k, y0 = 540 + (f.q[1] - 540) * k, [sx, sy] = L.FIRESKY[j], x = lerp(x0, sx, e), y = lerp(y0, sy, e), inside = sx > 520 && sx < 1400, T = t - p.mark(j) - 0.2;
      ctx.save(); if (inside && pageDim < 1) ctx.globalAlpha *= pageDim; L.burning(ctx, t, x, y, S * lerp(1, 0.52, out), F, j * 1.37, { dead: 1 - gone, flare: 0.8 * flash(t, W[j] + 0.1, { up: 0.12, down: 0.5 }) + 0.5 * flash(t, q.said + f.col * 0.24 + f.row * 0.075 + 0.2, { up: 0.15, down: 0.4 }), bare: E.sio(seg(t, p.sky, p.sky + 0.55)) }); ctx.restore();
      if (T > 0 && t < W[j]) L.smoke(ctx, f.q[0], f.q[1], S, T, j);
      const n = TRACES.indexOf(j), a0 = q.wrong - 0.05 + n * 0.155, tr = n < 0 ? 0 : 0.96 * seg(t, a0, a0 + 0.1) * (1 - E.sio(seg(t, q.said + f.col * 0.2, q.said + 0.9 + f.col * 0.2))); if (tr > 0) { L.chalkMark(ctx, f.box[0], f.box[1], 88, E.sio(seg(t, a0, a0 + 0.34)), tr, '#fffaf0', 0.15); const fl = flash(t, a0 + 0.36, { up: 0.1, down: 0.55 }) + 0.8 * flash(t, q.marks + 0.14 + 0.045 * n, { up: 0.12, down: 0.6 }); if (fl > 0.01) L.tickGlint(ctx, f.box[0] + 44, f.box[1] - 46, 88, fl * tr); }
      const m = E.sio(seg(t, p.mark(j), p.mark(j) + 0.3)); if (m > 0) { const wa = 1 - seg(t, W[j] - 0.08, W[j] + 0.03); if (wa > 0) L.chalkMark(ctx, f.box[0], f.box[1], 96, m, wa); }
    });
    // he himself: at the right edge while the fires go out; then one step along the slate, the sponge in his hand, and with it every question burns again
    const come = E.outC(seg(t, q.r31 + 0.1, q.r31 + 1.0)), leave = E.inQ(seg(t, p.w1 - 0.26, p.w1 + 0.42)); if (come > 0 && leave < 1) {
      const u = run(t), lift = E.sio(seg(t, p.w0 - 0.42, p.w0 + 0.1)), g = clamp(L.SLATE.reduce((m, f, j) => m + fire(t, j) * (f.col === 2 ? 1.5 : f.col === 1 ? 1 : 0.5), 0) / 18) * (0.86 + 0.14 * K.flick(t, 2)), top = Math.sin(Math.PI * seg(u, 0.04, 0.68)) ** 2, [sx, sy] = way(t);
      const X = lerp(2160, 1800, come) - 560 * E.sio(seg(u, 0.25, 0.59)) + 230 * E.sio(seg(u, 0.63, 1)), Y = 850 + 30 * (1 - come) - 64 * top + 720 * leave;
      depth(ctx, 0, (c) => { L.himWiping(c, t, X, Y, 2.15, { sponge: lift > 0 ? [lerp(X - 275, sx, lift), lerp(Y + 843, sy, lift) + 900 * leave] : null, up: top, g, lift, r: 0.07 * top }); L.chalkFall(c, t, p.w0, p.w1, way); });
    }
    if (!BARE630 && t < q.said + 1.1) L.pocketFrame(ctx, IN630 * wide630(t) * 3 ** E.in(seg(t, q.r31 - 0.1, q.said + 1.0)));
    const mead = E.outC(seg(t, q.goOn - 0.05, q.wonder + 0.55)); if (mead > 0) L.nightMeadow(ctx, t, { up: mead, point: E.sio(seg(t, q.one - 0.52, q.one - 0.08)) });
    const s0 = q.up - 0.1, s1 = q.one - 0.22; /* the star lands with the first stroke of the checkmark, in the breath before “one” */ if (t > s0) L.wishStar(ctx, t, s0, s1, q.mark + 0.16, q.next);
  }, out: { k: 'fn', own: true, lead: 0.42, dur: 1.5, fn(ctx, u, before, after, t, s, C) { // we go back through her window: the sky stays outside, its golden trace comes in and is the first line of the song
    if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
    const w = L.PANE35, g = E.sio(u), m0 = 5.76, m = m0 ** (1 - g), P0 = [1180, 373], off = [220 / (1 - 1 / m0), -167 / (1 - 1 / m0)], cx = 960 + off[0] - off[0] / m, cy = 540 + off[1] - off[1] / m, old = 1 - E.sio(seg(u, 0.6, 0.98));
    ctx.save(); ctx.translate(960, 540); ctx.scale(m, m); ctx.translate(-cx, -cy); L.NOSONG35.on = true; after(ctx); L.NOSONG35.on = false;
    if (old > 0) { ctx.save(); ctx.globalAlpha *= old; L.onSheet(ctx, (k) => clipTo(k, poly([[w[0], w[1]], [w[2], w[1]], [w[2], w[3]], [w[0], w[3]]]), () => { k.translate(P0[0], P0[1]); k.scale(1 / m0, 1 / m0); k.translate(-960, -540); L.NOTRACE.on = true; before(k); L.NOTRACE.on = false; const e = 1400 * E.sio(clamp(g * 1.5)); k.save(); k.translate(-960, -540); k.scale(2, 2); k.globalCompositeOperation = 'destination-out'; k.fillStyle = grad(k, 0, 230, 0, 231 + e / 2, '#000', [0.12, 'rgba(0,0,0,.94)'], [0.5, 'rgba(0,0,0,.42)'], 'rgba(0,0,0,0)'); k.fillRect(0, 0, 1920, 1080); k.restore(); k.globalCompositeOperation = 'source-over'; }), null, 4); ctx.restore(); }
    ctx.restore();
    const v = E.sio(seg(u, 0.04, 1)), kindle = E.sio(seg(u, 0, 0.26)), from = (p) => (C ? [C.at[0] + (p[0] - C.at[0]) * C.z, C.at[1] + (p[1] - C.at[1]) * C.z] : p), bend = (i, n, p) => { const [sx, sy] = from(L.WISH(1 - i)); return [lerp(sx, p[0], v), lerp(sy, p[1], v) - 60 * Math.sin(Math.PI * v) * Math.sin(Math.PI * i)]; };
    if (kindle < 1) line(ctx, Array.from({ length: 61 }, (_, i) => bend(i / 60, 2, [813 + 587 * (i / 60), 400])), '#ffdc98', 2.6, { a: 0.279 * (1 - kindle) });
    L.melody(ctx, t, { end: 1400, lines: 0, notes: 0, a: kindle, bend });
  } } });
}

// =====================================================================================================================
// L · 6.35 to 6.37 · the trace of the shooting star is the first line of a song. You sing her to sleep; a second voice in cyan runs beside yours. Yours goes on and covers her up to the shoulders
// =====================================================================================================================
function scene635() {
  const H = times('6.35', (S, at) => { const b = at('6.36'), c = at('6.37'); return { r: S.r('6.35'), one: S.w('one'), some: S.w('something'), love: S.w('love'), sing: S.w('singing'), child: S.w('child'), sleep: S.w('sleep'), r36: S.r('6.36'), mach: b.w('machine'), do: b.w('do'), too: b.w('too'), r37: S.r('6.37'), have: c.w('have'), stop: c.w('stop'), end: S.r('6.38') }; });
  shot({ id: '6.35', rows: ['6.35', '6.36', '6.37'], creep: () => [{ at: [1250, 660], from: H().r + 1.0, rate: 0.019 }], draw(ctx, t) {
    const q = H(), wide = E.sio(seg(t, q.r37 + 0.35, q.stop + 0.9)), push = 0.035 * E.sio(seg(t, q.r, q.end));
    ctx.save(); ctx.translate(1180, 640); ctx.scale(1 + push, 1 + push); ctx.translate(-1180, -640);
    L.nightNursery(ctx, t, { front: (d) => depth(ctx, 1.5, d), disc: E.outC(seg(t, q.r36 + 0.12, q.mach - 0.1)), hum: seg(t, q.love, q.sing + 0.3), mel: { end: lerp(1400, 1472, E.sio(seg(t, q.r37 + 0.5, q.stop + 1.0))), lines: seg(t, q.some - 0.15, q.love + 0.75), sink: seg(t, q.sing - 0.1, q.sleep + 0.75), second: E.sio(seg(t, q.mach - 0.42, q.too + 0.12)), wide } });
    ctx.restore();
  }, out: { k: 'fn', lead: 0.64, dur: 1.32, fn(ctx, u, before, after, t) { // into the golden cloth: its five lines turn and are the joints between morning boards
    if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
    const zz = 1.035, B = [1312, 752], m = 6.6 ** (0.35 * E.sio(seg(u, 0, 0.46)) + 0.65 * E.inQ(seg(u, 0, 0.46))), g = E.sio(seg(u, 0.02, 0.46)), X = lerp(B[0], 960, g), Y = lerp(B[1], 540, g), T = ([x, y]) => [X + (x - B[0]) * m, Y + (y - B[1]) * m], cam = ([x, y]) => [1180 + (x - 1180) * zz, 640 + (y - 640) * zz];
    const n = 2.3 ** (1 - E.outC(seg(u, 0.44, 1))), A = [960, 1016], N = ([x, y]) => [A[0] + (x - A[0]) * n, A[1] + (y - A[1]) * n], gold = seg(u, 0.33, 0.45) * (1 - E.sio(seg(u, 0.46, 0.64)));
    if (u < 0.46) { ctx.save(); ctx.translate(X, Y); ctx.scale(m, m); ctx.translate(-B[0], -B[1]); before(ctx); ctx.restore(); } else { ctx.save(); ctx.translate(...A); ctx.scale(n, n); ctx.translate(-A[0], -A[1]); after(ctx); ctx.restore(); }
    if (gold > 0) { ctx.save(); ctx.globalAlpha *= gold; ctx.fillStyle = grad(ctx, 0, 0, 1920, 1080, '#e39a48', [0.5, '#f0b45e'], '#ffd58c'); ctx.fillRect(-60, -60, 2040, 1200); ctx.restore(); }
    const v = E.sio(seg(u, 0.4, 0.86)), P5 = L.clothLines(t, 1472), a = seg(u, 0.1, 0.26) * (1 - E.sio(seg(u, 0.72, 0.98))); if (a > 0) for (let i = 0; i < 5; i++) { const J = (i - 2) * 0.2, p = P5[i].map((q, j, all) => { const f = j / (all.length - 1), from = T(cam(q)), z = 0.62 * (6.2 / 0.62) ** f, to = N(L.joint38(J, z)); return [lerp(from[0], to[0], v), lerp(from[1], to[1], v)]; }); line(ctx, p, mixc('#fff2c4', '#ffe2b8', v), lerp(5.4 * m, 5, v), { a }); }
  } } });
}

// =====================================================================================================================
// M · 6.38 to 6.41 · her first steps, without a grade. The last wet print is a sheet of paper, its toes are dots on a line: 1859. He looks up and there is nothing; the candle goes out, the chair is empty.
// In November the star stands in his window. For you, this morning, none comes
// =====================================================================================================================
const STEPS38 = [[0.52, 3.15, 1, -2.1], [0.34, 2.98, -1, -1.5], [0.46, 2.72, 1, -0.95], [0.2, 2.5, -1, -0.42], [0.3, 2.22, 1, 0.08], [0.02, 1.98, -1, 0.52], [0.16, 1.74, 1, 0.94], [-0.16, 1.62, -1, 1.34], [-0.02, 1.5, 1, 1.74]];
const CLOSE59 = { x: 958, y: 785, z: 4.4 };   // his sheet from so close that it is all we see
function scene638() {
  const H = times('6.38', (S) => ({ r: S.r('6.38'), grade: S.w('grade'), start: S.w('start'), next: S.r('6.39') })), steps = memo(() => STEPS38.map(([x, z, s, d]) => [x, z, s, H().r + 0.55 + d]));
  shot({ id: '6.38', rows: ['6.38'], draw(ctx, t) { const q = H(); L.firstSteps(ctx, t, steps(), { near: E.sio(seg(t, q.start - 0.1, q.next - 0.25)) }); }, out: { k: 'fn', lead: 0.4, dur: 1.45, fn(ctx, u, before, after, t) { // down into the last wet print: its toes turn to ink one after the other, the sole is the sheet, and there they are five dots on his line
    if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
    const F = L.footprint(L.LOW38, 0.16, 1.74, 1, 0.1), [px, py] = F.at, m = 15 ** E.sio(seg(u, 0, 0.6)), k = E.sio(seg(u, 0.0, 0.46)), X = lerp(px, 960, k), Y = lerp(py, 590, k), T = ([x, y]) => [X + (x - px) * m, Y + (y - py) * m];
    const e = 1 - E.sio(seg(u, 0.57, 1)), z = 1 + (CLOSE59.z - 1) * e, back = ([x, y]) => [lerp(960, 960, 0) + (x - lerp(960, CLOSE59.x, e)) * z, 540 + (y - lerp(540, CLOSE59.y, e)) * z], big = E.sio(seg(u, 0.32, 0.63));
    if (big < 1) { ctx.save(); ctx.translate(X, Y); ctx.scale(m, m); ctx.translate(-px, -py); before(ctx); ctx.restore(); } else { ctx.save(); ctx.translate(960, 540); ctx.scale(z, z); ctx.translate(-lerp(960, CLOSE59.x, e), -lerp(540, CLOSE59.y, e)); L.BAREDOTS.on = u < 0.71; L.BAREDOTS.pen = E.outC(seg(u, 0.6, 0.94)); after(ctx); L.BAREDOTS.on = false; L.BAREDOTS.pen = 1; ctx.restore(); }
    const paper = 1 - seg(u, 0.63, 0.7); if (paper > 0) { const S = F.sole.map(T), cx = S.reduce((a, p) => a + p[0], 0) / S.length, cy = S.reduce((a, p) => a + p[1], 0) / S.length, sh = S.map(([x, y]) => { const a = Math.atan2(y - cy, x - cx); return [lerp(x, 960 + 1500 * Math.cos(a), big), lerp(y, 540 + 1500 * Math.sin(a), big)]; }); ctx.save(); ctx.globalAlpha *= seg(u, 0.04, 0.2) * paper; fill(ctx, poly(sh), mixc('#fff0d0', '#f3d8a4', Math.round(16 * seg(u, 0.36, 0.63)) / 16)); ctx.restore(); }
    if (u < 0.71) { const v = E.sio(seg(u, 0.42, 0.68)), n = E.sio(seg(u, 0.4, 0.6)); [...F.toes].sort((a, b) => a[0] - b[0]).forEach(([x, y, rx, ry], i) => { const a = T([x, y]), D = L.on59(...L.DOTS59[i]), b = back(D), kd = (L.on59(L.DOTS59[i][0] + 9, L.DOTS59[i][1])[0] - D[0]) * z, ink = E.sio(seg(u, 0.12 + 0.032 * i, 0.22 + 0.032 * i)); if (ink <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, ink * 3); fill(ctx, K.ell(lerp(a[0], b[0], v), lerp(a[1], b[1], v), lerp(rx * m * 0.95, kd, n), lerp(ry * m * 0.95, kd * 0.62, n)), mixc('#fff3dc', '#241d52', Math.round(ink * 16) / 16)); ctx.restore(); }); }
  } } });
}
function scene639() {
  const H = times('6.39', (S, at) => { const b = at('6.40'); return { r: S.r('6.39'), wrote: S.w('wrote'), down: S.w('down'), fam: S.w('famous'), hunch: S.w('hunch'), y18: S.w('eighteen'), y59: S.w('fifty-nine'), never: S.w('never'), found: S.w('found'), right: S.w('right'), r40: S.r('6.40'), came: b.w('came'), nov: b.w('November'), next: S.r('6.41') }; });
  const SET = memo(() => { const q = H(); return [q.wrote - 0.02, q.down + 0.14, q.fam + 0.1, q.hunch + 0.1]; });
  const pen = (t) => { const q = H(), T = SET(), D = L.DOTS59, first = { x: 330, y: 250, t: q.wrote - 0.5 }, P1 = [first, ...T.map((at, i) => ({ x: D[5 + i][0], y: D[5 + i][1], t: at })), { x: 294, y: 278, t: q.y18 - 0.1 }];
    if (t < q.y18 - 0.1) { let i = P1.findIndex((p) => t < p.t); if (i < 0) i = P1.length - 1; if (i === 0) { const u = E.outC(seg(t, q.r - 0.4, first.t)); return { x: lerp(120, first.x, u), y: lerp(420, first.y, u), lift: 0.6 }; } const a = P1[i - 1], b = P1[i], u = E.sio(clamp((t - a.t - 0.09) / Math.max(0.05, b.t - a.t - 0.09))); return { x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u), lift: (i === 1 ? 0.6 * (1 - u) : 0.55 * Math.sin(Math.PI * u)) }; }
    const u = seg(t, q.y18 - 0.1, q.y59 + 0.42), w = Math.sin((t - q.y18) * 15), v = E.in(seg(t, q.y59 + 0.55, q.never + 0.05)); return v >= 1 ? null : { x: lerp(294, 492, u) - 480 * v, y: 253 + 24 * w * (u < 1 ? 1 : 0) + 60 * v, lift: (u < 1 ? 0.03 : 0.5 * seg(t, q.y59 + 0.42, q.y59 + 0.6)) }; };
  const penAt = (t) => { const P0 = L.BAREDOTS.pen > 0 ? pen(t) : null, w = 1 - L.BAREDOTS.pen; return P0 && (w > 0 ? { ...P0, x: P0.x - 760 * w, y: P0.y + 60 * w, lift: P0.lift + 0.6 * w } : P0); }; // on the way in the hand comes from the left
  shot({ id: '6.39', rows: ['6.39', '6.40'], creep: () => [{ at: L.STARPLACE, from: H().r + 1.25, rate: 0.0098 }], fast: () => { const q = H(); return [[q.wrote - 0.5, q.y59 + 0.6], [q.came - 0.2, q.nov + 0.6]]; }, draw(ctx, t) {
    const q = H(), T = SET(), dots = L.BAREDOTS.on ? 0 : 5 + T.reduce((n, at) => n + E.outC(seg(t, at - 0.03, at + 0.12)), 0), out = q.right + 0.02, c = t < out ? 1 - 0.16 * E.inQ(seg(t, q.never, out)) : (1 - E.outC(seg(t, out, out + 0.34))) * (0.84 + 0.3 * Math.sin((t - out) * 44) * (1 - seg(t, out, out + 0.34)));
    L.room1859(ctx, t, { c: clamp(c), burn: E.sio(seg(t, q.never - 0.15, out + 0.05)) * 0.97, he: 1 - E.sio(seg(t, out + 0.03, out + 0.42)), up: E.sio(seg(t, q.never - 0.1, q.found + 0.55)), dots, year: seg(t, q.y18 - 0.08, q.y59 + 0.42), pen: penAt(t), s: E.outC(seg(t, q.came - 0.08, q.came + 0.36)), flare: flash(t, q.came + 0.06, { up: 0.14, down: 0.8 }), thread: E.sio(seg(t, q.came + 0.1, q.nov + 0.5)), date: E.sio(seg(t, q.nov - 0.3, q.nov + 0.2)), smoke: t - out - 0.22, night: L.nightsBy(t, out + 0.42, q.came + 0.02) });
  }, out: { k: 'fn', lead: 0.12, dur: 1.2, fn(ctx, u, before, after, t) { // through his window to the star: the panes pass by, the star stays as far and as small as it is
    if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
    const [sx, sy] = L.STARPLACE, G = L.star641(PAN641(t)), g = E.io(seg(u, 0, 0.74)), m = 13 ** g, X = lerp(sx, G[0], g), Y = lerp(sy, G[1], g), T = (x, y) => [X + (x - sx) * m, Y + (y - sy) * m], a = E.sio(seg(u, 0.5, 0.76)), [x0, y0, x1, y1] = L.PANESTAR;
    L.NOSTAR59.on = true; if (a < 1) { ctx.save(); ctx.translate(X, Y); ctx.scale(m, m); ctx.translate(-sx, -sy); before(ctx); ctx.restore(); } if (a > 0) { ctx.save(); ctx.globalAlpha *= a; after(ctx); ctx.restore(); } L.NOSTAR59.on = false;
    const k = MORNING(t), glowAt = () => { S4.wash(ctx, X, Y, lerp(420, 520, g), '#9fc4ff', 0.75 * (1 - 0.7 * k.u), { op: 'screen' }); S4.wash(ctx, X, Y, lerp(170, 200, g), '#ffeec2', 0.9, { op: 'screen' }); }; if (g < 0.98) clipTo(ctx, poly([T(x0, y0), T(x1, y0), T(x1, y1), T(x0, y1)]), glowAt); else glowAt();
    L.farStar(ctx, X, Y, lerp(15, 20, g), t, k.star);
    // at both ends the star belongs to its own picture: behind the bars of the window, behind the branches
    const own = 1 - E.sio(seg(u, 0, 0.18)), there = E.sio(seg(u, 0.78, 0.99)); if (own > 0) { ctx.save(); ctx.globalAlpha *= own; L.onSheet(ctx, (c) => { c.translate(X, Y); c.scale(m, m); c.translate(-sx, -sy); before(c); }, null, 4); ctx.restore(); } if (there > 0) { ctx.save(); ctx.globalAlpha *= there; L.onSheet(ctx, after, null, 4); ctx.restore(); }
  } } });
}
const PAN641 = (t) => E.sio(seg(t, M41().r + 0.42, M41().r + 1.95)), MORNING = (t) => ({ u: E.sio(seg(t, M41().r + 0.55, M41().coming + 0.35)), star: 1 - E.sio(seg(t, M41().r + 1.1, M41().coming + 0.45)) }), M41 = times('6.41', (S) => ({ r: S.r('6.41'), morning: S.w('morning'), isnt: S.w("isn't"), coming: S.w('coming'), all: S.w('all'), next: S.r('6.42') }));
function scene641() {
  shot({ id: '6.41', rows: ['6.41'], fast: () => [[M41().r + 0.42, M41().r + 1.95]], draw(ctx, t) { const k = MORNING(t), q = M41(); L.firstMorning(ctx, t, { u: k.u, star: k.star, pan: PAN641(t), look: 1 - 0.75 * E.sio(seg(t, q.all + 0.1, q.next + 0.3)) }); }, out: { k: 'fn', lead: 0.5, dur: 1.15, fn(ctx, u, before, after) { // you lower your eyes: past the dark hedge down to your own hand
    if (u <= 0) return before(ctx); if (u >= 1) return after(ctx); const D = 1080 + 150, y = 2 * Math.round((D * E.sio(u)) / 2), dark = '#0c0f39'; /* whole pixels: no hairline where the two pictures meet; dark = the hedge */ ctx.fillStyle = dark; ctx.fillRect(-100, -100, 2120, 1280);
    if (y < 1140) { ctx.save(); ctx.translate(0, -y); before(ctx); ctx.restore(); ctx.fillStyle = dark; ctx.fillRect(-100, 1074 - y, 2120, 220); } if (y > 180) { ctx.save(); ctx.beginPath(); ctx.rect(-100, D - y, 2120, 1400); ctx.clip(); ctx.translate(0, D - y); after(ctx); const a = 1 - E.sio(seg(u, 0.62, 1)); if (a > 0) { ctx.globalAlpha *= a; ctx.fillStyle = grad(ctx, 0, 0, 0, 420, dark, [0.35, rgba(dark, 0.7)], rgba(dark, 0)); ctx.fillRect(-100, -2, 2120, 424); } ctx.restore(); }
  } } });
}

// =====================================================================================================================
// Q · 6.47 to 6.49 · the first second of the film again; then it gets light behind the sheet, and she has been standing there all the time
// =====================================================================================================================
/** Her hand is held out to you until the next morning begins */
function GIVE(t) { return 1 - seg(t, 995.26, 996.31); }
function scene647() {
  const H = times('6.47', (S, at) => { const b = at('6.48'), c = at('6.49'); return { r: S.r('6.47'), have: S.w('have'), doesnt: S.w("doesn't"), r48: S.r('6.48'), whole: b.w('whole'), page: b.w('page'), trying: b.w('trying'), find: b.w('find'), out: b.w('out'), r49: S.r('6.49'), stand: c.w('standing'), front: c.w('front'), nine: c.w('nine') }; });
  shot({ id: '6.47', rows: ['6.47', '6.48', '6.49'], creep: () => [{ at: [880, 560], from: H().r49 + 0.5, rate: 0.032 }], draw(ctx, t) {
    const q = H(), u0 = E.sio(seg(t, q.r48 + 0.15, q.r49 + 0.1)), u = Math.max(u0, PULL47 ?? 0), out = ease(t, q.doesnt + 0.42, 0.75, E.sio), first = ease(t, q.whole - 0.12, 0.42, E.outC), all = seg(t, q.page - 0.1, q.find + 0.45), gone = seg(t, q.r49 + 0.0, q.stand + 0.62), calm = Math.max(0, t - q.stand), gust = E.sio(seg(t, q.r49, q.r49 + 0.5));
    const Q = L.behindTheSheet(ctx, t, {
      ink: INK47 ?? 1, u, push: 0.012 * seg(t, q.r - 0.6, q.r48 + 0.2) * (1 - u) + 0.016 * E.sio(seg(t, q.stand + 0.3, q.nine + 0.9)), disc: 1, scan: lerp(0, 1.02, E.sio(seg(t, q.r + 0.25, q.doesnt + 0.1))), scanA: 1 - seg(t, q.doesnt + 0.25, q.doesnt + 0.6), out,
      up: ease(t, q.r48 - 0.12, 0.95, E.sio), day: ease(t, q.page + 0.2, 1.45, E.sio), edge: ease(t, q.r48 - 0.3, 0.6, E.sio), first, all, child: ease(t, q.trying - 0.05, 1.0, E.sio), near: ease(t, q.find - 0.15, 1.25, E.sio), inkA: lerp(1, 0.4, ease(t, q.trying, 1.2, E.sio)), gone, her: { out: Math.min(lerp(0.76, 1, ease(t, q.front - 0.3, 0.8, E.sio)), GIVE(t)), look: 0.35 + 0.1 * Math.min(ease(t, q.front - 0.3, 0.8), E.sio(GIVE(t))) } }); // her hand was held out to you all the time, also behind the sheet
    const day = ease(t, q.r48 + 0.2, 1.2, E.sio), Y = Q.you; if (out < 1) { ctx.save(); ctx.globalAlpha *= 1 - out; K.lbShadow(ctx, Y.x, Y.y, Y.h); ctx.restore(); }
    if (BARE47) return; if (gone > 0) L.longShadow(ctx, Y, Q.sun, Q.hz, 0.78 * E.sio(gone));
    L.floatingFibres(ctx, t, q.r49 + 0.05, Q.sun, 1);
    L.youBack(ctx, Y.x, Y.y, Y.h, t, { light: day, head: ease(t, q.find - 0.1, 0.9, E.sio), look: 0.32 * ease(t, q.front - 0.25, 0.9), tilt: 0.05 * ease(t, q.front - 0.25, 0.9), wind: 0.3 + 0.35 * Math.exp(-calm * 1.4) * gust, rimW: Math.max(1.4, 5 * Y.h / 646) });
    depth(ctx, 2.6, (c) => L.nearGrass(c, t, { rise: E.sio(seg(u0, 0.55, 1)), wind: 1 + 1.6 * Math.exp(-calm * 1.2) * gust }));
  }, out: { k: 'fn', lead: 0.45, dur: 1.45, fn(ctx, u, before, after, t) { // a window closes round the sun, and round the window it is the hallway. The wall runs over you; she stays where she is
    if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
    const C = S3.cam(L.HALLCAM), [sx, sy] = L.SUN, m = 17 ** (1 - E.sio(u)), Q = L.windowQuad(C).map(([x, y]) => [sx + (x - sx) * m, sy + (y - sy) * m]), old = 1 - seg(u, 0.74, 1);
    after(ctx);
    ctx.save(); ctx.globalAlpha *= old; L.onSheet(ctx, (c) => clipTo(c, poly(Q), () => before(c)), null, 4); ctx.restore();
    if (u > 0.5) L.curtain(ctx, Q, t, C.z * m, { a: seg(u, 0.5, 0.8) * old }); L.windowFrameQ(ctx, Q, C.z * Math.min(m, 6), { a: 1 - E.sio(seg(u, 0.8, 1)) });
    HERNOW?.(ctx, t);
  } } });
}

// =====================================================================================================================
// R · 6.50 to the end screen · she stands at the same place, only now it is the hallway tomorrow morning. The key is in your hand again, her shadow begins another story in the last empty box.
// You look at the clock, you look at her. Then you go down to her height, and in the box there are only your two shadows.
// =====================================================================================================================
const WAY = [{ x: 1980, y: 1268 }, { x: 1566, y: 1226 }, { x: 817, y: 1014 }].map((p) => ({ ...p, h: (690 * (p.y - 500)) / 514 }));
const CLOCKCAM = [774, 640, 0.93]; // while you stand there: the whole clock, the whole box, and you beside it
function scene650() {
  const H = times('6.50', (S, at) => { const b = at('6.51'), c = at('6.52'); return { r: S.r('6.50'), keys: S.w('keys'), hand: S.w('hand'), shell: S.w("she'll"), another: S.w('another'), story: S.w('story'), r51: S.r('6.51'), clock: b.w('clock'), r52: S.r('6.52'), look: c.w('look'), her: c.w('her'), end: c.we('her') }; });
  const between = (A, B, u) => ({ x: lerp(A.x, B.x, u), y: lerp(A.y, B.y, u), h: lerp(A.h, B.h, u) });
  shot({ id: '6.50', rows: ['6.50', '6.51', '6.52'], fast: () => { const q = H(); return [[q.look - 0.05, q.look + 2.5]]; }, draw(ctx, t) {
    const q = H(), b0 = q.look - 0.04, b1 = b0 + 2.0, c0 = b0 + 1.42, c1 = b0 + 2.52, late = 1 + 0.0048 * since(t, q.look + 2.2, 1.2), cam = K.camMix(K.camMix(L.HALLCAM, CLOCKCAM, slow(t, q.r + 0.55, q.look + 0.7)), L.ENDCAM, E.sio(seg(t, q.look - 0.1, q.look + 2.5))); cam[1] -= (510 / cam[2]) * (1 - 1 / late); cam[2] *= late; // the last picture: the camera comes closer to the very end, the upper edge stays where it is
    // your way: in from the right, a stop, then to her in calm steps (b0 to b1), and the last step already goes down (c0 to c1)
    const a0 = q.r + 0.12, a1 = q.hand + 0.1, u1 = E.sio(seg(t, a0, a1)), u2 = slow(t, b0, b1, 0.55), low = E.sio(seg(t, c0, c1)), you = t < b0 ? between(WAY[0], WAY[1], u1) : between(WAY[1], WAY[2], u2);
    const land = Math.max(0, t - c1), dip = -1.5 * Math.exp(-land * 5) * Math.sin(land * 9) * (land > 0 ? 1 : 0), moving = t < b0 ? 1 - ease(t, a1 - 0.4, 0.45) : ease(t, b0, 0.2), phase = t < b0 ? 0.3 - 1.05 * (1 - u1) : 0.3 + 1.7 * u2;
    const pose = (tt, o) => { const st = K.POSES.stand(tt, o), wk = moving > 0 ? S3.walkSoft(tt, { ...o, phase, stride: t < b0 ? 12 : 15.5 }) : st; const J = L.poseMix(L.poseMix(st, wk, moving), L.lowPose(tt, o), low); return dip ? { ...J, sh: [J.sh[0], J.sh[1] - dip], neck: [J.neck[0], J.neck[1] - dip * 1.1], head: [J.head[0], J.head[1] - dip * 1.3], hemB: [J.hemB[0] + dip * 0.5, J.hemB[1]] } : J; };
    const up = ease(t, q.r51 + 0.12, 0.42, E.sio) * (1 - ease(t, q.r52 - 0.02, 0.4, E.sio)), down = ease(t, q.r52 + 0.05, 0.4) * (1 - low), stop = t - a1, swing = t < a1 ? 0.2 * Math.sin(phase * 2 * TAU) : 0.42 * Math.exp(-1.7 * stop) * Math.cos(8.4 * stop + 0.4) + 0.03 * sway(t, 3), bob = 0.8 * Math.sin(phase * 2 * TAU) * moving;
    const hand = [lerp(14.5, 20.5, low), lerp(-46 + bob + 1.5 * up, -28.5, low)], handF = low > 0 ? [lerp(8, 20, low), lerp(-45, -33, low) + 0.4 * sway(t, 7)] : null;
    // what her hands do: they tell, pause while you look at the clock, and go on when you are down with her
    const tell = ease(t, q.shell - 0.15, 0.4) * (1 - 0.92 * ease(t, q.r51 + 0.35, 0.4)) + 0.92 * ease(t, c1 - 0.35, 0.8) * (0.72 + 0.28 * Math.sin((t - q.end) * 0.55)), give = GIVE(t), lookHer = 0.35 + 0.1 * E.sio(give) + 0.3 * ease(t, a0 + 0.5, 0.6) - 0.42 * low;
    // you listen: now and then a nod
    const nod = [2.3, 2.85, 6.3, 9.7, 10.25, 13.1].reduce((s, d) => s + 0.15 * Math.sin(Math.PI * seg(t, q.end + d, q.end + d + 0.62)) ** 2, 0), hear = ease(t, a1 - 0.25, 0.55, E.sio) * (1 - ease(t, q.r51 + 0.08, 0.4, E.sio)), lookYou = 0.95 * up - 0.36 * hear - 0.42 * down + 0.06 * low - nod; // you listen to her, then your head goes up to the clock, then down to her again
    // the box: her shadow, the story, then you
    const g = (a, d) => seg(t, a, a + d), sink = seg(t, q.r52 + 0.05, q.r52 + 1.45), SX = 1028, ST = 0.68, hands = (k) => ({ hand: L.herHand(k, give, tell, low), handF: L.herFar(k, tell, low) });
    const inside = (c) => {
      if (sink < 1) L.whaleTale(c, 1082, 802, 0.92, t, [g(q.shell - 0.05, 0.6), g(q.another - 0.22, 0.5), g(q.another + 0.12, 0.75), g(q.story - 0.02, 0.5)], { sink, colour: '#7a4a8a' });
      L.flatShade(c, '#7a4a8a', (d) => S3.kid3(d, SX, 824, L.HERW[2] * ST, t, { dir: 1, pack: true, look: lookHer, light: [-1, -0.3], ...hands(t) }), 1, 2, [SX - 170, 824 - L.HERW[2] * ST * 1.12, SX + 230, 840]);
      const sx = SX + 176 + (you.x - WAY[2].x) * ST; if (sx < 1440) L.flatShade(c, '#7a4a8a', (d) => K.du(d, sx, 832, you.h * ST * lerp(690 / you.h, 1, 0.2), t, { pose, dir: -1, hand, handF, look: lookYou, light: [-1, -0.4] }), 1, 3, [sx - 240, 832 - you.h * ST * 1.1, sx + 240, 850]);
    };
    const sec = q.clock - 0.12, C = L.warmHall(ctx, cam, t, { inside, sec: t > q.r51 - 0.4 ? L.secondHand(t) : L.secondHand(t), glint: seg(t, q.clock - 0.05, q.clock + 0.75) }), [hx, hy] = C.p(L.HERW[0], L.HERW[1]), hh = L.HERW[2] * C.z;
    L.floorShadow(ctx, C, [L.HERW[0] + 14, L.HERW[1]], [SX + 6, 872], 22, 30, 0.42); L.floorShadow(ctx, C, [you.x + 20, you.y], [SX + 182 + (you.x - WAY[2].x) * ST, 872], 0.085 * you.h, 52, 0.42);
    HERNOW = (cc, tt) => L.herInLight(cc, tt, { x: hx, y: hy, h: hh }, { out: give, tell, look: lookHer, close: low }); HERNOW(ctx, t);
    if (t > a0) L.youTomorrow(ctx, C, t, you, { pose, look: lookYou, hand, handF, keyA: swing, keys: 1, glint: flash(t, q.hand + 0.1, { up: 0.14, down: 0.7 }) });
  }, out: { k: 'cut' } });
}

// =====================================================================================================================
// F · 6.13 and 6.14 · the party game: a long bright wall, the garland only as a shadow. Three with a blindfold pin a year each. The fourth takes hers off, steps back and pins: I DON'T KNOW. That gets the golden dot
// =====================================================================================================================
const panAt = (t) => { const q = H613(); return (PAN14 - 70 + 14) * E.sio(seg(t, q.r14 - 0.5, q.honest + 0.5)) + 70 * slow(t, q.r - 0.3, q.r14 + 0.2) + LAST14 * slow(t, q.honest + 0.1, q.next + 0.4); };
/** From 0 to 1 at an even pace, only the two ends are soft */
function slow(t, a, b, soft = 0.4) { return clamp((since(t, a, soft) - since(t, b - soft, soft)) / Math.max(0.01, b - a - soft)); }
const LAST14 = 96, PAN14 = 1840, DOT14 = [1262, 446, 80];
var HF; function H613() { return (HF ??= times('6.13', (S, at) => { const b = at('6.14'); return { r: S.r('6.13'), who: S.w('who'), date: S.w('date'), guess: S.w('guessing'), r14: S.r('6.14'), honest: b.w('honest'), answer: b.w('answer'), i: b.w('I'), know: b.w('know'), that: b.w('that'), deserves: b.w('deserves'), point: b.w('point'), next: S.r('6.15') }; }))(); }
function scene613() {
  const H = H613;
  /** The three: where they start, where they stop, when they pin */
  const three = () => { const q = H(); return [
    { from: 150, to: 292, t0: q.r - 0.7, at: q.who + 0.08, y: 940, h: 640, dir: 1, wear: 'i6indigo5', hair: 'short', skin: S3.SK4.tan, year: '2027', reach: [26, -83], rest: 0.05, a0: 0.42, ph: 0.4 },
    { from: 700, to: 884, t0: q.r - 0.3, at: q.date + 0.05, y: 962, h: 600, dir: 1, wear: 'i6plum5', hair: 'curly', skin: S3.SK4.brown, year: '2031', reach: [30, -70], rest: 0.19, a0: -0.3, ph: 2.1, hat: 1 },
    { from: 2000, to: 1800, t0: q.r + 0.1, at: q.guess + 0.06, y: 948, h: 612, dir: -1, wear: 'd3sage', hair: 'bun', skin: S3.SK4.deep, year: '2040', reach: [30, -88], rest: -0.11, a0: 0.3, ph: 4.2 }]; };
  const one = (ctx, t, g, pan) => {
    if (g.to - pan < -420) return; const k = g.h / 100, u = E.sio(seg(t, g.t0, g.at - 0.16)), x = lerp(g.from, g.to, u), go = seg(t, g.t0, g.t0 + 0.3) * (1 - seg(t, g.at - 0.4, g.at - 0.12)), grope = [27 + 2.4 * Math.sin(t * 2.7 + g.ph), -64 + 5 * Math.sin(t * 3.3 + g.ph * 2)], up = E.sio(seg(t, g.at - 0.5, g.at - 0.06)), back = E.sio(seg(t, g.at + 0.16, g.at + 0.75)), look = 0.1 * Math.sin(t * 1.9 + g.ph) + 0.25 * back;
    const near = [lerp(lerp(22 + 1.5 * Math.sin(t * 3 + g.ph), g.reach[0], up), (g.hat ? 19 : 23) + 2 * Math.sin(t * 2.2 + g.ph), back), lerp(lerp(-64 + 3 * Math.sin(t * 2.4 + g.ph), g.reach[1], up), (g.hat ? -45 : -56) + 4 * Math.sin(t * 2.9 + g.ph), back)], pinned = t >= g.at, P0 = pinned ? [g.to + g.dir * g.reach[0] * k, g.y + g.reach[1] * k] : [x + g.dir * near[0] * k, g.y + near[1] * k];
    const press = pinned ? 5 * Math.exp(-9 * (t - g.at)) : 0; L.pinCard(ctx, P0[0] - pan, P0[1] + press, [g.year], { off: 0.32 * g.dir, face: pinned ? 1 : -Math.cos(Math.PI * E.sio(seg(t, g.at - 0.42, g.at - 0.04))), a: pinned ? L.dangle(t - g.at, g.a0, g.rest) : g.a0 + 0.1 * Math.sin(t * 5 + g.ph) * go });
    L.guest(ctx, t, x - pan, g.y, g.h, { dir: g.dir, wear: g.wear, hair: g.hair, skin: g.skin, hat: g.hat, stride: 7 * go, phase: Math.abs(x - g.from) / (26 * k), look, hand: near, handF: grope, ph: g.ph });
  };
  /** The fourth. She has no need to guess */
  const fourth = (ctx, t, pan) => {
    const q = H(), off0 = q.honest + 0.02, off1 = q.answer + 0.22, st0 = q.answer + 0.24, st1 = q.i - 0.32, pin = q.i + 0.05, h = 690, k = h / 100, y = 962, X1 = 508 + PAN14, step0 = E.sio(seg(t, st0, st1)), x = X1 + 62 * (1 - step0), take = E.sio(seg(t, off0 - 0.5, off0 - 0.05)), down = E.io(seg(t, off0, off1)), free = E.sio(seg(t, off1 + 0.02, off1 + 0.4)), lift = E.io(seg(t, q.i - 0.45, pin)), let1 = E.sio(seg(t, pin + 0.3, pin + 0.95)), proud = ease(t, q.point - 0.05, 0.5, E.sio);
    const near = [lerp(lerp(6 + 1.2 * Math.sin(t * 2.2), 9.5, take), 7, free) + 2 * down * (1 - free), lerp(lerp(-46, -93, take) + 11 * down, -45, free)], reach = [33, -84], low = [15 + 0.6 * Math.sin(t * 2.1), -47], far = [lerp(lerp(low[0], reach[0], lift), 10, let1), lerp(lerp(low[1], reach[1], lift) - 7 * Math.sin(Math.PI * lift), -44, let1)], pinned = t >= pin, P0 = pinned ? [X1 + reach[0] * k, y + reach[1] * k] : [x + far[0] * k, y + far[1] * k];
    L.pinCard(ctx, P0[0] - pan, P0[1] + (pinned ? 5 * Math.exp(-9 * (t - pin)) : 0), ["I DON'T", 'KNOW'], { w: 372, h: 274, size: 124, off: 0.31, a: pinned ? L.dangle(t - pin, -0.2, 0.025) : lerp(0.14 + 0.05 * Math.sin(t * 2.4), -0.2, lift), face: pinned ? 1 : -Math.cos(Math.PI * E.sio(seg(t, q.i - 0.42, q.i - 0.02))) });
    L.guest(ctx, t, x - pan, y, h, { wear: 'd3lilac', hair: 'long', skin: S3.SK4.light, band: down, look: 0.16 * free - 0.16 * lift + 0.1 * proud + 0.05 * Math.sin(t * 1.3), stride: 6.5 * Math.sin(Math.PI * seg(t, st0, st1)), phase: 1 - step0 * 0.5, hand: near, handF: far, ph: 1.3 });
  };
  shot({ id: '6.13', rows: ['6.13', '6.14'], fast: () => { const q = H(); return [[q.r14 - 0.5, q.honest + 0.35]]; }, draw(ctx, t) {
    const q = H(), pan = panAt(t), zoom = 1 + 0.075 * E.sio(seg(t, q.answer, q.next + 0.5));
    ctx.save(); ctx.translate(960, 520); ctx.scale(zoom, zoom); ctx.translate(-960, -520);
    L.partyRoom(ctx, t, pan); for (const g of three()) one(ctx, t, g, pan); if (pan > 300) fourth(ctx, t, pan);
    // your hand with the golden dot
    const [dx, dy, r] = DOT14, X = dx + PAN14 + LAST14 - pan, hit = q.point - 0.07; if (t > q.that - 0.2) {
      const come = E.outC(seg(t, q.that - 0.12, hit - 0.1)), pr = seg(t, hit - 0.1, hit) * (1 - seg(t, hit + 0.12, hit + 0.34)), away = E.sio(seg(t, hit + 0.34, hit + 1.0)), hx = lerp(X + 430, X + 16, come) + 74 * away, hy = lerp(dy + 860, dy + 34, come) + 112 * away, stuck = t >= hit, rr = r * (stuck ? 1 + 0.06 * Math.exp(-6 * (t - hit)) * Math.cos(16 * (t - hit)) : 1.05);
      const shine = 0.12 + 0.3 * flash(t, hit, { up: 0.16, down: 0.9 }); if (stuck) L.stick5(ctx, X, dy, rr, { shadow: 0.8, glow: shine, peel: 0.22 * away }); else { const c = E.sio(seg(t, hit - 0.2, hit)); fill(ctx, circ(hx - 16 + rr * lerp(0.13, 0.03, c), hy - 34 + rr * lerp(0.26, 0.05, c), rr * 1.012), rgba(mixc('#1a1246', '#1a2a62', c), lerp(0.25 * come, 0.336, c))); L.dot5(ctx, hx - 16, hy - 34, rr, { glow: shine }); }
      const o = { m: K.SKIN.you, sl: K.SLEEVE.coat, light: [-0.8, -0.6], sleeveLen: 900 }; if (pr > 0.01) K.hand(ctx, 'point', hx, hy, 1.12, t, { ...o, r: 0.36, press: pr }); else S4.stillHand(ctx, '6.14 you', 'point', hx, hy, 1.12, 1.3, { ...o, r: 0.36 });
    }
    L.partyFront(ctx, t, pan); ctx.restore();
  }, out: { k: 'fn', lead: 0.3, dur: 1.15, fn(ctx, u, before, after, t) { // the golden dot swells, bursts, and the street opens out of it; the pieces fly over both worlds
    if (u <= 0) return before(ctx); if (u >= 1) return after(ctx); const T = u * 1.15, [x, y, r] = dotOnWall(t), R = r * 0.9 + 2350 * E.sio(seg(u, 0.05, 0.66)) ** 1.15; before(ctx); NOBURST = true;
    if (R > r * 0.92) { L.onSheet(ctx, (c) => after(c), (c) => { c.translate(-960, -540); c.scale(2, 2); c.globalCompositeOperation = 'destination-in'; const e = clamp(130 / R, 0.02, 0.6); c.fillStyle = gradR(c, (x + 960) / 2, (y + 540) / 2, R / 2, [0, '#000'], [1 - e, '#000'], [1, 'rgba(0,0,0,0)']); c.fillRect(0, 0, 1920, 1080); }, 4); wire(ctx, circ(x, y, Math.max(2, R - 60)), '#ffe9a8', 26, 0.8 * (1 - seg(u, 0.1, 0.55))); }
    NOBURST = false; const pop = seg(u, 0, 0.09), g = 1 - seg(u, 0.09, 0.34); if (g > 0) { S4.wash(ctx, x, y, 620, '#ffd98a', 0.9 * g * pop, { op: 'screen' }); L.dot5(ctx, x, y + 40 * T * T, r * (1 + 0.16 * Math.sin(Math.PI * pop * 0.5)) * (0.35 + 0.65 * g), { sy: Math.cos(9 * Math.max(0, T - 0.1)), glow: 0.2 * pop, a: E.sio(clamp(pop * 1.5)) }); } L.dotBurst(ctx, T, ...dotOnWall(H615().r - BURST));
  } } });
}

// =====================================================================================================================
// G · 6.15 and 6.16 · the parade: the golden dot bursts into confetti, and behind it is the street. The disc comes as a balloon, AGI HAS ARRIVED. You put up your hand. Two slips fall into your hands with the confetti
// =====================================================================================================================
var HG; function H615() { return (HG ??= times('6.15', (S, at) => { const b = at('6.16'); return { r: S.r('6.15'), when: S.w('when'), tells: S.w('tells'), has: S.w('has'), arrived: S.w('arrived'), know: S.w('know'), ask: S.w('ask'), r16: S.r('6.16'), line: b.w('line'), who: b.w('who'), checked: b.w('checked'), it: b.w('it'), next: S.r('6.17') }; }))(); }
const BURST = 0.3; // seconds before the row begins
function dotOnWall(t) { const q = H613(), pan = panAt(t), z = 1 + 0.075 * E.sio(seg(t, q.answer, q.next + 0.5)); return [960 + (DOT14[0] + PAN14 + LAST14 - pan - 960) * z, 520 + (DOT14[1] - 520) * z, DOT14[2] * z]; }
var NOBURST = false, NONEAR = false;
function scene615() {
  const H = H615;
  shot({ id: '6.15', rows: ['6.15', '6.16'], fast: () => { const q = H(); return [[q.r - 0.3, q.r + 0.7], [q.ask + 0.2, q.ask + 1.1]]; }, draw(ctx, t) {
    const q = H(), dip = E.sio(seg(t, q.ask + 0.16, q.line - 0.06)), dy = -1180 * dip, near = 1.02 * E.sio(seg(t, q.r - 1.2, q.arrived + 0.5)), z = 1 + 0.34 * E.sio(seg(t, q.arrived + 0.6, q.ask + 0.02)), fx = 852, fy = 830, open = E.back(seg(t, q.has - 0.05, q.arrived + 0.22), 1.1), joy = 0.25 + 0.75 * E.sio(seg(t, q.has, q.arrived + 0.35));
    if (dip < 1) {
      ctx.save(); ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy + dy / z);
      L.festival(ctx, t, { near, open }); L.festCrowd(ctx, t, [0, 1], joy); L.festCrowd(ctx, t, [2], joy); L.youAtParade(ctx, t, 852, 1052, 252, E.sio(seg(t, q.know - 0.16, q.know + 0.36))); L.confetti(ctx, t, { n: 84 }); L.confetti(ctx, t, { n: 70, seed: 21, size: [8, 22], fall: 300, amount: E.sio(seg(t, q.has, q.arrived + 0.5)) }); ctx.restore();
    }
    if (dip > 0) { const u = [seg(t, q.ask + 0.1, q.line + 0.04), seg(t, q.line + 0.12, q.checked + 0.06)]; L.handsWithSlips(ctx, t, 1180 + dy, u, { rise: E.outC(seg(t, q.ask + 0.45, q.line + 0.02)) }); }
    if (dip < 0.8) L.festHeads(ctx, t, 1.1 * dy, E.sio(seg(dip, 0, 0.62))); if (!NONEAR) L.confetti(ctx, t, { n: 8, seed: 9, size: [30, 62], fall: 430 });
    const T = t - (q.r - BURST); if (!NOBURST && T < 3) { const [x, y] = dotOnWall(q.r - BURST); L.dotBurst(ctx, T, x, y); }
  }, out: { k: 'fn', lead: 0.42, dur: 1.3, fn(ctx, u, before, after, t) { // the two slips rise, lie on each other, turn over and are the envelope. Meanwhile the slate comes up from below with its ledge, the envelope settles on it
    if (u <= 0) return before(ctx); if (u >= 1) return after(ctx); const rise = E.sio(seg(u, 0.02, 0.86)), dy = 1540 * (1 - rise);
    L.NOSLIPS.on = NONEAR = true; before(ctx); L.NOSLIPS.on = NONEAR = false; ctx.save(); ctx.translate(0, dy); NOENV17 = true; SHADE17 = E.sio(seg(u, 0.72, 1)); after(ctx); NOENV17 = false; SHADE17 = 1; ctx.restore();
    const C = cam17(t), [ex, ey] = L.at17(C, L.ENV17.x, L.ENV17.y), w = L.ENV17.w * C.z, m = E.sio(seg(u, 0.04, 0.5)), f = seg(u, 0.4, 0.68), land = E.sio(seg(u, 0.44, 0.94)), hover = [lerp(958, ex, land), lerp(500, ey, land) - 34 * Math.sin(Math.PI * land)];
    if (f < 0.5) for (const i of [0, 1]) { const [x, y, r] = L.slipRest(i, t); L.oneSlip(ctx, i, lerp(x, hover[0] + (i ? 6 : -6) * (1 - f * 2), m), lerp(y, hover[1], m) - 60 * Math.sin(Math.PI * m), r * (1 - m) + (i ? 0.02 : -0.02) * m * (1 - 2 * f), { sy: Math.cos(Math.PI * f), s: lerp(1, w / L.SLIPS[i].w, i ? m : m * 0.96), shadow: 1 - m }); }
    else L.envelope17(ctx, hover[0], hover[1], w, L.ENV17.r * land, { sy: -Math.cos(Math.PI * f) });
    const gone = 1 - E.sio(seg(u, 0.05, 0.45)); if (gone > 0) L.confetti(ctx, t, { n: 8, seed: 9, size: [30, 62], fall: 430, a: gone });
  } } });
}

// =====================================================================================================================
// H · 6.17 to 6.19 · one single shelf: a stub of chalk rolls from his empty list to your keys. At the end both are in one picture
// =====================================================================================================================
var HH; function H617() { return (HH ??= times('6.17', (S, at) => { const b = at('6.18'), c = at('6.19'); return { r: S.r('6.17'), man: S.w('man'), empty: S.w('empty'), list: S.w('list'), r18: S.r('6.18'), you: b.w('you'), looking: b.w('looking'), clock: b.w('clock'), r19: S.r('6.19'), both: c.w('both'), next: S.r('6.20') }; }))(); }
/** Where the chalk is: he lets it go, it runs along the ledge, slower and slower, and touches the keys */
const chalkAt = (t) => { const q = H617(), t0 = q.man - 0.12, t1 = q.r18 + 0.12, u = seg(t, t0, t1), v = u < 0.16 ? 1.9 * u * u / 0.32 : 0; return lerp(318, 1756, clamp(0.16 * v + (1 - (1 - u) ** 1.7) * (1 - 0.16) + 0.16 * u - 0.16 * v * (1 - u))); };
const cam17 = (t) => { const q = H617(), a = E.sio(seg(t, q.man + 0.02, q.you + 0.32)), b = E.sio(seg(t, q.r19 - 0.24, q.both + 0.42)), c = 60 * slow(t, q.r - 0.2, q.man + 0.4) * (1 - a) + 76 * slow(t, q.you - 0.2, q.r19 + 0.2) * (1 - b); return { x: lerp(lerp(706, 2286, a), 1424, b) + c, y: lerp(540, 534, b), z: lerp(1, 0.586, b) * (1 + 0.012 * seg(t, q.both, q.next)) }; };
var NOENV17 = false, SHADE17 = 1;
function scene617() {
  const H = H617;
  const shelf = (ctx, t, C) => {
    const q = H(), X = chalkAt(t), hit = q.r18 + 0.06, T = t - hit, swing = 0.02 * Math.sin(t * 1.4) + (T > 0 ? 0.2 * Math.exp(-0.9 * T) * Math.sin(5.2 * T) : 0), home = E.sio(seg(t, q.list, q.you)), tick = q.clock + 0.02, both = flash(t, q.both + 0.02, { up: 0.25, down: 0.9 });
    const s0 = 60 - (tick - t), second = t < tick ? Math.floor(s0) - 1 + E.back(clamp((s0 % 1) * 5), 2) : Math.floor(t - tick) + E.back(clamp(((t - tick) % 1) * 5), 2) - (t - tick < 1 ? 0 : 0);
    L.oneShelf(ctx, t, C, { env: !NOENV17, shade: SHADE17, swing, sec: ((second % 60) + 60) % 60, minute: t < tick ? 46 : lerp(46, 47, E.back(clamp((t - tick) * 5), 1.8)), glint: 0.7 * flash(t, hit, { up: 0.1, down: 0.7 }) + both, lamp: home,
      pools: [[640, 760, 0.95 * (1 - 0.25 * home) + 0.4 * both], [X, 520, 0.7 * seg(t, q.man, q.man + 0.4) * (1 - 0.5 * home)], [1960, 900, home * (0.95 + 0.3 * both)]], chalk: X, glow: (i) => { const g = q.empty - 0.12 + i * 0.12; return E.outC(seg(t, g, g + 0.22)) * (1 - 0.75 * seg(t, g + 0.5, g + 1.3)); } });
    L.doorEdge17(ctx, C);
  };
  shot({ id: '6.17', rows: ['6.17', '6.18', '6.19'], fast: () => { const q = H(); return [[q.r - 0.45, q.r + 0.75], [q.man + 0.4, q.you], [q.r19 - 0.1, q.both + 0.2]]; }, draw(ctx, t) { shelf(ctx, t, cam17(t));
  }, out: { k: 'fn', lead: 0.45, dur: 1.25, fn(ctx, u, before, after, t) { // we go up to the envelope; a light runs over its paper, and behind the light it is the page
    if (u <= 0) return before(ctx); if (u >= 1) return after(ctx); const C0 = cam17(t), [px, , pw] = VIEW620(t).g(-0.5, 0), P0 = L.at17(C0, L.ENV17.x, L.ENV17.y), e = E.sio(seg(u, 0, 0.74)), z = C0.z * (pw / L.ENV17.w / C0.z) ** e, P = [lerp(P0[0], px + pw / 2, e), lerp(P0[1], 540, e)], C = { x: L.ENV17.x - (P[0] - 960) / z, y: L.ENV17.y - (P[1] - 540) / z, z };
    ctx.save(); ctx.translate(...P); ctx.rotate(-L.ENV17.r * e); ctx.translate(-P[0], -P[1]); shelf(ctx, t, C); ctx.restore();
    const s = seg(u, 0.4, 1); if (s <= 0) return; const p = lerp(-420, 2380, E.sio(s)), soft = 420;
    L.onSheet(ctx, (c) => after(c), (c) => { c.translate(-960, -540); c.scale(2, 2); c.globalCompositeOperation = 'destination-in'; c.fillStyle = grad(c, (p - soft + 960) / 2, 0, (p + 960) / 2, 0, '#000', [0.3, 'rgba(0,0,0,.78)'], [0.7, 'rgba(0,0,0,.22)'], 'rgba(0,0,0,0)'); c.fillRect(0, 0, 1920, 1080); }, 4);
    const top = P[1] - 0.312 * pw * (z / (pw / L.ENV17.w)); ctx.save(); ctx.beginPath(); ctx.rect(P[0] - L.ENV17.w * z / 2, -80, L.ENV17.w * z, 1240); ctx.clip(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= 0.85 * Math.sin(Math.PI * clamp(s * 1.04)); ctx.fillStyle = grad(ctx, p - soft * 0.9, 0, p + 40, 0, 'rgba(255,214,140,0)', [0.5, 'rgba(255,236,190,1)'], 'rgba(255,214,140,0)'); ctx.fillRect(-80, Math.max(-80, top), 2080, 1240); ctx.restore();
  } } });
}

// =====================================================================================================================
// B · 6.03 and 6.04 · the workshop: test after test is pinned on the dummy, and the cards are half a coat. PARTLY hangs where the other sleeve would be. Then the golden pins take off: they are checkmarks, one wedge over the evening, right over your head
// =====================================================================================================================
function H603() { return HB603(); }
const HB603 = times('6.03', (S, at) => { const b = at('6.04'); return { r: S.r('6.03'), trade: S.w('trade'), test: S.w('test'), then: S.w('then'), partly: S.w('partly'), yes: S.w('yes'), but: b.w('But'), those: b.w('those'), marks: b.w('checkmarks'), coming: b.w('coming'), wth: b.w('with'), without: b.w('without'), next: S.r('6.05') }; });
function pass04() { return H603().without + 0.44; } // the leader is over the lens
function scene603() {
  const put = (t) => (c) => seg(t, H603().r - 1.25 + 2.35 * c.at, H603().r - 1.08 + 2.35 * c.at), sew = (t) => (c) => seg(t, H603().test + 0.1 + 0.5 * (0.7 * (640 - c.y) / 640 + 0.3 * (c.x + 330) / 330), H603().test + 0.46 + 0.5 * (0.7 * (640 - c.y) / 640 + 0.3 * (c.x + 330) / 330));
  shot({ id: '6.03', rows: ['6.03', '6.04'], creep: () => { const q = H603(), go = q.but - 0.42; return [{ at: [-500, 420], from: q.test + 0.2, rate: 0.02, soft: 0.5, until: go, back: 1.1 }, { at: [2500, 420], from: go + 1.12, rate: 0.021, soft: 0.5 }]; }, fast: () => { const q = H603(); return [[q.but - 0.45, q.but + 0.95], [pass04() - 0.35, q.next]]; }, draw(ctx, t) {
    const q = H603(), go = q.but - 0.42, c = E.sio(seg(t, go, go + 1.3)), dy = 1500 * c, T = t - pass04(), gust = Math.exp(-((T - 0.18) ** 2) / 0.09), z = 1 + 0.045 * (1 - E.sio(seg(t, q.r - 0.4, q.test + 0.6)));
    if (c > 0.2) L.eveningScene(ctx, t, { lift: c, arm: E.sio(seg(t, q.wth - 0.32, q.wth + 0.06)) * (1 - E.sio(seg(t, q.without - 0.05, q.without + 0.4))), wave: 0.34 * Math.sin((t - q.wth) * 13) * seg(t, q.wth, q.wth + 0.12) * (1 - seg(t, q.without - 0.16, q.without)), look: 0.35 + 0.65 * E.sio(seg(t, q.coming, q.without + 0.3)), gust });
    if (dy < 1080 + 420) { ctx.save(); ctx.translate(0, dy); if (z > 1) { ctx.translate(330, 372); ctx.scale(z, z); ctx.translate(-330, -372); } if (dy < 1140) L.workshopScene(ctx, t, { put: put(t), sew: sew(t), arm: E.sio(seg(t, q.partly - 0.08, q.partly + 0.3)), tag: t - q.partly + 0.04, busy: 1 - seg(t, q.partly - 0.2, q.partly + 0.2), gaze: E.sio(seg(t, go - 0.05, go + 0.4)), pins: t >= go ? 'left' : true, on: 1 + 0.2 * E.sio(seg(t, q.partly - 0.1, q.partly + 0.3)), sink: 420 * c }); ctx.restore(); L.roofPasses(ctx, dy - 384 - 40 * (1 - seg(dy, 0, 160))); }
    if (t >= go) L.flockOfTicks(ctx, t, T, (i) => seg(t, go + 0.034 * ((i * 5) % 13), go + 0.034 * ((i * 5) % 13) + 1.22), dy);
    if (gust > 0.02) S4.wash(ctx, 1050, 120, 1100, '#ffcf7a', 0.28 * gust, { op: 'screen' });
  }, out: { k: 'fn', lead: 0.46, dur: 1.3, fn(ctx, u, before, after, t) { // the last checkmark comes straight at the lens. The evening goes out behind it, and its long arm is the line of light in a dark corridor
    if (u <= 0) return before(ctx); if (u >= 1) return after(ctx); const T = t - pass04(), k = L.lastTick(T), V = S4.view(cam05(t)), z1 = disc05(t) - 0.03, z0 = V.z + 0.62, at = (dx, z) => V.p(L.LINE05 + dx, 0.004, z), quad = [at(-0.0225, z0), at(0.0225, z0), at(0.0225, z1), at(-0.0225, z1)], e = E.sio(seg(u, 0.46, 0.86)), sw = 0.46, dark = u < sw ? 0.93 * E.inQ(seg(u, 0.1, sw)) : 0.93 * (1 - E.sio(seg(u, sw, 0.88)));
    if (u < sw) { L.NOLAST.on = true; before(ctx); L.NOLAST.on = false; } else after(ctx); ctx.save(); ctx.globalAlpha *= dark; ctx.fillStyle = '#070a28'; ctx.fillRect(-100, -100, 2120, 1280); ctx.restore(); L.tickToLine(ctx, k, e, quad, 1 - seg(u, 0.86, 1));
  } } });
}

// =====================================================================================================================
// C · 6.05 and 6.06 · the night shift: you go ahead, the disc follows you in a straight line of light, and one call lamp after the other goes out. You step out of the picture: its line bends and closes to a ring, and behind it the lamps are lit again
// =====================================================================================================================
function H605() { return HC605(); }
const HC605 = times('6.05', (S, at) => { const b = at('6.06'); return { r: S.r('6.05'), learns: S.w('learns'), shift: S.we('shift'), without: b.w('Without'), learns2: b.w('learns'), drive: b.w('drive'), circles: b.w('circles'), next: S.r('6.07') }; });
/** Metres the disc has gone at t; the way of the camera; you */
function disc05(t) { const q = H605(), a = t - q.r, d = t - (q.without + 0.02), S0 = 0.95; if (d <= 0) return S0 + 1.1 * a; const base = S0 + 1.1 * (q.without + 0.02 - q.r), T = 0.75, v0 = 1.1, v1 = 4.6, u = clamp(d / T); return base + v0 * Math.min(d, T) + (v1 - v0) * T * (u ** 3 - 0.5 * u ** 4) + Math.max(0, d - T) * v1; }
function you05(t) { const q = H605(), a = t - q.r, stop = q.without - 0.34, b = t - stop, V1 = 1.1, z0 = 2.1 + V1 * a, z = b <= 0 ? z0 : 2.1 + V1 * (stop - q.r) + V1 * 0.3 * (1 - Math.exp(-b / 0.3)), side = E.sio(seg(t, q.without - 0.42, q.without + 0.42)), walk = 1 - seg(t, stop + 0.45, stop + 0.95); return { a: 1 - L.NODISC05.you, x: lerp(0.24, 1.5, side), z, p: 0.74 * (t - q.r) + 0.15, m: walk, head: E.sio(seg(t, q.without - 0.3, q.without + 0.35)), dark: seg(t, q.without + 0.2, q.without + 0.9) }; }
function cam05(t) { const q = H605(), d = Math.max(0, t - q.r + 0.18), z1 = -1.7 + 1.1 * (d + 0.35 * (Math.exp(-d / 0.35) - 1)), u = E.sio(seg(t, q.without - 0.05, q.without + 1.5)), C = S4.CORRIDOR_END.cam; return { ...C, x: lerp(0.05, 0.2, u), y: lerp(1.25, 2.35, u), z: lerp(z1, 3.55, u), pitch: lerp(0.115, 0.47, u) }; }
function scene605() {
  shot({ id: '6.05', rows: ['6.05', '6.06'], fast: () => { const q = H605(); return [[q.without + 0.2, q.next + 0.6]]; }, draw(ctx, t) {
    const q = H605(), off = (i) => 1 - E.sio(seg(t, q.r + 0.32 + 0.24 * i, q.r + 0.6 + 0.24 * i)), again = (i) => { const a = q.drive + 0.1 + 0.3 * ((i * 5) % 7); return t < a ? 0 : (0.62 + 0.38 * Math.cos((t - a) * 6)) * seg(t, a, a + 0.1); };
    L.nightShift(ctx, t, { cam: cam05(t), s: disc05(t), you: you05(t), calls: (i) => Math.max(off(i), again(i)), relit: [2, 3, 4, 5, 6, 7].map((i) => [1.55 + Math.floor(i / 2) * 3.1 + (i % 2 ? 1.2 : 0) + 0.59, i % 2 ? 1 : -1, again(i)]).filter((r) => r[2] > 0) });
  }, out: { k: 'fn', lead: 0.44, dur: 1.3, fn(ctx, u, before, after, t) { // the ring on the floor fills with warm light, and that is the pool of light around you before the page
    if (u <= 0) return before(ctx); if (u >= 1) return after(ctx); const V = S4.view(cam05(t)), [cx, cz, R] = L.RING06, C = V.p(cx, 0, cz), rx = R * C[2], ry = Math.abs(V.p(cx, 0, cz - R)[1] - V.p(cx, 0, cz + R)[1]) / 2, my = (V.p(cx, 0, cz - R)[1] + V.p(cx, 0, cz + R)[1]) / 2, warm = E.sio(seg(u, 0.02, 0.32)), w = E.sio(seg(u, 0.2, 0.9)), P = [948, 921], M = [lerp(C[0], P[0], w), lerp(my, P[1], w)], s = lerp(1.2, 1, w), Q = lerp(rx * 0.94, 2300, E.sio(seg(u, 0.24, 1)) ** 1.6), sy = lerp(ry / rx, 1, E.sio(seg(u, 0.24, 0.6)));
    L.NODISC05.on = true; L.NODISC05.you = E.sio(seg(u, 0, 0.24)); before(ctx); L.NODISC05.on = false; L.NODISC05.you = 0; ctx.save(); ctx.globalAlpha *= 0.55 * warm; ctx.fillStyle = '#060824'; ctx.fillRect(-100, -100, 2120, 1280); ctx.restore(); const ring = Array.from({ length: 64 }, (_, i) => { const a = i / 64 * TAU, p = V.p(cx + (R - 0.03) * Math.cos(a), 0, cz + (R - 0.03) * Math.sin(a)); return [p[0], p[1]]; }); // where the disc stands it melts, and its light runs over the floor until the ring is full
    const [dx, dz] = L.track05(disc05(t)), D = V.p(dx, 0, dz), up = V.p(dx, 0.2, dz), melt = 1 - E.sio(seg(u, 0.03, 0.3)), pour = lerp(0, 2.35 * rx, E.outC(seg(u, 0.02, 0.36))), soft = 0.16;
    if (pour > 1) { S4.wash(ctx, lerp(D[0], C[0], warm), lerp(D[1], my, warm), rx * lerp(0.5, 2.1, warm), '#ffb452', 0.5 * seg(u, 0.02, 0.1), { op: 'screen', sy: 0.62 }); clipTo(ctx, poly(ring), () => { ctx.save(); ctx.translate(D[0], D[1]); ctx.scale(1, 0.62); ctx.fillStyle = gradR(ctx, 0, 0, pour, [0, '#fff6d0'], [0.4, '#ffe39a'], [1 - soft, '#ffc766'], [1, 'rgba(255,170,80,0)']); ctx.fillRect(-3 * rx, -3 * rx, 6 * rx, 6 * rx); ctx.restore(); }); ctx.save(); ctx.globalAlpha *= warm; wire(ctx, poly([...ring, ring[0]]), '#fff6d2', 9, 0.9); ctx.restore(); }
    if (melt > 0.01) { ctx.save(); ctx.globalAlpha *= 0.3 * melt; ctx.translate(0, 2 * D[1]); ctx.scale(1, -1); K.machine(ctx, up[0], up[1], 0.17 * D[2], t, { think: 0, on: 1, glowA: 0.3 }); ctx.restore(); const r = 0.17 * D[2] * lerp(0.25, 1, melt); ctx.save(); ctx.globalAlpha *= seg(melt, 0, 0.3); K.machine(ctx, up[0], lerp(D[1] - r, up[1], melt), r, t, { think: 0.6, on: 1 }); ctx.restore(); }
    const a = E.sio(seg(u, 0.2, 0.42)); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; L.onSheet(ctx, (c) => { c.save(); c.translate(M[0], M[1]); c.scale(s, s); c.translate(-P[0], -P[1]); after(c); c.restore(); }, (c) => { c.translate(-960, -540); c.scale(2, 2); c.globalCompositeOperation = 'destination-in'; c.translate((M[0] + 960) / 2, (M[1] + 540) / 2); c.scale(1, sy); c.fillStyle = gradR(c, 0, 0, Q / 2, [0, '#000'], [0.78, '#000'], [1, 'rgba(0,0,0,0)']); c.fillRect(-4000, -4000, 8000, 8000); }, 4); ctx.restore(); }
  } } });
}

// =====================================================================================================================
// J · 6.26 to 6.28 · the wheel of life: the bright spot is a slit, through the slits you run, step by step. From above: twelve drawings on a strip of paper. It runs down, and the note comes round: WAITLIST · PINNED COMMENT
// =====================================================================================================================
function H626() { return HJ626(); }
const HJ626 = times('6.26', (S, at) => { const b = at('6.27'), c = at('6.28'); return { r: S.r('6.26'), films: S.w('films'), like: S.w('like'), made: S.w('made'), r27: S.r('6.27'), knowledge: b.w('knowledge'), soon: b.w('soon'), r28: S.r('6.28'), waitlist: c.w('waitlist'), pinned: c.w('pinned'), comment: c.w('comment'), next: S.r('6.29') }; });
/** The turning drum: slow, then so fast that the drawings run, then it runs down until the note stands in front */
const spin26 = memo(() => { const q = H626(), a = q.films - 0.2, b = q.films + 0.42, c = q.r27 - 0.1, d = q.pinned + 0.28, w = (t) => (t < a ? 0.5 : t < b ? lerp(0.5, 7, E.sio(seg(t, a, b))) : t < c ? 7 : 7 * (1 - seg(t, c, d)) ** 1.62), T0 = q.r - 1.2, dt = 1 / 240, F = [0]; for (let t = T0; t < d + 0.05; t += dt) F.push(F[F.length - 1] + w(t + dt / 2) * dt); const at = (t) => { const i = clamp((t - T0) / dt, 0, F.length - 1.001), j = Math.floor(i); return lerp(F[j], F[j + 1], i - j); }, shift = TAU / 24 - at(q.r + 0.12); return { phi: (t) => at(t) + shift + (t > d ? 0.02 * Math.exp(-2.6 * (t - d)) * Math.sin(7 * (t - d)) : 0), speed: w, end: F[F.length - 1] + shift, d }; });
const DRUM = [{ cx: 960, cy: 1247, R: 1250, el: 0.3 }, { cx: 960, cy: 1266, R: 760, el: 0.66 }, { cx: 1040, cy: 828, R: 636, el: 0.14 }];
function drum26(t) { const q = H626(), a = E.sio(seg(t, q.r27 - 0.2, q.r27 + 1.0)), b = E.sio(seg(t, q.r28 - 0.24, q.waitlist + 0.72)), m = (A, B, u) => ({ cx: lerp(A.cx, B.cx, u), cy: lerp(A.cy, B.cy, u), R: Math.exp(lerp(Math.log(A.R), Math.log(B.R), u)), el: lerp(A.el, B.el, u) }), D = m(m(DRUM[0], DRUM[1], a), DRUM[2], b), k = 1 + 0.022 * seg(t, q.waitlist + 0.6, q.next + 0.9); return { ...D, R: D.R * k, cy: D.cy + 18 * (k - 1) * 45 * 0.5 }; }
function scene626() {
  shot({ id: '6.26', rows: ['6.26', '6.27', '6.28'], fast: () => { const q = H626(); return [[q.r - 0.45, q.r + 0.85], [q.films - 0.2, q.r27 + 1.1], [q.r28 - 0.25, q.waitlist + 0.75]]; }, draw(ctx, t) {
    const q = H626(), D = drum26(t), Z = spin26(), v = E.sio(seg(t, q.films - 0.1, q.films + 0.26)) * (1 - E.sio(seg(t, q.r27 - 0.05, q.r27 + 0.6))), sp = Z.speed(t);
    if (t > q.r27 - 0.25) { L.drawingRoom(ctx, t, D); const b = E.sio(seg(t, q.r28 - 0.24, q.waitlist + 0.72)); if (b > 0.12) L.oilLamp(ctx, 226 - 620 * (1 - b), 886 + 520 * (1 - b), 540 * lerp(1.35, 1, b), t, E.sio(seg(b, 0.12, 0.7))); }
    L.zoetrope(ctx, t, D, { phi: Z.phi(t), v, smear: v > 0.98 ? 0 : Math.min(0.12, sp / 60), note: t > q.r27 + 0.3 ? Z.phi(t) - Z.end : null, lit: 1 });
    const c = E.sio(seg(t, q.r28 - 0.1, q.waitlist + 0.9)); if (c > 0) L.jarNear(ctx, 1640 + 90 * (1 - c), 600 + 620 * (1 - c));
  }, out: { k: 'fn', lead: 0.58, dur: 1.38, fn(ctx, u, before, after, t) { // we go up to the note until it is the envelope, the room around it changes hands
    if (u <= 0) return before(ctx); if (u >= 1) return after(ctx); const N = L.noteAt(drum26(t), spin26().phi(t) - spin26().end), T = L.LETTER, e = E.sio(seg(u, 0, 0.9)), W = Math.exp(lerp(Math.log(N.w), Math.log(1400), e)), X = lerp(N.x, T.x, e), Y = lerp(N.y, T.y, e), r = T.r * e, w1 = E.sio(seg(u, 0.36, 0.64)), w2 = E.sio(seg(u, 0.44, 0.88));
    ctx.save(); ctx.translate(X, Y); ctx.rotate(r); ctx.scale(W / N.w, W / N.w); ctx.translate(-N.x, -N.y); before(ctx); const bare = E.sio(seg(u, 0.1, 0.34)); if (bare > 0) { ctx.globalAlpha *= bare; fill(ctx, K.rrect(N.x - N.w / 2 + 3, N.y - N.h / 2 + 4, N.w - 6, N.h - 9, 3), grad(ctx, N.x - N.w / 2, 0, N.x + N.w / 2, 0, '#fff3d6', [0.6, '#fbe3bd'], '#e9c19c')); } ctx.restore(); const go = (c) => { c.save(); c.translate(X, Y); c.rotate(r - T.r); c.scale(W / 1400, W / 1400); c.translate(-T.x, -T.y); after(c); c.restore(); };
    if (w2 > 0) { ctx.save(); ctx.globalAlpha *= w2; L.onSheet(ctx, go, null, 4); ctx.restore(); } if (w1 > 0 && w2 < 1) { ctx.save(); ctx.save(); ctx.translate(X, Y); ctx.rotate(r); ctx.beginPath(); ctx.rect(-W / 2, -W * 0.312, W, W * 0.624); ctx.restore(); ctx.clip(); ctx.globalAlpha *= w1; L.onSheet(ctx, go, null, 4); ctx.restore(); }
    const m = E.io(seg(u, 0.06, 0.5)), pa = seg(u, 0, 0.08) * (1 - seg(u, 0.56, 0.72)); if (pa > 0) { const k = W / N.w, rr = lerp(0.036 * drum26(t).R * k, 0.066 * W, m), px = X, py = Y + lerp(-N.h * 0.5 * k + 0.052 * drum26(t).R * k, -0.0145 * W, m); ctx.save(); ctx.globalAlpha *= pa; fill(ctx, K.ell(px + rr * 0.2, py + rr * 0.3, rr, rr * 0.95), 'rgba(60,24,40,.4)'); K.solid(ctx, circ(px, py, rr), { fill: mixc('#f0b030', '#ee8a2c', m), light: [-0.6, -0.8], lit: mixc('#fff6c8', '#ffc980', m), litW: rr * 0.6, shade: mixc('#a05c1c', '#a64a26', m), shadeW: rr * 0.7 }); ctx.restore(); }
  } } });
}
/** The slit that stands nearest to the middle: [x, y, width, height] */
function slitNow(t) { const D = drum26(t), g = TAU / 12, p = spin26().phi(t), a = p + g / 2 - g * Math.round((p + g / 2) / g), c = Math.cos(D.el), s = Math.sin(D.el); return [D.cx + D.R * Math.sin(a), D.cy + Math.cos(a) * s * D.R - 0.96 * c * D.R, 0.106 * D.R * Math.cos(a), 0.36 * c * D.R]; }


// =====================================================================================================================
// N, O · 6.42 to 6.44 · you look down: the car key in your open hand. Its shine flies to the wall and is the light of a window, the first of very many mornings. Under each of them the empty grade shuts to
// a golden dot and falls. We go down with the dots: on the dark boards they lie in a row, the disc rolls after them and takes every one. Where the row ends it stands still, turns round once, and there is only dark
// =====================================================================================================================
const HB642 = times('6.42', (S, at) => { const b = at('6.43'), c = at('6.44'); return { r: S.r('6.42'), why: S.w('why'), doIt: S.w('do', 1), it: S.w('it'), r43: S.r('6.43'), never: b.w('never'), grade: b.w('grade'), r44: S.r('6.44'), good: c.w('good'), least: c.w('least') - 0.08, so: c.w('far') - 0.22, far: c.w('far'), next: S.r('6.45') }; });
function H642() { return HB642(); }
const DOWN42 = { x: -1.9, y: 1.55, z: -1.35, yaw: 1.3, pitch: 0.8, F: 1000, cx: 960, cy: 540, near: 0.25 }, WALL43 = { x: -2.5, y: 1.62, z: -1.9, yaw: Math.PI / 2, pitch: 0, F: 960, cx: 1330, cy: 430 }, LOW44 = { x: -1.7, y: 0.42, z: -2.5, yaw: 0.85, pitch: 0, F: 1200, cx: 960, cy: 460 };
function view642(t) { const q = H642(); return S4.view(S4.viewWay(t, DOWN42, [[q.r - 0.9, 2.2, { y: 1.47, x: -1.86 }], [q.it - 0.02, 1.04, WALL43, E.sio], [q.it + 0.5, 3, { x: -2.2 }], [q.r44 - 0.5, 1.3, LOW44, E.sio], [q.r44 + 0.42, q.far - q.r44 + 0.1, { x: 0.62 }, (x) => lerp(x, E.sio(x), 0.7)], [q.far + 0.2, 1.6, { x: 0.78, z: -2.36 }]])); }
/** The hand comes up into the picture and sinks out of it again when we raise our eyes */
function hand642(t) { const q = H642(), up = 1 - E.outC(seg(t, q.r - 0.3, q.r + 0.75)), off = E.in(seg(t, q.it + 0.06, q.it + 0.9)); return [1180 + 40 * up + 190 * off + 4 * sway(t, 2, 0.9), 590 + 380 * up + 980 * off + 5 * breath(t), 3.35, 0.05 * up + 0.1 * off + 0.008 * sway(t, 5, 0.7)]; }
const hit644 = (i) => { const q = H642(); return q.good + (i * (q.least - q.good)) / 8; };
/** How far the disc has rolled (m along the corridor) */
function roll644(t) { const v = 3.2 / (hit644(8) - hit644(0)), T = t - hit644(8); return T <= 0 ? L.TRAIL[8][0] + v * T : L.TRAIL[8][0] + 0.32 * (1 - Math.exp((-v / 0.32) * T)); }
const open643 = (i) => H642().grade - 0.14 + 0.034 * i; // when the empty grade under morning i shuts
/** Dot i of the wall: out of its ring, down on the boards, two small bounces, and with us into the row */
function drop643(t, i) {
  const T = t - open643(i) - 0.24, q = H642(); if (T <= 0) return null; const f = Math.sqrt((2 * L.DOT43.y) / 9.81), b1 = 0.33, b2 = 0.17, y = T < f ? L.DOT43.y - 4.905 * T * T : T < f + b1 ? 0.52 * ((T - f) / b1) * (1 - (T - f) / b1) : T < f + b1 + b2 ? 0.13 * ((T - f - b1) / b2) * (1 - (T - f - b1) / b2) : 0;
  const u = E.sio(seg(t, q.r44 - 0.45 + 0.012 * i, q.r44 + 0.62 + 0.012 * i)), z = -0.02 - (0.32 + 0.16 * S4.rn(i)) * E.outQ(clamp(T / 1.1)), x = L.DOT43.x(i) + 0.05 * (S4.rn(i + 7) - 0.3) * clamp(T / 0.6), to = L.TRAIL[i] ?? [x, z];
  return { at: [lerp(x, to[0], u), Math.max(0.003, y), lerp(z, to[1], u)], tip: T * 10, flat: E.sio(seg(T, f - 0.06, f + b1 + 0.05)), a: i < 9 ? 1 : 1 - u };
}
function scene642() {
  shot({ id: '6.42', rows: ['6.42', '6.43', '6.44'], fast: () => { const q = H642(); return [[q.r - 0.5, q.r + 0.7], [q.it, q.it + 1.0], [q.r44 - 0.48, q.r44 + 0.75]]; }, draw(ctx, t) {
    const q = H642(), V = view642(t), fly = seg(t, q.it - 0.02, q.it + 0.74), dark = E.sio(seg(t, q.r44 - 0.4, q.r44 + 0.6)), out = (i) => lerp(1, 0.05, E.sio(seg(t, q.r44 - 0.42 + 0.012 * (19 - i), q.r44 + 0.32 + 0.012 * (19 - i)))), H = hand642(t), P = L.shineAt(...H);
    const b = lerp(0.42, 1, E.sio(seg(t, q.it + 0.1, q.it + 0.95))) * (1 - dark), lit = (i) => (i === 0 ? (fly >= 1 ? 1 : 0) : E.outC(seg(t, q.it + 0.36 + 0.05 * i, q.it + 0.8 + 0.05 * i))) * out(i);
    L.morningWall(ctx, V, { b, lit, sun: 1 - dark, ring: (i) => { const T = t - open643(i); return { pop: seg(t, q.it + 0.56 + 0.035 * i, q.it + 0.92 + 0.035 * i), go: seg(T, 0, 0.24), gold: E.sio(seg(T, 0.02, 0.18)) }; } });
    if (fly > 0 && fly < 1) L.shineToWall(ctx, V, P, 0, fly); else if (fly >= 1 && fly < 1.001) { const a = 1 - E.sio(seg(t, q.it + 0.74, q.it + 1.1)); if (a > 0) L.shineToWall(ctx, V, P, 0, 1, a); }
    // the disc and its row
    const X = roll644(t), taken = Array.from({ length: 9 }, (_, i) => t >= hit644(i)), n = taken.reduce((m, _, i) => m + E.sio(seg(t, hit644(i) - 0.08, hit644(i) + 0.14)), 0), hot = Math.max(0, ...taken.map((_, i) => E.sio(seg(t, hit644(i) - 0.12, hit644(i) + 0.03)) * Math.exp(-Math.max(0, t - hit644(i) - 0.03) * 5))), near = Math.exp(-(((X - 0.95) / 0.75) ** 2)), low = seg(t, q.r44 - 0.3, q.r44 + 0.3);
    if (low > 0) L.smallBoots(ctx, V, 0.9, -0.16, near * 0.9);
    for (let i = 19; i >= 0; i--) { const d = drop643(t, i); const left = i < 9 ? 1 - seg(t, hit644(i), hit644(i) + 0.13) : 1; if (d && left > 0) L.dotInHall(ctx, V, d.at, 0.052 * (0.35 + 0.65 * left), { flat: d.flat, tip: d.tip, glow: 0.3 + (i < 9 ? 0.35 * Math.exp(-(((d.at[0] - X - 0.5) / 0.5) ** 2)) * low : 0), a: d.a }); }
    if (t > q.r44 - 0.1) { const spin = -TAU * E.io(seg(t, q.so - 0.14, q.far + 0.72)), rest = E.sio(seg(t, q.far + 0.5, q.next)); L.wheelDisc(ctx, V, t, { X, Z: -0.98, turn: X / L.WHEEL, head: spin, on: 0.42 + 0.058 * n + 0.22 * hot - 0.2 * rest, a: seg(t, q.r44 + 0.1, q.r44 + 0.34), beam: 0.5 + 0.5 * E.sio(seg(t, q.so - 0.2, q.so + 0.2)) - 0.3 * rest, beads: taken.flatMap((y, i) => (y ? [{ at: Math.PI / 2 - roll644(hit644(i)) / L.WHEEL, s: E.back(seg(t, hit644(i), hit644(i) + 0.22)) }] : [])) }); }
    const lx = 1 - E.sio(seg(t, q.r44 - 0.25, q.r44 + 0.55)), f = V.p(-1.4, 0, -1.18); if (low > 0 && f[3] > 0.3) L.legsNear(ctx, f[0] - 900 * lx, f[1], f[2] / 1091, Math.exp(-(((X + 1.3) / 0.5) ** 2)));
    // the hand
    if (t < q.it + 1) { L.keyInHand(ctx, t, ...H); const e = E.outC(seg(t, q.doIt - 0.14, q.doIt + 0.12)) * (1 - 0.75 * seg(fly, 0.02, 0.3)); L.shine(ctx, P[0], P[1], 150, e, 0.3 + 0.5 * (t - q.doIt)); }
  }, out: { k: 'fn', lead: 0.45, dur: 1.42, fn(ctx, u, before, after, t) { // in the dark ahead of the disc stands a line of light. It is the gap between two doors, and they take the dark hallway with them to both sides
      if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
      const X = 1262, crack = E.sio(seg(u, 0.02, 0.2)), open = E.sio(seg(u, 0.2, 0.97)), a = X - 2.5 * crack - open * (X + 40), b = X + 2.5 * crack + open * (1990 - X), dx = 300 * (1 - E.sio(seg(u, 0.24, 0.98)));
      if (open > 0) clipTo(ctx, poly([[a - 2, -100], [b + 2, -100], [b + 2, 1180], [a - 2, 1180]]), () => room645(ctx, t));
      L.onSheet(ctx, (c) => before(c), null, 4); // both doors carry the picture they were painted with
      const im = L.ownSheet(4), k = ctx.canvas.width / 1920;
      if (open > 0) { clipTo(ctx, poly([[a - 3, -100], [b + 3, -100], [b + 3, 1180], [a - 3, 1180]]), () => room645(ctx, t));
        for (const [x0, x1, move] of [[-100, a, a - X], [b, 2100, b - X]]) if (x1 > -40 && x0 < 1960) clipTo(ctx, poly([[x0, -100], [x1, -100], [x1, 1180], [x0, 1180]]), () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(im, move * k, 0); ctx.restore(); }); }
      const g = crack * (1 - seg(open, 0.5, 1)); // light on the edges of the doors, and out into the dark
      if (g > 0) { for (const [x, d] of [[a, -1], [b, 1]]) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= g; ctx.fillStyle = grad(ctx, x, 0, x + d * (150 + 240 * open), 0, 'rgba(255,214,160,.75)', [0.18, 'rgba(255,196,150,.32)'], 'rgba(255,190,150,0)'); ctx.fillRect(Math.min(x, x + d * 420), -100, 420, 1280); ctx.restore(); line(ctx, [[x, -100], [x, 1180]], '#fff6e0', 5, { a: g, cap: 'butt' }); } if (open < 0.02) { ctx.save(); ctx.globalAlpha *= crack; ctx.fillStyle = '#fffaea'; ctx.fillRect(a, -100, b - a, 1280); ctx.restore(); } }
      L.liftFrame(ctx, t, { dx }); you645(ctx, t);
    } } });
}

// =====================================================================================================================
// P · 6.45 and 6.46 · Monday: the lift opens, somebody waits at your table with a file in both arms and sits up when you come. This morning: the same place, the same size, the same movement,
// and it is your daughter. Between the two only the sun goes once through the picture; you stand still in it
// =====================================================================================================================
const HB645 = times('6.45', (S, at) => { const b = at('6.46'), c = at('6.47'); return { r: S.r('6.45'), mon: S.w('Monday'), some: S.w('somebody'), count: S.w('counting'), r46: S.r('6.46'), her: b.w('daughter'), r47: S.r('6.47'), have: c.w('have') }; });
function H645() { return HB645(); }
var PULL47, BARE47, INK47; // while the sheet comes down and the camera goes back: how near it still is, the picture without you, and how much one can read (at first it only blinds you)
/** What both of them do, counted from the first word of the line: they wait, they look up, they sit or stand up straight, they hold something out to you */
function waits645(t, r) { const s = t - r; return { up: E.back(seg(s, 2.12, 2.74), 1.25), out: E.sio(seg(s, 2.5, 3.0)) + 0.012 * sway(t, 6) * seg(s, 3.0, 3.4), look: lerp(-0.55, 0.42, E.sio(seg(s, 1.98, 2.42))), tap: 1 - seg(s, 1.7, 1.95) }; }
function sun645(t) { const q = H645(), a = [396 + 3 * (t - q.r), 372 - 1.6 * (t - q.r)], e = ease(t, q.r46 - 0.5, 0.66, E.sio); return [lerp(a[0], L.SUN[0], e), lerp(a[1], L.SUN[1], e)]; }
const SIT45 = { x: 800, y: 858, h: 548 };
function room645(ctx, t) { L.mondayOffice(ctx, t, sun645(t)); L.sideShadow(ctx, SIT45.x + 50, SIT45.y, 430, 0.5, '#4a4690'); L.somebodyWaits(ctx, t, SIT45, waits645(t, H645().r)); L.sideShadow(ctx, L.YOU.x, L.YOU.y, L.YOU.h, 0.5 * ease(t, H645().some - 0.75, 0.5), '#4a4690'); }
function room646(ctx, t) { L.warmHall(ctx, L.HALLCAM, t, { cross: 1, curtain: 0, box: 0 }); L.sideShadow(ctx, L.HER.x, L.HER.y, L.HER.h, 0.5); L.sheWaits(ctx, t, L.HER, waits645(t, H645().r46)); L.sideShadow(ctx, L.YOU.x, L.YOU.y, L.YOU.h, 0.5); }
/** You: out of the lift, past the lens, two steps to your table; then only your head turns */
function you645(ctx, t, { glow = 0, a = 1, turned = 1 } = {}) {
  const q = H645(), t0 = q.r + 0.0, t1 = q.some - 0.34, u = seg(t, t0, t1), e = 1 - (1 - u) ** 1.75, go = 1 - ease(t, t1 - 0.34, 0.36), Z = lerp(0.62, 3.163, e), X = lerp(0.86, -0.34, e ** 0.8), k = 1200 / Z, Y = u >= 1 ? L.YOU : { x: 1259 + X * k, y: 383 + 1.376 * k, h: 1.7028 * k };
  const h = ease(t, q.some - 0.62, 0.55, E.sio) * turned; if (Y.x - 0.2 * Y.h > 1980) return;
  L[Y.h > 1010 ? 'youNear' : 'youBack'](ctx, Y.x, Y.y, Y.h, t, { a, head: h, look: 0.3 * h, tilt: 0.05 * h, wind: 0.3 + 0.5 * go, turn: 0.55 * go * Math.sin(TAU * 2 * e), rimW: Math.min(10, 5 * Y.h / 646) + 5 * glow, shadeA: 0.5 - 0.2 * glow, walk: go > 0 ? { p: 2 * e, m: go } : null, tint: u < 0.8 ? ['#141245', 0.62 * (1 - E.sio(seg(u, 0.16, 0.8)))] : null });
}
function scene645() {
  shot({ id: '6.45', rows: ['6.45'], creep: () => [{ at: [2500, 560], from: H645().r + 0.9, rate: 0.022, soft: 0.5 }], draw(ctx, t) { room645(ctx, t); depth(ctx, 2.2, (c) => L.liftFrame(c, t)); you645(ctx, t); }, fast: () => [[H645().r - 0.4, H645().r + 1.2]],
    out: { k: 'fn', lead: 0.45, dur: 1.35, fn(ctx, u, before, after, t) { // the sun wanders over the glass and sweeps through the room: where it has been, it is the hallway this morning
      if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
      const T = -0.2, x = lerp(-760, 2820, E.sio(seg(u, 0.03, 1))), at = (y) => x + T * (y - 540), s = sun645(t), near = Math.max(0, 1 - Math.abs(x - L.YOU.x) / 520);
      if (x < 2160) { room645(ctx, t); depth(ctx, 2.2, (c) => L.liftFrame(c, t)); S4.wash(ctx, ...s, 620, '#ffe2a6', 0.75 * E.sio(seg(u, 0, 0.3)), { op: 'screen' }); }
      if (x > -160) clipTo(ctx, poly([[-200, -100], [at(-100), -100], [at(1180), 1180], [-200, 1180]]), () => { room646(ctx, t); L.nearCoat(ctx, t); });
      ctx.save(); ctx.transform(1, 0, T, 1, -T * 540, 0); // first gold that only adds light, then the white core in which the one becomes the other
      ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = grad(ctx, x - 700, 0, x + 620, 0, [0, 'rgba(255,190,96,0)'], [0.22, 'rgba(255,196,104,.3)'], [0.42, 'rgba(255,214,130,.95)'], [0.6, 'rgba(255,214,130,.95)'], [0.8, 'rgba(255,186,110,.3)'], [1, 'rgba(255,170,100,0)']); ctx.fillRect(x - 700, -200, 1320, 1500);
      ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = grad(ctx, x - 250, 0, x + 250, 0, [0, 'rgba(255,236,176,0)'], [0.3, 'rgba(255,240,190,.75)'], [0.42, '#fff6d8'], [0.58, '#fff6d8'], [0.7, 'rgba(255,240,190,.75)'], [1, 'rgba(255,236,176,0)']); ctx.fillRect(x - 250, -200, 500, 1500); ctx.restore();
      you645(ctx, t, { glow: E.sio(near) });
    } } });
}
function scene646() {
  shot({ id: '6.46', rows: ['6.46'], creep: () => [{ at: [-640, 620], from: H645().r46 + 0.85, rate: 0.022, soft: 0.5 }], draw(ctx, t) { room646(ctx, t); depth(ctx, 2.8, (c) => L.nearCoat(c, t)); you645(ctx, t); }, fast: () => [[H645().r47 - 0.5, H645().r47 + 1.4]],
    out: { k: 'fn', lead: 0.46, dur: DOWN47, fn(ctx, u, before, after, t) { // she holds out her hand, and the sheet comes down between you. The sun in the window lies exactly in its last empty box. Then the camera goes back, and it is the first picture of the film
      if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
      const D = DOWN47, LAND = 0.444 / D, hit = Math.max(0, u - LAND) * D, fall = seg(u, 0, LAND), dyAt = (v) => { const f = seg(v, 0, LAND), h = Math.max(0, v - LAND) * D; return f < 1 ? -935 * (1 - f ** 2.1) : -9 * Math.exp(-h * 11) * Math.abs(Math.sin(h * 24)); }, OPEN = 0.08 / D, dy = dyAt(u), back = E.sio(seg(u, LAND + 0.1 / D, 1)), out = seg(u, LAND, LAND + 0.19 / D), Q1 = L.pathQ(1);
      BARE47 = 1; PULL47 = 1 - back; INK47 = lerp(0.15, 1, E.sio(seg(u, 1.0 / D, 1.62 / D)));
      if (out < 1) {
        room646(ctx, t); depth(ctx, 2.8, (c) => L.nearCoat(c, t)); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= 0.17 * E.sio(fall); ctx.fillStyle = '#4a4488'; ctx.fillRect(-100, -100, 2120, 1280); ctx.restore();
        fill(ctx, circ(0, 0, 0), '#000'); ctx.save(); ctx.globalAlpha *= 0.5 * E.sio(fall); ctx.fillStyle = grad(ctx, 0, Q1.foot - 34, 0, Q1.foot + 26, 'rgba(30,18,60,0)', [0.55, 'rgba(30,18,60,.9)'], 'rgba(30,18,60,0)'); ctx.fillRect(-100, Q1.foot - 34, 2120, 60); ctx.restore();
        if (u > LAND + OPEN) L.onSheet(ctx, (c) => { c.translate(0, dy); clipTo(c, poly(L.pageOf(Q1)), () => after(c)); }, null, 4);
        else { // it falls so fast that one cannot read it: the picture of the sheet, smeared along its way while the shutter is open
          ctx.save(); ctx.globalAlpha *= 0; L.onSheet(ctx, (c) => clipTo(c, poly(L.pageOf(Q1)), () => after(c)), null, 4); ctx.restore(); const k = ctx.getTransform().d;
          L.smeared(ctx, L.ownSheet(4), 0, dy * k, 0, (dyAt(u - OPEN) - dy) * k);
        }
        const E0 = L.pageOf(Q1), sharp = seg(u, LAND, LAND + 0.05 / D); line(ctx, [[E0[3][0], E0[3][1] + dy], [E0[4][0], E0[4][1] + dy]], '#fff3cf', 5, { a: 0.9 * sharp * (1 - out), cap: 'butt' });
        if (out > 0) { ctx.save(); ctx.globalAlpha *= out; L.onSheet(ctx, (c) => after(c), null, 5); ctx.restore(); }
      } else after(ctx);
      const Y = L.pathQ(1 - back).you, w = E.sio(seg(u, LAND - 0.06 / D, LAND + 0.45 / D)), h = 1 - E.sio(seg(u, LAND + 0.03 / D, LAND + 0.5 / D)); BARE47 = PULL47 = INK47 = undefined;
      const o = { head: h, look: 0.3 * h - 0.0 * w, tilt: 0.05 * h, wind: 0.3 + 0.6 * Math.exp(-hit * 4) * E.outC(clamp(hit / 0.14)) };
      if (w > 0) L.youBack(ctx, Y.x, Y.y, Y.h, t, { ...o, light: 0, rimW: 1.4 }); if (w < 1) L.youBack(ctx, Y.x, Y.y, Y.h, t, { ...o, light: 1, a: 1 - w, rimW: Math.max(1.4, 5 * Y.h / 646) });
    } } });
}

export default (T) => { LOOK = looker(T); return timed(T, SHOTS); };
