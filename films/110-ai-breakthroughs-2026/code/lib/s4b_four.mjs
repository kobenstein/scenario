// Rows 4.34 and 4.35, one shot. Four people in lavender gowns on a corridor of the clinic. Time runs backwards: they walk backwards through the sliding door, the gowns turn into coats, back to the evening when each of them held a sheet that said NORMAL.
// Only there the line comes and reads these sheets. Three of them glow, the third after a moment of doubt. Then time goes on, the sheets go into the pockets, and sixteen moons pass overhead.
import {
  art, blob, circlePts, flatLook, form, freeze, H, halo, lin, memo, mix, osc, personS, plate, prng, q4, rgba, s2, scaled, sh, STRIDE, type, W, words,
} from '../../../../bausatz/index.mjs';
import { line } from './line.mjs';
import { FOUR, GOLD, GOWN, LINE } from './look.mjs';
import { arm, calm, camera, gloom, inside, onWallQuad, shadowOn, sheet, way } from './s4b_parts.mjs';
import { sideQuad, whenTrain, windowX } from './s4b_train.mjs';

const when = (s) => {
  const w = (phrase, row) => s.T.G(phrase, 0, s.r(row) - 0.05);
  return {
    a: s.r('4.34'), old: w('old ones', '4.34'), people: w('from people', '4.34'), later: w('later turned', '4.34'), cancer: w('this cancer', '4.34'),
    b: s.r('4.35'), four: w('four', '4.35'), saw: w('it saw', '4.35'), signs: w('the signs', '4.35'), sixteen: w('about sixteen', '4.35') + 0.24, months: w('months', '4.35'), anyone: w('anyone else', '4.35'), e: s.r('4.36'),
  };
};

// ── the place, metres: the corridor lies right of the door, the street left of it. We ride along at the edge of the way ──
const DOOR = 0;
const WALL = -2.5;
const DEEP = 5.4; // from the lens to the line on which the second of them walks
/** Where they are: x of the group, backwards at first, then on again */
function groupX(t, m) {
  const back = s2(lin(m.a + 0.75, m.later + 0.3, t)); // starts gently, ends gently
  const on = Math.max(0, t - m.sixteen + 0.5);
  return mix(5.2, -4.6, back) + 0.6 * (on < 0.8 ? on ** 2 / 1.6 : on - 0.4);
}
const eyeX = (t, m) => {
  const settle = s2(lin(m.sixteen - 0.5, m.e + 0.2, t));
  return groupX(t, m) + 0.1 + 0.06 * osc(t, 1, 4, 0.5) - 0.35 * settle;
};
function view(t, m) {
  const low = s2(lin(m.sixteen - 0.6, m.sixteen + 1.3, t));
  const closer = s2(lin(m.later - 0.2, m.sixteen + 0.4, t));
  const x = eyeX(t, m);
  return camera({ eye: [x, mix(1.42, 0.95, low), DEEP - 0.62 * closer], at: [x, mix(1.3, 1.72, low), 0], f: 1500, cx: 960, cy: 530 });
}
/** Offset from the middle of the group, depth, height: the first one walks close to us */
const PLACE = [{ x: 1.02, z: 2.35, h: 1.7 }, { x: 0.05, z: 0.75, h: 1.78 }, { x: -1.32, z: -0.2, h: 1.74 }, { x: -2.95, z: -1.2, h: 1.68 }];
const FINDS = [1, 1, 1, 0];

// ── the corridor ──
/** Its round windows stand 2.55 m apart, right where the windows of the train were */
export const PANES = { gap: 2.55, y: 1.86, w: 1.34, h: 1.02 };
const paneAt = (k) => 1.42 + k * PANES.gap;
function corridor(c, cam) {
  const { face, sh: light } = cam;
  const far = 13;
  face(c, [[DOOR, 3.1, WALL], [far, 3.1, WALL], [far, 0, WALL], [DOOR, 0, WALL]], '#a99bd0', light([6, 3.1, WALL], [6, 0.6, WALL], '#ded2f2', 0.65), light([6, 0, WALL], [6, 1.2, WALL], '#6f61a2', 0.6));
  face(c, [[DOOR, 0.95, WALL + 0.01], [far, 0.95, WALL + 0.01], [far, 0, WALL + 0.01], [DOOR, 0, WALL + 0.01]], '#7d6fb0', light([6, 1, WALL], [6, 0, WALL], '#9c8dcb', 0.5));
  face(c, [[DOOR, 1.0, WALL + 0.06], [far, 1.0, WALL + 0.06], [far, 0.93, WALL + 0.06], [DOOR, 0.93, WALL + 0.06]], '#efe6fb');
  face(c, [[DOOR, 0, WALL], [far, 0, WALL], [far, 0, 5], [DOOR, 0, 5]], '#8577b6', light([6, 0, WALL], [6, 0, 3], '#c9bbe6', 0.7));
  face(c, [[DOOR, 3.1, WALL], [far, 3.1, WALL], [far, 3.1, 3], [DOOR, 3.1, 3]], '#c9bde4');
  for (let k = 0; k < 5; k++) {
    const x = paneAt(k);
    const oval = (grow, dy = 0) => circlePts(0, 0, 1, 44).map(([a, b]) => [x + a * (PANES.w / 2) * grow, PANES.y + dy + b * (PANES.h / 2) * grow, WALL + 0.02]);
    face(c, oval(1.13), '#efe6fb', light([x - 0.7, 1.5, WALL], [x + 0.6, 2.4, WALL], '#8e80bd', 0.6));
    face(c, oval(1), '#e9eefb', light([x, 1.3, WALL], [x, 2.4, WALL], '#a9c4ee', 0.6));
    face(c, circlePts(0, 0, 1, 40).map(([a, b]) => [x + 1.0 + a * 0.78 - b * 0.35, 0.004, WALL + 2.2 + b * 0.95]), '#d9cdf0', light([x + 0.7, 0, WALL + 1.2], [x + 1.3, 0, WALL + 3.2], '#fffaf6', 0.85)); // the light falls through onto the floor
  }
  for (let i = 0; i < 9; i++) face(c, [[i * 1.5, 0.005, WALL], [i * 1.5 + 0.02, 0.005, WALL], [i * 1.5 + 0.02, 0.005, 5], [i * 1.5, 0.005, 5]], '#7466a6');
}

// ── the street, late in the evening, a tree and one lamp ──
const LAMP = [-6.5, 3.35, -1.75];
const sky = () => memo('4b street sky', () => plate(W + 200, H + 200, (x, y) => 0.06 + 0.86 * (y / 760) ** 2, [[0, '#0d1440'], [0.35, '#2c2f74'], [0.65, '#6f529a'], [0.88, '#d98f97'], [1, '#f6c79c']], { grain: 0.3, seed: 341 }));
function street(c, cam, t, night) {
  const { face, sh: light } = cam;
  const near = -40;
  c.save();
  c.globalAlpha *= night;
  form(c, [[-90, -90], [W + 90, -90], [W + 90, H], [-90, H]], '#101740', sh(0, 720, 0, 200, '#33408c', 0.75));
  c.restore();
  // roofs far away
  const random = prng(3410);
  for (let i = 0; i < 26; i++) {
    const [x, w, h, tone] = [near + i * 2.1, mix(1.6, 2.6, random()), mix(1.7, 3.1, random()), random()];
    if (x > DOOR - 0.4) continue;
    const wall = [[x, h, -9], [x + w / 2, h + 0.75, -9], [x + w, h, -9], [x + w, 0, -9], [x, 0, -9]];
    face(c, wall, tone > 0.5 ? '#2a2a63' : '#34306d', light([x, h + 1, -9], [x, 0.4, -9], '#6c5a9e', 0.45));
    if (tone > 0.35) face(c, [[x + 0.5, 1.5, -8.99], [x + 0.85, 1.5, -8.99], [x + 0.85, 1.05, -8.99], [x + 0.5, 1.05, -8.99]], '#ffc98c');
  }
  const [fx, fy, fk] = cam.put([LAMP[0], 0, LAMP[2] + 0.4]); // the light runs to the right on the screen, also while the lamp is still far outside of the picture
  face(c, [[near, 0, -9], [DOOR, 0, -9], [DOOR, 0, 5], [near, 0, 5]], '#2f3278', sh(fx, fy, fx + 4.2 * fk, fy + 0.9 * fk, '#d79a86', 0.85));
  face(c, [[near, 0.005, -3.4], [DOOR, 0.005, -3.4], [DOOR, 0.005, -3.15], [near, 0.005, -3.15]], '#6d63a4');
  for (let i = 0; i < 22; i++) face(c, [[-i * 1.4, 0.004, -3.1], [-i * 1.4 + 0.03, 0.004, -3.1], [-i * 1.4 + 0.03, 0.004, 5], [-i * 1.4, 0.004, 5]], '#262760');
  // the wall of the clinic from outside, seen edge on, and its light on the pavement
  const [lx, ly, k] = cam.put([DOOR - 0.6, 0, 0.6]);
  halo(c, lx, ly, k * 1.9, '#cdbdf0', 0.5, { flat: 0.24, grain: 0.3 });
  lamp(c, cam);
  tree(c, cam, t);
}
function lamp(c, cam) {
  const [x, , z] = LAMP;
  cam.face(c, [[x - 0.045, LAMP[1], z], [x + 0.045, LAMP[1], z], [x + 0.06, 0, z], [x - 0.06, 0, z]], '#191a49', cam.sh([x + 0.1, 0, z], [x, 0, z], '#ffd0a0', 0.5));
  cam.on(c, LAMP, (q) => {
    form(q, [[-0.24, 0.02], [0.24, 0.02], [0.13, -0.2], [-0.13, -0.2]], '#191a49');
    form(q, (p) => blob(p, [[-0.19, 0.02], [0.19, 0.02], [0.12, 0.17], [-0.12, 0.17]]), '#fff0cf');
  });
  const [hx, hy, k] = cam.put([x, LAMP[1] - 0.1, z]);
  halo(c, hx, hy, k * 2.5, '#ffc88a', 0.62, { grain: 0.25 });
  halo(c, hx, hy, k * 0.6, '#fff0cf', 0.7, { grain: 0.1 });
}
/** The leaves fall upwards while time runs backwards */
const LEAVES = memo('4b street leaves', () => { const random = prng(3412); return Array.from({ length: 16 }, () => ({ x: mix(-2.2, 2.2, random()), z: mix(-1.6, 1.9, random()), v: mix(0.7, 1.2, random()), p: random() * 3, r: random() * 7 })); });
const TREE = [-9.6, 0, -2.3];
function tree(c, cam) {
  const [x, , z] = TREE;
  cam.face(c, [[x - 0.14, 3, z], [x + 0.12, 3, z], [x + 0.2, 0, z], [x - 0.22, 0, z]], '#231d4a', cam.sh([x + 0.25, 1, z], [x - 0.05, 1, z], '#ffb98c', 0.75));
  cam.on(c, [x, 3.6, z], (q) => {
    for (const [px, py, r] of [[-0.9, 0.1, 0.9], [0.8, 0.2, 0.85], [0, -0.7, 1.15], [0.1, 0.35, 0.8]]) form(q, circlePts(px, py, r, 30), '#4a2f63', sh(px + r * 1.05, py + r * 0.6, px - r * 0.2, py - r * 0.1, '#e58f7a', 0.7));
  });
}
const TYPE_AREA = { x0: 620, x1: 1420, y1: 360 }; // here the words of the row stand
function leaves(c, cam, clock) {
  for (const { x, z, v, p, r } of LEAVES) {
    const high = 3.6 - (((clock * v + p) % 3.5) + 3.5) % 3.5;
    const [sx, sy, k, depth] = cam.put([TREE[0] + 2.4 + x * 1.7 + 0.25 * Math.sin(high * 3 + r), Math.max(0.02, high), z]);
    const clear = Math.max(TYPE_AREA.x0 - sx, sx - TYPE_AREA.x1, sy - TYPE_AREA.y1); // px to the words: near them a leaf is gone
    if (depth < 0.8 || clear <= 0) continue;
    scaled(c, sx, sy, k * 0.075 * s2(lin(0, 90, clear)),(q) => { q.rotate(r + high * 2.4); form(q, (o) => blob(o, [[-1, 0, 1], [0, -0.55], [1, 0, 1], [0, 0.55]]), '#e58f7a', sh(0, -1, 0, 0.2, '#ffd9ac', 0.7)); });
  }
}

// ── the sheet that each of them holds ──
const paper = (gold) => art(`4b normal sheet ${gold}`, 300, 390, (c) => {
  form(c, [[0, 0], [300, 0], [300, 390], [0, 390]], gold ? '#ffe9a8' : '#f4eefa', gold ? sh(0, 390, 200, 60, GOLD.base, 0.75) : sh(300, 390, 60, 100, '#a79cc9', 0.6));
  for (const [y, w] of [[52, 190], [82, 130]]) form(c, (q) => q.roundRect(32, y, w, 11, 5), gold ? GOLD.deep : '#a79cc9');
  type(c, 'NORMAL', 150, 222, { size: 70, align: 'center', color: '#2b2350' });
  for (const [y, w] of [[272, 236], [302, 210], [332, 150]]) form(c, (q) => q.roundRect(32, y, w, 11, 5), gold ? GOLD.deep : '#a79cc9');
}, 1.6);
/** 0..1 how golden sheet i is. The third one flickers and thinks first */
function gold(i, t, m) {
  if (!FINDS[i]) return 0;
  const starts = [m.saw - 0.05, m.saw + 0.3, m.signs + 0.42];
  const glow = s2(lin(starts[i], starts[i] + 0.22, t));
  const doubt = i === 2 ? 0.4 * Math.max(0, Math.sin(lin(m.saw + 0.4, m.signs + 0.32, t) * 3 * Math.PI)) : 0;
  return Math.max(glow, doubt);
}

// ── the four ──
function someone(ctx, cam, i, t, m) {
  const upright = ctx.getTransform(); // the line on the sheet is drawn in places of the picture
  const { x: dx, z, h } = PLACE[i];
  const X = groupX(t, m) + dx + 0.1 * Math.sin(i * 2.1);
  const [x, y, k] = cam.put([X, 0, z]);
  if (x < -420 || x > W + 420) return;
  const speed = Math.abs(groupX(t + 0.04, m) - groupX(t - 0.04, m)) / 0.08;
  const walk = { ph: X / (STRIDE * h) + i * 0.23, amp: Math.min(1, speed / 0.7) };
  const height = k * h;
  const doorAt = cam.put([DOOR, 0, z])[0];
  const coat = FOUR[i];
  const gown = { ...coat, look: { ...coat.look, coat: GOWN, legs: ['#e7d9ee', '#ffffff', '#9a8bbd'] } };
  const has = s2(lin(m.people - 0.1, m.later + 0.1, t)); // the sheet is in the hand
  const away = s2(lin(m.sixteen - 0.62 + 0.09 * i, m.sixteen - 0.1 + 0.09 * i, t)); // and goes into the pocket
  const palm = [mix(mix(40, 168, has), 26, away), mix(mix(-420, -592, has), -438, away) + 4 * Math.sin(t * 1.85 + i)];
  const figure = (c, who, lit) => scaled(c, x, y, height / 1000, (q) => {
    const swing = walk.amp * 60 * Math.cos(2 * Math.PI * walk.ph);
    const shine = gold(i, t, m);
    const sleeve = calm(who.look, who === coat ? 0.2 : 0.6);
    arm(q, sleeve, [14, -764], [24 + swing, -430], { far: true, rim: lit });
    personS(q, 0, 0, 1000, { ...who, t, ...walk, arms: 'none', turn: 0.9, nod: -0.45 * has * (1 - away) + 0.05, l: lit < 0 ? 1 : 0.35, r: lit < 0 ? 0.35 : 1 });
    if (has > 0.02 && who === coat && away < 1) {
      q.save();
      q.beginPath(); // what is in the pocket already does not show
      q.rect(-600, -1100, 1400, 1100 - 452);
      if (away > 0) q.clip();
      const [px, py] = [palm[0] + 34 - 30 * away, palm[1] - 60 + 130 * away];
      scaled(q, px, py, 0.8 * has, (p) => {
        p.rotate(mix(0.06, 0.3, away));
        if (shine > 0) halo(p, 0, 0, 330, GOLD.base, 0.55 * shine, { grain: 0.2 });
        p.drawImage(paper(0), -110, -143, 220, 286);
        if (shine > 0) { p.save(); p.globalAlpha *= shine; p.drawImage(paper(1), -110, -143, 220, 286); p.restore(); }
        p.beginPath(); // the machine reads this sheet: its line lies on it, and nowhere on the person
        p.rect(-110, -143, 220, 286);
        p.clip();
        p.setTransform(upright);
        reading(p, cam, t, m);
      });
      q.restore();
    }
    if (away > 0.6 && FINDS[i]) { // it shines through the cloth
      const a = s2(lin(0.6, 1, away)) * (0.9 + 0.1 * Math.sin(t * 2.4 + i));
      halo(q, 16, -388, 92, GOLD.light, 0.8 * a, { flat: 1.15, grain: 0.3 });
      halo(q, 18, -400, 250, GOLD.base, 0.6 * a, { grain: 0.25 });
      form(q, (p) => blob(p, [[-30, -449, 1], [16, -441], [62, -451, 1], [16, -434]]), rgba(GOLD.core, a)); // the slit of the pocket
    }
    arm(q, sleeve, [-10, -762], [palm[0] - (away > 0.5 ? 0 : swing * (1 - has)), palm[1]], { rim: lit, lit: 0.9 });
  });
  const lampFall = [(X - LAMP[0]) / LAMP[1], (z - LAMP[2]) / LAMP[1]].map((v) => v * 0.8);
  const shadow = (c, fall, tone, alpha) => shadowOn(c, cam, [X, 0.01, z], h, fall, (q) => personS(q, 0, 0, 1000, { look: flatLook(tone), t, ...walk }), alpha);
  if (doorAt > -60) { // the part of him that stands in the street already
    inside(ctx, [[-90, -90], [doorAt, -90], [doorAt, H + 90], [-90, H + 90]], (c) => {
      shadow(c, lampFall, '#151544', 0.72);
      figure(c, coat, -1);
    });
  }
  if (doorAt < W + 60) {
    inside(ctx, [[doorAt, -90], [W + 90, -90], [W + 90, H + 90], [doorAt, H + 90]], (c) => {
      shadow(c, [0.35, 0.8], '#54478a', 0.6);
      figure(c, gown, -1);
    });
  }
}
/** The door frame: a pillar close to us, a rail, two panes of glass that have slid aside */
function doorway(c, cam, front) {
  if (!front) {
    cam.face(c, [[DOOR, 3.1, -9], [DOOR, 3.1, WALL], [DOOR, 0, WALL], [DOOR, 0, -9]], '#5a4d8f');
    cam.face(c, [[DOOR, 3.6, WALL], [DOOR + 0.16, 3.6, WALL], [DOOR + 0.16, 0, WALL], [DOOR, 0, WALL]], '#efe6fb');
    return;
  }
  for (const [z, wide, tone] of [[2.45, 0.2, '#3d3278']]) {
    cam.face(c, [[DOOR - wide / 2, 4, z], [DOOR + wide / 2, 4, z], [DOOR + wide / 2, -0.4, z], [DOOR - wide / 2, -0.4, z]], tone, cam.sh([DOOR + wide / 2, 1, z], [DOOR - wide / 4, 1, z], '#d9cdf0', 0.9), cam.sh([DOOR - wide / 2, 1, z], [DOOR - wide / 4, 1, z], '#ffb98c', 0.6));
  }
}

// ── the sixteen moons ──
const MOONS = 16;
const moonAt = (i) => { const u = i / (MOONS - 1); return [mix(130, 1478, u), 330 - 232 * Math.sin(Math.PI * mix(0.14, 0.86, u)) + 34, 38 + 10 * Math.sin(Math.PI * u)]; };
export const LAST_MOON = moonAt(MOONS - 1);
export const moonsFrom = (m) => [m.sixteen - 0.15, m.anyone + 0.1];
function moons(c, t, m) {
  const [from, to] = moonsFrom(m);
  for (let i = 0; i < MOONS; i++) {
    const at = mix(from, to, i / (MOONS - 1));
    const come = s2(lin(at, at + 0.28, t));
    if (come <= 0) continue;
    const [x, y, r] = moonAt(i);
    const rise = 30 * (1 - come);
    const full = 0.5 - 0.5 * Math.cos((i / (MOONS - 1)) * 2 * Math.PI * 2 + Math.PI); // from full to thin and back, twice: the last one is full
    c.save();
    c.globalAlpha *= come;
    halo(c, x, y + rise, r * 2.6, '#cfd8ff', 0.34, { grain: 0.2 });
    form(c, circlePts(x, y + rise, r, 30), '#474d93');
    const k = mix(-0.92, 1, 1 - full); // the shadow's edge bulges to one side or the other
    const edge = [...circlePts(0, 0, r, 40).slice(0, 21), ...circlePts(0, 0, r, 40).slice(0, 21).reverse().map(([a, b]) => [a * -k * -1, b])];
    form(c, edge.map(([a, b]) => [x + a, y + rise + b]), '#f3f0ff', sh(x + r, y + rise, x - r, y + rise, '#fffbe8', 0.5));
    c.restore();
  }
}

export function fourScene(ctx, t, s, { bare = 0 } = {}) {
  const m = when(s);
  const cam = view(t, m);
  const night = s2(lin(m.sixteen - 0.6, m.sixteen + 0.3, t));
  const doorScreen = cam.put([DOOR, 0, WALL])[0];
  if (doorScreen > -300) {
    ctx.drawImage(sky(), -100, -100);
    street(ctx, cam, t, night);
  }
  if (doorScreen < W + 300) {
    inside(ctx, [cam.put([DOOR, 4.5, WALL]).slice(0, 2), [W + 90, -90], [W + 90, H + 90], cam.put([DOOR, 0, 4.4]).slice(0, 2), cam.put([DOOR, 0, WALL]).slice(0, 2)], (c) => corridor(c, cam));
    doorway(ctx, cam, 0);
  }
  if (!bare) moons(ctx, t, m);
  if (doorScreen > -300) leaves(ctx, cam, t < m.later + 0.6 ? -t : t - 2 * (m.later + 0.6));
  reading(ctx, cam, t, m, 1); // behind the four, and once more on each sheet
  for (const i of [3, 2, 1, 0]) someone(ctx, cam, i, t, m);
  if (doorScreen < W + 900 && doorScreen > -900) doorway(ctx, cam, 1);
  const indoors = s2(lin(-300, W + 100, W - doorScreen));
  gloom(ctx, 1000, 520, { a: mix(0.34 + 0.4 * indoors, 0.5, night), near: mix(560, 420, indoors), far: mix(1450, 1200, indoors), tone: '#3a3580' });
  ctx.save();
  ctx.globalAlpha *= 1 - s2(lin(m.sixteen - 0.62, m.sixteen - 0.3, t));
  words(ctx, t, [{ w: 'NEARLY 3 OF 4', t: m.b + 0.05, e: m.four }], 700, 190, { size: 124, dur: 0.35 });
  ctx.restore();
  words(ctx, t, [{ w: '16', t: m.sixteen, e: m.sixteen + 0.3 }, { w: 'MONTHS', t: m.months, e: m.months + 0.3 }], 804, 312, { size: 122, align: 'center', dur: 0.35 });
}
/** The line of the machine goes over the sheets, from the back to the front. shine = also its light in the air round the sheets */
function reading(ctx, cam, t, m, shine = 0) {
  const u = lin(m.cancer - 0.25, m.signs + 0.7, t);
  const a = s2(lin(m.cancer - 0.25, m.cancer + 0.2, t)) * (1 - s2(lin(m.signs + 0.7, m.signs + 1.05, t)));
  if (a <= 0) return;
  const spots = [3, 2, 1, 0].map((i) => {
    const { x: dx, z, h } = PLACE[i];
    const X = groupX(t, m) + dx + 0.1 * Math.sin(i * 2.1) + (202 / 1000) * h;
    return cam.put([X, 0.652 * h, z]);
  });
  const along = u * 4.4 - 0.7;
  const points = Array.from({ length: 70 }, (_, i) => {
    const x = mix(-60, W + 60, i / 69);
    const y = spots.reduce((sum, [sx, sy]) => sum + sy * Math.exp(-(((x - sx) / 240) ** 2)), 0) / Math.max(1e-6, spots.reduce((sum, [sx]) => sum + Math.exp(-(((x - sx) / 240) ** 2)), 0));
    return [x, y + 34 * Math.sin(along * 2 * Math.PI + x / 520)];
  });
  line(ctx, points, { t, w: 7, a, glow: 0.9, to: s2(lin(m.cancer - 0.25, m.cancer + 0.65, t)), alive: 1 });
  if (shine) for (const [x, y, k] of spots) halo(ctx, x, y, k * 0.42, LINE.base, 0.26 * a, { grain: 0.2 });
}

// ── 4.33 ⇒ 4.34: the train brakes, its long side is the wall of the corridor and its windows stay where they are ──
export const trainToCorridor = way(0.2, 1.15, (ctx, u, { before, after, t, s, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  before(ctx);
  const m = when(next);
  const cam = view(t, m);
  const panes = [0, 1, 2, 3].map(paneAt).map((x) => cam.put([x, PANES.y, WALL])).sort((a, b) => Math.abs(a[0] - 960) - Math.abs(b[0] - 960));
  const [mid] = panes; // the window of the corridor that takes over from the one of the train
  const train = whenTrain(s);
  const xs = [-3, -2, -1, 0, 1].map((k) => windowX(k, t, train));
  const near = xs.reduce((best, x) => (Math.abs(x + 0.4) < Math.abs(best + 0.4) ? x : best));
  const metre = 2.3 / (PANES.w * mid[2]); // metres of train per px of the corridor
  const from = sideQuad(near - mid[0] * metre, near + (W - mid[0]) * metre, 2.42 - (H - mid[1]) * metre, 2.42 + mid[1] * metre);
  const go = q4(lin(0.04, 0.96, u));
  const full = [[0, 0], [W, 0], [W, H], [0, H]];
  const quad = from.map((p, i) => [mix(p[0], full[i][0], go), mix(p[1], full[i][1], go)]);
  const corridorNow = freeze(sheet(3, after)); // painted in hundreds of strips: unfrozen, every strip would copy the whole sheet
  const bent = sheet(2, (c) => onWallQuad(c, corridorNow, quad));
  // two leaves of the side slide apart like the doors of a train, the slit begins in the middle of the window
  const apart = q4(lin(0, 0.8, u));
  const slit = sideQuad(near - 3.4 * apart, near + 3.4 * apart, mix(0.75, -0.6, go), mix(3.95, 5.4, go));
  const opening = slit.map((p, i) => [mix(p[0], full[i][0] + (i % 3 ? 40 : -40), go ** 2), mix(p[1], full[i][1] + (i < 2 ? -40 : 40), go ** 2)]);
  inside(ctx, opening, (c) => {
    c.drawImage(bent, 0, 0);
    for (const [a, b, dir] of [[0, 3, 1], [1, 2, -1]]) { // the leaves are thick and cast a shadow inwards
      const [p, q] = [opening[a], opening[b]];
      form(c, [p, [p[0] + dir * 90, p[1]], [q[0] + dir * 90, q[1]], q], rgba('#0c1c2f', 0), sh(p[0], p[1], p[0] + dir * 80, p[1], '#0c1c2f', 0.55 * (1 - go)));
    }
  });
  ctx.save();
  ctx.lineWidth = 16 * (1 - go);
  ctx.strokeStyle = '#0c1c2f';
  for (const [a, b] of [[0, 3], [1, 2]]) { ctx.beginPath(); ctx.moveTo(...opening[a]); ctx.lineTo(...opening[b]); ctx.stroke(); }
  ctx.restore();
  return null;
});
