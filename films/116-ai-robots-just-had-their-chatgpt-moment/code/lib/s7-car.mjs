// 7.10 and 7.11: a car in section at full speed with a golden screw loose in its door, and the same car hanging in the air in all its parts.
import { clamp, even, form, H, halo, kf, limb, lin, mix, osc, personF, personS, q4, rgba, s2, scaled, sh, spline, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { between, capsule, CAST, matter, oval, part, plank, put } from './signs.mjs';
import { armTo, INKED, puffs, shade, STEEL } from './s6.mjs';
import { flight } from './s6-fly.mjs';
import { dyed, INK7, paper, screw } from './s7.mjs';

const LAMP = [420, -420];
const NEAR_LAMP = [-420, -800]; // the same light in the units of a part
const ROAD = 832;
const SIZE = 0.96;
const MIDDLE = 966;
const BODY = matter('#5b9fc4', '#d8f0f6', '#2e4f96', '#ffffff');
const INNER = matter('#cfd0ea', '#fbf6f2', '#9a96cc', '#ffffff');
const LEATHER = matter('#a8748c', '#f3cdb8', '#5d3f78', '#fff0dc');

// ── the parts, each round its own middle ──
const strip = (points, wide) => limb(spline(points, 26), [wide * 0.6, wide, wide, wide * 0.6], 70);
const tyre = (c, turn) => {
  part(c, oval([0, 0], 116), INKED, NEAR_LAMP, { edge: 0.05 });
  part(c, oval([0, 0], 78), STEEL, NEAR_LAMP, { edge: 0.05 });
  for (let i = 0; i < 5; i++) form(c, put(oval([44, 0], 17, 11), [0, 0], turn + (i / 5) * 2 * Math.PI), '#4f4f94');
  part(c, oval([0, 0], 15), INKED, NEAR_LAMP, { edge: 0.1 });
};
const seat = (c) => {
  part(c, put(plank(-34, -190, 62, 200, 28), [-62, 18], -0.2), LEATHER, NEAR_LAMP, { edge: 0.05 });
  part(c, plank(-84, -6, 190, 60, 26), LEATHER, NEAR_LAMP, { edge: 0.05 });
};
const HOLLOW = plank(-140, -96, 280, 206, 26); // the cavity in it, cut open
const TREMBLE = (t, fast) => [34 * Math.sin(t * 19) * fast + 58 * Math.sin(t * 4.3) * fast, mix(84, 74 - 118 * Math.abs(Math.sin(t * 13.1)), fast)];
function doorPart(c, t, fast, shine) {
  part(c, even([[-186, -120], [-178, -160], [-150, -166, 1], [170, -166, 1], [184, -150], [186, 130], [166, 160], [-140, 160], [-178, 120]], 90, 0.4), BODY, NEAR_LAMP, { edge: 0.03 });
  form(c, HOLLOW, '#2f3274', sh(0, 110, 0, -96, '#5a5ab0', 0.9));
  c.save();
  c.beginPath();
  c.rect(-140, -96, 280, 206);
  c.clip();
  for (const x of [-88, 0, 88]) form(c, plank(x - 5, -96, 10, 206), '#41449a');
  form(c, plank(-140, 100, 280, 12), '#8f8bd0');
  const [x, y] = TREMBLE(t, fast);
  halo(c, x, y, 130, '#ffcf6a', 0.3 + 0.5 * Math.max(fast, shine));
  if (fast > 0.3) for (const back of [0.03, 0.06]) { // where it has just been
    const [px, py] = TREMBLE(t - back, fast);
    c.save();
    c.globalAlpha *= 0.28 * fast;
    screw(c, px, py, 104, { angle: 0.2 + (t - back) * 23 * fast, lamp: [-300, -500] });
    c.restore();
  }
  screw(c, x, y, 104, { angle: 0.2 + t * 23 * fast, lamp: [-300, -500] });
  c.restore();
  for (const row of [-1, 1]) form(c, limb([[-150, row * 107 + 7], [150, row * 107 + 7]], [4, 4]), '#fff6e8');
  form(c, limb([[-148, -98], [-148, 112]], [4, 4]), '#fff6e8');
  form(c, limb([[148, -98], [148, 112]], [4, 4]), '#fff6e8');
  part(c, plank(-168, -136, 62, 17, 8), STEEL, NEAR_LAMP, { edge: 0.1 });
}
/** home = where a part sits in the car, from the middle of the car on the road · air = where it hangs in 7.11: x, y, size, angle */
const PARTS = [
  { name: 'exhaust', home: [-150, -92], air: [980, 996, 0.92, 0.02], draw: (c) => { part(c, limb(spline([[-480, 10], [-300, 0], [-60, 6], [320, -4]], 24), [13, 11, 11, 11]), STEEL, NEAR_LAMP, { edge: 0.1 }); part(c, plank(-330, -28, 180, 58, 26), STEEL, NEAR_LAMP, { edge: 0.05 }); } },
  { name: 'tank', home: [-560, -240], air: [190, 470, 1, 0.12], draw: (c) => { part(c, plank(-84, -58, 168, 116, 22), LEATHER, NEAR_LAMP, { edge: 0.04 }); part(c, capsule([-40, -56], [-66, -104], 11), STEEL, NEAR_LAMP); for (const x of [-34, 28]) form(c, plank(x, -54, 8, 108), rgba('#5d3f78', 0.5)); } },
  { name: 'engine', home: [500, -262], air: [1470, 480, 1.06, -0.08], draw: (c) => {
    part(c, plank(-94, -64, 188, 132, 12), dyed('#8d86c6'), NEAR_LAMP, { edge: 0.04 });
    for (let i = 0; i < 4; i++) { part(c, plank(-84 + i * 44, -96, 34, 42, 6), STEEL, NEAR_LAMP, { edge: 0.08 }); part(c, limb(spline([[-68 + i * 44, -94], [-66 + i * 44, -122], [-20 + i * 26, -134]], 10), [5, 5]), INKED, NEAR_LAMP); }
    for (const [x, y, r] of [[-52, 24, 30], [30, 34, 22]]) { part(c, oval([x, y], r), INKED, NEAR_LAMP, { edge: 0.08 }); part(c, oval([x, y], r * 0.45), STEEL, NEAR_LAMP, { edge: 0.1 }); }
  } },
  { name: 'rear seat', home: [-290, -228], air: [446, 760, 1, -0.16], draw: seat },
  { name: 'front seat', home: [40, -228], air: [1290, 800, 1, 0.14], draw: seat },
  { name: 'steering', home: [262, -330], air: [1180, 330, 1.2, 0.3], draw: (c) => { part(c, capsule([10, 0], [92, 60], 8), STEEL, NEAR_LAMP); part(c, put(oval([0, 0], 15, 62), [0, 0], 0.5), INKED, NEAR_LAMP, { edge: 0.08 }); form(c, put(oval([0, 0], 6, 48), [0, 0], 0.5), '#cfd0ea'); } },
  { name: 'trunk', home: [-560, -360], air: [250, 210, 0.95, 0.16], draw: (c) => part(c, strip([[-134, 160], [-140, 60], [-116, -6], [-20, -28], [116, -46]], 17), BODY, NEAR_LAMP, { edge: 0.05 }) },
  { name: 'roof', home: [-40, -520], air: [830, 176, 0.94, -0.05], draw: (c) => { for (const x of [-96, 180]) form(c, capsule([x, -86], [x + (x > 0 ? 40 : -10), 118], 8, 8), '#8fb8dc'); part(c, strip([[-396, 122], [-300, -10], [-190, -84], [40, -96], [210, -78], [330, 40], [408, 112]], 17), BODY, NEAR_LAMP, { edge: 0.05 }); } },
  { name: 'hood', home: [540, -390], air: [1560, 190, 0.95, -0.14], draw: (c) => part(c, strip([[-172, -18], [-40, -8], [96, 14], [156, 52]], 17), BODY, NEAR_LAMP, { edge: 0.05 }) },
  { name: 'front', home: [694, -240], air: [1772, 470, 1, 0.1], draw: (c) => { part(c, strip([[2, -98], [18, -20], [14, 50], [-34, 96]], 19), BODY, NEAR_LAMP, { edge: 0.05 }); part(c, oval([-12, -46], 19, 30), matter('#ffe7a8', '#fffbe6', '#d9a45a', '#ffffff'), NEAR_LAMP, { edge: 0.08 }); } },
  { name: 'door', home: [40, -262], air: [600, 420, 0.98, 0.09], draw: null },
  { name: 'rear wheel', home: [-430, -116], air: [180, 800, 1.04, 0], draw: null },
  { name: 'front wheel', home: [448, -116], air: [1690, 800, 1.04, 0], draw: null },
];
const SHELL = even([[-690, -120, 1], [-706, -300], [-676, -366], [-440, -406], [-340, -530], [-230, -612], [40, -618], [170, -600], [290, -480], [370, -408], [600, -384], [700, -330], [712, -200], [660, -116, 1]], 160, 0.5);

// ── speed ──
const speedAt = (t, s) => kf(t, [[s.a - 0.8, 0.22], [s.w('rattle'), 0.3], [s.w('only'), 0.42, s2], [s.w('highway') + 0.15, 1, s2]]);
/** The way driven so far in px */
function drivenAt(t, s) {
  let way = 0;
  const step = 1 / 60;
  for (let at = s.a - 0.9; at < t; at += step) way += speedAt(at, s) * 2300 * Math.min(step, t - at);
  return way;
}
const wrap = (x, long) => ((x % long) + long) % long;
function landscape(ctx, t, s, a) {
  const way = drivenAt(t, s);
  const speed = speedAt(t, s);
  ctx.save();
  ctx.globalAlpha *= a;
  const hills = Array.from({ length: 34 }, (_, i) => { const x = -140 + i * 66; const at = (x + way * 0.05) / 260; return [x, 640 - 46 * Math.sin(at) - 30 * Math.sin(at * 0.43 + 1)]; });
  form(ctx, hills.concat([[2100, ROAD], [-140, ROAD]]), '#dcd2ea', sh(0, 560, 0, ROAD, '#f4e9ee', 0.8));
  for (let i = 0; i < 6; i++) { // trees, the faster the longer
    const x = wrap(i * 420 - way * 0.42, 2520) - 220;
    const long = 1 + 2.4 * speed;
    form(ctx, plank(x - 5 * long, 640, 10 * long, ROAD - 640), rgba('#a99cd0', 1 - 0.55 * speed));
    form(ctx, oval([x, 610 - 20 * (i % 3)], 56 * long, 74), rgba('#b9aedd', 1 - 0.5 * speed));
  }
  form(ctx, plank(-140, ROAD - 8, W + 280, H), '#6f69b4', sh(300, ROAD, 1000, H, '#a9a2dc', 0.75));
  form(ctx, plank(-140, ROAD - 8, W + 280, 6), '#e6def0');
  // the dashes run together into one line
  const [period, dash] = [440, mix(190, 440, s2(lin(0.45, 0.97, speed)))];
  const from = -wrap(way, period);
  if (dash > 436) form(ctx, plank(-140, 956, W + 280, 22), '#fff8ea');
  else for (let x = from - period; x < W + 100; x += period) form(ctx, plank(x, 956, dash, 22, 3), '#fff8ea');
  // the wind
  const wind = lin(0.5, 1, speed);
  if (wind > 0) for (let i = 0; i < 12; i++) {
    const long = 260 + 340 * ((i * 0.618) % 1);
    const x = wrap(i * 517 - way * (1.1 + 0.2 * (i % 3)), 2900) - 600;
    const y = [250, 330, 410, 520, 600, 690, 790][i % 7] + 9 * (i % 4);
    form(ctx, limb([[x, y], [x + long * 0.6, y], [x + long, y]], [0.5, 4, 1]), rgba('#ffffff', 0.85 * wind));
  }
  ctx.restore();
}
/** Written by the wind: slanted, with threads that trail behind the letters */
function fastWords(ctx, t, s, a) {
  const size = 150;
  const gap = 44;
  let x = 960 + 10 - (widthOf(ctx, 'HIGHWAY', { size }) + widthOf(ctx, 'SPEED', { size }) + gap) / 2;
  for (const word of ['HIGHWAY', 'SPEED']) {
    const start = s.w(word.toLowerCase());
    const come = q4(lin(start - 0.16, start + 0.24, t));
    const wide = widthOf(ctx, word, { size });
    if (come > 0) {
      const at = x + 1500 * (1 - come) + 4 * osc(t, 7, x);
      ctx.save();
      ctx.globalAlpha *= a;
      const trail = 500 * Math.sin(Math.PI * clamp(come * 1.1)) ** 0.7; // the threads get long while the word flies, they are not there before it
      for (let i = 0; i < 5; i++) form(ctx, limb([[at - 60 - 150 * ((i * 0.618) % 1) - trail, 80 + i * 24], [at + wide * 0.3, 80 + i * 24]], [0.4, 3.4]), rgba('#8d86c6', 0.75 * lin(0, 0.5, come)));
      ctx.translate(at, 192);
      ctx.transform(1, 0, -0.2, 1, 0, 0);
      type(ctx, word, 5, 6, { size, color: '#cfc4e6' });
      type(ctx, word, 0, 0, { size, color: INK7 });
      ctx.restore();
    }
    x += wide + gap;
  }
}

// ── the workshop of 7.11 ──
function workshop(ctx, t, s, a) {
  const share = lin(s.a - 0.6, s.b + 0.6, t);
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, plank(-140, 936, W + 280, 300), '#d6c8e2', sh(500, 930, 1500, 1090, '#fff0da', 0.85));
  // the light of the afternoon runs along the wall and gets warmer
  const x = mix(-260, 1500, share);
  form(ctx, plank(-140, -120, W + 280, 1056), null, sh(x + 500, 700, x - 900, 100, '#e9b9a8', 0.5 * share));
  const warm = between(matter('#ffe8ac', '#ffe8ac', '#ffe8ac'), matter('#ffb974', '#ffb974', '#ffb974'), share).ground;
  for (const [dx, dy] of [[0, 0], [250, 0], [0, 300], [250, 300]]) {
    const lean = mix(-0.25, 0.42, share);
    const quad = [[0, 0], [218, 0], [218, 270], [0, 270]].map(([px, py]) => [x + dx + px + (dy + py) * lean, 210 + dy + py + (dx + px) * 0.05]);
    form(ctx, quad, rgba(warm, 0.85));
  }
  form(ctx, [[x + 260, 936], [x + 740, 936], [x + 1000, 1090], [x + 420, 1090]], rgba(warm, 0.6));
  ctx.restore();
}
const YOU11 = [900, 962, 590];
const OUT = 0.52; // so far into the way you have landed
function searcher(ctx, t, s) {
  const [x, y, h] = YOU11;
  const look = 0.7 * Math.sin((t - s.a) * 2.3 + 0.4);
  shade(ctx, oval([x + 40, y + 2], 130, 13), 0.4);
  personF(ctx, x, y, h, { ...CAST.you, t, arms: 'none', turn: look, nod: 0.3, l: 1, r: 0.3 });
  armTo(ctx, YOU11, CAST.you, [x - 0.17 * h, y - 0.42 * h], { from: [-104, -752], lamp: LAMP, bend: 1, pose: 'rest' });
  const grip = [x + 0.25 * h + 26 * look, y - 0.86 * h + 10 * osc(t, 0.9, 0)];
  scaled(ctx, grip[0] + 24, grip[1] - 4, 1, (c) => {
    part(c, plank(-9, -96, 18, 170, 8), STEEL, [-300, -500], { edge: 0.1 });
    part(c, even([[-13, -88, 1], [-30, -112], [-26, -146, 1], [-9, -152, 1], [-8, -124], [8, -124], [9, -152, 1], [26, -146, 1], [30, -112], [13, -88, 1]], 60, 0.4), STEEL, [-300, -500], { edge: 0.1 });
  }, 0.35 + 0.2 * look);
  armTo(ctx, YOU11, CAST.you, grip, { from: [104, -752], lamp: LAMP, bend: 1, pose: 'closed', turn: -0.2 });
}

const FIFTH = (2 * Math.PI) / 5; // after this turn a wheel looks the same
function wheelTurn(t, s, apart) {
  if (apart >= 1) return 0;
  const end = Math.ceil(drivenAt(s.b, s) / 116 / FIFTH) * FIFTH;
  return mix(drivenAt(Math.min(t, s.b), s) / 116, end, s2(apart));
}
/** The whole picture. s = the helpers of 7.10 (null once all is apart), next = those of 7.11, apart 0..1 = the car comes apart, room false = the parts alone, place(i, spot) = where they are now */
function car(ctx, t, s, next, apart, { room = true, place = null } = {}) {
  const speed = s ? speedAt(t, s) : 0;
  const fast = s2(lin(0.5, 0.95, speed)) * (1 - s2(lin(0, 0.3, apart)));
  const together = 1 - s2(lin(0, 0.35, apart));
  if (room) {
    paper(ctx);
    if (apart > 0) workshop(ctx, t, next, s2(lin(0.25, 0.8, apart)));
    if (apart < 0.75) landscape(ctx, t, s, 1 - s2(lin(0.2, 0.75, apart)));
    if (together > 0) fastWords(ctx, t, s, together);
  }
  const turn = wheelTurn(t, s, apart);
  const shake =[2.4 * Math.sin(t * 61) * fast, 5 * Math.sin(t * 37) * fast + 3 * Math.sin(t * 9) * speed];
  const origin = [MIDDLE + shake[0], ROAD + shake[1]];
  if (together > 0) {
    shade(ctx, oval([MIDDLE + 20, ROAD + 8], 760, 22), 0.5 * together);
    ctx.save();
    ctx.globalAlpha *= together;
    scaled(ctx, ...origin, SIZE, (c) => {
      part(c, SHELL, INNER, [-500, -1200], { edge: 0.01, wrap: 0.5 });
      form(c, plank(-650, -128, 1290, 20, 8), '#8f8bd0');
      form(c, capsule([330, -380], [330, -130], 6), '#a9a6d6');
      form(c, capsule([-430, -390], [-430, -130], 6), '#a9a6d6');
    });
    ctx.restore();
  }
  const spot = ({ home, air }, i) => {
    const u = q4(lin(0.02 * i, 0.72 + 0.02 * i, apart));
    const bob = apart * 9 * osc(t, 0.27, i * 0.21);
    return { x: mix(origin[0] + home[0] * SIZE, air[0], u), y: mix(origin[1] + home[1] * SIZE, air[1] + bob, u) - 60 * Math.sin(Math.PI * u) * (i % 2), size: mix(SIZE, air[2], u), angle: (air[3] + 0.02 * osc(t, 0.21, i * 0.37)) * u, hang: u };
  };
  const put1 = (piece, i) => {
    const at = place ? place(i, spot(piece, i)) : spot(piece, i);
    if (!at) return;
    if (at.hang > 0.2 && piece.name !== 'exhaust') form(ctx, plank(at.x - 1.5, -20, 3, at.y - 20), rgba('#a99cd0', 0.8 * lin(0.2, 1, at.hang)));
    scaled(ctx, at.x, at.y, at.size, (c) => {
      if (piece.name.includes('wheel')) tyre(c, turn);
      else if (piece.name === 'door') doorPart(c, t, fast, lin(0.6, 1, apart));
      else piece.draw(c, t);
    }, at.angle);
  };
  const order = PARTS.map((piece, i) => [piece, i]);
  for (const [piece, i] of order.slice(0, 6)) put1(piece, i);
  if (apart < OUT) { // you drive, and when it comes apart you jump out and stand in the middle of it
    const up = s2(lin(0.06, OUT, apart));
    const x = mix(origin[0] + 60 * SIZE, YOU11[0], up);
    const y = mix(origin[1] - 92 * SIZE, YOU11[1], up) - 110 * Math.sin(Math.PI * up);
    const h = mix(640, YOU11[2], up);
    const sit = 1 - up;
    personS(ctx, x, y, h, { ...CAST.you, t, sit, arms: 'none', bow: 0.02 + 0.05 * sit, l: 0.8, r: 0.3, wind: up, nod: 0.04 * Math.sin(t * 31) * fast });
    armTo(ctx, [x - 20, y + 0.21 * h * sit, h], CAST.you, [mix(origin[0] + 246 * SIZE, x + 0.26 * h, up), mix(origin[1] - 376 * SIZE, y - 0.62 * h, up)], { lamp: LAMP, bend: 1, pose: 'closed' });
  } else if (room) searcher(ctx, t, next);
  for (const [piece, i] of order.slice(6)) put1(piece, i);
  if (fast > 0.2 && room) puffs(ctx, origin[0] - 690, origin[1] - 90, 40, (t * 2) % 0.9, { colour: '#ffffff', a: 0.6 * fast, wide: 2.4, seed: 5 });
}

const apartNow = (next) => ({
  k: 'fn', lead: 0.36, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return void before(ctx);
    if (u >= 1) return void after(ctx);
    car(ctx, t, s, next.s, u);
  },
});
/** The chalk begins to run and is the line in the middle of the road */
export const chalkToRoad = (spotOf) => ({
  k: 'fn', lead: 0.4, dur: 1.0,
  fn(ctx, u, before, after) {
    flight(ctx, u, before, after, {
      a: spotOf(), b: [900, 967, 60], m: [960, 600, 200], edge: (r) => plank(-14 * r, -0.22 * r, 28 * r, 0.44 * r),
      carrier(c, [x, y, r], v) {
        const there = clamp((v - 0.12) / 0.12) * (1 - lin(0.62, 0.8, v));
        if (there <= 0) return;
        const share = s2(lin(0.14, 0.42, v));
        c.save();
        c.globalAlpha *= there;
        form(c, put(plank(-r * mix(3, 12, share), -r * mix(0.08, 0.2, share), r * mix(6, 24, share), r * mix(0.16, 0.4, share), 3), [x, y]), '#fffaf0');
        c.restore();
      },
    });
  },
});
/** The parts alone, for the way into the week: place(i, spot) = where they are now, null = gone */
export const looseParts = (ctx, t, s, place) => car(ctx, t, null, s, 1, { room: false, place });
/** The workshop with you in it, but without the parts */
export const emptyRoom = (ctx, t, s) => car(ctx, t, null, s, 1, { place: () => null });

export default (T, out) => [
  { id: '7.10', draw: (ctx, t, s) => car(ctx, t, s, s, 0), out: apartNow },
  { id: '7.11', draw: (ctx, t, s) => car(ctx, t, null, s, 1), out },
];
