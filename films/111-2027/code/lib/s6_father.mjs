// S.04 and S.05 · Your father in his armchair, a small box on his knee. He lifts the lid, and what comes out is light: SOMETHING NEW. Then through his window over to the practice.
// There his doctor sits next to the telephone, her chin in her hand, exactly as people have waited in all ages. This time she waits for him.
import { art, circlePts, clamp, dress, form, glide, halo, H, limb, lin, mix, orb, P, personS, prng, rgba, s2, scaled, sh, trace, W, withUnit } from '../../../../bausatz/index.mjs';
import { POSE } from '../../../../bausatz/hands.mjs';
import { smooth, through, zoomBetween } from './passage.mjs';
import { onBody } from './s1_teile.mjs';
import { fullArm } from './s3_teile.mjs';
import { telephone } from './s4_ages.mjs';
import { between, inSteps, through2, typeOn, under, underneath } from './s6_teile.mjs';
import { waiting } from './waiting.mjs';

export function fatherPlan(s) {
  const fresh = s.w('something new');
  return {
    start: s.r('S.04'), dad: s.w('dad'), opens: fresh - 0.34, fresh, machine: s.w('machine'), find: s.w('find'), shut: s.r('S.05') - 0.62,
    doctor: s.w('doctor', 1), call: s.w('call back'), end: s.r('S.06'),
  };
}

// ── the living room, in px of the picture ──
const DAD = { x: 492, y: 1040, h: 1090 };
const BOX = { x: 742, y: 672, w: 112, h: 66 };
const VIEW = { x0: 1296, x1: 1884, y0: 104, y1: 806 };
/** The lit window of the practice across the street: its middle in the living room, and how small it is there */
const ACROSS = { x: 1618, y: 470, size: 1 / 12 };
/** … and in its own measure, that of S.05: the opening in the wall */
const PRACTICE = { x0: 186, x1: 1734, y0: 30, y1: 936, middle: [960, 483] };
const CARDIGAN = ['#37356b', '#8583c4', '#161437'];
const dadLook = (glow) => dress([CARDIGAN[0], inSteps(CARDIGAN[1], '#9cecff', glow), CARDIGAN[2]], ['#a97a62', inSteps('#e9b48c', '#c3f3ff', glow), '#5a3a44'], { hair: '#a9a4c6' });

function wall(c, t, p, open) {
  form(c, (q) => {
    q.rect(-80, -80, W + 160, 1000);
    if (p.hole) q.rect(VIEW.x1 + 4, VIEW.y0 - 4, VIEW.x0 - VIEW.x1 - 8, VIEW.y1 - VIEW.y0 + 8); // the other way round
  }, '#1f1950', sh(-60, 0, 760, 0, '#100d33', 0.95), sh(0, 930, 0, 420, '#140f3b', 0.8), orb(960, 260, 760, '#1c5f86', 0.75 * open));
  // pictures of the family, dark now: a boat, a child on somebody's shoulders, a house on a hill
  const ink = '#140f3e';
  const inside = [
    (q) => { form(q, (b) => { b.moveTo(0, 150); b.quadraticCurveTo(75, 128, 150, 150); b.lineTo(150, 190); b.lineTo(0, 190); b.closePath(); }, ink); form(q, [[70, 40, 1], [112, 150, 1], [72, 150, 1]], ink); form(q, [[62, 56, 1], [62, 150, 1], [34, 150, 1]], ink); form(q, limb([[34, 158], [76, 172], [116, 156]], [2, 9, 2], 20), ink); },
    (q) => { form(q, circlePts(58, 26, 12, 20), ink); form(q, limb([[58, 38], [58, 58]], [9, 13], 10), ink); for (const side of [-1, 1]) form(q, limb([[58 + 6 * side, 44], [58 + 26 * side, 30]], [4, 3], 8), ink); form(q, circlePts(58, 66, 14, 20), ink); form(q, limb([[58, 82], [58, 130]], [15, 25], 10), ink); },
    (q) => { form(q, (b) => { b.moveTo(0, 96); b.quadraticCurveTo(110, 40, 190, 92); b.lineTo(190, 128); b.lineTo(0, 128); b.closePath(); }, ink); form(q, [[92, 72, 1], [92, 44, 1], [112, 28, 1], [132, 44, 1], [132, 74, 1]], ink); form(q, circlePts(42, 32, 13, 24), inSteps('#6f64b0', '#7fd8ec', open)); },
  ];
  [[236, 214, 150, 190, '#2d2668'], [78, 268, 116, 116, '#2a2262'], [96, 96, 190, 128, '#2d2668']].forEach(([x, y, w, h, tone], i) => {
    form(c, (q) => q.rect(x - 9, y - 9, w + 18, h + 18), '#0f0b30', sh(x + w + 12, 0, x + w - 6, 0, inSteps('#5a4a96', '#4fb8d6', open), 0.8));
    form(c, (q) => q.rect(x, y, w, h), tone, sh(x + w, 0, x, 0, inSteps('#4a3f8c', '#2f7fa8', open), 0.7), (q) => scaled(q, x, y, 1, inside[i]));
  });
  form(c, (q) => q.rect(-80, 884, W + 160, 300), '#17123f', sh(0, H + 60, 0, 900, '#0c0929', 0.9));
  form(c, (q) => q.rect(-80, 866, W + 160, 20), '#2a2260');
}
/** The evening sky with the houses over there, a wall and a hedge before them. Painted only twice, for far and near (fine = px per unit of its grain): so the grain does not hop while the camera comes closer. And once wider than his window, for the way from S.03 */
const EVENING = { x: VIEW.x0 - 12, y: VIEW.y0 - 12, w: 616, h: 730 };
const WIDE = { x: 860, y: -120, w: 1080, h: 1080 };
const evening = (fine, { x: left, y: top, w, h } = EVENING) => art(`evening behind the window of the living room ${fine} ${w}`, w, h, (c) => withUnit(fine, () => {
  c.translate(-left, -top);
  form(c, (q) => q.rect(700, -300, 1700, 1500), '#1b2c7c', sh(0, 700, 0, 250, '#ef9a72', 0.95), sh(0, 700, 0, 460, '#ffd092', 0.75));
  form(c, [[700, 1200], [700, 496], [960, 496], [960, 540], [1330, 540], [1330, 474], [1392, 420], [1454, 474], [1454, 560], [1476, 560], [1476, 330], [1500, 330], [1500, 306], [1732, 306], [1732, 330], [1756, 330], [1756, 520], [1822, 452], [1888, 520], [2200, 520], [2200, 1200]], '#2a2264', sh(0, 300, 0, 560, '#5b4a9c', 0.55));
  for (const [x, y] of [[1528, 372], [1690, 372], [1528, 566], [1618, 566], [1690, 566], [1368, 512], [1060, 610], [1160, 610], [1250, 610]]) form(c, (q) => q.rect(x - 17, y - 24, 34, 48), '#1a1650');
  form(c, (q) => q.rect(1592, 638, 52, 100), '#161246');
  const random = prng(31);
  form(c, (q) => q.rect(700, 752, 1500, 460), '#17134a', sh(0, 740, 0, 800, '#2d2566', 0.7));
  for (let i = 0; i < 42; i++) form(c, circlePts(1270 + 26 * (i < 26 ? i : 25 - i), 752 + 5 * random(), 20 + 11 * random(), 18), '#17134a');
}), Math.max(1.5, fine));
/** What one sees through his window. The opening of the practice is drawn by S.05 itself, only small */
function street(c, t, s, p, place = EVENING) {
  const near = smooth(1.35, 2.2, 960 / p.r);
  const lay = (picture) => c.drawImage(picture, place.x, place.y, place.w, place.h);
  if (near < 1) lay(evening(1, place));
  if (near > 0) { c.save(); c.globalAlpha *= near; lay(evening(3, place)); c.restore(); }
  scaled(c, ACROSS.x, ACROSS.y, ACROSS.size, (q) => {
    q.translate(-PRACTICE.middle[0], -PRACTICE.middle[1]);
    practiceHouse(q, s2(lin(520, 260, p.r)));
    practiceWindow(q, t, s, p);
  });
  const shines = 1 - s2(lin(460, 170, p.r)); // from close by one sees into the room, not its light in the air
  if (shines > 0) halo(c, ACROSS.x, ACROSS.y, 150, '#ffc873', 0.55 * shines);
}
/** The same without his window before it, in the measure of the living room. For the way from S.03 */
export function outsideHisWindow(c, t, s) {
  c.fillStyle = '#1b2c7c';
  c.fillRect(-4 * W, -4 * H, 9 * W, 9 * H); // the sky goes on
  street(c, t, s, { ...fatherPlan(s), r: 960 }, WIDE);
}
function windowFrame(c) {
  const { x0, x1, y0, y1 } = VIEW;
  const tone = '#4d4296';
  const bars = (q) => {
    for (const [x, y, w, h] of [[x0 - 26, y0 - 26, x1 - x0 + 52, 26], [x0 - 26, y1, x1 - x0 + 52, 20], [x0 - 26, y0, 26, y1 - y0], [x1, y0, 26, y1 - y0], [1452, y0, 16, y1 - y0], [x0, 288, x1 - x0, 14]]) q.rect(x, y, w, h);
  };
  form(c, bars, tone, sh(0, y0, 0, y1, '#2f2670', 0.6), sh(x0 - 30, 0, x0 + 4, 0, '#2a2164', 0.8));
  form(c, (q) => q.roundRect(x0 - 54, y1 + 16, x1 - x0 + 108, 26, 5), '#6a5cb0', sh(0, y1 + 46, 0, y1 + 20, '#2f2670', 0.8));
  form(c, (q) => { q.moveTo(1748, y1 + 16); q.lineTo(1818, y1 + 16); q.lineTo(1830, y1 - 44); q.lineTo(1736, y1 - 44); q.closePath(); }, '#2a1f58', sh(1730, 0, 1776, 0, '#c9785c', 0.7));
  for (const [dx, dy, r] of [[-54, -120, 0.5], [-26, -168, 0.2], [6, -186, 0], [38, -160, -0.24], [62, -110, -0.5]]) form(c, limb([[1783, y1 - 40], [1783 + dx * 0.4, y1 + dy * 0.6], [1783 + dx, y1 + dy]], [5, 13, 2], 20), '#17204f', sh(1783 + dx - 16 + 20 * r, 0, 1783 + dx + 8, 0, '#b0705c', 0.55));
}
/** His armchair: behind him the high back, in front of us its arm */
function chairBack(c, glow) {
  form(c, (q) => { q.moveTo(196, 1100); q.bezierCurveTo(150, 760, 176, 420, 250, 372); q.bezierCurveTo(330, 330, 420, 352, 452, 420); q.bezierCurveTo(486, 560, 476, 700, 560, 800); q.lineTo(560, 1100); q.closePath(); }, '#4a2358', sh(120, 0, 420, 0, '#1c0f36', 0.95), sh(520, 420, 430, 440, inSteps('#8c5a86', '#5fc4dc', glow), 0.75));
}
function chairArm(c, glow) {
  form(c, (q) => { q.moveTo(286, 1120); q.lineTo(286, 806); q.bezierCurveTo(286, 752, 330, 740, 380, 740); q.lineTo(676, 752); q.bezierCurveTo(742, 756, 760, 800, 752, 850); q.lineTo(742, 1120); q.closePath(); }, '#5a2b66', sh(0, 1100, 0, 780, '#1c0f36', 0.95), sh(0, 736, 0, 786, inSteps('#a06a94', '#74cfe4', glow), 0.6), sh(300, 0, 480, 0, '#26133f', 0.7));
}
/** The week in seven little boxes, and a glass of water */
function besideHim(c, glow) {
  const lit = inSteps('#8f7cc0', '#9fe8f6', glow);
  form(c, limb([[1010, 846], [1010, 1080]], [11, 11], 6), '#1c1445', sh(996, 0, 1012, 0, lit, 0.5));
  form(c, (q) => q.ellipse(1010, 846, 150, 26, 0, 0, 7), '#33266c', sh(850, 0, 1080, 0, lit, 0.6), sh(0, 880, 0, 846, '#140f3b', 0.8));
  form(c, (q) => q.roundRect(906, 806, 150, 32, 5), '#cfc6ea', sh(1070, 0, 940, 0, '#5a4c98', 0.9));
  for (let i = 0; i < 7; i++) form(c, (q) => q.roundRect(911 + 20.4 * i, 800, 17, 13, 3), i < 3 ? '#8f86c4' : '#e9a24c', sh(0, 816, 0, 800, '#4a3c86', 0.6));
  form(c, (q) => { q.moveTo(1080, 764); q.lineTo(1126, 764); q.lineTo(1121, 842); q.lineTo(1085, 842); q.closePath(); }, rgba('#9fb4ea', 0.45), sh(1078, 0, 1098, 0, '#e8f8ff', 0.7), sh(0, 796, 0, 794, rgba('#5b86d8', 0.6), 0.8));
}

const APEX = { x: 742, y: 1720, turn: 0.105 };
const onArc = (radius) => (along, up) => {
  const a = APEX.turn + along / radius;
  return [APEX.x + (radius + up) * Math.sin(a), APEX.y - (radius + up) * Math.cos(a)];
};
/** The light out of the box, and the words in it */
function lightOut(c, t, p, open) {
  if (open <= 0) return;
  const [bx, by] = [BOX.x + 4, BOX.y - BOX.h];
  const reach = s2(lin(0.05, 1, open));
  const far = 660 * reach;
  const [left, right] = [[bx - 26 - 0.2 * far, by - far * 0.98], [bx + 44 + 0.98 * far, by - far * 0.83]];
  const beam = c.createRadialGradient(bx, by, 10, bx, by, 700);
  for (const [stop, a] of [[0, 0.95], [0.18, 0.5], [0.55, 0.26], [1, 0.05]]) beam.addColorStop(stop, rgba('#5fdcf6', a * open));
  form(c, [[bx - 44, by + 4, 1], [bx + 48, by + 4, 1], [...right, 1], [mix(left[0], right[0], 0.5), Math.min(left[1], right[1]) - 0.12 * far], [...left, 1]], null, (q) => { q.fillStyle = beam; q.fillRect(-100, -100, W + 200, H + 200); }, sh(bx, by, bx + 0.32 * far, by - 1.02 * far, '#8fe6ff', 0.4 * open, 1.3));
  halo(c, bx, by, 260, P.c1, 0.8 * open);
  const random = prng(23);
  for (let i = 0; i < 30; i++) { // dust in the light
    const [phase, side, r] = [random(), random(), 1.6 + 2.4 * random()];
    const u = (phase + 0.075 * (t - p.opens)) % 1;
    const [x, y] = [mix(mix(bx - 40, bx + 44, side), mix(left[0], right[0], side), u) + 6 * Math.sin(t + i), by - far * u];
    form(c, circlePts(x, y, r, 8), rgba('#dffaff', Math.round(20 * open * Math.sin(Math.PI * u)) / 24));
  }
  const word = (text, radius, size, from) => typeOn(c, onArc(radius), text, { size, color: '#effdff', sp: 0.02, a: s2(lin(0.35, 0.8, open)), there: (i) => s2(lin(from + 0.045 * i, from + 0.045 * i + 0.24, t)), rise: -0.22 });
  halo(c, 960, 260, 430, P.c2, 0.4 * open * s2(lin(p.fresh, p.fresh + 0.5, t)), { flat: 0.5 });
  word('SOMETHING', 1524, 134, p.fresh - 0.12);
  word('NEW', 1366, 158, p.fresh + 0.36);
}
/** In the light: a phial in the ring of a machine */
function foundByMachine(c, t, p, open) {
  const up = s2(lin(p.machine - 0.5, p.machine + 0.25, t)) * open;
  if (up <= 0) return;
  const [x, y] = [BOX.x + 16 + 12 * up, BOX.y - BOX.h - 14 - 92 * up + 4 * Math.sin(1.7 * t)];
  const pulse = 1 + 0.12 * Math.sin(Math.PI * lin(p.find - 0.05, p.find + 0.4, t));
  const spin = 1.5 * (t - p.machine);
  const half = (front) => {
    for (let i = 0; i < 26; i++) {
      const a = spin + (i / 26) * 2 * Math.PI;
      if (Math.sin(a) > 0 !== front) continue;
      const [px, py] = [x + 84 * pulse * up * Math.cos(a), y + 21 * pulse * up * Math.sin(a) - 0.12 * 84 * up * Math.cos(a)];
      const [r, tall] = [2.6 + 1.2 * Math.sin(a), 20 + 5 * Math.sin(a)];
      form(c, (q) => q.roundRect(px - r, py - tall / 2, 2 * r, tall, r), front ? '#e4fcff' : '#46b7d2');
    }
  };
  halo(c, x, y, 150 * pulse, P.c1, 0.6 * up);
  half(false);
  scaled(c, x, y, 0.92 * up, (q) => {
    form(q, (b) => b.roundRect(-17, -34, 34, 66, 9), '#bff1fb', sh(-20, 0, 6, 0, '#2f93b4', 0.8), sh(20, 0, 8, 0, '#ffffff', 0.9));
    form(q, (b) => b.rect(-17, -4, 34, 36), '#ffd36a', sh(-20, 0, 8, 0, '#c97f2e', 0.7));
    form(q, (b) => b.rect(-11, -47, 22, 14), '#5a6fc0', sh(-14, 0, 4, 0, '#27306f', 0.8));
  }, 0.1 * Math.sin(1.1 * t));
  half(true);
}
function box(c, open) {
  const { x, y, w, h } = BOX;
  const glow = clamp(1.4 * open);
  // the lid stands up on his side
  const a = -1.92 * open;
  const hinge = [x - w / 2, y - h];
  const at = (u, v) => [hinge[0] + u * Math.cos(a) - v * Math.sin(a), hinge[1] + u * Math.sin(a) + v * Math.cos(a)];
  form(c, [at(0, -9), at(w, -9), at(w, 8), at(0, 8)].map(([px, py]) => [px, py, 1]), '#ded6f2', sh(...at(0, 10), ...at(0, -8), inSteps('#8577be', '#8ff0ff', glow), 0.9));
  form(c, (q) => q.roundRect(x - w / 2, y - h, w, h, 5), '#cfc6ea', sh(x + w / 2 + 8, 0, x - 0.1 * w, 0, '#7a6cb6', 0.85), sh(0, y + 6, 0, y - 0.5 * h, '#4d4090', 0.8), sh(0, y - h - 3, 0, y - h + 18, P.c1, glow));
  form(c, (q) => q.rect(x - w / 2, y - 0.52 * h, w, 13), '#37bde0', sh(x + w / 2, 0, x - w / 4, 0, '#1c5f86', 0.8));
}
function dad(c, t, p, open) {
  const look = dadLook(clamp(1.2 * open));
  const watches = s2(lin(p.shut + 0.1, p.shut + 0.6, t));
  const body = { t, sit: 1, bow: mix(0.12, 0.02, watches), nod: mix(-0.55, 0.05, watches), away: 0.72, look, hair: 'short', l: 0.12, r: 0.62 + 0.38 * open, shade: 0.85 };
  const u = DAD.h / 1000;
  const into = ([px, py]) => [(px - DAD.x) / u, (py - DAD.y) / u];
  const light = { sun: [0.8, 0.35], shine: 0.35 + 0.65 * open, shade: 0.8 };
  underneath(c, DAD.x + 170, DAD.y + 8, 260, '#07051d', 0.8);
  scaled(c, DAD.x, DAD.y, u, (q) => { // the arm that lifts the lid
    const a = -1.92 * open;
    const tip = [BOX.x - BOX.w / 2 + 0.72 * BOX.w * Math.cos(a), BOX.y - BOX.h + 0.72 * BOX.w * Math.sin(a) - 16];
    fullArm(q, look, onBody([22, -752], body), into(tip), { pose: POSE.pinch, side: 'left', yaw: 70, pitch: 12, roll: 74 - 40 * open }, { bend: -1, size: 112, ...light });
  });
  personS(c, DAD.x, DAD.y, DAD.h, { ...body, arms: 'none' });
  scaled(c, DAD.x, DAD.y, u, (q) => {
    const palm = into([BOX.x + 6, BOX.y + 16]);
    const how = { pose: POSE.bowl, side: 'right', yaw: 74, pitch: 0.6, roll: 86, top: 0.7 * open };
    fullArm(q, look, onBody([-10, -756], body), palm, { ...how, only: 'behind' }, { bend: 1, elbow: [66, -404], size: 118, ...light });
  });
  box(c, open);
  scaled(c, DAD.x, DAD.y, u, (q) => {
    const palm = into([BOX.x + 6, BOX.y + 16]);
    const how = { pose: POSE.bowl, side: 'right', yaw: 74, pitch: 0.6, roll: 86, top: 0.7 * open };
    fullArm(q, look, onBody([-10, -756], body), palm, how, { bend: 1, elbow: [66, -404], size: 118, part: 'front', ...light });
  });
}
function livingRoom(c, t, s, p) {
  const open = s2(lin(p.opens, p.opens + 0.5, t)) * (1 - s2(lin(p.shut, p.shut + 0.4, t)));
  wall(c, t, p, open);
  if (!p.hole) {
    c.save();
    c.beginPath();
    c.rect(VIEW.x0 - 4, VIEW.y0 - 4, VIEW.x1 - VIEW.x0 + 8, VIEW.y1 - VIEW.y0 + 8);
    c.clip();
    street(c, t, s, p);
    c.restore();
  }
  windowFrame(c);
  if (p.from > 1000) return; // nothing else of the room is in the picture yet
  for (const [a, b] of [[0, 0.24], [0.28, 1]]) { // the evening on the floor, cut by the bar of the window
    form(c, [[mix(1190, 1720, a), 902], [mix(1190, 1720, b), 902], [mix(800, 1500, b), 1110], [mix(800, 1500, a), 1110]], rgba('#a8627a', 0.26), sh(1700, 890, 1000, 1100, '#e08c70', 0.36, 1.2));
  }
  chairBack(c, open);
  besideHim(c, open);
  dad(c, t, p, open);
  chairArm(c, open);
  lightOut(c, t, p, open);
  foundByMachine(c, t, p, open);
}

// ── the practice across the street: one lamp above the telephone, and everything in the room has its light from there ──
const DOCTOR = dress(['#dcc2e0', '#ffe2ac', '#5b479c'], ['#8f5a44', '#ffcb8c', '#41232f'], { hair: '#231638', jaw: 0.92 });
export const PHONE = { x: 1262, y: 716, size: 2.05 };
const DESK = { x0: 1010, x1: 1530, y: 716 };
function eyeChart(c) {
  form(c, (q) => q.roundRect(280, 138, 222, 372, 8), rgba('#1a1250', 0.55));
  form(c, (q) => q.roundRect(292, 128, 222, 372, 8), '#f0dcd8', sh(276, 0, 500, 0, '#6b5aa8', 0.92), sh(528, 0, 470, 0, '#fff0cc', 0.8));
  // rows that become smaller and smaller, drawn as signs, not as letters
  const random = prng(12);
  [[1, 78], [2, 56], [3, 42], [4, 31], [5, 23], [6, 17]].forEach(([count, size], row) => {
    const y = [186, 262, 324, 374, 414, 446][row];
    for (let i = 0; i < count; i++) {
      const x = 403 + (i - (count - 1) / 2) * size * 1.05 + 0;
      const way = Math.floor(random() * 4);
      scaled(c, x, y, size / 100, (q) => { // the hook that opens to one of four sides
        q.rotate((way * Math.PI) / 2);
        form(q, (b) => { b.rect(-36, -36, 72, 15); b.rect(-36, -7.5, 72, 15); b.rect(-36, 21, 72, 15); b.rect(-36, -36, 15, 72); }, '#2b1c55');
      });
    }
  });
}
/** The wall, the floor and what stands at the wall. Nothing in here moves, so it is one sheet */
const practiceRoom = () => art('the practice', 1720, 1000, (c) => {
  c.translate(-100, 40);
  const { x } = PHONE;
  form(c, (q) => q.rect(100, -40, 1720, 880), '#40297c', sh(90, 0, 760, 0, '#1a1350', 0.96), sh(1880, 0, 1480, 0, '#2a1b66', 0.9), orb(x, 430, 940, '#a8486e', 0.92), orb(x, 440, 640, '#ec8650', 0.9), orb(x, 400, 380, '#ffc266', 0.8));
  form(c, (q) => q.rect(100, 838, 1720, 200), '#2b1c66', sh(90, 0, 700, 0, '#140e42', 0.9), orb(x, 770, 560, '#d0645a', 0.85), sh(0, 1010, 0, 880, '#140e42', 0.7));
  form(c, (q) => q.rect(100, 824, 1720, 16), '#4a2f7e', orb(x, 830, 620, '#ffb066', 0.9));
  eyeChart(c);
  // a cupboard with small boxes, lit from its left
  form(c, (q) => q.roundRect(1590, 246, 240, 590, 8), rgba('#1a1250', 0.5));
  form(c, (q) => q.roundRect(1570, 236, 240, 600, 8), '#55307c', sh(1562, 0, 1640, 0, '#ffb070', 0.9), sh(0, 850, 0, 480, '#231560', 0.7));
  for (let row = 0; row < 3; row++) {
    form(c, (q) => q.rect(1586, 262 + 182 * row, 220, 160), '#251858', sh(1840, 0, 1640, 0, '#120c3c', 0.8));
    for (let i = 0; i < 4; i++) {
      const high = [84, 112, 66, 98][(i + row) % 4];
      form(c, (q) => q.roundRect(1598 + 40 * i, 422 + 182 * row - high, 32, high, 4), ['#a98fd0', '#f0a47c', '#5f9fd8', '#d8b8dc'][(i + 2 * row) % 4], sh(1634 + 40 * i, 0, 1604 + 40 * i, 0, '#3c2c80', 0.85), sh(1596 + 40 * i, 0, 1608 + 40 * i, 0, '#ffe0a8', 0.8));
    }
  }
}, 1.25);
/** The lamp and its cone of light. The cone lies on everything that stands in it */
function lampAbove(c) {
  const [x, y] = [PHONE.x, 196];
  form(c, limb([[x, -60], [x, y - 60]], [4, 4], 4), '#1b1450');
  form(c, [[x - 92, y + 14], [x + 92, y + 14], [x + 262, DESK.y], [x - 262, DESK.y]], null, sh(x, y, x, DESK.y + 160, '#ffe9b0', 0.6, 1.1));
  form(c, (q) => { q.moveTo(x - 30, y - 70); q.lineTo(x + 30, y - 70); q.bezierCurveTo(x + 66, y - 34, x + 116, y - 24, x + 124, y + 14); q.lineTo(x - 124, y + 14); q.bezierCurveTo(x - 116, y - 24, x - 66, y - 34, x - 30, y - 70); q.closePath(); }, '#1f8f94', sh(x - 130, 0, x + 6, 0, '#123a5c', 0.95), sh(x + 134, 0, x + 60, 0, '#a8f0e0', 0.85), sh(0, y + 18, 0, y - 6, '#ffdc94', 0.7));
  form(c, (q) => q.ellipse(x, y + 14, 110, 11, 0, 0, 7), '#fff6d6');
  halo(c, x, y + 24, 300, '#ffd98e', 0.9);
}
function deskWithPhone(c, lifted) {
  underneath(c, PHONE.x, 926, 330, '#140a3c', 0.75);
  scaled(c, PHONE.x, PHONE.y, PHONE.size, (q) => telephone(q, { up: lifted ? 60 : 0 }));
  form(c, (q) => { q.rect(DESK.x0 + 40, DESK.y + 20, 22, 190); q.rect(DESK.x1 - 62, DESK.y + 20, 22, 190); }, '#3a1c58', sh(DESK.x0 + 66, 0, DESK.x0 + 44, 0, '#e0805c', 0.8), sh(DESK.x1 - 66, 0, DESK.x1 - 46, 0, '#e0805c', 0.8), sh(0, DESK.y + 20, 0, DESK.y + 90, '#1f0f40', 0.8));
  form(c, (q) => q.roundRect(DESK.x0, DESK.y, DESK.x1 - DESK.x0, 30, 6), '#b0605e', sh(DESK.x0 - 10, 0, DESK.x0 + 170, 0, '#5a2a60', 0.75), sh(DESK.x1 + 10, 0, DESK.x1 - 170, 0, '#5a2a60', 0.75), sh(0, DESK.y - 4, 0, DESK.y + 13, '#fff0bc', 0.95));
}
const chair = (c) => {
  form(c, limb([[-24, -224], [-24, -70]], [12, 12], 6), '#2a1a5c', sh(-8, 0, -26, 0, '#e08a68', 0.7));
  for (const [dx, r] of [[-120, 9], [74, 9]]) form(c, limb([[-24, -74], [-24 + dx, -14]], [9, r], 6), '#2a1a5c', sh(-24 + dx + 10, 0, -24 + dx - 10, 0, '#e08a68', 0.6));
  for (const dx of [-144, 50]) form(c, circlePts(dx, -10, 13, 16), '#1b1450');
  form(c, (q) => q.roundRect(-146, -240, 226, 34, 17), '#1f8f94', sh(-150, 0, 0, 0, '#123a5c', 0.9), sh(0, -244, 0, -222, '#a8f0e0', 0.6));
};
function doctor(c, t, p) {
  // for a moment she thinks that it rings
  const hopes = 0.42 * s2(lin(p.call - 0.62, p.call - 0.32, t)) * (1 - s2(lin(p.call + 0.02, p.call + 0.5, t)));
  form(c, [[690, 926, 1], [560, 912], [330, 918], [120, 934, 1], [120, 946, 1], [380, 946], [700, 944, 1]], rgba('#0d0835', 0.7)); // the shadow of her and her stool, away from the lamp
  underneath(c, 640, 934, 330, '#0d0835', 0.8);
  waiting(c, 590, 930, 940, {
    look: DOCTOR, hair: 'bun', t, l: 0.04, r: 1, shade: 0.9, seat: chair, awake: { up: hopes, hands: [236, -440], nod: 0.6, bow: 0.12 },
    chest: (q) => { // the stethoscope
      form(q, limb([[-20, -776], [36, -740], [62, -660], [52, -590]], [7, 7, 7, 7], 40), '#2b2370');
      form(q, circlePts(52, -578, 17, 24), '#8f86c4', sh(74, 0, 44, 0, '#ffffff', 0.8));
    },
  });
}
/** The practice as one sees it from the street: what is inside, the reveal of the window, the sill. Its wall goes on for a long way */
function practiceWindow(c, t, s, p) {
  const { x0, x1, y0, y1 } = PRACTICE;
  c.save();
  c.beginPath();
  c.rect(x0, y0, x1 - x0, y1 - y0);
  c.clip();
  c.drawImage(practiceRoom(), 100, -40, 1720, 1000);
  doctor(c, t, p);
  deskWithPhone(c, p.lifted);
  lampAbove(c);
  form(c, [[x0 + 120, y0], [x0 + 330, y0], [x0 + 20, y1], [x0 - 190, y1]], rgba('#a8b8ff', 0.07));
  form(c, [[x0 + 380, y0], [x0 + 440, y0], [x0 + 130, y1], [x0 + 70, y1]], rgba('#a8b8ff', 0.07));
  c.restore();
  // the reveal of the window: outside it is evening, its inner edges have the light of the lamp
  const wide = 40;
  form(c, (q) => q.rect(x0 - wide, y0 - wide, x1 - x0 + 2 * wide, wide), '#3a2b80', orb(PHONE.x, y0, 760, '#c9785c', 0.85));
  for (const [outer, inner] of [[x0 - wide, x0], [x1 + wide, x1]]) form(c, (q) => q.rect(Math.min(outer, inner), y0, wide, y1 - y0), '#5a3f92', sh(outer, 0, mix(outer, inner, 0.7), 0, '#2a2068', 0.95), sh(inner, 0, mix(inner, outer, 0.62), 0, '#ffb26e', 0.95));
  form(c, (q) => q.roundRect(x0 - 84, y1, x1 - x0 + 168, 50, 6), '#6b4c98', sh(0, y1 + 60, 0, y1 + 16, '#2f2370', 0.95), orb(PHONE.x, y1 - 20, 620, '#ff9f62', 0.8), sh(0, y1 - 4, 0, y1 + 12, '#ffd89a', 0.85));
}
/** Its house, in the same measure: a flat roof with a low wall round it. The places are those of the painting of the evening */
const HOUSE = { x0: -744, x1: 2616, top: -1197, roof: -1485, foot: 3867, windows: [[-120, -693], [1824, -693], [-120, 1635], [960, 1635], [1824, 1635]] };
/** … with everything that one sees only from near, a 0..1: the bricks round the lit window, the frames of all the others. Nobody has lit one of those */
function practiceHouse(c, a) {
  if (a <= 0) return;
  const { x0, x1, y0, y1 } = PRACTICE;
  const { x0: left, x1: right, top, roof, foot } = HOUSE;
  c.save();
  c.globalAlpha *= a;
  c.beginPath();
  trace(c, [[left, foot, 1], [left, top, 1], [left + 288, top, 1], [left + 288, roof, 1], [right - 288, roof, 1], [right - 288, top, 1], [right, top, 1], [right, foot, 1]]);
  c.clip();
  form(c, (q) => { q.rect(-1500, -1500, 5000, 5500); q.rect(x1 + 40, y0 - 40, -(x1 - x0 + 80), y1 - y0 + 60); }, '#241d5c', sh(0, 1500, 0, 500, '#14103e', 0.9), orb(960, 480, 1500, '#6b4a86', 0.6));
  const random = prng(5);
  for (let i = 0; i < 70; i++) {
    const [x, y] = [Math.round(mix(-2, 26, random())) * 84 - 60, Math.round(mix(-1, 28, random())) * 42 - 20];
    if (x > x0 - 160 && x < x1 + 60 && y > y0 - 100 && y < y1 + 60) continue;
    form(c, (q) => q.roundRect(x, y, 74, 32, 4), i % 3 ? '#2f2769' : '#1c164c');
  }
  form(c, (q) => { q.rect(left, top - 26, right - left, 52); q.rect(left, 1130, right - left, 34); }, '#372d78', sh(right, 0, left, 0, '#8a5a86', 0.6));
  for (const [x, y] of HOUSE.windows) {
    form(c, (q) => q.roundRect(x - 214, y - 298, 428, 596, 14), '#3d3283');
    form(c, (q) => q.rect(x - 180, y - 264, 360, 528), '#151147', sh(x + 180, y - 264, x - 120, y + 264, '#4a3f94', 0.6));
    form(c, (q) => { q.rect(x - 9, y - 264, 18, 528); q.rect(x - 180, y - 70, 360, 18); }, '#3d3283');
  }
  form(c, (q) => q.roundRect(604, 2455, 712, 1420, 20), '#3d3283');
  form(c, (q) => q.rect(648, 2499, 624, 1400), '#1a1450', sh(1290, 0, 800, 0, '#4a3f94', 0.5));
  c.restore();
}

/** What the camera sees of the living room, as a circle round its middle. One way: a little closer to him, then over into the other window, then slowly on towards the telephone */
function gaze(t, p) {
  const near = glide(t, [[p.start - 0.3, 0], [p.shut + 0.5, 1]]);
  const calm = glide(t, [[p.doctor - 0.4, 0], [p.end + 1, 1]]);
  const start = { x: mix(960, 930, near), y: mix(540, 515, near), r: 960 * mix(1, 0.93, near) };
  const goal = { x: ACROSS.x + 26 * calm * ACROSS.size, y: ACROSS.y + (540 - PRACTICE.middle[1] - 10 * calm) * ACROSS.size, r: 960 * ACROSS.size * mix(1, 0.93, calm) };
  const { r } = zoomBetween(start, goal, smooth(p.shut + 0.18, p.doctor + 0.24, t));
  const over = 1 - (1 - (start.r - r) / (start.r - goal.r)) ** 2; // the lit window comes to the middle early, so the way there is never empty
  return { r, x: mix(start.x, goal.x, over), y: mix(start.y, goal.y, over) };
}
/** How the living room lies in the picture, as a transform of its own measure */
export function roomAt(t, s) {
  const { x, y, r } = gaze(t, fatherPlan(s));
  const size = 960 / r;
  return [size, 0, 0, size, 960 - x * size, 540 - y * size];
}
/** S.04 and S.05. lifted = the receiver is off the telephone, for the way out, where it is drawn on top of both worlds. For the way in: hole = one sees through his window what has been drawn before, from = where the picture begins on the left, in the measure of the room */
export function father(ctx, t, s, { lifted = false, hole = false, from = 0 } = {}) {
  const p = { ...fatherPlan(s), lifted, hole, from };
  const seen = gaze(t, p);
  p.r = seen.r;
  const now = { x: 960, y: 540, r: 960 };
  if (seen.r > 130) return through(ctx, seen, now, (c) => livingRoom(c, t, s, p));
  through(ctx, seen, now, (c) => scaled(c, ACROSS.x, ACROSS.y, ACROSS.size, (q) => { // now the house over there is wider than the picture
    q.translate(-PRACTICE.middle[0], -PRACTICE.middle[1]);
    practiceHouse(q, 1);
    practiceWindow(q, t, s, p);
  }));
}
/** How the practice lies in the picture at the end of S.05, as a transform of its own measure */
function practiceAt(t, s) {
  const p = fatherPlan(s);
  const calm = glide(t, [[p.doctor - 0.4, 0], [p.end + 1, 1]]);
  const size = 1 / mix(1, 0.93, calm);
  return [size, 0, 0, size, 960 - (PRACTICE.middle[0] + 26 * calm) * size, 540 - (540 - 10 * calm) * size];
}
/** Where the telephone stands in the picture at the end of S.05: [x, y, size] of its receiver */
export function receiverAt(t, s) {
  const m = practiceAt(t, s);
  return [...through2(m, [PHONE.x, PHONE.y - 106 * PHONE.size]), PHONE.size * m[0]];
}
/** How her house stands far away under the evening sky of S.06, exactly behind the board of the great lever */
const FAR_AWAY = [0.146, 0, 0, 0.146, 1360, 507];
/** For the way out: we go away from the practice, far 0..1. lifted as in father() */
export function practiceFarAway(ctx, t, s, far, lifted) {
  const p = { ...fatherPlan(s), lifted };
  under(ctx, between(practiceAt(t, s), FAR_AWAY, far, [0, 0]), (c) => {
    practiceHouse(c, 1);
    practiceWindow(c, t, s, p);
    if (far > 0.2) halo(c, 960, 500, 1900, '#ffc06a', 0.5 * s2(lin(0.2, 0.8, far)), { grain: 0.4 }); // from far away its light hangs in the air
  });
}
