// Wozniak's bet: the word “Never.” lies on a table top, and the cup, upside down, is its full stop.
import { art, circlePts, clamp, form, H, orb, plate, prng, rgba, sh, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { cup } from './kitchen.mjs';
import { oval, plank } from './matter.mjs';

/** edge = y of the far edge of the table, foot = y of the baseline of the word, size of its letters, flat = how much lower they look because we see them lying */
export const NEVER = { edge: 236, foot: 812, size: 560, flat: 0.78, cup: 182 };
/** Table tops: colours from dark to lit, seams, room behind it, the letters and their sides */
export const TOPS_OF = {
  night: { stops: [[0, '#0c1040'], [0.35, '#2a1f5c'], [0.7, '#7a4664'], [1, '#e29a5c']], seam: '#150f3e', room: ['#060922', '#141a50'], ink: '#fff3dc', side: '#b0602f', shade: '#1c1038', rim: '#ffd9a0' },
  day: { stops: [[0, '#9d93cf'], [0.4, '#c9bfe4'], [0.75, '#efe0d6'], [1, '#fffaf0']], seam: '#a79ccf', room: ['#8f8ac8', '#cfc6ea'], ink: '#24266a', side: '#6a62b0', shade: '#7d74b8', rim: '#ffffff' },
};
const table = (light) => art(`never table ${light}`, W + 240, H + 240, (c) => {
  const { stops, seam, room, rim } = TOPS_OF[light];
  const { edge } = NEVER;
  c.translate(120, 120);
  c.drawImage(plate(W + 240, edge + 130, (x, y) => clamp(0.9 - Math.hypot((x - 1080) / 1100, (y - edge - 160) / 420)), [[0, room[0]], [1, room[1]]], { grain: 0.25 }), -120, -120);
  c.drawImage(plate(W + 240, H + 130 - edge, (x, y) => clamp(1.06 - Math.hypot((x - 120 - 900) / 1180, (y - 400) / 660)), stops, { grain: 0.26 }), -120, edge);
  // boards: they run across, so they get wider towards us
  for (let i = 0, y = edge + 34; y < H + 120; i++, y += 34 + i * 17) {
    form(c, plank(-120, y, W + 240, 3 + i * 0.6), rgba(seam, 0.6));
    for (const share of [0.14, 0.42, 0.63, 0.88]) {
      const x = 960 + ((share + 0.17 * (i % 3) - 0.6) * 2600 * (y + 420)) / 1200;
      form(c, [[x, y], [x + 3, y], [x + 3 + (x - 960) * 0.05, y + 34 + (i + 1) * 17], [x + (x - 960) * 0.05, y + 34 + (i + 1) * 17]], rgba(seam, 0.55));
    }
  }
  form(c, plank(-120, edge - 3, W + 240, 7), rim, sh(200, 0, 760, 0, stops[1][1], 0.8), sh(1900, 0, 1200, 0, stops[1][1], 0.8));
});

/** Where things lie on that table: left edge of the word, middle of the cup, start of the closing marks */
export function neverLine(ctx) {
  const style = { size: NEVER.size };
  const [word, end] = [widthOf(ctx, '“Never', style), widthOf(ctx, '”', style)];
  const left = (W - word - NEVER.cup * 1.36 - end) / 2;
  return { left, cup: left + word + NEVER.cup * 0.6, end: left + word + NEVER.cup * 1.24 };
}
/** One piece of the word as a thick letter that lies on the table, x = its left edge, lift = px above the table, grown = larger while it falls */
function letters(ctx, text, x, { light, lift = 0, a = 1 }) {
  const { ink, side, shade } = TOPS_OF[light];
  const { foot, size, flat } = NEVER;
  ctx.save();
  ctx.translate(x, foot);
  ctx.scale(1, flat);
  for (let i = 30; i > 0; i -= 3) type(ctx, text, i * 0.9 + lift * 0.5, i * 1.1 + 14 + lift * 0.6, { size, color: shade, a: a * (lift > 4 ? 0.3 : 1) });
  for (let i = 18; i > 0; i -= 2) type(ctx, text, 0, i - lift, { size, color: side, a });
  type(ctx, text, 0, -lift, { size, color: ink, a });
  ctx.restore();
}
/**
 * The table with “Never.” on it. light = 'night' | 'day' · word 0..1 = it falls and lies at 1 (0 = not there) · hit = seconds since it landed (dust, trembling) · without = letters that are gone from its beginning (1 = the N, for the end of the film)
 * stop = { up, angle } = the cup: px above the table, turned (Math.PI = it lies on its rim), null = none · cupHit = seconds since it landed · over(ctx) = more things on the table
 */
export function neverTable(ctx, { light = 'night', word = 1, hit = 9, stop = { up: 0, angle: Math.PI }, cupHit = 9, without = 0, lamp = [620, -200], over = null } = {}) {
  const { shade } = TOPS_OF[light];
  ctx.drawImage(table(light), -120, -120);
  const line = neverLine(ctx);
  const { foot, size } = NEVER;
  if (word > 0) {
    const lift = 760 * (1 - word) ** 1.4;
    const grown = 1 + 0.5 * (1 - word);
    ctx.save();
    ctx.translate(960, foot);
    ctx.scale(grown, grown);
    ctx.translate(-960, -foot);
    const whole = '“Never';
    const from = without ? line.left + widthOf(ctx, whole.slice(0, 1 + without), { size }) : line.left;
    if (without) letters(ctx, '“', line.left, { light });
    letters(ctx, without ? whole.slice(1 + without) : whole, from, { light, lift });
    letters(ctx, '”', line.end, { light, lift });
    ctx.restore();
    puffs(ctx, hit, [line.left + 40, line.end + 100], foot + 6, 46);
  }
  if (stop) {
    const { up, angle = Math.PI } = stop;
    const near = 1 - clamp(up / 700);
    if (near > 0) form(ctx, oval([line.cup + 34 + up * 0.25, foot + 6 + up * 0.1], NEVER.cup * (0.62 + 0.2 * (1 - near)), NEVER.cup * 0.24), null, orb(line.cup + 34 + up * 0.25, foot + 6 + up * 0.1, NEVER.cup * 0.8, shade, 0.95 * near, 0.5));
    cup(ctx, line.cup, foot + 18, NEVER.cup, { angle, lift: up, lamp, eye: 0.36, coffee: 0 });
    puffs(ctx, cupHit, [line.cup - 110, line.cup + 120], foot + 14, 22);
  }
  over?.(ctx, line);
}
/** Dust that jumps along a line when something heavy lands on it */
function puffs(ctx, age, [from, to], y, count) {
  if (age <= 0 || age > 0.9) return;
  const random = prng(77 + count);
  for (let i = 0; i < count; i++) {
    const [x, wide, high, r] = [from + (to - from) * random(), (random() - 0.5) * 160, 60 + 190 * random(), 2 + 4 * random()];
    const go = 1 - Math.exp(-4 * age);
    form(ctx, circlePts(x + wide * go, y - high * go + 260 * age * age, r, 8), rgba('#ffe2b0', 0.8 * clamp(age * 20) * (1 - age / 0.9)));
  }
}
