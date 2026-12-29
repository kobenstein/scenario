// S.32 to S.38: what comes back first. The road with its four signs, your arm, the mirror with its notes, and two ropes.
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { art, circlePts, clamp, form, halo, limb, lin, LOOK, mix, mixHex, q4, s2, W } from '../../../../bausatz/index.mjs';
import { tablet, wallSwitch } from './c_props.mjs';
import { ROADSIDE, roadFront, roadLand } from './d_body.mjs';
import { blot, chance, cord, dusk, faded, frameOf, lineOf, page, paged, smooth, step } from './f_kit.mjs';
import { plateOf, stopSign } from './road.mjs';
import { rope } from './rope.mjs';
import { body, fade, hoop, mirror, note, rim, you } from './signs.mjs';

// ── S.32 to S.34 ──
export const LANDED = [930, 1046, 850]; // where the last sign comes down
const AWAY = [ROADSIDE[0], ROADSIDE[1], ROADSIDE[2], [1312, -4000, 10]];
/** glow 0..1 = the last sign shines · jump 0..1 = it flies over the others · land = seconds since it came down · up 0..1 = you have come in from the left */
export function morningRoad(ctx, t, { glow = 0, jump = 0, land = -1, go = 0 }) {
  const far = ROADSIDE[3];
  roadLand(ctx, t, { signs: AWAY, go });
  const dim = 0.42 * glow * (1 - jump);
  if (dim > 0) { ctx.save(); ctx.globalAlpha *= dim; ctx.fillStyle = '#3a2468'; ctx.fillRect(-60, -60, W + 120, 1200); ctx.restore(); }
  if (jump <= 0) {
    if (glow > 0) { halo(ctx, far[0], far[1] - 56, 520, '#ffc24a', glow, { grain: 0.35 }); halo(ctx, far[0], far[1] - 56, 170, '#fff4c4', glow, { grain: 0.2 }); }
    stopSign(ctx, far[0], far[1], far[2] * (1 + 0.55 * glow), 3, { name: 0, side: -1, lit: 1, glow, t });
  }
  roadFront(ctx, t, { signs: ROADSIDE });
  const k = land >= 0 ? Math.exp(-3.4 * land) * Math.sin(land * 15) : 0;
  blot(ctx, 300, 1052, 210, 26, '#4a2458', 0.75);
  you(ctx, 292, 1056, 720, { t, yaw: 1.74, age: 60, stoop: 0.32 - 0.2 * clamp(land * 2), lean: -40 * k - 18 * s2(clamp(land * 3)) * Math.exp(-1.4 * Math.max(0, land)), look: 0.1, nod: 0.12, l: 0.2, r: 1, top: 0.9, shade: 0.7 });
  if (jump > 0) {
    const u = jump;
    const size = mix(far[2] * 1.55, LANDED[2], u ** 1.5);
    const x = mix(far[0], LANDED[0], s2(u)) + 200 * Math.sin(Math.PI * u);
    const y = mix(far[1], LANDED[1], u ** 1.3) - 330 * Math.sin(Math.PI * u) ** 0.9;
    if (u >= 1) blot(ctx, x, y, 170, 20, '#4a2458', 0.8);
    halo(ctx, ...plateOf(x, y, size).slice(0, 2), Math.max(size * 0.7, 520 * (1 - u)), '#ffc24a', mix(1, 0.8, u), { grain: 0.35 });
    if (u < 0.6) halo(ctx, ...plateOf(x, y, size).slice(0, 2), 170, '#fff4c4', 1 - u / 0.6, { grain: 0.2 });
    stopSign(ctx, x, y, size, 3, { side: 1, lit: 1, glow: 1, rot: 0.5 * Math.sin(Math.PI * u) * (1 - u) + 0.05 * k, t });
    if (land >= 0 && land < 0.9) for (let i = 0; i < 9; i++) { const [a] = [chance(66, 9)[i]]; const v = s2(land / 0.9); const dx = (i - 4) * 62 * v; form(ctx, circlePts(x + dx, y - 26 * Math.sin(Math.PI * v) * (0.5 + a), (22 + 20 * a) * (1 - v) + 1, 20), '#e8b48c', fade(x + dx + 20, y - 40, x + dx - 10, y, '#fff0cc', 0.8)); }
  }
}

// ── S.35 ──
export const LAB = { x: 1430, y: 110, w: 400, h: 400 };
/** The lab behind its window, cold light */
const labIn = () => art('f lab window', LAB.w, LAB.h, (c) => {
  c.scale(LAB.w / 460, LAB.h / 430);
  form(c, (q) => q.rect(0, 0, 460, 430), '#3f8f9c', fade(230, 60, 230, 430, '#d8fff4', 0.85));
  form(c, (q) => q.rect(0, 330, 460, 100), '#24506e', fade(230, 330, 230, 380, '#a8f0e0', 0.8));
  for (const [x, h, w, tone] of [[90, 150, 74, '#ffd98a'], [230, 210, 60, '#e88aa8'], [350, 130, 96, '#a8e0c4']]) {
    const flask = [[x - w * 0.18, 336 - h], [x + w * 0.18, 336 - h], [x + w * 0.18, 336 - h * 0.6], [x + w / 2, 330], [x - w / 2, 330], [x - w * 0.18, 336 - h * 0.6]];
    form(c, flask, '#8fd0d4', fade(x + w / 2, 200, x - w * 0.2, 200, '#f4fffa', 0.9));
    form(c, [[x - w * 0.34, 300 - h * 0.1], [x + w * 0.34, 300 - h * 0.1], [x + w / 2, 330], [x - w / 2, 330]], tone);
  }
  lineOf(c, [[40, 40], [420, 40]], [[16, '#f4fffa']]);
}, 1);
/** up 0..1 = the arm is raised and tight · wall, lab 0..1 = switches and window still lit · pill 0..1 = it rolls out of the picture */
export function strongArm(ctx, t, { up, wall, pill, lab }) {
  page(ctx, 'arm room', (c) => {
    dusk(c, 960, 480, 1250, [[0, '#2a2060'], [0.35, '#54408a'], [0.62, '#a06a92'], [0.85, '#e8a48c'], [1, '#ffd8a4']], { flat: 0.8, base: 0.06 });
    body(c, [[-140, 940], [W + 140, 940], [W + 140, 1220], [-140, 1220]], '#6a4672', fade(960, 930, 960, 1060, '#ffd0a0', 0.8), fade(-140, 1000, 500, 1000, '#2a2060', 0.85));
  });
  // the wall of switches
  for (let r = 0; r < 3; r++) for (let q = 0; q < 2; q++) {
    const own = s2(clamp(wall * 1.6 - 0.12 * (r * 2 + q)));
    if (own > 0) halo(ctx, 130 + q * 178, 176 + r * 246, 150, '#ff9e3c', 0.55 * own, { grain: 0.3 });
    wallSwitch(ctx, 130 + q * 178, 176 + r * 246, 206, { on: own, warm: 0.6 });
  }
  // the lab window
  ctx.save();
  ctx.fillStyle = '#17163f';
  ctx.fillRect(LAB.x, LAB.y, LAB.w, LAB.h);
  if (lab > 0) { ctx.globalAlpha *= step(lab, 24); ctx.drawImage(labIn(), LAB.x, LAB.y, LAB.w, LAB.h); }
  ctx.restore();
  frameOf(ctx, LAB, { wood: '#4a3a78', lit: mixHex('#ffcf98', '#8fe0dc', step(lab)), across: [0.5], down: [], thick: 26, sill: 26 });
  // the pill on the sill in front
  if (pill < 1) { const x = 1540 + 640 * pill ** 1.4; blot(ctx, x + 8, 1006, 96, 12, '#2a1a4c', 0.7); tablet(ctx, x, 918, 88, { tilt: 0.93, turn: 0.4 + (x - 1540) / 88, thick: 0.7, light: [-0.7, -0.7] }); }
  you(ctx, 760, 1690, 1560, { t, yaw: 0.08, age: 60, stoop: 0.08, look: 0.45 * up, nod: 0.1, arms: { l: [-80, 34, 345], r: 'down' }, l: 0.35, r: 1, top: 0.8, shade: 0.6 });
  flexed(ctx, t, up);
}
const SHOULDER = [906, 520];
/** Your arm in large: it hangs, then it comes up outwards until the fist stands over the elbow. up 0..1 */
function flexed(ctx, t, up) {
  const [a, b] = [mix(1.38, 0.13, up), mix(1.45, -1.72, up)];
  const elbow = [SHOULDER[0] + 350 * Math.cos(a), SHOULDER[1] + 350 * Math.sin(a)];
  const wrist = [elbow[0] + 268 * Math.cos(b), elbow[1] + 268 * Math.sin(b)];
  const [coat, lit, dark] = LOOK.yellow.coat;
  const k = 1 + 0.16 * up;
  const upper = limb([SHOULDER, [mix(SHOULDER[0], elbow[0], 0.5), mix(SHOULDER[1], elbow[1], 0.5) - 14 * up], elbow], [84, 82 * k, 72]);
  body(ctx, upper, coat, fade(SHOULDER[0] + 100, elbow[1] + 130, SHOULDER[0] + 100, elbow[1] - 20, dark, 0.75), fade(elbow[0] + 110, 0, elbow[0] - 60, 0, lit, 0.7), rim(upper, lit, 9, 0.45));
  hand(ctx, wrist[0], wrist[1], 430, { pose: POSE.fist, side: 'left', yaw: 12, roll: (b * 180) / Math.PI + 90, elbow, look: LOOK.yellow, t, l: 0.5, r: 1, top: 0.8, shade: 0.7 });
  body(ctx, (c) => c.arc(elbow[0], elbow[1], 70, 0, 7), coat, fade(elbow[0], elbow[1] + 90, elbow[0], elbow[1], dark, 0.75), fade(elbow[0] + 80, elbow[1] - 30, elbow[0], elbow[1], lit, 0.8));
}
/** The golden rope in the upper arm, over the sleeve. tight, shown 0..1 */
export function armRope(ctx, tight, shown) {
  if (shown <= 0) return;
  const top = 66 * tight;
  const spindle = smooth([[926, 538, 1], [985, 496 - top * 0.72], [1080, 480 - top], [1182, 500 - top * 0.72], [1252, 556, 1], [1180, 592], [1078, 604], [984, 584]]);
  halo(ctx, 1080, 500, 470, '#ffc24a', shown * tight, { grain: 0.3 });
  faded(ctx, shown, (c) => {
    const [base, bright, deep] = [mixHex('#8a7f9c', '#eda93a', step(tight)), mixHex('#c8c0d8', '#fff3b4', step(tight)), mixHex('#4a4274', '#8a4a24', step(tight))];
    body(c, spindle, base, fade(1080, 350, 1086, 520, bright, 0.95), fade(1080, 640, 1080, 520, deep, 0.85), rim(spindle, '#7a3f1c', 8, 0.8));
    c.beginPath();
    spindle(c);
    c.clip();
    for (let i = -1; i < 13; i++) { // the strands wind round it
      const x = 900 + i * 31 + 10 * (1 - tight);
      const strand = [[x - 20, 640], [x + 2, 560], [x + 36, 480], [x + 74, 400], [x + 96, 330]];
      lineOf(c, strand, [[9, deep, 0.75]], { curved: true });
      lineOf(c, strand.map(([px, py]) => [px + 9, py]), [[4.5, bright, 0.8]], { curved: true });
    }
  });
}

// ── S.36, S.37 ──
export const GLASSRIM = { x: 330, y: 500, h: 1640 };
export const PAPERS = [['hand', 1086, 60, 0.06, 350], ['chest', 1330, 330, -0.05, 350], ['suitcase', 1560, 90, 0.05, 390]];
export const ringOf = (count = 160) => Array.from({ length: count }, (_, i) => { const a = -Math.PI / 2 + (i / count) * 2 * Math.PI; return [GLASSRIM.x + GLASSRIM.h * 0.375 * Math.cos(a), GLASSRIM.y + GLASSRIM.h * 0.5 * Math.sin(a)]; });
const lastPose = (t, { flap = 0, loose = 0 }) => { const [, x, y, rot, w] = PAPERS[2]; return [x + 6 * loose, y + 26 * loose, w, rot + flap * (0.09 * Math.sin(t * 9) + 0.05) + 0.1 * loose]; };
/** The handle of the drawn suitcase on the page */
export const handleOf = (t, state) => {
  const [x, y, w, rot] = lastPose(t, state);
  const [ca, sa] = [Math.cos(-0.62), Math.sin(-0.62)];
  const [cos, sin] = [Math.cos(rot), Math.sin(rot)];
  return [[32, 10], [43, 10], [43, -10], [32, -10]].map(([a, b]) => { const [u, v] = [((-12 + a * ca - b * sa) * w) / 100, ((45 + a * sa + b * ca) * w) / 100]; return [x + u * cos - v * sin, y + u * sin + v * cos]; });
};
const pin = (ctx, x, y, r) => { blot(ctx, x + 6, y + 12, r * 1.2, r * 0.7, '#1c123c', 0.7); body(ctx, (c) => c.arc(x, y, r, 0, 7), '#d99a3a', fade(x + r, y - r, x - r * 0.4, y + r * 0.3, '#fff4c4', 0.95)); };
/** wait 0..1 = hand and chest lie in the half dark · flap 0..1 = the third one flutters · loose 0..1 = its pin gives way · handle(ctx) = false: without the third drawing */
export function notesAtMirror(ctx, t, { wait = 1, flap = 0, loose = 0, third = 1 }) {
  page(ctx, 'mirror wall', (c) => {
    dusk(c, 1780, 220, 1250, [[0, '#1c1746'], [0.3, '#3a2b6c'], [0.56, '#7a5488'], [0.82, '#e0a088'], [1, '#ffe0a8']], { flat: 0.85, base: 0.05 });
    for (let i = 0; i < 9; i++) for (let k = 0; k < 6; k++) form(c, (q) => q.roundRect(640 + i * 168, -120 + k * 208, 160, 200, 8), 'rgba(40,24,80,.16)', fade(640 + i * 168 + 160, -120 + k * 208, 640 + i * 168 + 60, k * 208, '#ffe0b0', 0.16));
  });
  const m = GLASSRIM;
  page(ctx, 'mirror near', (c) => mirror(c, m.x, m.y, m.h, { lit: 0.5, glow: 0, inside: (q, w, h) => { form(q, (p) => p.rect(-w, -h, 2 * w, 2 * h), '#221b52', fade(w * 0.55, -h * 0.3, -w * 0.1, h * 0.1, '#7a5488', 0.7)); } }));
  ctx.save(); // you in the dark glass, only just seen
  ctx.beginPath();
  ringOf().forEach((q) => ctx.lineTo(...q));
  ctx.clip();
  you(ctx, 470, 1610, 1420, { t, yaw: 0.5, age: 60, stoop: 0.25, look: 0.4, l: 0, r: 0.6, top: 0.15, shade: 0.9, dark: 0.82 });
  ctx.restore();
  for (const [i, [kind, x, y, rot, w]] of PAPERS.entries()) {
    const last = i === 2;
    if (last && third <= 0) continue;
    const slide = last ? loose : 0;
    const [px, py, , angle] = last ? lastPose(t, { flap, loose }) : [x, y, w, rot];
    note(ctx, px, py, w, kind, { t, tape: false, rot: angle, flutter: last ? 0.25 + 0.75 * flap : 0.12, curl: last ? 0.3 + 0.4 * flap : 0.2, lit: last ? 1 : mix(1, 0.42, wait), glow: last ? 0.35 * flap : 0, paper: 1 });
    pin(ctx, px + 3 * slide * Math.sin(t * 21), py + 20 - 10 * slide, 17);
  }
}

// ── S.38 ──
export const KEPT = [606, 200]; // x and width of the whole rope: it becomes the cord of the next picture
export const OTHER = [1352, 178];
const STRANDS = 16;
/** made = how many strands the hoop has set in so far, 0 … 16 · first, second 0..1 = the ropes are there */
export function twoRopes(ctx, t, { made = 0, left = 1, right = 1, slide = 0, work = 0 }) {
  page(ctx, 'ropes wall', (c) => dusk(c, 760, 460, 1150, [[0, '#251f66'], [0.4, '#4a3c92'], [0.7, '#8a62a8'], [1, '#e8a890']], { flat: 0.95, base: 0.08 }));
  if (left > 0) {
    halo(ctx, KEPT[0], 520, 620, '#ffb84a', 0.6 * left, { grain: 0.35 });
    faded(ctx, left, (c) => rope(c, [[KEPT[0] - 5, -120], [KEPT[0], 480], [KEPT[0] + 5, 1200]], KEPT[1], { strands: 16, turns: 3.6, gold: 1, taut: 1, count: 130, t }));
  }
  if (right > 0) {
    ctx.save();
    ctx.translate(slide, 0);
    const [x, w] = OTHER;
    const order = (i) => (i * 7) % STRANDS;
    const mend = (i) => s2(clamp(made - order(i)));
    const y = 560 - 260 * Math.sin(work * 2.1);
    faded(ctx, right, (c) => {
      hoop(c, x, y, 250, { tilt: 0.24, part: 'back', lit: 1, t, thick: 0.034 });
      rope(c, [[x - 5, -120], [x, 480], [x + 5, 1200]], w, { strands: STRANDS, turns: 3.2, gold: (i) => 0.7 * mend(i), taut: 0.45, broken: (i) => 1 - mend(i), count: 130, t });
      const now = made % 1; // the fibre that is on its way in
      if (made > 0 && made < STRANDS) { const e = s2(now); const from = [x + 250 * Math.cos(made * 2), y + 60 * Math.sin(made * 2)]; lineOf(c, [from, [mix(from[0], x, e), mix(from[1], y - 40, e)], [x + 20 * Math.sin(made * 3), y - 210 * e]], [[13, '#7a3f2c', 0.6], [8, '#ffd27a'], [3, '#fffbe4']], { curved: true }); }
      hoop(c, x, y, 250, { tilt: 0.24, part: 'front', lit: 1, t, thick: 0.034 });
    });
    ctx.restore();
  }
}
/** How far the work on both ropes has come at t */
export const ropesAt = (t, s) => { const [keep, no, rebuild] = [s.r('S.38') + 0.8, s.T.G('no future', 0, s.r('S.38')), s.T.G('rebuild', 0, s.r('S.38'))]; return { made: 7.4 * lin(no - 0.3, s.b + 0.4, t), work: t - rebuild, right: s2(lin(keep + 0.7, no + 0.2, t)) }; };
/** Border S.38 → S.39: the other rope leaves to the right, the whole one grows thin and hangs as the cord of the curtain */
export function ropeToCord(ctx, u, before, after, t, s) {
  const e = q4(lin(0.05, 0.86, u));
  twoRopes(ctx, t, { ...ropesAt(t, s), left: 0, slide: 1100 * s2(lin(0, 0.5, u)) ** 1.4 });
  halo(ctx, KEPT[0], 520, 620, '#ffb84a', 0.6 * (1 - s2(lin(0, 0.4, u))), { grain: 0.35 });
  faded(ctx, s2(lin(0.32, 0.8, u)), (c) => paged(c, after));
  const wide = mix(KEPT[1], 15, e ** 0.6);
  const low = mix(1200, 800, e);
  if (u < 0.99) faded(ctx, 1 - s2(lin(0.84, 0.98, u)), (c) => { c.save(); c.beginPath(); c.rect(0, mix(-20, 40, e), W, low + 20); c.clip(); if (wide > 34) rope(c, [[KEPT[0] - 5, -120], [KEPT[0], 480], [KEPT[0] + 5, low]], wide, { strands: 16, turns: mix(3.6, 9, e), gold: 1, taut: 1, count: 130, t }); else cord(c, [[KEPT[0], 0], [KEPT[0], 400], [KEPT[0], low]], wide); c.restore(); });
}
