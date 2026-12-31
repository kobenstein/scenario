// Who pays, and why (5.56). Fair does not pay the rent (5.57). And the hole is still there (5.58, 5.59).
import { art, form, halo, lin, mix, orb, P, personS, q4, rgba, s2, sh, stage, STRIDE, trace, type, W, H, xo } from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { chances, CLIP, clipboard, clipPoint, floorEye, pillar, placed, WHO, writingHand } from './signs.mjs';
import { floorWords } from './s2_parts.mjs';
import { filmed, rect, settle, track } from './s4_parts.mjs';
import { night, PRINT, SEA, sheet, smallPrint } from './s5b_parts.mjs';

// ── 5.56 · the clipboard ──
const PAD = { x: 960, y: 566, w: 900, rot: -0.06 };
export const clipShot = filmed(track((s) => [[s.a - 0.7, 1010, 510, 0.9], [s.w('who should') + 0.2, 980, 506, 0.95, (u) => u], [s.w('and why') + 0.1, 960, 514, 0.97], [s.b + 0.8, 950, 518, 0.985, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(night('desk by night', 2700, 1500, [[1240, 760, 620, 1.3, 0.62]], { stops: [[0, '#120f1c'], [0.3, '#2c2230'], [0.6, '#6b4632'], [0.85, '#b9814a'], [1, '#efc07a']], seed: 556 }), -360, -160);
  for (let i = 0; i < 7; i++) form(ctx, rect(-360, 40 + i * 190, 2700, 5), rgba('#120f1c', 0.4));
  const first = lin(s.w('who should') + 0.1, s.w('should pay') + 0.55, t);
  const second = lin(s.w('and why') - 0.1, s.w('and why') + 0.75, t);
  clipboard(ctx, PAD.x, PAD.y, PAD.w, { rot: PAD.rot, heads: [0, 0, 0], pen: false, t, den: 1.5, rows: [
    { col: 'all', at: 0.1, text: 'WHO PAYS', size: 116, bold: true },
    { col: 'all', at: 2.4, text: 'OWNERS', size: 176, hand: true, a: first },
    { col: 'all', at: 4.3, text: 'WHY', size: 116, bold: true, a: 1 },
    { col: 'all', at: 6.6, text: 'IT’S FAIR', size: 176, hand: true, a: second }] });
  const line = second > 0 ? 6.6 : 2.4;
  const share = second > 0 ? second : first;
  const wide = second > 0 ? 580 : 570;
  const down = clipPoint(PAD, CLIP.cols[0] + wide * share, CLIP.first + line * CLIP.step - 50 + 34 * Math.sin(share * 40));
  const back = settle(0.92, 1, first) * (1 - settle(0, 0.05, second));
  const next = clipPoint(PAD, CLIP.cols[0], CLIP.first + 6.6 * CLIP.step - 50);
  const travel = second > 0 ? 0 : s2(lin(s.w('should pay') + 0.55, s.w('and why') - 0.1, t));
  const start = settle(s.a - 0.4, s.w('who should') + 0.1, t);
  const x = mix(down[0], next[0], travel) + 420 * (1 - start) + 200 * lin(s.b + 0.05, s.b + 0.6, t);
  const y = mix(down[1], next[1], travel) + 330 * (1 - start) + 60 * lin(s.b + 0.05, s.b + 0.6, t);
  writingHand(ctx, x, y, 470, { t, lift: Math.max(back, 1 - start), moving: (share > 0 && share < 1) ? 1 : 0, look: WHO.you.look });
});

// ── 5.57 · the landlord ──
/** What stands still at the door: lamp, banister, the door itself. Painted once */
const doorway = () => art('129f doorway', 2720, 1500, (ctx) => {
  ctx.translate(400, 210);
  form(ctx, rect(312, 296, 36, 70), '#6b4632', sh(306, 0, 340, 0, '#ffd9a0', 0.8));
  form(ctx, [[250, 300], [410, 300], [376, 190], [284, 190]], '#c98f3f', sh(0, 306, 0, 200, P.g0, 0.95));
  for (let i = 0; i < 9; i++) form(ctx, rect(-60 + i * 130, 760 + i * 34, 16, 700), '#17324a', sh(-66 + i * 130, 0, -46 + i * 130, 0, '#d8a878', 0.5));
  form(ctx, [[-400, 652], [1140, 1055], [1140, 1095], [-400, 692]], '#4a3440', sh(300, 780, 260, 860, '#f0c088', 0.7));
  // the bill for the flat, on the door behind
  form(ctx, rect(1130, -210, 860, 1500), '#5a3a34', sh(2000, -200, 1300, 500, '#d8a070', 0.6), sh(1100, 0, 1260, 0, SEA.ink, 0.6));
  for (const y of [-120, 700]) form(ctx, rect(1220, y, 680, 700), null, sh(1210, y - 10, 1400, y + 200, SEA.ink, 0.45), sh(1920, y + 720, 1740, y + 520, '#e8b480', 0.35));
}, 1.1);
export const rentShot = filmed(track((s) => [[s.a - 0.7, 1010, 520, 1.0], [s.w('being fair') + 0.2, 960, 540, 1.06, (u) => u], [s.w('cover') + 0.3, 1010, 510, 1.08], [s.b + 0.8, 1030, 505, 1.12, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(night('at the door', 2700, 1500, [[1700, 420, 560, 1.1, 0.42], [900, 1000, 480, 1.4, 0.24]], { seed: 557 }), -390, -210);
  // the stairwell: a lamp on the wall, a banister that goes down
  halo(ctx, 330, 250, 620, P.amber, 0.42 + 0.03 * Math.sin(t * 2.3));
  ctx.drawImage(doorway(), -400, -210, 2720, 1500);
  placed(ctx, 1560, 60, 1, 0.03 + 0.012 * Math.sin(t * 1.9), (c) => { sheet(c, -290, 0, 580, 560, { off: 18 }); type(c, 'RENT', 0, 190, { size: 190, align: 'center', color: PRINT }); smallPrint(c, -220, 260, 440, 6, { step: 42, thick: 12, a: 0.4, seed: 5 }); });
  form(ctx, (q) => q.arc(1580, 84, 15, 0, 7), P.g3, orb(1574, 78, 16, P.g0, 0.9));
  // his open hand waits
  const laid = settle(s.w('being fair') + 0.1, s.w('fair doesn') + 0.25, t);
  const weigh = 16 * Math.sin((t - s.w('doesn')) * 5.2) * lin(s.w('doesn'), s.w('doesn') + 0.3, t) * Math.exp(-0.5 * Math.max(0, t - s.w('doesn')));
  const [px, py] = [980, 760 + weigh + 10 * laid];
  const landlord = WHO.grandpa.look;
  hand(ctx, px, py, 640, { look: landlord, side: 'right', pose: mixPose(POSE.flat, POSE.bowl, 0.35), ...turnTo([-1, -0.1, 0.35], [0, -0.9, 0.45]), elbow: [2100, 1240], t, l: 0.4, r: 0.9, top: 0.9, shade: 0.65 });
  const slip = (c, a) => { form(c, rect(-170 + 8, -92 + 14, 340, 184), rgba(SEA.ink, 0.3 * a)); sheet(c, -170, -92, 340, 184, { shadow: 0 }); type(c, 'FAIR', 0, 48, { size: 140, align: 'center', color: '#2b46a8' }); };
  // yours lays FAIR into it
  const go = settle(s.a - 0.4, s.w('being fair') + 0.25, t);
  const off = settle(s.w('fair doesn') + 0.2, s.w('cover') + 0.3, t);
  const slipAt = [mix(520, px - 90, go), mix(200, py - 96, go)];
  placed(ctx, ...slipAt, 1, mix(-0.3, -0.05, go) + weigh * 0.003, (c) => { c.transform(1, 0, -0.18 * go, mix(1, 0.62, go), 0, 0); slip(c, go); });
  const [hx, hy] = [slipAt[0] - 200 - 420 * off, slipAt[1] - 60 - 230 * off];
  hand(ctx, hx, hy, 520, { look: WHO.you.look, side: 'right', pose: mixPose(POSE.pinch, POSE.open, off), ...turnTo([0.94, 0.34, 0.1], [0.1, 0.8, 0.5]), elbow: [-500, -160], t, l: 0.5, r: 0.8, top: 0.8, shade: 0.6 });
}, (t, s) => [1000, 520, 1450, 0.32]);

// ── 5.58, 5.59 · the hole ──
const LONG = 3.6;
const PLANK = 0.55;
const SEED = 1;
const luck = chances(SEED, 199);
const pickOf = (i, k) => luck[(((i * 31 + k * 17) % 199) + 199) % 199];
const HOLE = { x: 0.7, z: 7.6 };
const PILLARS = [[-4.4, 10.6], [-2.1, 10.3], [3.6, 10.3], [5.4, 10.4], [6, 8.2], [-5, 7.6], [-3.6, 5], [5.4, 5.2], [3.4, 4], [-1.2, 3.9]];
export const holeShot = (ctx, t, s) => {
  const near = lin(s.a - 0.7, s.b + 0.6, t);
  const S = stage({ x: mix(0.9, 0.35, near), h: mix(6.6, 4.7, s2(near)), d: mix(8.4, 7, s2(near)), yh: mix(-190, -110, s2(near)), f: 1700 });
  ctx.drawImage(night('under the floor', W, H, [[960, 520, 420, 1.7, 0.2]], { seed: 558 }), 0, 0, W, H);
  const v = chances(559, 90);
  for (let i = 0; i < 45; i++) form(ctx, (q) => q.arc(300 + 1320 * v[i], 200 + 640 * v[i + 45], 1.5 + 2.5 * v[(i * 3) % 90], 0, 7), rgba(SEA.foam, 0.35 + 0.3 * Math.sin(t * 2 + i)));
  // the new pillars carry the floor on, almost to the end
  const build = lin(s.w('is this') - 0.75, s.w('is this') + 0.45, t);
  PILLARS.map(([x, z], i) => ({ x, z, i })).sort((a, b) => b.z - a.z).forEach(({ x, z, i }) => {
    const up = xo(lin(0.05 * i, 0.05 * i + 0.45, build));
    if (up <= 0) return;
    const k = S.k(z);
    const [px, top] = S.pt(x, -0.1, z);
    const long = 5 * k;
    pillar(ctx, px, top + long, 0.8 * k, long * up, { kind: i % 4 === 3 ? 'gold' : 'glass' });
  });
  floorEye(ctx, S, { x0: -14, x1: 15, z0: -6, z1: 40, plank: PLANK, long: LONG, seed: SEED, light: [1, 2, 11], tones: ['#33404e', '#b57f2c', '#f2cf78'], fog: '#0b1d36', gone: (i, k) => {
    const [cx, cz] = [(i + 0.5) * PLANK, -6 + (k + 0.5 + pickOf(i, 5)) * LONG];
    const far = (rx, rz) => Math.hypot((cx - HOLE.x) / rx, (cz - HOLE.z) / rz);
    if (far(3.5, 2.2) < 1) return 1;
    const wide = far(6.6, 4.6);
    if (wide >= 1) return 0;
    const at = 0.25 + 0.6 * wide * 0.9 - 0.2 + 0.12 * pickOf(i, k + 40);
    return 1 - q4(lin(1.02 - at, 1.3 - at, build * 1.35));
  } });
  // a dashed line where something is missing
  const mark = settle(s.w('trillions') - 0.35, s.w('trillions') + 0.2, t);
  const tight = q4(build);
  if (mark > 0) {
    ctx.save(); ctx.globalAlpha *= mark;
    Object.assign(ctx, { strokeStyle: SEA.foam, lineWidth: 6, lineCap: 'round' }); ctx.setLineDash([26, 22]); ctx.lineDashOffset = -t * 40;
    ctx.beginPath(); trace(ctx, Array.from({ length: 60 }, (_, i) => S.pt(HOLE.x + mix(4.9, 3.35, tight) * Math.cos((i / 60) * 6.2832), 0, HOLE.z + mix(3.1, 1.75, tight) * Math.sin((i / 60) * 6.2832)))); ctx.stroke(); ctx.restore();
    floorWords(ctx, S, 'TRILLIONS', HOLE.x + 0.1 * tight, HOLE.z - 0.95 + 0.06 * Math.sin(t * 2), mix(1.34, 0.98, settle(0, 0.45, build)), { color: SEA.foam, align: 'center', a: mark, long: 1.7 });
  }
  // you stand at the edge and lift a foot
  const foot = settle(s.w('is this') + 0.1, s.w('enough') + 0.3, t);
  const go = lin(s.w('is this') - 0.4, s.w('is this') + 0.55, t);
  const at = mix(-5.3, -2.95, mix(go, s2(go), 0.6));
  const [x, y] = S.pt(at, 0, 6.5);
  const k = S.k(6.5);
  const h = 2.7 * k;
  const ph = ((at + 2.95) * k) / (STRIDE * h) + 0.4 + 0.03 * Math.sin(t * 2.6) * foot; // the last step stops in the air
  form(ctx, [[x - 0.2 * k, y], [x + 0.2 * k, y], [x - 1.1 * k, y + 1.1 * k], [x - 1.6 * k, y + 0.95 * k]], rgba('#1a1230', 0.4));
  personS(ctx, x, y, h, { t, look: WHO.you.look, ph, amp: Math.max(Math.min(1, go * 8) * (go < 1 ? 1 : 0), 0.9 * settle(0.7, 1, go)), turn: 0.95, nod: -0.5 * foot, lean: 0.05 * foot + 0.02 * Math.sin(t * 3) * foot, l: 0.7, r: 0.9, front: 1, shade: 0.55 });
  ['IS', 'THIS', 'ENOUGH?'].forEach((w, i) => { const said = [s.w('is this'), s.w('this enough'), s.w('enough')][i]; const a = settle(said - 0.12, said + 0.12, t); floorWords(ctx, S, w, [-2.7, -1.55, 0.72][i], 1.0 + 0.5 * (1 - a), 1.12, { color: '#4a2412', a, long: 1.35 }); });
};
