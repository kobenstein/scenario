// 5.29 to 5.31: four notes beside the mirror, its wooden back, and the hill from which you call your body.
import { art, clamp, form, halo, H, lin, memo, mix, mixHex, morph, plate, prng, s2, scaled, spline, W } from '../../../../bausatz/index.mjs';
import { faded, lamplight, lineOf, near, smooth } from './e_kit.mjs';
import { stopDrawing } from './road.mjs';
import { body, fade, giantFront, mirror, note, rim, you } from './signs.mjs';

// ── the wall with the notes ──
/** Where the four notes hang: [x, y, width, turn], (x, y) = middle of the upper edge. The order is that of STOPS */
export const NOTES = [[196, 300, 270, -0.05], [488, 228, 270, 0.035], [780, 316, 270, -0.025], [1068, 236, 270, 0.05]];
export const KINDS = ['eye', 'hand', 'chest', 'arm'];
export const GLASS = { x: 1585, y: 486, h: 800 };
/** Middle of the sheet of note i, and the width of its drawing */
export const drawingOn = (i) => { const [x, y, w] = NOTES[i]; return [x, y + w * 0.54, w * 0.86]; };
function bigNote(ctx, i, t, [x, y, w, turn] = NOTES[i], { lift = 0, ink = 1 } = {}) {
  const swing = turn + 0.012 * Math.sin(t * 1.4 + i * 1.7) + 0.05 * lift * Math.sin(t * 9);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(swing);
  ctx.scale(1 + 0.09 * lift, 1 + 0.09 * lift);
  form(ctx, [[-w / 2 + 16, 14], [w / 2 + 16, 14], [w / 2 + 22, w * 1.1 + 18], [-w / 2 + 12, w * 1.1 + 18]], 'rgba(40,16,50,.34)');
  if (KINDS[i] !== 'arm') note(ctx, 0, 0, w, KINDS[i], { t, ink });
  else {
    note(ctx, 0, 0, w, 'eye', { t, ink: 0 });
    stopDrawing(ctx, 0, w * 0.54, w * 0.92, 'arm', { t, amount: ink });
  }
  ctx.restore();
}
const reflection = (t) => (c, w, h) => {
  form(c, (q) => q.rect(-w / 2, -h / 2, w, h), '#f6b98c', fade(-w / 2, -h / 2, w * 0.3, h / 2, '#fff0c8', 0.9), fade(w / 2, h / 2, 0, 0, '#a8648c', 0.6));
  you(c, -w * 0.02, h * 1.42, h * 1.75, { t, age: 60, yaw: 0.12, nod: 0.12 + 0.04 * Math.sin(t * 1.1), look: -0.35, l: 0.9, r: 0.2, top: 0.6, shade: 0.55 });
};
/** Pale tiles with the morning lying across them */
const TILE = 152;
const morningTiles = () => memo('e morning tiles', () => plate(W + 240, H + 240, (x, y) => {
  const [u, v] = [(x + 40) % TILE, (y + 70) % TILE];
  const [col, row] = [Math.floor((x + 40) / TILE), Math.floor((y + 70) / TILE)];
  const edge = Math.min(u, v, TILE - u, TILE - v);
  const own = 0.05 * Math.sin(col * 12.9 + row * 78.2);
  const beam = clamp(1.25 - Math.abs((x - 120) * 0.5 + (y - 120) * 0.95 - 760) / 640);
  const gloss = clamp(1 - Math.abs((u - v) / TILE + 0.35 * Math.sin(col * 3 + row * 5)) * 6) * 0.1;
  if (edge < 3) return 0.2 + 0.25 * beam;
  return 0.3 + own + gloss + 0.55 * beam + (edge < 11 ? (u < 11 || v < 11 ? 0.1 : -0.1) : 0);
}, [[0, '#8a4f7c'], [0.28, '#c07f92'], [0.55, '#eeb08c'], [0.8, '#fbd6a2'], [1, '#fff3d2']], { grain: 0.26, seed: 41 }));
/** turn 0 = the glass looks at us … 1 = the wooden back does · sheets 0..1 = the notes are there · lift(i) 0..1 = note i stirs */
export function noteWall(ctx, t, { turn, sheets = 1, lift = () => 0 }) {
  ctx.drawImage(morningTiles(), -120, -120);
  lamplight(ctx, 'tiles', 1330, 430, 900, { flat: 0.8, power: 1.5, dark: '#38296c', half: '#bb869c' }); // the light comes from the glass, as in the bathroom of the hook
  const angle = turn < 0.5 ? turn * 2 : turn * 2 - 2; // 0 … 1, then from −1 back to 0
  form(ctx, (c) => c.ellipse(GLASS.x + 34, GLASS.y + 40, 375 * Math.max(0.12, Math.cos(angle * 1.35)), 476, 0, 0, 7), 'rgba(40,16,50,.4)');
  mirror(ctx, GLASS.x, GLASS.y, GLASS.h, { t, turn: angle, back: turn >= 0.5, inside: reflection(t), shine: 0.5, glow: 0.5 * (1 - turn) });
  if (turn >= 0.5) faded(ctx, mix(0.45, 1, s2(lin(0.5, 0.75, turn))), (c) => scaled(c, GLASS.x, GLASS.y, 1, (q) => { q.scale(Math.cos(angle * 1.35), 1); woodBack(q); }));
  faded(ctx, sheets, (c) => NOTES.forEach((_, i) => bigNote(c, i, t, NOTES[i], { lift: lift(i) })));
  lamplight(ctx, 'tiles', 1330, 430, 900, { flat: 0.8, power: 1.5, amount: 0.3 });
  // the shelf below, cut off by the lower edge
  form(ctx, [[-100, 960], [W + 100, 940], [W + 100, 1000], [-100, 1024]], '#c98a4c', fade(1500, 940, 500, 1010, '#ffe0a0', 0.75));
  form(ctx, [[-100, 1024], [W + 100, 1000], [W + 100, 1200], [-100, 1200]], '#5a3058', fade(1500, 1000, 1300, 1200, '#b0687a', 0.6));
}
// ── the wooden back and its grain ──
const BACKR = [300, 400];
/** Lines of the grain in px around the middle of the mirror, from left to right. They become the hill lines */
export const GRAIN = memo('e grain', () => Array.from({ length: 9 }, (_, k) => {
  const y = -330 + k * 82;
  return Array.from({ length: 21 }, (_, i) => { const x = -300 + i * 30; const eye = Math.exp(-(((x - 60) / 120) ** 2)) * (k === 4 ? -10 : (k < 4 ? -1 : 1) * 46 * Math.exp(-(((k - 4) / 2.2) ** 2))); return [x, y + eye + 9 * Math.sin(x / 90 + k)]; });
}));
function woodBack(c) {
  const oval = (q) => q.ellipse(0, 0, ...BACKR, 0, 0, 7);
  body(c, oval, '#b06a44', fade(-260, -340, 120, 80, '#f7bd84', 0.85), fade(280, 380, -20, 20, '#6a3350', 0.7), rim(oval, '#54284a', 20, 0.6));
  c.save();
  c.beginPath();
  oval(c);
  c.clip();
  for (const line of GRAIN) { lineOf(c, line, [[11, '#8a4a40', 0.6], [4, '#5f2f42', 0.8]], { curved: true }); lineOf(c, line.map(([x, y]) => [x, y + 34]), [[3, '#8a4a40', 0.5]], { curved: true }); }
  c.restore();
}

// ── 5.31 · the body that answers ──
const DAWN = [[0, '#4a3f8c'], [0.28, '#8a5fa0'], [0.52, '#e08f8c'], [0.78, '#fbc48c'], [1, '#fff0c6']];
/** The hill lines from the horizon to us, each across the page and a little beyond */
const HILLS = memo('e hills', () => [
  [[-120, 640], [200, 610], [520, 640], [900, 660], [1300, 640], [1700, 610], [2040, 640]],
  [[-120, 700], [220, 726], [620, 700], [1010, 742], [1420, 716], [1760, 690], [2040, 720]],
  [[-120, 760], [240, 742], [560, 776], [980, 820], [1380, 800], [1720, 770], [2040, 800]],
  [[-120, 742], [150, 720], [400, 736], [700, 830], [1100, 890], [1600, 860], [2040, 880]],
  [[-120, 960], [260, 910], [700, 930], [1160, 980], [1560, 950], [2040, 970]],
].map((line) => spline(line, 40)));
const TONES = [['#a8729c', '#ffc79a'], ['#8a5c96', '#f7b28e'], ['#704c8c', '#f0a488'], ['#59407e', '#ffc48c'], ['#3f2f6a', '#e09a80']];
const hillArt = (i) => art(`e hill ${i}`, W + 240, 620, (c) => {
  c.translate(120, -580);
  const line = HILLS[i];
  const [tone, lit] = TONES[i];
  body(c, [...line, [2040, 1220], [-120, 1220]], tone, fade(1150, 560, 1150, 960 + i * 30, lit, 0.62), fade(0, 1200, 0, 800, '#241d56', 0.65), rim((q) => line.forEach((point) => q.lineTo(...point)), lit, 16, 0.85, { open: true, fall: 1.2 }));
  for (let k = 1; k < 7; k++) lineOf(c, line.map(([x, y], n) => [x, y + k * 26 + 8 * Math.sin(n / 5 + k)]), [[2.4, mixHex(tone, k % 2 ? lit : '#241d56', 0.5), 0.6]]);
});
const YOUAT = [420, 752, 370];
export const BODYAT = { x: 1190, y: 1000, h: 660 };
/** up 0..1 = your arm · answer 0..1 = its arm · sweep 0..1 = the light that runs over the hills · bare = without the hills in front (they are still lines) */
export function answerHill(ctx, t, { up, answer, sweep, pulse = 0, hills = 1, veins = 0.8 }) {
  const sky = memo('e dawn', () => plate(W + 240, H + 240, (x, y) => 0.1 + 0.9 * near(x - 120, y - 120, 1240, 640, 1080, 0.72, 1.35), DAWN, { grain: 0.32, seed: 14 }));
  ctx.drawImage(sky, -120, -120);
  halo(ctx, 1240, 620, 760, '#ffe6b0', 0.3 + 0.35 * answer, { grain: 0.4 });
  const random = prng(3);
  for (let i = 0; i < 5; i++) { const [x, y] = [random() * 1900, 80 + random() * 330]; faded(ctx, 0.55, (c) => form(c, smooth([[x - 200 + t * 4 % 40, y], [x - 60, y - 22], [x + 90, y - 10], [x + 230, y + 4], [x + 60, y + 16], [x - 90, y + 12]]), '#ffd9b0')); }
  giantFront(ctx, BODYAT.x, BODYAT.y, BODYAT.h, { t, up: 0.72 + 0.28 * answer, key: 0.75 + 0.25 * answer, veins, flow: pulse, raise: [0, answer], aura: 0 });
  const back = (i) => faded(ctx, hills, (c) => c.drawImage(hillArt(i), -120, 580));
  for (const i of [0, 1, 2]) if (i > 0 || hills < 1) back(i);
  if (sweep > 0 && sweep < 1) {
    ctx.save();
    ctx.beginPath();
    HILLS[1].forEach((point) => ctx.lineTo(...point));
    ctx.lineTo(2040, 1200);
    ctx.lineTo(-120, 1200);
    ctx.clip();
    halo(ctx, mix(1500, 200, sweep), 800, 480, '#ffe2a4', 0.75 * Math.sin(Math.PI * sweep), { flat: 0.5, grain: 0.4 });
    ctx.restore();
  }
  back(3);
  lamplight(ctx, 'dawn', 1220, 600, 1000, { flat: 0.8, floor: 0.04 });
  you(ctx, ...YOUAT, { t, age: 60, yaw: 2.12, stoop: 0.14 * (1 - up), nod: 0.35, arms: { l: ['down', 'down', 0], r: ['down', 'up', up] }, raise: up, l: 0.15, r: 1, top: 0.9, shade: 0.6 });
  back(4);
}
/** The hill lines alone, share 0 = still the grain of the wood around (x, y), s times as large … 1 = where the hills lie */
export function hillLines(ctx, share, alpha, [x, y, s]) {
  faded(ctx, alpha, (c) => HILLS.forEach((line, i) => {
    const from = spline(GRAIN[1 + i * 1.5 | 0].map(([gx, gy]) => [x + gx * s, y + gy * s]), 40);
    lineOf(c, morph(from, line, share), [[mix(22, 30, share), mixHex('#8a4a40', TONES[i][0], share), 0.9], [mix(8, 10, share), mixHex('#5f2f42', TONES[i][1], share)]]);
  }));
}

