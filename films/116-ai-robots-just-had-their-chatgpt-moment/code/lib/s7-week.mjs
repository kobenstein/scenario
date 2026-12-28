// 7.12 to 7.14, one long picture: your last week as seven lunch boxes, the week before under it, and what was different jumps out.
import { bk, clamp, even, form, H, limb, lin, mix, osc, prng, q4, ring, s2, scaled, sh, spline, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { BOX, capsule, cup, drawer, FRONT, lunchbox, matter, oval, part, plank, put } from './signs.mjs';
import { INKED, puffs, shade, WOODS } from './s6.mjs';
import { wander } from './s4.mjs';
import { dyed, paper } from './s7.mjs';
import { emptyRoom, looseParts } from './s7-car.mjs';

const LAMP = [420, -420];
const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const PITCH = 262;
const BOXW = 220;
const FIRST = 960 - 3 * PITCH;
const SHELF = 560; // the bench on which your last week stands
const BELOW = 930; // and the board of the week before
const BURST = { 0: 'leak', 1: 'jam', 3: 'crack', 4: 'different' };
const CALM = [2, 5];
const burstAt = (i, s) => s.w(BURST[i]) - (i === 4 ? 0.2 : 0.05);

// ── the look: at the end it goes to Saturday and Sunday ──
const END = { size: 340 / BOXW, sat: [640, 620], sun: [1280, 620] };
const goEnd = (t, s) => s2(lin(s.w('different') + 0.26, s.w('different') + 0.76, t));
/** The middle of a box in the picture is .5 of its width above its foot */
function lookAt(t, s) {
  const go = goEnd(t, s);
  const size = END.size ** go;
  const from = [FIRST + 5 * PITCH, SHELF - 0.5 * BOXW];
  const share = go === 0 ? 0 : (size - 1) / (END.size - 1);
  return { size, x: mix(from[0], END.sat[0], share) - from[0] * size, y: mix(from[1], END.sat[1], share) - from[1] * size, share };
}
/** Sunday trembles itself away from Saturday */
const spotX = (i, share) => FIRST + i * PITCH + (i === 6 ? ((END.sun[0] - END.sat[0]) / END.size - PITCH) * share : 0);

// ── what comes out ──
const WATER = matter('#4f8fdc', '#d6efff', '#2a4fa6', '#ffffff');
function water(c, since, t) { // in units of the box, origin at its rim
  if (since <= 0) return;
  const push = clamp(since * 5) * (1 + 0.5 * ring(since, 2.4, 3));
  const swell = Array.from({ length: 9 }, (_, i) => { const x = -44 + i * 11; return [x, 10 - push * (30 + 5 * osc(t, 1.3, i * 0.31)) * Math.sin(Math.PI * (0.12 + 0.76 * (i / 8)))]; });
  part(c, spline(swell, 8).concat([[44, 14], [-44, 14]]), WATER, [-60, -120], { edge: 0.06 });
  for (let i = 0; i < 9; i++) { // drops that jump off
    const u = (since * 1.3 + i * 0.37) % 1;
    const side = ((i * 0.618) % 1) * 2 - 1;
    form(c, oval([side * 66 * u, -16 - 150 * u * (1 - u) + 60 * u * u], 3 - u, 4 - u), '#5d9fe6');
  }
}
/** One sheet of water runs down the front of the box, and its longest tongues over the edge of the bench */
const stream = (c, since, t) => {
  const run = 1 - Math.exp(-1.9 * since);
  if (run <= 0.02) return;
  for (const [i, [x, long, r]] of [[-39, 34, 4.4], [-27, 98, 5.4], [-13, 26, 4.2], [0, 24, 5], [13, 30, 4.4], [26, 126, 6], [39, 44, 4.4]].entries()) {
    const end = -56 + long * run + 1.4 * osc(t, 1.1, i * 0.3);
    part(c, limb(spline([[x, -58], [x + 0.8 * osc(t, 0.8, i), (end - 58) / 2], [x, end]], 16), [r * 1.6, r * 0.74, r * 0.6, r]), WATER, [-60, -120], { edge: 0.1 });
  }
  part(c, even([[-46, -60, 1], [46, -60, 1], [46, -50], [20, -44], [-4, -47], [-30, -43], [-46, -50]], 60, 0.5), WATER, [-60, -120], { edge: 0.03 });
};
const jammed = (c, since) => {
  const push = 1 - Math.exp(-9 * since);
  const shake = 0.05 * ring(since, 7, 2.6);
  scaled(c, 4, -12 * push, 1, (q) => drawer(q, 0, 0, 74, { out: 0.42, skew: 0.13, light: FRONT.day, frame: false, lamp: [-60, -140], inside: (w) => part(w, put(plank(-34, -20, 62, 7, 3), [4, 4], -0.35), dyed('#c98a54'), [-60, -140]) }), 0.24 * push + shake);
};
const CRACK = [[-4, -88], [5, -74], [-7, -61], [6, -47], [-5, -33], [8, -19], [-2, -8], [3, 1]];
const flamingo = (c, since, t) => {
  const up = bk(clamp(since * 3.2));
  const pink = dyed('#e8908c');
  const sway = 4 * osc(t, 0.9, 0);
  const neck = spline([[-6, 8], [-20, -26 * up], [6 + sway * 0.4, -58 * up], [-10 + sway, -92 * up], [10 + sway, -112 * up], [25 + sway, -99 * up]], 40);
  part(c, limb(neck, [10, 6.4, 5.4, 5.2, 6, 7]), pink, [-60, -160], { edge: 0.1 });
  const [hx, hy] = neck.at(-1);
  part(c, oval([hx, hy], 10.5, 9), pink, [-60, -160], { edge: 0.1 });
  part(c, even([[hx + 7, hy - 5, 1], [hx + 20, hy + 2], [hx + 21, hy + 14, 1], [hx + 13, hy + 9], [hx + 4, hy + 7, 1]], 30, 0.5), INKED, [-60, -160], { edge: 0.1 });
  form(c, oval([hx + 2, hy - 2], 1.7), '#171a4c');
};
const INSIDES = {
  0: (c, since, t) => water(c, since, t),
  1: (c, since) => jammed(c, since),
  3: (c, since) => { const k = bk(clamp(since * 4)); for (const side of [-1, 1]) scaled(c, side * 15 * k, 8 - 26 * k, 1, (q) => { q.beginPath(); q.save(); q.beginPath(); q.rect(side < 0 ? -80 : 0, -90, 80, 120); q.clip(); cup(q, -6, 0, 44, { coffee: 0, lamp: [-60, -140] }); q.restore(); }, side * 0.26 * k); },
  4: (c, since, t) => flamingo(c, since, t),
};

// ── the words, on little flags that jump out with it ──
const FLAGCLOTH = matter('#4a4796', '#8f89d4', '#2b2a68', '#ffffff');
function word(ctx, i, text, x, y, since, t, { size = 92, way = 1, pole = 230 } = {}) {
  if (since <= 0) return;
  const up = bk(clamp(since * 4.2));
  const top = y - pole * up;
  part(ctx, capsule([x, y], [x, top - 6], 5, 4), INKED, LAMP);
  const wide = widthOf(ctx, text, { size }) + 78;
  const out = s2(clamp((since - 0.03) * 5.5));
  if (out <= 0) return;
  const wave = (share) => 7 * share * Math.sin(share * 6 - t * 7 + i);
  const upper = Array.from({ length: 15 }, (_, k) => [x + way * wide * out * (k / 14), top + wave(k / 14)]);
  const cloth = upper.concat(upper.map(([px, py]) => [px, py + size * 1.2]).reverse());
  shade(ctx, put(cloth, [12, 18]), 0.2);
  part(ctx, cloth, FLAGCLOTH, LAMP, { edge: 0.03 });
  if (out > 0.6) type(ctx, text, way > 0 ? x + 38 : x - wide + 38, top + size * 0.92 + wave(0.5), { size, color: '#fff6de', a: lin(0.6, 0.95, out) });
}

/** One box of your last week. land = seconds since the parts fell into it */
function yours(ctx, i, x, t, s) {
  const since = i in BURST ? t - burstAt(i, s) : -1;
  // the lids stand open until the week before lies under them, then they shut one after another
  const shutAt = s.r('7.13') + 0.72 + i * 0.13;
  const shutting = s2(lin(shutAt - 0.09, shutAt + 0.02, t));
  let open = 0.62 * (1 - shutting) + 0.04 * ring(t - s.a - 0.05 * i, 3, 5) * (1 - shutting);
  if (since > 0) open = 0.8 * (1 - Math.exp(-16 * since)) + 0.05 * ring(since, 3, 4);
  const calm = CALM.includes(i);
  const clicked = t - shutAt;
  // what was not like the week before cannot keep still
  const nervous = calm || since > 0 ? 0 : lin(shutAt + 0.05, shutAt + 0.4, t) * (i === 6 ? 1.25 + 0.6 * goEnd(t, s) : 0.8 + 0.5 * lin((i in BURST ? burstAt(i, s) : 0) - 0.5, i in BURST ? burstAt(i, s) : 1, t));
  const angle = 0.022 * nervous * Math.sin(t * 31 + i * 2) + (since > 0 ? 0.03 * ring(since, 4, 5) : 0);
  const lift = 7 * nervous * Math.abs(Math.sin(t * 17 + i)) + (since > 0 ? 26 * Math.max(0, ring(since + 0.05, 2.2, 5)) : 0) + (calm && clicked > 0 ? 13 * Math.max(0, Math.sin(Math.PI * clamp(clicked / 0.22))) : 0);
  lunchbox(ctx, x, SHELF, BOXW, {
    lamp: LAMP, open: Math.max(0, open), angle, lift, squash: 0.14 * Math.exp(-16 * Math.max(0, clicked)) * (clicked > 0 ? 1 : 0), tag: DAYS[i],
    inside: since > 0 ? (c) => INSIDES[i](c, since, t) : null,
  });
  if (since <= 0) return;
  const size = BOXW / 100;
  if (i === 0) scaled(ctx, x, SHELF - lift, size, (c) => stream(c, since, t));
  if (i === 3) scaled(ctx, x, SHELF - lift, size, (c) => {
    const run = Math.max(2, Math.ceil(CRACK.length * clamp(since * 7)));
    form(c, limb(CRACK.slice(1, run).concat([CRACK[Math.min(run, CRACK.length - 1)]]), [2.8, 3.2, 1.6]), '#5a2f3c');
    for (const [a, b] of [[[6, -47], [21, -40]], [[-5, -33], [-20, -27]], [[8, -19], [20, -10]]]) if (since > 0.12) form(c, limb([a, b], [2, 0.5]), '#5a2f3c');
  }, angle);
}
/** The same day a week earlier: pale, and shut with the same click if nothing was different */
function earlier(ctx, i, t, s, y) {
  const shutAt = s.r('7.13') + 0.72 + i * 0.13;
  const clicked = t - shutAt;
  const calm = CALM.includes(i);
  const open = calm ? 0.62 * (1 - s2(lin(shutAt - 0.09, shutAt + 0.02, t))) : 0;
  lunchbox(ctx, FIRST + i * PITCH, y, BOXW, { light: BOX.cream, lamp: LAMP, open, tag: DAYS[i], lift: calm && clicked > 0 ? 13 * Math.max(0, Math.sin(Math.PI * clamp(clicked / 0.22))) : 0 });
}

function week(ctx, t, s) {
  paper(ctx, { key: 'your kitchen bench', light: (x, y) => 1.05 - 0.32 * Math.hypot((x - 800) / 1300, (y - 240) / 900) ** 1.4 });
  const { size, x: dx, y: dy, share } = lookAt(t, s);
  scaled(ctx, dx, dy, size, (c) => {
    // your kitchen: a window with the morning in it, and a shelf
    part(c, plank(640, -60, 640, 380, 8), WOODS.white, LAMP, { edge: 0.03 });
    form(c, plank(664, -60, 592, 356), '#c4cdf2', sh(0, 300, 0, 0, '#fff0d8', 0.95));
    form(c, spline([[664, 262], [800, 226], [960, 250], [1120, 214], [1256, 244]], 12).concat([[1256, 296], [664, 296]]), '#cfc4e6');
    for (const line of [plank(954, -60, 12, 356), plank(664, 110, 592, 10)]) form(c, line, '#efe8f3');
    form(c, [[700, 320], [1230, 320], [1010, SHELF], [360, SHELF]], null, sh(960, 320, 640, SHELF, '#fff3d6', 0.75));
    // the front of the bench, with what is written on it, goes down like a drawer. On its edge stands the week before
    const slide = q4(lin(s.r('7.13') - 0.25, s.r('7.13') + 0.4, t));
    const front = mix(SHELF + 30, BELOW, slide);
    if (slide > 0) {
      c.save();
      c.beginPath();
      c.rect(-300, SHELF + 28, W + 900, H);
      c.clip();
      form(c, plank(-300, SHELF + 28, W + 900, 420), '#e4d9ea', sh(0, SHELF + 28, 0, SHELF + 190, '#8f86c4', 0.75));
      DAYS.forEach((_, i) => earlier(c, i, t, s, front));
      c.restore();
    }
    part(c, plank(-300, front, W + 900, 26, 4), WOODS.pale, LAMP, { edge: 0.08, s: 900 });
    form(c, plank(-300, front + 26, W + 900, 700), '#8f86c4', sh(300, front, 1500, front + 460, '#e6d6e4', 0.8), sh(0, front + 26, 0, front + 80, '#5a5296', 0.45));
    if (slide < 1) {
      const text = 'YOUR LAST WEEK';
      const big = 168;
      const on = (word) => s2(lin(s.w(word) - 0.3, s.w(word) - 0.02, t));
      let at = 960 - widthOf(c, text, { size: big }) / 2;
      for (const [piece, a] of [['YOUR ', on('own')], ['LAST ', on('last')], ['WEEK', on('week')]]) {
        if (a > 0) for (const [k, colour] of [[6, '#5a5296'], [0, '#fff8ea']]) type(c, piece, at, front + 216 + k + 24 * (1 - a), { size: big, color: colour, a: a * (1 - slide) });
        at += widthOf(c, piece, { size: big });
      }
    }
    // your week, on its board
    shade(c, plank(FIRST - 130, SHELF - 6, 6 * PITCH + 300, 12), 0.12);
    part(c, plank(-300, SHELF, W + 900, 30, 4), WOODS.pale, LAMP, { edge: 0.08, s: 900 });
    for (let i = 0; i < 7; i++) yours(c, i, spotX(i, share), t, s);
    const flagged = [[0, 'LEAK', -84, { way: 1, pole: 260 }], [1, 'JAM', -70, { way: 1, pole: 260 }], [3, 'CRACK', 74, { way: -1, pole: 206 }], [4, 'DIFFERENT', 84, { way: -1, pole: 336 }]];
    for (const [i, text, off, how] of flagged) word(c, i, text, spotX(i, share) + off, SHELF - 150, t - burstAt(i, s), t, how);
    for (const i of [0, 1, 3, 4]) puffs(c, spotX(i, share), SHELF - 130, 70, t - burstAt(i, s), { colour: '#ffffff', a: 0.8, seed: 20 + i, long: 0.6 });
    if (t > burstAt(0, s) + 0.4) puddle(c, t - burstAt(0, s) - 0.4);
  });
}
function puddle(c, since) {
  const wide = 150 * (1 - Math.exp(-1.4 * since));
  const random = prng(5);
  const edge = Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * 2 * Math.PI; const r = 0.85 + 0.3 * random(); return [FIRST + 10 + Math.cos(a) * wide * r, SHELF + 14 + Math.sin(a) * 11 * r]; });
  part(c, spline(edge, 10, true), WATER, LAMP, { edge: 0.05 });
}

/** The look follows the parts down: they fall into the seven open boxes */
export const carToWeek = {
  k: 'fn', lead: 0.52, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return void before(ctx);
    if (u >= 1) return void after(ctx);
    wander(ctx, q4(lin(0, 0.86, u)), (c) => emptyRoom(c, t, s), (c) => {
      c.beginPath();
      c.rect(-20, 0, W + 40, H + 20);
      c.clip();
      after(c);
    }, [0, H]);
    looseParts(ctx, t, s, (i, spot) => {
      const box = i % 7;
      const fall = lin(0.12 + 0.02 * box + (i > 6 ? 0.08 : 0), 0.74 + 0.02 * box + (i > 6 ? 0.08 : 0), u);
      if (fall >= 1) return null;
      const k = fall * fall * (3 - 2 * fall);
      return { x: mix(spot.x, FIRST + box * PITCH, k), y: mix(spot.y, SHELF - 158, fall ** 1.7), size: spot.size * mix(1, 0.2, k), angle: spot.angle + 2.4 * k * (i % 2 ? 1 : -1), hang: 1 - lin(0, 0.12, fall) };
    });
  },
};

export default () => [{ id: '7.12', draw: week }];
