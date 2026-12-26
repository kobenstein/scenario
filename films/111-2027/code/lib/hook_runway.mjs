// H.13 to H.15 · A plane passes over the runway, we look into it from above: no passengers, only one ampoule.
// It wants to land and must climb again: on the left the lamps of the machines are lit, on the right ours are dark.
import { at, bk, clamp, glide, H, lin, mix, rgba, s2, type } from '../../../../bausatz/index.mjs';
import { board } from './boards.mjs';
import { cabin, cabinAtAnAngle, PASSENGER } from './cabin.mjs';
import { eye, place } from './eye.mjs';
import { airfield, cityCamera, cityPlan, OVERHEAD } from './hook_city.mjs';
import { plane } from './plane.mjs';
import { CYAN, GOLD } from './runway.mjs';
import { onFace } from './solid.mjs';
import { smooth } from './passage.mjs';

export function runwayPlan(s) {
  const w = (phrase, row = 'H.13') => s.T.G(phrase, 0, s.r(row) - 0.1);
  const city = cityPlan(s);
  return {
    ...city,
    comes: city.above - 0.5, here: city.above + 0.58, opens: w('is carrying') - 0.08,
    vaccine: w('a vaccine') - 0.05, against: w('against') - 0.05, skin: w('skin') - 0.05, cancer: w('cancer') - 0.05,
    dives: w('cancer') + 0.44, close: w('person') + 0.02, made: w('made for') - 0.05, one: w('one person') - 0.05, person: w('person') - 0.05,
    shuts: s.r('H.14') - 0.2, leaves13: s.r('H.14') - 1.1, down: s.r('H.14') + 0.92, lamps: w('machines', 'H.14') - 0.05, done: w('their part', 'H.14') - 0.3,
    ours: s.r('H.15') - 0.02, missing: w('missing', 'H.15') - 0.05,
  };
}
const along = (a, b, share) => Math.exp(mix(Math.log(a), Math.log(b), share)); // even steps for the eye when something grows a lot

/** How far the camera has slid along the runway since it looks straight down, in metres */
const drift = (t, times) => 2.4 * (t - times.above);

/** Where we stand on the runway in the end */
export const GROUND = [0.7, 1.6, OVERHEAD[2] + 30];
/** The nine rings, seen from down there */
const WAITING = [212, 92, 1590];
/** Straight down on the runway, then down to the ground until the runway runs away from us */
export function runwayCamera(t, s) {
  const times = runwayPlan(s);
  if (t < times.above) return cityCamera(t, s);
  const [x0, y0, z0] = OVERHEAD;
  const sink = smooth(times.leaves13 + 0.86, times.down + 0.06, t);
  const tilt = smooth(times.leaves13 + 0.4, times.down - 0.08, t); // first we look after the plane, then we go down
  const z = z0 + drift(t, times);
  if (tilt === 0) return eye({ at: [x0, y0, z], pitch: -Math.PI / 2, f: 1500, near: 0.5 });
  const settle = s2(lin(times.down - 0.5, times.down + 3, t));
  return eye({
    at: [mix(x0, GROUND[0], sink), GROUND[1] + (y0 - GROUND[1]) * (1 - sink) ** 1.25, mix(z, GROUND[2], sink) + 2.2 * settle],
    pitch: mix(-Math.PI / 2, 0.075, tilt), f: mix(1500, 1250, sink), near: 0.5,
  });
}

/** The plane: over the runway, close below the camera, then away and up again to the others */
export function thePlane(t, s, see) {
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
  // on the way out it stays in the picture: `deep` metres in front of the lens and `high` px above the middle of the screen
  const deep = Math.exp(glide(gone, [[0, Math.log(close + 1.4)], [0.3, Math.log(4.1)], [0.7, Math.log(10)], [1.1, Math.log(27)], [1.5, Math.log(62)], [2.05, Math.log(146)], [2.6, Math.log(220)]]));
  const lifted = glide(gone, [[0, -450], [0.7, -70], [1.2, 60], [1.6, 170], [2.05, 215], [2.6, 215]]) * deep / see.f;
  const [sp, cp] = [Math.sin(see.pitch), Math.cos(see.pitch)];
  const followed = [-PASSENGER.x * (1 - smooth(0.5, 1.1, gone)), see.at[1] + deep * sp + lifted * cp, see.at[2] + deep * cp - lifted * sp];
  // and from there it goes its own way, round to the others
  const [far, up] = [WAITING[2] - z0, WAITING[1]];
  const free = [WAITING[0] * smooth(1.6, 4.7, gone), glide(gone, [[1.9, 34], [2.7, 50], [4.6, up + 48], [6.4, up + 74]]), z0 + 9 + glide(gone, [[1.5, 82], [2, 154], [2.8, 284], [4.6, far - 70], [6.4, far - 36]])];
  const alone = smooth(1.7, 2.5, gone);
  return { arrive: 1, where: place({
    at: followed.map((value, i) => mix(value, free[i], alone)),
    heading: Math.PI / 2 - 0.62 * smooth(1.6, 2.7, gone) + 0.3 * smooth(3.7, 5.3, gone), bank: -0.4 * smooth(1.4, 2.2, gone) * (1 - smooth(3.7, 4.9, gone)),
    climb: glide(gone, [[0.6, 0], [1.1, -0.1], [1.8, 0.03], [2.5, 0.2], [4.1, 0.1], [5.3, 0.02]]),
  }) };
}

/** H.13 to H.16 in one flight. see = the camera, among = what stands beside the right row, see runway() */
export function planeOverRunway(ctx, t, s, { see = runwayCamera(t, s), among = [] } = {}) {
  const times = runwayPlan(s);
  const { arrive, where } = thePlane(t, s, see);
  const [x, y, k] = see(where.put([0, 1.4, 0]));
  const open = at(t, times.opens, 0.58, s2) * (1 - at(t, times.shuts, 0.6, s2)); // the roof starts softly: its edge must not leap into the picture
  const narrow = t > times.close ? 1 : 0;
  const covered = k > 520 && open > 0.99; // nothing but the cabin in the picture
  const inTheSky = t > s.r('H.16'); // far away, behind everything on the field
  const fly = (c) => arrive > 0 && plane(c, see, where, { t, lit: 1, bright: 0.5 * smooth(times.leaves13 + 0.8, times.leaves13 + 1.3, t) });
  if (!covered) {
    const out = (i) => 1 - at(t, times.above + 0.02 * Math.abs(i - 5), 0.2, s2); // the lamps go out again: nobody has said the words yet
    const machines = (i) => at(t, times.lamps - 0.02 + 0.024 * Math.max(0, i - 24), 0.12, s2); // the first one beside us
    const ours = flicker(t, times);
    airfield(ctx, see, t, narrow
      ? { left: machines, right: (i) => ours * (i < 1 ? 0 : 1), narrow, among, waiting: 1, stack: WAITING, behind: inTheSky ? fly : null }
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
    const inside = { open, glow: at(t, times.vaccine - 0.3, 0.5, s2), words: [times.made, times.one, times.person].map((from) => at(t, from, 0.16, s2)) };
    if (see.pitch < -Math.PI / 2 + 0.017) cabin(ctx, x, y, k, t, inside);
    else cabinAtAnAngle(ctx, (point) => see(where.put(point)), t, inside);
  }
  onTheWings(ctx, t, times, see, where);
}

/** Our lamps try twice and stay dark */
function flicker(t, times) {
  if (t < times.ours || t > times.missing) return 0;
  const u = t - times.ours;
  return clamp(at(u, 0.04, 0.16, s2) * (1 - at(u, 0.26, 0.24, s2)) + 0.6 * at(u, 0.52, 0.14, s2) * (1 - at(u, 0.68, 0.22, s2)));
}

/** What the plane carries stands on its wings: left VACCINE, right AGAINST SKIN CANCER */
function onTheWings(ctx, t, times, see, where) {
  const to = (point) => see(where.put(point));
  if (where.local(see.at)[1] < 1) return; // we do not see the wings from above any more
  const word = (text, side, from, x, y, size) => {
    const middle = [-2.1, -0.7, side * 7.7];
    const px = to(middle)[2];
    const there = at(t, from, 0.3, bk);
    const ink = clamp(there * 1.4) * lin(150, 100, px) * lin(14, 26, px); // only as long as the whole word fits into the picture and can be read
    if (ink <= 0) return;
    onFace(ctx, to, middle, (c) => {
      c.rotate(side * 0.36);
      type(c, text, x, y, { size: size * (0.88 + 0.12 * there), font: 'sans', weight: 800, sp: 0.01, color: rgba('#141a5c', ink), align: 'center' });
    }, [-1, 0, 0]);
  };
  // between the leading edge and the line of the flaps, so that no line runs through a letter
  word('VACCINE', -1, times.vaccine, 6, -34, 200);
  word('AGAINST', 1, times.against, -2, -290, 90);
  word('SKIN', 1, times.skin, -2, -138, 158);
  word('CANCER', 1, times.cancer, -2, 8, 158);
}
