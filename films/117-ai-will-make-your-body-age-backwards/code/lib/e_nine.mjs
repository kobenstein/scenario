// 6.13 to 6.15: one man, one day, nine shadows. Also where the picture of his clip hangs as a window in the same wall.
import { art, clamp, flatLook, form, halo, H, mix, personS, plate, s2, type, W } from '../../../../bausatz/index.mjs';
import { MATT } from './e_dog.mjs';
import { faded, lineOf, near } from './e_kit.mjs';
import { body, fade } from './signs.mjs';

/** What the nine tests of 6.15 say, from the lowest to the highest */
export const NINE = [43, 45, 48, 56, 57, 57, 60, 61, 61];
export const FRAME = [1130, 96, 700]; // the window the clip closes into: left upper corner and width, 16:9
const FLOOR = 862;
/** Middle of shadow i on the wall and where he stands */
export const shadowX = (i) => 430 + i * 150;
const HE = { x: 196, y: 968, h: 780 };
const wall = () => art('e long wall', W + 240, H + 240, (c) => {
  c.drawImage(plate(W + 240, H + 240, (x, y) => 0.3 + 0.7 * near(x - 120, y - 120, 900, 260, 1500, 0.7, 1.1), [[0, '#a48cb8'], [0.4, '#dbb4b4'], [0.75, '#f8dcbc'], [1, '#fff4dc']], { grain: 0.26, seed: 171 }), 0, 0);
  c.translate(120, 120);
  for (const x of [120, 660, 1200, 1740]) form(c, [[x, -120], [x + 4, -120], [x + 4, FLOOR], [x, FLOOR]], '#c9a0ae', fade(x, 0, x + 4, 0, '#fff4dc', 0.4));
  form(c, [[-120, FLOOR], [W + 120, FLOOR], [W + 120, 1200], [-120, 1200]], '#a88ab0', fade(900, FLOOR, 500, 1140, '#fbd9b4', 0.85));
  form(c, [[-120, FLOOR - 26], [W + 120, FLOOR - 26], [W + 120, FLOOR + 4], [-120, FLOOR + 4]], '#8f6f9c', fade(900, 0, -100, 0, '#f3cdb8', 0.7));
}, 1);
/** One shadow: the older the number, the more bent and shorter it is. Its tone goes from violet to dark plum */
function shade(c, i, age) {
  const old = clamp((age - 43) / 18);
  const tone = ['#7a63a8', '#74599f', '#6d5096', '#5f3f86', '#5a3a80', '#563678', '#4b2c6c', '#462866', '#412460'][i];
  const h = mix(560, 480, old);
  personS(c, 0, 0, h, { t: 0, look: flatLook(tone), hair: 'short', bow: 0.02 + 0.66 * old ** 1.2, nod: -0.5 * old, arms: 'down' });
  if (old > 0.6) lineOf(c, [[h * 0.13, -h * 0.6], [h * 0.215, -h * 0.4], [h * 0.23, 0]], [[13, tone]]); // the oldest ones lean on a stick
}
const shadowArt = (i) => art(`e shadow ${i}`, 520, 640, (c) => { c.translate(200, 610); shade(c, i, NINE[i]); });
/**
 * sun 0..1 = its way over the wall from left to right · cast(i) 0..1 = shadow i has stayed on the wall · count(i) 0..1 = its number · span 0..1 = the bracket over all nine · said 0..1 = its words
 * pane 0..1 = the window that is left of the clip
 */
export function nineShadows(ctx, t, { sun, cast, count, span, said, pane = 0 }) {
  ctx.drawImage(wall(), -120, -120);
  const [sx, sy] = [mix(-260, W + 260, sun), 330 - 250 * Math.sin(Math.PI * sun)];
  if (sun > 0 && sun < 1) {
    halo(ctx, sx, sy, 640, '#ffe29a', 0.85, { grain: 0.35 });
    form(ctx, (c) => c.arc(sx, sy, 76, 0, 7), '#ffd873', fade(sx - 50, sy - 70, sx + 40, sy + 60, '#fffbe6', 0.8));
  }
  if (pane > 0) { const [x, y, w] = FRAME; faded(ctx, pane, (c) => { body(c, (q) => q.rect(x - 20, y - 20, w + 40, (w * 9) / 16 + 40), '#8a5f8c', fade(x, y, x + w, y + 400, '#ffd9b4', 0.7)); body(c, (q) => q.rect(x, y, w, (w * 9) / 16), '#e9d4e0', fade(x, y + 390, x + w, y, '#fff8e8', 0.85)); }); }
  // the moving shadow while the sun goes over him, then the nine that stay
  for (let i = 0; i < 9; i++) {
    const on = cast(i);
    if (on <= 0) continue;
    ctx.save();
    ctx.globalAlpha *= 0.86 * clamp(on * 1.6);
    ctx.translate(mix(HE.x + 60, shadowX(i), s2(on)), FLOOR - 2);
    ctx.transform(1, 0, -0.5 * (1 - s2(on)), 1, 0, 0);
    ctx.drawImage(shadowArt(i), -200, -610);
    ctx.restore();
    const n = count(i);
    if (n > 0) type(ctx, String(NINE[i]), shadowX(i) + 4, 236 + 14 * (1 - n), { size: 104 + (i % 8 ? 0 : 22 * said), align: 'center', color: i === 0 || i === 8 ? '#8a2f6a' : '#3a2a6e', a: n });
  }
  if (span > 0) {
    const [a, b] = [shadowX(0) - 40, mix(shadowX(0) - 40, shadowX(8) + 50, span)];
    lineOf(ctx, [[a, 138], [a, 112], [b, 112], ...(span > 0.98 ? [[b, 138]] : [])], [[9, '#8a2f6a']]);
    if (said > 0) {
      ctx.save();
      type(ctx, 'almost twenty years', (shadowX(0) + shadowX(8)) / 2, 88 + 10 * (1 - said), { size: 78, align: 'center', color: '#8a2f6a', a: said });
      ctx.restore();
    }
  }
  form(ctx, (c) => c.ellipse(HE.x + 10, HE.y + 2, 150, 17, 0, 0, 7), 'rgba(50,24,80,.35)');
  const side = mix(1, 0.4, s2(clamp(sun * 2 - 0.5)));
  personS(ctx, HE.x, HE.y, HE.h, { t, look: MATT, hair: 'short', arms: 'down', nod: 0.08 + 0.2 * Math.sin(Math.PI * sun), l: mix(1, 0.3, sun) * side, r: 0.8, shade: 0.55 });
}
