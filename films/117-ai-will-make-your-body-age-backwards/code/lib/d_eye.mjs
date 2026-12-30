// Station D, 5.04 to 5.06: an eye as a land at sunrise, the golden drop that falls into it, and the three switches inside the drop.
import { art, bk, circlePts, clamp, form, H, halo, LOOK, mix, personF, prng, resample, s2, type, W } from '../../../../bausatz/index.mjs';
import { lever } from './c_props.mjs';
import { stopSign } from './road.mjs';
import { body, fade, relief, rim } from './signs.mjs';
import { chance, faded, laySky, lineOf, sky, smooth, TAU } from './d_kit.mjs';

// ── the eye ──
const LID = [[70, 650], [330, 330], [640, 160], [960, 108], [1290, 160], [1600, 340], [1850, 610]]; // the upper edge from left to right
const LOW = [[1850, 610], [1640, 770], [1330, 880], [980, 912], [620, 880], [300, 780], [70, 650]];
const almond = (c) => smooth([[...LID[0], 1], ...LID.slice(1, -1), [...LID.at(-1), 1], ...LOW.slice(1, -1)])(c);
export const PUPIL = [960, 520];
const IRIS = 318;
const irisArt = () => art('d iris', 700, 700, (c) => {
  c.translate(350, 350);
  const disc = (q) => q.arc(0, 0, IRIS, 0, 7);
  body(c, disc, '#e8a23a', fade(-IRIS, -IRIS, 60, 60, '#fff0b0', 0.9), fade(IRIS, IRIS, 0, 0, '#a44c22', 0.85));
  const random = prng(5);
  c.lineCap = 'round';
  for (let i = 0; i < 190; i++) { // its fibres
    const a = (i / 190) * TAU + 0.01 * random();
    const [from, to] = [128 + 40 * random(), 200 + 104 * random()];
    c.strokeStyle = ['#fff6cc', '#8a3f1e', '#ffcf63', '#c0641c'][i % 4];
    c.globalAlpha = 0.35 + 0.4 * random();
    c.lineWidth = 2 + 3.4 * random();
    c.beginPath();
    c.moveTo(from * Math.cos(a), from * Math.sin(a));
    c.quadraticCurveTo((from + to) * 0.5 * Math.cos(a + 0.03), (from + to) * 0.5 * Math.sin(a + 0.03), to * Math.cos(a), to * Math.sin(a));
    c.stroke();
  }
  c.globalAlpha = 1;
  rim(disc, '#6b2f2a', 26, 0.85)(c);
  body(c, (q) => q.arc(0, 0, 122, 0, 7), '#1c1450', fade(-120, -120, 30, 30, '#5a3f92', 0.8), rim((q) => q.arc(0, 0, 122, 0, 7), '#7a3a2a', 12, 0.8));
});
const lids = () => art('d eye lids', W + 240, H + 240, (c) => { // the skin around it, hills with the first light on them
  c.translate(120, 120);
  c.save();
  c.beginPath();
  c.rect(-120, -120, W + 240, H + 240);
  almond(c);
  c.clip('evenodd');
  relief(c, 'd eye skin', [-120, -120, W + 240, H + 240], (x, y) => {
    const d = Math.hypot((x - 960) / 890, (y - 520) / 400);
    return 170 * Math.exp(-(((d - 1.22) / 0.26) ** 2)) - 70 * Math.exp(-(((d - 1.52) / 0.09) ** 2)) + 90 * Math.exp(-(((d - 1.86) / 0.3) ** 2)) + 5 * Math.sin(x * 0.02 + Math.sin(y * 0.02) * 2) * Math.sin(y * 0.024);
  }, { x: 1500, y: -500, z: 760, reach: 1900, wrap: 0.12 }, [[0, '#4a3580'], [0.2, '#7d4f8a'], [0.42, '#c47a86'], [0.64, '#f3ab84'], [0.86, '#ffd6a0'], [1, '#fff2cf']], { soft: 0, grain: 0.3, seed: 6, tone: (value) => value * 1.35 });
  c.restore();
  // the thick edge of the lids
  const edge = (line, colour, lit, wide) => { lineOf(c, line, [[wide, colour, 1], [wide * 0.4, lit, 0.55]], { curved: true }); };
  edge(LOW, '#e59a86', '#ffe0b8', 30);
  edge(LID, '#8a4a70', '#e8a088', 34);
  // lashes: dark firs that lean outwards
  const lash = (points, count, long, sign) => {
    const line = resample(points, 400).slice(0, 200); // the first half is the way there
    for (let i = 1; i < count; i++) {
      const u = i / count;
      const k = Math.min(line.length - 2, Math.floor(u * (line.length - 1)));
      const [x, y] = line[k];
      const lean = (u - 0.5) * (sign > 0 ? 1.5 : -1.5);
      const high = long * (0.72 + 0.4 * Math.sin(Math.PI * u)) * (0.86 + 0.28 * ((i * 7) % 5) / 5);
      const [tx, ty] = [x + Math.sin(lean) * high, y - sign * Math.cos(lean) * high];
      form(c, smooth([[x - 11, y, 1], [mix(x, tx, 0.5) - 9 + 14 * Math.sin(lean), mix(y, ty, 0.55)], [tx, ty, 1], [mix(x, tx, 0.5) + 9 + 14 * Math.sin(lean), mix(y, ty, 0.5)], [x + 11, y, 1]]), '#2a1f5c', fade(x + 30, y - sign * 90, x - 10, y, '#a0607e', 0.55));
    }
  };
  lash([...LID, ...LID.toReversed()], 34, 150, 1);
  lash([...LOW, ...LOW.toReversed()], 26, 70, -1);
});
/** rise 0..1 = the iris comes up behind the lower lid · fall 0..1 = the way of the drop · beam 0..1 · ages = seconds since every ring left the pupil */
export function eyeLand(ctx, t, { rise, fall = 0, beam = 0, ages = [], sign = 1 }) {
  const [px, py] = [PUPIL[0], mix(1230, PUPIL[1], rise)];
  ctx.save();
  ctx.beginPath();
  almond(ctx);
  ctx.clip();
  laySky(ctx, sky('eyeball', 960, 760, 900, [[0, '#6a5fae'], [0.35, '#a695cc'], [0.65, '#e6c6d2'], [0.88, '#ffe8cf'], [1, '#fffaf0']], { base: 0.12, flat: 0.7 }));
  halo(ctx, px, py, 640, '#ffcf7a', 0.8 * (0.4 + 0.6 * rise), { grain: 0.4 });
  for (let i = 0; i < 9; i++) { // it is water, too
    const y = 640 + i * 34;
    lineOf(ctx, [[180 + 60 * i + 30 * Math.sin(t * 0.8 + i), y], [520 + 30 * i + 40 * Math.sin(t * 0.7 + i * 2), y]], [[4, '#ffffff', 0.4]]);
    lineOf(ctx, [[1420 - 20 * i + 30 * Math.sin(t * 0.9 + i), y - 14], [1720 - 50 * i + 40 * Math.sin(t * 0.6 + i), y - 14]], [[4, '#ffffff', 0.4]]);
  }
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(0.05 * Math.sin(t * 0.7));
  ctx.drawImage(irisArt(), -350, -350);
  ctx.restore();
  form(ctx, (c) => c.ellipse(px - 116, py - 126, 58, 36, -0.7, 0, 7), 'rgba(255,253,240,.85)');
  for (const age of ages) {
    if (age <= 0 || age > 1.9) continue;
    const r = 30 + 430 * age ** 0.85;
    const alpha = clamp(age * 8) * (1 - age / 1.9);
    for (const [d, colour, width] of [[0, '#fffbe4', 9], [16, '#c56a2a', 6]]) lineOf(ctx, circlePts(px, py, Math.max(4, r - d), 90).concat([[px, py - Math.max(4, r - d)]]), [[width, colour, alpha * 0.9]]);
  }
  form(ctx, (c) => { smooth([[...LID[0], 1], ...LID.slice(1, -1), [...LID.at(-1), 1], [1600, 420], [1290, 246], [960, 200], [640, 246], [330, 420]])(c); }, 'rgba(60,36,110,.38)'); // the shadow of the upper lid
  ctx.restore();
  ctx.drawImage(lids(), -120, -120);
  if (beam > 0) {
    const y = mix(-60, py - 8, fall ** 1.7);
    lineOf(ctx, [[px, -140], [px, y]], [[26, '#ffd98a', 0.16 * beam], [9, '#ffe9b4', 0.4 * beam], [3, '#fffdf0', beam]]);
    const left = 34 * (1 - s2(clamp((ages[0] ?? 0) / 0.16))); // it goes into the water
    if (left > 1) goldDrop(ctx, px, y, left);
  }
  if (sign > 0) {
    stopSign(ctx, 330, 1052, 560 * sign, 0, { side: 1, rot: 0.01 * Math.sin(t * 1.2), t });
    const seeds = chance(188, 160);
    for (let i = 0; i < 46; i++) { const x = -60 + seeds[i * 3] * 900; form(ctx, smooth([[x - 6, 1110, 1], [x + 8 + 10 * Math.sin(t * 1.7 + x / 130), 1090 - 40 - 90 * seeds[i * 3 + 1], 1], [x + 7, 1110, 1]]), i % 3 ? '#4a3278' : '#f0a77e'); }
  }
}
/** A golden drop, (x, y) = its lower end, r = its radius */
function goldDrop(ctx, x, y, r) {
  halo(ctx, x, y - r, r * 5, '#ffcf6a', 0.9, { grain: 0.3 });
  body(ctx, dropPts(x, y - r, r), '#f5ab34', fade(x - r, y - r * 3, x + r * 0.4, y - r * 0.6, '#fffbe0', 0.95), fade(x + r, y, x - r * 0.2, y - r, '#c0641c', 0.8));
}
/** Outline of a drop round (x, y), r = its radius, tip = how far its point stands out. 160 points from its point on */
const dropPts = (x, y, r, tip = 1.9) => resample(Array.from({ length: 160 }, (_, i) => { const a = -Math.PI / 2 + (i / 160) * TAU; const up = Math.max(0, -Math.sin(a)); const thin = 1 - 0.62 * up ** 2.2 * (tip - 1); return [x + r * Math.cos(a) * thin, y + r * Math.sin(a) * (1 + (tip - 1) * up ** 5)]; }), 160);

// ── in the drop ──
export const DROP = { x: 800, y: 500, r: 392, tip: 1.22 };
export const dropLine = (grow = 1) => dropPts(DROP.x, DROP.y, DROP.r * grow, DROP.tip);
const NAMES = ['OCT4', 'SOX2', 'KLF4'];
const PEOPLE = [[236, 1040, 830, 'slate', 'short'], [1290, 1036, 800, 'plum', 'bun'], [1672, 1056, 860, 'teal', 'bob']];
/** levers(i) 0..1 = the i-th hangs in the drop and lights up · tray 0..1 = the fourth on its tray outside · people(i) 0..1 = the outlines behind · label 0..1 */
export function dropRoom(ctx, t, { levers, tray, people, label }) {
  laySky(ctx, sky('drop room', 760, 380, 1150, [[0, '#2d2a72'], [0.3, '#5a4a9c'], [0.58, '#a07ab8'], [0.82, '#e9b3a8'], [1, '#ffe2b8']], { base: 0.06, flat: 0.75 }));
  PEOPLE.forEach(([x, y, h, look, hair], i) => {
    const on = people(i);
    ctx.save();
    const figure = art(`d outline ${i}`, 560, 960, (c) => personF(c, 280, 940, 900, { look: LOOK[look] ?? LOOK.slate, hair, l: 0, r: 0 }));
    const plain = art(`d outline dark ${i}`, 560, 960, (c) => { c.drawImage(figure, 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = '#453a8c'; c.fillRect(0, 0, 560, 960); });
    const bright = art(`d outline lit ${i}`, 580, 980, (c) => { for (let k = 0; k < 20; k++) c.drawImage(plain, 10 + 7 * Math.cos(k / 20 * TAU), 10 + 7 * Math.sin(k / 20 * TAU)); c.globalCompositeOperation = 'source-in'; c.fillStyle = '#ffe7b0'; c.fillRect(0, 0, 580, 980); });
    const k = h / 900;
    const left = x - 280 * k;
    const top = y - 940 * k + 40 * (1 - on);
    faded(ctx, on, (c) => c.drawImage(bright, left - 10 * k, top - 10 * k, 580 * k, 980 * k));
    const far = art(`d outline far ${i}`, 560, 960, (c) => { c.drawImage(plain, 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = '#6c529e'; c.fillRect(0, 0, 560, 960); }); // before their word they stand in the haze, but never transparent
    ctx.drawImage(far, left, top, 560 * k, 960 * k);
    faded(ctx, on, (c) => c.drawImage(plain, left, top, 560 * k, 960 * k));
    ctx.restore();
  });
  // the drop
  const wobble = 1 + 0.006 * Math.sin(t * 2.1);
  const line = dropLine(wobble);
  const { x, y, r } = DROP;
  form(ctx, (c) => c.ellipse(x + 30, 1010, 330, 34, 0, 0, 7), 'rgba(50,30,100,.4)');
  faded(ctx, 0.94, (c) => body(c, line, '#d98a2b', fade(x - r, y - r * 1.2, x - r * 0.1, y - r * 0.25, '#ffe39a', 0.95), fade(x + r * 1.1, y - r * 0.2, x + r * 0.3, y, '#9a5a4a', 0.6)));
  body(ctx, line, null, rim(line, '#ffc75a', 90, 0.9), rim(line, '#fffbe4', 22, 0.95), fade(x + r * 0.3, y + r * 1.02, x + r * 0.05, y + r * 0.36, '#ffc75a', 0.9));
  const seeds = chance(207, 200);
  for (let i = 0; i < 44; i++) { // it is never still in there
    const a = seeds[i * 4] * TAU + t * (0.5 + 0.7 * seeds[i * 4 + 1]);
    const far = r * (0.2 + 0.68 * seeds[i * 4 + 2]);
    const size = 4 + 9 * seeds[i * 4 + 3];
    form(ctx, (c) => c.arc(x + far * Math.cos(a), y + 30 + far * 0.86 * Math.sin(a) + 14 * Math.sin(t * 1.7 + i), size, 0, 7), `rgba(255,226,150,${0.25 + 0.3 * seeds[i * 4 + 1]})`);
  }
  levers3(ctx, t, levers);
  form(ctx, smooth([[x - r * 0.74, y - r * 0.2], [x - r * 0.5, y - r * 0.62], [x - r * 0.36, y - r * 0.68], [x - r * 0.56, y - r * 0.2]]), 'rgba(255,255,246,.8)');
  // the tray with the one that is left out
  if (tray > 0) {
    const [tx, ty] = [mix(2240, 1530, tray), 752];
    faded(ctx, clamp(tray * 2), (c) => {
      form(c, (q) => q.ellipse(tx + 16, ty + 46, 276, 58, 0, 0, 7), 'rgba(36,22,84,.5)');
      const plateShape = (q) => q.ellipse(tx, ty, 270, 66, 0, 0, 7);
      body(c, (q) => q.ellipse(tx, ty + 14, 270, 66, 0, 0, 7), '#6a5f9c');
      body(c, plateShape, '#b9b2d8', fade(tx - 260, ty - 70, tx + 60, ty + 30, '#ffffff', 0.9), fade(tx + 260, ty + 60, tx, ty, '#6a5fa8', 0.8), rim(plateShape, '#fffaf0', 9, 0.9));
      lever(c, tx - 8, ty - 26, 1.3, { kind: 3, lit: 0, rot: 1.45, sharp: 1.4, shadow: 0.35 });
      nameplate(c, 'c-MYC', tx, ty + 100, false);
    });
  }
  if (label > 0) faded(ctx, label, (c) => {
    form(c, (q) => q.roundRect(54, 54, 672, 62, 10), 'rgba(30,24,84,.72)');
    type(c, 'LIFE BIOSCIENCES · PHASE 1 · 2026', 84, 95, { size: 29, font: 'sans', weight: 700, sp: 3, color: '#fff3da' });
  });
}
function nameplate(c, name, x, y, lit) {
  form(c, (q) => q.roundRect(x - 92, y - 34, 184, 62, 12), lit ? '#fff3d0' : '#d9d2ea');
  type(c, name, x, y + 14, { size: 44, font: 'sans', weight: 800, sp: 2, align: 'center', color: '#2a1c5c' });
}
function levers3(ctx, t, there) {
  NAMES.forEach((name, i) => {
    const on = there(i);
    if (on <= 0) return;
    const [x, y] = [DROP.x + (i - 1) * 212, DROP.y - 40 - 340 * (1 - bk(on, 1.4)) + 9 * Math.sin(t * 1.5 + i * 1.9)];
    faded(ctx, clamp(on * 3), (c) => {
      halo(c, x, y, 250, '#fffbe0', 0.7 * on, { grain: 0.3 });
      lever(c, x, y, 1.6, { kind: i, lit: 1, rot: 0.07 * Math.sin(t * 1.1 + i * 2), sharp: 1.6, shadow: 0.18 });
      nameplate(c, name, x, y + 262, true);
    });
  });
}
