// Part 5b, 5.30 to 5.61 and the end picture: who is in there, who is let in, and your own door.
import {
  art, blob, clamp, form, H, halo, lin, memo, mix, mixHex, orb, P, plate, prng, rgba, s2, sh, spline, trace, W, withUnit,
} from '../../../../bausatz/index.mjs';
import { giant, giantAt, thread } from './robot.mjs';
import { goggles } from './things.mjs';
import { worn } from './hands_together.mjs';
import * as home from './home.mjs';
import { onItsPage, placed } from './s2b_parts.mjs';

// ═════════════════════════ tools ═════════════════════════
/** A drawing that is painted once: still(name, draw(c), width, height, density) */
const still = (name, draw, w = W, h = H, density = 1) => art(`s5b ${name} ${w}x${h}@${density}`, w, h, (c) => withUnit(density, () => draw(c)), density);
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

// ═════════════════════════ 5.30 · nobody at the controls ═════════════════════════
/** x = where the thread hangs, y, h, yaw = how he stands, end = height of its end: there the chain of 5.29 arrives */
export const LONE = { x: 1249, y: 1000, h: 880, yaw: 112, end: 604 };
const SEEN = { x: 3400, y: 1500 }; // the foot of the giant in the painted land
const landscape = () => still('land', (c) => {
  const [X, Y] = [SEEN.x, SEEN.y];
  const ridge = (points, foot, colour, crest, thick) => {
    const top = Math.min(...points.map((q) => q[1]));
    form(c, (q) => blob(q, [[-100, foot, 1], [-100, points[0][1], 1], ...points, [5500, points.at(-1)[1], 1], [5500, foot, 1]]), colour, sh(0, top - 10, 0, top + thick, crest, 0.75));
  };
  ridge([[300, Y - 420], [900, Y - 640], [1500, Y - 560], [2100, Y - 860], [2500, Y - 1030], [2900, Y - 940], [3500, Y - 620], [4200, Y - 760], [5300, Y - 560]], Y + 300, '#2b2a72', '#7f74cf', 420);
  ridge([[200, Y - 210], [800, Y - 330], [1500, Y - 230], [2200, Y - 420], [2900, Y - 300], [3600, Y - 380], [5300, Y - 220]], Y + 300, '#1d2061', '#5a5bb8', 260);
  const chance = prng(12);
  const roofs = Array.from({ length: 52 }, (_, i) => [90 + i * 104 + 50 * chance(), Y - 120 - 170 * chance() * (0.5 + 0.5 * Math.sin(i * 0.7)), 50 + 26 * chance(), chance()]);
  for (const [x, y, w, r] of roofs.sort((a, b) => a[1] - b[1])) {
    form(c, rect(x - w * 0.8, y - w * 0.7, x + w * 0.8, y + 220), '#161a55', sh(x - w, 0, x + w, 0, '#3b3f94', 0.5));
    form(c, [[x - w, y - w * 0.66], [x, y - w * 1.35], [x + w, y - w * 0.66]], '#0f1244', sh(x - w, 0, x + 0.3 * w, 0, '#5b5bb4', 0.6));
    if (r > 0.5) { form(c, rect(x - w * 0.3, y - w * 0.4, x + w * 0.02, y - w * 0.02), '#ffc873'); halo(c, x - w * 0.14, y - w * 0.2, w * 1.3, '#ffb45c', 0.4); }
  }
  form(c, (q) => blob(q, [[-100, Y + 260, 1], [-100, Y - 40, 1], [900, Y - 70], [2200, Y - 30], [3400, Y - 34], [5500, Y - 90, 1], [5500, 1900, 1], [-100, 1900, 1]]), '#171a56', sh(0, Y - 90, 0, Y + 70, '#454aa4', 0.8), sh(0, 1800, 0, Y + 60, '#070a2c', 0.8));
}, 5400, 1900, 0.65);
const nightSky = () => still('night sky', (c) => {
  c.drawImage(plate(W, H, (x, y) => clamp(0.08 + 0.8 * (y / 1000) ** 1.35 + 0.16 * Math.exp(-(((x - 1249) / 620) ** 2) - ((y - 620) / 420) ** 2)), [[0, '#0c1038'], [0.35, '#24246e'], [0.7, '#4d3c98'], [1, '#9a6fc0']], { grain: 0.3, seed: 31 }), 0, 0);
  const chance = prng(8);
  for (let i = 0; i < 90; i++) form(c, (q) => q.arc(W * chance(), 620 * chance() ** 1.4, mix(0.9, 2.4, chance() ** 3), 0, 7), rgba('#e4e6ff', 0.25 + 0.65 * chance()));
});
/** What hung on the hands of somebody: goggles and two gloves, empty. at = the nail, size = width of the goggles, swing in radians */
function leftBehind(ctx, at, size, swing, light) {
  ctx.save();
  ctx.translate(...at);
  ctx.rotate(swing);
  worn(ctx, 0, 1.46 * size, 0.95 * size, { way: 'nail', sway: swing * 46, ...light });
  goggles(ctx, 0, 0.95 * size, size, { big: true, strap: 'hung', ...light });
  ctx.restore();
}
/**
 * level 0..1 = the cyan stands so high in him · grown 0..1 = the land falls away under him: roof, hill, stars · dropped 0..1 = goggles and gloves have slid down the thread to its end
 * swing = radians · line false = the thread is still a chain and somebody else draws it · only 'back' = everything but thread and things
 */
export function nobodyThere(ctx, t, { level = 0, grown = 0, dropped = 1, swing = 0, line = true, only = null } = {}) {
  ctx.drawImage(nightSky(), 0, 0);
  const zoom = mix(1, 0.4, grown);
  const h = LONE.h * mix(1, 1.1, grown);
  const him = { yaw: LONE.yaw, t, ground: 0.7, l: 1, r: 0.35, shade: 0.8, light: '#c9c4ff', turn: 0.1, nod: 0.12 * grown };
  const socket = giantAt(0, 0, 1000, { ...him, t: 0 }).back;
  const foot = [LONE.x - (socket.x * h) / 1000, mix(LONE.y, 1016, grown)];
  const cyan = '#49d9ff';
  halo(ctx, foot[0], foot[1] - 0.5 * h, mix(500, 900, level), cyan, 0.4 * level, { grain: 0.4 });
  placed(ctx, foot, zoom, [SEEN.x, SEEN.y], (c) => {
    c.drawImage(landscape(), 0, 0, 5400, 1900);
    home.house(c, SEEN.x - 960, SEEN.y + 12, 940, { from: 'corner', light: 'night', window: 1, lamp: 1 });
  });
  halo(ctx, foot[0], foot[1] - 6, mix(320, 520, grown), cyan, 0.75 * level, { flat: 0.22, grain: 0.5 });
  if (level < 1) giant(ctx, ...foot, h, him);
  if (level > 0) onItsPage(ctx, (c) => {
    giant(c, ...foot, h, { ...him, ground: 0, shell: { dark: '#0d5f9c', base: '#27b4e6', lit: '#c8f6ff', joint: '#0b3f7c', visor: '#0b1030' }, l: 1, r: 0.8, light: '#d8fbff' });
    const top = foot[1] - h * 1.02 * level;
    const wave = Array.from({ length: 41 }, (_, i) => [foot[0] - 420 + 21 * i, top + (level < 1 ? 7 * Math.sin(i * 0.9 + 6 * t) + 4 * Math.sin(i * 0.37 - 4 * t) : -20)]);
    c.save();
    c.globalCompositeOperation = 'destination-in';
    c.beginPath();
    trace(c, [...wave, [foot[0] + 420, H + 60], [foot[0] - 420, H + 60]]);
    c.fill();
    c.restore();
  });
  if (only === 'back') return;
  const top = [LONE.x, foot[1] + (socket.y * h) / 1000];
  const small = mix(1, 0.6, grown);
  const end = [top[0] + Math.sin(swing) * 210 * small, mix(LONE.end, top[1] + 230, grown)];
  if (line) {
    form(ctx, (c) => c.arc(...top, 9 * small, 0, 7), '#10143f', sh(top[0] - 9, top[1] - 9, top[0] + 4, top[1] + 4, '#8d92d6', 0.9));
    thread(ctx, top, end, { glow: 0.25, slack: 0, width: 4.4 * small });
  }
  if (dropped > 0) {
    const at = [mix(top[0], end[0], dropped), mix(top[1] - 700, end[1], dropped)];
    leftBehind(ctx, at, 230 * small, swing * 1.25, { l: 0.9, r: mix(0.4, 1, level), top: 0.4, shade: 0.7 });
  }
}
/** The things on the thread swing on for a while, seconds since they came down */
export const pendulum = (since) => (since < 0 ? 0 : 0.2 * Math.exp(-0.16 * since) * Math.sin(2.35 * since) + 0.02 * Math.sin(0.9 * since));
