// 2.63: out of a shelf. Rhys holds a jar up against the low sun, the pea floats in it, and on its label stands a name. The jar beside us on the shelf is larger, and its label is empty.
import { art, at, blob, circlePts, form, H, halo, lin, limb, memo, mix, orb, osc, personS, plate, q4, rgba, s2, scaled, sh, type, W } from '../../../../bausatz/index.mjs';
import { mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { WHO } from './look.mjs';
import { graded, sheet, spreading, through, way } from './s2c_parts.mjs';
import { LAMPS, lampOn } from './s2c_theatre.mjs';
import { handArm } from './s4b_parts.mjs';

/** The jar in his hand: middle of its bottom */
const HELD = [930, 716];
/** The empty label of the large jar: x, y, w, h, and the two ruled lines on it */
export const LABEL = [1322, 372, 470, 330];
export const RULED = [0.36, 0.68];

const evening = () => memo('2c jars evening', () => plate(W + 160, H + 160, (x, y) => {
  const [px, py] = [x - 80, y - 80];
  return 0.95 * Math.exp(-((Math.hypot(px - 250, (py - 520) * 1.1) / 620) ** 1.4)) + 0.1 + 0.12 * (1 - Math.abs(py - 560) / 700);
}, [[0, '#1a1526'], [0.25, '#4a2c30'], [0.5, '#a45f33'], [0.78, '#f0a950'], [1, '#ffe6a8']], { grain: 0.3, seed: 63 }));

/** A jar of glass, origin in the middle of its bottom, w wide, h high to the shoulder. inner(c) paints what is in it, front(c) the label */
function jar(c, w, h, { inner, front, lid = '#6b4a2e' }) {
  const half = w / 2;
  const outline = (q) => blob(q, [[-half * 0.9, 0, 1], [half * 0.9, 0, 1], [half, -h * 0.06], [half, -h * 0.84], [half * 0.72, -h * 0.98, 1], [-half * 0.72, -h * 0.98, 1], [-half, -h * 0.84], [-half, -h * 0.06]]);
  form(c, outline, rgba('#c9d6a0', 0.26));
  form(c, (q) => q.ellipse(0, -h * 0.03, half * 0.86, h * 0.05, 0, 0, 7), rgba('#fff3c4', 0.75)); // the thick bottom gathers the light
  form(c, (q) => blob(q, [[-half * 0.88, -h * 0.05, 1], [half * 0.88, -h * 0.05, 1], [half * 0.95, -h * 0.72, 1], [-half * 0.95, -h * 0.72, 1]], { k: 0.2 }), rgba('#d8b04c', 0.36), sh(-half, -h * 0.4, half * 0.3, -h * 0.3, '#fff0b0', 0.6));
  form(c, (q) => q.ellipse(0, -h * 0.72, half * 0.95, h * 0.028, 0, 0, 7), rgba('#ffeeb8', 0.8));
  inner?.(c);
  front?.(c);
  const strip = (x, wide, colour, a) => form(c, limb([[x * half, -h * 0.9], [x * half * 1.02, -h * 0.5], [x * half, -h * 0.08]], [wide * 0.5, wide, wide * 0.5]), rgba(colour, a));
  strip(-0.9, w * 0.022, '#fffbe6', 0.95);
  strip(-0.74, w * 0.01, '#fffbe6', 0.7);
  strip(0.93, w * 0.03, '#2b2a1c', 0.55);
  strip(0.8, w * 0.008, '#fff3c4', 0.6);
  form(c, (q) => q.roundRect(-half * 0.78, -h * 1.14, w * 0.78, h * 0.18, h * 0.03), lid, sh(-half, 0, half * 0.1, 0, '#f2c98a', 0.85), sh(half * 0.8, 0, half * 0.1, 0, '#2a1a18', 0.8));
  form(c, (q) => q.roundRect(-half * 0.8, -h * 1.0, w * 0.8, h * 0.035, 4), '#2a1a18');
}
/** Paper round the glass: bowed at its lower and upper edge */
function paper(c, x, y, w, h, bow = 0.05) {
  const edge = (q, dx = 0, dy = 0) => {
    q.moveTo(x + dx, y + dy);
    q.quadraticCurveTo(x + w / 2 + dx, y + h * bow * 2 + dy, x + w + dx, y + dy);
    q.lineTo(x + w + dx, y + h + dy);
    q.quadraticCurveTo(x + w / 2 + dx, y + h + h * bow * 2 + dy, x + dx, y + h + dy);
    q.closePath();
  };
  form(c, (q) => edge(q, w * 0.02, h * 0.025), rgba('#2a1a18', 0.5));
  form(c, (q) => edge(q), '#efdfb9', sh(x - w * 0.1, y, x + w * 0.6, y + h * 0.4, '#fff8e0', 1), sh(x + w * 1.1, y + h, x + w * 0.45, y + h * 0.5, '#a9763f', 0.65));
}
const large = () => art('2c jars large', 760, 1240, (c) => {
  c.translate(380, 1150);
  jar(c, 640, 960, {
    lid: '#3e3a33',
    front: (q) => {
      const [x, y, w, h] = [LABEL[0] - 1557, LABEL[1] - 990, LABEL[2], LABEL[3]];
      paper(q, x, y, w, h);
      for (const at0 of RULED) {
        const line = (yy) => { q.moveTo(x + w * 0.1, yy); q.quadraticCurveTo(x + w / 2, yy + h * 0.035, x + w * 0.9, yy); };
        q.lineWidth = 5;
        q.strokeStyle = '#8a6a4a';
        q.beginPath();
        line(y + h * at0);
        q.stroke();
      }
    },
  });
}, 1);
/** Shelf boards: the one we stand on runs away from us, one more above us and one upright at the edge */
const boards = () => art('2c jars boards', W + 160, H + 160, (c) => {
  c.translate(80, 80);
  form(c, [[-90, 1170], [-90, 930], [620, 850], [2010, 850], [2010, 1170]], '#5a3423', sh(200, 860, 700, 1160, '#ffcf80', 0.85), sh(1960, 1100, 1100, 960, '#1d1020', 0.9));
  for (const [y, lean] of [[902, 8], [968, 14], [1050, 20]]) form(c, limb([[-90, y + 46], [700, y], [2010, y + lean]], [2, 3, 5]), '#331b1c');
  form(c, [[-90, -90], [2010, -90], [2010, 66], [-90, 30]], '#23141d', sh(200, 120, 260, -20, '#c77a42', 0.75));
  form(c, [[1886, -90], [2010, -90], [2010, 1170], [1912, 1170]], '#1a0f1a', sh(1870, 500, 1940, 500, '#8a5030', 0.8));
});

/** Where a place of this picture is on the screen while we come nearer */
export const eyeOf = (t, s) => { const [k, aside] = eyeAt(t, s); return ([x, y]) => [960 + (x - 960 - aside) * k, 540 + (y - 540) * k]; };
const eyeAt = (t, s) => { const drift = lin(s.a - 0.6, s.b + 0.5, t); return [1 + 0.08 * drift, mix(-44, 70, drift)]; };
export const twoJars = graded(jars, { x: 1100, y: 420, r: 1200, near: '#f2e4d8', far: '#644a72' });
function jars(ctx, t, s) {
  const [k, aside] = eyeAt(t, s);
  const know = at(t, s.w('knew') - 0.1, 0.4);
  const wrong = s.w('wrong');
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(k, k);
  ctx.translate(-960 - aside, -540);
  ctx.drawImage(evening(), -80, -80);
  halo(ctx, 250, 520, 560, '#ffd98a', 0.7);
  form(ctx, circlePts(250, 520, 84, 48), '#fff0c0', orb(250, 520, 88, '#fffdf0', 1));
  // window bars and the hills far out of focus
  form(ctx, [[-90, 700], [220, 640], [520, 690], [900, 650], [1400, 720], [1400, 900], [-90, 960]], '#7a3f2c', sh(250, 600, 250, 860, '#ffb860', 0.6));
  for (const x of [66, 560]) form(ctx, [[x, -90], [x + 30, -90], [x + 30, 1000], [x, 1000]], '#3a2026', sh(x + (x > 250 ? -6 : 36), 500, x + 15, 500, '#ffcf80', 0.8));
  const nod = -0.06 + 0.24 * at(t, wrong + 0.1, 0.7, s2);
  personS(ctx, 520, 1650 + 3 * Math.sin(t * 1.5), 1480, { ...WHO.hibbert, t, arms: 'none', nod, lean: -0.05, l: 1, r: 0.25, shade: 0.75 });
  // his hand carries the jar, it turns a little so that the name comes to us
  const [x, y] = [HELD[0] + osc(t, 5, 1), HELD[1] + osc(t, 5, 2)];
  const pose = mixPose(POSE.bowl, POSE.flat, 0.25);
  handArm(ctx, WHO.hibbert.look, [486, 590], [610, 876], [x - 24, y + 48], 92, 300, {
    pose, yaw: 68, pitch: 0, roll: 82, l: 0.9, r: 0.1, top: 0.3, shade: 0.8, sleeve: 60, t,
    holding: (c) => scaled(c, x, y + 10, 1, (q) => jar(q, 330, 400, {
      inner: (p) => {
        const [px, py] = [-6 + 7 * Math.sin(t * 1.1), -330 + 6 * Math.sin(t * 1.7)];
        form(p, circlePts(px, py + 46, 26, 40), '#6f8f45', orb(px - 8, py + 38, 24, '#e2f0a8', 1), sh(px + 20, py + 70, px, py + 40, '#25401f', 0.8));
      },
      front: (p) => {
        paper(p, -142, -236, 284, 170);
        type(p, 'PITUITARY', 0, -150, { size: 48, align: 'center', color: '#2a1a24', a: know });
        type(p, 'TUMOR', 0, -96, { size: 48, align: 'center', color: '#2a1a24', a: know });
      },
    }), 0.05 * Math.sin(t * 0.9)),
  });
  ctx.drawImage(boards(), -80, -80);
  // the glass throws a bright patch on the board, away from the sun
  halo(ctx, 1010 + osc(t, 14, 3), 930, 250, '#ffe08a', 0.75, { flat: 0.24, grain: 0.35 });
  halo(ctx, 1620, 986, 420, '#0e0814', 0.8, { op: 'source-over', flat: 0.14, grain: 0.25 });
  ctx.drawImage(large(), 1557 - 380, 990 - 1150);
  halo(ctx, 1800, 1000, 300, '#ffd98a', 0.5, { flat: 0.22 });
  ctx.restore();
}

/** 2.62 → 2.63: a lamp comes down to us and is the bright bottom of the jar he holds */
export const lampToJar = way(0.45, 1.05, (ctx, u, { before, after, t, s, next }) => {
  before(ctx);
  const [x, y, r] = lampOn(LAMPS.software[0], t, s);
  const fly = q4(lin(0, 0.62, u));
  const goal = eyeOf(t, next)([HELD[0] - 6, HELD[1] - 190]);
  const [cx, cy] = [mix(x, goal[0], fly), mix(y, goal[1], fly) - 40 * Math.sin(Math.PI * fly)];
  const size = mix(r, 210, fly);
  const open = q4(lin(0.4, 1, u));
  halo(ctx, cx, cy, size * 2.2, '#fff0b8', 0.7 * lin(0, 0.2, u) * (1 - open));
  through(ctx, spreading(circlePts(cx, cy, size, 60), open), sheet(0, (c) => {
    c.save();
    c.translate(cx - goal[0], cy - goal[1]);
    after(c);
    c.restore();
    const glare = 1 - s2(lin(0.15, 0.75, u));
    if (glare > 0) form(c, [[0, 0], [W, 0], [W, H], [0, H]], rgba('#f4fff2', Math.round(100 * glare) / 100));
  }), 1);
});
