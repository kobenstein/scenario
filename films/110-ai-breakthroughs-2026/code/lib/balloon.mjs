// The golden balloon FOR EVERYBODY: it only leaves when everybody is in. Rows A.02, E.01 to E.03 and the end picture.
//   balloon(ctx, x, y, k, { t, l: 1, r: .1, flame: .3, people: (c) => … })
// Place   x, y = middle of the underside of the basket, k = px per metre. Everything in here is in metres, y up is negative, also inside people() and inFront().
//         B.wide × B.high = the envelope, B.top = its highest point, the whole thing is 13.1 m high and 9.6 m wide: 400 px wide it needs k = 42.
//         The basket is B.basket = [width, height] in metres, its rim lies at y = −B.basket[1]. People in it stand on y = −.12: personF(c, .6, −.12, 1.75, …), 1.75 = 1.75 m.
// Light   l, r 0..1 = the sun from the left or right, sun = its colour, deep = colour of the side in the shade. flame 0..1 = the burner, it lights the cloth from inside. glow 0..1 = the cloth shines by itself (night)
// Cloth   full 0..1: 1 = tight and round, .6 = limp with folds. Round its waist runs a ring of patches, one in the coat colour of everybody we met.
// Moves   sway = radians it leans round the middle of the basket. It never hangs quite still, t moves cloth and lines.
// People  people(c) paints whoever is in the basket: behind its front, in front of the ropes at the back. inFront(c) = hands on the rim, somebody on the ladder.
// Ropes   ladder: length in metres of the rope ladder at B.ladder, 0 = pulled in · tether(ctx, x, y, k, to, { sway, sag, t }) = the rope from the basket to a hand or a peg at the screen point `to`
//         onRung(n) = where rung n of the ladder lies, metres below the rim, 0 = top
import { art, clamp, form, limb, lin, mix, mixHex, orb, osc, personF, prng, rgba, scaled, sh, trace, type, widthOf } from '../../../../bausatz/index.mjs';
import { AMBER } from './look.mjs';

export const B = { wide: 9.6, high: 9.9, top: -13.1, mouth: -3.2, basket: [4.1, 1.28], ladder: -2.36 };
const GORES = 16; // eight of them on our side
const CLOTH = ['#f2bb3d', '#dd9c2b'];
const LIT = '#ffeeb0';
const PATCHES = ['#2f6fb4', '#6a3a78', '#1f6a5a', '#35457f', '#8a4a5c', '#4b7fae', '#5f6d36', '#54418a'];

/** Half the width of the cloth at a share v of its height, 0 = top, 1 = mouth */
function girth(v, full) {
  const round = Math.sin(Math.PI * Math.min(1, v / 0.84) ** 0.62 * 0.5);
  const upper = v < 0.42 ? Math.sqrt(1 - ((0.42 - v) / 0.42) ** 2.15) : 1;
  const lower = v < 0.42 ? 1 : mix(1, 0.17, lin(0.42, 1, v) ** 2.05);
  const limp = (1 - full) * (0.3 * lin(0.35, 0.95, v) + 0.06);
  return (B.wide / 2) * Math.min(upper, 0.4 + round) * lower * (1 - limp);
}
const heightAt = (v, full) => B.mouth - B.high * mix(1, 0.93, 1 - full) * (1 - v);
/** The seam at `share` −1..1 of the way round (0 = towards us), as points from the top to the mouth */
function seam(share, t, full) {
  const angle = (share * Math.PI) / 2;
  return Array.from({ length: 33 }, (_, i) => {
    const v = i / 32;
    const fold = (1 - full) * 0.34 * Math.sin(v * 9 + share * 11 + t * 0.7) * lin(0.2, 0.8, v);
    const breath = 0.02 * Math.sin(t * 0.9 + v * 3) * Math.sin(Math.PI * v);
    return [girth(v, full) * (1 + breath) * Math.sin(angle) + fold * Math.cos(angle) * 0.5, heightAt(v, full)];
  });
}

/** Cloth of the envelope: gores, patches round the waist, one light over all of it */
function envelope(c, { t, l, r, sun, deep, flame, glow, full }) {
  const count = GORES / 2;
  const seams = Array.from({ length: count + 1 }, (_, i) => seam((i / count) * 2 - 1, t, full));
  const outline = [...seams[0], ...[...seams[count]].reverse()];
  // the dark inside of the mouth, seen from slightly below
  form(c, (q) => q.ellipse(0, B.mouth, girth(1, full) + 0.03, 0.2, 0, 0, 7), '#4a2a18', sh(0, B.mouth + 0.2, 0, B.mouth - 0.25, AMBER.base, clamp(0.25 + flame)));
  for (let i = 0; i < count; i++) {
    const cell = [...seams[i], ...[...seams[i + 1]].reverse()];
    form(c, cell, CLOTH[i % 2]);
    const [from, to] = [15, 18]; // the ring of patches
    form(c, [...seams[i].slice(from, to + 1), ...seams[i + 1].slice(from, to + 1).reverse()], PATCHES[i]);
    // every gore is a little cushion: a fold of shade along one seam
    const fold = seam(((i + 0.8) / count) * 2 - 1, t, full);
    form(c, [...fold, ...[...seams[i + 1]].reverse()], rgba('#7a4a18', 0.2));
  }
  form(c, outline, null,
    sh(r >= l ? -B.wide * 0.62 : B.wide * 0.62, -5.6, r >= l ? B.wide * 0.12 : -B.wide * 0.12, -9.4, deep, 0.9),
    sh(0, B.mouth + 0.4, 0, -6.6, deep, 0.62 * (1 - 0.6 * flame)),
    l > 0 && orb(-B.wide * 0.36, -9.6, 4.6, sun, 0.8 * l),
    r > 0 && orb(B.wide * 0.36, -9.6, 4.6, sun, 0.8 * r),
    glow > 0 && orb(0, -8, 6.4, LIT, 0.7 * glow),
    flame > 0 && orb(0, B.mouth - 0.6, 5.4, AMBER.light, 0.85 * flame),
    flame > 0 && orb(0, B.mouth - 0.1, 2.6, AMBER.core, 0.9 * flame));
  c.save();
  c.lineWidth = 0.035;
  c.strokeStyle = '#9a6a22';
  c.globalAlpha *= 0.55;
  for (const line of seams.slice(1, -1)) {
    c.beginPath();
    trace(c, line, false);
    c.stroke();
  }
  c.restore();
  // the ring that closes it at the bottom
  form(c, (q) => q.ellipse(0, B.mouth, girth(1, full) + 0.04, 0.09, 0, 0, 7), '#7a4f1d', sh(l > r ? -0.9 : 0.9, 0, 0, 0, sun, 0.7));
}

/** Woven willow, one basket wide, as a cached picture. size = how sharp */
const wicker = (size) => art(`110 balloon wicker ${size}`, 440, 150, (c) => {
  const random = prng(77);
  form(c, [[0, 0], [440, 0], [440, 150], [0, 150]], '#6d4526');
  for (let row = 0; row < 15; row++) {
    for (let k = -1; k < 23; k++) {
      const x = k * 20 + (row % 2) * 10;
      const y = 5 + row * 10;
      const tone = mixHex('#8d5c32', '#b98148', random());
      form(c, (q) => q.ellipse(x + 10, y, 10.5, 4.6, 0, 0, 7), tone, sh(0, y + 5, 0, y - 2, '#4a2b1c', 0.75), sh(0, y - 6, 0, y - 1, '#e2ac6a', 0.4));
    }
  }
}, size);

const FEET = 0.12; // the basket is a little narrower at its foot
function basketPath(q) {
  const [w, h] = B.basket;
  q.moveTo(-w / 2, -h);
  q.lineTo(w / 2, -h);
  q.quadraticCurveTo(w / 2 - FEET * 0.4, -h * 0.4, w / 2 - FEET, -0.1);
  q.quadraticCurveTo(w / 2 - FEET - 0.02, 0, w / 2 - FEET - 0.14, 0);
  q.lineTo(-w / 2 + FEET + 0.14, 0);
  q.quadraticCurveTo(-w / 2 + FEET + 0.02, 0, -w / 2 + FEET, -0.1);
  q.quadraticCurveTo(-w / 2 + FEET * 0.4, -h * 0.4, -w / 2, -h);
  q.closePath();
}
function basketFront(c, { l, r, sun, deep, flame, k }) {
  const [w, h] = B.basket;
  const size = k > 90 ? 2.6 : 1.2;
  form(c, basketPath, '#6d4526',
    (q) => q.drawImage(wicker(size), -2.2, -h - 0.05, 4.4, 1.5),
    sh(0, 0.1, 0, -h * 0.9, '#2a1828', 0.75),
    sh(r >= l ? -w * 0.6 : w * 0.6, 0, r >= l ? 0.3 : -0.3, 0, deep, 0.6),
    sh(w / 2 + 0.1, 0, w / 2 - 0.9, 0, sun, 0.5 * r), sh(-w / 2 - 0.1, 0, -w / 2 + 0.9, 0, sun, 0.5 * l));
  // the cloth with the words, tied on at both ends
  const [top, foot, side] = [-h + 0.27, -0.27, w / 2 - 0.13];
  form(c, (q) => {
    q.moveTo(-side, top);
    q.quadraticCurveTo(0, top + 0.07, side, top);
    q.lineTo(side - 0.05, foot);
    q.quadraticCurveTo(0, foot + 0.07, -side + 0.05, foot);
    q.closePath();
  }, '#f1e5c8', sh(0, foot + 0.12, 0, top + 0.1, '#b08a72', 0.55), sh(r >= l ? -side : side, 0, r >= l ? 0 : 0, 0, deep, 0.32), sh(0, top - 0.05, 0, top + 0.2, '#fffbe8', 0.6));
  const words = 'FOR EVERYBODY';
  scaled(c, 0, 0, 0.01, (q) => {
    const fit = 356 / widthOf(q, words, { size: 100, font: 'serif', sp: 3 });
    type(q, words, 1.5 * fit, (foot + top) * 50 + 34 * fit + 4, { size: 100 * fit, sp: 3 * fit, align: 'center', color: '#2a1c4c' });
  });
  // padded rim
  form(c, limb([[-w / 2 - 0.03, -h], [0, -h + 0.015], [w / 2 + 0.03, -h]], [0.085, 0.085, 0.085]), '#4b2c22', sh(0, -h - 0.1, 0, -h + 0.04, mixHex(sun, AMBER.light, flame), 0.55 + 0.3 * flame));
}

/** Lines between two places as thin strips. ropes = [[from, to], …] */
function ropes(c, list, width, colour) {
  c.save();
  c.lineWidth = width;
  c.strokeStyle = colour;
  c.beginPath();
  for (const [from, to] of list) {
    c.moveTo(...from);
    c.lineTo(...to);
  }
  c.stroke();
  c.restore();
}

const STEP = 0.36; // metres from rung to rung
export const onRung = (n) => [B.ladder, -B.basket[1] + 0.1 + n * STEP];
function ladder(c, long, t, sun, l) {
  const rows = Math.floor(long / STEP);
  const at = (side, y) => [B.ladder + side * 0.21 + 0.018 * (y / Math.max(1, long)) * Math.sin(t * 1.3 + y), -B.basket[1] + y];
  for (const side of [-1, 1]) {
    form(c, limb([at(side, 0), at(side, long / 2), at(side, long)], [0.024, 0.024, 0.024]), '#caa86c', sh(B.ladder + side * 0.2 - 0.03, 0, B.ladder + side * 0.2 + 0.03, 0, sun, 0.6 * l));
  }
  // two iron hooks hold it on the rim
  for (const side of [-1, 1]) form(c, limb([[-B.basket[0] / 2 + 0.16, -B.basket[1] - 0.05], [B.ladder + side * 0.21 + 0.1, -B.basket[1] - 0.17], at(side, 0.04)], [0.03, 0.03, 0.03]), '#3a3560', sh(0, -B.basket[1] - 0.2, 0, -B.basket[1] - 0.05, sun, 0.6));
  for (let n = 0; n < rows; n++) {
    const y = 0.1 + n * STEP;
    const [a, b] = [at(-1, y), at(1, y)];
    form(c, limb([[a[0] - 0.05, a[1]], [B.ladder, y - B.basket[1] + 0.012], [b[0] + 0.05, b[1]]], [0.036, 0.036, 0.036]), '#8a5a34', sh(0, a[1] - 0.05, 0, a[1] + 0.03, sun, 0.55));
  }
}

/** Runs draw(c) in the metres of the balloon, for something that hangs on it but is painted at another moment */
export function onBalloon(ctx, x, y, k, draw, { t = 0, sway = 0 } = {}) {
  scaled(ctx, x, y, k, draw, sway + osc(t, 0.006, 3));
}
export function balloon(ctx, x, y, k, {
  t = 0, sway = 0, l = 1, r = 0.1, sun = '#fff0b8', deep = '#7c3f35', flame = 0, glow = 0, full = 1, ladder: long = 0, people = null, inFront = null,
} = {}) {
  const [w, h] = B.basket;
  const flicker = flame * (1 + 0.08 * Math.sin(t * 23) + 0.05 * Math.sin(t * 37));
  onBalloon(ctx, x, y, k, (c) => {
    const light = { t, l, r, sun, deep, flame: clamp(flicker), glow, full, k };
    const ring = girth(1, full) + 0.02;
    // lines and posts at the back, then the inside of the basket
    ropes(c, [[-0.8, -0.5], [-0.3, -0.2], [0.3, 0.2], [0.8, 0.5]].map(([up, down]) => [[up * ring, B.mouth - 0.06], [down * w * 0.86, -h]]), 0.028, '#5a3a22');
    envelope(c, light);
    form(c, [[-w / 2 + 0.06, -h], [w / 2 - 0.06, -h], [w / 2 - 0.2, -h + 0.5], [-w / 2 + 0.2, -h + 0.5]], '#3a2230');
    // the burner on its frame
    form(c, limb([[-0.55, -2.52], [0, -2.56], [0.55, -2.52]], [0.04, 0.04, 0.04]), '#3a3560', sh(0, -2.6, 0, -2.5, sun, 0.5));
    form(c, [[-0.2, -2.9], [0.2, -2.9], [0.13, -2.52], [-0.13, -2.52]], '#4a4478', sh(l > r ? -0.22 : 0.22, 0, 0, 0, sun, 0.7));
    if (flicker > 0.02) {
      const tall = 1.35 * flicker;
      form(c, (q) => {
        q.moveTo(-0.15, -2.9);
        q.quadraticCurveTo(-0.3, -2.9 - tall * 0.5, 0.05 * Math.sin(t * 19), -2.9 - tall);
        q.quadraticCurveTo(0.3, -2.9 - tall * 0.5, 0.15, -2.9);
        q.closePath();
      }, AMBER.light, orb(0, -2.95 - tall * 0.25, 0.4, AMBER.core, 1), sh(0, -2.9 - tall, 0, -2.9 - tall * 0.5, AMBER.base, 0.8));
    }
    people?.(c);
    ropes(c, [[-1, -0.485], [1, 0.485]].map(([up, down]) => [[up * ring, B.mouth - 0.02], [down * w, -h]]), 0.036, mixHex('#b98a4c', sun, 0.3));
    basketFront(c, light);
    if (long > 0.05) ladder(c, long, t, sun, l);
    inFront?.(c);
  }, { t, sway });
}

/** The rope that holds it. from = the ring at the foot of the basket, to = [x, y] on the screen. sag in px, 0 = tight. Returns its points, so a hand can close round it */
export function tether(ctx, x, y, k, to, { t = 0, sway = 0, sag = 0, width = 0.05, at = 0.62, colour = '#c79c5c', sun = '#fff0b8', count = 40 } = {}) {
  const lean = sway + osc(t, 0.006, 3);
  const [ax, ay] = [at * k, -0.03 * k];
  const from = [x + ax * Math.cos(lean) - ay * Math.sin(lean), y + ax * Math.sin(lean) + ay * Math.cos(lean)];
  const points = Array.from({ length: count + 1 }, (_, i) => {
    const u = i / count;
    return [mix(from[0], to[0], u), mix(from[1], to[1], u) + 4 * u * (1 - u) * sag];
  });
  const px = Math.max(2.4, width * k);
  ctx.save();
  ctx.lineCap = 'round';
  for (const [wide, tone, off] of [[px, mixHex(colour, '#3a2430', 0.5), 0], [px * 0.62, colour, -px * 0.16], [px * 0.2, sun, -px * 0.3]]) {
    ctx.lineWidth = wide;
    ctx.strokeStyle = tone;
    ctx.beginPath();
    points.forEach(([px2, py], i) => (i ? ctx.lineTo(px2, py + off) : ctx.moveTo(px2, py + off)));
    ctx.stroke();
  }
  ctx.restore();
  return points;
}

/** A basket full of different people, ready for people: c => crew(c, t, list), list = [[x, { ...crowd(3) }], …] with x in metres */
export const crew = (c, t, list, { l = 1, r = 0.2 } = {}) => list.forEach(([x, who, options = {}], i) => personF(c, x, -0.12 + 0.04 * (i % 2), options.tall ?? 1.72, { t: t + i * 1.3, l, r, ...who, ...options }));
