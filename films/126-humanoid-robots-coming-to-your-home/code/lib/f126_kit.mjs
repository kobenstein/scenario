// lib/f126_kit.mjs · film 126 · the shared parts of every section. import * as K from '../lib/f126_kit.mjs' (re-exports base, home, world, map, door: see the header of each file).
//
// LAW OF THE FILM  amber light in the chest = somebody is inside · no light = nobody · cyan joints = software steers · the thread joins robot and human (never an arrow, never a cable) ·
//                  the robot moves 80–120 ms after the human hand · yellow only for "you" · robot matte light grey-blue, no brand, no face.
// UNITS            metres, y up, the robot is 1.72 m and faces +z at yaw 0. Drawing order: S.begin(cam, env) → parts and lights → S.render(ctx) → 2D things (thread, dust, label). Several begin/render passes stack.
//
// ROBOT    robot(S, { x, y, z, yaw, lean, twist, sway, head: [yaw, pitch, roll], armR / armL: { to: [x,y,z], pole, curl, spread, hand } | { f, s, bend } (degrees), legR / legL: { x, y, z, pitch, out }, crouch, pelvis,
//            light: 0..1 amber in the chest (use breath(t)), cyan: 0..1 | (name) => 0..1 | { neck: 1, elL: 1, … }, door: { k, open, light, gap, feet: [x1, x2] }, explode, shell: {…}, onChest, lod })
//            → { J (joints), chestM, headM, handR, handL, chest (world point of the light), door }.   BOT = proportions, DOOR = place of the chest door
//          breath(t)                       the light of somebody who is there, 0.25 Hz
//          doorShadow(ctx, S, r.door)      soft shadow round the chest door, right after S.render.   door.open 0 closed · ~.12 ajar · 1 open; door.k 0..1 grows it out of the shell
//          hand(S, H, { side, curl, spread, thumbIn, skin, k, blend: how far finger joints melt into each other }) · brush(S, H, side) · shortBrush(S, g, k) · bucket(S, p, o) · worker(S, t, { x, z, yaw, tool: 'vac' | 'mop' | 'wipe', light }) = a robot at work
// PEOPLE   person(S, m, o), you(S, m, o) (f126_door) · humanHand(S, H, o), SKIN, COAT · operatorHead(S, m, o), glove(S, H, { fill: somebody is in it }), headset(S, m, { heat }) (f126_world)
// HOME     home(S, { parts, mess, bed, gap, child, light }), row(S, houses, o), SPOTS (f126_home) · bath(S, m, { sky, pane, foam: true | { g, y, v, on, run }, hole, lite, towel }) → { win, mirror } · seenRooms(S) · outlet(S, m) · wallHole(S, m, r, layers)
//          frontDoor(S, o), doorway, frontLight, haze, cracks (f126_door) · city, opRoom (f126_world) · sfMap (f126_map)
// LIGHT    thread(ctx, S, pts, { u0, u1, r, min, max, spark, occ }) the line between robot and human · spark(ctx, x, y, r, a) · glow(ctx, fn, { r, a }) blurred light round 2D shapes · beam, dust (air in a window's light) · gapWedge (light from a door gap)
// BELL     doorbell(S, m, { press, glow, leaf, under, flip }) · leafTex(S, 'SATURDAY') · rings(ctx, x, y, t, [t0, …], { r0, r1, dur }) sound rings
// TYPE     inside h.over((x) => …), so no grain falls on it. Nothing below y 885.
//          label(x, 'SAN FRANCISCO', X, Y, { p, a, size, sub, from: [px, py] }) name on a thing, with an amber line from the thing · source(x, 'Source: …', { p, a, x, y }) small source line, default bottom left
//          On something that moves fast: h.over(fn, { blur: true }) · on something that drifts slowly: glideType(x, …) instead of type(x, …), it does not creep from pixel to pixel
// CAMERA   station({ pos, look, fov }, { z, wider }) = a framing given by what it looks at on the plane z and how many metres are visible there · glide(a, b, u, rho) = the shortest way for the eye from one station to the next
//          (out, across, in, at an even picture speed) · even(u, a, b) = easing with a plateau: soft start (share a), soft landing (share b), no peak in the middle
// OTHER    eye(ctx, x, y, w, open) · mic(S, m) → grip frame · layer(ctx, name) / unlayer(ctx, d, a, mask) = a second picture on its own sheet, e.g. opened by a circle
// PITFALLS a scene function runs only between a and b of its shot: a move that starts before the word needs the earlier shot to hand over (see R14, R19 in scenes/h.mjs), otherwise it pops ·
//          after every change of a camera move recompute data/blur/SECTION.json (tools/blur.py) · grain is scaled by env.stip in S.begin (default .7)
import { S, M, V, ik2, linc } from './solid.mjs';
import { createCanvas } from '@napi-rs/canvas';
import { clamp, lerp, hsh, hexA, SHELL, JOINT, VISOR, AMBER, CYAN, R3, TILE, PLASTER, FLOORT, CERAM, CUT, WOOD, METAL, DAY } from './f126_base.mjs';
import { type, width } from '../engine.mjs';
export * from './f126_base.mjs';
export * from './f126_home.mjs';
export * from './f126_world.mjs';
export * from './f126_map.mjs';
export * from './f126_door.mjs';

const D2R = Math.PI / 180;
const mixH = (a, b, u) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s) => Math.round(((p >> s) & 255) + (((q >> s) & 255) - ((p >> s) & 255)) * clamp(u)); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };

// ---------------------------------------------------------------- hand (robot or human): one skeleton, two skins
// frame h: origin at the wrist, y towards the fingertips, z out of the palm, thumb on +x for side = 1 (right hand), -x for side = -1.
// o { side, curl: 0..1 or [thumb, index, middle, ring, little], spread 0..1, thumbIn: degrees the thumb lies closer to the index finger, palmMat, skin: 'robot' | {material}, k (scale), lod, joint }
const FING = [ // root x, y, base fan angle, phalanges, radius
  { x: .0305, y: .090, a: -5, l: [.043, .027, .021], r: .0096 }, { x: .0100, y: .095, a: -1, l: [.047, .031, .022], r: .0099 },
  { x: -.0110, y: .091, a: 3, l: [.043, .029, .021], r: .0094 }, { x: -.0305, y: .082, a: 8, l: [.034, .021, .018], r: .0084 }];
export function hand(S, h, o = {}) {
  const sd = o.side ?? 1, k = o.k ?? 1, rob = !o.skin || o.skin === 'robot', shell = rob ? (o.shell || SHELL) : o.skin, joint = rob ? (o.joint || JOINT) : o.skin, sp = o.spread ?? .25, tips = [];
  const cu = Array.isArray(o.curl) ? o.curl : [o.curl ?? .2, o.curl ?? .2, o.curl ?? .2, o.curl ?? .2, o.curl ?? .2]; const P = (m, x, y, z) => m.p([x * sd * k, y * k, z * k]);
  const finger = (root, lens, r, angs, fan) => { // angs: bend at each joint (degrees), returns points
    let m = root.rz(fan * sd); const pts = [m.o]; for (let i = 0; i < 3; i++) { m = m.rx(angs[i]); m = m.t(0, lens[i] * k, 0); pts.push(m.o); } return { pts, m }; };
  // even: a stretched finger as one smooth tube instead of three capsules (their soft union swells at every joint and looks like a string of beads)
  const tube = (pts, r) => { const a = pts[0], d = V.sub(pts[3], a), L = V.len(d), m = M.along(a, d, h.z), off = (s) => { const q = Math.min(2.999, s * 3), i = q | 0, p = V.sub(V.mix(pts[i], pts[i + 1], q - i), a); return [V.dot(p, m.x), V.dot(p, m.z)]; }; S.loft(m.t(0, -.012 * k, 0), { L: L + r[4] + .012 * k, r: r.map((v, i) => [v, v, ...off(i / 4)]), round: r[4] * .98 }, shell); };
  const build = () => {
    if (rob) {
      S.group(0, () => { S.rbox(h.t(0, .048 * k, 0), [.041 * k, .043 * k, .0135 * k], .012 * k, shell); });
      S.rbox(h.t(0, .046 * k, .0075 * k), [.034 * k, .036 * k, .0115 * k], .009 * k, o.palmMat || joint);
    } else {
      S.rbox(h.t(.001 * sd * k, .050 * k, 0), [.0385 * k, .044 * k, .0135 * k], .0132 * k, shell);
      S.cap(P(h, .024, .016, .004), P(h, .021, .058, .008), .017 * k, .0125 * k, shell); S.cap(P(h, -.024, .016, .003), P(h, -.026, .06, .005), .015 * k, .0115 * k, shell); // thenar, hypothenar
      S.cap(P(h, 0, -.05, 0), P(h, 0, .02, 0), .0225 * k, .024 * k, shell); S.ell(h.t(.001 * sd * k, .050 * k, -.0062 * k), [.0345 * k, .050 * k, .0165 * k], shell); // wrist, back of the hand
    }
    if (o.lod === 0) { const c = (cu[1] + cu[2] + cu[3]) / 3, a = 14 + c * 70, r = h.t(0, .088 * k, 0).rx(a), q = r.t(0, .045 * k, 0).rx(a * .9); S.cap(r.p([-.02 * k, .004 * k, 0]), q.p([-.018 * k, .02 * k, 0]), .013 * k, .011 * k, shell); S.cap(r.p([.02 * k, .004 * k, 0]), q.p([.018 * k, .02 * k, 0]), .013 * k, .011 * k, shell); }
    else FING.forEach((f, i) => {
      const c = cu[i + 1], fan = f.a + (i - 1.35) * 9 * sp, root = h.t(f.x * sd * k, f.y * k, 0), { pts, m } = finger(root, f.l, f.r, [c * 82 + 3, c * 95 + 5, c * 62 + 4], fan); tips.push(pts[3]);
      if (rob) { for (let j = 0; j < 3; j++) { const a = V.mix(pts[j], pts[j + 1], .16), b = V.mix(pts[j], pts[j + 1], j === 2 ? .92 : .84); S.cap(a, b, f.r * 1.12 * k, f.r * (j === 2 ? .92 : 1.06) * k, shell); S.sph(pts[j], f.r * .98 * k, joint); } }
      else if (o.even) tube(pts, [f.r * 1.10 * k, f.r * 1.0 * k, f.r * .97 * k, f.r * .90 * k, f.r * .78 * k]); else { S.cap(pts[0], pts[1], f.r * 1.12 * k, f.r * k, shell); S.cap(pts[1], pts[2], f.r * k, f.r * .93 * k, shell); S.cap(pts[2], pts[3], f.r * .93 * k, f.r * .78 * k, shell); }
    });
    { const c = cu[0], root = h.t(.031 * sd * k, .024 * k, .004 * k).rz(-(46 - 18 * c + 8 * sp - (o.thumbIn ?? 0)) * sd).ry((40 + 30 * c) * sd); let { pts } = finger(root, [.043, .034, .027], .0115, [8 + 10 * c, 6 + 42 * c, 6 + 48 * c], 0);
      const w = clamp((c - .5) / .28), W = w * w * (3 - 2 * w); if (W > 0) { const F = [[.030, .022, .006], [.045, .052, .032], [.036, .076, .058], [.012, .084, .068]].map((q) => P(h, ...q)); pts = pts.map((p, i) => V.mix(p, F[i], W)); } tips.unshift(pts[3]);
      if (rob) for (let j = 0; j < 3; j++) { S.cap(V.mix(pts[j], pts[j + 1], .14), V.mix(pts[j], pts[j + 1], j === 2 ? .94 : .86), .0128 * k, (j === 2 ? .0105 : .0118) * k, shell); S.sph(pts[j], .011 * k, joint); }
      else if (o.even) tube(pts, [.0155 * k, .0130 * k, .0116 * k, .0108 * k, .0090 * k]); else { S.cap(pts[0], pts[1], .0155 * k, .0118 * k, shell); S.cap(pts[1], pts[2], .0118 * k, .0108 * k, shell); S.cap(pts[2], pts[3], .0108 * k, .0088 * k, shell); } }
  };
  if (rob) build(); else S.group((o.blend ?? .011) * k, build);
  return { tips, palm: h.p([0, .055 * k, .014 * k]) };
}

// ---------------------------------------------------------------- the robot
export const BOT = { hip: .875, waist: .955, sh: [.272, .352], l1: .285, l2: .265, th: .40, sn: .395, ank: .08 };
const armDir = (a) => { // [forward, outward] degrees from hanging, side sign applied by the caller
  const f = a[0] * D2R, s = a[1] * D2R; return [Math.sin(s), -Math.cos(s) * Math.cos(f), Math.cos(s) * Math.sin(f)]; };
export function robot(S, o = {}) {
  const lod = o.lod ?? 2, shell = { ...SHELL, ...(o.shell || {}) }, joint = { ...JOINT, ...(o.joint || {}) }, visor = { ...VISOR, ...(o.visor || {}) }, J = {}, out = { J };
  const cyOf = typeof o.cyan === 'function' ? o.cyan : typeof o.cyan === 'number' ? () => o.cyan : (n) => o.cyan?.[n] ?? 0, jm = (n) => { const c = o.cyan == null ? 0 : cyOf(n); return c > .004 ? { ...joint, col: mixH(joint.col, '#6fdcf4', Math.min(1, c) * .8), emi: CYAN, emiI: .30 * c, rim: '#d8f7ff', rimI: .38 + .45 * c, wrap: .35 } : joint; };
  const X = o.explode ?? 0, mv = (m, v) => (X ? new M(m.x, m.y, m.z, V.add(m.o, V.mul(v, X)), m.axis) : m), mp = (p, v) => (X ? V.add(p, V.mul(v, X)) : p);
  let root = M.at(o.x ?? 0, o.y ?? 0, o.z ?? 0).ry(o.yaw ?? 0); const sc = o.scale ?? 1; if (sc !== 1) throw new Error('robot: scale the camera, not the robot');
  const drop = o.crouch ?? 0, pel0 = root.t(o.sway ?? 0, BOT.hip - drop, 0).rx(o.pelvis ?? 0), wst0 = pel0.t(0, BOT.waist - BOT.hip, 0).ry(o.twist ?? 0).rx(o.lean ?? 0).rz(o.side ?? 0), up = wst0.y, ax = []; out.root = root; out.axes = ax;
  // --- legs: feet stay where they are (IK), or walk
  for (const [n, s] of [['R', -1], ['L', 1]]) {
    const L = o['leg' + n] || {}, hip = pel0.p([s * .098, -.02, 0]), ft = root.p([s * (L.x ?? .108), L.y ?? 0, L.z ?? 0]), an = V.add(ft, [0, BOT.ank, 0]), q = ik2(hip, an, BOT.th, BOT.sn, V.add(V.mix(hip, an, .5), root.v([s * .12, 0, 1]))), kn = q.e; J['hip' + n] = hip; J['kn' + n] = kn; J['an' + n] = q.b;
    const xo = root.v([s, 0, 0]), dT = V.add(V.mul(xo, .06), [0, -.13, 0]), dK = V.add(V.mul(xo, .07), [0, -.20, 0]), dS = V.add(V.mul(xo, .08), [0, -.27, 0]), dF = V.add(V.mul(xo, .09), [0, -.40, 0]);
    const fz = root.v([0, 0, 1]); let T = mv(M.along(hip, V.sub(kn, hip), fz), dT), H = mv(M.along(kn, V.sub(q.b, kn), fz), dS);
    S.sph(mp(hip, V.mul(dT, .72)), .083, jm('hip'));
    S.loft(T.t(0, .055, 0), { L: .31, r: [[.079, .083], [.089, .094], [.09, .096], [.083, .088], [.071, .074]], round: .022 }, shell);
    S.sph(mp(kn, dK), .062, jm('kn')); if (lod > 0) S.ell(M.along(V.add(mp(kn, dK), V.mul(H.z, .026)), H.y, H.z), [.046, .056, .045], shell);
    S.loft(H.t(0, .045, 0), { L: .30, r: [[.062, .064], [.072, .077], [.068, .075], [.058, .063], [.049, .052]], round: .018 }, shell);
    S.sph(mp(q.b, V.mix(dS, dF, .55)), .044, jm('an')); const F = mv(root.t(s * (L.x ?? .108), (L.y ?? 0), L.z ?? 0).ry(s * (L.out ?? 7)).rx(L.pitch ?? 0), dF);
    S.group(0, () => { S.ell(F.t(0, .008, .045), [.071, .088, .142], shell); S.sub(() => S.box(F.t(0, -.2, .05), [.3, .2, .4], joint)); }); J['ft' + n] = F.o; ax.push([V.add(hip, V.mul(dT, .3)), T.o, H.o, F.p([0, .06, 0])]);
  }
  // --- pelvis, abdomen, chest
  const pel = mv(pel0, V.mul(up, -.07)), wst = mv(wst0, V.mul(up, .06)); out.chestM = wst;
  S.loft(pel.t(0, -.085, 0), { L: .125, r: [[.07, .07], [.128, .1], [.15, .11], [.146, .106]], round: .022, bot: .03 }, shell);
  S.loft(wst0.t(0, -.05, 0), { L: .13, r: [[.112, .088], [.118, .092], [.112, .088]], round: .01 }, jm('waist'));
  const dr = o.door; out.torso = S.group(0, () => {
    S.loft(wst.t(0, .045, 0), { L: .355, r: [[.142, .108], [.174, .129], [.204, .146], [.224, .157], [.229, .159], [.216, .15], [.176, .128]], round: .026, top: .062, sq: true }, shell);
    if (dr && (dr.k ?? 1) > 0) S.sub(() => S.box(wst.t(0, DOOR.y, .155), [DOOR.w, DOOR.h, Math.max(.026, .075 * (dr.k ?? 1))], { ...shell, glow: false, col: '#26316f' }));
    if (o.cut) o.cut(wst);
  });
  if (dr) out.door = chestDoor(S, wst, dr); if (o.onChest) o.onChest(wst);
  // --- head: a big egg, wide rounded visor without eyes, round ears
  const h = o.head || [0, 0, 0], nk = mv(wst0, V.mul(up, .22)).t(0, .452, -.004), hd = nk.t(0, .066, 0).ry(h[0]).rx(h[1]).rz(h[2] || 0).t(0, .062, .008); out.headM = hd;
  ax.push([pel.o, wst.p([0, .3, 0]), hd.o]); S.cap(nk.p([0, -.03, 0]), hd.p([0, -.08, -.01]), .058, .052, jm('neck'));
  S.group(.03, () => { S.ell(hd.t(0, .038, -.006), [.131, .142, .14], shell); S.ell(hd.t(0, -.03, .01), [.112, .104, .118], shell); S.paint(() => { S.rbox(hd.t(0, -.002, .12), [.092, .058, .07], .05, visor); }); });
  for (const s of [-1, 1]) { const q = mv(hd, hd.v([s * .07, 0, 0])); S.cyl(q.t(s * .13, .006, -.008).rz(90), .046, .016, shell, .008); if (lod > 0) S.cyl(q.t(s * .1445, .006, -.008).rz(90), .027, .006, jm('ear'), .004); }
  // --- arms: { f, s } angles + bend, or { to: world wrist target, pole, hand: { y: finger direction, z: palm normal } }
  for (const [n, s] of [['R', -1], ['L', 1]]) {
    const A = o['arm' + n] || {}, sh = wst0.p([s * (BOT.sh[0] + (A.out ?? 0)), BOT.sh[1] + (A.up ?? 0), A.fw ?? 0]); let el, wr;
    if (A.to) { const q = ik2(sh, A.to, BOT.l1, BOT.l2, A.pole || V.add(sh, wst0.v([s * .5, -1, -.35]))); el = q.e; wr = q.b; }
    else { const d = armDir([A.f ?? 4, A.s ?? 7]); d[0] *= s; const u = wst0.v(d); el = V.add(sh, V.mul(u, BOT.l1)); const b = A.bend ?? 14, d2 = armDir([(A.f ?? 4) + b, (A.s ?? 7) + (A.fs ?? 0)]); d2[0] *= s; wr = V.add(el, V.mul(wst0.v(d2), BOT.l2)); }
    J['sh' + n] = sh; J['el' + n] = el; J['wr' + n] = wr; const fwd = wst0.v([0, 0, 1]), xo = V.add(wst0.v([s, 0, 0]), V.mul(up, .3)), u1 = V.norm(V.sub(el, sh)), u2 = V.norm(V.sub(wr, el)), dU = V.mul(xo, .15), dE = V.add(dU, V.mul(u1, .10)), dW = V.add(dE, V.mul(u2, .11)), U = mv(M.along(sh, V.sub(el, sh), fwd), dU), E = mv(M.along(el, V.sub(wr, el), fwd), dE);
    S.sph(mp(wst0.p([s * (BOT.sh[0] - .052), BOT.sh[1] - .004, 0]), V.mul(xo, .08)), .086, jm('sh'));       // dark gap at the shoulder
    S.ell(U.t(0, .008, 0), [.086, .09, .088], shell);
    S.sph(U.p([0, .078, 0]), .05, jm('sh'));
    S.loft(U.t(0, .088, 0), { L: .165, r: [[.052, .054], [.058, .06], [.056, .058], [.048, .05]], round: .014 }, shell);
    S.sph(mp(el, V.mix(dU, dE, .6)), .048, jm('el'));
    S.loft(E.t(0, .032, 0), { L: .2, r: [[.048, .05], [.061, .063], [.06, .062], [.052, .053], [.042, .043]], round: .013 }, shell);
    S.cap(E.p([0, .22, 0]), mp(wr, V.mix(dE, dW, .4)), .031, .028, jm('wr'));
    let H; if (A.hand) { const y = V.norm(A.hand.y || E.y), z0 = A.hand.z || [0, 0, 1], x = V.norm(V.cross(y, z0)); H = new M(x, y, V.cross(x, y), wr, false); } else { const pn = wst0.v([-s, 0, .12]), y = E.y, x = V.norm(V.cross(y, pn)); H = new M(x, y, V.cross(x, y), wr, false).rx(A.wrist ?? 6); }
    if (A.roll) H = H.ry(A.roll); H = mv(H, dW);
    const hh = hand(S, H.t(0, .012, 0), { side: s < 0 ? 1 : -1, curl: A.curl ?? .28, spread: A.spread ?? .15, k: 1.06, lod: lod > 1 ? 1 : 0, shell, joint: jm('hand') }); ax.push([V.add(sh, V.mul(xo, .02)), U.o, E.o, H.o]); out['hand' + n] = H; out['tips' + n] = hh.tips; out['palm' + n] = hh.palm;
  }
  // --- somebody is inside: a small amber light behind the chest shell
  const cp = [0, .265, .156], cw = wst.p(cp); out.chest = cw; out.chestN = wst.v([0, .06, 1]);
  const a = (o.light ?? 1) * (dr ? 1 - (dr.k ?? 1) : 1), far = lod === 0 ? 1.45 : 1; if (a > 0) { S.glow({ pos: cw, r: .062 * far * (o.lightR ?? 1), col: AMBER, a: 1.25 * far * a, group: dr ? undefined : out.torso }); S.point({ pos: V.add(cw, V.mul(out.chestN, .16)), col: AMBER, i: (o.spill ?? .5) * a, range: o.spillR ?? 1.25, size: .12, stip: .8, shadow: o.spillShadow ?? false }); }
  return out;
}
// ---------------------------------------------------------------- the chest door (H.21, 1.51, 5.50 …): a small front door exactly where the light sits
// robot(S, { door: { k: 0..1 how far it has grown out of the shell, open: 0 closed … .12 ajar … 1 wide open, light: brightness inside, gap: light under the door 0..1, feet: null | [x1, x2] shadows standing behind it } })
export const DOOR = { w: .058, h: .101, y: .262, z: .160 };
export function chestDoor(S, wst, d = {}) {
  if (d.flat) { let r; S.noShadow(() => { r = chestDoor(S, wst, { ...d, flat: false }); }); return r; }   // flat: the frame throws no shadow on the chest
  const k = d.k ?? 1; if (k <= 0) return null; const m = wst.t(0, DOOR.y, DOOR.z), { w, h } = DOOR, z = -.010 + .018 * k, L = d.light ?? 1, tint = (c) => mixH(SHELL.col, c, clamp(k * 1.3)), fr = { col: tint('#c9d4ea'), stip: .3, glow: k < 1 }, gp = .0118 * (d.gap ?? 1) * clamp(k * 2 - 1), deep = Math.max(.018, .062 * k);   // it grows out of the shell: first the same colour, then a door
  for (const s of [-1, 1]) S.box(m.t(s * (w + .005), .003, z), [.0065, h + .008, .007], fr); S.box(m.t(0, h + .006, z), [w + .0115, .0065, .007], fr); S.box(m.t(0, -h - .003, z + .003), [w + .013, .0042, .011], fr);
  if (gp > 0 || (d.open ?? 0) > 0) { S.noShadow(() => S.box(m.t(0, 0, -deep), [w + .02, h + .02, .002], { unlit: true, col: '#000000', emi: '#ffbe6b', emiI: 1.35 * L })); S.noShadow(() => S.box(m.t(0, -h + .0004, -deep / 2), [w, .0006, deep / 2], { unlit: true, col: '#000000', emi: '#ffc27a', emiI: 1.25 * L })); }   // lit floor behind the door: the gap glows from any camera height
  // the feet of somebody standing behind it: [x, lift, back]; shoes seen from the front (round sole, toe cap, trouser leg), dark against the light. A lifted foot is hidden by the leaf, so a step comes down into the gap
  if (d.feet) d.feet.forEach(([x, up, bk], i) => { if (up > .022) return; const M0 = { unlit: true, col: '#170d18' }, q = m.t(x, -h + .0010 + up, -.030 - bk).ry(i ? 13 : -13); S.noShadow(() => { S.group(.0045, () => { S.ell(q.t(0, .0016, .006), [.0142, .0022, .0205], M0); S.ell(q.t(0, .0046, .0105), [.0128, .0080, .0135], M0); S.ell(q.t(0, .0080, -.004), [.0104, .0100, .0125], M0); }); S.cap(q.p([0, .012, -.009]), q.p([0, .060, -.012]), .0092, .0106, M0); }); });
  const G = m.t(-w, 0, z - .003).ry(-(d.open ?? 0) * 100); S.box(G.t(w, gp, 0), [w - .0008, h - gp, .0034], { col: d.col || tint('#8a9ae0'), stip: .3, glow: k < 1, pat: { k: 'panel', iu: .012, iv: .012, lw: .0014, rows: 2, col: tint('#46539c'), faces: ['f'] } }); if (k > .5) S.sph(G.p([2 * w - .011, -.004, .007]), .0042 * clamp(k * 2 - 1), METAL);
  if (L > 0) S.point({ pos: m.p([0, -h - .012, .045]), col: AMBER, i: .10 * L * clamp(k * 2 - 1) * ((d.gap ?? 1) + 4 * (d.open ?? 0)), range: .5, pw: 2, size: .05, stip: .7, shadow: false }); return { m, w, h, leaf: G };
}

// the frame of the chest door throws a soft shadow on the shell (2D, right after S.render): d = robot(…).door
export function doorShadow(ctx, S, d, o = {}) {
  const a = o.a ?? 1; if (!d || a <= .01) return; const W = d.w + .0118, T = d.h + .0126, B = -d.h - .0074, X = d.w + .0132, P = [[-W, T], [W, T], [W, B + .0084], [X, B + .0084, 1], [X, B, 1], [-X, B, 1], [-X, B + .0084, 1], [-W, B + .0084]], Q = P.map(([x, y, s]) => S.project(d.m.p([x, y, s ? .022 : .015]))); if (!Q.every(Boolean)) return; const m = Q[0][2], k = ctx.getTransform().a, path = (dx, dy) => { Q.forEach((q, i) => (i ? ctx.lineTo(q[0] + dx, q[1] + dy) : ctx.moveTo(q[0] + dx, q[1] + dy))); ctx.closePath(); };
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1920, 1080); path(0, 0); ctx.clip('evenodd'); for (const [r, dx, dy, al] of [[.0085, .0045, .0075, .48], [.0022, .0012, .0022, .42]]) { ctx.filter = `blur(${Math.max(.6, r * m * k)}px)`; ctx.fillStyle = hexA('#080c30', al * a); ctx.beginPath(); path(dx * m, dy * m); ctx.fill(); } ctx.restore();
}

// ---------------------------------------------------------------- your home: rooms as dollhouse sections
// Every room is built round m = its floor centre on the cut plane (x right, y up, the room goes back to z = -RD). Cool blues only: amber is for people.
export function bath(S, m, o = {}) {
  const w = R3.w / 2, h = R3.h, d = R3.d, B = (x, y, z, hx, hy, hz, mat) => S.box(m.t(x, y, z), [hx, hy, hz], mat), lite = o.lite;
  B(0, -.05, -d / 2, w, .05, d / 2, FLOORT); { const ho = o.hole, BH = (x, y, z, hx, hy, hz, mat) => S.box(m.t(x, y, z), [hx, hy, hz], mat, ho ? { hole: [ho.x - x, ho.y - y, ho.r] } : undefined); BH(0, .72, -d - .03, w, .72, .03, TILE); BH(0, 1.455, -d - .02, w, .016, .035, CERAM); BH(0, (h + 1.47) / 2, -d - .03, w, (h - 1.47) / 2, .03, PLASTER); if (ho && ho.r > .01) wallHole(S, m.t(ho.x, ho.y, -d - .0015), ho.r, WALLCUT); }
  B(-w - .03, h / 2, -d / 2, .03, h / 2, d / 2, TILE);
  if (o.foam) foam(S, m.t(-w, 0, 0), o.foam === true ? {} : o.foam);
  if (o.ceil !== false) S.noShadow(() => B(0, h + .03, -d / 2, w, .03, d / 2, { col: '#3b4680', stip: .2 }));
  // right wall with the window (hole = four boxes)
  const wz = -.78, wy = 1.5, ww = .56, wh = .72; o.win = { c: m.p([w, wy, wz]), w: ww, h: wh };
  B(w + .06, (wy - wh) / 2, -d / 2, .06, (wy - wh) / 2, d / 2, TILE); B(w + .06, (h + wy + wh) / 2, -d / 2, .06, (h - wy - wh) / 2, d / 2, PLASTER); B(w + .06, wy, (-d + wz - ww) / 2, .06, wh, (d + wz - ww) / 2, PLASTER); B(w + .06, wy, (wz + ww) / 2, .06, wh, -(wz + ww) / 2, PLASTER);
  for (const s of [-1, 1]) { B(w + .02, wy + s * wh, wz, .035, .018, ww + .02, CERAM); B(w + .02, wy, wz + s * ww, .035, wh, .018, CERAM); } B(w + .03, wy, wz, .014, wh, .014, CERAM);
  S.noShadow(() => B(w + (o.pane ?? .112), wy, wz, .004, wh + .06, ww + .06, { unlit: true, col: '#ffffff', emi: '#fff3dc', emiI: o.sky ?? 0, amb: 0 }));
  // basin, tap, mirror
  const bx = o.bx ?? .62, bz = -d + .27; if (!lite) {
    S.group(0, () => { S.rbox(m.t(bx, .84, bz), [.33, .085, .235], .07, CERAM); S.sub(() => S.ell(m.t(bx, .935, bz + .02), [.255, .11, .165], CERAM)); });
    S.loft(m.t(bx, 0, bz - .06), { L: .78, r: [[.12, .1], [.085, .075], [.08, .07], [.12, .1]], round: .02 }, CERAM);
    S.cap(m.p([bx, .9, bz - .17]), m.p([bx, 1.06, bz - .17]), .014, .014, METAL); S.arc(m.t(bx, 1.06, bz - .105).ry(90), .065, .0125, 90, METAL); S.sph(m.p([bx, 1.055, bz - .04]), .0135, METAL); S.cap(m.p([bx + .06, .925, bz - .165]), m.p([bx + .06, .965, bz - .165]), .012, .02, METAL);
    // a cup with two toothbrushes: people live here
    S.cyl(m.t(bx - .25, .965, bz - .12), .032, .05, { col: '#8fa0d6', stip: .4 }, .008); S.cap(m.p([bx - .255, .94, bz - .12]), m.p([bx - .285, 1.09, bz - .12]), .006, .008, CERAM); S.cap(m.p([bx - .245, .94, bz - .12]), m.p([bx - .222, 1.085, bz - .125]), .006, .008, { col: '#7f8fd0' });
  }
  const mir = m.t(bx, 1.68, -d + .012); o.mirror = { m: mir, r: .34 }; S.cyl(mir.rx(90), .365, .014, METAL, .006); S.cyl(mir.t(0, 0, .014).rx(90), .337, .007, { col: '#7f94cf', stip: .3, tex: S.tex('mirror', mirrorTex()), texGlow: .75, texI: .8, tm: [0, 0, .337, .337] });
  // tub under the window
  S.group(0, () => { S.rbox(m.t(w - .4, .29, -d + 1.0), [.385, .29, .95], .09, CERAM); S.sub(() => S.rbox(m.t(w - .4, .5, -d + 1.0), [.3, .3, .85], .16, CERAM)); });
  if (!lite) { S.cap(m.p([w - .4, .62, -d + .12]), m.p([w - .4, .8, -d + .12]), .014, .014, METAL); S.cap(m.p([w - .4, .8, -d + .12]), m.p([w - .4, .78, -d + .26]), .014, .012, METAL);
    if (o.towel !== false) { // a towel on its rail
    S.cap(m.p([-.62, 1.22, -d + .07]), m.p([-.02, 1.22, -d + .07]), .011, .011, METAL); S.rbox(m.t(-.34, .93, -d + .075), [.19, .3, .02], .018, { col: '#8b8fd0', stip: .5, pat: { k: 'stripes', per: .3, duty: .14, ph: .2, col: '#c3cfea' } }, { disp: .006, freq: 14, seed: 2 }); } }
  return o;
}
// foam on the left wall, where the brush goes up and down (m = foot of the wall, x out of it). f { g: 0..1 worked up, y, v: height and speed (-1..1) of the brush, on: 0..1 it touches the wall, run: 0..1 how far it has crept and run down }
const FOAM = { y: 1.850, z: -1.445, col: { col: '#ccd5ee', stip: .34, wrap: .18 } };
function foam(S, m, f = {}) {
  const g = f.g ?? 1, on = f.on ?? 0, by = f.y ?? 9, v = f.v ?? 0, run = f.run ?? 1;
  S.group(.013, () => {
    { const u = clamp(g * 1.15), e = u * u * (3 - 2 * u); for (const [y, z, ry, rz] of [[.112, -.004, .134, .086], [-.09, .008, .130, .078], [.0, 0, .150, .066]]) S.ell(m.t(-.004, FOAM.y + y * (.7 + .3 * e) - .008 * run, FOAM.z + z), [.009, ry * (.55 + .45 * e), rz * (.5 + .5 * e)], FOAM.col); }   // the thin wet film under the blobs: no holes
    for (let i = 0; i < 46; i++) { const h = (c) => hsh(i, c), rim = i < 32, a = (rim ? i / 32 + .012 * h(1) : h(1)) * 2 * Math.PI, k = rim ? .86 + .30 * h(2) : .70 * Math.sqrt(h(2)), born = rim ? .55 * h(3) : .30 * h(3), u = clamp((g - born) / (1.0001 - born)), s = u * u * (3 - 2 * u); if (s <= .02) continue;
      let y = FOAM.y + .215 * k * Math.sin(a) * (1 + .10 * Math.sin(3 * a + 1)), z = FOAM.z + (.088 + .022 * h(4)) * k * Math.cos(a); const near = on * Math.exp(-(((y - by) / .105) ** 2)); y += .030 * v * near - run * (.006 + .016 * h(5)); z += .016 * near * Math.sign(Math.cos(a)) * Math.abs(v); const r = (rim ? .021 + .022 * h(6) : .018 + .014 * h(6)) * (.55 + .45 * s), th = (.026 + .016 * h(7)) * (rim ? 1 : .80) * (1 - .55 * near); S.ell(m.t(-.003, y, z), [th * s, r * (1 + .10 * v * near), r], FOAM.col); }
    for (const [z, y0, L, r, d] of [[-.066, -.165, .34, .0110, 0], [-.018, -.205, .50, .0125, .10], [.030, -.195, .27, .0105, .22], [.072, -.150, .42, .0095, .05]]) { const q = clamp((run - d) / (1 - d)), l = L * (.16 + .84 * q); S.cap(m.p([.001, FOAM.y + y0, FOAM.z + z]), m.p([.002, FOAM.y + y0 - l, FOAM.z + z + .004]), r * .82, r * 1.16, FOAM.col); }
  });
}
let MIR; function mirrorTex() { if (MIR) return MIR; const c = createCanvas(256, 256), x = c.getContext('2d'); let g = x.createLinearGradient(0, 0, 60, 256); g.addColorStop(0, '#b9c8f2'); g.addColorStop(.5, '#7d92d2'); g.addColorStop(1, '#46599f'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); x.fillStyle = 'rgba(226,234,255,.32)'; x.beginPath(); x.moveTo(20, 256); x.lineTo(150, 0); x.lineTo(196, 0); x.lineTo(66, 256); x.fill(); return (MIR = c); }
export const breath = (t, ph = 0) => { const u = .5 - .5 * Math.cos(2 * Math.PI * (.25 * t + ph)); return .8 + .2 * u * u * (3 - 2 * u); };   // the light of somebody who is there: 0.25 Hz
// long scrubbing brush in a fist: handle along the thumb side (x) of the hand frame, bristles towards the fingers (y). Returns the drip point and the brush centre.
export function brush(S, H, side = 1) {
  const g = H.t(0, .082, .036), d = side, W = { col: '#5568b8', stip: .4 }, hd = g.t(d * .335, 0, 0); S.cap(g.p([d * -.10, 0, 0]), g.p([d * .10, 0, 0]), .0165, .0145, W); S.cap(g.p([d * .1, 0, 0]), g.p([d * .27, 0, 0]), .0145, .0135, W);
  S.rbox(hd.t(0, -.004, 0), [.085, .02, .036], .018, W); S.rbox(hd.t(0, .037, 0), [.074, .026, .03], .006, { col: '#e8edf8', stip: .3, pat: { k: 'stripes', per: .0125, duty: .4, axis: 'x', col: '#a9b6df' } }); return { drip: hd.p([d * -.07, .062, .02]), c: hd.p([0, .03, 0]) }; }
// the same brush, short and seen from its broad side: handle along x of the frame g (= middle of the fist), head towards -x, bristles towards +y. k = scale, th = thickness of the handle
export function shortBrush(S, g, k = 1, th = 1) { const W = { col: '#5568b8', stip: .4 }, at = (x) => g.p([x * k, 0, 0]), hd = g.t(-.131 * k, 0, 0); S.cap(at(-.085), at(.080), .0150 * k * th, .0165 * k * th, W); S.rbox(hd, [.043 * k, .014 * k, .024 * k], .010 * k, W); S.rbox(hd.t(0, .026 * k, 0), [.0375 * k, .018 * k, .020 * k], .004 * k, { col: '#e8edf8', stip: .3, pat: { k: 'stripes', per: .0095 * k, duty: .4, axis: 'x', col: '#a9b6df' } }); }
// bucket hanging from a fist at p (world), swing = degrees fore-aft / sideways
export function bucket(S, p, o = {}) { const g = M.at(...p).ry(o.yaw ?? 0).rx(o.sx ?? 0).rz(o.sz ?? 0), col = o.col || '#6674c0', L = .27, y = -.235 - L; S.arc(g.t(0, -.15, 0), .142, .0055, 92, METAL); S.cyl(g.t(0, 0, 0).rz(90), .013, .045, { col: '#8fa3d8', stip: .3 }, .006);
  S.group(0, () => { S.loft(g.t(0, y + .08, 0), { L, r: [[.108, .108], [.118, .118], [.13, .13], [.144, .144]], round: .01 }, { col, stip: .4, wrap: .2 }); S.sub(() => S.cyl(g.t(0, y + .08 + L, 0), .131, .035, { col: '#26316f' }, .004)); }); S.torus(g.t(0, y + .08 + L, 0), .1435, .008, CERAM);
  if (o.foam !== false) S.group(.03, () => { for (let i = 0; i < 6; i++) { const a = i * 1.05 + 1, q = i ? .075 : 0; S.sph(g.p([Math.cos(a) * q, y + .08 + L - .02 + (i % 2) * .012, Math.sin(a) * q]), .042 + (i % 3) * .008, { col: '#dfe7fb', stip: .4 }); } }); return g; }
// ---------------------------------------------------------------- air: the beam of a window and the dust in it (Canvas 2D on top of a render)
// win = { c, w, h } (from bath() … o.win, axes u = z, v = y), dir = towards the light, to = [x limit] where the beam ends
export function beam(ctx, S, win, dir, o = {}) {
  const X = o.x ?? -1.85, col = o.col || '#fff0d2', a = o.a ?? .1; for (let k = 0; k < 4; k++) { const f = 1 - k * .22, P = [], Q = []; for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const c = [win.c[0], win.c[1] + j * win.h * f, win.c[2] + i * win.w * f]; let s = (c[0] - X) / dir[0]; if (dir[1] > 0) s = Math.min(s, (c[1] - (o.y ?? 0)) / dir[1]); const q = V.sub(c, V.mul(dir, s)); const A = S.project(c), B = S.project(q); if (!A || !B) return; P.push(A); Q.push(B); }
    const pts = [...P, ...Q].map((q) => [q[0], q[1]]).sort((p, q) => p[0] - q[0] || p[1] - q[1]), cr = (o, p, q) => (p[0] - o[0]) * (q[1] - o[1]) - (p[1] - o[1]) * (q[0] - o[0]), half = (L) => { const h = []; for (const p of L) { while (h.length > 1 && cr(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop(); h.push(p); } h.pop(); return h; }, hull = [...half(pts), ...half([...pts].reverse())];
    const m = (L) => [L.reduce((s, q) => s + q[0], 0) / 4, L.reduce((s, q) => s + q[1], 0) / 4], c0 = m(P), c1 = m(Q), g = ctx.createLinearGradient(c0[0], c0[1], c1[0], c1[1]); g.addColorStop(0, hexA(col, a / 4)); g.addColorStop(.75, hexA(col, a / 7)); g.addColorStop(1, hexA(col, a / 16)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.beginPath(); hull.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.fill(); ctx.restore(); }
}
export function dust(ctx, S, t, o) { // o: { n, box: [[x0,y0,z0],[x1,y1,z1]], win, dir, a, r }
  const [A, B] = o.box, sz = V.sub(B, A); ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < (o.n ?? 90); i++) { const sp = .5 + hsh(i, 4), p = [0, 1, 2].map((k) => { const v = hsh(i, k) + (k === 1 ? -.006 : k === 0 ? -.009 : .004) * sp * t + .012 * Math.sin(t * (.3 + hsh(i, 5 + k) * .5) + i); return A[k] + sz[k] * (v - Math.floor(v)); });
    let f = 1; if (o.win) { const s = (o.win.c[0] - p[0]) / o.dir[0], y = p[1] + o.dir[1] * s - o.win.c[1], z = p[2] + o.dir[2] * s - o.win.c[2]; f = clamp((o.win.h - Math.abs(y)) * 8) * clamp((o.win.w - Math.abs(z)) * 8); } if (f <= .02) { f = o.dim ?? 0; if (!f) continue; }
    const q = S.project(p); if (!q || q[0] < -9 || q[0] > 1929 || !S.seen(p, .02)) continue; const tw = .55 + .45 * Math.sin(t * (.8 + hsh(i, 9)) + i * 2.4), r = (o.r ?? .0042) * q[2] * (.6 + hsh(i, 8) * .9); ctx.fillStyle = hexA(o.col || '#fff3dc', (o.a ?? .55) * f * tw); ctx.beginPath(); ctx.arc(q[0], q[1], Math.min(r, 5), 0, 7); ctx.fill(); }
  ctx.restore(); }

// ---------------------------------------------------------------- robots at work: tool in both hands or a cloth. t = own clock (phase), tool: 'vac' | 'mop' | 'wipe'
export function worker(S, t, o = {}) {
  const w = 2 * Math.PI * (o.hz ?? .52), k = Math.sin(w * t), c = Math.cos(w * t), yaw = o.yaw ?? 60, lod = o.lod ?? 0, base = { lod, light: o.light ?? 1, spill: .5, x: o.x, z: o.z, y: o.y ?? 0, ...(o.pose || {}) };
  if (o.tool === 'wipe') { const r = K0({ ...base, yaw, lean: 3 + 1.5 * c, twist: 4 * k, head: [-6, -8, 0], armR: { to: V.add([o.x, o.y ?? 0, o.z], [(o.at?.[0] ?? -.5) + .20 * k, (o.at?.[1] ?? 1.62) + .13 * Math.sin(2 * w * t), (o.at?.[2] ?? -.45)]), curl: .05, spread: .5 }, armL: { f: 8, s: 12, bend: 30, curl: .4 } }); S.rbox(r.handR.t(0, .10, .022), [.11, .09, .014], .012, { col: '#dfe7fb', stip: .4 }, { disp: .008, freq: 22, seed: 2 }); return r; }
  const root = M.at(o.x, o.y ?? 0, o.z).ry(yaw), reach = .92 + .24 * k, tip = root.p([0, .03, reach]), top = root.p([-.05, 1.12 + .03 * k, .30 + .07 * k]), d = V.sub(tip, top), at = (u) => V.add(top, V.mul(d, u));
  const r = K0({ ...base, yaw, lean: 17 + 4 * k, twist: 3 * k, sway: .01 * c, head: [0, 14, 0], armR: { to: V.add(at(.10), root.v([-.035, 0, -.03])), curl: .9, spread: 0 }, armL: { to: V.add(at(.36), root.v([.035, .01, -.03])), curl: .9, spread: 0 }, legR: { x: .11, z: -.17 }, legL: { x: .11, z: .15 } });
  S.cap(at(-.05), at(.97), .014, .014, { col: '#8fa3d8', stip: .3 }); const H = M.at(...tip).ry(yaw);
  if (o.tool === 'mop') S.group(.03, () => { for (let i = 0; i < 9; i++) { const a = (i - 4) * .3; S.cap(H.p([0, .10, 0]), H.p([Math.sin(a) * .2, -.005, Math.cos(a) * .09 - .02 - .05 * c]), .03, .02, { col: '#dfe7fb', stip: .4 }); } });
  else { S.rbox(H.t(0, .02, .06), [.16, .035, .10], .025, { col: '#5a68bb', stip: .4 }); S.group(.02, () => { S.loft(M.along(at(.55), V.sub(at(.86), at(.55)), root.v([0, 0, 1])), { L: .34, r: [[.045, .05], [.075, .085], [.07, .08], [.04, .05]], round: .02 }, { col: '#6f7fd0', stip: .4 }); }); } return r;
}
const K0 = (o) => robot(S, o);

// ---------------------------------------------------------------- the doorbell: button at m (wall plane z = 0), plate, a small leaf calendar above it
// o: { press 0..1, glow 0..1, leaf: canvas tex id of the front leaf, under: tex id below it, flip 0..1 (leaf folds up over its top edge) }
export function doorbell(S, m, o = {}) {
  const plate = { col: '#6f7db8', stip: .3, rim: '#c9d6ff', rimI: .2 }; S.rbox(m.t(0, .048, .004), [.066, .128, .007], .006, plate); S.cyl(m.t(0, 0, .011).rx(90), .0405, .004, { col: '#3d4a8f', stip: .3 }, .002);
  const z = .0165 - .0068 * (o.press ?? 0); S.cyl(m.t(0, 0, z).rx(90), .034, .0058, { col: '#e9dfc6', stip: .2, emi: '#ffedc8', emiI: .95 * (o.glow ?? 1) }, .0035);
  if (o.leaf != null) { const w = .056, hh = .0285, y0 = .098 + hh; S.box(m.t(0, .098, .0125), [w + .003, hh + .003, .0016], { col: '#8e9bd0', stip: .2 }); S.box(m.t(0, .098, .0148), [w, hh, .0006], { col: '#efe8d6', stip: .15, tex: o.under ?? o.leaf, faces: ['f'] });
    const f = o.flip ?? 0; if (f < 1) { const L = m.t(0, y0, .0158).rx(-176 * f); S.box(L.t(0, -hh, 0), [w, hh, .0006], { col: '#efe8d6', stip: .15, tex: o.leaf, faces: ['f'] }); } for (const s of [-1, 1]) S.torus(m.t(s * .03, y0 + .001, .0165).rz(90), .0058, .0014, METAL); }
}
const LEAF = new Map(); export function leafTex(S, word, sub) { const key = 'leaf' + word; if (!LEAF.has(key)) { const c = createCanvas(896, 456), x = c.getContext('2d'); x.fillStyle = '#f1ead8'; x.fillRect(0, 0, 896, 456); x.fillStyle = '#3b478f'; x.fillRect(0, 0, 896, 78); x.fillStyle = '#141b4a'; x.textAlign = 'center'; x.font = '600 138px Inter'; x.letterSpacing = '4px'; x.fillText(word, 450, 318); LEAF.set(key, c); } return S.tex(key, LEAF.get(key)); }
// sound rings: born = [t0, t1, …]; each runs from r0 to r1 (px) in dur seconds. Used for the bell, a knock, a pulse on a map.
export function rings(ctx, x, y, t, born, o = {}) { for (const b of born) { const u = (t - b) / (o.dur ?? 1.1); if (u <= 0 || u >= 1) continue; const e = 1 - (1 - u) ** 2.6, r = lerp(o.r0 ?? 40, o.r1 ?? 700, e); ctx.save(); ctx.globalAlpha *= (o.a ?? .9) * (1 - u) ** 1.3 * clamp(u * 9); ctx.strokeStyle = o.col || '#ffedc8'; ctx.lineWidth = Math.max(1, (o.w ?? 16) * (1 - u) + 1.5); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.globalAlpha *= .22; ctx.lineWidth *= 3.4; ctx.stroke(); ctx.restore(); } }
// which rooms of home() the camera sees (call after S.begin)
export function seenRooms(S) { const R = { bed: [-7.72, 0, 3.4], hall: [-3.86, 0, 8.4], bath: [0, 0, 3.4], living: [-7.72, -2.72, 3.4], kitchen: [-3.86, -2.72, 3.4], entry: [0, -2.72, 3.4] }, out = []; for (const [k, [x, y, d]] of Object.entries(R)) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, bh = 0; for (const X of [x - 1.95, x + 1.95]) for (const Y of [y - .1, y + 2.6]) for (const Z of [0, -d]) { const q = S.project([X, Y, Z]); if (!q) { bh++; continue; } x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); } if (bh === 8) continue; if (bh || (x1 > -30 && x0 < 1950 && y1 > -30 && y0 < 1110)) out.push(k); } return out; }
// light from a door gap on the floor (2D, amber): wedge towards the viewer. m = hall frame, gx0..gx1 = gap on the sill
export function gapWedge(ctx, S, m, z, gx0, gx1, a, o = {}) { const L = o.len ?? 3.1, sp = o.spread ?? .62, P = [[gx0, .012, z], [gx1, .012, z], [gx1 + sp, .012, z + L], [gx0 - sp * .75, .012, z + L]].map((p) => S.project(m.p(p))); if (P.some((q) => !q) || a <= 0) return; const g = ctx.createLinearGradient(0, P[0][1], 0, P[2][1]); g.addColorStop(0, hexA('#ffc070', .85 * a)); g.addColorStop(.35, hexA('#ffb35c', .34 * a)); g.addColorStop(1, hexA('#ffb35c', 0)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; for (const k of [0, .5]) { ctx.globalAlpha = k ? .5 : .75; ctx.beginPath(); const s = k * .5; ctx.moveTo(P[0][0], P[0][1]); ctx.lineTo(P[1][0], P[1][1]); ctx.lineTo(lerp(P[2][0], P[3][0], s), P[2][1]); ctx.lineTo(lerp(P[3][0], P[2][0], s), P[3][1]); ctx.closePath(); ctx.fill(); } ctx.restore(); }

// ---------------------------------------------------------------- an eye that sees or does not: k = 1 open … 0 closed (a lid line with lashes). w = width px
export function eye(ctx, x, y, w, k, o = {}) {
  const col = o.col || '#f3efe2', a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); const uy = lerp(.20, -.60, k) * w, ly = lerp(.20, .46, k) * w, hw = w / 2, up = (g = 0) => { ctx.moveTo(-hw - g, 0); ctx.quadraticCurveTo(0, uy, hw + g, 0); };
  if (k > .02) { ctx.beginPath(); up(); ctx.quadraticCurveTo(0, ly, -hw, 0); ctx.fillStyle = col; ctx.fill(); ctx.save(); ctx.clip(); const r = w * .175, ix = (o.lookX ?? 0) * w * .16, iy = -w * .03 + (o.lookY ?? 0) * w * .1; ctx.fillStyle = '#26367f'; ctx.beginPath(); ctx.arc(ix, iy, r, 0, 7); ctx.fill(); ctx.fillStyle = '#0b1038'; ctx.beginPath(); ctx.arc(ix, iy, r * .52, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.arc(ix - r * .34, iy - r * .36, r * .19, 0, 7); ctx.fill(); ctx.restore(); }
  ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(3, w * .042); ctx.beginPath(); up(w * .03); ctx.stroke(); const L = clamp(1 - k * 2.6); if (L > .02) { ctx.lineWidth *= .8; for (const q of [-.72, -.37, 0, .37, .72]) { const px = q * hw, u = (q + 1) / 2, py = 2 * u * (1 - u) * uy, n = [q * .55, 1], l = Math.hypot(...n), s = w * .115 * L; ctx.beginPath(); ctx.moveTo(px, py + w * .015); ctx.lineTo(px + n[0] / l * s, py + n[1] / l * s); ctx.stroke(); } } ctx.restore();
}

// ---------------------------------------------------------------- soft light round drawn lines. fn(g) paints plain amber shapes in film coordinates; they are blurred on a small sheet and added as light
const GL = {}; export function glow(ctx, fn, o = {}) { // o { r: radius px (14), a, op: 'screen' | 'lighter' }
  const a = o.a ?? 1; if (a <= 0) return; GL.a ??= createCanvas(480, 270); GL.b ??= createCanvas(480, 270); const g = GL.a.getContext('2d'), b = GL.b.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, 480, 270); g.setTransform(.25, 0, 0, .25, 0, 0); fn(g);
  b.setTransform(1, 0, 0, 1, 0, 0); b.clearRect(0, 0, 480, 270); b.filter = `blur(${Math.max(.6, (o.r ?? 14) / 4)}px)`; b.drawImage(GL.a, 0, 0); b.filter = 'none'; ctx.save(); ctx.globalAlpha *= Math.min(1, a); ctx.globalCompositeOperation = o.op || 'screen'; ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(GL.b, 0, 0, 1920, 1080); ctx.restore();
}
// ---------------------------------------------------------------- the thread between a robot and the human who steers it: a fine line of light, never an arrow, never a cable
// thread(ctx, S, pts, { u0, u1: visible stretch 0..1, n, r: half width in metres, min/max px, a, col, spark: 0..1 position | null, sr: spark radius px, n0 / n1: light knot at the start / end (px), occ: test against the last render (default true) })
export function thread(ctx, S, pts, o = {}) {
  const n = o.n ?? 90, u0 = o.u0 ?? 0, u1 = o.u1 ?? 1, a = o.a ?? 1; if (u1 <= u0 || a <= 0) return null; const Q = [], N = pts.length - 1, at = (u) => { const x = clamp(u) * N, i = Math.min(N - 1, Math.floor(x)), f = x - i, p = (k) => pts[Math.max(0, Math.min(N, k))], A = p(i - 1), B = p(i), C = p(i + 1), D = p(i + 2); return B.map((_, k) => .5 * (2 * B[k] + (C[k] - A[k]) * f + (2 * A[k] - 5 * B[k] + 4 * C[k] - D[k]) * f * f + (3 * B[k] - A[k] - 3 * C[k] + D[k]) * f * f * f)); };
  for (let i = 0; i <= n; i++) { const u = lerp(u0, u1, i / n), p = at(u), q = S.project(p); Q.push(q && (o.occ === false || S.seen(p, o.tol ?? .06)) ? [q[0], q[1], clamp((o.r ?? .004) * q[2], o.min ?? 1.3, o.max ?? 6), u] : null); }
  const col = o.col || AMBER, runs = []; let run = []; for (const q of [...Q, null]) { if (q) run.push(q); else { if (run.length > 1) runs.push(run); run = []; } }
  const caps = (g, L, k) => { for (const q of [L[0], L[L.length - 1]]) { g.beginPath(); g.arc(q[0], q[1], q[2] * k, 0, 7); g.fill(); } }, nodes = (g, k) => { for (const [e, q] of [[o.n0, Q[0]], [o.n1, u1 >= .999 ? Q[Q.length - 1] : null]]) if (e > 0 && q) { g.beginPath(); g.arc(q[0], q[1], e * k, 0, 7); g.fill(); } };
  if (runs.length) { glow(ctx, (g) => { for (const L of runs) ribbon(g, L, 2.6, col); g.fillStyle = col; nodes(g, 1.5); }, { r: 26, a: .50 * a }); glow(ctx, (g) => { for (const L of runs) ribbon(g, L, 1.9, col); g.fillStyle = col; nodes(g, 1.2); }, { r: 8, a: .75 * a }); }
  ctx.save(); ctx.globalAlpha *= a; for (const L of runs) { ribbon(ctx, L, 1, o.core || '#ffdc9e'); caps(ctx, L, 1); } ctx.fillStyle = o.core || '#ffe6b4'; nodes(ctx, 1);
  if (o.spark != null) { const p = at(o.spark), q = S.project(p); if (q && (o.occ === false || S.seen(p, o.tol ?? .06))) spark(ctx, q[0], q[1], o.sr ?? clamp(.03 * q[2], 9, 60), 1, col); } ctx.restore(); return at;
}
export function ribbon(ctx, P, k, fill) { const L = [], R = []; for (let i = 0; i < P.length; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l * P[i][2] * k, ny = (b[0] - a[0]) / l * P[i][2] * k; L.push([P[i][0] + nx, P[i][1] + ny]); R.push([P[i][0] - nx, P[i][1] - ny]); } ctx.fillStyle = fill; ctx.beginPath(); L.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); for (let i = R.length - 1; i >= 0; i--) ctx.lineTo(R[i][0], R[i][1]); ctx.closePath(); ctx.fill(); }
export function spark(ctx, x, y, r, a = 1, col = AMBER) { if (a <= 0 || r <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= a; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, '#fff6df'); g.addColorStop(.16, '#ffe2ab'); g.addColorStop(.34, hexA(col, .55)); g.addColorStop(.65, hexA(col, .14)); g.addColorStop(1, hexA(col, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); }
// ---------------------------------------------------------------- human skin, your yellow sleeve, a wall socket
export const SKIN = { col: '#c08d78', stip: .35, wrap: .3, rim: '#ffb98a', rimI: .28 }, COAT = { col: '#f2b632', stip: .4, wrap: .25 };
// a human hand with its sleeve. H = wrist frame as in hand(); len = sleeve length towards the elbow; dir = world direction of the forearm (default straight behind the hand)
export function humanHand(S, H, o = {}) { const k = o.k ?? 1, r = hand(S, H, { side: o.side ?? 1, curl: o.curl ?? .1, spread: o.spread ?? .4, skin: o.skin || SKIN, blend: o.blend, even: o.even, k }); const w0 = H.p([0, -.035 * k, 0]), d = o.dir || V.mul(H.y, -1), m = M.along(w0, d, H.z), c = o.sleeve || COAT, L = (o.len ?? .3) * k; if (o.sleeve !== null) { S.loft(m, { L, r: [[.040 * k, .034 * k], [.049 * k, .042 * k], [.056 * k, .050 * k], [.062 * k, .057 * k], [.068 * k, .064 * k]], round: .008 * k, folds: { a: .05, ph: 1.3, y0: .02 * k, y1: L } }, c, {}); S.loft(m.t(0, -.020 * k, 0), { L: .040 * k, r: [[.043 * k, .037 * k], [.045 * k, .039 * k]], round: .008 * k }, c); } return r; }
export function outlet(S, m, k = 1) { const P = { col: '#cdd7ee', stip: .25 }, D = { col: '#141b46', stip: 0, amb: .7 }; S.rbox(m.t(0, 0, .003 * k), [.037 * k, .060 * k, .004 * k], .0035 * k, P); for (const s of [-1, 1]) { const q = m.t(0, s * .0215 * k, .007 * k); S.rbox(q, [.0175 * k, .0148 * k, .0022 * k], .002 * k, { col: '#dfe6f6', stip: .2 }); for (const e of [-1, 1]) S.box(q.t(e * .0068 * k, .0032 * k, .0019 * k), [.0014 * k, .0046 * k, .0008 * k], D); S.cyl(q.t(0, -.0078 * k, .0019 * k).rx(90), .0028 * k, .0008 * k, D, .0004); } S.cyl(m.t(0, 0, .0072 * k).rx(90), .0022 * k, .0008 * k, METAL, .0004); }

// ---------------------------------------------------------------- a wall opens round the thread: the cut layers of a real wall. m = hole centre on the back of the visible front face, z towards the viewer
export const WALLCUT = [{ d: .03, k: .985, mat: { col: '#a9b3cf', stip: .3 } }, { d: .13, k: .93, mat: { col: '#8a7fb4', stip: .4, pat: { k: 'stripes', per: .068, duty: .16, col: '#4a4585' } } }, { d: .10, k: 1.0, mat: { col: '#c9b98f', stip: .5 } }, { d: .10, k: .90, mat: { col: '#7f78b0', stip: .4, pat: { k: 'stripes', per: .068, duty: .16, ph: .4, col: '#4a4585' } } }, { d: .03, k: .96, mat: { col: '#5f6ba6', stip: .3 } }];
export function wallHole(S, m, r, layers, o = {}) { let z = 0; for (const L of layers) { const q = m.t(0, 0, z - L.d / 2), R = r + .30 * (o.k ?? 1); S.group(0, () => { S.rbox(q, [R, R, L.d / 2], .003, L.mat); S.sub(() => S.cyl(q.rx(90), r * L.k, L.d, L.mat, .001)); }); z -= L.d; } return -z; }

// ---------------------------------------------------------------- a reporter's microphone without a logo: m = centre of the foam ball, handle runs along -y of m. Returns the grip frame for humanHand()
export function mic(S, m, k = 1) { S.sph(m.o, .034 * k, { col: '#26316f', stip: .55, wrap: .3, rim: '#8fa4f0', rimI: .5 }); S.cyl(m.t(0, -.040 * k, 0), .021 * k, .012 * k, METAL, .003 * k); S.rbox(m.t(0, -.066 * k, 0), [.027 * k, .024 * k, .027 * k], .004 * k, { col: '#dfe6f6', stip: .3 }); S.cap(m.p([0, -.092 * k, 0]), m.p([0, -.265 * k, 0]), .0135 * k, .0115 * k, { col: '#1d2657', stip: .4, rim: '#8fa4f0', rimI: .5 }); return m.t(0, -.150 * k, 0); }

// ---------------------------------------------------------------- a second picture on its own sheet: const d = layer(ctx); draw(d, …); unlayer(ctx, d, alpha). One sheet at a time per name
const SHEETS = new Map(); export function layer(ctx, name = 'a') { const { width: w, height: h } = ctx.canvas, key = name + w; let d = SHEETS.get(key); if (!d) SHEETS.set(key, d = createCanvas(w, h).getContext('2d')); const m = ctx.getTransform(); d.setTransform(1, 0, 0, 1, 0, 0); d.globalAlpha = 1; d.globalCompositeOperation = 'source-over'; d.clearRect(0, 0, w, h); d.setTransform(m.a, m.b, m.c, m.d, m.e, m.f); return d; }
export function unlayer(ctx, d, a = 1, m) { // m { x, y, r, s }: only inside a circle whose edge is s px soft (default .65 r): a light that opens the next picture
  if (m) { const k = d.canvas.width / 1920, g = d.createRadialGradient(m.x * k, m.y * k, Math.max(0, m.r - (m.s ?? m.r * .65)) * k, m.x * k, m.y * k, m.r * k); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.5, 'rgba(0,0,0,.62)'); g.addColorStop(1, 'rgba(0,0,0,0)'); d.save(); d.setTransform(1, 0, 0, 1, 0, 0); d.globalAlpha = 1; d.globalCompositeOperation = 'destination-in'; d.fillStyle = g; d.fillRect(0, 0, d.canvas.width, d.canvas.height); d.restore(); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(d.canvas, 0, 0); ctx.restore(); }

// ---------------------------------------------------------------- type: call inside h.over(). p = reveal 0..1, a = alpha
// type that drifts slowly: drawn live, glyphs sit on whole rows and quarter columns of pixels and creep in steps. This is type() from a picture made once at double size, so it glides. Same arguments; if the size changes over time, give px (the size of the picture) once and for all.
const PICS = new Map();
export function glideType(ctx, str, x, y, o = {}) {
  const size = o.size ?? 40, p = o.p ?? 1, a = o.a ?? 1; if (p <= 0 || a <= 0) return; const px = o.px ?? Math.ceil(size * 2), key = [str, px, o.font, o.w, o.track, o.col].join('|'); let P = PICS.get(key);
  if (!P) { const w = width(ctx, str, { ...o, size: px }), c = createCanvas(Math.ceil(w + px), Math.ceil(px * 1.5)); type(c.getContext('2d'), str, px * .4, px * 1.1, { ...o, size: px, p: 1, a: 1, align: 'left' }); PICS.set(key, P = { c, w }); }
  const k = size / px, dx = o.align === 'center' ? -P.w * k / 2 : o.align === 'right' ? -P.w * k : 0; ctx.save(); if (p < 1) { ctx.beginPath(); ctx.rect(-4000, y - size * 1.02, 9000, size * 1.32); ctx.clip(); }
  ctx.globalAlpha *= a * Math.min(1, p * 3); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(P.c, x + dx - px * .4 * k, y + (1 - p) * size * 1.15 - px * 1.1 * k, P.c.width * k, P.c.height * k); ctx.restore();
}
export function label(ctx, str, x, y, o = {}) {
  const p = o.p ?? 1, a = o.a ?? 1, size = o.size ?? 66; if (p <= 0 || a <= 0) return;
  if (o.from) { const [fx, fy] = o.from, tx = x - 26, ty = y - size * .3; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(lerp(fx, tx, p), lerp(fy, ty, p)); ctx.stroke(); ctx.restore(); }
  type(ctx, str, x, y, { size, w: 600, track: .09, col: o.col || '#f3efe2', align: o.align, p, a }); if (o.sub) type(ctx, o.sub, x, y + size * .72, { size: Math.max(30, size * .5), w: 500, track: .01, col: '#c9cdf0', align: o.align, p, a });
}
export function source(ctx, str, o = {}) { type(ctx, str, o.x ?? 96, o.y ?? 868, { size: o.size ?? 30, w: 500, track: .005, col: o.col || '#c9cdf0', align: o.align, p: o.p ?? 1, a: o.a ?? 1 }); }

// ---------------------------------------------------------------- camera: stations and the way between them (van Wijk & Nuij: the picture speed stays even, so no part of a move becomes a whip)
export const even = (u, a = .24, b = .34) => { const x = clamp(u), P = 1 / (1 - (a + b) / 2), r = (q) => q ** 3 - q ** 4 / 2; return x < a ? P * a * r(x / a) : b > 0 && x > 1 - b ? 1 - P * b * r((1 - x) / b) : P * (x - a / 2); };
const TANW = (fov) => 2 * Math.tan(fov * Math.PI / 360) * 16 / 9;                     // visible width per metre of distance
export function station(cam, o = {}) { const z = o.z ?? -1.2, v = V.sub(cam.look, cam.pos), k = (z - cam.pos[2]) / v[2], c = V.add(cam.pos, V.mul(v, k)), n = Math.hypot(...V.sub(cam.pos, c)); return { c, w: n * TANW(cam.fov) * (o.wider ?? 1), fov: cam.fov, d: V.mul(V.sub(cam.pos, c), 1 / n), L: Math.hypot(...v) }; }
export const camOf = (q) => { const n = q.w / TANW(q.fov), pos = V.add(q.c, V.mul(q.d, n)); return { pos, look: V.sub(pos, V.mul(q.d, q.L ?? n + 3)), fov: q.fov }; };
export function glide(a, b, u, rho = 1.5) {
  const D = Math.hypot(...V.sub(b.c, a.c)), w0 = a.w, w1 = b.w, r2 = rho * rho; let w, f; if (D < 1e-4) { w = w0 * (w1 / w0) ** u; f = u; } else { const b0 = (w1 * w1 - w0 * w0 + r2 * r2 * D * D) / (2 * w0 * r2 * D), b1 = (w1 * w1 - w0 * w0 - r2 * r2 * D * D) / (2 * w1 * r2 * D), r0 = Math.log(-b0 + Math.sqrt(b0 * b0 + 1)), r1 = Math.log(-b1 + Math.sqrt(b1 * b1 + 1)), S0 = (r1 - r0) / rho, s = u * S0; w = w0 * Math.cosh(r0) / Math.cosh(rho * s + r0); f = w0 / r2 * (Math.cosh(r0) * Math.tanh(rho * s + r0) - Math.sinh(r0)) / D; }
  const fov = 2 * Math.atan(Math.exp(lerp(Math.log(Math.tan(a.fov * Math.PI / 360)), Math.log(Math.tan(b.fov * Math.PI / 360)), u))) * 180 / Math.PI; return camOf({ c: V.mix(a.c, b.c, f), w, fov, d: V.norm(V.mix(a.d, b.d, u)), L: lerp(a.L, b.L, u) });
}
