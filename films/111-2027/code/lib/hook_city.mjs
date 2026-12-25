// H.11 and H.12 · Your city is mirrored in your window, then we look down on it ourselves. It turns, because the plane keeps circling.
// Far outside stands the tower with three empty lines on its glass. When the words appear, the runway lights up.
import { at, canvas, clamp, form, H, lin, memo, mix, osc, rgba, s2, trace, W } from '../../../../bausatz/index.mjs';
import { city } from './city.mjs';
import { eye, inside, lookAt, place } from './eye.mjs';
import { windowAt, wingFromInside } from './plane.mjs';
import { holding } from './ring.mjs';
import { GOLD, runway } from './runway.mjs';
import { dusk } from './sky.mjs';
import { tower } from './tower.mjs';

/** Where everything lies: your house at [0, 0], the threshold of the runway and the tower outside the town */
export const THRESHOLD = [0, 720];
export const TOWER = [-36, 778];
export const STACK = [170, 96, 1330]; // the holding pattern beside the runway
/** From here we look straight down on the runway */
export const OVERHEAD = [0, 96, 884];

export function cityPlan(s) {
  const w = (phrase, nth) => s.T.G(phrase, nth, s.r('H.11') - 0.1);
  return {
    mirrored: w('lights') - 0.55, through: w('but the') - 0.2, out: w('but the') + 1,
    leaves: w('waiting') - 0.35, arrives: w('from the tower') + 0.35,
    strokes: [w('three') - 0.05, w('three') + 0.14, w('words') - 0.07],
    words: [w('cleared') - 0.06, w('to land') - 0.05, w('land', 0) - 0.02],
    lights: w('to land') + 0.2, tips: s.r('H.13') - 0.85, above: s.r('H.13') + 0.45,
  };
}
const smooth = (from, to, t) => { const x = lin(from, to, t); return x * x * x * (x * (6 * x - 15) + 10); };

/** Angle of the plane on its circle over the city. When it leaves for the tower, the airport lies exactly behind your house. */
const circleAngle = (t, times) => -Math.PI / 2 - 0.17 * (t - times.leaves) - 0.03 * osc(t, 1, 0, 0.3);

/** The camera over the city */
export function cityCamera(t, s) {
  const times = cityPlan(s);
  const angle = circleAngle(Math.min(t, times.leaves + 0.5), times);
  const [R, high] = [232, 150];
  const orbit = { at: [R * Math.cos(angle), high + 3 * osc(t, 1, 1, 0.7), R * Math.sin(angle)], to: [0, 4, 0] };
  const share = smooth(times.leaves, times.arrives, t);
  const late = lin(times.arrives - 0.4, times.tips + 0.4, t);
  const tip = smooth(times.tips, times.above, t);
  const stand = [mix(17, 14, late), mix(14, 13, late), mix(664, 676, late)];
  const aim = [mix(-9, -10, late), 33, 778];
  // over the roofs in one long arc, a little lower in the end than a straight line would be
  const from = orbit.at.map((value, i) => mix(value, stand[i], i === 1 ? share ** 1.15 : share));
  const to = orbit.to.map((value, i) => mix(value, aim[i], smooth(times.leaves - 0.3, times.arrives - 0.45, t)));
  const roll = 0.13 * (1 - smooth(times.leaves - 0.2, times.arrives - 0.3, t)) + 0.012 * osc(t, 1, 2, 0.9);
  if (tip === 0) return lookAt(from, to, { f: 1500, near: 1, roll });
  return lookAt(from.map((value, i) => mix(value, OVERHEAD[i], tip)), to.map((value, i) => mix(value, [0, 0, OVERHEAD[2] + 0.4][i], smooth(times.tips, times.above - 0.2, t))), { f: 1500, near: 1 });
}

/**
 * City, runway and tower as one world, for any camera.
 * left(i), right(i) 0..1 = light of the lamps, tones = their colours, among = what stands beside the right row, see runway() · words = what stands on the glass of the tower · waiting 0..1 = the nine planes over the airfield, stack = where · narrow 0..1 = runway half as wide, for a camera on the ground
 */
export function airfield(ctx, see, t, { left = () => 0, right = () => 0, tones = [GOLD, GOLD], words = [], waiting = 0, stack = STACK, narrow = 0, among, behind } = {}) {
  const line = dusk(ctx, see, t);
  city(ctx, see, t, line);
  const rings = () => waiting > 0 && holding(ctx, inside(see, stack, 5.4), t, { up: 0.45, size: 0.8, there: () => waiting, moving: () => waiting });
  if (narrow) rings(); // seen from the ground everything on the field stands in front of the sky
  behind?.(ctx);
  runway(ctx, see, t, { at: THRESHOLD, left, right, tones, narrow, among });
  if (!narrow) rings();
  tower(ctx, see, t, { at: TOWER, words, size: 4.5 });
}

/** The picture of H.11 and H.12 */
export function cityAtNight(ctx, t, s, { see = cityCamera(t, s), wing = true } = {}) {
  const times = cityPlan(s);
  const lamp = (i) => at(t, times.lights + 0.016 * i, 0.16, s2);
  airfield(ctx, see, t, {
    left: lamp, right: lamp,
    words: ['CLEARED', 'TO', 'LAND'].map((text, i) => ({ text, stroke: at(t, times.strokes[i], 0.3) * (1 - at(t, times.words[i], 0.12, s2)), there: at(t, times.words[i], 0.16, s2) })),
    waiting: at(t, times.leaves + 0.3, 0.5, s2),
  });
  // the wing swings into the picture when the plane leans into its turn, and stays behind when we set off for the tower
  const away = 1 - smooth(times.out - 0.3, times.out + 0.75, t) + smooth(times.leaves - 0.1, times.leaves + 0.75, t);
  if (wing && away < 1) {
    const heading = circleAngle(t, times) - Math.PI / 2;
    const seat = place({ heading, bank: 0.3 }).put(windowAt(0));
    const where = place({ at: see.at.map((value, i) => value - seat[i]), heading, bank: 0.3 });
    ctx.save();
    ctx.translate(1500 * away ** 1.6, 700 * away ** 1.6);
    wingFromInside(ctx, eye({ at: see.at, yaw: see.yaw, pitch: see.pitch, roll: see.roll, f: see.f, near: 0.3 }), where, t);
    ctx.restore();
  }
}

const page = () => memo('page for the mirrored city', () => {
  const [picture, c] = canvas(W, H);
  return { picture, c };
});
const twin = () => memo('second page for the mirrored city', () => {
  const [picture, c] = canvas(W, H);
  return { picture, c };
});
/** What your window mirrors, for the picture of the plane: first dark glass, then the lights of the city */
export function mirroredCity(t, s) {
  const times = cityPlan(s);
  const there = at(t, times.mirrored, 0.7, s2);
  if (there === 0) return null;
  const into = clamp((t - times.through) / (times.out - times.through));
  return (ctx, { x, y, r, path }) => {
    const { picture, c } = page();
    cityAtNight(c, t, s, { wing: t > times.out - 0.3 });
    if (into < 1) { // glass mirrors only what shines: multiplied by itself the dark town disappears, the lights stay
      c.save();
      c.globalCompositeOperation = 'multiply';
      c.globalAlpha *= 1 - into;
      const copy = twin();
      copy.c.drawImage(picture, 0, 0);
      c.drawImage(copy.picture, 0, 0);
      c.drawImage(copy.picture, 0, 0);
      c.restore();
    }
    const aside = 0.3 * r * (1 - s2(clamp(into / 0.62))); // the light of your house lies beside you, not on your face
    for (const [px, py, reach, dark] of [[0.25, 0.02, 0.44, 0.94], [0.32, 0.66, 0.62, 0.72]]) { // where you sit the glass mirrors less
      const shade = c.createRadialGradient(W / 2 + aside + px * r, H / 2 + py * r, 0, W / 2 + aside + px * r, H / 2 + py * r, reach * r);
      for (const [stop, share] of [[0, 1], [0.6, 0.92], [1, 0]]) shade.addColorStop(stop, rgba('#000000', share * dark * (1 - into)));
      c.fillStyle = shade;
      c.fillRect(0, 0, W, H);
    }
    ctx.save();
    ctx.beginPath();
    trace(ctx, path);
    ctx.clip();
    form(ctx, path, rgba('#10154a', 0.42 * there));
    const show = (op, share) => {
      ctx.save();
      ctx.globalCompositeOperation = op;
      ctx.globalAlpha *= share;
      ctx.drawImage(picture, x - W / 2 - aside, y - H / 2, W, H);
      ctx.restore();
    };
    show('screen', there * (1 - into));
    if (into > 0) show('source-over', s2(into)); // on the way through the glass the mirrored picture becomes the real one
    ctx.restore();
  };
}
