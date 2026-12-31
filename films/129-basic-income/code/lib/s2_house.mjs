// You build your life on it, so you try to knock it over while it is empty (2.41, 2.42). The ball swings through and is the clock of a television show (2.43, 2.44).
import { bk, blob, form, glide, halo, kf, lin, LOOK, memo, mix, orb, osc, P, personS, plate, rgba, ring, s2, sh, W, words, xo } from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { chances, crowd, dusk, placed, stamp } from './signs.mjs';
import { DAY, INK, rect } from './s2_parts.mjs';
import { pencil, POST, postOfPencil } from './s2_salt.mjs';

const GROUND = 852;
const sky = () => memo('129 building sky', () => plate(W + 200, 1000, (x, y) => 0.08 + 0.72 * (y / 860) ** 1.3 + 0.4 * Math.exp(-((Math.hypot((x - 1660) * 0.8, y - 660) / 400) ** 1.6)), [[0, '#5570bc'], [0.38, '#9fb0e2'], [0.64, '#e4b4ac'], [0.83, DAY.peach], [1, '#fff3dc']], { grain: 0.24, seed: 241 }));
const paperFloor = (c) => { // 2400 × 330: the golden floor, sheet on sheet
  form(c, rect(0, 0, 2400, 60), '#ecc170', sh(0, -10, 0, 60, '#fff3cc', 0.9));
  for (let i = 0; i < 15; i++) form(c, [[i * 170 + 40, 0], [i * 170 + 44, 0], [i * 170 - 6, 60], [i * 170 - 12, 60]], rgba('#8a5236', 0.5));
  const random = chances(77, 900);
  for (let i = 0; i < 22; i++) { const y = 60 + i * 12.4; const line = Array.from({ length: 25 }, (_, n) => [n * 100, y + 4 * (random[(i * 25 + n) % 900] - 0.5)]); form(c, [...line, [2400, y + 15], [0, y + 15]], ['#f0dcae', '#dfb468', '#fbeecb', '#d3a04a'][i % 4], sh(0, y + 14, 0, y + 3, '#8a4f4c', 0.55)); }
  form(c, rect(0, 60, 2400, 280), null, sh(0, 340, 0, 130, '#6a3f5c', 0.75));
};
/** The frame of the house: posts and beams come one after the other. [from, to, thick, when 0..1] */
const BEAMS = [
  [[1255, GROUND], [1255, 330], 30, 0.1], [[1500, GROUND], [1500, 330], 30, 0.2], [[1720, GROUND], [1720, 330], 34, 0.3],
  [[994, 520], [1738, 520], 32, 0.4], [[984, 330], [1748, 330], 34, 0.52], [[965, 352], [1365, 104], 32, 0.64], [[1365, 104], [1768, 352], 32, 0.72], [[1365, 330], [1365, 110], 24, 0.82], [[1165, 330], [1165, 232], 20, 0.88], [[1565, 330], [1565, 232], 20, 0.92],
  [[1128, 530], [1255, 662], 20, 0.95], [[1628, 530], [1500, 662], 20, 0.98],
];
function beam(ctx, [x0, y0], [x1, y1], thick, u) {
  if (u <= 0) return;
  const [ex, ey] = [mix(x0, x1, u), mix(y0, y1, u)];
  const l = Math.hypot(x1 - x0, y1 - y0);
  const [nx, ny] = [((y1 - y0) / l) * thick / 2, (-(x1 - x0) / l) * thick / 2];
  const [lx, ly] = nx - ny > 0 ? [nx, ny] : [-nx, -ny]; // the side that looks to the sun, on the right and above
  form(ctx, [[x0 + nx, y0 + ny], [ex + nx, ey + ny], [ex - nx, ey - ny], [x0 - nx, y0 - ny]], '#cf9258', sh(x0 + lx, y0 + ly, x0 - lx * 0.1, y0 - ly * 0.1, '#ffe3b0', 0.9), sh(x0 - lx, y0 - ly, x0 + lx * 0.1, y0 + ly * 0.1, '#7a4060', 0.8));
}
const bedArt = (c) => { form(c, rect(0, 30, 16, 100), '#6a4674'); form(c, rect(8, 84, 230, 26), '#8a5a72', sh(250, 80, 120, 100, '#ffd9ae', 0.7)); form(c, (q) => q.roundRect(12, 52, 226, 40, 12), '#6d84c8', sh(250, 40, 120, 80, '#dfe8ff', 0.85)); form(c, (q) => q.roundRect(16, 36, 64, 30, 12), '#ffffff'); for (const x of [10, 222]) form(c, rect(x, 104, 14, 28), '#5a3a68'); };
const tableArt = (c) => { form(c, rect(0, 0, 200, 16), '#e8b684', sh(210, -10, 90, 10, '#fff1da', 0.9)); for (const x of [16, 172]) form(c, rect(x, 14, 12, 104), '#8a5a72'); form(c, rect(62, -34, 46, 34), '#eca426', sh(112, -40, 80, 0, '#fff0b0', 0.9)); };
const shelfArt = (c) => { form(c, rect(0, 0, 130, 250), '#8a5a72', sh(140, 0, 50, 120, '#e8b89c', 0.7)); for (let r = 0; r < 3; r++) { form(c, rect(10, 12 + r * 80, 110, 66), '#4b3a78'); for (let i = 0; i < 6; i++) form(c, rect(16 + i * 16, 24 + r * 80 + 6 * ((i * r) % 3), 13, 54 - 6 * ((i * r) % 3)), ['#c98a7a', '#8fa3d8', '#eca426', '#7fb0a4'][(i + r) % 4]); } };

/** The ball: it hangs from a point far above the picture. a = its angle, pulled back to the left */
const PIVOT = [958, -900];
const LONG = 1492;
const BALL = 138;
const swing = (t, s) => {
  const [knock, now, living] = [s.w('knock'), s.w('do it now'), s.w('living')];
  const back = kf(t, [[knock - 0.55, -0.02], [knock + 0.5, 0.14], [now - 0.1, 0.19], [living, 0.232], [living + 0.35, 0.245]]);
  return t < living + 0.35 ? back : back - 0.57 * lin(living + 0.35, s.b + 0.75, t) ** 2.0;
};
const ballAt = (t, s) => { const a = swing(t, s); return [PIVOT[0] - Math.sin(a) * LONG, PIVOT[1] + Math.cos(a) * LONG]; };
/** The outline of the ball, for the way into the clock */
export const ballShape = (t, s) => { const [x, y] = ballAt(t, s); return Array.from({ length: 40 }, (_, i) => [x + BALL * Math.cos(i * 0.15708), y + BALL * Math.sin(i * 0.15708)]); };
const ballArt = (c) => { c.translate(150, 190); form(c, rect(-26, -176, 52, 46), '#5b6bb0', sh(30, 0, -10, 0, '#ffffff', 0.7)); form(c, (q) => q.arc(0, 0, BALL, 0, 7), '#46529a', orb(62, -62, 170, '#ffdcb8', 0.95), sh(-150, 130, 0, 0, '#1d2258', 0.95)); c.strokeStyle = rgba('#1d2258', 0.35); c.lineWidth = 5; c.beginPath(); c.arc(0, 0, BALL - 16, 0.6, 2.4); c.stroke(); };
export function buildShot(ctx, t, s) {
  const [build, life] = [s.w('building') - 0.45, s.w('life')];
  const cam = glide(t, [[s.a - 0.6, [1.0, 1200]], [s.a + 0.7, [1.0, 1200]], [life + 0.4, [1.05, 1360]], [s.w('knock') + 0.4, [1.0, 900]], [s.b + 0.8, [1.04, 700]]]);
  const shake = 3 * ring(t - s.w('knock') - 0.4, 3, 4);
  ctx.save();
  ctx.translate(cam[1], GROUND); ctx.scale(cam[0], cam[0]); ctx.translate(-cam[1], -GROUND);
  ctx.drawImage(sky(), -100, -70);
  halo(ctx, 1660, 640, 700, DAY.white, 0.55);
  form(ctx, (q) => blob(q, [[-120, GROUND, 1], [-60, 720], [280, 660], [620, 740], [1000, 690], [1420, 640], [1800, 720], [2060, 680], [2080, GROUND, 1]]), '#a99cc8', sh(0, 640, 0, 800, DAY.peach, 0.75));
  stamp(ctx, 'paper floor', 2400, 330, paperFloor, -240, GROUND - 26, 1);
  form(ctx, [[1000, GROUND + 6], [1730, GROUND + 6], [1330, GROUND + 34], [420, GROUND + 34]], rgba('#6a3f5c', 0.35));
  // your things stand in it already
  const things = [[1290, GROUND - 132, 'your bed', 240, 134, bedArt, 0.1], [1046, GROUND - 118, 'your table', 200, 160, (c) => { c.translate(0, 38); tableArt(c); }, 0.25], [1528, 520 - 16 - 250 + 74, 'your shelf', 130, 250, shelfArt, 0.4]];
  for (const [x, y, name, w, h, art, late] of things) { const u = bk(lin(life - 0.5 + late, life - 0.05 + late, t), 1.1); if (u > 0) { ctx.save(); ctx.translate(x + w / 2, y + h - (name === 'your table' ? 38 : name === 'your shelf' ? 74 : 0)); const size = name === 'your shelf' ? 0.72 * u : u; ctx.scale(size, size); stamp(ctx, name, w, h, art, -w / 2, name === 'your table' ? -h + 2 : -h, 1); ctx.restore(); } }
  // the frame grows out of the first post, which is your pencil
  const span = 1.45;
  for (const [i, [from, to, thick, when]] of BEAMS.entries()) { ctx.save(); ctx.translate(shake * (i % 2 ? 1 : -1) * 0.4, 0); beam(ctx, from, to, thick, xo(lin(build + when * span, build + when * span + 0.45, t))); ctx.restore(); }
  if (t > s.a - postOfPencil.lead + postOfPencil.dur - 1e-4) pencil(ctx, POST.x, POST.y, POST.long);
  // a lamp still burns, then it goes out: nobody lives here yet
  const off = s2(lin(s.w('nobody') - 0.1, s.w('nobody') + 0.25, t));
  const on = xo(lin(life + 0.1, life + 0.4, t)) * (1 - off);
  form(ctx, rect(1372, 536, 4, 60), INK); form(ctx, [[1346, 628], [1362, 594], [1386, 594], [1402, 628]], '#c9742e');
  if (on > 0) halo(ctx, 1374, 640, 260, P.g1, 0.85 * on);
  // the ball, and you who pull it back
  const [bx, by] = ballAt(t, s);
  const comes = s2(lin(s.w('knock') - 0.75, s.w('knock') + 0.05, t));
  const a = swing(t, s);
  if (comes > 0) {
    const lift = -760 * (1 - comes);
    ctx.strokeStyle = '#33397c'; ctx.lineWidth = 13;
    ctx.beginPath(); ctx.moveTo(PIVOT[0], PIVOT[1] + lift); ctx.lineTo(bx + Math.sin(a) * 160, by - Math.cos(a) * 160 + lift); ctx.stroke();
    form(ctx, (q) => q.ellipse(bx - 90, GROUND + 6, 170 * comes, 15, 0, 0, 7), rgba('#6a3f5c', 0.4 * comes));
    placed(ctx, bx, by + lift, 1, a, (c) => stamp(c, 'wrecking ball', 300, 340, ballArt, -150, -190, 1, 1.5));
  }
  const walk = lin(s.w('knock') - 0.5, s.w('knock') + 0.4, t);
  const letGo = s.w('living') + 0.35;
  const freed = t > letGo;
  const px = Math.min(bx - 304, mix(-120, 560, walk));
  const stay = freed ? ballAt(s.w('living') + 0.35, s)[0] - 304 : px;
  if (walk > 0) {
    const x = freed ? stay - 12 * s2(lin(s.w('living') + 0.35, s.w('living') + 0.7, t)) : px;
    form(ctx, [[x - 50, GROUND + 2], [x + 60, GROUND + 6], [x - 230, GROUND + 28], [x - 330, GROUND + 24]], rgba('#6a3f5c', 0.4));
    // the rod with which you pull. When you let go it sinks in your hand
    const hold = [x + 90, GROUND - 306];
    const [rx, ry] = ballAt(Math.min(t, letGo), s);
    const reachOut = Math.hypot(rx - BALL * 0.9 - hold[0], ry - 20 - hold[1]);
    const sinks = bk(lin(letGo, letGo + 0.5, t), 1.4);
    placed(ctx, hold[0], hold[1], xo(lin(0.45, 0.8, walk)), Math.atan2(ry - 20 - hold[1], rx - BALL * 0.9 - hold[0]) + 0.95 * sinks, (c) => form(c, rect(-46, -5, reachOut + 46, 10), '#8a5236', sh(0, -8, 0, 4, '#e8b684', 0.8)));
    personS(ctx, x, GROUND + 6, 440, { t, ph: (px + 120) / 260, amp: mix(1, 0.25, lin(0.8, 1, walk)) * (1 - s2(lin(letGo, letGo + 0.3, t))), arms: walk > 0.55 ? 'pull' : 'down', bow: freed ? 0 : -0.14 * lin(0.6, 1, walk) - 0.05 * osc(t), lean: freed ? 0 : 0.4 * lin(0.6, 1, walk), l: 0.35, r: 1, front: 0.5 });
  }
  ctx.restore();
}

// ── 2.43, 2.44 · five seconds in ──
const CLOCK = { x: 1290, y: 372, r: 282 };
const studioArt = (c) => { // 2000 × 1140
  form(c, rect(0, 0, 2000, 1140), '#5560b4', orb(1330, 420, 1150, '#c9b0dc', 0.95), sh(0, 1140, 0, 760, '#1d2050', 0.9));
  for (let i = 0; i < 12; i++) form(c, [[1330 + (i - 6) * 90, 420], [1330 + (i - 5.6) * 90, 420], [1330 + (i - 5) * 420, -100], [1330 + (i - 6) * 420, -100]], rgba(i % 2 ? '#e8a88c' : '#6d7cc8', 0.3));
  form(c, [[300, 790], [1960, 790], [2100, 960], [120, 960]], '#c98a7a', sh(1300, 760, 1000, 960, '#ffe3b8', 0.9), sh(100, 900, 600, 860, '#4b3a78', 0.8));
  form(c, [[120, 960], [2100, 960], [2100, 1010], [120, 1010]], '#5a3a78');
  for (let i = 0; i < 22; i++) { form(c, (q) => q.arc(180 + i * 88, 985, 12, 0, 7), '#ffe3a0'); }
  form(c, rect(0, 40, 2000, 20), '#26295e');
};
const dialArt = (c) => { // 640 × 720
  c.translate(320, 390);
  form(c, rect(-34, -374, 68, 66), '#8a5a4c', sh(40, 0, -10, 0, '#ffe3b0', 0.8)); form(c, (q) => q.roundRect(-58, -388, 116, 40, 16), '#e6b34c', sh(60, -390, -20, -350, '#fff6d0', 0.9));
  form(c, (q) => q.arc(0, 0, 306, 0, 7), '#d79f38', sh(260, -260, -40, 60, '#fff3c0', 0.95), sh(-260, 260, 20, -20, '#7a4632', 0.85));
  form(c, (q) => q.arc(0, 0, 268, 0, 7), '#fbf2dc', sh(260, -260, 0, 0, '#ffffff', 0.9), sh(-240, 240, 0, 40, '#b9a5d0', 0.7));
  for (let i = 0; i < 60; i++) { c.save(); c.rotate((i * Math.PI) / 30); form(c, rect(i % 5 ? -2.5 : -6, -254, i % 5 ? 5 : 12, i % 5 ? 20 : 40), INK); c.restore(); }
};
/** Hands in front of us: x, how high it reaches, size, pose, coat, late */
const RAISED = [
  [140, 560, 300, 'open', 5, 0, 8], [420, 700, 350, 'point', 9, 0.12, -6], [690, 610, 300, 'spread', 3, 0.3, 5], [1490, 770, 350, 'point', 2, 0.08, 7], [1790, 610, 330, 'open', 10, 0.24, -9],
];
/** A raised arm in the far rows, only an outline with light on its right side. spread 0, 1, 2 = how far the fingers stand apart */
const farArm = (tone, spread) => (c) => { // 130 × 330, the shoulder at 65, 310
  c.translate(65, 310);
  form(c, [[-27, 0], [27, 0], [18, -210], [-18, -210]], tone, sh(34, 0, -4, 0, '#e8a88c', 0.55));
  c.translate(0, -210);
  form(c, (q) => {
    q.roundRect(-23, -44, 46, 54, 16);
    for (let i = 0; i < 4; i++) { const [x, lean] = [-17 + i * 11.4, (i - 1.5) * (2 + 5 * spread)]; q.moveTo(x - 6, -34); q.lineTo(x + lean - 5, -82 + 7 * Math.abs(i - 1.6)); q.lineTo(x + lean + 5, -82 + 7 * Math.abs(i - 1.6)); q.lineTo(x + 6, -34); }
    q.moveTo(18, -2); q.lineTo(42 + 4 * spread, -40); q.lineTo(33 + 4 * spread, -46); q.lineTo(14, -26);
  }, tone, sh(34, -50, -4, -30, '#ffd9ae', 0.6));
};
/** Head and shoulders in the far rows, 220 × 260, the middle of the head at 110, 60 */
const farHead = (tone) => (c) => {
  c.translate(110, 60);
  form(c, (q) => blob(q, [[-92, 190, 1], [-78, 66], [0, 40], [78, 66], [92, 190, 1]]), tone, sh(110, 0, 40, 120, '#e8a88c', 0.4));
  form(c, (q) => q.ellipse(0, 0, 37, 46, 0, 0, 7), tone, sh(48, -30, 6, 10, '#ffd9ae', 0.5));
};
const MINE = [950, 660, 440, 'open', null, 0, 4];
/** One of these arms, painted once and then swaying from the elbow. up 0..1 */
function raised(ctx, t, [x, y, size, pose, coat, , roll], i, up) {
  if (up <= 0) return;
  const paintArm = (c) => hand(c, 400, 560, size, { pose: POSE[pose], side: i % 2 && coat ? 'left' : 'right', yaw: 180, pitch: 2, roll, look: coat ? crowd(coat).look : LOOK.yellow, elbow: [400 - roll * 16, 1700], t: i, l: 0.35, r: 0.95, top: 0.75, shade: coat ? 0.8 : 1 });
  placed(ctx, x, y + 740 * (1 - up) + 8 * Math.sin(t * 2.1 + i * 2) + 800, 1, 0.022 * Math.sin(t * 1.5 + i), (c) => stamp(c, `raised arm ${i}`, 800, 1240, paintArm, -400, -1360, 1));
}
export function showShot(ctx, t, s) {
  const [asks, five, me] = [s.w('everybody'), s.w('five seconds'), s.w('ask it', 0)];
  const cam = glide(t, [[s.a - 0.6, [1.12, CLOCK.x, CLOCK.y]], [asks, [1.04, 1100, 480]], [s.b + 0.8, [1.0, 960, 540]]]);
  ctx.save();
  ctx.translate(cam[1], cam[2]); ctx.scale(cam[0], cam[0]); ctx.translate(-cam[1], -cam[2]);
  stamp(ctx, 'studio', 2000, 1140, studioArt, -40, -30, 1, 1);
  // spotlights that swing
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (const [i, x] of [180, 620, 1060, 1500, 1860].entries()) { const aim = x + 260 * Math.sin(t * 0.9 + i * 1.7); form(ctx, [[x - 20, 30], [x + 20, 30], [aim + 170, 900], [aim - 170, 900]], null, sh(x, 20, x + (aim - x) * 0.6, 760, i % 2 ? '#ffd9a4' : '#c3c8ff', 0.42, 1.3)); form(ctx, (q) => q.ellipse(x, 40, 40, 20, 0, 0, 7), '#fff6dc'); }
  ctx.restore();
  // the clock: its hand runs to five and stays there
  const run = lin(s.a - 0.3, five + 0.35, t) * 5;
  const tick = Math.min(5, Math.floor(run) + bk(lin(0.62, 1, run % 1), 1.6));
  const beat = run < 5 ? Math.exp(-((((run % 1) - 0.9) / 0.09) ** 2)) : 0;
  const rings = 0.02 * ring(t - five - 0.4, 7, 2.2);
  placed(ctx, CLOCK.x, CLOCK.y, 0.92 + 0.012 * beat, rings, (c) => {
    stamp(c, 'show clock', 640, 720, dialArt, -320, -390, 1);
    form(c, (q) => { q.moveTo(0, 0); q.arc(0, 0, 212, -Math.PI / 2, -Math.PI / 2 + (tick * Math.PI) / 30); q.closePath(); }, rgba('#eca426', 0.75));
    words(c, t, [{ w: '5', t: five - 0.1 }], 0, 146, { size: 164, align: 'center', color: INK });
    words(c, t, [{ w: 'SECONDS', t: s.w('seconds in') }], 0, 186, { size: 34, font: 'sans', weight: 700, sp: 2, align: 'center', color: INK });
    c.save(); c.rotate((tick * Math.PI) / 30); form(c, [[-9, 40], [9, 40], [4, -236], [-4, -236]], '#8a3f5c', sh(12, 0, -4, 0, '#f0b8a4', 0.8)); c.restore();
    form(c, (q) => q.arc(0, 0, 22, 0, 7), '#e6b34c', orb(6, -8, 22, '#fff6d0', 0.9));
  });
  if (t > five) halo(ctx, CLOCK.x, CLOCK.y, 620, P.g1, 0.24 * lin(five, five + 0.2, t) * Math.exp(-(t - five) * 0.8));
  // far rows: heads and arms, dark against the stage
  const random = chances(243, 200);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 20 - row * 3; i++) {
    const x = -40 + ((i + 0.5 * (row % 2)) * 2000) / (19 - row * 3) + 26 * random[i + row * 30];
    const y = 960 + row * 52;
    const size = 0.62 + row * 0.24;
    const tone = ['#4b4590', '#383a80', '#272b66'][row];
    const up = xo(lin(asks - 0.3 + 0.9 * random[i + row * 40 + 20], asks + 0.15 + 0.9 * random[i + row * 40 + 20], t)) * (random[i + row * 50 + 9] > 0.3 ? 1 : 0);
    const wave = 0.09 * Math.sin(t * (2 + random[i]) + i * 2);
    placed(ctx, x, y, size, 0, (c) => {
      if (up > 0) placed(c, 46, 20 + 230 * (1 - up), 1, 0.2 * (random[i + 60] - 0.5) * 2 + wave, (q) => stamp(q, `far arm ${row} ${i % 3}`, 130, 330, farArm(tone, i % 3), -65, -310, 1));
      stamp(c, `far head ${row}`, 220, 260, farHead(tone), -110, -60, 1);
    });
  }
  // close to us, one after the other
  RAISED.forEach((arm, i) => raised(ctx, t, arm, i, xo(lin(asks - 0.25 + arm[5] * 1.6, asks + 0.45 + arm[5] * 1.6, t))));
  raised(ctx, t, MINE, 9, xo(lin(me - 0.45, me + 0.2, t)));
  ctx.restore();
  dusk(ctx, 1200, 420, 1450, 0.3);
}
