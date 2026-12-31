// Station 2, Fix it or pay, 2.01 bis 2.37. Bilder: docs/shots.md, Verwandlungen: Übergangskarte in docs/MOTION.md, Dinge: lib/s2_teile.mjs
import {
  art, at, bk, blob, c3i, c3o, circlePts, clamp, dress, flatLook, form, H, halo, handShape, kf, limb, lin, memo, mix, mixHex, morph, openInto, orb, orbIn, orbitStage, osc, P, personF, personS, personT, prng, q4, rgba, ring, rrPts, s2, scaled, sh, soft, spline, spoken, spring, stage, STRIDE, type, W, widthOf, words, xi, xo,
} from '../../../../bausatz/index.mjs';
import { freeze } from '../../../../bausatz/light.mjs';
import { aim, hand, handPath, POSE } from '../../../../bausatz/hands.mjs';
import { bodenbild, crowd, haus, haustuer, kamera, ki, kreide, laterne, lichtkegel, personOben, schattenOben, strich, WHO, zettel } from '../lib/f131_teile.mjs';
import { handMitTelefon, himmel, RAD, rect, sicht, standbild, sterne, wurf } from '../lib/hook_teile.mjs';
import {
  AMB, auto, autoOben, band, birne, chip, clipTelefon, drin, fach, fall, flaeche, foto, fugen, goldschiff, GOLD, headset, kasten, klammer, krawatte, legt, muenze, ohrArm, OLI, rad, schild, schleusentor, schloss, tasche, torBild, VIO, wellen, werkzeugkiste,
} from '../lib/s2_teile.mjs';

// ══ Werkzeug ══
/** Was die Verwandlung gerade selbst zeichnet, lässt das Bild weg */
let traeger = null;
const ohne = (what, draw) => { const vorher = traeger; traeger = what; try { draw(); } finally { traeger = vorher; } };
/** Verwandlung: die ersten und letzten Einzelbilder liegen genau auf dem alten und dem neuen Bild. fn(ctx, u, A, B, t, s): A und B sind fertige Bilder ohne den Träger `weg` */
const wird = (weg, fn, { lead = 0.5, dur = 1, an = 0.05, aus = 0.07 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) { before(ctx); return; }
    if (u >= 1) { after(ctx); return; }
    let A; let B;
    ohne(weg, () => { A = foto('a', before); B = foto('b', after); });
    fn(ctx, u, A, B, t, s);
    if (u < an) legt(ctx, weg ? foto('c', before) : A, [0, 0], [0, 0], 1, 1 - s2(u / an));
    if (u > 1 - aus) legt(ctx, weg ? foto('c', after) : B, [0, 0], [0, 0], 1, s2((u - 1 + aus) / aus));
  },
});
/** Leise Kamerafahrt in Bildern, die sonst stehen: nur zwischen den Verwandlungen, an deren Rändern steht die Kamera genau im Ausgangspunkt */
const faehrt = (draw, [mx, my] = [960, 540], weit = 0.035) => (ctx, t, s) => {
  const [von, bis] = [s.a + 0.62, s.b - 0.72];
  const u = lin(von, bis, t);
  if (u <= 0 || u >= 1 || traeger) { draw(ctx, t, s); return; }
  const k = 1 + weit * Math.min(1, (bis - von) / 3) * Math.sin(Math.PI * u) ** 2;
  ctx.save(); ctx.translate(mx, my); ctx.scale(k, k); ctx.translate(-mx, -my); draw(ctx, t, s); ctx.restore();
};
const du = { look: WHO.du.look, hair: WHO.du.hair };
/** Gesprochene Wörter ohne Satzzeichen am Ende */
const wort = (s, von, bis, ab = s.a - 1.5) => spoken(s.T, von, bis, ab).map((one) => ({ ...one, w: one.w.replace(/[.,?]$/, '') }));
const schritt = (x, h) => x / (STRIDE * h);
/** Der Mann, der anruft: Bademantel, barfuß */
const ANRUFER = (() => { const look = dress(['#7d6a94', '#ffe0ae', '#372650'], 'light', { hair: '#5d5058' }); return { look: { ...look, legs: [...look.skin], shoe: look.skin[0] }, hair: 'short' }; })();

// ══ 2.01 · der Parkplatz im Natriumlicht: ein Auto, eine Claude-Scheibe, Schatten ══
const WAND = (ctx, key, hell) => {
  flaeche(ctx, `wand ${key}`, -40, -40, W + 80, 720, (x, y) => 0.13 + 0.84 * hell(x, y), [[0, '#130b28'], [0.3, '#34214f'], [0.55, '#6d5a38'], [0.8, '#b8923f'], [1, '#f6c261']]);
  for (let x = -20; x < W + 40; x += 64) { ctx.fillStyle = 'rgba(16,9,34,.28)'; ctx.fillRect(x, -40, 7, 680); ctx.fillStyle = 'rgba(255,220,150,.07)'; ctx.fillRect(x + 7, -40, 5, 680); }
};
const ASPHALT = (ctx, key, hell) => {
  flaeche(ctx, `asphalt ${key}`, -40, 640, W + 80, 480, (x, y) => 0.1 + 0.86 * hell(x, y), [[0, '#120a26'], [0.35, '#2d1f48'], [0.65, '#75553a'], [1, '#e2a24a']], { grain: 0.4 });
  form(ctx, rect(-40, 634, W + 80, 14), '#150c2a', sh(0, 630, 0, 652, '#8d6a48', 0.4));
};
const SCHATTEN1 = '#1c1138';
const gang1 = (t, s) => (i) => ({ x: 150 + i * 392 + 74 * (t - s.a), h: 470 - 18 * (i % 3) });
function h201(ctx, t, s) {
  standbild(ctx, 's2 201 ort', (c) => {
    const hell = (x, y) => fall(x, y, 1390, 170, 700, 1.05);
    WAND(c, '201', hell);
    // zwei Rolltore und ein Vordach: die Rückseite eines Marktes
    for (const [x, w] of [[640, 330], [1500, 330]]) { form(c, rect(x, 250, w, 390), '#4b3a3c', sh(x + w, 240, x, 560, '#e2b256', 0.5), sh(0, 650, 0, 400, '#1c1130', 0.8)); for (let y = 268; y < 640; y += 26) form(c, rect(x, y, w, 6), 'rgba(16,9,34,.45)'); form(c, rect(x - 14, 234, w + 28, 22), '#2a1b3c', sh(0, 232, 0, 256, '#ffcf7c', 0.6)); }
    form(c, rect(-40, -40, W + 80, 104), '#1a1032', sh(0, 70, 0, 20, '#6b4b46', 0.5));
    ASPHALT(c, '201', (x, y) => fall(x, y, 1330, 720, 760, 0.42));
    for (const [a, b] of [[250, -240], [720, 480], [1190, 1200], [1660, 1920], [2130, 2640]]) form(c, [[a, 690], [a + 16, 690], [b + 46, 1090], [b, 1090]], '#d8b475', sh((a + b) / 2, 1100, (a + b) / 2, 640, '#6d4c50', 0.9)); // Parkbuchten
    form(c, [[935, 702], [1545, 702], [1470, 762], [860, 762]], null, sh(1240, 696, 1200, 790, '#100824', 0.95));
  });
  const wo = gang1(t, s);
  if (traeger !== 'leute') for (let i = -1; i < 5; i++) { const { x, h } = wo(i); personS(ctx, x, 642, h, { look: flatLook(SCHATTEN1), hair: ['short', 'bun', 'curl', 'short', 'bob', 'short'][i + 1], ph: schritt(x, h), amp: 1, t }); }
  laterne(ctx, 1790, 742, 730, { art: 'peitsche', nach: -1, teich: 0, kegel: 0.5, ton: ['#2b1b48', '#b98b5a', '#120a26'], t });
  const stiehlt = s.w('the things');
  const an = (i) => s2(at(t, stiehlt + 0.16 * i, 0.35, (x) => x));
  const golden = (key, x, y, w, h, i, malt) => {
    const [bx, by] = [x - w / 2, y - h];
    ctx.drawImage(art(`s2 201 ${key}`, w, h + 30, (c) => malt(c, w / 2, h, 0), 1), bx, by);
    const a = an(i);
    if (a > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(art(`s2 201 ${key} gold`, w, h + 30, (c) => malt(c, w / 2, h, 1), 1), bx, by); ctx.restore(); }
  };
  auto(ctx, 1240, 702, 620, { lack: 'pflaume', nach: 1, gold: Math.round(an(1) * 6) / 6 });
  if (an(1) > 0) for (const wx of [-186, 189]) halo(ctx, 1240 + wx, 657, 120, AMB.hell, 0.7 * an(1));
  for (const [x, y, dx, w] of [[760, 832, -110, 300], [1560, 838, -120, 230], [1010, 846, -70, 120]]) form(ctx, [[x - w / 2, y - 4], [x + w / 2, y - 4], [x + w / 2 + dx, y + 46], [x - w / 2 + dx, y + 46]], 'rgba(14,8,30,.55)');
  golden('rad', 760, 834, 560, 420, 0, (c, x, y, g) => rad(c, x, y, 330, { gold: g }));
  golden('kiste', 1560, 840, 520, 380, 3, (c, x, y, g) => werkzeugkiste(c, x, y, 230, { gold: g }));
  golden('tasche', 1010, 850, 420, 330, 2, (c, x, y, g) => tasche(c, x, y, 128, { gold: g }));
  const redet = at(t, s.a, 0.3, s2) * (1 - at(t, s.w('things') - 0.2, 0.5, s2));
  halo(ctx, 330, 300, 470, P.c2, 0.28);
  ki(ctx, 'claude', 330, 292, 138, { t, spricht: 0.7 * redet, tuch: 1, name: 'unten', schrift: 46, dreh: 0.2 });
}

// ══ 2.02 · die Bank: zwölf Leute von hinten, ein Suchlicht bleibt bei keinem stehen ══
const SITZ = Array.from({ length: 12 }, (_, i) => ({ x: 128 + 151 * i, h: 640 + 34 * Math.sin(i * 2.3), wer: crowd(i + 2) }));
const licht2 = (t, s) => { const u = lin(s.r('2.02') - 0.35, s.r('2.03') - 0.05, t); return [mix(-260, 1770, u), 430]; };
function bank(ctx, t, { hinten = true, licht: [lx, ly] = [-900, 430], leer = [] } = {}) {
  if (hinten) return;
  SITZ.forEach(({ x, h, wer }, i) => {
    if (leer.includes(i)) return;
    const nah = Math.exp(-(((x - lx) / 300) ** 2));
    const bild = (l, r) => art(`s2 202 sitzt ${i} ${l} ${r}`, 560, 900, (c) => personF(c, 280, 860, h, { ...wer, t: i, back: 1, sit: 1, l, r, shade: 0.8, turn: 0.3 * Math.sin(i * 1.9), away: 0.92 + 0.08 * Math.sin(i * 3) }));
    const wo = [x - 280 + 1.6 * Math.sin(t * 0.7 + i * 1.9), 1064 - 860 + 1.8 * Math.sin(t * 1.5 + i)]; // sie atmen nur
    ctx.drawImage(bild(0.12, 0.12), ...wo);
    const links = s2(lin(lx - 110, lx + 110, x)); // wie viel Licht von links kommt
    for (const [l, rr, a] of [[1, 0.2, nah * links], [0.2, 1, nah * (1 - links)]]) if (a > 0.02) { ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(bild(l, rr), ...wo); ctx.restore(); }
  });
  void ly;
}
function h202(ctx, t, s) {
  standbild(ctx, 's2 202 ort', (c) => {
    WAND(c, '202', (x, y) => 0.12 + 0.2 * fall(x, y, 960, 100, 900));
    ASPHALT(c, '202', (x, y) => 0.18 * fall(x, y, 960, 660, 900, 0.3));
  });
  const [lx, ly] = licht2(t, s);
  if (traeger !== 'leute' && traeger !== 'licht') scheinwerfer(ctx, lx, ly, 262, 262);
  // Haltestelle: Dach, Pfosten, Schild
  standbild(ctx, 's2 202 dach', (c) => {
    for (const x of [214, 960, 1706]) form(c, rect(x - 13, 120, 26, 760), '#2a1b42', sh(x - 13, 0, x + 6, 0, '#8d6f86', 0.5));
    form(c, [[-40, 96], [W + 40, 96], [W + 40, 158], [-40, 158]], '#24163c', sh(0, 166, 0, 120, '#c08a4a', 0.7));
    form(c, [[-40, 60], [W + 40, 60], [W + 40, 98], [-40, 98]], '#3d2a5a', sh(0, 56, 0, 96, '#7d62a0', 0.5));
    form(c, (q) => q.roundRect(1590, -20, 220, 98, 14), OLI.grund, sh(1580, -30, 1760, 80, OLI.licht, 0.7)); type(c, 'BUS', 1700, 56, { size: 62, font: 'sans', weight: 800, sp: 10, align: 'center', color: '#fff3d4' });
  });
  bank(ctx, t, { hinten: false, licht: [lx, ly], leer: traeger === 'leute' ? PLATZ1 : [] });
  standbild(ctx, 's2 202 lehne', (c) => { // Lehne vor den Rücken, fast unter dem Untertitel
    for (const y of [838, 912, 986]) form(c, rect(-40, y, W + 80, 54), '#3a2636', sh(0, y - 6, 0, y + 40, '#a1713f', 0.65), sh(0, y + 60, 0, y + 26, '#150b22', 0.8));
    for (const x of [90, 520, 960, 1400, 1830]) form(c, rect(x - 20, 820, 40, 300), '#20132e', sh(x - 20, 0, x + 10, 0, '#8d6a48', 0.5));
  });
}
/** Lichtscheibe des Suchlichts mit ihrem Strahl von oben */
function scheinwerfer(ctx, x, y, rx, ry, a = 1) {
  lichtkegel(ctx, [960 + (x - 960) * 0.25, -260], 24, [x - rx * 0.98, y], [x + rx * 0.98, y], { kraft: 1.2 * a, farbe: AMB.hell, weit: 1.2 });
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= a;
  form(ctx, (c) => c.ellipse(x, y, rx, ry, 0, 0, 7), '#9a6a32', orb(x, y, Math.max(rx, ry) * 1.15, '#ffd68c', 0.9), sh(x - rx, y - ry, x, y, '#ffe9b8', 0.5));
  ctx.restore();
  halo(ctx, x, y, Math.max(rx, ry) * 2, AMB.hell, 0.45 * a, { flat: Math.min(1, ry / rx) });
}
// 2.01 ⇒ 2.02: die Kamera schwenkt an derselben Wand entlang, die Schatten gehen mit, setzen sich und sind Leute
const PLATZ1 = [2, 4, 6, 8, 10];
const nach202 = wird('leute', (ctx, u, A, B, t, s) => {
  const q = q4(u);
  legt(ctx, A, [0, 0], [-W * q, 0]);
  legt(ctx, B, [0, 0], [W * (1 - q), 0]);
  const wo = gang1(t, s);
  PLATZ1.forEach((seat, k) => {
    const { x, h } = wo(k);
    const ziel = SITZ[seat];
    const v = s2(lin(0.12 + 0.03 * k, 0.84 + 0.03 * k, u));
    const px = mix(x, ziel.x, v); const py = mix(642, 1064, v); const ph = mix(h, ziel.h, v);
    const setzt = s2(lin(0.55, 0.95, u));
    if (setzt <= 0) personS(ctx, px, py, ph, { look: flatLook(SCHATTEN1), hair: ziel.wer.hair, ph: schritt(x + 700 * v, h), amp: 1 - lin(0.35, 0.55, u), t });
    else personT(ctx, px, py, ph, { look: flatLook(SCHATTEN1), hair: ziel.wer.hair, u: setzt, side: 1, back: 1, sit: setzt, t });
  });
  // die Lehne steht vor ihnen
  if (q > 0.02) { ctx.save(); ctx.translate(W * (1 - q), 0); standbild(ctx, 's2 202 lehne', () => {}); ctx.restore(); }
}, { lead: 0.55, dur: 1.15, aus: 0.14 });

// ══ 2.03 · Tiefgarage im Röntgenlicht: neun massive Schlösser, drei Löcher ══
const LOCH3 = [2, 5, 11];
const PARK3 = Array.from({ length: 12 }, (_, i) => ({ x: 262 + 466 * (i % 4) + 10 * ((i * 7) % 3), y: [318, 610, 902][Math.floor(i / 4)], w: 412, lack: ['pflaume', 'oliv', 'schiefer', 'bernstein', 'creme'][(i * 3 + (i >> 2)) % 5], kern: LOCH3.includes(i) ? 'loch' : 'schloss' }));
const LOCH_ZIEL = { x: PARK3[5].x - 0.062 * 412, y: PARK3[5].y - 0.166 * 412, r: 0.066 * 412 };
const garage = (key, roentgen) => (ctx) => standbild(ctx, `s2 203 ${key}`, (c) => {
  flaeche(c, `203 ${key}`, -40, -40, W + 80, H + 80, (x, y) => (roentgen ? 0.42 + 0.3 * Math.sin((y - 60) / 46) * 0.2 + 0.3 * fall(x, y, 960, 560, 900) : 0.1 + 0.42 * Math.max(...[90, 382, 674].map((ly) => fall(x, y, 960, ly, 1100, 0.16)))), roentgen ? [[0, '#1a1046'], [0.5, '#2f1f72'], [1, '#5a45b0']] : [[0, '#110922'], [0.5, '#3a2a3e'], [1, '#a6803c']]);
  for (const y of [28, 320, 612, 904]) { form(c, rect(-40, y, W + 80, 40), roentgen ? '#3b2a86' : '#4a3a48', sh(0, y - 4, 0, y + 26, roentgen ? '#8f7ce6' : '#b99258', 0.6), sh(0, y + 44, 0, y + 18, '#120a28', 0.8)); if (y < 900) for (let x = 200; x < W; x += 480) { form(c, (q) => q.roundRect(x, y + 40, 170, 10, 5), roentgen ? '#b9a4ff' : '#ffe2a0'); if (!roentgen) halo(c, x + 85, y + 48, 190, AMB.hell, 0.5, { flat: 0.5 }); } }
  for (const x of [22, 494, 962, 1428, 1896]) form(c, rect(x - 17, 60, 34, 850), roentgen ? '#33237a' : OLI.dunkel, sh(x - 17, 0, x + 12, 0, roentgen ? '#7a66d6' : OLI.hell, 0.6));
  for (const p of PARK3) { form(c, (q) => q.ellipse(p.x, p.y + 3, p.w * 0.47, 9, 0, 0, 7), 'rgba(8,4,20,.6)'); auto(c, p.x, p.y, p.w, { lack: p.lack, roentgen, kern: p.kern, nach: 0.4 }); }
});
function h203(ctx, t, s) {
  garage('dunkel', false)(ctx);
  const u = traeger === 'licht' ? 0 : s2(lin(s.r('2.03') + 0.35, s.w('easy') - 0.02, t));
  const x = mix(1770, -160, u); // das Licht wandert nach links und lässt alles durchsichtig zurück
  if (u > 0) drin(ctx, rect(x, -40, W + 80 - x, H + 80), garage('hell', true));
  if (traeger !== 'licht') streifen3(ctx, x, t, 1 - lin(0.9, 1, u));
  const puls = at(t, s.w('easy'), 0.4, s2);
  for (const i of LOCH3) if (puls > 0) { const p = PARK3[i]; halo(ctx, p.x - 0.062 * p.w, p.y - 0.166 * p.w, 150 + 12 * Math.sin(t * 5), AMB.hell, 0.85 * puls); const [hx, hy, hr] = [p.x - 0.062 * p.w, p.y - 0.166 * p.w, 0.066 * p.w]; form(ctx, (c) => c.arc(hx, hy, hr * 1.22, 0, 7), rgba('#ffd68c', puls)); form(ctx, (c) => c.arc(hx, hy, hr, 0, 7), '#0c0720'); }
}
const streifen3 = (ctx, x, t, a) => { halo(ctx, x, 560, 900, '#c9b8ff', 0.7 * a, { flat: 1 }); ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'screen'; form(ctx, rect(x - 10, -40, 20, H + 80), '#e9e0ff'); form(ctx, rect(x, -40, 130, H + 80), null, sh(x, 0, x + 130, 0, '#b9a4ff', 0.8)); ctx.restore(); void t; };
// 2.02 ⇒ 2.03: das Suchlicht rutscht durch die Straße in die Tiefgarage und wird zum schmalen Röntgenstreifen
const nach203 = wird('licht', (ctx, u, A, B, t, s) => {
  const q = q4(u);
  legt(ctx, A, [0, 0], [0, -H * q]);
  legt(ctx, B, [0, 0], [0, H * (1 - q)]);
  const [lx, ly] = licht2(t, s);
  const v = s2(lin(0.1, 0.95, u));
  if (u < 0.75) scheinwerfer(ctx, mix(lx, 1770, v), mix(ly, 560, v) - 60 * Math.sin(v * 3.14), mix(262, 14, v), mix(262, 620, v), 1 - lin(0.55, 0.75, u));
  if (u > 0.45) streifen3(ctx, 1770, t, s2(lin(0.45, 0.8, u)));
}, { lead: 0.5, dur: 1 });

// ══ 2.04 · am Rückspiegel baumelt der Werkstattzettel ══
const TAG4 = { x: 1030, y: 540, w: 800 };
const OESE4 = [TAG4.x - 0.4 * TAG4.w, TAG4.y - 0.25 * TAG4.w + 0.062 * TAG4.w];
function h204(ctx, t, s) {
  standbild(ctx, 's2 204 ort', (c) => {
    c.drawImage(himmel('s2 204', W + 80, 700, [1500, 260], 0.7, [[0, '#160c2e'], [0.4, '#3a2352'], [0.75, '#8a5a40'], [1, '#e8a850']]), -40, -40);
    for (const [x, w, h] of [[-20, 330, 170], [330, 420, 120], [800, 300, 210], [1140, 520, 140], [1690, 300, 230]]) form(c, rect(x, 640 - h, w, h + 10), '#1f1236', sh(x + w, 640 - h, x, 640, '#7a5340', 0.45));
    flaeche(c, '204 boden', -40, 636, W + 80, 480, (x, y) => 0.1 + 0.8 * fall(x, y, 1480, 720, 620, 0.35), [[0, '#160d2a'], [0.5, '#5a3f3e'], [1, '#e2a24a']]);
    laterne(c, 1560, 700, 560, { art: 'bogen', nach: 1, kegel: 0.9, teich: 0.4, ton: ['#241640', '#9a7450', '#0f0820'] });
    laterne(c, 300, 660, 330, { art: 'bogen', nach: 1, kegel: 0.7, teich: 0.4, ton: ['#241640', '#9a7450', '#0f0820'] });
    for (const [x, y, w, lack] of [[420, 702, 250, 'schiefer'], [760, 690, 210, 'oliv'], [1290, 716, 290, 'bernstein']]) auto(c, x, y, w, { lack, nach: 0.7 });
  });
  standbild(ctx, 's2 204 wagen', (c) => {
    const [cl, cd] = ['#6b4a50', '#150b26'];
    form(c, (q) => { q.rect(-60, -60, W + 120, H + 120); q.moveTo(150, 60); q.quadraticCurveTo(-30, 420, -60, 760); q.lineTo(-60, 830); q.quadraticCurveTo(960, 730, W + 60, 830); q.lineTo(W + 60, 760); q.quadraticCurveTo(1950, 420, 1770, 60); q.quadraticCurveTo(960, -20, 150, 60); q.closePath(); }, '#1b1030', sh(1600, 90, 1500, -60, cl, 0.6), sh(960, 770, 960, 960, '#6d4b3c', 0.7), sh(-60, 200, 200, 300, cd, 0.8));
    form(c, (q) => { q.moveTo(-60, 830); q.quadraticCurveTo(960, 726, W + 60, 830); q.lineTo(W + 60, 850); q.quadraticCurveTo(960, 748, -60, 850); q.closePath(); }, '#c98f4c', sh(200, 0, 1200, 0, '#4a2f40', 0.8));
    strich(c, circlePts(360, 1130, 380, 70), '#0f0720', 74); strich(c, circlePts(356, 1122, 384, 70), '#3b2743', 40); strich(c, circlePts(350, 1112, 392, 70).filter(([x, y]) => x > 330 && y < 1000), '#c98f4c', 9);
    form(c, [[330, 860], [390, 860], [430, 1130], [290, 1130]], '#1c1130', sh(400, 860, 330, 900, '#6d4b4a', 0.6));
    // Spiegel
    form(c, [[985, -60], [1075, -60], [1052, 60], [1008, 60]], '#2a1b3e', sh(1080, 0, 1000, 0, '#a8784c', 0.6));
    form(c, (q) => q.roundRect(700, 44, 660, 190, 80), '#2a1b3e', sh(1380, 260, 900, 100, '#c28a4c', 0.55));
    form(c, (q) => q.roundRect(722, 62, 616, 152, 62), '#5a3f5e', sh(720, 40, 900, 200, '#a9809a', 0.8), sh(1350, 230, 1000, 130, '#e2a855', 0.85));
    form(c, [[800, 214], [838, 150], [1222, 150], [1262, 214]], '#241540'); form(c, [[960, 214], [990, 168], [1070, 168], [1100, 214]], '#3d2a5a'); // Rückbank
  });
  if (traeger === 'zettel') return;
  zettel4(ctx, winkel4(t, s), [at(t, s.w('fix it') - 0.1, 0.4, (x) => x), at(t, s.w('or pay') - 0.1, 0.4, (x) => x)]);
}
const winkel4 = (t, s) => { const seit = t - s.r('2.04') + 0.5; return 5.5 * Math.exp(-0.75 * seit) * Math.sin(seit * 3.6 + 0.4) + osc(t, 0.7, 2); };
function zettel4(ctx, winkel, worte) {
  const { x, y, w } = TAG4;
  const top = [x, y - 0.25 * w];
  const [ca, sa] = [Math.cos(winkel * RAD), Math.sin(winkel * RAD)];
  for (const s of [-1, 1]) { const [px, py] = [s * 0.4 * w, 0.062 * w]; const end = [top[0] + px * ca - py * sa, top[1] + px * sa + py * ca]; strich(ctx, spline([[1030, 226], [(1030 + end[0]) / 2 - s * 10, (226 + end[1]) / 2 + 16], end], 14), '#5a3820', 11); strich(ctx, spline([[1028, 226], [(1028 + end[0]) / 2 - s * 10, (224 + end[1]) / 2 + 14], [end[0] - 2, end[1] - 2]], 14), '#ecc07a', 5); }
  halo(ctx, x, y, 700, AMB.hell, 0.28);
  zettel(ctx, x, y, w, { oese: 'oben', winkel, worte });
}
// 2.03 ⇒ 2.04: hinein in das Loch, es ist die Öse des Zettels
const nach204 = wird(null, (ctx, u, A, B, t, s) => {
  const a4 = winkel4(t, s) * RAD; const [ex, ey] = [OESE4[0] - TAG4.x, 0.062 * TAG4.w]; // der Zettel pendelt, das Loch pendelt mit
  const b = { x: TAG4.x + ex * Math.cos(a4) - ey * Math.sin(a4), y: TAG4.y - 0.25 * TAG4.w + ex * Math.sin(a4) + ey * Math.cos(a4), r: 0.022 * TAG4.w };
  const [ein, raus] = [c3i(lin(0, 0.5, u)), 1 - c3o(lin(0.42, 1, u))];
  const RM = 900;
  if (u < 0.5) {
    const r = LOCH_ZIEL.r * (RM / LOCH_ZIEL.r) ** ein; const k = r / LOCH_ZIEL.r;
    const m = [mix(LOCH_ZIEL.x, 960, s2(u * 2)), mix(LOCH_ZIEL.y, 540, s2(u * 2))];
    legt(ctx, A, [LOCH_ZIEL.x, LOCH_ZIEL.y], m, k);
    form(ctx, (c) => c.arc(...m, r * 0.99, 0, 7), '#0c0720', orbIn(...m, r, '#5a3a86', 0.6, 3));
  }
  if (u > 0.42) {
    const r = b.r * (RM / b.r) ** raus; const k = r / b.r;
    const m = [mix(b.x, 960, raus), mix(b.y, 540, raus)];
    const a = lin(0.42, 0.52, u);
    legt(ctx, B, [b.x, b.y], m, k, a);
    if (raus > 0.02) form(ctx, (c) => c.arc(...m, r * 0.99, 0, 7), rgba('#0c1030', a));
  }
}, { lead: 0.45, dur: 1.05 });

// ══ 2.05, 2.06 · das Förderband: jeder Kasten hat hinten eine offene Klappe ══
const KASTEN5 = { w: 330, abstand: 560, y: 596, v: 96 };
const ZIEL5 = 2; // dieser Kasten bekommt die Klammer
function zeiten5(s) { const klick = s.w('the fix', 0) > 0 ? s.T.G('install the fix', 0, s.a) : 0; return { greift: klick - 0.42, klick: s.T.GE('install the fix', 0, s.a) - 0.12, zahlt: s.T.G('or you pay', 0, s.a) }; }
const lauf5 = (t, s, z = zeiten5(s)) => { // das Band hält kurz an, wenn die Klammer kommt
  const halt = z.klick - 0.35; const weiter = z.klick + 0.3; const v = KASTEN5.v;
  return v * (Math.min(t, halt) - s.a) + 0.22 * v * clamp(t - halt, 0, weiter - halt) + v * Math.max(0, t - weiter);
};
const HAND5 = { pose: POSE.pinch3, yaw: 40, pitch: 10, roll: 168, side: 'left', look: crowd(1).look, l: 0.35, r: 0.9, top: 0.2, shade: 0.7, t: null };
const klammerHand = (key, look = HAND5.look) => art(`s2 klammerhand ${key}`, 900, 1100, (c) => hand(c, ...aim([450, 860], 'index', 430, HAND5), 430, { ...HAND5, look }), 1);
function h205(ctx, t, s) {
  standbild(ctx, 's2 205 halle', (c) => {
    flaeche(c, '205 halle', -40, -40, W + 80, 800, (x, y) => 0.12 + 0.3 * fall(x, y, 1500, 60, 900) + 0.12 * (1 - y / 800), [[0, '#130b26'], [0.4, '#352350'], [0.8, '#7d5a48'], [1, '#d8a04c']]);
    for (let k = 0; k < 6; k++) { const x = 60 + k * 330; form(c, rect(x, 40, 210, 150), '#e8a950', sh(x, 40, x + 200, 200, '#ffe9b0', 0.8), sh(x, 200, x + 30, 120, '#a5682f', 0.6)); for (const d of [66, 136]) form(c, rect(x + d, 40, 8, 150), '#2a1a3a'); form(c, rect(x, 112, 210, 8), '#2a1a3a'); c.save(); c.globalCompositeOperation = 'screen'; form(c, [[x, 190], [x + 210, 190], [x - 80, 760], [x - 420, 760]], null, sh(x + 100, 170, x - 190, 700, '#d98f45', 0.38, 1.3)); c.restore(); }
    form(c, rect(-40, 214, W + 80, 26), '#231539', sh(0, 210, 0, 240, '#8a6248', 0.5));
    // zweites Band weit hinten
    band(c, -60, W + 60, 392, 26, 0, { ton: ['#3f3a30', 0, 0].length ? { ...OLI, hell: '#5f5f38', licht: '#8a8648', grund: '#3a3a2a' } : OLI });
    for (let k = 0; k < 9; k++) { const x = 60 + k * 232; form(c, (q) => q.roundRect(x, 312, 118, 80, 8), '#3d2a5c', sh(x + 120, 310, x, 390, '#8a6a84', 0.6)); form(c, [[x - 4, 330], [x - 52, 316], [x - 66, 344], [x - 40, 362], [x - 2, 372]], '#6d3a2c'); }
    flaeche(c, '205 boden', -40, 690, W + 80, 430, (x, y) => 0.12 + 0.6 * fall(x, y, 900, 860, 900, 0.3), [[0, '#150c28'], [0.5, '#3f2b45'], [1, '#9a6a42']]);
    form(c, rect(-40, 684, W + 80, 12), '#100820');
  });
  const z = zeiten5(s);
  const lauf = lauf5(t, s, z);
  const zu = bk(lin(z.klick - 0.09, z.klick + 0.1, t), 2.2);
  const { w, abstand, y, v } = KASTEN5;
  const anfang = -640 + (lauf % 1e6);
  for (const x of [430, 1010, 1500]) form(ctx, rect(x, 640, 40, 170), '#241638', sh(x, 0, x + 30, 0, '#8d6a5c', 0.5));
  band(ctx, -80, W + 80, y, 74, lauf);
  for (let i = 6; i >= -1; i--) {
    const x = anfang + abstand * (6 - i) - 200 + 0 * v;
    if (x < -420 || x > W + 420) continue;
    const mein = 6 - i;
    const spaet = mein < ZIEL5 + 0 ? bk(lin(z.klick + 0.25 + 0.16 * (ZIEL5 - mein), z.klick + 0.5 + 0.16 * (ZIEL5 - mein), t)) : 0; // die nächsten kommen schon geheilt
    const geheilt = mein === ZIEL5 ? zu : spaet;
    if (traeger === 'kasten') continue;
    kasten(ctx, x, y - 4, w, { offen: 1 - clamp(geheilt), schwanz: 1 - s2(clamp(geheilt * 1.2)), klemme: geheilt, t, seed: mein });
  }
  // die Rinne im Boden und die Münzen
  const rinne = s2(lin(z.zahlt - 0.25, z.zahlt + 0.25, t));
  const RA = [760, 806]; const RB = [mix(790, 1520, rinne), mix(808, 852, rinne)];
  if (rinne > 0) {
    form(ctx, [[RA[0], RA[1] - 6], [RB[0], RB[1] - 8], [RB[0] + 20, RB[1] + 34 * rinne], [RA[0] - 30, RA[1] + 28 * rinne]], '#090414', sh(0, RA[1] + 60, 0, RA[1], '#b9783a', 0.6));
    strich(ctx, [[RA[0] - 30, RA[1] + 28 * rinne], [RB[0] + 20, RB[1] + 34 * rinne]], '#d29a55', 5);
    for (let k = 0; k < 15; k++) { const u = (t - z.zahlt - 0.02 - 0.13 * k) / 1.15; if (u <= 0 || u >= 1) continue; const e = u ** 1.25; muenze(ctx, mix(RA[0] - 10, RB[0] + 16, e), mix(RA[1] - 14, RB[1] - 8, e) - 14 * Math.abs(Math.sin(u * 9 + k)) * (1 - u), 25, { dreh: e * 26 }); }
  }
  // die Frau vor dem leeren Haken
  standbild(ctx, 's2 205 haken', (c) => {
    form(c, rect(1690, 352, 180, 530), '#4a3560', sh(1690, 340, 1840, 700, '#c9945a', 0.6), sh(1880, 900, 1760, 600, '#170c2a', 0.8)); form(c, rect(1672, 872, 216, 22), '#23153a');
    strich(c, circlePts(1740, 640, 52, 40).concat([[1740, 588]]), rgba('#f3d9a6', 0.55), 5); strich(c, circlePts(1836, 640, 52, 40).concat([[1836, 588]]).filter(([x]) => x < 1868), rgba('#f3d9a6', 0.55), 5); strich(c, [[1740, 640], [1766, 560], [1822, 560], [1836, 640]], rgba('#f3d9a6', 0.55), 5);
    strich(c, spline([[1780, 430], [1780, 486], [1806, 500], [1822, 474]], 14), '#1b1030', 20); strich(c, spline([[1777, 430], [1777, 484], [1804, 496]], 14), '#e6b56c', 7); form(c, (q) => q.arc(1780, 428, 17, 0, 7), '#2a1a3e', sh(1764, 412, 1788, 434, '#e6b56c', 0.8));
  });
  const kriegt = s2(lin(z.zahlt + 0.75, z.zahlt + 1.25, t));
  form(ctx, [[1540, 878], [1640, 878], [1500, 930], [1390, 930]], 'rgba(10,5,24,.5)');
  halo(ctx, 1545, 850, 230, AMB.hell, 0.6 * kriegt, { flat: 0.6 });
  if (kriegt > 0) { const random = prng(4); for (let k = 0; k < 9; k++) { const da = lin(0.1 * k, 0.1 * k + 0.12, kriegt); if (da > 0) muenze(ctx, 1500 + 74 * random(), 872 - 13 * (k % 4), 22 * da, { schmal: 1, flach: 0.42, dreh: k }); } }
  personF(ctx, 1602, 884, 430, { ...crowd(5), t, turn: mix(0.7, -0.8, kriegt), nod: -0.4 * kriegt, l: 0.75, r: 0.25, shade: 0.7 });
  // links vorn: die goldene Klammer in ihrer Schachtel
  const strahlt = 0.35 + 0.65 * at(t, s.w('a fix'), 0.5, s2);
  standbild(ctx, 's2 205 sockel', (c) => {
    form(c, [[70, 716], [500, 716], [530, 1100], [40, 1100]], '#33204e', sh(510, 700, 220, 900, '#a8764e', 0.6), sh(40, 1100, 160, 840, '#120a24', 0.8));
    form(c, [[50, 700], [520, 700], [520, 730], [50, 730]], '#5a3f6e', sh(0, 696, 0, 730, '#e0aa66', 0.7));
    form(c, (q) => q.roundRect(110, 536, 350, 104, 16), '#2a173e', sh(110, 530, 200, 640, '#7a558a', 0.6)); // Deckel
    form(c, [[104, 636], [466, 636], [482, 704], [88, 704]], '#6d4a86', sh(480, 640, 200, 700, '#e6b16a', 0.7)); form(c, [[124, 640], [446, 640], [456, 668], [114, 668]], '#1a0e2c');
    form(c, (q) => q.roundRect(92, 752, 386, 122, 12), '#f0dfb8', sh(90, 750, 240, 850, '#fff8e2', 0.9), sh(480, 880, 380, 800, '#b08f6a', 0.6));
  });
  halo(ctx, 285, 620, 420, AMB.hell, 0.75 * strahlt);
  words(ctx, t, wort(s, 'proven', 'proven', s.a), 285, 806, { size: 52, align: 'center', color: '#2b1638' });
  words(ctx, t, wort(s, 'to work', '', s.T.G('proven', 0, s.a)), 285, 858, { size: 52, align: 'center', color: '#2b1638' });
  const nimmt = t > z.greift;
  const zielX = -640 + lauf + abstand * ZIEL5 - 200 - 0.76 * w;
  const hin = kf(t, [[z.greift, [270, 640]], [z.klick - 0.02, [zielX, y - 4 - 0.258 * w], s2]]);
  const mitte = [hin[0], hin[1] - (nimmt && t < z.klick ? 90 * Math.sin(3.14 * lin(z.greift, z.klick - 0.02, t)) : 0)];
  if (t < z.klick + 0.02) klammer(ctx, ...mitte, mix(230, 0.33 * w, s2(lin(z.greift, z.klick, t))), { zu: 1 - 0.95 * at(t, z.greift, 0.25, s2) * (1 - lin(z.klick - 0.06, z.klick, t)), glanz: 0.6 * strahlt });
  if (t > z.greift - 0.5 && t < z.klick + 0.75) { const y5 = mitte[1] - 40 - 1000 * (1 - s2(lin(z.greift - 0.5, z.greift - 0.05, t))) - 1000 * c3i(lin(z.klick + 0.1, z.klick + 0.7, t)); ctx.drawImage(klammerHand('a'), mitte[0] - 450, y5 - 860); }
}
// 2.04 ⇒ 2.05: der Zettel ist das Tor einer Fabrik und fährt hoch
const nach205 = wird('zettel', (ctx, u, A, B, t, s) => {
  const { x, y, w } = TAG4;
  const q = q4(lin(0.18, 1, u));
  const kA = mix(1, 1.9, c3i(lin(0.1, 0.9, u)));
  legt(ctx, A, [x, y], [mix(x, 960, q), mix(y, 540, q)], kA);
  const [bw, bh] = [mix(w, W + 40, q), mix(w * 0.5, H + 40, q)];
  const [cx, cy] = [mix(x, 960, q), mix(y, 540, q)];
  const offen = s2(lin(0.12, 0.78, u));
  const tor = (c) => c.roundRect(cx - bw / 2, cy - bh / 2, bw, bh, mix(21, 0, q));
  drin(ctx, tor, (c) => {
    if (offen > 0) legt(c, B, [960, 540], [cx, cy], Math.max(bw / W, bh / H));
    zettel(c, cx, cy - offen * bh * 1.05, bw, { oese: 'oben', hoch: bh / bw, winkel: 0, worte: [1, 1], size: (bw / w) * 205 });
    if (offen > 0.01 && offen < 0.98) form(c, rect(cx - bw / 2, cy + bh / 2 - offen * bh * 1.05, bw, 26), null, sh(0, cy + bh / 2 - offen * bh * 1.05, 0, cy + bh / 2 - offen * bh * 1.05 + 26, '#0a0418', 0.8));
  });
  const wink = 1 - lin(0, 0.12, u);
  if (wink > 0) for (const sx of [-1, 1]) strich(ctx, [[1030, 226 - 200 * (1 - wink)], [x + sx * 0.4 * w, y - 0.188 * w]], rgba('#ecc07a', wink), 6);
  void t; void s;
}, { lead: 0.5, dur: 1.2 });

// ══ 2.07 · die Weiche wirft die Kamera hinaus: NOT A FIX ══
const B7 = (x) => 398 + 0.055 * x; // Mitte des Bandes, von schräg oben
const weg7 = (t, s) => {
  const [los, da] = [s.r('2.07') + 0.25, s.w('count') - 0.06];
  const u = lin(los, da, t);
  const v = lin(da, da + 0.85, t);
  const e = c3i(v);
  if (v <= 0) return { x: mix(330, 1010, u), y: B7(mix(330, 1010, u)) - 62, dreh: 0, v };
  return { x: mix(1010, 1470, 1 - (1 - v) ** 1.5), y: B7(1010) - 62 + mix(0, 380, e) - 70 * Math.sin(v * 3.14), dreh: 95 * v, v };
};
const KAM7 = { yaw: 52, pitch: 4, von: -20, linse: 4, auge: 1, halter: null, warm: 0.6 };
function h207(ctx, t, s) {
  standbild(ctx, 's2 207 ort', (c) => {
    flaeche(c, '207', -40, -40, W + 80, H + 80, (x, y) => 0.12 + 0.72 * fall(x, y, 1060, 380, 820, 0.75), [[0, '#130b26'], [0.4, '#37244e'], [0.75, '#76563f'], [1, '#c9954a']], { grain: 0.4 });
    for (let k = -3; k < 13; k++) strich(c, [[k * 210 - 200, -40], [k * 210 + 340, H + 40]], 'rgba(18,10,38,.35)', 5);
    // Rutsche nach unten rechts und der Behälter
    form(c, [[940, 470], [1180, 484], [1580, 700], [1290, 700]], '#4b4a2c', sh(1100, 440, 1420, 720, OLI.licht, 0.7)); strich(c, [[940, 470], [1290, 700]], '#22200f', 16); strich(c, [[1180, 484], [1580, 700]], '#e0c476', 12);
  });
  const lauf = 150 * (t - s.a);
  // das Band
  form(ctx, [[-40, B7(-40) - 96], [W + 40, B7(W + 40) - 96], [W + 40, B7(W + 40) + 96], [-40, B7(-40) + 96]], '#281a40', sh(960, 340, 960, 560, '#6f5872', 0.75));
  for (let x = -120 + (lauf % 96); x < W + 60; x += 96) form(ctx, [[x, B7(x) - 92], [x + 12, B7(x) - 92], [x + 30, B7(x) + 92], [x + 18, B7(x) + 92]], 'rgba(15,8,32,.5)');
  for (const d of [-104, 88]) form(ctx, [[-40, B7(-40) + d], [W + 40, B7(W + 40) + d], [W + 40, B7(W + 40) + d + 20], [-40, B7(-40) + d + 20]], OLI.grund, sh(0, 280, 0, 560, OLI.licht, 0.5));
  // was vorher mit Klammer durchging
  for (let k = 0; k < 2; k++) { const x = 1390 + 430 * k + lauf * 0.9; if (x < W + 260) kasten(ctx, x, B7(x) + 44, 260, { offen: 0, schwanz: 0, klemme: 1, t }); }
  const wirft = bk(lin(s.w('count') - 0.3, s.w('count') + 0.24, t), 1.2);
  const wo = weg7(t, s);
  const kam = () => { if (traeger === 'kamera') return; if (wo.v < 0.02) form(ctx, (c) => c.ellipse(wo.x - 6, wo.y + 86, 170, 26, 0.06, 0, 7), 'rgba(10,5,24,.55)'); kamera(ctx, wo.x, wo.y - 30, 420, { ...KAM7, roll: wo.dreh, t }); };
  if (wo.v < 0.5) kam();
  // die Weiche: ein goldener Arm mit Gelenk
  const [gx, gy] = [1250, B7(1250) - 118];
  const a = mix(-4, 128, wirft) * RAD;
  const spitze = [gx + 350 * Math.cos(a), gy + 350 * Math.sin(a) * 0.8];
  strich(ctx, [[gx + 6, gy + 30], [spitze[0] + 6, spitze[1] + 30]], 'rgba(10,5,24,.5)', 40);
  strich(ctx, [[gx, gy], spitze], GOLD.dunkel, 46); strich(ctx, [[gx, gy - 8], [spitze[0], spitze[1] - 8]], GOLD.grund, 32); strich(ctx, [[gx, gy - 16], [spitze[0], spitze[1] - 16]], GOLD.licht, 8);
  muenze(ctx, gx, gy, 58, { flach: 0.8 });
  // Hand der Firma, im Anzugärmel
  const schiebt = lin(s.r('2.07') + 0.25, s.w('customers'), t); const weicht = c3i(lin(s.w('customers'), s.w('customers') + 0.6, t));
  ctx.drawImage(art('s2 207 hand', 1100, 760, (c) => hand(c, 760, 360, 420, { pose: POSE.flat, yaw: 200, roll: 82, look: crowd(1).look, l: 0.2, r: 0.8, top: 0.8, shade: 0.7, t: null })), mix(-930, -520, schiebt) - 900 * weicht, B7(200) - 440);
  // die Klammer, die niemand genommen hat, liegt vorn
  standbild(ctx, 's2 207 vorn', (c) => {
    form(c, [[60, 760], [700, 760], [760, 1100], [-20, 1100]], '#2a173e', sh(700, 760, 300, 1000, '#8a5f4e', 0.6)); form(c, [[100, 780], [664, 780], [690, 930], [60, 930]], '#6d4a86', sh(680, 780, 200, 900, '#e6b16a', 0.6)); form(c, [[130, 796], [634, 796], [654, 900], [96, 900]], '#1a0e2c');
    klammer(c, 280, 846, 330, { zu: 1, winkel: -4, glanz: 0.5 });
  });
  // der Behälter
  if (wo.v >= 0.5) drin(ctx, rect(-40, -60, W + 80, 770), kam);
  standbild(ctx, 's2 207 kiste', (c) => {
    form(c, [[1130, 700], [1850, 700], [1810, 900], [1170, 900]], '#5a3f78', sh(1490, 690, 1490, 860, '#b58ac0', 0.6), sh(1130, 0, 1330, 0, '#24143c', 0.8), sh(1860, 700, 1640, 820, '#efb866', 0.6));
    form(c, [[1110, 680], [1870, 680], [1862, 716], [1118, 716]], '#7d5f96', sh(0, 676, 0, 716, '#ffd899', 0.7));
  });
  words(ctx, t, [{ w: 'NOT', t: s.w('count') + 0.05 }, { w: 'A', t: s.w('as a fix') + 0.1 }, { w: 'FIX', t: s.T.G('a fix', 0, s.w('as a fix')) + 0.1 }], 1490, 842, { size: 132, align: 'center', color: '#fff0cc' });
}
// 2.06 ⇒ 2.07: eine Münze springt aus der Rinne, rollt dicht vor der Linse vorbei und nimmt das alte Bild mit. Sie ist das Gelenk der Weiche
const nach207 = wird('', (ctx, u, A, B, t) => {
  const e = s2(u);
  const x = kf(u, [[0, 1240], [0.18, -420, s2], [0.72, 1700, (v) => v], [1, 1250, s2]]);
  const r = kf(u, [[0, 24], [0.2, 620, c3i], [0.66, 700, (v) => v], [1, 58, c3o]]);
  const y = kf(u, [[0, 830], [0.2, 540, s2], [0.7, 540], [1, B7(1250) - 118, s2]]);
  legt(ctx, A, [0, 0], [0, 0]);
  if (u > 0.18) { const grenze = u > 0.72 ? W + 60 : x; if (grenze > -40) drin(ctx, rect(-40, -40, grenze + 40, H + 80), (c) => legt(c, B, [0, 0], [0, 0])); }
  muenze(ctx, x, y, r, { dreh: x / 420, flach: mix(1, 0.8, lin(0.8, 1, u)) });
  void e; void t;
}, { lead: 0.35, dur: 1.15, an: 0.03 });

// ══ 2.08 · der ganze Plan als Stadt aus ungebrannter Pappe ══
const S8 = stage({ x: 0, h: 5.6, d: 11.5, yh: -60, f: 1500, cx: 960 });
const PAPPE = ['#c69f6c', '#f7e0b0', '#6d4a4c'];
const AUTO8 = { X: 1.35, Z: 1.15, w: 150 };
const HAEUSER8 = (() => { const random = prng(28); const list = []; for (let iz = 0; iz < 5; iz++) for (let ix = 0; ix < 8; ix++) { const X = -6.6 + ix * 1.72 + (ix > 3 ? 0.5 : 0); const Z = 2.1 + iz * 1.75; list.push({ X, Z, w: 1.25, d: 1.05, h: 0.75 + 1.5 * random() ** 1.6, dach: Math.floor(random() * 3) }); } for (const [X, h] of [[-6.4, 0.8], [-4.7, 1.0], [-3, 0.7], [4.1, 0.9], [5.7, 0.7]]) list.push({ X, Z: -0.35, w: 1.2, d: 1, h, dach: 1 }); return list.sort((a, b) => b.Z - a.Z); })();
function h208(ctx, t, s) {
  standbild(ctx, 's2 208 ort', (c) => {
    flaeche(c, '208', -40, -40, W + 80, H + 80, (x, y) => 0.1 + 0.5 * fall(x, y, 300, 200, 900), [[0, '#140b28'], [0.5, '#3b2650'], [1, '#8a5f4a']]);
    const p = (X, Y, Z) => S8.pt(X, Y, Z);
    form(c, [p(-8.2, 0, 11.5), p(8.2, 0, 11.5), p(8.2, 0, -1.3), p(-8.2, 0, -1.3)], '#a07c58', sh(200, 100, 1500, 900, '#e9c78e', 0.8), sh(1900, 900, 1200, 500, '#59394a', 0.8));
    for (const x of [-0.05]) form(c, [p(x - 0.0, 0, 11.4), p(x + 1.1, 0, 11.4), p(x + 1.1, 0, -1.3), p(x, 0, -1.3)], '#c9a271', sh(960, 100, 1000, 900, '#f3d9a4', 0.6)); // Straßen, geritzt
    form(c, [p(-8.2, 0, 1.75), p(8.2, 0, 1.75), p(8.2, 0, 0.8), p(-8.2, 0, 0.8)], '#c9a271', sh(200, 700, 1500, 760, '#f3d9a4', 0.6));
    for (let k = -8; k < 8; k++) form(c, [p(k, 0, 1.31), p(k + 0.5, 0, 1.31), p(k + 0.5, 0, 1.25), p(k, 0, 1.25)], '#8a6650');
    for (const { X, Z, w, d, h, dach } of HAEUSER8) {
      const [b, l, dk] = PAPPE; const x1 = X + w; const rechts = X + w / 2 < 0;
      form(c, [p(X + 0.1, 0, Z), p(x1 + 0.95 * h, 0, Z + 0.2), p(x1 + 0.95 * h, 0, Z + d), p(x1, 0, Z + d)], 'rgba(60,34,52,.55)');
      const sx = rechts ? x1 : X;
      form(c, [p(sx, 0, Z), p(sx, h, Z), p(sx, h, Z + d), p(sx, 0, Z + d)], rechts ? dk : mixHex(b, l, 0.4));
      form(c, [p(X, h, Z), p(X, h, Z + d), p(x1, h, Z + d), p(x1, h, Z)], l, sh(...p(x1, h, Z), ...p(X, h, Z + d), b, 0.6));
      form(c, [p(X, 0, Z), p(X, h, Z), p(x1, h, Z), p(x1, 0, Z)], b, sh(...p(X, h, Z), ...p(x1, h * 0.3, Z), l, 0.65), sh(...p(x1, 0, Z), ...p(X + w * 0.4, h * 0.6, Z), dk, 0.6));
      if (dach === 1) { form(c, [p(X, h, Z), p(X + w / 2, h + 0.5, Z), p(x1, h, Z)], b, sh(...p(X, h, Z), ...p(x1, h, Z), l, 0.7)); form(c, [p(X, h, Z), p(X + w / 2, h + 0.5, Z), p(X + w / 2, h + 0.5, Z + d), p(X, h, Z + d)], l); form(c, [p(x1, h, Z), p(X + w / 2, h + 0.5, Z), p(X + w / 2, h + 0.5, Z + d), p(x1, h, Z + d)], mixHex(b, dk, 0.5)); }
      for (let k = 0; k < 2; k++) form(c, [p(X + 0.22 + k * 0.5, h * 0.35, Z), p(X + 0.22 + k * 0.5, h * 0.7, Z), p(X + 0.5 + k * 0.5, h * 0.7, Z), p(X + 0.5 + k * 0.5, h * 0.35, Z)], dk); // ausgeschnitten
    }
    // Kante der Platte: Wellpappe
    const [L, R] = [p(-8.2, 0, -1.3), p(8.2, 0, -1.3)];
    form(c, [L, R, [R[0], R[1] + 150], [L[0], L[1] + 150]], '#b98f60', sh(0, L[1] - 6, 0, L[1] + 70, '#f0d29a', 0.8), sh(0, L[1] + 160, 0, L[1] + 70, '#4a2c3e', 0.8));
    // Werkzeug auf dem Tisch
    c.drawImage(soft('s2 208 stift', 760, 300, (q) => { q.translate(40, 250); q.rotate(-0.28); form(q, rect(0, 0, 560, 60), '#c98f3a', sh(0, 0, 0, 40, '#ffe19a', 0.9)); form(q, [[560, 0], [680, 30], [560, 60]], '#ecd2a4'); form(q, [[640, 20], [682, 30], [640, 40]], '#1b1030'); }, 9, 2), 1290, 800);
  });
  halo(ctx, 200, 120, 1100, AMB.hell, 0.35);
  words(ctx, t, [{ w: 'UNTESTED', t: s.w('nobody') + 0.45 }], 960, S8.Y(0, -1.3) + 108, { size: 108, align: 'center', color: '#3a2036', sp: 14 });
  if (traeger !== 'kamera') papkamera(ctx, 1);
  const eins = at(t, s.w('one case'), 0.6, s2);
  const [ax, ay] = S8.pt(AUTO8.X, 0, AUTO8.Z);
  const zieht = 26 * s2(lin(s.w('one case'), s.b, t));
  halo(ctx, ax + zieht, ay - 20, 330, AMB.hell, 0.85 * eins);
  form(ctx, [[ax - 70 + zieht, ay], [ax + 76 + zieht, ay], [ax + 120 + zieht, ay + 24], [ax - 20 + zieht, ay + 24]], 'rgba(60,30,50,.6)');
  auto(ctx, ax + zieht, ay, AUTO8.w, { lack: 'pflaume', dreh: zieht / 40, nach: -1, licht: eins });
}
/** Wo die hinausgeworfene Kamera landet: selbst nur noch Pappe, ohne Licht */
const LAND8 = [500, 700];
const papkamera = (ctx, u, [x, y] = LAND8, size = 210, roll = 0) => { if (u > 0.5) form(ctx, (c) => c.ellipse(x + 26, y + 44, 80, 13, 0, 0, 7), 'rgba(60,30,50,.55)'); kamera(ctx, x, y, size, { yaw: 52, pitch: 4, von: -20, linse: 4, roll, auge: 1 - u, ton: { licht: mixHex('#8db9ff', '#fff0c8', u), hell: mixHex('#5a92ee', '#f0d29a', u), grund: mixHex('#2f62c4', '#c69f6c', u), dunkel: mixHex('#142c74', '#7d5650', u), innen: mixHex('#0a1746', '#4a2c3e', u), warm: '#f4a24a' } }); };
// 2.07 ⇒ 2.08: wir fallen mit der Kamera durch den Behälter, sie wird klein und ist aus Pappe
const nach208 = wird('kamera', (ctx, u, A, B, t, s) => {
  const q = q4(u);
  legt(ctx, A, [0, 0], [0, -H * 1.02 * q]);
  legt(ctx, B, [0, 0], [0, H * 1.02 * (1 - q)]);
  const wo = weg7(t, s);
  const v = s2(lin(0.12, 0.92, u));
  const [x, y] = [mix(wo.x, LAND8[0], v), mix(860 - 0.0 * H, LAND8[1], v) - 300 * Math.sin(v * 3.14) * (u < 0.92 ? 1 : 0) - 26 * Math.abs(Math.sin(lin(0.86, 1, u) * 3.14))];
  ctx.save(); ctx.globalAlpha *= s2(lin(0.02, 0.18, u)); papkamera(ctx, Math.round(s2(lin(0.3, 0.85, u)) * 12) / 12, [x, y], mix(420, 210, v), mix(95, 360, s2(lin(0.1, 0.9, u)))); ctx.restore();
}, { lead: 0.45, dur: 1.1 });

// ══ 2.09 · die Lenksäule, aufgeschnitten wie eine Frucht: wo bei anderen ein Kern sitzt, ist ein leeres Fach ══
const FACH9 = { x: 830, y: 640, w: 196 };
function saeule(c, x, y, k, kern) { // liegende Säule im Schnitt, 1000 = Radius der Hülle × 4
  scaled(c, x, y, k, (q) => {
    form(q, (p) => p.roundRect(-1900, -270, 3000, 540, 120), '#2a1a44', sh(0, -290, 0, -60, '#c79be0', 0.65), sh(0, 290, 0, 60, '#0f0720', 0.9)); // Schale
    form(q, (p) => p.roundRect(-1870, -222, 2930, 444, 90), '#d8a45a', sh(0, -230, 0, 60, '#ffe9b4', 0.8), sh(0, 230, 0, 0, '#8a4a2e', 0.85)); // Fruchtfleisch aus Metall
    form(q, (p) => p.roundRect(-1870, -150, 2930, 300, 60), '#a5653a', sh(0, -156, 0, 40, '#edb469', 0.7), sh(0, 156, 0, 10, '#5a2a2c', 0.8));
    for (const px of [-1560, -1180, 560, 860]) { for (const s of [-1, 1]) for (let j = 0; j < 3; j++) form(q, (p) => p.arc(px + j * 74, s * 184, 30, 0, 7), '#6d4a78', sh(px + j * 74 - 26, s * 184 - 26, px + j * 74 + 10, s * 184 + 10, '#f6e6d0', 0.9)); }
    form(q, rect(-1870, -40, 1420, 80), '#5a3a68', sh(0, -44, 0, 26, '#d6b3dc', 0.8)); form(q, rect(300, -40, 770, 80), '#5a3a68', sh(0, -44, 0, 26, '#d6b3dc', 0.8)); // Welle
    form(q, (p) => p.ellipse(-60, 0, 380, 190, 0, 0, 7), '#4a2c5c', sh(-400, -190, 60, 60, '#a97fb8', 0.7), sh(300, 200, 0, 20, '#1a0c2c', 0.8)); // Kerngehäuse
    form(q, (p) => p.ellipse(-60, 0, 380, 190, 0, 0, 7), null, orbIn(-60, 0, 400, '#e3b06c', 0.5, 5));
    fach(q, -60, 0, 260, { rahmen: { grund: '#8a5f7c', hell: 0, licht: '#f6d9b0', dunkel: '#3a2148' }, dick: 0.07 });
    if (kern) chip(q, -60, 0, 236, { an: 0.9 });
  });
}
function h209(ctx, t, s) {
  standbild(ctx, 's2 209 ort', (c) => {
    flaeche(c, '209', -40, -40, W + 80, H + 80, (x, y) => 0.2 + 0.6 * fall(x, y, 700, 120, 1000), [[0, '#1d113c'], [0.45, '#4b3079'], [1, '#8a62ae']]);
    // Lenkrad, riesig und angeschnitten
    c.save(); c.translate(1790, 560); c.scale(0.5, 1);
    strich(c, circlePts(0, 0, 640, 90).concat([[0, -640]]), '#150a28', 120); strich(c, circlePts(-14, -10, 646, 90).concat([[-14, -656]]), '#3a2458', 70); strich(c, circlePts(-34, -18, 650, 90).filter(([x]) => x < -60).sort((a, b) => a[1] - b[1]), '#c79be0', 14);
    c.restore();
    form(c, [[1690, 560], [1960, 380], [1960, 470], [1790, 640]], '#241540', sh(1700, 480, 1900, 600, '#7d5a9c', 0.5)); form(c, [[1690, 700], [1960, 860], [1960, 960], [1740, 780]], '#1c1034');
    c.save(); c.globalAlpha = 1; saeule(c, 640, 210, 0.36, true); c.restore();
    form(c, (q) => q.ellipse(870, 905, 900, 40, 0, 0, 7), 'rgba(16,8,34,.45)');
    saeule(c, FACH9.x + 0.754 * 60, FACH9.y, 0.754, false);
    form(c, (q) => q.ellipse(1690, 640, 84, 224, 0, 0, 7), '#3a2458', sh(1600, 430, 1720, 700, '#c79be0', 0.7), sh(1780, 860, 1680, 660, '#120822', 0.8));
  });
  halo(ctx, 618, 210, 260, AMB.hell, 0.5 + 0.06 * Math.sin(t * 3));
  type(ctx, 'OTHER CARS', 74, 92, { size: 40, font: 'sans', weight: 700, sp: 7, color: '#f3e2ff' });
  const wort9 = wort(s, 'some kias', 'hyundais', s.r('2.09') - 0.5);
  words(ctx, t, wort9, 74, 420, { size: 74, color: '#fff3d8' });
  const zeigt = s2(at(t, s.w('chip') - 0.2, 0.5, (x) => x));
  if (traeger !== 'fach') {
    // Finger daneben: das Fach ist so klein wie ein Daumennagel
    const u = s2(lin(s.w('without'), s.w('without') + 0.7, t));
    ctx.drawImage(finger209(), mix(1450, 712, u) + osc(t, 5, 3), mix(860, 404, u) + osc(t, 4, 1));
  }
  const puls = 0.5 + 0.5 * Math.sin((t - s.w('chip')) * 5);
  if (zeigt > 0) { ctx.save(); ctx.globalAlpha *= zeigt; ctx.setLineDash([16, 11]); ctx.strokeStyle = GOLD.licht; ctx.lineWidth = 5; ctx.strokeRect(FACH9.x - 88, FACH9.y - 48, 176, 96); ctx.restore(); halo(ctx, FACH9.x, FACH9.y, 210, AMB.hell, 0.45 * zeigt * (0.7 + 0.3 * puls)); }
  strich(ctx, [[FACH9.x, FACH9.y - 74], [FACH9.x, mix(FACH9.y - 74, 520, zeigt)]], rgba(GOLD.licht, zeigt), 4);
  if (zeigt > 0) { ctx.save(); ctx.globalAlpha *= zeigt; form(ctx, (c) => c.roundRect(FACH9.x - 88, 450, 176, 72, 10), '#f3e3bd', sh(FACH9.x - 90, 450, FACH9.x, 520, '#fff9e6', 0.8)); type(ctx, 'CHIP', FACH9.x + 3, 503, { size: 46, font: 'sans', weight: 800, sp: 8, align: 'center', color: '#2b1638' }); ctx.restore(); }
}
// 2.08 ⇒ 2.09: das bemalte Auto kommt auf uns zu, bis sein Lack das Bild füllt. In diesem Lack liegt die aufgeschnittene Säule
const nach209 = wird('', (ctx, u, A, B, t, s) => {
  const [ax, ay] = S8.pt(AUTO8.X, 0, AUTO8.Z);
  const m = [ax + 26, ay - 26];
  const e = lin(0, 0.56, u) ** 2;
  const k = 96 ** e;
  const ziel = [mix(m[0], 960, s2(lin(0, 0.5, u))), mix(m[1], 560, s2(lin(0, 0.5, u)))];
  if (u < 0.64) { legt(ctx, A, m, ziel, k); if (k > 1.6) auto(ctx, ziel[0] + 0, ziel[1] + 26 * k, AUTO8.w * k, { lack: 'pflaume', nach: -1, dreh: u * 3 }); }
  const auf = s2(lin(0.5, 0.66, u));
  legt(ctx, B, [960, 540], [960, 540], mix(1.35, 1, c3o(lin(0.46, 1, u))), auf);
  void t; void s;
}, { lead: 0.5, dur: 1.15 });

const finger209 = () => art('s2 209 finger', 1700, 1300, (c) => { const o = { pose: POSE.point, yaw: 150, roll: -64, look: du.look, l: 0.6, r: 0.3, top: 0.7, shade: 0.8, t: null }; hand(c, ...aim([170, 190], 'index', 760, o), 760, o); });

// ══ 2.10 · Telefone gehen von Hand zu Hand, dann der Balken, hoch wie ein Haus ══
const TEL = [[760, 640, 560, 0], [1290, 560, 420, 1], [330, 520, 380, 2], [1650, 640, 460, 0], [1010, 330, 270, 1], [620, 300, 240, 2], [1480, 270, 250, 0], [180, 250, 220, 1], [1790, 260, 210, 2], [860, 190, 170, 0], [400, 170, 160, 1], [1190, 170, 165, 2], [1620, 130, 140, 0], [60, 120, 130, 2], [680, 110, 120, 1], [1000, 90, 110, 0], [1370, 80, 110, 1], [260, 70, 100, 0], [1850, 70, 100, 1], [520, 50, 90, 2]];
const telefonHand = (look, gross) => art(`s2 210 hand ${look} ${gross}`, 1700, 1700, (c) => handMitTelefon(c, 450, 640, 560, (q) => { form(q, (p) => p.roundRect(-180, -396, 360, 792, 34), '#c9772f', orb(0, -20, 520, '#ffd57f', 0.95), sh(0, 400, 0, 40, '#5a2a3c', 0.8)); form(q, [[-66, -110], [118, 0], [-66, 110]], '#fff6dc'); form(q, (p) => p.roundRect(-140, 300, 280, 14, 7), rgba('#fff3d0', 0.45)); form(q, (p) => p.roundRect(-140, 300, 110, 14, 7), '#fff3d0'); }, { look: dress(crowd([6, 4, 9][look]).look.coat, ['light', 'deep', 'tan'][look]), l: 0.3, r: 0.6, top: 0.5, shade: 0.75 }), gross ? 1 : 0.5);
const BODEN10 = 846; const ZWEI = { x: 1010, w: 330, h: 704 }; const EINS = { x: 640, w: 250, h: 62 };
const DIEBE = [[-112, 4, 1], [-8, 7, 0], [96, 10, 1]];
/** Die Diebe sitzen oben auf dem Balken, Beine baumeln */
function diebe(ctx, x, y, h, t) {
  DIEBE.forEach(([dx, i, flip], k) => { const wer = crowd(i); personF(ctx, x + dx, y + 0.285 * h + 6 * Math.sin(t * 1.7 + k * 2), h, { look: { ...wer.look, coat: ['#1c1236', '#ffcf82', '#0b0618'], legs: ['#130b28', '#c98f4c', '#080412'] }, hair: wer.hair, hood: k === 1 ? 1 : 0, t: t + k, sit: 1, ph: (t * 0.55 + k * 0.3), amp: 0.22, turn: flip ? 0.6 * Math.sin(t * 0.8 + k) : -0.3, nod: -0.45, l: 0.2, r: 0.9, shade: 0.8 }); });
}
function balken(ctx, { x, w, h }, boden, u = 1, { diebeH = 190, t = 0, schrift = 0, zahl = 0 } = {}) {
  const hoch = h * u;
  if (hoch < 2) return;
  form(ctx, [[x + w, boden - hoch], [x + w + 70, boden - hoch - 30], [x + w + 70, boden - 22], [x + w, boden]], '#6b3a24', sh(x + w + 70, 0, x + w, 0, '#c98a4a', 0.5));
  form(ctx, [[x, boden - hoch], [x + 70, boden - hoch - 30], [x + w + 70, boden - hoch - 30], [x + w, boden - hoch]], '#ffd98a');
  form(ctx, rect(x, boden - hoch, w, hoch), '#d9862e', sh(x, boden - h, x + w * 0.7, boden - h * 0.4, '#ffd47c', 0.85), sh(x + w, boden, x + w * 0.2, boden - h * 0.5, '#7a3b24', 0.8));
  if (h > 200) for (let yy = boden - 88; yy > boden - hoch + 10; yy -= 88) if (yy !== boden - 352 || u < 0.99) form(ctx, rect(x, yy, w, 5), 'rgba(90,40,30,.4)'); // Stockwerke
  if (diebeH && h > 200) diebe(ctx, x + w / 2 + 20, boden - hoch - 8, diebeH, t);
  void schrift; void zahl;
}
const ort210 = (ctx) => standbild(ctx, 's2 210 strasse', (c) => {
  c.drawImage(himmel('s2 210', W + 80, 900, [1180, 760], 0.62, [[0, '#150b2c'], [0.4, '#33204f'], [0.75, '#7d4f44'], [1, '#e0a04c']]), -40, -40);
  haus(c, 1660, BODEN10, 380, { art: 4, farbe: 'pflaume', fenster: (i) => +(i % 4 === 1), lampe: 'l', stark: 0.9 }); haus(c, 250, BODEN10, 360, { art: 0, farbe: 'backstein', fenster: (i) => +(i % 3 === 0), lampe: 'r', stark: 0.8 });
  haus(c, 1890, BODEN10, 260, { art: 1, farbe: 'schiefer', lampe: 'l', stark: 0.8 }); haus(c, -20, BODEN10, 240, { art: 1, farbe: 'pflaume', lampe: 'r', stark: 0.7 });
  flaeche(c, '210 boden', -40, BODEN10, W + 80, 280, (x, y) => 0.16 + 0.75 * fall(x, y, 1100, 880, 760, 0.25), [[0, '#160d2a'], [0.5, '#5a3f3e'], [1, '#e2a24a']]);
  form(c, rect(-40, BODEN10 - 4, W + 80, 12), '#24163a', sh(0, BODEN10 - 6, 0, BODEN10 + 8, '#d9a25a', 0.5));
});
const fahrt210 = (t, s) => q4(lin(s.w('them') - 0.05, s.w('theft') + 0.62, t));
function h210(ctx, t, s) {
  const q = fahrt210(t, s);
  // oben: die Nacht voller Telefone
  if (q < 1) {
    ctx.save(); ctx.translate(0, -1000 * q);
    ctx.drawImage(himmel('s2 210 nacht', W + 80, H + 60, [900, 620], 0.42, [[0, '#130a28'], [0.5, '#35214f'], [1, '#8a5a48']]), -40, -40);
    const zahl = [s.a - 1, s.w('videos'), s.w('went'), s.w('around'), s.w('around') + 0.2];
    for (let i = TEL.length - 1; i >= 0; i--) {
      if (traeger === 'fach' && i === 0) continue;
      const [x, y, h, look] = TEL[i];
      const da = i < 5 ? zahl[i] : s.w('that showed') + 0.065 * (i - 5);
      const u = i === 0 ? 1 : c3o(lin(da - 0.12, da + 0.42, t));
      if (u <= 0) continue;
      const k = h / 560;
      const [von, versatz] = [i % 2 ? -1 : 1, 1 - u];
      const [px, py] = [x + von * 170 * versatz * k + 7 * Math.sin(t * 0.9 + i), y + 620 * versatz * k + 5 * Math.sin(t * 1.3 + i * 2)];
      halo(ctx, px, py - 30 * k, 420 * k, AMB.hell, 0.55 * u);
      const pic = telefonHand(look, h > 300);
      ctx.drawImage(pic, px - 450 * k, py - 640 * k, 1700 * k, 1700 * k);
    }
    ctx.restore();
  }
  // unten: die Straße mit den beiden Balken
  if (q > 0) {
    ctx.save(); ctx.translate(0, 1080 * (1 - q));
    ort210(ctx);
    halo(ctx, ZWEI.x + 180, 500, 900, AMB.hell, 0.3 * lin(0, 1, (t - s.w('rose')) * 2));
    form(ctx, [[EINS.x, BODEN10 + 2], [EINS.x + EINS.w + 60, BODEN10 + 2], [EINS.x + EINS.w - 60, BODEN10 + 36], [EINS.x - 130, BODEN10 + 36]], 'rgba(14,7,30,.5)');
    balken(ctx, EINS, BODEN10, 1, { diebeH: 0 });
    const u = traeger === 'balken' ? 0 : mix(0.088, 1, bk(lin(s.w('rose') - 0.05, s.w('rose') + 0.85, t), 0.9));
    if (traeger !== 'balken') {
      form(ctx, [[ZWEI.x, BODEN10 + 2], [ZWEI.x + ZWEI.w + 60, BODEN10 + 2], [ZWEI.x + ZWEI.w - 300 * u, BODEN10 + 234], [ZWEI.x - 420 * u, BODEN10 + 234]], 'rgba(14,7,30,.5)');
      balken(ctx, ZWEI, BODEN10, u, { t });
      drin(ctx, rect(ZWEI.x, BODEN10 - ZWEI.h * u, ZWEI.w, ZWEI.h * u + 4), (c) => {
        const an = at(t, s.w('tenfold') - 0.12, 0.45);
        type(c, '10×', ZWEI.x + ZWEI.w / 2, 572 + 160 * (1 - an), { size: 220, align: 'center', color: '#2b1230', a: clamp(an * 1.5) });
        words(c, t, wort(s, 'more than', '', s.w('rose')).slice(0, 2), ZWEI.x + ZWEI.w / 2, 388, { size: 62, align: 'center', color: '#2b1230' });
      });
    }
    words(ctx, t, wort(s, 'theft claims', 'claims', s.a), EINS.x + EINS.w - 4, 700, { size: 84, align: 'right', color: '#fff3d8' });
    ctx.restore();
  }
}
// 2.09 ⇒ 2.10: die Frucht klappt an ihrem Schnitt auf, das leere Fach bleibt stehen und ist ein Telefon
const nach210 = wird('fach', (ctx, u, A, B, t) => {
  legt(ctx, B, [0, 0], [0, 0]);
  const q = q4(lin(0.02, 0.95, u));
  const y0 = FACH9.y;
  for (const sgn of [-1, 1]) {
    ctx.save();
    ctx.translate(-300, y0); ctx.rotate(sgn * 0.16 * q); ctx.translate(300, -y0 + sgn * 900 * q);
    drin(ctx, sgn < 0 ? rect(-400, -700, W + 900, y0 + 700) : rect(-400, y0, W + 900, H), (c) => legt(c, A, [0, 0], [0, 0]));
    if (q > 0.01) form(ctx, rect(-100, sgn < 0 ? y0 - 12 : y0, W + 500, 12), '#ffd98a');
    ctx.restore();
  }
  { const w = c3i(lin(0, 0.42, u)); if (w < 1) ctx.drawImage(finger209(), 712 + osc(t, 5, 3) + 1300 * w, 404 + osc(t, 4, 1) + 420 * w); } // der Finger zieht sich zurück
  const v = s2(lin(0, 0.8, u));
  const [x, y, h] = TEL[0]; const k = h / 560;
  const [cw, ch] = [mix(FACH9.w, 372 * k, v), mix(FACH9.w * 0.5625, 800 * k, v)];
  const [cx, cy] = [mix(FACH9.x, x + 7 * Math.sin(t * 0.9) - 13, v), mix(FACH9.y, y - 74 * k, v)];
  const hd = s2(lin(0.45, 0.95, u));
  if (hd > 0) { ctx.save(); ctx.globalAlpha *= hd; ctx.drawImage(telefonHand(0, true), x + 7 * Math.sin(t * 0.9) - 450, y + 5 * Math.sin(t * 1.3) - 640 + 90 * (1 - hd)); ctx.restore(); }
  if (hd < 1) { ctx.save(); ctx.globalAlpha *= 1 - s2(lin(0.8, 1, u)); halo(ctx, cx, cy, ch * 1.2, AMB.hell, 0.6 * v); form(ctx, (c) => c.roundRect(cx - cw / 2, cy - ch / 2, cw, ch, mix(8, 34, v)), mixHex('#0d0820', '#c9772f', Math.round(v * 10) / 10), orb(cx, cy, ch * 0.8, '#ffd57f', 0.95 * v)); const d = 0.24 * Math.min(cw, ch) * 1.4; form(ctx, [[cx - d * 0.5, cy - d * 0.8], [cx + d * 0.9, cy], [cx - d * 0.5, cy + d * 0.8]], '#fff6dc'); ctx.restore(); }
}, { lead: 0.45, dur: 1.15 });

// ══ 2.11, 2.12 · der leere Platz: ein trockenes Rechteck im Regen, in der Mitte das leere Fach ══
const LEER11 = { x: 1160, y: 404, b: 262, h: 520 };
const RAHMEN12 = { x: 330, y: 110, w: 1260 };
const MINNESOTA = [[-97.24, 49], [-95.15, 49], [-95.15, 49.38], [-94.82, 49.3], [-94.6, 48.72], [-93.8, 48.55], [-92.95, 48.62], [-92.3, 48.3], [-91.4, 48.07], [-90.8, 48.2], [-89.55, 48.0], [-90.6, 47.65], [-91.5, 47.1], [-92.1, 46.76], [-92.29, 46.65], [-92.29, 46.1], [-92.87, 45.7], [-92.75, 45.05], [-92.8, 44.75], [-91.95, 44.35], [-91.25, 43.85], [-91.22, 43.5], [-96.45, 43.5], [-96.45, 45.3], [-96.84, 45.6], [-96.56, 46.05], [-96.8, 46.7], [-97.15, 47.9]];
const mnPunkte = (cx, cy, hoch) => MINNESOTA.map(([lon, lat]) => [cx + (lon + 93.4) * 0.69 * (hoch / 5.9), cy - (lat - 46.4) * (hoch / 5.9)]);
function h211(ctx, t, s) {
  standbild(ctx, 's2 211 ort', (c) => {
    flaeche(c, '211', -40, -40, W + 80, H + 80, (x, y) => 0.24 + 0.46 * fall(x, y, 260, 60, 1100) + 0.05 * Math.sin(x * 0.013 + y * 0.02), [[0, '#1a1232'], [0.4, '#3d3554'], [0.75, '#7d6f6c'], [1, '#d3b48a']], { grain: 0.38 });
    // Spiegelungen der Lampen im nassen Asphalt
    for (const [x, y, r] of [[300, 890, 260], [1620, 930, 300], [860, 850, 180]]) halo(c, x, y, r, AMB.hell, 0.5, { flat: 0.5 });
    for (let k = 0; k <= 6; k++) form(c, rect(118 + k * 298, 96, 12, 640), '#d9cdb6', sh(0, 740, 0, 300, '#8a7a86', 0.7)); // Buchten
    form(c, rect(-40, 84, W + 80, 14), '#d9cdb6'); form(c, rect(-40, -40, W + 80, 104), '#4a4238', sh(0, 70, 0, -10, OLI.hell, 0.6)); // Hecke
    const random = prng(5); for (let k = 0; k < 46; k++) form(c, (q) => q.arc(random() * W, -14 + 70 * random(), 26 + 26 * random(), 0, 7), ['#3a3f22', '#4b5029', '#2d3020'][k % 3], sh(0, -30, 60, 60, '#a5a052', 0.3));
    for (const [i, x] of [273, 571, 869, 1467, 1765].entries()) { form(c, (q) => q.roundRect(x - 96, 170, 226, 500, 70), 'rgba(14,8,28,.55)'); autoOben(c, x, 404 + [6, -10, 4, 8, -4][i], 520, { lack: ['schiefer', 'creme', 'oliv', 'bernstein', 'pflaume'][i], licht: [-0.7, -0.7] }); }
    const { x, y, b, h } = LEER11;
    form(c, (q) => q.roundRect(x - b / 2, y - h / 2, b, h, 46), '#a08f86', sh(x - b, y - h / 2, x + b, y + h / 2, '#dcc7a4', 0.6), orbIn(x, y, 300, '#6d6070', 0.35, 4)); // trocken
    for (const [dx, dy] of [[-60, 130], [30, 150], [70, -60]]) form(c, (q) => q.ellipse(x + dx, y + dy, 24, 15, 0.4, 0, 7), 'rgba(50,36,58,.35)');
  });
  // Regen: Ringe und kurze Striche, das Rechteck bleibt trocken
  const { x: rx, y: ry, b, h } = LEER11;
  const random = prng(77);
  for (let k = 0; k < 190; k++) {
    const [x, y, off, speed] = [random() * W, 90 + random() * 960, random(), 0.9 + 0.5 * random()];
    if (Math.abs(x - rx) < b / 2 + 12 && Math.abs(y - ry) < h / 2 + 12) continue;
    const u = (t * speed + off) % 1;
    if (u < 0.45) { const v = u / 0.45; ctx.strokeStyle = rgba('#fff3dc', 0.85 * (1 - v)); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y, 3 + 17 * v, (3 + 17 * v) * 0.8, 0, 0, 7); ctx.stroke(); } else if (u > 0.86) { const v = (u - 0.86) / 0.14; strich(ctx, [[x - 34 * (1 - v), y - 64 * (1 - v)], [x - 22 * (1 - v), y - 40 * (1 - v)]], 'rgba(255,243,220,.75)', 3.4); }
  }
  // du mit Einkaufstüte und ausgestreckter Fernbedienung
  if (traeger !== 'du') {
    const kommt = c3o(lin(s.r('2.11') + 0.1, s.w('empty') - 0.1, t));
    const [x, y] = [mix(1330, 1196, kommt), mix(1010, 812, kommt)];
    schattenOben(ctx, x + 6, y + 6, [x + 150, y + 118], 128, (c) => personF(c, 0, 0, 1000, { look: flatLook('#1f1430') }), { a: 0.6 });
    form(ctx, (c) => c.roundRect(x + 64, y - 26, 74, 96, 10), '#c9a06c', sh(x + 50, y - 30, x + 130, y + 60, '#ffe6b8', 0.8), sh(x + 140, y + 70, x + 90, y + 20, '#6d4636', 0.7)); form(ctx, (c) => c.arc(x + 86, y - 4, 19, 0, 7), OLI.hell, sh(x + 70, y - 22, x + 90, y, OLI.licht, 0.8)); form(ctx, (c) => c.roundRect(x + 100, y - 30, 20, 74, 9), '#e9c07c'); form(ctx, (c) => c.arc(x + 112, y + 44, 15, 0, 7), '#8a5a9c');
    const druck = Math.max(0, Math.sin((t - s.w('empty')) * 9)) * lin(s.w('empty'), s.w('empty') + 0.05, t) * (1 - lin(s.w('because'), s.w('because') + 0.1, t));
    const arm = [[x - 34, y - 16], [x - 46, y - 70], [x - 54, y - 126]];
    form(ctx, limb(arm, [31, 27, 21]), WHO.du.look.coat[0], sh(x - 90, y - 60, x - 40, y - 70, '#ffe89c', 0.8)); form(ctx, (c) => c.arc(x - 54, y - 138, 20, 0, 7), WHO.du.look.skin[0], sh(x - 72, y - 154, x - 50, y - 134, '#f4c18b', 0.8)); form(ctx, (c) => c.roundRect(x - 62, y - 184, 23, 46, 7), '#1a1130', sh(x - 68, y - 184, x - 44, y - 150, '#8a6cab', 0.7));
    for (let k = 0; k < 2; k++) if (druck > 0.05) { ctx.strokeStyle = rgba(GOLD.licht, 0.8 * druck); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x - 50, y - 186, 22 + 20 * k + 8 * druck, -2.2, -0.94); ctx.stroke(); }
    personOben(ctx, x, y, 134, { wer: WHO.du, richtung: -92, ph: kommt * 1.4, amp: 0.8 * (1 - lin(0.7, 1, kommt)), licht: [-0.7, -0.7], blick: 12 * Math.sin(t * 1.4) * lin(s.w('because'), s.w('because') + 0.4, t) });
  }
  // was fehlt: das leere Fach, winzig. Zu 2.12 wächst es zum Rahmen
  const da = at(t, s.w('missing') - 0.1, 0.45, (x) => bk(x, 1.6));
  if (da > 0 && traeger !== 'du') {
    const q = q4(lin(s.r('2.12') + 0.1, s.w('general') + 0.35, t));
    const [fx, fy, fw] = [mix(LEER11.x, RAHMEN12.x + RAHMEN12.w / 2, q), mix(LEER11.y, RAHMEN12.y + (RAHMEN12.w * 9) / 32, q), Math.exp(mix(Math.log(104 * Math.max(0.05, da)), Math.log(RAHMEN12.w), q))];
    if (q > 0) { ctx.save(); ctx.globalAlpha *= 0.72 * s2(lin(0.3, 1, q)); form(ctx, rect(-60, -60, W + 120, H + 120), '#150b26'); ctx.restore(); }
    fach(ctx, fx, fy, fw, { glut: 0.7 * (1 - 0.7 * q), dick: mix(0.1, 0.045, q), rahmen: { ...OLI, grund: '#6a6034' } });
    // der Boden des Fachs: der Umriss von Minnesota, eingelassen
    const mn = s2(lin(0.55, 1, q));
    if (mn > 0) {
      const k = fw / RAHMEN12.w;
      const pts = mnPunkte(fx, fy + 6 * k, 560 * k);
      ctx.save(); ctx.globalAlpha *= mn;
      form(ctx, pts.map(([x, y]) => [x + 12, y + 16]), '#05030f');
      form(ctx, pts, '#c98a3c', sh(fx - 260 * k, fy - 320 * k, fx + 120 * k, fy + 120 * k, '#ffdc92', 0.9), sh(fx + 260 * k, fy + 300 * k, fx, fy + 40 * k, '#6d3a2a', 0.8));
      const see = prng(12);
      drin(ctx, pts, (c) => { for (let j = 0; j < 34; j++) { const [lx, ly, r] = [fx + (see() - 0.5) * 420 * k, fy + (see() - 0.55) * 460 * k, (4 + 13 * see() ** 2) * k]; form(c, (q2) => q2.ellipse(lx, ly, r * 1.5, r, see() * 3, 0, 7), '#3a2458', sh(lx - r, ly - r, lx + r * 0.4, ly + r * 0.4, '#a983c9', 0.7)); } });
      halo(ctx, fx + 0.23 * 560 * k * 0.0 + (-93.1 + 93.4) * 0.69 * 95 * k, fy + (46.4 - 44.95) * 95 * k, 90 * k, '#fff0c0', 0.9 * (0.85 + 0.15 * Math.sin(t * 2.4)));
      ctx.restore();
    }
    const an = at(t, s.w('minnesota') + 0.02, 0.4, s2) * s2(lin(0.7, 1, q));
    const yb = RAHMEN12.y + (RAHMEN12.w * 9) / 16;
    if (an > 0) type(ctx, 'MINNESOTA', fx, yb + 48, { size: 50, font: 'sans', weight: 800, sp: 26, align: 'center', color: '#fff0c8', a: an });
  }
}
// 2.10 ⇒ 2.11: der Balken kippt nach vorn um und liegt als trockene Parklücke auf dem Asphalt
const nach211 = wird('balken', (ctx, u, A, B, t) => {
  const { x, w, h } = ZWEI;
  const auf = [[x, BODEN10 - h], [x + w, BODEN10 - h], [x + w, BODEN10], [x, BODEN10]];
  const voll = [[380, -70], [W - 380, -70], [W - 170, 1010], [170, 1010]]; // nie das ganze Bild: links und rechts bleibt die Straße stehen
  const { x: lx, y: ly, b, h: lh } = LEER11;
  const liegt = [[lx - b / 2, ly - lh / 2], [lx + b / 2, ly - lh / 2], [lx + b / 2, ly + lh / 2], [lx - b / 2, ly + lh / 2]];
  const [e, f] = [c3i(lin(0, 0.5, u)), c3o(lin(0.5, 1, u))];
  if (u < 0.5) legt(ctx, A, [x + w / 2, BODEN10], [x + w / 2 + (960 - x - w / 2) * e, BODEN10 + 60 * e], 1 + 0.25 * e);
  if (u > 0.36) legt(ctx, B, [lx, ly], [mix(960, lx, f), mix(560, ly, f)], mix(2.6, 1, f), s2(lin(0.36, 0.5, u)));
  const pts = u < 0.5 ? morph(auf, voll, e) : morph(voll, liegt, f);
  const farbe = s2(lin(0.3, 0.62, u));
  const [[x0, y0], , [x1, y1]] = pts;
  form(ctx, pts, mixHex('#d9862e', '#a08f86', Math.round(farbe * 12) / 12), sh(x0, y0, mix(x0, x1, 0.7), mix(y0, y1, 0.6), farbe < 0.5 ? '#ffd47c' : '#dcc7a4', 0.75), sh(x1, y1, mix(x1, x0, 0.8), mix(y1, y0, 0.5), farbe < 0.5 ? '#7a3b24' : '#7d6f7a', 0.6 * (1 - 0.7 * f)));
  if (farbe < 1) for (let i = 1; i < 8; i++) { const v = i / 8; strich(ctx, [[mix(pts[0][0], pts[3][0], v), mix(pts[0][1], pts[3][1], v)], [mix(pts[1][0], pts[2][0], v), mix(pts[1][1], pts[2][1], v)]], rgba('#5a281e', 0.4 * (1 - farbe)), 5 + 5 * e); } // die Stockwerke des Balkens
  if (u < 0.45) { ctx.save(); ctx.globalAlpha *= 1 - lin(0.3, 0.45, u); diebe(ctx, mix(x + w / 2 + 20, 960, e), mix(BODEN10 - h - 8, -420, e), 190 * (1 + e), t); ctx.restore(); }
}, { lead: 0.4, dur: 1.15 });

// ══ 2.14 · der Chip fällt ins Fach, es klickt überall, der Balken sackt zusammen ══
const FACH14 = { x: 470, y: 520, w: 470 };
const klick14 = (s) => s.w('fix came') + 0.1;
const SINK14 = (t, s) => bk(lin(s.w('dropped') - 0.12, s.w('sharply') + 0.25, t), 0.7);
const REIHEN14 = [[430, 150, 9, 0], [520, 205, 7, 40], [640, 285, 5, -30], [800, 390, 4, 60]];
function h214(ctx, t, s) {
  standbild(ctx, 's2 214 ort', (c) => {
    c.drawImage(himmel('s2 214', W + 80, 520, [1420, 420], 0.6, [[0, '#170c2e'], [0.4, '#3a2352'], [0.75, '#8a5a40'], [1, '#e8a850']]), -40, -40);
    for (const [x, w, h] of [[640, 260, 90], [930, 330, 60], [1300, 240, 130], [1560, 420, 80]]) form(c, rect(x, 370 - h, w, h + 6), '#241540', sh(x, 370 - h, x + w, 370, '#8a5a48', 0.5));
    flaeche(c, '214 boden', -40, 366, W + 80, 760, (x, y) => 0.12 + 0.7 * fall(x, y, 1240, 560, 760, 0.6), [[0, '#160d2a'], [0.5, '#5a3f3e'], [1, '#dc9c48']], { grain: 0.4 });
  });
  const geht = klick14(s);
  REIHEN14.forEach(([y, w, n, off], row) => {
    for (let k = 0; k < n; k++) {
      const x = 700 + off + k * w * 1.16;
      if (x > W + 260) continue;
      form(ctx, (c) => c.ellipse(x - 0.04 * w, y + 0.012 * w, 0.5 * w, 0.05 * w, 0, 0, 7), 'rgba(12,6,26,.55)');
      const lack = ['oliv', 'creme', 'schiefer', 'bernstein', 'pflaume'][(k * 2 + row * 3) % 5];
      ctx.drawImage(art(`s2 214 auto ${row} ${lack}`, w + 8, w * 0.42, (c) => auto(c, w / 2 + 4, w * 0.4, w, { lack, nach: 0.6 })), x - w / 2 - 4, y - w * 0.4);
      const wann = geht + 0.18 + 0.055 * (k + row * 1.7);
      const u = lin(wann, wann + 0.14, t);
      if (u > 0) { const pop = bk(u, 3); const [px, py] = [x - 0.05 * w, y - 0.16 * w]; const blitz = 1 - lin(wann, wann + 0.7, t); halo(ctx, px, py, 0.5 * w, AMB.hell, 0.35 + 0.5 * blitz); ctx.drawImage(art(`s2 214 schloss ${row}`, 0.4 * w, 0.44 * w, (c) => schloss(c, 0.2 * w, 0.24 * w, 0.34 * w)), px - 0.2 * w * pop, py - 0.22 * w * pop, 0.4 * w * pop, 0.44 * w * pop); }
    }
  });
  // der hohe Balken auf seiner Hebebühne
  const sinkt = SINK14(t, s);
  if (traeger !== 'balken') hebebuehne(ctx, 1560, 850, 236, mix(560, 128, sinkt), sinkt, t, s);
  // vorn: das Schloss, groß wie eine Hütte. In seinem Bauch ist das leere Fach
  const zu = bk(lin(geht, geht + 0.13, t), 1.4);
  form(ctx, [[150, 1010], [830, 1010], [760, 1090], [-40, 1090]], 'rgba(12,6,26,.6)');
  schlossGross(ctx, zu);
  fach(ctx, FACH14.x, FACH14.y, FACH14.w, { rahmen: { ...OLI, grund: '#8a5a24', licht: '#ffe19a', dunkel: '#5a2c1a' }, glut: 0.5 });
  const f = lin(s.w('free') - 0.1, geht, t);
  if (f > 0) { const e = c3i(f); const yy = mix(-190, FACH14.y, e) - 16 * Math.sin(lin(geht, geht + 0.16, t) * 3.14); chip(ctx, FACH14.x, yy, 425 * mix(1.25, 1, e), { an: 0.8, winkel: 13 * (1 - e) }); halo(ctx, FACH14.x, FACH14.y, 760, AMB.hell, 0.65 * (1 - lin(geht, geht + 0.9, t)) * lin(geht - 0.02, geht + 0.05, t)); }
}
const schlossGross = (ctx, zu) => scaled(ctx, 470, 560, 0.98, (c) => {
  const hoch = 84 * (1 - zu);
  const b = [[-186, -160], [-186, -330 - hoch], [-116, -470 - hoch], [0, -512 - hoch], [116, -470 - hoch], [186, -330 - hoch], [186, mix(-262, -150, zu) - hoch]];
  strich(c, spline(b, 40), '#6d3a1c', 124); strich(c, spline(b, 40).map(([x, y]) => [x - 4, y - 5]), '#b0793a', 96); strich(c, spline(b, 40).map(([x, y]) => [x - 28, y - 16]), '#ffe19a', 22);
  c.drawImage(art('s2 214 schlosskoerper', 760, 740, (q) => { form(q, (p) => p.roundRect(20, 20, 720, 680, 96), GOLD.grund, sh(0, 0, 420, 420, GOLD.licht, 0.85), sh(760, 720, 340, 320, GOLD.tief, 0.9)); form(q, (p) => p.roundRect(20, 20, 720, 60, 40), GOLD.hell); for (const [x, y] of [[76, 130], [684, 130], [76, 640], [684, 640]]) form(q, (p) => p.arc(x, y, 20, 0, 7), GOLD.dunkel, sh(x - 18, y - 18, x + 8, y + 8, GOLD.licht, 0.9)); }), -380, -210);
});
/** Der Balken THEFT CLAIMS steht auf Scherenbeinen und sinkt */
function hebebuehne(ctx, x, boden, w, h, sinkt, t) {
  const schere = mix(230, 44, sinkt); const kiste = h - schere * mix(1, 0.7, sinkt) + mix(0, 60, sinkt);
  const oben = boden - 26 - schere;
  form(ctx, [[x - w / 2, boden], [x + w / 2, boden], [x + w / 2 - 170, boden + 70], [x - w / 2 - 190, boden + 70]], 'rgba(12,6,26,.55)');
  const n = 3;
  for (let k = 0; k < n; k++) { const [y0, y1] = [boden - 22 - (schere * k) / n, boden - 22 - (schere * (k + 1)) / n]; const b = mix(w * 0.36, w * 0.48, sinkt); for (const s of [-1, 1]) { strich(ctx, [[x - s * b, y0], [x + s * b, y1]], s > 0 ? '#2d1a38' : '#7a5a4c', 18); if (s < 0) strich(ctx, [[x - s * b, y0 - 4], [x + s * b, y1 - 4]], '#e3b06c', 5); } form(ctx, (c) => c.arc(x, (y0 + y1) / 2, 10, 0, 7), '#ffe19a'); }
  form(ctx, rect(x - w * 0.58, boden - 26, w * 1.16, 28), '#33203f', sh(0, boden - 28, 0, boden, '#d9a25a', 0.6)); form(ctx, rect(x - w * 0.58, oben - 12, w * 1.16, 24), '#4a3148', sh(0, oben - 14, 0, oben + 12, '#ffd08a', 0.7));
  balken(ctx, { x: x - w / 2, w, h: kiste }, oben - 12, 1, { diebeH: 0, t });
  diebe(ctx, x + 14, oben - 12 - kiste - 12 + 10 * Math.sin(t * 11) * sinkt * (1 - sinkt) * 4, 150, t);
  ctx.save(); ctx.translate(x, oben - 12 - Math.min(kiste, 330) / 2 + 8); type(ctx, 'THEFT', 0, -8, { size: 66, align: 'center', color: '#2b1230' }); type(ctx, 'CLAIMS', 0, 52, { size: 66, align: 'center', color: '#2b1230' }); ctx.restore();
}
// 2.12 ⇒ Clip: das Fach ist der Rahmen. Clip ⇒ 2.14: es schließt sich in das leere Fach des großen Schlosses

// ══ 2.15 · jeder gestohlene Wagen zieht an der Brieftasche des Chefs ══
const FEN15 = { x: 640, y: 96, w: 1210, h: 470 };
const PLATZ15 = Array.from({ length: 8 }, (_, i) => [FEN15.x + 152 + 302 * (i % 4), FEN15.y + 122 + 226 * Math.floor(i / 4)]);
const BEUTEL = [566, 742];
const BAND15 = 772;
function h215(ctx, t, s) {
  standbild(ctx, 's2 215 ort', (c) => {
    flaeche(c, '215', -40, -40, W + 80, H + 80, (x, y) => 0.1 + 0.4 * fall(x, y, 1240, 560, 900), [[0, '#140b28'], [0.45, '#38244f'], [0.8, '#7a5644'], [1, '#c9954a']]);
    fugen(c, -40, -40, W + 80, 860, 190, 86, 'rgba(14,7,30,.3)', 4);
    form(c, rect(FEN15.x - 34, FEN15.y - 34, FEN15.w + 68, FEN15.h + 68), '#3b3a22', sh(0, FEN15.y - 40, 0, FEN15.y + 200, OLI.licht, 0.6)); // Schaufenster
    flaeche(c, '215 fenster', FEN15.x, FEN15.y, FEN15.w, FEN15.h, (x, y) => 0.35 + 0.5 * fall(x, y, 1240, 320, 700), [[0, '#3a2748'], [0.5, '#7a5a5c'], [1, '#e8b873']]);
    for (let i = 0; i <= 4; i++) form(c, rect(FEN15.x + i * 302.5 - 5, FEN15.y, 10, FEN15.h), '#fff0d0'); form(c, rect(FEN15.x, FEN15.y + 228, FEN15.w, 10), '#fff0d0');
    c.save(); c.globalCompositeOperation = 'screen'; form(c, [[FEN15.x + 40, FEN15.y], [FEN15.x + 230, FEN15.y], [FEN15.x + 60, FEN15.y + FEN15.h], [FEN15.x, FEN15.y + FEN15.h], [FEN15.x, FEN15.y + 100]], 'rgba(255,240,208,.1)'); c.restore();
    form(c, rect(FEN15.x - 60, FEN15.y + FEN15.h + 30, FEN15.w + 160, 30), OLI.grund, sh(0, FEN15.y + FEN15.h + 28, 0, FEN15.y + FEN15.h + 60, OLI.licht, 0.7));
    flaeche(c, '215 boden', -40, 880, W + 80, 240, (x, y) => 0.12 + 0.4 * fall(x, y, 1200, 900, 800, 0.3), [[0, '#140b28'], [0.5, '#3f2b45'], [1, '#9a6a42']]);
  });
  const rueck = s.w('my guess') + 0.1;
  const vorn = s.w('from the start');
  const spannung = 1 - s2(lin(rueck, rueck + 0.7, t));
  // das Band läuft rückwärts
  const lauf = -300 * Math.max(0, t - rueck) * s2(lin(rueck, rueck + 0.5, t));
  if (traeger !== 'balken') band(ctx, 760, W + 120, BAND15, 62, traeger === 'chip' ? 0 : lauf);
  const autos = lin(rueck, rueck + 0.1, t);
  PLATZ15.forEach(([x, y], i) => {
    // der Faden zur Brieftasche, daran laufen Münzen hinaus
    const dran = s2(lin(s.w('pay') - 0.25 + 0.11 * i, s.w('pay') + 0.15 + 0.11 * i, t));
    const zug = dran * spannung;
    if (zug > 0.01) {
      const fall_ = 150 * (1 - spannung) + 14 * Math.sin(t * 9 + i) * zug;
      const linie = spline([[x, y], [mix(x, BEUTEL[0], 0.5), mix(y, BEUTEL[1], 0.5) + fall_ + 40 * (1 - dran)], BEUTEL], 26).slice(0, 2 + Math.round(25 * dran));
      strich(ctx, linie, rgba('#5a2c1a', 0.7 * spannung), 7); strich(ctx, linie, rgba(GOLD.hell, spannung), 4);
      for (let k = 0; k < 2; k++) { const u = (t * 0.75 + i * 0.37 + k * 0.5) % 1; if (dran < 1 || spannung < 0.6) continue; const p = linie[Math.round((1 - u) * (linie.length - 1))]; muenze(ctx, p[0], p[1], 17 * Math.min(1, 8 * u, 8 * (1 - u)), { dreh: t * 3 }); }
    }
    if (zug > 0.01 || t < s.w('pay')) { ctx.save(); ctx.globalAlpha *= spannung; ctx.setLineDash([12, 12]); ctx.strokeStyle = 'rgba(58,32,64,.8)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x - 96, y - 46, 192, 92, 34); ctx.stroke(); ctx.restore(); }
    // „from the start“: in jedem Wagen sitzt der Chip
    if (autos > 0) {
      const u = c3o(lin(rueck + 0.35 + 0.13 * (7 - i), rueck + 1.05 + 0.13 * (7 - i), t));
      if (u > 0) { const cx = mix(W + 240, x, u); drin(ctx, rect(FEN15.x, FEN15.y, FEN15.w, FEN15.h), (c) => { c.drawImage(art(`s2 215 auto ${i % 5}`, 240, 110, (q) => { q.translate(120, 55); q.rotate(Math.PI / 2); autoOben(q, 0, 0, 226, { lack: ['oliv', 'pflaume', 'creme', 'schiefer', 'bernstein'][i % 5], licht: [-0.7, 0.7] }); }), cx - 120, y - 55); const an = at(t, vorn - 0.35 + 0.05 * i, 0.4, (v) => v); chip(c, cx, y, 58, { an: an * 0.9 }); }); }
    }
  });
  { const da = s2(lin(rueck - 0.1, rueck + 0.5, t)); if (da > 0 && traeger !== 'chip') chip(ctx, mix(W + 90, 1720, da) + lauf * 0.1, BAND15 - 34, 118, { an: 0.6 }); }
  form(ctx, (c) => c.roundRect(980, 652, 530, 88, 12), '#f0dfb8', sh(970, 650, 1200, 740, '#fff8e2', 0.9), sh(1520, 750, 1400, 690, '#b08f6a', 0.6));
  words(ctx, t, wort(s, 'my guess', 'guess'), 1245, 718, { size: 72, align: 'center', color: '#2b1638' });
  // der Chef von hinten, groß im Vordergrund
  const ruck = zugruck(t, s, spannung);
  personF(ctx, 330 + ruck * 10, 1330, 1130, { ...crowd(1), t, back: 1, l: 0.15, r: 0.95, shade: 0.85, turn: 0.35, lean: 16 * ruck, arms: 'down' });
  const [bx, by] = [BEUTEL[0] + 5 * ruck, BEUTEL[1]];
  form(ctx, (c) => c.roundRect(bx - 96, by - 16, 172, 140, 18), '#6d3f24', sh(bx + 90, by - 20, bx - 40, by + 80, '#e2a35c', 0.8), sh(bx - 100, by + 130, bx, by + 60, '#2d1622', 0.8));
  form(ctx, [[bx - 80, by - 10], [bx - 62, by - 40 - 10 * spannung], [bx + 54, by - 46 - 10 * spannung], [bx + 62, by - 10]], '#e9dcb4', sh(bx - 60, by - 60, bx + 30, by, '#fffbe2', 0.8)); // Scheine
  strich(ctx, [[bx - 88, by - 4], [bx + 68, by - 4]], '#ffcf85', 6);
  form(ctx, (c) => c.arc(bx - 10, by + 58, 13, 0, 7), GOLD.hell);
}
const zugruck = (t, s, spannung) => spannung * lin(s.w('pay'), s.w('pay') + 1, t) * (0.6 + 0.4 * Math.sin(t * 9));
// 2.14 ⇒ 2.15: die Hebebühne sinkt durch den Boden, ihre Platte ist das Förderband
const nach215 = wird('balken', (ctx, u, A, B, t, s) => {
  const q = q4(u);
  legt(ctx, A, [0, 0], [0, -H * q]);
  legt(ctx, B, [0, 0], [0, H * (1 - q)]);
  form(ctx, rect(-40, H * (1 - q) - 30, W + 80, 60), '#23153a', sh(0, H * (1 - q) - 34, 0, H * (1 - q) + 20, '#b98a5a', 0.6)); // Decke
  const v = s2(lin(0.1, 0.9, u));
  if (u < 0.5) hebebuehne(ctx, 1560, 850 - 200 * q, 236, 128, 1, t, s);
  const [x0, x1] = [mix(1423, 760, v), mix(1697, W + 120, v)];
  band(ctx, x0, x1, mix(824 - H * q * 0.5, BAND15, v) + 0, mix(28, 62, v), 0);
}, { lead: 0.45, dur: 1 });

// ══ 2.16 · Tür, Fahrrad, Telefon, dunkle Straße: alle mit demselben leeren Fach ══
const GASSE16 = { x: 1370, y: 210, w: 512 };
const KISTE16 = [330, 902];
function h216(ctx, t, s) {
  standbild(ctx, 's2 216 ort', (c) => {
    flaeche(c, '216', -40, -40, W + 80, 860, (x, y) => 0.12 + 0.6 * fall(x, y, 700, 60, 860), [[0, '#150c2a'], [0.45, '#3b2654'], [0.8, '#836046'], [1, '#d8a04c']]);
    for (let x = 0; x < W; x += 240) form(c, rect(x, -40, 14, 840), 'rgba(14,7,30,.28)');
    flaeche(c, '216 boden', -40, 800, W + 80, 320, (x, y) => 0.14 + 0.7 * fall(x, y, 860, 860, 860, 0.28), [[0, '#160d2a'], [0.5, '#5a3f3e'], [1, '#e2a24a']]);
    form(c, rect(-40, 794, W + 80, 10), '#130a26');
    halo(c, 700, -40, 700, AMB.hell, 0.6);
    for (const [x, w] of [[560, 330], [1000, 560], [1180, 200], [1626, 540]]) form(c, [[x - w / 2, 826], [x + w / 2, 826], [x + w / 2 + (x - 700) * 0.12 + 30, 890], [x - w / 2 + (x - 700) * 0.12 - 30, 890]], 'rgba(14,7,30,.45)');
    haustuer(c, 560, 826, 560, { licht: 0.25, tag: 0.55, klinke: true });
    // das Straßenstück als Schaukasten auf Böcken
    for (const x of [GASSE16.x + 70, GASSE16.x + GASSE16.w - 90]) form(c, [[x, 500], [x + 26, 500], [x + 40, 830], [x + 12, 830]], '#2a1b40', sh(x, 0, x + 30, 0, '#b98a5a', 0.6));
    form(c, rect(GASSE16.x - 18, GASSE16.y - 18, GASSE16.w + 36, (GASSE16.w * 9) / 16 + 36), '#4a3a30', sh(GASSE16.x - 20, GASSE16.y - 20, GASSE16.x + 300, GASSE16.y + 260, '#f0c070', 0.75), sh(W, 560, 1600, 400, '#1c1030', 0.8));
  });
  drin(ctx, rect(GASSE16.x, GASSE16.y, GASSE16.w, (GASSE16.w * 9) / 16), (c) => c.drawImage(art('s2 217 klein', W, H, (q) => gasse(q, 0, 0, null), 0.6), GASSE16.x, GASSE16.y, GASSE16.w, (GASSE16.w * 9) / 16));
  ctx.drawImage(art('s2 216 rad', 620, 420, (c) => rad(c, 310, 400, 600)), 690, 432);
  ctx.save(); ctx.translate(1226, 560); clipTelefon(ctx, 0, 0, 520, { an: 0.62, dreieck: 0 }); ctx.restore();
  form(ctx, [[1130, 812], [1324, 812], [1340, 836], [1112, 836]], '#2a1b40', sh(0, 810, 0, 836, '#d9a25a', 0.6));
  // überall dasselbe leere Fach, eines nach dem anderen glimmt auf
  for (const [i, [x, y, w]] of [[560, 560, 92], [960, 664, 80], [1226, 560, 112], [1500, 322, 76]].entries()) { const an = at(t, s.w('could that') + 0.12 + 0.2 * i, 0.45, s2); fach(ctx, x, y, w, { glut: 0.25 + 0.75 * an, dick: 0.1, rahmen: { ...OLI, grund: '#8a7a3c' } }); }
  // vorn die Kiste voller Chips
  const fallt = lin(s.r('2.16') - 0.05, s.r('2.16') + 0.35, t);
  if (traeger !== 'chip' && fallt < 1) chip(ctx, KISTE16[0] + 60, mix(560, 830, c3i(fallt)), 150, { an: 0.7, winkel: 40 * fallt });
  ctx.drawImage(art('s2 216 kiste', 620, 420, (c) => {
    form(c, [[20, 150], [560, 150], [600, 400], [-10, 400]], '#5a3a2c'); form(c, [[36, 140], [544, 140], [520, 70], [70, 70]], '#1c0f26');
    const random = prng(9); for (let k = 0; k < 13; k++) chip(c, 96 + 400 * random(), 96 + 44 * random(), 130, { an: 0.25, winkel: 70 * (random() - 0.5) });
    form(c, [[14, 136], [566, 136], [596, 410], [-10, 410]], '#8a5a34', sh(560, 130, 240, 300, '#ffcf85', 0.7), sh(-10, 410, 160, 260, '#3a1f2c', 0.8)); for (const y of [226, 316]) form(c, [[0, y], [590, y], [592, y + 7], [0, y + 7]], 'rgba(40,18,34,.6)');
  }), 40, 720);
}
// 2.15 ⇒ 2.16: der Chip fährt vom Band und fällt in die Kiste, die Kamera fährt mit
const nach216 = wird('chip', (ctx, u, A, B) => {
  const q = s2(u);
  legt(ctx, A, [0, 0], [-W * q, 0]);
  legt(ctx, B, [0, 0], [W * (1 - q), 0]);
  form(ctx, rect(W * (1 - q) - 26, -40, 52, H + 80), '#1a1030', sh(W * (1 - q) - 26, 0, W * (1 - q) + 20, 0, '#8d6a5c', 0.6)); // Pfeiler
  const v = s2(lin(0.05, 0.8, u));
  const f = c3i(lin(0.62, 1, u));
  chip(ctx, mix(1640, KISTE16[0] + 60, v), mix(BAND15 - 34, 560, s2(lin(0.2, 0.62, u))) - 120 * Math.sin(3.14 * lin(0.2, 0.75, u)) + 270 * f * 0.35, mix(118, 150, v), { an: 0.7, winkel: 200 * v * (1 - v) });
}, { lead: 0.68, dur: 0.95, aus: 0.12 });

// ══ 2.17 · eine dunkle Gasse, und die Stadt schraubt das Licht hinein ══
const FASSUNG = [1010, 300];
function gasse(ctx, an, t, s) {
  const S = memo('s2 stage gasse', () => stage({ x: 0, h: 1.7, d: 5, yh: 560, f: 900, cx: 900 }));
  standbild(ctx, `s2 217 ort ${an ? 1 : 0}`, (c) => {
    const wand = an ? [[0, '#150c2a'], [0.35, '#4a3248'], [0.7, '#b07c42'], [1, '#ffd382']] : [[0, '#0c071a'], [0.5, '#1c1236'], [1, '#33245a']];
    c.fillStyle = an ? '#2a1a3e' : '#0f0920'; c.fillRect(-60, -60, W + 120, H + 120);
    flaeche(c, `217 himmel ${an}`, 560, -40, 700, 620, (x, y) => 0.5 - 0.4 * (y / 560), [[0, '#140b2a'], [1, '#4a3270']]);
    const z = (x, y, d) => S.pt(x, y, d);
    form(c, [z(-3, 0, 34), z(3, 0, 34), z(3, 7, 34), z(-3, 7, 34)], an ? '#4a3148' : '#1a1133');
    for (const side of [-1, 1]) { // zwei Hauswände, die in die Tiefe laufen
      const quad = [z(side * 2.6, 0, -4.4), z(side * 2.6, 13, -4.4), z(side * 2.6, 13, 34), z(side * 2.6, 0, 34)];
      form(c, quad, wand[1][1]);
      drin(c, quad, (q) => {
        const xs = quad.map(([px]) => px); const left = Math.max(-60, Math.min(...xs)); const right = Math.min(W + 60, Math.max(...xs));
        flaeche(q, `217 wand ${side} ${an}`, left, -60, right - left, H + 120, (x, y) => (an ? 0.1 + 0.9 * fall(x, y, 1010, 420, 640) : 0.2 + 0.3 * fall(x, y, 200, 900, 700)), wand);
        for (let k = 0; k < 60; k++) { const dz = -4.2 + 0.9 * k; const [px, y0] = z(side * 2.6, 13, dz); const [, y1] = z(side * 2.6, 0, dz); if (px < -60 || px > W + 60) continue; q.fillStyle = 'rgba(10,5,24,.18)'; q.fillRect(px, y0, clamp(S.k(dz) * 0.03, 1, 6), y1 - y0); }
        for (let h = 0.45; h < 12; h += 0.45) { const [a, b] = [z(side * 2.6, h, -4.4), z(side * 2.6, h, 34)]; strich(q, [a, b], 'rgba(10,5,24,.2)', 2.4); }
        for (const [dz, h] of [[-1.5, 2.6], [2.2, 2.6], [7, 2.6], [2.2, 6], [7, 6]]) { const win = [z(side * 2.6, h, dz), z(side * 2.6, h + 1.7, dz), z(side * 2.6, h + 1.7, dz + 1.3), z(side * 2.6, h, dz + 1.3)]; form(q, win, '#0d0720'); strich(q, [win[0], win[3]], an ? '#c98f4c' : '#3b2c66', 6); }
      });
    }
    const boden = [z(-2.6, 0, -4.4), z(-2.6, 0, 34), z(2.6, 0, 34), z(2.6, 0, -4.4)];
    form(c, boden, '#120a24'); drin(c, boden, (q) => { flaeche(q, `217 boden ${an}`, -60, 560, W + 120, 580, (x, y) => (an ? 0.12 + 0.9 * fall(x, y, 1010, 800, 640, 0.35) : 0.1 + 0.5 * fall(x, y, 330, 1010, 460, 0.45)), an ? [[0, '#160d2a'], [0.5, '#7a5442'], [1, '#ffcf7c']] : [[0, '#0c071a'], [0.5, '#2d1f48'], [1, '#8a6244']], { grain: 0.4 }); for (let dz = -3.4; dz < 20; dz += 1.1) strich(q, [z(-2.6, 0, dz), z(2.6, 0, dz)], 'rgba(8,4,20,.35)', clamp(S.k(dz) * 0.02, 1.5, 6)); });
    // Tonnen, Leiter
    for (const [x, dz, w] of [[-2.1, 0.6, 0.7], [-2, 2.2, 0.6]]) { const [px, py] = z(x, 0, dz); const k = S.k(dz); form(c, (q) => q.roundRect(px - 0.5 * w * k, py - 1.1 * k, w * k, 1.1 * k, 10), an ? OLI.grund : '#1c1838', sh(px + 0.5 * w * k, 0, px - 0.2 * w * k, 0, an ? OLI.licht : '#3b3260', 0.8)); form(c, (q) => q.roundRect(px - 0.56 * w * k, py - 1.2 * k, 1.12 * w * k, 0.14 * k, 8), an ? OLI.hell : '#2a2350'); }
    // der Arm der Straßenlampe, quer über die Gasse
    strich(c, spline([[1420, 96], [1220, 120], [1040, 150], [FASSUNG[0], 206]], 20), '#120a24', 26); strich(c, spline([[1420, 88], [1220, 112], [1036, 143], [FASSUNG[0] - 4, 204]], 20), an ? '#e0a55c' : '#4a3a70', 8);
    form(c, [[FASSUNG[0] - 90, 286], [FASSUNG[0] - 46, 206], [FASSUNG[0] + 46, 206], [FASSUNG[0] + 90, 286]], an ? OLI.hell : '#2c2850', sh(FASSUNG[0] + 90, 210, FASSUNG[0] - 60, 260, an ? OLI.licht : '#5a4d8a', 0.8)); form(c, (q) => q.ellipse(FASSUNG[0], 286, 90, 13, 0, 0, 7), '#0c0618');
  });
  void t; void s;
}
const HAND17 = { pose: POSE.bottle, yaw: 62, pitch: 0, roll: -84, side: 'right', look: { ...crowd(2).look, coat: [OLI.grund, OLI.licht, OLI.dunkel] }, t: null };
function h217(ctx, t, s) {
  gasse(ctx, 0, t, s);
  const klick = s.w('city') - 0.02;
  const an = s2(lin(klick - 0.04, klick + 0.36, t)); // kein Flackern
  if (an > 0) legt(ctx, foto('gasse', (c) => gasse(c, 1, t, s)), [0, 0], [0, 0], 1, an);
  const [bx, by] = [FASSUNG[0], 262];
  if (an > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= an; form(ctx, [[bx - 70, by + 60], [bx + 70, by + 60], [bx + 560, 1090], [bx - 640, 1090]], null, sh(bx, by + 40, bx - 20, 1000, '#ffc970', 0.5, 1.3)); ctx.restore(); }
  // ein Mensch zögert am Rand des Lichts
  const geht = s2(lin(klick + 0.35, s.b + 0.5, t));
  const [px, py, ph] = [mix(470, 610, geht), mix(930, 890, geht), 430];
  wurf(ctx, px, py, ph, [mix(-90, -300, an), mix(56, 74, an)], (c) => personF(c, 0, 0, 1000, { look: flatLook('#0d0620'), back: 1 }), 0.75);
  personF(ctx, px, py, ph, { ...crowd(8), t, back: 1, ph: geht * 0.8, amp: 0.7 * Math.sin(3.14 * geht), turn: 0.5, l: 0.12, r: 0.25 + 0.75 * an, shade: 0.85, lean: -10 * (1 - geht) * Math.sin(lin(s.a, klick, t) * 3) });
  // die riesige Hand der Stadt
  const kommt = c3o(lin(s.w('can be') - 0.3, s.w('too') + 0.1, t));
  const dreh = lin(s.w('too'), klick, t);
  const los = c3i(lin(klick + 0.45, klick + 1.0, t));
  const hoch = mix(150, 0, s2(lin(s.w('too') - 0.1, klick, t)));
  const [ox, oy] = [1300 * (1 - kommt), 130 * (1 - kommt)];
  birne(ctx, bx + ox, by + oy + hoch, 440, { an, dreh: dreh * 3 });
  if (an > 0) halo(ctx, bx, by + 250, 800, AMB.hell, 0.55 * an);
  if (traeger !== 'hand') stadthand(ctx, bx + ox + 900 * los, by + oy + hoch + 90 * los, 7 * Math.sin(dreh * 3.14 * 3), an);
}
function stadthand(ctx, bx, by, dreh, an = 0) {
  ctx.save();
  ctx.translate(bx + 6, by + 372); ctx.rotate((22 + dreh) * RAD);
  ctx.drawImage(art(`s2 stadthand ${an > 0.5}`, 1900, 900, (c) => {
    const lit = an > 0.5 ? '#ffd58c' : '#9a88c0';
    hand(c, ...aim([420, 400], 'grip', 600, HAND17), 600, { ...HAND17, sleeve: 0.35, l: an > 0.5 ? 1 : 0.35, r: 0.15, top: an > 0.5 ? 0.7 : 0.3, shade: 0.85 });
    form(c, [[850, 262], [1900, 150], [1900, 800], [850, 600]], OLI.grund, sh(850, 200, 1160, 420, lit, 0.6), sh(1100, 800, 1140, 520, OLI.tief, 0.9)); form(c, (q) => q.roundRect(824, 244, 74, 376, 28), OLI.hell, sh(820, 230, 910, 500, lit, 0.7), sh(840, 640, 860, 500, OLI.dunkel, 0.8)); // der Ärmel mit dem Abzeichen
    form(c, (q) => blob(q, [[960, 316, 1], [1290, 296, 1], [1290, 450], [1130, 576, 1], [964, 462]], { k: 0.4 }), '#4b3079', sh(960, 300, 1180, 540, '#a77fc8', 0.7)); type(c, 'CITY', 1128, 434, { size: 108, font: 'sans', weight: 800, sp: 6, align: 'center', color: '#ffe9b0' });
  }), -420, -400);
  ctx.restore();
}
// 2.16 ⇒ 2.17: das Straßenstück im Schaukasten klappt auf und ist die Gasse
const nach217 = wird('', (ctx, u, A, B) => {
  const q = q4(u);
  const [w, x, y] = [mix(GASSE16.w, W + 60, q), mix(GASSE16.x, -30, q), mix(GASSE16.y, -17, q)];
  const k = w / GASSE16.w;
  legt(ctx, A, [GASSE16.x, GASSE16.y], [x, y], k ** 0.8);
  form(ctx, rect(x - 18 * k, y - 18 * k, w + 36 * k, (w * 9) / 16 + 36 * k), '#4a3a30', sh(x, y, x + w * 0.6, y + w * 0.4, '#f0c070', 0.75));
  drin(ctx, rect(x, y, w, (w * 9) / 16), (c) => legt(c, B, [0, 0], [x, y], w / W));
}, { lead: 0.3, dur: 0.95 });

// ══ 2.18 · New York von oben als Rubbellos ══
const HOF18 = Array.from({ length: 12 }, (_, i) => ({ x: 372 + 392 * (i % 4), y: 296 + 196 * Math.floor(i / 3.9999), b: 262, h: 138 }));
HOF18.forEach((hof, i) => { hof.y = 296 + 194 * Math.floor(i / 4); });
const LICHT18 = [1, 4, 6, 7, 10];
const RUBBEL18 = [0, 1, 2, 3, 7, 6, 5, 4, 8, 9, 10, 11]; // Weg der Münze: Reihe für Reihe hin und her, damit der große Arm nicht flackert
const PUNKTE18 = (() => { const random = prng(181); return HOF18.flatMap((hof, i) => Array.from({ length: 5 }, (_, k) => ({ i, k, x: hof.x - 104 + 42 * k + 18 * (random() - 0.5), y: hof.y + 14 + 38 * (random() - 0.5) }))); })();
const WEG18 = PUNKTE18.filter(({ i }) => LICHT18.includes(i)).filter((_, n) => [0, 2, 5, 8, 11, 13, 16, 20, 23].includes(n)); // 9 von 25 = 36 %
function rubbelt(s, n) { const a = s.w('drew lots') - 0.2; const b = s.w('towers') + 0.1; return [mix(a, b, n / 12), mix(a, b, (n + 1.25) / 12)]; }
function h218(ctx, t, s) {
  standbild(ctx, 's2 218 karte', (c) => {
    flaeche(c, '218 tisch', -40, -40, W + 80, H + 80, (x, y) => 0.1 + 0.4 * fall(x, y, 1700, 80, 1000), [[0, '#160d2a'], [0.6, '#4a3148'], [1, '#a8743f']]);
    form(c, (q) => q.roundRect(124, 58, 1690, 990, 40), 'rgba(8,4,18,.6)');
    form(c, (q) => q.roundRect(104, 34, 1690, 990, 40), '#e2c186', sh(1800, 30, 900, 600, '#fff0c4', 0.85), sh(100, 1030, 700, 600, '#a5774c', 0.7));
    // der Stadtplan: Straßenzüge, Block für Block
    const random = prng(44);
    drin(c, (q) => q.roundRect(140, 190, 1618, 640, 22), (q) => {
      q.fillStyle = '#6d5a86'; q.fillRect(140, 190, 1618, 640);
      for (let iy = 0; iy < 10; iy++) for (let ix = 0; ix < 25; ix++) form(q, (p) => p.roundRect(146 + ix * 65.3, 196 + iy * 64.6, 56, 54, 5), ['#c9a06c', '#bd9264', '#d3ad78'][Math.floor(random() * 3)], sh(200 + ix * 65.3, 196 + iy * 64.6, 150 + ix * 65.3, 250 + iy * 64.6, '#f0d29a', 0.4));
      form(q, (p) => { p.moveTo(130, 520); p.bezierCurveTo(240, 600, 150, 760, 300, 850); p.lineTo(130, 850); p.closePath(); }, '#4a3a86', sh(130, 520, 260, 800, '#8a7ad0', 0.6));
      form(q, (p) => { p.moveTo(1500, 180); p.bezierCurveTo(1560, 330, 1720, 360, 1770, 520); p.lineTo(1770, 180); p.closePath(); }, '#4a3a86', sh(1770, 180, 1600, 400, '#8a7ad0', 0.6));
      for (const { x, y, b, h } of HOF18) form(q, (p) => p.roundRect(x - b / 2 - 10, y - h / 2 - 10, b + 20, h + 20, 16), '#5a4474');
    });
    type(c, 'NEW YORK', 172, 154, { size: 118, color: '#3a2046', sp: 8 });
  });
  for (const [i, { x, y, b, h }] of HOF18.entries()) {
    const n = RUBBEL18.indexOf(i); const [von, bis] = rubbelt(s, n); const u = lin(von, bis, t); const hell = LICHT18.includes(i);
    const auf = hell ? c3o(lin(s.w('light towers') - 0.1 + 0.07 * n, s.w('light towers') + 0.75 + 0.07 * n, t)) : 0;
    form(ctx, (c) => c.roundRect(x - b / 2, y - h / 2, b, h, 10), hell ? '#efd294' : '#8d7a9a', sh(x + b / 2, y - h / 2, x - b / 4, y + h / 3, hell ? '#fff6d2' : '#b9a6c0', 0.7));
    if (auf > 0) { ctx.save(); ctx.globalAlpha *= auf; form(ctx, (c) => c.roundRect(x - b / 2, y - h / 2, b, h, 10), '#ffd676', orb(x, y, 190, '#fffbe2', 0.9)); ctx.restore(); }
    if (hell && auf < 0.9) type(ctx, 'LIGHT', x, y + 19, { size: 54, font: 'sans', weight: 800, sp: 8, align: 'center', color: '#8a5a1e', a: 1 - auf * 1.1 });
    if (u < 1) { // silberne Rubbelschicht, ab da weggekratzt, wo die Münze schon war
      ctx.save(); ctx.beginPath();
      const zick = 7; const front = u * zick;
      ctx.rect(x - b / 2 - 4, y - h / 2 + (h * Math.min(zick, front + 0.2)) / zick, b + 8, h + 8); ctx.clip();
      form(ctx, (c) => c.roundRect(x - b / 2, y - h / 2, b, h, 10), '#a79bb5', sh(x - b / 2, y - h / 2, x + b / 3, y + h / 3, '#e9deee', 0.8), sh(x + b / 2, y + h / 2, x, y, '#75658e', 0.7));
      ctx.restore();
      if (u > 0) for (let k = 0; k < 6; k++) form(ctx, (c) => c.ellipse(x - b / 2 + 24 + k * 44 + 8 * Math.sin(k * 3), y - h / 2 + h * u + 6 * Math.sin(k * 5 + 1), 15, 5, 0.3 * Math.sin(k), 0, 7), '#8a7ba0');
    }
  }
  // Lichttürme fahren aus wie Teleskope
  for (const i of LICHT18) { const n = RUBBEL18.indexOf(i); const u = bk(lin(s.w('light towers') - 0.05 + 0.07 * n, s.w('light towers') + 0.7 + 0.07 * n, t), 1.1); if (u > 0.01) lichtturm(ctx, HOF18[i].x + 112, HOF18[i].y + 58, 150 * u, u, t); }
  // dunkle Punkte = schwere Taten draußen in der Nacht
  const da = s.w('serious') - 0.1; const weg = s.w('went down', 0) - 0.12;
  for (const punkt of PUNKTE18) {
    const u = bk(lin(da + 0.03 * punkt.k + 0.02 * punkt.i, da + 0.3 + 0.03 * punkt.k + 0.02 * punkt.i, t), 2);
    if (u <= 0 || (traeger === 'dieb' && punkt === DIEB18)) continue;
    const n = WEG18.indexOf(punkt); const e = n < 0 ? 0 : s2(lin(weg + 0.05 * n, weg + 0.6 + 0.05 * n, t));
    if (e >= 1) continue;
    form(ctx, (c) => c.arc(punkt.x, punkt.y - 64 * e, 11.5 * u * (1 - 0.3 * e), 0, 7), rgba('#1c0f30', 1 - e));
  }
  // gedruckte Zeile
  { const u = bk(lin(da, da + 0.3, t), 2); if (u > 0) form(ctx, (c) => c.arc(176, 866, 14 * u, 0, 7), '#1c0f30'); }
  words(ctx, t, wort(s, 'serious', 'at night', s.a), 208, 884, { size: 52, font: 'sans', weight: 700, sp: 4, color: '#3a2046' });
  // die Hand mit der Münze
  if (traeger !== 'hand') { const [x, y, r] = muenze18(t, s); muenzhand(ctx, x, y, r); }
}
const DIEB18 = PUNKTE18.find(({ i, k }) => i === 6 && k === 1);
const lichtturm = (ctx, x, y, h, an, t) => { for (let k = 0; k < 3; k++) strich(ctx, [[x, y - (h * k) / 3], [x, y - (h * (k + 1)) / 3]], '#3a2450', 13 - 3 * k); strich(ctx, [[x - 14, y], [x + 14, y]], '#3a2450', 9); form(ctx, (c) => c.roundRect(x - 34, y - h - 13, 68, 21, 5), '#3a2450'); for (const d of [-22, 0, 22]) form(ctx, (c) => c.arc(x + d, y - h - 2, 8, 0, 7), '#fffbe2'); halo(ctx, x, y - h, 130, AMB.hell, 0.9 * clamp(an) * (0.95 + 0.05 * Math.sin(t * 7))); };
function muenze18(t, s) {
  for (let n = 0; n < 12; n++) { const [von, bis] = rubbelt(s, n); const [, dann] = rubbelt(s, n); if (t < (rubbelt(s, n + 1)[0] + dann) / 2 || n === 11) { const { x, y, b, h } = HOF18[RUBBEL18[n]]; const u = lin(von, bis, t); const raus = n === 11 ? s2(lin(dann, dann + 0.6, t)) : 0; const vor = n ? HOF18[RUBBEL18[n - 1]] : { x: 1010, y: 540, h: 0 }; const naht = s2(lin(von - 0.05, von + 0.08, t)); const hier = [x + (b / 2 - 14) * Math.sin(u * 7), y - h / 2 + h * u]; return [mix(vor.x, hier[0], naht) + 1000 * raus, mix(vor.y + (vor.h ?? 0) / 2, hier[1], naht) + 700 * raus, 46]; } }
  return [2400, 1400, 46];
}
const HAND18 = { pose: POSE.pinch3, yaw: 40, pitch: 0, roll: -48, look: { ...crowd(2).look, coat: [OLI.grund, OLI.licht, OLI.dunkel] }, l: 0.25, r: 0.8, top: 0.7, shade: 0.8, t: null };
const muenzhand = (ctx, x, y, r) => { ctx.drawImage(art('s2 218 hand', 1500, 1300, (c) => hand(c, ...aim([200, 200], 'index', 520, HAND18), 520, HAND18)), x - 200, y - 220); muenze(ctx, x - 6, y - 4, r, { flach: 0.92 }); };
// 2.17 ⇒ 2.18: das runde Gewinde der Birne ist eine Münze. Sie kratzt die Gasse weg, darunter liegt der Plan
const STRICHE18 = (() => { const pts = []; for (let k = 0; k <= 4; k++) pts.push([k % 2 ? -120 : W + 120, 4 + k * 268]); return pts; })();
const nach218 = wird('hand', (ctx, u, A, B) => {
  legt(ctx, B, [0, 0], [0, 0]);
  const e = lin(0.1, 0.94, u);
  const maske = foto('maske', (c) => {
    c.drawImage(A, 0, 0, W, H);
    c.globalCompositeOperation = 'destination-out';
    const p = e * (STRICHE18.length - 1); const n = Math.floor(p);
    const pts = [...STRICHE18.slice(0, n + 1), ...(n < STRICHE18.length - 1 ? [[mix(STRICHE18[n][0], STRICHE18[n + 1][0], p - n), mix(STRICHE18[n][1], STRICHE18[n + 1][1], p - n)]] : [])];
    if (e > 0) { strich(c, pts, '#000', 330); const random = prng(6); for (let k = 0; k < 60; k++) { const q = random() * p; const m = Math.floor(q); if (m >= STRICHE18.length - 1) continue; const [x, y] = [0, 1].map((i) => mix(STRICHE18[m][i], STRICHE18[m + 1][i], q - m)); form(c, (z) => z.ellipse(x, y + (random() < 0.5 ? -168 : 168), 60 * random() + 20, 8 + 8 * random(), -0.06, 0, 7), '#000'); } }
  });
  legt(ctx, maske, [0, 0], [0, 0], 1, 1 - s2(lin(0.88, 0.99, u)));
  const p = e * (STRICHE18.length - 1); const n = Math.min(STRICHE18.length - 2, Math.floor(p));
  const [x, y] = [0, 1].map((i) => mix(STRICHE18[n][i], STRICHE18[n + 1][i], p - n));
  const ein = s2(lin(0, 0.12, u)); const aus = s2(lin(0.86, 1, u));
  muenzhand(ctx, mix(mix(FASSUNG[0], x, ein), 1010, aus), mix(mix(300, y, ein), 540, aus), mix(70, 46, aus));
}, { lead: 0.55, dur: 1.3, an: 0.08 });

// ══ 2.19 · der Dieb geht einfach in die nächste Straße ══
const DIEB = { look: { coat: ['#1a1034', '#ffcf82', '#0b0618'], legs: ['#130b28', '#c98f4c', '#080412'], shoe: '#080412', skin: ['#3a2448', '#ffcf9a', '#1a1034'], hair: '#0b0618' }, hood: 1, hair: 'short' };
const DIEB_NACHT = { ...DIEB.look, skin: ['#2a1a40', '#6a4a8a', '#1a1034'], coat: ['#1a1034', '#b48ad4', '#0b0618'], legs: ['#130b28', '#8a66ae', '#080412'] };
const LUECKE19 = [[250, 860], [1180, 1690]]; // die helle und die dunkle Straße
const BODEN19 = 868;
const strasse19 = (c, [x0, x1], hell) => {
  const m = (x0 + x1) / 2;
  drin(c, rect(x0, -40, x1 - x0, 900), (q) => {
    flaeche(q, `219 ${hell}`, x0, -40, x1 - x0, 900, (x, y) => (hell ? 0.25 + 0.75 * fall(x, y, m, 470, 460) : 0.12 + 0.24 * fall(x, y, m, 520, 380)), hell ? [[0, '#5a3550'], [0.4, '#a8683c'], [0.75, '#f3b04a'], [1, '#ffe6a4']] : [[0, '#0a0519'], [0.5, '#170e30'], [1, '#3a2760']]);
    const [tief, kante] = hell ? ['#6d3f3a', '#ffcf82'] : ['#150c2c', '#3f2b66'];
    for (const side of [-1, 1]) for (let k = 0; k < 4; k++) { // Häuser laufen in die Tiefe
      const z = (n) => (x1 - x0) * 0.5 * (0.92 * 0.6 ** n + 0.06); const [a, b] = [z(k), z(k + 1)]; const top = (n) => 500 - 470 * 0.62 ** n - 30 * ((k + n) % 2);
      form(q, [[m + side * a, top(k)], [m + side * b, top(k + 1)], [m + side * b, 560 + 40 * 0.5 ** k], [m + side * a, 560 + 300 * 0.5 ** k]], tief, sh(m + side * b * 0.6, 0, m + side * a, 0, kante, hell ? 0.75 : 0.35));
      for (let h = 0; h < 3; h++) { const [xa, xb] = [m + side * mix(a, b, 0.32), m + side * mix(a, b, 0.62)]; const y = mix(top(k), 560, 0.24 + 0.22 * h); form(q, rect(Math.min(xa, xb), y, Math.abs(xa - xb), 52 * 0.6 ** k), hell ? '#4a2634' : '#0b0618'); }
    }
    form(q, [[m - 26, 560], [m + 26, 560], [x1 + 60, 880], [x0 - 60, 880]], hell ? '#e8a548' : '#1c1238', sh(m, 860, m, 580, hell ? '#ffe9b0' : '#3b2a62', 0.8));
    for (let k = 0; k < 4; k++) { const y = 590 + 60 * k * (1 + 0.28 * k); form(q, [[m - 3 - 2 * k, y], [m + 3 + 2 * k, y], [m + 5 + 3 * k, y + 22 + 14 * k], [m - 5 - 3 * k, y + 22 + 14 * k]], hell ? '#fff3cf' : '#4a3a78'); }
  });
  if (hell) for (const side of [-1, 1]) { lichtturm(c, m + side * 176, 716, 380, 1, 0); }
  else for (const side of [-1, 1]) { strich(c, [[m + side * 150, 700], [m + side * 150, 392], [m + side * 104, 372]], '#0b0618', 9); form(c, (q) => q.ellipse(m + side * 96, 378, 22, 9, 0, 0, 7), '#0b0618'); }
};
const ort219 = (ctx) => standbild(ctx, 's2 219 ort', (c) => {
  c.fillStyle = '#120a26'; c.fillRect(-40, -40, W + 80, H + 80);
  LUECKE19.forEach((l, i) => strasse19(c, l, i === 0));
  // drei schwarze Baukörper mit goldener und violetter Kante
  for (const [x0, x1, l, r] of [[-60, 250, 0, 1], [860, 1180, 1, 0], [1690, 1980, 0, 0]]) {
    flaeche(c, `219 bau ${x0}`, x0, -40, x1 - x0, 910, (x, y) => 0.14 + (l ? 0.55 * Math.exp(-(x - x0) / 60) : 0) + (r ? 0.55 * Math.exp(-(x1 - x) / 60) : 0) + 0.05 * (y / 900), [[0, '#1c1238'], [0.4, '#46305e'], [1, '#e0a050']]);
    const mitte = (Math.max(0, x0) + Math.min(W, x1)) / 2; for (let k = 0; k < 4; k++) for (const d of [-62, 62]) { form(c, rect(mitte + d - 34, 60 + k * 190, 68, 108), '#0a0519'); strich(c, [[mitte + d - 40, 172 + k * 190], [mitte + d + 40, 172 + k * 190]], '#3a2850', 9); }
  }
  flaeche(c, '219 gehsteig', -40, 850, W + 80, 260, (x, y) => 0.12 + 0.95 * fall(x, y, 555, 860, 560, 0.5) + 0.1 * fall(x, y, 1435, 860, 300, 0.5), [[0, '#120a26'], [0.5, '#8a5a3e'], [1, '#ffd98a']], { grain: 0.4 });
  form(c, rect(-40, 850, W + 80, 9), '#2a1a38'); for (let x = 40; x < W; x += 190) strich(c, [[x, 862], [x + (x - 960) * 0.22, 1090]], 'rgba(14,7,30,.35)', 4);
});
const geht19 = (t, s) => mix(470, 1500, lin(s.r('2.19') + 0.35, s.r('2.20') + 0.35, t)); // feste Zeilen: im Übergang gehört s noch zum Bild davor
function h219(ctx, t, s) {
  ort219(ctx);
  if (traeger === 'dieb') return;
  const x = geht19(t, s); const h = 560;
  const hell = 1 - s2(lin(760, 980, x));
  const gang = { ph: x / (STRIDE * h), amp: 0.95 };
  wurf(ctx, x, 1006, h, [mix(210, 150, lin(470, 1500, x)), 66], (c) => personS(c, 0, 0, 1000, { ...DIEB, look: flatLook('#0d0620'), ...gang }), 0.35 + 0.5 * hell);
  if (hell < 0.95) halo(ctx, x + 10, 640, 420, VIO.licht, 0.55 * (1 - hell));
  personS(ctx, x, 1006, h, { ...DIEB, look: hell > 0.5 ? DIEB.look : DIEB_NACHT, t, ...gang, l: 0.2 + 0.8 * hell, r: 0.12 + 0.75 * (1 - hell), shade: 0.7, nod: 0.12, wind: 0.15 });
}
// 2.18 ⇒ 2.19: hinein in den hellen Hof. Sein Licht füllt das Bild und ist die helle Straße, der dunkle Punkt darin ist der Dieb
const nach219 = wird('dieb', (ctx, u, A, B, t, s) => {
  const q = q4(u); const k = 11 ** q;
  const f = 1 - q; const hof = HOF18[6];
  const ziel = [mix(DIEB18.x, 480, q), mix(DIEB18.y, 760, q)];
  legt(ctx, A, [DIEB18.x, DIEB18.y], ziel, k);
  const gold = s2(lin(0.22, 0.5, u));
  if (gold > 0) { ctx.save(); ctx.globalAlpha *= gold; form(ctx, rect((hof.x - 131 - DIEB18.x) * k + ziel[0], (hof.y - 69 - DIEB18.y) * k + ziel[1], 262 * k, 138 * k), '#ffd676', sh(W, 0, 700, 700, '#fffbe2', 0.8)); ctx.restore(); }
  const da = s2(lin(0.45, 0.92, u));
  if (da > 0) { // die Häuser schieben sich von den Seiten ins Licht
    drin(ctx, rect(mix(555, -40, da), -40, mix(0, W + 80, da), H + 80), (c) => legt(c, B, [555, 700], [555, 700], mix(1.7, 1, s2(lin(0.45, 1, u)))));
  }
  const h = mix(23, 560, q); const steht = s2(lin(0.3, 0.6, u)); const x = mix(ziel[0], geht19(t, s), s2(lin(0.6, 1, u))); const y = mix(ziel[1] + 11, 1006, s2(lin(0.2, 1, u)));
  if (steht < 1) form(ctx, (c) => c.ellipse(x, y - h * 0.5, mix(11.5, h * 0.2, lin(0, 0.45, u)), mix(11.5, h * 0.5, lin(0, 0.45, u)), 0, 0, 7), rgba('#1c0f30', 1 - steht));
  if (steht > 0) { ctx.save(); ctx.translate(x, y); ctx.scale(1, 1); personS(ctx, 0, 0, h * mix(0.7, 1, steht), { ...DIEB, look: u < 0.75 ? flatLook('#1c0f30') : DIEB.look, t, ph: x / (STRIDE * 560), amp: 0.95 * steht, l: lin(0.75, 1, u), r: 0.12, shade: 0.7, nod: 0.12 }); ctx.restore(); }
  void f;
}, { lead: 0.5, dur: 1.05 });

// ══ 2.20 und 2.21 · etwa hundert Studien, zehn mal zehn dieselbe helle Straße ══
const RASTER = { x: 508, y: 52, b: 126, h: 71, sx: 136, sy: 81 };
const FELD20 = (() => { const random = prng(20); const list = Array.from({ length: 100 }, (_, i) => i); const rang = list.map((i) => [random(), i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i); return list.map((i) => { const r = rang.indexOf(i); return { i, x: RASTER.x + RASTER.sx * (i % 10), y: RASTER.y + RASTER.sy * Math.floor(i / 10), wird: r < 24 ? 'rueber' : 'heim', nachbar: (r * 37) % 100 < 41 ? 'heller' : (r * 37) % 100 < 70 ? 'dunkler' : 'gleich', off: random() }; }); })();
const START20 = 44; // aus diesem Feld kommt die Kamera
FELD20[START20].wird = 'heim';
const feldBild = (art_) => art(`s2 220 feld ${art_}`, 252, 142, (c) => {
  form(c, rect(-5, -5, 262, 152), '#5b4180', sh(0, 0, 150, 130, '#8d6aa8', 0.7));
  for (const [x0, x1, hell] of [[34, 112, 1], [156, 222, art_ === 'heller' ? 1 : 0]]) {
    const m = (x0 + x1) / 2;
    form(c, rect(x0, -5, x1 - x0, 126), hell ? '#f0ab42' : art_ === 'dunkler' ? '#080414' : '#1a1034', hell && orb(m, 66, 62, '#fff0bc', 0.95));
    form(c, [[m - 4, 74], [m + 4, 74], [x1, 121], [x0, 121]], hell ? '#ffe6a0' : art_ === 'dunkler' ? '#120a24' : '#2b1d4c');
    if (hell) for (const d of [-0.34, 0.34]) { strich(c, [[m + d * (x1 - x0), 112], [m + d * (x1 - x0), 34]], '#6d3f2a', 4); form(c, (q) => q.arc(m + d * (x1 - x0), 32, 6, 0, 7), '#fffbe2'); }
  }
  form(c, rect(-5, 119, 262, 28), '#c98f56', sh(70, 118, 150, 140, '#ffe6a0', 0.8)); 
  if (art_ === 'dunkler') for (const x of [172, 190, 208]) personF(c, x, 124, 84, { look: flatLook('#b48ad4'), hood: 1 });
});
const winzig = (n) => art(`s2 220 dieb ${n}`, 60, 60, (c) => personS(c, 30, 59, 56, { ...DIEB, look: flatLook('#12082a'), ph: n / 8, amp: 0.95 }));
function h220(ctx, t, s) {
  standbild(ctx, 's2 220 grund', (c) => flaeche(c, '220', -40, -40, W + 80, H + 80, (x, y) => 0.12 + 0.55 * fall(x, y, 420, 200, 1000), [[0, '#120a26'], [0.55, '#33204f'], [1, '#6b4358']]));
  const nah = s.w('nearby') - 0.1;
  const legende = at(t, s.w('safer') - 0.3, 0.4, (v) => v);
  for (const f of FELD20) {
    const reihe = 0.05 * (Math.abs((f.i % 10) - 4) + Math.abs(Math.floor(f.i / 10) - 4));
    const { x, y } = f; const { b, h } = RASTER;
    const an = f.nachbar === 'heller' ? s2(lin(s.w('safer') - 0.35 + 0.5 * f.off, s.w('safer') + 0.15 + 0.5 * f.off, t)) : f.nachbar === 'dunkler' ? s2(lin(s.w('worse') - 0.45 + 0.4 * f.off, s.w('worse') + 0.05 + 0.4 * f.off, t)) : 0;
    ctx.drawImage(feldBild('gleich'), x, y, b, h);
    if (an > 0) { ctx.save(); ctx.globalAlpha *= an; ctx.drawImage(feldBild(f.nachbar), x, y, b, h); ctx.restore(); }
    if (an > 0) { ctx.strokeStyle = rgba(f.nachbar === 'heller' ? GOLD.hell : VIO.licht, an); ctx.lineWidth = 5; ctx.strokeRect(x - 1, y - 1, b + 2, h + 2); }
    // der Dieb: in den meisten Feldern dreht er um und geht nach Hause
    const u = lin(s.a - 0.6, s.w('mostly') + 0.2 + reihe * 0.6, t);
    const dann = lin(s.w('mostly') + 0.2 + reihe * 0.6, s.w('happened') + 0.7 + reihe * 0.6, t);
    const links = f.wird === 'heim';
    const px = links ? mix(mix(0.24, 0.52, u), -0.06, dann) : mix(mix(0.24, 0.52, u), 0.75, dann);
    const aus = links ? 1 - lin(0.75, 1, dann) : 1 - lin(nah - 0.3, nah + 0.1, t);
    if (aus > 0 && (traeger !== 'dieb' || f.i !== START20)) {
      ctx.save(); ctx.beginPath(); ctx.rect(x, y, b, h); ctx.clip(); ctx.globalAlpha *= aus;
      const geht = dann >= 1 ? 0 : 1; const pic = winzig(geht ? (Math.floor(Math.abs(px) * 40 + f.i) % 8 + 8) % 8 : 0);
      ctx.translate(x + px * b, y + h * 0.95); ctx.scale(links && dann > 0 ? -1 : 1, 1); ctx.drawImage(pic, -30, -58, 60, 60); ctx.restore();
    }
  }
  // Titel links
  const an = at(t, s.w('about') - 0.12, 0.4, (v) => v);
  ctx.save(); ctx.globalAlpha *= an;
  type(ctx, 'ABOUT', 74, 190, { size: 58, font: 'sans', weight: 700, sp: 8, color: '#ffe2a0' }); type(ctx, 'A HUNDRED', 70, 306, { size: 92, color: '#fff3d8' }); type(ctx, 'STUDIES', 70, 408, { size: 92, color: '#fff3d8' });
  ctx.restore();
  if (legende > 0) {
    for (const [i, [bild, wort_, ab]] of [['heller', 'SAFER', s.w('safer')], ['dunkler', 'WORSE', s.w('worse')]].entries()) {
      const u = c3o(lin(ab - 0.3, ab + 0.1, t)); if (u <= 0) continue; const y = 520 + 170 * i;
      ctx.save(); ctx.globalAlpha *= u; ctx.translate(-40 * (1 - u), 0);
      ctx.save(); ctx.beginPath(); ctx.rect(74, y, 116, 126); ctx.clip(); ctx.drawImage(feldBild(bild), 152, 0, 74, 124, 74, y - 24, 116, 194); ctx.restore(); ctx.strokeStyle = i ? VIO.licht : GOLD.hell; ctx.lineWidth = 6; ctx.strokeRect(74, y, 116, 126);
      type(ctx, wort_, 216, y + 88, { size: 72, color: i ? '#d9bdf0' : '#ffd978' }); ctx.restore();
    }
  }
}
// 2.19 ⇒ 2.20: die Kamera steigt, die beiden Straßen sind nur eines von hundert Feldern
const nach220 = wird('', (ctx, u, A, B) => {
  const q = q4(u); const f = FELD20[START20]; const k = mix(Math.log(RASTER.b / W), 0, 1 - q); const kk = Math.exp(k);
  const mitte = [mix(W / 2, f.x + RASTER.b / 2, q ** 0.8), mix(H / 2, f.y + RASTER.h / 2, q ** 0.8)];
  legt(ctx, B, [f.x + RASTER.b / 2, f.y + RASTER.h / 2], mitte, (kk * W) / RASTER.b);
  const a = 1 - s2(lin(0.7, 1, u));
  drin(ctx, rect(mitte[0] - (W * kk) / 2, mitte[1] - (H * kk) / 2, W * kk, H * kk), (c) => legt(c, A, [W / 2, H / 2], mitte, kk, a));
}, { lead: 0.35, dur: 1.15 });

// ══ 2.22 bis 2.24 · er sitzt in einem Zimmer ohne Fenster, und das Kabel führt zu dir ══
const ZIMMER = { x: 40, y: 96, b: 860, h: 800 }; // im Bild von 2.23
const NAH22 = 1.62; const BLICK22 = [462, 545]; // Ausschnitt in 2.22
const TEPPICH = [[176, 742], [726, 742], [842, 872], [66, 872]]; // hinten links, hinten rechts, vorn rechts, vorn links
/** Ein Bild auf ein Trapez am Boden, Zeile für Zeile perspektivisch */
function kippt(ctx, pic, [hl, hr, vr, vl], fein = 3) {
  const wo = hr[0] - hl[0]; const wu = vr[0] - vl[0]; const h = vl[1] - hl[1];
  const breite = (v) => mix(wo, wu, v); const tief = (v) => (Math.abs(wo - wu) < 2 ? v : (1 / wo - 1 / breite(v)) / (1 / wo - 1 / wu));
  for (let y = 0; y < h; y += fein) {
    const [a, b] = [y / h, Math.min(1, (y + fein) / h)]; const [sa, sb] = [tief(a) * pic.height, tief(b) * pic.height];
    ctx.drawImage(pic, 0, Math.min(sa, pic.height - 1), pic.width, Math.max(1, sb - sa), mix(hl[0], vl[0], a), hl[1] + y, breite((a + b) / 2), Math.min(fein, h - y) + 0.6);
  }
}
const teppichBild = () => art('s2 222 teppich', 1360, 800, (c) => {
  c.fillStyle = '#3a2458'; c.fillRect(0, 0, 1360, 800);
  for (let i = 0; i < 100; i++) { const [x, y] = [30 + 131 * (i % 10), 22 + 76 * Math.floor(i / 10)]; form(c, rect(x, y, 120, 66), '#1f1338'); form(c, rect(x + 16, y, 38, 58), '#e0a045', sh(x + 16, y, x + 50, y + 60, '#ffe09a', 0.7)); form(c, rect(x + 74, y, 32, 58), FELD20[i].nachbar === 'heller' ? '#d9983f' : '#4a3270'); }
  for (const x of [0, 1346]) form(c, rect(x, 0, 14, 800), GOLD.dunkel);
});
const zimmer = () => art('s2 222 zimmer', ZIMMER.b, ZIMMER.h, (c) => {
  c.translate(-ZIMMER.x, -ZIMMER.y);
  const { x, y, b, h } = ZIMMER;
  form(c, rect(x, y, b, h), '#241a3e');
  flaeche(c, '222 wand', x + 22, y + 22, b - 44, 640, (px, py) => 0.12 + 0.92 * fall(px, py, 236, 330, 480), [[0, '#1d1430'], [0.4, '#4a3f2c'], [0.75, '#a08a42'], [1, '#f0cf78']]);
  fugen(c, x + 22, y + 22, b - 44, 640, 96, 44, 'rgba(20,12,26,.26)', 3);
  form(c, [[x + 22, 716], [x + b - 22, 716], [x + b - 22, y + h - 14], [x + 22, y + h - 14]], '#2b1d33', sh(452, 700, 452, 900, '#7d5a3a', 0.6));
  form(c, rect(x + 22, 706, b - 44, 14), '#1a1026');
  // ein Rohr und ein Lüftungsgitter statt eines Fensters
  strich(c, [[x + 22, 156], [x + b - 22, 156]], '#2b1e36', 26); strich(c, [[x + 22, 149], [x + b - 22, 149]], '#a8894a', 5); form(c, (q) => q.roundRect(660, 214, 130, 84, 8), '#2b2030', sh(650, 210, 720, 280, '#9a7f48', 0.6)); for (let k = 0; k < 5; k++) strich(c, [[674, 230 + 13 * k], [776, 230 + 13 * k]], '#0f0918', 5);
  // die Birne am Kabel
  strich(c, [[236, 160], [236, 250]], '#120a1c', 5); halo(c, 236, 306, 340, AMB.hell, 0.85); birne(c, 236, 238, 112, { an: 1 });
  kippt(c, teppichBild(), TEPPICH, 2);
  // Beistelltisch
  form(c, (q) => q.ellipse(676, 838, 74, 12, 0, 0, 7), 'rgba(14,7,24,.5)'); for (const d of [-48, 48]) strich(c, [[676 + d * 0.8, 690], [676 + d, 836]], '#3a2430', 11); form(c, (q) => q.roundRect(604, 676, 144, 20, 8), '#8a5a34', sh(600, 670, 700, 700, '#ffd98a', 0.8));
}, 2);
/** Hände an der Brust, die einen Knoten ziehen: über personF({ arms: 'none' }) */
function bindet(c, look, zieht, an = 1) {
  const [coat, lit, dark] = look.coat;
  for (const side of [1, -1]) { const ziel = side > 0 ? [58, -700 - 20 * zieht] : [-26, -650 + 96 * zieht]; const w = [mix(side * 78, ziel[0], an), mix(-560, ziel[1], an)]; const arm = limb([[side * 98, -768], [side * mix(156, 176, an), -628], w], [47, 45, 31]); handShape(c, look, w[0] - side * 22, w[1] + mix(12, -8, an), side > 0 ? Math.PI + 0.3 * an : -0.3 * an, side, 1, 0); form(c, arm, coat, sh(side * 200, -640, side * 120, -640, side < 0 ? lit : dark, 0.7), sh(side * 40, -560, side * 120, -620, dark, 0.8)); }
}
/** Headset von vorn: Bügel über dem Kopf, zwei Muscheln, Mikrofon vor dem Mund */
function headsetVorn(c, x, y) {
  strich(c, circlePts(x, y - 6, 88, 48).filter(([, py]) => py < y - 4).sort((p, q) => p[0] - q[0]), '#241a30', 17); strich(c, circlePts(x, y - 9, 91, 48).filter(([px, py]) => py < y - 26 && px < x + 20).sort((p, q) => p[0] - q[0]), '#e0b566', 5);
  for (const [d, w] of [[-86, 21], [84, 16]]) form(c, (q) => q.ellipse(x + d, y + 10, w, 36, 0, 0, 7), '#241a30', d < 0 && sh(x + d - 24, y - 20, x + d + 6, y + 14, '#e0b566', 0.8));
  strich(c, spline([[x - 88, y + 40], [x - 70, y + 74], [x - 6, y + 70]], 12), '#241a30', 9); form(c, (q) => q.ellipse(x + 2, y + 68, 20, 12, -0.1, 0, 7), '#e0a94f');
}
const MANN22 = { x: 440, y: 822, h: 700 };
const HEADSET22 = [676, 640];
const TREPPE = Array.from({ length: 6 }, (_, k) => ({ x0: 1236 - 26 * k, x1: 1800 + 26 * k, y: 470 + 78 * k })); // Stufe k: Oberkante y
const DU23 = { x: 1490, y: 780, h: 660 };
const OHR23 = [1490 + 0.66 * 78, 780 - 0.66 * (886 - 214)];
const kabel23 = (t) => { const pts = []; const [ax, ay] = [HEADSET22[0] + 40, 700]; for (let i = 0; i <= 150; i++) { const u = i / 150; const mitte = [mix(ax, 1390, u), 706 + 150 * Math.sin(u * Math.PI) * (1 - 0.5 * u) - 190 * u ** 3]; const r = 30 * Math.min(1, 6 * u, 5 * (1 - u)); const a = u * 62 + 0.3 * Math.sin(t); pts.push([mitte[0] + r * Math.cos(a), mitte[1] + r * 0.9 * Math.sin(a)]); } pts.push([1400, 600], OHR23); return pts; };
const SPARBUCH = { x: 1716, y: 758, b: 264, h: 190 };
const ort23 = (ctx) => standbild(ctx, 's2 223 ort', (c) => {
  c.drawImage(himmel('s2 223', W + 80, H + 80, [1500, 300], 0.42, [[0, '#0d0720'], [0.4, '#22164a'], [0.75, '#3f2b72'], [1, '#6d4a9c']]), -40, -40);
  // dein Treppenhaus: Lichtkegel von oben, Stufen von vorn
  halo(c, 1516, 330, 560, AMB.hell, 0.42);
  form(c, rect(1100, 846, 860, 300), '#1a1030', sh(1516, 840, 1516, 1000, '#7d5442', 0.5));
  for (const { x0, x1, y } of TREPPE) { form(c, rect(x0, y, x1 - x0, 80), '#4a3066', sh(1516, y - 10, 1516, y + 90, '#c08a5c', 0.5), sh(x0, 0, x0 + 260, 0, '#1c1238', 0.8), sh(x1, 0, x1 - 260, 0, '#1c1238', 0.8)); form(c, rect(x0 - 8, y - 4, x1 - x0 + 16, 17), '#c9945c', sh(x0, 0, 1500, 0, '#5a3a5c', 0.8), sh(x1, 0, 1540, 0, '#5a3a5c', 0.8)); }
  for (const s_ of [0, 1]) for (let k = 0; k < 6; k++) { const x = s_ ? TREPPE[k].x1 - 14 : TREPPE[k].x0 + 14; strich(c, [[x, TREPPE[k].y], [x, TREPPE[k].y - 150]], '#1c1138', 10); } strich(c, TREPPE.map(({ x0, y }) => [x0 + 14, y - 150]), '#8a5a4c', 18); strich(c, TREPPE.map(({ x1, y }) => [x1 - 14, y - 150]), '#8a5a4c', 18);
});
const finger24 = (ctx, zu) => { for (let f = 0; f < 5; f++) { const x = 1636 + 40 * f; const l = (f === 0 ? 44 : [0, 92, 104, 98, 76][f]) * zu; form(ctx, limb([[x + (f ? 0 : 20), 650], [x - (f ? 8 : 26), 660 + l * 0.6], [x + (f ? 2 : -22), 660 + l]], [21, 18, 12]), '#0c0520'); } };
const sparbuch = (ctx, x, y, b, h) => { form(ctx, (c) => c.roundRect(x - b / 2 + 8, y - h / 2 + 10, b, h, 12), 'rgba(12,6,26,.5)'); form(ctx, (c) => c.roundRect(x - b / 2, y - h / 2, b, h, 12), '#6b7030', sh(x - b / 2, y - h / 2, x + b * 0.2, y + h * 0.2, '#d2c96c', 0.8), sh(x + b / 2, y + h / 2, x, y, '#33361c', 0.7)); strich(ctx, [[x - b / 2 + 18, y - h / 2 + 6], [x - b / 2 + 18, y + h / 2 - 6]], '#33361c', 6); type(ctx, 'SAVINGS', x + 8, y + b * 0.25, { size: b * 0.19, sp: 2, align: 'center', color: '#ffe9a8' }); };
function h222(ctx, t, s) {
  const zurueck = q4(lin(s.r('2.23') - 0.35, s.r('2.23') + 0.95, t));
  const k = Math.exp(mix(Math.log(NAH22), 0, zurueck)); const wo = [mix(960, BLICK22[0], zurueck), mix(560, BLICK22[1], zurueck)];
  ctx.save();
  ctx.translate(...wo); ctx.scale(k, k); ctx.translate(-BLICK22[0], -BLICK22[1]);
  ort23(ctx);
  ctx.drawImage(zimmer(), ZIMMER.x, ZIMMER.y, ZIMMER.b, ZIMMER.h);
  // er: Bademantel, barfuß. Das Headset liegt erst auf dem Tisch, dann hat er es auf
  const auf = s2(lin(s.r('2.23') - 0.1, s.w('calls') + 0.15, t));
  const bindetU = lin(s.w('says') - 0.1, s.w('from your') + 0.75, t);
  const { x, y, h } = MANN22;
  if (zurueck > 0) { const lauf = lin(s.r('2.23') + 0.05, s.w('calls') + 0.35, t); const pts = kabel23(t); const n = Math.max(2, Math.round(pts.length * lauf)); if (lauf > 0) { strich(ctx, pts.slice(0, n), '#120a22', 13); strich(ctx, pts.slice(0, n), '#c98f4c', 5); } }
  form(ctx, (c) => c.roundRect(x - 62, 694, 124, 26, 8), '#5a3a2c', sh(x - 60, 690, x + 40, 716, '#ffd98a', 0.7)); for (const d of [-50, 50]) strich(ctx, [[x + d, 712], [x + d * 1.15, 814]], '#3a2430', 12);
  form(ctx, (c) => c.ellipse(x + 10, y + 2, 120, 15, 0, 0, 7), 'rgba(14,7,24,.55)');
  const nick = 0.25 * Math.sin(t * 2.2) * auf;
  personF(ctx, x, y, h, { ...ANRUFER, t, sit: 1, arms: 'none', turn: 0.4, nod: -0.12 - 0.15 * nick, l: 0.95, r: 0.15, shade: 0.7 });
  scaled(ctx, x, y, h / 1000, (c) => {
    c.translate(0, 214 - 2 * Math.sin(t * 1.6));
    form(c, [[-34, -838], [0, -720], [34, -838], [20, -846], [-20, -846]], ANRUFER.look.skin[0], sh(0, -846, 0, -760, ANRUFER.look.skin[2], 0.5));
    for (const side of [-1, 1]) form(c, (q) => blob(q, [[side * 30, -850, 1], [side * 66, -826], [side * 60, -690], [2, -560, 1], [side * 14, -640]], { k: 0.4 }), '#b7a0c4', sh(-80, -840, 20, -700, '#fff0d2', 0.75), sh(70, -560, 10, -700, '#54406e', 0.6)); // Schalkragen und Gürtel
    form(c, [[-124, -560], [124, -560], [126, -516], [-126, -516]], '#54406e', sh(-130, 0, 20, 0, '#d9bfa0', 0.6)); 
    const u = s2(lin(0.12, 0.6, bindetU)); if (u > 0.02) { c.save(); c.translate(0, -806); c.scale(1.25, 1); krawatte(c, 0, 0, 290 * u, { u: 1, t }); c.restore(); }
    const zieht = Math.sin(3.14 * lin(0.35, 1, bindetU)); const [coat, lit, dark] = ANRUFER.look.coat;
    bindet(c, ANRUFER.look, zieht, s2(lin(0, 0.28, bindetU)));
    if (auf > 0.85) { c.save(); c.globalAlpha *= lin(0.85, 1, auf); headsetVorn(c, 4, -934); c.restore(); }
  });
  { const kopf = [x + 3, y - 0.7 * (934 - 214)]; const tisch = [HEADSET22[0], 640]; const p = [mix(tisch[0], kopf[0], auf), mix(tisch[1], kopf[1], auf) - 90 * Math.sin(3.14 * auf)]; ctx.save(); ctx.translate(...p); ctx.rotate(mix(-0.1, 0, auf)); ctx.globalAlpha *= 1 - lin(0.85, 1, auf); ctx.scale(0.7, 0.7); headset(ctx, 0, 0, 1); ctx.restore(); if (auf < 0.98) strich(ctx, spline([[p[0] - 6, p[1] + 20], [680, 690], [700, 698], HEADSET22.map((v, i) => v + [40, 62][i])], 16), '#120a22', 7); }
  if (zurueck > 0) {
    const greift = s2(lin(s.r('2.24') - 0.25, s.w('account') - 0.05, t));
    const arm24 = greift > 0 && spline([[OHR23[0] + 8, OHR23[1] - 4], [1650, 268], [1786, 330], [1800, 500], [1722, 618]], 40);
    const arm = (c) => { const n = 2 + Math.round(38 * lin(0, 0.8, greift)); form(c, limb(arm24.slice(0, n), Array.from({ length: n }, (_, k) => 8 + 52 * (k / 40) ** 0.7)), '#0c0520'); if (n < 30) form(c, (q) => q.arc(...arm24[n - 1], 8 + 52 * (n / 40) ** 0.7, 0, 7), '#0c0520'); }; // der Schatten quillt aus dem Hörer
    if (greift > 0) { ctx.save(); ctx.globalAlpha *= 0.9; arm(ctx); ctx.restore(); }
    schattenDu(ctx, t);
    if (traeger !== 'buch') sparbuch(ctx, SPARBUCH.x, SPARBUCH.y - 6 * greift, SPARBUCH.b, SPARBUCH.h);
    if (greift > 0.7) { const zu = s2(lin(0.7, 1, greift)); form(ctx, (c) => { blob(c, [[1650, 612], [1722, 560], [1796, 606], [1806, 668], [1730, 690], [1640, 668]]); }, '#0c0520'); finger24(ctx, zu); }
  }
  ctx.restore();
}
const schattenDu = (ctx, t) => {
  const { x, y, h } = DU23;
  form(ctx, (c) => c.ellipse(x, y + 4, 130, 16, 0, 0, 7), 'rgba(12,6,26,.5)');
  personF(ctx, x, y, h, { ...du, t, sit: 1, arms: 'none', turn: -0.35, nod: 0.1, l: 0.6, r: 0.8, shade: 0.65 });
  ohrArm(ctx, x, y, h, du.look, { sinkt: 214 - 2 * Math.sin(t * 1.6), handForm: handShape, andere: [-60, -560] });
};
// 2.21 ⇒ 2.22: das Raster der hundert Straßen kippt nach hinten und ist der Teppich unter seinen Füßen
const nach222 = wird('', (ctx, u, A, B) => {
  const q = q4(u);
  legt(ctx, B, [0, 0], [0, 0]);
  const pos = ([x, y]) => [960 + (x - BLICK22[0]) * NAH22, 560 + (y - BLICK22[1]) * NAH22];
  const ziel = TEPPICH.map(pos); const von = [[0, 0], [W, 0], [W, H], [0, H]];
  const auf = lin(0.3, 0.85, u); const ecken = von.map((p, i) => [mix(p[0], ziel[i][0], q), mix(p[1], ziel[i][1], q)]);
  const pic = freeze(foto('kipp', (c) => { legt(c, A, [0, 0], [0, 0]); if (auf > 0) { c.globalAlpha = s2(auf); const e = s2(lin(0, 0.6, auf)); c.drawImage(teppichBild(), 0, 0, 1360, 800, mix(RASTER.x, 0, e), mix(RASTER.y, 0, e), mix(1360, W, e), mix(806, H, e)); } }));
  ctx.save(); ctx.globalAlpha *= 1 - s2(lin(0.86, 1, u)); kippt(ctx, pic, ecken, 3); ctx.restore();
}, { lead: 0.4, dur: 1.1 });

// ══ 2.25 · deine Ersparnisse sind Regenwasser aus vielen Jahren ══
const TONNE = { x: 960, y0: 330, y1: 880, b: 330 }; // Mitte, Rand, Boden, halbe Breite
const HAHN = [1218, 736];
const tonnenform = ({ x, y0, y1, b }) => [[x - b, y0], [x - b - 26, mix(y0, y1, 0.5)], [x - b + 22, y1], [x + b - 22, y1], [x + b + 26, mix(y0, y1, 0.5)], [x + b, y0]];
function tonne(c) {
  const { x, y0, y1, b } = TONNE;
  form(c, (q) => q.ellipse(x + 40, y1 + 6, b + 90, 34, 0, 0, 7), 'rgba(10,5,24,.55)');
  form(c, (q) => { q.moveTo(x - b, y0); q.quadraticCurveTo(x - b - 60, (y0 + y1) / 2, x - b + 22, y1); q.quadraticCurveTo(x, y1 + 40, x + b - 22, y1); q.quadraticCurveTo(x + b + 60, (y0 + y1) / 2, x + b, y0); q.closePath(); }, '#6b7030', sh(x + 40, y0, x - 60, y1, '#a8a24a', 0.6), sh(x - b - 60, 0, x - 100, 0, '#24260f', 0.95), sh(x + b + 50, 0, x + 120, 0, '#2e3014', 0.8));
  for (let k = -4; k <= 4; k++) { const u = k / 4.6; strich(c, spline([[x + b * u, y0 + 30], [x + (b + 28) * u, (y0 + y1) / 2], [x + (b - 22) * u, y1 + 16 * (1 - u * u)]], 14), 'rgba(24,26,10,.55)', 5); }
  for (const [v, w] of [[0.1, b + 6], [0.86, b + 2]]) { const y = mix(y0, y1, v); form(c, (q) => { q.moveTo(x - w, y); q.quadraticCurveTo(x, y + 46, x + w, y); q.lineTo(x + w, y + 34); q.quadraticCurveTo(x, y + 80, x - w, y + 34); q.closePath(); }, '#4a3a5c', sh(x, y, x - w, y, '#8a76a0', 0.5), sh(x + w, y, x + w * 0.5, y, '#1c1230', 0.8)); }
  form(c, (q) => q.ellipse(x, y0, b, 74, 0, 0, 7), '#33361c', sh(x - b, y0, x, y0 + 60, '#d2c96c', 0.7));
  form(c, (q) => q.ellipse(x, y0 + 6, b - 22, 60, 0, 0, 7), '#eba92f', orb(x + 40, y0 - 6, 300, '#fff0b0', 0.95));
  type(c, 'SAVINGS', x - 62, 640, { size: 118, align: 'center', color: '#ffe9a8', sp: 4 });
}
const ort225 = (ctx) => standbild(ctx, 's2 225 ort', (c) => {
  flaeche(c, '225', -40, -40, W + 80, 880, (x, y) => 0.1 + 0.75 * fall(x, y, 1010, 300, 620) + 0.05 * Math.sin(x * 0.01), [[0, '#130a28'], [0.4, '#33204f'], [0.7, '#7a4f48'], [1, '#e8ac54']]);
  for (let y = 20; y < 830; y += 92) strich(c, [[-40, y], [W + 40, y]], 'rgba(14,7,30,.3)', 6); // Holzwand
  flaeche(c, '225 boden', -40, 820, W + 80, 300, (x, y) => 0.12 + 0.75 * fall(x, y, 1000, 850, 640, 0.35), [[0, '#130a28'], [0.5, '#54443a'], [1, '#c99a4c']]); form(c, rect(-40, 814, W + 80, 12), '#130a28');
  // Fallrohr
  strich(c, [[1420, -40], [1420, 96], [1290, 170], [1200, 178]], '#1c1232', 92); strich(c, [[1412, -40], [1412, 90], [1284, 164], [1200, 170]], '#6b5580', 70); strich(c, [[1392, -40], [1392, 80], [1276, 148], [1200, 152]], '#e0b070', 9);
  halo(c, TONNE.x, TONNE.y0 - 30, 520, AMB.hell, 0.6);
  tonne(c);
  // der Hahn
  form(c, (q) => q.roundRect(1170, 706, 120, 46, 12), '#8f8398', sh(1170, 700, 1220, 750, '#fff0d6', 0.8)); form(c, [[1262, 742], [1304, 742], [1300, 806], [1266, 806]], '#8f8398', sh(1262, 0, 1300, 0, '#fff0d6', 0.7)); form(c, rect(1206, 668, 22, 44), '#4a3a5c');
});
function h225(ctx, t, s) {
  ort225(ctx);
  const { x, y0, b } = TONNE;
  // goldene Tropfen aus dem Fallrohr, Ringe im Wasser
  for (let k = 0; k < 3; k++) { const u = (t * 0.9 + k / 3) % 1; const y = mix(196, y0, c3i(u)); form(ctx, (c) => blob(c, [[1186, y - 22, 1], [1198, y + 4], [1186, y + 18], [1174, y + 4]], { k: 0.4 }), GOLD.hell, sh(1174, y - 10, 1188, y + 8, '#fffbe2', 0.8)); ctx.strokeStyle = rgba('#fffbe2', 0.8 * (1 - u)); ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(1166, y0 + 10, 16 + 78 * u, 4 + 15 * u, 0, 0, 7); ctx.stroke(); }
  // er flüstert von hinten, groß und dunkel
  const nah = s2(lin(s.r('2.25'), s.w('now') + 0.3, t));
  personS(ctx, mix(250, 330, nah), 1420, 1240, { look: { ...ANRUFER.look, coat: ['#3f3056', '#ffcf82', '#1a1030'] }, hair: ANRUFER.hair, t, lean: 0.12 + 0.05 * nah, nod: 0.12 + 0.05 * Math.sin(t * 9), l: 0.05, r: 0.95, shade: 0.8, arms: 'none' });
  { const [kx, ky] = [mix(250, 330, nah) + 24, 262]; ctx.save(); ctx.translate(kx + 4, ky); ctx.scale(1.24, 1.24); headset(ctx, 0, 0, 1); ctx.restore();
    for (let k = 0; k < 3; k++) { const u = (t * 1.1 + k / 3) % 1; ctx.strokeStyle = rgba('#ffe2a0', 0.75 * Math.sin(3.14 * u)); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(kx + 128, ky + 76, 30 + 110 * u, -0.5, 0.45); ctx.stroke(); } }
  // deine Hand liegt schon am Hahn
  const dreh = s2(lin(s.w('gone') - 0.35, s.b, t));
  const zuckt = Math.max(0, Math.sin((t - s.w('now')) * 7)) * lin(s.w('now'), s.w('now') + 0.1, t) * (1 - lin(s.w('now') + 0.8, s.w('now') + 1, t));
  form(ctx, limb([[1217 - 66 * Math.cos(dreh * 0.9), 664 + 20 * dreh], [1217 + 66 * Math.cos(dreh * 0.9), 664 - 20 * dreh]], [17, 17]), '#c98f4c', sh(1150, 640, 1230, 680, '#fff0c0', 0.8));
  ctx.save(); ctx.translate(1236, 668); ctx.rotate((-14 * dreh - 3 * zuckt) * RAD); ctx.drawImage(art('s2 225 hand', 1500, 900, (c) => { const o = { pose: POSE.grip, yaw: 62, roll: -84, side: 'right', look: du.look, l: 0.9, r: 0.2, top: 0.9, shade: 0.75, t: null }; hand(c, ...aim([330, 420], 'grip', 520, o), 520, o); }), -330, -430); ctx.restore();
  if (traeger !== 'tropfen' && t > s.w('gone') - 0.1) tropfen(ctx, 1283, 826, 30 * s2(lin(s.w('gone') - 0.1, s.b - 0.1, t)));
}
const tropfen = (ctx, x, y, r) => { if (r < 0.5) return; form(ctx, (c) => blob(c, [[x, y - 1.7 * r, 1], [x + 0.9 * r, y + 0.1 * r], [x, y + r], [x - 0.9 * r, y + 0.1 * r]], { k: 0.42 }), GOLD.grund, sh(x - r, y - r, x + 0.3 * r, y + 0.4 * r, GOLD.licht, 0.9)); };
// 2.24 ⇒ 2.25: das Sparbuch rollt sich zur Regentonne
const nach225 = wird('buch', (ctx, u, A, B) => {
  const q = q4(u); const { x, y0, y1, b } = TONNE;
  const [bx, by, bb, bh] = [SPARBUCH.x, SPARBUCH.y, SPARBUCH.b, SPARBUCH.h];
  const k = mix(1, (2 * b) / bb, q); const m = [mix(bx, x, q), mix(by, (y0 + y1) / 2, q)];
  legt(ctx, A, [bx, by], m, k);
  const da = s2(lin(0.42, 0.72, u));
  if (da > 0) legt(ctx, B, [x, (y0 + y1) / 2], m, k / ((2 * b) / bb), da);
  const roll = s2(lin(0.2, 0.75, u)); const [w, h] = [(bb / 2) * k, mix((bh / 2) * k, (y1 - y0) / 2, q)];
  const weg = s2(lin(0, 0.2, u)) * (1 - s2(lin(0.76, 0.96, u)));
  if (u < 0.24) sparbuch(ctx, ...m, bb * k, bh * k); // das Buch selbst, bis die Rolle darüber steht
  if (weg > 0) { ctx.save(); ctx.globalAlpha *= weg;
    form(ctx, (c) => { c.moveTo(m[0] - w, m[1] - h); c.quadraticCurveTo(m[0], m[1] - h - 74 * roll, m[0] + w, m[1] - h); c.quadraticCurveTo(m[0] + w + 60 * roll, m[1], m[0] + w - 22 * roll, m[1] + h); c.quadraticCurveTo(m[0], m[1] + h + 40 * roll, m[0] - w + 22 * roll, m[1] + h); c.quadraticCurveTo(m[0] - w - 60 * roll, m[1], m[0] - w, m[1] - h); c.closePath(); }, '#6b7030', sh(m[0] - w, m[1] - h, m[0] + w * 0.2, m[1] + h * 0.2, '#d2c96c', 0.8 * (1 - 0.5 * roll)), sh(m[0] + w, 0, m[0] + w * 0.3, 0, '#2e3014', 0.8));
    if (roll > 0) form(ctx, (c) => c.ellipse(m[0], m[1] - h, w * 0.94, 62 * roll, 0, 0, 7), '#eba92f', orb(m[0], m[1] - h, w, '#fff0b0', 0.9));
    type(ctx, 'SAVINGS', m[0] + mix(8, -62, q), mix(by + bb * 0.25, 640, q), { size: mix(bb * 0.19, 118, q), align: 'center', color: '#ffe9a8', sp: 3 }); ctx.restore(); }
  const finger = 1 - s2(lin(0.08, 0.34, u)); if (finger > 0) { ctx.save(); ctx.globalAlpha *= finger; ctx.translate(...m); ctx.scale(k, k); ctx.translate(-bx, -by); finger24(ctx, 1); ctx.restore(); }
}, { lead: 0.35, dur: 1 });

// ══ 2.26 · die paar Minuten als Schwebebalken, danach käme eine ruhige Wiese ══
const STEG = { y: 640, x0: 250, w: 232 }; // Brett k: x0 + k × w
const RENNT = (t, s) => mix(560, 1230, lin(s.a - 0.2, s.b + 0.6, t));
const ort226 = (ctx) => standbild(ctx, 's2 226 ort', (c) => {
  flaeche(c, '226 himmel', -40, -40, W + 80, H + 80, (x, y) => 0.16 + 0.62 * fall(x, y, 1820, 420, 900) + 0.16 * fall(x, y, 300, 200, 700), [[0, '#130a28'], [0.35, '#3a2458'], [0.65, '#8a5a4c'], [1, '#ffd27c']]);
  // die Schlucht: Wände hintereinander, ganz unten winzige Bäume an einem Fluss
  for (const [k, tief, ton, kante] of [[0, 0.62, '#6b4560', '#e0a060'], [1, 0.78, '#4a2f58', '#b87c54'], [2, 0.92, '#2f1d48', '#80566a']]) {
    const rand = prng(260 + k); const zacke = (x0, x1, n) => Array.from({ length: n + 1 }, (_, i) => [mix(x0, x1, i / n), mix(620 + 70 * k, 1100, (i / n) ** 0.7) + 34 * (rand() - 0.5)]);
    for (const [x0, x1] of [[-40, 760 - 90 * k], [1960, 980 + 110 * k]]) { const pts = [[x0, 620 + 40 * k], ...zacke(x0 + (x1 - x0) * 0.35, x1, 7), [x0, 1120]]; form(c, pts, ton, sh(x1, 640, x0, 1000, kante, 0.45 * (1 - 0.2 * k)), sh(0, 1100, 0, 800, '#120a26', tief)); for (let n = 0; n < 5; n++) strich(c, [[x0, 700 + 60 * k + 56 * n], [mix(x0, x1, 0.4 + 0.1 * n), 706 + 60 * k + 56 * n]], 'rgba(18,10,38,.35)', 6); }
  }
  form(c, [[800, 1000], [930, 1000], [1040, 1120], [700, 1120]], '#d9a25a', sh(0, 1120, 0, 1000, '#5a3a5c', 0.7)); { const rand = prng(9); for (let k = 0; k < 40; k++) { const x = 560 + 640 * rand(); form(c, [[x - 5, 1050], [x + 5, 1050], [x, 1028 - 8 * rand()]], '#0c0618'); } }
  // vorn die beiden Felskanten
  for (const [k, pts] of [[0, [[-40, 700], [160, 720], [230, 900], [180, 1120], [-40, 1120]]], [1, [[1420, 700], [1380, 860], [1430, 1120], [1960, 1120], [1960, 640], [1500, 640]]]]) form(c, (q) => blob(q, pts.map((p, i) => [...p, i > 2 ? 1 : 0]), { k: 0.35 }), ['#2a1a40', '#3a2c30'][k], sh(k ? 1400 : 230, 640, k ? 1700 : 0, 900, '#b9804c', 0.5), sh(0, 1120, 0, 800, '#0a0519', 0.95));
  // die Wiese
  form(c, (q) => { q.moveTo(1452, 652); q.quadraticCurveTo(1640, 596, 1960, 610); q.lineTo(1960, 760); q.quadraticCurveTo(1640, 700, 1470, 730); q.closePath(); }, '#8f8f45', sh(1960, 590, 1600, 700, '#f0dd86', 0.9), sh(1450, 760, 1560, 690, '#4a4a22', 0.7));
  const random = prng(66); for (let k = 0; k < 90; k++) { const x = 1480 + 440 * random(); const y = 640 + 60 * random() - 16 * ((x - 1480) / 440); strich(c, [[x, y], [x + 5 * (random() - 0.5), y - 12 - 13 * random()]], random() < 0.5 ? '#c9c060' : '#5b5f2e', 3); }
  // ein Baum mit einer Bank
  strich(c, spline([[1872, 640], [1866, 500], [1880, 380]], 10), '#4a3040', 26); for (const [x, y, r] of [[1790, 330, 86], [1880, 280, 110], [1930, 360, 90], [1840, 390, 70]]) form(c, (q) => q.arc(x, y, r, 0, 7), '#7d8038', sh(x + r, y - r, x - r * 0.2, y + r * 0.2, '#ffe28a', 0.85), sh(x - r, y + r, x, y, '#3c3f1c', 0.7));
});
function brett(ctx, k, t, s, x = STEG.x0 + k * STEG.w, y = STEG.y, rot = 0, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x + STEG.w / 2, y); ctx.rotate(rot);
  form(ctx, rect(-STEG.w / 2 + 3, 0, STEG.w - 6, 84), '#c98a48', sh(STEG.w / 2, 0, -40, 60, '#ffe0a0', 0.8), sh(-STEG.w / 2, 90, 0, 40, '#5a3230', 0.6)); form(ctx, rect(-STEG.w / 2 + 3, -10, STEG.w - 6, 14), '#ffe6ac');
  for (const d of [-0.44, 0.44]) form(ctx, (c) => c.arc(d * STEG.w, 42, 6, 0, 7), '#5a3230');
  type(ctx, String(k + 1), -34, 66, { size: 74, color: '#3a1c2c', align: 'center' }); type(ctx, 'MIN', 26, 60, { size: 40, font: 'sans', weight: 800, sp: 3, align: 'center', color: '#3a1c2c' });
  ctx.restore();
}
const faellt = (t, s, k) => s.w('few minutes') - 0.1 + 1.02 * k; // wann er das Brett k wegzieht
function h226(ctx, t, s) {
  ort226(ctx);
  const denkt = at(t, s.w('think') - 0.15, 0.4, (v) => v);
  for (let i = 0; i < 5; i++) { type(ctx, 'THINK'[i], 1522 + 78 * i, 632 - 6 * i, { size: 116, align: 'center', color: '#5a3a2c' }); type(ctx, 'THINK'[i], 1517 + 78 * i, 627 - 6 * i, { size: 116, align: 'center', color: '#e9c98a' }); if (denkt > 0) type(ctx, 'THINK'[i], 1517 + 78 * i, 627 - 6 * i, { size: 116, align: 'center', color: '#fffbe6', a: denkt }); }
  if (denkt > 0) halo(ctx, 1680, 590, 330, AMB.licht, 0.5 * denkt);
  if (traeger !== 'tropfen') for (let k = 0; k < 5; k++) { // die fünf Bretter
    const f = faellt(t, s, k); const weg = lin(f, f + 1.1, t); if (weg >= 1) continue;
    const zieht = lin(f - 0.45, f, t); brett(ctx, k, t, s, STEG.x0 + k * STEG.w - 34 * s2(zieht) - 90 * weg, STEG.y + 3 * Math.sin(t * 3 + k) + 620 * c3i(weg), -0.05 * zieht - 1.3 * weg, 1 - lin(0.8, 1, weg));
  }
  // er steht hinten auf dem Fels und zieht mit einer Hakenstange die Bretter weg
  const zug = [0, 1, 2, 3].map((k) => Math.sin(3.14 * lin(faellt(t, s, k) - 0.45, faellt(t, s, k) + 0.4, t))).reduce((a, b) => Math.max(a, b), 0);
  const [mx, my, mh] = [128, 716, 470];
  personS(ctx, mx, my, mh, { ...ANRUFER, t, arms: 'pull', lean: -0.35 * zug, l: 0.1, r: 0.9, shade: 0.75 });
  { ctx.save(); ctx.translate(mx, my); ctx.rotate(-0.2 * zug); ctx.scale(mh / 1000, mh / 1000); headset(ctx, 12, -930, 1.05); krawatte(ctx, 74, -800, 240, { u: 1, weht: 0.5 * zug, t }); ctx.restore(); }
  const akt = clamp(Math.floor((t - faellt(t, s, 0) + 0.45) / 1.02), 0, 4); strich(ctx, [[mx + 80 - 40 * zug, my - 300], [Math.min(STEG.x0 + akt * STEG.w + 20, 760) - 34 * zug, STEG.y + 20]], '#2b1a30', 12); strich(ctx, [[mx + 80 - 40 * zug, my - 304], [Math.min(STEG.x0 + akt * STEG.w + 20, 760) - 34 * zug, STEG.y + 16]], '#d9a25a', 4);
  // du rennst
  if (traeger !== 'tropfen') laeuft226(ctx, t, s);
}
function laeuft226(ctx, t, s, fuss = STEG.y - 10, h = 470) {
  const x = RENNT(t, s); const angst = lin(s.w('frightened') - 0.1, s.w('frightened') + 0.2, t);
  personS(ctx, x, fuss, h, { ...du, t, ph: (x * 1.6) / (STRIDE * 470) + t * 0.9, amp: 1, lean: 0.24 + 0.05 * angst, wind: 0.7, nod: -0.1, turn: 1 - 1.5 * Math.sin(3.14 * lin(s.w('frightened') - 0.1, s.w('stop') + 0.2, t)), l: 0.2, r: 0.95, shade: 0.6 });
}
// 2.25 ⇒ 2.26: der Tropfen fällt in die Tiefe und zieht sich zum schmalen Steg
const nach226 = wird('tropfen', (ctx, u, A, B, t, s) => {
  const q = q4(lin(0, 0.72, u));
  legt(ctx, A, [0, 0], [0, -H * q]); if (q > 0) legt(ctx, B, [0, 0], [0, H * (1 - q)], 1);
  if (q > 0 && q < 1) { const y = mix(H + 60, -60, q); ctx.save(); ctx.globalAlpha *= 1; form(ctx, rect(-40, y - 60, W + 80, 120), '#130a28', sh(0, y - 60, 0, y + 60, '#3a2440', 0.7)); ctx.restore(); }
  const lang = s2(lin(0.44, 0.74, u)); const m = [mix(1283, STEG.x0 + 2.5 * STEG.w, s2(lin(0.15, 0.7, u))), mix(826, STEG.y + 36, s2(lin(0, 0.66, u)))];
  const weg = 1 - s2(lin(0.86, 1, u));
  if (lang <= 0) tropfen(ctx, ...m, mix(30, 46, lin(0, 0.6, u)));
  else { ctx.save(); ctx.globalAlpha *= weg; form(ctx, (c) => c.roundRect(m[0] - mix(42, 2.5 * STEG.w, lang), m[1] - mix(46, 46, lang), mix(84, 5 * STEG.w, lang), mix(92, 94, lang), mix(42, 6, lang)), GOLD.grund, sh(m[0] - 400, m[1] - 60, m[0], m[1] + 30, GOLD.licht, 0.9)); ctx.restore(); }
  const da = c3o(lin(0.52, 0.8, u)); if (da > 0) laeuft226(ctx, t, { ...s, a: s.r('2.26'), b: s.r('2.27') }, m[1] - 46, 470 * da); // erst wenn der Steg unter den Füßen liegt
}, { lead: 0.4, dur: 1.05 });

// ══ 2.27 und 2.28 · die Schleuse: was deine Ersparnisse verlässt, wartet einen Tag ══
const TOR = { b: 172, l: 480, r: 1206, y0: 150, y1: 1040 }; // linkes und rechtes Tor, geschlossen
const PEGEL = { tief: 846, hoch: 742 };
const KAI = { x: 1470, y: 752 };
const ort227 = (ctx) => standbild(ctx, 's2 227 ort', (c) => {
  flaeche(c, '227 himmel', -40, -40, W + 80, H + 80, (x, y) => 0.14 + 0.72 * fall(x, y, 900, 560, 760) + 0.1 * (y / H), [[0, '#130a28'], [0.35, '#38235a'], [0.65, '#8f5c48'], [1, '#ffcf78']]);
  // Rückwand der Kammer aus großen Quadern
  drin(c, rect(-40, 300, 1520, 800), (q) => { flaeche(q, '227 wand', -40, 300, 1520, 800, (x, y) => 0.12 + 0.85 * fall(x, y, 910, 600, 430), [[0, '#1a1030'], [0.4, '#54443a'], [0.75, '#a5843f'], [1, '#ffd98a']]); fugen(q, -40, 300, 1520, 800, 180, 88, 'rgba(20,10,30,.4)', 6); });
  form(c, rect(-40, 280, 1520, 28), OLI.dunkel, sh(0, 276, 0, 310, OLI.licht, 0.7));
  // die Führungstürme der Tore und die Brücke
  for (const x of [TOR.l, TOR.r]) { for (const d of [-34, TOR.b + 8]) form(c, rect(x + d, 0, 26, 1100), '#2b1d33', sh(x + d + (x === TOR.l ? 26 : 0), 0, x + d + (x === TOR.l ? 0 : 26), 0, '#d9a052', 0.6)); }
  // dein Ufer
  form(c, rect(KAI.x, KAI.y, 500, 400), '#6b5140', sh(KAI.x, KAI.y, KAI.x + 260, KAI.y + 120, '#ffd590', 0.7), sh(0, 1120, 0, 860, '#1a1030', 0.9)); form(c, rect(KAI.x - 14, KAI.y - 16, 520, 34), '#d9ab6a', sh(KAI.x - 14, KAI.y - 20, KAI.x + 300, KAI.y + 10, '#fff0c4', 0.7)); fugen(c, KAI.x, KAI.y + 20, 500, 360, 150, 80, 'rgba(26,14,30,.35)', 5);
});
const bruecke227 = (ctx) => ctx.drawImage(art('s2 227 bruecke', 1040, 200, (c) => { c.translate(-420, 0);
  form(c, rect(430, 22, 1000, 140), OLI.grund, sh(470, 20, 900, 160, OLI.licht, 0.7), sh(0, 170, 0, 110, OLI.tief, 0.8)); for (let k = 0; k < 15; k++) for (const y of [38, 146]) form(c, (q) => q.arc(460 + 67 * k, y, 6, 0, 7), '#24260f', sh(454 + 67 * k, y - 6, 463 + 67 * k, y + 2, '#f3e39a', 0.7));
}), 420, 0);
const wasser = (ctx, x0, x1, y, hell, t, key) => { flaecheWasser(ctx, x0, x1, y, hell, key); wellen(ctx, x0, x1, y + 8, 1080, hell ? '#ffe9a8' : '#a77fc8', t, { dichte: 42, a: 0.7, seed: x0 + 60 }); };
const flaecheWasser = (ctx, x0, x1, y, hell, key) => { form(ctx, rect(x0, y, x1 - x0, 1120 - y), hell ? '#7a4a50' : '#2b1a4e', sh(0, y, 0, y + 190, hell ? '#e8a548' : '#5a3f8a', 0.85), sh(0, 1110, 0, 880, '#130a28', 0.9)); form(ctx, rect(x0, y, x1 - x0, 5), hell ? '#fff0b8' : '#a77fc8'); void key; };
function kahn(ctx, x, y, t, wartet = 1) {
  ctx.save(); ctx.translate(x, y + 5 * Math.sin(t * 1.4)); ctx.rotate(0.02 * Math.sin(t * 1.1));
  personS(ctx, 0, -14, 340, { ...ANRUFER, t, l: 0.1, r: 0.9, shade: 0.75, nod: 0.1 - 0.22 * wartet, arms: 'down' });
  ctx.save(); ctx.translate(0, -14); ctx.scale(0.34, 0.34); headset(ctx, 12, -930, 1.05); krawatte(ctx, 74, -800, 250, { t }); ctx.restore();
  form(ctx, (c) => { c.moveTo(-190, -56); c.quadraticCurveTo(0, -18, 200, -62); c.quadraticCurveTo(170, 34, 110, 40); c.lineTo(-120, 40); c.quadraticCurveTo(-176, 20, -190, -56); c.closePath(); }, '#4a3040', sh(200, -70, 40, 0, '#e0a458', 0.7), sh(0, 44, 0, -10, '#160c26', 0.8)); strich(ctx, spline([[-186, -52], [0, -16], [196, -58]], 14), '#c98f4c', 8);
  ctx.restore();
}
function griff(ctx, x, y, u, an = 0, h = 210) { // der große Hebel CANCEL
  form(ctx, [[x - 58, y], [x + 58, y], [x + 40, y - 46], [x - 40, y - 46]], '#4a3040', sh(x - 60, y - 50, x + 30, y, '#e0a458', 0.7));
  ctx.save(); ctx.translate(x, y - 34); ctx.rotate(mix(-0.5, 0.75, u)); if (an) halo(ctx, 0, -h, 190, AMB.hell, 0.8 * an);
  form(ctx, limb([[0, 0], [0, -h + 30]], [15, 12]), '#8f8398', sh(-16, 0, 8, 0, '#fff0d6', 0.8)); form(ctx, (c) => c.roundRect(-26, -h - 62, 52, 112, 24), GOLD.grund, sh(-30, -h - 70, 14, -h, GOLD.licht, 0.9), sh(30, -h + 50, 0, -h, GOLD.dunkel, 0.7)); ctx.restore();
  form(ctx, (c) => c.arc(x, y - 36, 22, 0, 7), '#2b1d33', sh(x - 20, y - 56, x + 6, y - 30, '#d9a052', 0.8));
}
const cancelSchild = (ctx, x, y, w = 268) => { form(ctx, (c) => c.roundRect(x - w / 2, y, w, w * 0.32, 10), '#f3e3bd', sh(x - w / 2, y, x + w * 0.2, y + 60, '#fff9e6', 0.8), sh(x + w / 2, y + w * 0.34, x, y + 30, '#b08a62', 0.6)); type(ctx, 'CANCEL', x, y + w * 0.232, { size: w * 0.205, font: 'sans', weight: 800, sp: w * 0.008, align: 'center', color: '#2b1638' }); };
function tore227(t, s) { // 1 = unten, zu
  const zu = (ab, dauer) => { const u = lin(ab, ab + dauer, t); return u < 1 ? c3i(u) : 1 - 0.035 * Math.exp(-7 * (t - ab - dauer)) * Math.abs(Math.sin((t - ab - dauer) * 14)); };
  const links = zu(s.w('make him') - 0.35, 0.55);
  const rechtsAuf = s2(lin(s.w('leaves') - 0.5, s.w('leaves'), t));
  const rechts = zu(s.w('make him') - 0.15, 0.55) - rechtsAuf + (t > s.w('held') - 0.2 ? zu(s.w('held') - 0.2, 0.5) * 1 : 0);
  return [links, clamp(rechts)];
}
const schiff227 = (t, s) => mix(1760, 932, s2(lin(s.w('leaves') - 0.25, s.w('held') - 0.05, t)));
function h227(ctx, t, s) {
  ort227(ctx);
  const [links, rechts] = tore227(t, s);
  wasser(ctx, -40, TOR.l + 40, PEGEL.tief, false, t, 'l'); const stand = mix(PEGEL.tief, PEGEL.hoch, s2(lin(s.w('make him') + 0.25, s.w('leaves') - 0.3, t)));
  wasser(ctx, TOR.l + 40, KAI.x, stand, true, t, 'm'); // die Kammer füllt sich, sobald die Tore zu sind
  ctx.drawImage(art('s2 227 uebergang', 460, 280, (c) => { flaecheWasser(c, 0, 460, 0, false, 'l'); c.globalCompositeOperation = 'destination-in'; const g = c.createLinearGradient(0, 0, 460, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.09, '#000'); g.addColorStop(0.3, 'rgba(0,0,0,.92)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(-10, -10, 480, 300); }), TOR.l, stand); // das Wasser geht ohne Kante ineinander über
  // der Pegel: 24 Striche füllen sich
  const tag = lin(s.w('held') - 0.1, s.w('until then') + 0.4, t); const da = at(t, s.w('held') - 0.35, 0.4, (v) => v);
  if (da > 0) {
    ctx.save(); ctx.globalAlpha *= da; form(ctx, (c) => c.roundRect(712, 330, 454, 108, 14), '#f3e3bd', sh(710, 326, 1000, 440, '#fff9e6', 0.8), sh(1170, 440, 1000, 380, '#b08a62', 0.6)); type(ctx, '24 HOURS', 940, 412, { size: 84, align: 'center', color: '#2b1638', sp: 3 });
    for (let k = 0; k < 24; k++) form(ctx, rect(716 + 19 * k, 452, 11, k % 6 ? 22 : 34), k / 24 < tag ? '#ffe08a' : 'rgba(30,16,36,.6)'); ctx.restore();
  }
  // dein Schiff
  if (t > s.w('leaves') - 0.6 && traeger !== 'schiff') { const x = schiff227(t, s); const y = PEGEL.hoch + 12 + 4 * Math.sin(t * 1.5); drin(ctx, rect(TOR.l + 40, 0, KAI.x - TOR.l - 40, H), (c) => { form(c, (q) => q.ellipse(x, y + 60, 170, 40, 0, 0, 7), rgba('#ffe08a', 0.35)); goldschiff(c, x, y, 370, { t, flip: true }); }); }
  if (traeger !== 'mann') kahn(ctx, 232, PEGEL.tief + 4, t, lin(s.w('wait') - 0.2, s.w('wait') + 0.4, t));
  for (const [x, u, seite] of [[TOR.l, links, 1], [TOR.r, rechts, -1]]) { const y0 = mix(TOR.y0 - 860, TOR.y0, u); if (y0 > -900) { torBild(ctx, x, y0, TOR.y1 - TOR.y0, TOR.b, seite); for (const d of [0.2, 0.8]) strich(ctx, [[x + d * TOR.b, -20], [x + d * TOR.b, y0 - 30]], '#120a22', 9); } }
  bruecke227(ctx);
  // Titel auf der Brücke
  if (traeger !== 'titel') { const u = lin(s.r('2.27') - 0.1, s.r('2.27') + 0.3, t); type(ctx, 'ASTRA’S IDEA', 940, 122, { size: 92, align: 'center', color: '#fff0c4', sp: 5, a: u }); }
  // Gischt, wenn die Tore aufsetzen
  for (const [x, ab] of [[TOR.l, s.w('make him') + 0.2], [TOR.r, s.w('make him') + 0.4], [TOR.r, s.w('held') + 0.3]]) { const u = lin(ab, ab + 0.7, t); if (u > 0 && u < 1) { const zufall = prng(Math.round(ab * 10)); for (let k = 0; k < 26; k++) { const seite = k % 2 ? 1 : -1; const [weit, hoch, dick] = [40 + 170 * zufall(), 40 + 150 * zufall(), 4 + 8 * zufall()]; form(ctx, (c) => c.arc(x + TOR.b / 2 + seite * (TOR.b / 2 + 14 + weit * u), (x === TOR.l && seite < 0 ? PEGEL.tief : stand) - 4 * u * (1 - u) * hoch, dick * (1 - 0.6 * u), 0, 7), rgba('#ffeec0', 0.9 * lin(0, 0.12, u) * (1 - u))); } } }
  // dein Ufer: Griff und du
  const kann = at(t, s.w('cancel') - 0.12, 0.35, (v) => v);
  griff(ctx, 1556, KAI.y - 14, 0, kann * (0.8 + 0.2 * Math.sin(t * 6)), 176); cancelSchild(ctx, 1622, KAI.y + 28);
  form(ctx, (c) => c.ellipse(1752, KAI.y - 10, 90, 10, 0, 0, 7), 'rgba(20,10,30,.5)');
  personS(ctx, 1752, KAI.y - 12, 370, { ...du, t, flip: true, l: 0.2, r: 0.95, shade: 0.6, arms: 'none', nod: 0.1 }); 
  scaled(ctx, 1752, KAI.y - 12, 0.37, (c) => { const u = kann; const h_ = [mix(60, 236, u), mix(-520, -640, u)]; handShape(c, du.look, h_[0] + 20, h_[1], 0, 1, 1, 0); form(c, limb([[-10, -762], [mix(-30, 90, u), mix(-610, -690, u)], h_], [50, 46, 30]), du.look.coat[0], sh(h_[0] + 40, h_[1] - 60, 0, -640, du.look.coat[1], 0.8)); }, 0, true);
  ki(ctx, 'chatgpt', 1530, 172, 112, { spricht: 0.35 + 0.35 * Math.sin(t * 5) * lin(s.a, s.a + 0.3, t), name: 'unten', tuch: 1, schrift: 44, t });
}
// 2.26 ⇒ 2.27: zwischen Balken und Wiese fallen zwei Tore. Links bleibt er zurück, rechts bist du
const nach227 = wird('', (ctx, u, A, B) => {
  const q = s2(lin(0, 0.58, u)); // ein Torblatt fällt von oben, dahinter liegt die Schleuse
  const y = mix(-H - 160, 0, q); const auf = s2(lin(0.58, 1, u));
  legt(ctx, A, [0, 0], [0, 0]);
  if (y > -H - 150 && auf <= 0) { torblatt(ctx, 0, y); return; }
  legt(ctx, B, [W / 2, H / 2], [W / 2, H / 2], mix(1.12, 1, auf));
  for (const side of [-1, 1]) torblatt(ctx, side * (W / 2 + 80) * auf, y, side);
}, { lead: 0.55, dur: 1.4 });
const torblatt = (ctx, x, y, side = 0) => {
  const pic = art('s2 227 torblatt', W, H + 100, (c) => { schleusentor(c, 0, 40, H + 90, W / 2, { seite: -1 }); schleusentor(c, W / 2, 40, H + 90, W / 2, { seite: 1 }); });
  if (!side) ctx.drawImage(pic, x, y - 80); else if (side < 0) ctx.drawImage(pic, 0, 0, W / 2, H + 100, x, y - 80, W / 2, H + 100); else ctx.drawImage(pic, W / 2, 0, W / 2, H + 100, W / 2 + x, y - 80, W / 2, H + 100);
};

// ══ 2.29 und 2.30 · er hält die Angst eine Stunde oben, aber nicht bis morgen ══
const BALLON = { x: 1236, y: 372, r: 318 };
const HOR = 676; // Horizont in 2.29 bis 2.31
const tasten = (c) => { // eine riesige Tastatur als Landschaft
  form(c, rect(-40, HOR, W + 80, 460), '#1a1030');
  for (const [k, [y, h, b, off]] of [[690, 50, 158, -60], [752, 70, 196, -130], [838, 98, 250, -40], [956, 140, 326, -190]].entries()) for (let x = off - 20, n = 0; x < W + 60; x += b, n++) {
    const sx = (v) => 960 + (v - 960) * (1 - 0.03); const [l, r] = [x + 8, x + b - 8]; const hell = Math.exp(-((((l + r) / 2 - 420) / 620) ** 2));
    form(c, (q) => q.roundRect(l - 4, y, r - l + 8, h + 4, 14), '#0f0822'); form(c, (q) => q.roundRect(sx(l + 10), y - 8, r - l - 20, h - 16, 12), ['#4a3a5c', '#523f60', '#5a4462', '#654a62'][k], sh(l, y - 20, l + b * 0.8, y + h, '#ffc070', 0.25 + 0.55 * hell), sh(r, y + h, l + b * 0.5, y, '#1c1238', 0.6));
    type(c, ['1234567890-=', 'QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'][k][n % [12, 10, 9, 7][k]], l + 30 + 6 * k, y + h * 0.56, { size: h * 0.56, font: 'sans', weight: 600, color: ['#8a6a7a', '#a07a7e', '#b58a80', '#c49a84'][k] });
  }
};
const himmel229 = (n) => art(`s2 229 ort ${n}`, W, H, (c) => {
  c.drawImage(himmel(`s2 229 ${n}`, W + 80, 760, [300, 700], n ? 0.42 : 0.9, n ? [[0, '#070414'], [0.4, '#150d30'], [0.75, '#2f2050'], [1, '#5a3a6a']] : [[0, '#1c1038'], [0.35, '#5a2f58'], [0.65, '#c0683c'], [1, '#ffd278']]), -40, -40);
  tasten(c); if (n) { c.save(); c.globalCompositeOperation = 'multiply'; form(c, rect(-40, HOR, W + 80, 460), '#6a5a9c'); c.restore(); }
});
const ballonPrall = (r, zug = 0) => Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * 2 * Math.PI - Math.PI / 2; const unten = Math.max(0, Math.sin(a)); return [Math.cos(a) * r * (1.04 - 0.16 * unten ** 2) * (1 + zug), Math.sin(a) * r * (1 + 0.16 * unten ** 3)]; });
const HAUT = Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * 2 * Math.PI - Math.PI / 2; const f = 1 + 0.1 * Math.sin(5 * a) + 0.06 * Math.sin(9 * a + 1); return [Math.cos(a) * 330 * f, 448 + Math.sin(a) * (Math.sin(a) > 0 ? 52 : 34) * f + 10 * Math.sin(6 * a)]; });
function ballon(ctx, x, y, r, luft, t, schrift = 1) {
  const pts = morph(HAUT, ballonPrall(r), luft).map(([px, py]) => [x + px, y + py]);
  form(ctx, (c) => blob(c, pts), '#33205c', sh(x - r * 1.1, y - r * 0.3, x + r * 0.2, y + r * 0.2, '#e08a5a', 0.55 * luft + 0.2), sh(x + r, y + r, x, y, '#0d0720', 0.85));
  if (luft > 0.3) { ctx.save(); ctx.globalAlpha *= lin(0.3, 0.8, luft); ctx.translate(x - r * 0.5, y - r * 0.52); ctx.rotate(-0.7); form(ctx, (c) => c.ellipse(0, 0, r * 0.2, r * 0.08, 0, 0, 7), 'rgba(255,214,160,.55)'); ctx.restore(); }
  if (luft < 0.9) for (const [d, k] of [[-0.5, 0.3], [0.1, 0.5], [0.55, 0.2]]) strich(ctx, spline([[x + d * 330 - 60, y + 448 - 14 * k], [x + d * 330, y + 440 + 14 * k], [x + d * 330 + 70, y + 452]], 10), rgba('#c79ad0', 0.9 * (1 - luft)), 6);
  if (luft < 0.5) form(ctx, (c) => blob(c, pts), null, sh(x, y + 400, x + 40, y + 500, '#9a6ab4', 0.7 * (1 - 2 * luft)));
  if (schrift > 0) type(ctx, '1 HOUR', x, y + 44 * (r / 318), { size: 158 * (r / 318), align: 'center', color: '#ffe6b0', a: schrift });
}
function h229(ctx, t, s) {
  const nacht = s2(lin(s.r('2.30') - 0.25, s.r('2.30') + 1.2, t));
  ctx.drawImage(himmel229(0), 0, 0, W, H);
  const sonne = mix(566, 800, s2(lin(s.r('2.30') - 0.5, s.r('2.30') + 0.95, t)));
  drin(ctx, rect(0, 0, W, HOR), (c) => { halo(c, 300, sonne, 460, '#ffb860', 0.9 * (1 - nacht)); form(c, (q) => q.arc(300, sonne, 92, 0, 7), '#ffe2a0', sh(300, sonne + 100, 300, sonne - 60, '#ff9d4a', 0.7)); });
  if (nacht > 0) { ctx.save(); ctx.globalAlpha *= nacht; ctx.drawImage(himmel229(1), 0, 0, W, H); sterne(ctx, t, 60, 520, 29); ctx.restore(); }
  const { x, y, r } = BALLON;
  const luft = 1 - s2(lin(s.w('keep it') - 0.25, s.w('tomorrow') + 0.45, t));
  const takt = (t - s.a) * 2.1; const pumpt = luft > 0.96 ? 0.5 + 0.5 * Math.cos(takt * 2 * Math.PI) : 1 - 0.9 * (1 - luft); // 1 = Griff oben
  const gross = r * (0.93 + 0.07 * s2(lin(s.a - 0.3, s.w('hour') + 0.2, t)) + 0.012 * Math.sin(takt * 2 * Math.PI));
  // der Schlauch
  strich(ctx, spline([[770, 846], [860, 880], [980, 850], [1100, 866], [x - 10, 850], [x, mix(842, y + gross * 1.14, luft)]], 40), '#120a22', 20); strich(ctx, spline([[770, 842], [860, 876], [980, 846], [1100, 862], [x - 10, 846], [x, mix(838, y + gross * 1.14, luft)]], 40), '#9a6a4c', 6);
  // du stehst winzig unter dem Ballon, und richtest dich auf, wenn ihm die Luft ausgeht
  const auf = 1 - luft;
  form(ctx, (c) => c.ellipse(1690, 868, 78, 11, 0, 0, 7), 'rgba(10,5,24,.5)');
  if (traeger !== 'ballon') ballon(ctx, x + 5 * Math.sin(t * 17) * (luft > 0.95 ? 1 : 0), y, gross, luft, t, 1 - lin(0, 0.35, 1 - luft));
  personS(ctx, 1690, 866, 330, { ...du, t, flip: true, bow: mix(0.34, 0, auf), nod: mix(0.5, -0.15, auf), dip: mix(60, 0, auf), l: 0.2, r: mix(0.6, 0.25, auf), shade: 0.75 });
  // er pumpt
  const [mx, my, mh] = [600, 866, 520]; const [px, gy] = [mx + 128, mix(my - 220, my - 348, pumpt)];
  form(ctx, (c) => c.ellipse(mx + 30, my + 4, 190, 17, 0, 0, 7), 'rgba(10,5,24,.55)');
  form(ctx, rect(px - 50, my - 20, 100, 20), '#2b1d33', sh(px - 60, my - 20, px + 20, my, '#e0a458', 0.7)); form(ctx, (c) => c.roundRect(px - 27, my - 206, 54, 190, 10), OLI.grund, sh(px - 34, 0, px + 14, 0, OLI.licht, 0.85), sh(px + 30, 0, px, 0, OLI.tief, 0.7)); strich(ctx, [[px, gy], [px, my - 200]], '#c9b89a', 12);
  const schlaff = lin(s.w('tomorrow') - 0.2, s.w('tomorrow') + 0.4, t);
  personS(ctx, mx, my, mh, { ...ANRUFER, t, arms: 'none', bow: 0.16 + 0.24 * (1 - pumpt) * luft + 0.3 * schlaff, nod: 0.1 + 0.3 * schlaff, l: 0.9 * (1 - 0.6 * nacht), r: 0.15, shade: 0.75 });
  { const b = 0.16 + 0.24 * (1 - pumpt) * luft + 0.3 * schlaff; const schulter = [mx + 40 * b + 6, my - 0.768 * mh + 90 * b]; const hand_ = [px, gy - 4];
    ctx.save(); ctx.translate(mx + 6 + 120 * b, my - 0.93 * mh + 60 * b); ctx.rotate(0.6 * b); ctx.scale(0.53, 0.53); headset(ctx, 0, 0, 1.05); ctx.restore();
    ctx.save(); ctx.translate(mx + 50 + 60 * b, my - 0.8 * mh + 60 * b); ctx.scale(0.62, 0.62); krawatte(ctx, 0, 0, 260, { weht: luft * (0.7 + 0.3 * Math.sin(t * 5)), t }); ctx.restore();
    const ell = [mix(schulter[0], hand_[0], 0.45) - 10, mix(schulter[1], hand_[1], 0.5) + 46]; form(ctx, limb([schulter, ell, hand_], [26, 24, 17]), ANRUFER.look.coat[0], sh(schulter[0] - 30, 0, schulter[0] + 40, 0, '#ffd9a8', 0.7 * (1 - 0.5 * nacht)), sh(ell[0], ell[1] + 40, ell[0], ell[1] - 20, '#372650', 0.8)); form(ctx, (c) => c.roundRect(px - 62, gy - 12, 124, 22, 11), '#c98f4c', sh(px - 60, gy - 14, px + 20, gy + 8, '#ffe9b0', 0.8)); form(ctx, (c) => c.arc(px - 6, gy - 2, 18, 0, 7), ANRUFER.look.skin[0], sh(px - 24, gy - 16, px, gy + 2, ANRUFER.look.skin[1], 0.7)); }
}
// 2.28 ⇒ 2.29: der Pegel bläst sich auf, wird Haut und Luft und ist sein Ballon
const nach229 = wird('ballon', (ctx, u, A, B, t) => {
  const { x, y, r } = BALLON; const gr = 600; const k = Math.exp(mix(Math.log(gr / (0.93 * r)), 0, q4(lin(0.5, 1, u)))); // größer als 600 wird er nie, sonst ist das Bild nur noch violett
  const v = lin(0.02, 0.5, u); const [px, py] = [mix(940, 960, v), mix(384, 520, v)];
  const m = [mix(960, x, q4(lin(0.5, 1, u))), mix(520, y, q4(lin(0.5, 1, u)))];
  if (u < 0.5) {
    legt(ctx, A, [0, 0], [0, 0]); const da = s2(lin(0.41, 0.5, u)); if (da > 0) legt(ctx, B, [x, y], [960, 520], k, da);
    const gross = mix(40, gr, c3i(v)); const rund = s2(lin(0.05, 0.4, v));
    ctx.save(); ctx.globalAlpha *= s2(lin(0, 0.12, u));
    if (rund < 1) form(ctx, (c) => blob(c, morph(even48(rect(px - 227, py - 54, 454, 108)), ballonPrall(Math.max(gross, 60)).map(([a, b]) => [a + px, b + py]), rund)), '#33205c', sh(px - gross, py - gross * 0.3, px + gross * 0.2, py, '#e08a5a', 0.75), sh(px + gross, py + gross, px, py, '#0d0720', 0.85));
    else ballon(ctx, px, py, Math.max(gross, 60), 1, t, 0);
    ctx.restore(); return;
  }
  legt(ctx, B, [x, y], m, k); ctx.save(); ctx.translate(m[0], m[1]); ctx.scale(k, k); ballon(ctx, 0, 0, r * 0.93, 1, t, s2(lin(0.5, 0.66, u))); ctx.restore();
}, { lead: 0.4, dur: 1.05 });
const even48 = (pts) => { const out = []; for (let i = 0; i < 48; i++) { const p = ((i / 48) * 4 + 0.5) % 4; const n = Math.floor(p); const [a, b] = [pts[n], pts[(n + 1) % 4]]; out.push([mix(a[0], b[0], p - n), mix(a[1], b[1], p - n)]); } return out; };

// ══ 2.31 und 2.32 · am Morgen: du hast die echte Bank am Telefon, und du ziehst den Griff ══
const SCHALTER = Array.from({ length: 6 }, (_, i) => 868 + 178 * i);
const UFER31 = 812;
const ort231 = (ctx) => standbild(ctx, 's2 231 ort', (c) => {
  c.drawImage(himmel('s2 231', W + 80, 860, [300, 640], 0.85, [[0, '#4a3270'], [0.4, '#b0745c'], [0.7, '#f2b45a'], [1, '#fff0c0']]), -40, -40);
  form(c, (q) => q.arc(300, 520, 92, 0, 7), '#fff6d8'); halo(c, 300, 520, 560, '#ffe0a0', 0.9);
  // die Bank
  form(c, rect(764, 96, 1200, 580), '#d9a868', sh(764, 0, 1300, 0, '#fff0c8', 0.75), sh(1960, 700, 1500, 300, '#8a5a54', 0.6));
  form(c, [[730, 96], [1980, 96], [1980, 40], [790, 40]], '#c08a50', sh(0, 30, 0, 100, '#fff0c8', 0.6)); form(c, rect(750, 96, 1230, 20), '#7a4a3c');
  type(c, 'BANK', 1312, 226, { size: 124, align: 'center', color: '#4a2438', sp: 34 });
  for (const x of SCHALTER) { form(c, (q) => { q.roundRect(x - 78, 262, 156, 320, [78, 78, 0, 0]); }, '#3a2140', orb(x, 330, 190, '#f0a94e', 0.8)); }
  form(c, rect(764, 566, 1200, 30), '#8a5a3a', sh(0, 562, 0, 600, '#ffe6b0', 0.8)); form(c, rect(764, 596, 1200, 90), '#a87848', sh(764, 0, 1300, 0, '#f0cf94', 0.6), sh(0, 700, 0, 600, '#5a3444', 0.5));
  form(c, rect(764, 676, 1200, 26), '#6d4a48', sh(0, 672, 0, 704, '#ffe0a8', 0.6));
});
const vorn231 = (ctx) => ctx.drawImage(art('s2 231 ufer', 800, 400, (c) => { form(c, rect(-40, 92, 740, 400), '#6b5140', sh(0, 100, 700, 200, '#ffd590', 0.55), sh(0, 400, 0, 180, '#2a1838', 0.85)); form(c, rect(-40, 74, 760, 34), '#e0b273', sh(0, 70, 400, 110, '#fff6d4', 0.8)); fugen(c, -40, 112, 740, 380, 160, 84, 'rgba(26,14,30,.3)', 5); }), 0, UFER31 - 92);
const zeigtBild = (c, x, y, w) => { form(c, (q) => q.roundRect(x - w / 2, y - w * 0.62, w, w * 1.24, 8), '#fff3d0', sh(x - w, y - w, x + w * 0.3, y, '#fffdf2', 0.8), sh(x + w, y + w, x, y, '#c0905c', 0.5)); drin(c, rect(x - w / 2 + 6, y - w * 0.62 + 6, w - 12, w * 1.24 - 12), (q) => { personF(q, x, y + 2.15 * w, 2.5 * w, { look: flatLook('#4a2a58'), hair: 'curl' }); }); };
function schiff231(t, s) { return mix(1610, 1000, c3i(lin(s.r('2.32') + 0.12, s.b + 0.75, t))); }
function h231(ctx, t, s) {
  ort231(ctx);
  const [von, bis] = [s.w('nobody') - 0.05, s.w('him') + 0.1]; const takt = (bis - von) / 6;
  // sechs Leute an sechs Schaltern, einer nach dem anderen schüttelt den Kopf
  SCHALTER.forEach((x, i) => drin(ctx, (c) => c.roundRect(x - 78, 262, 156, 306, [78, 78, 0, 0]), (c) => {
    const wer = crowd([1, 5, 2, 7, 4, 9][i]); const ab = von + takt * i; const wackelt = lin(ab, ab + 0.12, t) * (1 - lin(ab + 0.75, ab + 1.05, t));
    if (wackelt <= 0) { c.drawImage(art(`s2 231 bankmensch ${i}`, 300, 540, (q) => personF(q, 150, 520, 480, { ...wer, t: i, turn: 0, nod: 0.1, l: 0.8, r: 0.3, shade: 0.6 })), x - 150, 800 - 520 + Math.sin(t * 1.5 + i)); return; }
    personF(c, x, 800, 480, { ...wer, t: i, turn: 0.95 * Math.sin((t - ab) * 14) * wackelt, nod: 0.1 * (1 - wackelt), l: 0.8, r: 0.3, shade: 0.6 });
  }));
  ctx.drawImage(art('s2 231 theke', 1200, 40, (c) => form(c, rect(0, 6, 1200, 30), '#8a5a3a', sh(0, 0, 0, 38, '#ffe6b0', 0.85))), 764, 560);
  { const u = clamp((t - von) / takt, 0, 5.4); const n = Math.min(5, Math.floor(u)); const f = s2(lin(0.62, 1, u - n)); zeigtBild(ctx, mix(SCHALTER[n], SCHALTER[Math.min(5, n + 1)], f) + 34, 520 - 26 * Math.sin(3.14 * f), 84); } // sein Bild wandert von Schalter zu Schalter
  // Kanal, Tor, Schiff
  form(ctx, rect(690, 700, W, 420), '#8a5a5c', sh(0, 700, 0, 900, '#ffcf80', 0.85), sh(0, 1100, 0, 900, '#3a2050', 0.9)); wellen(ctx, 690, W + 40, 712, 1080, '#fff0c0', t, { dichte: 60, a: 0.75, seed: 31 });
  const auf = s2(lin(s.r('2.32') + 0.02, s.r('2.32') + 0.5, t)); const x = schiff231(t, s); const sy = 846 + 5 * Math.sin(t * 1.6);
  if (traeger !== 'schiff') { const v = s2(lin(s.r('2.32') + 0.2, s.b, t)); if (v > 0) for (const d of [-1, 1]) for (let k = 0; k < 3; k++) strich(ctx, spline([[x + 150, sy + 40 + d * 6], [x + 150 + 200 * v, sy + 44 + d * (22 + 26 * k)], [x + 170 + 520 * v, sy + 50 + d * (40 + 52 * k)]], 14), rgba('#fff6d8', 0.7 * v), 5); goldschiff(ctx, x, sy, 400, { t, flip: true }); }
  { const y0 = mix(616, 1130, auf); for (const xx of [1236, 1356]) form(ctx, rect(xx, 580, 20, 540), '#4a3040', sh(xx, 0, xx + 20, 0, '#ffd590', 0.7)); torBild(ctx, 1256, y0, 480, 100, -1); for (const xx of [1228, 1348]) form(ctx, rect(xx, 566, 36, 22), OLI.grund, sh(0, 562, 0, 590, OLI.licht, 0.8)); }
  // du am Ufer, Telefon am Ohr, daneben der Griff
  vorn231(ctx);
  const zieht = mix(0.8, 0.26, bk(lin(s.r('2.32') - 0.12, s.r('2.32') + 0.32, t), 1.2)); const greift = s2(lin(s.r('2.32') - 0.62, s.r('2.32') - 0.15, t));
  griff(ctx, 540, UFER31 - 14, zieht, 0.7 * lin(s.r('2.32') - 0.5, s.r('2.32') - 0.1, t), 330); cancelSchild(ctx, 540, UFER31 + 6, 210);
  const [px, py, ph] = [290 + 74 * greift, UFER31 - 10, 640];
  form(ctx, (c) => c.ellipse(px - 20, py + 4, 140, 15, 0, 0, 7), 'rgba(40,20,40,.45)');
  const spitze = [540 + 330 * Math.sin(mix(-0.5, 0.75, zieht)), UFER31 - 48 - 330 * Math.cos(mix(-0.5, 0.75, zieht))];
  personF(ctx, px, py, ph, { ...du, t, arms: 'none', turn: 0.55, nod: 0.05 * Math.sin(t * 3), l: 0.95, r: 0.3, shade: 0.6, lean: 0 });
  ohrArm(ctx, px, py, ph, du.look, { seite: -1, handForm: handShape });
  { const ziel = [mix(px + 88, spitze[0] - 6, greift), mix(py - 0.46 * ph, spitze[1], greift)]; const sch = [px + 62, py - 0.765 * ph]; const ell = [mix(sch[0], ziel[0], 0.5) + 6 * greift + 28 * (1 - greift), mix(sch[1], ziel[1], 0.5) + 34]; form(ctx, (c) => c.arc(...ziel, 21, 0, 7), du.look.skin[0], sh(ziel[0] - 24, ziel[1] - 16, ziel[0], ziel[1], du.look.skin[1], 0.8)); form(ctx, limb([sch, ell, [mix(ell[0], ziel[0], 0.9), mix(ell[1], ziel[1], 0.9)]], [30, 28, 20]), du.look.coat[0], sh(ell[0] - 60, ell[1] - 40, ell[0] + 10, ell[1], du.look.coat[1], 0.8), sh(ell[0], ell[1] + 50, ell[0], ell[1] - 10, du.look.coat[2], 0.7)); }
}
// 2.30 ⇒ 2.31: die Sonne ist untergegangen und kommt am selben Horizont wieder herauf, ihr Licht klappt den Morgen auf
const nach231 = wird('', (ctx, u, A, B) => {
  legt(ctx, A, [0, 0], [0, 0]);
  const q = q4(lin(0.08, 0.96, u)); const [oben, unten] = [mix(HOR, -160, q), mix(HOR, H + 160, q)];
  const glut = Math.sin(3.14 * lin(0, 1, u)) ** 0.6;
  halo(ctx, 300, HOR, 900, '#ffb860', 0.9 * glut);
  if (q > 0) { drin(ctx, rect(-10, oben, W + 20, unten - oben), (c) => legt(c, B, [0, 0], [0, 130 * (1 - q)])); }
  ctx.save(); ctx.globalAlpha *= s2(lin(0, 0.2, u)); // der Streifen glimmt auf, statt fertig dazustehen
  for (const y of [oben, unten]) { form(ctx, rect(-10, y - 70, W + 20, 70), null, sh(0, y, 0, y - 70, '#ffd890', y === oben ? 0.95 : 0)); form(ctx, rect(-10, y, W + 20, 70), null, sh(0, y, 0, y + 70, '#ffd890', 0.95)); form(ctx, rect(-10, y - 5, W + 20, 10), rgba('#fff6dc', 0.95)); }
  ctx.restore();
}, { lead: 0.35, dur: 1 });

// ══ 2.33 · die Karte bleibt leer ══
const KARTE = { x: 960, y: 452, b: 1240, h: 760 };
const FELDER = [['NAME', 330], ['CALLS', 446], ['LOCATION', 562], ['PURCHASES', 678]];
const karteiBild = (stempel = 0) => art(`s2 233 karte ${stempel}`, KARTE.b, KARTE.h, (c) => {
  form(c, (q) => q.roundRect(0, 0, KARTE.b, KARTE.h, 22), '#f0dfb8', sh(0, 0, 700, 460, '#fffaf0', 0.9), sh(KARTE.b, KARTE.h, 700, 300, '#c79a6c', 0.6));
  type(c, 'WHAT THE BANK KNOWS ABOUT YOU', KARTE.b / 2, 148, { size: 76, align: 'center', color: '#3a2046' }); form(c, rect(70, 186, KARTE.b - 140, 5), '#9a6a8a');
  for (const [name, y] of FELDER) { type(c, name, 84, y - 40, { size: 40, font: 'sans', weight: 700, sp: 5, color: '#7a5a7c' }); form(c, rect(400, y - 34, KARTE.b - 484, 4), '#b79ab0'); }
});
const ort233 = (ctx) => standbild(ctx, 's2 233 ort', (c) => {
  flaeche(c, '233', -40, -40, W + 80, H + 80, (x, y) => 0.12 + 0.55 * fall(x, y, 700, 200, 1100), [[0, '#160d2c'], [0.5, '#4a3058'], [1, '#b87c4c']]);
  // der Karteikasten: dahinter lauter Reiter, alle leer
  for (let k = 7; k >= 0; k--) { const y = 250 - 27 * k; const b = 1460 - 34 * k; form(c, (q) => { q.roundRect(960 - b / 2, y, b, 700, 18); q.roundRect(960 - b / 2 + 90 + 150 * (k * 3 % 8), y - 34, 190, 60, 14); }, mixHex('#c79a68', '#4a3050', k / 8), sh(400, y - 40, 900, y + 40, '#fff0c4', 0.6 * (1 - k / 9))); }
  form(c, rect(120, 820, 1680, 320), '#5a3a34', sh(400, 810, 900, 1000, '#d9a05c', 0.6), sh(0, 1120, 0, 900, '#1c1030', 0.8)); form(c, rect(120, 812, 1680, 18), '#e0ad68');
});
function h233(ctx, t, s) {
  ort233(ctx);
  const { x, y, b, h } = KARTE;
  const da = s.w('know') - 0.1;
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.012 + 0.004 * Math.sin(t * 0.9)); ctx.translate(-b / 2, -h / 2);
  form(ctx, (c) => c.roundRect(16, 22, b, h, 22), 'rgba(14,7,30,.45)');
  ctx.drawImage(karteiBild(), 0, 0);
  // jedes leere Feld leuchtet kurz auf: nichts gewusst, nichts gemerkt
  FELDER.forEach(([, yy], i) => { const ab = da + 0.3 * i; const u = Math.sin(3.14 * lin(ab, ab + 0.7, t)); if (u > 0) { ctx.setLineDash([18, 12]); ctx.strokeStyle = rgba('#d9822c', u); ctx.lineWidth = 6; ctx.strokeRect(400, yy - 100, b - 484, 70); ctx.setLineDash([]); } });
  // nur eines steht darauf
  const st_ = lin(s.w("didn't") - 0.1, s.w("didn't") + 0.16, t); if (st_ > 0 && traeger !== 'karte') { ctx.save(); ctx.translate(b - 310, h - 210); ctx.rotate(-0.13); ctx.scale(mix(1.9, 1, c3o(st_)), mix(1.9, 1, c3o(st_))); ctx.globalAlpha *= lin(0, 0.4, st_); stempel24(ctx); ctx.restore(); }
  ctx.restore();
}
const stempel24 = (ctx) => { ctx.strokeStyle = '#5a2f86'; ctx.lineWidth = 9; ctx.beginPath(); ctx.roundRect(-262, -78, 524, 148, 18); ctx.stroke(); type(ctx, '24 HOURS', 0, 30, { size: 88, font: 'sans', weight: 800, align: 'center', color: '#5a2f86', sp: 2 }); };
// 2.32 ⇒ 2.33: das Kielwasser glättet sich zu den Linien einer leeren Karteikarte
const nach233 = wird('', (ctx, u, A, B) => {
  const q = q4(lin(0, 0.72, u)); const { x, y, b, h } = KARTE;
  legt(ctx, A, [1100, 880], [mix(1100, 960, q), mix(880, 654, q)], mix(1, 2.13, q)); // die Unterkante bleibt unter dem Bildrand
  const da = s2(lin(0.5, 0.86, u)); if (da > 0) legt(ctx, B, [0, 0], [0, 0], 1, da);
  const weg = 1 - s2(lin(0.84, 1, u)); const an = s2(lin(0.05, 0.4, u));
  const [x0, x1, y0, y1] = [mix(300, x - b / 2, q), mix(W + 200, x + b / 2, q), mix(720, y - h / 2, q), mix(1200, y + h / 2, q)];
  ctx.save(); ctx.globalAlpha *= an * weg; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.012 * q); ctx.translate(-x, -y);
  form(ctx, (c) => c.roundRect(x0, y0, x1 - x0, y1 - y0, mix(200, 22, q)), '#f0dfb8', sh(x0, y0, x1 - 400, y1 - 200, '#fffaf0', 0.9), sh(x1, y1, x0 + 700, y0 + 300, '#c79a6c', 0.6)); ctx.restore(); ctx.restore();
  for (const [i, [, yy]] of FELDER.entries()) { const ziel = y - h / 2 + yy - 32; const welle = 1 - s2(lin(0.3, 0.8, u)); const pts = Array.from({ length: 40 }, (_, k) => { const v = k / 39; return [mix(mix(780, x - b / 2 + 400, q), mix(1900, x + b / 2 - 84, q), v), mix(860 + 44 * (i - 1.5) * (0.4 + v), ziel, q) + 26 * welle * Math.sin(v * 9 + i * 1.7 + u * 5)]; }); strich(ctx, pts, rgba(mixHex('#fff6d8', '#b79ab0', Math.round(q * 6) / 6), s2(lin(0, 0.2, u)) * weg), mix(9, 4, q)); }
}, { lead: 0.3, dur: 1 });

// ══ 2.34 · da habe ich angefangen, daran zu glauben ══
const karteMitStempel = () => art('s2 234 karte', 620, 380, (c) => { c.scale(0.5, 0.5); c.drawImage(karteiBild(), 0, 0); c.translate(KARTE.b - 310, KARTE.h - 210); c.rotate(-0.13); stempel24(c); }, 2);
const karteKlein = (c, x, y, w, winkel = 0) => { c.save(); c.translate(x, y); c.rotate(winkel); c.drawImage(karteMitStempel(), -w / 2, -w * 0.306, w, w * 0.613); c.restore(); };
const torStueck = (c, x, y, w, winkel) => { c.save(); c.translate(x, y); c.rotate(winkel); c.drawImage(art('s2 234 tor', 640, 200, (q) => { q.translate(320, 100); q.rotate(Math.PI / 2); schleusentor(q, -58, -270, 280, 116, { seite: 1 }); }), -w / 2, -w * 0.156, w, w * 0.3125); c.restore(); };
const stapel = (c, t, wippt = 0) => { // von unten nach oben, in Einheiten der Figur; Fußpunkt des Stapels = 0, 0
  const k = (i) => 5 * wippt * i;
  torStueck(c, 20, -52, 500, 0.02); klammer(c, -60, -160 - k(1), 230, { zu: 1, winkel: 0 }); chip(c, 120, -168 - k(1), 190, { an: 0.7 }); 
  karteKlein(c, 20, -330 - k(2), 380, -0.06); birne(c, 60, -690 - k(3), 260, { an: 0.8, winkel: 14 });
};
const haeuser234 = () => art('s2 234 haeuser', 3000, 900, (c) => { for (let i = 0; i < 7; i++) { haus(c, 220 + 470 * i, 860, 462, { art: i % 3, farbe: ['pflaume', 'schiefer', 'blau'][(i * 2) % 3], fenster: () => 0.15, tag: 1, warm: 0.9 }); } }, 1);
const ort234 = (ctx) => standbild(ctx, 's2 234 ort', (c) => {
  c.drawImage(himmel('s2 234', W + 80, 900, [1700, 420], 0.8, [[0, '#8a5a7c'], [0.4, '#e09a5c'], [0.7, '#ffcf78'], [1, '#fff6d4']]), -40, -40);
  flaeche(c, '234 boden', -40, 800, W + 80, 320, (x, y) => 0.4 + 0.55 * fall(x, y, 1500, 860, 1100, 0.4), [[0, '#6a4458'], [0.5, '#d9964c'], [1, '#ffe6a4']], { grain: 0.38 });
});
function h234(ctx, t, s) {
  ort234(ctx);
  const weg = 210 * (t - s.a);
  ctx.save(); ctx.globalAlpha *= 1; ctx.drawImage(haeuser234(), -260 - weg * 0.9, -40); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; form(ctx, rect(0, 0, W, 830), '#ffc060'); ctx.restore();
  form(ctx, rect(-40, 814, W + 80, 14), '#7a4a4c', sh(0, 810, 0, 830, '#fff0c0', 0.8)); for (let k = 0; k < 14; k++) { const x = ((k * 190 - weg * 1.0) % 2660 + 2660) % 2660 - 300; strich(ctx, [[x, 828], [x + (x - 960) * 0.3, 1090]], 'rgba(90,50,70,.35)', 5); }
  const h = 760; const x = 720 + 30 * Math.sin((t - s.a) * 0.9); const gang = { ph: (weg * 1.7) / (STRIDE * h) + 0.1, amp: 1 };
  wurf(ctx, x, 1010, h, [-430, 60], (c) => { personS(c, 0, 0, 1000, { ...du, look: flatLook('#5a3450'), ...gang, arms: 'carry' }); form(c, rect(70, -1300, 420, 760), '#5a3450'); }, 0.55);
  const wippt = Math.abs(Math.sin(2 * Math.PI * gang.ph));
  personS(ctx, x, 1010, h, { ...du, t, ...gang, arms: 'none', lean: -0.06, nod: -0.16, l: 0.25, r: 0.95, shade: 0.5, wind: 0.3 });
  scaled(ctx, x, 1010, h / 1000, (c) => {
    c.translate(0, -10 * wippt);
    if (traeger !== 'stapel') { c.save(); c.translate(250, -540); c.rotate(0.02 * Math.sin(t * 7)); c.scale(0.82, 0.82); stapel(c, t, wippt); c.restore(); }
    handShape(c, du.look, 290, -528, 0.1, 1, 1, 0); form(c, limb([[-10, -762], [30, -590], [262, -532]], [50, 46, 31]), du.look.coat[0], sh(300, -660, 60, -600, du.look.coat[1], 0.85), sh(60, -480, 60, -590, du.look.coat[2], 0.8));
  });
}
// 2.33 ⇒ 2.34: die Karte schrumpft und liegt auf dem Stapel in deinem Arm
const nach234 = wird('', (ctx, u, A, B) => {
  const q = q4(lin(0.16, 1, u)); const k = Math.exp(mix(0, Math.log((380 * 0.82 * 0.76) / KARTE.b), q));
  const ziel = [720 + 0.76 * (250 + 0.82 * 20), 1010 - 0.76 * (540 + 0.82 * 330)]; const m = [mix(KARTE.x, ziel[0], q), mix(KARTE.y, ziel[1], q)];
  legt(ctx, B, ziel, m, k / ((380 * 0.82 * 0.76) / KARTE.b));
  const a = 1 - s2(lin(0, 0.26, u)); if (a > 0) legt(ctx, A, [KARTE.x, KARTE.y], m, Math.max(1, k), a); // das alte Bild schrumpft nie mit, sonst sieht man seinen Rand
  const da = 1 - s2(lin(0.86, 1, u)); ctx.save(); ctx.globalAlpha *= da; ctx.translate(...m); ctx.scale(k, k); karteKlein(ctx, 0, 0, KARTE.b, -0.012 - 0.048 * q); ctx.restore();
}, { lead: 0.42, dur: 0.95 });

// ══ 2.35 und 2.36 · ein Schatten, gegen den nichts davon hilft ══
const FUSS35 = [2120, 250]; const SPITZE35 = [640, 566]; const DU35 = [330, 610];
const bewaffnet = (c, farbe) => { // nur als Schatten; der Arm zeigt am Kopf vorbei auf dich
  personF(c, 0, 0, 1000, { look: flatLook(farbe), arms: 'none', hair: 'short' });
  form(c, limb([[-98, -768], [-172, -640], [-152, -500]], [47, 42, 30]), farbe); form(c, limb([[98, -768], [196, -790], [226, -930]], [47, 42, 30]), farbe);
  form(c, (q) => q.arc(228, -950, 36, 0, 7), farbe); form(c, [[196, -962], [262, -962], [262, -1016], [250, -1022], [250, -1118], [212, -1118], [212, -1010], [196, -1004]], farbe); form(c, [[186, -948], [262, -938], [270, -978], [330, -962], [322, -924], [262, -912]], farbe);
};
const DINGE35 = [
  { ziel: [590, 738], von: 0.0, mal: (c) => klammer(c, 0, 0, 176, { zu: 1 }), dreh: 2 },
  { ziel: [872, 726], von: 0.1, mal: (c) => chip(c, 0, 0, 142, { an: 0.5 }), dreh: 1 },
  { ziel: [1148, 690], von: 0.05, mal: (c) => birne(c, 0, -92, 186, { an: 0 }), dreh: 2 },
  { ziel: [1424, 640], von: 0.16, mal: (c) => torStueck(c, 0, 0, 236, 0), dreh: 0 },
  { ziel: [1700, 584], von: 0.12, mal: (c) => karteKlein(c, 0, 0, 200, 0), dreh: 1 },
];
const ort235 = (ctx) => standbild(ctx, 's2 235 ort', (c) => {
  flaeche(c, '235', -40, -40, W + 80, H + 80, (x, y) => 0.42 + 0.5 * fall(x, y, 300, 900, 1500) + 0.035 * Math.sin(x * 0.021 + y * 0.008), [[0, '#4a2f4c'], [0.4, '#b0744a'], [0.75, '#efb45c'], [1, '#ffe2a0']], { grain: 0.4 });
  fugen(c, -40, -40, W + 80, H + 80, 236, 148, 'rgba(80,40,60,.34)', 5);
  const random = prng(35); for (let k = 0; k < 16; k++) form(c, rect(-40 + 236 * Math.floor(9 * random()), -40 + 148 * Math.floor(8 * random()), 233, 145), 'rgba(90,50,70,.10)');
});
function h235(ctx, t, s) {
  ort235(ctx);
  schattenOben(ctx, ...FUSS35, [SPITZE35[0] + 8 * Math.sin(t * 0.8), SPITZE35[1] + 4 * Math.sin(t * 0.6)], 380, (c) => bewaffnet(c, '#1a0e30'));
  // die Dinge kullern bis an die Schattenkante
  const los = s.w('none') - 0.35;
  const vor = s2(lin(s.r('2.35') + 0.5, s.w('gun') + 0.3, t));
  DINGE35.forEach(({ ziel, von, mal, dreh }, i) => {
    const u = c3o(lin(los + von, los + von + 1.25, t));
    const start = [DU35[0] + 74 + 7 * (i % 3) - 46 * vor, DU35[1] - 34 + 18 * i + 14 * vor]; // bis dahin trägt er alles vor der Brust
    const [x, y] = [mix(start[0], ziel[0], u), mix(start[1], ziel[1], u) - 46 * Math.abs(Math.sin(u * 7)) * (1 - u)];
    if (u > 0) form(ctx, (c) => c.ellipse(x + 10, y + 40, 84, 26, 0, 0, 7), `rgba(50,22,50,${(0.4 * lin(0, 0.2, u)).toFixed(3)})`);
    ctx.save(); ctx.translate(x, y); ctx.rotate(dreh * 2 * Math.PI * u + [0.1, -0.15, 0.4, -0.1, 0.12][i]); ctx.scale(mix(0.42, 1, lin(0, 0.3, u)), mix(0.42, 1, lin(0, 0.3, u))); mal(ctx); ctx.restore();
    const da = bk(lin(s.w('thieves') - 0.3 + 0.09 * i, s.w('thieves') + 0.05 + 0.09 * i, t), 1.3);
    if (da > 0) { strich(ctx, [[x - 20, y + 20], [x - 78, y + 66]], rgba('#3a1c3c', clamp(da)), 4); schild(ctx, x + 4, y + 100, 216, 'FOR\nTHIEVES', { u: clamp(da, 0, 1.1), winkel: [-3, 2, -2, 3, -2][i] }); }
  });
  const zurueck = s2(lin(s.r('2.35') + 0.5, s.w('gun') + 0.3, t));
  const [dx, dy] = [DU35[0] - 46 * zurueck, DU35[1] + 14 * zurueck];
  schattenOben(ctx, dx, dy, [dx - 230, dy + 60], 120, (c) => personF(c, 0, 0, 1000, { look: flatLook('#7c4848') }));
  personOben(ctx, dx, dy, 132, { wer: WHO.du, richtung: -8, ph: zurueck * 0.6, amp: 0.7 * Math.sin(3.14 * zurueck), licht: [0.9, -0.4], blick: 0 });
}
// 2.34 ⇒ 2.35: ein Schatten legt sich über die Straße und füllt das Bild; die Kamera steigt, und er ist der Umriss eines Mannes
const KANTE35 = [1330, 205]; // eine Stelle am Umriss, an der die Kamera hinein- und herausfährt: oben Pflaster, unten Schatten
const schattenKeil = (ctx, q, col = '#1a0e30') => { // q = 1: Kante quer durchs Bild wie in der Nahaufnahme, q = 0: noch unten rechts draußen
  const dx = 2300 * (1 - q); const dy = 900 * (1 - q);
  form(ctx, (c) => blob(c, [[-700 + dx, 1068 + dy], [-60 + dx, 864 + dy + 60 * (1 - q)], [500 + dx, 686 + dy - 90 * Math.sin(3.14 * q)], [960 + dx, 540 + dy], [1500 + dx, 368 + dy + 70 * Math.sin(3.14 * q)], [2200 + dx, 145 + dy], [4600, -600, 1], [4600, 3000, 1], [-700 + dx, 3000, 1]], { k: 0.4 }), col);
};
const nach235 = wird('', (ctx, u, A, B) => {
  if (u < 0.5) { legt(ctx, A, [0, 0], [0, 0]); schattenKeil(ctx, c3o(lin(0, 0.48, u))); if (u <= 0.4) return; }
  const q = q4(lin(0.46, 1, u)); const k = Math.exp(mix(Math.log(5.2), 0, q));
  legt(ctx, B, KANTE35, [mix(960, KANTE35[0], q), mix(540, KANTE35[1], q)], k, s2(lin(0.4, 0.5, u)));
}, { lead: 0.32, dur: 1.1 });

// ══ 2.37 · eine Reihe weißer Marmorstufen, du mit leeren Händen ══
const STUFEN37 = 800; // Unterkante, daran hängt Station 3
const TREPPEN37 = [150, 555, 960, 1365, 1770];
const ort237 = (ctx) => standbild(ctx, 's2 237 ort', (c) => {
  // die Ziegelfassade der Reihenhäuser, das Licht steht tief von links
  flaeche(c, '237 wand', -40, -40, W + 80, 860, (x, y) => 0.14 + 0.62 * fall(x, y, 420, 640, 1100, 0.8), [[0, '#170d2e'], [0.4, '#4a2c4e'], [0.7, '#8f5444'], [1, '#e0964e']]);
  fugen(c, -40, -40, W + 80, 860, 62, 26, 'rgba(22,11,38,.34)', 3);
  form(c, rect(-40, 716, W + 80, 84), '#6a4a5c', sh(-40, 700, 900, 820, '#e9b478', 0.6), sh(W, 0, 1200, 0, '#1c1036', 0.7));
  TREPPEN37.forEach((x, i) => {
    const hell = 0.35 + 0.65 * Math.exp(-(((x - 560) / 800) ** 2));
    form(c, rect(x + 118, 210, 128, 236), '#120a26'); form(c, rect(x + 110, 440, 144, 18), '#c9b0b4', sh(x + 100, 0, x + 250, 0, '#fff0d8', 0.7 * hell)); form(c, rect(x + 110, 196, 144, 20), '#c9b0b4', sh(x + 100, 0, x + 250, 0, '#fff0d8', 0.6 * hell)); strich(c, [[x + 182, 212], [x + 182, 440]], '#4a3058', 6); strich(c, [[x + 120, 326], [x + 244, 326]], '#4a3058', 6);
    form(c, rect(x - 88, 226, 176, 450), '#1a0f2e'); haustuer(c, x, 668, 400, { licht: 0.1, tag: 0.35 + 0.35 * hell });
    // drei weiße Stufen
    for (let k = 0; k < 3; k++) { const b = 118 + 26 * k; const y = 668 + 44 * k; form(c, rect(x - b, y, 2 * b, 46), '#b9a6bc', sh(x - b, y, x + b * 0.7, y + 30, '#fffaf0', 0.95 * hell), sh(x + b, 0, x + b * 0.4, 0, '#6a5480', 0.6)); form(c, rect(x - b - 8, y - 4, 2 * b + 16, 14), '#f6ead8', sh(x + b, 0, x - b * 0.2, 0, '#a08cb0', 0.6 * (1.3 - hell))); }
  });
  flaeche(c, '237 gehweg', -40, STUFEN37, W + 80, 330, (x, y) => 0.16 + 0.7 * fall(x, y, 420, 860, 1000, 0.4), [[0, '#170d2e'], [0.5, '#6a4450'], [1, '#e8aa5e']], { grain: 0.4 }); form(c, rect(-40, STUFEN37, W + 80, 7), '#2a1838');
  TREPPEN37.forEach((x) => form(c, [[x - 170, STUFEN37 + 5], [x + 172, STUFEN37 + 5], [x + 300, STUFEN37 + 46], [x - 60, STUFEN37 + 46]], 'rgba(20,10,38,.4)'));
  for (let x = -400; x < W + 500; x += 250) strich(c, [[x, STUFEN37 + 8], [960 + (x - 960) * 1.5, 1100]], 'rgba(20,10,38,.3)', 4);
});
function h237(ctx, t, s) {
  const k = 1 + 0.022 * lin(s.a, s.b, t); // ganz leise näher, die Unterkante der Stufen bleibt stehen
  ctx.save(); ctx.translate(960, STUFEN37); ctx.scale(k, k); ctx.translate(-960, -STUFEN37); ort237(ctx); ctx.restore();
  const h = 800; const [x, y] = [757, 1046];
  wurf(ctx, x, y, h, [420, 50], (c) => personF(c, 0, 0, 1000, { look: flatLook('#150b2a'), arms: 'none' }), 0.6);
  const auf = s2(lin(s.w('what do') - 0.1, s.w('about') + 0.2, t)); // die leeren Hände drehen sich nach außen
  personF(ctx, x, y, h, { ...du, t, back: 1, arms: 'none', l: 0.95, r: 0.15, shade: 0.75, turn: 0.25 * Math.sin((t - s.a) * 0.9), nod: 0.08 });
  scaled(ctx, x, y, h / 1000, (c) => { for (const side of [-1, 1]) { const w = [side * mix(140, 272, auf), mix(-466, -478, auf)]; const e = [side * mix(146, 178, auf), mix(-612, -606, auf)]; c.save(); c.translate(w[0], w[1] + 6); c.scale(1.25, 1.25); handShape(c, du.look, side * 12 * auf, 22 - 10 * auf, side > 0 ? mix(Math.PI / 2, 0.55, auf) : mix(Math.PI / 2, Math.PI - 0.55, auf), side, 1, side); c.restore(); form(c, limb([[side * 98, -768], e, w], [47, 45, 32]), du.look.coat[0], sh(side * 60 - 150, -640, side * 140, -620, side < 0 ? du.look.coat[1] : du.look.coat[2], 0.8), sh(side * 60, -560, side * 130, -620, du.look.coat[2], 0.7)); } });
}
// 2.36 ⇒ 2.37: der Schatten wächst uns entgegen und zieht als Band über das Bild: vor ihm noch die Straße, hinter ihm schon die Marmorstufen
const KANTE37 = [[-700, 1068], [-60, 864], [500, 686], [960, 540], [1500, 368], [2200, 145], [2700, -14]];
const nach237 = wird('', (ctx, u, A, B) => {
  const q = q4(lin(0, 0.5, u)); const k = Math.exp(mix(0, Math.log(5.2), q));
  const vorn = mix(220, -960, s2(lin(0.3, 0.86, u))); // beginnt unsichtbar innerhalb des Schattens, der schon da ist
  const hinten = mix(880, -960, s2(lin(0.4, 1, u)));
  if (u < 0.86) legt(ctx, A, KANTE35, [mix(KANTE35[0], 960, q), mix(KANTE35[1], 540, q)], k);
  if (u > 0.3) { ctx.save(); ctx.translate(0, vorn); schattenKeil(ctx, 1); ctx.restore(); }
  if (u > 0.4) drin(ctx, [...spline(KANTE37, 10).map(([x, y]) => [x, y + hinten]), [2700, 2400], [-700, 2400]], (c) => legt(c, B, [0, 0], [0, 0]));
}, { lead: 0.4, dur: 1.1 });

export default () => [
  { id: '2.01', draw: h201, out: nach202 },
  { id: '2.02', draw: faehrt(h202, [960, 700]), out: nach203 },
  { id: '2.03', draw: h203, out: nach204 },
  { id: '2.04', draw: faehrt(h204, [960, 420]), out: nach205 },
  { id: '2.05', draw: faehrt(h205, [960, 560]), out: nach207 },
  { id: '2.07', draw: h207, out: nach208 },
  { id: '2.08', draw: h208, out: nach209 },
  { id: '2.09', draw: faehrt(h209, [830, 640]), out: nach210 },
  { id: '2.10', draw: faehrt(h210, [1100, 846]), out: nach211 },
  { id: '2.11', draw: faehrt(h211, [1160, 404]), out: openInto([RAHMEN12.x, RAHMEN12.y, RAHMEN12.w]) },
  { id: '2.14', draw: faehrt(h214, [960, 700]), screen: [FACH14.x - FACH14.w / 2, FACH14.y - (FACH14.w * 9) / 32, FACH14.w], out: nach215 },
  { id: '2.15', draw: faehrt(h215, [1240, 420]), out: nach216 },
  { id: '2.16', draw: faehrt(h216, [960, 826]), out: nach217 },
  { id: '2.17', draw: h217, out: nach218 },
  { id: '2.18', draw: faehrt(h218, [960, 872]), out: nach219 },
  { id: '2.19', draw: h219, out: nach220 },
  { id: '2.20', draw: faehrt(h220, [960, 460]), out: nach222 },
  { id: '2.22', draw: faehrt(h222, [960, 560]), out: nach225 },
  { id: '2.25', draw: faehrt(h225, [1000, 600]), out: nach226 },
  { id: '2.26', draw: h226, out: nach227 },
  { id: '2.27', draw: faehrt(h227, [940, 560]), out: nach229 },
  { id: '2.29', draw: faehrt(h229, [960, 676]), out: nach231 },
  { id: '2.31', draw: faehrt(h231, [960, 560]), out: nach233 },
  { id: '2.33', draw: faehrt(h233, [960, 452]), out: nach234 },
  { id: '2.34', draw: h234, out: nach235 },
  { id: '2.35', draw: faehrt(h235, [960, 500]), out: nach237 },
  { id: '2.37', draw: h237 },
];
