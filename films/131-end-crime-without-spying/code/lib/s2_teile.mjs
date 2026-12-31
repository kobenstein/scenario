// Dinge und Werkzeug der Station 2 „Fix it or pay“ (scenes/s2.mjs): Auto, Chip und Fach, goldene Klammer, Münze, Fabrikkasten, Schleuse, Kahn …
// Alles in Einheiten 1000 = Länge oder Höhe, gemalt mit scaled(). Farbwelt: Natriumlicht, Bernstein, Oliv, Violett.
import {
  art, blob, canvas, circlePts, clamp, flatLook, form, H, halo, limb, memo, mix, mixHex, orb, P, personF, plate, prng, rgba, s2, scaled, sh, spline, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { RAD, rect } from './hook_teile.mjs';
import { strich } from './f131_teile.mjs';

export const VIO = { tief: '#120a26', nacht: '#1c1238', dunkel: '#2a1b4e', grund: '#41296f', hell: '#6d4a9c', licht: '#a77fc8' };
export const OLI = { tief: '#1c1d10', dunkel: '#33361c', grund: '#5b5f2e', hell: '#8f8f45', licht: '#d2c96c' };
export const AMB = { tief: '#4a2314', dunkel: '#8a4a1e', grund: '#d9822c', hell: '#ffb648', licht: '#ffe2a0' };
export const GOLD = { tief: '#7d4413', dunkel: '#b06a1c', grund: '#eba92f', hell: '#ffd05a', licht: '#fff0b0' };

// ══ Werkzeug für Verwandlungen ══
/** Ein ganzes Bild auf einer eigenen Leinwand: foto('a', draw) */
export function foto(slot, draw) {
  const [picture, c] = memo(`s2 foto ${slot}`, () => canvas(W, H));
  c.reset();
  c.save();
  draw(c);
  c.restore();
  return picture;
}
/** Bild so legen, dass Punkt a auf b liegt, k-fach groß */
export function legt(ctx, picture, [ax, ay], [bx, by], k = 1, a = 1) {
  if (a <= 0.004) return;
  ctx.save();
  ctx.globalAlpha *= clamp(a);
  ctx.imageSmoothingQuality = 'medium';
  ctx.drawImage(picture, bx - ax * k, by - ay * k, W * k, H * k);
  ctx.restore();
}
/** Etwas nur innerhalb eines Pfades malen */
export function drin(ctx, path, draw) {
  ctx.save();
  ctx.beginPath();
  if (typeof path === 'function') path(ctx); else path.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.clip();
  draw(ctx);
  ctx.restore();
}
/** Fläche als fertiges Bild an der Stelle (x, y) */
export const flaeche = (ctx, key, x, y, w, h, wert, stops, options) => ctx.drawImage(memo(`s2 flaeche ${key}`, () => plate(w, h, (px, py) => wert(px + x, py + y), stops, { grain: 0.32, ...options })), x, y);
/** Lichtabfall um einen Punkt, 1 in der Mitte */
export const fall = (x, y, cx, cy, r, flach = 1, hart = 1.6) => Math.exp(-((Math.hypot(x - cx, (y - cy) / flach) / r) ** hart));
/** Mauerfugen oder Platten als feine Linien */
export function fugen(ctx, x, y, w, h, bw, bh, colour, dick = 3, versatz = 0.5) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = colour;
  for (let row = 0; row * bh < h; row++) {
    ctx.fillRect(x, y + row * bh, w, dick);
    for (let k = -1; k * bw < w; k++) ctx.fillRect(x + (k + (row % 2) * versatz) * bw, y + row * bh, dick, bh);
  }
  ctx.restore();
}

// ══ Auto ══
export const LACK = {
  pflaume: ['#4b3079', '#c79be0', '#1d113c'], oliv: ['#666a33', '#e0d67c', '#282a17'], bernstein: ['#b26a2b', '#ffd894', '#55291a'], schiefer: ['#474d78', '#b4bbe6', '#1b1e40'], creme: ['#bfae90', '#fff0cc', '#665565'],
};
const KAROSSE = (q) => {
  q.moveTo(-476, -72); q.lineTo(-492, -112); q.quadraticCurveTo(-502, -186, -486, -226); q.quadraticCurveTo(-476, -250, -440, -254); q.lineTo(-352, -262); q.quadraticCurveTo(-300, -268, -244, -318); q.quadraticCurveTo(-206, -352, -130, -356);
  q.lineTo(36, -356); q.quadraticCurveTo(112, -354, 164, -314); q.lineTo(246, -256); q.quadraticCurveTo(340, -250, 420, -228); q.quadraticCurveTo(484, -210, 492, -160); q.lineTo(496, -98); q.quadraticCurveTo(494, -72, 470, -72);
  q.lineTo(389, -72); q.arc(305, -72, 84, 0, Math.PI, true); q.lineTo(-216, -72); q.arc(-300, -72, 84, 0, Math.PI, true); q.closePath();
};
const FENSTER = [(q) => { q.moveTo(-270, -266); q.quadraticCurveTo(-214, -326, -160, -332); q.lineTo(-62, -333); q.lineTo(-62, -266); q.closePath(); }, (q) => { q.moveTo(-36, -266); q.lineTo(-36, -333); q.lineTo(36, -333); q.quadraticCurveTo(96, -330, 138, -302); q.lineTo(188, -266); q.closePath(); }];
/** Vorhängeschloss aus Messing. x, y = Mitte des Körpers, h = Höhe mit Bügel. zu 0..1, ton = Farben */
export function schloss(ctx, x, y, h, { zu = 1, ton = GOLD, loch = true, fach: innen = null } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const hoch = 110 * (1 - zu);
    const buegel = [[-190, -140], [-190, -330 - hoch], [-120, -470 - hoch], [0, -510 - hoch], [120, -470 - hoch], [190, -330 - hoch], [190, mix(-250, -150, zu) - hoch]];
    strich(c, spline(buegel, 40), ton.tief, 118);
    strich(c, spline(buegel, 40).map(([px, py]) => [px - 8, py - 6]), ton.dunkel, 88);
    strich(c, spline(buegel, 40).map(([px, py]) => [px - 26, py - 16]), ton.hell, 26);
    form(c, (q) => q.roundRect(-340, -190, 680, 640, 90), ton.grund, sh(-360, -220, 60, 200, ton.licht, 0.85), sh(360, 470, 0, 90, ton.dunkel, 0.95));
    form(c, (q) => q.roundRect(-340, -190, 680, 70, 40), ton.hell, sh(-340, -190, 120, -120, ton.licht, 0.9));
    if (innen) innen(c);
    else if (loch) { form(c, (q) => { q.arc(0, 90, 78, 0, 7); }, ton.tief); form(c, [[-34, 120], [34, 120], [60, 300], [-60, 300]], ton.tief); }
  });
}
/**
 * Auto von der Seite, fährt nach rechts: x = Mitte, y = Boden, w = Länge (Höhe .36 w). lack aus LACK · roentgen: true = durchleuchtet · kern: 'schloss' | 'loch' (nur im Röntgenbild)
 * dreh = Radumdrehung · gold 0..1 = Felgen glühen · licht 0..1 = Scheinwerfer · nach: −1 = Licht von links, 1 = von rechts
 */
export function auto(ctx, x, y, w, { lack = 'pflaume', roentgen = false, kern = null, dreh = 0, gold = 0, licht = 0, nach = 1, flip = false } = {}) {
  const [base, lit, dark] = LACK[lack] ?? lack;
  scaled(ctx, x, y, w / 1000, (c) => {
    const wheel = (wx) => {
      form(c, (q) => q.arc(wx, -72, 72, 0, 7), '#0c0818', sh(wx + nach * 60, -140, wx, -80, '#4a3a5e', 0.7));
      const rim = mixHex('#7d7690', GOLD.hell, gold);
      form(c, (q) => q.arc(wx, -72, 47, 0, 7), rim, sh(wx + nach * 50, -120, wx - nach * 10, -60, gold ? GOLD.licht : '#efe2d4', 0.9), sh(wx - nach * 50, -30, wx, -74, gold ? GOLD.dunkel : '#30284a', 0.8));
      for (let k = 0; k < 5; k++) { const a = dreh * 6.283 + k * 1.2566; form(c, (q) => q.ellipse(wx + 28 * Math.cos(a), -72 + 28 * Math.sin(a), 11, 7, a, 0, 7), '#1c1432'); }
      form(c, (q) => q.arc(wx, -72, 9, 0, 7), '#1c1432');
    };
    if (roentgen) {
      const glas = '#b9a4ff';
      form(c, KAROSSE, '#4d379a', sh(0, -370, 0, -120, '#9a86ee', 0.7), sh(0, -40, 0, -200, '#2a1c66', 0.9));
      for (const pane of FENSTER) form(c, pane, '#6a55bd', sh(0, -340, 0, -260, '#d9ceff', 0.7));
      c.save(); c.globalAlpha *= 0.55;
      strich(c, [[-440, -110], [-220, -110]], glas, 9); strich(c, [[-200, -100], [200, -100]], glas, 12); // Rahmen
      form(c, (q) => { q.roundRect(300, -226, 140, 96, 14); }, null, sh(300, -230, 440, -120, glas, 0.9)); // Motor
      for (let k = 0; k < 4; k++) strich(c, [[318 + k * 32, -216], [318 + k * 32, -150]], '#2a1c66', 8);
      for (const sx of [-190, 40]) strich(c, spline([[sx - 26, -262], [sx - 4, -160], [sx + 64, -146]], 12), glas, 15);
      strich(c, [[148, -240], [112, -180]], glas, 8);
      c.restore();
      for (const wx of [-300, 305]) { form(c, (q) => q.arc(wx, -72, 70, 0, 7), '#24175a'); strich(c, circlePts(wx, -72, 52, 40).concat([[wx, -124]]), glas, 12); form(c, (q) => q.arc(wx, -72, 16, 0, 7), glas); }
      if (kern === 'schloss') schloss(c, -62, -172, 178);
      if (kern === 'loch') {
        form(c, (q) => q.arc(-62, -166, 78, 0, 7), '#d2a0ff', sh(-120, -240, -20, -120, '#fff0ff', 0.7));
        form(c, (q) => q.arc(-62, -166, 66, 0, 7), '#0c0720', sh(-62, -250, -62, -130, '#000006', 0.9));
      }
      return;
    }
    form(c, [[-440, -110], [440, -110], [430, -40], [-430, -40]], '#0a0616');
    for (const wx of [-300, 305]) form(c, (q) => q.arc(wx, -76, 86, 0, 7), '#080513');
    form(c, KAROSSE, base, sh(0, -372, 0, -214, lit, 0.9), sh(0, -60, 0, -190, dark, 0.95), sh(nach * 520, -180, nach * 240, -180, lit, 0.55), sh(-nach * 520, -160, -nach * 200, -180, dark, 0.7));
    strich(c, [[-484, -214], [-200, -222], [250, -222], [470, -196]], rgba(lit, 0.5), 5);
    for (const pane of FENSTER) form(c, pane, '#1a1130', sh(nach * 230, -340, nach * -60, -250, '#e0a04c', 0.75));
    form(c, [[-150, -334], [-112, -334], [-170, -266], [-208, -266]], rgba('#ffe2a0', 0.28));
    form(c, [[60, -332], [84, -331], [40, -266], [10, -266]], rgba('#ffe2a0', 0.28));
    for (const line of [[[-49, -262], [-52, -110], [-46, -86]], [[-216, -90], [-232, -190], [-272, -262]], [[190, -258], [206, -170], [214, -110]]]) strich(c, line, rgba(dark, 0.85), 4);
    for (const hx of [-118, 118]) { strich(c, [[hx, -212], [hx + 40, -213]], dark, 9); strich(c, [[hx, -215], [hx + 38, -216]], rgba(lit, 0.8), 4); }
    form(c, (q) => q.ellipse(462, -186, 24, 17, 0.2, 0, 7), mixHex('#c9b48e', '#fff6cf', licht), sh(480, -200, 450, -180, '#fff6d6', 0.9));
    form(c, (q) => q.roundRect(-492, -214, 22, 48, 8), '#b04a2a', sh(-492, -214, -470, -180, '#ff9a5c', 0.7));
    form(c, (q) => { q.moveTo(168, -262); q.lineTo(150, -292); q.lineTo(196, -288); q.lineTo(200, -262); q.closePath(); }, base, sh(200, -292, 160, -262, lit, 0.7));
    form(c, [[-496, -112], [-420, -112], [-420, -78], [-478, -74]], dark); form(c, [[498, -112], [410, -112], [410, -78], [480, -74]], dark);
    wheel(-300); wheel(305);
    if (licht) halo(c, 480, -186, 260, AMB.hell, 0.8 * licht);
  }, 0, flip);
}
/** Dasselbe Auto genau von oben, Nase nach oben: x, y = Mitte, l = Länge (Breite .44 l). kern 0..1 = goldener Chip in der Mitte */
export function autoOben(ctx, x, y, l, { lack = 'oliv', licht = [-0.7, -0.7], kern = 0 } = {}) {
  const [base, lit, dark] = LACK[lack];
  scaled(ctx, x, y, l / 1000, (c) => {
    const [lx, ly] = licht;
    form(c, (q) => blob(q, [[-150, -480], [0, -500], [150, -480], [205, -400], [216, -100], [214, 250], [200, 420], [140, 490], [0, 500], [-140, 490], [-200, 420], [-214, 250], [-216, -100], [-205, -400]]), base, sh(lx * 260, ly * 540, lx * -20, ly * -40, lit, 0.85), sh(-lx * 260, -ly * 540, 0, 0, dark, 0.9));
    form(c, (q) => blob(q, [[-166, -190], [0, -236], [166, -190], [140, -96], [0, -122], [-140, -96]]), '#1a1130', sh(lx * 200, -240, 60, -90, '#e8b46a', 0.7));
    form(c, (q) => blob(q, [[-136, 270], [0, 244], [136, 270], [158, 344], [0, 372], [-158, 344]]), '#1a1130', sh(lx * 200, 240, 60, 370, '#e8b46a', 0.5));
    for (const s of [-1, 1]) form(c, [[s * 176, -150], [s * 148, -84], [s * 148, 250], [s * 178, 320]], '#1a1130');
    form(c, (q) => q.roundRect(-140, -100, 280, 350, 40), base, sh(lx * 170, -110, 30, 90, lit, 0.95), sh(-lx * 170, 260, 0, 100, dark, 0.6));
    for (const s of [-1, 1]) { form(c, (q) => q.ellipse(s * 238, -150, 32, 20, 0, 0, 7), dark, sh(s * 238 + lx * 30, -170, s * 238, -140, lit, 0.7)); strich(c, [[s * 110, -470], [s * 120, -250]], rgba(dark, 0.6), 5); form(c, (q) => q.ellipse(s * 150, -462, 34, 16, s * 0.4, 0, 7), '#ffe9bd'); }
    if (kern > 0) chip(c, 0, 70, 190 * kern, { an: kern });
  });
}

// ══ Chip und Fach (immer 16:9, darin steckt später der echte Clip) ══
/** Das leere Fach: x, y = Mitte, w = Breite innen. glut 0..1 = Kante glüht · rahmen = Farben des Metalls ringsum · dick = Rand in Teilen von w */
export function fach(ctx, x, y, w, { glut = 0, rahmen = OLI, dick = 0.06, boden = '#0d0820' } = {}) {
  const h = (w * 9) / 16;
  const d = w * dick;
  form(ctx, (q) => q.roundRect(x - w / 2 - d, y - h / 2 - d, w + 2 * d, h + 2 * d, d * 1.3), rahmen.grund, sh(x - w / 2 - d, y - h / 2 - d, x, y, rahmen.licht, 0.8), sh(x + w / 2 + d, y + h / 2 + d, x, y, rahmen.dunkel, 0.9));
  form(ctx, (q) => q.roundRect(x - w / 2, y - h / 2, w, h, d * 0.6), boden, sh(x, y + h * 0.56, x, y + h * 0.2, mixHex('#3a2458', AMB.hell, Math.round(glut * 4) / 4), 0.75), sh(x - w * 0.52, y, x - w * 0.36, y, '#05030f', 0.9), sh(x, y - h * 0.52, x, y - h * 0.18, '#05030f', 0.95));
  for (const [sx, sy] of [[-1, 0], [1, 0]]) for (let k = -1; k <= 1; k++) form(ctx, rect(x + sx * w * 0.42 - w * 0.03, y + k * h * 0.24 - h * 0.04 + sy, w * 0.06, h * 0.08), '#8a6a3c', sh(x + sx * w * 0.42 - w * 0.03, y + k * h * 0.24 - h * 0.05, x + sx * w * 0.42 + w * 0.03, y + k * h * 0.24 + h * 0.04, '#ffe2a0', 0.8));
  if (glut > 0) halo(ctx, x, y, w * 1.05, AMB.hell, 0.5 * glut, { flat: 0.7 });
}
/** Der goldene Chip, w breit (16:9 wie sein Fach) */
export function chip(ctx, x, y, w, { an = 1, winkel = 0, dreh = 1 } = {}) {
  scaled(ctx, x, y, w / 1000, (c) => {
    c.scale(1, dreh);
    if (an) halo(c, 0, 0, 1000, AMB.hell, 0.55 * an, { flat: 0.8 });
    for (const s of [-1, 1]) for (let k = -2; k <= 2; k++) { form(c, rect(s * 500 - 60, k * 104 - 26, 120, 52), GOLD.dunkel, sh(0, k * 104 - 30, 0, k * 104 + 20, GOLD.licht, 0.8)); }
    form(c, (q) => q.roundRect(-460, -262, 920, 524, 60), GOLD.grund, sh(-480, -290, 40, 60, GOLD.licht, 0.95), sh(480, 290, 0, 0, GOLD.dunkel, 0.85));
    form(c, (q) => q.roundRect(-250, -150, 500, 300, 40), '#3a2150', sh(-260, -160, 80, 90, '#8d62b0', 0.8));
    for (const [px, py] of [[-355, -170], [-355, 170], [355, -170], [355, 170]]) { strich(c, [[px, py], [px * 0.72, py * 0.6]], GOLD.tief, 16); form(c, (q) => q.arc(px, py, 26, 0, 7), GOLD.tief); }
    form(c, (q) => q.arc(-170, -80, 24, 0, 7), GOLD.hell);
  }, winkel * RAD);
}

// ══ Klammer, Münze ══
/** Die goldene Klammer: x, y = Gelenk, w = Länge der Backen. zu 0..1, winkel in Grad (0 = Backen nach rechts) */
export function klammer(ctx, x, y, w, { zu = 1, winkel = 0, glanz = 0 } = {}) {
  scaled(ctx, x, y, w / 1000, (c) => {
    if (glanz) halo(c, 400, 0, 1200, AMB.hell, 0.6 * glanz);
    const open = mix(24, 3, zu) * RAD;
    for (const s of [1, -1]) {
      c.save();
      c.rotate(s * open);
      const arm = (q) => blob(q, [[-520, s * 210], [-430, s * 300], [-300, s * 250], [-90, s * 130], [180, s * 190], [640, s * 200], [900, s * 120], [960, s * 24, 1], [820, s * 10, 1], [560, s * 60], [160, s * 40], [-60, s * -30], [-260, s * 90]]);
      form(c, arm, s > 0 ? GOLD.dunkel : GOLD.grund, sh(0, s > 0 ? 40 : -320, 0, s > 0 ? 330 : -10, s > 0 ? GOLD.grund : GOLD.licht, 0.9), sh(960, 0, 500, 0, GOLD.hell, 0.4));
      for (let k = 0; k < 5; k++) form(c, [[880 - k * 70, s * 14], [850 - k * 70, s * -26], [820 - k * 70, s * 14]], GOLD.dunkel);
      c.restore();
    }
    form(c, (q) => q.arc(0, 0, 104, 0, 7), GOLD.grund, sh(-90, -90, 30, 30, GOLD.licht, 0.95), sh(90, 90, 0, 0, GOLD.tief, 0.8));
    form(c, (q) => q.arc(0, 0, 40, 0, 7), GOLD.tief);
  }, winkel * RAD);
}
/** Münze mit Prägung, r = Radius. dreh = gerollter Winkel (Radiant), schmal 0..1 = Breite */
export function muenze(ctx, x, y, r, { dreh = 0, schmal = 1, flach = 1 } = {}) {
  scaled(ctx, x, y, r / 100, (c) => {
    c.scale(schmal, flach);
    form(c, (q) => q.arc(0, 0, 100, 0, 7), GOLD.dunkel, sh(-80, -90, 40, 40, GOLD.licht, 0.95), sh(80, 90, 10, 10, GOLD.tief, 0.8));
    form(c, (q) => q.arc(0, 0, 84, 0, 7), GOLD.grund, sh(-70, -80, 30, 40, GOLD.licht, 0.85), sh(80, 90, 10, 10, GOLD.dunkel, 0.9));
    c.rotate(dreh);
    if (r > 12) {
      form(c, circlePts(0, 0, 1, 10).map(([px, py], i) => [px * (i % 2 ? 24 : 54), py * (i % 2 ? 24 : 54)]), GOLD.dunkel, sh(-50, -50, 40, 40, GOLD.tief, 0.5));
      for (let k = 0; k < 24; k++) { const a = k * 0.2618; form(c, (q) => q.arc(72 * Math.cos(a), 72 * Math.sin(a), 3.6, 0, 7), GOLD.dunkel); }
    }
  });
}

// ══ Fabrik ══
/** Der immer gleiche Kasten: x = Mitte, y = Unterkante, w = Breite (Höhe .72 w). offen 0..1 = Klappe hinten (links), schwanz 0..1 = Fuchsschwanz schaut heraus, klemme 0..1 = goldene Klammer sitzt */
export function kasten(ctx, x, y, w, { offen = 1, schwanz = 1, klemme = 0, t = 0, seed = 0 } = {}) {
  scaled(ctx, x, y, w / 1000, (c) => {
    if (schwanz > 0.03) { // buschig, wippt
      const wag = Math.sin(t * 2.4 + seed * 1.7);
      const z = mix(0.12, 1, schwanz);
      const line = spline([[-440, -240], [-440 - 170 * z, -190], [-440 - 330 * z, -250 + 20 * wag], [-440 - 400 * z, -420 + 40 * wag], [-440 - 330 * z - 40 * wag * z, -610]], 24);
      const breit = [34, 74, 112, 122, 86, 8].map((r) => r * mix(0.3, 1, schwanz));
      const fur = limb(line.filter((_, i) => i % 4 === 0), breit, 40);
      form(c, fur, '#a9562a', sh(-960, -520, -760, -330, '#f3a656', 0.9), sh(-560, -60, -640, -270, '#57251a', 0.9));
      const [ex, ey] = line.at(-1);
      const [mx, my] = line.at(-9);
      form(c, fur, null, sh(ex, ey, mix(ex, mx, 1), mix(ey, my, 1), '#fff0d2', 1));
    }
    form(c, (q) => q.roundRect(-500, -700, 1000, 700, 46), '#58407c', sh(0, -720, 0, -330, '#a98ac6', 0.7), sh(0, 20, 0, -330, '#271748', 0.95), sh(520, -400, 240, -400, '#e8a955', 0.7));
    form(c, (q) => q.roundRect(-500, -700, 1000, 92, 46), '#9a7ab8', sh(520, -700, -100, -650, '#ffd591', 0.85));
    form(c, (q) => q.roundRect(-60, -500, 450, 330, 30), '#332055', sh(-60, -510, 200, -250, '#0f0824', 0.7), sh(400, -160, 250, -300, '#8a5a50', 0.5));
    form(c, (q) => q.arc(165, -335, 112, 0, 7), OLI.hell, sh(260, -440, 120, -300, OLI.licht, 0.9), sh(60, -230, 160, -330, OLI.dunkel, 0.9));
    strich(c, [[165, -335], [222, -406]], OLI.tief, 26);
    for (const px of [-40, 40]) form(c, (q) => q.arc(px + 380, -100, 22, 0, 7), px < 0 ? '#ffcf74' : '#7a5f96');
    for (let k = 0; k < 4; k++) strich(c, [[-60 + k * 62, -112], [-60 + k * 62, -76]], '#23143f', 22);
    // Klappe hinten: Öffnung links, das Blatt schwingt nach oben auf
    const swing = mix(4, 118, s2(offen)) * RAD;
    form(c, (q) => q.roundRect(-508, -430, 74, 350, 16), '#0b0618');
    c.save(); c.translate(-474, -430); c.rotate(swing);
    form(c, (q) => q.roundRect(-34, 0, 40, 350, 14), '#8a6cab', sh(-40, 0, 10, 350, '#ffd591', 0.6));
    c.restore();
    if (klemme > 0.01) klammer(c, -760, -258, 330 * mix(0.6, 1, klemme), { zu: klemme, winkel: 0, glanz: 0.5 });
  });
}
/** Förderband von der Seite: Oberkante y, von x0 bis x1, lauf = gelaufene Strecke in px, h = Dicke */
export function band(ctx, x0, x1, y, h, lauf, { ton = OLI } = {}) {
  form(ctx, (q) => q.roundRect(x0, y, x1 - x0, h, h / 2), '#171026', sh(0, y - 4, 0, y + h * 0.5, '#6d5a7e', 0.75));
  const r = h * 0.33;
  for (let x = x0 + h / 2; x < x1 - h / 4; x += h * 1.7) {
    form(ctx, (q) => q.arc(x, y + h / 2, r, 0, 7), ton.grund, sh(x - r, y + h / 2 - r, x + r * 0.3, y + h / 2 + r * 0.3, ton.licht, 0.85), sh(x + r, y + h / 2 + r, x, y + h / 2, ton.dunkel, 0.9));
    const a = lauf / r;
    strich(ctx, [[x, y + h / 2], [x + r * 0.7 * Math.cos(a), y + h / 2 + r * 0.7 * Math.sin(a)]], ton.tief, r * 0.22);
  }
  for (let x = x0 + (((lauf % 74) + 74) % 74); x < x1; x += 74) form(ctx, rect(x, y - 5, 22, 9), '#5d4a70');
}

// ══ Rad, Tasche, Werkzeugkiste ══
export function rad(ctx, x, y, w, { gold = 0, ton = null } = {}) {
  const [base, lit, dark] = ton ?? (gold ? [GOLD.grund, GOLD.licht, GOLD.dunkel] : ['#5a4680', '#c9a6d8', '#22153f']);
  scaled(ctx, x, y, w / 1000, (c) => {
    if (gold) halo(c, 0, -260, 800, AMB.hell, 0.75);
    for (const wx of [-320, 320]) {
      form(c, (q) => { q.arc(wx, -190, 190, 0, 7); q.arc(wx, -190, 166, 0, 7, true); }, dark, sh(wx + 150, -360, wx - 60, -120, lit, 0.7));
      for (let k = 0; k < 9; k++) { const a = k * 0.698; strich(c, [[wx, -190], [wx + 168 * Math.cos(a), -190 + 168 * Math.sin(a)]], rgba(lit, 0.45), 4); }
      form(c, (q) => q.arc(wx, -190, 22, 0, 7), base);
    }
    for (const line of [[[-320, -190], [-20, -170], [230, -430], [-110, -450], [-20, -170]], [[-320, -190], [-120, -470]], [[320, -190], [214, -520]]]) { strich(c, line, dark, 34); strich(c, line.map(([px, py]) => [px - 2, py - 6]), base, 24); strich(c, line.map(([px, py]) => [px - 3, py - 11]), rgba(lit, 0.8), 7); }
    strich(c, [[-120, -460], [-134, -530]], base, 24); form(c, (q) => q.roundRect(-214, -566, 170, 40, 20), dark, sh(-214, -570, -60, -530, lit, 0.7));
    strich(c, spline([[214, -510], [206, -566], [270, -590], [306, -556]], 14), base, 24);
    form(c, (q) => q.arc(-20, -170, 58, 0, 7), dark, sh(20, -220, -20, -160, lit, 0.7)); strich(c, [[-60, -130], [20, -210]], base, 18);
  });
}
export function werkzeugkiste(ctx, x, y, w, { gold = 0 } = {}) {
  const [base, lit, dark] = gold ? [GOLD.grund, GOLD.licht, GOLD.dunkel] : ['#6a5a3a', '#d8b46a', '#2c2030'];
  scaled(ctx, x, y, w / 1000, (c) => {
    if (gold) halo(c, 0, -250, 900, AMB.hell, 0.75);
    strich(c, [[-170, -400], [-170, -540], [170, -540], [170, -400]], dark, 60); strich(c, [[-170, -545], [170, -545]], lit, 18);
    form(c, [[-500, -300], [-430, -420], [430, -420], [500, -300]], base, sh(0, -430, 0, -300, lit, 0.9));
    form(c, (q) => q.roundRect(-500, -306, 1000, 306, 24), base, sh(480, -300, 0, -160, lit, 0.7), sh(-500, 0, 0, -160, dark, 0.9));
    for (const px of [-300, 230]) form(c, (q) => q.roundRect(px, -340, 80, 110, 12), dark, sh(px, -340, px + 80, -260, lit, 0.7));
  });
}
export function tasche(ctx, x, y, w, { gold = 0 } = {}) {
  const [base, lit, dark] = gold ? [GOLD.grund, GOLD.licht, GOLD.dunkel] : ['#5b3668', '#d9a0c0', '#241236'];
  scaled(ctx, x, y, w / 1000, (c) => {
    if (gold) halo(c, 0, -360, 1000, AMB.hell, 0.75);
    strich(c, spline([[-260, -560], [-200, -900], [0, -980], [200, -900], [260, -560]], 24), dark, 60); strich(c, spline([[-268, -560], [-208, -906], [-6, -990], [190, -910]], 24), lit, 16);
    form(c, (q) => blob(q, [[-400, -600, 1], [400, -600, 1], [490, -120], [430, 0], [-430, 0], [-490, -120]]), base, sh(420, -620, 0, -250, lit, 0.8), sh(-450, 0, 0, -260, dark, 0.9));
    form(c, (q) => blob(q, [[-410, -610, 1], [410, -610, 1], [380, -380], [0, -300], [-380, -380]]), base, sh(0, -620, 0, -330, lit, 0.5), sh(0, -290, 0, -380, dark, 0.7));
    form(c, (q) => q.arc(0, -330, 40, 0, 7), lit);
  });
}

// ══ Telefon, Glühbirne, Kopfhörer ══
/** Handrücken-Telefon mit Abspieldreieck: Mitte, h = Höhe (Breite .5 h). an 0..1 */
export function clipTelefon(ctx, x, y, h, { an = 1, winkel = 0, dreieck = 1 } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    form(c, (q) => q.roundRect(-250, -500, 500, 1000, 70), '#1a1130', sh(-260, -510, 40, 60, '#8a6cb0', 0.7));
    form(c, (q) => q.roundRect(-222, -470, 444, 940, 48), mixHex('#150c2c', '#c9772f', an), an && orb(0, -40, 560, '#ffd57f', 0.9 * an), sh(0, 480, 0, 60, '#5a2a3c', 0.8 * an));
    if (dreieck) form(c, (q) => blob(q, [[-84, -134, 1], [142, 0, 1], [-84, 134, 1]], { k: 0 }), an > 0.5 ? '#fff3d0' : '#3d2a5c');
    if (an > 0.3) { form(c, (q) => q.roundRect(-170, 330, 340, 16, 8), rgba('#fff3d0', 0.4)); form(c, (q) => q.roundRect(-170, 330, 130, 16, 8), '#fff3d0'); }
  }, winkel * RAD);
}
/** Glühbirne, Gewinde oben: x, y = oberes Ende des Gewindes, h = Höhe. an 0..1 */
export function birne(ctx, x, y, h, { an = 0, dreh = 0, winkel = 0 } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    if (an) halo(c, 0, 640, 1500, AMB.hell, an);
    form(c, (q) => blob(q, [[-120, 290], [-190, 420], [-300, 600], [-290, 820], [-160, 970], [0, 1000], [160, 970], [290, 820], [300, 600], [190, 420], [120, 290]]), mixHex('#a88f9c', '#ffe9a8', an), an ? orb(0, 680, 420, '#fffbe2', an) : null, sh(-320, 500, 40, 720, mixHex('#f4dcc0', '#fffbe2', an), 0.75), sh(320, 900, 40, 700, mixHex('#4a3560', '#ffb648', an), 0.8 * (1 - 0.5 * an)));
    strich(c, spline([[-60, 330], [-80, 560], [-30, 500], [0, 580], [30, 500], [80, 560], [60, 330]], 30), an ? '#fff' : '#4a3018', 16);
    form(c, rect(-124, 40, 248, 260), '#8f8398', sh(-130, 0, 20, 0, '#fff0d6', 0.9), sh(130, 0, 10, 0, '#332448', 0.9));
    for (let k = 0; k < 5; k++) { const yy = 60 + k * 50 + ((dreh * 50) % 50); if (yy < 300) strich(c, [[-126, yy], [126, yy + 24]], '#3a2a4c', 15); }
    form(c, (q) => q.roundRect(-60, 0, 120, 44, 16), '#3a2a4c');
  }, winkel * RAD);
}

// ══ Schleuse und Kahn ══
/** Schleusentor von der Seite gesehen, schräg: x = linke Kante, y0..y1 = oben, unten, b = Breite */
export function schleusentor(ctx, x, y0, y1, b, { warm = 1, seite = 1 } = {}) {
  const h = y1 - y0;
  form(ctx, rect(x, y0, b, h), '#4d3f34', sh(x + (seite > 0 ? b : 0), 0, x + (seite > 0 ? 0 : b), 0, AMB.hell, 0.62 * warm), sh(x + (seite > 0 ? 0 : b), 0, x + b / 2, 0, '#1a1022', 0.9));
  for (let k = 1; k < 5; k++) strich(ctx, [[x + (k * b) / 5, y0 + 6], [x + (k * b) / 5, y1]], '#1d1220', 4);
  for (let y = y0 + 20; y < y1; y += 150) { // Querbalken mit Bolzen
    form(ctx, rect(x - 10, y, b + 20, 44), OLI.dunkel, sh(0, y - 4, 0, y + 36, OLI.licht, 0.55), sh(x + (seite > 0 ? b + 10 : -10), 0, x + b / 2, 0, '#ffc970', 0.5 * warm));
    for (const px of [0.12, 0.5, 0.88]) form(ctx, (q) => q.arc(x + px * b, y + 22, 7, 0, 7), '#14100c', sh(x + px * b - 6, y + 14, x + px * b + 3, y + 26, '#f3d58c', 0.8));
  }
  form(ctx, rect(x - 24, y0 - 34, b + 48, 40), '#6d5a42', sh(0, y0 - 38, 0, y0, '#f1c878', 0.75));
}
/** Dasselbe Tor als fertiges Bild, für Tore, die sich nur verschieben */
export const torBild = (ctx, x, y0, h, b, seite) => ctx.drawImage(art(`s2 torbild ${h} ${b} ${seite}`, b + 80, h + 50, (c) => schleusentor(c, 40, 42, 42 + h, b, { seite })), x - 40, y0 - 42);
/** Goldenes Schiff mit den Ersparnissen: x = Mitte, y = Wasserlinie, w = Länge */
export function goldschiff(ctx, x, y, w, { t = 0, flip = false } = {}) {
  scaled(ctx, x, y, w / 1000, (c) => {
    halo(c, 0, -120, 900, AMB.hell, 0.75);
    c.rotate(0.008 * Math.sin(t * 0.9));
    c.drawImage(art('s2 goldschiff rumpf', 1000, 800, (q) => { q.translate(500, 700); rumpf(q); }, 0.6), -500, -700, 1000, 800);
  }, 0, flip);
}
function rumpf(c) {
    const bauch = 0;
    strich(c, [[60, -200], [60, -640]], GOLD.tief, 24);
    form(c, (q) => { q.moveTo(84, -620); q.quadraticCurveTo(330 + bauch, -430, 300 + bauch, -210); q.lineTo(84, -210); q.closePath(); }, '#ffe7a8', sh(90, -600, 330, -240, '#fffbe2', 0.9), sh(330, -200, 160, -330, GOLD.grund, 0.8));
    form(c, (q) => { q.moveTo(36, -590); q.quadraticCurveTo(-180 + bauch * 0.5, -400, -210, -214); q.lineTo(36, -214); q.closePath(); }, '#ffd778', sh(-190, -240, 30, -420, GOLD.dunkel, 0.75));
    const random = prng(8);
    for (let k = 0; k < 26; k++) { const px = -260 + 480 * random(); const py = -206 - 74 * (1 - ((px + 20) / 260) ** 2) * random(); muenze(c, px, py, 34, { schmal: 0.7 + 0.3 * random(), dreh: k }); }
    form(c, (q) => { q.moveTo(-440, -230); q.quadraticCurveTo(0, -150, 470, -260); q.quadraticCurveTo(420, 10, 300, 60); q.lineTo(-300, 60); q.quadraticCurveTo(-410, -20, -440, -230); q.closePath(); }, GOLD.grund, sh(0, -260, 0, -40, GOLD.licht, 0.85), sh(0, 70, 0, -90, GOLD.tief, 0.85));
    for (const dy of [-120, -50]) strich(c, spline([[-410, dy - 20], [0, dy + 34], [420, dy - 34]], 20), GOLD.dunkel, 8);
}
/** Wasserspiegelungen: kurze Striche, die mit t wandern */
export function wellen(ctx, x0, x1, y0, y1, colour, t, { dichte = 60, a = 0.5, seed = 3 } = {}) {
  const random = prng(seed);
  ctx.save();
  ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
  for (let k = 0; k < dichte; k++) {
    const v = random() ** 1.4;
    const y = mix(y0, y1, v) + 2 * Math.sin(t * 1.3 + k);
    const l = mix(24, 110, v) * (0.6 + 0.6 * random());
    const x = x0 + ((random() * (x1 - x0) + t * (6 + 14 * v)) % (x1 - x0));
    ctx.fillStyle = rgba(colour, a * (0.35 + 0.65 * Math.abs(Math.sin(t * 0.8 + k * 1.9))));
    ctx.beginPath(); ctx.ellipse(x, y, l, 1.6 + 2.6 * v, 0, 0, 7); ctx.fill();
  }
  ctx.restore();
}

// ══ Leute ══
/** Kragen-Krawatte an personS sitzend/stehend: in Einheiten der Figur, x, y = Knoten */
export function krawatte(c, x, y, l, { u = 1, weht = 0, t = 0 } = {}) {
  const sway = weht * 60 * Math.sin(t * 6);
  const tip = [x + 6 + weht * 190, y + l * u * (1 - 0.35 * weht) + sway * 0.4];
  form(c, (q) => blob(q, [[x - 16, y, 1], [x + 16, y, 1], [mix(x, tip[0], 0.8) + 34, mix(y, tip[1], 0.8) + sway * 0.3], [...tip, 1], [mix(x, tip[0], 0.8) - 34, mix(y, tip[1], 0.8) + sway * 0.3]], { k: 0.4 }), OLI.hell, sh(x + 40, y, x - 20, y + 60, OLI.licht, 0.9), sh(x - 40, tip[1], x + 10, tip[1] - 90, OLI.dunkel, 0.8));
  form(c, [[x - 24, y - 26], [x + 24, y - 26], [x + 15, y + 18], [x - 15, y + 18]], OLI.licht, sh(x - 26, y + 20, x + 8, y - 14, OLI.grund, 0.8));
}
/** Headset um einen Kopf (Mitte x, y, in Einheiten der Figur), schaut nach rechts */
export function headset(c, x, y, s = 1, { flat = null } = {}) {
  const base = flat ?? '#241a30';
  strich(c, circlePts(x - 4 * s, y - 10 * s, 78 * s, 40).filter(([, py]) => py < y - 4 * s).sort((p, q) => p[0] - q[0]), base, 17 * s);
  if (!flat) strich(c, circlePts(x - 6 * s, y - 13 * s, 80 * s, 40).filter(([, py]) => py < y - 26 * s).sort((p, q) => p[0] - q[0]), '#c8a05a', 5 * s);
  form(c, (q) => q.ellipse(x - 6 * s, y + 6 * s, 27 * s, 38 * s, 0, 0, 7), base, !flat && sh(x + 20 * s, y - 30 * s, x - 10 * s, y + 10 * s, '#b98f54', 0.8));
  strich(c, spline([[x - 4 * s, y + 36 * s], [x + 26 * s, y + 66 * s], [x + 76 * s, y + 58 * s]], 12), base, 9 * s);
  form(c, (q) => q.ellipse(x + 80 * s, y + 57 * s, 17 * s, 11 * s, -0.1, 0, 7), flat ?? '#e0a94f');
}
/** Dein rechter Arm mit dem Telefon am Ohr, über personF({ arms: 'none' }) von vorn. fall = um so viel ist der Körper abgesunken (sit × 214) */
export function ohrArm(ctx, x, y, h, look, { sinkt = 0, seite = 1, handForm, hinten = false, andere = null } = {}) {
  const [coat, lit, dark] = look.coat;
  scaled(ctx, x, y, h / 1000, (c) => {
    c.translate(0, sinkt);
    const s = seite;
    if (andere) { const arm = limb([[-s * 98, -768], [-s * 146, -612], andere], [47, 44, 32]); handForm(c, look, andere[0], andere[1] + 18, Math.PI / 2, 1, 1, 0); form(c, arm, coat, sh(-s * 180, -640, -s * 110, -620, s < 0 ? lit : dark, 0.7), sh(-s * 80, -560, -s * 140, -600, dark, 0.6)); }
    form(c, (q) => q.roundRect(s * 58 - 13, -968, 26, 118, 9), '#1a1130', sh(s * 90, -960, s * 50, -900, '#ffd591', 0.7));
    if (!hinten) handForm(c, look, s * 78, -886, -Math.PI / 2 - s * 0.25, 1, 1, 0);
    const arm = limb([[s * 98, -768], [s * 196, -676], [s * 92, -846]], [48, 44, 31]);
    form(c, arm, coat, sh(s * 250, -700, s * 150, -720, lit, 0.9), sh(s * 60, -640, s * 150, -700, dark, 0.8));
  });
}
/** Ein Schild FOR THIEVES an einer kleinen Schnur */
export function schild(ctx, x, y, w, text, { u = 1, winkel = 0, ton = P.paper } = {}) {
  if (u <= 0.01) return;
  scaled(ctx, x, y, w / 1000, (c) => {
    c.scale(u, 1);
    form(c, (q) => q.roundRect(-494, -210, 1000, 440, 40), 'rgba(6,3,20,.5)');
    form(c, (q) => q.roundRect(-500, -230, 1000, 440, 40), ton, sh(-500, -240, 60, 60, '#fffaf0', 0.9), sh(500, 230, 60, 0, '#a98c74', 0.7));
    form(c, (q) => q.arc(-430, -10, 26, 0, 7), '#3a2440');
    const lines = text.split('\n');
    lines.forEach((line, i) => type(c, line, 30, (i - (lines.length - 1) / 2) * 180 + 62, { size: 184, font: 'sans', weight: 800, sp: 8, align: 'center', color: '#2b1638' }));
  }, winkel * RAD);
}
