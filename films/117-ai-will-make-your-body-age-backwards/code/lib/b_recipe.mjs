// Station B, 3.27: the words of Harvard are only heard. A handwritten recipe is rubbed out line by line, and the light of a candle behind the page shows that every line is still there.
import { art, blob, circlePts, clamp, form, H, halo, lin, mix, P, plate, prng, q4, s2, scaled, scrawl, type, W } from '../../../../bausatz/index.mjs';
import { box, clipTo, faded, near } from './b_kit.mjs';
import { plaque } from './e_kit.mjs';
import { ageAt, body, candle, fade, rim } from './signs.mjs';

const PAGE = { x: 1400, y: 424, w: 770, h: 748, tilt: 0.022 }; // its middle
const LINES = ['atg gct cca tta', 'gac aag ggt cta', 'tcc atg cga aat', 'ggc tta cag tga', 'cat gga acc ttg'];
const XH = 37;
const LEFT = -302;
const lineAt = (i) => -142 + i * 112; // baseline on the page
const FLAME = [30, 96]; // the place of the flame behind the page
const INK = '#3a2350';

const kitchen = () => art('b recipe wall', W + 240, H + 240, (c) => {
  c.translate(120, 120);
  c.drawImage(plate(W + 240, H + 240, (x, y) => 0.1 + 0.74 * near(x - 120, y - 120, 1400, 430, 1000, 0.85, 1.2), [[0, '#1a1548'], [0.35, '#3d2c70'], [0.62, '#7c4874'], [0.85, '#c07a62'], [1, '#e8ae78']], { grain: 0.32, seed: 88 }), -120, -120);
  for (let i = 0; i < 12; i++) for (let k = 0; k < 5; k++) { // tiles of a kitchen wall
    const [x, y] = [-110 + i * 176 + (k % 2) * 88, -100 + k * 176];
    form(c, box(x, y, 170, 170), 'rgba(255,214,170,.035)', fade(x + 170, y + 170, x + 40, y + 40, '#140f3a', 0.28));
  }
  form(c, box(-120, 846, W + 240, 24), '#e2a070', fade(0, 0, 900, 0, '#6a3f62', 0.8), fade(W + 60, 0, 1500, 0, '#6a3f62', 0.7));
  form(c, box(-120, 868, W + 240, 380), '#4c2f62', fade(0, 866, 0, 940, '#a8685c', 0.6), fade(0, 1080, 0, 930, '#1c1440', 0.9));
}, 1);
const paper = () => art('b recipe page', PAGE.w + 80, PAGE.h + 80, (c) => {
  c.translate(PAGE.w / 2 + 40, PAGE.h / 2 + 40);
  const [w, h] = [PAGE.w / 2, PAGE.h / 2];
  const random = prng(12);
  const edge = [];
  for (const [[x0, y0], [x1, y1]] of [[[-w, -h], [w, -h]], [[w, -h], [w, h]], [[w, h], [-w, h]], [[-w, h], [-w, -h]]]) for (let i = 0; i < 14; i++) edge.push([mix(x0, x1, i / 14) + (random() - 0.5) * 5, mix(y0, y1, i / 14) + (random() - 0.5) * 5]);
  const sheet = (q) => blob(q, edge, { k: 0.4 });
  body(c, sheet, '#f0d9ac', fade(-w, h, 100, -100, '#c48d6c', 0.6), fade(w, -h, 0, 40, '#fff4d2', 0.7), rim(sheet, '#fff8e0', 7, 0.7));
  form(c, box(-w, -4, 2 * w, 7), 'rgba(150,96,80,.28)', fade(0, 3, 0, -4, '#fff2d0', 0.5)); // it was folded once
  for (const [x, y, r] of [[w - 128, h - 116, 74], [-w + 96, -h + 420, 34]]) { // a cup stood on it
    c.save(); c.lineWidth = 9; c.strokeStyle = 'rgba(160,96,62,.26)'; c.beginPath(); c.arc(x, y, r, 0.4, 6.1); c.stroke(); c.restore();
  }
  for (let i = 0; i < 26; i++) form(c, (q) => q.arc(-w + random() * 2 * w, -h + random() * 2 * h, 1.5 + random() * 5, 0, 7), 'rgba(160,96,62,.2)');
}, 1.4);
const BLOT = Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * 2 * Math.PI; const r = 46 + 17 * Math.sin(i * 2.7) + (i % 5 === 0 ? 20 : 0); return [Math.cos(a) * r * 1.15, Math.sin(a) * r]; });

function eraser(c, x, y, tilt) {
  scaled(c, x, y, 1, (q) => {
    form(q, (p) => p.ellipse(6, 44, 92, 14, 0, 0, 7), 'rgba(50,20,50,.32)');
    const block = (p) => p.roundRect(-88, -44, 176, 88, 20);
    body(q, block, '#c9566a', fade(-90, 60, 30, -30, '#6a2450', 0.75), fade(90, -60, 0, 10, '#ffc0a0', 0.7), rim(block, '#ffd8c0', 6, 0.7));
    const sleeve = (p) => p.roundRect(-14, -50, 108, 100, 12);
    body(q, sleeve, '#3b4a9a', fade(0, 60, 20, -40, '#1a1a58', 0.8), rim(sleeve, '#a8b8f0', 5, 0.6));
  }, tilt);
}

/**
 * erase[i] = second at which line i is wiped (one after the other), start = second of the first word · blot = second of the ink drop · light 0..1 = the candle stands behind the page
 * read 0..5 = how many lines are read again in gold · dim 0..1 = the room gets darker while all seems lost · named 0..1
 */
export function recipe(ctx, t, { erase, blot, light, read, dim, named }) {
  ctx.drawImage(kitchen(), -120, -120);
  if (dim > 0) { ctx.save(); ctx.globalAlpha *= 0.42 * dim * (1 - light); ctx.fillStyle = '#120c34'; ctx.fillRect(-200, -200, W + 400, H + 400); ctx.restore(); }
  const flicker = 1 + 0.025 * Math.sin(t * 9.1) + 0.02 * Math.sin(t * 5.3);
  const flameX = mix(W + 260, PAGE.x + FLAME[0], q4(light));
  const flameY = PAGE.y + FLAME[1];
  const tall = 860 - flameY;
  if (light > 0) {
    halo(ctx, flameX, flameY, 980, '#ffb860', 0.62 * light * flicker, { grain: 0.35 });
    candle(ctx, flameX, 860, tall / ageAt(45), { age: 45, wide: 0.34, t, lit: 1, run: 0.5, flameSize: 0.24, glow: 2.2 });
    const wax = (q) => q.roundRect(flameX - 98, 700, 196, 146, 10);
    body(ctx, wax, '#e9c98c', fade(flameX - 100, 0, flameX - 10, 0, '#8a5560', 0.75), fade(flameX + 100, 0, flameX + 20, 0, '#8a5560', 0.6), fade(0, 700, 0, 830, '#fff3cf', 0.8));
    const dish = (q) => { q.moveTo(flameX - 172, 826); q.quadraticCurveTo(flameX, 846, flameX + 172, 826); q.quadraticCurveTo(flameX + 128, 868, flameX + 92, 868); q.lineTo(flameX - 92, 868); q.quadraticCurveTo(flameX - 128, 868, flameX - 172, 826); q.closePath(); };
    body(ctx, dish, '#c98a3a', fade(flameX - 180, 880, flameX - 30, 830, '#5a2f4c', 0.8), fade(flameX, 818, flameX, 846, '#fff0b8', 0.8), rim(dish, '#ffe6a4', 5, 0.8));
  }
  scaled(ctx, PAGE.x, PAGE.y, 1, (c) => {
    // its shadow on the wall
    c.save(); c.globalAlpha *= 0.5; form(c, box(-PAGE.w / 2 + 18, -PAGE.h / 2 + 24, PAGE.w, PAGE.h), 'rgba(18,8,44,.55)'); c.restore();
    c.drawImage(paper(), -PAGE.w / 2 - 40, -PAGE.h / 2 - 40, PAGE.w + 80, PAGE.h + 80);
    const there = s2(lin(0.45, 1, light));
    const [fx, fy] = [flameX - PAGE.x, FLAME[1]];
    c.save();
    clipTo(c, box(-PAGE.w / 2 + 3, -PAGE.h / 2 + 3, PAGE.w - 6, PAGE.h - 6));
    if (dim > 0) form(c, box(-400, -400, 800, 800), `rgba(66,36,92,${0.42 * dim * (1 - there)})`);
    if (light > 0) { // the flame shines through the paper
      form(c, box(-400, -400, 800, 800), `rgba(196,104,58,${0.4 * light})`);
      halo(c, fx, fy - 50, 640, '#ffd27a', 0.95 * light * flicker, { op: 'source-over', grain: 0.25 });
      halo(c, fx, fy - 46, 250, '#fffbe2', 0.85 * light * flicker, { op: 'source-over', grain: 0.12 });
    }
    // title
    type(c, 'how to be a young cell', LEFT, -266, { size: 60, color: INK });
    form(c, box(LEFT, -240, 604, 4), 'rgba(90,50,90,.55)');
    LINES.forEach((line, i) => {
      const y = lineAt(i);
      const gone = lin(0, 0.62, t - erase[i]);
      const lit = clamp(read - i);
      if (gone < 1) { // still ink, up to the place of the eraser
        c.save(); clipTo(c, box(mix(LEFT - 30, LEFT + 650, gone), y - 90, 700, 130)); scrawl(c, line, LEFT, y, XH, { color: INK, lw: 0.17 }); c.restore();
      }
      if (gone > 0 && there < 1) faded(c, (1 - there) * Math.min(1, gone * 2), (q) => { clipTo(q, box(LEFT - 30, y - 90, 680 * gone, 130)); scrawl(q, line, LEFT, y, XH, { color: '#d2ac86', lw: 0.12, a: 0.4 }); });
      if (there > 0) scrawl(c, line, LEFT, y, XH, { color: '#8a4a34', lw: 0.17, a: there });
      if (lit > 0) { // read again
        faded(c, 0.62 * s2(Math.min(1, lit * 3)), (q) => form(q, (p) => p.roundRect(LEFT - 22, y - 62, 24 + 632 * lit, 88, 20), '#ffe58e'));
        c.save(); clipTo(c, box(LEFT - 40, y - 90, 40 + 640 * lit, 130)); scrawl(c, line, LEFT, y, XH, { color: '#4a1744', lw: 0.23 }); c.restore();
      }
    });
    const drop = t - blot;
    if (drop > -0.28) { // a drop of ink falls on the fourth line
      const [bx, by] = [118, lineAt(3) - 14];
      const spread = q4(lin(0, 0.45, drop));
      if (drop < 0) form(c, (q) => q.ellipse(bx, mix(-460, by, lin(-0.28, 0, drop) ** 1.6), 15, 24, 0, 0, 7), '#2a1a5a');
      else faded(c, 1 - 0.72 * there, (q) => scaled(q, bx, by, 0.3 + 0.7 * spread, (p) => { form(p, (o) => blob(o, BLOT), '#2a1a5a', fade(60, 60, -20, -20, '#120c34', 0.7)); for (const [dx, dy, r] of [[96, -34, 9], [-92, 40, 12], [70, 66, 7]]) form(p, circlePts(dx, dy, r, 24), '#2a1a5a'); }));
    }
    c.restore();
    for (const x of [-250, 250]) { // wooden pegs
      const peg = (q) => q.roundRect(x - 17, -PAGE.h / 2 - 40, 34, 96, 8);
      body(c, peg, '#c98548', fade(x + 20, 0, x - 10, 0, '#6a3550', 0.7), rim(peg, '#ffe0a8', 4, 0.7));
    }
    // the eraser runs along the line, crumbs stay behind
    const now = erase.findLastIndex((at) => t >= at - 0.22);
    const last = erase.length - 1;
    if (now >= 0 && t < erase[last] + 1.5) {
      const share = lin(0, 0.62, t - erase[now]);
      const rubs = Math.sin(t * 34) * Math.min(1, 6 * Math.min(share, 1 - share));
      const back = now > 0 ? s2(lin(-0.22, 0, t - erase[now])) : 1;
      const x = now > 0 && back < 1 ? mix(LEFT + 640, LEFT - 20, back) : mix(LEFT - 20, LEFT + 640, share);
      const y = mix(now > 0 ? lineAt(now - 1) : lineAt(now), lineAt(now), back) - 22 + 15 * rubs;
      const off = q4(lin(erase[last] + 0.66, erase[last] + 1.4, t));
      const on = q4(lin(erase[0] - 0.22, erase[0], t));
      eraser(c, x + 700 * off + 600 * (1 - on), y + 40 * off, -0.14 + 0.05 * rubs);
    }
    const random = prng(31);
    erase.forEach((at, i) => { for (let k = 0; k < 9; k++) { const u = t - at - 0.07 * k; const [px, v] = [LEFT + 60 + k * 66 + random() * 40, 30 + random() * 60]; if (u > 0 && u < 1.1) faded(c, 1 - u / 1.1, (q) => form(q, (p) => p.ellipse(px + 30 * u, lineAt(i) + 12 + v * u + 320 * u * u, 8, 3.6, u * 5 + k, 0, 7), '#b0506a')); } });
  }, PAGE.tilt);
  if (named > 0) plaque(ctx, 412, 786, 'HARVARD MEDICAL SCHOOL', 'ORIGINAL AUDIO · 2023', { size: 31, come: named });
}
