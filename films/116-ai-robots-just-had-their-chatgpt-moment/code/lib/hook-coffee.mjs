// H.19 to H.22: why he was so sure. Listening at the wall, then the robot that watches how people make coffee.
import { art, clamp, even, form, H, halo, lin, mix, orb, P, personF, personS, plate, prng, rgba, s2, W, xo } from '../../../../bausatz/index.mjs';
import { lesson, LESSON } from './hook-lesson.mjs';
import { glideTo, inHand, nested, settled, sleeve, through } from './hook-parts.mjs';
import { CAST, cup, handS, matter, oval, part, plank, YOURS } from './signs.mjs';

// ── H.19: the ear at the wall ──
const WALL = [904, 1040];
const WARM = [1330, 190];
const FRAME = matter('#6a4367', '#ffc987', '#281d50', '#ffe9bd');
const SCREEN = [96, 130, 336];
const house = () => art('listening', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  // your side: dark
  c.drawImage(plate(1010, H + 200, (x, y) => clamp(0.95 - Math.hypot((x - 1010) / 900, (y - 520) / 900)), [[0, '#080c30'], [0.5, '#191f63'], [1, '#3a3a92']], { grain: 0.24 }), -100, -100);
  for (let x = -80; x < 900; x += 84) form(c, plank(x, -100, 3, 1300), rgba('#060a2c', 0.35));
  const [sx, sy, sw] = SCREEN;
  part(c, plank(sx - 16, sy - 16, sw + 32, sw * 0.5625 + 32, 4), FRAME, [900, 400], { edge: 0.06 });
  form(c, plank(sx, sy, sw, sw * 0.5625), '#2a2f78', orb(sx + sw * 0.6, sy + 60, 190, '#c98a78', 0.9)); // a picture of a kitchen: pan and lamp
  form(c, plank(sx, sy + 138, sw, 51), '#161a52');
  form(c, plank(sx + 130, sy + 116, 96, 22, 8), '#0a0e38');
  form(c, plank(sx + 60, sy + 119, 76, 8, 4), '#0a0e38');
  // his side: warm
  c.drawImage(plate(1000, H + 200, (x, y) => clamp(1.08 - Math.hypot((x + 1020 - WARM[0]) / 900, (y - 100 - WARM[1]) / 960)), [[0, '#2a1c58'], [0.4, '#7a4470'], [0.72, '#cf8258'], [1, '#ffcf86']], { grain: 0.24 }), 1020, -100);
  part(c, plank(1040, 936, 1000, 40), FRAME, WARM, { edge: 0.2 });
  form(c, plank(1040, 974, 1000, 300), '#1a1548');
  for (const [x, w, h, light] of [[1660, 30, 150, '#4a5a8e'], [1694, 38, 180, '#8a4f6a'], [1736, 26, 138, '#2f6a72'], [1766, 44, 166, '#c9843f'], [1814, 30, 188, '#5a4a8c']]) part(c, plank(x, 330 - h, w, h, 2), matter(light, '#ffe0a8', '#2a1c58', '#fff0cf'), WARM, { edge: 0.1 });
  part(c, plank(1630, 330, 330, 16, 3), FRAME, WARM, { edge: 0.2 });
  // the wall between, cut open: plaster, bricks, plaster
  const [from, to] = WALL;
  form(c, plank(from, -100, to - from, 1300), '#120f3c');
  part(c, plank(from, -100, 16, 1300), matter('#5a5aa0', '#b9b4e6', '#1a1c58'), [500, 400], { edge: 0.2 });
  part(c, plank(to - 16, -100, 16, 1300), matter('#c98a6a', '#fff0cf', '#5a2f58'), WARM, { edge: 0.2 });
  const random = prng(1919);
  for (let i = 0; i < 24; i++) {
    const y = -90 + i * 50;
    for (const [x, w] of i % 2 ? [[from + 21, 94]] : [[from + 21, 44], [from + 71, 44]]) part(c, plank(x, y, w, 43, 3), matter(['#6a3f64', '#7a4a66', '#5c3a64'][Math.floor(random() * 3)], '#e8a070', '#251a4c', '#ffd9a0'), WARM, { edge: 0.05, s: 0.7 });
  }
});
const MOUTH = [1432, 356];
/** His words: golden rings that run through the wall and into the cup */
function words(c, t, s) {
  c.save();
  c.beginPath();
  c.rect(884, -100, 1200, 1300);
  c.clip();
  const from = s.r('H.19') - 0.55;
  for (let i = 0; i < 14; i++) {
    const age = t - from - i * 0.31;
    if (age <= 0) continue;
    const r = 96 + 400 * age;
    const strong = clamp(age * 5) * clamp((640 - r) / 170);
    if (strong <= 0) continue;
    const open = mix(0.62, 0.15, clamp(r / 560)); // they narrow towards the cup
    const wide = 24 - 13 * clamp(r / 560);
    const arc = (radius, turn) => Array.from({ length: 25 }, (_, k) => { const a = Math.PI + 0.13 - open + (2 * open * k) / 24; return [MOUTH[0] + radius * Math.cos(a), MOUTH[1] - radius * Math.sin(a) + turn]; });
    const ring = [...arc(r, 0), ...arc(r - wide, 0).reverse()];
    c.save();
    c.globalAlpha *= strong;
    form(c, ring, P.g1);
    c.restore();
    halo(c, MOUTH[0] + r * Math.cos(Math.PI + 0.13), MOUTH[1] + r * 0.13, 70 + 30 * open, P.g2, 0.5 * strong, { grain: 0.2 });
  }
  c.restore();
}
const listening = {
  id: 'H.19',
  // out of the clip: it was the picture on your wall, and we step back from it
  fromClip: { k: 'fn', lead: 0.4, dur: 1.15, fn(ctx, u, clip, after) {
    const [x, y, w] = SCREEN;
    const k = 1.012; // the look of H.19 at that moment
    nested(ctx, s2(u), { cell: { x: 960 + (x + w / 2 - 960) * k, y: 540 + (y + w * 0.28125 - 540) * k, w: w * k }, outer: after, inner: clip, window: (c) => c.rect(960 + (x - 960) * k, 540 + (y - 540) * k, w * k, w * 0.5625 * k), show: 1 - lin(0.86, 1, u) });
  } },
  draw(ctx, t, s) {
    const from = s.r('H.19');
    through(ctx, { x: 960, y: 540, s: 1.01 + 0.008 * Math.min(4, t - from) }, (c) => {
      c.drawImage(house(), -100, -100);
      halo(c, ...WARM, 330, P.g1, 0.55, { grain: 0.3 });
      part(c, even([[WARM[0] - 20, -20, 1], [WARM[0] + 20, -20, 1], [WARM[0] + 92, 60, 1], [WARM[0] - 92, 60, 1]], 40), matter('#8a4f6a', '#ffe0a8', '#3a2058'), [WARM[0], 240]);
      form(c, oval([WARM[0], 60], 92, 10), '#fff6d0');
      const speak = Math.sin(t * 6.1) * 0.5 + Math.sin(t * 9.7) * 0.3;
      personS(c, 1560, 940, 760, { ...CAST.wozniak, t, flip: true, arms: 'open', act: 0.62 + 0.2 * speak, nod: 0.12 + 0.1 * speak, lean: -0.15, l: 0.2, r: 1 });
      words(c, t, s);
      // you, close to the wall, the ear on the cup
      const lean = s2(lin(from - 0.1, from + 0.65, t));
      const x = mix(560, 588, lean);
      personF(c, x, 2060, 1760, { ...CAST.you, t, arms: 'none', lean: 26 * lean, turn: -0.3, nod: -0.1, l: 0.15, r: 1 });
      const press = 5 * Math.sin(t * 2.2) * 0.4;
      const [wx, wy, turn] = [806 + press, 716, -1.42];
      sleeve(c, [742, 900], [wx, wy], {
        who: YOURS, wide: [88, 50], long: [190, 330], bend: -1, lamp: [1000, 240],
        hand: (q) => handS(q, wx, wy, 1.2, { who: YOURS, pose: { f: [0.05, 0.42, 0.4], fan: 0.06, th: [0.5, 0.05] }, angle: turn, flip: false, lamp: [1000, 240], arm: 0, inside: inHand(wx, wy, 1.2, turn, false, (i) => cup(i, 806 + press, 474 + 92, 214, { angle: Math.PI / 2, lamp: [1000, 200], coffee: 0, eye: 0.16 })) }),
      });
    });
  },
  // all of that is on television
  out: (next) => settled({ k: 'fn', lead: 0.3, dur: 1.4, fn(ctx, u, before, after, t, s) {
    const v = s2(u);
    through(ctx, { x: 960, y: 540, s: mix(1, zoom20(t, next.s), v) }, (view) => nested(view, v, { cell: LESSON.screen, inner: (c) => listening.draw(c, t, s), outer: (c) => room(c, t, next.s, u < 0.8 ? 'covered' : 'plain'), window: glassWindow, show: 1 - lin(0.82, 1, u) }));
  } }),
};
/** The glass of the television as a window. At first it is exactly the picture, 16:9 and with sharp corners, then its sides come in and bulge until it is the old tube: the case pushes in from the edges and is never suddenly there */
function glassWindow(c, v) {
  const { x, y, w: wide } = LESSON.screen;
  const tube = s2(clamp(v / 0.7));
  const [w, h, r, b] = [mix(wide / 2, 254, tube), mix((wide * H) / W / 2, 193, tube), 46 * tube, 26 * tube]; // b = how far the middle of a side is pulled out, the curve goes half that way
  c.moveTo(x - w + r, y - h);
  c.quadraticCurveTo(x, y - h - b, x + w - r, y - h);
  c.quadraticCurveTo(x + w, y - h, x + w, y - h + r);
  c.quadraticCurveTo(x + w + b, y, x + w, y + h - r);
  c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  c.quadraticCurveTo(x, y + h + b, x - w + r, y + h);
  c.quadraticCurveTo(x - w, y + h, x - w, y + h - r);
  c.quadraticCurveTo(x - w - b, y, x - w, y - h + r);
  c.quadraticCurveTo(x - w, y - h, x - w + r, y - h);
}

// ── H.20 to H.22: the lesson ──
/** still = 'plain': the programme from H.19 only, 'covered': nothing on, because that programme lies over it */
function room(c, t, s, still = null) {
  const [a, b, d] = [s.w('machine') + 0.3, s.w('how'), s.w('make')];
  const [r21, r22] = [s.r('H.21'), s.r('H.22')];
  const roll = (at) => s2(lin(at - 0.12, at + 0.2, t));
  const woz = (q) => { // he is still talking on the screen
    const k = LESSON.screen.w / (LESSON.tv[2] / 100) / W;
    q.translate(31, 23.5);
    q.scale(k, k);
    q.translate(-W / 2, -H / 2);
    listening.draw(q, t, s);
  };
  const programme = t < b - 0.2 ? [woz, 'filter', roll(a)] : t < d - 0.2 ? ['filter', 'moka', roll(b)] : ['moka', 'spoon', roll(d)];
  const lost = lin(r21 + 0.1, r21 + 0.4, t) * (1 - lin(r22 - 0.35, r22 + 0.1, t));
  const ever = s.w('could');
  const learn = s.w('learn');
  // the failure: he lifts the pot at once and misses
  const try1 = s2(lin(ever - 0.95, ever - 0.15, t)) * (1 - s2(lin(r22 - 0.5, r22 + 0.2, t)));
  const wrong = lin(ever - 0.1, ever + 0.06, t) * (1 - lin(learn + 0.8, learn + 0.95, t));
  // the lesson: bow on the screen, line into the arm, the same bow with his own hand
  const people = s.w('people', 1);
  const shown = s2(lin(r22 - 0.1, people + 0.35, t));
  const run = lin(people + 0.4, s.w('robots') + 0.1, t);
  const learned = s2(lin(s.w('robots') - 0.05, s.w('learn', 1) + 0.05, t));
  const right = lin(s.w('learn', 1) + 0.02, s.w('learn', 1) + 0.2, t);
  const second = t > r22 + 0.2;
  lesson(c, t, {
    programme: still ? [still === 'plain' ? woz : () => {}, 'filter', 0] : programme,
    bow: t > r22 - 0.4 ? [shown, 1 - lin(0.75, 1, run)] : null,
    snow: lost,
    line: run > 0 ? [s2(lin(0.3, 1, run)), xo(run)] : null, // its end runs into his arm slowly enough to be followed
    reach: second ? learned : try1,
    tip: second ? lin(0.72, 1, learned) : lin(0.75, 1, try1) * (t < learn + 1 ? 1 : 1 - lin(learn + 0.8, learn + 1.1, t)),
    flow: second ? right : wrong,
    miss: 96 * s2(lin(ever - 0.95, ever - 0.25, t)) * (1 - s2(lin(r22 - 0.5, r22 + 0.15, t))),
    spilt: lin(ever, learn + 0.9, t),
    full: second ? lin(s.w('learn', 1) + 0.15, s.b + 0.3, t) : 0,
    nod: 0.22 * s2(lin(ever - 0.3, ever + 0.1, t)) * (1 - s2(lin(r22 - 0.3, r22, t))) + 0.2 * learned,
  });
}
const zoom20 = (t, s) => 1 + 0.055 * lin(s.a, s.r('H.21'), t);
const watching = {
  id: 'H.20',
  draw(ctx, t, s) {
    const [r21, r22, robots] = [s.r('H.21'), s.r('H.22'), s.w('robots')];
    const wide = { x: 960, y: 540, s: zoom20(t, s) };
    // every look creeps on while it holds
    const near = { x: 1085, y: 560, s: 1.62 + 0.02 * Math.max(0, t - r21 - 1) };
    const both = { x: 900, y: 540, s: 1.08 + 0.02 * Math.max(0, t - r22) };
    const arm = { x: 1110, y: 590, s: 1.72 + 0.03 * Math.max(0, t - robots - 0.8) };
    let view = wide;
    if (t > r21 - 0.2) view = glideTo(wide, near, s2(lin(r21 + 0.15, r21 + 1.35, t)));
    if (t > r22 - 0.6) view = glideTo(near, both, s2(lin(r22 - 0.55, r22 + 0.5, t)));
    if (t > robots) view = glideTo(both, arm, s2(lin(robots + 0.05, robots + 1.15, t)));
    through(ctx, view, (c) => room(c, t, s));
  },
};
export { listening, watching };
export default [listening, watching];
