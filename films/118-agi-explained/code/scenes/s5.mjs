// Film 118 · station 5 · WHO CHECKS? · 5.01 to 5.46 (11:05.7 to 13:52.4)
// A good test is hard work: a doctor waits two years for the check. Where nobody goes to that trouble, the machine learns to guess. In the end you are the one who tests.
import * as K from '../lib/f118_kit.mjs';
import * as L from '../lib/f118_s5.mjs';
import * as S4 from '../lib/f118_s4.mjs';
import { R, timed } from '../lib/f118_rows.mjs';

const { P, E, seg, go, spring, shake, lerp, clamp, sway, breath, fill, clipTo, line, wire, poly, blob, circ, ell, rrect, join, solid, curve, curveOpen, limb, speckR, glow, grad, gradR, rgba, mixc, type, textW, xf } = K;
const { view, viewMix, viewWay, face, box3, stand, wash, speck, haze, settle, plate, layer, blurred, dust, stillHand, along, ease, flash, step, tone, rn, typeOn, hwOn, boxOn, checkOn, ink, corridor, CORRIDOR_END } = S4;
const TAU = Math.PI * 2;

let LOOK = null;
const looker = (T) => (row) => {
  const find = (kind, phrase, nth) => { try { return T[kind](phrase, nth ?? 0, R[row] - 0.06); } catch { console.warn(`[s5] phrase not found: ${row} "${phrase}"`); return R[row] + 0.5; } };
  return { T, r: (id) => R[id], w: (p, n) => find('G', p, n), we: (p, n) => find('GE', p, n) };
};
const memo = (make) => { let kept = null; return () => (kept ??= make()); };
const times = (row, make) => memo(() => make(LOOK(row), LOOK));
const SHOTS = [], shot = (one) => SHOTS.push(one);
const ROWS5 = Object.keys(R).filter((id) => id.startsWith('5.'));
const ID = (x, y) => (u, v) => [x + u, y + v];
// =====================================================================================================================
// A · 5.01 · the night corridor goes on: two equal discs at its end, one of them is only paper
// =====================================================================================================================
const HA = times('5.01', (S) => ({ r: S.r('5.01'), mach: S.w('machine'), good: S.w('good'), win: S.w('winning'), on: S.w('on paper'), paper: S.w('paper') }));
shot({ id: '5.01', draw(ctx, t) {
  const q = HA(), d = t - q.r, C = CORRIDOR_END, go1 = E.sio(seg(t, q.r, q.r + 2.0)), drift = seg(t, q.r + 1.7, q.win - 0.1), sd = ease(t, q.win - 0.32, 1.32, E.sio), hold = seg(t, q.win + 0.95, q.r + 6.4);
  const zf = 9.85 * go1 + 0.42 * E.io(drift), x = lerp(lerp(C.cam.x, 0, go1), 0.98 + 0.05 * hold, sd), z = lerp(zf, 12.95 + 0.12 * hold, sd), y = lerp(1.55, 1.5, sd), cam = { ...C.cam, x, y, z, pitch: lerp(0.115, 0.012, E.sio(seg(t, q.r, q.r + 1.7))), yaw: -0.292 * sd, cy: lerp(470, 496, sd) };
  const front = L.lampOf(0, 1.55, 10.15), lamp = go1 < 1 ? L.lampOf(x, 1.55, z) : front, sh = lerp(0.16, 1, ease(t, q.win - 0.27, 1.1, E.sio)) * ease(t, q.mach - 0.1, 0.5), on = ease(t, q.mach - 0.25, 0.45, E.sio);
  corridor(ctx, t, { ...C, cam, ring: { ...C.ring, r: clamp(0.55 * (C.ring.Z - z), 0.02, C.ring.r), a: 1 - 0.78 * E.sio(seg(z, 0.9, 8.2)) } /* it stays ahead of the lens until it has left the picture, or its glow lies over everything for some frames */, boat: { ...C.boat, phase: C.boat.phase + d * C.boat.speed }, calls: C.callsAt(d).map((v) => v * (1 - 0.8 * sd)), low: 0.35, end: (c, V) => L.twoDiscs(c, V, t, { here: ease(t, q.r + 0.18, 0.5), lamp, on, shine: sh, side: sd, rose: E.back(seg(t, q.win - 0.04, q.win + 0.4)) }) });
  L.bedRest(ctx, view(cam)); L.nearDrip(ctx, lerp(2150, 1590, sd), t, sd);
}, out: { k: 'cut' } });

// =====================================================================================================================
// B · 5.02 · the wall of light: she hoists a scan like a sail, two half moons begin to shine, then the wall opens like two doors
// =====================================================================================================================
const HB = times('5.02', (S) => ({ r: S.r('5.02'), cut: S.T.MR(4), doc: S.w('doctor'), name: S.w('Kristina'), set: S.w('set out'), ans: S.w('answer'), breast: S.w('breast'), scans: S.w('scans'), r3: S.r('5.03') }));
shot({ id: '5.02', pre: (R, T) => R['5.02'] - T.MR(4), draw(ctx, t) { // the new place is there with the first beat of the new music: the wall sleeps, a faint glow, and lights up with the first word
  const q = HB(), P5 = [q.r + 0.35, q.r + 1.15, q.name - 0.15, q.name + 0.6, q.set - 0.05], n = P5.length, up = P5.reduce((a, t0) => a + ease(t, t0, 0.62, E.sio), 0) / n, pull = P5.reduce((a, t0) => a + ease(t, t0 - 0.12, 0.74, E.sio), 0) * 0.5 + 0.25, z = OPEN5 ?? 0, push = E.sio(seg(t, q.r, q.r3 + 0.4)), s = lerp(1, 1.07, push) * Math.exp(Math.log(2.62) * E.in(z) ** 0.9);
  L.lightWall(ctx, t, { cam: { x: 960, y: lerp(540 - 8 * push, 446, E.sio(z)), s }, on: 0.34 * ease(t, q.cut + 0.05, 0.95, E.sio) + 0.66 * ease(t, q.r - 0.1, 0.55, E.sio), up: clamp(up), pull, lit: [ease(t, q.breast - 0.12, 0.75, E.sio), ease(t, q.scans - 0.18, 0.75, E.sio)], open: 466 * E.sio(clamp(z * 1.18)), behind: BEHIND5, gone: 0 });
  if (z < 0.4) { const t0 = q.name - 0.25, d = t - t0; K.nameCard(ctx, d <= 0 ? t : t0 + (d < 0.36 ? d * d / 0.72 : d - 0.18), t0, { name: 'Kristina Lång', role: 'Associate professor, Lund University', out: q.r3 - 1.08 }, 110, 712); /* her title: lunduniversity.lu.se, 30 January 2026 */ } /* it starts softly */
}, out: { k: 'fn', lead: 0.45, dur: 1.4, fn(ctx, u, before, after) { OPEN5 = u; BEHIND5 = (c) => { const k = lerp(1.16, 1, E.sio(u)); c.save(); c.translate(960, 520); c.scale(k, k); c.translate(-960, -520); after(c); c.restore(); }; before(ctx); OPEN5 = null; BEHIND5 = null; } } });
let OPEN5 = null, BEHIND5 = null;
let HALLPIC5 = null;

// =====================================================================================================================
// C · 5.03 to 5.15 · one hall, one world behind its window, one camera: up to the reading rooms, down to the crowd, out through the arch into the snow and back in for two years
// =====================================================================================================================
const HC = times('5.03', (S, at) => {
  const b = at('5.04'), c = at('5.05'), d = at('5.06'), e = at('5.07'), f = at('5.08'), g = at('5.09'), h = at('5.10'), i = at('5.11'), j = at('5.12'), k = at('5.13'), l = at('5.14'), m = at('5.15');
  return { r: S.r('5.03'), lot: S.w('lottery'), split: S.w('split'), women: S.w('hundred thousand'),
    r4: S.r('5.04'), one: b.w("One group's"), ai: b.w('artificial'), other: b.w("the other's"), without: b.w('without'),
    r5: S.r('5.05'), num: c.w('numbers'), r6: S.r('5.06'), mach: d.w('machine'), more: d.w('found more'), moreE: d.we('cancers'), n44: d.w('forty-four'), less: d.w('less'),
    r7: S.r('5.07'), r8: S.r('5.08'), numb: f.w('numbers'), not: f.w('not'), eno: f.w('enough'), on: f.w('on their'), own: f.w('own'), ownE: f.we('own'),
    r9: S.r('5.09'), q: g.w('question'), was: h.w('Was'), told: h.w('told'), fine: h.w('fine'), wasnt: h.w("wasn't"), r11: S.r('5.11'), wait: i.w('waiting'), r12: S.r('5.12'), two: j.w('two years'), twoE: j.we('years'),
    r13: S.r('5.13'), ans: k.w('answer'), r14: S.r('5.14'), miss: l.w('missed'), any: l.w('any more'), than: l.w('than'), wo: l.w('without'), r15: S.r('5.15'), chk: m.w('checkmark'), show: m.w('show'), moth: m.w('mother'), r16: S.r('5.16') };
});
const slowly = (u) => 0.55 * clamp(u) + 0.45 * E.sio(clamp(u)); // a drift: hardly any start, hardly any end
const hallCam = (t) => {
  const q = HC();
  return viewWay(t, { x: 0, y: 2.7, z: -13.6, F: 2400, cx: 960, cy: 518 }, [
    [q.r - 0.3, 4.3, { z: -12.6 }, E.sio], [q.r4 - 0.75, 2.0, { z: 2.9, y: 5.5, cy: 432 }, E.sio], [q.ai - 0.5, 3.0, { z: 3.35 }, slowly], [q.r5 - 0.4, 1.6, { z: -12.1, y: 2.2, cy: 592 }, E.sio], [q.r5 + 1.2, q.r7 - 0.35 - q.r5 - 1.2, { z: -11.4 }, slowly],
    [q.r7 - 0.35, 1.5, { x: -3.1, z: -13.4, y: 2.5, cy: 490 }, E.sio], [q.r8 - 0.25, 1.7, { x: 0, F: 2750, z: -11.1, cy: 684, y: 2.05 }, E.sio], [q.r8 + 1.45, q.own + 0.72 - q.r8 - 1.45, { z: -10.8 }, slowly],
    [q.own + 0.72, 1.6, { F: 1480, z: 11.7, y: 3.97, cx: 960, cy: 560 }, E.sio], [q.q + 0.2, 2.2, { z: 12.05 }, E.sio], [q.told - 0.05, 1.75, { z: 17.4, cy: 548 }, E.sio], [q.wasnt + 0.1, 1.6, { z: 17.75 }, E.sio],
    [q.r11 - 0.25, 1.8, { F: 2400, z: -12.2, y: 2.2, cy: 592 }, E.sio], [q.r12 + 0.1, 5.2, { z: -11.4 }, E.sio], [q.r13 - 0.2, 1.4, { z: -5.2, x: -1.25, y: 1.85, cy: 500 }, E.sio],
    [q.r14 - 0.25, 1.6, { z: -12, x: 0, y: 2.2, cy: 592 }, E.sio], [q.r14 + 1.35, q.r15 - 0.6 - q.r14 - 1.35, { z: -11.3 }, slowly], [q.r15 - 0.6, 1.5, { z: -15.3, y: 1.7, F: 1860, cy: 622 }, E.sio], [q.chk + 0.6, 2, { z: -14.2 }, slowly]]);
};
// ---------- the stream of women: number i walks behind number i − 1, those who fall out of the picture while the camera climbs do not come back into it ----------
/** Their lanes, −1 … 1. The few in the tables would walk through a neighbour at the foot of the side flight and change places with her in one picture */
const LANES = { 14: -0.38, 21: -0.57 }, LANES_BACK = { 10: 0.36, 14: 0.71, 18: 0.37, 43: 0.34 }, laneOf = (i) => LANES[i] ?? rn(i * 7 + 100) * 2 - 1, laneBack = (i) => LANES_BACK[i] ?? 0.05 + 0.95 * rn(i * 5 + 3);
const leftBehind = memo(() => { const q = HC(), v = 1.12; return Array.from({ length: 88 }, (_, n) => { const i = n - 14, d = rn(i * 13 + 200) < 0.5 ? -1 : 1, lane = laneOf(i); for (let t = q.r4 - 0.2; t < q.r4 + 2.4; t += 0.1) { const p = L.wayUp(27 - i * 0.5 + (t - q.r) * v, d, lane), V = view(hallCam(t)), a = V.p(p.X, p.Y + 1.75, p.Z); if (a[3] < 0.3 || a[1] > 1085 || a[0] < -80 || a[0] > 2000) return t; } return 1e9; }); });
const stream = (t) => {
  const q = HC(), v = 1.12, out = []; if (t > q.r7) return out; const gone = leftBehind();
  for (let i = -14; i < 74; i++) { const w = 27 - i * 0.5 + (t - q.r) * v; if (w < -4 || t > gone[i + 14]) continue; const d = rn(i * 13 + 200) < 0.5 ? -1 : 1, lane = laneOf(i), p = L.wayUp(w, d, lane); if (p.gone) continue;
    out.push({ ...p, i, d, w: 0.24, draw: (g, X, Y, k) => { const h = 1.62 * k, near = seg(k, 205, 345), r = L.oneOf(g, i * 5 + (((i % 3) + 3) % 3), X, Y, h, w * 0.66 + rn(i * 3), { climb: p.climb, hold: p.lot ? 'lot' : null, dark: near > 0 ? 0.62 : 0, darkMix: near, darkCol: '#23144a' }); if (p.lot) fill(g, poly(xf([[-5, -3.2], [5, -3.2], [5, 3.2], [-5, 3.2]], { x: r.hand[0] - 0.02 * h, y: r.hand[1], s: h / 100, r: -0.2 })), L.LOTS5[d < 0 ? 0 : 1]); } }); }
  return out;
};
// ---------- the check on its way: its knee, its turn and its swing when everybody stops ----------
const CARRY = { S: 5, Z: 3.75, X: -2.9 };
const carry = (t) => {
  const q = HC(), t0 = q.r7 - 0.9, stop = q.not - 0.02, D = 9.35, T0 = stop - 0.55 - t0, v = D / (T0 + 0.3), g = t < stop - 0.55 ? v * Math.max(0, t - t0) : v * T0 + v * 0.3 * E.outQ(clamp((t - stop + 0.55) / 0.6)), aside = 1.5 * E.sio(seg(t, q.own + 0.7, q.own + 1.5)), x = CARRY.X - D + g - aside, w = t - stop, walk = 1 - ease(t, stop - 0.45, 0.45);
  const r = lerp(0.12, 0.17, ease(t, stop - 0.35, 0.8, E.sio)) + 0.04 * Math.sin((t - t0) * 4.2) * walk + (w > -0.35 ? 0.17 * Math.exp(-(w + 0.35) * 1.15) * Math.sin((w + 0.35) * 4.4) : 0), y = 1.66 + 0.045 * Math.sin((t - t0) * 8.4) * walk;
  return { x, y, r, phase: (g - aside) / 1.1, walk, on: t > t0 - 0.3 && t < q.r9 + 1.9 };
};
const CREW = [[-1.35, 4.3, 1, 'pole', -0.52], [-0.5, 4.35, 4, [15, -101], [20, -99]], [0.2, 4.3, 6, [11, -102], [16, -101]], [1.55, 4.35, 2, 'pole', 2.0], [-1.75, 3.5, 5, 'pole', -0.86], [-0.72, 3.4, 0, [19, -98], [23, -95]], [-0.08, 3.35, 3, [11, -102], [16, -101]], [1.0, 3.3, 1, 'pole', 1.4], [-2.6, 3.9, 2, 'pole', -1.0]];
/** how high the under side of the check is over its knee, d metres before or behind it, when it leans forward by r */
const under5 = (d, r) => (d > 0 ? d * Math.tan(0.845 - r) : -d * Math.tan(0.785 + r)) + 0.02;
let hallView = null;
const crew = (t) => {
  const c = carry(t); if (!c.on) return []; const out = [], inside = (draw) => (g, x, y, k) => { const e = hallView.p(-L.HALL5.half, 0, 2.3)[0]; if (e < -350) { draw(g, x, y, k); return; } g.save(); g.beginPath(); g.rect(e, -400, 3000, 2000); g.clip(); draw(g, x, y, k); g.restore(); };
  CREW.forEach(([dx, Z, i, wn, wf], n) => out.push({ X: c.x + dx, Y: 0, Z, shade: 0, bias: 0.6, draw: inside((g, x, y, k) => {
    fill(g, ell(x, y, 0.42 * k, 0.07 * k), rgba('#2a1a55', 0.5)); const h = (1.6 + 0.09 * rn(n * 5)) * k, ph = c.phase + rn(i * 17 + n * 31);
    if (wn === 'pole') { const V = hallView, e = V.p(c.x + wf, c.y + under5(wf, c.r), CARRY.Z); line(g, [[x + 0.3 * h, y - 0.62 * h], [e[0], e[1]]], '#5d3a2a', 0.075 * k); line(g, [[x + 0.3 * h - 0.015 * k, y - 0.62 * h], [e[0] - 0.015 * k, e[1]]], '#d79a5e', 0.028 * k); L.bearer(g, i, x, y, h, ph, { wn: [24, -72], wf: [27, -82], dark: 0.25 }); } else L.bearer(g, i, x, y, h, ph, { wn, wf, dark: 0.25 }); }) }));
  out.push({ X: c.x, Y: 1.7, Z: CARRY.Z, big: 1, bias: 0.62, draw: inside((g) => { L.checkInHall(g, hallView, { X: c.x, Y: c.y, Z: CARRY.Z, S: CARRY.S, r: c.r, thick: 0.42, kind: 'lit', glow: 0.26 }); }) });
  out.push({ X: c.x - 3.5, Y: 0, Z: 3.2, shade: 0, bias: 0.6, draw: inside((g, x, y, k) => { fill(g, ell(x, y, 0.42 * k, 0.07 * k), rgba('#2a1a55', 0.5)); L.ladderMan(g, x, y, 1.72 * k, c.phase * 1.02 + 0.3, { dark: 0.2 }); }) });
  return out;
};
// ---------- Kristina Lång: on the landing with her hand raised; two years on the steps; the envelope ----------
const LANG = K.WEAR.e5white.m;
const herOnLanding = (t) => {
  const q = HC(), t0 = q.r8 - 0.75, u = seg(t, t0, t0 + 1.35), up = ease(t, q.numb + 0.25, 0.5, E.back); if (t < t0 || t > q.r9 + 2) return []; const X = lerp(3.4, 0.42, E.outQ(u)), walking = u < 1;
  return [{ X, Y: L.HALL5.landY, Z: 8.75, draw: (g, x, y, k) => { fill(g, ell(x, y, 0.4 * k, 0.06 * k), rgba('#6a4488', 0.5)); L.someone(g, x, y, 1.72 * k, t, { wear: 'e5white', hair: 'bun', hairM: L.HAIR5.dark, skin: L.SKIN5[2], dir: -1, pose: walking ? 'walk' : 'stand', phase: (3.4 - X) / 1.1, stride: 12, light: [0.2, -0.95], rim: '#fff0dc', rimA: 1, hand: up > 0.01 ? [lerp(5, 25.5, up), lerp(-46, -87, up)] : undefined, look: 0.14 * up }); if (up > 0.5) L.palmUp(g, x - 27 * 0.0172 * k, y - 88.6 * 0.0172 * k, 0.0172 * k * 1.15, 1, L.SKIN5[2]); } }];
};
const SEAT = { X: -1.9, Y: 0.155, Z: 5.35 }, GIVER = { X: -0.78, Z: 4.4 };
/** the envelope while the last woman holds it out: [x, y, width, turn] on the screen */
const heldOut = (V) => { const [x, y, k] = V.p(GIVER.X, 0, GIVER.Z), h = 0.0162 * k; return [x - 27 * h - 0.13 * k, y - 57 * h - 0.02 * k, 0.3 * k, 0.1]; };
const HERS5 = { hand: null }; // her hand on the envelope that the other woman still holds: painted once more over it, in the same picture
const herWaiting = (t) => { // sits on the steps with her chin in her hand, takes the envelope, gets up with it
  const q = HC(); if (t < q.r9 + 3) return []; const up = ease(t, q.ans - 0.22, 0.85, E.sio), reach = ease(t, q.ans - 1.02, 0.5, E.sio), mine = ease(t, q.ans - 0.5, 0.75, E.sio), nod = ease(t, q.r14 - 0.1, 0.6), has = t > q.ans - 0.5;
  return [{ ...SEAT, w: 0.3, bias: 0.7, draw: (g, x, y, k) => {
    const s = 0.0172 * k; fill(g, ell(x + 11.5 * s, y + 0.4 * s, 17 * s, 2.3 * s), rgba('#5a3a80', 0.55)); if (up < 1) fill(g, ell(x - 7 * s, y - 20.4 * s, 17 * s * (1 - 0.4 * up), 1.5 * s), rgba('#4a2c74', 0.5 * (1 - up)));
    const G = heldOut(hallView), w0 = 0.3 * k, own = [x + 23.5 * s, y - 58.5 * s, w0, -0.12], env = G.map((v, i) => lerp(v, own[i], mine)), near = [(env[0] - 0.4 * env[2] - x) / s, (env[1] - y) / s + 2.4];
    const r = L.sitter(g, x, y, 1.72 * k, t, { m: LANG, hair: 'bun', hairM: L.HAIR5.dark, skin: L.SKIN5[2], up, slump: 1 - reach, near: reach > 0 ? near : undefined, far: [lerp(lerp(19.6, 14, up), near[0] + 3, up), lerp(lerp(-27, -44, up), near[1] + 2, up)], tilt: lerp(lerp(0.16, 0.05, reach), lerp(0.24, -0.16, nod), up), item: has ? (c) => L.envelope(c, env[0], env[1], env[2], env[3]) : null }); HERS5.hand = reach > 0.02 && !has ? [r.near[0] - 0.6 * s, r.near[1], s] : null;
  } }];
};
const PASS5 = 0.3; // the phase of the walk in which one foot passes the other
const giver = (t) => { // the last of the women brings the last envelope
  const q = HC(), t0 = q.two + 0.2, stop = q.ans - 0.7, off = q.ans + 0.05, away = Math.max(0, t - off), out = 2.3 * (away < 0.6 ? away * away / 1.2 : away - 0.3); if (t < t0 || t > off + 3.6) return []; const inn = 1 - (1 - seg(t, t0, stop)) ** 1.6, X = lerp(5.5, GIVER.X, inn) + out, spin = away > 0 && away < 0.2, walk = (inn < 0.995 || away >= 0.2), give = ease(t, q.ans - 1.0, 0.45) * (1 - ease(t, q.ans - 0.35, 0.4)), back = out > 0;
  return [{ X, Y: 0, Z: GIVER.Z, w: 0.24, draw: (g, x, y, k) => { fill(g, ell(x, y, 0.42 * k, 0.07 * k), rgba('#5a3a80', 0.5)); const h = 1.62 * k; if (walk && back) { L.walker(g, 5, x, y, h, (X - GIVER.X - 0.077) / 1.15 + PASS5, { dir: 1, S: 640, fine: 40, key: 'last', wear: 'e5lastw', hair: 'curly', hairM: L.HAIR5.silver, skin: L.SKIN5[0], light: [0.2, -0.95] }); }
    else if (spin) { const wide = 1 - 0.3 * Math.abs(away / 0.1 - 1) ** 1.6; g.save(); g.translate(x, 0); g.scale(wide, 1); L.facing(g, 0, y, h, t, { m: K.WEAR.e5lastw.m, leg: K.WEAR.e5lastw.leg, hem: 25, shirt: '#d98fb0', hair: 'curly', hairM: L.HAIR5.silver, skin: L.SKIN5[0], dir: away < 0.1 ? -1 : 1, tilt: 0.04 }); g.restore(); }
    else { /* she walks in with the envelope before her, and holds it out */
      const p = -(X - GIVER.X + 9.45) / 1.15, bob = walk ? -1.1 * Math.cos(4 * Math.PI * p - 0.5) : 0, has = t < q.ans - 0.5, low = has ? 11 : 6;
      const r = L.someone(g, x, y, h, t, { wear: 'e5lastw', hair: 'curly', hairM: L.HAIR5.silver, skin: L.SKIN5[0], dir: -1, pose: walk ? 'walk' : 'stand', phase: p, light: [0.2, -0.95], rim: '#fff0dc', hand: [lerp(low, 27, give), lerp(has ? -51 : -46, -57, give) + bob * (1 - give)], look: 0.05 });
      if (has) { L.envelope(g, r.hand[0] - 0.13 * k, r.hand[1] - lerp(0.03, 0.02, give) * k, 0.3 * k, lerp(-0.12, 0.1, give)); L.fist(g, r.hand[0] - 1.4 * h / 100, r.hand[1], h / 100, L.SKIN5[0]); if (HERS5.hand) L.fist(g, ...HERS5.hand, L.SKIN5[2]); }
    } } }];
};
K.WEAR.e5lastw = { m: { fill: '#744379', lit: '#e6a7c0', shade: '#371f4e', dark: '#291640', seam: '#291640' }, hem: 25, leg: { fill: '#2b2558', lit: '#6f63ac', shade: '#15113a', dark: '#15113a' } };
// ---------- out in the snow ----------
const HER = 12; // the woman with the fair bun and the rose scarf
const slip = (ctx, x, y, h) => { const s = h / 100, q = poly(xf([[-5.4, -4], [5.4, -4], [5.4, 4], [-5.4, 4]], { x: x + 0.8 * s, y: y - 0.6 * s, s, r: -0.12 })); fill(ctx, q, '#fff9ec'); if (h > 90) for (const [v, w] of [[-1.6, 3.6], [0.6, 2.4]]) line(ctx, xf([[-w, v], [w, v]], { x: x + 0.8 * s, y: y - 0.6 * s, s, r: -0.12 }), '#8a6fae', 0.8 * s); };
const herWay = (t) => { const q = HC(), go0 = q.told + 0.08, d = Math.max(0, t - go0), tb = q.r11 - 0.25, V = hallCam(Math.min(t, tb)), D = along(t, 1.5, [[go0, 1.75, 4.7, E.sio], [go0 + 1.6, 3, 5.7, E.sio]]) + 1.25 * Math.max(0, t - tb - 0.2), Zin = 11.7 + 0.35 * ease(t, q.q + 0.2, 2.2), z = t < go0 ? Zin + 1.5 : V.z + D; return { x: t < go0 ? lerp(2.2, 0.62, E.outQ(seg(t, q.own + 2.1, q.own + 3.0))) : lerp(0.62, -0.05, E.sio(clamp(d / 1.5))), z, D, phase: (z + 4) * 0.62, walking: d > 0, glow: ease(t, q.fine - 0.1, 0.7) * 0.25 + ease(t, q.wasnt - 0.15, 0.5) * (0.72 + 0.1 * Math.sin((t - q.wasnt) * 2.6)) }; };
const leaving = (t) => {
  const q = HC(), V = hallView, G = L.GROUND5, Z0 = L.HALL5.back, A = ease(t, q.own + 1.56, 0.24), fog = step(1 - ease(t, q.own + 1.95, 0.8, E.io), 8), out = []; if (A <= 0 || t > q.r12 + 1) return out;
  const cast = (X, z, a, w) => { const near = Math.max(V.z - Z0 + 0.3, z - 3.2, 0.02), s = V.cut([[X - w, G, Z0 + z], [X + w, G, Z0 + z], [X + w * 1.8, G, Z0 + near], [X - w * 1.5, G, Z0 + near]]); if (s.length > 2) fill(L.CTX5.c, poly(s), rgba('#8468ba', a)); };
  for (let i = 0; i < 12; i++) { const far = Math.max(0, t - q.told + 0.4), z = 1.5 + i * 2.1 + (i % 3) * 0.5 + (t - q.q) * 1.25 + 1.5 * far + 0.12 * far * far, X = L.pathX5(z) + (rn(i * 11 + 3) - 0.5) * 0.9; if (z < 0.05) continue; out.push([z, () => { const g = L.CTX5.c, p = V.p(X, G, Z0 + z); if (p[3] < 0.6) return; const h = 1.62 * p[2], n = i * 3 + 1; g.save(); g.globalAlpha *= A; cast(X, z, 0.5, 0.16); const r = L.oneOf(g, n % 14 === HER ? 0 : n, p[0], p[1], h, z * 0.66 + i * 0.3, { hold: 'letter', dark: fog, darkCol: '#a783c6' }); g.globalAlpha *= 1 - fog; slip(g, r.hand[0], r.hand[1], h); g.restore(); }]); }
  const w = herWay(t); if (w.z > Z0 + 0.05 && w.walking) out.push([w.z - Z0, () => { const g = L.CTX5.c, p = V.p(w.x, G, w.z), k = p[2], h = 1.66 * k, a = w.glow; cast(w.x, w.z - Z0, 0.6, 0.18); if (a > 0) { wash(g, p[0], p[1], 1.0 * k, '#ff9a3c', 0.75 * a, { sy: 0.28 }); wash(g, p[0], p[1] - 0.85 * k, 0.8 * k, '#ffa550', 0.2 * a); } const r = L.oneOf(g, HER, p[0], p[1], h, w.phase, { hold: 'letter', S: 640, fine: 32 }); L.withLight(g, HER, p[0], p[1], h, w.phase, a, { hold: 'letter', fine: 32 }); slip(g, r.hand[0], r.hand[1], h); }]);
  return out;
};
// ---------- two years: the light of the sun wanders, star and birch leaves take turns ----------
const YEAR = (t) => { const q = HC(), t0 = q.r12 + 0.02, d = 1.13, n = (t - t0) / d, i = Math.floor(n); if (n < 0) return { green: 0, star: ease(t, q.r11 - 0.2, 0.5), sun: { sx: -0.42, sy: 0.4, a: 1 - ease(t, t0 - 0.34, 0.33) }, n };
  const g = (k) => ease(t, t0 + k * d - 0.14, 0.42), green = clamp(g(1) - g(2) + g(3)), star = clamp(1 - ease(t, t0 + d - 0.22, 0.3) + ease(t, t0 + 2 * d - 0.08, 0.3) - ease(t, t0 + 3 * d - 0.22, 0.3)), f = Math.min(n, 3.999), v = f - Math.floor(f), last = n >= 3; void i;
  return { green, star, n, sun: { sx: last ? lerp(-0.55, 0.12, E.outQ(v)) : lerp(-0.6, 0.6, v), sy: 0.4, a: last ? Math.min(1, v * 4.6) : Math.min(1, v * 4.6, (1 - v) * 4.6), col: tone('#ffe3c4', '#ffeeb8', step(green)) } }; };
const rush = (t) => { // two years in four breaths: the women stream past her and up to the rooms, she sits still
  const q = HC(), v = 4.4, t1 = q.r12 + 0.85, out = []; if (t < q.r11 - 0.4 || t > t1 + 7.5) return out; // the last of them passes Z = −6 at t1
  for (let i = 0; i < 60; i++) { const w = 2 + i * 0.6 + 0.35 * rn(i * 9) + (t - t1) * v; if (w < -2) continue; const d = rn(i * 13 + 7) < 0.5 ? -1 : 1, lane = laneBack(i), p = L.wayUp(w, d, lane); if (p.gone) continue;
    out.push({ ...p, i, shade: 0.7, draw: (g, x, y, k) => { const h = 1.62 * k, near = seg(k, 200, 360), a = 1 - seg(h, 760, 1500); if (a <= 0.01) return; g.save(); g.globalAlpha *= a; L.oneOf(g, i * 5 + 2, x, y, h, w * 0.4 + rn(i * 3), { climb: p.climb, soft: 1, dark: near > 0 ? 0.6 : 0, darkMix: near, darkCol: '#2c1a58' }); g.restore(); } }); }
  return out;
};
const LEAN = { X: -4.6, Y: 0, Z: 7.7, S: 4.2, r: 0.03, back: 0.46 };
const checkAtRest = (t) => { // leans, then rises and fills the hall
  const q = HC(); if (t < q.r9 + 3) return []; const u = ease(t, q.r15 - 0.35, 1.35, E.io), m = Math.sin(Math.PI * clamp(u)), X = lerp(LEAN.X, 0.15, u), Z = lerp(LEAN.Z, 3.4, u), Y = lerp(0, 0.02, u) + 0.5 * m, S = lerp(LEAN.S, 9.6, u), r = lerp(LEAN.r, 0, u) - 0.16 * m + 0.05 * Math.sin((t - q.r15) * 5) * (u > 0 && u < 1 ? m : 0);
  return [{ X, Y, Z, shade: 0, bias: 0.4, draw: (g) => { const gd = ease(t, q.r15 + 0.1, 1.0); if (gd > 0) goldenAir(g, hallView, t, gd); L.checkInHall(g, hallView, { X, Y, Z, S, r, thick: lerp(0.4, 0.75, u), back: LEAN.back * (1 - E.sio(clamp(u * 1.6))), kind: 'lit', glow: 0.12 + 0.3 * u, hot: step(gd) }); } }];
};
const PZ5 = -5.9; // you and your mother come in past the camera: first two big heads from below, then the camera goes back and they stand there
const pair5 = (t) => { const q = HC(), t0 = q.r15 - 0.86, e = E.sio(seg(t, t0, q.r15 + 0.62)); if (t < t0) return []; const Z = lerp(hallCam(t).z + 1.75, PZ5, e); return [{ X: -0.3, Y: 0.022 * (1 - e) * Math.abs(Math.sin((t - t0) * 6.4)), Z, shade: 0, draw: (g, x, y, k) => { const gd = ease(t, q.r15 + 0.1, 1); for (const [dx, w] of [[0, 0.4], [0.62, 0.36]]) { const q4 = hallView.cut([[-0.3 + dx - 0.2, 0.004, Z], [-0.3 + dx + 0.2, 0.004, Z], [-0.3 + dx * 1.25 + 0.42, 0.004, Z - 4.4], [-0.3 + dx * 1.25 - 0.42, 0.004, Z - 4.4]]); if (gd > 0 && q4.length > 2) { const e = q4.reduce((m, p) => Math.max(m, p[1]), 0); g.fillStyle = grad(g, 0, y, 0, e, rgba('#5a1f3a', 0.8 * gd), [1, rgba('#5a1f3a', 0)]); g.beginPath(); poly(q4)(g, 0, 0); g.fill(); } fill(g, ell(x + dx * k, y, w * k, 0.06 * k), rgba('#3a2060', 0.55)); } K.du(g, x, y, 1.74 * k, t, { pose: 'back', rim: '#fff3c4', light: [0.25, -0.95] }); { const M = (u, v) => [x + u * k, y + v * k], sl = K.WEAR.e5lilac.m; solid(g, limb([M(0.42, -1.2), M(0.36, -0.97), M(0.19, -1.0)], [0.085 * k, 0.078 * k, 0.06 * k]), { fill: sl.fill, light: [-0.2, -0.95], lit: sl.lit, litW: 0.05 * k, shade: sl.shade, shadeW: 0.08 * k, soft: 0.85, grain: 0.3 }); fill(g, ell(x + 0.15 * k, y - 1.0 * k, 0.05 * k, 0.045 * k), L.SKIN5[3].fill); } L.fromBehind(g, x + 0.56 * k, y, 1.58 * k, t, { wear: 'e5lilac', hair: 'short', hairM: L.HAIR5.silver, neck: L.SKIN5[3], skin: L.SKIN5[3].fill, light: [-0.25, -0.95], rim: '#fff3c4', turn: -0.4 }); } }]; };
const FOLD = [1, 3, 5, 8, 10, 12, 14, 17, 19, 21, 23], MISS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

const hallPicture = (ctx, t) => {
  const q = HC(), V = hallView = view(hallCam(t)), turn = (t - q.r) * 0.28, gone = ease(t, q.r4 - 0.1, 0.75), dim = 0.45 * ease(t, q.r4 + 0.1, 1.0) * (1 - ease(t, q.r5 - 0.3, 1.0)); L.CTX5.c = ctx;
  const toDoor = ease(t, q.own + 1.64, 0.42, E.sio), atDoor = t > q.own + 2.08 && t < q.told + 2.2, back = t > q.r11 - 0.5, Y = back ? YEAR(t) : null, out = { things: leaving(t), green: Y ? Y.green : 0, fall: Y ? 0.9 * (1 - Y.green) : 0.9 };
  if (V.z > L.HALL5.back - (back ? 0.75 : 0.1)) { L.outWorld(ctx, V, t, out); return; } // no bars right in front of the lens
  if (atDoor) { L.outWorld(ctx, V, t, out); L.doorFromInside(ctx, V, t, { glow: ease(t, q.own + 2.08, 0.6, E.outC), open: ease(t, q.own + 2.08, 0.6, E.sio) }); overShoulder(ctx, t, V); return; }
  const scanT = q.moreE + 0.05;
  const lights = (d, side, i) => { const n = i * 2 + (side > 0 ? 1 : 0); if (t < q.r9) { const all = d < 0 ? 34 : 26, t0 = q.r5 + 0.3 + (n / 34) * 1.75; if (n >= all) return 0; return t < t0 - 0.06 ? 0 : E.io(seg(t, t0 - 0.06, t0 + 0.1)) * (1 + 0.8 * Math.exp(-Math.max(0, t - t0 - 0.08) * 7)) * (1 - 0.35 * ease(t, scanT, 0.4)) * (1 - ease(t, q.r9 - 0.4, 0.3)); } const j = MISS.indexOf(n), t0 = q.miss - 0.1 + j * 0.17; return j < 0 || t < t0 - 0.1 ? 0 : E.io(seg(t, t0 - 0.1, t0 + 0.17)) * (1 + 0.75 * Math.exp(-Math.max(0, t - t0 - 0.14) * 5)); };
  // both lights climb at the same pace; the right one stops on the way, the left one goes on up to the door
  const climb = (d, i) => { const n = (i + 0.5) / 25 * 34; return n >= (d < 0 ? 34 : 26) ? 0 : ease(t, q.r5 + 0.3 + (n / 34) * 1.75, 0.35, E.out) * (1 - ease(t, scanT - 0.25, 0.45)); }, dimP = back ? 0 : ease(t, q.r5 - 0.1, 0.5) * (1 - ease(t, scanT - 0.1, 0.5));
  const steps = (d, i) => { const on = ease(t, scanT + i * 0.018, 0.25, E.outQ) * (1 - ease(t, q.r7 - 0.45 + i * 0.01, 0.4)), j = FOLD.indexOf(i); return { on, fold: d < 0 && j >= 0 ? ease(t, q.n44 - 0.05 + j * 0.075, 0.24, E.io) : 0 }; };
  const says = (g, M, size, out, words) => L.wallType(g, M, words.map(([w, t0, d = 0.4]) => [w, seg(t, t0, t0 + d)]), { size, a: 1 - ease(t, out, 0.3) });
  const frieze = (g, M) => { // one band over both groups: how many, what was found, what she said, how long, what was missed
    if (t < q.r5) says(g, M, 1.2, q.r4 + 0.05, [['100,000+', q.women - 0.2, 0.7], ['WOMEN', q.women + 0.4, 0.5]]);
    else if (t < q.n44 - 0.08) says(g, M, 1.26, q.n44 - 0.4, [['MORE', q.more - 0.1, 0.3], ['CANCERS', q.more + 0.1, 0.4], ['FOUND', q.more + 0.35, 0.35]]);
    else if (t < q.r8) says(g, M, 1.26, q.r7 + 0.5, [['44%', q.n44 - 0.05, 0.3], ['LESS', q.less - 0.45, 0.3], ['TO', q.less - 0.2, 0.2], ['READ', q.less - 0.05, 0.3]]);
    else if (t < q.r11) says(g, M, 1.2, q.r11, [['“NOT', q.not - 0.05, 0.3], ['ENOUGH', q.eno - 0.05, 0.4], ['ON', q.on - 0.08, 0.2], ['THEIR', q.on + 0.05, 0.3], ['OWN”', q.own - 0.12, 0.3]]);
    else if (t < q.r14 - 0.3) says(g, M, 1.26, q.r13 - 0.3, [['2', q.two - 0.1, 0.25], ['YEARS', q.two + 0.05, 0.4]]);
    else says(g, M, 1.08, q.r15 - 0.75, [['MISSED:', q.miss - 0.08, 0.35], ['NO', q.any - 0.05, 0.2], ['MORE', q.any + 0.1, 0.3], ['THAN', q.any + 0.4, 0.3], ['WITHOUT', q.any + 0.6, 0.4], ['AI', q.any + 0.95, 0.2]]);
  };
  const pier = (g, V2, d) => { // under each room the name of its group, in the colour of its lots
    const u = back ? 1 : seg(t, d < 0 ? q.ai - 0.15 : q.without - 0.2, d < 0 ? q.ai + 0.45 : q.without + 0.35), a = back ? ease(t, q.r11 + 1.0, 0.5) * (1 - ease(t, q.r15 - 0.75, 0.4)) : 1 - ease(t, q.r8 - 0.3, 0.5); if (u <= 0 || a <= 0) return;
    L.wallType(g, (x, y) => V2.p(d * 3.02 + x, 3.9 + y, L.HALL5.pier.z), d < 0 ? [['WITH', clamp(u * 2)], ['AI', clamp(u * 2 - 1)]] : [['WITHOUT', clamp(u * 1.5)], ['AI', clamp(u * 3 - 2)]], { size: 0.47, a, col: d < 0 ? '#b4f0ff' : '#fff3dc', warm: d < 0 ? '#4fc8f2' : '#ffc46a' });
  };
  const door = ease(t, q.r7 - 0.75, 0.7, E.out) * (t < q.r9 + 2 ? 1 : 0), gold = back ? ease(t, q.r15 + 0.1, 1.0) : 0, rooms = back ? 0 : 1;
  L.stairHall(ctx, V, t, {
    people: [...stream(t), ...herOnLanding(t), ...herWaiting(t), ...giver(t), ...rush(t), ...pair5(t)], things: [...crew(t), ...checkAtRest(t)], side: door, out, gold, bars: 1 - ease(t, q.own + 1.2, 0.5) * (back ? 0 : 1), winA: back ? 1 : 1 - toDoor, shaft: back ? 0.5 : 0.5 * (1 - toDoor), veil: back ? 0.86 * E.sio(seg(V.z, 0.5, 12)) : 0, drum: gone < 1 && !back ? turn : null, drumA: 1 - gone, winDim: dim, quiet: 0.45, sun: Y ? { ...Y.sun, a: Y.sun.a * (1 - 0.8 * gold) } : { sx: 0.05, sy: 0.4 }, posts: lights, postCol: back ? '#ff8a2a' : undefined, carpet: t > q.r5 && t < scanT + 0.3 ? climb : null, dimPosts: dimP, roomA: back ? 1 : (d) => (d < 0 ? 1 + 0.35 * ease(t, q.mach - 0.25, 0.5) * (1 - ease(t, scanT, 0.6)) : 1), step: t > scanT - 0.1 && t < q.r7 + 0.6 ? steps : null, pier,
    frieze,
    inWindow: Y && Y.star > 0.01 ? (g, box) => { const w = box[2] - box[0]; clipTo(g, L.winPath(V), () => L.paperStar(g, box[0] + w * 0.5, lerp(box[1] - w * 0.4, box[1] + w * 0.42, Y.star), w * 0.21, t, 3)); } : null,
    floor: (g, V2) => { if (door > 0) { const q4 = V2.cut([[-16, 0.004, 0.4], [-16, 0.004, 6.6], [lerp(-9, 1.5, door), 0.004, 4.6], [lerp(-9, 2.6, door), 0.004, 3.4]]); if (q4.length > 2) { const a = V2.p(-9, 0, 3.6), b = V2.p(2.4, 0, 3.6); g.fillStyle = grad(g, a[0], 0, b[0], 0, rgba('#eaf0ff', 0.85 * door), [1, rgba('#fbe4e0', 0)]); g.beginPath(); poly(q4)(g, 0, 0); g.fill(); } } },
    after: (g, V2) => { if (t < q.r7) foldedFly(g, V2, t); if (gold > 0) dust(g, t, [100, 40, 1820, 900], 46, '#fff0c0', 0.8 * gold, 5); if (toDoor > 0 && !back) L.darkRound(g, V2, toDoor); },
    room: (g, V2, d) => L.readingRoom(g, V2, d, t, !rooms ? { lit: 0.25 } : d < 0 ? { who: [[-1, 1, 'bob', 'brown']], ring: ease(t, q.ai - 0.1, 0.6, E.out) + 0.45 * flash(t, q.mach, { up: 0.25, down: 1.1 }) + 0.35 * Math.max(0, ...FOLD.map((_, j) => flash(t, q.n44 + 0.72 + j * 0.075, { up: 0.06, down: 0.3 }))) } : { who: [[-1, 1, 'bob', 'dark'], [1, seg(t, q.other - 0.1, q.other + 1.0), 'round', 'silver']] }),
  });
};
shot({ id: '5.03', pre: 0, draw(ctx, t) { const q = HC(), roll = 0.02 * Math.sin(Math.PI * seg(t, q.r11 - 0.25, q.r11 + 1.55)) ** 2; if (roll < 1e-5) return hallPicture(ctx, t); ctx.save(); ctx.translate(960, 540); ctx.rotate(roll); ctx.translate(-960, -540); hallPicture(ctx, t); ctx.restore(); }, out: { k: 'fn', lead: 0.5, dur: 1.82, fn(ctx, u0, before, after) { const u = u0 * 1.82 / 1.55; // backwards: the golden hall is the picture in one light box
  HALLPIC5 ??= L.newCanvas(1920, 1080); const [cv, g] = HALLPIC5; if (u < 0.72) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); before(g); g.restore(); } HALLPIC = cv; after(ctx); HALLPIC = null;
} } });
// she reads her letter, we look over her shoulder; then she goes
function overShoulder(ctx, t, V) {
  const q = HC(), w = herWay(t); if (t > q.told + 1.7) return; const p = V.p(w.x, L.GROUND5, w.z), k = p[2]; if (p[3] < 0.4) return; const h = 1.66 * k, u = ease(t, q.told - 0.02, 0.6, E.inQ), inn = ease(t, q.own + 2.15, 0.9, E.outQ);
  if (!w.walking || w.z < L.HALL5.back + 0.05) L.oneOf(ctx, HER, p[0], p[1], h, w.walking ? w.phase : 0.02, { S: h > 900 ? 1100 : 640, dark: 0.3, darkCol: '#23144a', hold: w.walking ? 'letter' : null });
  if (u < 1 && inn > 0) { const x = 792 + 4 * sway(t, 2.4), y = lerp(1330, 676, inn) + 620 * u + 5 * breath(t, 1), r = -0.05 + 0.03 * sway(t, 1.2, 0.5) + 0.2 * u, [hx] = xf([[226, 92]], { x, y, r }), hr = 0.1 + 0.2 * u, H5 = { m: L.SKIN5[3], sl: { fill: '#302a69', lit: '#8f82cc', shade: '#15113f', dark: '#0e0b2e', line: '#1a1548', rim: '#c9b8f4' }, light: L.turnedLight([-0.5, -0.8], hr, 0.1), r: hr };
    L.S45.stillHand(ctx, '5.09 her palm', 'type', ...hx, 0.86, 0.86, { ...H5, layer: 1 }); L.fineLetter(ctx, x, y, 580, r, t); L.S45.stillHand(ctx, '5.09 her thumb', 'type', ...hx, 0.86, 0.86, { ...H5, layer: 2, tip: [6, 30], press: 0.5 }); }
}
// folded scans fly up to the machine
function foldedFly(g, V, t) { const q = HC(); FOLD.forEach((i, j) => { const t0 = q.n44 - 0.05 + j * 0.075, u = seg(t, t0 + 0.05, t0 + 0.8); if (u <= 0 || u >= 1) return; const m = L.HALL5.at((i + 0.5) / 25, 0, -1), e = E.sio(u), a = [m[0], L.HALL5.yAt(i / 25) + 0.1, m[1]], b = L.RING5, p = V.p(lerp(a[0], b[0], e), lerp(a[1], b[1], e) + 0.8 * Math.sin(Math.PI * e), lerp(a[2], b[2] - 1.8, e)), s = p[2] * lerp(0.5, 0.16, e * e), r = -0.3 + 1.1 * e;
  fill(g, poly(xf([[-1, -0.32], [1, -0.32], [1, 0.32], [-1, 0.32]], { x: p[0], y: p[1], s, r })), tone('#fff6e2', '#9fe9ff', step(e))); for (const o of [-0.5, 0.1]) fill(g, poly(xf([[o, -0.2], [o + 0.3, -0.12], [o + 0.38, 0.05], [o + 0.28, 0.2], [o, 0.22]], { x: p[0], y: p[1], s, r })), '#a478b0'); wash(g, p[0], p[1], s * 2.2, '#ffe9c0', 0.35); }); }
// the golden light of the standing check: rays and dust
function goldenAir(g, V, t, u) { const c = V.p(0.4, 3.1, 3.6), k = c[2]; g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + 0.06 * sway(t, i * 0.7, 0.4), w = 0.05 + 0.05 * rn(i * 3), l = (7 + 5 * rn(i * 7)) * k; g.fillStyle = gradR(g, c[0], c[1], l, rgba('#ffd27a', 0.34 * u), [0.35, rgba('#ffbe5a', 0.2 * u)], [1, rgba('#ff9a3c', 0)]); g.beginPath(); g.moveTo(c[0], c[1]); g.lineTo(c[0] + Math.cos(a - w) * l, c[1] + Math.sin(a - w) * l); g.lineTo(c[0] + Math.cos(a + w) * l, c[1] + Math.sin(a + w) * l); g.closePath(); g.fill(); } g.restore(); }
// =====================================================================================================================
// D · 5.16, 5.17 · backwards: the golden hall is the picture in ONE light box, round it hundreds of others, all dark. Then this one flickers, too
// =====================================================================================================================
const HD = times('5.16', (S, at) => { const b = at('5.17'); return { r: S.r('5.16'), scan: S.w('scan'), country: S.w('country'), years: S.w('years'), r2: b.r('5.17'), nob: b.w('nobody'), trouble: b.w('trouble') }; });
const ARCFULL = { x: 0, y: L.ARC5.Y, z: L.ARC5.Z - 0.012 - 1100 * L.ARC5.w / 1920, yaw: 0, pitch: 0, F: 1100, cx: 960, cy: 540 };
const arcCam = (t) => { const q = HD(); return viewWay(t, ARCFULL, [[q.r - 0.42, 1.6, { x: -0.82, y: 1.42, z: 2.27, yaw: 0.5, cy: 446 }, E.sio], [q.r + 1.1, q.r2 - 0.45 - q.r - 1.1, { x: -0.9, z: 2.36, yaw: 0.52 }, slowly], [q.r2 - 0.45, 1.6, { x: -0.62, y: 2.0, z: -2.2, yaw: 0.42, cy: 640 }, E.sio]]); };
const FL5 = [[0.02, 0.22, 0.6], [0.5, 0.24, 0.8]]; // it flickers: [after "nobody", how long, how deep]
const boxOnAt = (t) => { const q = HD(); let v = 1; for (const [a, d, k] of FL5) v -= k * Math.sin(Math.PI * seg(t, q.nob + a, q.nob + a + d * 1.5)) ** 0.8; return clamp(v) * (1 - ease(t, q.trouble - 0.02, 0.4, E.io)); };
let HALLPIC = null; // the picture in the box while the camera flies backwards
const signsAt = (t) => { const q = HD(); return [q.scan - 0.25, q.country - 0.12, q.years - 0.25].map((w) => seg(t, w, w + 0.42)); };
/** from one pose into another, c 0…1 */
const between = (A, B, c) => (tt, o) => { const a = K.POSES[A](tt, o), b = K.POSES[B](tt, o), m = {}; for (const n of new Set([...Object.keys(a), ...Object.keys(b)])) { const p = a[n], r = b[n]; m[n] = Array.isArray(p) && Array.isArray(r) ? [lerp(p[0], r[0], c), lerp(p[1], r[1], c)] : c < 0.5 ? p ?? r : r ?? p; } return m; };
/** Kristina Lång stands at the one lit box and pulls its signs down, one word after the other. Then she lets the arm down, turns with her back to us and goes along the wall into the dark, and nobody comes after her */
function atWall(ctx, V, t, on) {
  const q = HD(), go0 = q.years + 0.62, turn0 = go0 - 0.12, turn1 = go0 + 0.32, d = Math.max(0, t - go0 - 0.2), X = 1.02 + 1.5 * (d < 0.5 ? d * d : d - 0.25), Z = 5.6, p = V.p(X, 0, Z), k = p[2], s = 0.0172 * k, far = clamp((X - 1.5) / 1.9), dusk = E.sio(clamp((X - 1.35) / 1.25)), gone = E.io(clamp((X - 2.62) / 0.6)), spin = t > turn0 && t < turn1, left = t <= turn0; if (t < q.r - 0.42 || gone >= 1) return;
  const G = L.SIGNS5, l = signsAt(t), low = l.reduce((m, v, i) => (i ? lerp(m, G.y(i) - 0.02, E.outC(clamp(v * 1.25))) : lerp(1.5, G.y(0) - 0.02, E.outC(clamp(v * 1.25)))), 0), rest = ease(t, turn0 - 0.42, 0.4, E.sio), h = V.p(G.half + 0.02, low, 5.9), hand = [lerp((p[0] - h[0]) / s, 2.6, rest), lerp((h[1] - p[1]) / s, -43, rest)];
  fill(ctx, ell(p[0] + 0.1 * k, p[1], 0.46 * k, 0.075 * k), rgba('#0a0418', 0.7 * (1 - 0.6 * dusk) * (1 - gone))); const f = V.cut([[X - 0.16, 0.004, Z - 0.05], [X + 0.16, 0.004, Z + 0.05], [X + 1.9, 0.004, Z - 0.5], [X + 1.5, 0.004, Z - 1.1]]); if (f.length > 2) { ctx.fillStyle = grad(ctx, p[0], 0, p[0] + 1.7 * k, 0, rgba('#0a0418', 0.6 * on * (1 - dusk)), [1, rgba('#0a0418', 0)]); ctx.beginPath(); poly(f)(ctx, 0, 0); ctx.fill(); }
  const o = { m: L5W.m, wear: 'e5white', hair: 'bun', hairM: L.HAIR5.dark, skin: L.SKIN5[2], rim: '#ffd9ac', rimA: on * (1 - 0.7 * far) };
  L.dimmed(ctx, '#170b30', lerp(1 - 0.74 * on * (1 - 0.8 * far) - 0.12, 0.98, dusk), 1 - gone, (g) => { // out of the light she becomes a dark figure, never a glassy one
    const side = (c, x, dir) => { const left = dir < 0; L.someone(c, x, p[1], 1.72 * k, t, { ...o, dir, pose: left ? 'stand' : between('stand', 'walk', E.sio(clamp(d / 0.4))), phase: (X - 1.02) / 1.15 + 0.3, stride: lerp(5, 12, E.io(clamp(d / 0.45))), light: left ? [-0.9, -0.42] : [-0.75, -0.6], hand: left ? hand : undefined, look: left ? lerp(-0.05, 0.12, clamp((1.4 - low) * 2)) : 0.05 }); };
    if (spin) L.turnRound(g, p[0], p[1], 1.72 * k, t, E.sio(seg(t, turn0, turn1)), (c, dir) => side(c, 0, dir), { ...o, neck: L.SKIN5[2], wearBack: 'e5whiteTurn', light: [-0.85, -0.5] }); else side(g, p[0], left ? -1 : 1);
  });
}
const L5W = K.WEAR.e5white;
shot({ id: '5.16', pre: 0, draw(ctx, t) {
  const q = HD(), on = boxOnAt(t), hot = E.io(seg(t, q.r + 0.1, q.r + 0.42)) * (1 - E.io(seg(t, q.r + 0.42, q.r + 0.85)));
  L.archive(ctx, t, { cam: arcCam(t), on, img: t < q.r + 0.42 ? HALLPIC : null, hot, labels: signsAt(t), white: ease(t, q.trouble - 0.02, 0.34), seal: [seg(t, q.r + 0.1, q.r + 0.36), seg(t, q.r + 0.42, q.r + 1.02)], her: (g, V) => atWall(g, V, t, on), air: HALLPIC ? E.io(seg(t, q.r - 0.48, q.r - 0.05)) : 1 });
}, out: { k: 'fn', lead: 0.42, dur: 1.35, fn(ctx, u, before, after, t) { // it has gone out: only its pale rectangle is left, and that is a blank sheet of paper in the afternoon light
  const V = view(arcCam(t)), A = L.ARC5, Z = A.Z - 0.012, Q0 = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([a, b]) => V.p(a * A.w / 2, A.Y + b * A.h / 2, Z)), M = L.deskMap(0), W = L.SHEET5.w, H = L.SHEET5.h, Q1 = [[0, 0], [W, 0], [W, H], [0, H]].map(([x, y]) => [M.o[0] + x * M.ex[0] + y * M.ey[0], M.o[1] + y * M.ey[1]]), e = E.sio(seg(u, 0.1, 0.66)), k = 0.62 * E.io(seg(u, 0.05, 0.45)), v = E.sio(seg(u, 0.24, 1)), x = lerp(-340, 2500, v);
  if (v < 1) { before(ctx); if (k > 0) { ctx.fillStyle = rgba('#120725', k); ctx.fillRect(-60, -60, 2040, 1200); } }
  if (v > 0) { const [lc, m] = maskLayer(); m.save(); m.setTransform(1, 0, 0, 1, 0, 0); m.globalAlpha = 1; m.clearRect(0, 0, 1920, 1080); after(m); m.globalCompositeOperation = 'destination-in'; m.fillStyle = grad(m, x - 190, 0, x + 300, 150, 'rgba(0,0,0,1)', 'rgba(0,0,0,0)'); m.fillRect(0, 0, 1920, 1080); m.restore(); ctx.drawImage(lc, 0, 0); if (v < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = grad(ctx, x - 420, 0, x + 520, 280, rgba('#ff9a50', 0), [0.5, rgba('#ff9a50', 0.3 * Math.sin(Math.PI * v))], [1, rgba('#ff9a50', 0)]); ctx.fillRect(-60, -60, 2040, 1200); ctx.restore(); } }
  const a = E.io(seg(u, 0, 0.1)) * (1 - E.io(seg(u, 0.82, 1))); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; const q = Q0.map((p, i) => [lerp(p[0], Q1[i][0], e), lerp(p[1], Q1[i][1], e) - 40 * Math.sin(Math.PI * e)]); wash(ctx, (q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2, 420, '#ffc79a', 0.2 * Math.sin(Math.PI * clamp(u * 1.1)), { sy: 0.6 }); const c1 = step(E.io(seg(u, 0.06, 0.6)), 24), up = Math.sin(Math.PI * clamp(e)); if (up > 0.02) fill(ctx, poly(q.map(([x, y]) => [x + 16 * up, y + 46 * up])), rgba('#2a1030', 0.3 * up)); fill(ctx, poly(q), grad(ctx, q[3][0], q[3][1], q[1][0], q[1][1], tone('#453460', '#ffe6c2', c1), [0.55, tone('#54416f', '#fff6e2', c1)], [1, tone('#5d4a78', '#fffdf4', c1)])); line(ctx, [q[3], q[2]], tone('#33244c', '#d9a98a', c1), 2.4); line(ctx, [q[0], q[1]], tone('#7a679a', '#ffffff', c1), 1.6); ctx.restore(); }
} } });
// =====================================================================================================================
// E · 5.18 to 5.21 · the pane goes out and is a blank sheet at school; the pencil spins like a bottle; then the same desk in cyan light, and the pencil does not stop any more
// =====================================================================================================================
const HE = times('5.18', (S, at) => { const b = at('5.19'), c = at('5.20'), d = at('5.21'); return { r: S.r('5.18'), school: S.w('school'), r19: b.r('5.19'), blank: b.w('blank'), zero: b.w('zero'), guess: b.w('guess'), r20: c.r('5.20'), zero2: c.w('zero'), idk: c.w("I don't"), know: c.we('know'), learns: c.w('learns'), guess2: c.w('guess'), too: c.w('too'), r21: d.r('5.21'), part: d.w('part'), makes: d.w('makes'), things: d.w('things'), r22: at('5.22').r('5.22') }; });
const SP = L.SHEET5.spin, PB = Math.atan2(L.SHEET5.opt.B[1] - SP[1], L.SHEET5.opt.B[0] - 47 - SP[0]);
/** the pencil turns about its middle: where its tip is */
const spun = (a, lift = 0) => [SP[0] + Math.cos(a) * L.SHEET5.L * 0.5, SP[1] + Math.sin(a) * L.SHEET5.L * 0.5, a, lift];
const schoolCam = (t) => { const q = HE(); return along(t, [780, 520, 0.915], [[q.r19 + 0.5, 2.7, [764, 526, 0.955], slowly], [q.r20 + 0.2, 3.3, [786, 519, 0.985], slowly], [q.guess2 + 0.317, 1.35, [1406, 423, 1.78], E.sio], [q.r21 + 0.2, 2.1, [1412, 419, 1.83], slowly]]); };
/** a camera held in the hand: while it goes to the drawing the sheet turns a little, and stays turned */
const schoolRoll = (t) => { const q = HE(); return along(t, 0, [[q.r20 + 0.2, 3.3, -0.012, slowly], [q.guess2 + 0.25, 1.35, 0.022, E.sio]]); };
/** the disc leans over its drawing and has sunk back before the sheet is lifted */
const seat19 = (t) => { const q = HE(), S = L.SHEET5.seat; return along(t, S, [[q.guess2 + 0.4, 1.2, [1172, 850, S[2]], E.io], [q.things + 0.62, 0.42, [1172, 1040, S[2]], E.in]]); };
const kidPen = (t) => { const q = HE(), sp = seg(t, q.zero + 0.34, q.guess + 0.02), w = seg(t, q.guess, q.guess + 0.6); return spun(lerp(PB - TAU * 2.6, PB, 1 - (1 - sp) ** 2.4) + 0.05 * Math.sin(w * TAU) * (1 - w)); };
shot({ id: '5.18', pre: 0, draw(ctx, t) {
  const q = HE(), m = ease(t, q.r19 - 0.42, 1.25, E.sio), cy = E.sio(seg(t, q.r20 + 0.03, q.r20 + 0.95)), z0 = q.zero;
  const kid = { zero: seg(t, z0 - 0.12, z0 + 0.36), cross: seg(t, q.guess + 0.3, q.guess + 0.62), pen: kidPen(t) }, hd = along(t, [690, 930, -0.42], [[z0 - 0.36, 0.6, [486, 842, -0.3], E.outQ], [z0 + 0.3, 0.16, [366, 806, -0.24], E.outQ], [z0 + 0.5, 0.85, [690, 930, -0.42], E.io]]);
  // the machine: the pencil starts to circle by itself, faster and faster, then it draws
  const s2 = Math.max(0, t - (q.learns - 0.15)), a2 = PB - 1.2 + (s2 < 0.6 ? 6 * s2 * s2 : 2.16 + 7.2 * (s2 - 0.6)), t0 = q.guess2 + 0.62, away = E.io(seg(t, t0 - 0.42, t0)), bu = seg(t, t0, q.things + 0.2), P0 = spun(a2, 0), D = L.SHEET5.draw, k = D[2] / 100, to = -2.42, st = [D[0] + 8 * k, D[1] + 41 * k], aT = to + TAU * Math.ceil((a2 - to) / TAU);
  const pen = away > 0 ? [lerp(P0[0], st[0], away), lerp(P0[1], st[1], away), lerp(a2, aT, away), 0.6 * Math.sin(Math.PI * away)] : P0;
  L.schoolDesk(ctx, t, { m, cam3: schoolCam(t), roll: schoolRoll(t), cy, print: E.io(seg(m, 0.35, 0.8)), kid, child: m > 0.7 ? E.outQ(seg(m, 0.7, 1)) : 0, hand: hd, seat: seat19(t), disc: seg(t, q.r20 - 0.05, q.r20 + 0.7), think: 0.4 + 0.6 * seg(t, q.learns, q.learns + 0.5),
    bot: { zero: seg(t, q.zero2 - 0.12, q.zero2 + 0.36), words: seg(t, q.idk - 0.12, q.know + 0.1), pen, beast: bu > 0 ? 0.004 + 0.996 * slowly(bu) : 0, home: ease(t, q.things + 0.22, 0.5, E.sio), gone: E.in(seg(t, q.r22 - 0.86, q.r22 - 0.37)) } });
}, out: { k: 'fn', lead: 0.36, dur: 1.4, fn(ctx, u, before, after, t) { // the sheet is lifted against the light; where the sun stands it burns through, and it is the picture of your mother that you hold up at the window
  const C = L.CUT5, e = E.sio(seg(u, 0, 0.62)), [cx, cy, z] = schoolCam(t), F = filmAt(t), rl = schoolRoll(t), S1 = [(C.x + C.w / 2 - cx) * z, (C.y + C.h / 2 - cy) * z], S0 = { x: 960 + S1[0] * Math.cos(rl) - S1[1] * Math.sin(rl), y: 540 + S1[0] * Math.sin(rl) + S1[1] * Math.cos(rl), s: z }, sun = E.io(seg(u, 0.16, 0.6)), h = seg(u, 0.5, 1);
  if (u < 0.02) { before(ctx); return; } after(ctx); if (u >= 1) return;
  const im = L.beastSheet(), s = Math.exp(lerp(Math.log(S0.s), Math.log(F.w / C.w), e)), sy = lerp(1, F.h / C.h / (F.w / C.w), e), [lc, g] = maskLayer();
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1920, 1080); g.save(); g.translate(lerp(S0.x, F.x, e), lerp(S0.y, F.y, e)); g.rotate(lerp(rl, F.r, e) + 0.055 * Math.sin(Math.PI * e)); g.scale(s, s * sy); g.drawImage(im, -C.w / 2, -C.h / 2, C.w, C.h);
  if (sun > 0) { g.beginPath(); g.rect(-C.w / 2, -C.h / 2, C.w, C.h); g.clip(); g.fillStyle = gradR(g, -0.08 * C.w, 0.1 * C.h, 760, [0, rgba('#fff3cf', 0.97 * sun)], [0.3, rgba('#ffd0a0', 0.84 * sun)], [1, rgba('#c98ac0', 0.66 * sun)]); g.fillRect(-C.w / 2, -C.h / 2, C.w, C.h); } g.restore();
  const R = lerp(0, F.w * 1.02, E.inQ(h) * 0.6 + h * 0.4), [sx, sy0] = F.sun; if (R > 1) { g.globalCompositeOperation = 'destination-out'; g.fillStyle = gradR(g, sx, sy0, R, 'rgba(0,0,0,1)', [0.8, 'rgba(0,0,0,1)'], [1, 'rgba(0,0,0,0)']); g.fillRect(0, 0, 1920, 1080); g.globalCompositeOperation = 'source-atop'; g.fillStyle = gradR(g, sx, sy0, R * 1.35, rgba('#fff0c0', 0.95), [0.74, rgba('#fff0c0', 0.95)], [1, rgba('#ffb36a', 0)]); g.fillRect(0, 0, 1920, 1080); }
  g.restore(); ctx.drawImage(lc, 0, 0);
} } });

// =====================================================================================================================
// F · 5.22 to 5.27 · years from now: the scan against the morning sun, a gate of stone, inside the scan, the ring, the GP, the table
// =====================================================================================================================
const HF = times('5.22', (S, at) => { const b = at('5.23'), c = at('5.24'), d = at('5.25'), e = at('5.26'), f = at('5.27');
  return { r: S.r('5.22'), moth: S.w("mother's"), scan: S.w('scan results'), table: S.w('kitchen table'), ask: S.w('ask'), mach: S.w('machine'), shad: S.w('shadow'), r23: S.r('5.23'), old: b.w('old ones'), cert: b.w('certain'), small: b.w('small print'), bottom: b.w('bottom'),
    r24: S.r('5.24'), most: c.w('Most'), normal: c.w('normal'), im: c.w("I'm"), sure: c.w('sure'), that: c.we('of that'), r25: S.r('5.25'), sh2: d.w('shadow'), i: d.w('I'), dont: d.w("don't"), know: d.w('know'), r26: S.r('5.26'), doc: e.w('doctor'), r27: S.r('5.27'), told: f.w('told'), kn2: f.w('know'), bel: f.w('believe'), rest: f.w('rest'), r28: S.r('5.28') }; });
// ---------- what stands in front of the window: your arms with the sheet, your mother, the table ----------
/** you ask the machine: it lifts off the window sill, flies up to the sheet and lays a thin ring round the small shadow */
const askWay = (t) => { const q = HF(), u = seg(t, q.ask + 0.02, q.shad - 0.12), e = u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) ** 2, A = [1462, 675], B = [1470, 430], C = [1330, 150], D = [1088, 196], m = 1 - e, p = [0, 1].map((i) => m ** 3 * A[i] + 3 * m * m * e * B[i] + 3 * m * e * e * C[i] + e ** 3 * D[i]); return { u, x: p[0], y: p[1] + 4 * sway(t, 6, 0.9) * u, up: clamp(u * 4), glow: ease(t, q.ask - 0.22, 0.3) * (0.72 + 0.28 * Math.sin(t * 5)), ring: seg(t, q.shad - 0.2, q.shad + 0.2) }; };
const holders = (ctx, t, dy) => {
  const q = HF(); if (dy > 1150) return; const turn = ease(t, q.ask - 0.15, 0.9, E.sio), bx = 6 * sway(t, 2, 0.7), x0 = 890 + bx + 26 * turn, y0 = 316 + 5 * breath(t, 1) + 10 * turn, r = -0.03 + 0.05 * turn, hd = (u, v) => [x0 + u * Math.cos(r) - v * Math.sin(r), y0 + u * Math.sin(r) + v * Math.cos(r)], H1 = hd(-254, 190), H2 = hd(258, 198), W1 = L.wristOf(...H1, 1.1, -1), W2 = L.wristOf(...H2, 1.1, 1);
  ctx.save(); ctx.translate(0, dy * 1.12); const d = askWay(t); L.film5(ctx, x0, y0, 580, r, { sun: [0.42 - 0.03 * turn, 0.6] });
  const p = hd((744 / 1120 - 0.5) * 580, (300 / 800 - 0.5) * 414); if (d.u > 0.35) { const a = seg(d.u, 0.35, 0.95), im = poly([hd(-290, -207), hd(290, -207), hd(290, 207), hd(-290, 207)]); clipTo(ctx, im, () => { wash(ctx, d.x, d.y, 210, '#4fd2ff', 0.4 * a, { core: 0.12 }); wash(ctx, p[0], p[1], 66, '#4fd2ff', 0.5 * E.io(d.ring), { core: 0.45 }); L.shadowSpot(ctx, p[0], p[1], 14.5, E.io(seg(d.ring, 0, 0.4))); }); }
  if (d.ring > 0) { const e = E.sio(d.ring); wire(ctx, circ(lerp(d.x, p[0], e), lerp(d.y, p[1], e), lerp(25, 31, e) + 1.2 * breath(t)), '#ecfcff', 4.4, clamp(d.ring * 6)); }
  L.bust5(ctx, 820 + bx * 0.4, 880, 1.55, t, { who: 'you', tilt: 0.05 + 0.06 * turn, arms: [[[528, 850], W1], [[1100 + 14 * turn, 850], W2]] }); L.gripBack(ctx, ...H1, 1.1, -1, { r }); L.gripBack(ctx, ...H2, 1.1, 1, { r });
  if (d.up > 0) wash(ctx, d.x, d.y, 25 * (4.4 + 2.4 * d.glow), '#4fd2ff', 0.4 + 0.4 * d.glow); else wash(ctx, d.x, d.y, 25 * (4 + 3 * d.glow), '#4fd2ff', 0.35 + 0.5 * d.glow); fill(ctx, ell(1462, 701, 27, 5), rgba('#5a3040', 0.6 * (1 - d.up))); K.machine(ctx, d.x, d.y, 25, t, { on: 1, k: 1 });
  const look = ease(t, q.moth - 0.12, 0.85, E.sio); L.bust5(ctx, 1300, 905, 1.45, t, { who: 'mother', nod: 1 - look, tilt: lerp(0.05, -0.15, look) + 0.13 * turn, ph: 2 }); ctx.restore();
};
/** you come round the corner of the gate, kneel down and later wipe the sand from the small print */
const kneelTo = (c) => between('stand', 'crouch', c);
const wiper = (t) => (g, X, Y, k, edge = 0) => { const q = HF(), t0 = q.r23 + 0.72, u = seg(t, t0, t0 + 1.5), way = 92 * (u < 0.8 ? u * 1.11 : 0.888 + 0.112 * E.outQ((u - 0.8) / 0.2)), x = 1414 - way, c = ease(t, t0 + 1.42, 0.42, E.sio), w = 0.5 + 0.5 * Math.sin(t * 7.4), a = ease(t, q.small - 0.16, 0.36), o = { dir: -1, light: [-0.7, -0.6], rim: '#ffe2a8' };
  g.save(); if (edge > 1400.5) { g.beginPath(); g.rect(X(edge), -200, 2400, 1600); g.clip(); } fill(g, ell(X(x), Y(887), 26 * k, 3 * k), rgba('#4a2450', 0.6)); if (u < 1) K.du(g, X(x), Y(887), 92 * k, t, { ...o, pose: 'walk', phase: way / 49, stride: 16 }); else K.du(g, X(x), Y(887), 92 * k, t, { ...o, pose: c < 1 ? kneelTo(c) : 'crouch', hand: [lerp(lerp(8, 26, c), 33, a * w), lerp(lerp(-42, -34, c), -29 - 5 * w, a)], look: -0.1 * c }); g.restore(); };
const cam22 = (t) => { const q = HF(), u = ease(t, q.r23 - 0.55, 1.5, E.sio), z0 = ease(t, q.r - 0.15, 1.6, E.sio), z1 = slowly(seg(t, q.r + 1.2, q.r23 + 0.2)) * (1 - u), z2 = ease(t, q.small - 0.62, 1.3, E.sio), z3 = slowly(seg(t, q.r23 + 0.55, q.small + 0.1)), z5 = ease(t, q.table + 0.45, 1.75, E.sio) * (1 - u), s0 = (1 + 0.03 * z1 + 0.04 * z3) * (1 + 0.15 * z5), y0 = 540 - 7 * z1 + 10 * z3 - 30 * z5, x5 = 960 + 60 * z5, z4 = slowly(seg(t, q.small - 0.1, q.r24 - 0.62)); return z2 > 0 ? { x: lerp(x5, 1244, z2), y: lerp(y0, 800, z2), s: Math.exp(lerp(Math.log(s0), Math.log(3.6), z2)) * (1 + (GZ5 / 3.6 - 1) * z4), z0, z2 } : { x: lerp(905, x5, z0), y: lerp(330, y0, z0), s: Math.exp(lerp(Math.log(1.85), Math.log(s0), z0)), z0, z2 }; };
const GZ5 = 3.74; // how close the camera is when it starts to go through the gate
/** where the film in your hands lies on the screen (before you turn to your mother) */
const filmAt = (t) => { const c = cam22(t), x0 = 890 + 6 * sway(t, 2, 0.7), y0 = 316 + 5 * breath(t, 1), r = -0.03, w = 580 * c.s, h = w * 800 / 1120, x = 960 + (x0 - c.x) * c.s, y = 540 + (y0 - c.y) * c.s, a = -0.08 * w, b = 0.1 * h; return { x, y, w, h, r, sun: [x + a * Math.cos(r) - b * Math.sin(r), y + a * Math.sin(r) + b * Math.cos(r)] }; };
shot({ id: '5.22', draw(ctx, t) {
  const q = HF(), u = ease(t, q.r23 - 0.55, 1.5, E.sio), c22 = cam22(t), { z2 } = c22, cam = THRU ? thruCam(THRU.u, t) : c22;
  L.gate5(ctx, t, { u, cam, carve: ease(t, q.r23 + 0.75, 0.7), glint: seg(t, q.cert - 0.2, q.cert + 0.7), sand: ease(t, q.small - 0.04, 0.78, E.sio), fall: 1250 * E.in(clamp(u * 1.35)) * 0.7, disc: null, you: u > 0.8 ? wiper(t) : null, hole: THRU?.im ? (c) => c.drawImage(THRU.im, 0, 0) : null });
  const dy = 1250 * E.in(clamp(u * 1.35)); if (dy < 1240) { ctx.save(); ctx.translate(960, 540); ctx.scale(cam.s, cam.s); ctx.translate(-cam.x, -cam.y); L.tableStrip(ctx, t, dy); holders(ctx, t, dy); ctx.restore(); }
  if (u > 0.55 && z2 < 1) grassFront(ctx, t, (u - 0.55) / 0.45, cam);
}, out: { k: 'fn', lead: 0.62, dur: 1.5, fn(ctx, u, before, after, t) { // through the gate: the same sun hangs behind it, but round the sun it is night, and in the night lies the scan
  THRU = { u, im: throughGate(u, t, after) }; before(ctx); THRU = null; } } });
let THRU = null;
/** where the camera stands on its way through the opening; at u = 1 the sun of the plain lies exactly where the sun of the scan lies */
const thruCam = (u, t) => { const q = HF(), e = E.sio(u), s = Math.exp(lerp(Math.log(GZ5), Math.log(13), E.sio(clamp(u)))), [sx, sy] = scanSun(q, t); const x0 = 960 + (960 - 1244) * GZ5, y0 = 540 + (690 - 800) * GZ5, X = lerp(x0, sx, e), Y = lerp(y0, sy, e); return { s, x: 960 - (X - 960) / s, y: 690 - (Y - 540) / s, sun: [X, Y] }; };
const scanSun = (q, t) => { const rise = ease(t, q.r24 - 0.3, 3, E.sio); return [lerp(20, 96, rise), lerp(960, 828, rise)]; };
/** what is seen through the opening during the passage: the picture of the scan with its sun on the sun of the plain, night grows out from there. It is painted before the gate, on a page of its own: before() and after() share one page, so neither may be called inside the other. */
const throughGate = (u, t, after) => { const q = HF(), cam = thruCam(u, t), [sx, sy] = scanSun(q, t), [lc, g] = maskLayer(), dx = cam.sun[0] - sx, dy = cam.sun[1] - sy, r = lerp(30, 3000, E.in(seg(u, 0.0, 0.72)) ); if (r < 60) return null; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1920, 1080); g.save(); g.translate(dx, dy); after(g); g.restore();
  if (dy < -1) { const y = 1080 + dy - 2, h = Math.min(170, -dy * 2); g.fillStyle = grad(g, 0, y - h, 0, y, rgba('#33184a', 0), [0.55, rgba('#33184a', 0.6)], [1, '#33184a']); g.fillRect(-10, y - h, 1940, h); g.fillStyle = '#33184a'; g.fillRect(-10, y - 0.5, 1940, 1100 - y); }
  g.globalCompositeOperation = 'destination-in'; g.fillStyle = gradR(g, cam.sun[0], cam.sun[1], r, 'rgba(0,0,0,1)', [0.78, 'rgba(0,0,0,1)'], [1, 'rgba(0,0,0,0)']); g.fillRect(-10, -10, 1940, 1100); g.restore(); return lc; };
let MLAYER = null; const maskLayer = () => (MLAYER ??= K.canvas2 ? K.canvas2(1920, 1080) : L.newCanvas(1920, 1080));
// dark grass in front of the lens
function grassFront(ctx, t, a, cam) { const o = (1 - a) * 300 + (cam.s - 1) * 420; ctx.save(); for (let i = 0; i < 34; i++) { const left = i < 20, x = left ? -40 + i * 17 + 9 * rn(i) : 1700 + (i - 20) * 19, h = (left ? 250 - i * 10.5 : 40 + (i - 20) * 12) * (0.7 + 0.5 * rn(i * 3)), w = 14 * sway(t, i * 0.4, 0.8); line(ctx, curveOpen([[x - (left ? 1 : -1) * o * 0.6, 1100 + o], [x + w * 0.3 + 6, 1000 - h * 0.35 + o], [x + w + 26 * (rn(i * 7) - 0.3), 1000 - h + o]], 6), i % 4 ? '#3a1c4a' : '#7a3f5e', 9 - 4 * rn(i), {}); } ctx.restore(); }
// ---------- inside the scan: light from the root to the last tip, then the sun goes behind the shadow ----------
const ridge = (ctx, t, s, a) => { // two tiny people on a dark hill, they look up
  if (s > 3.2) return; const c = L.SHADOW5, k = 1 + (s - 1) * 1.7, X = (x) => 960 + (x - lerp(960, c.x, clamp((s - 1) / 3))) * k, Y = (y) => 540 + (y - lerp(540, 430, clamp((s - 1) / 3))) * k, p = [[X(-300), Y(1500)]]; for (let x = -300; x <= 2300; x += 50) p.push([X(x), Y(926 - 44 * Math.exp(-(((x - 640) / 420) ** 2)) + 26 * Math.sin(x / 390 + 1))]); p.push([X(2300), Y(1500)]);
  fill(ctx, poly(p), grad(ctx, X(0), 0, X(1900), 0, '#5a2648', [0.4, '#3c1c4c'], [1, '#24134a'])); line(ctx, p.slice(1, -1), '#ffcf8c', 4 * k, { a: 0.75 * a }); const f = 905 - 1; fill(ctx, poly([[X(560), Y(f)], [X(760), Y(f - 4)], [X(1160), Y(1090)], [X(760), Y(1090)]]), rgba('#1c0d36', 0.4));
  K.du(ctx, X(618), Y(f), 152 * k, t, { pose: 'back', look: 0.7, light: [-0.8, -0.5], rim: '#ffe6a8' }); L.fromBehind(ctx, X(682), Y(f - 1), 138 * k, t, { wear: 'e5lilac', hair: 'short', hairM: L.HAIR5.silver, neck: L.SKIN5[3], skin: L.SKIN5[3].fill, light: [-0.8, -0.5], rim: '#ffe6a8', turn: -0.3 }); };
/** the camera in the scan is never quite still */
/** a long way back at an even speed, soft only at both ends */
const evenly = (u, a = 0.26) => (u <= 0 ? 0 : u >= 1 ? 1 : u < a ? u * u / (2 * a * (1 - a)) : u < 1 - a ? (u - a / 2) / (1 - a) : 1 - (1 - u) ** 2 / (2 * a * (1 - a)));
const scanZoom = (t) => { const q = HF(); return 1 + 0.034 * slowly(seg(t, q.r24 + 0.9, q.r25 - 0.1)) + 0.045 * slowly(seg(t, q.r25 + 0.55, q.r26 + 0.1)); };
shot({ id: '5.24', draw(ctx, t) {
  const q = HF(), c = L.SHADOW5, z = ease(t, q.r25 - 0.3, 1.2, E.sio), S = 6.2, s = Math.exp(Math.log(S) * z) * scanZoom(t), cam = { s, x: lerp(960, c.x, E.sio(clamp(z * 1.12))), y: lerp(540, c.y + (540 - 452) / S, E.sio(clamp(z * 1.12))) };
  const front = lerp(0.05, 1.18, E.sio(seg(t, q.r24 + 0.25, q.sure + 0.35))), rise = ease(t, q.r24 - 0.3, 3, E.sio), dark = E.sio(seg(z, 0.35, 1));
  // the sun is far behind the scan: on the screen it glides in one calm line until it stands behind the shadow, while the camera goes there
  const z0 = scanZoom(t), hide = clamp(z * 1.05), px = lerp(960 + (lerp(20, 96, rise) - 960) * z0, 960 + (c.x - cam.x) * s, hide), py = lerp(540 + (lerp(960, 828, rise) - 540) * z0, 540 + (c.y - cam.y) * s, hide), sr = lerp(z0, 33 / 92 * S * z0, hide) / s, sx = cam.x + (px - 960) / s, sy = cam.y + (py - 540) / s;
  L.insideScan(ctx, t, { front, cam, sun: [sx, sy, sr, 1 - 0.75 * dark, 1 - 0.9 * seg(z, 0.965, 1)], bright: clamp(front) * (1 - 0.97 * dark), dim: 0.72 * dark, rest: 1 - 0.6 * dark });
  const X = 960 + (c.x - cam.x) * s, Y = 540 + (c.y - cam.y) * s, r = c.r * s; const soft = 1 - E.io(seg(dark, 0.12, 0.45)); if (soft > 0) L.shadowSpot(ctx, X, Y, r, soft); if (dark > 0) { const a = E.io(seg(dark, 0, 0.2)); fill(ctx, circ(X, Y, r), rgba('#130a2c', a)); L.ring5(ctx, X, Y, r, E.in(seg(z, 0.72, 1)), t); fill(ctx, circ(X, Y, r * 1.003), rgba('#130a2c', a)); }
  ridge(ctx, t, s, 1 - dark);
  // the words catch the light
  const o = 1 - ease(t, q.r25 + 0.04, 0.38), W = [["I’M", q.im - 0.05], ['SURE', q.sure - 0.03], ['OF', q.that - 0.58], ['THAT', q.that - 0.47]], size = 106, gap = size * 0.24, ws = W.map(([w]) => textW(w, { size })); let x = 882; W.forEach(([w, t0], i) => { const a = ease(t, t0 - 0.04, 0.32, E.sio) * o; if (a > 0) { type(ctx, w, x, 838 + 10 * (1 - a), { size, col: tone('#ffffff', '#fff3d6', step(ease(t, t0 + 0.2, 0.5))), a, glow: rgba('#ff9a5a', a * a), glowR: 22 }); } x += ws[i] + gap; });
  const D = [['I', q.i], ['DON’T', q.dont ?? q.i + 0.12], ['KNOW', q.know]], z2 = 96, g2 = z2 * 0.24, wd = D.map(([w]) => textW(w, { size: z2 })); let x2 = 960 - (wd.reduce((a, b) => a + b, 0) + 2 * g2) / 2; const o2 = 1 - ease(t, q.r26 + 0.1, 0.25); D.forEach(([w, t0], i) => { const a = ease(t, t0 - 0.17, 0.23, E.sio) * o2; if (a > 0) type(ctx, w, x2, 826, { size: z2, col: '#ffe9c4', a }); x2 += wd[i] + g2; });
}, out: { k: 'fn', lead: 0.2, dur: 1.1, fn(ctx, u0, before, after, t) { const u = seg(u0, 0.155, 1); // the words stand a moment longer, and on "doctor" she is there; the ring is the chest piece of the GP: first one wave of light leaves the ring, behind it it is day; then the camera goes back
  const c = L.CHEST5, S = L.SHADOW5, e = evenly(seg(u, 0.08, 1)), zz = scanZoom(t), r0 = S.r * 6.2 * zz, k = Math.exp(lerp(Math.log(r0 / c.r), 0, e)), x = lerp(960, c.x, e), y = lerp(540 - 88 * zz, c.y, e), R = c.r * k, g = seg(u, 0.03, 0.56), R2 = lerp(R * 1.01, 2300, E.in(g) * 0.5 + g * g * 0.5);
  if (g <= 0) before(ctx); else { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-c.x, -c.y); after(ctx); ctx.restore();
    if (g < 1) { const [lc, m] = maskLayer(), b = lerp(6, 170, g); m.save(); m.setTransform(1, 0, 0, 1, 0, 0); m.clearRect(0, 0, 1920, 1080); before(m); m.globalCompositeOperation = 'destination-out'; m.fillStyle = gradR(m, x, y, R2 + b, 'rgba(0,0,0,1)', [clamp((R2 - b) / (R2 + b)), 'rgba(0,0,0,1)'], [1, 'rgba(0,0,0,0)']); m.fillRect(0, 0, 1920, 1080); m.restore(); ctx.drawImage(lc, 0, 0);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const w = lerp(26, 230, g); ctx.fillStyle = gradR(ctx, x, y, R2 + w, rgba('#ffcf9c', 0), [clamp((R2 - w) / (R2 + w)), rgba('#ffcf9c', 0)], [clamp(R2 / (R2 + w)), rgba('#ffd9ac', 0.72 * clamp(g / 0.1) * (1 - 0.45 * g))], [1, rgba('#ff9a70', 0)]); ctx.fillRect(-10, -10, 1940, 1100); ctx.restore(); } }
  ctx.save(); ctx.globalAlpha *= E.io(seg(u, 0, 0.05)) * (1 - E.io(seg(u, 0.94, 1))); L.chestPiece(ctx, x, y, R, 1 - E.sio(seg(u, 0.36, 0.92)), t, E.io(seg(g, 0.05, 0.4))); ctx.restore(); } } });
shot({ id: '5.26', draw(ctx, t) { const q = HF(); L.gpRoom(ctx, t, { u: ease(t, q.r26, 1.3, E.sio), tube: ease(t, q.r26 + 0.05, 0.85, E.sio) }); },
  out: { k: 'fn', lead: 0.0, dur: 1.15, fn(ctx, u0, before, after, t) { const u = seg(u0, 0.07, 1); // she stands still a moment longer; then the window that lies as light on the wall slides over the whole picture, and now it lies on your kitchen table; the dark round disc goes along and is the shadow
    const c = L.CHEST5, s = L.SPOT5, e = E.sio(u), x = lerp(c.x, s.x, e), y = lerp(c.y, s.y, e), r = lerp(c.r, s.r, e), z = lerp(1, 1.36, e), v = E.sio(seg(u, 0.05, 1)), g = lerp(0.03, -0.004, E.sio(seg(u, 0.35, 0.9)));
    const Q = (a, b) => { const p = [c.x + (70 + 680 * a - 130 * b - c.x) * 1.018, c.y + (14 + 50 * a + 640 * b - c.y) * 1.018], q = [-560 + 3100 * a - 460 * b, -330 + 90 * a + 1760 * b]; return [lerp(p[0], q[0], v), lerp(p[1], q[1], v)]; }, panes = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => [[i / 2 + g, j / 2 + g], [(i + 1) / 2 - g, j / 2 + g], [(i + 1) / 2 - g, (j + 1) / 2 - g], [i / 2 + g, (j + 1) / 2 - g]].map(([a, b]) => Q(a, b))), all = (q) => { q.beginPath(); for (const p of panes) { p.forEach((n, i) => (i ? q.lineTo(...n) : q.moveTo(...n))); q.closePath(); } };
    if (u < 0.97) { ctx.save(); ctx.translate(x, y); ctx.scale(z, z); ctx.translate(-c.x, -c.y); before(ctx); ctx.restore(); ctx.fillStyle = rgba('#2a1038', 0.78 * E.io(seg(u, 0.04, 0.6))); ctx.fillRect(-60, -60, 2040, 1200); }
    LAND27 = u < 1; const a = E.io(seg(u, 0.02, 0.4)); ctx.save(); all(ctx); ctx.clip(); ctx.fillStyle = rgba('#ffd9a6', 0.92 * E.io(seg(u, 0, 0.12))); ctx.fillRect(-60, -60, 2040, 1200); if (a >= 1) after(ctx); else if (a > 0) { const [lc, q] = maskLayer(); q.save(); q.setTransform(1, 0, 0, 1, 0, 0); q.globalAlpha = 1; q.clearRect(0, 0, 1920, 1080); after(q); q.restore(); ctx.globalAlpha *= a; ctx.drawImage(lc, 0, 0); } ctx.restore(); LAND27 = false;
    if (u < 0.95) { ctx.save(); ctx.globalAlpha *= 0.7 * E.io(seg(u, 0, 0.1)) * (1 - seg(u, 0.6, 0.95)); ctx.strokeStyle = '#ffe6bc'; ctx.lineWidth = 3; all(ctx); ctx.stroke(); ctx.restore(); }
    { const m = 1 - E.io(seg(u, 0.35, 0.8)); if (m > 0) { ctx.save(); ctx.globalAlpha *= m; L.chestPiece(ctx, x, y, r, 0, t); ctx.restore(); } ctx.save(); ctx.globalAlpha *= 1 - m; fill(ctx, circ(x, y, r * 1.3), gradR(ctx, x, y, r * 1.3, '#210c28', [0.66, '#260f30'], [0.84, rgba('#331538', 0.7)], [1, rgba('#331538', 0)])); ctx.restore(); }
  } } });
let LAND27 = false; // the dark spot is still on its way
/** the camera comes closer to the round spot, the spot itself stays where it is */
const tabZoom = (t) => { const q = HF(); return 1 + 0.05 * slowly(seg(t, q.r27 + 0.75, q.r28 + 0.2)); };
shot({ id: '5.27', draw(ctx, t) { const q = HF(), s = L.SPOT5, z = tabZoom(t); ctx.save(); ctx.translate(s.x, s.y); ctx.scale(z, z); ctx.translate(-s.x, -s.y); L.sunTable(ctx, t, { spot: LAND27 ? 0 : 1, ring: seg(t, q.kn2 - 0.2, q.kn2 + 0.26), over: ease(t, q.bel - 0.42, 0.95, E.sio), rest: ease(t, q.rest - 0.22, 0.85, E.sio) }); ctx.restore(); }, out: { k: 'fn', lead: 0.5, dur: 1.1, fn(ctx, u, before, after) { // years ago: the sheet of back then is pushed over the table, and it brings its own cold light
    const e = 1 - (1 - E.sio(clamp(u * 1.02))) ** 1.25, x = lerp(2240, 0, e), y = lerp(-330, 0, e), r = lerp(0.2, 0, e), k = lerp(1.04, 1, e); if (e < 1) { before(ctx); const lx = 960 + x - 960 * Math.cos(r), a = Math.sin(Math.PI * clamp(e * 1.04)); ctx.fillStyle = rgba('#12183c', 0.5 * E.io(e)); ctx.fillRect(-60, -60, 2040, 1200); wash(ctx, lx, 540 + y, 760, '#4fd2ff', 0.34 * a, { sy: 1.2 }); }
    ctx.save(); ctx.translate(960 + x, 540 + y); ctx.rotate(r); ctx.scale(k, k); ctx.translate(-960, -540); if (e < 1) { const p = rrect(-12, -12, 1944, 1104, 6); ctx.drawImage(plate('5.28 shadow of the sheet', 1112, 664, (g) => { g.scale(0.5, 0.5); g.translate(180, 90); g.shadowColor = rgba('#120822', 0.9); g.shadowBlur = 44; g.shadowOffsetX = -20; g.shadowOffsetY = 18; g.fillStyle = '#120822'; g.beginPath(); p(g, 0, 0); g.fill(); }), -180, -90, 2224, 1328); ctx.beginPath(); p(ctx, 0, 0); ctx.clip(); } after(ctx); if (e < 1) { line(ctx, [[-10, -12], [-10, 1092]], '#f4fdff', 7, { a: 0.9, cap: 'butt' }); line(ctx, [[-12, 1090], [1932, 1090]], '#5f9cc4', 5, { a: 0.8, cap: 'butt' }); } ctx.restore();
  } } });
// ---------- 5.31b, 5.32: the last sheet does not fall into the machine, it flies into a dark hall and stands there like a painting; then the light goes on and it hangs on your refrigerator ----------
/* the third sheet lifts off its board and turns over: on its other side stands your homework. It fills the picture, and when it goes back it hangs in a dark hall */
const FLY5 = () => { const q = HG(); return [q.them + 0.19, q.buy - 0.04, q.some2 - 0.03]; };
const pageFly = (t) => { const [t0, tm, t1] = FLY5(); if (t <= t0 || t >= t1 + 0.04) return null; const P = L.PAGE5, B = L.TOW.board, [cx, cy, z] = baseCam(t0), x0 = 960 + (B.x - cx) * z, y0 = 540 + (L.TOW.top - 9 - 186 + B.h / 2 - cy) * z, w0 = B.w * z, w1 = 2100, y1 = w1 * P.h / P.w / 2 - 60;
  if (t < tm) { const u = seg(t, t0, tm), e = E.sio(u), v = seg(u, 0, 0.66), c = Math.cos(Math.PI * lerp(v, E.sio(v), 0.4)); return { half: 0, u, p: [lerp(x0, 960, e) + 70 * Math.sin(Math.PI * u) * (1 - u), lerp(y0, y1, e) - 90 * Math.sin(Math.PI * u) * (1 - u), lerp(w0, w1, e), -0.3 * Math.sin(Math.PI * u) * (1 - u) - 0.03 * e, Math.abs(c) < 0.05 ? (c < 0 ? -0.05 : 0.05) : c, { ex: 1 }] }; }
  const u = seg(t, tm, t1), e = E.sio(u); return { half: 1, u, p: [lerp(960, P.x, e), lerp(y1, P.y, e), lerp(w1, P.w, e), -0.03 * (1 - e) + 0.03 * Math.sin(Math.PI * u), 1] }; };
const saleOpt = (t) => { const q = HG(), up = (a) => seg(t, a, a + 0.6), b = q.some2; return { ups: [up(b + 0.55), 0, up(b + 0.12), up(b + 0.95), up(b + 0.32), 0, up(b + 0.74), up(b + 1.3), 0, up(b + 1.12)], big: seg(t, b - 0.42, b + 0.38), some: seg(t, b - 0.02, b + 0.24), two: seg(t, q.two - 0.06, q.two + 0.2), gavel: seg(t, q.apiece - 0.12, q.apiece + 0.3), sink: Math.cbrt(1 - E.sio(seg(t, q.buy - 0.06, q.buy + 0.84))) }; };
// =====================================================================================================================
// G · 5.28 to 5.31a · the round spot is the 0 of back then; somebody rubs it out and sticks a golden dot there; the dot is one of thousands in a machine as high as a tower; in its base walk the people of the company
// =====================================================================================================================
const HG = times('5.28', (S, at) => { const b = at('5.29'), c = at('5.30'), d = at('5.31'), e = at('5.32'), f = at('5.33'); return { r: S.r('5.28'), some: S.w('somebody'), gave: S.w('gave'), pt: S.w('point'), idk: S.w('I'), know: S.w('know'), r29: b.r('5.29'), who: b.w("Who's"), pts: b.w('points'), today: b.w('today'), r30: c.r('5.30'), comp: c.w('companies'), build: c.w('building'), mach: c.w('machines'), r31: d.r('5.31'), write: d.w('write'), graded: d.w('graded'), exer: d.w('exercises'), them: d.w('themselves'), or: d.w('or'), buy: d.w('buy'), some2: d.w('sometimes'), two: d.w('two'), dol: d.w('dollars'), apiece: d.w('apiece'), r32: e.r('5.32'), did: e.w('did'), home: e.w('homework'), free: e.w('free'), r33: f.r('5.33') }; });
const DOT28 = { x: 980, y: 209, r: 71 }; // the golden dot on the sheet
const camG = (t) => { const q = HG(); return along(t, [700, 330, 1.5], [[q.pt + 0.1, 2.4, [716, 326, 1.55], E.io]]); };
const g28 = (t) => { const q = HG(), [cx, cy, z] = camG(t); return [960 + (DOT28.x - cx) * z, 540 + (DOT28.y - cy) * z, DOT28.r * z]; };
const WIPE5 = [[904, 147], [1072, 161], [896, 201], [1076, 225], [900, 261], [1052, 279]];
/** you lift your head to the tower, the same in the way there and in the picture itself */
const lookUp = (t) => lerp(0.35, 1, ease(t, HG().pts - 0.1, 0.9));
shot({ id: '5.28', pre: 0, draw(ctx, t) {
  const q = HG(), w = seg(t, q.some - 0.16, q.gave + 0.04), n = WIPE5.length - 1, at = (u) => { const i = Math.min(n - 1, Math.floor(u * n)), v = E.sio(u * n - i); return [lerp(WIPE5[i][0], WIPE5[i + 1][0], v), lerp(WIPE5[i][1], WIPE5[i + 1][1], v)]; }, stick = seg(t, q.pt - 0.1, q.pt + 0.06), [cx, cy, z] = camG(t), P = (x, y) => [960 + (x - cx) * z, 540 + (y - cy) * z];
  L.schoolDesk(ctx, t, { m: 1, cam3: camG(t), cy: 1, disc: 1, seat: [1330, 660, 186], think: 0.3, bot: { zero: 1, words: 1, dot: (c) => {
    if (w > 0) L.rubbed(c, Array.from({ length: Math.ceil(w * 44) + 1 }, (_, i) => at(Math.min(w, i / 44)))); if (stick > 0) { const s = 1 + 0.16 * (1 - E.outC(stick)), pr = Math.sin(Math.PI * seg(t, q.pt - 0.02, q.pt + 0.24)); L.stick5(c, DOT28.x, DOT28.y, DOT28.r * s * (1 - 0.05 * pr), { shadow: 1 - 0.5 * pr, glow: 0.24 * E.out(stick), peel: ease(t, q.pt + 0.46, 0.44, E.back) }); }
    const g = E.sio(seg(t, q.idk - 0.12, q.know + 0.1)); if (g > 0) { const [bx, by, bw, bh] = L.SHEET5.blank; c.save(); c.beginPath(); c.rect(bx, by, bw, bh); c.clip(); c.globalCompositeOperation = 'multiply'; c.fillStyle = grad(c, bx + bw, 0, lerp(bx + bw, bx - 300, g), 0, rgba('#ffd98a', 0.9), rgba('#ffd98a', 0)); c.fillRect(bx, by, bw, bh); c.restore(); }
  } } });
  // one person, two hands: the right one rubs, the left one brings the dot
  const inn = E.outQ(seg(t, q.some - 0.56, q.some - 0.14)), out = E.in(seg(t, q.gave + 0.03, q.gave + 0.38)), e = P(...at(w)), o1 = 1 - inn + out; if (o1 < 1) L.rubHand(ctx, t, e[0] + 760 * o1, e[1] - 320 * o1, 1.62);
  const i2 = E.outQ(seg(t, q.gave + 0.02, q.pt - 0.02)), o2 = E.in(seg(t, q.pt + 0.26, q.pt + 0.8)), o = 1 - i2 + o2; if (o < 1) { const p = P(DOT28.x + 8, DOT28.y + 12), pr = Math.sin(Math.PI * seg(t, q.pt - 0.04, q.pt + 0.2)), x = p[0] + 150 * o, y = p[1] + 640 * o - 14 * (1 - pr) * (1 - o2); if (stick <= 0) L.dot5(ctx, x - 6, y - 14, DOT28.r * z * 1.16, { shadow: 0.4 }); L.stickHand(ctx, t, x, y, 1.72, pr); }
}, out: { k: 'fn', lead: 0.62, dur: 1.95, fn(ctx, u, before, after, t) { // golden dots pour over the sheet; the first one was only one of them; the camera goes back and they are the belly of a tower
  const q = HG(), B = L.balls5().hero, [gx, gy, gr] = g28(t), z0 = gr / (L.TOW.ball * 1.06), e = E.sio(seg(u, 0.49, 1)), [fx, fy, fz] = L.TOW.far, z = Math.exp(lerp(Math.log(z0), Math.log(fz), e)), sx = lerp(gx, 960 + (B.x - fx) * fz, e), sy = lerp(gy, 540 + (B.y - fy) * fz, e), cam = [B.x - (sx - 960) / z, B.y - (sy - 540) / z, z], pour = seg(u, 0, 0.58); void q; void after;
  if (pour < 1) { before(ctx); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = rgba('#ffbd86', 0.66 * E.io(seg(pour, 0, 0.42))); ctx.fillRect(-60, -60, 2040, 1200); ctx.restore(); } L.tower5(ctx, t, { cam, pour, look: lookUp(t) }); if (pour < 1) L.dot5(ctx, gx, gy, gr, { a: E.io(seg(u, 0, 0.1)) });
} } });
const baseCam = (t) => { const q = HG(); return along(t, L.TOW.far, [[q.r29 + 1.37, 1.35, [966, 614, 0.882], E.io], [q.r30 - 0.14, 1.35, [1196, 792, 2.12], E.sio], [q.r30 + 1.2, 1.4, [1202, 790, 2.16], E.io], [q.mach + 0.22, 1.0, [1140, 210, 1.12], E.inQ], [q.mach + 1.22, 1.0, [1130, -350, 2.1], E.outQ], [q.graded + 0.6, 1.6, [1120, -356, 2.16], E.io]]); };
shot({ id: '5.29', pre: 0, draw(ctx, t) {
  const q = HG(), fl = pageFly(t), [tf, tm5] = FLY5(), t3 = q.them - 0.52;
  if (t >= tm5) { L.auction5(ctx, t, { ...saleOpt(t), page: fl ? fl.p : null }); return; }
  const lit = ease(t, q.comp - 0.12, 0.35), roll = []; for (let i = 0; i < 9; i++) roll.push((t - (q.comp + 0.25 + i * 0.62)) / 1.25); const hit = roll.map((u) => (u - 0.96) * 1.25).filter((d) => d > 0 && d < 0.8), burst = hit.length ? Math.min(...hit) / 0.8 : 0, on = E.out(seg(t, q.mach - 0.1, q.mach + 0.25));
  const wr = t < t3 ? seg(t, q.write, q.graded + 0.1) : seg(t, t3 + 0.38, tf - 0.04), dot = t < t3 ? seg(t, q.graded + 0.1, q.graded + 0.32) : 0, f1 = (t - (q.exer - 0.05)) / 0.85;
  L.tower5(ctx, t, { cam: baseCam(t), lit, turn: 0.34 + 0.3 * (t - q.comp), roll, on, burst, look: lookUp(t), lid: { writes: wr, dot, sheet: (!(f1 > 0 && f1 < 1) || t > t3) && !fl, fly: [[f1, 1]], fresh: t > t3 ? E.sio(seg(t, t3, t3 + 0.42)) : 1, rest: ease(t, q.graded + 0.08, 0.3, E.sio) * (1 - ease(t, t3 + 0.04, 0.36, E.sio)) + ease(t, tf - 0.08, 0.34, E.sio), stamp: Math.sin(Math.PI * seg(t, q.them + 0.12, q.them + 0.62)) } });
  if (fl) L.page5(ctx, ...fl.p);
}, out: { k: 'fn', lead: 0.72, dur: 1.5, fn(ctx, u, before, after, t) { // the stage sinks, only the page stays where it is; behind it the curtain parts, and there is the kitchen of your childhood with the same page on the refrigerator
  const P = L.PAGE5, e = seg(u, 0.2, 0.97), k = seg(u, 0.47, 0.63); void before; if (e > 0) { MAG32 = k > 0 ? 1 + 0.9 * (1 - E.outC(k)) : 0; after(ctx); MAG32 = 1; }
  if (u < 0.99) L.auction5(ctx, t, { ...saleOpt(t), sink: seg(u, 0, 0.58), on: 1 - E.io(seg(u, 0.04, 0.4)), open: { e, low: 1150 * E.in(seg(u, 0, 0.62)) } });
  if (u < 0.5) { ctx.save(); ctx.globalAlpha *= 1 - seg(u, 0.44, 0.5); L.page5(ctx, P.x, P.y, P.w); ctx.restore(); } // from here on it is the page on the refrigerator, the magnet clicks onto it
} } });
let MAG32 = 1, GUST = null; // the magnet comes when the page is there; the page is torn from under it: [x, y, w, rotation, turn]
shot({ id: '5.32', pre: 0, draw(ctx, t) { const q = HG(), up = ease(t, q.did - 0.02, 0.62, E.outQ) * (1 - ease(t, q.free + 0.05, 0.42, E.io)), rc = ease(t, q.did - 0.16, 0.62, E.outQ) * (1 - ease(t, q.free + 0.1, 0.55, E.sio)); L.fridge5(ctx, t, { up, reach: rc, pat: seg(t, q.home, q.home + 0.6), page: GUST, mag: GUST ? 0 : MAG32 }); },
  out: { k: 'fn', lead: 0.36, dur: 1.46, fn(ctx, u, before, after, t) { // a gust takes the page, the round magnet stays, and it is the hub of a wheel: the tyre closes round it
    const m = L.MAG5, P = L.PAGE5, C = L.coverAt(1), [hx, hy] = C.h, e = E.sio(seg(u, 0, 0.86)), r = Math.exp(lerp(Math.log(m.r), Math.log(C.ry), e)), k = r / m.r, x = lerp(m.x, hx, e), y = lerp(m.y, hy, e), g = seg(u, 0.03, 0.5), sx = lerp(1, C.rx / C.ry, E.io(seg(u, 0.4, 0.9))), w = E.io(seg(u, 0.5, 0.84));
    if (w < 1) { GUST = [P.x + 60 * g - 520 * g * g, P.y + 980 * g * g - 60 * g, P.w, -1.5 * g * g - 0.12 * g, Math.max(0.24, Math.cos(g * 2.1))]; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-m.x, -m.y); before(ctx); ctx.restore(); GUST = null; } if (w > 0) { ctx.save(); ctx.globalAlpha *= w; fill(ctx, poly(L.coverAt(1.02).pts), '#e6ebe0'); ctx.restore(); }
    const v = seg(u, 0.12, 0.95), c = 0.45 * E.outC(v) + 0.55 * E.sio(v), s = Math.exp(lerp(Math.log(5.4), 0, c)), fade = E.io(seg(u, 0.86, 1)), hole = (c0) => { L.coverAt(1).pts.forEach(([a, b], i) => { const q = [x + (a - hx) * s, y + (b - hy) * s]; if (i) c0.lineTo(...q); else c0.moveTo(...q); }); c0.closePath(); }, move = (c0) => { c0.translate(x, y); c0.scale(s, s); c0.translate(-hx, -hy); };
    if (v > 0) { if (fade <= 0) { ctx.save(); ctx.beginPath(); ctx.rect(-60, -60, 2040, 1200); hole(ctx); ctx.clip('evenodd'); move(ctx); after(ctx); ctx.restore(); }
      else { const [lc, q] = maskLayer(); q.save(); q.setTransform(1, 0, 0, 1, 0, 0); q.globalAlpha = 1; q.clearRect(0, 0, 1920, 1080); move(q); after(q); q.restore(); /* as one picture, otherwise the car shines through its own wheel */
        ctx.save(); ctx.beginPath(); ctx.rect(-60, -60, 2040, 1200); hole(ctx); ctx.clip('evenodd'); ctx.drawImage(lc, 0, 0); ctx.restore(); ctx.save(); ctx.globalAlpha *= fade; ctx.beginPath(); hole(ctx); ctx.clip(); ctx.drawImage(lc, 0, 0); ctx.restore(); } }
    if (u < 1) { const a = 1 - seg(u, 0.93, 1); ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(sx, 1); ctx.rotate(5 * E.io(u)); L.magnet5(ctx, 0, 0, r, { shadow: 1 - E.io(seg(u, 0.2, 0.7)) }); ctx.restore(); }
  } } });
// =====================================================================================================================
// H · 5.33, 5.34 · a pit stop from the asphalt: golden checks on everything that is quick; then the car is gone and a sheet nobody has touched stays behind
// =====================================================================================================================
const HV = times('5.33', (S, at) => { const b = at('5.34'), c = at('5.35'); return { r: S.r('5.33'), race: S.w('race'), race2: S.w('race', 1), grade: S.w('grade'), quick: S.w('quick'), grade2: S.w('grade', 1), r34: b.r('5.34'), wait: b.w('wait'), two: b.w('two'), years: b.w('years'), r35: c.r('5.35') }; });
const launch = () => HV().r34 + 0.06;
const PCAM = L.PIT5.cam, PEND = { x: -0.8, y: 0.9, z: -0.95, yaw: 0, pitch: 0.618, F: 1700, cx: 960, cy: 372 };
const pitCam = (t) => (t <= launch() + 0.28 ? PCAM : viewWay(t, PCAM, [[launch() + 0.28, 1.05, PEND, E.sio], [launch() + 1.4, 1.6, { y: 0.88 }, E.io]]));
const pitZoom = (t) => 1 + 0.035 * ease(t, HV().r + 0.8, 4.2, E.io) * (1 - ease(t, launch() + 0.1, 0.8)); // the picture comes slowly nearer while they work
const SH0 = { X: -0.95, Z: -0.1, yaw: 0.16 }, SH1 = { X: -0.8, Z: -0.05, yaw: -0.035 };
const pitPaper = (t) => { const a = launch() + 0.3, u = seg(t, a, a + 1.08), e = E.sio(u), up = Math.sin(Math.PI * u ** 0.86) ** 1.25; return { X: lerp(SH0.X, SH1.X, e) + 0.05 * up, Z: lerp(SH0.Z, SH1.Z, e), Y: 0.004 + 0.3 * up, yaw: lerp(SH0.yaw, SH1.yaw, e) + 0.1 * Math.sin(TAU * u) * (1 - u), flip: 0.98 * up + 0.12 * Math.sin(3 * Math.PI * u) * up }; };
let GROW34 = null; // while the sheet grows into the picture: { map, ink2, shadow }
shot({ id: '5.33', pre: 0, draw(ctx, t) {
  const q = HV(), T = launch(), tau = Math.max(0, t - T), dx = 13 * tau * tau, hit = [q.race2 + 0.02, q.grade + 0.02, q.quick + 0.06], checks = hit.map((h) => clamp((t - h) / 0.2, 0, 1)), arm = (h) => Math.max(0, Math.sin(Math.PI * clamp((t - h + 0.3) / 0.72))), rev = seg(t, T - 0.5, T), sk = tau > 0 ? 0 : 0.003 * rev * Math.sin(t * 95);
  const zm = pitZoom(t); ctx.save(); ctx.translate(1230, 470); ctx.scale(zm, zm); ctx.translate(-1230, -470);
  L.pitStop(ctx, t, { only: t > T + 1.4, still: t > T + 1.4 ? PEND : null, cam: pitCam(t), dx, open: 26 * tau / 38, spin: -dx / 0.36, shakeY: sk, checks, slaps: hit.map(arm), sheet: pitPaper(t), paper: GROW34 ?? {}, smoke: seg(t, T, T + 1.4), gone: ease(t, T + 0.14, 0.5), hose: seg(t, T - 0.2, T + 0.3), think: 0.5 + 0.5 * rev });
  if (t > T + 0.76) { const run = [[T + 0.58, -3.4, 2.75, 0.5, 0], [T + 0.58, -4.55, 2.75, 0.84, 1]], V34 = view(pitCam(t)); const sh = GROW34?.shadow ?? 1; if (sh > 0) L.bootsBy(ctx, V34, t, run, sh); L.bootsBy(ctx, V34, t, run, 0); }
  const h = hit[0], i = E.inQ(seg(t, h - 0.46, h)), o = E.io(seg(t, h + 0.12, h + 0.8)), a = 1 - i + o; if (t > h - 0.46 && a < 1) { const c = L.coverAt(1).h; L.slapHand(ctx, t, c[0] + 96 + 620 * a, c[1] + 40 - 420 * a, 3.1, -1.02 + 0.35 * a); } ctx.restore();
}, out: { k: 'fn', lead: 0.5, dur: 1.56, fn(ctx, u, before, after, t) { // the sheet grows until its question fills the picture; its fold becomes the line of a snowy ridge, the upper half falls back and lets the evening in
  const V = view(pitCam(t)), M = L.sheetMap(V, pitPaper(t)), W = L.PSHEET.w / 2, D = L.PSHEET.d / 2, c0 = M(0, 0), k0 = (M(0.01, 0)[0] - M(-0.01, 0)[0]) / 0.02, fy = 640, e = E.sio(seg(u, 0, 0.44)), z = (3100 / k0) ** e, X = lerp(c0[0], 960, e), Y = lerp(c0[1], fy, e);
  const S = (a, b) => { const p = M(a, b); return [lerp(X + (p[0] - c0[0]) * z, X + k0 * z * a, e), lerp(Y + (p[1] - c0[1]) * z, Y + k0 * z * b, e)]; };
  if (u < 0.52) { GROW34 = { map: (a, b) => { const p = S(a, b); return [(p[0] - X) / z + c0[0], (p[1] - Y) / z + c0[1]]; }, ink2: 1 - E.io(seg(u, 0.1, 0.34)), shadow: 1 - E.io(seg(u, 0.02, 0.28)) }; ctx.save(); ctx.translate(X, Y); ctx.scale(z, z); ctx.translate(-c0[0], -c0[1]); before(ctx); ctx.restore(); GROW34 = null; } if (u < 0.4) return;
  const a0 = E.io(seg(u, 0.4, 0.47)), th = Math.PI / 2 * seg(u, 0.47, 0.95) ** 1.6, kp = 0.32 * Math.sin(th), top0 = S(0, -D)[1], hgt = Y - top0, dusk = E.io(seg(u, 0.42, 0.78)), low = 1 - seg(u, 0.58, 0.95), edge = lerp(fy - 100, 1190, E.sio(1 - low));
  const up = (a, b) => { const p = S(a, b), v = (Y - p[1]) / hgt, w = 1 + kp * v; return [960 + (p[0] - 960) / w, Y - hgt * v * Math.cos(th) / w]; }, top = up(0, -D)[1];
  if (th > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-60, -60, 2040, fy + 60); ctx.clip(); after(ctx); ctx.restore(); } if (low < 1) { ctx.save(); ctx.beginPath(); ctx.rect(-60, fy - 1, 2040, 1200 - fy); ctx.clip(); after(ctx); ctx.restore(); }
  const paper = (g, P, y0, y1) => { const q = [P(W, y1), P(-W, y0)]; fill(g, poly([P(-W, y0), P(W, y0), P(W, y1), P(-W, y1)]), '#fff6e2'); if (e >= 1) { g.save(); g.setTransform(g.canvas.width / 1920, 0, 0, g.canvas.height / 1080, 0, 0); g.drawImage(L.S45.plate('5.35 paper', 1920, 1080, (c) => speck(c, S(W, D)[0], S(W, D)[1], S(-W, -D)[0], S(-W, -D)[1], '#f0c8a2', 0.55)), 0, 0, 1920, 1080); g.restore(); } else speck(g, S(W, D)[0], S(W, D)[1], S(-W, -D)[0], S(-W, -D)[1], '#f0c8a2', 0.55); void q; fill(g, poly([P(0, y0), P(W, y0), P(W, y1), P(0, y1)]), rgba('#a884b0', 0.08)); };
  if (low > 0) { const [lc, m] = maskLayer(); m.save(); m.setTransform(1, 0, 0, 1, 0, 0); m.globalAlpha = 1; m.clearRect(0, 0, 1920, 1080); m.save(); m.beginPath(); m.rect(0, Y - 1, 1920, 1081 - Y); m.clip(); paper(m, S, -0.002, D); m.fillStyle = rgba('#a884b0', 0.1); m.fillRect(0, Y - 1, 1920, 1081 - Y); line(m, [S(0, 0), S(0, D)], '#e2c0a6', 2 * z, { a: 0.7 }); L.sheetWords(m, S, 0); if (dusk > 0) { m.globalAlpha = dusk; m.fillStyle = grad(m, 0, fy, 0, 1080, '#a99ad8', '#5f62bb'); m.fillRect(0, Y - 1, 1920, 1081 - Y); m.globalAlpha = 1; } m.restore(); if (low < 1) { m.globalCompositeOperation = 'destination-in'; m.fillStyle = grad(m, 0, edge - 100, 0, edge + 100, 'rgba(0,0,0,0)', 'rgba(0,0,0,1)'); m.fillRect(0, 0, 1920, 1080); } m.restore(); ctx.save(); ctx.globalAlpha *= a0; ctx.drawImage(lc, 0, 0); ctx.restore(); }
  if (th < Math.PI / 2) { const q = poly([up(-W, -D), up(W, -D), up(W, 0), up(-W, 0)]); ctx.save(); ctx.globalAlpha *= a0; clipTo(ctx, q, () => { paper(ctx, up, -D, 0); line(ctx, [up(0, -D), up(0, 0)], '#e2c0a6', 2 * z, { a: 0.7 }); if (dusk > 0) fill(ctx, q, rgba('#8f7fc6', 0.92 * dusk)); }); line(ctx, [up(-W, -D), up(W, -D)], '#fff8ea', 5, { a: 0.95 }); line(ctx, [[-60, Y], [1980, Y]], '#d9b49c', 2.4 * z, { a: 0.9 * (1 - dusk) }); ctx.restore(); clipTo(ctx, q, () => L.sheetWords(ctx, up, 0)); }
} } });
// =====================================================================================================================
// I · 5.35, 5.36 · a winter evening: a giant sows golden dots over the ridge, you work behind your window and do not see it; then others walk behind him with sacks of their own
// =====================================================================================================================
const GI = { h: 616, S: 17, T: 1.9, x0: 96 };
const HI = times('5.35', (S, at) => { const b = at('5.36'), r = S.r('5.35'), dec = S.w('deciding'), k = GI.h / 100, v = 2 * GI.S / 0.6 * k / GI.T, tg = dec - 0.2; // he lets go at tg + n · T
  const gx = (t) => GI.x0 + v * (t - r), gw = (t) => L.LETGO + (t - tg) / GI.T, gp = (t) => gw(t) - 0.12, ridgeY = L.EVE5.ridge + 74, seeds = [];
  // what he sows: from his hand down into the snow in front of him
  for (let n = -1; n < 3; n++) for (let i = 0; i < 17; i++) { const s = 100 * (n + 2) + i, t0 = tg + n * GI.T + 0.17 * rn(s), hd = L.sowHand(L.LETGO + (t0 - tg - n * GI.T) / GI.T), from = [gx(t0) + hd[0] * k, ridgeY + hd[1] * k], near = rn(s * 3) ** 0.8; let to = [gx(t0) + 190 + 560 * rn(s * 7) + 60 * near, lerp(724, 905, near)], roof = 0; if (to[0] > 1100 && to[0] < 1860 && to[1] < 902) { if (i % 3) { to = [1150 + 660 * rn(s * 5), 590]; roof = 1; } else to[1] = 912 + 24 * near; } seeds.push({ t0, t1: t0 + 0.95 + 0.45 * near, from, to, r0: 6.5, r: roof ? 7 : lerp(6.5, 15, near), arc: 60 + 110 * rn(s * 11), s, roof }); }
  // the others: a nurse, a teacher, somebody with a cap and tools, a pony tail, a curly head
  const crew = [
    { x: 700, y: 8, h: 396, T: 1.22, wear: 'e5sageN', hair: 'short', hm: 'dark', sk: 1, m: { fill: '#7b6fae', lit: '#e7d6ff', shade: '#3f3676' } },
    { x: 468, y: -6, h: 374, T: 1.3, wear: 'e5plum', hair: 'bun', hm: 'dark', sk: 2, m: { fill: '#a15a3e', lit: '#ffd09a', shade: '#54283a' } },
    { x: 250, y: 10, h: 412, T: 1.26, wear: 'e5slate', hair: 'short', hm: 'fair', sk: 3, m: { fill: '#3f5b86', lit: '#b9d3f2', shade: '#1e2c54' } },
    { x: 34, y: -4, h: 380, T: 1.2, wear: 'e5ind', hair: 'pony', hm: 'red', sk: 2, m: { fill: '#8d4a72', lit: '#f2b3bd', shade: '#46234e' } },
    { x: -180, y: 8, h: 392, T: 1.28, wear: 'e5pl', hair: 'curly', hm: 'dark', sk: 0, m: { fill: '#6a7f6a', lit: '#e0ecc4', shade: '#33463f' } },
  ].map((c, i) => { const kk = c.h / 100, vv = 2 * 13.5 / 0.6 * kk / c.T, tc = b.w('lab') - 0.72 + i * 0.13; return { ...c, i, at: (t) => c.x + vv * (t - b.r('5.36')), w: (t) => L.LETGO + (t - tc) / (c.T * 1.5), p: (t) => t / c.T + 0.31 * i, tc, cast: c.T * 1.5, kk }; });
  for (const c of crew) for (let n = -1; n < 2; n++) for (let i = 0; i < 5; i++) { const s = 1000 + c.i * 50 + (n + 1) * 10 + i, t0 = c.tc + n * c.cast + 0.1 * rn(s), hd = L.sowHand(L.LETGO + (t0 - c.tc - n * c.cast) / c.cast), from = [c.at(t0) + hd[0] * c.kk, L.EVE5.crew + c.y + hd[1] * c.kk], near = 0.15 + 0.75 * rn(s * 3), to = [c.at(t0) + 90 + 150 * rn(s * 7), lerp(740, 890, near)]; seeds.push({ t0, t1: t0 + 0.5 + 0.25 * near, from, f: 1, to, r0: 5, r: lerp(7, 14, near), arc: 34 + 40 * rn(s), s }); }
  const h1 = at('5.37').r('5.37') - 0.84, hero = { t0: h1 - 1.1, t1: h1, from: [gx(h1 - 1.1) + 30 * k, ridgeY - 60 * k], to: [640, 836], r0: 6, r: 15, arc: 90, s: 77 }; seeds.push(hero); // it falls out of his sack and lies there when the camera comes down
  return { hero, r, dec, pts: S.w('points'), r2: b.r('5.36'), lab: b.w('lab'), gx, gw, gp, seeds, crew };
});
const eveCam = (t) => { const q = HI(); return along(t, [0, 1.04, 0], [[q.r + 1.2, 3.6, [70, 1.0, 0], E.io], [q.r2 - 0.88, 1.35, [-300, 0.86, -18], E.sio], [q.r2 + 0.5, 1.9, [-330, 0.85, -18], E.io]]); };
shot({ id: '5.35', draw(ctx, t) {
  const q = HI(), c = eveCam(t);
  L.eveningField(ctx, t, { cam: c, giant: { x: q.gx(t), p: q.gp(t), w: q.gw(t), h: GI.h, S: GI.S }, seeds: q.seeds, crew: t > q.r2 - 0.86 ? q.crew.map((e) => ({ x: e.at(t), y: e.y, up: E.outQ(seg(t, q.r2 - 0.78 + 0.09 * e.i, q.r2 + 0.22 + 0.1 * e.i)), h: e.h, p: e.p(t), w: e.w(t), o: { wear: e.wear, hair: e.hair, hairM: L.HAIR5[e.hm], skin: L.SKIN5[e.sk], stride: 13.5, light: [0.5, -0.6], rim: '#ffb08e', rimA: 0.9, sack: { w: 7, h: 11, m: e.m } } })) : [] });
}, out: { k: 'fn', lead: 0.68, dur: 2.17, fn(ctx, u0, before, after, t) { // down into one golden dot, the snow round it becomes the floor of the night corridor; the dot lies exactly on the first dot of the nurse, the camera already lifts its head
  const u = u0 * 2.17 / 1.5, q = HI(), [hx, hy, z] = L.eveAt(eveCam(t), ...q.hero.to), T = L.TRAIL5, V = view(nurseCam(t)), p = V.p(T.x, 0.003, T.z[0]), psy = clamp(V.y / Math.hypot(V.y, T.z[0] - V.z), 0.06, 1), e = E.sio(seg(u, 0, 0.71)), s = Math.exp(Math.log(T.r * p[2] / (q.hero.r * z)) * e), m = E.sio(seg(u, 0, 0.59)), gx = lerp(hx, p[0], m), gy = lerp(hy, p[1], m), near = u > 0.635 ? 1 : seg(s, 1.3, 4.9), floor = E.sio(seg(u, 0.645, 0.935));
  if (near < 1) { ctx.save(); ctx.translate(gx, gy); ctx.scale(s, s); ctx.translate(-hx, -hy); before(ctx); ctx.restore(); } if (floor > 0) after(ctx);
  if (near >= 1) L.nearSnow(ctx, gx, gy, 1 - floor, s ** 0.3); else if (near > 0) { const [lc, g] = maskLayer(), R = lerp(40, 2300, near ** 1.7), b = lerp(40, 520, near); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, 1920, 1080); L.nearSnow(g, gx, gy, 1, s ** 0.3); g.globalCompositeOperation = 'destination-in'; g.translate(gx, gy); g.scale(1, 0.62); g.fillStyle = gradR(g, 0, 0, R + b, 'rgba(0,0,0,1)', [clamp((R - b) / (R + b)), 'rgba(0,0,0,1)'], [1, 'rgba(0,0,0,0)']); g.fillRect(-2400, -2400, 4800, 4800); g.restore(); ctx.save(); ctx.globalAlpha *= clamp(near * 8); ctx.drawImage(lc, 0, 0); ctx.restore(); }
  if (u < 1.05) L.dot5(ctx, gx, gy, q.hero.r * z * s, { sy: lerp(0.42, psy, e), shadow: lerp(0.7, 0.8, e), glow: 0.3 * e * (1 - floor), a: E.io(seg(u0, 0, 0.1)) * (1 - seg(u, 0.95, 1.05)) });
} } });
// =====================================================================================================================
// J · 5.37 to 5.39 · people who know what good looks like: the nurse, the teacher, and the trail on the pavement
// =====================================================================================================================
const HJ = times('5.37', (S, at) => { const b = at('5.38'); return { r: S.r('5.37'), safe: S.w('safe'), night: S.w('night'), shift: S.w('shift'), looks: S.w('looks'), like: S.w('like'), r2: b.r('5.38') }; });
const TEA = { dx: 0, k: 13.9, bob: 0 }; // where the teacher is while she walks into the picture
const DOT37 = { x: L.TRAIL5.x, y: 0.78, z: L.TRAIL5.z[0] - 0.55, pitch: Math.atan2(0.78, 0.55), yaw: 0, F: 1300, cx: 960, cy: 560 };
const nurseCam = (t) => { const q = HJ(); return viewWay(t, DOT37, [[q.r - 0.1, 1.5, { x: 0.22, y: 1.34, z: -0.95, pitch: 0.15, yaw: -0.13, cy: 500, F: 1420 }, E.sio], [q.r + 1.5, 2.4, { z: -0.78, y: 1.31 }, E.io]]); };
shot({ id: '5.37', draw(ctx, t) {
  const q = HJ(), cam = nurseCam(t);
  const v = ease(t, q.night - 0.25, 1.0, E.sio), lit = ease(t, q.safe - 0.1, 0.9, E.sio), sail = ease(t, q.night + 0.3, 1.75, E.sio), lay = 1 - 0.75 * ease(t, q.safe + 0.25, 0.7, E.sio), calls = CORRIDOR_END.callsAt(3), off = 1 - ease(t, q.shift + 0.05, 0.4); calls[2] *= off; calls[0] = calls[0] * (1 - ease(t, q.like + 0.15, 0.4)); calls[4] = 0.15;
  L.nightShift(ctx, t, { cam, v, sail, lay, calls, lit, phase: Math.PI + 1.55 * (t - (q.night - 0.25)) * (1 - 0.5 * v) + 0.0, look: 0.2 * ease(t, q.shift - 0.1, 0.6) });
}, out: { k: 'fn', lead: 0.14, dur: 1.36, fn(ctx, u, before, after, t) { // the teacher walks in close to the lens, on her word: in front of her still the night, behind her the classroom
  const e = E.sio(seg(u, 0, 0.72)), back = E.sio(seg(u, 0.6, 1)); TEA.dx = 2010 * (1 - e); TEA.k = lerp(23.5, 13.9, back); TEA.bob = -0.5 * Math.abs(Math.sin(u * Math.PI * 2.2)) * (1 - back); const s5 = E.sio(seg(u, 0.44, 0.94)), bx = lerp(440 + TEA.dx + 40, -460, s5), soft = lerp(6, 330, E.io(seg(u, 0.44, 0.66)));
  if (u < 0.94) { before(ctx); const [lc, g] = maskLayer(); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1920, 1080); if (bx - soft < 1920) { after(g); g.globalCompositeOperation = 'destination-in'; g.fillStyle = grad(g, bx - soft, 0, bx + soft, 0, 'rgba(0,0,0,0)', 'rgba(0,0,0,1)'); g.fillRect(0, 0, 1920, 1080); } g.restore(); ctx.drawImage(lc, 0, 0); L.teacherAt(ctx, t, TEA); } else after(ctx); TEA.dx = 0; TEA.k = 13.9; TEA.bob = 0;
} } });
const HT = times('5.38', (S, at) => ({ r: S.r('5.38'), child: S.w('child'), only: S.w('only'), rep: S.w('repeating'), r2: at('5.39').r('5.39') }));
let DOT38 = [0, 0, 0];
shot({ id: '5.38', draw(ctx, t) {
  const q = HT(), m = ease(t, q.only - 0.15, 0.85, E.sio), say = t > q.child - 0.3 && t < q.r2 - 0.2 ? 1 : 0, talk = say * Math.abs(Math.sin((t - q.child) * 8.4)) * (0.55 + 0.45 * Math.sin(t * 2.9)), ruf = m * (0.35 * Math.sin(t * 3.1) + 0.9 * flash(t, q.rep, { up: 0.12, down: 0.7 }));
  DOT38 = L.lesson(ctx, t, { her: TEA, m, talk: clamp(talk), ruf });
}, out: { k: 'fn', lead: 0.7, dur: 1.26, fn(ctx, u0, before, after, t) { const u = u0 * 0.92 / 1.3; // into the dot in her hand; it falls flat and is the first of the trail on the pavement
  const e = E.sio(seg(u, 0, 0.46)), near = E.io(seg(u, 0.18, 0.4)), floor = E.io(seg(u, 0.4, 0.62)), H = L.STEPS5[L.HERO5], [cx, cy, z] = trailCam(t), [dx, dy, dr] = DOT38[2] ? DOT38 : [350, 830, 43], s = Math.exp(Math.log(122 / dr) * e), gx = lerp(dx, 960 + (H[0] - cx) * z, e), gy = lerp(dy, 540 + (H[1] - cy) * z, e);
  if (near < 1) { ctx.save(); ctx.translate(gx, gy); ctx.scale(s, s); ctx.translate(-dx, -dy); before(ctx); ctx.restore(); } if (floor > 0) after(ctx); L.nearCloth(ctx, gx, gy, floor > 0 ? 1 - floor : near); if (u > 0.18 && u < 0.64) L.dot5(ctx, gx, gy, lerp(dr * s, H[2] * z, e), { sy: lerp(1, 0.4, E.sio(seg(u, 0.26, 0.6))), shadow: seg(u, 0.3, 0.6) * 0.7, glow: 0.25 });
} } });
const HP = times('5.39', (S, at) => ({ r: S.r('5.39'), test: S.w('test'), hosp: S.w('hospital'), school: S.w('school'), take: S.w('take'), any: S.w("anybody's"), word: S.w('word'), r2: at('5.40').r('5.40') }));
const trailCam = (t) => { const q = HP(), H = L.STEPS5[L.HERO5], u = ease(t, q.r + 0.36, 1.4, E.sio), z = Math.exp(Math.log(122 / H[2]) * (1 - u)); return [lerp(H[0], 960, u), lerp(H[1] - 20 / z, 540, u), z]; };
shot({ id: '5.39', draw(ctx, t) {
  const q = HP(), cam = trailCam(t);
  const man = 1 - (1 - seg(t, q.r + 0.16, q.hosp + 0.12)) ** 1.6, bub = clamp(0.16 * E.back(seg(t, q.hosp - 0.1, q.hosp + 0.35)) + 0.2 * E.back(seg(t, q.school - 0.1, q.school + 0.35)) + 0.2 * E.back(seg(t, q.take - 0.05, q.take + 0.35)) + 0.44 * E.back(seg(t, q.any - 0.05, q.any + 0.42)), 0, 1.1), sag = ease(t, q.word + 0.12, 0.6, E.io);
  L.trailScene(ctx, t, { cam, on: ease(t, q.r - 0.1, 1.5), man, bub, sag, point: ease(t, q.take - 0.35, 0.6, E.sio) });
}, out: { k: 'fn', lead: 0.5, dur: 1.5, fn(ctx, u, before, after, t) { // night falls, one golden dot stays: it is the opening of your kitchen lamp, which goes on
  const V = view(kitCam(t)), [X, Y, Z] = L.KIT5.lamp, p = V.p(X, Y, Z), s = 0.215 * p[2] / 100, H = L.STEPS5[L.HERO5], go1 = E.sio(seg(u, 0.12, 0.56)), dark = 0.7 * E.sio(seg(u, 0, 0.36)) * (1 - E.sio(seg(u, 0.5, 0.96))), x = E.io(seg(u, 0.34, 0.6)); // the square stays visible as a dark blue night, and out of the same blue comes the kitchen
  if (x < 1) before(ctx); if (x >= 1) after(ctx); else if (x > 0) { const [lc, m] = maskLayer(); m.save(); m.setTransform(1, 0, 0, 1, 0, 0); m.globalAlpha = 1; m.clearRect(0, 0, 1920, 1080); after(m); m.restore(); ctx.save(); ctx.globalAlpha *= x; ctx.drawImage(lc, 0, 0); ctx.restore(); }
  if (dark > 0) { const R = 1900 * E.in(seg(u, 0.5, 0.95)) + 10; ctx.save(); ctx.fillStyle = u < 0.5 ? rgba('#0f1244', dark) : gradR(ctx, p[0], p[1] + 40, R + 620, [0, rgba('#0f1244', 0.35 * dark)], [clamp(R / (R + 620)), rgba('#0f1244', dark)], [1, rgba('#0f1244', dark)]); ctx.fillRect(-60, -60, 2040, 1200); ctx.restore(); }
  const k = 1 - E.io(seg(u, 0.62, 0.82)); if (k > 0) { const w = lerp(H[2], lerp(136, 94, E.sio(seg(u, 0.5, 0.66))) * s, go1), hx = lerp(H[0], p[0], go1), hy = lerp(H[1], p[1] + 2 * s, go1) - 60 * Math.sin(Math.PI * go1); L.dot5(ctx, hx, hy, w, { sy: lerp(0.4, 0.075, go1), glow: 0.4, gr: lerp(6, 2.6, go1), a: k * E.io(seg(u, 0, 0.12)) }); }
} } });
// =====================================================================================================================
// K · 5.40 to 5.46 · your kitchen table at night. One room, one camera: behind you, over the table, the door, the window, the hallway
// =====================================================================================================================
const HK = times('5.40', (S, at) => { const b = at('5.41'), c = at('5.42'), d = at('5.43'), e = at('5.44'), f = at('5.45'), g = at('5.46'); return {
  r: S.r('5.40'), have: S.w('have to'), r1: S.r('5.41'), kit: b.w('kitchen table'), one: b.w('the one'), giv: b.w('giving'), test: b.w('test'), r2: S.r('5.42'), ten: c.w('ten cases'), solved: c.w('solved'), leave: c.w('leave out'), names: c.w('names'),
  r3: S.r('5.43'), mach: d.w('machine'), wo: d.w('without'), comp: d.w('compare'), r4: S.r('5.44'), bed: e.w('bedtime'), know: e.w('know'), slips: e.w('slips'), r5: S.r('5.45'), not: f.w('Not'), build: f.w('builders'),
  r6: S.r('5.46'), but: g.w('But'), train: g.w('training'), own: g.w('own'), repl: g.w('replacement') }; });
const kitCam = (t) => { const q = HK(), up = ease(t, q.r2 - 0.5, 1.4, E.sio), down = ease(t, q.r4 + 0.05, 1.4, E.sio), pan = seg(t, q.r6 - 0.6, q.r6 + 1.12);
  let c = viewWay(t, { x: -0.06, y: 1.72, z: -0.35, pitch: -0.07, F: 1500, cx: 960, cy: 500 }, [[q.r + 0.1, 2.0, { x: -0.15, y: 1.52, z: -1.5, pitch: 0.13 }], [q.r1 + 0.2, 2.9, { z: -1.27, x: -0.11 }, slowly], [q.r2 - 0.5, 1.4, { x: 0, y: 1.72, z: 1.42, pitch: 1.5535, F: 1400, cy: 510 }], [q.r2 + 0.95, 6.0, { y: 1.692 }, slowly], [q.r4 + 0.05, 1.4, { x: 0.03, y: 1.7, z: 0.4, pitch: 0.655, F: 1500, cy: 518 }], [q.r4 + 1.5, 2.0, { z: 0.45 }], [q.r5 - 0.28, 1.35, { x: -1.02, y: 1.62, z: 0.95, pitch: 0, F: 1400, cy: 540 }], [q.r5 + 1.05, 1.2, { z: 1.02 }]]);
  if (up > 0 && up < 1) c.y += 0.78 * Math.sin(Math.PI * up); if (down > 0 && down < 1) c.y += 0.12 * Math.sin(Math.PI * down);
  if (pan > 0) { const hold = E.outQ(seg(t, q.r6 + 1.05, q.r6 + 2.6)); c = { ...c, x: lerp(c.x, 1.52, E.sio(clamp(pan * 1.16))), y: lerp(c.y, 1.76, E.sio(pan)), z: lerp(c.z, 3.29 + 0.055 * hold, E.sio(clamp((pan - 0.16) / 0.84))), F: lerp(1400, 1700, E.sio(pan)) }; }
  return c; };
const kitTable = (t, V) => (ctx) => { const q = HK(), C = L.CARD5; if (t < q.r + 0.2 || t > q.r5 + 1.2) return;
  const deal = (i) => ease(t, q.solved - 0.6 + 0.075 * i, 0.55, E.out), a0 = (i) => q.mach - 0.12 + 0.06 * (i % 5) + (i > 4 ? 0.24 : 0), away = (i) => ease(t, a0(i), 0.85, E.in), cutAt = (i) => E.io(seg(t, a0(i), a0(i) + 0.24)), come = (i) => ease(t, q.comp - 0.74 + 0.065 * i, 0.75, E.out), slip = (i) => (L.isBad(i) ? E.back(seg(t, q.slips - 0.08 + 0.05 * (i % 3), q.slips + 0.34 + 0.05 * (i % 3))) : 0), amb = (i) => (L.isBad(i) ? ease(t, q.slips - 0.06, 0.4) * (0.9 + 0.1 * breath(t * 1.4, i)) : 0);
  // the pen runs through all names of a row in one line: upper row to the right, lower row back
  const w1 = ease(t, q.leave - 0.1, 0.62, E.sio), w2 = ease(t, q.leave + 0.66, 0.62, E.sio), px = w2 > 0 ? lerp(0.62, -0.62, w2) : lerp(-0.62, 0.62, w1), black = (i, X) => (i < 5 ? clamp((px - X + C.w / 2) / C.w) * (w2 > 0 ? 0 : 1) + (w2 > 0 ? 1 : 0) : w2 > 0 ? clamp((X + C.w / 2 - px) / C.w) : 0);
  const S0 = [0.0, 1.464], stack = deal(9) < 1; for (let i = 9; i >= 0; i--) { const [X, Z] = C.place(i), u = deal(i); if (u >= 1 && stack) continue; if (u < 1) continue; void X; void Z; }
  const show = (i) => { const [X, Z] = C.place(i), u = deal(i), r0 = 0.05 * (rn(i * 3 + 9) - 0.5), a = away(i), cm = come(i), s = slip(i), am = amb(i); if (u <= 0) return;
    if (u < 1) { L.caseCard(ctx, V, i, lerp(S0[0], X, u), lerp(S0[1], Z, u), lerp(r0 + 0.5 * (i % 2 ? 1 : -1), r0 * 0.4, u), { lift: 0.05 * Math.sin(Math.PI * u) }); return; }
    if (a <= 0) { L.caseCard(ctx, V, i, X, Z, r0 * 0.4, { black: black(i, X), dir: i < 5 ? 1 : -1 }); return; }
    L.caseCard(ctx, V, i, X, Z, r0 * 0.4 * (1 - cm), { part: 'yours', lab: ease(a, 0.05, 0.4), amber: am, cut: cutAt(i) }); if (a < 1) L.caseCard(ctx, V, i, X + 0.02 * a, Z + 1.0 * a, r0 * 0.4 + 0.1 * a * (rn(i) - 0.5), { part: 'case', black: 1, dir: i < 5 ? 1 : -1, lift: 0.03 * a, cut: cutAt(i) });
    if (cm > 0) L.caseCard(ctx, V, i, X + 0.052 * s, Z + 0.95 * (1 - cm) + 0.012 * s, 0.16 * (1 - cm) * (rn(i + 5) - 0.5) + 0.11 * s, { part: 'its', lab: 1, amber: am }); };
  if (deal(0) < 1 || stack) for (let j = 3; j >= 0; j--) if (deal(9) < 0.4) L.caseCard(ctx, V, j, S0[0] + 0.004 * j, S0[1] - 0.005 * j, 0.03 * (j - 1.5), {});
  for (let i = 0; i < 10; i++) show(i);
  // the cover of the pile, later pushed over to the machine
  { const o = ease(t, q.solved - 0.72, 0.8, E.in); if (o < 1) L.coverCard(ctx, V, S0[0] - 0.03 * o, S0[1] - 0.004 + 1.1 * o, -0.02 - 0.12 * o); }
};
const kitHands = (ctx, t, V) => { const q = HK(), P = (X, Z) => V.p(X, L.KIT5.y, Z), LG = [-0.35, -0.9]; if (V.pitch < 1.2) return;
  // left hand: holds the cards, then lies on your answers
  { const a = ease(t, q.solved + 0.1, 0.7, E.sio), b = ease(t, q.r3 - 0.05, 0.5, E.sio), out = ease(t, q.comp - 0.55, 0.6, E.in), p = P(lerp(-0.74, -0.42, b), lerp(1.12, 1.165, b)); if (a > 0 && out < 1) L.handOnTable(ctx, 'l', p[0] - 40 * (1 - a), p[1] + 520 * (1 - a) + 560 * out, 0.16, -1, LG); }
  { const b = ease(t, q.r3 + 0.08, 0.55, E.sio), out = ease(t, q.comp - 0.5, 0.6, E.in), p = P(0.4, 1.16); if (b > 0 && out < 1) L.handOnTable(ctx, 'r', p[0] + 60 * (1 - b), p[1] + 520 * (1 - b) + 560 * out, -0.14, 1, LG); }
  // right hand with the felt pen
  { const a = ease(t, q.leave - 0.9, 0.78, E.outC), out = ease(t, q.leave + 1.32, 0.42, E.in), w1 = ease(t, q.leave - 0.1, 0.62, E.sio), w2 = ease(t, q.leave + 0.66, 0.62, E.sio), hop = Math.sin(Math.PI * seg(t, q.leave + 0.5, q.leave + 0.7)); if (a > 0 && out < 1) { const X = w2 > 0 ? lerp(0.62, -0.62, w2) : lerp(-0.62, 0.62, w1), Z = lerp(1.616, 1.316, ease(t, q.leave + 0.5, 0.2, E.sio)) + 0.104, p = P(X, Z); L.markArm(ctx, p[0] + 2000 * (1 - a) + 900 * out, p[1] + 6 + 1130 * (1 - a) + 760 * out - 26 * hop, lerp(0.46, 0.38, w2 > 0 ? 1 : ease(t, q.leave + 0.5, 0.2, E.sio)) + 0.2 * (X + 0.62) / 1.24); } }
};
const kitSheet = (ctx, t) => { const q = HK(), a = ease(t, q.r5 + 0.12, 0.85, E.out), away = ease(t, q.build + 0.12, 0.8, E.sio), out = ease(t, q.r6 - 0.62, 0.62, E.in); if (a <= 0 || out >= 1) return; L.heldSheet(ctx, 1290 + 210 * away + 260 * out, 718 + 584 * (1 - a) + 22 * away + 560 * out + 5 * sway(t, 1, 0.7), -0.12 + 0.2 * away + 0.03 * sway(t, 2, 0.6), t); };
/** "you're the one giving the test": your pen taps the cover on "one" and on "test"; between the two the disc sits up on its books */
const taps = (t) => { const q = HK(); return [q.one + 0.1, q.test + 0.05].reduce((m, w, i) => m + (0.75 + 0.25 * i) * E.sio(seg(t, w - 0.42, w - 0.13)) * (1 - E.in(seg(t, w - 0.13, w))), 0); };
shot({ id: '5.40', draw(ctx, t) {
  const q = HK(), V = view(kitCam(t)), th = lerp(Math.PI, 0, ease(t, q.r6 + 0.72, 1.42, E.sio)), hall = t > q.r6 - 0.6, calm = ease(t, q.repl + 0.02, 0.75);
  L.kitchen5(ctx, V, t, { on: ease(t, q.r + 0.02, 0.5) * (0.965 + 0.035 * K.flick(t)), hop: Math.sin(Math.PI * seg(t, q.giv - 0.1, q.giv + 0.24)) + 0.5 * Math.sin(Math.PI * seg(t, q.giv + 0.24, q.giv + 0.46)), think: 0.25 + 0.75 * ease(t, q.mach + 0.2, 0.5) * (1 - ease(t, q.comp + 0.5, 0.6)), cyan: 1 - ease(t, q.r6 - 1.05, 0.42, E.io), lampA: 1 - ease(t, q.r6 - 0.95, 0.32), gone: hall,
    crowd: hall && V.x > 0.9 ? 0 : seg(t, q.r5 + 0.1, q.r5 + 1.25), press: seg(t, q.build + 0.1, q.build + 0.75), lean: ease(t, q.build + 0.2, 0.9, E.sio), kid: seg(t, q.r4 + 0.5, q.r4 + 3.75), coat: hall ? th : undefined, warm: 1 - 0.72 * calm, calm, table: kitTable(t, V), arm: (c) => L.penArm(c, V, t, ease(t, q.r1 + 0.1, 0.9), ease(t, q.r2 - 0.2, 0.62, E.in), taps(t)), you: t < q.r2 + 0.5 ? { s: 1.75, tilt: 0.05 + 0.05 * ease(t, q.one, 0.8) } : null });
  kitHands(ctx, t, V); kitSheet(ctx, t);
}, out: { k: 'cut' } });

// ---------- rows that are not built yet: a quiet ground, so that the station always runs ----------
{ const have = new Set(SHOTS.map((s) => s.id)), first = (id) => ROWS5.indexOf(id); void first; void have; }
export default (T) => { LOOK = looker(T); return timed(T, SHOTS); };
