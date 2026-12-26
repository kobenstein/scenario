// 4.14 to 4.16 in one take: the ride through all ages ends behind those who wait, and now we see what they look at. Nine planes stand in the sky, all noses towards us, and wait for us.
import {
  art, blob, circlePts, form, glide, H, halo, lin, mix, prng, rgba, s2, sh, W,
} from '../../../../bausatz/index.mjs';
import { eye, place } from './eye.mjs';
import { plane } from './plane.mjs';
import { ages, agesPlan, airOf, pole, ROCK } from './s4_ages.mjs';
import { fromBehind } from './s4_folk.mjs';
import { COVER, folder, laid, STUFFED } from './s4_folder.mjs';

const LINE = 748;
export const VIEW = eye({ at: [0, 0, 0], f: 1500, cx: W / 2, cy: LINE, near: 1 });
/** The queue in the sky, the nearest first: [x, y, span in px]. It winds up into the distance. Through the hole of the wall (4.17) one sees x 460 to 600 of it, and there only the second one may hang */
const QUEUE = [[1236, 420, 880], [492, 380, 580], [284, 174, 332], [676, 118, 270], [962, 208, 226], [1196, 104, 188], [1440, 92, 158], [1640, 158, 134], [1780, 250, 114]];
/** Those who wait, in the order of the ages. You are the last */
const ROW = [['fur', 202], ['ship', 486], ['rain', 766], ['harvest', 1056], ['call', 1352], ['you', 1688]];
const SEAT = { y: 1022, h: 444 };

export function queuePlan(s) {
  return { ...agesPlan(s), first: s.w('first time'), something: s.w('something'), waiting: s.w('waiting for us'), us: s.w('us') };
}
/** Where plane i hangs, as place() of eye.mjs. shift = px to the side, bow 0..1 = it lowers its nose to us */
export function planeInQueue(i, t, { shift = 0, bow = 0 } = {}) {
  const [sx, sy, span] = QUEUE[i];
  const deep = (40 * VIEW.f) / span;
  const at = [((sx + shift - W / 2) * deep) / VIEW.f, ((LINE - sy - 0.012 * span * Math.sin(0.9 * t + 1.7 * i)) * deep) / VIEW.f, deep];
  const flat = Math.hypot(at[0], at[2]);
  // the nose always points a little below us, so we see the wings from above and never exactly from the edge: there upper and lower side would change places in one frame
  return place({ at, heading: Math.atan2(-at[2], -at[0]) + 0.05 * Math.sin(0.5 * t + i), climb: -Math.atan2(at[1], flat) - 0.1 + 0.014 * Math.sin(0.6 * t + 1.1 * i) - 0.13 * bow, bank: 0.02 + 0.03 * Math.sin(0.7 * t + 2.3 * i), size: 1 });
}
/** Two landing lights where the wings grow out of the tube. on 0..1 */
export function landingLights(ctx, see, where, on) {
  if (on <= 0) return;
  for (const side of [-1, 1]) {
    const [x, y, k] = see(where.put([7.4, -1.7, 3.3 * side]));
    halo(ctx, x, y, 5 * k * (0.7 + 0.3 * on), '#ffe3a0', 0.85 * on, { grain: 0.3 });
    halo(ctx, x, y, 1.5 * k, '#fffbe6', on, { grain: 0 });
    form(ctx, circlePts(x, y, Math.max(1.6, 0.4 * k) * Math.min(1, 1.6 * on), 18), '#ffffff');
  }
}
const land = () => art('land under the queue', W + 1200, 420, (c) => {
  c.translate(600, -700);
  form(c, (q) => q.rect(-620, LINE, W + 1240, 400), '#2b2878', sh(0, LINE, 0, LINE + 70, '#e58f7a', 0.75), sh(0, 1080, 0, LINE + 60, '#0e0c3c', 0.95));
  const random = prng(63);
  for (let i = 0; i < 90; i++) { // the lights of the land
    const [x, y] = [-600 + (W + 1200) * random(), LINE + 8 + 130 * random() ** 2];
    form(c, circlePts(x, y, 1 + 0.012 * (y - LINE) + 0.8 * random(), 8), rgba(i % 4 ? '#ffd9a0' : '#9fe9ff', 0.75));
  }
  form(c, (q) => blob(q, [[-620, 1200, 1], [-620, 930], [-160, 962], [420, 922], [1000, 936], [1560, 918], [2080, 950], [2560, 930, 1], [2560, 1200, 1]]), '#3b2f82', sh(0, 1090, 0, 940, '#0d0a36', 0.95), sh(0, 912, 0, 962, '#c98aa0', 0.65));
});
/** One of them from behind, sitting at height y. As long as nobody moves it is a picture that breathes */
function sitter(ctx, who, x, y, up, turn) {
  const light = { l: 0.6, r: 0.85 };
  if ((up > 0 && up < 1) || turn) {
    fromBehind(ctx, who, x, y, SEAT.h, { t: 0, up, turn, ...light });
    return;
  }
  const [wide, high] = [400, 420];
  const still = art(`${who} from behind ${up}`, wide, high, (c) => fromBehind(c, who, wide / 2, high - 10, SEAT.h, { t: 0, up, ...light }));
  ctx.drawImage(still, x - wide / 2, y - high + 10, wide, high);
}

/** While they wait the camera comes closer, slowly: towards the engine of the nearest plane (its middle and its radius in px), through which it leaves in the end (4.17). far = how much larger the evening becomes, near = those who sit in front of it */
export const CLOSER = { engine: [1061.5, 541.5], radius: 34.2, far: 1.055, near: 1.075 };
const comeCloser = (t, p) => glide(t, [[p.now + 0.6, 0], [p.out + 0.2, 1]]);
function scaledTo(ctx, [x, y], size) {
  ctx.translate(x, y);
  ctx.scale(size, size);
  ctx.translate(-x, -y);
}
/** The evening with the planes. o = px it still lies to the right, only = numbers of the planes that are drawn (null = all nine), people = with those who wait */
function queue(ctx, t, o, p, { only = null, people = true } = {}) {
  const share = comeCloser(t, p);
  ctx.save();
  scaledTo(ctx, CLOSER.engine, mix(1, CLOSER.far, share));
  evening(ctx, t, o, p, only);
  ctx.restore();
  if (!people) return;
  const sunk = 100 * s2(lin(p.out - 0.35, p.out + 0.6, t)); // while we fly up to the planes they stay behind below us
  ctx.save();
  scaledTo(ctx, CLOSER.engine, mix(1, CLOSER.near, share));
  ROW.forEach(([who, x], i) => {
    const up = s2(lin(p.waiting + 0.05 + 0.13 * i, p.waiting + 0.5 + 0.13 * i, t));
    const turn = who === 'you' ? glide(t, [[p.us + 0.25, 0], [p.us + 0.6, -0.75], [p.us + 1.3, -0.7]]) : 0;
    if (x + o < W + 260) sitter(ctx, who, x + o, SEAT.y + sunk, up, turn);
  });
  ctx.restore();
}
function evening(ctx, t, o, p, only) {
  airOf(ctx, ['#0c1348', '#3b3692', '#f0a078'], 800);
  const far = 0.16 * o;
  const random = prng(31);
  for (let i = 0; i < 60; i++) { const [x, y, r] = [(W + 500) * random() - 100 + far, 520 * random() ** 1.3, 1.1 + 1.5 * random()]; form(ctx, circlePts(x, y, r, 8), rgba('#fff3dc', 0.3 + 0.5 * Math.sin(1.1 * t + i) ** 2)); }
  ctx.drawImage(land(), -600 + 0.4 * o, 700);
  for (let i = QUEUE.length - 1; i >= 0; i--) {
    if (only && !only.includes(i)) continue;
    const bow = s2(lin(p.us - 0.12 + 0.03 * i, p.us + 0.3 + 0.03 * i, t)) * (1 - s2(lin(p.us + 0.5 + 0.03 * i, p.us + 1.1, t)));
    const where = planeInQueue(i, t, { shift: far, bow });
    plane(ctx, VIEW, where, { t: 0.32 * t + i, lit: 0, bright: 0.18 }); // no light in the windows: seen from the front it would jump from one side of the nose to the other
    const start = p.first + 0.16 * (QUEUE.length - 1 - i); // their lights go on one after the other, the nearest last
    landingLights(ctx, VIEW, where, s2(lin(start, start + 0.22, t)) * (0.92 + 0.08 * Math.sin(7 * t + 3 * i)));
  }
}

/** 4.14 to 4.16 */
export function waitingForUs(ctx, t, s) {
  const p = queuePlan(s);
  const edge = ages(ctx, t, p);
  if (edge > W + 260) return;
  const from = Math.max(-40, edge);
  ctx.save();
  ctx.beginPath();
  ctx.rect(from, -40, W + 80 - from, H + 80);
  ctx.clip();
  queue(ctx, t, edge + 300, p);
  ctx.restore();
  if (edge > -300) ctx.drawImage(pole(), edge - 260, H + 40 - 1120, 520, 1120);
}

/** The same evening later on, with the second plane alone: what is left of it in the hole of the wall (4.17). s = the times of 4.14 */
export const eveningThatWaits = (ctx, t, s) => queue(ctx, t, 0, queuePlan(s), { only: [1], people: false });

/** A place in the middle of the rock by the sea, and so close to it that nothing else is in the picture */
const INSIDE = { x: 372, y: 900, zoom: 3.1 };
/** One of the circling folders comes so close that it is a wall, and the wall is the rock by the sea */
export const folderIsRock = {
  k: 'fn', lead: 0.46, dur: 1.46,
  fn(ctx, u, before, after) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [CRACKS, FULL, OPEN] = [0.438, 0.5, 0.58]; // from here the cracks of the rock show … here the folder covers everything … and here only the rock is left
    if (u < OPEN) {
      if (u < FULL) before(ctx);
      const near = lin(0, FULL, u);
      const turn = s2(lin(0.15, 1, near)); // it flies like the others, then it rears up in front of us
      const see = eye({ at: [0, 0, 0], f: 1400, near: 0.02 });
      const SIZE = 1.45;
      const ahead = [-1, 0.14 * (1 - turn), -0.35 * (1 - turn)];
      const reach = (COVER.long * SIZE) / Math.hypot(...ahead); // from its middle to its front edge
      const deep = glide(near, [[0, 2.1], [0.5, 1.1], [1, 0.62]]);
      const edge = glide(near, [[0, 2440], [0.3, 1740], [0.6, 1040], [1, -120]]); // px, its front edge: it wanders over the picture evenly, about 130 px in a frame
      const at = [((edge - W / 2) * (deep + ahead[2] * reach)) / 1400 - ahead[0] * reach, 0.25 * (1 - near) ** 2, deep];
      const wall = laid(at, ahead, [-0.2 * (1 - turn), mix(0.95, 0, turn), mix(-0.55, -1, turn)], SIZE);
      folder(ctx, see, wall, { dim: 0.1 + 0.9 * s2(lin(0.1, 0.9, near)), thick: STUFFED, write: () => {} });
      const { long, wide, thick } = COVER;
      const cover = u < FULL ? [[long, -wide], [long, wide], [-long, wide], [-long, -wide]].map(([a, r]) => see(wall.put([a, STUFFED * thick, r]))) : [[-40, -40], [W + 40, -40], [W + 40, H + 40], [-40, H + 40]];
      const share = s2(lin(0.2, 1, near)); // slowly it turns away from the light and takes on the colour of the rock, with the same shade and grain
      ctx.save();
      ctx.translate(W / 2, H / 2);
      ctx.scale(INSIDE.zoom, INSIDE.zoom);
      ctx.translate(-INSIDE.x, -INSIDE.y);
      form(ctx, cover.map(([px, py]) => [INSIDE.x + (px - W / 2) / INSIDE.zoom, INSIDE.y + (py - H / 2) / INSIDE.zoom]), rgba(ROCK.tone, share), ...ROCK.shade(share));
      ctx.restore();
    }
    if (u <= CRACKS) return;
    const back = s2(lin(FULL, 1, u));
    const zoom = INSIDE.zoom ** (1 - back);
    const aside = (1 - 1 / zoom) / (1 - 1 / INSIDE.zoom);
    const [x, y] = [mix(W / 2, INSIDE.x, aside), mix(H / 2, INSIDE.y, aside)]; // from the inside of the rock to the whole picture
    ctx.save();
    ctx.globalAlpha *= s2(lin(CRACKS, OPEN, u));
    ctx.translate(W / 2, H / 2);
    ctx.scale(zoom, zoom);
    ctx.translate(-x, -y);
    after(ctx);
    ctx.restore();
  },
};
