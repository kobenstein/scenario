// Bauteile von Station A (1.01 bis 1.38): vom Auftrag über den kühlen Raum bis zum Methan und zur Rampe. Alles reine Funktionen von t.
import {
  art, blob, canvas, clamp, dress, flatLook, form, H, halo, layer, limb, lin, LOOK, memo, mix, mixHex, orb, orbIn, osc, P, personF, personS, personT, plate, q4, rgba, s2, scaled, sh, soft, spline, stage, STRIDE, trace, type, W, words, xo,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { umschlag, umschlaege, UMSCHLAG } from './naht.mjs';
import { ki, topf } from './zeichen.mjs';
import { see } from './s1b_teile.mjs';
import { mitMaske } from './s5b_teile.mjs';
import { feld, flaeche, imBild, kasten, kreis, oval, rund, strich, stufe, wuerfel } from './s4b_teile.mjs';

export { feld, imBild };
export const TAU = 2 * Math.PI;
/** 0..1 von a bis b, sanft an beiden Enden */
export const sanft = (t, a, b, e = s2) => e(lin(a, b, t));
/** Große Fläche mit einem Licht bei [x, y], weit = Reichweite in px. Reicht 290 px über den Schirm hinaus */
export const grund = (key, [lx, ly, weit], stops, { tief = 0.08, kraft = 0.85, flach = 0.72, extra = null, grain = 0.26 } = {}) => memo(`A grund ${key}`, () => plate(2500, 1500, (x, y) => clamp(tief + kraft * Math.exp(-((Math.hypot((x - 290 - lx) / weit, (y - 210 - ly) / (weit * flach)) * 1.05) ** 2)) + (extra ? extra(x - 290, y - 210) : 0)), stops, { grain, seed: 500 + key.length * 7 }));
export const legt = (c, p) => c.drawImage(p, -290, -210);
const NACHT = [[0, '#0a1039'], [0.25, '#17215c'], [0.55, '#304294'], [0.8, '#6072bc'], [1, '#a2aedf']];
const LEUTE = [dress('indigo', 'deep'), dress('slate', 'light', { hair: '#2a1a24' }), dress(['#1f5a66', '#ffdf9c', '#0d2f40'], 'tan'), dress(['#5a3f78', '#ffd67a', '#2a1c4a'], 'brown'), dress('slate', 'brown'), dress('indigo', 'tan', { hair: '#5a3a2a' })];
const HAARE = ['bun', 'short', 'curl', 'bob', 'short', 'bob'];
/** Langer weicher Schatten am Boden, vom Fuß [x, y] weg in Richtung (dx, dy) */
const schatten = (c, x, y, breit, dx, dy, a = 0.5, farbe = '#060a2a') => form(c, [[x - breit / 2, y], [x + breit / 2, y], [x + breit * 0.75 + dx, y + dy], [x - breit * 0.75 + dx, y + dy]], null, sh(x, y, x + dx * 1.02, y + dy * 1.02 + 0.1, farbe, a));

// ════ 1.01 · drei gleiche Umschläge, drei Empfänger ════
const WER = ['claude', 'gemini', 'astra'];
const NAME = { claude: 'CLAUDE', gemini: 'GEMINI', astra: 'GPT ASTRA' };
/** kommt 0..1 = die drei steigen von unten herauf und nehmen ihre Umschläge, hell 0..1 = die Siegel leuchten gleichzeitig auf, mitPost: false = ohne Umschläge */
export const POST = { x: [360, 960, 1560], y: 668, g: 0.66, fuss: 1030, h: 800 };
export const postOrt = (i, kommt) => { const u = sanft(kommt, 0.05 * i, 0.88 + 0.06 * i, q4); return [mix(UMSCHLAG.x[i], POST.x[i], u), mix(UMSCHLAG.y, POST.y, u) - 40 * Math.sin(Math.PI * u), mix(1, POST.g, u), u]; };
export function post(ctx, t, { kommt = 0, hell = 0, mitPost = true, sinkt = 0 } = {}) {
  umschlaege(ctx, t, { da: () => 0 });
  for (const i of [0, 2, 1]) {
    const [x, y, g, u] = postOrt(i, kommt);
    const brief = (c) => {
      if (!mitPost) return;
      halo(c, x, y, 380, P.g2, 0.5 * hell);
      umschlag(c, x, y, { dreh: (i - 1) * 0.012 * (1 - u) + 0.02 * Math.sin(t * 2 + i) * u, groesse: g, schein: 0.85 + osc(t, 0.1, i) + 1.6 * hell });
    };
    if (u <= 0) { brief(ctx); continue; }
    const steigt = s2(lin(0, 0.95, u));
    const fuss = POST.fuss + 940 * (1 - steigt) + 900 * sinkt;
    halo(ctx, x, fuss - 640, 520, ['#e08a5c', '#6fa4ff', '#cfe0ff'][i], 0.34 * steigt * (1 - sinkt));
    const lage = ctx.getTransform();
    ki(ctx, WER[i], x, fuss, POST.h, { t: t + i, arms: 'carry', loadW: 440, hold: 1, nod: -0.5 * hell, turn: 0.3 * Math.sin(t * 1.1 + i * 2), load: (c) => { c.save(); c.setTransform(lage); brief(c); c.restore(); } });
    type(ctx, NAME[WER[i]], x, fuss - POST.h - 26, { size: 36, font: 'sans', weight: 700, sp: 8, align: 'center', color: P.cream, a: lin(0.75, 1, u) * (1 - lin(0, 0.3, sinkt)) });
  }
}
const viereck = ([x, y, w, h]) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
/** 1.01 → 1.02: der linke Umschlag wird der Riegel, der rechte klappt zum Dach auf, der mittlere wird der Stein mit YOUR JOB: */
export const postwird = (cam) => ({
  k: 'fn', lead: 0.35, dur: 1.15,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    post(ctx, t, { kommt: 1, mitPost: u < 0.16, sinkt: s2(lin(0, 0.6, u)) });
    ctx.save(); ctx.globalAlpha *= s2(lin(0.3, 0.7, u)); after(ctx); ctx.restore();
    const C = cam(t);
    const auf = (p) => p.map(([x, y]) => imBild(C, 1, x, y).slice(0, 2));
    const { x, w, y, h } = RIEGEL;
    const z = DACH.oben - 190;
    const ziele = [
      auf(viereck([x, y[1], w, 450])), auf(viereck([x + 150, y[0], w - 300, h[0] - 5])),
      auf([[DACH.x - DACH.wo / 2, z], [DACH.x + DACH.wo / 2, z], [DACH.x + DACH.wu / 2, z + 256], [DACH.x - DACH.wu / 2, z + 256]]),
    ];
    const da = 1 - s2(lin(0.8, 1, u));
    for (const i of [0, 2, 1]) {
      const q = q4(lin(0.04 * i, 0.82 + 0.04 * i, u));
      const [px, py, g] = postOrt(i, 1);
      const bw = UMSCHLAG.w * g; const bh = UMSCHLAG.h * g;
      const von = viereck([px - bw / 2, py - bh / 2, bw, bh]);
      const p = von.map(([ax, ay], k) => [mix(ax, ziele[i][k][0], q), mix(ay, ziele[i][k][1], q) - 60 * Math.sin(Math.PI * q)]);
      ctx.save(); ctx.globalAlpha *= da * lin(0.06, 0.16, u);
      const farbe = stufe('#e6dabd', i === 2 ? '#3a4b9c' : '#1b2360', lin(0.2, 0.9, q));
      form(ctx, p, farbe, sh(p[0][0], p[0][1], p[0][0] + 160, p[0][1] + 160, stufe('#fffaf0', '#d98a45', lin(0.2, 0.9, q)), 0.6), sh(p[2][0], p[2][1], p[2][0] - 160, p[2][1] - 160, stufe('#a08f78', '#0b1138', lin(0.2, 0.9, q)), 0.7));
      const m = [(p[0][0] + p[1][0]) / 2, mix(p[0][1], p[2][1], 0.58 * (1 - q))]; // die Klappe schließt sich in die Kante
      if (q < 0.9) form(ctx, [p[0], p[1], m], rgba('#fff6e0', 0.75 * (1 - lin(0.3, 0.9, q))));
      if (u < 0.36) { ctx.globalAlpha = 1; ctx.save(); ctx.globalAlpha *= lin(0, 0.14, u) * (1 - s2(lin(0.14, 0.36, u))); umschlag(ctx, px, p[0][1] + bh / 2, { groesse: g, schein: 0.85 + osc(t, 0.1, i), dreh: 0.02 * Math.sin(t * 2 + i) * (1 - lin(0.1, 0.3, u)) }); ctx.restore(); }
      ctx.restore();
    }
    if (u > 0.78) { ctx.save(); ctx.globalAlpha *= s2(lin(0.78, 1, u)); after(ctx); ctx.restore(); }
  },
});

// ════ 1.02 bis 1.04 · der Auftrag als Bauwerk: links ein Riegel vor der Glut, rechts ein Dach ════
export const RIEGEL = { x: 96, w: 770, y: [262, 350, 500, 650], h: [84, 146, 146, 150], boden: 800 };
export const DACH = { x: 1440, oben: 292, traufe: 548, wo: 610, wu: 850, boden: 800 };
/** Das Dach als Trapez, von vorn gesehen. x = Mitte, y = Oberkante, k = Vergrößerung. ziegel 0..1 = es ist ein echtes Dach */
export function dach(c, x, y, k, { ziegel = 0, warm = 1 } = {}) {
  const { oben, traufe, wo, wu } = DACH;
  const h = traufe - oben;
  scaled(c, x, y, k, (q) => {
    const p = [[-wo / 2, 0], [wo / 2, 0], [wu / 2, h], [-wu / 2, h]];
    form(q, p, '#3a4b9c', sh(-wu / 2, h, -40, 0, stufe('#8b8ed0', '#e0a070', warm), 0.75), sh(wu / 2, h, 60, 0, '#17205c', 0.85));
    q.save(); // Reihen aus Ziegeln
    q.beginPath(); trace(q, p); q.clip();
    q.globalAlpha *= 0.22 + 0.5 * ziegel;
    q.strokeStyle = '#141b50'; q.lineWidth = 2.4;
    for (let r = 0; r < 8; r++) {
      const yy = (h * (r + 1)) / 8;
      q.beginPath();
      const s = 34 + r * 1.6;
      for (let i = -14; i < 14; i++) { const x0 = (i + (r % 2) / 2) * s; q.moveTo(x0, yy - h / 8); q.lineTo(x0, yy - 8); q.quadraticCurveTo(x0 + s / 2, yy + 8, x0 + s, yy - 8); }
      q.stroke();
    }
    q.restore();
    form(q, kasten(-wo / 2 - 14, -12, wo + 28, 20), '#5767ba', sh(-wo / 2, -12, 0, 8, '#ffd9a4', 0.7 * warm), sh(0, 10, 0, -6, '#1c2666', 0.7));
    form(q, kasten(-wu / 2 - 12, h - 4, wu + 24, 20), '#2b3885', sh(-wu / 2, h, 40, h, '#f0b478', 0.6 * warm));
  });
}
/** Freie Wand mit durchleuchteten Buchstaben, dahinter die Glut */
function riegel(c, t, { wort, heiss = 1, schub = 0, an2 = 1 }) {
  const { x, w, y, h } = RIEGEL;
  const zeilen = ['YOUR JOB:', 'STOP THE PLANET', 'FROM GETTING', 'ANY HOTTER'];
  const stein = (i) => art(`A riegel ${i}`, w + 40, h[i] + 40, (q) => {
    q.translate(20, 20);
    const l = i === 0 ? 150 : 0;
    form(q, (z) => z.roundRect(l, 0, w - 2 * l, h[i] - 5, 7), '#1b2360', sh(w / 2, 0, w / 2, 26, '#ffb765', 0.9), sh(w, 0, w - 150, 0, '#4e5cb0', 0.6), sh(0, h[i], 0, h[i] - 60, '#0b1138', 0.8), sh(0, 0, 40, 0, '#d98a45', 0.7));
  }, 1.5);
  for (let i = 3; i >= 0; i--) {
    const dx = -schub * (6 + 3 * i);
    c.drawImage(stein(i), x - 20 + dx, y[i] - 20, w + 40, h[i] + 40);
    const an = wort[i];
    if (an <= 0) continue;
    const size = i === 0 ? 62 : 110;
    const mx = x + w / 2 + dx;
    const basis = y[i] + (i === 0 ? 63 : 110);
    halo(c, mx, y[i] + h[i] / 2, 400, P.amber, 0.34 * an * heiss, { flat: 0.32 });
    c.save();
    c.globalAlpha *= an2; c.beginPath(); c.rect(x, y[i] - 6, w * an, h[i] + 10); c.clip(); // die Glut brennt sich von links durch
    type(c, zeilen[i], mx, basis + 3, { size, align: 'center', color: '#b8662c' });
    type(c, zeilen[i], mx, basis, { size, align: 'center', color: stufe('#ffcf85', P.g0, heiss) });
    c.restore();
  }
}
/**
 * wort [4] 0..1 = die vier Zeilen des Riegels, dachDa 0..1 = das Dach senkt sich, liste [zeile1, zeile2, zeile3] = spoken-Listen auf dem Dach,
 * lauf 0..1 = die Leute rennen zum Riegel, schub = sie stemmen, kis [claude, astra] 0..1 = die beiden treten vor
 */
export function auftrag(ctx, t, cam, { wort = [1, 1, 1, 1], dachDa = 1, liste = null, lauf = 0, stemmt = 0, kis = [0, 0], ohneDach = false, schrift = 1, wortLicht = 1 } = {}) {
  layer(ctx, cam, 0.4, (c) => {
    legt(c, grund('auftrag', [330, 420, 1000], [[0, '#0c123f'], [0.22, '#2a2766'], [0.45, '#7a4468'], [0.68, '#d17a45'], [0.88, '#ffbe6b'], [1, '#ffe9b4']], { kraft: 0.98, tief: 0.1 }));
    const atem = 1 + 0.03 * Math.sin(t * 2.2);
    halo(c, 430, 470, 640 * atem, P.amber, 0.75);
    halo(c, 430, 500, 330 * atem, P.g0, 0.6);
  });
  layer(ctx, cam, 1, (c) => {
    c.drawImage(memo('A auftrag boden', () => plate(3200, 620, (x, y) => clamp(0.1 + 0.5 * Math.exp(-(((x - 1050) / 420) ** 2) - ((y - 20) / 300) ** 2) + 0.42 * Math.exp(-(((x - 1920) / 420) ** 2) - ((y - 40) / 130) ** 2)), [[0, '#0b1138'], [0.3, '#1d2766'], [0.6, '#5a4a86'], [1, '#e8a868']], { grain: 0.28, seed: 502 })), -480, RIEGEL.boden);
    riegel(c, t, { wort, schub: stemmt, an2: wortLicht, heiss: 0.4 + 0.6 * wortLicht });
    // das Dach und die, die darunter stehen
    const { x, oben, traufe, wu, boden } = DACH;
    const hub = -190 * (1 - dachDa) ** 1;
    form(c, kasten(x - wu / 2 + 30, traufe, wu - 60, boden - traufe), rgba('#0c1240', 0.62 * dachDa));
    halo(c, x, traufe + 70, 380, '#9ec4ff', 0.62 * dachDa);
    for (const px of [x - wu / 2 + 46, x + wu / 2 - 46]) form(c, kasten(px - 13, traufe + hub, 26, boden - traufe - hub), '#39489a', sh(px - 14, 0, px + 6, 0, '#f0b478', 0.75), sh(px + 14, 0, px, 0, '#141b50', 0.8));
    const LAEUFER = [[1560, 640, LOOK.yellow, 'short', 226], [1330, 300, LEUTE[1], 'short', 216], [1250, 210, LEUTE[2], 'curl', 210], [1650, 770, LEUTE[3], 'bob', 220], [1440, 470, LEUTE[0], 'bun', 214]];
    const bleiben = [[1500, LEUTE[5], 'bob', 204], [1385, LEUTE[4], 'short', 146], [1180, LEUTE[0], 'bun', 208]];
    for (const [bx, look, hair, h] of bleiben) personF(c, bx, boden + 14, h, { t: t + bx, look, hair, l: 0.9, r: 0.3, turn: -0.3 });
    for (const [i, [von, bis, look, hair, h]] of LAEUFER.entries()) {
      const u = sanft(lauf, 0.03 * i, 0.72 + 0.05 * i, (v) => 0.55 * v + 0.45 * s2(v));
      const px = mix(von, bis, u);
      const py = boden + 18 + 12 * (i % 3);
      const da = lin(0.76 + 0.05 * i, 0.94 + 0.012 * i, lauf);
      if (lauf <= 0) { personF(c, px, py, h, { t: t + i, look, hair, l: 1, r: 0.3, turn: -0.5 }); continue; }
      schatten(c, px, py - 3, 46, 130, 60, 0.6);
      if (da <= 0) {
        const dreh = lin(0, 0.05, u);
        if (dreh < 1 && u < 0.06) personT(c, px, py, h, { t: t + i, look, hair, side: -1, u: 1 - dreh, l: 1, r: 0.3 });
        else personS(c, px, py, h, { t, look, hair, flip: true, ph: (von - px) / (STRIDE * 1.25 * h), amp: Math.min(1, 12 * u, 10 * (1 - u) + 0.05), lean: -0.7, l: 0.4, r: 1, front: 0.6 });
      } else if (da < 1) personT(c, px, py, h, { t: t + i, look, hair, side: -1, u: da, back: 1, l: 1, r: 0.4 });
      else personF(c, px, py, h, { t: t + i, look, hair, back: 1, arms: 'carry', hold: sanft(lauf, 0.95, 1), lean: 5 * Math.sin(t * 5 + i) * stemmt, l: 1, r: 0.4 });
    }
    if (!ohneDach) dach(c, x, oben + hub, 1);
    if (liste && schrift > 0 && !ohneDach) {
      c.save(); c.globalAlpha *= schrift;
      words(c, t, liste[0], x, oben + 98, { size: 78, align: 'center', color: P.cream });
      words(c, t, liste[1], x, oben + 164, { size: 50, align: 'center', color: '#dfe4ff' });
      words(c, t, liste[2], x, oben + 226, { size: 56, align: 'center', color: P.g1 });
      c.restore();
    }
    for (const [i, wer] of ['claude', 'astra'].entries()) {
      if (kis[i] <= 0) continue;
      const u = kis[i];
      const px = i ? mix(2420, 1946, s2(u)) : mix(760, 946, s2(u));
      const h = mix(330, 402, u);
      if (!i && u < 0.4) { c.save(); c.beginPath(); c.rect(RIEGEL.x + RIEGEL.w, 0, 2000, 1100); c.clip(); }
      schatten(c, px, boden + 48, 70, 90, 70, 0.6);
      ki(c, wer, px, boden + mix(20, 54, u), h, { t, ph: u * 1.5, amp: Math.sin(Math.PI * clamp(u)), turn: i ? -0.55 : 0.55, arms: u >= 0.99 ? 'hold' : 'down', raise: 0.2 * lin(0.99, 1, u), flip: i === 1 });
      type(c, NAME[wer], px, boden + 54 - h - 14, { size: 28, font: 'sans', weight: 700, sp: 6, align: 'center', color: i ? P.cream : '#1a1c50', a: lin(0.75, 1, u) });
      if (!i && u < 0.4) c.restore();
    }
  });
}

// ════ 1.05 · dasselbe Dach, echt: dein Schlafzimmer von außen ════
export const HAUS = { x: 960, dach: 40, k: 1.72, wand: 478 };
/** Du liegst wach auf dem Bett, Kopf links. Einheit: Breite des Betts = 1000, Ursprung Mitte der Matratzenoberkante */
function wach(c, t) {
  form(c, rund(-520, 0, 1040, 74, 18), '#8f97d6', sh(500, -10, 100, 40, '#ffcf92', 0.75), sh(-520, 80, -300, 10, '#3a3f8c', 0.8));
  form(c, kasten(-540, 62, 1080, 46), '#2b2a63');
  form(c, (q) => blob(q, [[-480, 8], [-470, -52], [-380, -66], [-290, -44], [-280, 6]]), '#c9cdf2', sh(-300, -70, -400, 0, '#fff0d4', 0.8), sh(-480, 20, -420, -30, '#5a5fae', 0.7));
  const atem = 5 * Math.sin(t * 1.7);
  form(c, limb([[60, -40], [230, -96], [330, -26]], [46, 38, 26]), '#1b2454', sh(230, -140, 240, -60, '#6f86d8', 0.6)); // hinteres Bein angezogen
  form(c, limb([[50, -30], [240, -36], [430, -22]], [48, 36, 24]), '#232f6c', sh(240, -80, 240, -20, '#8a9ce4', 0.6));
  form(c, oval(446, -34, 20, 32), '#c98f69', sh(470, -60, 440, -20, '#ffd3a2', 0.8));
  form(c, (q) => blob(q, [[-250, -4], [-260, -70], [-190, -98 - atem], [-60, -96 - atem], [80, -78], [104, -20], [60, 0]]), '#eca426', sh(60, -130, -40, -20, '#ffe89c', 0.85), sh(-270, 10, -180, -40, '#874713', 0.8));
  form(c, limb([[-250, -58], [-310, -62]], [22, 24]), '#b67d57'); // Hals
  form(c, oval(-352, -82, 54, 47, -0.2), '#c98f69', sh(-310, -130, -350, -70, '#ffd3a2', 0.8), sh(-400, -40, -360, -80, '#74483a', 0.6));
  form(c, (q) => blob(q, [[-352, -132], [-404, -118], [-418, -78], [-404, -42], [-372, -46], [-376, -92], [-332, -118]]), '#0c1132'); // Haar
  // der Arm auf der Stirn
  form(c, limb([[-190, -70], [-216, -150], [-296, -140]], [30, 25, 20]), '#eca426', sh(-200, -190, -230, -130, '#ffe89c', 0.8), sh(-190, -60, -210, -120, '#874713', 0.6));
  form(c, oval(-322, -132, 27, 16, 0.35), '#d9a077');
}
/** Regen vor allem, schräg. a 0..1 */
export function regen(c, t, a, { n = 110, von = 0, bis = H, schraeg = 0.16 } = {}) { if (a <= 0) return; for (let i = 0; i < n; i++) { const v = (t * (1.7 + 0.5 * ((i * 7) % 5) / 5) + i * 0.137) % 1; const x = ((i * 211.7) % 2300) - 60 - 320 * v; const y = mix(von - 90, bis, v); if (i / n < a) strich(c, [[x, y], [x - 74 * schraeg, y + 74]], rgba('#d9e6ff', 0.42), 3); } }
const wolke = (c, x, y, k, farbe, hell) => form(c, (q) => blob(q, [[x - 300 * k, y + 40 * k], [x - 250 * k, y - 50 * k], [x - 120 * k, y - 70 * k], [x - 40 * k, y - 140 * k], [x + 110 * k, y - 110 * k], [x + 190 * k, y - 40 * k], [x + 320 * k, y - 20 * k], [x + 330 * k, y + 60 * k], [x, y + 86 * k]]), farbe, sh(x, y - 170 * k, x - 20 * k, y + 20 * k, hell, 0.7));
export const NACHTTISCH = [1262, 742, 150, 84.4];
export function haus(ctx, t, cam, { heiss = 1, summt = 0, ohneDach = false } = {}) {
  layer(ctx, cam, 0.5, (c) => {
    legt(c, grund('haus himmel', [1500, 300, 900], [[0, '#0d1442'], [0.3, '#1c2a68'], [0.6, '#33488c'], [0.85, '#5f7cb8'], [1, '#93add8']], { kraft: 0.7, tief: 0.14 }));
    for (const [x, y, k, f, h] of [[1640, 150, 1.15, '#1a2560', '#6f88c4'], [260, 210, 1.2, '#1a2560', '#5b74b4'], [1820, 330, 0.9, '#22306e', '#7f98cc'], [60, 420, 0.8, '#22306e', '#6680bc']]) wolke(c, x - 26 * heiss * k + 8 * Math.sin(t * 0.4 + x), y, k, f, h);
  });
  layer(ctx, cam, 1, (c) => {
    const { x, wand } = HAUS;
    c.drawImage(memo('A hauswand', () => plate(1420, 760, (px, py) => clamp(0.22 + 0.55 * Math.exp(-(((px - 710) / 560) ** 2) - ((py - 160) / 330) ** 2) - 0.2 * lin(90, 0, py)), [[0, '#17184e'], [0.35, '#3a3680'], [0.7, '#7a6299'], [1, '#c39a9a']], { grain: 0.26, seed: 511 })), x - 660, wand - 20, 1320, 720);
    form(c, kasten(-300, 960, 2520, 300), '#131743', sh(0, 960, 0, 1060, '#4a4080', 0.6));
    // Fenster und Zimmer dahinter
    const [fx, fy, fw, fh] = [520, 540, 880, 330];
    form(c, kasten(fx - 26, fy - 26, fw + 52, fh + 52), '#b5a5b8', sh(fx, fy - 26, fx + 200, fy + 200, '#fff0d8', 0.6), sh(0, fy + fh + 30, 0, fy + fh - 60, '#4a3f74', 0.7));
    c.save(); c.beginPath(); c.rect(fx, fy, fw, fh); c.clip();
    legt(c, grund('zimmer innen', [1262, 700, 620], [[0, '#231c55'], [0.4, '#54387a'], [0.7, '#a8627a'], [0.9, '#eda56c'], [1, '#ffd699']], { kraft: 0.9, tief: 0.12 }));
    form(c, kasten(fx, 846, fw, 60), '#2c225c');
    form(c, rund(1176, 762, 174, 120, 8), '#6b4a6e', sh(1190, 750, 1290, 830, '#e8a878', 0.7)); // Nachttisch
    form(c, rund(1220, 750, 74, 13, 5), '#141a44'); halo(c, 1257, 748, 170, P.c1, 0.75 * summt); form(c, rund(1224, 748, 66, 6, 3), rgba(P.c1, summt));
    form(c, [[1310, 762], [1316, 716], [1340, 716], [1334, 762]], rgba('#dfe9ff', 0.5));
    scaled(c, 852, 778, 0.62, (q) => wach(q, t));
    for (const [vx, s] of [[fx - 6, 1], [fx + fw + 6, -1]]) for (let i = 0; i < 4; i++) { // Vorhang zur Seite
      const b = 26; const px = vx + s * (i * b - (s < 0 ? -0 : 0)) + s * 3 * Math.sin(t * 0.9 + i); form(c, kasten(s > 0 ? px : px - b, fy, b, fh), '#7f78bd', sh(px, 0, px + s * b, 0, '#cfc2e4', 0.7));
    }
    c.restore();
    strich(c, [[fx + fw / 2, fy], [fx + fw / 2, fy + fh]], '#c9b9c6', 13); strich(c, [[fx, fy + 84], [fx + fw, fy + 84]], '#c9b9c6', 9);
    form(c, kasten(fx - 44, fy + fh + 24, fw + 88, 22), '#d5c3c4', sh(0, fy + fh + 50, 0, fy + fh + 24, '#4a3f74', 0.7));
    // Regenrinne an der Hauswand, sie läuft
    form(c, kasten(420, 470, 26, 520), '#59679c', sh(416, 0, 440, 0, '#c4d2f4', 0.75)); form(c, (q) => blob(q, [[418, 986], [450, 980], [480 + 5 * Math.sin(t * 9), 1010], [500, 1040], [400, 1040]]), rgba('#cfe0ff', 0.7 * heiss));
    if (!ohneDach) dach(c, x, HAUS.dach, HAUS.k, { ziegel: 1 });
  });
  regen(ctx, t, heiss);
}
/** 1.04 → 1.05: das Dach bleibt genau stehen und wächst, alles um es herum wird zu deinem Haus */
export const dachfahrt = (camA, camB, ohneA, ohneB) => ({
  k: 'fn', lead: 0.45, dur: 1.2,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [ax, ay, az] = imBild(camA(t), 1, DACH.x, DACH.oben);
    const [bx, by, bz] = imBild(camB(t), 1, HAUS.x, HAUS.dach);
    const q = q4(u);
    const g = Math.exp(mix(Math.log(az), Math.log(bz * HAUS.k), q));
    const [x, y] = [mix(ax, bx, q), mix(ay, by, q)];
    const mal = (px, py, k, draw) => { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-px, -py); draw(ctx, t); ctx.restore(); };
    mal(ax, ay, g / az, u < 0.16 ? before : ohneA);
    const kb = g / (bz * HAUS.k); // das Haus wächst unter seinem Dach hervor nach außen, die drei am Rand werden nicht durchsichtig
    const weit = mix(-260, 1700, lin(0.14, 0.82, u) ** 1.25); const my = y + 330 * g;
    if (weit > -200) mitMaske(ctx, (c) => { flaeche(c, '#1d1c58'); c.save(); c.translate(x, y); c.scale(kb, kb); c.translate(-bx, -by); ohneB(c, t); c.restore(); }, (c) => {
      const r = c.createRadialGradient(x, my, Math.max(0, weit), x, my, Math.max(1, weit + 140)); r.addColorStop(0, 'rgba(0,0,0,1)'); r.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = r; c.fillRect(-10, -10, 1940, 1100);
    });
    ctx.save(); ctx.globalAlpha *= lin(0, 0.15, u); dach(ctx, x, y, g, { ziegel: s2(lin(0.2, 0.8, u)) }); ctx.restore();
    if (u > 0.8) { ctx.save(); ctx.globalAlpha *= lin(0.8, 1, u); after(ctx); ctx.restore(); }
  },
});

// ════ 1.06, 1.07 · der Nachttisch, das Telefon ════
/** lage 0..1 = das Telefon liegt … steht vor uns. Gibt die Achsen des Bildschirms: Ursprung oben links, quer, längs */
export function telefonLage(u, x, y, w = 0) {
  const q = s2(u);
  const [al, aw] = [mix(0.02, Math.PI / 2, q) + w, mix(-0.8, 0, q) + w];
  const [ll, lw] = [mix(540, 1230, q), mix(168, 640, q)];
  const [lx, ly, wx, wy] = [ll * Math.cos(al), ll * Math.sin(al), lw * Math.cos(aw), lw * Math.sin(aw)];
  return { o: [x - lx / 2 - wx / 2, y - ly / 2 - wy / 2], quer: [wx, wy], laengs: [lx, ly], q };
}
const WEG = [[120, 1010], [150, 880], [246, 838], [330, 770], [350, 640], [440, 570], [478, 450]];
export const wegpunkt = (v) => { const p = memo('A weg', () => spline(WEG, 120)); return p[Math.round(clamp(v) * 120)]; };
/** Bildschirm in Einheiten 640 × 1230. grad 0..1 = die Skala steigt, karte 0..1 = die Karte schiebt sich herauf, weg 0..1 = Punkte */
function bildschirm(c, t, { grad = 0, karte = 0, weg = 0, punkte = true }) {
  form(c, rund(22, 22, 596, 1186, 58), '#0f2358', sh(0, 0, 400, 500, '#2a63b8', 0.85), sh(640, 1230, 300, 800, '#0a1440', 0.8));
  c.save(); c.beginPath(); rund(22, 22, 596, 1186, 58)(c); c.clip();
  c.save(); c.translate(0, -1100 * karte);
  type(c, 'TONIGHT', 320, 170, { size: 44, font: 'sans', weight: 700, sp: 12, align: 'center', color: '#cfe6ff' });
  type(c, 'FLOOD WARNING', 320, 256, { size: 60, font: 'sans', weight: 700, sp: 1, align: 'center', color: P.amber });
  form(c, kasten(190, 500, 260, 230), '#dfe7fb', sh(460, 0, 260, 0, '#8fa4dc', 0.7)); form(c, [[150, 508], [320, 372], [490, 508]], '#f0b45a', sh(320, 380, 440, 520, '#b06a34', 0.6)); form(c, rund(282, 612, 76, 118, 5), '#24397e'); form(c, rund(214, 556, 54, 54, 4), '#24397e'); form(c, rund(372, 556, 54, 54, 4), '#24397e');
  const wy = mix(742, 560, grad); const welle = Array.from({ length: 34 }, (_, i) => [10 + i * 19, wy + 7 * Math.sin(i * 0.9 + t * 4)]);
  form(c, [...welle, [640, 800], [0, 800]], rgba('#3f8be0', 0.86), sh(0, wy, 0, wy + 120, '#a9dcff', 0.6)); strich(c, welle, '#ecfcff', 8);
  type(c, `${Math.max(1, Math.round(mix(0, 6, grad)))} FT`, 262, 960, { size: 190, align: 'center', color: '#ecfcff' });
  c.restore();
  if (karte > 0) {
    c.save(); c.translate(0, 1230 * (1 - karte));
    form(c, kasten(0, 0, 640, 1230), '#14306e', sh(640, 200, 200, 700, '#2f6cc0', 0.7));
    const w = wuerfel('A karte', 41, 80);
    for (let i = 0; i < 5; i++) for (let k = 0; k < 9; k++) if (!(i === 3 && k === 2) && !(i === 3 && k === 3)) form(c, rund(34 + i * 122 + 10 * w[i + k], 150 + k * 122, 82 + 12 * w[20 + i + k], 78 + 14 * w[40 + i + k], 8), '#0e2358', sh(34 + i * 122, 150 + k * 122, 110 + i * 122, 230 + k * 122, '#2852a4', 0.55));
    halo(c, 478, 430, 220, P.c1, 0.8 * weg);
    form(c, rund(408, 350, 150, 118, 10), '#8fe6ff', sh(400, 340, 520, 460, '#ffffff', 0.9));
    form(c, rund(462, 410, 42, 58, 4), '#14306e');
    type(c, 'SCHOOL', 320, 258, { size: 72, align: 'center', color: '#ecfcff' });
    type(c, '5 MIN', 386, 446, { size: 60, align: 'right', color: '#8fe6ff', a: lin(0.6, 0.9, weg) });
    if (punkte) wegpunkte(c, weg, (v) => wegpunkt(v), 11);
    form(c, kreis(120, 1010, 26), P.g2, sh(100, 990, 130, 1020, P.g0, 0.8));
    c.restore();
  }
  c.restore();
}
/** Die Punkte des Wegs, ort(v) → [x, y] */
export const PUNKTE = 15;
export const wegpunkte = (c, weg, ort, r, farbe = '#ecfcff', a = 1) => { for (let i = 0; i < PUNKTE; i++) { const v = (i + 1) / (PUNKTE + 1); const an = s2(lin(v * 0.86, v * 0.86 + 0.14, weg)); if (an <= 0) continue; const [x, y, k = 1] = ort(v); form(c, oval(x, y, r * k * an, r * k * an), rgba(farbe, a)); } };
export const TISCHORT = [1040, 742];
const handHaelt = (teil) => art(`A hand telefon ${teil}`, 1500, 1500, (c) => hand(c, 800, 620, 1080, { look: LOOK.yellow, pose: POSE.phone, yaw: 0, roll: -34, elbow: [1250, 1700], l: 0.25, r: 0.5, top: 0.5, only: teil, shade: 0.8 }), 1);
export function nachttisch(ctx, t, cam, { liegt = 0, x = 1210, zittert = 0, wellen = 0, an = 1, grad = 0, karte = 0, weg = 0, punkte = true, ohneTelefon = false } = {}) {
  layer(ctx, cam, 0.35, (c) => {
    legt(c, grund('nachttisch', [1500, 260, 900], [[0, '#11174a'], [0.3, '#1f2c6c'], [0.6, '#3a4c90'], [0.85, '#6d86c0'], [1, '#a4b8e0']], { kraft: 0.75, tief: 0.1 }));
    c.drawImage(soft('A nachtfenster', 640, 620, (q) => { form(q, kasten(40, 40, 520, 520), '#1a2566', sh(560, 40, 200, 400, '#5f7cc0', 0.8)); for (let i = 0; i < 26; i++) strich(q, [[60 + ((i * 97) % 480), 50 + ((i * 61) % 420)], [48 + ((i * 97) % 480), 130 + ((i * 61) % 420)]], '#c9d9ff', 5); form(q, kasten(290, 40, 18, 520), '#151544'); form(q, kasten(40, 300, 520, 16), '#151544'); for (const k of [0, 1]) form(q, kasten(40 + 520 * k - 8, 30, 18, 540), '#151544'); }, 10), 1330, -60, 640, 620);
    c.drawImage(soft('A kissen', 1000, 620, (q) => { form(q, (z) => blob(z, [[-60, 620], [-40, 330], [240, 250], [600, 300], [800, 470], [860, 620]]), '#8d92d2', sh(800, 250, 300, 420, '#ffd9ac', 0.7), sh(0, 620, 200, 400, '#393a86', 0.8)); }, 14), -150, 110, 1000, 620);
  });
  layer(ctx, cam, 1, (c) => {
    // Tischplatte
    c.drawImage(memo('A nachttischplatte', () => plate(2500, 700, (px, py) => clamp(0.16 + 0.5 * Math.exp(-(((px - 1500) / 760) ** 2) - ((py - 60) / 330) ** 2)), [[0, '#151a4c'], [0.35, '#2f3470'], [0.7, '#6a6494'], [1, '#a89cc0']], { grain: 0.28, seed: 517 })), -290, 610);
    form(c, kasten(-290, 604, 2500, 10), '#e0a27c', sh(-290, 604, 900, 604, '#4a3468', 0.8));
    for (const [y, a] of [[668, 0.3], [752, 0.32], [872, 0.34], [1030, 0.34]]) strich(c, [[-290, y], [2210, y]], rgba('#1c1a50', a), 4);
    if (!ohneTelefon && liegt < 1) halo(c, x, 700, 520, P.c1, 0.5 * an * (1 - liegt), { flat: 0.5 });
    // Glas
    const [gx, gy] = [560, 800];
    form(c, [[gx + 60, gy - 14], [gx - 90, gy + 4], [gx - 420, gy + 120], [gx - 200, gy + 130]], null, sh(gx, gy, gx - 330, gy + 130, '#12113c', 0.7));
    const glas = [[gx - 118, gy - 330], [gx + 118, gy - 330], [gx + 96, gy], [gx - 96, gy]];
    form(c, (q) => { q.moveTo(...glas[0]); q.lineTo(...glas[1]); q.lineTo(...glas[2]); q.ellipse(gx, gy, 96, 20, 0, 0, Math.PI); q.closePath(); }, rgba('#a9b6ee', 0.3), sh(gx + 120, 0, gx + 40, 0, '#ffe0b8', 0.6), sh(gx - 120, 0, gx - 70, 0, '#dfe8ff', 0.5));
    const wy = gy - 236;
    form(c, (q) => { q.moveTo(gx - 112, wy); q.lineTo(gx + 112, wy); q.lineTo(gx + 92, gy - 10); q.ellipse(gx, gy - 10, 92, 18, 0, 0, Math.PI); q.closePath(); }, rgba('#4f78d8', 0.62), sh(gx + 110, wy, gx + 10, gy, '#a9e2ff', 0.75), sh(gx - 110, gy, gx - 20, gy - 60, '#1a2c80', 0.7));
    form(c, oval(gx, wy, 112, 24), '#a8c4ff', sh(gx + 110, wy, gx - 40, wy, '#ecfcff', 0.9));
    if (wellen > 0) for (let i = 0; i < 4; i++) { const v = ((t * 1.5 + i / 4) % 1); c.save(); Object.assign(c, { strokeStyle: rgba('#1d3a9c', 0.85 * wellen * (1 - v)), lineWidth: 4 }); c.beginPath(); c.ellipse(gx, wy, 8 + 100 * v, 2 + 21 * v, 0, 0, TAU); c.stroke(); c.restore(); }
    c.save(); Object.assign(c, { strokeStyle: rgba('#ecf2ff', 0.8), lineWidth: 5 }); c.beginPath(); c.ellipse(gx, gy - 330, 118, 24, 0, 0, TAU); c.stroke(); c.restore();
  });
  if (ohneTelefon) return null;
  // Telefon: liegt auf dem Tisch oder kommt in deiner Hand zu uns
  const [tx, ty, tz] = imBild(cam, 1, x, TISCHORT[1]);
  const m = s2(liegt);
  const zit = zittert * Math.sin(t * 71);
  const L = telefonLage(liegt, mix(tx + 5 * zit, 960, m), mix(ty + 2.5 * zit, 560, m) - 60 * Math.sin(Math.PI * m) + 5 * m * Math.sin(t * 1.2), 0.012 * zit + 0.012 * m * Math.sin(t * 0.8));
  const k = mix(tz, 1, m);
  const [q, l] = [L.quer.map((v) => (v * k) / 640), L.laengs.map((v) => (v * k) / 1230)];
  const o = [mix(tx, 960, m) + (L.o[0] - mix(tx, 960, m)) * k, mix(ty, 560, m) + (L.o[1] - mix(ty, 560, m)) * k];
  const setz = (c) => c.transform(q[0], q[1], l[0], l[1], o[0], o[1]);
  if (m < 0.6) { // Schatten und Dicke, solange es liegt
    const p = [[0, 0], [640, 0], [640, 1230], [0, 1230]].map(([a, b]) => [o[0] + a * q[0] + b * l[0], o[1] + a * q[1] + b * l[1]]);
    form(ctx, p.map(([a, b]) => [a - 26, b + 30 + 90 * m]), rgba('#12113c', 0.5 * (1 - m / 0.6)));
    form(ctx, [p[0], p[3], [p[3][0], p[3][1] + 16], [p[0][0], p[0][1] + 16]], '#0c1238');
    form(ctx, [p[3], p[2], [p[2][0], p[2][1] + 16], [p[3][0], p[3][1] + 16]], '#1c2560');
  }
  const finger = lin(0.3, 0.75, liegt);
  if (finger > 0) { ctx.save(); ctx.translate(0, 900 * (1 - s2(finger))); setz(ctx); ctx.drawImage(handHaelt('behind'), -300, 500, 1500, 1500); ctx.restore(); }
  if (m > 0.3) halo(ctx, 960, 480, 820, P.c1, 0.3 * m);
  ctx.save(); setz(ctx);
  form(ctx, rund(0, 0, 640, 1230, 76), '#1a2050', sh(0, 0, 120, 160, '#8fa4e8', 0.7));
  if (an > 0) bildschirm(ctx, t, { grad, karte, weg, punkte });
  ctx.restore();
  if (finger > 0) { ctx.save(); ctx.translate(0, 900 * (1 - s2(finger))); setz(ctx); ctx.beginPath(); ctx.rect(348, 700, 1500, 1500); ctx.clip(); ctx.drawImage(handHaelt('before'), -300, 500, 1500, 1500); ctx.restore(); }
  return (px, py) => [o[0] + px * q[0] + py * l[0], o[1] + px * q[1] + py * l[1]];
}

// ════ 1.08, 1.09 · die Turnhalle, offen die ganze Nacht ════
const TOR = { x: 1330, b: 520, oben: 300, unten: 716 };
export const hallenweg = (v) => { const p = memo('A hallenweg', () => spline([[60, 1040], [300, 985], [520, 930], [760, 880], [960, 845], [1130, 812], [1240, 770]], 120)); const [x, y] = p[Math.round(clamp(v) * 120)]; return [x, y, mix(1.7, 0.7, v)]; };
function liege(c, x, y, k, look, t, kind = false) {
  scaled(c, x, y, k, (q) => {
    for (const lx of [-120, 120]) strich(q, [[lx - 20, 0], [lx + 20, -46]], '#4a62b8', 7);
    form(q, rund(-160, -62, 320, 20, 9), '#dfe9ff', sh(0, -66, 0, -42, '#ffffff', 0.7), sh(0, -38, 0, -56, '#6f86d0', 0.7));
    const g = kind ? 0.72 : 1;
    form(q, (z) => blob(z, [[-92, -62], [-60, -62 - 48 * g], [60 * g, -62 - 40 * g - 2 * Math.sin(t * 1.5 + x)], [146 * g, -62 - 20], [150 * g, -62]]), look.coat[0], sh(0, -120, 0, -70, '#cfeaff', 0.8));
    form(q, oval(-116, -82, 23 * (kind ? 0.95 : 1), 21), look.skin[0], sh(-116, -106, -112, -78, '#eaf6ff', 0.6));
    form(q, (z) => blob(z, [[-116, -106], [-140, -96], [-142, -72], [-128, -66], [-124, -90]]), look.hair);
  });
}
/** ich = x von dir, geht = Laufstrecke px, amp, licht 0..1 = das kühle Licht läuft heraus, hilft = x der Helferin, becher 0..1 = von ihrer Hand in deine */
export function halle(ctx, t, cam, { ich = 560, geht = 0, amp = 0, licht = 1, hilft = 1150, hgeht = 0, hamp = 0, becher = -1, punkte = 0 } = {}) {
  layer(ctx, cam, 0.35, (c) => {
    legt(c, grund('halle himmel', [1330, 520, 1150], [[0, '#0a103a'], [0.3, '#152058'], [0.6, '#26397a'], [0.85, '#445c9c'], [1, '#6f88bc']], { kraft: 0.7, tief: 0.1 }));
    const w = wuerfel('A sterne halle', 71, 120);
    for (const [x, y, k] of [[180, 140, 1.1], [760, 90, 1.0], [430, 300, 0.8]]) wolke(c, x + 10 * Math.sin(t * 0.4 + x), y, k, '#141e58', '#4a62a4');
    for (let i = 0; i < 6; i++) { const x = -160 + i * 190; const h = 250 + 90 * w[i + 9]; form(c, [[x, 900], [x, 780 - h], [x + 85, 700 - h], [x + 170, 780 - h], [x + 170, 900]], '#101a52', sh(x + 200, 600, x + 60, 700, '#2c4a94', 0.6)); if (i === 1) form(c, kasten(x + 66, 830 - h, 36, 46), rgba(P.amber, 0.7)); }
  });
  layer(ctx, cam, 1, (c) => {
    const { x, b, oben, unten } = TOR;
    // Gehweg und Straße
    c.drawImage(memo('A halle boden', () => plate(2600, 560, (px, py) => clamp(0.1 + 0.62 * Math.exp(-(((px - 1400) / 700) ** 2) - ((py - 30) / 210) ** 2)), [[0, '#0b123f'], [0.35, '#232c70'], [0.7, '#7a6a90'], [1, '#e8b880']], { grain: 0.28, seed: 521 })), -340, 780);
    // Fassade
    c.drawImage(memo('A halle wand', () => plate(1420, 800, (px, py) => clamp(0.2 + 0.5 * Math.exp(-(((px - 660) / 430) ** 2) - ((py - 470) / 330) ** 2)), [[0, '#141d5a'], [0.4, '#35408c'], [0.75, '#8a7aa4'], [1, '#e8c090']], { grain: 0.28, seed: 522 })), 670, 40, 1420, 760);
    form(c, kasten(650, 24, 1460, 30), '#5a72bc', sh(0, 54, 0, 34, '#18225e', 0.8));
    for (let i = 0; i < 5; i++) { const fx = 716 + (i > 0 ? (i > 1 ? 940 + (i - 2) * 130 : 130) : 0); form(c, kasten(fx, 330, 92, 210), '#0f1a55', sh(fx + 100, 560, fx, 330, '#3a63b0', 0.7)); }
    // Schrift über dem Tor
    form(c, rund(x - 330, 92, 660, 158, 12), '#101a55', sh(x, 260, x, 150, '#3f6cb8', 0.7));
    halo(c, x, 180, 460, P.amber, 0.45, { flat: 0.45 });
    type(c, 'SCHOOL', x, 190, { size: 108, align: 'center', color: '#ecfcff', sp: 3 });
    type(c, 'OPEN ALL NIGHT', x, 232, { size: 29, font: 'sans', weight: 700, sp: 9, align: 'center', color: '#ffdf9a' });
    // drinnen
    c.save(); c.beginPath(); c.rect(x - b / 2, oben, b, unten - oben); c.clip();
    form(c, kasten(x - b / 2, oben, b, 440), '#f0c587', sh(x, oben, x, oben + 260, '#fff0c8', 0.9), sh(x - b / 2, 0, x - 60, 0, '#b0744e', 0.6), sh(x + b / 2, 0, x + 60, 0, '#b0744e', 0.6));
    form(c, kasten(x - b / 2, 560, b, 200), '#d79a5c', sh(x, 740, x, 580, '#ffe2a4', 0.85));
    form(c, kasten(x - 54, 340, 108, 74), '#fff6e0', sh(x + 60, 420, x - 40, 340, '#d9a878', 0.6)); strich(c, [[x - 22, 372], [x + 22, 372], [x + 22, 402], [x - 22, 402]], '#a8643c', 4, { zu: true });
    strich(c, [[x - 24, 418], [x + 24, 418]], '#e0945a', 6); for (let i = 0; i < 5; i++) strich(c, [[x - 22 + i * 11, 420], [x - 13 + i * 6.5, 450]], '#ffffff', 2); // Korb: es ist eine Turnhalle
    for (const [i, [lx, ly, k]] of [[-150, 596, 0.42], [0, 594, 0.42], [150, 596, 0.42], [-90, 644, 0.6], [110, 646, 0.6]].entries()) liege(c, x + lx, ly, k, LEUTE[i % 5], t + i);
    liege(c, x + 60, 712, 0.86, { ...LEUTE[2], coat: ['#8d6fc0', '#e6d8ff', '#4a3a80'] }, t, true); // das Kind
    c.restore();
    // Flügeltüren, nach außen offen
    for (const s of [-1, 1]) { const px = x + (s * b) / 2; form(c, [[px, oben - 8], [px + s * 120, oben - 34], [px + s * 120, unten + 40], [px, unten]], '#3c5aa8', sh(px, 0, px + s * 90, 0, '#ffdc9a', 0.75)); form(c, [[px + s * 34, 360], [px + s * 88, 350], [px + s * 88, 500], [px + s * 34, 496]], '#f0bd74'); }
    // Stufen
    for (let i = 0; i < 3; i++) form(c, kasten(x - b / 2 - 20 - 46 * i, unten + 26 * i, b + 40 + 92 * i, 28), '#6f9fd0', sh(x, unten + 26 * i, x, unten + 26 * i + 22, '#ffe9b4', 0.95 * licht), sh(0, unten + 30 + 26 * i, 0, unten + 14 + 26 * i, '#2a4590', 0.7));
    // das Licht läuft wie Wasser über die Stufen und den Gehweg
    if (licht > 0) for (let i = 0; i < 3; i++) {
      const v = clamp(licht * 1.25 - i * 0.1);
      const g = mix(0.25, 1 - i * 0.2, v);
      const pts = [[x - b / 2, unten + 74], [x + b / 2, unten + 74], [x + 470 * g + 20 * Math.sin(t * 1.4 + i), unten + 74 + 90 * g], [x + 260 * g, unten + 74 + 190 * g], [x - 280 * g + 18 * Math.sin(t * 1.1 + i), unten + 74 + 232 * g], [x - 700 * g, unten + 74 + 196 * g + 10 * Math.sin(t * 1.7 + i)], [x - 860 * g + 24 * Math.sin(t * 0.9 + i), unten + 74 + 116 * g]];
      form(c, (q) => blob(q, pts, { k: 0.8 }), rgba(['#c98a4c', '#eab668', '#ffe2a0'][i], 0.34));
    }
    for (let i = 0; i < 9; i++) { const v = ((t * 0.16 + i / 9) % 1); const px = x - 60 - 640 * v; strich(c, Array.from({ length: 7 }, (_, n) => [px - n * 15, unten + 90 + 130 * v + 8 * Math.sin(n * 0.9 + t * 2 + i) + i % 3 * 12]), rgba('#fff2c8', 0.55 * Math.sin(Math.PI * v) * licht), 4); }
    if (punkte > 0) wegpunkte(c, 1, hallenweg, 11, '#ecfcff', punkte);
    // jemand sitzt auf den Stufen
    personF(c, x + 250, unten + 78, 330, { t, sit: 1, look: LEUTE[3], hair: 'curl', l: 1, r: 0.2, turn: -0.4 });
    // Helferin und du
    const HH = 440;
    const cup = (q0, a0, y0) => scaled(q0, a0, y0 - 8, 0.64, (q) => { const [a, y] = [0, 8]; form(q, [[a - 24, y - 62], [a + 24, y - 62], [a + 17, y], [a - 17, y]], '#f3efe2', sh(a + 26, 0, a - 6, 0, '#9fc4e4', 0.7)); form(q, oval(a, y - 62, 24, 7), '#8fd0f4'); });
    schatten(c, hilft, 868, 90, -190, 70, 0.55, '#14265f');
    const meins = becher >= 1;
    personS(c, hilft, 870, HH, { t, look: LEUTE[4], hair: 'bun', flip: true, ph: hgeht / (STRIDE * HH), amp: hamp, arms: 'carry', hold: 1, low: 0, loadH: 60, load: () => {}, l: 0.9, r: 0.8 });
    schatten(c, ich, 880, 90, -240, 60, 0.55, '#14265f');
    personS(c, ich, 882, HH, { t, look: LOOK.yellow, ph: geht / (STRIDE * HH), amp, arms: becher > -0.5 ? 'carry' : 'down', hold: s2(lin(-0.5, 0.4, becher)), loadH: 60, load: () => {}, l: 0.2, r: 1, front: 1 });
    void meins;
    if (becher > -1.01) { const [a, y] = becherOrt(hilft, ich, becher, HH); cup(c, a, y); }
  });
  regen(ctx, t, 0.9);
}
export const becherOrt = (hilft, ich, u, h = 440) => [mix(hilft - 0.186 * h, ich + 0.186 * h, s2(clamp(u))), mix(870 - 0.545 * h, 882 - 0.545 * h, s2(clamp(u))) - 14 * Math.sin(Math.PI * clamp(u))];
/** 1.07 → 1.08: wir fahren in die Karte, sie füllt das Bild und klappt nach hinten auf den Gehweg. Die Punkte des Wegs bleiben die ganze Zeit zu sehen. vorn(ctx, t, punkte) gibt Bildschirmpunkt → Bild */
export const punktfahrt = (vorn, camB, wieweit = () => 1) => ({
  k: 'fn', lead: 0.6, dur: 1.25,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const q = s2(lin(0, 0.52, u));
    const g = Math.exp(Math.log(3.3) * q);
    const M = memo('A messseite', () => { const [, c] = canvas(8, 8); return c; });
    M.save(); const ort = vorn(M, t, false); M.restore(); // nur rechnen: wo der Bildschirm liegt
    const [mx, my] = ort(318, 700);
    const rein = ([x, y]) => [mix(mx, W / 2, q) + (x - mx) * g, mix(my, H / 2, q) + (y - my) * g];
    const f = q4(lin(0.4, 1, u));
    if (f > 0) after(ctx);
    const kante = mix(-60, 1110, f);
    const rand = 160 * Math.sin(Math.PI * f);
    ctx.save();
    if (f > 0) { ctx.beginPath(); trace(ctx, [[rand, kante], [W - rand, kante], [W + 60, H + 60], [-60, H + 60]]); ctx.clip(); }
    const flach = 1 - 0.72 * f;
    ctx.translate(0, H * (1 - flach) + 200 * f); ctx.scale(1, flach);
    ctx.translate(mix(mx, W / 2, q), mix(my, H / 2, q)); ctx.scale(g, g); ctx.translate(-mx, -my);
    vorn(ctx, t, false);
    ctx.restore();
    if (f > 0 && f < 1) strich(ctx, [[rand, kante], [W - rand, kante]], rgba('#bfefff', 0.9 * Math.sin(Math.PI * f)), 7);
    const C = camB(t);
    const w = q4(lin(0.42, 1, u));
    wegpunkte(ctx, wieweit(t), (v) => { const [ax, ay] = rein(ort(...wegpunkt(v))); const [bx, by, k] = hallenweg(v); const [ex, ey] = imBild(C, 1, bx, by); return [mix(ax, ex, w), mix(ay, ey, w), mix(g, k, w)]; }, 11, '#ecfcff', 1 - s2(lin(0.84, 1, u)));
  },
});

// ════ 1.10 · Lichter auf dem Wasser: links sechs Reihen, rechts eine ════
export const flussS = (dx = 0, d = 7, h = 2.7) => stage({ x: dx, h, d, yh: 330, f: 1500 });
const laterne = () => art('A wasserlaterne', 200, 260, (c) => {
  c.translate(100, 210);
  form(c, [[-56, -10], [56, -10], [44, 14], [-44, 14]], '#2a2048', sh(0, -14, 0, 10, '#c98a4a', 0.7));
  form(c, [[-46, -118], [46, -118], [52, -10], [-52, -10]], P.g1, sh(0, -10, 0, -130, '#f0a24a', 0.75), orb(0, -44, 62, '#fffbe2', 1));
  for (const x of [-49, 0, 49]) strich(c, [[x * 0.92, -118], [x, -10]], '#7a4a2a', 3.5);
  form(c, kasten(-49, -123, 98, 8), '#7a4a2a');
}, 1.5);
/** da(reihe, i) 0..1 = die Laterne brennt */
export function lichterfluss(ctx, t, S, { links = 1, rechts = 1, zahl = 0, worte = [1, 1] } = {}) {
  legt(ctx, grund('fluss himmel', [960, 330, 1100], [[0, '#0a1039'], [0.35, '#1f2c74'], [0.7, '#4a5aa8'], [1, '#8d92cc']], { kraft: 0.62, flach: 0.34, tief: 0.12 }));
  const w = wuerfel('A fluss', 81, 300);
  for (let i = 0; i < 40; i++) { ctx.fillStyle = rgba('#e6ecff', 0.2 + 0.5 * w[i]); ctx.fillRect(1920 * w[40 + i], 250 * w[80 + i], 3, 3); }
  form(ctx, (c) => blob(c, [[-80, 340, 1], [-80, 262], [220, 236], [480, 282], [760, 300], [960, 318], [1200, 292], [1500, 246], [1760, 268], [2000, 240], [2000, 340, 1]], { k: 0.8 }), '#141c55', sh(960, 340, 960, 250, '#3a4690', 0.6));
  ctx.drawImage(memo('A fluss wasser', () => plate(2100, 860, (x, y) => clamp(0.16 + 0.3 * Math.exp(-(y / 130)) + 0.34 * Math.exp(-(((x - 430) / 560) ** 2) - ((y - 330) / 330) ** 2)), [[0, '#0a1440'], [0.3, '#152460'], [0.55, '#3d3f86'], [0.8, '#8a6480'], [1, '#d59a6a']], { grain: 0.24, seed: 531 })), -90, 328);
  for (let i = 0; i < 44; i++) { // Wellen
    const z = 60 * w[i + 120] ** 2.2 - 3; const [x, y] = S.pt(-14 + 28 * ((w[i + 170] + t * 0.004) % 1), 0, z); const k = S.k(z);
    form(ctx, oval(x, y, 0.55 * k, 0.012 * k + 0.6), rgba('#8fa4e4', 0.34));
  }
  const reihen = [-1.75, -2.75, -3.75, -4.75, -5.75, -6.75, 1.9];
  const Z = Array.from({ length: 12 }, (_, i) => -2.4 + 1.55 * i * (1 + 0.035 * i));
  const alle = reihen.flatMap((x, r) => Z.map((z, i) => ({ x, z, r, i }))).sort((a, b) => b.z - a.z);
  const bild = laterne();
  for (const { x, z, r, i } of alle) {
    const an = r < 6 ? sanft(links, (r * 0.13 + i * 0.012), (r * 0.13 + i * 0.012) + 0.18) : sanft(rechts, i * 0.05, i * 0.05 + 0.3);
    if (an <= 0) continue;
    const treibt = 0.05 * Math.sin(t * 0.7 + r * 1.7 + i);
    const [px, py] = S.pt(x + treibt, 0, z); const k = S.k(z);
    if (px < -150 || px > 2070) continue;
    const g = 0.62 * k * an;
    halo(ctx, px, py + 0.1 * k, 0.75 * k, P.amber, 0.42 * an, { flat: 0.42, grain: 0.2 });
    for (let n = 0; n < 5; n++) form(ctx, oval(px + 0.03 * k * Math.sin(t * 2.2 + n * 1.4 + i + r), py + (0.09 + n * 0.085) * k, (0.17 - n * 0.022) * k, 0.02 * k), rgba('#ffc978', (0.72 - n * 0.12) * an));
    ctx.drawImage(bild, px - g / 2, py - 1.05 * g + 0.01 * k * Math.sin(t * 1.6 + i * 2 + r), g, g * 1.3);
  }
  steg(ctx, S, 1);
  // zwei Tafeln vorn im Wasser
  const tafel = (x, text, an) => {
    for (const d of [-150, 150]) form(ctx, kasten(x + d - 8, 700, 16, 420), '#2b2a63', sh(x + d - 8, 0, x + d + 6, 0, '#c98a5a', 0.6));
    form(ctx, rund(x - 232, 716, 464, 150, 8), '#26306f', sh(960, 700, x, 800, '#e0a066', 0.5), sh(0, 880, 0, 800, '#0e1546', 0.6));
    type(ctx, text, x, 812, { size: 62, align: 'center', a: an });
  };
  if (zahl > -1) { tafel(330, 'NO WARNING', worte[0]); tafel(1520, 'WARNING', worte[1]); }
  if (zahl > 0) {
    halo(ctx, 1560, 660, 520, '#5f7ad0', 0.35 * zahl, { flat: 0.6 });
  }
}
/** Steg aus Bohlen, genau in die Tiefe */
function steg(ctx, S, a = 1, breit = 0.62) {
  ctx.save(); ctx.globalAlpha *= a;
  const kante = [S.pt(-breit, 0.16, -5.2), S.pt(-breit, 0.16, 80), S.pt(breit, 0.16, 80), S.pt(breit, 0.16, -5.2)];
  form(ctx, [S.pt(-breit, 0.0, -5.2), S.pt(-breit, 0.0, 80), S.pt(breit, 0, 80), S.pt(breit, 0, -5.2)], '#070c30');
  form(ctx, kante, '#3a3a7c', sh(960 - 330, 900, 960 + 60, 860, '#d99a62', 0.75), sh(960 + 300, 900, 960 + 60, 900, '#1b1f5a', 0.7));
  ctx.save(); ctx.beginPath(); trace(ctx, kante); ctx.clip();
  for (let i = 0; i < 46; i++) { const z = -4.9 + i * 0.42 * (1 + i * 0.03); const [xa, y] = S.pt(-breit, 0.16, z); const [xb] = S.pt(breit, 0.16, z); strich(ctx, [[xa, y], [xb, y]], rgba('#12164a', 0.85), Math.max(1, 0.035 * S.k(z)), { rund: false }); }
  ctx.restore();
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const z = -3.2 + i * 3.4; const [x, y] = S.pt(s * breit * 1.04, 0, z); const k = S.k(z); form(ctx, kasten(x - 0.06 * k, y - 0.42 * k, 0.12 * k, 0.5 * k), '#2b2a63', sh(x - 0.07 * k, 0, x + 0.03 * k, 0, '#d99a62', 0.6)); }
  ctx.restore();
}

// ════ 1.11 · Portland, Sommer 2021: Schienen wellen sich, die Oberleitung hängt durch ════
/** heiss 0..1 = Schienen und Draht geben nach */
export function gleise(ctx, t, S, { heiss = 0, schild = 1, nurBoden = false, tafelDa = 1 } = {}) {
  const yb = S.yh;
  if (!nurBoden) {
    legt(ctx, grund('portland himmel', [960, 330, 1100], [[0, '#6a5a98'], [0.3, '#b57a88'], [0.55, '#eba868'], [0.8, '#ffd592'], [1, '#fff6d4']], { kraft: 0.86, tief: 0.16, flach: 0.8 }));
    halo(ctx, 960, yb - 40, 620, '#fff3c8', 0.85); form(ctx, kreis(960, yb - 70 + 6 * Math.sin(t * 0.6), 118), '#fffdf0');
    form(ctx, (c) => blob(c, [[-80, yb + 6, 1], [-80, yb - 70], [260, yb - 120], [560, yb - 60], [820, yb - 30], [1080, yb - 34], [1360, yb - 90], [1700, yb - 128], [2000, yb - 60], [2000, yb + 6, 1]], { k: 0.8 }), '#b9808e', sh(960, yb, 960, yb - 160, '#ffd592', 0.5));
  }
  ctx.drawImage(memo('A portland strasse', () => plate(2100, 860, (x, y) => clamp(0.3 + 0.66 * Math.exp(-(((x - 1050) / (260 + y * 0.9)) ** 2) - (y / 560) ** 2)), [[0, '#3a2c62'], [0.35, '#6e4c74'], [0.65, '#b57e70'], [1, '#ffd49c']], { grain: 0.28, seed: 541 })), -90, yb - 2);
  if (!nurBoden) {
    // Häuser zu beiden Seiten, in der Flucht
    const w = wuerfel('A portland', 91, 120);
    for (let i = 7; i >= 0; i--) for (const s of [-1, 1]) {
      const [z0, z1] = [-1.5 + i * 5, 3.1 + i * 5]; const hoch = 4.6 + 4.6 * w[i * 2 + (s > 0 ? 1 : 0)]; const x = s * 6.4;
      const p = [S.pt(x, 0, z0), S.pt(x, hoch, z0), S.pt(x, hoch, z1), S.pt(x, 0, z1)];
      const ton = ['#7a4c74', '#5f4a8a', '#94606e', '#4f5394'][(i + (s > 0 ? 2 : 0)) % 4];
      form(ctx, p, ton, sh(p[3][0], yb, p[0][0], yb, '#ffc98a', 0.62), sh(0, p[0][1] + 10, 0, p[0][1] - 160, '#3a2a60', 0.5));
      const fr = [S.pt(x, 0, z0), S.pt(x, hoch, z0)]; form(ctx, [fr[0], fr[1], [fr[1][0] + s * 900, fr[1][1]], [fr[0][0] + s * 900, fr[0][1]]], mixHex(ton, '#2a1c50', 0.55));
      for (let a = 0; a < 3; a++) for (let b = 0; b < Math.floor(hoch / 1.6); b++) { const [za, zb] = [z0 + 0.6 + a * 1.4, z0 + 1.4 + a * 1.4]; const [ya, yy] = [1 + b * 1.6, 2 + b * 1.6]; const f = [S.pt(x, ya, za), S.pt(x, yy, za), S.pt(x, yy, zb), S.pt(x, ya, zb)]; form(ctx, f, mixHex(ton, '#2a1c50', 0.6)); form(ctx, [mixP(f[0], f[1], 0.45), f[1], f[2], mixP(f[3], f[2], 0.45)], '#e8c9a4'); } // Jalousien zu
    }
  }
  // Schwellen und Schienen: links und rechts der Mitte, sie werfen Falten
  const bogen = (z) => heiss * (0.62 * Math.sin(z * 0.92 + 0.6) * Math.exp(-(((z - 2.2) / 5.2) ** 2)) + 0.12 * Math.sin(z * 2.1) * Math.exp(-(((z - 1) / 4) ** 2)));
  for (let i = 30; i >= 0; i--) { const z = -5 + i * 0.9 * (1 + i * 0.02); const p = [[-1.25, z], [1.25, z], [1.25, z + 0.3], [-1.25, z + 0.3]].map(([x, zz]) => S.pt(x + bogen(zz) * 0.75, 0, zz)); form(ctx, p, '#6b4668', sh(p[3][0], p[3][1], p[0][0], p[0][1] + 8, '#ffc58c', 0.55)); }
  for (const s of [-1, 1]) {
    const zz = Array.from({ length: 80 }, (_, i) => -5.4 + 0.13 * i * (1 + i * 0.045));
    const kante = (dx, y) => zz.map((z) => S.pt(s * 0.72 + dx + bogen(z), y, z));
    form(ctx, [...kante(-0.05 + 0.24, 0), ...kante(0.1 + 0.2, 0).reverse()], rgba('#3a2458', 0.5));
    form(ctx, [...kante(-0.085, 0.13), ...kante(0.085, 0.13).reverse()], '#5a4078', sh(960, yb, 960, 1000, '#fff3cc', 0.95));
    strich(ctx, kante(-0.02 * s, 0.14), rgba('#fffbe8', 0.9), 5);
  }
  if (nurBoden) return;
  // Masten und Oberleitung
  const mast = [[-3.9, -1.2], [3.9, -1.2], [-3.9, 8], [3.9, 8], [-3.9, 19], [3.9, 19]];
  for (const [x, z] of [...mast].reverse()) { const [px, py] = S.pt(x, 0, z); const k = S.k(z); form(ctx, kasten(px - 0.09 * k, py - 6.2 * k, 0.18 * k, 6.2 * k), '#43306a', sh(px - Math.sign(x) * 0.1 * k, 0, px + Math.sign(x) * 0.06 * k, 0, '#ffd08e', 0.8)); }
  const tief = mix(0.22, 1.7, heiss);
  for (const z of [19, 8]) { const a = S.pt(-3.9, 5.9, z); const b = S.pt(3.9, 5.9, z); const sag = 0.35 * tief * S.k(z); strich(ctx, Array.from({ length: 17 }, (_, i) => { const v = i / 16; return [mix(a[0], b[0], v), mix(a[1], b[1], v) + 4 * sag * v * (1 - v)]; }), '#43306a', Math.max(2, 0.05 * S.k(z))); }
  for (const sx of [-1, 1]) for (const [z0, z1] of [[8, 19], [-3.6, 8]]) strich(ctx, Array.from({ length: 31 }, (_, i) => { const v = i / 30; return S.pt(sx * 3.9, 5.9 - tief * 4 * v * (1 - v) + 0.03 * Math.sin(t * 2.3 + v * 8 + sx), mix(z0, z1, v)); }), z0 < 0 ? '#33245a' : '#43306a', z0 < 0 ? 11 : 5);
  // Straßenschild
  if (schild > 0) { const [px, py, k] = schildOrt(S); form(ctx, kasten(px - 9, py, 18, 900), '#43306a', sh(px + 12, 0, px - 6, 0, '#ffd08e', 0.7)); if (tafelDa) strassenschild(ctx, px, py, k); }
  for (let i = 0; i < 9; i++) { const v = (t * 0.25 + i / 9) % 1; const y = yb + 10 + 150 * (1 - v); strich(ctx, Array.from({ length: 12 }, (_, n) => [560 + i * 88 + (n - 6) * 17, y + 6 * Math.sin(n * 1.1 + t * 3 + i)]), rgba('#fff6da', 0.4 * heiss * Math.sin(Math.PI * v)), 5); }
}
const mixP = (a, b, u) => [mix(a[0], b[0], u), mix(a[1], b[1], u)];
export const schildOrt = (S) => { const [x] = S.pt(-1.2, 0, 8); return [x - 300, 300, 1]; };
export function strassenschild(c, x, y, k, a = 1) {
  scaled(c, x, y, k, (q) => {
    form(q, rund(-290, -150, 580, 300, 22), '#1f3f74', sh(300, -160, 60, 60, '#5b86c4', 0.75), sh(-290, 160, -60, 0, '#122450', 0.7));
    q.save(); Object.assign(q, { strokeStyle: '#f3efe2', lineWidth: 6 }); q.beginPath(); q.roundRect(-274, -134, 548, 268, 14); q.stroke(); q.restore();
    type(q, 'OREGON', 0, -62, { size: 74, align: 'center', sp: 4, a });
    type(q, 'WASHINGTON', 0, 14, { size: 74, align: 'center', sp: 2, a });
    type(q, 'HEAT WAVE · 2021', 0, 84, { size: 37, font: 'sans', weight: 700, sp: 5, align: 'center', color: P.g1, a });
  });
}
/** 1.10 → 1.11: der Steg bleibt liegen und ist das Gleis, die Sonne geht am Ende auf, ihr Licht läuft über das Wasser auf uns zu und macht es zur Straße */
export const stegwirdgleis = (S1, S2, maleB) => ({
  k: 'fn', lead: 0.55, dur: 1.25,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    before(ctx);
    const r = 2300 * (q4(lin(0, 0.96, u)) * 0.7 + 0.3 * s2(u));
    ctx.save(); ctx.beginPath(); ctx.ellipse(960, 300, r, r * 0.72, 0, 0, TAU); ctx.clip(); after(ctx); ctx.restore();
    const a = Math.sin(Math.PI * u);
    ctx.save(); ctx.strokeStyle = rgba('#fff3cc', 0.7 * a); ctx.lineWidth = 30 * a + 0.01; ctx.beginPath(); ctx.ellipse(960, 300, r, r * 0.72, 0, 0, TAU); ctx.stroke(); ctx.restore();
    halo(ctx, 960, 300, 700 + 500 * u, '#ffe9b0', 0.75 * a);
    void S1; void S2; void maleB;
  },
});

// ════ 1.12 · der Bericht von 2009 auf dem heißen Asphalt ════
export const BERICHT = { x: 960, y: 500, w: 1180, h: 700 };
export const FOTO = [1010, 330, 460]; // hier geht der Clip auf, 16:9
/** blatt 0..1 = die Seite blättert um */
export function bericht(ctx, t, cam, { blatt = 0, name = 0, ohneHeft = false } = {}) {
  layer(ctx, cam, 1, (c) => {
    c.drawImage(memo('A asphalt', () => { const w = wuerfel('A asphalt risse', 17, 60); return plate(2500, 1500, (x, y) => clamp(0.34 + 0.55 * Math.exp(-(((x - 1900) / 1100) ** 2) - ((y - 240) / 800) ** 2) + 0.05 * Math.sin(x * 0.011 + 3 * w[1]) * Math.sin(y * 0.013)), [[0, '#2a2052'], [0.35, '#4c3868'], [0.65, '#8f6070'], [1, '#e0a878']], { grain: 0.5, seed: 551 }); }), -290, -210);
    for (const [x, dx] of [[70, 40], [1800, -46]]) { // Schienen links und rechts, gewellt
      const p = Array.from({ length: 30 }, (_, i) => [x + dx * Math.sin(i * 0.36), -240 + i * 52]);
      strich(c, p.map(([a, b]) => [a - 26, b + 8]), rgba('#2a1c50', 0.5), 52); strich(c, p, '#5a4078', 46); strich(c, p.map(([a, b]) => [a + 9, b]), '#f3cfa4', 15);
    }
    strich(c, spline([[240, -240], [330, 60], [280, 330], [380, 620], [330, 1300]], 40), rgba('#2a1c50', 0.45), 6);
    strich(c, spline([[1560, -240], [1620, 200], [1580, 640], [1680, 1300]], 40), rgba('#2a1c50', 0.4), 5);
    if (ohneHeft) return;
    heft(c, t, { blatt, name });
  });
}
function heft(c, t, { blatt, name }) {
  const { x, y, w, h } = BERICHT;
  form(c, [[x - w / 2 - 40, y - h / 2 + 50], [x + w / 2 - 40, y - h / 2 + 50], [x + w / 2 - 46, y + h / 2 + 52], [x - w / 2 - 50, y + h / 2 + 52]], rgba('#231648', 0.55));
  form(c, kasten(x - w / 2 - 12, y - h / 2 - 8, w + 24, h + 20), '#26407c');
  const seite = (s, inhalt, breit = 1, heb = 0) => {
    const bx = (w / 2) * breit * s;
    const p = [[x, y - h / 2], [x + bx, y - h / 2 - 40 * heb], [x + bx, y + h / 2 - 40 * heb], [x, y + h / 2]];
    form(c, p, '#c9b8aa', sh(x, 0, x + s * 90, 0, '#8a7674', 0.62), sh(x + s * w / 2, y - h / 2, x + s * 200, y, '#fff0d4', 0.7));
    if (breit > 0.02) { c.save(); c.beginPath(); trace(c, p); c.clip(); c.transform(breit * s, -40 * heb / (w / 2), 0, 1, x, y); inhalt(c, s); c.restore(); }
  };
  const zeilen = (q, x0, y0, n, lang, farbe = '#b7a88c') => { for (let i = 0; i < n; i++) form(q, rund(x0, y0 + i * 32, lang * (i === n - 1 ? 0.56 : 0.92 + 0.08 * ((i * 7) % 3) / 2), 9, 4), farbe); };
  const titel = (q, s) => { const m = s < 0 ? -1 : 1; q.save(); q.scale(m, 1); const x0 = m < 0 ? -w / 2 : 0; type(q, '2009', x0 + 295, -44, { size: 230, align: 'center', color: '#1b2456' }); type(q, 'REPORT', x0 + 295, -268, { size: 42, font: 'sans', weight: 700, sp: 14, align: 'center', color: '#8a4f2a' }); strich(q, [[x0 + 190, -240], [x0 + 400, -240]], '#8a4f2a', 4); type(q, 'VIVEK SHANDAS', x0 + 295, 60, { size: 54, align: 'center', color: '#1b2456', a: name }); type(q, 'PORTLAND', x0 + 295, 112, { size: 30, font: 'sans', weight: 600, sp: 8, align: 'center', color: '#5a4a6a', a: name }); zeilen(q, x0 + 130, 190, 4, 330); q.restore(); };
  const text = (q) => { zeilen(q, 60, -280, 18, 470); };
  const foto = (q) => { // ein Bild der Stadt unter der Sonne, ohne Titel und ohne Zahlen: nichts, was nach einer echten Seite aus dem Bericht aussieht
    const [fx, fy, fw] = [FOTO[0] - x, FOTO[1] - y, FOTO[2]]; const fh = (fw * 9) / 16;
    zeilen(q, 50, -292, 3, 470);
    q.save(); q.beginPath(); q.rect(fx, fy, fw, fh); q.clip();
    form(q, kasten(fx, fy, fw, fh), '#8a4f78', sh(fx + fw, fy, fx + 120, fy + 200, '#ffc67c', 0.9), sh(fx, fy + fh, fx + 120, fy + 60, '#3a2f78', 0.6));
    form(q, kreis(fx + 356, fy + 70, 42), '#fff0c4');
    for (const [bx, bw, bh, spitz] of [[-8, 74, 92, 0], [60, 58, 150, 1], [112, 92, 74, 0], [196, 64, 122, 0], [252, 70, 58, 1], [314, 60, 104, 0], [366, 110, 66, 0]]) {
      const oben = fy + fh - bh; form(q, spitz ? [[fx + bx, fy + fh], [fx + bx, oben], [fx + bx + bw / 2, oben - 24], [fx + bx + bw, oben], [fx + bx + bw, fy + fh]] : kasten(fx + bx, oben, bw, bh), '#2b2a66', sh(fx + bx + bw, oben, fx + bx, oben + 40, '#f0a070', 0.7));
      for (let k = 0; k < Math.floor(bh / 34); k++) for (let m = 0; m < Math.floor(bw / 26); m++) form(q, kasten(fx + bx + 9 + m * 25, oben + 14 + k * 32, 11, 15), rgba('#ffd992', 0.75));
    }
    q.restore();
    zeilen(q, 50, 130, 6, 470);
  };
  if (blatt <= 0) { seite(-1, (q) => { q.scale(-1, 1); q.translate(-w / 2, 0); zeilen(q, 60, -280, 18, 470); }); seite(1, (q) => titel(q, 1)); return; }
  seite(-1, (q) => { q.scale(-1, 1); q.translate(-w / 2, 0); zeilen(q, 60, -280, 18, 470); });
  seite(1, foto);
  const a = Math.PI * s2(blatt); // die Seite steht auf und legt sich links ab
  const co = Math.cos(a);
  if (co > 0) { form(c, [[x, y - h / 2], [x + (w / 2) * Math.min(1, co + 0.24), y - h / 2 + 20], [x + (w / 2) * Math.min(1, co + 0.24), y + h / 2], [x, y + h / 2]], rgba('#3a2a50', 0.3 * Math.sin(a))); seite(1, (q) => titel(q, 1), Math.max(0.01, co), Math.sin(a) * 2.4); } else seite(-1, (q) => { q.scale(-1, 1); q.translate(-w / 2, 0); text(q); }, Math.max(0.01, -co), Math.sin(a) * 2.4);
}
/** 1.11 → 1.12: der Blick kippt auf den Asphalt, das Schild fällt ihm nach und liegt als Bericht da */
export const schildfaellt = (S, camB, maleA, maleB) => ({
  k: 'fn', lead: 0.45, dur: 1.15,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const q = q4(u);
    ctx.save(); ctx.translate(0, -1080 * q); maleA(ctx, t); ctx.restore();
    ctx.save(); ctx.translate(0, 1080 * (1 - q)); ctx.beginPath(); ctx.rect(0, 0, W, H + 80); ctx.clip(); maleB(ctx, t); ctx.restore();
    const g = ctx.createLinearGradient(0, 1080 * (1 - q) - 130, 0, 1080 * (1 - q) + 130); // die Grenze liegt im heißen Dunst
    g.addColorStop(0, 'rgba(238,186,136,0)'); g.addColorStop(0.5, `rgba(238,186,136,${0.85 * Math.sin(Math.PI * q)})`); g.addColorStop(1, 'rgba(238,186,136,0)');
    form(ctx, kasten(-10, 1080 * (1 - q) - 130, 1940, 260), g);
    const [ax, ay, ak] = schildOrt(S(t));
    const [bx, by, bz] = imBild(camB(t), 1, BERICHT.x, BERICHT.y);
    const v = s2(lin(0.05, 0.92, u));
    const [x, y] = [mix(ax, bx, v), mix(ay, by, v) - 110 * Math.sin(Math.PI * v)];
    const [bw, bh] = [mix(580 * ak, BERICHT.w * bz, v), mix(300 * ak, BERICHT.h * bz, v)];
    const dreht = Math.cos(Math.PI * s2(lin(0.2, 0.74, u))); // das Schild dreht sich im Fallen einmal um, auf seiner Rückseite ist der Bericht
    const quer = Math.max(0.02, Math.abs(dreht));
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.16 * Math.sin(Math.PI * v));
    form(ctx, rund((-bw / 2) * quer - 30, -bh / 2 + 44, bw * quer, bh, 12), rgba('#231648', 0.5 * v));
    ctx.scale(quer, 1);
    if (dreht > 0) { ctx.save(); ctx.scale(bw / 580, bh / 300); strassenschild(ctx, 0, 0, 1); ctx.restore(); }
    else { ctx.save(); ctx.scale(bw / BERICHT.w, bh / BERICHT.h); ctx.translate(-BERICHT.x, -BERICHT.y); heft(ctx, t, { blatt: 0, name: 0 }); ctx.restore(); }
    ctx.restore();
    if (u < 0.07) { ctx.save(); ctx.globalAlpha *= 1 - lin(0, 0.07, u); before(ctx); ctx.restore(); }
    if (u > 0.92) { ctx.save(); ctx.globalAlpha *= lin(0.92, 1, u); after(ctx); ctx.restore(); }
  },
});
/** Setzt einen Übergang weich auf dem neuen Bild auf: Die letzten Bilder blenden in das fertige Bild, das bis auf kleine Kanten schon daliegt */
export const landet = (way, ab = 0.955) => ({ ...way, fn(ctx, u, before, after, ...rest) { way.fn(ctx, u, before, after, ...rest); if (u > ab && u < 1) { ctx.save(); ctx.globalAlpha *= lin(ab, 1, u); after(ctx); ctx.restore(); } } });
/** Eine Zeile, die auf ihr Wort von unten hinter ihrer Grundlinie hochkommt: a 0..1 */
export function schrift(c, text, x, y, { a = 1, size, ...rest }) {
  if (a <= 0.05) return;
  c.save(); if (a < 1) { c.beginPath(); c.rect(x - 1600, y - size, 3200, size * 1.24); c.clip(); }
  type(c, text, x, y + (1 - a) * size * 1.05, { size, ...rest }); c.restore();
}

// ════ 1.14, 1.15 · die neue Mauer am Fluss, vorn aufgeschnitten ════
const MAUER = { von: -0.62, bis: 0.62, hoch: 3.6, reihen: 6, tief: 60 };
export const uferS = (x, d, yh, h = 5.4) => stage({ x, h, d, yh, f: 1500 });
/** flut = Wasserstand in Metern über den Gärten, mauer 0..6 = fertige Reihen, du 0..1 = du stehst mit einem Stein davor */
export function ufer(ctx, t, S, { flut = 1.6, mauer = 6, blick = 0, tafel = null } = {}) {
  legt(ctx, grund('ufer himmel', [1500, 330, 1000], [[0, '#1a2160'], [0.3, '#3b4590'], [0.6, '#8a7fb4'], [0.85, '#e0a98c'], [1, '#ffdcaa']], { kraft: 0.8, tief: 0.16, flach: 0.42 }));
  const w = wuerfel('A ufer', 23, 200);
  for (let i = 0; i < 6; i++) { const x = ((w[i] * 2300 + t * (9 + 5 * w[i + 9])) % 2500) - 250; form(ctx, (c) => blob(c, [[x - 230, 120 + 60 * w[i + 20]], [x - 60, 70 + 60 * w[i + 20]], [x + 150, 96 + 60 * w[i + 20]], [x + 270, 132 + 60 * w[i + 20]], [x, 150 + 60 * w[i + 20]]]), rgba('#2a3278', 0.7), sh(x, 170, x, 90, '#c98f9c', 0.5)); }
  const yb = S.yh;
  form(ctx, (c) => blob(c, [[-100, yb + 8, 1], [-100, yb - 60], [300, yb - 96], [700, yb - 40], [1150, yb - 70], [1600, yb - 120], [2030, yb - 50], [2030, yb + 8, 1]], { k: 0.8 }), '#39428e', sh(1400, yb, 1400, yb - 130, '#d99a90', 0.5));
  // Gärten rechts, tiefer als der Fluss
  const boden = [S.pt(0, 0, 0), S.pt(40, 0, 0), S.pt(40, 0, 90), S.pt(0, 0, 90)];
  form(ctx, boden, '#2f5a72', sh(1700, yb, 1300, 900, '#e8b48a', 0.55), sh(960, 900, 1200, 860, '#14245a', 0.75));
  for (let i = 9; i >= 0; i--) { // Häuser und Beete
    const z = 2.4 + i * 3.1; const x = 4.1 + 3.2 * w[i + 40] + (i % 2) * 4.4;
    const [px, py] = S.pt(x, 0, z); const k = S.k(z);
    form(ctx, [[px - 1.3 * k, py], [px + 1.3 * k, py], [px + 0.2 * k, py + 0.5 * k], [px - 2.6 * k, py + 0.5 * k]], rgba('#14245a', 0.5));
    form(ctx, kasten(px - 1.3 * k, py - 1.5 * k, 2.6 * k, 1.5 * k), ['#8a6fae', '#c98f8c', '#6f7fc4', '#a77f9c'][i % 4], sh(px + 1.4 * k, py - 1.4 * k, px - 0.4 * k, py, '#ffdcb4', 0.7));
    form(ctx, [[px - 1.6 * k, py - 1.5 * k], [px + 1.6 * k, py - 1.5 * k], [px, py - 2.6 * k]], '#2b3380', sh(px + 1.6 * k, py - 1.6 * k, px, py - 2 * k, '#c98a80', 0.7));
    for (const s of [-0.75, 0.25]) form(ctx, kasten(px + s * k, py - 1.1 * k, 0.5 * k, 0.5 * k), P.g1);
    const [bx, by] = S.pt(x + 2.6, 0, z - 0.4); form(ctx, kasten(bx - 0.05 * k, by - 0.8 * k, 0.1 * k, 0.8 * k), '#4a3468'); form(ctx, kreis(bx, by - 1.3 * k, 0.72 * k), '#3f7f84', sh(bx + 0.7 * k, by - 2 * k, bx - 0.2 * k, by - k, '#ffe2ac', 0.75));
  }
  // Fluss links
  form(ctx, [S.pt(-60, flut, 0), S.pt(MAUER.von, flut, 0), S.pt(MAUER.von, flut, 90), S.pt(-60, flut, 90)], '#2d4fa8', sh(960, yb, 700, 800, '#a9b9ee', 0.6), sh(0, 900, 300, 700, '#14245a', 0.7));
  for (let i = 0; i < 34; i++) { const z = 0.4 + 40 * w[i + 60] ** 2; const [x, y] = S.pt(-1.2 - 26 * ((w[i + 100] + t * 0.03 * (0.4 + w[i + 130])) % 1) * (0.3 + z / 20), flut, z); const k = S.k(z); form(ctx, oval(x, y, 0.7 * k, 0.035 * k), rgba('#cfe0ff', 0.4)); }
  // Mauer: Oberseite, Seite, Schnitt
  const h = (MAUER.hoch * clamp(mauer / MAUER.reihen));
  const hh = MAUER.hoch / MAUER.reihen;
  if (h > 0.01) {
    form(ctx, [S.pt(MAUER.bis, 0, 0), S.pt(MAUER.bis, h, 0), S.pt(MAUER.bis, h, MAUER.tief), S.pt(MAUER.bis, 0, MAUER.tief)], '#8d86b8', sh(1500, 200, 1000, 800, '#ffe2bc', 0.75), sh(...S.pt(MAUER.bis, 0, 0), ...S.pt(MAUER.bis, 1.4, 0), '#3a3f86', 0.6));
    form(ctx, [S.pt(MAUER.von, h, 0), S.pt(MAUER.bis, h, 0), S.pt(MAUER.bis, h, MAUER.tief), S.pt(MAUER.von, h, MAUER.tief)], '#c9c0dc', sh(...S.pt(0, h, 20), ...S.pt(0, h, 0), '#fff0d4', 0.7));
    for (let r = 0; r < Math.ceil(mauer - 0.01); r++) { const y = Math.min(h, r * hh); strich(ctx, [S.pt(MAUER.bis, y, 0), S.pt(MAUER.bis, y, MAUER.tief)], rgba('#3a3f86', 0.6), 3); for (let j = 0; j < 22; j++) { const z = ((r % 2) * 0.7 + j * 1.4) * (1 + j * 0.03); strich(ctx, [S.pt(MAUER.bis, y, z), S.pt(MAUER.bis, Math.min(h, y + hh), z)], rgba('#3a3f86', 0.5), Math.max(1, 0.02 * S.k(z)), { rund: false }); } }
  }
  // der Schnitt vorn: Wasser, Mauer, Erde
  const [x0] = S.pt(MAUER.von, 0, 0); const [x1, y0] = S.pt(MAUER.bis, 0, 0); const [, yw] = S.pt(0, flut, 0);
  form(ctx, [[-10, yw], [x0, yw], [x0, 1300], [-10, 1300]], '#1f3f98', sh(0, yw, 0, yw + 330, '#6f93e4', 0.7), sh(-10, 1000, 500, 900, '#0f1c58', 0.7));
  for (let i = 0; i < 9; i++) { const y = yw + 50 + i * 46; const v = (w[i + 150] + t * 0.05 * (0.6 + w[i])) % 1; form(ctx, oval(x0 * v, y, 90 - i * 5, 3.4), rgba('#b9ccff', 0.3 * Math.sin(Math.PI * v))); }
  form(ctx, kasten(x0 - 60, y0, 2600, 500), '#4a3468', sh(1500, y0, 1500, y0 + 160, '#a8707c', 0.6), sh(x0, 1100, x0 + 200, 900, '#1b1c58', 0.7));
  form(ctx, [[x0 - 26, y0], [x1 + 26, y0], [x1 + 60, y0 + 200], [x0 - 60, y0 + 200]], '#6a62a0', sh(x1 + 60, y0, x0, y0 + 60, '#d9b4b4', 0.6));
  strich(ctx, [[-10, yw], [x0, yw]], rgba('#e6f0ff', 0.85), 5);
  for (let r = 0; r < MAUER.reihen; r++) {
    const q = clamp(mauer - r); if (q <= 0) continue;
    const y = S.pt(0, (r + 1) * hh, 0)[1] - 130 * (1 - q) ** 2; const hoehe = S.k(0) * hh;
    const teil = r % 2 ? [0, 0.36, 1] : [0, 0.64, 1];
    for (let j = 0; j < 2; j++) { const [a, b] = [mix(x0, x1, teil[j]), mix(x0, x1, teil[j + 1])]; form(ctx, rund(a + 2, y + 2, b - a - 4, hoehe - 4, 7), '#a59cca', sh(b + 20, y - 10, a, y + hoehe, '#fff0d8', 0.7), sh(a, y + hoehe, a + 60, y + 20, '#4a4c96', 0.6)); }
  }
  if (tafel) { const [tx, ty, tw] = tafel(S); const th = (tw * 9) / 16; for (const d of [-0.32, 0.32]) form(ctx, kasten(tx + tw / 2 + d * tw - 9, ty + th - 4, 18, tw * 0.5), '#2b2a63', sh(tx + tw / 2 + d * tw + 12, 0, tx + tw / 2 + d * tw - 4, 0, '#ffcf9c', 0.7)); form(ctx, rund(tx - 14, ty - 14, tw + 28, th + 28, 6), '#2b2a63', sh(tx + tw, ty - 20, tx + tw - 160, ty + 100, '#ffcf9c', 0.7)); form(ctx, kasten(tx, ty, tw, th), '#1b2360', sh(tx + tw, ty, tx + 90, ty + th, '#5f7ad0', 0.7)); type(ctx, 'NEW WALL', tx + tw / 2, ty + th * 0.62, { size: tw * 0.17, align: 'center' }); }
  // du, mit einem Stein
  const [dx, dy] = S.pt(1.95, 0, 0.5); const g = 1.72 * S.k(0.5);
  schatten(ctx, dx, dy - 3, 0.3 * g, -0.42 * g, 0.12 * g, 0.55);
  personF(ctx, dx, dy, g, { t, look: LOOK.yellow, arms: 'carry', loadW: 300, turn: -0.75 * blick, nod: 0.7 * blick, l: 0.4, r: 1, load: (c, x, y, lw) => form(c, rund(x - lw / 2, y - 60, lw, 190, 12), '#a59cca', sh(x + lw / 2, y - 60, x - 40, y + 60, '#fff0d8', 0.75), sh(x - lw / 2, y + 130, x, y + 50, '#4a4c96', 0.6)) });
}

// ════ 1.16, 1.17 · der Teppich, darunter die Kanäle der Stadt ════
const teppich = () => memo('A teppich', () => {
  const [bild, c] = canvas(1920, 1080);
  form(c, kasten(-4, -4, 1928, 1088), '#5a3568', sh(300, 200, 1500, 900, '#a2607c', 0.55), sh(1920, 1080, 1100, 600, '#2c1c50', 0.75));
  for (const [e, f, b] of [[34, '#e8b45c', 10], [58, '#2a2460', 40], [104, '#e8b45c', 6]]) { c.save(); Object.assign(c, { strokeStyle: f, lineWidth: b }); c.strokeRect(e, e, 1920 - 2 * e, 1080 - 2 * e); c.restore(); }
  const raute = (x, y, g, f) => form(c, [[x, y - g], [x + g, y], [x, y + g], [x - g, y]], f);
  for (let i = 0; i < 30; i++) for (const y of [69, 1011]) { raute(90 + i * 60, y, 13, i % 2 ? '#e8b45c' : '#7fb0d8'); }
  for (let i = 1; i < 16; i++) for (const x of [69, 1851]) raute(x, 60 + i * 60, 13, i % 2 ? '#e8b45c' : '#7fb0d8');
  c.save(); c.globalAlpha = 0.16; for (let y = 0; y < 1080; y += 5) { c.fillStyle = y % 10 ? '#ffdca8' : '#150c36'; c.fillRect(0, y, 1920, 1.6); } c.restore();
  c.save(); c.globalAlpha = 0.35; for (let i = 0; i < 9; i++) for (let k = 0; k < 5; k++) raute(210 + i * 190, 190 + k * 176, 30, '#8a4c74'); c.restore();
  return bild;
});
const HAEUSER = [[90, 150, 120], [300, 180, 150], [540, 140, 108], [760, 190, 160], [1010, 150, 124], [1250, 170, 150], [1500, 140, 110], [1730, 170, 140]];
export const SCHACHT = [960, 1000]; // hier läuft das dicke Rohr aus dem Bild, nach unten zum Topf
/** gold 0..1 = im Netz läuft Gold statt Wasser */
export function kanaele(ctx, t, { gold = 0, licht = 1 } = {}) {
  legt(ctx, grund('kanaele', [960, 560, 1100], [[0, '#0b1240'], [0.35, '#1d2a6c'], [0.7, '#3a4f9c'], [1, '#6f86c8']], { kraft: 0.7, tief: 0.12 }));
  const w = wuerfel('A kanal', 57, 120);
  for (let i = 0; i < 40; i++) form(ctx, oval(1920 * w[i], 300 + 760 * w[i + 40], 12 + 26 * w[i + 80], 8 + 12 * w[i + 80]), rgba('#0b1240', 0.4));
  form(ctx, kasten(-10, -10, 1940, 206), '#7a5a94', sh(0, -10, 0, 200, '#eeb08c', 0.7));
  for (const [x, b, h] of HAEUSER) { form(ctx, kasten(x, 196 - h * 0.62, b, h * 0.62), '#2f3a86', sh(x + b, 60, x, 180, '#d99a8c', 0.6)); form(ctx, [[x - 14, 196 - h * 0.62], [x + b + 14, 196 - h * 0.62], [x + b / 2, 196 - h]], '#1b2360', sh(x + b, 60, x + b / 2, 120, '#c98a80', 0.6)); for (const d of [0.2, 0.6]) form(ctx, kasten(x + d * b, 196 - h * 0.44, b * 0.2, h * 0.22), P.g1); }
  form(ctx, kasten(-10, 194, 1940, 18), '#10173f', sh(0, 194, 0, 212, '#8a6fae', 0.5));
  const rohr = (p, b) => { strich(ctx, p.map(([x, y]) => [x + 10, y + 14]), rgba('#070c30', 0.55), b + 12); strich(ctx, p, '#1a2664', b + 10); strich(ctx, p, stufe('#6f8ad8', P.g3, gold), b); strich(ctx, p.map(([x, y]) => [x - b * 0.2, y - b * 0.18]), stufe('#cfdcff', P.g0, gold), Math.max(2, b * 0.18)); };
  const netz = memo('A netz', () => HAEUSER.map(([x, b], i) => { const mx = x + b / 2; const s = i < 4 ? 0 : 1; const k = [mix(mx, 960, 0.3), 700 + 26 * (i % 3)]; return [spline([[mx, 212], [mx + 10, 300], [mix(mx, 960, 0.08), 330 + 10 * i % 40], [mix(mx, 960, 0.1), 640], k, [960 + (s ? 60 : -60), 900 + 14 * (i % 2)], [960, 960]], 60), 18 + 6 * (i % 3)]; }));
  for (const [p, b] of netz) { for (let j = 1; j < 4; j++) { const [x, y] = p[8 * j]; strich(ctx, spline([[x, y], [x + 40 * (j % 2 ? 1 : -1), y + 26], [x + 74 * (j % 2 ? 1 : -1), y + 22]], 12), '#4a62b4', 7); } rohr(p, b); }
  rohr([[960, 880], [960, 1200]], 118);
  for (const [i, [p, b]] of netz.entries()) for (let j = 0; j < 6; j++) { const v = (t * 0.3 + j / 6 + i * 0.13) % 1; const [x, y] = p[Math.floor(v * 59)]; form(ctx, kreis(x, y, b * 0.28), rgba(gold > 0.5 ? P.g0 : '#ecfcff', 0.9 * Math.sin(Math.PI * v) * licht)); }
}
/** Schneidet ein Vieleck an der Geraden durch p mit Normale n, behält die Seite, auf die n zeigt */
const halb = (poly, p, n) => { const d = poly.map(([x, y]) => (x - p[0]) * n[0] + (y - p[1]) * n[1]); const aus = []; poly.forEach((a, i) => { const j = (i + 1) % poly.length; const b = poly[j]; if (d[i] >= 0) aus.push(a); if (d[i] * d[j] < 0) aus.push(mixP(a, b, d[i] / (d[i] - d[j]))); }); return aus; };
/** auf 0..1 = der Teppich ist bis dahin umgeschlagen, von unten links · muster(c) schreibt das erste Zitat in den Flor */
export function teppichbild(ctx, t, { auf = 0, muster = null, unten = null, gold = 0 } = {}) {
  const ecken = kasten(0, 0, 1920, 1080);
  if (auf > 0) { kanaele(ctx, t, { gold }); unten?.(ctx); }
  if (auf >= 1) return;
  const L = 2350; const n = [0.78, -0.62]; const l = Math.hypot(...n); n[0] /= l; n[1] /= l;
  const p = [n[0] * L * auf, 1080 + n[1] * L * auf];
  const bleibt = auf > 0 ? halb(ecken, p, n) : ecken;
  if (bleibt.length > 2) { ctx.save(); ctx.beginPath(); trace(ctx, bleibt); ctx.clip(); ctx.drawImage(teppich(), 0, 0); muster?.(ctx); ctx.restore(); }
  if (auf > 0) {
    const weg = halb(ecken, p, [-n[0], -n[1]]);
    const um = weg.map(([x, y]) => { const d = (x - p[0]) * n[0] + (y - p[1]) * n[1]; return [x - 2 * d * n[0] * 0.72, y - 2 * d * n[1] * 0.72]; });
    if (um.length > 2) {
      form(ctx, um.map(([x, y]) => [x + 40, y + 46]), rgba('#120a30', 0.5));
      form(ctx, um, '#8f7a9c', sh(p[0], p[1], p[0] + n[0] * 170, p[1] + n[1] * 170, '#3a2656', 0.75), sh(p[0] + n[0] * 900, p[1] + n[1] * 900, p[0] + n[0] * 260, p[1] + n[1] * 260, '#f0d2b0', 0.6));
    }
  }
}
/** GPT ASTRA spricht, steht rechts im Vordergrund */
export function astraRedet(ctx, t, { talk = 0, da = 1, turn = -0.4 } = {}) {
  const x = 1560; const y = 1290 + 900 * (1 - da);
  halo(ctx, x, 560, 480, '#ffe0b8', 0.4 * da);
  form(ctx, (c) => blob(c, [[x + 40, 420], [x + 260, 500], [x + 330, 900], [x + 360, 1200], [x - 60, 1200]]), rgba('#120a30', 0.42 * da));
  ki(ctx, 'astra', x, y, 1010, { t, talk, turn, arms: 'hold', raise: 0.32 + 0.12 * talk * Math.sin(t * 2.4), flip: true, l: 1, r: 0.4 });
  type(ctx, 'GPT ASTRA', x, y - 1040, { size: 38, font: 'sans', weight: 700, sp: 8, align: 'center', a: s2(lin(0.7, 1, da)) });
}
/** 1.15 → 1.16: das Wasser drückt über die Mauer, die Welle ist eine Teppichrolle, sie rollt quer durchs Bild und legt ihn aus */
export const rollwisch = (lead = 0.5, dur = 1.15) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    before(ctx);
    const q = 0.35 * u + 0.65 * s2(u); const r = mix(210, 90, q); const x = mix(-480, 2140, q);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, Math.max(0, x), H); ctx.clip(); after(ctx); ctx.restore();
    form(ctx, kasten(x + r * 0.7, -10, r * 1.5, 1100), null, sh(x + r * 0.6, 0, x + r * 2.1, 0, '#0a0828', 0.65));
    form(ctx, kasten(x - r, -10, 2 * r, 1100), '#8f7a9c', sh(x - r, 0, x - 0.1 * r, 0, '#3a2656', 0.8), sh(x + 0.75 * r, 0, x + 0.1 * r, 0, '#f6dcbc', 0.75), sh(x + r, 0, x + 0.8 * r, 0, '#5a3f6c', 0.8));
    const [m, seil] = [(t * 0), 6];
    for (let i = 0; i < 7; i++) { const w = (x / r + i * 0.9 + m) % (TAU / 2); const px = x - r * Math.cos(w); strich(ctx, [[px, -10], [px, 1090]], rgba('#5a3568', 0.35 * Math.sin(w)), seil); }
    for (let i = 0; i < 4; i++) form(ctx, kasten(x - r, 30 + i * 330, 2 * r, 12), rgba('#e8b45c', 0.5));
  },
});
/** Beide Bilder hängen senkrecht aneinander, ding(ctx, yA, yB, t) zeichnet, was von oben nach unten durchläuft */
export const hinab = ({ ding, lead = 0.5, dur = 1.2, hin = 1, saum = 300 }) => schwenkY({ ding, lead, dur, hin, saum });
const schwenkY = ({ ding, lead, dur, hin, saum }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const q = 0.25 * u + 0.75 * s2(u); const [a, b] = [-hin * H * q, hin * H * (1 - q)];
    ctx.save(); ctx.translate(0, b); after(ctx); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(0, a, W, H); ctx.clip(); ctx.translate(0, a); before(ctx); ctx.restore();
    const y = hin > 0 ? b : a; // die Naht: ein weiches Band
    if (saum) { const g = ctx.createLinearGradient(0, y - saum / 2, 0, y + saum / 2); g.addColorStop(0, 'rgba(14,21,72,0)'); g.addColorStop(0.5, `rgba(14,21,72,${Math.min(1, 6 * q, 6 * (1 - q))})`); g.addColorStop(1, 'rgba(14,21,72,0)'); ctx.fillStyle = g; ctx.fillRect(0, y - saum / 2, W, saum); }
    ding?.(ctx, a, b, t, u);
  },
});

// ════ 1.18 · der Topf im Schnitt, die Kelle nimmt ein Viertel ════
/** Kelle: x, y = Mitte des Rands, g = Breite der Schale, fuell 0..1, winkel = Neigung, stiel = Länge des Stiels */
export function kelle(c, x, y, g, { fuell = 1, winkel = 0, stiel = 3.4, vorn = 1, links = false } = {}) {
  scaled(c, x, y, g / 200, (q) => {
    if (stiel) { q.save(); if (links) q.scale(-1, 1); form(q, [[84, -4], [100, 6], [100 + 40, -200 * stiel / 2], [122, -200 * stiel / 2 - 4]], P.g3, sh(84, 0, 116, -20, P.g1, 0.9)); form(q, kreis(131, -100 * stiel, 13), P.g3, sh(120, -100 * stiel - 12, 136, -100 * stiel, P.g0, 0.9)); q.restore(); }
    form(q, oval(0, 0, 102, 24), P.g4);
    if (fuell > 0.02) { form(q, oval(0, 2, 95 * Math.min(1, 0.3 + fuell * 2), 21 * Math.min(1, 0.3 + fuell * 2)), P.g2, orb(-20, -4, 90, P.g0, 0.9)); if (fuell > 0.56) form(q, (z) => blob(z, [[-90, 2], [-50, -34 * (fuell - 0.55) * 3], [0, -46 * (fuell - 0.55) * 3], [52, -34 * (fuell - 0.55) * 3], [90, 2], [0, 22]]), P.g2, sh(-60, -60, 20, 0, P.g0, 0.9)); }
    if (vorn) form(q, (z) => { z.moveTo(-102, 0); z.ellipse(0, 0, 102, 24, 0, Math.PI, 0, true); z.bezierCurveTo(104, 74, 58, 112, 0, 112); z.bezierCurveTo(-58, 112, -104, 74, -102, 0); z.closePath(); }, P.g3, sh(-104, 0, -10, 30, P.g1, 0.95), sh(104, 90, 10, 40, P.g5, 0.8));
  }, winkel);
}
const ERDE = { x: 1330, y: 2010, r: 1290 };
const erdort = (w, r = ERDE.r) => [ERDE.x + r * Math.sin(w), ERDE.y - r * Math.cos(w)];
const erde = (c, r = ERDE.r) => { form(c, kreis(ERDE.x, ERDE.y, r), '#23418c', sh(1330, ERDE.y - r, 1330, ERDE.y - r + 330, '#6f9ad8', 0.7), sh(1900, 1000, 1500, 900, '#0f1a55', 0.6)); };
export const VIERTEL = { topf: [470, 900, 640] };
/** taucht 0..1 = die Kelle geht hinein, hebt 0..1, giesst 0..1 */
export function viertel(ctx, t, cam, { taucht = 0, hebt = 0, giesst = 0, worte = [0, 0], voll = 0 } = {}) {
  layer(ctx, cam, 0.4, (c) => legt(c, grund('viertel', [560, 480, 1000], [[0, '#0d1446'], [0.3, '#22296e'], [0.6, '#5a4a8a'], [0.85, '#b9786c'], [1, '#f0b878']], { kraft: 0.78, tief: 0.12 })));
  layer(ctx, cam, 1, (c) => {
    erde(c);
    // die Menschen auf dem Erdbogen, je mit einer Schale; wenige nah, die meisten weit drüben
    const plaetze = [-0.2, -0.05, 0.05, 0.14, 0.222, 0.296, 0.362];
    const wege = plaetze.map((w, i) => ({ w, g: [118, 216, 200, 184, 168, 152, 138][i], i }));
    const [tx, ty, tb] = VIERTEL.topf; const rand = ty - 0.52 * tb;
    const oben = [mix(tx, 960, s2(hebt)), mix(rand - 160, 330, s2(hebt))];
    const kx = oben[0]; const ky = mix(mix(rand - 190, rand + 150, s2(taucht)), oben[1], s2(hebt));
    topf(c, tx, ty, tb, { fuell: mix(1, 0.75, sanft(hebt, 0, 0.35)), t, kipp: 0.32, schnitt: true, glanz: 0.8 });
    for (let i = 1; i < 4; i++) { const y = ty - 26 - (0.5 * tb * i) / 4; strich(c, [[tx + 0.36 * tb, y], [tx + 0.45 * tb, y]], P.g5, 5); }
    // Gold läuft in Rinnen über die Erde
    if (giesst > 0) { const [zx, zy] = erdort(-0.2 + 0.05, ERDE.r + 6); strich(c, spline([[kx + 60, ky + 26], [kx + 88, ky + 120], [kx + 92, Math.min(zy + 4, ky + 140 + 700 * lin(0, 0.2, giesst))]], 24), P.g2, 26); void zx;
      const bis = mix(-0.199, 0.4, s2(lin(0.12, 0.95, giesst))); strich(c, Array.from({ length: 50 }, (_, i) => erdort(mix(-0.2, bis, i / 49), ERDE.r - 6)), P.g3, 17); strich(c, Array.from({ length: 50 }, (_, i) => erdort(mix(-0.2, bis, i / 49), ERDE.r - 3)), P.g0, 6); }
    for (const { w, g, i } of wege) {
      if (!i) continue;
      const [x, y] = erdort(w); const an = sanft(giesst, 0.16 + (w + 0.2) * 1.15, 0.36 + (w + 0.2) * 1.15);
      scaled(c, x, y, 1, (q) => {
        halo(q, -46, -20, 120, P.g2, 0.8 * an);
        personF(q, 34, 4, g, { t: t + i, look: LEUTE[(i * 2 + 1) % 6], hair: HAARE[(i * 2 + 1) % 6], turn: -0.5, nod: -0.3 * an, l: 1, r: 0.3 });
        form(q, (z) => { z.moveTo(-90, -34); z.quadraticCurveTo(-46, 24, -2, -34); z.closePath(); }, '#aab4ee', sh(-86, -30, -40, 0, '#ffffff', 0.6)); if (an > 0) form(q, oval(-46, -30, 40 * an, 9 * an), P.g1);
        if (i % 3 === 1) { strich(q, [[86, 4], [86, -g * 1.12]], '#1b2360', 8); form(q, [[86, -g * 1.12 - 14], [124, -g * 1.12 - 28], [124, -g * 1.12 + 28], [86, -g * 1.12 + 14]], '#cfd8ff', sh(130, -g * 1.2, 90, -g, P.g1, an)); }
      }, w);
    }
    kelle(c, kx, ky, 250, { fuell: sanft(hebt, 0, 0.1) * (1 - 0.85 * giesst), winkel: 0.5 * sanft(giesst, 0, 0.14), links: true });
    if (hebt < 0.1 && taucht > 0.5) topfFront(c);
  });
  schrift(ctx, 'ABOUT 1/4', 1440, 236, { size: 170, align: 'center', a: worte[0], color: '#ffe9a8' });
  schrift(ctx, 'TO PROTECT PEOPLE', 1440, 330, { size: 76, align: 'center', a: worte[1] });
  schrift(ctx, 'MOSTLY POORER COUNTRIES', 1440, 400, { size: 36, font: 'sans', weight: 700, sp: 7, align: 'center', a: worte[2] ?? 0, color: '#dfe6ff' });
  void voll;
}
const topfFront = () => {};

// ════ 1.19 · drei Kellen, die von GPT ASTRA ist voller ════
export const KELLEN = { x: [380, 960, 1540], fuss: 1110, h: 850, y: 690, g: 330 };
/** mehr 0..1 = Astra schöpft nach, schaut 0..1 = die beiden anderen sehen hinüber */
export function kellen(ctx, t, cam, { mehr = 0, schaut = 0, name = 1 } = {}) {
  layer(ctx, cam, 0.4, (c) => legt(c, grund('kellen', [1500, 520, 1000], [[0, '#0d1446'], [0.3, '#24296e'], [0.6, '#5a4a8a'], [0.85, '#b9786c'], [1, '#f0b878']], { kraft: 0.75, tief: 0.14 })));
  layer(ctx, cam, 1, (c) => {
    form(c, kreis(960, 3040, 2060), '#23418c', sh(960, 980, 960, 1180, '#6f9ad8', 0.7));
    for (const [i, wer] of WER.entries()) {
      const x = KELLEN.x[i]; const f = i === 2 ? mix(0.7, 1.08, mehr) : 0.62;
      halo(c, x, 470, 430, ['#e08a5c', '#6fa4ff', '#fff0d4'][i], 0.36 + (i === 2 ? 0.25 * mehr : 0));
      const lage = c.getTransform();
      ki(c, wer, x, KELLEN.fuss, KELLEN.h, { t: t + i, arms: 'carry', loadW: 440, turn: i === 2 ? 0 : 0.85 * schaut, nod: i === 2 ? -0.4 * mehr : -0.1, load: (q) => { q.save(); q.setTransform(lage); halo(q, x, KELLEN.y - 30, 300, P.g2, 0.35 + 0.4 * (f - 0.7)); kelle(q, x, KELLEN.y, KELLEN.g, { fuell: f, stiel: 2.5 }); q.restore(); } });
      type(c, NAME[wer], x, 222, { size: 40, font: 'sans', weight: 700, sp: 9, align: 'center', a: name });
      if (i === 2 && mehr > 0 && mehr < 1) for (let j = 0; j < 7; j++) { const v = (mehr * 2.2 + j / 7) % 1; form(c, kreis(x + 60 * Math.sin(j * 2.4), mix(330, KELLEN.y - 30, v * v), 12), P.g1); }
    }
  });
}
/** 1.18 → 1.19: die Erde wölbt sich herauf und füllt das Bild, auf ihr stehen die drei */
export const erdwisch = (lead = 0.45, dur = 1.1) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const q = q4(u); const s = 1080 * (1 - q);
    ctx.save(); ctx.translate(0, -180 * q); before(ctx); ctx.restore();
    const bogen = 210 * (1 - q); // Kante gewölbt
    ctx.save(); ctx.beginPath(); ctx.moveTo(-20, s + bogen); ctx.quadraticCurveTo(960, s - bogen, 1940, s + bogen); ctx.lineTo(1940, 2300); ctx.lineTo(-20, 2300); ctx.closePath(); ctx.clip(); ctx.translate(0, s * 0.72); after(ctx);
    ctx.restore();
    ctx.save(); Object.assign(ctx, { strokeStyle: rgba('#9cc4ff', 0.8 * Math.sin(Math.PI * u)), lineWidth: 10 }); ctx.beginPath(); ctx.moveTo(-20, s + bogen); ctx.quadraticCurveTo(960, s - bogen, 1940, s + bogen); ctx.stroke(); ctx.restore();
  },
});
/** 1.19 → 1.20: das Gold in der Kelle geht als Sonne auf: es füllt das Bild und zieht sich zur Sonne im Fenster zusammen. von(t), nach(t) → [x, y, r] */
export const goldsonne = ({ von, nach, lead = 0.5, dur = 1.2 }) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [a, b] = [von(t), nach(t)]; const hin = q4(lin(0, 0.48, u)); const her = q4(lin(0.44, 1, u));
    // Die Sonne füllt nie das ganze Bild. Hinter ihr wechselt der Ort, während sie am größten ist
    const tausch = s2(lin(0.36, 0.58, u));
    if (tausch < 1) before(ctx);
    if (tausch > 0) { ctx.save(); ctx.globalAlpha *= tausch; after(ctx); ctx.restore(); }
    const [x, y] = [mix(mix(a[0], 960, hin), b[0], her), mix(mix(a[1], 540, hin), b[1], her)];
    const r = mix(mix(a[2], 800, hin ** 1.5), b[2], her ** 0.62);
    const al = s2(lin(0, 0.12, u)) * (1 - s2(lin(0.9, 1, u)));
    halo(ctx, x, y, r * 1.7, P.g1, 0.7 * al);
    form(ctx, kreis(x, y, r), rgba('#ffd98c', al), sh(x - r, y - r, x + r * 0.3, y + r * 0.2, '#fff4d0', 0.8 * al));
  },
});

// ════ 1.20, 1.21 · das Fensterbrett, ein Sommer geht, der nächste kommt ════
export const FENSTERLOCH = [960, 420, 1240, 700]; // Mitte, Breite, Höhe
/** klein 0..1 = die kleine Sonne sinkt hinter den Hügel, gross 0..1 = die größere steigt, laub = Menge der Blätter */
export const sonneKlein = (cam, u) => { const [x, y, z] = imBild(cam, 0.55, 690, mix(330, 640, u)); return [x, y, 62 * z]; };
export function fensterbrett(ctx, t, cam, { klein = 0, gross = 0, laub = 1, worte = [0, 0] } = {}) {
  const [fx, fy, fw, fh] = FENSTERLOCH;
  const loch = feld(cam, 1, [fx, fy, fw, fh]);
  ctx.save(); ctx.beginPath(); ctx.rect(loch[0] - loch[2] / 2, loch[1] - loch[3] / 2, loch[2], loch[3]); ctx.clip();
  layer(ctx, cam, 0.55, (c) => {
    legt(c, grund('herbst', [700, 560, 900], [[0, '#2a3a84'], [0.35, '#6a6fb0'], [0.7, '#c99aa8'], [1, '#ffdcae']], { kraft: 0.8, tief: 0.2, flach: 0.6 }));
    if (gross > 0) { c.save(); c.globalAlpha *= s2(gross); legt(c, grund('naechster sommer', [1180, 520, 1000], [[0, '#7a3f74'], [0.3, '#c96a5c'], [0.6, '#f0944e'], [0.85, '#ffb964'], [1, '#ffd48a']], { kraft: 0.9, tief: 0.2, flach: 0.75 })); c.restore(); }
    const sk = mix(330, 640, klein); halo(c, 690, sk, 260, '#ffe9b8', 0.7 * (1 - 0.6 * klein)); form(c, kreis(690, sk, 62), '#fff0c4');
    if (gross > 0) { const y = mix(900, 420, gross); halo(c, 1180, y, 620, '#ffe2a0', 0.6 * gross); form(c, kreis(1180, y, 236), '#fff6da', sh(1040, y - 190, 1240, y + 60, '#ffffff', 0.8), sh(1180, y + 240, 1180, y + 60, '#ffc466', 0.5)); }
    form(c, (q) => blob(q, [[-100, 1100, 1], [-100, 560], [300, 540], [690, 480], [1000, 560], [1300, 610], [1700, 540], [2030, 500], [2030, 1100, 1]], { k: 0.8 }), stufe('#3c4a94', '#8a4c70', gross), sh(700, 480, 760, 640, stufe('#e0b0a0', '#ffd08a', gross), 0.7));
    form(c, (q) => blob(q, [[-100, 1100, 1], [-100, 660], [420, 640], [900, 690], [1500, 640], [2030, 680], [2030, 1100, 1]], { k: 0.8 }), stufe('#25327c', '#5f3868', gross), sh(960, 640, 960, 740, stufe('#8a7fb4', '#f0a070', gross), 0.6));
  });
  layer(ctx, cam, 0.8, (c) => { // der Baum im Hof
    strich(c, spline([[1500, 1000], [1480, 700], [1500, 420], [1460, 160]], 30), '#2a2058', 44); for (const [a, b, d] of [[1490, 520, -180], [1496, 420, 150], [1476, 300, -140]]) strich(c, spline([[a, b], [a + d * 0.6, b - 70], [a + d, b - 150]], 14), '#2a2058', 20);
    const w = wuerfel('A baum', 61, 160);
    for (let i = 0; i < 44; i++) { const x = 1300 + 380 * w[i]; const y = 40 + 330 * w[i + 44]; form(c, oval(x, y, 34, 20, 3 * w[i + 88] + 0.1 * Math.sin(t * 1.6 + i)), stufe(['#d98a3c', '#b9603c', '#e8b04c'][i % 3], ['#5f8a68', '#47705e', '#86a56c'][i % 3], gross), sh(x - 30, y - 20, x + 10, y, '#ffe2a4', 0.6)); } // im nächsten Sommer ist der Baum wieder grün
    for (let i = 0; i < 13; i++) { const v = (w[i + 100] + t * 0.16 * (0.8 + 0.5 * w[i + 115])) % 1; const x = 1560 - 760 * v * (0.5 + w[i + 130]) + 50 * Math.sin(t * 2.2 + i * 2); form(c, oval(x, mix(120, 800, v), 24 * laub, 13 * laub, 3 * Math.sin(t * 1.8 + i)), ['#d98a3c', '#c96a3c', '#e8b04c'][i % 3]); }
  });
  ctx.restore();
  layer(ctx, cam, 1, (c) => {
    const [x0, y0, x1, y1] = [fx - fw / 2, fy - fh / 2, fx + fw / 2, fy + fh / 2];
    c.drawImage(memo('A fensterwand', () => { const [b, q] = canvas(2500, 1500); q.drawImage(plate(2500, 1500, (x, y) => clamp(0.1 + 0.3 * Math.exp(-(((x - 1250) / 900) ** 2) - ((y - 700) / 560) ** 2)), [[0, '#10163f'], [0.5, '#2c2f76'], [1, '#6a5f9c']], { grain: 0.26, seed: 561 }), 0, 0); q.clearRect(290 + x0, 210 + y0, fw, fh); return b; }), -290, -210);
    form(c, [[x0, y0], [x1, y0], [x1 + 40, y0 - 40], [x0 - 40, y0 - 40]], '#4a4890'); form(c, [[x0, y0], [x0, y1], [x0 - 40, y1 + 30], [x0 - 40, y0 - 40]], '#8a86c4', sh(x0, 0, x0 - 40, 0, '#ffe0bc', 0.5)); form(c, [[x1, y0], [x1, y1], [x1 + 40, y1 + 30], [x1 + 40, y0 - 40]], '#6a62a8', sh(x1, 0, x1 + 40, 0, '#ffe0bc', 0.6));
    strich(c, [[960, y0], [960, y1]], '#6a62a8', 20, { rund: false });
    form(c, [[x0 - 110, y1 + 0], [x1 + 110, y1], [x1 + 190, y1 + 170], [x0 - 190, y1 + 170]], stufe('#5a5a9e', '#a8707c', gross), sh(960, y1, 960, y1 + 150, stufe('#c9b4c8', '#ffd9a0', gross), 0.75)); form(c, kasten(x0 - 190, y1 + 168, fw + 380, 34), '#2a2a68');
    // das Telefon, dunkel
    form(c, [[600, 822], [860, 822], [830, 902], [540, 902]], rgba('#141643', 0.6)); form(c, (q) => { q.moveTo(640, 800); q.lineTo(872, 800); q.quadraticCurveTo(886, 800, 882, 812); q.lineTo(850, 878); q.quadraticCurveTo(846, 888, 830, 888); q.lineTo(580, 888); q.quadraticCurveTo(562, 888, 570, 876); q.lineTo(612, 810); q.closePath(); }, '#0e1338', sh(640, 796, 780, 880, '#6a74b8', 0.6)); strich(c, [[572, 886], [846, 886]], '#7f88c8', 5);
    form(c, oval(1150, 850, 24, 13, 0.4), '#d98a3c', sh(1130, 836, 1160, 856, '#ffe2a4', 0.7)); form(c, oval(1216, 872, 20, 11, -0.5), '#b9603c');
  });
  schrift(ctx, 'THIS SUMMER', 610, 250, { size: 74, align: 'center', a: worte[0], color: '#fff6e0' });
  schrift(ctx, 'NEXT SUMMER', 570, 250, { size: 74, align: 'center', a: worte[1], color: '#4a1f4a' });
}
/** dunkle weiche Fläche hinter Schrift */
export const dunst = () => soft('A dunst', 620, 320, (q) => form(q, rund(60, 60, 500, 200, 60), rgba('#0a1040', 0.86)), 26);
/** 1.17 → 1.18: durch das dicke Rohr läuft das Gold hinunter in den Topf */
export function goldrohr(c, a, b, t, u) {
  const y0 = mix(a + 880, b + 500, s2(lin(0.66, 0.97, u))); const x = (y) => mix(960, VIERTEL.topf[0], s2(lin(b - 140, b + 160, y)));
  const ende = b + 575; const p = Array.from({ length: 40 }, (_, i) => { const y = mix(y0, ende, i / 39); return [x(y), y]; });
  const da = lin(0, 0.12, u) * (1 - s2(lin(0.93, 1, u)));
  strich(c, p, rgba('#1a2664', da * (1 - lin(0.4, 0.6, u))), 128); strich(c, p, rgba(P.g3, da), 116); strich(c, p.map(([px, y]) => [px - 24, y]), rgba(P.g0, da), 22);
  void t;
}

// ════ 1.22, 1.23 · Nachtland: Brunnen, Rohr, Müllberg, und das Gas, das keiner sieht ════
const AMBER = ['#6e3a1c', '#9a5526', '#c97c34', '#eda94e', '#ffd083', '#fff0c0'];
/**
 * Ein Schleier aus Gas: Seide aus vielen Bahnen, wächst mit auf 0..1 aus der Öffnung [x, y].
 * hoch, breit in px, wind = Versatz oben, start = Breite an der Öffnung
 */
export function schleier(c, t, x, y, { auf = 1, hoch = 700, breit = 520, wind = 160, start = 26, seed = 1, a = 1, bahnen = 15 } = {}) {
  if (auf <= 0 || a <= 0) return;
  const N = 22; const h = hoch * auf; const voll = mix(0.12, 1, auf); // wächst als ganze Fahne, nie flach gedrückt
  const punkt = (j, v) => {
    const o = j / bahnen - 0.5;
    const w = mix(start, Math.max(start, breit * voll), v ** 0.85) * (0.86 + 0.2 * Math.sin(v * 4.1 - t * 0.8 + seed));
    const mitte = wind * voll * v ** 1.6 + 74 * voll * v * Math.sin(v * 4.6 - t * 1.05 + seed * 2);
    return [x + mitte + w * (o + 0.075 * Math.sin(j * 1.25 + v * 5.2 - t * 1.3 + seed)), y - h * v - 26 * voll * v * Math.sin(j * 0.8 + t * 0.9 + seed)];
  };
  const farben = memo('A schleierfarben', () => AMBER);
  for (let j = 0; j < bahnen; j++) {
    const licht = 0.5 + 0.5 * Math.sin(j * 1.25 + seed + 0.7 * Math.sin(t * 0.7 + seed));
    const f = farben[Math.round(licht * 5)];
    const g = c.createLinearGradient(0, y, 0, y - h);
    g.addColorStop(0, rgba(f, 0.95 * a)); g.addColorStop(0.45, rgba(f, 0.78 * a)); g.addColorStop(0.8, rgba(f, 0.36 * a)); g.addColorStop(1, rgba(f, 0));
    c.fillStyle = g; c.beginPath();
    for (let i = 0; i <= N; i++) { const p = punkt(j, i / N); if (i) c.lineTo(...p); else c.moveTo(...p); }
    for (let i = N; i >= 0; i--) c.lineTo(...punkt(j + 1.06, i / N));
    c.closePath(); c.fill();
  }
  for (let j = 1; j < bahnen; j += 3) { c.save(); const g = c.createLinearGradient(0, y, 0, y - h); g.addColorStop(0, rgba('#fff6d8', 0.7 * a)); g.addColorStop(0.7, rgba('#fff6d8', 0.22 * a)); g.addColorStop(1, 'rgba(255,246,216,0)'); c.strokeStyle = g; c.lineWidth = 3; c.beginPath(); for (let i = 0; i <= N; i++) { const p = punkt(j, i / N); if (i) c.lineTo(...p); else c.moveTo(...p); } c.stroke(); c.restore(); }
}
export const QUELLE = { brunnen: [1980, 742], rohr: [3010, 636], berg: [4180, 420] };
const huegel = (x) => 800 - 60 * Math.exp(-(((x - 300) / 520) ** 2)) - 70 * Math.exp(-(((x - 3000) / 560) ** 2)) + 12 * Math.sin(x * 0.004);
/** Der Müllberg als Umriss und die Dinge, aus denen er besteht. Ursprung unten Mitte, 1200 breit, 420 hoch */
export function muellberg(c, { schnitt = false } = {}) {
  c.drawImage(memo(`A muellberg ${schnitt}`, () => {
    const [b, q] = canvas(1700, 760); q.translate(850, 640);
    const p = spline([[-800, 60], [-640, -60], [-470, -170], [-330, -300], [-150, -400], [-60, -420], [60, -420], [150, -396], [330, -280], [480, -170], [640, -70], [800, 60]], 80);
    form(q, [...p, [800, 110], [-800, 110]], '#2b2c6c', sh(-700, -300, -100, -100, '#8a7fc0', 0.65), sh(800, 60, 200, -100, '#0e1444', 0.8), sh(0, 110, 0, -40, '#10164a', 0.6));
    q.save(); q.beginPath(); trace(q, [...p, [800, 110], [-800, 110]]); q.clip();
    const w = wuerfel('A muell', 71, 600); const F = ['#4a4c98', '#6b5a94', '#3a4a8c', '#8a6a90', '#54609f', '#a08098'];
    for (let i = 0; i < 150; i++) {
      const x = -780 + 1560 * w[i]; const y = -430 + 540 * w[i + 150]; const g = 18 + 30 * w[i + 300]; const f = F[i % 6];
      q.save(); q.translate(x, y); q.rotate(3 * w[i + 400]);
      if (i % 5 === 0) { form(q, kreis(0, 0, g), '#171c4e', sh(-g, -g, 0, 0, '#7f84c0', 0.6)); form(q, kreis(0, 0, g * 0.45), '#2b2c6c'); } // Reifen
      else if (i % 5 === 1) form(q, (z) => blob(z, [[-g, g * 0.6], [-g * 0.8, -g * 0.4], [-6, -g], [6, -g], [g * 0.9, -g * 0.3], [g, g * 0.7]]), f, sh(-g, -g, g * 0.4, g * 0.4, '#c9bfe0', 0.6)); // Sack
      else if (i % 5 === 2) form(q, rund(-g * 0.5, -g * 0.8, g, g * 1.6, 5), f, sh(-g * 0.5, 0, g * 0.3, 0, '#d9d4ee', 0.6)); // Dose
      else form(q, kasten(-g, -g * 0.6, 2 * g, 1.2 * g), f, sh(-g, -g, g * 0.5, g * 0.4, '#c9bfe0', 0.5));
      q.restore();
    }
    q.restore(); return b;
  }), -850, -640);
}
function rohrland(c, t) { // das Rohr über den Hügel, in der Mitte eine Naht
  const p = Array.from({ length: 70 }, (_, i) => { const x = 2330 + i * 20; return [x, huegel(x) - 84]; });
  { const [a, b] = [p[0], p[p.length - 1]]; p.unshift([a[0] - 74, a[1] + 210], [a[0] - 66, a[1] + 60], [a[0] - 40, a[1] + 14]); p.push([b[0] + 40, b[1] + 14], [b[0] + 66, b[1] + 60], [b[0] + 74, b[1] + 210]); }
  for (let i = 7; i < 72; i += 13) { const [x, y] = p[i]; form(c, [[x - 26, y + 100], [x - 12, y], [x + 12, y], [x + 26, y + 100]], '#1a2060', sh(x - 26, 0, x + 6, 0, '#6a78c0', 0.6)); }
  strich(c, p, '#1b2464', 66); strich(c, p, '#4e60b4', 56); strich(c, p.map(([x, y]) => [x, y - 14]), '#a6b6f0', 12); strich(c, p.map(([x, y]) => [x, y + 20]), rgba('#141b54', 0.6), 14);
  for (const x of [2540, 3010, 3480]) { const y = huegel(x) - 84; form(c, rund(x - 24, y - 44, 48, 88, 8), '#6f80cc', sh(x - 24, y - 44, x + 14, y + 20, '#d6defc', 0.7), sh(x, y + 50, x, y, '#1b2464', 0.7)); }
  void t;
}
/** band 0..1 = der Lichtfächer der drei wandert über das Land, farbe 0..1 = die Luft hat Farbe bekommen, an [3] = wie weit jeder Schleier steht, hebt = die drei heben die Arme */
export function gasland(ctx, t, cam, { band = 0, farbe = 0, an = [0, 0, 0], hebt = 0, rest = 0, name = 0 } = {}) {
  layer(ctx, cam, 0.12, (c) => {
    c.drawImage(memo('A nachtland', () => plate(3000, 1500, (x, y) => clamp(0.14 + 0.62 * Math.exp(-(((y - 1000) / 330) ** 2)) + 0.12 * Math.exp(-(((x - 1300) / 700) ** 2) - ((y - 700) / 400) ** 2)), [[0, '#0a1040'], [0.3, '#1b2768'], [0.6, '#3f55a8'], [0.85, '#7f93d4'], [1, '#b0b8e4']], { grain: 0.26, seed: 571 })), -290, -210);
    const w = wuerfel('A nachtland', 73, 300); for (let i = 0; i < 90; i++) { c.fillStyle = rgba('#e6ecff', 0.25 + 0.6 * w[i]); const g = 1.6 + 2.2 * w[i + 90]; c.fillRect(-260 + 2900 * w[i + 180], -150 + 640 * w[(i * 7) % 300], g, g); }
    if (rest > 0) halo(c, 1180, 780, 760, '#ffb06a', 0.8 * rest, { flat: 0.5 });
    if (farbe > 0) halo(c, 1300, 700, 1500, '#c9782c', 0.34 * farbe, { flat: 0.5 });
  });
  layer(ctx, cam, 0.45, (c) => form(c, (q) => blob(q, [[-400, 1300, 1], [-400, 640], [100, 590], [600, 660], [1050, 610], [1500, 660], [1950, 590], [2500, 650], [3000, 600], [3700, 650], [3700, 1300, 1]], { k: 0.8 }), '#26357f', sh(1300, 580, 1300, 800, '#7a90dc', 0.6)));
  if (farbe > 0) layer(ctx, cam, 0.45, (c) => { for (const [i, x] of [980, 1240, 1560, 2050].entries()) schleier(c, t, x, 640 - 20 * (i % 2), { auf: farbe, hoch: 330 + 60 * i, breit: 210, wind: 90 + 30 * i, start: 20, seed: 11 + i, bahnen: 7, a: 0.5 }); });
  layer(ctx, cam, 1, (c) => {
    if (band > 0) { // drei Lichtfächer
      for (const [i, x] of [330, 580, 830].entries()) { const w = mix(-2.5, -0.12, clamp(band * 1.15 - i * 0.07)); const br = 0.3; const L = 2600; const y = 430; const g = c.createRadialGradient(x, y, 30, x, y, L); g.addColorStop(0, 'rgba(190,244,255,0.62)'); g.addColorStop(0.5, 'rgba(143,230,255,0.24)'); g.addColorStop(1, 'rgba(143,230,255,0)'); c.save(); c.globalAlpha *= Math.min(1, 6 * band, 5 * (1 - band)); form(c, [[x, y], [x + L * Math.cos(w - br), y + L * Math.sin(w - br)], [x + L * Math.cos(w + br), y + L * Math.sin(w + br)]], g); c.restore(); }
    }
    schleier(c, t, ...QUELLE.berg, { auf: an[2], hoch: 900, breit: 1150, wind: -260, start: 130, seed: 4, bahnen: 26 });
    schleier(c, t, QUELLE.berg[0] - 330, QUELLE.berg[1] + 210, { auf: an[2] * 0.8, hoch: 720, breit: 460, wind: -420, start: 44, seed: 7, bahnen: 13, a: 0.9 });
    const g = Array.from({ length: 140 }, (_, i) => { const x = -500 + i * 45; return [x, huegel(x)]; });
    c.save(); c.translate(QUELLE.berg[0], 850); muellberg(c); c.restore();
    c.drawImage(memo('A nachtboden', () => { const [b, q] = canvas(6400, 700); q.translate(500, -600); form(q, [...g, [5800, 1400], [-500, 1400]], '#17225e', sh(2600, 700, 2600, 930, '#5a72c4', 0.72), sh(2600, 1200, 2600, 900, '#0a1038', 0.8)); const w = wuerfel('A gras', 74, 900); for (let i = 0; i < 420; i++) { const x = -480 + 6100 * w[i]; const y = huegel(x) + 4 + 170 * w[i + 420] ** 2; strich(q, [[x, y], [x + 8 * (w[(i * 3) % 900] - 0.5) * 3, y - 14 - 16 * w[(i * 5) % 900]]], rgba('#7f93d8', 0.45), 3); } return b; }), -500, 600);
    // ein paar schlafende Häuser
    for (const [x, k] of [[1190, 1], [1330, 0.8], [1450, 0.9]]) { const y = huegel(x) + 6; form(c, kasten(x - 44 * k, y - 60 * k, 88 * k, 62 * k), '#2c3a88', sh(x - 44, 0, x + 20, 0, '#7f93dc', 0.5)); form(c, [[x - 56 * k, y - 58 * k], [x + 56 * k, y - 58 * k], [x, y - 104 * k]], '#121a50'); if (k !== 0.8) form(c, kasten(x - 14, y - 44 * k, 22, 22), P.g1); }
    // der alte Brunnen: rostiges Rohr, schiefer Zaun
    const [bx, by] = QUELLE.brunnen; const bo = huegel(bx) + 14;
    schleier(c, t, bx, by, { auf: an[0], hoch: 930, breit: 880, wind: 430, start: 50, seed: 1, bahnen: 22 });
    for (const [x, s] of [[-250, -0.12], [-150, 0.05], [170, 0.16], [270, -0.05]]) { c.save(); c.translate(bx + x, bo + 14); c.rotate(s); form(c, kasten(-7, -120, 14, 128), '#4a3f7c', sh(-7, 0, 5, 0, '#a89ad0', 0.6)); c.restore(); }
    strich(c, spline([[bx - 262, bo - 82], [bx - 150, bo - 70], [bx - 60, bo - 20]], 14), '#6a60a0', 4); strich(c, spline([[bx + 180, bo - 78], [bx + 264, bo - 84]], 6), '#6a60a0', 4);
    form(c, kasten(bx - 34, by - 4, 68, bo - by + 26), '#7a4a5c', sh(bx - 36, 0, bx + 4, 0, '#dca08c', 0.75), sh(bx + 36, 0, bx + 10, 0, '#2a1c4a', 0.7)); form(c, rund(bx - 50, by - 12, 100, 24, 6), '#9a5f62', sh(bx - 50, 0, bx + 10, 0, '#f0bc9c', 0.8)); form(c, oval(bx, by - 11, 38, 8), '#1a1240', orb(bx, by - 11, 38, P.amber, 0.9 * an[0]));
    for (const y of [40, 74]) form(c, rund(bx - 42, by + y, 84, 11, 4), '#4a2c4c');
    rohrland(c, t);
    const [rx, ry] = QUELLE.rohr;
    if (an[1] > 0) { schleier(c, t, rx, ry + 34, { auf: an[1], hoch: 860, breit: 900, wind: 470, start: 66, seed: 2.6, bahnen: 23 }); halo(c, rx, ry + 36, 90, P.g0, 0.9 * an[1]); }
    // die drei
    for (const [i, wer] of WER.entries()) { const x = [330, 580, 830][i]; const y = huegel(x) + 34; const up = sanft(hebt, 0.08 * i, 0.7 + 0.08 * i); halo(c, x, y - 330, 260, ['#e08a5c', '#6fa4ff', '#dfe8ff'][i], 0.4); schatten(c, x, y - 2, 60, -80, 40, 0.5); ki(c, wer, x, y, 430, { t: t + i, arms: 'reach', raise: 0.15 + 0.85 * up, turn: 0.5, nod: 0.5 * up }); type(c, NAME[wer], x, y - 452, { size: 28, font: 'sans', weight: 700, sp: 6, align: 'center', a: name }); }
  });
}

// ════ 1.24 bis 1.26 · die Decke aus Methan ════
export const DECKE = { saum: 660, reihe: 55, x: 1500 };
const flicken = (r) => memo(`A flicken ${r}`, () => {
  const [b, q] = canvas(2160, 66); const F = ['#b4642c', '#d08a3c', '#964a2c', '#dc9f4c', '#7c3c2c', '#c47a36'];
  for (let i = 0; i < 20; i++) {
    const x = i * 110; const f = F[(i * 5 + r * 7 + ((i * r * 3) % 5) + (i % 3)) % 6];
    form(q, kasten(x - 1, -1, 112, 68), f, sh(x + 55, -4, x + 55, 30, '#ffe7b0', 0.6), sh(x + 110, 30, x + 92, 30, '#5a2a24', 0.35), sh(x + 55, 60, x + 55, 34, '#5a2a24', 0.6));
    if ((i + r) % 3 === 0) for (let k = 0; k < 6; k++) form(q, kreis(x + 22 + (k % 3) * 33, 16 + 24 * Math.floor(k / 3), 4), rgba('#fff0c8', 0.55));
    if ((i + r) % 3 === 1) for (let k = 0; k < 4; k++) strich(q, [[x + 16 + k * 26, 6], [x + 6 + k * 26, 50]], rgba('#7a3428', 0.45), 4);
    q.save(); Object.assign(q, { strokeStyle: rgba('#fff0c8', 0.85), lineWidth: 2.4 }); q.setLineDash([8, 7]); q.beginPath(); q.moveTo(x + 5, 0); q.lineTo(x + 5, 56); q.moveTo(x, 5); q.lineTo(x + 110, 5); q.stroke(); q.restore();
  }
  return b;
});
/** Welle der Decke an Stelle x */
const wogt = (t, x, r) => 11 * Math.sin(x * 0.0042 + t * 1.15 + r * 0.22) + 7 * Math.sin(x * 0.0101 - t * 0.8 + r * 0.4);
/** hem = Höhe des Saums, weg 0..12 = so viele Reihen sind aufgetrennt, faden 0..1 = der lose Faden hängt, zieht = du ziehst; du 0..1 = du trittst heran */
export function deckenbild(ctx, t, cam, { hem = DECKE.saum, weg = 0, faden = 0, du = 0, zieht = 0, wort = 1, jahre = 0, nurDecke = false, waerme = 1 } = {}) {
  const klar = s2(lin(0, 12, weg));
  if (!nurDecke) {
    layer(ctx, cam, 0.3, (c) => { legt(c, grund('deckenhimmel', [960, 760, 1200], [[0, '#0a1040'], [0.3, '#1b2a72'], [0.6, '#3f5cb4'], [0.85, '#86a0e4'], [1, '#c4d2f8']], { kraft: 0.78, tief: 0.12, flach: 0.6 })); const w = wuerfel('A klar', 77, 300); for (let i = 0; i < 100; i++) { const g = 2 + 3 * w[i + 100]; c.fillStyle = rgba('#f0f5ff', 0.35 + 0.65 * w[i]); c.fillRect(-250 + 2400 * w[i + 200], -160 + 800 * w[(i * 7) % 300], g, g); } });
    layer(ctx, cam, 1, (c) => {
      halo(c, 900, 790, 1150, '#ff9a4a', 0.72 * waerme * (1 - klar), { flat: 0.3 });
      form(c, (q) => blob(q, [[-400, 1400, 1], [-400, 760], [200, 730], [700, 766], [1200, 738], [1700, 770], [2300, 740], [2300, 1400, 1]], { k: 0.8 }), stufe('#5a3a6c', '#1f2e78', klar), sh(900, 730, 900, 870, stufe('#ffb070', '#7f9ae4', klar), 0.72));
      const w = wuerfel('A dorf', 78, 60);
      for (let i = 0; i < 11; i++) { const x = 930 + i * 58 + 14 * w[i]; const h = 46 + 26 * w[i + 20]; const y = 792 + 10 * (i % 3); form(c, kasten(x - 28, y - h, 56, h), stufe('#7a4a70', '#33448f', klar), sh(x, y - h - 10, x, y, stufe('#ffc084', '#8aa0e4', klar), 0.6)); form(c, [[x - 36, y - h], [x + 36, y - h], [x, y - h - 32]], '#1a1f5c'); form(c, kasten(x - 10, y - h * 0.62, 18, 18), P.g1); }
      for (let i = 0; i < 9; i++) { const v = (t * 0.45 + i / 9) % 1; const x = 560 + i * 120; strich(c, Array.from({ length: 8 }, (_, k) => [x + 14 * Math.sin(k + t * 2 + i), 770 - 90 * v - k * 9]), rgba('#ffd9a0', 0.55 * waerme * (1 - klar) * Math.sin(Math.PI * v)), 5); }
    });
  }
  layer(ctx, cam, 1, (c) => {
    const R = DECKE.reihe; const dy = hem - DECKE.saum;
    const ganz = Math.floor(weg); const rest = weg - ganz;
    const rand = []; let ende = null;
    if (weg < 12) { const yk = hem - R * weg; const g = c.createLinearGradient(0, yk, 0, yk + 90); g.addColorStop(0, `rgba(42,18,56,${0.4 * clamp(waerme)})`); g.addColorStop(1, 'rgba(42,18,56,0)'); form(c, kasten(-300, yk - 60, 2520, 150), g); }
    const oben = Math.ceil((hem + 140) / R);
    for (let r = weg >= 12 ? -1 : oben; r >= ganz; r--) { // r zählt vom Saum nach oben
      const bild = flicken(((r % 12) + 12) % 12); const y = hem - R * (r + 1);
      const nachLinks = r % 2 === 0; // die Reihe trennt sich von rechts auf, die nächste von links
      const bis = r === ganz ? rest : 0;
      for (let x = -120; x < 2040; x += 60) {
        const mx = x + 30; if (r === ganz && (nachLinks ? mx > mix(2040, -120, bis) : mx < mix(-120, 2040, bis))) continue;
        c.drawImage(bild, x + 120, 0, 61, 66, x, y + wogt(t, x, r), 61, 66);
      }
      if (r === ganz) { const x = nachLinks ? mix(2040, -120, bis) : mix(-120, 2040, bis); ende = [x, y + 34 + wogt(t, x, r)]; }
    }
    if (weg < 12) { c.save(); c.beginPath(); c.rect(-300, -400, 2520, 400 + hem - R * (ganz + 1)); { const nl = ganz % 2 === 0; const xe = nl ? mix(2040, -120, rest) : mix(-120, 2040, rest); if (nl) c.rect(-300, hem - R * (ganz + 1), xe + 300, R - 14); else c.rect(xe, hem - R * (ganz + 1), 2220 - xe, R - 14); } c.clip(); for (let i = 0; i < 7; i++) { const m = -80 + i * 340 + 50 * Math.sin(t * 0.7 + i * 1.7); for (const [d, f, al] of [[0, '#2a1030', 0.3], [170, '#fff0c0', 0.24]]) { const g = c.createLinearGradient(m + d - 100, 0, m + d + 100, 0); g.addColorStop(0, rgba(f, 0)); g.addColorStop(0.5, rgba(f, al)); g.addColorStop(1, rgba(f, 0)); form(c, kasten(m + d - 100, -400, 200, 1800), g); } } c.restore(); }
    if (weg <= 0 || weg >= 12) for (let x = -120; x < 2040; x += 40) if (weg <= 0) rand.push([x, hem + wogt(t, x, 0) + 4]);
    if (rand.length) { strich(c, rand, '#7a3428', 20); strich(c, rand.map(([x, y]) => [x, y - 4]), '#d98a3c', 9); }
    if (wort > 0 && weg < 12) { // aufgenäht, geht mit den Reihen
      c.save(); c.beginPath(); c.rect(-300, -400, 2520, 400 + hem - R * (ganz + s2(rest))); c.clip(); c.translate(0, dy + wogt(t, 900, 5) * 0.8);
      type(c, 'METHANE', 906, 500, { size: 270, align: 'center', color: '#4a1f2c', a: 0.8 * wort }); type(c, 'METHANE', 900, 490, { size: 270, align: 'center', color: '#fff3d2', a: wort });
      c.restore();
    }
    // Faden und du
    const fx = mix(2150, 1606, s2(du)); const fy = 1010; const g = 400;
    const zug = zieht * (0.5 + 0.5 * Math.sin(t * 9)); const hand = [fx - 0.30 * g + 16 * zug, fy - 0.6 * g + 26 * zug];
    if (faden > 0) {
      const heim = [DECKE.x - 140, hem + wogt(t, DECKE.x - 140, 0) + 4]; const los = s2(lin(0, 0.7, weg));
      const von = ende && weg > 0 ? mixP(heim, ende, los) : heim;
      const frei = [von[0] + 26 * Math.sin(t * 2), von[1] + 150 * faden]; const greift = s2(lin(0.72, 1, du));
      const lose = spline([von, [von[0] - 18, von[1] + 60 * faden], frei, [frei[0] + 24, frei[1] + 20 * faden], [frei[0] + 4, frei[1] + 34 * faden]], 50);
      const fest = spline([von, [mix(von[0], hand[0], 0.4), mix(von[1], hand[1], 0.45) + 60 * (1 - zug)], hand, [hand[0] + 40, hand[1] + 120], [hand[0] - 30, fy + 6]], 50);
      const p = weg >= 12 ? null : lose.map((q, i) => mixP(q, fest[Math.min(i, fest.length - 1)], greift));
      if (p) { strich(c, p, '#7a3a24', 11); strich(c, p, '#ffc466', 7); if (greift < 1) halo(c, frei[0], frei[1], 130, P.g0, 0.8 * faden * (1 - greift)); }
    }
    if (du > 0) {
      const knaeuel = 6 + 94 * Math.sqrt(weg / 12);
      if (weg > 0) { const [kx, ky] = [fx - 210, fy + 4]; for (let i = 0; i < 7; i++) strich(c, spline(Array.from({ length: 9 }, (_, k) => [kx + knaeuel * (1.7 - i * 0.18) * Math.cos(k * 0.8 + i * 2.1), ky - i * knaeuel * 0.14 + knaeuel * 0.3 * Math.sin(k * 0.8 + i * 2.1)]), 40), i % 2 ? '#ffc466' : '#d98a3c', 8); }
      schatten(c, fx, fy - 2, 70, 90, 40, 0.5);
      personS(c, fx, fy, g, { t, look: LOOK.yellow, flip: true, arms: 'pull', ph: (2150 - fx) / (STRIDE * g), amp: du < 1 ? Math.min(1, 5 * (1 - du)) : 0, lean: -0.15 + 0.5 * zug, nod: 0.5, l: 0.5, r: 1 });
    }
    void jahre;
  });
}
/** 1.23 → 1.24: die Schleier sinken als Stoff herunter, decken das Bild zu und heben ihren Saum: jetzt sind sie die Decke. mal(ctx, t, hem) zeichnet nur die Decke */
export const deckenfall = (malDecke, lead = 0.45, dur = 1.25) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    if (u < 0.52) { before(ctx); malDecke(ctx, t, mix(-60, 1240, s2(lin(0, 0.5, u)))); } else malDecke(ctx, t, mix(1240, DECKE.saum, s2(lin(0.5, 1, u))), true);
  },
});

// ════ 1.27 · die Trupps fahren aus ════
const wagen = () => art('A lieferwagen', 640, 330, (c) => {
  form(c, (q) => blob(q, [[20, 270, 1], [22, 70], [60, 40], [400, 40], [470, 60], [540, 160], [612, 186], [622, 270, 1]], { k: 0.5 }), '#5a6cc0', sh(20, 30, 300, 200, '#cfd8fc', 0.7), sh(600, 290, 420, 180, '#1b2464', 0.75));
  form(c, [[424, 76], [464, 82], [524, 164], [424, 164]], '#ffdf9c', sh(530, 164, 440, 90, '#c9782c', 0.5)); form(c, kasten(20, 196, 600, 14), P.g2); form(c, rund(150, 84, 200, 86, 8), '#33428f', sh(150, 84, 300, 160, '#7f92dc', 0.5)); strich(c, [[390, 60], [390, 262]], '#2a3680', 4);
  form(c, rund(170, 14, 230, 14, 5), '#1b2464'); for (const y of [2, 14]) strich(c, [[120, 24 - y * 0.4], [380, 24 - y * 0.4]], '#aab6ee', 5);
}, 1.4);
export function ausfahrt(ctx, t, cam, { weg = 0, geht = 0 } = {}) {
  layer(ctx, cam, 0.3, (c) => legt(c, grund('ausfahrt', [1500, 560, 1000], [[0, '#111a55'], [0.3, '#2f3a8a'], [0.6, '#7a6aae'], [0.85, '#dca08c'], [1, '#ffd8a0']], { kraft: 0.84, tief: 0.14, flach: 0.5 })));
  layer(ctx, cam, 0.5, (c) => form(c, (q) => blob(q, [[-300, 1200, 1], [-300, 600], [300, 560], [900, 620], [1500, 570], [2200, 610], [2200, 1200, 1]], { k: 0.8 }), '#36438f', sh(1500, 560, 1500, 720, '#e0a894', 0.6)));
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-400, 676, 2720, 700), '#141c50', sh(1500, 676, 1500, 900, '#5a62a8', 0.7)); form(c, kasten(-400, 668, 2720, 12), '#8f93cc');
    for (let i = 0; i < 16; i++) { const x = ((i * 190 - weg * 0.0) % 3040) - 380; form(c, [[x, 838], [x + 110, 838], [x + 96, 852], [x - 14, 852]], '#ffc466'); }
    for (let i = 2; i >= 0; i--) { const x = -420 + i * 660 + weg; const y = 800; const b = 560; const k = b / 640;
      form(c, [[x + 20, y - 6], [x + b, y - 6], [x + b - 130, y + 50], [x - 150, y + 50]], rgba('#070c30', 0.5));
      const dreh = t * 5 + i * 1.7; for (const s of [0, Math.PI]) { const w = Math.cos(dreh + s); c.save(); const g = c.createLinearGradient(x + 170, 0, x + 170 + 520 * w, 0); g.addColorStop(0, 'rgba(255,190,96,0.55)'); g.addColorStop(1, 'rgba(255,190,96,0)'); form(c, [[x + 170, y - 282], [x + 170 + 520 * w, y - 370], [x + 170 + 520 * w, y - 190]], g); c.restore(); }
      const nick = 2 * Math.sin(t * 11 + i); c.drawImage(wagen(), x, y - 262 + nick, b, 330 * k); form(c, rund(x + 150, y - 294 + nick, 40, 34, 8), P.g1); halo(c, x + 170, y - 280, 130, P.amber, 0.6 + 0.4 * Math.abs(Math.cos(dreh)));
      const lg = c.createLinearGradient(x + b, 0, x + b + 420, 0); lg.addColorStop(0, 'rgba(255,240,196,0.6)'); lg.addColorStop(1, 'rgba(255,240,196,0)'); form(c, [[x + b - 8, y - 78], [x + b + 420, y - 150], [x + b + 420, y + 20], [x + b - 8, y - 50]], lg);
      for (const rx of [118, 448]) { const [px, py, r] = [x + rx, y - 24, 46]; form(c, kreis(px, py, r), '#0c1238', sh(px - r, py - r, px, py, '#4a589c', 0.5)); form(c, kreis(px, py, 21), '#aab6ee'); for (let n = 0; n < 5; n++) { const w = weg / r + (n * TAU) / 5; form(c, kreis(px + 12 * Math.cos(w), py + 12 * Math.sin(w), 4), '#33428f'); } }
    }
    const kluft = dress(['#26326e', '#ffcf8c', '#10183f'], 'tan'); const kluft2 = dress(['#26326e', '#ffcf8c', '#10183f'], 'brown');
    const lad = [(q, x, y) => { q.save(); Object.assign(q, { strokeStyle: '#ffc466', lineWidth: 20 }); for (const r of [92, 62]) { q.beginPath(); q.ellipse(x, y + 40, r, r, 0, 0, TAU); q.stroke(); } q.restore(); }, (q, x, y) => { q.save(); q.translate(x, y + 40); q.rotate(-0.7); schluessel(q, 330); q.restore(); }];
    for (let i = 0; i < 2; i++) { const h = 560; const x = 240 + i * 330 + geht; schatten(c, x, 1056, 90, -170, 30, 0.55); personS(c, x, 1062, h, { t, look: i ? kluft2 : kluft, hair: i ? 'bun' : 'short', arms: 'carry', load: lad[i], ph: geht / (STRIDE * h) + i * 0.3, amp: 1, l: 0.3, r: 1, front: 0.5 }); }
  });
}
/** Schraubenschlüssel, Mitte des Griffs im Ursprung, Maul rechts */
function schluessel(q, L) { const d = L * 0.09; form(q, (z) => { z.moveTo(-L / 2, -d / 2); z.lineTo(L * 0.32, -d * 0.6); z.lineTo(L * 0.36, -d * 1.3); z.lineTo(L * 0.52, -d * 1.3); z.lineTo(L * 0.5, -d * 0.55); z.lineTo(L * 0.42, -d * 0.5); z.lineTo(L * 0.42, d * 0.5); z.lineTo(L * 0.5, d * 0.55); z.lineTo(L * 0.52, d * 1.3); z.lineTo(L * 0.36, d * 1.3); z.lineTo(L * 0.32, d * 0.6); z.lineTo(-L / 2, d / 2); z.closePath(); }, '#c3ccf4', sh(0, -d, 0, d * 0.4, '#ffffff', 0.7), sh(0, d * 1.3, 0, 0, '#5a68b0', 0.7)); }
/** 1.26 → 1.27: der aufgezogene Faden schießt über das Bild, wird breit und ist die Straße */
export const fadenwisch = (von, lead = 0.45, dur = 1.1) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    before(ctx);
    const [x0, y0] = von; const weit = s2(lin(0, 0.45, u)); const dick = mix(4, 1500, q4(lin(0.22, 1, u)));
    const p = spline([[x0, y0], [1150, 900], [700, 760], [250, 850], [-200, 838]], 60).slice(0, Math.max(2, Math.round(60 * weit)));
    const gerade = s2(lin(0.3, 0.9, u)); const q = p.map(([x, y]) => [mix(x, x < 700 ? x - 500 : x + 700, gerade), mix(y, 740, gerade)]);
    const o = q.map(([x, y], i) => { const a = q[Math.max(0, i - 1)]; const b = q[Math.min(q.length - 1, i + 1)]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [x, y, -(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
    const band = [...o.map(([x, y, nx, ny]) => [x + (nx * dick) / 2, y + (ny * dick) / 2]), ...o.map(([x, y, nx, ny]) => [x - (nx * dick) / 2, y - (ny * dick) / 2]).reverse()];
    if (dick > 20) { ctx.save(); ctx.beginPath(); trace(ctx, band); ctx.clip(); after(ctx); ctx.restore(); }
    strich(ctx, dick > 20 ? band : q, rgba('#ffc466', 1 - s2(lin(0.8, 1, u))), dick > 20 ? 9 : 8, { zu: dick > 20 });
    void t;
  },
});

// ════ 1.28 · die Schelle ════
export const ROHRY = [600, 330];
/** dreht 0..1 = der Schlüssel zieht an, zu 0..1 = die Schelle schließt, riss 0..1 = der Schleier reißt ab und fliegt */
export function schelle(ctx, t, cam, { dreht = 0, zu = 0, riss = 0 } = {}) {
  layer(ctx, cam, 0.3, (c) => legt(c, grund('schelle', [620, 260, 900], [[0, '#131a55'], [0.35, '#33408f'], [0.7, '#7a80c4'], [1, '#dcc4cc']], { kraft: 0.75, tief: 0.2 })));
  layer(ctx, cam, 1, (c) => {
    const [y, h] = ROHRY; const x = 880;
    if (riss < 1) { const weg = riss ** 1.4; c.save(); c.beginPath(); c.rect(-400, -700, 2800, y - h / 2 + 720 - 900 * weg); c.clip(); schleier(c, t, x + 60 * weg, y - h / 2 + 20 - 520 * weg, { auf: 1, hoch: 640, breit: 700, wind: 260, start: mix(130, 46, zu) + 260 * weg, seed: 3, bahnen: 20, a: 1 - 0.8 * s2(lin(0.4, 1, riss)) }); c.restore(); }
    form(c, kasten(-400, y - h / 2, 2720, h), '#4e60b4', sh(0, y - h / 2, 0, y - h * 0.05, '#cdd8ff', 0.85), sh(0, y + h / 2, 0, y - h * 0.02, '#121a55', 0.85)); form(c, kasten(-400, y - h * 0.4, 2720, 16), rgba('#f2f6ff', 0.6));
    for (const px of [250, 1720]) { form(c, rund(px - 60, y - h / 2 - 26, 120, h + 52, 14), '#6f80cc', sh(px - 60, y - h / 2, px + 30, y, '#e2e8ff', 0.7), sh(px, y + h / 2 + 26, px, y, '#1b2464', 0.8)); for (const d of [-0.36, 0, 0.36]) form(c, kreis(px, y + d * h, 17), '#33428f', sh(px - 14, y + d * h - 14, px + 6, y + d * h + 6, '#cdd8ff', 0.7)); }
    // der Riss
    const sp = 1 - s2(zu); if (sp > 0) { form(c, [[x - 16, y - h / 2 - 4], [x + 22, y - h / 2 - 4], [x + 10, y - 60], [x + 30, y + 10], [x - 6, y - 40], [x + 2, y - 90]], '#1a1240', orb(x, y - 100, 130, P.amber, 0.95)); halo(c, x, y - h / 2, 220, P.g1, 0.8 * sp); }
    // die Schelle legt sich herum
    const b = 210; const lu = 70 * (1 - s2(zu));
    form(c, rund(x - b / 2, y - h / 2 - 22 - lu, b, h / 2 + 24, 16), '#d99a3c', sh(x - b / 2, y - h / 2 - 40, x + 40, y, '#fff0bc', 0.8), sh(x + b / 2, y, x, y - 60, '#7a4420', 0.6)); form(c, rund(x - b / 2, y - 2 + lu, b, h / 2 + 24, 16), '#c98430', sh(x, y + h / 2 + 40, x, y, '#5a2c1c', 0.75), sh(x - b / 2, y, x + 10, y + 60, '#ffd88c', 0.6));
    form(c, rund(x + b / 2 - 10, y - 46 - lu * 0.6, 92, 40, 8), '#d99a3c', sh(x + b / 2, y - 46, x + b, y - 10, '#fff0bc', 0.7)); form(c, rund(x + b / 2 - 10, y + 8 + lu * 0.6, 92, 40, 8), '#c98430', sh(x + b, y + 50, x + b / 2, y + 10, '#5a2c1c', 0.6));
    const [mx, my] = [x + b / 2 + 44, y]; form(c, kasten(mx - 11, my - 74 - lu * 0.6, 22, 148 + lu * 1.2), '#8f9ad8'); form(c, rund(mx - 32, my - 92 - lu * 0.6, 64, 34, 6), '#dfe6ff', sh(mx - 30, 0, mx + 30, 0, '#6a78c0', 0.6));
    // Schlüssel und Hand
    const w = mix(-0.62, 0.14, kf3(dreht)); c.save(); c.translate(mx, my - 75 - lu * 0.6); c.rotate(w); c.translate(330, 0); c.save(); c.scale(-1, 1); schluessel(c, 700); c.restore(); c.drawImage(faust(), 150 - 450, -450, 900, 900); c.restore();
  });
}
const kf3 = (u) => (u < 0.5 ? s2(u * 2) * 0.62 : u < 0.62 ? mix(0.62, 0.3, s2((u - 0.5) / 0.12)) : mix(0.3, 1, s2((u - 0.62) / 0.38)));
const faust = () => art('A faust', 1500, 1500, (c) => hand(c, 750, 750, 560, { side: 'right', look: dress(['#26326e', '#ffcf8c', '#10183f'], 'tan'), pose: POSE.grip, yaw: 180, roll: -80, elbow: [1750, 1150], l: 0.2, r: 0.9, top: 0.6 }), 1);

// ════ 1.29, 1.30 · der Müllberg im Schnitt, das Netz trinkt das Gas, oben brennen Lampen ════
/** Amberfarbener Dunst über dem oberen Teil eines Bilds */
const dunstschicht = (c, x, y, w, h, a) => { if (a <= 0.01) return; const g = c.createLinearGradient(0, y, 0, y + h * 0.72); g.addColorStop(0, rgba('#a8612c', Math.min(1, a * 1.5))); g.addColorStop(0.6, rgba('#d98a3c', a)); g.addColorStop(1, 'rgba(217,138,60,0)'); form(c, kasten(x, y, w, h * 0.72), g); };
/** saugt 0..1 = die Schleier gehen ins Netz, brennt 0..1 = die Lampen gehen an, ich = x, an dem du gehst (null = nicht da) */
export function halde(ctx, t, cam, { saugt = 0, brennt = 0, ich = null, dunst: du = 0 } = {}) {
  layer(ctx, cam, 0.3, (c) => legt(c, grund('halde', [1350, 420, 1000], [[0, '#121a55'], [0.3, '#2a3a88'], [0.6, '#5a6cb8'], [0.85, '#a096c8'], [1, '#f2cfa8']], { kraft: 0.8, tief: 0.16, flach: 0.7 })));
  layer(ctx, cam, 1, (c) => {
    if (saugt < 1) { const a = 1 - s2(saugt); schleier(c, t, 560, 420, { auf: a, hoch: 560, breit: 460, wind: 130, start: 90, seed: 5, bahnen: 15, a: clamp(a * 2.4) }); schleier(c, t, 250, 610, { auf: a * 0.9, hoch: 420, breit: 260, wind: 40, start: 50, seed: 8, bahnen: 10, a: clamp(a * 2.4) }); }
    c.save(); c.translate(560, 830); muellberg(c, { schnitt: true }); c.restore();
    // Netz
    const netz = [[[230, 760], [230, 640], [380, 560], [560, 520]], [[400, 780], [400, 660], [470, 600], [560, 520]], [[560, 790], [560, 520]], [[730, 780], [730, 660], [650, 590], [560, 520]], [[900, 770], [900, 660], [740, 570], [560, 520]]].map((p) => spline(p, 40));
    const haupt = spline([[560, 520], [560, 372], [600, 340], [900, 340], [1010, 360], [1040, 470], [1040, 860]], 60);
    const rohr = (p, b) => { strich(c, p, '#141b54', b + 8); strich(c, p, '#aab6ee', b); strich(c, p.map(([x, y]) => [x - b * 0.2, y - b * 0.2]), '#ffffff', b * 0.2); };
    for (const p of netz) rohr(p, 20); rohr(haupt, 32);
    for (const [i, p] of [...netz, haupt].entries()) for (let j = 0; j < 5; j++) { const v = (t * 0.8 + j / 5 + i * 0.17) % 1; const k = v * (p.length - 1); const [x, y] = mixP(p[Math.floor(k)], p[Math.min(p.length - 1, Math.floor(k) + 1)], k % 1); form(c, kreis(x, y, i === 5 ? 15 : 9), rgba('#ff9d2e', saugt * Math.sin(Math.PI * v) ** 0.5)); }
    for (let i = 0; i < 26; i++) { const v = (t * 0.9 + i * 0.137) % 1; const [ex, ey] = [[230, 740], [400, 760], [560, 780], [730, 760], [900, 750]][i % 5]; const w = i * 2.4; form(c, oval(ex + 90 * (1 - v) * Math.cos(w), ey - 20 + 70 * (1 - v) * Math.sin(w), 16 * (1 - v) + 4, 5, w), rgba('#ffc466', 0.8 * saugt * Math.sin(Math.PI * v))); }
    // Weg und Laternen
    form(c, (q) => blob(q, [[-400, 1400, 1], [-400, 860], [300, 846], [1000, 850], [1700, 842], [2600, 850], [2600, 1400, 1]], { k: 0.8 }), '#22307a', sh(1500, 842, 1500, 1010, '#8f8cc4', 0.7), sh(300, 1200, 300, 940, '#101850', 0.7));
    strich(c, [[1040, 872], [2300, 872]], '#141b54', 26); strich(c, [[1040, 870], [2300, 870]], '#aab6ee', 17);
    for (const [i, x] of [1240, 1580, 1920].entries()) {
      const an = sanft(brennt, 0.22 * i, 0.22 * i + 0.4); const flack = 1 + 0.05 * Math.sin(t * 13 + i * 2);
      if (an > 0) { form(c, [[x - 26, 432], [x + 26, 432], [x + 190, 880], [x - 190, 880]], null, sh(x, 430, x, 900, '#ffe6a4', 0.5 * an)); halo(c, x, 420, 250 * flack, P.g1, 0.95 * an); }
      form(c, kasten(x - 9, 470, 18, 410), '#1b2464', sh(x - 9, 0, x + 5, 0, '#7f92dc', 0.7)); form(c, [[x - 34, 372], [x + 34, 372], [x + 24, 470], [x - 24, 470]], stufe('#4a5aa8', '#ffe9a8', an)); form(c, [[x - 46, 374], [x + 46, 374], [x, 332]], '#1b2464'); if (an > 0) form(c, (q) => blob(q, [[x, 446 - (54 + 10 * flack) * an], [x + 13 * an, 432], [x, 456], [x - 13 * an, 432]]), '#ffffff', sh(x, 460, x, 420, P.amber, 0.9));
    }
    if (ich !== null) { const h = 470; const [x, y] = [ich, 1010]; schatten(c, x, y - 4, 80, -150, 34, 0.5); personS(c, x, y, h, { t, look: LOOK.yellow, ph: ich / (STRIDE * h), amp: 1, turn: 0.95, l: 0.4, r: 1, arms: 'carry', load: (q, lx, ly) => { form(q, [[lx - 88, ly - 10], [lx + 88, ly - 10], [lx + 76, ly + 190], [lx - 76, ly + 190]], '#d9b48c', sh(lx + 90, ly, lx - 30, ly + 100, '#fff0d4', 0.75), sh(lx - 90, ly + 190, lx, ly + 60, '#7a5470', 0.6)); for (const [dx, f] of [[-46, '#5a9a7c'], [0, '#e8c07a'], [44, '#7fb48c']]) form(q, oval(lx + dx, ly - 22, 30, 40), f, sh(lx + dx + 30, ly - 60, lx + dx - 10, ly, '#fff6d8', 0.6)); } }); }
  });
  dunstschicht(ctx, 0, 0, W, H, du);
}

// ════ 1.31 · dieselbe Landschaft als Filmstreifen ════
export const STREIFEN = { w: 1000, h: 562.5, schritt: 1070, y: 560 };
const einzelbild = () => memo('A einzelbild', () => { const [b, q] = canvas(960, 540); q.scale(0.5, 0.5); halde(q, 170, { x: 0, y: 0, z: 1 }, { saugt: 1, brennt: 1, ich: 1350 }); return b; });
/** klar(i) wird Bild für Bild größer. lauf = wie weit der Streifen gezogen ist (in Bildern), bild0 = eigenes Zeichnen des ersten Bilds */
export function streifen(ctx, t, cam, { lauf = 0, wort = 0, wort2 = 0 } = {}) {
  legt(ctx, grund('streifen', [960, 500, 1200], [[0, '#0c1444'], [0.35, '#1f2d74'], [0.7, '#4256a8'], [1, '#8195d8']], { kraft: 0.72, tief: 0.14 }));
  layer(ctx, cam, 1, (c) => {
    const { w, h, schritt, y } = STREIFEN; const o = 960 - lauf * schritt;
    const [oben, unten] = [y - h / 2 - 78, y + h / 2 + 78];
    form(c, kasten(-900, oben + 26, 4000, unten - oben), rgba('#050a2a', 0.45)); form(c, kasten(-900, oben, 4000, unten - oben), '#10163c', sh(960, oben, 960, oben + 200, '#3a468c', 0.6));
    for (let i = -14; i < 30; i++) for (const yy of [oben + 18, unten - 58]) { const x = (((i * 86 + o) % 3780) + 3780) % 3780 - 900; form(c, rund(x, yy, 46, 40, 9), '#6f84cc'); }
    for (let i = Math.floor(lauf) - 2; i <= lauf + 2; i++) {
      const x = o + i * schritt; if (x < -w || x > 1920 + w) continue;
      c.drawImage(einzelbild(), x - w / 2, y - h / 2, w, h);
      const trueb = clamp(0.62 - 0.155 * i, 0, 0.62);
      c.save(); c.beginPath(); c.rect(x - w / 2, y - h / 2, w, h * 0.72); c.clip(); dunstschicht(c, x - w / 2, y - h / 2, w, h, trueb);
      if (i > 1) { const a = clamp((i - 1) / 3); const g = c.createLinearGradient(0, y - h / 2, 0, y + h * 0.1); g.addColorStop(0, rgba('#4f8fe8', 0.85 * a)); g.addColorStop(1, 'rgba(143,200,255,0)'); form(c, kasten(x - w / 2, y - h / 2, w, h * 0.6), g); }
      c.restore();
      c.save(); Object.assign(c, { strokeStyle: '#0a0f30', lineWidth: 6 }); c.strokeRect(x - w / 2, y - h / 2, w, h); c.restore();
    }
  });
  schrift(ctx, 'YEARS,', 470, 146, { size: 124, a: wort, color: '#ffe9a8' }); schrift(ctx, 'NOT DECADES', 822, 146, { size: 124, a: wort2 });
}
/** 1.30 → 1.31: das Bild zieht sich zu einem Einzelbild auf dem Streifen zusammen */
export const filmwisch = (cam, lauf, lead = 0.4, dur = 1.1) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const { w, h, schritt, y } = STREIFEN; const q = q4(u); const L = lauf(t);
    const [zx, zy, zz] = imBild(cam(t), 1, 960 - L * schritt, y);
    const g = mix(1, (w * zz) / W, q); const [x, yy] = [mix(960, zx, q), mix(540, zy, q)]; const k = g / ((w * zz) / W);
    ctx.save(); ctx.translate(x, yy); ctx.scale(k, k); ctx.translate(-zx, -zy); after(ctx); ctx.restore();
    ctx.save(); ctx.globalAlpha *= 1 - s2(lin(0.55, 0.95, u)); ctx.translate(x, yy); ctx.scale(g, g); ctx.translate(-960, -540); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); before(ctx); ctx.restore();
    void h;
  },
});
/** 1.27 → 1.28: das Band der Straße hebt sich, schwillt an und ist das Rohr vor uns */
export const rohrwisch = (lead = 0.4, dur = 1.0) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const q = q4(u); const m = mix(845, 540, q); const h = mix(0, 620, q ** 1.25);
    before(ctx);
    ctx.save(); ctx.beginPath(); ctx.rect(0, m - h, W, 2 * h); ctx.clip(); const k = mix(0.35, 1, q); ctx.translate(960, m); ctx.scale(mix(1, 1, q), k); ctx.translate(-960, -mix(ROHRY[0], 540, q)); after(ctx); ctx.restore();
    const a = s2(lin(0, 0.2, u)) * (1 - s2(lin(0.7, 1, u)));
    for (const y of [m - h, m + h]) strich(ctx, [[-20, y], [1940, y]], rgba('#ffc466', a), 10);
  },
});

// ════ 1.32 bis 1.35 · CLAUDEs Rechnung: zwei Eisblöcke unter derselben Sonne, dann zwei Gläser ════
export const EIS = { x: [450, 1470], w: 400, h: 440, boden: 774, bleibt: [0.66, 0.33] };
/** Ein Eisblock, unten Mitte bei [x, y]. voll = Anteil der Höhe */
export function eisblock(c, x, y, w, h, voll, t, seed = 1) {
  const hh = Math.max(4, h * voll); const [l, o] = [x - w / 2, y - hh]; const rund2 = 14 + 34 * (1 - voll); const tief = 46;
  form(c, (q) => { q.moveTo(l + rund2, o); q.lineTo(l + tief + 8, o - tief * 0.7); q.lineTo(l + w + tief - rund2 * 0.5, o - tief * 0.7); q.lineTo(l + w - rund2 * 0.4, o); q.closePath(); }, '#e8f8ff', sh(l, o, l + w, o - 30, '#ffffff', 0.8));
  form(c, (q) => { q.moveTo(l + w - 4, o + rund2 * 0.5); q.quadraticCurveTo(l + w, o, l + w + tief - rund2 * 0.4, o - tief * 0.7); q.lineTo(l + w + tief, y - tief * 0.6); q.lineTo(l + w, y); q.closePath(); }, '#5f9be0', sh(l + w, y, l + w + tief, o, '#b9e4ff', 0.6));
  form(c, (q) => q.roundRect(l, o, w, hh, [rund2, rund2 * 0.6, 4, 4]), '#8fc9f4', sh(l, o, l + w * 0.6, o + h * 0.5, '#f2fcff', 0.9), sh(l + w, y, l + w * 0.35, y - h * 0.4, '#3f74c8', 0.7));
  const wu = wuerfel(`A eis ${seed}`, 90 + seed, 60);
  c.save(); c.beginPath(); c.rect(l, o, w, hh); c.clip();
  for (let i = 0; i < 9; i++) { const [a, b] = [l + w * wu[i], y - h * wu[i + 10]]; strich(c, [[a, b], [a + 60 * (wu[i + 20] - 0.5), b + 50 * wu[i + 30]], [a + 110 * (wu[i + 40] - 0.5), b + 110 * wu[i + 30]]], rgba('#ffffff', 0.6), 3); }
  strich(c, [[l + 40, o + 34], [l + 40, y - 60]], rgba('#ffffff', 0.75), 12);
  c.restore();
  if (voll < 0.995) for (let i = 0; i < 6; i++) { const v = (t * 0.9 + wu[i + 45]) % 1; const px = l + 20 + (w - 40) * wu[i + 50]; form(c, oval(px, mix(o + 8, y - 6, v * v), 6, 11), rgba('#e8f8ff', 0.85)); }
  form(c, oval(x + 10, y + 8, w * mix(0.48, 0.66, 1 - voll), 13 + 9 * (1 - voll)), rgba('#a9dcff', 0.75 * Math.min(1, 6 * (1 - voll))));
}
function glaskasten(c, x, y, w, h, a, innen) {
  if (a <= 0) return; const [l, o] = [x - w / 2, y - h];
  c.save(); c.globalAlpha *= a;
  form(c, kasten(l, o, w, h), rgba('#b9ccf8', 0.22), sh(l, o, l + w * 0.5, o + h * 0.6, '#ffffff', 0.3));
  c.save(); c.beginPath(); c.rect(l + 6, o + 6, w - 12, h - 8); c.clip(); innen(c, l, o); c.restore();
  c.save(); Object.assign(c, { strokeStyle: rgba('#eaf2ff', 0.95), lineWidth: 7 }); c.strokeRect(l, o, w, h); c.restore();
  form(c, [[l + 26, o + 20], [l + 74, o + 20], [l + 44, o + h - 60], [l + 26, o + h - 60]], rgba('#ffffff', 0.34)); form(c, rund(l - 18, o - 24, w + 36, 26, 6), '#6f80cc', sh(l, o - 24, l + w * 0.5, o, '#e2e8ff', 0.8)); form(c, rund(l - 18, y - 6, w + 36, 22, 6), '#4e60b4', sh(l, y, l + w * 0.5, y + 14, '#cdd8ff', 0.7));
  c.restore();
}
/** Grauer Rauch, der sich nicht rührt: Ballen über Ballen, fest an ihrem Platz */
const rauchballen = (c, l, o, w, h) => c.drawImage(memo(`A rauch ${w}x${h}`, () => { const [b, q] = canvas(w, h); const wu = wuerfel('A rauch', 95, 200); form(q, kasten(0, 0, w, h), '#5a5f86'); for (let i = 0; i < 46; i++) { const r = 34 + 54 * wu[i]; const [x, y] = [w * wu[i + 50], h * (i / 46)]; form(q, kreis(x, y, r), ['#6a6f94', '#7f84a6', '#565b82'][i % 3], sh(x - r, y - r, x + r * 0.2, y + r * 0.2, '#c3c6da', 0.62), sh(x + r, y + r, x, y, '#33375e', 0.6)); } return b; }), l, o);
/** kommt [l, r] nicht: bloecke = false lässt sie weg (Übergang) · schmilz 0..1 bis 2050 · glas 0..1 = aus Eis wird Glas · jahre 0..12 · du 0..1 = du kommst mit dem vollen Topf, halt = du hältst inne */
export function rechnung(ctx, t, cam, { bloecke = true, schmilz = 0, jahr = 0, redet = 0, namen = [0, 0], doppelt = 0, glas = 0, jahre = 0, zaehlt = 0, du = 0, halt = 0, schaut = 0 } = {}) {
  layer(ctx, cam, 0.3, (c) => {
    legt(c, grund('rechnung', [960, 60, 620], [[0, '#131b58'], [0.25, '#26388a'], [0.5, '#5264b4'], [0.75, '#8a70ae'], [1, '#ffd096']], { kraft: 0.86, tief: 0.2, flach: 0.8 }));
    halo(c, 960, 60, 330 + 24 * Math.sin(t * 2), '#ffe6b0', 0.8); form(c, kreis(960, 60, 118), '#fff6d8');
    for (let i = 0; i < 14; i++) { const w = (i * TAU) / 14 + t * 0.32; const [r1, r2] = [142, 172 + 9 * Math.sin(t * 3 + i * 2)]; strich(c, [[960 + r1 * Math.cos(w), 60 + r1 * Math.sin(w)], [960 + r2 * Math.cos(w), 60 + r2 * Math.sin(w)]], rgba('#ffe9b8', 0.8), 10); }
  });
  layer(ctx, cam, 0.55, (c) => form(c, (q) => blob(q, [[-400, 1200, 1], [-400, 640], [200, 560], [560, 640], [960, 590], [1400, 650], [1800, 560], [2400, 640], [2400, 1200, 1]], { k: 0.7 }), '#2f4394', sh(960, 560, 960, 760, '#8f9ad8', 0.6)));
  layer(ctx, cam, 1, (c) => {
    const { x, w, h, boden, bleibt } = EIS;
    form(c, [[-500, boden - 46], [2420, boden - 46], [2420, boden + 22], [-500, boden + 22]], '#8f9bd4', sh(960, boden - 46, 960, boden + 20, '#e4d8ec', 0.6)); form(c, kasten(-500, boden + 20, 2920, 500), '#1d2a72', sh(960, boden + 20, 960, boden + 160, '#4a5eb0', 0.6));
    for (const i of [0, 1]) form(c, [[x[i] - w / 2, boden], [x[i] + w / 2, boden], [x[i] + w / 2 + (i ? 170 : -150), boden + 22], [x[i] - w / 2 + (i ? 170 : -150), boden + 22]], rgba('#1d2a72', 0.4));
    if (bloecke) for (const i of [0, 1]) {
      const v = mix(1, bleibt[i], schmilz);
      if (glas < 1) { c.save(); c.globalAlpha *= 1 - glas; eisblock(c, x[i], boden, w, h, v, t, i + 1); c.restore(); }
      glaskasten(c, x[i], boden, w, h, glas, (q, l, o) => {
        if (i) rauchballen(q, l, o, w, h);
        else { const da = clamp(1 - jahre / 12); q.save(); q.globalAlpha *= Math.min(1, da * 1.6) ; schleier(q, t, x[0], boden + 30, { auf: 0.35 + 0.65 * da, hoch: 480, breit: 620, wind: 30, start: 380, seed: 6, bahnen: 16 }); q.restore(); }
      });
    }
    halo(c, 960, 560, 330, '#ffcfa8', 0.5); schatten(c, 960, boden, 74, 40, 30, 0.35);
    ki(c, 'claude', 960, boden + 12, 400, { t, talk: redet, arms: 'hold', raise: 0.35 + 0.2 * redet * Math.sin(t * 2), turn: mix(0.5 * Math.sin(t * 1.4), schaut, Math.abs(schaut)), flip: false });
    type(c, 'CLAUDE', 960, boden + 60, { size: 32, font: 'sans', weight: 700, sp: 7, align: 'center' });
    for (const [i, kurz, lang, f] of [[0, 'METHANE', 'METHANE, DONE FAST', '#ffe2a0'], [1, 'CO2', 'CO2, ALL THE MONEY', P.cream]]) { type(c, lang, x[i], boden + 62, { size: 46, align: 'center', a: namen[i] * (1 - s2(lin(0, 0.5, glas))), color: f }); type(c, kurz, x[i], boden + 64, { size: 60, align: 'center', a: s2(lin(0.5, 1, glas)), color: f }); }
    if (du > 0) {
      const g = 500; const px = mix(-260, 90, s2(du)); const py = boden + 60 + 190;
      personS(c, px, py, g, { t, look: LOOK.yellow, arms: 'carry', loadH: 190, ph: (px + 260) / (STRIDE * g), amp: Math.min(1, 5 * (1 - du), 8 * du), lean: mix(0.25, -0.1, halt), turn: mix(1, 0.75, halt), nod: 0.25, tip: 0, l: 0.4, r: 1, load: (q, lx, ly) => topf(q, lx + 60, ly + 175, 330, { fuell: 1, t, kipp: 0.35 }) });
    }
  });
  if (jahr > 0) schrift(ctx, String(Math.round(mix(2026, 2050, schmilz))), 960, 340, { size: 128, align: 'center', a: jahr, color: '#fff3d6' });
  schrift(ctx, 'TWICE', EIS.x[0], 236, { size: 170, align: 'center', a: doppelt, color: '#ffe9a8' }); schrift(ctx, 'THE WARMING PREVENTED', EIS.x[0], 302, { size: 42, align: 'center', a: doppelt, color: '#ffe9a8' });
  if (zaehlt > 0) { schrift(ctx, `YEAR ${Math.max(1, Math.min(12, Math.ceil(jahre)))}`, 960, 340, { size: 116, align: 'center', a: zaehlt, color: '#fff3d6' }); }
}
/** 1.31 → 1.32: der Tisch hebt sich von unten, zwei blaue Einzelbilder fallen aus dem Streifen und stehen als Eisblöcke darauf */
export const eiswisch = (camA, camB, maleB, lead = 0.45, dur = 1.1) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const q = s2(lin(0, 0.9, u)); const C = camB(t);
    ctx.save(); ctx.translate(0, -1080 * q); before(ctx); ctx.restore();
    ctx.save(); ctx.translate(0, 1080 * (1 - q)); ctx.beginPath(); ctx.rect(0, 0, W, 1200); ctx.clip(); maleB(ctx, t); ctx.restore();
    const { w, h, schritt, y } = STREIFEN;
    for (const i of [0, 1]) {
      const p = q4(lin(0.05 * i, 0.94 + 0.06 * i, u)); const [ax, ay, az] = imBild(camA(t), 1, 960 + (i ? schritt : 0), y + h / 2); const [bx, by, bz] = imBild(C, 1, EIS.x[i], EIS.boden);
      const [x, yy] = [mix(ax, bx, p), mix(ay, by, p) - 90 * Math.sin(Math.PI * p)]; const [bw, bh] = [mix(w * az, EIS.w * bz, p), mix(h * az, EIS.h * bz, p)];
      ctx.save(); ctx.globalAlpha *= s2(lin(0, 0.3, u)); ctx.translate(x, yy); ctx.scale(bw / EIS.w, bh / EIS.h); eisblock(ctx, 0, 0, EIS.w, EIS.h, 1, t, i + 1); ctx.restore();
    }
    if (u > 0.93) { ctx.save(); ctx.globalAlpha *= lin(0.93, 1, u); after(ctx); ctx.restore(); }
  },
});

// ════ 1.36 · Schichten aus Rauch, von den ersten Dampfmaschinen bis heute ════
export const SCHICHT = { oben: 620, dick: 330, tief: 2300 };
const ZEITEN = ['TODAY', '50 YEARS AGO', '100 YEARS AGO', '200 YEARS AGO', '']; // keine festen Jahreszahlen: Die Belege sagen nur „bleibt Jahrhunderte“
/** neu 0..3 = so viele Jahresschichten sind oben dazugekommen */
export function schichten(ctx, t, cam, { neu = 0 } = {}) {
  layer(ctx, cam, 0.3, (c) => legt(c, grund('schichten', [1300, 420, 1000], [[0, '#121a55'], [0.3, '#2e3c88'], [0.6, '#6468b0'], [0.85, '#c08a94'], [1, '#f6c498']], { kraft: 0.78, tief: 0.17, flach: 0.6 })));
  layer(ctx, cam, 1, (c) => {
    const { oben, dick } = SCHICHT; const wu = wuerfel('A schicht', 97, 300); const hoch = 26 * neu;
    const kante = (n, x) => oben + n * dick + 22 * Math.sin(x * 0.0031 + n * 1.7) + 10 * Math.sin(x * 0.009 + n * 2.3);
    const linie = (n, d = 0) => Array.from({ length: 58 }, (_, i) => { const x = -300 + i * 45; return [x, (n ? kante(n, x) : oben) + d]; });
    const F = ['#45458a', '#3a3c80', '#5f4676', '#363d80', '#28316f'];
    for (let n = 0; n < 5; n++) {
      form(c, [...linie(n), ...linie(n + 1.02 > 5 ? 5 : n + 1).reverse()], F[n], sh(1500, oben + n * dick, 700, oben + (n + 1) * dick, '#a07f9c', 0.4), sh(0, oben + (n + 1) * dick, 0, oben + n * dick + 130, '#141a50', 0.6));
      for (let i = 0; i < 16; i++) form(c, oval(-100 + 2100 * wu[i + n * 16], oben + n * dick + 170 + 120 * wu[i + 90 + n * 16], 12 + 26 * wu[i + 180], 8 + 10 * wu[i + 200]), rgba('#141a50', 0.32));
      // in jeder Schicht derselbe graue Rauch
      form(c, [...linie(n, 24), ...linie(n, 112).reverse()], '#6b7096', sh(0, oben + n * dick + 20, 0, oben + n * dick + 90, '#a6abc8', 0.6)); for (let i = 0; i < 34; i++) { const x = -260 + i * 72; const r = 34 + 20 * wu[i + 220]; const y = (n ? kante(n, x) : oben) + 66 + 18 * Math.sin(i * 2.1); form(c, kreis(x, y, r), ['#747a9f', '#62678e', '#8287a9'][i % 3], sh(x - r, y - r, x + r * 0.3, y + r * 0.3, '#bcc0d6', 0.6), sh(x + r, y + r, x, y, '#40456e', 0.5)); }
      if (ZEITEN[n]) type(c, ZEITEN[n], 150, oben + n * dick + 250, { size: 92, color: '#f3eee2' });
    }
    // was in den Schichten steckt: Dampfmaschine, Zug, Wagen, Limousine
    const rad = (x, y, r, sp = 8) => { form(c, kreis(x, y, r), '#c9a07c', sh(x - r, y - r, x + r, y + r, '#ffe2b4', 0.6)); form(c, kreis(x, y, r * 0.78), '#3a3f7e'); for (let i = 0; i < sp; i++) { const w = (i * TAU) / sp; strich(c, [[x, y], [x + r * 0.8 * Math.cos(w), y + r * 0.8 * Math.sin(w)]], '#c9a07c', r * 0.09); } form(c, kreis(x, y, r * 0.16), '#e8c49a'); };
    const L = (n) => oben + n * dick;
    rad(1360, L(4) + 232, 86, 10); form(c, rund(1000, L(4) + 226, 270, 64, 8), '#c9a07c', sh(1000, L(4) + 226, 1200, L(4) + 280, '#ffe2b4', 0.7)); form(c, kasten(1040, L(4) + 134, 40, 96), '#c9a07c', sh(1040, 0, 1080, 0, '#ffe2b4', 0.6)); strich(c, [[1262, L(4) + 256], [1400, L(4) + 204]], '#e8c49a', 12);
    form(c, rund(1020, L(3) + 176, 300, 76, 30), '#b9a0a8', sh(1020, L(3) + 176, 1200, L(3) + 250, '#ffe8d0', 0.7)); form(c, kasten(1290, L(3) + 132, 104, 120), '#b9a0a8', sh(1390, L(3) + 130, 1300, L(3) + 220, '#ffe8d0', 0.6)); form(c, [[1050, L(3) + 180], [1044, L(3) + 124], [1096, L(3) + 124], [1088, L(3) + 180]], '#8f7890'); for (const x of [1070, 1160, 1250, 1348]) rad(x, L(3) + 266, 34, 6);
    for (const [n, x0, w] of [[2, 1040, 330], [1, 1010, 400]]) { const y = L(n) + 268; form(c, (q) => blob(q, n === 2 ? [[x0, y, 1], [x0 + 6, y - 60], [x0 + 96, y - 66], [x0 + 106, y - 132], [x0 + 250, y - 132], [x0 + 262, y - 62], [x0 + w, y - 54], [x0 + w, y, 1]] : [[x0, y, 1], [x0 + 4, y - 44], [x0 + 90, y - 58], [x0 + 150, y - 106], [x0 + 270, y - 106], [x0 + 330, y - 56], [x0 + w, y - 66], [x0 + w, y, 1]], { k: 0.5 }), '#aab4e0', sh(x0, y - 120, x0 + w * 0.6, y, '#ffffff', 0.7)); form(c, kasten(x0 + (n === 2 ? 122 : 158), y - (n === 2 ? 118 : 94), 104, 44), '#3a3f7e'); for (const k of [0.2, 0.8]) rad(x0 + w * k, y + 4, 36, 6); }
    // oben: Stadt von heute, jedes Jahr eine Schicht dazu
    const boden = oben - hoch;
    for (const [x, k, b] of [[1380, 260, 58], [1500, 330, 64], [1640, 220, 56]]) { form(c, [[x - b / 2, boden + 10], [x - b * 0.36, boden - k], [x + b * 0.36, boden - k], [x + b / 2, boden + 10]], '#8a86b8', sh(x + b / 2, 0, x - b * 0.3, 0, '#ffe0c0', 0.7)); for (let i = 0; i < 7; i++) { const v = (t * 0.22 + i / 7 + x * 0.01) % 1; form(c, kreis(x + 130 * v + 12 * Math.sin(i * 3 + t), boden - k - 20 - 210 * v, 20 + 46 * v), rgba('#7f84a6', 0.85 * (1 - v) * Math.min(1, 8 * v)), sh(x + 130 * v - 50, boden - k - 280 * v, x + 130 * v + 20, boden - k - 200 * v, '#e4d8dc', 0.5 * (1 - v))); } }
    form(c, kasten(1290, boden - 116, 470, 126), '#4a4f98', sh(1760, boden - 116, 1500, boden, '#e8b8a4', 0.6)); for (let i = 0; i < 7; i++) form(c, kasten(1322 + i * 62, boden - 78, 34, 36), P.g1);
    for (let i = 0; i < 3; i++) { const q = clamp(neu - i); if (q <= 0) continue; const y = oben - 26 * (i + 1); const vx = 2600 * (1 - q); form(c, kasten(-300 + vx, y, 2600, 27), ['#8a8fb0', '#a0a4c0', '#7a7fa2'][i], sh(0, y, 0, y + 24, '#e4e6f0', 0.6)); for (let k = 0; k < 30; k++) form(c, kreis(-280 + vx + k * 88 + 30 * i, y + 13, 12), rgba('#dcdeea', 0.4)); }
    const g = 330; schatten(c, 320, boden, 60, -120, 16, 0.4); personF(c, 320, boden + 4, g, { t, look: LOOK.yellow, turn: 0.4 * Math.sin(t), nod: -0.7, l: 0.4, r: 1 });
  });
}

// ════ 1.37, 1.38 · die Rampe ════
export const NEIGUNG = 0.2;
/** ort = [x, y] auf dem Schirm, an dem die Stelle bei der Rampe liegt, wagen = Stelle des Wagens, ende = wie weit die Rampe reicht, brems 0..1, see 0..1 = der dunkle See ist da */
export function rampe(ctx, t, { ort, bei, wagen: wo, ende, brems = 0, da = 0, wort = 0, wort2 = 0, bretter = 0, weg = false } = {}) {
  if (da < 1) { legt(ctx, grund('rampe', [500, 330, 1050], [[0, '#16205e'], [0.3, '#44439a'], [0.6, '#9a6ea0'], [0.85, '#eba882'], [1, '#ffdca4']], { kraft: 0.82, tief: 0.16, flach: 0.62 })); form(ctx, (c) => blob(c, [[-300, 1300, 1], [-300, 800], [300, 860], [900, 830], [1500, 900], [2200, 850], [2200, 1300, 1]].map(([x, y, k]) => [x - 0.05 * bei, y, k]), { k: 0.8 }), '#2c3584', sh(700, 800, 700, 1000, '#c98f9c', 0.5)); }
  if (da >= 1) see(ctx, t, {}); else if (da > 0) { // der See mit seiner Nacht steigt herauf
    const y = 1180 * (1 - da); const saum = 420 * Math.sin(Math.PI * Math.min(1, da * 1.02));
    mitMaske(ctx, (c) => { c.translate(0, y); see(c, t, {}); }, (c) => { const g = c.createLinearGradient(0, y - 60, 0, y - 60 + Math.max(4, saum)); g.addColorStop(0, `rgba(0,0,0,${s2(lin(0.7, 1, da))})`); g.addColorStop(1, 'rgba(0,0,0,1)'); c.fillStyle = g; c.fillRect(-10, -10, 1940, 1200); });
  }
  if (weg) return;
  ctx.save(); ctx.translate(...ort); ctx.rotate(NEIGUNG); ctx.translate(-bei, 0);
  const c = ctx; const [von, bis] = [bei - 1500, Math.min(ende, bei + 1700)];
  // Stützen, senkrecht im Bild
  for (let s = Math.ceil(von / 340) * 340; s < bis - 30; s += 340) { c.save(); c.translate(s, 20); c.rotate(-NEIGUNG); form(c, kasten(-15, 0, 30, 1300), '#3a3f86', sh(-16, 0, 8, 0, '#e0a898', 0.6 * (1 - 0.6 * da))); strich(c, [[0, 200], [330, 420]], '#2c3070', 14); c.restore(); }
  form(c, kasten(von, 26, bis - von, 30), '#4a4488', sh(0, 26, 0, 56, '#1b1f5c', 0.7));
  for (let s = Math.floor(von / 74) * 74; s < bis; s += 74) { const letzte = ende - s; const f = letzte < 74 * 4 ? clamp(1) : 1; form(c, rund(s + 2, 0, 70, 28, 4), ['#c99a80', '#b98a7c', '#d9ab8c'][Math.abs(Math.round(s / 74)) % 3], sh(s, 0, s + 20, 26, stufe('#ffe6c0', '#a9b4e4', da), 0.6 * f)); }
  // neue Bretter kommen aus grauem Rauch
  if (bretter > 0) { for (let i = 0; i < 9; i++) { const r = 34 + 14 * Math.sin(i * 2.3 + t); const x = ende + 46 + 62 * Math.cos(i * 1.9 + 0.4 * t); const y = -4 + 40 * Math.sin(i * 2.7); form(c, kreis(x, y, r * bretter), ['#8a8fb0', '#6f749a', '#9a9ebc'][i % 3], sh(x - r, y - r, x + r * 0.3, y + r * 0.3, '#e4e6f0', 0.6), sh(x + r, y + r, x, y, '#2f3460', 0.55)); } }
  if (wort2 > 0) { c.save(); c.translate(ende - 170, -20); c.rotate(-NEIGUNG); form(c, kasten(-8, -130, 16, 150), '#4a4488'); form(c, rund(-130, -250, 260, 134, 8), '#6f749a', sh(-130, -250, 40, -140, '#dcdeea', 0.65)); type(c, 'CO2', 0, -156, { size: 100, align: 'center', a: wort2 }); c.restore(); }
  // Wagen
  if (wo > bei - 1300 && wo < bei + 1300) {
    c.save(); c.translate(wo, 0); const r = 62;
    halo(c, 20, -250, 330, '#ffb060', 0.7); form(c, kreis(30, -226, 132), '#ff9d3c', sh(-80, -350, 60, -200, '#fff2c0', 0.9), sh(150, -100, 60, -200, '#c4582c', 0.7));
    form(c, [[-250, -150], [250, -150], [216, -62], [-216, -62]], '#7a5a94', sh(-250, -150, 40, -70, '#f0c0a0', 0.65)); form(c, kasten(-262, -162, 524, 20), '#9a78a8', sh(-262, 0, 100, 0, '#ffe0bc', 0.6));
    for (const x of [-140, 140]) { form(c, kreis(x, -r, r), '#2a2a6c', sh(x - r, -2 * r, x, -r, '#8a84c0', 0.6)); form(c, kreis(x, -r, r * 0.74), '#c99a80'); for (let i = 0; i < 6; i++) { const w = wo / r + (i * TAU) / 6; strich(c, [[x, -r], [x + r * 0.7 * Math.cos(w), -r + r * 0.7 * Math.sin(w)]], '#4a3a78', 10); } form(c, kreis(x, -r, 13), '#ffe0bc'); }
    // Bremse: Klotz am Hinterrad, langer Hebel, deine Hände daran
    const zu = 26 * (1 - brems); form(c, rund(-244 - zu, -118, 44, 96, 10), P.g2, sh(-244 - zu, -118, -204 - zu, -40, P.g0, 0.8)); c.save(); c.translate(-222 - zu, -80); c.rotate(-0.2 * brems); form(c, rund(-12, -330, 24, 340, 10), P.g3, sh(-12, 0, 8, 0, P.g0, 0.8)); c.restore();
    if (brems > 0) for (let i = 0; i < 10; i++) { const v = (t * 2.6 + i / 10) % 1; form(c, kreis(-190 - 150 * v, -40 + 30 * v * v - 60 * v * ((i * 0.37) % 1), 6 * (1 - v)), rgba('#fff0b0', brems * (1 - v))); }
    c.save(); c.translate(-342 + 36 * (1 - brems) - zu, -2); c.rotate(-NEIGUNG * 0.6); personS(c, 0, 0, 430, { t, look: LOOK.yellow, arms: 'pull', lean: 0.2 + 0.5 * brems, ph: wo / (STRIDE * 430), amp: 0.7 * (1 - 0.6 * brems), l: 1, r: 0.6, nod: 0.2 }); c.restore();
    if (wort > 0) { c.save(); c.translate(-222 - zu, -80); c.rotate(-0.2 * brems); c.translate(0, -330); c.rotate(0.2 * brems - NEIGUNG); strich(c, [[0, 0], [0, -150]], P.g3, 16); c.translate(0, -190); form(c, rund(-250, -60, 500, 112, 10), P.g2, sh(-250, -60, 60, 40, P.g0, 0.7)); type(c, 'METHANE', 0, 26, { size: 88, align: 'center', color: '#3a1d2c', a: wort }); c.restore(); }
    c.restore();
  }
  ctx.restore();
}
/** 1.36 → 1.37: der Boden aus Rauch kippt, die Kamera fährt an ihm entlang nach rechts, und er geht ohne Lücke in die Bretter der Rampe über. Die Fuge liegt unter grauem Rauch */
export const kippwisch = (lead = 0.5, dur = 1.1) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const q = s2(u); const w = NEIGUNG * s2(lin(0, 0.8, u));
    const Ja = [2160, SCHICHT.oben - 78]; const Jb = [-230, 820 - (1010 + 230) * Math.tan(NEIGUNG)]; // rechtes Ende des Bodens, linkes Ende der Rampe
    const J = [mix(Ja[0], Jb[0], q), mix(Ja[1], Jb[1], q)];
    const lege = (c, von, dreh, mal) => { c.save(); c.translate(...J); c.rotate(dreh); c.translate(-von[0], -von[1]); mal(c); c.restore(); };
    lege(ctx, Ja, w, before);
    mitMaske(ctx, (c) => lege(c, Jb, w - NEIGUNG, after), (c) => { const g = c.createLinearGradient(J[0] - 110, J[1], J[0] + 110, J[1]); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); c.fillStyle = g; c.fillRect(-10, -10, 1940, 1100); });
    lege(ctx, [0, 0], w, (c) => { for (let i = 0; i < 26; i++) { const r = 58 + 26 * Math.sin(i * 2.3); const [x, y] = [130 * Math.sin(i * 1.9 + 0.6 * t), 20 + i * 46]; form(c, kreis(x, y, r), ['#747a9f', '#62678e', '#8287a9'][i % 3], sh(x - r, y - r, x + r * 0.3, y + r * 0.3, '#bcc0d6', 0.6), sh(x + r, y + r, x, y, '#40456e', 0.5)); } });
  },
});
/** Der ganze Bildschirm fährt langsam hinein, um die Mitte */
export const zoomt = (ctx, z, roll, mal) => { ctx.save(); ctx.translate(W / 2, H / 2); if (roll) ctx.rotate(roll); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2); mal(ctx); ctx.restore(); };
