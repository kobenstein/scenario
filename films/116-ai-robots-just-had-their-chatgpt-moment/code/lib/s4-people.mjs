// 4.23 to 4.29: one step up a cupboard as high as a tower, a round table that has a plate for every pair of hands, the pepper mill that gives a flat form its light, and a note with a pin.
import { at, even, form, halo, limb, lin, memo, mix, osc, P, personS, plate, prng, q4, ring, s2, scaled, sh, type, W, xo } from '../../../../bausatz/index.mjs';
import {
  along, blendTop, capsule, CAST, elbow, flatMatter, GOLD, handS, handT, LINEN, matter, oval, palmOf, part, plank, put, robotF, SHELL, towards, YOURS,
} from './signs.mjs';
import { falling, flight, ghost, groundLight, pepperMill, platter, pool, wander, WOOD } from './s4.mjs';
import { beyond, flatCard } from './s4-tables.mjs';

// ── 4.23: a cupboard as high as a tower, seen from its foot ──
const TOWER = { x: 1270, top: 96, foot: 902, half: 520, steep: 0.42, rows: 15 };
const RING = [1270, 236, 168];
const STEP = { x: 560, foot: 902 };
/** x = across in px at the foot, h = rows above the floor */
const upThere = (x, h) => { const f = 1 / (1 + TOWER.steep * h); return [TOWER.x + x * f, TOWER.top + (TOWER.foot - TOWER.top) * f]; };
const towerSky = () => memo('tower sky', () => plate(W + 200, 1280, (x, y) => 0.08 + 0.95 * Math.exp(-((Math.hypot((x - 1370) / 720, (y - 330) / 440)) ** 1.35)), [[0, '#050720'], [0.35, '#0c1a52'], [0.7, '#14507e'], [1, '#2fa3bf']], { grain: 0.28 }));
const DOOR = [matter('#26307e', '#8fd3ea', '#0d1246', '#d8fbff'), matter('#2f3a8e', '#9be0f0', '#101650', '#e6ffff')];
function tower(ctx, t, s) {
  ctx.drawImage(towerSky(), -100, -100);
  const glow = 0.55 + 0.45 * at(t, s.w('superintelligence') - 0.3, 0.8, s2);
  halo(ctx, RING[0], RING[1], 900, P.c1, 0.75 * glow, { grain: 0.4 });
  platter(ctx, ...RING, { on: glow, rings: 4, turn: t * 0.25, lamp: [1270, -400] });
  const lamp = [RING[0], RING[1] - 200];
  const { half, rows } = TOWER;
  // the last door stands open, everything below it is shut
  part(ctx, [upThere(-half - 26, 0), upThere(-half - 26, rows), upThere(half + 26, rows), upThere(half + 26, 0)], matter('#1b2466', '#5fb4d6', '#090d38', '#bff3ff'), lamp, { edge: 0.01, wrap: 0.6, dark: 0.6 });
  for (let row = rows - 1; row >= 0; row--) {
    for (let column = 0; column < 4; column++) {
      const [a, b] = [-half + column * (half / 2) + 8, -half + (column + 1) * (half / 2) - 8];
      const quad = (inset, low, high) => [upThere(a + inset, row + low), upThere(b - inset, row + low), upThere(b - inset, row + high), upThere(a + inset, row + high)];
      part(ctx, quad(0, 0.05, 0.95), DOOR[(row + column) % 2], lamp, { edge: 0.04, wrap: 0.4, shade: 0.8, s: 0.35 + 0.65 * (row / rows) });
      if (row < 9) form(ctx, quad(28, 0.18, 0.82), null, sh(...upThere(a, row + 0.1), ...upThere(a, row + 0.9), '#0b1044', 0.55));
      if (row < 7) part(ctx, oval(upThere(column % 2 ? a + 34 : b - 34, row + 0.5), 12 / (1 + TOWER.steep * (row + 0.5))), GOLD, lamp, { edge: 0.2 });
    }
  }
  form(ctx, plank(-120, TOWER.foot, W + 240, 400), '#070a2c', sh(1100, TOWER.foot, 1100, TOWER.foot + 120, '#1f5f8a', 0.5));
  // the kitchen steps, you are on the first
  const { x, foot } = STEP;
  pool(ctx, x - 40, foot + 6, 260, 20, 0.7);
  const wood = WOOD.warm;
  for (const side of [-1, 1]) part(ctx, [[x + side * 64 - 8, foot - 236], [x + side * 64 + 8, foot - 236], [x + side * 120 + 9, foot + 2], [x + side * 120 - 9, foot + 2]], wood, lamp, { edge: 0.12 });
  [[78, 118], [154, 100], [230, 82]].forEach(([up, wide], i) => {
    part(ctx, plank(x - wide, foot - up, wide * 2, i ? 17 : 14, 3), wood, lamp, { edge: 0.1 });
  });
  // the board under the first step is plain wood until the word is said, then it turns its golden side to us
  const turned = lin(s.w('robots') - 0.34, s.w('robots') + 0.02, t);
  const face = Math.cos(Math.PI * s2(turned));
  scaled(ctx, x, foot - 78 + 37, 1, (c) => {
    c.scale(1, Math.max(0.05, Math.abs(face)));
    part(c, plank(-104, -23, 208, 46, 4), face > 0 ? WOOD.warm : matter('#d9a24a', '#fff0b8', '#6e4630', '#fff8dc'), [lamp[0] - x, lamp[1] - foot], { edge: 0.05 });
    if (face < 0) type(c, 'ROBOTS', 0, 13, { size: 38, font: 'sans', weight: 700, sp: 4, align: 'center', color: '#1b1a3a' });
  }, 0.03 * ring(t - s.w('robots') - 0.02, 1.6, 4));
  const hop = lin(s.w('one step') - 0.24, s.w('one step') + 0.22, t);
  const py = mix(foot + 14, foot - 78, s2(hop)) - 46 * Math.sin(Math.PI * hop);
  personS(ctx, mix(x - 190, x - 22, s2(hop)), py, 236, { ...CAST.you, t, ph: hop * 0.5, amp: Math.sin(Math.PI * hop), nod: mix(0.1, 0.9, s2(lin(s.w('toward'), s.w('much'), t))), turn: 0.7, l: 0.2, r: 1 });
  type(ctx, 'SUPERINTELLIGENCE', 92, 292, { size: 122, color: P.c0, a: at(t, s.w('superintelligence') - 0.1, 0.4, s2) * (1 - lin(s.b - 0.5, s.b - 0.28, t)) }); // gone before the flight cuts into it
}
function oneStep(ctx, t, s) {
  const out = q4(lin(s.w('toward') - 0.1, s.w('bigger') + 0.35, t));
  const near = 2.15 * (1 + 0.035 * (t - s.a)); // it never stands quite still
  const zoom = Math.exp(mix(Math.log(near), 0, out));
  // from the foot of the steps up to the ring
  scaled(ctx, mix(860 - 540 * near, 0, out), mix(640 - 830 * near, 0, out), zoom, (c) => tower(c, t, s));
}
const pastToTower = (next) => ({
  k: 'fn', lead: 0.5, dur: 1.3,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const v = q4(u);
    wander(ctx, v, (c) => beyond(c, t, s), (c) => {
      c.beginPath();
      c.rect(-20, -200, W + 200, 1500);
      c.clip();
      oneStep(c, t, next.s);
    }, [1960, 0]);
    const seam = 1960 * (1 - v) - 20; // the tables end in the dark, and the dark is the kitchen
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.02, v) * (1 - lin(0.98, 1, v));
    for (const side of [-1, 1]) form(ctx, plank(side < 0 ? seam - 420 : seam - 2, -120, 422, 1400), null, sh(seam, 0, seam + side * 420, 0, '#04061c', 1, 1.2));
    ctx.restore();
    return undefined;
  },
});

// ── 4.24 to 4.26: a place for every pair of hands ──
const ROUND = { x: 960, y: 480, r: 392 };
const LIGHT = [960, 300];
const roomBelow = () => memo('room below the round table', () => plate(W + 200, 1280, (x, y) => 0.95 - Math.hypot((x - 1060) / 1150, (y - 580) / 760) ** 1.3, [[0, '#070824'], [0.4, '#1d1850'], [0.75, '#4b3472'], [1, '#8a5a78']], { grain: 0.3 }));
const sleeveOf = (a, b, c, d) => matter(a, b, c, d);
/** Who comes: skin, sleeve, what sticks to the hands, what they put down */
const GUESTS = [
  { hand: palmOf('#c99474', '#ffe0bc', '#744a4a', sleeveOf('#e6ddd2', '#ffffff', '#8f8abf', '#ffffff')), flour: true, tool: 'pin' },
  { hand: palmOf('#7a4a34', '#e8ac74', '#3a2030', sleeveOf('#2f4a8c', '#a9c8f0', '#111d52', '#e6f2ff')), ink: true, tool: 'pen' },
  { hand: palmOf('#c98a3a', '#ffe19a', '#5e3346', sleeveOf('#94466e', '#f2b4cc', '#40184a', '#ffe0ec')), tool: 'hammer' }, // working gloves
  { hand: palmOf('#a06a4a', '#f3c08c', '#4e2c32', sleeveOf('#3f7a74', '#bfeedc', '#143a4e', '#ecfff6')), oil: true, tool: 'wrench' },
  { hand: palmOf('#e0b090', '#fff0d8', '#8a5f66', sleeveOf('#8a5fa6', '#e8c8f0', '#38246a', '#ffe9ff')), tool: 'scissors' },
  { hand: palmOf('#5e3a2c', '#cf9566', '#2a1826', sleeveOf('#6d8a58', '#dcf0b4', '#24405a', '#f6ffe0')), tool: 'brush' },
];
const IRONY = matter('#8f96c8', '#ffffff', '#3a4080', '#ffffff');
const TOOLS = {
  pin(c) { for (const side of [-1, 1]) part(c, capsule([side * 58, 0], [side * 86, 0], 7), WOOD.dark, [0, -500]); part(c, plank(-60, -19, 120, 38, 10), WOOD.warm, [0, -500], { edge: 0.1 }); },
  pen(c) { part(c, plank(-64, -10, 96, 20, 9), matter('#28357e', '#93a6f0', '#0d1246', '#e6ecff'), [0, -500], { edge: 0.12 }); part(c, plank(18, -11, 8, 22), GOLD, [0, -500]); part(c, [[32, -9], [68, 0], [32, 9]], GOLD, [0, -500]); },
  hammer(c) { part(c, plank(-80, -8, 130, 16, 6), WOOD.warm, [0, -500], { edge: 0.12 }); part(c, even([[40, -34, 1], [66, -34, 1], [68, 30, 1], [40, 34, 1]], 40), IRONY, [0, -500], { edge: 0.12 }); },
  wrench(c) { part(c, plank(-56, -10, 112, 20, 8), IRONY, [0, -500], { edge: 0.12 }); for (const side of [-1, 1]) { part(c, oval([side * 64, 0], 24), IRONY, [0, -500], { edge: 0.1 }); form(c, put(plank(4, -9, 30, 18), [side * 64, 0], side > 0 ? 0.3 : Math.PI + 0.3), '#5a3f70'); } },
  scissors(c) { for (const side of [-1, 1]) { part(c, [[-14, side * 4], [78, side * 9], [80, side * 5], [-12, -side * 8]], IRONY, [0, -500], { edge: 0.12 }); part(c, oval([-44, side * 21], 27, 19, side * 0.3), GOLD, [0, -500]); form(c, oval([-44, side * 21], 15, 10, side * 0.3), '#6a4a74'); } },
  brush(c) { part(c, plank(-84, -7, 90, 14, 6), WOOD.warm, [0, -500], { edge: 0.12 }); part(c, plank(4, -21, 26, 42, 3), IRONY, [0, -500]); part(c, even([[30, -20, 1], [70, -16], [80, 0], [70, 16], [30, 20, 1]], 40), matter('#3f8f9c', '#c4f4f0', '#174a68', '#ffffff'), [0, -500]); },
};
const seatAngle = (i) => Math.PI / 2 + ((i + 1) / 7) * 2 * Math.PI; // the seat before us stays free
const CHINA = matter('#eadfd6', '#ffffff', '#9a86b4', '#ffffff');
function plateTop(ctx, [x, y], r, high = 0) {
  form(ctx, oval([x + 8 + 50 * high, y + 12 + 80 * high], r * 1.02), 'rgba(30,18,60,.42)');
  part(ctx, oval([x, y - 40 * high], r * (1 + 0.3 * high), undefined, 0, 70), CHINA, LIGHT, { edge: 0.05 });
  part(ctx, oval([x, y - 40 * high], r * 0.66 * (1 + 0.3 * high), undefined, 0, 60), CHINA, [2 * x - LIGHT[0], 2 * y - LIGHT[1]], { edge: 0.05, wrap: 0.3 });
}
function roundTable(ctx, t, s, { hands = true } = {}) {
  ctx.drawImage(roomBelow(), -100, -100);
  const { x, y, r } = ROUND;
  form(ctx, oval([x + 26, y + 46], r * 1.05, undefined, 0, 90), 'rgba(6,6,32,.6)');
  part(ctx, oval([x, y], r, undefined, 0, 110), LINEN.dusk, [960, -300], { edge: 0.02, wrap: 0.6, dark: 0.5 });
  halo(ctx, x, y - 40, 520, P.g1, 0.5, { grain: 0.3 });
  for (let i = 0; i < 28; i++) form(ctx, put([[r * 0.955, -1.5], [r * 0.985, -1.5], [r * 0.985, 1.5], [r * 0.955, 1.5]], [x, y], (i / 28) * 2 * Math.PI), '#7a5a94'); // the seam of the cloth
  const [everybody, included] = [s.w('everybody'), s.w('every pair')];
  GUESTS.forEach((guest, i) => {
    const angle = seatAngle(i);
    const come = s2(lin(s.r('4.24') + 0.1 + i * 0.11, s.r('4.24') + 1 + i * 0.11, t));
    const down = s2(lin(everybody - 0.55 + i * 0.12, everybody - 0.05 + i * 0.12, t));
    const served = lin(included - 0.2 + i * 0.16, included + 0.12 + i * 0.16, t);
    const seat = towards([x, y], angle, r * 0.68);
    const aside = [Math.cos(angle + Math.PI / 2), Math.sin(angle + Math.PI / 2)];
    // the tool goes to the middle of the table
    const from = towards([x, y], angle, mix(r * 2.9, r * 0.8, come));
    const rest = towards([x, y], angle, r * 0.27);
    const tool = [mix(from[0], rest[0], down), mix(from[1], rest[1], down)];
    if (hands || down >= 1) scaled(ctx, ...tool, 1.12, (c) => {
      form(c, oval([5, 9], 78, 15), 'rgba(30,18,60,.3)');
      TOOLS[guest.tool](c);
    }, angle + (down < 1 ? mix(1.2, 0, down) : 0));
    if (served > 0) {
      ctx.save();
      ctx.globalAlpha *= lin(0, 0.35, served);
      plateTop(ctx, seat, 64, (1 - served) ** 2);
      ctx.restore();
    }
    if (!hands || come <= 0) return;
    const back = mix(0, r * 0.2, s2(lin(0.3, 1, served)));
    const reach = mix(mix(r * 3, r * 0.96, come), r * 0.6, Math.sin(Math.PI * Math.min(1, down * 0.999))) + back * 0.4 + 7 * Math.sin(t * 2.1 + i * 1.7); // nobody holds quite still
    for (const side of [-1, 1]) {
      const apart = side * mix(62, 100, served);
      const wrist = [x + Math.cos(angle) * (reach + 30) + aside[0] * apart, y + Math.sin(angle) * (reach + 30) + aside[1] * apart];
      handT(ctx, ...wrist, 0.86, { who: guest.hand, pose: side > 0 ? blendTop('grab', 'rest', s2(lin(0.8, 1, down))) : 'rest', angle: angle + Math.PI - side * 0.16, mirror: side > 0, lamp: LIGHT, arm: 1080, armR: [36, 104] }); // long enough to leave the picture at its corners
      stain(ctx, guest, wrist, angle + Math.PI, i * 2 + side);
    }
  });
}
/** Flour, ink and oil on the backs of the hands */
function stain(ctx, { flour, ink, oil }, [x, y], angle, seed) {
  const colour = flour ? 'rgba(255,252,240,.8)' : ink ? 'rgba(24,34,120,.85)' : oil ? 'rgba(22,18,44,.8)' : null;
  if (!colour) return;
  const random = prng(300 + seed);
  for (let i = 0; i < (flour ? 26 : 6); i++) {
    const [along, across] = [20 + 90 * random(), 52 * (random() - 0.5)];
    form(ctx, oval(put([[along, across]], [x, y], angle)[0], (flour ? 2 : 5) + 4 * random(), undefined, 0, 10), colour);
  }
}
const FREE = towards([ROUND.x, ROUND.y], Math.PI / 2, ROUND.r * 0.68);
/** 4.24 to 4.26 in one picture: the look goes down to the free place, then your card stands there */
function everyHand(ctx, t, s, { card: shown = true } = {}) {
  const near = q4(lin(s.r('4.25') - 0.45, s.r('4.25') + 0.5, t));
  const zoom = mix(1, 1.62, near);
  const [fx, fy] = FREE;
  scaled(ctx, mix(0, 960 - fx * 1.62, near), mix(0, 520 - fy * 1.62, near), zoom, (c) => {
    roundTable(c, t, s);
    const spot = at(t, s.r('4.25') - 0.1, 0.5, s2);
    if (spot > 0) {
      form(c, plank(-200, -200, 2400, 1600), null, (q) => { // everything but the free place goes dark
        q.globalAlpha *= 0.58 * spot;
        q.beginPath();
        q.rect(-200, -200, 2400, 1600);
        q.moveTo(fx + 172, fy);
        q.arc(fx, fy, 172, 0, 2 * Math.PI, true);
        q.fillStyle = '#0a0a30';
        q.fill('evenodd');
      });
      halo(c, fx, fy, 250, P.g1, 0.55 * spot, { grain: 0.3 });
    }
    const [bring, turn] = [s.w('subscribe') - 1.25, s.w('subscribe') - 0.12];
    const come = s2(lin(bring, bring + 0.7, t));
    if (come <= 0) return;
    const away = s2(lin(turn + 0.35, turn + 0.95, t));
    const card = [mix(fx + 560, fx, come), mix(fy + 440, fy, come)]; // from outside the picture
    const over = lin(turn, turn + 0.34, t);
    if (shown) {
      const face = Math.cos(Math.PI * s2(over));
      c.save();
      c.translate(...card);
      c.scale(1, Math.max(0.04, Math.abs(face)));
      flatCard(c, 0, -20 * Math.sin(Math.PI * over), 292, 116, '', face < 0 ? 'SUBSCRIBE' : 'YOU, TOO?', { size: 62 });
      c.restore();
    }
    if (away < 1) handT(c, card[0] + 206 + 440 * away, card[1] + 118 + 440 * away, 0.86, { who: YOURS, pose: blendTop('pinch', 'open', s2(lin(0.05, 0.6, over))), angle: -2.45, lamp: LIGHT, arm: 820, armR: [38, 100] });
  });
}
/** The ring behind the last door comes down and is the table everybody sits at */
const ringToTable = () => ({
  k: 'fn', lead: 0.5, dur: 1.3,
  fn(ctx, u, before, after, t) {
    flight(ctx, u, before, after, {
      a: RING, b: [ROUND.x, ROUND.y, ROUND.r], m: [960, 510, 440],
      carrier(c, [x, y, r], v) {
        const share = s2(lin(0.4, 0.66, v));
        if (share >= 1) return;
        const [there, on] = [lin(0.02, 0.2, v), 1 - 0.4 * share];
        halo(c, x, y, r * 2.5, P.c2, 0.55 * on * there, { grain: 0.25 });
        ghost(c, there, (q) => platter(q, x, y, r, { rings: 4, turn: t * 0.25, on, glow: 0 }));
        ghost(c, share, (q) => part(q, oval([x, y], r * 1.13, undefined, 0, 110), LINEN.dusk, [960, -300], { edge: 0.02, wrap: 0.6, dark: 0.5 }));
      },
    });
  },
});

// ── 4.27, 4.28: how these pictures are made ──
const GREY = '#6b6a84';
const FLAT = { shell: flatMatter('#a5a3b4'), joint: flatMatter('#565570') };
const makingLamp = [330, 260];
/** The picture on the sheet: first flat, then with light. 1920 × 1080 */
function figure(c, look) {
  if (look === 'flat') form(c, plank(0, 0, W, 1080), GREY);
  else {
    form(c, plank(0, 0, W, 1080), '#2a2668', sh(100, 100, 1500, 900, '#d98a55', 0.85, 1.2), sh(1800, 1080, 700, 300, '#0d0f3a', 0.85));
    halo(c, 420, 300, 700, P.g1, 0.6, { grain: 0.4 });
    form(c, even([[1010, 1080, 1], [1180, 640], [1420, 520], [1720, 700], [1900, 1080, 1]], 60), null, sh(1000, 900, 1700, 700, '#070a2c', 0.75));
  }
  robotF(c, 900, 2240, 2060, {
    who: look === 'flat' ? FLAT : SHELL.flame, lamp: makingLamp, turn: -0.55, eye: look === 'flat' ? 0 : 1, mind: look === 'flat' ? 0 : 1, light: { edge: 0.05, wrap: 0.4 },
    right: { to: [215, -905], pose: 'reach', bend: 1 },
  });
}
const grownAt = (t, s) => lin(s.r('4.27') + 0.35, s.w('made') + 0.35, t);
function making(ctx, t, s) {
  groundLight(ctx, 'made of grain', [0, 0, W, 1080], grownAt(t, s), figure);
  shaker(ctx, t, s);
}
/** The mill upright over the sheet, crank on top, as in 10.35: it goes across the picture once and grinds down on it */
function shaker(ctx, t, s) {
  const over = lin(s.a - 0.2, s.w('made') + 0.6, t);
  const x = mix(330, 1590, mix(over, s2(over), 0.5)) + 40 * Math.sin((t - s.a) * 6.4);
  const { mouth } = pepperMill(ctx, x, 318 + osc(t, 5, 2), 290, { angle: 0.12 * Math.cos((t - s.a) * 6.4), turn: t * 11, lamp: [200, 420] });
  falling(ctx, mouth, 760, (px) => 480 + 0.24 * Math.abs(px - 900) + 300 * ((px * 7.3) % 1), t, { on: lin(s.a + 0.15, s.a + 0.4, t) * (1 - lin(s.w('made') + 0.35, s.w('made') + 0.6, t)), count: 380, size: 4.4 });
}
const wall = () => memo('wall with the note', () => plate(W * 2 + 200, 1280, (x, y) => 0.92 - Math.hypot((x - 900) / 2100, (y - 380) / 900) ** 1.2, [[0, '#0c0c34'], [0.4, '#2a2062'], [0.75, '#59427e'], [1, '#93687e']], { grain: 0.28 }));
const POSTER = [104, 96, 0.36];
function soon(ctx, t, s, { grown = 1 } = {}) {
  ctx.drawImage(wall(), -100, -100);
  halo(ctx, 760, 420, 900, P.g2, 0.34, { grain: 0.4 });
  poster(ctx, ...POSTER, grown);
  const table = 792;
  part(ctx, plank(-120, table, W + 240, 40, 4), WOOD.warm, [700, -400], { edge: 0.05, deep: 260 });
  form(ctx, plank(-120, table + 40, W + 240, 400), '#1c1748', sh(800, table + 30, 800, table + 170, '#54396e', 0.8));
  // you lay your hand on the crank and try it: a little there, a little back
  const reach = s2(lin(s.r('4.28') + 0.15, s.w('knowledge') + 0.1, t));
  const angle = 0.55 * Math.sin(3.4 * Math.max(0, t - s.w('knowledge') - 0.1)) + 0.2;
  const [mill, you, tall] = [1050, 1300, 600];
  pool(ctx, mill + 90, table + 8, 230, 18, 0.6);
  pool(ctx, you + 60, table + 8, 130, 12, 0.6);
  personS(ctx, you, table + 8, tall, { ...CAST.you, t, flip: true, arms: 'none', turn: 0.8, nod: 0.1, l: 0.3, r: 1 });
  const { grip } = pepperMill(ctx, mill, table + 4, 480, { turn: angle, lamp: [300, -300] });
  const shoulder = [you + 6, table - 0.752 * tall];
  const hand = [mix(you - 26, grip[0] + 8, reach), mix(table - 0.45 * tall, grip[1] + 2, reach)];
  const bow = elbow(shoulder, hand, 92, 88, -1);
  part(ctx, oval(hand, 17, 14, 0.3), YOURS.shell ?? matter('#b67d57', '#f8ca97', '#68402f'), [300, -300], { edge: 0.12 });
  part(ctx, limb([shoulder, bow, along(bow, hand, 0.88)], [27, 25, 18], 40), matter('#eca426', '#ffe89c', '#874713', '#fff3c4'), [300, -300], { edge: 0.08 });
  type(ctx, 'SOON', 1600, 330, { size: 178, align: 'center', color: P.cream, a: at(t, s.w('soon') - 0.12, 0.3, s2) });
}
/** The finished picture hangs on the wall. x, y = its upper left corner, size against the full picture */
function poster(ctx, x, y, size, grown) {
  scaled(ctx, x, y, size, (c) => {
    form(c, plank(6, 16, W + 56, 1136, 10), 'rgba(6,6,34,.5)');
    c.save();
    c.beginPath();
    c.rect(0, 0, W, 1080);
    c.clip();
    groundLight(c, 'made of grain', [0, 0, W, 1080], grown, figure);
    c.restore();
    part(c, [[-28, -28], [W + 28, -28], [W + 28, 1108], [-28, 1108], [-28, -28], [0, 0], [0, 1080], [W, 1080], [W, 0], [0, 0]], matter('#e9ddcb', '#fffaf0', '#a99cc6', '#ffffff'), [300, -800], { edge: 0.01 });
  });
}
/** The look steps back: the picture hangs on a wall, the mill turns over and stands beside you */
const makingToSoon = (next) => ({
  k: 'fn', lead: 0.55, dur: 0.95,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const v = q4(u);
    // where the big picture lies against the wall
    const k = Math.exp(mix(Math.log(1 / POSTER[2]), 0, v));
    const at0 = [mix(-POSTER[0] / POSTER[2], 0, v), mix(-POSTER[1] / POSTER[2], 0, v)];
    scaled(ctx, at0[0], at0[1], k, () => soon(ctx, t, next.s, { grown: mix(grownAt(t, s), 1, s2(lin(0, 0.6, u))) }));
    if (u < 0.6) scaled(ctx, 0, -1000 * lin(0, 0.6, u) ** 3, 1, (c) => shaker(c, t, s)); // the shaking mill leaves upwards
    return undefined;
  },
});

// ── 4.29: the note with the pin ──
const ALONG = 1990; // so far to the right of the mill, on the same wall
const PIN = [1010, 188, 34];
const NOTE = matter('#f0d9a8', '#fff8dc', '#a5789a', '#ffffff');
function note(ctx, t, s) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(-60, -120, W + 200, 1400);
  ctx.clip();
  ctx.drawImage(wall(), -100 - ALONG, -100);
  halo(ctx, 760, 460, 1000, P.g2, 0.4, { grain: 0.4 });
  ctx.restore();
  const start = s.w('waitlist');
  const come = xo(lin(start - 0.45, start + 0.1, t));
  const fixed = s.w('pinned') + 0.05;
  const swing = (t < fixed ? 0.03 * Math.sin(t * 5) : 0.028 * Math.exp(-1.2 * (t - fixed)) * Math.sin(7 * (t - fixed)) + 0.006 * Math.sin(t * 1.5)) - 0.035;
  const [px, py] = PIN;
  ctx.save();
  ctx.translate(px + 1500 * (1 - come), py);
  ctx.rotate(swing + 0.5 * (1 - come));
  const paper = even([[-560, -66, 1], [560, -66, 1], [566, 420], [548, 592, 1], [380, 606], [-300, 596], [-552, 604, 1], [-562, 300]], 140, 0.4);
  form(ctx, paper.map(([x, y]) => [x + 26, y + 34]), 'rgba(8,6,36,.5)');
  part(ctx, paper, NOTE, [-700, -500], { edge: 0.02, wrap: 0.6, dark: 0.35 });
  const lift = 26 * Math.sin(t * 1.9) + 9 * Math.sin(t * 4.3); // its corner curls up and stirs in the draught
  part(ctx, even([[566, 440 - lift * 0.6, 1], [548 - lift * 0.5, 592 - lift * 0.4, 1], [400 - lift, 604, 1], [470 - lift, 520 - lift]], 40, 0.4), matter('#c9a884', '#fff0cc', '#7a5a86', '#ffffff'), [900, 900], { edge: 0.1 });
  for (let y = 420; y < 580; y += 62) form(ctx, plank(-470, y, 940, 3), 'rgba(122,90,134,.35)');
  type(ctx, 'WAITLIST', 0, 268, { size: 250, align: 'center', color: '#1b1a4a', a: at(t, start - 0.02, 0.3, s2) });
  type(ctx, 'PINNED COMMENT', 0, 372, { size: 62, font: 'sans', weight: 700, sp: 7, align: 'center', color: '#8a4b2a', a: at(t, s.w('pinned') - 0.06, 0.3, s2) });
  ctx.restore();
  // your hand pushes the pin in
  const push = s2(lin(fixed - 0.5, fixed, t));
  const leaves = s2(lin(fixed + 0.25, fixed + 0.9, t));
  if (push > 0) {
    const deep = 46 * (1 - s2(lin(fixed - 0.16, fixed, t)));
    needle(ctx, px + deep, py - deep * 0.9, PIN[2]);
    if (leaves < 1) handS(ctx, px + 156 + deep + 700 * (1 - push) + 700 * leaves, py - 62 - deep - 300 * (1 - push) - 320 * leaves, 1.3, { who: YOURS, pose: 'point', angle: 0.42, flip: true, lamp: [500, 0], arm: 520, armR: [34, 58] });
  }
}
/** A pin seen from the front: only its round head and its shadow */
function needle(ctx, x, y, r) {
  form(ctx, capsule([x + r * 0.3, y + r * 0.5], [x + r * 2.3, y + r * 2.6], r * 0.3, r * 0.8), 'rgba(8,6,36,.32)');
  part(ctx, oval([x, y], r, undefined, 0, 60), matter(P.c3, P.c1, P.c5, '#ffffff'), [x - 500, y - 600], { edge: 0.1 });
  part(ctx, oval([x - r * 0.05, y - r * 0.05], r * 0.52, undefined, 0, 50), matter('#0a3a5c', '#1f7fa6', '#041a34', '#7fe0f2'), [x + 500, y + 600], { edge: 0.06 });
}
const alongTheWall = () => ({ k: 'fn', lead: 0.2, dur: 0.95, fn: (ctx, u, before, after) => wander(ctx, q4(u), before, after, [ALONG, 0]) });
/** SUBSCRIBE turns over, its back is the sheet with the flat grey form */
const cardToSheet = (next) => ({
  k: 'fn', lead: 0.36, dur: 0.9,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    everyHand(ctx, t, s, { card: false });
    const v = q4(u);
    const face = Math.cos(Math.PI * s2(lin(0, 0.72, u)));
    const [w, h] = [mix(292 * 1.62, W + 60, v), mix(116 * 1.62, 1140, v)];
    ctx.save();
    ctx.translate(960, mix(520, 540, v) - 60 * Math.sin(Math.PI * u));
    ctx.scale(1, Math.max(0.03, Math.abs(face)));
    if (face > 0) {
      ctx.scale(w / 292, h / 116);
      flatCard(ctx, 0, 0, 292, 116, '', 'SUBSCRIBE', { size: 62 });
    } else {
      form(ctx, plank(-w / 2 + 20, -h / 2 + 30, w, h), 'rgba(6,6,34,.4)');
      ctx.scale(w / (W + 60), h / 1140);
      ctx.translate(-960, -540);
      form(ctx, plank(-30, -30, W + 60, 1140), GREY);
      ctx.beginPath();
      ctx.rect(-30, -30, W + 60, 1140);
      ctx.clip();
      groundLight(ctx, 'made of grain', [0, 0, W, 1080], grownAt(t, next.s), figure);
    }
    ctx.restore();
    if (v > 0.6) scaled(ctx, 0, -500 * (1 - s2(lin(0.6, 1, v))), 1, (c) => shaker(c, t, next.s));
    return undefined;
  },
});
export { needle, note, pastToTower, PIN };
export default (T, onwards) => [
  { id: '4.23', draw: oneStep, out: ringToTable },
  { id: '4.24', draw: everyHand, out: cardToSheet },
  { id: '4.27', draw: making, out: makingToSoon },
  { id: '4.28', draw: soon, out: alongTheWall },
  { id: '4.29', draw: note, out: onwards },
];
