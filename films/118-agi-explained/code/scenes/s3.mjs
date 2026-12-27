// Film 118 · station 3 · "What is easy to check" (3.01 – 3.47). One low morning sun from the left, everything else lies in violet shade.
// Every place is one section: its times, its cameras, its picture, its way into the next place. The own drawings are in lib/f118_s3.mjs.
import * as K from '../lib/f118_kit.mjs';
import * as L from '../lib/f118_s3.mjs';
import { R, timed } from '../lib/f118_rows.mjs';

const { P, E, seg, go, lerp, clamp, sway, spring, shake, fill, clipTo, line, wire, poly, blob, circ, ell, rrect, join, limb, solid, curveOpen, xf, speck, glow, grad, gradR, rgba, mixc, type, textW, check, tickbox } = K;
const { rn, TAU, plate, cam, along, view, viewWay, face, box3, stand, floorPanes, shadeOf, dust, wash, grainLight } = L;

// ---------- times come from rows and words only ----------
let LOOK = null;
const looker = (T) => (row) => {
  const find = (kind, phrase, nth, from) => {
    try { return T[kind](phrase, nth ?? 0, R[from ?? row] - 0.06); } catch { console.warn(`[s3] phrase not found: ${row} "${phrase}"`); return R[row] + 0.5; }
  };
  return { T, r: (id) => R[id], w: (phrase, nth, from) => find('G', phrase, nth, from), we: (phrase, nth, from) => find('GE', phrase, nth, from) };
};
/** Times of a place, looked up once: const Q = times('3.05', (S) => ({ robot: S.w('robot') })), then Q().robot */
const times = (row, make) => { let kept = null; return () => (kept ??= make(LOOK(row))); };

const SHOTS = [];
const shot = (one) => SHOTS.push(one);
/** A picture that is laid over another one as a whole (never stroke by stroke, or the ground shines through) */
const over = (ctx, alpha, draw) => L.layer(ctx, draw, clamp(alpha));
/** Fills the frame and beyond: the camera breathes */
const ground = (ctx, style) => { ctx.fillStyle = style; ctx.fillRect(-400, -300, 2720, 1680); };
/** The lower edge lies in its own shade, so white subtitles stay readable */
const foot = (ctx, a = 0.5, colour = '#0d0a2c') => L.shadeLow(ctx, a, colour, 790, 1090);

// =====================================================================================================================
// 3.01 – 3.03  one ride: the board of the night before, by morning · your page as a runway · the envelope
// =====================================================================================================================
const Q01 = times('3.01', (S) => ({
  in: S.T.MR(2), looks: S.w('looks'), giving: S.w('giving'), up: S.w('up'), r2: S.r('3.02'),
  give: S.w('give', 0, '3.02'), down: S.w('up', 0, '3.02'), could: S.w('could', 0, '3.02'), every: S.w('everything', 0, '3.02'), everyE: S.we('everything', 0, '3.02'),
  r3: S.r('3.03'), reason: S.w('reason', 0, '3.03'), reasonE: S.we('reason', 0, '3.03'), want: S.w('want', 0, '3.03'), hear: S.w('hear', 0, '3.03'), before: S.w('before', 0, '3.03'), over: S.w('over', 0, '3.03'), overE: S.we('over', 0, '3.03'), r4: S.r('3.04'),
}));
/** Where the things lie on your desk, in metres. The page is 600 × 800 of its own units, 2000 units to the metre */
const DK = { page: { x: 0, z: 0.57, w: 0.3, h: 0.4 }, pen: { x: -0.085, z: 0.322 }, env: { x: 0, z: 0.1, r: 0.05 } };
const V01 = {
  hall: { x: -0.1, y: 0.62, z: -0.25, pitch: 0, cy: 300 },
  page: { x: 0, y: 0.17, z: 0, pitch: 0, cy: 118 },
  env: { x: 0.004, y: 0.232, z: -0.036, pitch: 1.05, cy: 486 },
};
const lecCam = (t) => {
  const q = Q01();
  return viewWay(t, V01.hall, [
    [q.in - 0.2, q.r2 - q.in + 0.4, { x: 0, z: 0.35 }, E.sio],
    [q.up + 0.62, 1.2, V01.page, E.io],
    [q.down + 0.2, q.everyE - q.down, { z: 0.02, y: 0.166 }, E.sio],
    [q.everyE + 0.18, 1.18, V01.env, E.io],
    [q.reason + 0.3, 2.6, { y: 0.222, z: -0.03 }, E.sio],
    [q.over - 0.05, 1.25, { x: 0, y: 0.1816, z: -0.0663, pitch: 0.75 }, E.io],
  ]);
};
/** Thomas Bloom at the empty table. reach 0…1 his hand at the chain, sink 0…1 the shoulders go down */
const bloomPose = (sink) => (t, o) => {
  const j = K.POSES.stand(t, o), d = 3.4 * sink;
  j.sh = [j.sh[0] + 1.6 * sink, j.sh[1] + d];
  j.neck = [j.neck[0] + 3 * sink, j.neck[1] + d * 1.15];
  j.head = [j.head[0] + 6.6 * sink, j.head[1] + d * 1.95];
  j.back = [j.back[0] - 1.4 * sink, j.back[1] + d * 0.6];
  j.belly = [j.belly[0] - 0.8 * sink, j.belly[1] + d * 0.5];
  return j;
};
function bloomAtTable(ctx, V, t) {
  const q = Q01(), { floor } = L.LECT, Z = 7.9, X = 1.5, top = floor + 0.78;
  const click = q.up - 0.03, on = 1 - go(t, click, 0.07, E.out);
  const pull = E.sio(seg(t, click - 0.22, click)) - E.sio(seg(t, click + 0.05, click + 0.4));
  const reach = E.io(seg(t, q.looks - 0.1, q.giving + 0.1)), back = E.io(seg(t, click + 0.18, click + 0.95)), sink = E.io(seg(t, click + 0.05, click + 1.05));
  const sun = L.lectSun(), way = [1, -sun.dy, sun.dz], at = (x, y, z) => shadeOf([x, y, z], way, floor);
  face(ctx, V, [at(-1.5, floor, Z), at(-1.5, top, Z), at(0.98, top, Z), at(0.98, floor, Z)], 'rgba(30,12,58,.62)');
  // the table: long, empty, one lamp
  const wood = { left: '#e0915a', front: '#5b3550', right: '#2c1a44', top: '#ffc98c' };
  for (const x of [-1.42, 0.86]) box3(ctx, V, [x, x + 0.08, floor, top - 0.05, Z, Z + 0.5], wood);
  box3(ctx, V, [-1.42, 0.94, top - 0.24, top - 0.05, Z + 0.06, Z + 0.1], { ...wood, front: '#4a2a4c' });
  box3(ctx, V, [-1.5, 0.98, top - 0.05, top, Z - 0.08, Z + 0.55], wood, { grains: [[[-1.5, top, Z], [0.98, top, Z], '#e9a066', 0.6]] });
  stand(ctx, V, 0.62, Z + 0.15, (g, k) => { L.readingLamp(g, k, on, pull); }, { y: top });
  stand(ctx, V, X, Z + 0.1, (g, k) => { // the man, the light in his front
    const h = 1.8 * k, u = h / 100, hand = [((X - 0.72) * k + 2) / u, -((top - floor + 0.23) * k) / u];
    const rest = [7.2, -43.5], pos = [0, 1].map((i) => lerp(lerp(rest[i], hand[i], reach), rest[i] + [-1.4, 2.2][i], back));
    g.save(); g.globalAlpha *= 0.6; fill(g, ell(3, 3, 26 * u, 3 * u), '#1c0f3a'); g.restore();
    K.person(g, 0, 0, h, t, { pose: bloomPose(sink), dir: -1, wear: 'd3tweed', hair: 'short', skin: L.SK4.tan, light: [-1, -0.42], rim: '#ffe6b8', rimA: 1, look: 0.3 * (1 - sink) - 0.3 * sink, hand: pos, bend: 1, ph: 0.4 });
  }, { y: floor });
}
/** The strips of sun on your desk: two lie across wood and paper, a narrow one wanders over the words of the envelope and stops at its seal */
const sun01 = (t) => {
  const q = Q01(), up = E.sio(seg(t, q.reasonE + 0.1, q.over - 0.1)), shut = E.io(seg(t, q.over + 0.05, q.over + 0.85));
  return [{ z: 0.455 + 0.006 * (t - q.r2), w: 0.075, m: 0.14 }, { z: 0.66, w: 0.022, m: 0.14 }, { z: lerp(0.029, 0.082, up) + 0.023 * shut, w: lerp(0.036, 0.046, up) * (1 - shut), m: 0.1 }, { z: lerp(0.158, 0.2, up), w: 0.009 * (1 - shut), m: 0.1 }];
};
function draw3010(ctx, t) {
  const q = Q01(), V = view(lecCam(t)), creep = (t - q.in) / 3.4, edge = V.p(0, 0, L.DESK.far)[1];
  ground(ctx, '#160d36');
  if (edge > -20) {
    L.lecture(ctx, V, { sun: L.lectSun(creep), dim: 0.42 * E.sio(seg(t, q.up + 0.5, q.give)), room: () => bloomAtTable(ctx, V, t) });
    dust(ctx, t, [0, 40, 1500, 640], 46, '#ffe9b8', 0.5 * (1 - seg(t, q.r2 - 0.2, q.r2 + 0.5)), 3);
  }
  if (edge < 1100) deskOf(ctx, V, t);
  foot(ctx, 0.55);
}
function deskOf(ctx, V, t) {
  const q = Q01(), { page, pen, env } = DK, light = [-0.85, -0.5];
  L.deskTop(ctx, V);
  const box = L.pageOnDesk(ctx, V, page.x, page.z);
  const at = t > q.everyE - 0.2 ? L.envelope(ctx, V, env.x, env.z, env.r) : null;
  // the pen: your hand lays it down, later it rolls towards us and stops at the envelope
  const hit = q.reason - 0.06, roll = E.io(seg(t, q.everyE + 0.16, hit)), pz = lerp(pen.z, 0.1868, roll) + 0.0016 * E.out(seg(t, hit, hit + 0.12)) * (1 - seg(t, hit + 0.12, hit + 0.5));
  const p0 = V.p(pen.x, 0.0045, pz), p1 = V.p(pen.x + 0.15, 0.0045, pz + 0.004), size = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) / 352, turn = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]);
  const lain = q.down + 0.02, penAt = (c, x, y, s, a, shadow) => L.rollPen(c, x, y, s, a, 0.5 + (pen.z - pz) / 0.0044, { shadow, light });
  if (t >= lain) penAt(ctx, p0[0], p0[1], size, turn);
  L.deskShade(ctx, V, sun01(t));
  if (at) { // the light gathers in the seal, and the flap over it becomes a sky
    const heat = E.sio(seg(t, q.over + 0.1, q.over + 1)), c = at(...L.ENV.seal), [W, H] = [L.ENV.w / 2, L.ENV.h / 2];
    if (heat > 0) clipTo(ctx, poly([at(-W, H), at(W, H), at(...L.ENV.tip)]), () => {
      ctx.fillStyle = gradR(ctx, c[0], c[1], 1000, [0, rgba('#ffe9b4', heat)], [0.2, rgba('#ffc083', 0.95 * heat)], [0.5, rgba('#d98a94', 0.8 * heat)], [1, rgba('#6a4f9e', 0.5 * heat)]);
      ctx.fillRect(-100, -300, 2120, 1500);
      grainLight(ctx, c[0], c[1], 900, '#ffd79a', 0.6 * heat, { sy: 0.7, pow: 2.3 });
    });
    L.sealOf(ctx, V, at, { dark: 0.75 * (1 - E.sio(seg(t, q.reasonE + 0.5, q.over - 0.25))), heat, sy: lerp(Math.sin(V.pitch), 1, heat) });
  }
  everything(ctx, V, t, box);
  // your hand hangs over the next empty box, gives up and lays the pen down
  const leave = E.in(seg(t, lain + 0.22, lain + 0.95));
  if (t > q.up + 0.6 && leave < 1) {
    const h = box(7), lay = E.sio(seg(t, q.give - 0.34, lain)), open = E.sio(seg(t, lain, lain + 0.26)), s0 = (V.p(0, 0, 0.45)[2] * 0.15) / 352, s = lerp(s0 * 1.12, size, lay);
    const x = lerp(h[0] + 34 + 5 * sway(t, 1, 2), p0[0], lay) + 40 * open + 760 * leave, y = lerp(h[1] - 46 + 6 * sway(t, 2, 2), p0[1], lay) - 60 * Math.sin(Math.PI * lay) + 10 * open + 620 * leave, r = lerp(0.12, turn + (52 * Math.PI) / 180, lay) - 0.1 * open;
    ctx.save(); ctx.globalAlpha *= 0.34 * (1 - leave); fill(ctx, blob(xf([[30, 20], [120, -20], [260, -30], [420, 60], [900, 380], [900, 620], [360, 260], [150, 130]], { x: x - 6, y: y + 26, s, r: r * 0.9 }), 0.9), '#0e0628'); ctx.restore();
    K.hand(ctx, 'pinch', x, y, s, t, { close: 1 - open, light, m: K.skinIn(0.3), r, sleeveLen: 900, rim: '#ffd9a0', rimA: 0.7, item: t < lain ? (c, k) => penAt(c, k.x, k.y, k.s, r - (52 * Math.PI) / 180, null) : t < lain + 0.16 ? (c) => { c.save(); c.globalAlpha *= 1 - E.sio(seg(t, lain, lain + 0.16)); penAt(c, p0[0], p0[1], size, turn, null); c.restore(); } : null });
  }
  // "you'll want to hear it before this is over": a finger goes for the seal, stops, and goes away again
  const f0 = q.want - 0.3, away = E.in(seg(t, q.before + 0.12, q.over + 0.12));
  if (at && t > f0 && away < 1) {
    const p = at(...L.ENV.seal), R = L.ENV.r * p[2], near = E.io(seg(t, f0, q.hear + 0.1)), shy = E.sio(seg(t, q.hear + 0.12, q.before + 0.2));
    const d = lerp(1150, R * 1.32, near) + 34 * shy + 1200 * away, x = p[0] + d, y = p[1] - 8 - 0.12 * d + 3 * sway(t, 3, 2.4) * near, s = 1.75;
    L.carried(ctx, '3.03 finger', x, y, [1100, 1000, 40, 420], (c) => {
      c.save(); c.globalAlpha *= 0.42; fill(c, blob(xf([[4, 22], [70, 44], [150, 150], [240, 210], [420, 330], [900, 700], [900, 960], [330, 420], [170, 330], [80, 200]], { x: 10, y: 26, s, r: -0.98 }), 0.9), '#12082e'); c.restore();
      K.hand(c, 'point', 0, 0, s, 0, { light, m: K.skinIn(0.25), r: -1.02, sleeveLen: 1100, rim: '#ffd9a0', rimA: 0.8 });
    });
  }
}
/** "if it really could do everything": cyan runs down your page like the lights of a runway, for a moment even the empty boxes are full */
function everything(ctx, V, t, box) {
  const q = Q01(), a = q.could + 0.04, b = q.everyE - 0.16, gone = E.sio(seg(t, q.everyE + 0.16, q.everyE + 0.5));
  if (t < a - 0.1 || gone >= 1) return;
  const { page } = DK, z0 = page.z - page.h / 2, z1 = page.z + page.h / 2, run = E.sio(seg(t, a, b)), z = lerp(z1 + 0.02, z0 - 0.12, run), when = (zi) => a + (b - a) * clamp((z1 + 0.02 - zi) / (z1 - z0 + 0.14));
  ctx.save();
  ctx.globalAlpha *= 1 - gone;
  over(ctx, 0.5 * E.sio(seg(t, a - 0.1, a + 0.4)), (x) => { x.fillStyle = '#150d3c'; x.fillRect(-100, -100, 2120, 1280); }); // beside this light even the sun looks tired
  // the running light: a bright line and its trail, only on the paper
  const tail = Math.min(z1, z + 0.13), from = Math.max(z0, z);
  if (run > 0 && run < 1 && tail > from) face(ctx, V, [[-0.15, 0, tail], [0.15, 0, tail], [0.15, 0, from], [-0.15, 0, from]].map(([x, y, w]) => [page.x + x, y, w]), null, [], () => {
    const m = V.p(0, 0, z), f = V.p(0, 0, z + 0.13);
    speck(ctx, 0, m[1], 0, f[1], '#4fd6ff', 0.85);
    if (z > z0) line(ctx, [[m[0] - 0.16 * m[2], m[1]], [m[0] + 0.16 * m[2], m[1]]], '#eafdff', 5, { a: 0.95 });
  });
  for (let i = 0; i < 9; i++) { // every box becomes a lamp, and over the empty ones a check of light stands up
    const p = box(i), zi = page.z + (L.PG.y - L.RY(i)) / 2000, xi = page.x + (L.BX - L.PG.x) / 2000, u = seg(t, when(zi), when(zi) + 0.4), on = Math.min(1, 4 * u), m = 0.0125;
    if (u <= 0) continue;
    const s = 0.021 * p[2], empty = i === 5 || i > 6;
    glow(ctx, p[0], p[1], s * 1.9, '#2fb4ee', 0.6 * on, { sy: 0.55 });
    ctx.save(); ctx.globalAlpha *= 0.9 * on;
    fill(ctx, poly([[-m, m], [m, m], [m, -m], [-m, -m]].map(([x, w]) => V.p(xi + x, 0, zi + w))), '#5fdcff');
    ctx.restore();
    if (empty) check(ctx, p[0] + 0.3 * s, p[1] - 0.8 * s, s * (i > 7 ? 2.05 : 1.5), u, { col: '#f2feff', glow: '#38c4f0' });
  }
  ctx.restore();
}
// the wax seal has become a sun: the new morning grows out of it, while the V of the flap stays the V between two mountains
const sealToSun = (ctx, u, a, b) => {
  b(ctx);
  if (u >= 1) return;
  const r = lerp(1, 2300, u ** 1.9), hole = (x) => { a(x); x.globalCompositeOperation = 'destination-out'; x.fillStyle = gradR(x, 960, 575, r, [0, 'rgba(0,0,0,1)'], [0.55, 'rgba(0,0,0,.92)'], [1, 'rgba(0,0,0,0)']); if (u > 0) x.fillRect(0, 0, 1920, 1080); };
  L.layer(ctx, hole, 0.9999);
};
shot({ id: '3.01', rows: ['3.01', '3.02', '3.03'], pre: (R, T) => R['3.01'] - T.MR(2), draw: draw3010, out: { k: 'fn', lead: 0.36, dur: 0.5, fn: sealToSun } });

// =====================================================================================================================
// 3.04  the seal has become a sun, the envelope a towel as big as a mountain range. A hand from the sky goes for a peak and loses it
// =====================================================================================================================
const Q04 = times('3.04', (S) => ({ r: S.r('3.04'), over: S.we('over', 0, '3.03'), some: S.w('somewhere'), other: S.w('another'), machine: S.w('machine'), was: S.we('machine'), lose: S.w('losing'), loseE: S.we('losing'), towel: S.w('towel'), towelE: S.we('towel'), next: S.r('3.05') }));
const cam04 = (t) => {
  const q = Q04();
  return view(viewWay(t, { x: 0, y: 0.52, z: 0.1, pitch: 0, cy: 657, F: 2300 }, [
    [q.r - 0.25, 1.95, { F: 1080, cy: 648 }, E.io],
    [q.other, 2.2, { x: 0.12, y: 0.51 }, E.sio],
    [q.towelE - 0.02, 1.1, { y: 0.08, cy: 700 }, E.io], // down behind the fold in front of the lens, into the dark
  ]));
};
/** How far the machine has pulled its mountain up: up on "machine", lost on "losing" */
const slip04 = () => Q04().lose + 0.06;
const pull04 = (t) => {
  const q = Q04(), slip = slip04();
  if (t < slip) return E.io(seg(t, q.machine + 0.02, slip - 0.05));
  return lerp(1, -1, spring(t, slip, { f: 1.35, d: 4.4 }));
};
const SKYGRIP = { shell: { fill: '#8478b4', lit: '#ffe4b4', shade: '#352a68', rim: '#ffd69a' }, dark: { fill: '#2c2858', lit: '#b98fa4', shade: '#120e34' }, pad: '#1a1640' };
function hand04(ctx, V, t, height, only) {
  const q = Q04(), slip = slip04(), m = L.PEAKS[1], up = t < slip ? pull04(t) : 1, tip = V.p(m.x, L.rangeHeight({ pull: up })(m.x, m.z), m.z);
  const down = E.io(seg(t, q.some + 0.25, q.machine - 0.04)), after = go(t, slip, 0.3, E.out), drift = E.sio(seg(t, slip + 0.3, q.towelE + 0.25)), s = 0.0018 * tip[2];
  const x = tip[0] + 3 * sway(t, 1, 1.6) + 10 * after - 46 * drift, y = tip[1] + 26 * s - 760 * (1 - down) - 66 * after + 150 * drift;
  const shut = E.io(seg(t, q.machine - 0.02, q.machine + 0.14)), open = t < slip ? lerp(0.95, 0.12, shut) : 0.12 * (1 - after) + 0.42 * E.sio(seg(t, slip + 0.32, slip + 0.8)) - 0.2 * E.sio(seg(t, slip + 0.85, slip + 1.15));
  L.gripper(ctx, x, y, s, t, { m: SKYGRIP, light: [-0.75, 0.55], r: 0.13 * (1 - down) + 0.05 * sway(t, 4) * after + 0.26 * drift + 0.1 * Math.sin(9 * (t - slip)) * after * Math.exp(-3.5 * Math.max(0, t - slip)), open, arm: [x + 210, -900], think: t < slip ? 0.8 : 0.3, only });
}
function draw304(ctx, t) {
  const q = Q04(), V = cam04(t), slip = slip04(), height = L.rangeHeight({ pull: pull04(t), wave: { u: t - slip, a: 1 } });
  const sun = [0.02, 0.84 + 0.05 * seg(t, q.r, q.next), 9], s = V.p(...sun), r = 0.36 * s[2], held = t > q.machine + 0.06 && t < slip + 0.02;
  L.rangeSky(ctx, s[0], s[1], r);
  if (t > q.some && held) hand04(ctx, V, t, height);
  L.towelRange(ctx, V, height, { sun });
  if (t > q.some) hand04(ctx, V, t, height, held ? 'front' : undefined);
  if (t > slip) fluff(ctx, V, t - slip);
  nearFold(ctx, V, t);
  foot(ctx, 0.5);
}
/** Lint flies where the cloth slipped out of the fingers */
function fluff(ctx, V, u) {
  if (u > 1.6) return;
  const m = L.PEAKS[1], p = V.p(m.x, m.h + 0.5, m.z);
  for (let i = 0; i < 22; i++) {
    const a = -Math.PI * (0.05 + 0.9 * rn(i + 5)), v = 60 + 210 * rn(i + 40), d = v * (1 - Math.exp(-2.8 * u));
    ctx.save(); ctx.globalAlpha *= Math.min(1, u * 12) * (1 - seg(u, 0.7, 1.6));
    fill(ctx, circ(p[0] + Math.cos(a) * d + 8 * Math.sin(3 * u + i), p[1] + 40 + Math.sin(a) * d * 0.8 + 90 * u * u, 2.2 + 3.4 * rn(i + 9)), i % 3 ? '#ffe9bc' : '#f7b58e'); ctx.restore();
  }
}
/** The fold right in front of the lens: almost black, only its loops catch the sun */
const foldLine = (V, t) => Array.from({ length: 57 }, (_, i) => { const x = -0.44 + (0.88 * i) / 56; return V.p(V.x + x, 0.42 + 0.013 * Math.sin(5.2 * x + 0.8) + 0.006 * Math.sin(13 * x + 0.02 * t) + 0.05 * x, V.z + 0.32).slice(0, 2); });
function nearFold(ctx, V, t) {
  const pts = foldLine(V, t), size = 0.021 * V.F, mid = V.p(0, 0.9, 9)[0];
  if (Math.min(...pts.map((p) => p[1])) > 1130) return;
  const body = poly([...pts, [2100, 2600], [-180, 2600]]), lit = (x) => 0.12 + 0.9 * Math.exp(-(((x - mid) / 560) ** 2));
  L.terry(ctx, pts.map(([x, y]) => [x, y - size * 0.25]), size, ['#2a1a55', '#c98a94'], { seed: 40, lit, a: 0.9 });
  fill(ctx, body, '#150c36');
  clipTo(ctx, body, () => { const m = pts[28]; speck(ctx, m[0], m[1] - 10, m[0] - 8, m[1] + 110, '#4a2f7c', 0.8); });
  for (const [dy, c, a, seed] of [[0.95, '#4a3076', 0.9, 7], [0.5, '#7a4f8c', 0.9, 19], [0.1, '#ffd79c', 1, 11]]) L.terry(ctx, pts.map(([x, y]) => [x, y + size * dy]), size, ['#21134a', c], { seed, lit, a });
}
// the camera goes down behind the fold in front of the lens; in its dark lies the dark front of the first house
const intoTheFold = (ctx, u, a, b, t) => {
  if (u >= 1) return b(ctx);
  a(ctx);
  const pts = foldLine(cam04(t), t);
  if (u > 0 && pts[0][1] < 1100) clipTo(ctx, poly([...pts, [2100, 2600], [-180, 2600]]), () => L.layer(ctx, b, E.sio(seg(u, 0.2, 0.52))));
};
shot({ id: '3.04', draw: draw304, out: { k: 'fn', lead: 0.5, dur: 1.05, fn: intoTheFold } });

// =====================================================================================================================
// 3.05  A calm ride just above the floor through two strange homes: the gripper's small cyan light feels its way ahead
// =====================================================================================================================
const Q05 = times('3.05', (S) => ({
  r: S.r('3.05'), robot: S.w('robot'), into: S.w('let'), homes: S.w('homes'), never: S.w('never'), seen: S.w('seen'), next: S.r('3.06'),
}));
const DOORS = [0, 3]; // the front door and the wall between the two homes
const ROOMS = [
  { z0: 0, z1: 3, wall: ['#1d2a5e', '#39508d', '#8c7f9c'], side: '#182250', floor: ['#141a43', '#2c3468'], warm: '#ffd9a0' },
  { z0: 3, z1: 7.4, wall: ['#3a1f55', '#7a3f70', '#c27f72'], side: '#2d194a', floor: ['#21123c', '#4d2a55'], warm: '#ffc787' },
];
const HOME = { x0: -2.3, x1: 2.5, top: 2.65, door: [-0.72, 0.62], lintel: 2.12, half: 0.12, sun: [1, -0.2, 0.3] };
const [TOYZ, RIDE] = [6.4, 6.15]; // where the basket of toys stands, and where the ride ends: over it
/** How far the ride has come: it gathers speed in front of the door, crosses the sill on "let", then runs evenly and dips into the basket */
const rideZ = (t) => {
  const q = Q05(), sill = q.into - 0.24;
  if (t < sill) return lerp(-1.9, 0, E.inQ(seg(t, q.r - 0.5, sill)));
  const u = seg(t, sill, q.next - 0.02);
  return RIDE * lerp(u, E.sm(u), 0.2) - 0.07 * Math.sin(u * TAU * 2.5);
};
const rideAt = (t) => {
  const z = rideZ(t), w = z + 3, dip = E.sio(seg(z, RIDE - 1.85, RIDE - 0.05));
  return view({
    x: 0.1 * Math.sin(w * 0.8) - 0.02, y: 0.27 + 0.05 * Math.sin(w + 1) + 0.68 * dip - 0.3 * E.in(seg(z, RIDE - 0.45, RIDE + 0.01)), z,
    yaw: 0.05 * Math.sin(w * 0.62 + 2.4), pitch: -0.06 + 0.72 * dip + 0.62 * E.sio(seg(z, RIDE - 0.85, RIDE + 0.01)), roll: 0.02 * Math.sin(w * 0.9), F: 1080, cy: 600,
  });
};
const LOW = [-1, -0.22]; // where the sun stands, seen from the front
const inMetres = (k) => (pts) => pts.map(([x, y, c]) => (c === undefined ? [x * k, y * k] : [x * k, y * k, c]));
const cloth = (ctx, shape, k, fillC, lit, shade, more = {}) => solid(ctx, shape, { fill: fillC, light: LOW, lit, litW: 0.1 * k, shade, shadeW: 0.3 * k, ...more });

function shoe(ctx, k, flip = 1) {
  const M = (pts) => inMetres(k)(pts.map(([x, y, c]) => [x * flip, y, c]));
  fill(ctx, poly(M([[-0.02, 0], [0.4, 0], [0.98, 0.012], [0.9, 0.004]])), 'rgba(10,6,34,.5)');
  cloth(ctx, blob(M([[-0.15, -0.035], [-0.165, -0.13], [-0.12, -0.2], [-0.03, -0.195], [0.02, -0.13], [0.11, -0.085], [0.17, -0.06], [0.18, -0.03, 1], [-0.15, -0.03, 1]]), 0.8), k * 0.5, '#3a3a86', '#ffd79f', '#17174a');
  fill(ctx, blob(M([[-0.13, -0.19], [-0.08, -0.215], [-0.02, -0.195], [-0.05, -0.17], [-0.11, -0.17]]), 0.9), '#100d33');
  solid(ctx, rrect(...M([[flip > 0 ? -0.165 : -0.185, -0.036]])[0].map((v, i) => (i ? v : flip > 0 ? v : -0.185 * k)), 0.35 * k, 0.036 * k, 0.016 * k), { fill: '#d8c3c4', light: LOW, lit: '#fff1cf', litW: 0.05 * k, shade: '#6b588d', shadeW: 0.14 * k });
  for (let i = 0; i < 3; i++) line(ctx, M([[-0.01 + i * 0.033, -0.16 + i * 0.022], [0.035 + i * 0.033, -0.135 + i * 0.022]]), '#ffe9c4', 0.011 * k);
}
function sofa(ctx, k) {
  const M = inMetres(k);
  const [f, l, s] = ['#6a3f78', '#ffc99a', '#2b1a50'];
  cloth(ctx, blob(M([[0, -0.3, 1], [0.03, -0.88], [0.4, -0.95], [1.6, -0.95], [2.4, -0.92], [2.4, -0.3, 1]]), 0.7), k, f, l, s);
  for (const x of [0.32, 1.32]) cloth(ctx, blob(M([[x, -0.45], [x + 0.03, -0.8], [x + 0.5, -0.86], [x + 0.95, -0.8], [x + 0.97, -0.45], [x + 0.5, -0.42]]), 0.75), k * 0.8, '#7d4a82', l, '#3b2259');
  cloth(ctx, rrect(0.24 * k, -0.52 * k, 2.2 * k, 0.24 * k, 0.09 * k), k * 0.7, '#80507f', l, '#3b2259');
  cloth(ctx, blob(M([[-0.02, -0.08, 1], [-0.05, -0.55], [0.02, -0.66], [0.2, -0.66], [0.28, -0.55], [0.28, -0.08, 1]]), 0.8), k, f, l, s);
  fill(ctx, rrect(0.24 * k, -0.3 * k, 2.2 * k, 0.2 * k, 0.02 * k), '#38225a');
  for (const x of [0.06, 2.1]) fill(ctx, poly(M([[x, -0.1], [x + 0.09, -0.1], [x + 0.07, 0], [x + 0.03, 0]])), '#160f38');
}
function plant(ctx, k, t) {
  const M = inMetres(k);
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * 0.33 + 0.03 * sway(t, i, 0.9), long = 0.75 + 0.35 * rn(i * 5 + 2);
    const tip = [Math.cos(a) * long * 0.9, -0.42 + Math.sin(a) * long];
    const mid = [Math.cos(a) * long * 0.42, -0.46 + Math.sin(a) * long * 0.7];
    const n = [-(tip[1] + 0.42), tip[0]].map((v) => v / Math.hypot(tip[0], tip[1] + 0.42) * 0.13);
    cloth(ctx, blob(M([[0, -0.4, 1], [mid[0] + n[0], mid[1] + n[1]], [...tip, 1], [mid[0] - n[0], mid[1] - n[1]]]), 0.9), k * 0.35, i % 2 ? '#24556b' : '#1c4460', '#e9d58c', '#0e2246');
    line(ctx, M([[0, -0.4], mid, tip]), '#0c1c40', 0.01 * k, { a: 0.6 });
  }
  cloth(ctx, blob(M([[-0.21, -0.42, 1], [0.21, -0.42, 1], [0.16, 0, 1], [-0.16, 0, 1]]), 0.3), k * 0.6, '#9a5560', '#ffd09a', '#3c2150');
  fill(ctx, rrect(-0.23 * k, -0.46 * k, 0.46 * k, 0.07 * k, 0.02 * k), '#b56a68');
}
function cat(ctx, k, t) {
  const M = inMetres(k), w = 0.05 * sway(t, 2, 2.4);
  line(ctx, curveOpen(M([[0.1, -0.03], [0.24, -0.02], [0.32, -0.1], [0.31 + w, -0.25]]), 8), '#141034', 0.045 * k);
  cloth(ctx, blob(M([[-0.14, 0, 1], [-0.15, -0.14], [-0.09, -0.29], [0, -0.34], [0.09, -0.29], [0.15, -0.14], [0.15, 0, 1]]), 0.9), k * 0.5, '#241a4e', '#ffcf96', '#0d0a2c');
  cloth(ctx, blob(M([[-0.1, -0.36], [-0.108, -0.44], [-0.1, -0.545, 1], [-0.052, -0.476], [0, -0.484], [0.052, -0.476], [0.1, -0.545, 1], [0.108, -0.44], [0.1, -0.36], [0.05, -0.3], [-0.05, -0.3]]), 0.7), k * 0.4, '#2b2058', '#ffd9a2', '#0d0a2c');
}
function umbrella(ctx, k) {
  const M = inMetres(k);
  line(ctx, M([[0.1, -0.5], [0.62, -0.02]]), '#d6a07c', 0.022 * k);
  line(ctx, curveOpen(M([[0.62, -0.02], [0.68, 0.0], [0.71, -0.06], [0.67, -0.1]]), 8), '#8d5560', 0.03 * k);
  const rim = [[-0.62, -0.02], [-0.5, -0.2], [-0.2, -0.28], [-0.02, -0.52], [0.3, -0.66], [0.38, -0.98]];
  const top = [[0.1, -1.12], [-0.4, -1.0], [-0.72, -0.62], [-0.74, -0.25]];
  cloth(ctx, blob(M([[...rim[0], 1], ...rim.slice(1, 5), [...rim[5], 1], ...top]), 0.85), k, '#b3524c', '#ffd49a', '#4a1f4e', {
    inside: () => { for (const [x, y] of rim.slice(1, 5)) line(ctx, curveOpen(M([[x, y], [(x - 0.36) / 2 - 0.12, (y - 0.95) / 2 - 0.02], [-0.36, -0.95]]), 8), '#5f2650', 0.012 * k, { a: 0.7 }); },
  });
}
const RIMK = 3000;
/** The basket of toys, seen from above on the way in */
function basket(ctx, V, X, Z) {
  const [r, h] = [0.36, 0.42];
  const ring = (y, R, n = 40) => Array.from({ length: n }, (_, i) => V.p(X + R * Math.cos((i / n) * TAU), y, Z + R * Math.sin((i / n) * TAU)));
  const low = ring(0, r * 0.86), up = ring(h, r), k = up[0][2];
  fill(ctx, poly(ring(0, r * 0.98).map(([x, y]) => [x + 0.16 * k, y])), 'rgba(12,6,34,.45)');
  const body = [...up.slice(20, 40), up[0], ...low.slice(20, 40).reverse()];
  solid(ctx, poly([up[20], ...up.slice(20), up[0], low[0], ...low.slice(20).reverse(), low[20]].filter(Boolean)), { fill: '#a8653f', light: LOW, lit: '#ffd694', litW: 0.14 * k, shade: '#3d1f48', shadeW: 0.36 * k, inside: () => {
    for (let j = 1; j < 7; j++) line(ctx, ring(h * j / 7, lerp(r * 0.86, r, j / 7)).slice(19, 41), '#5a2f48', 0.012 * k, { a: 0.75 });
    for (let i = 20; i < 40; i += 2) line(ctx, [low[i], up[i]], '#6b3a4a', 0.014 * k, { a: 0.5 });
  } });
  // inside: the same woven ring that 3.06 looks out of
  const near = E.in(seg(V.z, RIDE - 1.15, RIDE - 0.02)), c = V.p(X, h * 0.45, Z), z = (up[0][2] / RIMK) ** 1.15;
  clipTo(ctx, poly(up), () => {
    ctx.fillStyle = '#150b30'; ctx.fillRect(-400, -400, 2720, 1880);
    basketRing(ctx, lerp(c[0], INSIDE[0], near), lerp(c[1], INSIDE[1], near), lerp(z, 1, near), () => litBottom(ctx, 1));
  });
  return { up, k, body };
}
function homeRoom(ctx, V, t, i) {
  const m = ROOMS[i], { x0, x1, top, door, lintel, sun } = HOME, last = i === ROOMS.length - 1, zb = m.z1 - (last ? 0 : HOME.half);
  const night = ['#120d33', '#1a1440'];
  // far wall with the next door in it
  const wall = (a, b, y0, y1) => face(ctx, V, [[a, y0, zb], [b, y0, zb], [b, y1, zb], [a, y1, zb]], [[0, top, zb], [0, 0, zb], ...m.wall], [[[x0, 1.3, zb], [x0 + 2.4, 1.5, zb], '#120d38', 0.5]]);
  if (last) wall(x0, x1, 0, top);
  else { wall(x0, door[0], 0, top); wall(door[1], x1, 0, top); wall(door[0], door[1], lintel, top); }
  face(ctx, V, [[x0, top, m.z0], [x1, top, m.z0], [x1, top, m.z1], [x0, top, m.z1]], night[1]);
  // right wall, where the sun lands
  face(ctx, V, [[x1, 0, m.z0], [x1, 0, m.z1], [x1, top, m.z1], [x1, top, m.z0]], [[x1, 1, m.z0], [x1, 1, m.z1], m.wall[0], m.wall[1]], [], () => {
    const hit = (y, z) => { const s = (x1 - x0) / sun[0]; return [x1, y + sun[1] * s, z + sun[2] * s]; };
    const [a, b] = [m.z0 + 0.35, m.z0 + 2.3];
    for (const [za, zb1] of [[a, (a + b) / 2 - 0.03], [(a + b) / 2 + 0.03, b]]) for (const [ya, yb] of [[0.55, 1.4], [1.46, 2.25]]) face(ctx, V, [hit(ya, za), hit(yb, za), hit(yb, zb1), hit(ya, zb1)], m.warm, [[hit(ya, za), hit(yb, zb1), '#fff6da', 0.5]]);
  });
  // left wall with the window
  face(ctx, V, [[x0, 0, m.z0], [x0, 0, m.z1], [x0, top, m.z1], [x0, top, m.z0]], m.side);
  const w = (y0, y1, za, z1) => face(ctx, V, [[x0, y0, za], [x0, y0, z1], [x0, y1, z1], [x0, y1, za]], '#ffe7b8');
  for (const [za, z1] of [[m.z0 + 0.35, m.z0 + 1.3], [m.z0 + 1.36, m.z0 + 2.3]]) { w(0.55, 1.4, za, z1); w(1.46, 2.25, za, z1); }
  // floor: boards in the light of the window
  face(ctx, V, [[x0, 0, m.z0], [x1, 0, m.z0], [x1, 0, m.z1], [x0, 0, m.z1]], [[0, 0, m.z0], [0, 0, m.z1], ...m.floor], [], () => {
    for (let x = x0; x < x1; x += 0.24) { const [a, b] = [V.p(x, 0, Math.max(m.z0, V.z + 0.3)), V.p(x, 0, m.z1)]; line(ctx, [a, b], '#0c0829', 2, { a: 0.55 }); }
    const spot = { x: x0, z0: m.z0 + 0.35, z1: m.z0 + 2.3, y0: 0.05, y1: 0.98, sun: [1, -0.2, 0.3], bar: 0.06, m: 1 };
    floorPanes(ctx, V, spot, m.warm, 0.85);
  });
}
const THINGS = [ // what stands where: [room, X, Z, draw, shadow length]
  [0, -1.12, 2.3, (ctx, k, t) => plant(ctx, k * 1.15, t), 0.8],
  [0, 0.42, 1.7, (ctx, k, t) => cat(ctx, k, t), 0.42],
  [0, -0.42, 0.86, (ctx, k) => shoe(ctx, k, 1), 0.22],
  [0, -0.64, 0.55, (ctx, k) => shoe(ctx, k), 0.22],
  [1, 0.92, 6.95, (ctx, k) => sofa(ctx, k), 0.9],
  [1, -0.98, 4.9, (ctx, k) => umbrella(ctx, k * 1.1), 0.9],
];
function homes(ctx, t) {
  const V = rideAt(t), q = Q05();
  ground(ctx, '#120d33');
  for (let i = ROOMS.length - 1; i >= 0; i--) {
    if (V.z > ROOMS[i].z1) continue;
    homeRoom(ctx, V, t, i);
    if (i === 0) for (const [x, z] of [[0.95, 2.65], [2.05, 2.65], [0.95, 1.25], [2.05, 1.25]]) box3(ctx, V, [x, x + 0.08, 0, 0.7, z, z + 0.08], { left: '#ffcf94', front: '#4b2f58', right: '#1c133f', top: '#7a5068' });
    if (i === 0) box3(ctx, V, [0.85, 2.25, 0.7, 0.76, 1.15, 2.8], { left: '#ffd9a0', front: '#6a4163', right: '#1c133f', top: '#b98078', under: '#20164a' });
    const put = (behind) => { for (const [room, X, Z, draw, high] of THINGS) {
      if (room !== i || Z > TOYZ !== behind || V.depth(X, 0, Z) < 0.35) continue;
      const w = high * 0.45, far = high * 2.4; // its shadow runs to the right and away from us
      face(ctx, V, [[X - w * 0.3, 0, Z], [X + w, 0, Z], [X + w + far, 0, Z + far * 0.3], [X - w * 0.2 + far, 0, Z + far * 0.42]], 'rgba(20,10,52,.62)');
      stand(ctx, V, X, Z, (c, k) => draw(c, k, t));
    } };
    put(true);
    if (i === 1) toys(ctx, V, t);
    put(false);
    // the wall we go through next: its edge is lit from the left, its front lies in the dark
    const zw = DOORS[i], { door, lintel, half, x0, x1, top } = HOME;
    if (V.z < zw + half) {
      const near = E.sio(seg(zw - V.z, 1.7, 0.45)); // right beside the lens it stands in the machine's own shade: a dark edge, no flash
      face(ctx, V, [[door[1], 0, zw - half], [door[1], 0, zw + half], [door[1], lintel, zw + half], [door[1], lintel, zw - half]], mixc('#f0b285', '#4d3168', 0.86 * near), [[[door[1], 1, zw + half], [door[1], 1, zw - half], '#fff0c8', 0.6 * (1 - near)]]);
      face(ctx, V, [[door[0], 0, zw - half], [door[0], 0, zw + half], [door[0], lintel, zw + half], [door[0], lintel, zw - half]], '#0b0826');
      face(ctx, V, [[door[0], lintel, zw - half], [door[1], lintel, zw - half], [door[1], lintel, zw + half], [door[0], lintel, zw + half]], '#1c1444');
    }
    if (i === 0) homeFront(ctx, V, t);
  }
  feeler(ctx, V, t);
  foot(ctx, 0.35);
  void q;
}
/** The house from outside: a dark wall, a mat, the front door swings open on "let" */
function homeFront(ctx, V, t) {
  const { door, lintel, half } = HOME, z = -half, q = Q05();
  if (V.z > z) return;
  const dark = (a, b, y0, y1) => face(ctx, V, [[a, y0, z], [b, y0, z], [b, y1, z], [a, y1, z]], [[0, 2.8, z], [0, 0, z], '#0e0b2e', '#2c2154'], [[[a, 1, z], [a + 1.4, 1, z], '#7b4d78', 0.35]]);
  dark(-4.5, door[0], 0, 3.4); dark(door[1], 4.5, 0, 3.4); dark(door[0], door[1], lintel, 3.4);
  face(ctx, V, [[-5, 0, -4], [5, 0, -4], [5, 0, z], [-5, 0, z]], [[0, 0, z], [0, 0, -2], '#2a1f54', '#100c30']);
  const open = E.sio(seg(t, q.r - 0.52, q.robot + 0.1)); // its light already stands in the dark of the fold we come out of
  // light falls out of the door
  face(ctx, V, [[door[0], 0, z], [door[1], 0, z], [door[1] + 0.8 * open, 0, -1.6], [lerp(door[1], door[0], open) + 0.1, 0, -1.6]], rgba('#ffc98c', 0.75 * open));
  face(ctx, V, [[-0.6, 0, -0.75], [0.5, 0, -0.75], [0.5, 0, -0.28], [-0.6, 0, -0.28]], '#3d2a5c', [[[-0.6, 0, -0.5], [0.4, 0, -0.5], '#d99a86', 0.5]]);
  const a = open * 1.75, w = door[1] - door[0]; // the leaf turns inwards on its left hinge
  const leaf = (u, y) => [door[0] + Math.cos(a) * w * u, y, z + Math.sin(a) * w * u];
  if (open < 0.995 || V.z < 0) face(ctx, V, [leaf(0, 0), leaf(1, 0), leaf(1, lintel), leaf(0, lintel)], '#4a2f66', [[leaf(1, 1), leaf(0.3, 1), '#ffb98a', 0.55 * open]], () => {
    for (const [y0, y1] of [[0.2, 0.95], [1.1, 1.95]]) face(ctx, V, [leaf(0.16, y0), leaf(0.84, y0), leaf(0.84, y1), leaf(0.16, y1)], '#3b2558');
    const n = V.p(...leaf(0.92, 1.02)); if (n[3] > 0.2) fill(ctx, circ(n[0], n[1], 0.028 * n[2]), '#ffd08a');
  });
}
const BLOCKS05 = [[-0.5, 5.3, 0.14, '#d98a3c'], [0.62, 5, 0.16, '#3f5fae'], [0.78, 5.6, 0.13, '#c0604f'], [-0.75, 6.1, 0.15, '#5a8f8a'], [0.45, 5.45, 0.1, '#e0b04a'], [-0.28, 5.65, 0.11, '#7a5aa8']];
function toys(ctx, V) {
  for (const [x, z, s, c] of [...BLOCKS05].sort((a, b) => b[1] - a[1])) if (V.z < z - 0.2) box3(ctx, V, [x, x + s, 0, s, z, z + s], { left: mixc(c, '#fff0c0', 0.55), front: mixc(c, '#1a1245', 0.45), right: mixc(c, '#0d0a2c', 0.7), top: mixc(c, '#ffd79c', 0.25) });
  basket(ctx, V, 0.02, TOYZ);
}
/** The gripper ahead of us, a dark shape with a small cyan light. It searches in long, calm sweeps: door, shoes, cat, umbrella, basket */
const SEARCH = [[-0.4, 0.05, 1.15], [0.1, -0.05, 0.7], [0.8, -0.5, 0.16], [1.7, 0.42, 0.28], [4.9, -0.74, 0.5], [TOYZ, 0.02, 0.3]]; // how deep it reaches, x, y
function feeler(ctx, V, t) {
  const q = Q05(), z = V.z;
  const far = Math.max(Math.min(z + 2.3, TOYZ), z + 0.8), i = clamp(SEARCH.findLastIndex((p) => p[0] <= far), 0, SEARCH.length - 2), [A, B] = [SEARCH[i], SEARCH[i + 1]], w = E.sio(seg(far, A[0], B[0]));
  const a = V.p(lerp(A[1], B[1], w), lerp(A[2], B[2], w), far);
  const out = E.inQ(seg(t, q.next - 0.5, q.next - 0.05));
  const G = [1330 + 60 * sway(t, 1, 0.8) - 30 * (1 - Math.cos(Math.PI * z)), 350 + 26 * sway(t, 2, 1.1) - 560 * out], s = 1.02;
  const aim = Math.atan2(a[0] - G[0], a[1] - G[1]);
  const r = clamp(-aim * 0.55, -0.55, 0.85);
  const eyeAt = xf([[0, -252]], { x: G[0], y: G[1], s, r })[0];
  const R = clamp(a[2] * 0.42, 90, 330), beam = 1 - out;
  L.feelLight(ctx, eyeAt, [a[0], a[1]], R, { a: beam, sy: 0.72 });
  L.gripper(ctx, G[0], G[1], s, t, { r, open: 0.45 + 0.25 * sway(t, 3, 1.4), m: DARKGRIP, light: [-1, 0.1], arm: [G[0] + 330, G[1] - 900], think: 1, w0: 60, w1: 110 });
}
const DARKGRIP = { shell: { fill: '#2b2760', lit: '#ffc894', shade: '#0d0b2f', rim: '#ffe2b0' }, dark: { fill: '#14113c', lit: '#4c4a92', shade: '#07061f' }, pad: '#07061f' };
shot({ id: '3.05', draw: homes, out: { k: 'cut' } });

// =====================================================================================================================
// 3.06  Three jobs, three places: out of the toy basket · on the laundry table by the window, where a towel is folded · at the bed the sheet comes down on.
// One place takes over from the other behind a thing that passes the lens: the last brick falls by, then the pile of towels goes by, then we look down the bedspread to the floor
// =====================================================================================================================
const Q06 = times('3.06', (S) => ({
  r: S.r('3.06'), toys: S.w('toys'), away: S.w('away'), fold: S.w('fold'), towels: S.w('towels'), make: S.w('make'), bed: S.w('bed'), bedE: S.we('bed'), next: S.r('3.07'),
}));
const SUN06 = [-1, 0.32, -0.2];
const TOYS = { amber: { fill: '#c8743a', lit: '#ffd38c', shade: '#4a2146' }, blue: { fill: '#3b56a4', lit: '#a9c0f0', shade: '#1a1d54' }, plum: { fill: '#75509a', lit: '#dcb4e4', shade: '#2d1c57' }, teal: { fill: '#2f7480', lit: '#a5dccb', shade: '#142a56' }, cream: { fill: '#dba987', lit: '#fff0c8', shade: '#7a4a78' } };
const inset = (q, k) => { const m = [0, 1, 2].map((a) => (q[0][a] + q[2][a]) / 2); return q.map((p) => p.map((v, a) => lerp(m[a], v, k))); };
/** A toy block with a frame and a shape on every side */
function toyBlock(ctx, V, at, half, turn, m) {
  solidBox3(ctx, V, L.boxCorners(at, [half, half, half], turn), m, (side, q, colour) => {
    face(ctx, V, inset(q, 0.8), mixc(colour, m.shade, 0.32));
    face(ctx, V, inset(q, 0.68), mixc(colour, m.lit, 0.16));
    if (side % 2) face(ctx, V, inset(q, 0.42).map((p, i, all) => p.map((v, a) => (v + all[(i + 1) % 4][a]) / 2)), mixc(colour, m.lit, 0.55));
    else face(ctx, V, inset(q, 0.34), mixc(colour, m.shade, 0.5));
  });
}
const solidBox3 = (ctx, V, corners, m, on) => L.solidBox(ctx, V, corners, m, SUN06, { grain: 0.42, on });

/** Looking up out of the basket. The wall is woven, the sun reaches only its right side */
const weave = () => plate('3.06 weave', 2300, 1400, (x) => {
  x.translate(1150, 640);
  const rows = 13, cols = 46, R = (j) => 372 * 1.155 ** j;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const [a, b] = [(i / cols) * TAU, ((i + 1) / cols) * TAU], on = (i + j) % 2, mid = (a + b) / 2;
    const sun = clamp(Math.cos(mid - 0.35) * 1.25 - 0.1) * clamp(1.15 - j * 0.13), base = mixc('#2b1540', '#6b3b46', clamp(0.85 - j * 0.08));
    const q = [[a, R(j)], [b, R(j)], [b, R(j + 1)], [a, R(j + 1)]].map(([w, r]) => [Math.cos(w) * r, Math.sin(w) * r * 0.93]);
    fill(x, poly(q), on ? mixc(base, '#1b0d36', 0.55) : base);
    if (!on || sun > 0.5) clipTo(x, poly(q), () => speck(x, ...q[3], ...q[0], on ? '#a45c48' : '#ffc583', sun * (on ? 0.5 : 0.95)));
    line(x, [q[0], q[3]], '#12082a', 2.5, { a: 0.6 });
  }
  for (const [r, w, c] of [[372, 26, '#7a4648'], [360, 12, '#ffd9a0']]) { x.save(); x.scale(1, 0.93); x.strokeStyle = c; x.lineWidth = w; x.beginPath(); if (w > 20) x.arc(0, 0, r, 0, 7); else x.arc(0, 0, r, -1.1, 1.75); x.stroke(); x.restore(); }
});
/** Looking down into the basket and looking up out of it is the same woven ring round a bright middle: that is the way from 3.05 into 3.06. light: what fills the middle */
function basketRing(ctx, x, y, z, light) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(z, z);
  clipTo(ctx, ell(0, 0, 373, 347), light);
  ctx.restore();
  ctx.drawImage(weave(), x - 1150 * z, y - 640 * z, 2300 * z, 1400 * z);
}
/** The bottom of the basket in the cyan light */
const litBottom = (ctx, a) => { ctx.fillStyle = '#150b30'; ctx.fillRect(-400, -400, 800, 800); wash(ctx, 0, 0, 430, '#2f9fcb', 0.9 * a, { core: 0.6 }); grainLight(ctx, 0, 0, 400, '#8ceaf9', 0.9 * a, { pow: 0.8, op: 'lighter' }); };
const DROPS = [ // when it leaves the gripper (seconds after the row starts), where it lands, size, material, spin
  [0.02, -0.21, -0.08, 0.062, 'blue', [1.7, 1, 0.5]], [0.24, 0.2, 0.12, 0.066, 'cream', [1.1, -1.6, 0.8]], [0.46, -0.12, 0.05, 0.068, 'amber', [-1.5, 1.3, 0.6]],
];
const INSIDE = [960, 470];
function fromBasket(ctx, t) {
  const q = Q06(), z = 1 + 0.13 * E.io(seg(t, q.r - 0.02, q.away + 0.4)), dawn = E.sio(seg(t, q.r - 0.04, q.r + 0.24));
  const [cx, cy] = [INSIDE[0] + 16 * Math.sin((t - q.r) * 1.6), INSIDE[1]];
  ground(ctx, '#150b30');
  // the room above: a warm ceiling with the light of the window on it
  basketRing(ctx, cx, cy, z, () => {
    ctx.fillStyle = grad(ctx, -372, -200, 372, 240, [0, '#f0ae8a'], [0.5, '#b86b80'], [1, '#5e3a7c']);
    ctx.fillRect(-400, -400, 800, 800);
    const dx = 26 * (t - q.r);
    for (const [a, b] of [[-270, -128], [-110, 32]]) for (const [c, d] of [[-330, -150], [-132, 48]]) fill(ctx, poly([[a - c * 0.25 + dx, c], [b - c * 0.25 + dx, c], [b - d * 0.25 + dx, d], [a - d * 0.25 + dx, d]]), '#ffe2a6');
    speck(ctx, 372, 200, -100, -60, '#3a2167', 0.8);
    if (dawn < 1) { ctx.save(); ctx.globalAlpha *= 1 - dawn; litBottom(ctx, 1); ctx.restore(); }
    // the gripper reaches over the rim and lets go of one block after the other
    const g = q.r - 0.05, last = DROPS.reduce((n, d) => (t > g + d[0] ? n + 1 : n), 0), beat = DROPS[Math.min(last, DROPS.length - 1)][0] + g;
    const G = [118 + 22 * sway(t, 4, 2) + 200 * (1 - dawn), -30 - 26 * sway(t, 1, 3) - 330 * E.in(seg(t, q.away - 0.1, q.away + 0.3))];
    L.gripper(ctx, G[0], G[1], 0.94, t, { r: 0.5, open: 0.2 + 0.7 * Math.exp(-(((t - beat) / 0.07) ** 2)), m: DARKGRIP, light: [-1, 0.2], arm: [G[0] + 560, G[1] - 1000], think: 1 });
  });
  const V = view({ x: 0, y: 0, z: 0, pitch: -Math.PI / 2, F: 880 * z, cx, cy, near: 0.02 });
  for (const [t0, X, Z, half, m, w] of DROPS) {
    const fall = seg(t, q.r - 0.05 + t0, q.r + t0 + 0.62); if (fall <= 0 || fall >= 1) continue;
    const free = E.outQ(seg(t, q.r - 0.05 + t0, q.r + 0.11 + t0)); // out of the fingers: small at first, not there at a stroke
    toyBlock(ctx, V, [lerp(0.11, X, fall), lerp(0.92, half * 0.2 - 0.02, E.inQ(fall)), lerp(0.02, Z, fall)], half * lerp(0.2, 1, free), w.map((v) => v * (1 - fall * 0.4)), TOYS[m]);
  }
}
/** The last toy, a long brick, falls right past the lens. fall 0 … 1. Above the line through its middle [y on the left, y on the right] one is already in the next place */
const BRICK = () => { const q = Q06(); return [q.away + 0.04, q.away + 0.86]; };
const brickAt = (fall) => ({ V: view({ x: 0, y: 0, z: 0, F: 1150 }), roll: lerp(0.17, 0.04, fall), at: [0.02, lerp(0.93, -0.86, fall ** 1.12), 1.12] });
const brickLine = (fall) => { const { V, roll, at } = brickAt(fall), m = V.p(...at), k = Math.tan(roll); return [m[1] + (m[0] + 100) * k, m[1] - (2020 - m[0]) * k]; };
function longBrick(ctx, fall) {
  const { V, roll, at } = brickAt(fall);
  L.solidBox(ctx, V, L.boxCorners(at, [1.06, 0.18, 0.2], [lerp(0.22, -0.2, fall), 0.05, roll]), TOYS.teal, SUN06, { grain: 0.42, on: (side, q, colour) => {
    const len = (a, b) => Math.hypot(...a.map((v, i) => v - b[i])), w = len(q[0], q[1]), h = len(q[1], q[2]), pt = (u, v) => [0, 1, 2].map((k) => lerp(lerp(q[0][k], q[1][k], u / w), lerp(q[3][k], q[2][k], u / w), v / h)), ring = (m) => [pt(m, m), pt(w - m, m), pt(w - m, h - m), pt(m, h - m)];
    face(ctx, V, ring(0.05), mixc(colour, TOYS.teal.shade, 0.34)); face(ctx, V, ring(0.075), mixc(colour, TOYS.teal.lit, 0.14)); if (Math.min(w, h) < 0.4 && Math.max(w, h) < 0.8) return;
    const wide = w > h, n = 4; for (let i = 0; i < n; i++) { const c = ((i + 0.5) / n) * Math.max(w, h), m = Math.min(w, h) / 2, r = m * 0.44, P1 = (a, b) => (wide ? pt(c + a, m + b) : pt(m + b, c + a)); face(ctx, V, i % 2 ? [P1(-r, 0), P1(0, -r), P1(r, 0), P1(0, r)] : Array.from({ length: 20 }, (_, j) => P1(r * 0.8 * Math.cos((j * TAU) / 20), r * 0.8 * Math.sin((j * TAU) / 20))), mixc(colour, i % 2 ? '#ffd9a0' : TOYS.teal.lit, 0.6)); }
  } });
}

/** A towel in space: near = the part that lies, u 0 → 1 lays the right half over it. Cream terry with the blue border of 3.04 */
const TERRY = { fill: '#c98f86', lit: '#ffe6b9', shade: '#5b3a78' };
function towelFold(ctx, V, t, u, o = {}) {
  const { w = 0.78, d = 1.2, thick = 0.04, n = 34 } = o;
  const flat = (x0, x1, y) => [[x0, y, 0], [x1, y, 0], [x1, y, d], [x0, y, d]];
  const band = (a, b, colour) => face(ctx, V, [[a, thick + 0.001, 0], [b, thick + 0.001, 0], [b, thick + 0.001, d], [a, thick + 0.001, d]], colour);
  const grainy = [[[-w, thick, d * 0.5], [w * 0.5, thick, d * 0.2], '#ffe9bf', 0.85], [[w, thick, 0], [w * 0.1, thick, 0.5], '#6a4283', 0.5]];
  // the way of the free half: its end is pulled first, the fold follows
  const turnAt = (s) => Math.PI * E.sio(clamp(u * 1.75 - 0.75 * (1 - s)));
  const way = [[0, thick]];
  for (let i = 0; i < n; i++) { const a = turnAt((i + 0.5) / n), [x, y] = way.at(-1); way.push([x + (w / n) * Math.cos(a), Math.max(thick * (u > 0.9 ? 1.9 : 1), y + (w / n) * Math.sin(a) * 0.96)]); }
  // the towel throws its shadow to the right
  const far = Math.max(0.12, ...way.map(([x, y]) => x + 1.7 * y)); face(ctx, V, [[-w + 0.05, 0.001, -0.02], [far, 0.001, -0.02], [far + 0.03, 0.001, d], [-w, 0.001, d]], 'rgba(28,10,62,.5)');
  face(ctx, V, flat(-w, 0, thick), '#dba48f', grainy);
  face(ctx, V, [[-w, 0, 0], [0, 0, 0], [0, thick, 0], [-w, thick, 0]], '#8a5a80');
  band(-w + 0.1, -w + 0.2, '#3d57a6'); band(-w + 0.075, -w + 0.085, '#c8743a'); band(-w + 0.215, -w + 0.225, '#c8743a');
  // what the lifted half hides from the sun
  const top = Math.max(...way.map((p) => p[1]));
  if (u > 0.02 && u < 0.98) { const reach = Math.min(...way.map(([x]) => x)); face(ctx, V, [[Math.min(0, reach), thick + 0.002, 0], [0.02, thick + 0.002, 0], [0.02, thick + 0.002, d], [Math.min(0, reach), thick + 0.002, d]], rgba('#3a2166', 0.55 * clamp(top * 3))); }
  for (let i = 0; i < n; i++) {
    const [a, b] = [way[i], way[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
    // the side we see: outside while it lies, the lit back when it comes over
    const upside = ny < 0, tone = upside ? [-nx, -ny] : [nx, ny], sun = tone[0] * -0.94 + tone[1] * 0.62;
    const s = (i + 0.5) / n, thin = u > 0.03 && u < 0.97 ? clamp(0.55 - Math.abs(ny)) : 0;
    let colour = sun > 0 ? mixc(TERRY.fill, TERRY.lit, clamp(sun * 1.15 + 0.1)) : mixc(TERRY.fill, TERRY.shade, clamp(-sun * 1.2 + 0.1));
    colour = mixc(colour, '#ffbf82', thin * 0.7);
    if (s > 0.78 && s < 0.89) colour = mixc(colour, '#2f47a0', 0.86);
    else if ((s > 0.745 && s < 0.765) || (s > 0.905 && s < 0.925)) colour = mixc(colour, '#c86a34', 0.8);
    face(ctx, V, [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], d], [a[0], a[1], d]], colour);
  }
  // one coat of stipple over the whole flap, dark towards the fold
  const near = way.map(([x, y]) => V.p(x, y, 0)), farE = way.map(([x, y]) => V.p(x, y, d)).reverse();
  clipTo(ctx, poly([...near, ...farE]), () => { const [a, b] = [near[2], near.at(-1)]; speck(ctx, a[0], a[1], b[0], b[1], '#6a3f84', 0.6 - 0.35 * u); const c = farE[4]; speck(ctx, c[0], c[1], near[n >> 1][0], near[n >> 1][1], '#fff1cd', 0.45); });
  // when it lies, its fold is a soft roll
  if (u > 0.8) { const a = E.sio(seg(u, 0.8, 1)), r = thick * 0.95, at = (i) => { const w = -Math.PI / 2 + (i / 6) * Math.PI; return [r * 0.95 * Math.cos(w) * a, r + r * Math.sin(w)]; }; for (let i = 0; i < 6; i++) { const [p, q] = [at(i), at(i + 1)]; face(ctx, V, [[p[0], p[1], 0], [q[0], q[1], 0], [q[0], q[1], d], [p[0], p[1], d]], mixc('#7a4a80', '#f0d0b4', (i + 0.5) / 6)); } face(ctx, V, [[-0.01, 0, 0], ...Array.from({ length: 7 }, (_, i) => [...at(i), 0]), [-0.01, 2 * r, 0]], '#8a5a80'); }
  return { end: [...way.at(-1)], way };
}
// ---------- the laundry room: table by the window, the pile that is done in front, the basket with all the rest behind ----------
const LAUNDRY = { x0: -1.5, x1: 1.75, z0: -0.3, z1: 1.35, wall: 4.4, floor: -0.86 };
const PASS = () => { const q = Q06(); return [q.make - 0.68, q.make + 0.48]; }; // the camera goes on to the right, past the pile of towels into the bedroom
const passAt = (t) => { const [a, b] = PASS(); return E.sio(seg(t, a, b)); };
const towelView = (t) => {
  const q = Q06(), a = E.sio(seg(t, q.away + 0.2, q.make)), near = 1 - E.outC(seg(t, q.away + 0.4, q.away + 1.2));
  return view({ x: lerp(0.34, 0.2, a) + 0.1 * near + 1.86 * passAt(t), y: lerp(0.62, 0.55, a) + 0.1 * near, z: lerp(-1.12, -1.02, a) - 0.12 * near, pitch: lerp(0.2, 0.17, a) + 0.05 * near, yaw: lerp(-0.02, 0.02, a), F: 1180, cy: 540, roll: 0.012 * near });
};
function laundryRoom(ctx, V, t) {
  const { x0, x1, z0, z1, wall: W, floor: F } = LAUNDRY, w = [-1.95, 0.02, 0.12, 2.35], P0 = (x, y) => [x, y, W];
  // the wall and the bright window in it: a hill, a tree, the sun that is just up
  L.face(ctx, V, [P0(-8, F), P0(8, F), P0(8, 5), P0(-8, 5)], [P0(-1.6, 1.4), P0(3.4, 0.6), '#a8627f', '#5a3a78', '#33246a'], [[P0(0.1, 1.2), P0(2.4, 0.8), '#f0a583', 0.6]]);
  const frame = V.cut([P0(w[0], w[2]), P0(w[1], w[2]), P0(w[1], w[3]), P0(w[0], w[3])]).map((p) => p.slice(0, 2)); if (frame.length > 2) clipTo(ctx, poly(frame), () => {
    const a = V.p(-1, 2.35, W), b = V.p(-1, 0.12, W), k = b[2], sx = V.p(-1.42, 0, W)[0], hy = V.p(0, 0.62, W)[1]; ctx.fillStyle = grad(ctx, 0, a[1], 0, b[1], [0, '#f3a98a'], [0.6, '#ffd79a'], [1, '#fff0c4']); ctx.fillRect(Math.min(...frame.map((p) => p[0])) - 20, a[1] - 60, 2 * k + 160, b[1] - a[1] + 120);
    glow(ctx, sx, hy - 0.14 * k, 0.9 * k, '#fff6d8', 0.9); fill(ctx, circ(sx, hy - 0.16 * k, 0.15 * k), '#fffbe8');
    const hill = (y, amp, col, s0) => fill(ctx, poly([...Array.from({ length: 15 }, (_, i) => [sx + (i - 5) * 0.3 * k, y + amp * k * Math.sin(i * 0.9 + s0)]), [sx + 3.4 * k, y + 2 * k], [sx - 1.6 * k, y + 2 * k]]), col); hill(hy, 0.05, '#d98f86', 0.5); hill(hy + 0.17 * k, 0.04, '#8f5a86', 2);
  });
  for (const [a, b, c, d] of [[w[0] - 0.07, w[0], w[2] - 0.07, w[3] + 0.07], [w[1], w[1] + 0.07, w[2] - 0.07, w[3] + 0.07], [w[0], w[1], w[3], w[3] + 0.07], [w[0] - 0.12, w[1] + 0.12, w[2] - 0.13, w[2] - 0.03], [(w[0] + w[1]) / 2 - 0.03, (w[0] + w[1]) / 2 + 0.03, w[2], w[3]], [w[0], w[1], 1.3, 1.36]]) L.face(ctx, V, [P0(a, c), P0(b, c), P0(b, d), P0(a, d)], '#4a2c62');
  // a curtain breathes at its right side, the sun stands in its folds
  const cur = Array.from({ length: 8 }, (_, i) => { const x = 0.0 + i * 0.105, s = 0.035 * Math.sin(t * 1.3 + i * 0.7); return [V.p(x - 0.06 * i / 7, 2.5, W - 0.08).slice(0, 2), V.p(x + s + 0.05, -0.05 + 0.02 * Math.sin(i * 1.9), W - 0.08).slice(0, 2)]; });
  for (let i = 0; i < 7; i++) fill(ctx, poly([cur[i][0], cur[i + 1][0], cur[i + 1][1], cur[i][1]]), mixc(i % 2 ? '#f0b48e' : '#ffdcab', '#8a5a88', i / 9));
  // the basket with all that still waits
  const B = V.p(1.72, -0.12, 2.75), k = B[2]; if (B[3] > 0.3) { const u = 0.55 * k; solid(ctx, poly([[B[0] - u, B[1]], [B[0] + u, B[1]], [B[0] + 0.82 * u, B[1] + 1.4 * u], [B[0] - 0.82 * u, B[1] + 1.4 * u]]), { fill: '#6b3b50', light: [-1, -0.2], lit: '#e8a070', litW: 0.3 * u, shade: '#2a1746', shadeW: 0.7 * u, inside: () => { for (let j = 0; j < 9; j++) line(ctx, [[B[0] - u, B[1] + j * 0.16 * u + 5], [B[0] + u, B[1] + j * 0.16 * u + 5]], '#2f1a48', 0.03 * u, { a: 0.7 }); } });
    for (const [dx, dy, rx, ry, m, tilt] of [[-0.62, -0.1, 0.5, 0.34, ['#8f7fbe', '#ddd0f4', '#43357a'], -0.3], [0.55, -0.16, 0.56, 0.4, ['#5e93a0', '#c6e8dc', '#254a6c'], 0.35], [-0.05, -0.36, 0.66, 0.42, ['#e3a58c', '#fff0cb', '#7a4a78'], -0.05]]) { const c = [B[0] + dx * u, B[1] + dy * u], sh = blob(Array.from({ length: 11 }, (_, i) => { const a = (i * TAU) / 11, r = 1 + 0.14 * Math.sin(i * 2.7 + dx * 9); return [c[0] + Math.cos(a) * rx * u * r, c[1] + Math.sin(a) * ry * u * r]; }), 0.9); solid(ctx, sh, { fill: m[0], light: [-1, -0.55], lit: m[1], litW: 0.22 * u, shade: m[2], shadeW: 0.3 * u, inside: () => { for (const s of [-0.3, 0.12, 0.5]) line(ctx, curveOpen([[c[0] + (s - 0.3) * rx * u, c[1] - 0.5 * ry * u], [c[0] + (s + tilt * 0.3) * rx * u, c[1]], [c[0] + (s + 0.2) * rx * u, c[1] + 0.8 * ry * u]], 10), m[2], 0.035 * u, { a: 0.55 }); } }); }
    solid(ctx, rrect(B[0] - 1.06 * u, B[1] - 0.04 * u, 2.12 * u, 0.15 * u, 0.07 * u), { fill: '#8a4f52', light: [-1, -0.8], lit: '#ffd09a', litW: 0.06 * u, shade: '#33204e', shadeW: 0.1 * u }); }
  // the table: warm wood, the panes of the side window lie across it
  L.face(ctx, V, [[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]], [[x0, 0, 0.5], [x1, 0, 0.3], '#a8647a', '#6b4080', '#3a2866'], [[[x0, 0, 0.8], [0.1, 0, 0.5], '#ffbf8c', 0.55]], () => {
    L.floorPanes(ctx, V, { x: -2.6, z0: -0.25, z1: 1.1, y0: 0.5, y1: 1.62, sun: [0.9, -0.42, 0.06], n: 2, m: 2, bar: 0.07, floor: 0 }, '#ffcf96', 0.85, [[[x0, 0, 0.5], [1.2, 0, 0.4], '#fff0c4', 0.5]]);
    for (let i = 1; i < 5; i++) { const z = lerp(z0, z1, i / 5), l = V.cut([[x0, 0, z], [x1, 0, z], [x1, 0, z + 0.008], [x0, 0, z + 0.008]]); if (l.length > 2) fill(ctx, poly(l.map((p) => p.slice(0, 2))), 'rgba(50,20,70,.45)'); }
  });
  L.face(ctx, V, [[x0, -0.07, z0], [x1, -0.07, z0], [x1, 0, z0], [x0, 0, z0]], [[x0, 0, z0], [x1, 0, z0], '#e09a7c', '#7a4a78', '#3a2866']);
}
function closeTowel(ctx, t) {
  const q = Q06(), V = towelView(t), u = seg(t, q.fold - 0.12, q.towels + 0.22);
  ground(ctx, '#2a1a58'); laundryRoom(ctx, V, t);
  const f = towelFold(ctx, V, t, u, { w: 0.6, d: 0.86, thick: 0.035 });
  // the gripper leads the free end over
  const up = E.sio(seg(t, q.towels + 0.24, q.towels + 0.6)), hold = V.p(f.end[0] - 0.02, f.end[1], 0.3), s = clamp(hold[2] / 1050, 0.4, 1.5);
  L.gripper(ctx, hold[0] + 60 * up, hold[1] + 8 - 420 * up, s, t, { r: lerp(0.55, -0.35, E.io(u)), open: 0.05 + 0.6 * E.out(seg(t, q.towels + 0.18, q.towels + 0.3)), m: DARKGRIP, light: [-1, 0.1], arm: [hold[0] + 420 - 420 * u, hold[1] - 1200], think: 1 });
}
/** What is done already towers before us, dark against the window: every towel is two soft rolls, its left end stands in the sun */
const PILE = { x: 1.06, z: -0.12, w: 0.24, d: 0.155, r: 0.0245, n: 13 };
function donePile(ctx, V) {
  const { x, z, w, d, r, n } = PILE, near = z - d, deep = z + d; if (V.p(x, 0.5, near)[3] < 0.1) return;
  for (let i = 0; i < n; i++) {
    const hue = L.CLOTH36[['cream', 'teal', 'rose', 'cream', 'lilac', 'rose', 'teal'][i % 7]], j = 0.018 * Math.sin(i * 2.3), long = 0.016 * Math.sin(i * 4.1);
    for (const f of [0, 1]) {
      const y = (i * 2 + f + 0.5) * 2 * r, x0 = x - w + j - long + r, x1 = x + w + j + long - r, P1 = (X, Z) => V.p(X, y, Z), roll = (a, b, col, hi) => { const s0 = limb([a.slice(0, 2), b.slice(0, 2)], [r * a[2] * 1.04, r * b[2] * 1.04], { n: 7 }); fill(ctx, s0, col); const k = 0.52 * r; line(ctx, [[a[0], a[1] - k * a[2]], [b[0], b[1] - k * b[2]]], hi, 0.34 * r * b[2], { a: 0.75 }); };
      const lit = mixc(hue[0], '#ffc48e', 0.25), low = (c, a) => mixc(c, '#241651', a);
      if (V.x < x0) roll(P1(x0, deep - r), P1(x0, near + r), low(mixc(hue[1], '#ffb488', 0.2), 0.18 + 0.1 * f), lit); // its end towards the window
      if (V.x > x1) roll(P1(x1, deep - r), P1(x1, near + r), low(hue[2], 0.72), low(hue[1], 0.6));
      roll(P1(x0, near + r), P1(x1, near + r), low(hue[1], 0.5 + 0.07 * f), low(hue[0], 0.36)); // the long side towards us lies in the shade
    }
    // a dark crease between two towels
    const c = [V.p(x - w + j, (i + 1) * 4 * r, near + r), V.p(x + w + j, (i + 1) * 4 * r, near + r)]; line(ctx, c.map((v) => v.slice(0, 2)), '#1c1148', 0.36 * r * c[0][2], { a: 0.6 });
  }
  const a = V.p(x + w, 0.4, near), b = V.p(x - w, 0.5, near), box = [V.p(x - w, 1.4, near), V.p(x + w, 1.4, near), V.p(x + w, -0.05, near), V.p(x - w, -0.05, near)].map((v) => v.slice(0, 2)); clipTo(ctx, poly(box), () => speck(ctx, a[0], a[1], lerp(a[0], b[0], 0.75), b[1], '#1b1148', 0.8));
}

// ---------- the bed, from its long side: headboard and pillow on the left, the window behind it. The gripper pulls the sheet up by its middle and lets it come down ----------
const BED06 = { top: 0.5, x0: -1.1, x1: 1.12, z1: 1.42, from: -0.5 }, SUN06B = (() => { const v = [-0.62, 0.5, 0.42], l = Math.hypot(...v); return v.map((a) => a / l); })();
const LINEN06 = ['#33286e', '#5a4a98', '#8c78b8', '#c4a0c0', '#ecc0a8', '#ffe0b0', '#fff4d6'];
const bedView = (t) => { const q = Q06(), p = passAt(t), a = E.sio(seg(t, q.make, q.next + 0.2)); return view({ x: lerp(-1.75, 0.02, p) + 0.06 * a, y: lerp(0.98, 1.0, a), z: lerp(-1.5, -1.44, a), pitch: 0.13, yaw: 0, F: 1120, cy: 540 }); };
/** How the sheet hangs: pulled up by the middle, let go on "bed", the air under it holds it for a moment, then it lies */
const sheetAir = (t) => { const q = Q06(), up = 0.56 + 0.3 * E.sio(seg(t, q.make - 0.1, q.make + 0.32)), go = seg(t, q.bed - 0.06, q.bedE - 0.02); return { tent: up * (1 - E.io(go)), puff: 0.2 * Math.sin(Math.PI * clamp(go * 0.92 + 0.02) ** 0.8) * (go > 0 ? 1 : 0), calm: E.sio(seg(t, q.bed + 0.1, q.bedE + 0.24)), let: E.out(seg(t, q.bed - 0.1, q.bed + 0.04)) }; };
function makeBed(ctx, t) {
  const q = Q06(), V = bedView(t), { tent, puff, calm, let: loose } = sheetAir(t), { top: Y, x0, x1, z1, from } = BED06, W = 3.1, P0 = (x, y) => [x, y, W], hold = [0.3, 0.66];
  ground(ctx, '#2c2a6c');
  // the wall lies in blue morning shade, the sun stands low in the window
  face(ctx, V, [P0(-9, -1), P0(8, -1), P0(8, 5), P0(-9, 5)], [P0(-1.4, 1.4), P0(3.6, 0.8), '#6a62ae', '#423f8c', '#26225e'], [[P0(-1.5, 1.5), P0(1.3, 1.1), '#e8a59a', 0.55], [P0(-0.5, -0.4), P0(-0.4, 1.0), '#211c56', 0.7]]);
  const w = [-1.75, 0.35, 0.62, 2.75], frame = V.cut([P0(w[0], w[2]), P0(w[1], w[2]), P0(w[1], w[3]), P0(w[0], w[3])]).map((p) => p.slice(0, 2));
  if (frame.length > 2) clipTo(ctx, poly(frame), () => { const a = V.p(-1, w[3], W), b = V.p(-1, w[2], W), k = b[2], sx = V.p(-0.95, 0, W)[0], hy = V.p(0, 1.02, W)[1]; ctx.fillStyle = grad(ctx, 0, a[1], 0, b[1], [0, '#f2a58c'], [0.55, '#ffd296'], [1, '#fff0c4']); ctx.fillRect(Math.min(...frame.map((p) => p[0])) - 20, a[1] - 60, 2.4 * k + 60, b[1] - a[1] + 120); glow(ctx, sx, hy - 0.2 * k, 0.8 * k, '#fff6d8', 0.9); fill(ctx, circ(sx, hy - 0.2 * k, 0.15 * k), '#fffbe8'); fill(ctx, poly([...Array.from({ length: 13 }, (_, i) => [sx + (i - 5) * 0.28 * k, hy + 0.05 * k * Math.sin(i * 1.1 + 2)]), [sx + 3 * k, hy + 2 * k], [sx - 2 * k, hy + 2 * k]]), '#d98f8c'); });
  for (const [a, b, c, d] of [[w[0] - 0.08, w[0], w[2] - 0.08, w[3] + 0.08], [w[1], w[1] + 0.08, w[2] - 0.08, w[3] + 0.08], [w[0], w[1], w[3], w[3] + 0.08], [w[0] - 0.14, w[1] + 0.14, w[2] - 0.14, w[2] - 0.03], [(w[0] + w[1]) / 2 - 0.035, (w[0] + w[1]) / 2 + 0.035, w[2], w[3]], [w[0], w[1], 1.62, 1.69]]) face(ctx, V, [P0(a, c), P0(b, c), P0(b, d), P0(a, d)], '#3a3078');
  // a lamp hangs beside it, its shade catches the sun on the left
  { const l = V.p(1.75, 1.72, 2.2), k = l[2]; line(ctx, [[l[0], -40], [l[0], l[1]]], '#1c1850', 0.018 * k); solid(ctx, poly([[l[0] - 0.11 * k, l[1] - 0.02 * k], [l[0] + 0.11 * k, l[1] - 0.02 * k], [l[0] + 0.3 * k, l[1] + 0.27 * k], [l[0] - 0.3 * k, l[1] + 0.27 * k]]), { fill: '#7a4c84', light: [-1, -0.2], lit: '#ffc792', litW: 0.12 * k, shade: '#2e2060', shadeW: 0.26 * k }); }
  // headboard, mattress, pillow
  const wood = { fill: '#7d4a5c', lit: '#ffcf98', shade: '#33204e' }, box = (a, half, m, o = {}) => L.solidBox(ctx, V, L.boxCorners(a, half, [0, 0, 0]), m, SUN06B, { grain: 0.45, ...o });
  const panel = (m) => ({ on: (side, q, colour) => { const d = (a, b) => Math.hypot(...a.map((v, i) => v - b[i])), w = d(q[0], q[1]), g = d(q[1], q[2]); if (Math.min(w, g) < 0.3) return; const pt = (u, v) => [0, 1, 2].map((k) => lerp(lerp(q[0][k], q[1][k], u), lerp(q[3][k], q[2][k], u), v)), a = 0.09 / w, b = 0.09 / g; face(ctx, V, [pt(a, b), pt(1 - a, b), pt(1 - a, 1 - b), pt(a, 1 - b)], mixc(colour, m, 0.3)); } });
  box([x1 + 0.05, 0.4, z1 / 2], [0.045, 0.4, z1 / 2 + 0.05], wood, panel('#3a2050')); box([x0 - 0.05, 0.5, z1 / 2], [0.05, 0.5, z1 / 2 + 0.05], { fill: '#8c5668', lit: '#ffcf98', shade: '#4b2f66' }, panel('#a87088'));
  box([(x0 + x1) / 2, Y - 0.16, z1 / 2], [(x1 - x0) / 2, 0.16, z1 / 2], { fill: '#9d8ec6', lit: '#ffe6bc', shade: '#5a4c96' });
  for (const z of [1.05, 0.38]) { const a0 = V.p(-0.78, Y + 0.002, z - 0.06), kk = a0[2]; fill(ctx, ell(a0[0] + 0.05 * kk, a0[1] + 0.02 * kk, 0.34 * kk, 0.05 * kk), 'rgba(40,24,90,.5)'); const a = V.p(-0.8, Y, z), k = a[2]; solid(ctx, blob([[-0.27, 0.01], [-0.29, -0.1], [-0.2, -0.17], [0.02, -0.18], [0.22, -0.15], [0.28, -0.07], [0.25, 0.03], [0, 0.045]].map(([u, v]) => [a[0] + u * k, a[1] + v * k]), 0.95), { fill: '#b7a6d6', light: [-0.4, -1], lit: '#fff0cc', litW: 0.07 * k, shade: '#544894', shadeW: 0.13 * k }); }
  // the sheet
  const h = (x, z) => {
    const dx = (x - hold[0]) / (x < hold[0] ? 0.84 : 0.88), dz = (z - hold[1]) / 0.84, r = Math.hypot(dx, dz), an = Math.atan2(dz, dx), hang = Math.max(0, 1 - r) ** 1.45, edge = clamp(1.12 - r);
    return 0.03 + tent * hang * (1 + 0.1 * Math.sin(an * 7 + 1) * r * (1 - loose)) + 0.05 * tent * edge * Math.sin(an * 9 + 0.6) * r + puff * clamp(1.15 - r * r) * (1 + 0.16 * Math.sin(7 * x - t * 9) + 0.12 * Math.sin(6 * z + t * 7)) + (1 - calm) * 0.016 * Math.sin(9 * x + 5 * z + 2 * Math.sin(3 * z)) + 0.008 * Math.sin(7 * x + 11 * z);
  };
  const S = SUN06B, folds = (x) => { const a = 23 * x + 2.2 * Math.sin(4.3 * x + 1) + 0.3 * Math.sin(t * 2.2 + 3 * x) * (1 - calm); return 0.5 + 0.5 * (0.7 * Math.sin(a) + 0.3 * Math.sin(2.7 * a + 1)); };
  L.lightMap(ctx, LINEN06, (g) => L.relief(g, V, { x0: from, x1: x1 + 0.02, z0: -0.05, z1, floor: Y, h, nx: 58, nz: 46, near: 1.3, light: (x, z, n) => { const d = Math.max(0, n[0] * S[0] + n[1] * S[1] + n[2] * S[2]); return 0.2 + 0.5 * d + 0.16 * clamp((hold[0] + 0.5 - x) / 1.1) + 0.22 * clamp(tent * Math.max(0, 1 - Math.hypot((x - hold[0]) / 0.86, (z - hold[1]) / 0.84))); }, hem: { light: (x) => 0.2 + 0.24 * folds(x) * clamp(1.2 - 0.4 * (x + 0.5)) + 0.12 * clamp(1 - Math.abs(x + 0.1) / 0.7), drop: () => 0.9 } }));
  // the gripper holds it by the middle, lets go and draws back
  const at = V.p(hold[0], Y + tent * (1 - loose) + 0.86 * loose, hold[1]), away = E.sio(seg(t, q.bed + 0.02, q.bedE + 0.1)), s = at[2] / 800;
  L.gripper(ctx, at[0] + 30 * away, at[1] + 14 - 250 * away, s, t, { r: 0.1, open: 0.04 + 0.7 * loose, m: DARKGRIP, light: [-1, 0.1], arm: [at[0] + 340, at[1] - 1200], think: 1 });
  foot(ctx, 0.35);
}
const chores = (ctx, t) => {
  const [b0, b1] = BRICK(), [p0, p1] = PASS();
  if (t < b0) return fromBasket(ctx, t);
  if (t < b1) {
    const fall = seg(t, b0, b1), edge = brickLine(fall);
    if (Math.max(...edge) < 1300) fromBasket(ctx, t); clipTo(ctx, poly([[-100, -100], [2020, -100], [2020, edge[1]], [-100, edge[0]]]), () => { closeTowel(ctx, t); donePile(ctx, towelView(t)); foot(ctx, 0.45); }); longBrick(ctx, fall); return;
  }
  if (t >= p1) return makeBed(ctx, t);
  if (t > p0) makeBed(ctx, t);
  const V = towelView(t), mid = V.p(1.06, 0.5, -0.12)[0];
  clipTo(ctx, rrect(-100, -100, Math.max(0, (t > p0 ? mid : 2100) + 100), 1300, 0), () => { closeTowel(ctx, t); foot(ctx, 0.45); }); donePile(ctx, V);
};
shot({ id: '3.06', draw: chores, get out() { return downTheSpread; } });

// =====================================================================================================================
// 3.07  Twenty-five tries on a long plank floor: eleven of them are a tangle (44 %, the makers' own count)
// =====================================================================================================================
const Q07 = times('3.07', (S) => ({
  r: S.r('3.07'), makers: S.w("makers'"), count: S.w('count'), some: S.w('something'), wrong: S.w('wrong'), almost: S.w('almost'), every: S.w('every'), other: S.w('other'), time: S.w('time'), timeE: S.we('time'), next: S.r('3.08'),
}));
const SUN07 = [-1, 0.36, 0.1], RAY07 = [1, -0.36, -0.1];
const TRIES = ['TfTfT', 'fTffT', 'TffTf', 'fTfTf', 'fTffT'].join(''); // from the far row to the row in front of us, T = tangle
const tryAt = (i) => { const row = (i / 5) | 0, col = row % 2 ? 4 - (i % 5) : i % 5; const last = i === 24; return { X: (col - 2) * 0.7 + 0.05 * (rn(i + 3) - 0.5) + (last ? 0.02 : 0), Z: 3.5 - row * 0.86 + 0.06 * (rn(i * 3 + 5) - 0.5) - (last ? 0.2 : 0), turn: 0.22 * (rn(i * 5 + 9) - 0.5), tangle: TRIES[row * 5 + (i % 5)] === 'T' }; };
const COUNT = Array.from({ length: 25 }, (_, i) => ({ i, ...tryAt(i) }));
/** Three rows lie there when the floor comes out of the folds. The gripper lays the next nine in one even run towards us; the last one drops right in front of the lens */
const READY = 15, DROP07 = 0.2, laidAt = (i) => { const q = Q07(); return i < READY ? -9 : i === 24 ? q.wrong + 0.05 : lerp(q.r + 0.6, q.some + 0.06, (i - READY) / 8); };
/** Where the gripper is: over the place of the towel it lets go next, then out to the right, and back with the last one */
const LAYWAY = () => { const q = Q07(), last = COUNT[24], end = laidAt(24) - DROP07; return [[q.r - 0.1, 2.4, 1.5, 1.4], ...COUNT.slice(READY, 24).map((c) => [laidAt(c.i) - DROP07, c.X, 0.6, c.Z]), [laidAt(23) + 0.06, 2.5, 1.5, 0.3], [end - 0.03, last.X, 0.92, last.Z], [end + 0.08, last.X, 0.96, last.Z], [end + 0.62, last.X + 0.9, 3.4, last.Z]]; };
const layAt = (t) => { const w = LAYWAY(), i = clamp(w.findLastIndex((p) => p[0] <= t), 0, w.length - 2), [a, b] = [w[i], w[i + 1]], u = seg(t, a[0], b[0]), e = i > 8 ? (i === 12 ? E.in(u) : E.sio(u)) : u; return [1, 2, 3].map((k) => lerp(a[k], b[k], e)); };
const floorEye = (t) => {
  const q = Q07(), u = E.io(seg(t, q.r - 0.4, q.almost)), last = COUNT[24], dive = E.io(seg(t, q.timeE - 0.42, q.next - 0.04));
  const wide = { x: lerp(-0.5, 0.06, u), y: lerp(1.35, 1.82, u), z: lerp(0.7, -1.92, u) + 0.16 * seg(t, q.almost, q.next), pitch: lerp(0.9, 0.735, u), F: 1150, cy: 560, roll: lerp(-0.05, 0.015, u) };
  return view(L.viewMix(wide, { x: last.X + 0.02, y: 0.7, z: last.Z - 0.44, pitch: 0.98, F: 1150, cy: 540, roll: 0 }, dive));
};
const BOARD = 0.19, FOLDS = 26;
/** The gaps between the boards, as lines from the top to the bottom edge of the frame */
function boardLines(V) {
  return Array.from({ length: FOLDS + 1 }, (_, i) => {
    const X = (i - FOLDS / 2) * BOARD, a = V.p(X, 0, 1), b = V.p(X, 0, 7), at = (y) => a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]);
    return [at(1240), 1240, at(-160), -160];
  });
}
const boardTone = (i, x) => mixc(mixc('#5a3763', '#3a2459', clamp((x + 200) / 2300)), '#c58369', 0.32 * rn(i * 7 + 2) * clamp(1.2 - x / 1700));
function planks(ctx, V) {
  const f = boardLines(V), wide = 22;
  ground(ctx, grad(ctx, 0, 0, 1920, 0, [0, '#5e3a66'], [1, '#2a1a4e']));
  for (let i = -wide; i < FOLDS + wide; i++) { // boards further out
    if (i >= 0 && i < FOLDS) continue;
    const [a, b] = [i, i + 1].map((n) => { const X = (n - FOLDS / 2) * BOARD, p = V.p(X, 0, 1), q = V.p(X, 0, 7), at = (y) => p[0] + ((q[0] - p[0]) * (y - p[1])) / (q[1] - p[1]); return [at(1240), at(-160)]; });
    if (Math.max(a[0], b[0], a[1], b[1]) < -50 || Math.min(a[0], b[0], a[1], b[1]) > 1970) continue;
    fill(ctx, poly([[a[0], 1240], [b[0] + 1, 1240], [b[1] + 1, -160], [a[1], -160]]), boardTone(i, (a[0] + a[1]) / 2));
    line(ctx, [[a[0], 1240], [a[1], -160]], '#1a0f3a', 3, { a: 0.6 });
  }
  for (let i = 0; i < FOLDS; i++) {
    const mid = (f[i][0] + f[i][2] + f[i + 1][2]) / 3;
    fill(ctx, poly([[f[i][0], f[i][1]], [f[i + 1][0] + 1, 1240], [f[i + 1][2] + 1, -160], [f[i][2], -160]]), boardTone(i, mid));
  }
  // the sun rakes over the boards from the left and dies away to the right
  ctx.save();
  for (const [a, b, al] of [[-1.7, 0.2, 0.9], [1.0, 2.3, 0.62], [3.1, 4.6, 0.5]]) face(ctx, V, [[-7, 0, a + 0.4], [-7, 0, b + 0.4], [6, 0, b - 1.5], [6, 0, a - 1.5]], null, [[[-2.4, 0, (a + b) / 2], [2.6, 0, (a + b) / 2 - 0.8], '#f0ab7c', al]]);
  ctx.restore();
  f.forEach((p, i) => line(ctx, [[p[0], p[1]], [p[2], p[3]]], '#1a0f3a', 3.5, { a: 0.7 }));
  for (let i = 0; i < FOLDS; i++) for (let j = 0; j < 3; j++) { // butt ends of the boards
    const X = (i - FOLDS / 2) * BOARD, z = -1 + ((rn(i * 11 + j * 5) * 3 + j * 2.6) % 8), [a, b] = [V.p(X, 0, z), V.p(X + BOARD, 0, z)];
    line(ctx, [a, b], '#1a0f3a', 3, { a: 0.6 });
  }
}
/** A towel that was folded: a neat, layered packet */
function packet(ctx, V, { X, Z, turn }, y, dim, grow = 1) {
  const half = [0.21 * grow, 0.05, 0.15 * grow], c = L.boxCorners([X, y + 0.05, Z], half, [0, turn, 0]), m = { fill: mixc('#c79088', '#4c346e', dim), lit: mixc('#ffe0ad', '#7a5a8c', dim), shade: mixc('#5c3a74', '#241850', dim) };
  L.boxShade(ctx, V, c, RAY07, rgba('#160b38', 0.62 * grow * clamp(1 - 1.6 * y)));
  L.solidBox(ctx, V, c, m, SUN07, { grain: 0.4, on: (side, q, colour) => {
    const at = (u, v) => q[0].map((_, k) => lerp(lerp(q[0][k], q[1][k], u), lerp(q[3][k], q[2][k], u), v));
    if (side === 4) { face(ctx, V, [at(0.7, 0), at(0.82, 0), at(0.82, 1), at(0.7, 1)], mixc('#3d57a6', '#2a2362', dim)); face(ctx, V, [at(0.86, 0), at(0.885, 0), at(0.885, 1), at(0.86, 1)], mixc('#c8743a', '#4a2a55', dim)); }
    else for (const v of [0.33, 0.66]) line(ctx, [V.p(...at(0, v)), V.p(...at(1, v))], m.shade, 0.008 * V.p(...at(0.5, v))[2], { a: 0.8 });
  } });
}
/** A towel that went wrong: a heap with a long shadow */
function tangleHeap(ctx, V, { i, X, Z }, y, glowA, big = 1, squash = 0) {
  const s = 0.25 * big, [x, sy, k] = V.p(X, y, Z), r = (n) => rn(i * 17 + n);
  const sh = [[-0.2, 0.05], [0.2, 0.2], [0.9, 0.1], [1.7 + 0.5 * r(2), -0.12], [3 + 0.8 * r(3), -0.36], [2.1, -0.56], [0.8, -0.5], [0, -0.3]].map(([a, b]) => { const q = V.p(X + a * s * 1.1, 0, Z - b * s * 1.5); return [q[0], q[1]]; });
  fill(ctx, blob(sh, 0.9), rgba('#160b38', 0.66 * clamp(1 - 0.95 * y)));
  L.towelHeap(ctx, x, sy + 0.05 * s * k, s * k * 1.12 * (1 + 0.14 * squash), i, { glow: glowA, live: big > 1.3 && s * k > 190, high: 1 - 0.22 * squash });
}
function countFloor(ctx, t, o = {}) {
  const q = Q07(), V = floorEye(t);
  ground(ctx, '#2a1a4e');
  if (o.boards !== false) planks(ctx, V);
  // the strip of tape across the boards says whose count it is
  const pull = E.io(seg(t, q.r + 0.02, q.count + 0.25)), [x0, x1] = [-1.62, lerp(-1.62, 1.62, pull)], zt = -0.66, h = 0.24;
  if (pull > 0) {
    face(ctx, V, [[x0 + 0.03, 0, zt - 0.03], [x1 + 0.04, 0, zt - 0.03], [x1 + 0.04, 0, zt + h], [x0 + 0.03, 0, zt + h]], rgba('#160b38', 0.5));
    face(ctx, V, [[x0, 0, zt], [x1, 0, zt], [x1, 0, zt + h], [x0, 0, zt + h]], '#e7bb8f', [[[1.8, 0, zt], [-0.6, 0, zt + h], '#7c5284', 0.62], [[-1.7, 0, zt], [-0.4, 0, zt], '#ffe9bd', 0.6]]);
    L.planeText(ctx, V, "BY THE MAKERS' OWN COUNT", [0, 0.001, zt + 0.066], [1, 0, 0], [0, 0, -1], 0.15, { col: '#1f1647', weight: 700, track: 0.05, show: (i, n) => (x1 - lerp(-1.42, 1.5, i / (n - 1))) * 30 });
  }
  // one light goes over the rows: what went wrong stays lit, what worked steps back into the shade
  const scan = lerp(4.6, -1.2, seg(t, q.almost - 0.02, q.time + 0.05));
  const dim = (Z) => E.sio(clamp((Z - scan) * 1.3)) * (t > q.almost - 0.02 ? 1 : 0);
  const hand = layAt(t);
  for (const one of COUNT) {
    const last = one.i === 24, t0 = laidAt(one.i), u = seg(t, t0 - DROP07, t0), high = last ? 0.84 : 0.46, y = high * (1 - E.inQ(u));
    if ((u <= 0 && !last) || (last && (o.no24 || t < laidAt(23) + 0.06))) continue;
    const spot = last && u <= 0 ? { ...one, X: hand[0], Z: hand[2] } : one; // the last one hangs in the gripper on its way in
    const grow = last ? 1 : 0.5 + 0.5 * E.outC(clamp(u * 2)), hit = t > t0 ? Math.exp(-(t - t0) * 16) * Math.cos((t - t0) * 34) : 0, d = dim(one.Z);
    if (one.tangle) tangleHeap(ctx, V, spot, last && u <= 0 ? hand[1] - 0.08 : y, d, (last ? 1.55 : 1.1 + 0.05 * d) * grow, hit);
    else packet(ctx, V, spot, y, d * 0.72, grow);
  }
  // the hand that lays them
  const at = V.p(...hand), s = clamp(at[2] / 620, 0.35, 1.9), busy = t < laidAt(23), beat = busy ? 0.5 + 0.5 * Math.cos((TAU * (t - laidAt(READY) + DROP07)) / (laidAt(READY + 1) - laidAt(READY))) : seg(t, laidAt(24) - DROP07 - 0.02, laidAt(24) - DROP07 + 0.06);
  if (t > q.r - 0.1 && t < laidAt(24) + 0.45) L.gripper(ctx, at[0], at[1], s * 0.72, t, { r: busy ? 0.12 : -0.08, open: 0.15 + 0.6 * beat, m: DARKGRIP, light: [-1, 0.1], arm: [at[0] + 420 * s, at[1] - 1500 * s], think: 1 });
  foot(ctx, 0.4);
}
/** 3.06 → 3.07  We look down along the bedspread: where it ends the boards begin, and what lies on them comes into the picture */
const downTheSpread = { k: 'fn', lead: 0.24, dur: 0.6, fn(ctx, u, before, after) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const y = lerp(1085, -10, E.io(u));
  ctx.save(); ctx.translate(0, y - 1085); before(ctx); ctx.restore();
  clipTo(ctx, rrect(-10, y, 1940, 1200, 0), () => { ctx.save(); ctx.translate(0, y + 10); after(ctx); ctx.restore(); const a = 1 - E.sio(seg(u, 0.8, 1)); ctx.fillStyle = grad(ctx, 0, y, 0, y + 190, rgba('#150a38', 0.8 * a), [0.3, rgba('#150a38', 0.45 * a)], [1, rgba('#150a38', 0)]); ctx.fillRect(-10, y, 1940, 200); });
} };
shot({ id: '3.07', draw: countFloor, get out() { return heapToPage; } });

// =====================================================================================================================
// 3.08  The last tangle was your page all along; it hangs over the edge of the table, the towel is one line of many
// 3.09  The camera draws back: he crouches in front of your page, round him in the dark hover the machines that talk. Then close: his pen squeezes a small line in between two rows
// =====================================================================================================================
const Q08 = times('3.08', (S) => ({
  r: S.r('3.08'), only: S.w('only'), towels: S.w('towels'), towelsE: S.we('towels'), r9: S.r('3.09'), google: S.w('Google', 0, '3.09'), man: S.w('man', 0, '3.09'), building: S.w('building', 0, '3.09'), machines: S.w('machines', 0, '3.09'), that: S.w('that', 0, '3.09'), talk: S.w('talk', 0, '3.09'), talkE: S.we('talk', 0, '3.09'),
  add: S.w('add', 0, '3.09'), one: S.w('one', 0, '3.09'), small: S.w('small', 0, '3.09'), line: S.w('line', 0, '3.09'), lineE: S.we('line', 0, '3.09'), page: S.w('page', 0, '3.09'), clip: S.T.clip('A3').start,
}));
const PAGE_BALL = { x: 0, y: 0.7, z: -0.02, pitch: 0.98, F: 1150, cy: 540 }; // right above the crumpled paper, as close as 3.07 comes to its last heap
const PAGE_FAR = { x: 0.03, y: 0.33, z: -0.9, pitch: 0, F: 1300, cy: -150 };
const PAGE_MID = { x: 0.0, y: 0.2, z: -0.72, pitch: 0, F: 1300, cy: 40 };
const PAGE_HIS = { x: 0.07, y: 0.25, z: -1.53, pitch: 0, F: 1300, cy: 76 }; // he crouches at the right, the machines hover at the left
const PAGE_NEAR = { x: 0.0, y: -0.235, z: -0.43, pitch: 0, F: 1300, cy: 500 };
const pageEye = (t) => { const q = Q08(); return view(viewWay(t, PAGE_BALL, [[q.r + 0.04, q.only - q.r + 0.15, PAGE_FAR, E.sio], [q.only + 0.4, q.r9 - q.only - 0.2, PAGE_MID, E.sio], [q.google - 0.1, 1.1, PAGE_HIS, E.io], [q.google + 1.0, q.talk - q.google - 0.85, { ...PAGE_HIS, x: 0.1, z: -1.47 }, E.sio], [q.talk + 0.02, 1.02, PAGE_NEAR, E.io], [q.small + 0.1, 1.3, { ...PAGE_NEAR, x: 0.05 }, E.sio], [q.lineE + 0.5, 1.2, { ...PAGE_NEAR, x: 0.01, z: -0.455 }, E.sio]])); };
const HISHAND = { m: K.SKIN.tan ?? L.SK4.tan, sl: { fill: '#2b2c5c', lit: '#8f8fce', shade: '#12123a', dark: '#0d0d2c', line: '#0d0d2c', rim: '#ffd9a0' } };
/** The table seen from the front: boards that run away from us, below it the floor of the room with the light of the window */
function pageTable(ctx, V, t) {
  const back = 1.7, wide = 1.9;
  ground(ctx, '#140e36');
  // far behind it a long band of windows: first light over flat land
  const W = 4.2; face(ctx, V, [[-9, -0.75, W], [9, -0.75, W], [9, 3, W], [-9, 3, W]], '#251b55');
  face(ctx, V, [[-7, 0.02, W], [7, 0.02, W], [7, 2.2, W], [-7, 2.2, W]], [[0, 0.02, W], [0, 1.5, W], '#ffd29a', '#e9a08f', '#7f6cb8'], [[[-4, 0.1, W], [2, 1.2, W], '#ffe6b0', 0.75]], () => {
    fill(ctx, poly([V.p(-7, 0, W), ...[0.16, 0.3, 0.2, 0.36, 0.24, 0.42, 0.26, 0.34, 0.18].map((h, i) => V.p(-7 + i * 1.75, h, W)), V.p(7, 0, W)]), '#a9709c');
    for (let i = -7; i <= 7; i++) face(ctx, V, [[i * 0.95 - 0.035, 0, W], [i * 0.95 + 0.035, 0, W], [i * 0.95 + 0.035, 2.3, W], [i * 0.95 - 0.035, 2.3, W]], '#3a2a68');
  });
  // the room under the table
  face(ctx, V, [[-6, -0.75, 0.05], [6, -0.75, 0.05], [6, -0.75, 4], [-6, -0.75, 4]], [[0, -0.75, 0.2], [0, -0.75, 3], '#120c33', '#2a1d56']);
  for (let i = -14; i < 14; i++) line(ctx, [V.p(i * 0.2, -0.75, 0.1), V.p(i * 0.2, -0.75, 3)], '#0b0726', 2.5, { a: 0.6 });
  for (const [a, b] of [[-1.5, -0.95], [-0.85, -0.3]]) face(ctx, V, [[a, -0.75, 0.9], [b, -0.75, 0.9], [b + 1.5, -0.75, 2.2], [a + 1.5, -0.75, 2.2]], '#8a5a78', [[[a, -0.75, 0.9], [b + 1.4, -0.75, 2.1], '#f0b083', 0.9]]);
  for (const x of [-0.82, 0.76]) box3(ctx, V, [x, x + 0.07, -0.75, 0, 1.42, 1.49], { left: x < 0 ? '#d99a7c' : '#3d2763', front: '#33215c', right: '#150e38', top: '#33215c' });
  // the top
  face(ctx, V, [[-wide, 0, 0], [wide, 0, 0], [wide, 0, back], [-wide, 0, back]], [[-1.2, 0, 0.4], [1.2, 0, 0.4], '#a5685f', '#5a3763', '#2b1c55'], [], () => {
    for (const [a, b] of [[-1.35, -0.55], [-0.45, 0.35]]) face(ctx, V, [[a, 0.001, 0.02], [b, 0.001, 0.02], [b + 1.6, 0.001, 1.5], [a + 1.6, 0.001, 1.5]], '#e8a57d', [[[a, 0, 0.1], [b + 1.3, 0, 1.2], '#ffdca0', 0.9]]);
    for (let i = -11; i <= 11; i++) line(ctx, [V.p(i * 0.17, 0.001, 0), V.p(i * 0.17, 0.001, back)], '#2a1748', 3, { a: 0.5 });
  });
  // a cup, far back, its shadow runs to the right
  const cup = V.p(-0.62, 0, 0.62), c = cup[2];
  if (cup[1] > -200) {
    face(ctx, V, [[-0.62, 0.002, 0.58], [-0.6, 0.002, 0.68], [0.1, 0.002, 0.98], [0.12, 0.002, 0.86]], 'rgba(28,12,58,.6)');
    solid(ctx, blob([[cup[0] - 0.05 * c, cup[1] - 0.11 * c, 1], [cup[0] + 0.05 * c, cup[1] - 0.11 * c, 1], [cup[0] + 0.043 * c, cup[1], 0.6], [cup[0] - 0.043 * c, cup[1], 0.6]], 0.3), { fill: '#40539f', light: [-1, -0.1], lit: '#ffdca6', litW: 0.03 * c, shade: '#191a4c', shadeW: 0.07 * c });
  }
  // its front edge catches the light only along the top
  face(ctx, V, [[-wide, 0, 0], [wide, 0, 0], [wide, -0.05, 0], [-wide, -0.05, 0]], [[-0.8, 0, 0], [0.8, 0, 0], '#6f4468', '#24184c']);
  const [a, b] = [V.p(-wide, 0, 0), V.p(wide, 0, 0)];
  line(ctx, [a, b], '#ffd59a', 4, { a: 0.75 });
  void t;
}
/** The window's light on the hanging paper: everything lies in violet shade but one band, and that comes down to the row that is meant */
function hangLight(ctx, V, t, a = 1) {
  const q = Q08(), C = L.hangCam(V), y = along(t, 470, [[q.only - 0.05, q.towels - q.only + 0.15, 748], [q.r9 + 0.3, 1.6, 709]]), h = along(t, 120, [[q.only, 0.8, 34], [q.r9 + 0.3, 1.6, 30]]);
  const x0 = C.X(660), x1 = C.X(1260), [p, r, s, w] = [C.p(600, y - h - 14), C.p(1320, y - h + 14), C.p(1320, y + h + 14), C.p(600, y + h - 14)], top = C.Y(L.EDGE), low = C.Y(921);
  const stops = [[0, '#c79aac'], [0.45, '#8d6fa8'], [1, '#4d3f8a']], up = poly([[-900, -900], [2820, -900], [2820, r[1]], r, p, [-900, p[1]]]), down = poly([[-900, w[1]], w, s, [2820, s[1]], [2820, 2400], [-900, 2400]]);
  clipTo(ctx, rrect(x0, top, x1 - x0, low - top, 1), () => {
    L.paperShade(ctx, up, [x0, top, x1, low], stops, a);
    L.paperShade(ctx, down, [x0, top, x1, low], stops, a);
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= a;
    speck(ctx, x1, y, lerp(x1, x0, 0.62), y, '#9a76b0', 0.8);
    for (const [m, e] of [[p, 1], [w, -1]]) speck(ctx, 960, m[1] + 14 * C.z * e * 0.6, 960, m[1] + (14 * 0.6 + 9) * C.z * e, '#c79aac', 0.55);
    ctx.restore();
  });
}
/** The shade under the crumpled paper, gone when it lies flat */
function netShade(ctx, V, open) {
  const b = L.netBox(V, open), a = 1 - E.sio(seg(open, 0.3, 0.8)), w = b.w * 0.5, y = b.y1 - 0.12 * w;
  if (a > 0) fill(ctx, blob([[b.x - w * 0.9, y - 0.1 * w], [b.x + 0.2 * w, y - 0.3 * w], [b.x + w * 1.9, y - 0.5 * w], [b.x + w * 1.6, y - 0.05 * w], [b.x + w * 0.4, y + 0.22 * w], [b.x - w * 0.7, y + 0.16 * w]], 0.9), rgba('#2a1448', 0.62 * a));
}
function pageHangs(ctx, t, s, o = {}) {
  const q = Q08(), V = pageEye(t), open = seg(t, q.r - 0.04, q.only + 0.2), im = L.pagePlate(1.7, { all: true });
  if (open < 1 || o.noPage || V.z < -0.62) pageTable(ctx, V, t);
  else { const c = L.hangCam(V); ctx.save(); ctx.beginPath(); ctx.rect(-80, -80, 2080, 1240); ctx.rect(c.X(668), c.Y(L.EDGE), 584 * c.z, 440 * c.z); ctx.clip('evenodd'); pageTable(ctx, V, t); ctx.restore(); } // close by, the page hides most of the room
  if (o.noPage) return foot(ctx, 0.45);
  if (open < 1) { netShade(ctx, V, open); L.pageNet(ctx, V, im, open); foot(ctx, 0.45); return; }
  const C = L.hangCam(V), dim = E.sio(seg(t, q.only + 0.19, q.only + 0.62)), wr = seg(t, q.small - 0.02, q.lineE + 0.62), box = seg(t, q.one + 0.14, q.small - 0.06);
  // the shadow of the paper on the edge of the table
  fill(ctx, rrect(C.X(672), C.Y(L.EDGE), 600 * C.z, 452 * C.z, 2), rgba('#0c0624', 0.5 * dim));
  if (C.Y(L.EDGE) > -40) { L.pageNet(ctx, V, im, 1, { to: 0.44 }); face(ctx, V, [L.pageAt(0, 0), L.pageAt(1, 0), L.pageAt(1, 0.44), L.pageAt(0, 0.44)], rgba('#4a3078', 0.28 * dim), [[[0.5, 0, 0.1], [-0.2, 0, 0.1], '#5b3a78', 0.5 * dim]]); }
  clipTo(ctx, rrect(-300, C.Y(L.EDGE) - 1, 2520, 2400, 0), () => L.pageFast(ctx, C, { extra: box, extraT: wr }));
  hangLight(ctx, V, t, dim);
  line(ctx, [[C.X(660), C.Y(L.EDGE)], [C.X(1260), C.Y(L.EDGE)]], '#fff6d8', 3, { a: 0.9 });
  talkLight(ctx, V, C, t);
  drawTalkers(ctx, V, t);
  if (t > q.google - 0.3) theMan(ctx, V, t);
  giantPen(ctx, C, t, box, wr);
  foot(ctx, 0.5);
  K.nameCard(ctx, t, q.man, { name: 'Koray Kavukcuoglu', role: 'SENIOR VICE PRESIDENT, GOOGLE DEEPMIND', out: q.talkE - 0.05 }, 110, 712);
}
/** Machines that talk: three discs hover in the dark beside your page. On "talk" each gets the tail of a speech bubble and moves its bars, one after the other: [x, y, z, radius, it lights up, tail to the right?] */
const TALKERS = [[-0.7, -0.255, -0.1, 0.094, 0, 1], [-0.45, -0.115, -0.05, 0.058, 0.24, 1], [-0.375, -0.33, -0.08, 0.04, 0.46, 1]];
const talkers = (t) => { const q = Q08(); return TALKERS.map(([x, y, z, r, late]) => ({ x, y: y + 0.008 * sway(t, 3 + x * 9, 0.8), z, r, on: E.sio(seg(t, q.building - 0.1 + late, q.building + 0.35 + late)), say: E.back(seg(t, q.that - 0.2 + late, q.that + 0.08 + late), 1.5) })); };
function drawTalkers(ctx, V, t) {
  for (const [i, m] of talkers(t).entries()) {
    const p = V.p(m.x, m.y, m.z), r = m.r * p[2]; if (m.on <= 0 || p[0] < -r * 2) continue;
    if (m.say > 0) fill(ctx, blob([[p[0] + r * 0.2, p[1] + r * 0.86, 1], [p[0] + r * 0.86, p[1] + r * 0.36, 1], [p[0] + r * lerp(0.7, 1.32, m.say), p[1] + r * lerp(0.7, 1.24, m.say), 1]], 0.25), '#5fd0ee');
    K.machine(ctx, p[0], p[1], r, t, { on: 0.25 + 0.75 * m.on, a: clamp(m.on * 1.6), phase: t * 0.4 + i * 0.3 });
    if (m.say > 0) for (let b = -2; b <= 2; b++) { const h = r * (0.1 + 0.5 * m.say * Math.abs(Math.sin(t * 9 + b * 1.25 + i * 2.1) * Math.sin(t * 3.7 + b * 0.8 + i)) * (1 - 0.14 * b * b)); line(ctx, [[p[0] + b * r * 0.25, p[1] - h], [p[0] + b * r * 0.25, p[1] + h]], '#0c4468', r * 0.115, { a: clamp(m.say) }); }
  }
}
/** What the machines throw on your page, the edge of the table and the floor */
function talkLight(ctx, V, C, t) {
  const [A, B] = talkers(t), on = A.on, near = seg(-V.z, 0.75, 1.2); if (on <= 0) return;
  clipTo(ctx, rrect(C.X(660), C.Y(L.EDGE), 600 * C.z, 448 * C.z, 0), () => { ctx.save(); ctx.globalCompositeOperation = 'overlay'; speck(ctx, C.X(655), C.Y(740), C.X(860), C.Y(715), '#38c4ee', (0.55 + 0.4 * near) * on); ctx.restore(); });
  if (near <= 0) return; const p = V.p(A.x, 0.004, 0), g = V.p(-0.62, -0.75, 0.25);
  wash(ctx, p[0] + 60, p[1] + 14, 330 * near, '#2c9cc6', 0.5 * B.on, { sy: 0.12 }); wash(ctx, g[0], g[1], 420 * near, '#1c86b0', 0.42 * on, { sy: 0.2 });
}
/** He crouches in front of your page, one elbow on his knee, the end of the pen at his lips. No face; the morning lights his side, the machines his front */
const HE = { x: 0.67, z: -0.25, h: 1.46 };
function theMan(ctx, V, t) {
  const q = Q08(), p = V.p(HE.x + 0.42 * (1 - E.outC(seg(t, q.google - 0.3, q.google + 0.75))), -0.75, HE.z), k = HE.h * p[2], on = talkers(t)[0].on; if (p[0] - 0.34 * k > 1980 || k > 6000) return; // close by, we have passed him
  fill(ctx, ell(p[0] + 0.05 * k, p[1] + 0.02 * k, 0.4 * k, 0.05 * k), 'rgba(10,5,34,.55)');
  const go = E.io(seg(t, q.talkE - 0.45, q.add)), nod = E.sio(seg(t, q.that - 0.1, q.talk + 0.05)) * (1 - go), U = k / 100, hand = [lerp(17.3, 27, go), lerp(-47.6, -48, go) - 0.5 * Math.sin(t * 5) * nod];
  const J = K.POSES.crouch(t, { ph: 0 }), at = (v) => [p[0] - v[0] * U, p[1] + v[1] * U], sh = [J.sh[0], J.sh[1] + 1.6], arm = K.ik(sh[0], sh[1], hand[0], hand[1], 17, 16.5, 1), d = Math.hypot(arm.j[0] - sh[0], arm.j[1] - sh[1]), way = [(arm.j[0] - sh[0]) / d, (arm.j[1] - sh[1]) / d];
  L.layer(ctx, (c) => { // the arm of the figure is only a stump under the shoulder: penArm draws the whole one
    K.person(c, p[0], p[1], k, t, { pose: (x, y) => ({ ...K.POSES.crouch(x, y), eN: [sh[0] - way[0] * 0.5, sh[1] - way[1] * 0.5], wN: [sh[0] + way[0] * 0.4, sh[1] + way[1] * 0.4], eF: [J.sh[0] - 2, -34], wF: [2, -26] }), dir: -1, wear: 'd3navy', hair: 'short', skin: HISHAND.m, look: 0.05 - 0.14 * nod, light: [-1, -0.35], rim: '#ffd9a6', rimA: 1 });
    // his back sinks into the dark of the room, the light of the machines reaches his front
    c.save(); c.beginPath(); c.rect(p[0] - 0.36 * k, p[1] - 0.74 * k, 0.56 * k, 0.78 * k); c.clip(); c.globalCompositeOperation = 'source-atop'; speck(c, p[0] + 0.2 * k, 0, p[0] - 0.1 * k, 0, '#120c36', 0.95); speck(c, 0, p[1] - 0.02 * k, 0, p[1] - 0.36 * k, '#120c36', 0.85); if (on > 0) speck(c, p[0] - 0.3 * k, p[1] - 0.1 * k, p[0] - 0.08 * k, p[1] - 0.3 * k, '#2f9cc8', 0.5 * on); c.restore();
    fill(c, blob([at([4.6, -47.2]), at([8.4, -47.4]), at([9.4, -45.6]), at([8, -43.4]), at([4.6, -43.4])], 0.9), K.WEAR.d3navy.m.fill); // the collar closes over the neck
    L.penArm(c, at(sh), at(arm.j), at(arm.e), U, { dir: -1, pen: { a: lerp(0.86, -0.42, go), at: lerp(10.4, 8.4, go), s: 0.037 }, cloth: K.WEAR.d3navy.m, skin: HISHAND.m });
  }, 1, true);
}
/** His hand with a pen as thick as a tree. Painted once, then only moved */
function giantPen(ctx, C, t, box, wr) {
  const q = Q08(), inn = E.outQ(seg(t, q.add - 0.02, q.one + 0.24)), out = E.inQ(seg(t, q.lineE + 0.6, q.lineE + 1.4));
  if (t < q.add - 0.02 || out >= 1) return;
  const S = L.SMALL, x0 = S.x + S.box * 0.5 + 12;
  const tip = t < q.small - 0.05 ? [S.x - 11 + 22 * Math.min(1, box * 2), S.y - 11 + 22 * clamp(box * 2 - 1)] : L.hwTip(S.text, x0, S.y + S.cap * 0.5, S.cap, wr, 0.05);
  const hover = 1 - E.sio(seg(t, q.one - 0.1, q.one + 0.18)), [x, y] = C.p(...tip), k = 2.0;
  const im = plate('3.09 pen', 1900, 1700, (c) => K.hand(c, 'pinch', 150, 800, k, 0, { close: 1, light: [-1, -0.35], m: HISHAND.m, sl: HISHAND.sl, sleeveLen: 900, item: (g, h) => K.pen(g, h.x, h.y, h.s, -52 * L.RAD, { light: [-1, -0.35] }) }));
  const X = x + 1500 * (1 - inn) + 1500 * out + 60 * hover, Y = y - 70 * hover + 460 * (1 - inn) + 760 * out;
  // its shadow falls to the right and joins the nib at the paper
  ctx.save(); ctx.globalAlpha *= 0.5; const off = 26 + 130 * hover + 400 * (1 - inn) + 300 * out;
  fill(ctx, poly([[X, Y + 70 * hover], [X + 120 + off, Y - 40 + off * 0.3], [X + 640 + off, Y - 330 + off * 0.3], [X + 1400 + off, Y - 160], [X + 1700, Y + 760], [X + 640 + off, Y + 470], [X + 260 + off, Y + 240]]), '#2a1550'); ctx.restore();
  ctx.drawImage(im, X - 150, Y - 800);
}
/** The last heap draws together into a ball and turns out to be crumpled paper; then the paper opens. Floor and table are both boards in the same sun */
const heapToPage = { k: 'fn', lead: 0.2, dur: 1, fn(ctx, u0, before, after, t) { // the second half is the paper that opens, by itself
  const u = u0 / 0.45; if (u >= 1) return after(ctx);
  countFloor(ctx, t, { no24: u > 0.14 });
  over(ctx, E.sio(u), (c) => pageHangs(c, t, null, { noPage: u < 1 }));
  if (u <= 0) return;
  const V = pageEye(t), q = Q08(), open = seg(t, q.r - 0.04, q.only + 0.2), ball = L.netBox(V, open), A = floorEye(t), last = COUNT[24], a = A.p(last.X, 0, last.Z), s0 = 0.25 * 1.55 * 1.12 * a[2], e = E.io(seg(u, 0, 0.72));
  const paper = E.sio(seg(u, 0.34, 0.68)), size = lerp(s0, ball.w * 0.42, e), my = (ball.y0 + ball.y1) / 2, grow = lerp(1.28, 1, E.sio(seg(u, 0.34, 0.95)));
  if (u > 0.3) over(ctx, E.sio(seg(u, 0.3, 0.75)), (c) => netShade(c, V, open));
  if (paper < 1) over(ctx, seg(u, 0, 0.14) * (1 - E.sio(seg(u, 0.56, 0.78))), (c) => L.towelHeap(c, lerp(a[0], ball.x, e), lerp(a[1] + 0.02 * a[2], ball.y1 - 0.02 * ball.w, e), size, 24, { glow: 1, live: true }));
  if (paper > 0) over(ctx, paper, (c) => { c.translate(ball.x, my); c.rotate(-0.3 * (1 - E.sio(seg(u, 0.34, 1)))); c.scale(grow, grow); c.translate(-ball.x, -my); L.pageNet(c, V, L.pagePlate(1.7, { all: true }), open); });
  if (u > 0.7) over(ctx, E.sio(seg(u, 0.7, 1)), after);
} };
shot({ id: '3.08', draw: pageHangs, out: { k: 'cut' } });

// =====================================================================================================================
// 3.11  A tree grows beside you as a child, from the easy things up · 3.12  A second one grows down from the sky and stops
// =====================================================================================================================
const Q11 = times('3.11', (S) => ({
  a: S.T.clip('A3').end, r: S.r('3.11'), mind: S.w('mind'), grow: S.w('grow'), up: S.w('up'), yours: S.w('yours'), did: S.w('did'), easy: S.w('easy'), first: S.w('first'), firstE: S.we('first'),
  r12: S.r('3.12'), growing: S.w('growing', 0, '3.12'), up2: S.w('up', 0, '3.12'), back: S.w('backwards', 0, '3.12'), backE: S.we('backwards', 0, '3.12'), next: S.r('3.13'),
}));
const GROUND = 868;
const LADDER = [['HOLD A SPOON', 0.13, 716], ['GET DRESSED', 0.32, 580], ['COUNT', 0.51, 444], ['READ', 0.7, 306], ['ALGEBRA', 0.89, 170]];
const YOURTREE = { way: [[800, 880], [786, 700], [812, 520], [788, 330], [806, 96]], wide: [44, 13], limbs: LADDER.map(([, at], i) => ({ at, to: [(i % 2 ? -1 : 1) * [206, 214, 186, 176, 150][i], -44], leaves: [[(i % 2 ? -1 : 1) * 66, -34, 72 - i * 4], [(i % 2 ? -1 : 1) * -34, -48, 58 - i * 3]] })) };
const ITSTREE = { way: [[1700, -260], [1712, -90], [1688, 80], [1716, 250], [1700, 470]], wide: [52, 15], limbs: [['ALGEBRA', 0.5], ['READ', 0.69], ['COUNT', 0.87]].map(([, at], i) => ({ at, to: [(i % 2 ? 1 : -1) * [176, 186, 178][i], 34], leaves: [[(i % 2 ? 1 : -1) * 62, 30, 70], [(i % 2 ? 1 : -1) * -34, 40, 58]] })) };
const treeCam = (t) => { const q = Q11(); return cam(along(t, [716, 742, 2.0], [[q.a - 0.3, q.mind - q.a, [730, 726, 1.72], E.sio], [q.mind, q.easy - q.mind + 0.35, [760, 500, 1.02], E.sio], [q.firstE - 0.2, q.growing - q.firstE + 0.5, [1262, 476, 0.86], E.io], [q.up2 + 0.3, 1.9, [1330, 470, 0.93], E.sio]])); };
const grownAt = (t) => { const q = Q11(), keys = [[q.a + 0.3, 0], [q.a + 0.75, 0.044], [q.mind, 0.056], [q.grow - 0.08, 0.075], [q.grow + 0.24, 0.27], [q.yours - 0.12, 0.29], [q.yours + 0.24, 0.47], [q.did - 0.05, 0.49], [q.did + 0.28, 0.66], [q.easy - 0.16, 0.69], [q.easy + 0.22, 0.88], [q.first - 0.1, 0.93], [q.first + 0.3, 1]]; let v = keys[0][1]; for (let i = 1; i < keys.length; i++) v = t < keys[i - 1][0] ? v : lerp(keys[i - 1][1], keys[i][1], E.sio(seg(t, keys[i - 1][0], keys[i][0]))); return v; };
const downAt = (t) => { const q = Q11(); return along(t, 0, [[q.r12 - 0.1, q.growing - q.r12, 0.5, E.sio], [q.growing + 0.02, q.up2 - q.growing + 0.02, 0.72, E.sio], [q.up2 + 0.12, q.back - q.up2 + 0.1, 0.9, E.sio], [q.back + 0.3, 0.3, 1, E.outC]]); };
/** Once the tip has passed it, every branch takes its own half second, however fast the trunk shoots up */
const passed = (f, limbs, from, to) => limbs.map(({ at }) => { let a = from, b = to; for (let i = 0; i < 20; i++) { const m = (a + b) / 2; if (f(m) < at) a = m; else b = m; } return a; });
const BRANCHES = times('3.11', () => { const q = Q11(); return { yours: passed(grownAt, YOURTREE.limbs, q.a, q.firstE + 1), its: passed(downAt, ITSTREE.limbs, q.r12 - 0.5, q.backE + 1.5) }; });
const aged = (limbs, born, t) => limbs.map((b, i) => ({ ...b, u: seg(t, born[i], born[i] + 0.5) }));
/** The first light behind the hills: one plate, a little wider than the way of the camera */
const dawnSky = () => plate('3.11 sky', 2700, 1500, (x) => {
  x.fillStyle = grad(x, 0, 0, 0, 1240, [0, '#1d1850'], [0.34, '#4a3a80'], [0.6, '#a5628a'], [0.8, '#ee9d7e'], [1, '#ffd69a']); x.fillRect(0, 0, 2700, 1500);
  speck(x, 1500, 0, 1350, 760, '#171145', 0.7); speck(x, 2700, 700, 900, 900, '#2b2162', 0.82);
  x.fillStyle = gradR(x, 420, 1150, 1100, [0, 'rgba(255,240,190,.95)'], [0.16, 'rgba(255,214,140,.6)'], [0.5, 'rgba(255,170,120,.2)'], [1, 'rgba(255,150,120,0)']); x.fillRect(0, 0, 2700, 1500);
  K.stipple(x, 420, 1150, 900, '#ffe3a4', 0.8, { pow: 1.8 });
  fill(x, circ(420, 1150, 92), '#fff6d0'); K.halo(x, circ(420, 1150, 92), '#ffe2a0', 150, 0.5);
  for (const [cx, cy, w, h] of [[300, 560, 760, 34], [980, 690, 900, 26], [1900, 470, 1000, 40], [640, 830, 620, 18], [2100, 760, 800, 24], [1350, 330, 560, 22]]) {
    const s = blob([[cx - w / 2, cy, 1], [cx - w * 0.2, cy - h * 0.8], [cx + w * 0.1, cy - h * 0.5], [cx + w * 0.26, cy - h], [cx + w / 2, cy, 1], [cx + w * 0.1, cy + h * 0.5]], 0.9);
    fill(x, s, '#6a4688'); clipTo(x, s, () => speck(x, cx - w * 0.3, cy + h * 0.6, cx, cy - h * 0.7, '#ffb98c', 0.95));
  }
});
const HILLS11 = [ // parallax, colour, lit colour, outline
  [0.35, '#6b4a86', '#f1a081', (x) => 742 - 60 * Math.sin(x * 0.0021 + 0.6) - 24 * Math.sin(x * 0.0063)],
  [0.62, '#443271', '#d98478', (x) => 806 - 46 * Math.sin(x * 0.0028 + 2.4) - 14 * Math.sin(x * 0.009)],
  [1, '#241a50', '#c97a70', (x) => GROUND + 16 * Math.sin(x * 0.0024 + 1.1) + 12 * Math.exp(-(((x - 800) / 300) ** 2)) * -1],
];
function hills(ctx, C, o = {}) {
  for (const [p, colour, lit, f] of HILLS11) {
    const z = lerp(1, C.z, p), X = (x) => (x - lerp(960, C.cx, p)) * z + 960, Y = (y) => (y - lerp(540, C.cy, p)) * z + 540;
    const pts = Array.from({ length: 41 }, (_, i) => { const x = lerp(-900, 3400, i / 40); return [X(x), Y(f(x))]; }), sh = poly([...pts, [X(3400), 1500], [X(-900), 1500]]);
    fill(ctx, sh, colour);
    clipTo(ctx, sh, () => { const y = Y(800); speck(ctx, X(-200), y - 60, X(1150), y + 160 * z, lit, p === 1 ? 0.6 : 0.85); speck(ctx, 960, 1130, 960, Y(860), '#120b34', 0.85); });
    if (p < 1 && !o.clear) { ctx.fillStyle = grad(ctx, 0, Y(760), 0, Y(900), [0, 'rgba(255,190,140,0)'], [1, rgba('#d58f8a', 0.34)]); ctx.fillRect(-400, Y(760), 2720, 700); }
  }
}
function trees(ctx, t) {
  const q = Q11(), C = treeCam(t);
  const sz = lerp(1, C.z, 0.3), sx = lerp(960, C.cx, 0.3), sy = lerp(540, C.cy, 0.35); ctx.drawImage(dawnSky(), (-90 - sx) * sz + 960, (-430 - sy) * sz + 540, 2700 * sz, 1500 * sz);
  hills(ctx, C);
  const g = grownAt(t), d = downAt(t);
  // long shadows of trunk and child on the hill, away from the sun
  const base = C.p(800, GROUND - 2), far = g * 620;
  fill(ctx, poly([[base[0] - 16 * C.z, base[1]], [base[0] + 20 * C.z, base[1] + 6 * C.z], ...C.m([[820 + far, GROUND + 60], [830 + far * 0.96, GROUND + 78]])]), rgba('#0e0730', 0.5));
  const kidX = 626, kid = C.p(kidX, GROUND + 6);
  fill(ctx, poly([[kid[0] - 14 * C.z, kid[1] - 2], [kid[0] + 16 * C.z, kid[1] + 3], ...C.m([[kidX + 250, GROUND + 38], [kidX + 236, GROUND + 26]])]), rgba('#0e0730', 0.5));
  if (d > 0) machineTree(ctx, C, t, d);
  const limbs = L.tree(ctx, C, t, { ...YOURTREE, limbs: aged(YOURTREE.limbs, BRANCHES().yours, t), grown: g });
  limbs.forEach((b) => { const [text, , y] = LADDER[b.i], T0 = b.u, sw = 0.09 * Math.sin(t * 2.1 + b.i) * 0.4 + (1 - T0) * 0.5, x = b.end[0] - (b.i % 2 ? -1 : 1) * 20, hot = b.i === 0 ? E.sio(seg(t, q.easy, q.easy + 0.25)) * (1 - 0.6 * E.sio(seg(t, q.firstE + 0.3, q.firstE + 1))) : 0; const [px, py] = C.p(x, lerp(b.end[1], y, E.outQ(T0))); L.sign(ctx, px, py, 62 * C.z * (1 + 0.09 * hot), text, { r: sw, bright: hot, u: E.outC(clamp(T0 * 1.7)), ropes: C.p(x, b.end[1] + 4) }); });
  const look = clamp(g * 1.2);
  if (!L.unseen(kid[0], kid[1] - 75 * C.z, 110 * C.z)) K.du(ctx, kid[0], kid[1], 150 * C.z, t, { pose: 'up', kid: 1, dir: 1, look: 0.25 + 0.75 * look, light: [-1, -0.25], rim: '#ffe2a4', rimA: 0.9 });
  L.grassFront(ctx, t, 1010 + 90 * (C.z - 1), 60, { high: 130 * (0.7 + 0.3 * C.z), col: '#100829' });
  foot(ctx, 0.42);
}
/** The other tree hangs from the machine in the sky: the difficult things first, and where the easy ones should come it stops */
function machineTree(ctx, C, t, d) {
  const q = Q11(), stop = shake(t, q.back + 0.52, { f: 2.2, d: 3.2, a: 9 }), CC = { ...C, p: (x, y) => C.p(x + stop * (y + 260) / 700, y), m: (pts) => pts.map((v) => { const s = C.p(v[0] + stop * (v[1] + 260) / 700, v[1]); return [...s, ...v.slice(2)]; }) };
  const disc = C.p(1700, -72), on = E.sio(seg(t, q.r12 - 0.2, q.r12 + 0.3));
  wash(ctx, disc[0], disc[1], 900 * C.z, '#2f9fd0', 0.5 * on, { core: 0.3 });
  const spot = C.p(1700, GROUND + 18); wash(ctx, spot[0], spot[1], 430 * C.z, '#2aa5cf', 0.55 * on * clamp(d * 1.3), { sy: 0.16, core: 0.5 });
  const limbs = L.tree(ctx, CC, t, { ...ITSTREE, limbs: aged(ITSTREE.limbs, BRANCHES().its, t), grown: d, cold: true, light: [0, -1], seed: 90 });
  if (!L.unseen(disc[0], disc[1], 260 * C.z)) K.machine(ctx, disc[0], disc[1], 118 * C.z * on, t, { think: 1, on: 1 });
  limbs.forEach((b) => { const text = ['ALGEBRA', 'READ', 'COUNT'][b.i], y = [170, 306, 444][b.i], x = b.end[0] - (b.i % 2 ? 1 : -1) * 16, [px, py] = CC.p(x, lerp(b.end[1], y, E.outQ(b.u))); L.sign(ctx, px, py, 62 * C.z, text, { r: 0.05 * Math.sin(t * 1.9 + b.i) + (1 - b.u) * -0.5, cold: true, u: E.outC(clamp(b.u * 1.7)), ropes: CC.p(x, b.end[1] + 4) }); });
}
shot({ id: '3.11', rows: ['3.11', '3.12'], pre: (R, T) => R['3.11'] - T.clip('A3').end, screen: [1112, 812, 30], draw: trees, get out() { return crownToSheet; } });

// =====================================================================================================================
// 3.13 – 3.15  One ride: you make your bed half asleep; under it lie the blankets of everybody before you, down into the mist
// =====================================================================================================================
const Q13 = times('3.13', (S) => ({
  r: S.r('3.13'), bed: S.w('bed'), half: S.w('half'), asleep: S.we('asleep'), phone: S.w('phone'), wedged: S.w('wedged'), shoulder: S.w('shoulder'), shoulderE: S.we('shoulder'),
  r14: S.r('3.14'), nothing: S.w('nothing', 0, '3.14'), practice: S.w('practice', 0, '3.14'), before: S.w('before', 0, '3.14'), born: S.we('born', 0, '3.14'),
  r15: S.r('3.15'), millions: S.w('millions', 0, '3.15'), years: S.w('years', 0, '3.15'), algebra: S.w('algebra', 0, '3.15'), few: S.w('few', 0, '3.15'), thousandE: S.we('thousand', 0, '3.15'), next: S.r('3.16'),
}));
const BED = { y: 0.6, x0: -0.98, x1: 0.98, z1: 1.56 }, SUN13 = [-0.82, 0.4, 0.4];
const bedCam = (t, more = {}) => { const q = Q13(); return view({ ...viewWay(t, { x: 0.3, y: 1.34, z: -1.05, yaw: 0.0, pitch: 0.17, F: 1420 }, [
  [q.r - 0.2, q.r14 - q.r, { x: 0.2, y: 1.38, z: -0.96, yaw: 0.03, pitch: 0.19 }, E.sio],
  [q.r14 - 0.12, q.nothing - q.r14 + 0.5, { x: -1.5, y: 0.42, z: -1.66, yaw: 0.6, pitch: 0.03, F: 1400 }, E.io], // over the foot of the bed and down
  [q.nothing + 0.36, q.practice - q.nothing - 0.2, { x: -1.56, y: -0.05, z: -1.72, yaw: 0.6, pitch: 0.0 }, E.sio],
  [q.practice - 0.55, q.born - q.practice - 0.04, { x: -1.72, y: -2.5, z: -1.9, yaw: 0.56, pitch: -0.05 }, E.sio], // past everybody before you
  [q.born - 0.85, q.r15 - q.born + 1.25, { x: -7.0, y: -3.05, z: -11.4, yaw: 0.72, pitch: 0.0 }, E.io], // the whole tower
  [q.r15 + 0.3, q.years - q.r15 + 0.2, { x: -6.6, y: -2.95, z: -10.9, yaw: 0.71 }, E.sio],
  [q.years + 0.3, q.algebra - q.years + 0.05, { x: -1.12, y: 0.74, z: -1.72, yaw: 0.33, pitch: 0.07 }, E.io], // up to the thin cloth on top
  [q.algebra + 0.3, q.next - q.algebra, { x: -0.86, y: 0.6, z: -1.5, yaw: 0.26, pitch: 0.06 }, E.sio],
]), ...more }); };
/** Two strokes of your hands, towards the window: each pushes a ridge of cloth over the bed and leaves it smoother */
const bump = (d, w) => Math.exp(-((d / w) ** 2));
const STROKES = () => { const q = Q13(); return [[q.half + 0.12, 1.15, 0.2, 0.15], [q.shoulder - 0.2, 1.05, 0.17, 0.13]]; }; // begins, lasts, how far the hands go, how high the ridge is
function sheetAt(t) {
  const q = Q13(), big = sheetAt.big(t), bigZ = lerp(0.55, 0.12, seg(t, q.r - 0.2, q.bed + 0.2)), calm = 1 - 0.72 * E.sio(seg(t, q.half, q.shoulderE + 0.3));
  const runs = STROKES().map(([a, d, , h]) => { const u = seg(t, a + 0.1, a + d + 0.55); return { x: lerp(0.32, -1.16, E.sio(u)), h: u > 0 && u < 1 ? h * Math.sin(Math.PI * Math.min(1, u * 1.15 + 0.02)) ** 0.8 : 0 }; });
  return (x, z) => {
    const slant = 0.2 * x + 0.03 * Math.sin(3.1 * x + 1);
    let y = big * bump(z - bigZ - slant * 0.5, 0.3 + 0.1 * big) * (0.86 + 0.1 * Math.cos(2.3 * x + t * 2) + 0.05 * Math.sin(7 * x - t * 3));
    for (const r of runs) if (r.h > 0.002) y += r.h * bump(x - r.x - 0.24 * (z - 1.1) - 0.03 * Math.sin(5 * z), 0.105) * (0.3 + 0.7 * bump(z - 1.0, 0.85)) * (0.88 + 0.12 * Math.cos(5 * z + r.x * 4));
    return y + calm * (0.02 * Math.sin(8.5 * x + 3.2 * z + 1.7 * Math.sin(2.1 * z + 0.8)) + 0.013 * Math.sin(13 * x - 7.5 * z + 2.4 * Math.sin(3 * x)) + 0.02 * bump(x - 0.5 * z + 0.3, 0.07) + 0.018 * bump(x + 0.42 * z - 0.62, 0.06));
  };
}
/** The sheet is thrown up before the lens and comes down on "bed" */
sheetAt.big = (t) => { const q = Q13(); return 1.12 * E.sio(seg(t, q.r - 0.62, q.r - 0.14)) * (1 - E.sio(seg(t, q.r - 0.04, q.bed + 0.22))); };
/** Your two palms [x, y, z] and how far your back is bent: up with the sheet, down with it, then the two strokes */
const thrown = (t) => { const q = Q13(); return 1 - E.io(seg(t, q.r + 0.02, q.bed + 0.18)); };
const strokeAt = (t) => STROKES().reduce((s, [a, d, far], i) => s + far * E.sio(seg(t, a, a + d)) - (i ? 0 : far * 0.8 * E.sio(seg(t, a + d + 0.25, a + d + 1.05))), 0);
const beds = (t) => { const up = thrown(t), s = strokeAt(t), h = sheetAt(t), lay = (x, z, w) => { const X = x - s * w + 0.02 * up; return [X, lerp(Math.min(BED.y + h(X, z), BED.y + 0.1) + 0.012, 1.52, up), z]; }; return [lay(0.42, 0.98, 1), lay(0.3, 1.36, 0.92)]; };
const bentAt = (t) => 0.93 - 0.5 * thrown(t) + 0.85 * strokeAt(t);
function bedroom(ctx, V, t) {
  const wall = 3.3, q = Q13();
  ctx.fillStyle = '#2c2464'; ctx.fillRect(-80, -80, 2080, 1240);
  face(ctx, V, [[-1.75, -1, wall], [3.4, -1, wall], [3.4, 4, wall], [-1.75, 4, wall]], [[-1.7, 2, wall], [2.6, 2, wall], '#5d4c98', '#443a86', '#241d58'], [[[2.6, 3, wall], [0.4, 1.6, wall], '#1a1548', 0.9], [[0, 0.3, wall], [0, 1.2, wall], '#1a1548', 0.8]]);
  // the light of the window lies slanted on the wall behind you
  const M = (u, v) => [0.1 + 1.55 * u + 0.34 * v, 2.62 - 1.25 * v - 0.16 * u, wall - 0.01], c = V.p(...M(0.4, 0.4)); wash(ctx, c[0], c[1], 760, '#ff9a5c', 0.34);
  for (const [u0, v0, u1, v1] of [[0, 0, 0.47, 0.46], [0.53, 0, 1, 0.46], [0, 0.54, 0.47, 1], [0.53, 0.54, 1, 1]]) face(ctx, V, [M(u0, v0), M(u1, v0), M(u1, v1), M(u0, v1)], '#eda98c', [[M(u0, v0), M(u1 + 0.3, v1 + 0.2), '#ffe0a6', 0.95]]);
  // the wall with the window itself, on the left
  face(ctx, V, [[-1.75, -1, 0.2], [-1.75, 4, 0.2], [-1.75, 4, wall], [-1.75, -1, wall]], '#2f2768', [[[-1.75, 0.4, 2], [-1.75, 1.4, 2], '#17123f', 0.9]]);
  const w = [[-1.74, 0.95, 1.0], [-1.74, 2.6, 1.0], [-1.74, 2.6, 2.85], [-1.74, 0.95, 2.85]]; face(ctx, V, w, [[-1.74, 2.6, 2], [-1.74, 0.95, 2], '#c97f8e', '#f6ad86', '#ffd59a'], [[[-1.74, 2.6, 2.8], [-1.74, 1.7, 2.6], '#8d5f98', 0.7]]);
  for (const z of [1.95]) face(ctx, V, [[-1.73, 0.95, z - 0.03], [-1.73, 2.6, z - 0.03], [-1.73, 2.6, z + 0.03], [-1.73, 0.95, z + 0.03]], '#6a5a9e'); face(ctx, V, [[-1.73, 1.76, 1.0], [-1.73, 1.82, 1.0], [-1.73, 1.82, 2.85], [-1.73, 1.76, 2.85]], '#6a5a9e');
  // a thin curtain breathes in front of it
  const cu = (z, y) => V.p(-1.66 + 0.05 * Math.sin(z * 7 + t * 1.3) * (2.9 - y) * 0.5, y, z + 0.06 * Math.sin(t * 0.9 + y) * (2.8 - y)); fill(ctx, poly([...Array.from({ length: 9 }, (_, i) => cu(2.5 + i * 0.07, 2.9)), ...Array.from({ length: 9 }, (_, i) => cu(3.06 - i * 0.07, 0.75))].map((v) => v.slice(0, 2))), 'rgba(232,170,160,.7)');
  const l = V.p(-1.9, 1.8, 1.6); wash(ctx, l[0], l[1], 900, '#ff8a4c', 0.4);
  void q;
}
/** Early light over the mist: other towers stand far away, everybody has one */
function mistWorld(ctx, V, t) {
  const yh = 540 + Math.tan(V.pitch) * V.F, far = (az, Y, D) => V.p(V.x + D * Math.sin(az), Y, V.z + D * Math.cos(az)), q = Q13();
  ctx.fillStyle = grad(ctx, 0, yh - 900, 0, yh + 60, '#231c5c', [0.42, '#5a448e'], [0.74, '#b0708f'], [0.92, '#ee9f82'], [1, '#ffcf96']); ctx.fillRect(-80, -80, 2080, 1240);
  speck(ctx, 1960, 0, 700, yh - 60, '#1d174f', 0.85);
  const glowX = 960 + Math.tan(-0.62 - V.yaw + 0.35) * V.F; L.grainLight(ctx, Math.max(-160, glowX), yh + 10, 900, '#ffd79a', 0.85, { sy: 0.62 });
  for (const [az, e, w, h] of [[-0.1, 0.2, 760, 30], [0.42, 0.3, 900, 26], [0.95, 0.16, 820, 34], [0.2, 0.1, 560, 16], [1.2, 0.26, 700, 24], [0.7, 0.07, 480, 13]]) { const x = 960 + Math.tan(clamp(az - V.yaw, -1.2, 1.2)) * V.F + t * 4 - 1600, y = yh - e * V.F, b = blob([[x - w / 2, y, 1], [x - w * 0.2, y - h * 0.8], [x + w * 0.12, y - h * 0.5], [x + w * 0.28, y - h], [x + w / 2, y, 1], [x, y + h * 0.4]], 0.9); fill(ctx, b, '#6d4a8c'); clipTo(ctx, b, () => speck(ctx, x - w * 0.4, y + h, x, y - h, '#ffb58c', 0.9)); }
  // land under the mist, from far to near, and the towers of the others
  const land = [[70, -8.5, '#c98a94', '#f3b592', 0.10], [44, -9.6, '#a2708e', '#e39c8a', 0.17], [27, -10.4, '#6f5088', '#c27f88', 0.25]];
  const towers = [[1, [0.36, 1.6], [0.98, 0.7]], [2, [0.62, 2.4], [1.22, 1.2], [0.12, 0.6]]];
  land.forEach(([D, Y, col, lit, r], i) => {
    for (const [at, ...list] of towers) if (at === i) for (const [az, top] of list) { const a = far(az, top - 2.6, D + 3), k = a[2], h = (top + 7) * k, s = rrect(a[0] - 1.05 * k, a[1], 2.1 * k, h, 3); fill(ctx, s, mixc(col, '#4a3a80', 0.35)); clipTo(ctx, s, () => { for (let j = 0; j < 20; j++) line(ctx, [[a[0] - 1.1 * k, a[1] + j * 0.42 * k], [a[0] + 1.1 * k, a[1] + j * 0.42 * k]], rgba(lit, 0.55), 0.05 * k); speck(ctx, a[0] - 1.05 * k, 0, a[0] + 0.3 * k, 0, '#ffc896', 0.9); }); fill(ctx, rrect(a[0] - 1.15 * k, a[1] - 0.3 * k, 2.3 * k, 0.34 * k, 0.1 * k), '#f3c9a8'); }
    const pts = Array.from({ length: 27 }, (_, j) => { const az = lerp(-1.1, 1.75, j / 26), a = V.yaw + clamp(az - V.yaw, -1.15, 1.15); return far(a, Y + 3 * Math.sin(az * 5 + i * 2.1) * r * 6 + 1.6 * Math.sin(az * 11 + i), D).slice(0, 2); });
    const s = poly([...pts, [2200, 1500], [-300, 1500]]); fill(ctx, s, col); const ym = Math.min(...pts.map((p) => p[1])); clipTo(ctx, s, () => { speck(ctx, 0, ym - 10, 300, ym + 300, lit, 0.85); });
    ctx.fillStyle = grad(ctx, 0, ym + 10, 0, ym + 260, 'rgba(236,170,150,0)', [0.55, rgba('#dfa19c', 0.55)], [1, rgba('#c08aa0', 0.7)]); ctx.fillRect(-80, ym + 10, 2080, 1300);
  });
  // drifting veils
  for (let i = 0; i < 5; i++) { const y = far(0.5, -7.4 - i * 0.9, 20 - i * 2.4)[1], x = 960 + ((i * 760 + t * (26 + 9 * i)) % 3600) - 1800 - (V.yaw - 0.5) * 500; wash(ctx, x, y, 900, '#e9b0a0', 0.42, { op: 'source-over', sy: 0.14, core: 0.4 }); }
  void q;
}
const FLAG = () => { const c = ['#e7b796', '#7d5b9c', '#ffe6b6'], one = ['HANDS', 64, 238, 206], two = ['MILLIONS OF YEARS', 628, 232, 132], make = (k, lines) => L.bannerPlate(`hands ${k}`, 1780, 350, c, lines); return [make(0, []), make(1, [one]), make(2, [one, two])]; };
/** One of the cloths streams out into the morning wind and says how long it took */
function handsFlag(ctx, V, t) {
  const q = Q13(), out = E.outC(seg(t, q.r15 - 0.4, q.r15 + 0.34)); if (out <= 0.02) return;
  const [p0, p1, p2] = FLAG(), len = 9.5 * out, H = 1.86, wave = (u) => u * (0.16 * Math.sin(u * 9 - t * 5.2) + 0.05 * Math.sin(u * 21 - t * 7)), dir = [Math.cos(0.5), Math.sin(-0.5)];
  const at = (u, v) => [0.94 + dir[0] * len * u + 0.35 * wave(u + 0.06), -1.5 - v * H * (1 - 0.06 * u) + wave(u) - 0.2 * u, -0.1 + dir[1] * len * u];
  const second = seg(t, q.millions - 0.1, q.years + 0.12), first = seg(t, q.r15 - 0.12, q.r15 + 0.16);
  const im = second > 0 ? [p1, p2] : [p0, p1], w = second > 0 ? 0.34 + 0.66 * second : first * 0.36;
  L.flagCloth(ctx, V, im, at, { n: 84, tone: (u) => 0.8 * Math.cos(u * 9 - t * 5.2 + 0.5) * (0.25 + 0.75 * u) - 0.18, seen: (u) => (u < w ? 1 : 0) });
}
const THINTOP = ['ALGEBRA', 750 - textW('ALGEBRA', { size: 236, font: 'serif' }) / 2, 238, 236];
const THIN = () => { const c = ['#efdccb', '#a48ab8', '#fff6dc']; return [L.bannerPlate('thin 0', 1500, 400, c, []), L.bannerPlate('thin 1', 1500, 400, c, [THINTOP]), L.bannerPlate('thin 2', 1500, 400, c, [THINTOP, ['A FEW THOUSAND', 750 - textW('A FEW THOUSAND', { size: 96, font: 'serif' }) / 2, 348, 96]])]; };
/** The thinnest cloth of all floats down on top */
const thinAt = (t) => { const q = Q13(); return E.outC(seg(t, q.algebra - 0.62, q.algebra + 0.12)); };
function thinCloth(ctx, V, t) {
  const q = Q13(), e = thinAt(t); if (e <= 0) return;
  const up = (1 - e) * 1.5, a = 0.1 * (1 - e) + 0.006, w = (u, v) => a * Math.sin(u * 7 + t * 5 + v * 2), [p0, p1, p2] = THIN(), k = seg(t, q.few - 0.06, q.thousandE - 0.05), g = seg(t, q.algebra - 0.03, q.algebra + 0.3);
  const x = (u) => -0.93 + 1.86 * u; // lying part, then the part that hangs over the edge
  L.flagCloth(ctx, V, [p0], (u, v) => [x(u) + 0.02, 0.625 + up + w(u, v), 0.42 - 0.485 * v], { n: 24, tone: (u) => 0.35 - 0.5 * u });
  L.flagCloth(ctx, V, k > 0 ? [p1, p2] : [p0, p1], (u, v) => [x(u) + 0.03 * (1 - e) * v, 0.625 + up + w(u, 0.5 + v) - v * (0.47 - 0.1 * (1 - e)), -0.075 - 0.02 * v * Math.sin(u * 8 + t * 1.7) - 0.3 * (1 - e) * v], { n: 40, tone: (u) => -0.12 - 0.22 * u + 0.12 * Math.sin(u * 8 + t * 1.7 + 0.8), seen: (u) => (u < (k > 0 ? k * 1.05 : g * 1.05) ? 1 : 0) });
}
/** Whoever throws the sheet, as a shadow on it: 1 = in the shadow. x and y in metres over the bed */
const throwerAt = (x, y) => { const rod = (a, b, r) => { const [dx, dy] = [b[0] - a[0], b[1] - a[1]], u = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)); return clamp((r - Math.hypot(x - a[0] - u * dx, y - a[1] - u * dy)) / 0.05 + 0.5); }; return Math.max(rod([0.325, 0.6], [0.335, 0.61], 0.1), rod([0.36, -0.4], [0.35, 0.27], 0.165), rod([0.345, 0.3], [0.335, 0.55], 0.045), rod([0.235, 0.36], [-0.12, 0.74], 0.05), rod([0.465, 0.36], [0.72, 0.82], 0.05)); };
/** The sheet itself: h = its height over the bed, big = how high it is thrown. The window lies on it as a pane of light, a thrown sheet lets the morning through */
function thrownSheet(ctx, V, t, h, big, { hands = beds(t), free = 0 } = {}) {
  const q = Q13(), S = SUN13.map((v) => v / Math.hypot(...SUN13)), near = V.p(0, BED.y, 0), through = clamp(big * 1.5 - 0.3);
  const pane = (x, z) => { const u = (x + 0.62 * z + 0.34) / 1.05, v = (z - 0.5) / 0.85, e = (a, b, w) => clamp((a - b) / w + 0.5), bar = (w, c) => clamp(Math.abs(w - c) / 0.05 - 0.5); return e(u, 0, 0.05) * e(1, u, 0.05) * e(v, 0, 0.06) * e(1, v, 0.06) * bar(u, 0.5) * bar(v, 0.52); };
  const shades = hands.map(([x, , z]) => [x + 0.2 + 0.9 * thrown(t), z + 0.02]), top = (x) => { let m = 0; for (let z = 0; z < 1; z += 0.1) m = Math.max(m, h(x, z)); return m; }, tops = big > 0.02 ? Array.from({ length: 41 }, (_, i) => top(lerp(-1, 1, i / 40))) : null;
  const corner = [V.p(BED.x0, 1.2, 0), V.p(BED.x1, 1.2, BED.z1), V.p(BED.x0, -0.1, -0.04), V.p(BED.x1, -0.1, -0.04), V.p(BED.x0, 0.2, BED.z1)], xs = corner.map((c) => c[0]), ys = corner.map((c) => c[1]), box = t < q.bed + 0.6 ? undefined : [Math.min(...xs) - 60, Math.min(...ys) - 60, Math.max(...xs) + 60, Math.max(...ys) + 60];
  L.lightMap(ctx, L.SHEETS, (g) => L.relief(g, V, { x0: BED.x0, x1: BED.x1, z0: -0.05, z1: BED.z1, floor: BED.y, h, nx: 52, nz: near[2] > 300 ? 74 : 26, hem: { light: (x) => 0.15 + 0.1 * Math.sin(17 * x + 2 * Math.sin(5 * x)) + 0.16 * clamp(-x), drop: (x) => h(x, -0.05) + 0.13 + 0.02 * Math.sin(9 * x) + 1.2 * clamp(big * 3) }, light: (x, z, n, y) => {
    const d = Math.max(0, n[0] * S[0] + n[1] * S[1] + n[2] * S[2]), lit = Math.max(pane(x + y * 0.5, z), 0.7 * free) * (1 - 0.86 * Math.max(...shades.map(([a, b]) => bump((x - a) / 1.7, 0.12) * bump(z - b, 0.09))));
    const rim = tops ? clamp(1 - (tops[Math.round(clamp((x + 1) / 2) * 40)] - y) / 0.3) ** 2 * clamp(big * 2.4) * (z < 1 ? 1 : 0) : 0; // the light shines through the crest of the wave
    const morning = through > 0 && z < 0.9 ? through * clamp(y / 0.75 + 0.12) * (0.5 - 0.17 * x + 0.05 * Math.sin(6 * x + 2.4 * y)) * (1 - 0.8 * throwerAt(x, y)) : 0;
    return 0.1 + 0.34 * d + lit * (0.16 + 0.62 * d) + Math.max(0.62 * rim, morning);
  } }), { box });
}
function ride(ctx, t, { cloth = true, vignette = true } = {}) {
  const q = Q13(), V = bedCam(t), h = sheetAt(t), hands = beds(t), indoors = t < q.practice, near = V.p(0, BED.y, 0);
  if (indoors) { const rise = seg(t, q.r14 - 0.05, q.r14 + 0.72); if (rise > 0) { mistWorld(ctx, V, t); const y = lerp(1500, -80, E.sio(rise)); if (rise < 1) over(ctx, 0.999, (c) => { bedroom(c, V, t); c.save(); c.globalCompositeOperation = 'destination-out'; c.fillStyle = grad(c, 0, y - 420, 0, y, 'rgba(0,0,0,0)', [1, 'rgba(0,0,0,1)']); c.fillRect(-100, y - 420, 2120, 2400); c.restore(); }); } else bedroom(ctx, V, t); } else mistWorld(ctx, V, t);
  const f0 = V.p(0, L.TOWER.foot + 3.4, 0)[1], f1 = V.p(0, L.TOWER.foot + 0.7, 0)[1];
  if (f0 < 1100) over(ctx, 0.999, (c) => { L.tower(c, V, {}); c.save(); c.globalCompositeOperation = 'destination-out'; c.fillStyle = grad(c, 0, f0, 0, f1, 'rgba(0,0,0,0)', [0.55, 'rgba(0,0,0,.6)'], [1, 'rgba(0,0,0,1)']); c.fillRect(-100, f0, 2120, 1500); c.restore(); }); else L.tower(ctx, V, {});
  if (near[1] > -500 && near[1] < 1500) {
    // pillows at your side
    for (const x of [-0.6, 0.64]) { const a = V.p(x, BED.y + 0.02, 1.5), k = a[2]; solid(ctx, blob([[a[0] - 0.36 * k, a[1] - 0.02 * k], [a[0] - 0.33 * k, a[1] - 0.2 * k], [a[0], a[1] - 0.25 * k], [a[0] + 0.33 * k, a[1] - 0.19 * k], [a[0] + 0.36 * k, a[1]], [a[0], a[1] + 0.05 * k]], 0.9), { fill: '#a68cc0', light: [-1, -0.6], lit: '#ffe0b0', litW: 0.1 * k, shade: '#3f3380', shadeW: 0.2 * k }); }
    const free = E.sio(seg(t, q.r14 + 0.3, q.nothing + 0.4)); thrownSheet(ctx, V, t, h, t < q.bed + 0.4 ? sheetAt.big(t) : 0, { hands, free });
    const nod = E.sio(seg(t, q.half, q.asleep + 0.1)) - E.outC(seg(t, q.phone - 0.3, q.phone + 0.02)) + 0.6 * E.sio(seg(t, q.wedged, q.shoulder)), lift = 0.35 + 0.65 * E.sio(seg(t, q.wedged - 0.12, q.wedged + 0.36)), before = Math.min(hands[0][2], hands[1][2]) - 0.16;
    if (V.p(1.1, 1.2, 1.2)[1] > -300) over(ctx, 0.999, (c) => {
      L.youMakingBed(c, V, t, { at: [1.24, 1.18], hands, lean: bentAt(t), nod, lift, call: E.sio(seg(t, q.phone - 0.1, q.phone + 0.15)) * (1 - free), press: [1, 1].map(() => 1 - thrown(t)) });
      // the bed, its cloth and everything below hide what stands behind them
      c.save(); c.globalCompositeOperation = 'destination-out'; const hide = (pts) => { const a = pts.map((v) => V.p(...v)).filter((v) => v[3] > 0.08).map((v) => v.slice(0, 2)); if (a.length > 1) fill(c, poly([...a, [a.at(-1)[0], 1700], [a[0][0], 1700]]), '#000'); };
      for (let j = 0; j <= 14; j++) { const z = lerp(-0.05, before, j / 14); hide(Array.from({ length: 31 }, (_, i) => { const x = lerp(BED.x0, BED.x1, i / 30); return [x, BED.y + h(x, z), z]; })); }
      for (const x of [BED.x0, BED.x1]) hide(Array.from({ length: 15 }, (_, i) => { const z = lerp(-0.05, x > 0 ? BED.z1 : before, i / 14); return [x, BED.y + h(x, z), z]; })); c.restore();
    });
  }
  if (cloth) thinCloth(ctx, V, t);
  if (!indoors) handsFlag(ctx, V, t);
  if (t < q.r14 + 0.4) dust(ctx, t, [360, 300, 1180, 800], 26, '#ffe6b8', 0.6 * (1 - seg(t, q.r14, q.r14 + 0.4)), 13);
  if (vignette) foot(ctx, 0.5);
}
shot({ id: '3.13', rows: ['3.13', '3.14', '3.15'], draw: ride, get out() { return clothToFrame; } });

/** 3.12 → 3.13  A sheet is thrown up before the two trees, the morning shines through it and shows who throws it; where it comes down stands your bed */
const crownToSheet = { k: 'fn', lead: 0.64, dur: 0.7, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const q = Q13(), rise = E.sio(seg(t, q.r - 0.62, q.r - 0.16)), swap = E.sio(seg(t, q.r - 0.13, q.r + 0.05)), dy = 1050 * (1 - rise);
  if (swap >= 1) return after(ctx);
  before(ctx); if (rise > 0) thrownSheet(ctx, bedCam(t, { cy: 540 + dy }), t, sheetAt(t), sheetAt.big(t));
  if (swap > 0) over(ctx, swap, (c) => after(c));
} };

// =====================================================================================================================
// 3.16  What you got good grades for went first · 3.17  what nobody praised you for stays where it is. One room, one camera
// =====================================================================================================================
const Q16 = times('3.16', (S) => ({ r: S.r('3.16'), good: S.w('good'), grades: S.w('grades'), went: S.w('went'), first: S.w('first'), firstE: S.we('first'), r17: S.r('3.17'), nobody: S.w('nobody', 0, '3.17'), praised: S.w('praised', 0, '3.17'), turned: S.w('turned', 0, '3.17'), hard: S.w('hard', 0, '3.17'), onesE: S.we('ones', 0, '3.17'), next: S.r('3.18') }));
const roomWay = (t) => { const q = Q16(); return viewWay(t, { x: -1.0, y: 1.75, z: 1.62, yaw: 0, pitch: 0, F: 1500 }, [
  [q.r - 0.15, q.went - q.r - 0.17, { x: -1.35, y: 1.5, z: 0.36, yaw: 0.42, F: 1250, cx: 1040, cy: 580 }, E.sio], [q.went - 0.4, q.firstE - q.went + 0.4, { x: -1.3, y: 1.52, z: 0.27, yaw: 0.4 }, E.sio],
  [q.r17 - 0.22, q.praised - q.r17 + 0.1, { x: 0.02, y: 0.185, z: -0.98, yaw: 0.02, pitch: 0.0, F: 1340, cx: 960, cy: 540 }, E.io], [q.praised, q.next - q.praised, { x: 0.1, y: 0.17, z: -0.9, yaw: 0.0 }, E.sio]]); };
const roomCam = (t) => view(roomWay(t));
/** Table and chair stay close to the lens: we dive down between them, and they are out of the picture before we could see that their legs end nowhere */
const nearCam = (t) => { const q = Q16(), t0 = q.r17 - 0.22, w = roomWay(Math.min(t, t0)), e = E.sio(seg(t, t0, q.praised - 0.08)); return view({ ...w, y: w.y - 0.95 * e, z: w.z + 0.25 * e }); };
const partAt = (t) => { const t0 = Q16().r17 - 0.2; return E.sio(seg(t, t0, t0 + 0.68)); };
const SEEKER = [0.94, 2.25, 2.02];
/** Two long bands of sun on the floor. Each: its corners far (at the window) and near, always in the order [far, far, near, near] along its two edges */
const sunBands = (V) => [[1.36, 1.86], [1.94, 2.42]].map(([a, b]) => { const e = (z) => V.cut([[-2.5, 0.001, z], [3.4, 0.001, z - 1.5], [3.4, 0.001, z - 1.499]]).map((p) => p.slice(0, 2)), one = e(a), two = e(b); return one.length > 1 && two.length > 1 ? [one[0], two[0], two[1], one[1]] : null; }).filter(Boolean);
const sunBand = (ctx, [f0, f1, n1, n0], c = ['#ffd592', '#eda27e', '#a8688c'], a = 1) => { const s = poly([f0, n0, n1, f1]), x0 = lerp(f0[0], n0[0], 0.04), y0 = lerp(f0[1], n0[1], 0.04), x1 = lerp(f0[0], n0[0], 0.84), y1 = lerp(f0[1], n0[1], 0.84); ctx.save(); ctx.globalAlpha *= a; fill(ctx, s, grad(ctx, x0, y0, x1, y1, c[0], [0.5, c[1]], [1, c[2]])); clipTo(ctx, s, () => speck(ctx, x0, y0, x1, y1, '#fff1c0', 0.85)); ctx.restore(); };
/** Something tries, almost succeeds, slips: 0 → 1 → 0 with a little bounce */
const tug = (t, a, d = 0.42) => { const u = seg(t, a, a + d); return u < 1 ? E.out(u) * (1 + 0.05 * Math.sin(t * 40)) : Math.max(0, (1 - E.in(seg(t, a + d, a + d + 0.17)))) + (t > a + d + 0.17 ? 0.1 * Math.max(0, Math.sin((t - a - d - 0.17) * 15)) * Math.exp(-(t - a - d - 0.17) * 9) : 0); };
function childhood(ctx, t) {
  const q = Q16(), V = roomCam(t), off = [q.went - 0.32, q.went + 0.04, q.first + 0.06], lift = off.map((a) => seg(t, a, a + 0.82)), low = E.sio(seg(t, q.r17, q.praised));
  L.childRoom(ctx, V, t, { gone: (i) => lift[i], glint: (i) => { const a = q.good - 0.02 + i * 0.13; return Math.sin(Math.PI * seg(t, a, a + 0.62)) ** 0.8; } });
  // the long bands of sun on the floor
  for (const b of sunBands(V)) sunBand(ctx, b);
  // bed at the back, crumpled towel, and in front the shoe
  const t1 = tug(t, q.praised - 0.02, 0.44), t2 = tug(t, q.turned - 0.06, 0.4), t3 = tug(t, q.hard - 0.02, 0.44);
  const b0 = V.p(0.5, 0, 2.55), k = b0[2]; fill(ctx, poly([[b0[0] - 0.02 * k, b0[1] + 0.02 * k], [b0[0] + 3 * k, b0[1] + 0.02 * k], [b0[0] + 3.2 * k, b0[1] + 0.22 * k], [b0[0] + 0.5 * k, b0[1] + 0.2 * k]]), 'rgba(14,8,44,.62)'); L.unmadeBed(ctx, b0[0], b0[1] + 0.03 * k, k, t3);
  const h = V.p(0.33, 0, 0.72), hk = h[2]; fill(ctx, poly([[h[0] - 0.2 * hk, h[1] - 0.01 * hk], [h[0] + 0.2 * hk, h[1] - 0.03 * hk], [h[0] + 0.86 * hk, h[1] + 0.02 * hk], [h[0] + 0.5 * hk, h[1] + 0.09 * hk], [h[0] - 0.1 * hk, h[1] + 0.05 * hk]]), 'rgba(14,8,44,.62)');
  if (h[1] < 1500) { ctx.save(); ctx.translate(h[0], h[1] + 0.02 * hk); ctx.transform(1, 0, -0.1 * t2, 1 + 0.1 * t2, 0, 0); L.towelHeap(ctx, 0, 0, 0.25 * hk, 1, { live: true, high: 0.92 }); ctx.restore(); }
  const s = V.p(-0.2, 0, -0.26), sk = s[2] * 0.27 / 1140; if (s[3] > 0.2 && s[1] < 2900) { ctx.save(); ctx.translate(s[0], s[1] + 10); ctx.scale(sk, sk); ctx.translate(-650, -716); fill(ctx, poly([[90, 712], [1230, 700], [2600, 806], [2100, 868], [240, 760]]), 'rgba(14,8,44,.66)'); ctx.drawImage(L.openShoe(), 0, 0); L.shoeLaces(ctx, t1, t); ctx.restore(); }
  // the shaft of sun between window and wall
  if (V.y > 0.9) { const s = [[-1.72, 2.66], [0.28, 2.44], [0.7, 0.94], [-1.3, 1.16]].map(([x, y]) => V.p(x, y, 2.98)), far = (p, l) => [lerp(p[0], -1500, l), lerp(p[1], -900, l)], a = clamp((V.y - 0.9) / 0.5) * E.sio(seg(t, q.r + 0.3, q.good + 0.2)); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; fill(ctx, poly([far(s[0], 0.75), far(s[1], 0.6), s[1], s[2], s[3], far(s[3], 0.75)]), grad(ctx, 0, 0, s[2][0], s[2][1], 'rgba(255,196,138,.30)', [0.55, 'rgba(255,188,146,.13)'], [1, 'rgba(255,188,146,0)'])); ctx.restore(); } }
  // the machine and its small light
  const on = E.sio(seg(t, q.grades - 0.12, q.went - 0.34)), D = V.p(...SEEKER), low3 = along(t, D.slice(0, 2), [[q.r17 - 0.1, 0.9, [1560, 210], E.io]]), r = lerp(0.2 * D[2], 74, low), eye = [low3[0], low3[1] + 8 * Math.sin(t * 1.3)];
  if (on > 0) { const g = ctx; // drawn straight onto the picture, never through a layer: its light has to add up in the same way while it fades in
    if (t < q.r17 + 0.2) lift.forEach((u, i) => { if (u > 0 && u < 1) { const p = L.liftedFrame(g, V, i, E.io(u), SEEKER); wash(g, p[0], p[1], 0.5 * p[2], '#3cc2ec', 0.5 * (1 - u * 0.5) * E.sio(clamp(u * 5))); } });
    const seekW = 1 - E.sio(seg(t, q.r17 - 0.25, q.r17 + 0.1)), hop = [1, 2].map((i) => E.sio(seg(t, off[i] - 0.3, off[i] - 0.04))), f = ['x', 'y'].map((k) => L.FRAMED[0][k] + hop[0] * (L.FRAMED[1][k] - L.FRAMED[0][k]) + hop[1] * (L.FRAMED[2][k] - L.FRAMED[1][k])), c = V.p(f[0], f[1], 3); if (seekW > 0) over2(g, on * seekW * 0.62, eye, c, 0.52 * c[2], 0.75);
    if (t > q.r17 + 0.3) { const at = along(t, [s[0] - 0.06 * s[2], s[1] - 0.05 * s[2]], [[q.praised + 0.62, 0.4, [h[0], h[1] - 0.12 * hk], E.sio], [q.turned + 0.5, 0.46, [b0[0] + 0.85 * k, b0[1] - 0.24 * k], E.sio]]), rr = along(t, 210, [[q.praised + 0.62, 0.4, 230], [q.turned + 0.5, 0.46, 190]]), a = E.sio(seg(t, q.nobody - 0.1, q.praised - 0.05)) * (1 - 0.75 * E.sio(seg(t, q.onesE - 0.1, q.onesE + 0.35))) * (1 + 0.1 * Math.sin(t * 37) * (t1 + t2 + t3)); L.feelLight(g, eye, [at[0] + 6 * Math.sin(t * 5), at[1]], rr, { a, sy: 0.7 }); }
    over(g, on, (c1) => K.machine(c1, eye[0], eye[1], r, t, { think: 1, on: 1 }));
  }
  if (partAt(t) < 1) L.beforeTheLens(ctx, nearCam(t), { blue: on, apart: partAt(t) });
  dust(ctx, t, [120, 200, 1500, 800], 34, '#ffe6b8', 0.5, 21);
  foot(ctx, 0.5);
}
const over2 = (g, a, from, c, R, sy) => { g.save(); g.globalAlpha *= a; L.feelLight(g, from, c, R, { a: 1, sy }); g.restore(); };
shot({ id: '3.16', rows: ['3.16', '3.17'], draw: childhood, get out() { return bandsToWays; } });
/** 3.15 → 3.16  The thin cloth lifts off, comes towards us until it is all we see, and hangs on the wall again: as a framed certificate */
const clothToFrame = { k: 'fn', lead: 0.5, dur: 1.3, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const q = Q13(), V = bedCam(t), W = roomCam(t), f = L.FRAMED[0], [, , p2] = THIN(), a = E.sio(seg(u, 0, 0.45)), b = E.sio(seg(u, 0.51, 0.95)), flat = { p: (x, y) => [x, y, 1, 1] };
  const paper = (x, y) => { const s = Math.cos(f.r), n = Math.sin(f.r); return W.p(f.x + x * s - y * n, f.y + x * n + y * s, 2.97); };
  // at its nearest both sheets carry the word at the same place and in the same size
  const near = [-330, -354.7, 2250, 1434.7], clothRect = [-546, -17, 2467, 786], wide = 0.5 * (0.7797), high = 0.5 * 0.5399, on = E.sio(seg(u, 0.43, 0.59));
  if (u < 0.6) {
    ride(ctx, t, { cloth: false, vignette: false }); L.flagCloth(ctx, V, [THIN()[0]], (uu, v) => [-0.93 + 1.86 * uu + 0.02, 0.625 + 0.006 * Math.sin(uu * 7 + t * 5 + v * 2), 0.42 - 0.485 * v], { n: 24, tone: (uu) => 0.35 - 0.5 * uu });
    const at = (uu, v) => { const c = 0.006 * Math.sin(uu * 7 + t * 5 + (0.5 + v) * 2), p = V.p(-0.93 + 1.86 * uu, 0.625 + c - v * 0.47, -0.075 - 0.02 * v * Math.sin(uu * 8 + t * 1.7)), s = 50 * Math.sin(Math.PI * a) * Math.sin(uu * 7 + t * 9 + v); return [lerp(p[0], lerp(clothRect[0], clothRect[2], uu), a), lerp(p[1], lerp(clothRect[1], clothRect[3], v), a) + s, 0]; };
    const tone = (uu) => lerp(-0.12 - 0.22 * uu + 0.12 * Math.sin(uu * 8 + t * 1.7 + 0.8), -0.5 + 0.12 * Math.sin(uu * 7 + t * 9 + 1) * (1 - on), a), more = 0.95 * a;
    if (more > 0.01) L.flagCloth(ctx, flat, [bareCloth()], (uu, v) => at(uu, lerp(-more, 1 + more, v)), { n: 44, tone });
    L.flagCloth(ctx, flat, [p2], at, { n: 44, tone }); foot(ctx, 0.5);
  } else after(ctx);
  const gone = 1 - E.sio(seg(u, 0.955, 0.997)); if (on * gone > 0) { ctx.save(); ctx.globalAlpha *= on * gone; L.flagCloth(ctx, flat, [certSheet()], (uu, v) => { const p = paper(lerp(-wide, wide, uu), lerp(high, -high, v)); return [lerp(lerp(near[0], near[2], uu), p[0], b), lerp(lerp(near[1], near[3], v), p[1], b), 0]; }, { n: 24, tone: () => lerp(-0.5, 0, b) }); ctx.restore(); }
  void q;
} };
/** The same cloth without words, almost three times as high; the banner lies on its middle third, and nobody sees where it ends */
const bareCloth = () => plate('3.16 bare cloth', 1500, 1160, (c) => { c.fillStyle = '#efdccb'; c.fillRect(0, 0, 1500, 1160); speck(c, 0, 780, 0, 500, '#a48ab8', 0.6); speck(c, 1500, 0, 600, 0, '#a48ab8', 0.5); speck(c, 0, 0, 750, 0, '#fff6dc', 0.7); });
/** The sheet of the first certificate without its frame, cut from the framed one so that both lie exactly on each other */
const certSheet = () => plate('3.16 sheet', 816, 566, (c) => c.drawImage(L.certificate('ALGEBRA'), -42, -42));

// =====================================================================================================================
// 3.18  Everybody before you stands behind you, nobody behind the machine · 3.19 – 3.22  its empty way is a long table: here it practises
// =====================================================================================================================
const Q18 = times('3.18', (S) => ({ r: S.r('3.18'), machine: S.w('machine'), no: S.w('no'), anc: S.w('ancestors'), ancE: S.we('ancestors'),
  r19: S.r('3.19'), practice: S.w('practice', 0, '3.19'), itself: S.w('itself', 0, '3.19'), watch: S.w('watch', 0, '3.19'), again19: S.we('practice', 1, '3.19'),
  r20: S.r('3.20'), tries: S.w('tries', 0, '3.20'), proof: S.w('proof', 0, '3.20'), right: S.w('right', 0, '3.20'), away: S.we('away', 0, '3.20'), finds: S.w('finds', 0, '3.20'), proof2: S.w('proof', 1, '3.20'), holds: S.w('holds', 0, '3.20'), holdsE: S.we('holds', 0, '3.20'),
  r21: S.r('3.21'), doesnt: S.w("doesn't", 0, '3.21'), tries2: S.w('tries', 0, '3.21'), again: S.w('again', 0, '3.21'), all: S.w('all', 0, '3.21'), night: S.we('night', 0, '3.21'), sulk: S.w('sulking', 0, '3.21'), sulkE: S.we('sulking', 0, '3.21'),
  r22: S.r('3.22'), try: S.w('try', 0, '3.22'), grade: S.w('grade', 0, '3.22'), costs: S.w('costs', 0, '3.22'), nxt: S.w('next', 0, '3.22'), nothing: S.w('nothing', 0, '3.22'), nothingE: S.we('nothing', 0, '3.22'), next: S.r('3.23') }));
const ax = (z) => L.ITSWAY + L.AWAY[0] * z; // the middle of the table
const PROOF = { n: 23, far: 8.6, near: 2.05, left: 0.8, right: 1.95 };
/** The row: a long bend from the window to us */
const STONES = Array.from({ length: PROOF.n }, (_, i) => { const u = i / (PROOF.n - 1), z = lerp(PROOF.far, PROOF.near, u), s = (v) => 0.4 * Math.sin(v * 5.6 - 1.15) * (0.75 + 0.35 * v), x = ax(z) + s(u), e = 0.01, dx = (s(u + e) - s(u)) - L.AWAY[0] * (PROOF.far - PROOF.near) * e, dz = -(PROOF.far - PROOF.near) * e; return { i, x, z, turn: Math.atan2(-dx, -dz) }; });
const workCam = (t) => { const q = Q18(); return view(roundCam(t, viewWay(t, { x: -0.75, y: 1.02, z: -0.55, yaw: 0.05, pitch: 0.0, F: 1400, cx: 960 }, [
  [q.machine - 0.02, q.no - q.machine + 0.1, { x: 0.22, y: 1.0, z: -1.78, yaw: 0.1 }, E.sio], [q.no, q.ancE - q.no, { x: 0.27, y: 0.98, z: -2.0, yaw: 0.1 }, E.sio],
  [q.ancE - 0.02, q.practice - q.ancE + 0.1, { x: 2.72, y: 0.56, z: 0.72, yaw: 0.0, pitch: 0.0, F: 1280, cx: 1060 }, E.io], [q.practice, q.again19 - q.practice, { x: 3.1, y: 0.52, z: 0.72, pitch: -0.01, cx: 1280 }, E.sio],
  [q.again19 - 0.1, q.tries - q.again19 + 0.35, { x: 3.86, y: 1.5, z: -0.12, pitch: 0.2, F: 1150, cx: 1440 }, E.io], [q.right - 0.4, q.holdsE - q.right, { x: 3.72, y: 1.42, z: 0.3, pitch: 0.2, cx: 1420 }, E.sio],
  [q.doesnt - 0.2, q.sulkE - q.doesnt, { x: 3.9, y: 1.62, z: -0.1, pitch: 0.215, cx: 1450 }, E.sio], [q.r22 - 0.2, q.grade - q.r22 + 0.25, { x: 2.62, y: 1.2, z: -0.16, yaw: 0.0, pitch: 0.5, F: 1340, cx: 1000 }, E.io], [q.grade, q.next - q.grade, { x: 2.62, y: 1.16, z: -0.1, pitch: 0.51 }, E.sio]]))); };
// every try: [starts, seconds from stone to stone, the stone that is missing (−1: none), when the row stands up again]
const tryList = () => { const q = Q18(); return [
  { at: q.tries + 0.05, dt: 0.054, gap: 17, up: q.doesnt - 0.05 }, { at: q.doesnt + 0.36, dt: 0.026, gap: 10, up: q.tries2 - 0.08 }, { at: q.tries2 + 0.12, dt: 0.024, gap: 14, up: q.again + 0.12 },
  { at: q.again + 0.34, dt: 0.022, gap: 6, up: q.all - 0.06 }, { at: q.all + 0.12, dt: 0.02, gap: 18, up: q.night - 0.02 }, { at: q.night + 0.18, dt: 0.02, gap: 12, up: q.sulk - 0.34 }, { at: q.sulk - 0.12, dt: 0.026, gap: -1, up: 1e9 }]; };
const LEAN = 1.2, FALL = 0.24;
const chainAt = (t) => { const all = tryList(); let k = 0; while (k < all.length - 1 && t >= all[k].up + 0.2) k++; const T = all[k], back = seg(t, T.up, T.up + 0.2); return { ...T, k, back, fall: (i) => { if (T.gap >= 0 && i >= T.gap) return 0; const u = (t - T.at - i * T.dt) / FALL; if (u <= 0) return 0; const last = i === PROOF.n - 1 || i === T.gap - 1, m = last ? 1.5 : LEAN, f = u < 1 ? u ** 2.2 : 1 - (last ? 0.05 * Math.abs(Math.sin((u - 1) * 5)) * Math.exp(-(u - 1) * 2.6) : 0); return m * f * (1 - E.sio(back)); } }; }; // they rise evenly, not at a stroke
/** The place the wave has reached, [x, z]; the machine leans a little after it and comes back while the row stands up. A mean over the last fifth of a second, so it never hops */
const waveAt = (t) => { let sum = 0; for (let j = 0; j < 7; j++) { const T = chainAt(t - 0.03 * j); sum += clamp((t - 0.03 * j - T.at) / T.dt, 0, (T.gap > 0 ? T.gap : PROOF.n) - 1) * (1 - E.sio(T.back)); } const v = sum / 7, i = Math.min(PROOF.n - 2, Math.floor(v)); return [lerp(STONES[i].x, STONES[i + 1].x, v - i), lerp(STONES[i].z, STONES[i + 1].z, v - i)]; };
/** The stone that is missing changes from try to try. How much of stone i is there (0 … 1) and how high it still hangs: the old gap is filled from above while the row stands up, the new one fades away */
const thereAt = (i, t) => {
  const q = Q18(), all = tryList(); let a = 1, high = 0;
  all.forEach((T, k) => { if (T.gap !== i) return; const from = k ? all[k - 1].up + 0.15 : q.tries - 0.5, w = E.sio(seg(t, from, from + 0.14)), back = seg(t, T.up, T.up + 0.22); if (w <= 0 || back >= 1) return; a = Math.min(a, 1 - w * (1 - E.sio(clamp(back * 2)))); high = Math.max(high, w * 0.26 * (1 - E.inQ(back))); });
  return [a, high];
};
/** The row glows when it stands up again */
const flashAt = (t) => tryList().reduce((m, T) => Math.max(m, E.sio(seg(t, T.up - 0.02, T.up + 0.12)) * (1 - E.sio(seg(t, T.up + 0.12, T.up + 0.5)))), 0);
const setAt = (i) => { const q = Q18(); return q.practice - 0.62 + (q.again19 - q.practice + 0.42) * (i / (PROOF.n - 1)) ** 0.82; };
const day18 = (t) => { const q = Q18(); return along(t, 0, [[q.holdsE + 0.1, q.all - q.holdsE - 0.15, 1, E.sio], [q.night + 0.05, q.sulkE - q.night + 0.1, 2, E.sio]]); };
/** The window in the far wall of the workshop: m 0 = as wide as the world … 1 = its own size */
const holeAt = (m) => { const Z = 10.6, high = 26 * (1.825 / 26) ** m, mid = lerp(4.5, 1.875, m); return { Z, cx: ax(Z), w: 38 * (4.4 / 38) ** m, top: mid + high, sill: mid - high }; };
/** The dark room round the window: it closes like a frame round the view */
function windowWall(ctx, V, m, night) {
  if (m <= 0) return;
  const { Z, cx, w, top, sill } = holeAt(m), F = (x, y) => V.p(x, y, Z).slice(0, 2), wall = mixc('#241b56', '#0e1036', night), bar = mixc('#5a4486', '#20265e', night), rim = mixc('#ffc38a', '#8fb4f0', night);
  const [x0, y0] = F(cx - w, top), [x1, y1] = F(cx + w, sill), far = 3000;
  ctx.fillStyle = wall; ctx.fillRect(-far, -far, far + x0, 2 * far); ctx.fillRect(x1, -far, far, 2 * far); ctx.fillRect(x0 - 1, -far, x1 - x0 + 2, far + y0); 
  if (x0 > -80) clipTo(ctx, rrect(-80, -80, x0 + 80, 1240, 0), () => L.speck2(ctx, x0 + 30, 0, x0 - 360, 0, '#d07f86', '#4657ae', night, 0.55 * m)); if (x1 < 2000) clipTo(ctx, rrect(x1, -80, 2000 - x1, 1240, 0), () => L.speck2(ctx, x1 - 30, 0, x1 + 300, 0, '#b56a86', '#3d4ca0', night, 0.5 * m));
  ctx.fillStyle = wall; ctx.fillRect(x0 - 1, y1, x1 - x0 + 2, far);
  const k = V.p(cx, 1, Z)[2]; for (const [a, b, c, d] of [[-w, top, -w + 0.12, sill], [w - 0.12, top, w, sill], [-w, top, w, top - 0.12], [-w - 0.12, sill + 0.12, w + 0.12, sill - 0.04], [-w / 3 - 0.05, top, -w / 3 + 0.05, sill], [w / 3 - 0.05, top, w / 3 + 0.05, sill], [-w, lerp(top, sill, 0.42) + 0.04, w, lerp(top, sill, 0.42) - 0.04]]) { const [px, py] = F(cx + a, b), [qx, qy] = F(cx + c, d); fill(ctx, rrect(px, py, qx - px, qy - py, 0), bar); if (qx - px < 0.3 * k) fill(ctx, rrect(qx - 0.025 * k, py, 0.025 * k, qy - py, 0), rgba(rim, 0.8)); else fill(ctx, rrect(px, py, qx - px, 0.028 * k, 0), rgba(rim, 0.8)); }
}
/** The table top: the way in the meadow has turned into wood. The light of the window lies on it, drawn out long, pane by pane */
function longTable(ctx, V, m, night, t) {
  if (m <= 0) return; const Zn = -1.5, Zf = 9.4, WL = lerp(0.62, PROOF.left, m), WR = lerp(0.62, PROOF.right, E.io(m)), c = (z, s, y = 0) => [ax(z) + s, y, z];
  ctx.save(); ctx.globalAlpha *= m;
  const q = V.cut([c(Zn, -WL), c(Zn, WR), c(Zf, WR), c(Zf, -WL)]); if (q.length > 2) { const a = V.p(...c(Zf, 0)), b = V.p(...c(Math.max(0.4, V.z + 0.5), 0)), s = poly(q.map((p) => p.slice(0, 2))), wood = (z0, z1, s0, s1, col) => { const l = V.cut([c(z0, s0), c(z0, s1), c(z1, s1), c(z1, s0)]); if (l.length > 2) fill(ctx, poly(l.map((p) => p.slice(0, 2))), col); };
    for (const [o, d] of [[-WL, -1], [WR, 1]]) { const edge = V.cut([c(Zn, o), c(Zn, o, -0.1), c(Zf, o, -0.1), c(Zf, o)]); if (edge.length > 2) fill(ctx, poly(edge.map((p) => p.slice(0, 2))), mixc(d < 0 ? '#7a4664' : '#2a1746', '#12123c', night)); }
    fill(ctx, s, grad(ctx, 0, a[1], 0, Math.max(b[1], a[1] + 60), mixc('#d98f72', '#4a5bb0', night), [0.2, mixc('#9a5f74', '#2f3a86', night)], [0.55, mixc('#5f3d6c', '#20265e', night)], [1, mixc('#3d2959', '#141644', night)]));
    clipTo(ctx, s, () => {
      const day1 = 1 - night, far = V.p(...c(Zf, 0)), near = V.p(...c(Math.max(0.9, V.z + 0.9), 0)), y0 = far[1], y1 = Math.max(near[1], y0 + 80), warm = grad(ctx, 0, y0, 0, y1 + 120, rgba(mixc('#ffd08c', '#93a9f4', night), 0.95 * day1 + 0.4 * night), [0.3, rgba(mixc('#f2a276', '#6d80d8', night), 0.8 * day1 + 0.3 * night)], [0.7, rgba(mixc('#c9727a', '#4f60b8', night), 0.62 * day1 + 0.24 * night)], [1, rgba(mixc('#93527e', '#3c4a9c', night), 0.42 * day1 + 0.16 * night)]);
      for (const [o0, o1] of [[-1.8, -0.62], [-0.45, 0.78], [0.95, 2.2]]) for (const [z0, z1] of [[-0.6, 2.04], [2.2, 4.6], [4.86, 9.4]]) { const sh = V.cut([c(z0, o0 + 0.05 * (9.4 - z0)), c(z0, o1 + 0.05 * (9.4 - z0)), c(z1, o1 + 0.05 * (9.4 - z1)), c(z1, o0 + 0.05 * (9.4 - z1))]); if (sh.length > 2) { const one = poly(sh.map((p) => p.slice(0, 2))); fill(ctx, one, warm); clipTo(ctx, one, () => L.speck2(ctx, 0, y0 - 30, 0, y1 + 60, '#ffe2a6', '#b9c8ff', night, lerp(0.75, 0.3, night))); } }
      for (let i = 0; i < 9; i++) wood(Zn, Zf, -0.74 + i * 0.32, -0.733 + i * 0.32, 'rgba(18,10,48,.5)');
      speck(ctx, 960, 1200, 960, 760, '#120a34', 0.85);
    });
    wood(Zn, Zf, WR - 0.012, WR, mixc('#ffcf98', '#8fb4f0', night)); wood(Zn, Zf, -WL, -WL + 0.012, mixc('#ffcf98', '#8fb4f0', night)); }
  ctx.restore(); void t;
}
/** You, huge and cut off, and behind you everybody before you, as far as the sun */
function rowBehindYou(c, V, t) {
  L.forebears(c, V, t, { from: 3.05 });
  const [x, y, k] = V.p(...L.wayAt(L.YOURWAY, 1.62)); if (x > -700) { fill(c, poly([[x - 0.2 * k, y], [x + 0.26 * k, y], [x - 0.3 * k, y + 0.9 * k], [x - 1.1 * k, y + 0.9 * k]]), 'rgba(18,10,48,.5)'); K.du(c, x, y, 1.76 * k, t, { pose: 'stand', dir: -1, light: [0.6, -0.75], rim: '#ffe6a8', rimA: 1, look: 0.35 }); }
  L.grassFront(c, t, 1086, 46, { high: 210, col: '#120b38', seed: 40, x0: -300 - (V.x + 0.75) * 700, x1: 3300 - (V.x + 0.75) * 700 });
}
function proofPlace(ctx, t) {
  const q = Q18(), V = workCam(t); if (V.pitch > 0.8 || t > Q23().some) { ground(ctx, '#241a52'); roundPlace(ctx, V, t); return foot(ctx, 0.5); }
  const m = E.io(seg(t, q.ancE + 0.0, q.practice - 0.08)), day = day18(t), night = clamp(1 - Math.abs(day - 1) * 1.35), sun = along(t, 2.7, [[q.r19, q.holdsE - q.r19 + 0.4, 0.2, (v) => v], [q.holdsE + 0.4, 0.9, -3, E.in], [q.night + 0.1, 0.02, -2.5], [q.sulk - 0.5, 1.3, 1.7, E.sio]]);
  const outside = () => {
    L.farSky(ctx, V, day, sun, t);
    L.meadow(ctx, V, t, 1 - 0.999 * night * m, m > 0.9 ? 11 : 1.1);
    if (night > 0 && m > 0) { const hy = V.p(0, 0, 420)[1]; ctx.save(); ctx.globalAlpha *= night; ctx.fillStyle = '#10153f'; ctx.fillRect(-80, hy - 1, 2080, 400); ctx.restore(); }
    if (night < 1 && day < 1) over(ctx, 1 - night, (c) => rowBehindYou(c, V, t));
  };
  if (m <= 0.98) outside(); else { const { Z, cx, w, top, sill } = holeAt(m), a = V.p(cx - w, top, Z), b = V.p(cx + w, sill, Z); clipTo(ctx, rrect(a[0] - 2, a[1] - 2, b[0] - a[0] + 4, b[1] - a[1] + 4, 0), outside); } // only what the window shows
  windowWall(ctx, V, m, night); if (m > 0.98) tally(ctx, V, t, night);
  const round = V.x > 2.9 && t > q.nothing; if (round) roundPlace(ctx, V, t, null, false); if (m > 0 && V.x < 7.4) longTable(ctx, V, m, night, t); if (V.x > 7.6) { if (round) drawDisc(ctx, V, t); return foot(ctx, 0.5); }
  // the stones, from far to near; those that lie show their backs like shingles
  const T = chainAt(t), cy = V.y, shadeTo = [0.34, -0.42, -0.62], pose = STONES.map((s) => { const a = setAt(s.i), u = seg(t, a, a + 0.2); const [is, high] = t > q.tries - 0.5 ? thereAt(s.i, t) : [1, 0]; return { ...s, on: t > a, a: is * seg(t, a, a + 0.1), drop: high + (1 - E.inQ(u)) * 0.34 + (u >= 1 ? 0.012 * Math.abs(Math.sin((t - a - 0.2) * 22)) * Math.exp(-(t - a - 0.2) * 12) : 0), fall: t > q.tries ? T.fall(s.i) : 0, gone: is <= 0 }; }), here = pose.filter((p) => p.on && !p.gone), down = here.filter((p) => p.fall > 0.62).reverse(), up = here.filter((p) => p.fall <= 0.62); void cy;
  const flash = flashAt(t), opt = { night, shadeTo, shadeA: 1 - E.sio(seg(night, 0.25, 0.8)) }, stone = (p, g) => over(ctx, p.a, (c) => L.stone34(c, V, p.i, p, { ...opt, glow: g }));
  for (const p of down) stone(p, flash * 0.4);
  const board = seg(t, q.again19 + 0.1, q.again19 + 0.55), tick = seg(t, T.k === 6 ? T.at + (PROOF.n - 1) * T.dt + 0.2 : 1e9, T.k === 6 ? T.at + (PROOF.n - 1) * T.dt + 0.55 : 1e9 + 1), miss = T.gap > 0 ? T.at + (T.gap - 1) * T.dt + FALL : 1e9, sad = Math.exp(-Math.max(0, t - miss) * 6) * (t > miss ? 1 : 0);
  const no = seg(t, q.finds - 0.08, q.finds + 0.86), says = 0.13 * E.sio(clamp(no * 5)) * (1 - no) * Math.sin(no * TAU * 2.25); // "right away it finds out": the board shakes its head once, its box stays empty
  const signAt = [ax(1.9) + 1.02, 1.9], drawSign = () => { if (board <= 0) return; ctx.save(); const f = V.p(signAt[0], 0, signAt[1]); if (says) { ctx.translate(f[0], f[1]); ctx.rotate(says); ctx.translate(-f[0], -f[1]); } ctx.translate(0, (1 - E.back(board)) * -520); L.verdict(ctx, V, ...signAt, t, { tick, lit: tick > 0 ? 0.8 * E.sio(tick) : 0, night, shake: sad }); ctx.restore(); };
  let signDone = false; for (const p of up) { if (!signDone && p.z < signAt[1]) { drawSign(); signDone = true; } stone(p, t < q.again19 + 0.3 ? 0.55 * seg(t, setAt(p.i), setAt(p.i) + 0.1) * (1 - seg(t, setAt(p.i) + 0.1, setAt(p.i) + 0.45)) : flash * 0.4); } if (!signDone) drawSign();
  if (T.gap > 0 && t > q.tries) L.missing34(ctx, V, STONES[T.gap], seg(t, miss - 0.05, miss + 0.05) * (1 - T.back) * (0.55 + 0.45 * Math.sin((t - miss) * 13)));
  // the machine: behind it the way is empty; then it sets its own stones
  const place = clamp((t - setAt(0)) / (setAt(PROOF.n - 1) - setAt(0))), idx = clamp(place ** (1 / 0.82)) * (PROOF.n - 1), i0 = Math.floor(idx), a0 = STONES[i0], b0 = STONES[Math.min(PROOF.n - 1, i0 + 1)], home = [L.ITSWAY + 0.3, 1.2, 1.75], over3 = [lerp(a0.x, b0.x, idx - i0), 1.24 + 0.04 * Math.sin(t * 20), lerp(a0.z, b0.z, idx - i0)], wave = waveAt(t), rest = [lerp(ax(5) - 2.0, wave[0], 0.1), 1.72 + 0.03 * Math.sin(t * 1.2), lerp(5, wave[1], 0.1)];
  const g0 = E.io(seg(t, setAt(0) - 0.5, setAt(0) + 0.05)), g1 = E.io(seg(t, setAt(PROOF.n - 1) + 0.05, setAt(PROOF.n - 1) + 0.6)), P3 = home.map((v, i) => lerp(lerp(v, over3[i], g0), rest[i], g1)), D = V.p(...P3), r = 0.4 * D[2] * lerp(lerp(1, 0.42, Math.max(g0, 0)), 0.86, g1);
  if (D[3] > 0.4 && D[1] > -400) { const gl = V.p(P3[0], 0, P3[2]); wash(ctx, gl[0], gl[1], 1.3 * gl[2] * 0.9, '#2fa8d8', (0.4 + 0.3 * night) * (1 - g1), { sy: 0.24, core: 0.4 }); if (place > 0 && place < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const w = 0.24 * D[2]; fill(ctx, poly([[D[0] - r * 0.4, D[1]], [D[0] + r * 0.4, D[1]], [gl[0] + w, gl[1]], [gl[0] - w, gl[1]]]), grad(ctx, 0, D[1], 0, gl[1], 'rgba(90,214,246,.5)', [1, 'rgba(90,214,246,.04)'])); ctx.restore(); } K.machine(ctx, D[0], D[1], r, t, { think: 1, on: 1, k: 1 + 0.05 * flash }); }
  if (round) drawDisc(ctx, V, t);
  coinAndWords(ctx, V, t);
  foot(ctx, 0.5);
}
/** What every try costs: chalk strokes on the dark wall, five by five. Nobody counts along, there are simply more of them each time one looks */
function tally(ctx, V, t, night) {
  const q = Q18(); if (t < q.right - 0.6) return; const all = tryList(), missAt = (T) => T.at + (T.gap - 1) * T.dt + FALL + 0.12, first = missAt(all[0]), second = missAt(all[1]), third = missAt(all[2]), many = 108, a0 = q.all - 0.1, a1 = q.sulk + 0.1;
  const when = (i) => (i === 0 ? first : i === 1 ? second : i === 2 ? third : i === 3 ? third + 0.3 : a0 + (a1 - a0) * ((i - 4) / (many - 4)) ** 0.62), Z = 10.55, col = mixc('#e6cfe0', '#bcd2ff', night), a = 0.62 + 0.2 * night;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineCap = 'round';
  for (let i = 0; i < many; i++) { const u = seg(t, when(i), when(i) + 0.13); if (u <= 0) break; const five = Math.floor(i / 5), k = i % 5, colm = five % 4, row = Math.floor(five / 4), x0 = -7.3 + colm * 1.46 + 0.08 * rn(five), y0 = 3.42 - row * 0.74 + 0.06 * rn(five + 40), h = 0.52, jx = 0.03 * (rn(i * 3) - 0.5), A = k < 4 ? [x0 + k * 0.27 + jx, y0 + 0.05 * (rn(i) - 0.5)] : [x0 - 0.16, y0 - h * 0.78], B = k < 4 ? [x0 + k * 0.27 - 0.03 + jx, y0 - h] : [x0 + 1.0, y0 - h * 0.2], p = V.p(A[0], A[1], Z), r = V.p(lerp(A[0], B[0], u), lerp(A[1], B[1], u), Z); ctx.lineWidth = Math.max(2, 0.062 * p[2]) * (0.85 + 0.3 * rn(i * 7)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo((p[0] + r[0]) / 2 + 2 * (rn(i * 5) - 0.5) * 3, (p[1] + r[1]) / 2, r[0], r[1]); ctx.stroke(); }
  ctx.restore();
}
/** The tiny coin that falls out of the check: where it is, and how it stands. A breath sets it rolling to the right, off this table and on to the next */
const COIN = { r: 0.055, z: 1.86 };
const coinAt22 = (t) => {
  const q = Q18(), sx = ax(1.9) + 1.02, land = q.grade + 0.02, a = land - 0.4, X0 = ax(COIN.z) + 0.34, u = seg(t, a, land), go0 = q.nothing + 0.74, edge = ax(COIN.z) + PROOF.right, t1 = go0 + Math.sqrt((2 * (edge - X0)) / 7.4), fly = 0.27, t2 = t1 + fly;
  const hop = t > land ? 0.13 * Math.abs(Math.sin((t - land) * 8.5)) * Math.exp(-(t - land) * 4.2) : 0, turn = 0.95 + 13 * Math.exp(-Math.max(0, t - a) * 1.75) - 0.95 * E.io(seg(t, q.nothing + 0.44, go0 + 0.15));
  let X = lerp(sx - 0.02, X0, u), Y = u < 1 ? lerp(0.56, 0, u * u) : hop, lean = 0.05 * Math.sin(t * 9) * Math.exp(-Math.max(0, t - land) * 1.2);
  if (t > go0) X = X0 + 3.7 * Math.min(t - go0, t1 - go0) ** 2;
  if (t > t1) { const f = Math.min(1, (t - t1) / fly); X = edge + 4.9 * fly * f + 7.6 * (fly * f) ** 2; Y = 0.05 * Math.sin(Math.PI * f) - 0.2 * f * f; }
  if (t > t2) { const r = seg(t, t2, t2 + 1.1); X += 0.72 * (1 - (1 - r) ** 2.1); Y = -0.2 + 0.07 * Math.abs(Math.sin((t - t2) * 13)) * Math.exp(-(t - t2) * 7); const d = seg(t, t2 + 0.75, t2 + 1.5); lean = 1.5 * E.in(d) - (d > 0 && d < 1 ? 0.12 * Math.sin(t * 40) * d : 0); }
  return { on: u > 0, off: t > t1 + 0.03, /* clear of this table */ edge, X, Y, Z: lerp(1.86, COIN.z, u), turn, roll: -(X - X0) / COIN.r, lean };
};
/** What it is worth stands on the wood, big; a breath, and it is gone */
function coinAndWords(ctx, V, t) {
  const q = Q18(); if (t < q.r22 - 0.1) return;
  const Z0 = 0.9, base = ax(Z0) + 0.64, U = [1, 0, 0], Dn = [0, 0, -1], show = (a) => (i) => E.sio(seg(t, a + i * 0.016, a + i * 0.016 + 0.12));
  L.planeText(ctx, V, 'NEXT TO', [base - 0.02, 0.002, 1.54], U, Dn, 0.165, { font: 'serif', weight: 400, col: '#21134f', track: 0.02, show: show(q.nxt - 0.06) });
  L.planeText(ctx, V, 'NOTHING', [base + 0.02, 0.002, 1.215], U, Dn, 0.27, { font: 'serif', weight: 400, col: '#21134f', track: 0.02, show: show(q.nothing - 0.06) });
  const c = coinAt22(t); if (c.on && !c.off) L.coinInSpace(ctx, V, [c.X, c.Y, c.Z], COIN.r, { turn: c.turn, roll: c.roll, lean: c.lean, maxX: c.edge });
  const wind = seg(t, q.nothing + 0.5, q.nothingE + 0.68); if (wind > 0 && wind < 1) for (let i = 0; i < 7; i++) { const w = clamp(wind * 1.5 - i * 0.07), px = lerp(-300, 2500, E.sio(w)), py = 430 + 50 * i + 30 * Math.sin(i * 2.4); if (w > 0 && w < 1) line(ctx, Array.from({ length: 16 }, (_, j) => [px - j * 36, py + 16 * Math.sin(j * 0.5 + i + t * 3)]), '#fff2d8', 6 - (i % 3), { a: 0.6 * Math.sin(Math.PI * w), cap: 'round' }); }
}
shot({ id: '3.18', rows: ['3.18', '3.19', '3.20', '3.21', '3.22', '3.23', '3.24', '3.25'], draw: proofPlace, get out() { return roomOpens; } });
/** 3.17 → 3.18  The child's room goes dark, only its two bands of sun stay. They swing round and are the two ways in the meadow; the edge of the floor is the horizon */
const bandsToWays = { k: 'fn', lead: 0.46, dur: 1.46, fn(ctx, u0, before, after, t) {
  const u = u0 * 1.46; if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const W = workCam(t), rooms = sunBands(roomCam(t)), way = (x0) => { const z = W.z + 2.15, p = (zz, s) => W.p(...L.wayAt(x0, zz, s)).slice(0, 2); return [p(420, -0.62), p(420, 0.62), p(z, 0.62), p(z, -0.62)]; }, ways = [way(L.ITSWAY), way(L.YOURWAY)], e = E.io(seg(u, 0.12, 0.9)), dark = 0.95 * (u < 0.45 ? E.sio(seg(u, 0, 0.42)) : 1 - E.sio(seg(u, 0.45, 0.9)));
  if (u < 0.45) before(ctx); else after(ctx);
  ctx.save(); ctx.globalAlpha *= dark; ctx.fillStyle = '#1a1346'; ctx.fillRect(-80, -80, 2080, 1240); ctx.restore();
  const floorY = lerp(roomCam(t).p(0, 0, 3)[1], W.p(0, 0, 420)[1], E.io(u)); if (dark > 0) { ctx.save(); ctx.globalAlpha *= dark; ctx.fillStyle = grad(ctx, 0, floorY, 0, floorY + 420, '#3b2a6e', [1, '#1a1346']); ctx.fillRect(-80, floorY, 2080, 1240 - floorY); ctx.restore(); }
  const on = E.sio(seg(u, 0.06, 0.34)) * (1 - E.sio(seg(u, 0.72, 0.87))); if (on > 0) rooms.forEach((b, i) => { // the bands turn round the light: directions and lengths are mixed, not the corners
    const w = ways[i], src = (q) => [(q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2], end = (q) => [(q[2][0] + q[3][0]) / 2, (q[2][1] + q[3][1]) / 2], A = src(b), B = end(b), A2 = src(w), B2 = end(w), a0 = Math.atan2(B[1] - A[1], B[0] - A[0]), a1 = Math.atan2(B2[1] - A2[1], B2[0] - A2[0]), ang = lerp(a0, a1, e), len = lerp(Math.hypot(B[0] - A[0], B[1] - A[1]), Math.hypot(B2[0] - A2[0], B2[1] - A2[1]), e), M0 = src([0, 1].map((j) => src(rooms[j] ?? b))), own = 1 - E.sio(seg(u, 0.1, 0.36)), S = [lerp(M0[0], A2[0], e) + (A[0] - M0[0]) * own, lerp(M0[1], A2[1], e) + (A[1] - M0[1]) * own], N = [S[0] + len * Math.cos(ang), S[1] + len * Math.sin(ang)];
    const off = (q, k, o, an) => { const dx = q[k][0] - o[0], dy = q[k][1] - o[1], c = Math.cos(-an), s = Math.sin(-an); return [dx * c - dy * s, dx * s + dy * c]; }, put = (o, p, an) => [o[0] + p[0] * Math.cos(an) - p[1] * Math.sin(an), o[1] + p[0] * Math.sin(an) + p[1] * Math.cos(an)], mixP = (p, q) => [lerp(p[0], q[0], e), lerp(p[1], q[1], e)];
    sunBand(ctx, [0, 1, 2, 3].map((k) => { const far = k < 2; return put(far ? S : N, mixP(off(b, k, far ? A : B, a0), off(w, k, far ? A2 : B2, a1)), ang); }), ['#ffd592', '#eda27e', '#a8688c'].map((c, j) => mixc(c, ['#ffe0a0', '#c98a88', '#6a4880'][j], e)), on);
  });
  if (u > 0.45) over(ctx, 0.999 * E.sio(seg(u, 0.45, 0.56)) * (1 - E.sio(seg(u, 0.88, 1))), (c) => { rowBehindYou(c, W, t); c.globalCompositeOperation = 'source-atop'; c.globalAlpha *= dark; c.fillStyle = '#1a1346'; c.fillRect(-80, -80, 2080, 1240); });
} };

// =====================================================================================================================
// 3.23  The coin rolls on to the next table, there lies a towel as big as a hill · 3.24  From exactly above: an arm, a room, somebody.
// The loop, one thing after the other: pulled smooth, folded, folded, check · half a turn, crumpled, the check has gone · half a turn, folded, folded, check
// 3.25  Down to the edge of the table: it rains grades, thick as coins, until only one corner of the towel is left
// 3.25 → 3.26  The walls that folded up fall open again, behind them lies the hill before sunrise
// All of it stands in the workshop of the proofs, to the right of the long table
// =====================================================================================================================
const Q23 = times('3.23', (S) => ({ r: S.r('3.23'), practice: S.w('practice', 0, '3.23'), towels: S.w('towels', 0, '3.23'), too: S.w('too', 0, '3.23'), tooE: S.we('too', 0, '3.23'),
  r24: S.r('3.24'), robot: S.w('robot', 0, '3.24'), room: S.w('room', 0, '3.24'), some: S.w('somebody', 0, '3.24'), crumple: S.w('crumple', 0, '3.24'), up: S.w('up', 0, '3.24'), again: S.w('again', 0, '3.24'), every: S.w('every', 0, '3.24'), tryS: S.w('try', 0, '3.24'), tryE: S.we('try', 0, '3.24'),
  r25: S.r('3.25'), grade: S.w('grade', 0, '3.25'), costs: S.w('costs', 0, '3.25'), more: S.w('more', 0, '3.25'), towel: S.w('towel', 0, '3.25'), than: S.w('than', 0, '3.25'), towelE: S.we('towel', 0, '3.25'), next: S.r('3.26') }));
const RT = { c: [7.3, -0.2, 2.5], r: 1.25, off: 0.47, floor: -1.1, room: [4.55, 10.05, 0.9, 4.1] }, LIGHT35 = [0.8, -0.42, -0.1], TOSUN35 = [-0.72, 0.5, 0.42];
/** One try: from `smooth` on the arm pulls the heap flat, then come two folds; `check` = the machine grades it */
const TRIES24 = () => { const q = Q23(); return [{ smooth: q.robot, sd: 0.4, one: q.robot + 0.42, two: q.robot + 0.94, fd: 0.4, check: q.robot + 1.36 }, { smooth: q.again + 0.16, sd: 0.34, one: q.again + 0.52, two: q.tryS + 0.02, fd: 0.35, check: q.tryS + 0.39 }]; };
/** What happens to the towel: crumpled 1 … 0, folded 0 … 2, the table turned by half turns, which heap it is, what stands on the card */
const towelNow = (t) => { const q = Q23(), io = E.io, all = TRIES24(), wipe = q.crumple + 0.1, n = t < q.crumple + 0.6 ? 0 : 1, T = all[n]; // the count of the folds starts anew while the towel is a heap
  const turn = along(t, 0, [[q.some - 0.18, 0.62, Math.PI, io], [q.up - 0.24, 0.54, 2 * Math.PI, io], [q.r25 + 0.12, q.grade - q.r25 + 0.12, 3 * Math.PI, io]]);
  const flat = E.sio(seg(t, T.smooth, T.smooth + T.sd)), heap = E.sio(seg(t, q.crumple, q.crumple + 0.54)), c = n ? 1 - flat : t < q.crumple ? 1 - flat : heap;
  const fold = E.sio(seg(t, T.one, T.one + T.fd)) + E.sio(seg(t, T.two, T.two + T.fd)), /* between the two folds the arm changes the edge */ hop = E.io(seg(t, T.one + T.fd - 0.04, T.two + 0.02));
  const tick = n || t > wipe + 0.3 ? seg(t, all[1].check, all[1].check + 0.24) : seg(t, all[0].check, all[0].check + 0.24), wiped = n ? 0 : E.sio(seg(t, wipe, wipe + 0.26));
  return { turn, c, fold, hop, seed: t < q.crumple ? 0 : 1, pull: n || t < q.crumple, tick, wiped, neat: E.sio(seg(t, all[1].check + 0.1, all[1].check + 0.3)), folding: all.map((e) => [e.smooth, e.two + e.fd + 0.02]) }; };
/** The point (u, v) of the towel in space */
const towelPoint = (t) => { const s = towelNow(t), q = Q23(), press = Math.sin(Math.PI * seg(t, q.towels - 0.16, q.towels + 0.5)) ** 1.2 * 0.9 + 0.32 * E.sio(seg(t, q.towels, q.towels + 0.4)) * (1 - E.sio(seg(t, q.r24, q.robot))), co = Math.cos(s.turn), si = Math.sin(s.turn), breathe = 0.006 * Math.sin(t * 2);
  return (u, v) => { let p; if (s.c <= 0) p = L.foldedAt(u, v, s.fold); else { const h = L.crumpledAt(u, v, s.seed); p = h; if (press > 0 && t < q.robot) { const near = Math.exp(-((h[0] + 0.42) ** 2 + h[2] ** 2) * 5); p = [h[0] + 0.12 * press * near, h[1] * (1 - 0.34 * press * near + breathe), h[2], h[3]]; } if (s.c < 1) { const f = L.foldedAt(u, v, s.fold), /* pulled flat it runs from the arm's edge to the other one, crumpled from both hands to the middle */ k = E.sio(clamp(s.pull ? s.c * 1.8 - 0.8 * (1 - u) : s.c * 1.5 - 0.5 * (1 - 2 * Math.abs(v - 0.5)))); p = [0, 1, 2].map((i) => lerp(f[i], h[i], k)); p[1] += (s.pull ? 0.07 : 0.16) * Math.sin(Math.PI * k); p[3] = h[3] * k; } }
    const x = p[0] - RT.off, z = p[2]; return [RT.c[0] + x * co - z * si, RT.c[1] + p[1], RT.c[2] + x * si + z * co, p[3] ?? 0]; }; };
/** A place of the last heap: (0, 0) = the middle of the towel after the last half turn of the table, its blue border to our side */
const heapTo = (t) => { const a = towelNow(t).turn - 3 * Math.PI, co = Math.cos(a), si = Math.sin(a); return (x, y, z) => { const u = x + RT.off; return [RT.c[0] + u * co - z * si, RT.c[1] + y, RT.c[2] + u * si + z * co]; }; };
/** The camera follows the coin, looks at the hill, rises in a quarter circle over the table and comes down again beside the towel */
const orbit = (x, d, f, more) => ({ x, y: RT.c[1] + 0.16 * Math.cos(f) + d * Math.sin(f), z: RT.c[2] - d * Math.cos(f), pitch: f, yaw: 0, roll: 0, F: 1340, cx: 960, cy: 540, ...more });
const roundCam = (t, base) => { const q = Q18(), p = Q23(); if (t < q.nothing) return base; const c = coinAt22(t), mix = (a, b, u) => (u <= 0 ? a : u >= 1 ? b : L.viewMix(a, b, u));
  const follow = { x: c.X + 0.1, y: 0.34, z: 0.78, yaw: 0, pitch: 0.16, roll: 0, F: 1340, cx: 960, cy: 540 }, still = seg(t, p.practice, p.r24), up = E.sio(seg(t, p.tooE - 0.1, p.robot - 0.1)), s = seg(t, p.robot, p.r25), down = E.sio(seg(t, p.r25 + 0.02, p.costs)), near = E.sio(seg(t, p.costs - 0.3, p.next - 0.2));
  const f = lerp(lerp(0.12 + 0.05 * still, Math.PI / 2, up), 0.46 - 0.2 * near, down), aim = RT.c[0] + RT.off + 0.03, round = orbit(lerp(lerp(6.92 + 0.04 * still, RT.c[0] - 0.02, up), aim - 0.05 * near, down), lerp(lerp(1.92 - 0.06 * still, 3.8 - 0.28 * s, up), 1.66 - 0.36 * near, down), f, { roll: (-0.035 + 0.05 * s) * up * (1 - down), cy: lerp(540, 560 + 40 * near, down) });
  return t < p.towels + 0.19 ? mix(mix(base, follow, E.io(seg(t, q.nothing + 0.7, q.nothingE + 0.76))), round, E.io(seg(t, p.r + 0.28, p.towels + 0.19))) : round; };
/** Floor and round table of the workshop; what stands on it */
function roundPlace(ctx, V, t, open = null, disc = true) {
  const q = Q23(), F = RT.floor, [cx, cy, cz] = RT.c, s = towelNow(t), at = towelPoint(t), wall = (i) => E.back(seg(t, q.room - 0.12 + 0.05 * i, q.room + 0.3 + 0.05 * i)), roomOn = E.sio(seg(t, q.room - 0.05, q.room + 0.35)), dim = E.sio(seg(t, q.next - 0.3, q.next + 0.3)), [x0, x1, z0, z1] = RT.room, low = V.pitch < 1.2 && t > q.r25;
  const [X0, X1, Z0, Z1] = open ? RT.room : [-3, 17, -4, 10.6]; L.face(ctx, V, [[X0, F, Z0], [X1, F, Z0], [X1, F, Z1], [X0, F, Z1]], [[4, F, 9.5], [9.5, F, -1], mixc('#a8688a', '#5a4488', roomOn), mixc('#5b437f', '#3a2c6c', roomOn), '#281c56'], [[[3.6, F, 6], [9, F, 1.5], '#e39a86', 0.5 * (1 - roomOn)], [[11.5, F, 0.4], [6.5, F, 3], '#1a1246', 0.8]]);
  for (let i = 0; i < 27; i++) { const x = -3 + i * 0.74; if (x < X0 || x > X1) continue; const l = V.cut([[x, F, Z0], [x + 0.016, F, Z0], [x + 0.016, F, Z1], [x, F, Z1]]); if (l.length > 2) fill(ctx, poly(l.map((p) => p.slice(0, 2))), 'rgba(20,12,52,.5)'); }
  const panes = (c, y, a, col, g) => L.floorPanes(c, V, { x: RT.room[0], z0: cz - 0.72, z1: cz + 0.74, y0: y + 0.72, y1: y + 1.72, sun: LIGHT35, n: 2, m: 2, bar: 0.07, floor: y }, col, a, g);
  if (roomOn > 0) panes(ctx, F, 0.8 * roomOn, '#c07a8a');
  const up = (i) => wall(i) * (1 - (open?.fall ?? 0)); L.foldedRoom(ctx, V, RT.room, F, 2.5, up, { dark: 0.8 * dim, seen: (i) => (open ? E.sio(clamp(up(i) / 0.35)) : E.sio(seg(t, q.room - 0.3 + 0.05 * i, q.room + 0.02 + 0.05 * i))) });
  // the last sun on the far wall, beside the heap: the dark side of the coins stands before it
  if (low && !(open?.fall > 0.25)) { const a = E.sio(seg(t, q.grade - 0.3, q.costs)) * (1 - dim) * (1 - 4 * (open?.fall ?? 0)); if (a > 0) over(ctx, a, (c) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const X = (u, y) => x0 + 3.55 + (i + u * 0.92) * 0.72 + (1.2 - y) * 0.3, y0 = -0.42 + j * 0.86, y1 = y0 + 0.79, pt = (u, y) => [X(u, y), y, z1 - 0.01]; L.face(c, V, [pt(0, y0), pt(1, y0), pt(1, y1), pt(0, y1)], [pt(0, y1), pt(1, y0), '#f6b98c', '#d9838a'], [[pt(0, y1), pt(1, y0), '#ffe6b0', 0.6]]); } }); }
  // the shade of the table on the floor, then the table
  const arm = armNow(t, at, s), who = whoNow(t, at, s), card = arm && [cx - 1.88 + (arm.base[0] - cx + 2.62) * 1.3, cy, cz - 0.53]; if (card) over(ctx, seg(t, q.robot - 0.6, q.robot - 0.32), (c) => L.gradeStand(c, V, card, F, { light: LIGHT35, only: 'shade' })); if (who) L.personAbove(ctx, V, who.at, who.dir, t, { ...who, part: 'floor' });
  const sh = Array.from({ length: 40 }, (_, i) => L.shadeOf([cx + RT.r * Math.cos(i * TAU / 40), cy, cz + RT.r * Math.sin(i * TAU / 40)], LIGHT35, F)); L.face(ctx, V, sh, 'rgba(14,8,46,.55)');
  L.roundTop(ctx, V, RT.c, RT.r, s.turn, { dim: 0.55 * dim, inside: (c) => panes(c, cy, (0.3 + 0.5 * roomOn) * (1 - dim), '#ffc98c', [[[cx - 1.4, cy, cz + 0.2], [cx + 0.3, cy, cz], '#fff0c0', 0.7]]) });
  if (card) { L.gradeStand(ctx, V, card, F, { tick: s.tick, wiped: s.wiped, sun: TOSUN35, only: 'stand' }); L.robotArm(ctx, V, arm.base, arm.tip, t, { ...arm, only: 'shade', a: arm.shade }); }
  // the towel, and the grades that bury it: first only a net of cloth, then, folded for the last time, two thick folds of terry
  const heap = coinsAt25(), to = heapTo(t), small = V.pitch > 1;
  if (s.neat < 1) { over(ctx, 1 - s.neat, (c) => L.netShade(c, V, at, LIGHT35, cy + 0.001)); L.towelNet(ctx, V, at, { sun: TOSUN35, nu: small ? 42 : 56, nv: small ? 28 : 38 }); }
  if (s.neat > 0) over(ctx, s.neat, (c) => { L.heapShade(c, V, to, t, heap, LIGHT35, cy + 0.001, 'rgba(18,9,52,.62)'); L.netShade(c, V, (u, v) => to((u - 0.5) * 0.75, 0.09, (v - 0.5) * 0.5), LIGHT35, cy + 0.001); L.foldedStack(c, V, to, { dim: 0.6 * dim }); });
  const lone = coinAt22(t); if (lone.off) { const high = (lone.Y + COIN.r - cy) / 0.42, onTop = Math.hypot(lone.X + 0.8 * high - cx, lone.Z - 0.1 * high - cz) < RT.r - 0.02, /* between the tables there is nothing for its shadow to lie on */ dx = lone.X - cx, dz = lone.Z - cz, co = Math.cos(s.turn), si = Math.sin(s.turn); L.coinInSpace(ctx, V, [cx + dx * co - dz * si, lone.Y, cz + dx * si + dz * co], COIN.r, { turn: lone.turn + s.turn, roll: lone.roll, lean: lone.lean, floor: cy, sun: LIGHT35, ...(onTop ? {} : { shade: null }) }); }
  if (disc) drawDisc(ctx, V, t);
  if (who) L.personAbove(ctx, V, who.at, who.dir, t, { ...who, part: 'body' });
  if (arm) L.robotArm(ctx, V, arm.base, arm.tip, t, { ...arm, only: 'arm' });
  if (t > q.grade - 0.4) L.coinHeap(ctx, V, to, t, heap, { turn: s.turn - 3 * Math.PI, sun: TOSUN35, dim: 0.4 * dim, tint: '#3a1a58' });
}
/** The machine beside the round table and its light on it */
function drawDisc(ctx, V, t) {
  const eye = discNow(t), cy = RT.c[1]; if (eye) { const p = V.p(...eye.p), g = V.p(eye.p[0], cy, eye.p[2]); wash(ctx, g[0], g[1], 1.1 * g[2] * 0.62, '#2fa8d8', 0.42, { sy: Math.max(0.2, Math.sin(V.pitch)), core: 0.4 }); K.machine(ctx, p[0], p[1], eye.r * p[2], t, { think: 1, on: 1, k: 1 + 0.06 * eye.push }); }
}
/** The moment every single coin lands: one on "grade", a few on "costs", a shower from "more" on, and at "towel" the towel has gone */
let landed25; const coinsAt25 = () => { if (!landed25) { const q = Q23(), n = L.HEAP36.length, key = [[0, q.grade + 0.02], [1, q.costs + 0.02], [4, q.costs + 0.34], [14, q.more + 0.04], [50, q.than + 0.02], [86, q.towel + 0.02], [n - 1, q.towel + 0.46]]; const all = Array.from({ length: n }, (_, i) => { let j = 0; while (j < key.length - 2 && i > key[j + 1][0]) j++; const [a, ta] = key[j], [b, tb] = key[j + 1]; return lerp(ta, tb, (i - a) / (b - a)) + (i > 1 ? 0.05 * (rn(i * 9) - 0.5) : 0); }); landed25 = (i) => all[i]; } return landed25; };
/** The arm: from the left edge to the towel; its fingers hold the edge of the cloth, pull it smooth, lay it over, change to the lower edge and lay that over too */
const armNow = (t, at, s) => { const q = Q23(); if (t < q.robot - 0.6 || t > q.grade + 0.1) return null; const [cx, cy, cz] = RT.c, base = [cx - 2.62, 0.35, cz + 0.62], rest = [cx - 1.36, cy + 0.42, cz + 0.36], away = [cx - 2.5, cy + 0.5, cz + 0.5], hold = Math.max(...s.folding.map(([a, b]) => E.sio(seg(t, a - 0.42, a)) * (1 - E.sio(seg(t, b, b + 0.5))))), e0 = at(0.0, 0.52), e1 = at(0.75, 0.0), e = e0.map((v, i) => lerp(v, e1[i], s.hop)), grip = [e[0] - 0.02, Math.max(e[1], cy) + 0.05, e[2]], come = E.out(seg(t, q.robot - 0.56, q.robot - 0.04)), go = E.in(seg(t, q.r25 + 0.12, q.grade + 0.02)), idle = rest.map((v, i) => lerp(lerp(away[i], v, come), away[i], go) + [0.03, 0.02, 0.05][i] * Math.sin(t * 2 + i)), tip = idle.map((v, i) => lerp(v, grip[i], hold));
  return { base: [base[0] - 1.6 * (1 - come) - 1.6 * go, base[1], base[2]], tip, open: 0.55 - 0.42 * hold, plane: cy, side: 1, reach: 1.24, high: 0.66, shade: E.sio(seg(t, q.robot - 0.5, q.robot - 0.14)) * (1 - go) }; };
/** Somebody: comes in through the door to the edge of the table, bends over it, pushes the towel together with both hands, squeezes once more, stands up again and looks on */
const whoNow = (t, at, s) => { const q = Q23(); if (t < q.some - 0.6 || t > q.grade) return null; const [cx, cy, cz] = RT.c, come = E.io(seg(t, q.some - 0.6, q.some + 0.24)), x = lerp(cx + 3.6, cx + 1.4, come), a = q.crumple, w = E.io(seg(t, a - 0.34, a + 0.02)) * (1 - E.io(seg(t, a + 0.7, a + 1.0))), back = E.io(seg(t, q.tryE - 0.04, q.grade - 0.05)), squeeze = E.io(seg(t, a, a + 0.42)) - 0.45 * Math.sin(Math.PI * seg(t, a + 0.42, a + 0.72)), h = [-1, 1].map((k) => { const idle = [x - 0.3 - 0.05 * come, cy + 0.07, cz + k * (0.27 + 0.008 * Math.sin(t * 2))], on = [cx + RT.off + 0.14 - 0.06 * squeeze, cy + 0.1 + 0.18 * squeeze, cz + k * lerp(0.36, 0.17, squeeze)]; return idle.map((v, i) => lerp(v, on[i], w) + (i === 1 ? 0.1 * Math.sin(Math.PI * w) : 0)); });
  void s; void at; return { at: [x + 2.7 * back, cz - 0.02], dir: Math.PI + 0.04 * Math.sin(t * 1.3), y0: RT.floor, hands: h.map((p) => [p[0] + 2.7 * back, p[1], p[2]]), lean: 0.3 + 0.7 * w - 0.2 * back, step: come < 1 || back > 0 ? t * 13 : null }; };
/** The machine comes after the coin, pushes at the hill, once more; the hill gives way and stays a heap. Then it makes room for its arm */
const discNow = (t) => { const q = Q23(); if (t < q.r + 0.05 || t > q.robot) return null; const push = Math.sin(Math.PI * seg(t, q.towels - 0.18, q.towels + 0.42)) + 0.5 * Math.sin(Math.PI * seg(t, q.too - 0.12, q.too + 0.26)), come = E.out(seg(t, q.r + 0.05, q.towels - 0.12)), go = E.in(seg(t, q.tooE, q.robot)); return { p: [lerp(5.1, 6.02, come) + 0.17 * push - 1.6 * go, lerp(0.95, 0.12, E.io(come)) + 0.02 * Math.sin(t * 2.2) + 0.4 * go, lerp(2.9, 2.36, come)], r: 0.13, push }; };
/** 3.25 → 3.26  The four walls fall open, the hill lies behind them in the last dark; we rise over the heap towards it */
const roomOpens = { k: 'fn', lead: 0.46, dur: 1.38, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const V = workCam(t), e = 0.56 * E.inQ(seg(u, 0.27, 0.84)), /* by 0.45 the last coin has sunk out of the picture */ W = view({ ...V, y: V.y + 1.62 * e, z: V.z + 0.2 * e, pitch: lerp(V.pitch, -0.12, e), cy: lerp(V.cy, 540, e) });
  const [cx, cy, cz] = RT.c, y0 = Math.min(W.p(cx, cy, cz + RT.r)[1], W.p(cx, cy + 0.62, cz + 0.1)[1]) - 12, table = () => roundPlace(ctx, W, t, { fall: E.inQ(seg(u, 0, 0.44)) }); // once the walls lie flat only the table is left, and when we have risen past it nothing of it
  after(ctx); if (u < 0.44) table(); else if (y0 < 1090) clipTo(ctx, rrect(-80, y0, 2080, 1300, 0), table); foot(ctx, 0.5 * (1 - E.sio(seg(u, 0, 0.5))));
} };

// =====================================================================================================================
// 3.26  The slope before sunrise: the price of a grade grows downhill · 3.27  The light comes down it, check by check (the WOW of the station)
// 3.28  One ride: the last bead on top in the sun, your laundry deep in the shade · 3.29  Behind the hill nothing ever appears on the marker
// =====================================================================================================================
const Q26 = times('3.26', (S) => ({
  r: S.r('3.26'), testers: S.w('testers'), rough: S.w('rough'), pattern: S.w('pattern'), page: S.w('page'), filled: S.w('filled'), far: S.w('far'),
  cheap: S.w('cheaper', 0, '3.27'), grade: S.w('grade', 0, '3.27'), sooner: S.w('sooner', 0, '3.27'), check: S.w('checkmark', 0, '3.27'), checkE: S.we('checkmark', 0, '3.27'),
  r28: S.r('3.28'), machines: S.w('machines', 0, '3.28'), take: S.w('take', 0, '3.28'), riemann: S.w('Riemann', 0, '3.28'), hyp: S.w('hypothesis', 0, '3.28'), cant: S.w("can't", 0, '3.28'), trusted: S.w('trusted', 0, '3.28'), laundry: S.w('laundry', 0, '3.28'), laundryE: S.we('laundry', 0, '3.28'), r29: S.r('3.29'),
}));
const { lightAt, onSlope, slopeY, SLOPE } = L;
// ---------- two cameras: LOW26 stands in the lower half of the slope and looks up it, everything of 3.26 and 3.27 is built for its picture ----------
const LOW26 = { x: 5, y: 9.62, z: 22.4, pitch: -0.1, yaw: 0, F: 1300, cy: 540 };
/** The height on the slope that lies at y on the screen, in the middle of the picture of 3.27 */
const V27 = view(LOW26), heightAt = (y) => { let [a, b] = [0.3, 1.0]; for (let i = 0; i < 26; i++) { const c = (a + b) / 2; if (V27.p(...onSlope(5, c))[1] > y) a = c; else b = c; } return (a + b) / 2; };
/** A place in the picture of 3.27: d metres before the lens it lies at (sx, sy) */
const at27 = (sx, sy, d) => { const Z = LOW26.z + d; let [a, b] = [-4, 24]; for (let i = 0; i < 30; i++) { const c = (a + b) / 2; if (V27.p(5, c, Z)[1] > sy) a = c; else b = c; } return [LOW26.x + ((sx - 960) * V27.depth(5, a, Z)) / LOW26.F, a, Z]; };
/** How far down the light has come. It moves for the eye: off the crest on "cheaper", faster and faster towards us, it takes the great marker before us on "checkmark" and runs out at its foot */
const EDGE27 = 0.362;
const edgeAt = (t) => {
  const q = Q26(), a = q.cheap - 0.16, b = q.check + 0.27;
  if (t < a) return along(t, 1.16, [[q.filled, a - q.filled, 1.04, E.sio]]);
  if (t < b) { const v = seg(t, a, b), y0 = V27.p(...onSlope(5, 1))[1] - 6, y1 = V27.p(...onSlope(5, EDGE27))[1], w = 0.3 * v + 0.7 * E.sio(v); return lerp(1.04, heightAt(lerp(y0, y1, w)), clamp(v * 9)); }
  return along(t, EDGE27, [[q.take + 0.2, q.cant - q.take - 1.1, 0.445, E.sio], [q.cant, 5, 0.4, E.sio]]); // while we are up at the star it is rearranged for the valley
};
/** How much the front of the light glows: it is born on the crest, rolls down and dies away after its rest */
const heatAt = (t) => { const q = Q26(); return E.sio(seg(t, q.cheap - 0.2, q.cheap + 0.35)) * (1 - 0.35 * E.sio(seg(t, q.checkE, q.r28 + 0.1))) * (1 - E.sio(seg(t, q.r28 + 0.1, q.take))); };
// [x on the screen of 3.27, height, size, ticked when the light comes] : cheap and unticked, dear and early, that is the scatter
const MARKS = [
  [905, 0.434, 2.2, 1], [1322, 0.476, 1.95, 1], [636, 0.55, 1.75, 0], [1143, 0.572, 1.7, 1], [1705, 0.56, 1.9, 1],
  [1452, 0.625, 1.85, 0], [446, 0.64, 1.9, 1], [860, 0.675, 1.9, 1], [1240, 0.7, 2, 1], [270, 0.71, 2, 1], [1610, 0.735, 2.1, 1],
  [1040, 0.775, 2.1, 0], [700, 0.8, 2.2, 1], [1400, 0.82, 2.2, 1], [1820, 0.85, 2.3, 0],
  [500, 0.89, 2.3, 1], [1175, 0.905, 2.4, 1], [1580, 0.94, 2.4, 1], [250, 0.955, 2.5, 1], [640, 0.965, 2.5, 1], [1365, 0.97, 2.5, 1],
].map(([sx, u, size, tick], i) => ({ X: LOW26.x + ((sx - 960) * V27.depth(5, slopeY(5, u), lerp(SLOPE.z0, SLOPE.z1, u))) / LOW26.F, u, size, tick, i, planted: [0, 16, 12, 6, 8, 4, 1].indexOf(i) }));
/** Three of the crest stood exactly behind another one and only made it unreadable */
const CROWD = new Set([17, 18, 20]);
/** What a grade costs at this height of the hill, in coins: nothing exact, only more and more */
const priceAt = (u) => Math.round(1 + 16 * clamp((0.95 - u) / 0.52) ** 1.6);
/** Down in the valley, seen only when we ride there in 3.28: nearly all of them stay empty, one was early */
const DEAR = [[-13, 0.42, 0], [6, 0.44, 0], [20, 0.41, 0], [-6.5, 0.3, 0], [14, 0.29, 2], [1.5, 0.17, 0], [-9.5, 0.16, 0]].map(([X, u, tick], i) => ({ X, u, tick, size: 1.75, i: 40 + i, planted: -1 }));
const PLANT = () => { const q = Q26(); return [q.testers + 0.5, q.rough - 0.1, q.rough + 0.2, q.pattern - 0.08, q.pattern + 0.26, q.pattern + 0.64, q.page - 0.08]; };
let litTimes;
/** The moment the light reaches the foot of a marker of 3.27 */
const litAt = (m) => { litTimes ??= MARKS.map(({ X, u }) => { let [a, b] = [Q26().filled, Q26().r28]; if (lightAt(X, edgeAt(b)) > u) return 1e9; for (let i = 0; i < 30; i++) { const c = (a + b) / 2; if (lightAt(X, edgeAt(c)) < u) b = c; else a = c; } return b; }); return litTimes[m.i]; };
/** The sky behind the crest: before sunrise it is only warm low down on the left */
const slopeSky = (ctx, V, t) => {
  const up = E.sio(seg(t, Q26().cheap - 1.6, Q26().check)), [, y] = V.p(0, SLOPE.top, SLOPE.z1), h = 900;
  ctx.fillStyle = grad(ctx, 0, y - h, 0, y + 60, [0, mixc('#17134a', '#4d4396', up)], [0.45, mixc('#3b2f78', '#a978a8', up)], [0.78, mixc('#8c5789', '#f0a78c', up)], [1, mixc('#e5937f', '#ffdf9f', up)]); ctx.fillRect(-60, -60, 2040, Math.max(80, Math.min(1200, y + 420)));
  if (y < -200) return;
  clipTo(ctx, rrect(-60, -60, 2040, Math.max(80, y + 420), 0), () => { L.speck2(ctx, 1980, y - 700, 500, y, '#1d1850', '#6d4c98', up, 0.75); grainLight(ctx, 180, y + 20, 900, '#ffd89a', 0.4 + 0.45 * up, { sy: 0.55 }); });
  // two far ranges behind the hill
  for (const [d, h0, a, col] of [[210, 24, 0, mixc('#6f4c86', '#c98d9c', up)], [150, 19.5, 2.3, mixc('#473578', '#96689a', up)]]) { const pts = Array.from({ length: 33 }, (_, i) => { const X = lerp(-190, 190, i / 32), q = V.p(X, h0 + 5 * Math.sin(X * 0.031 + a) + 2.2 * Math.sin(X * 0.083 + a * 2) + 0.7 * Math.sin(X * 0.21), d); return [q[0], q[1]]; }); const sh = poly([...pts, [2400, y + 500], [-500, y + 500]]); if (Math.min(...pts.map((p) => p[1])) < y + 30) { fill(ctx, sh, col); clipTo(ctx, sh, () => L.speck2(ctx, -100, pts[8][1] - 60, 900, pts[8][1] + 160, '#c9808a', '#ffd9a4', up, 0.6)); } }
};
// [x on the screen of 3.27, height, direction, coat, hair, walks with the next marker]
const people26 = [[150, 0.585, 1, 'd3tweed', 'bun', 1], [1478, 0.985, -1, 'd3lilac', 'short', 1], [1556, 0.622, -1, 'd3rose', 'long', 0]].map(([sx, u, ...r]) => [LOW26.x + ((sx - 960) * V27.depth(5, slopeY(5, u), lerp(SLOPE.z0, SLOPE.z1, u))) / LOW26.F, u, ...r]);
function onTheSlope(ctx, V, t) { // all that stands on it, far things first
  const q = Q26(), edge = edgeAt(t), P0 = PLANT(), items = [], below = t > q.cant - 0.4; // later we look from the valley: the two markers next to the lens of 3.27 would stand in the wash
  const lit = (X, u) => E.sio(seg(u - lightAt(X, edge), -0.004, 0.012));
  for (const m of below ? [...MARKS.slice(2), ...DEAR] : MARKS) if (!CROWD.has(m.i)) items.push([m.u, (c) => {
    const pt = m.planted < 0 ? 1 : Math.max(m.i ? 0 : 1e-3, seg(t, P0[m.planted], P0[m.planted] + (m.i ? 0.5 : 0.34))); if (pt <= 0) return;
    const [X, Y, Z] = onSlope(m.X, m.u, 0.5), dear = m.i >= 40, near = !dear && m.size * V.p(X, Y, Z)[2] > 120, t1 = dear ? 1e9 : litAt(m), early = m.tick === 2, L1 = early ? 0.55 : near ? seg(t, t1 - 0.34, t1 - 0.04) : lit(m.X, m.u), t2 = m.i === 0 ? q.check - 0.03 : near ? t1 - 0.1 : t1 + 0.02;
    longShade(c, V, m.X, m.u, 0.9, t - t1, L1);
    L.stand(c, V, X, Z, (g, k) => L.marker(g, k, t, { lit: L1, tick: early ? 1 : m.tick ? seg(t, t2, t2 + 0.42) : 0, planted: pt, grow: m.i ? lerp(0.04, 1, E.sio(clamp(pt * 2.1))) : 1, lift: m.i ? 1.1 : 0.55, seed: m.i, size: m.size, flash: early ? 0.34 + 0.05 * Math.sin(t * 2) : m.tick && t > t2 ? Math.exp(-(t - t2) * 1.7) * Math.min(1, (t - t2) * 12) : 0 }), { y: Y });
  }]);
  // the price of every grade lies at the foot of its marker: one coin on the crest, whole stacks further down
  for (const m of MARKS) if (!CROWD.has(m.i)) { const n = priceAt(m.u), r = 0.32 + 0.004 * n, X = m.X + (m.i ? 0.3 + 0.012 * n : -0.44) * m.size, u = m.u - (m.i ? 0.0015 : 0.004), pt = m.planted < 0 ? 1 : seg(t, P0[m.planted] + 0.25, P0[m.planted] + 0.8); if (pt > 0) items.push([u, (c) => { const [x, Y, Z] = onSlope(X, u, 0.6); L.stand(c, V, x, Z, (g, k) => L.coinPile(g, k, n, { come: pt, lit: m.i ? E.sio(seg(u - lightAt(X, edge), -0.01, 0.05)) : E.sio(seg(t, litAt(m) - 0.05, litAt(m) + 0.35)), r, seed: m.i + 3, per: m.i ? (m.i > 8 ? 7 : 5) : 6 }), { y: Y }); }]); }
  people26.forEach(([X, u, dir, wear, hair, goes], i) => items.push([u + 0.0005, (c) => {
    const walk = X + (goes ? dir * 0.5 * (t - q.check) * (1 - 0.35 * i) : 0), L1 = E.sio(seg(u - lightAt(walk, edge), -0.02, 0.05)), [x, Y, Z] = onSlope(walk, u, 0.55);
    longShade(c, V, walk, u, 0.42, t - q.sooner, L1);
    L.stand(c, V, x, Z, (g, k) => { if (goes) { line(g, [[dir * 0.1 * k, -1.45 * k], [dir * -0.75 * k, -2.3 * k]], L1 > 0.5 ? '#8a4c5e' : '#171243', 0.09 * k); const M = (pts) => xf(pts, { x: dir * -0.75 * k, y: -2.35 * k, s: 0.95 * k, r: dir * 0.4 }); // the next marker on his shoulder, its wooden back towards us
      fill(g, poly(M([[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]])), mixc('#43377e', '#d2926a', L1)); for (const v of [-0.24, 0.26]) line(g, M([[-0.5, v], [0.5, v]]), mixc('#2a2160', '#92505c', L1), 0.11 * k); line(g, M([[-0.5, 0.5], [-0.5, -0.5], [0.5, -0.5]]), mixc('#7d6cb4', '#ffe6b0', L1), 0.045 * k); } K.person(g, 0, 0, 1.85 * k, 0.72 * t + i, { wear, hair, pose: goes ? L.walkSoft : 'stand', dir, light: [-1, -0.3], rim: L1 > 0.4 ? '#ffe6a8' : '#8d7cc4', rimA: 0.9 }); }, { y: Y });
  }]));
  if (!below) items.push([0.4335, (c) => tester(c, V, t, edge)]);
  items.sort((a, b) => b[0] - a[0]).forEach(([, d]) => d(ctx));
}
/** One of the testers next to the great marker in front of us: he pushes it into the ground, steps back, and shades his eyes when the light comes */
function tester(ctx, V, t, edge) {
  const q = Q26(), set = PLANT()[0], away = E.io(seg(t, set + 0.45, set + 1.7)), X = MARKS[0].X + lerp(1.36, 1.86, away), u = 0.4335, [x, Y, Z] = onSlope(X, u, 0.5), L1 = seg(u - lightAt(X, edge), -0.012, 0.006), look = E.sio(seg(t, q.grade - 0.1, q.sooner));
  const push = E.io(seg(t, set, set + 0.2)), free = E.io(seg(t, set + 0.35, set + 0.9)), shy = E.io(seg(t, q.check - 0.22, q.check + 0.2)) * (1 - 0.7 * E.sio(seg(t, q.checkE + 0.1, q.r28 + 0.2)));
  const far = (a, b, c, d) => lerp(lerp(lerp(a, b, push), c, free), d, shy);
  longShade(ctx, V, X, u, 0.46, t - q.check, L1);
  L.stand(ctx, V, x, Z, (g, k) => { K.person(g, 0, 0, 1.82 * k, t, { pose: 'stand', wear: 'd3sage', hair: 'short', skin: K.skinIn(0.75), dir: -1, look: 0.1 + 0.5 * look, light: [-1, -0.35], rim: L1 > 0.4 ? '#fff0bc' : '#a08bd0', rimA: 0.95, hand: [far(25, 25, 7, 16), far(-98, -70, -44, -99)], handF: [far(23, 23, 5, 5), far(-88, -60, -43, -43)] }); }, { y: Y });
}
/** Low sun: everything throws a long shadow to the right, only where the light has come. It is longest in the first moment, age = seconds since then */
function longShade(ctx, V, X, u, w, age, a) { if (a <= 0.05) return; const len = 5 + 8 * Math.exp(-Math.max(0, age) * 1.3), p = (dx, du) => onSlope(X + dx, u + du, 0.55); ctx.save(); ctx.globalAlpha *= a; L.face(ctx, V, [p(-w / 2, 0), p(w / 2, -0.004), p(len, 0.026), p(len, 0.044)], 'rgba(86,34,86,.5)'); ctx.restore(); }
/** The ride of 3.28: always 13 m in front of the ground, from u = 0.985 down to the foot */
const rideCam = (u, X, up, pitch) => ({ x: X, y: slopeY(X, Math.max(0, u)) + up, z: lerp(SLOPE.z0, SLOPE.z1, u) - 13, pitch, yaw: 0, F: 1500, cy: 540 });
const TOP28 = rideCam(0.985, 6.4, 3.5, -0.075);
const slopeCam = (t) => {
  const q = Q26(), wide = viewWay(t, { ...LOW26, x: 3.9, y: 8.75, z: 17.6, pitch: -0.118 }, [[q.r - 0.4, q.filled - q.r + 0.6, LOW26, E.sio]]);
  if (t < q.r28 + 0.1) return view(wide);
  const fly = E.sio(seg(t, q.r28 + 0.1, q.take + 0.12)), down = E.sio(seg(t, q.cant - 0.62, q.trusted + 0.2)), drift = seg(t, q.take, q.cant), rest = E.sio(seg(t, q.trusted, q.r29 + 0.6));
  if (fly < 1) { const m = L.viewMix(wide, TOP28, fly); return view({ ...m, y: m.y + 3.2 * Math.sin(Math.PI * fly) }); } // a little arc, over the markers
  const u = lerp(0.985, 0.03, down), m = rideCam(u, lerp(6.4 + 0.5 * drift, 5.2 - 0.35 * rest, down), lerp(3.5, 2.6, down), lerp(-0.075, -0.075, down) - 0.05 * Math.sin(Math.PI * down));
  return view({ ...m, z: m.z + 0.5 * drift * (1 - down) + 0.7 * rest });
};
function slopeWide(ctx, t) {
  const q = Q26(), V = slopeCam(t), near = E.sio(seg(t, q.r28 + 0.1, q.r28 + 0.9)), heat = heatAt(t);
  ground(ctx, '#0b0f2a'); // the slope multiplies its colours: on an empty page (inside a transition) every thin gap between two terraces would turn white
  slopeSky(ctx, V, t); L.slope(ctx, V, edgeAt(t), { heat, t }); onTheSlope(ctx, V, t);
  if (heat > 0) { sparks(ctx, V, t, heat); wash(ctx, 240, 160, 1500, '#ff9f4a', 0.2 * heat); }
  if (t > q.r28) { ctx.save(); ctx.globalAlpha *= E.sio(seg(t, q.r28, q.r28 + 0.45)); onTheCrest(ctx, V, t); ctx.restore(); }
  if (t > q.hyp) inTheValley(ctx, V, t);
  if (near < 1) slopeFront(ctx, V, t);
  foot(ctx, 0.45);
}
/** Dust and chaff whirl up where the light arrives */
function sparks(ctx, V, t, a) {
  const edge = edgeAt(t);
  ctx.save(); ctx.fillStyle = '#ffe9ae'; const base = ctx.globalAlpha;
  for (let i = 0; i < 90; i++) {
    const X = LOW26.x + 26 * (rn(i * 3 + 1) - 0.5) * (1 + rn(i)), v = (rn(i * 7) + t * (0.35 + 0.3 * rn(i * 5))) % 1, p = V.p(...onSlope(X, lightAt(X, edge) + 0.02 * (rn(i * 11) - 0.35), 0.3 + 2.4 * v * rn(i * 13)));
    if (p[3] < 1) continue;
    ctx.globalAlpha = base * a * Math.sin(Math.PI * v) * (0.4 + 0.6 * rn(i * 17));
    ctx.beginPath(); ctx.arc(p[0] + 14 * Math.sin(t * 2 + i), p[1], clamp(0.022 * p[2], 1.2, 5) * (0.6 + 0.8 * rn(i * 19)), 0, 7); ctx.fill();
  }
  ctx.restore();
}
/** 3.28 above: a person and the machine bring the last bead up to the star */
function onTheCrest(ctx, V, t) {
  const q = Q26(), u0 = 0.985, G = (X, h = 0) => { const [x, y, z] = onSlope(X, u0, 0.4 + h); return V.p(x, y, z); };
  const far = G(6.4); if (far[1] < -900 || far[1] > 1500) return;
  const k = far[2], man = G(9.3), hand0 = G(9.05, 2.25), star = G(10.9, 7.35), disc = G(6.0, 2.75), on = E.sio(seg(t, q.r28 - 0.5, q.r28 + 0.3));
  if (on <= 0) return;
  const lift = E.io(seg(t, q.riemann - 0.42, q.hyp + 0.02)), lit = E.outQ(seg(t, q.hyp - 0.05, q.hyp + 0.3)), way = curveOpen([hand0, G(9.2, 3.9), G(9.9, 5.6), star], 12);
  const at = (v) => { const i = Math.min(way.length - 2, Math.floor(v * (way.length - 1))), w = v * (way.length - 1) - i; return [lerp(way[i][0], way[i + 1][0], w), lerp(way[i][1], way[i + 1][1], w)]; };
  ctx.save(); ctx.globalAlpha *= on;
  // the star over the dawn
  const R = (0.16 + 0.1 * lit) * k * (1 + 0.05 * Math.sin(t * 7)), pulse = Math.exp(-Math.max(0, t - q.hyp - 0.09) * 2.4) * E.sio(seg(t, q.hyp - 0.06, q.hyp + 0.1));
  glow(ctx, star[0], star[1], (0.9 + 1.4 * lit + 1.5 * pulse) * k, '#fff0bd', 0.5 + 0.45 * lit);
  for (const [n, len, w] of [[0, 1, 1], [1, 1, 1], [2, 0.5, 0.7], [3, 0.5, 0.7]]) { const a = (n % 2) * (Math.PI / 2) + (n > 1 ? Math.PI / 4 : 0), l = R * (3 + 3.6 * lit + 5 * pulse) * len, b = R * 0.3 * w; fill(ctx, poly([[star[0] + Math.cos(a) * l, star[1] + Math.sin(a) * l], [star[0] - Math.sin(a) * b, star[1] + Math.cos(a) * b], [star[0] - Math.cos(a) * l, star[1] - Math.sin(a) * l], [star[0] + Math.sin(a) * b, star[1] - Math.cos(a) * b]]), '#fffbe6'); }
  // the string with its beads; one place is still free, just under the star
  line(ctx, way, '#fff3c8', Math.max(1.5, 0.035 * k)); line(ctx, way, '#ffd98a', Math.max(3, 0.1 * k), { a: 0.3 });
  const bead = (x, y, r) => { glow(ctx, x, y, r * 3.4, '#ffe6a0', 0.6); fill(ctx, circ(x, y, r), '#fff8dc'); fill(ctx, circ(x - r * 0.25, y - r * 0.25, r * 0.42), '#ffffff'); };
  for (const v of [0.16, 0.3, 0.41, 0.55, 0.64, 0.78]) { const [x, y] = at(v + 0.004 * Math.sin(t * 2 + v * 20)); bead(x, y, 0.13 * k); }
  // the machine holds the last one in its light and lets it go upwards
  const from = [disc[0] + 1.75 * k, disc[1] + 0.05 * k], goal = at(0.9), b = [lerp(from[0], goal[0], lift), lerp(from[1], goal[1], lift) - Math.sin(Math.PI * lift) * 0.7 * k];
  fill(ctx, poly([[disc[0] + 0.7 * k, disc[1] - 0.4 * k], [b[0], b[1] - 0.26 * k], [b[0], b[1] + 0.26 * k], [disc[0] + 0.7 * k, disc[1] + 0.5 * k]]), rgba('#8ff0ff', 0.34 * (1 - lit)));
  K.machine(ctx, disc[0], disc[1] + 0.06 * k * Math.sin(t * 1.3), 1.2 * k, t, { think: 1 - 0.5 * lit, on: 1 });
  bead(b[0], b[1], 0.17 * k * (1 + 0.5 * pulse));
  const sh = [onSlope(9.1, u0 - 0.003, 0.45), onSlope(9.5, u0 - 0.006, 0.45), onSlope(15.5, u0 - 0.03, 0.55), onSlope(15.5, u0 - 0.02, 0.55)]; L.face(ctx, V, sh, 'rgba(86,34,86,.5)');
  const hx = ((hand0[0] - man[0]) / (1.8 * k)) * 100, hy = ((hand0[1] - man[1]) / (1.8 * k)) * 100;
  K.person(ctx, man[0], man[1], 1.8 * k, t, { wear: 'd3navy', hair: 'short', dir: -1, look: 0.9, light: [-1, -0.3], rim: '#fff0b8', rimA: 1, hand: [-hx, hy], handF: [-hx + 3, hy + 9] });
  ctx.restore();
  nameBoard(ctx, V, 1.98, u0, 'RIEMANN HYPOTHESIS', { lit: 1, w: 5.0, up: E.back(seg(t, q.take - 0.05, q.take + 0.4)), tick: seg(t, q.hyp + 0.02, q.hyp + 0.42), t, flash: Math.exp(-Math.max(0, t - q.hyp - 0.32) * 2) * E.sio(seg(t, q.hyp + 0.1, q.hyp + 0.32)) });
}
/** A board on two posts with a box in front of a name: the same on the crest and in the valley */
function nameBoard(ctx, V, X, u, text, { lit = 0, w = 5, h = 1.15, up = 1, tick = 0, t = 0, flash = 0, y = 1.55, inkOn = 1 }) {
  if (up <= 0) return;
  const [x, Y, Z] = onSlope(X, u, 0.4);
  if (lit > 0.5) L.face(ctx, V, [onSlope(X - w / 2, u - 0.003, 0.42), onSlope(X + w / 2, u - 0.006, 0.42), onSlope(X + w / 2 + 6, u - 0.036, 0.5), onSlope(X - w / 2 + 6, u - 0.03, 0.5)], rgba('#562256', 0.4 * clamp(up)));
  L.stand(ctx, V, x, Z, (c, k) => {
    if (up < 1) { c.beginPath(); c.rect(-w * k, -9 * k, 2 * w * k, 9.06 * k); c.clip(); } // it grows out of the soil at its foot
    c.translate(0, (1 - up) * 2.75 * k); if (flash > 0) wash(c, 0, -(y + h / 2) * k, 3.6 * k, '#ffd27a', 0.7 * flash, { sy: 0.5 });
    const m = lit > 0.5 ? { fill: '#fdeabd', lit: '#fffbe6', shade: '#d99c80', ink: '#241a5c', post: '#8a4c5e' } : { fill: '#5d4e9a', lit: '#8f82c8', shade: '#2c2465', ink: '#f3e6ff', post: '#1b1546' };
    for (const s of [-0.36, 0.36]) fill(c, rrect((s * w - 0.07) * k, -(y + 0.2) * k, 0.14 * k, (y + 0.45) * k, 0), m.post);
    const sh = poly([[(-w / 2) * k, -(y + h) * k], [(w / 2) * k, -(y + h * 1.03) * k], [(w / 2 + 0.03) * k, -(y - 0.02) * k], [(-w / 2 - 0.02) * k, -y * k]]);
    solid(c, sh, { fill: m.fill, light: [-1, -0.3], lit: m.lit, litW: 1.2 * k, shade: m.shade, shadeW: 1.6 * k, shadeA: 0.7 });
    const bx = (-w / 2 + 0.68) * k, by = -(y + h / 2) * k, S = 0.62 * k; tickbox(c, bx, by, S, 1, { col: m.ink, w: S * 0.1, seed: 5 }); if (tick > 0) check(c, bx, by, S * 1.12, tick, { col: m.ink });
    if (inkOn > 0) L.lettering(c, text, (-w / 2 + 1.25) * k, by + 0.2 * k, (w - 1.6) * k, 0.4 * k, rgba(m.ink, inkOn));
  }, { y: Y });
}
/** 3.28 below, deep in the shade: the wash is done, the gripper lowers your coat into the picture, and it has come out the size of a doll's */
function inTheValley(ctx, V, t) {
  const q = Q26(), u0 = 0.03, G = (X, h = 0) => { const [x, y, z] = onSlope(X, u0, 0.35 + h); return V.p(x, y, z); }, m = G(1.6);
  if (m[1] > 4300 || m[3] < 2.4) return; // still over us: nothing of it is in the picture yet, the arm neither
  const k = m[2], come = 1 - E.sio(seg(t, q.trusted - 0.42, q.trusted + 0.56)), show = E.sio(seg(t, q.trusted + 0.1, q.laundry - 0.05));
  wash(ctx, G(3.4, 1.8)[0], G(3.4, 1.8)[1], 6 * k, '#2b8fc0', 0.42 * clamp((m[3] - 3) / 5), { core: 0.35 });
  washer(ctx, m[0], m[1], k, t, seg(t, q.cant, q.trusted));
  nameBoard(ctx, V, 9.25, u0 - 0.012, 'YOUR LAUNDRY', { lit: 0, w: 4.3, h: 1.1, y: 1.2, up: E.back(seg(t, q.laundry - 0.3, q.laundry + 0.1)), t });
  const at = G(5.0, 3.15), tip = [at[0] + (3.4 * come + 0.12 * show) * k, at[1] - 7 * come * k], sw = 0.3 * Math.sin((t - q.trusted) * 4.6) * Math.exp(-Math.max(0, t - q.trusted) * 0.8) * (t > q.trusted - 0.3 ? 1 : 0) + 0.03 * Math.sin(t * 2.2);
  const top = [tip[0] + 3.4 * k, tip[1] - 7 * k];
  const s = 0.0062 * k; L.gripper(ctx, tip[0], tip[1], s, t, { r: 0.26, arm: top, open: 0.1, think: 0.7, light: [-1, -0.4], m: DARKGRIP, w0: 46, w1: 80 });
  dollCoat(ctx, tip[0], tip[1] - 0.05 * k, k, sw, t);
  L.gripper(ctx, tip[0], tip[1], s, t, { r: 0.26, arm: top, open: 0.1, think: 0.7, light: [-1, -0.4], m: DARKGRIP, only: 'front' });
  // drops of water
  for (let i = 0; i < 5; i++) { const v = ((t * 1.1 + i * 0.2) % 1), a = seg(t, q.trusted, q.trusted + 0.2); if (a > 0) fill(ctx, ell(tip[0] + (0.2 * (i - 2) + 0.06 * Math.sin(i * 9)) * k * 0.7, tip[1] + (1.55 + 2.2 * v * v) * k, 0.028 * k, 0.05 * k), rgba('#a8ecff', 0.9 * a * (1 - v))); }
}
/** A hanger of the usual size, and on it, far too small, your yellow coat. (x, y) = the hook in the fingers, k = pixels in one metre */
function dollCoat(ctx, x, y, k, r, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(r);
  const w = 1.25 * k, C1 = { fill: '#e2a52c', lit: '#ffe07a', shade: '#8a4b4a' }, lit = [-0.6, -0.5];
  line(ctx, curveOpen([[0.0, 0], [0.12 * k, -0.02 * k], [0.13 * k, 0.12 * k], [0, 0.2 * k], [0, 0.36 * k]], 8), '#9fb6e6', 0.045 * k);
  line(ctx, curveOpen([[-w, 0.95 * k], [-w * 0.55, 0.66 * k], [0, 0.36 * k], [w * 0.55, 0.66 * k], [w, 0.95 * k]], 8), '#0f0b34', 0.21 * k, { cap: 'round' });
  line(ctx, curveOpen([[-w, 0.95 * k], [-w * 0.55, 0.66 * k], [0, 0.36 * k], [w * 0.55, 0.66 * k], [w, 0.95 * k]], 8), '#b98a78', 0.14 * k, { cap: 'round' }); line(ctx, [[-w * 0.94, 0.98 * k], [w * 0.94, 0.98 * k]], '#8f6a74', 0.08 * k);
  // the coat: shoulders not half as wide as the hanger
  const c = 0.5 * k, oy = 0.42 * k, P2 = (l) => l.map(([a, b, f]) => [a * c, oy + b * c, ...(f ? [f] : [])]), S = (sh, more = {}) => solid(ctx, sh, { fill: C1.fill, light: lit, lit: C1.lit, litW: 0.2 * c, shade: C1.shade, shadeW: 0.5 * c, ...more });
  for (const d of [-1, 1]) { const f = 0.06 * Math.sin(t * 3 + d); S(blob(P2([[d * 0.42, 0.2], [d * 0.72, 0.42], [d * (1.0 + f), 1.12, 1], [d * (0.76 + f), 1.22, 1], [d * 0.46, 0.72]]), 0.8)); }
  S(blob(P2([[-0.46, 0.16], [0, 0.04], [0.46, 0.16], [0.56, 0.9], [0.74, 1.72, 1], [0, 1.84], [-0.74, 1.72, 1], [-0.56, 0.9]]), 0.85), { inside: () => { line(ctx, P2([[0, 0.1], [0.03, 1.8]]), '#8a4b4a', 0.035 * c); for (const v of [0.45, 0.8, 1.15]) fill(ctx, circ(0.1 * c, oy + v * c, 0.05 * c), '#fff0c0'); } });
  S(blob(P2([[-0.34, 0.12], [-0.4, -0.2], [0, -0.44], [0.4, -0.2], [0.34, 0.12], [0, 0.22]]), 0.95)); fill(ctx, blob(P2([[-0.2, 0.05], [-0.22, -0.14], [0, -0.27], [0.22, -0.14], [0.2, 0.05], [0, 0.12]]), 0.95), '#6b3548');
  ctx.restore();
}
/** A washing machine out in the field, its door open, the drum still turning */
function washer(ctx, x, y, k, t, open) {
  const w = 2.7 * k, h = 2.9 * k, body = rrect(x - w / 2, y - h, w, h, 0.12 * k);
  fill(ctx, ell(x + 0.7 * k, y, 2.3 * k, 0.22 * k), 'rgba(8,4,34,.6)');
  solid(ctx, body, { fill: '#5b5299', light: [1, -0.25], lit: '#bfe9ff', litW: 0.5 * k, litA: 0.7, shade: '#1f1a55', shadeW: 1.5 * k, inside: () => { fill(ctx, rrect(x - w / 2, y - h, w, 0.52 * k, 0), '#453c82'); fill(ctx, rrect(x - 1.1 * k, y - h + 0.13 * k, 0.72 * k, 0.26 * k, 0.04 * k), '#2a2362'); for (const i of [0, 1, 2]) fill(ctx, circ(x + (0.35 + i * 0.32) * k, y - h + 0.26 * k, 0.09 * k), i === 2 ? '#8ff0ff' : '#8a80c4'); } });
  const cx = x + 0.05 * k, cy = y - 1.22 * k, R = 0.92 * k;
  fill(ctx, circ(cx, cy, R * 1.12), '#8f86c9'); fill(ctx, circ(cx, cy, R * 0.94), '#120d38');
  clipTo(ctx, circ(cx, cy, R * 0.94), () => { wash(ctx, cx, cy, R * 1.2, '#2aa5cf', 0.7); for (let i = 0; i < 6; i++) { const a = t * 1.7 + (i / 6) * TAU; line(ctx, [[cx + Math.cos(a) * R * 0.3, cy + Math.sin(a) * R * 0.3], [cx + Math.cos(a) * R * 0.9, cy + Math.sin(a) * R * 0.9]], '#2f6f9f', 0.05 * k, { a: 0.8 }); } for (const [a, r, c] of [[t * 0.9, 0.42, '#7a4a78'], [t * 0.9 + 2, 0.36, '#3b5aa8'], [t * 0.9 + 4, 0.4, '#c79a86']]) solid(ctx, blob([[-1, 0], [-0.4, -0.7], [0.5, -0.6], [1, 0.1], [0.3, 0.7], [-0.6, 0.6]].map(([p, q]) => [cx + Math.cos(a) * R * 0.35 + p * r * R, cy + R * 0.42 + Math.sin(a) * R * 0.12 + q * r * R * 0.8]), 0.95), { fill: c, light: [1, -0.6], lit: '#d9f6ff', litW: 0.1 * R, shade: '#1a1446', shadeW: 0.4 * R }); });
  // the door swung open to the left
  const d = 0.42 + 0.1 * Math.sin(open * 3); ctx.save(); ctx.translate(cx - R * 1.1, cy); ctx.scale(d, 1); fill(ctx, circ(-R * 1.05, 0, R * 1.05), '#7f76bd'); fill(ctx, circ(-R * 1.05, 0, R * 0.78), 'rgba(120,214,240,.5)'); ctx.restore();
}
/** Close to the lens, where a grade is dear, the light does not come: towers of coins, a marker that stays empty, the signpost */
function slopeFront(ctx, V, t) {
  const warm = heatAt(t), put = (sx, sy, d, draw) => { const [X, Y, Z] = at27(sx, sy, d); L.stand(ctx, V, X, Z, draw, { y: Y }); };
  put(1652, 1260, 5.2, (c, k) => L.marker(c, k, t, { size: 1.24, post: 1.46, seed: 4 }));
  // three towers of coins, higher than a man
  [[1548, 1270, 4.6, 13, 3], [1908, 1300, 4.3, 21, 5], [1728, 1360, 3.8, 13, 9]].forEach(([sx, sy, d, n, seed]) => put(sx, sy, d, (c, k) => coinTower(c, k, n, seed, warm)));
  put(338, 1330, 5, (c, k) => signPost(c, k, t, warm));
}
/** One tower of n coins in the shade, its left side catches what light there is */
function coinTower(ctx, k, n, seed, warm) {
  const h = 0.118 * k, R = 0.36 * k, e = R * 0.24, g = ctx.createLinearGradient(-R, 0, R, 0);
  [[0, mixc('#b07a78', '#ffd08a', warm)], [0.16, mixc('#8a5c74', '#d58f5e', warm)], [0.5, '#54315e'], [1, '#24143f']].forEach(([p, c]) => g.addColorStop(p, c));
  for (let i = 0; i < n; i++) {
    const X = (rn(seed + i * 5) - 0.5) * R * 0.2 + 0.05 * R * Math.sin(i * 0.35 + seed), Y = -i * h;
    if (Y < -3000) break;
    ctx.save(); ctx.translate(X, Y);
    ctx.beginPath(); ctx.ellipse(0, 0, R, e, 0, 0, Math.PI); ctx.lineTo(-R, -h); ctx.ellipse(0, -h, R, e, 0, Math.PI, 0, true); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, 0, R, e, 0, 0.04, Math.PI - 0.04); ctx.strokeStyle = '#1c1038'; ctx.lineWidth = Math.max(1.5, 0.12 * h); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, -h * 0.86, R, e, 0, Math.PI * 0.45, Math.PI - 0.03); ctx.strokeStyle = mixc('#c08a86', '#ffe2a0', warm); ctx.globalAlpha *= 0.75; ctx.lineWidth = Math.max(1.2, 0.07 * h); ctx.stroke();
    if (i === n - 1) { ctx.globalAlpha /= 0.75; ctx.beginPath(); ctx.ellipse(0, -h, R, e, 0, 0, TAU); ctx.fillStyle = mixc('#6a4270', '#a8687a', warm); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, -h, R * 0.74, e * 0.74, 0, 0, TAU); ctx.strokeStyle = '#3a2150'; ctx.lineWidth = 0.05 * R; ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -h, R, e, 0, Math.PI * 0.8, Math.PI * 1.75); ctx.strokeStyle = mixc('#d0a0a0', '#ffe9b4', warm); ctx.lineWidth = 0.03 * R; ctx.stroke(); }
    ctx.restore();
  }
}
function signPost(ctx, k, t, warm0 = 0) {
  const warm = Math.round(warm0 * 8) / 8; // every colour of the grain costs a new grain picture
  const q = Q26(), b = E.sio(seg(t, q.rough - 0.25, q.rough + 0.15)), wood = { fill: '#3b2c6b', lit: mixc('#d8908a', '#ffc27a', warm), shade: '#171040' };
  solid(ctx, rrect(-0.075 * k, -2.98 * k, 0.15 * k, 4.2 * k, 4), { fill: '#241a52', light: [-1, -0.1], lit: mixc('#c57f86', '#ffb878', warm), litW: 0.05 * k, shade: '#0d0830', shadeW: 0.1 * k });
  const board = (y, w, h, r, draw, cut, on) => { if (on <= 0) return; ctx.save(); ctx.translate(0, y * k); ctx.rotate(r + (1 - on) * 0.3); ctx.globalAlpha *= clamp(on * 3); const W1 = w * k, H1 = h * k, sh = poly(cut ? [[-W1 * 0.42, -H1 / 2], [W1 * 0.5, -H1 / 2], [W1 * 0.5 + H1 * 0.62, 0], [W1 * 0.5, H1 / 2], [-W1 * 0.42, H1 / 2]] : [[-W1 * 0.42, -H1 / 2], [W1 * 0.58, -H1 * 0.47], [W1 * 0.575, H1 / 2], [-W1 * 0.425, H1 * 0.48]]); solid(ctx, sh, { fill: wood.fill, light: [-1, -0.25], lit: wood.lit, litW: 0.16 * W1, litA: 0.8, shade: wood.shade, shadeW: 0.3 * W1, inside: () => { for (const v of [-0.2, 0.18]) line(ctx, [[-W1 * 0.42, v * H1], [W1 * 0.6, (v + 0.03) * H1]], '#1d1450', 0.012 * k, { a: 0.6 }); } }); draw(W1, H1); ctx.restore(); };
  // the arrow points down to where we stand
  board(-2.58, 2.12, 0.4, 0.075, (w, h) => L.lettering(ctx, 'PRICE OF THE GRADE', -w * 0.36, h * 0.2, w * 0.86, h * 0.4, '#ffe9bf'), true, 1);
  board(-1.93, 1.86, 0.46, -0.035, (w, h) => { L.lettering(ctx, 'ROUGH PATTERN', -w * 0.37, -h * 0.03, w * 0.86, h * 0.3, '#ffe9bf'); type(ctx, 'METR, NOVEMBER 2026', -w * 0.37, h * 0.345, { size: h * 0.225, font: 'sans', weight: 600, col: '#f4d6b4', track: 0.05 }); }, false, b);
}
shot({ id: '3.26', rows: ['3.26', '3.27', '3.28'], draw: slopeWide, get out() { return overTheHill; } });

// ---------- 3.29  Behind the hill, where the sun never comes: a blank marker, and somebody pays and pays ----------
const Q29 = times('3.29', (S) => ({ r: S.r('3.29'), things: S.w('things'), no: S.w('no'), grade: S.w('grade'), any: S.w('any'), price: S.w('price'), priceE: S.we('price'), next: S.r('3.30') }));
const BLANK = { x: 1240, y: 452, r: 158 };
const cam29 = (t) => { const q = Q29(); return cam(along(t, [930, 566, 1.0], [[q.r - 0.4, q.next - q.r - 0.06, [1000, 540, 1.13], E.sio]])); };
const backCrest = (x) => 300 - 118 * Math.exp(-(((x - 420) / 520) ** 2)) + 20 * Math.sin(x * 0.0071) + 9 * Math.sin(x * 0.019 + 1) + 0.05 * x;
function behind(ctx, t, s, { tilt = 0, part = null, base = 1 } = {}) {
  const q = Q29(), C0 = cam29(t), C = tilt ? cam([C0.cx, C0.cy + tilt, C0.z]) : C0, { X, Y, z } = C, sun = [560, 250];
  // the sky over the crest, bright where the sun stands on the other side
  if (part !== 'hill') {
    ctx.fillStyle = grad(ctx, 0, Y(-260), 0, Y(330), [0, '#2a2262'], [0.45, '#7a5590'], [0.8, '#eea183'], [1, '#ffe2a2']); ctx.fillRect(-60, -60, 2040, part ? 1200 : Math.max(0, Y(560)) + 60);
    grainLight(ctx, X(sun[0]), Y(sun[1]), 760 * z, '#ffe7ae', 0.8, { sy: 0.8 });
    // rays that pass over our heads and never come down
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 9; i++) { const a = -2.75 + i * 0.29 + 0.045 * Math.sin(t * 0.5 + i * 1.7), w = 0.035 + 0.03 * rn(i + 3), R = 1700; ctx.fillStyle = gradR(ctx, X(sun[0]), Y(sun[1]), R * z, [0, 'rgba(255,214,140,.34)'], [0.5, 'rgba(255,190,130,.12)'], [1, 'rgba(255,180,130,0)']); poly([[X(sun[0]), Y(sun[1])], [X(sun[0] + Math.cos(a - w) * R), Y(sun[1] + Math.sin(a - w) * R)], [X(sun[0] + Math.cos(a + w) * R), Y(sun[1] + Math.sin(a + w) * R)]])(ctx.beginPath() ?? ctx); ctx.fill(); }
    ctx.restore();
  }
  if (part === 'sky') return;
  const rim = Array.from({ length: 61 }, (_, i) => { const x = lerp(-500, 2500, i / 60); return [X(x), Y(backCrest(x))]; }), hill = poly([...rim, [X(2500), Y(2600)], [X(-500), Y(2600)]]);
  fill(ctx, hill, '#191247');
  clipTo(ctx, hill, () => {
    ctx.fillStyle = grad(ctx, 0, Y(180), 0, Y(1100), [0, '#3a2a68'], [0.16, '#241b58'], [0.6, '#17113f'], [1, '#0c0828']); ctx.fillRect(-60, -60, 2040, 1200);
    for (const [a, w] of [[0.5, 5], [0.3, 12]]) line(ctx, rim, '#ffcf92', w * z, { a });
    // old furrows nobody works any more
    for (let i = 0; i < 9; i++) { const y0 = 430 + i * i * 9 + i * 34; line(ctx, curveOpen(Array.from({ length: 7 }, (_, j) => { const x = -300 + j * 440; return [X(x), Y(y0 + 24 * Math.sin(x * 0.0021 + i * 0.8) + (x - 900) * 0.03)]; }), 6), i % 2 ? '#0f0a33' : '#2e2462', (3 + i * 1.3) * z, { a: 0.75 }); }
    speck(ctx, X(-200), Y(1000), X(1500), Y(300), '#0b0728', 0.75);
  });
  // the marker: post and blank round board
  const gy = 812, up = E.sio(seg(t, q.r + 0.1, Math.min(q.priceE + 0.05, q.next - 0.5)));
  fill(ctx, ell(X(930), Y(gy + 8), 470 * z, 40 * z), 'rgba(6,3,28,.55)');
  const pole = [X(BLANK.x), Y(BLANK.y)];
  solid(ctx, rrect(pole[0] - 13 * z, pole[1], 26 * z, (gy + 24 - BLANK.y) * z, 0), { fill: '#2c2260', light: [-1, -0.2], lit: '#8f6f9a', litW: 9 * z, shade: '#0d0830', shadeW: 14 * z });
  const plank = [pole[0], Y(BLANK.y + BLANK.r + 78)]; solid(ctx, poly([[plank[0] - 108 * z, plank[1] - 33 * z], [plank[0] + 106 * z, plank[1] - 37 * z], [plank[0] + 109 * z, plank[1] + 32 * z], [plank[0] - 105 * z, plank[1] + 35 * z]]), { fill: '#4d4390', light: [-0.9, -0.6], lit: '#d99a90', litW: 26 * z, shade: '#1c164c', shadeW: 40 * z }); type(ctx, 'GRADE', plank[0], plank[1] + 16 * z, { size: 46 * z, font: 'sans', weight: 700, col: '#fff0cf', track: 0.06, align: 'center' });
  blankBoard(ctx, pole[0], pole[1], BLANK.r * z);
  // the price grows under his feet, coin by coin, and carries him up into the light, as high as the board. It stays blank
  payHill(ctx, C, gy, up, t);
  L.grassFront(ctx, t, Y(1010), 44, { high: 150, col: '#080420', seed: 5 });
  foot(ctx, 0.5 * base);
}
/** Stacks of coins from the back to the front: [x, how far to the front, coins at the end]. The first of the middle row carries him */
const STACKS = [[-158, -20, 8], [-92, -24, 15], [-30, -26, 21], [36, -26, 20], [100, -24, 14], [164, -20, 7], [0, 0, 26], [-128, 2, 10], [-62, 4, 18], [64, 4, 17], [130, 2, 9], [-190, 24, 3], [-104, 28, 7], [-36, 32, 11], [32, 32, 10], [98, 28, 6], [178, 24, 3]];
const PAYX = 872;
function payHill(ctx, C, gy, up, t) {
  const q = Q29(), z = C.z, r = 35 * z, H = 13.5 * z;
  const coin = (x, y, top, k) => { ctx.beginPath(); ctx.ellipse(x, y + H, r, r * 0.36, 0, 0, Math.PI); ctx.lineTo(x - r, y); ctx.lineTo(x + r, y); ctx.closePath(); ctx.fillStyle = mixc('#4c2f4e', '#7d5148', k); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.36, 0, 0, TAU); ctx.fillStyle = top ? mixc('#c48a55', '#ffd07a', k) : mixc('#8a5f55', '#c08a58', k); ctx.fill(); if (top) wire(ctx, ell(x, y, r * 0.7, r * 0.25), mixc('#8f5c48', '#b87544', k), 2 * z); line(ctx, [[x - r, y + 1], [x - r, y + H]], '#ffdc9c', 2.6 * z, { a: 0.45 + 0.5 * k }); };
  STACKS.forEach(([dx, dy, most], c) => {
    const n = 1 + (most - 1) * clamp(up * 1.12 - 0.12 * rn(c * 5 + 2)), base = C.Y(gy + dy - 6), x0 = C.X(PAYX + dx), whole = Math.floor(n), rest = n - whole, mine = c === 6;
    for (let l = 0; l <= (rest > 0.02 ? whole : whole - 1); l++) { const last = l === whole, y = base - (l + 1) * H - (last && !mine ? (1 - rest) * 46 * z : 0) + (mine ? (1 - rest) * H * (rest > 0.02 ? 1 : 0) : 0), jx = (rn(c * 31 + l) - 0.5) * 7 * z; if (last && !mine && rest < 0.35) continue; coin(x0 + jx, y, l >= whole - 1, clamp((gy - 150 - (y - C.Y(0)) / z) / 230)); }
    if (!mine) return;
    // he stands on it and holds out one more
    const fy = base - n * H + 0.1 * H, k = 3.3 * z, sw = Math.sin((t - q.r) * 2.1), hand = [31 + 1.2 * sw, -73 + 1.6 * sw];
    K.person(ctx, x0, fy, 330 * z, t, { wear: 'd3lilac', hair: 'short', skin: K.skinIn(0.55), dir: 1, look: 0.35, light: [-1, -0.45], rim: '#ffdba4', rimA: 1, hand, handF: [12, -42] });
    coin29(ctx, x0 + (hand[0] + 6.5) * k, fy + (hand[1] - 2.4) * k, 25 * z, 0.5);
  });
}
/** The blank round board: the same thing is the face of the clock a moment later */
function blankBoard(ctx, x, y, r, day = 0) {
  fill(ctx, circ(x + r * 0.05, y + r * 0.08, r * 1.02), 'rgba(6,3,28,.5)');
  solid(ctx, circ(x, y, r), { fill: mixc('#4d4390', '#4a5cae', day), light: [-0.5, -1], lit: mixc('#d99a90', '#8f9ee0', day), litW: 0.09 * r, shade: mixc('#1c164c', '#1d2560', day), shadeW: 0.12 * r });
  solid(ctx, circ(x, y, r * 0.87), { fill: mixc('#a99cc9', '#f7efdc', day), light: [-0.6, -1], lit: mixc('#e6cbd2', '#fffaf0', day), litW: 0.5 * r, shade: mixc('#6b5f9e', '#c9b7c6', day), shadeW: 0.9 * r });
}
const coin29 = (ctx, x, y, r, sq = 0.4) => { fill(ctx, ell(x, y + r * 0.16, r, r * sq), '#7a4c4a'); fill(ctx, ell(x, y, r, r * sq), '#d9a25a'); wire(ctx, ell(x, y, r * 0.7, r * sq * 0.7), '#8f5c48', Math.max(1, r * 0.08)); };
/** The camera sinks behind the next hill: its dark crest with the lit rim comes up from below and brings him and the blank board along. Behind it the sun stands low, its light spreads from the crest until it has swallowed the land we came from. The picture is never empty */
const overTheHill = { k: 'fn', lead: 0.42, dur: 1.4, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const v = E.io(u), tilt = -900 * (1 - v), C0 = cam29(t), C = cam([C0.cx, C0.cy + tilt, C0.z]), sx = C.X(560), sy = C.Y(250), R = 2250 * E.io(seg(u, 0.3, 0.9)), burst = 1 - E.sio(seg(u, 0.72, 0.9));
  if (R < 2250) { ctx.save(); ctx.translate(0, -90 * seg(v, 0.2, 1)); before(ctx); ctx.restore(); }
  if (R > 0) { clipTo(ctx, circ(sx, sy, R), () => behind(ctx, t, 0, { part: 'sky', tilt })); if (burst > 0) { const w = 60 + 0.34 * R, r0 = Math.max(0, R - w), r1 = R + 0.5 * w, at = (r) => r / r1; ctx.save(); ctx.globalAlpha *= burst; ctx.fillStyle = gradR(ctx, sx, sy, r1, [at(r0), 'rgba(255,226,162,0)'], [at(R - 0.1 * w), 'rgba(255,240,196,1)'], [at(R + 0.06 * w), 'rgba(255,232,176,.95)'], [1, 'rgba(255,214,150,0)']); ctx.fillRect(-60, -60, 2040, 1200); ctx.restore(); } }
  behind(ctx, t, 0, { part: 'hill', tilt, base: seg(v, 0.1, 0.6) });
} };
shot({ id: '3.29', draw: behind, get out() { return blankToClock; } });
/** 3.29 → 3.30  The blank round board stays where it is, and round it the hallway opens: it is the clock you looked at this morning */
const blankToClock = { k: 'fn', lead: 0.44, dur: 1.1, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const C = cam29(t), x = C.X(BLANK.x), y = C.Y(BLANK.y), r = 1480 * E.io(u) + 200 * E.outC(seg(u, 0, 0.3)), disc = circ(x, y, r);
  before(ctx); clipTo(ctx, disc, () => after(ctx));
  const a = Math.min(1, u * 6) * (1 - seg(u, 0.6, 0.95)); if (a > 0) { wire(ctx, disc, rgba('#ffd9a0', 0.75 * a), 5); wire(ctx, circ(x, y, r - 14), rgba('#ffb98a', 0.22 * a), 30); }
} };

// =====================================================================================================================
// THE THREE MORNINGS. 3.30 / 3.31 the clock · 3.32 the keys and her · 3.33 her shadow tells · 3.34 the clock · 3.35 her
// =====================================================================================================================
const Q30 = times('3.30', (S) => ({
  r: S.r('3.30'), used: S.w('used'), one: S.w('one'), morning: S.w('morning'), r31: S.r('3.31'), late: S.w('late', 0, '3.31'), lateE: S.we('late', 0, '3.31'),
  r32: S.r('3.32'), keys: S.w('keys', 0, '3.32'), hand: S.w('hand', 0, '3.32'), daughter: S.w('daughter', 0, '3.32'), telling: S.w('telling', 0, '3.32'), something: S.w('something', 0, '3.32'),
  r33: S.r('3.33'), school: S.w('school', 0, '3.33'), going: S.w('going', 0, '3.33'), long: S.w('long', 0, '3.33'), oneE: S.we('one', 0, '3.33'), r34: S.r('3.34'), clock: S.w('clock', 0, '3.34'), r35: S.r('3.35'), her: S.w('her', 0, '3.35'), herE: S.we('her', 0, '3.35'),
  r36: S.r('3.36'), stayed: S.w('stayed', 0, '3.36'), turned: S.w('turned', 0, '3.36'), nothing: S.w('nothing', 0, '3.36'), r37: S.r('3.37'), left: S.w('left', 0, '3.37'), something2: S.w('something', 0, '3.37'), never: S.w('never', 0, '3.37'), hear: S.w('hear', 0, '3.37'), it: S.w('it', 1, '3.37'), r38: S.r('3.38'),
}));
const WIDEHALL = [700, 700, 0.78];
/** One camera for everything from the clock to the stairs: it only ever turns its head */
const hallCam = (t) => {
  const q = Q30(), tale = seg(t, q.r33 + 0.55, q.r34 - 0.1);
  return along(t, [796, 348.6, 1.2335], [
    [q.r + 0.1, q.late - q.r - 0.36, [1262, 452, 1.3], E.sio], [q.late - 0.34, 0.56, [1010, 330, 1.74], E.io], [q.late + 0.2, 0.6, [1012, 330, 1.78], E.sio],
    [q.r32 - 0.22, 0.98, [150, 618, 1.06], E.io], [q.r32 + 0.8, q.r33 - q.r32 - 1.1, [206, 612, 1.13], E.sio],
    [q.r33 - 0.3, 0.95, [1330, 578, 0.9], E.io], [q.r33 + 0.65, q.r34 - q.r33 - 0.72, [2440, 572, 0.92], (v) => 0.35 * v + 0.65 * v * v * (3 - 2 * v)],
    [q.r34 - 0.42, 0.98, [1072, 312, 2.5], E.sio], [q.r34 + 0.58, q.r35 - q.r34 - 0.68, [1064, 300, 2.66], E.sio],
    [q.r35 - 0.16, 0.8, [345, 652, 1.46], E.sio], [q.r35 + 0.56, q.r36 - q.r35 - 0.84, [322, 640, 1.58], E.sio],
    [q.r36 - 0.28, 0.9, [1290, 772, 1.2], E.sio], [q.r36 + 0.64, 0.46, [1282, 768, 1.22], E.sio], [q.stayed + 0.72, q.turned - q.stayed - 0.38, WIDEHALL, E.sio],
  ]);
  void tale;
};
/** The turn of the head from the girl at the window to the stairs: 0 … 1, the same pace as the camera. In its middle neither of the two is in the picture */
const toStairs = (t) => { const q = Q30(); return E.sio(seg(t, q.r36 - 0.28, q.r36 + 0.62)); };
/** A look upwards: the picture leans back a little */
const leaning = (ctx, a, draw) => { if (a <= 0) return draw(ctx); ctx.save(); ctx.translate(960, 540); ctx.transform(1, -0.115 * a, 0.16 * a, 1 - 0.1 * a, 0, 0); ctx.translate(-960, -540); draw(ctx); ctx.restore(); };
/** The second hand jumps, and trembles after the jump */
const secondHand = (t) => { const n = Math.floor(t), f = t - n; return (n + 1 - Math.exp(-f * 16) * Math.cos(f * 60)) / 60; };
const HER = { x: 300, y: 1062, h: 540 };
const lightField = (u) => [[lerp(1130, 950, u), lerp(452, 70, u)], [lerp(1452, 4700, u), lerp(414, 40, u)], [lerp(1518, 4700, u), lerp(788, 846, u)], [lerp(1196, 1040, u), lerp(826, 852, u)]];
function hallMorning(ctx, t) {
  const q = Q30(), [cx, cy, z] = hallCam(t), C = cam([cx, cy, z]), up = E.sio(seg(t, q.r34 - 0.3, q.r34 + 0.5)) * (1 - E.sio(seg(t, q.r35 - 0.16, q.r35 + 0.5)));
  const sun = E.sio(seg(t, q.used - 0.1, q.morning + 0.2)), wide = E.sio(seg(t, q.r33 - 0.05, q.school + 0.1)) * (1 - E.sio(seg(t, q.r34 - 0.35, q.r34 + 0.42)));
  const jump = seg(t, q.late - 0.02, q.late + 0.4), marks = seg(t, q.one - 0.1, q.one + 0.5), turn = toStairs(t), onStairs = turn > 0;
  const dim = 0.85 * E.sio(seg(t, q.keys - 0.75, q.keys - 0.1)) * (1 - E.sio(seg(t, q.daughter - 0.22, q.daughter + 0.34))), keysOn = t > q.r32 - 0.3 && t < q.r33 + 0.8, tell = E.sio(seg(t, q.daughter + 0.3, q.telling)) * (1 - E.sio(seg(t, q.r35 + 0.3, q.r35 + 0.8)));
  const pats = lightField(wide);
  const scene = (c) => {
    leaning(c, up, (g) => {
      L.hallway(g, C, t, { sun, patchAt: pats, cross: 1 - E.sio(clamp(wide * 1.6)), clock: false, door: 0, dust: 26, wall: (w, P4) => { if (sun > 0.9 && t > q.r32 - 0.05 && !onStairs) clipTo(w, poly(P4), () => tales(w, C, t, wide, tell)); } });
      L.hallClock(g, C.X(1016), C.Y(268), 134 * z, { h: 8, m: 47 + 24 * E.sio(seg(t, q.r36 + 0.1, q.nothing + 0.3)), hands: jump, marks, second: t > q.late ? secondHand(t) : null, a: 1, u: sun });
      if (t < q.r32) L.raincoat(g, C.X(1668), C.Y(500), 1.04 * z, 0.012 * Math.sin(t * 1.7)); // it still hangs there, a moment later you have it on
      if (turn < 1 && t > q.r32 - 0.3) L.daughter(g, C.X(HER.x - 520 * turn), C.Y(HER.y), HER.h * z, t, { tell, sheet: 'back', look: 0.5, glint: 0.5 + 0.5 * Math.sin(t * 2.2) });
    });
    if (onStairs) stairs36(c, C, t);
  };
  L.blurred(ctx, dim, scene);
  if (keysOn) keysInHand(ctx, t);
  foot(ctx, 0.42);
}
/** Her shadow tells with both hands before her. u = 0 is the way she stands in the hallway (one hand hides the sheet behind her), 1 = both speak, one after the other */
const handsOf = (t, u) => { const w = Math.sin(t * 5.2), v = Math.sin(t * 5.2 + 2.3); return [[lerp(17 + 6 * w, 19 + 5 * w, u), lerp(-62 - 13 * w, -66 - 12 * w, u)], [lerp(-11.5, 23 + 5 * v, u), lerp(-43, -58 - 13 * v, u)]]; };
/** The upper edge of the light on the wall at x: her shadow stays under it from the first moment on, with all of her head */
const lightTop = (u, x) => { const [a, b] = lightField(u); return lerp(a[1], b[1], clamp((x - a[0]) / (b[0] - a[0]))); };
/** The shadow on the wall: she grows with the light, the lid of her school bag springs open, and the story tumbles out of it, down and along the wall. When you look up at the clock, the light closes over the story and she shrinks back beside the window */
function tales(ctx, C, t, u0, tell = 1) {
  const q = Q30(), z = C.z, u = clamp(u0), x = lerp(1336, 1345, u), grown = E.sio(clamp(u / 0.3)), h = lerp(372, 858 - lightTop(u, x) - lerp(34, 24, u), grown), k = h / 100, col = mixc('#6a5494', '#4d3a7e', Math.round(grown * 16) / 16), told = 1 - E.sio(seg(t, q.r34 - 0.24, q.r34 + 0.24)), open = E.back(seg(t, q.school - 0.28, q.school + 0.12)) * E.sio(clamp((u - 0.3) / 0.4)), lid = open * (1.0 + 0.05 * Math.sin(t * 7)), B = (a, b) => [C.X(x + a * k), C.Y(858 + b * k)], turnLid = (a, b) => { const dx = a - 11.4, dy = b + 67.5, w = -1.75 * lid, c = Math.cos(w), s = Math.sin(w); return B(11.4 + dx * c - dy * s, -67.5 + dx * s + dy * c); };
  L.silhouette(ctx, col, (s) => { L.daughter(s, C.X(x), C.Y(858), h * z, t, { tell, sheet: grown < 0.5 ? 'back' : null, hands: u > 0 ? handsOf(t, clamp(u * 1.4)) : null, look: lerp(0.35, 0.5, grown) }); if (open > 0) fill(s, blob([turnLid(11.4, -69.8), turnLid(18, -71), turnLid(25, -67.5), turnLid(27, -59), turnLid(23.6, -58.6), turnLid(20.4, -64.6), turnLid(11.4, -65.4)], 0.8), col); }, lerp(0.7, 0.94, grown) * seg(t, q.r32 - 0.05, q.r32 + 0.35));
  if (u <= 0 || told <= 0 || t < q.r33) return;
  const at = [q.school - 0.04, q.school + 0.56, q.going - 0.12, q.long - 0.1, q.long + 0.42, q.oneE - 0.12];
  over(ctx, told, (g) => L.shadowTale(g, C.X(1660), C.Y(846), 2.72 * z, t, (i) => seg(t, at[i], at[i] + 0.5), { colour: col, light: '#ffe2a8', from: B(18, -65), pour: Math.max(0, t - q.school + 0.2) }));
}
/** The car keys in your hand, huge and close; your sleeve comes from the left, out of the dark */
function keysInHand(ctx, t) {
  const q = Q30(), up = E.back(seg(t, q.keys - 0.64, q.keys + 0.06)), off = E.inQ(seg(t, q.r33 - 0.28, q.r33 + 0.42)), s = 3.05, ring = Math.exp(-Math.max(0, t - q.keys) * 1.5), a = 0.05 * Math.sin(t * 2.1) + 0.34 * ring * Math.sin((t - q.keys) * 11), blur = 0.62 * E.sio(seg(t, q.daughter - 0.2, q.daughter + 0.4));
  const x = 552 - 1010 * (1 - up) - 560 * off, y = 196 - 70 * (1 - up) + 330 * off + 5 * Math.sin(t * 1.6);
  const ring3 = [x + 73 - 43.6 * s, y + 182 - 65 * s]; // where thumb and forefinger of the pinching hand meet
  L.blurred(ctx, blur, (c) => { L.keys3(c, ...ring3, s, a, 1); K.hand(c, 'pinch', x + 73, y + 182, s, t, { m: K.SKIN.you, sl: K.SLEEVE.coat, light: [1, -0.45], rim: '#ffe6b0', rimA: 1, sleeveLen: 1300, r: 0.12, flip: -1 }); L.keys3(c, ...ring3, s, a, 2, Math.PI - 0.34 - a); });
}
/** 3.36  You stayed: side by side on the stairs, the story is a bubble, and it bursts */
/** From one way of standing into another: w = 0 … 1. No figure changes its limbs from one picture to the next */
const mixJoint = (a, b, w) => (Array.isArray(a) ? a.map((v, i) => mixJoint(v, b[i], w)) : typeof a === 'number' ? lerp(a, b, w) : a);
const poseMix = (from, to, w) => (t, o) => { const a = (typeof from === 'function' ? from : K.POSES[from])(t, o), b = K.POSES[to](t, o); return Object.fromEntries(Object.keys(a).map((k) => [k, b[k] == null ? a[k] : mixJoint(a[k], b[k], w)])); };
const seated = (t, o) => { const j = K.POSES.sit(t, o), d = o.drop ?? 10; return { ...j, kN: [19.8, -33.6], aN: [20.6, -4 - d], kF: [21.4, -34], aF: [24.2, -4 - d] }; };
function stairs36(ctx, C0, t) {
  const q = Q30(), come = 1 - toStairs(t), C = cam([C0.cx - 900 * come, C0.cy - 60 * come, C0.z]), { X, Y, z } = C, look = 0.25 + 0.55 * E.sio(seg(t, q.stayed + 0.2, q.turned + 0.3)) * (1 - 0.7 * E.sio(seg(t, q.nothing + 0.25, q.nothing + 0.7))), laugh = seg(t, q.nothing + 0.06, q.nothing + 0.5), shake1 = 2.2 * Math.sin(t * 24) * Math.sin(Math.PI * laugh);
  L.hallStairs(ctx, C, { part: 'back' });
  // you, one step higher, an arm round her; the keys lie beside you
  const y2 = L.stairAt(2)[1], y1 = L.stairAt(1)[1];
  K.du(ctx, X(1560), Y(y2 + 252) + shake1 * z, 889 * z, t, { pose: (a, o) => seated(a, { ...o, drop: 9.9 }), dir: -1, look: look * 0.8, light: [-1, -0.3], rim: '#fff0c0', rimA: 1, hand: [20, -46], handF: [24, -40] });
  L.kid3(ctx, X(1408), Y(y1 + 190), 670 * z, t, { pose: (a, o) => seated(a, { ...o, drop: 15.2 + 1.6 * Math.sin(t * 4) }), look, hand: [27 + 2 * Math.sin(t * 3), -58 - 4 * Math.sin(t * 3)], handF: [22, -44], light: [-1, -0.3], rim: '#fff0c0' });
  L.hallStairs(ctx, C, { part: 'front' });
  // flat on the step behind you, in its shadow
  { const [sx, sy] = L.stairAt(3); ctx.save(); ctx.translate(X(sx + 18), Y(sy - 25)); ctx.scale(1, 0.56); ctx.save(); ctx.globalAlpha *= 0.55; fill(ctx, ell(52 * z, 14 * z, 62 * z, 15 * z), '#3a1f3c'); ctx.restore(); ctx.rotate(-1.44); L.keys3(ctx, 0, 0, 0.57 * z, 0.1, 0); ctx.restore(); }
  const grow = E.sio(seg(t, q.r36 + 0.35, q.turned - 0.1)), fly = E.sio(seg(t, q.stayed + 0.2, q.nothing + 0.1)), bx = lerp(1228, 905, fly) + 16 * Math.sin(t * 1.9), by = lerp(800, 520, fly) + 12 * Math.sin(t * 2.4), r = lerp(20, 150, grow) * E.outC(seg(t, q.r36 + 0.35, q.r36 + 0.65));
  if (t > q.r36 + 0.35) L.storyBubble(ctx, X(bx), Y(by), r * z, t, seg(t, q.nothing, q.nothing + 0.5));
}
shot({ id: '3.30', rows: ['3.30', '3.31', '3.32', '3.33', '3.34', '3.35', '3.36'], draw: hallMorning, get out() { return doorSweeps; } });
/** The light of the front door runs across the picture, and behind it the other morning is true: nobody sits on the stairs */
const doorSweeps = { k: 'fn', lead: 0.3, dur: 0.85, fn(ctx, u, before, after, t) {
  if (u >= 1) return after(ctx);
  const e = E.io(u), x = lerp(337, 2320, e), sl = 170 * Math.min(1, u * 5), edge = poly([[-80, -80], [x + sl, -80], [x - sl, 1160], [-80, 1160]]);
  before(ctx);
  if (u <= 0) return;
  clipTo(ctx, edge, () => after(ctx));
  const w = 260 * Math.sin(Math.PI * Math.min(1, u * 1.1)) + 20, a = 0.75 * Math.min(1, u * 8) * Math.min(1, (1 - u) * 4);
  for (const [k, q] of [[1, 0.35], [0.5, 0.4], [0.16, 0.6]]) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; fill(ctx, poly([[x + sl, -80], [x - sl, 1160], [x - sl - w * k, 1160], [x + sl - w * k, -80]]), rgba('#ffb870', a * q * 0.72)); ctx.restore(); }
} };
// ---------- 3.37  You left. The door falls shut, and the light narrows down to her sheet, to one line on the floor ----------
const GIRL = { x: 950, y: 1100, h: 579 };
const openAt = (t) => { const q = Q30(); return Math.max(0.006, along(t, 0, [[q.r37 - 0.27, 0.55, 0.97, E.sio], [q.left + 0.55, q.never - q.left - 0.75, 0.42, E.sio], [q.never - 0.2, q.hear - q.never + 0.1, 0.2, E.sio], [q.hear - 0.1, q.it - q.hear + 0.02, 0.032, (v) => 0.75 * v + 0.25 * v * v], [q.it - 0.08, 0.13, 0.004, E.in]])); };
const cam37 = (t) => { const q = Q30(); return cam(along(t, WIDEHALL, [[q.r37 + 0.5, q.r38 - q.r37 - 0.3, [742, 772, 0.92], E.sio]])); };
function hallLeft(ctx, t) {
  const q = Q30(), C = cam37(t), { X, Y, z } = C, open = openAt(t), gone = seg(t, q.r37 + 0.05, q.left + 1.0), sun = lerp(1, 0.42, E.sio(seg(t, q.r37 + 0.3, q.something2)));
  const shut = seg(t, q.it - 0.04, q.it + 0.5), jolt = Math.exp(-shut * 9) * Math.sin(shut * 40) * 5 * (shut > 0 && shut < 1 ? 1 : 0), lower = E.sio(seg(t, q.never + 0.05, q.hear + 0.35)), glint = Math.max(0.9 * Math.exp(-(((t - q.something2 - 0.12) / 0.34) ** 2)), 0.35 * (1 - lower) * clamp(open * 3));
  ctx.save(); ctx.translate(0, jolt);
  L.hallway(ctx, C, t, { sun, clock: false, door: open, dust: 24, out: (c, pt) => { const f = pt(lerp(-250, -760, E.inQ(gone)), 872); K.du(c, f[0], f[1], 1080 * z, t, { pose: L.walkSoft, dir: -1, light: [-1, -0.4], rim: '#fff3cf', rimA: 1, shade: 1 }); } });
  L.hallClock(ctx, X(1016), Y(268), 134 * z, { h: 8, m: 48, second: secondHand(t) });
  L.doorLight(ctx, C, t, open);
  // your long shadow leaves with you
  if (gone < 1 && open > 0.1) { const [f0, f1] = L.doorStrip(open), len = lerp(1500, 0, E.sio(gone)), a = -60, p2 = (x, v) => C.p(x, lerp(f0(x), f1(x), v)); fill(ctx, poly([p2(a - 260, 0.3), p2(a + len, 0.34), p2(a + len + 90, 0.42), p2(a + len, 0.5), p2(a - 260, 0.62)]), rgba('#341c4a', 0.62 * (1 - E.sio(seg(gone, 0.7, 1))))); }
  L.hallStairs(ctx, C);
  // she, with the slab of light across her
  const [x0, x1] = L.slabAt(open, GIRL.y), hers = (c) => L.daughter(c, X(GIRL.x), Y(GIRL.y), GIRL.h * z, t, { sheet: 'front', lower, look: lerp(0.45, -0.25, lower), glint, rim: '#fff6d0' }), k = GIRL.h / 100;
  if (x1 - x0 > 60) clipTo(ctx, poly([C.p(GIRL.x + 30, GIRL.y - 6), C.p(x1 + 300, GIRL.y - 40), C.p(x1 + 300, GIRL.y + 90), C.p(GIRL.x - 30, GIRL.y + 8)]), () => { const [f0, f1] = L.doorStrip(open); clipTo(ctx, poly([C.p(-60, f0(-60)), C.p(2600, f0(2600)), C.p(2600, f1(2600)), C.p(-60, f1(-60))]), () => fill(ctx, poly([C.p(GIRL.x - 40, GIRL.y - 8), C.p(GIRL.x + 900, GIRL.y - 90), C.p(GIRL.x + 900, GIRL.y - 40), C.p(GIRL.x + 40, GIRL.y + 14)]), 'rgba(52,28,74,.62)')); });
  hers(ctx);
  const out = (c) => { c.beginPath(); c.rect(-80, -80, X(x0) + 80, 1240); c.rect(X(x1), -80, 2100, 1240); };
  ctx.save(); out(ctx); ctx.clip(); L.silhouette(ctx, '#211a58', hers, 0.7); ctx.restore();
  if (glint > 0.02) wash(ctx, X(GIRL.x - lerp(32, 15, lower) * k), Y(GIRL.y - lerp(64, 34, lower) * k), 260 * z, '#ffd36a', 0.5 * glint);
  ctx.restore();
  foot(ctx, 0.42);
}
shot({ id: '3.37', draw: hallLeft, get out() { return lineOfLight; } });

// =====================================================================================================================
// 3.44  Hours later the machine's light looks for that morning: she stood here · you left · or you stayed. Over neither of the two there is a grade · 3.45  In the evening you stand there yourself
// =====================================================================================================================
const Q44 = times('3.44', (S) => ({ r: S.r('3.44'), further: S.w('further'), line: S.w('line'), because: S.w('because'), nobody: S.w('nobody'), tell: S.w('tell'), how: S.w('how'), morning: S.w('morning'), like: S.w('like'), turned: S.w('turned'), out: S.w('out'), outE: S.we('out'), r45: S.r('3.45'), tell2: S.w('tell', 0, '3.45'), you: S.w('you', 0, '3.45'), either: S.w('either', 0, '3.45'), r46: S.r('3.46') }));
const EVEPATCH = [[1120, 190], [1466, 172], [1506, 836], [1160, 836]];
const EVEYOU = 832, eveCam = (t) => { const q = Q44(); return cam(along(t, [690, 704, 0.8], [[q.r - 0.4, q.turned - q.r + 0.3, [742, 706, 0.875], E.sio], [q.turned + 0.1, 2.9, [716, 712, 0.83], E.sio]])); };
const HEREHER = [930, 1092], ATDOOR = [-120, 760], ATSTAIRS = [1470, 830], ATHER = [900, 860];
/** Where the machine hangs and where its light feels at this moment, on the screen. It goes round: her place, the door, the stairs, and once more */
const seek44 = (t) => {
  const q = Q44(), C = eveCam(t), w = along(t, [1010, 1040], [[q.r + 0.1, 0.55, HEREHER, E.sio], [q.line - 0.12, 0.5, ATDOOR, E.sio], [q.nobody - 0.08, 0.56, ATSTAIRS, E.sio], [q.how - 0.02, 0.5, ATHER, E.sio], [q.like - 0.14, 0.46, ATSTAIRS, E.sio], [q.turned - 0.1, 0.5, [1000, 1080], E.sio]]);
  const onFloor = clamp((w[1] - 900) / 170); return { w, onFloor, from: C.p(612 + 12 * Math.sin(t * 0.9), 236 + 12 * Math.sin(t * 1.3)), pt: C.p(w[0] + 14 * Math.sin(t * 2.7), w[1] + 8 * Math.sin(t * 3.3)), R: lerp(270, 250, onFloor) * C.z, sy: lerp(1, 0.36, onFloor), r: 104 * C.z };
};
// the figures of the two mornings, in the poses of 3.36 and 3.37
const GUESS = {
  she: [[430, 640, 215, 620], (c) => L.daughter(c, 0, 0, 579, 486.6, { sheet: 'front', look: 0.45, rimA: 0 })],
  leave: [[560, 960, 290, 936], (c) => K.du(c, 0, 0, 900, 485.35, { pose: 'walk', dir: -1, rimA: 0 })],
  // both on the stairs: you, and she in front of you; origin = your foot in space, hers lies 152 further left
  stayed: [[900, 1060, 520, 940], (c) => K.du(c, 0, 0, 889, 484, { pose: (a, o) => seated(a, { ...o, drop: 9.9 }), dir: -1, look: 0.5, hand: [20, -46], handF: [24, -40], rimA: 0 }), (c) => L.kid3(c, -152, L.stairAt(1)[1] + 190 - L.stairAt(2)[1] - 252, 670, 484, { pose: (a, o) => seated(a, { ...o, drop: 15.2 }), look: 0.7, hand: [27, -58], handF: [22, -44], rimA: 0 })],
};
const guessOf = (k) => L.guess(k, ...GUESS[k]);
/** The two mornings, each as strong as the light that lies on it, and over each the empty box for a grade */
function twoMornings(ctx, C, t, S) {
  const q = Q44(), near = (p, r) => clamp(1.25 - Math.hypot(S.w[0] - p[0], (S.w[1] - p[1]) * 0.7) / r), gone = seg(t, q.turned - 0.02, q.outE + 0.1), hum = 0.9 + 0.1 * Math.sin(t * 27) * Math.sin(t * 11), back = E.sio(seg(t, q.turned - 0.12, q.turned + 0.1));
  const A = Math.max(lerp(0.24, 1, clamp(Math.max(near(HEREHER, 620), near(ATDOOR, 620), near(ATHER, 620)))), 0.8 * back) * hum, B = Math.max(lerp(0.24, 1, near(ATSTAIRS, 700)), 0.8 * back) * hum;
  const vs = seg(t, q.r + 0.6, q.r + 1.2), vl = seg(t, q.line + 0.26, q.line + 0.84), vb = seg(t, q.nobody + 0.34, q.nobody + 0.92), P = (x, y) => C.p(x, y), z = C.z;
  L.showGuess(ctx, guessOf('she'), [215, 620], ...P(950, 1100), z, { v: vs, gone, a: A, t, seed: 1 }); L.showGuess(ctx, guessOf('leave'), [290, 936], ...P(-126, 1150), z, { v: vl, gone, a: A, t, seed: 2 });
  L.showGuess(ctx, guessOf('stayed'), [520, 940], ...P(1560, L.stairAt(2)[1] + 252), z, { v: vb, gone, a: B, t, seed: 3 });
  const box = (x, y, t0, a) => { const u = seg(t, t0, t0 + 0.34), p = P(x, y), s = 104 * z; if (u <= 0 || gone >= 1) return; ctx.save(); ctx.globalAlpha *= a * (1 - E.sio(clamp(gone * 1.4))) * (0.72 + 0.28 * Math.cos((t - t0) * 9)); wash(ctx, p[0], p[1], s * 1.5, '#36b6e2', 0.42 * u); tickbox(ctx, p[0], p[1] - 30 * gone * z, s, u, { seed: 41, w: 9 * z, col: '#dcfcff' }); ctx.restore(); };
  box(1130, 500, q.line + 0.78, A); box(1352, 376, q.nobody + 0.84, B);
}
function hallLater(ctx, t, { seek = true, edge = true } = {}) {
  const q = Q44(), C = eveCam(t), { X, Y, z } = C;
  const eve = E.sio(seg(t, q.outE - 0.12, q.r45 + 0.42)), sun = 0.52 * (1 - seg(eve, 0, 0.6)), min = 23 + 460 * eve + (t - q.r) * 0.2, h = 11 + Math.floor(min / 60), at = [[590, 906], [872, 906], [1004, 1016], [690, 1016]].map(([a, b]) => [a + 190 * eve, b + 20 * eve]);
  const walk = seg(t, q.outE + 0.05, q.you + 0.04), yx = lerp(330, EVEYOU, 1 - (1 - walk) ** 1.35), warm = seg(eve, 0.45, 1), gaze = 0.1 * E.sio(walk) - 0.4 * E.sio(seg(t, q.either - 0.1, q.either + 0.5)), rest = E.sio(seg(t, q.you - 0.2, q.you + 0.12)), stop = rest <= 0 ? L.walkSoft : rest >= 1 ? 'stand' : poseMix(L.walkSoft, 'stand', rest);
  L.hallway(ctx, C, t, { sun, eve, patchAt: at, clock: false, door: 0, dust: 22, wall: (w) => { if (warm <= 0) return; const P4 = EVEPATCH.map((p) => C.p(...p)); over(w, warm, (g) => { fill(g, poly(P4), '#f0a867'); clipTo(g, poly(P4), () => { speck(g, X(1500), 0, X(1080), 0, '#a8596a', 0.7); speck(g, 0, Y(840), 0, Y(500), '#ffd79a', 0.6); }); }); wash(w, X(1290), Y(620), 640 * z, '#ff9f5c', 0.3 * warm); clipTo(w, poly(P4), () => L.silhouette(w, '#4a2650', (s) => K.du(s, X(yx + 440), Y(880), 660 * z, t, { pose: stop, dir: 1, look: gaze }), 0.86 * warm)); } });
  L.hallClock(ctx, X(1016), Y(268), 134 * z, { h, m: min % 60, second: eve > 0 && eve < 1 ? null : secondHand(t), eve });
  L.hallStairs(ctx, C, { eve });
  if (eve > 0) { wash(ctx, X(1180), Y(980), 820 * z, '#ff9f5c', 0.26 * warm, { sy: 0.42 }); }
  // the machine looks for what was here; the room steps back while it does
  const on = 1 - E.sio(seg(t, q.turned + 0.12, q.outE + 0.1)); if (on > 0) { ctx.save(); ctx.globalAlpha *= 0.46 * on; ctx.fillStyle = '#120c3c'; ctx.fillRect(-80, -80, 2080, 1240); ctx.restore(); }
  if (seek && on > 0) {
    const S = seek44(t); ctx.save(); ctx.globalAlpha *= on; L.feelLight(ctx, S.from, S.pt, S.R, { a: lerp(0.46, 1, S.onFloor), sy: S.sy, cone: 1.7 }); twoMornings(ctx, C, t, S); K.machine(ctx, S.from[0], S.from[1], S.r, t, { think: 1, on: 1 }); ctx.restore();
  }
  // evening: you stand where she stood
  const there = E.sio(seg(t, q.outE + 0.1, q.outE + 0.5)); if (there > 0) over(ctx, there, (g) => { fill(g, ell(X(yx - 60), Y(1106), 190 * z, 17 * z), rgba('#0c0828', 0.5)); K.du(g, X(yx), Y(1100), 768 * z, t, { pose: stop, dir: 1, look: gaze, light: [1, -0.25], rim: '#ffc27a', rimA: 1 }); });
  if (edge) foot(ctx, 0.42);
}
shot({ id: '3.44', rows: ['3.44', '3.45'], draw: hallLater, get out() { return intoShadow; } });

// =====================================================================================================================
// 3.38 / 3.39  The line of light lies on the ninth line of your page. Your pen takes up the torn stroke, it is three words long
// =====================================================================================================================
const Q38 = times('3.38', (S) => ({
  r: S.r('3.38'), line: S.w('line'), almost: S.w('almost'), forgot: S.w('forgot'), write: S.w('write'), down: S.w('down'), only: S.w('only'), three: S.w('three'), words: S.w('words'), long: S.w('long'), longE: S.we('long'),
  dec: S.w('Decide', 0, '3.39'), what: S.w('what', 0, '3.39'), mat: S.w('matters', 0, '3.39'), matE: S.we('matters', 0, '3.39'), r40: S.r('3.40'), dinner: S.w('dinner', 0, '3.40'),
}));
const { hw, hwW, hwTip, BX, TX, CAP, BS } = L;
const NINTH = L.RY(8), BASE9 = NINTH + CAP * 0.5, WORDS9 = ['DECIDE', 'WHAT', 'MATTERS'];
const AT9 = (() => { const gap = hwW('DECIDE ', CAP) - hwW('DECIDE', CAP); let x = TX; return WORDS9.map((w) => { const a = x, b = x + hwW(w, CAP); x = b + gap; return [a, b]; }); })();
const cam9 = (t) => { const q = Q38(); return cam(along(t, [916, 792, 2.9], [[q.r - 0.3, q.almost - q.r + 0.3, [868, 796, 3.35], E.sio], [q.write - 0.15, q.only - q.write + 0.2, [966, 794, 2.95], E.sio], [q.dec - 0.25, q.mat - q.dec, [950, 796, 3.04], E.sio], [q.matE + 0.05, 1.6, [930, 800, 3.18], E.sio]])); };
/** Half the height of the band of light, in units of the page: it shows the line, nearly goes out on "forgot" and opens wide on "write" */
const slit = (t) => { const q = Q38(); return along(t, 1.3, [[q.r + 0.1, q.line - q.r + 0.05, 19, E.outC], [q.almost - 0.05, q.forgot - q.almost + 0.12, 1.6, E.io], [q.write - 0.3, 0.75, 41, E.outC], [q.dec - 0.3, 1.0, 33, E.sio]]); };
const write9 = (t) => { const q = Q38(); return [seg(t, q.dec - 0.05, q.what - 0.1), seg(t, q.what - 0.04, q.mat - 0.04), seg(t, q.mat - 0.01, q.matE - 0.02)]; };
/** The stroke on its way: from the torn squiggle to one taut line */
const thread9 = (t) => { const q = Q38(), e = E.io(seg(t, q.write + 0.02, q.three - 0.16)); return { e, end: lerp(TX + 74, AT9[2][1], e), amp: (1 - E.sio(clamp(e * 1.35))) ** 1.2, y: lerp(NINTH, BASE9 + 9, E.sio(e)) }; };
const TORN = [[0, 0.1], [0.08, -0.55], [0.15, 0.45], [0.24, -0.35], [0.31, 0.4], [0.42, -0.18], [0.5, 0.3], [0.62, 0.02], [0.74, 0.2], [1, 0.12]];
function tip9(t) { // the tip of the pen on the page: [x, y, how far it is lifted]
  const q = Q38(), W = write9(t), T0 = thread9(t), away = [1392, 1040];
  if (t < q.write) { const u = E.io(seg(t, q.almost - 0.05, q.write - 0.03)); return [lerp(away[0], TX + 74, u), lerp(away[1], NINTH + 1, u), 1 - E.sio(seg(u, 0.72, 1))]; }
  if (t < q.three - 0.1) return [T0.end, T0.y, 0];
  const first = hwTip('DECIDE', AT9[0][0], BASE9, CAP, 0);
  if (t < q.dec - 0.05) { const a = E.io(seg(t, q.three - 0.1, q.three + 0.36)), b = E.io(seg(t, q.long, q.dec - 0.07)), p = [lerp(AT9[2][1], AT9[2][1] + 30, a), lerp(BASE9 + 9, BASE9 + 48, a), 0.8 * a]; return [lerp(p[0], first[0], b), lerp(p[1], first[1], b), lerp(p[2], 0, b) + 0.3 * Math.sin(Math.PI * b)]; }
  if (t < q.matE - 0.02) { const i = t < q.what - 0.04 ? 0 : t < q.mat - 0.01 ? 1 : 2, p = hwTip(WORDS9[i], AT9[i][0], BASE9, CAP, W[i]); if (W[i] >= 1 && i < 2) { const n = hwTip(WORDS9[i + 1], AT9[i + 1][0], BASE9, CAP, 0), t0 = i ? q.mat - 0.04 : q.what - 0.1, v = E.sio(seg(t, t0, t0 + (i ? 0.03 : 0.06))); return [lerp(p[0], n[0], v), lerp(p[1], n[1], v), 0.35 * Math.sin(Math.PI * v)]; } return [...p, 0]; }
  const last = hwTip('MATTERS', AT9[2][0], BASE9, CAP, 1), c = E.io(seg(t, q.matE - 0.02, q.matE + 0.5)); return [lerp(last[0], 1500, c), lerp(last[1], 1080, c), c];
}
/** Everything outside the band of light lies in shade. Two steps make the soft edge */
function dark9(ctx, y, h, stops, a) {
  for (const [grow, k] of [[0, 0.55], [7, 1]]) { ctx.save(); ctx.beginPath(); ctx.rect(-80, -80, 2080, 1240); ctx.rect(-90, y - h - grow, 2100, 2 * (h + grow)); ctx.clip('evenodd'); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= a * k; ctx.fillStyle = grad(ctx, 0, 0, 1920, 700, ...stops); ctx.fillRect(-80, -80, 2080, 1240); ctx.restore(); }
}
function ninthLine(ctx, t) {
  const q = Q38(), C = cam9(t), z = C.z, Y9 = C.Y(NINTH), bx = C.X(BX), bs = BS * z, W = write9(t), T0 = thread9(t), h = slit(t) * z, dusk = E.sio(seg(t, q.matE - 0.1, q.matE + 0.75)), warm = E.sio(seg(t, q.dec - 0.25, q.matE - 0.1)), beat = 0.93 + 0.07 * Math.sin((t - q.matE) * 3.1);
  // the table, and your page on it
  ground(ctx, '#5a3a5c'); for (let i = -3; i < 9; i++) line(ctx, [[C.X(300), C.Y(560 + i * 74)], [C.X(1700), C.Y(556 + i * 74)]], '#2c1a44', 1.6 * z, { a: 0.6 });
  fill(ctx, rrect(C.X(676), C.Y(136), 600 * z, 802 * z, 2), 'rgba(16,8,44,.5)');
  L.pageFast(ctx, C, { extra: 1, extraT: 1, ninth: false });
  if (warm > 0) fill(ctx, rrect(bx - bs / 2, Y9 - bs / 2, bs, bs, 2), rgba('#ffc25a', 0.96 * warm * beat));
  tickbox(ctx, bx, Y9, bs, 1, { seed: 23, w: bs * 0.088, lean: 0.035 });
  // the ink: the torn stroke, pulled taut, then three pieces
  const cut = [E.back(seg(t, q.three - 0.04, q.three + 0.2), 1.6), E.back(seg(t, q.words - 0.04, q.words + 0.2), 1.6)], yT = C.Y(T0.y), thick = 3.6 * z;
  if (cut[0] <= 0) K.stroke(ctx, curveOpen(TORN.map(([a, b]) => [C.X(TX + a * lerp(74, T0.end - TX, T0.e > 0 ? 1 : 0)), yT + b * 14 * z * T0.amp]), 8), thick, 1, { taper: [1, lerp(0.1, 1, T0.e)], press: (k) => lerp(k < 0.55 ? 1 : lerp(1, 0.12, (k - 0.55) / 0.45), 1, clamp(T0.e * 3)), n: 70 });
  else {
    const m1 = (AT9[0][1] + AT9[1][0]) / 2, m2 = (AT9[1][1] + AT9[2][0]) / 2, S = [[AT9[0][0], lerp(m1, AT9[0][1], cut[0]), q.three], [lerp(m1, AT9[1][0], cut[0]), cut[1] > 0 ? lerp(m2, AT9[1][1], cut[1]) : AT9[2][1], q.three], [lerp(m2, AT9[2][0], cut[1]), AT9[2][1], q.words]];
    S.forEach(([a, b, t0], i) => { if (i === 2 && cut[1] <= 0) return; const hop = -9 * Math.sin(Math.PI * seg(t, t0 - 0.04, t0 + 0.26)) * (i ? 1 : 0.6), gone = 1 - E.sio(seg(W[i], 0.55, 1)); if (gone <= 0) return; ctx.save(); ctx.globalAlpha *= gone; K.stroke(ctx, [[C.X(a), yT + hop * z], [C.X((a + b) / 2), yT + hop * z], [C.X(b), yT + hop * z]], thick, 1, { taper: [1, 1] }); ctx.restore(); });
  }
  WORDS9.forEach((w, i) => { if (W[i] > 0) hw(ctx, w, C.X(AT9[i][0]), C.Y(BASE9), CAP * z, W[i], { w: 0.128 }); });
  // shade over the paper, your hand, shade over both
  const cold = [[0, '#b3a2d8'], [0.5, '#8d7dc6'], [1, '#6a5db0']], cold2 = [[0, '#a292cc'], [1, '#6c5fae']];
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = grad(ctx, 0, 0, 1920, 0, '#fff4d6', [0.45, '#ffe7bf'], [1, '#e9b7a6']); ctx.fillRect(-80, Y9 - h - 8, 2080, 2 * h + 16); clipTo(ctx, rrect(-80, Y9 - h, 2080, 2 * h, 0), () => speck(ctx, 1960, Y9, 900, Y9, '#d99a9c', 0.8)); ctx.restore();
  dark9(ctx, Y9, h, cold, 1);
  if (dusk > 0) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= dusk; ctx.fillStyle = grad(ctx, bx, 0, 1920, 0, '#c79ab4', [0.5, '#8b78b8'], [1, '#6a5cae']); ctx.fillRect(-80, Y9 - h - 7, 2080, 2 * h + 14); ctx.restore(); }
  const p = tip9(t); if (t > q.almost - 0.05 && p[1] < 1076) L.longPen(ctx, C.X(p[0]), C.Y(p[1]), 0.36 * z, t, { m: K.SKIN.you, sl: K.SLEEVE.coat, light: [-1, -0.45], lift: clamp(p[2]), r: -0.2, shadow: '#3a1c4a' });
  dark9(ctx, Y9, h, cold2, 0.92 * (1 - 0.25 * dusk));
  // a dark cup, close to the lens
  const cup = [C.X(604), C.Y(966)]; fill(ctx, circ(cup[0], cup[1], 122 * z), '#1a1346'); fill(ctx, circ(cup[0], cup[1], 101 * z), '#0d0829'); line(ctx, Array.from({ length: 12 }, (_, i) => { const a = -1.7 + i * 0.1; return [cup[0] + Math.cos(a) * 100 * z, cup[1] + Math.sin(a) * 100 * z]; }), '#5a4080', 4, { a: 0.8 }); line(ctx, Array.from({ length: 16 }, (_, i) => { const a = -2.0 + i * 0.09; return [cup[0] + Math.cos(a) * 120 * z, cup[1] + Math.sin(a) * 120 * z]; }), '#e6a98c', 6, { a: 0.35 + 0.4 * clamp(h / 120) });
  // the light itself
  const lit = clamp(h / 60) * (1 - dusk); wash(ctx, C.X(900), Y9, 900, '#ffce86', 0.2 * lit, { sy: 0.24 }); if (h < 40) { const thin = 1 - seg(h, 12, 40); fill(ctx, rrect(-80, Y9 - h * 0.8, 2080, h * 1.6, 0), rgba('#fff0c4', 0.55 * thin)); wash(ctx, 960, Y9, 1000, '#ffc46a', 0.3 * thin, { sy: 0.07 }); }
  dust(ctx, t * 3, [0, Y9 - h, 1920, Y9 + h], 26, '#fff6da', 0.7 * lit, 7);
  if (warm > 0) { wash(ctx, bx, Y9, 560 + 200 * dusk, '#ff8f3a', (0.3 + 0.3 * dusk) * warm * beat); ctx.save(); ctx.globalAlpha *= warm; fill(ctx, rrect(bx - bs * 0.47, Y9 - bs * 0.47, bs * 0.94, bs * 0.94, 2), grad(ctx, bx - bs / 2, Y9 - bs / 2, bx + bs / 2, Y9 + bs / 2, '#ffdf96', [1, '#ffab42'])); ctx.restore(); tickbox(ctx, bx, Y9, bs, 1, { seed: 23, w: bs * 0.088, lean: 0.035 }); }
  foot(ctx, 0.4);
}
/** 3.37 → 3.38  The last line of light on the floor turns level, everything else goes dark: it lies across your page */
const lineOfLight = { k: 'fn', lead: 0.5, dur: 0.98, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const C = cam37(t), a = C.p(-60, 1206), b = C.p(5200, 500), th = Math.atan2(b[1] - a[1], b[0] - a[0]), y9 = cam9(t).Y(NINTH), e = E.io(seg(u, 0, 0.86)), at = (x) => lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0]));
  const m = [811, at(811)], px = lerp(m[0], 960, e), py = lerp(m[1], y9, e), ang = lerp(th, 0, e), wide = lerp(6, 2 * slit(t) * cam9(t).z, e), bar = (c) => { c.save(); c.translate(px, py); c.rotate(ang); c.beginPath(); c.rect(-3000, -wide / 2, 6000, wide); c.restore(); };
  ctx.save(); ctx.translate(px, py); ctx.rotate(ang - th); ctx.scale(lerp(1, 2.4, e), lerp(1, 2.4, e)); ctx.translate(-m[0], -m[1]); before(ctx); ctx.restore();
  const dk = E.sio(seg(u, 0.08, 0.6)); ctx.save(); ctx.beginPath(); ctx.rect(-80, -80, 2080, 1240); ctx.fillStyle = rgba('#0f0b32', 0.9 * dk); ctx.fill(); ctx.restore();
  over(ctx, E.sio(seg(u, 0.5, 0.96)), (c) => { c.save(); c.translate(px, py); c.rotate(ang); c.translate(-960, -y9); after(c); c.restore(); });
  const v = E.sio(seg(u, 0.06, 0.3)) * (1 - seg(u, 0.72, 1)), from = lerp(222, -100, E.sio(seg(u, 0, 0.5))), to = lerp(1400, 2020, E.sio(seg(u, 0, 0.5)));
  if (v > 0) { ctx.save(); ctx.globalAlpha *= v; ctx.beginPath(); ctx.rect(from, -80, to - from, 1240); ctx.clip(); bar(ctx); ctx.fillStyle = '#ffeebc'; ctx.fill(); wash(ctx, px, py, 1000, '#ffc46a', 0.4, { sy: 0.08 }); ctx.restore(); }
} };
/** 3.39 → 3.40  Into the warm box: it is the window of the dining room */
const boxToDinner = { k: 'fn', lead: 0, dur: 1.12, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const C = cam9(t), w0 = BS * C.z * 0.93, at = [C.X(BX), C.Y(NINTH)], e = E.sio(u), w = w0 * (2300 / w0) ** e, Z = w / w0, soft = (v) => v / (1 + v ** 4) ** 0.25, k = soft(w / 1080) / soft(2300 / 1080), cx = lerp(at[0], 960, E.sio(seg(u, 0, 0.9))), cy = lerp(at[1], 540, E.sio(seg(u, 0, 0.9)));
  if (Z < 13) { ctx.save(); ctx.translate(cx, cy); ctx.scale(Z, Z); ctx.translate(-at[0], -at[1]); before(ctx); ctx.restore(); }
  const box = rrect(cx - w / 2, cy - w / 2, w, w, 0), into = E.sio(seg(u, 0.18, 0.5)), on = E.sio(seg(u, 0, 0.14));
  if (into <= 0) fill(ctx, box, rgba('#ffc56a', on));
  else clipTo(ctx, box, () => { ctx.save(); ctx.translate(cx, cy); ctx.fillStyle = '#241a48'; ctx.fillRect(-3000, -3000, 6000, 6000); ctx.scale(k, k); ctx.translate(-960, -540); after(ctx); ctx.restore(); fill(ctx, box, rgba('#ffc56a', 1 - into)); });
  if (w < 2600) wire(ctx, box, rgba('#1b2358', on), 11 * Math.min(Z, 5));
} };
shot({ id: '3.38', rows: ['3.38', '3.39'], draw: ninthLine, get out() { return boxToDinner; } });

// =====================================================================================================================
// 3.40  Tonight at dinner: the thing you could say hangs over the table, comes back, and flies out of the window
// 3.41  The same window in the morning: the letter from the other city, your street beside it
// =====================================================================================================================
const Q40 = times('3.40', (S) => ({
  r: S.r('3.40'), dinner: S.w('dinner'), say: S.w('say'), thing: S.w('thing'), or: S.w('or let'), let: S.w('let'), go: S.w('go'), goE: S.we('go'),
  r41: S.r('3.41'), did: S.w('did', 0, '3.41'), job: S.w('job', 0, '3.41'), city: S.w('city', 0, '3.41'), came: S.w('came', 0, '3.41'), up: S.w('up', 0, '3.41'), upE: S.we('up', 0, '3.41'),
  r42: S.r('3.42'), one: S.w('one', 0, '3.42'), line: S.w('line', 0, '3.42'), page: S.w('page', 0, '3.42'), pageE: S.we('page', 0, '3.42'), and: S.w('and', 0, '3.42'), most: S.w('most', 0, '3.42'), life: S.w('life', 0, '3.42'), lifeE: S.we('life', 0, '3.42'), r43: S.r('3.43'),
}));
const LOOKOUT = [180, 288, 3.0];
const cam40 = (t) => { const q = Q40(); return along(t, [1010, 500, 1.02], [[q.dinner - 0.2, q.let - q.dinner, [990, 492, 1.1], E.sio], [q.go - 0.24, 1.36, LOOKOUT, E.sio], [q.r41 + 0.4, 2.6, [186, 284, 3.12], E.sio]]); };
/** The way of the bubble: over the table, back, then out of the window, where it is the sun of the next morning */
const SUN40 = [30, 270];
/** The bubble of the kit with a tail that always finds your mouth, however far it leans over the table. tip = the point it speaks from, T 0…1 how much of the tail is left */
const MOUTH40 = [1346, 372];
function said(ctx, x, y, w, h, tip, T, turn = 0) {
  const m = K.BUB.you, r = Math.min(h * 0.46, w / 2), X = w / 2, Y = h / 2, pts = [], arc = (cx, cy, a0, a1, n) => { for (let i = 0; i <= n; i++) { const a = lerp(a0, a1, i / n); pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } }, side = (x0, x1, yy) => { for (let i = 1; i < 14; i++) pts.push([lerp(x0, x1, i / 14), yy]); };
  arc(-X + r, -Y + r, Math.PI, Math.PI * 1.5, 8); side(-X + r, X - r, -Y);
  // the round end on your side; the tail grows out of it where the way to the mouth leaves it
  const c = [X - r, 0], dx = tip[0] - x - c[0], dy = tip[1] - y - c[1], at = clamp(Math.atan2(dy, dx), -0.9, 0.9), d = 0.34 * Math.sqrt(T), end = (a) => [c[0] + r * Math.cos(a), (Y - r) * Math.sin(a) + r * Math.sin(a)];
  if (T > 0.01) {
    for (let i = 0; i <= 8; i++) pts.push(end(lerp(-Math.PI / 2, at - d, i / 8)));
    const A = end(at - d), B = end(at + d), M = end(at), P = [lerp(M[0], tip[0] - x, T), lerp(M[1], tip[1] - y, T)], q = (a, k, b, u) => (1 - u) ** 2 * a + 2 * u * (1 - u) * k + u * u * b, k1 = [lerp(A[0], P[0], 0.42), lerp(A[1], P[1], 0.42) + 0.055 * h * T], k2 = [lerp(B[0], P[0], 0.5), lerp(B[1], P[1], 0.5) + 0.012 * h * T]; // a horn, hollow above, full below
    for (let i = 1; i <= 7; i++) pts.push([q(A[0], k1[0], P[0], i / 7), q(A[1], k1[1], P[1], i / 7)]); for (let i = 6; i >= 0; i--) pts.push([q(B[0], k2[0], P[0], i / 7), q(B[1], k2[1], P[1], i / 7)]);
    for (let i = 1; i <= 8; i++) pts.push(end(lerp(at + d, Math.PI / 2, i / 8)));
  } else for (let i = 0; i <= 16; i++) pts.push(end(lerp(-Math.PI / 2, Math.PI / 2, i / 16)));
  side(X - r, -X + r, Y); arc(-X + r, Y - r, Math.PI / 2, Math.PI, 8);
  ctx.save(); ctx.translate(x, y); if (turn) ctx.rotate(turn);
  K.form(ctx, pts.map((v) => [...v, 1]), { fill: m.fill, light: [-0.4, -0.9], lit: m.lit, litW: h * 0.22, litA: 0.8, shade: m.shade, shadeW: h * 0.34, shadeA: 0.8, rim: m.rim, rimW: Math.max(1.5, h * 0.016), rimA: 0.7 }); ctx.restore();
}
function wish(ctx, t, C) {
  const q = Q40(), out = E.io(seg(t, q.say - 0.16, q.thing + 0.1)), back = E.io(seg(t, q.or - 0.1, q.let + 0.1)), v = out * (1 - back), z = C.z, t0 = q.let + 0.1;
  if (t <= t0) return said(ctx, C.X(lerp(1196, 1000, v)), C.Y(lerp(330, 388, v)) + 5 * sway(t, 2), lerp(262, 440, v) * z, lerp(204, 244, v) * z, [C.X(MOUTH40[0]), C.Y(MOUTH40[1])], 1);
}
const wishFree = (t) => { const q = Q40(), u = seg(t, q.let + 0.1, q.r41 + 0.12), e = E.sio(u), s = E.io(seg(t, q.let + 0.1, q.let + 0.5)), P0 = [1196, 330], P1 = [900, 400], P2 = [560, 90], P3 = SUN40, b = (k) => (1 - e) ** 3 * P0[k] + 3 * (1 - e) ** 2 * e * P1[k] + 3 * (1 - e) * e * e * P2[k] + e ** 3 * P3[k]; return { u, x: b(0), y: b(1), w: lerp(lerp(262, 214, s), 34, E.sio(seg(u, 0.12, 1))), h: lerp(lerp(204, 214, s), 34, E.sio(seg(u, 0.12, 1))), tail: 1 - s }; };
function drawFree(ctx, t, C, sun = 0) {
  const q = Q40(), f = wishFree(t); if (t <= q.let + 0.1) return; const w = f.w * C.z, x = C.X(f.x), y = C.Y(f.y) + 5 * sway(t, 2) * f.tail;
  if (sun < 1) said(ctx, x, y, w, f.h * C.z, [C.X(MOUTH40[0]), C.Y(MOUTH40[1])], f.tail, 0.05 * Math.sin(t * 2.2) * (1 - f.tail));
  if (sun > 0) { wash(ctx, x, y, 230 * C.z, '#ffb274', 0.7 * sun, { op: 'source-over', core: 0.2 }); wash(ctx, x, y, 96 * C.z, '#ffd79a', sun, { op: 'source-over', core: 0.3 }); ctx.save(); ctx.globalAlpha *= sun; fill(ctx, circ(x, y, w * 0.5), '#fffbec'); ctx.restore(); }
}
function dinnerAndMorning(ctx, t) {
  const q = Q40(), [cx, cy, z] = cam40(t), B = cam([cx, cy, z]), near = E.sio(seg(z, 1.12, 2.7)), Fr = cam([lerp(cx, cx - 40, near) - 124 * E.sio(seg(z, 1.8, 2.7)), cy, z * (1 + 0.62 * near)]) /* she is out of the picture before the table is no longer drawn */, dawn = E.sio(seg(t, q.goE + 0.2, q.r41 + 0.42)), gone = seg(wishFree(t).u, 0.8, 0.84);
  const up = E.sio(seg(t, q.say - 0.05, q.thing + 0.1)) * (1 - E.sio(seg(t, q.let, q.go))), after = E.sio(seg(t, q.let + 0.3, q.goE + 0.2));
  L.eveningWall(ctx, B, t, { dawn, between: (c) => { if (gone > 0) drawFree(c, t, B, dawn); } });
  if (near < 1) L.eveningTable(ctx, Fr, t, { lookL: lerp(0.12, -0.28, up), lookR: lerp(0.1, -0.5, after) });
  if (t <= q.let + 0.1) wish(ctx, t, B); else if (gone <= 0) drawFree(ctx, t, B);
  if (t > q.r41 - 0.1) { const p = letterAt(t); L.jobLetter(ctx, p[0], p[1], p[2], p[3], { city: E.sio(seg(t, q.city - 0.35, q.up + 0.12)), fold: 0, bars: [B.X(180), B.Y(250)] }); }
  foot(ctx, 0.42);
}
const letterAt = (t) => { const q = Q40(), u = seg(t, q.r41 - 0.05, q.job + 0.02), e = 1 - (1 - u) ** 2.6, n = E.sio(seg(t, q.city - 0.2, q.r42)); return [lerp(1330, 1236, e) + 7 * sway(t, 4, 0.5) - 26 * n, lerp(1500, 512, e) + 6 * sway(t, 7, 0.6), lerp(0.98, 1.04, n), lerp(0.2, 0.035, e) + 0.008 * sway(t, 3, 0.5) - 0.02 * n]; };
shot({ id: '3.40', rows: ['3.40', '3.41'], pre: -0.26, draw: dinnerAndMorning, get out() { return creaseToLine; } });

// =====================================================================================================================
// 3.42  One line on your page, and it is the horizon: on it stands most of your life, and you walk along it
// =====================================================================================================================
const HOR = 640; // the line on the screen
const pageCam42 = (t) => { const q = Q40(); return cam(along(t, [958, 813.5, 3.16], [[q.r42 - 0.3, q.pageE - q.r42 + 0.5, [940, 819, 2.78], E.sio]])); };
/** Above the line a sky, below it land in shade. open 0 … 1: the sun comes up behind the line, H = height of the line, [sx, r] = the sun */
function lineWorld(ctx, t, H, sx, r, open, rise) {
  const m = (a, b) => mixc(a, b, open); ctx.fillStyle = grad(ctx, 0, H - 700, 0, H, m('#7168ba', '#41348a'), [0.34, m('#a585bf', '#8a5aa2')], [0.66, m('#e3a7a4', '#e88674')], [0.88, m('#f8c79c', '#ffb877')], [1, m('#ffdca4', '#ffdc92')]); ctx.fillRect(-80, -80, 2080, H + 80);
  ctx.save(); ctx.beginPath(); ctx.rect(-80, -80, 2080, H + 80); ctx.clip(); speck(ctx, 960, -60, 960, 330, '#3a2f80', 0.55); grainLight(ctx, sx, H - 20, lerp(760, 1080, open), '#ffbe70', lerp(0.4, 0.62, open), { sy: 0.62 });
  if (rise > 0) { // rays, then the disc itself
    ctx.save(); ctx.globalAlpha *= 0.5 * rise; for (let i = 0; i < 13; i++) { const a = -Math.PI + 0.16 + i * 0.238 + 0.03 * Math.sin(t * 0.6 + i * 1.9), w = 0.03 + 0.035 * rn(i + 5), R = 1300; fill(ctx, poly([[sx, H - 20], [sx + Math.cos(a - w) * R, H - 20 + Math.sin(a - w) * R], [sx + Math.cos(a + w) * R, H - 20 + Math.sin(a + w) * R]]), gradR(ctx, sx, H - 20, R, [0, 'rgba(255,214,140,.5)'], [0.35, 'rgba(255,190,120,.26)'], [0.8, 'rgba(255,180,130,0)'])); } ctx.restore();
    const y = H - 0.16 * r + 1.25 * r * (1 - E.outC(rise)); fill(ctx, circ(sx, y, r * 1.2), 'rgba(255,226,150,.34)'); fill(ctx, circ(sx, y, r), '#fff3cd'); clipTo(ctx, circ(sx, y, r), () => speck(ctx, sx, y + r, sx, y - r * 0.2, '#ffcf7c', 0.7));
  }
  ctx.restore();
  // the paper in front of the line: violet, and the light runs over it towards us
  ctx.fillStyle = grad(ctx, 0, H, 0, 1080, m('#a98bbd', '#a9709c'), [0.35, m('#8a74b4', '#6f4f98')], [1, m('#43377e', '#2c2268')]); ctx.fillRect(-80, H, 2080, 1160 - H);
  ctx.save(); ctx.beginPath(); ctx.rect(-80, H, 2080, 1160 - H); ctx.clip(); ctx.save(); ctx.globalAlpha *= 0.95 * open; fill(ctx, poly([[sx - r * 0.86, H], [sx + r * 0.86, H], [sx + r * 2.5, 1180], [sx - r * 2.5, 1180]]), grad(ctx, 0, H, 0, 1120, 'rgba(255,196,128,.80)', [0.5, 'rgba(255,166,120,.30)'], [1, 'rgba(255,150,120,0)'])); ctx.restore(); speck(ctx, sx, H - 30, sx, H + 300, '#ffcf96', lerp(0.4, 0.85, open)); ctx.restore();
}
const TREE = 1634, BOAT = 2410, ONLIFE = [['house', 292, 640, 0], ['table', 752, 470, 0.14], ['tree', TREE, 980, 0.3], ['bicycle', 1822, 280, 0.42], ['cradle', 2034, 260, 0.52], ['suitcase', 2202, 200, 0.62], ['boat', BOAT, 500, 0.7]], SUNAT = 1296, SWING = [TREE + L.SWINGAT[0] * 1.06, L.SWINGAT[1] * 1.06];
const lifeCam = (t) => { const q = Q40(); return along(t, [960, 1], [[q.and - 0.1, q.life - q.and + 0.3, [1318, 0.772], E.sio], [q.life + 0.2, 1.4, [1310, 0.786], E.sio]]); };
function lifeLine(ctx, t) {
  const q = Q40(), [cx, z] = lifeCam(t), X = (x) => (x - cx) * z + 960, C9 = pageCam42(t), set = E.sio(seg(t, q.r43 - 0.36, q.r43 + 0.02)), open = E.sio(seg(t, q.pageE + 0.02, q.most + 0.1)) * (1 - set), H = HOR + 122 * open, rise = seg(t, q.and - 0.12, q.most + 0.28) * (1 - set), sx = X(SUNAT), r = 296 * z;
  lineWorld(ctx, t, H, sx, r, open, rise);
  // long clouds, lit from below
  for (const [x, y, w, p] of [[330, 150, 620, 0.2], [760, 268, 380, 0.3], [1660, 118, 560, 0.16], [1840, 300, 420, 0.3]]) { const bx = x - (cx - 1290) * p + (t - q.life) * 5, by = y + (H - HOR - 122) * 0.4, s = blob([[bx - w / 2, by, 1], [bx - w * 0.2, by - 20], [bx + w * 0.2, by - 14], [bx + w / 2, by, 1], [bx, by + 9]], 0.9); ctx.save(); ctx.globalAlpha *= open; fill(ctx, s, '#6d4b94'); line(ctx, curveOpen([[bx - w * 0.46, by + 1], [bx, by + 8], [bx + w * 0.46, by + 1]], 6), '#ffb287', 4, { a: 0.9 }); ctx.restore(); }
  // the page above the line: its rows go before anything rises
  const pa = 1 - E.sio(seg(t, q.pageE - 0.06, q.and + 0.1)), down = E.in(seg(t, q.and - 0.12, q.and + 0.24));
  if (pa > 0) over(ctx, pa, (g) => clipTo(g, rrect(-80, -80, 2080, H + 80, 0), () => { L.ROWS.forEach((s, i) => { const y = C9.Y(L.RY(i)) + H - HOR; if (y < -120) return; tickbox(g, C9.X(BX), y, BS * C9.z, 1, { seed: i + 3, w: BS * C9.z * 0.088, col: '#4a3f86' }); hw(g, s, C9.X(TX), y + CAP * C9.z * 0.5, CAP * C9.z, 1, { col: '#4a3f86' }); if (L.HAD.includes(i)) check(g, C9.X(BX), y, BS * C9.z, 1, { col: '#4a3f86' }); }); }));
  // most of your life: everything stands against the sun and throws its shadow towards us, away from it
  const up = ONLIFE.map(([, , , d]) => E.back(seg(t, q.and - 0.02 + d * 0.62, q.and + 0.5 + d * 0.62), 1.1) * (1 - E.in(set))), T3 = up[2], wx = along(t, 975, [[q.and + 0.2, q.r43 - q.and + 0.5, 1168, (v) => v]]), me = E.back(seg(t, q.and + 0.2, q.and + 0.62), 1.1) * (1 - E.in(set));
  const at = (c, x, u, h, draw) => L.fromLine(c, x, u, h, draw), world = (c, fn) => { c.save(); c.translate(960, H); c.scale(z, z); c.translate(-cx, 0); fn(c); c.restore(); };
  const you = (c) => K.du(c, 0, 0, 424, t * 1.04, { pose: L.walkSoft, dir: 1, light: [0.75, -0.7], look: 0.05, rimA: 0 }), kid = (c) => { c.save(); c.translate(SWING[0] - TREE, SWING[1]); L.swing(c, t); c.restore(); };
  const tall = (x, u, c, fn) => { if (u <= 0) return; const s = (x - SUNAT) / 470, st = 0.8 * Math.min(1, u); c.save(); c.translate(x, 0); c.transform(1, 0, -s * st, -st, 0, 0); fn(c); c.restore(); };
  if (t > q.and - 0.05 && open > 0) {
    ctx.save(); ctx.beginPath(); ctx.rect(-80, H, 2080, 500); ctx.clip(); L.silhouette(ctx, '#241658', (g) => world(g, (c) => { ONLIFE.forEach(([k, x], i) => tall(x, up[i], c, (e) => L.onLife(e, k, true))); tall(TREE, T3, c, kid); tall(wx, me, c, you); }), 0.6); ctx.restore();
    world(ctx, (c) => { ONLIFE.forEach(([k, x, h], i) => { if (up[i] <= 0) return; at(c, x, up[i], h, (g) => { if (k === 'boat') { g.translate(0, 4 * Math.sin(t * 1.5)); g.rotate(0.025 * Math.sin(t * 1.1)); } if (k === 'cradle') g.rotate(0.045 * Math.sin(t * 2.2)); if (k !== 'tree') L.onLife(g, k); }); }); });
    // the two who move, each with the light behind; then the crown over the ropes
    if (T3 > 0) L.figuresAgainst(ctx, X(SWING[0]) - 410 * z, H - 650 * z, 820 * z, [-0.1, 0.99], (g) => world(g, (c) => at(c, TREE, T3, 980, kid)), { edge: 3 });
    world(ctx, (c) => at(c, TREE, T3, 980, (g) => L.onLife(g, 'tree')));
    if (me > 0) L.figuresAgainst(ctx, X(wx) - 320 * z, H - 480 * z, 640 * z, [0.93, -0.36], (g) => world(g, (c) => at(c, wx, me, 450, you)), { edge: 5, tint: 'rgba(72,26,84,.30)' });
  }
  // the ninth line itself: its box, which is a window later, its three words, and the ink that is the horizon
  const home = E.sio(seg(t, q.and - 0.16, q.and + 0.3)), bs = lerp(BS * C9.z, 126 * z, home), y9 = H - 10 * z - bs / 2, bx = lerp(C9.X(BX), X(280), home), wa = 1 - E.in(set); // in its column as long as the words stand, then it goes to its place in the house
  ctx.save(); ctx.globalAlpha *= 1 - set * 0.999; wash(ctx, bx, y9, 400 * z, '#ff9e52', 0.42, { op: 'source-over' }); fill(ctx, rrect(bx - bs / 2, y9 - bs / 2, bs, bs, 2), grad(ctx, bx - bs / 2, y9 - bs / 2, bx + bs / 2, y9 + bs / 2, '#ffe39c', [1, '#ffb04a'])); ctx.restore();
  if (wa > 0.02) { ctx.save(); ctx.globalAlpha *= wa; tickbox(ctx, bx, y9, bs, 1, { seed: 23, w: bs * 0.088, lean: 0.035 }); ctx.restore(); }
  if (down < 1) { ctx.save(); ctx.beginPath(); ctx.rect(-80, -80, 2080, H + 80); ctx.clip(); WORDS9.forEach((w, i) => hw(ctx, w, C9.X(AT9[i][0]), H - 28 + 175 * down, CAP * C9.z, 1, { w: 0.128 })); ctx.restore(); }
  const run = seg(t, q.r42 - 0.06, q.line + 0.15), a0 = X(BOAT) - 240 * z, sea = (x) => { const d = clamp((x - a0) / (90 * z)) * clamp(up[6]); return d > 0 ? d * 6 * Math.sin((x - t * 80) * 0.03) : 0; }, end = lerp(-60, 2000, E.sio(run));
  if (up[6] > 0.01) { fill(ctx, poly([...Array.from({ length: 40 }, (_, i) => { const x = lerp(a0, 2000, i / 39); return [x, H + sea(x)]; }), [2000, H + 86 * up[6]], [a0 + 70, H + 86 * up[6]]]), '#5a4a9c'); for (let i = 0; i < 6; i++) { const x = a0 + 80 + i * 78 + 10 * Math.sin(t * 2 + i); line(ctx, [[x, H + 24 + 11 * (i % 3)], [x + 44, H + 24 + 11 * (i % 3)]], '#ffc694', 4, { a: 0.85 * clamp(up[6]) }); } }
  if (end > -40) line(ctx, Array.from({ length: 90 }, (_, i) => { const x = lerp(-60, end, i / 89); return [x, H + sea(x) + 1.6 * Math.sin(x * 0.011) + 0.9 * Math.sin(x * 0.043)]; }), '#241d5c', 10.5 * lerp(1, 0.86, open), { cap: 'round' });
  if (open > 0) { ctx.save(); ctx.globalAlpha *= open; L.grassFront(ctx, t, 1096 + 60 * (1 - open), 38, { high: 120, col: '#1a1149', seed: 9, x0: -160 - (cx - 960) * 1.3, x1: 2900 - (cx - 960) * 1.3 }); ctx.restore(); dust(ctx, t, [420, 240, 1560, 780], 26, '#fff0c4', 0.55 * open, 31); }
  foot(ctx, 0.45);
}
/** 3.41 → 3.42  The letter is folded, and we fly to its crease: above it lies light, below it shade, it is the line on your page */
const creaseToLine = { k: 'fn', lead: 0.5, dur: 1.0, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const q = Q40(), p = letterAt(t), e = E.io(u), Z = lerp(1, 3.6, e), cx = lerp(p[0], 960, e), cy = lerp(p[1], HOR, e), r = p[3] * (1 - e), B = cam(cam40(t)), fold = E.sio(seg(u, 0.02, 0.55)), a = E.sio(seg(u, 0.5, 0.9));
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(r - p[3]); ctx.scale(Z, Z); ctx.translate(-p[0], -p[1]); L.eveningWall(ctx, B, t, { dawn: 1, between: (c) => drawFree(c, t, B, 1) }); ctx.restore();
  L.jobLetter(ctx, cx, cy, p[2] * Z, r, { city: E.sio(seg(t, q.city - 0.35, q.up + 0.12)) * (1 - E.in(seg(u, 0.04, 0.6))), fold, text: 1 - E.sio(seg(u, 0.25, 0.6)), bars: [cx + (B.X(180) - p[0]) * Z, cy + (B.Y(250) - p[1]) * Z], barsA: 1 - E.sio(seg(u, 0, 0.34)) });
  if (a > 0) over(ctx, a, after); if (a < 1) foot(ctx, 0.42 * (1 - a));
} };
shot({ id: '3.42', draw: lifeLine, get out() { return lineToCounter; } });

// =====================================================================================================================
// 3.43  You ask a machine about your morning. Its answer stands on the kitchen wall: five tidy lines of light
// =====================================================================================================================
const Q43 = times('3.43', (S) => ({ r: S.r('3.43'), ask: S.w('Ask'), machine: S.w('machine'), about: S.w('about'), morning: S.w('morning'), and: S.w('and'), get: S.w('get'), kind: S.w('thoughtful'), answer: S.w('answer'), answerE: S.we('answer'), r44: S.r('3.44') }));
const kitchen = () => plate('3.43 kitchen', 2320, 1240, (x) => {
  x.translate(200, 80); fill(x, rrect(-200, -80, 2320, HOR + 80, 0), grad(x, 0, 0, 1900, 0, '#4a4190', [0.5, '#3f3784'], [1, '#4d4390'])); speck(x, 0, -80, 0, 330, '#1b1650', 0.85); speck(x, -200, 0, 240, 0, '#1b1650', 0.7);
  // tiles, only their joints
  for (let i = 0; i < 24; i++) line(x, [[-200 + i * 104, 372], [-200 + i * 104, HOR]], '#3a327c', 2.6, { a: 0.55 }); for (let j = 0; j < 3; j++) line(x, [[-200, 372 + j * 92], [2120, 372 + j * 92]], j ? '#3a327c' : '#a08fc8', j ? 2.6 : 4, { a: 0.55 });
  // the counter
  fill(x, rrect(-200, HOR, 2320, 540, 0), grad(x, 0, HOR, 0, 1080, '#7a5a86', [0.25, '#513a72'], [1, '#1d1548'])); clipTo(x, rrect(-200, HOR, 2320, 540, 0), () => speck(x, -200, 760, 900, 800, '#f0b48a', 0.85)); line(x, [[-200, HOR], [2120, HOR]], '#ffd9a8', 5, { a: 0.8 });
  // bread on a board, a jam jar, a cup, the bunch of keys: long shadows to the right
  const sh = (p) => fill(x, poly(p), 'rgba(28,16,66,.55)'); sh([[60, 760], [330, 746], [760, 800], [470, 836]]); sh([[560, 744], [620, 742], [900, 778], [840, 792]]);
  solid(x, blob([[26, 752, 1], [330, 744, 1], [352, 776, 1], [10, 786, 1]], 0.2), { fill: '#a5685f', light: [-1, -0.6], lit: '#ffd9a0', litW: 14, shade: '#5a3763', shadeW: 30 }); solid(x, blob([[54, 756, 1], [48, 690], [92, 652], [210, 646], [262, 676], [266, 756, 1]], 0.85), { fill: '#d9935c', light: [-1, -0.5], lit: '#ffe3a8', litW: 40, shade: '#7a4460', shadeW: 60 }); fill(x, blob([[262, 756, 1], [258, 690], [284, 664], [318, 678], [322, 756, 1]], 0.8), '#ffe0b0'); for (const a of [110, 156, 204]) line(x, curveOpen([[a - 12, 660], [a + 6, 690], [a - 2, 722]], 5), '#a5604c', 5, { a: 0.6 });
  solid(x, rrect(520, 628, 98, 118, 12), { fill: '#7a4a78', light: [-1, -0.2], lit: '#ffc9a0', litW: 18, shade: '#33205a', shadeW: 34 }); fill(x, rrect(514, 606, 110, 28, 5), '#d9c6df'); fill(x, rrect(540, 668, 58, 44, 2), '#f3dcc8');
});
const wallCam43 = (t) => { const q = Q43(); return along(t, [930, 520, 1.0], [[q.r - 0.3, q.r44 - q.r, [900, 500, 1.07], E.sio], [q.r44 - 0.4, 1.0, [820, 520, 1.12], E.sio]]); };
const ANSWER = [['clock', 690, 450], ['key', 600, 500], ['girl', 740, 350], ['door', 560, 440], ['scales', 620, 310]];
/** While you ask, your morning stands on the wall in four small pictures: the clock, the key, her, the door */
const MORNING = [[322, 214], [532, 420], [742, 206], [946, 408]];
const youAt43 = () => plate('3.43 you', 1500, 1500, (x) => { x.translate(640, 330); x.scale(1.62, 1.62); L.youBehind(x); });
const hand43 = () => plate('3.43 hand', 1100, 1300, (x) => { x.translate(300, 400); K.hand(x, 'hold', 0, 0, 1.24, 0, { m: K.SKIN.you, sl: K.SLEEVE.coat, light: [-1, -0.4], rim: '#ffe6b0', rimA: 1, sleeveLen: 900, layer: 0, r: 0.1, item: (c, k) => K.phone(c, k.x, k.y, 1.24, { r: 0.1, light: [-1, -0.4], rim: '#8fdcf6', screen: '#0c1c4c' }) }); });
const LINES43 = [640, 350];
function kitchenAnswer(ctx, t, { front = true, gather = 0, edge = true } = {}) {
  const q = Q43(), [cx, cy, z] = wallCam43(t), C = cam([cx, cy, z]), { X, Y } = C;
  // the line keeps its height while the camera moves
  ctx.save(); ctx.translate(960 - cx * z, HOR - HOR * z); ctx.scale(z, z); ctx.drawImage(kitchen(), -200, -80);
  // the window's light on the wall, leaves move in it
  const P4 = [[1130, -40], [1560, -70], [1660, 340], [1230, 372]], M = (u, v) => [lerp(lerp(P4[0][0], P4[1][0], u), lerp(P4[3][0], P4[2][0], u), v), lerp(lerp(P4[0][1], P4[1][1], u), lerp(P4[3][1], P4[2][1], u), v)];
  wash(ctx, 1400, 160, 620, '#ffb070', 0.3); for (const [u0, v0, u1, v1] of [[0, 0, 0.48, 0.46], [0.52, 0, 1, 0.46], [0, 0.52, 0.48, 1], [0.52, 0.52, 1, 1]]) { const s = poly([M(u0, v0), M(u1, v0), M(u1, v1), M(u0, v1)]); fill(ctx, s, '#f3b78e'); clipTo(ctx, s, () => { speck(ctx, 1200, 0, 1600, 300, '#ffe0a8', 0.8); for (let i = 0; i < 9; i++) { const a = 1190 + i * 58 + 14 * Math.sin(t * 1.2 + i), b = 20 + 280 * rn(i * 3) + 9 * Math.sin(t * 1.5 + i * 2); fill(ctx, xf2leaf(a, b, 30 + 16 * rn(i), 0.7 + 0.3 * Math.sin(t * 1.1 + i)), 'rgba(110,72,130,.5)'); } }); }
  // the answer: five tidy lines
  const at = [q.kind - 0.28, q.kind - 0.02, q.kind + 0.24, q.answer - 0.16, q.answer + 0.1], all = E.sio(seg(t, q.about - 0.2, q.about + 0.3)), fade = 1 - seg(gather, 0.75, 1);
  if (all > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= 0.5 * all; fill(ctx, poly([[1190, 640], [300, 80], [300, 590]]), grad(ctx, 1190, 640, 330, 340, 'rgba(80,200,240,.42)', [1, 'rgba(60,160,220,0)'])); ctx.restore(); }
  ANSWER.forEach(([k, w1, w2], i) => {
    const g = E.in(gather), x = lerp(290, LINES43[0], g), y = lerp(172 + i * 92, LINES43[1], g);
    L.lightLine2(ctx, x, y, w1 * (1 - g) + 30, w2 * (1 - g), seg(t, at[i], at[i] + 0.42), i < 4 ? null : k, fade);
    if (i > 3) return; const home = E.io(seg(t, q.and + i * 0.07, q.get + 0.06 + i * 0.07)), [bx, by] = MORNING[i];
    L.lightSign(ctx, k, lerp(bx, x, home), lerp(by + 5 * Math.sin(t * 1.7 + i), y + 8, home) - 60 * Math.sin(Math.PI * home), E.back(seg(t, q.about - 0.06 + i * 0.22, q.about + 0.26 + i * 0.22)) * lerp(2.5, 1.2, home), fade);
  });
  // steam from the cup
  solid(ctx, blob([[760, 672, 1], [866, 672, 1], [852, 752, 0.6], [774, 752, 0.6]], 0.4), { fill: '#7f78c4', light: [-1, -0.2], lit: '#ffe6c0', litW: 22, shade: '#2e2864', shadeW: 40 }); wire(ctx, ell(872, 708, 18, 22), '#5f58a8', 9); fill(ctx, ell(813, 673, 52, 9), '#4a2f5c'); fill(ctx, poly([[770, 752], [862, 752], [1120, 788], [1010, 800]]), 'rgba(28,16,66,.5)');
  for (const k of [-14, 12]) line(ctx, Array.from({ length: 12 }, (_, j) => [813 + k + 11 * Math.sin(j * 0.6 + t * 1.6 + k), 656 - j * 10]), '#fff0dc', 8, { a: 0.26 });
  ctx.restore();
  if (front) youAsk(ctx, t);
  if (edge) foot(ctx, 0.42);
}
const xf2leaf = (x, y, r, a) => blob(xf([[-1, 0, 1], [-0.2, -0.45], [1, 0, 1], [-0.2, 0.45]], { x, y, s: r, r: a }), 0.8);
/** You from behind, huge at the right edge, the phone in your hand */
function youAsk(ctx, t, off = 0) {
  const q = Q43(), come = E.outC(seg(t, q.r - 0.16, q.r + 0.62)), up = E.back(seg(t, q.r + 0.02, q.machine + 0.24), 0.9), talk = seg(t, q.r + 0.1, q.machine) * (1 - seg(t, q.and - 0.1, q.and + 0.1)), think = E.sio(seg(t, q.morning + 0.1, q.get)), z = 1 + 0.03 * E.sio(seg(t, q.r, q.r44));
  const px = 1196 + 260 * (1 - up) + 4 * sway(t, 3) + 1100 * off, py = 700 + 560 * (1 - up) + 5 * sway(t, 5) + 240 * off;
  if (up > 0) {
    wash(ctx, px, py - 40, 420, '#3bb8e6', 0.3 * up); ctx.drawImage(hand43(), px - 300, py - 400);
    ctx.save(); ctx.translate(px, py); ctx.rotate(0.1); clipTo(ctx, rrect(-85, -182, 170, 364, 22), () => { fill(ctx, rrect(-90, -190, 180, 380, 0), grad(ctx, 0, -190, 0, 190, '#123a72', [1, '#0a1640'])); K.machine(ctx, 0, -52, 43 + 3 * talk * Math.abs(Math.sin(t * 13)), t, { think, on: 1, glowA: 0.7 }); for (let i = 0; i < 9; i++) { const h = 7 + 34 * talk * Math.abs(Math.sin(t * 9.5 + i * 1.9)) * (1 - Math.abs(i - 4) / 6); fill(ctx, rrect(-60 + i * 14, 88 - h / 2, 7, h, 3.5), '#8fe3fa'); } }); ctx.restore();
  }
  const hx = 1650 + 900 * (1 - come) + 1250 * off, hy = 470 + 4 * Math.sin(t * 1.3); ctx.save(); ctx.translate(hx, hy); ctx.scale(z, z); ctx.rotate(-0.035 + 0.02 * Math.sin(t * 0.9) - 0.03 * E.sio(seg(t, q.kind, q.answer))); ctx.drawImage(youAt43(), -640, -330); ctx.restore();
}
/** 3.42 → 3.43  Everything sinks back behind the line; the line is the edge of the kitchen counter */
const lineToCounter = { k: 'fn', lead: 0.3, dur: 0.9, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const a = E.sio(seg(u, 0.15, 0.75)); if (a < 1) before(ctx); over(ctx, a, (c) => kitchenAnswer(c, t, { front: false, edge: false })); youAsk(ctx, t); foot(ctx, 0.42 * a);
} };
/** 3.43 → 3.44  The disc leaves the phone, its five lines run together to one spot of light, and that spot feels its way through the empty hallway */
const linesToSearch = { k: 'fn', lead: 0.5, dur: 1.05, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const off = E.in(seg(u, 0.02, 0.62)), mix = E.sio(seg(u, 0.3, 0.72)), S = seek44(t), e = E.io(seg(u, 0.12, 1)), P0 = [1196, 640], bend = (a, b, k, v) => lerp(a[k], b[k], v);
  kitchenAnswer(ctx, t, { front: false, gather: seg(u, 0, 0.42), edge: false }); over(ctx, mix, (c) => hallLater(c, t, { seek: false, edge: false })); youAsk(ctx, t, off);
  const from = [bend(P0, S.from, 0, e), bend(P0, S.from, 1, e) - 60 * Math.sin(Math.PI * e)], pt = [bend(LINES43, S.pt, 0, e), bend(LINES43, S.pt, 1, e)], a = E.sio(seg(u, 0.16, 0.4));
  ctx.save(); ctx.globalAlpha *= a; L.feelLight(ctx, from, pt, lerp(150, S.R, e), { a: lerp(1, lerp(0.46, 1, S.onFloor), e), sy: lerp(1, S.sy, e), cone: lerp(1, 1.7, e) }); K.machine(ctx, from[0], from[1], lerp(43, S.r, e), t, { think: 1, on: 1 }); ctx.restore(); foot(ctx, 0.42);
} };
shot({ id: '3.43', draw: kitchenAnswer, get out() { return linesToSearch; } });

// =====================================================================================================================
// 3.46  A wall of the hallway without end: one patch of window light beside the other, every one a morning, under each an empty grade
// =====================================================================================================================
const Q46 = times('3.46', (S) => ({ r: S.r('3.46'), never: S.w('never'), once: S.w('once'), graded: S.w('graded'), every: S.w('every'), day: S.w('day'), dayE: S.we('day'), r47: S.r('3.47'), why: S.w('why', 0, '3.47'), it: S.w('it', 0, '3.47'), itE: S.we('it', 0, '3.47'), end: S.T.MR(3) }));
// what the two do, morning after morning. (0, 0) = middle of the patch on the floor line, k = one metre, w = how much the small gestures move
const PAIRS = [
  (c, k, t, w) => { K.du(c, -0.36 * k, 0, 1.72 * k, t, { pose: 'stand', dir: 1, look: -0.35 }); L.kid3(c, 0.36 * k, 0, 1.2 * k, t, { dir: -1, look: 0.8, hand: [18 + 6 * w * Math.sin(t * 5), -62 - 10 * w * Math.sin(t * 5)] }); }, // she tells, you listen
  (c, k, t) => { K.du(c, -0.42 * k, 0, 1.72 * k, t, { pose: 'crouch', dir: 1, hand: [27, -45], handF: [28, -42] }); L.kid3(c, 0.3 * k, 0, 1.16 * k, t, { dir: -1, look: 0.1 }); }, // you do up her jacket
  (c, k, t, w) => { K.du(c, 0.5 * k, 0, 1.72 * k, t, { pose: 'walk', dir: 1, phase: 0.18 + 0.04 * w * Math.sin(t) }); L.kid3(c, -0.4 * k, 0, 1.2 * k, t, { dir: 1, hand: [22, -86 - 7 * w * Math.sin(t * 9)], look: 0.4 }); }, // you go, she waves
  (c, k, t, w) => { const s = 0.02 * w * k * Math.sin(t * 2.2); K.du(c, -0.24 * k + s, 0, 1.72 * k, t, { pose: 'stand', dir: 1, look: -0.5, hand: [19, -56], handF: [18, -50] }); L.kid3(c, 0.06 * k + s, 0, 1.18 * k, t, { dir: -1, look: 0.2, hand: [15, -74], handF: [16, -70], pack: false }); }, // an embrace
  (c, k, t) => { K.du(c, -0.3 * k, 0, 1.72 * k, t, { pose: 'walk', dir: 1, phase: 0.1, hand: [12, -44] }); L.kid3(c, 0.34 * k, 0, 1.2 * k, t, { pose: 'walk', phase: 0.35, dir: 1, hand: [-14, -58] }); }, // hand in hand
  (c, k, t) => { K.du(c, 0.42 * k, 0, 1.72 * k, t, { pose: 'stand', dir: 1, look: 0.4, hand: [16, -80] }); L.kid3(c, -0.3 * k, 0, 1.2 * k, t, { dir: -1, look: -0.3 }); }, // back to back, you on the phone
  (c, k, t, w) => { K.du(c, -0.42 * k, 0, 1.72 * k, t, { pose: 'crouch', dir: 1, look: 0.3 }); L.kid3(c, 0.34 * k, -0.05 * w * k * Math.abs(Math.sin(t * 6)), 1.2 * k, t, { dir: -1, look: 0.6, hand: [24, -88 + 6 * w * Math.sin(t * 6)], handF: [22, -84] }); }, // she jumps for joy
];
const ORDER46 = [4, 0, 1, 2, 3, 6, 5, 4, 1, 0, 3, 2, 6, 4, 5, 0], WARM46 = ['#ffe2a0', '#ffd08c', '#ffc191', '#ffe9b8', '#f9b98c', '#ffd9a0', '#ffcf9c'];
const PITCH = 2.86, LAST46 = 20, LOW46 = 1.02, MAN = 1.48, FAR46 = (LAST46 + 0.6) * PITCH; // metres from patch to patch, lower edge of the light, your height as a shadow, where the end wall stands
const wall46 = (x, y) => [x, y, 0];
const pairPlate = (n) => plate(`3.46 pair ${n}`, 540, 540, (x) => { x.translate(270, 536); PAIRS[n](x, 300 * 0.86, 0.4, 0); });
const EYE46 = { y: 1.62, side: -1.9, yaw: Math.PI / 2 };
const near46 = (t) => { const q = Q46(); return E.sio(seg(t, q.day - 0.42, q.r47 - 0.13)); };
const RIDE46 = 9.6, turn46 = (t) => { const q = Q46(); return E.sio(seg(t, q.once + 0.24, q.every + 0.1)); };
/** The day goes by: from the front to the back the patches lose their light, only the last one keeps it. i = number of the patch */
const faded = (t, i) => { const t0 = Q46().day - 0.3; if (t <= t0 - 0.1) return 0; const a = t0 + 0.014 * (i - wallCam(t0).x / PITCH); return E.sio(seg(t, a, a + 0.36)); };
const wallCam = (t) => {
  const q = Q46(), turn = turn46(t), near = near46(t), D1 = FAR46 - RIDE46;
  const x = along(t, 0.1, [[q.r - 0.5, 1.3, 0.9, E.sio], [q.once - 0.2, q.graded - q.once + 1.3, 3.5, E.sio], [q.graded + 0.1, q.r47 - q.graded, RIDE46, E.sio]]);
  const wide = lerp(1500, 960, turn), F = wide * (((700 / 1.5) * D1) / 960) ** near;
  return view({ x, y: lerp(1.58, EYE46.y, turn) + 0.22 * near, z: lerp(-4.6, EYE46.side, turn), yaw: EYE46.yaw * turn, F, cx: 960 + 330 * turn * (1 - near), cy: lerp(540, 470, near), near: 0.3 });
};
const quad46 = (i) => { const x = i * PITCH; return i === 0 ? [[x - 0.36, LOW46 + 1.56], [x + 0.46, LOW46 + 1.6], [x + 0.55, LOW46], [x - 0.27, LOW46]] : [[x - 0.79, LOW46 + 1.6], [x + 0.49, LOW46 + 1.72], [x + 0.79, LOW46 + 0.1], [x - 0.49, LOW46]]; };
/** The patch at the end of the wall: upright like a window, and she stands in it alone */
const END46 = (V) => { const at = (z, y) => V.p(FAR46, y, EYE46.side - z), a = at(-0.62, EYE46.y + 0.97), b = at(0.62, EYE46.y - 0.53); return [a[0], a[1], b[0] - a[0], b[1] - a[1]]; };
const herAlone = (c, x, y, h, t, o = {}) => L.daughter(c, x, y, h, t, { sheet: null, look: 0.55, ...o });
function endWindow(ctx, V, t) {
  const [x, y, w, h] = END46(V); if (w < 3) return;
  wash(ctx, x + w / 2, y + h / 2, 1.25 * h, '#ffc26a', 0.5); fill(ctx, rrect(x, y, w, h, 0), h > 160 ? grad(ctx, 0, y, 0, y + h, '#ffe9b0', [1, '#ffc67c']) : '#ffdb98');
  if (h > 24) clipTo(ctx, rrect(x, y, w, h, 0), () => L.silhouette(ctx, '#5d3a63', (c) => herAlone(c, x + w * 0.52, y + h * 1.04, h * 0.88, Math.min(t, Q46().itE + 0.1)), 0.94));
}
function endlessWall(ctx, t) {
  const q = Q46(), V = wallCam(t), eye = V.x, turned = V.yaw > 0.2, w46 = turn46(t), alive = 1 - seg(V.yaw, 0.02, 0.19), b = FAR46;
  // the wall begins just before the eye: farther back its corner would run off to infinity while we turn, and the whole face be lost
  const a = eye - (V.yaw > 0.02 ? Math.min(8, (-V.z * Math.cos(V.yaw) - 0.4) / Math.sin(V.yaw)) : 8);
  const seen = []; for (let i = Math.min(LAST46, Math.ceil((eye + 60) / PITCH)); i >= Math.max(-2, Math.floor((eye - 5) / PITCH)); i--) { const c = V.p(i * PITCH + 0.8, 1.8, 0), d = V.p(i * PITCH - 0.8, 1.8, 0); if (c[3] > 0.5 && c[0] > -500 && Math.min(c[0], d[0]) < 2300) seen.push(i); }
  const dim = (i) => faded(t, i), Z4 = Math.min(-4, V.z - 1.2); // the wall behind us: we must never stand in it
  ground(ctx, '#171242');
  // wall, ceiling, floor, and the dark wall on the other side
  L.face(ctx, V, [[a, 3.1, 0], [b, 3.1, 0], [b, 0, 0], [a, 0, 0]], [[eye + lerp(-2, 3, w46), 1.6, 0], [eye + lerp(5, 46, w46), 1.6, 0], '#4a4e96', '#6a64ae', '#a98cba'], [[[eye + 3, 3.1, 0], [eye + 3, 1.7, 0], '#241f5c', 0.7 * seg(t, q.r + 0.1, q.r + 0.6)]]);
  const boards = 0.28 * (1 - E.sio(seg(t, q.day - 0.32, q.day + 0.12))); // the joints of the panelling; with the light they go too
  if (boards > 0.004) for (let x = Math.ceil(a / 0.43) * 0.43; x < Math.min(b, eye + 34); x += 0.43) { const p0 = V.p(x, 2.95, 0), p1 = V.p(x, 0.14, 0); if (p0[3] < 0.3 || p0[2] < 60 || p0[0] < -20 || p0[0] > 1940) continue; line(ctx, [p0, p1], '#2f3078', Math.max(1, p0[2] * 0.012), { a: boards }); }
  L.face(ctx, V, [[a, 0, 0], [b, 0, 0], [b, 0, Z4], [a, 0, Z4]], [[eye + 3, 0, 0], [eye + 3, 0, -3], '#6a4f6c', '#211848']);
  {
    for (const i of seen) { const x = i * PITCH, on = 1 - dim(i); if (on > 0) L.face(ctx, V, [[x - 0.7, 0, -0.1], [x + 0.7, 0, -0.1], [x + 1.3, 0, -1.7], [x + 0.1, 0, -1.7]], [[x, 0, 0], [x + 0.6, 0, -1.7], rgba('#ffc98e', 0.62 * on), rgba('#ffb27c', 0)]); }
    L.face(ctx, V, [[a, 3.1, 0], [b, 3.1, 0], [b, 3.1, Z4], [a, 3.1, Z4]], [[eye + 3, 3.1, 0], [b, 3.1, 0], '#2a2566', '#7a68a2']);
    L.face(ctx, V, [[a, 3.1, Z4], [b, 3.1, Z4], [b, 0, Z4], [a, 0, Z4]], [[eye + 3, 1.6, Z4], [b, 1.6, Z4], '#130f3a', '#4c3f7e']);
    L.face(ctx, V, [[b, 3.1, 0], [b, 3.1, Z4], [b, 0, Z4], [b, 0, 0]], '#7b6db0');
  }
  L.face(ctx, V, [[a, 0.14, 0], [b, 0.14, 0], [b, 0, 0], [a, 0, 0]], '#a898bd');
  if (V.yaw > 0.1) endWindow(ctx, V, t);
  // the light, pane by pane
  for (const i of seen) {
    const Q = quad46(i), col = i === 0 ? '#f0a867' : WARM46[((i % 7) + 7) % 7], M = (u, v) => wall46(lerp(lerp(Q[0][0], Q[1][0], u), lerp(Q[3][0], Q[2][0], u), v), lerp(lerp(Q[0][1], Q[1][1], u), lerp(Q[3][1], Q[2][1], u), v)), m = V.p(i * PITCH, 1.8, 0), k = m[2];
    const broad = Math.abs(V.p(i * PITCH + 0.6, 1.8, 0)[0] - V.p(i * PITCH - 0.6, 1.8, 0)[0]) / (1.2 * k); const glowA = 0.24 * Math.min(1, broad * 1.2) * seg(k, 90, 190) * seg(broad, 0.1, 0.3) * seg(m[0], -760, -260) * (1 - seg(m[0], 2160, 2500)) * (1 - dim(i)); if (glowA > 0.002) wash(ctx, m[0], m[1], 1.5 * k, '#ffc98a', glowA);
    const panes = i === 0 ? [[0, 0, 1, 1]] : [[0, 0, 0.48, 0.4], [0.52, 0, 1, 0.4], [0, 0.44, 0.48, 1], [0.52, 0.44, 1, 1]];
    for (const [u0, v0, u1, v1] of panes) L.face(ctx, V, [M(u0, v0), M(u1, v0), M(u1, v1), M(u0, v1)], col, k > 150 && k < 1700 ? [[M(1, 1), M(0.2, 0.2), i === 0 ? '#a8596a' : '#e8946f', 0.42 * seg(k, 150, 280) * (1 - seg(k, 1200, 1700))]] : []);
  }
  // the two of you, in every one of them
  ctx.save(); ctx.beginPath(); for (const i of seen) { const q4 = V.cut(quad46(i).map(([x, y]) => wall46(x, y))); q4.forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); } ctx.clip();
  L.silhouette(ctx, mixc('#4a2650', '#4b397c', E.sio(seg(t, q.r + 0.1, q.r + 0.7))), (c) => { for (const i of seen) {
    const x = i * PITCH, k = V.p(x, 1.8, 0)[2]; if (k < 26) continue;
    if (i === 0) L.onPlane(c, V, wall46(x, LOW46 - 0.1), [1, 0, 0], [0, -1, 0], (g) => K.du(g, 0, 0, MAN * 200, t, { pose: 'stand', dir: 1, look: -0.3 }), { unit: 200 });
    else if (turned) L.hang(c, V, pairPlate(ORDER46[i % 16]), (u, v) => wall46(x + (u - 0.5) * 1.8, LOW46 + 0.05 + (536 / 540 - v) * 1.8), k > 100 ? 14 : 4);
    else L.onPlane(c, V, wall46(x, LOW46 + 0.05), [1, 0, 0], [0, -1, 0], (g) => PAIRS[ORDER46[((i % 16) + 16) % 16]](g, 200, lerp(0.4, t + i * 0.7, alive), alive), { unit: 200 / 0.86 });
  } }, 0.93);
  ctx.restore();
  // a day goes by and takes its light with it
  if (t > q.day - 0.4) { const g0 = V.p(eye + lerp(-2, 3, w46), 1.6, 0), g1 = V.p(eye + lerp(5, 46, w46), 1.6, 0), gx = g1[0] - g0[0], gy = g1[1] - g0[1]; for (const i of seen) {
    const a = dim(i); if (a <= 0) continue; const m = V.p(i * PITCH, 1.8, 0), u = clamp(((m[0] - g0[0]) * gx + (m[1] - g0[1]) * gy) / (gx * gx + gy * gy)), wallCol = u < 0.5 ? mixc('#4a4e96', '#6a64ae', u * 2) : mixc('#6a64ae', '#a98cba', u * 2 - 1);
    L.face(ctx, V, quad46(i).map(([x, y]) => wall46(x, y)), rgba(mixc('#cc7d8c', wallCol, E.sio(seg(a, 0.3, 1))), 0.95 * seg(a, 0, 0.72))); // gold, rose, and then only wall
  } }
  // under each morning the place for a grade, and nothing in it. It goes out with its morning, so that in the end only her window is left
  for (const i of seen) {
    const cx = i * PITCH + 0.36, cy = 0.68, k = V.p(cx, cy, 0)[2], pop = E.back(seg(t, q.once - 0.1 + (i - 1) * 0.09, q.once + 0.3 + (i - 1) * 0.09)), stays = 1 - seg(dim(i), 0.3, 1); if (pop <= 0 || k < 26 || stays <= 0) continue;
    const round = (r) => Array.from({ length: 30 }, (_, j) => { const p = V.p(cx + Math.cos((j / 30) * TAU) * r, cy + Math.sin((j / 30) * TAU) * r, 0); return [p[0], p[1]]; }), wide = Math.max(0.013, 0.7 / k); // lies in the wall: from the side it is as narrow as the wall itself
    ctx.save(); ctx.globalAlpha *= stays; fill(ctx, poly(round(0.175 * pop)), 'rgba(30,24,86,.6)');
    ctx.beginPath(); for (const r of [0.175 * pop + wide, Math.max(0, 0.175 * pop - wide)]) { round(r).forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); } ctx.fillStyle = '#fff0cf'; ctx.fill('evenodd');
    if (k > 90) L.planeText(ctx, V, 'GRADE', wall46(cx - 0.62, cy - 0.055), [1, 0, 0], [0, -1, 0], 0.16, { font: 'sans', weight: 700, col: '#fff0cf', track: 0.06, a: clamp(pop) * seg(k, 90, 130) });
    ctx.restore();
  }
  foot(ctx, 0.42);
}
/** 3.45 → 3.46  Into your own shadow on the wall, and out again: it was one patch of light among very many */
const intoShadow = { k: 'fn', lead: 0.52, dur: 1.02, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const dive = (draw, [px, py], zoom, e) => { const Z = zoom ** e, m = e <= 0 ? 0 : (1 - 1 / Z) / (1 - 1 / zoom); ctx.save(); ctx.translate(960, 540); ctx.scale(Z, Z); ctx.translate(-lerp(960, px, m), -lerp(540, py, m)); draw(ctx); ctx.restore(); };
  const tall = 4300;
  if (u < 0.47) { const C = eveCam(t), h = 660 * C.z; dive(before, [C.X(EVEYOU + 440) + 6, C.Y(880) - 0.74 * h], tall / h, E.in(u / 0.47)); }
  else { const V = wallCam(t), p = V.p(0, LOW46 - 0.1 + 0.74 * MAN, 0), h = MAN * p[2]; dive(after, [p[0] + 3, p[1]], tall / h, 1 - E.outC((u - 0.47) / 0.53)); }
} };

// =====================================================================================================================
// 3.47  The next morning, in the car in front of your house. The engine is off, the key in your hand, her shadow in the bright window
// =====================================================================================================================
const carOf = (t, pull = 1, from = null) => {
  const q = Q46();
  return { pull, from, push: E.sio(seg(t, q.r47 + 0.4, q.itE + 0.1)), key: E.sio(seg(t, q.r47 + 0.1, q.why + 0.24)), swing: Math.exp(-Math.max(0, t - q.why - 0.1) * 2.4) * (1 - seg(t, q.itE - 0.1, q.itE + 0.1)), glint: Math.exp(-(((t - q.why - 0.3) / 0.2) ** 2)), look: E.sio(seg(t, q.why - 0.1, q.it)),
    shadow: (c, x, y, h) => herAlone(c, x, y, h, Math.min(t, q.itE + 0.1)) };
};
function atTheWheel(ctx, t) { L.carBeforeHouse(ctx, t, carOf(t)); foot(ctx, 0.3); }
/** The last patch on the wall is the window of your house, and we sit in the car in front of it */
const windowOfHouse = { k: 'fn', lead: 0.15, dur: 0.72, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  L.carBeforeHouse(ctx, t, carOf(t, E.io(u), END46(wallCam(t)))); foot(ctx, 0.3);
  if (u < 0.24) over(ctx, 1 - E.sio(u / 0.24), before);
} };
shot({ id: '3.46', draw: endlessWall, get out() { return windowOfHouse; } });
shot({ id: '3.47', draw: atTheWheel, out: { k: 'cut' } });
export default (T) => {
  LOOK = looker(T);
  return timed(T, SHOTS);
};
