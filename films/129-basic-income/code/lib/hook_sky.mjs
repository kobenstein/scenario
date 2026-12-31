// The paycheck in the night sky: H.02 to H.04, everything hangs on it, and H.24, H.25, the three look for a ground underneath and find nothing.
import { art, clamp, form, glide, H, halo, lin, memo, mix, osc, P, personF, plate, prng, rgba, ring, s2, scaled, sh, soft, spring, W, xo } from '../../../../bausatz/index.mjs';
import { aiFigure, CHECK, crowd, hangingLand, paycheck, placed } from './signs.mjs';

export const checkSky = () => memo('129 check sky', () => art('129 check sky', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.1 + 0.62 * Math.exp(-((Math.hypot((x - 960) * 0.62, y - 230) / 520) ** 1.7)), [[0, '#060920'], [0.25, '#0b1140'], [0.55, '#1c2470'], [0.8, '#453a86'], [1, '#8a5a7c']], { grain: 0.28, seed: 11 }), 0, 0);
  const random = prng(12);
  for (let i = 0; i < 130; i++) {
    const [x, y, r] = [random() * W, random() * H, 0.7 + 1.3 * random()];
    form(c, (q) => q.arc(x, y, r, 0, 7), rgba(P.cream, 0.2 + 0.4 * random()));
  }
}));

// ── the country on its threads ──
const NEAR = [
  { kind: 'houses', x: 138, y: 612, w: 226, us: [0.03, 0.14], seed: 3, phase: 1 },
  { kind: 'home', x: 404, y: 800, w: 312, us: [0.17, 0.32], seed: 5, phase: 2, name: 'apartment' },
  { kind: 'block', x: 690, y: 660, w: 250, us: [0.32, 0.45], seed: 7, phase: 3 },
  { kind: 'car', x: 966, y: 812, w: 306, us: [0.43, 0.58], seed: 9, phase: 4, name: 'car' },
  { kind: 'shop', x: 1238, y: 634, w: 236, us: [0.59, 0.71], seed: 11, phase: 5 },
  { kind: 'doctor', x: 1526, y: 798, w: 312, us: [0.71, 0.87], seed: 13, phase: 6, name: 'doctor' },
  { kind: 'town', x: 1790, y: 600, w: 226, us: [0.87, 0.97], seed: 15, phase: 7 },
];
const FAR = Array.from({ length: 11 }, (_, i) => ({
  kind: ['town', 'houses', 'block', 'street', 'shop'][i % 5], x: 60 + i * 180 + 40 * Math.sin(i * 2.3), y: 520 + 46 * Math.sin(i * 1.7), w: 92 + 26 * Math.sin(i * 3.1), us: [clamp(0.02 + i * 0.09), clamp(0.055 + i * 0.09)], seed: 20 + (i % 4), haze: i % 2 ? 0.75 : 0.55, deep: 0.8, phase: i * 2.1,
}));
const YOU = { kind: 'you', x: 1244, y: 868, w: 124, us: [0.625, 0.655], seed: 17, phase: 9, on: null };

const REST = { x: 960, y: 22, w: 1716 };
const DROP_AT = 3.05;
/** The check as H.02 begins, for the way in */
export const firstCheck = (t, glow = 1) => paycheck({ ...REST, t, glow, den: 1.5 });

/** All moments of the shot, from the words */
const moments = (s) => ({ lose: s.w('lose'), job: s.w('job,'), find: s.w('find'), another: s.w('another one'), one: s.we('another one') });
function checks(t, s) {
  const M = moments(s);
  const torn = s2(lin(M.job - 0.08, M.job + 0.5, t));
  const rot = -0.075 * spring(t - M.job + 0.08, 0.9, 2.4) * (torn > 0 ? 1 : 0);
  const fall = Math.max(0, t - M.another - 0.2);
  // it hangs on its right corner and swings down round it
  const half = REST.w / 2;
  const old = paycheck({ x: REST.x + half - half * Math.cos(rot), y: REST.y - half * Math.sin(rot) + 1500 * fall * fall, w: REST.w, rot: rot - 0.35 * fall, t, den: 1.5 });
  const slide = xo(lin(M.find - 0.12, M.another + 0.2, t));
  const fresh = paycheck({ x: REST.x + 2100 * (1 - slide), y: REST.y + 26 * (1 - slide), w: REST.w, t: t + 3, den: 1.5 });
  return { M, old, fresh, slide, broke: torn > 0, fall };
}
/** The box for the amount on the check that is there at the end of the shot, as four points of the screen: the way into H.05 */
export function amountBox(t, s) {
  const { fresh } = checks(t, s);
  const [x, y, w, h] = CHECK.box;
  return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(([px, py]) => fresh.at(px / CHECK.w, py / CHECK.h));
}

/** What a way into this picture carries itself, so it is left out for that moment */
export const carried = { check: false };

export function checkShot(ctx, t, s) {
  const { M, old, fresh, slide, broke, fall } = checks(t, s);
  const [home, car, doctor] = [s.w('apartment'), s.w('car,'), s.w('doctor')];
  const WIDE = [960, 540, 0];
  const cam = glide(t, [[s.a, [960, 528, 0.02]], [home - 0.85, WIDE], [home + 0.05, [430, 690, 0.8]], [home + 0.55, [448, 700, 0.82]], [car + 0.05, [960, 742, 0.83]], [car + 0.75, [1000, 742, 0.83]], [doctor - 0.12, [1496, 706, 0.84]], [doctor + 0.5, [1500, 702, 0.85]], [M.lose + 0.25, WIDE], [s.b, WIDE]]);
  const zoom = Math.exp(cam[2]);
  ctx.save();
  const slow = 1 + 0.1 * (zoom - 1);
  ctx.drawImage(checkSky(), W / 2 - (W / 2 + (cam[0] - 960) * 0.1) * slow - 60, H / 2 - (H / 2 + (cam[1] - 540) * 0.1) * slow - 40, (W + 120) * slow, (H + 80) * slow);
  ctx.restore();
  scaled(ctx, W / 2 - cam[0] * zoom, H / 2 - cam[1] * zoom, zoom, (c) => {
    /** The upper end of a thread jumps to the new check as soon as that has come far enough */
    const caught = (x) => (slide > 0 ? s2(lin(0, 0.22, t - M.another + 0.02 - (1 - x / 1920) * 0.3)) : 0);
    const upper = (u, x) => {
      const a = broke ? old.at(u) : firstCheck(t).at(u);
      const v = caught(x);
      if (!v) return a;
      const b = fresh.at(u);
      return [mix(a[0], b[0], v), mix(a[1] - 900 * fall * fall, b[1], v)];
    };
    const C = { ...firstCheck(t), at: (u) => upper(u, REST.x + (u - 0.5) * REST.w) };
    const lower = (item) => {
      const late = t - DROP_AT - 0.0004 * Math.abs(item.x - 960) - 0.03 * (item.phase % 3);
      const arrive = -340 * (1 - spring(late, 0.85, 3.1)) * (late > 0 ? 1 : 1);
      const u = (item.us[0] + item.us[1]) / 2;
      const rest = REST.y + firstCheck(t).h;
      const sag = broke ? C.at(u)[1] - rest - 6 : 0;
      return arrive + Math.max(-20, sag) + 34 * ring(t - M.job - 0.05, 1.5, 2.4) + 26 * ring(t - M.another - 0.25, 1.7, 2.6);
    };
    // a second row of threads into the depth
    hangingLand(c, C, FAR, { t, sway: 0.7, thick: 2, drop: lower, den: 1 });
    if (carried.check) halo(c, REST.x, REST.y + 0.9 * firstCheck(t).h, REST.w * 0.62, P.amber, 0.42, { flat: 0.5 });
    else if (fall < 1) (broke ? old : firstCheck(t)).draw(c);
    if (slide > 0) fresh.draw(c);
    const word = { apartment: home, car, doctor };
    const lit = (item) => (item.name ? s2(lin(word[item.name] - 0.2, word[item.name] + 0.25, t)) * (1 - 0.75 * s2(lin(word[item.name] + 1.2, word[item.name] + 2, t))) : 0);
    const items = [...NEAR].sort((one, two) => one.y - two.y).map((item) => ({ ...item, lit: 1.3 * lit(item) }));
    hangingLand(c, C, items, { t, sway: 1.15, drop: lower, den: 2 });
    hangingLand(c, C, [{ ...YOU, on: (q) => personF(q, 0, 2, 350, { t, back: 1, nod: 0.8, l: 1, r: 1, away: 0.8, turn: -0.4 }) }], { t, sway: 1.5, drop: lower, den: 2 });
  });
  // a thread right in front of the lens
  const near = soft('129 near thread', 200, 1300, (q) => form(q, [[88, 0], [112, 0], [122, 1300], [94, 1300]], '#f2c65a', sh(120, 0, 92, 0, '#8a5422', 0.8)), 14);
  ctx.save();
  ctx.translate(1716 - (cam[0] - 960) * 1.6 + osc(t, 14, 2), -90);
  ctx.rotate(0.05);
  ctx.globalAlpha *= 0.75;
  ctx.drawImage(near, 0, 0, 200, 1300);
  ctx.restore();
}

// ── H.24, H.25 · nothing underneath ──
const HIGH = [...FAR.map((item) => ({ ...item, far: true })), ...NEAR.map(({ name, ...item }) => ({ ...item, y: item.y - 40 })).sort((one, two) => one.y - two.y), { ...YOU, x: 1250, y: 872 }];
/** Small people who live on the clods */
const lives = (seed, spots) => (q) => spots.forEach(([x, size], n) => personF(q, x, 2, size, { ...crowd(seed + n * 5), back: (seed + n) % 2, l: 1, r: 1, nod: -0.3 }));
const PEOPLE = { houses: [[-60, 88]], home: [[176, 92]], block: [[150, 88], [-176, 82]], car: [[-150, 96]], shop: [[-168, 92], [160, 86]], doctor: [[-186, 92]], town: [[120, 84]] };
/** The three who look for a ground: they stand on a clod of their own, far below all others, each with a torch. x in units of the clod (400 wide), look = where their light goes first, in radians from straight down */
const SEEKERS = [
  { who: 'claude', x: -128, flip: true, look: 0.85, phase: 0, on: 'smartest' },
  { who: 'chatgpt', x: 0, flip: false, look: -0.12, phase: 2.2, on: 'machines' },
  { who: 'gemini', x: 128, flip: false, look: -0.85, phase: 4.1, on: 'ever' },
];
const LOOKOUT = { kind: 'you', x: 960, y: 1600, w: 880, us: [0.262, 0.738], seed: 23, phase: 5, deep: 0.55 };
const HOLDS = { k0: 0.8, k1: 0.47 };
const skyCam = (t, s) => {
  const sink = s2(lin(s.a - 0.4, s.w('machines') + 0.35, t));
  const back = s2(lin(s.w('What') - 0.35, s.w('paycheck') + 0.1, t));
  const closer = 1 + 0.15 * lin(s.a + 0.6, s.w('What') - 0.2, t); // the search takes its time
  const k = mix(mix(HOLDS.k0, HOLDS.k1, sink) * closer, 0.93, back);
  return { k, x: 960 - 960 * k, y: 34 - 22 * k };
};
/** The check on the screen, for the way in */
export const highCheck = (t, s) => { const { k, x, y } = skyCam(t, s); const C = firstCheck(t); return [C.at(0, 0), C.at(1, 0), C.at(1, 1), C.at(0, 1)].map(([px, py]) => [x + px * k, y + py * k]); };
/** A cone of light that gets weaker and is gone before it reaches anything */
const beamArt = () => memo('129 seeker beam', () => plate(800, 860, (x, y) => {
  const [dx, dy] = [x - 400, y - 20];
  if (dy <= 0) return 0;
  const side = Math.abs(Math.atan2(dx, dy)) / 0.36;
  return side >= 1 ? 0 : 0.95 * (1 - side ** 2.2) * (1 - clamp(Math.hypot(dx, dy) / 820)) ** 0.85;
}, [[0, '#2aa7bd', 0], [0.5, '#4cc3d2', 0.38], [1, '#c6f6fb', 0.8]], { grain: 0.4, seed: 5 }));
export function abyssShot(ctx, t, s) {
  const { k, x, y } = skyCam(t, s);
  ctx.drawImage(abyss(), 0, 0);
  const snap = s.w('What') + 0.16;
  // a crumb of earth falls through the light and never lands
  const fall = t - s.w('and they');
  if (fall > 0 && fall < 1.6) {
    const [cx, cy] = [1236 + 40 * fall, 792 + 300 * fall * fall];
    placed(ctx, cx, cy, 1 - 0.35 * fall, 3.1 * fall, (c) => form(c, [[-15, -8], [-2, -14], [14, -6], [11, 9], [-6, 13]], '#8a6a7c', sh(-16, -14, 6, 6, '#c6f6fb', 0.9)));
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k);
  const C = firstCheck(t);
  let order = 0;
  const items = HIGH.map((item, i) => {
    if (item.far) return { ...item, cuts: i % 3 ? {} : { [i % 2]: snap + 0.12 * i } };
    if (item.kind === 'you') return item;
    const when = snap + 0.21 * [3, 0, 5, 1, 6, 2, 4][order];
    const cut = { [order % 2]: when };
    order++;
    return { ...item, cuts: cut, on: lives(order * 2, PEOPLE[item.kind]) };
  });
  const shiver = (item) => 9 * ring(t - snap - 0.2 * ((item.phase ?? 0) % 5), 1.6, 2.2);
  hangingLand(ctx, C, items.filter(({ far }) => far), { t, sway: 0.8, thick: 2, den: 1, drop: shiver });
  const torches = [];
  hangingLand(ctx, C, [{ ...LOOKOUT, cuts: { 0: snap + 0.05, 1: snap + 0.3 }, on: (q) => SEEKERS.forEach((it, i) => seeker(q, it, i, t, s, torches)) }], { t, sway: 0.7, thick: 5, den: 1.5, drop: () => 420 * s2(lin(snap - 0.5, snap + 0.6, t)) }); // when the threads snap, they are gone
  C.draw(ctx);
  hangingLand(ctx, C, items.filter(({ far }) => !far).map((item) => (item.kind === 'you' ? { ...item, on: (q) => personF(q, 0, 2, 350, { t, back: 1, nod: -0.8, l: 1, r: 1, away: 0.8, turn: 0.3 }) } : item)), { t, sway: 1.2, thick: 4, den: 1.5, drop: shiver });
  ctx.restore();
  torches.forEach((torch) => torchlight(ctx, torch));
}
/** One of the three on the clod: gets the torch out, leans over the edge, lets the light wander, and finds nothing. Reports to `torches` where the hand is on the screen and where the light goes. */
function seeker(c, it, i, t, s, torches) {
  const wakes = s.w(it.on);
  const on = lin(wakes - 0.06, wakes + 0.06, t);
  const search = s.w('sit');
  const [bends, fails] = [s2(lin(search - 0.2, search + 0.35, t)), s2(lin(s.w("can't") - 0.05, s.w("can't") + 0.4, t))];
  const wander = Math.sin((t - search) * 1.9 + it.phase) * lin(search - 0.4, search + 0.4, t) * (1 - 0.6 * fails);
  const shake = Math.sin((t - s.w("can't")) * 11 + i) * fails * (1 - s2(lin(s.w('way') + 0.1, s.w('way') + 0.7, t)));
  const side = it.flip ? -1 : 1;
  aiFigure(c, it.x, 2, 282, {
    who: it.who, t: t + i, flip: it.flip, arms: 'hold', raise: 0.28 * (1 - bends) + 0.08 * Math.abs(wander), sit: 0.42 * bends * (1 - 0.5 * fails), lean: 34 * bends * (1 - fails) + 8 * wander,
    turn: mix(0.35 + 0.35 * wander, 0.7 * shake - 0.5 * (1 - Math.abs(shake)) * (i === 1 ? 0 : 1), fails), nod: mix(-0.75 * bends, -0.35, fails), tilt: 0.1 * bends * (1 - fails) + (i - 1) * 0.1 * fails, talk: 0.6 * lin(wakes - 0.05, wakes + 0.1, t) * (1 - lin(wakes + 0.35, wakes + 0.6, t)), glow: 0.6, l: 0.5, r: 1,
    thing: (q) => torches.push({ place: q.getTransform(), on: on * (1 - 0.35 * fails), angle: mix(it.look * 0.5, it.look, bends) + side * -0.34 * wander }),
  });
}
/** A torch in a hand, and the cone of its light. place = the hand, as the transform of its drawing */
function torchlight(ctx, { place, on, angle }) {
  const here = ctx.getTransform().inverse().multiply(place);
  const size = Math.hypot(here.a, here.b); // px per unit of the figure
  ctx.save();
  ctx.translate(here.e, here.f);
  ctx.rotate(angle);
  if (on > 0) {
    const reach = 62 * size;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha *= on;
    ctx.drawImage(beamArt(), -400, reach - 34, 800, 860);
    ctx.restore();
    halo(ctx, 0, reach, 190 * size, P.c0, 0.9 * on);
  }
  ctx.scale(size, size);
  form(ctx, [[-17, -56], [17, -56], [17, 28], [30, 58], [-30, 58], [-17, 28]], '#39427a', sh(-22, 0, 4, 0, '#e6ecff', 0.8), sh(30, 0, 8, 0, '#0d1238', 0.8));
  form(ctx, [[-30, 58], [30, 58], [27, 68], [-27, 68]], on > 0.5 ? P.c0 : '#1d4f78');
  ctx.restore();
}
const abyss = () => memo('129 abyss', () => art('129 abyss', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.06 + 0.5 * Math.exp(-((Math.hypot((x - 960) * 0.5, y - 60) / 330) ** 1.6)), [[0, '#04061a'], [0.2, '#090e38'], [0.6, '#232872'], [1, '#6a4a86']], { grain: 0.28, seed: 121 }), 0, 0);
  const random = prng(33);
  for (let i = 0; i < 90; i++) {
    const [x, y, r] = [random() * W, random() * 620, 0.7 + 1.2 * random()];
    form(c, (q) => q.arc(x, y, r, 0, 7), rgba(P.cream, (0.2 + 0.35 * random()) * (1 - y / 700)));
  }
}));
