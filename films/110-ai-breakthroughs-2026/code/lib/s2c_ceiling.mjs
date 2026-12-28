// 2.57: we lie on a trolley and look up. Ceiling plates and lamps go by, one plate is number twelve. Our own feet at the lower edge, his bottle green coat over our legs.
// It begins with the round lamp at (960, 330), radius 190, where the round window of 2.56 stood before the ad break. It ends under the big lamp of the operating room.
import {
  blob, form, H, halo, lin, limb, mixHex, orb, osc, sh, soft, spoken, type, W, widthOf, words,
} from '../../../../bausatz/index.mjs';
import { WHO } from './look.mjs';
import { camera, gloom } from './s2c_parts.mjs';

const LOW = 1.0; // the lens lies this high above the floor
const TOP = 2.9; // the ceiling
const WIDE = 2.35; // half the width of the corridor
const cam = camera({ eye: [0, LOW, 0], at: [0, LOW + 1, -1], f: 700 });
const FIRST = -(TOP - LOW) / Math.tan(((45 + 16.7) * Math.PI) / 180); // the lamp that stands at (960, 330)
const LAMP = 0.56; // its radius in metres
const APART = 2.82; // three plates from lamp to lamp
const SIZE = 0.94; // one plate

/** Metres travelled since the shot began: it was already rolling before the cut */
const rolled = (t, s) => 1.02 * (t - s.a) + 0.05 * (t - s.a) ** 2;
/** The great lamp of the operating room: where it stands at the end */
const LAST = (s) => -rolled(s.b + 0.25, s) - 1.1;
/** The plate with the number is the one between two lamps that hangs over us when it is said */
const TWELVE = (s) => FIRST - APART * (Math.round((rolled(s.w('twelve') + 0.3, s) - 0.1 - FIRST) / APART) - 0.5);

const TONES = ['#1d1b45', '#2d2a5e', '#413d7a', '#5a5494', '#7a74ac', '#9d97c6', '#c0badc', '#e2dcee'];
/** Light on a plate of the ceiling at (X, Z): close to a lamp it is bright */
function lightAt(X, Z, lamps) {
  let sum = 0.12;
  for (const lamp of lamps) sum += 0.7 * Math.exp(-((X / 1.5) ** 2 + ((Z - lamp) / 1.05) ** 2));
  return Math.min(1, sum);
}
function ceiling(ctx, t, s) {
  const gone = rolled(t, s);
  const great = LAST(s) + gone;
  const lamps = [-1, 0, 1, 2, 3].map((i) => FIRST - i * APART + gone).filter((Z) => Z > great + 1.2);
  const offset = FIRST + SIZE / 2; // a lamp hangs in the middle of a plate
  const first = Math.floor((offset + gone - 0.95) / SIZE);
  for (let row = first + 9; row >= first; row--) {
    const near = offset - row * SIZE + gone;
    for (let column = -2.5; column < 2; column++) {
      const x0 = column * SIZE;
      const own = 0.05 * Math.sin(row * 7.3 + column * 3.1);
      const tone = Math.max(0, Math.min(TONES.length - 1.01, (lightAt(x0 + SIZE / 2, near - SIZE / 2, [...lamps, great]) + own) * (TONES.length - 1)));
      const colour = mixHex(TONES[Math.floor(tone)], TONES[Math.floor(tone) + 1], Math.round((tone % 1) * 12) / 12);
      const gap = 0.016;
      cam.face(ctx, [[x0 + gap, TOP, near - gap], [x0 + SIZE - gap, TOP, near - gap], [x0 + SIZE - gap, TOP, near - SIZE + gap], [x0 + gap, TOP, near - SIZE + gap]], colour);
    }
  }
  // number twelve: pressed deep into its plate
  const spot = cam.put([0, TOP, TWELVE(s) + gone]);
  if (spot[3] > 0.5) {
    ctx.save();
    ctx.translate(spot[0], spot[1]);
    const k = (spot[2] * SIZE) / 640;
    ctx.scale(k, k * 0.9);
    type(ctx, '12', -9, 186, { size: 620, align: 'center', color: '#1a173e' });
    type(ctx, '12', 0, 176, { size: 620, align: 'center', color: '#fff7e6' });
    ctx.restore();
  }
  for (const Z of lamps) lampAt(ctx, Z);
  return great;
}
/** A round lamp on the ceiling, a shallow bowl of milk glass in a ring */
function lampAt(ctx, Z) {
  const [x, y, k, depth] = cam.put([0, TOP - 0.05, Z]);
  if (depth < 0.7) return;
  const r = LAMP * k;
  const flat = 0.72 + 0.28 * Math.sin(Math.atan2(TOP - LOW, -Z));
  halo(ctx, x, y, r * 3.3, '#cfc4f2', 0.6, { flat });
  const ring = (grow) => (q) => q.ellipse(x, y, r * grow, r * grow * flat, 0, 0, 7);
  form(ctx, ring(1), '#45407c', sh(x, y + r, x, y - r * 0.4, '#d9d2f5', 0.9));
  form(ctx, ring(0.9), '#efe6ee', orb(x, y, r * 1.05, '#fffdf4', 1), sh(x, y - r, x, y - r * 0.2, '#b9aee0', 0.45));
  halo(ctx, x, y, r * 0.95, '#fffef8', 0.7, { flat, grain: 0.1 });
}

function walls(ctx, t, s) {
  const gone = rolled(t, s);
  for (const side of [-1, 1]) {
    const X = side * WIDE;
    cam.face(ctx, [[X, TOP, 0.9], [X, 0, 0.9], [X, 0, -14], [X, TOP, -14]], '#2b2a63', cam.sh([X, 1.2, -1.6], [X, TOP, -2], '#14143c', 0.95));
    cam.face(ctx, [[X, TOP, 0.9], [X, TOP - 0.12, 0.9], [X, TOP - 0.12, -14], [X, TOP, -14]], '#6d67a2'); // the moulding under the ceiling
    for (let i = 0; i < 6; i++) { // door frames, they give the ride its beat
      const z = -((i * 2.7 + (side > 0 ? 1.3 : 0)) - (gone % 2.7)) + 0.9;
      const frame = (grow) => [[X, 2.28 + grow, z + grow], [X, 0, z + grow], [X, 0, z - 1.1 - grow], [X, 2.28 + grow, z - 1.1 - grow]];
      cam.face(ctx, frame(0.09), '#77719f');
      cam.face(ctx, frame(0), '#1a194a');
    }
  }
}

const COAT = WHO.hibbert.look.coat;
/** Our own body under the coat, the feet, the clipboard on the knees */
function body(ctx, t, s) {
  const lamps = [-1, 0, 1, 2].map((i) => FIRST - i * APART + rolled(t, s));
  const lit = Math.max(...[...lamps, LAST(s) + rolled(t, s)].map((Z) => Math.exp(-(((Z + 1) / 1.1) ** 2))));
  const [base, edge, dark] = COAT;
  ctx.save();
  ctx.translate(osc(t, 3, 1, 3.1), osc(t, 2.4, 2, 4.3));
  // the sheet over the feet: two tents, the light comes from above
  form(ctx, (q) => blob(q, [[520, 1120, 1], [590, 880], [690, 660], [764, 520], [846, 478], [910, 526], [960, 620], [1016, 524], [1080, 474], [1162, 522], [1236, 664], [1330, 880], [1400, 1120, 1]]), '#7c78b4',
    sh(0, 470, 0, 690, '#f2ecfd', 0.55 + 0.4 * lit), sh(960, 700, 900, 590, '#3a3672', 0.8), sh(960, 700, 1024, 590, '#3a3672', 0.5), sh(1350, 0, 1180, 0, '#34306e', 0.8));
  for (const [x, lean] of [[846, -1], [1080, 1]]) form(ctx, limb([[x + 6 * lean, 520], [x + 20 * lean, 620], [x + 12 * lean, 740]], [5, 4, 2]), '#5a5596');
  // his coat over the legs
  form(ctx, (q) => blob(q, [[330, 1140, 1], [400, 960], [560, 800], [720, 742], [960, 762], [1210, 738], [1370, 800], [1530, 960], [1600, 1140, 1]]), base,
    sh(0, 730, 0, 960, edge, 0.4 + 0.4 * lit), sh(1600, 1000, 1290, 910, dark, 0.95), sh(320, 1080, 560, 980, dark, 0.8));
  for (const fold of [[[640, 770], [560, 900], [500, 1100]], [[1290, 766], [1370, 900], [1440, 1100]], [[960, 940], [950, 1010], [956, 1100]]]) form(ctx, limb(fold, [5, 9, 6]), dark);
  clipboard(ctx, t, s, lit);
  ctx.restore();
}
function clipboard(ctx, t, s, lit) {
  ctx.save();
  ctx.translate(960, 740);
  ctx.rotate(-0.035 + osc(t, 0.004, 4, 2));
  form(ctx, (q) => q.roundRect(-352, -126, 720, 330, 16), '#10241c'); // its shadow on the coat
  form(ctx, (q) => q.roundRect(-346, -146, 692, 330, 16), '#5b3a26', sh(0, -150, 0, -60, '#c98f5a', 0.7), sh(350, 0, 150, 0, '#2a1a22', 0.7));
  form(ctx, [[-322, -116], [320, -120], [324, 170], [-318, 174]], '#d9d2e6', sh(0, -130, 0, 60, '#fffaf0', 0.55 + 0.4 * lit), sh(330, 170, 100, 60, '#8f88b8', 0.6));
  form(ctx, (q) => q.roundRect(-84, -166, 168, 44, 12), '#8a86b6', sh(0, -170, 0, -138, '#f4f0ff', 0.9), sh(0, -118, 0, -134, '#2c2860', 0.7));
  form(ctx, (q) => q.arc(0, -156, 9, 0, 7), '#2c2860');
  const said = [...spoken(s.T, 'Rhys Hibbert', undefined, s.a), { t: s.we('Hibbert') + 0.02, e: s.we('Hibbert') + 0.3 }];
  const line = said.map((word, i) => ({ ...word, w: ['RHYS', 'HIBBERT,', '48'][i] }));
  words(ctx, t, line, 0, 30, { size: (92 * 560) / widthOf(ctx, 'RHYS HIBBERT, 48', { size: 92 }), color: '#1b2146', align: 'center' });
  ctx.fillStyle = '#a49ec6';
  for (const [y, w] of [[78, 520], [108, 460], [138, 300]]) ctx.fillRect(-270, y, w, 5);
  ctx.restore();
}

/** A bag on its stand, close to the lens and out of focus. It swings with the trolley */
const bag = () => soft('2c infusion bag', 460, 800, (c) => {
  form(c, limb([[330, -40], [334, 300], [340, 900]], [15, 15, 15]), '#0d0e30', sh(350, 0, 318, 0, '#8c84c8', 0.6));
  form(c, (q) => q.roundRect(60, 70, 240, 370, 46), '#1c1d4e', sh(40, 0, 170, 0, '#c9c0f0', 0.7), sh(0, 460, 0, 260, '#7a72b8', 0.8));
  form(c, limb([[180, 440], [184, 600], [120, 820]], [9, 8, 8]), '#6d67a8');
}, 9);

/** The lamp over the operating table: a dish with seven lenses */
function greatLamp(ctx, Z) {
  const [x, y, k, depth] = cam.put([0, TOP - 0.22, Z]);
  if (depth < 0.6 || depth > 12) return;
  const r = 0.86 * k;
  halo(ctx, x, y, r * 2.4, '#fff1d8', 0.6);
  form(ctx, (q) => q.ellipse(x, y, r, r * 0.95, 0, 0, 7), '#5d568f', sh(x - r, y - r, x + r * 0.4, y + r * 0.3, '#f3ecff', 0.8));
  form(ctx, (q) => q.ellipse(x, y, r * 0.9, r * 0.85, 0, 0, 7), '#8f87bd', sh(x, y + r, x, y - r * 0.5, '#d9d0ee', 0.8));
  for (let i = 0; i < 7; i++) {
    const a = (i / 6) * 2 * Math.PI + 0.3;
    const [cx, cy] = i === 6 ? [x, y] : [x + r * 0.56 * Math.cos(a), y + r * 0.53 * Math.sin(a)];
    form(ctx, (q) => q.ellipse(cx, cy, r * 0.25, r * 0.24, 0, 0, 7), '#fff0d2', orb(cx, cy, r * 0.27, '#fffef8', 1));
    halo(ctx, cx, cy, r * 0.42, '#fff4dc', 0.6, { grain: 0.1 });
  }
}
/** Middle and radius of the great lamp on the screen at t, for the way into the next picture */
export const greatLampAt = (t, s) => {
  const [x, y, k] = cam.put([0, TOP - 0.22, LAST(s) + rolled(t, s)]);
  return { x, y, r: 0.86 * k };
};

export function onTheTrolley(ctx, t, s) {
  form(ctx, [[-60, -60], [W + 60, -60], [W + 60, H + 60], [-60, H + 60]], '#12123a');
  walls(ctx, t, s);
  greatLamp(ctx, ceiling(ctx, t, s));
  gloom(ctx, 960, 330, { near: 420, far: 1350, a: 0.5, tone: '#2a2866' });
  body(ctx, t, s);
  ctx.save();
  ctx.translate(1720, -60);
  ctx.rotate(0.05 * Math.sin((t - s.a) * 2.3));
  ctx.drawImage(bag(), -230, 0, 460, 800);
  ctx.restore();
}
