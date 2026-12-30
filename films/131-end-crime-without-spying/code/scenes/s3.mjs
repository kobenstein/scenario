// Station 3, Die Treppe in Baltimore, 3.01 bis 3.30. Bilder: docs/shots.md, Verwandlungen: Übergangskarte in docs/MOTION.md, Dinge: lib/s3_teile.mjs
import {
  art, at, bk, blob, c3i, c3o, canvas, circlePts, clamp, dress, flatLook, form, H, halo, handShape, limb, lin, memo, mix, mixHex, morph, orb, orbitStage, osc, P, personF, personS, prng, q4, resample, rgba, ring, rrPts, s2, scaled, sh, soft, spline, spoken, spring, stage, STRIDE, type, W, widthOf, words, xo,
} from '../../../../bausatz/index.mjs';
import { freeze } from '../../../../bausatz/light.mjs';
import { aim, hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { blase, bodenbild, crowd, ki, kiName, kreide, laterne, mappe, personOben, schattenOben, strich, tuch, WHO, zettel } from '../lib/f131_teile.mjs';
import { blass, handMitTelefon, innen, RAD, rect, sicht, st, standbild, wurf } from '../lib/hook_teile.mjs';
import { drin, fall, flaeche, foto, fugen, legt } from '../lib/s2_teile.mjs';
import { drohne, hinein } from '../lib/s1_teile.mjs';
import { arm, einerF, einerS, ellipse, front, GOLDENE, goldrahmen, helpMappe, kette, kreidezug, kugel, M, marke, SCHATTEN, schelle, strickmuetze, stufen, TONE, treppeZ, Z } from '../lib/s3_teile.mjs';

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
/** Die Dämmerung: Ränder und unteres Viertel werden pflaumenfarben, die Mitte bleibt in der Sonne */
const daemmer = () => memo('s3 daemmer', () => { const [pic, c] = canvas(W / 4, H / 4); const g = c.createRadialGradient(W / 8, H / 9, 60, W / 8, H / 8, 330); g.addColorStop(0, '#e9d8d0'); g.addColorStop(0.42, '#bb9caa'); g.addColorStop(1, '#664b72'); c.fillStyle = g; c.fillRect(0, 0, W, H); const v = c.createLinearGradient(0, H / 4 * 0.72, 0, H / 4); v.addColorStop(0, 'rgba(120,80,130,0)'); v.addColorStop(1, 'rgba(84,48,104,.5)'); c.fillStyle = v; c.fillRect(0, 0, W, H); return freeze(pic); });
/** Das Licht wandert: die Dämmerung liegt größer über dem Bild und treibt langsam */
let licht3 = 0;
const daemmert = (c) => c.drawImage(daemmer(), -170 + 170 * Math.sin(licht3 * 0.42), -30 + 30 * Math.cos(licht3 * 0.31), W + 340, H + 60);
const abend = (draw, a = 1) => (ctx, t, s) => { draw(ctx, t, s); licht3 = t; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= a; daemmert(ctx); ctx.restore(); };
/** Etwas, das über dem fertigen Bild liegt, bekommt dieselbe Dämmerung (a = 0…1) */
function imAbend(ctx, draw, a = 1) {
  if (a <= 0) { draw(ctx); return; }
  const [one, c] = memo('s3 imabend', () => canvas(W, H)); c.reset(); draw(c);
  const [mask, m] = memo('s3 imabend 2', () => canvas(W, H)); m.reset(); m.drawImage(one, 0, 0); m.globalCompositeOperation = 'multiply'; m.globalAlpha = a; daemmert(m); m.globalAlpha = 1; m.globalCompositeOperation = 'destination-in'; m.drawImage(one, 0, 0);
  ctx.drawImage(mask, 0, 0);
}
/** hinein() aus lib/s1_teile.mjs mit fertigen Bildern: beide Seiten werden nur einmal gemalt */
function hineinFoto(ctx, u, before, after, o) { if (u <= 0) { before(ctx); return; } if (u >= 1) { after(ctx); return; } const B = foto('b', after); const A = u > o.auf[1] ? null : foto('a', before); hinein(ctx, u, (c) => A && c.drawImage(A, 0, 0), (c) => c.drawImage(B, 0, 0), o); }
const du = { look: WHO.du.look, hair: WHO.du.hair };
const wort = (s, von, bis, ab = s.a - 1.5) => spoken(s.T, von, bis, ab).map((one) => ({ ...one, w: one.w.replace(/[.,?]$/, '') }));
const schritt = (x, h) => x / (STRIDE * h);
const flach = flatLook(SCHATTEN);
/** wurf() für Leute, die stehen: der Umriss ist einmal gemalt (key), breit 700 Einheiten */
function wurfFest(ctx, key, x, y, h, [dx, dy], fig, a = 1) {
  const pic = art(`s3 wurf ${key}`, 420, 636, (c) => { c.translate(210, 624); c.scale(0.6, 0.6); fig(c); }, 1);
  ctx.save(); ctx.globalAlpha *= a; ctx.transform(h / 1000, 0, -dx / 1000, -dy / 1000, x, y); ctx.drawImage(pic, -350, -1040, 700, 1060); ctx.restore();
}
/** Jemand, der nur atmet: einmal gemalt, hebt und senkt sich um Bruchteile. fig(c, x, y) malt mit den Füßen bei (x, y) */
function atmet(ctx, key, x, y, h, t, fig) {
  const [b, hh] = [Math.ceil(h * 0.72), Math.ceil(h * 1.14)];
  ctx.drawImage(art(`s3 atmet ${key}`, b, hh, (c) => fig(c, b / 2, h * 1.08), 1.1), x - b / 2, y - h * 1.08 + 0.0016 * h * Math.sin(t * 1.85 + x), b, hh);
}
/** Etwas mit Schatten aus einem Bild ausschneiden: malt draw auf eine eigene kleine Leinwand, dann als Multiplikation aufs Bild */
function abgedunkelt(ctx, slot, draw, a = 0.8, teil = 2) {
  const [picture, c] = memo(`s3 dunkel ${slot}`, () => canvas(W / teil, H / teil));
  c.reset(); c.save(); c.scale(1 / teil, 1 / teil); draw(c); c.restore();
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= a; ctx.imageSmoothingQuality = 'medium'; ctx.drawImage(picture, 0, 0, W, H); ctx.restore();
}
/** Baum im Abendlicht, Fuß bei (x, y) */
const baum = (c, x, y, h, i = 0) => {
  form(c, limb([[x, y], [x + h * 0.02, y - h * 0.5]], [h * 0.035, h * 0.02]), '#3f2236');
  form(c, (q) => blob(q, Array.from({ length: 11 }, (_, k) => { const a = (k / 11) * 6.283; const r = h * (0.31 + 0.045 * Math.sin(k * 2.7 + i)); return [x + r * Math.cos(a), y - h * 0.68 + r * 0.95 * Math.sin(a)]; })), ['#7d6236', '#8f5a34', '#6b5c3c'][i % 3], sh(x - h * 0.4, y - h * 1.0, x + h * 0.1, y - h * 0.6, '#ffc873', 0.9), sh(x + h * 0.36, y - h * 0.35, x, y - h * 0.7, '#40263a', 0.85));
};

// ══ 3.01, 3.02 · ein ganzes Viertel am Hang, darüber der Schatten einer einzigen Wolke ══
const REIHEN = [{ y: 150, h: 98 }, { y: 284, h: 146 }, { y: 486, h: 214 }, { y: 800, h: 322 }]; // Unterkante, Haushöhe
const PLATZ1 = [[1024, 800], [1400, 800], [1330, 492], [1094, 492]];
const viertel = (ctx) => standbild(ctx, 's3 301', (c) => {
  flaeche(c, 's3 301 himmel', -40, -40, W + 80, 260, (x, y) => 0.95 - 0.25 * (y / 200) - 0.4 * lin(300, 1900, x), [[0, '#b0503f'], [0.5, '#ef9a5c'], [1, '#ffd9a0']]);
  const kanten = [0, W];
  REIHEN.forEach(({ y, h }, r) => {
    // Gasse davor und Gärten: ein Streifen Boden unter jeder Reihe
    const w = (h * 5) / 8.4; const n = Math.ceil(W / w) + 2; const shift = -w * (0.35 + 0.27 * r);
    if (r < 3) { form(c, rect(-40, y - 2, W + 80, REIHEN[r + 1].y - y), '#a86a4c', sh(-40, 0, 1500, 0, '#ffc27c', 0.6), sh(0, y, 0, y + 30, '#5e2f40', 0.6)); for (let k = 0; k < 16; k++) baum(c, 60 + k * (W / 15) + 37 * Math.sin(k * 5.1 + r), y + 14 + r * 6, 46 + r * 26, k + r); }
    for (let k = 0; k < n; k++) {
      const x = shift + k * w;
      if (r === 3) { if (x + w > PLATZ1[0][0] + 40 && x < PLATZ1[1][0] - 40) continue; if (x < 960) kanten[0] = Math.max(kanten[0], x + w); else kanten[1] = Math.min(kanten[1], x); }
      const hoch = 8.4 * (0.93 + 0.09 * Math.abs(Math.sin(k * 2.9 + r)));
      front(c, (u, v) => [x + (u * w) / 5, y - v * (h / 8.4)], { H: hoch, ton: TONE[(k * 2 + r) % 5], hell: 0.45 + 0.5 * (1 - lin(200, 2100, x)), fugen: r === 3 ? 0.28 : 0, fein: 1, glas: (i) => ((k * 7 + i * 5 + r) % 6 === 0 ? 0.8 : 0) });
      if (k % 3 === 1) { const [sx, sy] = [x + w * 0.2, y - hoch * (h / 8.4)]; form(c, rect(sx, sy - h * 0.1, w * 0.12, h * 0.11), '#7a3d38', sh(sx, 0, sx + w * 0.1, 0, '#ffb878', 0.8)); }
      if (r >= 2) stufen(c, x + w * 0.77, y, w * 0.16, { n: 3, h: h * 0.026, weiter: w * 0.03, hell: 1 - 0.4 * lin(300, 1900, x), adern: 0 });
    }
  });
  // der Platz: eine Lücke in der vorderen Reihe
  const [L, R] = kanten;
  form(c, [[L, 470], [R, 470], [R, 802], [L, 802]], '#e2a067', sh(1000, 560, 1330, 760, '#ffe0a8', 0.95), sh(1500, 500, 1290, 640, '#8d4c4a', 0.6));
  form(c, [[L - 2, 802], [L - 2, 470], [1094, 452], [1094, 494]], '#6a3040', sh(1094, 460, L, 700, '#3b1a3c', 0.7)); form(c, [[R + 2, 802], [R + 2, 470], [1330, 452], [1330, 494]], '#c4754e', sh(1330, 480, R, 760, '#ffd193', 0.85)); // Seitenwände der Nachbarhäuser
  for (let k = 1; k < 7; k++) { const u = (k / 7) ** 1.5; strich(c, [[mix(1050, 1040, u), mix(494, 800, u)], [mix(1390, 1400, u), mix(494, 800, u)]], 'rgba(110,56,60,.3)', 2); }
  for (const u of [0.25, 0.5, 0.75]) strich(c, [[mix(1096, 1330, u), 490], [mix(1040, 1400, u), 800]], 'rgba(110,56,60,.3)', 2);
  flaeche(c, 's3 301 gehweg', -40, 800, W + 80, 320, (x, y) => 0.2 + 0.66 * fall(x, y, 360, 860, 1100, 0.45), [[0, '#2c1534'], [0.5, '#8d5148'], [1, '#f2b06c']], { grain: 0.4 });
  form(c, rect(-40, 800, W + 80, 6), '#3a1c38');
  for (let x = -700; x < W + 700; x += 210) strich(c, [[x, 806], [960 + (x - 960) * 1.7, 1110]], 'rgba(44,20,52,.3)', 4);
  strich(c, [[-40, 906], [W + 40, 906]], 'rgba(44,20,52,.28)', 4);
});
const FLECKEN = [[1150, 700], [1216, 668], [1284, 706], [1186, 744], [1250, 752]];
const WOLKE = (() => { // Schattenballen: [x, y, Radius, Ziel, wann er schrumpft]
  const random = prng(12); const list = [];
  for (let row = 0; row < 4; row++) for (let k = 0; k < 9; k++) list.push([k * 236 - 10 + 60 * random(), 170 + row * 150 + 34 * random() + (row === 3 ? 26 * Math.sin(k * 1.7) : 0), 190 + 40 * random()]);
  return list.map((one, i) => [...one, FLECKEN[i % 5], random()]);
})();
const ballen = () => soft('s3 ballen', 400, 400, (c) => { c.fillStyle = '#5a2f70'; c.beginPath(); c.arc(200, 200, 150, 0, 7); c.fill(); }, 16, 2);
function h301(ctx, t, s) {
  viertel(ctx);
  const auf = s.r('3.02') + 0.1;
  const zu = (i) => s2(lin(auf + 0.85 * WOLKE[i][4] * 1.1, auf + 0.85 * WOLKE[i][4] * 1.1 + 0.95, t));
  const drift = 10 * (t - s.a);
  const rest = 1 - lin(auf, auf + 0.8, t);
  const buch = 'VIOLENCE'; const ab = s.w('violence') - 0.12;
  abgedunkelt(ctx, '301', (c) => {
    const ball = ballen();
    WOLKE.forEach(([x, y, r, [tx, ty], w], i) => {
      const q = zu(i); const k = i < 5 ? 1 : 1 - lin(0.9, 1, q);
      if (k <= 0) return;
      const R = mix(r, i < 5 ? 22 : 30, q) * k; const f = mix(1, 0.6, q);
      c.drawImage(ball, mix(x + drift * (0.6 + 0.4 * Math.sin(i)), tx, q ** 1.5) - R * 1.33, mix(y, ty, q ** 1.5) - R * 1.33 * f, R * 2.66, R * 2.66 * f);
      void w;
    });
    if (rest > 0) { c.globalCompositeOperation = 'destination-out'; c.globalAlpha = rest; buchstaben(c, '#000'); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; }
  }, 0.93);
  function buchstaben(c, farbe) {
    const size = 300; const sp = 22; let x = 960 - widthOf(c, buch, { size, weight: 700, sp }) / 2;
    [...buch].forEach((b, i) => {
      const e = at(t, ab + i * 0.055, 0.5, s2); const w = widthOf(c, b, { size, weight: 700 });
      if (e > 0) { c.save(); c.beginPath(); c.rect(x - 20, 700 - 260 * 1.15 * e, w + 60, 330); c.clip(); type(c, b, x, 700, { size, weight: 700, color: farbe }); c.restore(); }
      x += w + sp;
    });
  }
  if (rest > 0) { ctx.save(); ctx.globalAlpha *= 0.62 * rest; ctx.globalCompositeOperation = 'screen'; buchstaben(ctx, '#ffb45e'); ctx.restore(); }
  // die Wolke selbst: ein schwerer Deckel am oberen Rand, der abzieht
  const weg = s2(lin(auf, auf + 1.5, t));
  ctx.drawImage(art('s3 deckel', W + 200, 330, (c) => {
    const bauch = [[60, 60, 150], [250, 96, 130], [430, 60, 170], [640, 110, 140], [830, 70, 190], [1060, 116, 160], [1290, 66, 200], [1500, 112, 134], [1690, 70, 180], [1890, 100, 150], [2070, 60, 160]];
    form(c, (q) => { q.rect(-10, -40, W + 230, 110); for (const [x, y, r] of bauch) { q.moveTo(x + r, y); q.arc(x, y, r, 0, 7); } }, '#4a2a5c', sh(0, 300, 0, 150, '#d17858', 0.75), sh(0, -40, 0, 150, '#22103a', 0.9));
    for (const [x, y, r] of bauch) form(c, (q) => q.arc(x, y - 20, r * 0.86, 0, 7), 'rgba(40,20,64,.55)', sh(x - r * 0.9, y + r * 0.7, x, y, '#a85a62', 0.5));
  }), -100 + drift - 260 * weg, -40 - 330 * weg - 6 * Math.sin(t * 0.8));
  // die fünf auf dem Platz: ganz klein, erst zu sehen, wenn es rundum hell ist
  const da = lin(auf + 0.5, auf + 1.2, t);
  if (da > 0 && traeger !== 'leute') FLECKEN.forEach(([x, y], i) => blass(ctx, 1, (c) => einKlein(c, x, y + 8, 40 * xo(da), FUENF[i])));
}
const FUENF = [2, 5, 9, 12, 15];
const klein = (i, seite = 0) => art(`s3 klein ${i} ${seite}`, 90, 150, (c) => { const wer = crowd(i); if (seite) personS(c, 45, 142, 132, { ...wer, l: seite > 0 ? 0.4 : 1, r: 0.5, flip: seite < 0 }); else personF(c, 45, 142, 132, { ...wer, l: 1, r: 0.15, turn: 0.4 * Math.sin(i), arms: ['down', 'pocket', 'down', 'phone'][i % 4], shade: 0.7 }); });
const einKlein = (ctx, x, y, h, i, seite = 0) => { const k = h / 132; if (k > 0.02) ctx.drawImage(klein(i, seite), x - 45 * k, y - 142 * k, 90 * k, 150 * k); };

// ══ 3.03 · OAKLAND: Hunderte auf einem Platz, ein winziger Kreidekreis, ein Schatten über mehr als der Hälfte ══
const S303 = (k = 1) => orbitStage({ at: [0, 0], px: [960, 640], k: 40 * k, tilt: 0.7 });
const KREIS3 = [-17.4, 2.2, 2.5]; // X, Z, Radius
const RING5 = [[-0.9, 0.7], [0.75, 0.95], [-1.35, -0.55], [0.25, -0.35], [1.4, -0.7]];
const MENGE = (() => {
  const random = prng(41); const list = [];
  for (let k = 0; k < 9000 && list.length < 620; k++) {
    const [X, z] = [mix(-46, 46, random()), mix(-11, 50, random())];
    if (z > 29 && z < 43 && Math.abs(X) < 25) continue; // OAKLAND
    if (Math.hypot(X - KREIS3[0], (z - KREIS3[1]) * 0.9) < KREIS3[2] + 1.6) continue;
    if (X < -8.6 && X > -20 && z < -1.2 && z > -9) continue; // <1%
    if (z > -0.8 && z < 6.4 && X > -11 && X < 24 && random() < 0.86) continue; // hier liegt nachher die Schrift
    if (list.some(([a, b]) => Math.hypot(a - X, b - z) < 0.95)) continue;
    list.push([X, z, Math.floor(random() * 32), random() < 0.45 ? (random() < 0.5 ? 1 : -1) : 0]);
  }
  return list.toSorted((a, b) => b[1] - a[1]);
})();
const langSchatten = (c, S, X, z, a = 0.5) => { const [x, y] = [S.X(X, z), S.Y(0, z)]; const k = S.k(z); form(c, limb([[x, y], [x + 1.6 * k, y + 0.16 * k], [x + 2.9 * k, y + 0.3 * k]], [0.16 * k, 0.24 * k, 0.13 * k], 10), rgba(SCHATTEN, a)); };
const boden303 = (c, S) => {
  flaeche(c, 's3 303 boden', -120, -120, W + 240, H + 240, (x, y) => 0.24 + 0.72 * fall(x, y, 260, 520, 1500, 0.8), [[0, '#6b3547'], [0.4, '#b8694c'], [0.72, '#eaa565'], [1, '#ffdca0']], { grain: 0.4 });
  for (let r = 6; r < 60; r += 6) strich(c, ellipse(0, 0, r, r, 90).map(([x, z]) => S.pt(x, 0, Math.max(-14, z + 16))), 'rgba(107,53,71,.26)', 3);
  for (let k = 0; k < 24; k++) { const a = (k / 24) * 6.283; strich(c, [S.pt(6 * Math.cos(a), 0, Math.max(-14, 16 + 6 * Math.sin(a))), S.pt(60 * Math.cos(a), 0, Math.max(-14, 16 + 60 * Math.sin(a)))], 'rgba(107,53,71,.2)', 3); }
};
const platz3 = () => art('s3 303 platz', W + 240, H + 240, (c) => {
  c.translate(120, 120); const S = S303();
  boden303(c, S);
  // Hausschatten von links: die Sonne steht hinter einer Häuserzeile
  form(c, [[-120, 850], [330, 905], [336, 874], [384, 880], [378, 911], [700, 950], [706, 916], [748, 921], [742, 955], [1500, 1048], [2100, 1125], [2100, 1300], [-120, 1300]], 'rgba(74,32,70,.55)');
  bodenbild(c, S, kreide('OAKLAND', 300, { farbe: '#fff4dc', art: 'farbe', sp: 40 }).picture, [-25, 25], [30, 42.5], { a: 0.95 });
  MENGE.forEach(([X, z]) => langSchatten(c, S, X, z));
  MENGE.forEach(([X, z, i, seite]) => einKlein(c, S.X(X, z), S.Y(0, z), 1.74 * S.k(z), i, seite));
});
const GEHER = [[-30, 14, 1.1, 3], [30, 20, -1, 8], [-8, -5, 1.2, 11], [26, -7, -1.1, 6], [4, 24, 1, 14], [-34, 24, 1, 1], [36, 9.4, -1.2, 4]];
const RINGPUNKTE = (S, [X, z, r], n = 120) => ellipse(0, 0, r, r, n, -2.2).map(([a, b]) => S.pt(X + a, 0, z + b));
function h303(ctx, t, s) {
  const S = S303();
  ctx.drawImage(platz3(), -120, -120);
  GEHER.forEach(([X, z, v, i]) => { const x = X + v * (t - s.a); langSchatten(ctx, S, x, z); personS(ctx, S.X(x, z), S.Y(0, z), 1.74 * S.k(z), { ...crowd(i), flip: v < 0, ph: Math.abs(x - X) / (0.6 * 1.74), amp: 1, t }); });
  const eins = s.w('less than'); const viele = s.w('most of');
  // der Schatten: aus dem kleinen Kreis über mehr als die Hälfte des Platzes
  const w = s2(lin(viele - 0.35, viele + 0.95, t));
  if (w > 0 && traeger !== 'schatten') {
    const [X, z, r] = KREIS3; const [ox, oy] = S.pt(X, 0, z); const k = S.k(z);
    abgedunkelt(ctx, '303', (c) => {
      const lang = mix(0, 2300, w);
      const [d0, d1] = [1, -1].map((v) => S.pt(X, 0, z + v * r * 0.94)[1]);
      form(c, (q) => { q.moveTo(ox, d0); q.lineTo(ox + lang, d0 - 0.225 * lang); q.quadraticCurveTo(ox + 1.16 * lang, oy, ox + lang, d1 + 0.215 * lang); q.lineTo(ox, d1); q.ellipse(ox, oy, r * k * 0.97, (d1 - d0) / 2, 0, Math.PI / 2, Math.PI * 1.5); }, '#46206c', sh(ox - 60, oy, ox + 500, oy, '#331a55', 0.8));
    }, 0.96 * s2(lin(0, 0.14, w)));
  }
  const [X, z] = KREIS3;
  if (traeger !== 'leute') { RING5.forEach(([a, b]) => langSchatten(ctx, S, X + a, z + b, 0.6)); }
  kreidezug(ctx, RINGPUNKTE(S, KREIS3), 9, { u: s2(lin(eins - 0.35, eins + 0.55, t)) });
  if (traeger !== 'leute') RING5.map((p, i) => [p, FUENF[i]]).toSorted((a, b) => b[0][1] - a[0][1]).forEach(([[a, b], i]) => einKlein(ctx, S.X(X + a, z + b), S.Y(0, z + b), 1.74 * S.k(z + b), i));
  const e = at(t, s.w('one percent') - 0.05, 0.5, s2);
  if (e > 0) { const pic = kreide('<1%', 260, { farbe: '#fff8e6', art: 'farbe', sp: 4 }); const tief = kreide('<1%', 260, { farbe: '#4a2142', art: 'farbe', sp: 4 }); drin(ctx, rect(0, 600, 60 + 700 * e, 370), (c) => { bodenbild(c, S, tief.picture, [-19.05, -8.85], [-7.75, -1.75], { a: 0.8 }); bodenbild(c, S, pic.picture, [-19.2, -9.0], [-7.6, -1.6]); }); }
  const liste = wort(s, 'most of the', 'killings', eins);
  if (t > viele - 0.3) {
    const rows = [['MOST OF', 690], ['THE KILLINGS', 690]];
    void rows;
    words(ctx, t, liste.map((one) => ({ ...one, w: one.w.toUpperCase() })), 470, 602, { size: 104, weight: 700, sp: 3, color: '#fff1d6' });
  }
}
// 3.02 ⇒ 3.03: in den hellen Platz hinein, aus den fünf Schattenflecken werden Leute
const nach303 = { k: 'fn', lead: 0.55, dur: 1.15, fn: (ctx, u, before, after) => hineinFoto(ctx, u, before, after, { von: PLATZ1, nach: [700, 600, 1500], rand: null, rein: 0.3, auf: [0.06, 0.8] }) };

// ══ 3.04, 3.05 · alle anderen: eine Straße in der Dämmerung, von Treppe zu Treppe geht dieselbe Nachricht ══
const S304 = stage({ x: 1.6, h: 1.55, d: 7, yh: 585, f: 1500, cx: 1400 });
const WANDX = -3.5;
const strasse304 = (ctx) => standbild(ctx, 's3 304', (c) => {
  const S = S304;
  flaeche(c, 's3 304 himmel', 0, 0, W, 660, (x, y) => 0.1 + 0.9 * fall(x, y, 1400, 560, 900, 0.85, 1.2), [[0, '#4a2450'], [0.3, '#8f4458'], [0.6, '#e4835a'], [0.85, '#ffc07a'], [1, '#fff0c4']]);
  halo(c, 1400, 560, 420, '#ffd58a', 0.8); form(c, (q) => q.arc(1400, 548, 62, 0, 7), '#fff3cf');
  flaeche(c, 's3 304 boden', 0, 585, W, 500, (x, y) => 0.16 + 0.8 * Math.exp(-(((x - 1400 - (y - 585) * -0.35) / (160 + (y - 585) * 1.5)) ** 2)), [[0, '#3b1c42'], [0.45, '#8a4a50'], [0.8, '#dd8f5e'], [1, '#ffd295']], { grain: 0.4 });
  // rechte Straßenseite, gegen das Licht
  for (let k = 11; k >= 0; k--) { const z = -1 + k * 5; front(c, (u, v) => S.pt(5.4, v, z + u), { ton: ['#5a2c44', '#f0935c', '#331638', '#4b2844'], hell: 0.35 + 0.5 * lin(2, 9, k), sonne: 1, fugen: 0, glas: (i) => ((i * 3 + k) % 4 ? 0 : 1), fein: 2 }); }
  for (let k = 7; k >= 0; k--) treppeSpiegel(c, S, -1 + k * 5 + 3.2);
  // linke Seite: Backstein und Marmor im Streiflicht
  for (let k = 12; k >= 0; k--) { const z = -5.6 + k * 5; front(c, (u, v) => S.pt(WANDX, v, Math.max(-6.4, z + u)), { ton: TONE[(k * 2 + 1) % 5], hell: 0.5 + 0.45 * lin(0, 5, k), sonne: 1, fugen: k < 4 ? 0.3 : 0, glas: (i) => ((i + k * 3) % 4 === 1 ? 1 : 0), fein: k < 2 ? 3 : 1.5, tuerLicht: k % 2 ? 0.9 : 0.2 }); }
  form(c, [S.pt(WANDX, 0, -6), S.pt(WANDX, 0, 60), S.pt(-1.5, 0, 60), S.pt(-1.5, 0, -6)], '#a5665a', sh(1300, 600, 300, 1000, '#ffcf98', 0.75), sh(-100, 1000, 500, 800, '#3e1e42', 0.75));
  form(c, [S.pt(-1.5, 0, -6), S.pt(-1.5, 0, 60), S.pt(-1.38, 0, 60), S.pt(-1.38, 0, -6)], '#f0c9a0');
  for (let k = 9; k >= 0; k--) { const z = -5.6 + k * 5; form(c, [S.pt(WANDX, 0, z + 3.1), S.pt(WANDX + 1.3, 0, z + 3.1), S.pt(WANDX + 1.7, 0, z + 1.2), S.pt(WANDX, 0, z + 1.2)], 'rgba(48,20,58,.5)'); treppeZ(c, S, WANDX, z + 3.1, z + 4.65, { hell: 0.9 }); }
});
const treppeSpiegel = (c, S, z) => { for (let k = 2; k >= 0; k--) { const [a, b, h] = [5.4 - 0.45 - 0.3 * k, 5.4, 0.2 * (3 - k)]; form(c, [S.pt(a, 0, z), S.pt(a, h, z), S.pt(a, h, z + 1.5), S.pt(a, 0, z + 1.5)], '#b98a9a', sh(...S.pt(a, h, z + 1.5), ...S.pt(a, 0, z), '#ffe6c0', 0.8)); form(c, [S.pt(a, 0, z), S.pt(a, h, z), S.pt(b, h, z), S.pt(b, 0, z)], '#5d3a5c'); form(c, [S.pt(a, h, z), S.pt(b, h, z), S.pt(b, h, z + 1.5), S.pt(a, h, z + 1.5)], '#e2c3bd'); } };
const zuUns = (S, X, z, h, fig, a = 0.5) => (ctx) => { const k = S.k(z); wurf(ctx, S.X(X, z), S.Y(0, z), h * k, [(S.X(X, z) - 1400) * 0.42, 0.62 * h * k], fig, a); }; // die Sonne steht hinten, der Schatten kommt auf uns zu
const tomaten = (c, x, y, b) => scaled(c, x, y, b / 1000, (q) => {
  for (let k = 0; k < 7; k++) { const px = -330 + k * 110; strich(q, spline([[px, -250], [px + 18 * Math.sin(k * 2), -620], [px + 40 * Math.sin(k * 3), -900 - 90 * Math.sin(k * 1.9)]], 8), '#5b6b34', 16); }
  const random = prng(8);
  for (let k = 0; k < 40; k++) { const [px, py, r] = [mix(-440, 440, random()), mix(-960, -260, random()), 60 + 46 * random()]; form(q, (p) => p.ellipse(px, py, r, r * 0.5, random() * 3, 0, 7), ['#5f6f35', '#76803c', '#47562f'][k % 3], sh(px + 60, py - 50, px, py, '#ffd98a', 0.8)); }
  for (let k = 0; k < 11; k++) { const [px, py] = [mix(-390, 390, random()), mix(-800, -300, random())]; form(q, (p) => p.arc(px, py, 50, 0, 7), '#dd6236', sh(px + 40, py - 46, px - 6, py + 6, '#ffd08a', 0.95), sh(px - 46, py + 40, px, py, '#7c2c34', 0.7)); }
  form(q, [[-420, -300], [420, -300], [330, 0], [-330, 0]], '#b4613f', sh(430, -200, 0, -100, '#ffc489', 0.9), sh(-430, 0, -80, -120, '#5a2a3c', 0.8)); form(q, rect(-450, -350, 900, 76), '#cd7a4d', sh(440, 0, 0, 0, '#ffd9a2', 0.9));
});
const BLASEN = [[470, 214, 440, 0], [838, 318, 262, 1], [1030, 402, 176, 2], [1160, 456, 116, 3], [1642, 330, 250, 4]];
function h304(ctx, t, s) {
  const S = S304; strasse304(ctx);
  const dt = t - s.a;
  // Kinder jagen einen Reifen, weit hinten auf der Fahrbahn
  const rz = 5; const rx = -1.5 + 0.95 * dt;
  for (const [dx, dz, i, v] of [[-0.95, 0.2, 5, 0], [-1.75, 0.6, 11, 0.4]]) { const [X, z] = [rx + dx, rz + dz]; const h = 1.2; zuUns(S, X, z, h, (c) => personS(c, 0, 0, 1000, { look: flach, ph: (0.95 * dt + v) / 0.72, amp: 1 }))(ctx); personS(ctx, S.X(X, z), S.Y(0, z), h * S.k(z), { ...crowd(i), look: { ...crowd(i).look, coat: [['#c9713f', '#ffe0a2', '#6b3140'], ['#4f6f73', '#ffdca0', '#2b3550']][i % 2] }, ph: (0.95 * dt + v) / 0.72, amp: 1.25, lean: 0.1, act: 0.6, arms: 'open', l: 0.3, r: 1, t }); }
  { const k = S.k(rz); const [x, y] = [S.X(rx, rz), S.Y(0, rz)]; form(ctx, (c) => c.ellipse(x - 18, y + 5, 0.5 * k, 0.09 * k, 0, 0, 7), rgba(SCHATTEN, 0.5)); ctx.save(); ctx.translate(x, y - 0.42 * k); ctx.lineWidth = 0.055 * k; ctx.strokeStyle = '#6b3140'; ctx.beginPath(); ctx.arc(0, 0, 0.42 * k, 0, 7); ctx.stroke(); ctx.lineWidth = 0.022 * k; ctx.strokeStyle = '#ffdfa0'; ctx.beginPath(); ctx.arc(1, -1, 0.43 * k, -1.8, 0.8); ctx.stroke(); ctx.restore(); }
  // Leute auf den Stufen weiter hinten
  for (const [z, i, phone] of [[8.1, 3, 1], [3.1, 8, 1]]) { const k = S.k(z); const x = S.X(WANDX + 0.95, z); const y = S.Y(0, z); atmet(ctx, `304 ${i}`, x, y, 1.72 * k, t, (c, fx, fy) => personF(c, fx, fy, 1.72 * k, { ...crowd(i), sit: 1, arms: phone ? 'phone' : 'down', turn: 0.5, l: 0.3, r: 1, shade: 0.7 })); }
  // zwei tragen ein Sofa quer über die Straße
  const sz = 1.7; const sx = 1.3 + 0.34 * dt; const k = S.k(sz); const h = 1.76 * k; const y = S.Y(0, sz); const x = S.X(sx, sz);
  const wippt = 5 * Math.abs(Math.sin((2 * Math.PI * 0.34 * dt) / (0.6 * 1.76)));
  for (const dx of [-1.32, 1.32]) zuUns(S, sx + dx, sz, 1.76, (c) => personS(c, 0, 0, 1000, { look: flach, ph: (0.34 * dt) / (0.6 * 1.76), amp: 0.5 }), 0.55)(ctx);
  form(ctx, [[x - 1.05 * k, y + 0.1 * k], [x + 1.05 * k, y + 0.1 * k], [x + 1.2 * k + (x - 1400) * 0.2, y + 0.72 * k], [x - 1.2 * k + (x - 1400) * 0.2, y + 0.72 * k]], rgba(SCHATTEN, 0.4));
  personS(ctx, x + 1.42 * k, y, h, { ...crowd(1), look: { ...crowd(1).look, coat: ['#46607e', '#ffdba0', '#232c50'] }, flip: true, arms: 'carry', load: () => {}, ph: -(0.34 * dt) / (0.6 * 1.76), amp: 0.5, l: 0.2, r: 1, t });
  personS(ctx, x - 1.42 * k, y, h, { ...crowd(6), look: { ...crowd(6).look, coat: ['#8a5638', '#ffdca0', '#4a2436'] }, arms: 'carry', load: () => {}, ph: (0.34 * dt) / (0.6 * 1.76), amp: 0.5, l: 0.2, r: 1, t });
  ctx.save(); ctx.translate(x, y - 0.62 * k - wippt); ctx.rotate(0.012 * Math.sin(dt * 5)); ctx.drawImage(sofa(), -1.25 * k, -0.66 * k, 2.5 * k, 1.0 * k); ctx.restore();
  // die Frau mit der Gießkanne, ganz vorn links
  ctx.drawImage(art('s3 tomaten', 420, 440, (c) => tomaten(c, 210, 420, 330), 1.1), 178 - 210, 872 - 420, 420, 440);
  const gx = 452; const gy = 930; wurfFest(ctx, 'giesst', gx, gy, 560, [-330, 210], (c) => personS(c, 0, 0, 1000, { look: flach, arms: 'pull', flip: true, act: 1 }), 0.5);
  atmet(ctx, 'giesst', gx, gy, 560, t, (c, fx, fy) => personS(c, fx, fy, 560, { ...WHO.doorwoman, look: { ...WHO.doorwoman.look, coat: ['#6a4a7c', '#ffd9a0', '#34204c'] }, flip: true, arms: 'none', bow: 0.12, l: 0.25, r: 1 }));
  scaled(ctx, gx, gy, 0.56, (c) => { const g = 8 * Math.sin(t * 1.3); arm(c, { ...WHO.doorwoman.look, coat: ['#6a4a7c', '#ffd9a0', '#34204c'] }, [-14, -758], [-46, -600], [-168, -606 + g], { dreh: Math.PI, seite: 1 }); kanne(c, -226, -560 + g, 230, t); });
  // die Blasen
  const ab = s.w('they ask', 0); const mitte = lin(s.w('text', 0) - 0.2, s.w('home', 0) + 0.3, t);
  for (const [bx, by, bw, i] of BLASEN.toReversed()) {
    if (traeger === 'blase' && i === 0) continue;
    const e = at(t, mix(s.r('3.05') + 0.15, s.w('home', 0), i / 4.4), 0.55, (u) => bk(u, 1.2));
    blase(ctx, bx, by + 5 * Math.sin(t * 1.1 + i), bw, { auf: e, licht: 0.55, spitze: i === 4 ? 'rechts' : 'links', leer: bw < 200, text: bw < 200 ? '' : undefined, t });
    if (bw < 200 && e > 0.8) for (const d of [-0.1, 0.09]) form(ctx, (c) => c.roundRect(bx - bw * 0.34, by + d * bw - 4 + 5 * Math.sin(t * 1.1 + i), bw * (d < 0 ? 0.68 : 0.5), 8, 4), '#7a4323');
  }
  void ab; void mitte;
}
const sofa = () => art('s3 sofa', 620, 250, (c) => {
  form(c, (q) => q.roundRect(40, 14, 540, 150, 46), '#a34c3c', sh(620, -10, 260, 120, '#ffc083', 0.95), sh(0, 200, 260, 90, '#4c1f38', 0.85));
  for (const x of [70, 310]) form(c, (q) => q.roundRect(x, 96, 236, 74, 26), '#b95d46', sh(x + 230, 80, x + 90, 150, '#ffd09a', 0.8), sh(x, 180, x + 90, 130, '#5a263a', 0.7));
  for (const [x, d] of [[10, 1], [530, -1]]) form(c, (q) => q.roundRect(x, 66, 80, 130, 34), '#a34c3c', sh(x + 90, 60, x + 20, 130, '#ffc083', 0.9), sh(x, 200, x + 40, 130, '#4c1f38', 0.8));
  form(c, (q) => q.roundRect(56, 156, 508, 42, 12), '#8a3c38', sh(0, 150, 0, 200, '#4c1f38', 0.5)); for (const x of [76, 520]) form(c, rect(x, 196, 22, 34), '#3a1a30');
}, 1);
function kanne(c, x, y, b, t) {
  scaled(c, x, y, b / 1000, (q) => {
    form(q, [[-300, 60], [-760, -330], [-820, -290], [-300, 230]], '#c98a4a', sh(-700, -400, -300, 100, '#ffe0a0', 0.8)); form(q, [[-720, -400], [-900, -250], [-860, -220], [-690, -350]], '#e0a45c');
    form(q, (p) => p.roundRect(-330, -160, 560, 520, 50), '#d08f4c', sh(260, -200, -100, 120, '#ffe6ae', 0.95), sh(-340, 380, 0, 80, '#7a4534', 0.8));
    q.strokeStyle = '#8f5638'; q.lineWidth = 46; q.beginPath(); q.arc(-10, -170, 210, Math.PI, 0); q.stroke();
    for (let k = 0; k < 5; k++) strich(q, spline([[-860 + k * 18, -240], [-960 - k * 16, -60], [-1010 - k * 26, 420 + 40 * Math.sin(t * 9 + k)]], 8), 'rgba(255,244,214,.55)', 13);
  }, -0.16);
}
// 3.03 ⇒ 3.04: der Platz ist die Oberseite einer riesigen Marmorstufe, die Kamera sinkt an ihrer Stirn vorbei hinunter in die Straße
const nach304 = wird('', (ctx, u, A, B) => {
  const e = s2(lin(0, 1, u)); const y = mix(H + 10, -HOCH4 - 20, e); // Oberkante der Stufe: darüber der Platz, darunter die Straße
  if (y > 0) legt(ctx, A, [0, 0], [0, y - H - 10]);
  const unten = y + HOCH4; if (unten < H) drin(ctx, rect(-10, Math.max(-10, unten - 4), W + 20, H + 20), (c) => legt(c, B, [960, 1080], [960, 1080 + 0.16 * Math.max(0, unten)], 1 + 0.1 * (1 - e)));
  imAbend(ctx, (c) => { c.drawImage(riesenstufe(), 0, 0, W + 80, HOCH4, -40, y, W + 80, HOCH4); form(c, rect(-40, unten, W + 80, 70), null, sh(0, unten, 0, unten + 70, '#2f1440', 0.75)); });
}, { lead: 0.42, dur: 1.2 });
const HOCH4 = 400;
const riesenstufe = () => art('s3 riesenstufe', W + 80, 700, (c) => {
  form(c, rect(0, 0, W + 80, 700), '#d8b09c', sh(0, 90, W, 700, '#f3d3b0', 0.8), sh(0, 710, 0, 400, '#b57f78', 0.6));
  const random = prng(5); for (let i = 0; i < 9; i++) { const [x, y] = [W * random(), 110 + 420 * random()]; strich(c, spline([[x, y], [x + 120, y + 40], [x + 200, y + 100], [x + 340, y + 120]], 10), 'rgba(98,64,95,.28)', 3 + 3 * random()); }
  form(c, rect(0, 0, W + 80, 84), '#f4dabd', sh(W, 0, 500, 0, '#e3b99a', 0.8)); form(c, rect(0, 84, W + 80, 22), '#b98676', sh(0, 84, 0, 110, '#d8b09c', 0.7));
});

// ══ 3.06 · der Kreidekreis aus der Nähe, so groß wie ein Teppich ══
const S306 = orbitStage({ at: [0, 0], px: [860, 640], k: 214, tilt: 0.46 });
const R306 = 2.05;
const ringe306 = () => ellipse(0, 0, R306, R306, 140, -2.2).map(([a, b]) => S306.pt(a, 0, b));
const boden306 = (ctx) => standbild(ctx, 's3 306', (c) => {
  flaeche(c, 's3 306 boden', 0, 0, W, H, (x, y) => 0.2 + 0.78 * fall(x, y, 420, 560, 1250, 0.75), [[0, '#6b3547'], [0.4, '#b8694c'], [0.72, '#eaa565'], [1, '#ffdca0']], { grain: 0.4 });
  for (let k = -6; k <= 7; k++) strich(c, [S306.pt(k * 1.5, 0, -3), S306.pt(k * 1.5, 0, 14)], 'rgba(107,53,71,.24)', 4);
  for (let k = -2; k < 9; k++) strich(c, [S306.pt(-14, 0, k * 1.5), S306.pt(14, 0, k * 1.5)], 'rgba(107,53,71,.24)', 4);
  // die Menge steht als weite, unscharfe Reihe dahinter
  for (let i = 0; i < 46; i++) { const X = -13 + i * 0.6 + 0.25 * Math.sin(i * 3); const z = 9 + 2.6 * Math.abs(Math.sin(i * 1.7)); langSchatten(c, S306, X, z, 0.4); }
  for (let i = 0; i < 46; i++) { const X = -13 + i * 0.6 + 0.25 * Math.sin(i * 3); const z = 9 + 2.6 * Math.abs(Math.sin(i * 1.7)); const k = S306.k(z); personF(c, S306.X(X, z), S306.Y(0, z), 1.72 * k, { ...crowd(i + 3), l: 1, r: 0.1, turn: 0.5 * Math.sin(i), arms: i % 3 ? 'down' : 'pocket' }); }
});
const FIVE = RING5.map(([a, b], i) => [a * 0.92, b * 1.05, FUENF[i], ['pocket', 'down', 'down', 'pocket', 'down'][i]]);
function h306(ctx, t, s) {
  boden306(ctx);
  if (traeger !== 'ring') kreidezug(ctx, ringe306(), 20);
  if (traeger !== 'blase') leute306(ctx, t, s); // in der Verwandlung treten sie erst auf, wenn der Kreis liegt
}
/** Die fünf im Ring und du. auf(i) = 0…1: so weit sind sie schon da (nur in der Verwandlung) */
function leute306(ctx, t, s, auf = () => 1) {
  const S = S306;
  const da = lin(s.r('3.06') + 0.1, s.w('talk') + 0.1, t);
  const strecke = 1.2 * s2(da) - 2.6 * (1 - auf(5)); const [dx, dz] = [3.5 - strecke, -0.75];
  const all = [...FIVE.map(([X, z, i, arms], n) => ({ X, z, n, draw(c, x, y, h) { personF(c, x, y, h, { ...crowd(i), t: t + i, arms, turn: mix(0.5 * Math.sin(i * 2), 0.75, s2(lin(0.2, 0.7, da))), l: 1, r: 0.15, shade: 0.7 }); }, steht: 1, fig: (c) => personF(c, 0, 0, 1000, { look: flach }) })),
    { X: dx, z: dz, draw(c, x, y, h) { const g = s2(lin(0.62, 1, da)); personS(c, x, y, h, { ...du, flip: true, ph: strecke / (0.6 * 1.74) + 0.25, amp: 1 - s2(lin(0.86, 1, da)), arms: 'none', l: 1, r: 0.2, t }); scaled(c, x, y, h / 1000, (q) => arm(q, du.look, [-10, -758], [mix(-24, -74, g), mix(-590, -604, g)], [mix(-10, -206, g), mix(-450, -556, g)], { dreh: mix(Math.PI / 2, Math.PI, g), seite: 1, l: 1 })); }, fig: (c) => personS(c, 0, 0, 1000, { look: flach, flip: true, ph: strecke / (0.6 * 1.74) + 0.25, amp: 1 }) }].toSorted((a, b) => b.z - a.z);
  for (const { X, z, fig, steht, n } of all) { const g = steht ? auf(n) : 1; if (g < 0.02) continue; const k = S.k(z) * g; (steht ? (c, ...rest) => wurfFest(c, 'steht', ...rest) : wurf)(ctx, S.X(X, z), S.Y(0, z), 1.74 * k, [1.9 * k, 0.32 * k], fig, 0.5); }
  for (const { X, z, draw, steht, n } of all) { const g = steht ? auf(n) : 1; if (g >= 0.02) draw(ctx, S.X(X, z), S.Y(0, z), 1.74 * S.k(z) * g); }
}
// 3.05 ⇒ 3.06: die erste Blase schwebt herüber, legt sich hin und ist der Kreidekreis
const nach306 = wird('blase', (ctx, u, A, B, t, s) => {
  const [bx, by, bw] = BLASEN[0]; const bh = bw * 0.48;
  const q = s2(lin(0, 0.5, u)); const ziel = ringe306();
  const rund = resample(rrPts(bx - bw / 2, by - bh / 2, bw, bh, 64, 140), 141); const oval = resample([...ellipse(0, 0, R306, R306, 140, -Math.PI / 2).map(([a, b]) => S306.pt(a, 0, -b))], 141);
  const form0 = morph(rund, oval, q);
  if (u < 0.9) legt(ctx, A, [860, 640], [860, 640], mix(1, 1.18, q));
  const w = s2(lin(0.4, 0.92, u));
  const [cx, cy] = [860, 640];
  if (w > 0) { const g = Math.exp(mix(0, Math.log(5), w)); drin(ctx, oval.map(([x, y]) => [cx + (x - cx) * g, cy + (y - cy) * g]), (c) => legt(c, B, [0, 0], [0, 0])); }
  const farbe = 1 - s2(lin(0.42, 0.66, u));
  if (farbe > 0) blass(ctx, farbe, (c) => { form(c, form0, '#ffc35a', sh(bx - 200, by - 200, 860, 700, '#fff0b8', 0.9)); if (q < 0.3) blass(c, 1 - q / 0.3, (d) => blase(d, mix(bx, 860, q), mix(by, 640, q) + 5 * Math.sin(t * 1.1), bw * (1 + q), { licht: 0 })); });
  if (u > 0.36 && w < 0.06) kreidezug(ctx, form0, 20, { a: s2(lin(0.36, 0.46, u)) }); void ziel;
  if (u > 0.5) imAbend(ctx, (c) => leute306(c, t, s, (i) => (i === 5 ? s2(lin(0.5, 1, u)) : xo(lin(0.5 + 0.045 * i, 0.74 + 0.045 * i, u)))));
}, { lead: 0.55, dur: 1.1 });

// ══ 3.07 · links steht es als Plan auf dem Blatt, rechts gehen dieselben Schuhe über echtes Pflaster ══
const KANTE7 = 930; // wo das Blatt aufhört
const BODEN7 = 806;
const DREI = ['marke', 'muetze', 'mappe'];
const TINTE = '#4b3a78';
const ort307 = (ctx) => standbild(ctx, 's3 307', (c) => {
  // die echte Seite: Backstein, eine Marmortreppe, Pflaster, Bordstein
  flaeche(c, 's3 307 wand', 0, 0, W, 780, (x, y) => 0.2 + 0.72 * fall(x, y, 900, 480, 1150, 0.9), [[0, '#4a2038'], [0.4, '#8f4536'], [0.72, '#d3804c'], [1, '#ffc07a']]);
  fugen(c, 0, 0, W, 780, 118, 46, 'rgba(66,26,48,.34)', 5);
  form(c, rect(0, 664, W, 90), M.grund, sh(700, 640, 1500, 760, M.licht, 0.8), sh(0, 760, 0, 700, M.dunkel, 0.6)); form(c, rect(0, 656, W, 18), M.hell);
  form(c, rect(1290, -10, 420, 470), M.grund, sh(1280, 0, 1500, 200, M.licht, 0.9), sh(1720, 0, 1580, 0, M.dunkel, 0.7)); form(c, rect(1330, -10, 340, 460), '#7a4a4e', sh(1320, 0, 1520, 260, '#ffcf98', 0.7), sh(1680, 400, 1480, 200, '#3a1c38', 0.8)); for (const x of [1398, 1466, 1534, 1602]) strich(c, [[x, -10], [x, 450]], 'rgba(58,28,56,.5)', 4);
  form(c, rect(1290, 440, 420, 320), Z.dunkel);
  stufen(c, 1500, 756, 236, { n: 3, h: 100, weiter: 62, hell: 1 });
  flaeche(c, 's3 307 pflaster', 0, 754, W, 70, (x) => 0.35 + 0.6 * fall(x, 0, 800, 0, 1000), [[0, '#6a3444'], [0.5, '#c57d58'], [1, '#ffd296']], { grain: 0.4 });
  for (let x = 40; x < W; x += 236) strich(c, [[x, 756], [x - 50, BODEN7]], 'rgba(74,32,56,.35)', 4);
  form(c, rect(0, BODEN7, W, 86), '#c7a6a0', sh(600, 790, 1500, 900, '#fff0d8', 0.85), sh(0, 900, 0, 850, '#7f5a70', 0.5)); form(c, rect(0, BODEN7 - 6, W, 16), '#fff4de');
  flaeche(c, 's3 307 strasse', 0, 892, W, 190, (x, y) => 0.12 + 0.5 * fall(x, y, 820, 900, 900, 0.3), [[0, '#2a1434'], [0.6, '#7a4350'], [1, '#d08a5e']], { grain: 0.4 });
  form(c, rect(0, 892, W, 10), '#3a1a38');
  // dasselbe als Zeichnung auf dem Blatt
  drin(c, blatt7(0), (d) => {
    flaeche(d, 's3 307 papier', 0, 0, 1100, H, (x, y) => 0.55 + 0.42 * fall(x, y, 420, 300, 900) - 0.2 * lin(700, 960, x), [[0, '#b99a80'], [0.5, '#e8d5b6'], [1, '#fff8e8']], { grain: 0.25 });
    for (let k = 0; k < 6; k++) for (const x of [0, 1]) strich(d, [[590 + 118 * k - x * 59, 60 + x * 46], [590 + 118 * k - x * 59, 106 + x * 46]], 'rgba(75,58,120,.0)', 3);
    for (let y = 46; y < 660; y += 46) { strich(d, [[640 + 60 * Math.sin(y), y], [1000, y]], `rgba(75,58,120,.28)`, 3); for (let x = 700 + ((y / 46) % 2) * 59; x < 1000; x += 118) strich(d, [[x, y], [x, y + 46]], 'rgba(75,58,120,.24)', 3); }
    strich(d, [[-10, 664], [1000, 660]], 'rgba(75,58,120,.55)', 5); strich(d, [[-10, 756], [1000, 756]], 'rgba(75,58,120,.55)', 5); strich(d, [[-10, 892], [1000, 892]], 'rgba(75,58,120,.45)', 5);
    for (let x = 40; x < 1000; x += 236) strich(d, [[x, 756], [x - 50, BODEN7]], 'rgba(75,58,120,.4)', 4);
  });
  form(c, [...KANTENLINIE.map(([x, y]) => [x, y]), ...KANTENLINIE.map(([x, y]) => [x + 46, y]).toReversed()], null, sh(KANTE7 - 30, 0, KANTE7 + 44, 0, '#3a1838', 0.7));
  form(c, [...KANTENLINIE.map(([x, y]) => [x - 9, y]), ...KANTENLINIE.toReversed()], '#fffaf0');
});
const KANTENLINIE = Array.from({ length: 28 }, (_, i) => [KANTE7 + 34 * Math.sin(i * 0.31) + 5 * Math.sin(i * 2.3), i * 42 - 20]);
const blatt7 = (dx) => [[-20, -20], ...KANTENLINIE.map(([x, y]) => [x + dx, y]), [-20, H + 20]];
const gang7 = (t, s) => DREI.map((name, i) => ({ name, x: 700 - 460 * i + 285 * (t - s.r('3.07')), i }));
function h307(ctx, t, s) {
  ort307(ctx);
  const H7 = 1300; const leute = gang7(t, s);
  if (traeger !== 'drei') {
    drin(ctx, blatt7(0), (c) => leute.forEach(({ name, x, i }) => { if (x < KANTE7 + 460 && x > -440) einerS(c, name, x, BODEN7 - 6, H7, { flat: ['#cbb7c4', '#d6c3c2', '#bfaabf'][i], ph: schritt(x, H7) + i * 0.31, amp: 1, t }); }));
    drin(ctx, [...KANTENLINIE, [W + 20, H + 20], [W + 20, -20]], (c) => { leute.forEach(({ name, x, i }) => { if (x > -1100) form(c, limb([[x - 40, BODEN7 - 8], [x + 420, BODEN7 - 22], [x + 1000, BODEN7 - 38]], [9, 13, 20], 14), rgba(SCHATTEN, 0.36 + 0.02 * i)); }); leute.toReversed().forEach(({ name, x, i }) => { if (x > KANTE7 - 460 && x < W + 440) einerS(c, name, x, BODEN7 - 6, H7, { ph: schritt(x, H7) + i * 0.31, amp: 1, t }); }); });
  }
  const spricht = at(t, s.r('3.07'), 0.3, s2) * (1 - at(t, s.w('plan') + 0.2, 0.5, s2));
  ki(ctx, 'claude', 168, 196, 92, { t, spricht: 0.7 * spricht, tuch: 1 });
  type(ctx, 'CLAUDE’S', 304, 186, { size: 96, weight: 700, sp: 2, color: '#2f2350' }); type(ctx, 'PLAN', 304, 280, { size: 96, weight: 700, sp: 2, color: '#2f2350', a: 1 });
  const zeilen = lin(s.w('plan') - 0.6, s.w('west') + 0.2, t);
  for (let i = 0; i < 5; i++) { const u = clamp(zeilen * 5 - i); if (u > 0) strich(ctx, spline([[78, 402 + i * 52], [240, 397 + i * 52], [420, 404 + i * 52], [78 + [500, 440, 520, 380, 300][i], 400 + i * 52]], 16).slice(0, Math.max(2, Math.round(48 * u))), 'rgba(47,35,80,.62)', 8); }
  words(ctx, t, wort(s, 'west', 'baltimore', s.a).map((o) => ({ ...o, w: o.w.toUpperCase() })), 1010, 875, { size: 68, weight: 700, sp: 3, color: '#4a2142' });
  const d = at(t, s.w('already') - 0.12, 0.45, s2); if (d > 0) drin(ctx, rect(1530, 812, 400, 74), (c) => { type(c, 'ALREADY', 1560, 844 + 60 * (1 - d), { size: 34, font: 'sans', weight: 800, sp: 4, color: '#8d3a34' }); type(c, 'DOING IT', 1560, 879 + 60 * (1 - d), { size: 34, font: 'sans', weight: 800, sp: 4, color: '#8d3a34' }); });
}
// 3.06 ⇒ 3.07: die Kreidelinie läuft aus dem Ring heraus und ist die Kante des Bordsteins, das Blatt schiebt sich darüber
const nach307 = wird('ring', (ctx, u, A, B) => {
  const q = q4(lin(0, 0.72, u)); const ringe = ringe306();
  const linie = ringe.map((_, i) => [mix(-60, W + 60, i / (ringe.length - 1)), BODEN7]);
  legt(ctx, A, [860, 640], [860, mix(640, 806, q)], mix(1, 1.35, q));
  const kante = mix(-160, W + 240, q4(lin(0.14, 0.86, u)));
  drin(ctx, [[-20, -20], [kante + 90, -20], [kante - 90, H + 20], [-20, H + 20]], (c) => legt(c, B, [0, 0], [0, 0]));
  if (kante < W + 200) form(ctx, [[kante + 90, -20], [kante + 150, -20], [kante - 30, H + 20], [kante - 90, H + 20]], null, sh(kante - 10, 0, kante + 66, 0, '#3a1838', 0.7));
  kreidezug(ctx, morph(ringe, linie, q), mix(20, 15, q), { a: s2(lin(0, 0.2, u)) * (1 - lin(0.82, 1, u)) });
}, { lead: 0.45, dur: 1.05, an: 0.2 });

// ══ 3.08 · Marmorstufe um Marmorstufe, drei gehen nebeneinander, ihre Schatten laufen voraus ══
const M8 = 236; // px je Meter an der Hauswand
const H8 = 640; const BODEN8 = 838; const WAND8 = 770;
const LANG8 = 3700; const ABST8 = 286; // Abstand der drei: jedes Schild passt über seinen Kopf
const reihe308 = () => art('s3 308 reihe', LANG8, H, (c) => {
  flaeche(c, 's3 308 grund', 0, 0, LANG8, 780, () => 0.4, [[0, '#8f4536'], [1, '#c7704a']]);
  for (let k = 0; k < 4; k++) front(c, (u, v) => [-160 + k * 5 * M8 + u * M8, WAND8 - v * M8], { ton: TONE[[1, 4, 0, 2][k]], hell: 0.92, fugen: 0.34, fein: 3, glas: (i) => ((i + k) % 3 === 1 ? 0.8 : 0), tuerLicht: k === 1 ? 0.8 : 0.15 });
  form(c, rect(0, WAND8 - 60, LANG8, 62), '#b08b92', sh(0, WAND8 - 70, 0, WAND8, '#ffe6c4', 0.6));
  flaeche(c, 's3 308 weg', 0, WAND8, LANG8, 122, (x, y) => 0.5 + 0.35 * Math.sin(x / 480) + 0.1 * lin(770, 890, y), [[0, '#8a4a4a'], [0.5, '#d08a5c'], [1, '#ffd295']], { grain: 0.4 });
  for (let x = -200; x < LANG8; x += 290) strich(c, [[x + 60, WAND8 + 2], [x - 40, 892]], 'rgba(74,32,56,.32)', 4);
  form(c, rect(0, 890, LANG8, 40), '#cdaaa2', sh(0, 884, 0, 930, '#fff0d8', 0.8)); flaeche(c, 's3 308 strasse', 0, 930, LANG8, 150, (x, y) => 0.5 - 0.4 * lin(930, 1080, y), [[0, '#2a1434'], [1, '#8a4b52']], { grain: 0.4 }); form(c, rect(0, 930, LANG8, 8), '#3a1a38');
  for (let k = 0; k < 4; k++) { const x = -160 + k * 5 * M8 + 3.85 * M8; form(c, [[x + 150, WAND8 + 36], [x + 330, WAND8 + 36], [x + 640, WAND8 + 64], [x + 160, WAND8 + 64]], 'rgba(42,18,54,.5)'); stufen(c, x, WAND8 + 62, 150, { n: 3, h: 66, weiter: 46, hell: 1 }); }
}, 1);
const SITZ8 = -160 + 2 * 5 * M8 + 3.85 * M8; // Mitte der Treppe, auf der er sitzt
const weg8 = (t, s) => { const von = s.r('3.08'); const bis = s.r('3.09') - 0.75; const v = 372; const ziel = SITZ8 - 560; const rest = Math.max(0, bis - t); const brems = 0.7; const d = rest > brems ? (rest - brems / 2) * v : (rest * rest) / (2 * brems) * v; void von; return { x: ziel - d, geht: clamp(rest / brems) }; };
const kam8 = (t, s) => mix(weg8(t, s).x - 800, SITZ8 - 1440, s2(lin(s.w('find') - 1.7, s.r('3.09') - 0.6, t)));
function h308(ctx, t, s, nur = null) {
  const cam = clamp(kam8(t, s), 0, LANG8 - W); const { x, geht } = weg8(t, s);
  ctx.drawImage(reihe308(), -cam, 0);
  const px = (i) => x - ABST8 * i - cam;
  if (traeger !== 'drei') {
    DREI.forEach((name, i) => wurf(ctx, px(i), BODEN8 + 14 * (i - 1), H8, [H8 * 1.3, 46], (c) => einerS(c, name, 0, 0, 1000, { flat: SCHATTEN, ph: schritt(x - ABST8 * i, H8) + i * 0.31, amp: geht }), 0.46));
  }
  if (traeger !== 'er') junger(ctx, SITZ8 - cam, BODEN8 - 14, 600, t, { nod: -0.35 + 0.35 * at(t, s.r('3.09') - 1.1, 0.7, s2), turn: -0.55 * at(t, s.r('3.09') - 1.2, 0.8, s2) });
  if (traeger !== 'drei') DREI.map((name, i) => [name, i]).toReversed().forEach(([name, i]) => einerS(ctx, name, px(i), BODEN8 + 14 * (i - 1), H8, { ph: schritt(x - ABST8 * i, H8) + i * 0.31, amp: geht, t }));
  [['A DETECTIVE', 'detective'], ['A NEIGHBOR', 'neighbor'], ['REAL HELP', 'help']].forEach(([text, w], i) => {
    const e = at(t, s.w(w) - 0.1, 0.4, s2) * (1 - at(t, s.w('find') + 0.2, 0.4, s2)); if (e <= 0) return;
    const size = 27; const y = 146; const w0 = widthOf(ctx, text, { size, font: 'sans', weight: 700, sp: 2 }) + 34; const mx = px(i) + 6;
    blass(ctx, e, (c) => { strich(c, [[mx, y + 22], [mx, 190 + 14 * (i - 1)]], '#fff1d6', 3); form(c, (q) => q.roundRect(mx - w0 / 2, y - 34 + 14 * (1 - e), w0, 54, 27), '#3a1a40'); type(c, text, mx + 1, y + 4 + 14 * (1 - e), { size, font: 'sans', weight: 700, sp: 2, align: 'center', color: '#ffe9c8' }); });
  });
  void nur;
}
const junger = (ctx, x, y, h, t, o = {}) => personF(ctx, x, y, h, { ...WHO.youngman, sit: 1, arms: 'down', l: 1, r: 0.15, shade: 0.75, t, ...o });
// 3.07 ⇒ 3.08: die Kamera zieht von den Schuhen zurück, dieselben drei gehen weiter
const nach308 = wird('drei', (ctx, u, A, B, t, s) => {
  const vor = gang7(t, { r: () => T07 }); void vor;
  const q = s2(u); const cam = clamp(kam8(t, s), 0, LANG8 - W); const { x } = weg8(t, s);
  const [ax, ay] = [gang7(t, s)[0].x, BODEN7 - 6]; const [bx, by] = [x - cam, BODEN8 - 14];
  const h = Math.exp(mix(Math.log(1300), Math.log(H8), q)); const [zx, zy] = [mix(ax, bx, q), mix(ay, by, q)];
  const kante = zx - (bx * h) / H8; const weich = s2(lin(0.04, 0.24, u)); // links davon bleibt das Blatt stehen
  legt(ctx, B, [bx, by], [zx, zy], h / H8); legt(ctx, A, [ax, ay], [zx, zy], Math.max(h / 1300, 0.86), 1 - weich);
  if (weich > 0 && kante > -40) { drin(ctx, KANTENLINIE.map(([x, y]) => [x - KANTE7 + kante + 34, y]).concat([[-60, H + 20], [-60, -20]]), (c) => legt(c, A, [ax, ay], [zx, zy], Math.max(h / 1300, 0.86), 1)); blass(ctx, weich, (c) => form(c, [...KANTENLINIE.map(([x, y]) => [x - KANTE7 + kante + 34, y]), ...KANTENLINIE.map(([x, y]) => [x - KANTE7 + kante + 44, y]).toReversed()], '#fffaf0')); }
  const ab = mix(460, ABST8, q); void ab;
  DREI.forEach((name, i) => wurf(ctx, zx - mix(460, ABST8, q) * i, zy + 14 * i * q, h, [h * mix(0.7, 1.3, q), mix(-28, 46, q)], (c) => einerS(c, name, 0, 0, 1000, { flat: SCHATTEN, ph: schritt(x - ABST8 * i, H8) + i * 0.31, amp: 1 }), 0.44));
  DREI.map((name, i) => [name, i]).toReversed().forEach(([name, i]) => einerS(ctx, name, zx - mix(460, ABST8, q) * i, zy + 14 * i * q, h, { ph: schritt(x - ABST8 * i, H8) + i * 0.31, amp: 1, t }));
}, { lead: 0.5, dur: 1.0 });
const T07 = 340.91;

// ══ 3.09 · er sitzt still, an der Wand stehen zwei Schatten ══
const wand309 = (ctx) => standbild(ctx, 's3 309', (c) => {
  flaeche(c, 's3 309 wand', 0, 0, W, 800, (x, y) => 0.12 + 0.86 * fall(x, y, 960, 470, 1080, 0.75), [[0, '#3a1636'], [0.35, '#8a3f36'], [0.68, '#d98248'], [1, '#ffd08a']]);
  fugen(c, 0, 0, W, 800, 96, 38, 'rgba(74,26,48,.26)', 4);
  form(c, rect(0, 714, W, 88), M.dunkel, sh(960, 700, 200, 800, '#ffe6c4', 0.6), sh(960, 700, 1720, 800, '#ffe6c4', 0.6));
  flaeche(c, 's3 309 weg', 0, 800, W, 290, (x, y) => 0.12 + 0.8 * fall(x, y, 960, 800, 900, 0.32), [[0, '#2a1034'], [0.5, '#8d4a4c'], [1, '#ffcb8c']], { grain: 0.4 });
  form(c, rect(0, 800, W, 6), '#4a2038');
  stufen(c, 960, 872, 250, { n: 4, h: 62, weiter: 78, hell: 0.8, nach: -1 });
});
function schatten9(ctx, u, kipp) {
  // aus einem Schatten hinter ihm werden zwei
  const wand = (x, spiegel, fort, fig) => { ctx.save(); ctx.globalAlpha *= 1 - 0.62 * fort; ctx.translate(x, 802); ctx.scale(0.76 * spiegel, 0.76); ctx.drawImage(art(`s3 schatten ${fig === wirftP ? 'a' : 'b'}`, 1000, 1080, (c) => { c.translate(500, 1060); fig(c, '#4a1c3e'); }, 0.8), -500, -1060); ctx.restore(); };
  if (u < 1) wand(mix(960, 1190, u), 1, kipp, faelltP);
  wand(mix(960, 590, u), -1, 0, wirftP);
  if (u >= 1) wand(1190, 1, kipp, faelltP);
}
const er9 = (ctx, t, o = {}) => junger(ctx, 960, 868, 700, t, { l: 0.9, r: 0.55, nod: -0.25, ...o });
function h309(ctx, t, s) {
  wand309(ctx);
  const u = q4(lin(s.r('3.09') + 0.25, s.w('risk') + 0.35, t));
  const kipp = s2(lin(s.w('being') - 0.25, s.w('being') + 0.9, t)); // so weit ist der zweite Schatten schon verblasst
  if (traeger !== 'schatten') schatten9(ctx, u, kipp);
  for (const [w, text, x, align] of [['shooting', 'SHOOT', 80, 'left'], ['being', 'BE SHOT', 1840, 'right']]) {
    const e = at(t, s.w(w) - 0.1, 0.5, s2);
    if (e > 0) drin(ctx, rect(0, 560, W, 150), (c) => type(c, text, x, 684 + 130 * (1 - e), { size: 122, weight: 700, sp: 4, align, color: '#fff0d4' }));
  }
  if (traeger !== 'schatten') { form(ctx, (c) => c.ellipse(985, 690, 190, 16, 0, 0, 7), rgba(SCHATTEN, 0.35)); if (traeger !== 'er') er9(ctx, t); }
}
// 3.08 ⇒ 3.09: die Kamera geht an ihn heran
const nach309 = wird('er', (ctx, u, A, B, t, s) => {
  const q = s2(u); const cam = clamp(kam8(t, s), 0, LANG8 - W); const [ax, ay] = [SITZ8 - cam, BODEN8 - 14];
  const h = mix(600, 700, q); const [zx, zy] = [mix(ax, 960, q), mix(ay, 868, q)];
  legt(ctx, A, [ax, ay], [zx, zy], Math.max(h / 600, (W + 8 - zx) / (W - ax)));
  const w = s2(lin(0.22, 0.72, u));
  if (w > 0) { const [rx, ry] = [mix(60, 1500, w), mix(90, 1100, w)]; drin(ctx, (c) => c.ellipse(zx, zy - 380, rx, ry, 0, 0, 7), (c) => legt(c, B, [960, 868], [zx, zy], Math.max(1, h / 700))); }
  junger(ctx, zx, zy, h, t, { l: mix(1, 0.9, q), r: mix(0.15, 0.55, q), nod: -0.25 * q, turn: -0.55 * (1 - q) });
}, { lead: 0.5, dur: 1.05 });

// ══ 3.10 bis 3.13 · auf Augenhöhe, über seine Schulter ══
const ort310 = (ctx) => standbild(ctx, 's3 310', (c) => {
  flaeche(c, 's3 310 himmel', 0, 0, W, 460, (x, y) => 0.25 + 0.75 * fall(x, y, 240, 420, 1000, 0.7), [[0, '#6d3350'], [0.4, '#c8604a'], [0.75, '#f6a35f'], [1, '#ffe3ae']]);
  halo(c, 150, 330, 480, '#ffd58a', 0.7);
  for (let k = 0; k < 9; k++) front(c, (u, v) => [-90 + k * 250 + u * 50, 640 - v * 50], { H: 8.4 * (0.95 + 0.1 * Math.abs(Math.sin(k * 2.2))), ton: TONE[(k * 3 + 1) % 5], hell: 0.85 - 0.06 * k, fugen: 0, fein: 1, glas: (i) => ((i + k * 2) % 5 === 0 ? 0.9 : 0) });
  for (let k = 0; k < 9; k++) stufen(c, -90 + k * 250 + 3.85 * 50, 640, 34, { n: 3, h: 11, weiter: 9, hell: 1, adern: 0 });
  flaeche(c, 's3 310 strasse', 0, 640, W, 170, (x, y) => 0.2 + 0.75 * fall(x, y, 260, 700, 1100, 0.4), [[0, '#4a2140'], [0.5, '#b56a50'], [1, '#ffcf90']], { grain: 0.4 });
  form(c, rect(0, 640, W, 7), '#4a2140');
});
const stein310 = (ctx) => ctx.drawImage(art('s3 310 stein', W, 300, (c) => { // die Marmorstufe, auf der er sitzt
  form(c, rect(0, 0, W, 300), M.grund, sh(0, 40, 1300, 260, M.licht, 0.85), sh(W, 0, 1150, 0, M.tief, 0.65), sh(0, 320, 0, 150, M.dunkel, 0.6));
  const random = prng(11); for (let i = 0; i < 8; i++) { const [x, y] = [W * random(), 60 + 150 * random()]; strich(c, spline([[x, y], [x + 130, y + 20], [x + 210, y + 60], [x + 360, y + 70]], 10), 'rgba(143,117,144,.28)', 3 + 2 * random()); }
  form(c, rect(0, 0, W, 34), M.hell, sh(W, 0, 700, 0, '#c9aab2', 0.8)); form(c, rect(0, 34, W, 9), 'rgba(78,54,88,.45)');
}), 0, 786);
const PLATZ10 = [330, 690, 1050]; const H10 = 690; const Y10 = 958;
const ER10 = [1560, 1590, 1500];
const er10 = (ctx, t, [x, y, h] = ER10, o = {}) => personF(ctx, x, y, h, { ...WHO.youngman, back: 1, t, arms: 'down', l: 1, r: 0.05, shade: 0.85, away: 0.8, turn: -0.5, ...o });
function drei10(ctx, t, s, flat = null) {
  const zeigt = at(t, s.w('we know') - 0.35, 0.5, s2); const legtHand = at(t, s.w('it has') - 0.4, 0.55, s2); const macht = q4(lin(s.w('here is') - 0.35, s.w('here is') + 0.45, t));
  const [a, b, d] = PLATZ10; const l = flat ? { flat } : {};
  if (!flat) DREI.forEach((_, i) => wurfFest(ctx, 'steht', PLATZ10[i], Y10, H10, [300, 30], (c) => personF(c, 0, 0, 1000, { look: flach }), 0.35));
  einerF(ctx, 'marke', a, Y10, H10, { t, arms: 'none', turn: 0.65, l: 1, r: 0.2, ...l });
  einerF(ctx, 'mappe', d, Y10, H10, { t: t + 2, arms: 'none', turn: 0.55, l: 1, r: 0.2, ...l });
  einerF(ctx, 'muetze', b, Y10, H10, { t: t + 1, arms: 'none', turn: 0.6, lean: 26 * legtHand, l: 1, r: 0.2, ...l });
  const L = (wer) => (flat ? flatLook(flat) : WHO[wer].look);
  scaled(ctx, a, Y10, H10 / 1000, (c) => {
    arm(c, L('marke'), [-96, -762], [-150, -606], [mix(-134, -20, zeigt), mix(-466, -520, zeigt)], { dreh: mix(Math.PI / 2, -0.2, zeigt), seite: -1 });
    arm(c, L('marke'), [96, -762], [mix(140, 196, zeigt), mix(-606, -590, zeigt)], [mix(134, 206, zeigt), mix(-466, -640, zeigt)], { dreh: mix(Math.PI / 2, -0.4, zeigt), seite: 1 });
    if (zeigt > 0.02 && !flat) { c.save(); c.translate(mix(140, 262, zeigt), mix(-440, -700, zeigt)); c.rotate(0.06); c.scale(zeigt, 1); strassenfoto(c, 250); c.restore(); handShape(c, L('marke'), mix(134, 196, zeigt), mix(-466, -622, zeigt), -0.6, 1, 1.05, -1); }
  });
  scaled(ctx, d, Y10, H10 / 1000, (c) => {
    if (!flat) offeneMappe(c, 20, -520, macht, t);
    arm(c, L('mappe'), [-96, -762], [-190, -590], [mix(-152, -200, macht), -404], { dreh: 0.2, seite: -1 });
    arm(c, L('mappe'), [96, -762], [216, -590], [mix(192, 232, macht), -404], { dreh: Math.PI - 0.2, seite: 1 });
  });
  return { legtHand, L };
}
const strassenfoto = (c, b) => { form(c, rect(-b / 2 + 8, -b * 0.38 + 10, b, b * 0.76), 'rgba(42,18,54,.4)'); form(c, rect(-b / 2, -b * 0.38, b, b * 0.76), '#fff8ea'); c.drawImage(art('s3 strassenfoto', 460, 330, (q) => { flaeche(q, 's3 foto himmel', 0, 0, 460, 330, (x, y) => 0.9 - y / 500, [[0, '#8a4a50'], [1, '#ffdca0']]); for (let k = 0; k < 4; k++) front(q, (u, v) => [-20 + k * 125 + u * 25, 270 - v * 25], { ton: TONE[k], hell: 0.8, fugen: 0, fein: 1 }); for (let k = 0; k < 4; k++) stufen(q, -20 + k * 125 + 96, 270, 17, { n: 3, h: 6, weiter: 5, adern: 0 }); form(q, rect(0, 270, 460, 60), '#c98a64', sh(0, 270, 460, 330, '#6d3a4a', 0.5)); }), -b * 0.45, -b * 0.33, b * 0.9, b * 0.6); };
/** Mappe HELP, klappt zu uns auf: innen Licht */
function offeneMappe(c, x, y, u, t) {
  const [w, h] = [330, 214];
  if (u < 0.5) { const k = Math.cos(u * Math.PI); c.save(); c.translate(x, y + h); c.scale(1, Math.max(0.05, k)); helpMappe(c, 0, -h, w, h); c.restore(); }
  if (u > 0.05) {
    const g = s2(lin(0.05, 0.7, u));
    form(c, [[x - w / 2, y + h], [x + w / 2, y + h], [x + w * 0.62, y + h + 90 * g], [x - w * 0.62, y + h + 90 * g]], '#c58f5a', sh(x, y + h, x, y + h + 100, '#8f5f44', 0.6));
    form(c, [[x - w / 2, y + h * (1 - g)], [x + w / 2, y + h * (1 - g)], [x + w / 2, y + h], [x - w / 2, y + h]], '#fff3d0', sh(x, y, x, y + h, '#ffd98c', 0.7));
    if (g > 0.5) { const a = lin(0.5, 1, g); blass(c, a, (q) => { for (let i = 0; i < 4; i++) form(q, rect(x - w * 0.36, y + 34 + i * 40, w * [0.72, 0.6, 0.68, 0.4][i], 11), '#b57a48'); }); }
    halo(c, x, y + h * 0.7, 520, '#ffd98a', 0.75 * g * (0.96 + 0.04 * Math.sin(t * 2))); halo(c, x, y + h * 0.6, 260, '#fff3c8', 0.6 * g);
  }
}
function h310(ctx, t, s) {
  ort310(ctx);
  if (traeger !== 'leute') {
    const { legtHand, L } = drei10(ctx, t, s);
    stein310(ctx);
    // ihre offene Hand: es hört auf
    scaled(ctx, PLATZ10[1], Y10, H10 / 1000, (c) => {
      arm(c, L('muetze'), [-96 + 26 * legtHand, -762], [-150, -606], [-134, -466], { dreh: Math.PI / 2, seite: -1 });
      arm(c, L('muetze'), [96 + 26 * legtHand, -762], [mix(140, 218, legtHand), mix(-606, -616, legtHand)], [mix(134, 262, legtHand), mix(-466, -742, legtHand)], { dreh: mix(Math.PI / 2, -1.35, legtHand), seite: 1, gross: 1.2 });
    });
    const w = q4(lin(s.w('here is') - 0.1, s.w('here is') + 0.6, t));
    if (w > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= w; form(ctx, [[930, 786], [1180, 786], [1420, 900], [820, 900]], null, sh(1060, 780, 1080, 920, '#ffc766', 0.7, 1.4)); ctx.restore(); halo(ctx, 1180, 800, 330, '#ffc766', 0.5 * w, { flat: 0.4 }); }
  }
  else stein310(ctx);
  // die drei Sätze stehen auf der Stufe
  let px = 78;
  for (const [text, w] of [['WE KNOW.', 'we know'], ['IT HAS TO STOP.', 'it has'], ['HERE IS HELP.', 'here is']]) {
    const e = at(t, s.w(w) - 0.1, 0.4, s2); const style = { size: 65, weight: 700, sp: 0 }; const x = px; px += widthOf(ctx, text, style) + 38;
    if (e > 0) drin(ctx, rect(0, 830, W, 62), (c) => type(c, text, x, 880 + 62 * (1 - e), { ...style, color: '#4a2142' }));
  }
  if (traeger !== 'leute') er10(ctx, t);
}
// 3.09 ⇒ 3.10: die Kamera geht um eine nahe Hausecke hinter ihn, dort stehen Umrisse wie an der Wand und werden drei Leute
const nach310 = wird('leute', (ctx, u, A, B, t, s) => {
  const e = s2(u); const x = mix(W + 60, -ECKE10 - 60, e); // linke Kante der Hausecke: links noch vorn, rechts schon hinter ihm
  if (x > 0) legt(ctx, A, [960, 620], [960 - 0.5 * (W + 60 - x), 620], 1 + 0.06 * e); // die Wand zieht mit
  const rechts = x + ECKE10;
  if (rechts < W) drin(ctx, rect(rechts - 4, -10, W + 20, H + 20), (c) => {
    const vor = 0.34 * Math.max(0, rechts); const k = 1.05 - 0.05 * e;
    c.save(); c.translate(960 + vor, 560); c.scale(k, k); c.translate(-960, -560); c.drawImage(B, 0, 0, W, H); if (vor > 0) c.drawImage(B, 0, 0, 4, B.height, -vor / k - 60, 0, vor / k + 62, H);
    const hell = s2(lin(0.72, 0.94, u)); // erst Umrisse wie an der Wand, dann drei Leute
    if (hell < 1) { drei10(c, t, s, PLUM10); stein310(c); }
    if (hell > 0) legt(c, foto('drei', (d) => imAbend(d, (q) => { drei10(q, t, s); stein310(q); const L = WHO.muetze.look; scaled(q, PLATZ10[1], Y10, H10 / 1000, (g) => { for (const v of [-1, 1]) arm(g, L, [v * 96, -762], [v * 145, -606], [v * 134, -466], { dreh: Math.PI / 2, seite: v }); }); })), [0, 0], [0, 0], 1, hell);
    imAbend(c, (q) => er10(q, t)); c.restore();
  });
  imAbend(ctx, (c) => c.drawImage(ecke10(), x, -20));
}, { lead: 0.5, dur: 1.2 });
const PLUM10 = '#2f1440'; const ECKE10 = 430;
const ecke10 = () => art('s3 310 ecke', ECKE10, H + 40, (c) => { // Hausecke ganz nah: Backstein, Marmorsockel, Eckkante im Licht
  form(c, rect(0, 0, ECKE10, H + 40), '#6b3340', sh(0, 300, ECKE10 * 0.7, 420, '#d9824f', 0.8), sh(ECKE10, 0, ECKE10 * 0.45, 0, '#2a1034', 0.85));
  fugen(c, 0, 0, ECKE10, H + 40, 150, 60, 'rgba(42,18,48,.4)', 6);
  form(c, rect(0, 800, ECKE10, 330), M.grund, sh(0, 790, 260, 1000, M.licht, 0.85), sh(ECKE10, 0, 200, 0, M.tief, 0.8)); form(c, rect(0, 790, ECKE10, 26), M.hell);
  form(c, rect(0, 0, 12, H + 40), '#ffd29a'); form(c, rect(ECKE10 - 16, 0, 16, H + 40), '#24102e');
});
const wirftP = (c, farbe) => { const L = flatLook(farbe); personF(c, 0, 0, 1000, { look: L, arms: 'none' }); arm(c, L, [96, -762], [250, -800], [404, -812], { dreh: 0, seite: 1 }); arm(c, L, [-96, -762], [-150, -610], [-138, -470], { dreh: Math.PI / 2 }); };
const faelltP = (c, farbe) => { const L = flatLook(farbe); personF(c, 0, 0, 1000, { look: L, arms: 'none', nod: 0.3 }); arm(c, L, [96, -762], [150, -610], [138, -470], { dreh: Math.PI / 2, seite: 1 }); arm(c, L, [-96, -762], [-150, -610], [-138, -470], { dreh: Math.PI / 2 }); };

// ══ 3.14 bis 3.16 · goldene Handschellen wie eine Brücke, durch den offenen Ring fällt Abendlicht ══
const himmel14 = (ctx, k) => {
  const pic = art('s3 314 himmel', W + 300, H + 60, (c) => {
    flaeche(c, 's3 314 himmel', 0, 0, W + 300, H + 60, (x, y) => 0.08 + 0.92 * Math.max(fall(x, y, 1560, 640, 1050, 0.8, 1.3), 0.55 * fall(x, y, 700, 960, 1000, 0.4)), [[0, '#2a1238'], [0.25, '#5b2850'], [0.5, '#b0503f'], [0.75, '#f29a58'], [1, '#ffe2a6']]);
    const random = prng(4); for (let i = 0; i < 7; i++) { const [x, y, b] = [300 * i + 160 * random(), 120 + 520 * random(), 300 + 340 * random()]; form(c, (q) => { q.roundRect(x, y, b, 22, 11); q.roundRect(x + 60, y + 16, b * 0.7, 18, 9); }, 'rgba(255,214,160,.16)'); }
    for (let k2 = 0; k2 < 17; k2++) front(c, (u, v) => [-30 + k2 * 134 + u * 26.8, 1010 - v * 26.8], { H: 8.4 * (0.9 + 0.16 * Math.abs(Math.sin(k2 * 2.1))), ton: ['#6d3040', '#ff9f5c', '#33153a', '#4b2145'], hell: 0.75, sonne: 1, fugen: 0, fein: 1, glas: () => 0 });
  });
  ctx.save(); ctx.translate(960, 900); ctx.scale(k, k); ctx.translate(-960, -900); ctx.drawImage(pic, -150, -30); ctx.restore();
};
const boden14 = (ctx, y) => ctx.drawImage(art('s3 314 boden', W, 330, (c) => { flaeche(c, 's3 314 boden', 0, 0, W, 330, (x, yy) => 0.14 + 0.8 * fall(x, yy, 1100, 0, 900, 0.3), [[0, '#2a1034'], [0.5, '#8d4a4c'], [1, '#ffc583']], { grain: 0.4 }); form(c, rect(0, 0, W, 8), '#ffd9a4', sh(0, 0, 900, 0, '#6d3040', 0.8)); }), 0, y);
const RAHMEN16 = [270, 66, 1380]; // hier steht nachher der Clip
const lage14 = (t, s) => { // z = wie nah wir sind
  const z = s2(lin(s.w('instead') - 0.15, s.w('standing') + 0.15, t));
  return { z, boden: mix(884, 852, z), h: Math.exp(mix(Math.log(196), Math.log(486), z)), x: mix(960, 1218, z), ring: [mix(1450, 770, z), mix(408, 440, z), mix(262, 430, z)] };
};
function schwere(ctx, t, s) { // der geschlossene Ring, die Kette, was hindurchfliegt
  const weg = s2(lin(s.w('instead') - 0.1, s.w('instead') + 0.75, t));
  if (weg >= 1) return;
  const wiegt = 5 * Math.sin(t * 0.9); const f = lin(s.w('or for') - 0.15, s.w('instead') + 0.6, t);
  blass(ctx, 1 - weg, (c) => {
    c.save(); c.translate(0, -60 * weg + wiegt);
    const winkel = 0.2; const l = 470; const p = mix(-640, 60, 1 - (1 - f) ** 1.6); const [kx, ky] = [470 + p * Math.cos(winkel), 408 + p * Math.sin(winkel)];
    if (f > 0) kugel(c, kx, ky, l, winkel, 'hinten');
    schelle(c, 470, 408, 262, { licht: [0.75, 0.35], winkel: 0.05 + 0.012 * Math.sin(t * 0.9) });
    if (f > 0) kugel(c, kx, ky, l, winkel, 'vorn');
    c.restore();
  });
  if (weg > 0) { halo(ctx, 470, 380, 620, '#ffcf86', 1.0 * Math.sin(Math.PI * weg)); halo(ctx, 800, 380, 420, '#ffe7b4', 0.8 * Math.sin(Math.PI * weg)); }
}
const schatten14 = (ctx, { boden, h, x }) => { const st0 = h / 190; form(ctx, [[x + 60 * st0, boden + 2], [x + 330 * st0, boden + 2], [x + 470 * st0, boden + 34 * st0], [x + 40 * st0, boden + 34 * st0]], rgba(SCHATTEN, 0.35)); };
const vier14 = (ctx, t, s, { boden, h, x, z }) => {
  const dunkel = z <= 0;
  stufen(ctx, x, boden + 0.03 * h, 0.3 * h, { n: 3, h: 0.1 * h, weiter: 0.1 * h, hell: 0.9, nach: 1, adern: z > 0.5 ? 1 : 0 });
  const px = (i) => x - h * (0.86 + 0.4 * i) - (1 - z) * 40;
  const reicht = s2(lin(s.w('because') - 0.2, s.w('because') + 0.6, t));
  DREI.forEach((_, i) => wurfFest(ctx, 'seite', px(i), boden + 0.05 * h, h, [-0.9 * h, 0.16 * h], (c) => personS(c, 0, 0, 1000, { look: flach }), 0.4));
  junger(ctx, x, boden - 0.015 * h, h * 0.94, t, { l: 0.5, r: 1, turn: -0.75 * z, nod: mix(-0.3, 0.15, s2(lin(s.w('want') - 0.4, s.w('live'), t))) });
  DREI.map((name, i) => [name, i]).toReversed().forEach(([name, i]) => {
    const o = { t, l: 0.35, r: 1, shade: 0.6 };
    const nacht = 1 - s2(lin(0, 0.3, z)); if (dunkel) { einerS(ctx, name, px(i), boden + 0.05 * h, h, { ...o, flat: '#3a1638' }); return; }
    if (i) { einerS(ctx, name, px(i), boden + 0.05 * h, h, o); if (nacht > 0) blass(ctx, nacht, (c) => einerS(c, name, px(i), boden + 0.05 * h, h, { ...o, flat: '#3a1638' })); return; }
    einerS(ctx, name, px(i), boden + 0.05 * h, h, { ...o, arms: 'none' });
    scaled(ctx, px(i), boden + 0.05 * h, h / 1000, (c) => arm(c, WHO.marke.look, [-8, -760], [mix(-10, 104, reicht), mix(-606, -640, reicht)], [mix(10, 250, reicht), mix(-470, -616, reicht)], { dreh: mix(Math.PI / 2, 0.1, reicht), seite: 1 })); if (nacht > 0) blass(ctx, nacht, (c) => einerS(c, name, px(i), boden + 0.05 * h, h, { ...o, flat: '#3a1638' }));
  });
};
function h314(ctx, t, s) {
  const l = lage14(t, s); const { z, ring: [rx, ry, rr] } = l;
  const w16 = q4(lin(s.r('3.16') - 0.1, s.r('3.16') + 0.85, t));
  if (w16 >= 1) { h316(ctx, t, s, l); return; }
  ctx.save(); ctx.translate(0, -HOCH16 * w16); himmel14(ctx, 1 + 0.18 * z); boden14(ctx, l.boden); schatten14(ctx, l); ctx.restore();
  if (z < 1) schwere(ctx, t, s);
  const wiegt = (1 - z) * 5 * Math.sin(t * 0.9 + 0.7);
  const nochRing = 1 - s2(lin(0, 0.3, w16));
  if (nochRing > 0) blass(ctx, nochRing, () => { // Licht fällt aus dem offenen Ring
    halo(ctx, rx, ry, rr * 2.2, '#ffd28a', 0.9); ctx.save(); ctx.globalCompositeOperation = 'screen';
    form(ctx, (c) => c.arc(rx, ry, rr * 0.8, 0, 7), '#8a4a30', orb(rx + rr * 0.2, ry + rr * 0.1, rr, '#ffe6ac', 0.95));
    if (z < 0.9) { ctx.globalAlpha *= 1 - z; form(ctx, [[rx - rr * 0.7, ry + rr * 0.3], [rx + rr * 0.4, ry + rr * 0.76], [l.x + 330, l.boden], [l.x - 170, l.boden]], null, sh(rx, ry, l.x, l.boden + 40, '#ffc878', 0.75, 1.3)); }
    ctx.restore();
    if (z < 1) { const weg = s2(lin(s.w('instead') - 0.1, s.w('instead') + 0.75, t)); if (weg < 1) blass(ctx, 1 - weg, (c) => kette(c, [812, 338 + wiegt], [1108, 344 + wiegt], { glieder: 5, dick: 19, durch: 34 })); }
    if (traeger !== 'ring') schelle(ctx, rx, ry + wiegt, rr * mix(1, 1.08, w16), { offen: mix(0.86, 1, z) * (1 - lin(0, 0.25, w16)), flip: true, licht: [0.3, 0.6], winkel: -0.05 * (1 - z), glut: 1 });
  });
  if (w16 > 0) { // der Ring schließt sich zum Reif und weitet sich zum Rahmen
    const [fx, fy, fw] = RAHMEN16; const fh = (fw * 9) / 16;
    const x = mix(rx - rr * 0.77, fx, w16); const y = mix(ry - rr * 0.77, fy, w16); const b = mix(rr * 1.54, fw, w16); const hh = mix(rr * 1.54, fh, w16); const rad = mix(rr * 0.77, 12, w16);
    aussen16(ctx, [x, y, b, hh], rad, s2(lin(0.15, 0.9, w16)));
    blass(ctx, s2(lin(0, 0.22, w16)), (c) => goldrahmen(c, [x, y, b, hh], mix(rr * 0.23, 40, w16), rad));
  }
  ctx.save(); ctx.translate(0, -HOCH16 * w16); vier14(ctx, t, s, l); ctx.restore();
}
const HOCH16 = 74; // so weit rückt die Szene im Rahmen hoch
/** Alles außerhalb des Rahmens wird zur dunklen Wand */
const wand16 = () => memo('s3 316 wand', () => { const [pic, c] = canvas(W, H); flaeche(c, 's3 316 wand', 0, 0, W, H, (x, y) => 0.1 + 0.62 * fall(x, y, 700, 60, 1150, 0.8), [[0, '#22102c'], [0.5, '#5c2b38'], [1, '#b8694a']]); fugen(c, 0, 0, W, H, 96, 38, 'rgba(34,14,40,.3)', 4); return freeze(pic); });
function aussen16(ctx, [x, y, b, h], rad, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.roundRect(x, y, b, h, rad); ctx.clip('evenodd'); ctx.drawImage(wand16(), 0, 0);
  form(ctx, (c) => c.roundRect(x + 26, y + 34, b, h, rad + 20), 'rgba(24,8,32,.5)'); ctx.restore();
}
const pult16 = () => art('s3 316 pult', 1500, 800, (c) => {
  flaeche(c, 's3 316 saal', 0, 0, 1500, 800, (x, y) => 0.1 + 0.85 * fall(x, y, 800, 330, 720, 0.8), [[0, '#331634'], [0.4, '#7d3b3c'], [0.75, '#cf7f50'], [1, '#ffd094']]);
  for (const x of [70, 330, 1120, 1370]) { form(c, rect(x, 0, 90, 800), M.grund, sh(x, 0, x + 50, 0, M.licht, 0.8), sh(x + 92, 0, x + 40, 0, M.dunkel, 0.8)); for (const d of [24, 45, 66]) strich(c, [[x + d, 0], [x + d, 800]], 'rgba(78,54,88,.3)', 4); }
  form(c, rect(0, 690, 1500, 110), '#6d3040', sh(700, 680, 300, 800, '#ffbf80', 0.6), sh(1500, 0, 1000, 0, '#331634', 0.7));
  c.translate(0, 34); form(c, [[560, 700], [1030, 700], [1180, 760], [590, 760]], 'rgba(42,18,54,.5)');
  form(c, [[610, 396], [890, 396], [866, 742], [634, 742]], '#8a4a3a', sh(600, 380, 800, 600, '#ffc588', 0.9), sh(900, 700, 740, 560, '#42203a', 0.85));
  form(c, [[566, 340], [934, 340], [912, 402], [588, 402]], '#a35c42', sh(560, 330, 820, 400, '#ffdca4', 0.9), sh(940, 400, 820, 370, '#4c2238', 0.7));
  form(c, [[590, 330], [910, 330], [934, 342], [566, 342]], '#ffd9a0');
  strich(c, spline([[748, 336], [742, 270], [764, 206], [806, 176]], 16), '#2c1430', 11); strich(c, spline([[745, 336], [739, 270], [761, 205], [803, 174]], 16), '#c79a86', 4);
  c.save(); c.translate(826, 164); c.rotate(-0.42); form(c, (q) => q.roundRect(-34, -19, 78, 38, 19), '#33183a', sh(-40, -24, 10, 6, '#e8b996', 0.8)); for (let i = 0; i < 6; i++) strich(c, [[-22 + i * 11, -17], [-22 + i * 11, 17]], 'rgba(255,220,180,.25)', 2); c.restore();
});
function h316(ctx, t, s, l) {
  const [fx, fy, fw] = RAHMEN16; const fh = (fw * 9) / 16;
  const q = s2(lin(s.r('3.16') + 0.87, s.w('commissioner') + 0.75, t));
  ctx.drawImage(wand16(), 0, 0); form(ctx, (c) => c.roundRect(fx + 26, fy + 34, fw, fh, 30), 'rgba(24,8,32,.5)');
  drin(ctx, (c) => c.roundRect(fx, fy, fw, fh, 12), (c) => {
    if (q < 1) { c.save(); c.translate(-1560 * q, -HOCH16); himmel14(c, 1.18); boden14(c, l.boden); schatten14(c, l); vier14(c, t, s, l); form(c, rect(W - 40, 0, 160, H + 90), M.grund, sh(W - 40, 0, W + 40, 0, M.licht, 0.8), sh(W + 130, 0, W + 30, 0, M.dunkel, 0.8)); c.restore(); }
    if (q > 0) { const nah = 1 + 0.07 * lin(s.w('commissioner'), s.b, t); c.translate(960, fy + 420); c.scale(nah, nah); c.translate(-960, -fy - 420); c.drawImage(pult16(), fx - 40 + 1560 * (1 - q), fy); const e = at(t, s.w("baltimore's") - 5, 0.1); void e; type(c, 'BALTIMORE', fx - 40 + 1560 * (1 - q) + 765, fy + 122, { size: 104, weight: 700, sp: 6, align: 'center', color: '#fff3dc' }); }
  });
  goldrahmen(ctx, [fx, fy, fw, fh], 40, 12);
}
// 3.13 ⇒ 3.14: der offene Deckel der Mappe wird zu Licht, der Ring hebt sich daraus
const nach314 = wird('ring', (ctx, u, A, B, t, s) => {
  const [mx, my] = [1064, 640]; const q = s2(lin(0.05, 1, u)); const { ring: [rx, ry, rr] } = lage14(t, s);
  const [zx, zy] = [mix(mx, rx, q), mix(my, ry, q)];
  legt(ctx, A, [mx, my], [mx, my], 1 + 0.25 * q4(lin(0, 0.6, u)));
  const w = q4(lin(0.18, 0.84, u)); const r = mix(20, 2300, w);
  if (w > 0) drin(ctx, (c) => c.arc(zx, zy, r, 0, 7), (c) => legt(c, B, [960, 540], [960, 540], 1.1 - 0.1 * s2(u)));
  halo(ctx, zx, zy, 700, '#ffe0a0', 1.1 * Math.sin(Math.PI * lin(0, 0.75, u)));
  const k = mix(0.12, 1, q); const d = Math.sin(Math.PI * q) * 0.5;
  schelle(ctx, zx, zy + 5 * Math.sin(t * 0.9 + 0.7) * q, rr * k, { offen: mix(0, 0.86, s2(lin(0.45, 1, u))), flip: true, licht: [0.3, 0.6], winkel: -0.05 * q - d, glut: 1 });
}, { lead: 0.5, dur: 1.1 });
// 3.16 ⇒ Clip: der goldene Rahmen öffnet sich. Clip ⇒ 3.18: er liegt wieder um das Bild, fällt flach zu Boden und ist die goldene Schnur
const zuClip = { k: 'fn', lead: 0.45, dur: 0.8, fn(ctx, u, before, clip) {
  before(ctx); rahmenclip(ctx, 1 - q4(lin(0.12, 1, u)), s2(lin(0, 0.3, u)), clip);
} };
function rahmenclip(ctx, share, a, clip) {
  const [x, y, b] = RAHMEN16; const k = mix(1, b / W, share); const [px, py] = [x * share, y * share];
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.roundRect(px, py, W * k, H * k, 12 * share); ctx.clip(); ctx.translate(px, py); ctx.scale(k, k); clip(ctx); ctx.restore();
  if (share > 0) imAbend(ctx, (c) => goldrahmen(c, [px, py, W * k, H * k], 40, 12 * share), share);
}

// ══ 3.18, 3.19 · die goldene Schnur, drei Paar Schuhe stehen genau davor ══
const SCHNUR18 = 640;
const ort318 = (ctx) => standbild(ctx, 's3 318', (c) => {
  flaeche(c, 's3 318 boden', 0, 0, W, H, (x, y) => 0.12 + 0.86 * fall(x, y, 700, 330, 1100, 0.6), [[0, '#3a1636'], [0.4, '#9a5144'], [0.75, '#eaa060'], [1, '#ffdca0']], { grain: 0.4 });
  const S = S318; for (let k = -9; k <= 9; k++) strich(c, [S.pt(k * 0.7, 0, -1.4), S.pt(k * 0.7, 0, 9)], 'rgba(90,36,60,.3)', 5);
  for (const z of [-0.9, -0.3, 0.5, 1.4, 2.6, 4.2, 6.4]) strich(c, [S.pt(-9, 0, z), S.pt(9, 0, z)], 'rgba(90,36,60,.3)', 5);
  // hinten die Marmortreppen der Straße
  form(c, rect(0, 0, W, 116), Z.dunkel, sh(500, 120, 900, 0, '#e08a52', 0.8)); fugen(c, 0, 0, W, 70, 96, 38, 'rgba(42,18,48,.35)', 4); for (const x of [330, 1000, 1670]) stufen(c, x, 142, 150, { n: 2, h: 56, weiter: 40, hell: 1 });
});
const S318 = stage({ x: 0, h: 1.05, d: 2.1, yh: 60, f: 1160 });
const FUESSE = [['marke', 480, 0, 0], ['muetze', 960, 1, 0.24], ['mappe', 1440, 0, 0]];
function beine18(ctx, t, s) {
  const hebt = s2(lin(s.w('edge') - 0.5, s.w('edge') + 0.2, t)); const H18 = 1560;
  abgedunkelt(ctx, '318', (c) => { for (const [, x] of FUESSE) wurfFest(c, 'rot', x, 612, H18, [330, 1500], (d) => personF(d, 0, 0, 1000, { look: flatLook('#8d4a66') }), 1); }, 0.85);
  for (const [name, x, mitte] of FUESSE) personF(ctx, x, 612 + 2 * Math.sin(t + x), H18, { look: WHO[name].look, hair: 'short', arms: 'down', l: 1, r: 0.2, shade: 0.7, t, ph: mitte ? 0.78 : 0.0, amp: mitte ? 0.62 * hebt : 0 });
}
let spanne18 = null; // während des Übergangs liegt die Schnur erst so weit
const schnur18 = (ctx, t, von = -80, bis = W + 80, y = SCHNUR18, dick = 34) => { form(ctx, rect(von, y + 14, bis - von, 20), rgba(SCHATTEN, 0.35)); tuch(ctx, 'schnur', { von: [von, y], bis: [bis, y], dick, durch: 0, t }); };
function h318(ctx, t, s) {
  ort318(ctx);
  const fest = q4(lin(s.r('3.19') + 0.1, s.w('line') - 0.1, t));
  if (traeger !== 'beine') beine18(ctx, t, s);
  if (traeger === 'schnur') return;
  const e = lin(s.w('rule') - 0.55, s.w('rule') + 0.4, t);
  if (e > 0 && fest < 1) { const pic = kreide('MY RULE', 300, { sp: 14 }); drin(ctx, rect(0, 640, 120 + 1700 * s2(e), 250), (c) => blass(c, 1 - fest, (d) => d.drawImage(pic.picture, 960 - pic.w * 0.31, 668, pic.w * 0.62, pic.h * 0.56))); }
  if (fest <= 0) { schnur18(ctx, t, ...(spanne18 ?? [])); return; }
  schwelle(ctx, SCHNUR18 - 20, mix(30, 250, fest), fest, s2(lin(s.w('line') - 0.25, s.w('line') + 0.2, t)));
  if (fest < 0.2) blass(ctx, 1 - fest / 0.2, (c) => schnur18(c, t));
}
/** Die Schwelle: Marmor mit goldener Kante, y = Oberkante, h = Höhe der Stirn */
function schwelle(ctx, y, h, a = 1, schrift = 0, texte = [['THERE IS A LINE', 960]]) {
  form(ctx, rect(-40, y + h, W + 80, 60), rgba(SCHATTEN, 0.4 * a));
  form(ctx, rect(-40, y, W + 80, h), M.grund, sh(0, y, 1200, y + h, M.licht, 0.85), sh(W, y + h, 1200, y, M.dunkel, 0.7), sh(0, y + h + 40, 0, y + h * 0.5, M.dunkel, 0.5));
  if (h > 120) { const random = prng(19); for (let i = 0; i < 8; i++) { const [x, yy] = [W * random(), y + 60 + (h - 130) * random()]; strich(ctx, spline([[x, yy], [x + 130, yy + 16], [x + 210, yy + 44], [x + 360, yy + 50]], 10), 'rgba(143,117,144,.28)', 4); } }
  const d = Math.min(38, h); form(ctx, rect(-40, y, W + 80, d), GOLDENE.grund, sh(0, y - 4, 500, y + d, GOLDENE.licht, 0.9), sh(W, y + d, 900, y, GOLDENE.dunkel, 0.8)); form(ctx, rect(-40, y, W + 80, d * 0.24), rgba(GOLDENE.licht, 0.75));
  if (schrift > 0) drin(ctx, rect(0, y + h - 130, W, 110), (c) => texte.forEach(([text, x, size = 92]) => type(c, text, x, y + h - 52 + 100 * (1 - schrift), { size, weight: 700, sp: 4, align: 'center', color: '#4a2142' })));
}
const vonClip = { k: 'fn', lead: 0.97, dur: 1.15, fn(ctx, u, clip, after, t) {
  const zu = q4(lin(0, 0.42, u)); const faellt2 = c3i(lin(0.4, 0.86, u)); const breit = q4(lin(0.62, 1, u));
  const [x, y, b] = RAHMEN16; const h = (b * 9) / 16;
  if (faellt2 >= 1) { spanne18 = [mix(x, -80, breit), mix(x + b, W + 80, breit)]; after(ctx); spanne18 = null; return; }
  ohne('schnur', () => after(ctx));
  if (u < 0.46 && zu < 1) { rahmenclip(ctx, zu, 1, (c) => { clip(c); const d = s2(lin(0.1, 0.4, u)); if (d > 0) { c.save(); c.globalAlpha *= d; c.fillStyle = '#3a1636'; c.fillRect(0, 0, W, H); c.restore(); } }); return; } // das Bild geht aus, erst dann fällt der Rahmen
  const hh = Math.max(4, h * (1 - faellt2)); const cy = mix(y + h / 2, SCHNUR18, faellt2); const [x0, x1] = [mix(x, -80, breit), mix(x + b, W + 80, breit)];
  if (faellt2 < 1) {
    drin(ctx, rect(x0, cy - hh / 2, x1 - x0, hh), (c) => { c.fillStyle = '#3a1636'; c.fillRect(0, 0, W, H); });
    imAbend(ctx, (c) => goldrahmen(c, [x0, cy - hh / 2, x1 - x0, hh], mix(40, 17, faellt2), 12));
  }
} };

// ══ 3.20, 3.21 · was auf der Schwelle liegen muss, und was an ihr abprallt ══
const TUEREN20 = 3; // die Tür mit der Linie
const ort320 = (ctx) => standbild(ctx, 's3 320', (c) => {
  flaeche(c, 's3 320 himmel', 0, 0, W, 200, (x) => 0.35 + 0.6 * lin(1900, 100, x), [[0, '#b0503f'], [1, '#ffd9a0']]);
  for (let k = 0; k < 9; k++) front(c, (u, v) => [-70 + k * 236 + u * 47.2, 420 - v * 47.2], { H: 8.4 * (0.94 + 0.1 * Math.abs(Math.sin(k * 1.9))), ton: TONE[(k * 2 + 1) % 5], hell: 0.8 - 0.06 * k, fugen: 0.16, fein: 1, tuerLicht: k === TUEREN20 ? 1 : 0 });
  for (let k = 0; k < 9; k++) stufen(c, tuer20(k), 424, 34, { n: 3, h: 11, weiter: 9, hell: 1, adern: 0 });
  flaeche(c, 's3 320 weg', 0, 420, W, 220, (x, y) => 0.2 + 0.75 * fall(x, y, 340, 520, 1200, 0.35), [[0, '#4a2140'], [0.5, '#b56a50'], [1, '#ffcf90']], { grain: 0.4 });
  for (let x = -900; x < 2900; x += 210) strich(c, [[960 + (x - 960) * 0.55, 424], [x, 640]], 'rgba(74,33,64,.28)', 4);
});
const tuer20 = (k) => -70 + k * 236 + 3.85 * 47.2;
const matte = (ctx, x, y, b, farbe) => { form(ctx, [[x - b / 2 + 24, y - 96], [x + b / 2 - 24, y - 96], [x + b / 2, y], [x - b / 2, y]], farbe[0], sh(x - b / 2, y - 100, x + b * 0.3, y, farbe[1], 0.8), sh(x + b / 2, y, x, y - 50, farbe[2], 0.7)); for (let k = 1; k < 22; k++) { const v = k / 22; strich(ctx, [[mix(x - b / 2 + 24, x + b / 2 - 24, v), y - 95], [mix(x - b / 2, x + b / 2, v), y]], 'rgba(42,18,54,.18)', 3); } form(ctx, rect(x - b / 2, y, b, 12), farbe[2]); };
function urteil(ctx, x, y, h, e) { // Blatt mit Siegel, lehnt aufrecht
  scaled(ctx, x, y, h / 1000, (c) => {
    c.rotate(-0.05 + 0.25 * (1 - e)); form(c, [[-340, 20], [400, 20], [700, 90], [-260, 90]], rgba(SCHATTEN, 0.4));
    form(c, rect(-370, -1000, 740, 1010), '#fff6e2', sh(-400, -1000, 200, 0, '#ffffff', 0.8), sh(400, 0, 60, -500, '#d3b19c', 0.7));
    type(c, 'JUDGMENT', 0, -850, { size: 104, weight: 700, sp: 8, align: 'center', color: '#3a1f3c' });
    for (let i = 0; i < 7; i++) form(c, rect(-280, -760 + i * 74, [560, 520, 560, 470, 540, 560, 330][i], 15), 'rgba(58,31,60,.45)');
    for (const v of [-1, 1]) form(c, [[190 + v * 20, -150], [190 + v * 92, -140], [190 + v * 104, 60], [190 + v * 62, 24], [190 + v * 22, 62]], '#a34c3c', sh(120, -100, 220, 0, '#e08a5c', 0.7));
    form(c, (q) => blob(q, Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * 6.283; const rr = 124 + (i % 2) * 14; return [190 + rr * Math.cos(a), -190 + rr * Math.sin(a)]; })), '#b9553d', sh(70, -320, 240, -150, '#ffb27a', 0.95), sh(320, -60, 180, -200, '#5e2338', 0.8)); form(c, (q) => q.arc(190, -190, 82, 0, 7), '#a8482f', sh(260, -110, 170, -200, '#e79a68', 0.8));
    strich(c, [[150, -192], [182, -156], [240, -232]], '#ffe0b4', 20);
  });
}
function beutel(ctx, x, y, h, e) { // Beweisbeutel mit einer einzelnen Hülse
  scaled(ctx, x, y, h / 1000, (c) => {
    c.rotate(0.05 - 0.25 * (1 - e)); form(c, [[-360, 20], [400, 20], [690, 90], [-280, 90]], rgba(SCHATTEN, 0.35));
    form(c, (q) => q.roundRect(-380, -1000, 760, 1010, 30), 'rgba(255,236,208,.62)', sh(-400, -1000, 200, -100, '#ffffff', 0.65), sh(400, 0, 0, -500, '#b98a90', 0.55));
    form(c, rect(-380, -1000, 760, 190), '#c9713f', sh(-400, -1000, 300, -800, '#ffc489', 0.8)); type(c, 'EVIDENCE', 0, -868, { size: 116, font: 'sans', weight: 800, sp: 14, align: 'center', color: '#fff3dc' });
    c.save(); c.translate(0, -390); c.rotate(-0.5);
    form(c, (q) => q.roundRect(-230, -92, 400, 184, 16), GOLDENE.grund, sh(0, -110, 0, 30, GOLDENE.licht, 0.95), sh(0, 110, 0, 10, GOLDENE.tief, 0.9)); form(c, rect(150, -92, 34, 184), GOLDENE.dunkel); form(c, (q) => q.roundRect(180, -110, 42, 220, 12), GOLDENE.hell, sh(0, 120, 0, 0, GOLDENE.dunkel, 0.9)); form(c, (q) => q.ellipse(-230, 0, 26, 92, 0, 0, 7), '#4a2418', sh(-260, -60, -220, 40, GOLDENE.grund, 0.7)); c.restore();
    form(c, [[-300, -760], [-210, -760], [-320, -60], [-350, -60]], 'rgba(255,255,255,.4)');
  });
}
const kam20 = (t, s) => 330 * q4(lin(s.r('3.21') - 0.35, s.w('hunch') + 0.05, t)); // die Kamera senkt sich vor die Stirn der Schwelle
const FALL21 = { wolke: [470, 700], schirm: [1390, 706] };
function h320(ctx, t, s) {
  const cam = kam20(t, s); const Y = 606;
  ctx.save(); ctx.translate(0, -cam);
  ort320(ctx);
  const a = at(t, s.w('convicted') - 0.25, 0.6, (x) => bk(x, 1.3)); const b = at(t, s.w('evidence') - 0.25, 0.6, (x) => bk(x, 1.3)); const l = s2(lin(s.w('ties') - 0.1, s.w('shooting') - 0.05, t));
  ctx.save(); ctx.translate(0, 0); schwelle(ctx, 640, 700, 1, 0); ctx.restore();
  form(ctx, [[-40, 540], [W + 40, 540], [W + 40, 642], [-40, 642]], M.hell, sh(200, 540, 1500, 660, M.licht, 0.9), sh(W, 640, 1100, 560, '#c9a4ac', 0.8)); form(ctx, rect(-40, 536, W + 80, 7), '#7c546e');
  matte(ctx, 470, 626, 560, ['#7a4a5e', '#e39a68', '#3f2438']); matte(ctx, 1380, 626, 560, ['#7a4a5e', '#e39a68', '#3f2438']);
  if (l > 0) { const von = [1380, 330]; const zu = [tuer20(TUEREN20), 400]; void zu; const [hx, hy] = [1400, 470]; strich(ctx, [[hx, hy], [mix(hx, tuer20(TUEREN20), l), mix(hy, 398, l)]], '#fff3d6', 9); if (l > 0.8) halo(ctx, tuer20(TUEREN20), 360, 170, '#ffd27c', 0.9 * at(t, s.w('shooting') - 0.12, 0.45, s2)); void von; }
  if (a > 0) urteil(ctx, 470, Y + 60 * (1 - a) - 700 * (1 - clamp(a)), 350, a); if (b > 0) beutel(ctx, 1380, Y - 700 * (1 - clamp(b)), 350, b);
  for (const [text, w, x, size] of [['CONVICTED OF VIOLENCE', 'convicted', 490, 72], ['OR', 'or if', 950, 72], ['A REAL SHOOTING', 'real', 1380, 74]]) { const e = at(t, s.w(w) - 0.05, 0.45, s2); if (e > 0) drin(ctx, rect(0, 700, W, 110), (c) => type(c, text, x, 782 + 90 * (1 - e), { size, weight: 700, sp: 2, align: 'center', color: '#4a2142' })); }
  // davor, unter der Kante, das Pflaster
  ctx.drawImage(art('s3 320 vorn', W, 200, (c) => { flaeche(c, 's3 320 vorn', 0, 0, W, 200, (x, y) => 0.12 + 0.6 * fall(x, y, 600, 0, 1000, 0.3), [[0, '#2a1034'], [0.5, '#8d4a4c'], [1, '#ffc583']], { grain: 0.4 }); form(c, rect(0, 0, W, 8), '#3a1636'); }), 0, 1220);
  ctx.restore();
  if (traeger === 'schirm' || cam <= 0) { if (traeger !== 'schirm') return; }
  // „A hunch“: ein Bauchgefühl rollt an und prallt ab
  const wurfbahn = (when, [zx, zy], seite) => { const an = lin(when - 0.55, when, t); const nach = Math.max(0, t - when); return an < 1 ? { x: zx + seite * 520 * (1 - an) ** 1.2, y: zy + 480 * (1 - an) ** 1.4, druck: 0, k: mix(1.5, 1, an) } : { x: zx + seite * 46 * (1 - Math.exp(-nach * 3)), y: zy + 40 * (1 - Math.exp(-nach * 4)) - 34 * Math.abs(Math.sin(nach * 5)) * Math.exp(-nach * 2.6), druck: Math.exp(-nach * 9), k: 1 }; };
  const w1 = s.w('hunch') + 0.12; const w2 = s.w('score') + 0.1;
  if (t > w1 - 0.55) { const { x, y, druck, k } = wurfbahn(w1, FALL21.wolke, -1); grummel(ctx, x, y + 4 * Math.sin(t * 2), 430 * k, t, druck); if (druck > 0.05) welle(ctx, x, y - 130, druck); }
  if (t > w2 - 0.55 && traeger !== 'schirm') { const { x, y, druck, k } = wurfbahn(w2, FALL21.schirm, 1); schirm(ctx, x, y, 420 * k, t, s2(lin(w2 + 0.3, w2 + 0.65, t)), 0.1 * (1 - druck) - 0.1); if (druck > 0.05) welle(ctx, x, y - 160, druck); }
}
const welle = (ctx, x, y, a) => { ctx.save(); ctx.globalAlpha *= clamp(a); for (const k of [-2, -1, 1, 2]) strich(ctx, [[x + k * 60, y - 10], [x + k * (74 + 40 * (1 - a)), y - 46 - 60 * (1 - a)]], '#a34c3c', 9); ctx.restore(); };
function grummel(ctx, x, y, b, t, druck) {
  scaled(ctx, x, y, b / 1000, (c) => {
    c.scale(1 + 0.16 * druck, 1 - 0.24 * druck);
    form(c, (q) => q.ellipse(40, 372, 420, 40, 0, 0, 7), rgba(SCHATTEN, 0.35));
    const pts = Array.from({ length: 13 }, (_, i) => { const a = (i / 13) * 6.283; const rr = 1 + 0.09 * Math.sin(i * 2.4 + t * 2.2); return [470 * rr * Math.cos(a), 270 * rr * Math.sin(a) + 30]; });
    form(c, (q) => { for (const [px, py] of pts) { q.moveTo(px * 0.74 + 150, py * 0.7); q.arc(px * 0.74, py * 0.7, 150, 0, 7); } q.rect(-300, -160, 600, 330); }, '#7a4a78', sh(-420, -380, 80, 60, '#d99a9c', 0.9), sh(300, 380, 0, 20, '#351845', 0.9));
    strich(c, spline([[-190, 120], [-130, 70], [-60, 130], [10, 76], [80, 134], [150, 80], [200, 120]].map(([px, py]) => [px, py + 12 * Math.sin(t * 9 + px)]), 10), '#2f1440', 26);
    type(c, 'A HUNCH', 0, 6, { size: 138, weight: 700, sp: 4, align: 'center', color: '#fff0dc' });
  });
}
function schirm(ctx, x, y, b, t, frage, winkel = 0) {
  scaled(ctx, x, y, b / 1000, (c) => {
    form(c, (q) => q.ellipse(30, 450, 420, 44, 0, 0, 7), rgba(SCHATTEN, 0.4));
    form(c, [[-90, 260], [90, 260], [120, 420], [-120, 420]], '#4b2a50', sh(-120, 260, 60, 400, '#b07a80', 0.7)); form(c, (q) => q.roundRect(-230, 400, 460, 44, 16), '#5d3560', sh(-230, 380, 60, 440, '#d09a92', 0.8));
    form(c, (q) => q.roundRect(-500, -330, 1000, 610, 44), '#4b2a50', sh(-520, -340, 100, 100, '#c98d8c', 0.85), sh(520, 300, 60, 0, '#22102c', 0.8));
    form(c, (q) => q.roundRect(-452, -284, 904, 512, 20), '#0c2c42', sh(-460, -300, 200, 200, '#1f6f86', 0.8), orb(0, -30, 460, '#2f9db4', 0.45));
    const eng = Math.abs(Math.cos(Math.PI * frage)); c.save(); c.scale(1, Math.max(0.04, eng));
    if (frage < 0.5) { type(c, '87', 0, 176, { size: 330, font: 'sans', weight: 800, align: 'center', color: '#c9f6ff' }); type(c, 'SCORE', 0, -168, { size: 78, font: 'sans', weight: 700, sp: 14, align: 'center', color: '#7fd4e6' }); } else type(c, '?', 0, 128, { size: 440, font: 'sans', weight: 800, align: 'center', color: '#ffd9a0' });
    c.restore();
  }, winkel);
}
// 3.19 ⇒ 3.20: die Beine treten zurück, die Kamera hebt sich über die Schwelle
const nach320 = wird('', (ctx, u, A, B) => {
  const q = q4(u); const oben = mix(620, 640, q);
  legt(ctx, A, [0, 0], [0, 0]);
  const y = mix(-20, 1, q); void y;
  const kante = mix(620, -10, q); // die Straße klappt hinter der Schwelle hoch
  drin(ctx, rect(0, 0, W, oben + 2), (c) => { legt(c, A, [0, 0], [0, -620 * q]); drin(c, rect(0, kante, W, H), (d) => legt(d, B, [0, 0], [0, kante * 0.96])); });
  drin(ctx, rect(0, oben, W, H), (c) => { legt(c, A, [0, 620], [0, oben]); drin(c, rect(0, mix(H, 0, s2(lin(0.3, 0.9, u))), W, H), (d) => legt(d, B, [0, 640], [0, oben])); });
}, { lead: 0.5, dur: 1.0 });

// ══ 3.22, 3.23 · von oben: ein Raum ohne Rückwand, alles liegt vor dir ══
const RAUM = { x0: 120, y0: 60, x1: 1330, y1: 850 };
const BLAETTER = [[560, 230, 8], [710, 340, -11], [820, 190, 14], [570, 430, -6], [760, 510, 9], [600, 640, 12], [800, 690, -8], [900, 360, -14], [920, 580, 6]];
const ort322 = (ctx) => standbild(ctx, 's3 322', (c) => {
  // draußen, wo die Rückwand fehlt: heller, leerer Boden im Abendlicht
  flaeche(c, 's3 322 draussen', 0, 0, W, H, (x, y) => 0.42 + 0.56 * fall(x, y, 1850, 420, 900, 0.9), [[0, '#8d4a4c'], [0.5, '#e09a62'], [1, '#ffe2ac']], { grain: 0.4 });
  for (let x = 1330; x < W; x += 140) strich(c, [[x, 0], [x, H]], 'rgba(110,48,64,.2)', 4); for (let y = 90; y < H; y += 140) strich(c, [[1310, y], [W, y]], 'rgba(110,48,64,.2)', 4);
  // Dielen
  flaeche(c, 's3 322 dielen', RAUM.x0, RAUM.y0, 1220, 790, (x, y) => 0.22 + 0.74 * fall(x, y, 1390, 440, 1050, 0.75), [[0, '#4b2140'], [0.4, '#8f4d42'], [0.75, '#cf8656'], [1, '#ffd092']], { grain: 0.35 });
  const random = prng(6); for (let y = RAUM.y0; y < RAUM.y1; y += 66) { strich(c, [[RAUM.x0, y], [1334, y]], 'rgba(60,24,48,.3)', 4); for (let k = 0; k < 4; k++) { const x = RAUM.x0 + 1200 * random(); strich(c, [[x, y], [x, y + 66]], 'rgba(60,24,48,.28)', 4); } }
  form(c, rect(1330, 60, 12, 790), 'rgba(60,24,48,.35)');
  // drei Mauern, oben Marmor, innen Schatten. Rechts ist keine
  const mauer = (x, y, w, h) => { form(c, rect(x, y, w, h), '#c98d7c', sh(1700, 400, 300, 500, '#ffe3bd', 0.8), sh(0, 0, 700, 500, '#6b3a55', 0.7)); };
  form(c, [[120, 60], [1330, 60], [1330, 92], [176, 92], [176, 850], [120, 850]], 'rgba(42,18,54,.45)');
  mauer(70, 14, 1260, 48); mauer(70, 14, 52, 884); mauer(70, 850, 1260, 48);
});
const blatt = (c, x, y, w, winkel, i, l = 1) => scaled(c, x, y, w / 300, (q) => { form(q, rect(-138, -176, 300, 380), 'rgba(42,18,54,.35)'); form(q, rect(-150, -190, 300, 380), '#fff3dd', sh(180, -60, -60, 60, '#ffffff', 0.8 * l), sh(-170, 200, 0, 0, '#cfa99a', 0.6)); if (i % 4 === 2) { form(q, rect(-110, -150, 220, 150), '#a8604c', sh(110, -150, -60, 0, '#ffc98e', 0.8)); for (let k = 0; k < 3; k++) form(q, rect(-96 + k * 70, -90, 54, 88), '#5c2b38'); } const top = i % 4 === 2 ? 30 : -140; for (let k = 0; top + k * 38 < 150; k++) form(q, rect(-110, top + k * 38, [220, 190, 210, 150][(k + i) % 4], 11), 'rgba(58,31,60,.5)'); }, winkel * RAD);
const DU22 = [1140, 452]; const DREI22 = [[290, 210], [290, 452], [290, 694]];
function h322(ctx, t, s) {
  ort322(ctx);
  const nimmt = s2(lin(s.r('3.23') - 0.1, s.w('know') + 0.1, t));
  BLAETTER.forEach(([x, y, w], i) => { if (i !== 7) blatt(ctx, x, y, 148, w, i); });
  // hinter dir: nichts
  const text = wort(s, 'nothing', 'back', s.a).map((o) => ({ ...o, w: o.w.toUpperCase() }));
  const zeilen = [[0, 1], [1, 3], [3, 4]]; zeilen.forEach(([a, b], i) => { const part = text.slice(a, i === 2 ? undefined : b); if (part.length) words(ctx, t, part, 1384, [400, 474, 566][i], { size: [104, 62, 92][i], weight: 700, sp: 2, color: '#5b2440' }); });
  const wer = [WHO.mappe, WHO.muetze, WHO.marke];
  [...DREI22.map(([x, y], i) => [x, y, wer[i], 0]), [...DU22, WHO.du, 180]].forEach(([x, y, w, richtung]) => { form(ctx, (c) => c.ellipse(x - 58, y + 8, 128, 88, 0, 0, 7), rgba(SCHATTEN, 0.42)); stuhl(ctx, x, y, richtung); });
  DREI22.forEach(([x, y], i) => personOben(ctx, x, y, 176, { wer: wer[i], richtung: [12, 0, -12][i], licht: [1, 0], blick: 7 * Math.sin(t * 0.9 + i * 2) }));
  const [bx, by, bw] = BLAETTER[7]; const [zx, zy] = [986, 452];
  blatt(ctx, mix(bx, zx, nimmt), mix(by, zy, nimmt) - 40 * Math.sin(Math.PI * nimmt), 148 * (1 + 0.12 * nimmt), mix(bw, 90, nimmt), 7);
  personOben(ctx, ...DU22, 186, { wer: WHO.du, richtung: 180, licht: [-1, 0], blick: 6 * Math.sin(t * 1.1) * (1 - nimmt) });
  if (nimmt > 0) { const L = du.look; for (const v of [-1, 1]) { const g = s2(lin(0, 0.5, nimmt)); blass(ctx, g, (c) => { form(c, limb([[DU22[0] - 8, DU22[1] + v * 66], [DU22[0] - 64, DU22[1] + v * 78], [mix(DU22[0] - 60, 1014, nimmt), DU22[1] + v * 66]], [22, 20, 15]), L.coat[0], sh(DU22[0], DU22[1] + v * 90, DU22[0] - 60, DU22[1] + v * 50, v < 0 ? L.coat[1] : L.coat[2], 0.7)); form(c, (q) => q.arc(mix(DU22[0] - 60, 1006, nimmt), DU22[1] + v * 64, 13, 0, 7), L.skin[0], sh(1028, DU22[1] + v * 50, 998, DU22[1] + v * 70, L.skin[1], 0.8)); }); } }
  // ihre Blase, dann deine, gleich groß
  const sie = at(t, s.w('hear') - 0.1, 0.5, (x) => bk(x, 1.2)); const ich = at(t, s.w('answer') - 0.35, 0.5, (x) => bk(x, 1.2));
  blase(ctx, 520, 182, 380, { auf: sie, leer: true, licht: 0.4, hoch: 0.5, t }); if (sie > 0.8) zeilenIn(ctx, 520, 182);
  if (traeger !== 'blase') { blase(ctx, ...BLASE23, 380, { auf: ich, leer: true, licht: 0.5, hoch: 0.5, spitze: 'rechts', t }); if (ich > 0.8) zeilenIn(ctx, ...BLASE23); }
}
const BLASE23 = [1020, 182];
const zeilenIn = (ctx, x, y) => [230, 280, 170].forEach((w, i) => form(ctx, (c) => c.roundRect(x - 140, y - 46 + i * 38, w, 13, 6), '#8a4a26'));
const stuhl = (ctx, x, y, richtung) => scaled(ctx, x, y, 0.2, (c) => { form(c, (q) => q.roundRect(-330, -330, 620, 660, 90), '#6d3040', sh(360, 0, -200, 0, '#d98a62', 0.7)); form(c, (q) => q.roundRect(-470, -360, 120, 720, 60), '#4b2145', sh(-320, 0, -470, 0, '#c4735c', 0.7)); }, richtung * RAD);
// 3.21 ⇒ 3.22: der Bildschirm dreht sich um, auf seiner Rückseite liegt der Raum
const nach322 = wird('schirm', (ctx, u, A, B, t) => {
  const [sx, sy] = [FALL21.schirm[0] + 46, FALL21.schirm[1] + 40 - 12]; const [w0, h0] = [380, 215];
  const q = s2(u); const k = Math.exp(mix(Math.log(1), Math.log(W / w0), q)); const eng = Math.cos(Math.PI * lin(0.1, 0.62, u)); const x = mix(sx, 960, q); const y = mix(sy, 540, q);
  legt(ctx, A, [0, 0], [0, 0]);
  ctx.save(); ctx.globalAlpha *= 0.5 * s2(lin(0, 0.5, u)); ctx.fillStyle = '#22102c'; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.translate(x, y); ctx.scale(Math.max(0.03, Math.abs(eng)), 1);
  if (eng > 0) { ctx.scale(k, k); ctx.translate(-0, 12); schirm(ctx, 0, 0, 420, t, 1); } else {
    const [w, h] = [w0 * k, Math.max(h0 * k, 1)]; const rand = 26 * (1 - lin(0.7, 1, u));
    form(ctx, (c) => c.roundRect(-w / 2 - rand, -h / 2 - rand, w + 2 * rand, h + 2 * rand, 20), '#4b2a50'); drin(ctx, rect(-w / 2, -h / 2, w, h), (c) => { c.drawImage(B, -w / 2, -w * 9 / 32, w, (w * 9) / 16); });
  }
  ctx.restore();
}, { lead: 0.5, dur: 1.05 });

// ══ 3.24, 3.25 · Marmorstufen als Balken: erst fünf, dann die ganze Stadt, fast fünfzig Jahre zurück ══
// Morde in Baltimore je Jahr, 1977 bis 2025 (en.wikipedia.org/wiki/Crime_in_Baltimore, geprüft 30.12.2026; 171 und 133 auch Washington Times 1.1.2026)
const JAHRE = [171, 199, 245, 216, 228, 227, 201, 215, 213, 240, 226, 234, 262, 305, 304, 335, 353, 321, 325, 328, 312, 312, 305, 261, 256, 253, 270, 276, 269, 276, 282, 234, 238, 223, 196, 218, 233, 211, 344, 318, 343, 309, 348, 335, 337, 333, 261, 201, 133];
const FUSS24 = 838;
const NAH24 = [330, 420, 520, 620, 716]; // Oberkanten der letzten fünf Stufen von nah
const stufe24 = (i, z) => { // z 0 = nah, 1 = alle
  const j = i - (JAHRE.length - 5); const [x0, w0] = [60 + j * 360, 360]; const [x1, w1] = [84 + i * (1752 / 49), 1752 / 49];
  const lw = Math.exp(mix(Math.log(w0), Math.log(w1), z)); const g = (lw - w1) / (w0 - w1); const rechts = mix(1836, 60 + 5 * 360, g); // die letzte Stufe bleibt rechts im Bild
  const y0 = j >= 0 ? NAH24[j] : 330 - 26 * Math.min(6, -j); const y1 = FUSS24 - JAHRE[i] * 1.5;
  void x0; void x1; return [rechts - (JAHRE.length - i) * lw, mix(y0, y1, z), lw];
};
const grund324 = (ctx) => standbild(ctx, 's3 324', (c) => {
  flaeche(c, 's3 324 himmel', 0, 0, W, 860, (x, y) => 0.14 + 0.84 * fall(x, y, 1500, 700, 1300, 0.75, 1.3), [[0, '#4a2047'], [0.3, '#8f4046'], [0.6, '#dc7f52'], [1, '#ffd795']]);
  for (const [n, y, m, ton] of [[15, 760, 26, '#a1504a'], [11, 850, 34, '#7e3c46']]) for (let k = 0; k < n; k++) front(c, (u, v) => [-40 + k * m * 5 + u * m, y - v * m], { H: 8.4 * (0.9 + 0.2 * Math.abs(Math.sin(k * 2.4 + n))), ton: [ton, '#ffae70', '#54263f', '#5c2b42'], hell: 0.5, fugen: 0, fein: 1, tuer: false });
});
function balken24(ctx, i, z, licht) {
  const [x, y, w] = stufe24(i, z); if (x + w < -20 || x > W + 20) return; const h = FUSS24 - y;
  if (w > 90) {
    const l = clamp(licht); form(ctx, rect(x, y, w + 1, h), '#d3b0a8', sh(x, y, x + w * 0.9, y + 300, '#fff6e4', 0.35 + 0.6 * l), sh(x + w, 0, x + w * 0.5, 0, '#8d5f6e', 0.5), sh(0, FUSS24, 0, y + h * 0.45, '#8d5f6e', 0.45));
    const random = prng(i); for (let k = 0; k < 2; k++) { const [vx, vy] = [x + w * (0.15 + 0.5 * random()), y + 60 + h * 0.5 * random()]; strich(ctx, spline([[vx, vy], [vx + w * 0.16, vy + 26], [vx + w * 0.3, vy + 70]], 8), 'rgba(78,54,88,.25)', 4); }
    form(ctx, rect(x - 10 * (w / 360), y - 8, w + 11, 30), mixHex('#d9b9b2', '#fffaf0', Math.round(l * 8) / 8)); form(ctx, rect(x, y + 22, w, 8), 'rgba(78,54,88,.45)');
  } else {
    const letzte = i === JAHRE.length - 1; form(ctx, rect(x + 1.5, y, w - 3, h), letzte ? GOLDENE.hell : M.grund, sh(x, y, x + w, y + 200, letzte ? '#ffffff' : M.licht, 0.8), sh(0, FUSS24, 0, y + h * 0.2, letzte ? '#ffcf86' : '#7a5672', 0.75)); form(ctx, rect(x, y - 4, w, 9), M.licht);
  }
}
const SITZEN = [[1, 0.5, 3], [2, 0.32, 8], [2, 0.7, 5], [3, 0.24, 1], [3, 0.52, 12], [3, 0.8, 9], [4, 0.18, 6], [4, 0.4, 14], [4, 0.62, 2], [4, 0.84, 10]];
function h324(ctx, t, s) {
  grund324(ctx);
  const z = q4(lin(s.r('3.25') - 0.1, s.w('twenty', 0) + 1.35, t)); const lauf = lin(s.r('3.24') + 0.1, s.w('down') + 0.35, t) * 6.4;
  if (z > 0.3) halo(ctx, stufe24(48, z)[0] + 20, FUSS24 - 190, 420, '#ffe0a0', 0.9 * lin(0.3, 1, z));
  if (z >= 1) ctx.drawImage(art('s3 324 alle', W, H, (c) => JAHRE.forEach((_, i) => balken24(c, i, 1, 9))), 0, 0); else for (let i = 0; i < JAHRE.length; i++) balken24(ctx, i, z, lauf - (i - 44));
  flaeche(ctx, 's3 324 weg', 0, FUSS24, W, H - FUSS24, (x, y) => 0.16 + 0.76 * fall(x, y, 1700, 850, 1100, 0.4), [[0, '#3a1836'], [0.5, '#a05a4c'], [1, '#ffcb8a']], { grain: 0.4 }); form(ctx, rect(0, FUSS24, W, 7), '#4a2038');
  // auf jeder tieferen Stufe sitzen mehr Leute
  for (const [j, u, wer] of SITZEN) { const [x, y, w] = stufe24(44 + j, z); const h = 250 * (w / 360) ** 0.8; const da = at(t, s.r('3.24') + 0.28 + 0.3 * j + 0.06 * u, 0.4, xo); if (da <= 0 || w < 60) continue; const k = da; ctx.save(); ctx.beginPath(); ctx.rect(x - 60, y - h * 1.1, w + 120, h * 1.4); ctx.clip(); const px = x + w * u; form(ctx, (c) => c.ellipse(px + 16, y + 3, h * 0.24, 7, 0, 0, 7), rgba(SCHATTEN, 0.35)); atmet(ctx, `324 ${j} ${wer}`, px, y + h * 0.262 + (1 - k) * h, h, t, (c, fx, fy) => personF(c, fx, fy, h, { ...crowd(wer), look: { ...crowd(wer).look, coat: [['#6a4a7c', '#ffd9a0', '#34204c'], ['#46607e', '#ffdba0', '#232c50'], ['#5c6678', '#ffe0a0', '#2c3044'], ['#a5623a', '#ffdca0', '#55283a']][(j + Math.round(u * 9)) % 4] }, sit: 1, l: 1, r: 0.5, shade: 0.6, turn: 0.6 * Math.sin(wer), arms: wer % 3 ? 'down' : 'pocket' })); ctx.restore(); }
  // Titel über den tiefen Stufen
  const weg = 1 - lin(0.05, 0.3, z);
  if (weg > 0) { blass(ctx, weg, (c) => { words(c, t, wort(s, 'west', 'baltimore', s.a).map((o) => ({ ...o, w: o.w.toUpperCase() })), 830, 176, { size: 112, weight: 700, sp: 3, color: '#fff1d8' });
    const e = at(t, s.w('shootings') - 0.05, 0.4, s2); if (e > 0) drin(c, rect(800, 200, 1100, 70), (d) => type(d, 'SHOOTINGS AND KILLINGS', 834, 250 + 60 * (1 - e), { size: 44, font: 'sans', weight: 700, sp: 5, color: '#ffe2b4' }));
    const p = q4(lin(s.w('down') - 0.15, s.w('down') + 0.45, t)); if (p > 0) { const [x, y] = [1770, 20 + 230 * p]; drin(c, rect(1700, 90, 140, 300), (d) => form(d, [[x - 15, 90], [x + 15, 90], [x + 15, y], [x + 46, y], [x, y + 62], [x - 46, y], [x - 15, y]], '#fff1d8')); } }); }
  if (z > 0.7) {
    const a = lin(0.7, 1, z); const txt = wort(s, 'fewest', 'years', s.r('3.25')); void txt;
    const e1 = at(t, s.w('fewest') - 0.1, 0.45, s2); const e2 = at(t, s.w('almost') - 0.1, 0.45, s2);
    if (e1 > 0) drin(ctx, rect(0, 40, W, 116), (c) => type(c, 'FEWEST MURDERS', 84, 134 + 110 * (1 - e1), { size: 108, weight: 700, sp: 3, color: '#fff1d8' })); if (e2 > 0) drin(ctx, rect(0, 160, W, 100), (c) => type(c, 'IN ALMOST 50 YEARS', 84, 236 + 90 * (1 - e2), { size: 80, weight: 700, sp: 3, color: '#fff1d8' }));
    type(ctx, 'BALTIMORE', 1836, 100, { size: 40, font: 'sans', weight: 800, sp: 8, align: 'right', color: '#ffe2b4', a });
    type(ctx, '2025', 1846, 882, { size: 52, font: 'sans', weight: 800, sp: 1, align: 'right', color: '#ffffff', a: at(t, s.w('twenty') + 0.55, 0.4, s2) * a }); type(ctx, '1977', 88, 878, { size: 32, font: 'sans', weight: 700, sp: 2, color: '#ffe2b4', a });
  }
}
// 3.23 ⇒ 3.24: deine Blase geht auf und gibt die Straße frei
const nach324 = { k: 'fn', lead: 0.5, dur: 1.05, fn(ctx, u, before, after, t) { hineinFoto(ctx, u, before, after, { von: rrPts(BLASE23[0] - 190, BLASE23[1] - 95, 380, 190, 57, 90), nach: [1000, 200, 1500], rein: 0.3, auf: [0.05, 0.8], rand: '#ffe2a0' }); void t; } };

// ══ 3.26 · der Pegel einer langen Küste, seit gezählt wird ══
const RATE = [5.1, 4.8, 4.6, 4.6, 4.9, 5.1, 5.6, 6.2, 6.9, 7.3, 7.9, 8.6, 9.0, 9.4, 9.8, 9.6, 8.7, 8.8, 9.0, 9.8, 10.2, 9.8, 9.1, 8.3, 7.9, 8.0, 8.6, 8.3, 8.4, 8.7, 9.4, 9.8, 9.3, 9.5, 9.0, 8.2, 7.4, 6.8, 6.3, 5.7, 5.5, 5.6, 5.6, 5.7, 5.5, 5.6, 5.7, 5.6, 5.4, 5.0, 4.8, 4.7, 4.7, 4.5, 4.4, 4.9, 5.4, 5.3, 5.0, 5.0, 6.8, 6.8, 6.3, 5.7, 5.0, 4.2, 3.5]; // je 100.000, 1960 bis 2019 FBI (disastercenter.com/crime/uscrime.htm), 2020 bis 2024 FBI gerundet, 2025 rund 4,2 und 2026 rund 3,5 nach Prognose Jeff Asher (jasher.substack.com, Dezember 2026), geprüft 30.12.2026
const X26 = (i) => 40 + i * (1580 / 66); const Y26 = (r) => 800 - (r - 3.2) * 74;
const linie26 = () => memo('s3 linie26', () => spline(RATE.map((r, i) => [X26(i), Y26(r)]), 264));
const ort326 = (ctx) => standbild(ctx, 's3 326', (c) => {
  flaeche(c, 's3 326 himmel', 0, 0, W, 900, (x, y) => 0.14 + 0.86 * fall(x, y, 1690, 640, 560, 0.62, 1.4), [[0, '#6d3350'], [0.35, '#c06048'], [0.7, '#f5a761'], [1, '#ffe8b8']]);
  halo(c, 1690, 560, 420, '#ffe2a0', 0.7); form(c, (q) => q.arc(1690, 540, 58, 0, 7), '#fff6d8');
  // nasser Sand: so hoch stand das Wasser einmal
  flaeche(c, 's3 326 sand', 0, 250, W, 830, (x, y) => 0.3 + 0.45 * lin(250, 1000, y) + 0.3 * lin(700, 1800, x), [[0, '#9a5a50'], [0.5, '#dca274'], [1, '#ffe3b4']], { grain: 0.45 });
});
function kueste(ctx, t, u) { // Himmel bis zur Kante der Düne, davor das Wasser
  const pts = linie26(); const n = Math.max(2, Math.ceil(pts.length * u));
  const wasser = pts.slice(0, n); const [ex, ey] = wasser.at(-1);
  drin(ctx, [[-20, H + 20], [-20, wasser[0][1]], ...wasser, [ex + 16, ey + 40], [ex + 40, H + 20]], (c) => {
    c.drawImage(memo('s3 326 wasser', () => { const [pic, d] = canvas(W, H); flaeche(d, 's3 326 wasser', 0, 0, W, H, (x, y) => 0.86 - 0.8 * lin(200, 900, y) + 0.22 * lin(500, 1650, x), [[0, '#2a1a48'], [0.4, '#5a3a6a'], [0.75, '#c0756a'], [1, '#ffd29a']], { grain: 0.35 }); return freeze(pic); }), 0, 0);
    for (let k = 0; k < 9; k++) strich(c, wasser.filter((_, i) => i % 3 === 0).map(([x, y], i) => [x, y + 34 + k * 46 + 6 * Math.sin(i * 0.7 + t * 1.5 + k)]), `rgba(255,226,180,${0.3 - k * 0.028})`, 4);
  });
  strich(ctx, wasser.map(([x, y], i) => [x, y + 3 * Math.sin(i * 0.5 + t * 2)]), '#fff6e2', 13); strich(ctx, wasser.map(([x, y], i) => [x, y + 13 + 3 * Math.sin(i * 0.5 + t * 2)]), 'rgba(255,205,150,.7)', 6);
  return [ex, ey];
}
function h326(ctx, t, s) {
  ort326(ctx);
  // der Himmel über der alten Flutlinie
  drin(ctx, [[-20, -20], [W + 20, -20], [W + 20, 742], [1600, 722], ...linie26().toReversed().map(([x, y]) => [x, y - 26 - 16 * Math.sin(x * 0.011)]), [-20, 640]], (c) => c.drawImage(memo('s3 326 oben', () => { const [pic, d] = canvas(W, H); flaeche(d, 's3 326 himmel', 0, 0, W, 900, () => 0, [[0, '#6d3350'], [1, '#ffe8b8']]); halo(d, 1690, 560, 420, '#ffe2a0', 0.7); form(d, (q) => q.arc(1690, 540, 58, 0, 7), '#fff6d8'); return freeze(pic); }), 0, 0));
  const u = mix(0.12, 1, s2(lin(s.r('3.26') - 0.4, s.w('looks') + 0.45, t)));
  const [ex, ey] = kueste(ctx, t, u);
  const typo = (text, x, y, size, when, o = {}) => { const e = at(t, when - 0.1, 0.45, s2); if (e > 0) drin(ctx, rect(0, y - size, W, size * 1.25), (c) => type(c, text, x, y + size * 1.1 * (1 - e), { size, weight: 700, sp: 2, color: '#fff3dc', ...o })); };
  typo('U.S. MURDER RATE', 78, 118, 64, s.w('whole')); typo('FBI RECORDS', 80, 172, 34, s.w('whole') + 0.25, { font: 'sans', weight: 700, sp: 6, color: '#ffe0ae' });
  typo('LOOKS SET FOR', 1842, 260, 60, s.w('looks'), { align: 'right' }); typo('THE LOWEST', 1842, 356, 104, s.w('lowest'), { align: 'right' }); typo('EVER RECORDED', 1842, 440, 76, s.w('recorded') - 0.5, { align: 'right' });
  const p = at(t, s.w('looks') + 0.3, 0.45, (x) => bk(x, 1.6)); if (p > 0) { strich(ctx, [[ex + 6, ey - 8], [ex + 6, ey - 90 * p]], '#4a2142', 8); form(ctx, [[ex + 6, ey - 90 * p], [ex + 6 + 172 * p, ey - 84 * p], [ex + 6 + 150 * p, ey - 56 * p], [ex + 6 + 172 * p, ey - 28 * p], [ex + 6, ey - 26 * p]], '#a34c3c', sh(ex, ey - 90, ex + 120, ey - 30, '#f0935c', 0.8)); if (p > 0.8) type(ctx, '2026', ex + 78, ey - 44, { size: 42, font: 'sans', weight: 800, align: 'center', color: '#fff3dc' }); }
}
// 3.25 ⇒ 3.26: hinunter zur letzten Stufe, ihr heller Stein ist der Sand
const nach326 = { k: 'fn', lead: 0.5, dur: 1.15, fn(ctx, u, before, after) { const [x, y, w] = stufe24(48, 1); hineinFoto(ctx, u, before, after, { von: rect(x + 1.5, y, w - 3, FUSS24 - y).flatMap(([px, py], i, all) => { const [nx, ny] = all[(i + 1) % 4]; return [0, 0.25, 0.5, 0.75].map((v) => [mix(px, nx, v), mix(py, ny, v)]); }), nach: [1760, 700, 330], rein: 0.12, auf: [0.02, 0.82], rand: '#fff3dc' }); } };

// ══ 3.27 · am trockenen Strand: fast die Hälfte trägt eine Schwimmweste, die Welle ist nur auf den Telefonen ══
const strand27 = (ctx) => standbild(ctx, 's3 327', (c) => {
  flaeche(c, 's3 327 himmel', 0, 0, W, 520, (x, y) => 0.14 + 0.86 * fall(x, y, 330, 470, 640, 0.45, 1.4), [[0, '#6d3350'], [0.35, '#c06048'], [0.7, '#f5a761'], [1, '#ffe8b8']]);
  form(c, (q) => q.arc(330, 430, 60, 0, 7), '#fff6d8');
  flaeche(c, 's3 327 meer', 0, 500, W, 80, (x) => 0.25 + 0.75 * fall(x, 0, 330, 0, 620), [[0, '#5a3a6a'], [0.6, '#d08a72'], [1, '#ffe0a8']]); for (let k = 0; k < 24; k++) strich(c, [[60 + 80 * k, 512 + (k * 17) % 58], [110 + 80 * k + (k * 29) % 60, 512 + (k * 17) % 58]], 'rgba(255,240,210,.45)', 3);
  flaeche(c, 's3 327 sand', 0, 566, W, 514, (x, y) => 0.3 + 0.68 * fall(x, y, 480, 640, 1300, 0.45), [[0, '#8d5150'], [0.45, '#d79a6e'], [1, '#ffe6b8']], { grain: 0.5 }); strich(c, spline([[-20, 574], [500, 584], [1000, 570], [1940, 588]], 20), '#fff6e2', 9);
  for (let k = 0; k < 7; k++) strich(c, spline([[-20, 640 + k * 52], [600, 632 + k * 56], [1300, 648 + k * 50], [1940, 636 + k * 56]], 20), 'rgba(120,64,64,.16)', 5);
});
const REIHE27 = [[90, 1, 2], [216, 0, 5], [340, 0, 9], [462, 1, 12], [590, 0, 1], [712, 1, 6], [838, 0, 14], [960, 0.55, 8], [1086, 0, 3], [1204, 1, 10]];
const weste = (c, an) => { for (const v of [-1, 1]) { if (v > 0 && an < 1) { c.save(); c.translate(120, -560); c.rotate(0.5); c.translate(-60, 560); } form(c, (q) => blob(q, [[v * 24, -770, 1], [v * 92, -776], [v * 124, -640], [v * 122, -470], [v * 20, -462, 1]]), '#fff0d2', sh(-140, -760, v * 50, -600, '#ffffff', 0.9), sh(140, -460, v * 60, -600, '#c79a90', 0.7)); form(c, [[v * 20, -640], [v * 122, -640], [v * 122, -610], [v * 20, -610]], '#c9713f'); form(c, [[v * 20, -540], [v * 122, -540], [v * 122, -510], [v * 20, -510]], '#c9713f'); if (v > 0 && an < 1) c.restore(); } };
const TEL27 = [1560, 470]; // Mitte des großen Telefons
const welle27 = (c, t) => { // 380 × 800, Ursprung in der Mitte
  c.drawImage(art('s3 327 schirm', 380, 800, (d) => { flaeche(d, 's3 327 schirm', 0, 0, 380, 800, (x, y) => 0.9 - 0.7 * (y / 800), [[0, '#2a1a48'], [0.5, '#8a4a68'], [1, '#e89a6a']]); }), -190, -400);
  const h = 12 * Math.sin(t * 1.6);
  form(c, (q) => { q.moveTo(-200, 410); q.lineTo(-200, 60 + h); q.bezierCurveTo(-120, 40, -90, -120, -20, -230 + h); q.bezierCurveTo(50, -320 + h, 160, -300 + h, 178, -190); q.bezierCurveTo(120, -230, 60, -190, 70, -110); q.bezierCurveTo(80, 30, 140, 120, 210, 150); q.lineTo(210, 410); q.closePath(); }, '#3a2766', sh(-150, -100, 60, 120, '#b5689a', 0.9), sh(60, 420, 20, 80, '#1a0f36', 0.9));
  for (const [k, w] of [[0, 20], [1, 12], [2, 8]]) strich(c, spline([[-150 + k * 40, 70 + k * 40 + h], [-90 + k * 38, -40 + k * 36], [-14 + k * 26, -190 + k * 44 + h]], 12), `rgba(255,226,200,${0.75 - k * 0.2})`, w);
  form(c, (q) => { for (const [x, y, r] of [[-20, -236, 30], [22, -272, 34], [74, -290, 38], [128, -274, 34], [168, -232, 30], [176, -186, 22]]) { q.moveTo(x + r, y + h); q.arc(x, y + h, r, 0, 7); } }, '#fff3e2', sh(-40, -330, 90, -230, '#ffffff', 0.9), sh(200, -160, 90, -250, '#c79ab0', 0.7));
};
function h327(ctx, t, s) {
  strand27(ctx);
  REIHE27.forEach(([x, an, i], k) => {
    const [y, h] = [742 + 14 * ((k * 3) % 4), 410 + 10 * ((k * 3) % 4)]; const wann = s.w('almost') - 0.1 + 0.13 * k; const e = an ? at(t, wann, 0.4, (v) => bk(v, 1.3)) : 0;
    wurfFest(ctx, 'steht', x, y, h, [330, 40], (c) => personF(c, 0, 0, 1000, { look: flach }), 0.36);
    const o = { ...crowd(i), l: 1, r: 0.25, shade: 0.7, turn: an ? 0.1 : -0.8 * Math.abs(Math.sin(i)), nod: an ? -0.6 : 0.2 };
    atmet(ctx, `327 ${i}`, x, y, h, t, (c, fx, fy) => personF(c, fx, fy, h, { ...o, arms: an ? 'none' : i % 2 ? 'pocket' : 'down' }));
    if (!an) return;
    scaled(ctx, x, y, h / 1000, (c) => { c.save(); c.translate(0, -620); c.scale(Math.max(0.01, e), Math.max(0.01, e)); c.translate(0, 620); if (e > 0.02) weste(c, an); c.restore(); });
    atmet(ctx, `327 arme ${i}`, x, y, h, t, (d, fx, fy) => scaled(d, fx, fy, h / 1000, (c) => { const L = o.look; arm(c, L, [-96, -760], [-150, -610], [-134, -470], { dreh: Math.PI / 2, seite: -1 }); arm(c, L, [96, -760], [168, -618], [64, -664], { dreh: Math.PI + 0.6, seite: 1 }); form(c, (q) => q.roundRect(4, -760, 74, 128, 12), '#1b1236', sh(0, -760, 60, -660, '#e89a6a', 0.7)); }));
  });
  if (traeger !== 'telefon') handMitTelefon(ctx, ...TEL27, 820, (c) => welle27(c, t), { winkel: 0 });
  const w = wort(s, 'almost', 'americans', s.a); void w;
  const typo = (text, x, y, size, when) => { const e = at(t, when - 0.1, 0.45, s2); if (e > 0) drin(ctx, rect(0, y - size, W, size * 1.25), (c) => type(c, text, x, y + size * 1.1 * (1 - e), { size, weight: 700, sp: 2, color: '#fff3dc' })); };
  typo('ALMOST HALF THINK', 80, 150, 100, s.w('almost')); typo('CRIME WENT UP', 80, 254, 100, s.w('crime') - 0.25);
}
// 3.26 ⇒ 3.27: die Kamera fährt den trockenen Strand entlang
const nach327 = wird('', (ctx, u, A, B) => { const q = q4(u); legt(ctx, A, [0, 0], [-W * q, 0]); legt(ctx, B, [0, 0], [W * (1 - q), 0]); }, { lead: 0.5, dur: 1.0 });

// ══ 3.28 · Schulhof: die Zeit bleibt stehen, bevor etwas passiert ══
const TEEN1 = { look: dress(['#5a5590', '#ffd69a', '#2b2352'], 'tan', { hair: '#2b1b1c', jaw: 0.94 }), hair: 'curl' };
const TEEN2 = { look: dress(['#4f6f64', '#ffe0a4', '#24393f'], 'light', { hair: '#4a2c20', jaw: 0.94 }), hair: 'short' };
const FAUST = [690, 446];
const hof28 = (ctx) => standbild(ctx, 's3 328', (c) => {
  flaeche(c, 's3 328 himmel', 0, 0, W, 660, (x, y) => 0.12 + 0.86 * fall(x, y, 1260, 640, 1100, 0.75, 1.3), [[0, '#5b2850'], [0.35, '#b0503f'], [0.7, '#f2a05e'], [1, '#ffe6b0']]);
  // Schule: langer Ziegelbau
  form(c, rect(1010, 190, 950, 470), '#96504a', sh(1000, 300, 1700, 500, '#ffc07c', 0.75), sh(0, 670, 0, 420, '#4d2242', 0.7)); fugen(c, 1010, 190, 950, 470, 58, 24, 'rgba(66,26,48,.2)', 3); form(c, rect(990, 172, 970, 26), M.grund, sh(990, 0, 1600, 0, M.licht, 0.8));
  for (let r0 = 0; r0 < 2; r0++) for (let k = 0; k < 5; k++) { const [x, y] = [1060 + k * 180, 246 + r0 * 196]; form(c, rect(x, y, 122, 126), '#3a2048', sh(x, y, x + 90, y + 120, '#ffcf86', (k + r0) % 3 ? 0.35 : 0.9)); form(c, rect(x + 57, y, 8, 126), M.grund); form(c, rect(x, y + 60, 122, 7), M.grund); form(c, rect(x - 8, y + 126, 138, 13), M.hell); }
  // Zaun
  c.save(); c.strokeStyle = 'rgba(66,26,48,.34)'; c.lineWidth = 3; c.beginPath(); for (let x = -400; x < 1500; x += 34) { c.moveTo(x, 300); c.lineTo(x + 360, 660); c.moveTo(x + 360, 300); c.lineTo(x, 660); } c.save(); c.beginPath(); c.restore(); c.stroke(); c.restore(); for (const x of [40, 390, 740]) form(c, rect(x, 280, 14, 384), '#5a2c44', sh(x, 0, x + 12, 0, '#f0a066', 0.7)); form(c, rect(-10, 292, 1020, 11), '#5a2c44', sh(0, 288, 0, 304, '#f0a066', 0.7));
  baum(c, 250, 664, 560, 1);
  flaeche(c, 's3 328 hof', 0, 658, W, 430, (x, y) => 0.14 + 0.8 * fall(x, y, 1240, 700, 1000, 0.4), [[0, '#3a1836'], [0.45, '#96504a'], [1, '#ffcb8a']], { grain: 0.45 });
  for (const [a, b] of [[[300, 720], [1920, 720]], [[1500, 660], [1920, 860]]]) strich(c, [a, b], 'rgba(255,240,210,.5)', 9); strich(c, ellipse(1280, 900, 420, 90), 'rgba(255,240,210,.45)', 9);
});
const LAUB = [[420, 170, 34, 0.4, 0], [610, 262, 26, 2.1, 1], [960, 130, 30, 1.2, 2], [1040, 590, 24, 0.2, 0], [330, 420, 28, 2.8, 1], [900, 640, 32, 1.7, 0], [1440, 610, 26, 0.9, 2], [1700, 520, 30, 2.4, 1], [180, 610, 24, 1.1, 2]];
const laub = (ctx, x, y, r, w, i) => scaled(ctx, x, y, r / 30, (c) => { form(c, (q) => blob(q, [[-34, 0, 1], [-10, -17], [16, -14], [36, 0, 1], [14, 15], [-12, 16]]), ['#d9823c', '#b85a38', '#e8b04e'][i], sh(-20, -24, 6, 6, '#ffe2a0', 0.8)); strich(c, [[-44, 4], [30, 0]], '#5e2a30', 3); }, w);
const pfeife = (ctx, x, y, b, w = 0) => scaled(ctx, x, y, b / 1000, (c) => {
  c.strokeStyle = '#a34c3c'; c.lineWidth = 34; c.beginPath(); c.moveTo(-330, -60); c.bezierCurveTo(-640, -420, -300, -760, 40, -640); c.stroke();
  form(c, (q) => { q.moveTo(-60, -230); q.lineTo(520, -230); q.lineTo(520, -40); q.lineTo(200, -20); q.arc(-60, 50, 280, -0.25, 4.71); q.closePath(); }, GOLDENE.grund, sh(-300, -300, 160, 100, GOLDENE.licht, 0.95), sh(300, 360, -20, 40, GOLDENE.dunkel, 0.85));
  form(c, rect(120, -230, 120, 96), '#5f2f1a'); form(c, (q) => q.arc(-60, 50, 112, 0, 7), GOLDENE.dunkel, sh(60, 160, -60, 30, GOLDENE.hell, 0.8)); form(c, (q) => q.arc(-330, -70, 46, 0, 7), GOLDENE.hell); form(c, (q) => q.arc(-330, -70, 20, 0, 7), '#5f2f1a');
}, w);
const faust28 = (ctx, u, t, [x, y] = FAUST, size = 560) => hand(ctx, x, y, size, { pose: mixPose(POSE.fist, POSE.open, u), side: 'right', yaw: 180, pitch: 0, roll: 74, look: TEEN1.look, elbow: [x - 640, y + 520], l: 0.35, r: 1, top: 0.4, t: null });
/** Dunkles Schild hinter dem Namen einer Scheibe, damit er vor Fenstern und hellem Stein steht */
const namensschild = (ctx, name, x, y, size, a, mitte) => { const [big, small] = kiName(name); const b = Math.max(widthOf(ctx, big, { size, font: 'sans', weight: 700, sp: size * 0.2 }), small ? widthOf(ctx, small, { size: Math.max(26, size * 0.52), font: 'sans', weight: 600, sp: size * 0.16 }) : 0) + size * 0.9; blass(ctx, a, (c) => form(c, (q) => q.roundRect(mitte ? x - b / 2 : x - size * 0.45, y - size * 1.08, b, size * (small ? 2.3 : 1.45), 18), '#2f1440')); };
function h328(ctx, t, s) {
  hof28(ctx);
  const halt = s2(lin(s.w('teach') - 0.2, s.w('teach') + 0.2, t)); void halt;
  for (const [x, y, r, w, i] of LAUB) laub(ctx, x, y, r, w, i);
  // der andere, weiter hinten, Hände unten
  wurfFest(ctx, 'steht', 1280, 900, 640, [-250, 90], (c) => personF(c, 0, 0, 1000, { look: flach }), 0.42);
  const auf = q4(lin(s.w('first') - 0.35, s.w('first') + 0.45, t));
  personF(ctx, 1280, 900, 640, { ...TEEN2, t: 0, arms: 'down', turn: -0.55, nod: mix(-0.25, 0.1, auf), l: 0.6, r: 1, shade: 0.7 });
  // die Gemini-Scheibe tauscht die Drohne gegen eine Trillerpfeife
  const redet = at(t, s.w('now', 0), 0.3, s2) * (1 - at(t, s.w('first'), 0.4, s2)); const [gx, gy] = [1640, 214];
  const tausch = lin(s.w('wait') - 0.25, s.w('wait') + 0.45, t);
  const da = at(t, s.w('gemini') - 0.3, 0.5, (x) => bk(x, 1.2));
  if (da > 0) namensschild(ctx, 'gemini', gx, gy + 128 + 44 * 1.55, 44, clamp(da), true);
  if (da > 0) ki(ctx, 'gemini', gx, gy + 3 * Math.sin(t), 128 * da, { t, spricht: 0.7 * redet, tuch: 1, name: 'unten', schrift: 44, an: da });
  const [dx, dy] = [1436, 168]; const flug = at(t, s.w('drones') - 0.35, 0.5, xo);
  if (flug > 0 && tausch < 0.5) drohne(ctx, dx + 70 * (1 - flug) + 10 * Math.sin(t * 1.3), dy + 6 * Math.sin(t * 2.2), 230 * flug * Math.cos(Math.PI * tausch), { t, kipp: 0.05 * Math.sin(t * 1.4) + 1.4 * tausch, lack: ['#5c3a5c', '#ffd9a4', '#2a1238'] });
  if (tausch >= 0.5) { const k = bk(lin(0.5, 1, tausch), 1.8); const pf = s.w('wait') + 0.5; const w = ring(t - pf, 5, 5) * 0.22; pfeife(ctx, dx, dy + 20, 176 * k, -0.18 + w); const schall = lin(pf, pf + 0.9, t); if (schall > 0 && schall < 1) for (const d of [0, 0.22]) { const v = clamp(schall - d); if (v > 0) blass(ctx, 0.8 * (1 - v), (c) => { c.strokeStyle = '#fff1d0'; c.lineWidth = 7; c.beginPath(); c.arc(dx, dy, 120 + 260 * v, 2.2, 4.1); c.stroke(); }); } }
  // vorn: seine Schulter und die Faust
  ctx.drawImage(art('s3 328 schulter', 420, H, (c) => personF(c, 40, 1330, 1180, { ...TEEN1, back: 1, t: 0, arms: 'none', l: 0.2, r: 1, shade: 0.8, away: 0.7, turn: 0.6 }), 1), 0, 0);
  if (traeger !== 'hand') faust28(ctx, auf, t);
  const e = at(t, s.w('wait') - 0.05, 0.45, s2); if (e > 0) drin(ctx, rect(0, 40, W, 116), (c) => type(c, 'WAIT A MOMENT', 430, 134 + 116 * (1 - e), { size: 96, weight: 700, sp: 2, color: '#fff6e2' }));
}
// 3.27 ⇒ 3.28: in das Telefon hinein, die Welle steht still und ist ein Arm in der Luft
const nach328 = { k: 'fn', lead: 0.2, dur: 1.05, fn(ctx, u, before, after) { const k = 820 / 860; hineinFoto(ctx, u, before, after, { von: rrPts(TEL27[0] - 178 * k, TEL27[1] - 392 * k, 356 * k, 784 * k, 40, 90), nach: [1330, 540, 700], rein: 0.18, auf: [0.05, 0.78], rand: '#ffe2c0' }); } };

// ══ 3.29, 3.30 · drei hohe Schiefertafeln, drei Scheiben mit verbundenen Augen ══
const TAFEL = [[52, 'claude'], [682, 'chatgpt'], [1312, 'gemini']]; const TW = 556; const TU = 640; // Unterkante, daran hängt Station 4
const ZEILEN = ['THEFT', 'ROBBERY', 'CAR THEFT', 'MURDER', 'AT HOME', 'RAPE'];
const wand330 = (ctx) => standbild(ctx, 's3 330 wand', (c) => {
  flaeche(c, 's3 330 wand', 0, 0, W, H, (x, y) => 0.1 + 0.85 * fall(x, y, 300, 760, 1350, 0.7), [[0, '#331634'], [0.35, '#7a3a40'], [0.7, '#cf7f50'], [1, '#ffd094']]);
  fugen(c, 0, 0, W, H, 96, 38, 'rgba(66,26,48,.2)', 4);
  form(c, [[-20, 420], [W + 20, -260], [W + 20, 20], [-20, 760]], 'rgba(255,214,150,.13)');
  form(c, rect(0, 912, W, 170), '#5c2b38', sh(100, 900, 900, 1080, '#e08a52', 0.7)); form(c, rect(0, 906, W, 14), M.hell, sh(W, 0, 700, 0, '#8d5a6a', 0.7));
});
const tafel = () => art('s3 330 tafel', TW + 60, TU + 60, (c) => {
  form(c, rect(26, 30, TW + 8, TU), 'rgba(34,12,38,.45)');
  form(c, rect(10, -10, TW, TU + 10), '#8a4f38', sh(0, 200, 300, 400, '#ffc07c', 0.85), sh(TW + 20, TU, TW * 0.5, 300, '#4d2236', 0.75));
  flaeche(c, 's3 330 schiefer', 34, 20, TW - 48, TU - 44, (x, y) => 0.3 + 0.5 * fall(x, y, 60, 560, 620, 1) + 0.12 * Math.sin(x * 0.011 + y * 0.006), [[0, '#1c1530'], [0.5, '#332748'], [1, '#5a4560']], { grain: 0.35 });
  for (const [x, y, w] of [[90, 120, 330], [180, 380, 280], [70, 520, 380]]) form(c, (q) => q.ellipse(x + w / 2, y, w / 2, 34, -0.08, 0, 7), 'rgba(255,240,220,.035)');
});
const YZ = (i) => 208 + i * 73;
/** Tuch vor den Augen einer Scheibe */
const augentuch = (ctx, x, y, r, t) => { form(ctx, (c) => blob(c, [[x - r * 1.02, y - r * 0.3, 1], [x, y - r * 0.2], [x + r * 1.02, y - r * 0.34, 1], [x + r * 1.04, y + r * 0.12, 1], [x, y + r * 0.27], [x - r * 1.03, y + r * 0.16, 1]]), GOLDENE.grund, sh(x - r, y - r * 0.4, x + r * 0.3, y + r * 0.1, GOLDENE.licht, 0.85), sh(x + r, y + r * 0.4, x, y, GOLDENE.dunkel, 0.7)); strich(ctx, spline([[x - r * 0.96, y - r * 0.06], [x, y + r * 0.05], [x + r * 0.98, y - r * 0.1]], 16), rgba(GOLDENE.dunkel, 0.6), 4); for (const [w, l] of [[0.5, 0.62], [0.95, 0.5]]) { const wippe = 0.07 * Math.sin(t * 2.1 + w * 4); const [cx, sy] = [Math.cos(w + wippe), Math.sin(w + wippe)]; form(ctx, [[x + r * 1.0, y - r * 0.2], [x + r * (1.0 + l * cx) + 8, y + r * (l * sy - 0.24)], [x + r * (1.0 + l * cx) - 8, y + r * (l * sy + 0.1)], [x + r * 0.98, y + r * 0.06]], GOLDENE.grund, sh(x + r, y - r * 0.2, x + r * 1.5, y + r * 0.3, GOLDENE.hell, 0.7)); } form(ctx, (c) => c.arc(x + r * 1.0, y - r * 0.08, r * 0.15, 0, 7), GOLDENE.hell, sh(x + r * 1.15, y + r * 0.1, x + r, y - r * 0.1, GOLDENE.dunkel, 0.8)); };
const stumpf = (ctx, x, y, w = -0.7, k = 1) => scaled(ctx, x, y, k, (c) => { form(c, (q) => q.roundRect(-7, -58, 14, 60, 5), '#fff8ea', sh(-9, 0, 5, 0, '#ffffff', 0.8), sh(10, 0, 0, 0, '#c9a99c', 0.7)); }, w);
function h329(ctx, t, s, nurWand = false) {
  wand330(ctx);
  const start = s.w('how much') - 0.35; const ende = s.w('years') + 1.45;
  TAFEL.forEach(([x, who], j) => {
    const steigt = traeger === 'tafeln' ? 1 : 1; void steigt;
    ctx.drawImage(tafel(), x - 10, 0);
    const an = lin(s.r('3.29') + 0.15 + 0.12 * j, s.r('3.29') + 1.5 + 0.12 * j, t);
    const text = 'LEFT AFTER 10 YEARS'; const kr = (txt, size) => kreide(txt, size, { font: 'sans', weight: 700, sp: 2 });
    let stift = [x + 70, 92]; let schreibt = 0;
    const setzt = (txt, size, px, py, u) => { const pic = kr(txt, size); if (u > 0) drin(ctx, rect(px - 10, py - size * 1.1, 10 + pic.w * u, size * 1.5), (c) => c.drawImage(pic.picture, px - size * 0.15, py - size * 0.92)); return px + pic.w * u; };
    const zu = ([px, py], u) => { stift = [mix(stift[0], px, s2(u)), mix(stift[1], py, s2(u))]; };
    const e0 = setzt(text, 36, x + 62, 106, an); if (an > 0) { stift = [e0, 92 + 9 * Math.sin(t * 30 + j) * (an < 1 ? 1 : 0)]; schreibt = an < 1 ? 1 : 0; } if (an >= 1) strich(ctx, [[x + 62, 130], [x + 478, 128]], 'rgba(255,240,216,.7)', 4);
    ZEILEN.forEach((z, i) => { // Wort, hinüber, Strich, zurück in die nächste Zeile
      const v = (t - start - i * 0.46 - 0.05 * j) / 0.46; const y = YZ(i); const her = i ? -0.24 : -1.3; if (v < her) return;
      zu([x + 66, y - 12], lin(her, 0, v)); if (v <= 0) return;
      const end = setzt(z, 38, x + 62, y, lin(0, 0.42, v)); if (v < 0.42) { stift = [end, y - 12 + 8 * Math.sin(t * 34 + j)]; schreibt = 1; } else { stift = [end, y - 12]; schreibt = 0; zu([x + 322, y - 2], lin(0.42, 0.54, v)); }
      const l = lin(0.54, 0.76, v); if (l > 0) { kreidezug(ctx, Array.from({ length: 16 }, (_, k) => [x + 322 + k * 10.4, y + 3 * Math.sin(k * 0.9 + i)]), 5, { u: l }); stift = [x + 322 + 156 * l, y]; schreibt = l < 1 ? 1 : 0; }
    });
    // zum Schluss setzt jede Kreide in der ersten leeren Zeile an
    const zurueck = q4(lin(ende - 0.75, ende - 0.1, t)); if (zurueck > 0) { stift = [mix(stift[0], x + 336, zurueck), mix(stift[1], YZ(0) - 8, zurueck)]; schreibt = Math.max(schreibt * (1 - zurueck), 0.4); }
    const [kx, ky] = [x + TW / 2 - 60, 762 + 4 * Math.sin(t * 1.3 + j * 2)]; const r = 92;
    ctx.save(); ctx.globalCompositeOperation = 'screen'; form(ctx, [[kx - 16, ky - r * 0.9], [kx + 16, ky - r * 0.9], [stift[0] + 14, stift[1] - 8], [stift[0] + 2, stift[1] - 8]], '#0f5f78', sh(...stift, kx, ky - r, '#6fe6ff', 0.7)); ctx.restore(); halo(ctx, stift[0] + 10, stift[1] - 26, 70, P.c1, 0.8);
    stumpf(ctx, stift[0], stift[1], 0.62, 1.15);
    for (let k = 0; k < 6; k++) { const v = ((t * 0.9 + k / 6 + j * 0.13) % 1); if (schreibt > 0.5) blass(ctx, 0.5 * (1 - v), (c) => { c.fillStyle = '#fff3df'; c.beginPath(); c.arc(stift[0] - 12 + 24 * Math.sin(k * 5), stift[1] + 6 + 70 * v * v + 10 * v, 2.6 - 1.4 * v, 0, 7); c.fill(); }); }
    form(ctx, (c) => c.ellipse(kx + 40, 912, 110, 13, 0, 0, 7), rgba(SCHATTEN, 0.4));
    namensschild(ctx, who, kx + r + 34, ky + 13, 38, 1, false);
    ki(ctx, who, kx, ky, r, { t, denkt: 0.8, name: 'rechts', schrift: 38 }); ctx.save(); ctx.translate(kx, 0); ctx.scale(-1, 1); ctx.translate(-kx, 0); augentuch(ctx, kx, ky, r, t); ctx.restore();
  });
  void nurWand;
}
// 3.28 ⇒ 3.29: die offene Hand nimmt Kreide, hinter ihr schieben sich die Tafeln hoch
const nach329 = wird('hand', (ctx, u, A, B, t) => {
  const q = q4(lin(0.06, 0.74, u));
  legt(ctx, A, [0, 0], [0, -260 * q]);
  drin(ctx, rect(0, H * (1 - q), W, H), (c) => legt(c, B, [0, 0], [0, H * (1 - q)])); if (q > 0 && q < 1) form(ctx, rect(0, H * (1 - q) - 8, W, 12), '#fff0d4');
  const greift = s2(lin(0, 0.36, u)); const weg = c3i(lin(0.6, 1, u)); const x = mix(FAUST[0], 560, s2(lin(0.1, 0.6, u))) - 260 * weg; const y = mix(FAUST[1], 420, s2(lin(0.1, 0.6, u))) + 1250 * weg;
  const o = { pose: mixPose(POSE.open, POSE.pinch, greift), side: 'right', yaw: 180, pitch: 0, roll: mix(74, 48, greift), look: TEEN1.look, elbow: [x - 640, y + 520 + 200 * greift], l: 0.35, r: 1, top: 0.4 };
  const [ix, iy] = aim([0, 0], 'index', 560, o); // die Kreide sitzt an der Fingerspitze
  if (greift > 0.3) stumpf(ctx, x - ix - 6, y - iy + 14, 0.62, 3.4 * s2(lin(0.3, 0.7, greift)));
  hand(ctx, x, y, 560, o);

}, { lead: 0.5, dur: 1.15 });

export default () => [
  { id: '3.01', draw: abend(faehrt(h301, [960, 800], 0.055), 0.4), out: nach303 },
  { id: '3.03', draw: abend(faehrt(h303, [960, 700], 0.05)), out: nach304 },
  { id: '3.04', draw: abend(faehrt(h304, [1400, 585], 0.09)), out: nach306 },
  { id: '3.06', draw: abend(faehrt(h306, [960, 640], 0.09)), out: nach307 },
  { id: '3.07', draw: abend(h307), out: nach308 },
  { id: '3.08', draw: abend(h308), out: nach309 },
  { id: '3.09', draw: abend(faehrt(h309, [960, 800], 0.045)), out: nach310 },
  { id: '3.10', draw: abend(faehrt(h310, [960, 880], 0.035)), out: nach314 },
  { id: '3.14', draw: abend(h314), out: zuClip },
  { id: '3.18', draw: abend(faehrt(h318, [960, 800], 0.07)), fromClip: vonClip, out: nach320 },
  { id: '3.20', draw: abend(faehrt(h320, [960, 800], 0.04)), out: nach322 },
  { id: '3.22', draw: abend(faehrt(h322, [960, 480], 0.05)), out: nach324 },
  { id: '3.24', draw: abend(faehrt(h324, [960, 860], 0.04)), out: nach326 },
  { id: '3.26', draw: abend(faehrt(h326, [960, 760], 0.04)), out: nach327 },
  { id: '3.27', draw: abend(faehrt(h327, [960, 640], 0.045)), out: nach328 },
  { id: '3.28', draw: abend(faehrt(h328, [960, 640], 0.05)), out: nach329 },
  { id: '3.29', draw: abend(faehrt(h329, [960, 640], 0.045)) },
];
