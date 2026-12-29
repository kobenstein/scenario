// 6.18: the stub of a candle clock in a lab at night. A tablet rolls up, the band of numbers slips, and the bent man behind it has not moved.
import { art, clamp, flatLook, form, halo, mix, personS, s2, soft, type, W } from '../../../../bausatz/index.mjs';
import { aged, blot, dusk, faded, lineOf, page, tone } from './f_kit.mjs';
import { tablet } from './c_props.mjs';
import { body, candle, fade, rim } from './signs.mjs';

export const STUB = { x: 650, y: 930, h: 1240, age: 71 };
const TOP = STUB.y - (1 - ((STUB.age - 20) / 60) * 0.86) * STUB.h; // where the wick leaves the wax
export const WICK = [STUB.x, TOP];
const READ = TOP - 120; // height of the flame at which the number is read
const BAND = { x: 210, w: 210, gap: 236 };
const TABLE = 900;
const HIM = { x: 1370, y: 1080, h: 800 };
const OLD = aged('sky', 'white');

const glassware = () => soft('f glassware', 900, 500, (c) => {
  for (const [x, w, h, colour] of [[70, 70, 250, '#7d8fd0'], [190, 110, 170, '#c08ab0'], [330, 60, 300, '#8fa8dc'], [450, 130, 200, '#e0a890'], [610, 70, 260, '#8a7cc4'], [740, 100, 190, '#d49aa8']]) {
    form(c, (q) => q.roundRect(x - w / 2, 440 - h, w, h, 14), colour, fade(x - w / 2, 0, x + w * 0.2, 0, '#ffe6c0', 0.8), fade(x, 460, x, 440 - h * 0.6, '#2c2568', 0.8));
    form(c, (q) => q.rect(x - w * 0.2, 440 - h - 40, w * 0.4, 44), colour);
  }
  form(c, (q) => q.rect(0, 440, 900, 26), '#5a4688');
}, 9);
/** slip = the age that stands beside the flame · roll 0..1 = the tablet comes · shade 0..1 = how much his shadow speaks */
export function stubLab(ctx, t, { slip, roll, shade, lit = 1, lean = 0 }) {
  page(ctx, 'stub wall', (c) => {
    dusk(c, 880, 480, 1000, [[0, '#17163f'], [0.28, '#2f2968'], [0.55, '#6b4c8c'], [0.8, '#c17f8a'], [1, '#f6bd8c']], { flat: 0.8 });
    for (const y of [120, 420]) form(c, (q) => q.rect(-140, y, W + 280, 4), 'rgba(28,22,74,.4)');
    for (let i = 0; i < 9; i++) form(c, (q) => q.rect(-60 + i * 260, -140, 4, 1060), 'rgba(28,22,74,.34)');
  });
  ctx.drawImage(glassware(), 1090, 40, 900, 500);
  // his shadow on the wall, as crooked as he is
  const breath = 1 + 0.004 * Math.sin(t * 7.3);
  const shadow = art('f crooked shadow', 1100, 1200, (c) => { c.translate(620, 1180); c.scale(-1, 1); personS(c, 0, 0, 1130, { t: 0, look: flatLook('#2a2260'), hair: 'short', bow: 0.62, nod: -0.25, arms: 'down' }); lineOf(c, [[330, -540], [350, 0]], [[20, '#2a2260']]); });
  faded(ctx, mix(0.5, 0.92, shade), (c) => { c.save(); c.translate(1640, 1130); c.scale(breath, breath); c.drawImage(shadow, -620, -1180); c.restore(); });
  blot(ctx, HIM.x, HIM.y, 260, 26, '#1a1040', 0.7);
  ctx.save();
  ctx.translate(HIM.x, HIM.y);
  ctx.scale(-1, 1);
  personS(ctx, 0, 0, HIM.h, { t, look: OLD, hair: 'short', bow: 0.6 + 0.006 * Math.sin(t * 1.6), nod: -0.2, arms: 'pull', l: 0.12, r: 1, shade: 0.75, front: 0.8 });
  lineOf(ctx, [[196, -470], [262, 0]], [[17, '#5a3a4c'], [7, '#ffcf96', 0.8]]);
  ctx.restore();
  // the table
  page(ctx, 'stub table', (c) => {
    form(c, (q) => q.rect(-140, TABLE, W + 280, 320), '#4a3478', fade(700, TABLE - 40, 1500, 1160, '#f2ab7c', 0.95), fade(-100, 1000, 420, 960, '#1b1748', 0.8), fade(1960, 1000, 1500, 940, '#1b1748', 0.85));
    form(c, (q) => q.rect(-140, TABLE - 3, W + 280, 7), '#ffcf98', fade(-140, 0, 460, 0, '#4a3478', 1), fade(2060, 0, 1300, 0, '#4a3478', 1));
  });
  halo(ctx, STUB.x, TABLE + 70, 620, '#f0a860', 0.55 * lit, { flat: 0.2, grain: 0.5 });
  band(ctx, slip, 1 - s2(clamp(shade * 2.2))); // the numbers go out before the view leaves them at its edge
  blot(ctx, STUB.x + 30, STUB.y + 6, 330, 34, '#1a1040', 0.75);
  candle(ctx, STUB.x, STUB.y, STUB.h, { t, age: STUB.age, wide: 0.29, run: 0.8, puddle: 1, lit, flameSize: 0.185, glow: 3.4, lean: lean + 5 * Math.sin(t * 3.1) });
  // what is read: from the flame to the band
  const read = lit * 0.95;
  lineOf(ctx, [[BAND.x + BAND.w / 2 + 14, READ], [STUB.x - 96, READ]], [[7, '#ffe6a8', read]]);
  form(ctx, [[BAND.x + BAND.w / 2 + 2, READ], [BAND.x + BAND.w / 2 + 38, READ - 20], [BAND.x + BAND.w / 2 + 38, READ + 20]], '#ffe6a8');
  if (roll > 0) {
    const x = mix(2060, STUB.x + 300, roll);
    const r = 66;
    blot(ctx, x, TABLE + 62, 90, 14, '#1a1040', 0.75);
    tablet(ctx, x, TABLE + 60 - r, r, { tilt: 1, turn: -(2060 - x) / r + 0.4, light: [-0.8, -0.5], lit: 0.9 });
    form(ctx, (c) => c.arc(x, TABLE + 60 - r, r, 0, 7), null, rim((c) => c.arc(x, TABLE + 60 - r, r, 0, 7), '#fff6dc', 8, 0.5));
  }
}
/** The band of numbers, a strip of brass that hangs in a holder. slip = age beside the flame */
function band(ctx, slip, words = 1) {
  const [l, r] = [BAND.x - BAND.w / 2, BAND.x + BAND.w / 2];
  body(ctx, (c) => c.rect(l, -140, BAND.w, 1040), '#33265e', fade(r + 30, 0, l + 60, 0, '#a8668a', 0.75), fade(l, 0, l + 90, 0, '#191546', 0.85));
  ctx.save();
  ctx.beginPath();
  ctx.rect(l, -140, BAND.w, 1040);
  ctx.clip();
  const y = (age) => READ + ((age - slip) / 15) * BAND.gap; // younger numbers hang higher
  for (let year = -30; year <= 120; year += 3) {
    const at = y(year);
    if (at < -60 || at > 940) continue;
    const main = year % 15 === 0;
    lineOf(ctx, [[r, at], [r - (main ? 62 : 32), at]], [[main ? 7 : 4, '#f0c27a']]);
    const close = clamp(1 - Math.abs(at - READ) / 110); // the one beside the flame lights up
    const seen = clamp((1.5 - Math.abs(at - READ) / BAND.gap) * 3) * words; // the far ones fade before the edge of the page cuts them
    if (main && year > 0 && seen > 0) type(ctx, String(year), l + 78, at + 34 + 6 * close, { size: 88 + 26 * s2(close), align: 'center', color: tone('#a98cb8', '#fff0c0', close), a: seen });
  }
  ctx.restore();
  for (const at of [40, 830]) { // the two clips that hold it
    body(ctx, (c) => c.roundRect(l - 16, at, BAND.w + 32, 38, 6), '#b57c3c', fade(r + 20, 0, l, 0, '#ffe2a0', 0.8));
  }
}
