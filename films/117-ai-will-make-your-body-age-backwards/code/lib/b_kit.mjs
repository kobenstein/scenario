// Station B, what several of its pictures use: a bulb, the words of a clip that is only heard, a hung sheet of light.
import fs from 'node:fs';
import { art, form, H, halo, lin, mixHex, P, s2, W } from '../../../../bausatz/index.mjs';

import { faded } from './c_kit.mjs';
export { box, boxPts, carry, clipTo, dive, faded, ground, HOME, near, on, push, shot, shrink, through } from './c_kit.mjs';

export const TAU = 2 * Math.PI;
const CLIPS = JSON.parse(fs.readFileSync(new URL('../audio/clips_cfg.json', import.meta.url), 'utf8'));
/** The words of a clip that is only heard, for words(): [{ w, t }], each with the second of the film in which it is spoken */
export function clipWords(T, id) {
  const { transcript, word_t: starts } = CLIPS[id];
  const { start } = T.clip(id);
  return transcript.split(' ').map((w, i) => ({ w, t: start + starts[i] }));
}

/** The light of the evening over a finished page: warm around (x, y), violet towards the edges, deep 0..1 = how much darker, a 0..1 = how much of it is there */
export function evening(ctx, x, y, deep, a = 1) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(art(`b evening ${x} ${y} ${deep}`, 480, 270, (c) => {
    c.scale(0.25, 0.25);
    const g = c.createRadialGradient(x, y, 160, x, y, 1250);
    for (const [at, colour] of [[0, '#fff0d8'], [0.45, '#d8a8a8'], [1, '#6a4a9c']]) g.addColorStop(at, mixHex('#ffffff', colour, deep));
    c.fillStyle = g;
    c.fillRect(0, 0, W, H);
  }), 0, 0, W, H);
  ctx.restore();
}

/** A round bulb of a fair, r = px radius, on 0..1 */
export function bulb(ctx, x, y, r, on = 1, colour = P.g1) {
  if (on > 0.02) halo(ctx, x, y, r * 5.4, P.amber, 0.62 * on, { grain: 0.2 });
  const glass = (lit) => ctx.drawImage(art(`b bulb ${colour} ${lit}`, 40, 40, (c) => {
    form(c, (q) => q.arc(20, 20, 16, 0, 7), lit ? colour : '#5a3a52');
    form(c, (q) => q.arc(16, 15, 6, 0, 7), lit ? '#ffffff' : '#9a7486');
  }), x - r * 1.25, y - r * 1.25, r * 2.5, r * 2.5);
  const hot = s2(lin(0.28, 0.72, on)); // it comes on softly, never in a single picture
  if (hot < 1) glass(false);
  if (hot > 0) faded(ctx, hot, () => glass(true));
}
/** A rope from one point to another that hangs through by `sag` px */
export function rope(ctx, [x0, y0], [x1, y1], sag, colour = '#2a1a44', wide = 4) {
  ctx.save();
  ctx.strokeStyle = colour;
  ctx.lineWidth = wide;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + 2 * sag, x1, y1);
  ctx.stroke();
  ctx.restore();
}
/** n places on that rope */
export const onRope = ([x0, y0], [x1, y1], sag, n) => Array.from({ length: n }, (_, i) => {
  const u = (i + 0.5) / n;
  return [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + 4 * sag * u * (1 - u)];
});
