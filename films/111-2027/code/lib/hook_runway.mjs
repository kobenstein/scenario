// H.13 to H.15 · A plane passes over the runway, we look into it from above: no passengers, only one ampoule.
// It wants to land and must climb again: on the left the lamps of the machines are lit, on the right ours are dark.
import { at, bk, clamp, glide, lin, mix, rgba, s2, scaled, type } from '../../../../bausatz/index.mjs';
import { board } from './boards.mjs';
import { cabin, PASSENGER } from './cabin.mjs';
import { eye, place } from './eye.mjs';
import { airfield, cityCamera, cityPlan, OVERHEAD } from './hook_city.mjs';
import { plane } from './plane.mjs';
import { CYAN, GOLD } from './runway.mjs';

export function runwayPlan(s) {
  const w = (phrase, row = 'H.13') => s.T.G(phrase, 0, s.r(row) - 0.1);
  const city = cityPlan(s);
  return {
    ...city,
    comes: city.above - 0.42, here: city.above + 0.62, opens: w('is carrying') - 0.12,
    vaccine: w('a vaccine') - 0.05, against: w('against') - 0.05, skin: w('skin') - 0.05, cancer: w('cancer') - 0.05,
    dives: w('cancer') + 0.42, close: w('one person') + 0.42, made: w('made for') - 0.05, one: w('one person') - 0.05, person: w('person') - 0.05,
    leaves13: s.r('H.14') - 0.8, down: s.r('H.14') + 0.62, lamps: w('machines', 'H.14') - 0.05, done: w('their part', 'H.14') - 0.3,
    ours: s.r('H.15') - 0.02, missing: w('missing', 'H.15') - 0.05,
  };
}
const smooth = (from, to, t) => { const x = lin(from, to, t); return x * x * x * (x * (6 * x - 15) + 10); };
const along = (a, b, share) => Math.exp(mix(Math.log(a), Math.log(b), share)); // even steps for the eye when something grows a lot

/** Where we stand on the runway in the end */
export const GROUND = [0.7, 1.6, OVERHEAD[2] + 30];
/** The nine rings, seen from down there */
const WAITING = [212, 92, 1590];
/** Straight down on the runway, then down to the ground until the runway runs away from us */
export function runwayCamera(t, s) {
  const times = runwayPlan(s);
  if (t < times.above) return cityCamera(t, s);
  const [x0, y0, z0] = OVERHEAD;
  const sink = smooth(times.leaves13 + 0.35, times.down, t);
  const z = z0 + 2.4 * (t - times.above);
  if (sink === 0) return eye({ at: [x0, y0, z], pitch: -Math.PI / 2, f: 1500, near: 0.5 });
  const settle = s2(lin(times.down - 0.5, times.down + 3, t));
  return eye({
    at: [mix(x0, GROUND[0], sink), GROUND[1] + (y0 - GROUND[1]) * (1 - sink) ** 1.25, mix(z, GROUND[2], sink) + 2.2 * settle],
    pitch: mix(-Math.PI / 2, 0.075, smooth(times.leaves13 + 0.42, times.down + 0.12, t)), f: mix(1500, 1250, sink), near: 0.5,
  });
}

/** The plane: over the runway, close below the camera, then away and up again to the others */
function thePlane(t, s, see) {
  const times = runwayPlan(s);
  const [, high, z0] = OVERHEAD;
  const gone = t - times.leaves13;
  // `deep` = metres from the lens down to the seats, which lie 1.4 m above the middle of the plane
  const wide = glide(t, [[times.here - 0.2, 22.4], [times.dives, 20.4]]);
  const close = 1.78;
  if (gone <= 0) {
    const dive = smooth(times.dives, times.close, t);
    const deep = along(wide, close + 0.14 * (1 - lin(times.close - 0.4, times.leaves13, t)), dive);
    const k = 1500 / deep;
    const arrive = lin(times.comes, times.here, t);
    // the ampoule glides from its place in the wide picture into the middle
    const [px, py] = [mix(PASSENGER.x * (1500 / wide), 0, dive), mix(-2.4 * (1500 / wide), 130, dive)];
    return { arrive, where: place({ at: [px / k - PASSENGER.x, high - deep - 1.4, see.at[2] - py / k + PASSENGER.y - 41 * (1 - arrive) ** 2.6], heading: Math.PI / 2 }) };
  }
  const start = z0 + 2.4 * (times.leaves13 - times.above) + PASSENGER.y - 130 / (1500 / close);
  const rises = along(close, 15, smooth(-0.05, 0.42, gone)) + 1.4;
  const [far, up] = [WAITING[2] - z0, WAITING[1]];
  const ahead = glide(gone, [[0, 0], [0.26, 0.6], [0.4, 9], [0.55, 28], [0.7, 52], [1, 104], [1.5, 176], [2.3, 300], [4.2, far - 60], [6, far - 20]]);
  const y = gone < 0.42 ? high - rises : glide(gone, [[0.42, high - 16.4], [0.6, high - 38], [0.95, 40], [1.5, 34], [2.3, 50], [4.2, up + 48], [6, up + 74]]);
  return { arrive: 1, where: place({
    at: [-PASSENGER.x * (1 - smooth(0.2, 0.8, gone)) + WAITING[0] * smooth(1.3, 4.4, gone), y, start + ahead],
    heading: Math.PI / 2 - 0.62 * smooth(1.3, 2.4, gone) + 0.3 * smooth(3.4, 5, gone), bank: -0.4 * smooth(1.1, 1.9, gone) * (1 - smooth(3.4, 4.6, gone)),
    climb: glide(gone, [[0.3, 0], [0.8, -0.1], [1.5, 0.03], [2.2, 0.2], [3.8, 0.1], [5, 0.02]]),
  }) };
}

/** H.13 to H.16 in one flight. see = the camera, among = what stands beside the right row, see runway() */
export function planeOverRunway(ctx, t, s, { see = runwayCamera(t, s), among = [] } = {}) {
  const times = runwayPlan(s);
  const { arrive, where } = thePlane(t, s, see);
  const [x, y, k] = see(where.put([0, 1.4, 0]));
  const open = at(t, times.opens, 0.62) * (1 - at(t, times.leaves13 + 0.08, 0.3, s2));
  const narrow = t > times.close ? 1 : 0;
  const covered = k > 520 && open > 0.99; // nothing but the cabin in the picture
  const inTheSky = t > s.r('H.16'); // far away, behind everything on the field
  const fly = (c) => arrive > 0 && plane(c, see, where, { t, lit: 1, bright: 0.5 * smooth(times.leaves13 + 0.5, times.leaves13 + 1, t) });
  if (!covered) {
    const out = (i) => 1 - at(t, times.above + 0.02 * Math.abs(i - 5), 0.2, s2); // the lamps go out again: nobody has said the words yet
    const machines = (i) => at(t, times.lamps - 0.02 + 0.024 * Math.max(0, i - 24), 0.12, s2); // the first one beside us
    const ours = flicker(t, times);
    airfield(ctx, see, t, narrow
      ? { left: machines, right: (i) => ours * (i < 1 ? 0 : 1), tones: [CYAN, GOLD], narrow, among, waiting: 1, stack: WAITING, behind: inTheSky ? fly : null }
      : { left: out, right: out });
    if (narrow) {
      const beside = GROUND[2] + 25;
      const up = at(t, times.down - 0.42, 0.36, bk);
      board(ctx, see, [-10.4, beside], { lines: ['THE MACHINES', 'DONE'], there: [at(t, times.lamps, 0.14, s2), at(t, times.done, 0.12, s2)], lit: at(t, times.done, 0.14, s2), tone: CYAN, up });
      board(ctx, see, [11, beside + 1], { lines: ['OURS', 'MISSING'], there: [at(t, times.ours, 0.12, s2), at(t, times.missing, 0.12, s2)], lit: ours, tone: GOLD, up });
    }
  }
  if (arrive <= 0 || inTheSky) return;
  if (!covered) fly(ctx);
  if (open > 0) {
    cabin(ctx, x, y, k, t, { open, glow: at(t, times.vaccine - 0.3, 0.5, s2), words: [times.made, times.one, times.person].map((from) => at(t, from, 0.16, s2)) });
    onTheWings(ctx, t, times, see, where);
  }
}

/** Our lamps try twice and stay dark */
function flicker(t, times) {
  if (t < times.ours || t > times.missing) return 0;
  const u = t - times.ours;
  return clamp(at(u, 0.04, 0.1, s2) * (1 - at(u, 0.3, 0.12, s2)) + 0.6 * at(u, 0.5, 0.08, s2) * (1 - at(u, 0.68, 0.14, s2)));
}

/** What the plane carries stands on its wings: left VACCINE, right AGAINST SKIN CANCER */
function onTheWings(ctx, t, times, see, where) {
  const word = (text, side, from, x, y, size) => {
    const there = at(t, from, 0.3, bk);
    if (there <= 0) return;
    const [cx, cy, px] = see(where.put([-2.1, -0.7, side * 7.7]));
    if (px > 260) return;
    scaled(ctx, cx, cy, px / 100, (c) => type(c, text, x, y, { size: size * (0.88 + 0.12 * there), font: 'sans', weight: 800, sp: 0.01, color: rgba('#141a5c', clamp(there * 1.4)), align: 'center' }), side * 0.36);
  };
  word('VACCINE', -1, times.vaccine, 0, 72, 208);
  word('AGAINST', 1, times.against, -258, -44, 96);
  word('SKIN', 1, times.skin, -308, 96, 148);
  word('CANCER', 1, times.cancer, 218, 96, 148);
}
