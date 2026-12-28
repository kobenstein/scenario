// 6.25: a tower of plates, one for every evening. It is so tall that its foot is far below the picture; the robot stands on a ladder beside it, carries the clean plates on its head and lays one down every night.
import { art, clamp, even, form, H, lin, mix, mixHex, osc, s2, sh, scaled, type, W } from '../../../../bausatz/index.mjs';
import { capsule, CHINA, matter, oval, part, plank, put, robotS, SHELL } from './signs.mjs';
import { fit } from './s4.mjs';
import { around, shade, wall, WOODS } from './s6.mjs';

const LAMP = [420, -300];
const STEP = 32; // from plate to plate
const NIGHTS = 60; // plates that stand there already
const TOP = 452; // where the highest plate lies in the picture
const TOWER = 1330;
const EVENING = 0.74; // seconds from plate to plate
export const PLATE_HALF = 190; // half the width of a plate
const landings = (s) => [0, 1, 2, 3, 4, 5].map((i) => s.a + 0.55 + i * EVENING);
/** How many plates lie there, and the same without steps, for the look that climbs along */
const placedAt = (t, s) => NIGHTS + landings(s).filter((start) => t >= start).length;
const climbed = (t, s) => landings(s).reduce((sum, start) => sum + s2(lin(start + 0.02, start + 0.42, t)), 0);

// ── the plates ──
const picture = (seed) => art(`tower plate ${seed}`, 440, 70, (c) => {
  c.translate(220, 34);
  const light = [CHINA, matter('#cdd6f4', '#ffffff', '#7f8cc8', '#ffffff'), matter('#e6cfd8', '#fff8f0', '#a48abf', '#ffffff')][seed];
  part(c, even([[-190, -14, 1], [190, -14, 1], [138, 7], [70, 15, 1], [-70, 15, 1], [-138, 7]], 80, 0.5), light, [-300, -260], { edge: 0.05 });
  form(c, oval([0, -14], 190, 7, 0, 50), light.lit);
}, 1.4);
const onePlate = (ctx, [x, y, turn], seed) => scaled(ctx, x, y, 1, (c) => c.drawImage(picture(seed), -220, -49, 440, 70), turn);
const kind = (n) => ((n * 7) % 5 === 0 ? 1 : n % 4 === 1 ? 2 : 0);
/** Where plate number n lies. The tower sways about its far foot and tips over in the end */
export function plateAt(n, t, s) {
  const down = (NIGHTS - 1 + climbed(t, s) - n) * STEP; // below the highest one
  const worry = 0.3 + 0.7 * lin(s.a, s.w('hardest'), t);
  const sway = worry * (40 * Math.sin(t * 2.1) + 11 * Math.sin(t * 5.3)) * clamp(1 - down / 1500) ** 1.5;
  const tip = 1.05 * lin(s.b - 0.62, s.b + 0.35, t) ** 2;
  const [px, up] = [sway + 5 * Math.sin(n * 2.7), 900 - down];
  return [TOWER + 190 + (px - 190) * Math.cos(tip) + up * Math.sin(tip), TOP + 900 - up * Math.cos(tip) + (px - 190) * Math.sin(tip), 0.0011 * sway + 0.018 * Math.sin(n * 1.9) + tip];
}
/** The plate that lies on top when the picture begins */
export const topPlate = (t, s) => plateAt(NIGHTS - 1, t, s);

// ── the nights in the window ──
const MOON = matter('#f6e0a4', '#fff6cf', '#c9a08c', '#ffffff');
const PANE = { x: 1010, y: -60, w: 830, h: 900 };
export const MOON_R = 74;
/** It goes across the window once with every plate, and stays in the last night */
export function moonAt(t, s) {
  const nights = Math.min(Math.max(0, t - s.a + 0.2) / EVENING, 7.56 + 0.05 * lin(s.a + 5.6, s.b, t));
  const turn = nights % 1;
  return [mix(PANE.x - 40, PANE.x + PANE.w + 110, turn), 350 - 170 * Math.sin(Math.PI * turn)];
}
function nights(ctx, t, s) {
  const { x, y, w, h } = PANE;
  part(ctx, plank(x - 34, y - 30, w + 68, h + 64, 10), WOODS.white, LAMP, { edge: 0.02 });
  const [mx] = moonAt(t, s);
  const deep = Math.sin(Math.PI * clamp((mx - x) / w)); // darkest when the moon stands high
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  form(ctx, plank(x, y, w, h), mixHex('#6d74c4', '#3a4398', deep), sh(0, y + h, 0, 260, mixHex('#f2c3b8', '#8f8bd6', deep), 0.9));
  ctx.save();
  ctx.globalAlpha *= 0.25 + 0.75 * deep;
  for (let i = 0; i < 26; i++) form(ctx, oval([x + ((i * 331) % w), 30 + ((i * 197) % 470)], 2 + (i % 3)), '#fff6e2');
  ctx.restore();
  part(ctx, oval(moonAt(t, s), MOON_R), MOON, [mx - 260, -200], { edge: 0.06 });
  // the roofs of the town sink while the tower grows
  const sunk = 9 * climbed(t, s);
  for (const [far, colour, lit] of [[0, '#5059ae', '#8f8bd6'], [1, '#343d86', '#5a5fb4']]) {
    for (let i = 0; i < 8; i++) {
      const [px, top] = [x - 40 + i * 118 + far * 50, 640 + far * 84 + ((i * 53) % 70) + sunk * (1 + 0.5 * far)];
      form(ctx, [[px, 1000], [px, top], [px + 60, top - 54], [px + 120, top], [px + 120, 1000]], colour, sh(px, 0, px + 120, 0, lit, 0.4));
      if ((i + far) % 3) form(ctx, plank(px + 44, top + 24, 26, 32, 2), '#ffd98f');
    }
  }
  ctx.restore();
  for (const line of [plank(x + w / 2 - 8, y, 16, h), plank(x, 290, w, 14)]) form(ctx, line, '#ded6ee');
  part(ctx, plank(x - 60, y + h, w + 120, 40, 6), WOODS.white, LAMP, { edge: 0.05 });
}

// ── the robot on its ladder ──
const ROBOT = { x: 890, h: 900 };
function ladder(ctx, sunk) {
  const [left, right] = [726, 990];
  for (let i = -2; i < 8; i++) {
    const y = 470 + i * 96 + (sunk % 96);
    if (y > 560) part(ctx, plank(left, y, right - left, 24, 8), WOODS.oak, LAMP, { edge: 0.08 });
  }
  for (const x of [left - 16, right - 16]) part(ctx, plank(x, 548, 36, 700, 10), WOODS.pale, LAMP, { edge: 0.06 });
}
function tower(ctx, t, s) {
  wall(ctx, 'the wall behind the tower', (x, y) => 0.12 + 0.62 * around(420, 260, 950, 0.95)(x, y));
  nights(ctx, t, s);
  const up = climbed(t, s) * STEP;
  const every = s2(lin(s.w('every') - 0.12, s.w('every') + 0.16, t));
  const night = s2(lin(s.w('night') - 0.12, s.w('night') + 0.16, t));
  for (const [word, y, on] of [['EVERY', 330, every], ['NIGHT', 540, night]]) if (on > 0) type(ctx, word, 84, y + 24 * (1 - on), { size: fit(ctx, 'EVERY', 520), color: '#2b2a68', a: on });
  const list = landings(s);
  const count = placedAt(t, s);
  const next = list.findIndex((start) => t < start);
  const last = next === 0 ? s.a - 1 : list.at(next < 0 ? -1 : next - 1);
  const back = s2(lin(0.02, 0.24, t - last)); // the hand goes back to the pile on its head
  const carry = next < 0 ? 0 : s2(lin(list[next] - 0.42, list[next], t));
  const done = next < 0 ? s2(lin(last + 0.1, last + 0.5, t)) : 0;
  const away = lin(s.b - 0.6, s.b - 0.15, t);
  // on tiptoe, and one rung higher every night
  const body = [ROBOT.x - 40 * away, 1132 - 26 * Math.max(carry, 1 - back), ROBOT.h];
  const climb = climbed(t, s);
  const unit = ROBOT.h / 1000;
  const bow = 0.05 + 0.13 * Math.max(carry, 1 - back) - 0.2 * away;
  const crown = put([[24, -1010]], [0, 0]).map(([px, py]) => [body[0] + (px * Math.cos(bow * 0.4) - (py + 452) * Math.sin(bow)) * unit, body[1] + (-452 + (py + 452) * Math.cos(bow)) * unit])[0];
  const pile = next < 0 ? 0 : list.length - next - (carry > 0 ? 1 : 0); // still on its head
  const goal = plateAt(count, t, s);
  const wobble = (i) => (3 + 3 * i) * Math.sin(t * 5 + 0.3 * i);
  const start = [crown[0] + wobble(pile), crown[1] - 24 * pile, 0];
  const held = [mix(start[0], goal[0], carry), mix(start[1], goal[1], carry) - 90 * Math.sin(Math.PI * carry), mix(0.02 * Math.sin(t * 5), goal[2], carry)];
  const grip = carry > 0 ? [held[0] + mix(120, -128, carry), held[1] + 26] : null;
  const letGo = plateAt(count - 1, t, s);
  const wait = next < 0 ? [crown[0] + 170, crown[1] + 40] : [crown[0] + 120 + wobble(pile - 1), crown[1] - 24 * (pile - 1) + 26]; // already under the next one
  const near = grip ?? [mix(letGo[0] - 128, wait[0], back), mix(letGo[1] + 26, wait[1], back)];
  const seen = ([x, y]) => [(x - body[0]) / unit, (y - body[1]) / unit];
  const spread = [body[0] + 230, body[1] - 640 * unit - 30 * Math.sin(t * 15)];
  const hand = seen([mix(near[0], spread[0], done), mix(near[1], spread[1], done)]);
  ladder(ctx, up);
  const pose = { who: SHELL.day, lamp: LAMP, look: 1, mind: 0.8, bow, ph: climb * 0.5, amp: 0.5 * Math.sin(Math.PI * (climb % 1)), nod: -0.12 * done };
  robotS(ctx, ...body, { ...pose, near: { to: hand, bend: -1, pose: done > 0.5 ? 'reach' : 'flat', angle: mix(carry > 0 ? mix(-0.95, 0.1, s2(lin(0, 0.5, carry))) : mix(0.1, -0.95, back), -0.3, done) }, far: { to: [120, -560 + 14 * Math.sin(t * 3)], pose: 'closed' } });
  // the pile it carries, in balance
  for (let i = 0; i < pile; i++) onePlate(ctx, [crown[0] + wobble(i), crown[1] - 24 * i, 0.02 * Math.sin(t * 5)], kind(NIGHTS + list.length - i));
  // the tower
  const low = count - 1 - Math.ceil((H + 160 - TOP) / STEP) - 4;
  for (let n = low; n < count; n++) onePlate(ctx, plateAt(n, t, s), kind(n));
  if (carry > 0) onePlate(ctx, held, kind(count));
}
export default tower;
