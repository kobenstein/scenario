// Film #120, station 6 "Thursdays": what only this station draws.
//
//   arm(c, look, points, { l, r, faust })              one arm on a person drawn with arms: 'none', in the units of the body (1000 = body height)
//   automat() marke(ctx, x, y, r, …)                   the arcade machine as high as a tower, the brass token THURSDAY
//   labturm(ctx, x, y, h, { … })                       a lab as a tower with arms and legs, it can walk, sit, lean and duck
//   akte ameise schnipsel nachttisch laufzettel        black file, ant, its slip, bedside lamp, the note without a name (it can run)
//   muetzeF(ctx, x, y, w, …)                           a captain's cap from the front, for personF
//   hebel emaille spind pult verhuellt schein wahlzettel   the pull with two grips, enamel plate, lockers, lectern with loudspeakers, a machine under a cloth, money, ballot
//   tuch mantel nasserMantel wolke wolkenbank         the cloth on its own, her wet coat, the cloud IT WAS FINE, a bank of cloud as wide as the picture
//   weltlampe kugelkette dorf wal punktlinie           the lamp of the hall as large as the sky, its pull chain, the town under it, a sleeping whale, a line of dots that can tear
//   apotheke(ctx, { … }) ETIKETT CLIPBILD              the bottle of 6.17 and 6.18 in the units of the clip stage; stageC2 is the stage of the clip for audio/clip_stage.mjs
//   fragennetz fisch front maul                        net of question marks, fish, front of a lab, its zip
//   ebene felder kniet                                 a plane in perspective, fields on it (carpet and land), somebody who kneels
import {
  art, blob, canvas, circlePts, clamp, dress, form, H, halo, limb, lin, memo, mix, mixHex, orb, orbIn, P, personF, plate, prng, rgba, rrPts, s2, scaled, sh, soft, spline, type, W,
} from '../../../../bausatz/index.mjs';
import * as B from './s5_teile.mjs';

export const { poly, ALL, veil, step } = B;
export const TINTE = '#1b1f4a';

// ── people ──
/** One arm in the units of the body: points = [shoulder, elbow, wrist]. Ends in a fist that lies on the cuff: four fingers, a thumb. streifen = gold stripes on the sleeve, daumen ±1 = on which side the thumb is, 0 = none. Shoulder of personF: [±92, −757] */
export function arm(c, look, points, { l = 1, r = 0.3, wide = 1, faust = 1, streifen = 0, daumen = 1 } = {}) {
  const [coat, lit, dark] = look.coat;
  const [skin, skinLit, skinDark] = look.skin;
  const [, e, w] = points;
  const steps = (...s) => (look.flat ? [] : s);
  const xs = points.map((p) => p[0]);
  form(c, limb(points, [47 * wide, 43 * wide, 33 * wide]), coat, ...steps(sh(Math.min(...xs) - 46, 0, Math.min(...xs) + 20, 0, lit, 0.75 * l), sh(Math.max(...xs) + 46, 0, Math.max(...xs) - 20, 0, r > 0.4 ? lit : dark, 0.7)));
  const q = Math.atan2(w[1] - e[1], w[0] - e[0]);
  const at = (x, y) => [w[0] + wide * (x * Math.cos(q) - y * Math.sin(q)), w[1] + wide * (x * Math.sin(q) + y * Math.cos(q))]; // x along the forearm, y across
  if (!look.flat) for (let i = 0; i < streifen; i += 1) form(c, limb([at(-12 - i * 17, -34 - i * 1.5), at(-9 - i * 17, 0), at(-12 - i * 17, 34 + i * 1.5)], [4.6 * wide, 4.6 * wide, 4.6 * wide], 10), P.g2, sh(at(0, -40)[0], 0, at(0, 40)[0], 0, P.g4, 0.5));
  if (!faust) return;
  form(c, (z) => blob(z, [at(-2, -26), at(28, -32), at(56, -26), at(66, -8), at(66, 12), at(54, 27), at(26, 31), at(-2, 26)]), skin, ...steps(sh(w[0] - 44 * wide, 0, w[0] + 8 * wide, 0, skinLit, 0.8 * l), sh(w[0] + 44 * wide, 0, w[0] - 4 * wide, 0, r > 0.5 ? skinLit : skinDark, 0.7)));
  if (look.flat) return;
  for (const y of [-12, 2, 15]) form(c, limb([at(38, y), at(54, y - 1), at(65, y)], [1.2 * wide, 2.4 * wide, 1.6 * wide], 10), rgba(skinDark, 0.75)); // between the fingers
  if (daumen) form(c, limb([at(12, 22 * daumen), at(32, 12 * daumen), at(48, 0)], [10 * wide, 9 * wide, 7.5 * wide], 14), skin, sh(at(20, 30 * daumen)[0], at(20, 30 * daumen)[1], at(34, -4 * daumen)[0], at(34, -4 * daumen)[1], skinDark, 0.5), sh(w[0] - 40 * wide, 0, w[0] + 20 * wide, 0, skinLit, 0.45 * l));
}
export const SCHATTEN = '#050722';
/** An oval of dark on the ground where somebody stands, and the long shadow that falls to one side: dx = how far, in body heights */
export function steht(ctx, x, y, h, { dx = -0.6, dy = 0.16, a = 0.7, colour = SCHATTEN } = {}) {
  form(ctx, (q) => blob(q, [[x - 0.09 * h, y - 4], [x + 0.09 * h, y - 4], [x + 0.1 * h, y + 0.02 * h], [x + dx * 0.55 * h + 0.09 * h, y + dy * 0.55 * h + 0.03 * h], [x + dx * h + 0.05 * h, y + dy * h + 0.03 * h], [x + dx * h - 0.05 * h, y + dy * h - 0.01 * h], [x + dx * 0.55 * h - 0.08 * h, y + dy * 0.5 * h - 0.02 * h]]), rgba(colour, a));
}

// ── 6.01: the machine ──
export const SCHLITZ = [1387, 345, 26, 250];
export const FACH = [1400, 806, 130, 44];
/** The front of the machine, drawn at (1010, −120) in the picture: 800 × 1200 */
export const automat = () => art('s6 automat', 1000, 1300, (c) => {
  c.translate(-900, 160);
  // side
  form(c, [[1010, -160], [920, -160], [920, 1010], [1010, 1040]], '#160f36', sh(1012, 0, 930, 0, '#4a3068', 0.6));
  for (let i = 0; i < 5; i += 1) form(c, [[920, 60 + i * 200], [1010, 0 + i * 200], [1010, 70 + i * 200], [920, 130 + i * 200]], rgba('#d79f38', 0.32));
  // front
  form(c, poly(1010, -160, 780, 1200), '#33235e', sh(1400, 470, 1010, 300, '#7a4f78', 0.55), sh(1830, 0, 1640, 0, '#0c0a2a', 0.85), sh(0, 1060, 0, 800, '#0c0a2a', 0.85));
  // the frame of the screen
  form(c, poly(1050, 4, 700, 312), '#120c30', sh(0, 330, 0, 290, '#a86a58', 0.6));
  form(c, [[1010, 312], [1790, 312], [1816, 338], [984, 338]], '#5a3a70', sh(0, 308, 0, 330, '#e0a070', 0.6));
  // coin door
  form(c, rrPts(1236, 356 - 40, 328, 330, 22, 80), '#4a3a66', sh(1236, 0, 1300, 0, '#c99a6a', 0.7), sh(1570, 0, 1500, 0, '#171038', 0.8), orb(1400, 470, 250, '#ffcf86', 0.5));
  for (const [x, y] of [[1262, 340], [1538, 340], [1262, 622], [1538, 622]]) form(c, circlePts(x, y, 9, 20), P.g4, orb(x + 2, y - 3, 8, P.g1, 0.9));
  form(c, rrPts(1366, 324, 68, 292, 20, 60), '#0a0720', orbIn(1400, 470, 150, '#d79f38', 0.3));
  type(c, 'INSERT COIN', 1400, 716, { size: 50, align: 'center', color: '#e9b56a', sp: 4 });
  // the tray
  form(c, rrPts(FACH[0] - 110, FACH[1] - 48, 220, 104, 20, 60), '#5a4670', sh(0, 760, 0, 790, '#d9a070', 0.6));
  form(c, rrPts(FACH[0] - 86, FACH[1] - 30, 172, 70, 14, 60), '#07051a');
  // foot
  form(c, poly(990, 930, 830, 120), '#0f0a2c', sh(0, 926, 0, 950, '#6a4468', 0.5));
});
export const spielhalle = () => art('s6 spielhalle', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, 1010, (x, y) => 0.06 + 0.66 * Math.exp(-((Math.hypot((x - 1360) * 0.62, y - 560) / 470) ** 1.5)), [[0, '#070a22'], [0.35, '#1a1a4e'], [0.65, '#4a2f66'], [1, '#c07a5c']], { grain: 0.3, seed: 601 }), -100, -100);
  // a row of smaller ones, already dark
  for (const [x, h, w, glow] of [[60, 470, 210, '#5c4a9a'], [300, 420, 190, '#2f6a8a'], [510, 376, 168, '#6a4a86'], [700, 336, 150, '#2f5a86']]) {
    const y = 890;
    form(c, [[x + w, y - h + 14], [x + w + 40, y - h + 34], [x + w + 40, y - 14], [x + w, y]], '#2c2050', sh(x + w + 44, 0, x + w, 0, '#a86a5c', 0.55));
    form(c, poly(x, y - h, w, h), '#12103a', sh(x + w + 10, 0, x + w * 0.4, 0, '#4a3466', 0.6));
    form(c, poly(x + 18, y - h + 60, w - 36, h * 0.3), '#0a0a2a', orb(x + w / 2, y - h + 60 + h * 0.15, w * 0.5, glow, 0.8));
    form(c, [[x - 6, y - h * 0.52], [x + w + 6, y - h * 0.52], [x + w + 14, y - h * 0.47], [x - 14, y - h * 0.47]], '#33265e');
    form(c, circlePts(x + w * 0.35, y - h * 0.53, 8, 16), '#8a7ab8');
  }
  c.drawImage(plate(W + 200, H - 786, (x, y) => 0.06 + 0.8 * Math.exp(-((Math.hypot((x - 1420) * 0.7, (y - 30) * 1.7) / 520) ** 1.5)), [[0, '#070a22'], [0.35, '#1d1842'], [0.7, '#6a3f58'], [1, '#e0a066']], { grain: 0.32, seed: 602 }), -100, 886);
});
/** The token, brass, THURSDAY across it. rot = how far it has rolled, liegt 0 standing … 1 flat (flat = its height then), a */
export function marke(ctx, x, y, r, { rot = 0, liegt = 0, flat = 0.27, dick = 0.1, glow = 1, text = 1, a = 1 } = {}) {
  const f = mix(1, flat, liegt);
  ctx.save();
  ctx.globalAlpha *= a;
  if (glow) halo(ctx, x, y, r * 2.6, '#ffc870', 0.6 * glow);
  ctx.translate(x, y);
  ctx.save();
  ctx.translate(r * dick * (1 - liegt), r * dick * liegt);
  form(ctx, (q) => q.ellipse(0, 0, r, r * f, 0, 0, 7), P.g5, sh(r, 0, 0, 0, P.g4, 0.6));
  ctx.restore();
  form(ctx, (q) => q.ellipse(0, 0, r, r * f, 0, 0, 7), P.g3, sh(-r, -r * f, r * 0.2, 0, P.g1, 0.9), sh(r, r * f, r * 0.1, r * 0.1 * f, P.g4, 0.8));
  ctx.scale(1, f);
  ctx.rotate(rot);
  ctx.strokeStyle = rgba(P.g5, 0.75);
  ctx.lineWidth = r * 0.035;
  ctx.beginPath(); ctx.arc(0, 0, r * 0.87, 0, 7); ctx.stroke();
  for (let i = 0; i < 24; i += 1) { const q = (i / 24) * 2 * Math.PI; form(ctx, circlePts(r * 0.935 * Math.cos(q), r * 0.935 * Math.sin(q), r * 0.022, 8), rgba(P.g5, 0.6)); }
  if (text) {
    type(ctx, 'THURSDAY', 0, r * 0.115 + r * 0.012, { size: r * 0.36, align: 'center', color: P.g1 });
    type(ctx, 'THURSDAY', 0, r * 0.115, { size: r * 0.36, align: 'center', color: '#3a2212' });
    for (const s of [-1, 1]) form(ctx, limb([[-r * 0.34, s * r * 0.42], [r * 0.34, s * r * 0.42]], [r * 0.016, r * 0.016], 8), rgba('#3a2212', 0.7));
  }
  ctx.restore();
}

// ── 6.02: the drive once more, now from the kerb ──
export const PFUETZE = { x: 1290, y: 872, rx: 410, ry: 84 };
export const pfuetzePts = (k = 1, n = 120) => Array.from({ length: n }, (_, i) => { const q = -Math.PI / 2 + (i / n) * 2 * Math.PI; const wob = 1 + 0.07 * Math.sin(q * 3 + 1) + 0.045 * Math.sin(q * 5); return [PFUETZE.x + PFUETZE.rx * k * wob * Math.cos(q), PFUETZE.y + PFUETZE.ry * k * wob * Math.sin(q)]; });
export const kerbe = () => art('s6 einfahrt', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, 760, (x, y) => 0.08 + 0.32 * Math.exp(-(((y - 660) / 330) ** 2)), [[0, '#070a26'], [0.5, '#151d54'], [1, '#3a4886']], { grain: 0.26, seed: 611 }), -100, -100);
  // the street behind: houses, all asleep
  for (const [x, w, h, roof] of [[-80, 300, 250, 90], [260, 250, 200, 70], [1120, 270, 230, 80], [1430, 330, 300, 110], [1800, 260, 220, 70]]) {
    form(c, [[x - 20, 600 - h], [x + w * 0.5, 600 - h - roof], [x + w + 20, 600 - h]], '#0c1238', sh(x, 600 - h, x + w * 0.5, 600 - h - roof, '#3a4a92', 0.4));
    form(c, poly(x, 600 - h, w, h + 20), '#131b4c', sh(x + w, 0, x + w * 0.4, 0, '#2f3f82', 0.6));
    for (const k of [0.2, 0.6]) form(c, poly(x + w * k, 600 - h + 46, w * 0.18, 56), '#080c2e', sh(x + w * k, 600 - h + 110, x + w * (k + 0.2), 600 - h + 40, '#3a4a92', 0.4));
  }
  form(c, poly(-100, 596, W + 200, 40), '#0a0f34');
  c.drawImage(plate(W + 200, H - 420, (x, y) => 0.1 + 0.34 * Math.exp(-((y / 150) ** 2)) + 0.12 * Math.exp(-((Math.hypot((x - 1390) * 0.6, y - 260) / 300) ** 2)), [[0, '#060922'], [0.45, '#131a4c'], [1, '#48589c']], { grain: 0.34, seed: 612 }), -100, 620);
  form(c, [[-100, 700], [1080, 640], [1100, 648], [-100, 716]], '#2b376f', sh(0, 640, 0, 700, '#6a7cc0', 0.4));
});
/** The water of the puddle: what it mirrors is painted by innen(ctx) */
export function pfuetze(ctx, t, { innen = null, k = 1 } = {}) {
  form(ctx, pfuetzePts(k), '#1a2766', sh(0, PFUETZE.y - 100, 0, PFUETZE.y + 40, '#6f86cc', 0.55), innen && ((c) => innen(c)), sh(PFUETZE.x - 420, 0, PFUETZE.x - 140, 0, '#0c1242', 0.6));
  ctx.save();
  ctx.strokeStyle = rgba('#a9bdf0', 0.5); ctx.lineWidth = 3; ctx.beginPath();
  pfuetzePts(k).slice(38, 84).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore();
}

// ── labs as towers ──
export const LABFARBE = [['#33508f', '#ffe0a8', '#141c4e'], ['#5a3f86', '#ffd9b0', '#231648'], ['#2f6f74', '#ffe6b8', '#10313f']];
const turmbild = (nr, seite) => art(`s6 turm ${nr} ${seite}`, 440, 1080, (c) => {
  const [base, lit, dark] = LABFARBE[nr];
  c.translate(40, 60);
  const cut = [[0, 60], [40, 20], [320, 20], [360, 60], [360, 1000], [0, 1000]];
  form(c, cut, base, sh(seite > 0 ? 372 : -12, 0, seite > 0 ? 150 : 210, 0, lit, 0.72), sh(seite > 0 ? -10 : 370, 0, seite > 0 ? 160 : 200, 0, dark, 0.85), sh(0, 1010, 0, 760, dark, 0.7));
  form(c, poly(-12, 66, 384, 20), mixHex(base, lit, 0.35), sh(0, 60, 0, 90, lit, 0.4));
  const random = prng(620 + nr);
  for (let row = 0; row < 11; row += 1) for (let k = 0; k < 5; k += 1) {
    if (row === 1 || row === 2) continue;
    const [x, y] = [34 + k * 62, 112 + row * 78];
    const on = random();
    form(c, poly(x, y, 44, 50), on > 0.5 ? (on > 0.86 ? '#0e4d68' : '#b9743f') : mixHex(dark, '#05071c', 0.3), on > 0.5 ? orb(x + 22, y + 22, 40, on > 0.86 ? '#8fe6ff' : '#ffe2a0', 0.8) : sh(x, y + 54, x + 40, y, base, 0.4));
  }
  form(c, rrPts(66, 176, 228, 128, 12, 40), '#f3e6c8', sh(66, 176, 220, 260, '#fffaf0', 0.8), sh(300, 310, 200, 240, '#b79a86', 0.5));
  type(c, 'LAB', 180, 276, { size: 118, align: 'center', color: TINTE });
}, 1.3);
/**
 * A lab as a person: x, y = middle of its feet, h = its height without the mast. ph = steps, amp, lean in radians, seite 1 = light from the right. beine 0 = no legs (sits behind something)
 * vor(c), hinter(c): arms and things in units of 1000 = h, origin at its feet, drawn in front of and behind the body
 */
export function labturm(ctx, x, y, h, { nr = 0, t = 0, ph = 0, amp = 0, lean = 0, seite = 1, beine = 1, wide = 1, vor = null, hinter = null, mast = 1 } = {}) {
  const [base, lit, dark] = LABFARBE[nr];
  scaled(ctx, x, y, h / 1000, (c) => {
    const leg = beine ? 130 : 0;
    const hop = amp * 16 * Math.abs(Math.sin(2 * Math.PI * ph));
    if (beine) for (const s of [-1, 1]) {
      const q = 2 * Math.PI * ph + (s > 0 ? Math.PI : 0);
      const fx = s * 70 * wide + amp * 74 * Math.cos(q);
      const fy = -amp * 46 * Math.max(0, -Math.sin(q));
      form(c, limb([[s * 72 * wide, -leg - 30 - hop], [(s * 72 * wide + fx) / 2 + 8, -leg * 0.55 + fy * 0.5], [fx, -30 + fy]], [30, 27, 24], 24), dark, sh(fx + 34 * seite, 0, fx - 8 * seite, 0, base, 0.7));
      form(c, (q2) => blob(q2, [[fx - 40, fy - 2, 1], [fx - 38, fy - 38], [fx + 8, fy - 48], [fx + 62, fy - 24], [fx + 74, fy - 2, 1]]), '#0a0c2a', sh(fx + 80, 0, fx, 0, lit, 0.4));
    }
    c.save();
    c.translate(0, -leg - hop);
    c.rotate(lean + amp * 0.035 * Math.sin(2 * Math.PI * ph));
    hinter?.(c);
    const [w, hh] = [418 * wide, 1000 - leg + 10];
    if (mast) { // the water tank on its legs, like on every roof there
      const [tx, ty, wob] = [(nr % 2 ? -78 : 84) * wide, -hh - 18, 0.012 * Math.sin(t * 2.3 + nr)];
      c.save(); c.translate(tx, ty); c.rotate(wob);
      for (const e of [-1, 1]) form(c, limb([[e * 34, -34], [e * 42, 30]], [5, 5], 8), dark, sh(e * 42 + 8 * seite, 0, e * 38, 0, lit, 0.5));
      form(c, limb([[-40, -2], [40, -26]], [3, 3], 8), dark);
      form(c, poly(-52, -128, 104, 98), mixHex(base, dark, 0.45), sh(58 * seite, 0, -8 * seite, 0, lit, 0.75), sh(-58 * seite, 0, -10 * seite, 0, dark, 0.8));
      for (const yy of [-104, -56]) form(c, poly(-54, yy, 108, 6), dark, sh(58 * seite, 0, 0, 0, lit, 0.45));
      form(c, [[-62, -126], [0, -186], [62, -126]], dark, sh(64 * seite, -130, 0, -170, lit, 0.7));
      c.restore();
    }
    c.drawImage(turmbild(nr, seite), -w * 0.5 - w * 0.022, -hh - 58, w * 1.045, (hh + 20) * 1.06);
    vor?.(c);
    c.restore();
  });
}
/** A black file with its label: x, y = middle, w wide. lines on the label */
export function akte(ctx, x, y, w, { rot = 0, lines = ['SERIOUS', 'ACCIDENTS'], l = 0.4, r = 1, auf = 0 } = {}) {
  const h = w * 1.3;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  form(ctx, poly(-w / 2 + w * 0.04, -h / 2 + h * 0.02, w, h * 0.985), '#e9dfc8', sh(w / 2, 0, 0, 0, '#ffffff', 0.5));
  form(ctx, [[-w / 2, -h / 2], [-w * 0.12, -h / 2], [-w * 0.06, -h / 2 + h * 0.05], [w / 2, -h / 2 + h * 0.05], [w / 2, h / 2], [-w / 2, h / 2]], '#0d0e2a', sh(w / 2 + 4, 0, w * 0.2, 0, '#ffcf9a', 0.55 * r), sh(-w / 2 - 4, 0, -w * 0.25, 0, '#8a7ab8', 0.5 * l));
  form(ctx, poly(-w * 0.41, -h * 0.24, w * 0.82, h * 0.34), '#f3e6c8', sh(-w * 0.4, -h * 0.3, w * 0.1, 0, '#fffaf0', 0.8));
  lines.forEach((line, i) => type(ctx, line, 0, -h * 0.115 + i * w * 0.18, { size: w * 0.172, align: 'center', color: TINTE }));
  ctx.restore();
}

let zweitesBild = null;
/** Paints a whole picture on a second canvas. bleibt(c) then fills, with gradients, what stays of it: so one picture can pass softly into the other. Use the result at once, there is only one such canvas */
export function folie(draw, bleibt) {
  zweitesBild ??= canvas(W, H);
  const [bild, c] = zweitesBild;
  c.reset();
  draw(c);
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'destination-in'; bleibt(c); c.globalCompositeOperation = 'source-over';
  return bild;
}

// ── 6.05: the ant ──
/** x, y = ground below its middle, long = length of the body. faces right. ph = steps. traegt(c): what it carries, origin above its back, 1000 = long */
export function ameise(ctx, x, y, long, { ph = 0, l = 0.3, r = 1, traegt = null } = {}) {
  scaled(ctx, x, y, long / 1000, (c) => {
    const lit = '#d99a68';
    const leg = (i, far) => {
      const q = 2 * Math.PI * (ph + (i + (far ? 1 : 0)) * 0.5);
      const x0 = -60 + i * 90;
      const fx = x0 + [-230, 20, 250][i] + 70 * Math.cos(q);
      const fy = -50 * Math.max(0, Math.sin(q));
      form(c, limb([[x0, -190], [mix(x0, fx, 0.55), -330], [fx, fy]], [20, 15, 9], 24), far ? '#120c26' : '#2a1836', ...(far ? [] : [sh(0, -360, 0, -200, lit, 0.5 * r)]));
    };
    for (let i = 0; i < 3; i += 1) leg(i, true);
    const hop = 10 * Math.sin(4 * Math.PI * ph);
    form(c, (q) => q.ellipse(-300, -230 + hop, 210, 140, 0.12, 0, 7), '#2a1836', orb(-250, -320 + hop, 190, lit, 0.7 * r), sh(-500, 0, -330, 0, '#5a4a86', 0.5 * l));
    form(c, (q) => q.ellipse(20, -210 + hop, 130, 82, 0, 0, 7), '#2a1836', orb(50, -270 + hop, 120, lit, 0.7 * r));
    form(c, (q) => blob(q, [[130, -240 + hop], [210, -330 + hop], [330, -310 + hop], [390, -220 + hop], [320, -150 + hop], [190, -160 + hop]]), '#2a1836', orb(330, -290 + hop, 130, lit, 0.8 * r));
    for (const s of [0, 1]) form(c, limb([[300 - s * 40, -300 + hop], [370 - s * 60, -440 + hop], [500 - s * 60, -430 - 40 * Math.sin(ph * 9 + s) + hop]], [11, 9, 7], 20), s ? '#120c26' : '#2a1836');
    for (let i = 0; i < 3; i += 1) leg(i, false);
    if (traegt) { c.save(); c.translate(0, -330 + hop); c.rotate(0.03 * Math.sin(ph * 6)); traegt(c); c.restore(); }
  });
}
/** The slip that nobody has to read out: x, y = middle, w wide */
export function schnipsel(ctx, x, y, w, { rot = 0, a = 1, l = 0.8 } = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha *= a;
  const h = w * 0.34;
  form(ctx, [[-w / 2, -h / 2], [w * 0.49, -h / 2 - 3], [w / 2, h / 2], [-w * 0.49, h / 2 + 2]], '#e9dfc8', sh(-w / 2, -h / 2, w * 0.1, h * 0.2, '#fffaf0', l), sh(w / 2, h / 2, w * 0.1, 0, '#a08a98', 0.6));
  type(ctx, 'DOOR LEFT OPEN', 0, -h * 0.06, { size: w * 0.118, align: 'center', color: TINTE });
  type(ctx, 'NOBODY HURT', 0, h * 0.34, { size: w * 0.118, align: 'center', color: '#8a5a24' });
  ctx.restore();
}

// ── 6.07 ──
/** A lamp on a night table. x, y = middle of the shade */
export function nachttisch(ctx, x, y, { on = 1 } = {}) {
  halo(ctx, x, y + 10, 640, '#ffb968', 0.62 * on);
  form(ctx, poly(x - 130, y + 196, 260, 20), '#5a3426', sh(0, y + 190, 0, y + 214, '#ffe0a2', 0.8));
  form(ctx, poly(x - 116, y + 216, 232, 400), '#2c1a34', sh(0, y + 210, 0, y + 330, '#a8603a', 0.7));
  form(ctx, (q) => blob(q, [[x - 26, y + 70], [x + 26, y + 70], [x + 44, y + 140], [x + 22, y + 196], [x - 22, y + 196], [x - 44, y + 140]]), '#3f5a7c', sh(0, y + 60, 0, y + 150, '#ffe0a2', 0.75));
  form(ctx, [[x - 66, y - 74], [x + 66, y - 74], [x + 104, y + 72], [x - 104, y + 72]], '#ffd58a', orb(x, y + 30, 130, '#fffbe2', 0.95), sh(0, y - 80, 0, y - 20, '#e09a50', 0.6));
}
/** A small slip with one word on it */
export function wortzettel(ctx, text, x, y, w, { rot = 0, a = 1, h = w * 0.34, color = '#8a3f2a' } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= a;
  form(ctx, [[-w / 2, -h / 2], [w / 2, -h / 2 + 3], [w * 0.49, h / 2], [-w * 0.49, h / 2 - 2]], '#d9d3e6', sh(-w / 2, -h / 2, w * 0.2, h * 0.3, '#fffaf0', 0.7), sh(w / 2, h, 0, 0, '#6a6190', 0.5));
  type(ctx, text, 0, h * 0.22, { size: Math.min(h * 0.62, (w * 1.55) / text.length), align: 'center', color });
  ctx.restore();
}

// ── 6.08 ──
/** The pull of 6.08: a yoke on a shaft, at each end a grip hangs down. Origin = middle of the yoke, 236 px below the point where it hangs on the shaft */
export const hebel = () => art('s6 hebel', 1400, 900, (c) => {
  c.translate(700, 400);
  const wood = ['#a8632a', '#ffd694', '#4a2416'];
  for (const s of [-1, 1]) {
    form(c, limb([[s * 600, -210], [s * 600, -40]], [15, 15], 10), P.g4, sh(s * 600 - 18, 0, s * 600 + 6, 0, P.g1, 0.85));
    form(c, rrPts(s * 600 - 42, -62, 84, 330, 38, 80), wood[0], sh(s * 600 - 50, 0, s * 600 + 6, 0, wood[1], 0.9), sh(s * 600 + 50, 0, s * 600 + 4, 0, wood[2], 0.85), sh(0, 290, 0, 150, wood[2], 0.5));
    for (const y of [-64, 250]) form(c, rrPts(s * 600 - 48, y, 96, 26, 12, 40), P.g3, sh(s * 600 - 50, 0, s * 600 + 16, 0, P.g0, 0.9), sh(s * 600 + 52, 0, s * 600 + 16, 0, P.g5, 0.7));
  }
  form(c, limb([[-640, -212], [-420, -238], [0, -250], [420, -238], [640, -212]], [24, 30, 36, 30, 24], 80), wood[0], sh(0, -300, 0, -230, wood[1], 0.95), sh(0, -190, 0, -236, wood[2], 0.8));
  for (const x of [-600, 600]) form(c, circlePts(x, -216, 34, 40), P.g3, orb(x - 10, -228, 34, P.g0, 0.95), sh(x + 40, 0, x, 0, P.g5, 0.6));
  form(c, rrPts(-74, -306, 148, 116, 26, 60), P.g3, sh(-80, 0, 20, 0, P.g0, 0.9), sh(80, 0, 14, 0, P.g5, 0.75));
  form(c, circlePts(0, -248, 26, 30), P.g4, orb(-8, -256, 24, P.g0, 0.9));
}, 1);
/** An enamel plate */
export function emaille(ctx, x, y, w, h, lines, { rot = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  form(ctx, rrPts(-w / 2 + 8, -h / 2 + 12, w, h, 20, 60), rgba('#050722', 0.6));
  form(ctx, rrPts(-w / 2, -h / 2, w, h, 20, 60), '#f3e6c8', sh(-w / 2, -h / 2, w * 0.2, h * 0.4, '#fffdf4', 0.9), sh(w / 2, h / 2, w * 0.1, 0, '#a08a98', 0.5));
  ctx.strokeStyle = '#1b2f6a'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 12); ctx.stroke();
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) form(ctx, circlePts(sx * (w / 2 - 28), sy * (h / 2 - 28), 6, 12), P.g4);
  lines.forEach(([text, size, yy, color]) => type(ctx, text, 0, yy, { size, align: 'center', color: color ?? '#1b2f6a', sp: size * 0.02 }));
  ctx.restore();
}

// ── 6.09 ──
/** The note without a name: it has legs. x, y = ground, w wide. ph = steps */
export function laufzettel(ctx, x, y, w, { ph = 0, amp = 1, rot = 0, lines = ['DOOR', 'LEFT OPEN'], glow = 0.6, beine = 1 } = {}) {
  const h = w * 1.02;
  if (glow) halo(ctx, x, y - h * 0.8, w * 1.5, '#ffe2a0', 0.6 * glow);
  scaled(ctx, x, y, w / 100, (c) => {
    const q0 = 2 * Math.PI * ph;
    if (beine) for (const s of [-1, 1]) {
      const q = q0 + (s > 0 ? Math.PI : 0);
      const [fx, fy] = [s * 14 * (1 - amp) + 30 * amp * Math.cos(q), -15 * amp * Math.max(0, -Math.sin(q))];
      form(c, limb([[s * 13, -42], [(s * 13 + fx) / 2 + 6 * amp, -20 + fy * 0.4], [fx, fy - 3]], [4, 3.6, 3], 16), '#2a2352');
      form(c, (z) => z.ellipse(fx + 5, fy - 3, 9, 4, 0, 0, 7), '#2a2352');
    }
    const hop = 7 * amp * Math.abs(Math.sin(q0));
    c.translate(0, -38 * beine - hop);
    c.rotate(rot + 0.07 * amp * Math.sin(q0 + 0.6) + 0.1 * amp);
    // the upper edge is cut: that is where the name was
    const top = Array.from({ length: 9 }, (_, i) => [-50 + i * 12.5, -96 + (i % 2 ? 4 : -1)]);
    form(c, [...top, [51, 0], [-49, 1]], '#efe4cb', sh(-52, -100, 10, -30, '#fffdf2', 0.85), sh(54, 10, 0, -30, '#b3a0b4', 0.55));
    lines.forEach((line, i) => type(c, line, 0, -56 + i * 27, { size: 24 - Math.max(0, line.length - 7) * 2, align: 'center', color: i ? '#8a5a24' : TINTE }));
  });
}

// ── 6.12 ──
/** A captain's cap from the front, for personF: x, y = middle of its lower edge, w = width */
export function muetzeF(c, w, { stoff = '#e9ecf6', band = '#10173e', turn = 0 } = {}) {
  scaled(c, 0, 0, w / 200, (q) => {
    form(q, (z) => blob(z, [[-88, -18], [-118, -58], [-96, -88], [0, -104], [96, -88], [118, -58], [88, -18]]), stoff, sh(-124, -60, -10, -60, '#ffffff', 0.6), sh(124, -20, 20, -60, mixHex(stoff, '#10173e', 0.65), 0.8));
    form(q, [[-88, -36], [88, -36], [86, 2], [-86, 2]], band, sh(-90, 0, 20, 0, '#8a94cc', 0.4));
    form(q, poly(-87, -10, 174, 7), P.g3, sh(-90, 0, 60, 0, P.g0, 0.8));
    form(q, (z) => blob(z, [[-84, -2], [0, 6], [84, -2], [74, 22], [0, 34], [-74, 22]]), '#070a24', sh(0, 36, 0, 0, '#5a6cb0', 0.4));
    form(q, (z) => blob(z, [[turn * 46 - 16, -52], [turn * 46, -66], [turn * 46 + 16, -52], [turn * 46, -32]]), P.g3, orb(turn * 46 - 4, -56, 16, P.g0, 0.9));
  });
}
export const spind = () => art('s6 spinde', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => 0.12 + 0.8 * Math.exp(-((Math.hypot((x - 1060) * 0.55, y - 120) / 640) ** 1.5)), [[0, '#1d2a4e'], [0.35, '#3f6a7a'], [0.7, '#a9b48e'], [1, '#ffe9b4']], { grain: 0.26, seed: 671 }), -100, -100);
  for (let i = 0; i < 9; i += 1) { // lockers, each airline its own colour on the door
    const x = -130 + i * 240;
    form(c, poly(x, 96, 226, 900), ['#3c5f86', '#5a7f7a', '#6d5f92', '#4a6f8f', '#7d7f6a', '#51608f', '#4f7f86', '#6a5880', '#3c5f86'][i], sh(x + (x < 900 ? 236 : -10), 0, x + 113, 0, '#ffe6b0', 0.6), sh(x + (x < 900 ? -10 : 236), 0, x + 100, 0, '#16204a', 0.65), sh(0, 1000, 0, 500, '#16204a', 0.6));
    for (let k = 0; k < 4; k += 1) form(c, poly(x + 56, 136 + k * 20, 114, 8), rgba('#101840', 0.6));
    form(c, rrPts(x + (x < 900 ? 24 : 184), 330, 16, 60, 7, 24), '#e9dfc8');
  }
  form(c, poly(-100, 60, W + 200, 38), '#2a3a66', sh(0, 56, 0, 80, '#ffe6b0', 0.6));
}, 1);

// ── 6.13 ──
/** A bank of box loudspeakers on a lectern. laut 0..1. Origin = middle of its foot, 1000 = height */
export function pult(ctx, x, y, h, { t = 0, laut = 1, lean = 0 } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    form(c, [[-170, -400], [170, -400], [140, 0], [-140, 0]], '#6b3a2a', sh(180, 0, 20, 0, '#ffd694', 0.75), sh(-180, 0, -20, 0, '#2a1430', 0.8), sh(0, 10, 0, -160, '#2a1430', 0.6));
    form(c, [[-215, -420], [215, -420], [190, -380], [-190, -380]], '#a8603a', sh(220, 0, 0, 0, '#ffe6b0', 0.8));
    form(c, rrPts(-98, -300, 196, 170, 10, 40), '#f3e6c8', sh(110, 0, -40, 0, '#fffdf4', 0.7));
    type(c, 'VOTE', 0, -208, { size: 78, align: 'center', color: TINTE });
    form(c, poly(-62, -176, 124, 13), '#120c26');
    c.save(); c.translate(0, -415); c.rotate(lean);
    form(c, limb([[0, 0], [0, -120]], [26, 22], 10), '#1a1438');
    [[-114, -136, 1], [114, -138, 1.04], [0, -386, 1.22]].forEach(([bx, by, k], i) => {
      const kick = laut * Math.max(0, Math.sin(t * 17 + i * 1.7)) ** 3;
      c.save(); c.translate(bx, by); c.scale(k * (1 + 0.02 * kick), k * (1 + 0.02 * kick)); c.rotate([-0.05, 0.04, 0.02][i]);
      form(c, rrPts(-108, -112, 216, 224, 14, 50), '#2a1f4c', sh(118, 0, -10, 0, '#ffcf8a', 0.7), sh(-118, 0, -20, 0, '#0c0a2a', 0.7));
      for (const [cy, r] of [[30, 66], [-68, 27]]) {
        form(c, circlePts(0, cy, r, 60), '#100b28', sh(r, cy, 0, cy, '#8a6a8a', 0.6));
        form(c, circlePts(0, cy, r * (0.82 + 0.1 * kick), 50), '#3a2c5a', orb(r * 0.3, cy - r * 0.2, r, '#e9b08a', 0.55));
        form(c, circlePts(0, cy, r * (0.34 + 0.05 * kick), 40), '#100b28', orb(r * 0.1, cy - r * 0.1, r * 0.25, '#ffe2b0', 0.8));
      }
      form(c, circlePts(80, 88, 6, 14), laut > 0.1 ? '#ffe2a0' : '#3a2c5a');
      c.restore();
    });
    if (laut > 0.02) for (let i = 0; i < 4; i += 1) { // what comes out of them
      const u = (t * 1.5 + i / 4) % 1;
      c.strokeStyle = rgba('#ffd9a0', 0.55 * laut * Math.sin(Math.PI * u)); c.lineWidth = 9 * (1 - 0.6 * u);
      c.beginPath(); c.arc(80, -300, 260 + 240 * u, -0.55, 0.42); c.stroke();
    }
    c.restore();
  });
}
export const TUCH = ['#7d6cc0', '#efe6ff', '#2a2160'];
/** The cloth alone, in the units and with the origin of verhuellt. wind 0..1 = it flies: the hem beats */
export function tuch(c, { t = 0, glow = 0, wind = 0 } = {}) {
  const w = (i) => 9 * Math.sin(t * 1.7 + i) + wind * 74 * Math.sin(t * 15 + i * 0.9);
  form(c, (q) => blob(q, [[-150, -960], [10, -1000], [160, -950], [226, -740], [262 + 0.5 * w(0), -420], [330 + w(1), -150 - 0.6 * wind * w(5), 1], [240 + w(2), -118], [170 + w(3), -158 + 0.8 * wind * w(1), 1], [80 + w(4), -112], [0 + w(5), -150 + 0.8 * wind * w(3), 1], [-90 + w(6), -106], [-170 + w(7), -150 + 0.8 * wind * w(5), 1], [-250 + w(8), -112], [-338 + w(9), -156 + 0.6 * wind * w(7), 1], [-268 + 0.5 * w(10), -420], [-230, -740]]), TUCH[0],
    sh(-330, 0, -60, 0, TUCH[1], 0.75), sh(330, 0, 60, 0, TUCH[2], 0.85), glow > 0 && sh(0, -80, 0, -330, P.c1, 0.55 * glow));
  for (const [a, b, cc, k] of [[-120, -170, -190, 1], [-30, -20, -40, 0], [70, 80, 60, 1], [140, 190, 210, 0]]) form(c, limb([[a, -930], [mix(a, b, 0.6), -560], [b + 0.6 * wind * w(a), -330], [cc + wind * w(a), -160]], [3, 12, 20, 9], 40), rgba(k ? TUCH[2] : TUCH[1], 0.5));
}
/** Something shiny under a cloth. Origin = middle of its foot, 1000 = height. tuch 0 = uncovered: a smooth dark column with one eye of light */
export function verhuellt(ctx, x, y, h, { t = 0, lean = 0, glow = 1, tuch: an = 1 } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    halo(c, 0, -90, 620, P.c1, 0.8 * glow);
    form(c, (q) => q.ellipse(0, -4, 330, 30, 0, 0, 7), '#0c1036', sh(-330, 0, 100, 0, P.c1, 0.6 * glow));
    if (!an) { // only in the moment when the cloth is off
      form(c, rrPts(-140, -900, 280, 660, 130, 120), '#0e1444', sh(-146, 0, -70, 0, '#a9e6f6', 0.85), sh(146, 0, 60, 0, '#3f9fc4', 0.6), sh(0, -910, 0, -760, '#dff8ff', 0.5));
      form(c, circlePts(0, -690, 58, 50), P.c1, orb(-14, -706, 60, '#ffffff', 0.95)); halo(c, 0, -690, 170, P.c1, 0.8);
    }
    form(c, rrPts(-240, -300, 480, 290, 40, 80), '#0c1036', sh(-250, 0, -110, 0, '#8fe6ff', 0.95 * glow), sh(250, 0, 170, 0, '#4fc3e4', 0.6 * glow), sh(-130, 0, -90, 0, '#0c1036', 0.4));
    form(c, poly(-200, -74, 400, 10), P.c1); // a line of its light under the hem
    if (!an) return;
    c.save(); c.rotate(lean); tuch(c, { t, glow }); c.restore();
  });
}
/** Banknote and ballot */
export function schein(ctx, x, y, w, { rot = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const h = w * 0.48;
  form(ctx, poly(-w / 2, -h / 2, w, h), '#8fbf96', sh(-w / 2, 0, w * 0.2, 0, '#eaffdf', 0.7), sh(w / 2, h / 2, 0, 0, '#2f6a5a', 0.6));
  ctx.strokeStyle = '#1f5a4c'; ctx.lineWidth = w * 0.02; ctx.strokeRect(-w * 0.45, -h * 0.4, w * 0.9, h * 0.8);
  form(ctx, circlePts(0, 0, h * 0.29, 30), '#1f5a4c'); type(ctx, '1', 0, h * 0.17, { size: h * 0.5, align: 'center', color: '#eaffdf' });
  ctx.restore();
}
export function wahlzettel(ctx, x, y, w, { rot = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const h = w * 1.25;
  form(ctx, poly(-w / 2, -h / 2, w, h), '#f3e6c8', sh(-w / 2, 0, w * 0.2, 0, '#fffdf4', 0.7), sh(w / 2, h / 2, 0, 0, '#a08a98', 0.5));
  for (let i = 0; i < 3; i += 1) { const yy = -h * 0.28 + i * h * 0.28; ctx.strokeStyle = TINTE; ctx.lineWidth = w * 0.045; ctx.strokeRect(-w * 0.36, yy - w * 0.09, w * 0.18, w * 0.18); form(ctx, poly(-w * 0.08, yy - w * 0.035, w * 0.44, w * 0.07), '#7d7399'); }
  ctx.restore();
}

// ── 6.14 ──
/** Her wet coat on its hook: hood, sleeves, buttons, belt. The stuff has the colour of the cloth. Origin = hook, 1000 = its length */
export function mantel(c, { t = 0, schwung = 0 } = {}) {
  const [stoff, hell, dunkel] = TUCH;
  const licht = '#ffd9b0'; // the lamp hangs on its right
  const seite = (a = 0.75) => [sh(290, 0, 70, 0, licht, a), sh(-280, 0, -30, 0, dunkel, 0.8)];
  form(c, limb([[0, -2], [-9, 26], [0, 58]], [4, 4, 4], 10), '#2a1a3a');
  form(c, (q) => blob(q, [[-112, 96], [-88, 44], [0, 28], [88, 44], [112, 96], [84, 176], [0, 214], [-84, 176]]), dunkel, sh(130, 0, 30, 0, stoff, 0.55)); // the hood falls back, we look into it
  for (const e of [-1, 1]) { // sleeves
    const s = schwung * 40 * (e > 0 ? 1 : 0.7);
    form(c, limb([[e * 138, 178], [e * 214, 400], [e * 206 + s, 668]], [64, 58, 50], 50), mixHex(stoff, dunkel, e < 0 ? 0.35 : 0.12), sh(e * 206 + 70, 0, e * 206 - 16, 0, e > 0 ? licht : hell, e > 0 ? 0.8 : 0.3), sh(e * 206 - 66, 0, e * 206 + 10, 0, dunkel, 0.6));
    form(c, limb([[e * 206 + s * 0.9 - 44, 640], [e * 206 + s * 0.9 + 44, 640]], [15, 15], 8), mixHex(stoff, dunkel, 0.55), sh(e * 206 + 60, 0, e * 206, 0, licht, e > 0 ? 0.6 : 0.15));
  }
  form(c, (q) => blob(q, [[-66, 118, 1], [-134, 138], [-178, 196], [-168, 420], [-176, 560], [-214, 930, 1], [-110, 962], [0, 972], [110, 962], [214, 930, 1], [176, 560], [168, 420], [178, 196], [134, 138], [66, 118, 1], [0, 196]]), stoff, ...seite(), sh(0, 1000, 0, 700, dunkel, 0.6));
  for (const [a, b, d, k] of [[-96, -128, 930, 1], [-52, -70, 940, 0], [70, 92, 940, 1], [122, 158, 926, 0]]) form(c, limb([[a, 600], [(a + b) / 2, 760], [b, d]], [3, 10, 6], 26), rgba(k ? dunkel : hell, 0.4)); // folds below the belt
  form(c, limb([[0, 206], [6, 560], [2, 962]], [3.4, 3.4, 3.4], 30), rgba(dunkel, 0.8));
  form(c, (q) => blob(q, [[-174, 548], [0, 566], [174, 548], [176, 596], [0, 614], [-176, 596]]), mixHex(stoff, dunkel, 0.45), sh(190, 0, 40, 0, licht, 0.6));
  form(c, rrPts(-34, 556, 68, 62, 10, 30), null, (q) => { q.strokeStyle = P.g2; q.lineWidth = 16; q.strokeRect(-34, 556, 68, 62); });
  for (const y of [270, 360, 450, 700, 800]) form(c, circlePts(34, y, 13, 20), P.g3, orb(30, y - 5, 12, P.g0, 0.95));
  for (const e of [-1, 1]) form(c, (q) => blob(q, [[e * 4, 206], [e * 70, 116], [e * 120, 138], [e * 92, 262], [e * 44, 246]]), mixHex(stoff, hell, 0.18), sh(e * 110 + 40, 0, e * 60 - 20, 0, licht, e > 0 ? 0.75 : 0.25), sh(0, 280, 0, 190, dunkel, 0.4)); // collar
  for (const e of [-1, 1]) form(c, (q) => blob(q, [[e * 60, 676], [e * 148, 668], [e * 154, 704], [e * 62, 712]]), mixHex(stoff, dunkel, 0.4));
  for (let i = 0; i < 11; i += 1) { const [x, y] = [-150 + ((i * 131) % 300), 250 + ((i * 197) % 660)]; form(c, limb([[x, y], [x + 1, y + 16 + (i % 3) * 8]], [4, 5.5], 8), rgba('#fff3dc', 0.6)); } // wet
}
export function nasserMantel(ctx, x, y, h, { t = 0, sway = 0 } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => { c.rotate(sway); mantel(c, { t, schwung: sway * 20 + 0.25 * Math.sin(t * 1.3) }); });
  for (let i = 0; i < 5; i += 1) { const u = (t * 0.8 + i * 0.23) % 1; form(ctx, circlePts(x + (-0.28 + i * 0.14) * h, y + (i % 4 ? 0.95 : 0.69) * h + 300 * u * u, 4.5 * (1 - 0.5 * u), 12), rgba('#cfe0ff', 0.8 * (1 - u))); }
}
/** The cloud IT WAS FINE: middle x, y, width w. heb 0..1 = its right corner is lifted, a hand holds it there. Returns nothing; ECKE(w, heb) is where the corner is */
export const wolkenEcke = (w, heb) => [w * mix(0.47, 0.43, heb), w * mix(0.1, -0.2, heb)];
export function wolke(ctx, x, y, w, { t = 0, heb = 0, text = 1, a = 1 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= a;
  const e = wolkenEcke(w, heb);
  const lift = (px) => (px > 0 ? -0.3 * heb * (px / 0.47) ** 1.8 : 0);
  const lobes = [[-0.38, 0.02, 0.105], [-0.24, -0.055, 0.14], [-0.03, -0.095, 0.17], [0.18, -0.06, 0.14], [0.35, 0.01, 0.105]].map(([px, py, r], i) => [px * w, (py + lift(px)) * w, r * w * (1 + 0.02 * Math.sin(t * 0.9 + i * 1.7))]);
  const under = [[-0.38, 0.125], [-0.2, 0.135], [0, 0.128], [0.2, 0.135], [0.36, 0.115]].map(([px, py]) => [px * w, (py + lift(px) * 0.97) * w]);
  const shape = (z) => { lobes.forEach(([cx, cy, r]) => { z.moveTo(cx + r, cy); z.arc(cx, cy, r, 0, 2 * Math.PI); }); z.moveTo(lobes[0][0], lobes[0][1]); lobes.forEach(([cx, cy]) => z.lineTo(cx, cy)); [...under].reverse().forEach(([ux, uy]) => z.lineTo(ux, uy)); z.closePath(); };
  form(ctx, shape, '#46508c', sh(0, -0.27 * w, 0, 0.03 * w, '#ffd9a0', 0.75), sh(-0.5 * w, 0, -0.12 * w, 0, '#8f97cc', 0.45), sh(0, 0.15 * w, 0, -0.05 * w, '#161c4e', 0.9));
  ctx.save(); ctx.beginPath(); shape(ctx); ctx.clip();
  for (const [cx, cy, r] of lobes.slice(1, 4)) form(ctx, circlePts(cx, cy, r * 0.94, 60), null, sh(cx - r * 0.4, cy - r, cx + r * 0.1, cy - r * 0.05, '#ffe6b8', 0.34));
  ctx.restore();
  const u = heb * w;
  const klappt = s2(lin(0.01, 0.45, heb)); // its underside comes out from the lower edge, it is not there all at once
  const vom = (p, q) => [mix(p[0], q[0], klappt), mix(p[1], q[1], klappt)];
  if (klappt > 0) form(ctx, (z) => blob(z, [vom([under[4][0] + 0.01 * w, under[4][1] - 0.004 * w], [e[0] - 0.02 * w, e[1] - 0.02 * w]), under[4], under[3], [0.1 * w, 0.125 * w], vom([0.2 * w, under[3][1] - 0.004 * w], [0.2 * w, 0.06 * w - 0.05 * u]), vom([0.32 * w, mix(under[3][1], under[4][1], 0.75) - 0.004 * w], [0.32 * w, -0.13 * u])]), '#6a5a86', sh(0.45 * w, 0, 0.1 * w, 0, '#ffd08a', 0.85 * heb));
  if (text) { ctx.save(); ctx.translate(-0.05 * w, 0.045 * w); ctx.rotate(-0.07 * heb); type(ctx, 'IT WAS FINE', 0, 0, { size: w * 0.125, align: 'center', color: '#eef1fb' }); ctx.restore(); }
  ctx.restore();
}

/** A bank of cloud as wide as the picture: y = its middle, 900 px thick between the lobes above and below. Lit from above */
const bankbild = () => art('s6 wolkenband', W + 400, 1260, (c) => {
  c.translate(200, 630);
  const random = prng(727);
  const oben = Array.from({ length: 13 }, (_, i) => [-160 + i * 190 + random() * 60, -400 + random() * 60, 130 + random() * 70]);
  const unten = Array.from({ length: 14 }, (_, i) => [-180 + i * 176 + random() * 60, 420 - random() * 40, 100 + random() * 60]);
  const shape = (q) => { for (const [x, y, r] of [...oben, ...unten]) { q.moveTo(x + r, y); q.arc(x, y, r, 0, 2 * Math.PI); } q.rect(-200, -400, W + 400, 820); };
  form(c, shape, '#46508c', sh(0, -600, 0, 60, '#ffd9a0', 0.75), sh(0, 600, 0, -60, '#141a4a', 0.92));
  c.save(); c.beginPath(); shape(c); c.clip();
  for (const [x, y, r] of oben) form(c, circlePts(x, y, r * 0.94, 60), null, sh(x - r * 0.3, y - r, x + r * 0.1, y, '#fff0cc', 0.5));
  for (let row = 0; row < 4; row += 1) for (let i = 0; i < 12; i += 1) { const [x, y, r] = [-160 + i * 200 + (row % 2) * 100 + random() * 50, -230 + row * 180 + random() * 50, 110 + random() * 70]; form(c, circlePts(x, y, r, 60), null, sh(x - r * 0.3, y - r, x + r * 0.1, y - r * 0.1, ['#ffe0b0', '#c9b4d0', '#8f97cc', '#6f7ab8'][row], [0.34, 0.26, 0.24, 0.2][row])); }
  c.restore();
});
export const wolkenbank = (ctx, y) => ctx.drawImage(bankbild(), -200, y - 630);

// ── 6.15, 6.16 ──
/** The lamp of the hall, as large as the sky: middle of its lower rim, w = width of the rim. an 0..1 */
export function weltlampe(ctx, x, y, w, { an = 1 } = {}) {
  scaled(ctx, x, y, w / 1000, (c) => {
    form(c, limb([[0, -1500], [0, -620]], [17, 17], 10), '#2a1a3a', sh(20, 0, -6, 0, step('#3a4486', '#e0a060', an), 0.6));
    form(c, rrPts(-84, -664, 168, 104, 26, 60), P.g4, sh(-90, 0, 30, 0, step('#8f97cc', P.g1, an), 0.8), sh(90, 0, 20, 0, '#3a2212', 0.7));
    form(c, [[-262, -574], [262, -574], [500, 0], [-500, 0]], step('#2b2f66', '#e8b061', an), sh(-520, 0, -110, 0, step('#12173f', '#a4582c', an), 0.85), sh(520, 0, 200, 0, step('#12173f', '#c47a3a', an), 0.7), an > 0.02 && orb(20, 40, 470, '#fff3c8', 0.95 * an), sh(0, -590, 0, -420, step('#141a48', '#a4582c', an), 0.6));
    for (const k of [-0.62, -0.22, 0.22, 0.62]) form(c, limb([[k * 262, -572], [k * 500, -4]], [2.2, 3.4], 8), rgba(step('#141a48', '#a4582c', an), 0.55)); // the seams of the shade
    form(c, (q) => q.ellipse(0, 0, 500, 78, 0, 0, 7), step('#0d1138', '#ffe6a8', an), an > 0.02 && orb(0, 10, 330, '#fffdf2', 0.98 * an), sh(0, -84, 0, 0, step('#1f2658', '#e9a95a', an), 0.5));
    form(c, circlePts(0, 26, 82, 60), step('#39427c', '#fffdf0', an), orb(-26, 0, 80, step('#8f9ad0', '#ffffff', an), 0.8), sh(0, 120, 0, 40, step('#0d1138', '#ffe0a0', an), 0.5));
  });
}
/** A chain of little balls that hangs down, with a wooden bob at its end. x0, y0 → x1, y1 */
export function kugelkette(ctx, x0, y0, x1, y1, { r = 4, an = 1 } = {}) {
  const long = Math.hypot(x1 - x0, y1 - y0); const n = Math.max(2, Math.round(long / (r * 2.7)));
  form(ctx, limb([[x0, y0], [x1, y1]], [r * 0.3, r * 0.3], 8), P.g5);
  for (let i = 0; i <= n; i += 1) { const [x, y] = [mix(x0, x1, i / n), mix(y0, y1, i / n)]; form(ctx, circlePts(x, y, r, 14), step('#8a8fb8', P.g3, an), orb(x - r * 0.3, y - r * 0.4, r, step('#dfe4f6', P.g0, an), 0.95)); }
}
/** The small town under the lamp: a row of houses, 2600 wide, ground at y = 200 of the picture. an = the light in the windows */
const dorfbild = (an) => art(`s6 dorf ${an}`, 2600, 240, (c) => {
  const random = prng(732);
  for (let x = -20; x < 2600;) {
    const w = 46 + random() * 44; const h = 44 + random() * 62; const y = 200; const kind = random();
    form(c, kind > 0.45 ? [[x, y], [x, y - h], [x + w / 2, y - h - 26], [x + w, y - h], [x + w, y]] : kind > 0.2 ? [[x, y], [x, y - h], [x + w, y - h - 16], [x + w, y]] : poly(x, y - h, w, h), an ? '#4a3a70' : '#1b2158', sh(0, y - h - 30, 0, y - h + 34, an ? '#ffd59a' : '#5a68ac', an ? 0.85 : 0.5), sh(x + w + 4, 0, x + w * 0.3, 0, an ? '#2a2258' : '#0f1444', 0.6));
    for (let i = 0; i < 4; i += 1) if (random() > 0.35) form(c, poly(x + 9 + (i % 2) * w * 0.42, y - h + 13 + Math.floor(i / 2) * 26, 9, 13), an ? '#ffe2a0' : '#0b0f38');
    x += w + 3;
  }
}, 1.6);
export function dorf(ctx, x, ground, { an = 1 } = {}) {
  if (an < 1) ctx.drawImage(dorfbild(0), x, ground - 200, 2600, 240);
  if (an > 0) { ctx.save(); ctx.globalAlpha *= an; ctx.drawImage(dorfbild(1), x, ground - 200, 2600, 240); ctx.restore(); }
}
/** A whale, seen from the side, faces right: middle x, y, w long */
export function wal(ctx, x, y, w, { t = 0, flip = false } = {}) {
  ctx.save(); ctx.translate(x, y + 5 * Math.sin(t * 0.9 + x)); if (flip) ctx.scale(-1, 1); ctx.scale(w / 1000, w / 1000);
  const f = 26 * Math.sin(t * 1.1 + x);
  form(ctx, (q) => blob(q, [[480, 10], [440, -90], [250, -150], [0, -150], [-260, -70], [-430, -10 + f * 0.5], [-500, -80 + f, 1], [-560, -110 + f], [-520, -10 + f], [-560, 70 + f], [-490, 50 + f, 1], [-400, 40 + f * 0.4], [-200, 90], [60, 150], [320, 130], [450, 80]]), '#3a5a9c', sh(0, -170, 0, 20, '#bfe6ff', 0.7), sh(0, 170, 0, 30, '#0c1444', 0.85));
  form(ctx, (q) => blob(q, [[130, 90], [60, 220 + f * 0.6], [-30, 250 + f * 0.6], [20, 120]]), '#2a4480', sh(0, 90, 0, 220, '#0c1444', 0.6));
  for (let i = 0; i < 4; i += 1) form(ctx, limb([[450 - i * 4, 40 + i * 20], [330, 70 + i * 18], [190, 78 + i * 18]], [3, 4, 2], 20), rgba('#0c1444', 0.5));
  form(ctx, limb([[352, 0], [376, 8], [400, 0]], [5, 6, 5], 12), '#0c1444'); // asleep
  ctx.restore();
}
/** A line of cyan dots between two points. riss 0..1 = it tears and falls */
export function punktlinie(ctx, a, b, { riss = 0, t = 0, n = 16, r = 9 } = {}) {
  for (let i = 0; i <= n; i += 1) {
    const u = i / n; const side = u < 0.5 ? -1 : 1;
    const dx = side * 60 * riss * (1 - Math.abs(u - 0.5) * 2) ; const dy = -50 * Math.sin(Math.PI * u) * (1 - riss) + 190 * riss ** 1.7 * (1 - Math.abs(u - 0.5)) * (0.7 + 0.6 * ((i * 7) % 5) / 5);
    const al = 1 - 0.95 * riss * (0.5 + 0.5 * ((i * 3) % 4) / 3);
    form(ctx, circlePts(mix(a[0], b[0], u) + dx, mix(a[1], b[1], u) + dy, r * (1 + 0.25 * Math.sin(t * 5 - i * 0.8) * (1 - riss)), 14), rgba('#a9f2ff', al));
  }
}

// ── 6.17, 6.18: the bottle ──
export const ETIKETT = [688, 32, 1016]; // x, y, size of the label in the picture of the clip
export const CLIPBILD = [716, 60, 960]; // the clip on it: its own 960 × 960 px
/** What stands behind the bottle, 1920 × 1080 and 600 px more on every side */
const regal = () => art('s6 regal', W + 2400, H + 1600, (c) => {
  c.translate(1200, 700);
  c.drawImage(plate(W + 2400, H + 1600, (x, y) => 0.06 + 0.56 * Math.exp(-((Math.hypot((x - 1540) * 0.6, y - 900) / 640) ** 1.4)), [[0, '#0e0b26'], [0.3, '#2a1c40'], [0.6, '#6a3f3c'], [1, '#d99a58']], { grain: 0.3, seed: 721 }), -1200, -700);
  const random = prng(722);
  for (const y of [-330, 520]) {
    form(c, poly(-1200, y + 46, W + 2400, 70), rgba('#0e0b26', 0.5));
    for (let x = -1160; x < W + 1160;) { // jars and bottles further back, out of the light
      const w = 96 + random() * 80; const h = 220 + random() * 120; const col = ['#2f5a70', '#5a3a66', '#6a4430', '#2f5f4a'][Math.floor(random() * 4)];
      form(c, (q) => blob(q, [[x, y, 1], [x, y - h * 0.74], [x + w * 0.3, y - h * 0.86], [x + w * 0.34, y - h], [x + w * 0.66, y - h], [x + w * 0.7, y - h * 0.86], [x + w, y - h * 0.74], [x + w, y, 1]]), col, sh(x < 340 ? x + w + 10 : x - 10, 0, x + w / 2, 0, '#ffcf8a', 0.6), sh(x < 340 ? x : x + w, 0, x + w / 2, 0, '#0e0b26', 0.6));
      form(c, poly(x + w * 0.16, y - h * 0.56, w * 0.68, h * 0.26), rgba('#d9c6a0', 0.6));
      x += w + 16 + random() * 40;
    }
    form(c, poly(-1200, y, W + 2400, 46), '#6b3a2a', sh(340, y - 10, 340, y + 40, '#ffd08a', 0.75));
  }
  form(c, poly(-1200, 1300, W + 2400, 700), '#5a3026', sh(1100, 1290, 1100, 1400, '#ffcf8a', 0.7), sh(-1200, 0, 0, 0, '#1a1030', 0.7));
}, 0.6);
/** The bottle in the units of the clip picture. It is 1.75 pictures high, the clip only shows its middle */
export function flasche(ctx, { label = 1 } = {}) {
  ctx.drawImage(art('s6 flasche', 1400, 2100, (c) => {
    c.translate(-500, 520);
    const body = [[640, 1290, 0], [604, 1220], [604, -20], [640, -120], [800, -220], [1000, -260], [1000, -300], [1392, -300], [1392, -260], [1592, -220], [1752, -120], [1788, -20], [1788, 1220], [1752, 1290]];
    form(c, (q) => { q.moveTo(650, 1296); q.quadraticCurveTo(604, 1296, 604, 1230); q.lineTo(604, 0); q.quadraticCurveTo(610, -170, 900, -230); q.quadraticCurveTo(1000, -250, 1000, -330); q.lineTo(1392, -330); q.quadraticCurveTo(1392, -250, 1492, -230); q.quadraticCurveTo(1782, -170, 1788, 0); q.lineTo(1788, 1230); q.quadraticCurveTo(1788, 1296, 1742, 1296); q.closePath(); }, '#a8551f',
      sh(590, 0, 700, 0, '#ffdf98', 0.9), sh(1800, 0, 1700, 0, '#3a1420', 0.9), sh(0, 1310, 0, 900, '#4a1c1c', 0.6), sh(760, 0, 650, 0, '#7a3418', 0.35), orb(740, 620, 420, '#ffb04e', 0.7));
    form(c, limb([[652, 60], [646, 500], [652, 1160]], [7, 11, 7], 30), rgba('#fff6d8', 0.75));
    form(c, limb([[1748, 100], [1754, 700], [1748, 1180]], [3, 5, 3], 30), rgba('#ffc98a', 0.4));
    form(c, rrPts(962, -500, 468, 190, 26, 60), '#f3e6c8', sh(950, 0, 1130, 0, '#fffdf4', 0.9), sh(1440, 0, 1290, 0, '#7d6a86', 0.75));
    for (let i = 0; i < 9; i += 1) form(c, poly(990 + i * 50, -486, 8, 160), rgba('#a08a98', 0.5));
    const [x, y, s] = ETIKETT;
    form(c, poly(x + 12, y + 16, s, s), rgba('#2a0f16', 0.55));
    form(c, poly(x, y, s, s), '#f3e6c8', sh(x, y, x + s * 0.4, y + s * 0.3, '#fffdf4', 0.85), sh(x + s, y + s, x + s * 0.6, y + s * 0.6, '#b99a86', 0.5));
  }, 0.75), 500, -520, 1400, 2100);
  if (label > 0) {
    const [x, y, s] = ETIKETT; const m = x + s / 2;
    ctx.save(); ctx.globalAlpha *= label;
    ctx.strokeStyle = '#8a4a24'; ctx.lineWidth = 9; ctx.strokeRect(x + 34, y + 34, s - 68, s - 68);
    ctx.lineWidth = 3; ctx.strokeRect(x + 54, y + 54, s - 108, s - 108);
    type(ctx, "KELLY'S", m, y + 330, { size: 236, align: 'center', color: TINTE });
    type(ctx, 'OTHER', m, y + 560, { size: 236, align: 'center', color: '#a8551f' });
    type(ctx, 'CURE', m, y + 790, { size: 236, align: 'center', color: '#a8551f' });
    form(ctx, limb([[m - 150, y + 880], [m, y + 868], [m + 150, y + 880]], [2, 8, 2], 20), '#8a4a24');
    ctx.restore();
  }
}
/** The shelf with the bottle. bild = the picture of the clip on the label */
export function apotheke(ctx, { bild = null, label = 1 } = {}) {
  ctx.drawImage(regal(), -1200, -700, W + 2400, H + 1600);
  form(ctx, [[640, 1300], [1740, 1300], [2700, 1420], [1500, 1420]], rgba('#0e0b26', 0.55));
  halo(ctx, 700, 560, 760, '#ffb04e', 0.3);
  flasche(ctx, { label });
  if (bild) ctx.drawImage(bild, ...CLIPBILD, CLIPBILD[2]);
}
/** Stage of clip C2: the film time is not needed, nothing moves around the speaker */
export function stageC2(ctx, t, tile) { apotheke(ctx, { bild: tile, label: 0 }); }

// ── 6.19 ──
/** A fish, seen from the side, faces right: middle x, y, long. col = [base, light, dark] */
export function fisch(ctx, x, y, long, { t = 0, rot = 0, flip = false, col = ['#d79a4a', '#ffe6b0', '#6a3a30'], eilig = 1, glow = 0 } = {}) {
  if (glow) halo(ctx, x, y, long, '#a9f2ff', 0.55 * glow);
  scaled(ctx, x, y, long / 100, (c) => {
    if (flip) c.scale(-1, 1);
    const f = 9 * eilig * Math.sin(t * 9);
    form(c, (q) => blob(q, [[50, 2], [34, -15], [6, -23], [-22, -13], [-36, -4 + f * 0.3], [-58, -20 + f, 1], [-52, 0 + f], [-60, 20 + f, 1], [-36, 6 + f * 0.3], [-20, 15], [8, 23], [36, 15]]), col[0], sh(0, -26, 0, 4, col[1], 0.85), sh(0, 26, 0, 2, col[2], 0.8));
    form(c, (q) => blob(q, [[2, -20], [-14, -34], [-24, -12]]), col[0], sh(0, -36, 0, -14, col[1], 0.6));
    form(c, (q) => blob(q, [[8, 6], [-12, 16 + f * 0.4], [-8, 2]]), col[2]);
    for (const k of [-6, -18]) form(c, limb([[k, -12], [k - 5, 0], [k, 12]], [1, 1.6, 1], 12), rgba(col[2], 0.5));
    form(c, circlePts(33, -4, 3.2, 14), '#0c1036');
  }, rot);
}
/** Net of question marks. ort(i, j) gives the place of a knot, cols × rows */
export function fragennetz(ctx, ort, cols, rows, { size = 118, a = 1, loch = () => false } = {}) {
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  for (const [colour, w, d] of [['rgba(10,16,54,.55)', 8, 5], ['#c9a468', 5, 0]]) {
    ctx.strokeStyle = colour; ctx.lineWidth = w; ctx.beginPath();
    for (let i = 0; i < cols; i += 1) for (let j = 0; j < rows; j += 1) {
      const p = ort(i, j);
      for (const [di, dj] of [[1, 0], [0, 1]]) if (i + di < cols && j + dj < rows && !loch(i, j, di, dj)) { const q = ort(i + di, j + dj); ctx.moveTo(p[0], p[1] + d); ctx.quadraticCurveTo((p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + (di ? 16 : 0) + d, q[0], q[1] + d); }
    }
    ctx.stroke();
  }
  for (let i = 0; i < cols; i += 1) for (let j = 0; j < rows; j += 1) { const [x, y] = ort(i, j); type(ctx, '?', x + 3, y + size * 0.36 + 5, { size, align: 'center', color: 'rgba(10,16,54,.6)' }); type(ctx, '?', x, y + size * 0.36, { size, align: 'center', color: '#ffe6b4' }); }
  ctx.restore();
}

// ── 6.20 ──
export const MAUL = { x: 960, y: 560, w: 1240, h: 250 };
/** The front of a lab with a zip for a mouth. zu 0..1 = how far the slider has gone from left to right */
export const front = () => art('s6 front', W + 200, 1500, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, 1500, (x, y) => 0.1 + 0.6 * Math.exp(-((Math.hypot((x - 1060) * 0.62, y - 640) / 560) ** 1.5)), [[0, '#0c1240'], [0.4, '#22346e'], [0.75, '#3f5f98'], [1, '#7f9cc8']], { grain: 0.28, seed: 741 }), -100, -100);
  const random = prng(742);
  for (let r = 0; r < 9; r += 1) for (let i = 0; i < 12; i += 1) {
    const [x, y] = [-60 + i * 172, 40 + r * 158];
    if (Math.abs(y + 55 - MAUL.y) < 250 && x > 160 && x < 1700) continue;
    if (r === 0 && i > 3 && i < 8) continue;
    const on = random();
    form(c, poly(x, y, 112, 110), on > 0.62 ? '#0e4d68' : '#0a1038', on > 0.62 ? orb(x + 56, y + 50, 100, '#8fe6ff', 0.8) : sh(x, y + 116, x + 100, y, '#3a4f8c', 0.45));
    form(c, poly(x - 6, y + 110, 124, 10), '#5a74ac', sh(0, y + 106, 0, y + 120, '#a9c2ea', 0.5));
  }
  form(c, rrPts(686, 34, 548, 176, 20, 60), '#f3e6c8', sh(686, 34, 1000, 160, '#fffaf0', 0.8), sh(1240, 220, 1100, 120, '#a08a98', 0.5));
  type(c, 'LAB', 960, 178, { size: 176, align: 'center', color: TINTE });
}, 1);
export function maul(ctx, { zu = 0, t = 0, ruck = 0 } = {}) {
  const { x, y, w, h } = MAUL;
  const px = x - w / 2 + w * zu;
  const gap = (q) => { const X = lin(x - w / 2, x + w / 2, q); return h * Math.sin(Math.PI * X) ** 0.62 * s2(lin(px - 10, px + 330, q)) * (zu >= 1 ? 0 : 1); };
  const xs = Array.from({ length: 63 }, (_, i) => x - w / 2 + (i / 62) * w);
  const [up, low] = [xs.map((q) => [q, y - gap(q) * 0.62 + ruck]), xs.map((q) => [q, y + gap(q) * 0.62 + ruck])];
  const all = [...up, ...[...low].reverse()];
  if (zu < 0.995) {
    form(ctx, all, '#ffd58a', orb(mix(px, x + w / 2, 0.55), y, 420, '#fffbe2', 0.9), sh(0, y - 170, 0, y - 60, '#a8603a', 0.6));
    halo(ctx, mix(px, x + w / 2, 0.5), y, 560 * (1 - zu) + 80, '#ffd58a', 0.55 * (1 - zu));
    ctx.save(); ctx.beginPath(); all.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.clip(); // what it would like to say
    [[0.3, 24, -0.12], [0.52, -10, 0.06], [0.73, 26, -0.05]].forEach(([q, dy, rot], i) => wortzettel(ctx, 'NEAR MISS', x - w / 2 + w * q, y + dy + 5 * Math.sin(t * 6 + i), 330, { rot: rot + 0.03 * Math.sin(t * 5 + i), h: 104, color: TINTE }));
    ctx.restore();
  }
  // the tape and the teeth
  for (const [line, s] of [[up, -1], [low, 1]]) {
    form(ctx, [...line.map(([a, b]) => [a, b]), ...[...line].reverse().map(([a, b]) => [a, b + s * 40])], '#1a2150', sh(0, y + s * 190, 0, y, '#6a80bc', 0.35));
    ctx.fillStyle = '#ffe2a0';
    for (let i = 0; i < 62; i += 1) { const u = (i + (s > 0 ? 0.5 : 0)) / 62; const q = x - w / 2 + u * w; const b = y + s * gap(q) * 0.62 + ruck; const shut = gap(q) < 3; ctx.fillRect(q - 5, shut ? b - 15 : s < 0 ? b - 6 : b - 16, 10, shut ? 30 : 22); }
  }
  // the slider
  form(ctx, rrPts(px - 40, y - 44 + ruck, 86, 88, 18, 50), P.g3, sh(px - 46, y - 40, px + 20, y, P.g0, 0.95), sh(px + 50, y + 40, px, y, P.g5, 0.8));
  ctx.save(); ctx.translate(px + 4, y + ruck); ctx.rotate(0.5 * (zu > 0 && zu < 1 ? -1 : 0) + 0.12 * Math.sin(t * 4)); form(ctx, limb([[0, 0], [0, 66], [0, 150]], [12, 15, 26], 30), P.g3, sh(-28, 0, 8, 0, P.g0, 0.95), sh(28, 0, 0, 0, P.g5, 0.7)); form(ctx, circlePts(0, 146, 10, 20), P.g5); ctx.restore();
}

/** A wine glass whose bowl is broken off: middle of its foot, 1000 px = about 5 × its height */
export function weinglas(c) {
  const glas = '#9fdcee';
  form(c, (q) => q.ellipse(0, 0, 58, 15, 0, 0, 7), rgba(glas, 0.8), sh(-60, 0, 10, 0, '#ffffff', 0.9), sh(60, 6, 10, 0, '#2f6f9a', 0.7));
  form(c, limb([[0, -4], [0, -26], [0, -104]], [15, 5.5, 6], 30), rgba(glas, 0.9), sh(-8, 0, 1, 0, '#ffffff', 0.9), sh(8, 0, 1, 0, '#2f6f9a', 0.6));
  form(c, (q) => { q.moveTo(-60, -196); q.quadraticCurveTo(-58, -112, 0, -100); q.quadraticCurveTo(52, -110, 60, -168); q.lineTo(42, -150); q.lineTo(26, -184); q.lineTo(4, -148); q.lineTo(-18, -190); q.lineTo(-38, -162); q.closePath(); }, rgba(glas, 0.42), sh(-66, 0, -20, 0, '#ffffff', 0.95), sh(66, 0, 26, 0, '#2f6f9a', 0.75));
  form(c, limb([[-60, -196], [-38, -162], [-18, -190], [4, -148], [26, -184], [42, -150], [60, -168]].slice(0, 2), [2, 2], 4), '#ffffff');
  c.save(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3; c.lineJoin = 'round'; c.beginPath(); [[-60, -196], [-38, -162], [-18, -190], [4, -148], [26, -184], [42, -150], [60, -168]].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.restore();
}

// ── 6.20, 6.21: one pattern for the carpet and for the land ──
/** Projection of the unit square onto four corners [[x, y] at (0,0), (1,0), (1,1), (0,1)] */
export function ebene([A, Bx, C, D]) {
  const [dx1, dx2, dx3] = [Bx[0] - C[0], D[0] - C[0], A[0] - Bx[0] + C[0] - D[0]];
  const [dy1, dy2, dy3] = [Bx[1] - C[1], D[1] - C[1], A[1] - Bx[1] + C[1] - D[1]];
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / det; const h = (dx1 * dy3 - dx3 * dy1) / det;
  const [a, b, d, e] = [Bx[0] - A[0] + g * Bx[0], D[0] - A[0] + h * D[0], Bx[1] - A[1] + g * Bx[1], D[1] - A[1] + h * D[1]];
  return (u, v) => { const w = g * u + h * v + 1; return [(a * u + b * v + A[0]) / w, (d * u + e * v + A[1]) / w]; };
}
const ACKER = [['#8fb06a', '#fff0b0'], ['#e2b85a', '#fff3c4'], ['#6f9f7a', '#f4eab0'], ['#c98f5a', '#ffe2a8'], ['#a9c07a', '#fff6c8'], ['#7f7fb0', '#ffdcc0'], ['#d9a064', '#fff0c0'], ['#5f8f86', '#ffeab8']];
/** Fields. p = projection, cols × rows, seed. fine = with furrows and trees, kahl = numbers of fields that have furrows instead of their trees */
export function felder(ctx, p, { cols = 9, rows = 6, seed = 751, fine = 1, dim = 0, gleich = null, schnell = 0, kahl = seed === 751 ? [15, 25] : [] } = {}) { // 15 and 25: there the ground cracks in 6.21
  const random = prng(seed);
  // gleich [[x0, x1], u]: evenly spaced in the picture instead of on the ground, for land that runs away from us at an angle
  const such = (f, ziel) => { let [a, b] = [0, 1]; const up = f(1) > f(0); for (let i = 0; i < 24; i += 1) { const m = (a + b) / 2; if ((f(m) < ziel) === up) a = m; else b = m; } return (a + b) / 2; };
  const U = gleich ? (f) => such((u) => p(u, 0)[0], mix(gleich[0][0], gleich[0][1], f)) : (f) => f;
  const V = gleich ? (f) => such((v) => p(gleich[1], v)[1], mix(p(gleich[1], 0)[1], p(gleich[1], 1)[1], 1 - (1 - f) ** 1.6)) : (f) => f;
  const nodes = Array.from({ length: cols + 1 }, (_, i) => Array.from({ length: rows + 1 }, (_2, j) => [U((i + (i && i < cols ? (random() - 0.5) * 0.55 : 0)) / cols), V((j + (j && j < rows ? (random() - 0.5) * 0.5 : 0)) / rows)]));
  for (let j = 0; j < rows; j += 1) for (let i = 0; i < cols; i += 1) {
    const q = [nodes[i][j], nodes[i + 1][j], nodes[i + 1][j + 1], nodes[i][j + 1]];
    const kind = Math.floor(random() * ACKER.length); const dir = random() > 0.5; const wood = random();
    const baeume = wood > 0.3 ? [] : Array.from({ length: 9 }, () => [random(), random()]); const frei = wood > 0.3 || kahl.includes(j * cols + i); // drawn from the row for every field, also for one outside the picture: else the whole pattern changes when a field leaves it
    const pts = q.map(([u, v]) => p(u, v));
    const xs = pts.map((z) => z[0]); const ys = pts.map((z) => z[1]);
    if (Math.max(...xs) < -20 || Math.min(...xs) > W + 20 || Math.max(...ys) < -20 || Math.min(...ys) > H + 20) continue;
    const [col, lit] = ACKER[kind];
    form(ctx, pts, dim ? mixHex(col, '#2a2f6e', dim) : col, sh(Math.min(...xs), Math.min(...ys), mix(Math.min(...xs), Math.max(...xs), 0.75), mix(Math.min(...ys), Math.max(...ys), 0.75), lit, 0.5), sh(Math.max(...xs), Math.max(...ys), mix(Math.min(...xs), Math.max(...xs), 0.4), mix(Math.min(...ys), Math.max(...ys), 0.4), '#3a3a7a', 0.42));
    if (!fine) continue;
    const at = (a, b) => { const top = [mix(q[0][0], q[1][0], a), mix(q[0][1], q[1][1], a)]; const bot = [mix(q[3][0], q[2][0], a), mix(q[3][1], q[2][1], a)]; return p(mix(top[0], bot[0], b), mix(top[1], bot[1], b)); };
    if (frei) { ctx.strokeStyle = rgba('#3a3a6a', 0.22); ctx.lineWidth = 3; ctx.beginPath(); for (let k = 1; k < 8; k += 1) { ctx.moveTo(...(dir ? at(k / 8, 0.03) : at(0.03, k / 8))); ctx.lineTo(...(dir ? at(k / 8, 0.97) : at(0.97, k / 8))); } ctx.stroke(); }
    else for (const [a, b] of baeume) {
      const [x, y] = at(0.12 + 0.76 * a, 0.15 + 0.7 * b); const r = clamp((Math.max(...ys) - Math.min(...ys)) * 0.09, 4, 26);
      if (schnell) { // the same trees without grain, for the moment in which the whole land moves
        ctx.fillStyle = rgba('#2a2f5a', 0.4); ctx.beginPath(); ctx.ellipse(x + r * 0.8, y + r * 0.5, r * 1.3, r * 0.4, 0, 0, 7); ctx.fill();
        const g = ctx.createRadialGradient(x - r * 0.4, y - r * 0.5, 0, x - r * 0.4, y - r * 0.5, r * 1.2); g.addColorStop(0, '#cfd09c'); g.addColorStop(0.5, '#86a07a'); g.addColorStop(1, '#3f6f58');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
        continue;
      }
      form(ctx, (z) => z.ellipse(x + r * 0.8, y + r * 0.5, r * 1.3, r * 0.4, 0, 0, 7), rgba('#2a2f5a', 0.4));
      form(ctx, circlePts(x, y, r, 20), '#3f6f58', orb(x - r * 0.4, y - r * 0.5, r * 1.2, '#fff0b0', 0.75));
    }
  }
}
/** Somebody kneels, seen from the side, faces right: x, y = ground under the knees, h = height of a grown-up */
export function kniet(ctx, x, y, h, look, { t = 0, flip = false, arbeit = 1, hair = '#2a1622' } = {}) {
  const [coat, lit, dark] = look.coat; const [skin, skinLit] = look.skin;
  scaled(ctx, x, y, h / 1000, (c) => {
    if (flip) c.scale(-1, 1);
    const w = arbeit * 16 * Math.sin(t * 7);
    form(c, (q) => blob(q, [[-250, -10], [120, -14], [500, 60], [300, 110], [-200, 60]]), rgba('#1b1f4a', 0.45));
    form(c, limb([[-40, -170], [120, -40], [-210, -20]], [70, 60, 40], 40), '#26305e');
    form(c, limb([[20, -470], [190, -330], [300 + w, -90]], [44, 38, 28], 30), dark);
    form(c, circlePts(306 + w, -74, 30, 20), skin);
    form(c, (q) => blob(q, [[-130, -60], [-160, -240], [-70, -470], [60, -560], [150, -500], [130, -330], [90, -120], [20, -50]]), coat, sh(-170, -300, 10, -260, lit, 0.85), sh(170, 0, 40, -160, dark, 0.7));
    form(c, limb([[60, -490], [170, -300], [250 + w * 0.6, -110]], [50, 42, 30], 30), coat, sh(20, -500, 160, -380, lit, 0.6));
    form(c, circlePts(262 + w * 0.6, -92, 32, 20), skin, sh(230, 0, 270, 0, skinLit, 0.7));
    form(c, circlePts(166, -610, 84, 40), skin, sh(90, -640, 190, -600, skinLit, 0.5));
    form(c, (q) => blob(q, [[90, -560], [78, -650], [130, -710], [210, -706], [236, -650], [180, -640], [140, -590], [120, -540]]), hair, sh(70, -700, 150, -640, lit, 0.45));
  });
}
