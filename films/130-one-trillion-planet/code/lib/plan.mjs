// Der Plan in vier Tintenzeichen: Dach (Protect people), Schelle (Stop the leaks), Handrad (Shut the tap), Tropfen mit Blatt (Catch the last drips).
// Gebaut von Station B, Station C stellt daraus das Kartenhaus. Nicht nachbauen.
//
//   planzeichen(…)   ein Zeichen in Tinte, einzeln, zeichnet sich mit u selbst und gibt die Federspitze zurück
//   plan(…)          alle vier im Viererblock
//   handruecken(…)   dein riesiger Handrücken mit den vier Zeichen
//   fueller(…)       der Füller, dessen Feder genau auf dem Strich steht
//   plankarte(…)     ein Zeichen auf einer Karte aus Papier, stehend oder gekippt (Kartenhaus)
//
// Reine Funktionen von t. g = Kantenlänge eines Zeichens in px.
import { art, clamp, form, lin, LOOK, memo, mix, mixHex, P, rgba, scaled, sh } from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';

/** Reihenfolge, in der Claude sie nennt */
export const ZEICHEN = ['dach', 'schelle', 'rad', 'tropfen'];
export const TINTE = '#141a56';

// ── Die Striche: jedes Zeichen ist eine Folge von Strichen in der Reihenfolge, in der die Feder sie zieht, im Kasten −50 … 50 ──
const kurve = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
const bogen = (x, y, rx, ry, von, bis, n = 28) => kurve(n, (u) => { const w = mix(von, bis, u); return [x + rx * Math.cos(w), y + ry * Math.sin(w)]; });
const bez = (a, b, c, d, n = 16) => kurve(n, (u) => { const v = 1 - u; return [0, 1].map((i) => v ** 3 * a[i] + 3 * v * v * u * b[i] + 3 * v * u * u * c[i] + u ** 3 * d[i]); });
const mensch = (x, y, k) => [bogen(x, y - 25 * k, 6 * k, 6.6 * k, -1.6, 4.75, 16), [...bez([x - 9 * k, y], [x - 9 * k, y - 21 * k], [x + 9 * k, y - 21 * k], [x + 9 * k, y])]];
const STRICHE = {
  dach: [[[-48, 0], [-24, -22], [0, -44], [24, -22], [48, 0]], [[-36, -8], [-36, 18], [-36, 44]], [[36, -8], [36, 18], [36, 44]], ...mensch(-15, 44, 1), ...mensch(14, 44, 1.2)],
  schelle: [[[-50, -15], [-19, -15]], [[19, -15], [50, -15]], [[-50, 17], [-19, 17]], [[19, 17], [50, 17]],
    [[-13, -25], [13, -25], [18, -21], [19, 0], [18, 24], [13, 28], [-13, 28], [-18, 24], [-19, 0], [-18, -21], [-13, -25]], [[-8, -26], [-8, -42], [8, -42], [8, -26]], [[-15, -34], [15, -34]], [[-8, -24], [-8, 27]], [[8, -24], [8, 27]]],
  rad: [bogen(0, 0, 46, 46, -1.57, 4.75, 44), bogen(0, 0, 34, 34, -1.57, 4.75, 36), bogen(0, 0, 10, 10, -1.57, 4.75, 18), ...[0, 1, 2, 3, 4].map((i) => { const w = -1.57 + i * 1.2566; return bez([10 * Math.cos(w), 10 * Math.sin(w)], [18 * Math.cos(w + 0.2), 18 * Math.sin(w + 0.2)], [26 * Math.cos(w + 0.2), 26 * Math.sin(w + 0.2)], [34 * Math.cos(w), 34 * Math.sin(w)], 8); })],
  tropfen: [[...bez([0, -50], [8, -26], [35, -4], [35, 18]), ...bogen(0, 16, 35, 32, 0.06, 3.08, 24), ...bez([-35, 18], [-35, -4], [-8, -26], [0, -50])], [...bez([-14, 34], [-24, 6], [4, 0], [18, -4]), ...bez([18, -4], [22, 18], [6, 36], [-14, 34])], bez([-20, 42], [-10, 28], [0, 16], [11, 5])],
};
const laengen = memo('plan laengen', () => Object.fromEntries(Object.entries(STRICHE).map(([name, striche]) => {
  const teile = striche.map((s) => s.reduce((sum, p, i) => sum + (i ? Math.hypot(p[0] - s[i - 1][0], p[1] - s[i - 1][1]) : 0), 0));
  return [name, { teile, ganz: teile.reduce((a, b) => a + b, 0) }];
})));

/**
 * planzeichen(ctx, name, x, y, g, { u, nass, farbe, breit, dreh, a }): eines der vier Zeichen in Tinte. name = 'dach' | 'schelle' | 'rad' | 'tropfen' · x, y = Mitte · g = Kantenlänge in px
 * u 0..1 = wie weit gezeichnet · nass 0..1 = Glanz der frischen Tinte · breit = Strich in Hundertsteln von g
 * Gibt die Stelle der Federspitze auf dem Schirm zurück: [x, y], für fueller()
 */
export function planzeichen(ctx, name, x, y, g, { u = 1, nass = 0, farbe = TINTE, breit = 6.4, dreh = 0, a = 1 } = {}) {
  const { teile, ganz } = laengen[name];
  let rest = clamp(u) * ganz;
  let spitze = STRICHE[name][0][0];
  const k = g / 100;
  if (u > 0) scaled(ctx, x, y, k, (c) => {
    c.save();
    c.globalAlpha *= a;
    Object.assign(c, { lineCap: 'round', lineJoin: 'round' });
    const gezogen = [];
    for (const [i, strich] of STRICHE[name].entries()) {
      if (rest <= 0) break;
      const da = [strich[0]];
      let r = Math.min(rest, teile[i]);
      for (let j = 1; j < strich.length && r > 0; j++) {
        const [p, q] = [strich[j - 1], strich[j]];
        const l = Math.hypot(q[0] - p[0], q[1] - p[1]);
        da.push(r >= l ? q : [mix(p[0], q[0], r / l), mix(p[1], q[1], r / l)]);
        r -= l;
      }
      spitze = da.at(-1);
      rest -= teile[i];
      gezogen.push(da);
    }
    const ziehen = (f, b, dx = 0, dy = 0) => { c.strokeStyle = f; c.lineWidth = b; c.beginPath(); for (const s of gezogen) { c.moveTo(s[0][0] + dx, s[0][1] + dy); for (const p of s.slice(1)) c.lineTo(p[0] + dx, p[1] + dy); } c.stroke(); };
    ziehen(farbe, breit);
    if (nass > 0) ziehen(rgba('#9fb6ff', 0.85 * nass), breit * 0.3, -breit * 0.16, -breit * 0.18);
    c.restore();
  }, dreh);
  const [co, si] = [Math.cos(dreh), Math.sin(dreh)];
  return [x + (spitze[0] * co - spitze[1] * si) * k, y + (spitze[0] * si + spitze[1] * co) * k];
}

/** Die Plätze im Viererblock, in Kantenlängen eines Zeichens von der Mitte aus: oben Dach und Schelle, unten Handrad und Tropfen */
export const PLATZ = { dach: [-0.63, -0.62], schelle: [0.63, -0.62], rad: [-0.63, 0.62], tropfen: [0.63, 0.62] };
/** plan(ctx, x, y, g, { u: [4 Werte] | Zahl, nass: [4 Werte] | Zahl, dreh, … }): alle vier Zeichen im Block um x, y. Gibt die Federspitzen zurück */
export function plan(ctx, x, y, g, { u = 1, nass = 0, dreh = 0, ...rest } = {}) {
  const [co, si] = [Math.cos(dreh), Math.sin(dreh)];
  return ZEICHEN.map((name, i) => {
    const [px, py] = PLATZ[name].map((v) => v * g);
    return planzeichen(ctx, name, x + px * co - py * si, y + px * si + py * co, g, { u: Array.isArray(u) ? u[i] : u, nass: Array.isArray(nass) ? nass[i] : nass, dreh, ...rest });
  });
}

/**
 * handruecken(ctx, x, y, groesse, { t, u, nass, roll, elbow, look, zeichen, … }): dein Handrücken mit dem Plan. x, y und groesse wie bei hand() im Bausatz: Mitte der Handfläche, Handgelenk bis Fingerspitze.
 * u, nass wie bei plan() · elbow = Ellbogen auf dem Schirm (Standard: gerade in der Verlängerung der Hand) · weitere Angaben gehen an hand()
 * Die Mitte des Viererblocks und seine Zeichengröße gibt planOrt(x, y, groesse, roll). Rückgabe: { spitzen: [4 × [x, y]], ort }
 */
export function handruecken(ctx, x, y, groesse, { t = 0, u = 1, nass = 0, roll = 0, elbow = null, look = LOOK.yellow, zeichen = true, farbe = TINTE, ...rest } = {}) {
  const w = (roll * Math.PI) / 180;
  // den Ärmel zieht der Bausatz aus look, nie sleeve angeben: das lässt den Handrücken verschwinden
  hand(ctx, x, y, groesse, { side: 'left', pose: POSE.flat, look, yaw: 180, roll, t, ...(elbow ? { elbow } : {}), ...rest });
  const ort = planOrt(x, y, groesse, roll);
  return { ort, spitzen: zeichen ? plan(ctx, ort.x, ort.y, ort.g, { u, nass, dreh: w, farbe }) : [] };
}
/** Wo der Viererblock auf dem Handrücken sitzt: { x, y, g } mit g = Kantenlänge eines Zeichens */
export function planOrt(x, y, groesse, roll = 0) {
  const w = (roll * Math.PI) / 180;
  const [px, py] = [0.004 * groesse, 0.05 * groesse];
  return { x: x + px * Math.cos(w) - py * Math.sin(w), y: y + px * Math.sin(w) + py * Math.cos(w), g: groesse * 0.142 };
}
/** Mitte eines einzelnen Zeichens auf dem Handrücken */
export function zeichenOrt(name, x, y, groesse, roll = 0) {
  const o = planOrt(x, y, groesse, roll);
  const w = (roll * Math.PI) / 180;
  const [px, py] = PLATZ[name].map((v) => v * o.g);
  return [o.x + px * Math.cos(w) - py * Math.sin(w), o.y + px * Math.sin(w) + py * Math.cos(w), o.g];
}

const fuellerbild = () => art('plan fueller', 300, 1500, (c) => { // Spitze bei 150, 1490
  form(c, [[112, 1290], [188, 1290], [172, 1400], [151, 1490], [149, 1490], [128, 1400]], P.g2, sh(112, 0, 152, 0, P.g0, 0.85), sh(192, 0, 156, 0, P.g4, 0.9));
  form(c, [[148.4, 1370], [151.6, 1370], [150.8, 1480], [149.2, 1480]], P.g5);
  form(c, (q) => q.arc(150, 1366, 7, 0, 7), P.g5);
  form(c, [[98, 1130], [202, 1130], [192, 1300], [108, 1300]], '#1b2468', sh(98, 0, 146, 0, '#7f92dc', 0.9), sh(204, 0, 156, 0, '#0a0f36', 0.9));
  form(c, (q) => q.roundRect(90, 1096, 120, 42, 10), P.g2, sh(90, 0, 146, 0, P.g0, 0.9), sh(210, 0, 160, 0, P.g5, 0.9));
  form(c, [[84, 40], [216, 40], [208, 1100], [92, 1100]], '#25318a', sh(84, 0, 142, 0, '#93a5ea', 0.95), sh(218, 0, 156, 0, '#0a0f36', 0.95));
}, 1);
/** fueller(ctx, x, y, laenge, { dreh, hoch }): der Füller, seine Spitze genau auf x, y; dreh in rad (0 = senkrecht), hoch 0..1 = abgehoben */
export function fueller(ctx, x, y, laenge, { dreh = 0.62, hoch = 0 } = {}) {
  const k = laenge / 1450;
  scaled(ctx, x + hoch * laenge * 0.5, y - hoch * laenge * 0.8, k, (c) => {
    if (hoch < 0.6) form(c, [[-4, 0], [10, 6], [420, -560], [320, -640]], rgba('#3a1f2e', 0.22 * (1 - hoch / 0.6)));
    c.save();
    c.rotate(dreh);
    c.drawImage(fuellerbild(), -150, -1490, 300, 1500);
    c.restore();
  });
}

const kartenpapier = (dunkel) => art(`plankarte ${dunkel}`, 220, 300, (c) => {
  const f = (v) => mixHex(v, '#2a2f6e', dunkel);
  form(c, (q) => q.roundRect(10, 10, 200, 280, 14), f(P.paper), sh(210, 290, 60, 70, f('#b7a58c'), 0.7), sh(10, 10, 110, 130, f('#fffaf0'), 0.8));
  c.strokeStyle = rgba(TINTE, 0.35);
  c.lineWidth = 2.5;
  c.beginPath();
  c.roundRect(22, 22, 176, 256, 8);
  c.stroke();
}, 2);
/**
 * plankarte(ctx, name, x, y, h, { dreh, schmal, dunkel, u, nass, a }): das Zeichen auf einer Papierkarte (5 : 7), für das Kartenhaus der Station C. x, y = Mitte, h = Höhe in px
 * dreh = Neigung in rad · schmal 0..1 = wie weit sie zur Seite gedreht ist (Breite) · dunkel 0..1 = im Schatten · name null = leere Rückseite
 */
export function plankarte(ctx, name, x, y, h, { dreh = 0, schmal = 0, dunkel = 0, u = 1, nass = 0 } = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(dreh);
  ctx.scale((h / 280) * (1 - 0.94 * clamp(schmal)), h / 280);
  ctx.drawImage(kartenpapier(Math.round(clamp(dunkel) * 8) / 8), -110, -150, 220, 300);
  if (name) planzeichen(ctx, name, 0, 0, 132, { u, nass, breit: 6 });
  ctx.restore();
}
