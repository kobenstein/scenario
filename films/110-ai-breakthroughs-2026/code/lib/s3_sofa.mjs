// Place four, rows 3.45 and 3.46: a Sunday afternoon some time ago. The family sits close around Mary, a hand lies on hers. Inside her a whole sentence glows like a lamp behind a curtain,
// and a grandson leans his back against it. Then the camera sinks to the coffee table: a lump of coal, a slip of paper, a dark sheet of film. Nobody looks at them.
import {
  art, clamp, dress, even, form, H, halo, kf, limb, lin, memo, mix, morph, personF, personS, plate, prng, s2, scaled, sh, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { crumbs, lump, lumpFoot } from './coal.mjs';
import { AMBER, GOLD, WHO } from './look.mjs';
import { leafAt, sceneLanterns } from './s3_lantern.mjs';
import { heardFrom } from './s3_mary.mjs';
import * as my from './s3_parts.mjs';
import { sheet as filmSheet } from './scan.mjs';

const when = (s) => memo('moments of the sofa', () => {
  const { w } = heardFrom(s, '3.45');
  return { a: s.r('3.45'), sentence: w('A sentence'), inside: w('inside her'), whole: w('whole time'), people: w('people'), love: w('love her'), next: w('right next'), b: s.r('3.46'), three: w('The last'), close: w('just as close'), end: s.T.MR(6) };
});

// ── the room: everything in the coordinates of the wide picture. The coffee table begins below it, at y = 1180 ──
const wall = () => memo('wall on a Sunday', () => plate(W + 300, 1300, (x, y) => 0.98 - Math.hypot((x - 120) / 1.5, y - 240) / 1250 + 0.02 * Math.sin(x * 0.045), [
  [0, '#3a1d14'], [0.3, '#6a3a1f'], [0.55, '#a0632f'], [0.78, '#d59a50'], [1, '#f6cf87'],
], { grain: 0.32, seed: 45 }));
/** The low sun comes in from the left and throws the window on the wall, with the leaves of a plant in it */
const patch = () => art('window on the wall', 1500, 900, (c) => {
  const lean = (x, y) => [x + 0.34 * y, y + 0.1 * x];
  for (const [x, y] of [[40, 30], [420, 30], [40, 350], [420, 350]]) form(c, [lean(x, y), lean(x + 340, y), lean(x + 340, y + 280), lean(x, y + 280)], '#ffdf9a', sh(x + 900, 500, x + 100, 100, '#e79a4c', 0.35));
  c.globalCompositeOperation = 'destination-out';
  const random = prng(451);
  for (let i = 0; i < 15; i++) {
    const [a, b, d] = [random(), random(), random()];
    c.save();
    c.translate(...lean(80 + 190 * a, 660 - 480 * b));
    c.rotate(-1.4 + 2.2 * (d - 0.4));
    c.globalAlpha = 0.72;
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(70, -42, 170, 0);
    c.quadraticCurveTo(70, 42, 0, 0);
    c.fill();
    c.restore();
  }
});
const sofaBack = () => art('back of the sofa', 2100, 760, (c) => {
  form(c, (q) => {
    q.moveTo(0, 760);
    q.lineTo(0, 150);
    q.bezierCurveTo(0, 40, 60, 20, 160, 20);
    q.lineTo(1940, 20);
    q.bezierCurveTo(2060, 20, 2100, 50, 2100, 150);
    q.lineTo(2100, 760);
    q.closePath();
  }, '#6b4a24', sh(0, 0, 0, 150, '#f4c274', 0.8), sh(2100, 700, 900, 300, '#2b170c', 0.8));
  for (const x of [700, 1400]) form(c, my.box(x - 4, 60, 8, 700), '#3d2611');
  for (let i = 0; i < 9; i++) form(c, (q) => q.arc(140 + i * 230, 190, 13, 0, 7), '#3d2611', sh(140 + i * 230 - 16, 176, 140 + i * 230, 190, '#f4c274', 0.7));
});

const FAMILY = {
  daughter: { look: dress(['#7a4b2a', '#ffdca0', '#38200f'], 'light', { hair: '#4a2a18', jaw: 0.94 }), hair: 'bun' },
  son: { look: dress(['#4d5a34', '#f0e3a0', '#222a14'], 'light', { hair: '#5c4636', jaw: 1.04 }), hair: 'short' },
  girl: { look: dress(['#9a6a2c', '#ffe6a8', '#4a2f10'], 'light', { hair: '#c08f55', jaw: 0.88 }), hair: 'bob' },
  boy: { look: dress(['#5a3a2c', '#ffd9a4', '#2a1710'], 'light', { hair: '#8a4f2c', jaw: 0.9 }), hair: 'curl' },
  father: { look: dress(['#3f2f28', '#ffd19a', '#1c130f'], 'tan', { hair: '#241812' }), hair: 'short' },
};
const HANDS = [812, 838];
const MARY = { x: 910, y: 1330, h: 1700 };

/** The sentence inside her, in lines as wide as her coat. on 0..1 */
const LINES = [['I LOVE', 0], ['THE CHANGE', 1], ['OF SEASONS', 2]];
function sentence(ctx, t, m) {
  const on = s2(lin(m.inside - 0.35, m.inside + 0.55, t));
  if (on <= 0) return;
  const breathes = 1 + 0.05 * Math.sin(t * 1.7);
  const [x, y] = [MARY.x + 4, 560];
  halo(ctx, x, y, 520 * breathes, GOLD.base, 0.5 * on, { flat: 0.95, grain: 0.35 });
  halo(ctx, x, y, 270 * breathes, GOLD.light, 0.75 * on, { flat: 0.8, grain: 0.2 });
  LINES.forEach(([text, i]) => {
    const u = xo(lin(m.inside - 0.1 + 0.16 * i, m.inside + 0.45 + 0.16 * i, t));
    const size = [100, 79, 79][i];
    const baseline = [504, 594, 682][i];
    halo(ctx, x, baseline - 28, 200, '#fff6d0', 0.34 * u, { flat: 0.32, grain: 0.1 });
    type(ctx, text, x, baseline, { size, align: 'center', color: '#5b2c10', a: u });
  });
}
function grandson(ctx, t, m) {
  // he sits on the sofa with his legs up and leans his back against her side, right against the sentence. He looks the other way
  const leans = 6 * Math.sin(t * 0.8);
  const { look, hair } = FAMILY.boy;
  const glow = s2(lin(m.inside, m.inside + 0.8, t));
  scaled(ctx, 1332 + leans, 1132, 1.06, (c) => {
    c.save();
    c.rotate(-0.13);
    my.contact(c, -40, -30, 330, '#1d0e08', 0.6, 0.3);
    personS(c, 0, 0, 1000, { look, hair, t, sit: 1, lean: 0.3, turn: 0.9, nod: -0.55, arms: 'none', l: 0.55 + 0.45 * glow, r: 0.25, shade: 0.6 });
    // the book on his knees
    form(c, [[176, -470], [330, -430], [342, -300], [196, -322]], '#c79a56', sh(150, -480, 300, -380, '#fff0c8', 0.8));
    form(c, [[196, -322], [342, -300], [352, -308], [206, -332]], '#4b2a16');
    my.armTo(c, look, [-10, -548], [214, -372], { bend: 1, rim: -1, lit: 0.3 });
    c.restore();
  });
}
/** A hand that lies on hers. They are drawn big, because this is where they touch */
function hands(ctx, t) {
  const [x, y] = HANDS;
  my.contact(ctx, x + 26, y + 78, 250, '#24110a', 0.55, 0.3);
  hand(ctx, x + 44, y + 34, 340, { look: WHO.mary.look, side: 'right', pose: POSE.rest, yaw: 158, pitch: -6, roll: 108, elbow: [590, 760], t, l: 1, r: 0.2, top: 0.5, shade: 0.75 });
  my.contact(ctx, x + 22, y + 26, 150, '#3a1c10', 0.6, 0.36);
  hand(ctx, x + 6, y - 14, 372, { look: FAMILY.daughter.look, side: 'left', pose: { ...POSE.pat, thumb: [44, 30, 0, 14, 16] }, yaw: -164, pitch: -10, roll: 78, elbow: [436, 884], t: t + 1, l: 1, r: 0.2, top: 0.6, shade: 0.75 });
}
const lapBlanket = (ctx) => form(ctx, (q) => {
  q.moveTo(560, 1120);
  q.bezierCurveTo(560, 860, 680, 780, 910, 780);
  q.bezierCurveTo(1140, 780, 1240, 860, 1250, 1120);
  q.lineTo(1290, 1400);
  q.lineTo(520, 1400);
  q.closePath();
}, '#38502c', sh(520, 760, 860, 1000, '#f0d889', 0.75), sh(1300, 1300, 960, 960, '#141f12', 0.8));

function family(ctx, t, m) {
  ctx.drawImage(wall(), -150, -120);
  ctx.save();
  ctx.globalAlpha *= 0.85;
  ctx.drawImage(patch(), 250, -80, 1500, 900);
  ctx.restore();
  const b = (k) => 3 * Math.sin(t * 1.4 + k);
  const waits = s2(lin(m.a, m.whole, t)); // all of them lean towards her a little and wait
  // the two who stand behind the sofa, half in the shade. They throw a shadow on the wall to the right
  for (const [x, y, r] of [[560, 170, 150], [1520, 130, 160]]) halo(ctx, x + 130, y + 90, r * 2.1, '#3a1c10', 0.5, { op: 'source-over', grain: 0.2, flat: 1.4 });
  personF(ctx, 420 + 12 * waits, 1570 + b(1), 1560, { ...FAMILY.son, t, arms: 'none', turn: 0.45, nod: -0.35, l: 1, r: 0.25, shade: 0.75 });
  personF(ctx, 1380 - 14 * waits, 1500 + b(2), 1540, { ...FAMILY.father, t: t + 2, arms: 'none', turn: -0.5, nod: -0.35, l: 0.9, r: 0.15, shade: 0.8 });
  ctx.drawImage(sofaBack(), -90, 300, 2100, 760);
  halo(ctx, MARY.x + 190, 560, 480, '#2a140b', 0.55, { op: 'source-over', grain: 0.2, flat: 1.2 }); // her shadow on the sofa
  form(ctx, my.box(-100, 800, W + 200, 420), '#7a5428', sh(0, 780, 0, 900, '#e2ac60', 0.7), sh(0, 1240, 0, 900, '#26140a', 0.85));
  // on the right a girl, she has climbed on the arm of the sofa
  personF(ctx, 1700 - 10 * waits, 1290 + b(3), 1360, { ...FAMILY.girl, t: t + 1, sit: 1, arms: 'none', turn: -0.6, nod: 0.05, l: 1, r: 0.2, shade: 0.65 });
  scaled(ctx, 1700 - 10 * waits, 1290 + b(3), 1.36, (c) => {
    my.armTo(c, FAMILY.girl.look, [98, -556], [44, -336], { bend: -1, rim: -1, lit: 0.4 });
    my.armTo(c, FAMILY.girl.look, [-98, -556], [-30, -330], { bend: 1, rim: -1, lit: 0.8 });
  });
  // the daughter on the left, close to her
  personF(ctx, 372 + 10 * waits, 1390 + b(4), 1640, { ...FAMILY.daughter, t, sit: 1, arms: 'none', turn: 0.62, nod: -0.05, l: 1, r: 0.35, shade: 0.6 });
  // Mary
  personF(ctx, MARY.x, MARY.y, MARY.h, { ...WHO.mary, t, sit: 1, arms: 'none', turn: 0.02, nod: -0.05 + 0.06 * Math.sin(t * 0.7), l: 1, r: 0.3, shade: 0.55 });
  sentence(ctx, t, m);
  lapBlanket(ctx);
  scaled(ctx, MARY.x, MARY.y, MARY.h / 1000, (c) => {
    my.armTo(c, WHO.mary.look, [-98, -554], [-120, -300], { bend: 1, rim: -1, lit: 0.9, hand: false, cuff: 34 });
    my.armTo(c, WHO.mary.look, [98, -554], [150, -300], { bend: -1, rim: -1, lit: 0.35, hand: false, cuff: 34 });
  });
  // her daughter's upper arm, from the shoulder down to the elbow. The rest of it belongs to the hand
  const { look } = FAMILY.daughter;
  form(ctx, limb([[372 + 10 * waits + 150, 1390 + b(4) - 872], [500, 690], [452, 872]], [78, 76, 66]), look.coat[0], sh(410, 600, 500, 640, look.coat[1], 0.8), sh(610, 760, 500, 700, look.coat[2], 0.8));
  hands(ctx, t);
  grandson(ctx, t, m);
}

// ── the coffee table, in the coordinates of its own picture (0 … 1080), far edge at y = 118 ──
const COAL = { x: 700, y: 560, w: 360, roll: 0.5 };
/** A cup from above at a slant, its foot at (x, y), r = half its width. The tea in it is dark */
function cup(c, x, y, r, tone = '#e9d3a8') {
  c.save();
  c.translate(x, y);
  c.scale(r / 100, r / 100);
  form(c, (q) => q.ellipse(0, 6, 158, 66, 0, 0, 7), '#d2b27c', sh(-170, -20, 20, 20, '#fff1cc', 0.9), sh(170, 60, 40, 20, '#6b431f', 0.6));
  c.lineWidth = 22;
  c.strokeStyle = '#b98f58';
  c.beginPath();
  c.ellipse(116, -78, 44, 36, 0.3, -1.9, 1.9);
  c.stroke();
  form(c, (q) => {
    q.moveTo(-100, -140);
    q.bezierCurveTo(-98, -50, -70, 6, 0, 8);
    q.bezierCurveTo(70, 6, 98, -50, 100, -140);
    q.closePath();
  }, tone, sh(-120, -60, 10, -50, '#fffaf0', 0.95), sh(120, -60, -10, -40, '#8a5a2c', 0.7));
  form(c, (q) => q.ellipse(0, -140, 100, 40, 0, 0, 7), '#fff3d6', sh(-60, -180, 40, -120, '#b98f58', 0.5));
  form(c, (q) => q.ellipse(0, -134, 88, 32, 0, 0, 7), '#5a2c12', sh(90, -150, -30, -130, '#d98a3c', 0.7));
  c.restore();
}
/** A long shadow on the table: the sun stands low on the left */
const longShadow = (c, x, y, half, long) => {
  const fall = c.createLinearGradient(x, 0, x + long, 0);
  fall.addColorStop(0, 'rgba(44,20,8,.78)');
  fall.addColorStop(1, 'rgba(44,20,8,0)');
  c.fillStyle = fall;
  c.beginPath();
  c.moveTo(x, y - half * 0.5);
  c.lineTo(x + long, y - half * 0.35 + 0.1 * long);
  c.lineTo(x + long, y + half * 0.75 + 0.1 * long);
  c.lineTo(x, y + half * 0.5);
  c.closePath();
  c.fill();
};
const table = () => art('the coffee table', W + 240, 1240, (c) => {
  c.translate(120, 0);
  // knees and carpet behind it, in the shade
  form(c, my.box(-120, 0, W + 240, 200), '#3a2012', sh(0, 0, 0, 170, '#1c0e08', 0.8));
  const [far, near] = [118, 1240];
  const top = [[250, far], [1690, far], [2320, near], [-420, near]];
  form(c, top, '#96602c', sh(-300, 300, 1100, 700, '#f3bd6c', 0.8), sh(2100, 1100, 1000, 500, '#4a2611', 0.7));
  c.save();
  c.beginPath();
  for (const [i, p] of top.entries()) c[i ? 'lineTo' : 'moveTo'](...p);
  c.clip();
  const random = prng(346);
  const at = (u, v) => [mix(mix(250, -420, v), mix(1690, 2320, v), u), mix(far, near, v)];
  c.strokeStyle = 'rgba(70,34,12,.35)';
  for (let i = 0; i < 46; i++) { // the grain of the wood runs to the vanishing point
    const [a, b, d] = [random(), random(), random()];
    c.lineWidth = 1.5 + 3 * d;
    c.beginPath();
    c.moveTo(...at(a, b * 0.6));
    c.quadraticCurveTo(...at(a + 0.012 * (d - 0.5), b * 0.6 + 0.2), ...at(a, b * 0.6 + 0.4));
    c.stroke();
  }
  for (const u of [0.25, 0.5, 0.75]) form(c, [at(u - 0.001, 0), at(u + 0.001, 0), at(u + 0.001, 1), at(u - 0.001, 1)], '#5a3014');
  // the window lies on it: two bright fields with the bar between them
  c.globalCompositeOperation = 'screen';
  for (const [u0, u1] of [[0.1, 0.36], [0.4, 0.66]]) form(c, [at(u0, 0), at(u1, 0), at(u1 + 0.2, 1), at(u0 + 0.2, 1)], 'rgba(255,190,96,.34)');
  c.globalCompositeOperation = 'source-over';
  c.restore();
  form(c, [[250, far], [1690, far], [1696, far + 10], [246, far + 10]], '#ffe0a0');
  // ── what stands on it ──
  longShadow(c, 1170, 300, 110, 700);
  cup(c, 1080, 300, 82, '#d9b27a');
  longShadow(c, 390, 330, 110, 620);
  cup(c, 300, 330, 86);
  // the slip of paper with the numbers
  c.save();
  c.translate(1260, 520);
  c.transform(1, 0.1, -0.36, 0.7, 0, 0);
  form(c, my.box(-186, -118, 400, 260), 'rgba(44,20,8,.5)');
  form(c, [[-200, -130], [196, -134], [204, 126], [-196, 130]], '#fff0cc', sh(260, 200, 0, 0, '#d79f5c', 0.7));
  c.strokeStyle = 'rgba(120,90,140,.28)';
  c.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    c.beginPath();
    c.moveTo(-196, -70 + i * 54);
    c.lineTo(200, -74 + i * 54);
    c.stroke();
  }
  type(c, '2  3  5  7  11', 0, 34, { size: 92, font: 'italic', align: 'center', color: '#2c2350' });
  c.restore();
  // the dark film with the oval
  c.save();
  c.translate(1560, 800);
  c.transform(1, 0.06, -0.42, 0.62, 0, 0);
  form(c, my.box(-226, -166, 480, 372), 'rgba(44,20,8,.55)');
  c.rotate(-0.12);
  filmSheet(c, 0, 0, 380, { lit: 0.8 });
  form(c, [[-226, -186], [-120, -186], [40, 186], [-90, 186]], 'rgba(255,220,160,.13)');
  c.restore();
}, 1);
function coalOnTable(ctx) {
  const { x, y, w, roll } = COAL;
  const ground = y + lumpFoot(w, { roll });
  longShadow(ctx, x + 90, ground - 34, 120, 520);
  my.contact(ctx, x + 14, ground - 8, 0.6 * w, '#1c0c06', 0.85, 0.2);
  crumbs(ctx, x + 10, ground + 6, 190, { count: 16, size: 6, colour: '#ffcf8a' });
  lump(ctx, x, y, w, { roll, light: -2.75, colour: AMBER.light, power: 0.95, back: '#7a4a2a' });
}
function coffeeTable(ctx, t) {
  ctx.drawImage(table(), -120, 0, W + 240, 1240);
  for (const [x, y, k] of [[300, 210, 1], [1080, 186, 0.9]]) { // steam
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < 2; i++) {
      ctx.strokeStyle = 'rgba(255,240,214,.16)';
      ctx.lineWidth = (15 - 5 * i) * k;
      ctx.beginPath();
      for (let v = 0; v <= 1.01; v += 0.1) ctx[v ? 'lineTo' : 'moveTo'](x - 14 + 28 * i + (6 + 18 * v) * Math.sin(v * 5 - t * 1.5 + 2 * i), y - 150 * v * k);
      ctx.stroke();
    }
    ctx.restore();
  }
  coalOnTable(ctx);
}
/** Huge in front, out of focus: the shoulder of a cup. It slides out of the picture as the camera comes down */
const nearCup = () => art('the cup in front', 900, 700, (c) => {
  c.translate(420, 480);
  cup(c, 0, 0, 250, '#c89a60');
}, 0.5);

const TABLE_AT = 1130; // where the picture of the table begins below the picture of the family
const cameraAt = (t, m) => ({
  zoom: kf(t, [[m.a - 0.8, 2.3], [m.a + 0.2, 2.05, s2], [m.inside + 0.1, 1.08, s2], [m.next - 0.2, 1.02], [m.b - 0.1, 1.1, s2], [m.b + 0.75, 1, s2]]),
  x: kf(t, [[m.a - 0.8, HANDS[0]], [m.a + 0.2, HANDS[0] + 20], [m.inside + 0.1, 950, s2], [m.next - 0.2, 960], [m.b - 0.1, 980, s2], [m.b + 0.75, 960, s2]]),
  y: kf(t, [[m.a - 0.8, HANDS[1] - 20], [m.a + 0.2, HANDS[1] - 60], [m.inside + 0.1, 452, s2], [m.next - 0.2, 446], [m.b - 0.1, 480, s2], [m.b + 0.95, TABLE_AT + 540, s2]]),
});
export function sceneSofa(ctx, t, s) {
  const m = when(s);
  const { zoom, x, y } = cameraAt(t, m);
  const [half, high] = [W / 2 / zoom, H / 2 / zoom];
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(zoom, zoom);
  ctx.translate(-clamp(x, half - 40, W + 40 - half), -Math.max(y, high - 112));
  if (y - high < TABLE_AT + 120) family(ctx, t, m);
  if (y + high > TABLE_AT - 10) {
    const shade = ctx.createLinearGradient(0, TABLE_AT - 260, 0, TABLE_AT + 10); // under the edge of the sofa it gets dark
    shade.addColorStop(0, 'rgba(28,14,8,0)');
    shade.addColorStop(1, 'rgba(28,14,8,1)');
    ctx.fillStyle = shade;
    ctx.fillRect(-200, TABLE_AT - 260, W + 400, 272);
    ctx.save();
    ctx.translate(0, TABLE_AT);
    coffeeTable(ctx, t);
    ctx.restore();
  }
  ctx.restore();
  const down = lin(m.b - 0.1, m.b + 0.95, t);
  if (down > 0 && down < 1) ctx.drawImage(nearCup(), -400, mix(H + 60, -900, s2(down)), 1100, 856);
  halo(ctx, 80, 60, 1300, AMBER.light, 0.16 + 0.012 * Math.sin(t * 1.1), { grain: 0.5 });
}

// ── 3.44 → 3.45 ──
const LEAF = [[0, 190], [18, 108], [96, 128], [84, 92], [172, 40], [146, 22], [168, -52], [106, -34], [92, -66], [42, -20], [66, -132], [34, -112], [0, -190], [-34, -112], [-66, -132], [-42, -20], [-92, -66], [-106, -34], [-168, -52], [-146, 22], [-172, 40], [-84, 92], [-96, 128], [-18, 108]];
/** The outline of the hand that lies on hers, as it stands in the first picture of 3.45: its fingers point right */
const HAND_SHAPE = [[-330, 92], [-180, 78], [-60, 104], [70, 118], [196, 112], [226, 92], [214, 66], [286, 60], [306, 34], [290, 8], [330, -10], [338, -40], [316, -58], [312, -88], [286, -106], [160, -104], [40, -118], [-10, -150], [-30, -196], [-66, -204], [-88, -170], [-96, -118], [-190, -92], [-330, -70]];
/** The leaf in her hand fills the picture, and as it draws together again it is the hand that lies on hers */
export const leafToHand = (next) => ({
  k: 'fn',
  lead: 0.52,
  dur: 1.1,
  fn(ctx, u, before, after, t, s) {
    const m = when(next);
    const [lx, ly, wide] = leafAt(t, s);
    const near = lin(0, 0.46, u);
    const grown = mix(wide / 400, 9.5, near ** 2.6);
    const cam = cameraAt(t, m);
    const target = [W / 2 + (HANDS[0] - cam.x) * cam.zoom, H / 2 + (HANDS[1] - cam.y) * cam.zoom];
    const back = s2(lin(0.46, 0.94, u));
    if (u < 0.46) sceneLanterns(ctx, t, s);
    else ctx.drawImage(my.sheet(1, after), 0, 0);
    const size = u < 0.46 ? grown : Math.exp(mix(Math.log(9.5), Math.log(cam.zoom * 0.5), back));
    const at = u < 0.46 ? [mix(lx, W / 2, s2(near)), mix(ly, H / 2, s2(near))] : [mix(W / 2, target[0], back), mix(H / 2, target[1], back)];
    const flat = u < 0.46 ? mix(0.62, 1, near) : 1;
    const turn = u < 0.46 ? 0.5 * (1 - s2(near)) : 0;
    const shape = morph(even(LEAF, 120, 0.12), even(HAND_SHAPE, 120, 0.35), s2(lin(0.42, 0.86, u)));
    const skin = FAMILY.daughter.look.skin[0];
    ctx.save();
    ctx.globalAlpha *= s2(lin(0, 0.12, u)) * (1 - s2(lin(0.84, 1, u)));
    ctx.translate(...at);
    ctx.scale(size, size * flat);
    ctx.rotate(turn);
    const step = Math.round(12 * s2(lin(0.5, 0.86, u))) / 12;
    form(ctx, shape, step < 0.5 ? mixGold(step * 2) : mixSkin(step * 2 - 1, skin), sh(-190, -180, 40, 40, GOLD.core, 0.7), sh(190, 190, 20, 0, '#b0691c', 0.6));
    ctx.globalAlpha *= 1 - lin(0.45, 0.7, u);
    ctx.strokeStyle = '#b0691c';
    ctx.lineCap = 'round';
    for (const [x, y, w] of [[0, -164, 7], [124, -28, 5], [-124, -28, 5], [112, 56, 4], [-112, 56, 4]]) {
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(0, 92);
      ctx.quadraticCurveTo(x * 0.3, mix(92, y, 0.45), x, y);
      ctx.stroke();
    }
    ctx.restore();
  },
});
const blendTo = (a, b, u) => `#${[1, 3, 5].map((i) => Math.round(mix(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), u)).toString(16).padStart(2, '0')).join('')}`;
const mixGold = (u) => blendTo(GOLD.base, '#eeb46a', u);
const mixSkin = (u, skin) => blendTo('#eeb46a', skin, u);

export const sofaShots = () => [{ id: '3.45', draw: sceneSofa }]; // 3.46 goes on in the same picture, then comes the break
