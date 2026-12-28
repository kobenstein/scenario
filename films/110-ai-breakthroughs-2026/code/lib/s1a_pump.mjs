// Row 1.23: an old pump as high as a house, its glass cylinder full of light. How high it stands is what one good answer costs. It falls to one part in 725, drawn to scale: 725 px and then 1 px.
import {
  art, blob, circlePts, clamp, form, H, halo, lin, limb, memo, mix, osc, personF, plate, prng, q4, rgba, s2, scaled, sh, soft, trace, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { ALL, box, still } from './s1a_parts.mjs';
import { line } from './line.mjs';
import { LINE, WHO } from './look.mjs';
import { driveway, plateOnScreen } from './s1a_street.mjs';

/** The cylinder: x of its middle, half its width, upper and lower edge of the light. The two edges are exactly 725 px apart */
export const GLASS = { x: 560, half: 142, top: 214, low: 939 };
const SIGN = { x: 214, y: 38, w: 692, h: 140 };
const night = () => memo('1a pump night', () => plate(W + 120, H + 120, (x, y) => clamp(0.12 + 0.5 * Math.exp(-Math.hypot((x - 620) * 0.8, y - 640) / 620) + 0.16 * (y / H)), [[0, '#04101d'], [0.3, '#0a2c3b'], [0.6, '#17586a'], [1, '#7ad0cf']], { grain: 0.24, seed: 23 }));
const place = () => art('1a pump place', W + 120, H + 120, (c) => {
  c.drawImage(night(), 0, 0);
  c.translate(60, 60);
  const random = prng(12);
  for (let i = 0; i < 90; i++) form(c, circlePts(random() * W, random() * 520, mix(0.7, 2.4, random() ** 3), 8), rgba('#d9f6ee', mix(0.25, 0.8, random())));
  // a low house and a roof over the pumps, far behind
  form(c, [[1180, 860], [1180, 706], [1240, 668], [1790, 668], [1850, 706], [1850, 860]], '#0b2734', sh(1000, 760, 1500, 760, '#3f8f94', 0.45));
  for (const x of [1290, 1420, 1660]) form(c, box(x, 742, 62, 54), x === 1420 ? '#ffd894' : '#123c49');
  form(c, limb([[1500, 860], [1500, 600]], [6, 5], 8), '#0d2f3c');
  form(c, box(-60, 858, W + 120, 300), '#0f3442', sh(500, 870, 1300, 1080, '#5fb7b6', 0.5), sh(W, H + 60, 1000, 900, '#041019', 0.8));
  for (let i = -9; i < 12; i++) form(c, [[620 + i * 90, 858], [623 + i * 90, 858], [640 + i * 330, H + 60], [628 + i * 330, H + 60]], 'rgba(3,14,24,0.4)');
  for (const y of [880, 916, 978]) form(c, box(-60, y, W + 120, 3 + (y - 860) * 0.03), 'rgba(3,14,24,0.4)');
}, 1);
/** Body of the pump without the light */
const pump = () => art('1a pump', 760, H + 80, (c) => {
  c.translate(60, 0);
  const { half, low, top } = GLASS;
  const x = 320; // middle inside this drawing
  form(c, (q) => blob(q, [[x - 236, low + 10, 1], [x + 236, low + 10, 1], [x + 262, H + 90, 1], [x - 262, H + 90, 1]], { k: 0.1 }), '#8a3f6a', sh(x - 60, low - 60, x - 80, low + 120, '#ffe0ea', 0.5), sh(x + 300, H, x + 60, H, '#2b1238', 0.75));
  form(c, (q) => q.roundRect(x - 214, low + 6, 428, 30, 12), '#c9b7c9', sh(x, low - 20, x, low + 30, '#f6fffb', 0.7));
  form(c, (q) => q.roundRect(x - half - 40, top - 32, 2 * half + 80, 32, 10), '#c9b7c9', sh(x, top + 20, x, top - 24, '#f6fffb', 0.7));
  for (const side of [-1, 1]) form(c, limb([[x + side * (half + 26), top - 4], [x + side * (half + 26), low + 10]], [9, 9], 8), '#7d8f9c', sh(x, 0, x + side * (half + 34), 0, '#e6fff8', 0.7));
}, 1);
const hose = () => soft('1a near hose', 620, H + 100, (c) => {
  form(c, limb([[640, 40], [420, 160], [330, 420], [380, 740], [300, 980], [120, 1190]], [44, 43, 42, 41, 41, 40], 90), '#0a1a2a', sh(120, 500, 390, 520, '#5cbab8', 0.5));
  form(c, limb([[404, 180], [352, 300]], [48, 47], 10), '#5c3154', sh(260, 240, 390, 260, '#f5bcd2', 0.6));
}, 9);
/** Rolling figures behind little windows, like on an old counter */
function counter(ctx, x, y, size, value, digits) {
  const [w, h] = [size * 0.68, size * 1.12];
  for (let i = 0; i < digits; i++) {
    const unit = 10 ** (digits - 1 - i);
    const raw = value / unit;
    const turn = i === digits - 1 ? raw % 10 : Math.floor(raw) % 10 + Math.max(0, ((value % unit) / unit - 0.9) * 10);
    const left = x + i * (w + size * 0.06);
    form(ctx, (c) => c.roundRect(left, y - h, w, h, size * 0.09), '#f1eadb', sh(left, y - h - 20, left, y - h * 0.62, '#6f7f8a', 0.75), sh(left, y + 20, left, y - h * 0.34, '#6f7f8a', 0.6));
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(left, y - h, w, h, size * 0.09);
    ctx.clip();
    const whole = Math.floor(turn);
    for (const next of [0, 1]) type(ctx, String((whole + next) % 10), left + w / 2, y - h * 0.2 + (next - (turn - whole)) * -h * 1, { size, align: 'center', color: '#1a2436' });
    ctx.restore();
  }
  return digits * (w + size * 0.06);
}
export const levelAt = (t, { falls, less }) => { const u = lin(falls, less, t); return u >= 1 ? 1 / 725 : Math.max(1 / 725, Math.exp(-Math.log(725) * (0.72 * u ** 1.25 + 0.28 * s2(u)))); };

/** when = { start, one, good, answer, falls, cheaper, less: the film is all that is left, year, half } */
export function pumpNight(ctx, t, when, { sign = true, film = true } = {}) {
  const level = levelAt(t, when);
  const { x, half, top, low } = GLASS;
  const y = low - (low - top) * level;
  ctx.drawImage(place(), -60, -60);
  const bright = (0.42 + 0.58 * level ** 0.42) * (1 + 0.09 * (1 - level) * Math.sin(t * 5.2)); // the less is left, the more restless it burns
  halo(ctx, x, (y + low) / 2, 880, '#9ff5ec', 0.62 * bright, { flat: 1 });
  // the floor gets its light from the cylinder
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  form(ctx, (c) => c.ellipse(x + 200, 990, 1000, 120, 0, 0, 6.29), null, sh(x, 990, x + 1050, 1000, '#7fe6df', 0.55 * bright, 1.1));
  ctx.restore();
  // you, as small as the thing is high. The lower the light, the longer your shadow
  const [px, py, h] = [1160, 1006, 232];
  const long = mix(300, 1500, s2(1 - level) ** 1.4);
  form(ctx, [[px - 26, py - 4], [px + 22, py + 6], [px + long, py + 6 + long * 0.075], [px + long, py - 4 + long * 0.02], [px + long * 0.4, py - 8]], rgba('#020b14', 0.66));
  ctx.drawImage(pump(), x - 380, 0, 760, H + 80);
  // glass
  form(ctx, box(x - half, top, 2 * half, low - top), 'rgba(120,214,214,0.14)', sh(x - half - 30, 0, x - half + 50, 0, '#d9fff8', 0.5), sh(x + half + 30, 0, x + half - 40, 0, '#d9fff8', 0.35));
  if (film) {
    if (level > 0.004) {
      const wave = (px2) => 4 * Math.sin(px2 * 0.04 + t * 9) * clamp(level * 9);
      const surface = Array.from({ length: 21 }, (_, i) => { const sx = x - half + 6 + (i / 20) * (2 * half - 12); return [sx, y + wave(sx)]; });
      ctx.save();
      ctx.beginPath();
      trace(ctx, [...surface, [x + half - 6, low], [x - half + 6, low]]);
      ctx.clip();
      form(ctx, box(x - half, y - 12, 2 * half, low - y + 14), '#c9fff4', sh(x - half - 20, 0, x - 30, 0, '#5fd8d8', 0.55), sh(x + half + 20, 0, x + 40, 0, '#4fc4cc', 0.6), sh(x, low + 40, x, low - 220, LINE.light, 0.35));
      const random = prng(9);
      for (let i = 0; i < 34; i++) { const [a, b, c, d] = [random(), random(), random(), random()]; const by = low - (((b + t * mix(0.12, 0.4, c)) % 1)) * (low - top); if (by > y + 14) form(ctx, circlePts(x - half + 20 + a * (2 * half - 40) + 5 * Math.sin(t * 3 + i), by, mix(3, 9, d), 14), 'rgba(255,255,255,0.75)'); }
      ctx.restore();
      form(ctx, limb(surface, [3, 5, 3], 30), '#ffffff');
    } else {
      halo(ctx, x, low, 210, LINE.light, 0.75, { flat: 0.24 });
      form(ctx, box(x - half + 6, low - 1, 2 * half - 12, 1), '#ffffff');
    }
  }
  for (const [dx, w] of [[-half + 22, 16], [-half + 50, 6], [half - 30, 9]]) form(ctx, box(x + dx, top + 16, w, low - top - 36), 'rgba(255,255,255,0.22)');
  // marks on the glass
  for (let i = 0; i <= 10; i++) form(ctx, box(x + half - (i % 5 ? 26 : 44), top + i * 72.5 - 1.5, i % 5 ? 26 : 44, 3), 'rgba(12,44,58,0.7)');
  personF(ctx, px, py, h, { ...WHO.you, hood: 1, t, back: 0, turn: -0.75, nod: mix(0.75, -0.1, 1 - level), l: 0.35 + 0.65 * bright, r: 0, shade: 0.85 });
  if (sign) signBoard(ctx, SIGN, t, when);
  // the counter beside it
  const shown = s2(lin(when.falls - 0.35, when.falls + 0.05, t));
  if (shown > 0) {
    ctx.save();
    ctx.globalAlpha *= shown;
    ctx.translate(60 * (1 - shown), 0);
    const value = Math.min(725, 1 / level);
    const wide = counter(ctx, 1010, 452, 250, value >= 724.5 ? 725 : value, 3);
    type(ctx, '×', 1010 + wide + 8, 420, { size: 210, color: '#e9fff8' });
    const cheap = q4(lin(when.cheaper - 0.1, when.cheaper + 0.35, t));
    if (cheap > 0) { ctx.save(); ctx.beginPath(); ctx.rect(1000, 470, 800, 112); ctx.clip(); type(ctx, 'CHEAPER', 1008, 566 + 110 * (1 - cheap), { size: 124, sp: 6, color: '#e9fff8' }); ctx.restore(); }
    const under = q4(lin(when.less - 0.1, when.less + 0.35, t));
    if (under > 0) { ctx.save(); ctx.beginPath(); ctx.rect(1000, 598, 800, 60); ctx.clip(); type(ctx, 'UNDER 18 MONTHS', 1012, 642 + 60 * (1 - under), { size: 46, font: 'sans', weight: 700, sp: 3, color: '#8fe6e2' }); ctx.restore(); }
    ctx.restore();
  }
  ctx.drawImage(hose(), 1560 + osc(t, 5), -40, 620, H + 100);
}
function signBoard(ctx, { x, y, w, h }, t, when, u = 1) {
  form(ctx, (c) => c.roundRect(x + 8, y + 10, w, h, 16), rgba('#020b14', 0.5));
  form(ctx, (c) => c.roundRect(x, y, w, h, 16), '#e4dcec', sh(x + w * 0.4, y + h + 60, x + w * 0.4, y + 10, '#c9fff4', 0.6), sh(x + w * 1.1, y - 20, x + w * 0.5, y + h * 0.6, '#8f86b0', 0.6));
  ctx.lineWidth = Math.max(3, h * 0.03);
  ctx.strokeStyle = '#3c3560';
  ctx.beginPath();
  ctx.roundRect(x + h * 0.08, y + h * 0.08, w - h * 0.16, h * 0.84, 10);
  ctx.stroke();
  const style = { size: 74, font: 'sans', weight: 800, sp: 1 };
  const text = ['ONE', 'GOOD', 'ANSWER'];
  const said = [when.one, when.good, when.answer];
  const gap = 24;
  const widths = text.map((word) => widthOf(ctx, word, style));
  const all = widths.reduce((sum, one) => sum + one, 2 * gap);
  const k = Math.min(1, (w - h * 0.5) / all);
  let px = x + w / 2 - (all * k) / 2;
  text.forEach((word, i) => {
    const a = s2(lin(said[i] - 0.1, said[i] + 0.16, t)) * u;
    ctx.save();
    ctx.translate(px, y + h / 2 + 26 * k);
    ctx.scale(k, k);
    type(ctx, word, 2, 3, { ...style, color: '#ffffff', a });
    type(ctx, word, 0, 0, { ...style, color: '#2b2450', a });
    ctx.restore();
    px += (widths[i] + gap) * k;
  });
}

/** 1.22 ⇒ 1.23: the plate rises off the car, and the night comes with it. It is the sign on top of the pump */
export function plateToSign(ctx, u, { after, t }, was, when) {
  if (u >= 1) { after(ctx); return; }
  const v = q4(lin(0, 0.92, u));
  const old = plateOnScreen(t, was);
  const now = Object.fromEntries(Object.keys(SIGN).map((key) => [key, mix(old[key], SIGN[key], v)]));
  const picture = still(0, (c) => pumpNight(c, t, when, { sign: false }));
  // the street stays as far as it goes, the pump stands up from below
  driveway(ctx, t, was);
  const rise = s2(lin(0.02, 0.7, u));
  const edge = mix(H + 40, -80, rise);
  ctx.save();
  ctx.beginPath();
  trace(ctx, [[-60, edge + 50], [W * 0.3, edge], [W * 0.72, edge + 30], [W + 60, edge - 20], [W + 60, H + 60], [-60, H + 60]]);
  ctx.clip();
  form(ctx, ALL, '#04101d');
  ctx.drawImage(picture, 0, 300 * (1 - q4(lin(0.02, 0.95, u))));
  ctx.restore();
  signBoard(ctx, now, t, when, s2(lin(0.6, 1, u)));
  const gone = 1 - s2(lin(0.1, 0.55, u));
  if (gone > 0) { // 27 fades out of the metal
    ctx.save();
    ctx.globalAlpha *= gone;
    ctx.translate(now.x + now.w / 2, now.y + now.h / 2);
    const k = now.h / 92;
    ctx.scale(k, k);
    type(ctx, '27', 7, 33, { size: 92, font: 'sans', weight: 800, sp: 14, align: 'center', color: '#2b2450' });
    ctx.restore();
  }
}
/** The film of light on the bottom of the cylinder as a line, for the way out into the field */
export const filmLine = (t) => [[GLASS.x - GLASS.half + 6, GLASS.low - 0.5], [GLASS.x + GLASS.half - 6, GLASS.low - 0.5 + 0 * t]];
export const drawFilm = (ctx, pts, t) => { scaled(ctx, 0, 0, 1, (c) => line(c, pts, { t, w: 4 })); };
