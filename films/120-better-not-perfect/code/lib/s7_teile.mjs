// Film #120, station 7 · the ending: things that only the last two minutes need. Shared things live in f120_teile.mjs, the places we come back to in hook_, s2_ and s3_teile.mjs.
//   naht(x) the edge of light of the first frame · halle (the hall from below the lamp) · etikett (tag on a string) · plan (sheet the machine draws on) · weltBaustelle · erdkugel, haustuer · himmelsPfosten …
import {
  art, at, blob, canvas, circlePts, CITIES, clamp, dress, even, flatLook, form, H, halo, limb, lin, memo, mix, mixHex, orb, orbIn, osc, P, personF, personS, plate, prng, q4, rgba, rrPts, s2, scaled, sh, soft, spline, type, W, worldDots
} from '../../../../bausatz/index.mjs';
import { funkeln, milchstrasse, trompete } from './s3_teile.mjs';
import { schuhAus } from './hook_teile.mjs';
import { anlage, COAT, HOLZ, holz, kindF, lichtkreis, loeffel, MUSTER, NACHT, pfosten, schuh, SCHUH, strich, WARM, WHO } from './f120_teile.mjs';

export const poly = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export const ALLES = poly(-140, -140, W + 280, H + 280);
export const s16 = (u) => Math.round(clamp(u) * 16) / 16;
/** Draws a finished picture once and keeps it: (x, y) = its corner, the drawing uses picture px */
export const einmal = (ctx, key, x, y, w, h, draw, d = 1) => ctx.drawImage(art(`s7 ${key}`, w, h, (c) => { c.translate(-x, -y); draw(c); }, d), x, y, w, h);
/** A wall, sky or floor lit from one place */
export const wand = (ctx, key, [x, y, w, h], value, stops, more = {}) => ctx.drawImage(memo(`s7 wall ${key}`, () => plate(w, h, (px, py) => clamp(value(px + x, py + y)), stops, { grain: 0.28, seed: key.length + 2, ...more })), x, y, w, h);
/** Clip to an outline */
export const nur = (ctx, pts, draw) => {
  ctx.save();
  ctx.beginPath();
  if (typeof pts === 'function') pts(ctx); else { pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); }
  ctx.clip();
  draw(ctx);
  ctx.restore();
};
export const blass = (ctx, a, draw) => { if (a <= 0.004) return; ctx.save(); ctx.globalAlpha *= clamp(a); draw(ctx); ctx.restore(); };
let zweitesBild = null;
/** Paints a whole picture on a second canvas. bleibt(c) may then fill, with a gradient, what stays of it: so one picture can pass softly into the other. Use the result at once, there is only one such canvas */
export const folie = (draw, bleibt = null) => {
  zweitesBild ??= canvas(W, H);
  const [bild, c] = zweitesBild;
  c.reset();
  draw(c);
  if (bleibt) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'destination-in'; bleibt(c); c.globalCompositeOperation = 'source-over'; }
  return bild;
};
/** For folie: full before (x0, y0), nothing left behind (x1, y1) */
export const verlauf = (x0, y0, x1, y1) => (c) => { const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.5, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); };
/** Zoom of a drawing about (x, y) */
export const nah = (ctx, s, x, y, draw, dx = 0, dy = 0) => { ctx.save(); ctx.translate(x + dx, y + dy); ctx.scale(s, s); ctx.translate(-x, -y); draw(ctx); ctx.restore(); };

// ── S.01 · the edge of light ──
export const naht = (x) => 760 + ((x - 300) * -430) / 1320;
const DIELE = 884; // where wall and floor meet
const hallenWand = (warm) => art(`s7 hall ${warm}`, W + 200, H + 200, (c) => {
  c.translate(100, 100);
  const stops = warm ? [[0, '#5a3154'], [0.3, '#96583c'], [0.6, '#dd944f'], [1, '#ffd48a']] : [[0, '#060922'], [0.4, '#0d1440'], [0.75, '#1a2460'], [1, '#2d3c86']];
  const boden = warm ? [[0, '#3a2040'], [0.4, '#85492f'], [0.75, '#cf8a48'], [1, '#ffcf84']] : [[0, '#05071c'], [1, '#141c50']];
  c.drawImage(plate(W + 200, DIELE + 100, (x, y) => (warm ? 0.12 + 0.9 * Math.exp(-((Math.hypot(x - 1840, (y - 720) * 1.25) / 1150) ** 1.5)) : 0.2 + 0.5 * Math.exp(-((Math.hypot(x - 620, y - 440) / 640) ** 1.6))) + (Math.floor(x / 64) % 2 ? 0.02 : 0), stops, { grain: 0.28, seed: 4 }), -100, -100);
  c.drawImage(plate(W + 200, H + 100 - DIELE, (x, y) => (warm ? 0.16 + 0.8 * Math.exp(-((Math.hypot((x - 1800) / 1300, (y - 40) / 420)) ** 1.6)) : 0.35) + (Math.abs((((x - 1060) / (1 + y / 240) + 4000) / 170) % 1 - 0.5) > 0.487 ? -0.14 : 0), boden, { grain: 0.26, seed: 6 }), -100, DIELE);
  const dark = warm ? '#5a2f3c' : '#0a0f36';
  form(c, poly(-100, DIELE - 44, W + 200, 44), mixHex(dark, '#b87042', warm ? 0.5 : 0.06), sh(0, DIELE - 46, 0, DIELE - 26, warm ? '#ffd08a' : '#24327a', 0.5));
  // the door behind you
  const [base, lit, deep] = warm ? ['#37705a', '#b9d29a', '#16342f'] : ['#0c2036', '#1c3a58', '#060d22'];
  form(c, poly(1002, -100, 660, DIELE + 100), base, sh(1700, 500, 1020, 700, lit, 0.45), sh(980, 0, 1240, 100, deep, 0.7));
  for (const [x, y, w, h] of [[1070, 60, 220, 420], [1370, 60, 220, 420], [1070, 580, 220, 220], [1370, 580, 220, 220]]) {
    form(c, poly(x, y, w, h), mixHex(base, deep, 0.45), sh(x, y, x + 90, y + 120, deep, 0.6), sh(x + w, y + h, x + w * 0.5, y + h * 0.6, lit, 0.35));
    form(c, poly(x, y + h - 9, w, 9), mixHex(base, lit, 0.4));
  }
  form(c, circlePts(1614, 540, 24, 40), warm ? '#a8722e' : '#1c2650', orb(1620, 532, 24, warm ? '#fff0b8' : '#5a6cb0', 0.9));
  form(c, poly(1662, -100, 92, DIELE + 100), warm ? HOLZ[0] : '#121a48', sh(1770, 0, 1670, 0, warm ? HOLZ[1] : '#26347c', 0.7));
  // our post
  form(c, poly(1000, -100, 40, DIELE + 100), rgba('#0a0820', warm ? 0.34 : 0.5));
  pfosten(c, 936, -100, DIELE, 132, { tone: warm ? 'lampe' : 'nacht', side: 0.16, size: 'nah', from: 400, l: warm ? 0.3 : 0.15, r: warm ? 0.8 : 0.1 });
  [[836, 11], [770, 12], [712, 13], [660, 14], [614, 15]].forEach(([y, seed], i) => strich(c, 892, y, 92 - 8 * (i % 2), { thick: 7, seed, color: warm ? '#2a2138' : '#04061a' }));
});
/** The hall of the first shot. an 0..1 = how much of it is there besides the bare edge */
export function halle(ctx, t, { an = 1, muster = MUSTER.aus } = {}) {
  form(ctx, ALLES, NACHT);
  blass(ctx, an, (c) => {
    c.drawImage(hallenWand(false), -100, -100);
    anlage(c, 470, 318, 208, { muster, l: 0.5, right: 0.35, glow: 0.9 });
  });
  const unten = [[-140, naht(-140)], [W + 140, naht(W + 140)], [W + 140, H + 140], [-140, H + 140]];
  nur(ctx, unten, (c) => {
    blass(c, an, () => {
      c.drawImage(hallenWand(true), -100, -100);
      anlage(c, 470, 318, 208, { muster, l: 0.5, right: 1, glow: 0 });
    });
  });
  // the light itself: brightest at the edge
  nur(ctx, unten, (c) => {
    c.translate(300, 760);
    c.rotate(Math.atan2(-430, 1320));
    form(c, poly(-700, 0, 2900, 200), null, sh(0, 0, 0, mix(26, 150, an), WARM, mix(0.75, 0.4, an)));
    form(c, poly(-700, 0, 2900, 12), WARM);
  });
}

// ── S.04 · all those people, on the last mark ──
const LEUTE = [
  ['S', 1.0, 'you', 0], ['F', 1.12, 'woman1926'], ['K', 0.8, 'boy'], ['S', 1.02, 'captain', 1], ['F', 1.2, 'engineer'], ['K', 0.72, 'daughter'],
  ['F', 1.1, 'father'], ['S', 0.98, 'old', 1], ['K', 0.78, 'boy'], ['F', 1.16, 'rival'], ['S', 1.0, 'engineer', 0], ['F', 1.08, 'old'],
].map(([kind, tall, who, flip], i) => ({ kind, tall, who, flip, i }));
const MANTEL = ['flieder', 'moos', 'schiefer', 'flasche', 'pflaume', 'schlaf', 'captain']; // yellow is you, orange is she
/** am(share, height) → [x, y, px per metre] on the front of the post. weg 0..1 = they make room in the middle */
export function picknick(ctx, t, am, height, { weg = 0, hoch = 1, licht = 1 } = {}) {
  LEUTE.forEach(({ kind, tall, who, i }) => {
    const share = -0.44 + (i / (LEUTE.length - 1)) * 0.88;
    const side = Math.sign(share);
    const away = Math.abs(share) / 0.44;
    const u = q4(lin(0.3 * away, 0.7 + 0.3 * away, weg)); // the ones in the middle go first
    const [x, y, k] = am(share + side * u * mix(0.175, 0.03, away), height);
    const look = { ...WHO[who].look, coat: COAT[MANTEL[i % MANTEL.length]] };
    const h = tall * k * 1.16;
    const live = u > 0.02 && u < 0.98 ? 1 : 0;
    form(ctx, (q) => q.ellipse(x - h * 0.16, y - h * 0.26, h * 0.2, h * 0.36, 0.12, 0, 7), rgba('#3a1a2a', 0.24 * licht));
    const turn = 0.35 * Math.sin(i * 2.1) + 0.12 * Math.sin(t * 0.9 + i);
    const mal = (c, px, py, ph, zeit, dreh) => {
      if (kind === 'S') { // seated on the line, their back to us: from the hip up
        nur(c, poly(px - ph, py - ph * 1.2, 2 * ph, ph * 1.2 + 3), (d) => {
          form(d, (q) => blob(q, [[px - ph * 0.17, py + 4], [px - ph * 0.15, py - ph * 0.12], [px + ph * 0.15, py - ph * 0.12], [px + ph * 0.17, py + 4]]), look.coat[0], sh(0, py + 4, 0, py - ph * 0.14, look.coat[2], 0.6));
          personF(d, px, py + ph * 0.43, ph, { t: zeit, look, hair: WHO[who].hair, short: WHO[who].short, back: 1, nod: 0.9 * hoch, turn: dreh, arms: 'down', l: 0.9, r: 0.3 });
        });
      } else if (kind === 'F') personF(c, px, py, ph, { t: zeit, look, hair: WHO[who].hair, short: WHO[who].short, back: 1, nod: 0.9 * hoch, turn: dreh, arms: i % 2 ? 'down' : 'pocket', ph: live * t * 1.6, amp: live * 0.5, l: 0.9, r: 0.3 });
      else kindF(c, px, py, ph, { t: zeit, who: { ...WHO[who], look }, back: 1, nod: 0.9 * hoch, turn: dreh, arms: i === 2 ? 'up' : 'down', l: 0.9, r: 0.3 });
    };
    if (live && kind === 'F') mal(ctx, x, y, h, t + i, turn);
    else { // who only sits or stands is one picture that sways a little
      const g = Math.round(tall * 176 * 1.16);
      const bild = art(`s7 picnic ${i} ${hoch}`, g * 1.1, g * 1.4, (c) => mal(c, g * 0.55, g * 1.3, g, i, 0.35 * Math.sin(i * 2.1)));
      ctx.save(); ctx.translate(x, y); ctx.rotate(0.022 * Math.sin(t * 0.9 + i) + 0.012 * Math.sin(t * 1.9 + 2 * i)); ctx.scale(h / g, (h / g) * (1 + 0.012 * Math.sin(t * 1.6 + i))); ctx.drawImage(bild, -g * 0.55, -g * 1.3, g * 1.1, g * 1.4); ctx.restore();
    }
  });
}
/** The outline of the girl in the ring of light: drawn like an old photograph */
const SEPIA = { ...WHO.girl.look, coat: ['#b5602c', '#ffd49a', '#6a2c1c'], skin: ['#b87a4c', '#ffdca4', '#5e3424'], legs: ['#5a3a4a', '#c08a64', '#2e1c30'], hair: '#3a1c1c' };
export const traumKind = (ctx, x, y, h, t, { wut = 0 } = {}) => kindF(ctx, x, y, h, { t, who: { ...WHO.girl, look: SEPIA }, arms: 'cross', shoes: 1, bib: 1, turn: 0.25 + 0.3 * Math.sin(t * 2.2) * wut, nod: -0.25 * wut, hop: 0, l: 1, r: 0.7 });

// ── S.07 · the big spoon in front, with its card ──
export function kaertchen(ctx, x, y, w, { rot = 0, a = 1 } = {}) {
  scaled(ctx, x, y, w / 100, (c) => {
    c.globalAlpha *= a;
    c.rotate(rot);
    form(c, poly(-46, -20, 100, 48), rgba('#070a22', 0.4));
    form(c, poly(-50, -26, 100, 48), P.paper, sh(-50, -26, 10, 10, '#fffaf0', 0.8), sh(50, 24, 0, 0, '#d8a765', 0.5));
    type(c, 'NO, THANK YOU', 0, 3.4, { size: 11.6, weight: 700, align: 'center', color: '#1b1f4a' });
  });
}

/** An arm for personF({ arms: 'none' }): units of the person, feet = origin, points = [shoulder, elbow, hand] */
export function armP(ctx, x, y, h, points, look, { l = 1, r = 0.3, held = null, wide = 1 } = {}) {
  const [coat, lit, dark] = look.coat;
  const [skin, skinLit, skinDark] = look.skin;
  scaled(ctx, x, y, h / 1000, (c) => {
    const [, e, f] = points;
    const w = Math.atan2(f[1] - e[1], f[0] - e[0]);
    const tip = [f[0] + 30 * Math.cos(w), f[1] + 30 * Math.sin(w)];
    held?.(c, tip, w);
    form(c, circlePts(tip[0], tip[1], 31 * wide, 26), skin, sh(tip[0] - 30, tip[1] - 30, tip[0], tip[1], skinLit, 0.8 * l), sh(tip[0] + 30, tip[1] + 34, tip[0], tip[1], skinDark, 0.6));
    form(c, limb(points, [52 * wide, 46 * wide, 35 * wide]), coat, sh(Math.min(e[0], f[0]) - 50, e[1] - 50, e[0], e[1], lit, 0.8 * l), sh(e[0] + 40, e[1] + 66, e[0], e[1], dark, 0.6), sh(Math.max(e[0], f[0]) + 60, 0, Math.max(e[0], f[0]), 0, lit, 0.6 * r));
  });
}

// ── S.09 · CHANGED TODAY: a tag on a string on everything that is new ──
/** x, y = the hole of the tag, w = its length. It hangs, sway in radians */
export function etikett(ctx, x, y, w, { sway = 0, schnur = 60, flip = false, text = true, l = 1, flach = false } = {}) {
  ctx.save();
  ctx.translate(x, y);
  if (schnur) form(ctx, limb([[0, -schnur], [2, 0]], [Math.max(1, w * 0.007), Math.max(1, w * 0.007)]), '#f3e6c6');
  ctx.rotate(sway + (flip ? -0.05 : 0.05));
  const [a, b] = [w * 0.31, w];
  const shape = [[-a * 0.5, -w * 0.05], [a * 0.5, -w * 0.05], [a, w * 0.13], [a, b * 0.92], [-a, b * 0.92], [-a, w * 0.13]];
  if (!flach) form(ctx, shape.map(([px, py]) => [px + w * 0.035, py + w * 0.05]), rgba('#050822', 0.45));
  form(ctx, shape, '#f1dcae', sh(-a * 1.1, 0, a * 0.5, w * 0.3, '#fffaf0', 0.8 * l), sh(a * 1.2, w, -a * 0.2, w * 0.4, '#c98f58', 0.6));
  form(ctx, circlePts(0, w * 0.045, w * 0.036, 24), '#141a4c');
  if (text) {
    type(ctx, 'CHANGED', 0, w * 0.4, { size: w * 0.112, weight: 700, align: 'center', color: '#1b1f4a' });
    type(ctx, 'TODAY', 0, w * 0.56, { size: w * 0.16, weight: 700, align: 'center', color: '#1b1f4a' });
    strich(ctx, -a * 0.68, w * 0.72, a * 1.36, { thick: w * 0.014, seed: 4, color: '#8a5a34' });
  }
  ctx.restore();
}
const ziegel = (c, pts, [base, lit, dark], seed, size = 38) => { // crooked old shingles
  const r = prng(seed);
  nur(c, pts, (q) => {
    const xs = pts.map(([a]) => a); const ys = pts.map(([, b]) => b);
    const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    form(q, poly(x0, y0, x1 - x0, y1 - y0), dark);
    for (let y = y0 - size, k = 0; y < y1 + size; y += size * 0.62, k += 1) for (let x = x0 - (k % 2) * size * 0.5; x < x1 + size; x += size) {
      const [dx, dy, tone] = [(r() - 0.5) * 7, (r() - 0.5) * 8, r()];
      form(q, (p) => blob(p, [[x + dx + 1, y + dy, 1], [x + size - 2 + dx, y + dy, 1], [x + size - 3 + dx, y + size * 0.75 + dy], [x + size * 0.5 + dx, y + size * 1.02 + dy], [x + 3 + dx, y + size * 0.75 + dy]]), mixHex(base, tone > 0.82 ? '#6d7a4a' : dark, tone * 0.45), sh(x, y + size, x + size * 0.3, y, lit, 0.35 + 0.3 * tone));
    }
  });
};
export const HAUS = { l: 690, r: 1262, traufe: 486, first: 236, unten: 930 };
/** The street at the blue hour, without the new roof and the tags */
export const blaueStrasse = () => art('s7 street b', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => clamp(0.02 + 0.92 * lin(80, 900, y) + 0.2 * Math.exp(-((Math.hypot(x - 260, y - 820) / 620) ** 2))), [[0, '#0b1244'], [0.34, '#26398e'], [0.62, '#7a6fb4'], [0.84, '#e09a8c'], [1, '#ffcf8e']], { grain: 0.26, seed: 9 }), -100, -100);
  const r = prng(6);
  for (let i = 0; i < 46; i += 1) form(c, circlePts(-60 + r() * 2040, -60 + r() * 330, 1 + r() ** 4 * 2.6, 12), rgba('#eef2ff', 0.35 + 0.5 * r()));
  // far roofs
  for (let i = 0; i < 14; i += 1) { const [x, y, w] = [-80 + i * 150, 690 - (i * 53) % 70, 128 + (i * 31) % 60]; form(c, [[x, 960], [x, y], [x + w / 2, y - 66], [x + w, y], [x + w, 960]], '#4a4684', sh(x, 0, x + w, 0, '#c98a94', 0.5)); }
  const fenster = (x, y, w, h, hell = 1) => {
    form(c, poly(x - 9, y - 9, w + 18, h + 18), '#e9dcc4', sh(x + w, 0, x, 0, '#8a7aa8', 0.7));
    form(c, poly(x, y, w, h), hell ? '#ffc873' : '#26306e', orb(x + w * 0.5, y + h * 0.7, w * 0.8, hell ? '#fff2c0' : '#5a6cb8', 0.8));
    form(c, poly(x + w / 2 - 3, y, 6, h), '#c9b492'); form(c, poly(x, y + h * 0.42, w, 6), '#c9b492');
  };
  // left house, cut off by the edge: new awning
  form(c, poly(-140, 330, 760, 640), '#33508f', sh(-140, 700, 420, 420, '#d98f8a', 0.55), sh(640, 0, 380, 0, '#141c50', 0.8));
  form(c, [[-140, 330], [640, 330], [600, 236], [-140, 236]], '#1a2154', sh(-140, 330, 200, 240, '#8a6fa4', 0.6));
  fenster(80, 420, 130, 170); fenster(330, 420, 130, 170, 0);
  form(c, poly(40, 690, 470, 240), '#ffd18a', orb(230, 860, 260, '#fff4c8', 0.8));
  for (let i = 0; i < 9; i += 1) form(c, [[20 + i * 58, 640], [78 + i * 58, 640], [66 + i * 64, 726], [2 + i * 64, 726]], i % 2 ? '#f3e6d0' : '#3f8f98', sh(0, 640, 0, 726, i % 2 ? '#a79ac4' : '#1c3f66', 0.55));
  // right house: new balcony
  form(c, poly(1330, 250, 760, 720), '#7a4a66', sh(1330, 500, 1700, 500, '#f0a98a', 0.6), sh(2060, 0, 1760, 0, '#24204e', 0.8));
  form(c, [[1300, 250], [2100, 250], [2100, 120], [1390, 120]], '#3a2a56', sh(1300, 250, 1600, 150, '#c98a94', 0.6));
  fenster(1420, 340, 126, 190); fenster(1660, 340, 126, 190); fenster(1420, 700, 126, 170, 0);
  form(c, poly(1622, 650, 150, 300), '#24306e', sh(1622, 0, 1740, 0, '#8a7ab8', 0.6));
  // our house
  const { l, r: right, traufe, first, unten } = HAUS;
  form(c, poly(l + 24, traufe - 10, right - l - 48, unten - traufe + 20), '#c9854f', sh(l, 800, l + 380, 560, '#ffd9a0', 0.75), sh(right, 0, right - 300, 0, '#5a2f56', 0.75));
  form(c, [[l + 24, traufe], [(l + right) / 2 + 14, first + 26], [right - 24, traufe]], '#b06f48', sh(l, traufe, l + 380, first + 100, '#ffcf96', 0.6), sh(right, traufe, right - 260, traufe - 60, '#4a2850', 0.8));
  fenster(l + 80, 590, 112, 150); fenster(right - 200, 590, 112, 150);
  form(c, poly(l + 236, 690, 116, 240), '#2f7a62', sh(l + 230, 700, l + 330, 860, '#a9d8a4', 0.7));
  form(c, circlePts(l + 330, 820, 7, 20), '#ffe6a8');
  // the old roof: crooked, mossy, with a crooked chimney and a lit little window
  form(c, [[1090, 400], [1104, 118], [1166, 124], [1176, 440]], '#8a4a4c', sh(1096, 0, 1150, 0, '#f0a98a', 0.8));
  form(c, poly(1088, 108, 90, 18), '#6a3444', sh(1088, 0, 1150, 0, '#ffc09a', 0.8));
  const dach = [[l - 26, traufe + 26], [l + 20, traufe - 24], [l + 128, traufe - 142], [(l + right) / 2 - 26, first - 4], [(l + right) / 2 + 40, first + 10], [right - 116, traufe - 122], [right + 18, traufe + 20], [right - 6, traufe + 40], [(l + right) / 2 + 20, first + 84], [l + 16, traufe + 48]];
  form(c, dach.map(([x, y]) => [x + 6, y + 16]), rgba('#1a1038', 0.5));
  ziegel(c, dach, ['#a8583c', '#ffc48a', '#4a2438'], 4, 40);
  // pavement and street
  form(c, poly(-140, unten, W + 280, 300), '#4a4480', sh(200, unten, 900, unten + 160, '#e0a08e', 0.7), sh(0, H + 100, 0, unten + 30, '#161a4c', 0.85));
  form(c, poly(-140, unten + 44, W + 280, 12), '#2a2a68', sh(-140, 0, 1100, 0, '#c98a94', 0.5));
  for (const [x, w] of [[270, 420], [1000, 300], [1480, 160]]) halo(c, x, unten + 26, w, '#ffcf8a', 0.42, { flat: 0.16 });
});
/** The new roof, one shining sheet. auf 0..1 = it folds back over its right corner */
export function neuesDach(ctx, auf) {
  const { l, r, traufe, first } = HAUS;
  ctx.save();
  ctx.translate(r + 34, traufe + 22);
  ctx.rotate(1.82 * auf);
  ctx.translate(-(r + 34), -(traufe + 22));
  const top = [(l + r) / 2, first - 40];
  form(ctx, [[l - 56, traufe + 24], top, [r + 34, traufe + 24], [r + 34, traufe + 40], [l - 56, traufe + 40]], '#9ec3e6', sh(l - 56, traufe, l + 330, traufe - 120, '#ffffff', 0.9), sh(r + 40, traufe, r - 260, traufe - 60, '#3a5aa8', 0.85));
  for (let i = 1; i < 9; i += 1) { const u = i / 9; const x = mix(l - 40, r + 20, u); const y = u < 0.5 ? mix(traufe + 20, top[1] + 8, u * 2) : mix(top[1] + 8, traufe + 20, u * 2 - 1); form(ctx, poly(x - 1.6, y, 3.2, traufe + 24 - y), rgba('#4a6cb8', 0.55)); }
  form(ctx, limb([[l - 56, traufe + 31], [r + 34, traufe + 31]], [8, 8]), '#e8f4ff', sh(r, 0, l, 0, '#4a6cb8', 0.7));
  ctx.restore();
  const w = 1.82 * auf;
  const [dx, dy] = [l - 56 - (r + 34), 6];
  return [r + 34 + dx * Math.cos(w) - dy * Math.sin(w), traufe + 22 + dx * Math.sin(w) + dy * Math.cos(w)]; // its free corner
}

// ── S.10 · the machine draws, and corrects itself ──
export const bogen = () => art('s7 sheet', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => clamp(0.2 + 0.85 * Math.exp(-((Math.hypot(x - 1060, (y - 560) * 1.1) / 1180) ** 1.8))), [[0, '#0a1548'], [0.45, '#14307c'], [1, '#2f62b4']], { grain: 0.24, seed: 12 }), -100, -100);
  for (let x = -100; x < W + 100; x += 60) form(c, poly(x, -100, x % 300 === 200 ? 2.2 : 1.1, H + 200), rgba('#9cc4f0', x % 300 === 200 ? 0.24 : 0.13));
  for (let y = -100; y < H + 100; y += 60) form(c, poly(-100, y, W + 200, y % 300 === 200 ? 2.2 : 1.1), rgba('#9cc4f0', y % 300 === 200 ? 0.24 : 0.13));
});
/** A line of cyan light along points, u 0..1 = how far; ends with a glowing tip while it moves */
export function lichtlinie(ctx, pts, u, { w = 7, colour = P.c1, a = 1, tip = true } = {}) {
  if (u <= 0) return;
  let total = 0;
  const len = pts.slice(1).map(([x, y], i) => { const d = Math.hypot(x - pts[i][0], y - pts[i][1]); total += d; return d; });
  let rest = total * clamp(u);
  const way = [pts[0]];
  for (let i = 0; i < len.length && rest > 0; i += 1) { const k = Math.min(1, rest / len[i]); way.push([mix(pts[i][0], pts[i + 1][0], k), mix(pts[i][1], pts[i + 1][1], k)]); rest -= len[i]; }
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const [c, k] of [[rgba(P.c2, 0.28), 3.4], [colour, 1], [P.c0, 0.42]]) {
    ctx.strokeStyle = c;
    ctx.lineWidth = w * k;
    ctx.beginPath();
    way.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
  }
  ctx.restore();
  if (tip && u < 1) { const [x, y] = way.at(-1); const k = lin(0, 0.06, u) * lin(1, 0.86, u); halo(ctx, x, y, 90, P.c1, 0.9 * a * k); form(ctx, circlePts(x, y, w * (0.4 + 0.5 * k), 20), '#ffffff'); } // its light goes out before the line is done
}
/** The bridge the machine draws: deck, arch, hangers, piers. teil(i, n) gives how far line i is drawn */
export const BRUECKE = { deck: 640, l: 300, r: 1560, fall: 1080, kurz: 1140 };
const bogenY = (x) => 640 - 440 * (1 - ((x - 930) / 630) ** 2);
export const brueckenLinien = () => {
  const lines = [[[210, 640], [1760, 640]], [[210, 672], [1760, 672]], Array.from({ length: 41 }, (_, i) => { const x = 300 + i * 31.5; return [x, bogenY(x)]; }), Array.from({ length: 41 }, (_, i) => { const x = 300 + i * 31.5; return [x, bogenY(x) - 34 - 20 * Math.sin((i / 40) * Math.PI)]; })];
  for (let i = 1; i < 12; i += 1) { const x = 300 + i * 105; if (i === 4) continue; lines.push([[x, bogenY(x)], [x, i === 8 ? 588 : 640]]); }
  for (const x of [300, 1560]) lines.push([[x - 34, 672], [x - 52, 1010]], [[x + 34, 672], [x + 52, 1010]], [[x - 40, 790], [x + 46, 860]], [[x + 40, 790], [x - 46, 860]]);
  return lines;
};
export const bogenHoehe = bogenY;

// ── S.11 · finished, and unfinished ──
/** An orthographic globe: x, y, r in px, lon = degrees at its middle, tilt = degrees, light = unit vector of the sun, farbe(share of light 0..1, dot) → colour. Fast: one path for each of 12 colours */
export function erde(ctx, x, y, r, { lon = 0, tilt = 12, light = [-0.55, -0.35, 0.76], stufen = ['#0c1a52', '#2f7f8c', '#cfe6a8'], meer = ['#16307f', '#5d9be0', '#081038'], dot = 0.0225, x0 = -80, x1 = W + 80, y0 = -80, y1 = H + 80, each = null } = {}) {
  const [cl, sl] = [Math.cos((tilt * Math.PI) / 180), Math.sin((tilt * Math.PI) / 180)];
  const big = r > 900;
  form(ctx, circlePts(x, y, r, big ? 360 : 140), meer[2], light[2] > -0.6 && orb(x + light[0] * r * 0.72, y + light[1] * r * 0.72, r * 1.5, meer[0], 0.95 * lin(-0.6, -0.1, light[2]), 1.3), light[2] > -0.3 && orb(x + light[0] * r * 0.75, y + light[1] * r * 0.75, r * 0.86, meer[1], 0.75 * lin(-0.3, 0.45, light[2]), 1.2));
  const n = 12;
  const paths = Array.from({ length: n + 1 }, () => []);
  for (const d of worldDots()) {
    const a = ((d.lon - lon) * Math.PI) / 180;
    const b = (d.lat * Math.PI) / 180;
    const [px, py, pz] = [Math.cos(b) * Math.sin(a), -Math.sin(b), Math.cos(b) * Math.cos(a)];
    const [qy, qz] = [py * cl + pz * sl, pz * cl - py * sl]; // tilt: the north comes towards us
    if (qz < 0.02) continue;
    const [sx, sy] = [x + px * r, y + qy * r];
    if (sx < x0 || sx > x1 || sy < y0 || sy > y1) continue;
    const lit = clamp((px * light[0] + qy * light[1] + qz * light[2]) * 0.95 + 0.12);
    paths[Math.round(lit * n)].push([sx, sy, qz, px, d]);
    each?.(sx, sy, qz, lit, d);
  }
  paths.forEach((spots, i) => {
    if (!spots.length) return;
    const u = i / n;
    ctx.fillStyle = u < 0.5 ? mixHex(stufen[0], stufen[1], u * 2) : mixHex(stufen[1], stufen[2], u * 2 - 1);
    ctx.beginPath();
    for (const [sx, sy, qz, px] of spots) { const w = r * dot; const k = Math.max(0.25, Math.sqrt(Math.max(0, 1 - px * px * 0.98))); ctx.moveTo(sx + w * k, sy); ctx.ellipse(sx, sy, w * k, w * Math.max(0.35, qz ** 0.4), 0, 0, 7); }
    ctx.fill();
  });
}
/** The big quiet room in which the pearl stands: wide, 3100 × 1280 */
export const saal = () => art('s7 room', 3300, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(3300, H + 200, (x, y) => {
    const cool = 0.5 * Math.exp(-((Math.hypot(x - 1000, (y - 520) * 0.9) / 620) ** 1.8));
    const warm = 0.62 * Math.exp(-((Math.hypot(x - 2520, (y - 700) * 0.9) / 900) ** 1.8));
    return clamp(0.1 + cool * 0.72 + warm * 1.5);
  }, [[0, '#0a1036'], [0.28, '#26356f'], [0.48, '#6a7cb4'], [0.66, '#c98f74'], [1, '#ffcf8c']], { grain: 0.26, seed: 31 }), -100, -100);
  form(c, poly(-100, 880, 3300, 300), '#1a2454', sh(1000, 880, 1000, 1080, '#4a5a9c', 0.5), sh(2500, 870, 2500, 1100, '#c97f52', 0.75));
  form(c, poly(-100, 876, 3300, 7), rgba('#dfe8ff', 0.25));
});
export const sockel = () => art('s7 plinth', 560, 520, (c) => {
  form(c, [[96, 118], [464, 118], [496, 520], [64, 520]], '#c7cfe6', sh(60, 200, 280, 220, '#ffffff', 0.8), sh(500, 300, 250, 260, '#4a5690', 0.85));
  form(c, poly(66, 78, 428, 44), '#d9dff0', sh(60, 80, 280, 100, '#ffffff', 0.8), sh(500, 80, 300, 100, '#5a669c', 0.8));
  form(c, poly(66, 118, 428, 10), rgba('#26306c', 0.5));
  form(c, poly(196, 250, 168, 62), '#c39a55', sh(196, 250, 330, 300, '#fff0b8', 0.85), sh(364, 312, 280, 260, '#6a4320', 0.6));
  type(c, 'FINISHED', 280, 291, { size: 29, weight: 700, align: 'center', color: '#3a2818' });
});
/** Scaffold: standards, planks, a ladder. Drawn once */
export const geruest = () => art('s7 scaffold', 1300, 1200, (c) => {
  const rohr = (a, b, w = 7) => form(c, limb([a, b], [w, w]), '#8a5a3c', sh(Math.min(a[0], b[0]) - 8, 0, Math.min(a[0], b[0]) + 8, 0, '#ffe0a8', 0.8));
  for (const x of [970, 1090, 1230]) rohr([x, 40], [x, 1190]);
  for (const y of [230, 480, 730, 980]) { form(c, poly(930, y, 330, 17), '#c98b4a', sh(930, y - 8, 1010, y + 8, '#ffe6b0', 0.9)); rohr([970, y - 92], [1230, y - 92], 4); }
  rohr([970, 980], [1230, 730], 4); rohr([970, 480], [1230, 230], 4);
  // a bridge of planks over the top
  form(c, [[420, 66], [975, 226], [975, 243], [420, 82]], '#c98b4a', sh(420, 50, 700, 200, '#ffe6b0', 0.8));
});
export const leiter = (ctx, [x0, y0], [x1, y1], wide = 30, n = 12, colour = ['#b9793f', '#ffe0a2']) => {
  const [dx, dy] = [x1 - x0, y1 - y0];
  const len = Math.hypot(dx, dy);
  const [nx, ny] = [(-dy / len) * wide * 0.5, (dx / len) * wide * 0.5];
  for (let i = 1; i < n; i += 1) { const u = i / n; form(ctx, limb([[x0 + dx * u - nx, y0 + dy * u - ny], [x0 + dx * u + nx, y0 + dy * u + ny]], [wide * 0.07, wide * 0.07], 4), colour[0], sh(0, y0 + dy * u - 5, 0, y0 + dy * u + 3, colour[1], 0.7)); }
  for (const k of [-1, 1]) form(ctx, limb([[x0 + k * nx, y0 + k * ny], [x1 + k * nx, y1 + k * ny]], [wide * 0.11, wide * 0.1], 4), colour[0], sh(x0 - wide, 0, x0 + wide * 1.5, 0, colour[1], 0.6));
};

// ── S.13 · the hand at the light switch ──
export const SCHALTER = { x: 1452, y: 556, r: 128 };
export const schalterWand = () => art('s7 switch wall', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => clamp(0.1 + 0.86 * Math.exp(-((Math.hypot(x - 2060, (y - 260) * 1.05) / 1080) ** 1.5)) + (Math.floor((x + 40) / 150) % 2 ? 0.022 : 0)), [[0, '#080b28'], [0.3, '#1c1f54'], [0.55, '#5a3560'], [0.8, '#b4683f'], [1, '#ffc67c']], { grain: 0.3, seed: 41 }), -100, -100);
});
/** An old brass switch with a lever. an 1 = lever up */
export function schalter(ctx, { x, y, r }, an) {
  form(ctx, circlePts(x - r * 0.12, y + r * 0.13, r * 1.03), rgba('#04061c', 0.55));
  form(ctx, circlePts(x, y, r), '#a8722e', sh(x + r, y - r * 0.6, x - r * 0.5, y + r * 0.4, '#ffe9b0', 0.9), sh(x - r, y + r * 0.6, x + r * 0.2, y, '#3a1e28', 0.8), orbIn(x, y, r, '#5a3420', 0.7, 5));
  form(ctx, circlePts(x, y, r * 0.62), '#8a5a28', sh(x - r * 0.5, y - r * 0.5, x + r * 0.4, y + r * 0.3, '#3a1e28', 0.6), sh(x + r * 0.6, y + r * 0.5, x, y, '#ffdf98', 0.7));
  for (const a of [-1, 1]) { form(ctx, circlePts(x + a * r * 0.78, y, r * 0.07, 20), '#5a3420', sh(x + a * r * 0.78 + 8, y - 8, x + a * r * 0.78 - 4, y + 4, '#fff0c0', 0.9)); }
  form(ctx, rrPts(x - r * 0.16, y - r * 0.4, r * 0.32, r * 0.8, r * 0.1, 40), '#1c1230');
  const d = mix(1, -1, an);
  form(ctx, limb([[x, y], [x + r * 0.02, y + d * r * 0.42], [x + r * 0.03, y + d * r * 0.66]], [r * 0.09, r * 0.12, r * 0.16]), '#d79f38', sh(x + r * 0.2, 0, x - r * 0.06, 0, '#fffbe2', 0.95), sh(x - r * 0.2, 0, x - r * 0.04, 0, '#6a4020', 0.7));
}

// ── S.16 · over her shoulder ──
/** The sheet with her question in pencil. u 0..1 = how far the line is written. (x, y) = middle, w = width */
export function frageblatt(ctx, x, y, w, { rot = 0, u = 1, l = 1, strich: zug = 0 } = {}) {
  scaled(ctx, x, y, w / 600, (c) => {
    c.rotate(rot);
    form(c, poly(-286, -330, 600, 720), rgba('#2a0f2e', 0.35));
    form(c, [[-300, -350], [300, -350], [300, 370], [-300, 370]], '#f4e8cf', sh(-300, -350, 100, 0, '#fffdf4', 0.85 * l), sh(320, 380, -40, 60, '#e0a878', 0.55));
    for (let i = 0; i < 6; i += 1) form(c, poly(-246, -40 + i * 66, 492, 2.4), rgba('#a8785a', 0.32));
    const zeilen = ['GOOD ENOUGH', 'TO STOP?'];
    zeilen.forEach((text, i) => {
      const v = clamp(u * 2 - i);
      if (v <= 0) return;
      nur(c, poly(-270, -300 + i * 104, 540 * v, 112), (q) => type(q, text, -246, -218 + i * 100, { size: 76, font: 'italic', color: '#332a48' }));
    });
    strich(c, -250, -198, 436, { u: zug, thick: 6, seed: 5, color: '#332a48' });
  });
}

// ── S.18 · the wall beside the stairs, very close ──
export const zaehlWand = (ctx) => wand(ctx, 'count', [-100, -100, W + 200, H + 200], (x, y) => 0.1 + 0.92 * Math.exp(-((Math.hypot(x - 1560, (y - 330) * 1.1) / 1020) ** 1.7)) + (Math.floor((x + 60) / 128) % 2 ? 0.018 : 0), [[0, '#24163e'], [0.3, '#6a3352'], [0.56, '#c0643f'], [0.8, '#f0a058'], [1, '#ffdc98']]);
export const sims = (ctx) => einmal(ctx, 'ledge', -100, 800, W + 200, 400, (c) => {
  form(c, poly(-100, 868, W + 200, 330), '#8a4e30', sh(1700, 868, 300, 960, '#ffc27c', 0.75), sh(0, 1100, 0, 900, '#2a1430', 0.8));
  form(c, poly(-100, 860, W + 200, 14), '#ffd596', sh(-100, 0, 1200, 0, '#8a4e50', 0.8));
});
// ── S.25 · the light of that night on the wall ──
export const lichtWand = (ctx) => {
  wand(ctx, 'answer', [-100, -100, W + 200, 1100], (x, y) => 0.12 + 0.56 * Math.exp(-((Math.hypot(x - 1980, (y - 420) * 1.1) / 1150) ** 1.6)) + (Math.floor((x + 60) / 128) % 2 ? 0.016 : 0), [[0, '#1c1238'], [0.35, '#5a2c50'], [0.66, '#b05c42'], [1, '#f2a45c']]);
  einmal(ctx, 'answer floor', -100, 940, W + 200, 260, (c) => {
    c.drawImage(plate(W + 200, 260, (x, y) => clamp(0.18 + 0.5 * (x / W) * Math.exp(-((y / 300) ** 2)) + (Math.abs((((x - 900) / (1 + y / 200) + 4000) / 190) % 1 - 0.5) > 0.488 ? -0.12 : 0)), [[0, '#1c1030'], [0.5, '#8a4a3c'], [1, '#f0a45c']], { grain: 0.26, seed: 8 }), -100, 960);
    form(c, poly(-100, 940, W + 200, 24), '#4a2440', sh(W, 0, 700, 0, '#e08f58', 0.6));
  });
};
export const lichtscheibe = () => memo('s7 light disc', () => plate(880, 880, (x, y) => clamp(1.02 - 0.46 * (Math.hypot(x - 440, y - 440) / 440) ** 2.2), [[0, '#2f86b8'], [0.5, '#5fcbe6'], [0.8, '#b8f0fa'], [1, '#f2feff']], { grain: 0.3, seed: 5 }));
/** Your shadow of that night: on one leg, the shoe in the hand. One flat colour */
export const schattenDu = () => art('s7 shade of you', 660, 800, (c) => {
  schuhAus(c, 320, 760, 720, { t: 0.4, aus: 0.35, auf: 0.15, wackel: 0 });
  c.globalCompositeOperation = 'source-in';
  c.fillStyle = '#17305e';
  c.fillRect(-10, -10, 700, 840);
});

// ── S.27–S.29 · WOW: the evening goes round the earth ──
const DACHFARBE = [['#7a4a5c', '#f0b088', '#2a1838'], ['#3f6a72', '#bfe0d0', '#16263e'], ['#8a6a3a', '#ffe0a0', '#33203a'], ['#5a4a8a', '#cdb8f0', '#1e1740'], ['#a0583c', '#ffc48a', '#3c1c34']];
const WANDFARBE = [['#c9a06a', '#fff0c0', '#4a3040'], ['#b8c4d8', '#ffffff', '#3c4470'], ['#c07a58', '#ffd8a8', '#4a2440'], ['#8fae8c', '#eefad0', '#2c4450'], ['#d8b8a0', '#fff6e0', '#584060']];
/** Houses of the whole world, each with a door. Middle of the foot at (320, 640) in a picture of 640 × 680. hell = its lights are on */
export const HAEUSER = 9;
export const DOOR = [[320, 88], [320, 84], [300, 92], [320, 80], [350, 88], [320, 86], [320, 84], [300, 90], [320, 84]]; // middle and width of its door
export const welthaus = (nr, hell) => art(`s7 house ${nr} ${hell}`, 640, 680, (c) => {
  const [w, wl, wd] = WANDFARBE[nr % 5].map((q) => (hell ? q : mixHex(q, '#16205c', 0.62)));
  const [d, dl, dd] = DACHFARBE[(nr * 2 + 1) % 5].map((q) => (hell ? q : mixHex(q, '#131a52', 0.62)));
  const L = (x0, x1) => sh(x0, 0, mix(x0, x1, 0.6), 0, wl, 0.65);
  const R = (x0, x1) => sh(x1, 0, mix(x1, x0, 0.55), 0, wd, 0.75);
  const mauer = (x, y, ww, h) => form(c, poly(x, y, ww, h), w, L(x, x + ww), R(x, x + ww));
  const dach = (pts) => form(c, pts, d, sh(Math.min(...pts.map((p) => p[0])), 0, 340, 0, dl, 0.6), sh(Math.max(...pts.map((p) => p[0])), 0, 330, 0, dd, 0.75));
  const licht = (x, y, ww, h, rund = 0) => { form(c, rund ? (q) => q.ellipse(x + ww / 2, y + h / 2, ww / 2, h / 2, 0, 0, 7) : poly(x, y, ww, h), hell ? '#ffd27c' : '#1c2a72', orb(x + ww / 2, y + h * 0.6, ww * 0.7, hell ? '#fff6cc' : '#4a62b8', 0.85)); if (!rund) { form(c, poly(x + ww / 2 - 3, y, 6, h), hell ? '#8a5a34' : '#0e1648'); form(c, poly(x, y + h / 2 - 3, ww, 6), hell ? '#8a5a34' : '#0e1648'); } };
  const tuer = (x, ww, h, bogen = 0) => { form(c, bogen ? (q) => { q.moveTo(x - ww / 2, 640); q.lineTo(x - ww / 2, 640 - h + ww / 2); q.arc(x, 640 - h + ww / 2, ww / 2, Math.PI, 0); q.lineTo(x + ww / 2, 640); } : poly(x - ww / 2, 640 - h, ww, h), hell ? '#ffe2a0' : '#0c1444', hell && orb(x, 600, ww * 1.4, '#fffbe2', 0.9)); if (hell) form(c, [[x - ww / 2, 640], [x + ww / 2, 640], [x + ww * 1.0, 680], [x - ww * 1.0, 680]], rgba('#ffe2a0', 0.7)); };
  switch (nr) {
    case 0: mauer(170, 300, 300, 340); dach([[130, 310], [320, 130], [510, 310]]); licht(200, 380, 76, 88); licht(364, 380, 76, 88); tuer(320, 88, 170); form(c, poly(410, 130, 44, 110), dd); break; // gable
    case 1: form(c, (q) => { q.moveTo(120, 640); q.lineTo(120, 470); q.bezierCurveTo(120, 230, 520, 230, 520, 470); q.lineTo(520, 640); }, w, L(120, 520), R(120, 520)); licht(176, 440, 56, 56, 1); licht(408, 440, 56, 56, 1); tuer(320, 84, 160, 1); form(c, circlePts(320, 280, 16, 20), d); break; // dome of clay
    case 2: for (const x of [150, 250, 390, 480]) form(c, poly(x, 540, 18, 110), dd); mauer(130, 370, 380, 180); dach([[70, 390], [190, 220], [450, 220], [570, 390]]); licht(400, 420, 70, 76); licht(160, 420, 70, 76); form(c, poly(254, 420, 92, 130), hell ? '#ffe2a0' : '#0c1444'); for (let i = 0; i < 5; i += 1) form(c, poly(250 - i * 5, 556 + i * 20, 100, 11), wl); if (hell) halo(c, 300, 560, 130, '#ffe2a0', 0.6); break; // on stilts
    case 3: mauer(200, 60, 240, 580); for (let y = 0; y < 6; y += 1) for (let x = 0; x < 3; x += 1) licht(222 + x * 70, 90 + y * 74, 50, 48); tuer(320, 80, 90); form(c, poly(190, 46, 260, 20), d); break; // tower
    case 4: mauer(120, 330, 420, 310); dach([[90, 350], [180, 180], [480, 180], [570, 350]]); for (const [a, b] of [[[120, 330], [240, 640]], [[540, 330], [430, 640]], [[240, 330], [240, 640]], [[430, 330], [430, 640]]]) form(c, limb([a, b], [8, 8]), dd); licht(148, 420, 70, 74); licht(452, 420, 70, 74); tuer(350, 88, 170); licht(290, 230, 64, 64); break; // timbered
    case 5: form(c, [[110, 640], [140, 440], [500, 440], [530, 640]], w, L(110, 530), R(110, 530)); form(c, [[92, 448], [320, 300], [548, 448], [500, 470], [140, 470]], d, sh(90, 0, 330, 0, dl, 0.7), sh(550, 0, 340, 0, dd, 0.7)); form(c, limb([[320, 306], [320, 268]], [16, 12]), dd); for (let i = 0; i < 6; i += 1) form(c, poly(130 + i * 66, 474, 34, 8), dl); tuer(320, 86, 140); break; // yurt
    case 6: mauer(190, 420, 260, 220); mauer(230, 270, 180, 120); for (const [y, half] of [[430, 210], [286, 160], [166, 110]]) dach([[320 - half, y], [320 - half * 0.72, y - 34], [320 - half * 0.42, y - 82], [320 + half * 0.42, y - 82], [320 + half * 0.72, y - 34], [320 + half, y], [320 + half * 0.8, y + 12], [320 - half * 0.8, y + 12]]); licht(260, 300, 44, 60); licht(338, 300, 44, 60); licht(204, 480, 54, 70); licht(384, 480, 54, 70); tuer(320, 84, 140); break; // curved roofs
    case 7: mauer(130, 250, 170, 390); mauer(300, 360, 230, 280); form(c, poly(120, 236, 190, 20), wl); form(c, poly(290, 348, 250, 18), wl); licht(170, 300, 70, 84); licht(420, 430, 70, 84); licht(170, 440, 70, 84); tuer(330, 90, 150, 1); break; // flat roofs
    default: dach([[90, 640], [320, 150], [550, 640]]); licht(276, 330, 88, 88); tuer(320, 84, 160); for (const [a, b] of [[[90, 640], [350, 90]], [[550, 640], [290, 90]]]) form(c, limb([a, b], [10, 8]), dl); // a tent of wood
  }
}, 1);

// ── S.30 · in the open door ──
export const TORLICHT = { l: 690, r: 1330, oben: 74, unten: 842, sonne: [1016, 610] };
export const abendTor = () => art('s7 open door', W + 200, H + 200, (c) => {
  const { l, r, oben, unten, sonne: [sx, sy] } = TORLICHT;
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => clamp(0.07 + 0.3 * Math.exp(-((Math.hypot(x - 1110, (y - 560) * 0.9) / 800) ** 2)) + (Math.floor((x + 60) / 118) % 2 ? 0.014 : 0)), [[0, '#1a0f34'], [0.3, '#4a2450'], [0.62, '#8f4450'], [1, '#d8784c']], { grain: 0.28, seed: 51 }), -100, -100);
  // outside: the last sun, hills, our street
  nur(c, poly(l, oben, r - l, unten - oben), () => {
    c.drawImage(plate(r - l, unten - oben, (x, y) => clamp(1.02 - 0.92 * (Math.hypot(x + l - sx, (y + oben - sy) * 1.1) / 640) ** 0.9), [[0, '#8a3f5c'], [0.32, '#e0705a'], [0.6, '#ffad5c'], [0.85, '#ffe08f'], [1, '#fffbe2']], { grain: 0.22, seed: 52 }), l, oben);
    form(c, circlePts(sx, sy, 84), '#fffef0');
    form(c, (q) => { q.moveTo(l, 720); for (let x = l; x <= r; x += 20) q.lineTo(x, 690 - 34 * Math.sin((x - l) / 120)); q.lineTo(r, 900); q.lineTo(l, 900); }, '#a04a58', sh(0, 640, 0, 740, '#ffc06a', 0.7));
    for (const [x, w, h] of [[704, 90, 120], [800, 70, 84], [1180, 78, 100], [1262, 90, 140]]) { form(c, poly(x, 760 - h, w, h + 90), '#6a2f50', sh(x + (x < sx ? w : 0), 0, x + (x < sx ? 0 : w), 0, '#ffb060', 0.6)); form(c, [[x - 8, 760 - h], [x + w / 2, 760 - h - 44], [x + w + 8, 760 - h]], '#4a2048'); }
    form(c, poly(l, 770, r - l, 100), '#c9704f', sh(sx, 770, sx, 850, '#ffe0a0', 0.75));
  });
  // floor with the light that falls in
  c.drawImage(plate(W + 200, 340, (x, y) => clamp(0.12 + 0.14 * Math.exp(-(((x - 1110) / 700) ** 2)) + (Math.abs((((x - 1110) / (1 + y / 200) + 4000) / 150) % 1 - 0.5) > 0.487 ? -0.05 : 0)), [[0, '#160d2c'], [0.4, '#4a2440'], [1, '#c0643f']], { grain: 0.26, seed: 53 }), -100, unten);
  form(c, [[l, unten], [r, unten], [r + 420, H + 100], [l - 420, H + 100]], '#f0934c', sh(sx, unten - 10, sx, unten + 200, '#ffe6a0', 0.9), sh(sx, H + 120, sx, unten + 130, '#8a3f4c', 0.5));
  // frame: our post on the left, wide; the leaf stands open on the right
  form(c, poly(l - 40, oben - 64, r - l + 100, 64), '#4a2038', sh(0, oben + 4, 0, oben - 20, '#ffb866', 0.7));
  pfosten(c, l - 74, -100, unten + 6, 150, { tone: 'tag', side: 0, size: 'nah', l: 0, r: 0.95, from: 300 });
  form(c, poly(l - 149, -100, 100, unten + 106), null, sh(l - 160, 0, l - 40, 0, '#2a1038', 0.75));
  form(c, [[r, oben - 4], [r + 210, oben - 120], [r + 210, H + 40], [r, unten + 4]], '#1e4a48', sh(r - 4, 0, r + 90, 0, '#e0b070', 0.6), sh(r + 230, 0, r + 60, 0, '#0c1c30', 0.8));
  form(c, [[r + 36, oben + 60], [r + 160, oben + 10], [r + 160, 430], [r + 36, 420]], '#16383c', sh(r + 20, 0, r + 90, 0, '#8a9a6a', 0.4));
  form(c, circlePts(r + 32, 520, 13, 24), '#ffe0a0');
});

// ── S.31 · the pencil ──
/** Loops of graphite nobody can read, one line long. u = how far */
export function schleifen(ctx, x, y, long, u, { hoch = 62, seed = 1, w = 9, color = '#3a3050' } = {}) {
  if (u <= 0) return null;
  const r = prng(seed * 31);
  const words = [];
  let at0 = 0;
  while (at0 < long - 60) { const n = 2 + Math.floor(r() * 5); const len = n * hoch * 0.62; words.push([at0, Math.min(len, long - at0), Array.from({ length: n }, () => [0.55 + r() * 0.25, r() < 0.3 ? 1.5 : r() < 0.2 ? -0.9 : 0])]); at0 += len + hoch * 0.6; }
  const stop = long * u;
  let end = null;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const [from, len, loops] of words) {
    if (from > stop) break;
    const pts = [];
    loops.forEach(([rise, extra], k) => { const cell = len / loops.length; for (let q = 0; q < 12; q += 1) { const a = (q / 12) * 2 * Math.PI; const tall = hoch * (extra > 0 ? extra : rise) * 0.5; pts.push([from + k * cell + cell * (q / 12) + cell * 0.32 * Math.sin(a), -tall + tall * Math.cos(a) + (extra < 0 && q > 6 ? hoch * 0.3 * Math.sin((q - 6) * 0.52) : 0)]); } });
    pts.push([from + len, -4]);
    const shown = pts.filter(([a]) => a <= stop);
    if (shown.length < 2) continue;
    for (const [dy, cc, lw] of [[2.5, rgba('#fffdf0', 0.8), w * 0.6], [0, color, w]]) { ctx.strokeStyle = cc; ctx.lineWidth = lw; ctx.beginPath(); shown.forEach(([a, b], i) => (i ? ctx.lineTo(x + a, y + b + dy) : ctx.moveTo(x + a, y + b + dy))); ctx.stroke(); }
    end = [x + shown.at(-1)[0], y + shown.at(-1)[1]];
  }
  ctx.restore();
  return end;
}
export const FRAGEZEICHEN = [[-52, -196], [-40, -262], [14, -292], [68, -262], [72, -204], [34, -154], [8, -116], [4, -66]];
export const papierNah = () => art('s7 paper near', 3700, H + 200, (c) => {
  c.drawImage(plate(3700, H + 200, (x, y) => clamp(0.42 + 0.5 * Math.exp(-((Math.hypot((x - 2100) / 1.7, y - 260) / 760) ** 1.6)) + 0.03 * Math.sin(x * 0.7) * Math.sin(y * 0.9)), [[0, '#8a5f6a'], [0.35, '#c99a80'], [0.7, '#f2dcb8'], [1, '#fffaea']], { grain: 0.34, seed: 61 }), 0, 0);
  for (let i = 0; i < 6; i += 1) form(c, poly(0, 250 + i * 214, 3700, 5), rgba('#a8785a', 0.4));
});
export const nachtBlau = () => memo('s7 night sky', () => plate(W + 200, H + 200, (x, y) => clamp(0.1 + 0.55 * Math.exp(-((Math.hypot(x - 700, y - 760) / 900) ** 2))), [[0, '#050822'], [0.5, '#101a56'], [1, '#2a3f98']], { grain: 0.26, seed: 71 }));

// ── S.32 to S.38 · the ritual, in the last sun ──
const ABEND = [[0, '#2f1a44'], [0.28, '#7a3f5a'], [0.54, '#cc7048'], [0.78, '#f6ae62'], [1, '#ffe3a0']];
/** The hall from the side, the post is an edge in the middle. Light comes from the left, through the open door */
export const seitenFlur = () => art('s7 side hall', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, 1080, (x, y) => clamp(0.1 + 0.88 * Math.exp(-((Math.hypot(x - 260, (y - 560) * 1.0) / 1080) ** 1.7)) + (Math.floor((x + 40) / 104) % 2 ? 0.018 : 0)), ABEND, { grain: 0.27, seed: 81 }), -100, -100);
  c.drawImage(plate(W + 200, 340, (x, y) => clamp(0.14 + 0.8 * Math.exp(-((Math.hypot((x - 200) / 1250, y / 330)) ** 1.6)) + (Math.abs((((x - 960) / (1 + y / 240) + 4000) / 160) % 1 - 0.5) > 0.487 ? -0.12 : 0)), [[0, '#2a1638'], [0.45, '#8f4a3c'], [1, '#ffc878']], { grain: 0.25, seed: 82 }), -100, 930);
  form(c, poly(-100, 888, W + 200, 42), '#7a4038', sh(-100, 0, 1500, 0, '#ffca86', 0.7));
  // sun through the door: a slanting field on the wall
  form(c, [[-100, 120], [760, 250], [760, 700], [-100, 860]], rgba('#ffe7a8', 0.34), sh(800, 0, 300, 0, '#ffd58a', 0.2));
  // stairs far behind on the right
  for (let i = 7; i >= 0; i -= 1) { const [x, y] = [1490 + i * 96, 836 - i * 84]; form(c, poly(x, y, 900, 940 - y), mixHex('#6a3440', '#3a1a38', i / 9), sh(x - 6, 0, x + 90, 0, '#e0905c', 0.6)); form(c, poly(x - 8, y - 7, 900, 12), '#b0684a', sh(x - 8, 0, x + 120, 0, '#ffd596', 0.7)); }
});
export const TUERPFOSTEN = { x: 1236, w: 190 };
export const seitenPfosten = (c) => {
  const { x, w } = TUERPFOSTEN;
  form(c, [[x + w / 2, 930], [x + w / 2 + 420, 960], [x + w / 2 + 420, 1010], [x - w / 2, 936]], rgba('#1f0f30', 0.45));
  pfosten(c, x, -120, 936, w, { tone: 'tag', side: 0, size: 'nah', l: 0.95, r: 0, from: 180 });
  [[612, 1], [566, 2], [530, 3], [494, 4]].forEach(([y, seed]) => strich(c, x - w / 2 + 8, y, 74, { thick: 6, seed: seed + 30, color: '#7a3a1a' }));
  [[640, 1], [604, 2], [560, 3], [520, 4], [470, 5]].forEach(([y, seed]) => strich(c, x + 14, y, 78, { thick: 6, seed: seed + 40 }));
};
/** A foot in a sock from the side: x, y = the ball of the foot on the floor, long in px, ferse 0..1 = how high the heel is */
export function sockenfuss(ctx, x, y, long, ferse, { l = 1, bein = null, farbe = ['#f1e4ca', '#ffffff', '#a58c88'], hose = null } = {}) {
  const s = long / 100;
  const a = 0.62 * ferse;
  const p = ([px, py]) => [x + s * (px * Math.cos(a) - py * Math.sin(a) * -1 * 0 - py * Math.sin(a)), y + s * (px * Math.sin(a) + py * Math.cos(a))];
  const pts = [[-62, -2], [-68, -20], [-58, -44], [-20, -40], [8, -26], [28, -14], [32, -4], [20, 0], [0, 0], [-30, -3]].map(([px, py]) => (px > 0 ? [x + s * px, y + s * (py * 0.96)] : p([px, py])));
  const knoechel = p([-40, -40]);
  if (bein) form(ctx, limb([p([-42, -26]), [knoechel[0] + 2 * s, knoechel[1] - 20 * s], [knoechel[0] + bein[0], knoechel[1] + bein[1]]], [20 * s, 18 * s, 22 * s]), farbe[0], sh(knoechel[0] - 26 * s, 0, knoechel[0] + 4 * s, 0, farbe[1], 0.7 * l), sh(knoechel[0] + 24 * s, 0, knoechel[0] + 6 * s, 0, farbe[2], 0.7));
  form(ctx, (q) => blob(q, pts), farbe[0], sh(x - 70 * s, y - 50 * s, x - 10 * s, y - 10 * s, farbe[1], 0.8 * l), sh(x, y + 4 * s, x, y - 16 * s, farbe[2], 0.7));
  form(ctx, limb([p([-66, -14]), p([-58, -4])], [7 * s, 6 * s]), '#e07a3a', sh(x - 74 * s, 0, x - 50 * s, 0, '#ffd0a0', 0.6 * l)); // heel in orange
  return knoechel;
}
/** Shoe with the heel up: x, y = where the ball of the foot stands */
export function schuhKippt(ctx, x, y, long, ferse, options = {}) {
  const a = 0.55 * ferse;
  const d = long * 0.24;
  schuh(ctx, x - d * Math.cos(a), y - d * Math.sin(a), long, { rot: a, ...options });
}
export const bodenNah = () => art('s7 floor near', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, 800, (x, y) => clamp(0.12 + 0.84 * Math.exp(-((Math.hypot(x - 1960, (y - 560) * 0.9) / 1150) ** 1.6))), ABEND, { grain: 0.27, seed: 85 }), -100, -100);
  form(c, poly(-100, 470, W + 200, 190), '#8a4a3c', sh(W, 0, 300, 0, '#ffd08a', 0.8), sh(0, 660, 0, 620, '#2a1434', 0.7));
  form(c, poly(-100, 462, W + 200, 14), '#e8a468', sh(W, 0, 400, 0, '#fff0c0', 0.8));
  c.drawImage(plate(W + 200, 560, (x, y) => clamp(0.16 + 0.84 * Math.exp(-((Math.hypot((x - 1900) / 1300, (y - 60) / 520)) ** 1.6)) + (Math.abs((((x - 1300) / (1 + y / 260) + 6000) / 330) % 1 - 0.5) > 0.49 ? -0.16 : 0) + 0.035 * Math.sin(x / 13 + 5 * Math.sin(y / 60))), [[0, '#2a1638'], [0.4, '#8a4638'], [0.75, '#e09a58'], [1, '#ffdc98']], { grain: 0.27, seed: 86 }), -100, 650);
});

/** The post from very near, in the evening: x0 = its left edge */
export const NAHPFOSTEN = { x: 536, w: 884, alt: [690, 806, 900], neu: 520 };
export const messGrund = () => art('s7 measure', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => clamp(0.16 + 0.86 * Math.exp(-((Math.hypot(x - 1980, (y - 300) * 1.05) / 1080) ** 1.7))), ABEND, { grain: 0.27, seed: 91 }), -100, -100);
  pfosten(c, NAHPFOSTEN.x, -100, H + 100, NAHPFOSTEN.w, { tone: 'tag', side: 0.05, size: 'nah', from: 620, l: 0.3, r: 0.5 });
  form(c, poly(-120, -100, 230, H + 200), null, sh(-120, 0, 110, 0, '#2a1238', 0.6));
});
/** Your book, closed, lying flat and seen from its lower edge: two covers, the pages between them, the back on the left, a slip of paper looks out on the right */
export function heft(ctx, x, y, w, { rot = 0, zettelchen = 1 } = {}) {
  scaled(ctx, x, y, w / 540, (c) => {
    c.rotate(rot);
    const [blau, hell, tief] = ['#38518f', '#b9ccff', '#141c4a'];
    form(c, poly(-250, 40, 530, 30), rgba('#2a1030', 0.32)); // shade
    if (zettelchen) form(c, [[180, -7], [300, -5], [304, 8], [180, 6]], '#fffaf0', sh(306, 0, 250, 0, '#d9a878', 0.35), sh(0, 12, 0, -2, '#b08a62', 0.4));
    form(c, poly(-252, -40, 502, 80), '#efe0bd', sh(0, -42, 0, -14, '#8a6248', 0.5), sh(260, 0, 40, 0, '#fffaf0', 0.8), sh(-256, 0, -170, 0, '#8a6248', 0.55), sh(0, 42, 0, 12, '#b08a62', 0.6));
    for (let i = 0; i < 9; i += 1) form(c, poly(-240, -31 + i * 7.6, 490, 1.7), rgba('#8a6a4a', 0.38));
    if (zettelchen) form(c, poly(120, -2, 131, 2.6), rgba('#5a3a30', 0.4)); // where the slip lies between the pages
    for (const [oben, k] of [[-53, 1], [37, 0.45]]) form(c, rrPts(-268, oben, 540, 16, 5, 60), blau, sh(286, 0, -60, 0, hell, 0.75 * k), sh(0, oben + 18, 0, oben + 6, tief, 0.55));
    form(c, (q) => blob(q, [[-246, -53, 1], [-274, -51], [-289, -28], [-292, 0], [-289, 28], [-274, 51], [-246, 53, 1], [-254, 0]]), blau, sh(-296, 0, -262, 0, hell, 0.45), sh(0, 60, 0, 0, tief, 0.6));
    for (const oben of [-30, 24]) form(c, (q) => blob(q, [[-291, oben, 1], [-252, oben, 1], [-252, oben + 6, 1], [-291, oben + 6, 1]]), '#d8a94e', sh(-294, 0, -262, 0, '#fff0b8', 0.7)); // gilt bands
  });
}

// ── S.39/S.40 · up the post, through the house, into the Milky Way ──
/** Rooms in metres. Each is one picture, 8 m wide and drawn with 240 px per metre: [from height, to height] */
export const RAEUME = { flur: [0, 2.8], oben: [3.1, 5.75], dach: [6, 9.2] };
const FIRST = 9.2; // the ridge of the roof
export const raumBild = (name) => art(`s7 floor ${name}`, 1920, 240 * (RAEUME[name][1] - RAEUME[name][0]) + 8, (c) => {
  const h = 240 * (RAEUME[name][1] - RAEUME[name][0]) + 8;
  if (name === 'flur') {
    c.drawImage(plate(1920, h, (x, y) => clamp(0.16 + 0.8 * Math.exp(-((Math.hypot(x - 1700, y - 360) / 1000) ** 1.7))), ABEND, { grain: 0.24, seed: 95 }), 0, 0);
    form(c, poly(1080, 260, 360, h), '#2f7a62', sh(1440, 0, 1100, 0, '#d8e8b0', 0.6));
  } else if (name === 'oben') { // her room: a window with the last blue, the trumpet on its hook, a bed
    c.drawImage(plate(1920, h, (x, y) => clamp(0.1 + 0.8 * Math.exp(-((Math.hypot(x - 1330, y - 330) / 620) ** 1.6)) + (Math.floor(x / 46) % 2 ? 0.025 : 0)), [[0, '#1c1442'], [0.35, '#4a3478'], [0.65, '#b0668a'], [1, '#ffcf98']], { grain: 0.24, seed: 96 }), 0, 0);
    form(c, poly(400, 120, 260, 300), '#d8c8b0', sh(400, 0, 640, 0, '#7a6a9c', 0.6)); form(c, poly(418, 138, 224, 264), '#1a2a78', sh(0, 420, 0, 180, '#7a8ae0', 0.7)); form(c, poly(526, 138, 8, 264), '#d8c8b0'); form(c, poly(418, 262, 224, 8), '#d8c8b0');
    trompete(c, 1330, 300, 330, { rot: -0.12, l: 1 });
    form(c, poly(1180, 470, 640, 170), '#4a3a8a', sh(1180, 470, 1500, 640, '#c0a8f0', 0.55)); form(c, (q) => blob(q, [[1180, 480], [1300, 440], [1500, 452], [1820, 470], [1820, 560], [1180, 560]]), '#e07a3a', sh(0, 440, 0, 540, '#ffd8a0', 0.7));
    form(c, poly(140, 330, 200, 320), '#6a3a4a', sh(340, 0, 160, 0, '#f0a878', 0.6)); for (let i = 0; i < 3; i += 1) form(c, poly(156, 350 + i * 98, 168, 78), '#4a2438', sh(330, 0, 200, 0, '#c08070', 0.4));
  } else { // the loft: rafters, trunks, a round window
    c.drawImage(plate(1920, h, (x, y) => clamp(0.1 + 0.5 * Math.exp(-((Math.hypot(x - 1320, y - 420) / 420) ** 1.6))), [[0, '#0e0c2a'], [0.5, '#3a2a58'], [1, '#8a6a9c']], { grain: 0.26, seed: 97 }), 0, 0);
    form(c, circlePts(1320, 430, 74), '#8a5a4c', sh(1240, 0, 1390, 0, '#e0b090', 0.6)); form(c, circlePts(1320, 430, 58), '#3a55b0', orb(1300, 410, 60, '#cfe4ff', 0.8)); form(c, poly(1316, 372, 8, 116), '#8a5a4c'); form(c, poly(1262, 426, 116, 8), '#8a5a4c');
    for (const [x, y, w, k] of [[300, 610, 260, 140], [520, 660, 180, 100], [1420, 620, 300, 150]]) { form(c, poly(x, y, w, k), '#6a4038', sh(x + w, y, x, y + k, '#d8a080', 0.5)); form(c, poly(x, y + 18, w, 10), '#3a1f30'); }
    for (const [a, b] of [[[960, 20], [-60, 380]], [[960, 20], [1980, 380]], [[960, 180], [-60, 540]], [[960, 180], [1980, 540]]]) form(c, limb([a, b], [15, 15]), '#7a4a3a', sh(0, a[1] - 20, 0, b[1], '#d89a70', 0.55));
    form(c, poly(300, 330, 1320, 26), '#7a4a3a', sh(0, 326, 0, 350, '#e0a878', 0.6));
  }
}, 1);
export const dachBild = () => art('s7 ridge', 2000, 1000, (c) => { // the roof from outside, ridge at (1000, 60), 230 px per metre
  const dach = [[1000, 40], [2060, 390], [2060, 1010], [-60, 1010], [-60, 390]];
  ziegel(c, dach, ['#5a4a7a', '#c0b4f0', '#1c1640'], 14, 46);
  form(c, dach, null, orb(1000, 40, 700, '#9fc0ff', 0.28), sh(0, 760, 0, 260, '#0c0c30', 0.7));
  for (const k of [-1, 1]) form(c, limb([[1000, 36], [1000 + k * 1060, 388]], [15, 15]), '#7a6aa0', sh(0, 10, 0, 200, '#dfe4ff', 0.7));
  form(c, [[300, 330], [300, 96], [392, 96], [392, 300]], '#4a3a62', sh(292, 0, 370, 0, '#b8a8e0', 0.7)); form(c, poly(288, 80, 116, 20), '#5a4a78', sh(288, 0, 390, 0, '#d8d0ff', 0.7));
});
/** (x, y) metres → picture px for a camera that looks at height y with s px per metre */
export const HIMMELSPFOSTEN = { breit: 0.5, first: FIRST };
export function himmelsPfosten(ctx, t, { y, s, stern = 1, paar = null, mitte: M = W / 2 }) {
  const Y = (m) => H / 2 - (m - y) * s;
  const [unten, oben] = [y - H / 2 / s, y + H / 2 / s];
  if (oben > 7.6) { // the sky above the roof
    ctx.drawImage(nachtBlau(), -100, -100);
    ctx.save();
    ctx.globalAlpha *= stern;
    const w = Math.max(0, y - 9) * 26;
    ctx.translate(W / 2, H / 2 + w); ctx.rotate(-0.42); ctx.scale(1.24, 1.24); ctx.translate(-1060, -590);
    ctx.drawImage(milchstrasse(), 0, 0, 2120, 1180);
    ctx.restore();
    funkeln(ctx, t, 34, 5, [0, 0, W, 800], 0.9 * stern);
  }
  if (unten < FIRST - 0.1) { // the rooms, cut open while we pass through them
    ctx.save();
    ctx.beginPath();
    const dach = (x) => FIRST - 0.33 * Math.abs(x);
    ctx.moveTo(M - 12 * s, Y(dach(12))); ctx.lineTo(M, Y(FIRST)); ctx.lineTo(M + 12 * s, Y(dach(12))); ctx.lineTo(M + 12 * s, H + 9000); ctx.lineTo(M - 12 * s, H + 9000);
    ctx.clip();
    form(ctx, ALLES, '#2a1638');
    if (unten < 2.8) { // the hall itself, close to us
      wand(ctx, 'up hall', [-100, -100, W + 200, H + 200], (x, y) => 0.2 + 0.74 * Math.exp(-((Math.hypot(x - 1900, (y - 420) * 1.0) / 1150) ** 1.7)), ABEND);
      form(ctx, poly(M + 0.42 * s, Y(2.32), 1.4 * s, 4 * s), '#2f7a62', sh(W, 0, M + 0.5 * s, 0, '#d8e8b0', 0.5), sh(M + 0.4 * s, 0, M + 0.6 * s, 0, '#123c3c', 0.6));
      form(ctx, poly(M + 0.25 * s, Y(2.4), 1.6 * s, 0.08 * s), HOLZ[0], sh(0, Y(2.4), 0, Y(2.34), HOLZ[1], 0.7));
    }
    for (const name of ['oben', 'dach']) { const [a, b] = RAEUME[name]; if (b < unten - 0.4 || a > oben + 0.4) continue; ctx.drawImage(raumBild(name), M - 4 * s, Y(b), 8 * s, (b - a) * s + 1); }
    for (const [a, b] of [[2.8, 3.1], [5.75, 6]]) if (b > unten && a < oben) { form(ctx, poly(-100, Y(b), W + 200, (b - a) * s + (a < 3 ? 0 : 0)), '#4a2430', sh(0, Y(a) + 6, 0, Y(b), '#c07a50', 0.6)); form(ctx, poly(-100, Y(b), W + 200, 0.05 * s), '#d89a60'); }
    ctx.restore();
  }
  // the post through everything: it narrows on its way up
  const breit = (m) => HIMMELSPFOSTEN.breit * (m < FIRST ? 1 : Math.max(0.2, 1 - 0.2 * (m - FIRST)));
  const zeichne = (von, bis) => {
    const rand = [];
    for (let i = 0; i <= 12; i += 1) rand.push(mix(von, bis, i / 12));
    const umriss = [...rand.map((m) => [M - breit(m) * s * 0.5, Y(m)]), ...[...rand].reverse().map((m) => [M + breit(m) * s * 0.5, Y(m)])];
    nur(ctx, umriss, (c) => {
      const bild = holz('himmel', 900, 2700, { tone: 'tag' });
      const px = HIMMELSPFOSTEN.breit * s;
      const hoch = px * 3; // one piece of wood is 1.5 m long
      for (let k = Math.floor(von / 1.5) - 1; k * 1.5 < bis; k += 1) { c.save(); c.translate(M - px / 2, Y((k + 1) * 1.5)); if (k % 2) { c.translate(0, hoch); c.scale(1, -1); } c.drawImage(bild, 0, 0, px, hoch + 1); c.restore(); }
      const nacht = s16(lin(7, 10, (von + bis) / 2 + 1));
      const [l, r] = [M - px / 2, M + px / 2];
      form(c, ALLES, null, sh(r + 4, 0, r - px * 0.42, 0, '#3a1a30', 0.65), sh(l - 4, 0, l + px * 0.2, 0, '#fff0c0', 0.6));
      if (oben > 8) form(c, ALLES, null, sh(0, Y(12.6), 0, Y(9.2), '#141c5c', 0.86 * nacht), sh(l - 6, 0, l + px * 0.3, 0, '#cfe0ff', 0.75 * nacht), sh(r + 6, 0, r - px * 0.22, 0, '#8fa8f0', 0.55 * nacht));
    });
  };
  zeichne(Math.max(0, unten - 0.3), oben + 0.4);
  // marks, up to where they end
  [1.02, 1.16, 1.28, 1.41].forEach((m, i) => { if (m > unten - 0.1) { strich(ctx, M - 0.2 * s, Y(m), 0.17 * s, { thick: 0.0052 * s, seed: i + 41 }); strich(ctx, M + 0.035 * s, Y(m - 0.03), 0.16 * s, { thick: 0.0052 * s, seed: i + 51, color: '#7a3a1a' }); } });
  if (oben > FIRST - 1.6 && y > 6.2) { // the roof closes behind us, one row of shingles after the other, from the eaves up to the ridge
    const k = s / 230;
    const zu = mix(4.2, 9.6, lin(6.2, 8.5, y));
    const reihen = [];
    for (let i = -30; i < 30; i += 1) { const m = Math.floor((zu + 0.3 * ((i * 5 + 180) % 7) / 7) / 0.15) * 0.15; reihen.push([M + i * 0.18 * s, Y(m)], [M + (i + 1) * 0.18 * s, Y(m)]); }
    nur(ctx, zu > 9.5 ? ALLES : [...reihen, [M + 5.2 * s, H + 200], [M - 5.2 * s, H + 200]], (c) => {
      c.save();
      c.beginPath(); c.rect(-200, -200, W + 400, H + 400); c.rect(M - 0.25 * s, -200, 0.5 * s, Y(FIRST - 0.32) + 200); c.clip('evenodd');
      c.drawImage(dachBild(), M - 1000 * k, Y(FIRST) - 40 * k, 2000 * k, 1000 * k);
      c.restore();
      form(c, (q) => q.ellipse(M, Y(FIRST - 0.32), 0.27 * s, 0.05 * s, 0, 0, Math.PI), '#1c1640');
      paar?.(c, (x) => M + x * s, Y, s);
    });
  }
}

// ── S.41/S.42 · a wood of door posts in the morning ──
const MORGEN = [[0, '#5a4a7a'], [0.3, '#b07a8a'], [0.55, '#eeae7c'], [0.8, '#ffdc98'], [1, '#fffbe0']];
const LICHTUNG = [1250, 430];
export const morgenHimmel = () => art('s7 morning', W + 600, 1900, (c) => {
  c.translate(300, 700);
  c.drawImage(plate(W + 600, 1900, (x, y) => clamp(1.02 - 0.86 * (Math.hypot((x - 300 - LICHTUNG[0]) * 0.8, y - 700 - LICHTUNG[1]) / 1250) ** 0.85), MORGEN, { grain: 0.24, seed: 101 }), -300, -700);
  form(c, circlePts(LICHTUNG[0], LICHTUNG[1], 96), '#fffef2');
  c.drawImage(plate(W + 600, 560, (x, y) => clamp(0.3 + 0.62 * Math.exp(-((Math.hypot((x - 300 - LICHTUNG[0]) / 900, y / 420)) ** 1.5))), [[0, '#4a4a5a'], [0.4, '#a08a5a'], [0.7, '#e8b868'], [1, '#fff0b0']], { grain: 0.28, seed: 102 }), -300, 640);
});
const TUERFARBE = [['#2f7a62', '#c8e8b0', '#143c3c'], ['#33609c', '#b8d8f4', '#142a5c'], ['#b98436', '#ffe6a0', '#5a3520'], ['#8a4a6a', '#f4c0c0', '#3c1c3c'], ['#4f8a8a', '#d0f4e0', '#1c3c4c'], ['#7a5aa0', '#e0c8f8', '#2c1c50']];
/** One post with a strip of its door, foot at (x, y), k = px per metre. striche = heights in m, neu 0..1 = the next line draws itself */
export function waldpfosten(ctx, x, y, k, { nr = 0, striche = 4, neu = 0, seite = 1, dunst = 0 } = {}) {
  const w = 0.24 * k;
  const hoch = 14 * k;
  const [d, dl, dd] = TUERFARBE[nr % 6].map((q) => mixHex(q, '#f4b884', dunst));
  const [h0, h1, h2] = ['#c98b4a', '#ffe8b0', '#6b3a30'].map((q) => mixHex(q, '#f4b884', dunst));
  const dw = 0.62 * k * seite;
  const [x0, x1] = [Math.min(x + (w / 2) * seite, x + (w / 2) * seite + dw), Math.max(x + (w / 2) * seite, x + (w / 2) * seite + dw)];
  const hell = x < LICHTUNG[0];
  form(ctx, [[x - w / 2, y], [x + w / 2 + (seite > 0 ? dw : 0), y], [x + (x - LICHTUNG[0]) * 0.9 + w, y + 0.7 * k], [x + (x - LICHTUNG[0]) * 0.9 - w, y + 0.7 * k]], rgba('#3a2440', 0.3 * (1 - dunst)));
  form(ctx, poly(x0, y - 2.15 * k, x1 - x0, 2.15 * k), d, sh(hell ? x1 : x0, 0, mix(x0, x1, 0.5), 0, dl, 0.6), sh(0, y, 0, y - 0.9 * k, dd, 0.5));
  form(ctx, poly(mix(x0, x1, 0.22), y - 1.95 * k, (x1 - x0) * 0.6, 0.72 * k), dd, sh(0, y - 1.95 * k, 0, y - 1.2 * k, dl, 0.35));
  form(ctx, circlePts(mix(x0, x1, seite > 0 ? 0.14 : 0.86), y - 1.02 * k, 0.05 * k, 20), '#ffe6a0', orb(mix(x0, x1, seite > 0 ? 0.14 : 0.86), y - 1.0 * k, 0.05 * k, '#8a5a24', 0.6));
  const bild = holz('wald', 260, 1800, { tone: 'tag' });
  if (dunst < 0.5 && k > 130) for (let i = 0; i < 5; i += 1) { const hh = w * 6.9; if (y - i * hh < -900) break; ctx.save(); ctx.translate(x - w / 2, y - (i + 1) * hh); if (i % 2) { ctx.translate(0, hh); ctx.scale(1, -1); } ctx.drawImage(bild, 0, 0, w, hh + 1); ctx.restore(); }
  form(ctx, poly(x - w / 2, y - hoch, w, hoch), dunst < 0.5 && k > 130 ? null : h0, sh(hell ? x + w / 2 : x - w / 2, 0, hell ? x - w * 0.1 : x + w * 0.1, 0, h1, 0.85), sh(hell ? x - w / 2 : x + w / 2, 0, x, 0, h2, 0.7));
  for (let i = 0; i < striche; i += 1) strich(ctx, x - w * 0.38, y - (0.78 + i * 0.115 + (nr % 3) * 0.02) * k, w * 0.74, { thick: Math.max(1.6, 0.013 * k), seed: nr * 7 + i });
  if (neu > 0) strich(ctx, x - w * 0.38, y - (0.78 + striche * 0.115 + (nr % 3) * 0.02) * k, w * 0.74, { thick: Math.max(2.2, 0.018 * k), seed: nr * 7 + 60, u: neu, color: '#7a3a1a' });
  return 0.78 + striche * 0.115 + (nr % 3) * 0.02; // height of the next line in metres
}
export const buchDeckel = ['#38518f', '#8a4a6a', '#2f7a62', '#b98436', '#7a5aa0', '#4f8a8a'];
export const kleinesBuch = (ctx, x, y, w, nr) => {
  form(ctx, poly(x - w / 2, y - w * 0.13, w, w * 0.13), '#f4e8cc', sh(0, y - w * 0.14, 0, y, '#ffffff', 0.6));
  form(ctx, poly(x - w * 0.53, y - w * 0.17, w * 1.06, w * 0.045), buchDeckel[nr % 6], sh(x - w * 0.5, 0, x + w * 0.4, 0, '#fff0c0', 0.4));
  form(ctx, poly(x - w * 0.53, y - w * 0.03, w * 1.06, w * 0.04), buchDeckel[nr % 6], sh(0, y + w * 0.02, 0, y - w * 0.03, '#1a1238', 0.4));
};
/** An open book, seen from above and in front. auf 0..1 = how far it is open, heb = how high its left half is still in the air, seite(c, i) draws page i on 420 × 300 */
export function offenesBuch(ctx, x, y, w, auf, seite, { k: nr = 0, blatt = 0, heb = 0 } = {}) {
  scaled(ctx, x, y, w / 1000, (c) => {
    const o = auf;
    form(c, [[-500 * o - 14, 60], [500, 60], [540, 372], [-540 * o - 14, 372]], rgba('#3a2440', 0.4));
    form(c, [[0, -6], [486, -6], [520, 340], [0, 340]], '#38518f', sh(520, 0, -100, 0, '#dfe8ff', 0.5));
    for (const k of [-1, 1]) {
      if (k < 0 && o < 0.02) continue;
      const f = k < 0 ? o : 1;
      c.save();
      c.transform(f, k < 0 ? 0.46 * heb : 0, 0, 1, 0, 0);
      if (k < 0) form(c, [[0, -6], [-486, -6], [-520, 340], [0, 340]], '#38518f', sh(520, 0, -100, 0, '#dfe8ff', 0.5));
      form(c, (q) => { q.moveTo(0, -4); q.bezierCurveTo(k * 90, -46, k * 300, -36, k * 470, -12); q.lineTo(k * 500, 322); q.bezierCurveTo(k * 320, 296, k * 100, 286, 0, 330); }, '#fbf1da', sh(k * 470, 0, k * 60, 0, '#ffffff', 0.6), sh(0, 0, k * 80, 0, '#b08a72', 0.6));
      c.transform(1, 0.02 * k, 0.03 * k, 1, k > 0 ? 44 : -458, -8);
      seite(c, k > 0 ? 2 * (nr + (blatt > 0 ? 1 : 0)) + 1 : 2 * (nr + (blatt >= 1 ? 1 : 0)));
      c.restore();
    }
    if (blatt > 0 && blatt < 1) { // the leaf that turns. At both ends of its way it lies exactly on the page it was or becomes
      const [g, h] = [Math.cos(Math.PI * blatt), Math.sin(Math.PI * blatt)];
      form(c, (q) => { q.moveTo(0, -4); q.bezierCurveTo(g * mix(90, 120, h), -46 - 144 * h, g * mix(300, 320, h), -36 - 174 * h, g * 470, -12 - 150 * h); q.lineTo(g * 500, 322 - 120 * h); q.bezierCurveTo(g * 320, 296 - 60 * h, g * 100, 286, 0, 330); },
        '#fbf1da', sh(g * 470, 0, g * 60, 0, '#ffffff', 0.6 * (1 - h)), sh(0, 0, g * 80, 0, '#b08a72', 0.6 * (1 - h)), sh(g * 480, 0, 0, 0, '#e0b890', 0.5 * h));
      if (Math.abs(g) > 0.06) {
        const k = Math.sign(g);
        c.save();
        c.transform(Math.abs(g), -0.3 * h * k, 0, 1, 0, -26 * h);
        c.transform(1, 0.02 * k * (1 - h), 0.03 * k * (1 - h), 1 - 0.1 * h, k > 0 ? 44 : -458, -8);
        seite(c, g > 0 ? 2 * nr + 1 : 2 * nr + 2);
        c.restore();
      }
    }
  });
}

/** A book that is taken off a head and opened. kipp 0 = we look at its edge, like kleinesBuch, 1 = we look down on it. auf 0..1 = its cover swings over to the left.
 * x = its back, y = the lower edge of its front, w = width of the closed book */
export function buchKlappt(ctx, x, y, w, kipp, auf, seite, more = {}) {
  scaled(ctx, x, y, w / 500, (c) => {
    const f = kipp * 1.25;
    const [tief, dick] = [Math.sin(f) / Math.sin(1.25), Math.cos(f)]; // how much we see of its cover and of its edge
    const [w0, d] = [Math.PI * auf, 88 * dick * (1 - auf)];
    const [g, hoch] = [Math.cos(w0), Math.sin(w0)];
    const [blau, hell, dunkel] = ['#38518f', '#dfe8ff', '#141c4a'];
    // the edge towards us: cover, pages, cover
    if (d > 0.5) {
      form(c, poly(0, -d * 0.24, 520, d * 0.24), blau, sh(0, 0, 0, -d * 0.24, dunkel, 0.5), sh(540, 0, 0, 0, hell, 0.35));
      form(c, poly(6, -d * 0.76, 500, d * 0.54), '#f4e8cc', sh(0, -d * 0.8, 0, 0, '#ffffff', 0.5));
      for (let i = 1; i < 4; i += 1) form(c, poly(6, -d * (0.24 + 0.13 * i), 500, 1.6), rgba('#8a6a4a', 0.35));
    }
    c.save();
    c.translate(0, -d);
    c.scale(1, Math.max(0.001, tief));
    c.translate(0, -340);
    if (auf > 0) offenesBuch(c, 0, 0, 1000, Math.max(0, -g), seite, { ...more, heb: hoch });
    if (g > 0) { // the cover, still on our side
      c.transform(g, -0.46 * hoch, 0, 1, 0, 0);
      form(c, [[0, -6], [486, -6], [520, 340], [0, 340]], blau, sh(540, 0, 40, 200, hell, 0.5), sh(-20, 0, 60, 0, dunkel, 0.5));
      form(c, [[176, 96], [342, 96], [352, 176], [174, 176]], '#f4e8cc', sh(360, 90, 200, 170, '#ffffff', 0.6)); // the label
      for (const [a, b] of [[118, 236], [140, 200]]) form(c, limb([[204, a], [204 + b - 118, a + 1]], [3, 3], 3), rgba('#3a3050', 0.7));
    }
    c.restore();
    if (d > 0.5) form(c, poly(0, -d, 520, d * 0.24), blau, sh(0, -d * 0.7, 0, -d, dunkel, 0.35), sh(540, 0, 0, 0, hell, 0.55)); // front edge of the cover
  });
}

// ── S.43 · SUBSCRIBE ──
export const aboHolz = () => art('s7 subscribe wood', W + 200, H + 200, (c) => {
  const w = holz('abo', 1300, 2200, { tone: 'tag' });
  c.save(); c.translate(0, H + 200); c.rotate(-Math.PI / 2); c.drawImage(w, 0, 0, H + 200, W + 200); c.restore();
  c.translate(100, 100);
  form(c, ALLES, null, orb(1240, 420, 1300, '#fff2c0', 0.5), sh(-140, 0, 460, 0, '#7a3a2c', 0.5), sh(0, H + 140, 0, 760, '#5a2a34', 0.62), sh(0, -140, 0, 160, '#8a4a34', 0.4));
});

// ── S.44 and the end picture ──
export const werktisch = () => art('s7 bench', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => clamp(0.06 + 0.44 * Math.exp(-((Math.hypot(x - 1060, (y - 700) * 1.1) / 900) ** 2))), [[0, '#070a26'], [0.4, '#1f1f58'], [0.75, '#5a3a68'], [1, '#a0605a']], { grain: 0.28, seed: 111 }), -100, -100);
  c.drawImage(plate(W + 200, 380, (x, y) => clamp(0.1 + 0.8 * Math.exp(-((Math.hypot((x - 1060) / 900, (y - 60) / 210)) ** 1.6)) + 0.03 * Math.sin(y / 5 + Math.sin(x / 90))), [[0, '#12102c'], [0.4, '#4a2a3c'], [0.75, '#b06a40'], [1, '#ffcf88']], { grain: 0.28, seed: 112 }), -100, 860);
});
/** The end picture: the hall at night, the post in the middle, calm walls */
export const ENDE = { x: 960, w: 172, boden: 930 };
export const endFlur = () => art('s7 end', W + 200, H + 200, (c) => {
  const { x: px, w, boden } = ENDE;
  c.translate(100, 100);
  c.drawImage(plate(W + 200, boden + 100, (x, y) => clamp(0.08 + 0.7 * Math.exp(-((Math.hypot((x - 1060) * 1.0, (y - 330) * 0.86) / 520) ** 1.7)) + (Math.floor((x + 6) / 106) % 2 ? 0.014 : 0)), [[0, '#070a24'], [0.22, '#10174a'], [0.45, '#2c2a68'], [0.68, '#8a5060'], [0.86, '#d98a50'], [1, '#ffcf88']], { grain: 0.28, seed: 121 }), -100, -100);
  c.drawImage(plate(W + 200, H + 100 - boden, (x, y) => clamp(0.1 + 0.66 * Math.exp(-((Math.hypot((x - 1060) / 520, (y - 10) / 190)) ** 1.7)) + (Math.abs((((x - 1060) / (1 + y / 220) + 4000) / 176) % 1 - 0.5) > 0.487 ? -0.08 : 0)), [[0, '#06081f'], [0.4, '#2a1c44'], [0.72, '#8f5238'], [1, '#f0b060']], { grain: 0.27, seed: 122 }), -100, boden);
  form(c, poly(-100, boden - 40, W + 200, 40), '#141a4a', sh(px, boden - 42, px, boden - 22, '#7a5a78', 0.35), orb(px, boden - 20, 460, '#c98058', 0.5));
  form(c, poly(px + w / 2, -100, 34, boden + 100), rgba('#070a24', 0.5));
  pfosten(c, px, -120, boden, w, { tone: 'lampe', side: 0.1, size: 'nah', from: 500 });
  [[846, 1], [800, 2], [764, 3], [730, 4], [700, 5]].forEach(([y, seed]) => strich(c, px - 66, y, 60, { thick: 5, seed: seed + 130 }));
  [[838, 1], [788, 2], [744, 3], [706, 4], [672, 5]].forEach(([y, seed]) => strich(c, px + 10, y, 58, { thick: 5, seed: seed + 140, color: '#7a3a1a' }));
});

/** A moulding that runs along the wall and across the post: it hides the join while the look goes up */
export const wandleiste = () => art('s7 moulding', W + 200, 124, (c) => {
  form(c, poly(-10, 0, W + 220, 124), HOLZ[0], sh(0, 124, 0, 30, HOLZ[2], 0.75), sh(0, 0, 0, 44, HOLZ[1], 0.95), sh(0, 0, 900, 0, '#7a3a48', 0.4));
  for (const [y, h, col] of [[34, 5, '#8a4a34'], [84, 6, '#6e3830']]) form(c, poly(-10, y, W + 220, h), col);
  form(c, poly(-10, 40, W + 220, 5), HOLZ[1]);
});
