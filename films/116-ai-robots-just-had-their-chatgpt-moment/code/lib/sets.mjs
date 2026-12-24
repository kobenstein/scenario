// Film 116 sets: whole reusable pictures built from the kit (Leitbild kitchen, stranger's kitchen, open hands, desk track, plan presets).
import { W, H, C, rgba, mix, clamp, sm, eout, eio, qio, sine, back, prng, glow, addGlow, glowLine, pool, rr, poly, circle, fillC, capsule, line, text, cap, serif, withA, at, mixHex, lin, pr, env, drift } from '../engine.mjs';
import { robot, you, person, handGrip, gripperGrip, disc, wall, sky, lamp, steam, windowPane, counter, stove, pan, plate, cup, drawer, icon, insert } from './kit.mjs';
import { axis, marker, bracket, arrow, facade, plan, robotTop, route, card, sparks, spark, dust, rig, cam, serifMix } from './kit2.mjs';

// world → screen for a camera {cx, cy, z} centred at (W/2, H/2)
export const toS = (c, x, y) => [W / 2 + (x - c.cx) * c.z, H / 2 + (y - c.cy) * c.z];
export const rectS = (c, x, y, w, h) => { const [a, b] = toS(c, x, y); return [a, b, w * c.z, h * c.z]; };
export const camLerp = (A, B, u) => ({ cx: mix(A.cx, B.cx, u), cy: mix(A.cy, B.cy, u), z: Math.exp(mix(Math.log(A.z), Math.log(B.z), u)) });
// camera path through keys [[t, {cx,cy,z}], …] with a sine in-out between keys (v2: was quart in-out, peak speed 4x the mean = whip pans between
// close keys; sine peaks at 1.57x and spreads the move, scenario-motion §5 'langsame Gleitfahrten')
export function camPath(t, keys) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const [ta, A] = keys[i - 1], [tb, B] = keys[i]; return camLerp(A, B, sine((t - ta) / (tb - ta))); }
  return keys[keys.length - 1][1];
}

// ---------- Leitbild kitchen (thumbnail A): robot cooks at the stove, you in the doorway, pendant lamp = hero light ----------
// o: stir (0..1 activity), panOnStove 0..1, handRest 0..1 (near hand to the counter edge), youPose, eye, flame, steamA, robotX
// v2 (critic, gate 9 vs thumbnail A): robotS (robot scale), youFace / youLook, panGlow (warm grainy glow over the pan). Defaults = v1.
export function kitchenA(ctx, t, o = {}) {
  wall(ctx, { top: '#0c1033', bottom: '#1e1c56', floor: 900, floorCol: '#0b0c27' });
  // back wall tiles hint + upper cabinets
  ctx.fillStyle = '#171a4c'; for (let i = 0; i < 6; i++) ctx.fillRect(220 + i * 230, 150, 200, 190);
  ctx.strokeStyle = rgba('#0b0d2a', .7); ctx.lineWidth = 3; for (let i = 0; i < 6; i++) ctx.strokeRect(220 + i * 230, 150, 200, 190);
  for (let k = 0; k < 9; k++) line(ctx, 200, 380 + k * 28, 1440, 380 + k * 28, rgba('#2a2a68', .35), 1.5);
  windowPane(ctx, 1480, 200, 300, 300, t, { moon: true });
  // doorway at the far right (an opening, no door)
  ctx.fillStyle = '#0a0b22'; ctx.fillRect(1600, 520, 230, 380); ctx.fillStyle = rgba(C.amber, .08); ctx.fillRect(1600, 520, 230, 380);
  lamp(ctx, 900, 330, 1, t, { poolY: 630, poolW: 640 });
  counter(ctx, 180, 1520, 640, { floor: 900, light: o.stripA ?? 0 });
  stove(ctx, 980, 640, t, { flame: o.flame ?? 1, w: 240 });
  if (o.drawer != null) o.drawerRect = drawer(ctx, 1150, 690, 300, 110, o.drawer, t, { handle: true });
  // robot: stirring arc on the near arm
  const st = o.stir ?? 1, ph = t * 2.2, stir = st * Math.sin(ph) * .12;
  const rest = clamp(o.handRest ?? 0);
  const dr = o.armDrop ?? 0, near = [mix(1.2 + stir - dr, .95, rest), mix(.55 - stir * .6 - dr * 1.1, .9, rest), mix(.05 - dr * .5, -.4, rest)];   // v2: armDrop lowers the pan for a bigger robot
  const R = robot(ctx, o.robotX ?? 600, 900, o.robotS ?? 1.02, { face: 1, near, far: [.75, .95, .1], grip: mix(.15, .5, rest), head: .08 + drift(t, .02), eye: o.eye ?? 1, lean: .03 });
  // pan in the near hand or on the stove
  const pos = clamp(o.panOnStove ?? 0), hx = R.hand.x + 70, hy = R.hand.y + 24;
  const px = mix(hx, 940, pos), py = mix(hy, 606, pos);
  pan(ctx, px, py, 1, { food: 1, t, rot: mix(-.05 + stir * .3, 0, pos) });
  steam(ctx, px, py - 26, t, o.steamA ?? 1, { n: 6, h: 230, w: 90 });
  if (o.panGlow > 0) { const gA = o.panGlow * (.85 + .1 * Math.sin(t * 7.3) + .05 * Math.sin(t * 17.1)); addGlow(ctx, px, py - 34, 330, .34 * gA, C.amber, C.amberLt); pool(ctx, px, py + 40, 420, 120, .5 * gA, C.amber); }
  // you in the doorway, looking up
  you(ctx, o.youX ?? 1700, 900, o.youS ?? .95, { pose: o.youPose || 'look', face: o.youFace ?? -1, look: o.youLook ?? -.45 });
  return R;
}

// ---------- the stranger's kitchen (cooler light, other layout: island in front, window left) ----------
export function kitchenB(ctx, t, o = {}) {
  wall(ctx, { top: '#0a1436', bottom: '#16285a', floor: 900, floorCol: '#09102a', x0: -2400, x1: 5200 });
  ctx.fillStyle = '#132652'; for (let i = 0; i < 8; i++) ctx.fillRect(-100 + i * 260, 170, 230, 170);
  ctx.strokeStyle = rgba('#071026', .7); ctx.lineWidth = 3; for (let i = 0; i < 8; i++) ctx.strokeRect(-100 + i * 260, 170, 230, 170);
  windowPane(ctx, -520, 220, 260, 330, t, { moon: false, frame: '#071026' });
  // cool overhead strip light + a warm small lamp (one hero light: the strip over the island)
  addGlow(ctx, 900, 140, 520, .22, '#7fb6e6', C.cyanWhite);
  ctx.fillStyle = rgba(C.cyanWhite, .85); rr(ctx, 560, 132, 700, 10, 5); ctx.fill();
  counter(ctx, -300, 2200, 600, { floor: 900, col: '#162a5e', top: '#2c3f7a', edge: '#5576ae', handles: true });
  // island in front
  ctx.fillStyle = '#20356c'; ctx.fillRect(300, 700, 1300, 200); ctx.fillStyle = '#3a5594'; ctx.fillRect(280, 690, 1340, 16); ctx.fillStyle = '#2c4584'; poly(ctx, [[300, 690], [1600, 690], [1580, 676], [320, 676]]); ctx.fill();
  if (o.extra) o.extra(ctx);
}

// ---------- open hand (palm view), amber with yellow sleeve; points up when rot = 0 ----------
export function handOpen(ctx, x, y, s, rot = 0, { spread = 1, curl = 0, a = 1, sleeve = true, flip = false } = {}) {
  withA(ctx, a, () => at(ctx, x, y, s, rot, () => {
    if (flip) ctx.scale(-1, 1);
    if (sleeve) { ctx.fillStyle = C.coat; rr(ctx, -70, 150, 140, 260, 30); ctx.fill(); ctx.fillStyle = C.coatSh; ctx.fillRect(-70, 150, 34, 260); ctx.fillStyle = C.coatLt; rr(ctx, -78, 140, 156, 34, 14); ctx.fill(); }
    ctx.fillStyle = C.amber; rr(ctx, -62, 10, 124, 150, 46); ctx.fill();
    const fl = [[-46, 92], [-15, 112], [16, 106], [46, 84]];
    fl.forEach(([fx, len], i) => { const ang = (i - 1.5) * .09 * spread, L = len * (1 - curl * .45); const ex = fx + Math.sin(ang) * L, ey = 20 - Math.cos(ang) * L; ctx.fillStyle = i % 2 ? C.amber : mixHex(C.amber, C.amberDk, .15); capsule(ctx, fx, 30, ex, ey, 15); ctx.fill(); line(ctx, fx + Math.sin(ang) * L * .5 - 9, 30 - Math.cos(ang) * L * .5, fx + Math.sin(ang) * L * .5 + 9, 30 - Math.cos(ang) * L * .5, rgba(C.amberDeep, .3), 2); });
    ctx.fillStyle = C.amberDk; capsule(ctx, 52, 110, 104, 40 - 20 * spread, 17); ctx.fill();
    ctx.fillStyle = rgba(C.amberLt, .45); rr(ctx, -40, 40, 50, 90, 25); ctx.fill();
  }));
}
// open robot gripper (palm view, three fingers), same framing as handOpen
export function gripOpen(ctx, x, y, s, rot = 0, { open = 1, a = 1 } = {}) {
  withA(ctx, a, () => at(ctx, x, y, s, rot, () => {
    ctx.fillStyle = C.robo; rr(ctx, -58, 160, 116, 250, 26); ctx.fill(); ctx.fillStyle = C.roboSh; ctx.fillRect(-58, 160, 30, 250);
    fillC(ctx, 0, 160, 40, C.joint); ctx.strokeStyle = rgba(C.cyan, .8); ctx.lineWidth = 4; circle(ctx, 0, 160, 24); ctx.stroke();
    ctx.fillStyle = C.robo; rr(ctx, -66, 20, 132, 120, 28); ctx.fill(); ctx.fillStyle = C.roboSh; rr(ctx, -66, 100, 132, 40, 16); ctx.fill();
    [-40, 0, 40].forEach((fx, i) => { const ang = (i - 1) * .22 * open; at(ctx, fx, 30, 1, ang, () => { ctx.fillStyle = C.roboSh; rr(ctx, -14, -70, 28, 72, 12); ctx.fill(); ctx.fillStyle = C.robo; rr(ctx, -12, -128, 24, 62, 11); ctx.fill(); fillC(ctx, 0, -66, 8, C.joint); fillC(ctx, 0, -66, 4, C.cyan); }); });
  }));
}

// ---------- the facade graph (an apartment block at night = adoption chart; windows light up, a cream curve runs along the base) ----------
export function facadeGraph(ctx, t, lit, curveU, o = {}) {
  const F = facade(ctx, t, { x: 300, y: 790, cols: 15, rows: 6, cw: 62, ch: 56, gx: 22, gy: 26, lit, content: o.content });
  const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60, k = 1 / (1 + Math.exp(-(u - .78) * 22)); pts.push([300 + u * F.bw, 840 - k * 120]); }
  if (curveU > 0) glowLine(ctx, pts, curveU, { color: C.cream, width: 3, glowW: 16, head: true });
  F.curve = (u) => { const k = 1 / (1 + Math.exp(-(u - .78) * 22)); return [300 + u * F.bw, 840 - k * 120]; };
  return F;
}
