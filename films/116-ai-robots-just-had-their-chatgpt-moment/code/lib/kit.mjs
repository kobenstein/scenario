// Film 116 kit, part 1 (drawn for this film only): the kitchen robot, you in the yellow raincoat, plain people, your hand, the robot
// gripper, the mind disc, kitchen props and small icons. Flat editorial shapes, one hard shadow plane, palette only (no red).
import { C, rgba, mix, clamp, sm, prng, glow, addGlow, pool, rr, poly, circle, fillC, capsule, line, text, cap, serif, withA, at, mixHex } from '../engine.mjs';

const fk = (x, y, ang, len) => [x + Math.sin(ang) * len, y + Math.cos(ang) * len];   // angle 0 = straight down, + = forward (+x)

// ================= the kitchen robot (cream, apron panel, ONE round cyan eye-light) =================
// origin = ground between the feet, s = 1 → about 640 px tall. p.face 1 = looks right. Angles in rad, 0 = arm hanging down, + = forward.
// p.near / p.far = [shoulder, elbow, wrist] · p.grip / p.gripFar = gripper opening 0..1 · p.legs = [hipN, kneeN, hipF, kneeF] ·
// p.lean · p.head (tilt) · p.eye 0..1 · p.disc 0..1 (cyan disc in the chest) · p.sil = silhouette skin (other makers' humanoids)
export function robot(ctx, x, y, s, p = {}) {
  const f = p.face ?? 1, sil = !!p.sil, A = p.alpha ?? 1;
  const out = {};
  if (A <= 0) return out;
  const col = sil ? { b: C.sil, sh: C.silDk, dk: '#141238', ap: C.silLt, aps: C.sil, j: '#100f2c', rim: rgba(C.cream, .55) } :
    { b: C.robo, sh: C.roboSh, dk: C.roboDk, ap: C.apron, aps: C.apronSh, j: C.joint, rim: null };
  ctx.save(); ctx.globalAlpha *= A; ctx.translate(x, y); ctx.scale(s * f, s);
  const lean = p.lean ?? 0, [hN, kN, hF, kF] = p.legs ?? [0, 0, 0, 0];
  // shadow on the ground
  if (!p.noShadow) { ctx.save(); ctx.scale(1, .16); ctx.fillStyle = rgba(C.ink, .45); circle(ctx, 0, 0, 120); ctx.fill(); ctx.restore(); }
  const leg = (sx, hip, knee, shade) => {
    const [kx, ky] = fk(sx, -300, hip, 140), [ax, ay] = fk(kx, ky, hip - Math.max(0, knee), 132);
    ctx.fillStyle = shade ? col.sh : col.b; capsule(ctx, sx, -300, kx, ky, 25); ctx.fill(); capsule(ctx, kx, ky, ax, ay, 21); ctx.fill();
    ctx.fillStyle = col.j; circle(ctx, kx, ky, shade ? 11 : 14); ctx.fill(); if (!sil && !shade) { ctx.strokeStyle = rgba(C.cyan, .7); ctx.lineWidth = 2.5; circle(ctx, kx, ky, 8); ctx.stroke(); }
    ctx.fillStyle = shade ? col.dk : col.sh; rr(ctx, ax - 26, ay - 6, 74, 30, 12); ctx.fill();
  };
  leg(-30, hF, kF, true);
  ctx.rotate(lean);
  // far arm (behind the torso)
  const arm = (sx, sy, [a1, a2, a3], open, shade) => {
    const [ex, ey] = fk(sx, sy, a1, 146), [wx, wy] = fk(ex, ey, a1 + a2, 134);
    ctx.fillStyle = shade ? col.sh : col.b; capsule(ctx, sx, sy, ex, ey, 20); ctx.fill(); capsule(ctx, ex, ey, wx, wy, 17); ctx.fill();
    if (!shade && !sil) { ctx.fillStyle = rgba('#fff8e6', .35); capsule(ctx, sx - 6, sy, ex - 6, ey, 6); ctx.fill(); }
    ctx.fillStyle = col.j; circle(ctx, ex, ey, 14); ctx.fill(); circle(ctx, sx, sy, 22); ctx.fill();
    if (!sil) { ctx.strokeStyle = rgba(C.cyan, .75); ctx.lineWidth = 2.5; circle(ctx, ex, ey, 9); ctx.stroke(); }
    gripperLocal(ctx, wx, wy, a1 + a2 + (a3 || 0), open, shade, col, sil);
    return [wx, wy, a1 + a2 + (a3 || 0)];
  };
  const fh = arm(-78, -500, p.far ?? [.1, .15, 0], p.gripFar ?? .3, true);
  // pelvis, near leg
  ctx.rotate(-lean); leg(28, hN, kN, false); ctx.rotate(lean);
  ctx.fillStyle = col.sh; rr(ctx, -60, -335, 120, 52, 18); ctx.fill();
  // torso: trapezoid, light from the front-top, shadow plane on the back side
  poly(ctx, [[-86, -530], [86, -530], [62, -320], [-62, -320]]); ctx.fillStyle = col.b; ctx.fill();
  poly(ctx, [[-86, -530], [-34, -530], [-30, -320], [-62, -320]]); ctx.fillStyle = col.sh; ctx.fill();
  if (sil) { ctx.strokeStyle = col.rim; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(86, -530); ctx.lineTo(62, -320); ctx.stroke(); }
  // apron panel (thumbnail A): chest to mid thigh
  if (p.apron !== false) {
    poly(ctx, [[-30, -488], [58, -488], [70, -228], [-30, -228]]); ctx.fillStyle = col.ap; ctx.fill();
    poly(ctx, [[-30, -488], [-6, -488], [-4, -228], [-30, -228]]); ctx.fillStyle = col.aps; ctx.fill();
    if (!sil) { line(ctx, 2, -300, 52, -300, rgba(C.apronSh, .9), 3); line(ctx, -30, -488, -70, -520, rgba(C.apronSh, .8), 3); line(ctx, 58, -488, 70, -522, rgba(C.apronSh, .8), 3); }
  }
  if (p.disc > 0) { const d = p.disc; addGlow(ctx, 22, -430, 90 * d, .55 * d); fillC(ctx, 22, -430, 26, mixHex(C.cyanDeep, C.cyan, d)); fillC(ctx, 22, -430, 13, rgba(C.cyanWhite, d)); out.disc = true; }
  // neck + head (tilt), visor with ONE round eye
  ctx.fillStyle = col.j; rr(ctx, -15, -572, 30, 50, 8); ctx.fill();
  ctx.save(); ctx.translate(0, -568); ctx.rotate(p.head ?? 0);
  rr(ctx, -54, -100, 108, 96, 42); ctx.fillStyle = col.b; ctx.fill();
  ctx.save(); rr(ctx, -54, -100, 108, 96, 42); ctx.clip(); ctx.fillStyle = col.sh; ctx.fillRect(-60, -104, 40, 104); ctx.restore();
  rr(ctx, -6, -76, 62, 44, 20); ctx.fillStyle = sil ? '#0d0c26' : '#16153a'; ctx.fill();
  const ey = (p.eye ?? 1) * (p.blink ? 1 - p.blink : 1);
  if (ey > 0) { addGlow(ctx, 30, -54, 58, .5 * ey); fillC(ctx, 30, -54, 11, rgba(C.cyanWhite, Math.min(1, .3 + ey))); }
  if (sil) { ctx.strokeStyle = col.rim; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(10, -52, 46, -1.2, .4); ctx.stroke(); }
  ctx.restore();
  // near arm (in front)
  const nh = arm(70, -500, p.near ?? [.1, .2, 0], p.grip ?? .3, false);
  ctx.restore();
  // world position of the hands (for objects held)
  const toW = ([hx, hy, ang]) => { const c = Math.cos(lean), sn = Math.sin(lean), rx = hx * c - hy * sn, ry = hx * sn + hy * c; return { x: x + rx * s * f, y: y + ry * s, ang: (ang + 0) * f }; };
  out.hand = toW(nh); out.farHand = toW(fh); out.head = { x: x + 30 * s * f, y: y - 620 * s }; out.chest = { x: x + 22 * s * f, y: y - 430 * s };
  return out;
}
// three-finger gripper in robot-local coordinates at the wrist, pointing along angle ang (0 = down)
function gripperLocal(ctx, wx, wy, ang, open, shade, col, sil) {
  ctx.save(); ctx.translate(wx, wy); ctx.rotate(-ang);
  ctx.fillStyle = shade ? col.sh : col.b; rr(ctx, -20, -4, 40, 34, 9); ctx.fill();
  const o = .25 + clamp(open) * .7;
  for (const [sx, dir, len] of [[-12, -1, 44], [12, 1, 44], [2, 1, 38]]) {
    ctx.save(); ctx.translate(sx, 28); ctx.rotate(dir * o * .9);
    ctx.fillStyle = shade ? col.dk : col.sh; rr(ctx, -6, 0, 12, len * .55, 5); ctx.fill();
    ctx.translate(0, len * .55); ctx.rotate(-dir * o * 1.1); rr(ctx, -5, 0, 10, len * .5, 5); ctx.fill();
    ctx.restore();
  }
  if (!sil) { ctx.fillStyle = rgba(C.cyan, shade ? .4 : .85); circle(ctx, 0, 14, 4); ctx.fill(); }
  ctx.restore();
}

// ================= you: small, faceless, yellow raincoat with hood =================
// origin = ground, s = 1 → 150 px. p.pose: stand | walk | look | sit | reach | shrug | back | carry | type ; p.ph walk phase (rad); p.face ±1
export function you(ctx, x, y, s, p = {}) {
  const f = p.face ?? 1, pose = p.pose || 'stand', ph = p.ph ?? 0, A = p.alpha ?? 1;
  if (A <= 0) return;
  ctx.save(); ctx.globalAlpha *= A; ctx.translate(x, y); ctx.scale(s * f, s);
  if (!p.noShadow) { ctx.save(); ctx.scale(1, .2); fillC(ctx, 0, 0, 30, rgba(C.ink, .4)); ctx.restore(); }
  const sit = pose === 'sit', walk = pose === 'walk', bob = walk ? Math.abs(Math.sin(ph)) * 3 : 0;
  ctx.translate(0, -bob + (sit ? 30 : 0));
  const legC = '#22204a';
  if (sit) { ctx.fillStyle = legC; capsule(ctx, -6, -50, 26, -48, 7); ctx.fill(); capsule(ctx, 26, -48, 28, -14 - 30 + 30, 6); ctx.fill(); capsule(ctx, 4, -50, 34, -46, 7); ctx.fill(); capsule(ctx, 34, -46, 36, -16, 6); ctx.fill(); }
  else {
    const sw = walk ? Math.sin(ph) * .42 : 0;
    for (const [sx, a] of [[-7, -sw], [7, sw]]) { const [kx, ky] = fk(sx, -48, a, 24), [ax, ay] = fk(kx, ky, a * .6 - (walk ? .15 : 0), 22); ctx.fillStyle = legC; capsule(ctx, sx, -48, kx, ky, 6.5); ctx.fill(); capsule(ctx, kx, ky, ax, ay, 6); ctx.fill(); ctx.fillStyle = '#141235'; rr(ctx, ax - 6, ay - 4, 16, 8, 3); ctx.fill(); }
  }
  // coat (A-line), back side shaded
  const sh = pose === 'shrug' ? -5 : 0;
  poly(ctx, [[-15, -104 + sh], [15, -104 + sh], [sit ? 24 : 27, sit ? -46 : -40], [sit ? -24 : -27, sit ? -46 : -40]]); ctx.fillStyle = C.coat; ctx.fill();
  poly(ctx, [[-15, -104 + sh], [-4, -104 + sh], [-8, sit ? -46 : -40], [sit ? -24 : -27, sit ? -46 : -40]]); ctx.fillStyle = C.coatSh; ctx.fill();
  line(ctx, 4, -96, 6, -46, rgba(C.coatSh, .8), 1.6);
  // arms
  const arm = (sx, a1, a2, back) => { const [ex, ey] = fk(sx, -98 + sh, a1, 24), [hx, hy] = fk(ex, ey, a1 + a2, 22); ctx.fillStyle = back ? C.coatSh : C.coat; capsule(ctx, sx, -98 + sh, ex, ey, 6.5); ctx.fill(); capsule(ctx, ex, ey, hx, hy, 6); ctx.fill(); fillC(ctx, hx, hy, 4.6, C.amber); return [hx, hy]; };
  const sw = walk ? Math.sin(ph) * .5 : 0;
  const P = {
    stand: [[.12, .05], [-.1, .05]], walk: [[sw, .2], [-sw, .2]], look: [[.12, .05], [-.12, .05]], sit: [[.6, .6], [.4, .7]],
    reach: [[2.7, .1], [-.15, .1]], shrug: [[.9, -1.6], [-.9, 1.6]], back: [[.1, .05], [-.1, .05]], carry: [[1.0, .6], [.9, .7]], type: [[1.1, .5], [1.0, .55]], point: [[1.7, 0], [-.1, .1]],
  }[pose] || [[.1, .05], [-.1, .05]];
  if (p.arms) P.splice(0, 2, ...p.arms);
  const hb = arm(-12, P[1][0], P[1][1], true);
  // hood: rounded with a soft point at the back; face opening is a dark oval (no features)
  const tilt = (p.look ?? (pose === 'look' ? -.35 : 0));
  ctx.save(); ctx.translate(0, -118 + sh); ctx.rotate(tilt);
  poly(ctx, [[-19, 2], [-21, -12], [-14, -26], [-2, -31], [10, -27], [19, -14], [19, 4], [10, 12], [-12, 12]]); ctx.fillStyle = C.coat; ctx.fill();
  poly(ctx, [[-19, 2], [-21, -12], [-14, -26], [-8, -28], [-10, 10], [-12, 12]]); ctx.fillStyle = C.coatSh; ctx.fill();
  if (pose !== 'back') { ctx.save(); ctx.translate(7, -4); ctx.scale(1, 1.15); fillC(ctx, 0, 0, 9.5, '#191736'); ctx.restore(); }
  ctx.restore();
  const hf = arm(12, P[0][0], P[0][1], false);
  ctx.restore();
  return { hand: { x: x + hf[0] * s * f, y: y + (hf[1] - bob) * s }, head: { x, y: y - 125 * s } };
}

// ================= plain people (silhouettes, never yellow) =================
// p.pose: stand | walk | work | sit | operate | carry | wave ; p.col
export function person(ctx, x, y, s, p = {}) {
  const f = p.face ?? 1, pose = p.pose || 'stand', ph = p.ph ?? 0, col = p.col || C.sil, A = p.alpha ?? 1;
  if (A <= 0) return;
  ctx.save(); ctx.globalAlpha *= A; ctx.translate(x, y); ctx.scale(s * f, s);
  if (!p.noShadow) { ctx.save(); ctx.scale(1, .2); fillC(ctx, 0, 0, 34, rgba(C.ink, .35)); ctx.restore(); }
  const walk = pose === 'walk', sit = pose === 'sit', sw = walk ? Math.sin(ph) * .42 : 0, bob = walk ? Math.abs(Math.sin(ph)) * 3 : 0;
  ctx.translate(0, -bob + (sit ? 34 : 0));
  ctx.fillStyle = col;
  if (sit) { capsule(ctx, -4, -60, 30, -58, 9); ctx.fill(); capsule(ctx, 30, -58, 32, -22, 8); ctx.fill(); }
  else for (const [sx, a] of [[-8, -sw], [8, sw]]) { const [kx, ky] = fk(sx, -60, a, 30), [ax, ay] = fk(kx, ky, a * .6, 28); capsule(ctx, sx, -60, kx, ky, 8); ctx.fill(); capsule(ctx, kx, ky, ax, ay, 7); ctx.fill(); }
  poly(ctx, [[-20, -128], [20, -128], [17, -56], [-17, -56]]); ctx.fill();
  const P = { stand: [[.1, .05], [-.1, .05]], walk: [[sw, .2], [-sw, .2]], work: [[1.2, .4], [1.0, .5]], sit: [[.7, .6], [.5, .7]], operate: [[1.3, .3], [1.1, .4]], carry: [[1.1, .6], [1.0, .6]], wave: [[2.6, .3], [-.1, .1]], point: [[1.6, 0], [-.1, .1]] }[pose] || [[.1, .05], [-.1, .05]];
  if (p.arms) P.splice(0, 2, ...p.arms);
  let hand = null;
  for (const [sx, [a1, a2]] of [[-15, P[1]], [15, P[0]]]) { const [ex, ey] = fk(sx, -122, a1, 30), [hx, hy] = fk(ex, ey, a1 + a2, 28); capsule(ctx, sx, -122, ex, ey, 7.5); ctx.fill(); capsule(ctx, ex, ey, hx, hy, 7); ctx.fill(); hand = [hx, hy]; }
  circle(ctx, 2, -146, 17); ctx.fill();
  if (p.rim !== false) { ctx.strokeStyle = rgba(p.rimCol || C.cream, .35); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(2, -146, 17, -1.3, .6); ctx.stroke(); ctx.beginPath(); ctx.moveTo(20, -126); ctx.lineTo(17, -60); ctx.stroke(); }
  if (p.hat === 'chef') { ctx.fillStyle = C.cream; rr(ctx, -14, -186, 32, 28, 10); ctx.fill(); rr(ctx, -12, -166, 28, 8, 3); ctx.fill(); }
  if (p.hat === 'hard') { ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(2, -152, 19, Math.PI, 0); ctx.fill(); rr(ctx, -22, -154, 48, 6, 3); ctx.fill(); }
  ctx.restore();
  return { hand: { x: x + hand[0] * s * f, y: y + (hand[1] - bob + (sit ? 34 : 0)) * s }, head: { x: x + 2 * s * f, y: y - 146 * s } };
}

// ================= your hand (amber, in a yellow sleeve) – front view gripping a horizontal bar =================
// (x, y) = centre of the bar it grips; s = 1 → hand about 230 px wide. p.curl 0 open .. 1 closed around the bar; p.rot; p.sleeve
export function handGrip(ctx, x, y, s, p = {}) {
  const curl = clamp(p.curl ?? 1), A = p.alpha ?? 1, bw = p.barW ?? 0; if (A <= 0) return;
  ctx.save(); ctx.globalAlpha *= A; ctx.translate(x, y); ctx.rotate(p.rot ?? 0); ctx.scale(s * (p.flip ? -1 : 1), s);
  const lift = (1 - curl) * -46;   // open hand hovers above the bar
  // sleeve from the upper right, with cuff
  if (p.sleeve !== false) {
    poly(ctx, [[96, -176 + lift], [292, -420], [400, -330], [178, -112 + lift]]); ctx.fillStyle = p.sleeveCol || C.coat; ctx.fill();
    poly(ctx, [[96, -176 + lift], [292, -420], [312, -404], [116, -160 + lift]]); ctx.fillStyle = C.coatLt; ctx.fill();
    poly(ctx, [[178, -112 + lift], [400, -330], [400, -300], [190, -92 + lift]]); ctx.fillStyle = C.coatSh; ctx.fill();
    poly(ctx, [[84, -186 + lift], [118, -214 + lift], [200, -118 + lift], [168, -90 + lift]]); ctx.fillStyle = C.coatSh; ctx.fill();
  }
  ctx.translate(0, lift);
  // thumb (behind/under the bar, left)
  ctx.fillStyle = C.amberDk; capsule(ctx, -64, -86, mix(-104, -96, curl), mix(-30, -8, curl), 19); ctx.fill(); capsule(ctx, mix(-104, -96, curl), mix(-30, -8, curl), mix(-110, -74, curl), mix(10, 28, curl), 16); ctx.fill();
  // back of the hand
  ctx.beginPath(); ctx.moveTo(-84, -64); ctx.quadraticCurveTo(-92, -128, -30, -170); ctx.lineTo(100, -196); ctx.quadraticCurveTo(170, -150, 150, -104); ctx.lineTo(78, -56); ctx.closePath(); ctx.fillStyle = C.amber; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-74, -96); ctx.quadraticCurveTo(-60, -150, -20, -164); ctx.lineTo(60, -180); ctx.quadraticCurveTo(0, -150, -60, -84); ctx.closePath(); ctx.fillStyle = rgba(C.amberLt, .5); ctx.fill();
  // tendons
  for (const [x0, x1] of [[-48, 10], [-12, 40], [24, 70], [58, 100]]) line(ctx, x0, -70, x1, -150, rgba(C.amberDk, .35), 3);
  // four fingers hooked over the bar: knuckle → bar
  const ks = [[-64, -62, 31], [-26, -60, 33], [12, -58, 32], [50, -55, 28]];
  ks.forEach(([kx, ky, w], i) => {
    const ty = mix(-20, 4, curl) + (i === 3 ? -6 : 0), tx = kx + mix(-6, 4, curl);
    ctx.fillStyle = i % 2 ? C.amber : mixHex(C.amber, C.amberDk, .18); capsule(ctx, kx + w / 2, ky, tx + w / 2, ty, w / 2); ctx.fill();
    fillC(ctx, kx + w / 2, ky + 2, w / 2 - 2, rgba(C.amberLt, .35));
    line(ctx, tx + 6, mix(ky, ty, .55), tx + w - 6, mix(ky, ty, .55), rgba(C.amberDeep, .4), 2.5);
  });
  ctx.translate(0, -lift);
  if (bw > 0) { ctx.fillStyle = C.gold; rr(ctx, -bw / 2, -10, bw, 20, 10); ctx.fill(); ctx.fillStyle = rgba(C.goldCore, .6); rr(ctx, -bw / 2 + 8, -8, bw - 16, 5, 3); ctx.fill(); }
  ctx.restore();
}
// robot gripper, same framing as handGrip (front view on a bar); p.close 0..1
export function gripperGrip(ctx, x, y, s, p = {}) {
  const cl = clamp(p.close ?? 1), A = p.alpha ?? 1; if (A <= 0) return;
  ctx.save(); ctx.globalAlpha *= A; ctx.translate(x, y); ctx.rotate(p.rot ?? 0); ctx.scale(s * (p.flip ? -1 : 1), s);
  // forearm from upper right
  poly(ctx, [[40, -120], [300, -360], [380, -290], [120, -50]]); ctx.fillStyle = C.robo; ctx.fill();
  poly(ctx, [[120, -50], [380, -290], [380, -264], [130, -30]]); ctx.fillStyle = C.roboSh; ctx.fill();
  fillC(ctx, 90, -96, 34, C.joint); ctx.strokeStyle = rgba(C.cyan, .8); ctx.lineWidth = 4; circle(ctx, 90, -96, 20); ctx.stroke();
  // palm block
  rr(ctx, -80, -120, 170, 84, 22); ctx.fillStyle = C.robo; ctx.fill(); ctx.fillStyle = C.roboSh; rr(ctx, -80, -60, 170, 24, 10); ctx.fill();
  // three segmented fingers over the bar
  [-64, -14, 36].forEach((xx, i) => {
    const len = mix(104, 62, cl);
    ctx.fillStyle = C.roboSh; rr(ctx, xx, -40, 36, len * .55, 10); ctx.fill();
    ctx.fillStyle = C.robo; rr(ctx, xx + 2, -40 + len * .55 - 4, 32, len * .5, 10); ctx.fill();
    fillC(ctx, xx + 18, -40 + len * .55 - 2, 6, C.joint); fillC(ctx, xx + 18, -40 + len * .55 - 2, 3, rgba(C.cyan, .9));
  });
  if (p.barW > 0) { const bw = p.barW; ctx.fillStyle = C.gold; rr(ctx, -bw / 2, -10, bw, 20, 10); ctx.fill(); ctx.fillStyle = rgba(C.goldCore, .6); rr(ctx, -bw / 2 + 8, -8, bw - 16, 5, 3); ctx.fill(); }
  ctx.restore();
}

// ================= the mind: a cyan disc (never a brain) =================
// p.on 0..1 brightness · p.flicker 0..1 · p.ring · p.wedge [a0, a1] missing slice (software) · p.wedgeIn 0..1
export function disc(ctx, x, y, r, p = {}) {
  const on = clamp(p.on ?? 1), A = p.alpha ?? 1; if (A <= 0 || r <= 0) return;
  ctx.save(); ctx.globalAlpha *= A;
  const fl = p.flicker ? 1 - p.flicker * (.5 + .5 * Math.sin((p.t ?? 0) * 31) * Math.sin((p.t ?? 0) * 17.3)) : 1, b = on * fl;
  if (b > 0) addGlow(ctx, x, y, r * 2.6, .45 * b);
  const body = (fill) => { if (p.wedge) { const [a0, a1] = p.wedge; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, a1, a0 + Math.PI * 2); ctx.closePath(); } else circle(ctx, x, y, r); ctx.fillStyle = fill; ctx.fill(); };
  body(mixHex('#1a2a5c', C.cyanDeep, b));
  const g = ctx.createRadialGradient(x - r * .3, y - r * .3, 0, x, y, r); g.addColorStop(0, rgba(C.cyanWhite, .9 * b)); g.addColorStop(.55, rgba(C.cyan, .55 * b)); g.addColorStop(1, rgba(C.cyan, .05 * b));
  body(g);
  if (p.wedge && p.wedgeIn > 0) { const [a0, a1] = p.wedge, k = p.wedgeIn, off = (1 - k) * r * .9, am = (a0 + a1) / 2; ctx.save(); ctx.translate(Math.cos(am) * off, Math.sin(am) * off); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, a0, a1); ctx.closePath(); ctx.fillStyle = rgba(C.cyan, .5 + .5 * k); ctx.fill(); ctx.strokeStyle = rgba(C.cyanWhite, .8); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
  if (p.ring !== false) { ctx.strokeStyle = rgba(C.cyanWhite, .5 + .4 * b); ctx.lineWidth = Math.max(1.5, r * .045); circle(ctx, x, y, r * 1.18); ctx.stroke(); }
  if (p.label) text(ctx, p.label, x, y + r * .24, { size: r * .62, font: 'Inter', weight: 600, color: '#062a3a', align: 'center', alpha: .9 * b + .1 });
  ctx.restore();
}

// ================= backgrounds =================
export function wall(ctx, { top = C.indigo, bottom = C.wall2, floor = 860, floorCol = '#0a0c24', x0 = -1920, x1 = 3840 } = {}) {
  const g = ctx.createLinearGradient(0, -200, 0, floor); g.addColorStop(0, top); g.addColorStop(1, bottom); ctx.fillStyle = g; ctx.fillRect(x0, -1080, x1 - x0, floor + 1080);
  ctx.fillStyle = floorCol; ctx.fillRect(x0, floor, x1 - x0, 2200);
}
export function sky(ctx, t, { top = '#05071c', bottom = '#1c1a4e', stars = 1, seed = 5, x0 = -1920, x1 = 3840, y1 = 1080, dawn = 0 } = {}) {
  const g = ctx.createLinearGradient(0, -300, 0, y1); g.addColorStop(0, top); g.addColorStop(1, bottom); ctx.fillStyle = g; ctx.fillRect(x0, -1080, x1 - x0, y1 + 1080);
  if (dawn > 0) { const h = ctx.createLinearGradient(0, y1 * .35, 0, y1); h.addColorStop(0, rgba(C.violet, 0)); h.addColorStop(1, rgba(C.amber, .45 * dawn)); ctx.fillStyle = h; ctx.fillRect(x0, -1080, x1 - x0, y1 + 1080); }
  if (!stars) return; const r = prng(seed);
  for (let i = 0; i < 140; i++) { const sx = mix(x0, x1, r()), sy = r() * y1 * .7 - 200, m = r(), a = stars * (.2 + .5 * m) * (.75 + .25 * Math.sin(t * (.7 + m) + i)); ctx.fillStyle = rgba(C.cyanWhite, a); ctx.fillRect(sx, sy, m > .92 ? 2.4 : 1.4, m > .92 ? 2.4 : 1.4); }
}
// pendant lamp: cord, shade, warm cone and pool (the hero light of the kitchen)
export function lamp(ctx, x, y, s, t, { on = 1, poolY = null, poolW = 520 } = {}) {
  const sway = Math.sin(t * .9) * .012;
  ctx.save(); ctx.translate(x, y - 420 * s); ctx.rotate(sway);
  line(ctx, 0, -900, 0, 400 * s, '#0a0c22', 3 * s);
  ctx.translate(0, 400 * s);
  poly(ctx, [[-70 * s, 30 * s], [-30 * s, -16 * s], [30 * s, -16 * s], [70 * s, 30 * s]]); ctx.fillStyle = '#1c1b45'; ctx.fill();
  ctx.fillStyle = rgba(C.goldCore, on); ctx.beginPath(); ctx.ellipse(0, 30 * s, 70 * s, 9 * s, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  if (on > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const py = poolY ?? y + 260 * s, g = ctx.createLinearGradient(0, y + 30 * s, 0, py);
    g.addColorStop(0, rgba(C.amber, .2 * on)); g.addColorStop(1, rgba(C.amber, .02 * on));
    poly(ctx, [[x - 66 * s, y + 30 * s], [x + 66 * s, y + 30 * s], [x + poolW / 2, py], [x - poolW / 2, py]]); ctx.fillStyle = g; ctx.fill(); ctx.restore();
    addGlow(ctx, x, y + 30 * s, 160 * s, .5 * on, C.amber, C.goldCore);
    pool(ctx, x, py, poolW * .7, 60, .9 * on);
  }
}
export function steam(ctx, x, y, t, a = 1, { n = 5, h = 160, w = 30, seed = 3 } = {}) {
  if (a <= 0) return; const r = prng(seed);
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const ph = r() * 10, sp = .35 + r() * .25, u = ((t * sp + ph) % 1 + 1) % 1, xx = x + (r() - .5) * w;
    ctx.strokeStyle = rgba(C.cream, a * .28 * Math.sin(Math.PI * u)); ctx.lineWidth = 5 + 5 * u;
    ctx.beginPath(); for (let k = 0; k <= 10; k++) { const v = k / 10, yy = y - (u * h * .7 + v * h * .3), wx = xx + Math.sin(v * 5 + t * 1.3 + ph) * (8 + 18 * u); k ? ctx.lineTo(wx, yy) : ctx.moveTo(wx, yy); } ctx.stroke();
  }
  ctx.restore();
}
// night window with moon and sky
export function windowPane(ctx, x, y, w, h, t, { moon = true, lit = 0, frame = '#0d0f2c' } = {}) {
  ctx.save(); rr(ctx, x, y, w, h, 6); ctx.clip();
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#0a1040'); g.addColorStop(1, '#2a2a6a'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  if (moon) { addGlow(ctx, x + w * .7, y + h * .3, w * .3, .35, C.gold, C.goldCore); fillC(ctx, x + w * .7, y + h * .3, Math.min(w, h) * .09, C.goldCore); }
  const r = prng(Math.round(x + y)); for (let i = 0; i < 18; i++) { ctx.fillStyle = rgba(C.cyanWhite, .25 + .25 * Math.sin(t + i)); ctx.fillRect(x + r() * w, y + r() * h * .6, 1.6, 1.6); }
  if (lit > 0) { ctx.fillStyle = rgba(C.amber, .5 * lit); ctx.fillRect(x, y, w, h); }
  ctx.restore();
  ctx.strokeStyle = frame; ctx.lineWidth = 10; rr(ctx, x, y, w, h, 6); ctx.stroke(); line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 6); line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 6);
}

// ================= kitchen pieces =================
// counter: top edge at y (front), from x0 to x1; depth = visible top surface; cab = cabinet doors below (to floor)
export function counter(ctx, x0, x1, y, { depth = 26, floor = 860, cab = true, col = '#1f2259', top = '#3a3a78', edge = '#6d6aa6', handles = true, light = 0 } = {}) {
  ctx.fillStyle = top; poly(ctx, [[x0 + 14, y - depth], [x1 - 14, y - depth], [x1, y], [x0, y]]); ctx.fill();
  ctx.fillStyle = edge; ctx.fillRect(x0, y - 2, x1 - x0, 12);
  ctx.fillStyle = col; ctx.fillRect(x0, y + 10, x1 - x0, floor - y - 10);
  if (cab) { const n = Math.max(1, Math.round((x1 - x0) / 210)), w = (x1 - x0) / n; for (let i = 0; i < n; i++) { const cx = x0 + i * w; ctx.strokeStyle = rgba('#0b0d2a', .9); ctx.lineWidth = 4; ctx.strokeRect(cx + 10, y + 26, w - 20, floor - y - 44); if (handles) { ctx.fillStyle = C.creamDk; rr(ctx, cx + w / 2 - 34, y + 50, 68, 9, 4); ctx.fill(); } } }
  if (light > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(0, y + 10, 0, y + 120); g.addColorStop(0, rgba(C.cyan, .35 * light)); g.addColorStop(1, rgba(C.cyan, 0)); ctx.fillStyle = g; ctx.fillRect(x0, y + 10, x1 - x0, 110); ctx.restore(); }
}
export function stove(ctx, x, y, t, { flame = 1, w = 200 } = {}) {   // hob on the counter top at y
  ctx.fillStyle = '#121334'; rr(ctx, x - w / 2, y - 20, w, 16, 4); ctx.fill();
  if (flame > 0) for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI, fx = x - 40 + Math.cos(a) * 34, h = 10 + 5 * Math.sin(t * 13 + i * 2.1); ctx.fillStyle = rgba(C.cyan, .8 * flame); ctx.beginPath(); ctx.ellipse(fx, y - 22 - h / 2, 4, h / 2, 0, 0, 7); ctx.fill(); }
  if (flame > 0) addGlow(ctx, x - 40, y - 26, 70, .35 * flame);
}
export function pan(ctx, x, y, s = 1, { rot = 0, food = 0, t = 0 } = {}) {   // x,y = pan centre (side view)
  at(ctx, x, y, s, rot, () => {
    ctx.fillStyle = '#2c2d55'; rr(ctx, 60, -10, 110, 14, 7); ctx.fill();
    ctx.fillStyle = '#1b1c40'; poly(ctx, [[-80, -16], [80, -16], [66, 14], [-66, 14]]); ctx.fill();
    ctx.fillStyle = '#3a3b70'; ctx.fillRect(-80, -18, 160, 6);
    if (food > 0) { const r = prng(7); for (let i = 0; i < 7; i++) { ctx.fillStyle = rgba([C.amber, C.gold, C.amberDk][i % 3], food); circle(ctx, -55 + i * 18, -22 + Math.sin(t * 6 + i) * 2.5, 9 + r() * 5); ctx.fill(); } }
  });
}
export function plate(ctx, x, y, s = 1, { food = 1, rot = 0 } = {}) {
  at(ctx, x, y, s, rot, () => {
    ctx.fillStyle = C.cream; ctx.beginPath(); ctx.ellipse(0, 0, 70, 16, 0, 0, 7); ctx.fill();
    ctx.fillStyle = C.creamDk; ctx.beginPath(); ctx.ellipse(0, 2, 46, 9, 0, 0, 7); ctx.fill();
    if (food > 0) { ctx.fillStyle = rgba(C.amber, food); ctx.beginPath(); ctx.ellipse(-6, -8, 30, 12, 0, 0, 7); ctx.fill(); ctx.fillStyle = rgba(C.gold, food); circle(ctx, 14, -12, 8); ctx.fill(); }
  });
}
export function cup(ctx, x, y, s = 1, { steamT = null, col = C.cream, a = 1 } = {}) {   // x,y = base centre
  withA(ctx, a, () => at(ctx, x, y, s, 0, () => {
    ctx.fillStyle = C.creamDk; ctx.beginPath(); ctx.ellipse(0, 0, 46, 9, 0, 0, 7); ctx.fill();
    ctx.fillStyle = col; poly(ctx, [[-30, -54], [30, -54], [24, -4], [-24, -4]]); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(32, -32, 13, -1.3, 1.3); ctx.stroke();
    ctx.fillStyle = '#4a2c1a'; ctx.beginPath(); ctx.ellipse(0, -54, 30, 6, 0, 0, 7); ctx.fill();
  }));
  if (steamT != null) steam(ctx, x, y - 60 * s, steamT, a, { h: 110 * s, w: 24 * s, n: 3 });
}
// drawer in an oblique 3/4 view (camera slightly above): o = 0 closed .. 1 open; inside shows pans
export function drawer(ctx, x, y, w, h, o, t, { handle = true, inside = 'pans', jolt = 0 } = {}) {
  const d = clamp(o), dy = d * h * .55, k = 1 + d * .1, cx = x + w / 2;
  // cabinet face around
  ctx.fillStyle = '#1a1c4e'; ctx.fillRect(x - 40, y - 30, w + 80, h + 60);
  // opening (interior) between cabinet slot and the moved front
  if (d > .01) {
    const top = y, fy = y + dy, hw = w / 2 * k;
    poly(ctx, [[x, top], [x + w, top], [cx + hw, fy], [cx - hw, fy]]); ctx.fillStyle = '#0c0d26'; ctx.fill();
    ctx.save(); poly(ctx, [[x, top], [x + w, top], [cx + hw, fy], [cx - hw, fy]]); ctx.clip();
    if (inside === 'pans') for (let i = 0; i < 3; i++) { const px = mix(x + w * .2, x + w * .8, i / 2), py = mix(top, fy, .55); ctx.fillStyle = '#2c2d5c'; ctx.beginPath(); ctx.ellipse(px, py, w * .13 * k, dy * .22 + 2, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#4a4a86'; ctx.lineWidth = 3; ctx.stroke(); }
    if (inside === 'shirt') { ctx.fillStyle = C.cream; rr(ctx, cx - w * .2, mix(top, fy, .3), w * .4, dy * .5, 6); ctx.fill(); }
    ctx.restore();
    ctx.fillStyle = '#15163d'; poly(ctx, [[x, top], [x + 10, top], [cx - hw + 10, fy], [cx - hw, fy]]); ctx.fill(); poly(ctx, [[x + w - 10, top], [x + w, top], [cx + hw, fy], [cx + hw - 10, fy]]); ctx.fill();
  }
  // drawer front
  const fx = cx - w / 2 * k + jolt, fy = y + dy;
  ctx.fillStyle = '#2b2d6a'; rr(ctx, fx, fy, w * k, h * k, 6); ctx.fill();
  ctx.fillStyle = '#373a7e'; ctx.fillRect(fx, fy, w * k, 8);
  ctx.strokeStyle = rgba('#0b0d2a', .8); ctx.lineWidth = 3; rr(ctx, fx + 10, fy + 10, w * k - 20, h * k - 20, 4); ctx.stroke();
  const hb = { x: cx + jolt, y: fy + h * k * .42, w: w * .5 * k };
  if (handle) { ctx.fillStyle = '#0b0d2a'; ctx.fillRect(hb.x - hb.w / 2 + 6, hb.y - 3, 10, 12); ctx.fillRect(hb.x + hb.w / 2 - 16, hb.y - 3, 10, 12); ctx.fillStyle = C.gold; rr(ctx, hb.x - hb.w / 2, hb.y - 9, hb.w, 18, 9); ctx.fill(); ctx.fillStyle = rgba(C.goldCore, .6); rr(ctx, hb.x - hb.w / 2 + 6, hb.y - 7, hb.w - 12, 5, 3); ctx.fill(); }
  return hb;   // handle bar centre
}

// ================= small icons (palette only) =================
export const icon = {
  tomato: (ctx, x, y, s = 1) => { fillC(ctx, x, y, 26 * s, C.amberDk); fillC(ctx, x - 8 * s, y - 8 * s, 8 * s, rgba(C.amberLt, .5)); ctx.fillStyle = C.cyanDim; poly(ctx, [[x - 10 * s, y - 24 * s], [x, y - 32 * s], [x + 10 * s, y - 24 * s], [x, y - 20 * s]]); ctx.fill(); },
  orange: (ctx, x, y, s = 1, rot = 0) => { fillC(ctx, x, y, 24 * s, C.amber); ctx.strokeStyle = rgba(C.amberDeep, .5); ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.arc(x, y, 14 * s, rot, rot + 1.2); ctx.stroke(); fillC(ctx, x - 8 * s, y - 8 * s, 6 * s, rgba(C.amberLt, .6)); },
  egg: (ctx, x, y, s = 1) => { ctx.fillStyle = C.cream; ctx.beginPath(); ctx.ellipse(x, y, 17 * s, 22 * s, 0, 0, 7); ctx.fill(); },
  leek: (ctx, x, y, s = 1) => { ctx.fillStyle = C.cream; rr(ctx, x - 70 * s, y - 9 * s, 90 * s, 18 * s, 9 * s); ctx.fill(); ctx.fillStyle = C.cyanDim; poly(ctx, [[x + 18 * s, y - 9 * s], [x + 80 * s, y - 22 * s], [x + 76 * s, y + 4 * s], [x + 18 * s, y + 9 * s]]); ctx.fill(); },
  jar: (ctx, x, y, s = 1) => { ctx.fillStyle = rgba(C.cyanWhite, .35); rr(ctx, x - 20 * s, y - 52 * s, 40 * s, 52 * s, 8 * s); ctx.fill(); ctx.fillStyle = C.amber; rr(ctx, x - 22 * s, y - 60 * s, 44 * s, 12 * s, 3 * s); ctx.fill(); ctx.fillStyle = rgba(C.gold, .8); rr(ctx, x - 16 * s, y - 34 * s, 32 * s, 26 * s, 4 * s); ctx.fill(); },
  chili: (ctx, x, y, s = 1) => { ctx.fillStyle = C.amberDk; ctx.beginPath(); ctx.moveTo(x - 30 * s, y); ctx.quadraticCurveTo(x, y - 18 * s, x + 30 * s, y + 6 * s); ctx.quadraticCurveTo(x, y + 4 * s, x - 30 * s, y); ctx.fill(); ctx.fillStyle = C.cyanDim; fillC(ctx, x - 32 * s, y - 2 * s, 5 * s, C.cyanDim); },
  towel: (ctx, x, y, s = 1, fold = 0) => { ctx.fillStyle = C.cream; rr(ctx, x - 50 * s, y - mix(60, 22, fold) * s, 100 * s, mix(60, 22, fold) * s, 5 * s); ctx.fill(); ctx.fillStyle = C.creamDk; ctx.fillRect(x - 50 * s, y - 10 * s, 100 * s, 5 * s); },
  basket: (ctx, x, y, s = 1) => { ctx.fillStyle = C.creamDk; poly(ctx, [[x - 50 * s, y - 50 * s], [x + 50 * s, y - 50 * s], [x + 40 * s, y], [x - 40 * s, y]]); ctx.fill(); for (let i = 0; i < 4; i++) line(ctx, x - 44 * s, y - (12 + i * 11) * s, x + 44 * s, y - (12 + i * 11) * s, rgba(C.creamSh, .8), 2 * s); ctx.fillStyle = C.cream; ctx.beginPath(); ctx.ellipse(x - 10 * s, y - 52 * s, 30 * s, 12 * s, .2, 0, 7); ctx.fill(); },
  dishes: (ctx, x, y, s = 1) => { for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? C.cream : C.creamDk; ctx.beginPath(); ctx.ellipse(x + Math.sin(i * 2) * 4 * s, y - i * 9 * s, 48 * s, 9 * s, 0, 0, 7); ctx.fill(); } },
  vacuum: (ctx, x, y, s = 1) => { ctx.fillStyle = C.creamDk; rr(ctx, x - 20 * s, y - 40 * s, 52 * s, 40 * s, 14 * s); ctx.fill(); line(ctx, x + 20 * s, y - 36 * s, x + 50 * s, y - 120 * s, C.creamSh, 6 * s); ctx.fillStyle = C.creamSh; rr(ctx, x - 50 * s, y - 8 * s, 40 * s, 8 * s, 3 * s); ctx.fill(); },
  hardhat: (ctx, x, y, s = 1) => { ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(x, y, 40 * s, Math.PI, 0); ctx.fill(); rr(ctx, x - 54 * s, y - 4 * s, 108 * s, 10 * s, 5 * s); ctx.fill(); ctx.fillStyle = rgba(C.amberLt, .6); rr(ctx, x - 6 * s, y - 40 * s, 12 * s, 36 * s, 5 * s); ctx.fill(); },
  togo: (ctx, x, y, s = 1) => { ctx.fillStyle = C.cream; poly(ctx, [[x - 26 * s, y - 80 * s], [x + 26 * s, y - 80 * s], [x + 20 * s, y], [x - 20 * s, y]]); ctx.fill(); ctx.fillStyle = C.creamSh; rr(ctx, x - 30 * s, y - 90 * s, 60 * s, 12 * s, 4 * s); ctx.fill(); ctx.fillStyle = C.amberDk; ctx.fillRect(x - 24 * s, y - 52 * s, 48 * s, 18 * s); },
  wrench: (ctx, x, y, s = 1, rot = 0) => at(ctx, x, y, s, rot, () => { ctx.fillStyle = C.creamDk; rr(ctx, -70, -9, 120, 18, 9); ctx.fill(); circle(ctx, 60, 0, 24); ctx.fill(); ctx.fillStyle = '#0b0d2a'; rr(ctx, 56, -9, 34, 18, 4); ctx.fill(); }),
  toolbox: (ctx, x, y, s = 1) => { ctx.fillStyle = C.amberDk; rr(ctx, x - 60 * s, y - 56 * s, 120 * s, 56 * s, 6 * s); ctx.fill(); ctx.fillStyle = C.amber; rr(ctx, x - 60 * s, y - 56 * s, 120 * s, 16 * s, 6 * s); ctx.fill(); ctx.strokeStyle = C.creamDk; ctx.lineWidth = 6 * s; ctx.beginPath(); ctx.moveTo(x - 24 * s, y - 56 * s); ctx.lineTo(x - 24 * s, y - 74 * s); ctx.lineTo(x + 24 * s, y - 74 * s); ctx.lineTo(x + 24 * s, y - 56 * s); ctx.stroke(); },
  laptop: (ctx, x, y, s = 1, glowA = 1) => { ctx.fillStyle = '#26285c'; poly(ctx, [[x - 70 * s, y - 100 * s], [x + 70 * s, y - 100 * s], [x + 66 * s, y - 8 * s], [x - 66 * s, y - 8 * s]]); ctx.fill(); ctx.fillStyle = rgba(C.cyanWhite, .25 + .5 * glowA); poly(ctx, [[x - 62 * s, y - 94 * s], [x + 62 * s, y - 94 * s], [x + 58 * s, y - 14 * s], [x - 58 * s, y - 14 * s]]); ctx.fill(); ctx.fillStyle = '#383a78'; poly(ctx, [[x - 80 * s, y - 8 * s], [x + 80 * s, y - 8 * s], [x + 90 * s, y], [x - 90 * s, y]]); ctx.fill(); if (glowA > 0) addGlow(ctx, x, y - 55 * s, 150 * s, .25 * glowA); },
  monitor: (ctx, x, y, s = 1, glowA = 1) => { ctx.fillStyle = '#26285c'; rr(ctx, x - 80 * s, y - 130 * s, 160 * s, 100 * s, 6 * s); ctx.fill(); ctx.fillStyle = rgba(C.cyanWhite, .2 + .45 * glowA); rr(ctx, x - 72 * s, y - 122 * s, 144 * s, 84 * s, 4 * s); ctx.fill(); ctx.fillStyle = '#26285c'; ctx.fillRect(x - 8 * s, y - 30 * s, 16 * s, 26 * s); rr(ctx, x - 40 * s, y - 6 * s, 80 * s, 8 * s, 3 * s); ctx.fill(); },
  // inv 0..1 turns the sock inside out CONTINUOUSLY (v2: it toggled colour at .5 = a pop): it flips through edge-on (scaleX = cos) and darkens
  sock: (ctx, x, y, s = 1, inv = 0) => { const v = clamp(inv), k = Math.cos(Math.PI * v), kx = Math.sign(k || 1) * Math.max(.06, Math.abs(k)); ctx.save(); ctx.translate(x, y); ctx.scale(kx, 1); ctx.translate(-x, -y); ctx.fillStyle = mixHex(C.cream, C.creamDk, sm(v)); poly(ctx, [[x - 20 * s, y - 70 * s], [x + 10 * s, y - 70 * s], [x + 12 * s, y - 14 * s], [x + 48 * s, y - 8 * s], [x + 50 * s, y + 14 * s], [x - 14 * s, y + 14 * s], [x - 20 * s, y - 10 * s]]); ctx.fill(); ctx.fillStyle = C.amber; ctx.fillRect(x - 20 * s, y - 70 * s, 30 * s, 10 * s); ctx.restore(); },
  glass: (ctx, x, y, s = 1, wet = 1) => { ctx.fillStyle = rgba(C.cyanWhite, .3); poly(ctx, [[x - 26 * s, y - 80 * s], [x + 26 * s, y - 80 * s], [x + 20 * s, y], [x - 20 * s, y]]); ctx.fill(); ctx.strokeStyle = rgba(C.cyanWhite, .8); ctx.lineWidth = 2.5 * s; ctx.stroke(); if (wet) for (let i = 0; i < 6; i++) fillC(ctx, x - 16 * s + (i * 7 % 30) * s, y - (16 + i * 11) * s, 2.6 * s, rgba(C.cyanWhite, .8 * wet)); },
  bag: (ctx, x, y, s = 1, tear = 0) => { ctx.fillStyle = C.creamDk; poly(ctx, [[x - 50 * s, y - 120 * s], [x + 50 * s, y - 120 * s], [x + 54 * s, y], [x - 54 * s, y]]); ctx.fill(); ctx.fillStyle = C.creamSh; poly(ctx, [[x - 50 * s, y - 120 * s], [x - 30 * s, y - 120 * s], [x - 34 * s, y], [x - 54 * s, y]]); ctx.fill(); if (tear > 0) { ctx.strokeStyle = rgba('#0b0d2a', .9); ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(x + 54 * s, y - 4 * s); for (let i = 1; i <= 5; i++) ctx.lineTo(x + (54 - i * 9 * tear) * s, y - (4 + (i % 2) * 8) * s); ctx.stroke(); } },
  block: (ctx, x, y, s = 1, col = C.amber, rot = 0) => at(ctx, x, y, s, rot, () => { ctx.fillStyle = col; rr(ctx, -22, -22, 44, 44, 5); ctx.fill(); ctx.fillStyle = rgba('#fff', .15); ctx.fillRect(-22, -22, 44, 10); }),
  spoon: (ctx, x, y, s = 1, rot = 0) => at(ctx, x, y, s, rot, () => { ctx.fillStyle = C.cream; rr(ctx, -30, -3, 44, 6, 3); ctx.fill(); ctx.beginPath(); ctx.ellipse(20, 0, 11, 7, 0, 0, 7); ctx.fill(); }),
  page: (ctx, x, y, s = 1, kind = 0, rot = 0) => at(ctx, x, y, s, rot, () => { ctx.fillStyle = C.cream; rr(ctx, -40, -52, 80, 104, 3); ctx.fill(); ctx.fillStyle = rgba(C.creamSh, .9); if (kind === 0) { for (let i = 0; i < 9; i++) { ctx.fillRect(-32, -42 + i * 10, 30, 4); ctx.fillRect(4, -42 + i * 10, 28, 4); } } else if (kind === 1) { for (let i = 0; i < 6; i++) ctx.fillRect(-32 + (i % 3) * 10, -42 + i * 15, 58 - (i % 3) * 10, 8); } else { ctx.fillStyle = rgba(C.amberDk, .8); ctx.fillRect(-32, -42, 64, 12); ctx.fillStyle = rgba(C.creamSh, .9); for (let i = 0; i < 6; i++) ctx.fillRect(-32, -22 + i * 11, i % 2 ? 40 : 60, 4); } }),
  car: (ctx, x, y, s = 1, col = C.creamDk) => { ctx.fillStyle = col; poly(ctx, [[x - 150 * s, y - 30 * s], [x - 140 * s, y - 62 * s], [x - 70 * s, y - 70 * s], [x - 30 * s, y - 110 * s], [x + 70 * s, y - 110 * s], [x + 110 * s, y - 68 * s], [x + 150 * s, y - 60 * s], [x + 155 * s, y - 24 * s]]); ctx.fill(); ctx.fillStyle = '#20225a'; poly(ctx, [[x - 20 * s, y - 102 * s], [x + 64 * s, y - 102 * s], [x + 94 * s, y - 70 * s], [x - 50 * s, y - 70 * s]]); ctx.fill(); for (const wx of [-90, 95]) { fillC(ctx, x + wx * s, y - 22 * s, 26 * s, '#111232'); fillC(ctx, x + wx * s, y - 22 * s, 11 * s, C.creamSh); } },
  box: (ctx, x, y, s = 1, torn = 0) => { ctx.fillStyle = C.apronSh; poly(ctx, [[x - 50 * s, y - 70 * s], [x + 50 * s, y - 70 * s], [x + 50 * s, y], [x - 50 * s, y]]); ctx.fill(); ctx.fillStyle = C.apron; poly(ctx, [[x - 50 * s, y - 70 * s], [x + 50 * s, y - 70 * s], [x + 40 * s, y - 84 * s], [x - 40 * s, y - 84 * s]]); ctx.fill(); line(ctx, x - 50 * s, y - 40 * s, x + 50 * s, y - 40 * s, rgba(C.amberDeep, .5), 3 * s); if (torn > 0) { ctx.fillStyle = '#0b0d2a'; poly(ctx, [[x + 8 * s, y - 70 * s], [x + 40 * s * torn + 8 * s, y - 70 * s], [x + 20 * s, y - 30 * s * torn - 40 * s]]); ctx.fill(); ctx.fillStyle = C.apron; poly(ctx, [[x + 40 * s * torn + 8 * s, y - 70 * s], [x + 58 * s * torn + 8 * s, y - 100 * s * torn - 70 * s], [x + 30 * s, y - 70 * s]]); ctx.fill(); } },
  toaster: (ctx, x, y, s = 1) => { ctx.fillStyle = C.creamDk; rr(ctx, x - 60 * s, y - 70 * s, 120 * s, 70 * s, 18 * s); ctx.fill(); ctx.fillStyle = '#0b0d2a'; ctx.fillRect(x - 36 * s, y - 72 * s, 26 * s, 6 * s); ctx.fillRect(x + 10 * s, y - 72 * s, 26 * s, 6 * s); },
  toast: (ctx, x, y, s = 1, burnt = 0) => { ctx.fillStyle = mixHex(C.apron, '#2a1a10', burnt); rr(ctx, x - 22 * s, y - 50 * s, 44 * s, 52 * s, 10 * s); ctx.fill(); },
  couch: (ctx, x, y, s = 1) => { ctx.fillStyle = '#2a2c66'; rr(ctx, x - 180 * s, y - 120 * s, 360 * s, 70 * s, 22 * s); ctx.fill(); ctx.fillStyle = '#33357a'; rr(ctx, x - 190 * s, y - 64 * s, 380 * s, 50 * s, 16 * s); ctx.fill(); ctx.fillStyle = '#23255a'; rr(ctx, x - 206 * s, y - 92 * s, 40 * s, 80 * s, 14 * s); ctx.fill(); rr(ctx, x + 166 * s, y - 92 * s, 40 * s, 80 * s, 14 * s); ctx.fill(); ctx.fillRect(x - 170 * s, y - 16 * s, 12 * s, 16 * s); ctx.fillRect(x + 158 * s, y - 16 * s, 12 * s, 16 * s); },
  dog: (ctx, x, y, s = 1, ph = 0) => { ctx.fillStyle = C.silLt; rr(ctx, x - 40 * s, y - 50 * s, 80 * s, 30 * s, 14 * s); ctx.fill(); circle(ctx, x + 44 * s, y - 56 * s, 16 * s); ctx.fill(); for (let i = 0; i < 4; i++) { const a = Math.sin(ph + i * 1.6) * .4; capsule(ctx, x + (-30 + i * 20) * s, y - 26 * s, x + (-30 + i * 20 + 10 * Math.sin(a)) * s, y - 2 * s, 5 * s); ctx.fill(); } capsule(ctx, x - 40 * s, y - 44 * s, x - 60 * s, y - 64 * s + Math.sin(ph * 2) * 6 * s, 4 * s); ctx.fill(); },
  burger: (ctx, x, y, s = 1) => { ctx.fillStyle = C.apron; ctx.beginPath(); ctx.ellipse(x, y - 30 * s, 40 * s, 22 * s, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = C.amberDeep; rr(ctx, x - 42 * s, y - 30 * s, 84 * s, 14 * s, 6 * s); ctx.fill(); ctx.fillStyle = C.apron; rr(ctx, x - 40 * s, y - 16 * s, 80 * s, 14 * s, 6 * s); ctx.fill(); },
  crate: (ctx, x, y, s = 1, k = 0) => { ctx.fillStyle = C.apronSh; rr(ctx, x - 50 * s, y - 40 * s, 100 * s, 40 * s, 4 * s); ctx.fill(); const r = prng(k + 3); for (let i = 0; i < 5; i++) fillC(ctx, x + (-36 + i * 18) * s, y - (44 + r() * 6) * s, (9 + r() * 4) * s, [C.amber, C.gold, C.cyanDim, C.amberDk, C.cream][(i + k) % 5]); },
  envelope: (ctx, x, y, s = 1) => { ctx.fillStyle = C.cream; rr(ctx, x - 30 * s, y - 20 * s, 60 * s, 40 * s, 3 * s); ctx.fill(); ctx.strokeStyle = C.creamSh; ctx.lineWidth = 2.5 * s; ctx.beginPath(); ctx.moveTo(x - 30 * s, y - 20 * s); ctx.lineTo(x, y + 2 * s); ctx.lineTo(x + 30 * s, y - 20 * s); ctx.stroke(); },
  brackets: (ctx, x, y, s = 1) => { ctx.strokeStyle = C.cyan; ctx.lineWidth = 4 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 10 * s, y - 20 * s); ctx.lineTo(x - 28 * s, y); ctx.lineTo(x - 10 * s, y + 20 * s); ctx.moveTo(x + 10 * s, y - 20 * s); ctx.lineTo(x + 28 * s, y); ctx.lineTo(x + 10 * s, y + 20 * s); ctx.stroke(); },
  notebook: (ctx, x, y, s = 1) => { ctx.fillStyle = C.cream; rr(ctx, x - 40 * s, y - 28 * s, 80 * s, 56 * s, 3 * s); ctx.fill(); line(ctx, x, y - 28 * s, x, y + 28 * s, C.creamSh, 2 * s); for (let i = 0; i < 4; i++) { line(ctx, x - 34 * s, y - 16 * s + i * 11 * s, x - 6 * s, y - 16 * s + i * 11 * s, rgba(C.amberDk, .7), 2 * s); line(ctx, x + 6 * s, y - 16 * s + i * 11 * s, x + 34 * s, y - 16 * s + i * 11 * s, rgba(C.creamSh, .8), 2 * s); } },
  // fold 0..1 folds CONTINUOUSLY (v2: the shape switched at .5 = a pop): sleeves tuck in, the body squashes down into the folded block
  shirt: (ctx, x, y, s = 1, fold = 0) => { const f = sm(clamp(fold)), sl = 1 - sm(clamp(fold / .55)), hh = mix(70, 24, f), hw = mix(30, 40, f); ctx.fillStyle = C.cyanDim; poly(ctx, [[x - hw * s, y - hh * s], [x - (hw + 30 * sl) * s, y - (hh - 18 * sl) * s], [x - (hw + 20 * sl) * s, y - (hh - 36 * sl) * s], [x - hw * s, y - (hh - 26 * sl) * s], [x - hw * s, y], [x + hw * s, y], [x + hw * s, y - (hh - 26 * sl) * s], [x + (hw + 20 * sl) * s, y - (hh - 36 * sl) * s], [x + (hw + 30 * sl) * s, y - (hh - 18 * sl) * s], [x + hw * s, y - hh * s]]); ctx.fill(); },
  card: (ctx, x, y, s = 1, rot = 0) => at(ctx, x, y, s, rot, () => { ctx.fillStyle = C.cream; rr(ctx, -50, -32, 100, 64, 4); ctx.fill(); ctx.fillStyle = rgba(C.creamSh, .9); for (let i = 0; i < 4; i++) ctx.fillRect(-40, -20 + i * 12, i === 0 ? 50 : 76, 5); }),
  tv: (ctx, x, y, s = 1, glowA = 1) => { ctx.fillStyle = '#16173e'; rr(ctx, x - 150 * s, y - 180 * s, 300 * s, 180 * s, 8 * s); ctx.fill(); ctx.fillStyle = rgba(C.cyanWhite, .1 + .3 * glowA); rr(ctx, x - 140 * s, y - 170 * s, 280 * s, 160 * s, 4 * s); ctx.fill(); },
  memo: (ctx, x, y, s = 1, rot = 0) => at(ctx, x, y, s, rot, () => { ctx.fillStyle = C.cream; rr(ctx, -36, -46, 72, 92, 2); ctx.fill(); ctx.fillStyle = rgba(C.creamSh, .9); for (let i = 0; i < 7; i++) ctx.fillRect(-28, -36 + i * 11, i % 3 ? 56 : 36, 4); }),
  forklift: (ctx, x, y, s = 1) => { ctx.fillStyle = C.silLt; rr(ctx, x - 60 * s, y - 70 * s, 90 * s, 50 * s, 6 * s); ctx.fill(); ctx.strokeStyle = C.silLt; ctx.lineWidth = 8 * s; ctx.strokeRect(x - 50 * s, y - 130 * s, 60 * s, 60 * s); ctx.fillRect(x + 30 * s, y - 120 * s, 10 * s, 120 * s); ctx.fillRect(x + 30 * s, y - 10 * s, 60 * s, 8 * s); fillC(ctx, x - 40 * s, y - 14 * s, 14 * s, '#111232'); fillC(ctx, x + 14 * s, y - 14 * s, 14 * s, '#111232'); },
  cable: (ctx, x, y, s = 1, t = 0, tangle = 1) => { ctx.strokeStyle = C.creamDk; ctx.lineWidth = 6 * s; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 60; i++) { const u = i / 60, a = u * 18, r = (30 + 20 * Math.sin(u * 7)) * tangle * s; const px = x + (u - .5) * 240 * s * (1 - tangle * .7) + Math.cos(a + t) * r, py = y + Math.sin(a * 1.3) * r * .7; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); },
};

// ================= source insert (faktencheck list e): top left, slides in, stands, slides out =================
export function insert(ctx, t, a, b, s, { x = 96, y = 96, size = 24 } = {}) {
  const u = sm((t - a) / .5) * (1 - sm((t - (b - .45)) / .45)); if (u <= 0 || !s) return;
  ctx.save(); ctx.globalAlpha *= u;
  ctx.fillStyle = rgba(C.amber, .95); ctx.fillRect(x - 22, y - size + 2, 5, size + 4);
  text(ctx, s, x + (1 - u) * -16, y, { size, weight: 600, color: C.cream, alpha: .9, spacing: Math.round(size * .22) });
  ctx.restore();
}
export const STATIC = { prng };
