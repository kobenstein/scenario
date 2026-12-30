// Reading the clock, 1:11 to 1:33, rows 1.01 to 1.05.
import { bk, c3i, clamp, flatLook, form, H, halo, kf, limb, lin, mix, P, personS, q4, s2, scaled, type, W, withUnit, xo } from '../../../../bausatz/index.mjs';
import { seamless } from '../lib/a_seam.mjs';
import { cakeGlow, festiveTable, lightString, partyCake, partyWall } from '../lib/a_party.mjs';
import { bench, cuff, dentalMirror, deviceArm, echoScreen, FLOOR, gauge, heldCandle, hose, PEOPLE, placeOf, plate38, probe, sitter, studyRoom, TALL } from '../lib/a_bench.mjs';
import { fade } from '../lib/signs.mjs';
import { drop } from '../lib/a_blood.mjs';
import { dropOnPage, dropSize, towerOfBlood } from './s2a.mjs';
import { blueHour, firstStars, harbour, house, onStreet, pram, street, townSign } from '../lib/a_town.mjs';

// ── 1.01 ──
const ROW = 1.3; // every house stands this much further away than the one before
const LEFT_HOUSES = Array.from({ length: 9 }, (_, i) => 1.5 * ROW ** i);
const RIGHT_HOUSES = Array.from({ length: 9 }, (_, i) => 1.24 * ROW ** i);
/** Prams stand in rows across the street, from near to the top: [distance, side, kind, turn] */
const PRAMS = Array.from({ length: 15 }, (_, row) => [-0.58, 0.02, 0.6].slice(row % 2 ? 1 : 0).map((side, i) => [1.75 * 1.165 ** row, side + (row % 2 ? -0.3 : 0), row + i * 2, row * 1.7 + i])).flat();
/** Lamps behind the windows of the house on the left, one after the other */
export const windowsAt = (i, t, s) => lin(0.2 + 0.05 * i, 0.5 + 0.05 * i, lin(s.a - 0.4, s.a + 2, t));
/** Where the house on the left stands: middle of its foot and its width */
export const leftHouse = (i, t, s) => { const [x, y, k] = onStreet(LEFT_HOUSES[i] - climbAt(t, s), -1.72); return [x, y, 560 * k]; };
const climbAt = (t, s) => 0.24 * lin(s.a - 0.6, s.b + 0.6, t);
/** The street climbs into the sky. First the houses, then on "a thousand people" the lights go on in the prams, up to the stars */
export function hillStreet(ctx, t, s, { near = 0, lamps = 1, prams = 1, sign = 1 } = {}) {
  const climb = climbAt(t, s);
  const thousand = s.w('about a thousand');
  blueHour(ctx);
  firstStars(ctx, t, s2(lin(thousand, thousand + 1.6, t)) * 0.7 + 0.3);
  harbour(ctx, t);
  street(ctx, climb);
  for (let i = 8; i >= 0; i--) {
    const zr = RIGHT_HOUSES[i] - climb;
    const [rx, ry, rk] = onStreet(zr, 1.72);
    house(ctx, rx, ry, 560 * rk, i + 2, { lit: lamps, side: -1 });
    if (i < near) continue;
    house(ctx, ...leftHouse(i, t, s), i, { lit: lamps * windowsAt(i, t, s) });
  }
  if (sign > 0) townSign(ctx, 356, 1130 - 700 * (1 - sign), 870);
  for (let i = PRAMS.length - 1; i >= 0; i--) {
    const [z, side, kind, turn] = PRAMS[i];
    const [x, y, k] = onStreet(z - climb, side);
    const there = prams * xo(lin(thousand - 1.3 + 0.045 * i * 0.6, thousand - 0.8 + 0.045 * i * 0.6, t));
    if (there <= 0) continue;
    const on = lin(0, 0.16, t - thousand + 0.05 - 0.028 * i);
    pram(ctx, x, y - 30 * k * (1 - there), 250 * k * there, kind, { lit: on, rock: 0.02 * Math.sin(t * 2.1 + turn) });
  }
}

// ── 1.02, 1.03, 1.04 ──
const LINE = (t, s) => { // the camera drives along the bench, then draws back until the whole line of flames stands in the picture
  const [kidneys, gums, under, over] = [s.w('from their kidneys'), s.w('gums'), s.w('Some of'), s.w('Some read')];
  return {
    x: kf(t, [[s.a - 0.6, -330], [kidneys - 0.3, -190, s2], [gums - 0.1, 120, s2], [under - 0.25, 150, s2], [under + 0.9, 0, q4]]),
    zoom: kf(t, [[s.a - 0.6, 1.02], [gums, 1.08], [under - 0.25, 1.06], [under + 0.9, 0.715, q4], [over + 2, 0.76]]),
  };
};
const RAIL = 40; // height of the rail the devices hang from
/** Where a point of the body of sitter i lies: [across, up] in shares of the height */
const onBody = (i, across, up) => [placeOf(i) - 46 + across * TALL, FLOOR - up * TALL];
/** Thirty-eight-year-olds on one long bench. A device for every part of the body, then a candle in every pair of hands */
function longBench(ctx, t, s, { board = 1, line = 1, room = true, people = true, sunk = 0, burn = 1 } = {}) {
  const { x, zoom } = LINE(t, s);
  const [some, under, over] = [s.w('Some of'), s.w('under thirty'), s.w('over sixty')];
  const hold = s2(lin(some - 0.1, some + 0.6, t)); // the devices go, the candles come
  if (room) studyRoom(ctx, -x * 0.5, 1 - 0.75 * hold);
  if (!people) return { x, zoom, flames: [] };
  const foot = mix(FLOOR, 872, lin(1.02, 0.75, zoom));
  let wicks = []; // where the flames stand on the page, for the way out
  scaled(ctx, 960, foot + sunk, zoom, (c) => {
    c.translate(-x, -FLOOR);
    bench(c, -1900, 1900);
    if (sunk <= 0) form(c, (q) => q.rect(-1900, RAIL - 8, 3800, 15), '#7a5440', fade(0, RAIL + 8, 0, RAIL - 8, '#ffd9a0', 0.6));
    const flames = [];
    const seen = PEOPLE.map((_, i) => i).filter((i) => Math.abs(placeOf(i) - x) < 1150 / zoom);
    for (const i of seen) plate38(c, placeOf(i), 0.02 * Math.sin(t * 1.3 + i * 2));
    for (const i of seen) {
      sitter(c, i, t, { light: 1 - hold, nod: 0.35 * hold });
      const come = lin(0, 1, bk(lin(some - 0.05 + 0.05 * i, some + 0.45 + 0.05 * i, t)));
      if (come > 0) flames[i] = heldCandle(c, i, t, PEOPLE[i].age, { lit: burn * lin(0.6, 1, come), h: 470 * come });
    }
    if (hold < 1) {
      c.save();
      c.globalAlpha *= 1 - lin(0.72, 1, hold);
      devices(c, t, s, hold);
      c.restore();
    }
    if (flames.length) flameLine(c, t, s, flames, line);
    wicks = flames.map(([fx, fy]) => [960 + (fx - x) * zoom, foot + (fy - 44 - FLOOR) * zoom]);
  });
  sourceBoard(ctx, 900, 'DUNEDIN STUDY', 'PNAS 2015', board * xo(lin(over - 0.2, over + 0.4, t)));
  return { x, zoom, flames: wicks };
}
/** One device after the other comes down: cuff, sound head, little mirror */
function devices(c, t, s, gone) {
  const [kidneys, gums] = [s.w('from their kidneys') + 0.36, s.w('gums')];
  const up = (come) => (1 - come) * 620 + 900 * gone ** 1.5;
  const away = [[0, onBody(0, 0.2, 0.52), -1], [5, onBody(5, 0.16, 0.86), 1], [7, onBody(7, 0.02, 0.5), -1]]; // more of them further along the bench, already at work
  for (const [i, [px, py], bend] of away) {
    const dy = up(1);
    deviceArm(c, [placeOf(i) + 190 * bend, RAIL], [px, py - (dy - 0) - 60], bend);
    if (i === 5) eyeGlass(c, px + 26, py - dy);
    else gauge(c, px, py - dy - 20, 46, 0.4 + 0.2 * Math.sin(t * 1.4 + i));
  }
  // the cuff sits from the start, it pumps
  const pump = 0.5 + 0.5 * Math.sin((t - s.a) * 3.1);
  const [ax, ay] = onBody(1, 0.03, 0.53);
  const dy = up(1);
  if (gone < 0.5) cuff(c, ax, ay - dy * 0.0, t, pump * (1 - gone));
  hose(c, [[ax + 30, ay + 14 - dy], [ax + 96, ay + 62 - dy], [ax + 156, ay - 40 - dy], [ax + 150, ay - 176 - dy]], '#2a1d58');
  deviceArm(c, [placeOf(1) + 330, RAIL], [ax + 150, ay - 236 - dy], 1);
  gauge(c, ax + 150, ay - 214 - dy, 58, 0.18 + 0.6 * pump);
  // sound head at the kidneys, screen with what it hears
  const k = q4(lin(kidneys - 0.62, kidneys, t));
  const [kx, ky] = onBody(3, -0.105, 0.44);
  const ky2 = ky - up(k);
  const kx2 = kx - 190 * (1 - k);
  hose(c, [[kx2 - 86, ky2], [kx2 - 170, ky2 + 40], [kx2 - 190, ky2 - 130], [kx2 - 186, ky2 - 250]], '#2a1d58');
  deviceArm(c, [placeOf(3) - 330, RAIL], [kx2 - 90, ky2], -1);
  probe(c, kx2, ky2, t);
  deviceArm(c, [placeOf(3) + 60, RAIL], [kx2 - 176, ky2 - 350], 1, 7);
  echoScreen(c, kx2 - 176, ky2 - 306, 236, t, lin(0.8, 1, k));
  // little mirror at the gums
  const g = q4(lin(gums - 0.56, gums + 0.02, t));
  const [gx, gy] = onBody(4, 0.106, 0.662);
  const lift = up(g);
  const tip = [gx + 120 * (1 - g), gy - lift];
  dentalMirror(c, tip, [tip[0] + 150, tip[1] - 52], t);
  deviceArm(c, [placeOf(4) + 330, RAIL], [tip[0] + 154, tip[1] - 54], 1);
}
function eyeGlass(c, x, y) {
  const disc = (q) => q.ellipse(x, y, 12, 34, 0, 0, 7);
  form(c, disc, '#f3e2c0', fade(x - 12, 0, x + 12, 0, '#8a6a92', 0.6));
}
/** A small board on two cords that comes down from the top and names the study */
function sourceBoard(ctx, x, first, second, come) {
  if (come <= 0) return;
  const y = 118 - 220 * (1 - come);
  for (const dx of [-150, 150]) form(ctx, (c) => c.rect(x + dx - 1.5, -80, 3, y + 40), P.g3);
  const board = (c) => c.roundRect(x - 218, y - 44, 436, 104, 8);
  form(ctx, board, '#2a1d5c', fade(x + 218, 0, x - 60, 0, '#7a4f8c', 0.6));
  type(ctx, first, x, y - 2, { size: 30, font: 'sans', weight: 700, sp: 4, color: P.g1, align: 'center' });
  type(ctx, second, x, y + 40, { size: 28, font: 'sans', weight: 500, sp: 3, color: P.cream, align: 'center' });
}
/** The flames joined to a line that jumps up and down. Two ages are written at it: the youngest and the oldest body */
function flameLine(c, t, s, flames, strength = 1) {
  const [under, over] = [s.w('under thirty'), s.w('over sixty')];
  const go = s2(lin(under - 0.3, over + 0.35, t));
  const points = flames.filter(Boolean).map(([x, y]) => [x, y - 44]);
  if (go > 0 && strength > 0 && points.length > 2) {
    const shown = points.slice(0, Math.max(2, Math.ceil(go * points.length) + 1));
    const last = go * (points.length - 1);
    const i = Math.min(points.length - 2, Math.floor(last));
    const line = [...points.slice(0, i + 1), points[i].map((v, k) => mix(v, points[i + 1][k], last - i))];
    c.save();
    c.lineJoin = 'round';
    c.lineCap = 'round';
    for (const [colour, wide, alpha] of [['#e07a2c', 16, 0.32], [P.g3, 6, 0.9], [P.g0, 2.4, 1]]) {
      c.strokeStyle = colour;
      c.lineWidth = wide;
      c.globalAlpha = alpha * strength;
      c.beginPath();
      line.forEach((point) => c.lineTo(...point));
      c.stroke();
    }
    c.restore();
    if (shown.length < 2) return;
  }
  for (const [i, start] of [[1, under], [6, under + 0.16], [4, over]]) {
    if (!flames[i]) continue;
    const on = xo(lin(start - 0.08, start + 0.34, t));
    if (on <= 0) continue;
    const [x, y] = flames[i];
    halo(c, x, y - 40, 190 * on, P.g2, 0.5 * on, { grain: 0.4 });
    c.save();
    c.globalAlpha *= clamp(on * 1.4);
    type(c, String(PEOPLE[i].age), x, y - (i === 4 ? 116 : 104) - 24 * (on - 1), { size: 168, color: P.g0, align: 'center' });
    c.restore();
  }
}

// ── 1.05 ──
const CLOTH = 716; // upper edge of the table
const GUESTS = [[640, 1, false], [1280, 4, true]]; // where they sit, which of the people, looking left
const LIGHTS = Array.from({ length: 9 }, (_, i) => [-60 + i * 255, 60 + 74 * Math.sin((((i * 255 - 60) % 960) / 960) * Math.PI)]);
const partyPush = (t, s) => 1 + 0.06 * lin(s.a - 0.6, s.b + 0.6, t);
/** A dark shape changes from one way to hold its arms to another: the new one comes over the old one, then the old one goes. k = how far 0..1 */
function changing(c, k, [before, after], draw) {
  const layer = (arms, there) => {
    if (there <= 0) return;
    c.save();
    c.globalAlpha *= there;
    draw(arms);
    c.restore();
  };
  layer(before, Math.min(1, 2 - 2 * k));
  layer(after, Math.min(1, 2 * k));
}
/** Two of them at one table, one cake, both thirty-eight. Then the light of the candles shows what their bodies say */
function party(ctx, t, s, { wall = 1, table = 1, cakeIn = 1, guests = true, lamps = 1, shades = 1 } = {}) {
  const apart = s.w('a generation');
  const push = partyPush(t, s);
  const up = s2(lin(apart - 0.5, apart + 0.5, t));
  scaled(ctx, 960, 560, push, (c) => {
    c.translate(-960, -560);
    const flick = 1 + 0.012 * Math.sin(t * 9) + 0.012 * Math.sin(t * 5.7 + 1);
    c.save();
    c.globalAlpha *= wall;
    partyWall(c);
    if (shades > 0) {
      c.globalAlpha *= shades;
      const dark = flatLook('#2a1748');
      // they get up. On the left somebody leaps, on the right somebody walks bent over a cane
      const beat = Math.max(0, t - apart - 0.05) * 1.25;
      const leap = Math.abs(Math.sin(Math.PI * beat)) * lin(0, 0.3, beat);
      changing(c, lin(0, 0.3, up), ['desk', 'open'], (arms) => personS(c, 306, 716 - 20 * up - 130 * leap, 700 * flick * mix(1, 0.7, up), { t, look: dark, hair: 'bun', sit: 1 - up, arms, act: up * (0.4 + 0.6 * leap), amp: 1.1 * up, ph: 0.5 * beat - 0.25, bow: 0.14 * up, wind: up * leap, nod: 0.5 * up, flip: true }));
      const step = lin(apart + 0.1, s.b + 0.4, t) * 0.8;
      const [ox, oy, oh] = [1590 + 60 * step, 716 + 6 * up, 700 * flick * mix(1, 0.92, up)];
      changing(c, lin(0.25, 0.65, up), ['desk', 'pull'], (arms) => personS(c, ox, oy, oh, { t, look: dark, hair: 'curl', sit: 1 - up, bow: 0.62 * up, arms, nod: -0.5 * up, amp: 0.45 * up, ph: step }));
      if (up > 0.6) {
        const grow = s2(lin(0.6, 1, up));
        c.globalAlpha *= lin(0.6, 0.8, up);
        const [hx, hy] = [ox + 0.275 * oh, oy - 0.6 * oh];
        form(c, limb([[hx - 30, hy + 6], [hx - 4, hy - 8], [hx + 6, hy + 30], [hx + 14, hy + 30 + (oy - hy - 30) * grow]], [7, 7, 6, 5], 24), '#2a1748');
      }
    }
    c.restore();
    if (lamps !== null) lightString(c, t, LIGHTS, lamps);
    c.save();
    c.translate(0, 560 * (1 - table));
    if (cakeIn > 0) cakeGlow(c, 960, CLOTH + 22, 330, cakeIn); // behind the two, so that nobody looks washed out
    if (guests) for (const [x, i, flip] of GUESTS) guest(c, t, x, i, flip);
    festiveTable(c, CLOTH);
    if (cakeIn > 0) partyCake(c, 960, CLOTH + 22, 330, t, cakeIn);
    c.restore();
  });
}
function guest(c, t, x, i, flip) {
  const { look, hair } = PEOPLE[i];
  personS(c, x, 1010, 800, { t: t + i, sit: 1, look, hair, arms: 'desk', nod: 0.1, l: 0.05, r: 1, shade: 0.75, front: 0.5, flip });
}

const HUB = 3000; // px from the middle of the picture down to the axle of the wheel
const TURN = 0.8; // how far round the wheel the bench waits
/** The hill tips level. The room with the bench swings in on a huge wheel, in front of the street, until it lies level. Both stay whole, nobody shines through */
function hillToBench(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const go = q4(lin(0, 0.96, u));
  const big = 1 + 0.65 * Math.sin(Math.PI * go);
  const onWheel = (angle, draw) => {
    ctx.save();
    ctx.translate(960, 660 + HUB);
    ctx.rotate(angle);
    ctx.translate(0, -HUB);
    withUnit(big, () => {
      ctx.scale(big, big);
      ctx.translate(-960, -660);
      draw();
    });
    ctx.restore();
  };
  if (go < 0.98) onWheel(0.3 * go, () => before(ctx));
  onWheel(-TURN * (1 - go), () => {
    ctx.save();
    ctx.beginPath();
    ctx.rect(-60, -60, W + 120, H + 120);
    ctx.clip();
    after(ctx);
    ctx.restore();
    if (go < 0.98) form(ctx, (c) => c.rect(W + 56, -60, 34, H + 120), '#2a1d58', fade(W + 90, 0, W + 50, 0, '#c98a78', 0.7)); // where the wall ends
  });
}
/** The line of flames lets go of the candles and stays up as a string of lamps. The bench with its people sinks out of the picture, the table rises */
function flamesToLamps(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = { ...s, a: s.b, b: s.e('1.05') };
  const push = partyPush(t, next);
  longBench(ctx, t, s, { people: false });
  ctx.save();
  ctx.globalAlpha *= s2(lin(0.08, 0.55, u));
  party(ctx, t, next, { table: -1, cakeIn: 0, guests: false, lamps: null, shades: s2(lin(0.62, 1, u)) });
  ctx.restore();
  const sunk = 1000 * c3i(lin(0.02, 0.72, u));
  const { flames } = longBench(ctx, t, s, { room: false, sunk: Math.max(0.01, sunk), line: 1 - lin(0.02, 0.16, u), burn: 1 - s2(lin(0.06, 0.3, u)), board: 1 - s2(lin(0.16, 0.42, u)) });
  const table = q4(lin(0.3, 1, u));
  if (table > 0) party(ctx, t, next, { wall: 0, shades: 0, table: mix(-0.6, 1, table), cakeIn: bk(lin(0.6, 0.96, u)), lamps: null });
  ctx.save();
  ctx.globalAlpha *= lin(0, 0.16, u);
  scaled(ctx, 960, 560, push, (c) => lightString(c, t, flames.map(([x, y], i) => {
    const go = q4(lin(0.03 * Math.abs(i - 4), 0.84 + 0.03 * Math.abs(i - 4), u));
    return [mix((x - 960) / push, LIGHTS[i][0] - 960, go), mix((y - 570) / push, LIGHTS[i][1] - 560, go)];
  })));
  ctx.restore();
}

/** The feast goes dark. All the light of its candles runs together to one drop that hangs in the dark over a tube */
function lightToDrop(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const next = { ...s, a: s.r('2.01'), b: s.e('2.01'), w: (phrase, nth) => s.T.G(phrase, nth, s.r('2.01') - 1.5) };
  party(ctx, t, s, { lamps: 1 - s2(lin(0, 0.4, u)) });
  ctx.fillStyle = `rgba(4,16,31,${0.9 * s2(lin(0.05, 0.5, u))})`;
  ctx.fillRect(-100, -100, W + 200, H + 200);
  ctx.save();
  ctx.globalAlpha *= s2(lin(0.36, 0.82, u));
  towerOfBlood(ctx, t, next, { fallIn: false });
  ctx.restore();
  const go = q4(lin(0.06, 0.92, u));
  const small = s2(lin(0, 0.72, u));
  const [x, y] = dropOnPage(t, next);
  const [px, py] = [mix(960, x, go), mix(470, y, go) + 70 * Math.sin(Math.PI * go)];
  halo(ctx, px, py, mix(900, 180, small), P.g1, 0.9 * lin(0, 0.2, u) * (1 - lin(0.6, 1, u)), { grain: 0.4 });
  ctx.save();
  ctx.globalAlpha *= s2(lin(0.12, 0.36, u));
  drop(ctx, px, py, mix(150, 30, small) * dropSize(t, next), mix(0.7, 1.15, small));
  ctx.restore();
}

export default () => [
  { id: '1.01', draw: (ctx, t, s) => hillStreet(ctx, t, s), out: { k: 'fn', lead: 0.5, dur: 1.3, fn: hillToBench } },
  { id: '1.02', draw: (ctx, t, s) => longBench(ctx, t, s), out: { k: 'fn', lead: 0.36, dur: 1.2, fn: seamless(flamesToLamps) } },
  { id: '1.05', draw: (ctx, t, s) => party(ctx, t, s), out: { k: 'fn', lead: 0.62, dur: 1.2, fn: lightToDrop } },
];
