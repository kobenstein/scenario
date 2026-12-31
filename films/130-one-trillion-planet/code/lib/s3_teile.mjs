// Film #130, Station D, Teil 1: Bauteile für scenes/s3.mjs (Akt 3, die Skeptikerfigur). s4a_teile.mjs benutzt die Hilfen von hier.
//
//   vorn(…)      eine Person von vorn mit eigenen Armen (verschränkt bis hängend)      nahtCD     Übergang von Station C („Claude doubts that voters …“) hierher
//   lose(…)      Zeichnung mit freier Kamera { s, x, y }                               abdruck    die Linien des Fingerabdrucks, gleich in jeder Größe
import {
  art, at, blob, circlePts, clamp, dress, even, flatLook, form, H, halo, handShape, layer, lin, limb, LOOK, memo, mix, mixHex, morph, orb, orbIn, osc, P, personF, personS, personT, plate, prng, q4, resample, rgba, s2, scaled, sh, soft, spline, trace, type, W, widthOf, words, xo,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { ki, maschine } from './zeichen.mjs';
import { flaeche, kasten, kiSchatten, kiSchild, kreis, MENGE, oval, rund, SKEPSIS, strich, stufe, wuerfel } from './s4b_teile.mjs';

export { flaeche, kasten, kreis, oval, rund, SKEPSIS, strich, stufe, wuerfel };

// ════ Hilfen ════
export const TAU = 2 * Math.PI;
/** 0..1 von a bis b, sanft an beiden Enden */
export const sanft = (t, a, b) => s2(lin(a, b, t));
/** Zeichnet mit einer Kamera { s, x, y }: Weltpunkt (0, 0) liegt bei (x, y), s px je Einheit */
export const lose = (ctx, cam, draw) => scaled(ctx, cam.x, cam.y, cam.s, draw);
/** Kamera, die den Weltpunkt (wx, wy) in die Bildmitte stellt */
export const blick = (wx, wy, s, mx = W / 2, my = H / 2) => ({ s, x: mx - wx * s, y: my - wy * s });
/** Weg der Kamera über [[Zeit, wx, wy, s], …], die Größe läuft logarithmisch */
export const weg = (glide, t, punkte) => {
  const [wx, wy, l] = glide(t, punkte.map(([z, a, b, s]) => [z, [a, b, Math.log(s)]]));
  return blick(wx, wy, Math.exp(l));
};
/** n Punkte in gleichem Abstand auf einem offenen Linienzug (resample() des Bausatzes schließt ihn zum Ring) */
export const gleich = (pts, n) => {
  const l = [0];
  for (let i = 1; i < pts.length; i++) l.push(l[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  let k = 0;
  return Array.from({ length: n }, (_, i) => {
    const z = (l.at(-1) * i) / (n - 1);
    while (k < pts.length - 2 && l[k + 1] < z) k++;
    const v = clamp((z - l[k]) / (l[k + 1] - l[k] || 1));
    return [mix(pts[k][0], pts[k + 1][0], v), mix(pts[k][1], pts[k + 1][1], v)];
  });
};
export const klipp = (ctx, pfad, draw) => {
  ctx.save();
  ctx.beginPath();
  if (Array.isArray(pfad)) trace(ctx, pfad);
  else pfad(ctx);
  ctx.clip();
  draw(ctx);
  ctx.restore();
};

/**
 * Eine Person von vorn mit eigenen Armen: auf 0 = verschränkt … 1 = sie hängen (dann genau wie personF({ arms: 'down' })).
 */
export function vorn(c, x, y, h, { t = 0, auf = 0, look = SKEPSIS.look, hair = SKEPSIS.hair, nod = 0, turn = 0, l = 1, r = 0.3, shade = 0.6, lean = 0 } = {}) {
  if (auf >= 1) return personF(c, x, y, h, { t, look, hair, arms: 'down', nod, turn, l, r, shade, lean });
  personF(c, x, y, h, { t, look, hair, arms: 'none', nod, turn, l, r, shade, lean });
  const [mantel, licht, tief] = look.coat;
  const v = s2(auf);
  const atem = 2.5 * Math.sin(t * 1.5);
  return scaled(c, x + lean * h / 1000, y, h / 1000, (q) => {
    const punkte = (seite, zu) => {
      const ruhe = [[seite * 98, -768], [seite * 138, -606], [seite * 134, -466]];
      const kreuz = [[seite * 104, -756], ...zu];
      return kreuz.map((p, i) => [mix(p[0], ruhe[i][0], v), mix(p[1], ruhe[i][1], v) - atem * (1 - v)]);
    };
    const aermel = (pts, seite, hell) => {
      const [sch, el, hg] = pts;
      form(q, limb([sch, el], [46, 43]), mantel, sh(seite * 190, -640, seite * 120, -650, licht, hell * (1 - 0.35 * v)), sh(seite * 60, -640, seite * 150, -660, tief, 0.6));
      const [dx, dy] = [hg[0] - el[0], hg[1] - el[1]];
      const n = Math.hypot(dx, dy) || 1;
      const [nx, ny] = dx * seite < 0 ? [(dy / n) * seite, (-dx / n) * seite] : [(dy / n) * -1, dx / n];
      const oben = ny < 0 ? [nx, ny] : [-nx, -ny];
      const [mx, my] = [(el[0] + hg[0]) / 2, (el[1] + hg[1]) / 2];
      form(q, limb([el, hg], [43, 31]), mantel, sh(mx - oben[0] * 46, my - oben[1] * 46, mx + oben[0] * 14, my + oben[1] * 14, tief, 0.85), sh(mx + oben[0] * 44, my + oben[1] * 44, mx + oben[0] * 14, my + oben[1] * 14, licht, hell));
    };
    const rechts = punkte(1, [[172, -604], [-66, -650]]);
    const links = punkte(-1, [[-172, -596], [72, -604]]);
    const faust = (pts, seite) => { const [a, b] = [pts[1], pts[2]]; const w = Math.atan2(b[1] - a[1], b[0] - a[0]); handShape(q, look, b[0] + 24 * Math.cos(w), b[1] + 24 * Math.sin(w), w, seite); };
    if (v > 0.3) faust(rechts, 1);
    aermel(rechts, 1, 0.2 + 0.6 * r);
    if (v > 0.3) faust(links, -1);
    else { const w = mix(-0.5, 0.2, v); handShape(q, look, links[2][0] + 22, links[2][1] - 14, w, 1); }
    aermel(links, -1, 0.2 + 0.6 * l);
  });
}
/** Dreht jemanden von vorn (0) über die Seite (0.5) auf den Rücken (1), nach links oder rechts */
export function umdrehen(c, x, y, h, v, { side = 1, ...rest }) {
  if (v <= 0) return personF(c, x, y, h, { arms: 'down', ...rest });
  if (v < 0.5) return personT(c, x, y, h, { u: 1 - v * 2, side, ...rest, turn: undefined });
  return personT(c, x, y, h, { u: v * 2 - 1, side, back: 1, ...rest, turn: undefined });
}

// ════ 3.01 · das Gartenfest ════
export const FEST = { skepsis: [1500, 850, 480], boden: 742 };
const festhimmel = () => memo('D3 festhimmel', () => plate(W + 400, 1100, (x, y) => {
  const d = Math.hypot((x - 1760) / 900, (y - 420) / 560);
  return 0.08 + 0.2 * (y / 1000) + 0.62 * Math.exp(-((d * 1.2) ** 2));
}, [[0, '#060b26'], [0.22, '#0e2446'], [0.45, '#1f4a66'], [0.68, '#6a6a7a'], [0.86, '#d49a66'], [1, '#ffcf8c']], { grain: 0.4, seed: 801 }));
const festrasen = () => memo('D3 festrasen', () => plate(W + 400, 460, (x, y) => {
  const d = Math.hypot((x - 1660) / 760, (y - 130) / 210);
  return 0.08 + 0.86 * Math.exp(-((d * 1.05) ** 2));
}, [[0, '#071026'], [0.3, '#12304a'], [0.6, '#3f5a4c'], [0.85, '#a8945a'], [1, '#e6c27c']], { grain: 0.42, seed: 802 }));
/** Punkt u 0..1 auf der Leine der Lampions. hub 0..1 = wie weit sie schon hochgezogen ist */
const festleine = (u, hub) => {
  const a = [1010, mix(640, 172, hub)];
  const b = [2060, 150];
  return [mix(a[0], b[0], u), mix(a[1], b[1], u) + mix(190, 150, hub) * 4 * u * (1 - u)];
};
const LAMPIONS = [[0.1, 62, '#ffd27a'], [0.26, 78, '#ffb35c'], [0.43, 70, '#ffe0a0'], [0.6, 84, '#ffc064'], [0.78, 66, '#ffd890']];
function lampion(c, x, y, r, farbe, t, i) {
  c.save();
  c.translate(x, y);
  c.rotate(0.05 * Math.sin(t * 1.3 + i * 1.7));
  halo(c, 0, r * 1.2, r * 4.2, farbe, 0.6 + 0.04 * Math.sin(t * 2.1 + i));
  strich(c, [[0, 0], [0, r * 0.34]], '#241c38', 4);
  form(c, oval(0, r * 1.2, r, r * 0.88), farbe, orb(0, r * 1.3, r * 0.95, '#fff6d4', 0.95), sh(-r, r * 0.4, -r * 0.2, r, '#b9682f', 0.55), sh(0, r * 2.2, 0, r * 1.4, '#a85a2c', 0.6));
  for (const k of [0.62, 0.28]) { c.strokeStyle = rgba('#8a4a26', 0.4); c.lineWidth = 3; c.beginPath(); c.ellipse(0, r * 1.2, r * k, r * 0.88, 0, 0, TAU); c.stroke(); }
  for (const py of [r * 0.34, r * 2.0]) form(c, rund(-r * 0.3, py, r * 0.6, r * 0.14, 4), '#3a2340');
  c.restore();
}
const ZIEHER = [
  { x: 150, h: 455, wer: MENGE[4], y: 868 }, { x: 372, h: 430, wer: MENGE[1], y: 852 }, { x: 580, h: 462, wer: MENGE[2], y: 872 }, { x: 792, h: 436, wer: MENGE[0], y: 856 },
];
/** hub 0..1 = die Leine geht hoch · arme 0..1 lässt sie die Arme verschränken · sie: false lässt sie weg */
export function fest(ctx, t, cam, { hub = 1, sie = true, nod = 0, turn = 0 } = {}) {
  const u = wuerfel('festbusch', 803, 80);
  layer(ctx, cam, 0.35, (c) => {
    c.drawImage(festhimmel(), -200, -120);
    for (let i = 0; i < 26; i++) form(c, kreis(u[i] * 1150, 30 + 420 * u[i + 30] ** 1.4, 1.6 + 1.6 * u[i + 50]), rgba('#dfeaff', 0.55 + 0.35 * Math.sin(t * 1.4 + i)));
  });
  layer(ctx, cam, 0.6, (c) => {
    form(c, (q) => { q.moveTo(-200, 800); blob(q, [[-200, 560], [60, 470], [300, 545], [520, 500], [760, 575], [980, 540], [1220, 590], [1500, 545], [1760, 580], [2150, 520]], { close: false, move: false }); q.lineTo(2150, 800); q.closePath(); }, '#0c2036', sh(1900, 420, 1000, 640, '#5c6a5c', 0.75));
  });
  layer(ctx, cam, 1, (c) => {
    c.drawImage(festrasen(), -200, FEST.boden);
    // Baum rechts, an ihm hängt das andere Ende
    form(c, (q) => blob(q, [[1790, 760, 1], [1806, 560], [1796, 330], [1850, 100], [1960, 90], [1930, 330], [1912, 560], [1944, 760, 1]]), '#1c1a38', sh(1780, 400, 1860, 420, '#c98a54', 0.8));
    // Mast links von der Leine, darüber läuft das Seil
    form(c, kasten(996, 128, 20, 640), '#1c2246', sh(1022, 0, 1000, 0, '#d79a5c', 0.85));
    form(c, kreis(1006, 132, 22), '#2c3360', sh(1030, 120, 1000, 140, '#ffcf8c', 0.8));
    const pts = Array.from({ length: 31 }, (_, i) => festleine(i / 30, hub));
    strich(c, pts, '#d9b98a', 4);
    const zug = 7 * Math.sin(t * 5.2) * (1 - 0.6 * hub);
    const seil = ZIEHER.map((p) => [p.x + 0.19 * p.h - 26 - zug, p.y - 0.68 * p.h]);
    strich(c, [[1010, festleine(0, hub)[1]], [1006, 112]], '#d9b98a', 5);
    strich(c, [[1000, 114], ...seil.toReversed(), [-160, 640]], '#cdb48e', 6);
    LAMPIONS.forEach(([v, r, farbe], i) => { const [x, y] = festleine(v, hub); lampion(c, x, y, r, farbe, t, i); });
    ZIEHER.forEach((p, i) => {
      form(c, [[p.x - 16, p.y], [p.x + 40, p.y], [p.x - 150, p.y + 66], [p.x - 230, p.y + 58]], rgba('#050a1e', 0.5));
      personS(c, p.x - zug - 26, p.y, p.h, { t: t + i, look: p.wer.look, hair: p.wer.hair, arms: 'pull', lean: 0.62 + 0.1 * Math.sin(t * 5.2 + 0.4), nod: 0.4, l: 0.1, r: 0.95, front: 0.8 });
    });
    if (sie) {
      const [x, y, h] = FEST.skepsis;
      form(c, [[x - 40, y], [x + 44, y], [x - 130, y + 92], [x - 260, y + 80]], rgba('#0a0c22', 0.5));
      vorn(c, x, y, h, { t, nod, turn, l: 0.35, r: 1 });
    }
  });
}
/**
 * Übergang von Station C hierher. C trägt ihn als `out` der Zeile „Claude doubts that voters and governments …“ ein: import { nahtCD } from '../lib/s3_teile.mjs'.
 * Bedingung aus der Nahttabelle: die Person im pflaumenfarbenen Mantel steht bei C am Ende bei x 1500, Fuß y 850, Kopf y 380 (480 px hoch), Arme verschränkt. Das Licht der Lampions läuft von rechts über das Bild.
 */
export const nahtCD = {
  k: 'fn', lead: 0.7, dur: 1.2,
  fn(ctx, u, before, after, t) {
    before(ctx);
    if (u <= 0) return;
    const kante = mix(W + 420, -520, s2(u));
    const rand = Array.from({ length: 25 }, (_, i) => { const y = -40 + i * 48; return [kante + 150 * Math.sin(y * 0.0042 + 0.7) + 26 * Math.sin(y * 0.021 + t * 2), y]; });
    klipp(ctx, [...rand, [W + 60, H + 60], [W + 60, -60]], (c) => after(c));
    ctx.save();
    ctx.globalAlpha *= Math.sin(Math.PI * u);
    strich(ctx, rand, rgba('#ffcf8c', 0.5), 10);
    ctx.restore();
    vorn(ctx, ...FEST.skepsis, { t, l: 0.35, r: 1 });
  },
};

// ════ 3.02 · das Kostüm ════
export const KULISSE = { x: 366, y: 118, s: 0.62 }; // hier hängt das Fest als gemalte Pappe
const pappe = () => memo('D3 pappe', () => plate(W + 200, H + 200, (x, y) => {
  const d = Math.hypot((x - 900) / 1100, (y - 560) / 700);
  return 0.12 + 0.7 * Math.exp(-((d * 1.1) ** 2)) + 0.03 * Math.sin(x * 0.16);
}, [[0, '#2a1a30'], [0.35, '#6d4438'], [0.7, '#b98555'], [1, '#e8bd84']], { grain: 0.4, seed: 811 }));
const buehnenboden = () => memo('D3 buehnenboden', () => plate(W + 200, 330, (x, y) => {
  const d = Math.hypot((x - 1100) / 900, (y - 60) / 220);
  return 0.1 + 0.85 * Math.exp(-((d * 1.05) ** 2));
}, [[0, '#1e1430'], [0.4, '#6a4640'], [0.75, '#c08e5e'], [1, '#f0cb94']], { grain: 0.4, seed: 812 }));
const festGemalt = () => art('D3 fest gemalt', W, H, (c) => fest(c, 478.2, { x: 0, y: 0, z: 1 }, { hub: 1 }), 0.7);
/** Der Mantel ohne Person, wie er über den Armen liegt oder hängt. Ursprung Mitte oben */
export function leererMantel(c, b, h, look) {
  const [m, hell, tief] = look.coat;
  form(c, (q) => blob(q, [[-b * 0.2, 0], [b * 0.2, 0], [b * 0.42, h * 0.1], [b * 0.5, h * 0.62], [b * 0.4, h * 0.6], [b * 0.38, h * 0.98, 1], [-b * 0.38, h, 1], [-b * 0.4, h * 0.6], [-b * 0.5, h * 0.62], [-b * 0.42, h * 0.1]]), m, sh(-b * 0.5, 0, -b * 0.05, h * 0.3, hell, 0.7), sh(b * 0.5, h, 0, h * 0.5, tief, 0.85));
  strich(c, [[0, h * 0.05], [b * 0.02, h * 0.95]], tief, Math.max(2, b * 0.016));
}
/** p: { schild 0..1, du 0..1 (Weg hinter den Paravent), gelb 0..1 (deine Jacke fliegt über die Kante), raus 0..1, zu 0..1 (Arme verschränken), kopf −1..1 } */
export function pappbuehne(ctx, t, cam, p) {
  layer(ctx, cam, 0.85, (c) => {
    c.drawImage(pappe(), -100, -100);
    // die gemalte Kulisse mit weißem Schnittrand
    const { x, y, s } = KULISSE;
    form(c, kasten(x - 12, y - 12, W * s + 24, H * s + 24), '#e9cfa4', sh(x, y + H * s + 14, x, y + H * s - 60, '#8a5c44', 0.7));
    c.drawImage(festGemalt(), x, y, W * s, H * s);
    p.kulisse?.(c);
    for (const k of [0.25, 0.75]) strich(c, [[x + W * s * k, -80], [x + W * s * k, y - 8]], '#3a2338', 5);
  });
  layer(ctx, cam, 1, (c) => {
    c.drawImage(buehnenboden(), -100, 790);
    form(c, kasten(-100, 786, W + 200, 10), '#e8bf86');
    if (p.steigt < 1) c.translate(0, 760 * (1 - p.steigt)); // im Übergang fahren Paravent und du von unten herein
    // du mit dem Mantel über den Armen, dann hinter dem Paravent
    if (p.du < 1) {
      const x = mix(520, 1330, p.du);
      const h = 540;
      form(c, oval(x + 10, 902, 90, 12), rgba('#1e1430', 0.5));
      personS(c, x, 900, h, { t, ph: (x - 520) / (0.6 * h), amp: Math.min(1, 6 * p.du, 1) * (p.du > 0 ? 1 : 0), arms: 'carry', look: LOOK.yellow, l: 0.9, r: 0.5, loadH: 330, load: (q, lx, ly, lw) => { q.save(); q.translate(lx + 20, ly + 96); leererMantel(q, lw * 1.35, 400, SKEPSIS.look); q.restore(); } });
    }
    // sie kommt rechts heraus
    if (p.raus > 0) {
      const x = mix(1350, 1640, p.raus);
      form(c, oval(x + 10, 902, 90, 12), rgba('#1e1430', 0.5));
      if (p.dreh <= 0) personS(c, x, 900, 540, { t, ph: (x - 1350) / 324, amp: p.raus < 1 ? Math.min(1, (1 - p.raus) * 6) : 0, look: SKEPSIS.look, hair: SKEPSIS.hair, l: 1, r: 0.3 });
      else if (p.dreh < 1) personT(c, x, 900, 540, { t, u: p.dreh, side: 1, look: SKEPSIS.look, hair: SKEPSIS.hair, l: 1, r: 0.3 });
      else vorn(c, x, 900, 540, { t, auf: 1 - p.zu, turn: p.kopf, nod: 0.25 * p.zu, l: 1, r: 0.3 });
    }
    // Paravent aus drei Pappen
    const oben = 334;
    for (const [i, [x0, x1, d0, d1, hell]] of [[1160, 1268, 0, 22, 0.9], [1268, 1392, 22, -4, 0.35], [1392, 1486, -4, 20, 0.75]].entries()) {
      form(c, [[x0, oben + d0], [x1, oben + d1], [x1, 912 + d1 * 0.6], [x0, 912 + d0 * 0.6]], '#a06f49', sh(x0, 0, x1 + 30, 0, '#f0c890', hell), sh(0, 930, 0, 700, '#4a2c34', 0.7));
      for (let k = 1; k < 9; k++) strich(c, [[mix(x0, x1, k / 9), oben + 8 + mix(d0, d1, k / 9)], [mix(x0, x1, k / 9), 908]], rgba('#5a3830', 0.16), 3);
      strich(c, [[x0, oben + d0], [x1, oben + d1]], '#ffe3b4', 7);
      if (i) strich(c, [[x0, oben + d0], [x0, 908]], rgba('#3a2230', 0.7), 5);
    }
    if (p.gelb > 0) { // deine Regenjacke hängt über der Kante
      const g = p.gelb;
      const bogen = -150 * Math.sin(Math.PI * Math.min(1, g * 1.15));
      c.save();
      c.translate(1322, mix(430, oben + 2, s2(Math.min(1, g * 1.4))) + bogen);
      c.rotate(0.5 * (1 - g) + 0.02 * Math.sin(t * 2.2));
      klipp(c, kasten(-200, -400, 400, g < 0.5 ? 400 + (oben + 14 - mix(430, oben + 2, s2(g * 1.4)) - bogen) : 900), (q) => leererMantel(q, 190, 210, LOOK.yellow));
      c.restore();
    }
    if (p.steigt < 1) c.translate(0, -760 * (1 - p.steigt));
    // Schild an zwei Schnüren
    const sy = mix(-330, 0, p.schild);
    c.save();
    c.translate(560, 40 + sy);
    c.rotate(0.03 * Math.sin(t * 2.3) * (1.4 - p.schild));
    for (const d of [-190, 190]) strich(c, [[d, -400], [d, 96]], '#3a2338', 6);
    form(c, kasten(-292 + 10, 90 + 14, 584, 196), rgba('#1e1430', 0.4));
    form(c, [[-292, 92], [288, 86], [294, 280], [-288, 286]], P.paper, sh(-300, 60, 60, 200, '#fff8e6', 0.8), sh(200, 310, 80, 160, '#b58f6c', 0.6));
    type(c, 'THE SKEPTIC', 0, 184, { size: 102, align: 'center', color: '#3b2350', sp: 3 });
    type(c, 'PLAYED BY US', 0, 250, { size: 44, font: 'sans', weight: 700, align: 'center', color: '#6a4a7c', sp: 8 });
    c.restore();
    // Scheinwerfer
    halo(c, 1080, 640, 760, '#ffdf9e', 0.3 * (p.schein ?? 1), { flat: 0.8 });
  });
  layer(ctx, cam, 1.5, (c) => {
    c.drawImage(soft('D3 pappbogen', 2240, 1300, (q) => {
      form(q, (z) => { z.rect(0, 0, 2240, 1300); z.moveTo(1960, 1300); z.bezierCurveTo(2010, 700, 1980, 250, 1800, 160); z.bezierCurveTo(1340, 96, 900, 96, 440, 160); z.bezierCurveTo(260, 250, 230, 700, 280, 1300); z.closePath(); }, '#3a2030', sh(1120, 640, 60, 640, '#7a4c3a', 0.35));
    }, 8), -160, -110, 2240, 1300);
  });
}

// ════ 3.03 bis 3.07 · das Verhör ════
export const RAUM = { boden: 690, ki: [['claude', 500], ['gemini', 780], ['astra', 1060]], kiY: 764, kiH: 500, sie: [1470, 836, 580], buch: [800, 830] };
const raumwand = () => memo('D3 raumwand', () => plate(W + 400, 900, (x, y) => {
  const d = Math.hypot((x - 960) / 760, (y - 500) / 430);
  return 0.1 + 0.8 * Math.exp(-((d * 1.05) ** 2));
}, [[0, '#050a22'], [0.3, '#0d2340'], [0.6, '#1f4c66'], [0.85, '#8a8a78'], [1, '#e2bd84']], { grain: 0.4, seed: 821 }));
const raumwandDunkel = () => memo('D3 raumwand dunkel', () => plate(W + 400, 900, (x, y) => 0.12 + 0.3 * Math.exp(-(((x - 960) / 700) ** 2 + ((y - 520) / 420) ** 2)), [[0, '#050a22'], [0.3, '#0b1c38'], [1, '#1f4c66']], { grain: 0.4, seed: 822 }));
const raumboden = () => memo('D3 raumboden', () => plate(W + 400, 640, (x, y) => {
  const d = Math.hypot((x - 1060) / 820, (y - 140) / 250);
  return 0.08 + 0.74 * Math.exp(-((d * 1.1) ** 2));
}, [[0, '#060a20'], [0.35, '#15283f'], [0.7, '#5c5a5c'], [1, '#c9a070']], { grain: 0.4, seed: 823 }));
/** Der Schatten einer KI an der Wand: Mantel und runder Kopf in einer Farbe */
const kiFlach = (c, x, y, h, farbe, nick) => personF(c, x, y, h / 1.32, { t: 0, look: flatLook(farbe), short: 0.35, arms: 'down', head: (q) => form(q, kreis(0, -166 + nick, 236), farbe) });
/** p: { licht 0..1, lampe [x, y] in der Welt, nickt 0..1, blick 0..1 (sie sehen einander an), eins 0..1 (die drei Schatten werden einer), buch 0..1 (Licht auf dem Buch, alle drei lesen), sie } */
export function verhoer(ctx, t, cam, p) {
  const { boden, ki: drei, kiY, kiH } = RAUM;
  const nick = p.nickt * Math.sin(t * 5.4);
  layer(ctx, cam, 0.8, (c) => {
    c.drawImage(raumwandDunkel(), -200, -200);
    c.save();
    c.globalAlpha *= p.licht;
    c.drawImage(raumwand(), -200, -200);
    c.restore();
    // die Schatten der drei: erst jeder für sich, dann ein einziger. Deckend, damit sie beim Zusammenlaufen keine Flecken machen
    if (p.licht > 0) {
      const e = p.eins;
      const farbe = stufe('#081830', '#0c2138', p.licht, 8);
      drei.forEach(([, x]) => {
        const h = kiH * mix(1.16, 1.62, e);
        c.save();
        c.globalAlpha *= p.licht;
        kiFlach(c, mix(x - 96, 630, e), mix(boden + 34, boden + 130, e), h, farbe, 18 * nick * (1 - e));
        c.restore();
      });
    }
  });
  layer(ctx, cam, 1, (c) => {
    c.drawImage(raumboden(), -200, boden);
    form(c, kasten(-200, boden - 5, W + 400, 8), '#0a1630');
    const [bx, by] = RAUM.buch;
    // die drei stehen hinter dem Buch
    drei.forEach(([wer, x], i) => {
      kiSchatten(c, x, kiY, kiH, -0.3, 0.45 * p.licht);
      const zumLicht = (1 - p.blick) * (1 - p.buch);
      const einander = [0.7, 0.35 * Math.sin(t * 2.2), -0.7][i];
      ki(c, wer, x, kiY, kiH, {
        t: t + i * 1.9, on: 0.35 + 0.65 * p.licht, turn: 0.6 * zumLicht + einander * p.blick * (1 - p.buch) + [0.35, 0, -0.35][i] * p.buch,
        nod: 1.9 * nick - 1.5 * p.buch, tilt: 0.07 * nick + [0.1, 0.03, -0.1][i] * p.buch, arms: i === 1 ? 'pocket' : 'down', l: 0.15, r: 0.35 + 0.65 * p.licht, shade: 0.7, glow: 0.35 + 0.2 * p.licht,
      });
      kiSchild(c, wer, x, kiY, kiH, p.namen, 30);
    });
    // das Buch: dick, aufgeschlagen, von schräg oben
    halo(c, bx, by - 30, 560, P.c2, 0.4 * p.buch, { flat: 0.5 });
    form(c, [[bx - 372, by + 86], [bx + 380, by + 86], [bx + 330, by - 62], [bx - 322, by - 62]], '#0b1530');
    const seite = (d) => {
      const rand = [[bx, by - 60], [bx + d * 150, by - 88], [bx + d * 316, by - 72], [bx + d * 366, by + 66], [bx + d * 180, by + 46], [bx, by + 78]];
      form(c, (q) => { q.moveTo(...rand[0]); q.quadraticCurveTo(...rand[1], ...rand[2]); q.lineTo(...rand[3]); q.quadraticCurveTo(...rand[4], ...rand[5]); q.closePath(); }, mixHex('#5a6a80', '#efe6cf', Math.round(12 * Math.max(0.35 * p.licht, p.buch)) / 12), sh(bx, by, bx + d * 190, by - 10, '#33405e', 0.75), sh(bx + d * 380, by - 40, bx + d * 220, by, '#cfeaf2', 0.4 * p.buch));
      for (let z = 0; z < 6; z++) { const v = (z + 0.7) / 6.6; const y0 = mix(by - 52, by + 64, v); strich(c, [[bx + d * (40 + 4 * v), y0 - 12], [bx + d * mix(180, 200, v), y0 - 26 + 6 * v], [bx + d * mix(292, 326, v), y0 - 14 + 4 * v]], rgba('#26304e', 0.55), 5); }
    };
    seite(-1);
    seite(1);
    // sie, mit der Lampe in der Hand
    const [lx, ly] = p.lampe;
    halo(c, lx - 60, ly, 640, '#ffe2a4', 0.55 * p.licht);
    if (p.sie !== false) {
      const [x, y, h] = RAUM.sie;
      form(c, [[x - 40, y], [x + 60, y], [x + 330, y + 70], [x + 190, y + 90]], rgba('#050818', 0.55));
      verhoerFigur(c, t, x, y, h, p);
    }
    if (p.lampeFaellt > 0) { // sie lässt die Lampe los, die liegt dann am Boden
      const v = p.lampeFaellt;
      const [x, y, h] = RAUM.sie;
      schreibtischlampe(c, x - 214 * h / 1000 - 40 * v, mix(y - 580 * h / 1000, 800, v * v), h * 0.34, p.licht * (1 - 0.6 * v), -0.16 - 0.5 * v);
    }
  });
}
export function verhoerFigur(c, t, x, y, h, p) {
  personS(c, x, y, h, { t, look: SKEPSIS.look, hair: SKEPSIS.hair, flip: true, arms: p.arm > 0 ? 'carry' : 'open', act: p.hebt ?? 0.4, hold: 1 - s2(p.arm ?? 0), low: -0.13 * (1 - s2(p.arm ?? 0)), l: 0.15, r: 1, front: 0.9 * (1 - s2(p.arm ?? 0)), nod: 0.1 });
  const act = p.hebt ?? 0.4;
  const hx = x - mix(214, 226, act) * h / 1000;
  const hy = y - mix(580, 770, act) * h / 1000;
  if (!p.lampeFaellt) schreibtischlampe(c, hx, hy, h * 0.34, p.licht);
}
/** Eine Klemmlampe in der Hand, Schirm nach links. Ursprung am Griff */
function schreibtischlampe(c, x, y, g, an, w = -0.16) {
  c.save();
  c.translate(x, y);
  c.rotate(w);
  c.scale(g / 200, g / 200);
  form(c, rund(-14, -12, 96, 26, 12), '#2a2f58', sh(0, -14, 0, 4, '#8f9ad0', 0.8));
  form(c, (q) => { q.moveTo(-6, -34); q.lineTo(-6, 34); q.lineTo(-118, 84); q.quadraticCurveTo(-134, 0, -118, -84); q.closePath(); }, '#3a4690', sh(0, -90, 0, 10, '#a9b8f4', 0.85), sh(0, 90, 0, 20, '#141a40', 0.85));
  form(c, oval(-118, 0, 17, 82), stufe('#2a2f58', '#fff6d4', an), sh(-100, 0, -128, 0, P.amber, 0.5 * an));
  halo(c, -130, 0, 210, '#fff0c0', 0.9 * an);
  c.restore();
}

// ════ 3.08, 3.09 · durch die Luke aufs Dach ════
export const DACH = { kante: 858, luke: [900, 1120], sonne: [430, 330, 236], du: [1500, 858, 430], leiter: 1010 };
const dachhimmel = () => memo('D3 dachhimmel', () => plate(W + 300, 1700, (x, y) => {
  const d = Math.hypot(x - 100 - DACH.sonne[0], y - 100 - DACH.sonne[1]);
  return 0.16 + 0.34 * clamp((y - 100) / 900) + 0.6 * Math.exp(-((d / 520) ** 1.4));
}, [[0, '#0c3a78'], [0.25, '#1f69a8'], [0.5, '#5fa9c8'], [0.75, '#f3dfa8'], [1, '#fff6d6']], { grain: 0.2, seed: 831 }));
const kellerwand = () => memo('D3 kellerwand', () => plate(W + 200, 1000, (x, y) => {
  const strahl = Math.abs(x - 100 - 1010 - (y - 0) * 0.16) / (130 + y * 0.12);
  return 0.08 + 0.75 * Math.exp(-(strahl ** 2.4)) * (1 - y / 1500);
}, [[0, '#050a20'], [0.3, '#0d2340'], [0.6, '#2a5a74'], [1, '#bcd4c4']], { grain: 0.42, seed: 832 }));
/** Beide Arme an der Leiter, von hinten gesehen: sie greifen abwechselnd nach oben und liegen vor ihr, also hinter Kopf und Mantel. v 0 = hängen wie bei arms 'down' … 1 = an den Holmen */
function kletterarme(ctx, x, y, h, v, schritt) {
  const [stoff, licht, tief] = SKEPSIS.look.coat;
  const [haut, hautLicht, hautTief] = SKEPSIS.look.skin;
  scaled(ctx, x, y, h / 1000, (c) => {
    for (const d of [-1, 1]) {
      const hoch = 0.5 + 0.5 * d * Math.sin(schritt * Math.PI);
      const an = (a, b) => [d * mix(a[0], b[0], v), mix(a[1], b[1], v)];
      const hand = an([134, -440], [102, mix(-868, -1040, hoch)]);
      form(c, oval(hand[0], hand[1], 25, 31), haut, sh(hand[0] - 30, 0, hand[0], 0, hautLicht, 0.7), sh(0, hand[1] + 34, 0, hand[1], hautTief, 0.6 * v));
      const arm = limb([[d * 98, -766], an([138, -606], [176, mix(-742, -850, hoch)]), an([134, -466], [108, mix(-846, -1016, hoch)])], [47, 45, 31]);
      const aussen = Math.max(...arm.map(([px]) => d * px));
      form(c, arm, stoff, sh(d * 40, -640, d * 160, -640, tief, 0.5 * (1 - v)), sh(d * 130, -600, d * 130, -800, tief, 0.6 * v), sh(d * (aussen + 22), -606, d * (aussen - 44), -596, licht, d < 0 ? 0.95 : 0.3));
    }
  });
}
/** cy = Höhe der Kamera in der Welt (0 = Dach, 880 = im Raum). p: { steigt 0..1 (aus dem Raum bis zur Hüfte in der Luke), frage 0..1 (Kopf von der Sonne zum Rauch) } */
export function dach(ctx, t, cam, cy, p) {
  layer(ctx, cam, 0.4, (c) => {
    c.save();
    c.translate(0, -cy * 0.35);
    c.drawImage(dachhimmel(), -100, -100);
    const [x, y, r] = DACH.sonne;
    c.globalAlpha *= p.sonne ?? 1;
    halo(c, x, y, r * (3.1 + 0.05 * Math.sin(t * 1.9)), '#fff0b8', 0.8);
    form(c, kreis(x, y, r), '#fff3c8', sh(x + r, y + r, x - 20, y, P.g2, 0.75));
    c.restore();
  });
  layer(ctx, cam, 0.7, (c) => { // Dächer dahinter
    c.save();
    c.translate(0, -cy * 0.8);
    const w = wuerfel('daecher', 833, 60);
    let x = -140;
    for (let i = 0; x < 2100; i++) { const b = 110 + 150 * w[i]; const h = 60 + 130 * w[i + 20]; form(c, kasten(x, 900 - h, b, 500), i % 2 ? '#2f6a86' : '#28597a', sh(x - 10, 0, x + b * 0.5, 0, '#f0dca8', 0.55)); x += b - 4; }
    c.restore();
  });
  layer(ctx, cam, 1, (c) => {
    c.save();
    c.translate(0, -cy);
    const [l0, l1] = DACH.luke;
    const k = DACH.kante;
    // Raum darunter
    c.drawImage(kellerwand(), -100, k + 60, W + 200, 1040);
    if (cy > 250) {
      const da = s2(p.ki ?? 1);
      form(c, kasten(-100, k + 940, W + 200, 200), '#081428', sh(1080, k + 940, 700, k + 1040, '#6f9a9a', 0.6));
      RAUM.ki.forEach(([wer], i) => { if (da <= 0) return; const x = 210 + i * 220 - 800 * (1 - da); kiSchatten(c, x, k + 962, 400, -0.3, 0.5); ki(c, wer, x, k + 962, 400, { ph: x / 170, amp: 0.8 * Math.min(1, 6 * (1 - da)), t: t + i * 1.9, on: 0.55, turn: 0.75, nod: 0.9 * p.steigt, l: 0.05, r: 0.8, shade: 0.9, glow: 0.2 }); });
      form(c, [[940, k + 944], [1220, k + 944], [1330, k + 1040], [960, k + 1040]], rgba('#d9ead0', 0.28));
    }
    // Leiter
    for (const d of [-46, 46]) form(c, kasten(DACH.leiter + d - 6, k - 70, 12, 1016), '#8a6a48', sh(DACH.leiter + d - 8, 0, DACH.leiter + d + 6, 0, '#ffe9b4', 0.8));
    for (let i = 0; i < 17; i++) form(c, kasten(DACH.leiter - 44, k - 40 + i * 58, 88, 9), '#a17f58', sh(0, k - 42 + i * 58, 0, k - 30 + i * 58, '#ffe9b4', 0.7));
    // sie steigt
    const fuss = mix(k + 930, k + 236, p.steigt);
    const schritt = (k + 930 - fuss) / 130;
    if (p.sie !== false) klipp(c, kasten(-200, -400, W + 400, 2400), (q) => {
      const oben = p.steigt >= 1 ? 1 : 0;
      const greift = s2(lin(0, 0.1, p.steigt)) * (1 - s2(lin(0.8, 0.94, p.steigt)));
      const kx = DACH.leiter + 6 * Math.sin(schritt * Math.PI);
      if (greift > 0) kletterarme(q, kx, fuss, 470, greift, schritt);
      personF(q, kx, fuss, 470, { t, back: 1, ph: schritt * 0.5, amp: 0.9 * lin(0, 0.05, p.steigt) * (1 - lin(0.93, 0.98, p.steigt)), arms: greift > 0 ? 'none' : 'down', look: SKEPSIS.look, hair: SKEPSIS.hair, turn: p.frage, away: 1 - 0.12 * Math.abs(p.frage), l: 0.95, r: 0.3 + 0.1 * oben });
      if (greift > 0 && greift < 0.3) { // solange die Arme noch hängen, liegen sie vor dem Mantel
        q.save();
        q.globalAlpha *= 1 - lin(0.05, 0.3, greift);
        kletterarme(q, kx, fuss, 470, greift, schritt);
        q.restore();
      }
    });
    // Dach im Schnitt: Pappe, Dämmung, Balken. Vor ihr, damit sie in der Luke steckt
    for (const [a, b] of [[-200, l0], [l1, W + 200]]) {
      form(c, kasten(a, k, b - a, 72), '#4a3a4c', sh(0, k + 80, 0, k + 20, '#1c1830', 0.8));
      form(c, kasten(a, k - 14, b - a, 20), '#2e2a40', sh(0, k - 16, 0, k, '#e8b878', 0.85));
    }
    for (const x of [l0 - 14, l1 - 6]) form(c, kasten(x, k - 48, 20, 122), '#3a3350', sh(x - 4, 0, x + 18, 0, '#ffe0a8', 0.8));
    // die Klappe liegt offen daneben
    form(c, [[l1 + 10, k - 40], [l1 + 34, k - 48], [l1 + 176, k - 224], [l1 + 152, k - 232]], '#5a4a60', sh(l1 + 20, k - 220, l1 + 110, k - 130, '#ffe9b4', 0.8));
    // du am Grill
    const [dx, dy, dh] = DACH.du;
    const [gx, gy] = [dx + 178, dy];
    for (const [a, b] of [[-34, -56], [30, 58], [0, 4]]) strich(c, [[gx + a, gy - 118], [gx + b, gy - 12]], '#1c1a30', 9);
    form(c, (q) => { q.moveTo(gx - 86, gy - 150); q.lineTo(gx + 86, gy - 150); q.quadraticCurveTo(gx + 74, gy - 92, gx, gy - 88); q.quadraticCurveTo(gx - 74, gy - 92, gx - 86, gy - 150); }, '#26223c', sh(gx - 90, gy - 150, gx, gy - 110, '#e8a868', 0.8));
    form(c, oval(gx, gy - 151, 86, 12), '#ff9f4a', orb(gx, gy - 151, 70, '#ffe9a0', 0.8));
    halo(c, gx, gy - 160, 120, P.amber, 0.7 + 0.1 * Math.sin(t * 7));
    personS(c, dx, dy, dh, { t, look: LOOK.yellow, arms: 'pull', l: 1, r: 0.35, nod: -0.15 + 0.1 * Math.sin(t * 1.1) });
    strich(c, [[dx + 84, dy - 292], [gx - 14, gy - 166]], '#a9b0c8', 7);
    // die Rauchfahne: sie zieht zur Sonne hin und wird groß
    for (let i = 0; i < 15; i++) {
      const v = ((i / 15 + t * 0.09) % 1);
      const [px, py, pr] = [gx + 8 + 90 * Math.sin(v * 3.4 + 0.4) - 240 * v * v, gy - 190 - 700 * v, 34 + 150 * v];
      c.save();
      c.globalAlpha *= 0.8 * Math.sin(Math.PI * Math.min(1, v * 1.05)) ** 0.7;
      c.drawImage(rauchball(), px - pr, py - pr, 2 * pr, 2 * pr);
      c.restore();
    }
    // Flimmern über der heißen Dachpappe
    for (let i = 0; i < 9; i++) { const v = (t * 0.5 + i * 0.37) % 1; strich(c, Array.from({ length: 9 }, (_, j) => [620 + i * 34 + j * 2 + 6 * Math.sin(j * 1.1 + t * 4 + i), k - 24 - v * 70 - j * 11]), rgba('#fff3c8', 0.16 * Math.sin(Math.PI * v)), 6); }
    c.restore();
  });
}
export const rauchball = () => art('D3 rauchball', 300, 300, (c) => {
  orb(150, 150, 146, '#6a7488', 0.95, 1.2)(c);
  orb(118, 112, 96, '#d9d2c4', 0.7)(c);
}, 1);
/** Die drei Haltungen für den Weg vom Verhör zur Leiter: umdrehen, gehen, vor die Leiter treten */
export const personSeite = (c, x, y, h, t, v) => personT(c, x, y, h, { t, u: v < 0.5 ? s2(v * 2) : s2(2 - v * 2), side: v < 0.5 ? -1 : 1, look: SKEPSIS.look, hair: SKEPSIS.hair, nod: 0.1 * (1 - v), l: mix(1, 0.7, s2(v)), r: mix(0.15, 0.8, s2(v)) });
export const personGeht = (c, x, y, h, t, ph) => personS(c, x, y, h, { t, ph, amp: 1, look: SKEPSIS.look, hair: SKEPSIS.hair, l: 0.7, r: 0.8 });
export const personLeiter = (c, x, y, h, t, v) => personT(c, x, y, h, { t, u: v, side: 1, back: 1, look: SKEPSIS.look, hair: SKEPSIS.hair, l: 0.95, r: 0.3 });

// ════ 3.10 bis 3.17 · die Luft als Treppenhaus ════
// Welt: Boden y 0, nach oben negativ, Mitte x 0. Ein Stockwerk ist 330 hoch.
export const TURM = { b: 1180, etage: 330, n: 8, dach: -2640, lampe: [0, -3000, 170] };
const etagenFarbe = (i) => ['#4f9ac0', '#3d86b6', '#2c6ea6', '#215a94', '#1a467e', '#143666', '#0f2850', '#0b1d3e'][i];
const luftraum = () => memo('D3 luftraum', () => plate(960, 1080, (x, y) => 0.06 + 0.7 * (y / 1080) ** 1.7 + 0.12 * Math.exp(-(((x - 480) / 260) ** 2)), [[0, '#040818'], [0.3, '#0a1c3c'], [0.6, '#1b4a72'], [0.85, '#4c8aa0'], [1, '#c8c49c']], { grain: 0.08, seed: 841 }));
/** Die Spuren der Wetterballone: Linie i, Höhe y → x */
export const SPUREN = 26;
export const spurX = (i, y) => -1110 + (2220 * i) / (SPUREN - 1) + 13 * Math.sin(y * 0.0042 + i * 1.9) + 7 * Math.sin(y * 0.011 + i);
export const KALT = '#bfe6ff';
export const WARM = '#ffb45e';
export const spurFarbe = (c, y0, y1) => { const g = c.createLinearGradient(0, y0, 0, y1); [[0, '#e4f6ff'], [0.3, '#8cc4ff'], [0.52, '#8f8fd8'], [0.72, '#f0975a'], [1, '#ffd27a']].forEach(([o, f]) => g.addColorStop(o, f)); return g; };
export function wetterballon(c, x, y, r, t) {
  c.save();
  c.translate(x, y);
  c.rotate(0.05 * Math.sin(t * 1.7));
  halo(c, 0, 0, r * 2.2, '#ffffff', 0.35);
  form(c, (q) => blob(q, [[0, -r * 1.08], [r * 0.78, -r * 0.7], [r, 0], [r * 0.6, r * 0.82], [0, r * 1.24, 1], [-r * 0.6, r * 0.82], [-r, 0], [-r * 0.78, -r * 0.7]]), '#eef1f6', sh(r * 1.1, r * 0.8, -r * 0.1, 0, '#7f94c8', 0.85), sh(-r, -r, -r * 0.1, -r * 0.2, '#ffffff', 0.8));
  strich(c, [[0, r * 1.24], [r * 0.06 * Math.sin(t * 2), r * 2.6]], '#dfe6f4', Math.max(2, r * 0.04));
  form(c, rund(-r * 0.24, r * 2.6, r * 0.48, r * 0.4, r * 0.06), '#f3efe2', sh(r * 0.3, 0, -r * 0.1, 0, '#8f7f72', 0.8));
  form(c, kasten(-r * 0.24, r * 2.74, r * 0.48, r * 0.08), P.g3);
  c.restore();
}
function satellit(c, x, y, g, t) {
  c.save();
  c.translate(x, y);
  c.rotate(-0.16 + 0.03 * Math.sin(t));
  c.scale(g, g);
  for (const d of [-1, 1]) {
    form(c, kasten(d > 0 ? 60 : -290, -44, 230, 88), '#23408c', sh(d > 0 ? 60 : -290, -60, d > 0 ? 180 : -170, 30, '#8fb8ff', 0.8));
    for (let k = 1; k < 5; k++) strich(c, [[(d > 0 ? 60 : -290) + k * 46, -44], [(d > 0 ? 60 : -290) + k * 46, 44]], '#0e1f52', 4);
    strich(c, [[d * 40, 0], [d * 62, 0]], '#c9cfe4', 10);
  }
  form(c, rund(-46, -58, 92, 116, 12), '#d9c08a', sh(-50, -60, 20, 20, '#fff3c8', 0.85), sh(50, 60, 0, 0, '#7a5a34', 0.8));
  form(c, (q) => { q.moveTo(-44, 66); q.quadraticCurveTo(0, 118, 44, 66); q.closePath(); }, '#eef1f6', sh(44, 100, -10, 70, '#8493bd', 0.8));
  c.restore();
}
/** Eine Zimmerpflanze, welk 0..1 */
function pflanze(c, x, y, g, welk, t) {
  c.save();
  c.translate(x, y);
  c.scale(g, g);
  for (let i = 0; i < 9; i++) {
    const v = (i - 4) / 4;
    const lang = 150 - 34 * Math.abs(v);
    const a = v * 0.95 + 0.03 * Math.sin(t * 1.4 + i);
    const fall = welk * (0.5 + 0.5 * Math.abs(v)) * 1.6;
    const pts = [[0, -58]];
    let w = a;
    for (let k = 0; k < 6; k++) { w += ((v < 0 ? -1 : 1) * (0.12 + fall * 0.42)); pts.push([pts.at(-1)[0] + Math.sin(w) * lang / 6, pts.at(-1)[1] - Math.cos(w) * lang / 6]); }
    form(c, limb(pts, [5, 13, 11, 3], 20), stufe('#3f7f5c', '#8f7f46', welk), sh(-90, -190, 20, -60, stufe('#a8d49a', '#d9b86a', welk), 0.75));
  }
  form(c, [[-46, -62], [46, -62], [36, 0], [-36, 0]], '#c9784a', sh(-50, 0, -4, 0, '#ffc78a', 0.8), sh(50, 0, 10, 0, '#6d3626', 0.8));
  form(c, kasten(-50, -72, 100, 16), '#d98a56');
  c.restore();
}
/**
 * p: { an 0..1 Lampe, heiz(i) 0..1 Wärme je Stockwerk, muster 0..1 (oben kalt, unten warm), reif 0..1, welk 0..1, glas 0..1, stau 0..1, zug 0..1,
 *      du [x, Stufe 0..1, blick], ballon null | [i, y], sat 0..1, spuren (i) => 0..1, kalt 0..1, warm 0..1, name 0..1 }
 */
export function treppenhaus(ctx, t, cam, p) {
  const { b, etage, n } = TURM;
  const sicht = (y0, y1) => y1 * cam.s + cam.y > -20 && y0 * cam.s + cam.y < H + 20;
  const nah = lin(0.42, 0.7, cam.s);
  ctx.drawImage(luftraum(), 0, clamp((cam.y - H) * 0.12, -260, 0), W, H + 260);
  const w = wuerfel('turmsterne', 842, 240);
  lose(ctx, { ...cam, x: cam.x * 0.5 + 480, s: cam.s }, (c) => {
    for (let i = 0; i < 80; i++) form(c, kreis(-3400 + 6800 * w[i], -3700 + 2300 * w[i + 80], (2 + 3 * w[i + 160]) / Math.sqrt(cam.s)), rgba('#e4eeff', 0.5 + 0.3 * Math.sin(t * 1.3 + i)));
  });
  lose(ctx, cam, (c) => {
    // die Erde unter dem Haus, gewölbt, mit kleinen Häusern
    form(c, (q) => q.ellipse(0, 5200, 9000, 5200, 0, Math.PI, 0), '#24506a', sh(0, -40, 0, 420, '#c9b888', 0.55));
    const [lx, ly, lr] = TURM.lampe;
    // Rückwände
    for (let i = 0; i < n; i++) {
      const [y0, y1] = [-(i + 1) * etage, -i * etage];
      if (!sicht(y0, y1)) continue;
      const warm = clamp(p.heiz(i));
      const m = p.muster * (i < 1 ? 1 : i < 2 ? 0.62 : 0);
      const k = p.muster * (i > 5 ? 1 : i > 4 ? 0.66 : i > 3 ? 0.3 : 0);
      let farbe = etagenFarbe(i);
      const glut = Math.max(warm * 0.85, m * (0.72 + 0.28 * p.stau)); // über Pflaume, damit unterwegs nichts grau wird
      farbe = glut < 0.45 ? stufe(farbe, '#8f5a86', glut / 0.45, 12) : stufe('#8f5a86', '#e58a45', (glut - 0.45) / 0.55, 12);
      farbe = stufe(farbe, '#7fb4dc', k * 0.7, 24);
      form(c, kasten(-b, y0, 2 * b, etage), farbe,
        sh(0, y0 - 10, 0, y0 + etage * 0.9, mixHex('#0a1a3a', '#ffd9a0', Math.round(8 * warm) / 8), 0.35),
        sh(-b, 0, -b + 260, 0, '#0a1a3a', 0.4), sh(b, 0, b - 260, 0, '#0a1a3a', 0.4),
        m > 0 ? sh(0, y1, 0, y0 + 40, '#ffce86', 0.8 * m) : null, k > 0 ? sh(0, y0, 0, y1 - 60, '#e4f6ff', 0.7 * k) : null);
      if (i > 2) for (let j = 0; j < 14; j++) form(c, kreis(-b + 60 + (2 * b - 120) * w[(j * 7 + i * 13) % 240], y0 + 30 + 260 * w[(j * 11 + i * 29) % 240], 2.4 + 3 * w[(j + i * 5) % 240]), rgba('#ffffff', 0.55 * (i - 2) / 5));
      if (i < 2) for (let j = 0; j < 5; j++) { // Wolken nur ganz unten
        const cx = -b - 200 + ((560 * j + 250 * i + t * 14) % (2 * b + 400));
        const g = 0.8 + 0.5 * w[j + 5 * i];
        klipp(c, kasten(-b, y0, 2 * b, etage), (q) => { q.globalAlpha *= 0.9 - 0.5 * m; form(q, (z) => blob(z, [[cx - 120 * g, y0 + 122, 1], [cx - 112 * g, y0 + 90], [cx - 66 * g, y0 + 84], [cx - 30 * g, y0 + 122 - 82 * g], [cx + 34 * g, y0 + 122 - 66 * g], [cx + 66 * g, y0 + 88], [cx + 118 * g, y0 + 98], [cx + 124 * g, y0 + 122, 1]]), stufe('#cfe4ee', '#ffdcb0', m), sh(0, y0 + 126, 0, y0 + 60, stufe('#6fa4c4', '#d98a5a', m), 0.8)); });
      }
    }
    // Lampe: Lichtkegel durchs offene Dach
    if (p.an > 0) {
      c.save();
      c.globalAlpha *= 0.42 * p.an;
      form(c, [[lx - 150, ly + 40], [lx + 150, ly + 40], [b, TURM.dach], [b, 0], [-b, 0], [-b, TURM.dach]], null, sh(0, ly, 0, -300, '#ffe9b0', 0.8));
      c.restore();
    }
    // Spuren der Ballone
    if (p.spuren) for (let i = 0; i < SPUREN; i++) {
      const s = p.spuren(i);
      if (s <= 0) continue;
      const eigener = p.ballon && p.ballon[0] === i;
      const pts = [];
      for (let y = -30; y > -30 - 2560 * s; y -= 64) pts.push([spurX(i, y), y]);
      if (pts.length < 2) continue;
      c.save();
      Object.assign(c, { strokeStyle: spurFarbe(c, -2600, 0), lineWidth: mix(11, 6, nah), lineCap: 'round' });
      c.beginPath();
      trace(c, pts, false);
      c.stroke();
      c.restore();
      if (s < 1 && !eigener) { const [x, y] = pts.at(-1); wetterballon(c, x, y - 70, 30, t + i); }
    }
    // Treppen und Decken
    for (let i = 0; i < n; i++) {
      const [y0, y1] = [-(i + 1) * etage, -i * etage];
      if (!sicht(y0 - 20, y1 + 30)) continue;
      const d = i % 2 ? -1 : 1;
      const kalt = p.muster * (i > 4 ? 1 : 0);
      const holz = stufe(stufe('#8a6a58', '#33476e', clamp(i / 5)), '#a8c8e0', kalt * p.reif * 0.6);
      const N = 11;
      const pfad = [];
      for (let k = 0; k <= N; k++) { const x = d * mix(-430, 430, k / N); const y = y1 - (etage * k) / N; pfad.push([x, y]); if (k < N) pfad.push([x, y - etage / N]); }
      form(c, [...pfad, [d * 430, y0 + 44], [d * -388, y1 + 0]], holz, sh(0, y0, 0, y1 - 40, stufe('#f0c890', '#a9c8f0', clamp(i / 4)), 0.45));
      const gel = [[d * -430, y1 - 96], [d * 430, y0 - 96]];
      for (let k = 0; k <= 5; k++) { const x = d * mix(-430, 430, k / 5); const y = mix(y1, y0, k / 5); strich(c, [[x, y], [x, y - 96]], stufe('#33476e', '#dcecf8', kalt * p.reif), 6); }
      strich(c, gel, stufe('#c99a6a', '#5d79ae', clamp(i / 3)), 13);
      if (kalt * p.reif > 0) { // Reif auf dem Geländer
        const [a, z] = gel;
        for (let k = 0; k < 58; k++) {
          const v = (k + w[k]) / 58;
          if (v > p.reif) continue;
          const [x, y] = [mix(a[0], z[0], v), mix(a[1], z[1], v)];
          const r = 9 + 11 * w[k + 60];
          form(c, kreis(x, y - 8, r), '#f4fbff', sh(x, y + r, x, y - r * 0.4, '#8fbce4', 0.7));
          if (k % 3 === 0) form(c, [[x - 7, y + 4], [x + 7, y + 4], [x + 1, y + 16 + 46 * w[k + 90] * p.reif]], '#e4f4ff');
        }
      }
      // Decke
      const loch = d * 430;
      for (const [xa, xe] of [[-b, Math.min(loch - 120, loch + 60)], [Math.max(loch + 60, loch - 60), b]]) if (i < n - 1 && xe > xa) form(c, kasten(xa, y0, xe - xa, 26), stufe('#c9a880', '#2a3d68', clamp(i / 4)), sh(0, y0 + 30, 0, y0 + 4, '#0a1a3a', 0.6));
    }
    // Außenmauern, oben offen
    for (const d of [-1, 1]) form(c, kasten(d > 0 ? b : -b - 60, TURM.dach - 40, 60, -TURM.dach + 80), '#c8b092', sh(0, TURM.dach, 0, -500, '#27406e', 0.9), sh(d > 0 ? b + 70 : -b - 70, 0, d > 0 ? b + 20 : -b - 20, 0, '#0a1a3a', 0.6), p.an > 0 ? sh(0, TURM.dach - 50, 0, TURM.dach + 300, '#ffe0a0', 0.8 * p.an) : null);
    form(c, kasten(-b - 60, 0, 2 * b + 120, 46), '#8f7466', sh(0, 50, 0, 6, '#2a2a4c', 0.8));
    // Erdgeschoss: dein Zimmer
    if (sicht(-etage, 60)) {
      form(c, rund(-b + 60, -236, 190, 150, 8), '#f6e4b8', sh(0, -240, 0, -90, stufe('#8fc0d8', '#ffd08a', p.stau), 0.7));
      strich(c, [[-b + 155, -236], [-b + 155, -86]], '#7a5a4c', 9);
      // Beistelltisch mit Butter, Pflanze
      form(c, kasten(520, -104, 230, 16), '#7a4c3c', sh(500, 0, 640, 0, '#e8a868', 0.7));
      for (const x of [544, 716]) form(c, kasten(x, -90, 14, 90), '#5c3830');
      form(c, oval(590, -108, 62, 9), '#eef1f6', sh(650, 0, 590, 0, '#8493bd', 0.7));
      const bw = mix(1, 1.42, p.welk);
      form(c, (q) => blob(q, [[590 - 38 * bw, -112, 1], [590 - 36, -112 - 38 * (1 - 0.72 * p.welk)], [590 + 34, -112 - 38 * (1 - 0.8 * p.welk)], [590 + 38 * bw, -112, 1]], { k: mix(0.05, 0.7, p.welk) }), '#ffe08a', sh(0, -150, 0, -116, '#fff8d0', 0.8));
      if (p.welk > 0.45) form(c, limb([[636, -112], [648, -92], [650, -92 + 84 * lin(0.45, 1, p.welk)]], [7, 6, 9]), '#ffe08a');
      pflanze(c, 706, -104, 0.86, p.welk, t);
      if (p.du) {
        const [dx, stufeN, bl] = p.du;
        const kx = -430 + dx;
        personS(c, kx, -30 * stufeN, 190, { t, look: LOOK.yellow, ph: dx / 114, amp: p.gehtDu ?? 0, nod: 0.75 * bl, arms: p.ballonHand ? 'pull' : 'down', l: 0.5, r: 1 });
      }
    }
    // die Decke aus grauem Glas zwischen dem ersten und zweiten Stock
    if (p.glas > 0) {
      const x1 = -b + 2 * b * p.glas;
      form(c, kasten(-b, -etage - 26, x1 + b, 62), rgba('#aeb6c4', 0.86), sh(0, -etage - 30, 0, -etage + 14, '#eef3f8', 0.8), sh(0, -etage + 40, 0, -etage + 10, '#5a6478', 0.8));
      type(c, 'CO2', 40, -etage + 26, { size: 56, font: 'sans', weight: 700, sp: 6, color: '#2a3348', a: lin(0.62, 0.85, p.glas) });
    }
    if (p.stau > 0) for (let i = 0; i < 9; i++) { // die Wärme steigt, stößt an und kehrt um
      const x0 = -1060 + i * 260;
      const v = (t * 0.42 + i * 0.37) % 1;
      const pts = Array.from({ length: 12 }, (_, k) => { const u = clamp(v * 1.5 - 0.5 + k * 0.045); const y = -20 - 250 * Math.sin(Math.PI * 0.5 * Math.min(1, u * 1.6)); return [x0 + 70 * u * (i % 2 ? 1 : -1) + 16 * Math.sin(u * 9 + i), y + Math.max(0, u - 0.7) * 240]; });
      strich(c, pts, rgba('#fff0c0', 0.75 * p.stau * Math.sin(Math.PI * v)), 9);
    }
    if (p.zug > 0) for (let i = 0; i < 6; i++) { // darüber zieht es kalt
      const v = (t * 0.32 + i * 0.29) % 1;
      const y = -etage * 2 + 60 + 40 * (i % 3) - (i % 2) * etage;
      strich(c, Array.from({ length: 14 }, (_, k) => [-b + 60 + (2 * b - 200) * v + k * 16, y + 12 * Math.sin(k * 0.5 + i)]).filter(([x]) => x < b), rgba('#dff2ff', 0.6 * p.zug * Math.sin(Math.PI * v)), 7);
    }
    // Schilder
    const schild = (x, y, zeilen, a, farbe, wort) => {
      if (a <= 0) return;
      c.save();
      c.translate(x, y);
      c.scale(1, clamp(a));
      form(c, kasten(-250 + 10, 12, 500, 176), rgba('#0a1430', 0.45));
      form(c, kasten(-250, 0, 500, 176), wort, sh(-250, -10, 40, 90, '#ffffff', 0.5));
      type(c, zeilen[0], 0, 56, { size: 36, font: 'sans', weight: 700, sp: 7, align: 'center', color: farbe });
      type(c, zeilen[1], 0, 148, { size: 98, align: 'center', color: farbe });
      c.restore();
    };
    schild(-760, -etage * 7 + 78, ['HIGH UP', 'COLDER'], p.kalt, '#12305c', '#d6eefc');
    schild(-740, -etage + 72, ['DOWN HERE', 'WARMER'], p.warm, '#5a2a18', '#ffd796');
    if (p.sat > 0) { const x = mix(-2100, 620, xo(p.sat)); strich(c, [[x, -2790], [spurX(12, -2500), -2500]], rgba('#dff2ff', 0.7 * lin(0.5, 0.8, p.sat)), 5); satellit(c, x, -2830, 0.92, t); }
    if (p.ballon) { const [i, y, g] = p.ballon; if (g > 0) wetterballon(c, spurX(i, y), y - 160 + 100 * (1 - g), 62 * g, t); }
    // die Sonnenlampe an ihrem Kabel
    strich(c, [[lx, ly - 1500], [lx, ly - 150]], '#0a1430', 16);
    halo(c, lx, ly + 40, 1250, '#ffe9a8', 0.75 * p.an);
    form(c, (q) => { q.moveTo(lx - 74, ly - 190); q.lineTo(lx + 74, ly - 190); q.quadraticCurveTo(lx + 260, ly - 110, lx + 300, ly + 20); q.lineTo(lx - 300, ly + 20); q.quadraticCurveTo(lx - 260, ly - 110, lx - 74, ly - 190); }, '#d79f38', sh(lx - 300, 0, lx - 20, 0, '#fff0b0', 0.85), sh(lx + 320, 0, lx + 60, 0, '#7a4a22', 0.8));
    form(c, kreis(lx, ly + 20, lr), stufe('#4a4a60', '#fff8dc', p.an), sh(lx, ly + 200, lx, ly + 20, stufe('#2a2c48', '#ffd27a', p.an), 0.7));
    type(c, 'SUN', lx, ly - 44, { size: 116, align: 'center', color: '#4a2c14', sp: 10 });
    if (p.name > 0) {
      c.save();
      c.translate(-b - 180, -1320);
      c.rotate(-Math.PI / 2);
      type(c, 'THE ATMOSPHERE', 0, 0, { size: 104, font: 'sans', weight: 600, sp: 30, align: 'center', color: P.cream, a: p.name });
      c.restore();
      c.save();
      c.globalAlpha *= p.name;
      strich(c, [[-b - 120, -10], [-b - 120, TURM.dach]], P.cream, 8);
      for (const y of [-10, TURM.dach]) strich(c, [[-b - 160, y], [-b - 80, y]], P.cream, 8);
      c.restore();
    }
  });
}

// ════ 3.18 bis 3.21 · der Fingerabdruck ════
const ABSTAND = 0.0715;
const grenze = (x) => 0.6 + 0.3 * x * x + 0.04 * x; // unter ihr laufen die Linien quer
/** Die Linien des Abdrucks in Einheiten seiner halben Breite, je 60 Punkte. mensch: 17 Bögen von innen nach außen, dann die Querlinien. kind = 'mensch' | 'sonne' | 'vulkan' */
export const BOEGEN = 13;
export const abdruckLinien = (kind = 'mensch') => memo(`D3 abdruck ${kind}`, () => {
  const rand = 1.3;
  const drin = ([x, y], i) => (x / 0.98) ** 2 + (y / rand) ** 2 < (kind === 'mensch' && i < BOEGEN ? 1.12 : 1);
  const w = wuerfel('abdruck', 851, 200);
  const roh = [];
  if (kind === 'mensch') {
    for (let j = 1; j <= BOEGEN; j++) {
      const r = (j - 0.55) * ABSTAND;
      const [cx, cy] = [0.03, -0.18];
      const ende = (x) => grenze(x) - 0.055 - 0.05 * w[j];
      const bein = (seite) => { const pts = []; for (let k = 1; k <= 30; k++) { const y = cy + k * 0.05; const x = cx + seite * r * (1 + 0.07 * (k / 20) ** 2); if (y < ende(x)) pts.push([x, y]); } return pts; };
      const bogen = Array.from({ length: 41 }, (_, k) => { const a = Math.PI + (Math.PI * k) / 40; return [cx + r * Math.cos(a), cy + r * 1.16 * Math.sin(a)]; });
      roh.push([...bein(-1).reverse(), ...bogen, ...bein(1)].map(([x, y]) => [x + 0.009 * Math.sin(y * 9 + 1) + 0.006 * Math.sin(y * 21 + x * 6), y + 0.012 * Math.sin(x * 8 + 1)]));
    }
    for (let k = 0; k < 9; k++) roh.push(Array.from({ length: 60 }, (_, i) => { const x = -1 + (2 * i) / 59; return [x, grenze(x) + 0.02 + 0.078 * k + 0.012 * Math.sin(x * 7 + k * 0.5)]; }));
  } else if (kind === 'sonne') { // Strahlen
    for (let j = 0; j < 30; j++) { const a = (TAU * j) / 30; roh.push(Array.from({ length: 60 }, (_, i) => { const r = 0.3 + i * 0.024; return [r * Math.cos(a), r * Math.sin(a)]; })); }
    for (const r of [0.08, 0.16]) roh.push(Array.from({ length: 61 }, (_, i) => [r * Math.cos((TAU * i) / 60), r * Math.sin((TAU * i) / 60)]));
  } else { // Berge
    for (let j = 0; j < 18; j++) roh.push(Array.from({ length: 80 }, (_, i) => { const x = -1 + (2 * i) / 79; const spitze = Math.abs((((x + 1.25) * 1.18) % 1) - 0.5) * 1.3; return [x, -1.6 + j * 0.16 + spitze]; }));
  }
  return roh.map((zug, i) => {
    let bestes = [];
    let lauf = [];
    for (const q of [...zug, [9, 9]]) { if (drin(q, i)) lauf.push(q); else { if (lauf.length > bestes.length) bestes = lauf; lauf = []; } }
    return bestes.length > 2 ? gleich(bestes, 60) : null;
  }).filter(Boolean);
});
const abdruckPfad = (c, linien, g) => { c.beginPath(); for (const zug of linien) trace(c, zug.map(([x, y]) => [x * g, y * g]), false); };
/** Ein Abdruck, x, y = Mitte, g = halbe Breite in px. farbe = Farbe oder fn(ctx) → Verlauf */
export function abdruck(ctx, x, y, g, { farbe = '#2a2150', dick = 0.034, kind = 'mensch', a = 1 } = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha *= a;
  Object.assign(ctx, { strokeStyle: typeof farbe === 'function' ? farbe(ctx) : farbe, lineWidth: Math.max(1, dick * g), lineCap: 'round', lineJoin: 'round' });
  abdruckPfad(ctx, abdruckLinien(kind), g);
  ctx.stroke();
  ctx.restore();
}
export const DRUCK = { x: 960, y: 436, g: 300 };
const erdnacht = () => memo('D3 erdnacht', () => plate(W + 300, H + 300, (x, y) => {
  const d = Math.hypot((x - 1110) / 700, (y - 560) / 560);
  return 0.1 + 0.42 * Math.exp(-(d ** 2)) + 0.2 * clamp((y - 700) / 500);
}, [[0, '#040718'], [0.3, '#0c1c42'], [0.6, '#1c3f74'], [1, '#4a7ea8']], { grain: 0.35, seed: 852 }));
/** Der Daumen von der Ballenseite, dazu Faust und gelber Ärmel. Ursprung = Mitte des Abdrucks, Einheit px bei g 300 */
function daumen(c, t, glut) {
  const [haut, hell, tief] = LOOK.yellow.skin;
  // Ärmel, Handballen und eingerollte Finger
  form(c, (q) => blob(q, [[-250, 960, 1], [330, 960, 1], [380, 1300], [420, 1900, 1], [-360, 1900, 1], [-310, 1300]]), P.coat, sh(-380, 0, -40, 0, P.coatLit, 0.9), sh(460, 0, 100, 0, P.coatDark, 0.9));
  form(c, rund(-274, 940, 630, 84, 30), P.coat, sh(-290, 0, -20, 0, P.coatLit, 0.9), sh(380, 0, 120, 0, P.coatDark, 0.9), sh(0, 1030, 0, 980, P.coatDark, 0.6));
  form(c, (q) => blob(q, [[-290, 520], [-340, 680], [-310, 860], [-220, 960], [300, 960], [400, 860], [420, 660], [300, 520]]), haut, sh(-380, 700, -140, 740, hell, 0.6), sh(480, 760, 60, 740, tief, 0.85), sh(0, 980, 0, 860, tief, 0.7));
  for (let i = 0; i < 4; i++) {
    const y = 566 + i * 108;
    form(c, limb([[500 - i * 18, y - 22], [330, y - 4], [96 + i * 16, y + 10]], [60, 62, 50]), haut, sh(0, y - 72, 0, y - 16, hell, 0.75), sh(0, y + 74, 0, y + 10, tief, 0.9));
    form(c, rund(52 + i * 16, y - 18, 56, 50, 20), mixHex(haut, '#ffe2c0', 0.55), sh(0, y + 34, 0, y - 4, tief, 0.5));
  }
  // der Daumen selbst
  const u = [[0, -424], [170, -384], [292, -230], [334, -20], [322, 210], [286, 380], [290, 480], [250, 640], [150, 800], [-40, 880], [-240, 830], [-322, 690], [-300, 530], [-290, 390], [-324, 210], [-334, -20], [-292, -230], [-170, -384]];
  form(c, (q) => blob(q, u), haut,
    sh(-350, 40, -150, 60, hell, 0.62), sh(370, 60, 90, 20, tief, 0.85), sh(120, 900, 20, 600, tief, 0.6), orb(-40, -60, 330, mixHex(haut, '#ffe2c0', 0.5), 0.75));
  for (const [y, s] of [[424, 1], [452, 0.7]]) strich(c, spline([[-250, y - 14], [-80, y + 14], [120, y + 10], [262, y - 20]], 16), rgba(tief, 0.75 * s), 9);
  abdruck(c, 0, 0, 300, { farbe: rgba(tief, 0.72), dick: 0.042 });
  halo(c, 0, 0, 640, '#ffd27a', 0.55 * glut, { flat: 1.2 });
}
/** p: { linien 0..1 (sichtbar), auf 0..1 (der Daumen kommt), passt 0..1, puls 0..1 } */
export function druckbild(ctx, t, cam, p) {
  layer(ctx, cam, 0.3, (c) => {
    c.drawImage(erdnacht(), -420, -300, W + 840, H + 600); // reicht auch beim Zurückfahren bis über den Rand
    const w = wuerfel('drucksterne', 853, 200);
    for (let i = 0; i < 64; i++) form(c, kreis(-100 + 2120 * w[i], -60 + 800 * w[i + 64], 1.4 + 2 * w[i + 128]), rgba('#e4eeff', 0.4 + 0.35 * Math.sin(t * 1.5 + i)));
  });
  layer(ctx, cam, 0.62, (c) => {
    halo(c, 960, 960, 1500, '#6fb4e0', 0.5, { flat: 0.26 });
    form(c, (q) => q.ellipse(960, 3010, 3300, 2110, 0, Math.PI, 0), '#123a5c', sh(0, 890, 0, 1010, '#bfe0e8', 0.85));
    const w = wuerfel('land', 854, 60);
    for (let i = 0; i < 26; i++) { const x = -300 + 2520 * w[i]; const y = 3010 - 2110 * Math.sqrt(1 - ((x - 960) / 3300) ** 2) + 34 + 120 * w[i + 26]; form(c, kreis(x, y, 3 + 3 * w[i + 10]), rgba('#ffd890', 0.8)); }
    if (p.du !== false) { // du stehst auf der Erde, mit ihr in einer Ebene
      form(c, [[318, 938], [344, 938], [262, 966], [226, 966]], rgba('#04081c', 0.45));
      personF(c, 330, 942, 112, { t, back: 1, look: LOOK.yellow, nod: 0.6, arms: 'down', l: 0.2, r: 1 });
    }
  });
  layer(ctx, cam, 1, (c) => {
    const { x, y, g } = DRUCK;
    if (p.auf > 0) {
      c.save();
      const hoch = (1 - p.auf) * 1100;
      c.translate(x + 60 * (1 - p.auf) ** 2, y + hoch);
      c.rotate(0.1 * (1 - p.auf));
      const druck = 1 + 0.018 * p.stoss;
      c.scale(druck, druck);
      daumen(c, t, p.passt);
      c.restore();
    }
    halo(c, x, y, 620 + 30 * Math.sin(t * 1.6), p.passt > 0.5 ? '#ffd890' : '#86b4f0', 0.42 * p.linien, { flat: 1.15 });
    if (p.passt > 0 && p.welle < 1) for (const d of [0, 0.16]) { const v = clamp(p.welle * 1.16 - d); if (v > 0) { c.save(); c.globalAlpha *= 0.8 * (1 - v); strich(c, circlePts(0, 0, 1, 80).map(([a, b]) => [x + a * g * (1.05 + 1.5 * v), y + b * g * 1.3 * (1.05 + 1.5 * v)]), '#ffe9b0', 12 * (1 - v) + 1, { zu: true }); c.restore(); } }
    if (p.linien > 0) {
      abdruck(c, x, y, g, { farbe: (q) => spurFarbe(q, -1.3 * g, 1.3 * g), a: p.linien, dick: 0.036 });
      if (p.passt > 0) abdruck(c, x, y, g, { farbe: '#fff0c0', a: p.passt * (0.75 + 0.2 * Math.sin(t * 5)), dick: 0.036 });
    }
  });
}

// ── das Archiv ──
const GEH = 0.72;
export const ARCHIV = { blatt: [980, 372, 132], frame: [2960, 206, 640], ref: 2380, sonne: 2030, vulkan: 2730, blattY: 344 };
const archivwand = () => memo('D3 archivwand', () => plate(3900, 1200, (x, y) => 0.12 + 0.5 * Math.exp(-(((x - 1000) / 760) ** 2 + ((y - 520) / 520) ** 2)) + 0.62 * Math.exp(-(((x - 2700) / 900) ** 2 + ((y - 440) / 460) ** 2)), [[0, '#071330'], [0.35, '#123a5a'], [0.7, '#4a7484'], [1, '#d9c79a']], { grain: 0.38, seed: 861 }));
const rolle = (i) => art(`D3 rolle ${i}`, 210, 230, (c) => {
  const w = wuerfel(`rolle ${i}`, 862 + i, 6);
  const r = 78 + 8 * w[0];
  const y = 218 - r;
  form(c, kreis(105, y, r), '#d9c6a0', sh(105 - r, y - r, 110, y, '#fff3d4', 0.85), sh(105 + r, y + r, 100, y, '#7a5f5c', 0.85));
  c.strokeStyle = '#8f7560';
  c.lineWidth = 3;
  c.beginPath();
  for (let k = 0; k <= 160; k++) { const a = k * 0.2 + i; const q = 12 + (r - 16) * (k / 160); c.lineTo(105 + q * Math.cos(a), y + q * Math.sin(a)); }
  c.stroke();
  form(c, kreis(105, y, 12), '#4a3440');
  form(c, kasten(72, y - 6, 66, 88), P.paper, sh(140, y + 90, 90, y + 20, '#b09a86', 0.6));
  abdruck(c, 105, y + 38, 24, { farbe: '#2f3f74', dick: 0.05 });
}, 1);
/** Ein Blatt oder eine Folie mit einem Abdruck, hängt an einer Klammer. x, y = Mitte des Abdrucks */
export function druckblatt(c, x, y, g, kind, name, { folie = false, dreh = 0, a = 1 } = {}) {
  c.save();
  c.translate(x, y - 1.78 * g);
  c.rotate(dreh);
  c.translate(0, 1.78 * g);
  const [b, h0, h1] = [1.2 * g, -1.62 * g, (folie ? 2.5 : 1.98) * g]; // die Folie ist länger, ihr Name steht unter dem Blatt und nie auf MEASURED
  if (!folie) form(c, kasten(-b + 10, h0 + 14, 2 * b, h1 - h0), rgba('#050a1e', 0.4));
  form(c, kasten(-b, h0, 2 * b, h1 - h0), folie ? rgba('#bfe0f0', 0.26) : P.paper, folie ? sh(-b, h0, b * 0.4, 0, '#eafaff', 0.28) : sh(-b, h0, b, h1 * 0.5, '#fffaf0', 0.7), folie ? null : sh(b, h1, 0, h1 * 0.4, '#b39c88', 0.6));
  if (folie) strich(c, kasten(-b, h0, 2 * b, h1 - h0), rgba('#eafaff', 0.6), 4, { zu: true });
  abdruck(c, 0, 0, g, { farbe: kind === 'mensch' ? '#2f3f8c' : kind === 'sonne' ? '#f2a43a' : '#c9668a', kind, dick: 0.036 });
  type(c, name, 0, (folie ? 2.31 : 1.74) * g, { size: 0.24 * g, font: 'sans', weight: 700, sp: 0.03 * g, align: 'center', color: folie ? '#f3efe2' : '#2a2150' });
  form(c, rund(-0.18 * g, h0 - 0.16 * g, 0.36 * g, 0.26 * g, 6), '#26305c', sh(-20, h0 - 0.2 * g, 10, h0, '#a9b8f4', 0.7));
  c.restore();
  return a;
}
/** kx = Kamera (Welt x am linken Rand). p: { du x, geht, sonne 0..1 (Folie über dem Blatt), vulkan 0..1, name 0..1, rahmen 0..1 } */
export function archiv(ctx, t, cam, kx, p) {
  layer(ctx, cam, 1, (c) => {
    c.save();
    c.translate(-kx, 0);
    c.drawImage(archivwand(), -80, -60);
    if (kx < 1900) {
      for (const [z, y] of [218, 452, 686, 920].entries()) {
        form(c, kasten(-120, y, 1920, 22), '#3a2c4c', sh(0, y - 4, 0, y + 14, '#d9a878', 0.7));
        for (let i = 0; i < 9; i++) c.drawImage(rolle((i * 3 + z * 5) % 11), -70 + i * 206 + (z % 2) * 30, y - 218, 210, 230);
        form(c, kasten(-120, y + 22, 1920, 16), rgba('#050a1e', 0.5));
      }
      form(c, kasten(1800, -80, 34, 1240), '#3a2c4c', sh(1796, 0, 1826, 0, '#d9a878', 0.7));
      // die offene Rolle in der Mitte: hier landet der große Abdruck
      const [bx, by, g] = ARCHIV.blatt;
      form(c, kasten(bx - 210 + 14, by - 286 + 18, 420, 610), rgba('#050a1e', 0.5));
      form(c, kasten(bx - 210, by - 290, 420, 610), P.paper, sh(bx - 220, by - 290, bx + 100, by, '#fffaf0', 0.8), sh(bx + 220, by + 330, bx, by + 60, '#b39c88', 0.7));
      form(c, rund(bx - 236, by - 322, 472, 56, 26), '#d9c6a0', sh(0, by - 324, 0, by - 290, '#fff3d4', 0.85), sh(0, by - 262, 0, by - 292, '#7a5f5c', 0.8));
      abdruck(c, bx, by - 46, g, { farbe: '#2f3f8c', dick: 0.038 });
      type(c, 'BEN SANTER', bx, by + 214, { size: 66, align: 'center', color: '#2a2150', a: p.name });
      type(c, 'CLIMATE SCIENTIST', bx, by + 264, { size: 27, font: 'sans', weight: 600, sp: 4, align: 'center', color: '#5a4a6c', a: p.name });
    }
    if (kx > 200) {
      const y = ARCHIV.blattY;
      strich(c, [[1834, 92], [4000, 92]], '#3a2c4c', 14);
      strich(c, [[1834, 88], [4000, 88]], '#d9a878', 4);
      const g = 128;
      for (const x of [ARCHIV.sonne, ARCHIV.ref, ARCHIV.vulkan]) strich(c, [[x, 92], [x, y - 1.76 * g]], '#26305c', 6);
      druckblatt(c, ARCHIV.ref, y, g, 'mensch', 'MEASURED', { dreh: 0.006 * Math.sin(t * 0.9) });
      // Rahmen für den Clip
      const [fx, fy, fw] = ARCHIV.frame;
      const fh = (fw * 9) / 16;
      form(c, kasten(fx - 26 + 16, fy - 26 + 20, fw + 52, fh + 52), rgba('#050a1e', 0.45));
      form(c, kasten(fx - 26, fy - 26, fw + 52, fh + 52), '#b9824e', sh(fx - 30, fy - 30, fx + fw * 0.4, fy + fh, '#ffd9a0', 0.75), sh(fx + fw + 30, fy + fh + 30, fx + fw * 0.6, fy, '#5a3428', 0.7));
      form(c, kasten(fx, fy, fw, fh), '#0a1430', sh(fx, fy, fx + fw * 0.7, fy + fh, '#28527a', 0.5 + 0.1 * Math.sin(t * 2)));
      for (const d of [0.2, 0.8]) strich(c, [[fx + fw * d, 92], [fx + fw * d, fy - 26]], '#26305c', 6);
      const schwung = (v) => 0.05 * Math.sin(v * 9) * (1 - v);
      druckblatt(c, mix(ARCHIV.sonne, ARCHIV.ref, p.sonne), y, g, 'sonne', 'SUN', { folie: true, dreh: schwung(p.sonne) + 0.01 * Math.sin(t * 1.1) });
      druckblatt(c, mix(ARCHIV.vulkan, ARCHIV.ref, p.vulkan), y, g, 'vulkan', 'VOLCANOES', { folie: true, dreh: -schwung(p.vulkan) + 0.01 * Math.sin(t * 1.3 + 1) });
    }
    { // du mit der Lampe, klein vor der Wand
      c.save();
      c.translate(0, 940 - 930 * GEH);
      c.scale(GEH, GEH);
      const x = p.du / GEH;
      const [lx, ly] = [x + 118, 610];
      halo(c, lx, ly, 560, '#ffd890', 0.62);
      form(c, [[x - 30, 930], [x + 40, 930], [x - 190, 1040], [x - 300, 1030]], rgba('#050a1e', 0.5));
      personS(c, x, 930, 470, { t, ph: x / 282, amp: p.geht, arms: 'pull', look: LOOK.yellow, l: 0.1, r: 1, nod: 0.3 });
      strich(c, [[x + 92, 612], [x + 92, 640]], '#3a2c4c', 7);
      form(c, rund(x + 64, 640, 56, 74, 10), '#fff3c8', sh(0, 720, 0, 660, P.amber, 0.7));
      for (const y of [632, 710]) form(c, rund(x + 58, y, 68, 12, 5), '#3a2c4c');
      c.restore();
    }
    c.restore();
  });
}

// ════ 3.23, 3.24 · der rußige Daumen und die lange Rechnung ════
const flaechig = (name, b, h, fn, farben, seed, grain = 0.4) => memo(`D3 ${name}`, () => plate(b, h, fn, farben, { grain, seed }));
const fleck = (x, y, cx, cy, rx, ry, e = 2) => Math.exp(-(Math.hypot((x - cx) / rx, (y - cy) / ry) ** e));
export const STREIF = [780, 1140];
export const DAUMEN = [960, 452, 112]; // hier sitzt der Abdruck auf der Rechnung
/** Die Zeilen der Rechnung: nur Striche, keine erfundenen Beträge */
const posten = (c, y0, y1, ab, farbe = rgba('#3a3450', 0.75)) => {
  const w = wuerfel('posten', 871, 80);
  for (let i = 0; ab + i * 74 < y1 - 20; i++) {
    const y = ab + i * 74;
    if (y < y0 + 10) continue;
    strich(c, [[826, y], [826 + 70 + 90 * w[i % 40], y]], farbe, 11);
    strich(c, [[1094 - 26 - 34 * w[(i % 40) + 40], y], [1094, y]], farbe, 11);
  }
};
export function rechnung(c, y0, y1, { spur = 1, kopf = true } = {}) {
  const [a, b] = STREIF;
  form(c, kasten(a + 16, y0 + 10, b - a, y1 - y0), rgba('#040a1c', 0.4));
  form(c, kasten(a, y0, b - a, y1 - y0), P.paper, sh(a - 10, 0, a + 200, 0, '#fffaf0', 0.8), sh(b + 10, 0, b - 160, 0, '#b39c88', 0.6));
  if (kopf) {
    type(c, 'BILL', 960, y0 + 190, { size: 150, align: 'center', color: '#2a2150', sp: 6 });
    strich(c, [[826, y0 + 236], [1094, y0 + 236]], '#2a2150', 5);
    if (spur > 0) abdruck(c, ...DAUMEN, { farbe: '#3c3a4c', dick: 0.042, a: spur });
    type(c, 'WHO PAYS', 960, 700, { size: 48, font: 'sans', weight: 700, sp: 5, align: 'center', color: '#2a2150' });
    strich(c, [[846, 782], [1074, 782]], '#2a2150', 5);
  }
  posten(c, y0, y1, 866);
}
export const RAHMEN = [170, 176, 470]; // hier schließt sich der Clip mit Ben Santer
/** cy = wie weit die Kamera den Streifen hinuntergefahren ist. p: { hand 0..1 (hebt ab), roll = untere Kante des Streifens, weicht 0..1 } */
export function rechnungsbild(ctx, t, cam, cy, p) {
  const wand = flaechig('wand rechnung', W + 200, 1500, (x, y) => 0.12 + 0.62 * fleck(x, y, 1000, 560, 900, 520) + 0.12 * (y / 1500), [[0, '#071330'], [0.35, '#134058'], [0.7, '#4a7c88'], [1, '#d8c89c']], 872);
  const platz = flaechig('gehweg', W + 200, 900, (x, y) => 0.12 + 0.78 * fleck(x, y, 1060, 330, 760, 330), [[0, '#0a1836'], [0.35, '#2b4c66'], [0.7, '#9a9484'], [1, '#e9d2a0']], 873);
  layer(ctx, cam, 1, (c) => {
    c.save();
    c.translate(0, -cy);
    c.drawImage(wand, -100, -100);
    c.drawImage(platz, -100, 1390);
    form(c, kasten(-100, 1384, W + 200, 14), '#0a1836');
    // der Rahmen, in den der Clip zurückgeht
    const [fx, fy, fw] = RAHMEN;
    const fh = (fw * 9) / 16;
    if (cy < 700) {
      form(c, kasten(fx - 22 + 14, fy - 22 + 18, fw + 44, fh + 44), rgba('#050a1e', 0.45));
      form(c, kasten(fx - 22, fy - 22, fw + 44, fh + 44), '#b9824e', sh(fx - 30, fy - 30, fx + fw * 0.4, fy + fh, '#ffd9a0', 0.75), sh(fx + fw + 30, fy + fh + 30, fx + fw * 0.6, fy, '#5a3428', 0.7));
      form(c, kasten(fx, fy, fw, fh), '#0a1430', sh(fx, fy, fx + fw * 0.7, fy + fh, '#28527a', 0.6));
      abdruck(c, fx + fw / 2, fy + fh / 2, 82, { farbe: rgba('#8cc4ff', 0.8), dick: 0.04 });
    }
    rechnung(c, 36, p.roll);
    // unten rollt noch der Rest ab
    form(c, rund(STREIF[0] - 14, p.roll - 44, 388, 88, 44), '#e9dcc0', sh(0, p.roll - 50, 0, p.roll, '#fffaf0', 0.85), sh(0, p.roll + 50, 0, p.roll, '#8f7560', 0.8));
    // Leute zu beiden Seiten, alle treten zurück
    if (cy > 250) {
      const reihe = [[250, 1760, 430, 4, -1], [470, 1800, 456, 5, -1], [664, 1772, 440, 0, -1], [1262, 1786, 448, 7, 1], [1460, 1764, 436, 6, 1], [1676, 1802, 462, 1, 1]];
      reihe.forEach(([x, y, h, m, d], i) => {
        const los = clamp(p.weicht * 1.5 - 0.1 * (i % 3));
        const q = s2(los);
        const px = x + d * 78 * q;
        form(c, [[px - d * 50, y + 4], [px + d * 50, y + 4], [px + d * 170, y + 62], [px + d * 60, y + 64]], rgba('#050a1e', 0.45));
        personF(c, px, y, h, { t: t + i, look: MENGE[m].look, hair: MENGE[m].hair, turn: -d * 0.9 + d * 1.5 * q, nod: -0.4 + 0.4 * q, lean: d * 34 * Math.sin(Math.PI * los), arms: q > 0.4 ? 'pocket' : 'down', ph: 0.5 * los, amp: 0.5 * Math.sin(Math.PI * los), l: d > 0 ? 1 : 0.3, r: d > 0 ? 0.3 : 1 });
      });
    }
    // die große Hand
    if (cy < 960) {
      const u = p.hand;
      const [dx, dy] = [mix(0, 330, u) + 1.15 * cy, mix(0, 60, u) - 130 * Math.sin(Math.PI * u) * 0.5];
      const o = { look: LOOK.yellow, pose: mixPose(POSE.thumb, POSE.relaxed, 0.18 * u), side: 'right', yaw: mix(196, 150, u), pitch: 0, roll: mix(-80, -58, u), elbow: [2100, 1180], l: 1, r: 0.15, t, tips: { colour: '#4a4858', thumb: 1 } };
      const g = 760;
      const tip = memo('D3 daumenspitze', () => handAt(0, 0, g, { ...o, yaw: 196, roll: -80, t: null }).thumb);
      hand(c, DAUMEN[0] + 26 - tip[0] + dx, DAUMEN[1] - tip[1] + dy, g, o);
    }
    c.restore();
  });
}

// ── das Einmachglas ──
/** Münzen im Glas: Plätze in Einheiten der Glashöhe, Ursprung Mitte unten */
export const muenzPlatz = (i) => { const z = Math.floor(i / 3); const s = i % 3; return [(s - 1) * 0.2 + (z % 2 ? 0.05 : -0.03), -0.1 - z * 0.165]; };
export function muenze(c, x, y, r, { hell = 1 } = {}) {
  form(c, kreis(x, y, r), stufe(P.g4, P.g2, hell), sh(x - r, y - r, x + r * 0.2, y + r * 0.1, P.g0, 0.9 * hell), sh(x + r, y + r, x, y, P.g4, 0.8));
  strich(c, circlePts(x, y, r * 0.7, 30), rgba(P.g4, 0.7), r * 0.08, { zu: true });
}
/** x, y = Mitte unten, h = Höhe in px. spiegel: in einer gespiegelten Figur bleibt die Schrift lesbar */
export function mietglas(ctx, x, y, h, { t = 0, da = 6, fehlt = 1, name = 1, hell = 1, ohne = false, spiegel = false } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    if (spiegel) c.scale(-1, 1);
    const koerper = (q) => blob(q, [[-330, 0, 1], [-360, -60], [-360, -680], [-270, -820], [-270, -940, 1], [270, -940, 1], [270, -820], [360, -680], [360, -60], [330, 0, 1]], { k: 0.5 });
    form(c, koerper, rgba('#a9d4dc', 0.26), sh(-400, 0, -100, 0, '#f0fbff', 0.45), sh(420, 0, 120, 0, '#12304a', 0.4));
    if (!ohne) for (let i = 0; i < da; i++) { const [a, b] = muenzPlatz(i); muenze(c, 1000 * a, 1000 * b, 93, { hell }); }
    if (fehlt > 0) for (let i = da; i < da + 3; i++) {
      const [a, b] = muenzPlatz(i).map((v) => v * 1000);
      for (let k = 0; k < 9; k++) { const w = (TAU * k) / 9 + t * 0.35; strich(c, Array.from({ length: 5 }, (_, j) => [a + 88 * Math.cos(w + j * 0.09), b + 88 * Math.sin(w + j * 0.09)]), rgba('#fff3d0', 0.95 * fehlt), 14); }
    }
    strich(c, [[-306, -640], [-306, -120]], rgba('#ffffff', 0.6), 20);
    form(c, rund(-300, -1000, 600, 76, 20), '#8f9ab8', sh(-320, 0, 0, 0, '#ffffff', 0.7), sh(320, 0, 50, 0, '#2a2f58', 0.8));
    if (name > 0) {
      form(c, kasten(-240, -830, 480, 206), P.paper, sh(260, -600, 0, -750, '#b39c88', 0.6));
      type(c, 'RENT', 0, -664, { size: 180, align: 'center', color: '#2a2150', a: name, sp: 8 });
    }
  });
}

// ════ 3.25 · das kleine Zimmer ════
export const TUER = { x0: 822, x1: 1098, oben: 150, boden: 690 };
/** Der Papierstreifen, der nach vorn läuft: hier Rechnung, nach dem Schnitt Redemanuskript. u = wie weit */
export function papierfahne(c, u, { ab = 690, zeilen = true, wort = null } = {}) {
  const v = (y) => (y - ab) / (1090 - ab);
  const rand = (y) => [mix(900, 776, v(y)), mix(1020, 1144, v(y))];
  const ende = mix(ab, 1090, u);
  const [a, b] = [rand(ab), rand(ende)];
  form(c, [[a[0] + 10, ab], [a[1] + 16, ab], [b[1] + 26, ende + 6], [b[0] + 14, ende + 6]], rgba('#040a1c', 0.42));
  form(c, [[a[0], ab], [a[1], ab], [b[1], ende], [b[0], ende]], P.paper, sh(0, ab - 10, 0, ab + 90, '#a68f86', 0.6), sh(780, 0, 940, 0, '#fffaf0', 0.7));
  if (!zeilen) return;
  const w = wuerfel('fahne', 874, 40);
  for (let i = 0; i < 12; i++) {
    const y = ab + 400 * ((i + 0.6) / 12) ** 1.35;
    if (y > ende - 8) break;
    const [l, r] = rand(y);
    const br = r - l;
    strich(c, [[l + br * 0.12, y], [l + br * (0.36 + 0.2 * w[i]), y]], rgba('#3a3450', 0.75), 4 + 8 * v(y));
    if (wort !== 'rede') strich(c, [[l + br * 0.76, y], [l + br * 0.88, y]], rgba('#3a3450', 0.75), 4 + 8 * v(y));
    else strich(c, [[l + br * (0.44 + 0.2 * w[i]), y], [l + br * 0.88, y]], rgba('#3a3450', 0.75), 4 + 8 * v(y));
  }
}
export function mietzimmer(ctx, t, cam, p) {
  const wand = flaechig('mietwand', W + 300, 860, (x, y) => 0.08 + 0.86 * fleck(x, y, 1640, 330, 620, 440, 1.8) + 0.12 * fleck(x, y, 500, 500, 500, 400), [[0, '#0a1230'], [0.3, '#223a5a'], [0.6, '#6d6a72'], [0.85, '#c9a274'], [1, '#f6d79a']], 875);
  const boden = flaechig('mietboden', W + 300, 520, (x, y) => 0.08 + 0.7 * fleck(x, y, 1560, 90, 620, 260), [[0, '#0a1230'], [0.4, '#3a3a56'], [0.8, '#a07a5c'], [1, '#e6b880']], 876);
  layer(ctx, cam, 0.9, (c) => {
    c.drawImage(wand, -150, -160);
    // schmales Fenster, draußen Nacht
    form(c, kasten(214, 130, 250, 300), '#122a52', sh(214, 130, 400, 430, '#2f5f8c', 0.7));
    for (const [a, b] of [[[339, 130], [339, 430]], [[214, 280], [464, 280]]]) strich(c, [a, b], '#4a4560', 12);
    strich(c, kasten(214, 130, 250, 300), '#5a5068', 16, { zu: true, rund: false });
    // Tür
    const { x0, x1, oben, boden: b } = TUER;
    form(c, kasten(x0 - 26, oben - 26, x1 - x0 + 52, b - oben + 26), '#4a3a50', sh(x1 + 30, 0, x0, 0, '#d9a878', 0.6));
    form(c, kasten(x0, oben, x1 - x0, b - oben), '#6f4f52', sh(x1 + 20, 0, x0 + 40, 0, '#e8b07a', 0.7), sh(0, b, 0, b - 200, '#2a2040', 0.6));
    for (const y of [oben + 34, oben + 292]) { form(c, kasten(x0 + 40, y, x1 - x0 - 80, 210), '#5c4148', sh(x0 + 30, y, x0 + 90, y + 40, '#2a2040', 0.7), sh(x1 - 30, y + 220, x1 - 90, y + 160, '#e8b07a', 0.5)); }
    form(c, kreis(x1 - 34, oben + 270, 14), P.g3, sh(x1 - 20, oben + 256, x1 - 40, oben + 276, P.g0, 0.9));
  });
  layer(ctx, cam, 1, (c) => {
    c.drawImage(boden, -150, 690);
    form(c, kasten(-150, 684, W + 300, 9), '#2a2040');
    form(c, kasten(TUER.x0, 684, TUER.x1 - TUER.x0, 12), '#fff0c0');
    halo(c, 960, 692, 260, '#ffe0a0', 0.8, { flat: 0.25 });
    papierfahne(c, p.lang);
    // das Bett
    form(c, kasten(-150, 560, 118, 330), '#3a2f4c');
    form(c, rund(-60, 716, 690, 104, 26), '#8f93b8', sh(640, 700, 340, 740, '#ffe0b0', 0.7), sh(0, 826, 0, 760, '#2a2f58', 0.8));
    form(c, kasten(-60, 806, 676, 44), '#4a3a50', sh(620, 0, 420, 0, '#c98f64', 0.6));
    for (const x of [30, 578]) form(c, kasten(x, 848, 26, 56), '#2f2742');
    form(c, rund(-40, 664, 210, 74, 30), '#c9cbe0', sh(200, 660, 60, 700, '#fff0d8', 0.6), sh(0, 744, 0, 700, '#5a608c', 0.6));
    // die Person auf der Bettkante
    form(c, oval(560, 912, 200, 16), rgba('#0a1230', 0.5));
    personS(c, 470, 908, 640, { t, sit: 1, look: MENGE[3].look, hair: MENGE[3].hair, nod: mix(0.1, -0.7, p.blick), arms: 'desk', l: 0.05, r: 1, front: 0.7, lean: -0.1 });
    // die Kommode mit dem Glas, darüber die Lampe
    form(c, kasten(1360, 636, 470, 268), '#5c4148', sh(1350, 630, 1500, 700, '#e8b07a', 0.5), sh(0, 910, 0, 700, '#221a38', 0.7));
    form(c, kasten(1340, 616, 510, 24), '#a8784e', sh(0, 612, 0, 634, '#ffe0a8', 0.7));
    form(c, kasten(1390, 668, 410, 96), '#6f4f52', sh(0, 664, 0, 740, '#e8b07a', 0.5));
    form(c, kreis(1595, 716, 11), P.g3);
    form(c, oval(1595, 622, 150, 12), rgba('#3a2030', 0.5));
    strich(c, [[1595, -80], [1595, 74]], '#2a2040', 7);
    halo(c, 1595, 116, 620, '#ffe2a4', 0.75);
    form(c, [[1545, 74], [1645, 74], [1690, 142], [1500, 142]], '#c98f4a', sh(1500, 0, 1600, 0, '#ffe9b0', 0.8), sh(1700, 0, 1620, 0, '#6d3626', 0.7));
    form(c, oval(1595, 144, 92, 13), '#fff6d4');
    mietglas(c, 1595, 618, 400, { t, fehlt: p.fehlt, name: 1 });
  });
}

// ════ 3.26, 3.27 · das Rednerpult ════
const HOLZ = { ...LOOK.yellow, skin: ['#b97f4a', '#ffd9a0', '#5c3428'], coat: ['#8f5c38', '#e8b07a', '#4a2a28'] };
const holzfinger = () => art('D3 holzfinger', 760, 900, (c) => {
  hand(c, 400, 560, 640, { look: HOLZ, plain: true, pose: POSE.point, side: 'right', yaw: 0, girth: 1.15, roll: 0, sleeve: 20, l: 1, r: 0.2, elbow: [400, 1500] });
}, 1);
export const GLASHAND = { x: 1480, y: 930, h: 600 };
/** p: { sinkt 0..1, mikro 0..1 (fährt zu ihr), an 0..1 (ASTRA), da 0..1 } */
export function pultbild(ctx, t, cam, p) {
  const wand = flaechig('pultwand', W + 300, 1000, (x, y) => 0.1 + 0.7 * fleck(x, y, 1110, 470, 560, 480), [[0, '#0b0f2c'], [0.35, '#2c2f58'], [0.7, '#7a6a72'], [1, '#d9a878']], 877);
  const wand2 = flaechig('pultwand2', W + 300, 1000, (x, y) => 0.1 + 0.8 * fleck(x, y, 1630, 560, 560, 520), [[0, '#0b0f2c'], [0.35, '#2c2f58'], [0.7, '#7a6a72'], [1, '#e8bd84']], 878);
  const v = s2(p.mikro);
  layer(ctx, cam, 0.8, (c) => {
    c.drawImage(wand, -150, -120);
    if (v > 0) { c.save(); c.globalAlpha *= v; c.drawImage(wand2, -150, -120); c.restore(); }
    // Vorhangfalten links und rechts
    for (let i = 0; i < 7; i++) for (const d of [-1, 1]) { const x = d < 0 ? -120 + i * 62 : W + 60 - i * 62; form(c, kasten(x, -120, 66, 1000), i % 2 ? '#2a1c48' : '#3a2560', sh(x + (d < 0 ? 70 : -4), 0, x + 30, 0, '#8f6aa8', 0.35)); }
  });
  layer(ctx, cam, 1, (c) => {
    const boden = flaechig('pultboden', W + 300, 400, (x, y) => 0.1 + 0.6 * fleck(x, y, 1240, 120, 800, 220), [[0, '#140f30'], [0.5, '#6a5060'], [1, '#e0b080']], 879);
    c.drawImage(boden, -150, 800);
    // Lichtkegel
    for (const [x, a] of [[960, 1 - v], [GLASHAND.x, v]]) if (a > 0) { form(c, [[x - 60, -60], [x + 60, -60], [x + 330, 960], [x - 330, 960]], rgba('#ffe9b0', 0.13 * a)); form(c, oval(x, 962, 330, 44), rgba('#ffe0a0', 0.4 * a)); }
    // sie, mit ihrem Glas
    const { x, y, h } = GLASHAND;
    form(c, oval(x, y + 4, 110, 14), rgba('#0b0f2c', 0.5));
    personS(c, x, y, h, { t, look: SKEPSIS.look, hair: SKEPSIS.hair, flip: true, arms: 'carry', l: mix(0.2, 0.4, v), r: 1, front: 0.6, nod: 0.1 + 0.15 * v, loadH: 330, load: (q, lx, ly) => mietglas(q, lx, ly + 330, 330, { t, name: 1, fehlt: 1, spiegel: true }) });
    // das Pult
    const tief = 1000 * q4(p.sinkt);
    if (p.sinkt < 1) {
      klipp(c, kasten(-200, -300, W + 400, 300 + (p.sinkt > 0 ? 985 : 1200)), (q) => {
        q.translate(0, tief);
        q.save();
        q.translate(960 + 3 * Math.sin(t * 2.2), 640);
        q.rotate(0.05 * Math.sin(t * 5.2) * (1 - p.sinkt));
        q.drawImage(holzfinger(), -400, -640, 760, 900);
        q.restore();
        form(q, [[770, 690], [1150, 690], [1190, 985], [730, 985]], '#7a4c3c', sh(720, 700, 900, 760, '#f0c08a', 0.7), sh(1200, 980, 1040, 800, '#2a1a38', 0.8));
        form(q, [[714, 634], [1206, 634], [1180, 696], [740, 696]], '#a8683f', sh(0, 630, 0, 690, '#ffe0a8', 0.8));
        papierfahne(q, mix(1, 0.72, p.holtEin), { wort: 'rede' });
        form(q, kasten(700, 985, 520, 20), '#4a2f3c');
      });
    }
    if (p.sinkt > 0 && v < 1) form(c, [[690, 985], [1230, 985], [1260, 1012], [660, 1012]], rgba('#140f30', 0.9 * lin(0, 0.2, p.sinkt) * (1 - v)));
    // das Mikrofon: erst am Pult, dann bei ihr
    const mx = mix(1105, 1250, v);
    const [kx, ky] = [mix(1050, 1322, v), mix(560, 356, v) - 60 * Math.sin(Math.PI * v)]; // am Ende über dem Glas, vor ihrem Mund
    strich(c, spline([[mx, mix(640, 965, v)], [mx + 10, mix(600, 700, v)], [mix(1100, 1258, v), mix(560, 440, v)], [kx + 14, ky + 12]], 20), '#1a1f48', 12);
    if (v > 0) form(c, oval(mx, 966, 62 * v, 12 * v), '#1a1f48');
    c.save();
    c.translate(kx, ky);
    c.rotate(mix(-0.5, 0.35, v));
    form(c, rund(-22, -56, 44, 76, 21), '#3a4690', sh(-26, -60, 6, 0, '#c9d4ff', 0.85), sh(26, 20, 0, -20, '#141a40', 0.8));
    c.restore();
    form(c, kreis(kx + 2, ky + 34, 8), '#ffe08a');
    halo(c, kx, ky + 34, 60, P.g1, 0.9 + 0.1 * Math.sin(t * 6));
    for (let i = 0; i < 3; i++) { const w = (t * 0.7 + i / 3) % 1; strich(c, circlePts(kx, ky - 20, 50 + 120 * w, 50).filter(([, b]) => b < ky - 24), rgba('#ffe9b0', 0.4 * Math.sin(Math.PI * w)), 5); }
    // Astra zeigt auf das Pult, dann auf sie
    kiSchatten(c, 330, 930, 600, -0.3, 0.45, '#0b0f2c');
    ki(c, 'astra', 330, 930, 600, { t, on: mix(0.7, 1, p.an), talk: 0.7 * p.an, turn: 0.55, nod: -0.4 * p.an * (1 - v), arms: 'hold', raise: mix(0, mix(0.34, 0.55, v), p.an), l: 0.2, r: 0.5 + 0.5 * p.an });
    kiSchild(c, 'astra', 330, 930, 600, 1, 34);
  });
}

// ════ 3.28 · das Zitat auf der Quittung ════
export const ZITATGLAS = [420, 896, 700];
export function quittung(ctx, t, cam, { schreibe, glanz = 0, auf = 1 }) {
  const wand = flaechig('quittungswand', W + 300, H + 300, (x, y) => 0.06 + 0.6 * fleck(x, y, 620, 620, 900, 640), [[0, '#0c1030'], [0.35, '#3a2f5a'], [0.65, '#8a6070'], [0.85, '#dca470'], [1, '#ffdc9c']], 881);
  layer(ctx, cam, 0.5, (c) => c.drawImage(wand, -150, -150));
  layer(ctx, cam, 1, (c) => {
    const [gx, gy, gh] = ZITATGLAS;
    form(c, kasten(-150, gy, W + 300, 300), '#5c3a4a', sh(0, gy - 6, 0, gy + 60, '#ffd090', 0.75), sh(W + 100, gy, 1200, gy + 40, '#1c1636', 0.7));
    halo(c, gx, gy - 260, 560, '#ffe0a0', 0.5 + 0.1 * glanz);
    c.save(); // die Quittung steckt mit einer Ecke im Glas
    c.translate(640, 830);
    c.rotate(-0.012 + 0.004 * Math.sin(t * 0.9));
    c.scale(1, mix(0.1, 1, auf));
    form(c, kasten(18, -712 + 20, 1130, 716), rgba('#0c1030', 0.4));
    const zacken = Array.from({ length: 41 }, (_, i) => [1130 - i * 28.25, i % 2 ? 14 : 0]);
    form(c, [[0, -712], [1130, -712], ...zacken], P.paper, sh(-100, -700, 560, -300, '#fffaf0', 0.7), sh(1200, 60, 700, -200, '#c0a48c', 0.6));
    type(c, 'RENT RECEIPT', 96, -628, { size: 34, font: 'sans', weight: 700, sp: 7, color: '#6a5a78' });
    strich(c, [[96, -600], [1040, -600]], '#8f7f98', 4);
    schreibe(c);
    c.restore();
    mietglas(c, gx, gy, gh, { t, hell: 1 });
  });
}

// ════ 3.29, 3.30 · das Kinoschild ════
export const KINO = { x0: 470, x1: 1650, y0: 150, y1: 700 };
export const LAMPEN = 46;
const DACHKANTE = 862; // das Dach, auf dem Schild und Gemini stehen
/** Lampe i auf dem Rand des Schilds */
export const lampenPlatz = (i) => {
  const { x0, x1, y0, y1 } = KINO;
  const [b, h] = [x1 - x0, y1 - y0];
  let d = (((i + 0.5) / LAMPEN) * 2 * (b + h)) % (2 * (b + h));
  if (d < b) return [x0 + d, y0];
  d -= b;
  if (d < h) return [x1, y0 + d];
  d -= h;
  if (d < b) return [x1 - d, y1];
  return [x0, y1 - (d - b)];
};
export function kinolampe(c, x, y, hell, r = 17) {
  halo(c, x, y, r * 4.4, '#ffdf8c', 0.62 * hell);
  form(c, kreis(x, y, r), stufe('#8a5a34', '#fff4cc', hell), sh(x + r, y + r, x, y, stufe('#4a2a28', '#ffc860', hell), 0.8));
}
/** p: { w1 0..1, w2 0..1 (die Wörter rasten ein), redet, zeigt 0..1 (Gemini), blitz 0..1, lampen (i) => 0..1 | null, an } */
export function kinoschild(ctx, t, cam, p) {
  const nacht = flaechig('kinonacht', W + 300, H + 300, (x, y) => 0.1 + 0.5 * fleck(x, y, 1200, 560, 900, 560) + 0.16 * (y / 1300), [[0, '#070a24'], [0.35, '#1a2454'], [0.7, '#4a4a86'], [1, '#a87aa0']], 882);
  layer(ctx, cam, 0.4, (c) => c.drawImage(nacht, -150, -150));
  layer(ctx, cam, 0.7, (c) => {
    const w = wuerfel('kinodaecher', 883, 60);
    let x = -160;
    for (let i = 0; x < 2100; i++) { const b = 150 + 170 * w[i]; const h = 180 + 260 * w[i + 20]; form(c, kasten(x, 1000 - h, b, 500), i % 2 ? '#161d4a' : '#1c2558', sh(960 > x ? x + b + 20 : x - 20, 0, x + b / 2, 0, '#8a6a98', 0.35)); x += b - 4; }
  });
  layer(ctx, cam, 1, (c) => {
    const { x0, x1, y0, y1 } = KINO;
    halo(c, (x0 + x1) / 2, (y0 + y1) / 2, 1000, '#ffd890', 0.42 + 0.2 * p.blitz);
    for (const x of [x0 + 150, x1 - 150]) form(c, kasten(x - 24, y1 + 20, 48, 220), '#141a44', sh(x - 26, 0, x + 10, 0, '#c98f64', 0.6));
    form(c, kasten(-200, DACHKANTE, W + 400, 400), '#241c4c', sh(1060, DACHKANTE - 10, 1060, DACHKANTE + 90, '#d99a6c', 0.7), sh(0, DACHKANTE + 260, 0, DACHKANTE + 60, '#0b0e30', 0.8));
    strich(c, [[-200, DACHKANTE], [W + 200, DACHKANTE]], '#f0b884', 5);
    form(c, rund(x0 - 46, y0 - 46, x1 - x0 + 92, y1 - y0 + 92, 30), '#4a2350', sh(x0 - 50, y0 - 50, x0 + 300, y1, '#c98a9a', 0.6), sh(x1 + 60, y1 + 60, x1 - 300, y0 + 200, '#1c1238', 0.8));
    form(c, kasten(x0 + 40, y0 + 40, x1 - x0 - 80, y1 - y0 - 80), '#fbeccb', sh(0, y0 + 20, 0, y0 + 260, '#ffffff', 0.6), sh(0, y1, 0, y1 - 240, '#e0aa74', 0.6));
    for (const y of [y0 + 262, y0 + 474]) strich(c, [[x0 + 40, y], [x1 - 40, y]], '#c9a480', 7, { rund: false });
    // Buchstabenreihe: jedes Wort kippt von oben auf seine Schiene
    const wort = (text, y, u, oben) => {
      if (u <= 0) return;
      klipp(c, kasten(x0 + 40, oben, x1 - x0 - 80, y1 - 40 - oben), (q) => { // die zweite Zeile rutscht unter der Schiene hervor, sonst läge sie kurz auf der ersten
        q.translate((x0 + x1) / 2, y - 330 * (1 - Math.min(1, u * 1.25)) ** 2 - 26 * Math.sin(Math.PI * lin(0.8, 1, u)));
        q.rotate(0.05 * (1 - lin(0, 1, u)));
        type(q, text, 0, 0, { size: 250, align: 'center', color: '#2a1a4c' });
      });
    };
    wort('“Guilt', y0 + 254, p.w1, y0 + 40);
    wort('fails.”', y0 + 462, p.w2, y0 + 266);
    for (let i = 0; i < LAMPEN; i++) { const a = p.lampen?.(i) ?? 1; if (a <= 0) continue; const [x, y] = lampenPlatz(i); const lauf = 0.55 + 0.45 * Math.sin(t * 7 - i * 0.8); kinolampe(c, x, y, a * mix(lauf, 1, p.blitz)); }
    // Gemini steht auf dem Dach vor dem Schild, neben sich zwei Kisten mit Buchstaben
    kiSchatten(c, 214, DACHKANTE + 22, 560, -0.3, 0.5, '#070a24');
    ki(c, 'gemini', 214, DACHKANTE + 22, 560, { t, talk: p.redet, turn: 0.55, nod: 0.5 * p.redet, arms: 'hold', raise: 0.1 + 0.55 * p.zeigt, l: 0.15, r: 1 });
    kiSchild(c, 'gemini', 214, DACHKANTE + 22, 560, 1, 34);
    for (const [i, u] of [p.w1, p.w2].entries()) {
      const x = 372 + i * 152;
      const y = DACHKANTE - 82;
      if (u < 1) type(c, i ? 'F' : 'G', x + 65, y + 8 - 60 * s2(u), { size: 84, align: 'center', color: '#fbeccb', a: 1 - lin(0.1, 0.8, u) });
      form(c, kasten(x, y, 130, 100), '#8a5a3c', sh(x + 140, y, x + 20, y + 60, '#ffd090', 0.7), sh(0, y + 110, 0, y + 40, '#3a2038', 0.7));
      strich(c, [[x, y + 34], [x + 130, y + 34]], '#5c3830', 5);
      form(c, kasten(x - 4, y - 2, 138, 14), '#a87048');
    }
  });
}

// ════ 3.31 bis 3.33 · die Schuldwolke ════
export function wolke(c, x, y, g, t, { regen = 1, boden = 900, seed = 1 } = {}) {
  const w = wuerfel(`regen ${seed}`, 884 + seed, 90);
  if (regen > 0) for (let i = 0; i < 26; i++) {
    const v = (t * (1.1 + 0.4 * w[i]) + w[i + 30]) % 1;
    const rx = x + (w[i + 60] - 0.5) * 1.5 * g;
    const ry = mix(y + 0.3 * g, boden, v);
    strich(c, [[rx, ry], [rx - 3, ry + 18 + 0.06 * g]], rgba('#b8d4f4', 0.75 * regen * Math.sin(Math.PI * Math.min(1, v * 1.05))), 3 + g * 0.012);
  }
  scaled(c, x, y + 0.02 * g * Math.sin(t * 1.7), g / 400, (z) => {
    const u = 12 * Math.sin(t * 1.9);
    const k = (pts) => (q) => blob(q, pts.map(([a, b]) => [400 * a, 400 * b]));
    form(z, k([[-0.86, 0.3], [-1.0, 0.04], [-0.78, -0.2 + u / 400], [-0.56, -0.22], [-0.42, -0.56 - u / 400], [-0.04, -0.62], [0.22, -0.42 + u / 400], [0.5, -0.46], [0.74, -0.2 - u / 400], [0.96, -0.08], [1.0, 0.2], [0.8, 0.34], [0, 0.38]]), '#6a7396', orb(-150, -150, 260, '#d4dcf0', 0.85), orb(210, -110, 150, '#aab4d2', 0.6), sh(60, 200, 0, -30, '#262c54', 0.9));
  });
}
/** Welt der Schuld: Gang 0…2100, Gepäckband 2100…4100, freies Feld ab 4100. kx = Kamera. p: { x du, geht 0..1, g Größe der Wolke, wx, wy Wolke (relativ zu dir), zieht 0..1, koffer 0..1 } */
export function schuldweg(ctx, t, cam, kx, p) {
  const wand = flaechig('schuldwand', 2400, 1000, (x, y) => 0.34 + 0.4 * fleck(x, y, 1100, 260, 1100, 420), [[0, '#16305c'], [0.4, '#3f7490'], [0.75, '#a4c0b4'], [1, '#f4e6bc']], 885);
  const halle = flaechig('schuldhalle', 2400, 1000, (x, y) => 0.26 + 0.42 * fleck(x, y, 1200, 300, 1100, 420), [[0, '#14244e'], [0.4, '#3a5a86'], [0.75, '#94a4b8'], [1, '#f0dcb4']], 886);
  const feld = flaechig('schuldfeld', 2400, 1000, (x, y) => 0.14 + 0.5 * (y / 1000) ** 1.6, [[0, '#0e1c44'], [0.4, '#34507c'], [0.75, '#8a93ac'], [1, '#e0c8a8']], 887);
  const boden = flaechig('schuldboden', W + 400, 320, (x, y) => 0.3 + 0.4 * fleck(x, y, 1160, 60, 1000, 240), [[0, '#101c40'], [0.4, '#3c5474'], [0.8, '#a8a898'], [1, '#e8d8b0']], 888);
  const ist = (a, b) => kx < b && kx + W > a;
  layer(ctx, cam, 1, (c) => {
    c.save();
    c.translate(-kx, 0);
    if (ist(-300, 2100)) c.drawImage(wand, -300, -80);
    if (ist(2100, 4200)) c.drawImage(halle, 2098, -80);
    if (ist(4100, 6600)) { c.drawImage(feld, 4098, -80); c.drawImage(feld, 6496, -80); }
    c.drawImage(boden, kx - 200, 830);
    form(c, kasten(kx - 200, 826, W + 400, 8), '#101c40');
    const w = wuerfel('waren', 889, 200);
    if (ist(-300, 2100)) { // Regale
      for (let r = 0; r < 4; r++) {
        const x = -240 + r * 600;
        form(c, kasten(x, 210, 520, 620), '#2a3a68', sh(x - 10, 200, x + 200, 400, '#8fb4c4', 0.5));
        for (let z = 0; z < 4; z++) {
          const y = 330 + z * 150;
          for (let i = 0; i < 8; i++) { const k = r * 32 + z * 8 + i; const b = 34 + 16 * w[k % 200]; const h = 62 + 44 * w[(k + 77) % 200]; const f = ['#d9a24a', '#c97a5a', '#e8d8b0', '#4a8a94', '#8a6a9c', '#6a9a78'][Math.floor(6 * w[(k + 31) % 200])]; const px = x + 26 + i * 60; if (k % 3) form(c, rund(px, y - h, b, h, 7), f, sh(px - 4, y - h, px + b * 0.6, y - h * 0.4, '#fff6dc', 0.6)); else { form(c, kreis(px + 22, y - 23, 23), f, sh(px, y - 46, px + 26, y - 20, '#fff6dc', 0.6)); } }
          form(c, kasten(x, y, 520, 14), '#e8d0a0', sh(0, y + 16, 0, y + 2, '#5a4a60', 0.7));
        }
      }
      for (let i = 0; i < 4; i++) { form(c, kasten(60 + i * 560, 70, 380, 18), '#fff8e0'); halo(c, 250 + i * 560, 84, 330, '#fff0c8', 0.45, { flat: 0.5 }); }
    }
    if (ist(2100, 4200)) { // Gepäckband
      form(c, kasten(2086, -80, 40, 920), '#22305c', sh(2080, 0, 2120, 0, '#a8bcd0', 0.6));
      for (let i = 0; i < 3; i++) { const x = 2260 + i * 640; form(c, kasten(x, 120, 520, 260), '#24407a', sh(x, 120, x + 400, 380, '#f0d8a8', 0.35)); for (let k = 1; k < 4; k++) strich(c, [[x + k * 130, 120], [x + k * 130, 380]], '#8f9ab8', 8); }
      form(c, kasten(2200, 640, 1860, 34), '#4a5270', sh(0, 636, 0, 666, '#e0d4c0', 0.8));
      form(c, kasten(2200, 674, 1860, 156), '#8f98b4', sh(0, 670, 0, 760, '#eef0f4', 0.6), sh(0, 834, 0, 760, '#2a3260', 0.7));
      for (let i = 0; i < 24; i++) { const x = 2200 + ((i * 80 + t * 120) % 1860); strich(c, [[x, 644], [x - 16, 670]], '#2a3050', 6); }
      // vor ihr laufen schon Koffer davon
      for (const [d, b, h, f] of [[0, 150, 120, '#8a5a6a'], [330, 190, 150, '#3f7a74'], [660, 140, 180, '#c98a4a']]) { const x = 3300 + d + ((t - p.t0) * 120); if (x < 4000) { form(c, rund(x, 640 - h, b, h, 16), f, sh(x - 6, 640 - h, x + b * 0.6, 600, '#fff0cc', 0.6), sh(x + b, 640, x + b * 0.4, 640 - h, '#1c2048', 0.6)); strich(c, [[x + b * 0.34, 640 - h], [x + b * 0.34, 620 - h], [x + b * 0.66, 620 - h], [x + b * 0.66, 640 - h]], '#22284c', 9); } }
      form(c, kasten(4060, -80, 40, 920), '#22305c', sh(4110, 0, 4070, 0, '#a8bcd0', 0.6));
    }
    if (ist(4100, 6600)) { form(c, (q) => { q.moveTo(4100, 840); blob(q, [[4100, 700], [4500, 640], [4900, 720], [5400, 660], [5900, 730], [6500, 690]], { close: false, move: false }); q.lineTo(6500, 840); q.closePath(); }, '#2a3e68', sh(5200, 600, 5000, 800, '#a4a8b8', 0.5)); }
    // du, die Schnur, die Wolke
    const { x } = p;
    const h = 430;
    const bod = 930;
    const [wx, wy] = [x + p.wx, p.wy];
    form(c, oval(wx, bod + 30, 1.05 * p.g, 20 + 0.05 * p.g), rgba('#0e1c44', 0.32));
    if (p.gemuese > 0) { // der Einkaufswagen
      const kx0 = Math.min(x, p.wagenBis) + 118;
      strich(c, [[kx0 - 40, 640], [kx0 + 6, 650], [kx0 + 40, 858]], '#c9d0e4', 9);
      const wagen = [[kx0 + 6, 690], [kx0 + 250, 706], [kx0 + 218, 838], [kx0 + 34, 838]];
      for (let i = 0; i < 6; i++) { const gx = kx0 + 40 + i * 34; form(c, i % 2 ? limb([[gx, 720], [gx - 6 + 10 * Math.sin(i), 640 - 12 * (i % 3)]], [16, 7]) : kreis(gx, 690, 27), ['#7fa06a', '#d9824a', '#9ab07a', '#c9a04a', '#6f9a78', '#d99a5a'][i], sh(gx - 30, 650, gx + 6, 700, '#f6f0c4', 0.6)); }
      form(c, wagen, rgba('#8fa4c4', 0.45));
      for (let i = 0; i < 7; i++) strich(c, [[mix(wagen[0][0], wagen[1][0], i / 6), mix(690, 706, i / 6)], [mix(wagen[3][0], wagen[2][0], i / 6), 838]], '#dfe6f4', 5);
      strich(c, wagen, '#eef1f6', 8, { zu: true });
      for (const a of [60, 200]) form(c, kreis(kx0 + a, 900, 22), '#1c2450', sh(kx0 + a - 22, 880, kx0 + a, 900, '#a4b0d0', 0.7));
      strich(c, [[kx0 + 36, 858], [kx0 + 216, 858]], '#c9d0e4', 9);
    }
    const zug = p.zieht;
    const schiebt = p.gemuese > 0.5; // am Wagen hängt die Schnur am Handgelenk, sonst hältst du sie vor dir
    const handOrt = [x + mix(schiebt ? 0.24 : 0.195, 0.13, zug) * h - 16 * zug * 0.5 * (1 + Math.sin(t * 7.5)), bod - mix(schiebt ? 0.59 : 0.682, 0.7, zug) * h];
    strich(c, spline([handOrt, [mix(handOrt[0], wx, 0.4), mix(handOrt[1], wy + 0.3 * p.g, 0.45) + 40 * (1 - zug)], [wx - 0.05 * p.g, wy + 0.32 * p.g]], 20), '#f0e6d0', 5);
    form(c, oval(x, bod + 4, 90, 11), rgba('#0e1c44', 0.5));
    const ruck = zug * 0.5 * (1 + Math.sin(t * 7.5));
    personS(c, x - 16 * ruck, bod, h, { t, look: LOOK.yellow, ph: p.weg / (0.6 * h), amp: p.geht, arms: zug <= 0.5 && schiebt ? 'desk' : 'pull', lean: zug * (0.55 + 0.25 * ruck), nod: mix(-0.5, 0.5, zug), l: 0.3, r: 0.9 });
    wolke(c, wx, wy, p.g, t, { boden: p.nass ?? 900 });
    c.restore();
  });
}

// ════ 3.34, 3.35 · hundert Menschen von oben ════
export const TOPFOBEN = [372, 640, 188]; // der goldene Topf von oben: Mitte und Radius der Öffnung
const HUNDERT = () => memo('D3 hundert', () => {
  const w = wuerfel('hundert', 891, 600);
  const orte = Array.from({ length: 100 }, (_, i) => ({ x: 800 + (i % 10) * 108 + (w[i] - 0.5) * 34 + (Math.floor(i / 10) % 2) * 26, y: 92 + Math.floor(i / 10) * 86 + (w[i + 100] - 0.5) * 24, a: (w[i + 200] - 0.5) * 1.2, m: Math.floor(w[i + 300] * 8), z: w[i + 400] }));
  // 37 heben den Zettel, 4 davon geben wirklich
  const reihe = orte.map((_, i) => i).sort((a, b) => orte[a].z - orte[b].z);
  reihe.slice(0, 37).forEach((i, k) => { orte[i].nr = k; });
  return orte;
});
export const GEBER = 4;
/** p: { hebt (nr) => 0..1, steckt (nr) => 0..1 (wieder in der Tasche), gibt (nr) => 0..1 (fliegt in den Topf), topf 0..1, text(c) } */
export function platzVonOben(ctx, t, cam, p) {
  const grund = flaechig('platz', W + 300, H + 300, (x, y) => 0.12 + 0.76 * fleck(x, y, 1500, 640, 860, 900, 2.6), [[0, '#0b2144'], [0.3, '#1d4a6e'], [0.6, '#7f9c9c'], [0.85, '#dcc99c'], [1, '#f6e4b8']], 892);
  layer(ctx, cam, 1, (c) => {
    c.drawImage(grund, -150, -150);
    for (let i = 0; i < 9; i++) strich(c, [[-150 + i * 270, -150], [-150 + i * 270, 1230]], rgba('#123050', 0.1), 5);
    for (let i = 0; i < 6; i++) strich(c, [[-150, -40 + i * 230], [2070, -40 + i * 230]], rgba('#123050', 0.1), 5);
    const orte = HUNDERT();
    orte.forEach(({ x, y }) => form(c, [[x - 30, y + 8], [x + 24, y - 12], [x - 40, y + 78], [x - 84, y + 78]], rgba('#0c2040', 0.36)));
    orte.forEach(({ x, y, a, m, nr }, i) => {
      const du = i === 44;
      const look = du ? LOOK.yellow : MENGE[m].look;
      const auf = nr === undefined ? 0 : p.hebt(nr) * (1 - p.steckt(nr));
      c.save();
      c.translate(x, y);
      c.rotate(a + 0.06 * Math.sin(t * 1.3 + i));
      if (auf > 0) form(c, limb([[24, 0], [34, -18 * auf], [26, -40 * auf]], [13, 11, 8]), look.coat[0], sh(50, -30, 24, -10, look.coat[1], 0.7));
      form(c, oval(0, 0, 38, 23), look.coat[0], sh(40, -26, 2, 4, look.coat[1], 0.8), sh(-40, 24, -4, 2, look.coat[2], 0.8));
      form(c, kreis(0, -2, 17), look.hair ?? '#1c1a38', sh(16, -18, 0, 0, '#c9a88a', 0.55));
      c.restore();
    });
    if (p.topf > 0) {
      const [x, y, r] = TOPFOBEN;
      c.save();
      c.translate(x, y);
      const g = s2(p.topf);
      c.scale(g, g);
      form(c, oval(-26, 40, r * 1.22, r * 1.16), rgba('#0c2040', 0.4));
      for (const d of [-1, 1]) form(c, rund(d * (r + 26) - 26, -44, 52, 88, 24), P.g3, sh(d * r, -50, d * r + 20, 10, P.g1, 0.8));
      form(c, kreis(0, 0, r + 24), P.g2, sh(-r, -r, 0, 0, P.g0, 0.9), sh(r, r, 20, 20, P.g4, 0.8));
      form(c, kreis(0, 0, r), '#5a3420', sh(r, r, -40, -40, '#c98a3c', 0.7), sh(-r, -r, 20, 20, '#2a1630', 0.85));
      c.restore();
    }
    orte.forEach(({ x, y, nr }, i) => {
      if (nr === undefined) return;
      const auf = p.hebt(nr) * (1 - p.steckt(nr));
      const g = nr < GEBER ? p.gibt(nr) : 0;
      if (auf <= 0 && g <= 0) return;
      const v = q4(g);
      const [zx, zy] = [TOPFOBEN[0] + (nr - 1.5) * 52, TOPFOBEN[1] + 30 * ((nr % 2) - 0.5)];
      const px = mix(x + 26, zx, v);
      const py = mix(y - 52, zy, v) - 170 * Math.sin(Math.PI * v);
      const gr = (0.3 + 0.7 * bkk(auf)) * (1 + 0.7 * Math.sin(Math.PI * v));
      halo(c, px, py, 62 * gr, P.g1, 0.6);
      c.save();
      c.translate(px, py);
      c.rotate(-0.12 + 0.1 * Math.sin(t * 2.2 + i) + 4 * v);
      c.scale(gr, gr);
      form(c, kasten(-27, -17, 54, 34), P.g2, sh(-28, -18, 8, 8, P.g0, 0.9), sh(28, 18, 6, 2, P.g3, 0.8));
      strich(c, [[-15, 0], [15, 0]], P.g4, 5);
      c.restore();
    });
    p.text(c);
  });
}
const bkk = (u) => { const v = clamp(u); return v >= 1 ? 1 : 1 + 2.2 * (v - 1) ** 3 + 1.2 * (v - 1) ** 2; };

// ════ 3.36, 3.37 · der kleine Saal ════
export const LEINWAND = [650, 96, 620];
const ZWEIFLER = [[230, 900, 430, 1], [500, 930, 452, 5], [800, 952, 478, 'sie'], [1112, 952, 470, 4], [1420, 930, 446, 2], [1690, 900, 430, 0]];
/** p: { auf (i) => 0..1 (Arme lösen sich), warm 0..1, name 0..1, weg (i) => 0..1 (dreht sich um), finger 0..1 } */
export function saal(ctx, t, cam, p) {
  const wand = flaechig('saalwand', W + 300, 1000, (x, y) => 0.1 + 0.34 * fleck(x, y, 1110, 420, 900, 460), [[0, '#0a1430'], [0.4, '#1f3c62'], [0.8, '#6a7c90'], [1, '#d8c8a0']], 893);
  const warm = flaechig('saalwarm', W + 300, H + 300, (x, y) => 0.12 + 0.76 * fleck(x, y, 1110, 560, 980, 640), [[0, '#14183a'], [0.35, '#4a4668'], [0.65, '#a87c70'], [0.85, '#eab87c'], [1, '#ffe2a4']], 894);
  layer(ctx, cam, 0.85, (c) => {
    c.drawImage(wand, -150, -150);
    form(c, kasten(-150, 820, W + 300, 400), '#16264a', sh(0, 814, 0, 960, '#8a94a4', 0.5));
    if (p.warm > 0) { c.save(); c.globalAlpha *= 0.9 * p.warm; c.drawImage(warm, -150, -150); c.restore(); }
  });
  layer(ctx, cam, 1, (c) => {
    const [x, y, b] = LEINWAND;
    const h = (b * 9) / 16;
    form(c, kasten(x - 20 + 12, y - 20 + 16, b + 40, h + 40), rgba('#0a1430', 0.4));
    form(c, kasten(x - 20, y - 20, b + 40, h + 40), '#22305c', sh(x - 30, y - 30, x + b, y + h, '#a8bcd0', 0.55));
    form(c, kasten(x, y, b, h), stufe('#c9d4dc', '#fff2d0', p.warm), sh(x, y, x + b * 0.8, y + h, '#ffffff', 0.5), sh(x + b, y + h, x + b * 0.4, y, stufe('#7f94b8', '#e8b880', p.warm), 0.5));
    type(c, 'KATHARINE', x + b / 2, y + 150, { size: 96, align: 'center', color: '#1f2a5c', a: p.name });
    type(c, 'HAYHOE', x + b / 2, y + 240, { size: 96, align: 'center', color: '#1f2a5c', a: p.name });
    type(c, 'CLIMATE SCIENTIST', x + b / 2, y + 300, { size: 30, font: 'sans', weight: 700, sp: 6, align: 'center', color: '#3c4a7c', a: p.name });
    ZWEIFLER.forEach(([px, py, ph, m], i) => {
      const wer = m === 'sie' ? SKEPSIS : MENGE[m];
      const licht = { l: px > 960 ? 1 : 0.3, r: px > 960 ? 0.3 : 1 };
      form(c, oval(px, py + 6, 110, 15), rgba('#0a1430', 0.5));
      const w = p.weg(i);
      if (w > 0) umdrehen(c, px + 26 * w * (px < 1200 ? -1 : 1), py, ph, w, { t, look: wer.look, hair: wer.hair, side: -1, ...licht });
      else vorn(c, px, py, ph, { t: t + i, auf: p.auf(i), look: wer.look, hair: wer.hair, turn: 0.45 * Math.sign(960 - px) * (1 - p.auf(i)) + 0.12 * Math.sin(t * 0.8 + i), nod: -0.25 + 0.4 * p.auf(i) + 0.1 * Math.sin(t * 3.1 + i * 2) * p.auf(i), ...licht });
    });
  });
  if (p.finger > 0) layer(ctx, cam, 1.4, (c) => {
    const x = mix(2900, 1700, p.finger);
    c.drawImage(riesenfinger(), x - 700, 330 + 10 * Math.sin(t * 6), 1500, 800);
  });
}
const riesenfinger = () => art('D3 riesenfinger', 1500, 800, (c) => {
  // Innenseite der Hand: Zeigefinger oben, der Daumen liegt über den eingerollten Fingern, so liest man sofort „der zeigt auf euch“
  hand(c, 880, 470, 980, { look: { ...LOOK.yellow, coat: ['#2c3568', '#8fa2dc', '#0c1132'], skin: ['#96685e', '#f2c49a', '#3a2442'] }, pose: POSE.point, side: 'right', yaw: 0, roll: -90, l: 0.9, r: 0, top: 0.6, elbow: [2400, 540] });
}, 0.8);
/** Eine Maschinenscheibe ohne Namen, für die Zeile unter einem Zitat */
export const maschinchen = (c, wer, x, y, r, t) => maschine(c, wer, x, y, r, { t, on: 1, name: false, glanz: 0.5 });
