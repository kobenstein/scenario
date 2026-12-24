// scenes/h.mjs · hook of film 126 (H.01–H.22)
import { S, M, V } from '../lib/solid.mjs';
import * as K from '../lib/f126_kit.mjs';
import { C, E, seg, kf, clamp, lerp, v3, drift, type, rgba, mixHex, spring, rnd, pulse, path3 } from '../engine.mjs';
import { takeB, C08, VISOR } from './h2.mjs';
import { hands, glass } from './h3.mjs';
import { report } from './h4.mjs';
import { door } from './h5.mjs';

const BATH = M.at(0, 0, 0), OUTLET = [-.565, .22, -3.2];                // the empty outlet on the back wall, behind the heel of the robot
// ---- the robot at the wall: everything that repeats between H.01 and H.13 lives here
export const FREEZE = 3.66, STROKE = .13, HZ = 1.55;                // the arm stops dead on "froze" (3.64). Until then long strokes on the wall
const LIFT = FREEZE - .34, PH = (t) => (Math.min(t, FREEZE) - LIFT) * 2 * Math.PI * HZ - Math.PI / 2, WAVE = (p) => Math.sin(p + .22 * Math.cos(p));   // LIFT: the last upstroke leaves the wall
// the low sun of the first minutes of the day: its window lies on the wall right behind brush and foam, from the first frame to the light that goes out
export const LOWSUN = V.norm([.92, .024, .165]);
export function bathRobot(t, o = {}) {
  // the whole body scrubs up to FREEZE, then nothing at all moves in it. The last stroke ends in the air, a hand's width off the wall.
  const ph = PH(t), end = seg(t, LIFT, FREEZE, E.in3), e = 1 - end, w = WAVE(ph), sw = w * e, hx = lerp(-1.690, -1.49, end), hy = lerp(1.485 + STROKE * w, 1.63, end), hz = -1.44 + .028 * Math.cos(ph) * e;
  const x = -.90, z = -1.5, tw = t - FREEZE, dmp = tw > 0 ? Math.exp(-tw * .85) : 1, bz = tw > 0 ? 11 * dmp * Math.sin(tw * 5.6) : sw * 1.6, bx = tw > 0 ? 5 * dmp * Math.sin(tw * 5.2) : 0;
  const r = K.robot(S, { x, z, yaw: -24, sway: -.088 * e, crouch: (.022 - .016 * w) * e, lean: 4 + sw * .8, twist: -5 + (7 + 2.4 * w) * e, side: 1.5 + (7.5 - 2.2 * w) * e, head: [-15 - 5 * e, -13 + sw * 2.2, 0], armR: { to: [hx, hy, hz], pole: [-1.45, .7, -.7], curl: [.78, .9, .93, .95, .97], spread: 0, hand: { y: [-.97, .12, -.12], z: [-.10, .05, 1] } }, armL: { f: 9, s: 13 + 3 * e, bend: 16, curl: [.8, .92, .94, .96, .98], spread: 0 }, legL: { x: .125, z: .06 }, legR: { x: .11, z: -.05 }, light: o.light ?? 1, spill: o.spill ?? .55, ...(o.pose || {}) });
  const br = o.brush === false ? {} : K.brush(S, r.handR.t(0, .012, 0)); if (o.bucket !== false) K.bucket(S, r.handL.p([0, .098, .034]), { sz: bz, sx: bx, yaw: -24 }); return { ...r, brush: br };
}
// what the brush does to the foam: where it is, how fast it goes, how much has been worked up; after the freeze the foam only creeps and runs (t = 99: as it stands later)
export const foamAt = (t) => ({ g: seg(t, -2.2, FREEZE - .3, E.out3), y: 1.485 + STROKE * WAVE(PH(t)) + .350, v: Math.cos(PH(t)) * (1 - seg(t, LIFT, LIFT + .12)), on: 1 - seg(t, LIFT + .02, LIFT + .16), run: seg(t, -1.5, 22, E.out3) });
// flecks of foam that fly off where a stroke turns. They fall on after the freeze, then nothing does
function flecks(t) {
  for (let k = 0; k < 14; k++) { const t0 = LIFT - (k * .5) / HZ, top = k % 2 === 1; for (let i = 0; i < 3; i++) { const a = t - t0 - .02 * i, r = (c) => K.hsh(k * 3 + i, c); if (a <= 0 || a > .9) continue; const y = 1.485 + .35 + (top ? 1 : -1) * (STROKE + .05), p = [-1.80 + (.25 + .55 * r(1)) * a, y + ((top ? .9 : .1) + .5 * r(2)) * a - 4.9 * a * a, -1.44 + (r(3) - .4) * .5 * a]; if (p[1] > .01) S.noShadow(() => S.ell(M.at(...p), [.008 + .007 * r(4), .010 + .008 * r(5), .008], { col: '#eef2fc', stip: .2 })); } }
}
// somebody is there, but the line is bad: from the freeze on the light in the chest falters now and then, weak and never in time with anything (until "lost", see life() in h2.mjs)
const DIPS = [[3.73, .05, .72], [3.90, .06, .44], [4.47, .06, .50], [4.63, .05, .34], [5.38, .08, .46], [5.98, .06, .50], [6.12, .05, .30], [24.12, .06, .50], [24.28, .05, .32], [24.93, .08, .44], [25.63, .07, .50], [25.79, .05, .30], [28.18, .07, .52], [28.33, .05, .34], [28.97, .08, .50]];   // [s, half width s, depth]
export const faint = (t) => { const v = K.breath(t, .2), on = seg(t, FREEZE, FREEZE + .3); let k = 1; if (on > 0) for (const [c, w, d] of DIPS) k *= 1 - d * Math.exp(-(((t - c) / w) ** 2)); return v * k * (1 - on * (.09 + .05 * Math.sin(t * 11.3) * Math.sin(t * 4.7 + 1))); };
function bathLight(b, o = {}) {
  S.dir({ dir: o.dir || LOWSUN, col: K.DAY.col, i: 1.8 * (o.day ?? 1), size: .035, stip: .7, gobo: { c: b.win.c, u: [0, 0, 1], v: [0, 1, 0], w: b.win.w, h: b.win.h, nx: 2, ny: 2, bar: .022 } });
  S.point({ pos: [1.1, 1.9, -.6], col: '#c9d2ff', i: .62 * (o.fill ?? 1), range: 5.5, pw: 1.5, stip: .3, shadow: false });
}
const AIR = { box: [[-1.8, .1, -2.6], [1.6, 2.4, -.3]], dir: LOWSUN };
// a drop that hangs, trembles and falls: p = where it hangs (world), born, t0 = lets go, R = radius (m). It really falls: 9.81 m/s2
const GRAV = 9.81; export const fallTime = (y) => Math.sqrt(2 * y / GRAV);
function drop(ctx, t, p, born, t0, R = .025, floor = 0) {
  if (t < born) return; const g = clamp((t - born) / (t0 - born)), fall = Math.max(0, t - t0), y = p[1] - .5 * GRAV * fall * fall, yy = Math.max(floor, y), q = S.project([p[0], yy, p[2]]); if (!q) return; const s = q[2] * R * (.12 + .88 * E.io2(g)), tr = fall ? 0 : Math.sin(t * 31) * .05 + Math.sin(t * 19) * .05, st = fall ? 1.35 - .35 * clamp(fall * 9) + Math.min(.55, fall * 1.1) : 1 + .35 * g + tr * g;
  if (y > floor) { ctx.save(); ctx.translate(q[0], q[1] + (fall ? 0 : s * .9)); ctx.scale(1 - tr * .4 * g, st); const gr = ctx.createLinearGradient(0, -s, 0, s); gr.addColorStop(0, 'rgba(190,212,255,.80)'); gr.addColorStop(1, '#ffffff'); ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(0, -s * 1.7); ctx.bezierCurveTo(s * .3, -s * .8, s, -s * .4, s, s * .15); ctx.arc(0, s * .15, s, 0, Math.PI); ctx.bezierCurveTo(-s, -s * .4, -s * .3, -s * .8, 0, -s * 1.7); ctx.fill(); ctx.fillStyle = 'rgba(80,104,184,.45)'; ctx.beginPath(); ctx.arc(-s * .28, s * .22, s * .30, 0, 7); ctx.fill(); ctx.restore(); }
  const d = t - t0 - fallTime(p[1] - floor); if (d > 0 && d < 1.7) { for (let i = 0; i < 3; i++) { const u = clamp((d - i * .13) / 1.2); if (u <= 0 || u >= 1) continue; const r = q[2] * (.03 + .34 * E.out3(u)); ctx.save(); ctx.globalAlpha *= (1 - u) * .85; ctx.strokeStyle = '#e6ecff'; ctx.lineWidth = Math.max(1.2, q[2] * .0085 * (1 - u)) + .6; ctx.beginPath(); ctx.ellipse(q[0], q[1], r, r * .26, 0, 0, 7); ctx.stroke(); ctx.restore(); }
    for (let i = 0; i < 5; i++) { const vx = (i - 2) * .32 + .08, vy = 1.15 - .16 * Math.abs(i - 2) + .1 * (i % 2), yb = vy * d - .5 * GRAV * d * d; if (yb <= 0 || d > .4) continue; ctx.save(); ctx.globalAlpha *= .9; ctx.fillStyle = '#eef2ff'; ctx.beginPath(); ctx.arc(q[0] + vx * d * q[2], q[1] - yb * q[2], Math.max(1.6, s * .22), 0, 7); ctx.fill(); ctx.restore(); } }
}
// ---- the sky behind sections and streets (2D, under the render)
const STARS = (() => { const r = rnd(5), a = []; for (let i = 0; i < 190; i++) a.push([r(), r(), r(), r() * 7]); return a; })();
export function sky(ctx, t, o = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, 1080), hz = o.hz ?? .82; g.addColorStop(0, o.top || '#0a1034'); g.addColorStop(hz * .6, o.mid || '#18225e'); g.addColorStop(hz, o.low || '#3c4794'); g.addColorStop(1, o.low || '#3c4794'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080); const a = o.stars ?? 1;
  if (a > 0) for (const [x, y, m, p] of STARS) { const q = a * (.18 + .62 * m * m) * (.7 + .3 * Math.sin(t * (.7 + m) + p)) * clamp(1 - y / (hz * 1.02)); if (q <= .02) continue; ctx.fillStyle = rgba('#e6ecff', q); ctx.beginPath(); ctx.arc(x * 1960 - 20 + (o.dx ?? 0) * (.3 + m * .5), y * 1000 * hz + (o.dy ?? 0) * (.3 + m * .5), m > .93 ? 2.6 : .9 + m * .9, 0, 7); ctx.fill(); }
}
// a Saturday at sunrise: cold and clear, no stars any more
export const DAWN = { stars: 0, top: '#4b63ad', mid: '#93aadc', low: '#dbe5f6', hz: .66 }; const DROP = 4.33;                                    // DROP: the drop lets go when the voice stops (4.29), it lands before 5.0
const X2 = K.PITCH, BELL = [230, 96], WR = 146, ZIN = [6.95, 8.34];     // where the round window becomes the bell button (px from the middle), how big it is then (radius px), and when the camera goes there
const zx = (a, b, u) => a * (b / a) ** u;                         // distances grow by ratio, so a pull-back feels even
// H.01 + H.02: one take. Low in the bathroom until 4.70, then the camera backs out through the open side of the house until four houses fit; then into the attic window of the next one.
const dirOf = (yaw, pitch) => { const a = yaw * Math.PI / 180, b = pitch * Math.PI / 180; return [-Math.sin(a) * Math.cos(b), Math.sin(b), -Math.cos(a) * Math.cos(b)]; };   // yaw > 0 looks to the left
const A0 = { pos: [.75, .34, .68], yaw: 22.2, pitch: 0, fov: 53.6, shift: [0, 350] }, A1 = { pos: [2.36, .95, 24.0], yaw: 0, pitch: -1.35, fov: 25.5, shift: [0, 0] }, OUT = [4.70, 6.72];
export function camA(t) {
  const u = E.io2(clamp(t / 5.6)), o = seg(t, ...OUT, E.io3), z0 = A0.pos[2] - .12 * u + 1.5, f = (v) => 540 / Math.tan(v * Math.PI / 360), fov = lerp(A0.fov, A1.fov, o), s0 = f(A0.fov) / z0, s1 = f(A1.fov) / (A1.pos[2] + 1.5), r = s1 / s0, D = f(fov) / (s0 * r ** o), k = (r ** -o - 1) / (1 / r - 1), n = 1 - (1 - o) ** 1.6;   // the picture shrinks at an even rate; sideways the camera travels as the picture allows it
  const pos = [lerp(A0.pos[0] - .05 * u, A1.pos[0], k) + drift(t, .008 + .05 * o), lerp(A0.pos[1] + .02 * u, A1.pos[1], k) + drift(t, .006 + .04 * o, 2), D - 1.5], d = dirOf(lerp(A0.yaw + 1.2 * u, A1.yaw, n) + drift(t, .06, 7), lerp(A0.pitch, A1.pitch, n) + drift(t, .06, 4)), L = 12 + D;
  return { pos, look: V.add(pos, V.mul(d, L)), fov, shift: [lerp(A0.shift[0], A1.shift[0], n), lerp(A0.shift[1] + 16 * u, A1.shift[1], n)], o };
}
// the thesis as type in the dark upper half of the room: a point in space carries it, so push and pull-back move it like a thing that hangs there. Line 3 lands with the arm and stops as dead as the arm
const TX = { x: 806, y: 130, z: 3.7, size: 122, pitch: 107, L: ['A ROBOT IN', 'YOUR BATHROOM', 'IT JUST FROZE'] }; let TP;
function thesis(c, t, cam) {
  if (t > OUT[0] + .62) return; if (!TP) { S.begin(camA(0), {}); const q = S.cam, d = TX.z; TP = { p: V.add(q.pos, V.mul(V.add(q.F, V.add(V.mul(q.R, (TX.x - 960 - q.sx) / q.f), V.mul(q.U, -(TX.y - 540 - q.sy) / q.f))), d)), k: q.f / d }; }
  S.begin(cam, {}); const q = S.project(TP.p); if (!q) return; const k = q[2] / TP.k; c.save(); c.translate(q[0], q[1]); c.scale(k, k);
  TX.L.forEach((l, i) => { const inn = i < 2 ? 1 : seg(t, FREEZE - .14, FREEZE, E.lin), go = seg(t, OUT[0] + .02 + (2 - i) * .07, OUT[0] + .34 + (2 - i) * .07, E.io2); K.glideType(c, l, 0, i * TX.pitch, { size: TX.size, font: 'serif', track: .004, col: '#f8f3e8', p: inn * (1 - go), a: i < 2 ? lerp(1, .62, seg(t, FREEZE - .10, FREEZE + .10)) : 1 }); });
  c.restore();
}
// into the round attic window of the next house; it becomes the bell button. winAt(t) = where that window is on screen: [x, y, radius px]
const WIN = [X2, K.ATTIC - .10, -3.25], F30 = 540 / Math.tan(15 * Math.PI / 180);
function camB(t) {
  const cam = camA(t), e = seg(t, ...ZIN, E.io2); if (e <= 0) return { cam, out: cam.o, inn: 0 }; const f = E.io2(clamp(e * 1.15));
  return { out: cam.o, inn: e, cam: { pos: [lerp(cam.pos[0], WIN[0], f), lerp(cam.pos[1], WIN[1], f), WIN[2] + zx(cam.pos[2] - WIN[2], .37 * F30 / WR, e)], look: [lerp(cam.look[0], WIN[0], f), lerp(cam.look[1], WIN[1], f), lerp(cam.look[2], WIN[2], e)], fov: lerp(cam.fov, 30, e), shift: [BELL[0] * E.io2(e), BELL[1] * E.io2(e)] } };
}
const winAt = (t) => { S.begin(camB(t).cam, {}); const q = S.project(WIN); return [q[0], q[1], .37 * q[2]]; };
function takeA(T) {
  const W1 = { rob: T.w('H.02', 'robots'), sta: T.w('H.02', 'started'), cln: T.w('H.02', 'cleaning') };
  return (ctx, t, h) => {
    const { cam, out, inn } = camB(t), dk = E.io2(clamp((inn - .45) / .5));
    if (out > 0) sky(ctx, t, { ...DAWN, dy: 60 * (1 - out) });
    S.begin(cam, { t, ambTop: '#4c5a9e', ambBot: '#1c2354', ambI: lerp(.95, .66, out) * (1 - .50 * dk), aoR: .4 });
    const day = lerp(1, .75, out), FM = foamAt(t); let b, r;
    const bathM = (S, m) => { b = K.bath(S, m, { sky: lerp(.70, .30, out), pane: .034, foam: FM }); K.outlet(S, m.t(...OUTLET), 1.9); r = bathRobot(t, { light: faint(t) * lerp(1, 1.45, out), spill: .55 / lerp(1, 1.45, out), pose: { lightR: lerp(1, 1.45, out) } }); if (t < FREEZE + .9) flecks(t); };
    if (out <= 0) bathM(S, BATH); else {
      const on = (t0) => (t < t0 ? 0 : clamp(1 - .8 * Math.exp(-(((t - t0 - .11) / .035) ** 2))) * seg(t, t0, t0 + .09, E.lin)), L1 = on(W1.rob - .03), L2 = on(W1.sta - .03), L3 = on(W1.cln - .03);
      const hs = [{ x: -X2, y: .12, lowL: L2, low: (S, m) => { K.living(S, m, { mess: () => 0 }); K.worker(S, t, { x: m.o[0] + .15, y: m.o[1], z: -.95, yaw: 62, tool: 'vac', light: L2 * K.breath(t, .4) }); }, up: (S, m) => K.bedroom(S, m, { mess: () => 0, bed: 0, win: .1, lamp: 0 }) },
        { x: 0, y: 0, up: bathM, low: (S, m) => K.kitchen(S, m, { mess: () => 0 }), upL: .55 * out },
        { x: X2, y: -.10, upL: L1, up: (S, m) => { K.shell(S, m, { wall: K.WALLS.kitchen }); K.windowAt(S, m.t(-.55, 1.5, -3.16), .62, .56, '#c6d4ff', .5); S.rbox(m.t(1.15, .5, -2.75), [.5, .5, .3], .02, { col: '#59659f', stip: .3 }); S.loft(m.t(1.15, 1.0, -2.75), { L: .3, r: [[.07, .07], [.12, .12], [.10, .10], [.05, .05]], round: .01 }, { col: '#8a98e0', stip: .4 }); K.worker(S, t + .7, { x: m.o[0] + .22, y: m.o[1], z: -2.35, yaw: 205, tool: 'wipe', at: [-.55, 1.62, -.55], hz: .8, light: L1 * K.breath(t, .7) }); }, low: (S, m) => K.living(S, m, { mess: () => 0 }), attic: lerp(.42, 1, inn), bars: 1 - E.io2(clamp((inn - .3) / .55)), halo: 1 - .45 * dk },
        { x: 2 * X2, y: .08, lowL: L3, low: (S, m) => { K.kitchen(S, m, { mess: () => 0 }); K.worker(S, t + 1.1, { x: m.o[0] - 1.0, y: m.o[1], z: -.95, yaw: 38, tool: 'mop', hz: .6, light: L3 * K.breath(t, .1) }); }, up: (S, m) => K.bedroom(S, m, { mess: () => 0, bed: 0, win: .1, lamp: 0 }) },
        { x: -2 * X2, y: -.05 }, { x: 3 * X2, y: -.04 }]; K.row(S, hs.filter((q) => Math.abs(q.x - cam.pos[0]) < 3 + (cam.pos[2] + 3.2) * Math.tan(cam.fov * Math.PI / 360) * 1.85)); S.dir({ dir: [.55, .6, .5], col: '#aab8ff', i: .30 * out * (1 - .9 * dk), size: .1, stip: .4, shadow: false });
    }
    if (b) bathLight(b, { day, fill: lerp(1, .8, out) }); S.render(ctx);
    if (out < .5) { K.beam(ctx, S, b.win, LOWSUN, { a: .13 * (1 - out * 2) }); K.dust(ctx, S, t, { ...AIR, win: b.win, n: 120, a: .42 * (1 - out * 2), r: .0028 }); }
    if (r) drop(ctx, t, r.brush.drip, FREEZE + .10, DROP);
    if (t < OUT[0] + .62) h.over((c) => thesis(c, t, cam));
  };
}
// H.03: the bell. Same disc, same place: out of the dark comes a plate, a leaf calendar, a finger.
function bell(T) {
  const w = (x) => T.w('H.03', x), t0 = ZIN[1], sat = w('Saturday'), mor = w('morning'), one = w('one'), rang = w('rang'), db = w('doorbell'), t1 = T.row('H.04').s;
  return (ctx, t, h) => {
    const at = winAt(Math.min(t, t0)), o = seg(t, t0, rang - .10, E.io2), al = seg(t, t0, t0 + .8, E.io2), d = .0223 + .034 * F30 / at[2] + .055 * o + .02 * seg(t, rang, t1, E.io2), cam = { pos: [.012 * o + drift(t, .0012) * al, .006 * o + drift(t, .001, 3) * al, d], look: [.012 * o, .006 * o, 0], fov: 30, shift: [at[0] - 960, at[1] - 540] };   // as long as the attic window is there, the button sits exactly on it
    const day = seg(t, t0 - .10, mor + .35, E.io2), flip = seg(t, sat - .05, sat + .25, E.io2), hit = seg(t, rang - .045, rang + .03, E.in3), rel = seg(t, rang + .34, rang + .62, E.io2), press = hit * (1 - .85 * rel);
    S.begin(cam, { t, ambTop: '#3f4d96', ambBot: '#171e50', ambI: lerp(.40, .85, day), aoR: .03 });
    S.box(M.at(0, 0, -.02), [.6, .4, .02], { col: '#5866a6', stip: .3, pat: { k: 'planks', su: 40, sv: .075, g: .0022, tone: .03, col: '#27336f' } });
    K.doorbell(S, M.at(0, 0, 0), { press, glow: 1 + .5 * press, leaf: K.leafTex(S, 'FRIDAY'), under: K.leafTex(S, 'SATURDAY'), flip });
    // the finger: robot hand from the left, thumb up, the index does the work
    const arr = seg(t, one - .12, rang - .05, E.out3), y = V.norm([.80, .20, -.56]), x = V.norm(V.sub([0, 1, 0], V.mul(y, y[1]))), z = V.cross(x, y), tip = [lerp(-.30, -.004, arr) + drift(t, .0012, 5), lerp(-.055, -.001, arr) + drift(t, .001, 1) * (1 - hit), lerp(.10, .034, arr) - .0075 * press + .012 * rel], k = 1;
    const hp = V.sub(V.sub(tip, V.mul(y, .183 * k)), V.mul(x, .0305 * k)), H = new M(x, y, z, hp, false), LOWC = [.9, .03, .94, .97, .99]; if (arr > 0) { K.hand(S, H, { side: 1, curl: LOWC, spread: 0, k }); const wr = H.p([0, -.012, 0]), el = V.add(wr, V.mul(V.norm([-.93, -.26, .22]), .26)); S.cap(wr, V.mix(wr, el, .2), .030, .031, K.JOINT); S.loft(M.along(V.mix(wr, el, .16), V.sub(el, wr), [0, 0, 1]), { L: .24, r: [[.040, .041], [.052, .054], [.060, .062], [.061, .063]], round: .013 }, K.SHELL); }
    S.dir({ dir: [.62, .42, .66], col: '#ffe2b0', i: 1.7 * day, size: .05, stip: .7, gobo: { c: V.add([lerp(.42, .02, day), .02, .0], V.mul(V.norm([.62, .42, .66]), .8)), u: V.norm([.66, 0, -.62]), v: [0, 1, 0], w: .235, h: .30, nx: 1, ny: 1 } }); S.point({ pos: [0, 0, .07], col: '#ffe2b0', i: .42 + .8 * press, range: .42, pw: 3, size: .3, stip: .6, shadow: false });
    S.render(ctx); const c = S.project([0, 0, .016]), R = .034 * c[2];
    K.rings(ctx, c[0], c[1], t, [rang + .02, db - .02, db + .22, db + .46], { r0: R * 1.1, r1: 1500, dur: 1.5, w: 26 });
  };
}
// ---- H.04–H.07: one glide through your home in section. Everything hops into place for a human, slides back for a robot.
export const HOME = { wide: { pos: [-3.86, -.02, 15.5], look: [-3.86, -.06, 0], fov: 28.5 }, up: { pos: [-6.27, 2.00, 9.62], look: [-6.27, 1.15, 0], fov: 28.5 }, bed: { pos: [-7.40, 1.34, 3.35], look: [-7.62, .74, -1.6], fov: 32 }, pills: { pos: [-3.80, -1.50, .02], look: [-3.50, -1.765, -1.05], fov: 30 }, hall: { pos: [-4.17, 1.36, 4.6], look: [-3.80, 1.02, -7.9], fov: 16.6 } };
const camMix = (a, b, u) => ({ pos: v3(a.pos, b.pos, u), look: v3(a.look, b.look, u), fov: lerp(a.fov, b.fov, u) });
const ORDER = [.86, .80, .90, .34, .37, .40, .43, .30, .46, .26, .62, .54, .70, .58, .66, .74, .02, .10, .16, .06, .72, .64, .94, 1.0, .82, .40, .47, .54];   // how far each thing is from the front door; 20 and up: the big ones upstairs (basket, laundry, two cushions, tray, boots, school bag)
const FORSIGN = { x: -9.62, y: 2.80 };
function sign(ctx, S, t, t0, tf, a = 1) { // letters standing on the roof: FOR A HUMAN -> FOR A ROBOT
  const q = S.project([FORSIGN.x, FORSIGN.y, 0]); if (!q || a <= 0) return; const size = .60 * q[2], tr = .10, o = { size, w: 600, track: 0, col: C.cream, align: 'center' }; let x = q[0]; ctx.save(); ctx.beginPath(); ctx.rect(-500, q[1] - size * .86, 4000, size * .88); ctx.clip();
  const put = (ch, i, yo) => ch !== ' ' && K.glideType(ctx, ch, x + adv(ch) / 2, q[1] - size * .06 + yo, { ...o, px: 200, a }), adv = (ch) => (ch === ' ' ? .32 : { F: .60, O: .78, R: .65, A: .71, H: .75, U: .73, M: .90, N: .75, B: .66, T: .63 }[ch] ?? .7) * size + tr * size, W1 = 'HUMAN', W2 = 'ROBOT';
  [...'FOR A '].forEach((ch, i) => { put(ch, i, size * 1.1 * (1 - E.out5(clamp((t - t0 - i * .028) / .5)))); x += adv(ch); }); const x0 = x; [...W1].forEach((ch, i) => { const inn = E.out5(clamp((t - t0 - (6 + i) * .028) / .5)), out = E.io2(clamp((t - tf - i * .018) / .15)); if (out < 1) put(ch, i, size * 1.1 * (1 - inn) - size * 1.15 * out); x += adv(ch); }); x = x0; [...W2].forEach((ch, i) => { const inn = E.out3(clamp((t - tf - .05 - i * .018) / .18)); if (inn > 0) put(ch, i, size * 1.15 * (1 - inn)); x += adv(ch); }); ctx.restore();
}
function tour(T) {
  const w = (r, x, k) => T.w(r, x, k), hum = w('H.04', 'human'), tid = w('H.04', 'tidied'), rob = w('H.05', 'robot'), mk = w('H.05', 'make'), bd = w('H.05', 'bed'), pil = w('H.06', 'pills'), dau = w('H.06', 'daughter'), hal = w('H.06', 'hall'), s7 = T.row('H.07').s, see = w('H.07', 'see'), any = w('H.07', 'any'), it = w('H.07', 'it'), e7 = T.row('H.08').s, W8 = w('H.08', 'machine'), cam0z = (t) => 15.3 - .25 * (t - 20);
  const eyes = [{ p: 'door', t: 20.47 }, { p: 'bed', t: 20.69 }, { p: 'pills', t: 20.91 }, { p: 'bath', t: 21.13 }], MOVE = [[11.50, 12.98], [14.70, 15.43], [15.79, 17.08], [17.32, 18.78], [19.02, 20.12]];   // all four are open from 20.14 to 20.42, then one after the other closes
  return (ctx, t, h) => {
    // camera: five stations; the way between them is measured on the picture, so it never whips. While things hop into place it comes closer, so that the comparison is made of big things
    const w2 = 15.3 - .25 * (t - 20), A = K.station(HOME.wide), U = K.station(HOME.up, { z: 0, wider: lerp(1, .955, clamp((t - 12.4) / 2.6)) }), B = K.station(HOME.bed, { wider: lerp(1.16, 1.12, clamp((t - 15.0) / 1.0)) }), P = K.station(HOME.pills, { wider: lerp(1.52, 1.40, clamp((t - 16.4) / 1.6)) }), H = K.station(HOME.hall, { wider: lerp(1.0, .95, clamp((t - 18.2) / 1.4)) }), A2 = K.station({ ...HOME.wide, pos: [HOME.wide.pos[0], HOME.wide.pos[1], w2] });
    const go = (a, b, i = .2, o = .32) => K.even((t - a) / (b - a), i, o); let cam = t < MOVE[0][1] ? K.glide(A, U, go(...MOVE[0], .30, .46), 1.4) : t < MOVE[1][1] ? K.glide(U, B, go(...MOVE[1], .15, .66), 1.5) : t < MOVE[2][1] ? K.glide(B, P, go(...MOVE[2], .16, .27), 1.75) : t < MOVE[3][1] ? K.glide(P, H, go(...MOVE[3]), 1.8) : K.glide(H, A2, go(...MOVE[4]), 1.5);
    const into = seg(t, it - .02, W8 + .04, E.io3); if (into > 0) { const c = C08(t); cam = { pos: v3(cam.pos, c.pos, into), look: v3(cam.look, c.look, into), fov: lerp(cam.fov, c.fov, into) }; cam.pos[2] = -1.5 + zx(cam0z(t) + 1.5, c.pos[2] + 1.5, into); }
    cam.pos = [cam.pos[0] + drift(t, .006 + .002 * Math.abs(cam.pos[2])), cam.pos[1] + drift(t, .005 + .0018 * Math.abs(cam.pos[2]), 2), cam.pos[2]];
    // what lies about
    // for a human it hops away one after the other, the last cushion lands on "tidied"; for a robot everything drops at once, together with the word on the roof (thrown: even in time, so it falls like a thing with weight)
    const T1 = (i) => hum + .06 + ORDER[i] * .74, T2 = (i) => rob - .10 + .16 * K.hsh(i, 3), D2 = .30, mess = (i) => clamp(1 - seg(t, T1(i), T1(i) + .42, E.io2) + clamp((t - T2(i)) / D2)), jolt = (i) => [T1(i) + .40, T2(i) + D2].reduce((a, t0, k) => (t > t0 ? a + (k ? 1 : .5) * Math.exp(-(t - t0) * 9) * Math.cos((t - t0) * 21) * clamp((t - t0) / .03) : a), 0) * .30, bedU = 1 - seg(t, hum + .62, hum + 1.06, E.io2) + seg(t, mk - .02, bd + .22, E.out3);
    const inHall = seg(t, w('H.06', 'and') + .15, w('H.06', 'asleep'), E.io2) * (1 - seg(t, 19.2, 19.8, E.io2)), off = {}; for (const e of eyes) off[e.p] = seg(t, e.t + .10, e.t + .42, E.io2); const night = seg(t, s7 - .3, s7 + .25, E.io2) * .35;
    const warm = seg(t, hum - .22, hum + .40, E.io2) * (1 - seg(t, 13.76, 14.24, E.io2)), shut = (off.door + off.bed + off.pills + off.bath) / 4;   // morning sun while it is about a human; cool light for the robot
    const sk = (cold, sun) => mixHex(mixHex(cold, sun, warm), '#0d1546', .72 * shut); sky(ctx, t, { stars: 0, top: sk('#2b3d86', '#37407f'), mid: sk('#5871b8', '#7f78b4'), low: sk('#b4c5ea', '#eab9ab'), hz: .86 }); S.begin(cam, { t, ambTop: '#4c5a9e', ambBot: '#1c2354', ambI: .62 * (1 - .45 * inHall) * (1 - night) * (1 - .55 * off.bath), aoR: .4 }); const parts = K.seenRooms(S), base = (1 - .25 * night) * (1 - .45 * warm);
    const gap = .5, child = lerp(1, 1.0, 0) * (1 - off.door), L = { bed: base * (1 - .96 * off.bed), hall: lerp(1, .22, inHall) * base * (1 - .97 * off.door), bath: base * (1 - .97 * off.bath), living: base * (1 - .97 * off.pills), kitchen: base * (1 - .97 * off.pills), entry: base * (1 - .97 * off.bath) };
    K.home(S, { mess, jolt, bed: bedU, gap, child, light: L, parts, bathO: { lite: false } }); S.dir({ dir: v3([-.42, .5, .76], [-.34, .27, .90], warm), col: mixHex('#ffe9c8', '#ffbe78', warm), i: lerp(.42, 1.9, warm) * (1 - inHall) * (1 - night * 1.2) * (1 - off.bath) * (1 - .6 * off.pills), size: .04, stip: .6 }); S.render(ctx);
    const hm = M.at(K.COLX[1], 0, 0); if (parts.includes('hall')) K.gapWedge(ctx, S, hm, -K.HALLD + .02, .20, .40, .85 * clamp((1.5 - Math.abs(cam.pos[0] - K.COLX[1])) / .5) * clamp((cam.pos[1] - .25) / .5 + clamp(cam.pos[2] - 6)) * child * (.93 + .07 * K.breath(t)), { len: 3.4, spread: .34 });
    if (t < 16.2) h.over((c) => { S.begin(cam, { t }); sign(c, S, t, hum - .20, 13.76, 1); });
    if (t > 19.3) eyesOver(ctx, t, S, eyes, hm, into);
  };
}
function eyesOver(ctx, t, S, eyes, hm, into = 0) {
  const P = { bed: [-7.55, 1.62, -.4], pills: [-3.62, -2.72 + 1.62, -.4], bath: [.05, 1.62, -.4], door: [-3.86, 1.45, -1.2] };
  eyes.forEach((e, i) => { const q = S.project(P[e.p]); if (!q) return; const w = 1.18 * q[2], cl = E.io2(clamp((t - e.t + .05) / .20)), op = e.p === 'door' ? E.out3(clamp((t - 19.94) / .22)) : E.out3(clamp((t - 19.80 - i * .055) / .28)); let k = op * (1 - cl), a = clamp((t - 19.78 - i * .055) / .10), x = q[0], y = q[1], rot = 0, W = Math.min(w, 190), look = Math.sin(t * 1.3 + i) * .3;
    if (e.p === 'door') { // the strip of light in the door turns into a lid line, the lid opens like the others
      const u = E.io2(clamp((t - 19.42) / .54)), g0 = S.project(hm.p([.33, 1.0, -K.HALLD])); if (!g0 || u <= 0) return; if (u < 1) { const len = lerp(2.0 * g0[2], W, u), cx = lerp(g0[0], x, u), cy = lerp(g0[1], y, u); rot = -Math.PI / 2 * (1 - u); ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.strokeStyle = mixHex('#ffcf8c', '#f3efe2', E.io2(clamp((u - .6) / .4))); ctx.globalAlpha *= clamp((t - 19.42) / .08); ctx.lineCap = 'round'; ctx.lineWidth = lerp(.10 * g0[2], W * .042, u); const b = .20 * W * E.io2(clamp((u - .5) * 2)); ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.quadraticCurveTo(0, b, len / 2, 0); ctx.stroke(); ctx.restore(); return; } a = 1; }
    if (into > 0) { if (e.p !== 'bath') a *= 1 - clamp(into * 3); else { const v = S.project(v3(P.bath, VISOR, E.io2(clamp(into * 1.4)))); x = v[0]; y = v[1]; W = lerp(W, .15 * v[2], E.io2(clamp(into * 1.4))); a *= 1 - clamp((into - .90) / .1); } }
    K.eye(ctx, x, y + Math.sin(t * 1.1 + i * 2) * 2.5 * (1 - into), W, k, { a, lookX: look, lookY: .2 }); });
}
// the plate of the bell opens out of the disc itself (window and button are the same circle by then). Later the ring of the bell runs outwards; inside it lies your home
const BTH = [7.96, 8.40];
function bellHome(T, A, B, H4) { const t1 = T.row('H.04').s; return (ctx, t, h) => {
  if (t < BTH[0]) return A(ctx, t, h);
  if (t < BTH[1]) { const f = (t - BTH[0]) / (BTH[1] - BTH[0]), [x, y] = winAt(Math.min(t, ZIN[1])); A(ctx, t, h); const d = K.layer(ctx); B(d, t, h); K.unlayer(ctx, d, 1, { x, y, r: 1960 * f ** 1.8, s: 10 + 560 * f }); return; }
  const u = E.io3(clamp((t - t1 + .50) / .86)), R = 1950 * u; if (u <= 0) return B(ctx, t, h); if (u >= 1) return H4(ctx, t, h);
  B(ctx, t, h); const c = S.project([0, 0, .016]), x = c[0], y = c[1]; ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.clip(); H4(ctx, t, h); ctx.restore(); ctx.save(); ctx.strokeStyle = '#ffedc8'; ctx.lineWidth = 26 - 12 * u; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.stroke(); ctx.globalAlpha = .22; ctx.lineWidth *= 3.2; ctx.stroke(); ctx.restore(); }; }
export default (T) => {
  const A = takeA(T), B = bell(T), H4 = tour(T), BH = bellHome(T, A, B, H4), KIT = { OUTLET, bathRobot, bathLight, sky, AIR, H4, HOME, LOWSUN, faint, DAWN }, TB = takeB(T, KIT), HD = hands(T, KIT), GL = glass(T, KIT, HD), RP = report(T, KIT, GL), DR = door(T, KIT, RP), R14 = (c, t, h) => (t < GL.T0 ? TB : GL)(c, t, h), R19 = (c, t, h) => (t < RP.tPre ? RP.pre : t < DR.t0 ? RP.draw : DR.from)(c, t, h), r = (id) => T.row(id), sh = (id, next, draw, out) => ({ id, a: id === 'H.01' ? 0 : r(id).s, b: r(next).s, draw, out: out || { k: 'fn', lead: .4, dur: .7 } });
  return [sh('H.01', 'H.02', A, { k: 'fn', lead: .6, dur: 1.4 }), sh('H.02', 'H.03', BH), sh('H.03', 'H.04', BH), sh('H.04', 'H.05', BH), sh('H.05', 'H.06', H4), sh('H.06', 'H.07', H4), sh('H.07', 'H.08', H4), sh('H.08', 'H.09', TB), sh('H.09', 'H.10', TB), sh('H.10', 'H.11', TB), sh('H.11', 'H.12', TB), sh('H.12', 'H.13', TB), sh('H.13', 'H.14', TB), sh('H.14', 'H.15', R14), sh('H.15', 'H.16', GL), sh('H.16', 'H.17', GL), sh('H.17', 'H.18', GL), sh('H.18', 'H.19', RP.pre), sh('H.19', 'H.20', R19), sh('H.20', 'H.21', DR.draw), sh('H.21', 'H.22', DR.draw), sh('H.22', 'H.23', DR.draw)];
};
