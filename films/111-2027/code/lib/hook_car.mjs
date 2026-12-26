// H.04 · your car from the front. Its single wiper sweeps the windscreen like the hand of a clock, and with two strokes it sweeps a whole year away.
import {
  art, at, blob, circlePts, clamp, form, H, halo, limb, lin, mix, osc, P, personF, prng, rgba, s2, scaled, sh, type,
} from '../../../../bausatz/index.mjs';
import { BOARD, HORIZON, monthOn, seasonOf, showPlace, WINDOWS } from './hook_school.mjs';
import { atTheWreath, frontView, running, TURBINE } from './hook_wreath.mjs';
import { turbine } from './machine.mjs';
import { smooth, timesOf, zoomBetween } from './passage.mjs';
import { CAST, childF, childHead } from './people.mjs';
import { sailing } from './trees.mjs';
import { snow, wreath } from './winter.mjs';

// ── the car, in centimetres. Origin on the road under its middle, y upwards negative ──
export const GRILLE = { x: 0, y: -66, r: 29 }; // r = of the wreath round it
export const LAMP = { x: 68, y: -71, r: 14.5 };
const PIVOT = [0, -105.5]; // of the wiper
const REACH = 57;
const EYE = 60; // the camera stands 60 cm above the road, so the horizon cuts the car at this height

const mirrored = (half) => [...half, ...half.toReversed().filter(([x]) => x > 0).map(([x, ...rest]) => [-x, ...rest])];
const BODY = mirrored([[0, -104], [40, -103], [68, -99], [86, -90], [94, -74], [96, -52], [94, -36], [84, -27], [40, -25]]);
const CABIN = mirrored([[0, -172], [38, -171], [54, -166], [62, -152], [70, -124], [79, -99, 1]]);
const SCREEN = mirrored([[0, -164], [36, -163.2], [49, -160], [54, -153], [62, -124], [66, -109], [60, -106.4], [30, -106]]);
const screenPath = (c) => blob(c, SCREEN, { k: 0.34 });

const COLOUR = '#17607a';
const [LIT, DARK] = ['#8fe0e0', '#072a40'];

/** Everything of the car that never changes. The windscreen is a hole. */
const shell = () => art('car from the front', 1080, 960, (page) => scaled(page, 540, 920, 5, (c) => {
  // tyres and the dark under the car
  form(c, [[-84, -34], [84, -34], [80, -9], [-80, -9]], '#050a22');
  for (const side of [-1, 1]) {
    form(c, (q) => q.roundRect(side * 75 - 13, -44, 26, 45, 8), '#0b1030', sh(side * 75 - 15, -20, side * 75 + 2, -20, '#46548c', 0.9));
    for (let i = 0; i < 5; i++) form(c, (q) => q.rect(side * 75 - 11, -31 + i * 6.4, 22, 1.5), '#050920');
  }
  // cabin with the hole for the windscreen
  form(c, (q) => {
    blob(q, CABIN, { k: 0.4 });
    blob(q, SCREEN.toReversed(), { k: 0.34 });
  }, COLOUR, sh(84, -140, 20, -140, DARK, 0.9), sh(-84, -150, -46, -140, LIT, 0.95), sh(0, -176, 0, -163, '#d5fbf5', 0.9));
  // rubber round the glass
  form(c, limb([...SCREEN, SCREEN[0]].map(([x, y]) => [x, y]), [0.9, 0.9], 160), '#06182b');
  // mirrors
  for (const side of [-1, 1]) {
    form(c, limb([[side * 70, -110], [side * 80, -110]], [2.4, 1.8]), DARK);
    form(c, (q) => blob(q, [[side * 78, -118], [side * 90, -120], [side * 97, -114], [side * 95, -106], [side * 84, -104], [side * 77, -109]]), COLOUR, sh(100, -108, 84, -112, DARK, 0.85), side < 0 && sh(-100, -120, -88, -112, LIT, 1), sh(0, -122, 0, -113, LIT, 0.7));
  }
  // body
  form(c, (q) => blob(q, BODY, { k: 0.44 }), COLOUR,
    sh(0, -20, 0, -62, DARK, 0.9), sh(104, -60, 40, -66, DARK, 0.75), sh(-102, -80, -62, -70, LIT, 0.9), sh(0, -106, 0, -88, '#c4f6ef', 0.75));
  // bonnet: two creases run from the windscreen to the grille
  for (const side of [-1, 1]) {
    form(c, limb([[side * 44, -102.4], [side * 38, -92], [side * 27, -84]], [0.3, 1, 0.4]), rgba('#042034', 0.7));
    form(c, limb([[side * 42.4, -102.4], [side * 36.4, -92], [side * 25.6, -84.4]], [0.2, 0.7, 0.3]), rgba('#d5fbf5', side < 0 ? 0.9 : 0.5));
    form(c, limb([[side * 92, -84], [side * 84, -78], [side * 80, -60], [side * 86, -44]], [0.3, 0.9, 0.9, 0.3]), rgba('#042034', 0.55));
  }
  // the dark well in which the wiper lies
  form(c, (q) => blob(q, mirrored([[0, -107], [40, -106.6], [64, -104], [58, -101.6], [30, -102.4]])), '#04142a');
  // bumper, small lamps, number plate
  form(c, (q) => q.roundRect(-93, -38, 186, 13, 6), '#aebfe4', sh(0, -24, 0, -34, '#3f4f8e', 0.95), sh(96, -32, 40, -32, '#4a5a9a', 0.7), sh(0, -39, 0, -34, '#ffffff', 0.9));
  for (const side of [-1, 1]) form(c, (q) => q.ellipse(side * 68, -47, 9, 3.6, 0, 0, 7), P.amber, sh(side * 68 + 10, -44, side * 68 - 2, -48, P.amberDeep, 0.8));
  form(c, (q) => q.roundRect(-23, -37.4, 46, 13, 1.8), '#1b1546');
  form(c, (q) => q.roundRect(-22, -36.4, 44, 11, 1.2), P.cream, sh(24, -24, 0, -32, '#b9afd4', 0.7));
  type(c, '2027', 0, -27.4, { size: 11, font: 'sans', weight: 700, align: 'center', color: '#1b1546', sp: 0.06 });
  // rings of the head lamps
  for (const side of [-1, 1]) {
    form(c, circlePts(side * LAMP.x, LAMP.y, LAMP.r + 2.6, 60), '#cfdcf6', sh(side * LAMP.x + 14, -58, side * LAMP.x - 4, -72, '#38508f', 0.95), sh(side * LAMP.x - 16, -84, side * LAMP.x - 2, -72, '#ffffff', 0.9));
    form(c, circlePts(side * LAMP.x, LAMP.y, LAMP.r, 60), '#27406e', sh(side * LAMP.x + 12, LAMP.y + 12, side * LAMP.x - 6, LAMP.y - 6, '#0b1c40', 0.8));
  }
}), 1.5);

/** Snow that lies on the car */
const snowCap = () => art('snow on the car', 1080, 960, (page) => scaled(page, 540, 920, 5, (c) => {
  const shade = '#8ea4e2';
  form(c, (q) => blob(q, [[-57, -163, 1], [-56, -172], [-40, -179], [-14, -178], [6, -181], [34, -178], [52, -173], [57, -163, 1], [40, -169], [0, -171], [-40, -169]]), P.cream, sh(60, -164, 10, -176, shade, 0.7), sh(0, -164, 0, -173, shade, 0.5));
  for (const side of [-1, 1]) {
    form(c, (q) => blob(q, [[side * 40, -102], [side * 52, -107], [side * 72, -103], [side * 86, -92], [side * 78, -92], [side * 62, -97]]), P.cream, sh(side * 60, -92, side * 60, -102, shade, 0.7));
    form(c, (q) => blob(q, [[side * 77, -117], [side * 86, -124], [side * 96, -118], [side * 90, -116]]), P.cream);
    form(c, (q) => blob(q, [[side * 40, -37], [side * 56, -41], [side * 78, -40.6], [side * 92, -36], [side * 70, -36]]), P.cream);
  }
}), 1.5);

// ── who sits where ──
// The girl gets older, moves to the front and then behind the wheel
const RIDERS = [
  { girl: 'back', tall: 122, you: 'wheel' },
  { girl: 'front', tall: 152, you: 'wheel' },
  { girl: 'wheel', tall: 171, you: null },
];
const SEAT = { back: -5, front: -32, wheel: 32 };

function sitter(c, seat, who, tall, { t, nod = 0, turn = 0, bounce = 0 }) {
  const grown = lin(122, 171, tall);
  const x = SEAT[seat];
  const eyes = (seat === 'back' ? -128.5 - 0.3 * (tall - 122) : -138 + 0.34 * (176 - tall)) - bounce;
  const h = tall * (seat === 'back' ? 0.92 : 1);
  if (who === 'girl') childF(c, x, eyes + childHead(grown) * h, h, { t, back: 0, bag: 0, turn, nod, grown, arms: 'none', l: 1, r: 0.5, sway: 0.5 * Math.sin(t * 5) });
  else personF(c, x, eyes + 0.922 * h, h, { t, look: CAST.you, arms: 'none', turn, nod, l: 1, r: 0.5, shade: 0.6 });
}
function hands(c, look, { lift = 0 } = {}) {
  for (const side of [-1, 1]) {
    const up = side > 0 ? lift : 0;
    const palm = [32 + side * mix(12.4, 19, up), mix(-114.5, -132, up)];
    form(c, limb([[32 + side * 19, -100], [32 + side * mix(17, 24, up), mix(-107, -114, up)], palm], [5, 4.4, 3.2]), look.coat[0], sh(32 + side * 19 - 6, -106, 32 + side * 18 + 2, -106, look.coat[1], 0.9));
    form(c, (q) => q.ellipse(...palm, 3.5, 3.9, side * 0.4, 0, 7), look.skin[0], sh(palm[0] - 4, palm[1] - 3, palm[0] + 1, palm[1], look.skin[1], 0.9));
  }
}

/** What we see through the windscreen in this season */
function inside(c, index, t, { greet = 0, startled = 0 } = {}) {
  const p = seasonOf(index);
  const { girl, tall, you } = RIDERS[index];
  form(c, [[-80, -180], [80, -180], [80, -96], [-80, -96]], '#0d1444', sh(-70, -170, 20, -120, p.night ? '#1c2c78' : '#3f51a8', 0.8));
  // the rear window: light from behind, so every head stands out
  form(c, (q) => q.roundRect(-37, -157, 74, 29, 6), p.sky[2][1], sh(0, -126, 0, -150, p.sky[3][1], 0.95));
  const bench = (x, wide, top, colour, lit) => form(c, (q) => blob(q, [[x - wide, -96, 1], [x - wide, top + 9], [x - wide * 0.7, top], [x + wide * 0.7, top], [x + wide, top + 9], [x + wide, -96, 1]]), colour, sh(x - wide - 2, top, x - wide * 0.2, top + 14, lit, 0.7));
  bench(0, 46, -127, '#1a2260', '#5060ae');
  if (girl === 'back') {
    form(c, circlePts(-24, -118, 11.5, 40), '#6a58c9', sh(-36, -128, -22, -118, '#cfc5ff', 0.95), sh(-14, -106, -24, -116, '#2f2476', 0.9)); // the schoolbag sits next to her
    sitter(c, 'back', 'girl', tall, { t, turn: 0.3 * Math.sin(t * 1.7), nod: 0.2 + 0.3 * Math.sin(t * 3.1), bounce: 1.1 * Math.abs(Math.sin(t * 4.2)) });
  }
  for (const seat of ['front', 'wheel']) {
    const x = SEAT[seat];
    bench(x, 15.5, -133, '#232c74', '#6f80cf');
    form(c, (q) => q.roundRect(x - 8.5, -150, 17, 13, 5), '#232c74', sh(x - 10, -150, x + 2, -142, '#7f90dc', 0.8));
  }
  if (you) sitter(c, you, 'you', 176, { t, turn: you === 'front' ? 0.55 : -0.12 + 0.2 * Math.sin(t * 0.9), nod: 0.1 });
  if (girl !== 'back') sitter(c, girl, 'girl', tall, { t, turn: girl === 'front' ? 0.35 : -0.16 - 0.3 * greet, nod: 0.25 * startled });
  // rear-view mirror, dashboard, wheel
  form(c, (q) => q.roundRect(-9, -160.5, 18, 5.4, 2.4), '#0a1036', sh(-10, -161, -2, -156, '#8b9be0', 0.8));
  form(c, (q) => blob(q, [[-72, -96, 1], [-70, -109], [-30, -111.5], [10, -110.5], [32, -112.5], [54, -110.5], [70, -108], [72, -96, 1]]), '#0a1036', sh(0, -114, 0, -107, '#5f6fc0', 0.7));
  c.save();
  c.strokeStyle = '#05092a';
  c.lineWidth = 3.4;
  c.beginPath();
  c.ellipse(32, -104.5, 14, 12.4, 0, Math.PI, 2 * Math.PI);
  c.stroke();
  c.strokeStyle = '#7f90dc';
  c.lineWidth = 0.9;
  c.beginPath();
  c.ellipse(32, -104.5, 14.9, 13.3, 0, 1.1 * Math.PI, 1.6 * Math.PI);
  c.stroke();
  c.restore();
  hands(c, girl === 'wheel' ? CAST.child : CAST.you, { lift: greet });
}

/** Snow on the glass. all = nobody has wiped yet, otherwise only the corners the wiper cannot reach */
const onGlass = (index, all) => art(`on the glass ${index} ${all}`, 700, 330, (page) => scaled(page, 350, 860, 5, (c) => {
  if (!seasonOf(index).winter) return;
  const random = prng(60 + index);
  if (!all) { // outside the wiper's circle
    c.beginPath();
    c.rect(-90, -190, 180, 100);
    c.moveTo(PIVOT[0] + REACH + 0.6, PIVOT[1]);
    c.arc(...PIVOT, REACH + 0.6, 0, 7);
    c.clip('evenodd');
  }
  form(c, (q) => q.rect(-80, -180, 160, 90), P.cream, sh(80, -100, -30, -150, '#8ea4e2', 0.8), sh(-80, -96, 0, -130, '#b7c6f2', 0.6));
  for (let i = 0; i < 26; i++) form(c, circlePts(-70 + 140 * random(), -168 + 66 * random(), 3 + 6 * random(), 20), P.cream, sh(0, -100, 0, -150, '#a9bbf0', 0.5));
}), 1.5);

/**
 * The car from the front. (x, y) = on the road under its middle, k = px per centimetre.
 * index = season · covered(c) = clip of the part of the windscreen nobody has wiped yet, or null · lamps 0..1 · turn = rotation of the grille
 */
export function carFront(ctx, x, y, k, index, t, { lamps = 1, turn = 0, blur = 0, lit = 0.6, covered = null, bounce = 0, people = {} } = {}) {
  const p = seasonOf(index);
  scaled(ctx, x, y, k, (c) => {
    c.save(); // its shadow falls to the right
    c.globalAlpha *= 0.6;
    form(c, [[-90, -3], [88, -3], [150, 7], [-60, 7]], p.winter ? '#141f5c' : '#2b2350', sh(164, 6, 90, 0, p.ground[1][1], 0.8));
    c.restore();
    form(c, (q) => q.ellipse(0, 0, 98, 4, 0, 0, 7), '#070b26');
    c.translate(0, -bounce);
    c.save();
    c.beginPath();
    screenPath(c);
    c.clip();
    inside(c, index, t, people);
    // the sky lies on the glass
    form(c, [[-66, -106], [-46, -106], [-26, -166], [-46, -166]], rgba('#e9f4ff', 0.2));
    form(c, [[-40, -106], [-34, -106], [-14, -166], [-20, -166]], rgba('#e9f4ff', 0.14));
    c.drawImage(onGlass(index, false), -70, -172, 140, 66);
    if (covered) {
      covered(c);
      c.drawImage(onGlass(index, true), -70, -172, 140, 66);
    }
    c.restore();
    c.drawImage(shell(), -108, -184, 216, 192);
    turbine(c, GRILLE.x, GRILLE.y, (GRILLE.r * TURBINE) / 500, { turn, blur, lit, glow: 0.35 });
    if (p.winter) {
      wreath(c, GRILLE.x, GRILLE.y, GRILLE.r, { sway: osc(t, 0.4, 0, 2) });
      c.drawImage(snowCap(), -108, -184, 216, 192);
    }
    for (const side of [-1, 1]) {
      if (lamps > 0) {
        form(c, circlePts(side * LAMP.x, LAMP.y, LAMP.r - 0.6, 50), P.g0, sh(side * LAMP.x + 12, LAMP.y + 13, side * LAMP.x - 2, LAMP.y - 2, P.g2, 0.8));
        halo(c, side * LAMP.x, LAMP.y, mix(24, 62, lamps), P.g1, 0.95 * lamps);
      } else {
        form(c, circlePts(side * LAMP.x - 4, LAMP.y - 5, 5, 24), rgba('#eafcff', 0.7));
      }
    }
  });
  if (lamps > 0) for (const side of [-1, 1]) halo(ctx, x + side * 92 * k, y + 16 * k, 78 * k, P.g1, 0.42 * lamps, { flat: 0.26 });
}

// ── the picture ──
/** The strokes of the wiper: [start, end, from which side, season before, season after]. The first one only takes the snow off the glass, the second goes through January, the third brings December on its word. */
function strokes(s) {
  const first = s.w('first grader') - 0.42;
  const [summer, december] = [s.w('in January') + 0.22, s.w('and in December') + 0.29]; // between them the summer wants to be seen, too
  return [
    [first, first + 0.56, 1, 0, 0],
    [summer, summer + 0.42, -1, 0, 1],
    [december, december + 0.42, 1, 1, 2],
  ];
}
function wiperAt(t, s) {
  let state = { angle: Math.PI, season: 0, next: null, dir: 1, wiped: false, clearing: false };
  for (const [start, end, dir, before, after] of strokes(s)) {
    if (t < start) break;
    const share = s2(lin(start, end, t));
    const angle = dir > 0 ? Math.PI * (1 + share) : Math.PI * (2 - share); // from the left over the top to the right, and back
    state = { angle, dir, season: share >= 1 ? after : before, next: share < 1 && after !== before ? after : null, wiped: before !== after || share >= 1, clearing: before === after && share < 1 };
  }
  return state;
}
const FOOT = 1400; // px that the edge between two seasons turns below the car, so that it is one line through the whole picture
/** Where this edge is: on the glass at the blade, and the farther out the faster. [x at the top, x at the bottom, its lean] */
function edgeAt({ x, y, k }, { angle }) {
  const across = Math.cos(angle);
  const slope = (0.8 * REACH * k * across * (1 + 11 * Math.abs(across) ** 5)) / (FOOT - (PIVOT[1] - 0.6 * REACH) * k); // px to the side per px upwards
  return { at: (row) => x + slope * (y + FOOT - row), lean: Math.atan(slope) };
}
const [ABOVE, BELOW] = [-160, 1240];
/** Clips to the side of the edge that already belongs to the next season */
function passed(c, edge, dir) {
  const outside = dir > 0 ? -600 : 2520;
  c.beginPath();
  c.moveTo(outside, ABOVE);
  c.lineTo(edge.at(ABOVE), ABOVE);
  c.lineTo(edge.at(BELOW), BELOW);
  c.lineTo(outside, BELOW);
  c.closePath();
  c.clip();
}
/** What the wiper pushes along in front of it: the snow of the winter, the leaves of the summer */
const pushed = (index) => art(`pushed by the wiper ${index}`, 420, 1700, (c) => {
  const random = prng(90 + index);
  if (index) {
    const leaves = ['#1d6b52', '#3b9562', '#86c86f', '#e08a2b', '#ffb94e', '#b45f1c'];
    for (let i = 0; i < 520; i++) {
      const [x, y] = [150 + 210 * random() ** 2.4, 1700 * random()];
      form(c, (q) => q.ellipse(x, y, 17, 8, 7 * random(), 0, 7), leaves[Math.floor(6 * random())]);
    }
    return;
  }
  const shade = '#8ea4e2';
  /** A lump as snow breaks: no two sides alike */
  const lump = (x, y, r) => form(c, (q) => blob(q, Array.from({ length: 7 }, (_, i) => {
    const [angle, out] = [(i / 7) * 2 * Math.PI, r * (0.66 + 0.5 * random())];
    return [x + out * Math.cos(angle), y + 0.8 * out * Math.sin(angle)];
  })), P.cream, sh(x + 0.8 * r, y + 0.9 * r, x - 0.2 * r, y - 0.2 * r, shade, 0.85));
  for (let i = 0; i < 120; i++) { // what already flies
    const far = random() ** 1.8;
    lump(196 + 200 * far, 1700 * random(), 17 - 13 * far);
  }
  // the ridge that rolls in front of the blade
  const front = Array.from({ length: 34 }, (_, i) => [168 + 34 * random(), -20 + (i / 33) * 1740]);
  form(c, (q) => blob(q, [[150, -20, 1], ...front, [150, 1720, 1]]), P.cream, sh(150, 0, 196, 4, shade, 0.9));
  for (let i = 0; i < 90; i++) lump(162 + 44 * random(), 1700 * random(), 12 + 18 * random());
}, 1);
function blade(c, { angle }) {
  const shown = clamp(angle, Math.PI + 0.07, 2 * Math.PI - 0.07);
  const out = (r, side = 0) => [PIVOT[0] + r * Math.cos(shown) - side * Math.sin(shown), PIVOT[1] + r * Math.sin(shown) + side * Math.cos(shown)];
  form(c, limb([out(-2), out(26), out(40)], [2.4, 1.5, 1]), '#0a1030', sh(...out(20, -2.6), ...out(20, 0.4), '#8b9be0', 0.8));
  form(c, limb([out(10), out(REACH)], [1.1, 1.1]), '#04081f');
  form(c, limb([out(10, -0.9), out(REACH, -0.9)], [0.35, 0.35]), '#9fb0ea');
  form(c, circlePts(...PIVOT, 3, 24), '#0a1030', sh(PIVOT[0] - 3, PIVOT[1] - 3, PIVOT[0] + 1, PIVOT[1], '#8b9be0', 0.9));
}

/** Where the car stands on the screen: k px per centimetre, always on the same road */
const REST = { x: 1180, k: 4.2 };
export function carView(t, s) {
  const drives = s2(lin(s.w('she drives') + 0.1, s.b - 0.1, t));
  const k = REST.k * (1 + 0.035 * s2(lin(s.a, s.w('and in December'), t)) + 0.16 * drives ** 1.4);
  return { x: REST.x - 14 * drives, y: HORIZON + EYE * k, k };
}
/** The sign is a box of light. Its glow must not wash out the letters, so they are written once more on top. */
function boardGlows(c, index, share) {
  halo(c, BOARD.x + BOARD.w / 2, BOARD.y + BOARD.h / 2, 400, P.g1, 0.5 * share);
  monthOn(c, seasonOf(index).month, share);
}
const lampsOf = [0.85, 0, 0.8];

export function dropOff(ctx, t, s, { view = carView(t, s) } = {}) {
  const wiper = wiperAt(t, s);
  const { turn, blur, lit } = running(t, s.T);
  const { x, y, k } = view;
  const behind = 1 + 0.4 * Math.min(1.6, k / REST.k - 1);
  const flare = at(t, s.w('drives'), 0.35) * 0.2;
  const start = t - s.w('drives');
  const bounce = start > 0 ? 1.5 * Math.exp(-3.2 * start) * Math.sin(start * 17) : 0;
  const windowsOn = s.w('at school');
  const season = (index) => {
    const p = seasonOf(index);
    ctx.save();
    ctx.translate(REST.x, HORIZON);
    ctx.scale(behind, behind);
    ctx.translate(-REST.x, -HORIZON);
    showPlace(ctx, index);
    if (index === 0) { // the school wakes up on its word, the sign on “January”
      WINDOWS.filter(([wx, wy]) => wx > BOARD.x + BOARD.w || wy < BOARD.y - 100).forEach(([wx, wy], i) => {
        const dark = 1 - at(t, windowsOn + 0.035 * ((i * 5) % 12), 0.12, s2);
        if (dark > 0) form(ctx, (q) => q.rect(wx, wy, 62, 90), rgba('#1a1a55', 0.86 * dark));
      });
      const dim = 1 - at(t, s.w('in January') - 0.14, 0.22, s2);
      if (dim > 0) form(ctx, (q) => q.roundRect(BOARD.x, BOARD.y, BOARD.w, BOARD.h, 5), rgba('#20205e', 0.66 * dim));
      if (dim < 1) boardGlows(ctx, index, 1 - dim);
    }
    if (index === 2) boardGlows(ctx, index, 1);
    ctx.restore();
    if (p.winter) snow(ctx, t, { wind: -40, near: false });
    const people = { greet: index === 2 ? at(t, s.w('herself'), 0.3, s2) * (1 - at(t, s.w('herself') + 0.62, 0.3, s2)) : 0, startled: index === 2 ? 1 - at(t, s.w('she drives'), 0.4) : 0 };
    const covered = index === 0 && !wiper.wiped ? (c) => {
      if (!wiper.clearing) return;
      c.beginPath(); // everything the wiper has not passed yet
      c.rect(-90, -190, 180, 110);
      c.moveTo(...PIVOT);
      c.arc(...PIVOT, REACH + 0.6, Math.PI, wiper.angle);
      c.closePath();
      c.clip('evenodd');
    } : null;
    carFront(ctx, x, y, k, index, t, { lamps: lampsOf[index] + (index === 2 ? flare : 0), turn, blur, lit, covered, bounce: 0.35 * Math.sin(t * 31) * (0.4 + flare) + bounce, people });
    if (p.leaves) sailing(ctx, t, { colours: [P.cream, '#fff6c8'], count: 46, size: 7, wind: -190, fall: 60 }); // seeds of dandelions
    if (p.winter) snow(ctx, t * 1.2, { seed: 6, count: 44, wind: -60 });
  };
  season(wiper.season);
  if (wiper.next !== null) {
    const edge = edgeAt(view, wiper);
    ctx.save();
    passed(ctx, edge, wiper.dir);
    season(wiper.next);
    ctx.restore();
    ctx.save(); // on the side that is still to be wiped
    ctx.translate(edge.at(H / 2), H / 2);
    ctx.rotate(edge.lean);
    ctx.scale(wiper.dir, 1);
    ctx.drawImage(pushed(wiper.season), -150, -850);
    ctx.restore();
  }
  scaled(ctx, x, y, k, (c) => {
    c.beginPath();
    c.rect(-90, -190, 180, 88);
    c.clip();
    blade(c, wiper);
  });
}

/** The camera is drawn into the running machine. When it comes out again, the machine is the grille of your car. */
export const machineToGrille = {
  k: 'fn', lead: 0.65, dur: 1.5,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u > 0.985) return after(ctx);
    const deepest = 0.36;
    const deep = { x: 1080, y: 800, r: 1500 }; // nothing but blades and the upper half of the wreath
    if (u < deepest) {
      const rest = frontView(t, s);
      const share = s2(u / deepest);
      atTheWreath(ctx, t, s, { view: { ...zoomBetween(rest, deep, share), yaw: rest.yaw * (1 - smooth(0, 0.8 * deepest, u)) }, haze: 1 - share });
    } else {
      const next = timesOf(s, 'H.04', 'H.05');
      const end = carView(t, next);
      const { x, y, r } = zoomBetween(deep, { x: end.x, y: end.y + GRILLE.y * end.k, r: GRILLE.r * end.k }, s2(lin(deepest, 1, u)));
      const k = r / GRILLE.r;
      dropOff(ctx, t, next, { view: { x, y: y - GRILLE.y * k, k } });
    }
  },
};
