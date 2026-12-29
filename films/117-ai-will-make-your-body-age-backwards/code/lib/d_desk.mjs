// Station D, 4.26 to 4.28: the desk on which the pictures of this film are drawn. Its coordinates are those of the sheet, 1920 × 1080; the desk reaches far beyond.
import { art, circlePts, form, H, LOOK, memo, orb, plate, scaled, W } from '../../../../bausatz/index.mjs';
import { hand, handAt, makeThing, POSE, space, turnedBody } from '../../../../bausatz/hands.mjs';
import { body, fade, rim } from './signs.mjs';
import { box, faded, lineOf, near } from './d_kit.mjs';

const AREA = [-660, -560, 3240, 2200]; // left, top, width, height
const POTS = [['#ffc558', 2060, 120], ['#b3a9dc', 2130, 330], ['#f7c02e', 2050, 540], ['#c0641c', 2140, 740], ['#2a2458', 2060, 950]];
/** Small first sketches of other pictures of the film, on cards */
const SKETCHES = [
  (c) => { c.moveTo(0, 0); c.bezierCurveTo(-70, -80, -110, 80, 0, 0); c.bezierCurveTo(70, -80, 110, 80, 0, 0); },
  (c) => { c.ellipse(0, 0, 40, 56, 0, 0, 7); c.moveTo(50, 0); c.ellipse(0, 0, 50, 66, 0, 0, 7); },
  (c) => { c.rect(-14, -8, 28, 66); c.moveTo(0, -12); c.bezierCurveTo(-22, -34, 2, -48, 2, -66); c.bezierCurveTo(24, -40, 18, -20, 0, -12); },
  (c) => { c.moveTo(-90, 50); c.quadraticCurveTo(-20, 10, 0, -40); c.moveTo(90, 50); c.quadraticCurveTo(30, 10, 14, -40); c.moveTo(-100, -40); c.lineTo(100, -40); c.moveTo(60, -20); c.arc(46, -20, 14, 0, 7); },
];
const deskArt = () => memo('d desk art', () => plate(1620, 1100, (x, y) => 0.06 + 0.9 * near(x, y, 420, 260, 900, 0.8, 1.3) + 0.03 * Math.sin(y * 0.09 + Math.sin(x * 0.006) * 5), [[0, '#241a52'], [0.35, '#4a3270'], [0.7, '#96597a'], [1, '#e2a07c']], { grain: 0.3, seed: 8, step: 8 }));
const things = () => art('d desk things', AREA[2], AREA[3], (c) => {
  c.translate(-AREA[0], -AREA[1]);
  form(c, box(26, 40, W, H), 'rgba(20,10,48,.5)');
  SKETCHES.forEach((sketch, i) => scaled(c, [150, 640, 1130, 1630][i], [-250, -270, -245, -265][i], 1.9, (q) => { // the cards above the sheet
    form(q, box(-112, -72, 236, 160), 'rgba(20,10,48,.45)');
    body(q, box(-118, -80, 236, 160), '#ead9bd', fade(-118, -80, 80, 80, '#fff8e4', 0.9), fade(118, 80, 0, 0, '#a98a92', 0.6));
    q.strokeStyle = '#4a4474';
    q.lineWidth = 3.4;
    q.lineCap = 'round';
    q.beginPath();
    sketch(q);
    q.stroke();
  }, [-0.05, 0.03, -0.02, 0.05][i]));
  // pencils on the left, an eraser
  [[-250, 260, 1.45, '#3f58c4', '#9db4ff'], [-330, 330, 1.52, '#3d9a8c', '#a6efd8'], [-190, 640, 1.38, '#c98a2e', '#ffe39a']].forEach(([x, y, turn, tone, lit]) => scaled(c, x, y, 1, (q) => {
    form(q, box(-290, 2, 620, 40), 'rgba(20,10,48,.4)');
    body(q, box(-300, -20, 540, 40), tone, fade(0, -20, 0, 14, lit, 0.9));
    form(q, [[240, -20], [330, 0], [240, 20]], '#e9c79a', fade(260, -20, 270, 14, '#fff0cf', 0.8));
    form(q, [[304, -6], [332, 0], [304, 6]], tone);
  }, turn));
  scaled(c, -230, 930, 1, (q) => { form(q, box(-88, -40, 190, 100), 'rgba(20,10,48,.4)'); body(q, box(-100, -56, 190, 100), '#e9b0b8', fade(-100, -56, 40, 30, '#fff0ee', 0.8)); form(q, box(-20, -56, 110, 100), '#4a63c8', fade(-20, -56, 60, 40, '#a9bcff', 0.7)); }, -0.3);
  for (const [, x, y] of POTS) {
    form(c, circlePts(x + 14, y + 22, 92), 'rgba(20,10,48,.45)');
    body(c, circlePts(x, y, 90), '#d9cfe8', orb(x - 24, y - 30, 80, '#ffffff', 0.9), rim(circlePts(x, y, 90), '#ffffff', 8, 0.9));
    form(c, circlePts(x, y, 72), '#7d74a8');
  }
});
const SHADE = [[0, '#c3ae96'], [0.5, '#eadabb'], [1, '#fdf5df']];
/** The desk with an empty sheet. paints 0..1 = how full the little pots are of the colours that ran out of the picture */
export function desk(ctx, { paints = 0 } = {}) {
  ctx.drawImage(deskArt(), ...AREA);
  ctx.drawImage(things(), AREA[0], AREA[1]);
  if (paints > 0) for (const [tone, x, y] of POTS) {
    const r = 70 * Math.sqrt(paints);
    form(ctx, circlePts(x, y, r), tone, fade(x - r, y - r, x + r * 0.3, y + r * 0.3, '#fffbe4', 0.6));
  }
}
export const emptySheet = (ctx) => ctx.drawImage(memo('d sheet', () => plate(W, H, (x, y) => 0.35 + 0.6 * near(x, y, 300, 60, 1500, 0.8, 1.3), SHADE, { grain: 0.14, seed: 12, step: 8 })), 0, 0);

// ── the hand with the pencil ──
const WOOD = ['#3f58c4', '#b4c6ff', '#1d2670'];
const pencil = makeThing({ long: 1000, hold: [250, 0] }, (c, { tilt, turn, light, shade }) => {
  const view = space({ tilt, turn });
  turnedBody(c, view, [[-500, 20], [410, 20]], { colours: WOOD, light, shade });
  turnedBody(c, view, [[410, 20], [470, 6]], { colours: ['#e9c79a', '#fff0cf', '#a8683a'], light, shade });
  turnedBody(c, view, [[468, 7], [500, 1]], { colours: ['#2a2458', '#5a5290', '#17133c'], light, shade });
});
const HOLD = { pose: POSE.pinch3, look: LOOK.indigo, yaw: 110, roll: -60, pitch: -28, l: 1, r: 0.15, top: 0.5, shade: 0.7 };
const SIZE = 640;
const SPRITE = [2700, 1700, 500, 500]; // its size and where the tip of the pencil lies in it
/** The whole hand once as a sprite */
const drawingHand = () => art('d drawing hand', SPRITE[0], SPRITE[1], (c) => {
  const [dx, dy] = handAt(0, 0, SIZE, HOLD).along(250);
  hand(c, SPRITE[2] - dx, SPRITE[3] - dy, SIZE, { ...HOLD, holds: pencil.held() });
});
const handShadow = () => art('d drawing hand shadow', SPRITE[0], SPRITE[1], (c) => {
  c.drawImage(drawingHand(), 0, 0);
  c.globalCompositeOperation = 'source-in';
  c.fillStyle = '#3a2468';
  c.fillRect(0, 0, SPRITE[0], SPRITE[1]);
});
/** (x, y) = where the pencil touches the sheet, lift = px above it */
export function pencilHand(ctx, x, y, { lift = 0 } = {}) {
  const [left, top] = [x - SPRITE[2], y - SPRITE[3]];
  faded(ctx, 0.3, (c) => c.drawImage(handShadow(), left + 30 + lift * 0.5, top + 44 + lift * 0.8));
  ctx.drawImage(drawingHand(), left, top - lift);
}
/** A pencil line of which `drawn` 0..1 is there. Returns the place of its end */
export function pencilLine(ctx, points, drawn, { wide = 9, tone = '#4a4474' } = {}) {
  const count = Math.max(1, Math.round(drawn * (points.length - 1)));
  const line = points.slice(0, count + 1);
  if (drawn > 0) lineOf(ctx, line, [[wide, tone, 0.95], [wide * 0.45, '#2c2560', 0.7]]);
  return line.at(-1);
}
