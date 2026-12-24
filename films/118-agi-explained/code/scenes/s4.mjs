import * as K from '../lib/f118_kit.mjs';
import * as L from '../lib/f118_s3.mjs';
import * as S4 from '../lib/f118_s4.mjs';
import { R, timed } from '../lib/f118_rows.mjs';
const { P, E, seg, go, lerp, clamp, sway, breath, spring, shake, prng, fill, clipTo, line, wire, poly, blob, circ, ell, rrect, join, solid, form, curve, curveOpen, limb, xf, ik, speck, speckR, glow, halo, grad, gradR, rgba, mixc, type, textW, pat, drop, tickbox, check, persp, rise, source } = K;
const { rn, TAU, RAD, cam, camPath, along, eye, eyeMix, eyePath, flatOn, ALL, SKIND, SK4, SLEEVED, hw, hwW, hwTip, sheet, penHand, bent, plate } = L;
const { SG, DAY } = S4;
const shadeLow = (ctx, a = .5, col = SG.foot, y0 = 806, y1 = 1100) => { if (!MUTE) L.shadeLow(ctx, a, col, y0, y1); };

const CLAY = SLEEVED('#c98a62', '#f3c79c', '#7d4a3a', '#54302c');
let MUTE = 0; const quiet = (f) => { MUTE++; try { return f(); } finally { MUTE--; } };   // while two pictures are drawn, the dark foot is laid once by the transition
const asOne = (u, f, dB) => (c) => L.layer(c, dB, clamp(u / f));
const aff = (A, B) => { const [p, q, r] = A, [P0, Q0, R0] = B, a = [q[0] - p[0], q[1] - p[1]], b = [r[0] - p[0], r[1] - p[1]], d = a[0] * b[1] - b[0] * a[1], C = [Q0[0] - P0[0], Q0[1] - P0[1]], D = [R0[0] - P0[0], R0[1] - P0[1]], m = [(C[0] * b[1] - D[0] * a[1]) / d, (C[1] * b[1] - D[1] * a[1]) / d, (D[0] * a[0] - C[0] * b[0]) / d, (D[1] * a[0] - C[1] * b[0]) / d]; return [...m, P0[0] - m[0] * p[0] - m[2] * p[1], P0[1] - m[1] * p[0] - m[3] * p[1]]; };

// ---------- times: only rows and words. LOOK(row).w('phrase') = start of the phrase in that row, .we = its end ----------
let LOOK = null;
const looker = (T, R) => (row) => { const g = (k, ph, nth, from) => { try { return T[k](ph, nth ?? 0, (from ? R[from] : R[row]) - .06); } catch { console.warn(`[s4] phrase not found: ${row} "${ph}"`); return R[row] + .5; } }; return { r: (id) => R[id], w: (ph, nth, from) => g('G', ph, nth, from), we: (ph, nth, from) => g('GE', ph, nth, from), T, R }; };
const memo = (row, f) => { let v = null; return () => v || (v = f(LOOK(row))); };

// ====================================================================================================================
// 4.01 / 4.02  glass doors, a badge, a slip
// ====================================================================================================================
const T1 = memo('4.01', (S) => ({ in: S.T.MR(3), work: S.w('work'), easy: S.w('easy'), is: S.w('is'), r2: S.r('4.02'), pay: S.w('pay', 0, '4.02'), you: S.w('you', 0, '4.02'), r3: S.r('4.03') }));
const C1 = (t) => { const Q = T1(); return cam(camPath(t, [960, 540, 1], [[Q.in, Q.easy - Q.in, [966, 528, 1.045], E.sio], [Q.easy + .1, 1.35, [1226, 386, 1.52], E.io]])); };
const gap01 = (C) => { const a = C.p(S4.GD.x0 + 22.5, 0), b = C.p(S4.GD.x1 - 22.5, 0), w = b[0] - a[0]; return { x: a[0] + w / 2, y: C.Y(436), w, h: w * 1.5 }; };   // the open gap of the doors on the screen
function draw401(ctx, t) {
  const Q = T1(), C = C1(t), hit = Q.is - .06, op = E.ioC(seg(t, Q.easy - .12, Q.easy + .72));
  S4.facade(ctx, C, t, { inside: op > 0 ? (c) => { const g = gap01(C); c.save(); c.translate(g.x, g.y); c.scale(g.w / 1500, g.w / 1500); c.translate(-960, -540); quiet(() => draw403(c, t)); c.restore(); } : null, open: op, drift: 46 * seg(t, Q.in, Q.r3 + 1) });
  const sl = E.out(seg(t, Q.pay - .22, Q.pay + .34)) * .97; S4.terminal(ctx, C, t, { lamp: E.sio(seg(t, hit, hit + .16)), slip: sl, bar: E.outC(seg(t, Q.you - .06, Q.you + .34)) });
  // your hand holds the badge to the reader
  const inn = E.io(seg(t, Q.in + .75, hit)), out = E.in(seg(t, hit + .3, hit + .95)), z = C.z; if (inn > 0 && out < 1) { const tx = S4.GD.term[0] + 60 + 520 * (1 - inn) + 620 * out, ty = S4.GD.term[1] + 84 + 460 * (1 - inn) + 420 * out - 6 * shake(t, hit, { f: 4, d: 8 }), [x, y] = C.p(tx, ty); K.hand(ctx, 'pinch', x, y, .82 * z, t, { light: DAY, r: .12, sleeveLen: 900, item: (c, k) => { const p = k.P(-26, -46); S4.badge(c, p[0], p[1], .92 * k.s, -.1); } }); }
  shadeLow(ctx, .5);
}

// ====================================================================================================================
// 4.03 / 4.04  MONDAY 9:00 · the laptop opens, half the list is done · one of the tasks unfolds
// ====================================================================================================================
const T3 = memo('4.03', (S) => ({ in: S.r('4.03'), mon: S.w('Monday'), nine: S.w('nine'), open: S.w('open'), laptop: S.w('laptop'), half: S.w('half'), list: S.w('list'), checked: S.w('checked'), offE: S.we('off'), r4: S.r('4.04'), good: S.w('good', 0, '4.04'), too: S.w('too', 0, '4.04'), r5: S.r('4.05') }));
const C3 = (t) => { const Q = T3(), u = E.io(seg(t, Q.laptop - .1, Q.half + .85)), v = E.sio(seg(t, Q.in - .4, Q.laptop)); return eye(eyeMix({ ...S4.EYE3A, z: S4.EYE3A.z - 60 * (1 - v) }, S4.EYE3B, u)); };
function draw403(ctx, t) {
  const Q = T3(), C = C3(t), a0 = Q.open - .1, lid = 105 * E.sio(seg(t, a0, a0 + .92)) , hot = (i) => { const u = seg(t, Q.checked - .08 + i * .1, Q.checked + .5 + i * .1); return i < 4 ? Math.sin(Math.PI * u) : 0; }, op = E.io(seg(t, Q.r4 - .16, Q.r4 + .5));
  // the wall: a clock and the hour
  const wall = (c, k) => { const w = C.p(-800, 548, 955), b = C.p(-660, 494, 955); K.clock(c, w[0], w[1], 112 * k, t < Q.nine - .05 ? 8 : 9, t < Q.nine - .05 ? 59 : 0, { shadow: '#5f7f6c', rim: '#4f7264', light: DAY }); rise(c, t, [['MONDAY', Q.mon - .06], ['9:00', Q.nine - .06]], b[0], b[1], { size: 166 * k, col: P.ink, gap: .3 }); };
  const D = S4.desk403(ctx, C, t, { wall, lid: lid > 104.99 ? 105 : lid, screen: E.sio(seg(t, a0 + .5, a0 + 1)), ui: (c, M) => S4.listUI(c, M, { hot, band: E.sio(seg(t, Q.half - .1, Q.half + .3)) * (1 - op), open: op, page: seg(t, Q.r4 + .05, Q.good + .9) }) });
  // your hand lifts the lid by its front edge and lets go half way
  const inn = E.io(seg(t, a0 - .62, a0 - .02)), out = E.in(seg(t, a0 + .46, a0 + .95)), e = D.edge(330); if (inn > 0 && out < 1) K.hand(ctx, 'pinch', e[0] + 4 + 640 * (1 - inn) + 520 * out, e[1] + 6 + 420 * (1 - inn) + 640 * out, .92, t, { light: DAY, r: .16 - .1 * E.sio(seg(t, a0, a0 + .8)), close: 1 - Math.min(1, out * 3), sleeveLen: 1000 });
  shadeLow(ctx, .5);
}

// ====================================================================================================================
// 4.05 – 4.08  you with your coffee in a wide office · its window becomes forty projects. One take
// ====================================================================================================================
const T5 = memo('4.05', (S) => ({ in: S.r('4.05'), sit: S.w('sit'), coffee: S.w('coffee'), wond: S.w('wondering'), what: S.w('what'), r6: S.r('4.06'), best: S.w('best', 0, '4.06'), used: S.w('used', 0, '4.06'), match: S.w('match', 0, '4.06'), one: S.w('one', 0, '4.06'), forty: S.w('forty', 0, '4.06'), real: S.w('real', 0, '4.06'), free: S.w('freelance', 0, '4.06'), proj: S.w('projects', 0, '4.06'), r7: S.r('4.07'), just: S.w('just', 0, '4.07'), over: S.w('over', 0, '4.07'), half: S.w('half', 0, '4.07'), halfE: S.we('half', 0, '4.07'), r8: S.r('4.08'), took: S.w('took', 0, '4.08'), little: S.w('little', 0, '4.08'), more: S.w('more', 0, '4.08'), than: S.w('than', 0, '4.08'), year: S.w('year', 0, '4.08'), r9: S.r('4.09') }));
const C5 = (t) => { const Q = T5(); return cam(camPath(t, [1030, 752, .8], [[Q.in - .3, 2.5, S4.CAM5A, E.sio], [Q.r6 - .7, 1.75, S4.CAM5B, E.io], [Q.r7, 4.6, [1964, 213, 1.02], E.sio]])); };
function draw405(ctx, t, s, o = {}) {
  const Q = T5(), C = o.C || C5(t), z = C.z, F = S4.OF.floor, O = S4.OF.O, X = (x) => C.X(O[0] + x), Y = (y) => C.Y(O[1] + y); let scr = null;
  S4.office405(ctx, C, t); const lk = (k) => { const n = S4.HALF.indexOf(k); if (n < 0) return 0; const a = n ? Q.just - .1 + (n - 1) * .034 : Q.one - .04; return E.outC(seg(t, a, a + .3)); }, ck = (k) => { const n = S4.HALF.indexOf(k); if (n < 0) return 0; const a = n ? Q.just + (n - 1) * .034 : Q.one + .08; return seg(t, a, a + .42); };
  S4.windowGrid(ctx, C, t, { blind: seg(t, Q.r6 - .3, Q.used + .1), lit: lk, chk: ck });
  if (C.X(1000) > -40) scr = 1; if (C.X(740) > -40 || t < Q.r6) { const [yx0, yh] = S4.OF.you, yx = yx0 - 74 * E.io(seg(t, Q.what - .1, Q.what + .8)), h = yh * z, [px, py] = C.p(yx, F), lk2 = .5 * E.sio(seg(t, Q.wond - .1, Q.what + .5)); ctx.save(); ctx.globalAlpha *= .3; fill(ctx, ell(px - 40 * z, py + 14 * z, 330 * z, 34 * z), SG.foot); ctx.restore(); S4.swivel(ctx, px, py, h); S4.desk405(ctx, C, t, { page: 1, quad: o.quad }); K.du(ctx, px, py, h, t, { pose: 'sit', dir: 1, light: [.75, -.6], rim: '#c9f4ff', rimA: .9, look: lk2, lean: -.6 });
    S4.mugSide(ctx, px + 23.6 * h / 100, py - 42.2 * h / 100, .053 * h / 100, t, 1); } else if (scr) S4.desk405(ctx, C, t, { page: 1 });
  // the numbers on the wall
  const a = E.in(seg(t, Q.r7 - .32, Q.r7 - .02)), up = -26 * a;
  if (t < Q.r7 && t > Q.used - .1) { ctx.save(); ctx.globalAlpha *= 1 - a; ctx.translate(0, up); rise(ctx, t, [['OCTOBER', Q.used - .06], ['2025', Q.used + .06]], X(112), Y(168), { size: 46 * z, font: 'sans', weight: 600, col: '#3b5c52', track: .06 }); rise(ctx, t, [['1', Q.one - .05], ['IN', Q.one + .3], ['40', Q.forty - .04]], X(104), Y(410), { size: 252 * z, col: P.ink, gap: .2 }); rise(ctx, t, [['REAL', Q.real - .04], ['FREELANCE', Q.free - .04]], X(112), Y(512), { size: 60 * z, font: 'sans', weight: 600, col: P.ink, track: .03 }); rise(ctx, t, [['PROJECTS', Q.proj - .04]], X(112), Y(586), { size: 60 * z, font: 'sans', weight: 600, col: P.ink, track: .03 }); ctx.restore(); }
  if (t >= Q.r7 - .06) { rise(ctx, t, [['DECEMBER', Q.r7 - .04], ['2026', Q.r7 + .06]], X(112), Y(168), { size: 46 * z, font: 'sans', weight: 600, col: '#3b5c52', track: .06 }); rise(ctx, t, [['JUST', Q.just - .05], ['OVER', Q.over - .05]], X(112), Y(316), { size: 146 * z, col: P.ink, gap: .2 }); rise(ctx, t, [['HALF', Q.half - .05]], X(100), Y(562), { size: 268 * z, col: P.ink }); }
  source(ctx, t, Q.used + .3, 'REMOTELABOR.AI', X(112), Y(672), { size: 28 * z, col: '#3b5c52', tick: '#e08a3a' });
  // from the first to the second: the year, and a little more
  if (t > Q.took - .25) { const x0 = X(860), x1 = X(1794), y = Y(746), u = E.ioC(seg(t, Q.took - .2, Q.little + .34)), p12 = lerp(x0, x1, 12 / 14); line(ctx, [[x0, y], [lerp(x0, x1, u), y]], P.ink, 6 * z, { cap: 'butt' }); if (u > 12 / 14) line(ctx, [[p12, y], [lerp(x0, x1, u), y]], '#e08a14', 16 * z, { cap: 'butt' }); for (let i = 0; i <= 14; i++) { const p = i / 14; if (u < p - .001) break; const k = E.out(clamp((u - p) * 12 + (u >= 1 ? 1 : 0))), big = i === 0 || i === 12, h = (big ? 27 : i === 14 ? 19 : 11) * z * k; line(ctx, [[lerp(x0, x1, p), y - h], [lerp(x0, x1, p), y + h]], P.ink, (big || i === 14 ? 6 : 4) * z, { cap: 'butt' }); }
    rise(ctx, t, [['A', Q.year - .1], ['YEAR', Q.year - .04]], (x0 + p12) / 2, Y(816), { size: 54 * z, font: 'sans', weight: 600, col: P.ink, track: .05, align: 'center' }); rise(ctx, t, [['+', Q.more - .05]], (p12 + x1) / 2, Y(816), { size: 62 * z, font: 'sans', weight: 600, col: '#c46a10', align: 'center' }); }
  if (!o.quiet) shadeLow(ctx, lerp(.5, .42, seg(t, Q.r6, Q.r6 + 1)), SG.foot, t < Q.r6 ? 830 : 850); return scr;
}
// 4.02 → 4.03: through the open doors into the office
const over0203 = { k: 'fn', lead: .26, dur: .92, fn: (ctx, u, dA, dB, t) => K.match(ctx, u, gap01(C1(t)), { x: 960, y: 540, w: 1500, h: 2250 }, dA, dB, { open: [.5, 1], ease: E.ioC }) };
// 4.04 → 4.05: the page on the screen stays the page on the screen, the room comes round it
const over0405 = { k: 'fn', lead: .44, dur: 1.02, fn: (ctx, u, dA, dB, t) => {
  const e = E.ioC(u), CA = C3(t), M = (a, b) => { const A = 105 * RAD, d = S4.LT.d * (1 - b); return CA.p((a - .5) * S4.LT.w, 22 + d * Math.sin(A), S4.LT.hz - d * Math.cos(A)); }, p = M(0, 0), q = M(1, 0), r = M(0, 1), qa = [[p[0], p[1]], [q[0], q[1]], [r[0], r[1]]], CB = C5(t), T = S4.OF.floor - 424, sq = [[862, T - 214], [990, T - 236], [858, T - 2]], S = sq.map((v) => CB.p(...v)), mid = (v) => [(v[1][0] + v[2][0]) / 2, (v[1][1] + v[2][1]) / 2], ha = qa[2][1] - qa[0][1], hb = S[2][1] - S[0][1], ca = mid(qa), cb = mid(S), h = Math.exp(lerp(Math.log(ha), Math.log(hb), e)), c = [lerp(ca[0], cb[0], e), lerp(ca[1], cb[1], e)], N = (v, m, k) => v.map((w) => [(w[0] - m[0]) / k, (w[1] - m[1]) / k]), A = N(qa, ca, ha), B = N(S, cb, hb), g = E.sio(u), F = A.map((w, i) => [c[0] + lerp(w[0], B[i][0], g) * h, c[1] + lerp(w[1], B[i][1], g) * h]);
  const zb = CB.z * h / hb, ws = mid(sq), C = cam([ws[0] - (c[0] - 960) / zb, ws[1] - (c[1] - 540) / zb, zb]), qd = [F[0], F[1], [F[1][0] + F[2][0] - F[0][0], F[1][1] + F[2][1] - F[0][1]], F[2]]; if (u > .02) quiet(() => draw405(ctx, t, null, { C, quad: qd, quiet: true }));
  const w = E.sio(seg(u, 0, .24)), fr = [[-90, -90], [2010, -90], [2010, 1170], [-90, 1170]], cl = qd.map((v, i) => [lerp(fr[i][0], v[0], w), lerp(fr[i][1], v[1], w)]); ctx.save(); if (w > 0) { ctx.beginPath(); poly(cl)(ctx); ctx.clip(); } ctx.transform(...aff(qa, F)); quiet(() => dA(ctx)); ctx.restore(); shadeLow(ctx, .5, SG.foot, lerp(806, 830, e)); } };

// ====================================================================================================================
// 4.09 – 4.11  the list on the wall: a magnifier, the price of every grade in coins, a person's checks until noon
// ====================================================================================================================
const T9 = memo('4.09', (S) => ({ in: S.r('4.09'), look: S.w('Look'), which: S.w('which'), half: S.w('half'), done: S.w('done'), r10: S.r('4.10'), cheap: S.w('cheap', 0, '4.10'), grades: S.w('grades', 0, '4.10'), first: S.w('first', 0, '4.10'), too: S.w('too', 0, '4.10'), r11: S.r('4.11'), some: S.w('somebody', 0, '4.11'), check: S.w('check', 0, '4.11'), by: S.w('by', 0, '4.11'), lunch: S.w('lunch', 0, '4.11'), r12: S.r('4.12'), still: S.w('still', 0, '4.12'), open: S.w('open', 0, '4.12') }));
const C9 = (t) => { const Q = T9(); return cam(camPath(t, [650, 514, 1.03], [[Q.in, 4.4, [664, 520, 1.06], E.sio], [Q.r11 - .3, 1.2, [976, 526, 1], E.io], [Q.r12 - .2, 1.6, [964, 530, 1.02], E.sio]])); };
function draw409(ctx, t) {
  const Q = T9(), C = C9(t), z = C.z, S = S4.SH, sun = E.io(seg(t, Q.r11 + .1, Q.lunch)), wave = (a, i, d = .1, w = .5) => Math.sin(Math.PI * seg(t, a + i * d, a + i * d + w));
  const o = { hot: (i) => (i < 4 ? Math.max(wave(Q.done - .06, i, .06, .6), wave(Q.first - .08, i, .11, .42)) : 0), head: E.sio(seg(t, Q.r10 - .1, Q.r10 + .3)), coin: (i) => (i < 4 ? E.out(seg(t, Q.cheap - .1 + i * .06, Q.cheap + .16 + i * .06)) : E.sio(seg(t, Q.grades + (i - 4) * .1, Q.grades + .62 + (i - 4) * .1))), hot2: (i) => (i < 4 ? wave(Q.cheap - .02, i, .05, .6) : 0), hum: (i) => (i < 4 ? seg(t, tk(i), tk(i) + .27) : 0), open: (i) => wave(Q.still - .04, i - 4, .07, .7) };
  function tk(i) { return Q.some - .12 + i * .25; }
  S4.wallAt(ctx, C, sun); S4.sheet409(ctx, C, t, o); { const q = [[700, -60], [1500, 60], [1240, 900], [400, 760]].map(([x, y]) => C.p(x + 900 * sun, y)); clipTo(ctx, rrect(C.X(S.x), C.Y(S.y), S.w * z, S.h * z), () => K.patch(ctx, q, .1, { col: '#fff0c0', gap: .02, barY: .5 })); }
  // the clock runs from nine to noon
  const [cx, cy, cr] = S.clock, m = 180 * E.io(seg(t, Q.r11 + .12, Q.lunch - .04)); K.clock(ctx, C.X(cx), C.Y(cy), cr * z, 9 + Math.floor(m / 60 + 1e-6), m % 60, { shadow: '#5f7f6c', rim: '#4f7264', light: DAY }); rise(ctx, t, [['BY', Q.by - .05], ['LUNCH', Q.lunch - .05]], C.X(cx), C.Y(612), { size: 104 * z, col: P.ink, align: 'center', gap: .22 });
  // the pen of a person: four checks
  const t0 = tk(0) - .5, inn = E.io(seg(t, t0, tk(0) - .02)), out = E.in(seg(t, tk(3) + .26, tk(3) + .74)); if (inn > 0 && out < 1) { let k = 0; for (let i = 0; i < 4; i++) if (t >= tk(i) - .04) k = i; const cp = (i, u) => { const y = S.row(i), a = u < .4 ? [lerp(-.29, -.1, u / .4), lerp(-.03, .18, u / .4)] : [lerp(-.1, .31, (u - .4) / .6), lerp(.18, -.28, (u - .4) / .6)]; return [S.hx + a[0] * 62, y + a[1] * 62]; }, u = clamp((t - tk(k)) / .23), nx = k < 3 ? seg(t, tk(k) + .15, tk(k + 1)) : 0, p0 = cp(k, u), p1 = cp(Math.min(3, k + 1), 0), p = [lerp(p0[0], p1[0], E.sio(nx)), lerp(p0[1], p1[1], E.sio(nx)) - 10 * Math.sin(Math.PI * nx)], [x, y] = C.p(p[0] + 90 * (1 - inn) + 120 * out, p[1] + 760 * (1 - inn) + 900 * out); K.hand(ctx, 'pinch', x, y, .62 * z, t, { r: .62, light: DAY, m: SKIND, sl: CLAY, sleeveLen: 1300, item: (c, k2) => K.pen(c, k2.x, k2.y, k2.s, -52 * RAD + .62, { m: { fill: '#c46a10', lit: '#ffd27a', shade: '#6d3510', rim: '#ffe6b8' } }) }); }
  // your magnifier runs down the upper half, check by check, and on its way out it leaves the coins behind
  const li = E.io(seg(t, Q.look - .3, Q.which + .06)), lo = E.in(seg(t, Q.r10 - .3, Q.cheap + .36)); if (li > 0 && lo < 1) { const y0 = lerp(250, 432, E.sio(seg(t, Q.which, Q.done + .1))), p = [lerp(560, 296, li) + 900 * lo, lerp(1330, y0, li) + 9 * sway(t, 2) * (1 - lo) + 760 * lo * lo], R = 190, m2 = 1.42; const [lx, ly] = C.p(p[0], p[1]), fx = C.X(p[0] - 14); S4.lens(ctx, lx, ly, R * z, t, { r: 1.16, s: .74 * z, inside: (c) => { S4.sheet409(c, { X: (v) => lx + (C.X(v) - fx) * m2, Y: (v) => ly + (C.Y(v) - ly) * m2, z: z * m2 }, t, { ...o, flat: true }); } }); }
  shadeLow(ctx, .42, SG.foot, 846);
}
// 4.08 → 4.09: one of the forty is a list, it is yours
const over0809 = { k: 'fn', lead: .5, dur: .98, fn: (ctx, u, dA, dB, t) => { const CA = C5(t), CB = C9(t), a = CA.p(S4.WX(4) + 54, S4.WY(3) + 54), b = CB.p(S4.SH.x + S4.SH.w / 2, S4.SH.y + S4.SH.w / 2); K.match(ctx, u, { x: a[0], y: a[1], w: 108 * CA.z, h: 108 * CA.z }, { x: b[0], y: b[1], w: S4.SH.w * CB.z, h: S4.SH.w * CB.z }, dA, asOne(u, .28, dB), { open: [.3, .96] }); } };

// ====================================================================================================================
// 4.12  the empty box is a letter box, the years run through the garden
// ====================================================================================================================
const T12 = memo('4.12', (S) => ({ in: S.r('4.12'), open: S.w('open'), dec: S.w('decisions'), find: S.w('find'), next: S.w('next'), year: S.w('year'), yearE: S.we('year'), right: S.w('right'), or: S.w('or'), never: S.w('never'), neverE: S.we('never'), r13: S.r('4.13'), closer: S.w('closer', 0, '4.13'), look: S.w('look', 0, '4.13') }));
const C12 = (t) => { const Q = T12(); return cam(camPath(t, [900, 520, 1.1], [[Q.dec - .6, 1.7, [958, 540, 1], E.sio], [Q.right - .2, 2.4, [1010, 536, 1.04], E.sio]])); };
const year12 = (t) => { const Q = T12(); return .06 + 1.0 * E.sio(seg(t, Q.dec - .1, Q.year + .1)) + 3 * E.sio(seg(t, Q.or - .25, Q.r13 + .5)); };
function draw412(ctx, t) {
  const Q = T12(), C = C12(t), z = C.z, y = year12(t); S4.garden(ctx, C, t, y, { sign1: 'HIRE SOMEONE?', sign2: 'NEW OFFICE?', letter: E.outC(seg(t, Q.next - .12, Q.next + .5)), flag: spring(t, Q.next - .1, { f: 2.2, d: 6 }), ivy: E.sio(seg(t, Q.or - .4, Q.r13 + .2)) });
  rise(ctx, t, [['NEXT', Q.next - .05], ['YEAR', Q.year - .05]], C.X(S4.MB.a[0] - 20), C.Y(262), { size: 124 * z, col: P.ink, align: 'center', gap: .22 }); rise(ctx, t, [['NEVER', Q.never - .05]], C.X(S4.MB.b[0] + 40), C.Y(262), { size: 124 * z, col: P.ink, align: 'center' }); shadeLow(ctx, .5, SG.foot, 820);
}
const over1112 = { k: 'fn', lead: .3, dur: 1.05, fn: (ctx, u, dA, dB, t) => { const CA = C9(t), CB = C12(t), a = CA.p(S4.SH.bx, S4.SH.row(4)), b = CB.p(S4.MB.a[0], S4.MB.a[1]); K.match(ctx, u, { x: a[0], y: a[1], w: 40 * CA.z, h: 40 * CA.z }, { x: b[0], y: b[1], w: S4.MB.w * .92 * CB.z, h: S4.MB.w * .92 * CB.z }, dA, asOne(u, .2, dB), { open: [.36, .98], ease: E.ioC }); } };

export default (T) => {
  LOOK = looker(T, R);
  return timed(T, [
    { id: '4.01', pre: (R0, T0) => R0['4.01'] - T0.MR(3), draw: draw401, out: over0203 },
    { id: '4.03', draw: draw403, out: over0405 },
    { id: '4.05', draw: draw405, out: over0809 },
    { id: '4.09', draw: draw409, out: over1112 },
    { id: '4.12', pre: -.7, draw: draw412, out: { k: 'cut' } },
  ]);
};
