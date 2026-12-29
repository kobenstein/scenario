// Station D, 5.20 and 5.21: nine men on a bench in front of a window with a tree and three bottles, a year goes by outside, then nine scans hang in the dark window and seven of them turn golden again.
import { art, bk, circlePts, clamp, dress, form, H, halo, mix, mixHex, personF, s2, spline, type, W } from '../../../../bausatz/index.mjs';
import { leaf } from './d_nave.mjs';
import { body, fade, rim } from './signs.mjs';
import { box, chance, faded, laySky, lineOf, sky, smooth, through } from './d_kit.mjs';

export const PANE = [300, 60, 1320, 600]; // the window
const [PX, PY, PW, PH] = PANE;
const BENCH = 800; // height of the seat
const SEAT = (i) => 960 + (i - 4) * 176;
// ── a year outside ──
const SEASONS = [ // sky low, sky high, hill, crown
  ['#ffd9b0', '#b0a0d8', '#8fae8c', '#f6b8c4'], ['#ffe6a8', '#8fb0e6', '#5f9a7c', '#5fa884'], ['#ffc08a', '#a88ac0', '#b98a5a', '#e8923a'], ['#e6ecff', '#8296d8', '#e9eefc', '#e9eefc'],
];
const CROWN = [[0, -430, 120], [-120, -370, 92], [126, -374, 96], [-66, -480, 86], [70, -490, 88], [-170, -310, 60], [176, -306, 62], [0, -340, 96]];
/** year 0..4: spring, summer, autumn, winter, and spring again */
function garden(ctx, t, year) {
  const at = clamp(year, 0, 3.999);
  const [k, u] = [Math.floor(at), s2(clamp(((at % 1) - 0.45) / 0.55))];
  const tone = (i) => mixHex(SEASONS[k][i], SEASONS[(k + 1) % 4][i], Math.round(u * 40) / 40);
  const winter = k === 2 ? u : k === 3 ? 1 - u : 0;
  form(ctx, box(PX, PY, PW, PH), tone(1), fade(960, PY + PH, 960, PY + 60, tone(0), 0.95));
  const sunX = PX + 160 + ((year * 1.0) % 1) * (PW - 320);
  const sunY = PY + 210 - 120 * Math.sin(Math.PI * (year % 1));
  const day = s2(clamp(Math.min(year % 1, 1 - (year % 1)) * 7)); // it goes on one side and comes back on the other
  halo(ctx, sunX, sunY, 210, '#fff0c0', 0.8 * day, { grain: 0.3 });
  faded(ctx, day, (c) => form(c, (q) => q.arc(sunX, sunY, 40, 0, 7), '#fffbe4'));
  form(ctx, smooth([[PX - 40, PY + PH + 20, 1], [PX - 40, PY + 440], [PX + 340, PY + 400], [PX + 800, PY + 450], [PX + PW + 40, PY + 380], [PX + PW + 40, PY + PH + 20, 1]]), tone(2), fade(PX + PW, PY + 340, PX + 300, PY + 640, '#fff0c4', 0.5));
  const [x, y] = TREE;
  form(ctx, smooth([[x - 42, y, 1], [x - 20, y - 120], [x - 26, y - 250], [x - 110, y - 372], [x - 96, y - 382], [x - 4, y - 290], [x + 6, y - 430], [x + 20, y - 430], [x + 24, y - 290], [x + 116, y - 380], [x + 128, y - 368], [x + 32, y - 230], [x + 24, y - 110], [x + 46, y, 1]]), '#5a3a5c', fade(x + 40, y - 200, x - 20, y - 180, '#e0a084', 0.7));
  const full = 1 - 0.9 * winter;
  CROWN.forEach(([cx, cy, r], i) => { const size = r * full; if (size < 14) return; const sway = 5 * Math.sin(t * 1.4 + i); const disc = circlePts(x + cx + sway, y + cy, size, 40); body(ctx, disc, tone(3), fade(x + cx + size, y + cy - size, x + cx - size * 0.4, y + cy + size * 0.4, '#fff6cc', 0.65), fade(x + cx - size, y + cy + size, x + cx, y + cy, '#5a3a7c', 0.35)); });
  if (winter > 0) for (const [bx, by, w] of [[-70, -330, 70], [70, -335, 74], [6, -432, 24]]) form(ctx, (c) => c.ellipse(x + bx, y + by, w * winter, 9 * winter, bx * 0.008, 0, 7), '#ffffff');
  const seeds = chance(808, 320); // blossom, then green light, then leaves, then snow fall past
  for (let i = 0; i < 70; i++) {
    const [fx, v] = [PX + ((seeds[i * 3] * PW + t * 60) % PW), (seeds[i * 3 + 1] + t * (0.2 + 0.2 * seeds[i * 3 + 2])) % 1];
    const summer = k === 1 && u < 0.5 ? 0.25 : 1;
    form(ctx, (c) => c.ellipse(fx, PY + v * PH, 6, 4, t * 2 + i, 0, 7), `${tone(3)}${summer < 1 ? '40' : 'cc'}`);
  }
}
const TREE = [1290, 640];
/** The end of a branch, there the flake of 5.19 lands */
export const TWIG = [TREE[0] - 80, TREE[1] - 420];

// ── the room ──
const wall = () => art('d nine wall', W + 240, H + 240, (c) => {
  c.translate(120, 120);
  c.beginPath();
  c.rect(-120, -120, W + 240, H + 240);
  c.rect(PX + PW, PY, -PW, PH);
  c.clip('evenodd');
  body(c, box(-120, -120, W + 240, H + 240), '#a58fc4', fade(960, 300, 300, 1100, '#f3cdb4', 0.55), fade(-120, 1200, 700, 500, '#5a4590', 0.75), fade(2040, 1200, 1300, 500, '#5a4590', 0.75));
  body(c, box(-120, 930, W + 240, 300), '#7a5f9c', fade(960, 900, 960, 1160, '#f0b894', 0.7));
  body(c, box(PX - 34, PY - 34, PW + 68, PH + 68), '#f3e4d2', fade(PX, PY, PX + 500, PY + 400, '#ffffff', 0.7), fade(PX + PW, PY + PH + 30, PX + 700, PY + 300, '#a98ab4', 0.7));
  body(c, box(PX - 70, PY + PH, PW + 140, 44), '#fbeedd', fade(960, PY + PH, 960, PY + PH + 50, '#b592b4', 0.8));
});
const bars = (c) => { for (const x of [PX + PW / 3, PX + (2 * PW) / 3]) body(c, box(x - 10, PY, 20, PH), '#f3e4d2', fade(x + 12, 0, x - 8, 0, '#a98ab4', 0.7)); };
const bottles = (c, there) => [0, 1, 2].forEach((i) => {
  const up = there(i);
  if (up <= 0) return;
  const [x, y, w, h] = [[440, 104, 166], [590, 82, 204], [728, 118, 142]].map(([bx, bw, bh]) => [bx, PY + PH + 8, bw, bh])[i];
  const tone = [['#e8923a', '#ffe0a0', '#a04a24'], ['#4f9fb0', '#d4fff4', '#28527c'], ['#c27aa8', '#ffe0ec', '#743a78']][i];
  const at = y - 220 * (1 - bk(up, 1.3));
  faded(c, clamp(up * 3), (q) => {
    form(q, (p) => p.ellipse(x + 14, y + 3, w * 0.62, 9, 0, 0, 7), 'rgba(60,30,90,.4)');
    body(q, (p) => { p.roundRect(x - w / 2, at - h, w, h, 14); p.roundRect(x - w * 0.24, at - h - 26, w * 0.48, 34, 6); }, tone[0], fade(x - w / 2, at - h, x + w * 0.1, at, tone[1], 0.9), fade(x + w / 2, at, x, at - h * 0.4, tone[2], 0.8));
    form(q, (p) => p.roundRect(x - w * 0.31, at - h - 40, w * 0.62, 22, 6), '#fffaf0');
    form(q, box(x - w * 0.42, at - h * 0.62, w * 0.84, h * 0.34), '#fff6e4');
  });
});
const MEN = [['#5b6ea8', '#a9bbe8', '#2c3468'], ['#4f7f86', '#a6d8cc', '#25435a'], ['#6f5a94', '#b9a4dc', '#362a5c'], ['#3f5486', '#8fa6da', '#1f2a54'], ['#7a6a78', '#c8b6bc', '#40344a'], ['#46708f', '#9fcbe0', '#223a5c'], ['#6a6aa6', '#b6b6ea', '#33336a'], ['#4a6a6c', '#9cc6ba', '#233c48'], ['#5a4f86', '#a498d4', '#2b2550']];
const HAIR = ['#c9cbe0', '#8a88a4', '#e4e4f0', '#6a6684', '#b4b4cc', '#d8d6e6', '#94909c', '#eeeef6', '#7c7894'];
/** The chalk outline of someone who is not there */
const CHALK = [[-66, 0], [-74, -120], [-62, -196], [-26, -216], [-38, -252], [-34, -300], [0, -322], [34, -300], [38, -252], [26, -216], [62, -196], [74, -120], [66, 0]];
const manArt = (i) => art(`d man ${i}`, 330, 760, (c) => personF(c, 165, 780, 660 * (0.95 + 0.08 * ((i * 5) % 7) / 7), { look: dress(MEN[i], ['light', 'tan', 'deep', 'brown'][(i * 3) % 4], { hair: HAIR[i] }), hair: 'short', back: 1, l: 0.5, r: 0.9, shade: 0.55, arms: 'down' }));
/** The bench from behind, seat and back rail */
const bench = (c, y, tone, lit) => {
  for (const x of [130, 660, 1260, 1790]) body(c, box(x - 16, y, 32, 200), mixHex(tone, '#2a1a40', 0.4));
  for (const dy of [-96, -48, 0]) body(c, (q) => q.roundRect(70, y + dy, W - 140, 38, 10), tone, fade(960, y + dy - 6, 960, y + dy + 40, lit, 0.75), rim((q) => q.roundRect(70, y + dy, W - 140, 38, 10), '#3a2450', 4, 0.5));
};
/** The bench with its nine chalk outlines. y = its seat, strong(i) 0..1 = how bright outline i is */
function emptyBench(ctx, y, drawn, strong) {
  bench(ctx, y, '#8a5f78', '#e8b49a');
  for (let i = 0; i < 9; i++) {
    const u = drawn(i);
    if (u <= 0) continue;
    const line = spline(CHALK, 60).map(([x, dy]) => [SEAT(i) + x, y - 20 + dy]);
    lineOf(ctx, line.slice(0, Math.max(2, Math.ceil(u * line.length))), [[8, '#ffffff', 0.35 * strong(i)], [4.5, '#fffdf4', 0.95 * strong(i)]]);
  }
}
/**
 * nineMen(ctx, t, options): chalk(i) 0..1 · men(i) 0..1 = the i-th has sat down in front of the bench with the outlines · bottle(i) 0..1 · year 0..4
 * dark 0..1 = the window goes dark · scan(i) 0..1 = scan i hangs there · gold(i) 0..1 = how much works again
 */
export function nineMen(ctx, t, { chalk, men, bottle, year, dark = 0, scan, gold }) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(PX, PY, PW, PH);
  ctx.clip();
  garden(ctx, t, year);
  if (dark > 0) {
    faded(ctx, dark, (c) => laySky(c, sky('scan box', 960, 340, 900, [[0, '#0b1236'], [0.5, '#16265c'], [1, '#2b4a8c']], { base: 0.1 })));
    scans(ctx, t, scan, gold);
  }
  ctx.restore();
  ctx.drawImage(wall(), -120, -120);
  faded(ctx, 1 - dark, bars);
  halo(ctx, 960, 900, 900, '#ffe0b4', 0.35 * (1 - dark), { flat: 0.3, grain: 0.4 });
  if (dark > 0) faded(ctx, 0.62 * dark, (c) => { c.beginPath(); c.rect(-120, -120, W + 240, H + 240); c.rect(PX + PW, PY, -PW, PH); c.clip('evenodd'); c.fillStyle = '#1d1a58'; c.fillRect(-120, -120, W + 240, H + 240); });
  if (dark < 1) faded(ctx, 1 - dark, (c) => bottles(c, bottle));
  emptyBench(ctx, BENCH, chalk, (i) => (1 - 0.55 * s2(clamp(men(i)))) * (1 - 0.85 * dark));
  for (let i = 0; i < 9; i++) {
    const u = men(i);
    if (u <= 0) continue;
    const high = 1078 + 420 * (1 - bk(u, 1.1)) + 3 * Math.sin(t * 1.6 + i * 1.3);
    ctx.drawImage(manArt(i), SEAT(i) - 165, high - 560, 330, 760);
  }
  const all = men(8);
  if (all > 0) { ctx.save(); ctx.translate(0, 300 * (1 - s2(all))); bench(ctx, 1010, '#5f3f6c', '#c98a90'); ctx.restore(); }
  if (dark > 0) faded(ctx, 0.45 * dark, (c) => { const night = c.createLinearGradient(0, PY + PH - 170, 0, PY + PH + 200); night.addColorStop(0, 'rgba(23,22,76,0)'); night.addColorStop(1, '#17164c'); c.fillStyle = night; c.fillRect(-120, PY + PH - 170, W + 240, 700); });
}
/** Seven of nine, the two that stay pale */
export const STAYPALE = [2, 7];
const scanAt = (i) => [PX + PW * (0.115 + 0.1925 * (i < 5 ? i : i - 4.5)), PY + (i < 5 ? 158 : 436)];
const SCAN = [220, 256];
/** Nine scans on the light box: ribs, breastbone, and in the middle the leaf */
function scans(ctx, t, scan, gold) {
  for (let i = 0; i < 9; i++) {
    const u = scan(i);
    if (u <= 0) continue;
    const [x, y] = scanAt(i);
    faded(ctx, u, (c) => { c.save(); c.translate(0, -40 * (1 - u)); oneScan(c, t, x, y, 1, gold(i), i); c.restore(); });
  }
}
/** One scan, (x, y) = its middle, k = its size, 1 = as on the light box */
function oneScan(ctx, t, x, y, k, gold, seed = 0) {
  const [w, h] = [SCAN[0] * k, SCAN[1] * k];
  const sheet = art('d scan sheet', 880, 1024, (c) => {
    c.scale(4, 4);
    body(c, (q) => q.roundRect(0, 0, 220, 256, 8), '#17336e', fade(110, 128, 110, 270, '#0b1740', 0.8), fade(60, 20, 120, 160, '#4f86c4', 0.7));
    c.lineCap = 'round';
    for (let r = 0; r < 6; r++) for (const side of [-1, 1]) lineOf(c, Array.from({ length: 13 }, (_, i) => { const v = i / 12; return [110 + side * (8 + 82 * Math.sin(v * 1.9)), 56 + r * 30 + 38 * v ** 1.6 - 8 * v]; }), [[11, '#6fa4d8', 0.35], [5, '#b4d6f4', 0.42]]);
    body(c, (q) => q.roundRect(100, 18, 20, 214, 9), null, fade(100, 0, 122, 0, '#cfe6ff', 0.55));
    rim((q) => q.roundRect(0, 0, 220, 256, 8), '#a9d0f4', 5, 0.8)(c);
  });
  ctx.drawImage(sheet, x - w / 2, y - h / 2, w, h);
  leaf(ctx, x, y - 6 * k, 118 * k * (0.94 + 0.05 * Math.sin(seed * 2)), { gold, glow: gold > 0 ? 0.9 : 0, beat: gold * Math.sin(t * 3 + seed) });
}
/** The one that comes up to the front, share 0..1 from its place to large in the middle, cam = the framing of the picture behind it */
export function bigScan(ctx, t, cam, share, gold) {
  if (share <= 0) return;
  const [x0, y0] = through(cam, scanAt(3));
  const [x, y, k] = [mix(x0, 960, share), mix(y0, 474, share), Math.exp(mix(Math.log(cam.s), Math.log(3.45), share))];
  faded(ctx, 0.62 * share, (c) => { c.fillStyle = '#0d1240'; c.fillRect(-120, -120, W + 240, H + 240); });
  oneScan(ctx, t, x, y, k, gold, 3);
}
export const BIGLEAF = [960, 474 - 6 * 3.45, 118 * 3.45 * (0.94 + 0.05 * Math.sin(6))];
export const paper = (ctx, text, a) => { if (a > 0) faded(ctx, a, (c) => { form(c, (q) => q.roundRect(54, 54, 362, 62, 10), 'rgba(20,18,74,.78)'); type(c, text, 84, 95, { size: 29, font: 'sans', weight: 700, sp: 3, color: '#fff3da' }); }); };
