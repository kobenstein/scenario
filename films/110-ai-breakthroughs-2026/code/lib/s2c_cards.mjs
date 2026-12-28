// 2.68 and 2.69: over Catherine Brownstein's shoulder. She holds the cards with the answers close to her chest. Opposite, the cyan line turns up one card after another, and she lays hers beside it: the same, the same, the same.
// The last pair does not match. She leans in, and the odd card rises, turns its back to us and is the screen for clip C2.
import { art, at, bk, form, H, halo, limb, lin, mix, orb, osc, personF, plate, q4, s2, sh, type, W } from '../../../../bausatz/index.mjs';
import { aim, hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { line } from './line.mjs';
import { GOLD, WHO } from './look.mjs';
import { box, camera, graded, laid, onQuad, sinking } from './s2c_parts.mjs';
import { handArm } from './s4b_parts.mjs';

const CARD = [0.5, 0.281]; // metres, 16:9 like the clip that comes out of it
const cam = camera({ eye: [0.16, 1.34, 1.72], at: [0.1, 0, -0.12], f: 1560, cy: 560 });

// ── cards: bands like the ones in a gene ──
const BANDS = [
  [[0.08, 0.05, 0], [0.18, 0.11, 1], [0.36, 0.03, 0], [0.44, 0.08, 2], [0.6, 0.05, 1], [0.7, 0.14, 0], [0.9, 0.04, 2]],
  [[0.06, 0.12, 2], [0.24, 0.04, 0], [0.33, 0.04, 0], [0.46, 0.12, 1], [0.66, 0.05, 2], [0.76, 0.04, 0], [0.86, 0.08, 1]],
  [[0.1, 0.04, 1], [0.2, 0.04, 1], [0.32, 0.16, 0], [0.55, 0.06, 2], [0.68, 0.04, 1], [0.78, 0.13, 2]],
  [[0.07, 0.09, 1], [0.22, 0.05, 2], [0.34, 0.1, 0], [0.52, 0.04, 1], [0.62, 0.12, 2], [0.82, 0.09, 0]],
  [[0.07, 0.05, 0], [0.18, 0.15, 2], [0.42, 0.05, 1], [0.54, 0.05, 1], [0.66, 0.05, 0], [0.77, 0.15, 1]],
];
const INKS = ['#5a2a52', '#c2607a', '#1f6d5e'];
const face = (kind) => art(`2c card ${kind}`, 960, 540, (c) => {
  form(c, (q) => q.roundRect(4, 4, 952, 532, 40), '#f2e6cf', sh(1000, -40, 420, 260, '#fffaf0', 0.95), sh(-40, 580, 260, 360, '#c7a183', 0.6));
  c.save();
  c.beginPath();
  c.roundRect(60, 96, 840, 348, 22);
  c.clip();
  form(c, box(60, 96, 840, 348), '#dcc9ad');
  for (const [x, w, ink] of BANDS[kind]) form(c, box(60 + 840 * x, 90, 840 * w, 360), INKS[ink], sh(60 + 840 * (x + w), 60, 60 + 840 * x, 260, '#ffd9c0', 0.35));
  c.restore();
}, 0.8);
const back = () => art('2c card back', 960, 540, (c) => {
  form(c, (q) => q.roundRect(4, 4, 952, 532, 40), '#1c1a3e', sh(1000, -60, 380, 260, '#6a5aa6', 0.7), sh(-40, 600, 300, 300, '#0a0a20', 0.8));
  form(c, (q) => { q.roundRect(38, 38, 884, 464, 26); q.roundRect(50, 50, 860, 440, 20); }, '#6f63ad');
  c.save();
  c.beginPath();
  c.roundRect(62, 62, 836, 416, 16);
  c.clip();
  for (let i = -6; i < 22; i++) form(c, limb([[i * 60, 40], [i * 60 + 210, 270], [i * 60 + 30, 520]], [2.4, 2.4, 2.4]), '#4c447f');
  c.restore();
}, 0.8);

/** The four corners of a card on the screen: far left, far right, near right, near left of the side that is up */
function cornersOf([x, z], turned, { lift = 0, tilt = 0 } = {}) {
  const angle = Math.PI * turned;
  const [half, deep] = [CARD[0] / 2, CARD[1] / 2];
  const up = lift + deep * Math.abs(Math.sin(angle));
  const put = (u, v) => { const [px, pz] = [u * half, v * deep * Math.cos(angle)]; return cam.put([x + px * Math.cos(tilt) - pz * Math.sin(tilt), up + v * deep * -Math.sin(angle) + 0.002, z + px * Math.sin(tilt) + pz * Math.cos(tilt)]); };
  const flip = turned > 0.5 ? -1 : 1;
  return [put(-1, -flip), put(1, -flip), put(1, flip), put(-1, flip)].map((p) => p.slice(0, 2));
}
/** Its shadow on the table falls to the left, away from the lamp. up = metres above the table, flat = share of its depth that throws it */
function shadowUnder(ctx, [x, z], up, flat, a) {
  if (a <= 0) return;
  const low = (u, v) => cam.put([x + (u * CARD[0]) / 2 - 0.05 - 0.55 * up, 0.001, z + (v * CARD[1] * flat) / 2 + 0.03]).slice(0, 2);
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, [low(-1, -1), low(1, -1), low(1, 1), low(-1, 1)], '#04140f');
  ctx.restore();
}
/** A card on or over the table: middle [x, z], turned 0 = its back is up … 1 = its face is up, lift in metres, tilt in radians on the table */
function card(ctx, kind, [x, z], turned, { lift = 0, tilt = 0, glow = 0 } = {}) {
  const angle = Math.PI * turned;
  const [half, deep] = [CARD[0] / 2, CARD[1] / 2];
  const up = lift + deep * Math.abs(Math.sin(angle));
  const shown = turned > 0.5;
  shadowUnder(ctx, [x, z], up, Math.max(0.12, Math.abs(Math.cos(angle))), 0.62);
  if (glow > 0) { const [a, b, k] = cam.put([x, 0, z]); halo(ctx, a, b, 0.42 * k, GOLD.base, 0.8 * glow, { flat: 0.62 }); }
  onQuad(ctx, shown ? face(kind) : back(), cornersOf([x, z], turned, { lift, tilt }), { nu: 5, nv: 4 });
}

// ── the table, the lamp, the name ──
const table = () => art('2c card table', W + 80, H + 80, (c) => {
  c.translate(40, 40);
  c.drawImage(plate(W + 80, H + 80, (x, y) => 0.1 + 0.2 * Math.exp(-(((x - 1500) / 700) ** 2) - ((y - 60) / 260) ** 2), [[0, '#170d1c'], [0.5, '#472642'], [1, '#8a5a6a']], { grain: 0.3, seed: 268 }), -40, -40); // the dark room
  const back2 = -1.5;
  cam.face(c, [[-3, 0, 1.4], [3, 0, 1.4], [3, 0, back2], [-3, 0, back2]], '#17453a', cam.sh([0.75, 0, -0.5], [-1.4, 0, 0.9], '#6fc09a', 0.9), cam.sh([-1.9, 0, 1.2], [-0.2, 0, 0.2], '#061c1a', 0.8));
  cam.face(c, [[-3, 0, back2], [3, 0, back2], [3, -0.12, back2], [-3, -0.12, back2]], '#6b3f30');
  cam.face(c, [[-3, 0, back2 + 0.05], [3, 0, back2 + 0.05], [3, 0, back2], [-3, 0, back2]], '#a8683f', cam.sh([0.9, 0, back2], [-1.5, 0, back2], '#ffd79a', 0.8));
  const [lx, ly, lk] = cam.put([0.7, 0, -0.42]);
  halo(c, lx, ly, 1.0 * lk, '#ffe6a8', 0.7, { flat: 0.5 });
});
const lamp = () => art('2c card lamp', 760, 460, (c) => {
  form(c, limb([[770, 40], [600, 60], [470, 150]], [15, 15, 13]), '#3b2a44', sh(600, 0, 600, 80, '#c69ab0', 0.7));
  form(c, [[330, 110], [560, 110], [690, 330], [190, 330]], '#1f6d5e', sh(180, 330, 420, 200, '#a8ecc8', 0.75), sh(700, 200, 520, 220, '#07241f', 0.7));
  form(c, (q) => q.ellipse(440, 330, 250, 42, 0, 0, 7), '#fff0c0', orb(440, 330, 210, '#fffdf0', 1));
});
/** The plate with her name stands on the table, the letters are cut in brass */
function nameplate(ctx, a) {
  if (a <= 0) return;
  const [[x0, y0], [x1, y1]] = [cam.put([-0.32, 0, -1.02]), cam.put([1.1, 0, -1.02])];
  const [w, h] = [x1 - x0, 158];
  const y = Math.max(y0, y1);
  ctx.save();
  ctx.globalAlpha *= Math.min(1, a * 2);
  halo(ctx, (x0 + x1) / 2 - 60, y + 6, w * 0.6, '#04140f', 0.8, { op: 'source-over', flat: 0.1 });
  ctx.translate(x0, y - h * mix(0.2, 1, a));
  ctx.scale(1, mix(0.2, 1, a));
  form(ctx, [[-14, h], [w + 14, h], [w, 0], [0, 0]], '#8a6230', sh(w, -30, w * 0.4, 120, '#ffe3a0', 0.9), sh(0, h + 30, w * 0.3, h * 0.4, '#3e2718', 0.6));
  type(ctx, 'CATHERINE BROWNSTEIN', w / 2, 82, { size: 72, align: 'center', color: '#2c1520' });
  type(ctx, 'GENETICIST, BOSTON', w / 2, 128, { size: 28, font: 'sans', weight: 700, sp: 7, align: 'center', color: '#3e2028' });
  ctx.restore();
}
const caption = () => art('2c card caption', 1500, 260, (c) => {
  type(c, '20', 10, 210, { size: 260, color: '#eaf6dc' });
  type(c, 'SOLVED', 320, 112, { size: 104, font: 'sans', weight: 700, sp: 12, color: '#eaf6dc' });
  type(c, 'CASES', 320, 212, { size: 104, font: 'sans', weight: 700, sp: 12, color: '#eaf6dc' });
}, 0.8);

const COLUMNS = [-0.42, 0.14, 0.7];
const [THEIRS, HERS] = [-0.56, -0.2];
const LAST = [0.32, 0.3];
const ODD = [LAST[0] + 0.3, LAST[1] - 0.04, 0.06]; // hers that does not match: x, z, turned by
/** When the line turns up card i, and when hers lies beside it */
const beats = (s) => [s.w('named') + 0.25, s.w('Catherine') + 1.0, s.w('tested') + 0.72];
const FAN = [0, 1, 2, 3, 4];
/** Her fan: five cards, their faces to her and to us. given = how many have left it, a broken number while one is being drawn out */
function fan(ctx, t, s, given) {
  FAN.forEach((k) => {
    const out = lin(4 - k, 5 - k, given);
    if (out >= 1) return;
    ctx.save();
    ctx.globalAlpha *= 1 - out;
    ctx.translate(742, 1130);
    ctx.rotate(-0.72 + 0.3 * k + 0.012 * Math.sin(t * 1.4 + k));
    ctx.translate(0, -170 * out);
    form(ctx, [[-94, -410], [84, -420], [92, -96], [-88, -90]], '#0c0a1c');
    ctx.translate(0, -404);
    ctx.rotate(Math.PI / 2);
    ctx.drawImage(face([3, 0, 1, 2, 4][k]), 0, -92, 327, 184);
    ctx.restore();
  });
}
/**
 * Brownstein from behind, close to us, and her right arm that lays the cards. reach = where her fingertips are, near 0..1 = how far they are from the cards in her other hand.
 * The upper arm hangs beside her, the elbow follows the hand, and the forearm comes up from behind the fan
 */
function brownstein(ctx, t, s, lean, reach, near) {
  const look = WHO.brownstein.look;
  const [x, y, h] = [300 + 110 * lean, 2230 - 40 * lean + 3 * Math.sin(t * 1.6), 2150];
  personF(ctx, x, y, h, { ...WHO.brownstein, t, back: 1, turn: mix(0.5, 0.62, lean) + 0.2 * near, nod: mix(-0.15, -0.5, lean), lean: 26 * lean + 14 * near, arms: 'none', l: 0.15, r: 1, shade: 0.85 });
  const shoulder = [x + 0.088 * h, y - 0.742 * h];
  const [far, high] = [reach[0] - shoulder[0], reach[1] - shoulder[1]];
  const long = Math.hypot(far, high);
  const deep = Math.sqrt(Math.max(90 ** 2, 480 ** 2 - (long / 2) ** 2)); // both halves of the arm are 480 px
  const elbow = [shoulder[0] + far / 2 - (high / long) * deep, shoulder[1] + high / 2 + (far / long) * deep];
  const points = (Math.atan2(reach[1] - elbow[1], reach[0] - elbow[0]) * 180) / Math.PI + 90;
  const options = { look, side: 'right', pose: mixPose(POSE.pinch3, POSE.pat, near * 0.6), yaw: 176, pitch: -24, roll: points, l: 0.1, r: 0.9, top: 0.3, shade: 0.8, sleeve: 46, t };
  const palm = aim(reach, 'middle', 300, options);
  handArm(ctx, look, shoulder, elbow, palm, 104, 300, options);
}
const beside = (t, begin) => { // 0 → 1 a card on its way from her hand to its place, and 1 → 0 the hand on its way back
  const go = q4(lin(begin - 0.5, begin, t));
  const home = q4(lin(begin + 0.06, begin + 0.55, t));
  return { go, home, near: s2(lin(0, 0.34, go)) * (1 - home), out: lin(begin - 0.5, begin - 0.26, t) };
};

/** Where the odd card is while it rises: the four corners on the screen, 0..1 */
const SCREEN = [604, 262, 712];
export { SCREEN as C2_SCREEN };
export const cards = graded(theSame, { x: 1240, y: 420, r: 1250, near: '#f2eee6', far: '#6a6480' });
function theSame(ctx, t, s) {
  const one = s.r('2.69');
  const odd = s.w('match') - 0.28;
  const lean = q4(lin(odd - 0.35, odd + 0.8, t));
  const rise = q4(lin(odd + 0.36, odd + 0.98, t));
  ctx.save();
  const push = 1 + 0.07 * lin(s.a - 0.5, one + 0.4, t) + 0.06 * lean;
  ctx.translate(1060, 640);
  ctx.scale(push, push);
  ctx.translate(-1060, -640);
  ctx.drawImage(table(), -40, -40);
  nameplate(ctx, at(t, s.w('Catherine') - 0.35, 0.5, bk));
  const told = q4(lin(s.w('cases') - 0.15, s.w('cases') + 0.35, t)) * (1 - q4(lin(one - 1.05, one - 0.65, t))); // gone before the last pair comes to lie there
  if (told > 0) {
    ctx.save();
    ctx.globalAlpha *= told;
    laid(ctx, cam, caption(), [0.52, 0.001, 0.19 + 0.12 * (1 - told)], [1.2, 0, 0], [0, 0, 0.25], { nu: 8, nv: 4 });
    ctx.restore();
  }
  let given = 0;
  let near = null;
  const when = beats(s);
  when.forEach((begin, i) => {
    const turned = s2(lin(begin - 0.2, begin + 0.22, t));
    const mine = beside(t, begin + 0.62);
    const come = q4(lin(s.a - 0.5 + 0.14 * i, s.a + 0.25 + 0.14 * i, t));
    const same = at(t, begin + 0.62, 0.3, s2) * (1 - 0.65 * at(t, begin + 1.0, 0.7, s2));
    if (come > 0) card(ctx, i, [COLUMNS[i] + 1.6 * (1 - come), THEIRS], turned, { tilt: 0.02 * (i - 1), glow: same });
    if (turned > 0 && turned < 1) lineAt(ctx, t, COLUMNS[i], THEIRS);
    if (mine.out > 0) {
      given += mine.out;
      const [x, z] = [mix(-0.5, COLUMNS[i], mine.go), mix(0.62, HERS, mine.go)];
      ctx.save();
      ctx.globalAlpha *= mine.out;
      card(ctx, i, [x, z], 1, { lift: 0.26 * Math.sin(Math.PI * mine.go) + 0.1 * (1 - mine.go), tilt: 0.5 * (1 - mine.go) - 0.015 * i, glow: same });
      ctx.restore();
      if (mine.near > 0.02) near = [cam.put([x + 0.02, 0.03, z + 0.1]), mine.near];
    }
  });
  // the last pair
  const open = s2(lin(one - 0.28, one + 0.14, t));
  const slide = q4(lin(one - 0.75, one - 0.2, t));
  if (slide > 0) {
    const at0 = [LAST[0] + 1.9 * (1 - slide) - 0.27, LAST[1] - 0.06];
    card(ctx, 3, at0, open, { tilt: -0.03 });
    if (open > 0 && open < 1) lineAt(ctx, t, at0[0], at0[1]);
    const mine = beside(t, odd - 0.02);
    if (mine.out > 0) {
      given += mine.out;
      const [x, z] = [mix(-0.5, ODD[0], mine.go), mix(0.62, ODD[1], mine.go)];
      ctx.save();
      ctx.globalAlpha *= mine.out;
      if (rise <= 0) card(ctx, 4, [x, z], 1, { lift: 0.2 * Math.sin(Math.PI * mine.go), tilt: ODD[2] });
      else shadowUnder(ctx, ODD, 0.4 * rise, 1, 0.62 * (1 - lin(0, 0.6, rise))); // it leaves the table, and its shadow with it
      ctx.restore();
      if (mine.near > 0.02) near = [cam.put([x + 0.02, 0.03, z + 0.1]), mine.near];
    }
  }
  ctx.drawImage(lamp(), 1378, -110 + osc(t, 3), 760, 460);
  const rest = [900 - 22 * given + osc(t, 6, 2), 742 + 58 * given + osc(t, 5)]; // at the outermost card of the fan, ready to draw it
  const there = near ? near[1] : 0;
  const tips = near ? [mix(rest[0], near[0][0], there), mix(rest[1], near[0][1], there) - 60 * Math.sin(Math.PI * there)] : rest;
  brownstein(ctx, t, s, lean, tips, there);
  fan(ctx, t, s, Math.min(4, given));
  hand(ctx, 760, 1040, 340, { look: WHO.brownstein.look, side: 'left', pose: POSE.fold, yaw: 160, pitch: 10, roll: 24, elbow: [420, 1500], l: 0.1, r: 0.9, shade: 0.8, t });
  ctx.restore();
  // the odd card comes up to us and turns its back
  if (rise > 0) {
    const lies = cornersOf(ODD, 1, { tilt: ODD[2] }).map(([x, y]) => [1060 + (x - 1060) * push, 640 + (y - 640) * push]); // exactly as it lay
    const start = [0, 1].map((i) => lies.reduce((sum, p) => sum + p[i], 0) / 4);
    const spin = lin(0.3, 1, rise);
    const [cx, cy] = [mix(start[0], SCREEN[0] + SCREEN[2] / 2, rise), mix(start[1], SCREEN[1] + (SCREEN[2] * 9) / 32, rise)];
    const turn = Math.abs(Math.cos(Math.PI * spin));
    const slant = 40 * Math.sin(Math.PI * spin);
    halo(ctx, cx - 60, cy + 90, mix(300, SCREEN[2] * 0.8, rise), '#04140f', 0.7 * rise, { op: 'source-over', flat: 0.7 });
    const quad = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v], i) => [
      cx + mix(lies[i][0] - start[0], (u * SCREEN[2]) / 2, rise) * turn,
      cy + mix(lies[i][1] - start[1], (v * SCREEN[2] * 9) / 32, rise) + u * v * -slant,
    ]);
    onQuad(ctx, spin < 0.5 ? face(4) : back(), quad, { nu: 6, nv: 4 });
  }
}
/** The cyan line lies along the front edge of the card that it turns up */
function lineAt(ctx, t, x, z) {
  const [a, b] = [cam.put([x - 0.29, 0.16, z + 0.02]), cam.put([x + 0.29, 0.16, z + 0.02])];
  line(ctx, [a.slice(0, 2), b.slice(0, 2)], { t, w: 6 });
}

/** 2.67 → 2.68: from the window with the files we go down to her table */
export const windowToTable = sinking(0.5, 1.1);
