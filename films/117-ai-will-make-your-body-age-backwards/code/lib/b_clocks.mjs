// Station B, 2.19 to 2.21: a hall of stone with candle clocks, an arch with the morning behind it, and a certificate cut into the wall.
import { art, blob, form, halo, lin, mix, P, q4, s2, type } from '../../../../bausatz/index.mjs';
import { box, clipTo, faded, shot } from './b_kit.mjs';
import { hill } from './b_hill.mjs';
import { ageBand, body, candle, fade, rim } from './signs.mjs';

// the wall and the arch in it are far away, the candles stand near: both grow at their own pace when the camera goes in
export const ARCH = { x: 700, y: 96, w: 800, h: 640 };
const HILL = 0.4; // size of the hill in the arch
const FOOT = 880;
export const TALL = { x: 520, h: 700 };
const archPath = ({ x, y, w, h }) => (c) => { c.moveTo(x, y + h); c.lineTo(x, y + h * 0.42); c.ellipse(x + w / 2, y + h * 0.42, w / 2, h * 0.42, 0, Math.PI, 0); c.lineTo(x + w, y + h); c.closePath(); };

/** far, front = framings of the wall and of the candles · age of the tall candle · title 0..1 with melt 0..1 · slab 0..1 light on the certificate · see = options of the hill · calm 0..1 = the candles are there, 0 when they lie behind us */
export function clockHall(ctx, t, { far, front, age, band = 1, title, melt = 0, lean = 0, run = 0.5, see, flameBig = 1, small = 1, calm = 1 }) {
  shot(ctx, far, (c) => {
    hillInArch(c, t, see);
    c.drawImage(wall(), -1300, -200, 3500, 1500);
  });
  faded(ctx, calm, (q) => shot(q, front, (c) => {
    if (title > 0 && melt < 1) waxTitle(c, t, title, melt);
    if (small > 0) tubeCandle(c, t, small);
    halo(c, TALL.x, 700, 900, '#e09a3c', 0.4, { grain: 0.4 });
    if (band > 0) ageBand(c, TALL.x - TALL.h * 0.15 - TALL.h * 0.13, FOOT, TALL.h, { side: -1, amount: band, mark: age, tone: 1 });
    candle(c, TALL.x, FOOT, TALL.h, { t, age, run, lean, flameSize: 0.19 * flameBig, wide: 0.3, glow: 3 });
  }));
}
function hillInArch(ctx, t, see) {
  ctx.save();
  clipTo(ctx, archPath(ARCH));
  const cam = archCam;
  form(ctx, box(ARCH.x, ARCH.y, ARCH.w, ARCH.h), '#2f4294');
  shot(ctx, cam, (c) => hill(c, t, see));
  ctx.restore();
}
/** Where the page of the hill lies in the arch: its lower edge on the sill */
const archCam = { s: HILL, x: ARCH.x + 16, y: ARCH.y + ARCH.h - HILL * 1090 };
/** The framing of the wall in which the hill is exactly the page */
export const INTO_HILL = { s: 1 / HILL, x: -archCam.x / HILL, y: -archCam.y / HILL };

const wall = () => art('b hall wall', 3500, 1500, (c) => {
  c.translate(1300, 200);
  c.save();
  c.beginPath();
  c.rect(-1300, -200, 3500, 1500);
  archPath(ARCH)(c);
  c.clip('evenodd');
  form(c, box(-1300, -200, 3500, 1500), '#1d4f64', fade(700, 0, -900, 0, '#143a5c', 0.8), fade(ARCH.x + ARCH.w, 0, 2200, 0, '#0c2744', 0.9), fade(0, 740, 0, 1200, '#0f2c48', 0.75), fade(0, 160, 0, -220, '#0c2744', 0.85));
  for (let row = 0; row < 9; row++) for (let i = 0; i < 12; i++) { // stones
    const [x, y] = [-1300 + i * 300 + (row % 2) * 150, -160 + row * 104];
    if (x < 480 && x > -1010 && y > 60 && y < 740) continue;
    if (x + 296 > ARCH.x - 60 && x < ARCH.x + ARCH.w + 60) continue;
    form(c, box(x + 3, y + 3, 294, 98), ['rgba(120,190,190,.07)', 'rgba(8,24,50,.13)', 'rgba(240,190,130,.06)'][(i * 5 + row * 3) % 3]);
  }
  const edge = archPath({ x: ARCH.x - 34, y: ARCH.y - 34, w: ARCH.w + 68, h: ARCH.h + 34 });
  const frame = (q) => { edge(q); archPath(ARCH)(q); };
  c.save();
  c.beginPath();
  frame(c);
  c.clip('evenodd');
  form(c, edge, '#c98f6c', fade(ARCH.x + ARCH.w + 34, 0, ARCH.x + ARCH.w * 0.4, 0, '#7a4f68', 0.8), rim(archPath(ARCH), '#ffe3a8', 16, 0.9));
  c.restore();
  c.restore();
  form(c, box(ARCH.x - 60, ARCH.y + ARCH.h, ARCH.w + 120, 30), '#f0c48c', fade(0, ARCH.y + ARCH.h + 30, 0, ARCH.y + ARCH.h, '#8a5a68', 0.7));
  // floor with the light of the morning
  form(c, box(-1300, 836, 3500, 600), '#27455e', fade(0, 1200, 0, 836, '#0a1f3a', 0.85), fade(-1300, 0, 300, 0, '#0f2c48', 0.4));
  form(c, [[ARCH.x + 20, 836], [ARCH.x + ARCH.w - 60, 836], [ARCH.x + ARCH.w - 420, 1200], [ARCH.x - 560, 1200]], 'rgba(255,205,140,.34)', fade(0, 1200, 0, 900, '#27455e', 0.8));
  certificate(c);
}, 1.25);

/** Letters cut into stone: a dark edge above, a lit one below */
const cut = (c, text, x, y, style) => {
  type(c, text, x + 2, y + 3, { ...style, color: '#f6d6a4' });
  type(c, text, x - 1, y - 2, { ...style, color: '#241c3c' });
  type(c, text, x, y, { ...style, color: '#4b3a5c' });
};
function certificate(c) {
  const [x, y, w, h] = [-880, 84, 1020, 660];
  form(c, box(x + 26, y + 30, w, h), 'rgba(6,20,40,.6)');
  const slab = (q) => q.roundRect(x, y, w, h, 10);
  body(c, slab, '#b79a86', fade(x, 0, x + w * 0.8, 0, '#6a5a78', 0.85), fade(0, y + h, 0, y + h * 0.4, '#5a4a70', 0.7), rim(slab, '#ffe6b8', 14, 0.8));
  c.save();
  c.lineWidth = 4;
  c.strokeStyle = '#5a486a';
  c.strokeRect(x + 36, y + 36, w - 72, h - 72);
  c.lineWidth = 2;
  c.strokeRect(x + 50, y + 50, w - 100, h - 100);
  c.restore();
  const style = { align: 'center', weight: 700, font: 'sans' };
  cut(c, 'CERTIFICATE OF BIRTH', x + w / 2, y + 160, { ...style, size: 48, sp: 11 });
  cut(c, 'BORN', x + w / 2, y + 258, { ...style, size: 32, sp: 12 });
  cut(c, 'March 14, 1966', x + w / 2, y + 408, { size: 142, align: 'center' });
  form(c, (q) => q.arc(x + w / 2, y + 526, 56, 0, 7), '#8a7282', fade(x + w / 2 + 50, y + 570, x + w / 2 - 40, y + 480, '#e8c8a0', 0.7));
  form(c, (q) => q.arc(x + w / 2, y + 526, 40, 0, 7), '#6a566c');
  form(c, Array.from({ length: 16 }, (_, i) => [x + w / 2 + Math.cos(i * 0.3927) * (i % 2 ? 14 : 32), y + 526 + Math.sin(i * 0.3927) * (i % 2 ? 14 : 32)]), '#c9ab94');
}
/** The second one: its wax stands on a tube of blood */
function tubeCandle(c, t, u) {
  const x = 1580;
  const lift = (1 - q4(u)) * 760;
  c.save();
  c.translate(0, lift);
  form(c, box(x - 92, 846, 184, 40), '#8a5a4c', fade(x + 92, 0, x - 60, 0, '#3a2648', 0.8));
  const tube = (q) => { q.moveTo(x - 58, 560); q.lineTo(x - 58, 806); q.arc(x, 806, 58, Math.PI, 0, true); q.lineTo(x + 58, 560); q.closePath(); };
  halo(c, x, 720, 300, P.amber, 0.45);
  body(c, tube, '#e08a24', fade(x - 58, 0, x + 10, 0, '#ffd27a', 0.9), fade(x + 58, 0, x, 0, '#8a3c18', 0.8), rim(tube, '#fff0c0', 7, 0.7));
  form(c, box(x - 40, 600, 11, 190), 'rgba(255,250,224,.75)');
  for (const s of [-1, 1]) form(c, [[x + s * 50, 850], [x + s * 84, 850], [x + s * 74, 700], [x + s * 60, 700]], '#c98f4c', fade(0, 850, 0, 700, '#6a3a48', 0.6));
  candle(c, x, 566, 330, { t: t + 4, age: 52, run: 0.7, wide: 0.42, puddle: 1, flameSize: 0.26, glow: 2.6 });
  c.restore();
}
/** „aging clocks", poured in wax: the letters run in from left to right and drip */
function waxTitle(c, t, u, melt) {
  const x = 770;
  const y = 330;
  faded(c, 1 - s2(lin(0.3, 1, melt)), (q) => {
    q.translate(0, melt ** 2 * 140);
    q.save();
    q.beginPath();
    q.rect(x - 40, 0, mix(0, 780, s2(u)), 900);
    q.clip();
    const style = { size: 172 };
    type(q, 'aging', x, y, { ...style, color: '#7a3f3c' });
    type(q, 'clocks', x + 96, y + 158, { ...style, color: '#7a3f3c' });
    type(q, 'aging', x - 3, y - 5, { ...style, color: '#fff0c8' });
    type(q, 'clocks', x + 93, y + 153, { ...style, color: '#fff0c8' });
    q.restore();
    for (const [dx, dy, long, at] of [[36, 0, 46, 0.2], [148, 46, 60, 0.35], [214, 0, 34, 0.42], [330, 44, 74, 0.5], [120, 158, 54, 0.4], [250, 158, 88, 0.55], [372, 158, 44, 0.66]]) {
      const go = s2(lin(at, at + 0.5, u)) * long * (1 + 0.12 * Math.sin(t + dx) + melt * 1.6);
      if (go < 3) continue;
      const [px, py] = [x + dx, y + dy - 8];
      form(q, (p) => blob(p, [[px - 5, py], [px + 5, py], [px + 3.4, py + go * 0.6], [px + 6.5, py + go], [px, py + go + 8], [px - 6.5, py + go], [px - 3.4, py + go * 0.6]]), '#fff0c8', fade(px + 7, 0, px - 3, 0, '#c98a5c', 0.7));
    }
  });
}
export { FOOT };
