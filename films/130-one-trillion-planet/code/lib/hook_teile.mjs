// Was nur der Hook braucht: Schlafzimmer, Straße mit Hund, Bett von oben, Trockenerde.
import {
  art, blob, circlePts, clamp, dress, even, form, H, halo, layer, limb, lin, LOOK, memo, mix, mixHex, morph, orb, osc, P, personS, pixels, plate, prng, resample, rgba, s2, scaled, sh, soft, spline, STRIDE, trace, type, W, widthOf, bk, canvas, xo,
} from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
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
function schlaefer(c, t, { schub = 0, arm = 0 } = {}) { // schub 0..1 = das Laken ist zu den Füßen geschoben, arm 0..1 = der Arm sinkt über die Bettkante
  const atem = 4.5 * Math.sin(t * 1.15) * (1 - arm); // auf „killed“ kommt auch der Atem zur Ruhe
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
  // Beine, kurze Hose. Beim Schieben hebt sich kurz das Knie.
  const knie = 50 * Math.sin(Math.PI * clamp(schub * 1.1)) * lin(0, 0.3, schub);
  const frei = s2(lin(0.12, 0.7, schub)); // bis das Laken weg ist, bleiben die Beine darunter
  const haut = ['#7a4c3a', '#ffcf96', '#33202e'];
  if (schub > 0) {
    form(c, limb([[1100, 664], [1236, mix(702, 652, frei) - knie * 0.5], [1340, mix(716, 686, frei)], [1446, 722 - 6 * frei]], [60, 43, 30, 16]), '#5c3834', sh(1200, 570, 1206, 640, '#c98a5c', 0.7), sh(1200, 760, 1200, 690, haut[2], 0.8));
    form(c, limb([[1092, 668], [1238, mix(706, 674, frei) - knie], [1356, mix(718, 702, frei) - knie * 0.3], [1462, 722 - 6 * frei]], [64, 46, 32, 17]), haut[0], sh(1180, 590 - knie, 1196, 668 - knie * 0.6, haut[1], 0.9), sh(1240, 770, 1240, 700, haut[2], 0.9));
    form(c, (q) => blob(q, [[1000, 744], [1000, 654], [1030, 608], [1090, 592], [1150, mix(616, 600, frei) - knie * 0.2], [1200, mix(652, 624, frei) - knie * 0.5], [1222, mix(690, 662, frei) - knie * 0.4], [1212, 744]]), '#292458', sh(1130, 580, 1120, 640, '#c98a5c', 0.8), sh(1100, 770, 1100, 700, '#14123c', 0.9));
  }
  // das Laken: erst bis zur Hüfte, dann ein Knäuel vor den Füßen
  const laken = [[1000, 742], [1002, 660], [1030, 604], [1088, 586], [1150, 606], [1228, 652], [1310, 676], [1390, 684], [1448, 706], [1470, 744]];
  const knaeuel = [[1276, 746], [1270, 704], [1294, 660], [1340, 634], [1382, 650], [1414, 640], [1452, 668], [1474, 704], [1478, 746]];
  const falten = schub > 0 ? morph(even(laken, 90), even(knaeuel, 90), schub).map(([x, y], i) => [x, y - 26 * Math.sin(Math.PI * schub) * Math.max(0, Math.sin(i * 0.21 + 3 * schub)) * (y < 700 ? 1 : 0)]) : null;
  form(c, falten ?? ((q) => blob(q, laken)), '#8d84b8',
    sh(1180, 578 + 50 * schub, 1168, 676 + 30 * schub, '#ffe0ad', 0.96), sh(1240, 770, 1238, 690, '#2a2460', 0.95), sh(1470, 700, 1380, 690, '#2a2460', 0.6));
  if (schub > 0) {
    c.save();
    c.strokeStyle = rgba('#4a427e', 0.7 * schub);
    c.lineCap = 'round';
    for (const [x0, y0, x1, y1, d] of [[1312, 666, 1330, 728, 7], [1362, 652, 1366, 716, 8], [1420, 660, 1410, 724, 7]]) {
      c.lineWidth = d;
      c.beginPath();
      c.moveTo(x0, y0);
      c.quadraticCurveTo((x0 + x1) / 2 + 12, (y0 + y1) / 2, x1, y1);
      c.stroke();
    }
    c.restore();
  }
  const dx = 262 * schub; // umgeschlagene Kante, sie geht mit
  form(c, (q) => blob(q, [[996, 742], [992, 664], [1022, 600], [1046, 596], [1052, 640], [1036, 700], [1040, 744]].map(([x, y]) => [x + dx, mix(y, 742 - (742 - y) * 0.6, schub)])), '#a79fce', sh(1040 + dx, 590 + 60 * schub, 1018 + dx, 660 + 40 * schub, '#ffe9c4', 0.95), sh(990 + dx, 740, 1012 + dx, 690, '#3b347a', 0.9));
  // der Fuß
  const zeh = (0.05 * Math.sin(t * 0.7) - 0.22 * Math.sin(Math.PI * schub)) * (1 - arm);
  c.save();
  c.translate(1452, 712);
  c.rotate(zeh);
  form(c, (q) => blob(q, [[-14, 22], [-10, -8], [22, -16], [58, -34], [76, -44], [88, -30], [78, -4], [56, 16], [26, 26]]), '#7a4c3a', sh(50, -44, 44, -4, '#ffcf96', 0.95), sh(20, 34, 24, 4, '#33202e', 0.9));
  c.restore();
}

/** Der obere Arm: liegt auf der Hüfte, schiebt das Laken weg (schub) und sinkt dann über die Bettkante (sinkt), wo er still hängt */
function schlafarm(c, t, { schub, sinkt }) {
  const atem = 4.5 * Math.sin(t * 1.15) * (1 - sinkt);
  const drueckt = Math.sin(Math.PI * clamp(schub * 0.75));
  const a1 = mix(mix(0.31, 0.03, drueckt), 0.62, sinkt);
  const a2 = mix(mix(-0.74, -0.04, drueckt), 1.5, sinkt);
  const [sx, sy] = [772, 634 - atem];
  const [ex, ey] = [sx + 185 * Math.cos(a1), sy + 185 * Math.sin(a1)];
  const a3 = mix(mix(0.2, 0.14, drueckt), 1.56, sinkt); // die Hand liegt flach auf
  const lang = mix(mix(142, 158, drueckt), 128, sinkt);
  const [hx, hy] = [ex + lang * Math.cos(a2), ey + lang * Math.sin(a2)];
  const g = mix(112, 104, sinkt);
  const haut = ['#7a4c3a', '#ffcf96', '#33202e'];
  const look = memo('schlaf haut', () => ({ ...LOOK.plum, skin: haut }));
  const [px, py] = [hx + 0.42 * g * Math.cos(a3), hy + 0.42 * g * Math.sin(a3)];
  // Schatten auf Rücken und Laken, das Licht steht rechts
  form(c, limb([[sx + 10, sy + 10], [ex - 6, ey + 16], [hx - 14, hy + 12]], [26, 23, 14]), rgba('#0f0e34', 0.42));
  form(c, limb([[sx + 40 * Math.cos(a1), sy + 40 * Math.sin(a1) + 4], [(sx + ex) / 2 + 10, (sy + ey) / 2 + 4 * sinkt], [ex, ey]], [27, 25, 21]), haut[0], sh(ex + 10, ey - 60, ex - 20, ey - 4, haut[1], 0.85), sh(sx + 60, sy + 70, sx + 60, sy + 20, haut[2], mix(0.8, 0.4, sinkt)));
  hand(c, px, py, g, { look, sleeve: false, pose: mixPose(POSE.rest, POSE.limp, sinkt), yaw: mix(112, 66, sinkt), roll: 90 + (a3 * 180) / Math.PI, elbow: [ex, ey], l: 0.15, r: 1, top: 0.8 * (1 - sinkt), shade: 0.8, girth: 1.02 });
  form(c, circlePts(ex, ey, 20.5 - 0.8 * sinkt, 30), haut[0], sh(ex + 26, ey - 18, ex - 2, ey + 2, haut[1], mix(0.85, 0.35, sinkt)));
  // kurzer Ärmel
  const [mx, my] = [mix(sx, ex, 0.56), mix(sy, ey, 0.56)];
  form(c, limb([[sx - 6, sy + 6], [mix(sx, mx, 0.55), mix(sy, my, 0.55)], [mx, my]], [44, 38, 33]), '#57508c', sh(sx + 70, sy - 60, sx + 56, sy + 6, '#ffd9a0', 0.85 * (1 - clamp(sinkt))), sh(sx + 40, sy + 80, sx + 40, sy + 14, '#1b1746', 0.9));
}

/** Das ganze Zimmer. v = { glut, stufen, spalt, schrift(c) } */
export function zimmer(ctx, t, cam, { glut, stufen, spalt, auf, luft = 0, schub = 0, sinkt = 0, wandert = 0 }) { // luft 0..1 = der Luftzug hebt die rechte Bahn, wandert 0..1 = der Streif liegt noch auf dem Knie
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
    vorhang(c, VORHANG.x, VORHANG.y, VORHANG.w, VORHANG.h, { wo: VORHANG.wo, falten: VORHANG.falten, spalt, glut, stufen, t, farbe: FARBE, stange: true, auf, luft });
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
    schlaefer(c, t, { schub, arm: sinkt });
    form(c, (q) => {
      q.moveTo(340, 738);
      q.lineTo(1572, 738);
      q.lineTo(1572, 896);
      for (let i = 0; i <= 14; i++) q.quadraticCurveTo(1572 - i * 88 + 44, 916 + 8 * (i % 2), 1572 - i * 88, 896);
      q.lineTo(340, 896);
      q.closePath();
    }, '#3b3576', sh(0, 726, 0, 800, '#7d73b2', 0.75), sh(0, 930, 0, 812, '#0f0e34', 0.9), sh(330, 0, 640, 0, '#14123c', 0.75));
    // Der Lichtstreif: über den Körper, über die Kante, an der Seite hinab. Licht, kein Band: innen dicht, außen löst es sich in Korn auf.
    const w = clamp(spalt / 15, 0.6, 2.4) * (1 + 0.55 * luft);
    const mitte = SPALT_X - 40 + 172 * wandert;
    const lauf = (y) => mitte - 0.17 * (y - 600) - 0.0004 * (y - 600) ** 2; // Mitte des Streifs in Höhe y
    const huelle = morph([[1002, 739], [1002, 660], [1030, 604], [1088, 586], [1150, 606], [1228, 652], [1310, 676], [1470, 739]], [[1002, 739], [1002, 654], [1030, 606], [1090, 590], [1160, 604], [1236, 630], [1320, 664], [1470, 739]], schub).map(([x, y], i) => [x, y, i % 7 ? 0 : 1]);
    const streif = (y0, y1, breit, versatz, staerke, farbe) => {
      const [xa, xb] = [lauf(y0) + versatz, lauf(y1) + versatz];
      c.save();
      c.globalAlpha *= flimmer * staerke;
      c.transform(1, 0, (xb - xa) / (y1 - y0), 1, xa - ((xb - xa) / (y1 - y0)) * y0, 0);
      c.drawImage(lichtkorn(farbe), 0, 0, 512, 256, -breit, y0, 2 * breit, y1 - y0);
      c.restore();
    };
    innerhalb(c, (q) => blob(q, huelle), () => {
      streif(560, 750, 118 * w, 0, mix(0.95, 0.7, schub), P.amber);
      streif(560, 750, 62 * w, 0, mix(1, 0.86, schub), P.g0);
    });
    innerhalb(c, [[340, 739], [1572, 739], [1572, 896], [340, 896]], () => {
      streif(739, 900, 104 * w, -10, 0.6, '#b56f3c');
      streif(739, 900, 46 * w, -10, 0.7, '#e0a04c');
    });
    // Bettfüße und Schatten unter dem Bett
    form(c, [[372, 902], [1548, 902], [1600, 1120], [250, 1120]], rgba('#04051a', 0.6), sh(0, 890, 0, 1090, '#04051a', 0.8));
    schlafarm(c, t, { schub, sinkt });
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
    c.transform(1, 0, -0.6, 1, SPALT_X - 110 + 172 * wandert + 0.6 * 950, 0);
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

// ════ H.04 / H.05 · an der Bettkante, auf Höhe der Matratze ════
/** Der Spalt im Vorhang hinter dem Bett */
const NACHTSPALT = 1104;
/** Der Lichtstreif auf dem Laken vor dem Bett: Umriss, aus ihm reißt die Trockenerde auf */
const LAKENSTREIF = [[1000, 806], [1086, 806], [996, 1160], [700, 1160]];

/** Umriss, der vom Lichtstreif auf dem Laken (0) nach allen Seiten aufreißt, bis er das ganze Bild bedeckt (1). Vorn zuerst, oben zuletzt, mit unregelmäßigem Rand. */
export function ausbreitung(u, count = 132) {
  const von = memo('ausbreitung von', () => resample(LAKENSTREIF, count));
  const nach = memo('ausbreitung nach', () => resample([[-190, -190], [W + 190, -190], [W + 190, H + 190], [-190, H + 190]], count));
  const p = memo('ausbreitung', () => {
    const r = prng(9);
    return Array.from({ length: 12 }, () => r() * 6.28);
  });
  return von.map(([x, y], i) => {
    const w = (i / count) * 2 * Math.PI;
    const wackel = 0.5 + 0.3 * Math.sin(w * 5 + p[3]) + 0.2 * Math.sin(w * 11 + p[5]);
    const fein = 0.5 + 0.5 * Math.sin(w * 23 + p[7]);
    const [zx, zy] = nach[i];
    const spaet = 0.12 * lin(H, -100, zy);
    const v = s2(lin(0.09 * wackel + spaet, 0.68 + 0.1 * wackel + spaet, u));
    const los = 34 * lin(0, 0.16, u) * (0.3 + fein) * (1 - v); // schon bevor es läuft, franst der Streif aus
    const [dx, dy] = [zx - x, zy - y];
    const l = Math.hypot(dx, dy);
    return [x + dx * v + (dx / l) * los, y + dy * v + (dy / l) * los];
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

const nachtvorhang = (warm) => soft(`nachtvorhang ${warm ? 'warm' : 'kühl'}`, 2400, 900, (c) => {
  form(c, [[0, 0], [2400, 0], [2400, 900], [0, 900]], '#0b0c30');
  vorhang(c, 60, -40, 2280, 800, {
    wo: (NACHTSPALT + 240 - 60) / 2280, spalt: 30, glut: warm ? 0.62 : 0.56, t: 3, farbe: '#241f58', falten: 21,
    licht: warm ? '#c9742c' : '#5468c8', hell: warm ? [P.g0, P.g1, P.amber] : ['#f4f7ff', '#cfdaff', '#8ea6ff'],
  });
}, 15, 3);

/** Der Lichtstreif von der Brust bis zur Bettkante vorn, ein Bild ab (500, 500): innen dicht, außen löst er sich in Korn auf */
const nachtstreif = (warm) => memo(`nachtstreif ${warm ? 'warm' : 'kühl'}`, () => plate(800, 700, (x, y) => {
  const v = y + 500;
  const [m, b] = v < 830 ? [mix(1104, 1046, lin(520, 830, v)), mix(26, 58, lin(520, 830, v))] : [mix(1046, 846, lin(830, 1160, v)), mix(58, 150, lin(830, 1160, v))];
  const d = Math.abs(x + 500 - m) / b;
  return clamp(1.04 * Math.exp(-((d * 0.72) ** 2.6)) - 0.02);
}, warm ? [[0, '#e08a3c', 0], [0.45, '#ffb35c', 0.62], [1, '#ffe9b8', 1]] : [[0, '#7f97f2', 0], [0.45, '#a9bcff', 0.62], [1, '#eef2ff', 1]], { grain: 0.7, step: 3, seed: 7 }));

/** Der kleine Tischventilator. dreh in rad: 0 = schaut zu uns, 1.2 = nach links zum Kopf, -1.2 = nach rechts weg. x, y = Mitte des Korbs */
function tischventilator(c, x, y, t, dreh, kante) {
  const R = 146;
  const [b, tief] = [Math.cos(dreh), Math.sin(dreh)];
  const [dunkel, mittel] = ['#171540', '#2f2b66'];
  // Fuß und Hals
  form(c, limb([[x + 10, y + 60], [x + 14, y + 230], [x + 14, y + 420]], [17, 14, 20]), mittel, sh(x - 14, 0, x + 12, 0, kante, 0.9), sh(x + 34, 0, x + 14, 0, dunkel, 0.8));
  form(c, limb([[x + 10, y + 74], [x + 12 + 24 * tief, y + 4]], [22, 18]), mittel, sh(x - 20, 0, x + 14, 0, kante, 0.7));
  // Motor hinter dem Korb
  form(c, limb([[x + 26 * tief, y], [x + 104 * tief, y - 4]], [54, 34]), mittel, sh(x + 20 * tief, y - 60, x + 40 * tief, y - 6, kante, 0.7), sh(x, y + 60, x, y + 4, dunkel, 0.9));
  const ellipse = (r, dx) => (q) => q.ellipse(x + dx, y, Math.max(2, r * Math.abs(b)), r, 0, 0, 7);
  c.save(); // hinterer Korb
  form(c, ellipse(R, 16 * tief), rgba('#0d0d34', 0.55));
  c.strokeStyle = rgba('#4a478c', 0.8);
  c.lineWidth = 3;
  c.beginPath();
  c.ellipse(x + 16 * tief, y, R * Math.abs(b), R, 0, 0, 7);
  c.stroke();
  // Flügel, schnell und darum halb durchsichtig
  c.translate(x, y);
  c.scale(b, 1);
  c.rotate(t * 11.3);
  for (let i = 0; i < 4; i++) {
    c.rotate(Math.PI / 2);
    form(c, (q) => blob(q, [[8, -14], [52, -54], [108, -58], [128, -20], [112, 20], [54, 18], [10, 12]]), rgba('#5a55a0', 0.72), sh(120, -60, 60, 0, kante, 0.42));
  }
  c.restore();
  // vorderer Korb: Drähte und Reif, zum Spalt hin hell
  c.save();
  const v = -20 * tief;
  c.strokeStyle = rgba('#7f7bc4', 0.62);
  c.lineWidth = 2.4;
  for (let i = 0; i < 22; i++) {
    const w = (i / 22) * 2 * Math.PI;
    c.beginPath();
    c.moveTo(x + v + 26 * b * Math.cos(w), y + 26 * Math.sin(w));
    c.quadraticCurveTo(x + v * 1.6 + 0.62 * R * b * Math.cos(w + 0.16), y + 0.62 * R * Math.sin(w + 0.16), x + R * b * Math.cos(w + 0.22), y + R * Math.sin(w + 0.22));
    c.stroke();
  }
  c.beginPath();
  c.ellipse(x + v * 0.7, y, 0.62 * R * Math.abs(b), 0.62 * R, 0, 0, 7);
  c.stroke();
  c.strokeStyle = mittel;
  c.lineWidth = 11;
  c.beginPath();
  c.ellipse(x, y, R * Math.abs(b), R, 0, 0, 7);
  c.stroke();
  c.strokeStyle = kante;
  c.lineWidth = 5;
  c.beginPath();
  c.ellipse(x - 2, y, R * Math.abs(b), R, 0, Math.PI * 0.62, Math.PI * 1.42);
  c.stroke();
  c.restore();
  form(c, ellipse(27, v), '#4a4690', sh(x + v - 30, y - 24, x + v + 8, y + 8, kante, 0.85));
}

// Der Kopf im Profil, aufrecht gemessen: Scheitel bei y = 0, Kinn bei 950, das Gesicht schaut nach +x. Ohne Züge: nur Stirn, Nase, Kinn als Umriss.
const SCHAEDEL = [[-40, 2], [130, 22], [262, 104], [338, 232], [356, 352], [340, 428], [372, 520], [428, 596], [412, 640], [370, 676], [374, 760], [362, 826], [368, 884], [326, 946], [236, 956], [96, 902], [-30, 838], [-120, 800], [-262, 770], [-372, 630], [-424, 430], [-376, 210], [-232, 62]];
const HAAR = [[286, 176], [232, 74], [120, 10], [-40, -20], [-250, 40], [-404, 200], [-452, 430], [-402, 650], [-290, 800], [-196, 812], [-130, 760], [-60, 722], [10, 690], [66, 612], [92, 500], [118, 380], [180, 262]];
const KOPF = { x: 318, y: 634, g: 0.62 };

/** Wer hier liegt: Rumpf, Hals, Kopf auf dem Kissen, das nasse Tuch und die Hand darauf. kante = Farbe des Lichts, wind 0..1, tropfen in s seit „night“ */
function wachlieger(c, t, { kante, kanteHell, warm, wind, tropfen, streif }) {
  const atem = Math.sin(t * 1.7);
  const [haut, tiefe] = ['#8d5f50', '#3b2340'];
  const [hemd, hemdDunkel] = ['#6a63a4', '#231d54'];
  // Rumpf: die Brust hebt und senkt sich
  const h = 9 * atem;
  const rumpf = [[1040, 700], [1072, 604 - h * 0.3], [1180, 548 - h * 0.7], [1350, 494 - h], [1560, 462 - h], [1800, 470 - h], [2080, 500 - h], [2090, 900], [1240, 900], [1080, 840]];
  form(c, (q) => blob(q, rumpf), hemd, sh(1500, 430, 1530, 610, kante, 0.92), sh(1500, 900, 1480, 660, hemdDunkel, 0.95), sh(2080, 0, 1500, 0, hemdDunkel, 0.6));
  c.save();
  c.strokeStyle = rgba(hemdDunkel, 0.55);
  c.lineCap = 'round';
  for (const [x0, y0, x1, y1, d] of [[1440, 560, 1560, 720, 8], [1620, 540, 1700, 760, 7], [1300, 600, 1390, 760, 6], [1800, 560, 1850, 720, 6]]) {
    c.lineWidth = d;
    c.beginPath();
    c.moveTo(x0, y0 - h * 0.7);
    c.quadraticCurveTo((x0 + x1) / 2 - 26, (y0 + y1) / 2, x1, y1);
    c.stroke();
  }
  c.restore();
  // Hals
  form(c, (q) => blob(q, [[820, 540], [900, 560], [1000, 590], [1090, 580 - h * 0.3], [1150, 640], [1150, 800], [1040, 830], [880, 800], [760, 760], [740, 620]]), haut, sh(980, 540, 984, 664, kante, 0.92), sh(960, 850, 970, 690, tiefe, 0.95));
  // Halsausschnitt vom Hemd
  form(c, (q) => blob(q, [[1098, 586 - h * 0.4], [1146, 566 - h * 0.6], [1220, 560 - h], [1240, 860], [1130, 868], [1080, 838], [1118, 760], [1126, 660]]), hemd, sh(1130, 540, 1140, 660, kante, 0.9), sh(1150, 880, 1160, 690, hemdDunkel, 0.9));
  c.save();
  c.strokeStyle = rgba('#a49ddc', 0.7);
  c.lineWidth = 5;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(1112, 582 - h * 0.4);
  c.bezierCurveTo(1146, 650, 1142, 750, 1102, 836);
  c.stroke();
  c.restore();
  streif(c, (q) => blob(q, [[900, 850], [900, 590], [1000, 594], [1090, 584 - h * 0.4], [1180, 548 - h * 0.7], [1260, 524 - h], [1260, 870]]), 0.66);

  // Kopf
  const unruhe = 0.02 * Math.sin(t * 1.1 + 0.6) + 0.012 * Math.sin(t * 2.3);
  scaled(c, KOPF.x, KOPF.y, KOPF.g, (k) => {
    k.translate(0, 430);
    k.rotate(unruhe);
    k.translate(0, -430);
    // lange Strähnen auf dem Kissen
    for (const [i, [y0, weit, tief]] of [[70, 150, 250], [190, 190, 330], [330, 150, 380]].entries()) {
      const w = 10 * Math.sin(t * 2.2 + i) * wind;
      form(k, limb([[-300 + i * 14, y0 + 90], [-390 - tief * 0.12, y0 - weit * 0.35 + w], [-430 - tief * 0.08, y0 - weit + w * 2]], [64, 40, 7]), '#141232', sh(-380, y0 - weit, -330, y0 + 40, '#3a3878', 0.5));
    }
    form(k, (q) => blob(q, SCHAEDEL), haut, sh(470, 560, 214, 580, kante, 0.95), sh(430, 480, 330, 540, kanteHell, 0.75), sh(-330, 700, 60, 640, tiefe, 0.95));
    form(k, (q) => blob(q, HAAR), '#141232', sh(330, 110, 90, 190, mixHex('#5b69b8', '#a8683c', Math.round(warm * 8) / 8), 0.75), sh(-470, 500, -240, 470, '#06071e', 0.9));
    k.save(); // Haarzüge
    k.strokeStyle = rgba('#4b4a90', 0.5);
    k.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      k.lineWidth = 7 - i * 0.6;
      k.beginPath();
      k.moveTo(170 - i * 46, 120 - i * 8);
      k.bezierCurveTo(20 - i * 60, 190 + i * 26, -120 - i * 44, 330 + i * 40, -170 - i * 42, 560 + i * 26);
      k.stroke();
    }
    k.restore();
    // Das Ohr am Haaransatz: daran erkennt man das Profil sofort
    form(k, (q) => blob(q, [[34, 492], [76, 520], [84, 572], [58, 622], [44, 676], [8, 702], [-28, 676], [-44, 610], [-40, 540], [-10, 500]]), mixHex(haut, '#a87563', 0.18), sh(120, 560, 30, 590, kante, 0.75), sh(-70, 640, 10, 610, tiefe, 0.85));
    k.save();
    k.strokeStyle = rgba(tiefe, 0.7);
    k.lineCap = 'round';
    k.lineWidth = 9;
    k.beginPath();
    k.moveTo(48, 538);
    k.bezierCurveTo(4, 512, -28, 566, -10, 628);
    k.moveTo(40, 584);
    k.bezierCurveTo(12, 574, 8, 612, 22, 640);
    k.stroke();
    k.restore();
    // Der Schopf über der Stirn: weich nach hinten gefallen, der Luftzug hebt nur die Spitzen
    for (const [i, [x0, y0, lang, dick]] of [[150, 58, 210, 34], [262, 150, 230, 30], [216, 104, 300, 36], [96, 30, 170, 30]].entries()) {
      const w = wind * (0.62 + 0.26 * Math.sin(t * 6 + i * 1.7) + 0.12 * Math.sin(t * 10.3 + i));
      const spitze = [x0 - lang * mix(0.62, 0.2, w), y0 - lang * mix(0.5, 0.74, w)];
      form(k, limb([[x0 - 70, y0 + 60], [x0 + 4, y0 - 10], [x0 - lang * mix(0.16, 0.0, w), y0 - lang * 0.4], spitze], [dick, dick * 0.9, dick * 0.55, 3]), '#141232', sh(x0 + 90, y0 - 60, x0 - 10, y0 - 20, kante, 0.4));
    }
    // Das nasse Tuch: quer über Stirn und Augen, hängt an der Schläfe herunter
    const p = 5 * Math.sin(t * 1.9);
    const tuch = [[344, 178], [386, 246], [408, 330], [404 + p, 410], [382, 478], [262, 470], [120, 436], [-40, 440], [-124, 424], [-98, 386], [-152, 350], [-116, 296], [-160, 236], [-96, 182], [60, 156], [220, 142]];
    form(k, (q) => blob(q, tuch.map(([a, b]) => [a - 34, b + 16])), rgba('#0b0b2c', 0.5));
    form(k, (q) => blob(q, tuch), '#8f9ad2', sh(430, 330, 130, 340, kanteHell, 0.96), sh(-190, 380, 30, 350, '#3f4690', 0.85));
    k.save();
    k.lineCap = 'round';
    for (const [y0, y1, bieg, d] of [[206, 232, 26, 9], [262, 282, -18, 7], [330, 334, 22, 9], [404, 384, -10, 7]]) {
      k.strokeStyle = rgba('#4a529c', 0.6);
      k.lineWidth = d;
      k.beginPath();
      k.moveTo(330, y0);
      k.bezierCurveTo(200, y0 + bieg, 40, y1 - bieg, -110, y1);
      k.stroke();
      k.strokeStyle = rgba(kanteHell, 0.22);
      k.lineWidth = d * 0.8;
      k.beginPath();
      k.moveTo(334, y0 - 9);
      k.bezierCurveTo(200, y0 + bieg - 9, 60, y1 - bieg - 9, -60, y1 - 9);
      k.stroke();
    }
    k.restore();
  }, -Math.PI / 2 - 0.045);

  // Kissen vorn: der Kopf sinkt ein
  const kissen = [[96, 760], [150, 716], [226, 742], [340, 828], [520, 872], [700, 858], [820, 806], [900, 792], [990, 826], [1024, 900], [960, 984], [700, 1012], [360, 1004], [130, 950], [76, 860]];
  form(c, (q) => blob(q, kissen), '#6f69ac', sh(700, 740, 690, 900, mixHex(kante, '#6f69ac', 0.35), 0.8), sh(500, 1030, 500, 900, '#2a2460', 0.9), sh(70, 860, 260, 850, '#2a2460', 0.7));
  c.save();
  c.strokeStyle = rgba('#2a2460', 0.55);
  c.lineCap = 'round';
  for (const [x0, y0, x1, y1, d] of [[300, 836, 250, 930, 7], [430, 884, 420, 960, 6], [770, 858, 820, 940, 7], [880, 826, 930, 890, 6]]) {
    c.lineWidth = d;
    c.beginPath();
    c.moveTo(x0, y0);
    c.quadraticCurveTo((x0 + x1) / 2 + 14, (y0 + y1) / 2, x1, y1);
    c.stroke();
  }
  c.restore();
  streif(c, (q) => { // Kissen und Laken in einem Zug
    blob(q, kissen);
    trace(q, [[950, 840], [992, 828], [1026, 846], [1064, 850], [1112, 868], [1240, 900], [2090, 900], [2220, 1300], [-300, 1300], [-300, 1020], [700, 1000]]);
  }, 1);

  // „night“: ein Tropfen löst sich vom Tuch, läuft über das Haar und fällt aufs Kissen
  const [tx, ty] = [456, 734];
  const lauf = lin(-0.35, 0.05, tropfen);
  const fall = clamp((tropfen - 0.05) / 0.42) ** 2;
  if (tropfen > 0.45) {
    const a = s2(lin(0.45, 0.9, tropfen));
    innerhalb(c, (q) => blob(q, kissen), (z) => form(z, (q) => q.ellipse(tx + 4, 884, 38 * a + 6, 15 * a + 3, 0.12, 0, 7), rgba('#37307a', 0.75 * a)));
  }
  if (lauf > 0 && fall < 1) {
    const y = mix(ty, 878, fall);
    const g = 13 * lauf;
    form(c, (q) => {
      q.moveTo(tx, y - g * (1.5 + 1.4 * Math.sin(Math.PI * clamp(fall))));
      q.bezierCurveTo(tx + g * 0.5, y - g * 0.4, tx + g, y, tx + g * 0.9, y + g * 0.45);
      q.arc(tx, y + g * 0.35, g * 0.92, 0.1, Math.PI - 0.1);
      q.bezierCurveTo(tx - g, y, tx - g * 0.5, y - g * 0.4, tx, y - g * (1.5 + 1.4 * Math.sin(Math.PI * clamp(fall))));
    }, '#c8d4ff', sh(tx + g, y - g, tx - g, y + g, '#ffffff', 0.9));
  }

  // Der Arm: Oberarm steht auf, der Unterarm kommt über das Gesicht, die Hand hält das Tuch
  const druck = 4 * Math.sin(t * 1.9);
  const [hx, hy] = [590, 300 + druck];
  const [ex, ey] = [1432 + 5 * atem, 26 - 5 * atem];
  const stufe = Math.round(warm * 8) / 8;
  const look = memo(`wach haut ${stufe}`, () => ({ ...LOOK.plum, skin: [haut, mixHex('#c6d0ff', '#ffd2a0', stufe), tiefe] }));
  form(c, limb([[1236, 690], [1330, 400 - h * 0.4], [ex, ey]], [92, 78, 66]), haut, sh(1180, 300, 1330, 350, kante, 0.75), sh(1480, 460, 1360, 400, tiefe, 0.9));
  hand(c, hx, hy, 452, { look, sleeve: false, pose: POSE.rest, yaw: 102, roll: -110, elbow: [ex, ey], l: 0.35, r: 0.2, top: 1, shade: 0.85, t });
  form(c, limb([[820, 226 + druck], [1010, 158], [1220, 86], [ex, ey]], [34, 50, 62, 60]), null, orb(1330, 176, 250, tiefe, 0.75), orb(1130, 246, 190, tiefe, 0.7), orb(960, 290, 130, tiefe, 0.55)); // die Unterseite liegt im Dunkeln
  // Ärmel und Schulter: gleiche Schatten wie der Rumpf, darum gehen sie ohne Kante ineinander über
  form(c, (q) => blob(q, [[1300, 470], [1452, 520], [1500, 640], [1480, 860], [1300, 860]]), null, sh(1330, 0, 1500, 0, hemdDunkel, 0.7));
  form(c, (q) => blob(q, [[1092, 780], [1112, 670], [1160, 566], [1216, 430 - h * 0.4], [1310, 434 - h * 0.4], [1416, 480 - h * 0.4], [1412, 600], [1390, 740], [1370, 880], [1120, 880]]), hemd, sh(1120, 480, 1290, 590, kante, 0.9), sh(1450, 640, 1330, 610, hemdDunkel, 0.6), sh(1300, 900, 1280, 660, hemdDunkel, 0.95));
  c.save(); // Saum des Ärmels
  c.strokeStyle = rgba(hemdDunkel, 0.6);
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(1208, 462 - h * 0.4);
  c.quadraticCurveTo(1320, 462 - h * 0.4, 1412, 512 - h * 0.4);
  c.stroke();
  c.restore();
}

/** An der Bettkante. warm 0..1 = der Mondstreif wird von Blauweiß zu Bernstein, erde 0..1 = er reißt als Trockenerde auf, dreh = Blick des Ventilators, wind 0..1, tropfen = s seit „night“ */
export function bettkante(ctx, t, cam, { warm, erde, dreh, wind, tropfen }) {
  const st = (a, b) => mixHex(a, b, Math.round(warm * 16) / 16);
  const [kante, kanteHell] = [st('#9db2ff', '#ffb35c'), st('#e8eeff', '#ffe6b0')];
  if (erde < 0.98) {
    layer(ctx, cam, 0.4, (c) => {
      c.drawImage(nachtvorhang(false), -240, -120, 2400, 900);
      if (warm > 0) {
        c.save();
        c.globalAlpha *= warm;
        c.drawImage(nachtvorhang(true), -240, -120, 2400, 900);
        c.restore();
      }
      form(c, [[-240, 640], [2160, 640], [2160, 1300], [-240, 1300]], '#100f36');
      halo(c, NACHTSPALT, 330, 560, st('#8ea6ff', '#ffb35c'), 0.34 + 0.03 * Math.sin(t * 1.3), { flat: 1.2 });
    });
    layer(ctx, cam, 0.62, (c) => {
      form(c, [[1500, 640], [1960, 640], [1960, 1100], [1500, 1100]], '#1b1846');
      tischventilator(c, 1668, 262, t, dreh, kante);
    });
    const glanz = 0.92 + 0.05 * Math.sin(t * 1.3);
    const streif = (c, a = 1) => {
      for (const [w, b] of [[false, 1], [true, warm]]) {
        if (b <= 0) continue;
        c.save();
        c.globalAlpha *= a * b * glanz;
        c.drawImage(nachtstreif(w), 500, 500);
        c.restore();
      }
    };
    layer(ctx, cam, 1, (c) => {
      // Matratze und Laken
      form(c, [[-300, 800], [2220, 800], [2220, 1300], [-300, 1300]], '#4b4588', sh(NACHTSPALT, 780, 300, 1100, st('#7f8ad8', '#c98d6a'), 0.55), sh(0, 1130, 0, 880, '#1c1850', 0.9), sh(2100, 900, 1400, 880, '#1c1850', 0.8));
      c.save();
      c.strokeStyle = rgba('#1c1850', 0.5);
      c.lineCap = 'round';
      for (const [x0, y0, x1, y1, d] of [[1180, 920, 1460, 1010, 8], [1320, 890, 1700, 950, 6], [120, 1010, 480, 1056, 7], [560, 1036, 700, 1090, 6], [1080, 960, 1200, 1080, 7]]) {
        c.lineWidth = d;
        c.beginPath();
        c.moveTo(x0, y0);
        c.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 - 22, x1, y1);
        c.stroke();
      }
      c.restore();
      wachlieger(c, t, { kante, kanteHell, warm, wind, tropfen, streif: (q, pfad, a) => innerhalb(q, pfad, (z) => streif(z, a)) });
    });
    // Ganz vorn, dicht an der Linse: ein Zipfel vom weggeschobenen Laken
    layer(ctx, cam, 1.55, (c) => c.drawImage(soft('zipfel', 1100, 420, (q) => {
      form(q, (z) => blob(z, [[40, 420], [160, 290], [330, 230], [520, 150], [720, 120], [900, 60], [1100, 70], [1100, 420]]), '#15133f', sh(300, 100, 420, 330, '#4a4590', 0.8));
      form(q, (z) => blob(z, [[420, 420], [560, 280], [760, 220], [980, 170], [1100, 190], [1100, 420]]), '#0d0c30', sh(600, 180, 700, 340, '#2f2b68', 0.8));
    }, 22), 1170, 806, 1100, 420));
  }
  if (erde > 0) {
    const rand = ausbreitung(erde);
    halo(ctx, 940, 760, 900, P.amber, 0.4 * Math.sin(Math.PI * clamp(erde)));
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

// ════ H.07 bis H.09 · der runde Tisch, darauf ein Tuch mit gestickter Weltkarte ════
// Der Nordpol liegt in der Mitte, Afrika uns am nächsten. So ist der Äquator ein Ring. Ganz nah sieht man Nordafrika, oben Mittelmeer und Europa.
export const RAND = 152; // Grad vom Pol bis zur Tischkante
export const AEQUATOR = 90 / RAND;
/** lon, lat → Stelle auf dem Tisch, 1 = Tischradius, y zeigt zu uns */
export const aufTisch = (lon, lat) => {
  const r = (90 - lat) / RAND;
  const w = ((lon - 18) * Math.PI) / 180;
  return [r * Math.sin(w), r * Math.cos(w)];
};
/** Die zwei Stellen, an denen es heute schon so heiß ist: der Rand der Sahara, im Westen (Mali) und im Osten (Sudan) */
export const HEISS = [[-4, 17], [33, 15.5]];
const TISCH = 760; // Radius der gemalten Decke in px
// Küsten der Welt: Natural Earth (gemeinfrei), vereinfacht, um Afrika und Europa feiner. Ringe mit | getrennt, je Punkt der Schritt zum nächsten in Zehntelgrad, zur Basis 36.
const KUESTE = '13s -3c 6 -n f -6 b -15 o -d 9 -l a 0 p -10 4 -r -7 -r -u -1p -z -g -f c -e -9 -l 4 -g c -5 i -b -2 -1 e -c -a 9 q -m -n -e o -v a -1g -8 -o -g -10 -1 -k -b -t 8 7 q -p 1j 6 -3 -4 9 8 -7 -8 j 6 p 1 -6 q i 17 b d p 7 7 6 -b 0 d c -2 -4 9 h f e 0 6 -d f 2 a r l 3 -7 9 19 -8 -a -t 1e -r h 1v|6a ga 7 -1 -9 -3 -4 -3 2 3 -3 1 1 1 -1 1|60 lu x -8 -14 -3 8 4 -f 6|6n 9v 3 1 1 -2 e -1 1 -2 5 2 -1 -3 -e -1 -3 3 -9 1 0 2 1 2|6i au 7 -4 2 -4 3 -2 -2 0 -4 4 -3 0 -4 4 -4 0|9l 9w -6 -3 2 -3 -4 0 -7 -4 -6 1 -1 3 0 1 6 1 0 2 7 0|5b g2 -3 -1 1 -3 -8 -5 2 2 -2 2 0 3 4 2|3i fi -4 -3 2 -2 -3 -1 0 -4 -2 0 -2 4 -4 0 -3 5 6 3 2 -3 1 3 3 1 4 0|2y fg 2 -3 -2 -2 -6 1 -1 2 0 1|v b2 4 -1 -4 -4 -7 3 5 3 3 1|-1e0 jv p -2 -j -4 2ri -1 b 7|167 -17 2 -c -g -8 -m 6 o 2|zd -2c -11 -j g h|14a -bc w -1 -2 -n -k -3|qt mj e -3 -7 -6 -1l 2|r5 ma o -4 -b -5 4 -5 -1r 7|sl m1 o -8 -1o -5|12x l2 1h -3 -e -5 -h 7 8 -7 -14 -3 -l 5 3 5|1c5 -9p s -r o -1 -w -13 -7 3 6 b -e 9 b m|1c3 -bh c 3 0 -7 -h -g 5 -6 -j -4 -4 -g -h -7 -q 6 19 v d l 6 3|z0 2l 6 -l -4 -9 -5 a -4 -h -g m -i -7 f g 4 -7 h i|xn 56 c -1 2 -e -b -i 4 -b k -4 3 -c -f d 0 -7 -k 6 3 8 -8 3 -3 e 6 -2|113 -7 g -q s i 1u -n x -p -9 -6 h -m n -b -v 1 -x p -n -6 c -6 -8 -5 -f 1 -a d -c -4 -6 q -17 j -2 7 -8 -a -a c j 8 -g -1 -d 8 3 5|yp a -1b -7 5 -h r 6 -k -b f -p -d -4 -9 l -3 -t -8 0 -8 t f 11 z -2 c 9|tu -1o 1f -9 j -9 2 -a -29 e -c 7|qt 1g a 0 1i -19 -4 -5 c 1 a -t d -5 -3 -r -b -1 -u r -u 1f -w u -1 7|wg 1v p -d -m -i j -q -b 1 -j -1b -d -6 -4 a -14 2 -c 19 5 5 g -6 3 d 13 n|iu l6 -1s -9 -1c -k -s 5 n 7 -2 7 1h b 1t 7 c -3|fd kd b -1 -b -d n -c -13 1 -n a i e|13o f4 j -1m -g 6 -5 -f a -d -a 3 -5 -8 -4 1s|13y c9 g 2 4 -9 -q -e -r 6 7 -8 -c -3 -1 b f 7 3 l|138 bi 8 -k -g -16 -10 -1 -b -g -a d -12 -8 k f u 1 9 i 4 -6 b 4 f h 2 i|10g 9c 8 -7 -d -j -2 i -9 4|xm 6a -3 -6 -6 h f g|ut 5k -9 -g -d 1 6 e|m8 2q j -p -c -d -8 8|dr -3g 9 -w -7 1 -p -2l -l -7 -b 5 -7 q b p -4 p 5 c z f -1 a|-j8 -en 14 -k -1v 1 g 1 -2 9 f -8 -c 5 8 5 -b 2|-mq 6g 24 -u -z -3 5 7 -1a l -u -9|5t ma 1r -3 -17 -7 -1a 7|4o m7 1a -c -m -3 -p -i -r 9 t 4 -w 1 v 7 -11 -5 -o g 13 0 h -8 -5 7|2o bd 2 -4 -2 -2 0 -b -5 0 -1 -2 -4 -1 -2 3 1 6 -3 b 5 0 5 4|2n bw 1 -6 -4 -8 -4 2 -2 8 2 2 5 1 1 3|4c am -5 -7 2 -4 -2 -4 -6 1 -4 3 -f 5 -2 2 3 4 2 -2 5 2 4 -2|-zc e2 h -3 m -j -1a h 4 5 -8 2|-k0 5h k 0 g -c -u -9 -p 4 -5 6 l 0 -b c|-ds -2 c -1 -4 -b -h -4 -1 f|-v g9 -9 -5 1 -2 -2 -2 k 1 3 -2 -8 -9 -7 -2 6 -1 -7 -3 -4 1 c -1 9 -4 5 -9 b -6 -1 -1 3 -4 -8 1 4 0 6 -4 1 -1 -4 -3 b 1 6 -2 0 -3 -1 -4 -4 -3 -4 -1 1 -1 -5 -1 a -1 0 -2 -c -4 -g 1 -6 -3 -a 1 -4 -1 -3 -4 -5 2 -9 -4 -5 1 e b b 0 7 5 -9 -3 -9 2 1 1 -3 0 -5 -1 -3 1 0 2 a 4 2 2 -1 4 -6 -1 4 3 9 2 3 0 0 1 4 -1 -4 2 3 6 -4 0 -4 4 1 3 5 2 -k -2 -2 2 5 5 -2 4 3 0 -2 3 -4 -3 1 3 -3 -2 -2 -6 -1 -1 2 5 -1 3 4 7 -5 -3 -4 2 4 2 -2 0 3 3 -2 2 2 1 -1 2 1 2 4 0 -2 2 1 1 3 1 0 3 h 0 2 0|-20 fb b 1 4 -4 -2 -2 3 1 1 -2 -2 0 1 -2 -7 -3 3 -b -5 -6 2 -1 -7 0 -b -4 -3 1 0 -2 -9 -2 -5 0 3 2 -6 -1 5 3 -7 -1 4 3 -5 1 6 1 -1 1 3 1 8 2 -b -1 a 6 -c 2 0 1 4 1 -2 1 3 1 -3 1 0 2 -2 2 g -1 -1 1 5 3 -7 1 4 2 1 2 6 2 0 -3 4 4 3 -2|-1e0 j6 1b -d c -f -4 9 8 0 13 -a -u -4 6 -7 -a -7 -1g c -1 9 -c -2 -3 -b 2ry -1 -1h -3 11 -3 e -g -5 -5 -l 5 -1u -s -j 6 -1e -7 -f -i c -3 1 -g -c -1 0 -d -k -6 -1 -b -f -1 -i -k -b 16 4 f 25 16 5 e c 1 -a 3 -16 -l 1 d -w -2 -s -j 9 -6 -13 -3 9 4 -q 5 -1y -6 -21 -17 f -3 -1 -8 a 5 -4 -8 p 8 g -a -6 -2 7 -9 -e -12 -1a -1a -n -b -e 6 -16 -z i -r -2 -j -r -9 1 z -j 3 9 6 -c d -w -d 6 n -14 -j d -j 10 2 -z -q r -u -j 1 j -a -h -7 j -3 -5 -g -p -m 5 -7 -v -p -m -6 -8 8 0 -9 -v -9 -1 -a -4 c -d 4 -j -9 -b -k w -10 6 -s -4 -d -t -b 5 -6 -8 4 4 -6 -b -8 -1 f -15 q 1 7 -a 0 -7 -15 b -l s -j b -13 -u f -c z -i i 6 z -c 1d -9 8 -e -h -7 8 -5 -5 -2 y -y 16 -4 -i -2 7 -j -9 -2 8 -b -l -1t -1a -5 -1i -n -m -16 2c -2 1h -9 5 -2 -b -d -5 -h g f 8 -d -3 -c a -5 1 -3 9 -5 1 0 3 -4 4 -2 -1 4 -1 -i -2 -6 2 -5 0 -1 -2 -l -1 -9 3 -1 -1 -e 1 -h 4 -3 a -3 3 -6 0 -d -6 -b 2 -a 6 -2 3 -a 3 -e n -5 -2 -6 3 2 2 -2 0 -2 -5 -8 0 1 -4 -1 0 -3 -2 4 0 7 -h e -a -2 0 2 -4 -1 -3 7 -c 0 6 2 6 3 2 2 -3 1 -8 -3 -5 1 -1 -1 -2 3 0 2 -3 3 0 5 2 f 0 n m 0 -e 2 -5 6 -6 g -4 6 -8 4 -2 0 -2 -d -j -3 0 0 2 -3 -4 -2 -5 1 -7 -a -2 -4 -8 -9 -2 -4 -8 -a 0 -f -5 -4 -3 0 -5 -s -b -7 -5 -7 -1 -c -5 -b -2 -7 -5 -b -2 -4 1 -3 6 1 4 -4 c -2 3 1 1 0 c -5 9 -6 6 -9 i -b 6 -4 6 -3 9 1 7 -6 b -6 5 -4 1 -3 5 0 5 -k r -6 1 4 f -8 -i -a 8 -6 e -2 -4 3 -7 8 -a 5 -d c -l 6 -6 -3 -1 2 -9 c -9 0 -4 4 -5 -2 -1 1 -9 3 -d b -7 4 -a 3 -c 5 -8 1 4 3 -5 a -4 5 -6 5 -4 2 -4 7 -4 3 -4 -1 -4 -8 -5 7 1 b -b 6 -1 9 4 8 -1 8 5 h 1 a 2 7 5 5 -2 -3 -e 2 2 2 -2 -5 -1 -1 -9 -s -1d -k -k -n -g -h -j -6 -9 -4 -1 -m -15 9 -13 9 -7 0 -1c -1o -16 9 -18 -r -f -5 -u -13 -14 -10 -g -1c -6 -g 6 -2 p -w 1i -5 13 -r 18 0 m k 14 -f 1l 8 2 -8 0 -t 13 1 1 -2 1 -3 5 3 -3 2 0 -2 1 0 2 -2 0 -4 7 2 -1 4 3 1 7 4 -3 2 2 -5 1 -2 3 3 0 0 5 -2 0 4 8 1 c -3 7 1 1 0 2 -3 -2 -4 2 -1 5 -2 1 -1 -2 0 3 -3 1 0 -3 -a -1 -2 2 1 -2 -3 -1 -1 3 1 -3 -3 1 0 -2 -3 0 0 1 -2 -1 -6 5 -1 5 1 2 -3 0 3 1 -4 0 -7 7 -9 1 2 2 -4 -2 -k -3 -4 -3 -6 0 -n -a -c 3 2 0 -2 2 -1 -2 -b 2 -9 -1 2 -1 -8 -1 -g -6 -g 7 -c a -e a -8 3 0 4 -4 0 -4 6 4 2 -3 0 0 2 1 1 -6 6 0 4 -7 3 -2 6 -1 -1 -2 3 -1 -2 -1 3 -1 -1 -2 2 0 3 3 1 -3 0 -1 2 4 2 -8 -2 0 1 -4 2 1 1 -6 3 4 1 -4 0 1 8 3 -1 a 2 -a -1 -4 5 2 1 -2 0 -4 6 -3 2 4 1 5 8 6 m -2 b -3 4 2 1 -1 0 2 7 -7 9 -2 -2 2 a 5 7 6 c -2 -1 1 1 a 9 5 g 8 4 7 c f 5 9 7 8 9 1 4 -3 3 1 7 5 7 1 5 7 7 g 7 a i 5 1 3 -4 5 -3 c 0 4 2 2 -3 9 0 a 6 9 1 3 4 a 3 d 1 c 3 a 0 5 -3 c 5 4 -2 5 2 5 -2 i 4 1 -2 4 1 2 -5 6 4 1 -2 -6 -6 6 -b -a -a 2 -5 4 0 0 -2 3 1 2 -4 b -3 a 0 j -5 5 -a l -5 b -6 7 1 4 4 2 3 -3 7 2 4 5 4 a 3 f -3 2 -4 g -2 3 -5 7 1 9 -1 n -7 d 7 6 0 1 1 4 -1 4 0 2 -2 -2 2 -1 -2 3 -2 1 2 4 -2 g 2 5 6 9 n 4 3 -2 b 2 4 -2 3 4 5 -2 1 -6 -3 -7 2 -a -6 -9 -2 -g 8 -6 1 -2 -6 -7 -1 -5 1 -2 4 -7 1 -2 -2 -6 1 7 3 -9 0 2 2 -4 5 1 3 -9 3 1 3 3 -3 4 2 -3 2 2 2 -3 4 2 3 -8 -1 1 5 5 4 a -1 2 2 1 -1 a 0 -2 1 2 1 8 1 -7 2 0 3 m -1 a 6 b 3 g 1 3 -4 8 0 3 -4 4 1 g -5 a 2 9 -1 b 4 4 5 -4 8 -f 8 -c 8 -l 9 3 1 -2 1 2 0 3 -1 4 1 0 2 3 4 6 1 -7 5 7 1 -1 1 9 2 -1 3 -h -2 -7 -4 -a -1 -7 -5 2 2 -1 1 -3 -2 1 -5 5 -4 b 1 -2 -3 -9 0 -g -7 -5 2 2 5 -b 3 c 5 -1 2 -b 0 -7 2 2 1 -4 2 8 -1 2 1 -6 0 -2 6 1 -5 -4 0 1 1 -8 -2 -6 -7 -6 -2 1 -4 -1 -5 -6 0 1 2 -2 0 0 -4 -3 -3 0 -8 -5 -1 -2 -2 0 -5 -4 -2 5 -5 2 -4 9 -4 -1 -2 -f 0 -d -9 1 2 5 3 -7 0 -2 2 -8 2 -d -3 1 -3 4 -3 -6 2 2 -3 -5 3 3 -3 -3 0 -1 2 -4 2 0 2 -3 -1 0 -5 7 -8 -1 -1 0 2 -3 0 2 -3 -5 -1 7 -2 7 -6 0 -4 -5 3 -5 -1 5 -5 -3 -1 -5 2 5 -b -5 4 -3 -3 -3 5 -2 -3 -3 4 1 3 -6 5 3 3 4 1 b -3 3 2 -8 2 -d 0 -3 5 3 0 0 1 -3 0 -5 3 -4 7 -5 3 2 f -a 6 -g 6 7 -1 -8 5 -9 1 -8 7 3 1 -5 3 -1 5 -4 2 -2 0 -4 -5 -4 7 3 1 -2 2 -d -4 -1 -2 3 -2 -3 -3 2 -5 c -6 4 -9 5 -5 7 -3 a 0 -3 -4 l -8 5 -5 -2 -4 -4 5 -a 2 -4 -8 6 -3 1 -4 -6 -2 -1 -4 -4 -5 -5 1 6 9 -5 b -8 2 -1 5 -5 -1 2 1 -5 1 -3 4 -7 1 -e a -5 1 1 1 -7 5 -3 9 -e 5 -8 -5 -7 -2 -c -6 -k 5 -8 -4 -3 -4 3 -5 -1 0 0 -4 -b -6 -b -2 -3 -3 2 -1 -3 -1 -9 -b 1 -4 4 -3 -7 -5 -3 -5 1 -2 -9 -2 -6 -7 -m 0 -8 -3 -4 -4 -4 2 -4 4 2 3 -2 -1 -5 5 -9 -3 -c 0 2 4 -1 a 2 0 -5 0 -1 3 5 4 -3 -4 -4 0 1 6 6 8 1 9 -2 8 0 3 2 2 -1 0 0 3 -2 0 1 2 -3 2 0 2 f 6 6 -2 d 0 d -2 9 1 g -2 5 3 3 a 1 1 -1 0 1 8 6 -5 -3 5 -4 2 2 0 -1 6 -7 2 -3 4 0 4 4 -1 -8 1 1 2 -4 1 -f 2 -4 2 4 2 -3 1 4 0 -5 1 0 1 f 3 5 -3 d 2 -5 a 6 0 2 -3 9 -1 6 1 -3 1 1 2 c 4 4 8 g 5 8 0 -7 1 8 0 -3 1 2 0 -3 2 1 1 5 4 3 6 7 4 d 1 4 -1 -1 1 1 3 4 0 4 0 2 -3 1 2 2 -2 1 5 6 0 6 -3 -8 3 -1 4 -3 0 4 2 -3 3 0 5 -6 3 1 a 5 -1 2 2 3 0 1 3 -2 0 -3 -3 -5 1 3 3 8 1 6 4 6 1 -1 -1 0 -4 -2 -2 0 -4 5 -1 1 -1 -5 -1 -2 -4 -3 -1 1 0 -4 -3 1 -2 -2 -3 5 -3 -1 -2 b -1 -1 -4 5 -1 c 6 b -3 3 -4 6 -2 0 2 -7 1 -1 2 6 -2 i 4 b 4 a 1 5 -1 -4 0 3 -3 7 0 5 2 1 3 7 2 4 5 -5 -6 6 -1 -2 h 7 a 9 1 a -7 8 3 -1 5 2 6 -7 0 -3 3 2 1 -3 1 1 3 k 4 o -2 2 4 2 -1 8 3 a -1 -4 3 -6 0 -5 2 -1 3 -k -3 1 2 -8 -3 -s -5 2 2 -3 2 -4 -2 1 4 -c 2 0 5 2 5 -3 4 0 3 -2 3 4 3 13 l -8 9 -j 0 -d -6 -6 -e -p -9 2 -1 -6 0 1 -3 -6 -1 2 -3 -2 -3 1 -2 -3 0 -1 -1 1 -9 8 -1 8 -5 2 -3 -a -4 6 0 -3 -3 -d -4 -8 -1 7 -1 -2 -1 1 -2 -2 -4 -1 -7 -5 -9 -c 0 -6 -4 1 -3 -1 -1 -9 -1 -4 1 1 3 -5 6 3 0 -1 1 2 1 0 1 -5 3 -a c 0 2 -2 1 -1 6 3 1 -6 1 -2 6 -4 -8 -6 1 1 -1 -c -7 -a -3 -9 1 1 2 -b 3 0 4 5 -1 3 1 -5 1 5 5 -c -4 1 4 9 2 -5 1 4 3 4 2 0 -2 5 3 -8 -2 -b -7 1 5 5 0 -4 1 -2 2 5 3 -5 -1 -1 4 i 1 2 -1 0 1 6 1 -3 1 1 1 -2 -2 -6 1 -2 -2 -d 1 -1 2 3 1 -4 2 0 2 i 0 -e 0 -2 3 8 2 7 0 -5 0 3 2 b -1 6 2 -d 0 2 3 c 0 4 -2 0 8 s 2 -i 0 x f -8 1 j 9 -9 -1 6 7 h 3 -a 1 c 0 -6 7 d -1 t i 16 3 e a a -2 -8 -7 v 9 1 -8 6 7 l -5 -l -3 9 -4 n 3 b -9 s 1 1f -f 2 -9 -p -7 -1w b s -c 3 -g o -6 7 3 -c b t -6 6 2 -6 8 o 9 j -5 1 n -9 4 q -2 8 -7 -i -4 g -6 21 m 7 0 -c -7 1m 7 6 -6 c 6 -7 6 7 2 24 -f 6 7 -m 6 4 b -7 4 s j l -1 d -2 -9 -c 8 -5 -1 -k a -5 -l -i -p 1 v -5 r f -4 6 7 5 12 -d -d 2 1 b -13 3 5 e -c 8 j 7 -2 7 8 -2 1 -d x -4 -u a p 5 1a -7 -9 -b 8 3 1 -8 4 g -r 8 -2 b 1r 3 -b -5 9 -3 -8 4 h 3 -i 8 c 6 1r 9 1q -3 -6 7 r -1 -6 6 w 7 j -3 -j -3 w -2 -a -4 1b 2 s -8 -2g -v 1g c r -1 7 -d 4 a 2c -7 k 9 1a -7 -7 -6 9 -4 -g 3 x -h h c 21 -4 -6 5 8 2 -b 1 h 6 1o -6 -g -6 17 5 -5 -5 z -9 1q 1 m -d 0 -b n c 1b 0 q -9 0 d 2m -b|e3 d1 -e -4 -1 -2 -5 -2 0 -2 -b -3 -1 1 0 -2 -8 -a 6 -4 2 -5 1 3 -1 -9 2 -3 i -j 9 -5 -8 -1 -2 -9 -2 -3 -2 1 -1 -7 2 -7 a -3 8 -6 9 -2 k 3 -1 0 3 -1 -1 l -2 3 -5 1 0 3 4 -1 -1 4 -5 1 0 -2 -3 6 2 6 2 -2 8 -2 5 1 -1 1 4 1 0 2 -6 4 -3 6 -8 -1 -2 -3 1 -5 -4 7 1 9 -d 4 0 3 -5 7 -5 2 1 2 b -1 -5 4 4 5 i -1 -4 3 3 6 1 5 -3 3 -8 -2 -9 3|-4b ie 9 2 -5 -3 f -b -1f -g -14 4 b 8 -o 3 m 5 -r 1 l 4 -5 5 i -b 9 8|ey 3i 7 0 -8 -3 -4 2 2 2|fm 7h -2 -2 -7 -1 5 2 0 1|6d gc -4 -1 -4 2 5 2|7q 9z -1 3 5 2 -1 -3|7c ax 2 -3 -1 0 -4 1 2 1 -5 0|-4j 7w -4 -4 -2 3 8 3|-3y 7u -3 -1 6 6 0 -4|-4a 7t 0 -3 -4 1 1 3|2f 12 2 -2 -2 -4 -2 1|-1m fn -5 0 2 2 -2 1 2 0 3 -1|-d gt 2 -1 -2 -5 0 3 -4 1 3 0 -2 2|-1q g8 -4 -3 2 -1 -7 -2 2 1 -2 1 1 2 3 0 -1 1 6 2|-1p fz 0 -2 4 0 -2 -3 -9 4 4 3|4l fn -1 0 0 3 7 7|3t f4 -3 -2 -2 3 2 2|36 f9 4 -2 -8 1 1 1|-o2 jq i 0 -b a g 0 -e 7 e 1 -c 3 13 6 d -9 -6 -9 10 8 l -3 -7 -7 g 3 -7 -8 y 3 -a -7 j 3 -7 -a m 7 8 -3 -h -5 t -2 -l -3 q -2 -q -4 28 -n -m -7 -1 -a -i 9 a 5 -17 -1 17 -p -8 1 1 -c -12 c q -j -1e c -k f -1b -1 7 a i -7 j 7 -8 7 m b -p h -j -3 9 5 -5 5 -t 9 3 -6 -l -3 -27 8 -7 6 o -1 -r 5 6 g 16 7 -h -a h -e|-jb n2 2a -7 -22 -a 13 1 -1n -9 -e -4 f 0 -8 -3 -1j -3 o -4 -15 0 16 -4 -15 -d -w 1 11 -6 -r -7 -2g 6 r 4 -a 6 1f 1 -1d 3 1m 8 -q 0 -l d 1o -7 -p 7 1p 6 -i 1 i 4 -2a -9 -d 2 v 4 -18 -4 -f 2 17 4 -1w 3 1w 8 1j -5 -u 5 p 5|-q7 jy r -g -d -5 p -2 -8 -2 a -a 9 a d -5 -3 -9 9 -7 p g -6 a v -2 b -9 -d -3 b -d -j -7 -h 5 c -7 -s 3 7 -4 -f -8 -13 7 18 -8 -b -a -r -6 -t 5 u -8 -p -9 -g -j -2 -e 7 -8 b 4 4 -i m 3 1g -l u 0 6 -t p -e -4 5 8 -1 5 b -d o w h -4 e -g 9 c d -9 8 7 8 -6 7 18 2 16 -f -2 -9 -a -1 e -7 -9 -5 i -1 -6 -8 u 5 f j g -g -6 -4 9 2 -7 -5 k -a -c -2 m -a -3 -7 w -5 -t -d t 9 1 -7 d 0 -3 -a 6 -3 -18 -j -1s -1 -w -k -d 3 a -8 -17 -m 2g 12 c -9 -o -4 k -3 -6 -6 8 -9 z -9 -19 -i -6 a r 9 -f 0 3 5 -16 -d -m -n b -6 -15 -5 -9 -n -6 9 5 -e -9 -c 0 n -7 -2 3 -c -7 8 7 -i -a 2 i -f -4 9 -8 -5 9 -4 -c -3 6 -7 -18 -o -6 -c e -18 -5 -g -6 -1 -g o 0 e -d c -d -4 -r a -n -4 b -d -1a a -s -d -c -c 7 -f -8 -y k -12 18 -3 b p y 6 -j -1l 13 1 g -8 -5 -13 i -o u 6 n -g e r 12 i 0 -y 1 k h 5 -2 7 j -h 1q 2 -8 -6 j -7 -5 -a p -7 1 -d 7 4 8 -d y 3 q -h d -t -s -s i 7 5 -b b 3 -3 -a m l r -b 0 -f d 8 y -5 19 -n 7 -i -5 -m -10 -10 -3 -1d -i -17 -25 -y -1 -w -w -z e h -7 4 -t -1b -10 2 -4 k -3 -i i -r -f -e -15 -4 -1 -l -r 0 1 -c e -6 -e 0 7 -3 -d -k -k -b i -i -l -l -b 0 6 -2 -b -e b -7 -o -5 -5 -b -b 5 c 6 -j -4 g 6 -p 0 -3 5 i -2 -q g d -2 -8 7 8 6 -8 g c -1 -d 4 4 9 -e 1 h d 2 -c b k -6 4 a r -c -3 -5 7 8 j -5 j m 1a b 3z -1j 12 -1i 2r g l -d 4 9 u c 4 i r -d 16 6 0 -g 9 -e -i -1c r -j z -13 6 -u n -l -6 -1x q -l h -3 q -z u 0 9 -19 1f -b 3 3 -h 1g -1v -6 -6 -l j -3 e -q f 9 0 1 7 -h e -i z -v d -j t a 6 -f -1 -7 9 -8 13 5 y 8 0 -9 1 -6 l j -3 2 -a -3 n -i 6 -2 9 -s 3 a 5 -b 0 b 4 -3 7 -b -a 0 b -b 6 d -2 -6 6 -i -2 7 i -4 -4 0 8 -5 -c -5 e -b -5 5 6 -j a -4 d -f 9 3 -c -b 8 -8 0 9 -5 -5 -3 -w d 4 5 -1b 0 -11 c -6 -c -x -8 3 f n 2 -5 6 -y -c -c -b 8 -4 -1f -r -1c -d 1m r 7 g -1h -5 2 l -k -9 -f 7 i 4 -q 8 i f z 5 -6 7 6 4 -1g -2 -8 6 7 1 -j 4 10 9 z -4 -e 7 m -5 -1u k 2v u 5w -r -6 4 f 6 1d 4 -10 -e 1f j p -c 9 8 3 -8 m 4 1z -9 a -5 -b -6 1e 2 s -g -7 e n 8 -q 0 30 -a -b 8 8 1 i -3 -4 -7 a -5 -a 0 6 -4 3 e l 6 -c 2 c 6 -r 4 -4 d|-rs kj t -1 -d -8 j -3 -1 -9 -q -4 -z d q 2 -e 6|-nl i5 1a -f -1x -2 e m|-m3 kh y -8 -11 -1 -a 9|-r5 l9 4 -b -7 -4 -1c 6 i 2 -8 7|-sq m1 18 -d -1m 4 e 3 -k 6|-pj mj 1x -i -u -3 -8 -8 -13 2 -f 6 t 4 -12 -1 7 4 -o 4 p 1 -l 1 p 3 -g 2 d 5|-q7 ld 1e -6 -l -1 p -7 1v 3 s -9 -3e -2 -f h -12 3|-w4 li -g -b -1l -2|-u3 l5 r -2 -4 -8 -1t -7 -i 3 w 6 -1t 0 p 4 -l -1 m 3 -h 1 h 5 1n -a -c 9 f 4|-pw km s -4 -1c -i -4 h|-r2 jc l -8 -15 1|-vt k6 19 4 m -e 5 3 -9 d h 0 k -l 10 -d -p -1 g -5 -b -4 -12 6 -1s -9 -15 g 1k 2 -1o 3 -7 4 u 5 -11 3 o d n 2|-x9 kl 17 -6 -1g -k -p -4 -r 9 k i -9 5|-ff eb -d -j 6 5 8 -a i 2 -5 -9 b 2 -9 -6 a 1 -2 -e -b 2 0 a -g -a a 8 -19 -1 n y|-8c n8 16 -3 -1q -3 2v -3 -2a -6 2e 0 -i -d z 8 2a -1 -2g -f c -8 -l -5 -6 -a y -8 -17 -2 r -6 4 -9 -r -1 t -8 -r 3 -3 -5 h -6 -1d 4 7 -4 -s -4 1k -2 -3 -8 -n 9 -l -3 j 2 -3 -6 v -6 -5 -3 7 1 3 -a -1k b e -4 -y -8 1w -4 -16 -d -1m -3 -n -k -1k -8 -9 -6 9 -5 -e -2 b -6 -o -a 8 -8 -i -l -l 8 1 6 -n -4 -b 8 5 5 -f 4 5 5 -h a c 2 -e 0 g 5 -9 5 -9 -a -6 b e 5 -n 2 m 9 -o -7 c 7 -e 5 w 1 -v 0 p 9 -i 2 r 6 -8 0 8 8 -16 7 12 -3 -n 8 c 5 -g -1 -3 8 -3 -9 -g 1 9 d -12 s -2q 4 -c 3 e 3 -v 4 1d 5 -1t 6 1y a g 9 -s 3 1u f 12 -5 -r 6 1c 4 9 -7 6 6 z -4 -e 5 9 1 1h -7 4 7 -d 2 16 1 -1c 3';
/** Küstenringe auf dem Tisch, dicht genug für die runden Breitenkreise */
export const kuesten = () => memo('karte kuesten', () => KUESTE.split('|').map((ring) => {
  const zahl = ring.split(' ').map((s) => parseInt(s, 36));
  let [lon, lat] = [0, 0];
  const ecken = [];
  for (let i = 0; i < zahl.length; i += 2) {
    lon += zahl[i] / 10;
    lat += zahl[i + 1] / 10;
    ecken.push([lon, lat]);
  }
  return ecken.flatMap(([a, b], i) => {
    const [c0, d] = ecken[(i + 1) % ecken.length];
    const c = c0 - a > 180 ? c0 - 360 : c0 - a < -180 ? c0 + 360 : c0; // über die Datumsgrenze kurz herum
    const n = Math.max(1, Math.ceil(Math.hypot(c - a, d - b) / 3));
    return Array.from({ length: n }, (_, k) => aufTisch(mix(a, c, k / n), mix(b, d, k / n)));
  });
}));
/** Ist dort Land? Einmal als Maske gemalt, dann nur noch abgelesen */
const landmaske = () => memo('karte maske', () => {
  const g = 2400;
  const [, c] = canvas(g, g);
  c.fillStyle = '#fff';
  c.beginPath();
  for (const ring of kuesten()) {
    ring.forEach(([x, y], i) => (i ? c.lineTo((x + 1) * g / 2, (y + 1) * g / 2) : c.moveTo((x + 1) * g / 2, (y + 1) * g / 2)));
    c.closePath();
  }
  c.fill('evenodd');
  const { data } = c.getImageData(0, 0, g, g);
  const land = new Uint8Array(g * g);
  for (let i = 0; i < land.length; i++) land[i] = data[i * 4 + 3] > 127 ? 1 : 0;
  return (x, y) => land[Math.round((y + 1) * g / 2) * g + Math.round((x + 1) * g / 2)] === 1;
});
const REIHE = 0.0031; // Abstand der Stichreihen
const STICH = 0.0118; // Länge eines Stichs
const WINKEL = [-0.5, 0.35, 1.05, -1.1, 0.05];
/** Alle Stiche der Karte: [x, y, Winkel, Ton 0..1, Länge]. Flächen in Feldern, jedes in seiner Richtung gestickt, dazu der umstickte Küstenrand. */
export const stiche = () => memo('karte stiche', () => {
  const land = landmaske();
  const r = prng(4242);
  const felder = Array.from({ length: 150 }, (_, i) => [2 * r() - 1, 2 * r() - 1, i % WINKEL.length, r()]);
  const feld = (x, y) => {
    let [nah, wer] = [9, felder[0]];
    for (const f of felder) {
      const d = (f[0] - x) ** 2 + (f[1] - y) ** 2;
      if (d < nah) [nah, wer] = [d, f];
    }
    return wer;
  };
  const flaeche = [];
  WINKEL.forEach((w, k) => {
    const [co, si] = [Math.cos(w), Math.sin(w)];
    const n = Math.ceil(1 / REIHE);
    for (let j = -n; j <= n; j++) {
      const versatz = ((((j * 2) % 5) + 5) % 5) / 5;
      for (let a = -1 + versatz * STICH; a < 1; a += STICH) {
        const [x, y] = [a * co - j * REIHE * si, a * si + j * REIHE * co];
        if (x * x + y * y > 0.93 || !land(x, y)) continue;
        const f = feld(x, y);
        if (f[2] !== k) continue;
        const halb = STICH * 0.42;
        if (!land(x + halb * co, y + halb * si) || !land(x - halb * co, y - halb * si)) continue;
        flaeche.push([x, y, w + 0.09 * (r() - 0.5), clamp(0.2 + 0.4 * f[3] + 0.4 * r()), STICH * (0.84 + 0.16 * r())]);
      }
    }
  });
  const rand = kuesten().flatMap((ring) => {
    const lang = ring.reduce((summe, p, i) => summe + Math.hypot(p[0] - ring.at(i - 1)[0], p[1] - ring.at(i - 1)[1]), 0);
    const dicht = resample(ring, Math.max(6, Math.round(lang / 0.0052)));
    return dicht.map(([x, y], i) => {
      const [nx, ny] = dicht[(i + 1) % dicht.length];
      return [(x + nx) / 2, (y + ny) / 2, Math.atan2(ny - y, nx - x) + 0.42, 0.9, 0.0082];
    });
  });
  return { flaeche, rand };
});
/** Malt Stiche in ein Bild, m = px je Tischradius: Schatten im Tuch, Faden, Lichtkante */
function sticke(c, liste, m, dick, farbe) {
  c.lineCap = 'round';
  const zug = (dx, dy, breite, ton) => {
    c.lineWidth = breite;
    for (const [x, y, w, hell, l] of liste) {
      const f = ton(hell, x, y);
      if (!f) continue;
      const [ax, ay] = [Math.cos(w) * l * 0.5 * m, Math.sin(w) * l * 0.5 * m];
      c.strokeStyle = f;
      c.beginPath();
      c.moveTo(x * m - ax + dx, y * m - ay + dy);
      c.lineTo(x * m + ax + dx, y * m + ay + dy);
      c.stroke();
    }
  };
  zug(0.0006 * m, 0.0011 * m, dick * m, farbe.schatten);
  zug(0, 0, dick * 0.9 * m, farbe.faden);
  zug(-0.0002 * m, -0.0005 * m, dick * 0.32 * m, farbe.glanz);
}
const stufig = (a, b, n = 8) => {
  const liste = Array.from({ length: n + 1 }, (_, i) => mixHex(a, b, i / n));
  return (u) => liste[Math.round(clamp(u) * n)];
};
const LEINEN = (() => {
  const [faden, glanz] = [stufig('#8390c8', '#dcdff2'), stufig('#b3bdec', '#fbf8ee')];
  return { schatten: () => '#0b1140', faden, glanz };
})();
/** Das Gewebe: Kette und Schuss, einmal drüber, einmal drunter. pitch = Fadenabstand in px */
const gewebe = (pitch) => memo(`gewebe ${pitch}`, () => {
  const [bild, c] = canvas(pitch * 2, pitch * 2);
  for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
    const [x, y, quer] = [i * pitch, j * pitch, (i + j) % 2];
    c.fillStyle = rgba('#050a30', 0.34);
    c.fillRect(x, y, pitch, pitch);
    c.fillStyle = rgba(quer ? '#7d90e6' : '#5a6ccc', quer ? 0.26 : 0.2);
    if (quer) c.fillRect(x, y + pitch * 0.14, pitch, pitch * 0.62);
    else c.fillRect(x + pitch * 0.14, y, pitch * 0.62, pitch);
  }
  return bild;
});
/** Das nachtblaue Tuch ohne Karte, Ursprung in der Tischmitte, m = px je Tischradius */
function maleTuch(c, m, pitch, webung) {
  form(c, circlePts(0, 0, m, 240), '#18226a', orb(0, -0.16 * m, 1.26 * m, '#3550b8', 0.8), sh(0, m, 0, 0.45 * m, '#0d1448', 0.6), (q) => {
    q.save();
    q.globalAlpha *= webung;
    q.fillStyle = q.createPattern(gewebe(pitch), 'repeat');
    q.fillRect(-m, -m, 2 * m, 2 * m);
    q.restore();
  });
  // Breitenkreise und Längen als Vorstich, ein Faden, der auf- und abtaucht
  c.strokeStyle = rgba('#7488dc', 0.42);
  c.lineWidth = 0.0026 * m;
  c.lineCap = 'round';
  c.setLineDash([0.011 * m, 0.012 * m]);
  for (const lat of [60, 30, -30]) {
    c.beginPath();
    c.arc(0, 0, ((90 - lat) / RAND) * m, 0, 7);
    c.stroke();
  }
  for (let i = 0; i < 12; i++) {
    const w = (i * Math.PI) / 6;
    c.beginPath();
    c.moveTo(0.1 * m * Math.cos(w), 0.1 * m * Math.sin(w));
    c.lineTo(0.94 * m * Math.cos(w), 0.94 * m * Math.sin(w));
    c.stroke();
  }
  c.setLineDash([]);
  // Borte
  c.strokeStyle = rgba('#8fa4ee', 0.5);
  c.lineWidth = 0.004 * m;
  for (const r of [0.955, 0.985]) {
    c.beginPath();
    c.arc(0, 0, r * m, 0, 7);
    c.stroke();
  }
  for (let i = 0; i < 180; i++) {
    const w = (i / 180) * 2 * Math.PI;
    form(c, circlePts(0.97 * m * Math.cos(w), 0.97 * m * Math.sin(w), 0.0058 * m, 10), i % 2 ? '#8fa4ee' : '#4458b0');
  }
}
const FEIN = 1.5; // Dichte der ganzen Decke
const decke = () => art('tischdecke', 2 * TISCH + 20, 2 * TISCH + 20, (c) => {
  c.translate(TISCH + 10, TISCH + 10);
  maleTuch(c, TISCH, 3, 0.75);
}, FEIN);
const lichter = () => art('tisch stickerei', 2 * TISCH + 20, 2 * TISCH + 20, (c) => {
  c.translate(TISCH + 10, TISCH + 10);
  const { flaeche, rand } = stiche();
  sticke(c, flaeche, TISCH, 0.0028, LEINEN);
  sticke(c, rand, TISCH, 0.0034, LEINEN);
}, FEIN);
// Der Ausschnitt für die Nahaufnahme: Afrika, Mittelmeer, Europa, groß gemalt
const NAH = { m: 3600, x: -0.5, y: 0.12, w: 1.0, h: 0.56 };
const nahbild = (name, malen) => art(name, NAH.w * NAH.m, NAH.h * NAH.m, (c) => {
  c.translate(-NAH.x * NAH.m, -NAH.y * NAH.m);
  malen(c);
}, 1);
const imAusschnitt = ([x, y]) => x > NAH.x - 0.01 && x < NAH.x + NAH.w + 0.01 && y > NAH.y - 0.01 && y < NAH.y + NAH.h + 0.01;
const tuchNah = () => nahbild('tuch nah', (c) => maleTuch(c, NAH.m, 9, 1));
const sticheNah = () => nahbild('stiche nah', (c) => {
  const { flaeche, rand } = stiche();
  sticke(c, flaeche.filter(imAusschnitt), NAH.m, 0.0028, LEINEN);
  sticke(c, rand.filter(imAusschnitt), NAH.m, 0.0036, LEINEN);
});
/** Die Stiche rings um eine heiße Stelle, vom Glimmen angeleuchtet: nur sie sind warm */
const WARM = 0.15;
const warmeStiche = (i) => art(`warme stiche ${i}`, 2 * WARM * NAH.m, 2 * WARM * NAH.m, (c) => {
  const [mx, my] = aufTisch(...HEISS[i]);
  c.translate((WARM - mx) * NAH.m, (WARM - my) * NAH.m);
  const { flaeche, rand } = stiche();
  const nah = ([x, y]) => Math.hypot(x - mx, y - my) < WARM - 0.012;
  const licht = (x, y) => (1 - Math.hypot(x - mx, y - my) / WARM) ** 1.7;
  const [faden, glanz] = [stufig('#a85a2a', '#ffc46a'), stufig('#d98a40', '#fff1c0')];
  const farbe = {
    schatten: (_, x, y) => rgba('#2a1026', Math.round(licht(x, y) * 10) / 10),
    faden: (hell, x, y) => rgba(faden(0.3 * hell + 0.9 * licht(x, y)), clamp(Math.round(licht(x, y) * 26) / 16)),
    glanz: (hell, x, y) => rgba(glanz(0.3 * hell + 0.9 * licht(x, y)), clamp(Math.round(licht(x, y) * 26) / 16)),
  };
  sticke(c, flaeche.filter(nah), NAH.m, 0.0028, farbe);
  sticke(c, rand.filter(nah), NAH.m, 0.0036, farbe);
}, 1);
/** Eine angesengte Stelle: verkohlter Faden, glimmender Saum, ein dünner Rauchfaden. g = px je Tischradius, an 0..1 */
function glutstelle(ctx, t, i, sx, sy, g, k, an) {
  if (an <= 0) return;
  const atem = 1 + 0.09 * Math.sin(t * 2.1 + i * 2) + 0.05 * Math.sin(t * 5.3 + i);
  const [mx, my] = [WARM * g, WARM * g * k];
  const nah = lin(700, 2000, g);
  halo(ctx, sx, sy, mix(96, 0.085 * g, nah) * an * atem, P.amber, mix(0.95, 0.5, nah) * an, { flat: mix(0.75, k, nah) });
  if (nah > 0) {
    ctx.save();
    ctx.globalAlpha *= clamp(an * atem) * nah;
    ctx.drawImage(warmeStiche(i), sx - mx, sy - my, 2 * mx, 2 * my);
    ctx.restore();
  }
  const r = 0.0125 * g * an;
  const zack = Array.from({ length: 40 }, (_, j) => {
    const w = (j / 40) * 2 * Math.PI;
    const l = r * (1 + 0.2 * Math.sin(w * 3 + i * 2) + 0.13 * Math.sin(w * 7 + 1 + i) + 0.07 * Math.sin(w * 13 + i));
    return [sx + l * 1.25 * Math.cos(w), sy + l * k * Math.sin(w)];
  });
  if (nah > 0) {
    ctx.save();
    ctx.globalAlpha *= nah;
    form(ctx, (c) => blob(c, zack.map(([x, y]) => [sx + (x - sx) * 1.75, sy + (y - sy) * 1.75])), null, orb(sx, sy, r * 2.3, '#3a1420', 0.95)); // Sengrand
    const p = memo(`fransen ${i}`, () => {
      const z = prng(60 + i);
      return Array.from({ length: 26 }, (_, j) => [(j / 26) * 6.283 + 0.2 * z(), 0.7 + 0.9 * z(), z()]);
    });
    ctx.lineCap = 'round';
    for (const [w, l, phase] of p) { // einzelne Fäden stehen vom Loch ab und glimmen an der Spitze
      const glimmt = 0.45 + 0.55 * Math.sin(t * (1.6 + phase) + phase * 6.3) ** 2;
      const [co, si] = [Math.cos(w) * 1.25, Math.sin(w) * k];
      ctx.strokeStyle = rgba(P.amber, 0.9 * glimmt);
      ctx.lineWidth = 0.0019 * g;
      ctx.beginPath();
      ctx.moveTo(sx + r * 0.95 * co, sy + r * 0.95 * si);
      ctx.lineTo(sx + r * (0.95 + 0.62 * l) * co, sy + r * (0.95 + 0.62 * l) * si);
      ctx.stroke();
    }
    ctx.restore();
  }
  form(ctx, (c) => blob(c, zack), mixHex('#160a18', '#ffcf80', Math.round((1 - nah) * 8) / 8), orb(sx + 0.2 * r, sy, r * 0.9, '#e0762c', 0.6 * nah * atem));
  ctx.save();
  ctx.beginPath();
  blob(ctx, zack);
  ctx.strokeStyle = P.amber;
  ctx.lineWidth = 0.0042 * g * an;
  ctx.stroke();
  ctx.strokeStyle = P.g0;
  ctx.lineWidth = 0.0017 * g * an;
  ctx.stroke();
  ctx.restore();
  if (nah > 0) { // Rauch: ein Faden, der steigt, sich weiter oben kräuselt und vergeht
    const hoch = 0.135 * g * lin(0.2, 1, an);
    const n = 30;
    const wo = (v) => [sx + g * (0.013 * v * Math.sin(v * 6.4 - t * 1.7 + i * 2.4) + 0.006 * v * Math.sin(v * 13 - t * 2.6 + i) + 0.014 * v * v), sy - r * 0.3 - hoch * v];
    ctx.save();
    ctx.globalAlpha *= nah * an;
    for (const [dick, a, seite] of [[1, 0.3, 0], [0.42, 0.5, 0.0022]]) { // ein breiter Schleier, darin der dichte Faden: dunkel, denn die Stiche dahinter sind hell
      const mitte = Array.from({ length: n + 1 }, (_, j) => [wo(j / n), g * dick * (0.0022 + 0.0125 * (j / n) ** 0.9), j / n]);
      const verlauf = ctx.createLinearGradient(0, sy - r * 0.3, 0, sy - r * 0.3 - hoch);
      verlauf.addColorStop(0, rgba('#5a2a34', 0));
      verlauf.addColorStop(0.1, rgba('#4a2438', a));
      verlauf.addColorStop(0.5, rgba('#2b2350', a * 0.8));
      verlauf.addColorStop(1, rgba('#2b2350', 0));
      ctx.fillStyle = verlauf;
      ctx.beginPath();
      blob(ctx, [...mitte.map(([[x, y], b, v]) => [x - b + seite * g * v, y]), ...mitte.toReversed().map(([[x, y], b, v]) => [x + b + seite * g * v, y])], { k: 0.8 });
      ctx.fill();
    }
    ctx.restore();
  }
}
const raum = () => memo('tisch raum', () => plate(W + 200, H + 200, (x, y) => {
  const d = Math.hypot((x - 1060) / 1200, (y - 560) / 700);
  return 0.12 + 0.5 * Math.exp(-((d * 1.15) ** 2));
}, [[0, '#080d30'], [0.35, '#151e5c'], [1, '#3f52b4']], { grain: 0.24, seed: 81 }));

// Ganz nah liegt das Tuch im Dunkeln, nur die Glut macht Licht
const nachtrand = () => memo('karte nacht', () => plate(W + 40, H + 40, (x, y) => {
  const d = Math.hypot((x - 1010) / 1120, (y - 640) / 640);
  return clamp(0.12 + 0.88 * lin(0.3, 1.25, d));
}, [[0, '#070a2a', 0.1], [1, '#050722', 0.86]], { grain: 0.3, seed: 83 }));

/** Der Brand: von zwei Glutpunkten am Rand der Sahara aus läuft er in beide Richtungen um den Äquator. phi in rad (0 … π + 0.7), glut 0..1 */
function brandring(c, t, phi, glut, fein = 1) { // fein < 1: so nah, dass die Glutränder schmaler werden
  if (phi <= 0.02) return;
  const laerm = memo('brand laerm', () => {
    const r = prng(303);
    return Array.from({ length: 12 }, () => r() * 6.28);
  });
  // Erst brennt es an beiden Stellen für sich, die Fronten laufen aufeinander zu, treffen sich und ziehen gemeinsam weiter
  const stellen = HEISS.map(([lon]) => ((18 - lon) * Math.PI) / 180);
  const eins = s2(lin(0.5, 1.5, phi));
  const spanne = (stellen[0] - stellen[1]) / 2;
  if (phi < spanne) {
    for (const w of stellen) brandstueck(c, t, phi, glut, fein, laerm, w - phi, w + phi, (x) => Math.abs(x - w), 1);
  } else {
    const fern = (x) => mix(Math.min(...stellen.map((w) => Math.abs(x - w))), Math.abs(x), eins);
    brandstueck(c, t, phi, glut, fein, laerm, Math.max(-Math.PI, mix(stellen[1] - phi, -phi, eins)), Math.min(Math.PI, mix(stellen[0] + phi, phi, eins)), fern, 1 - eins);
  }
}
function brandstueck(c, t, phi, glut, fein, laerm, von, bis, fern, anfang) {
  c.save();
  c.globalAlpha *= lin(0.02, 0.16, phi);
  const mitte = Math.PI / 2; // Afrika, unten
  const n = Math.max(24, Math.round((220 * (bis - von)) / (2 * Math.PI)));
  const breite = (w) => s2(clamp((phi - fern(w)) / 0.62));
  const zack = (w, k) => 0.5 + 0.28 * Math.sin(w * 5 + laerm[k]) + 0.16 * Math.sin(w * 13 + laerm[k + 1]) + 0.1 * Math.sin(w * 31 + laerm[k + 2] + t * 0.25);
  const aussen = [];
  const innen = [];
  for (let i = 0; i <= n; i++) {
    const w = mix(von, bis, i / n);
    const b = breite(w);
    const [co, si] = [Math.cos(mitte + w), Math.sin(mitte + w)];
    const kern = AEQUATOR - mix(0.055 * Math.max(0, 1 - Math.abs(w) / 0.9) * (1 - s2(lin(0.4, 1.6, phi))), 0.107 * Math.max(0, 1 - Math.max(0, Math.abs(w - 0.06) - 0.32) / 0.9), anfang);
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
    linie(kante, 0.13 * fein, '#c9742c', 0.16 * glut * atem);
    linie(kante, 0.075 * fein, P.amber, 0.26 * glut * atem);
    linie(kante, 0.04 * fein, P.amber, 0.55 * glut);
  }
  form(c, [...aussen, ...innen.toReversed()], '#150c18', (q) => {
    // Glutnester in der Asche
    const r = memo('brand nester', () => {
      const p = prng(17);
      return Array.from({ length: 260 }, () => [p() * 2 * Math.PI - Math.PI, p(), p(), p()]);
    });
    for (const [w, tiefe, gross, phase] of r) {
      if (w < von || w > bis) continue;
      const rr = AEQUATOR + (tiefe - 0.55) * 0.2;
      const an = (0.35 + 0.65 * Math.max(0, Math.sin(t * 1.3 + phase * 6.28))) * glut * lin(0, 0.5, phi - fern(w));
      q.fillStyle = rgba(gross > 0.7 ? P.g1 : '#e08a3c', 0.85 * an);
      q.beginPath();
      q.arc(rr * Math.cos(mitte + w), rr * Math.sin(mitte + w), 0.0022 + 0.0046 * gross, 0, 7);
      q.fill();
    }
  });
  for (const kante of [aussen, innen]) {
    linie(kante, 0.0165 * mix(1, fein, 0.6), '#ff9d42', 0.95 * mix(0.35, 1, glut));
    linie(kante, 0.0075 * mix(1, fein, 0.6), P.g0, glut);
  }
  c.restore();
}

/** Ein gewebtes Etikett, mit zwei Stichen neben die heiße Stelle genäht. x, y = die Stelle, g = Größe, auf 0..1 = klappt nach rechts auf, zeile 0..1 = zweite Zeile */
export function etikett(ctx, x, y, g, { auf, zeile }) {
  const [b, h, dx, dy] = [566, 148, 100, -74];
  scaled(ctx, x, y, g, (c) => {
    // der Faden von der Stelle zum Etikett
    c.save();
    c.strokeStyle = P.amber;
    c.lineWidth = 5;
    c.lineCap = 'round';
    c.setLineDash([17, 13]);
    c.beginPath();
    c.moveTo(62, 0);
    c.lineTo(62 + (dx - 62) * clamp(auf * 3), 0);
    c.stroke();
    c.restore();
    const w = b * s2(lin(0.2, 1, auf));
    if (w < 4) return;
    c.save();
    c.beginPath();
    c.rect(dx - 30, dy - 30, w + 70, h + 90);
    c.clip();
    const rand = [[dx, dy], [dx + w, dy - 3], [dx + w, dy + h + 2], [dx, dy + h]];
    form(c, rand.map(([px, py]) => [px + 12, py + 16]), rgba('#050722', 0.6));
    form(c, rand, '#8d7fa8', sh(dx - 60, 0, dx + 640, 0, '#ffdca0', 0.96), sh(0, dy + h + 30, 0, dy + h * 0.45, '#5a4a80', 0.45));
    c.beginPath();
    c.rect(dx, dy - 4, w, h + 8);
    c.clip();
    c.strokeStyle = rgba('#5a3a4a', 0.55);
    c.lineWidth = 3;
    c.setLineDash([12, 9]);
    c.strokeRect(dx + 11, dy + 11, b - 22, h - 22);
    c.setLineDash([]);
    type(c, 'TODAY', dx + 30, dy + 74, { size: 64, color: '#2a1838', sp: 2 });
    type(c, 'DANGEROUSLY HOT ON AVERAGE', dx + 31, dy + 118, { size: 27, font: 'sans', weight: 700, sp: 1.9, color: '#2a1838', a: zeile });
    c.restore();
  });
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
  const fall = v.fall ?? 260;
  const nah = s2(lin(2150, 2900, rx)); // so nah, dass nur noch Tuch zu sehen ist
  if (rx < 2700) tischdecke(ctx, t, v, fall);
  const deckt = (bild, a) => {
    if (a <= 0) return;
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.translate(cx, cy);
    ctx.scale(rx, ry);
    if (bild === 'ganz' || bild === 'licht') ctx.drawImage(bild === 'ganz' ? decke() : lichter(), -(TISCH + 10) / TISCH, -(TISCH + 10) / TISCH, 2 * (TISCH + 10) / TISCH, 2 * (TISCH + 10) / TISCH);
    else ctx.drawImage(bild === 'tuch' ? tuchNah() : sticheNah(), NAH.x, NAH.y, NAH.w, NAH.h);
    ctx.restore();
  };
  if (nah < 1) deckt('ganz', 1);
  deckt('tuch', nah);
  if (v.licht > 0 && nah < 1) deckt('licht', v.licht);
  if (v.licht > 0) deckt('stiche', nah * v.licht);
  const nacht = s2(lin(1500, 3000, rx));
  if (nacht > 0) {
    ctx.save();
    ctx.globalAlpha *= nacht;
    ctx.drawImage(nachtrand(), -20, -20);
    ctx.restore();
  }
  // die zwei heißen Stellen von heute
  if (v.punkte) {
    for (const [i, ort] of HEISS.entries()) {
      const [x, y] = aufTisch(...ort);
      glutstelle(ctx, t, i, cx + x * rx, cy + y * ry, rx, k, v.punkte[i]);
    }
  }
  if (v.phi > 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(rx, ry);
    brandring(ctx, t, v.phi, v.glut, clamp(1100 / rx));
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
/** Der Schatten des Tischs und die hängende Decke mit ihren Falten */
function tischdecke(ctx, t, { cx, cy, rx, k }, fall) {
  const ry = rx * k;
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
}

/** Der Zusammenstoß der drei Scheiben: Funken aus zwei Berührungsstellen, das Licht läuft über ihre Ränder und über das Tuch. u = s seit dem Stoß, scheiben = [{ x, y, r }], tuchY = Höhe des Tuchs */
export function stossfunken(ctx, t, u, scheiben, tuchY, flach, rand = true) { // rand: false = ohne das Licht, das um runde Scheiben läuft
  if (u < -0.02 || u > 1.5) return;
  const blitz = lin(-0.02, 0.07, u) * Math.exp(-3.1 * Math.max(0, u));
  for (const [i, j] of [[0, 1], [1, 2]]) {
    const [a, b] = [scheiben[i], scheiben[j]];
    const [kx, ky] = [(a.x + b.x) / 2, (a.y + b.y) / 2];
    // Licht über dem Tuch, es breitet sich aus
    halo(ctx, kx, tuchY, 300 + 620 * lin(0, 0.7, u), P.c1, 0.85 * blitz, { flat: flach * 1.3 });
    halo(ctx, kx, ky, 330, P.c1, 0.9 * blitz);
    // Randlicht: läuft von der Berührungsstelle in beide Richtungen um beide Scheiben
    for (const m of rand ? [a, b] : []) {
      const w0 = Math.atan2(ky - m.y, kx - m.x);
      const vorn = 3.1 * (1 - (1 - lin(0, 0.62, u)) ** 2);
      const spur = Math.max(0, vorn - 1.5);
      ctx.save();
      ctx.lineCap = 'round';
      for (const [dick, farbe, al] of [[22, P.c2, 0.3], [9, P.c1, 0.8], [4, P.c0, 1]]) {
        ctx.strokeStyle = rgba(farbe, al * (1 - lin(0.4, 0.95, u)) * lin(-0.02, 0.05, u));
        ctx.lineWidth = dick;
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r * 0.985, w0 + s * spur, w0 + s * Math.max(vorn, 0.02), s < 0);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    // Funken: fliegen nach oben und unten aus der Fuge, werden langsamer und fallen
    const p = memo(`funken ${i}`, () => {
      const z = prng(700 + i);
      return Array.from({ length: 34 }, (_, k) => [(k % 2 ? 1 : -1) * (Math.PI / 2) + 1.5 * (z() - 0.5), 420 + 900 * z(), 0.45 + 0.75 * z(), z()]);
    });
    ctx.save();
    ctx.lineCap = 'round';
    for (const [w, v, dauer, z] of p) {
      const wo = (s) => { const d = (v * (1 - Math.exp(-3.4 * s))) / 3.4; return [kx + d * Math.cos(w), ky + d * Math.sin(w) + 300 * s * s]; };
      const s = Math.max(0, u);
      if (s >= dauer || u <= 0) continue;
      const rest = 1 - s / dauer;
      const [x1, y1] = wo(s);
      const [x0, y0] = wo(Math.max(0, s - 0.07));
      ctx.strokeStyle = rgba(z > 0.45 ? P.c0 : P.c1, rest ** 0.7);
      ctx.lineWidth = (3 + 5 * z) * rest ** 0.5;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }
    ctx.restore();
    if (blitz > 0.3) form(ctx, circlePts(kx, ky, 40 * (blitz - 0.3), 24), P.c0);
  }
}

// ════ H.10, H.11 · der Topf auf dem Bogen Papier, die drei Nischen ════
const halle = () => memo('halle', () => plate(W + 200, H + 200, (x, y) => {
  const d = Math.hypot((x - 100 - 700) / 1000, (y - 100 - 300) / 560);
  if (y - 100 > 640) return clamp(0.1 + 0.16 * lin(1100, 640, y - 100) + 0.24 * Math.exp(-((d * 1.2) ** 2)));
  return 0.12 + 0.5 * Math.exp(-((d * 1.25) ** 1.8));
}, [[0, '#060820'], [0.3, '#12133f'], [0.6, '#3b2b55'], [1, '#9a6238']], { grain: 0.28, seed: 91 }));

export const NISCHEN = [{ wer: 'claude', x: 1345, y: 318, r: 86 }, { wer: 'gemini', x: 1545, y: 318, r: 86 }, { wer: 'astra', x: 1745, y: 318, r: 86 }];

/** Der große Bogen Papier unter dem Topf, vorn rechts mit freier Ecke. rollt 0..1 = diese Ecke rollt sich hoch: dünne Kante, helle Rückseite, darunter der dunkle Boden */
export function papierboden(c, t, { licht = 1, rollt = 0, teil = 'alles' } = {}) { // teil: 'bogen' oder 'rolle' zeichnet nur diesen, damit etwas dazwischen stehen kann
  const hinten = 652 + 3 * Math.sin(t * 0.6);
  const ecke = [1932, 1000]; // vorn rechts, sie rollt sich
  const oben = [1868, hinten + 4];
  const [vl, hl] = [[-150, 1022], [110, hinten]];
  // Faltlinie: schneidet die vordere und die rechte Kante. p = wie weit sie in den Bogen hineingelaufen ist
  const p = clamp(rollt);
  const vorn = [mix(ecke[0], 1330, p), mix(ecke[1], 1006, p)];
  const rechts = [mix(ecke[0], 1880, p), mix(ecke[1], 742, p)];
  const bogen = p > 0.004 ? [hl, oben, rechts, vorn, vl] : [hl, oben, ecke, vl];
  if (teil !== 'rolle') {
  form(c, bogen.map(([x, y]) => [x + 16, y + 24]), rgba('#04051a', 0.6));
  if (p > 0.004) form(c, [vorn, rechts, [ecke[0] + 16, ecke[1] + 14]], '#191642', sh(vorn[0] - 40, vorn[1] - 60, ecke[0] + 60, ecke[1], '#04051a', 0.85)); // was unter dem Bogen lag
  form(c, bogen, '#c9b995', sh(760, 700, 2000, 760, '#7d7296', 0.9), sh(500, 1040, 520, 760, '#6d5f7c', 0.75), sh(560, 640, 640, 820, '#fff0c8', 0.75 * licht));
  // die Kante: man sieht, wie dünn er ist
  c.save();
  c.lineCap = 'round';
  c.strokeStyle = '#fff3d4';
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(...hl);
  c.lineTo(...oben);
  c.lineTo(...(p > 0.004 ? rechts : ecke));
  c.stroke();
  c.strokeStyle = '#efe0ba';
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(...(p > 0.004 ? vorn : ecke));
  c.lineTo(...vl);
  c.stroke();
  c.restore();
  }
  if (p <= 0.004 || teil === 'bogen') return;
  // Der hochgerollte Teil: gespiegelt über die Faltlinie und angehoben
  const [dx, dy] = [rechts[0] - vorn[0], rechts[1] - vorn[1]];
  const u = ((ecke[0] - vorn[0]) * dx + (ecke[1] - vorn[1]) * dy) / (dx * dx + dy * dy);
  const fuss = [vorn[0] + u * dx, vorn[1] + u * dy];
  const spitze = [fuss[0] + (fuss[0] - ecke[0]) * 0.62 - 40 * p, fuss[1] + (fuss[1] - ecke[1]) * 0.62 - 108 * p];
  const l = 74 * p; // Rundung der Rolle, sie steht rechts über die Faltlinie hinaus
  const rolle = (q) => {
    q.moveTo(vorn[0], vorn[1]);
    q.bezierCurveTo(vorn[0] + 1.1 * l, vorn[1] - 0.4 * l, mix(vorn[0], spitze[0], 0.35) + 0.4 * l, mix(vorn[1], spitze[1], 0.5), spitze[0], spitze[1]);
    q.bezierCurveTo(mix(spitze[0], rechts[0], 0.4), mix(spitze[1], rechts[1], 0.3) - 0.1 * l, rechts[0] - 0.2 * l, rechts[1] - 0.9 * l, rechts[0], rechts[1]);
    q.bezierCurveTo(rechts[0] + 0.5 * l, rechts[1] + 1.2 * l, vorn[0] + dx * 0.62 + 1.1 * l, vorn[1] + dy * 0.62 + 1.0 * l, vorn[0] + dx * 0.4 + 0.8 * l, vorn[1] + dy * 0.4 + 0.7 * l);
    q.quadraticCurveTo(vorn[0] + dx * 0.16 + 0.6 * l, vorn[1] + dy * 0.16 + 0.4 * l, vorn[0], vorn[1]);
  };
  // Schatten der Rolle auf dem Bogen, das Licht kommt aus dem Topf links oben, also fällt er nach rechts vorn; auf dem Papier bleibt nur ein schmaler Rand
  form(c, [vorn, [spitze[0] - 46 * p, spitze[1] + 74 * p], rechts], rgba('#4a3f66', 0.42));
  form(c, rolle, '#fbf0d2',
    sh(spitze[0] - 60, spitze[1] - 30, fuss[0] + 10, fuss[1] - 10, '#fffdf2', 0.9),
    sh(fuss[0] + 0.95 * l, fuss[1] + 0.9 * l, fuss[0] - 0.7 * l, fuss[1] - 0.75 * l, '#8d7a86', 0.95));
  c.save();
  c.strokeStyle = '#fffdf2';
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(vorn[0], vorn[1]);
  c.bezierCurveTo(vorn[0] + 1.1 * l, vorn[1] - 0.4 * l, mix(vorn[0], spitze[0], 0.35) + 0.4 * l, mix(vorn[1], spitze[1], 0.5), spitze[0], spitze[1]);
  c.bezierCurveTo(mix(spitze[0], rechts[0], 0.4), mix(spitze[1], rechts[1], 0.3) - 0.1 * l, rechts[0] - 0.2 * l, rechts[1] - 0.9 * l, rechts[0], rechts[1]);
  c.stroke();
  c.restore();
}
/** Eine Faltlinie im Papier, aus der gleich ein Wandschirm aufsteht. zug 0..1 = wie weit sie gezogen ist */
export function faltlinie(c, x, zug, a = 1) {
  if (zug <= 0 || a <= 0) return;
  const [breit, y] = [104, 676];
  c.save();
  c.globalAlpha *= a;
  c.lineCap = 'round';
  for (const [dy, farbe, dick] of [[5, '#5d5276', 6], [0, '#fff6dc', 4]]) {
    c.strokeStyle = farbe;
    c.lineWidth = dick;
    c.beginPath();
    c.moveTo(x - breit, y + 16 + dy);
    c.lineTo(x - breit + 34 * clamp(zug * 4), y + 16 - 14 * clamp(zug * 4) + dy);
    if (zug > 0.25) c.lineTo(x - breit + 34 + 140 * clamp((zug - 0.25) / 0.5), y + 2 + dy);
    if (zug > 0.75) c.lineTo(x + breit - 34 + 34 * clamp((zug - 0.75) * 4), y + 2 + 14 * clamp((zug - 0.75) * 4) + dy);
    c.stroke();
  }
  c.restore();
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
  if (!v.ohneSpiegel && (v.rein > 0 || v.dy > -1100)) {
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
