// Hook, H.01 bis H.18. Bilder: docs/shots.md, Verwandlungen: Übergangskarte in docs/MOTION.md
import {
  art, at, bk, c3i, c3o, canvas, castShadow, circlePts, clamp, flatLook, form, H, glide, halo, kf, limb, lin, memo, mix, mixHex, orbitStage, orb, osc, P, personF, personS, personT, plate, q4, resample, rgba, ring, rrPts, s2, sh, spline, spring, soft, stage, STRIDE, type, W, widthOf, xo, zoomTo, morph,
} from '../../../../bausatz/index.mjs';
import {
  blase, bodenbild, faecher, haus, haustuer, kamera, kameraPunkte, ki, kreide, laterne, lichtkegel, personOben, REGEL, schattenOben, stiche, strassenzug, strich, tuch, tuchBlende, USA, WHO, zettel, zipfel,
} from '../lib/f131_teile.mjs';
import { aim, hand, handPath, POSE } from '../../../../bausatz/hands.mjs';
import { blass, fetzen, handMitTelefon, himmel, gewebe, innen, laster, listenband, RAD, rect, ring8, rolle, SAMT, samtboden, sicht, st, stadt, standbild, sterne, wurf, block13 } from '../lib/hook_teile.mjs';

/** Was die Verwandlung gerade selbst zeichnet, lässt das Bild weg */
let traeger = null;
const ohne = (what, draw) => { const vorher = traeger; traeger = what; try { draw(); } finally { traeger = vorher; } };
/** Ein ganzes Bild mit Deckkraft a darüberlegen */
let tiefe = 0;
function szene(ctx, a, draw) {
  if (a <= 0.004) return;
  const { width, height } = ctx.canvas;
  const [picture, c] = memo(`f131 hook szene ${width} ${height} ${tiefe}`, () => canvas(width, height));
  c.reset();
  c.imageSmoothingQuality = ctx.imageSmoothingQuality;
  c.setTransform(ctx.getTransform());
  tiefe++;
  try { draw(c); } finally { tiefe--; }
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha *= clamp(a);
  ctx.drawImage(picture, 0, 0);
  ctx.restore();
}
/** Verwandlung ohne Kante: die ersten und letzten Einzelbilder liegen schon genau auf dem alten und dem neuen Bild */
const weich = (out, { an = 0.09, aus = 0.11 } = {}) => ({ ...out, fn(ctx, u, before, after, t, s) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  out.fn(ctx, u, before, after, t, s);
  if (u < an) szene(ctx, 1 - s2(u / an), (c) => ohne('voll', () => before(c)));
  if (u > 1 - aus) szene(ctx, s2((u - 1 + aus) / aus), (c) => ohne('voll', () => after(c)));
} });

const du = { look: WHO.du.look, hair: WHO.du.hair };
const home = { look: WHO.home.look, hair: WHO.home.hair };

// ── H.01 · Thumbnail A: die Kamera groß wie ein Schiff, darunter du ──
const GASSE = stage({ x: 0, h: 0.95, d: 6, yh: 792, f: 900, cx: 470 });
const BLASE1 = { x: 392, y: 700, w: 392 };
const strasse1 = (warm) => memo(`f131 h01 boden ${warm}`, () => plate(W + 200, 400, (x, y) => {
  const [px, py] = [x - 100, y + 790];
  const depth = clamp((py - 792) / 290);
  if (warm) return 0.98 * Math.exp(-((Math.abs(px - 400 - 260 * depth) / (190 + 480 * depth)) ** 1.8)) * (1 - 0.62 * depth);
  return 0.16 + 0.3 * Math.exp(-((Math.hypot(px - 900, (py - 890) * 3) / 520) ** 1.6)) + 0.1 * (1 - depth);
}, warm ? [[0, '#5a3a3a', 0], [0.3, '#8a5340', 0.35], [0.65, '#d98f45', 0.8], [1, '#ffcf7a', 1]] : [[0, '#070b2c'], [0.35, '#152258'], [0.7, '#3a5cb0'], [1, '#86a4e6']], { grain: 0.34, seed: warm }));
const KAM1 = { x: 1050, y: 330, size: 1090 };
function h01(ctx, t, s, { mitBlase = true } = {}) {
  const auf = at(t, s.w('text') - 0.12, 0.42);
  const licht = 0.12 + 0.88 * s2(auf);
  const kulisse = (c, zeit) => {
    c.drawImage(himmel('h01', W + 200, 960, [520, 900], 0.5, [[0, '#060a26'], [0.45, '#0c1648'], [0.75, '#1c3486'], [1, '#4a6fce']]), -100, -60);
    sterne(c, zeit, 130, 640, 5);
    halo(c, 400, 720, 560, P.amber, 0.55 * licht);
    // Häuser am Ende der Straße, davor beide Straßenseiten
    form(c, [[300, 794], [300, 752], [340, 744], [380, 758], [420, 738], [470, 752], [520, 736], [570, 756], [640, 748], [640, 794]], mixHex('#0d1744', '#6b4a63', st(licht)));
    const licht01 = (h, f) => +((h * 5 + f * 3) % 11 === 0);
    strassenzug(c, GASSE, { seite: -1, x: 6.4, seed: 4, hoehe: 0.62, bis: 64, warm: [44, licht], licht: licht01, tuer: (h) => +(h % 4 === 1) });
    strassenzug(c, GASSE, { seite: 1, x: 8.4, seed: 9, von: 7, hoehe: 0.62, bis: 64, warm: [44, licht], licht: licht01, tuer: (h) => +(h % 5 === 2) });
    c.drawImage(strasse1(0), -100, 790);
    blass(c, licht, (q) => q.drawImage(strasse1(1), -100, 790));
    // Bordsteine führen den Blick zur Blase
    for (const side of [-1, 1]) {
      const x = side * 4.4;
      form(c, [GASSE.pt(x, 0, 60), GASSE.pt(x + 0.28 * side, 0, 60), GASSE.pt(x + 0.28 * side, 0, -4.6), GASSE.pt(x, 0, -4.6)], '#22357e', sh(470, 800, 470 + side * 500, 980, mixHex('#5f82da', '#ffc070', st(licht)), 0.8));
    }
    laterne(c, ...GASSE.pt(-4.9, 0, 9), 4.4 * GASSE.k(9), { art: 'bogen', nach: 1, kegel: 0.6, t: zeit });
    laterne(c, ...GASSE.pt(-4.9, 0, 30), 4.4 * GASSE.k(30), { art: 'bogen', nach: 1, kegel: 0.5, t: zeit });
    laterne(c, ...GASSE.pt(6.2, 0, 17), 4.4 * GASSE.k(17), { art: 'bogen', nach: -1, kegel: 0.5, t: zeit });
  };
  if (auf >= 1) standbild(ctx, 'h01', (c) => kulisse(c, s.w('text') + 0.3)); // ab hier steht die Straße
  else kulisse(ctx, t);
  if (traeger !== 'blase' && mitBlase && auf > 0) blase(ctx, BLASE1.x, BLASE1.y, BLASE1.w, { auf, licht: 1.1, spitze: 'rechts', worte: ['text', 'me', 'when', 'you', 'get', 'home'].map((w) => at(t, s.w(w) - 0.1, 0.22, s2)), t });
  // du, winzig
  const Z = 2.0 + 0.5 * (t - s.a);
  const h = 1.75 * GASSE.k(Z);
  const [x, y] = GASSE.pt(mix(3.0, 3.25, lin(s.a, s.b, t)), 0, Z);
  castShadow(ctx, GASSE, (x - 470) / GASSE.k(Z), Z, { light: [-3, 2.2, 40], tip: [x + 210 * licht + 40, 1040], a: 0.55 + 0.4 * licht, col: '#060a28', fig: (q) => personF(q, 0, 0, 1000, { look: flatLook('#060a28'), back: 1, ph: (Z * 1) / (STRIDE * 1.75), amp: 0.8 }) });
  personF(ctx, x, y, h, { ...du, t, back: 1, ph: Z / (STRIDE * 1.75), amp: 0.8, l: 1, r: 0.15, shade: 0.5, wind: 0.4 });
  // die Kamera: hängt still, atmet kaum
  const swing = 0.6 * Math.sin(t * 0.8);
  kamera(ctx, KAM1.x, KAM1.y + 6 * Math.sin(t * 0.7), KAM1.size, { yaw: -56 + swing, pitch: 15, von: 23, tuch: 1, wind: 0.75, warm: 0.35 + 0.65 * licht, auge: 0, halter: { art: 'mast', nach: [600, 330] }, t });
}

// ── Straße → Bildschirm: die ganze Straße schrumpft in das Telefon, die Blase bleibt die Blase ──
const nachH02 = {
  k: 'fn', lead: 0.12, dur: 1.05,
  fn(ctx, u, before, after, t, s) {
    const e = q4(u);
    const [from, to] = [{ s: 1, x: 0, y: 0 }, { s: BLASE2.w / BLASE1.w, x: 0, y: 0 }];
    const k = Math.exp(mix(0, Math.log(to.s), e));
    const [bx, by] = [mix(BLASE1.x, blase2().x, e), mix(BLASE1.y, blase2().y, e)];
    void from;
    // B kommt aus der Nähe: dieselbe Fahrt, vom Bildschirm weg
    const kb = Math.exp(mix(Math.log(4.4), 0, e));
    const open = s2(clamp(u * 3.1)); // offen heißt: das Bild ist so klein wie der Bildschirm
    // Die Straße zuerst als eigenes Bild: before() und after() malen beide auf dieselbe Seite und dürfen nicht ineinander stecken
    const [bild, bc] = memo('f131 nachH02 strasse', () => canvas(W, H));
    const weg = s2(lin(0.42, 0.7, u));
    if (weg < 1) { bc.reset(); ohne('blase', () => before(bc)); }
    const strasse = (c, ort, gross) => sicht(c, [BLASE1.x, BLASE1.y], ort, gross, (z) => {
      for (const side of [-1, 1]) { // der Bildschirm ist größer als das Bild: links geht es gespiegelt weiter, unten zieht sich der Asphalt
        z.save(); z.scale(side, 1);
        if (side < 0) z.drawImage(bild, 0, 0);
        z.drawImage(bild, 0, H - 160, W, 160, 0, H - 1, W, 1300);
        z.restore();
      }
      z.drawImage(bild, 0, 0);
    });
    schirm2 = open < 1 || weg >= 1 ? null : (q) => blass(q, 1 - weg, (c) => innen(c, rect(-190, -406, 380, 812), (z) => strasse(z, [46, -205], (k / kb) * (270 / blase2().w))));
    try { sicht(ctx, [blase2().x, blase2().y], [bx, by], kb, (c) => ohne('blase', () => after(c))); } finally { schirm2 = null; }
    const screen = SCHIRM2.map(([x, y]) => [bx + (x - blase2().x) * kb, by + (y - blase2().y) * kb]);
    const full = rect(-40, -40, W + 80, H + 80);
    // aus dem Bildrand wird der Rahmen des Telefons
    const rahmen = full.map(([x, y], i) => [mix(x, screen[i][0], open), mix(y, screen[i][1], open)]);
    const rand = 1 - s2(lin(0.32, 0.42, u));
    if (rand > 0) blass(ctx, rand, (c) => form(c, (q) => { const d = 26 * kb; q.roundRect(rahmen[0][0] - d, rahmen[0][1] - d, rahmen[2][0] - rahmen[0][0] + 2 * d, rahmen[2][1] - rahmen[0][1] + 2 * d, 64 * kb); }, '#1b2454', sh(rahmen[0][0] - 60, 0, rahmen[0][0] + 60, 0, '#7f95e6', 0.8), sh(rahmen[2][0] + 90, 0, rahmen[2][0] - 40, 0, '#5a70cc', 0.7)));
    if (rand > 0) blass(ctx, open < 1 ? 1 : rand, (q) => innen(q, rahmen, (c) => strasse(c, [bx, by], k)));
    if (u > 0.02 && u < 1) blase(ctx, bx, by, mix(BLASE1.w, blase2().w, e), { licht: mix(1.1, 0.9, e), spitze: 'rechts', t });
  },
};

// ── H.02 · über deine Schulter, im dunklen Flur ──
const HAND2 = { x: 1010, y: 640, size: 840 };
const TUER2 = { x: 96, y: 60, w: 430, h: 830 };
const BLASE2 = { x: 884, y: 352, w: 268 };
/** Wo die Blase auf dem Telefon wirklich im Bild steht */
const blase2 = () => memo('f131 h02 blase', () => {
  const [, probe] = canvas(W, H);
  let found = BLASE2;
  handMitTelefon(probe, HAND2.x, HAND2.y, HAND2.size, (q) => { const m = q.getTransform(); found = { x: m.a * 46 + m.c * -205 + m.e, y: m.b * 46 + m.d * -205 + m.f, w: 270 * Math.hypot(m.a, m.b) }; }, { t: 0, elbow: [1560, 1160] });
  return found;
});
/** Was die Verwandlung aus H.01 auf den Bildschirm legt, hinter deine Finger */
let schirm2 = null;
const SCHIRM2 = rect(690, 130, 350, 740);
const flur = () => memo('f131 h02 flur', () => plate(W + 200, H + 200, (x, y) => {
  const [px, py] = [x - 100, y - 100];
  return 0.12 + 0.62 * Math.exp(-((Math.hypot(px - BLASE2.x, (py - BLASE2.y) * 1.1) / 560) ** 1.5)) + (py > 890 ? 0.1 + 0.4 * Math.exp(-((Math.hypot(px - 420 - (py - 890) * 0.8, 0) / 330) ** 2)) : 0);
}, [[0, '#0b0a2a'], [0.35, '#241a52'], [0.7, '#5f3d5c'], [1, '#c98350']], { grain: 0.34, seed: 21 }));
const DRAUSSEN = stage({ x: 0, h: 1.5, d: 4, yh: 470, f: 900, cx: 340 });
const TEICH = { Z: 7, x: -1.15 };
const pfad2 = () => memo('f131 h02 draussen', () => plate(700, 460, (x, y) => 0.2 + 0.25 * (y / 460), [[0, '#0a1036'], [0.5, '#1c2f78'], [1, '#4668bd']], { grain: 0.3, seed: 8 }));
function draussen(ctx, t, s) {
  const S = DRAUSSEN;
  standbild(ctx, 'h02', (c) => {
    c.drawImage(himmel('h02', 700, 520, [260, 520], 0.6), 0, 0);
    sterne(c, 0, 26, 260, 11, 560);
    strassenzug(c, S, { seite: 1, x: 3.4, seed: 14, von: 5, bis: 60, hoehe: 0.72, licht: (h, f) => +((h + f) % 6 === 0), tuer: (h) => +(h === 1) });
    strassenzug(c, S, { seite: -1, x: 4.4, seed: 7, von: 5, bis: 60, hoehe: 0.72, licht: (h, f) => +((h * 3 + f) % 7 === 0), tuer: () => 0 });
    c.drawImage(pfad2(), 0, 470);
  });
  // Der zweite Mast auf ihrem Weg: flackert zweimal und bleibt aus („you know why“)
  const why = s.w('know why');
  const zweite = clamp(1 - at(t, why, 0.1, s2) + 0.8 * (at(t, why + 0.2, 0.08, s2) - at(t, why + 0.36, 0.14, s2)));
  laterne(ctx, ...S.pt(1.75, 0, 17), 4 * S.k(17), { art: zweite > 0.02 ? 'bogen' : 'bogen', nach: -1, an: zweite, flach: 0.24, t });
  laterne(ctx, ...S.pt(-1.9, 0, TEICH.Z), 4 * S.k(TEICH.Z), { nach: 1, flach: 0.24, t });
  const Z = mix(8.4, 11.4, lin(s.a - 0.6, s.b + 0.6, t));
  const [x, y] = S.pt(mix(-0.35, 0.55, lin(8.4, 11.4, Z)), 0, Z);
  castShadow(ctx, S, (x - 340) / S.k(Z), Z, { tip: [x + 26, y + mix(20, 62, lin(8.4, 11.4, Z))], light: [-1, 4, 7], col: '#0a0f34', fig: (q) => personF(q, 0, 0, 1000, { look: flatLook('#0a0f34'), back: 1, ph: Z / (STRIDE * 1.7), amp: 0.8 }) });
  personF(ctx, x, y, 1.7 * S.k(Z), { ...home, t, back: 1, ph: Z / (STRIDE * 1.7), amp: 0.8, l: 1, r: 0.2 });
}
/** Was im Flur stillsteht: Wand und Täfelung */
function flur2(c) {
  c.drawImage(flur(), -100, -100);
  // Täfelung mit Leiste: das Licht der Blase fängt sich darin, damit man den Flur erkennt
  form(c, rect(588, 566, 1400, 324), 'rgba(16,11,48,.45)');
  form(c, rect(588, 552, 1400, 24), '#33225c', sh(900, 546, 900, 584, '#c48a68', 0.7));
  for (let k = 0; k < 6; k++) form(c, rect(628 + k * 226, 612, 186, 236), '#2a1c52', sh(628 + k * 226 + (k < 1 ? 190 : -6), 600, 628 + k * 226 + (k < 1 ? 60 : 110), 720, '#8c5c66', 0.55), sh(628 + k * 226 + 90, 856, 628 + k * 226 + 90, 780, '#0d0a2c', 0.8));
  form(c, rect(588, 866, 1400, 26), '#241848', sh(900, 862, 900, 892, '#8c5c66', 0.5));
}
/** Türrahmen, Türblatt, Schwelle und das Licht von draußen, liegt über der Straße */
function rahmen2(c) {
  const { x, y, w, h } = TUER2;
  form(c, [[x - 46, y - 46], [x + w + 46, y - 46], [x + w + 46, y + h], [x + w, y + h], [x + w, y], [x, y], [x, y + h], [x - 46, y + h]], '#2c2158', sh(x + w + 60, 400, x + w - 10, 400, '#b9785a', 0.85), sh(x, y - 10, x, y + 60, '#0f0c30', 0.4));
  form(c, [[x + w + 46, y - 46], [x + w + 62, y - 40], [x + w + 62, y + h], [x + w + 46, y + h]], '#100c30');
  // das offene Türblatt links steht im Raum
  form(c, [[x - 46, y - 20], [-120, -120], [-120, 1120], [x - 46, y + h + 6]], '#1c1645', sh(x - 40, 300, x - 130, 300, '#4c6cc0', 0.7));
  form(c, [[x, y + h - 14], [x + w, y + h - 14], [x + w + 24, y + h + 12], [x - 24, y + h + 12]], '#45377e', sh(300, y + h - 14, 300, y + h + 16, '#8aa6ee', 0.7));
  // Licht von draußen auf dem Boden
  c.save();
  c.globalCompositeOperation = 'screen';
  form(c, [[x, y + h + 12], [x + w, y + h + 12], [x + w + 330, H + 60], [x + 60, H + 60]], null, sh(300, y + h, 420, H + 120, '#5a76cc', 0.6));
  c.restore();
}
function h02(ctx, t, s, { ohneBlase = false } = {}) {
  const share = lin(s.a, s.b, t);
  const { x, y, w, h } = TUER2;
  standbild(ctx, 'h02 flur', (c) => flur2(c));
  // Tür: draußen die Straße
  innen(ctx, rect(x, y, w, h), (c) => draussen(c, t, s));
  standbild(ctx, 'h02 rahmen', (c) => rahmen2(c));
  // du, riesig und angeschnitten
  const breath = 5 * Math.sin(t * 1.3);
  halo(ctx, BLASE2.x, BLASE2.y, 640, P.amber, 0.3);
  const mitBlase = !ohneBlase && traeger !== 'blase';
  const griff = (c, dy) => handMitTelefon(c, HAND2.x, HAND2.y + dy, HAND2.size, (q) => {
    form(q, (c) => c.roundRect(-160, -376, 120, 16, 8), '#33448c');
    form(q, (c) => c.roundRect(-60, 250, 220, 46, 23), '#1b2862');
    schirm2?.(q);
    if (mitBlase) blase(q, 46, -205, 270, { licht: 0.9, spitze: 'rechts', t });
  }, { t, elbow: [1560, 1160] });
  if (schirm2) griff(ctx, breath * 0.6);
  else ctx.drawImage(art(`f131 h02 griff ${mitBlase}`, W, H + 60, (c) => griff(c, 0)), 0, breath * 0.6); // die Hand hält still, nur der Atem hebt sie
  halo(ctx, 1240, 850, 300, P.amber, 0.38, { flat: 0.6, rot: 0.6 }); // der warme Fleck auf deinem Ärmel
  ctx.drawImage(art('f131 h02 schulter', 1000, H + 60, (c) => personF(c, 1772 - 940, 4060, 3960, { ...du, t: 0, back: 1, arms: 'none', l: 1, r: 0, turn: -0.35, nod: -0.25, shade: 0.7 })), 940, breath - 14 * share); // deine Schulter liegt vor dem Arm
}

// ── Lichtteich → Lichtteich: wir steigen über die Lampe, die flache Ellipse wird zum Kreis ──
const nachH03 = {
  k: 'fn', lead: 0.55, dur: 1.2,
  fn(ctx, u, before, after) {
    const e = q4(u);
    const S = DRAUSSEN;
    const h = 4 * S.k(TEICH.Z);
    const [fx, fy] = S.pt(-1.9, 0, TEICH.Z);
    const pool = [fx + 0.19 * h, fy];
    const [cx, cy] = [mix(pool[0], POOLS[0], e), mix(pool[1], POOL_Y, e)];
    const r0 = 0.33 * h;
    const kA = Math.exp(mix(0, Math.log(POOL_R / r0), e)); // A fährt auf den Teich zu
    sicht(ctx, pool, [cx, cy], kA, before);
    // B liegt flach im Teich und richtet sich auf
    const flach = mix(0.24, 1, e);
    const kB = kA * (r0 / POOL_R);
    const open = mix(0.12, 7.2, s2(clamp((u - 0.05) / 0.92)) ** 1.4);
    if (u <= 0.05) return;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(kB, kB * flach);
    ctx.beginPath();
    ctx.arc(0, 0, POOL_R * open, 0, 7);
    ctx.clip();
    ctx.translate(-POOLS[0], -POOL_Y);
    ctx.fillStyle = '#162259'; ctx.fillRect(-9000, -9000, 18000, 9000 + BORD); // Gehweg und Straße gehen über den Bildrand hinaus weiter
    ctx.fillStyle = '#5a5f9c'; ctx.fillRect(-9000, BORD, 18000, 34);
    ctx.fillStyle = '#0c143f'; ctx.fillRect(-9000, BORD + 34, 18000, 9000);
    after(ctx);
    ctx.restore();
    const rim = 1 - lin(0.55, 0.8, u);
    halo(ctx, cx, cy, POOL_R * open * kB * 1.12, P.amber, 0.22 * rim * lin(0.08, 0.2, u), { flat: flach });
  },
};

// ── H.03 · genau von oben: drei Lichtteiche ──
const POOLS = [400, 960, 1520];
const [POOL_Y, POOL_R] = [420, 296];
const BORD = 762;
const gehweg = () => memo('f131 h03 boden', () => plate(W + 240, H + 240, (x, y) => {
  const [px, py] = [x - 120, y - 120];
  const near = Math.min(...POOLS.map((p) => Math.hypot(px - p, py - POOL_Y)));
  const pool = Math.exp(-((near / 262) ** 2.6));
  if (py > BORD + 34) return 0.1 + 0.07 * Math.sin(px * 0.004) ** 2 + 0.2 * Math.exp(-((near / 430) ** 2));
  if (py > BORD) return 0.36 + 0.3 * Math.exp(-((near / 470) ** 2));
  const [sx, sy] = [((px + 3000) % 186), ((py + 3000 + (Math.floor((px + 3000) / 186) % 2) * 93) % 186)];
  const joint = Math.min(sx, sy) < 6 ? -0.12 : 0;
  const slab = 0.05 * Math.sin(Math.floor((px + 3000) / 186) * 7.7 + Math.floor((py + 3000) / 186) * 3.1);
  return 0.2 + 0.72 * pool + (joint + slab) * (0.5 + 0.6 * pool);
}, [[0, '#070a2a'], [0.18, '#121c52'], [0.34, '#22357e'], [0.52, '#6b5570'], [0.75, '#dd9f55'], [1, '#ffe0a0']], { grain: 0.24, seed: 31, step: 3 }));
const DREI = [{ wer: WHO.worthy, i: 0 }, { wer: WHO.doorwoman, i: 1 }, { wer: WHO.muetze, i: 2 }];
const TEMPO3 = 47;
/** Stand der dritten Person und ihres Schattens */
function dritte(t, s) {
  const halt = s.w('three') + 0.12;
  const weg = (from) => POOL_Y + 210 - TEMPO3 * (Math.min(t, halt) - from);
  const y = weg(s.a - 0.6);
  const schritt = 54 * at(t, halt, 0.75, s2); // der Schatten geht noch einen Schritt
  const um = at(t, halt + 0.95, 0.8, s2); // und dreht sich um
  return { halt, y, schritt, um, geht: 1 - at(t, halt - 0.1, 0.3, s2), schattenGeht: 1 - at(t, halt + 0.5, 0.35, s2) };
}
const SCHWARZ = '#0b0a30';
const SPITZE3 = [1560, -30];
function h03(ctx, t, s, { ohneSchatten = 0 } = {}) {
  const share = lin(s.a - 0.6, s.b, t);
  const cam = { z: mix(1.0, 1.05, s2(share)), x: 0 };
  sicht(ctx, [960, 540], [960, 540], cam.z, (c) => {
    c.drawImage(gehweg(), -120, -120);
    const d = dritte(t, s);
    DREI.forEach(({ wer, i }) => {
      const third = i === 2;
      const px = POOLS[i] + [-34, 18, 0][i];
      const y = third ? d.y : POOL_Y + [196, 244][i] - TEMPO3 * [1.05, 1.12][i] * (t - s.a + 0.6);
      const amp = third ? d.geht : 1;
      const ph = (-y + 40 * i) / 150;
      const lift = third ? d.schritt : 0;
      const [tx, ty] = third ? [SPITZE3[0] + 30 * d.um, SPITZE3[1] + d.y - 306 - lift + 24 * d.um] : [px + [-70, 26][i], y - 336];
      if (!third || ohneSchatten < 1) {
        schattenOben(c, px, y - lift - 6, [tx, ty], 120, (q) => (third && d.um > 0
          ? personT(q, 0, 0, 1000, { u: 1 - d.um, side: -1, back: 1, look: flatLook(SCHWARZ), head: 1 - d.um })
          : personF(q, 0, 0, 1000, { look: flatLook(SCHWARZ), back: 1, ph: (-y - lift * 1.6) / 150, amp: third ? d.schattenGeht : 1 })), { a: 1 });
      }
      personOben(c, px, y, 118, { wer, richtung: -90, ph, amp, licht: [Math.sign(POOLS[i] - px) * 0.3, clamp((POOL_Y - y) / 50, -1, 1)], stark: 1, blick: third ? -26 * at(t, d.halt + 1.2, 0.5, s2) : 0 });
    });
    // Kreide auf dem Asphalt am Bordstein
    const write = ['one', 'in', 'three'].map((w) => at(t, s.w(w) - 0.08, 0.3, s2));
    const parts = ['1', 'IN', '3'].map((text, i) => kreide(text, i === 1 ? 92 : 168, { farbe: '#f6edd6' }));
    let x0 = 1520 - (parts.reduce((sum, { w }) => sum + w, 0) + 2 * 6) / 2;
    parts.forEach(({ picture, w, h }, i) => {
      innen(c, rect(x0 - 10, 700, (w + 20) * write[i], 220), (q) => q.drawImage(picture, x0, 848 - h / 2 + (i === 1 ? 14 : 0), w, h));
      x0 += w + 6;
    });
    // Gully in der Rinne: Maßstab und Halt für die leere Straße
    form(c, (q) => q.roundRect(300, BORD + 48, 250, 96, 10), '#0a1038', sh(300, BORD + 40, 300, BORD + 100, '#3d55a4', 0.8));
    for (let k = 0; k < 9; k++) form(c, (q) => q.roundRect(318 + k * 25, BORD + 62, 12, 68, 6), '#050824');
  });
}

// ── Der Schatten wird mit der ganzen Straße aufgerollt wie ein Teppich, darunter liegt der dunkle Raum ──
const nachH04 = {
  k: 'fn', lead: 0.6, dur: 1.35,
  fn(ctx, u, before, after, t, s) {
    const ende = s.b - 0.6 + 1.35;
    const roll = s2(clamp((u - 0.16) / 0.56)); // so weit ist aufgerollt
    const breit = q4(clamp(u / 0.34)); // zuerst wird die Rolle so breit wie die Straße
    const hoch = q4(clamp((u - 0.64) / 0.36)); // dann hebt sie sich auf deine Schulter
    const yAt = (v) => mix(64, 1010, v);
    const half = () => mix(90, 1180, breit);
    const mid = () => mix(1585, 960, breit);
    before(ctx);
    if (u > 0.01) innen(ctx, roll > 0.999 ? rect(-60, -60, W + 120, H + 120) : rect(mid() - half(), -60, 2 * half(), yAt(roll) + 60), after);
    const r = mix(4, 96, xo(clamp(u * 1.5))) * mix(0.55, 1, s2(roll));
    const ziel = rolle4(Math.max(t, ende - 0.2), { ...s, a: s.r('H.04'), b: s.r('H.05') });
    const [ax, ay] = [mix(mid(roll) + half(roll) + 40, ziel.a[0], hoch), mix(yAt(roll), ziel.a[1], hoch) - 210 * Math.sin(hoch * Math.PI)];
    const [bx, by] = [mix(mid(roll) - half(roll) - 40, ziel.b[0], hoch), mix(yAt(roll), ziel.b[1], hoch) - 210 * Math.sin(hoch * Math.PI)];
    if (u > 0.01) rolle(ctx, [ax, ay], [bx, by], mix(r, ziel.r, hoch), { rb: mix(r, ziel.rb, hoch), dreh: mix(0, 3, s2(clamp(u / 0.72))) + 0 * hoch, licht: mixHex(SAMT.hell, '#7fd0ff', st(hoch)) });
  },
};

// ── H.04 · die Schleuse: drei Scheiben, haushoch ──
const SCHEIBEN = [['claude', 352, 372, 306], ['chatgpt', 960, 306, 208], ['gemini', 1596, 296, 176]];
const schleuse = () => memo('f131 h04 raum', () => plate(W + 240, H + 240, (x, y) => {
  const [px, py] = [x - 120, y - 120];
  const floor = py > 700;
  const rib = Math.abs(((px + 4000) % 240) - 120) < 9 ? -0.1 : 0.04 * Math.cos((((px + 4000) % 240) / 240) * 6.283);
  if (!floor) return 0.17 + rib * (0.6 + 0.4 * (py / 700)) + 0.1 * (py / 700) + (Math.abs((py % 330) - 160) < 7 ? -0.06 : 0);
  return 0.2 + 0.12 * ((py - 700) / 380) + 0.05 * Math.sin(py * 0.16 + Math.sin(px * 0.012) * 1.4);
}, [[0, '#040720'], [0.2, '#0a1338'], [0.45, '#15265e'], [1, '#3b66b8']], { grain: 0.32, seed: 41 }));
const geht4 = (t, s) => { const u = lin(s.a - 0.6, s.b + 0.8, t); return { x: mix(1306, 1268, u), y: mix(884, 868, u), h: mix(410, 376, u), ph: (t - s.a) * 0.92 }; };
/** Die Rolle auf deiner Schulter, Ursprung in der Hand, 1000 = Körperhöhe: a = Ende zu uns, b = Ende von uns weg */
const LAST4 = { a: [150, 190], b: [-70, -560], r: 112, rb: 78 };
const person4 = (ctx, t, s, thing) => {
  const { x, y, h, ph } = geht4(t, s);
  const all = an4(t, s).reduce((sum, v) => sum + v, 0) / 3;
  personF(ctx, x, y, h, { ...du, t, back: 1, ph, amp: 0.85, arms: 'hold', raise: 0.32, thing, l: 0.35 + 0.65 * all, r: 0.12 + 0.3 * all, shade: 0.75, wind: 0.2 });
};
/** Wo die Rolle in deiner Hand gerade im Bild liegt */
function rolle4(t, s) {
  const [, probe] = memo('f131 h04 probe', () => canvas(W, H));
  let found = null;
  probe.reset();
  person4(probe, t, s, (c) => { const m = c.getTransform(); const put = ([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]; found = { a: put(LAST4.a), b: put(LAST4.b), r: LAST4.r * Math.hypot(m.a, m.b), rb: LAST4.rb * Math.hypot(m.a, m.b) }; });
  return found;
}
const an4 = (t, s) => [s.w('three'), s.w('artificial'), s.w('intelligences')].map((moment) => at(t, moment - 0.06, 0.34, s2));
/** Wand und Scheiben, e 0 = Bild H.04, 1 = Bild H.05 (die Kamera ist hinaufgefahren, die Scheiben hängen am Horizont wie Monde) */
const OBEN5 = [[430, 112, 92], [960, 92, 78], [1500, 118, 96]];
const HORIZONT5 = 262;
const OBEN7 = [[-1000, 150, 130], [-430, 130, 108], [330, 196, 132]]; // Bild H.07: die Kamera ist nach rechts gefahren, Gemini hängt links vorn
const HORIZONT7 = 346;
function raum4(c, t, an, mehr, e, e7 = 0) {
  const drop = mix(mix(0, HORIZONT5 - 700, e), HORIZONT7 - 700, e7);
  c.drawImage(schleuse(), -120, -120 + drop);
  if (drop < -60) form(c, rect(-120, 1020 + drop, W + 240, 400), '#0f1c4a');
  SCHEIBEN.forEach(([name, x0, y0, r0], i) => {
    const [x, y, r] = [x0, y0, r0].map((v, k) => mix(mix(v, OBEN5[i][k], e), OBEN7[i][k], e7));
    if (x < -400) return;
    halo(c, x, y, r * (2.6 + 0.5 * mehr), P.c1, 0.4 * an[i] + 0.12 * mehr);
    for (const side of [-0.5, 0.5]) form(c, rect(x + side * r - r * 0.02, -140, r * 0.04, y - r * 0.8 + 140), '#0b1640', sh(x + side * r - r * 0.03, 0, x + side * r + r * 0.02, 0, '#3f6fc4', 0.3 + 0.6 * an[i]));
    const water = drop + mix(0, 6, e);
    halo(c, x, 800 + (i === 0 ? 60 : 0) + water, r * 1.9, P.c1, 0.75 * an[i] * (1 - e), { flat: 0.24 });
    if (e < 0.98) for (let k = 0; k < 7; k++) { const wide = r * (0.95 - 0.09 * k) * (1 + 0.12 * Math.sin(t * 1.7 + k * 2 + i)); blass(c, 0.4 * an[i] * (1 - k / 8) * (1 - e), (q) => form(q, (p) => p.ellipse(x + 8 * Math.sin(t * 1.1 + k), 742 + water + i * -8 + k * (17 + r * 0.03), wide, 3.4 + k * 0.5, 0, 0, 7), P.c2)); }
    ki(c, name, x, y, r, { wach: an[i], spricht: 0.75 * mehr * (1 - e), name: e7 > 0 ? 'rechts' : 'unten', schrift: e7 > 0 ? 50 : 0.3 * r, an: e7 > 0 ? s2(lin(0.6, 0.95, e7)) * +(i === 2) : an[i] * (1 - s2(lin(0.05, 0.4, e))), namen: i === 1 ? ['CHATGPT', null] : undefined, dreh: [0.18, 0, -0.18][i], t: t + i * 0.7 });
  });
}
const zoom4 = (t, s) => mix(1, 1.06, s2(lin(s.a - 0.6, s.b + 0.8, t)));
const mehr4 = (t, s) => s2(lin(s.w('powerful') - 0.1, s.w('powerful') + 0.7, t));
const LOS4 = 0.75; // so viele Sekunden vor H.05 lässt du die Rolle los
function du4(c, t, s, da) {
  const { x, y, h } = geht4(t, s);
  form(c, [[x - 0.1 * h, y], [x + 0.1 * h, y], [x + 0.62 * h, H + 90], [x + 0.12 * h, H + 90]], '#050724');
  person4(c, t, s, da ? (q) => {
    rolle(q, LAST4.a, LAST4.b, LAST4.r, { rb: LAST4.rb, dreh: 3, licht: '#7fd0ff' });
    form(q, (p) => p.ellipse(-6, 6, 30, 40, 0.35, 0, 7), du.look.skin[0], sh(-30, -20, 14, 10, du.look.skin[1], 0.8)); // deine Hand liegt auf der Rolle
  } : () => null);
}
function h04(ctx, t, s) {
  sicht(ctx, [1040, 560], [1040, 560], zoom4(t, s), (c) => {
    raum4(c, t, an4(t, s), mehr4(t, s), 0);
    du4(c, t, s, traeger === 'voll' || (t >= s.a - 0.6 + 1.35 - 1e-4 && t < s.b - LOS4));
  });
}

// ── Du lässt die Rolle los: sie fällt, wird breit wie der Raum und rollt nach hinten aus. Der Teppich liegt, die Stadt steht auf ──
const S5 = orbitStage({ at: [0, 8], px: [960, 600], k: 60, tilt: 0.375, f: 900 });
const nachH05 = {
  k: 'fn', lead: LOS4, dur: 1.4,
  fn(ctx, u, before, after, t, s) {
    void before; void after;
    const fall = clamp(u / 0.24);
    const e = q4(clamp((u - 0.06) / 0.9)); // Kamera steigt
    const weg = s2(clamp((u - 0.2) / 0.8)); // Rolle läuft nach hinten
    const zoom = mix(zoom4(t, s), 1, e);
    const start = rolle4(s.b - LOS4, s);
    sicht(ctx, [1040, 560], [1040, 560], zoom, (c) => {
      raum4(c, t, [1, 1, 1], mix(mehr4(t, s), 1, e), e);
      c.save();
      c.translate(0, 720 * e);
      du4(c, t, s, false);
      c.restore();
    });
    const S = kamera5(t, s.r('H.05'), e);
    const Z = mix(4.4 - S.d, 46, weg ** 1.7);
    if (u > 0.2) stadt(ctx, S, { t, kante: Z, steht: (z) => steht5(t, z, s.r('H.05')) });
    // die Rolle selbst
    const r = Math.min(120, mix(0.62, 0.3, weg) * S.k(Z));
    const y = Math.min(1010, S.Y(0, Z) - r);
    const flat = s2(fall);
    const nah = ([x, y]) => { const z = zoom4(t, s); return [1040 + (x - 1040) * z, 560 + (y - 560) * z]; };
    const from = { a: nah(start.a), b: nah(start.b) };
    const drop = c3i(fall);
    const [ax, ay] = [mix(from.a[0], W + 160, flat), mix(from.a[1], y, drop)];
    const [bx, by] = [mix(from.b[0], -160, flat), mix(from.b[1], y, drop)];
    rolle(ctx, [ax, ay], [bx, by], mix(start.r * zoom, r, drop), { rb: mix(start.rb * zoom, r, drop), dreh: 3 + 5 * weg, licht: mixHex('#7fd0ff', SAMT.hell, st(fall)) });
  },
};

// ── H.05 / H.06 · die Stadt, das Gold, das Schild ──
/** Langsame Fahrt über die Stadt, kommt nach 2,3 s zur Ruhe (ab da liegt die Stadt als fertiges Bild bereit) */
const drift5 = (t, a) => 0.5 * s2(lin(a - 0.7, a + 2.3, t));
const kamera5 = (t, a, e = 1) => {
  const drift = drift5(t, a);
  return orbitStage({ at: [0.5 * drift, 8 - 0.6 * drift], px: [960, mix(960, 600, e)], k: mix(120, 60, e) * (1 + 0.05 * drift), tilt: mix(0.2, 0.375, e), f: 900 });
};
const steht5 = (t, z, a) => spring(t - (a - 0.32 + clamp((z + 1) / 40) * 0.85), 1.5, 5.5);
/** Die fertige Stadt bei ruhiger Kamera: Boden und Goldfluss leben, die Häuser liegen als Bild darüber */
function stadtRuhig(ctx, key, S, t) {
  stadt(ctx, S, { t, gold: 1, teil: 'unten' });
  ctx.drawImage(memo(`f131 stadt ${key}`, () => { const [picture, c] = canvas(W, H); stadt(c, S, { t: 0, gold: 1, teil: 'oben' }); return picture; }), 0, 0);
}
function schild5(ctx, t, s, extra = 0, schnur = 900) {
  const auf = s.w('one job');
  const fallen = t - auf + 0.1;
  if (fallen <= 0) return;
  const y = mix(-420, 408, c3o(clamp(fallen / 0.42))) + 26 * ring(fallen - 0.36, 1.9, 4.6) + extra;
  const worte = ['end', 'crime'].map((w) => at(t, s.w(w) - 0.08, 0.26, s2));
  zettel(ctx, SCHILD.x, y, SCHILD.w, { text: 'END CRIME', oese: 'oben', hoch: 0.42, size: 188, schnur, winkel: 2.2 * ring(fallen - 0.3, 1.2, 1.7), worte: [Math.max(worte[0] * 0.5, worte[1])], u: 1 });
}
const SCHILD = { x: 960, w: 860 };
function h05(ctx, t, s, { schild = true, S = kamera5(t, s.a) } = {}) {
  raum4(ctx, t, [1, 1, 1], 1, 1);
  const gold = s2(lin(s.w('unlimited') - 0.1, s.w('one job') - 0.05, t));
  if (t > s.a + 2.31 && gold >= 1) stadtRuhig(ctx, 'h05', S, t);
  else stadt(ctx, S, { t, steht: (z) => steht5(t, z, s.a), gold });
  if (schild) schild5(ctx, t, s);
}

// ── Die Schnur des Schildes wird der Papierstreifen aus der Gemini-Scheibe, die Kamera fährt nach rechts hinunter an die Straße ──
const LEAD7 = 0.4;
const DUR7 = 1.4;
const BAND7 = [[330, 318], [318, 420], [244, 512], [140, 598], [92, 706], [170, 800], [420, 812]];
const BREIT7 = [84, 92, 112, 140, 176, 176, 172];
const nachH07 = {
  k: 'fn', lead: LEAD7, dur: DUR7,
  fn(ctx, u, before, after, t, s) {
    void after;
    if (u < 0.004) { before(ctx); return; }
    const e = q4(u);
    const S = kamera7(t, s.r('H.07'), e, s.a);
    raum4(ctx, t, [1, 1, 1], mix(1, 0.6, e), 1, e);
    stadt(ctx, S, { t, gold: 1 });
    sockel8(ctx, 1500 * (1 - e), S.Y(0, -1.92));
    innen(ctx, rect(-60, -60, W + 120, 60 + S.Y(0, -1.92) + 6), (c) => kamera(c, KAM8.x + 1500 * (1 - e), KAM8.y, KAM8.size, { ...kam8, tuch: 1, enden: 0.75, wind: 0.5, halter: { art: 'mast', nach: [250, 430] }, t }));
    const fall = Math.max(0, u - 0.07) * DUR7;
    schild5(ctx, t, s, 2300 * fall ** 2 - 60 * Math.sin(clamp(fall / 0.25) * Math.PI), u < 0.05 ? 900 : 0);
    // das Schild fällt aus seinen Schnüren: die linke schnellt hinauf, die rechte wird der Papierstreifen
    if (u >= 0.05 && u < 0.5) { const weg = c3i(lin(0.05, 0.42, u)); const [x, y] = [616, 281 - 420 * weg]; const line = spline([[x + 6, -60], [x + 26 * Math.sin(u * 30) * weg, y * 0.5], [x, y]], 14); strich(ctx, line, '#4a3019', 15); strich(ctx, line.map(([a, b]) => [a - 3, b]), '#d8b27a', 8); }
    const wach = q4(clamp(u / 0.94));
    const from = Array.from({ length: 7 }, (_, i) => [1304, -420 + i * 117]);
    listenband(ctx, from.map((p, i) => [mix(p[0], BAND7[i][0], wach) + 60 * Math.sin(wach * Math.PI + i * 0.9) * (1 - wach) * clamp(wach * 6), mix(p[1], BAND7[i][1], wach)]), BREIT7.map((w) => mix(9, w, wach ** 1.6)), { farbe: PAPIER7.map((c, i) => mixHex(['#d8b27a', '#ffe0a8', '#8a6636'][i], c, st(wach))), zeilen: wach > 0.5 ? 26 : 1, tinteA: lin(0.6, 0.95, wach) });
  },
};
const kamera7 = (t, a, e = 1, a5 = 0) => {
  const five = drift5(t, a5);
  const from = { at: [0.5 * five, 8 - 0.6 * five], px: [960, 600], k: 60 * (1 + 0.05 * five), tilt: 0.375 };
  const k = Math.exp(mix(Math.log(from.k), Math.log(150), e));
  return orbitStage({ at: [mix(from.at[0], 9, e), mix(from.at[1], -3, e)], px: [960, mix(600, 796, e)], k, tilt: mix(from.tilt, 0.5, e), f: 900 });
};

// ── H.07 / H.08 · die Liste als Straße, der Laster, die vier Worte ──
const PAPIER7 = ['#cbbfd2', '#fff4df', '#857aae'];
const SATZ8 = ['“Deploy', 'total', 'public', 'surveillance.”'];
const TEXT8 = { x0: 3.72, x1: 14.42, near: -3.86, far: -2.3 };
const satz8 = () => kreide(SATZ8.join(' '), 260, { farbe: '#10154a', art: 'farbe', dichte: 1 });
/** Anfang und Ende jedes Wortes als Anteil der Zeile */
const anteile8 = () => memo('f131 h08 anteile', () => {
  const [, probe] = canvas(8, 8);
  const style = { size: 260, font: 'serif', weight: 800 };
  const all = widthOf(probe, SATZ8.join(' '), style) + 78;
  return SATZ8.map((word, i) => { const vor = widthOf(probe, SATZ8.slice(0, i).join(' ') + (i ? ' ' : ''), style); return [(vor + 39) / all, (vor + 39 + widthOf(probe, word, style)) / all]; });
});
const KAM8 = { x: 1490, y: 214, size: 590 };
const kam8 = { yaw: -36, pitch: 34, von: 6 };
/** Der Mast der Kamera steht auf einem Sockel hinter der Straße */
function sockel8(ctx, dx, y) {
  const x = 1652 + dx;
  form(ctx, [[x - 60, y + 4], [x + 70, y + 4], [x + 320, y + 30], [x + 60, y + 30]], 'rgba(5,6,34,.6)');
  form(ctx, [[x - 74, y + 12], [x - 58, y - 26], [x + 58, y - 26], [x + 74, y + 12]], '#22407f', sh(x - 80, 0, x + 10, 0, '#7ea6ea', 0.85), sh(x + 80, 0, x + 10, 0, '#101c4c', 0.8));
}
/** Die Schrift liegt auf der Straße, aber nur halb so schräg wie die Fahrbahn: so bleibt sie eine gerade Zeile */
const sanft8 = (S) => ({ ...S, h: S.h, f: S.f, d: S.d, yh: S.yh, Y: (...p) => S.Y(...p), X: (x, z) => mix(S.X(x, z), S.X(x, -3), 0.72) });
function belag8(ctx, S, x0, x1, near, far) {
  form(ctx, [S.pt(x0, 0, near), S.pt(x1, 0, near), S.pt(x1, 0, far), S.pt(x0, 0, far)], PAPIER7[0], sh(1000, S.Y(0, near), 1000, S.Y(0, far) - 30, PAPIER7[1], 0.5), sh(1900, 800, 1000, 760, PAPIER7[2], 0.5));
  for (const z of [near + 0.13, far - 0.1]) form(ctx, [S.pt(x0, 0, z), S.pt(x1, 0, z), S.pt(x1, 0, z + 0.05), S.pt(x0, 0, z + 0.05)], '#6f66a0');
}
/** Der Übergang vom Papierstreifen in die Fahrbahn: läuft nach links weich aus */
const naht8 = (S, near, far) => art('f131 h07 naht', 420, H, (c) => {
  belag8(c, S, 2.6, 6, near, far);
  c.globalCompositeOperation = 'destination-in';
  const g = c.createLinearGradient(150, 0, 380, 0);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000');
  c.fillStyle = g; c.fillRect(0, 0, 420, H);
});
function h07(ctx, t, s) {
  const S = kamera7(t, s.a);
  raum4(ctx, t, [1, 1, 1], 0.6 * (1 - at(t, s.r('H.08') - 0.3, 0.4, s2)), 1, 1);
  stadtRuhig(ctx, 'h07', S, t);
  // die Liste rollt als Fahrbahn aus
  const roll = q4(lin(s.a - LEAD7 + DUR7 - 0.12, s.w('list') + 0.75, t));
  const [near, far] = [-4.12, -1.92];
  const [x0, x1] = [4.0, mix(4.02, 19, roll)];
  const road = [S.pt(x0, 0, near), S.pt(x1, 0, near), S.pt(x1, 0, far), S.pt(x0, 0, far)];
  const mast = { halter: { art: 'mast', nach: [250, 430] } };
  innen(ctx, rect(-60, -60, W + 120, 60 + S.Y(0, far) + 6), (c) => kamera(c, KAM8.x, KAM8.y, KAM8.size, { ...kam8, ...mast, tuch: 0, silhouette: null, t }));
  sockel8(ctx, 0, S.Y(0, far));
  if (roll > 0) {
    form(ctx, [S.pt(x0, 0, near), S.pt(x1, 0, near), [S.pt(x1, 0, near)[0], S.Y(0, near) + 22], [S.pt(x0, 0, near)[0], S.Y(0, near) + 22]], '#1a1450');
    belag8(ctx, S, x0, x1, near, far);
  }
  listenband(ctx, BAND7, BREIT7, { farbe: PAPIER7, zeilen: 26, flach: s2(clamp(roll * 4)) }); // wo die Schrift beginnt, ist das Papier schon Fahrbahn
  if (roll >= 1) ctx.drawImage(naht8(S, near, far), 0, 0);
  else if (roll > 0.3) blass(ctx, s2(lin(0.3, 0.6, roll)), (c) => c.drawImage(naht8(S, near, far), 0, 0));
  if (roll > 0 && roll < 1) { // das Ende ist noch gerollt
    const [a, b] = [S.pt(x1, 0, near), S.pt(x1, 0, far)];
    rolle(ctx, [a[0], a[1] - 60], [b[0], b[1] - 40], 62, { rb: 42, dreh: 6 * roll, licht: '#ffffff', ton: PAPIER7 });
  }
  // der Laster fährt darüber, hält auf den vier Worten und fährt weiter
  const share = anteile8();
  const xAt = (v) => S.X(mix(TEXT8.x0, TEXT8.x1, v), -3);
  const words8 = ['deploy', 'total', 'public', 'surveillance'].map((w) => [s.w(w), s.we(w)]);
  const hinten = t < s.r('H.08') - 0.6
    ? mix(-2300, 60, c3o(lin(s.w('four words') - 0.42, s.w('four words') + 0.62, t)))
    : glide(t, [[s.r('H.08') - 0.36, 60], [words8[0][0] + 0.1, 210], ...words8.slice(0, 3).map(([, e], i) => [e - 0.04, xAt(share[i][1]) + 26]), [words8[3][1] - 0.12, xAt(1) + 60], [words8[3][1] + 0.45, 2300]]);
  // das Auge: das Tuch rutscht ab, das Cyan geht auf und leuchtet jedes Wort aus
  const rutsch = s.r('H.08') - 0.12;
  const slip = c3i(lin(rutsch, rutsch + 0.42, t));
  const auge = at(t, rutsch + 0.22, 0.3, s2);
  const opts = { ...kam8, tuch: 1 - slip, knoten: 1, enden: 0.75, auge, t, wind: 0.5 };
  const auf = words8.map(([a], i) => at(t, a - 0.02 + (i === 0 ? 0.14 : 0), 0.24, s2) * auge);
  const bis = auf.reduce((sum, v, k) => (k === 0 ? 0 : sum + v), 0);
  innen(ctx, road, (c) => share.forEach(([a, b], k) => { const m = (xAt(a) + xAt(b)) / 2; halo(c, m, 806, (xAt(b) - xAt(a)) * 0.6 + 70, '#c9f7ff', 0.85 * auf[k], { flat: 0.42 }); }));
  if (roll > 0) {
    const { picture } = satz8();
    innen(ctx, t < s.r('H.08') - 0.6 ? rect(hinten + 40, 600, 1700, 400) : rect(-60, 600, W + 120, 400), (c) => {
      if (t > s.w('and on it')) bodenbild(c, sanft8(S), picture, [TEXT8.x0, TEXT8.x1], [TEXT8.near, TEXT8.far]);
    });
  }
  // „on it were four words“: vier Felder der Liste sind noch leer, der Laster fährt darüber
  if (t < s.r('H.08') - 0.6) innen(ctx, rect(hinten + 1960, 600, W * 2, 400), (c) => share.forEach(([a, b], k) => {
    const an = at(t, s.w('and on it') - 0.1 + k * 0.13, 0.24, s2);
    if (an <= 0) return;
    const [l, r, y0, y1] = [xAt(a), xAt(mix(a, b, an)), 772, 846];
    form(c, (q) => q.roundRect(l, y0, Math.max(8, r - l), y1 - y0, 14), '#6d62a0', sh(l, y0 - 4, l, y1, '#4a3f80', 0.8));
  }));
  if (auge > 0) {
    const pick = (side) => { const lo = Math.floor(Math.min(bis, 2.999)); return mix(share[lo][side], share[lo + 1][side], bis - lo); };
    const { linse } = kameraPunkte(KAM8.x, KAM8.y, KAM8.size, kam8);
    lichtkegel(ctx, linse, 34, [xAt(pick(0)) - 20, 836], [xAt(pick(1)) + 20, 776], { kraft: 0.5 * auge, weit: 1.15 });
  }
  laster(ctx, hinten, 884, 1990, 480, { rad: hinten / 0.48, t });
  const weg = lin(rutsch + 0.34, rutsch + 0.42, t);
  innen(ctx, rect(-60, -60, W + 120, 60 + S.Y(0, far) + 6), (c) => {
    if (weg < 1) kamera(c, KAM8.x, KAM8.y, KAM8.size, opts);
    else kamera(c, KAM8.x, KAM8.y, KAM8.size, { ...opts, tuch: 0 });
  });
  if (weg > 0 && t < s.b - 0.35) { const f = fall8(t, s); fetzen(ctx, f.x, f.y, f.size, f.rot, t, { a: weg }); }
}
/** Das fallende Tuch, taumelt langsam nach links unten */
function fall8(t, s) {
  const v = t - (s.r('H.08') + 0.22);
  return { x: 1330 - 150 * v - 70 * Math.sin(v * 2.2), y: 420 + 58 * v + 16 * Math.sin(v * 4.4), size: 300, rot: 0.5 * Math.sin(v * 2.2 + 0.6) - 0.25 };
}

// ── Das fallende Tuch streift über deinen Bildschirm ──
const nachH09 = {
  k: 'fn', lead: 0.53, dur: 0.92,
  fn(ctx, u, before, after, t, s) {
    const nah = s2(clamp(u / 0.46));
    const f = fall8(t, s);
    (u < 0.47 ? before : after)(ctx);
    const weg = c3i(clamp((u - 0.5) / 0.5)) * 0.55 + 0.45 * clamp((u - 0.5) / 0.5) ** 2;
    fetzen(ctx, mix(f.x, 960, nah) + 260 * weg, mix(f.y, 600, nah) + 2150 * weg, mix(f.size, 3800, nah ** 1.7), f.rot * (1 - nah) + 0.32 * weg, t, { enden: 1 });
  },
};

// ── H.09 · dein Bildschirm, ganz nah: die Nachricht wird gelöscht ──
const NEIG9 = -10;
const K9 = 1.1;
const FELD9 = { x: 150, y: 372, w: 1290, h: 150, size: 92 };
const TASTE9 = { x: 1300, y: 858, w: 250, h: 122 };
/** Vom Bildschirm des Telefons (1600 breit) ins Bild */
const flach9 = ([x, y]) => { const a = NEIG9 * RAD; const [dx, dy] = [(x - 900) * K9, (y - 560) * K9]; return [960 + dx * Math.cos(a) - dy * Math.sin(a), 425 + dx * Math.sin(a) + dy * Math.cos(a)]; };
const TEXT9 = 'Text me when you get home.';
const breite9 = (n) => { const [, probe] = memo('f131 h09 probe', () => canvas(8, 8)); return n ? widthOf(probe, TEXT9.slice(0, n), { size: FELD9.size, font: 'sans', weight: 600 }) : 0; };
const strich9 = (n) => [FELD9.x + 52 + breite9(n) + 10, FELD9.y + FELD9.h / 2];
const tisch9 = () => memo('f131 h09 tisch', () => plate(W + 200, H + 200, (x, y) => 0.12 + 0.5 * Math.exp(-((Math.hypot(x - 1750, y - 60) / 900) ** 1.5)), [[0, '#07091f'], [0.4, '#1a1a4e'], [1, '#4f5cb4']], { grain: 0.34, seed: 91 }));
const glas9 = () => memo('f131 h09 glas', () => plate(1680, 1500, (x, y) => 0.14 + 0.2 * (y / 1500) + 0.36 * Math.exp(-((Math.hypot(x - 1500, y - 200) / 700) ** 1.6)), [[0, '#060a2a'], [0.35, '#0f1a56'], [1, '#2f58ad']], { grain: 0.26, seed: 92 }));
const TASTEN9 = [['q w e r t y u i o p'.split(' '), 0], ['a s d f g h j k l'.split(' '), 70], ['z x c v b n m'.split(' '), 226]];
function druck9(t, s) { // so oft und so weit drückt der Finger: erst einmal, dann hält er
  const los = s.w('message') - 0.1;
  const aus = s.we('unnecessary') + 0.02;
  return { los, aus, tief: at(t, los - 0.12, 0.12, s2) * (1 - at(t, aus, 0.22, s2)) };
}
function hand9(ctx, t, tief) {
  const [x, y] = flach9([TASTE9.x + 150, TASTE9.y + 74]);
  const tip = [x + 26 * (1 - tief), y - 34 * (1 - tief)];
  const options = { side: 'left', pose: POSE.press, yaw: 90, roll: -52, elbow: [2050, 1300] };
  const palm = aim(tip, 'index', 760, options);
  form(ctx, handPath(palm[0] - 34, palm[1] + 40 + 20 * (1 - tief), 760, options), 'rgba(4, 7, 30, .5)');
  hand(ctx, ...palm, 760, { ...options, look: du.look, l: 0.9, r: 0.1, top: 0.5, shade: 0.75, t: null });
}
function h09(ctx, t, s, { ohneStrich = false } = {}) {
  const share = lin(s.a - 0.5, s.b + 0.3, t);
  const { los, aus, tief } = druck9(t, s);
  ctx.drawImage(tisch9(), -100, -100);
  const n = Math.ceil(TEXT9.length * (1 - lin(los, aus, t)));
  const zoom = mix(1, 1.05, s2(share));
  sicht(ctx, [960, 450], [960, 450], zoom, (c0) => { sicht(c0, [900, 560], [960, 425], K9, (c) => {
    // Gerät
    c.save(); c.translate(26, 40); form(c, (q) => q.roundRect(-40, -420, 1680, 1900, 150), '#050720'); c.restore();
    form(c, (q) => q.roundRect(-46, -426, 1692, 1900, 150), '#25357c', sh(1660, 0, 1580, 0, '#a9e9ff', 0.9), sh(-60, 0, 20, 0, '#0b1240', 0.8));
    form(c, (q) => q.roundRect(-4, -390, 1608, 1840, 116), '#0c1444', (q) => q.drawImage(glas9(), -40, -400));
    // ältere Nachrichten, nur als Balken
    form(c, (q) => q.roundRect(70, -40, 640, 118, 48), '#243573', sh(60, -50, 200, 80, '#4d6bc4', 0.5));
    form(c, (q) => q.roundRect(120, 6, 420, 22, 11), '#5a78cc'); 
    form(c, (q) => q.roundRect(760, 138, 760, 118, 48), '#2c4390', sh(1530, 120, 1300, 260, '#6d94e6', 0.6));
    form(c, (q) => q.roundRect(812, 184, 560, 22, 11), '#7d9ee8');
    // Eingabefeld
    const voll = n / TEXT9.length;
    halo(c, FELD9.x + 60 + breite9(n) / 2, FELD9.y + 75, 240 + breite9(n) * 0.62, P.amber, 0.5 * voll, { flat: 0.5 });
    form(c, (q) => q.roundRect(FELD9.x - 60, FELD9.y, FELD9.w + 120, FELD9.h, 75), '#f0e6d4', sh(FELD9.x - 60, 0, FELD9.x + 900, 0, mixHex('#d9dcf2', '#ffdf9e', st(voll, 4)), 0.9), sh(0, FELD9.y + FELD9.h + 10, 0, FELD9.y + 80, '#a79cc0', 0.5));
    type(c, TEXT9.slice(0, n), FELD9.x + 52, FELD9.y + 108, { size: FELD9.size, font: 'sans', weight: 600, color: '#2a1a2e' });
    const an = t < aus ? 1 : 0.5 + 0.5 * Math.cos((t - aus) * 2 * Math.PI * 1.5) > 0.5 ? 1 : 0.12;
    if (!ohneStrich) { const [cx, cy] = strich9(n); form(c, (q) => q.roundRect(cx, cy - 52, 11, 104, 5), rgba('#e08a1e', Math.max(an, 0.12))); }
    // Tastatur
    TASTEN9.forEach(([letters, inset], row) => letters.forEach((letter, i) => {
      const [x, y] = [66 + inset + i * 149, 566 + row * 146];
      form(c, (q) => q.roundRect(x, y, 128, 122, 24), '#2a3d8a', sh(x + 130, y - 10, x + 20, y + 100, '#5f86da', 0.65), sh(x, y + 130, x, y + 84, '#121c54', 0.8));
      type(c, letter, x + 64, y + 82, { size: 62, font: 'sans', weight: 500, align: 'center', color: flach9([x + 64, y + 100])[1] < 868 ? '#e6ecff' : '#8fa2e2' });
    }));
    // die Löschtaste
    const { x, y, w, h } = TASTE9;
    c.save(); c.translate(0, 9 * tief);
    form(c, (q) => q.roundRect(x, y, w, h, 24), mixHex('#4763c4', '#9fe9ff', st(0.6 * tief)), sh(x + w, y - 10, x + 30, y + 90, '#b9dcff', 0.7), sh(x, y + h + 8, x, y + h - 38, '#182560', 0.8));
    form(c, [[x + 62, y + 61], [x + 100, y + 28], [x + 192, y + 28], [x + 192, y + 94], [x + 100, y + 94]], '#0f1a52'); // Pfeil nach links mit Kreuz
    strich(c, [[x + 124, y + 46], [x + 158, y + 76]], '#d6ecff', 9); strich(c, [[x + 158, y + 46], [x + 124, y + 76]], '#d6ecff', 9);
    c.restore();
  }, NEIG9 * RAD);
  hand9(c0, t, tief);
  });
}

// ── Der blinkende Strich ist der Punkt auf der Karte ──
const LEAD10 = 0.15;
const DUR10 = 1.0;
const FLACH10 = 0.38; // ab hier ist die Karte zu sehen, noch ganz flach
const relief10 = (t, a) => s2(lin(a - LEAD10 + 0.28 * DUR10, a - LEAD10 + 1.05 * DUR10, t));
const nachH10 = {
  k: 'fn', lead: LEAD10, dur: DUR10,
  fn(ctx, u, before, after, t, s) {
    const e = q4(u);
    const from = flach9(strich9(0)).map((v, i) => [960, 450][i] + (v - [960, 450][i]) * 1.05);
    const a10 = s.r('H.10');
    const S = karte10(t, a10);
    const to = punkt10(t, s, S, a10);
    const [x, y] = [mix(from[0], to[0], e), mix(from[1], to[1], e)];
    // auf den Strich zu, bis das Feld das ganze Bild ist und dunkel wird; darunter kommt die Karte aus derselben Nähe
    const k = Math.exp(mix(0, Math.log(16), s2(clamp(u / 0.75))));
    // der Bildschirm dimmt auf das Dunkel der Karte, dann stehen die Häuserblöcke daraus auf wie Tasten
    if (u < FLACH10) { sicht(ctx, from, [x, y], k, before); szene(ctx, s2(lin(0.1, 0.37, u)), after); } else after(ctx);
    const rund = s2(lin(0.1, 0.7, u));
    const [w, h] = [mix(12 * 1.15, 34, rund), mix(104 * 1.15, 34, rund)];
    halo(ctx, x, y, mix(10, 190, rund), P.amber, 0.9 * rund);
    form(ctx, (c) => { c.save(); c.translate(x, y); c.rotate(NEIG9 * RAD * (1 - rund)); c.roundRect(-w / 2, -h / 2, w, h, Math.min(w, h) / 2); c.restore(); }, mixHex('#e08a1e', '#fff0b8', st(rund)));
  },
};

// ── H.10 · die Karte als Relief ──
const karte10 = (t, a) => { const v = lin(a - LEAD10, a + 3, t); return orbitStage({ at: [mix(-0.9, 0.9, s2(v)), 1.1], px: [960, 590], k: mix(200, 128, relief10(t, a)) * mix(1, 1.05, v), tilt: 0.62, rot: mix(0.42, 0.34, v), f: 1700 }); };
const WEG10 = [[-6.4, -2.6], [-3.4, -2.6], [-3.4, -0.35], [0.45, -0.35], [0.45, 1.75], [2.1, 1.75]];
const HAUS10 = [2.95, 2.5];
const lang10 = (() => { const parts = WEG10.slice(1).map(([x, z], i) => Math.hypot(x - WEG10[i][0], z - WEG10[i][1])); return { parts, all: parts.reduce((a, b) => a + b, 0) }; })();
const stelle10 = (v) => { let rest = clamp(v) * lang10.all; for (let i = 0; i < lang10.parts.length; i++) { if (rest <= lang10.parts[i] || i === lang10.parts.length - 1) { const w = rest / lang10.parts[i]; return [mix(WEG10[i][0], WEG10[i + 1][0], w), mix(WEG10[i][1], WEG10[i + 1][1], w), i]; } rest -= lang10.parts[i]; } return [0, 0, 0]; };
const lauf10 = (t, s, a) => mix(0.36, 1, s2(lin(a - 0.1, s.T.G('safe', 0, a) + 0.12, t)));
const hoch10 = (S, x, y, z) => { const [tx, tz] = S.turn(x, z); return S.pt(tx, y, tz); };
const punkt10 = (t, s, S, a) => { const [x, z] = stelle10(lauf10(t, s, a)); return hoch10(S, x, 0.03, z); };
const BLOCKS10 = (() => {
  const random = memo('f131 h10 r', () => { let k = 7; return () => { k = (k * 16807) % 2147483647; return k / 2147483647; }; });
  const xs = [-13, -10.4, -8.2, -5.9, -3.4, -1.5, 0.45, 2.1, 4.6, 6.9, 9.4, 12];
  const zs = [-7.4, -4.9, -2.6, -0.35, 1.75, 3.9, 6.4, 9, 12];
  const list = [];
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < zs.length - 1; j++) {
    const g = 0.2;
    const [x0, x1, z0, z1] = [xs[i] + g, xs[i + 1] - g, zs[j] + g, zs[j + 1] - g];
    if (random() > 0.45) { const m = mix(x0, x1, 0.35 + 0.3 * random()); list.push([x0, m - 0.06, z0, z1, 0.1 + 0.26 * random()], [m + 0.06, x1, z0, z1, 0.1 + 0.26 * random()]); } else list.push([x0, x1, z0, z1, 0.08 + 0.24 * random()]);
  }
  return list.filter(([x0, x1, z0, z1]) => !(HAUS10[0] > x0 && HAUS10[0] < x1 && HAUS10[1] > z0 && HAUS10[1] < z1));
})();
const grund10 = () => memo('f131 h10 grund', () => plate(W + 200, H + 200, (x, y) => 0.2 + 0.3 * Math.exp(-((Math.hypot(x - 1200, y - 560) / 800) ** 1.6)), [[0, '#06112c'], [0.5, '#123a62'], [1, '#2f7fa6']], { grain: 0.3, seed: 101 }));
function h10(ctx, t, s, { ohnePunkt = false } = {}) {
  const S = karte10(t, s.a);
  ctx.drawImage(grund10(), -100, -100);
  const auf10 = relief10(t, s.a);
  const v = lauf10(t, s, s.a);
  const [dx, dz, ecke] = stelle10(v);
  const p = (x, y, z) => hoch10(S, x, y, z);
  const da = at(t, s.w('safe') - 0.02, 0.35, s2);
  // Straßen: helle Mittellinien, damit man eine Karte liest
  blass(ctx, auf10 * (1 - at(t, s.r('H.11') - 0.6, 0.3, s2)), (c) => {
    for (const z of [-7.4, -4.9, -2.6, -0.35, 1.75, 3.9, 6.4]) { const line = [p(-12, 0.01, z), p(11, 0.01, z)]; strich(c, line, rgba('#5fb4d6', 0.5), 4); }
    for (const x of [-10.4, -8.2, -5.9, -3.4, -1.5, 0.45, 2.1, 4.6, 6.9, 9.4]) { const line = [p(x, 0.01, -6.4), p(x, 0.01, 9)]; strich(c, line, rgba('#5fb4d6', 0.5), 4); }
  });
  // die Spur des Punktes
  const spur = [...WEG10.slice(0, ecke + 1), [dx, dz]].map(([x, z]) => p(x, 0.02, z));
  const gehtAus = (1 - at(t, s.r('H.11') - 0.75, 0.36, s2)) * s2(lin(0.72, 0.98, auf10)); // die Spur zeigt sich erst, wenn der Punkt auf ihr läuft
  if (gehtAus > 0) { strich(ctx, spur, rgba('#d98a2c', 0.9 * gehtAus), 15); strich(ctx, spur, rgba('#ffd98a', gehtAus), 6); }
  const licht = [dx, dz];
  const matt = (colour) => (auf10 < 1 ? mixHex('#123a62', colour, st(auf10, 24)) : colour);
  const [KUEHL, GLUT] = ['#3d8fb4', '#ffc069'];
  const order = BLOCKS10.map((b) => ({ b, far: S.turn((b[0] + b[1]) / 2, (b[2] + b[3]) / 2)[1] })).concat([{ haus: true, far: S.turn(...HAUS10)[1] }]).sort((m, n) => n.far - m.far);
  const [px, py] = p(dx, 0.03, dz);
  let punktDa = traeger === 'voll' ? false : ohnePunkt || t < s.a - LEAD10 + DUR10 - 1e-4 || t >= s.r('H.11') - 0.35;
  const punkt = () => { punktDa = true; halo(ctx, px, py, 190, P.amber, 0.9); form(ctx, (c) => c.roundRect(px - 17, py - 17, 34, 34, 17), '#fff0b8'); };
  const pf = S.turn(dx, dz)[1];
  const m10 = ctx.getTransform();
  const { width: b10, height: h10_ } = ctx.canvas;
  const imBild = (points) => { const xs = points.map(([x, y]) => m10.a * x + m10.c * y + m10.e); const ys = points.map(([x, y]) => m10.b * x + m10.d * y + m10.f); return Math.max(...xs) > -4 && Math.min(...xs) < b10 + 4 && Math.max(...ys) > -4 && Math.min(...ys) < h10_ + 4; };
  for (const { b, haus: isHaus, far } of order) {
    if (!punktDa && far < pf) punkt();
    if (isHaus) { haus10(ctx, (x, y, z) => p(x, y * auf10, z), da); continue; }
    const [x0, x1, z0, z1, h0] = b;
    const h = h0 * auf10;
    if (auf10 <= 0) continue;
    const deckt = s2(lin(0, 0.22, auf10));
    const top = [p(x0, h, z0), p(x0, h, z1), p(x1, h, z1), p(x1, h, z0)];
    const foot = [p(x0, 0, z0), p(x0, 0, z1), p(x1, 0, z1), p(x1, 0, z0)];
    if (!imBild([...top, ...foot])) continue;
    ctx.save();
    ctx.globalAlpha *= deckt;
    const near = Math.exp(-((Math.hypot((x0 + x1) / 2 - licht[0], (z0 + z1) / 2 - licht[1]) / 2.6) ** 2));
    const warm = st(near, 10);
    const [base, dark] = [mixHex('#1b4a73', '#7a5a5c', warm * 0.5), mixHex('#0a2342', '#6b3f34', warm * 0.8)].map(matt);
    // erst die Seiten, dann die Vorderseite, zuletzt das Dach: was von uns weg schaut, liegt darunter
    form(ctx, [top[3], top[2], foot[2], foot[3]], matt('#081c38'));
    form(ctx, [top[0], top[1], foot[1], foot[0]], mixHex(dark, matt(KUEHL), 0.25));
    form(ctx, [top[0], top[3], foot[3], foot[0]], dark, near > 0.12 && sh(...foot[0], ...top[0], GLUT, 0.5 * near * auf10));
    const stark = (0.35 + 0.5 * near) * auf10; // zwei feste Farben statt einer Mischfarbe je Bild: das Korn wird nur einmal gerechnet
    form(ctx, top, base, warm < 0.95 && sh(...top[1], ...top[3], KUEHL, stark * (1 - warm)), warm > 0.05 && sh(...top[1], ...top[3], GLUT, stark * warm));
    ctx.restore();
  }
  if (gehtAus > 0) strich(ctx, spur, rgba('#ffd98a', 0.5 * gehtAus), 6); // die Spur scheint durch die Blöcke
  if (!punktDa) punkt();
  // HOME meldet die Maschine: Schild in Cyan
  const [hx, hy] = p(HAUS10[0], 1.5, HAUS10[1]);
  const auf = bk(clamp((t - s.w('safe') + 0.02) / 0.34), 1.1);
  if (da > 0) {
    scaledSchild(ctx, hx, hy - 34, auf, (c) => {
      form(c, (q) => { q.roundRect(-170, -150, 340, 126, 30); }, '#0c5f80', sh(-170, -160, 40, -40, '#8fe6ff', 0.75));
      form(c, [[-26, -28], [26, -28], [0, 16]], '#0c5f80');
      type(c, 'HOME', 0, -56, { size: 88, font: 'sans', weight: 800, sp: 6, align: 'center', color: '#f4fdff' });
    });
  }
  // erst jetzt die drei Tipp-Punkte, sie gehen sofort wieder aus
  const tipp = at(t, s.w('before') + 0.12, 0.26, s2) * (1 - at(t, s.w('a word') - 0.02, 0.3, s2));
  if (tipp > 0.01) blase(ctx, hx - 420, hy + 40, 230, { tippt: 1, auf: tipp, licht: 0.9 * tipp, spitze: 'rechts', t });
}
const scaledSchild = (ctx, x, y, k, draw) => { if (k > 0.01) sicht(ctx, [0, 0], [x, y], k, draw); };
function haus10(ctx, p, an) {
  if (an > 0 && an < 1) { haus10(ctx, p, 0); blass(ctx, an, (c) => haus10(c, p, 1)); return; } // es geht an: das helle Haus über das dunkle
  const [cx, cz] = HAUS10;
  const [w, d, h] = [0.62, 0.5, 0.75];
  const warm = st(an);
  const q = (x, y, z) => p(cx + x, y, cz + z);
  if (an > 0) halo(ctx, ...q(0, 0.9, 0), 330 * an, P.amber, 0.85 * an);
  form(ctx, [q(-w, 0, -d), q(-w, h, -d), q(0, h + 0.55, -d), q(w, h, -d), q(w, 0, -d)], mixHex('#28598a', '#f0a94e', warm), sh(...q(-w, 0.9, -d), ...q(w, 0, -d), mixHex('#4f9cc4', '#ffe3a0', warm), 0.7));
  form(ctx, [q(-w, 0, -d), q(-w, h, -d), q(-w, h, d), q(-w, 0, d)], mixHex('#17406a', '#c07a3a', warm));
  form(ctx, [q(-w * 1.12, h - 0.06, -d * 1.12), q(0, h + 0.62, -d * 1.12), q(0, h + 0.62, d * 1.12), q(-w * 1.12, h - 0.06, d * 1.12)], mixHex('#2f74a4', '#ffcf6e', warm), sh(...q(0, h + 0.6, 0), ...q(-w, h, 0), mixHex('#6fc0e4', '#fff3c4', warm), 0.8));
  form(ctx, [q(w * 1.12, h - 0.06, -d * 1.12), q(0, h + 0.62, -d * 1.12), q(0, h + 0.62, d * 1.12), q(w * 1.12, h - 0.06, d * 1.12)], mixHex('#1c4f7c', '#f0a94e', warm), sh(...q(0, h + 0.6, 0), ...q(w, h, 0), mixHex('#3a86b0', '#ffe09a', warm), 0.7));
  form(ctx, [q(0.02, 0, -d), q(0.02, 0.5, -d), q(0.3, 0.5, -d), q(0.3, 0, -d)], mixHex('#0b2342', '#fff0b8', warm));
}

// ── Der Punkt weitet sich zum Kreis: die Karte kommt so nah, bis man auf der Straße steht ──
const nachH11 = {
  k: 'fn', lead: 0.35, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    const e = q4(clamp(u / 0.62));
    const S = karte10(t, s.a);
    const from = punkt10(t, s, S, s.a);
    const to = ort11(t, s.r('H.11'), s).home;
    const [x, y] = [mix(from[0], to[0], e), mix(from[1], to[1], e)];
    const k = Math.exp(mix(0, Math.log(44), s2(clamp(u / 0.62)))); // mitten in die Straße hinein, bis nur noch Asphalt zu sehen ist
    const asphalt = s2(lin(0.3, 0.54, u)); // aus der Nähe bekommt er sein eigenes Korn, erst dann stehen Haus und Leute da
    const da = s2(lin(0.55, 0.66, u));
    if (asphalt < 1) sicht(ctx, from, [x, y], k, before);
    blass(ctx, asphalt, (c) => c.drawImage(pflaster11(), -100, -100));
    szene(ctx, da, after);
    const r = mix(17, RING11, e);
    const flat = mix(1, FS11, e);
    const leer = s2(lin(0.05, 0.45, u));
    if (leer < 1) form(ctx, (c) => c.ellipse(x, y, r * (1 - 0.4 * leer), r * flat * (1 - 0.4 * leer), 0, 0, 7), rgba('#fff0b8', 1 - leer));
    ring8(ctx, x, y, r, flat, Math.min(1, u * 4), 9);
  },
};

// ── H.11 bis H.13 · ein Kreis um ihre Füße, einer um deine, dann steigt die Kamera, bis die Spuren die Stadt zuweben ──
const FS11 = 0.42;
const K11 = 232;
const RING11 = 158;
const BLOCK = 40; // Meter von Straße zu Straße
/** Kamera: Mitte in Metern, Pixel je Meter, Stauchung in der Tiefe */
function auge11(t, a, s) {
  const steigt = s.T.G('every night', 0, a) - 0.3;
  const v = s2(lin(steigt, steigt + 1.9, t));
  const k = Math.exp(mix(Math.log(K11), Math.log(54 / BLOCK), v));
  return { v, k, fs: mix(FS11, 1, s2(clamp(v * 3))), x: 0.35 + 0.12 * (t - a), z: mix(0.5, 0, clamp(v * 3)), steigt };
}
const weg11 = (t, a, s) => { // sie geht, geht schneller, bleibt stehen
  const G = (w) => s.T.G(w, 0, a);
  return glide(t, [[a - 0.8, -0.55], [G('it would only') + 0.2, 0.05], [G('have to follow') + 0.05, 0.85], [G('follow them') + 0.2, 1.85], [G('and you') - 0.35, 2.05], [G('and you') + 6, 2.05]]);
};
const DU11 = { x: -2.35, z: -0.55 };
function ort11(t, a, s) {
  const E = auge11(t, a, s);
  const px = (x, z) => [960 + (x - E.x) * E.k, 610 - (z - E.z) * E.k * E.fs];
  const hx = weg11(t, a, s);
  // der Kreis gleitet: etwas träge hinterher, überholt nie, wartet dann
  const rx = (weg11(t - 0.13, a, s) + weg11(t - 0.2, a, s)) / 2;
  return { E, px, hx, home: px(rx, 0.35) };
}
const pflaster11 = () => memo('f131 h11 boden', () => plate(W + 200, H + 200, (x, y) => 0.24 + 0.16 * Math.exp(-((Math.hypot(x - 1200, (y - 700) * 1.6) / 760) ** 1.8)) + 0.05 * Math.sin(x * 0.011) * Math.sin(y * 0.017), [[0, '#0a0f36'], [0.5, '#223a86'], [1, '#5f86d6']], { grain: 0.32, seed: 111 }));
function h11(ctx, t, s, { ohneRing = false } = {}) {
  const { E, px, hx, home: ringAn } = ort11(t, s.a, s);
  const { k, fs, v } = E;
  ctx.drawImage(pflaster11(), -100, -100);
  const q = (x0, z0, x1, z1) => { const [a, b] = [px(x0, z1), px(x1, z0)]; return rect(a[0], a[1], b[0] - a[0], b[1] - a[1]); };
  const nah = 1 - s2(clamp((v - 0.1) / 0.3));
  if (nah > 0) blass(ctx, nah, (c) => {
    // Straße unten, Gehweg mit Platten, Hauswand oben
    form(c, q(-40, -8, 40, -1.55), '#141d52', sh(0, px(0, -1.55)[1], 0, px(0, -4)[1], '#2c4290', 0.6));
    form(c, q(-40, -1.55, 40, -1.36), '#6f8fdc', sh(0, px(0, -1.36)[1], 0, px(0, -1.55)[1], '#b9ccff', 0.7));
    for (let i = -14; i < 16; i++) form(c, q(i * 1.15 - 0.02, -1.36, i * 1.15 + 0.02, 2.5), rgba('#101a55', 0.75));
    for (const z of [-0.2, 0.95, 2.1]) form(c, q(-40, z - 0.025, 40, z + 0.025), rgba('#101a55', 0.75));
    for (let i = -6; i < 7; i++) form(c, q(i * 3.4, -3.2, i * 3.4 + 1.8, -3.05), '#8ea6e4');
  });
  if (v < 0.35) { // Hecke und Hauswand oben, sie kippen weg, wenn die Kamera steigt
    const up = Math.sqrt(1 - fs * fs);
    const [, yb] = px(0, 2.5);
    const high = 3.4 * k * up;
    if (high > 4) {
      form(ctx, rect(-60, yb - high, W + 120, high), '#1b2563', sh(0, yb, 0, yb - high * 0.7, '#3b57ae', 0.6));
      for (let i = -3; i < 4; i++) {
        const [dx] = px(i * 4.6 + 0.6, 2.5);
        const lit = i === 0;
        ctx.save(); ctx.translate(dx, yb); ctx.scale(1, up);
        if (lit) haustuer(ctx, 0, 0, 2.05 * k, { licht: 1, faecher: 0.8, stufen: 0, t });
        else { const d = art('f131 h11 tuer aus', 400, 760, (c) => haustuer(c, 200, 740, 2.05 * K11, { licht: 0, faecher: 0, stufen: 0 })); ctx.drawImage(d, -200 * (k / K11), -740 * (k / K11), 400 * (k / K11), 760 * (k / K11)); }
        ctx.restore();
        const [wx] = px(i * 4.6 + 2.6, 2.5);
        form(ctx, rect(wx, yb - 2.5 * k * up, 1.3 * k, 1.5 * k * up), '#0c1440', sh(wx, yb - 2.5 * k * up, wx + 1.2 * k, yb - k * up, '#2f4aa0', 0.7));
        form(ctx, rect(wx - 0.08 * k, yb - 1.02 * k * up, 1.46 * k, 0.1 * k * up), '#5f7fd0');
      }
    }
  }
  // von oben: Häuserblöcke zwischen den Straßen
  const c0 = BLOCK * k;
  const [ox, oy] = [px(0, 0)[0], px(0, 0)[1]];
  const oben = s2(clamp((v - 0.22) / 0.25));
  if (oben > 0) blass(ctx, oben, (c) => {
    c.fillStyle = '#0c1442';
    c.fillRect(-60, -60, W + 120, H + 120);
    const m = 0.13;
    for (let i = Math.floor(-ox / c0) - 1; i <= (W - ox) / c0; i++) for (let j = Math.floor(-oy / (c0 * fs)) - 1; j <= (H - oy) / (c0 * fs); j++) {
      const n = ((i * 73856093) ^ (j * 19349663)) >>> 0;
      const g = c0 * (1 - 2 * m);
      const rand = (20 / 300) * g;
      c.drawImage(block13(n, g > 420), ox + (i + m) * c0 - rand, oy + (j + m) * c0 * fs - rand * fs, g + 2 * rand, (g + 2 * rand) * fs);
    }
  });
  // die Spuren: Nacht für Nacht, zuerst nur die der beiden Kreise
  const zieht = lin(E.steigt + 0.05, E.steigt + 1.0, t);
  if (zieht > 0 && v < 0.75) {
    const dick = 11 * (1 - s2(lin(0.55, 0.75, v)));
    const spurAb = ([x, y], way) => { const long = 5200 * zieht ** 2; const line = [[x, y]]; for (let i = 1; i <= 24; i++) line.push([x + way * (i / 24) * long, y + Math.sin(i * 0.8) * 0.03 * k]); strich(ctx, line, '#0f5f86', dick + 5); strich(ctx, line, '#7fe0fa', dick); };
    spurAb(ringAn, -1); spurAb(px(DU11.x, DU11.z), -1);
    if (zieht > 0.4) { spurAb(ringAn, 1); spurAb(px(DU11.x, DU11.z), 1); }
  }
  if (v > 0.55) gewebe(ctx, { ox, oy, c: c0, dick: dick13(t, s, c0), da: spur13(t, s) });
  // Menschen und ihre Kreise
  const zwei = at(t, s.w('and you') + 0.12, 0.35, s2);
  const h = 1.72 * k * Math.sqrt(1 - (fs * 0.8) ** 2) * 1.05;
  const klein = Math.max(k / K11, 0.05);
  const [ux, uz] = [DU11.x, DU11.z];
  const you = px(ux, uz);
  const r = RING11 * klein;
  const fern = 1 - s2(lin(s.r('H.14') - 1.35, s.r('H.14') - 0.95, t));
  if (traeger === 'voll' || (!ohneRing && t >= s.a - 0.35 + 1.15 - 1e-4)) ring8(ctx, ringAn[0], ringAn[1], r, fs, fern, 9 * Math.sqrt(klein));
  ring8(ctx, you[0], you[1], r * mix(1.9, 1, zwei), fs, zwei * fern, 9 * Math.sqrt(klein));
  if (h > 14) {
    const her = px(hx, 0.35);
    const tempo = clamp((weg11(t + 0.05, s.a, s) - weg11(t - 0.05, s.a, s)) / 0.1 / 1.1);
    // das eine Licht ist die Haustür: beide werfen ihren Schatten von ihr weg auf uns zu
    const [tuer] = px(0.6, 2.5);
    const ab = (p) => { const weit = clamp((p[0] - tuer) / (2.6 * k), -1.2, 1.2); return [0.62 * h * weit, 0.3 * h]; };
    wurf(ctx, her[0], her[1], h, ab(her), (c) => personS(c, 0, 0, 1000, { look: flatLook('#0b1240'), hair: WHO.home.hair, ph: hx / (STRIDE * 1.72), amp: clamp(tempo * 1.4) }), 0.92);
    wurf(ctx, you[0], you[1], h * 1.02, ab(you), (c) => personF(c, 0, 0, 1000, { look: flatLook('#0b1240'), arms: 'pocket' }), 0.92);
    for (const p of [her, you]) form(ctx, (c) => c.ellipse(p[0], p[1] + 1, 0.1 * h, 0.022 * h, 0, 0, 7), 'rgba(7,10,40,.8)');
    personS(ctx, her[0], her[1], h, { ...home, t, ph: hx / (STRIDE * 1.72), amp: clamp(tempo * 1.4), l: 0.7, r: 0.3, front: 0, shade: 0.55, wind: 0.5 * tempo, turn: mix(1, -0.55, at(t, s.w('them') + 0.02, 0.4, s2) * (1 - at(t, s.w('and you') + 0.2, 0.4, s2))) });
    personF(ctx, you[0], you[1], h * 1.02, { ...du, t, l: 0.2 + 0.4 * zwei, r: 0.7, shade: 0.6, nod: mix(0.1, -0.8, zwei), turn: mix(0.7, 0, zwei), arms: 'pocket' });
  }
}
/** Fadenstärke und wann welcher Faden liegt. Zeit läuft in Nächten: erst einzelne Wege, am Ende ein dichtes Gewebe */
const dick13 = (t, s, c) => Math.min(0.93, 11 / c + 0.93 * s2(lin(s.w('every night') + 0.9, s.r('H.14') - 0.6, t)));
const spur13 = (t, s) => {
  const los = s.w('every night') + 0.05;
  const ende = s.r('H.14') - 0.7;
  return (kind, line, along) => {
    const n = Math.abs(Math.sin(line * 12.9898 + kind * 78.233) * 43758.5453) % 1;
    const erst = kind === 0 ? line === 0 : line === 0;
    const start = erst ? los : los + 0.35 + (ende - los - 0.75) * (0.55 * n + 0.45 * Math.min(1, Math.abs(line) / 16));
    const reach = (t - start) * (erst ? 26 : 62); // Zellen, die der Faden schon gelaufen ist
    const dir = n > 0.5 ? 1 : -1;
    return erst ? clamp(reach - Math.abs(along)) : clamp(reach - (along * dir + 22));
  };
};

/** Zwei Böden gehen weich ineinander über: über der Naht y wird es `high` px lang dunkel wie der untere */
function saum(ctx, y, farbe, high, a = 1) {
  if (y < -60 || y - high > H) return;
  const g = ctx.createLinearGradient(0, y - high, 0, y);
  g.addColorStop(0, rgba(farbe, 0)); g.addColorStop(0.6, rgba(farbe, 0.6 * a)); g.addColorStop(1, rgba(farbe, a));
  ctx.fillStyle = g;
  ctx.fillRect(-60, y - high, W + 120, high + 2);
}
// ── Die Kamera senkt sich: das Gewebe ist ein Vorhang, unter seiner Kante stehst du ──
const nachH14 = weich({ k: 'fn', lead: 0.35, dur: 0.45, fn(ctx, u, before, after) { after(ctx); } }, { an: 0.3 });

// ── H.14 · du ziehst am Faden, das Gewebe ribbelt auf ──
const NACHT14 = stage({ x: 0.4, h: 1.5, d: 6.5, yh: 548, f: 1050, cx: 760 });
const DU14 = { x: 1390, y: 884, h: 470 };
const boden14 = () => memo('f131 h14 boden', () => plate(W + 200, 640, (x, y) => 0.14 + 0.24 * (y / 640) + 0.2 * Math.exp(-((Math.hypot(x - 1450, (y - 300) * 2) / 520) ** 2)), [[0, '#070b28'], [0.4, '#15225c'], [1, '#3c5cb4']], { grain: 0.34, seed: 141 }));
function strasse14(ctx, t) {
  void t;
  standbild(ctx, 'h14', (c) => {
    c.drawImage(himmel('h14', W + 200, 760, [760, 760], 0.42, [[0, '#050822'], [0.5, '#0d1648'], [1, '#2a4498']]), -100, -100);
    sterne(c, 0, 70, 380, 141);
    strassenzug(c, NACHT14, { seite: -1, x: 6, seed: 21, von: 1.5, bis: 60, hoehe: 0.8 });
    strassenzug(c, NACHT14, { seite: 1, x: 6.4, seed: 33, von: 1.5, bis: 60, hoehe: 0.8 });
    c.drawImage(boden14(), -100, 548);
    for (const x of [-4, 4]) form(c, [NACHT14.pt(x, 0, 60), NACHT14.pt(x + 0.24, 0, 60), NACHT14.pt(x + 0.24, 0, -5), NACHT14.pt(x, 0, -5)], '#2a3f8c');
    laterne(c, ...NACHT14.pt(-4.3, 0, 5), 4.2 * NACHT14.k(5), { an: 0 });
    laterne(c, ...NACHT14.pt(4.6, 0, 13), 4.2 * NACHT14.k(13), { an: 0, nach: -1 });
  });
}
/** Wie weit aufgeribbelt ist, in Maschen: die Front läuft schräg von rechts unten nach links oben */
const FAHRT14 = 690;
const ribbel14 = (t, s) => 33 * s2(lin(s.w('asked again') - 0.32, s.r('H.15') - 0.36, t)) ** 1.25;
const hand14 = (t, s) => { const pull = Math.max(0, Math.sin((t - s.a) * 7.5)) * lin(s.a + 0.35, s.a + 0.6, t); return { pull, x: DU14.x - 0.197 * DU14.h + 24 * pull, y: DU14.y - 0.687 * DU14.h + 10 * pull }; };
function faden14(t, s, front) {
  const hand = hand14(t, s);
  const wave = (k) => 10 * Math.sin(t * 9 + k);
  return spline([front, [mix(front[0], hand.x, 0.35), mix(front[1], hand.y, 0.35) + 60 + wave(0)], [mix(front[0], hand.x, 0.7), mix(front[1], hand.y, 0.7) + 40 + wave(1)], [hand.x, hand.y]], 90);
}
/** Der lose Faden hinter deiner Hand: fällt und liegt in Schlingen */
const haufen14 = (t, s, menge) => {
  const hand = hand14(t, s);
  const count = 3 + Math.round(22 * menge);
  return spline([[hand.x, hand.y], [hand.x + 30, hand.y + 130], [hand.x - 10, DU14.y - 60], ...Array.from({ length: count }, (_, k) => [DU14.x - 190 + 78 * Math.cos(k * 2.3) + 26 * Math.sin(k), DU14.y - 2 - 1.6 * k + 17 * Math.sin(k * 2.3)])], 150);
};
const garnStrich = (ctx, line, w = 9) => { strich(ctx, line, '#0d4f74', w + 5); strich(ctx, line, '#57c9ec', w); strich(ctx, line.map(([x, y]) => [x - 1, y - w * 0.22]), '#c9f6ff', w * 0.3); };
/** Raster, Unterkante und Front des Vorhangs */
function vorhang14(t, s) {
  const { E, px } = ort11(t, s.r('H.11'), s);
  const c = BLOCK * E.k;
  const [ox, y0] = px(0, 0);
  const oy = y0 - FAHRT14; // im Bild von H.14 hängt der Vorhang um die Fahrt höher
  const heb = s2(lin(s.a - 0.35, s.a + 0.55, t));
  const kante = 806;
  const los = ribbel14(t, s);
  const unten = Math.floor((kante - oy) / c);
  const rechts = Math.ceil((W - ox) / c);
  const col = mix(rechts, -4, clamp(los / 31));
  return { c, ox, oy, heb, kante, los, unten, rechts, front: [ox + col * c * 0.98, clamp(oy + (unten - los + (rechts - col) * 0.42) * c, -160, kante)] };
}
function h14(ctx, t, s) {
  const { c, ox, oy, heb, kante, los, unten, rechts, front } = vorhang14(t, s);
  ctx.save();
  ctx.translate(0, FAHRT14 * (1 - heb));
  strasse14(ctx, t);
  const da = (kind, line, along) => { const [col, row] = kind === 0 ? [along, line] : [line, along]; if (los <= 0) return 1; return clamp((unten - row) + (rechts - col) * 0.42 - los + 1); };
  if (los < 32.5) {
    blass(ctx, heb * (1 - los / 33), (q) => form(q, rect(-60, kante, W + 120, 60), 'rgba(4,6,28,.45)')); // Schatten des Vorhangs auf dem Boden
    ctx.save();
    ctx.beginPath(); // die Unterkante hängt in Bögen
    ctx.moveTo(-60, -60 - FAHRT14); ctx.lineTo(W + 60, -60 - FAHRT14);
    for (let x = W + 60; x >= -60; x -= 40) ctx.lineTo(x, kante + 6 + 12 * heb * Math.sin(x * 0.012 + t * 0.9));
    ctx.closePath(); ctx.clip();
    gewebe(ctx, { ox, oy, c, dick: 0.93, da, y0: -20 - FAHRT14 * (1 - heb), y1: kante + 40, fest: true });
    const deep = 0.5 * heb * (1 - lin(4, 24, los)); // Falten: der Stoff hängt
    if (deep > 0.02) for (let k = 0; k < 9; k++) {
      const x = 110 + k * 226 + 22 * Math.sin(t * 0.8 + k * 1.7);
      const g = ctx.createLinearGradient(x - 95, 0, x + 95, 0);
      for (const [p, a] of [[0, 0], [0.55, deep], [0.72, deep * 0.5], [1, 0]]) g.addColorStop(p, `rgba(4,20,48,${a.toFixed(3)})`);
      ctx.fillStyle = g;
      ctx.beginPath();
      for (const [i, dx] of [-95, 95].entries()) { const y = Math.min(kante + 30, oy + (unten - los + (W - x - dx) / c * 0.42 + 0.5) * c); if (i === 0) { ctx.moveTo(x - 95, -20); ctx.lineTo(x - 95, y); } else { ctx.lineTo(x + 95, y); ctx.lineTo(x + 95, -20); } }
      ctx.fill();
    }
    ctx.restore();
  }
  if (traeger === 'du') { ctx.restore(); return; }
  garnStrich(ctx, haufen14(t, s, clamp(los / 33)), 7);
  const { pull } = hand14(t, s);
  form(ctx, (q) => q.ellipse(DU14.x + 10, DU14.y + 2, 0.27 * DU14.h, 14, 0, 0, 7), 'rgba(4,6,28,.7)');
  personS(ctx, DU14.x + 24 * pull, DU14.y, DU14.h, { ...du, t, flip: true, arms: 'pull', lean: -0.5 * pull, l: 0.5, r: 0.8, shade: 0.6 });
  garnStrich(ctx, faden14(t, s, front), 8);
  ctx.restore();
}

// ── Die Kamera schaut nach unten, der Faden legt sich als Küstenlinie auf den Boden ──
const LEAD15 = 0.35;
const DUR15 = 1.3;
const nachH15 = {
  k: 'fn', lead: LEAD15, dur: DUR15,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) { before(ctx); return; }
    const e = q4(u);
    const shift = 1130;
    ohne('du', () => {
      if (e < 0.999) { sicht(ctx, [0, 0], [0, -shift * e], 1, before); saum(ctx, shift * (1 - e) - 50, '#192463', 520, clamp(e * 6)); }
      innen(ctx, rect(-60, shift * (1 - e) - 50, W + 120, H + 200), (c) => sicht(c, [0, 0], [0, shift * (1 - e)], 1, after));
    });
    const a15 = s.r('H.15');
    const goal = kueste15(t, a15);
    const thread = faden14(t, s, vorhang14(t, s).front);
    const from = resample([...thread, ...thread.toReversed()], goal.length);
    const lie = s2(clamp((u - 0.12) / 0.8));
    const line = from.map((p, i) => {
      const v = s2(clamp(lie * 1.5 - 0.5 * (i / goal.length)));
      const [gx, gy] = goal[i];
      const flap = Math.sin(v * Math.PI);
      return [mix(p[0], gx, v) + 30 * Math.sin(i * 0.2 + t * 6) * flap, mix(p[1], gy, v) + 40 * Math.sin(i * 0.13 + t * 5) * flap];
    });
    blass(ctx, 1 - s2(lin(0.25, 0.55, u)), (c) => sicht(c, [0, 0], [0, -shift * e], 1, (q) => garnStrich(q, haufen14(t, s, 1), 7)));
    garnStrich(ctx, [...line, line[0]], mix(8, 9, e));
    const to = du15(t, a15);
    const { pull } = hand14(t, s);
    const [x, y, h] = [mix(DU14.x + 24 * pull, to.x, e), mix(DU14.y, to.y, e), mix(DU14.h, to.h, e)];
    schatten15(ctx, x, y, h, s2(lin(0.5, 0.95, u)), { ph: to.ph, amp: to.amp * lin(0.4, 1, u) });
    form(ctx, (c) => c.ellipse(x + 10 * (1 - e), y + 2, mix(0.27, 0.13, e) * h, mix(0.03, 0.018, e) * h, 0, 0, 7), 'rgba(5,7,36,.7)');
    personS(ctx, x, y, h, { ...du, t, flip: true, arms: 'pull', lean: -0.5 * pull * (1 - e), ph: to.ph, amp: to.amp * lin(0.4, 1, u), l: 0.5, r: 0.8, shade: 0.6, wind: 0.3 * e });
  },
};

// ── H.15 · ganz Amerika auf dem Boden, zehn Jahre, eine Regel ──
const boden15 = (t, a) => { const v = lin(a - 0.35, a + 5, t); return orbitStage({ at: [0, 0.1], px: [935, 500], k: mix(94, 100, v), tilt: 0.6, rot: 0, f: 1500 }); };
const BREIT15 = 17.6;
const kueste15 = (t, a) => { const S = boden15(t, a); return USA.map(([u, v]) => S.pt((u - 0.5) * BREIT15, 0, (0.31 - v) * BREIT15 * 1.02)); };
const du15 = (t, a) => {
  const S = boden15(t, a);
  const v = t - a;
  const wx = 3.1 - 0.62 * Math.min(v, 3.5) - 0.62 * 0.35 * (1 - Math.exp(-Math.max(0, v - 3.5) / 0.35));
  const [x, y] = S.pt(wx, 0, -1.5);
  return { x, y, h: 3.1 * S.k(-1.5), ph: -wx / (STRIDE * 3.1), amp: 1 - s2(lin(3.3, 4, v)) };
};
/** Mitte des Landes in jedem der zehn Streifen (u und v des Umrisses) */
const MITTE15 = Array.from({ length: 10 }, (_, k) => {
  const u = k === 0 ? 0.935 : 1 - (k + 0.5) / 10;
  const cut = USA.flatMap(([a, b], i) => { const [c, d] = USA[(i + 1) % USA.length]; return (a - u) * (c - u) < 0 ? [mix(b, d, (u - a) / (c - a))] : []; }).sort((a, b) => a - b);
  let best = [cut[0], cut[1]];
  for (let i = 2; i + 1 < cut.length; i += 2) if (cut[i + 1] - cut[i] > best[1] - best[0]) best = [cut[i], cut[i + 1]];
  return [u, (best[0] + best[1]) / 2];
});
const flaeche15 = () => memo('f131 h15 boden', () => plate(W + 200, H + 200, (x, y) => 0.2 + 0.12 * (y / H) + 0.4 * Math.exp(-((Math.hypot(x - 1060, (y - 560) * 1.45) / 860) ** 2)), [[0, '#0a0f3a'], [0.3, '#141d5c'], [0.6, '#263a8e'], [1, '#4a66c4']], { grain: 0.33, seed: 151 }));
const hand15 = (t, a) => { const p = du15(t, a); return [p.x - 0.197 * p.h, p.y - 0.687 * p.h]; };
/** Das Tuch kommt zu „one rule“ geflogen und hängt sich in deine Hand */
function tuch15(t, s) {
  const v = lin(s.w('and one rule') - 0.62, s.w('one rule') + 0.3, t);
  const [hx, hy] = hand15(t, s.r('H.15'));
  const e = s2(v);
  return { v, x: mix(-320, hx - 86, e) + 60 * Math.sin(v * 7) * (1 - v), y: mix(-60, hy + 70, e ** 1.3) - 110 * Math.sin(v * Math.PI) + 40 * Math.sin(v * 11) * (1 - v), size: mix(420, 250, e), rot: mix(1.0, -0.32, e) + 0.35 * Math.sin(v * 8) * (1 - v) + 0.07 * Math.sin(t * 3) * v };
}
/** Die Sonne geht im Osten auf, der Schatten fällt nach Westen */
const schatten15 = (ctx, x, y, h, a, gang = {}) => wurf(ctx, x, y, h, [-0.66 * h, 0.13 * h], (c) => personS(c, 0, 0, 1000, { look: flatLook('#131a4e'), flip: true, arms: 'pull', ...gang }), 0.85 * a);
function h15(ctx, t, s) {
  const S = boden15(t, s.a);
  ctx.drawImage(flaeche15(), -100, -100);
  const coast = kueste15(t, s.a);
  const xs = coast.map(([x]) => x);
  ctx.save(); ctx.translate(0, 20); form(ctx, coast, '#050724'); ctx.restore(); // das Land: eine flache Scholle
  form(ctx, coast, '#2c4299', sh(Math.max(...xs), 300, Math.max(...xs) - 1100, 520, '#5878d6', 0.75), sh(700, 960, 900, 560, '#1b2870', 0.6));
  // zehn Jahre: zehn Streifen gehen von Ost nach West an
  const start = s.w('ten years') - 0.05;
  innen(ctx, coast, (c) => {
    for (let k = 0; k < 10; k++) {
      const an = at(t, start + k * 0.115, 0.3, s2);
      if (an <= 0) continue;
      const [w0, w1] = [BREIT15 * (0.5 - k / 10), BREIT15 * (0.5 - (k + 1) / 10)];
      const lauf = mix(w0, w1, an);
      const quad = [S.pt(w0 - 0.05, 0, -6), S.pt(lauf + 0.05, 0, -6), S.pt(lauf + 0.05, 0, 6), S.pt(w0 - 0.05, 0, 6)];
      form(c, quad, mixHex('#d98b45', '#5e6fd0', k / 11), sh(quad[0][0], 560, mix(quad[0][0], quad[1][0], 0.9), 560, mixHex('#ffd58c', '#a9b6ff', k / 11), 0.85));
      const [mu, mv] = MITTE15[k];
      const [nx, ny] = S.pt((mu - 0.5) * BREIT15, 0, (0.31 - mv - (k === 4 || k === 5 ? 0.17 : 0)) * BREIT15 * 1.02);
      type(c, String(k + 1), nx, ny + (k ? 38 : 24), { size: k ? 110 : 84, align: 'center', color: '#161038', a: s2(lin(0.45, 1, an)) });
    }
  });
  if (traeger === 'du') return;
  garnStrich(ctx, [...coast, coast[0]], 9);
  const p = du15(t, s.a);
  const T15 = tuch15(t, s);
  schatten15(ctx, p.x, p.y, p.h, 1, { ph: p.ph, amp: p.amp });
  form(ctx, (c) => c.ellipse(p.x, p.y + 1, 0.13 * p.h, 0.018 * p.h, 0, 0, 7), 'rgba(5,7,36,.7)');
  personS(ctx, p.x, p.y, p.h, { ...du, t, flip: true, arms: 'pull', ph: p.ph, amp: p.amp, l: 0.5, r: 0.8, shade: 0.6, wind: 0.3, nod: 0.5 * s2(T15.v) });
  if (T15.v > 0 && traeger !== 'tuch') fetzen(ctx, T15.x, T15.y, T15.size, T15.rot, t);
}

// ── Das Tuch fliegt hinauf, die Kamera mit: oben wartet das Auge. Es legt sich davor und ist die Leinwand ──
const nachH16 = {
  k: 'fn', lead: 0.35, dur: 1.35,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) { before(ctx); return; }
    const e = q4(u);
    const shift = 1150;
    ohne('tuch', () => {
      if (e < 0.999) sicht(ctx, [0, 0], [0, shift * e], 1, before);
      innen(ctx, rect(-60, -200, W + 120, shift * e + 150), (c) => { sicht(c, [0, 0], [0, -shift * (1 - e)], 1, after); if (e < 0.999) saum(c, shift * e - 50, '#192463', 420, clamp((1 - e) * 24)); });
    });
    const from = tuch15(t, s);
    const v = s2(clamp(u / 0.93));
    const flug = Math.sin(v * Math.PI);
    const [x, y] = [mix(from.x, TUCH16.x, v) - 120 * flug, mix(from.y, TUCH16.y, v) + 60 * flug];
    const b = mix(from.size, TUCH16.b, v ** 1.5);
    const glatt = s2(lin(0.24, 0.56, u)); // das lose Tuch strafft sich zum Rechteck, dann liegt die Leinwand deckungsgleich darüber
    const da = s2(lin(0.56, 0.66, u));
    const dreh = from.rot * (1 - v) + 0.25 * flug;
    const hoehe = mix(b * 0.52, TUCH16.h, v ** 1.5);
    if (da < 1) fetzen(ctx, x, y, b, dreh, t, { glatt, hoch: hoehe / b });
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(dreh);
    if (da > 0) blass(ctx, da, (c) => tuch(c, 'ausgebreitet', { x: 0, y: 0, b, h: hoehe, falten: 0.6, t, wind: mix(1, 0.35, v) }));
    ctx.restore();
  },
};

// ── H.16 · WOW: das Auge, haushoch, und du nähst die Regel darauf ──
const TUCH16 = { x: 880, y: 452, b: 1500, h: 590 };
const gehaeuse16 = () => memo('f131 h16 wand', () => plate(W + 200, H + 200, (x, y) => {
  const d = Math.hypot(x - 1000, y - 540);
  return 0.12 + (d > 640 ? 0.55 * Math.exp(-(((d - 640) / 330) ** 1.3)) : 0.7);
}, [[0, '#071030'], [0.35, '#12296a'], [0.7, '#2f66c0'], [1, '#8fd6ff']], { grain: 0.34, seed: 161 }));
/** Das Auge hell und zur Glut gedimmt, je einmal gemalt und ineinander geblendet */
const auge16 = (ctx, t, an) => {
  const bild = (v) => memo(`f131 h16 auge ${v}`, () => { const [picture, c] = canvas(W, H); augeMalen16(c, v); return picture; });
  ctx.drawImage(bild(1), 0, 0);
  blass(ctx, clamp((1 - an) / 0.8), (c) => c.drawImage(bild(0.2), 0, 0));
  halo(ctx, 900, 440, 1050 * (0.97 + 0.03 * Math.sin(t * 1.4)), P.c1, 0.15 + 0.55 * an);
};
function augeMalen16(ctx, an) {
  const [x, y] = [900, 440];
  ctx.drawImage(gehaeuse16(), -100, -100);
  blass(ctx, 0.72 * (1 - an), (c) => { c.fillStyle = '#060b2a'; c.fillRect(-100, -100, W + 200, H + 200); });
  for (let k = 0; k < 14; k++) { const a = (k / 14) * 6.283 + 0.1; const [bx, by] = [x + 730 * Math.cos(a), y + 730 * Math.sin(a)]; form(ctx, (c) => c.arc(bx, by, 24, 0, 7), '#0d1f55', sh(bx - 20, by - 20, bx + 8, by + 8, '#7fb4ee', 0.8)); }
  form(ctx, (c) => c.arc(x, y, 660, 0, 7), '#0a1b4d', sh(x - 480, y - 480, x - 100, y - 100, '#6fb2ee', 0.8), sh(x + 480, y + 480, x + 160, y + 160, '#040a24', 0.9));
  form(ctx, (c) => c.arc(x, y, 604, 0, 7), '#040a24');
  form(ctx, (c) => c.arc(x, y, 566, 0, 7), mixHex('#0b2450', '#1391b5', st(an)), orb(x - 170, y - 190, 620, mixHex('#1d4a86', '#8fe6ff', st(an)), 0.9));
  form(ctx, (c) => c.arc(x, y, 400, 0, 7), mixHex('#0d3a66', '#9beaff', st(an)), orb(x, y, 460, mixHex('#1a5f8c', '#f0fdff', st(an)), 0.95));
  form(ctx, (c) => c.arc(x, y, 168, 0, 7), '#073349', orb(x, y, 200, '#0b4a66', 0.8));
}
const DU16 = { x: 1716, y: 742, h: 380 };
const leiter16 = (q) => {
  const [x0, y0, x1, y1] = [1640, 1240, 1622, -100];
  for (const dx of [0, 170]) form(q, [[x0 + dx - 13, y0], [x1 + dx - 13, y1], [x1 + dx + 13, y1], [x0 + dx + 13, y0]], '#8a6238', sh(x0 + dx - 15, 0, x0 + dx + 8, 0, '#ffd79a', 0.75));
  for (let k = 0; k < 15; k++) { const y = 1182 - k * 88; form(q, rect(1626, y, 184, 20), '#7a5430', sh(0, y - 2, 0, y + 16, '#f2c98a', 0.7)); }
};
const STELLEN16 = [[196, 416], [842, 416], [196, 620], [842, 620]];
const WORTE16 = ['watched', 'tracked', 'scored', 'listened to'];
const naht16 = (t, s) => WORTE16.map((w) => { const a = s.w(w); return s2(lin(a - 0.16, Math.max(s.we(w), a + 0.42), t)); });
/** Dein linker Arm von hinten: von der Schulter zur Hand */
function arm16(c, { x, y, h }, [hx, hy], seite = -1) {
  const [coat, lit, dark] = du.look.coat;
  const [sx, sy] = [x + seite * 0.1 * h, y - 0.76 * h];
  form(c, limb([[sx, sy], [mix(sx, hx, 0.5) + seite * 0.05 * h, mix(sy, hy, 0.45)], [hx, hy + 0.05 * h * Math.sign(sy - hy)]], [0.07 * h, 0.055 * h, 0.042 * h]), coat, sh(hx - 0.1 * h, 0, hx + 0.06 * h, 0, lit, 0.9), sh(sx + 0.1 * h, sy, sx - 0.02 * h, sy - 0.05 * h, dark, 0.7));
  form(c, (q) => q.ellipse(hx, hy, 0.034 * h, 0.044 * h, -0.2, 0, 7), du.look.skin[0], sh(hx - 0.04 * h, hy, hx + 0.02 * h, hy, du.look.skin[1], 0.9));
}
/** Du auf der Leiter: kletterst zuerst hinauf */
const du16 = (t, s) => { const v = s2(lin(s.a + 0.45, s.a + 1.1, t)); return { ...DU16, y: DU16.y + 800 * (1 - v), klettert: Math.sin(v * Math.PI), v }; };
const zug16 = (naht) => Math.max(0, ...naht.map((v) => Math.sin(clamp(v) * Math.PI)));
const hand16 = (p, naht) => [p.x - 0.176 * p.h, p.y - 1.1 * p.h + 10 * zug16(naht) + 26 * p.klettert * Math.sin(p.v * 14)];
function h16(ctx, t, s, { nurAuge = false } = {}) {
  const naht = naht16(t, s);
  const fertig = naht.reduce((sum, v) => sum + v, 0) / 4;
  const cam = mix(1, 1.045, s2(lin(s.a - 0.35, s.r('H.17') + 0.5, t)));
  sicht(ctx, [900, 460], [900, 460], cam, (c) => {
    auge16(c, t, 1 - 0.8 * s2(fertig));
    if (nurAuge) return;
    const ich = du16(t, s);
    const hand = hand16(ich, naht);
    const zeigeDu = () => { personF(c, ich.x, ich.y, ich.h, { ...du, t, back: 1, arms: 'none', ph: ich.v * 2.2, amp: 0.5 * ich.klettert, l: 1, r: 0.1, shade: 0.7, turn: -0.5, nod: 0.2 }); arm16(c, ich, hand); };
    if (traeger === 'tuch') { leiter16(c); zeigeDu(); return; }
    const { x, y, b, h } = TUCH16;
    for (const [sx, sy, to] of [[-1, -1, [60, 40]], [1, -1, [1690, 60]], [-1, 1, [70, 880]], [1, 1, [1650, 860]]]) { // vier Ecken, am Rahmen festgezurrt
      const [cx, cy] = [x + (sx * b) / 2 - sx * 14, y + (sy * h) / 2 - sy * 12];
      const v = at(t, s.a + 0.8, 0.4, s2);
      if (v > 0) { strich(c, [[cx, cy], [mix(cx, to[0], v), mix(cy, to[1], v)]], '#9a6514', 20); strich(c, [[cx, cy - 3], [mix(cx, to[0], v), mix(cy, to[1], v) - 3]], '#ffd873', 8); }
    }
    tuch(c, 'ausgebreitet', { x, y, b, h, falten: 0.6, t, wind: 0.35 });
    halo(c, 900, 440, 620, '#e9fbff', 0.34 * (1 - 0.75 * fertig) * s2(lin(s.a + 0.95, s.a + 1.5, t)), { op: 'soft-light' });
    let nadel = null; // zwischen zwei Worten gleitet sie zum nächsten Anfang
    REGEL.forEach((wort, i) => {
      if (naht[i] > 0) { nadel = stiche(c, wort, ...STELLEN16[i], 100, { u: naht[i], nadel: naht[i] < 1, t }); return; }
      const hin = s2(lin(s.w(WORTE16[i]) - 0.16 - (i ? 0.24 : 0.5), s.w(WORTE16[i]) - 0.16, t));
      if (hin <= 0) return;
      const ziel = [STELLEN16[i][0], STELLEN16[i][1] - 34];
      nadel = [mix((nadel ?? hand)[0], ziel[0], hin), mix((nadel ?? hand)[1], ziel[1], hin)];
    });
    leiter16(c);
    const zug = zug16(naht);
    zeigeDu();
    if (nadel) strich(c, spline([nadel, [mix(nadel[0], hand[0], 0.5), mix(nadel[1], hand[1], 0.5) + 50 * (1 - zug) + 10], hand], 24), '#2b1d4a', 5);
  });
}

// ── Das Tuch fällt nach vorn und liegt als Straße, seine vier Nähte sind die Mittellinie. Das Auge weicht zurück, bis es an einem Mast sitzt ──
const nachH17 = {
  k: 'fn', lead: 0.3, dur: 1.35,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) { before(ctx); return; }
    const e = q4(u);
    const cam = 1.045;
    const ort = ([x, y]) => [900 + (x - 900) * cam, 460 + (y - 460) * cam];
    ohne('naht', () => after(ctx));
    // das Auge samt Wand weicht zurück zu seinem Mast
    const [mx, my] = kameraPunkte(...KAM17).linse;
    const k = Math.exp(mix(0, Math.log(0.022), s2(clamp(u / 0.56))));
    const at_ = [mix(...[ort([900, 440])[0], mx], s2(clamp(u / 0.5))), mix(ort([900, 440])[1], my, s2(clamp(u / 0.5)))];
    const klein = 1 - s2(lin(0.46, 0.56, u));
    if (klein > 0) blass(ctx, klein, (c) => {
      c.save();
      c.beginPath(); c.arc(at_[0], at_[1], mix(1700, 668 * cam, s2(clamp(u / 0.2))) * k, 0, 7); c.clip();
      ohne('tuch', () => sicht(c, ort([900, 440]), at_, k, (q) => h16(q, t, { ...s, a: s.r('H.16') }, { nurAuge: true })));
      c.restore();
    });
    // die Leiter kippt weg
    const kipp = c3i(clamp(u / 0.55));
    if (u < 0.55) { ctx.save(); ctx.translate(1700, 1240 + 500 * kipp); ctx.rotate(0.75 * kipp); ctx.scale(cam, cam); ctx.translate(-1700, -1240 + 20); leiter16(ctx); ctx.restore(); }
    // das Tuch
    const { x, y, b, h } = TUCH16;
    const flach = [[x - b / 2, y - h / 2], [x + b / 2, y - h / 2], [x + b / 2, y + h / 2], [x - b / 2, y + h / 2]].map(ort);
    const road = stamm17();
    const legt = [q4(clamp(u / 0.9)), q4(clamp((u - 0.05) / 0.95))]; // die Oberkante fällt weit nach hinten, die Unterkante kommt nach vorn
    const ecken = [3, 2, 1, 0].map((i, n) => { const v = legt[n < 2 ? 1 : 0]; const [fx, fy] = flach[i]; const [gx, gy] = road[n]; const bulge = n < 2 ? 0 : -210 * Math.sin(v * Math.PI); return [mix(fx, gx, v), mix(fy, gy, v) + bulge]; });
    const stoff = s2(lin(0.5, 0.95, u));
    const kante = (p, q, amount) => Array.from({ length: 13 }, (_, i) => [mix(p[0], q[0], i / 12), mix(p[1], q[1], i / 12) + amount * Math.sin(i * 1.1 + t * 7) * Math.sin((i / 12) * Math.PI)]);
    const wave = 34 * Math.sin(clamp(u * 1.4) * Math.PI);
    const outline = [...kante(ecken[0], ecken[1], wave), ...kante(ecken[1], ecken[2], 0), ...kante(ecken[2], ecken[3], wave * 0.6), ...kante(ecken[3], ecken[0], 0)];
    const glatt = s2(lin(0, 0.22, u));
    if (glatt < 1) ohne(null, () => { ctx.save(); ctx.beginPath(); outline.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); ctx.clip(); sicht(ctx, [900, 460], [900, 460 + (ecken[3][1] - flach[0][1])], cam, (c) => { tuch(c, 'ausgebreitet', { x, y, b: b + 60, h: h + 60, falten: 0.6, t, wind: 0.35 }); REGEL.forEach((wort, i) => stiche(c, wort, ...STELLEN16[i], 100, { t })); }); ctx.restore(); });
    const top = Math.min(ecken[2][1], ecken[3][1]);
    const low = Math.max(ecken[0][1], ecken[1][1]);
    if (glatt > 0) blass(ctx, glatt, (c) => form(c, outline, mixHex('#eda928', ASPHALT17[0], st(stoff, 24)), sh(0, mix(low, 900, stoff), 0, mix(mix(low, top, 0.7), 560, stoff), mixHex('#ffd45e', ASPHALT17[1], st(stoff, 24)), 0.78)));
    // die vier Nähte rücken in die Mitte
    for (const [i, [nx, ny]] of STELLEN16.entries()) {
      const long = [554, 512, 455, 694][i] * 0.94;
      const seam = [[nx, ny + 26], [nx + long, ny + 26], [nx + long, ny + 32], [nx, ny + 32]].map(ort).map(([px, py]) => [px, py + (ecken[3][1] - flach[0][1]) * (1 - clamp((py - flach[0][1]) / (flach[2][1] - flach[0][1])))]);
      const line = strich17(i);
      const v = q4(clamp((u - 0.05 - 0.03 * i) / 0.78));
      blass(ctx, glatt, (c) => form(c, seam.map(([px, py], j) => { const [gx, gy] = line[j]; return [mix(px, gx, v), mix(py, gy, v)]; }), mixHex('#2b1d4a', '#ffd873', st(s2(lin(0.4, 0.8, u)), 24))));
    }
    // du springst von der Leiter auf den Weg
    const p16 = du16(t, { ...s, a: s.r('H.16') });
    const [px, py] = ort([p16.x, p16.y]);
    const v = s2(clamp((u - 0.05) / 0.8));
    du17(ctx, t, { x: mix(px, DU17.x, v), y: mix(py, DU17.y, v ** 1.4) - 130 * Math.sin(v * Math.PI), h: mix(p16.h * cam, DU17.h, v) }, 1 - s2(lin(0.05, 0.6, u)));
  },
};

// ── H.17 · die Gabelung: SAFE oder FREE, und der Boden reißt zwischen deinen Schuhen ──
const WEG17 = stage({ x: 0, h: 2.75, d: 5.24, yh: 360, f: 1000, cx: 960 });
const DU17 = { x: 960, y: 885, h: 338 };
const AUGE17 = [214, 190];
const ASPHALT17 = ['#1a2458', '#3d55a8'];
const KAM17 = [AUGE17[0] - 40, AUGE17[1] - 14, 280, { yaw: 52, pitch: 24, von: 8, tuch: 0 }];
const GABEL = 1.3;
const stamm17 = () => [WEG17.pt(-1.9, 0, -1.75), WEG17.pt(1.9, 0, -1.75), WEG17.pt(1.9, 0, GABEL), WEG17.pt(-1.9, 0, GABEL)];
/** Mittellinie eines Asts der Gabelung in Metern */
const ast17 = (side) => spline([[side * 0.1, -0.6], [side * 0.55, GABEL], [side * 2.9, GABEL + 2.6], [side * 6.4, GABEL + 6.4], [side * 9.2, GABEL + 11.5], [side * 11.4, GABEL + 19]], 60);
/** Fläche längs der Mittellinie, halbe Breite w, vom Punkt a bis b der Linie, um o zur Seite versetzt */
function band17(side, w, a = 0, b = 60) {
  const mid = ast17(side);
  const edge = (o) => mid.map(([x, z], i) => { const [p, q] = [mid[Math.max(0, i - 1)], mid[Math.min(mid.length - 1, i + 1)]]; const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return WEG17.pt(x + (o * (q[1] - p[1])) / l, 0, z - (o * (q[0] - p[0])) / l); }).slice(a, b + 1);
  return [...edge(-w), ...edge(w).toReversed()];
}
/** Die vier Nähte: zwei auf jedem Ast, je vier Ecken */
const strich17 = (i) => { const line = band17(i % 2 ? 1 : -1, 0.075, ...(i < 2 ? [15, 21] : [27, 34])); const n = line.length / 2; return [line[0], line[n - 1], line[n], line[2 * n - 1]]; };
/** Du von hinten. hoch 1 = linke Hand oben an der Naht, 0 = Arme hängen. y = Fuß */
function du17(ctx, t, { x, y, h }, hoch = 0, kopf = 0) {
  form(ctx, (c) => c.ellipse(x, y + 1, 0.13 * h, 0.02 * h, 0, 0, 7), rgba('#050822', 0.7 * (1 - hoch)));
  if (hoch < 1) wurf(ctx, x, y, h, [0.62 * h, 0.2 * h], (c) => personF(c, 0, 0, 1000, { look: flatLook('#0c1238'), back: 1 }), 0.85 * (1 - hoch)); // das Licht kommt von der hellen Seite
  const stand = { ...du, t, back: 1, l: 0.8, r: 0.3, shade: 0.6, turn: mix(kopf, -0.5, hoch), nod: 0.2 * hoch };
  const ruhig = 1 - s2(lin(0.02, 0.3, hoch)); // die Arme sind wieder unten
  if (ruhig < 1) { personF(ctx, x, y, h, { ...stand, arms: 'none' }); arm16(ctx, { x, y, h }, [mix(x - 0.15 * h, x - 0.176 * h, hoch), mix(y - 0.43 * h, y - 1.1 * h, hoch)]); }
  if (ruhig > 0) szene(ctx, ruhig, (c) => personF(c, x, y, h, stand));
}
const himmel17 = () => memo('f131 h17 himmel', () => plate(W + 200, 580, (x, y) => { const left = clamp((1060 - x) / 1000); return 0.1 + 0.34 * (y / 580) ** 2 + 0.42 * left * Math.exp(-((Math.hypot(x - 480, (y - 520) * 1.3) / 620) ** 1.8)); }, [[0, '#050822'], [0.35, '#0f1c58'], [0.7, '#2a6aa8'], [1, '#74d4f4']], { grain: 0.34, seed: 171 }));
const land17 = () => memo('f131 h17 land', () => plate(W + 200, 840, (x, y) => { const left = clamp((1060 - x) / 900); return 0.13 + 0.12 * (y / 840) + 0.5 * left * Math.exp(-((Math.hypot(x - 560, (y - 90) * 2.2) / 560) ** 1.7)); }, [[0, '#080c34'], [0.35, '#152562'], [0.7, '#2c74a8'], [1, '#8fe2f7']], { grain: 0.34, seed: 172 }));
/** Stehendes Wort aus dicken Buchstaben */
function wort17(ctx, text, cx, y, size, farben, an) {
  const [seite, vorn, licht] = farben;
  for (let i = 9; i >= 1; i--) type(ctx, text, cx + (cx < 960 ? 1 : -1) * i * 2.6, y - i * 1.2, { size, weight: 700, font: 'sans', align: 'center', color: seite, sp: 6 });
  type(ctx, text, cx, y, { size, weight: 700, font: 'sans', align: 'center', color: vorn, sp: 6 });
  if (an > 0) type(ctx, text, cx, y, { size, weight: 700, font: 'sans', align: 'center', color: licht, sp: 6, a: an });
}
/** Der Riss: gezackte Linie von vorn zwischen deinen Schuhen hindurch bis zum Horizont, in Metern [x, z] */
const RISS17 = [[0.08, -1.8], [-0.1, -1.45], [0.09, -1.1], [-0.07, -0.72], [0.05, -0.36], [0, 0], [-0.08, 0.5], [0.1, 1.2], [-0.14, 2.1], [0.12, 3.3], [-0.2, 5], [0.15, 7.6], [-0.3, 12], [0.2, 20]];
const riss17 = (t, s) => { const lauf = s2(lin(s.w('each of us') + 0.05, s.w('safe') + 0.1, t)); return { lauf, breit: 0.025 + 0.15 * s2(lin(s.w('each of us') + 0.3, s.w('free') + 0.55, t)) }; };
/** Der Spalt als Fläche im Bild */
function spalt17(t, s, mehr = 0) {
  const { lauf, breit } = riss17(t, s);
  const zEnd = mix(-1.7, 1.1, lauf ** 1.4);
  const pts = RISS17.filter(([, z]) => z <= zEnd);
  if (pts.length < 2) return null;
  const half = (z) => (breit + mehr) * clamp((zEnd - z) / 1.6 + 0.05) * (1 + 0.25 * Math.sin(z * 5));
  return [...pts.map(([x, z]) => WEG17.pt(x - half(z), 0, z)), ...pts.toReversed().map(([x, z]) => WEG17.pt(x + half(z) * 0.9, 0, z))];
}
function h17(ctx, t, s) {
  const safe = at(t, s.w('safe') - 0.1, 0.55, s2);
  const free = at(t, s.w('free') - 0.1, 0.6, s2);
  ctx.drawImage(himmel17(), -100, -200);
  innen(ctx, rect(1010, -60, 1000, 420), (c) => { sterne(c, t, 150, 340, 17); });
  sterne(ctx, t, 26, 160, 18);
  if (free > 0) halo(ctx, 1420, 372, 760, P.cream, 0.32 * free, { flat: 0.35 });
  ctx.drawImage(land17(), -100, 360);
  // rechts: offenes Land, sanfte Hügel
  form(ctx, (c) => { c.moveTo(1000, 362); c.bezierCurveTo(1150, 338, 1260, 344, 1400, 356); c.bezierCurveTo(1560, 322, 1760, 316, 1980, 344); c.lineTo(1980, 366); c.lineTo(1000, 366); }, '#0d1546', sh(1500, 316, 1500, 360, '#4b62b8', 0.5 + 0.4 * free));
  // links: die helle Stadt, jede Ecke ausgeleuchtet
  for (let i = 0; i < 17; i++) { const n = Math.abs(Math.sin(i * 7.3 + 2)); const hh = 80 + 170 * n; const x = -40 + i * 58; form(ctx, rect(x, 362 - hh, 52, hh), mixHex('#0f2358', '#1f6d9c', st(0.35 + 0.65 * safe)), sh(x - 6, 0, x + 40, 0, mixHex('#2a4f94', '#7fd3ee', st(safe)), 0.6)); for (let r = 0; r < hh / 26 - 1; r++) for (let q = 0; q < 3; q++) form(ctx, rect(x + 8 + q * 14, 362 - hh + 12 + r * 26, 7, 12), mixHex('#3a6ab0', '#dff8ff', st(safe))); }
  halo(ctx, 480, 380, 640, P.c1, 0.2 + 0.5 * safe);
  // die Worte stehen am Ende der beiden Äste
  form(ctx, [[196, 498], [800, 498], [700, 556], [70, 556]], 'rgba(5,10,40,.45)');
  form(ctx, [[1124, 498], [1740, 498], [1870, 546], [1230, 546]], 'rgba(4,6,28,.5)');
  wort17(ctx, 'SAFE', 498, 500, 250, ['#0b2c55', mixHex('#2f6fa4', '#63cfee', st(safe)), '#eafcff'], safe);
  wort17(ctx, 'FREE', 1422, 500, 250, ['#1a1440', '#8f86ad', '#fff0cf'], free);
  // die Straße gabelt sich: Bordstein, dann Asphalt
  const stamm = stamm17();
  const rand = [WEG17.pt(-2.1, 0, -1.75), WEG17.pt(2.1, 0, -1.75), WEG17.pt(2.1, 0, GABEL - 0.6), WEG17.pt(-2.1, 0, GABEL - 0.6)];
  for (const side of [1, -1]) form(ctx, band17(side, 1.75), side < 0 ? mixHex('#4a78c0', '#b9f1fc', st(safe)) : '#4a62b4');
  form(ctx, rand, '#4a62b4');
  for (const side of [1, -1]) form(ctx, band17(side, 1.55), ASPHALT17[0], sh(0, 900, 0, 560, ASPHALT17[1], 0.75), ...(side < 0 ? [sh(300, 0, 940, 0, mixHex('#2f55a4', '#3f9cc4', st(safe)), 0.7)] : []));
  form(ctx, stamm, ASPHALT17[0], sh(0, 900, 0, 560, ASPHALT17[1], 0.75));
  if (traeger !== 'naht') for (let i = 0; i < 4; i++) form(ctx, strich17(i), '#ffd873');
  // links Laternen, eine nach der anderen, rechts keine
  for (const [i, [x, z, high, nach]] of [[-7.6, 4.2, 3.7, 1], [-1.25, 8.2, 3.7, -1]].entries()) {
    const an = at(t, s.w('safe') - 0.1 + i * 0.1, 0.35, s2);
    laterne(ctx, ...WEG17.pt(x, 0, z), high * WEG17.k(z), { an: 0.25 + 0.75 * an, art: 'bogen', nach, farbe: P.c1, kegel: 0.8, teich: 0.9, t });
  }
  form(ctx, [[104, 1140], [AUGE17[0] - 88, 204], [AUGE17[0] - 70, 204], [132, 1140]], '#13214f', sh(100, 0, 140, 0, '#4f86c8', 0.6));
  if (safe > 0) lichtkegel(ctx, AUGE17, 16, [600, 860], [860, 660], { kraft: 0.42 * safe, weit: 1 });
  kamera(ctx, ...KAM17.slice(0, 3), { ...KAM17[3], auge: 0.35 + 0.65 * safe, t });
  // der Riss: heller Rand, dunkle Tiefe, unten schon das warme Licht der ersten Straße
  const spalt = spalt17(t, s);
  if (spalt) {
    form(ctx, spalt17(t, s, 0.03), '#9db2ee');
    innen(ctx, spalt, (c) => {
      form(c, rect(0, 360, W, 760), '#04061c');
      form(c, spalt.map(([x, y]) => [x + 26 * clamp((y - 640) / 400), y + 26]), '#7a3f2c', sh(0, 1090, 0, 760, '#f0a04a', 0.9));
    });
  }
  if (traeger === 'du' || traeger === 'naht') return;
  du17(ctx, t, { ...DU17, y: DU17.y }, 0, 0.55 * (at(t, s.w('free') - 0.15, 0.4, s2) * 2 - at(t, s.w('safe') - 0.15, 0.4, s2)));
}

// ── Der Riss läuft bis in den Himmel, beide Hälften fahren auseinander: dahinter liegt die Straße vom Anfang ──
const nachH18 = {
  k: 'fn', lead: 0.35, dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) { before(ctx); return; }
    const s17 = { ...s, a: s.r('H.17') };
    const auf = q4(clamp((u - 0.12) / 0.8));
    const rauf = s2(clamp(u / 0.22)); // der Riss schießt nach oben
    ohne('du', () => after(ctx));
    const boden = RISS17.map(([x, z]) => WEG17.pt(x, 0, z));
    const oben = [[958, 372], [985, 312], [938, 236], [978, 160], [946, 84], [968, -70]];
    const naht = [[boden[0][0], 1160], ...boden, ...oben];
      if (auf < 1) for (const side of [-1, 1]) {
      const dx = side * 1120 * auf;
      const dreh = side * 0.1 * auf;
      ctx.save();
      ctx.translate(960 + dx, 1180); ctx.rotate(dreh); ctx.translate(-960, -1180);
      const kante = naht.map(([x, y], i) => [x + side * (i > boden.length ? 5 * rauf : 0), y]);
      const flaeche = [...kante, [side < 0 ? -400 : W + 400, -70], [side < 0 ? -400 : W + 400, 1160]];
      if (auf > 0) { ctx.save(); ctx.translate(-side * 16, 6); blass(ctx, 0.6, (c) => form(c, flaeche, '#040619')); ctx.restore(); }
      innen(ctx, flaeche, (c) => ohne('du', () => before(c)));
      if (rauf > 0) blass(ctx, rauf, (c) => strich(c, kante.filter(([, y]) => y > mix(372, -80, rauf)), '#cfe0ff', 5));
      ctx.restore();
    }
    const v = q4(clamp((u - 0.1) / 0.85));
    const ziel = du18(t, s);
    const [x, y, h] = [mix(DU17.x, ziel.x, v), mix(DU17.y, ziel.y, v), mix(DU17.h, ziel.h, v)];
    if (u > 0.7) schatten18(ctx, s2(lin(0.7, 1, u)));
    const los = 1 - s2(lin(0.1, 0.4, u)); // der Schatten der Gabelung zieht sich unter die Schuhe zurück
    wurf(ctx, x, y, h, [0.62 * h * los, 0.2 * h * los], (c) => personF(c, 0, 0, 1000, { look: flatLook('#0c1238'), back: 1 }), 0.85 * clamp(los * 3));
    form(ctx, (c) => c.ellipse(x, y + 1, mix(0.25, 0.13, los) * h, mix(0.035, 0.02, los) * h, 0, 0, 7), 'rgba(5,8,34,.7)');
    personT(ctx, x, y, h, { ...du, t, back: 1, u: 1 - s2(lin(0.12, 0.8, u)), side: -1, l: mix(0.8, 0.5, v), r: mix(0.3, 1, v), shade: 0.6, nod: v });
    const dreht = s2(lin(0.84, 0.91, u));
    if (dreht > 0) szene(ctx, dreht, (c) => personS(c, x, y, h, { ...du, ...HORCH18, t, wind: 0.25 * dreht, lean: 0.7 * dreht }));
  },
};

// ── H.18 · Leitbild: die Kamera beugt sich über dich, als würde sie horchen. Zwischen euch nur das Tuch ──
const GASSE18 = stage({ x: 0, h: 1.29, d: 4, yh: 561, f: 1000, cx: 1420 });
const HORCH18 = { flip: true, lean: 0.7, nod: 1, l: 0.35, r: 1, shade: 0.6 };
const du18 = () => ({ x: 1290, y: 884, h: 438 });
const strasse18 = () => memo('f131 h18 boden', () => plate(W + 200, 620, (x, y) => 0.14 + 0.1 * (y / 620) + 0.72 * Math.exp(-((Math.hypot(x - 1640, (y - 250) * 2.6) / 520) ** 1.6)), [[0, '#0a0e34'], [0.3, '#222d70'], [0.6, '#9a6250'], [1, '#ffcf7a']], { grain: 0.34, seed: 181 }));
function schatten18(ctx, a) {
  const p = du18();
  castShadow(ctx, GASSE18, (p.x - 1420) / GASSE18.k(0), 0, { light: [1.6, 3.6, 1.7], tip: [p.x - 330, 1000], a: 0.8 * a, col: '#060a28', fig: (q) => personS(q, 0, 0, 1000, { look: flatLook('#060a28'), flip: true }) });
}
/** Die Straße steht still: einmal gemalt */
const bild18 = () => memo('f131 h18 strasse', () => {
  const [picture, ctx] = canvas(W, H);
  ctx.drawImage(himmel('h18', W + 200, 960, [1520, 660], 0.55, [[0, '#060a26'], [0.45, '#0c1648'], [0.75, '#1c3486'], [1, '#4a6fce']]), -100, -90);
  sterne(ctx, 0, 90, 560, 181);
  const licht18 = (h, f) => +((h * 5 + f * 3) % 11 === 0);
  strassenzug(ctx, GASSE18, { seite: -1, x: 7, seed: 4, hoehe: 0.72, bis: 64, warm: [6, 0.6], licht: licht18, tuer: (h) => +(h % 4 === 1) });
  strassenzug(ctx, GASSE18, { seite: 1, x: 7.4, seed: 9, von: 1, hoehe: 0.72, bis: 64, warm: [6, 0.9], licht: licht18, tuer: (h) => +(h % 5 === 2) });
  ctx.drawImage(strasse18(), -100, 559);
  for (const side of [-1, 1]) { const x = side * 5; form(ctx, [GASSE18.pt(x, 0, 60), GASSE18.pt(x + 0.28 * side, 0, 60), GASSE18.pt(x + 0.28 * side, 0, -2.6), GASSE18.pt(x, 0, -2.6)], '#2b3c88', sh(1420, 620, 1420 + side * 700, 860, '#ffc070', 0.7)); }
  return picture;
});
function h18(ctx, t, s) {
  const T = s.r('H.18');
  const zu = s2(lin(s.r('1.01') - 0.85, s.r('1.01'), t));
  if (zu >= 1) { tuchBlende(ctx, 1, t); return; }
  ctx.drawImage(bild18(), 0, 0);
  halo(ctx, 1560, 420, 620, P.amber, 0.5);
  laterne(ctx, ...GASSE18.pt(1.75, 0, 1.6), 4.0 * GASSE18.k(1.6), { art: 'bogen', nach: -1, kegel: 0.75, t });
  // sie neigt sich zu dir herunter
  const neig = s2(lin(T - 0.1, T + 1.9, t));
  const [kx, ky] = [mix(560, 600, neig), mix(150, 214, neig) + 5 * Math.sin(t * 0.9)];
  const blickt = { yaw: 62, pitch: mix(8, 26, neig), von: 18, roll: mix(0, 8, neig), tuch: 1, knoten: -1, enden: 0.7, wind: 0.8, warm: 0.95, auge: 0, halter: { art: 'mast', nach: [-720, 330] }, t };
  if (traeger !== 'du') {
    const p = du18();
    schatten18(ctx, 1);
    form(ctx, (c) => c.ellipse(p.x, p.y + 1, 0.25 * p.h, 0.035 * p.h, 0, 0, 7), 'rgba(5,8,34,.7)');
    personS(ctx, p.x, p.y, p.h, { ...du, ...HORCH18, t, wind: 0.25 });
  }
  kamera(ctx, kx, ky, 1040, blickt);
  // ein einziges Tuchende weht zwischen euch
  const { linse } = kameraPunkte(kx, ky, 1040, blickt);
  zipfel(ctx, linse[0] - 30, linse[1] + 150, 430, 62 + 9 * Math.sin(t * 1.7), { breit: 96, t, wind: 0.85, seed: 5 });
  // am Ende füllt es das Bild (Naht zu 1.01)
  tuchBlende(ctx, zu, t);
}

export default () => [
  { id: 'H.01', draw: h01, out: weich(nachH02) },
  { id: 'H.02', draw: h02, out: weich(nachH03) },
  { id: 'H.03', draw: h03, out: weich(nachH04) },
  { id: 'H.04', draw: h04, out: weich(nachH05) },
  { id: 'H.05', draw: h05, out: weich(nachH07, { an: 0.03, aus: 0.05 }), fast: (s) => [[s.w('one job') - 0.12, s.w('one job') + 0.35]] },
  { id: 'H.07', draw: h07, out: weich(nachH09, { aus: 0.03 }), fast: (s) => [[s.w('four words') - 0.42, s.w('four words') + 0.3], [s.we('surveillance') - 0.12, s.we('surveillance') + 0.45]] },
  { id: 'H.09', draw: h09, out: weich(nachH10, { an: 0.04 }) },
  { id: 'H.10', draw: h10, out: weich(nachH11, { an: 0.03 }) },
  { id: 'H.11', draw: h11, out: nachH14, fast: (s) => [[s.T.G('every night', 0, s.a) - 0.3, s.T.G('every night', 0, s.a) + 1.3]] },
  { id: 'H.14', draw: h14, out: weich(nachH15), fast: (s) => [[s.w('asked again') - 0.2, s.r('H.15') - 0.4]] },
  { id: 'H.15', draw: h15, out: weich(nachH16) },
  { id: 'H.16', draw: h16, out: weich(nachH17) },
  { id: 'H.17', draw: h17, out: weich(nachH18, { an: 0.06, aus: 0.08 }) },
  { id: 'H.18', draw: h18, fast: (s) => [[s.r('1.01') - 0.8, s.r('1.01') - 0.1]] },
];
