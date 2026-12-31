// Film #130, Station E, Teil 1: Bauteile für scenes/s4b.mjs (Akt 4 ab „That lesson came from“). s5a_teile.mjs benutzt die Hilfen von hier.
//
//   portal(…)        Übergang: ein Ding in Bild A liegt genau auf einem Ding in Bild B, die Kamera fährt hindurch    nahtDE   Übergang von Station D (Zeile „ZWEI WEGE“) hierher
//   papierwanne(…)   das kleine Papiermodell der Wanne, wird im Schluss des Films wieder gebraucht                    tinte    eine handgeschriebene Zeile
import {
  art, blob, circlePts, clamp, dress, form, H, halo, layer, lin, LOOK, memo, mix, mixHex, morph, orb, orbIn, osc, P, personF, personS, personT, plate, prng, q4, resample, rgba, rrPts, s2, scaled, scrawl, sh, soft, trace, type, W,
} from '../../../../bausatz/index.mjs';
import { ki } from './zeichen.mjs';

// ════ Hilfen ════
export const stufe = (a, b, u, n = 16) => mixHex(a, b, Math.round(clamp(u) * n) / n);
export const kreis = (x, y, r) => (c) => c.arc(x, y, Math.max(0.01, r), 0, 2 * Math.PI);
export const oval = (x, y, rx, ry, a = 0) => (c) => c.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), a, 0, 2 * Math.PI);
export const kasten = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export const rund = (x, y, w, h, r) => (c) => c.roundRect(x, y, w, h, r);
export const strich = (ctx, punkte, farbe, breit, { zu = false, rund: r = true } = {}) => {
  ctx.save();
  Object.assign(ctx, { strokeStyle: farbe, lineWidth: breit, lineCap: r ? 'round' : 'butt', lineJoin: 'round' });
  ctx.beginPath();
  trace(ctx, punkte, zu);
  ctx.stroke();
  ctx.restore();
};
export const flaeche = (ctx, farbe, a = 1) => {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.fillStyle = farbe;
  ctx.fillRect(-W, -H, 3 * W, 3 * H);
  ctx.restore();
};
/** Zufallszahlen als Liste, je Name einmal gezogen */
export const wuerfel = (name, seed, n) => memo(`wuerfel ${name}`, () => {
  const r = prng(seed);
  return Array.from({ length: n }, () => r());
});
/** Wo ein Punkt der Welt steht, wenn layer() ihn mit dieser Kamera und Tiefe zeichnet: [x, y, Vergrößerung] */
export const imBild = (cam, depth, x, y) => {
  const zoom = 1 + ((cam.z ?? 1) - 1) * (0.35 + 0.65 * depth);
  return [W / 2 + (x - W / 2 - (cam.x || 0) * depth) * zoom, H / 2 + (y - H / 2 - (cam.y || 0) * depth) * zoom, zoom];
};
/** Dasselbe für ein Rechteck [Mitte x, Mitte y, Breite, Höhe], so wie portal() es braucht */
export const feld = (cam, depth, [x, y, w, h]) => {
  const [px, py, z] = imBild(cam, depth, x, y);
  return [px, py, w * z, h * z];
};

/**
 * Ein Ding aus Bild A ist ein Ding in Bild B. A(t), B(t) → [Mitte x, Mitte y, Breite, Höhe] auf dem Schirm, je mit der Kamera ihres Bildes.
 * Ist B größer, fahren wir in A hinein, sonst zieht sich A zu B zusammen. Beide Bilder liegen dabei immer genau übereinander.
 * rad = Rundung 0..1 des Umrisses in A und B (1 = Kreis) · ueber(ctx, u, [x, y, w, h], t) zeichnet das Ding selbst obenauf · weich = ab wann (u) das neue Bild im Ding zu sehen ist · kante = Farbe des Rands
 */
export function portal({ A, B, lead = 0.6, dur = 1.15, rad = 0.06, ueber = null, weich = [0.06, 0.34], kante = null, dreh = 0 }) {
  const N = 120;
  return {
    k: 'fn', lead, dur,
    fn(ctx, u, before, after, t) {
      if (u <= 0) return before(ctx);
      const [a, b] = [A(t), B(t)];
      const q = q4(u);
      const [ga, gb] = [Math.sqrt(a[2] * a[3]), Math.sqrt(b[2] * b[3])];
      const g = Math.exp(mix(Math.log(ga), Math.log(gb), q));
      // Das große Bild füllt immer den ganzen Schirm: sein Rand rückt nie ins Bild
      const [gross, faktor] = gb >= ga ? [a, g / ga] : [b, g / gb];
      const [wx, wy] = [mix(a[0], b[0], q), mix(a[1], b[1], q)];
      const [gx, gy] = [clamp(wx, W - (W - gross[0]) * faktor, gross[0] * faktor), clamp(wy, H - (H - gross[1]) * faktor, gross[1] * faktor)];
      // Das Bild im Ding löst sich davon, sobald es den Schirm allein füllt, sonst spränge es am Anfang oder Ende
      const frei = gb >= ga ? s2(lin(0.3, 0.92, u)) : 1 - s2(lin(0.04, 0.5, u));
      const [x, y] = [mix(gx, wx, frei), mix(gy, wy, frei)];
      const form4 = mix(a[2] / a[3], b[2] / b[3], q) ** 0.5;
      const [w, h] = [g * form4, g / form4];
      const lege = (r, groesse, malen, drehung = 0, [ox, oy] = [x, y]) => {
        const k = g / groesse;
        ctx.save();
        ctx.translate(ox, oy);
        if (drehung) ctx.rotate(drehung);
        ctx.scale(k, k);
        ctx.translate(-r[0], -r[1]);
        malen(ctx);
        ctx.restore();
      };
      const rr = (px, py, pw, ph, share) => rrPts(px, py, pw, ph, Math.max(0.5, share * Math.min(pw, ph) / 2), N);
      const rahmen = (r, groesse) => {
        const k = g / groesse;
        return rr(x - r[0] * k - 4, y - r[1] * k - 4, W * k + 8, H * k + 8, 0);
      };
      const hinein = gb >= ga;
      const ding = rr(x - w / 2, y - h / 2, w, h, rad);
      const schneide = (umriss) => {
        ctx.beginPath();
        trace(ctx, umriss);
        ctx.clip();
      };
      if (hinein) {
        lege(a, ga, before, dreh * q, [gx, gy]);
        const offen = s2(lin(0.3, 0.92, u));
        const umriss = morph(ding, rahmen(b, gb), offen);
        ctx.save();
        ctx.globalAlpha *= s2(lin(weich[0], weich[1], u));
        schneide(umriss);
        lege(b, gb, after, -dreh * (1 - q));
        ctx.restore();
        if (kante && offen < 1) strich(ctx, umriss, rgba(kante, 0.9 * s2(lin(weich[0], weich[1], u)) * (1 - offen)), 6 * (1 - offen) + 1, { zu: true });
      } else {
        lege(b, gb, after, -dreh * (1 - q), [gx, gy]);
        const zu = s2(lin(0.04, 0.5, u));
        const umriss = morph(rahmen(a, ga), ding, zu);
        ctx.save();
        ctx.globalAlpha *= 1 - s2(lin(1 - weich[1], 1 - weich[0], u));
        schneide(umriss);
        lege(a, ga, before, dreh * q);
        ctx.restore();
        if (kante && u < 1 - weich[0]) strich(ctx, umriss, rgba(kante, 0.9 * zu * (1 - s2(lin(1 - weich[1], 1 - weich[0], u)))), 5, { zu: true });
      }
      if (ueber) ueber(ctx, u, [x, y, w, h], t);
    },
  };
}

/** Eine handgeschriebene Zeile in einer Tinte. xh = Höhe eines kleinen Buchstabens, u 0..1 = wie viel schon steht */
export const tinte = (ctx, text, x, y, xh, farbe, u = 1, lw = 0.16) => scrawl(ctx, text, x, y, xh, { u, color: farbe, lw });

// ════ Leute ════
export const SKEPSIS = { look: LOOK.plum, hair: 'bob' };
const petrol = ['#1d4a5c', '#ffd98f', '#0c2433'];
const moos = ['#3a4a3c', '#ffe0a0', '#182420'];
const stein = ['#4a4468', '#ffd9a0', '#231d40'];
export const MENGE = [
  { look: dress('indigo', 'deep'), hair: 'short', h: 1.02 },
  { look: dress('slate', 'light', { hair: '#5a3a24' }), hair: 'bun', h: 0.95 },
  { look: dress(petrol, 'brown', { hair: '#15101f' }), hair: 'curl', h: 0.98 },
  { look: dress(stein, 'tan', { hair: '#2a1c28' }), hair: 'bob', h: 0.93 },
  { look: dress(moos, 'light', { hair: '#8a5a30' }), hair: 'short', h: 1.05 },
  { look: dress('slate', 'deep', { hair: '#0d0a18' }), hair: 'curl', h: 0.96 },
  { look: dress(petrol, 'light', { hair: '#b9b3c4' }), hair: 'short', h: 1 },
  { look: dress('indigo', 'tan', { hair: '#3a2230' }), hair: 'bun', h: 0.92 },
];

const KI_NAMEN = { claude: 'CLAUDE', gemini: 'GEMINI', astra: 'GPT ASTRA' };
/** Der Name einer KI über ihrem Kopf. Füße der Figur bei x, y, h = ihre Höhe. Unter den Füßen läge er in der Untertitelzone */
export const kiSchild = (c, wer, x, y, h, a = 1, size = 30, farbe = P.cream) => type(c, KI_NAMEN[wer], x, y - h - size * 0.35, { size, font: 'sans', weight: 700, sp: size * 0.18, align: 'center', color: farbe, a });
/** Schlagschatten einer stehenden KI, dx = wohin er fällt */
export const kiSchatten = (c, x, y, h, dx = 0.3, a = 0.45, farbe = '#050a1e') => form(c, [[x - 0.09 * h, y], [x + 0.09 * h, y], [x + (dx + 0.1) * h, y + 0.13 * h], [x + (dx - 0.13) * h, y + 0.13 * h]], rgba(farbe, a));

// ════ 4.24, 4.25 · das Heft der Lehren ════
export const DU_ZEILE = [560, 262, 640, 74]; // die freie Zeile im großen Heft [Mitte x, Mitte y, Breite, Höhe], dort fährt die Kamera hinein
const raumwand = () => memo('heft wand', () => plate(W + 300, H + 200, (x, y) => {
  const d = Math.hypot((x - 1230) / 1000, (y - 560) / 620);
  return 0.12 + 0.62 * Math.exp(-((d * 1.2) ** 2)) + 0.1 * lin(900, 0, y);
}, [[0, '#0a1034'], [0.3, '#1a2160'], [0.62, '#3a3a86'], [1, '#8a7a9c']], { grain: 0.26, seed: 41 }));

/** Eine Heftseite als Viereck [ol, or, ur, ul]. rechts: liegt rechts vom Bund */
function seite(c, ecken, rechts, hell) {
  const [ol, or, ur, ul] = ecken;
  const bund = rechts ? [ol, ul] : [or, ur];
  const mitteBund = [(bund[0][0] + bund[1][0]) / 2, (bund[0][1] + bund[1][1]) / 2];
  const breit = Math.abs(or[0] - ol[0]);
  const zu = rechts ? 1 : -1;
  form(c, ecken, rechts ? '#e6dcc2' : P.cream,
    sh(mitteBund[0], 0, mitteBund[0] + zu * breit * 0.3, 0, '#b3a48e', 0.8),
    sh(mitteBund[0] + zu * breit * 1.05, 0, mitteBund[0] + zu * breit * 0.4, 0, '#fffaf0', 0.5 + 0.3 * hell));
}
const aufSeite = ([ol, or, ur, ul], u, v) => [mix(mix(ol[0], or[0], u), mix(ul[0], ur[0], u), v), mix(mix(ol[1], or[1], u), mix(ul[1], ur[1], u), v)];
/** Zeichnet auf eine Seite: Ursprung bei (u, v) der Seite, x läuft an der Zeile entlang, eine Einheit = 1 px */
function zeileAuf(c, ecken, u, v, malen) {
  const [x, y] = aufSeite(ecken, u, v);
  const [x2, y2] = aufSeite(ecken, u + 0.05, v);
  c.save();
  c.translate(x, y);
  c.rotate(Math.atan2(y2 - y, x2 - x));
  malen(c);
  c.restore();
}

/** Die Wand aus zwei Seiten. gross 0 = Heft auf dem Pult, 1 = die Seiten sind die Wände eines hellen Raums */
export function heftseiten(g) {
  const klein = { l: [[806, 372], [1134, 392], [1134, 652], [806, 640]], r: [[1134, 392], [1462, 372], [1462, 640], [1134, 652]] };
  const gross = { l: [[-320, -260], [1010, -60], [1010, 742], [-320, 930]], r: [[1010, -60], [2260, -270], [2260, 940], [1010, 742]] };
  const m = (a, b) => a.map((p, i) => [mix(p[0], b[i][0], g), mix(p[1], b[i][1], g)]);
  return { l: m(klein.l, gross.l), r: m(klein.r, gross.r) };
}
const INKS = ['#3b2b68', '#1f3f86', '#1d5a6c', '#5a3a2a', '#2c2662', '#41506a'];

/**
 * Das ganze Bild 4.24/4.25. gross = Wachsen der Seiten · erste = wie viel von der ersten Zeile steht · puls = die drei KIs leuchten auf · hoert 0..1 = sie zeigen auf ihre Zeile · leute(i) → [0..1 Weg nach hinten, 0..1 Arm hoch, 0..1 geschrieben]
 */
export function heftraum(ctx, t, cam, { gross = 0, erste = 1, puls = 0, hoert = 0, leute = null, sitzt = 1, freie = 1 }) {
  const s = heftseiten(gross);
  layer(ctx, cam, 0.5, (c) => c.drawImage(raumwand(), -150, -100));
  layer(ctx, cam, 1, (c) => {
    const weg = 520 * s2(gross * 1.3);
    // Boden
    form(c, kasten(-300, mix(846, 700, gross), 2600, 600), '#161b52', sh(1134, 840, 1134, 1090, stufe('#5f5790', '#e9dfc6', gross), 0.75), sh(-300, 0, 500, 0, '#0a0f36', 0.8 * (1 - gross)));
    // die drei stehen um das Heft: Claude schaut ihr über die Schulter, die anderen zwei warten hinter dem Pult
    if (gross < 1) KREIS.forEach(([wer, x, y0, h, dreh, seite], i) => {
      const y = y0 - 230 * s2(clamp(gross * 1.6)); // sie bleiben hinter den wachsenden Seiten, auch mit den Füßen
      if (i === 0) kiSchatten(c, x, y, h, -0.3);
      ki(c, wer, x, y, h, { t: t + i * 1.7, turn: dreh, nod: -0.7 + 0.5 * puls, tilt: seite * 0.05 * Math.sin(t * 0.9 + i), arms: i === 1 ? 'pocket' : 'hold', raise: 0.05 + 0.5 * hoert, flip: seite < 0, l: i ? 1 : 0.2, r: i ? 0.2 : 1, glow: 0.5 + 0.5 * puls });
      kiSchild(c, wer, x, y, h, 1, 28);
    });
    // Pult
    if (weg < 500) {
      form(c, kasten(706, 690 + weg, 1600, 220), '#262762', sh(1134, 680 + weg, 1134, 880 + weg, '#5a5596', 0.7), sh(720, 0, 860, 0, '#141642', 0.8));
      form(c, [[720, 648 + weg], [2300, 648 + weg], [2300, 696 + weg], [690, 696 + weg]], '#6a5f94', sh(1134, 640 + weg, 1134 + 700, 660 + weg, '#d9cba8', 0.8), sh(690, 0, 800, 0, '#3b3870', 0.8));
    }
    halo(c, 1134, 520, 560 + 700 * gross, '#f3dfae', 0.5);
    if (gross < 0.98) { // Schatten und Deckel des Hefts, blendet aus, während die Seiten Wände werden
      const [a, b] = [s.l, s.r];
      c.save();
      c.globalAlpha *= 1 - lin(0.45, 0.97, gross);
      form(c, [[a[0][0] - 12, a[0][1] - 10], [a[1][0], a[1][1] - 10], [b[1][0] + 12, b[1][1] - 10], [b[2][0] + 12, b[2][1] + 10], [a[2][0], a[2][1] + 12], [a[3][0] - 12, a[3][1] + 10]], '#3b2b68', sh(a[0][0], 0, 1134, 0, '#1e1746', 0.7));
      c.restore();
    }
    seite(c, s.l, false, gross);
    seite(c, s.r, true, gross);
    // Zeilen
    const zeilen = 9;
    for (const [ecken, rechts] of [[s.l, false], [s.r, true]]) {
      for (let i = 0; i < zeilen; i++) {
        const v = 0.24 + i * 0.081;
        strich(c, [aufSeite(ecken, 0.06, v), aufSeite(ecken, 0.94, v)], rgba('#7b86b8', 0.5), mix(1.6, 3.4, gross));
      }
      if (!rechts) {
        const px = Math.hypot(ecken[1][0] - ecken[0][0], ecken[1][1] - ecken[0][1]);
        zeileAuf(c, ecken, 0.08, 0.15, (q) => type(q, 'LESSONS', 0, 0, { size: px * 0.15, color: '#2a2456', sp: px * 0.008 }));
      }
    }
    // Die erste Zeile ist von ihr: in Pflaume
    const px = Math.hypot(s.l[1][0] - s.l[0][0], s.l[1][1] - s.l[0][1]);
    zeileAuf(c, s.l, 0.08, 0.234, (q) => tinte(q, 'easy has to be cheaper', 0, 0, px * 0.037, '#5a3a9c', erste));
    if (gross > 0.4 && leute) LEUTE.forEach((p, i) => {
      const [, , schreibt] = leute(i);
      const ecken = p.rechts ? s.r : s.l;
      const b = Math.hypot(ecken[1][0] - ecken[0][0], ecken[1][1] - ecken[0][1]);
      p.zeilen.forEach(([u, z], k) => zeileAuf(c, ecken, u, 0.234 + 0.081 * z, (q) => tinte(q, p.worte[k], 0, 0, b * 0.0205, INKS[(i + k) % INKS.length], lin(k * 0.45, k * 0.45 + 0.55, schreibt))));
    });
  });
  if (leute) for (const i of REIHENFOLGE) {
    const p = LEUTE[i];
    const [weg, arm] = leute(i);
    if (weg <= 0) continue;
    const z = 1 - (1 - weg) ** 2;
    const y = mix(2240, p.y, z);
    const h = mix(1150, p.h, z);
    const x = mix(960 + (p.x - 960) * 1.5, p.x, z);
    layer(ctx, cam, 1, (c) => {
      form(c, oval(x + h * 0.06, y + 2, h * 0.2, h * 0.032), rgba('#8f7f86', 0.55));
      personF(c, x, y, h, { t: t + i, back: 1, look: p.wer.look, hair: p.wer.hair, ph: weg * p.schritte, amp: 1 - s2(lin(0.82, 1, weg)), arms: arm > 0 ? 'reach' : 'down', raise: arm * (0.9 + 0.06 * Math.sin(t * 7 + i * 2)), l: p.rechts ? 0.9 : 0.3, r: p.rechts ? 0.3 : 0.9, turn: p.rechts ? 0.3 : -0.3 });
    });
  }
  // sie sitzt links, das bleibende Ding der Naht: Fuß (620, 850), Kopf (620, 430)
  layer(ctx, cam, 1, (c) => skepsisSitzt(c, t, { sitzt, zeigt: 0.5 + 0.5 * erste, hell: 0.6 + 0.4 * gross }));
}
const KREIS = [['claude', 330, 868, 620, 0.7, 1], ['gemini', 1540, 872, 540, -0.7, -1], ['astra', 1728, 880, 610, -0.8, -1]]; // wer, x, Fuß y, Höhe, Blick, Arm nach links −1 / rechts 1
export const LEUTE = [
  { x: 250, y: 905, h: 520, wer: MENGE[0], rechts: false, zeilen: [[0.12, 3], [0.1, 4]], worte: ['start with my street', 'show me the bill'], schritte: 2 },
  { x: 470, y: 868, h: 470, wer: MENGE[1], rechts: false, zeilen: [[0.52, 1], [0.5, 6]], worte: ['ask the farmers', 'who fixes it'], schritte: 2.2 },
  { x: 868, y: 826, h: 410, wer: MENGE[2], rechts: false, zeilen: [[0.68, 5], [0.66, 7]], worte: ['keep it simple', 'think of winter'], schritte: 2.4 },
  { x: 1090, y: 822, h: 400, wer: MENGE[3], rechts: true, zeilen: [[0.06, 1], [0.05, 3]], worte: ['ask the night shift', 'what if it breaks'], schritte: 2.4 },
  { x: 1300, y: 846, h: 440, wer: MENGE[4], rechts: true, zeilen: [[0.28, 2], [0.3, 4]], worte: ['count the jobs', 'ask my kids'], schritte: 2.2 },
  { x: 1530, y: 880, h: 480, wer: MENGE[5], rechts: true, zeilen: [[0.52, 1], [0.5, 5]], worte: ['say it plainly', 'one form only'], schritte: 2 },
  { x: 1760, y: 912, h: 535, wer: MENGE[6], rechts: true, zeilen: [[0.7, 3], [0.68, 6]], worte: ['nobody left out', 'try it here first'], schritte: 2 },
];
const REIHENFOLGE = [3, 2, 4, 1, 5, 0, 6];

/** Die Skeptikerfigur auf ihrem Hocker. sitzt 0 = steht (so übergibt sie Station D) */
export function skepsisSitzt(c, t, { sitzt = 1, zeigt = 0, hell = 0.6 } = {}) {
  const h = 556;
  const x = mix(620, 604, sitzt);
  if (sitzt > 0.02) {
    const y = 850;
    form(c, oval(590, y + 4, 120, 16), rgba('#0a0d30', 0.45));
    const auf = s2(lin(0, 0.6, sitzt));
    const top = y - 142 * auf;
    for (const d of [-1, 1]) form(c, [[560 + d * 34, top + 8], [560 + d * 34 + 14, top + 8], [560 + d * 52 + 12, y + 2], [560 + d * 52, y + 2]], '#33296a', sh(660, 0, 560, 0, '#8f7a8c', 0.7));
    form(c, rund(502, top - 6, 122, 20, 9), '#5a4b86', sh(630, 0, 540, 0, '#d6bd94', 0.8));
  }
  personS(c, x, 850, h, { t, sit: sitzt, look: SKEPSIS.look, hair: SKEPSIS.hair, arms: sitzt > 0.5 ? 'open' : 'down', act: 0.55 * zeigt + 0.05 * Math.sin(t * 1.7), hold: s2(lin(0.5, 1, sitzt)), l: 0.12, r: hell, front: 0.8, nod: 0.12 + 0.05 * Math.sin(t * 1.3) });
}

/**
 * Übergang von „ZWEI WEGE“ (Station D, letzte Zeile) zu diesem Bild. Station D trägt ihn als `out` ein: import { nahtDE } from '../lib/s4b_teile.mjs'.
 * Bedingung aus der Nahttabelle: Die Skeptikerfigur steht bei D am Ende bei x 620, Fuß y 850, 556 px hoch, Blick nach rechts, Creme bis Abendblau dahinter.
 * Der bequeme Weg klappt hoch und wird die Heftseite, sie setzt sich dabei.
 */
export const nahtDE = {
  k: 'fn', lead: 0.6, dur: 1.2,
  fn(ctx, u, before, after, t) {
    before(ctx);
    const v = s2(lin(0, 0.9, u));
    const seiteEcken = heftseiten(0);
    const ziel = resample([seiteEcken.l[0], seiteEcken.r[1], seiteEcken.r[2], seiteEcken.l[3]], 80);
    const start = resample([[700, 760], [1920, 700], [1920, 1080], [700, 1080]], 80);
    ctx.save();
    ctx.beginPath();
    trace(ctx, morph(start, resample(kasten(-40, -40, W + 80, H + 80), 80), v));
    ctx.clip();
    ctx.globalAlpha *= s2(lin(0, 0.25, u));
    after(ctx);
    ctx.restore();
    if (u < 0.92) form(ctx, morph(start, ziel, s2(lin(0, 0.7, u))), rgba(P.cream, 0.95 * (1 - s2(lin(0.6, 0.92, u))) * s2(lin(0, 0.12, u))));
    if (u > 0 && u < 1) {
      ctx.save();
      ctx.globalAlpha *= s2(lin(0, 0.08, u)) * (1 - s2(lin(0.94, 1, u)));
      skepsisSitzt(ctx, t, { sitzt: s2(lin(0.15, 0.95, u)), zeigt: 0.5 * lin(0.8, 1, u) });
      ctx.restore();
    }
  },
};

// ════ 4.26 bis 4.28 · die freie Zeile ════
export const FREI = { x: 960, y: 480, w: 1500, h: 176 };
export const KNOPF = [960, 474, 820, 176];
const nahpapier = () => memo('nahpapier', () => plate(W + 400, H + 400, (x, y) => {
  const d = Math.hypot((x - 1160) / 1050, (y - 680) / 520);
  return 0.3 + 0.66 * Math.exp(-((d * 1.05) ** 2));
}, [[0, '#a393a4'], [0.35, '#cbb9ae'], [0.7, '#ece1c8'], [1, '#fff8e6']], { grain: 0.2, seed: 43 }));
export function freieZeile(ctx, t, cam, { schein = 1 }) {
  layer(ctx, cam, 1, (c) => {
    c.drawImage(nahpapier(), -200, -200);
    for (let i = -1; i < 7; i++) strich(c, [[-200, 38 + i * 176 + 0], [2120, 38 + i * 176]], rgba('#7b86b8', 0.62), 5);
    strich(c, [[118, -200], [118, 1300]], rgba('#c98a6a', 0.5), 4);
    // fremde Lehren darüber und darunter
    [[0, 'count the jobs too', 1], [1, 'ask the people on the night shift', 2], [4, 'keep it simple', 3], [5, 'show me the bill first', 0], [6, 'try it on my street', 4]].forEach(([z, text, ink]) => tinte(c, text, 190 + (z % 2) * 30, 26 + z * 176, 56, INKS[ink]));
    halo(c, FREI.x, FREI.y, 900, '#fff2c8', 0.5 * schein, { flat: 0.24, op: 'source-over', grain: 0 });
  });
}
/** Ein Bleistift, Ursprung an der Spitze, er liegt nach rechts. lang in px */
export function bleistift(c, lang = 760, dick = 46) {
  const d = dick / 2;
  form(c, [[118, -d], [lang - 90, -d], [lang - 90, d], [118, d]], '#d79f38', sh(0, -d - 2, 0, -d * 0.1, '#ffe9a6', 0.95), sh(0, d + 4, 0, d * 0.1, '#8f5b22', 0.95));
  form(c, [[118, -d * 0.36], [lang - 90, -d * 0.36], [lang - 90, d * 0.3], [118, d * 0.3]], rgba('#f6cf62', 0.9));
  form(c, [[0, 0], [120, -d], [132, -d * 0.4], [118, 0], [132, d * 0.5], [120, d]], '#e8c79a', sh(60, -d, 60, 4, '#fff0cf', 0.9), sh(60, d, 60, 0, '#a67445', 0.9));
  form(c, [[0, 0], [40, -d * 0.33], [44, 0], [40, d * 0.33]], '#2a2456');
  form(c, kasten(lang - 92, -d, 40, dick), '#8a93c4', sh(0, -d, 0, 2, '#e2e6fa', 0.9), sh(0, d, 0, -2, '#3d4684', 0.9));
  form(c, rund(lang - 54, -d, 54, dick, 14), '#b9788c', sh(0, -d, 0, 4, '#f0bfc0', 0.9), sh(0, d, 0, -2, '#6f3f62', 0.85));
}

// ════ 4.29 bis 4.31 · das Papiermodell ════
/**
 * papierwanne(ctx, x, y, breite, { t, licht, hell, hahn, wasser }): die große weiße Wanne auf Löwenfüßen als kleines Papiermodell, gefaltet und geklebt, mit Messinghahn aus Goldpapier.
 * x, y = Mitte zwischen den Füßen, auf dem Boden · breite = Breite des Wannenrands in px (die Wanne ist mit Hahn 0,86 × breite hoch)
 * licht −1 | 1 = Seite, von der das Licht kommt · hell 0..1 = 0 Nacht, 1 beleuchtet · wasser 0..1 = Stand des blauen Papiers in der Wanne · hahn: false lässt den Hahn weg
 */
export function papierwanne(ctx, x, y, breite, { licht = -1, hell = 1, hahn = true, wasser = 0.7 } = {}) {
  const [weiss, creme, grau, tief] = [stufe('#5b69a8', '#fffaf0', hell), stufe('#3c477f', '#ece3d2', hell), stufe('#222a5c', '#a79fb4', hell), stufe('#121741', '#5d5688', hell)];
  const [gold, goldHell, goldTief] = [stufe('#4a4460', P.g3, hell), stufe('#6f678a', P.g1, hell), stufe('#231f3e', P.g5, hell)];
  scaled(ctx, x, y, breite / 1000, (c) => {
    const RY = 92;
    const OBEN = -470;
    // hintere Füße
    for (const fx of [-250, 250]) fuss(c, fx, -34, 0.72, stufe('#1b1f4a', '#8a6a3c', hell), goldTief, goldTief, licht);
    if (hahn) { // Standrohr hinter der Wanne, Bogen über den Rand, Handrad
      const rohr = [[330, -120], [330, -720], [318, -800], [262, -838], [200, -820], [184, -762], [184, -700]];
      const kurve = (dx) => (q) => blob(q, rohr.map(([px, py], i) => [px + dx, py, i < 2 ? 1 : 0]), { close: false, k: 1 });
      const zieh = (farbe, breit, dx = 0) => {
        c.save();
        Object.assign(c, { strokeStyle: farbe, lineWidth: breit, lineCap: 'butt', lineJoin: 'round' });
        c.beginPath();
        kurve(dx)(c);
        c.stroke();
        c.restore();
      };
      zieh(goldTief, 58);
      zieh(gold, 52, licht * 2);
      zieh(goldHell, 15, licht * 13);
      form(c, kasten(150, -722, 68, 34), gold, sh(licht < 0 ? 150 : 218, 0, 184, 0, goldHell, 0.95));
      form(c, kasten(312, -906, 36, 100), gold, sh(312, 0, 334, 0, goldHell, 0.8));
      form(c, oval(330, -906, 92, 24), goldTief);
      form(c, oval(330, -914, 92, 24), gold, sh(330 + licht * 92, 0, 330, 0, goldHell, 0.95));
      form(c, oval(330, -914, 60, 13), goldTief);
      for (const a of [0.3, 1.35, 2.4]) strich(c, [[330 - 80 * Math.cos(a), -914 - 20 * Math.sin(a)], [330 + 80 * Math.cos(a), -914 + 20 * Math.sin(a)]], gold, 11);
    }
    // Innenseite und Wasser aus blauem Papier
    form(c, oval(0, OBEN, 508, RY + 8), creme);
    form(c, oval(0, OBEN, 470, RY - 12), tief, sh(-licht * 470, 0, licht * 100, 0, grau, 0.9), (q) => {
      const tiefe = mix(150, 26, wasser);
      form(q, oval(0, OBEN + tiefe, 452, RY - 14), stufe('#14235f', '#2b56b8', hell), sh(licht * 420, 0, -licht * 60, 0, stufe('#223a86', '#7ea4f0', hell), 0.8));
      for (const [px, py, l] of [[-250, -10, 120], [-40, 18, 170], [180, -14, 110]]) strich(q, [[px, OBEN + tiefe + py], [px + l, OBEN + tiefe + py]], stufe('#38509a', '#cfe0ff', hell), 7);
    });
    // Körper aus Papierstreifen, jeder Streifen eine Fläche
    const N = 11;
    const am = (i, unten) => {
      const w = Math.PI * (1 - i / N);
      const r = unten ? 340 : 500;
      return [r * Math.cos(w), (unten ? -92 : OBEN) + (unten ? 46 : RY) * Math.sin(w)];
    };
    const bauch = (i) => {
      const w = Math.PI * (1 - i / N);
      return [474 * Math.cos(w), -262 + (RY - 6) * Math.sin(w)];
    };
    for (let i = 0; i < N; i++) {
      const [a, b, d, e, f, g] = [am(i), am(i + 1), bauch(i + 1), am(i + 1, true), am(i, true), bauch(i)];
      const richtung = Math.cos(Math.PI * (1 - (i + 0.5) / N)) * licht; // 1 = schaut zum Licht
      const ton = clamp(0.5 + 0.55 * richtung + (i % 2 ? 0.05 : -0.05));
      const farbe = stufe(stufe(tief, grau, ton * 2), weiss, ton * 2 - 1);
      form(c, [a, b, d, g], farbe, sh(0, OBEN + RY + 30, 0, OBEN + RY - 40, tief, 0.35));
      form(c, [g, d, e, f], stufe(farbe, tief, 0.2), sh(0, -30, 0, -220, tief, 0.7));
      strich(c, [a, g, f], rgba(ton > 0.5 ? '#ffffff' : '#0e1238', 0.16), 3.5);
    }
    // Klebelaschen und gestrichelte Falz am Boden
    for (let i = 1; i < N; i++) {
      const [px, py] = am(i, true);
      const [qx, qy] = am(i + 0.8, true);
      if (i % 2) form(c, [[px, py - 2], [qx, qy - 2], [qx - 8, qy + 26], [px + 8, py + 26]], creme, sh(0, py + 30, 0, py - 6, grau, 0.7));
    }
    // vordere Füße
    for (const fx of [-300, 300]) fuss(c, fx, 0, 1, gold, goldHell, goldTief, licht);
    // Rand, umgelegt
    form(c, (q) => {
      q.ellipse(0, OBEN, 526, RY + 22, 0, 0, Math.PI);
      q.ellipse(0, OBEN, 474, RY - 10, 0, Math.PI, 0, true);
      q.closePath();
    }, creme, sh(licht * 526, 0, -licht * 200, 0, weiss, 0.98), sh(-licht * 526, 0, -licht * 120, 0, grau, 0.85));
    form(c, (q) => {
      q.ellipse(0, OBEN, 526, RY + 22, 0, Math.PI, 2 * Math.PI);
      q.ellipse(0, OBEN, 474, RY - 10, 0, 0, Math.PI, true);
      q.closePath();
    }, stufe(creme, weiss, 0.5), sh(-licht * 526, 0, -licht * 200, 0, grau, 0.8));
  });
}
/** Löwenfuß aus Goldpapier: Schnecke am Knie, vorn drei Zehen */
function fuss(c, x, y, k, gold, hell, tief, licht) {
  c.save();
  c.translate(x, y);
  c.scale(k * (x < 0 ? -1 : 1), k);
  const l = licht * (x < 0 ? -1 : 1);
  form(c, (q) => blob(q, [[-52, -170], [30, -176], [62, -130], [40, -78], [34, -46], [66, -30], [72, -4, 1], [-30, 0, 1], [-34, -40], [-18, -90], [-48, -122]], { k: 0.8 }), gold, sh(l * 70, 0, -l * 10, 0, hell, 0.9), sh(-l * 70, 0, -l * 0, 0, tief, 0.6));
  for (const zx of [2, 26, 50]) form(c, oval(zx, -12, 14, 13), gold, sh(zx + l * 14, -20, zx, -8, hell, 0.95), sh(zx, 4, zx, -10, tief, 0.6));
  c.restore();
}
/** Umriss der Wanne ohne Hahn, für Übergänge */
export const wannenUmriss = (x, y, b, n = 160) => {
  const k = b / 1000;
  const pts = [];
  for (let i = 0; i <= 30; i++) pts.push([526 * Math.cos(Math.PI + (i / 30) * Math.PI), -470 + 114 * Math.sin(Math.PI + (i / 30) * Math.PI)]);
  for (const p of [[474, -262], [340, -80], [360, 0], [230, 0], [200, -50], [-200, -50], [-230, 0], [-360, 0], [-340, -80], [-474, -262]]) pts.push(p);
  const rein = pts.map(([px, py]) => [x + px * k, y + py * k]);
  const oben = 15; // Anfang oben in der Mitte, wie rrPts()
  return resample([...rein.slice(oben), ...rein.slice(0, oben)], n);
};

export const MODELL = { x: 900, y: 806, b: 640 };
const bastelwand = () => memo('bastelwand', () => plate(W + 300, 760, (x, y) => {
  const d = Math.hypot((x - 520) / 1150, (y - 420) / 620);
  return 0.25 + 0.66 * Math.exp(-((d * 1.05) ** 2));
}, [[0, '#41386e'], [0.35, '#7a5f82'], [0.7, '#c79a80'], [1, '#f2d2a0']], { grain: 0.24, seed: 51 }));
const nachtwand = () => memo('bastelwand nacht', () => plate(W + 300, 760, (x, y) => {
  const d = Math.hypot((x - 830) / 860, (y - 330) / 470);
  return 0.06 + 0.92 * Math.exp(-((d * 1.12) ** 3.4));
}, [[0, '#080b28'], [0.3, '#181c56'], [0.62, '#6b5a92'], [1, '#f3d89c']], { grain: 0.24, seed: 52 }));
const dielen = (nacht) => art(`dielen ${nacht}`, W + 300, 520, (c) => {
  const [hell, mittel, dunkel, fuge] = nacht ? ['#c9a878', '#3a3466', '#10133c', '#070a26'] : ['#f0c48c', '#b5815c', '#6f4a50', '#4a2f42'];
  form(c, kasten(0, 0, W + 300, 520), mittel, nacht ? orb(1000, 120, 760, hell, 0.75) : sh(200, 0, 1500, 200, hell, 0.8), sh(W + 300, 0, 1500, 0, dunkel, 0.85), sh(0, 520, 0, 200, dunkel, 0.7));
  const r = prng(9);
  for (let i = -9; i <= 10; i++) { // Dielen laufen auf uns zu
    const oben = 1110 + i * 150;
    const unten = 1110 + i * 330;
    strich(c, [[oben, 0], [unten, 520]], fuge, 5);
    const v = 0.15 + 0.7 * r();
    strich(c, [[mix(oben, unten, v), 520 * v], [mix(oben + 150, unten + 330, v), 520 * v]], fuge, 4);
    for (let k = 0; k < 2; k++) { const s = r(); const w = r() * 100; strich(c, [[mix(oben + 20 + w, unten + 40 + w * 2, s * 0.6), 520 * s * 0.6], [mix(oben + 20 + w, unten + 40 + w * 2, s * 0.6 + 0.25), 520 * (s * 0.6 + 0.25)]], rgba(fuge, 0.35), 3); }
  }
});
/** Schere, Ursprung an der Niete */
export function schere(c, auf = 0.3, hell = 1) {
  for (const d of [-1, 1]) {
    c.save();
    c.rotate(d * auf);
    form(c, [[-10, d * 12], [330, d * 2], [336, 0], [330, -d * 6], [-10, -d * 12]], stufe('#38407c', '#c9d0ea', hell), sh(0, -14, 0, 8, stufe('#5a66a8', '#ffffff', hell), 0.9), sh(0, 14, 0, -2, '#5a608c', 0.7));
    form(c, [[-10, 13], [-10, -13], [-150, d * 30 - 12], [-150, d * 30 + 12]], stufe('#1c2050', '#2f3f8c', hell));
    c.save();
    Object.assign(c, { strokeStyle: stufe('#1c2050', '#2f3f8c', hell), lineWidth: 26 });
    c.beginPath();
    c.ellipse(-216, d * 46, 78, 52, d * -0.12, 0, 7);
    c.stroke();
    Object.assign(c, { strokeStyle: stufe('#2c3470', '#7f93e0', hell), lineWidth: 8 });
    c.beginPath();
    c.ellipse(-216, d * 46 - 7, 78, 52, d * -0.12, 3.4, 5.6);
    c.stroke();
    c.restore();
    c.restore();
  }
  form(c, kreis(0, 0, 13), P.g3, sh(-13, -13, 4, 4, P.g1, 0.9));
}
/** Der Zettel an der Wand: oben eine Nadel, er pendelt um sie. w, h px */
export function zettel(c, x, y, w, h, winkel, inhalt, { ton = P.paper, nadel = P.g3 } = {}) {
  c.save();
  c.translate(x, y);
  c.rotate(winkel);
  form(c, kasten(-w / 2 + 14, 2, w, h), rgba('#0b0e34', 0.5));
  form(c, [[-w / 2, -26], [w / 2, -26], [w / 2, h - 60], [w / 2 - 44, h - 26], [-w / 2, h - 26]], ton, sh(0, h, 0, h * 0.3, '#c3b190', 0.75), sh(-w / 2, -26, 0, h * 0.4, '#fffaf0', 0.7));
  form(c, [[w / 2, h - 60], [w / 2 - 44, h - 26], [w / 2 - 40, h - 66]], '#b7a585', sh(w / 2, h - 30, w / 2 - 40, h - 66, '#fff3d6', 0.7));
  inhalt?.(c);
  form(c, oval(8, 8, 17, 10), rgba('#3a2a4a', 0.4));
  form(c, kreis(0, 0, 15), nadel, sh(-15, -15, 5, 5, P.g0, 0.95), sh(15, 15, 0, 0, P.g4, 0.8));
  c.restore();
}
/** Das ganze Bild. nacht 0..1 = Raumlicht aus · strahl 0..1 = die Taschenlampe · hand 0..1 = wie weit sie im Bild ist · blatt = Zettel: Sekunden seit dem Anheften (< 0 noch nicht da) */
export function bastelbild(ctx, t, cam, { nacht = 0, strahl = 0, hand: hin = 0, blatt = -9, wanne = true, bogen = true, handBild = null }) {
  const lampe = [mix(1880, 1440, hin) + 8 * Math.sin(t * 1.1), mix(1160, 770, hin) + 6 * Math.sin(t * 1.5)];
  layer(ctx, cam, 0.6, (c) => {
    c.drawImage(bastelwand(), -150, -100);
    if (nacht > 0) { c.save(); c.globalAlpha *= nacht; c.drawImage(nachtwand(), -150, -100); c.restore(); }
    // Fensterlicht am Tag: ein schräges Feld mit Sprossen
    const tag = (1 - nacht) * 0.62;
    for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      const [x, y] = [150 + i * 172, 60 + j * 190 + i * 26];
      form(c, [[x, y], [x + 156, y + 24], [x + 156, y + 200], [x, y + 176]], rgba('#fff0c4', tag));
    }
  });
  layer(ctx, cam, 0.7, (c) => {
    form(c, kasten(-200, 606, 2400, 60), stufe('#d8b190', '#23265e', nacht), sh(0, 670, 0, 620, stufe('#8a6470', '#0b0e34', nacht), 0.8));
  });
  if (strahl > 0) layer(ctx, cam, 0.62, (c) => { // der Schatten des Modells steht als Gebirge an der Wand
    c.save();
    c.globalAlpha *= 0.92 * strahl;
    const wackel = 6 * Math.sin(t * 1.1);
    c.drawImage(wannenschatten(), -40 - wackel, 8 - 4 * Math.sin(t * 1.5), 1050, 606);
    c.restore();
  });
  layer(ctx, cam, 1, (c) => {
    c.drawImage(dielen(false), -150, 650);
    if (nacht > 0) { c.save(); c.globalAlpha *= nacht; c.drawImage(dielen(true), -150, 650); c.restore(); }
    if (bogen) form(c, BOGEN, stufe('#f0e6cf', '#8f86a8', nacht * (1 - 0.7 * strahl)), sh(1240, 0, 700, 0, stufe('#c5ac9c', '#5d5688', nacht * (1 - strahl)), 0.7), sh(900, 900, 900, 780, rgba2(strahl), 0.6));
    // Schatten des Modells auf dem Boden
    form(c, oval(MODELL.x + (nacht ? -60 * strahl : 90 * (1 - nacht)), 812, 330, 30), rgba('#2a1f4a', 0.55));
    // Papierreste, Schere, Leim
    const hell = 1 - 0.75 * nacht + 0.3 * strahl;
    for (const [x, y, w, a, f] of [[250, 850, 120, 0.4, '#f3ead6'], [402, 930, 90, -0.5, '#7ea4f0'], [1290, 838, 84, 0.9, P.g2], [1180, 936, 130, 0.2, '#f3ead6'], [120, 960, 100, -0.2, P.g2], [1420, 760, 70, 0.6, '#f3ead6']]) {
      c.save();
      c.translate(x, y);
      c.transform(1, 0, 0, 0.42, 0, 0);
      c.rotate(a);
      form(c, [[-w * 0.5, -w * 0.3], [w * 0.5, -w * 0.42], [w * 0.36, w * 0.3], [-w * 0.42, w * 0.22]], stufe('#2b2c64', f, hell), sh(w * 0.5, 0, -w * 0.2, 0, stufe('#1a1c4c', '#8f7a80', hell), 0.6));
      c.restore();
    }
    c.save();
    c.translate(480, 846);
    c.transform(1, 0, 0, 0.5, 0, 0);
    c.rotate(0.35);
    form(c, oval(-20, 34, 260, 60), rgba('#1a1440', 0.35));
    c.scale(0.8, 0.8);
    schere(c, 0.22 + 0.02 * Math.sin(t), hell);
    c.restore();
    if (wanne) papierwanne(c, MODELL.x, MODELL.y, MODELL.b, { licht: strahl > 0 ? 1 : -1, hell: clamp(1 - 0.92 * nacht + 0.92 * strahl), wasser: 0.7 });
  });
  if (blatt > 0) layer(ctx, cam, 0.62, (c) => {
    const fall = s2(lin(0, 0.32, blatt));
    zettel(c, 1500, mix(-420, 150, fall), 470, 290, blatt < 0.32 ? -0.3 * (1 - fall) : 0.12 * Math.exp(-2.6 * (blatt - 0.32)) * Math.cos(7 * (blatt - 0.32)) * -1 + 0.012 * Math.sin(t * 1.3), (q) => {
      type(q, 'WAITLIST', 0, 116, { size: 104, align: 'center', color: '#241d52' });
      type(q, 'PINNED COMMENT', 0, 184, { size: 34, font: 'sans', weight: 700, sp: 4, align: 'center', color: '#5a3f7c' });
    });
  });
  if (hin > 0) layer(ctx, cam, 1.12, (c) => {
    if (strahl > 0) { // Lichtkegel
      c.save();
      c.globalCompositeOperation = 'screen';
      const [lx, ly] = lampe;
      form(c, [[lx - 34, ly + 40], [lx + 30, ly - 44], [980, -260], [-260, 420]], null, sh(lx, ly, 700, 330, '#b98f58', 0.42 * strahl, 1.2));
      c.restore();
      halo(c, lx, ly, 230, P.g1, 0.95 * strahl);
    }
    handBild?.(c, lampe);
  });
}
const rgba2 = (s) => (s > 0.5 ? '#fff0c8' : '#f7eddb');
export const BOGEN = [[560, 742], [1262, 730], [1420, 862], [420, 880]];
const wannenschatten = () => soft('wannenschatten', 1560, 900, (c) => {
  c.save();
  c.translate(840, 900);
  c.scale(1.44, 1.3);
  c.fillStyle = '#0c1040';
  c.beginPath();
  c.ellipse(0, -400, 440, 60, 0, 0, 7);
  c.fill();
  form(c, [[-440, -400], [440, -400], [420, -230], [300, -60], [310, 40], [-310, 40], [-300, -60], [-420, -230]], '#0c1040');
  Object.assign(c, { strokeStyle: '#0c1040', lineWidth: 46 });
  c.beginPath();
  c.moveTo(290, -200);
  c.lineTo(290, -560);
  c.bezierCurveTo(290, -650, 160, -650, 160, -540);
  c.stroke();
  form(c, oval(290, -640, 78, 16), '#0c1040');
  form(c, kasten(278, -650, 24, 90), '#0c1040');
  c.restore();
}, 9, 3);

// ════ 4.32, 4.33 · Mittag im gemieteten Zimmer ════
export const ZIMMER = { wand: 5, fenster: [-3.0, 0.72, 2.75, 1.85], mikro: [1.95, 0.98, 0.62, 0.36], haufen: [-0.55, 1.2], stuhl: [1.28, 3.7], katze: [-0.17, -0.1] };
const waesche = () => art('waescheberg', 1500, 700, (c) => {
  c.translate(750, 660);
  const tuch = (p, farbe, hell, dunkel) => form(c, (q) => blob(q, p, { k: 0.8 }), farbe, sh(p[0][0] - 60, -420, p[0][0] + 260, -260, hell, 0.85), sh(560, 60, -40, -220, dunkel, 0.6));
  tuch([[-690, 10, 1], [-640, -90], [-470, -170], [-330, -330], [-130, -470], [60, -520], [220, -440], [360, -290], [520, -190], [660, -80], [700, 10, 1]], '#5a5aa6', '#a9acdf', '#2a2a66');
  tuch([[-560, -40], [-420, -200], [-250, -330], [-90, -300], [-60, -160], [-200, -20], [-420, 6]], '#ece0c8', '#fffaf0', '#a08fa4');
  tuch([[-120, -300], [40, -510], [200, -450], [300, -290], [190, -170], [20, -190]], '#7fa0dc', '#dbe6ff', '#3a4a92');
  tuch([[120, -250], [330, -300], [520, -170], [640, -30], [430, 4], [210, -60]], '#c9b8dc', '#f6eefc', '#6a5a96');
  tuch([[-260, -150], [-60, -230], [170, -170], [260, -40], [40, 6], [-240, 2]], '#3f7f8e', '#a7dbe0', '#1d4558');
  tuch([[-680, 0], [-600, -90], [-430, -110], [-300, -30], [-380, 8], [-600, 10]], '#8f86c4', '#dcd8f8', '#4a4288');
  tuch([[280, -40], [420, -130], [610, -90], [690, 0], [520, 12], [330, 10]], '#f2e6cc', '#fffdf4', '#a8937f');
  // Hemd mit Kragen und Knöpfen, ein Ärmel hängt herunter
  tuch([[-30, -500], [70, -560], [150, -520], [220, -380], [260, -230], [200, -200], [130, -330], [100, -210], [-70, -250], [-90, -400]], '#f7f1e2', '#ffffff', '#a59cc0');
  strich(c, [[60, -520], [40, -400], [30, -250]], '#a59cc0', 5);
  for (const y of [-470, -400, -330, -270]) form(c, kreis(56 - (y + 470) * -0.1, y, 8), '#6a5a96');
  // Falten
  for (const [a, b, d] of [[[-480, -140], [-360, -200], [-240, -210]], [[-420, -60], [-330, -120], [-240, -120]], [[180, -400], [260, -330], [290, -270]], [[330, -230], [430, -180], [520, -90]], [[-160, -120], [-20, -170], [120, -130]], [[-120, -60], [20, -100], [160, -70]]]) {
    c.save();
    Object.assign(c, { strokeStyle: 'rgba(38,34,96,.42)', lineWidth: 8, lineCap: 'round' });
    c.beginPath();
    blob(c, [a, b, d], { close: false, k: 1 });
    c.stroke();
    c.restore();
  }
  // Ringelsocke hängt über die Kante
  const socke = [[360, -330], [420, -350], [450, -250], [530, -200], [560, -150], [510, -120], [420, -170], [380, -240]];
  form(c, (q) => blob(q, socke, { k: 0.8 }), '#ece0c8', (q) => { for (let i = 0; i < 7; i++) strich(q, [[330 + i * 34, -380 + i * 26], [470 + i * 34, -400 + i * 40]], '#3f7f8e', 13); }, sh(560, -100, 420, -260, '#6a5a96', 0.6));
}, 1.35);
/** Eine Katze von hinten, sitzend. Ursprung am Boden, Einheiten 1000 = Höhe */
function katze(c, t) {
  const ohr = 6 * Math.max(0, Math.sin(t * 2.3)) ** 6;
  const schwanz = Math.sin(t * 1.9);
  c.save();
  Object.assign(c, { strokeStyle: '#191744', lineWidth: 92, lineCap: 'round' });
  c.beginPath();
  c.moveTo(-160, -60);
  c.bezierCurveTo(-420, -20, -560, -120, -600 + 40 * schwanz, -330 - 40 * schwanz);
  c.stroke();
  c.restore();
  form(c, (q) => blob(q, [[-330, 0, 1], [-350, -170], [-280, -400], [-170, -590], [0, -640], [170, -590], [280, -400], [350, -170], [330, 0, 1]], { k: 0.8 }), '#191744', sh(-380, -300, -190, -260, '#e9b87a', 0.75), sh(0, 40, 0, -200, '#0b0c2c', 0.8));
  form(c, (q) => blob(q, [[-190, -700], [-215, -830], [-225, -1010 - ohr, 1], [-110, -920], [0, -935], [110, -920], [225, -1010, 1], [215, -830], [190, -700], [100, -590], [-100, -590]], { k: 0.8 }), '#201d52', sh(-240, -800, -90, -780, '#f2c98e', 0.8), sh(0, -560, 0, -720, '#0b0c2c', 0.6));
}
/** Das Zimmer. S = stage() der Kamera · uhr 0 = 11:59, 1 = 12:00 · wind = Zeit für die Blätter draußen */
export function zimmermittag(ctx, t, S, { uhr = 0 }) {
  const Z = ZIMMER.wand;
  const k = S.k(Z);
  const r = (x, y, w, h) => { const [px, py] = S.pt(x, y + h, Z); return [px, py, w * k, h * k]; };
  // Rückwand
  const [, wy] = S.pt(-6, 3.4, Z);
  const boden = S.Y(0, Z);
  const [fx, fy, fw, fh] = r(...ZIMMER.fenster);
  form(ctx, kasten(-2 * W, Math.min(wy, -H), 5 * W, boden - Math.min(wy, -H)), '#c79f8e', sh(fx + fw * 0.5, 0, fx + fw + 3.6 * k, 0, '#f6d9ac', 0.95), sh(S.X(5, Z), 0, S.X(2.4, Z), 0, '#7a5f82', 0.8), sh(S.X(-5, Z), 0, S.X(-3, Z), 0, '#7a5f82', 0.8));
  // Fenster: Himmel, Eukalyptus, Jalousie
  const luft = 0.03 * k;
  form(ctx, kasten(fx - 0.09 * k, fy - 0.09 * k, fw + 0.18 * k, fh + 0.2 * k), '#fff4dc', sh(0, fy + fh + 0.12 * k, 0, fy + fh, '#b98f78', 0.8));
  form(ctx, kasten(fx, fy, fw, fh), '#9fd0e8', sh(0, fy, 0, fy + fh, '#5c9fd8', 0.9), sh(0, fy + fh, 0, fy + fh * 0.5, '#fff3cf', 0.9), (c) => {
    const w = wuerfel('eukalyptus', 71, 90);
    for (const [ax, ay, bx, by] of [[0.95, 0, 0.55, 0.42], [0.8, 0, 0.32, 0.3], [1, 0.22, 0.72, 0.7]]) strich(c, [[fx + ax * fw, fy + ay * fh], [fx + bx * fw, fy + by * fh]], '#8a7a86', 0.03 * k);
    for (let i = 0; i < 44; i++) {
      const [ax, ay] = [fx + (0.18 + 0.82 * w[i]) * fw, fy + (0.04 + 0.66 * w[i + 44] * w[i]) * fh];
      const winkel = 1.3 + 0.5 * (w[(i * 7) % 88] - 0.5) + 0.22 * Math.sin(t * 1.7 + i);
      const l = 0.17 * k;
      form(c, (q) => q.ellipse(ax + 4 * Math.sin(t * 1.3 + i), ay, l, l * 0.2, winkel, 0, 7), i % 3 ? '#5f8f80' : '#86b39a');
    }
    for (let i = 0; i < 13; i++) form(c, kasten(fx, fy + ((i + 0.2) / 13) * fh, fw, luft), i % 2 ? '#fff6e0' : '#f4e4c4');
    form(c, kasten(fx + fw / 2 - 0.02 * k, fy, 0.045 * k, fh), '#fff4dc');
  });
  halo(ctx, fx + fw / 2, fy + fh / 2, 2.2 * k, '#ffe9b8', 0.5);
  // Boden mit den Streifen der Jalousie
  form(ctx, [[-2 * W, boden], [3 * W, boden], [3 * W, 2 * H], [-2 * W, 2 * H]], '#a9795f', sh(0, boden, 0, H, '#c99a74', 0.7), sh(W, H, W * 0.6, boden, '#5f4566', 0.8), sh(-100, H, 400, boden, '#6f4d62', 0.5));
  ctx.save();
  for (let i = -14; i <= 14; i++) strich(ctx, [S.fl(i * 0.5, Z), S.fl(i * 0.5, 0.2 - S.d * 0.8)], 'rgba(80,48,72,.35)', 3);
  for (let i = 0; i < 13; i++) {
    const [z0, z1] = [4.4 - i * 0.3, 4.4 - i * 0.3 - 0.17];
    if (z1 < 0.5 - S.d) break;
    const schub = 0.55 + i * 0.13;
    form(ctx, [S.fl(-2.5 + schub, z0), S.fl(-0.55 + schub, z0), S.fl(-0.55 + schub + 0.07, z1), S.fl(-2.5 + schub + 0.07, z1)], `rgba(255,236,186,${0.86 - i * 0.02})`);
  }
  ctx.restore();
  form(ctx, kasten(-2 * W, boden - 0.12 * k, 5 * W, 0.12 * k), '#e9cba6', sh(S.X(4, Z), 0, S.X(1, Z), 0, '#8a6a86', 0.7));
  // Anrichte und Mikrowelle
  const [ax, ay] = S.pt(1.55, 0.98, 4.5);
  const ka = S.k(4.5);
  form(ctx, kasten(ax, ay, 2.4 * ka, 0.98 * ka), '#4a5a9c', sh(ax, 0, ax + 1.6 * ka, 0, '#8f9fd8', 0.8), sh(0, ay + ka, 0, ay + 0.4 * ka, '#262a62', 0.8));
  for (const d of [0, 0.8]) strich(ctx, [[ax + (0.8 + d) * ka, ay + 0.1 * ka], [ax + (0.8 + d) * ka, ay + 0.96 * ka]], '#2c3474', 0.018 * ka);
  form(ctx, kasten(ax - 0.05 * ka, ay - 0.06 * ka, 2.5 * ka, 0.08 * ka), '#f3e3c4', sh(0, ay + 0.03 * ka, 0, ay - 0.03 * ka, '#a88a86', 0.7));
  const [mx, my, mw, mh] = mikroFeld(S);
  form(ctx, rund(mx, my, mw, mh, 0.03 * ka), '#23265c', sh(mx, 0, mx + mw * 0.5, 0, '#5f6fb8', 0.7));
  form(ctx, rund(mx + 0.05 * mw, my + 0.12 * mh, 0.5 * mw, 0.74 * mh, 0.02 * ka), '#12143c', sh(mx, my, mx + 0.4 * mw, my + mh, '#3d4684', 0.7));
  const [ux, uy, uw, uh] = uhrFeld(S);
  form(ctx, rund(ux - uw / 2, uy - uh / 2, uw, uh, uh * 0.12), '#0a0b26');
  halo(ctx, ux, uy, uw * 0.9, P.amber, 0.35 + 0.4 * Math.exp(-(((uhr - 0.5) / 0.4) ** 2)) + 0.05 * Math.sin(t * 5));
  ctx.save();
  ctx.beginPath();
  ctx.rect(ux - uw / 2, uy - uh / 2, uw, uh);
  ctx.clip();
  const gr = uh * 0.86;
  type(ctx, '11:59', ux, uy + gr * 0.34 - uhr * uh, { size: gr, align: 'center', color: P.g1 });
  type(ctx, '12:00', ux, uy + gr * 0.34 + (1 - uhr) * uh, { size: gr, align: 'center', color: P.g1 });
  ctx.restore();
  // du auf dem Stuhl, verkehrt herum, den Blick zur Uhr
  const [sx, sz] = ZIMMER.stuhl;
  const [px, py] = S.pt(sx, 0, sz);
  const ks = S.k(sz);
  const h = 1.72 * ks;
  form(ctx, [[px - 0.34 * ks, py], [px + 0.2 * ks, py], [px + 0.9 * ks, py + 0.16 * ks], [px + 0.2 * ks, py + 0.18 * ks]], 'rgba(70,40,72,.5)');
  const lehne = px + 0.2 * h;
  for (const dx of [-0.2 * h, lehne - px - 0.02 * h]) form(ctx, kasten(px + dx, py - 0.26 * h, 0.022 * h, 0.26 * h), '#3a2c58', sh(px + dx, 0, px + dx + 0.02 * h, 0, '#d8a87c', 0.7));
  form(ctx, rund(px - 0.24 * h, py - 0.275 * h, 0.46 * h, 0.028 * h, 4), '#6f5478', sh(0, py - 0.28 * h, 0, py - 0.25 * h, '#f0c998', 0.8));
  personS(ctx, px, py, h, { t, sit: 1, look: LOOK.yellow, arms: 'desk', l: 0.95, r: 0.2, nod: 0.1 + 0.12 * uhr + 0.03 * Math.sin(t * 1.4) });
  form(ctx, rund(lehne - 0.02 * h, py - 0.53 * h, 0.03 * h, 0.27 * h, 4), '#3a2c58', sh(lehne - 0.02 * h, 0, lehne + 0.01 * h, 0, '#d8a87c', 0.7));
  form(ctx, rund(lehne - 0.035 * h, py - 0.545 * h, 0.06 * h, 0.03 * h, 5), '#6f5478', sh(0, py - 0.55 * h, 0, py - 0.52 * h, '#f0c998', 0.8));
  // der Wäscheberg
  const [hx, hy] = S.pt(ZIMMER.haufen[0], 0, ZIMMER.haufen[1]);
  const kh = S.k(ZIMMER.haufen[1]);
  form(ctx, [[hx - 1.0 * kh, hy - 4], [hx + 1.02 * kh, hy - 4], [hx + 1.7 * kh, hy + 0.2 * kh], [hx - 0.2 * kh, hy + 0.24 * kh]], 'rgba(62,36,72,.5)');
  ctx.save();
  ctx.translate(hx, hy + 0.03 * kh);
  ctx.scale((2.2 * kh) / 1500, (2.2 * kh) / 1500 * (1 + 0.006 * Math.sin(t * 1.1)));
  ctx.drawImage(waesche(), -750, -660, 1500, 700);
  ctx.restore();
  // die Katze direkt vor uns
  const [cx, cz] = ZIMMER.katze;
  if (cz + S.d > 0.35) scaled(ctx, ...S.pt(cx, 0, cz), (0.42 * S.k(cz)) / 1000, (c) => katze(c, t));
}
const mikroFeld = (S) => {
  const [x, y] = S.pt(ZIMMER.mikro[0], ZIMMER.mikro[1] + ZIMMER.mikro[3] + 0.05, 4.55);
  const k = S.k(4.55);
  return [x, y, ZIMMER.mikro[2] * k, ZIMMER.mikro[3] * k];
};
/** Das Feld mit der Uhrzeit [Mitte x, Mitte y, Breite, Höhe] */
export const uhrFeld = (S) => {
  const [x, y, w, h] = mikroFeld(S);
  return [x + 0.78 * w, y + 0.33 * h, 0.38 * w, 0.32 * h];
};

// ════ 4.34 · der Stromzähler ════
export const ANZEIGE = [1372, 300, 470, 170];
const ziegel = () => art('zaehlerwand', W + 300, H + 200, (c) => {
  form(c, kasten(0, 0, W + 300, H + 200), '#b98a7c');
  const w = wuerfel('ziegel', 81, 700);
  let i = 0;
  for (let y = 0; y < 27; y++) for (let x = -1; x < 14; x++) {
    const v = w[i++ % 700];
    form(c, rund(x * 164 + (y % 2) * 82 + 4, y * 48 + 4, 156, 40, 4), mixHex('#c99682', v > 0.5 ? '#e0b090' : '#a9778a', Math.abs(v - 0.5) * 1.1));
  }
  form(c, kasten(0, 0, W + 300, H + 200), null, sh(300, -100, 1300, 1000, '#ffe6b4', 0.62), sh(W + 400, H + 300, 1500, 600, '#4a3568', 0.75), sh(-100, 1300, 100, 1000, '#5a4070', 0.5));
});
const laubschatten = () => soft('laubschatten', 1300, 1000, (c) => {
  const w = wuerfel('laub', 91, 200);
  for (let i = 0; i < 66; i++) form(c, (q) => q.ellipse(80 + 1120 * w[i] * w[i + 66], 60 + 760 * w[i + 66], 76, 17, 1.2 + 0.7 * (w[i + 120] - 0.5), 0, 7), '#4a3568');
  strich(c, [[0, 0], [420, 260], [700, 330]], '#4a3568', 20);
  strich(c, [[0, 160], [300, 470]], '#4a3568', 16);
}, 10, 3);
/** preis = Stand der rollenden Ziffern in Umdrehungen (0 = steht auf 0.00) · dreht = Winkel der Scheibe · frei, stunden = 0..1 die Schrift · anteil = wie viel der drei Stunden schon läuft */
export function zaehlerbild(ctx, t, cam, { preis = 0, dreht = 0, frei = 0, stunden = 0, }) {
  layer(ctx, cam, 0.8, (c) => {
    c.drawImage(ziegel(), -150, -100);
    c.save();
    c.globalAlpha *= 0.5;
    c.translate(-140, -110);
    c.rotate(0.03 * Math.sin(t * 1.2));
    c.drawImage(laubschatten(), 0, 0, 1300 + 24 * Math.sin(t * 0.9), 1000);
    c.restore();
  });
  layer(ctx, cam, 1, (c) => {
    const auf = '#3a1f52';
    c.save();
    if (frei > 0) {
      type(c, 'FREE', 126, 500, { size: 430, color: auf, a: s2(lin(0, 0.3, frei)) });
    }
    c.restore();
    if (stunden > 0) type(c, '12 TO 3', 140, 660, { size: 150, color: auf, a: s2(stunden) });
    type(c, 'SOUTH AUSTRALIA', 146, 736, { size: 34, font: 'sans', weight: 700, sp: 7, color: auf, a: s2(stunden) });
    // Schlagschatten des Kastens
    form(c, [[1090, 70], [1660, 70], [1760, 190], [1760, 1100], [1200, 1100], [1090, 960]], rgba('#3a2458', 0.5));
    form(c, kasten(1330, -200, 90, 300), '#7f86b0', sh(1320, 0, 1390, 0, '#d9def2', 0.9), sh(1430, 0, 1390, 0, '#3d4478', 0.8));
    form(c, kasten(1330, 880, 90, 400), '#7f86b0', sh(1320, 0, 1390, 0, '#d9def2', 0.9), sh(1430, 0, 1390, 0, '#3d4478', 0.8));
    form(c, rund(1076, 60, 592, 860, 60), '#8d93bd', sh(1070, 60, 1400, 500, '#eef0fb', 0.92), sh(1680, 940, 1400, 520, '#3d4478', 0.85));
    form(c, rund(1112, 96, 520, 788, 40), '#aab0d4', sh(1640, 900, 1300, 400, '#5a6198', 0.8), sh(1100, 90, 1300, 330, '#ffffff', 0.6));
    for (const [x, y] of [[1140, 124], [1604, 124], [1140, 856], [1604, 856]]) { form(c, kreis(x, y, 13), '#5a6198', sh(x - 13, y - 13, x + 5, y + 5, '#e8ebfa', 0.9)); strich(c, [[x - 8, y - 5], [x + 8, y + 5]], '#2a2f64', 4); }
    // Anzeige
    const [ax, ay, aw, ah] = ANZEIGE;
    form(c, rund(ax - aw / 2 - 14, ay - ah / 2 - 14, aw + 28, ah + 28, 22), '#3d4478', sh(0, ay + ah, 0, ay, '#c9cfec', 0.7));
    form(c, rund(ax - aw / 2, ay - ah / 2, aw, ah, 12), '#14163c', sh(0, ay - ah / 2, 0, ay + 10, '#05061c', 0.8));
    halo(c, ax, ay, 420, P.amber, 0.28 + 0.4 * frei);
    c.save();
    c.beginPath();
    c.rect(ax - aw / 2, ay - ah / 2, aw, ah);
    c.clip();
    type(c, '$', ax - 196, ay + 56, { size: 160, color: P.g1 });
    type(c, '.', ax - 18, ay + 56, { size: 160, color: P.g1 });
    [[ax - 84, 0], [ax + 58, 1], [ax + 146, 4]].forEach(([dx, tempo], i) => {
      const stand = preis * tempo;
      const voll = Math.floor(stand);
      const rest = stand - voll;
      const z = (n) => String(((n % 10) + 10) % 10);
      type(c, z(voll), dx, ay + 56 + rest * ah, { size: 160, align: 'center', color: P.g1 });
      type(c, z(voll + 1), dx, ay + 56 - (1 - rest) * ah, { size: 160, align: 'center', color: P.g1 });
    });
    c.restore();
    type(c, 'PER KILOWATT-HOUR', ax, ay + 134, { size: 26, font: 'sans', weight: 700, sp: 4, align: 'center', color: '#3a2a5c' });
    // die Scheibe, die sonst mitläuft
    const sy = 640;
    form(c, rund(1158, 486, 428, 316, 26), '#23265c', sh(1158, 486, 1400, 700, '#4a5290', 0.7));
    form(c, oval(ax, sy + 16, 178, 40), '#2a2f64');
    form(c, oval(ax, sy, 178, 40), '#c3c9e6', sh(ax - 178, sy, ax + 60, sy, '#ffffff', 0.9), sh(ax + 178, sy, ax + 40, sy, '#5a6198', 0.8));
    for (let i = 0; i < 24; i++) {
      const a = dreht + (i / 24) * 2 * Math.PI;
      if (Math.sin(a) < -0.02) continue;
      const breit = i === 0 ? 9 : 3;
      strich(c, [[ax + 178 * Math.cos(a), sy + 40 * Math.sin(a) + 1], [ax + 178 * Math.cos(a), sy + 40 * Math.sin(a) + 14]], i === 0 ? P.g2 : '#8088b8', breit);
    }
    form(c, oval(ax, sy, 20, 6), '#3d4478');
    form(c, kasten(ax - 8, 500, 16, 140), '#8088b8', sh(ax - 8, 0, ax + 4, 0, '#ffffff', 0.8));
    strich(c, [[1180, 510], [1300, 510]], 'rgba(255,255,255,.32)', 12);
    strich(c, [[1180, 540], [1240, 540]], 'rgba(255,255,255,.32)', 12);
  });
  // du, winzig davor
  layer(ctx, cam, 1.05, (c) => {
    form(c, kasten(-300, 930, 2600, 400), '#d8ac86', sh(400, 900, 1400, 1100, '#ffe3b0', 0.7), sh(2100, 1100, 1300, 940, '#5a4070', 0.8));
    form(c, [[884, 992], [912, 992], [1170, 1040], [1130, 1048]], rgba('#4a2f5c', 0.6));
    personF(c, 900, 994, 236, { t, back: 1, look: LOOK.yellow, l: 1, r: 0.15, turn: 0.4, nod: 0.6 });
  });
}

// ════ 4.35 · das Meer aus Solarplatten ════
export const MEER = { breit: 6.6, tief: 6.4, spalten: 12, reihen: 24, fern: 90 };
const meerhimmel = () => memo('meer himmel', () => plate(W + 300, 620, (x, y) => {
  const d = Math.hypot((x - 1110) / 1100, (y - 120) / 560);
  return 0.1 + 0.9 * Math.exp(-((d * 1.25) ** 1.6));
}, [[0, '#2f7fc4'], [0.35, '#79bfe2'], [0.68, '#f3e2b4'], [1, '#fffbe2']], { grain: 0.2, seed: 61 }));
/**
 * Von schräg oben über die Dächer. S = Kamera, kipp(X, Z) 0..1 = liegt flach … schaut zum Licht, fluss = Zeit, die das Gold schon läuft, voll 0..1 = wie hell die Straßen sind
 */
export function solarmeer(ctx, t, S, { kipp, fluss = 0, voll = 0, sonne = 1 }) {
  const yh = S.yh;
  ctx.drawImage(meerhimmel(), -150, yh - 560);
  halo(ctx, 1110, yh - 215, 620, '#fff6cc', 0.9 * sonne);
  form(ctx, kreis(1110, yh - 215, 78), '#fffef2');
  const rand = S.Y(0, MEER.fern * MEER.tief) + 6;
  form(ctx, (c) => blob(c, [[-100, rand, 1], [-100, yh - 40], [300, yh - 64], [700, yh - 30], [1200, yh - 58], [1700, yh - 24], [2100, yh - 60], [2100, rand, 1]]), '#7aa8c0', sh(0, rand, 0, yh - 40, '#d9d2b0', 0.7));
  form(ctx, [[-60, yh], [W + 60, yh], [W + 60, H + 200], [-60, H + 200]], '#6a4f7c', sh(0, yh, 0, yh + 330, '#f0cf98', 0.95), sh(0, H + 60, 0, 620, '#3a2c62', 0.8));
  const { breit, tief, spalten, reihen } = MEER;
  const nah = 0.9 - S.d;
  // Straßen: längs auf uns zu und quer dazwischen, darin läuft das Gold in die Tiefe
  const gold = (a) => `rgba(255,206,92,${a})`;
  const fuss = (X, Z) => S.fl(X, Math.max(Z, nah));
  const weit = 900;
  for (let j = MEER.fern; j >= reihen; j--) { // ganz hinten nur noch Bänder aus Platten
    const Z = j * tief;
    const dunst = clamp(lin(26, 330, Z + S.d));
    form(ctx, [fuss(-W, Z), fuss(W, Z), S.pt(W, 3.4, Z + 2), S.pt(-W, 3.4, Z + 2)], mixHex(mixHex('#2c5fbe', '#f0d9a2', dunst), '#fff0c0', 0.25 * Math.max(0, Math.sin(t * 1.7 - j * 0.6))));
  }
  for (let i = -spalten; i <= spalten + 1; i++) {
    const X = (i - 0.5) * breit;
    form(ctx, [fuss(X - 1.05, nah), fuss(X + 1.05, nah), fuss(X + 1.05, weit), fuss(X - 1.05, weit)], '#4a3668');
    if (voll > 0) form(ctx, [fuss(X - 0.8, nah), fuss(X + 0.8, nah), fuss(X + 0.8, weit), fuss(X - 0.8, weit)], gold(0.92 * voll));
  }
  for (let j = 0; j < reihen; j++) {
    const Z = (j - 0.12) * tief;
    if (Z + S.d < 1.2) continue;
    const da = clamp(voll * 1.2 - j * 0.004);
    if (da > 0) form(ctx, [fuss(-90, Z - 0.75), fuss(90, Z - 0.75), fuss(90, Z + 0.5), fuss(-90, Z + 0.5)], gold(0.85 * da));
  }
  if (voll > 0) for (let i = -spalten; i <= spalten + 1; i++) { // helle Wellen im Gold
    const X = (i - 0.5) * breit;
    for (let n = 0; n < 15; n++) {
      const z = ((n * 7.7 + fluss * 13 + i * 2.9) % 115) + nah;
      if (z + S.d < 1) continue;
      const l = 2.1;
      form(ctx, [fuss(X - 0.35, z), fuss(X, z - l * 0.4), fuss(X + 0.45, z), fuss(X + 0.3, z + l), fuss(X - 0.15, z + l * 1.1)], `rgba(255,251,226,${0.9 * voll})`);
    }
  }
  // Häuser von hinten nach vorn
  const w = wuerfel('meer', 101, 1000);
  for (let j = reihen - 1; j >= 0; j--) {
    const Z = j * tief;
    if (Z + S.d < 2.2) continue;
    const dunst = clamp(lin(26, 120, Z + S.d) * 0.85);
    const k = S.k(Z);
    for (let i = -spalten; i <= spalten; i++) {
      const X = i * breit;
      const [sx] = S.pt(X, 0, Z);
      if (sx < -2.6 * k - 40 || sx > W + 2.6 * k + 40) continue;
      const v = w[(i + 40) * 13 + j * 31 - Math.floor(((i + 40) * 13 + j * 31) / 1000) * 1000];
      const a = kipp(X, Z);
      const hoch = 1.9 + 0.5 * v;
      const [b, t0, t1] = [1.98, Z + 0.35, Z + 3.7];
      const wandton = mixHex(v > 0.5 ? '#efd9b8' : '#d9b6a4', '#f3dcaa', dunst);
      const vorn = [S.pt(X - b, hoch, t0), S.pt(X + b, hoch, t0), S.pt(X + b, 0, t0), S.pt(X - b, 0, t0)];
      const seiteLinks = X > S.x;
      const kx = seiteLinks ? X - b : X + b;
      form(ctx, [S.pt(kx, hoch, t0), S.pt(kx, hoch, t1), S.pt(kx, 0, t1), S.pt(kx, 0, t0)], mixHex('#6f5078', '#dcbf9c', dunst));
      form(ctx, vorn, wandton);
      if (k > 34) {
        const glas = mixHex('#4a4a86', '#c9b290', dunst);
        for (const d of [-1.15, 0.35]) form(ctx, [S.pt(X + d, hoch * 0.78, t0), S.pt(X + d + 0.8, hoch * 0.78, t0), S.pt(X + d + 0.8, hoch * 0.3, t0), S.pt(X + d, hoch * 0.3, t0)], glas);
      }
      // Dach, flach nach hinten steigend
      const first = hoch + 1.0;
      form(ctx, [S.pt(X - b - 0.15, hoch, t0 - 0.2), S.pt(X + b + 0.15, hoch, t0 - 0.2), S.pt(X + b + 0.15, first, t1), S.pt(X - b - 0.15, first, t1)], mixHex(v > 0.4 ? '#8a5570' : '#6a4a78', '#d9b48c', dunst));
      // Platte: dreht sich um ihre Unterkante
      const winkel = mix(0.06, 0.86, a);
      const lang = 3.1;
      const pb = 1.78;
      const [y0, z0] = [hoch + 0.18, t0 + 0.05];
      const [y1, z1] = [y0 + lang * Math.sin(winkel), z0 + lang * Math.cos(winkel)];
      const ecken = [S.pt(X - pb, y0, z0), S.pt(X + pb, y0, z0), S.pt(X + pb, y1, z1), S.pt(X - pb, y1, z1)];
      const blitz = Math.exp(-(((a - 0.72) / 0.2) ** 2)) * (a < 0.999 ? 1 : 0) + 0.16 * Math.max(0, Math.sin(t * 1.9 - Z * 0.16 + X * 0.1)) * a;
      const blau = mixHex(mixHex('#1a2568', '#2f6fd0', a), '#e9d6a4', dunst * 0.8);
      form(ctx, ecken, mixHex(blau, '#fff6cf', clamp(blitz)), k > 40 && sh(...ecken[3], ...ecken[1], '#bfe0ff', 0.55 * a));
      if (k > 22) {
        ctx.save();
        ctx.strokeStyle = `rgba(220,236,255,${(0.5 * (1 - dunst)).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.8, k * 0.028);
        ctx.beginPath();
        const auf = (u, v2) => [mix(mix(ecken[0][0], ecken[1][0], u), mix(ecken[3][0], ecken[2][0], u), v2), mix(mix(ecken[0][1], ecken[1][1], u), mix(ecken[3][1], ecken[2][1], u), v2)];
        for (const u of [1 / 4, 2 / 4, 3 / 4]) { ctx.moveTo(...auf(u, 0)); ctx.lineTo(...auf(u, 1)); }
        for (const v2 of [1 / 3, 2 / 3]) { ctx.moveTo(...auf(0, v2)); ctx.lineTo(...auf(1, v2)); }
        ctx.stroke();
        ctx.restore();
        strich(ctx, ecken, `rgba(235,240,255,${(0.7 * (1 - dunst)).toFixed(3)})`, Math.max(1, k * 0.045), { zu: true });
      }
      if (voll > 0 && k > 12) { // Gold läuft vom Dach hinunter in die Straße
        const u = clamp(voll * 1.4 - Z * 0.006);
        const [gx, gy] = [X + b - 0.3, t0 - 0.22];
        strich(ctx, [S.pt(gx, hoch + 0.1, gy), S.pt(gx, mix(hoch, 0, u), gy), ...(u > 0.98 ? [fuss(X + breit / 2, gy)] : [])], `rgba(255,222,120,${(0.95 * u).toFixed(3)})`, Math.max(1, 0.13 * k));
      }
    }
  }
  halo(ctx, 1110, yh - 60, 1250, '#ffe7a8', 0.42 * sonne, { flat: 0.34 });
}
/** Das Feld einer Platte auf dem Schirm, für Übergänge */
export const platteFeld = (S, X, Z) => {
  const [x0, y0] = S.pt(X - 1.78, 2.2, Z + 0.4);
  const [x1] = S.pt(X + 1.78, 2.2, Z + 0.4);
  const [, y1] = S.pt(X, 4.6, Z + 2.4);
  return [(x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y0 - y1];
};

// ════ 4.36 bis 4.38 · Trommel, Sprüharm, Steckerleiste: ein Rund, das sich verwandelt ════
const RUND = { x: 960, y: 500 };
const blech = () => memo('trommelblech', () => plate(1800, 1800, (x, y) => {
  const [dx, dy] = [x - 900, y - 900];
  const r = Math.hypot(dx, dy) / 900;
  const w = Math.atan2(dy, dx);
  return clamp(0.2 + 0.62 * Math.exp(-(((r - 0.42) / 0.34) ** 2)) + 0.12 * Math.cos(w * 2 + 0.8) * lin(0.3, 0.8, r));
}, [[0, '#1b1e52'], [0.35, '#4a5398'], [0.7, '#9aa5d6'], [1, '#eef0ff']], { grain: 0.24, seed: 111 }));
export const SOCKE = [[-60, -210], [58, -214], [66, -40], [96, 20], [190, 70], [214, 130], [160, 176], [60, 160], [-40, 90], [-70, 0]];
/** Ein Wäschestück in Einheiten von etwa 200 */
function stueck(c, art2, farbe, hell, dunkel) {
  if (art2 === 'socke') {
    form(c, (q) => blob(q, SOCKE, { k: 0.8 }), farbe, (q) => { for (let i = 0; i < 4; i++) form(q, kasten(-120, -190 + i * 48, 260, 22), dunkel); }, sh(-90, -40, 50, 0, hell, 0.8), sh(230, 180, 60, 40, dunkel, 0.5));
    form(c, rund(-68, -226, 134, 44, 14), hell);
  } else {
    form(c, (q) => blob(q, [[-60, -170], [60, -170], [180, -120], [230, 20], [150, 50], [110, -20], [120, 190], [0, 214], [-120, 190], [-110, -20], [-150, 50], [-230, 20], [-180, -120]], { k: 0.6 }), farbe, sh(-220, -120, 40, 0, hell, 0.85), sh(220, 200, 20, 20, dunkel, 0.6));
    strich(c, [[-10, -160], [0, 190]], dunkel, 6);
  }
}
/**
 * m1 0..1 = Trommel → Geschirrspüler · m2 0..1 = Sprüharm → Steckerleiste · winkel = Drehung · wurf = Sekunden, seit die Wäsche fällt · telefon(i) 0..1 = Telefon i fährt ein
 */
export function maschinenbild(ctx, t, cam, { m1 = 0, m2 = 0, winkel = 0, von = 0, wurf = 0, telefon = () => 0 }) {
  const { x: X, y: Y } = RUND;
  if (m2 < 1) {
    layer(ctx, cam, 0.9, (c) => {
      const gross = 1 + 0.35 * m2;
      c.save();
      c.translate(X, Y);
      c.save();
      c.rotate(winkel);
      c.scale(gross, gross);
      c.drawImage(blech(), -1250, -1250, 2500, 2500);
      c.restore();
      flaeche2(c, stufe('#1c2b66', '#2b6f8e', m1), 0.3 + 0.34 * m1);
      // Löcher der Trommel, von der Tür aus nach vorn größer
      const loch = 1 - s2(lin(0, 0.5, m1));
      if (loch > 0) for (let ring = 0; ring < 7; ring++) {
        const r = 330 * 1.2 ** ring;
        for (let i = 0; i < 36; i++) {
          const w = winkel + ((i + (ring % 2) / 2) / 36) * 2 * Math.PI;
          const [px, py] = [r * Math.cos(w), r * Math.sin(w)];
          if (Math.abs(px) > 1080 || Math.abs(py) > 660) continue;
          form(c, oval(px, py, r * 0.02 * loch, r * 0.034 * loch, w + Math.PI / 2), '#101440');
        }
      }
      // Teller im Korb, sternförmig um den Arm
      const teller = s2(lin(0.12, 0.85, m1));
      if (teller > 0) for (let i = 0; i < 26; i++) {
        const w = (i / 26) * 2 * Math.PI + 0.12;
        const r = (590 + 60 * (i % 2)) * mix(1.7, 1, teller) * (1 + 1.1 * m2);
        c.save();
        c.translate(r * 1.28 * Math.cos(w), r * 0.82 * Math.sin(w));
        c.rotate(w + 0.5);
        form(c, oval(8, 10, 128, 40), rgba('#0d2444', 0.5));
        form(c, oval(0, 0, 128, 40), i % 3 ? '#e9e6f4' : '#a9c4e8', sh(-130, 0, 40, 0, '#ffffff', 0.85), sh(130, 0, 20, 0, '#5a6fa8', 0.8));
        form(c, oval(0, -2, 88, 24), i % 3 ? '#cfd2ea' : '#86a8dc', sh(80, 20, -40, -10, '#ffffff', 0.7));
        c.restore();
      }
      c.restore();
    });
    // Blick aus der Trommel hinaus in den Raum
    const tuer = 1 - s2(lin(0.1, 0.72, m1));
    if (tuer > 0) layer(ctx, cam, 0.7, (c) => {
      const r = 292 * tuer;
      form(c, kreis(X, Y, r + 34 * tuer), '#2a2f6c', sh(X - r, Y - r, X + 60, Y + 60, '#dfe4ff', 0.85), sh(X + r, Y + r, X, Y, '#121540', 0.8));
      form(c, kreis(X, Y, r), '#f2cf9c', sh(X - r, Y - r, X + r * 0.6, Y + r * 0.5, '#fff3cf', 0.95), (q) => {
        for (let i = 0; i < 5; i++) form(q, kasten(X - 300, Y - 250 + i * 34, 190, 17), '#ffffff');
        form(q, kasten(X - 400, Y + 150, 900, 300), '#a9705c', sh(X, Y + 150, X, Y + 300, '#6f4566', 0.8));
        personF(q, X + 46, Y + 520, 820, { t, look: LOOK.yellow, arms: 'reach', raise: 0.2 + 0.12 * Math.sin(t * 3), l: 1, r: 0.3, nod: -0.3 });
      });
    });
    // Wäsche: erst fällt eine Socke herein, dann läuft alles im Kreis mit
    const wa = 1 - s2(lin(0, 0.45, m1));
    if (wa > 0 && wurf > 0) layer(ctx, cam, 1.1, (c) => {
      [['socke', '#ece0c8', '#fffaf0', '#3f7f8e', 0], ['hemd', '#7fa0dc', '#dbe6ff', '#3a4a92', 0.34], ['hemd', '#8f86c4', '#e4e0fb', '#4a4288', 0.62], ['socke', '#c9b8dc', '#f6eefc', '#6a5a96', 0.86], ['hemd', '#f2e6cc', '#fffdf4', '#a8937f', 1.06]].forEach(([was, f, h, d, los], i) => {
        const u = wurf - los;
        if (u <= 0) return;
        const vor = 1 - (1 - clamp(u / 0.62)) ** 2; // kommt aus der Tür auf uns zu
        const w = 1.9 + i * 1.3 + winkel;
        const [zx, zy] = [560 * Math.cos(w), 330 * Math.sin(w) + 40];
        const x = X + mix(30 * (i % 2 ? 1 : -1), zx, s2(vor)) * wa;
        const y = Y + mix(-60, zy, vor) * wa - 150 * Math.sin(Math.PI * vor);
        c.save();
        c.translate(x, y);
        c.rotate(w * 1.4 + i);
        const g = mix(0.24, 1.0, vor) * wa;
        c.scale(g, g);
        stueck(c, was, f, h, d);
        c.restore();
      });
    });
    // Schaum und Wasser am unteren Rand der Trommel
    const nass = lin(0.6, 1.5, wurf) * (1 - m2);
    if (nass > 0) layer(ctx, cam, 1.2, (c) => {
      const hoch = 1000 - 80 * nass + 300 * m2;
      form(c, (q) => { q.moveTo(-200, 1400); for (let i = 0; i <= 24; i++) q.lineTo(-200 + i * 100, hoch + 26 * Math.sin(i * 0.8 + t * 5) + 12 * Math.sin(i * 1.7 - t * 7)); q.lineTo(2200, 1400); q.closePath(); }, '#3d7fd0', sh(0, hoch - 40, 0, hoch + 70, '#d5ecff', 0.9));
    });
  }
  if (m2 > 0) layer(ctx, cam, 1, (c) => {
    c.save();
    if (m2 < 1) { // der Arm fegt den Geschirrspüler weg: zwei Flügel, je eine halbe Drehung
      c.beginPath();
      for (const d of [0, Math.PI]) { c.moveTo(X, Y); c.arc(X, Y, 2300, von + d, Math.max(von, winkel) + d); c.closePath(); }
      c.clip();
    }
    c.drawImage(leistenboden(), -150, -120);
    c.restore();
  });
  // die Rippen der Trommel, daraus der Arm, daraus die Leiste
  layer(ctx, cam, 1, (c) => {
    const zu = s2(lin(0.05, 0.85, m1));
    c.save();
    c.translate(X, Y);
    c.rotate(winkel);
    const strahl = s2(lin(0.7, 1, m1)) * (1 - s2(lin(0, 0.4, m2)));
    if (strahl > 0) for (let i = -4; i <= 4; i++) { // Wasser aus den Düsen, gegen die Drehung gebogen
      if (!i) continue;
      const r = i * 112;
      for (const [d, a] of [[34, 0.24], [16, 0.55], [7, 0.95]]) {
        c.save();
        Object.assign(c, { strokeStyle: `rgba(208,238,255,${a * strahl})`, lineWidth: d * (0.8 + 0.2 * Math.sin(t * 21 + i)), lineCap: 'round' });
        c.beginPath();
        c.moveTo(r, 0);
        c.quadraticCurveTo(r + 40 * Math.sign(i), -Math.sign(i) * 210, r + 210 * Math.sign(i), -Math.sign(i) * 460);
        c.stroke();
        c.restore();
      }
    }
    const lang = mix(520, mix(560, 800, m2), zu);
    const dick = mix(74, mix(62, 104, s2(m2)), zu);
    const farbe = stufe('#6b77b8', stufe('#dfe3f6', '#f3e9d4', m2), zu);
    for (const [i, w] of [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].entries()) {
      const ziel = [0, Math.PI, Math.PI * 1.5][i];
      const kurz = i === 2 ? 1 - s2(lin(0.1, 0.6, m1)) : 1;
      if (kurz <= 0) continue;
      const innen = mix(350, 0, zu);
      const aussen = mix(1300, lang, zu) * kurz;
      c.save();
      c.rotate(mix(w, ziel, zu));
      form(c, [[innen, -dick * 0.5], [aussen, -dick * mix(1.3, 0.5, zu)], [aussen, dick * mix(1.3, 0.5, zu)], [innen, dick * 0.5]], farbe, sh(0, -dick * 1.3, 0, 0, '#ffffff', 0.7), sh(0, dick * 1.4, 0, 0, stufe('#23286a', '#8a86b8', m2), 0.75));
      c.restore();
    }
    if (zu > 0.3 && m2 < 1) {
      const n = s2(lin(0.3, 0.9, zu)) * (1 - m2);
      form(c, kreis(0, 0, 92 * n), '#c3c9ea', sh(-80, -80, 40, 40, '#ffffff', 0.9), sh(90, 90, 0, 0, '#4a5398', 0.8));
      form(c, kreis(0, 0, 40 * n), '#4a5398');
    }
    if (m2 > 0) { // Leiste mit sechs Dosen
      const da = s2(lin(0.35, 1, m2));
      form(c, rund(-800, -52, 1600, 104, 26), rgba('#f3e9d4', da), sh(0, -54, 0, 0, '#ffffff', 0.8 * da), sh(0, 56, 0, 4, '#a08fa8', 0.8 * da));
      for (let i = 0; i < 6; i++) {
        const px = -640 + i * 236;
        form(c, kreis(px, 0, 38 * da), '#cbbfae', sh(px, -40, px, 20, '#7a6a86', 0.8));
        for (const [dx, dy, r] of [[-13, -9, 0.6], [13, -9, -0.6], [0, 14, 0]]) { c.save(); c.translate(px + dx, dy); c.rotate(r); form(c, rund(-3.5 * da, -9 * da, 7 * da, 18 * da, 2), '#23265c'); c.restore(); }
      }
      const an = s2(lin(0.8, 1, m2));
      form(c, rund(724, -24, 44, 48, 10), P.g2, sh(720, -24, 750, 10, P.g0, 0.9 * an));
    }
    c.restore();
  });
  if (m2 > 0.5) layer(ctx, cam, 1, (c) => {
    // Kabel der Leiste, es läuft unten aus dem Bild
    const da = s2(lin(0.5, 1, m2));
    kabel(c, [[164, 500], [mix(164, 60, da), 520], [mix(164, 70, da), mix(500, 700, da)], [mix(164, KABELX, da), mix(500, 880, da)], [mix(164, KABELX, da), mix(500, 1200, da)]]);
    for (let i = 0; i < 6; i++) {
      const u = telefon(i);
      if (u <= 0) continue;
      const px = X - 640 + i * 236;
      const py = mix(1290, 642, xoo(u));
      const an = s2(lin(0.72, 1, u));
      const [w, h] = [132, 236];
      form(c, kasten(px - 9, mix(py, 520, s2(lin(0.05, 0.55, u))), 18, Math.max(0, py - mix(py, 520, s2(lin(0.05, 0.55, u))))), '#2a2f6c');
      form(c, rund(px - 30, mix(py - 60, 474, s2(lin(0.3, 0.8, u))), 60, 74, 12), '#fffaf0', sh(px + 34, 0, px - 20, 0, '#a08fa8', 0.7));
      form(c, rund(px - w / 2 + 16, py + 16, w, h, 22), rgba('#3a1f3c', 0.42));
      form(c, rund(px - w / 2, py, w, h, 22), '#1b1e52', sh(px - w / 2, 0, px + 10, 0, '#7f8be0', 0.8));
      form(c, rund(px - w / 2 + 9, py + 10, w - 18, h - 20, 15), stufe('#0d1036', '#3a2a66', an), (q) => {
        const voll = (h - 20) * an * (0.34 + 0.09 * ((i * 2) % 5));
        if (voll > 2) form(q, kasten(px - w / 2, py + h - 10 - voll, w, voll), P.g2, sh(0, py + h, 0, py + h - voll, P.g3, 0.8), sh(px - w / 2, 0, px + 20, 0, P.g0, 0.6));
      });
      if (an > 0) {
        halo(c, px, py + h / 2, 210, P.g2, 0.5 * an);
        form(c, [[px + 8, py + 70], [px - 26, py + 126], [px - 4, py + 126], [px - 10, py + 168], [px + 26, py + 108], [px + 4, py + 108]], rgba('#fffbe2', an));
      }
    }
  });
}
const xoo = (u) => 1 - (1 - clamp(u)) ** 3;
const flaeche2 = (c, farbe, a) => { c.save(); c.globalAlpha *= a; c.fillStyle = farbe; c.fillRect(-1600, -1000, 3200, 2000); c.restore(); };
export const KABELX = 420;
export const kabel = (c, punkte, farbe = '#f3e9d4') => {
  for (const [f, d, dx, dy] of [['rgba(40,24,60,.45)', 26, 10, 14], ['#8a7f9c', 24, 0, 0], [farbe, 17, -2, -2]]) {
    c.save();
    Object.assign(c, { strokeStyle: f, lineWidth: d, lineCap: 'round', lineJoin: 'round' });
    c.beginPath();
    blob(c, punkte.map(([x, y]) => [x + dx, y + dy]), { close: false, k: 1 });
    c.stroke();
    c.restore();
  }
};
const leistenboden = () => art('leistenboden', W + 300, H + 240, (c) => {
  form(c, kasten(0, 0, W + 300, H + 240), '#b07a5e', sh(300, -100, 1500, 900, '#eab98a', 0.85), sh(W + 300, H + 240, 1200, 500, '#5f3d62', 0.8));
  const r = prng(33);
  for (let i = 0; i < 9; i++) {
    strich(c, [[0, i * 160 + 20], [W + 300, i * 160 + 20]], '#7a4c58', 5);
    for (let k = 0; k < 2; k++) { const x = r() * W; strich(c, [[x, i * 160 + 20], [x, i * 160 + 180]], '#7a4c58', 4); }
    for (let k = 0; k < 3; k++) { const x = r() * W; const y = i * 160 + 50 + r() * 100; strich(c, [[x, y], [x + 200 + r() * 260, y + 4]], 'rgba(90,50,70,.3)', 3); }
  }
  for (let i = 0; i < 6; i++) form(c, [[180 + i * 330, -10], [330 + i * 330, -10], [-60 + i * 330, 1330], [-210 + i * 330, 1330]], 'rgba(255,232,180,.26)');
});

// ════ 4.39 · Australien ════
const KUESTE = [
  [142.5, -10.7], [143.5, -12.8], [143.8, -14.3], [145.3, -15], [145.5, -16.8], [146.2, -18.6], [147.8, -19.8], [149, -20.6], [149.8, -22.3], [150.9, -23.4], [152.6, -24.8], [153.2, -26], [153.5, -28.2], [153, -30.5], [152.4, -32.4], [151.3, -33.7], [150.3, -35.8], [149.9, -37.4],
  [147.8, -38], [146.3, -39], [144.8, -38], [143.5, -38.8], [141.5, -38.4], [140, -37.6], [139.6, -36], [138.3, -35.6], [138.1, -34.2], [137.7, -35.1], [137, -35.2], [137.6, -33.1], [136.2, -34.7], [135.2, -34.6], [134.2, -33], [133, -32.1], [131.2, -31.5], [129, -31.7], [126, -32.3], [124, -33.2], [123.3, -34], [120, -34], [118, -35.1], [115.2, -34.3], [115.7, -32.4], [114.9, -29.9], [113.6, -26.6], [113.6, -24.2], [114.1, -21.9], [116.6, -20.7], [119, -20], [121.4, -19.2], [122.2, -17.9], [123.1, -16.9], [124.6, -15.6], [126, -14.2], [127.4, -14], [128.6, -14.9], [129.8, -14.8], [130.6, -12.6], [132.6, -11.6], [135, -12.2], [136.7, -12.1], [135.7, -14.6], [137, -15.8], [139.2, -17.4], [140.7, -17.5], [141.6, -14.9], [141.6, -12.6],
];
const TASMAN = [[144.8, -40.8], [146.5, -41.1], [148.3, -40.9], [148.2, -42.2], [147.3, -43.4], [146, -43.4], [145.2, -42.2]];
const KARTE = { x: 860, y: 452, k: 26.4 };
const ort = ([lon, lat]) => [KARTE.x + (lon - 133.4) * KARTE.k * 0.9, KARTE.y - (lat + 25.4) * KARTE.k];
const GEGEND = [
  { name: ['SOUTH', 'AUSTRALIA'], p: [[129, -26], [141, -26], [141, -39.5], [129, -39.5]], an: [135, -29.4], schild: [735, 520] },
  { name: ['NEW SOUTH', 'WALES'], p: [[141, -29], [149, -29], [151.8, -28.7], [155, -28.1], [155, -38.4], [150, -37.5], [148, -36.8], [146, -36.1], [144.4, -36], [141, -34]], an: [146.6, -32.4], schild: [1130, 598] },
  { name: ['SOUTH-EAST', 'QUEENSLAND'], p: [[150.8, -26.2], [156, -26.2], [156, -28.1], [151.8, -28.7], [150.8, -28.6]], an: [152.6, -27.4], schild: [1440, 494] },
];
const australien = () => memo('australien umriss', () => KUESTE.map(ort));
const meertisch = () => memo('meertisch', () => plate(W + 300, H + 200, (x, y) => {
  const d = Math.hypot((x - 700) / 1250, (y - 380) / 760);
  return 0.12 + 0.7 * Math.exp(-((d * 1.1) ** 2)) + 0.02 * Math.sin((x * 0.3 + y) * 0.055);
}, [[0, '#0d2a44'], [0.4, '#1d5a72'], [0.75, '#4a9aa4'], [1, '#a9d8c8']], { grain: 0.26, seed: 121 }));
const erde = () => art('australien erde', W, H, (c) => {
  const u = australien();
  const kontur = (dy) => (q) => blob(q, u.map(([x, y]) => [x, y + dy]), { k: 0.55 });
  const tas = (dy) => (q) => blob(q, TASMAN.map(ort).map(([x, y]) => [x, y + dy]), { k: 0.8 });
  for (const k of [kontur, tas]) {
    form(c, (q) => { q.translate(20, 30); k(30)(q); q.translate(-20, -30); }, 'rgba(8,24,48,.45)');
    for (let i = 34; i >= 0; i -= 4) form(c, k(i), i > 18 ? '#6f3d30' : '#8f4f34');
    form(c, k(0), '#d08a4a', sh(420, 60, 1050, 520, '#f3c07a', 0.9), sh(1500, 960, 1000, 500, '#9a5a3a', 0.75), orb(840, 420, 330, '#b9663a', 0.75), orb(560, 300, 150, '#e8a860', 0.7));
  }
  c.save();
  c.beginPath();
  kontur(0)(c);
  c.clip();
  const r = prng(77);
  for (let i = 0; i < 46; i++) { // Dünenkämme, alle in dieselbe Richtung
    const [x, y] = [420 + r() * 860, 110 + r() * 640];
    const l = 60 + r() * 130;
    c.save();
    Object.assign(c, { strokeStyle: i % 2 ? 'rgba(120,58,44,.34)' : 'rgba(255,220,160,.4)', lineWidth: 5, lineCap: 'round' });
    c.beginPath();
    blob(c, [[x, y], [x + l * 0.35, y - 13], [x + l * 0.7, y - 3], [x + l, y - 15]], { close: false, k: 1 });
    c.stroke();
    c.restore();
  }
  c.restore();
});
/** an(i) 0..1 = Gegend i leuchtet · schluessel = Sekunden, seit der Bund hereinfällt */
export function australienbild(ctx, t, cam, { an, schluessel = -1 }) {
  layer(ctx, cam, 0.8, (c) => {
    c.drawImage(meertisch(), -150, -100);
    for (let i = 0; i < 16; i++) { // Dünung zieht über die See
      const y = 60 + i * 66;
      const x = ((i * 397 + t * 34) % 2300) - 200;
      c.save();
      Object.assign(c, { strokeStyle: 'rgba(214,244,236,.34)', lineWidth: 5, lineCap: 'round' });
      c.beginPath();
      blob(c, [[x, y], [x + 50, y - 12], [x + 105, y], [x + 160, y - 12], [x + 215, y]], { close: false, k: 1 });
      c.stroke();
      c.restore();
    }
  });
  layer(ctx, cam, 1, (c) => {
    kabel(c, [[KABELX, -140], [KABELX - 10, 60], [250, 260], [230, 560], [420, 850], [660, 900], ort([134.2, -33.2])]);
    c.drawImage(erde(), 0, 0);
    GEGEND.forEach((g, i) => {
      const u = an(i);
      if (u <= 0) return;
      const hub = 26 * u;
      const pfad = (dy) => (q) => blob(q, australien().map(([x, y]) => [x, y + dy]), { k: 0.55 });
      const gebiet = (dy) => { c.beginPath(); trace(c, g.p.map(ort).map(([x, y]) => [x, y + dy])); c.clip(); };
      for (let d = 0; d < hub; d += 4) { c.save(); gebiet(-d); form(c, pfad(-d), '#a35f24'); c.restore(); }
      c.save();
      gebiet(-hub);
      form(c, pfad(-hub), stufe('#d08a4a', P.g2, u), sh(ort(g.an)[0] - 260, ort(g.an)[1] - 220, ort(g.an)[0] + 60, ort(g.an)[1] + 60, P.g0, 0.9 * u), sh(ort(g.an)[0] + 260, ort(g.an)[1] + 260, ort(g.an)[0] + 60, ort(g.an)[1] + 40, P.g3, 0.8 * u));
      c.restore();
      halo(c, ...ort(g.an), i === 2 ? 220 : 420, P.g1, (0.5 + 0.08 * Math.sin(t * 2.2 + i * 2)) * u);
    });
    GEGEND.forEach((g, i) => {
      const u = s2(lin(0.45, 1, an(i)));
      if (u <= 0) return;
      const stil = { size: 32, font: 'sans', weight: 800, sp: 2.5, color: '#3a1c3c', a: u };
      if (i === 2) {
        const [x, y] = [ort(g.an)[0], ort(g.an)[1] - 26];
        // Die Linie läuft über die offene See, nicht an der Küste von New South Wales entlang
        form(c, kreis(x + 6, y, 9), '#3a1c3c');
        strich(c, [[x + 6, y], [mix(x + 6, 1440, u), mix(y, 606, u)]], P.cream, 5);
        g.name.forEach((n, k) => type(c, n, 1420, 652 + k * 40, { ...stil, color: P.cream }));
      } else g.name.forEach((n, k) => type(c, n, ort(g.an)[0], ort(g.an)[1] - 18 + k * 38, { ...stil, align: 'center' }));
    });
  });
  if (schluessel > 0) layer(ctx, cam, 1.25, (c) => {
    const fall = xoo(schluessel / 0.55);
    c.save();
    c.translate(1580, mix(-620, 0, fall));
    c.rotate(0.24 * Math.exp(-1.7 * schluessel) * Math.cos(6.2 * schluessel) + 0.02 * Math.sin(t * 1.4));
    schluesselbund(c, t, schluessel);
    c.restore();
  });
}
export const BUND = [1570, 250, 380, 560]; // der Ring des Schlüsselbunds
function schluesselbund(c, t, u) {
  strich(c, [[0, -300], [0, 0]], '#3a2a5c', 16);
  const ring = (r, f, d) => { c.save(); Object.assign(c, { strokeStyle: f, lineWidth: d }); c.beginPath(); c.arc(0, 74, r, 0, 7); c.stroke(); c.restore(); };
  const pendel = (i) => 0.16 * Math.exp(-1.2 * u) * Math.sin(7 * u + i) + 0.03 * Math.sin(t * 1.6 + i);
  // zwei Schlüssel und der Anhänger
  for (const [i, w, f, hell, dunkel] of [[0, 0.5, '#8d93bd', '#eef0fb', '#3d4478'], [1, 0.16, P.g3, P.g0, P.g5]]) {
    c.save();
    c.translate(0, 74);
    c.rotate(w + pendel(i));
    c.translate(0, 96);
    form(c, (q) => { q.arc(0, 62, 66, 0, 7); q.closePath(); q.moveTo(20, 34); q.arc(0, 34, 20, 0, 7, true); q.closePath(); }, f, sh(-70, 0, 20, 60, hell, 0.9), sh(70, 130, 0, 60, dunkel, 0.7));
    form(c, [[-17, 122], [17, 122], [17, 330], [0, 352], [-17, 330]], f, sh(-18, 0, 4, 0, hell, 0.9), sh(18, 0, 2, 0, dunkel, 0.7));
    for (const [y, l] of [[190, 26], [232, 38], [276, 22], [308, 32]]) form(c, kasten(16, y, l, 20), f, sh(0, y + 24, 0, y, dunkel, 0.7));
    c.restore();
  }
  c.save();
  c.translate(0, 74);
  c.rotate(-0.2 + pendel(2));
  c.translate(0, 96);
  form(c, (q) => { q.moveTo(-58, 40); q.lineTo(0, -14); q.lineTo(58, 40); q.lineTo(58, 390); q.lineTo(-58, 390); q.closePath(); q.moveTo(15, 26); q.arc(0, 26, 15, 0, 7, true); q.closePath(); }, P.paper, sh(-70, 0, 30, 100, '#fffdf4', 0.8), sh(70, 400, -10, 200, '#b39c8a', 0.7));
  c.save();
  c.translate(24, 366);
  c.rotate(-Math.PI / 2);
  type(c, 'RENTED', 0, 0, { size: 82, color: '#3a1f52', sp: 2 });
  c.restore();
  c.restore();
  ring(105, '#4a5398', 22);
  ring(105, '#c9cfec', 12);
}

// ════ 4.40 bis 4.42 · die Wäschespinne im Hof ════
const abendhimmel = () => memo('abendhimmel', () => plate(W + 400, 900, (x, y) => {
  const d = Math.hypot((x - 640) / 1500, (y - 760) / 620);
  return 0.08 + 0.92 * Math.exp(-((d * 1.12) ** 1.8));
}, [[0, '#231f5c'], [0.3, '#5a3f86'], [0.6, '#c26f72'], [0.84, '#f7b266'], [1, '#ffe7a8']], { grain: 0.24, seed: 131 }));
const HEMDEN = [
  ['#f3ead6', '#fffdf4', '#8f86a8'], ['#5f86cf', '#cfdcff', '#2c3b86'], ['#8f86c4', '#e4defa', '#453d86'], ['#3f8290', '#b4e2e2', '#1a4458'], ['#e2d0ea', '#ffffff', '#7a6aa0'], ['#6a7fb8', '#d9e4ff', '#323d80'], ['#f3ead6', '#fffdf4', '#8f86a8'], ['#4a4f9c', '#b9c0f4', '#23265e'],
];
/** Ein Hemd in Metern, hängt mit dem Saum nach oben an zwei Klammern … Schultern oben, Ärmel schlenkern. sw = Schwung */
function hemd(c, i, sw, hell) {
  const [f, h, d] = HEMDEN[i % HEMDEN.length];
  for (const s of [-1, 1]) { // Ärmel
    c.save();
    c.translate(s * 0.23, 0.07);
    c.rotate(s * (-0.36) + sw * 0.9 + 0.2 * Math.sin(i * 2 + sw * 6) * s);
    form(c, [[-0.075, 0], [0.075, 0], [0.062, 0.5], [-0.062, 0.5]], stufe(d, f, 0.35 + 0.5 * hell), sh(-0.09, 0, 0.03, 0, h, 0.7 * hell));
    form(c, [[-0.068, 0.46], [0.068, 0.46], [0.066, 0.52], [-0.066, 0.52]], stufe(d, h, 0.6 * hell));
    c.restore();
  }
  form(c, (q) => blob(q, [[-0.13, -0.01], [0, 0.05], [0.13, -0.01], [0.3, 0.06, 1], [0.25, 0.32], [0.27 + sw * 0.1, 0.74, 1], [sw * 0.13, 0.79], [-0.27 + sw * 0.1, 0.74, 1], [-0.25, 0.32], [-0.3, 0.06, 1]], { k: 0.6 }), f,
    sh(-0.32, 0.1, 0.06, 0.24, h, 0.9 * hell), sh(0.34, 0.8, 0.02, 0.34, d, 0.85 - 0.25 * hell));
  strich(c, [[0, 0.05], [sw * 0.13, 0.78]], d, 0.012);
  for (let k = 1; k < 5; k++) form(c, kreis(0.02 + sw * 0.03 * k, 0.05 + k * 0.145, 0.011), d);
  form(c, [[-0.13, -0.02], [0, 0.06], [-0.05, 0.12], [-0.16, 0.04]], h);
  form(c, [[0.13, -0.02], [0, 0.06], [0.05, 0.12], [0.16, 0.04]], stufe(f, h, 0.5));
}
export const SPINNE = { mast: 2.22, arm: 2.05, seile: [0.8, 1.35, 1.9] };
export const LAMPE = [2.62, 2.02, -0.2]; // die Glühbirne über der Hintertür
/** S = Kamera, dreh = Drehung der Spinne, weg(i) 0..1 = Hemd i ist unterwegs in den Korb, korb = wie voll er ist, geh = Weg nach rechts in m, licht 0..1 = Glühbirne, dunkel 0..1 = der Abend wird Nacht */
export function hofbild(ctx, t, S, { dreh, weg, korb = 0, geh = 0, amp = 0, licht = 0, dunkel = 0 }) {
  const horizont = S.Y(0, 30);
  ctx.drawImage(abendhimmel(), -200 - S.x * 20, horizont - 800);
  if (dunkel > 0) flaeche(ctx, '#1a1650', 0.42 * dunkel);
  // Wohnblock mit Laubengang, Eukalyptus, Zaun
  const P3 = (x, y, z) => S.pt(x, y, z);
  const block = (x0, x1, z, hoch, f) => form(ctx, [P3(x0, hoch, z), P3(x1, hoch, z), P3(x1, 0, z), P3(x0, 0, z)], f, sh(...P3(x0, 3, z), ...P3(x0 + 5, 3, z), '#e08f72', 0.6 * (1 - dunkel)), sh(...P3(x1, 0, z), ...P3(x1 - 9, 4, z), '#1c1848', 0.7));
  block(2.6, 17, 11, 8.6, '#4a3568');
  const k = S.k(11);
  for (let g = 0; g < 3; g++) {
    for (let i = 0; i < 6; i++) {
      const [x, y] = P3(3.3 + i * 1.9, 2.35 + g * 2.8, 11);
      const an = (i * 3 + g * 5) % 7 < 3 ? 1 : 0;
      form(ctx, kasten(x, y, 1.1 * k, 1.35 * k), an ? '#f7c878' : '#2a2360', an ? sh(x, y, x + k, y + 1.2 * k, '#fff0bc', 0.9) : sh(x, y, x + k, y + k, '#7a4f86', 0.6));
      strich(ctx, [[x + 0.55 * k, y], [x + 0.55 * k, y + 1.35 * k]], '#3a2a5c', 0.05 * k);
    }
    const [bx, by] = P3(2.6, 0.95 + g * 2.8 + 0.4, 10.6);
    if (g) form(ctx, kasten(bx, by, 15 * k, 0.12 * k), '#8a5a86', sh(0, by, 0, by + 0.12 * k, '#f0a878', 0.7));
  }
  const [zx, zy] = P3(-16, 1.75, 8.5);
  form(ctx, [[zx, zy], P3(4.6, 1.75, 8.5), P3(4.6, 0, 8.5), P3(-16, 0, 8.5)], '#5a3a70', sh(0, zy, 0, zy + 1.6 * S.k(8.5), '#3a2860', 0.7), sh(...P3(-9, 0, 8.5), ...P3(-1, 0, 8.5), '#e58f68', 0.55 * (1 - dunkel)));
  for (let i = 0; i < 52; i++) { const [a, b] = [P3(-16 + i * 0.4, 1.75, 8.5), P3(-16 + i * 0.4, 0, 8.5)]; strich(ctx, [a, b], 'rgba(36,24,80,.5)', 3); }
  const [bx, by] = P3(-6.2, 0, 7.4);
  const kb = S.k(7.4);
  strich(ctx, [[bx, by], [bx + 0.1 * kb, by - 1.7 * kb], [bx - 0.2 * kb, by - 3.2 * kb]], '#3a2860', 0.24 * kb);
  strich(ctx, [[bx + 0.1 * kb, by - 1.7 * kb], [bx + 0.8 * kb, by - 3.0 * kb]], '#3a2860', 0.14 * kb);
  for (const [dx, dy, r] of [[-0.6, -3.5, 1], [0.5, -4.1, 1.05], [1.2, -3.3, 0.8], [-1.4, -3.0, 0.7], [0.1, -3.1, 0.8]]) {
    const wx = 0.05 * Math.sin(t * 1.1 + dx * 3);
    form(ctx, (c) => blob(c, Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * 6.283; const rr = r * (i % 2 ? 1.08 : 0.86) * kb; return [bx + (dx + wx) * kb + rr * Math.cos(a), by + dy * kb + rr * 0.72 * Math.sin(a)]; }), { k: 0.7 }), '#4a3a72', sh(bx + (dx - 1) * kb, by + (dy + 0.8) * kb, bx + dx * kb, by + dy * kb, '#f09a68', 0.75 * (1 - dunkel)));
  }
  // Boden
  const by0 = S.Y(0, 8.5);
  form(ctx, [[-W, by0], [2 * W, by0], [2 * W, 2 * H], [-W, 2 * H]], '#4f4a78', sh(-100, by0, 1100, by0 + 420, '#d98f74', 0.62 * (1 - 0.7 * dunkel)), sh(0, H + 80, 0, by0 + 160, '#262259', 0.85));
  const gw = wuerfel('gras', 141, 300);
  for (let i = 0; i < 90; i++) { const z = 7.6 - 9.4 * gw[i]; if (z + S.d < 1) continue; const p = S.fl(-8 + 16 * gw[i + 100], z); const g = 0.06 * S.k(z); strich(ctx, [[p[0] - g, p[1] - g], p, [p[0] + g * 0.8, p[1] - g * 1.1]], i % 3 ? 'rgba(38,34,89,.5)' : 'rgba(255,190,130,.4)', Math.max(1.5, g * 0.2)); }
  // Schatten der Spinne, flach nach rechts vorn
  const sch = (x, y, z) => S.fl(x + y * 1.5, z - y * 0.55);
  strich(ctx, [sch(0, 0, 0), sch(0, SPINNE.mast, 0)], 'rgba(28,22,72,.5)', 0.07 * S.k(0));
  const arme = [0, 1, 2, 3].map((n) => dreh + (n * Math.PI) / 2);
  const eck = (n, r, y = SPINNE.mast) => [r * Math.cos(arme[(n + 4) % 4]), y, r * Math.sin(arme[(n + 4) % 4])];
  // Glühbirne an ihrem Draht
  const lampe = S.pt(...LAMPE);
  const kl = S.k(LAMPE[2]);
  // Leinen und Arme
  const linien = [];
  for (let n = 0; n < 4; n++) {
    linien.push({ z: eck(n, 1)[2], art: 'arm', a: S.pt(0, SPINNE.mast - 0.32, 0), b: S.pt(...eck(n, SPINNE.arm)) });
    for (const r of SPINNE.seile) linien.push({ z: (eck(n, r)[2] + eck(n + 1, r)[2]) / 2, art: 'seil', a: S.pt(...eck(n, r)), b: S.pt(...eck(n + 1, r)) });
  }
  const dinge = linien.map((l) => ({ z: l.z + 0.02, malen: () => strich(ctx, [l.a, l.b], l.art === 'arm' ? '#aab0d8' : 'rgba(255,240,214,.85)', (l.art === 'arm' ? 0.05 : 0.016) * S.k(l.z)) }));
  // Hemden auf den Leinen
  const mensch = [2.62 - geh, 0, -0.35]; // er geht vor der leeren Spinne nach links hinaus
  for (let i = 0; i < 12; i++) {
    const seil = i < 8 ? 1.9 : 1.35;
    const n = i < 8 ? i % 4 : i - 8;
    const v = i < 8 ? (i < 4 ? 0.28 : 0.72) : 0.5;
    const [p, q] = [eck(n, seil), eck(n + 1, seil)];
    const ort3 = p.map((a, j) => mix(a, q[j], v));
    const laenge = Math.hypot(q[0] - p[0], q[2] - p[2]);
    const richtung = [(q[0] - p[0]) / laenge, (q[2] - p[2]) / laenge];
    const u = weg(i);
    if (u >= 1) continue;
    const [px, py, pz] = [mix(ort3[0], mensch[0] - 0.3, s2(u)), ort3[1] - 0.03 + 0.5 * Math.sin(Math.PI * u) - 1.2 * u * u, mix(ort3[2], mensch[2], s2(u))];
    dinge.push({
      z: pz, malen: () => {
        const [sx, sy] = S.pt(px, py, pz);
        const kk = S.k(pz);
        const [ax, ay] = S.pt(px + richtung[0] * 0.3, py, pz + richtung[1] * 0.3);
        const [bx2, by2] = S.pt(px - richtung[0] * 0.3, py, pz - richtung[1] * 0.3);
        let ux = (ax - bx2) / 0.6;
        const uy = (ay - by2) / 0.6;
        if (Math.abs(ux) < 0.12 * kk) ux = 0.12 * kk * (ux < 0 ? -1 : 1);
        const wind = 0.14 * Math.sin(t * 1.9 + i * 1.3) + 0.06 * Math.sin(t * 3.1 + i) + 0.1;
        const hell = clamp(0.5 + 0.5 * -richtung[1] * Math.sign(ux) * -1 + 0.15) * (1 - 0.45 * dunkel);
        ctx.save();
        ctx.translate(sx, sy);
        const g = 1 - 0.55 * u;
        ctx.transform((ux * g) / kk, (uy * g) / kk, 0, g, 0, 0);
        if (u > 0) ctx.rotate(u * 2.4);
        scaled(ctx, 0, 0, kk, (c) => hemd(c, i, wind, hell));
        for (const s of [-0.2, 0.2]) form(ctx, kasten(s * kk - 0.014 * kk, -0.03 * kk, 0.028 * kk, 0.1 * kk), u > 0 ? 'rgba(0,0,0,0)' : P.g2);
        ctx.restore();
      },
    });
  }
  dinge.push({ z: 0, malen: () => {
    const [mx, my] = S.pt(0, 0, 0);
    const k0 = S.k(0);
    form(ctx, kasten(mx - 0.035 * k0, my - (SPINNE.mast + 0.12) * k0, 0.07 * k0, (SPINNE.mast + 0.12) * k0), '#8088b8', sh(mx - 0.04 * k0, 0, mx + 0.01 * k0, 0, '#ffe0b0', 0.9), sh(mx + 0.04 * k0, 0, mx, 0, '#2c2a68', 0.8));
    form(ctx, rund(mx - 0.09 * k0, my - (SPINNE.mast - 0.26) * k0, 0.18 * k0, 0.12 * k0, 4), '#aab0d8', sh(mx - 0.1 * k0, 0, mx, 0, '#fff0d0', 0.8));
    form(ctx, oval(mx, my, 0.16 * k0, 0.03 * k0), '#2c2a68');
  } });
  dinge.sort((a, b) => b.z - a.z).forEach((d) => d.malen());
  // Hintertür mit Licht, du mit dem Korb darunter
  halo(ctx, ...lampe, 1.7 * kl, P.g3, 0.9 * licht);
  halo(ctx, ...lampe, 0.6 * kl, P.g1, 0.8 * licht);
  halo(ctx, ...S.pt(LAMPE[0], 0, LAMPE[2]), 1.9 * kl, P.amber, 0.7 * licht, { flat: 0.2 });
  strich(ctx, [S.pt(9, 3.3, LAMPE[2]), S.pt(LAMPE[0] + 1.2, 2.5, LAMPE[2]), [lampe[0], lampe[1] - 0.2 * kl]], '#2c2458', 0.018 * kl);
  const pend = 0.03 * Math.sin(t * 1.5);
  ctx.save();
  ctx.translate(lampe[0], lampe[1] - 0.2 * kl);
  ctx.rotate(pend);
  form(ctx, kasten(-0.035 * kl, 0, 0.07 * kl, 0.09 * kl), '#2c2458');
  form(ctx, (c) => blob(c, [[-0.03 * kl, 0.08 * kl], [0.03 * kl, 0.08 * kl], [0.075 * kl, 0.18 * kl], [0, 0.27 * kl], [-0.075 * kl, 0.18 * kl]]), stufe('#8a7a9c', '#fffbe2', licht), sh(0.08 * kl, 0.2 * kl, -0.02 * kl, 0.14 * kl, stufe('#5a4a80', P.g2, licht), 0.7));
  ctx.restore();
  const [px, py] = S.pt(...mensch);
  const km = S.k(mensch[2]);
  if (px < W + 500) {
    form(ctx, [[px - 0.1 * km, py], [px + 0.12 * km, py], [px + 0.95 * km, py + 0.14 * km], [px + 0.55 * km, py + 0.17 * km]], 'rgba(28,22,72,.55)');
    const korbbild = (c, x, y, w, h) => {
        for (let i = 0; i < 6; i++) if (korb > i / 6) form(c, (q) => blob(q, [[x - 170 + i * 52, y + 30], [x - 140 + i * 52, y - 40 - 30 * (i % 3)], [x - 70 + i * 50, y - 52 - 20 * (i % 2)], [x - 20 + i * 44, y + 30]], { k: 0.8 }), HEMDEN[(i * 3) % 8][0], sh(x - 180 + i * 52, y - 60, x - 60 + i * 50, y + 20, HEMDEN[(i * 3) % 8][1], 0.7));
        form(c, [[x - 190, y], [x + 190, y], [x + 150, y + h], [x - 150, y + h]], '#a9705c', sh(x - 190, 0, x, 0, '#f0bc84', 0.8), sh(x + 190, 0, x + 20, 0, '#5a3560', 0.7));
        for (let i = 1; i < 4; i++) strich(c, [[x - 190 + i * 9, y + (h * i) / 4], [x + 190 - i * 9, y + (h * i) / 4]], '#6f4566', 7);
        form(c, rund(x - 200, y - 12, 400, 28, 12), '#c98a68', sh(0, y - 14, 0, y + 14, '#f7cf98', 0.8));
      };
    personS(ctx, px, py, 1.72 * km, {
      t, look: LOOK.yellow, arms: 'carry', ph: geh / (0.6 * 1.72), amp, flip: true, l: 0.35, r: 0.9, nod: 0.05, loadH: 190,
      load: korbbild,
    });
  }
}

// ════ 4.43, 4.44 · das Haus im Schnitt: Dach, Zaun, Keller ════
export const HAUS = { x: 960, boden: 640, b: 540, wand: 236, dach: 176, fenster: [890, 520, 270, 168], tank: [960, 800, 440, 178] };
const himmelTag = () => memo('haus tag', () => plate(W + 700, 1100, (x, y) => clamp(0.1 + 0.62 * (y / 900) + 0.42 * Math.exp(-(((x - 1300) / 720) ** 2 + ((y - 260) / 420) ** 2))), [[0, '#2f7fc4'], [0.4, '#6fb2d8'], [0.72, '#f3dfa8'], [1, '#fff4cc']], { grain: 0.2, seed: 201 }));
const himmelNacht = () => memo('haus nacht', () => plate(W + 700, 1100, (x, y) => clamp(0.04 + 0.62 * (y / 820) ** 1.7), [[0, '#171a52'], [0.4, '#33358a'], [0.75, '#7a5a9c'], [1, '#d18f86']], { grain: 0.22, seed: 202 }));
const hauserde = () => art('haus erde', W + 800, 620, (c) => {
  form(c, (q) => blob(q, [[-50, 8, 1], [400, 0], [1300, 6], [2100, -2], [2800, 8, 1], [2800, 700, 1], [-50, 700, 1]]), '#8a5a58', sh(0, 0, 0, 150, '#d99a66', 0.8), sh(0, 560, 0, 180, '#3f2858', 0.92));
  const r = prng(207);
  for (const [y, f, l] of [[120, '#c98a68', 60], [214, '#a86a68', 40], [330, '#7a4a6c', 70]]) for (let x = -40; x < 2760; x += l * 1.9) strich(c, [[x, y + 14 * Math.sin(x / 260)], [x + l, y + 14 * Math.sin((x + l) / 260)]], rgba(f, 0.75), 9);
  for (let i = 0; i < 90; i++) form(c, oval(r() * 2700, 60 + r() * 480, 6 + 12 * r(), 5 + 7 * r(), r()), rgba(i % 2 ? '#c08a70' : '#4a2c58', 0.6));
  form(c, (q) => blob(q, [[-50, 10, 1], [300, -4], [900, 4], [1600, -4], [2200, 2], [2800, 8, 1], [2800, 34, 1], [-50, 34, 1]]), '#7f9466', sh(0, -6, 0, 26, '#dfe0a0', 0.8));
});
/** Ein Haus von vorn. offen(i) 0..1 = Dachfeld i ist eine Solarplatte, an 0..1 = Licht in den Fenstern, nacht 0..1 */
function hausVorn(c, x, y, b, wand, dach, { ton = '#f3dcb4', ziegel = '#b9705c', offen = () => 0, an = 0, nacht = 0, gross = false, innen = null } = {}) {
  const l = x - b / 2;
  const nah = (f) => stufe(f, mixHex(f, '#2a2562', 0.62), nacht);
  form(c, kasten(l, y - wand, b, wand), nah(ton), sh(l, 0, l + b * 0.6, 0, nah('#fff6dc'), 0.75), sh(l + b, y, l + b * 0.5, y - wand * 0.6, nah('#a9786c'), 0.65));
  form(c, kasten(l - 12, y - 16, b + 24, 18), nah('#9a7f86'));
  form(c, kasten(x + b * 0.44 - 60, y - wand - dach - 26, 48, 90), nah('#a9705c'), sh(x + b * 0.44 - 60, 0, x + b * 0.44 - 24, 0, nah('#f0bc90'), 0.7)); // Schornstein
  const [u0, u1, o0, o1] = [l - 34, l + b + 34, l + 34, l + b - 34];
  const P2 = (u, v) => [mix(mix(u0, u1, u), mix(o0, o1, u), v), y - wand + 10 - v * dach];
  form(c, [P2(0, 0), P2(1, 0), P2(1, 1), P2(0, 1)], nah(ziegel), sh(u0, 0, x, 0, nah('#eaa878'), 0.75), sh(u1, y - wand, x, y - wand - dach, nah('#6a3a62'), 0.6));
  for (let i = 1; i < 6; i++) strich(c, [P2(0, i / 6), P2(1, i / 6)], rgba('#4a2850', 0.35), 3);
  const [nx, ny] = gross ? [6, 2] : [4, 2];
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      const o = offen(i + j * nx);
      if (o <= 0) continue;
      const [a, bb] = [(i + 0.06) / nx, (i + 0.94) / nx];
      const [v0, v1] = [(j + 0.08) / ny, (j + 0.92) / ny];
      const k = Math.cos(Math.PI * (1 - o)); // −1 … 1: die Ziegelfläche klappt um
      const m = (v0 + v1) / 2;
      const [w0, w1] = [m - (m - v0) * Math.abs(k), m + (v1 - m) * Math.abs(k)];
      const q = [P2(a, w0), P2(bb, w0), P2(bb, w1), P2(a, w1)];
      form(c, [P2(a, v0), P2(bb, v0), P2(bb, v1), P2(a, v1)], '#3a2450');
      form(c, q, k > 0 ? nah('#2f57b8') : nah(ziegel), sh(...q[3], ...q[1], nah(k > 0 ? '#a9d0ff' : '#eaa878'), 0.85));
      if (k > 0.5) { for (const f of [0.34, 0.67]) strich(c, [P2(mix(a, bb, f), w0), P2(mix(a, bb, f), w1)], 'rgba(210,228,255,.55)', 2.5); strich(c, [P2(a, m), P2(bb, m)], 'rgba(210,228,255,.55)', 2.5); }
    }
  }
  const glas = stufe(stufe('#7fb6d8', '#262a6a', nacht), '#ffd888', an);
  const fenster = (fx, fy, fw, fh, bild) => {
    form(c, kasten(fx - fw / 2 - 12, fy - fh / 2 - 12, fw + 24, fh + 24), nah('#fff4dc'));
    form(c, kasten(fx - fw / 2, fy - fh / 2, fw, fh), glas, sh(fx - fw / 2, fy - fh / 2, fx + fw * 0.2, fy + fh * 0.3, stufe('#dff2ff', '#fff2c0', an), 0.75 * Math.max(an, 1 - nacht)));
    if (bild) { c.save(); c.beginPath(); c.rect(fx - fw / 2, fy - fh / 2, fw, fh); c.clip(); bild(c); c.restore(); }
    strich(c, [[fx, fy - fh / 2], [fx, fy + fh / 2]], nah('#fff4dc'), bild ? 0.1 : 8);
    form(c, kasten(fx - fw / 2 - 20, fy + fh / 2 + 10, fw + 40, 14), nah('#d9b89a'));
  };
  if (gross) {
    fenster(HAUS.fenster[0], HAUS.fenster[1], HAUS.fenster[2], HAUS.fenster[3], innen);
    const tx = x + b * 0.32;
    form(c, rund(tx - 52, y - 176, 104, 176, [14, 14, 0, 0]), nah('#3a5aa0'), sh(tx - 60, 0, tx + 10, 0, nah('#9cc0f0'), 0.7));
    form(c, kreis(tx + 32, y - 84, 7), P.g2);
  } else {
    fenster(x - b * 0.24, y - wand * 0.56, b * 0.24, wand * 0.44);
    fenster(x + b * 0.24, y - wand * 0.56, b * 0.24, wand * 0.44);
  }
}
/** Ein Mensch im Sessel mit Zeitung, für die Skeptikerfigur im Fenster. y = Boden */
function zeitungsleser(c, x, y, h, t, look, hair) {
  form(c, (q) => blob(q, [[x - 0.34 * h, y - 0.62 * h], [x - 0.2 * h, y - 0.66 * h], [x - 0.14 * h, y - 0.28 * h], [x + 0.2 * h, y - 0.26 * h, 1], [x + 0.2 * h, y, 1], [x - 0.36 * h, y, 1]], { k: 0.6 }), '#4a6a9c', sh(x + 0.2 * h, y - 0.6 * h, x - 0.14 * h, y - 0.3 * h, '#b9d0f0', 0.6));
  personS(c, x, y, h, {
    t, look, hair, sit: 1, arms: 'carry', nod: -0.25 + 0.06 * Math.sin(t * 1.3), l: 0.3, r: 0.8, loadH: 330,
    load: (q, lx, ly0, lw, lh) => {
      const ly = ly0 + 190;
      const bl = 16 * Math.sin(t * 2.1);
      form(q, (g) => blob(g, [[lx - 60, ly - 190, 1], [lx + 30, ly - 210], [lx + 190 + bl, ly - 184, 1], [lx + 176 + bl, ly + 110, 1], [lx + 20, ly + 96], [lx - 66, ly + 112, 1]], { k: 0.4 }), '#f3ead6', sh(lx + 200, ly - 200, lx, ly, '#fffdf4', 0.8), sh(lx - 80, ly + 120, lx + 40, ly - 30, '#a99a9c', 0.7));
      for (let i = 0; i < 7; i++) strich(q, [[lx - 36, ly - 150 + i * 34], [lx + 150 + bl, ly - 146 + i * 34]], 'rgba(74,60,96,.55)', i ? 7 : 18);
    },
  });
}
/** bogen 0..1 = Mittagsbogen gelegt, mittag 0..1 = sein mittleres Stück glüht, sonne = Winkel auf dem Bogen 0..1, offen(i), leitung(i) 0..1 = Strom zu Nachbar i, tank 0..1, nacht 0..1, cl, ge 0..1 = wach, clRede, geRede 0..1 = redet und zeigt */
export function hausbild(ctx, t, cam, { bogen = 1, mittag = 1, sonne = 0.5, offen = () => 0, leitung = () => 0, tank = 0, nacht = 0, cl = 1, ge = 0, clRede = 0, geRede = 0 }) {
  const { x: hx, boden, b, wand, dach } = HAUS;
  layer(ctx, cam, 0.35, (c) => {
    c.drawImage(himmelTag(), -350, -40);
    if (nacht > 0) { c.save(); c.globalAlpha *= nacht; c.drawImage(himmelNacht(), -350, -40); c.restore(); }
    const st = wuerfel('hausstern', 211, 160);
    for (let i = 0; i < 70; i++) form(c, kreis(-200 + st[i] * 2300, st[i + 70] * 420, 1.6 + 2.2 * st[(i * 3) % 160]), rgba('#fff4d8', nacht * (0.5 + 0.4 * Math.sin(t * 2 + i))));
  });
  const bahn = (v) => [hx - 700 * Math.cos(Math.PI * v), boden + 20 - 510 * Math.sin(Math.PI * v)];
  layer(ctx, cam, 0.6, (c) => {
    form(c, (q) => blob(q, [[-500, 720, 1], [-500, 560], [100, 500], [600, 580], [1200, 520], [1800, 585], [2500, 490], [2500, 720, 1]]), stufe('#9fb58a', '#3a3a7c', nacht), sh(600, 460, 700, 700, stufe('#e9e6a8', '#6a5a9c', nacht), 0.7));
  });
  layer(ctx, cam, 0.8, (c) => {
    // der Bogen des Tages: gestrichelt, das Mittagsstück dick und golden
    const N = 64;
    for (let i = 0; i < N * bogen; i++) if (i % 2 === 0) strich(c, [bahn(i / N), bahn((i + 0.9) / N)], rgba(stufe('#fff8e0', '#8f94d8', nacht), 0.85), 7);
    if (mittag > 0) {
      const teil = Array.from({ length: 30 }, (_, i) => bahn(mix(0.42, mix(0.42, 0.66, mittag), i / 29)));
      halo(c, ...bahn(0.54), 420, P.g2, 0.5 * mittag * (1 - nacht));
      strich(c, teil, stufe(P.g3, '#6a5a8c', nacht), 40);
      strich(c, teil.map(([x, y]) => [x - 3, y - 6]), stufe(P.g1, '#a79ac8', nacht), 20);
    }
    const [sx, sy] = bahn(sonne);
    halo(c, sx, sy, 340, P.g1, 0.95 * (1 - nacht));
    form(c, kreis(sx, sy, 62), '#fffbe2', sh(sx + 70, sy + 70, sx - 10, sy - 10, P.g2, 0.8));
  });
  layer(ctx, cam, 1, (c) => {
    // Nachbarn
    for (const [i, x, w, ton, zg] of [[0, 250, 330, '#d9c0d8', '#7a6aa8'], [1, 1620, 330, '#cfe0d8', '#5f86a0'], [2, 2060, 330, '#f0cfb0', '#a86a68'], [3, -170, 330, '#f0dcb8', '#a86a68']]) hausVorn(c, x, boden, w, 170, 110, { ton, ziegel: zg, an: Math.max(leitung(i), 0.0), nacht });
    c.drawImage(hauserde(), -400, boden - 4);
    // Keller im Schnitt
    const [tx, ty, tw, th] = HAUS.tank;
    form(c, kasten(hx - b / 2 - 4, boden + 6, b + 8, 292), '#4a3560', sh(hx - b / 2, boden, hx, boden + 200, '#8a6a94', 0.6), sh(0, boden + 300, 0, boden + 120, '#2a1c4a', 0.8));
    for (let j = 0; j < 7; j++) for (const s of [-1, 1]) form(c, rund(hx + s * (b / 2 + 8) - 26, boden + 8 + j * 41, 52, 37, 8), j % 2 ? '#a98a98' : '#8f7490', sh(hx + s * (b / 2) - 26, boden, hx + s * (b / 2) + 26, boden + 40, '#e0c0b8', 0.5));
    form(c, rund(hx - b / 2 - 34, boden + 294, b + 68, 30, 6), '#8f7490', sh(0, boden + 294, 0, boden + 322, '#d8b8b0', 0.6));
    halo(c, tx, ty, 420 * (0.6 + 0.4 * tank), P.g2, 0.75 * tank);
    form(c, rund(tx - tw / 2 - 14, ty - th / 2 - 14, tw + 28, th + 28, 40), '#3c4a86', sh(tx - tw / 2, ty - th / 2, tx, ty + 60, '#a9b8ec', 0.75));
    form(c, rund(tx - tw / 2, ty - th / 2, tw, th, 30), '#1f2358');
    if (tank > 0) {
      const klein = clamp(tank * 9);
      c.save();
      c.beginPath();
      c.roundRect(tx - tw / 2, ty - th / 2, tw, th, 30);
      c.clip();
      const h0 = ty + th / 2 - th * 0.94 * tank;
      const wl = (o, a) => [[tx - tw / 2 - 20, 1200, 1], ...Array.from({ length: 13 }, (_, i) => [tx - tw / 2 - 20 + (i * (tw + 40)) / 12, h0 + o + a * Math.sin(t * 3.2 + i * 0.95 + o)]), [tx + tw / 2 + 20, 1200, 1]];
      form(c, (q) => blob(q, wl(-10 * klein, 9 * klein)), P.g3);
      form(c, (q) => blob(q, wl(4 * klein, 7 * klein)), P.g2, sh(tx, h0, tx, h0 + 130, P.g0, 0.95), sh(tx + tw / 2, ty + th / 2, tx, ty, P.g3, 0.7));
      const f = wuerfel('blasen', 217, 60);
      for (let i = 0; i < 20; i++) { const v = (f[i] + t * (0.25 + 0.2 * f[i + 20])) % 1; form(c, kreis(tx - tw / 2 + tw * f[i + 40], ty + th / 2 - v * th * tank, 5 + 5 * f[i + 20]), rgba('#fffdf0', 0.8 * (1 - v))); }
      c.restore();
    }
    for (const dx of [-0.25, 0, 0.25]) form(c, rund(tx + dx * tw - 5, ty - th / 2 - 4, 10, th + 8, 5), 'rgba(190,204,255,.5)');
    // Haus, die Leitung vom Dach in den Tank
    hausVorn(c, hx, boden, b, wand, dach, { offen, an: Math.max(0.0, nacht), nacht, gross: true, innen: nacht > 0.02 ? (q) => {
      const [fx, fy, fw, fh] = HAUS.fenster;
      q.save();
      q.globalAlpha *= s2(nacht);
      form(q, kasten(fx - fw / 2, fy - fh / 2, fw, fh), '#f7c86c', sh(fx + 90, fy - 90, fx - 60, fy + 50, '#fff4c8', 0.95), sh(fx - fw / 2, fy + fh / 2, fx, fy, '#c9805c', 0.5));
      form(q, kasten(fx + 40, fy - 66, 62, 46), '#8f7fc0', sh(fx + 40, fy - 66, fx + 90, fy - 20, '#d9cdf0', 0.8));
      strich(q, [[fx + 88, fy + 90], [fx + 88, fy + 4]], '#7a4a5c', 5);
      form(q, [[fx + 66, fy + 8], [fx + 110, fy + 8], [fx + 98, fy - 22], [fx + 78, fy - 22]], '#fffbe2');
      zeitungsleser(q, fx - 34, fy + fh / 2 + 22, 190, t, SKEPSIS.look, SKEPSIS.hair);
      q.restore();
    } : null });
    const strom = lin(0.02, 0.2, tank) || (offen(0) >= 1 ? 1 : 0);
    const draht = [[hx - b / 2 - 16, boden - wand + 4], [hx - b / 2 - 16, boden + 60], [tx - tw / 2 + 60, boden + 60], [tx - tw / 2 + 60, ty - th / 2 - 12]];
    strich(c, draht, '#3a2c62', 13);
    const punkte = resample(draht, 90);
    if (strom > 0 && nacht < 1) for (let i = 0; i < 7; i++) { const [px, py] = punkte[Math.floor((((i / 7 + t * 0.55) % 1) * 89))]; form(c, kreis(px, py, 8), rgba(P.g0, strom * (1 - nacht))); }
    // Gartenzäune und die Leitungen darüber
    for (const [z0, z1] of [[1262, 1440], [430, 660]]) for (let x = z0; x < z1; x += 27) form(c, [[x, boden + 4], [x, boden - 62], [x + 9, boden - 74], [x + 18, boden - 62], [x + 18, boden + 4]], stufe('#fff4e0', '#6a62a8', nacht), sh(x + 20, 0, x + 4, 0, stufe('#c9a898', '#3a3578', nacht), 0.7));
    for (const [i, vx, vy, zx, zy, d] of [[0, hx - b / 2 - 10, boden - wand + 20, 250 + 180, boden - 176, -1], [1, hx + b / 2 + 10, boden - wand + 20, 1620 - 180, boden - 176, 1], [2, 1620 + 180, boden - 176, 2060 - 180, boden - 176, 1], [3, 250 - 180, boden - 176, -170 + 180, boden - 176, -1]]) {
      const l = leitung(i);
      if (l <= 0) continue;
      const kette = Array.from({ length: 40 }, (_, j) => { const v = j / 39; return [mix(vx, zx, v), mix(vy, zy, v) + 34 * Math.sin(Math.PI * v) * (0.9 + 0.1 * Math.sin(t * 2))]; });
      strich(c, kette.slice(0, Math.max(2, Math.ceil(40 * Math.min(1, l * 1.6)))), '#3a2c62', 9);
      for (let j = 0; j < 6; j++) { const v = (j / 6 + t * 0.6) % 1; if (v < l * 1.6) { const [px, py] = kette[Math.floor(v * 39)]; halo(c, px, py, 26, P.g1, 0.8 * (1 - 0.6 * nacht)); form(c, kreis(px, py, 7), P.g0); } }
    }
    // die zwei stehen im Garten und zeigen, was in ihren Plan soll: Claude auf den Mittag, Gemini aufs Dach
    for (const [wer, x, wach, rede, seite] of [['claude', 548, cl, clRede, 1], ['gemini', 1372, ge, geRede, -1]]) {
      const h = 330;
      kiSchatten(c, x, boden + 4, h, -seite * 0.3, 0.3, '#2a1c4a');
      ki(c, wer, x, boden + 6, h, { t: t + x, on: (0.35 + 0.65 * wach) * (1 - 0.35 * nacht), talk: rede, turn: seite * 0.55, nod: 0.5 * rede, arms: 'hold', raise: s2(rede) * 0.95, flip: seite < 0, l: 0.9, r: 0.9, glow: 0.35 + 0.3 * wach });
      kiSchild(c, wer, x, boden + 6, h, wach, 30, stufe('#173a68', P.cream, nacht));
    }
  });
}

// ════ 4.45 bis 4.47 · am Werkstor, drüben das Haus ════
export const DRUEBEN = [372, 474, 26, 17]; // das eine helle Fenster am anderen Ufer
export const ANZUG = { x: 1230, y: 250, h: 610 };
const nachtfluss = () => memo('nachtfluss', () => plate(W + 400, 1200, (x, y) => clamp(0.1 + 0.55 * Math.exp(-(((y - 520) / 210) ** 2)) + 0.3 * Math.exp(-(((x - 1640) / 520) ** 2 + ((y - 380) / 330) ** 2))), [[0, '#1b1c56'], [0.4, '#3c3a86'], [0.7, '#8a5f96'], [1, '#e0a084']], { grain: 0.24, seed: 221 }));
/** Der Arbeitsoverall, 1000 hoch, oben die Aufhängung. dreh 0 = Vorderseite … 1 = Rückseite, vertrag 0..1 = steckt in der Tasche, name 0..1 */
function anzug(c, t, { dreh = 0, vertrag = 0, name = 0 }) {
  const k = Math.cos(Math.PI * dreh);
  const vorn = k > 0;
  c.save();
  c.scale(Math.max(0.07, Math.abs(k)), 1);
  const sw = 9 * Math.sin(t * 1.3);
  const [f, h, d] = [P.coat, P.coatLit, P.coatDark];
  strich(c, [[-150, 92], [0, 34], [150, 92]], '#c9cfec', 14);
  for (const s of [-1, 1]) { // Ärmel
    form(c, (q) => blob(q, [[s * 128, 78, 1], [s * 205, 120], [s * 262, 330], [s * 272 + sw, 520, 1], [s * 196 + sw, 528, 1], [s * 176, 330], [s * 130, 220]], { k: 0.6 }), f, sh(s * 290, 0, s * 170, 0, s < 0 ? h : d, 0.8), sh(0, 540, 0, 420, d, 0.35));
    form(c, [[s * 190 + sw, 492], [s * 276 + sw, 484], [s * 278 + sw, 530], [s * 192 + sw, 538]], d, sh(s * 190, 480, s * 270, 540, f, 0.5));
  }
  form(c, (q) => { blob(q, [[-160, 500, 1], [0, 520], [160, 500, 1], [186 + sw, 760], [178 + sw, 990, 1], [40 + sw, 996, 1], [22, 720], [0, 620, 1], [-22, 720], [-40 + sw, 996, 1], [-178 + sw, 990, 1], [-186 + sw, 760]], { k: 0.5 }); }, f, sh(-200, 0, -40, 0, h, 0.85), sh(210, 1000, 20, 700, d, 0.85)); // Beine
  for (const s of [-1, 1]) form(c, kasten(s * 109 - 72 + sw, 940, 144, 18), '#fff1c4', sh(s * 109 + 80, 0, s * 109, 0, '#c9a878', 0.7));
  form(c, (q) => blob(q, [[-70, 62, 1], [0, 92], [70, 62, 1], [160, 100, 1], [148, 300], [166, 520, 1], [0, 536], [-166, 520, 1], [-148, 300], [-160, 100, 1]], { k: 0.5 }), f, sh(-190, 0, -10, 0, h, 0.9), sh(200, 520, 20, 260, d, 0.8));
  form(c, kasten(-162, 484, 324, 34), d, sh(-170, 0, 60, 0, f, 0.8));
  if (vorn) {
    form(c, [[-72, 60], [0, 96], [-34, 168], [-104, 92]], h);
    form(c, [[72, 60], [0, 96], [34, 168], [104, 92]], f, sh(110, 160, 20, 70, d, 0.6));
    strich(c, [[0, 100], [0, 486]], '#7a4a1c', 7);
    for (let i = 0; i < 9; i++) strich(c, [[-7, 130 + i * 40], [7, 130 + i * 40]], '#fff1c4', 6);
    // Brusttasche mit dem Vertrag
    if (vertrag > 0) {
      const y = mix(60, 0, bkk(vertrag));
      c.save();
      c.beginPath();
      c.rect(-400, -200, 800, 200 + 262);
      c.clip();
      c.translate(74, 176 + y * 1.8);
      c.rotate(0.07);
      form(c, kasten(-54, 0, 108, 150), P.paper, sh(-50, 0, 20, 60, '#ffffff', 0.8), sh(60, 150, 0, 60, '#b89f90', 0.6));
      type(c, 'CONTRACT', 0, 26, { size: 20.5, font: 'sans', weight: 700, align: 'center', color: '#3a2a5c', sp: -0.6 });
      for (let i = 0; i < 3; i++) strich(c, [[-32, 42 + i * 14], [32 - 14 * (i % 2), 42 + i * 14]], 'rgba(58,42,92,.6)', 5);
      c.restore();
    }
    form(c, (q) => q.roundRect(20, 238, 110, 118, [4, 4, 22, 22]), mixHex(f, d, 0.3), sh(20, 238, 90, 300, h, 0.6));
    form(c, kasten(16, 234, 118, 18), mixHex(f, d, 0.55));
    form(c, (q) => q.roundRect(-128, 238, 104, 118, [4, 4, 22, 22]), mixHex(f, d, 0.2), sh(-130, 238, -60, 300, h, 0.7));
    form(c, kasten(-132, 234, 112, 18), mixHex(f, d, 0.45));
  } else {
    form(c, (q) => blob(q, [[-76, 58], [0, 44], [76, 58], [60, 104], [0, 112], [-60, 104]]), h, sh(80, 110, 0, 60, d, 0.6));
    strich(c, [[-140, 150], [0, 164], [140, 150]], 'rgba(122,74,28,.55)', 6);
    form(c, (q) => q.roundRect(-128, 214, 256, 180, 14), '#2c3478', sh(-130, 210, 40, 330, '#7f95e0', 0.7));
    c.save();
    Object.assign(c, { strokeStyle: '#fff1c4', lineWidth: 4 });
    c.setLineDash([13, 9]);
    c.beginPath();
    c.roundRect(-117, 225, 234, 158, 9);
    c.stroke();
    c.restore();
    type(c, 'MY', 0, 296, { size: 76, align: 'center', color: P.cream, a: name });
    type(c, 'JOB', 0, 366, { size: 76, align: 'center', color: P.cream, a: name });
  }
  c.restore();
}
const bkk = (u) => { const v = clamp(u) - 1; return 1 + 2.5 * v ** 3 + 1.5 * v ** 2; };
export const AUFNAEHER = [ANZUG.x, ANZUG.y + 0.304 * ANZUG.h, 0.256 * ANZUG.h, 0.18 * ANZUG.h];
/** schein 0..1 = der Lichtweg vom Haus ist übers Wasser gelaufen */
export function torbild(ctx, t, cam, { schein = 1, dreh = 0, vertrag = 0, name = 0 }) {
  layer(ctx, cam, 0.3, (c) => c.drawImage(nachtfluss(), -200, -60));
  layer(ctx, cam, 0.45, (c) => { // anderes Ufer mit dem kleinen Haus
    form(c, (q) => blob(q, [[-400, 540, 1], [-400, 420], [0, 440], [260, 482], [520, 478], [900, 440], [1300, 470], [2300, 400], [2300, 540, 1]]), '#3b3479', sh(200, 400, 500, 540, '#7a5a96', 0.7));
    const [x, y] = [DRUEBEN[0], DRUEBEN[1]];
    halo(c, x, y, 150, P.g2, 0.75);
    form(c, kasten(x - 34, y - 22, 68, 50), '#6a4f86', sh(x - 34, 0, x + 20, 0, '#c98f8c', 0.7));
    form(c, [[x - 44, y - 20], [x, y - 54], [x + 44, y - 20]], '#3a2c62');
    form(c, kasten(x - DRUEBEN[2] / 2, y - DRUEBEN[3] / 2, DRUEBEN[2], DRUEBEN[3]), '#ffe9a6');
    for (const [i, bx] of [90, 190, 560, 650, 760].entries()) { form(c, kasten(bx - 22, 470 - (i % 2) * 6, 44, 34), '#2f2a66'); form(c, [[bx - 30, 472 - (i % 2) * 6], [bx, 448 - (i % 2) * 6], [bx + 30, 472 - (i % 2) * 6]], '#28235a'); }
  });
  layer(ctx, cam, 0.6, (c) => { // der Fluss und der Lichtweg
    form(c, kasten(-600, 512, 3200, 700), '#2c3480', sh(0, 512, 0, 700, '#8a6aa0', 0.6), sh(0, 1100, 0, 700, '#171a4c', 0.8));
    const w = wuerfel('wellen', 223, 400);
    for (let i = 0; i < 90; i++) { // Wellen
      const v = w[i] ** 1.6;
      const y = 524 + 420 * v;
      const x = -300 + 2500 * w[i + 100] + 26 * Math.sin(t * 0.8 + i);
      strich(c, [[x, y], [x + 30 + 120 * v, y]], i % 3 ? 'rgba(150,150,226,.35)' : 'rgba(246,190,150,.35)', 2.5 + 4 * v);
    }
    for (let i = 0; i < 64; i++) { // Lichtweg vom Haus schräg zum Tor
      const v = i / 63;
      if (v > schein) break;
      const y = 520 + 330 * v ** 1.25;
      const x = mix(405, 1190, v ** 1.15) + 20 * Math.sin(t * 2.4 + i * 1.7) * (0.3 + v);
      const b = (14 + 150 * v) * (0.65 + 0.35 * Math.sin(t * 3 + i * 2.3));
      strich(c, [[x - b, y], [x + b, y]], rgba(i % 2 ? P.g1 : P.g2, 0.85 - 0.35 * v), 4 + 7 * v);
    }
  });
  layer(ctx, cam, 0.75, (c) => { // das Kraftwerk
    const turm = (x, y, b, h) => form(c, (q) => blob(q, [[x - b / 2, y, 1], [x - b * 0.36, y - h * 0.5], [x - b * 0.31, y - h * 0.78], [x - b * 0.36, y - h, 1], [x + b * 0.36, y - h, 1], [x + b * 0.31, y - h * 0.78], [x + b * 0.36, y - h * 0.5], [x + b / 2, y, 1]], { k: 0.8 }), '#5a4a8c', sh(x - b / 2, 0, x, 0, '#d99a94', 0.65), sh(x + b / 2, y, x, y - h * 0.4, '#262260', 0.85));
    for (const [i, x, y, r] of [[0, 1480, 60, 120], [1, 1600, -10, 160], [2, 1400, 0, 90], [3, 1860, 20, 130]]) { const w = 1 + 0.06 * Math.sin(t * 0.9 + i); form(c, oval(x + 24 * Math.sin(t * 0.35 + i), y, r * 1.35 * w, r * 0.75 * w), rgba('#a98ab8', 0.55), sh(x - r, y - r, x, y, '#f2c0a8', 0.6)); }
    turm(1500, 760, 360, 600);
    turm(1860, 760, 380, 560);
    form(c, kasten(1130, 40, 62, 720), '#6a4f86', sh(1130, 0, 1170, 0, '#e8a890', 0.75));
    for (const y of [70, 150]) form(c, kasten(1130, y, 62, 30), '#efe0d8', sh(1192, 0, 1150, 0, '#8a7aa8', 0.8));
  });
  layer(ctx, cam, 1, (c) => {
    form(c, (q) => blob(q, [[-500, 1300, 1], [-500, 990], [300, 960], [800, 900], [1000, 872], [2500, 866, 1], [2500, 1300, 1]]), '#3c2f66', sh(1100, 860, 1100, 1040, '#a8748c', 0.7), sh(0, 1250, 0, 1000, '#1a1440', 0.8));
    halo(c, ANZUG.x, 560, 640, P.g3, 0.5 * lin(0.7, 1, schein));
    // Torpfeiler und Gitter
    for (const x of [880, 1590]) {
      form(c, kasten(x - 58, 150, 116, 740), '#8a4f5c', sh(x - 58, 0, x + 20, 0, '#eaa47c', 0.8 * (0.4 + 0.6 * lin(0.7, 1, schein))), sh(x + 58, 890, x, 500, '#3a2452', 0.8));
      for (let j = 0; j < 18; j++) for (let i = 0; i < 2; i++) strich(c, [[x - 58 + (j % 2 ? 58 : 29) + i * 58, 156 + j * 41], [x - 58 + (j % 2 ? 58 : 29) + i * 58, 190 + j * 41]], 'rgba(58,28,72,.4)', 4);
      for (let j = 1; j < 18; j++) strich(c, [[x - 56, 152 + j * 41], [x + 56, 152 + j * 41]], 'rgba(58,28,72,.4)', 4);
      form(c, kasten(x - 74, 122, 148, 36), '#b9828c', sh(0, 122, 0, 156, '#ffd2a8', 0.7));
    }
    for (const y of [210, 470, 840]) form(c, kasten(938, y, 594, 20), '#262256', sh(938, 0, 1240, 0, '#8a86c8', 0.6));
    for (let x = 962; x < 1530; x += 47) { form(c, kasten(x, 176, 15, 690), '#262256', sh(x, 0, x + 10, 0, '#8f8ad0', 0.75)); form(c, [[x - 5, 178], [x + 7.5, 146], [x + 20, 178]], '#262256'); }
    // der saubere Overall auf seinem Bügel
    c.save();
    c.translate(ANZUG.x, ANZUG.y - 36);
    c.rotate(0.022 * Math.sin(t * 1.1));
    strich(c, [[0, 56], [0, 18], [14, 4], [8, -14]], '#c9cfec', 8);
    scaled(c, 0, 36, ANZUG.h / 1000, (q) => anzug(q, t, { dreh, vertrag, name }));
    c.restore();
  });
}

// ════ das Tal: 4.48 bis 4.50 am hellen Mittag, 5.01 und 5.06 in Weirton bei Dämmerung ════
const TAL_Z = [900, 640, 460, 340, 262, 205, 162, 128, 100, 76, 55, 36, 18, 2];
const biegung = (z) => 26 * Math.sin(z / 150 + 0.4) * lin(20, 200, z);
const talhoehe = (x, z, breit) => {
  const e = Math.abs(x - biegung(z)) - breit - 0.1 * z;
  return e <= 0 ? 0 : 88 * (1 - Math.exp(-((e / 74) ** 1.7))) + 3 * Math.sin(x / 13 + z);
};
/** Ein Haus im Raum: Ecke links vorn bei (x, y, z), w breit, d tief, h hoch, r Dach. f, dach = Farben, hell, dunkel = Licht- und Schattenton, an = Fensterlicht 0..1 */
export function haus3d(ctx, S, { x, y = 0, z, w, d, h, r = 2.6, f, dach, an = 0, glas = '#5a7fb0', reihen = 1, fenster = 2 }, { hell = '#fff4d8', dunkel = '#5a3f7c', licht = -1, kraft = 0.7 } = {}) {
  if (z + S.d < 3) return;
  if (S.X(x + w + 1, z) < -60 && S.X(x + w + 1, z + d) < -60) return; // außerhalb des Bildes
  if (S.X(x - 1, z) > W + 60 && S.X(x - 1, z + d) > W + 60) return;
  const p = (a, b, c) => S.pt(a, b, c);
  const links = x > S.x;
  if (links || x + w < S.x) {
    const sx = links ? x : x + w;
    const q = [p(sx, y, z), p(sx, y + h, z), p(sx, y + h + r, z + d / 2), p(sx, y + h, z + d), p(sx, y, z + d)];
    form(ctx, q, mixHex(f, (links ? -1 : 1) === licht ? hell : dunkel, 0.5));
  }
  const [a, b] = [p(x, y + h, z), p(x + w, y - 1, z)];
  const k = S.k(z);
  form(ctx, [a, [b[0], a[1]], b, [a[0], b[1]]], f, sh(licht < 0 ? a[0] : b[0], a[1], (a[0] + b[0]) / 2, b[1], hell, kraft), sh(licht < 0 ? b[0] : a[0], b[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, dunkel, 0.45));
  if (r > 0) { const q = [p(x - 0.4, y + h - 0.2, z - 0.4), p(x + w + 0.4, y + h - 0.2, z - 0.4), p(x + w + 0.2, y + h + r, z + d / 2), p(x - 0.2, y + h + r, z + d / 2)]; form(ctx, q, dach, sh(...(licht < 0 ? q[3] : q[2]), ...(licht < 0 ? q[1] : q[0]), hell, kraft * 0.75)); }
  else form(ctx, [p(x, y + h, z), p(x + w, y + h, z), p(x + w, y + h, z + d), p(x, y + h, z + d)], dach, sh(...p(x, y + h, z + d), ...p(x + w, y + h, z), hell, kraft * 0.6));
  if (k < 4) return;
  for (let j = 0; j < reihen; j++) for (let i = 0; i < fenster; i++) {
    const [fx, fy] = p(x + ((i + 0.5) * w) / fenster - 0.55, y + ((j + 0.78) * h) / reihen, z);
    form(ctx, kasten(fx, fy, 1.1 * k, Math.min(1.5, (h / reihen) * 0.5) * k), an > 0 ? mixHex(glas, '#ffe08a', an) : glas);
  }
}
const TAGTOENE = [['#f3dcb0', '#b9705c'], ['#dfe3ea', '#5f74a8'], ['#e8bfa0', '#8a5a78'], ['#cfe0dc', '#7a6aa8'], ['#fff0d4', '#a8685c'], ['#d9c8e4', '#5a5590']];
/** Die Kleinstadt: Hauptstraße, Laden, Schule, Kirche, Spielfeld, dazu Häuser in Reihen und am Hang */
const kleinstadt = (breit) => memo(`kleinstadt ${breit}`, () => {
  const r = prng(231);
  const liste = [
    { art: 'laden', x: -17, z: 34, w: 12, d: 9, h: 6 }, { art: 'kirche', x: -22, z: 64, w: 9, d: 16, h: 7, r: 5 }, { art: 'schule', x: 11, z: 58, w: 26, d: 10, h: 7 }, { art: 'feld', x: 14, z: 26, w: 32, d: 20 },
  ];
  for (let z = 30; z < 215; z += 13.5) {
    for (const x of [-58, -40, -19, 9, 27, 45, 62]) {
      const w = 8 + 3 * r();
      const px = x + biegung(z) * 0.8 + 2 * r();
      const z2 = z + 3 * r();
      if (liste.slice(0, 4).some((g) => px < g.x + g.w + 2 && px + w > g.x - 2 && z2 < g.z + g.d + 3 && z2 + 8 > g.z - 4)) { r(); continue; }
      liste.push({ art: 'haus', x: px, z: z2, w, d: 7, h: 3.6 + 1.6 * r(), n: liste.length });
    }
  }
  for (let i = 0; i < 46; i++) { const z = 40 + 230 * r(); const x = (r() < 0.5 ? -1 : 1) * (breit + 0.1 * z + 14 + 44 * r()) + biegung(z); liste.push({ art: 'haus', x, z, w: 8, d: 7, h: 4, n: liste.length }); }
  return liste.map((g) => ({ ...g, y: g.art === 'haus' ? talhoehe(g.x + g.w / 2, g.z, breit) : 0 })).sort((a, b) => b.z - a.z);
});
const baeume = (breit) => memo(`baeume ${breit}`, () => {
  const r = prng(233);
  return Array.from({ length: 170 }, () => { const z = 14 + 420 * r() ** 1.3; const x = (r() < 0.5 ? -1 : 1) * (breit * 0.7 + 0.1 * z + 100 * r()) + biegung(z); return { x, z, y: talhoehe(x, z, breit), g: 3 + 3.5 * r() }; }).sort((a, b) => b.z - a.z);
});
const talhimmel = (abend) => memo(`talhimmel ${abend}`, () => (abend
  ? plate(W + 200, 800, (x, y) => clamp(0.06 + 0.7 * (y / 640) ** 1.8 + 0.34 * Math.exp(-(((x - 1060) / 460) ** 2 + ((y - 560) / 300) ** 2))), [[0, '#262463'], [0.32, '#5a4288'], [0.62, '#c4708a'], [0.86, '#f0a070'], [1, '#ffd494']], { grain: 0.24, seed: 235 })
  : plate(W + 200, 800, (x, y) => clamp(0.08 + 0.75 * (y / 620)), [[0, '#3a8ac8'], [0.45, '#86c0dc'], [0.8, '#f4e6b8'], [1, '#fff6d4']], { grain: 0.2, seed: 236 })));
/**
 * tal(ctx, t, S, { abend, breit, stadt, fenster(i), glut, dazu }): das Tal von schräg oben. abend: false = Mittag, true = Dämmerung.
 * fenster(i, haus) → [Licht 0..1, kalt 0..1] · dazu(z0, z1) zeichnet eigene Dinge zwischen zwei Tiefen (von hinten nach vorn) · strasse: Hauptstraße ja/nein
 */
export function tal(ctx, t, S, { abend = false, breit = 62, fenster = () => [0, 0], glut = 0, dazu = null, liste = kleinstadt(breit), strasse = true, dunkel = 0, glutX = 0 } = {}) {
  ctx.drawImage(talhimmel(abend), -100, S.yh - 700, W + 200, 800);
  if (dunkel > 0) flaeche(ctx, '#1f2260', 0.45 * dunkel);
  const nah = abend ? ['#3f3a70', '#8a5a80'] : ['#93a566', '#c9c47a'];
  const fern = abend ? ['#8a5f94', '#e09a88'] : ['#9cc0c8', '#e2e4c0'];
  const wald = baeume(breit);
  const licht = abend ? { hell: stufe('#ffb27a', '#8f86c8', dunkel), dunkel: '#2a2458', licht: -1, kraft: 0.55 } : {};
  let [hi, bi] = [0, 0];
  for (const [i, z] of TAL_Z.entries()) {
    const vorn = TAL_Z[i + 1] ?? -S.d + 2;
    if (z + S.d < 2) break;
    const f = lin(620, 30, z) ** 0.8;
    const halb = 0.62 * (z + S.d) + 30;
    const kontur = Array.from({ length: 45 }, (_, j) => { const x = S.x - halb + (2 * halb * j) / 44; return S.pt(x, talhoehe(x, z, breit), z); });
    const [g, h] = [stufe(stufe(fern[0], nah[0], f), '#23255c', 0.5 * dunkel), stufe(stufe(fern[1], nah[1], f), '#4a4a8c', 0.6 * dunkel)];
    const oben = Math.min(...kontur.map((q) => q[1]));
    form(ctx, [...kontur, [W + 400, H + 400], [-400, H + 400]], g, sh(0, oben, 0, S.Y(0, vorn), h, abend ? 0.55 : 0.75));
    const c0 = [biegung(z), biegung(vorn)];
    const band = (x0, x1, farbe, ...s) => form(ctx, [S.pt(x0 + c0[0], 0, z), S.pt(x1 + c0[0], 0, z), S.pt(x1 + c0[1], 0, vorn), S.pt(x0 + c0[1], 0, vorn)], farbe, ...s);
    if (z < 460) {
      band(-breit - 14, -breit + 4, stufe(abend ? '#8a6aa8' : '#5f9cc4', '#3a4290', dunkel)); // der Fluss
      if (strasse) { band(-5, 4, abend ? '#6a5080' : '#d9c8b0'); band(-0.9, -0.1, abend ? '#a87a8c' : '#fff4dc'); }
      if (strasse && z < 210) for (const q of [z - 6]) form(ctx, [S.pt(-breit + 6 + c0[0], 0, q), S.pt(breit + c0[0], 0, q), S.pt(breit + c0[0], 0, q - 4), S.pt(-breit + 6 + c0[0], 0, q - 4)], abend ? '#6a5080' : '#d9c8b0');
    }
    if (glut > 0 && (z === 205 || z === 100 || z === 55)) halo(ctx, ...S.pt(glutX, 0, z), 90 * S.k(z), P.amber, 0.3 * glut, { flat: 0.3, grain: 0 });
    for (; bi < wald.length && wald[bi].z >= vorn; bi++) {
      const b = wald[bi];
      const [x, y] = S.pt(b.x, b.y, b.z);
      const k = S.k(b.z) * b.g;
      if (x < -99 || x > W + 99 || k < 3) continue;
      const bf = lin(420, 40, b.z);
      form(ctx, oval(x, y - 0.5 * k, 0.42 * k, 0.62 * k), stufe(stufe(abend ? '#7a5688' : '#8fb0a0', abend ? '#2f2c60' : '#4f7a62', bf), '#1f2258', 0.5 * dunkel), sh(x - 0.4 * k, y - k, x + 0.1 * k, y - 0.4 * k, stufe(abend ? '#d98a7c' : '#e4dc94', '#5a5a9c', dunkel), 0.6));
    }
    if (dazu) dazu(z, vorn);
    for (; hi < liste.length && liste[hi].z >= vorn; hi++) {
      const g3 = liste[hi];
      const [an, kalt] = fenster(hi, g3);
      const [ton, dach] = TAGTOENE[(g3.n ?? hi) % TAGTOENE.length];
      const farbe = (q) => (abend ? stufe(mixHex(q, '#4a3a7c', 0.62), '#33367c', 0.55 * dunkel) : q);
      const glas = abend ? stufe('#3a3470', '#6f9af0', kalt) : '#5a7fb0';
      const grund = { ...g3, f: farbe(ton), dach: farbe(dach), an, glas };
      if (g3.art === 'feld') {
        const e = (u, v) => S.pt(g3.x + u * g3.w, 0, g3.z + v * g3.d);
        form(ctx, [e(0, 0), e(1, 0), e(1, 1), e(0, 1)], farbe('#7fa06a'), sh(...e(0, 1), ...e(1, 0), farbe('#c4cc88'), 0.7));
        const w3 = Math.max(1.5, 0.35 * S.k(g3.z));
        strich(ctx, [e(0.05, 0.08), e(0.95, 0.08), e(0.95, 0.92), e(0.05, 0.92)], '#fff8e4', w3, { zu: true });
        for (let q = 1; q < 8; q++) strich(ctx, [e(0.05 + 0.1125 * q, 0.08), e(0.05 + 0.1125 * q, 0.92)], 'rgba(255,248,228,.75)', w3 * 0.6);
        for (const u of [0.03, 0.97]) { const a = S.pt(g3.x + u * g3.w, 0, g3.z + g3.d); const k = S.k(g3.z + g3.d); strich(ctx, [a, [a[0], a[1] - 13 * k]], '#5a5a8c', 0.4 * k); form(ctx, kasten(a[0] - 1.8 * k, a[1] - 14.6 * k, 3.6 * k, 1.8 * k), '#fff8dc'); }
      } else if (g3.art === 'kirche') {
        haus3d(ctx, S, { ...grund, f: farbe('#fff6e4'), dach: farbe('#5f6a9c'), fenster: 2 }, licht);
        haus3d(ctx, S, { ...grund, x: g3.x + 2.6, w: 3.8, d: 4, z: g3.z - 1.5, h: 13, r: 0, f: farbe('#fff6e4'), dach: farbe('#5f6a9c'), fenster: 1 }, licht);
        const [m, k] = [S.pt(g3.x + 4.5, 13, g3.z + 0.4), S.k(g3.z)];
        form(ctx, [[m[0] - 2.4 * k, m[1] + 0.4 * k], [m[0] + 2.4 * k, m[1] + 0.4 * k], [m[0], m[1] - 9 * k]], farbe('#5f6a9c'), sh(m[0] - 2.4 * k, 0, m[0] + 0.6 * k, 0, farbe('#cfd8f4'), 0.8));
      } else if (g3.art === 'schule') {
        haus3d(ctx, S, { ...grund, f: farbe('#d98a68'), dach: farbe('#7a4a6c'), r: 0, reihen: 2, fenster: 8 }, licht);
        const [m, k] = [S.pt(g3.x + g3.w / 2, 7, g3.z), S.k(g3.z)];
        strich(ctx, [m, [m[0], m[1] - 6 * k]], '#6a6a9c', 0.25 * k);
        form(ctx, [[m[0], m[1] - 6 * k], [m[0] + 4 * k, m[1] - (5.4 + 0.4 * Math.sin(t * 5)) * k], [m[0], m[1] - 4.2 * k]], '#f6cf62');
      } else if (g3.art === 'laden') {
        haus3d(ctx, S, { ...grund, f: farbe('#7f9cd0'), dach: farbe('#4a5a94'), r: 0, fenster: 3 }, licht);
        const [m, k] = [S.pt(g3.x, 3.4, g3.z - 0.6), S.k(g3.z)];
        for (let q = 0; q < 6; q++) form(ctx, [[m[0] + 2 * q * k, m[1]], [m[0] + 2 * (q + 1) * k, m[1]], [m[0] + (2 * (q + 1) + 0.1) * k, m[1] + 1.1 * k], [m[0] + (2 * q + 0.1) * k, m[1] + 1.1 * k]], q % 2 ? '#fff6e4' : '#e08a5c');
      } else haus3d(ctx, S, grund, licht);
    }
  }
}

// die drei Felder auf dem Werkshof
export const FELDER = { x: [-4.4, 0, 4.4], b: 3.7, t: 3.5 };
/** Feldzeichen flach auf dem Boden, in Einheiten −1..1, y nach hinten */
const bodenzeichen = {
  0: (z, an) => { z([[-0.44, -0.62], [0.44, -0.62], [0.44, 0.46], [0.24, 0.66], [-0.44, 0.66]], '#fffaf0'); z([[0.24, 0.66], [0.24, 0.46], [0.44, 0.46]], '#c9b0a8'); for (const [y, l] of [[0.34, 0.1], [0.16, 0.3], [-0.02, 0.24]]) z([[-0.3, y - 0.035], [l, y - 0.035], [l, y + 0.035], [-0.3, y + 0.035]], '#5a4a86'); z([[-0.3, -0.36], [-0.12, -0.26], [-0.04, -0.4], [0.1, -0.24], [0.3, -0.34], [0.3, -0.42], [0.1, -0.33], [-0.04, -0.5], [-0.13, -0.36], [-0.3, -0.45]], stufe('#5a4a86', '#d7842a', an)); },
  1: (z) => { z(Array.from({ length: 25 }, (_, i) => [0.52 * Math.cos((Math.PI * i) / 24), -0.12 + 0.62 * Math.sin((Math.PI * i) / 24)]), '#fffaf0'); z([[-0.72, -0.3], [0.72, -0.3], [0.62, -0.1], [-0.62, -0.1]], '#fffaf0'); z([[-0.09, 0], [0.09, 0], [0.09, 0.56], [-0.09, 0.56]], '#c9b0a8'); },
  2: (z) => { for (const x of [-0.62, 0.5]) z([[x, -0.6], [x + 0.12, -0.6], [x + 0.12, 0.62], [x, 0.62]], '#fffaf0'); for (const x of [-0.36, -0.12, 0.12, 0.36]) z([[x - 0.035, -0.55], [x + 0.035, -0.55], [x + 0.035, 0.5], [x - 0.035, 0.5]], '#fffaf0'); for (const y of [-0.4, 0.3]) z([[-0.5, y], [0.5, y], [0.5, y + 0.09], [-0.5, y + 0.09]], '#fffaf0'); },
};
export const feldRect = (S, i) => {
  const { x, b, t } = FELDER;
  const [a, c] = [S.pt(x[i] - b / 2, 0, t / 2), S.pt(x[i] + b / 2, 0, -t / 2)];
  const k = S.k(0);
  return [S.X(x[i], 0), (a[1] + c[1]) / 2, b * k, c[1] - a[1]];
};
/** an(i) 0..1 = Feld leuchtet, du = { x, z, ph, amp } */
export function werkshof(ctx, t, S, { an = () => 0, du = null, nurHof = false }) {
  if (!nurHof) tal(ctx, t, S, {});
  const p = (x, z) => S.pt(x, 0, Math.max(z, 0.4 - S.d + 1));
  form(ctx, [p(-11, 11), p(11, 11), p(11, -9), p(-11, -9)], '#cdb9b4', sh(...p(-11, 11), ...p(6, -4), '#fff2d8', 0.8), sh(...p(11, -9), ...p(0, 2), '#8a7098', 0.6));
  for (let i = -2; i < 3; i++) strich(ctx, [p(i * 4.4 + 2.2, 11), p(i * 4.4 + 2.2, -9)], 'rgba(110,84,130,.25)', Math.max(1, 0.05 * S.k(0)));
  for (const z of [6, -4]) strich(ctx, [p(-11, z), p(11, z)], 'rgba(110,84,130,.25)', Math.max(1, 0.05 * S.k(z)));
  for (const i of [0, 1, 2]) {
    const { x, b, t: tief } = FELDER;
    const e = (u, v) => p(x[i] + (u * b) / 2, (v * tief) / 2);
    const a = an(i);
    const ton = ['#3f5cb8', '#5a4a9c', '#2f7a94'][i];
    form(ctx, [e(-1, -1), e(1, -1), e(1, 1), e(-1, 1)], stufe(mixHex(ton, '#8a7aa0', 0.45), ton, a), sh(...e(-1, 1), ...e(1, -1), stufe('#c9b8cc', '#a9c4ff', a), 0.65));
    strich(ctx, [e(-1, -1), e(1, -1), e(1, 1), e(-1, 1)], stufe('#fff4e0', P.g2, a), Math.max(2, 0.12 * S.k(0)), { zu: true });
    if (S.k(0) > 26) bodenzeichen[i]((pts, f) => form(ctx, pts.map(([u, v]) => e(u, v)), f), a);
    if (a > 0) halo(ctx, ...e(0, 0), 2.6 * S.k(0), P.g1, 0.35 * a, { flat: 0.55 });
  }
  // Zaun am Ende des Hofs
  for (let x = -11; x <= 11; x += 1.1) if (Math.abs(x) > 2.4) { const [q, w] = [S.pt(x, 0, 11), S.pt(x, 1.9, 11)]; strich(ctx, [q, w], '#5a4f86', Math.max(1.5, 0.09 * S.k(11))); }
  for (const s of [-1, 1]) for (const h of [0.5, 1.7]) strich(ctx, [S.pt(s * 11, h, 11), S.pt(s * 2.4, h, 11)], '#5a4f86', Math.max(1.5, 0.08 * S.k(11)));
  if (du) {
    const [x, y] = p(du.x, du.z);
    const k = S.k(du.z);
    form(ctx, [[x - 0.2 * k, y], [x + 0.2 * k, y], p(du.x + 1.5, du.z + 0.7), p(du.x + 1.05, du.z + 0.8)], 'rgba(70,46,100,.5)');
    if (du.dreh > 0 && du.dreh < 1) personT(ctx, x, y, 1.75 * k, { t, look: LOOK.yellow, back: 1, u: du.dreh, side: 1, l: 1, r: 0.3 });
    else if (!du.dreh) personS(ctx, x, y, 1.75 * k, { t, look: LOOK.yellow, ph: du.ph, amp: du.amp, l: 1, r: 0.3 });
    else personF(ctx, x, y, 1.75 * k, { t, look: LOOK.yellow, back: 1, l: 1, r: 0.3 });
  }
}
