// Dinge der Station 6 „Sie wussten es“ (scenes/s6.mjs): Taschenlampe im Staub, Bücherwand, Akten mit Schleife, Mikrofon, Rolltor, die Halle in Detroit, Laternen aus Pappe, Papiersturm, Fäden, Regal …
// Farbwelt: Ocker (Licht, Pappe, Staub) gegen Schiefer (Welt, Stein, Nacht).
import {
  art, blob, circlePts, clamp, form, H, halo, lin, memo, mix, mixHex, orb, plate, prng, resample, rgba, s2, scaled, sh, type, W,
} from '../../../../bausatz/index.mjs';
import { schachtel, strich, zipfel } from './f131_teile.mjs';
import { RAD, rect } from './hook_teile.mjs';

export const SCH = { tief: '#0a0f17', nacht: '#121a26', dunkel: '#1f2c3b', grund: '#36485a', hell: '#66808f', licht: '#a8bfca' };
export const OCK = { tief: '#1f130b', dunkel: '#56351a', grund: '#a86f28', hell: '#dca347', licht: '#ffe0a0' };
export const PAP = { grund: '#e0d0ac', hell: '#fff4d8', dunkel: '#8f7a62', tief: '#5a4a48', tinte: '#2a2230' };

/** Lichtabfall um einen Punkt, 1 in der Mitte */
export const fall = (x, y, cx, cy, r, flach = 1, hart = 1.6) => Math.exp(-((Math.hypot(x - cx, (y - cy) / flach) / r) ** hart));
/** Fläche als fertiges Bild an der Stelle (x, y) */
export const flaeche = (ctx, key, x, y, w, h, wert, stops, options) => ctx.drawImage(memo(`s6 flaeche ${key}`, () => plate(w, h, (px, py) => wert(px + x, py + y), stops, { grain: 0.34, ...options })), x, y);
export const NACHT_OCKER = [[0, SCH.tief], [0.22, SCH.nacht], [0.45, '#3b352f'], [0.7, '#8a6030'], [0.9, '#d29a45'], [1, '#f4cf80']];
export const NACHT_SCHIEFER = [[0, SCH.tief], [0.3, SCH.nacht], [0.6, SCH.dunkel], [0.85, SCH.grund], [1, SCH.hell]];

// ══ Licht im Staub ══
/** Taschenlampenstrahl von [x, y] (halbe Breite r0) zu a und b, mit treibendem Staub nur im Strahl */
export function strahl(ctx, [x, y], r0, a, b, { t = 0, kraft = 0.8, farbe = '#ffcf7e', staub = 26, seed = 1, weit = 1.05 } = {}) {
  if (kraft <= 0.01) return;
  const [mx, my] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const l = Math.hypot(mx - x, my - y) || 1;
  const [nx, ny] = [-(my - y) / l, (mx - x) / l];
  const side = (a[0] - x) * nx + (a[1] - y) * ny > 0 ? 1 : -1;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  form(ctx, [[x + side * nx * r0, y + side * ny * r0], a, b, [x - side * nx * r0, y - side * ny * r0]], rgba(farbe, 0.09 * kraft), sh(x, y, mix(x, mx, weit), mix(y, my, weit), farbe, 0.5 * kraft, 1.1));
  const random = prng(seed * 77 + 5);
  for (let i = 0; i < staub; i++) {
    const [p, q, r, v] = [random(), random(), 1.2 + 2.6 * random() ** 2, 0.02 + 0.04 * random()];
    const u = (p + t * v) % 1;
    const across = 0.08 + 0.84 * q + 0.04 * Math.sin(t * 0.8 + i);
    const [ax, ay] = [mix(x, a[0], u), mix(y, a[1], u)];
    const [bx, by] = [mix(x, b[0], u), mix(y, b[1], u)];
    ctx.fillStyle = rgba('#fff0c4', 0.75 * kraft * Math.sin(Math.PI * u) * (0.6 + 0.4 * Math.sin(t * 1.3 + i * 2)));
    ctx.beginPath(); ctx.arc(mix(ax, bx, across), mix(ay, by, across), r, 0, 7); ctx.fill();
  }
  ctx.restore();
}
/** Stabtaschenlampe: x, y = Mitte des Griffs, l = Länge, Winkel in Grad (0 = leuchtet nach rechts) */
export function lampe6(ctx, x, y, l, winkel) {
  scaled(ctx, x, y, l / 1000, (c) => {
    form(c, (q) => q.roundRect(-500, -90, 720, 180, 50), '#2c3947', sh(0, -100, 0, 40, '#8ea4b2', 0.7));
    form(c, [[200, -90], [420, -170], [500, -170], [500, 170], [420, 170], [200, 90]], '#3d4d5d', sh(0, -170, 0, 60, '#b8c9d2', 0.8));
    form(c, (q) => q.ellipse(500, 0, 40, 165, 0, 0, 7), '#fff3c8');
  }, winkel * RAD);
}

// ══ Bücherwand (6.03) ══
/** Regalwand voller Bücher, w × h, Fächer fh hoch. Einmal malen */
export function buecherwand(c, w, h, fh, seed = 3) {
  const random = prng(seed);
  form(c, rect(0, 0, w, h), '#151a24');
  const TON = [['#3b4c5e', '#8fa7b4', '#18222f'], ['#7a4f22', '#dca75a', '#34200f'], ['#574a3c', '#b79c74', '#241c18'], ['#2b3a49', '#728c9b', '#111a25'], ['#94692e', '#efc578', '#432a12'], ['#4a3a4a', '#9a84a0', '#1f1826']];
  for (let y = h - fh; y > -fh; y -= fh) {
    for (let x = 6; x < w - 10;) {
      const bw = 26 + 44 * random() ** 1.4;
      const bh = fh * (0.62 + 0.26 * random());
      const [base, lit, dark] = TON[Math.floor(random() * TON.length)];
      const lean = random() > 0.93 ? 0.09 : 0;
      if (random() > 0.965) { x += bw * 1.6; continue; }
      c.save(); c.translate(x, y + fh - 26); c.rotate(-lean);
      form(c, rect(0, -bh, bw - 3, bh), base, sh(0, 0, bw * 0.8, 0, lit, 0.55), sh(bw, 0, bw * 0.4, 0, dark, 0.7), sh(0, -bh, 0, -bh * 0.55, dark, 0.7));
      if (random() > 0.35) for (const f of [0.18, 0.8]) form(c, rect(0, -bh * f, bw - 3, 5), rgba(lit, 0.7));
      if (random() > 0.6) form(c, rect(bw * 0.25, -bh * 0.66, bw * 0.45, bh * 0.2), rgba(PAP.grund, 0.55));
      c.restore();
      x += bw + lean * bh;
    }
    form(c, rect(0, y + fh - 26, w, 26), '#5a4028', sh(0, y + fh - 30, 0, y + fh - 8, '#c99a5c', 0.7), sh(0, y + fh + 4, 0, y + fh - 12, '#1c120d', 0.8));
    form(c, rect(0, y + fh, w, 34), null, sh(0, y + fh, 0, y + fh + 34, '#07090f', 0.8));
  }
}
/** Offenes Buch von der Seite gesehen, x, y = Rücken unten, w = Breite beider Seiten. blatt 0..1 = die Seite, die gerade umgeblättert wird */
export function buch(ctx, x, y, w, { blatt = 0, glanz = 1 } = {}) {
  scaled(ctx, x, y, w / 1000, (c) => {
    form(c, [[-520, -90], [0, 40], [520, -90], [520, -50], [0, 90], [-520, -50]], '#7a4f22', sh(0, -90, 0, 80, '#dca75a', 0.6));
    for (const s of [-1, 1]) form(c, (q) => { q.moveTo(0, 30); q.quadraticCurveTo(s * 240, -190, s * 500, -96); q.lineTo(s * 500, -300); q.quadraticCurveTo(s * 240, -390, 0, -170); q.closePath(); }, PAP.grund, sh(s * 60, -300, s * 460, -100, PAP.hell, 0.9 * glanz), sh(0, 0, s * 120, 0, PAP.dunkel, 0.7));
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) strich(c, [[s * 90, -120 - i * 0 + i * 30 - 60], [s * 250, -238 + i * 34], [s * 430, -238 + i * 34]], rgba(PAP.tinte, 0.4), 9);
    if (blatt > 0 && blatt < 1) { const a = Math.PI * blatt; const [px, py] = [Math.cos(a) * 480, -Math.sin(a) * 330]; form(c, (q) => { q.moveTo(0, 26); q.quadraticCurveTo(px * 0.4, py - 120, px, py - 96); q.lineTo(px, py - 296); q.quadraticCurveTo(px * 0.4, py - 330, 0, -170); q.closePath(); }, PAP.hell, sh(px, 0, 0, 0, PAP.dunkel, 0.45)); }
  });
}

// ══ Akten mit Schleife (6.07 bis 6.10) ══
export const AKTE = [320, 250];
/** Eine Mappe genau von oben, fertiges Bild 320 × 250. seite: 'vorn' (Schleife) | 'hinten' (Feld leer) | 'ja' | 'dunkel' */
export const akte = (seite, i = 0) => art(`s6 akte ${seite} ${seite === 'vorn' ? i % 3 : 0}`, AKTE[0] + 40, AKTE[1] + 40, (c) => {
  c.translate(20, 20);
  const [w, h] = AKTE;
  const dim = seite === 'dunkel';
  const [base, lit, dark] = dim ? ['#3a4654', '#5c6d7b', '#1b2430'] : seite === 'ja' ? ['#e3b45c', '#fff0b8', '#94611f'] : [['#b98d52', '#c1945a', '#ad8449'][i % 3], '#f2d39a', '#6b4526'];
  form(c, rect(10, 14, w, h), 'rgba(5,7,12,.5)');
  form(c, [[0, 14], [w * 0.52, 14], [w * 0.58, 0], [w * 0.9, 0], [w * 0.95, 14], [w, 14], [w, h], [0, h]], dark, sh(0, 0, w * 0.6, h * 0.5, base, 0.8));
  form(c, rect(5, 20, w - 12, h - 26), PAP.hell);
  form(c, rect(0, 26, w, h - 26), base, sh(0, 0, w * 0.7, h * 0.7, lit, seite === 'ja' ? 0.95 : 0.7), sh(w, h, w * 0.4, h * 0.45, dark, 0.7));
  if (seite === 'vorn') { schleife(c, w / 2, h / 2 + 12, 74); } else {
    type(c, 'POLICE CONTACT', w / 2, 72, { size: 28, font: 'sans', weight: 700, sp: 1.6, align: 'center', color: dim ? '#a9b8c4' : PAP.tinte });
    type(c, 'BEFORE?', w / 2, 106, { size: 28, font: 'sans', weight: 700, sp: 1.6, align: 'center', color: dim ? '#a9b8c4' : PAP.tinte });
    form(c, (q) => q.roundRect(62, 126, w - 124, 96, 8), dim ? '#222d39' : PAP.dunkel);
    form(c, (q) => q.roundRect(67, 131, w - 134, 86, 5), dim ? '#2c3946' : '#fff6dc', !dim && sh(60, 120, 200, 260, '#ffffff', 0.7));
    if (seite === 'ja') type(c, 'YES', w / 2, 205, { size: 86, align: 'center', color: PAP.tinte });
  }
}, 1.4);
/** Kleine Schleife aus hellem Band, quer über die Mappe */
export function schleife(c, x, y, r) {
  const [g, l, d] = ['#cfd9de', '#ffffff', '#6f8593'];
  form(c, rect(x - 900, y - r * 0.09, 1800, r * 0.18), null);
  strich(c, [[x - 156, y], [x + 156, y]], d, r * 0.2); strich(c, [[x - 156, y - 2], [x + 156, y - 2]], g, r * 0.15);
  for (const s of [-1, 1]) {
    form(c, (q) => blob(q, [[x, y, 1], [x + s * r * 0.5, y - r * 0.5], [x + s * r * 0.95, y - r * 0.28], [x + s * r * 0.8, y + r * 0.12], [x + s * r * 0.35, y + r * 0.14]]), g, sh(x + s * r, y - r * 0.5, x, y, l, 0.8), sh(x, y, x + s * r * 0.4, y - r * 0.1, d, 0.8));
    form(c, [[x, y], [x + s * r * 0.55, y + r * 0.7], [x + s * r * 0.36, y + r * 0.76], [x + s * r * 0.2, y + r * 0.62], [x - s * r * 0.04, y + r * 0.1]], g, sh(x, y, x + s * r * 0.4, y + r * 0.6, d, 0.6));
  }
  form(c, (q) => q.arc(x, y, r * 0.17, 0, 7), l, sh(x + r * 0.2, y + r * 0.2, x - r * 0.05, y, d, 0.8));
}

// ══ Mikrofon (6.14) ══
/** Riesiges Mikrofon, hängt mit dem Kopf nach unten: 0/0 = Mitte des Korbs, Einheiten: Korb 640 × 800. Einmal malen, 1100 × 1700, Mitte bei (550, 1180) */
export const mikro = () => art('s6 mikro', 1100, 1700, (c) => {
  c.translate(550, 1180);
  strich(c, [[0, -700], [0, -1200]], '#0d141d', 60); strich(c, [[-14, -700], [-14, -1200]], '#5d7484', 12);
  form(c, [[-150, -980], [150, -980], [240, -380], [-240, -380]], SCH.dunkel, sh(-220, 0, 40, 0, SCH.hell, 0.85), sh(240, 0, 60, 0, SCH.tief, 0.9), sh(180, 0, 120, 0, OCK.grund, 0.4));
  for (const y of [-900, -820]) form(c, rect(-170, y, 340, 16), SCH.tief);
  form(c, (q) => q.roundRect(-40, -760, 80, 170, 30), '#0b1119', sh(-40, 0, 40, 0, SCH.grund, 0.6)); form(c, (q) => q.roundRect(-24, -720, 48, 60, 20), SCH.licht);
  const korb = (q) => blob(q, [[-290, -330], [-330, -80], [-300, 190], [-170, 370], [0, 410], [170, 370], [300, 190], [330, -80], [290, -330], [0, -380]]);
  form(c, korb, '#2b3947', orb(-140, -40, 520, '#8fa6b3', 0.9), sh(340, 300, 60, 0, SCH.tief, 0.95));
  c.save(); c.beginPath(); korb(c); c.clip();
  for (let k = -14; k <= 14; k++) { // das Drahtgeflecht wölbt sich
    const bow = (s) => Array.from({ length: 26 }, (_, i) => { const v = -400 + i * 34; const r = Math.sqrt(Math.max(0, 1 - (v / 470) ** 2)); return [(k * 52 + s * v * 0.72) * mix(0.62, 1, r), v]; });
    for (const s of [-1, 1]) { strich(c, bow(s), 'rgba(8,12,18,.75)', 11); strich(c, bow(s).map(([x, y]) => [x - 3, y - 3]), 'rgba(178,200,210,.5)', 3.5); }
  }
  form(c, rect(-400, -420, 800, 900), null, sh(360, 200, -40, -20, SCH.tief, 0.85), orb(-190, -150, 260, '#dfeaf0', 0.35), sh(0, 440, 0, 250, OCK.hell, 0.6));
  c.restore();
  form(c, [[-318, -110], [318, -110], [326, -20], [-326, -20]], '#46596a', sh(-330, 0, 0, 0, SCH.licht, 0.9), sh(330, 0, 40, 0, SCH.tief, 0.9), sh(0, -10, 0, -50, SCH.tief, 0.5));
  form(c, [[-270, -400], [270, -400], [300, -310], [-300, -310]], '#3b4d5d', sh(-300, 0, 40, 0, SCH.licht, 0.8), sh(300, 0, 60, 0, SCH.tief, 0.9));
}, 1.25);

// ══ Rolltor (6.19) ══
/** Rolltor aus Lamellen, x, y, w, h. wort = alte Farbe darauf. Einmal malen */
export function rolltor(c, x, y, w, h, wort = null, hell = 1) {
  form(c, rect(x, y, w, h), '#2b3846');
  for (let py = y + h; py > y - 60; py -= 54) form(c, rect(x, py - 54, w, 54), '#39495a', sh(0, py - 56, 0, py - 26, '#8299a6', 0.65 * hell), sh(0, py + 2, 0, py - 22, SCH.tief, 0.9));
  const random = prng(19);
  for (let i = 0; i < 44; i++) { const [px, py, l] = [x + w * random(), y + h * random(), 30 + 160 * random() ** 2]; form(c, rect(px, py, 3 + 9 * random(), l), rgba('#9a5f2a', 0.1 + 0.28 * random())); }
  if (wort) {
    c.save();
    type(c, wort, x + w / 2, y + h * 0.62, { size: 318, font: 'sans', weight: 800, sp: 22, align: 'center', color: '#d8b87c', a: 0.86 });
    c.restore();
    for (let py = y + h; py > y - 60; py -= 54) form(c, rect(x, py - 9, w, 9), 'rgba(10,15,23,.62)');
    for (let i = 0; i < 260; i++) { const [px, py] = [x + w * (0.06 + 0.88 * random()), y + h * (0.24 + 0.42 * random())]; const r = 3 + 17 * random() ** 3; form(c, (q) => blob(q, circlePts(px, py, r, 7).map(([a, b]) => [a + r * 0.7 * (random() - 0.5), b + r * 0.7 * (random() - 0.5)])), random() > 0.4 ? '#34444f' : '#4d6070'); }
  }
  form(c, rect(x, y + h - 26, w, 30), '#0b1018', sh(0, y + h - 30, 0, y + h - 8, '#54697a', 0.7));
}

// ══ Tauben ══
/** Taube: x, y = Füße oder Körpermitte im Flug, s = Größe. flug: null = sitzt, sonst Flügelschlag (Radiant). nach −1 | 1 */
export function taube(ctx, x, y, s, { flug = null, nach = 1, nick = 0, hell = 0.6 } = {}) {
  scaled(ctx, x, y, s / 100, (c) => {
    const [g, l, d] = ['#5c7180', '#d6e2e6', '#26333f'];
    if (flug === null) {
      strich(c, [[-4, -2], [-4, -16]], '#a5623a', 4); strich(c, [[8, -2], [8, -16]], '#a5623a', 4);
      form(c, (q) => blob(q, [[-62, -18], [-30, -44], [6, -62], [30, -66], [36, -40], [22, -18], [-8, -10], [-36, -16]]), g, sh(40, -70, -30, -30, l, hell), sh(-60, 0, 0, -30, d, 0.8));
      form(c, (q) => blob(q, [[-66, -20], [-24, -44], [14, -40], [6, -20], [-24, -14]]), d, sh(10, -44, -40, -20, g, 0.9));
      form(c, (q) => q.arc(32 + nick * 6, -74 + Math.abs(nick) * 3, 15, 0, 7), '#3d5a5c', sh(50, -90, 24, -66, '#a9d0c2', 0.7)); form(c, [[44 + nick * 6, -76], [60 + nick * 6, -70], [44 + nick * 6, -68]], '#c98a4a');
    } else {
      const up = Math.sin(flug);
      const wing = (k, colour) => form(c, (q) => { q.moveTo(-14, -4); q.quadraticCurveTo(-10 * k, -70 * up, -34 * k, -112 * up); q.quadraticCurveTo(22 * k, -78 * up, 26, -2); q.closePath(); }, colour, sh(0, -110 * up, 0, 0, l, hell * 0.8));
      wing(1.5, d);
      form(c, (q) => blob(q, [[-70, 4], [-30, -12], [20, -16], [46, -12], [52, 0], [30, 14], [-20, 16]]), g, sh(0, -20, 0, 14, l, hell));
      form(c, [[-60, 0], [-104, -12], [-104, 14]], d);
      wing(0.6, g);
    }
  }, 0, nach < 0);
}

// ══ Schachteln (6.20 bis 6.28) ══
/** Schachtel als Laterne: die Vorderseite glüht, darin steht jemand aufrecht, von hinten. fertiges Bild 1100 × 760 Einheiten, Mitte unten (550, 700). fig(c) malt die Figur, Füße bei 0, 1000 hoch */
export const laterne6 = (key, fig, density) => art(`s6 laterne ${key} ${density}`, 1100, 760, (c) => {
  c.translate(550, 700);
  halo(c, 0, -300, 560, '#ffb95e', 0.5);
  form(c, rect(-500, -620, 1000, 620), '#c98836', orb(0, -300, 620, '#ffdf95', 1), sh(-520, 0, -300, 0, '#7d4a1c', 0.75), sh(520, 0, 300, 0, '#7d4a1c', 0.75), sh(0, 10, 0, -120, '#8f561f', 0.7));
  form(c, (q) => q.ellipse(0, -12, 190, 26, 0, 0, 7), 'rgba(70,34,12,.55)');
  scaled(c, 0, -16, 0.53, (q) => fig(q));
  form(c, [[-522, -634], [522, -634], [522, -524], [-522, -524]], '#8c5a2a', sh(0, -520, 0, -590, '#ffd98c', 0.85), sh(0, -640, 0, -600, '#4d2c14', 0.6));
  for (const x of [-500, 476]) form(c, rect(x, -524, 24, 524), '#7a4a20', sh(x + (x < 0 ? 30 : -6), 0, x + (x < 0 ? 0 : 24), 0, '#f2b866', 0.7));
}, density);
/** Schachtel genau von vorn mit Siegelstreifen: 0/0 = Mitte unten, 1000 breit. Fertiges Bild wie laterne6 */
export const siegelkarton = (density, text = '') => art(`s6 siegel ${text} ${density}`, 1100, 760, (c) => {
  schachtel(c, 550, 700, 1000, { etikett: null, tiefe: 0.02, dach: 0.02, l: 0.75, r: 0.1, ton: ['#d9ccb0', '#fff2d6', '#85807f', '#454552'] });
  c.translate(550, 700);
  // Etikett
  form(c, rect(-372, -318, 744, 236), 'rgba(40,34,44,.45)'); form(c, rect(-380, -326, 744, 236), '#f3e8cd', sh(-380, -320, 160, -160, '#fffbea', 0.85), sh(380, -80, 200, -200, '#c9b48c', 0.6));
  form(c, rect(-380, -326, 744, 34), SCH.grund);
  if (text) type(c, text, -8, -152, { size: 100, font: 'sans', weight: 800, sp: 4, align: 'center', color: '#1f2733' });
  // Siegel: der Kleber ist gelb geworden, der Streifen ist heil
  form(c, (q) => blob(q, [[-92, -650], [96, -652], [104, -560], [98, -450], [70, -396], [-60, -392], [-100, -470], [-104, -580]]), 'rgba(186,128,38,.55)');
  form(c, [[-70, -640], [72, -640], [70, -410], [58, -418], [44, -408], [30, -418], [14, -408], [0, -418], [-16, -408], [-30, -418], [-44, -408], [-58, -418], [-70, -410]], '#dcb565', sh(-70, -640, 60, -440, '#ffeab2', 0.85), sh(80, 0, 10, 0, '#a8732c', 0.7));
  form(c, rect(-70, -530, 142, 7), 'rgba(80,50,20,.55)');
  for (const y of [-596, -576]) form(c, rect(-46, y, 94, 7), 'rgba(60,40,30,.5)');
  strich(c, [[-46, -470], [-30, -492], [-20, -462], [-4, -490], [8, -464], [24, -482], [48, -470]], 'rgba(40,40,70,.75)', 6);
}, density);
export const kartonBild = (ctx, bild, x, y, w, a = 1) => { if (a <= 0.004) return; ctx.save(); ctx.globalAlpha *= a; ctx.imageSmoothingQuality = 'medium'; ctx.drawImage(bild, x - 0.55 * w, y - 0.7 * w, 1.1 * w, 0.76 * w); ctx.restore(); };

// ══ Papiersturm (6.26) ══
const formular = (k) => art(`s6 formular ${k}`, 240, 310, (c) => {
  form(c, rect(10, 10, 220, 290), ['#e6d6b2', '#d9c9a8', '#cfd6d6'][k], sh(0, 0, 200, 220, '#fffaf0', 0.8), sh(240, 310, 120, 160, '#8d7a66', 0.6));
  form(c, rect(28, 30, 120, 16), rgba(PAP.tinte, 0.75));
  for (let i = 0; i < 9; i++) form(c, rect(28, 66 + i * 22, i % 3 === 2 ? 96 : 184, 6), rgba(PAP.tinte, 0.38));
  form(c, rect(150, 254, 56, 26), rgba(OCK.grund, 0.6));
}, 1.3);
/** Blätter fliegen vom Fluchtpunkt [vx, vy] auf uns zu. n Blätter, tempo in Durchläufen je Sekunde. tief: [von, bis] = nur dieser Teil des Weges (hinter oder vor den Leuten) */
export function papiersturm(ctx, t, [vx, vy], { n = 80, tempo = 0.42, tief = [0, 1], seed = 5, a = 1, gross = 1 } = {}) {
  const random = prng(seed);
  for (let i = 0; i < n; i++) {
    const [phase, angle, reach, spin, k, flat, w] = [random(), random() * 2 * Math.PI, 0.35 + 0.9 * random(), (random() - 0.5) * 5, Math.floor(random() * 3), random() * 6, 0.8 + 0.5 * random()];
    const u = (phase + t * tempo * w) % 1;
    if (u < tief[0] || u >= tief[1]) continue;
    const z = u ** 2.4;
    const x = vx + Math.cos(angle) * reach * 1700 * z - 90 * z + 40 * Math.sin(t * 2 + i) * u;
    const y = vy + Math.sin(angle) * reach * 1150 * z + 60 * u * Math.sin(t * 1.7 + i * 2);
    const size = mix(12, 300, z) * gross;
    if (x < -260 || x > W + 260 || y < -260 || y > H + 260) continue;
    const turn = Math.cos(t * 3.1 * w + flat);
    ctx.save();
    ctx.globalAlpha *= a * clamp(u * 7) * clamp((1 - u) * 5);
    ctx.translate(x, y); ctx.rotate(angle * 0.4 + t * spin * 0.5); ctx.transform(1, 0.24 * Math.sin(flat + t), 0, Math.sign(turn || 1) * Math.max(0.16, Math.abs(turn)), 0, 0);
    ctx.drawImage(formular(k), -size * 0.4, -size * 0.52, size * 0.8, size * 1.04);
    ctx.restore();
  }
}

// ══ Fäden (6.27, 6.28) ══
/** Faden aus Licht entlang fertiger Punkte, u = wie weit. helix > 0: am Anfang verdreht wie DNA, so viele px weit */
export function lichtfaden(ctx, line, u, w, { helix = 0, t = 0, seed = 0, farbe = ['#a86a24', '#ffd98a'] } = {}) {
  const n = Math.max(2, Math.round(clamp(u) * (line.length - 1)) + 1);
  if (u <= 0.01) return;
  const part = line.slice(0, n);
  strich(ctx, part, rgba(farbe[0], 0.5), w * 2.6);
  if (!helix) { strich(ctx, part, farbe[1], w); return; }
  let way = 0;
  const strands = [[], []];
  part.forEach(([x, y], i) => {
    const [px, py] = part[Math.max(0, i - 1)]; const [qx, qy] = part[Math.min(part.length - 1, i + 1)];
    const l = Math.hypot(qx - px, qy - py) || 1; if (i) way += Math.hypot(x - px, y - py);
    const amp = 13 * clamp(1 - way / helix) * clamp(way / 30);
    const s = Math.sin(way * 0.09 - t * 2.4 + seed);
    strands.forEach((strand, k) => strand.push([x - ((qy - py) / l) * amp * s * (k ? -1 : 1), y + ((qx - px) / l) * amp * s * (k ? -1 : 1)]));
  });
  for (let i = 3; i < part.length; i += 3) { const [a, b] = [strands[0][i], strands[1][i]]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 7) strich(ctx, [a, b], rgba(farbe[1], 0.55), w * 0.7); }
  strich(ctx, strands[0], farbe[1], w); strich(ctx, strands[1], '#fff3cc', w * 0.8);
}
/** Riegel an einem Knoten: zu 0..1 */
export function riegel(ctx, x, y, s, zu) {
  scaled(ctx, x, y, s / 100, (c) => {
    form(c, (q) => q.roundRect(-62, -30, 58, 60, 9), '#33465a', sh(-60, -30, 0, 30, '#a8bfca', 0.8));
    form(c, (q) => q.roundRect(16, -30, 46, 60, 9), '#33465a', sh(10, -30, 60, 30, '#a8bfca', 0.8));
    const x0 = mix(-84, -34, zu);
    form(c, (q) => q.roundRect(x0, -12, 84, 24, 11), OCK.hell, sh(0, -14, 0, 8, OCK.licht, 0.9)); form(c, (q) => q.arc(x0 + 20, -16, 10, 0, 7), OCK.licht);
  });
}

// ══ Stoffband (6.01, 6.03) ══
/** Goldenes Band durch Punkte mit wechselnder Breite */
export function goldband(ctx, points, widths, { t = 0 } = {}) {
  void t;
  const n = points.length;
  const edge = (side) => points.map(([x, y], i) => { const [a, b] = [points[Math.max(0, i - 1)], points[Math.min(n - 1, i + 1)]]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; const p = (i / (n - 1)) * (widths.length - 1); const k = Math.min(widths.length - 2, Math.floor(p)); const w = mix(widths[k], widths[k + 1], p - k) / 2; return [x - (side * w * (b[1] - a[1])) / l, y + (side * w * (b[0] - a[0])) / l]; });
  const [a, b] = [edge(1), edge(-1)];
  const m = Math.floor(n / 2);
  form(ctx, [...a, ...b.toReversed()], '#f0ab2b', sh(...b[m], ...points[m], '#ffe79b', 0.85), sh(...a[m], ...points[m], '#c27a1d', 0.85));
  strich(ctx, points.map(([x, y], i) => [mix(x, b[i][0], 0.4), mix(y, b[i][1], 0.4)]), 'rgba(122,72,20,.45)', Math.max(1.4, widths[0] * 0.05));
}
export { circlePts, H, lin, mixHex, resample, s2, W, zipfel };
