// scenes/h.mjs · hook of film 126 (H.01–H.22)
import { S, M, V } from '../lib/solid.mjs';
import * as K from '../lib/f126_kit.mjs';
import { C, E, seg, kf, clamp, lerp, v3, drift, type, rgba, mixHex, spring, rnd, pulse, path3 } from '../engine.mjs';
import { takeB, C08, VISOR } from './h2.mjs';
import { hands, glass } from './h3.mjs';
import { report } from './h4.mjs';
import { door } from './h5.mjs';

const BATH = M.at(0, 0, 0);
// ---- the robot at the wall: everything that repeats between H.01 and H.13 lives here
const FREEZE = 1.27;                                             // the arm stops dead (before 2 s: a stranger must see it freeze)
export function bathRobot(t, o = {}) {
  // scrubbing strokes up to FREEZE, then nothing at all moves in the body. The stroke ends in the air, a hand's width off the wall.
  const ph = Math.min(t, FREEZE) * 2 * Math.PI * 1.55, end = seg(t, FREEZE - .30, FREEZE, E.in3), hx = lerp(-1.678 - .012 * Math.cos(ph), -1.49, end), hy = lerp(1.545 + .085 * Math.sin(ph), 1.63, end), hz = -1.44 + .03 * Math.cos(ph) * (1 - end), sw = Math.sin(ph) * (1 - end);
  const x = -.90, z = -1.5, tw = t - FREEZE, dmp = tw > 0 ? Math.exp(-tw * .85) : 1, bz = tw > 0 ? 11 * dmp * Math.sin(tw * 5.6) : sw * .8, bx = tw > 0 ? 5 * dmp * Math.sin(tw * 5.2 + .4) : 0;
  const r = K.robot(S, { x, z, yaw: -24, lean: 4 + sw * .5, twist: -5 + sw * 1.1, side: 1.5, head: [-15, -13 + sw * .6, 0], armR: { to: [hx, hy, hz], pole: [-1.45, .7, -.7], curl: [.78, .9, .93, .95, .97], spread: 0, hand: { y: [-.97, .12, -.12], z: [-.10, .05, 1] } }, armL: { f: 9, s: 13, bend: 16, curl: [.8, .92, .94, .96, .98], spread: 0 }, legL: { x: .125, z: .06 }, legR: { x: .11, z: -.05 }, light: o.light ?? 1, spill: o.spill ?? .55, ...(o.pose || {}) });
  const br = o.brush === false ? {} : K.brush(S, r.handR.t(0, .012, 0)); if (o.bucket !== false) K.bucket(S, r.handL.p([0, .098, .034]), { sz: bz, sx: bx, yaw: -24 }); return { ...r, brush: br };
}
function bathLight(b, o = {}) {
  S.dir({ dir: o.dir || K.DAY.dir, col: K.DAY.col, i: 1.8 * (o.day ?? 1), size: .035, stip: .7, gobo: { c: b.win.c, u: [0, 0, 1], v: [0, 1, 0], w: b.win.w, h: b.win.h, nx: 2, ny: 2, bar: .022 } });
  S.point({ pos: [1.1, 1.9, -.6], col: '#c9d2ff', i: .62 * (o.fill ?? 1), range: 5.5, pw: 1.5, stip: .3, shadow: false });
}
const AIR = { box: [[-1.8, .1, -2.6], [1.6, 2.4, -.3]], dir: K.DAY.dir };
// a drop that hangs, trembles and falls: p = where it hangs (world), t0 = lets go
function drop(ctx, t, p, born, t0, floor = 0) {
  if (t < born) return; const g = clamp((t - born) / (t0 - born)), fall = Math.max(0, t - t0), y = p[1] - .5 * 6.2 * fall * fall, yy = Math.max(floor, y), q = S.project([p[0], yy, p[2]]); if (!q) return; const s = q[2] * .0125 * (.35 + .65 * E.out3(g)), tr = fall ? 0 : Math.sin(t * 31) * .06 + Math.sin(t * 19) * .05, st = fall ? Math.min(1.9, 1 + fall * 4) : 1 + .35 * g + tr * g;
  if (y > floor) { ctx.save(); ctx.translate(q[0], q[1] + (fall ? 0 : s * .9)); ctx.scale(1 - tr * .4 * g, st); const gr = ctx.createLinearGradient(0, -s, 0, s); gr.addColorStop(0, 'rgba(190,212,255,.75)'); gr.addColorStop(1, '#ffffff'); ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(0, -s * 1.7); ctx.bezierCurveTo(s * .3, -s * .8, s, -s * .4, s, s * .15); ctx.arc(0, s * .15, s, 0, Math.PI); ctx.bezierCurveTo(-s, -s * .4, -s * .3, -s * .8, 0, -s * 1.7); ctx.fill(); ctx.restore(); }
  const tl = t0 + Math.sqrt(2 * (p[1] - floor) / 6.2), d = t - tl; if (d > 0 && d < 1.6) for (let i = 0; i < 3; i++) { const u = clamp((d - i * .13) / 1.1); if (u <= 0 || u >= 1) continue; const R = q[2] * (.03 + .24 * E.out3(u)); ctx.save(); ctx.globalAlpha *= (1 - u) * .8; ctx.strokeStyle = '#e6ecff'; ctx.lineWidth = 3.2 * (1 - u) + .6; ctx.beginPath(); ctx.ellipse(q[0], q[1], R, R * .3, 0, 0, 7); ctx.stroke(); ctx.restore(); }
}
// ---- the sky behind sections and streets (2D, under the render)
const STARS = (() => { const r = rnd(5), a = []; for (let i = 0; i < 190; i++) a.push([r(), r(), r(), r() * 7]); return a; })();
export function sky(ctx, t, o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, 1080), hz = o.hz ?? .82; g.addColorStop(0, o.top || '#0a1034'); g.addColorStop(hz * .6, o.mid || '#18225e'); g.addColorStop(hz, o.low || '#3c4794'); g.addColorStop(1, o.low || '#3c4794'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080); const a = o.stars ?? 1;
  if (a > 0) for (const [x, y, m, p] of STARS) { const q = a * (.18 + .62 * m * m) * (.7 + .3 * Math.sin(t * (.7 + m) + p)) * clamp(1 - y / (hz * 1.02)); if (q <= .02) continue; ctx.fillStyle = rgba('#e6ecff', q); ctx.beginPath(); ctx.arc(x * 1960 - 20 + (o.dx ?? 0) * (.3 + m * .5), y * 1000 * hz + (o.dy ?? 0) * (.3 + m * .5), m > .93 ? 2.6 : .9 + m * .9, 0, 7); ctx.fill(); }
}
const X2 = K.PITCH, BELL = [230, 96];                         // where the round window becomes the bell button (px from the middle)
const zx = (a, b, u) => a * (b / a) ** u;                         // distances grow by ratio, so a pull-back feels even
// H.01 + H.02: one take. In the bathroom until 4.55, then the camera backs out through the open side of the house into the row.
function takeA(T) {
  const W1 = { rob: T.w('H.02', 'robots'), cln: T.w('H.02', 'cleaning'), hom: T.w('H.02', "people's"), end: T.row('H.03').s, froze: T.w('H.01', 'froze') };
  return (ctx, t, h) => {
    const u = E.io2(clamp(t / 5.4)), out = seg(t, 4.36, 6.42, E.io3), inn = seg(t, 7.24, W1.end + .02, E.io3), zP = lerp(2.06, 1.60, u);
    const win = [X2, K.ATTIC - .10, -3.25], dk = E.io2(clamp((inn - .45) / .5)), pos = [lerp(lerp(.10, -.06, u), 1.45, out), lerp(lerp(1.13, 1.17, u), .95, out), zx(zP, 20.5, out)], look = [lerp(lerp(-.50, -.62, u), 1.45, out), lerp(lerp(1.13, 1.17, u), .42, out), -1.5 * (1 - out)]; let fov = lerp(33, 25.5, out);
    let cam = { pos: [pos[0] + drift(t, .008 + .05 * out), pos[1] + drift(t, .006 + .04 * out, 2), pos[2]], look: [look[0] + drift(t, .003, 7), look[1] + drift(t, .006, 4), look[2]], fov };
    if (inn > 0) { // into the round attic window of the next house; it becomes the bell button
      const e = inn, f = E.io2(clamp(e * 1.25)); cam = { pos: [lerp(cam.pos[0], win[0], f), lerp(cam.pos[1], win[1], f), win[2] + zx(cam.pos[2] - win[2], 4.17 - .5 * (t - W1.end), e)], look: [lerp(cam.look[0], win[0], f), lerp(cam.look[1], win[1], f), lerp(cam.look[2], win[2], e)], fov: lerp(cam.fov, 30, e), shift: [BELL[0] * E.io2(e), BELL[1] * E.io2(e)] }; }
    if (out > 0) sky(ctx, t, { stars: out, dy: 60 * (1 - out) });
    S.begin(cam, { t, ambTop: '#4c5a9e', ambBot: '#1c2354', ambI: lerp(.95, .62, out) * (1 - .94 * dk), aoR: .4 });
    const fl = t < FREEZE ? 1 : 1 - .75 * Math.exp(-(((t - FREEZE - .07) / .05) ** 2)) - .45 * Math.exp(-(((t - FREEZE - .24) / .06) ** 2)), day = lerp(1, .75, out); let b, r;
    const bathM = (S, m) => { b = K.bath(S, m, { sky: lerp(.70, .30, out), pane: .034, foam: true, lite: out > .9 }); r = bathRobot(t, { light: K.breath(t, .2) * fl, pose: { lod: out > .55 ? 0 : 2 } }); };
    if (out <= 0) bathM(S, BATH); else {
      const on = (t0) => (t < t0 ? 0 : clamp(1 - .8 * Math.exp(-(((t - t0 - .11) / .035) ** 2))) * seg(t, t0, t0 + .09, E.lin)), L1 = on(W1.rob - .03), L2 = on(W1.cln - .03), L3 = on(W1.hom - .03);
      const hs = [{ x: -X2, y: .12, lowL: L1, low: (S, m) => { K.living(S, m, { mess: () => 0 }); K.worker(S, t, { x: m.o[0] + .15, y: m.o[1], z: -.95, yaw: 62, tool: 'vac', light: L1 * K.breath(t, .4) }); }, up: (S, m) => K.bedroom(S, m, { mess: () => 0, bed: 0, win: .1, lamp: 0 }) },
        { x: 0, y: 0, up: bathM, low: (S, m) => K.kitchen(S, m, { mess: () => 0 }), upL: .55 * out },
        { x: X2, y: -.10, upL: L2, up: (S, m) => { K.shell(S, m, { wall: K.WALLS.kitchen }); K.windowAt(S, m.t(-.55, 1.5, -3.16), .62, .56, '#c6d4ff', .5); S.rbox(m.t(1.15, .5, -2.75), [.5, .5, .3], .02, { col: '#59659f', stip: .3 }); S.loft(m.t(1.15, 1.0, -2.75), { L: .3, r: [[.07, .07], [.12, .12], [.10, .10], [.05, .05]], round: .01 }, { col: '#8a98e0', stip: .4 }); K.worker(S, t + .7, { x: m.o[0] + .22, y: m.o[1], z: -2.35, yaw: 205, tool: 'wipe', at: [-.55, 1.62, -.55], hz: .8, light: L2 * K.breath(t, .7) }); }, low: (S, m) => K.living(S, m, { mess: () => 0 }), attic: lerp(.42, 1, inn), bars: 1 - E.io2(clamp((inn - .3) / .55)), halo: 1 - .45 * dk },
        { x: 2 * X2, y: .08, lowL: L3, low: (S, m) => { K.kitchen(S, m, { mess: () => 0 }); K.worker(S, t + 1.1, { x: m.o[0] - 1.0, y: m.o[1], z: -.95, yaw: 38, tool: 'mop', hz: .6, light: L3 * K.breath(t, .1) }); }, up: (S, m) => K.bedroom(S, m, { mess: () => 0, bed: 0, win: .1, lamp: 0 }) },
        { x: -2 * X2, y: -.05 }]; K.row(S, hs.filter((q) => Math.abs(q.x - cam.pos[0]) < 3 + (cam.pos[2] + 3.2) * Math.tan(fov * Math.PI / 360) * 1.85)); S.dir({ dir: [.55, .6, .5], col: '#aab8ff', i: .30 * out * (1 - .9 * dk), size: .1, stip: .4, shadow: false });
    }
    if (b) bathLight(b, { day, fill: lerp(1, .8, out) }); S.render(ctx);
    if (out < .5) { K.beam(ctx, S, b.win, K.DAY.dir, { a: .13 * (1 - out * 2) }); K.dust(ctx, S, t, { ...AIR, win: b.win, n: 170, a: .55 * (1 - out * 2), r: .0032 }); }
    if (r) drop(ctx, t, r.brush.drip, FREEZE + .15, W1.froze + .02);
  };
}
// H.03: the bell. Same disc, same place: out of the dark comes a plate, a leaf calendar, a finger.
function bell(T) {
  const w = (x) => T.w('H.03', x), t0 = T.row('H.03').s, sat = w('Saturday'), mor = w('morning'), one = w('one'), rang = w('rang'), db = w('doorbell'), t1 = T.row('H.04').s;
  return (ctx, t, h) => {
    const d = lerp(.402, .545, seg(t, t0 + .05, rang - .15, E.io2)) + .02 * seg(t, rang, t1, E.io2), cam = { pos: [.012 * seg(t, t0, rang) + drift(t, .0012), .006 * seg(t, t0, rang) + drift(t, .001, 3), d], look: [.012 * seg(t, t0, rang), .006 * seg(t, t0, rang), 0], fov: 30, shift: BELL };
    const day = seg(t, t0 + .02, mor + .35, E.io2), flip = seg(t, sat - .10, sat + .22, E.io2), hit = seg(t, rang - .045, rang + .03, E.in3), rel = seg(t, rang + .34, rang + .62, E.io2), press = hit * (1 - .85 * rel);
    S.begin(cam, { t, ambTop: '#3f4d96', ambBot: '#171e50', ambI: lerp(.035, .85, day), aoR: .03 });
    S.box(M.at(0, 0, -.02), [.6, .4, .02], { col: '#5866a6', stip: .3, pat: { k: 'planks', su: 40, sv: .075, g: .0022, tone: .03, col: '#27336f' } });
    K.doorbell(S, M.at(0, 0, 0), { press, glow: 1 + .5 * press, leaf: K.leafTex(S, 'FRIDAY'), under: K.leafTex(S, 'SATURDAY'), flip });
    // the finger: robot hand from the left, thumb up, the index does the work
    const arr = seg(t, one - .12, rang - .05, E.out3), y = V.norm([.80, .20, -.56]), x = V.norm(V.sub([0, 1, 0], V.mul(y, y[1]))), z = V.cross(x, y), tip = [lerp(-.30, -.004, arr) + drift(t, .0012, 5), lerp(-.055, -.001, arr) + drift(t, .001, 1) * (1 - hit), lerp(.10, .034, arr) - .0075 * press + .012 * rel], k = 1;
    const o = V.sub(V.sub(tip, V.mul(y, .183 * k)), V.mul(x, .0305 * k)), H = new M(x, y, z, o, false), LOWC = [.9, .03, .94, .97, .99]; if (arr > 0) { K.hand(S, H, { side: 1, curl: LOWC, spread: 0, k }); const wr = H.p([0, -.012, 0]), el = V.add(wr, V.mul(V.norm([-.93, -.26, .22]), .26)); S.cap(wr, V.mix(wr, el, .2), .030, .031, K.JOINT); S.loft(M.along(V.mix(wr, el, .16), V.sub(el, wr), [0, 0, 1]), { L: .24, r: [[.040, .041], [.052, .054], [.060, .062], [.061, .063]], round: .013 }, K.SHELL); }
    S.dir({ dir: [.62, .42, .66], col: '#ffe2b0', i: 1.7 * day, size: .05, stip: .7, gobo: { c: V.add([lerp(.42, .02, day), .02, .0], V.mul(V.norm([.62, .42, .66]), .8)), u: V.norm([.66, 0, -.62]), v: [0, 1, 0], w: .235, h: .30, nx: 1, ny: 1 } }); S.point({ pos: [0, 0, .07], col: '#ffe2b0', i: .42 + .8 * press, range: .42, pw: 3, size: .3, stip: .6, shadow: false });
    S.render(ctx); const c = S.project([0, 0, .016]), R = .034 * c[2];
    K.rings(ctx, c[0], c[1], t, [rang + .02, db - .02, db + .22, db + .46], { r0: R * 1.1, r1: 1500, dur: 1.5, w: 26 });
  };
}
// ---- H.04–H.07: one glide through your home in section. Everything hops into place for a human, slides back for a robot.
export const HOME = { wide: { pos: [-3.86, -.02, 15.5], look: [-3.86, -.06, 0], fov: 28.5 }, bed: { pos: [-7.40, 1.34, 3.35], look: [-7.62, .74, -1.6], fov: 32 }, pills: { pos: [-3.80, -1.50, .02], look: [-3.50, -1.765, -1.05], fov: 30 }, hall: { pos: [-3.98, 1.18, -2.35], look: [-3.80, 1.02, -7.9], fov: 26 } };
const camMix = (a, b, u) => ({ pos: v3(a.pos, b.pos, u), look: v3(a.look, b.look, u), fov: lerp(a.fov, b.fov, u) });
const ORDER = [.86, .80, .90, .34, .37, .40, .43, .30, .46, .26, .62, .54, .70, .58, .66, .74, .02, .10, .16, .06];   // how far each thing is from the front door
const FORSIGN = { x: -9.62, y: 2.80 };
function sign(ctx, S, t, t0, tf, a = 1) { // letters standing on the roof: FOR A HUMAN -> FOR A ROBOT
  const q = S.project([FORSIGN.x, FORSIGN.y, 0]); if (!q || a <= 0) return; const size = .60 * q[2], tr = .10, o = { size, w: 600, track: 0, col: C.cream, align: 'center' }; let x = q[0]; ctx.save(); ctx.beginPath(); ctx.rect(-500, q[1] - size * .86, 4000, size * .88); ctx.clip();
  const put = (ch, i, yo) => type(ctx, ch, x + adv(ch) / 2, q[1] - size * .06 + yo, { ...o, a }), adv = (ch) => (ch === ' ' ? .32 : { F: .60, O: .78, R: .65, A: .71, H: .75, U: .73, M: .90, N: .75, B: .66, T: .63 }[ch] ?? .7) * size + tr * size, W1 = 'HUMAN', W2 = 'ROBOT';
  [...'FOR A '].forEach((ch, i) => { put(ch, i, size * 1.1 * (1 - E.out5(clamp((t - t0 - i * .028) / .5)))); x += adv(ch); }); const x0 = x; [...W1].forEach((ch, i) => { const inn = E.out5(clamp((t - t0 - (6 + i) * .028) / .5)), out = E.io2(clamp((t - tf + .10 - i * .035) / .26)); if (out < 1) put(ch, i, size * 1.1 * (1 - inn) - size * 1.15 * out); x += adv(ch); }); x = x0; [...W2].forEach((ch, i) => { const inn = E.out5(clamp((t - tf + .02 - i * .035) / .42)); if (inn > 0) put(ch, i, size * 1.15 * (1 - inn)); x += adv(ch); }); ctx.restore();
}
function tour(T) {
  const w = (r, x, k) => T.w(r, x, k), hum = w('H.04', 'human'), tid = w('H.04', 'tidied'), rob = w('H.05', 'robot'), mk = w('H.05', 'make'), bd = w('H.05', 'bed'), pil = w('H.06', 'pills'), dau = w('H.06', 'daughter'), hal = w('H.06', 'hall'), nob = w('H.07', 'Nobody'), s7 = T.row('H.07').s, see = w('H.07', 'see'), any = w('H.07', 'any'), it = w('H.07', 'it'), e7 = T.row('H.08').s, W8 = w('H.08', 'machine'), cam0z = (t) => 15.3 - .25 * (t - 20);
  const eyes = [{ p: 'door', t: nob }, { p: 'bed', t: w('H.07', 'going') - .06 }, { p: 'pills', t: see }, { p: 'bath', t: any + .06 }];
  return (ctx, t, h) => {
    // camera
    const slow = lerp(1.0, .955, seg(t, 11, 14.2, E.lin)), wide = { ...HOME.wide, pos: [HOME.wide.pos[0], HOME.wide.pos[1], HOME.wide.pos[2] * slow] }, bedC = { ...HOME.bed, pos: v3(HOME.bed.pos, [-7.52, 1.22, 2.95], seg(t, 14.6, 16.2, E.lin)) }, pilC = { ...HOME.pills, pos: v3(HOME.pills.pos, [-3.72, -1.55, -.10], seg(t, 16.2, 17.9, E.lin)) }, halC = { ...HOME.hall, pos: v3(HOME.hall.pos, [-3.95, 1.15, -3.0], seg(t, 18.2, 19.8, E.lin)) }, wide2 = { ...HOME.wide, pos: [-3.86, -.02, 15.3 - .25 * (t - 20)] };
    let cam; if (t < 15.5) cam = camMix(wide, bedC, seg(t, rob + .38, bd + .08, E.io3)); else if (t < 17.2) cam = arc(bedC, pilC, seg(t, bd + .24, pil + .19, E.io3), 1.1); else if (t < 19.2) cam = arc(pilC, halC, seg(t, w('H.06', 'and') - .30, w('H.06', 'down') + .12, E.io3), 3.4); else { const u = seg(t, T.e('H.06', 'hall') - .12, s7 + .66, E.io3); cam = camMix(halC, wide2, u); cam.pos[2] = halC.pos[2] + zx(1, 1 + wide2.pos[2] - halC.pos[2], u) - 1; cam.fov = lerp(26, 28.5, u); }
    const into = seg(t, it - .02, W8 + .04, E.io3); if (into > 0) { const c = C08(t); cam = { pos: v3(cam.pos, c.pos, into), look: v3(cam.look, c.look, into), fov: lerp(cam.fov, c.fov, into) }; cam.pos[2] = -1.5 + zx(cam0z(t) + 1.5, c.pos[2] + 1.5, into); }
    cam.pos = [cam.pos[0] + drift(t, .006 + .002 * Math.abs(cam.pos[2])), cam.pos[1] + drift(t, .005 + .0018 * Math.abs(cam.pos[2]), 2), cam.pos[2]];
    // what lies about
    const mess = (i) => { const d = ORDER[i], a = seg(t, hum + .12 + d * .98, hum + .54 + d * .98, E.io2), b = seg(t, rob + .05 + d * .62, rob + .50 + d * .62, E.io2); return clamp(1 - a + b); }, bedU = 1 - seg(t, tid + .02, tid + .46, E.io2) + seg(t, mk - .02, bd + .22, E.out3);
    const inHall = seg(t, w('H.06', 'and') + .15, w('H.06', 'asleep'), E.io2) * (1 - seg(t, s7 - .35, s7 + .1, E.io2)), off = {}; for (const e of eyes) off[e.p] = seg(t, e.t + .10, e.t + .42, E.io2); const night = seg(t, s7 - .3, s7 + .25, E.io2) * .35;
    const warm = seg(t, hum - .22, hum + .40, E.io2) * (1 - seg(t, rob - .06, rob + .50, E.io2));   // morning sun while it is about a human; cool light for the robot
    sky(ctx, t, { stars: .8 * (1 - .8 * warm), low: mixHex('#2c3780', '#a07aa6', warm), mid: mixHex('#141d54', '#45438f', warm), top: mixHex('#0a1034', '#1a2160', warm), dx: (cam.pos[0] + 3.86) * -8 }); S.begin(cam, { t, ambTop: '#4c5a9e', ambBot: '#1c2354', ambI: .62 * (1 - .45 * inHall) * (1 - night) * (1 - .55 * off.bath), aoR: .4 }); const parts = K.seenRooms(S), base = (1 - .25 * night) * (1 - .45 * warm);
    const gap = .5, child = lerp(1, 1.0, 0) * (1 - off.door), L = { bed: base * (1 - .96 * off.bed), hall: lerp(1, .22, inHall) * base * (1 - .97 * off.door), bath: base * (1 - .97 * off.bath), living: base * (1 - .97 * off.pills), kitchen: base * (1 - .97 * off.pills), entry: base * (1 - .97 * off.bath) };
    K.home(S, { mess, bed: bedU, gap, child, light: L, parts, bathO: { lite: false } }); S.dir({ dir: v3([-.42, .5, .76], [-.34, .27, .90], warm), col: mixHex('#ffe9c8', '#ffbe78', warm), i: lerp(.42, 1.9, warm) * (1 - inHall) * (1 - night * 1.2) * (1 - off.bath) * (1 - .6 * off.pills), size: .04, stip: .6 }); S.render(ctx);
    const hm = M.at(K.COLX[1], 0, 0); if (parts.includes('hall')) K.gapWedge(ctx, S, hm, -K.HALLD + .02, .20, .40, .85 * clamp((1.5 - Math.abs(cam.pos[0] - K.COLX[1])) / .5) * clamp((cam.pos[1] - .25) / .5 + clamp(cam.pos[2] - 6)) * child * (.93 + .07 * K.breath(t)), { len: 3.4, spread: .34 });
    if (t < 15.3) h.over((c) => { S.begin(cam, { t }); sign(c, S, t, hum - .20, rob, 1); });
    if (t > s7 - .5) eyesOver(ctx, t, S, eyes, s7, hm, into);
  };
}
function arc(a, b, u, back) { const c = camMix(a, b, u), k = Math.sin(Math.PI * u); c.pos[2] += back * k; c.look[2] += back * .6 * k; return c; }
function eyesOver(ctx, t, S, eyes, s7, hm, into = 0) {
  const P = { bed: [-7.55, 1.62, -.4], pills: [-3.62, -2.72 + 1.62, -.4], bath: [.05, 1.62, -.4], door: [-3.86, 1.45, -1.2] };
  eyes.forEach((e, i) => { const q = S.project(P[e.p]); if (!q) return; const w = 1.18 * q[2], cl = E.io2(clamp((t - e.t + .05) / .20)), op = e.p === 'door' ? 0 : E.out3(clamp((t - s7 + .10 - i * .05) / .30)); let k = op * (1 - cl), a = clamp((t - s7 + .12 - i * .05) / .08), x = q[0], y = q[1], rot = 0, W = Math.min(w, 190), look = Math.sin(t * 1.3 + i) * .3;
    if (e.p === 'door') { // the strip of light in the door turns into the first closed lid
      const u = E.io(clamp((t - s7 + .42) / .62)), g0 = S.project(hm.p([.33, 1.0, -K.HALLD])); if (!g0) return; const len = lerp(2.0 * g0[2], W, u), cx = lerp(g0[0], x, u), cy = lerp(g0[1], y, u); rot = -Math.PI / 2 * (1 - u); if (u <= 0) return; if (u < 1) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.strokeStyle = K.hexA('#ffcf8c', 1); ctx.lineCap = 'round'; ctx.lineWidth = lerp(.10 * g0[2], W * .042, u); const b = .20 * W * E.io2(clamp((u - .5) * 2)); ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.quadraticCurveTo(0, b, len / 2, 0); ctx.stroke(); ctx.restore(); return; } k = 0; a = 1; }
    if (into > 0) { if (e.p !== 'bath') a *= 1 - clamp(into * 3); else { const v = S.project(v3(P.bath, VISOR, E.io2(clamp(into * 1.4)))); x = v[0]; y = v[1]; W = lerp(W, .15 * v[2], E.io2(clamp(into * 1.4))); a *= 1 - clamp((into - .90) / .1); } }
    K.eye(ctx, x, y + Math.sin(t * 1.1 + i * 2) * 2.5 * (1 - into), W, k, { a, lookX: look, lookY: .2 }); });
}
// the ring of the bell runs outwards; inside it lies your home
function bellHome(T, A, B, H4) { const t0 = T.row('H.03').s, t1 = T.row('H.04').s; return (ctx, t, h) => { const u = E.io3(clamp((t - t1 + .50) / .86)), R = 1950 * u; if (t < t0 + .40) { const f = E.io2(clamp((t - t0) / .40)), x = 960 + BELL[0], y = 540 + BELL[1]; A(ctx, t, h); const d = K.layer(ctx); B(d, t, h); K.unlayer(ctx, d, 1, { x, y, r: 196 + 1500 * f, s: 14 + 330 * f }); return; } if (u <= 0) return B(ctx, t, h); if (u >= 1) return H4(ctx, t, h); B(ctx, t, h); const x = 960 + BELL[0], y = 540 + BELL[1]; ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.clip(); H4(ctx, t, h); ctx.restore(); ctx.save(); ctx.strokeStyle = '#ffedc8'; ctx.lineWidth = 26 - 12 * u; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.stroke(); ctx.globalAlpha = .22; ctx.lineWidth *= 3.2; ctx.stroke(); ctx.restore(); }; }
export default (T) => {
  const A = takeA(T), B = bell(T), H4 = tour(T), BH = bellHome(T, A, B, H4), KIT = { bathRobot, bathLight, sky, AIR, H4, HOME }, TB = takeB(T, KIT), HD = hands(T, KIT), GL = glass(T, KIT, HD), RP = report(T, KIT, GL), DR = door(T, KIT, RP), R14 = (c, t, h) => (t < GL.T0 ? TB : GL)(c, t, h), R19 = (c, t, h) => (t < RP.tPre ? RP.pre : t < DR.t0 ? RP.draw : DR.from)(c, t, h), r = (id) => T.row(id), sh = (id, next, draw, out) => ({ id, a: id === 'H.01' ? 0 : r(id).s, b: r(next).s, draw, out: out || { k: 'fn', lead: .4, dur: .7 } });
  return [sh('H.01', 'H.02', A, { k: 'fn', lead: .6, dur: 1.4 }), sh('H.02', 'H.03', A), sh('H.03', 'H.04', BH), sh('H.04', 'H.05', BH), sh('H.05', 'H.06', H4), sh('H.06', 'H.07', H4), sh('H.07', 'H.08', H4), sh('H.08', 'H.09', TB), sh('H.09', 'H.10', TB), sh('H.10', 'H.11', TB), sh('H.11', 'H.12', TB), sh('H.12', 'H.13', TB), sh('H.13', 'H.14', TB), sh('H.14', 'H.15', R14), sh('H.15', 'H.16', GL), sh('H.16', 'H.17', GL), sh('H.17', 'H.18', GL), sh('H.18', 'H.19', RP.pre), sh('H.19', 'H.20', R19), sh('H.20', 'H.21', DR.draw), sh('H.21', 'H.22', DR.draw), sh('H.22', 'H.23', DR.draw)];
};
