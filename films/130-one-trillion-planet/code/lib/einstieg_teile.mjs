// Film #130, Einstieg der zweiten Fassung (31.12.): die goldene Kugel vom Titelbild, der brennende Hang, der Pegel in Texas, die drei Teller, die Schilder auf dem Tisch.
//   kugelbild, feuerhang, pegelbild, tellerbild, schilder  zeichnen je ein Bild, alle hängen nur von t und ihren Angaben ab
import {
  art, blob, clamp, form, H, halo, layer, limb, lin, LOOK, memo, mix, mixHex, orb, osc, P, personF, plate, prng, rgba, s2, scaled, sh, trace, type, W, widthOf, bk,
} from '../../../../bausatz/index.mjs';
import { ARM, arme, kiArme, KOPF, namensschild } from './hook_figuren.mjs';
import { kiArm } from './s1b_teile.mjs';
import { aufTisch, innerhalb, kuesten, lichtschrift, RAND, tisch, voll } from './hook_teile.mjs';

const kasten = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const strich = (c, pts, farbe, dick) => { c.save(); Object.assign(c, { strokeStyle: farbe, lineWidth: dick, lineCap: 'round', lineJoin: 'round' }); c.beginPath(); trace(c, pts, false); c.stroke(); c.restore(); };
const sterne = (c, n, yBis, seed) => { const r = prng(seed); for (let i = 0; i < n; i++) { const [x, y, g] = [r() * W, r() * yBis, 1 + 2.4 * r() ** 3]; c.fillStyle = rgba('#e8ecff', 0.25 + 0.6 * r()); c.beginPath(); c.arc(x, y, g, 0, 7); c.fill(); } };

// ════ H.01 bis H.03 · die Kugel vom Titelbild ════
export const KUGEL = { x: 960, y: 1500, r: 790 };
const BLICK = [-60, -6]; // Länge, Breite, die uns am nächsten sind: Amerika links, Afrika rechts, wie auf dem Titelbild
/** Länge, Breite → Stelle auf dem Bild (und ob sie vorn liegt) */
export function aufKugel(lon, lat) {
  const [l, b, l0, b0] = [lon, lat, ...BLICK].map((v) => (v * Math.PI) / 180);
  const x = Math.cos(b) * Math.sin(l - l0);
  const y = Math.cos(b0) * Math.sin(b) - Math.sin(b0) * Math.cos(b) * Math.cos(l - l0);
  const z = Math.sin(b0) * Math.sin(b) + Math.cos(b0) * Math.cos(b) * Math.cos(l - l0);
  return [KUGEL.x + KUGEL.r * x, KUGEL.y - KUGEL.r * y, z];
}
const kugelblatt = () => art('E kugel', W + 200, 1000, (c) => {
  const { x, r } = KUGEL; const [ox, oy] = [100, -620]; // Blatt beginnt bei x −100, y 620
  c.translate(ox, oy);
  const rund = (q) => q.arc(x, KUGEL.y, r, 0, 7);
  form(c, rund, '#1c2a78', orb(x, KUGEL.y + 60, r * 1.02, '#101850', 0.95), sh(0, KUGEL.y - r - 40, 0, KUGEL.y - r + 260, '#5a5aa8', 0.6));
  c.save(); c.beginPath(); rund(c); c.clip();
  const land = (q) => {
    for (const ring of kuesten()) {
      const pts = ring.map(([px, py]) => { // zurück zu Länge und Breite, dann auf die Kugel; Rückseite liegt am Rand
        const lat = 90 - Math.hypot(px, py) * RAND; const lon = 18 + (Math.atan2(px, py) * 180) / Math.PI;
        const [gx, gy, z] = aufKugel(lon, lat);
        if (z >= 0) return [gx, gy];
        const n = Math.hypot(gx - x, gy - KUGEL.y) || 1; return [x + ((gx - x) / n) * r * 1.03, KUGEL.y + ((gy - KUGEL.y) / n) * r * 1.03];
      });
      pts.forEach((p, i) => (i ? q.lineTo(...p) : q.moveTo(...p))); q.closePath();
    }
  };
  c.save(); c.translate(5, 9); form(c, land, rgba('#0a1040', 0.6)); c.restore();
  form(c, land, '#c98d34', sh(0, KUGEL.y - r - 20, 0, KUGEL.y - r + 330, '#ffe39a', 0.95), sh(0, KUGEL.y - 120, 0, KUGEL.y - r + 380, '#7c4d2a', 0.8));
  c.restore();
  for (const [d, a] of [[30, 0.2], [14, 0.5], [6, 1]]) { c.strokeStyle = rgba(a === 1 ? '#fff0b8' : P.amber, a); c.lineWidth = d; c.beginPath(); c.arc(x, KUGEL.y, r, Math.PI, 2 * Math.PI); c.stroke(); }
}, 1);
const nacht = () => memo('E nacht', () => plate(W + 300, H + 200, (x, y) => clamp(0.1 + 0.62 * Math.exp(-(((x - 1100) / 900) ** 2) - ((y - 760) / 420) ** 2)), [[0, '#0a1040'], [0.4, '#1b2a7a'], [0.75, '#3b4aa6'], [1, '#6f7cc8']], { grain: 0.26, seed: 1301 }));
const LEUTE3 = [{ wer: 'claude', x: 400, kopf: 500, neig: 40 }, { wer: 'gemini', x: 960, kopf: 545, neig: 0 }, { wer: 'astra', x: 1520, kopf: 500, neig: -40 }];
const FIG = 1160;
/** Maulschlüssel, Griff im Ursprung, das Maul zeigt nach rechts */
function schluessel(c, x, y, w, k = 1) {
  c.save(); c.translate(x, y); c.rotate(w); c.scale(k, k);
  const teil = (q) => { q.moveTo(-150, -17); q.lineTo(150, -21); q.quadraticCurveTo(176, -66, 232, -58); q.lineTo(270, -40); q.lineTo(214, -18); q.lineTo(214, 18); q.lineTo(270, 40); q.lineTo(232, 58); q.quadraticCurveTo(176, 66, 150, 21); q.lineTo(-150, 17); q.quadraticCurveTo(-176, 0, -150, -17); q.closePath(); };
  form(c, teil, '#a9a3c4', sh(0, -50, 0, 14, '#fff3cf', 0.95), sh(0, 64, 0, 10, '#3a3468', 0.8));
  c.restore();
}
/** kommt 0..1 je Figur hell · geld, fix 0..1 je Zeile · dreht = Winkel der Schlüssel · namen [0..1] · glut [0..1] = Kalifornien, Texas, Europa */
export const HERDE = [[-118.5, 34.2], [-99.3, 30], [6, 47]];
export function kugelbild(ctx, t, cam, { wach = [1, 1, 1], geld = 1, jahr = 1, fix = 0, titel = 1, dreht = 0, namen = [0, 0, 0], macher = 0, glut = [0, 0, 0], schaut = 0, papier = 0 } = {}) {
  layer(ctx, cam, 0.3, (c) => { c.drawImage(nacht(), -150, -100); sterne(c, 90, 760, 77); });
  layer(ctx, cam, 1, (c) => {
    halo(c, KUGEL.x, KUGEL.y - KUGEL.r + 40, 900, P.amber, 0.5 + 0.12 * Math.sin(t * 1.7) + 0.2 * fix, { flat: 0.36 });
    const arm = (i) => { // die Hand am Schlüssel: Claude rechts, GPT Astra links; Gemini stützt beide Hände auf die Kugel
      const w = 0.05 * Math.sin(dreht * 2.2 + i); return [[246, -700 + 60 * w], [318, -596 + 120 * w], 0.35];
    };
    const stuetzt = [[214, -620], [196, -448], 1.4];
    const f = LEUTE3.map((m, i) => ({ ...m, y: m.kopf + KOPF * FIG, turn: [0.45, 0.25 * Math.sin(t * 0.9), -0.45][i] * (1 - 0.3 * schaut), i }));
    for (const m of [f[1], f[0], f[2]]) {
      const { i } = m; const seite = i === 0 ? 'rechts' : 'links';
      halo(c, m.x, m.kopf, 330, P.c2, 0.34 * wach[i]);
      kiArme(c, m.wer, m.x, m.y, FIG, { t: t + i * 1.7, on: mix(0.65, 1, wach[i]), glow: 0.3 + 0.4 * wach[i], l: i === 0 ? 0.6 : 0.95, r: i === 2 ? 0.6 : 0.95, turn: m.turn, nod: -0.3 + 0.45 * namen[i], lean: m.neig, tilt: [0.08, 0, -0.08][i], links: i === 1 ? stuetzt : ARM.haengt, rechts: i === 1 ? stuetzt : ARM.haengt, ...(i !== 1 ? { [seite]: ARM.haengt } : {}), talk: 0.5 * namen[i] });
    }
    // Überschrift, wie auf dem Titelbild
    if (titel > 0) {
      const g = { size: 262, align: 'center', sp: -1 };
      c.save(); c.globalAlpha *= titel;
      halo(c, 960, 170, 900, '#070b30', 0.8, { flat: 0.3, op: 'source-over' });
      type(c, '$1 TRILLION', 960, 246 + 26 * (1 - geld), { ...g, color: P.g0, a: geld });
      type(c, 'A YEAR', 1566, 156, { size: 54, font: 'sans', weight: 700, sp: 5, color: P.g1, a: jahr });
      if (fix > 0) type(c, 'TO FIX EARTH', 960, 384 + 22 * (1 - fix), { size: 150, align: 'center', sp: 3, color: P.g2, a: fix });
      c.restore();
    }
    // die Kugel liegt vor den dreien
    c.drawImage(kugelblatt(), -100, 620, W + 200, 1000);
    for (const [i, [lo, la]] of HERDE.entries()) if (glut[i] > 0) { const [gx, gy] = aufKugel(lo, la); const p = glut[i] * (0.9 + 0.1 * Math.sin(t * 9 + i)); halo(c, gx, gy, 120, '#ff7a2a', p, { flat: 0.6 }); form(c, (q) => q.ellipse(gx, gy, 20 * p, 12 * p, 0, 0, 7), '#ffdf8a', orb(gx, gy, 20, '#ff8a2e', 0.8)); }
    // Arme und Schlüssel davor
    for (const m of [f[0], f[2]]) {
      const s = m.i === 0 ? 1 : -1; const a = arm(m.i); const k = FIG / 1320;
      const lauf = 0.16 * Math.sin(dreht * 2.2 + m.i * 1.4);
      const [hx, hy] = [m.x + m.neig * 0.5 + s * a[1][0] * k, m.y + a[1][1] * k];
      schluessel(c, hx + s * 34, hy + 22, s > 0 ? 0.42 + lauf : Math.PI - 0.42 - lauf, 0.86);
      kiArm(c, m.wer, m.x + m.neig * 0.5, m.y, FIG, s, a, { t: t + m.i * 1.7, hell: 0.95 });
      if (fix > 0) for (let i = 0; i < 9; i++) { const v = (t * 1.3 + i * 0.37) % 1; const w = i * 2.4 + m.i; const [px, py] = [hx + s * 230 + 150 * v * Math.cos(w), hy + 120 - 130 * v * Math.abs(Math.sin(w)) + 60 * v * v]; c.fillStyle = rgba('#ffe9a8', fix * 0.9 * (1 - v)); c.beginPath(); c.arc(px, py, 5 * (1 - v) + 1, 0, 7); c.fill(); }
    }
    if (namen.some((n) => n > 0)) for (const m of f) { const n = namen[m.i]; if (n <= 0) continue; const sy = m.i === 1 ? 830 : 905; const sx = [330, 960, 1580][m.i]; namensschild(c, m.wer, sx, sy, bk(n, 1.1), m.wer === 'astra' ? macher : 0); type(c, { claude: 'CLAUDE', gemini: 'GEMINI', astra: 'GPT ASTRA' }[m.wer], sx, sy - 22, { size: 60, align: 'center', sp: 3, a: s2(lin(0.5, 1, n)) }); if (m.wer === 'astra') type(c, 'FROM THE MAKERS OF CHATGPT', sx, sy + 22, { size: 26, align: 'center', font: 'sans', weight: 600, sp: 2, color: P.c1, a: macher }); }
  });
  layer(ctx, cam, 1.15, (c) => { // du, klein und von hinten, links vorn auf einem dunklen Hügel
    form(c, (q) => blob(q, [[-260, 1200], [-240, 960], [40, 930], [330, 985], [560, 1130], [600, 1300]]), '#0a0f3a', sh(300, 900, 60, 1010, '#4a4a9a', 0.55));
    personF(c, 150, 1000, 236, { t, back: 1, look: LOOK.yellow, l: 0.25, r: 1, nod: -0.3 });
  });
}

// ════ H.04 · Los Angeles, der Hang brennt ════
const hang = (x) => 610 - 230 * Math.exp(-(((x - 1480) / 620) ** 2)) - 90 * Math.exp(-(((x - 420) / 420) ** 2)) + 22 * Math.sin(x * 0.008);
const HAEUSER = () => memo('E haeuser', () => { const r = prng(41); const aus = []; for (let z = 0; z < 6; z++) for (let i = 0; i < 17; i++) { const k = 0.5 + z * 0.17; const x = -60 + (i + 0.5 * (z % 2)) * 122 + 30 * (r() - 0.5); const y = hang(x) + 62 + z * z * 11 + z * 58; aus.push({ x, y, k, z, art: Math.floor(r() * 3), f: r() }); } return aus; });
const flamme = (c, x, y, h, t, s) => {
  const w = h * 0.34; const b = (k) => 0.12 * h * Math.sin(t * 7 + s * 3.1 + k * 1.9);
  for (const [f, farbe] of [[1, '#e2521c'], [0.72, '#ff9a34'], [0.42, '#ffe08a']]) form(c, (q) => blob(q, [[x - w * f, y], [x - w * 0.86 * f + b(0) * 0.3, y - 0.34 * h * f], [x - 0.2 * w * f + b(1) * 0.6, y - 0.62 * h * f], [x + b(2) * f, y - h * f], [x + 0.36 * w * f + b(3) * 0.5, y - 0.56 * h * f], [x + w * 0.9 * f + b(4) * 0.3, y - 0.3 * h * f], [x + w * f, y]], { k: 0.42 }), farbe);
};
/** frisst 0..1 = wie weit der Feuersaum den Hang herunter ist · zahl 0..1, name 0..1 */
export function feuerhang(ctx, t, cam, { frisst = 0, zahl = 0, haus = 0, name = 1, winter = 0 } = {}) {
  layer(ctx, cam, 0.3, (c) => {
    c.drawImage(memo('E feuerhimmel', () => plate(W + 300, H + 200, (x, y) => clamp(0.06 + 0.95 * Math.exp(-(((x - 1500) / 950) ** 2) - ((y - 640) / 300) ** 2)), [[0, '#120f38'], [0.3, '#3b1f4e'], [0.6, '#9a3f3a'], [0.85, '#ee8038'], [1, '#ffc873']], { grain: 0.28, seed: 1302 })), -150, -100);
    for (let i = 0; i < 6; i++) { const v = (t * 0.03 + i * 0.17) % 1; c.save(); c.globalAlpha *= 0.42 * Math.sin(Math.PI * v); form(c, (q) => blob(q, Array.from({ length: 9 }, (_, k) => { const a = (k / 9) * 7; const r = 150 + 130 * v + 34 * Math.sin(k * 2.3 + i); return [1780 - 1500 * v + r * 1.7 * Math.cos(a), 330 - 240 * v + 60 * (i % 3) + r * 0.6 * Math.sin(a)]; })), '#2a1838', sh(0, 640, 0, 260, '#b0502e', 0.6)); c.restore(); }
  });
  layer(ctx, cam, 1, (c) => {
    const kamm = Array.from({ length: 80 }, (_, i) => { const x = -80 + i * 27; return [x, hang(x)]; });
    const saum = (x) => hang(x) - 30 + 610 * frisst * (0.72 + 0.2 * Math.sin(x * 0.0052 + 1) + 0.1 * Math.sin(x * 0.017 + t * 0.6)) * mix(0.55, 1, lin(200, 1500, x));
    halo(c, 1450, hang(1450), 900, '#ff8a34', 0.6, { flat: 0.5 });
    if (frisst > 0) for (let i = 0; i < 34; i++) flamme(c, -30 + i * 60, hang(-30 + i * 60) + 14, (70 + 60 * ((i * 37) % 10) / 10) * mix(0.5, 1, lin(300, 1300, i * 60)), t, i);
    form(c, [...kamm, [W + 80, 1200], [-80, 1200]], '#33203c', sh(0, 380, 0, 860, '#7a3b3a', 0.6), sh(0, 1100, 0, 700, '#120d2c', 0.9));
    // was der Saum schon hat, ist verkohlt und glüht
    if (frisst > 0) form(c, [...kamm, ...[...kamm].reverse().map(([x]) => [x, saum(x)])], '#1a0f22', sh(0, 940, 0, 480, '#4a1d20', 0.7));
    let z0 = -1;
    for (const h of HAEUSER()) {
      if (h.z !== z0) z0 = h.z;
      const nah = lin(-70, 50, saum(h.x) - h.y); // 0 steht noch, 1 verbrannt
      const [b, hh] = [74 * h.k, 44 * h.k];
      const brennt = Math.sin(Math.PI * nah);
      if (nah < 1) {
        form(c, kasten(h.x - b / 2, h.y - hh, b, hh), ['#8a7590', '#a5848a', '#6f6690'][h.art], sh(h.x + b, 0, h.x - b * 0.1, 0, '#ffb870', 0.75), sh(h.x - b, 0, h.x, 0, '#2a2050', 0.7));
        form(c, [[h.x - b * 0.6, h.y - hh], [h.x - b * 0.3, h.y - hh * 1.75], [h.x + b * 0.34, h.y - hh * 1.75], [h.x + b * 0.6, h.y - hh]], '#4a2f4e', sh(h.x + b, h.y - 2 * hh, h.x, h.y - hh, '#e8884a', 0.7));
        for (const dx of [-0.24, 0.16]) form(c, kasten(h.x + dx * b, h.y - hh * 0.72, b * 0.17, hh * 0.36), h.f < 0.8 ? rgba('#ffe3a0', 1 - s2(lin(0, 0.5, nah))) : '#2a2050');
      }
      if (nah > 0.3) { form(c, kasten(h.x - b * 0.42, h.y - hh * 0.5, b * 0.08, hh * 0.5), '#0f0a1c'); form(c, kasten(h.x + b * 0.2, h.y - hh * 1.7, b * 0.14, hh * 1.7), '#0f0a1c', sh(h.x + b * 0.4, 0, h.x + b * 0.22, 0, '#c8552a', 0.8)); form(c, kasten(h.x - b * 0.46, h.y - 5, b * 0.92, 6), '#ff7a30'); } // der Kamin bleibt stehen
      if (brennt > 0.05) flamme(c, h.x, h.y, 150 * h.k * brennt, t, h.x);
    }
    // Feuersaum
    if (frisst > 0.01) for (let i = 0; i < 52; i++) { const x = -40 + i * 40; const y = saum(x) + 8; if (y > 1150) continue; flamme(c, x, y, (58 + 50 * ((i * 53) % 10) / 10) * lin(0, 0.12, frisst) * mix(0.8, 1.25, lin(500, 1000, y)), t * 1.1, i + 40); }
  });
  layer(ctx, cam, 1.25, (c) => { // Palmen ganz vorn, dunkel
    for (const [x, h, s] of [[90, 760, 1], [1790, 860, -1], [1650, 640, 1]]) {
      const kopf = [x + 26 * s + 9 * Math.sin(t * 1.4 + x), 1130 - h];
      form(c, limb([[x, 1150], [x + 6 * s, 1130 - h * 0.5], kopf], [15, 11, 8]), '#0c0a24', sh(x + 20, 0, x, 0, '#b8522e', 0.6));
      for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.02 + i * 0.12) + 0.05 * Math.sin(t * 2.6 + i); const l = 170; form(c, limb([kopf, [kopf[0] + 0.6 * l * Math.cos(a), kopf[1] + 0.6 * l * Math.sin(a) - 14], [kopf[0] + l * Math.cos(a) + 14, kopf[1] + l * Math.sin(a) + 72]], [8, 14, 2]), '#0c0a24', sh(kopf[0] + 100, 0, kopf[0], 0, '#8a3c30', 0.45)); }
    }
    for (let i = 0; i < 46; i++) { const v = (t * (0.16 + 0.1 * ((i * 7) % 5) / 5) + i * 0.171) % 1; const x = 1950 - 2100 * v + 60 * Math.sin(i * 3 + t); const y = 200 + ((i * 97) % 700) - 160 * v; c.fillStyle = rgba(i % 3 ? '#ffb35c' : '#ffe9a8', 0.85 * Math.sin(Math.PI * v)); c.beginPath(); c.arc(x, y, 2 + (i % 4), 0, 7); c.fill(); }
  });
  type(ctx, 'LOS ANGELES', 112, 118, { size: 72, a: name, sp: 2 });
  type(ctx, 'JANUARY 2025', 510, 116, { size: 28, font: 'sans', weight: 700, sp: 6, color: P.g1, a: winter });
  if (zahl > 0) lichtschrift(ctx, '16,000+', 102, 292, { size: 190, share: zahl, schein: null });
  type(ctx, 'BUILDINGS DESTROYED', 116, 344, { size: 32, font: 'sans', weight: 700, sp: 6, color: P.g1, a: haus });
}

// ════ H.05 · Texas, der Pegel ════
const PY = (fuss) => 930 - fuss * 17; // Fuß → Höhe im Bild, 26 ft = 488
export function pegelbild(ctx, t, cam, { fuss = 0, zahl = 0, uhr = 0, minuten = 0, name = 1 } = {}) {
  const y = PY(fuss) + 5 * Math.sin(t * 3);
  layer(ctx, cam, 0.4, (c) => {
    c.drawImage(memo('E texas himmel', () => plate(W + 300, H + 200, (x, y0) => clamp(0.12 + 0.6 * Math.exp(-(((x - 700) / 800) ** 2) - ((y0 - 620) / 340) ** 2)), [[0, '#0a1038'], [0.4, '#1f2f74'], [0.75, '#4b63a8'], [1, '#93a8d8']], { grain: 0.28, seed: 1303 })), -150, -100);
    form(c, (q) => blob(q, [[-200, 1100], [-200, 640], [200, 560], [640, 640], [1100, 570], [1600, 520], [2200, 620], [2200, 1100]]), '#14205a', sh(0, 520, 0, 760, '#3f5698', 0.6));
    const blitz = Math.max(0, Math.sin(t * 2.3) - 0.985) * 60; if (blitz > 0) form(c, voll, rgba('#cfe0ff', Math.min(0.3, blitz)));
  });
  layer(ctx, cam, 1, (c) => {
    // rechtes Ufer mit Hütte, Zypressen
    form(c, (q) => blob(q, [[1180, 1200], [1240, 960], [1330, 760], [1480, 640], [1700, 610], [2100, 600], [2100, 1200]], { k: 0.4 }), '#2a2a58', sh(1200, 620, 1500, 900, '#6f7cb4', 0.6), sh(0, 1100, 0, 760, '#0d1238', 0.85));
    form(c, (q) => blob(q, [[-120, 1200], [-120, 700], [60, 690], [220, 800], [330, 1000], [380, 1200]], { k: 0.4 }), '#22265a', sh(380, 700, 120, 860, '#5a6cac', 0.55));
    for (const [x, b, h] of [[130, 700, 620], [1800, 610, 560], [1930, 612, 500]]) { form(c, limb([[x, b + 30], [x + 6, b - h * 0.4], [x + 3, b - h]], [26, 16, 5]), '#151b4a'); for (let i = 0; i < 7; i++) { const v = i / 6; const w = mix(150, 40, v); form(c, (q) => blob(q, [[x - w, b - h * (0.3 + 0.7 * v)], [x - w * 0.3, b - h * (0.4 + 0.7 * v)], [x + w * 0.6, b - h * (0.38 + 0.7 * v)], [x + w + 8 * Math.sin(t * 2 + i), b - h * (0.28 + 0.7 * v)], [x, b - h * (0.24 + 0.7 * v)]]), '#1c2a62', sh(x - w, 0, x + w * 0.4, 0, '#4c66ac', 0.5)); } }
    const [hx, hy] = [1545, 640]; // die Hütte
    form(c, kasten(hx - 140, hy - 130, 280, 150), '#5a4a72', sh(hx - 150, 0, hx, 0, '#a79ac4', 0.6)); form(c, [[hx - 172, hy - 126], [hx - 70, hy - 226], [hx + 74, hy - 226], [hx + 172, hy - 126]], '#2e2a5c', sh(hx - 100, hy - 240, hx, hy - 120, '#7a86c4', 0.6));
    const licht = 1 - s2(lin(19.5, 21.5, fuss)); for (const dx of [-88, 24]) { form(c, kasten(hx + dx, hy - 92, 62, 54), '#1a1c48'); if (licht > 0) { form(c, kasten(hx + dx, hy - 92, 62, 54), rgba('#ffd98a', licht)); halo(c, hx + dx + 31, hy - 65, 130, P.amber, 0.6 * licht); } }
    // Wasser
    const linie = Array.from({ length: 60 }, (_, i) => { const x = -80 + i * 36; return [x, y + 9 * Math.sin(x * 0.012 - t * 5) + 5 * Math.sin(x * 0.03 - t * 8)]; });
    form(c, [...linie, [2080, 1250], [-80, 1250]], rgba('#3f4f8a', 0.94), sh(0, y - 10, 0, y + 200, '#8fa0cc', 0.75), sh(0, 1150, 0, y + 160, '#141a4c', 0.9));
    strich(c, linie, '#dbe6ff', 7);
    const zieht = lin(0.5, 6, fuss);
    for (let i = 0; i < 26; i++) { const x = ((i * 173 + t * (620 + 40 * (i % 5))) % 2200) - 120; const yy = y + 40 + ((i * 61) % 300); strich(c, [[x, yy], [x + 60 + 12 * (i % 5), yy + 3 * Math.sin(t * 6 + i)]], rgba('#c9d6f8', 0.4), 5); }
    for (let i = 0; i < 4; i++) { const x = ((i * 610 + t * 560) % 2600) - 300; if (zieht > 0) { c.save(); c.globalAlpha *= zieht; c.translate(x, y + 16 + 8 * Math.sin(t * 4 + i)); c.rotate(0.12 * Math.sin(t * 2 + i)); form(c, limb([[-90, 0], [0, -6], [96, 4]], [15, 17, 11]), '#33264a', sh(0, -20, 0, 6, '#a08aa0', 0.7)); form(c, limb([[20, -6], [58, -52]], [7, 3]), '#33264a'); c.restore(); } }
    // Pegelstab, dicht vor uns
    const px = 760;
    form(c, kasten(px - 46, PY(29), 92, 760), '#e9ecfa', sh(px + 60, 0, px - 10, 0, '#8a94c8', 0.75));
    for (let f = 0; f <= 28; f++) { const g = f % 5 === 0; form(c, kasten(px - 46, PY(f) - 3, g ? 56 : 30, 6), '#1b2560'); if (g && f) type(c, String(f), px + 16, PY(f) + 13, { size: 36, font: 'sans', weight: 700, color: '#1b2560' }); }
    form(c, [...linie.filter(([x]) => x > px - 70 && x < px + 90), [px + 60, 1250], [px - 60, 1250]], rgba('#33427e', 0.86)); // unter Wasser
    form(c, [[px + 58, y], [px + 104, y - 24], [px + 104, y + 24]], '#ffcf6a'); halo(c, px + 90, y, 110, P.amber, 0.6);
  });
  layer(ctx, cam, 1.2, (c) => { for (let i = 0; i < 90; i++) { const v = (t * 2.2 + i * 0.137) % 1; const x = ((i * 211) % 2300) - 100 - 60 * v; strich(c, [[x, -60 + 1260 * v], [x - 9, 10 + 1260 * v]], rgba('#d5e2ff', 0.34), 3); } });
  const tx = 940;
  type(ctx, 'TEXAS', tx, 118, { size: 72, a: name, sp: 2 }); type(ctx, 'JULY 2025', tx + 200, 116, { size: 28, font: 'sans', weight: 700, sp: 6, color: '#cfe0ff', a: name });
  if (zahl > 0) type(ctx, `${Math.max(1, Math.round(fuss))} FEET`, tx - 6, 312, { size: 210, color: P.g0, a: zahl });
  if (uhr > 0) { type(ctx, `IN ${Math.round(minuten)} MINUTES`, tx + 84, 382, { size: 44, font: 'sans', weight: 700, sp: 5, color: P.g1, a: uhr }); ctx.save(); ctx.globalAlpha *= uhr; form(ctx, (q) => q.arc(tx + 34, 367, 31, 0, 7), '#e9ecfa'); form(ctx, (q) => { q.moveTo(tx + 34, 367); q.arc(tx + 34, 367, 26, -Math.PI / 2, -Math.PI / 2 + (2 * Math.PI * Math.max(0.5, minuten)) / 60); q.closePath(); }, '#d98a34'); ctx.restore(); }
}

// ════ H.08, H.09 · drei Teller auf dem Tuch mit der Welt ════
export const DOTTER = { x: 392, y: 588, r: 58 };
const TELLER = [[392, 600, 'BREAKFAST'], [960, 600, 'LUNCH'], [1528, 600, 'DINNER']];
const FL = 0.72;
const el = (x, y, r, ry = r * FL) => (q) => q.ellipse(x, y, r, ry, 0, 0, 7);
function speise(c, i, x, y, t) {
  if (i === 0) {
    form(c, (q) => blob(q, [[x - 150, y - 4], [x - 90, y - 78], [x + 10, y - 86], [x + 78, y - 40], [x + 96, y + 26], [x + 24, y + 70], [x - 80, y + 64]]), '#fbf3e4', sh(0, y + 100, 0, y - 10, '#b9a2b4', 0.65));
    form(c, el(x, y - 12, DOTTER.r, 46), '#f4a52a', orb(x - 8, y - 26, 60, '#ffe08a', 0.9));
    form(c, (q) => blob(q, [[x + 90, y - 70], [x + 150, y - 96], [x + 184, y - 40], [x + 178, y + 44], [x + 130, y + 72], [x + 100, y + 10]], { k: 0.4 }), '#c07a3c', sh(x + 80, y - 100, x + 150, y + 10, '#f3c27c', 0.85)); // Brot
  } else if (i === 1) {
    form(c, el(x, y, 150), '#d5562e', sh(0, y - 110, 0, y + 20, '#ff9a5a', 0.8)); const r = prng(5); for (let k = 0; k < 15; k++) { const a = r() * 7; const d = 118 * Math.sqrt(r()); const [px, py] = [x + d * Math.cos(a), y + d * FL * Math.sin(a)]; form(c, el(px, py, 17, 12), ['#f7c64a', '#7fa84a', '#f3e2b8'][k % 3], sh(0, py - 14, 0, py + 4, '#fff3c0', 0.6)); }
  } else {
    form(c, (q) => blob(q, [[x - 150, y + 10], [x - 110, y - 62], [x - 20, y - 70], [x + 30, y - 16], [x - 10, y + 60], [x - 100, y + 66]]), '#f1e0b4', sh(0, y - 90, 0, y + 30, '#fff8e0', 0.8), sh(0, y + 90, 0, y + 10, '#a88478', 0.5));
    form(c, (q) => blob(q, [[x + 10, y - 40], [x + 90, y - 82], [x + 160, y - 30], [x + 130, y + 40], [x + 50, y + 56]]), '#8f4a34', sh(0, y - 100, 0, y, '#d98a5a', 0.75)); for (let k = 0; k < 5; k++) form(c, el(x - 10 + 32 * k, y + 74 - 6 * Math.abs(k - 2), 17, 14), '#6d9a4a', sh(0, y + 40, 0, y + 80, '#b8d878', 0.6));
  }
}
/** kommt [0..1] je Teller · leer 0..1 = der Frühstücksteller wird leer · grad 0..1 · wort 0..1 · quelle 0..1 */
export function tellerbild(ctx, t, cam, { kommt = [1, 1, 1], leer = 0, grad = 0, wort = 0, namen = 0, dunkel = 0 } = {}) {
  layer(ctx, cam, 1, (c) => {
    tisch(c, t, { cx: 960, cy: 640, rx: 1760, k: 0.72, licht: 0.5, raum: false, fall: 300 });
    form(c, voll, rgba('#0a0f3c', 0.45));
    halo(c, 960, 560, 1100, P.amber, 0.28, { flat: 0.5 });
    for (const [i, [x, y0, name]] of TELLER.entries()) {
      const u = kommt[i]; if (u <= 0) continue; const y = y0 - 420 * (1 - bk(u, 1.05)); const a = lin(0, 0.3, u);
      c.save(); c.globalAlpha *= a;
      form(c, el(x - 26, y0 + 34, 264 + 60 * (1 - u)), rgba('#04061e', 0.55));
      form(c, el(x, y + 14, 256), '#7c84b8'); form(c, el(x, y, 256), '#dfe3f6', sh(x + 260, y + 160, x - 40, y - 20, '#8f97cc', 0.75), sh(x - 260, y - 190, x - 60, y - 40, '#ffffff', 0.8));
      form(c, el(x, y + 4, 196), '#c9cfea', sh(x - 190, y - 130, x, y, '#8f97c8', 0.7), sh(x + 200, y + 130, x + 30, y + 20, '#f4f6ff', 0.8));
      const weg = i === 0 ? leer : 0;
      if (weg <= 0) speise(c, i, x, y, t);
      else if (weg < 1) { // es verschwindet Bissen für Bissen, von rechts nach links
        c.save(); c.beginPath(); c.rect(x - 280, y - 200, 560, 400); const r = prng(9); const n = 44;
        for (let k = 0; k < n; k++) { const [bx, by] = [x + 210 - 420 * ((k + 0.5) / n), y - 90 + 180 * r()]; const g = 74 * s2(lin(k / n * 0.8, k / n * 0.8 + 0.2, weg)); if (g > 0.5) { c.moveTo(bx + g, by); c.arc(bx, by, g, 0, 2 * Math.PI, true); } }
        c.clip('nonzero'); c.globalAlpha *= 1 - s2(lin(0.86, 1, weg)); speise(c, i, x, y, t); c.restore();
      }
      if (i === 0 && leer > 0.5) { const r = prng(3); for (let k = 0; k < 11; k++) form(c, el(x - 120 + 240 * r(), y - 70 + 140 * r(), 5 + 4 * r()), rgba('#b07a48', lin(0.5, 0.8, leer))); }
      type(c, name, x, y0 + 268, { size: 38, font: 'sans', weight: 700, sp: 7, align: 'center', color: i === 0 && leer > 0 ? mixHex('#f3efe2', '#ff9a4a', Math.round(leer * 10) / 10) : P.cream, a: namen * (i === 0 ? 1 : 1 - 0.35 * leer) });
      c.restore();
    }
    // Besteck zwischen den Tellern
    for (const x of [676, 1244]) { form(c, [[x - 7, 470], [x + 7, 470], [x + 9, 760], [x - 9, 760]], '#b8c0e4', sh(x + 10, 0, x - 4, 0, '#5a64a8', 0.7)); for (const d of [-16, -5, 6, 17]) form(c, kasten(x + d - 3, 400, 6, 74), '#cfd6f2'); form(c, (q) => q.roundRect(x - 19, 462, 38, 26, 12), '#b8c0e4'); }
  });
  if (grad > 0) { type(ctx, '+3°C', 112, 236 + 20 * (1 - grad), { size: 210, color: P.amber, a: grad }); type(ctx, 'OF WARMING', 520, 226, { size: 34, font: 'sans', weight: 700, sp: 6, color: P.g1, a: grad }); }
  type(ctx, 'LIKE EVERYONE ON EARTH GIVING UP BREAKFAST', 1810, 180, { size: 34, font: 'sans', weight: 700, sp: 2.5, align: 'right', color: P.cream, a: wort });
  type(ctx, 'NATURE / STANFORD, 2025', 1810, 222, { size: 26, font: 'sans', weight: 600, sp: 3, align: 'right', color: '#c9d2f6', a: wort });
}

// ════ H.12, H.13 · Schilder auf dem Tisch ════
const SCHILDER = [['CRIME', 520, 836], ['WORK', 960, 870], ['LONELINESS', 1420, 836]];
/** auf [0..1] je Schild · gross 0..1 = CLIMATE klappt dahinter auf */
export function schilder(c, auf, gross) {
  const schild = (text, x, y, u, size, farbe) => { if (u <= 0.01) return; const b = widthOf(c, text, { size, sp: 2 }) + size * 1.1; const oben = y - size * 1.42 * u; form(c, [[x - b / 2, y - 4], [x + b / 2, y - 4], [x + b / 2 + 24, y + 24], [x - b / 2 - 24, y + 24]], rgba('#03051a', 0.55)); form(c, [[x - b / 2 + 8, oben], [x + b / 2 - 8, oben], [x + b / 2, y], [x - b / 2, y]], farbe[0], sh(0, oben - 10, 0, oben + size, farbe[1], 0.75), sh(0, y + 10, 0, y - size * 0.6, farbe[2], 0.7)); type(c, text, x, y - size * 0.36, { size, sp: 2, align: 'center', color: farbe[3], a: s2(lin(0.55, 1, u)) }); };
  if (gross > 0) { halo(c, 960, 700, 620, P.amber, 0.55 * clamp(gross), { flat: 0.5 }); schild('CLIMATE', 960, 800, gross, 178, ['#c4722c', '#ffd488', '#7a3518', '#2a1330']); }
  SCHILDER.forEach(([w, x, y], i) => schild(w, x, y + 40 * clamp(gross) * (i === 1 ? 1 : 0.6), auf[i], 58, ['#1c256a', '#5468c4', '#0a0f3c', P.cream]));
}
