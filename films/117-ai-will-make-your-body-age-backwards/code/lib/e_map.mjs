// The paper map of 5.27: a town whose streets were the ropes of a body, a route that avoids every flight of stairs, and the straight line over all of them.
import { art, clamp, form, H, halo, lin, memo, mix, mixHex, morph, plate, prng, q4, s2, scaled, spline, W } from '../../../../bausatz/index.mjs';
import { faded, lamplight, lineOf, near, smooth } from './e_kit.mjs';
import { body, fade, rim } from './signs.mjs';

/** The town's streets as short pieces [[ax, ay], [bx, by], width], as many as ropeBody() has ropes */
export const streets = memo('e map streets', () => {
  const random = prng(77);
  const bend = ([x, y]) => [x + 26 * Math.sin(y / 210) - 0.09 * (y - 540), y + 22 * Math.sin(x / 260) - 0.05 * (x - 960)];
  const all = [];
  for (let row = 0; row < 7; row++) for (let i = 0; i < 9; i++) all.push([bend([-60 + i * 230, 40 + row * 168]), bend([-60 + (i + 1) * 230, 40 + row * 168]), row % 3 === 1 ? 30 : 16]);
  for (let col = 0; col < 9; col++) for (let i = 0; i < 7; i++) { if (random() < 0.12) continue; const x = 60 + col * 230; all.push([bend([x, -60 + i * 168]), bend([x, 110 + i * 168]), col === 3 || col === 6 ? 30 : 16]); }
  return all;
});
/** The route with all its detours, from your door to the sea, and the flights of stairs it avoids: [x, y, turn] */
const HOMEDOOR = [236, 872];
const SEA = [1716, 196];
const DETOUR = [HOMEDOOR, [262, 700], [300, 560], [470, 548], [500, 700], [508, 842], [690, 826], [742, 662], [716, 470], [690, 330], [900, 306], [980, 330], [1004, 520], [1020, 690], [1200, 676], [1290, 640], [1262, 480], [1240, 330], [1236, 170], [1440, 150], [1500, 300], [1520, 420], [1690, 408], SEA];
const STAIRS = [[400, 762, -0.1], [622, 640, 0.12], [856, 520, -0.05], [1128, 470, 0.1], [1392, 330, -0.12]];
const paper = () => art('e map paper', W + 240, H + 240, (c) => {
  c.drawImage(plate(W + 240, H + 240, (x, y) => 0.25 + 0.75 * near(x, y, 1450, 260, 1500, 0.8, 1.2), [[0, '#d7a98e'], [0.4, '#f1d2ab'], [0.75, '#fbeacb'], [1, '#fff8e6']], { grain: 0.28, seed: 23 }), 0, 0);
  c.translate(120, 120);
  // river, park and blocks
  lineOf(c, [[-120, 250], [240, 330], [520, 232], [830, 120], [1080, -60], [1180, -140]], [[96, '#c3b2dc'], [84, '#d3c6ea']], { curved: true });
  form(c, smooth([[1530, -120], [1590, 60], [1640, 190], [1790, 300], [1880, 330], [2060, 330], [2060, -120]]), '#c3b2dc', fade(1600, 0, 1800, 260, '#ded3f0', 0.8));
  form(c, smooth([[1060, 760], [1400, 730], [1470, 860], [1330, 1010], [1080, 960]]), '#e9c795', fade(1050, 1000, 1400, 740, '#f6dcae', 0.8));
  const random = prng(5);
  for (let i = 0; i < 9; i++) form(c, (q) => q.arc(1110 + random() * 280, 790 + random() * 150, 10 + random() * 14, 0, 7), i % 2 ? '#d8a878' : '#cf9a86');
  for (let row = 0; row < 7; row++) for (let col = 0; col < 9; col++) for (let k = 0; k < 3; k++) {
    if (random() < 0.4) continue;
    const [x, y] = [84 + (col - 0.95) * 230 + k * 62 - 0.09 * (row * 168 - 440), 74 + row * 168 - 0.05 * (col * 230 - 960) + random() * 14];
    c.globalAlpha = 0.55;
    form(c, (q) => q.roundRect(x, y, 46, 40 + random() * 50, 5), random() < 0.5 ? '#eabf9f' : '#e3b7a8');
    c.globalAlpha = 1;
  }
}, 1);
/** Folds across the paper: one side of each catches the light */
const folds = () => art('e map folds', W + 240, H + 240, (c) => {
  c.translate(120, 120);
  for (const x of [330, 790, 1250, 1710]) { form(c, [[x - 220, -120], [x, -120], [x, H + 120], [x - 220, H + 120]], null, fade(x, 0, x - 190, 0, '#8a5a78', 0.24)); lineOf(c, [[x, -120], [x + 4, H + 120]], [[2.5, '#fffaf0', 0.8]]); }
  form(c, [[-120, 520], [W + 120, 520], [W + 120, 700], [-120, 700]], null, fade(0, 522, 0, 690, '#8a5a78', 0.2));
  lineOf(c, [[-120, 520], [W + 120, 524]], [[2.5, '#fffaf0', 0.8]]);
}, 1);
/** A flight of stairs as a sign on the map, crossed = how much the small cross over it is there, gold = the line has just run over it */
function stairSign(c, [x, y, turn], { come, crossed, gold }) {
  if (come <= 0) return;
  scaled(c, x, y, come * 1.22, (q) => {
    form(q, (p) => p.arc(5, 8, 62, 0, 7), 'rgba(90,50,90,.25)');
    const disc = (p) => p.arc(0, 0, 60, 0, 7);
    body(q, disc, mixHex('#4a3a80', '#d39a3e', Math.round(gold * 8) / 8), fade(50, -50, -20, 20, mixHex('#8a78c0', '#ffe39a', Math.round(gold * 8) / 8), 0.7));
    lineOf(q, [[-38, 27], [-14, 27], [-14, 5], [10, 5], [10, -17], [37, -17]], [[9, '#fff3d8']], { cap: 'round' });
    if (crossed > 0) for (const way of [-1, 1]) lineOf(q, [[62 - way * 15 * crossed, -46 - 15 * crossed], [62 + way * 15 * crossed, -46 + 15 * crossed]], [[17, '#fbeacb'], [8, '#7a3a78']]);
  }, turn);
}
const evenRoute = memo('e map even', () => spline(DETOUR, 120));
const straightRoute = memo('e map straight', () => Array.from({ length: 121 }, (_, i) => [mix(HOMEDOOR[0], SEA[0], i / 120), mix(HOMEDOOR[1], SEA[1], i / 120)]));
/** The route between detour and straight line: it pulls tight from its start on, with a small swing at the end */
export const routeAt = (tight) => evenRoute.map((point, i) => { const share = q4(lin((i / 120) * 0.25, 0.75 + (i / 120) * 0.25, tight)); const over = Math.sin(Math.PI * clamp((tight - 0.8) / 0.2)) * 9 * Math.sin((i / 120) * Math.PI); return [mix(point[0], straightRoute[i][0], share), mix(point[1], straightRoute[i][1], share) + over]; });
/**
 * drawn 0..1 the route has been drawn with its detours · tight 0..1 it pulls straight · from = lines [[a, b], …] the streets come from, spread 0..1 = how far they are streets already · paperIn 0..1
 */
export function townMap(ctx, t, { drawn = 1, tight = 0, from = null, spread = 1, paperIn = 1, signs = 1, route = 1 }) {
  faded(ctx, paperIn, (c) => c.drawImage(paper(), -120, -120));
  const town = streets;
  for (const [layer, extra] of [[0, 9], [1, 0]]) town.forEach(([a, b, wide], i) => {
    const start = from?.[i % from.length];
    const share = s2(lin((i % 13) * 0.02, 0.72 + (i % 13) * 0.02, spread));
    const line = start ? morph(start, [a, b], share) : [a, b];
    const w = mix(13, wide, share);
    lineOf(ctx, line, [[w + extra, layer ? mixHex(i % 3 ? '#e2a848' : '#c07c2c', '#fffaf0', Math.round(share * 12) / 12) : mixHex('#6a3a34', '#d3a58f', Math.round(share * 12) / 12), 1]]);
  });
  faded(ctx, paperIn, (c) => { c.drawImage(folds(), -120, -120); lamplight(c, 'map', 1000, 500, 760, { flat: 0.72, power: 1.7, dark: '#3d2668', half: '#c08a94' }); }); // the lamp of the evening on which the trip is planned
  if (route <= 0) return;
  const line = routeAt(tight).slice(0, 2 + Math.round(119 * drawn));
  const hope = Math.round(s2(lin(0.15, 0.85, tight)) * 12) / 12;
  faded(ctx, route, (c) => {
    if (hope > 0) lineOf(c, line, [[64, '#ffcf6a', 0.3 * hope]]);
    lineOf(c, line.map(([x, y]) => [x + 4, y + 7]), [[20, '#7a4a78', 0.28]]);
    lineOf(c, line, [[20, mixHex('#4b3a92', '#b3701c', hope)], [13, mixHex('#6d5cc0', '#f2b341', hope)], [4, mixHex('#a99cf0', '#fff6d0', hope)]]);
  });
  STAIRS.forEach((place, i) => { const come = s2(lin(i * 0.12, 0.3 + i * 0.12, signs)); const over = s2(lin(0.45 + i * 0.09, 0.6 + i * 0.09, tight)); stairSign(ctx, place, { come: come * (1 + 0.16 * Math.sin(Math.PI * over)), crossed: come * (1 - over), gold: over }); });
  faded(ctx, route, (c) => {
    for (const [[x, y], home] of [[HOMEDOOR, true], [SEA, false]]) {
      halo(c, x, y, 120, '#ffd98a', 0.7, { grain: 0.25 });
      form(c, (q) => q.arc(x + 5, y + 8, 46, 0, 7), 'rgba(90,50,90,.3)');
      body(c, (q) => q.arc(x, y, 44, 0, 7), home ? '#c9772f' : '#e9a23c', fade(x + 40, y - 40, x - 20, y + 20, '#ffe39a', 0.75), rim((q) => q.arc(x, y, 44, 0, 7), '#7a3a3c', 7, 0.5, { fall: 1 }));
      if (home) form(c, [[x - 22, y + 20], [x - 22, y - 4], [x, y - 24], [x + 22, y - 4], [x + 22, y + 20], [x + 6, y + 20], [x + 6, y + 4], [x - 6, y + 4], [x - 6, y + 20]], '#fff6e0');
      else { form(c, (q) => q.arc(x, y - 2, 13, 0, 7), '#fff6e0'); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 + t * 0.3; lineOf(c, [[x + 20 * Math.cos(a), y - 2 + 20 * Math.sin(a)], [x + 28 * Math.cos(a), y - 2 + 28 * Math.sin(a)]], [[5, '#fff6e0']]); } }
    }
  });
}
