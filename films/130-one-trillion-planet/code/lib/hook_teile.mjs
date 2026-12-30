// Was nur der Hook braucht: Schlafzimmer, Straße mit Hund, Bett von oben, Trockenerde.
import {
  art, blob, circlePts, clamp, dress, form, H, halo, layer, limb, lin, LOOK, memo, mix, mixHex, orb, osc, P, personS, pixels, plate, prng, rgba, s2, scaled, sh, soft, spline, STRIDE, type, W, widthOf, worldDots, bk, canvas, xo,
} from '../../../../bausatz/index.mjs';
import { haehnePlatz, LETZTER, vorhang } from './zeichen.mjs';

export const voll = [[-60, -60], [W + 60, -60], [W + 60, H + 60], [-60, H + 60]];
/** Zeichnet draw nur innerhalb des Umrisses (Punkteliste oder Pfadfunktion) */
export function innerhalb(ctx, pfad, draw) {
  ctx.save();
  ctx.beginPath();
  if (Array.isArray(pfad)) pfad.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  else pfad(ctx);
  ctx.closePath();
  ctx.clip();
  draw(ctx);
  ctx.restore();
}

/** Schrift aus Licht: Buchstabe für Buchstabe von links hell, share 0..1. Leuchtet im Stoff, statt darauf zu liegen. */
export function lichtschrift(ctx, text, x, y, { size, share, color = P.g0, schein = P.amber, font = 'serif', weight = 600, sp = 0, a = 1, nur = null }) { // nur [von, bis]: Buchstaben außerhalb weglassen
  const stil = { size, font, weight, sp };
  for (let i = 0; i < text.length; i++) {
    const an = s2(lin(i / (text.length + 1), (i + 2) / (text.length + 1), share)) * a;
    if (an <= 0) continue;
    const links = x + widthOf(ctx, text.slice(0, i), stil);
    if (nur && (links - 0.45 * size > nur[1] || links + 1.05 * size < nur[0])) continue;
    if (schein) halo(ctx, links + widthOf(ctx, text[i], stil) / 2, y - size * 0.34, size * 0.62, schein, 0.34 * an, { grain: 0.2 });
    type(ctx, text[i], links, y, { ...stil, color, a: an });
  }
}

// ════ H.01 / H.02 · das Zimmer unterm Dach ════
export const VORHANG = { x: 330, y: 96, w: 1230, h: 560, wo: 0.705, falten: 17 };
export const SPALT_X = VORHANG.x + VORHANG.w * VORHANG.wo;
const FARBE = '#231e52';

const giebelwand = () => memo('giebelwand', () => plate(W + 200, 860, (x, y) => {
  const d = Math.hypot((x - 100 - SPALT_X) / 780, (y - 100 - 400) / 460);
  return 0.1 + 0.66 * Math.exp(-(d ** 1.7));
}, [[0, '#060720'], [0.3, '#15133c'], [0.62, '#3d2648'], [1, '#8a4d34']], { grain: 0.3, seed: 41 }));
const dielen = () => memo('dielen', () => plate(W + 200, 460, (x, y) => {
  const d = Math.hypot((x - 100 - SPALT_X + y * 0.35) / 520, (y - 30) / 330);
  return 0.08 + 0.55 * Math.exp(-(d ** 1.5));
}, [[0, '#060720'], [0.35, '#1a1540'], [0.7, '#5a3340'], [1, '#a45f38']], { grain: 0.32, seed: 42 }));

/** Ein Lichtstreif quer gesehen: innen dicht, zu beiden Seiten löst er sich in Korn auf */
const lichtkorn = (farbe) => memo(`lichtkorn ${farbe}`, () => plate(512, 256, (x) => {
  const d = Math.abs(x - 256) / 256;
  return clamp(1.06 * Math.exp(-((d * 1.75) ** 2.6)) - 0.02) * lin(1, 0.86, d);
}, [[0, farbe, 0], [1, farbe, 1]], { grain: 0.75, step: 2, seed: 7 }));

/** Der Mensch im Bett: auf der Seite, Rücken zu uns, das Laken weggeschoben bis zur Hüfte, ein Fuß schaut heraus. Atmet ruhig. */
function schlaefer(c, t) {
  const atem = 4.5 * Math.sin(t * 1.15); // sechs Sekunden je Atemzug, langsam und lebendig
  // Kissen
  form(c, (q) => blob(q, [[404, 716], [416, 676], [470, 652], [560, 650], [640, 662], [672, 694], [664, 730], [420, 738]]), '#4b4378',
    sh(660, 640, 560, 700, '#ffc98a', 0.75), sh(440, 750, 470, 690, '#1a1744', 0.9));
  // Kopf von hinten: Haar, ein Ohr, Nacken
  form(c, limb([[640, 668], [690, 690]], [34, 40]), '#6d4336', sh(700, 636, 676, 668, '#ffcf96', 0.9), sh(640, 720, 656, 690, '#2c1a2c', 0.9));
  form(c, (q) => q.ellipse(585, 640, 58, 53, -0.12, 0, 7), '#141232', sh(640, 588, 596, 622, '#d98c4a', 0.85), sh(530, 690, 560, 650, '#070720', 0.9));
  form(c, (q) => q.ellipse(628, 652, 10, 15, 0.2, 0, 7), '#8a5844', sh(640, 638, 624, 656, '#ffcf96', 0.9));
  // Rücken und Schulter im Hemd
  const ruecken = [[652, 726], [664, 664], [706, 612 - atem], [768, 590 - atem], [842, 606 - atem * 0.8], [930, 636 - atem * 0.4], [1004, 628], [1060, 616], [1070, 730]];
  form(c, (q) => blob(q, ruecken), '#57508c',
    sh(880, 574, 866, 646, '#ffd9a0', 0.92), sh(820, 760, 830, 660, '#1b1746', 0.95), sh(640, 690, 720, 660, '#1b1746', 0.8));
  // Falten im Hemd
  for (const [a, b, k] of [[[770, 640], [812, 716], 14], [[880, 652], [930, 712], -10]]) {
    c.save();
    c.strokeStyle = rgba('#1b1746', 0.6);
    c.lineWidth = 5;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(a[0], a[1] - atem);
    c.quadraticCurveTo((a[0] + b[0]) / 2 + k, (a[1] + b[1]) / 2, b[0], b[1]);
    c.stroke();
    c.restore();
  }
  // Beine unter dem Laken
  const laken = [[1000, 742], [1002, 660], [1030, 604], [1088, 586], [1150, 606], [1228, 652], [1310, 676], [1390, 684], [1448, 706], [1470, 744]];
  form(c, (q) => blob(q, laken), '#8d84b8',
    sh(1180, 578, 1168, 676, '#ffe0ad', 0.96), sh(1240, 770, 1238, 690, '#2a2460', 0.95), sh(1470, 700, 1380, 690, '#2a2460', 0.6));
  form(c, (q) => blob(q, [[996, 742], [992, 664], [1022, 600], [1046, 596], [1052, 640], [1036, 700], [1040, 744]]), '#a79fce', sh(1040, 590, 1018, 660, '#ffe9c4', 0.95), sh(990, 740, 1012, 690, '#3b347a', 0.9)); // umgeschlagene Kante
  // der Fuß
  const zeh = 0.05 * Math.sin(t * 0.7) + 0.12 * s2(lin(3.6, 4.2, t)) * (1 - s2(lin(4.5, 5.4, t)));
  c.save();
  c.translate(1452, 712);
  c.rotate(zeh);
  form(c, (q) => blob(q, [[-14, 22], [-10, -8], [22, -16], [58, -34], [76, -44], [88, -30], [78, -4], [56, 16], [26, 26]]), '#7a4c3a', sh(50, -44, 44, -4, '#ffcf96', 0.95), sh(20, 34, 24, 4, '#33202e', 0.9));
  c.restore();
}

/** Das ganze Zimmer. v = { glut, stufen, spalt, schrift(c) } */
export function zimmer(ctx, t, cam, { glut, stufen, spalt, auf }) {
  const flimmer = 1 + osc(t, 0.03, 1, 2.2);
  // Ganz nah am Vorhang ist sonst nichts mehr zu sehen: was außerhalb des Bildes liegt, wird nicht gemalt
  const aufBild = (tiefe, x, y) => {
    const z = 1 + (cam.z - 1) * (0.35 + 0.65 * tiefe);
    return [W / 2 + z * (x - W / 2 - cam.x * tiefe), H / 2 + z * (y - H / 2 - cam.y * tiefe)];
  };
  const [bett, boden, dachL, dachR] = [aufBild(1.3, 0, 515)[1] < H + 10, aufBild(1.18, 0, 672)[1] < H + 10, aufBild(1.12, 600, 0)[0] > -10, aufBild(1.12, 1462, 0)[0] < W + 10];
  layer(ctx, cam, 0.92, (c) => {
    c.drawImage(giebelwand(), -100, -100);
    halo(c, SPALT_X, 380, 760, P.amber, 0.3 * glut * flimmer);
  });
  layer(ctx, cam, 1, (c) => {
    vorhang(c, VORHANG.x, VORHANG.y, VORHANG.w, VORHANG.h, { wo: VORHANG.wo, falten: VORHANG.falten, spalt, glut, stufen, t, farbe: FARBE, stange: true, auf });
  });
  // Dachschrägen: zwei große dunkle Flächen, ihre Kante fängt das Licht
  if (dachL || dachR) layer(ctx, cam, 1.12, (c) => {
    form(c, [[-300, -200], [560, -200], [150, 700], [150, 900], [-300, 900]], '#0b0b2c', sh(330, 330, 60, 210, '#4a2a40', 0.55));
    form(c, [[560, -200], [600, -200], [186, 706], [150, 700]], '#2a1c40', sh(420, 330, 372, 306, '#c9742c', 0.55));
    form(c, [[2240, -200], [1500, -200], [1800, 640], [1800, 900], [2240, 900]], '#0b0b2c', sh(1610, 230, 1840, 150, '#5a3040', 0.75));
    form(c, [[1500, -200], [1462, -200], [1764, 648], [1800, 640]], '#2f1f40', sh(1590, 230, 1640, 212, '#e08a3c', 0.7));
  });
  if (boden) layer(ctx, cam, 1.18, (c) => {
    c.drawImage(dielen(), -100, 672);
    c.save(); // Dielenfugen laufen auf uns zu
    c.strokeStyle = rgba('#05061a', 0.6);
    c.lineWidth = 3;
    for (let i = -9; i <= 12; i++) {
      c.beginPath();
      c.moveTo(1010 + i * 120, 672);
      c.lineTo(930 + i * 235, 1160);
      c.stroke();
    }
    c.restore();
  });
  // Bett, quer vor uns
  if (bett) layer(ctx, cam, 1.3, (c) => {
    // Kopfteil links, Fußteil rechts
    form(c, (q) => q.roundRect(300, 520, 54, 440, 16), '#1a1540', sh(356, 560, 322, 580, '#8a4d34', 0.75));
    form(c, (q) => q.roundRect(1560, 610, 46, 350, 14), '#1a1540', sh(1556, 640, 1586, 650, '#b5652a', 0.85));
    // Matratze: oben schmal gesehen, vorn die Seite mit dem hängenden Laken
    form(c, [[344, 712], [1566, 712], [1566, 770], [344, 770]], '#6b62a0', sh(SPALT_X, 700, SPALT_X - 760, 740, '#ffc98a', 0.62), sh(0, 780, 0, 730, '#2a2460', 0.6));
    schlaefer(c, t);
    form(c, (q) => {
      q.moveTo(340, 738);
      q.lineTo(1572, 738);
      q.lineTo(1572, 896);
      for (let i = 0; i <= 14; i++) q.quadraticCurveTo(1572 - i * 88 + 44, 916 + 8 * (i % 2), 1572 - i * 88, 896);
      q.lineTo(340, 896);
      q.closePath();
    }, '#3b3576', sh(0, 726, 0, 800, '#7d73b2', 0.75), sh(0, 930, 0, 812, '#0f0e34', 0.9), sh(330, 0, 640, 0, '#14123c', 0.75));
    // Der Lichtstreif: über den Körper, über die Kante, an der Seite hinab. Licht, kein Band: innen dicht, außen löst es sich in Korn auf.
    const w = clamp(spalt / 15, 0.6, 2.4);
    const mitte = SPALT_X - 40;
    const lauf = (y) => mitte - 0.17 * (y - 600) - 0.0004 * (y - 600) ** 2; // Mitte des Streifs in Höhe y
    const huelle = [[1002, 739, 1], [1002, 660], [1030, 604], [1088, 586], [1150, 606], [1228, 652], [1310, 676], [1470, 739, 1]];
    const streif = (y0, y1, breit, versatz, staerke, farbe) => {
      const [xa, xb] = [lauf(y0) + versatz, lauf(y1) + versatz];
      c.save();
      c.globalAlpha *= flimmer * staerke;
      c.transform(1, 0, (xb - xa) / (y1 - y0), 1, xa - ((xb - xa) / (y1 - y0)) * y0, 0);
      c.drawImage(lichtkorn(farbe), 0, 0, 512, 256, -breit, y0, 2 * breit, y1 - y0);
      c.restore();
    };
    innerhalb(c, (q) => blob(q, huelle), () => {
      streif(560, 750, 118 * w, 0, 0.95, P.amber);
      streif(560, 750, 62 * w, 0, 1, P.g0);
    });
    innerhalb(c, [[340, 739], [1572, 739], [1572, 896], [340, 896]], () => {
      streif(739, 900, 124 * w, -10, 0.75, '#d98c4a');
      streif(739, 900, 62 * w, -10, 0.9, P.g2);
    });
    // Bettfüße und Schatten unter dem Bett
    form(c, [[372, 902], [1548, 902], [1600, 1120], [250, 1120]], rgba('#04051a', 0.6), sh(0, 890, 0, 1090, '#04051a', 0.8));
    // Nachttisch mit Wasserglas, ganz links
    form(c, [[86, 742], [270, 742], [262, 1120], [96, 1120]], '#14113a', sh(276, 780, 180, 800, '#6b3b3c', 0.8));
    form(c, [[70, 722], [288, 722], [288, 748], [70, 748]], '#2c2252', sh(296, 720, 130, 730, '#e09a56', 0.85));
    form(c, [[150, 640], [208, 640], [202, 722], [156, 722]], rgba('#8d95d8', 0.42), sh(212, 670, 184, 680, '#ffe0ad', 0.9));
    form(c, [[153, 676], [205, 676], [202, 720], [156, 720]], rgba('#b9c4ff', 0.35), sh(208, 690, 180, 700, '#ffe9c4', 0.95));
  });
  // Der Streif auf dem Boden vor dem Bett, bis zu uns
  if (boden) layer(ctx, cam, 1.36, (c) => {
    c.save();
    c.globalAlpha *= 0.62 * flimmer;
    c.transform(1, 0, -0.6, 1, SPALT_X - 110 + 0.6 * 950, 0);
    c.drawImage(lichtkorn('#d98c4a'), 0, 0, 512, 256, -120, 950, 240, 200);
    c.restore();
  });
}

// ════ H.03 · die Straße am Tag ════
/** Der einzige Schattenstreif auf dem Pflaster: der Schatten des Laternenmasts, von seinem Fuß nach links */
export const STREIF = [[120, 716], [1392, 786], [1400, 872], [120, 798]];
/** Wo der Hund liegt: Mitte und Breite */
export const HUND = [790, 812, 600];
/** Die Schattenseite des Nachbarhauses, rechts angeschnitten */
export const ECKHAUS = [[1716, -60], [1980, -60], [1980, 1140], [1716, 862]];

const himmel = () => memo('strasse himmel', () => plate(W + 200, 760, (x, y) => clamp(0.05 + (y / 700) * 0.95 - 0.1 * Math.exp(-(((x - 700) / 600) ** 2))),
  [[0, '#2a62c4'], [0.45, '#5f98e2'], [0.8, '#a9cdf0'], [1, '#f1e6cf']], { grain: 0.1, seed: 51 }));
const pflaster = () => memo('strasse pflaster', () => plate(W + 200, 560, (x, y) => 0.62 + 0.36 * lin(0, 500, y) - 0.1 * Math.exp(-(((x - 300) / 500) ** 2)),
  [[0, '#b98a5a'], [0.5, '#e6bd86'], [1, '#fbe7bd']], { grain: 0.16, seed: 52 }));

/** Fensterläden, geschlossen: x, y = links oben, Breite und Höhe eines Fensters */
function laeden(c, x, y, w, h, farbe) {
  form(c, [[x - 10, y - 10], [x + w + 10, y - 10], [x + w + 10, y + h + 6], [x - 10, y + h + 6]], '#f8e6c2', sh(x + w + 12, 0, x - 10, 0, '#fff6dc', 0.6));
  for (const [a, b] of [[x, x + w / 2 - 2], [x + w / 2 + 2, x + w]]) {
    form(c, [[a, y], [b, y], [b, y + h], [a, y + h]], farbe[0], sh(b, y, a, y + h, farbe[1], 0.7));
    c.fillStyle = rgba(farbe[2], 0.75);
    const zahl = Math.round(h / 15);
    for (let i = 1; i < zahl; i++) c.fillRect(a + 7, y + (i / zahl) * h, b - a - 14, 4);
  }
  form(c, [[x - 18, y + h + 6], [x + w + 18, y + h + 6], [x + w + 18, y + h + 18], [x - 18, y + h + 18]], '#fdeecb', sh(0, y + h + 20, 0, y + h + 6, '#b98a5a', 0.7));
}
const haeuser = () => art('strasse haeuser', 2100, 760, (c) => {
  const blau = ['#46589c', '#6f86c8', '#26336c'];
  const lila = ['#6d5f9c', '#9587c4', '#3e3468'];
  const petrol = ['#3c6b86', '#6d9fb6', '#1f4058'];
  const fassade = (x0, x1, oben, farbe, hell, dunkel) => form(c, [[x0, oben], [x1, oben], [x1, 760], [x0, 760]], farbe, sh(x1, oben, x0 - 60, 760, hell, 0.7), sh(x0, 760, x0 + 90, 560, dunkel, 0.45), sh(0, 780, 0, 650, dunkel, 0.4));
  const dach = (pts) => form(c, pts, '#8d6a6a', sh(pts[1][0] + 200, pts[1][1], pts[0][0], pts[0][1], '#cf9f78', 0.85), sh(pts[0][0], pts[0][1] + 10, pts[0][0] + 160, pts[1][1], '#4e3f5c', 0.5));
  // links
  dach([[-20, 236], [40, 96], [520, 96], [566, 236]]);
  fassade(0, 545, 230, '#f0cf96', '#fbe9c0', '#b98a5a');
  // Mitte: das Haus mit dem Giebelfenster, hinter dem wir eben waren
  form(c, [[570, 262], [850, 20], [1130, 262]], '#f7e2b6', sh(1130, 80, 640, 200, '#fff3d2', 0.8), sh(570, 280, 720, 180, '#c79c68', 0.4));
  form(c, [[540, 274], [850, 2], [1160, 274], [1118, 282], [850, 48], [582, 282]], '#7c5f68', sh(1100, 60, 900, 100, '#cf9f78', 0.9));
  fassade(570, 1130, 262, '#f7e2b6', '#fff3d2', '#c79c68');
  // rechts
  dach([[1140, 200], [1190, 60], [1800, 60], [1860, 200]]);
  fassade(1160, 1840, 194, '#e9b98a', '#f8d9ae', '#a9744f');
  // Fenster: alle Läden zu
  for (const x of [70, 250, 420]) laeden(c, x, 296, 84, 142, petrol);
  for (const x of [70, 420]) laeden(c, x, 524, 84, 150, petrol);
  form(c, (q) => q.roundRect(236, 520, 112, 240, [56, 56, 0, 0]), '#7a4f3c', sh(350, 540, 250, 620, '#b98058', 0.8));
  for (const x of [636, 804, 972]) laeden(c, x, 330, 92, 150, blau);
  for (const x of [636, 972]) laeden(c, x, 560, 92, 150, blau);
  form(c, (q) => q.roundRect(796, 548, 112, 212, 6), '#41508e', sh(910, 560, 800, 700, '#7f92cc', 0.75));
  form(c, [[780, 744], [924, 744], [934, 760], [770, 760]], '#fdeecb');
  for (const x of [1240, 1420, 1610]) laeden(c, x, 268, 96, 156, lila);
  for (const x of [1240, 1610]) laeden(c, x, 524, 96, 156, lila);
  form(c, (q) => q.roundRect(1404, 520, 128, 240, [64, 64, 0, 0]), '#574a7c', sh(1534, 540, 1420, 640, '#9587c4', 0.75));
  // Schatten unter den Traufen, die Sonne steht hoch vorn rechts
  for (const [x0, x1, y] of [[0, 545, 230], [570, 1130, 262], [1160, 1840, 194]]) form(c, [[x0, y], [x1, y], [x1, y + 20], [x0, y + 34]], rgba('#6a4a68', 0.5));
  // Blumenkästen
  for (const [x, w] of [[628, 108], [964, 108], [1602, 112], [62, 100]]) {
    const y = x === 1602 ? 430 : x === 62 ? 444 : 486;
    const r = prng(x);
    for (let i = 0; i < 9; i++) form(c, circlePts(x + 6 + (i / 8) * (w - 12), y - 6 - 12 * r(), 10 + 5 * r(), 14), i % 3 ? '#5f7f62' : '#f0b45a', sh(0, y - 30, 0, y, i % 3 ? '#a9bd84' : '#ffe2a0', 0.6));
    form(c, [[x, y - 2], [x + w, y - 2], [x + w - 6, y + 20], [x + 6, y + 20]], '#8d5f56', sh(x + w, y, x + 20, y + 10, '#d29c78', 0.8));
  }
  // das kleine Giebelfenster mit genau dem Vorhang
  form(c, (q) => q.roundRect(800, 124, 100, 124, 6), '#fdeecb');
  form(c, [[808, 132], [892, 132], [892, 240], [808, 240]], '#8a6a86', sh(892, 132, 820, 200, '#c7a08c', 0.8));
  c.fillStyle = '#5d4870';
  for (const x of [820, 832, 844, 858, 872, 884]) c.fillRect(x, 132, 3, 108);
  c.fillStyle = '#ffeec2';
  c.fillRect(864, 132, 4, 108);
}, 1);

/** Der Hund: liegt flach wie ein Teppich, Schnauze links, hechelt. x, y = Mitte seines Bauchs auf dem Boden */
export function hund(ctx, x, y, breite, t, { zug = 1 } = {}) {
  const hechel = Math.sin(t * 10.5) * zug;
  const [fell, hell, dunkel] = ['#5d4350', '#a07a68', '#2c1f36'];
  scaled(ctx, x, y, breite / 600, (c) => {
    const b = 3 * hechel;
    // hintere Beine lang nach hinten, Schwanz
    const wedel = 9 * Math.max(0, Math.sin(t * 2.2)) * Math.sin(t * 9);
    form(c, limb([[212, -40], [262, -26 + wedel * 0.2], [318, -30 - wedel], [352, -48 - wedel * 1.6]], [13, 10, 7, 4]), dunkel, sh(0, -80, 0, -40, fell, 0.7));
    form(c, limb([[150, -34], [214, -16], [286, -12]], [38, 22, 13]), dunkel, sh(0, -60, 0, -24, fell, 0.6));
    // Rumpf
    form(c, (q) => blob(q, [[-196, -20], [-188, -66], [-130, -92 - b * 0.5], [-20, -94 - b], [90, -92 - b * 0.6], [178, -78], [214, -44], [196, -8], [120, 0], [-120, 0]]), fell,
      sh(80, -108, 60, -58, hell, 0.8), sh(0, 8, 0, -40, dunkel, 0.9));
    form(c, limb([[128, -46], [176, -22], [246, -6], [292, -8]], [44, 27, 14, 12]), fell, sh(160, -90, 170, -40, hell, 0.6), sh(200, 10, 196, -16, dunkel, 0.85));
    // Vorderbeine lang nach vorn
    form(c, limb([[-150, -34], [-214, -12], [-300, -8]], [32, 17, 13]), dunkel);
    form(c, limb([[-120, -36], [-190, -10], [-272, -5], [-300, -7]], [36, 19, 13, 13]), fell, sh(-200, -40, -196, -8, hell, 0.5), sh(-200, 12, -200, -10, dunkel, 0.7));
    // Kopf liegt auf den Pfoten, Schnauze nach links
    c.save();
    c.translate(-206, -58 - b * 0.35);
    c.rotate(0.05 + 0.012 * hechel);
    form(c, limb([[70, -4], [10, -4]], [44, 42]), fell, sh(40, -54, 36, -10, hell, 0.7), sh(50, 44, 40, 4, dunkel, 0.8));
    // Zunge
    form(c, limb([[-92, 26], [-106, 38 + 3 * hechel], [-112, 50 + 4 * hechel]], [9, 10, 8]), '#d99a8c', sh(-120, 60, -100, 30, '#9c6470', 0.7));
    form(c, (q) => blob(q, [[-140, 10], [-132, -8], [-86, -20], [-46, -42], [2, -46], [36, -20], [30, 26], [-20, 36], [-84, 34], [-130, 28]]), fell,
      sh(-20, -56, -26, -8, hell, 0.85), sh(-40, 48, -40, 12, dunkel, 0.85));
    form(c, (q) => q.ellipse(-134, 3, 14, 11, -0.2, 0, 7), '#160f26', sh(-138, -8, -130, 4, '#7d6a80', 0.8));
    c.strokeStyle = dunkel; // geschlossenes Auge
    c.lineWidth = 5;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(-52, -16, 9, 0.35, 2.6);
    c.stroke();
    // Schlappohr
    const ohr = 0.1 * Math.max(0, Math.sin(t * 1.9 + 1));
    c.rotate(-ohr);
    form(c, (q) => blob(q, [[-4, -44], [34, -44], [56, -6], [48, 44], [22, 56], [2, 26], [-10, -10]]), dunkel, sh(30, -52, 24, 10, fell, 0.85));
    c.restore();
  });
}

/** Die Straße. ohne: { streif, haus, hund } = true lässt den Schattenstreif, das Eckhaus oder den Hund weg */
export function strasse(ctx, t, cam, { ohne = {} } = {}) {
  layer(ctx, cam, 0.5, (c) => {
    c.drawImage(himmel(), -100, -100);
    for (const [x, y, w] of [[330, 120, 200], [1330, 60, 260]]) { // zwei kleine Schönwetterwolken
      const dx = x + t * 5;
      form(c, (q) => blob(q, [[dx - w * 0.5, y + 24], [dx - w * 0.36, y], [dx - w * 0.12, y - 24], [dx + w * 0.14, y - 16], [dx + w * 0.34, y + 2], [dx + w * 0.5, y + 24], [dx, y + 28]]), '#f7efe0', sh(0, y + 34, 0, y - 10, '#b9d3ee', 0.8));
    }
  });
  layer(ctx, cam, 0.85, (c) => c.drawImage(haeuser(), -90, -56, 2100, 760));
  layer(ctx, cam, 1, (c) => {
    c.drawImage(pflaster(), -100, 664);
    // Bordstein und Fugen
    form(c, [[-100, 660], [2020, 660], [2020, 682], [-100, 682]], '#fff0cc', sh(0, 690, 0, 668, '#a9764c', 0.75));
    c.save();
    c.strokeStyle = rgba('#a9764c', 0.42);
    c.lineWidth = 3;
    for (const y of [716, 772, 850, 960]) {
      c.beginPath();
      c.moveTo(-100, y);
      c.lineTo(2020, y);
      c.stroke();
    }
    for (let i = -12; i < 14; i++) {
      c.beginPath();
      c.moveTo(980 + i * 130, 682);
      c.lineTo(980 + i * 235, 1120);
      c.stroke();
    }
    c.restore();
    if (!ohne.streif) form(c, STREIF, '#6c5a8a', sh(180, 0, 520, 0, '#9a83a4', 0.5));
    if (!ohne.hund) hund(c, ...HUND, t);
    // Laternenmast, oben aus dem Bild
    form(c, [[1378, -80], [1414, -80], [1418, 838], [1374, 838]], '#3a3f78', sh(1422, 0, 1396, 0, '#a9b6ee', 0.85), sh(1370, 0, 1392, 0, '#191d4c', 0.8));
    form(c, (q) => q.roundRect(1352, 752, 88, 92, 10), '#3a3f78', sh(1444, 760, 1400, 780, '#a9b6ee', 0.85), sh(1346, 840, 1384, 800, '#191d4c', 0.85));
    form(c, (q) => q.roundRect(1336, 832, 120, 28, 8), '#2c3168', sh(1460, 832, 1390, 840, '#8f9de0', 0.85));
  });
  if (!ohne.haus) layer(ctx, cam, 1.15, (c) => eckhaus(c));
}
export function eckhaus(c) {
  form(c, ECKHAUS, '#584a80', sh(1716, 0, 1800, 0, '#8d7aa8', 0.7), sh(1990, 900, 1830, 600, '#2c2654', 0.8));
  form(c, [[1716, 800], [1980, 1036], [1980, 1140], [1716, 862]], '#453a70');
}

// ════ H.04 / H.05 · das Bett von oben ════
const BETT = { x: 900, y: 590, rot: -0.17, w: 1210, h: 660 };
const zimmerboden = () => memo('boden von oben', () => plate(W + 300, H + 300, (x, y) => 0.14 + 0.5 * Math.exp(-(((x - 1250) / 620) ** 2) - (((y - 100) / 900) ** 2)),
  [[0, '#07081f'], [0.3, '#16153e'], [0.7, '#33285c'], [1, '#584070']], { grain: 0.3, seed: 61 }));

/** Der Lichtstreif auf Boden und Bett: Mitte und halbe Breite in Höhe y */
export function streifKanten(y) {
  const v = (y + 60) / 1200;
  return [mix(1306, 760, v) - mix(16, 104, v), mix(1306, 760, v) + mix(16, 104, v)];
}

/** Umriss, der vom Lichtstreif (0) über das Bett hinausläuft, bis er das ganze Bild bedeckt (1). Unregelmäßig, wie Wasser, das in Erde versickert, nur umgekehrt. */
export function ausbreitung(u, count = 72) {
  const p = memo('ausbreitung', () => {
    const r = prng(9);
    return Array.from({ length: 24 }, () => r() * 6.28);
  });
  const streif = [];
  const n = count / 2;
  for (let i = 0; i < n; i++) streif.push([streifKanten(mix(-60, 1140, i / (n - 1)))[1], mix(-60, 1140, i / (n - 1))]);
  for (let i = 0; i < n; i++) streif.push([streifKanten(mix(1140, -60, i / (n - 1)))[0], mix(1140, -60, i / (n - 1))]);
  return streif.map(([x, y], i) => {
    const rechts = i < n ? 1 : -1;
    const wackel = 0.5 + 0.5 * Math.sin(y * 0.011 + p[3] * rechts) * Math.sin(y * 0.0043 + p[5]);
    const fein = 0.5 + 0.5 * Math.sin(y * 0.037 + p[7] + rechts);
    const v = s2(lin(0.26 * wackel, 0.62 + 0.3 * wackel, u));
    const weit = rechts > 0 ? W + 160 - x : x + 160;
    return [x + rechts * (weit * v + 46 * fein * Math.sin(Math.PI * clamp(u * 1.2))), y];
  });
}

/** Trockenerde von oben, bernsteinfarben: Schollen mit Rissen. Eine Fläche, W + 80 × H + 80 */
export const trockenerde = () => memo('trockenerde', () => {
  const zelle = 148;
  const r = prng(1234);
  const [nx, ny] = [Math.ceil((W + 80) / zelle) + 3, Math.ceil((H + 80) / zelle) + 3];
  const punkte = Array.from({ length: nx * ny }, (_, i) => [((i % nx) - 1 + 0.12 + 0.76 * r()) * zelle, (Math.floor(i / nx) - 1 + 0.12 + 0.76 * r()) * zelle, r()]);
  const mischung = [[74, 38, 30], [150, 88, 48], [206, 138, 72], [250, 204, 132]];
  const farbe = (v) => {
    const k = clamp(v) * 2.999;
    const i = Math.floor(k);
    return [0, 1, 2].map((a) => mix(mischung[i][a], mischung[i + 1][a], k - i));
  };
  return pixels('trockenerde', W + 80, H + 80, (x, y, n) => {
    const wx = x + 13 * Math.sin(y * 0.034) + 6 * Math.sin(y * 0.11 + x * 0.02);
    const wy = y + 13 * Math.sin(x * 0.031 + 1) + 6 * Math.sin(x * 0.097);
    const [cx, cy] = [Math.floor(wx / zelle) + 1, Math.floor(wy / zelle) + 1];
    let [d1, d2, a, b] = [1e9, 1e9, null, null];
    for (let j = cy - 1; j <= cy + 1; j++) {
      for (let i = cx - 1; i <= cx + 1; i++) {
        const q = punkte[j * nx + i];
        if (!q) continue;
        const d = Math.hypot(wx - q[0], wy - q[1]);
        if (d < d1) [d2, b, d1, a] = [d1, a, d, q];
        else if (d < d2) [d2, b] = [d, q];
      }
    }
    const rand = d2 - d1; // 0 am Riss
    const [ux, uy] = [(b[0] - a[0]), (b[1] - a[1])];
    const l = Math.hypot(ux, uy) || 1;
    const schraeg = (ux * -0.5 + uy * -0.86) / l; // Kante zeigt nach oben: hell
    const kante = Math.max(0, 1 - rand / 46);
    const licht = 0.56 + (a[2] - 0.5) * 0.18 + 0.34 * kante * schraeg - 0.12 * (y / H) + n * 0.3 * (0.4 + kante);
    if (rand < 9 + 5 * a[2]) return [58, 28, 28, 1];
    return [...farbe(licht), 1];
  });
});

const VENTILATOR = { x: 1560, y: 236 };
const fluegel = () => soft('ventilator', 1400, 1400, (c) => {
  c.translate(700, 700);
  for (let i = 0; i < 4; i++) {
    c.save();
    c.rotate((i * Math.PI) / 2);
    form(c, [[60, -13], [210, -13], [210, 13], [60, 13]], '#0c0b2c');
    form(c, (q) => blob(q, [[178, -44], [260, -84], [430, -96], [600, -84], [642, -40], [634, 40], [560, 66], [380, 60], [230, 48], [180, 30]], { k: 0.6 }), '#100f36', sh(300, -110, 320, 10, '#5b539a', 0.85), sh(660, 0, 520, 0, '#3b3576', 0.6));
    c.restore();
  }
  form(c, circlePts(0, 0, 92, 60), '#0c0b2c', orb(-26, -36, 100, '#5b539a', 0.8));
  form(c, circlePts(0, 0, 40, 40), '#262058');
}, 7);

/** Mensch von oben auf dem Rücken, im Bett-System: Kopf links, Füße rechts. Eine Hand hält das nasse Tuch auf der Stirn. */
function wach(c, t, { warm }) {
  const [haut, hautHell, hautDunkel] = ['#96634e', mixHex('#c2a0b4', '#ffd2a0', Math.round(warm * 8) / 8), '#4a2d3e'];
  const atem = 3 * Math.sin(t * 1.6);
  const dreh = 0.1 * Math.sin(t * 0.8 + 0.5); // der Kopf rollt hin und her: kein Schlaf
  const lichtOben = (x, y, x2, y2, a = 0.8) => sh(x, y, x2, y2, hautHell, a);
  const wipp = 7 * Math.sin(t * 2.3) * s2(lin(13.6, 14.4, t));
  // Schatten des Körpers auf dem Laken
  form(c, (q) => blob(q, [[-420, -40], [-300, -130], [-100, -118], [160, -96], [470, -110], [520, -20], [500, 120], [160, 110], [-120, 140], [-320, 130]]), null, orb(-250, 40, 300, '#28225c', 0.55), orb(120, 40, 330, '#28225c', 0.5));
  // Beine: eins gestreckt, eins angewinkelt nach außen
  form(c, limb([[30, 34], [250, 62], [470, 58 + wipp * 0.4]], [52, 38, 24]), haut, lichtOben(200, 10, 210, 60), sh(240, 110, 240, 66, hautDunkel, 0.85));
  form(c, (q) => blob(q, [[462, 40], [500, 20 + wipp], [536, 22 + wipp], [540, 52 + wipp], [506, 80], [466, 82]]), haut, lichtOben(500, 14, 505, 50), sh(500, 90, 500, 56, hautDunkel, 0.8));
  form(c, limb([[60, -40], [222, -122], [404, -58]], [44, 39, 25]), haut, lichtOben(210, -180, 214, -112), sh(230, -70, 226, -112, hautDunkel, 0.85));
  form(c, (q) => blob(q, [[394, -80], [430, -92], [468, -84], [474, -54], [436, -36], [400, -36]]), haut, lichtOben(440, -100, 440, -60), sh(440, -30, 440, -58, hautDunkel, 0.8));
  // kurze Hose
  form(c, (q) => blob(q, [[-34, -78], [40, -98], [128, -142], [168, -120], [170, -62], [92, -4], [156, 14], [172, 92], [140, 112], [30, 92], [-34, 76]]), '#39346f', sh(60, -130, 66, -40, '#7a72b4', 0.75), sh(60, 120, 66, 40, '#17143e', 0.85));
  // Oberarme, unter den Trägern des Hemds
  const hx = -452 + 4 * Math.sin(t * 0.8 + 0.5);
  form(c, limb([[-250, -66], [-322, -198], [hx + 14, -118]], [36, 28, 20]), haut, lichtOben(-316, -236, -320, -186), sh(-270, -120, -310, -168, hautDunkel, 0.7));
  form(c, limb([[-250, 62], [-190, 172]], [36, 28]), haut, lichtOben(-190, 96, -200, 150), sh(-180, 210, -186, 170, hautDunkel, 0.85));
  // Rumpf im hellen Unterhemd
  form(c, (q) => blob(q, [[-20, -76 - atem], [-20, 76 + atem], [-150, 90 + atem], [-262, 98], [-296, 70], [-300, -70], [-262, -98], [-150, -90 - atem]]), '#8f88b8', sh(-150, -110, -146, -20, mixHex('#cfd4f4', '#ffe6bd', warm), 0.85), sh(-150, 120, -150, 30, '#3a3470', 0.85));
  // Unterarm und Hand auf dem Bauch
  form(c, limb([[-190, 172], [-86, 60 + atem]], [28, 20]), haut, lichtOben(-150, 90, -140, 130), sh(-150, 200, -160, 160, hautDunkel, 0.8));
  form(c, (q) => blob(q, [[-104, 62], [-90, 34], [-62, 10], [-44, 14], [-50, 40], [-70, 66]]), haut, lichtOben(-80, 4, -74, 40));
  // Hals und Kopf
  form(c, limb([[-280, 0], [-342, 0]], [40, 36]), haut, sh(-300, 46, -300, 10, hautDunkel, 0.8));
  c.save();
  c.translate(-410, 0);
  c.rotate(dreh);
  c.scale(1.12, 1.12);
  form(c, (q) => blob(q, [[-96, -6], [-86, -56], [-40, -82], [14, -70], [30, -30], [30, 34], [12, 72], [-42, 84], [-86, 58]]), '#1b1536', sh(-50, -100, -44, -40, mixHex('#5a5fa0', '#b0683c', warm), 0.7));
  form(c, (q) => blob(q, [[-58, 0], [-46, -44], [0, -60], [44, -46], [76, -14], [76, 14], [44, 46], [0, 60], [-46, 44]]), haut, lichtOben(16, -72, 22, -4, 0.9), sh(16, 76, 16, 24, hautDunkel, 0.7));
  // das nasse Tuch: ein schmaler gefalteter Streifen quer über die Stirn, seine Enden hängen über die Schläfen aufs Kissen
  const druck = 2.4 * Math.sin(t * 1.9);
  form(c, (q) => blob(q, [[-50, -88], [-26, -94], [-10, -80], [-6, -40], [2, 0], [-4, 44], [-14, 82], [-34, 100], [-58, 90], [-48, 46], [-42, 0], [-50, -44]]), rgba('#17143e', 0.5));
  form(c, (q) => blob(q, [[-54, -92 + druck], [-32, -100 + druck], [-14, -84], [-10, -42], [-3, 0], [-8, 42], [-18, 78], [-40, 96], [-62, 86], [-52, 44], [-46, 0], [-55, -46]]), '#b9c3ea',
    sh(-34, -112, -30, -10, mixHex('#eef2ff', '#ffe9c4', warm), 0.9), sh(-30, 110, -30, 20, '#5d66a6', 0.85));
  c.strokeStyle = rgba('#5d66a6', 0.75);
  c.lineWidth = 3;
  for (const d of [0, 14]) {
    c.beginPath();
    c.moveTo(-42 + d, -80);
    c.quadraticCurveTo(-32 + d * 0.8, 0, -48 + d, 76);
    c.stroke();
  }
  c.restore();
  // Der andere Arm: Hand auf dem Tuch
  form(c, limb([[hx + 14, -118], [hx + 2, -88], [hx, -62]], [20, 24, 17]), haut, lichtOben(hx - 26, -110, hx + 4, -90), sh(hx + 32, -60, hx + 8, -72, hautDunkel, 0.6));
  c.strokeStyle = rgba(hautDunkel, 0.75);
  c.lineWidth = 3.4;
  c.lineCap = 'round';
  for (const d of [-9, 0, 9]) {
    c.beginPath();
    c.moveTo(hx + d, -82);
    c.lineTo(hx + d * 1.1, -54);
    c.stroke();
  }
}

/** Das Zimmer von oben. warm 0..1 = der Mondstreif wird vom kühlen Blau zu Bernstein, erde 0..1 = er läuft als Trockenerde über alles hinweg */
export function bettVonOben(ctx, t, cam, { warm, erde }) {
  const mond = mixHex('#a9bcff', '#ffb35c', Math.round(warm * 16) / 16);
  const mondHell = mixHex('#dfe6ff', '#ffe2a6', Math.round(warm * 16) / 16);
  layer(ctx, cam, 0.9, (c) => {
    c.drawImage(zimmerboden(), -150, -150);
    c.save();
    c.strokeStyle = rgba('#05061a', 0.55);
    c.lineWidth = 3;
    for (let i = 0; i < 19; i++) {
      c.beginPath();
      c.moveTo(-100, -60 + i * 72);
      c.lineTo(2020, -60 + i * 72);
      c.stroke();
      c.beginPath();
      c.moveTo((i * 517) % 1900, -60 + i * 72);
      c.lineTo((i * 517) % 1900, 12 + i * 72);
      c.stroke();
    }
    c.restore();
    c.save(); // Schatten des Betts
    c.translate(BETT.x, BETT.y);
    c.rotate(BETT.rot);
    form(c, (q) => q.roundRect(-BETT.w / 2 - 14, -BETT.h / 2 + 44, BETT.w + 50, BETT.h + 14, 26), rgba('#04051a', 0.6));
    c.restore();
    const boden = [[streifKanten(-60)[0], -60], [streifKanten(-60)[1], -60], [streifKanten(1140)[1], 1140], [streifKanten(1140)[0], 1140]];
    c.save();
    c.globalAlpha *= 0.62;
    form(c, boden, mond);
    c.restore();
  });
  // der zugezogene Vorhang am oberen Bildrand, durch die Lücke fällt der Streif
  layer(ctx, cam, 1.08, (c) => {
    vorhang(c, -120, -70, 2160, 176, { wo: (1304 + 120) / 2160, spalt: 30, glut: 0.42, t, farbe: '#252058', licht: mixHex('#5a6cc0', '#c9742c', Math.round(warm * 8) / 8), falten: 30, hell: [mondHell, mond, mond] });
    form(c, [[-120, -80], [2040, -80], [2040, -20], [-120, -20]], null, sh(0, -80, 0, 20, '#07081f', 0.8));
    halo(c, 1310, -10, 330, mond, 0.75);
  });
  layer(ctx, cam, 1, (c) => {
    c.translate(BETT.x, BETT.y);
    c.rotate(BETT.rot);
    const [w, h] = [BETT.w / 2, BETT.h / 2];
    form(c, (q) => q.roundRect(-w - 44, -h - 8, 52, BETT.h + 16, 16), '#2a2050', sh(-w, -h - 10, -w - 30, h, '#5d4c8c', 0.7)); // Kopfteil
    form(c, (q) => q.roundRect(-w, -h, BETT.w, BETT.h, 24), '#4f4887', sh(w * 0.4, -h - 30, -w * 0.2, h * 0.7, '#7f77b6', 0.75), sh(-w * 0.2, h + 20, 0, 60, '#26205a', 0.8));
    // Falten im Laken, strahlen vom Körper weg
    c.save();
    c.strokeStyle = rgba('#26205a', 0.5);
    c.lineCap = 'round';
    for (const [x0, y0, x1, y1, b] of [[-180, -150, -260, -290, 7], [-20, -150, 20, -300, 6], [120, 150, 200, 300, 8], [-160, 190, -240, 310, 7], [330, -150, 440, -290, 6], [380, 130, 520, 260, 6]]) {
      c.lineWidth = b;
      c.beginPath();
      c.moveTo(x0, y0);
      c.quadraticCurveTo((x0 + x1) / 2 + 18, (y0 + y1) / 2, x1, y1);
      c.stroke();
    }
    c.restore();
    // Kissen
    form(c, (q) => blob(q, [[-586, -150], [-480, -168], [-336, -152], [-318, 0], [-336, 156], [-480, 172], [-586, 150], [-600, 0]], { k: 0.45 }), '#8d86ba', sh(-450, -190, -440, 20, '#bdb8dc', 0.8), sh(-450, 190, -450, 40, '#3a3470', 0.8));
    // weggestrampelte Decke am Fußende
    form(c, (q) => blob(q, [[430, -300], [560, -318], [606, -200], [600, 40], [610, 250], [560, 322], [470, 300], [500, 190], [452, 110], [512, 10], [470, -90], [520, -190]]), '#6a4d86', sh(500, -320, 520, -60, '#a583b4', 0.75), sh(560, 340, 540, 120, '#2c2056', 0.85));
    for (const [y0, y1] of [[-230, -150], [-60, 20], [120, 210]]) form(c, limb([[520, y0], [560, (y0 + y1) / 2 - 12], [604, y1]], [5, 13, 5]), '#8a69a0', sh(0, y1 + 20, 0, y0, '#2c2056', 0.6));
    // Der Streif liegt auf Laken und Körper. Erst das Laken, dann der Mensch, dann noch einmal heller auf ihm.
    const band = (versatz) => {
      const punkte = [];
      const zurueck = ([x, y]) => {
        const [dx, dy] = [x - BETT.x, y - BETT.y];
        return [dx * Math.cos(-BETT.rot) - dy * Math.sin(-BETT.rot), dx * Math.sin(-BETT.rot) + dy * Math.cos(-BETT.rot)];
      };
      for (const y of [-60, 1140]) punkte.push(zurueck([streifKanten(y)[0] + versatz, y]), zurueck([streifKanten(y)[1] + versatz, y]));
      return [punkte[0], punkte[1], punkte[3], punkte[2]];
    };
    innerhalb(c, (q) => q.roundRect(-w, -h, BETT.w, BETT.h, 24), (q) => {
      q.save();
      q.globalAlpha *= 0.86;
      form(q, band(26), mond, orb(60, 0, 420, mondHell, 0.85));
      q.restore();
    });
    wach(c, t, { warm });
    c.save();
    c.globalAlpha *= 0.3;
    c.globalCompositeOperation = 'screen';
    innerhalb(c, (q) => q.roundRect(-w, -h, BETT.w, BETT.h, 24), (q) => form(q, band(40), mond));
    c.restore();
  });
  if (erde > 0) {
    const rand = ausbreitung(erde);
    halo(ctx, 940, 560, 900, P.amber, 0.4 * Math.sin(Math.PI * clamp(erde)));
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.12, erde);
    innerhalb(ctx, (q) => blob(q, rand, { k: 0.7 }), (q) => {
      q.drawImage(trockenerde(), -40, -40);
      const warmt = 1 - lin(0.3, 0.95, erde);
      if (warmt > 0) form(q, voll, rgba(P.amber, 0.55 * warmt));
    });
    ctx.restore();
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.12, erde) * (1 - lin(0.75, 0.95, erde));
    ctx.beginPath();
    blob(ctx, rand, { k: 0.7 });
    ctx.strokeStyle = P.g1;
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.restore();
  }
  // Der Ventilator zwischen uns und dem Bett: groß, unscharf, langsam. Er schiebt die Luft nur im Kreis.
  const weg = s2(lin(0.05, 0.7, erde));
  if (weg < 1) {
    layer(ctx, cam, 1.7, (c) => {
      c.translate(VENTILATOR.x + 900 * weg, VENTILATOR.y - 620 * weg);
      c.rotate(t * 1.05);
      c.drawImage(fluegel(), -700, -700, 1400, 1400);
    });
  }
}

// ════ H.06 · das Land als langer Fries, im Schnitt ════
// Weltkoordinaten in px: x läuft von 0 bis 4900, die Kamera zeigt immer 1920 davon. Der Boden ist aufgeschnitten, damit man in den Brunnen sieht.
export const BRUNNEN = 1700;
const TAL = [2130, 3010];
export const PEGEL = 712; // so hoch steht das Wasser: genau an den Fensterbänken
const BODEN = [[-300, 716], [300, 708], [900, 712], [1300, 700], [1500, 690], [1900, 690], [2060, 706], [2170, 800], [2300, 842], [2800, 846], [2960, 800], [3080, 706], [3240, 640], [3480, 566], [3800, 520], [4120, 506], [4440, 524], [4760, 590], [5200, 720]];
const bodenlinie = memo('fries boden', () => spline(BODEN, 220));
/** Höhe des Bodens an der Stelle x */
export function grund(x) {
  let k = 1;
  while (k < bodenlinie.length - 1 && bodenlinie[k][0] < x) k++;
  const [a, b] = [bodenlinie[k - 1], bodenlinie[k]];
  return mix(a[1], b[1], clamp((x - a[0]) / (b[0] - a[0])));
}
const friesHimmel = () => memo('fries himmel', () => plate(W + 200, 900, (x, y) => {
  const d = Math.hypot((x - 100 - 1330) / 1100, (y - 100 - 560) / 520);
  return clamp(0.06 + 0.34 * (y / 760) ** 1.6 + 0.62 * Math.exp(-((d * 1.25) ** 1.8)));
}, [[0, '#0b0e30'], [0.28, '#2a2154'], [0.52, '#7a4152'], [0.76, '#d5853f'], [1, '#f8cd7a']], { grain: 0.24, seed: 71 }));
export const SONNE = { x: 1330, y: 470, r: 158 };

/** Hügelzug aus gewebten Bahnen: jede Bahn ein Streifen, der der Kuppe folgt */
function webhuegel(c, punkte, farben, unten, licht) {
  const kamm = spline(punkte, 60);
  form(c, [...kamm, [kamm.at(-1)[0], unten], [kamm[0][0], unten]], farben[0], sh(0, Math.min(...kamm.map(([, y]) => y)) - 10, 0, Math.min(...kamm.map(([, y]) => y)) + 190, licht, 0.55));
  c.save();
  c.beginPath();
  [...kamm, [kamm.at(-1)[0], unten], [kamm[0][0], unten]].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.clip();
  for (let k = 1; k < 9; k++) {
    c.strokeStyle = rgba(farben[1], 0.55 - k * 0.04);
    c.lineWidth = 7 + k * 1.6;
    c.setLineDash(k % 2 ? [] : [26, 14]);
    c.beginPath();
    kamm.forEach(([x, y], i) => (i ? c.lineTo(x, y + k * (22 + k * 5)) : c.moveTo(x, y + k * (22 + k * 5))));
    c.stroke();
  }
  c.setLineDash([]);
  c.restore();
}

const FERNE_KUPPEN = [[-200, 700], [160, 610], [520, 560], [900, 600], [1300, 640], [1700, 590], [2100, 620], [2600, 650]];
const MITTE_KUPPEN = [[-200, 720], [300, 660], [800, 690], [1300, 640], [1800, 650], [2300, 580], [2800, 470], [3300, 420], [3800, 470], [4300, 580]];

/** Eine Ähre auf ihrem Halm. knick 0..1 = sie bricht in halber Höhe und fällt nach rechts vorn */
function aehre(c, x, y, hoch, knick, wind, farbe, dick) {
  const [halm, hell, dunkel] = farbe;
  const [kx, ky] = [x + wind * 0.35, y - hoch * 0.5];
  const winkel = mix(0.05 + wind * 0.006, 2.35, knick);
  const l = hoch * 0.44;
  const [sx, sy] = [kx + Math.sin(winkel) * l, ky - Math.cos(winkel) * l];
  c.strokeStyle = halm;
  c.lineWidth = dick;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.beginPath();
  c.moveTo(x, y);
  c.quadraticCurveTo(x, y - hoch * 0.3, kx, ky);
  c.quadraticCurveTo(kx + Math.sin(winkel * 0.4) * l * 0.55, ky - Math.cos(winkel * 0.4) * l * 0.55 * (1 - 0.5 * knick), sx, sy);
  c.stroke();
  // Körner paarweise am Ende, sie hängen mit
  const a = winkel + 0.22 + 0.16 * Math.sin(x * 0.7) + 0.35 * knick;
  const [ax, ay] = [Math.sin(a), -Math.cos(a)];
  for (let i = 0; i < 7; i++) {
    const d = i * hoch * 0.046;
    const g = hoch * (0.031 - Math.abs(i - 2) * 0.0036);
    for (const s of [-1, 1]) {
      const [px, py] = [sx + ax * d + s * -ay * g * 0.8, sy + ay * d + s * ax * g * 0.8];
      c.fillStyle = s > 0 ? hell : dunkel;
      c.beginPath();
      c.ellipse(px, py, g * 1.4, g * 0.66, a - Math.PI / 2 + s * 0.42, 0, 2 * Math.PI);
      c.fill();
    }
  }
  c.strokeStyle = hell; // Grannen
  c.lineWidth = dick * 0.28;
  c.beginPath();
  for (const s of [-0.2, 0, 0.2]) {
    c.moveTo(sx + ax * hoch * 0.24, sy + ay * hoch * 0.24);
    c.lineTo(sx + ax * hoch * 0.26 + Math.sin(a + s) * hoch * 0.13, sy + ay * hoch * 0.26 - Math.cos(a + s) * hoch * 0.13);
  }
  c.stroke();
}

/** Ein Haus im Tal, bis an die Fensterbank im Wasser: Giebelseite zu uns, rechts daneben die Dachfläche. x = Mitte, y = Boden */
function talhaus(c, x, y, w, h, dach, farbe) {
  const [grundton, hell, dunkel] = farbe;
  const [l, r, g] = [x - w / 2, x + w / 2, x - w * 0.06];
  form(c, [[l, y], [l, y - h], [g, y - h - dach], [r, y - h], [r, y]], grundton, sh(l, y - h, l + w * 0.75, y - h * 0.4, hell, 0.75), sh(0, y - 40, 0, y - h * 0.7, dunkel, 0.6));
  form(c, [[r + w * 0.12, y - h - dach - 86], [r + w * 0.22, y - h - dach - 86], [r + w * 0.22, y - h - dach + 30], [r + w * 0.12, y - h - dach + 30]], '#33224a', sh(r + w * 0.11, 0, r + w * 0.2, 0, '#c9743f', 0.8));
  form(c, [[r, y - h], [r + w * 0.42, y - h - 10], [r + w * 0.42, y], [r, y]], dunkel, sh(0, y - h - 20, 0, y - h + 90, '#15102e', 0.7)); // Schattenseite
  form(c, [[g - 8, y - h - dach - 22], [r + w * 0.38, y - h - dach - 30], [r + w * 0.5, y - h + 4], [r + 20, y - h + 14]], '#3b2748', sh(0, y - h - dach - 30, 0, y - h, '#7a4652', 0.7));
  form(c, [[l - 26, y - h + 16], [g - 8, y - h - dach - 22], [g + 8, y - h - dach - 22], [r + 24, y - h + 16], [r + 4, y - h + 20], [g, y - h - dach + 6], [l - 8, y - h + 22]], '#5a3550', sh(l - 20, y - h - dach * 0.4, g + 20, y - h - dach * 0.6, '#f0b070', 0.9));
  form(c, circlePts(g, y - h - dach * 0.28, 17, 30), '#1a1438', sh(g - 18, y - h - dach * 0.5, g + 8, y - h - dach * 0.2, '#b06a4a', 0.7));
  const n = 2;
  for (let i = 0; i < n; i++) {
    const fx = x + (i - (n - 1) / 2) * (w / n) * 0.96;
    form(c, [[fx - 31, PEGEL - 106], [fx + 31, PEGEL - 106], [fx + 31, PEGEL - 6], [fx - 31, PEGEL - 6]], '#1a1438', sh(fx - 34, PEGEL - 110, fx + 20, PEGEL - 20, '#7a4a52', 0.55));
    form(c, [[fx - 2.5, PEGEL - 106], [fx + 2.5, PEGEL - 106], [fx + 2.5, PEGEL - 6], [fx - 2.5, PEGEL - 6]], hell);
    form(c, [[fx - 42, PEGEL - 8], [fx + 42, PEGEL - 8], [fx + 42, PEGEL + 5], [fx - 42, PEGEL + 5]], hell); // die Fensterbank
  }
}

const LEUTE = ['indigo', 'slate', 'plum', 'petrol', 'indigo', 'moos', 'slate', 'plum', 'petrol'];
const KLEID = {
  indigo: LOOK.indigo, slate: LOOK.slate, plum: LOOK.plum,
  petrol: dress(['#1d4a5c', '#d9a868', '#0c2433'], 'brown', { hair: '#17101f' }),
  moos: dress(['#3d4a45', '#e0b070', '#1b2326'], 'tan', { hair: '#2a1a1c' }),
};
/** Wer im Zug geht: Welt-x bei t0, Größe, Aussehen, Bündel. Alle gehen nach rechts. */
export const zug = (t, t0) => LEUTE.map((name, i) => {
  const kind = i === 3 || i === 7;
  const h = kind ? 146 : 226 + ((i * 37) % 30);
  const weg = (t - t0) * 60; // px je Sekunde
  const x = 3270 + i * 166 + ((i * 53) % 34) + weg;
  return { name, x, h, ph: weg / (STRIDE * h) + i * 0.37, i, kind, hair: ['short', 'bob', 'bun', 'curl'][i % 4] };
});
/** Was sie auf dem Rücken tragen: ein weicher Sack, obenauf eine gerollte Decke mit zwei Riemen. In Einheiten der Figur (1000 = Körperhöhe) */
function buendel(c, i) {
  const [f, hell, dunkel, rolle] = [['#6a5684', '#ffd9a0', '#2c2350', '#b9825e'], ['#8a5f58', '#ffd9a0', '#3f2840', '#7d80ac'], ['#4f5c8e', '#ffd9a0', '#232a58', '#a86a58']][i % 3];
  const hoch = [0, 40, -24][(i * 2) % 3];
  form(c, (q) => blob(q, [[-70, -800], [-150, -806 - hoch], [-232, -760], [-262, -640], [-238, -548], [-150, -524], [-66, -548]]), f, sh(-275, -800, -130, -700, hell, 0.85), sh(-50, -520, -170, -660, dunkel, 0.85));
  form(c, (q) => q.roundRect(-266, -872 - hoch, 214, 92, 46), rolle, sh(-160, -880 - hoch, -156, -820 - hoch, hell, 0.85), sh(-160, -776 - hoch, -156, -830 - hoch, dunkel, 0.8));
  for (const x of [-214, -118]) form(c, (q) => q.roundRect(x, -876 - hoch, 18, 100, 8), dunkel);
  c.strokeStyle = dunkel;
  c.lineWidth = 16; // Riemen über die Schulter
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(-80, -806);
  c.quadraticCurveTo(10, -850, 44, -730);
  c.stroke();
}
export function wanderer(c, person, t, { h = person.h } = {}) {
  const y = grund(person.x) + 3;
  if (!person.kind) scaled(c, person.x, y - 2, h / 1000, (q) => buendel(q, person.i));
  personS(c, person.x, y, h, { t, ph: person.ph, amp: 0.86, look: KLEID[person.name], hair: person.hair, bow: person.kind ? 0 : 0.13, nod: person.kind ? 0.4 : -0.3, l: 1, r: 0.1, arms: person.kind ? 'down' : 'pull' });
}

/**
 * Der Fries. v = { x: linke Weltkante der Kamera, wuchs(x) 0..1, knick(x) 0..1, eimer 0..1 (1 = unten), schlag = Sekunden seit dem Aufschlag, pegel 0..1, t0, leute, dunst }
 */
export function fries(ctx, t, v) {
  const blick = v.x;
  ctx.drawImage(friesHimmel(), -100, -100);
  if (typeof v.sonne === 'function') v.sonne(ctx);
  else if (v.sonne !== false) {
    halo(ctx, SONNE.x, SONNE.y, 560, P.amber, 0.55);
    form(ctx, circlePts(SONNE.x, SONNE.y, SONNE.r, 90), P.g1, orb(SONNE.x, SONNE.y - 20, SONNE.r * 1.3, P.g0, 0.9));
  }
  const ebene = (tiefe, draw) => {
    ctx.save();
    ctx.translate(-blick * tiefe, 0);
    draw(ctx);
    ctx.restore();
  };
  ebene(0.12, (c) => webhuegel(c, FERNE_KUPPEN, ['#7c4757', '#a9624f'], 1100, '#e39a55'));
  ebene(0.5, (c) => {
    webhuegel(c, MITTE_KUPPEN, ['#472c55', '#7a4457'], 1100, '#c0704a');
    // Weit hinten geht derselbe Zug weiter: viele, klein wie Körner
    const kamm = memo('fries kamm', () => spline(MITTE_KUPPEN, 200));
    const reihe = memo('fries ferne reihe', () => { // in Grüppchen, mit Lücken
      const r = prng(44);
      let x = 1660;
      return Array.from({ length: 96 }, () => [(x += r() < 0.24 ? 34 + 40 * r() : 9 + 9 * r()), 13 + 11 * r() ** 1.4]);
    });
    for (const [i, [wo, g]] of reihe.entries()) {
      const x = wo + (t - v.t0) * 7;
      const k = kamm.findIndex(([px]) => px > x);
      if (k < 1) continue;
      const y = kamm[k][1] + 2;
      const wipp = Math.sin(t * 5 + i * 2.1);
      c.fillStyle = '#1c1536';
      c.beginPath();
      c.ellipse(x, y - g * 0.52, g * 0.17, g * 0.4, 0.06, 0, 7);
      c.ellipse(x - g * 0.22, y - g * 0.62, g * 0.2, g * 0.27, 0, 0, 7);
      c.fill();
      c.beginPath();
      c.arc(x + 1, y - g + wipp * 0.4, g * 0.13, 0, 7);
      c.fill();
    }
  });

  ebene(1, (c) => {
    const [von, bis] = [blick - 80, blick + W + 80];
    // Häuser im Tal, hinter dem Wasser
    talhaus(c, 2290, 850, 200, 286, 92, ['#7c5a72', '#eab27a', '#3a2a50']);
    talhaus(c, 2565, 850, 214, 262, 104, ['#8f6a68', '#f3c188', '#443050']);
    talhaus(c, 2840, 850, 168, 310, 84, ['#6b5480', '#dba078', '#33264e']);
    // hintere Ähren
    for (let i = 0; i < 46; i++) {
      const x = 20 + i * 27.5;
      if (x < von - 200 || x > bis) continue;
      const hoch = (300 + ((i * 47) % 60)) * v.wuchs(x);
      if (hoch > 4) aehre(c, x, grund(x) + 12, hoch, v.knick(x - 120), 6 * Math.sin(t * 1.3 + i * 0.5), ['#6e4240', '#a8673f', '#54303c'], 5);
    }
    // Boden im Schnitt
    const oben = bodenlinie.filter(([x]) => x > von - 60 && x < bis + 60);
    const schnitt = [...oben, [oben.at(-1)[0], 1200], [oben[0][0], 1200]];
    form(c, schnitt, '#33203c', sh(0, 1130, 0, 780, '#140f2a', 0.85));
    c.save();
    c.beginPath();
    schnitt.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.clip();
    for (const [k, farbe, dick] of [[34, '#5f3a44', 15], [92, '#472b46', 22], [172, '#573443', 13], [262, '#3f2844', 24]]) { // Erdschichten wie eingewebte Bahnen
      c.strokeStyle = farbe;
      c.lineWidth = dick;
      c.setLineDash(k === 92 ? [70, 16] : k === 172 ? [22, 18] : []);
      c.beginPath();
      oben.forEach(([x, y], i) => {
        const yy = y + k + 9 * Math.sin(x * 0.006 + k);
        if (i) c.lineTo(x, yy);
        else c.moveTo(x, yy);
      });
      c.stroke();
    }
    c.setLineDash([]);
    for (let i = 0; i < 26; i++) { // Trockenrisse laufen von oben in den Boden
      const x = 30 + i * 62 + ((i * 29) % 24);
      if (x > 1500 || x < von || x > bis) continue;
      const y = grund(x);
      const tief = 56 + ((i * 41) % 80);
      form(c, [[x - 8, y - 2], [x + 9, y - 2], [x + 5, y + tief * 0.45], [x + 9, y + tief], [x - 1, y + tief * 0.5]], '#120d26');
    }
    c.restore();
    // beleuchtete Kruste
    c.save();
    c.lineJoin = 'round';
    for (const [dick, farbe, dy] of [[16, '#a5633f', 6], [6, '#f0b468', 1]]) {
      c.strokeStyle = farbe;
      c.lineWidth = dick;
      c.beginPath();
      oben.forEach(([x, y], i) => (i ? c.lineTo(x, y + dy) : c.moveTo(x, y + dy)));
      c.stroke();
    }
    c.restore();
    brunnen(c, t, v);
    // vordere Ähren
    for (let i = 0; i < 40; i++) {
      const x = -10 + i * 33 + ((i * 17) % 23);
      if (x < von - 260 || x > bis) continue;
      const hoch = (330 + ((i * 61) % 150)) * v.wuchs(x);
      if (hoch > 4) aehre(c, x, grund(x) + 16, hoch, v.knick(x), 9 * Math.sin(t * 1.2 + i * 0.42), ['#d79a4a', '#ffdc8a', '#b8712f'], 7);
    }
    wasser(c, t, v.pegel);
    if (v.leute !== false && blick > 1500) for (const person of zug(t, v.t0)) if (person.x > von - 100 && person.x < bis + 100) wanderer(c, person, t);
  });
}

/** Der Brunnen im Schnitt: gemauerter Schacht, Winde, ein Eimer, der unten auf trockenen Stein schlägt */
function brunnen(c, t, { eimer, schlag }) {
  const x = BRUNNEN;
  const y = 692;
  const tief = 872;
  form(c, [[x - 96, y - 4], [x + 96, y - 4], [x + 96, tief + 26], [x - 96, tief + 26]], '#0d0a22', sh(0, y - 20, 0, y + 150, '#5a3a48', 0.55));
  const stein = (sx, sy, w, h, i) => form(c, (q) => q.roundRect(sx, sy, w, h, 6), ['#6a4f66', '#7a5a66', '#5c4560'][i % 3], sh(sx, sy, sx + w * 0.7, sy + h, '#b98a72', 0.5), sh(sx + w, sy + h, sx + w * 0.3, sy, '#2a1c3c', 0.6));
  for (let i = 0; i < 7; i++) for (const s of [-1, 1]) stein(s < 0 ? x - 128 : x + 96, y - 2 + i * 27, 32, 25, i + (s > 0 ? 1 : 0));
  // trockener Grund: Steine, kein Wasser
  for (const [dx, g, i] of [[-78, 26, 0], [-34, 32, 1], [14, 27, 2], [58, 30, 0]]) form(c, (q) => q.ellipse(x + dx + 6, tief + 18, g, g * 0.62, 0.1 * i, 0, 7), '#5c4560', sh(x + dx, tief - 6, x + dx + 8, tief + 22, '#c79a78', 0.75));
  // Ring über der Erde
  form(c, [[x - 138, y - 82], [x + 138, y - 82], [x + 130, y + 4], [x - 130, y + 4]], '#7a5a66', sh(x - 140, 0, x + 40, 0, '#eab27a', 0.75), sh(x + 140, 0, x - 10, 0, '#33224a', 0.85));
  c.strokeStyle = rgba('#33224a', 0.7);
  c.lineWidth = 4;
  for (const [dy, versatz] of [[-54, 0], [-26, 1]]) {
    c.beginPath();
    c.moveTo(x - 136, y + dy);
    c.lineTo(x + 136, y + dy);
    for (let i = -2; i <= 2; i++) {
      c.moveTo(x + i * 56 + versatz * 28, y + dy);
      c.lineTo(x + i * 56 + versatz * 28, y + dy + 28);
    }
    c.stroke();
  }
  form(c, [[x - 150, y - 96], [x + 150, y - 96], [x + 150, y - 78], [x - 150, y - 78]], '#a07a74', sh(0, y - 100, 0, y - 82, '#f3c188', 0.8));
  // Pfosten, Welle, Dach
  for (const s of [-1, 1]) form(c, [[x + s * 118 - 9, y - 290], [x + s * 118 + 9, y - 290], [x + s * 118 + 9, y - 92], [x + s * 118 - 9, y - 92]], '#4a3048', sh(x + s * 118 - 10, 0, x + s * 118 + 6, 0, '#e09a5a', 0.8));
  form(c, [[x - 176, y - 268], [x - 6, y - 372], [x + 6, y - 372], [x + 176, y - 268], [x + 160, y - 252], [x, y - 346], [x - 160, y - 252]], '#4a2f4a', sh(x - 180, y - 330, x + 10, y - 300, '#d98a4c', 0.85));
  const dreh = eimer * 9;
  form(c, [[x - 124, y - 198], [x + 124, y - 198], [x + 124, y - 176], [x - 124, y - 176]], '#6b4650', sh(0, y - 200, 0, y - 180, '#eab27a', 0.8));
  c.strokeStyle = '#d9a868';
  c.lineWidth = 7;
  c.beginPath();
  c.moveTo(x + 124, y - 187);
  c.lineTo(x + 146, y - 187);
  c.lineTo(x + 146 + 5 * Math.cos(dreh), y - 187 + 40 * Math.sin(dreh));
  c.stroke();
  for (let i = 0; i < 6; i++) form(c, [[x - 26 + i * 9, y - 202], [x - 20 + i * 9, y - 202], [x - 20 + i * 9, y - 172], [x - 26 + i * 9, y - 172]], '#d9a868');
  // Seil und Eimer
  const sprung = schlag > 0 ? 26 * Math.abs(Math.sin(schlag * 9)) * Math.exp(-schlag * 5) : 0;
  const ey = mix(y - 120, tief - 2, eimer) - sprung;
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(x + 2, y - 174);
  c.quadraticCurveTo(x + 2 + (schlag > 0 ? 16 * Math.exp(-schlag * 2) * Math.sin(schlag * 14) : 0), (y + ey) / 2 - 90, x, ey - 74);
  c.stroke();
  c.save();
  c.translate(x, ey);
  c.rotate(schlag > 0 ? 0.34 * (1 - Math.exp(-schlag * 6)) : 0.04 * Math.sin(t * 5));
  c.lineWidth = 5;
  c.beginPath();
  c.arc(0, -50, 34, Math.PI, 0);
  c.stroke();
  form(c, [[-38, -52], [38, -52], [28, 4], [-28, 4]], '#8a5c4a', sh(-38, 0, 12, 0, '#ffd293', 0.85), sh(38, 0, 0, 0, '#3a2440', 0.85));
  form(c, (q) => q.ellipse(0, -52, 38, 8, 0, 0, 7), '#2a1a34');
  c.restore();
  if (schlag > 0 && schlag < 1.6) { // Staub statt Wasser
    for (let i = 0; i < 9; i++) {
      const s = i - 4;
      const auf = 1 - Math.exp(-schlag * 5);
      halo(c, x + s * 24 * auf * 1.05, tief - 12 - (34 - Math.abs(s) * 5) * auf, 20 + 34 * auf, '#d9a068', 0.7 * (1 - lin(0.35, 1.6, schlag)), { op: 'source-over', grain: 0.9 });
    }
  }
}

/** Braunes Hochwasser im Tal, vorn vor den Häusern */
function wasser(c, t, u) {
  if (u <= 0) return;
  const y = mix(858, PEGEL, u);
  const kamm = [];
  for (let x = TAL[0] - 60; x <= TAL[1] + 90; x += 24) kamm.push([x, y + 4.5 * Math.sin(x * 0.021 - t * 1.7) + 2.5 * Math.sin(x * 0.047 + t * 1.1)]);
  const rand = bodenlinie.filter(([x]) => x > TAL[0] - 70 && x < TAL[1] + 100);
  c.save(); // nur im Becken: oberhalb der Bodenlinie
  c.beginPath();
  [...rand.map(([x, gy]) => [x, gy + 40]), [TAL[1] + 100, 300], [TAL[0] - 70, 300]].forEach(([x, gy], i) => (i ? c.lineTo(x, gy) : c.moveTo(x, gy)));
  c.clip();
  form(c, [...kamm, [TAL[1] + 90, 1100], [TAL[0] - 60, 1100]], '#64402f', sh(0, y - 6, 0, y + 70, '#a06a42', 0.7), sh(0, 930, 0, y + 40, '#2f1d30', 0.85));
  c.strokeStyle = '#f0bd78';
  c.lineWidth = 5;
  c.beginPath();
  kamm.forEach(([x, ky], i) => (i ? c.lineTo(x, ky) : c.moveTo(x, ky)));
  c.stroke();
  c.lineCap = 'round';
  for (let i = 0; i < 17; i++) { // Lichtfäden treiben
    const x = TAL[0] + ((i * 151 + t * 26) % (TAL[1] - TAL[0]));
    const yy = y + 22 + ((i * 37) % 84);
    c.strokeStyle = rgba('#e0a262', 0.5 - ((i * 37) % 84) / 240);
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(x - 26, yy);
    c.quadraticCurveTo(x, yy - 4 + 4 * Math.sin(t * 2 + i), x + 26 + (i % 4) * 9, yy);
    c.stroke();
  }
  c.restore();
  // Ein Gartenzaun schaut noch heraus und ein Baum
  for (let i = 0; i < 8; i++) {
    const x = 2422 + i * 20;
    const kopf = PEGEL - 22 - 3 * (i % 2);
    if (y > kopf + 6) form(c, [[x, kopf], [x + 5, kopf - 9], [x + 10, kopf], [x + 10, y + 3], [x, y + 3]], '#d8b48a', sh(x + 11, 0, x, 0, '#5a3c50', 0.8));
  }
}

// ════ H.07 bis H.09 · der runde Tisch mit der Weltkarte als Tischdecke ════
// Der Nordpol liegt in der Mitte, Afrika uns am nächsten. So ist der Äquator ein Ring.
const RAND = 152; // Grad vom Pol bis zur Tischkante
export const AEQUATOR = 90 / RAND;
/** lon, lat → Stelle auf dem Tisch, 1 = Tischradius, y zeigt zu uns */
export const aufTisch = (lon, lat) => {
  const r = (90 - lat) / RAND;
  const w = ((lon - 18) * Math.PI) / 180;
  return [r * Math.sin(w), r * Math.cos(w)];
};
const TISCH = 760; // Radius der gemalten Decke in px
const decke = () => art('tischdecke', 2 * TISCH + 20, 2 * TISCH + 20, (c) => {
  c.translate(TISCH + 10, TISCH + 10);
  form(c, circlePts(0, 0, TISCH, 200), '#1b2670', orb(0, -120, 960, '#3f5ac6', 0.85), sh(0, TISCH, 0, TISCH * 0.45, '#0e154a', 0.55));
  c.strokeStyle = rgba('#5a70c8', 0.28); // Breiten- und Längenkreise als Webmuster
  c.lineWidth = 2;
  for (let lat = 60; lat >= -30; lat -= 30) {
    if (lat === 0) continue;
    c.beginPath();
    c.arc(0, 0, ((90 - lat) / RAND) * TISCH, 0, 7);
    c.stroke();
  }
  c.setLineDash([3, 9]);
  for (let i = 0; i < 12; i++) {
    c.beginPath();
    c.moveTo(0.1 * TISCH * Math.cos((i * Math.PI) / 6), 0.1 * TISCH * Math.sin((i * Math.PI) / 6));
    c.lineTo(0.95 * TISCH * Math.cos((i * Math.PI) / 6), 0.95 * TISCH * Math.sin((i * Math.PI) / 6));
    c.stroke();
  }
  c.setLineDash([]);
  // Borte
  c.strokeStyle = rgba('#8fa4ee', 0.5);
  c.lineWidth = 3;
  for (const r of [0.955, 0.985]) {
    c.beginPath();
    c.arc(0, 0, r * TISCH, 0, 7);
    c.stroke();
  }
  for (let i = 0; i < 180; i++) {
    const w = (i / 180) * 2 * Math.PI;
    form(c, circlePts(0.97 * TISCH * Math.cos(w), 0.97 * TISCH * Math.sin(w), 4.4, 10), i % 2 ? '#8fa4ee' : '#4458b0');
  }
}, 1);
/** Alle Landpunkte auf dem Tisch */
export const landpunkte = () => memo('tisch punkte', () => worldDots().filter(({ lat }) => lat > -57).map(({ lon, lat }) => aufTisch(lon, lat)));
const lichter = () => art('tisch lichter', 2 * TISCH + 20, 2 * TISCH + 20, (c) => {
  c.translate(TISCH + 10, TISCH + 10);
  landpunkte().forEach(([x, y], i) => {
    const r = Math.hypot(x, y);
    form(c, circlePts(x * TISCH, y * TISCH, 3.1 + 2.7 * r, 12), mixHex('#a9c2ff', '#e8edff', ((i * 37) % 10) / 10));
  });
}, 1);
const raum = () => memo('tisch raum', () => plate(W + 200, H + 200, (x, y) => {
  const d = Math.hypot((x - 1060) / 1200, (y - 560) / 700);
  return 0.12 + 0.5 * Math.exp(-((d * 1.15) ** 2));
}, [[0, '#080d30'], [0.35, '#151e5c'], [1, '#3f52b4']], { grain: 0.24, seed: 81 }));

/** Die zwei Stellen, an denen es heute schon so heiß ist: der Rand der Sahara, im Westen und im Osten */
export const HEISS = [[-4, 17], [33, 15.5]];

/** Der Brand: von zwei Glutpunkten am Rand der Sahara aus läuft er in beide Richtungen um den Äquator. phi in rad (0 … π + 0.7), glut 0..1 */
function brandring(c, t, phi, glut) {
  if (phi <= 0.02) return;
  const laerm = memo('brand laerm', () => {
    const r = prng(303);
    return Array.from({ length: 12 }, () => r() * 6.28);
  });
  c.save();
  c.globalAlpha *= lin(0.02, 0.4, phi);
  const mitte = Math.PI / 2; // Afrika, unten
  const n = 220;
  const breite = (w) => s2(clamp((phi - Math.abs(w)) / 0.62));
  const zack = (w, k) => 0.5 + 0.28 * Math.sin(w * 5 + laerm[k]) + 0.16 * Math.sin(w * 13 + laerm[k + 1]) + 0.1 * Math.sin(w * 31 + laerm[k + 2] + t * 0.25);
  const aussen = [];
  const innen = [];
  const weit = Math.min(Math.PI, phi);
  for (let i = 0; i <= n; i++) {
    const w = mix(-weit, weit, i / n);
    const b = breite(w);
    const [co, si] = [Math.cos(mitte + w), Math.sin(mitte + w)];
    const kern = AEQUATOR - 0.055 * Math.max(0, 1 - Math.abs(w) / 0.9) * (1 - s2(lin(0.4, 1.6, phi)));
    const [ra, ri] = [kern + 0.105 * b * (0.45 + zack(w, 0) * 0.85), kern - 0.125 * b * (0.45 + zack(w, 4) * 0.85)];
    aussen.push([ra * co, ra * si]);
    innen.push([ri * co, ri * si]);
  }
  const linie = (punkte, dick, farbe, a) => {
    c.save();
    c.globalAlpha *= a;
    c.strokeStyle = farbe;
    c.lineWidth = dick;
    c.lineJoin = 'round';
    c.lineCap = 'round';
    c.beginPath();
    punkte.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.stroke();
    c.restore();
  };
  const atem = 1 + 0.12 * Math.sin(t * 2.3);
  for (const kante of [aussen, innen]) {
    linie(kante, 0.13, '#c9742c', 0.16 * glut * atem);
    linie(kante, 0.075, P.amber, 0.26 * glut * atem);
    linie(kante, 0.04, P.amber, 0.55 * glut);
  }
  form(c, [...aussen, ...innen.toReversed()], '#150c18', (q) => {
    // Glutnester in der Asche
    const r = memo('brand nester', () => {
      const p = prng(17);
      return Array.from({ length: 260 }, () => [p() * 2 * Math.PI - Math.PI, p(), p(), p()]);
    });
    for (const [w, tiefe, gross, phase] of r) {
      if (Math.abs(w) > phi) continue;
      const rr = AEQUATOR + (tiefe - 0.55) * 0.2;
      const an = (0.35 + 0.65 * Math.max(0, Math.sin(t * 1.3 + phase * 6.28))) * glut * lin(0, 0.5, phi - Math.abs(w));
      q.fillStyle = rgba(gross > 0.7 ? P.g1 : '#e08a3c', 0.85 * an);
      q.beginPath();
      q.arc(rr * Math.cos(mitte + w), rr * Math.sin(mitte + w), 0.0022 + 0.0046 * gross, 0, 7);
      q.fill();
    }
  });
  for (const kante of [aussen, innen]) {
    linie(kante, 0.0165, '#ff9d42', 0.95 * mix(0.35, 1, glut));
    linie(kante, 0.0075, P.g0, glut);
  }
  c.restore();
}

/** Der dunkle Raum hinter dem Tisch, allein für Übergänge */
export function tischraum(ctx, { cx, cy, rx, k }) {
  ctx.drawImage(raum(), -100, -100);
  halo(ctx, cx, cy - rx * k * 0.2, rx * 1.35, '#3a4fb0', 0.3, { flat: 0.4 + 0.5 * k });
}
/** Umriss des Tischs samt Decke: erst n Punkte über den hinteren Rand von links nach rechts, dann n unten zurück */
export const tischUmriss = ({ cx, cy, rx, k, fall }, n = 100) => [
  ...Array.from({ length: n }, (_, i) => [cx - rx * Math.cos((i / (n - 1)) * Math.PI), cy - rx * k * Math.sin((i / (n - 1)) * Math.PI)]),
  ...Array.from({ length: n }, (_, i) => [cx + rx * 1.02 * Math.cos((i / (n - 1)) * Math.PI), cy + fall + rx * k * Math.sin((i / (n - 1)) * Math.PI) + 8]),
];

/**
 * Der Tisch. v = { cx, cy, rx, k (Stauchung: 1 von oben, .15 flach), licht 0..1 der Punkte, punkte [west, ost] je 0..1 die heißen Stellen, phi, glut, fall = wie tief die Decke hängt, raum: false ohne Hintergrund, nurDecke }
 */
export function tisch(ctx, t, v) {
  const { cx, cy, rx, k } = v;
  const ry = rx * k;
  if (v.raum !== false) tischraum(ctx, v);
  // Schatten am Boden und die hängende Decke mit ihren Falten
  const fall = v.fall ?? 260;
  form(ctx, (c) => c.ellipse(cx, cy + fall + 26, rx * 1.03, ry * 1.02, 0, 0, 7), rgba('#03051a', 0.55));
  const n = 34;
  const saum = Array.from({ length: n * 6 + 1 }, (_, i) => {
    const w = Math.PI - (i / (n * 6)) * Math.PI;
    const falte = 1 + 0.016 * Math.sin(i * (Math.PI / 3)) * Math.sin(w);
    return [cx + rx * 1.015 * Math.cos(w) * falte, cy + fall + ry * Math.sin(w) * falte + 7 * Math.sin(i * (Math.PI / 3))];
  });
  form(ctx, [[cx - rx, cy], ...saum, [cx + rx, cy]], '#121a50', sh(cx - rx, 0, cx - rx * 0.45, 0, '#080c2c', 0.8), sh(cx + rx, 0, cx + rx * 0.5, 0, '#080c2c', 0.8), sh(0, cy + fall + ry, 0, cy + ry * 0.6, '#070a26', 0.7), (c) => {
    c.strokeStyle = rgba('#3c50ac', 0.55);
    for (let i = 1; i < n; i++) {
      const w = Math.PI - (i / n) * Math.PI;
      c.lineWidth = 5 + 5 * Math.sin(w);
      c.beginPath();
      c.moveTo(cx + rx * Math.cos(w), cy + ry * Math.sin(w) + 14);
      c.lineTo(cx + rx * 1.012 * Math.cos(w) + 3 * Math.sin(t * 0.8 + i), cy + fall + ry * Math.sin(w) - 12);
      c.stroke();
    }
  });
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(rx / TISCH, ry / TISCH);
  ctx.drawImage(decke(), -TISCH - 10, -TISCH - 10);
  if (v.licht > 0) {
    ctx.globalAlpha *= v.licht;
    ctx.drawImage(lichter(), -TISCH - 10, -TISCH - 10);
  }
  ctx.restore();
  // die zwei heißen Stellen von heute
  if (v.punkte) {
    for (const [i, [lon, lat]] of HEISS.entries()) {
      const an = v.punkte[i];
      if (an <= 0) continue;
      const [x, y] = aufTisch(lon, lat);
      const [sx, sy] = [cx + x * rx, cy + y * ry];
      halo(ctx, sx, sy, 96 * an * (1 + 0.06 * Math.sin(t * 2 + i)), P.amber, 0.95 * an, { flat: 0.75 });
      form(ctx, (c) => c.ellipse(sx, sy, 15 * an, 15 * an * Math.max(0.3, k * 1.2), 0, 0, 7), P.g1, orb(sx, sy, 16, P.g0, 1));
    }
  }
  if (v.phi > 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(rx, ry);
    brandring(ctx, t, v.phi, v.glut);
    ctx.restore();
    // Rauchfäden, dünn und still
    const rauch = s2(lin(0.8, 2.6, v.phi)) * v.glut;
    if (rauch > 0) {
      for (let i = 0; i < 9; i++) {
        const w = Math.PI / 2 + (i - 4) * 0.68;
        const [x, y] = [cx + AEQUATOR * rx * Math.cos(w), cy + AEQUATOR * ry * Math.sin(w)];
        const zug0 = (t * 0.17 + i * 0.37) % 1;
        const punkte = [0, 1, 2, 3].map((j) => [x + 16 * Math.sin(t * 0.7 + i + j * 1.3) * j * 0.6, y - j * (46 + 30 * zug0)]);
        ctx.save();
        ctx.globalAlpha *= 0.13 * rauch * Math.sin(Math.PI * zug0);
        form(ctx, limb(punkte, [5, 12, 20, 9]), '#d9b08c');
        ctx.restore();
      }
    }
  }
}

// ════ H.10, H.11 · der Topf auf dem Bogen Papier, die drei Nischen ════
const halle = () => memo('halle', () => plate(W + 200, H + 200, (x, y) => {
  const d = Math.hypot((x - 100 - 700) / 1000, (y - 100 - 300) / 560);
  if (y - 100 > 640) return clamp(0.1 + 0.16 * lin(1100, 640, y - 100) + 0.24 * Math.exp(-((d * 1.2) ** 2)));
  return 0.12 + 0.5 * Math.exp(-((d * 1.25) ** 1.8));
}, [[0, '#060820'], [0.3, '#12133f'], [0.6, '#3b2b55'], [1, '#9a6238']], { grain: 0.28, seed: 91 }));

export const NISCHEN = [{ wer: 'claude', x: 1345, y: 318, r: 86 }, { wer: 'gemini', x: 1545, y: 318, r: 86 }, { wer: 'astra', x: 1745, y: 318, r: 86 }];

/** Der große Bogen Papier unter dem Topf. welle 0..1 = wie stark er sich rechts vom Topf aufwirft */
export function papierboden(c, t, { von = -60, bis = 1990, licht = 1 } = {}) {
  const hinten = 652 + 3 * Math.sin(t * 0.6);
  const form0 = [[von + 170, hinten], [bis - 60, hinten + 4], [bis + 90, 930], [bis + 40, 1012], [von - 60, 1024], [von - 90, 900]];
  form(c, form0.map(([x, y]) => [x + 18, y + 26]), rgba('#04051a', 0.6));
  form(c, (q) => blob(q, form0.map(([x, y]) => [x, y, 1])), '#c9b995', sh(760, 700, 2000, 760, '#7d7296', 0.9), sh(500, 1040, 520, 760, '#6d5f7c', 0.75), sh(560, 640, 640, 820, '#fff0c8', 0.75 * licht));
  c.strokeStyle = '#fff3d4';
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(form0[0][0], form0[0][1]);
  c.lineTo(form0[1][0], form0[1][1]);
  c.stroke();
}
/** Eine Welle im Papier quer zur Schubrichtung, x = Mitte, hoch in px */
export function papierwelle(c, x, hoch, breit = 150) {
  if (hoch <= 0) return;
  breit *= clamp(hoch / 16); // sie wächst aus einer Linie
  const [oben, unten] = [660, 850]; // läuft nach vorn flach aus
  const n = 12;
  const kamm = Array.from({ length: n + 1 }, (_, i) => [x - 26 + (i / n) * 74, mix(oben, unten, i / n), (1 - i / n) ** 0.7]);
  const links = kamm.map(([kx, ky, h]) => [kx - breit * 0.5 * h ** 0.6, ky]);
  const rechts = kamm.map(([kx, ky, h]) => [kx + breit * 0.55 * h ** 0.6, ky]);
  const first = kamm.map(([kx, ky, h]) => [kx, ky - hoch * h]);
  form(c, [...rechts.map(([a, b]) => [a + hoch * 0.7, b]), ...first.toReversed()], rgba('#4a3f66', 0.4));
  form(c, [...links, ...first.toReversed()], '#e6d6ac', sh(x - breit * 0.55, 800, x + 20, 790, '#c9b995', 0.8), sh(x + 14, 800, x - 40, 800, '#fff3d0', 0.8));
  form(c, [...first, ...rechts.toReversed()], '#8d7f94', sh(x + breit * 0.6, 800, x + 6, 800, '#a89a9c', 0.85), sh(x, 800, x + 44, 800, '#5d5276', 0.6));
}

/** Ein Wandschirm aus drei Blättern um eine Scheibe herum. auf 0..1 = aufgestellt, licht 0..1 = wie hell die Scheibe darin leuchtet */
export function wandschirm(c, x, auf, licht, yLicht) {
  if (auf <= 0.01) return;
  const boden = 676;
  const oben = mix(boden - 14, 96, auf);
  const w = 66;
  const fl = 34 * s2(lin(0.35, 1, auf));
  const l = Math.round(licht * 12) / 12;
  form(c, [[x - w - fl, boden + 26], [x + w + fl, boden + 26], [x + w + fl + 30, boden + 60], [x - w - fl + 24, boden + 60]], rgba('#04051a', 0.4));
  form(c, [[x - w, oben], [x + w, oben], [x + w, boden], [x - w, boden]], '#39335f', sh(0, boden + 10, 0, boden - 260, '#16143c', 0.8), orb(x, yLicht, 250, P.c2, 0.75 * l), orb(x, yLicht, 150, P.c1, 0.55 * l));
  for (const s of [-1, 1]) {
    const aussen = [[x + s * w, oben], [x + s * (w + fl), oben - 26 * (fl / 34)], [x + s * (w + fl), boden + 30 * (fl / 34)], [x + s * w, boden]];
    form(c, aussen, s < 0 ? '#4b4274' : '#2c2752', sh(0, boden + 40, 0, boden - 240, '#14123a', 0.8), orb(x, yLicht, 235, P.c2, 0.7 * l), sh(x + s * (w + fl), 0, x + s * (w + fl * 0.75), 0, s < 0 ? '#c9a06a' : P.c1, s < 0 ? 0.55 : 0.4 * l));
  }
  c.strokeStyle = rgba('#0c0b2c', 0.7);
  c.lineWidth = 2.4;
  for (const s of [-1, 1]) {
    c.beginPath();
    c.moveTo(x + s * w, oben);
    c.lineTo(x + s * w, boden);
    c.stroke();
  }
}

/** Die Erde als Tuschezeichnung auf dem Papier, darauf falten sich ein Haus und Bäume auf. strich 0..1, haus 0..1 */
export function papiererde(c, x, y, { strich, haus, t }) {
  if (strich <= 0) return;
  const [rx, ry] = [200, 46];
  c.save();
  c.strokeStyle = '#3a3566';
  c.lineWidth = 6;
  c.lineCap = 'round';
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, -2.4, -2.4 + 6.28 * strich); // ein voller Kreis (2π) würde gar nicht gezeichnet
  c.stroke();
  const an = s2(lin(0.5, 1, strich));
  if (an > 0) {
    c.globalAlpha *= an;
    for (const pts of [[[-120, -14], [-70, -40], [-14, -34], [6, -8], [-40, 10], [-60, 34], [-104, 14]], [[52, -34], [130, -28], [160, 2], [118, 24], [84, 8], [44, -4]]]) {
      form(c, (q) => blob(q, pts.map(([px, py]) => [x + px, y + py])), rgba('#4d5fa8', 0.55));
    }
  }
  c.restore();
  const auf = (d) => Math.max(0, bk(lin(d, d + 0.55, haus), 1.8));
  // Papierhaus und zwei Bäume, aus dem Bogen geklappt
  const h = auf(0);
  if (h > 0) {
    form(c, [[x - 30, y + 4], [x + 96, y + 16], [x + 150, y + 30], [x + 30, y + 24]], rgba('#4a3f66', 0.4 * clamp(h)));
    form(c, [[x - 44, y + 4], [x - 44, y + 4 - 58 * h], [x - 8, y + 4 - 98 * h], [x + 28, y + 4 - 58 * h], [x + 28, y + 4]], '#f6ecd0', sh(x - 50, y - 70, x + 20, y - 20, '#fff8e4', 0.8), sh(x + 32, y, x - 10, y - 20, '#b9a88c', 0.7));
    form(c, [[x + 28, y + 4], [x + 28, y + 4 - 58 * h], [x + 74, y + 8 - 54 * h], [x + 74, y + 10]], '#a3949c');
    form(c, [[x - 8, y + 4 - 98 * h], [x + 44, y + 6 - 92 * h], [x + 80, y + 8 - 52 * h], [x + 30, y + 4 - 56 * h]], '#7c6f94');
    form(c, [[x - 18, y + 4], [x - 18, y + 4 - 32 * h], [x + 2, y + 4 - 32 * h], [x + 2, y + 4]], '#ffc873');
  }
  for (const [dx, dy, g, d] of [[-112, 12, 1, 0.25], [122, 18, 1.15, 0.4]]) {
    const b = auf(d) * g;
    if (b <= 0) continue;
    form(c, [[x + dx - 4, y + dy], [x + dx - 4, y + dy - 26 * b], [x + dx + 4, y + dy - 26 * b], [x + dx + 4, y + dy]], '#8a6a5a');
    form(c, (q) => q.ellipse(x + dx + 2 * Math.sin(t), y + dy - 52 * b, 27 * b, 34 * b, 0, 0, 7), '#7f9a78', sh(x + dx - 28, y + dy - 80, x + dx + 8, y + dy - 44, '#d5dba6', 0.85), sh(x + dx + 28, y + dy - 30, x + dx, y + dy - 50, '#47605c', 0.8));
  }
}

/** Hintergrund der Halle, zoom macht ihn nur ein wenig größer, damit das Korn fein bleibt */
export function hallenraum(ctx, z = 1, dx = 0) {
  ctx.save();
  ctx.translate(W / 2 + dx, H / 2);
  ctx.scale(z, z);
  ctx.translate(-W / 2, -H / 2);
  ctx.drawImage(halle(), -100, -100);
  ctx.restore();
}

// ════ der Plan auf Papier ════
/** Einheiten: Bogen 560 × 700, Ursprung in der Mitte. Zehn Fallrohre an einem Sammelrohr, das ist schon das Bild der zehn Hähne. */
export const BOGEN = { w: 560, h: 700, rohr: -196, von: -212, schritt: 47, tief: -34 };
/** Die Linien eines Plans: anders 0..2 = kleine Abweichungen, wie sie die drei Maschinen haben */
export const planlinien = (anders) => {
  const ab = [[0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 6, 0, -8, 0, 5, 0, 0, -5, 0], [0, 0, -7, 0, 9, 0, 0, 6, 0, 0]][anders];
  const linien = [[[BOGEN.von - 22, BOGEN.rohr], [BOGEN.von + 9 * BOGEN.schritt + 22, BOGEN.rohr]]];
  for (let i = 0; i < 10; i++) linien.push([[BOGEN.von + i * BOGEN.schritt + ab[i], BOGEN.rohr], [BOGEN.von + i * BOGEN.schritt + ab[i], BOGEN.tief + (ab[i] ? ab[i] * 2.4 : 0)]]);
  return linien;
};
/** Die vier Zeichen des Plans: Dach, Schelle, Handrad, Tropfen mit Blatt. Nur Striche. */
function planzeichen(c, versatz) {
  const y = 116 + versatz;
  const strich = (draw) => {
    c.beginPath();
    draw();
    c.stroke();
  };
  strich(() => { c.moveTo(-226, y + 4); c.lineTo(-178, y - 40); c.lineTo(-130, y + 4); c.moveTo(-212, y - 4); c.lineTo(-212, y + 44); c.lineTo(-144, y + 44); c.lineTo(-144, y - 4); });
  strich(() => { c.moveTo(-104, y - 14); c.lineTo(-10, y - 14); c.moveTo(-104, y + 22); c.lineTo(-10, y + 22); c.rect(-76, y - 28, 38, 64); });
  strich(() => {
    c.arc(72, y + 4, 42, 0, 6.3);
    for (let i = 0; i < 5; i++) { c.moveTo(72, y + 4); c.lineTo(72 + 42 * Math.cos(i * 1.257 + versatz * 0.05), y + 4 + 42 * Math.sin(i * 1.257 + versatz * 0.05)); }
  });
  strich(() => { c.moveTo(186, y - 44); c.bezierCurveTo(196, y - 16, 222, y - 4, 222, y + 18); c.arc(186, y + 18, 36, 0, Math.PI); c.bezierCurveTo(150, y - 4, 176, y - 16, 186, y - 44); c.moveTo(186, y + 44); c.quadraticCurveTo(184, y + 18, 200, y + 2); });
}
/** Alle Striche eines Plans. share 0..1 = wie weit er gezeichnet ist, rohre: false lässt die Rohre weg */
export function planstriche(c, anders, farbe, { share = 1, dick = 5, rohre = true } = {}) {
  c.save();
  Object.assign(c, { strokeStyle: farbe, lineWidth: dick, lineCap: 'round', lineJoin: 'round' });
  if (rohre) {
    planlinien(anders).forEach(([[x0, y0], [x1, y1]], i) => {
      const u = s2(lin(i * 0.055, i * 0.055 + 0.3, share));
      if (u <= 0) return;
      c.beginPath();
      c.moveTo(x0, y0);
      c.lineTo(mix(x0, x1, u), mix(y0, y1, u));
      c.stroke();
      if (i && u > 0.9) {
        c.beginPath();
        c.arc(x1, y1 + 11, 11, 0, 7);
        c.stroke();
      }
    });
  }
  const z = s2(lin(0.7, 1, share));
  if (z > 0) {
    c.globalAlpha *= z;
    planzeichen(c, [0, 9, -8][anders]);
    for (const [x0, x1, y] of [[-226, 60, 218], [-226, 128, 246], [-226, -20, 274]]) {
      c.beginPath();
      c.moveTo(x0, y);
      c.lineTo(x1 + [0, 34, -26][anders], y);
      c.stroke();
    }
  }
  c.restore();
}

// ════ H.12 · der Handspiegel vor der Sonne ════
export const SPIEGEL = { x: 1010, y: 392, rx: 226, ry: 262, g: 0.84 }; // g = Größe auf dem Bild
const all = () => memo('weltall', () => plate(W + 200, H + 200, (x, y) => {
  const d = Math.hypot((x - 100 - 330) / 900, (y - 100 - 440) / 640);
  return 0.08 + 0.72 * Math.exp(-((d * 1.35) ** 1.35));
}, [[0, '#050720'], [0.25, '#0f1348'], [0.5, '#3a2a62'], [0.78, '#a45f3a'], [1, '#f0b45c']], { grain: 0.28, seed: 95 }));
const sterne = () => memo('sterne', () => {
  const r = prng(55);
  return Array.from({ length: 130 }, () => [r() * 2000 - 40, r() * 1100 - 10, 1 + 2.2 * r() ** 3, r() * 6.28]);
});
/** Handspiegel wie aus dem Bad. Ursprung = Mitte des Glases. glas(c) zeichnet, was er zeigt; null = nur der Rahmen */
export function handspiegel(c, t, { glas = true } = {}) {
  const { rx, ry } = SPIEGEL;
  // Griff, mit Loch und Band zum Aufhängen
  form(c, (q) => blob(q, [[-34, ry + 14, 1], [34, ry + 14, 1], [27, ry + 70], [39, ry + 190], [52, ry + 330], [30, ry + 384], [0, ry + 394], [-30, ry + 384], [-52, ry + 330], [-39, ry + 190], [-27, ry + 70]]), '#5f6fc0',
    sh(-54, 0, 10, 0, '#c4cdff', 0.8), sh(54, 0, 4, 0, '#232a66', 0.85));
  form(c, (q) => q.ellipse(0, ry + 352, 13, 13, 0, 0, 7), '#0f1348');
  const b = 14 * Math.sin(t * 2.2);
  c.strokeStyle = P.g2;
  c.lineWidth = 7;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(0, ry + 352);
  c.bezierCurveTo(-70, ry + 380, -96 + b, ry + 450, -50 + b, ry + 486);
  c.bezierCurveTo(-6 + b, ry + 510, 26, ry + 430, 0, ry + 352);
  c.stroke();
  form(c, (q) => q.roundRect(-46, ry + 2, 92, 34, 14), '#7f8fdc', sh(-46, 0, 20, 0, '#dfe5ff', 0.8), sh(46, 0, 0, 0, '#2b3478', 0.8));
  // Rahmen
  form(c, (q) => {
    q.ellipse(0, 0, rx + 36, ry + 36, 0, 0, 2 * Math.PI);
    q.closePath();
    q.moveTo(rx, 0);
    q.ellipse(0, 0, rx, ry, 0, 0, 2 * Math.PI, true);
    q.closePath();
  }, '#6d7ccc', sh(-rx - 40, -80, 60, 0, '#ffe6b0', 0.9), sh(rx + 40, 90, 20, 20, '#1d2460', 0.85));
  for (let i = 0; i < 22; i++) { // Perlenrand
    const w = (i / 22) * 2 * Math.PI;
    form(c, circlePts((rx + 18) * Math.cos(w), (ry + 18) * Math.sin(w), 8, 16), '#8f9ce6', sh(-300, 0, 300, 0, '#fff0cc', 0.6));
  }
  if (glas) spiegelglas(c, t);
}
/** Das Glas: die Sonne spiegelt sich darin, dazu zwei schräge Glanzstreifen und ein beschlagener Rand wie nach dem Duschen */
export function spiegelglas(c, t) {
  const { rx, ry } = SPIEGEL;
  form(c, (q) => q.ellipse(0, 0, rx, ry, 0, 0, 7), '#f2c873', orb(-60, -20, 330, P.g0, 0.95), sh(rx, ry * 0.6, 40, 40, '#c9803c', 0.75), (q) => {
    q.save();
    q.globalAlpha *= 0.6;
    const d = 26 * Math.sin(t * 0.9);
    for (const [a, b] of [[-70, 74], [40, 26]]) form(q, [[a + d, -300], [a + b + d, -300], [a + b - 250 + d, 300], [a - 250 + d, 300]], '#fffdf0');
    q.restore();
  });
}
/** Das Weltall mit Sonne, Spiegel, Schatten und Erde. v = { rein 0..1, ohneSpiegel } */
export function weltall(ctx, t, cam, v) {
  layer(ctx, cam, 0.4, (c) => {
    c.drawImage(all(), -100, -100);
    for (const [x, y, r, p] of sterne()) {
      const nah = lin(300, 900, Math.hypot(x - 330, y - 440));
      if (nah <= 0) continue;
      c.fillStyle = rgba('#e8edff', 0.75 * nah * (0.7 + 0.3 * Math.sin(t * 1.6 + p)));
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.fill();
    }
  });
  layer(ctx, cam, 0.6, (c) => {
    halo(c, 300, 440, 900, P.amber, 0.7);
    for (let i = 0; i < 14; i++) { // Strahlenkranz
      const w = (i / 14) * 2 * Math.PI + t * 0.05;
      const l = 372 + (i % 2) * 44 + 8 * Math.sin(t * 1.7 + i);
      form(c, [[300 + 332 * Math.cos(w - 0.07), 440 + 332 * Math.sin(w - 0.07)], [300 + l * Math.cos(w), 440 + l * Math.sin(w)], [300 + 332 * Math.cos(w + 0.07), 440 + 332 * Math.sin(w + 0.07)]], P.g2);
    }
    form(c, circlePts(300, 440, 316, 120), P.g1, orb(250, 380, 420, P.g0, 0.95), sh(640, 640, 400, 500, P.g3, 0.7));
  });
  const E = { x: 1590, y: 600, r: 172 };
  layer(ctx, cam, 1, (c) => {
    // der Schatten des Spiegels: ein dunkler Kegel bis zur Erde, folgt dem Spiegel
    const s = v.rein * (v.schatten ?? 1);
    const [sx, sy] = [SPIEGEL.x, SPIEGEL.y + v.dy];
    if (s > 0.02) {
      form(c, [[sx + 40, sy - 206], [E.x + 40, E.y - 196], [E.x + 760, E.y - 110], [E.x + 760, E.y + 420], [E.x - 20, E.y + 196], [sx + 40, sy + 206]], rgba('#050720', 0.62 * s));
    }
    // Erde mit Mond, im Schatten
    halo(c, E.x, E.y, 300, '#5f7fe0', 0.4 * (1 - 0.6 * s));
    form(c, circlePts(E.x, E.y, E.r, 100), '#2a55b8', (q) => {
      const dreh = (t * 9) % 520;
      for (const verschub of [-520, 0]) {
        for (const pts of [[[-120, -90], [-40, -120], [10, -70], [-30, -30], [-10, 20], [-60, 70], [-90, 10], [-130, -20]], [[90, -60], [170, -90], [230, -30], [200, 40], [150, 60], [110, 10]], [[330, -100], [410, -80], [390, 10], [340, 60], [310, -10]]]) {
          form(q, (z) => blob(z, pts.map(([px, py]) => [E.x + px + dreh + verschub, E.y + py])), '#6f9a86', sh(E.x - 170, E.y, E.x + 80, E.y, '#e8d79c', 0.6));
        }
      }
    }, sh(E.x - E.r, E.y - 70, E.x + 30, E.y + 10, '#ffe2a6', 0.7 * (1 - 0.85 * s)), sh(E.x + E.r, E.y + 70, E.x - 60, E.y - 20, '#070a2a', 0.9), (q) => {
      q.fillStyle = rgba('#070a2a', 0.62 * s); // jetzt liegt sie im Schatten
      q.fillRect(E.x - 200, E.y - 200, 400, 400);
    });
    form(c, circlePts(E.x + 236, E.y - 176, 30, 40), '#a9b3da', sh(E.x + 270, E.y - 150, E.x + 226, E.y - 184, '#1d2460', 0.9));
  });
  if (!v.ohneSpiegel && v.rein > 0) {
    layer(ctx, cam, 1.12, (c) => {
      c.save();
      c.translate(SPIEGEL.x, SPIEGEL.y + v.dy);
      c.rotate(v.dreh);
      c.scale(SPIEGEL.g, SPIEGEL.g);
      handspiegel(c, t);
      c.restore();
    });
  }
}

// ════ H.13 · drei Bögen vor dem Leuchtkreis ════
export const LEUCHTE = { x: 960, y: 452, r: 418 };
const dunkelkammer = () => memo('dunkelkammer', () => plate(W + 200, H + 200, (x, y) => {
  const d = Math.hypot(x - 100 - LEUCHTE.x, y - 100 - LEUCHTE.y) / 900;
  return 0.1 + 0.62 * Math.exp(-((d * 1.7) ** 1.6));
}, [[0, '#060820'], [0.35, '#14153f'], [0.7, '#46314f'], [1, '#8a5a3a']], { grain: 0.28, seed: 97 }));
const leuchtglas = () => art('leuchtglas', 900, 900, (c) => {
  form(c, circlePts(450, 450, 440, 160), '#f8dc9c', orb(450, 430, 520, P.g0, 0.98));
}, 1);
/** Hintergrund und Leuchtkreis. r = Radius, sonst LEUCHTE.r */
export function leuchttisch(ctx, t, { r = LEUCHTE.r, nurKreis = false, x = LEUCHTE.x, y = LEUCHTE.y } = {}) {
  if (!nurKreis) ctx.drawImage(dunkelkammer(), -100, -100);
  halo(ctx, x, y, r * 1.75, P.amber, 0.6 + osc(t, 0.03, 2));
  ctx.drawImage(leuchtglas(), x - r * (450 / 440), y - r * (450 / 440), r * (900 / 440), r * (900 / 440));
}
const FARBEN = ['#1f4f86', '#2c7a96', '#4a4590'];
/** Die drei Bögen. lage = [{ x, y, rot }], striche 0..1; wo das Licht dahinter ist, scheinen sie durch */
export function boegen(ctx, t, lage, { rohre = true, namen = 1, r = LEUCHTE.r } = {}) {
  const { w, h } = BOGEN;
  const blatt = (q) => q.rect(-w / 2, -h / 2, w, h);
  lage.forEach(({ x, y, rot }) => { // vor der dunklen Wand: Papier im Schatten, nur die Kante zum Licht ist hell
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    form(ctx, (q) => q.rect(-w / 2 + 10, -h / 2 + 16, w, h), rgba('#04051a', 0.4));
    form(ctx, blatt, '#5d5478', orb(LEUCHTE.x - x, LEUCHTE.y - y, 560, '#c79a68', 0.8));
    ctx.restore();
  });
  innerhalb(ctx, (q) => q.arc(LEUCHTE.x, LEUCHTE.y, r, 0, 7), (c) => {
    leuchttisch(c, t, { nurKreis: true, r });
    c.globalCompositeOperation = 'multiply';
    lage.forEach(({ x, y, rot }) => {
      c.save();
      c.translate(x, y);
      c.rotate(rot);
      form(c, blatt, '#f1e2c0');
      c.restore();
    });
  });
  lage.forEach(({ x, y, rot }, i) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    type(ctx, ['CLAUDE', 'GEMINI', 'GPT ASTRA'][i], [-244, -72, 92][i], -276, { size: 36, color: FARBEN[i], a: namen, sp: 1 }); // wie Reiter nebeneinander, so bleiben alle drei lesbar
    planstriche(ctx, i, FARBEN[i], { dick: 6.4, rohre });
    ctx.restore();
  });
}

// ════ kleine Helfer für die Übergänge und die Wand ════
let merkblatt = null;
/** Das fertige Bild draw(ctx) einmal auf ein eigenes Blatt (1920 × 1080), um es in Stücken wieder aufzulegen */
export function zwischenbild(draw) {
  merkblatt ??= canvas(W, H);
  const [blatt, c] = merkblatt;
  c.reset();
  draw(c);
  return blatt;
}

/** Wo Strich i aus planlinien() an der Wand mit den zehn Hähnen landet: [Anfang, Ende, Dicke]. 0 = Sammelrohr, 1 … 10 = Fallrohre von links nach rechts */
export function rohrZiel(i) {
  if (i === 0) {
    const [a, b] = [haehnePlatz(-4, LETZTER.x, 196), haehnePlatz(12.5, LETZTER.x, 196)];
    return [[a[0], a[1]], [b[0], b[1]], 24];
  }
  const [x, y, s] = haehnePlatz(i - 1);
  return [[x, haehnePlatz(i - 1, LETZTER.x, 196)[1]], [x, y - 100 * s], 18 * s];
}

/**
 * Schrift, die auf der Wand mit den zehn Hähnen steht und mit ihr in die Tiefe läuft: links klein, nach rechts immer größer.
 * liste = [[Wort, Sekunde], …] · x = linker Rand auf dem Bild · y, size = Grundlinie und Größe, wie sie vorn beim letzten Hahn wären
 */
export function wandschrift(ctx, liste, { x, y, size, t }) {
  const stil = { size, weight: 600 };
  const tiefe = (px) => (px + 900) / 2290;
  let wo = x;
  for (const [wort, da] of liste) {
    const an = xo(lin(da - 0.1, da + 0.32, t));
    for (const z of wort) {
      let s = tiefe(wo);
      const breit = widthOf(ctx, z === ' ' ? 'I' : z, stil);
      s = tiefe(wo + breit * s * 0.5);
      if (an > 0 && z !== ' ') {
        ctx.save();
        ctx.translate(wo, 604 + (y - 604) * s);
        ctx.transform(s, (y - size * 0.35 - 604) / 2290 * s, 0, s, 0, 0);
        type(ctx, z, 5, 7, { ...stil, color: '#040618', a: 0.55 * an });
        type(ctx, z, 0, 60 * (1 - an), { ...stil, color: P.cream, a: clamp(an * 1.3) });
        ctx.restore();
      }
      wo += breit * s * (z === ' ' ? 0.7 : 1);
    }
    wo += size * 0.26 * tiefe(wo);
  }
}

/** Du kommst von rechts, bleibst vor dem letzten Hahn stehen und legst die Hand an sein Rad. griff 0..1 = Arm oben */
export function amRad(ctx, t, { rad, von, bis, griff, ruck }) {
  const h = 410;
  const [zielX, y] = [LETZTER.x + 106, 864];
  const weg = lin(von, bis, t);
  if (weg <= 0) return;
  const x = mix(W + 130, zielX, 1 - (1 - weg) ** 1.6);
  const geht = 1 - s2(lin(0.82, 1, weg));
  form(ctx, (c) => c.ellipse(x + 34, y + 2, 92, 11, 0, 0, 7), rgba('#03051a', 0.6));
  personS(ctx, x, y, h, { t, flip: true, ph: (W + 130 - x) / (STRIDE * h), amp: geht, arms: griff > 0.02 ? 'none' : 'down', look: LOOK.yellow, l: 0.25, r: 1, front: 0.5, nod: 0.2 + 0.35 * griff });
  if (griff <= 0.02) return;
  const [rx, ry, rr] = rad;
  const schulter = [x - 0.012 * h, y - 0.775 * h];
  const unten = [x - 0.03 * h, y - 0.44 * h];
  const oben = [rx + rr * 0.9 * Math.cos(1.15 + ruck), ry + rr * 0.9 * Math.sin(1.15 + ruck)];
  const hand = [mix(unten[0], oben[0], griff), mix(unten[1], oben[1], griff)];
  const ell = [mix(schulter[0], hand[0], 0.5) + 6, mix(schulter[1], hand[1], 0.5) + mix(4, 22, griff)];
  const [f, hell, dunkel] = LOOK.yellow.coat;
  form(ctx, circlePts(hand[0], hand[1], 0.026 * h, 24), LOOK.yellow.skin[0], sh(hand[0] - 9, hand[1] - 9, hand[0] + 5, hand[1] + 4, LOOK.yellow.skin[1], 0.8));
  form(ctx, limb([schulter, ell, [mix(ell[0], hand[0], 0.86), mix(ell[1], hand[1], 0.86)]], [0.04 * h, 0.036 * h, 0.03 * h]), f, sh(ell[0], ell[1] - 16, ell[0], ell[1] + 2, hell, 0.8), sh(ell[0], ell[1] + 18, ell[0], ell[1] - 2, dunkel, 0.7));
}

/** Staub im Licht: n kleine Körner, die langsam steigen und kreisen. Hält ein ruhiges Bild lebendig. x, y, rx, ry = Wolke */
export function staub(ctx, t, x, y, rx, ry, { n = 46, farbe = P.g1, a = 0.5, gross = 1 } = {}) {
  const koerner = memo(`staub ${n}`, () => {
    const p = prng(500 + n);
    return Array.from({ length: n }, () => [p() * 6.28, p() ** 0.6, p(), p()]);
  });
  for (const [w, r, tempo, phase] of koerner) {
    const zeit = (t * (0.05 + 0.06 * tempo) + phase) % 1;
    const px = x + rx * r * Math.cos(w + t * 0.06) + 16 * Math.sin(t * (0.6 + tempo) + phase * 9);
    const py = y + ry * r * Math.sin(w) + ry * 0.7 * (0.5 - zeit);
    ctx.fillStyle = rgba(farbe, a * Math.sin(Math.PI * zeit) * (0.4 + 0.6 * tempo));
    ctx.beginPath();
    ctx.arc(px, py, (1.6 + 2.8 * phase * tempo) * gross, 0, 7);
    ctx.fill();
  }
}
