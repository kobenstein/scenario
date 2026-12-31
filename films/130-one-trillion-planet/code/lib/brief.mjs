// Film #130: DER BRIEF vom Stromanbieter und DEIN HANDSCHUHFACH. Wird in Akt 4 gebaut und kann später wieder auftauchen.
//
//   briefblatt(c, p)    das aufgefaltete Blatt, Ursprung oben in der Mitte, 1040 breit, 1400 hoch      umschlag(c, …)   der Umschlag mit dem Leitungsmast
//   handschuhfach(…)    das Armaturenbrett mit der Klappe                                              kleinbrief(c, …) der Brief klein, wie er im Fach liegt
import { blob, clamp, form, H, halo, layer, limb, lin, LOOK, memo, mix, orb, P, plate, rgba, s2, scaled, sh, trace, type, W } from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { kasten, kreis, oval, rund, schere, strich, stufe, wuerfel } from './s4b_teile.mjs';
import { mast } from './s5b_teile.mjs';

export const TINTE = '#24305c';
export const GRUEN = '#7fae7c';
const zeile = (c, x, y, b, dick = 13, farbe = rgba(TINTE, 0.5)) => strich(c, [[x, y], [x + b, y]], farbe, dick);

/** Der geschlossene Umschlag, Ursprung in der Mitte */
export function umschlag(c, b = 700) {
  scaled(c, 0, 0, b / 700, (q) => {
    form(q, kasten(-350 + 18, -220 + 24, 700, 440), rgba('#14102c', 0.45));
    form(q, kasten(-350, -220, 700, 440), P.paper, sh(-360, -230, 60, 60, '#fffaf0', 0.8), sh(380, 240, 100, 40, '#b39c88', 0.7));
    mast(q, -250, -60, 120, TINTE, '#8fa4dc');
    zeile(q, -180, -120, 150, 12);
    zeile(q, -180, -88, 96, 12);
    form(q, rund(190, -180, 120, 96, 6), '#e8c98a', sh(180, -190, 270, -120, '#fff0c8', 0.7));
    form(q, kreis(250, -132, 30), '#c98f4a');
    form(q, rund(-60, 10, 350, 150, 10), rgba('#c9d4e4', 0.7), sh(-60, 10, 100, 120, '#ffffff', 0.7));
    zeile(q, -24, 56, 190, 15, rgba(TINTE, 0.7));
    zeile(q, -24, 92, 250, 15, rgba(TINTE, 0.7));
    zeile(q, -24, 128, 140, 15, rgba(TINTE, 0.7));
  });
}

export const BLATT = { b: 1040, h: 1400, schnitt: 1086 };
/** p: { faltet 0..1 (klappt auf), titel1 0..1, titel2 0..1, halme 0..1, balken 0..1, mehr 0..1, nein 0..1 } */
export function briefblatt(c, t, p) {
  const { b, h, schnitt } = BLATT;
  const f = p.faltet ?? 1;
  c.save();
  c.beginPath();
  c.rect(-b, -100, 2 * b, 100 + h * mix(0.34, 1, s2(f)) + (f >= 1 ? 100 : 0));
  c.clip();
  form(c, kasten(-b / 2 + 20, 26, b, h), rgba('#14102c', 0.42));
  form(c, kasten(-b / 2, 0, b, h), P.paper, sh(-b / 2 - 40, -40, 60, 500, '#fffaf0', 0.75), sh(b / 2 + 80, h, 60, h * 0.55, '#bda68e', 0.6));
  for (const y of [h * 0.34, h * 0.67]) { strich(c, [[-b / 2, y], [b / 2, y]], rgba('#a08c80', 0.5), 3); }
  mast(c, -390, 236, 176, TINTE, '#8fa4dc');
  type(c, 'YOUR POWER COMPANY', -296, 176, { size: 38, font: 'sans', weight: 700, sp: 6, color: TINTE });
  zeile(c, -296, 214, 330);
  type(c, 'STARTING NEXT MONTH', 0, 390, { size: 66, align: 'center', color: TINTE, sp: 3, a: p.titel1 });
  type(c, 'GREEN ELECTRICITY', 0, 516, { size: 122, align: 'center', color: '#2f6a4c', a: p.titel2 });
  // drei Zeilen Kleingedrucktes werden Halme im Wind
  const w = wuerfel('halme', 901, 200);
  const u = clamp(p.halme);
  for (let z = 0; z < 3; z++) zeile(c, -430, 590 + z * 48 + (174 - z * 48) * s2(u), mix([860, 800, 620][z], 860, u), 13, rgba(TINTE, 0.45 * (1 - 0.72 * u)));
  if (u > 0) for (let i = 0; i < 70; i++) {
    const x = -426 + i * 12.4;
    const hoch = (70 + 110 * w[i]) * s2(lin(0.25 * w[i + 70], 0.6 + 0.4 * w[i + 70], u));
    if (hoch < 3) continue;
    const wind = 22 * Math.sin(t * 2.1 - i * 0.16) + 14;
    form(c, limb([[x, 760], [x + wind * 0.25, 760 - hoch * 0.55], [x + wind, 760 - hoch]], [4.5, 4, 1]), ['#5f9468', '#7fae7c', '#a4c48c'][i % 3], sh(x - 8, 600, x + 4, 700, '#e4ecb4', 0.5));
  }
  // der Preis: letztes Jahr und jetzt, ein bisschen länger. Keine Beträge, die Quelle nennt keine
  type(c, 'LAST YEAR', -430, 868, { size: 32, font: 'sans', weight: 700, sp: 4, color: TINTE, a: p.balken });
  type(c, 'FROM NOW ON', -430, 958, { size: 32, font: 'sans', weight: 700, sp: 4, color: TINTE, a: p.balken });
  if (p.balken > 0) {
    form(c, kasten(-110, 836, 430 * p.balken, 42), '#8f9ac4', sh(-160, 830, 100, 880, '#d4dcf4', 0.6));
    form(c, kasten(-110, 926, 430 * p.balken, 42), '#8f9ac4', sh(-160, 920, 100, 970, '#d4dcf4', 0.6));
    if (p.mehr > 0) { form(c, kasten(320, 926, 74 * p.mehr, 42), P.g3, sh(320, 920, 380, 960, P.g1, 0.8)); halo(c, 357, 947, 90, P.g2, 0.4 * p.mehr); }
  }
  // der Abschnitt zum Abtrennen
  for (let i = 0; i < 27; i++) strich(c, [[-504 + i * 39, schnitt], [-504 + i * 39 + 21, schnitt]], TINTE, 6);
  type(c, 'NO THANKS', -430, schnitt + 146, { size: 124, color: '#6a2f6c', a: p.nein });
  type(c, 'KEEP THE OLD KIND', -426, schnitt + 206, { size: 36, font: 'sans', weight: 700, sp: 5, color: TINTE, a: p.nein });
  if (p.nein > 0) strich(c, kasten(256, schnitt + 64, 128, 128), rgba(TINTE, p.nein), 9, { zu: true });
  c.restore();
}
/** Der Brief, wie er im Handschuhfach oder in der Hand zu sehen ist: Mast, grüne Zeile. Ursprung in der Mitte, b breit */
export function kleinbrief(c, b, { hell = 1 } = {}) {
  scaled(c, 0, 0, b / 400, (q) => {
    form(q, kasten(-200, -270, 400, 540), stufe('#8f86a0', P.paper, hell), sh(-210, -280, 40, 0, '#fffaf0', 0.7 * hell), sh(220, 290, 40, 60, '#a88f86', 0.6));
    mast(q, -140, -160, 86, TINTE, '#8fa4dc');
    zeile(q, -90, -200, 170, 11);
    form(q, kasten(-150, -120, 300, 26), '#4f8f68');
    for (let i = 0; i < 5; i++) zeile(q, -150, -56 + i * 36, [300, 270, 290, 220, 260][i], 9);
    for (let i = 0; i < 11; i++) strich(q, [[-190 + i * 36, 160], [-190 + i * 36 + 19, 160]], TINTE, 4);
    zeile(q, -150, 212, 150, 15, rgba('#6a2f6c', 0.8));
  });
}

// ════ 4.03 bis 4.08 · auf der Fußmatte ════
const dielen = () => memo('brief dielen', () => plate(W + 300, H + 500, (x, y) => 0.08 + 0.66 * Math.exp(-(Math.hypot((x - 1110) / 940, (y - 260) / 640) ** 2)) - 0.05 * ((x % 260) < 8), [[0, '#241a38'], [0.35, '#5a4250'], [0.65, '#a8785a'], [0.85, '#e0ac74'], [1, '#ffdc9c']], { grain: 0.4, seed: 902 }));
/** p: { …briefblatt, da 0..1 (Umschlag rutscht herein), blattY = oberer Rand des Blatts auf dem Schirm, offen 0..1, schere [x, y, winkel, auf] | null, hand [x, y, zu 0..1] | null } */
export function mattenbild(ctx, t, cam, p) {
  layer(ctx, cam, 1, (c) => {
    c.drawImage(dielen(), -150, -200);
    for (let i = 0; i < 9; i++) strich(c, [[-60 + i * 260, -200], [-60 + i * 260, 1400]], rgba('#241a38', 0.5), 5);
    // Licht fällt durch die Tür von oben
    form(c, kasten(330, -200, 1260, 190), '#fff0c8');
    form(c, [[330, -10], [1590, -10], [1800, 1200], [120, 1200]], rgba('#ffe9b8', 0.16));
    // die Matte: schlicht, dunkel, mit Borsten
    form(c, rund(300, 90, 1320, 860, 22), '#3a3f6c', sh(300, 80, 700, 420, '#8f94c4', 0.5), sh(1640, 980, 1200, 700, '#1c1c44', 0.7));
    strich(c, kasten(344, 134, 1232, 772), rgba('#c9b48c', 0.8), 9, { zu: true });
    const w = wuerfel('borsten', 903, 260);
    for (let i = 0; i < 120; i++) strich(c, [[320 + 1280 * w[i], 110 + 820 * w[i + 120]], [320 + 1280 * w[i] + 9, 110 + 820 * w[i + 120] - 15]], rgba('#aab0dc', 0.3), 4);
    // deine Schuhspitzen
    for (const d of [-1, 1]) { const x = 960 + d * 110; const y = 1090 + 260 * p.offen; form(c, (q) => blob(q, [[x - 62, y + 120], [x - 66, y], [x - 40, y - 84], [x, y - 104], [x + 40, y - 84], [x + 66, y], [x + 62, y + 120]]), '#1c2050', sh(x - 70, y - 100, x + 10, y, '#7f8fd8', 0.8)); }
    if (p.offen < 1) {
      c.save();
      c.translate(960 + 24 * (1 - p.da), mix(-330, 500, p.da) + 1000 * s2(lin(0.35, 1, p.offen)));
      c.rotate(mix(0.22, -0.05, p.da));
      umschlag(c, 720);
      c.restore();
    }
  });
  if (p.offen > 0) layer(ctx, cam, 1, (c) => {
    c.save();
    c.translate(960, mix(300, p.blattY, s2(p.offen)));
    c.rotate(-0.05 * (1 - s2(p.offen)));
    const g = mix(0.62, 1, s2(p.offen));
    c.globalAlpha *= lin(0, 0.22, p.offen);
    c.scale(g, g);
    briefblatt(c, t, { ...p, faltet: lin(0.25, 1, p.offen) });
    if (p.schere) { const [x, y, wi, auf] = p.schere; c.save(); c.translate(x + 14, y + 22); c.rotate(wi); c.scale(1.15, 1.15); c.globalAlpha *= 0.3; schere(c, auf, 0); c.restore(); c.save(); c.translate(x, y); c.rotate(wi); c.scale(1.15, 1.15); schere(c, auf); c.restore(); }
    c.restore();
    if (p.hand) { // die Hand kommt von unten, fasst die Schere am Gelenk und dreht sich mit ihr. Daumen und Finger sind zu sehen
      const [sx, sy, w, da] = p.hand;
      const dreh = (a, b) => [a * Math.cos(w + 0.8) - b * Math.sin(w + 0.8), a * Math.sin(w + 0.8) + b * Math.cos(w + 0.8)];
      const [ox, oy] = dreh(170, 60);
      const [ex, ey] = dreh(700, 760);
      const [x, y] = [sx + ox, sy + oy + 1000 * (1 - da)];
      hand(c, x, y, 620, { look: LOOK.yellow, pose: POSE.pinch, side: 'right', yaw: 150, roll: -52 + ((w + 0.8) * 180) / Math.PI, elbow: [x + ex, y + ey], l: 1, r: 0.2, t });
    }
  });
}

// ════ 4.09, 4.10 · das Handschuhfach ════
export const FACH = { x: 460, y: 372, b: 1000, h: 318 };
const cockpit = () => memo('brief cockpit', () => plate(W + 300, H + 200, (x, y) => 0.1 + 0.5 * Math.exp(-(Math.hypot((x - 1110) / 900, (y - 480) / 380) ** 2)) + 0.22 * Math.exp(-(((y - 330) / 70) ** 2)), [[0, '#080c24'], [0.35, '#1c2450'], [0.7, '#4a4a78'], [1, '#a88f96']], { grain: 0.35, seed: 904 }));
/** Himmel über dem Armaturenbrett zur Tageszeit z: 0 Nacht … 1 Mittag */
const himmelFarbe = (z) => stufe('#101a44', '#e8dcb4', z, 24);
/** p: { auf 0..1 (Klappe), tag 0..1, sonne 0..1 (Lage des Lichtflecks quer), brief [x, y, w], hand [x, y] | null, zettel 0..1 Schrift } */
export function handschuhfach(ctx, t, cam, p) {
  const { x, y, b, h } = FACH;
  layer(ctx, cam, 0.6, (c) => {
    form(c, kasten(-200, -200, W + 400, 520), himmelFarbe(p.tag), sh(0, 330, 0, 0, stufe('#2c3c78', '#fff6d8', p.tag, 24), 0.8));
    const w = wuerfel('strasse', 905, 40);
    for (let i = 0; i < 9; i++) { const px = -100 + i * 250; form(c, kasten(px, 130 - 90 * w[i], 190, 260), stufe('#0c1434', '#8fa0a4', p.tag, 24), sh(px - 20, 0, px + 120, 0, stufe('#1c2860', '#f0e4c0', p.tag, 24), 0.5)); }
    form(c, limb([[1500, 300], [1510, 150], [1560, 40]], [26, 20, 12]), stufe('#0a1030', '#5a4a58', p.tag, 24));
  });
  layer(ctx, cam, 1, (c) => {
    c.save();
    c.beginPath();
    c.moveTo(-200, 262);
    c.quadraticCurveTo(960, 190, W + 200, 262);
    c.lineTo(W + 200, 1300);
    c.lineTo(-200, 1300);
    c.closePath();
    c.clip();
    c.drawImage(cockpit(), -150, 90);
    if (p.tag > 0) { // das Tageslicht wandert über das Brett
      const sx = mix(-500, 2300, p.sonne);
      form(c, [[sx - 260, 180], [sx + 240, 180], [sx + 520, 1100], [sx - 120, 1100]], rgba('#ffe2a4', 0.5 * p.tag));
      form(c, [[sx + 330, 180], [sx + 430, 180], [sx + 790, 1100], [sx + 620, 1100]], rgba('#ffe2a4', 0.32 * p.tag));
    }
    c.restore();
    strich(c, Array.from({ length: 33 }, (_, i) => { const v = i / 32; return [-200 + v * (W + 400), 262 - 72 * 2 * v * (1 - v)]; }), rgba(stufe('#4a5a98', '#fff0c8', p.tag, 24), 0.9), 7);
    // Lüftung links, Zierleiste
    for (let i = 0; i < 5; i++) strich(c, [[96, 420 + i * 34], [330, 420 + i * 34]], '#0c1130', 15);
    for (let i = 0; i < 5; i++) strich(c, [[1590, 420 + i * 34], [1824, 420 + i * 34]], '#0c1130', 15);
    // das Fach
    form(c, rund(x - 16, y - 16, b + 32, h + 32, 26), '#0a0e28');
    c.save();
    c.beginPath();
    c.roundRect(x, y, b, h, 16);
    c.clip();
    form(c, kasten(x, y, b, h), '#1c1838', orb(x + b - 120, y + 30, 760, '#e0a45a', 0.95), sh(x, 0, x + 260, 0, '#0c0a20', 0.6));
    form(c, kasten(x, y + h - 60, b, 60), '#3a2a40', sh(x + b, y + h - 70, x + 200, y + h - 20, '#ffc87a', 0.8));
    // die Strafzettel
    for (const [zx, zy, zw, hell] of [[650, 566, -0.16, 0.5], [742, 556, 0.1, 0.72], [830, 566, -0.05, 0.92]]) {
      c.save();
      c.translate(zx, zy);
      c.rotate(zw);
      form(c, kasten(-150, -122, 300, 300), stufe('#6a5a78', '#fbeccb', hell), sh(170, -130, -40, 40, '#fff4d8', 0.6), sh(-160, 180, 0, 20, '#8a6a70', 0.5));
      form(c, kasten(-150, -122, 300, 62), stufe('#4a3a68', '#7a5aa0', hell));
      type(c, 'PARKING', 0, -76, { size: 44, font: 'sans', weight: 700, sp: 6, align: 'center', color: '#fff4d8', a: hell > 0.9 ? 1 : 0.7 });
      if (hell > 0.9) { type(c, 'TICKET', 0, -8, { size: 60, align: 'center', color: '#2a2150' }); for (let i = 0; i < 2; i++) zeile(c, -110, 30 + i * 34, 210 - i * 60, 10); }
      c.restore();
    }
    c.restore();
    if (p.brief) {
      const [bx, by, bw] = p.brief;
      c.save();
      c.beginPath();
      c.rect(-200, -400, W + 400, 400 + y + h - 4);
      c.clip();
      c.translate(bx, by);
      c.rotate(bw);
      form(c, kasten(-112 + 10, -152 + 14, 224, 304), rgba('#0a0820', 0.4));
      kleinbrief(c, 230);
      c.restore();
    }
    halo(c, x + b - 90, y + 34, 330, '#ffdc94', 0.75);
    form(c, rund(x + b - 140, y + 8, 100, 24, 10), '#fff6d4');
    if (p.hand) { const [hx, hy] = p.hand; hand(c, hx, hy, 420, { look: LOOK.yellow, pose: POSE.pinch, side: 'right', yaw: 150, roll: -78, elbow: [hx + 760, hy + 420], l: 0.8, r: 0.1, t }); }
    // die Klappe, unten angeschlagen
    const w = mix(0, 2.15, p.auf);
    const kante = y + h - h * Math.cos(w) * (Math.cos(w) > 0 ? 1 : 0.86);
    const aus = 74 * Math.sin(Math.min(w, Math.PI / 2));
    const innen = w > Math.PI / 2;
    form(c, [[x - 6, y + h], [x + b + 6, y + h], [x + b + 6 + aus, kante], [x - 6 - aus, kante]], innen ? '#4a4470' : '#3a4078', innen ? sh(x + b, y + h - 40, x + 300, kante, '#ffc87a', 0.7) : sh(0, kante - 20, 0, y + h, stufe('#7f88c4', '#fff0c8', p.tag, 24), 0.6));
    if (!innen) { const my = mix(y + h, kante, 0.72); form(c, rund(890, my - 13, 140, 30, 14), '#10142f', sh(0, my - 14, 0, my + 6, '#a9b4e4', 0.6)); }
    else strich(c, [[x + 40, mix(y + h, kante, 0.12)], [x + b - 40, mix(y + h, kante, 0.12)]], rgba('#14102c', 0.6), 8);
    strich(c, [[x - 6 - aus, kante], [x + b + 6 + aus, kante]], innen ? '#c9a48c' : stufe('#8f98d0', '#fff4d8', p.tag, 24), 6);
  });
}
