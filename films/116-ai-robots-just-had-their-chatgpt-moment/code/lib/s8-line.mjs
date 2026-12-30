// 8.04 to 8.08: the humanoids at BMW again, the drum that turns under them, the hand that takes the quiet lunch box, and the cook after his shift with five boxes that never held a surprise.
import { art, bk, clamp, even, form, H, halo, kf, limb, lin, memo, mix, orb, osc, P, personS, plate, q4, rgba, ring, s2, scaled, sh, spline, type, W, xi } from '../../../../bausatz/index.mjs';
import { nested } from './hook-parts.mjs';
import { calm } from './s1.mjs';
import { blend, BOX, capsule, handS, lunchbox, matter, oval, part, plank, put, robotF, SHELL } from './signs.mjs';
import { drum } from './s3.mjs';
import { armsOf, around, becoming, puffs, wall } from './s6.mjs';
import { FISH, FISHY, SCALES } from './s8-cooks.mjs';
import { APRICOT, backWall, boxed, chefHat, COOKS, creep, creptTo, inside, lies, PLUM, SOOT, sunPatch, through8, TIMBER, TIMBER_DARK, TIN, vapour } from './s8.mjs';

// ── 8.04, 8.05: the line and the drum. Everything stands in one tall world, the look only draws back ──
const FLOOR = 906;
const TALL = 800;
const PITCH = 640;
const MIDDLE = 960;
const TURN = 0.93; // seconds from one part to the next
const DRUM = { y: 1330, r: 210 };
const SHEET = { w: 500, h: 236 };
const HANDS = 236; // from the middle to each hand
const PANEL = matter('#b7b2cc', '#fff0d4', '#5a5390', '#ffffff');
const LOW_SUN = [1500, 210];
const cycle = (t, s) => (((t - s.w('Same parts') + 0.1) / TURN) % 1 + 1) % 1;
/** One turn, u 0..1: every hand lifts its part and sets it down again, then the rail moves all of them on by one place. hands = how high they are, loose = how far they have let go, away = how far the rail has gone */
function work(u) {
  const loose = s2(lin(0.44, 0.52, u)) * (1 - s2(lin(0.9, 1, u)));
  return { hands: kf(u, [[0, -520], [0.2, -648, s2], [0.42, -520, xi]]) + 34 * loose, loose, holds: u < 0.46, away: s2(lin(0.5, 0.92, u)) };
}
const hall = () => art('station 8 hall', 3400, 1100, (c) => {
  c.translate(740, 100);
  form(c, plank(-760, -120, 3420, 1100), '#7c4866', sh(LOW_SUN[0], LOW_SUN[1], -300, 900, '#e39a6c', 0.7));
  for (let i = -2; i < 4; i++) { // saw-tooth roof and its high windows
    const x = i * 560 + 90;
    form(c, [[x - 30, -120], [x + 530, -120], [x + 530, 24], [x - 30, 96]], '#4b2c5e', sh(x + 530, 60, x + 200, -60, '#93566f', 0.7));
    form(c, plank(x, 110, 470, 330), '#ffd694', orb(LOW_SUN[0], LOW_SUN[1], 900, '#fff8de', 0.95), sh(x, 440, x, 250, '#f0a86e', 0.8));
    for (let k = 1; k < 5; k++) form(c, plank(x + k * 94 - 4, 110, 8, 330), '#6d4052');
    for (const y of [216, 326]) form(c, plank(x, y, 470, 8), '#6d4052');
  }
  form(c, plank(-760, 500, 3420, 14), '#51305a');
}, 0.8);
function sheetAt(ctx, x, y, lamp, a = 1) {
  const outline = even([[x - SHEET.w / 2, y - SHEET.h / 2, 1], [x + SHEET.w / 2, y - SHEET.h / 2, 1], [x + SHEET.w / 2, y + SHEET.h / 2 - 40, 1], [x + SHEET.w / 2 - 60, y + SHEET.h / 2, 1], [x - SHEET.w / 2 + 60, y + SHEET.h / 2, 1], [x - SHEET.w / 2, y + SHEET.h / 2 - 40, 1]], 150, 0.1);
  part(ctx, outline, PANEL, lamp, { edge: 0.03, wrap: 0.55 });
  for (const side of [-1, 1]) {
    form(ctx, plank(x + side * 130 - 60, y - 52, 120, 82, 20), '#4b2c5e', sh(x, y - 60, x, y + 40, '#1d1540', 0.7));
    for (const py of [-92, 80]) form(ctx, oval([x + side * 214, y + py], 9), '#4b2c5e');
  }
  return a;
}
// The drum of the music box from station 3, exactly from the side and across the whole picture. Under every place of the line it has the same pins, seven parts for one full turn.
const STEPS = 7;
const PINS = [-2, -1, 0, 1, 2].flatMap((i) => Array.from({ length: STEPS }, (_, k) => [[-200, 0], [-70, 0.16], [70, 0.16], [200, 0]].map(([dx, late]) => ({ u: (MIDDLE + i * PITCH + dx + 800) / 3520, phi: -(k / STEPS) * 2 * Math.PI - late, tall: 1, glow: 0 }))).flat());
const BRASS8 = matter('#a8703c', '#ffdf9a', '#3f2147', '#fff6d0');
const pinDrum = (ctx, at) => drum(ctx, { a: [-800, DRUM.y, DRUM.r], b: [2720, DRUM.y, DRUM.r], open: 0, turn: (at / STEPS) * 2 * Math.PI, pins: [], marks: PINS, long: 0.13, lamp: [MIDDLE, DRUM.y - 900], light: BRASS8, bands: 5, hub: false });
function underTheFloor(ctx, t, s) {
  const lamp = [MIDDLE, 700];
  form(ctx, plank(-800, FLOOR + 4, 3520, 1100), '#1d1540', orb(MIDDLE, DRUM.y - 60, 1500, '#5a2f52', 0.9));
  const at = (t - s.w('Same parts') + 0.1) / TURN;
  pinDrum(ctx, at);
  // the rods that the pins lift, one to every foot
  const lift = 30 * Math.max(0, Math.sin(Math.PI * clamp(cycle(t, s) / 0.42)));
  for (let i = -2; i < 3; i++) for (const side of [-1, 1]) {
    const x = MIDDLE + i * PITCH + side * 135;
    part(ctx, plank(x - 9, FLOOR + 60 - lift, 18, DRUM.y - DRUM.r - FLOOR - 66), TIN, lamp, { edge: 0.2 });
    part(ctx, oval([x, DRUM.y - DRUM.r - 14 - lift], 26, 15), TIN, lamp, { edge: 0.1 });
  }
  // the beam that carries the floor, with what is written on it
  part(ctx, plank(-800, FLOOR + 30, 3520, 142, 4), TIMBER_DARK, [LOW_SUN[0], -900], { edge: 0.05, deep: 90 });
  for (const [phrase, text, x] of [['Same parts', 'SAME PARTS', 580], ['same spot', 'SAME SPOT', 1400]]) {
    const on = s2(lin(s.w(phrase) - 0.12, s.w(phrase) + 0.16, t));
    if (on > 0) for (const [k, colour] of [[5, '#2a1238'], [0, '#ffe7b4']]) type(ctx, text, x, FLOOR + 143 + k + 26 * (1 - on), { size: 124, color: colour, align: 'center', a: on });
  }
}
/** The look: near to the one in the middle, then far enough to see the drum */
const lookAt = (t, s) => {
  const back = q4(lin(s.r('8.05') - 0.5, s.r('8.05') + 0.62, t));
  const size = mix(1.02, 0.625, back) * (1 + 0.02 * lin(s.r('8.05'), s.b, t));
  return { size, x: W / 2 - MIDDLE * size, y: mix(-8, 18, back) };
};
function line(ctx, t, s) {
  const look = lookAt(t, s);
  const u = cycle(t, s);
  scaled(ctx, look.x, look.y, look.size, (c) => {
    if (t > s.b - 0.1) return underTheFloor(c, t, s); // the way out is so near to the drum by now that the hall is above the picture
    c.drawImage(hall(), -740, -100, 3400, 1100);
    // shift after shift: the sun goes down and comes up again behind the glass
    const evening = [s.w('shift') + 0.1, s.w('after shift') + 0.42].reduce((most, dark) => Math.max(most, Math.exp(-(((t - dark) / 0.3) ** 2))), 0);
    if (evening > 0.01) form(c, plank(-760, -120, 3420, FLOOR + 120), rgba('#141048', 0.62 * evening));
    const sign = s2(lin(s.w('BMW') - 0.12, s.w('BMW') + 0.14, t));
    part(c, plank(-800, 52, 3520, 92, 3), TIMBER_DARK, LOW_SUN, { edge: 0.04, deep: 60 });
    if (sign > 0) {
      type(c, 'BMW', MIDDLE - PITCH / 2, 136, { size: 104, color: '#ffe7b4', a: sign, align: 'center' });
      type(c, 'SPARTANBURG', MIDDLE + PITCH / 2, 126, { size: 74, color: '#ffe7b4', a: sign, align: 'center' });
    }
    form(c, plank(-800, 640, 3520, 300), '#6d4052', sh(LOW_SUN[0], 640, 500, 1000, '#d98f6a', 0.6));
    const { hands, loose, holds, away } = work(u);
    const laid = FLOOR - 0.52 * TALL + 4;
    // the rail with its clamps, on it the parts move on
    part(c, plank(-800, laid + 92, 3520, 34, 4), SOOT, LOW_SUN, { edge: 0.14 });
    for (let i = -3; i < 4; i++) for (const side of [-1, 1]) part(c, plank(MIDDLE + i * PITCH + side * 290 - 14, laid - 64, 28, 170, 4), SOOT, LOW_SUN, { edge: 0.14 });
    for (let i = -3; i < 3; i++) sheetAt(c, MIDDLE + (i + away) * PITCH, holds ? FLOOR + (hands / 1000) * TALL + 4 : laid, LOW_SUN);
    // long shadows of the afternoon towards us
    part(c, plank(-800, FLOOR - 20, 3520, 54, 2), matter('#a86a62', '#ffd39a', '#51305a', '#fff0c8'), [LOW_SUN[0], -400], { edge: 0.1, deep: 60 });
    for (let i = -2; i < 3; i++) {
      const x = MIDDLE + i * PITCH;
      lies(c, [[x - 90, FLOOR - 6], [x + 90, FLOOR - 6], [x - 60, FLOOR + 34], [x - 300, FLOOR + 34]], 0.4);
      const arm = (side) => ({ to: [side * HANDS * (1000 / TALL) * (1 + 0.16 * loose), hands], pose: holds ? 'closed' : 'reach', bend: side, angle: side > 0 ? -2.6 : -0.54 });
      robotF(c, x, FLOOR, TALL, { who: SHELL.day, lamp: [LOW_SUN[0] + 260, -200], back: true, left: arm(-1), right: arm(1), nod: 10 * Math.sin(2 * Math.PI * u), mind: 0.8 });
    }
    if (u > 0.42 && u < 0.74) for (let i = -2; i < 3; i++) for (const side of [-1, 1]) puffs(c, MIDDLE + i * PITCH + side * 276, laid + 30, 40, (u - 0.42) * TURN, { colour: '#fff0c0', a: 0.9, seed: i + 5 + side, long: 0.28 });
    underTheFloor(c, t, s);
  });
}

// ── 8.06: the shelf. The quiet one goes first ──
const BOARD = 716;
const BOXW = 276;
const STEP = 322;
const boxAt = (i) => 960 + (i - 1.5) * STEP;
const QUIET = 2;
const ROW = [BOX.plum, BOX.petrol, BOX.apricot, BOX.lilac, BOX.slate, BOX.plum];
const LIVELY = [0.9, 1.15, 0, 1, 0.8, 1.1];
const SUN_LEFT = [-260, 60];
const beatOf = (i, t) => t * 2.1 + i * 0.37;
/** How high box i jumps just now, 0..1. The quiet one never does */
const jumping = (i, t) => LIVELY[(i + 6) % 6] * Math.max(0, Math.sin(beatOf(i, t) * Math.PI * 2)) ** 2;
/** Box i of the row, w = its width in px. angle = how it hangs from the hand, on top of its own unrest */
function rowBox(ctx, i, x, y, w, t, lamp, angle = 0) {
  const restless = LIVELY[(i + 6) % 6];
  lunchbox(ctx, x, y, w, {
    light: ROW[(i + 6) % 6], lamp, lift: (20 / BOXW) * w * jumping(i, t), angle: angle + 0.035 * restless * Math.sin(beatOf(i, t) * 7), tag: i === QUIET ? 'COOK' : null, shadow: 0,
    open: 0.14 * restless * Math.max(0, Math.sin(beatOf(i, t) * Math.PI * 2 + 0.6)) ** 3,
  });
}
const GRIP = BOARD - 1.0 * BOXW; // the handle of a box
const HATCH = { x: boxAt(QUIET), y: BOARD - 80, w: 226 }; // the opening in the wall that the quiet box hides
const LEAVE = 0.5; // seconds before the end of the shot at which the flight through it begins
const SHINE = (x, y) => 0.24 + 0.72 * around(60, 260, 1250, 0.7, 1.5)(x, y);
const NEAR_HATCH = [552, 314, 1000]; // left, top and width of the wall round it
/** The hatch in the shape of the whole picture, with the next room behind it. During the flight the way out shows that room */
function hatch(ctx, t, room) {
  const { x, y, w } = HATCH;
  const high = (w * H) / W;
  part(ctx, plank(x - w / 2 - 23, y - high / 2 - 23, w + 40, high + 40, 3), TIMBER, SUN_LEFT, { edge: 0.05 });
  form(ctx, plank(x - w / 2 - 11, y - high / 2 - 11, w + 11, high + 11), '#1d1540', sh(x - w / 2 - 11, y - high / 2, x + w, y + high, '#6d4052', 0.8)); // how thick the wall is
  if (room) inside(ctx, (c) => c.rect(x - w / 2, y - high / 2, w, high), (c) => scaled(c, x - w / 2, y - high / 2, w / W, (q) => restRoom(q, t, 0)));
}
function shelf(ctx, t, s) {
  wall(ctx, 'station 8 shelf', SHINE, APRICOT);
  const close = lin(s.b - LEAVE + 0.38, s.b - LEAVE + 0.5, t);
  if (close > 0) { // from so near the wall has a finer grain
    const [x, y, wide] = NEAR_HATCH;
    ctx.save();
    ctx.globalAlpha *= close;
    ctx.drawImage(memo('station 8 shelf near', () => plate(W, H, (px, py) => SHINE(x + (px * wide) / W, y + (py * wide) / W), APRICOT, { grain: 0.24 })), x, y, wide, (wide * H) / W);
    ctx.restore();
  }
  sunPatch(ctx, [[180, -40], [620, -40], [1180, 700], [740, 700]], 0.5);
  sunPatch(ctx, [[760, -40], [1000, -40], [1560, 700], [1320, 700]], 0.4);
  const takes = s.w('takes');
  const hover = [boxAt(QUIET), GRIP - 330];
  const wrist = kf(t, [[s.a - 0.3, [1560, -330]], [s.w('kind'), [1420, 20], s2], [s.w('job') + 0.34, hover, s2], [takes - 0.22, [hover[0], hover[1] + 8]], [takes + 0.08, [boxAt(QUIET) + 34, GRIP - 128], s2], [s.w('first') + 0.02, [boxAt(QUIET) + 34, GRIP - 132]], [s.w('first') + 0.85, [boxAt(QUIET) + 150, GRIP - 1020], s2]]);
  const gone = Math.max(0, GRIP - 130 - wrist[1]) * (t > takes + 0.1 ? 1 : 0);
  if (t > takes) hatch(ctx, t, t < s.b - LEAVE);
  // two boards, the lower one only just in the picture
  for (const y of [BOARD, BOARD + 400]) {
    form(ctx, plank(-60, y + 26, W + 120, 90), null, sh(0, y + 20, 0, y + 120, '#3a2050', 0.75));
    part(ctx, plank(-60, y, W + 120, 34, 4), TIMBER, SUN_LEFT, { edge: 0.05, deep: 200 });
  }
  for (let i = 0; i < 6; i++) lunchbox(ctx, boxAt(i - 1) + 130, BOARD + 400, BOXW, { light: ROW[(i + 3) % 6], lamp: SUN_LEFT, shadow: 0.4 });
  for (let i = -1; i < 5; i++) {
    const lifted = i === QUIET && gone > 0;
    lies(ctx, oval([boxAt(i) + 50, BOARD + 5], 150, 10), lifted ? 0.42 * (1 - clamp(gone / 260)) : 0.42 - 0.16 * jumping(i, t));
    if (lifted) rowBox(ctx, i, wrist[0] - 34, BOARD - gone, BOXW, t, SUN_LEFT, 0.05 * ring(t - takes - 0.3, 1.4, 1.6));
    else rowBox(ctx, i, boxAt(i), BOARD, BOXW, t, SUN_LEFT);
  }
  const closing = s2(lin(takes - 0.12, takes + 0.1, t));
  const shadeAt = (GRIP - 60 - wrist[1]) / 500;
  if (t < takes + 0.2) lies(ctx, oval([boxAt(QUIET) + 30, BOARD - 236], 88 * clamp(1.3 - shadeAt), 12), 0.35 * clamp(1.4 - shadeAt));
  handS(ctx, wrist[0], wrist[1], 1.7, { who: SHELL.day, pose: blend('reach', 'closed', closing), angle: Math.PI / 2 + 0.05 * osc(t, 1, 2, 2), lamp: SUN_LEFT, arm: 760, armR: [38, 62] });
}

// ── 8.07, 8.08: the work is hard, and it never surprises ──
const SEATED = { x: 1130, y: 838, h: 960 };
const TUB = [SEATED.x + 176, 896, 316];
const EVENING_SUN = [330, 300];
const washed = () => art('station 8 washing up', 760, 1000, (c) => { // a hill of pans that he has scrubbed
  const lamp = [420, -300];
  const pile = [[380, 960, 300, 118], [360, 850, 250, 100], [410, 755, 262, 78], [370, 678, 210, 96], [402, 588, 226, 60], [376, 528, 170, 90], [396, 446, 190, 50], [380, 398, 132, 76], [392, 326, 150, 40]];
  for (const [i, [x, y, half, high]] of pile.entries()) {
    const light = i % 3 === 1 ? TIN : i % 3 === 2 ? matter('#b8694c', '#ffd49a', '#51284e', '#fff0c8') : SOOT;
    if (i % 2 === 0) part(c, capsule([x + half * 0.9, y - high * 0.7], [x + half * 1.35, y - high * 0.86], 13, 10), SOOT, lamp, { edge: 0.12 });
    part(c, even([[x - half, y - high, 1], [x - half * 0.94, y - 14], [x - half * 0.8, y, 1], [x + half * 0.8, y, 1], [x + half * 0.94, y - 14], [x + half, y - high, 1]], 80, 0.3), light, lamp, { edge: 0.04 });
    part(c, plank(x - half - 8, y - high - 6, 2 * half + 16, 14, 7), light, lamp, { edge: 0.2 });
  }
}, 1);
const backRoom = () => art('station 8 back room', W + 200, H + 200, (c) => {
  backWall(c,'station 8 back room wall', (x, y) => 0.1 + 0.8 * around(520, 340, 860, 0.8, 1.4)(x, y), PLUM);
  c.translate(100, 100);
  // a window with the last sun
  part(c, plank(170, 70, 420, 470, 6), TIMBER_DARK, [900, 300], { edge: 0.04 });
  form(c, plank(196, 96, 368, 418), '#ffb878', orb(EVENING_SUN[0] + 40, 400, 330, '#fff2c8', 1), sh(0, 96, 0, 330, '#a85f78', 0.7));
  form(c, [[196, 440], [300, 400], [380, 430], [470, 380], [564, 410], [564, 514], [196, 514]], '#5c3363');
  for (const line of [plank(374, 96, 12, 418), plank(196, 270, 368, 12)]) form(c, line, '#6d4052');
  form(c, plank(-100, 812, W + 200, 400), '#51305a', sh(500, 812, 1100, 1180, '#b86f62', 0.85), sh(0, 812, 0, 850, '#1d1540', 0.5));
  sunPatch(c, [[420, 830], [830, 830], [1330, 1100], [760, 1100]], 0.55);
  // an apron on its hook, thrown there a minute ago
  const cloth = matter('#8e5170', '#f0b48a', '#432a5e', '#ffe0b8');
  part(c, limb(spline([[1560, 250], [1574, 180], [1606, 158], [1640, 184], [1650, 250]], 20), [5, 5, 5], 40), cloth, EVENING_SUN);
  part(c, even([[1556, 236, 1], [1652, 236, 1], [1672, 330], [1742, 372], [1728, 480], [1752, 640, 1], [1690, 622], [1620, 644], [1560, 626], [1492, 648, 1], [1504, 480], [1486, 376], [1542, 330]], 120, 0.5), cloth, EVENING_SUN, { edge: 0.03, dark: 0.6 });
  part(c, plank(1566, 440, 108, 84, 8), { ...cloth, ground: '#7c4866' }, EVENING_SUN, { edge: 0.03 });
  part(c, capsule([1606, 148], [1606, 172], 9), TIN, EVENING_SUN);
}, 1);
/** The low tub for his feet with hot water in it, x, y = middle of its foot, w = its width in px */
function tub(ctx, x, y, w, lamp) {
  const half = w / 2;
  part(ctx, even([[x - half, y - 158, 1], [x - half * 0.86, y, 1], [x + half * 0.86, y, 1], [x + half, y - 158, 1], [x + half * 0.5, y - 146], [x, y - 142], [x - half * 0.5, y - 146]], 90, 0.4), TIN, lamp, { edge: 0.04 });
  for (const line of [-112, -34]) form(ctx, plank(x - half * (0.93 - line * 0.0004), y + line, half * 1.86, 6, 3), TIN.dark);
  part(ctx, limb(spline([[x - half - 4, y - 160], [x - half * 0.5, y - 147], [x, y - 143], [x + half * 0.5, y - 147], [x + half + 4, y - 160]], 20), [8, 8, 8], 40), TIN, lamp, { edge: 0.2 });
}
/** The cook with his feet in hot water. up 0..1 = he lifts his head */
function restRoom(ctx, t, up) {
  ctx.drawImage(backRoom(), -100, -100);
  halo(ctx, 380, 340, 620, P.amber, 0.35 + 0.02 * osc(t, 1, 5), { grain: 0.3 });
  ctx.drawImage(washed(), 120, -70, 760, 1000);
  const { x, y, h } = SEATED;
  const lamp = EVENING_SUN;
  // his seat: an old crate
  lies(ctx, [[x - 160, 880], [x + 420, 880], [x + 760, 960], [x + 160, 960]], 0.45);
  const box = [x - 170, y - 0.262 * h, 260, 310];
  part(ctx, plank(...box, 4), TIMBER, lamp, { edge: 0.03 });
  for (let i = 1; i < 4; i++) form(ctx, plank(box[0], box[1] + i * 74, 260, 10), rgba('#3a2050', 0.6));
  const sigh = 0.5 + 0.5 * Math.sin(t * 2.1);
  personS(ctx, x, y, h, { ...COOKS.same, t, sit: 1, bow: 0.44 + 0.03 * sigh, nod: mix(-0.66, -0.36, up) - 0.06 * sigh, arms: 'desk', l: 1, r: 0.2, shade: 0.7, turn: 1 });
  // his trousers are rolled up, his shoes stand beside the tub
  const skin = armsOf(COOKS.same).skin;
  for (const [dx, dim] of [[202, true], [172, false]]) {
    const [knee, ankle] = [[x + (dx - 4) * 0.96, y - 236], [x + (dx - 2) * 0.96, y - 60]];
    part(ctx, capsule(knee, ankle, 36, 27), dim ? { ...skin, ground: skin.dark, lit: skin.ground } : skin, lamp, { edge: 0.06 });
    part(ctx, plank(knee[0] - 48, knee[1] - 22, 96, 34, 14), matter('#232a5c', '#8a86c4', '#0f1234', '#ffd9a0'), lamp, { edge: 0.08 });
  }
  tub(ctx, ...TUB, lamp);
  for (const dx of [0, 74]) part(ctx, put(even([[-36, -30], [-6, -44], [22, -34], [70, -12], [80, 6], [76, 16, 1], [-38, 16, 1], [-44, 0]], 60), [TUB[0] + 262 + dx, 884 - dx * 0.16], 0, 1.05), matter('#1a1c48', '#a878a0', '#0a0b26', '#ffcf94'), lamp, { edge: 0.12 });
  chefHat(ctx, box[0] - 96, 884, 126, { lamp, angle: -0.06, squash: 0.5 });
  vapour(ctx, t, TUB[0] - 10, TUB[1] - 150, 150, 520, 0.72);
}
export const DAYS_LEAVE = 0.55; // seconds before the end of the shot at which the five boxes leave the room
const opens = (i, s) => s.w('hardly') + i * ((s.w('surprises') - s.w('hardly')) / 4);
/** The box of one day, Monday = 0. It opens on its word, and nothing is in it */
export function dayBox(ctx, i, x, y, w, t, s, lamp) {
  const since = Math.max(0, t - opens(i, s));
  lunchbox(ctx, x, y, w, {
    light: BOX.apricot, lamp, tag: ['MON', 'TUE', 'WED', 'THU', 'FRI'][i], shadow: 0, open: since > 0 ? 0.7 * (1 - Math.exp(-12 * since)) + 0.05 * ring(since, 3, 4) : 0, lift: since > 0 ? 0.04 * w * Math.max(0, ring(since, 2.4, 7)) : 0,
  });
}
function afterTheShift(ctx, t, s) {
  restRoom(ctx, t, s2(lin(s.w('hardly') - 0.2, s.w('hardly') + 0.4, t)));
  // in front of us: five shifts, five boxes
  const from = s.r('8.08');
  const cloud = kf(t, [[from - 0.75, 0], [from - 0.15, 1, s2], [from + 0.02, 1], [from + 0.6, 0, s2]]);
  for (let i = 0; i < 5; i++) {
    const down = from - 0.42 + i * 0.07;
    const come = lin(down - 0.08, down + 0.26, t) ** 1.7; // each falls into its place and jumps once
    if (come <= 0) continue;
    const px = 960 + (i - 2) * 342;
    lies(ctx, oval([px + 40, 880], 170, 13), 0.5 * come);
    if (t < s.b - DAYS_LEAVE) dayBox(ctx, i, px, 876 - 960 * (1 - come) - (come === 1 ? 22 * Math.abs(ring(t - down - 0.26, 2.6, 9)) : 0), 300, t, s, [520, -100]); // then the way out carries them on
    puffs(ctx, px, 676, 46, t - opens(i, s) - 0.04, { colour: '#ffe3bf', a: 0.5, seed: 60 + i, long: 0.7, count: 4 });
  }
  if (cloud > 0) vapour(ctx, t * 1.5, 960, 1160, 1000, 700, 1.4 * cloud);
}

// ── the ways between them ──
const FLAT = (w, h) => even([[-w, -h, 1], [w, -h, 1], [w, h, 1], [-w, h, 1]], 150, 0);
const sheetSpot = (t, s) => { const { size, x, y } = lookAt(t, s); return [x + MIDDLE * size, y + (FLOOR + (work(cycle(t, s)).hands / 1000) * TALL + 4) * size, (SHEET.w / 2) * size]; };
/** The silver belly of the fish is the sheet of metal in his hands */
export const fishToSheet = through8(creptTo(0.03, FISHY), sheetSpot, {
  m: [960, 540, 620], lead: 0.5, dur: 1.1, edge: (r) => FLAT(r, r * (SHEET.h / SHEET.w)),
  draw: (c, [x, y, r], v) => {
    const a = lin(0.02, 0.12, v) * (1 - lin(0.5, 0.62, v));
    if (a <= 0) return;
    c.save();
    c.globalAlpha *= a;
    const share = s2(lin(0.12, 0.5, v));
    becoming(c, put(FISH, [x, y], -0.02 * (1 - share), r / 52), put(FLAT(r, r * (SHEET.h / SHEET.w)), [x, y]), share, [SCALES, PANEL], [x + 1200, y - 1200], { edge: 0.04, wrap: 0.5 });
    c.restore();
  },
});
/** Out of each of four pins in a row jumps a box, and the four stand on the shelf */
const pinsToBoxes = through8((t, s) => { const { size, x, y } = lookAt(t, s); return [x + MIDDLE * size, y + (DRUM.y - 60) * size, 270 * size]; }, creptTo(0.03, [960, BOARD - 112, 644]), {
  m: [960, 600, 644], lead: 0.6, dur: 1.25, edge: boxed(0.4, 0.05),
  draw: (c, [x, y, r], v, t) => {
    if (v > 0.5) return; // from here on the shelf itself shows them
    const k = r / 644;
    for (let i = 0; i < 4; i++) {
      const out = lin(0.02 + i * 0.015, 0.27 + i * 0.015, v);
      if (out <= 0) continue;
      const px = mix(x + [-200, -70, 70, 200][i] * (r / 270), x + (i - 1.5) * STEP * k, s2(out));
      rowBox(c, i, px, y + (112 - 60 * Math.sin(Math.PI * out)) * k, BOXW * k * mix(0.12, 1, bk(out, 1.2)), t, [x + (SUN_LEFT[0] - 960) * k, y + (SUN_LEFT[1] - BOARD + 112) * k]);
    }
  },
});
/** Through the hatch that the quiet box has stood in front of */
const hatchToRoom = {
  k: 'fn', lead: LEAVE, dur: 1.05,
  fn(ctx, u, before, after, t, s) {
    const [x, y, w] = creptTo(0.03, [HATCH.x, HATCH.y, HATCH.w])(t, s);
    nested(ctx, 1 - s2(u), { cell: { x, y, w }, outer: before, inner: after, window: (c) => c.rect(x - w / 2, y - (w * H) / W / 2, w, (w * H) / W) });
  },
};

export default (T, onwards) => [
  { id: '8.04', draw: line, out: calm(pinsToBoxes) },
  { id: '8.06', draw: creep(0.03, shelf), out: calm(hatchToRoom) },
  { id: '8.07', draw: afterTheShift, out: onwards },
];
