// Film 131 · die gemeinsamen Dinge. Jede Szene benutzt sie, keine ändert sie. Muster in zwei bis drei Zuständen: docs/teile.jpg (gemalt von tools/teile_bogen.mjs)
//
//   import { kamera, blase, ki, haustuer, WHO } from '../lib/f131_teile.mjs';
//
// Alles ist eine reine Funktion der übergebenen Werte, `t` = Sekunden des Films (nur für Wind, Atem und Glimmen). Größen sind Bildschirmpunkte.
// Alles wird bei jedem Aufruf frisch und in der richtigen Größe gemalt, es bleibt also winzig und riesig scharf. Nichts davon mit ctx.scale vergrößern,
// sondern die Größe übergeben oder scaled(), layer(), stage().on() nehmen.
//
// Inhalt: WHO crowd · kamera kameraPunkte lichtkegel · tuch stiche tuchBlende zipfel · blase · ki kiName · haustuer faecher · haus strassenzug laterne · klinke ·
//         stiefel spuren · schachtel mappe zettel · personOben schattenOben · bodenbild kreide USA
import fs from 'node:fs';
import {
  art, at, blob, canvas, circlePts, clamp, dress, even, flatLook, form, freeze, halo, lin, memo, mix, mixHex, morph, orb, orbIn, osc, P, personF, personS, prng, q4, resample, rgba, s2, scaled, sh, spline, type, unit, widthOf, xo,
} from '../../../../bausatz/index.mjs';
import { AI_NAME, aiLogo } from '../../../../bausatz/ai-figures.mjs';

const RAD = Math.PI / 180;

const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
/** Bogen als Punkte, Winkel in Grad, 0 = rechts, im Uhrzeigersinn */
const bogen = (x, y, r, from, to, count = 24, flat = 1) => Array.from({ length: count + 1 }, (_, i) => {
  const angle = mix(from, to, i / count) * RAD;
  return [x + r * Math.cos(angle), y + r * flat * Math.sin(angle)];
});

// ══ Personen ══════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
/**
 * Fertige Leute: personF(ctx, x, y, h, { ...WHO.du, t }). Jeder Eintrag ist { look, hair } und bleibt den ganzen Film so.
 * du (gelb) · home (orange, die Person auf dem Heimweg) · boy (dunkelblau, Kapitel 7) · worthy (Kym Worthy, petrol, nur von hinten) · doorwoman (moosgrün) · youngman (schiefergrau) ·
 * marke, muetze, mappe (die drei auf der Treppe in Kapitel 3) · child (dunkles Violett, 0,62 × so groß wie Erwachsene: h * WHO.child.gross)
 */
export const WHO = {
  du: { look: dress('yellow', 'tan'), hair: 'short' },
  home: { look: dress('orange', 'light', { hair: '#2a1c33', jaw: 0.92 }), hair: 'bob' },
  boy: { look: dress(['#20408f', '#ffd9a0', '#0f1f52'], 'light', { hair: '#3a2718', jaw: 0.9 }), hair: 'short' },
  worthy: { look: dress(['#1d6a70', '#ffdf9c', '#0d363f'], 'brown', { hair: '#17131f' }), hair: 'bob' },
  doorwoman: { look: dress(['#5d7038', '#ffe3a0', '#2c3a22'], 'light', { hair: '#5a3624' }), hair: 'bun' },
  youngman: { look: dress(['#66728f', '#ffe0ae', '#333c58'], 'deep', { hair: '#0c0f22' }), hair: 'short' },
  marke: { look: dress(['#22376f', '#ffd99a', '#101b42'], 'tan', { hair: '#2b1d20' }), hair: 'short' },
  muetze: { look: dress(['#4b3470', '#ffd99a', '#241940'], 'deep', { hair: '#8a5a2a' }), hair: 'short' },
  mappe: { look: dress(['#7a4a5e', '#ffdca4', '#3f2438'], 'brown', { hair: '#17131f' }), hair: 'bun' },
  child: { look: dress(['#54398c', '#ffd9a0', '#2a1c4e'], 'tan', { hair: '#2b1b1c', jaw: 0.94 }), hair: 'curl', gross: 0.62 },
};
const CROWD = [
  ['#1c2662', '#0c1138'], ['#3b2b68', '#1a1340'], ['#2d4482', '#121e4b'], ['#2a3a55', '#141d30'], ['#4a3358', '#22162c'], ['#2b3c6e', '#141f42'], ['#3a3f7d', '#1a1d47'], ['#5a4a6b', '#2c2338'], ['#33415f', '#181f35'], ['#442a4f', '#1f1226'], ['#1f3f6b', '#0e1e3a'],
];
/** Jemand aus der Menge, i = 0, 1, 2 …: 11 dunkle Mäntel × 4 Hauttöne × 4 Frisuren, Nachbarn gleichen sich nie. { look, hair } wie WHO */
export const crowd = (i) => memo(`f131 crowd ${i}`, () => {
  const [base, dark] = CROWD[(i * 4) % CROWD.length];
  const skin = ['light', 'deep', 'tan', 'brown'][(i * 3 + (i >> 2)) % 4];
  return { look: dress([base, '#ffd99a', dark], skin, { hair: ['#0c1132', '#2a1a2e', '#1b1230', '#3b2a26', '#11131f'][i % 5], jaw: 0.88 + 0.05 * (i % 5) }), hair: ['short', 'bob', 'curl', 'bun', 'short', 'bun', 'bob'][i % 7] };
});

// ══ Überwachungskamera ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// Ein Körper aus zwei Rohren: a = nach vorn, u = oben, s = zur Seite. 1000 Einheiten = Länge. Er wird für jeden Winkel gerechnet, dreht sich also ohne Sprung.
const ROOF = [[-205, -70], [-205, 60], ...bogen(-105, 110, 100, 180, 270, 6).map(([x, y]) => [x, 220 - y]), ...bogen(105, 110, 100, 270, 360, 6).map(([x, y]) => [x, 220 - y]), [205, 60], [205, -70]];
const BODY = [[98, 40, 0], [-98, 40, 90], [-98, -118, 180], [98, -118, 270]].flatMap(([s, u, from]) => bogen(s, u, 60, from, from + 90, 6)); // Angaben: Seite, Höhe (nach oben)
/** Farben der Kamera. Andere Tageszeit: ton: { ...KAMERA_TON, grund: … } */
export const KAMERA_TON = { licht: '#8db9ff', hell: '#5a92ee', grund: '#2f62c4', dunkel: '#142c74', innen: '#0a1746', warm: '#f4a24a' };
const TUCH = { licht: '#ffe79b', hell: '#ffd05a', grund: '#f0ab2b', dunkel: '#c27a1d', tief: '#7d4413' };

/** Projektion der Kamera, für kamera() und kameraPunkte() */
function blick(x, y, size, { yaw = -58, pitch = 14, von = 24, roll = 0, linse = 3.2 }) {
  const [sy, cy] = [Math.sin(yaw * RAD), Math.cos(yaw * RAD)];
  const [sp, cp] = [Math.sin(pitch * RAD), Math.cos(pitch * RAD)];
  const [se, ce] = [Math.sin(von * RAD), Math.cos(von * RAD)];
  const [sr, cr] = [Math.sin(roll * RAD), Math.cos(roll * RAD)];
  const far = linse * 1000;
  /** Punkt des Körpers → [x, y, Tiefe] in Einheiten um die Mitte */
  const local = (a, u, s) => {
    const X = a * sy * cp + u * sy * sp + s * cy;
    const Y = -a * sp + u * cp;
    const Z = a * cy * cp + u * cy * sp - s * sy;
    const depth = Z * ce - Y * se;
    const k = far / (far - depth);
    const [px, py] = [X * k, -(Y * ce + Z * se) * k];
    return [px * cr - py * sr, px * sr + py * cr, depth];
  };
  const k = size / 1000;
  return { local, screen: (a, u, s) => { const [px, py] = local(a, u, s); return [x + px * k, y + py * k]; } };
}
/** Wo die Teile der Kamera im Bild liegen, mit denselben Angaben wie kamera(): { linse, knoten, gelenk, vorn(u, s), hinten } je [x, y] */
export function kameraPunkte(x, y, size, options = {}) {
  const { screen } = blick(x, y, size, options);
  const seite = options.knoten ?? 1;
  return { linse: screen(430, -20, 0), knoten: screen(-60, 0, 232 * seite), gelenk: screen(-120, -250, 0), vorn: (u = 0, s = 0) => screen(560, u, s), hinten: screen(-500, 0, 0), punkt: screen };
}

/** Hülle um Punkte, im Uhrzeigersinn auf dem Bildschirm */
function huelle(points) {
  const sorted = [...points].sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const half = (list) => {
    const line = [];
    for (const point of list) {
      while (line.length > 1) {
        const [a, b] = line.slice(-2);
        if ((b[0] - a[0]) * (point[1] - a[1]) - (b[1] - a[1]) * (point[0] - a[0]) > 0) break;
        line.pop();
      }
      line.push(point);
    }
    return line.slice(0, -1);
  };
  return [...half(sorted), ...half(sorted.reverse())];
}

/**
 * Ein Tuchende im Wind: von (x, y) in Richtung `winkel` (Grad, 0 = rechts, 90 = unten), `lang` × `breit` px.
 * t = Sekunden, wind 0..1 = wie stark es schlägt, seed = damit zwei Enden nicht gleich wehen. Gibt [x, y] der Spitze zurück.
 */
export function zipfel(ctx, x, y, lang, winkel, { breit = lang * 0.2, t = 0, wind = 0.6, seed = 0, ton = TUCH, flat = null } = {}) {
  const count = 26;
  const line = [[x, y]];
  const angles = [];
  for (let i = 0; i < count; i++) {
    const share = i / count;
    const angle = (winkel + 46 * wind * share ** 0.7 * Math.sin(share * 5.2 - t * 2.6 + seed * 2.1) + 9 * Math.sin(t * 0.9 + seed)) * RAD;
    angles.push(angle);
    const [px, py] = line.at(-1);
    line.push([px + (Math.cos(angle) * lang) / count, py + (Math.sin(angle) * lang) / count]);
  }
  angles.push(angles.at(-1));
  const wide = (share) => breit * (0.2 + 0.8 * Math.sin(Math.min(1, share * 1.25 + 0.06) * Math.PI * 0.62) ** 1.1) * (share > 0.84 ? 1 - ((share - 0.84) / 0.16) ** 1.4 * 0.96 : 1);
  const rand = (amount) => line.map(([px, py], i) => {
    const w = wide(i / count) * amount;
    return [px - Math.sin(angles[i]) * w, py + Math.cos(angles[i]) * w];
  });
  const [oben, unten] = [rand(-0.5), rand(0.5)];
  const mitte = rand(0.16 * Math.sin(t * 1.7 + seed) + 0.02).map(([px, py], i) => { // die Falte, um die es sich dreht
    const twist = 0.34 * Math.sin((i / count) * 7 - t * 2.1 + seed) * wide(i / count);
    return [px - Math.sin(angles[i]) * twist, py + Math.cos(angles[i]) * twist];
  });
  const outline = [...oben, ...unten.toReversed()];
  if (flat) {
    form(ctx, outline, flat);
    return line.at(-1);
  }
  const tip = line.at(-1);
  form(ctx, outline, ton.grund, sh(x, y, mix(x, tip[0], 0.55), mix(y, tip[1], 0.55), ton.dunkel, 0.7), sh(...tip, mix(tip[0], x, 0.5), mix(tip[1], y, 0.5), ton.hell, 0.8));
  form(ctx, [...mitte, ...unten.toReversed()], ton.dunkel, sh(...tip, mix(tip[0], x, 0.7), mix(tip[1], y, 0.7), ton.grund, 0.75), sh(x, y, mix(x, tip[0], 0.3), mix(y, tip[1], 0.3), ton.tief, 0.6));
  return tip;
}

/** Das Tuch um das Objektiv, in Einheiten der Kamera. zu 1 = fest, 0 = ganz abgerutscht */
function umwickeln(ctx, B, { zu, knoten, t, wind, glut, enden, seite }) {
  const { local } = B;
  const flat = (a, u, s) => local(a, u, s).slice(0, 2);
  const K = flat(-60, 0, 232 * knoten);
  const lip = (u) => mix(482, 600, clamp((u + 70) / 290)) + 16;
  const cap = [
    ...[-1, 1].flatMap((side) => [-226, -190, -120, -40, 40, 90, 118, 132].map((u) => flat(u < -80 ? 452 : lip(u), u, side * (u < -140 ? 178 + (u + 140) * 0.7 : 224 - Math.max(0, u - 110) * 0.5)))),
    ...[-90, 0, 90].flatMap((s) => [flat(456, -236, s), flat(lip(150), 146, s), flat(560, -40, s)]),
  ];
  const near = [-150, -80, 0, 80, 150].map((u) => flat(360, u * 1.1, 226 * knoten));
  const hull = huelle([...cap, ...near, ...circlePts(...K, 30, 12)]);
  const mid = hull.reduce(([mx, my], [px, py]) => [mx + px / hull.length, my + py / hull.length], [0, 0]);
  const outline = hull.flatMap((point, i) => { // lange Kanten hängen etwas durch, wie gespannter Stoff
    const next = hull[(i + 1) % hull.length];
    const length = Math.hypot(next[0] - point[0], next[1] - point[1]);
    if (length < 170) return [point];
    return [point, ...[0.25, 0.5, 0.75].map((share) => {
      const pull = 0.16 * length * share * (1 - share);
      const [px, py] = [mix(point[0], next[0], share), mix(point[1], next[1], share)];
      const away = Math.hypot(mid[0] - px, mid[1] - py) || 1;
      return [px + ((mid[0] - px) / away) * pull, py + ((mid[1] - py) / away) * pull];
    })];
  });
  const slip = 1 - zu;
  const front = flat(560, 0, 0);
  // abgerutscht: dieselbe Fläche schmal und tiefer, sie fällt am Objektiv herunter
  const drop = slip ** 1.6 * 900;
  const shape = (points) => (slip ? points.map(([px, py]) => {
    const [dx, dy] = [px - front[0], py - front[1]];
    return [front[0] + dx * (1 - 0.55 * s2(slip)) + 40 * Math.sin(slip * 5 + dy * 0.01) * slip, py + drop + dy * 0.25 * slip + 60 * slip * Math.cos(dx * 0.012 + slip * 3)];
  }) : points);
  const ring = shape(resample(outline, 72));
  const [xs, ys] = [0, 1].map((axis) => ring.map((point) => point[axis]));
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const knot = shape([K])[0];
  if (enden) for (const [i, [angle, length]] of [[1, [64, 330]], [0, [22, 430]]]) {
    const w = seite < 0 ? 180 - angle : angle;
    zipfel(ctx, knot[0], knot[1], length * enden, w - wind * 14 * (seite < 0 ? -1 : 1), { t, wind: 0.35 + 0.5 * wind, seed: i * 1.9 + 1, breit: 96 });
  }
  form(ctx, (c) => blob(c, ring, { k: 0.5 }), TUCH.grund,
    sh(left - 10, top, mix(left, right, 0.5), mix(top, bottom, 0.5), TUCH.hell, 0.85),
    sh(mix(left, right, 0.8), bottom + 20, mix(left, right, 0.45), mix(top, bottom, 0.35), TUCH.dunkel, 0.8),
    glut > 0 && orb(...shape([front])[0], 330, '#c9f5ff', 0.55 * glut));
  ctx.save();
  ctx.beginPath();
  blob(ctx, ring, { k: 0.5 });
  ctx.clip();
  // Falten laufen vom Knoten um die Kante nach vorn
  for (const [u, deep, from, to, shine] of [[-196, 44, 0, 26, 0.9], [-118, 26, 0, 17, 0], [-62, 54, 3, 26, 1], [16, 30, 0, 26, 0], [58, 40, 9, 26, 0.8], [100, 30, 0, 20, 0.5]]) {
    const rand = (shift, sag = 0) => spline(shape([K, flat(360, (u + shift) * 0.82, 226 * knoten), flat(lip(u) + 4, u + shift, 170 * knoten), flat(lip(u) + 34, u + shift * 1.4 - 12 - sag, 20 * knoten), flat(lip(u) + 6, u + shift * 1.1 - 4 - sag, -215 * knoten)]), 26);
    const [upper, body, light] = [rand(0), rand(-deep, 8), rand(14, -4)];
    const swell = (i) => Math.sin(clamp((i - from) / (to - from || 1)) ** 0.8 * Math.PI) ** 0.7 * (to === 26 && i > 20 ? 1 : 1);
    const lower = body.map(([px, py], i) => { const w = i < from || i > to ? 0 : to === 26 && i > 14 ? 1 : swell(i); return [mix(upper[i][0], px, w), mix(upper[i][1], py, w)]; });
    const cut = (line) => line.slice(from, to + 1);
    const middle = Math.min(to - 2, 17);
    form(ctx, [...cut(upper), ...cut(lower).toReversed()], TUCH.dunkel, sh(...body[middle], ...upper[middle], TUCH.grund, 0.8), sh(...upper[from + 1], ...upper[Math.min(to, 12)], TUCH.tief, 0.5));
    if (shine) {
      const thin = light.map(([px, py], i) => { const w = shine * Math.sin(clamp((i - from - 2) / (to - from - 3)) * Math.PI); return [mix(upper[i][0], px, w), mix(upper[i][1], py, w)]; });
      form(ctx, [...cut(thin), ...cut(upper).toReversed()], rgba(TUCH.licht, 0.8));
    }
  }
  ctx.restore();
  // Knoten
  const press = 1 - 0.3 * slip;
  scaled(ctx, ...knot, press, (c) => {
    form(c, (q) => blob(q, [[-58, -30], [-10, -52], [44, -36], [58, 6], [34, 44], [-20, 50], [-60, 26]]), TUCH.grund, sh(-50, -50, 10, 10, TUCH.licht, 0.9), sh(50, 60, 0, 0, TUCH.dunkel, 0.9));
    form(c, (q) => blob(q, [[-20, -50], [6, -30], [12, 10], [0, 50], [-16, 46], [-8, 6], [-14, -28]]), TUCH.dunkel, sh(-20, 0, 14, 0, TUCH.tief, 0.7));
  });
}

/**
 * Die Überwachungskamera. x, y = Mitte des Gehäuses, size = Länge in px (120 = Vogel, 1800 = Schiff).
 * Blick:   yaw = wohin das Objektiv schaut, Grad: 0 zu uns, −90 nach links, 90 nach rechts, 180 von uns weg · pitch = neigt sich nach unten · von = wir stehen so viele Grad unter ihr (negativ: darüber) ·
 *          roll = im Bild gedreht · linse = 2 starke Verkürzung … 6 fast keine
 *          Thumbnail (schräg von unten): { yaw: −58, pitch: 14, von: 24 } · von der Seite: { yaw: −90, pitch: 8, von: 4 } · von vorn: { yaw: −8, pitch: 10, von: 12 }
 * tuch:    1 fest um das Objektiv, 0 weg, dazwischen rutscht es nach unten ab · knoten: ±1 = Seite des Knotens · enden 0..1.5 = Länge der Enden · wind 0..1
 * auge:    Cyan-Licht im Objektiv 0..1 · glut: Licht, das durch das Tuch scheint 0..1 (Vorgabe .25 × auge)
 * halter:  null | { art: 'arm' | 'mast' | 'decke', nach: [dx, dy] } = Fuß des Arms, in Einheiten (1000 = size) ab der Mitte. 'mast' setzt ihn an einen Mast, der nach unten aus dem Bild läuft, 'arm' an einen Wandkasten
 * Licht:   warm 0..1 = warmes Licht von unten (Blase, Laterne) · kuehl 0..1 = Lichtkante oben · ton = KAMERA_TON oder eigene Farben · silhouette = eine Farbe
 * Weich im Hintergrund oder sehr viele: in art() oder soft() malen.
 */
export function kamera(ctx, x, y, size, options = {}) {
  const { t = 0, tuch: zu = 0, knoten = 1, enden = 1, wind = 0.5, auge = 0, glut = 0.25 * auge, halter = null, warm = 0, kuehl = 1, ton = KAMERA_TON, silhouette = null, yaw = -58 } = options;
  scaled(ctx, x, y, size / 1000, (c) => {
    const B = blick(0, 0, 1000, options);
    const flat = (a, u, s) => B.local(a, u, s).slice(0, 2);
    const light = (...steps) => (silhouette ? [] : steps);
    const colour = (name) => silhouette ?? ton[name];
    const lip = (u) => mix(482, 600, clamp((u + 70) / 290));
    const roof = { front: ROOF.map(([s, u]) => flat(lip(u), u, s)), back: ROOF.map(([s, u]) => flat(-420, u * 0.96, s * 0.95)) };
    const body = { front: BODY.map(([s, u]) => flat(405, u, s)), back: BODY.map(([s, u]) => flat(-500, u * 0.94, s * 0.94)) };
    /** Flächen eines Rohrs, die uns ihre Außenseite zeigen (out = 1) oder ihre Innenseite: zusammenhängende Stücke */
    const runs = ({ front, back }, closed, out) => {
      const found = [];
      let run = null;
      const count = front.length - (closed ? 0 : 1);
      for (let i = 0; i < count; i++) {
        const j = (i + 1) % front.length;
        const [p, q, r] = [front[i], front[j], back[i]];
        const seen = (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]) < 0 ? 1 : -1;
        if (seen === out) (run ??= [i]).push(j);
        else if (run) { found.push(run); run = null; }
      }
      if (run) found.push(run);
      if (closed && found.length > 1 && found[0][0] === 0 && found.at(-1).at(-1) === 0) found[0] = [...found.pop(), ...found[0].slice(1)];
      return found;
    };
    const sheet = ({ front, back }, run) => [...run.map((i) => front[i]), ...run.toReversed().map((i) => back[i])];
    const facing = body.front.reduce((sum, [px, py], i) => { const [qx, qy] = body.front[(i + 1) % body.front.length]; return sum + px * qy - qx * py; }, 0) < -4000;

    // ── Halter ──
    if (halter) {
      const [fx, fy] = halter.nach ?? [620, 560];
      const [gx, gy] = flat(-140, -150, 0);
      if (halter.art === 'mast') {
        const long = 6000;
        form(c, box(fx - 62, fy - 60, 124, long), colour('dunkel'), ...light(sh(fx - 66, 0, fx + 10, 0, ton.grund, 0.9), sh(fx + 70, 0, fx + 20, 0, ton.innen, 0.8), warm && sh(fx - 64, 0, fx - 64 + 50 * warm, 0, ton.warm, 0.9)));
        form(c, (q) => q.roundRect(fx - 92, fy - 130, 184, 230, 26), colour('grund'), ...light(sh(fx - 96, 0, fx + 20, 0, ton.hell, 0.7), sh(fx + 100, 0, fx, 0, ton.innen, 0.7)));
        for (const dy of [330, 1300]) form(c, box(fx - 74, fy + dy, 148, 34), colour('grund'), ...light(sh(fx - 80, 0, fx + 40, 0, ton.hell, 0.6)));
      } else if (halter.art === 'arm') {
        form(c, (q) => q.roundRect(fx - 40, fy - 190, 240, 380, 20), colour('dunkel'), ...light(sh(fx - 50, 0, fx + 120, 0, ton.grund, 0.95), sh(0, fy + 200, 0, fy, ton.innen, 0.7)));
        for (const dy of [-150, 150]) form(c, (q) => q.arc(fx + 160, fy + dy, 13, 0, 7), colour('innen'));
      }
      const arm = [[gx, gy], [mix(gx, fx, 0.35), mix(gy, fy, 0.34) + 14], [fx, fy]];
      const outline = limb3(arm, [46, 52, 74]);
      const [nx, ny] = [-(fy - gy), fx - gx].map((v) => v / Math.hypot(fx - gx, fy - gy));
      const [mx, my] = arm[1];
      form(c, outline, colour('grund'), ...light(sh(mx - nx * 64, my - ny * 64, mx + nx * 6, my + ny * 6, ton.hell, 0.8), sh(mx + nx * 70, my + ny * 70, mx - nx * 6, my - ny * 6, ton.dunkel, 0.95), sh(gx, gy, mix(gx, fx, 0.3), mix(gy, fy, 0.3), ton.innen, 0.85), warm && sh(mx + nx * 60, my + ny * 60, mx + nx * (60 - 50 * warm), my + ny * (60 - 50 * warm), ton.warm, 0.95)));
      form(c, (q) => q.arc(fx, fy, 84, 0, 7), colour('grund'), ...light(sh(fx - 80, fy - 80, fx + 10, fy + 10, ton.hell, 0.9), sh(fx + 80, fy + 90, fx, fy, ton.innen, 0.8)));
      if (!silhouette) form(c, (q) => q.arc(fx, fy, 46, 0, 7), ton.dunkel, sh(fx + 46, fy + 46, fx - 20, fy - 20, ton.grund, 0.8));
      form(c, limb3([[gx + 4, gy - 60], [gx, gy + 20]], [96, 64]), colour('dunkel'), ...light(sh(gx - 100, gy, gx + 10, gy, ton.grund, 0.9), sh(gx + 90, gy, gx + 10, gy, ton.innen, 0.7)));
    }

    // ── Innenseite des Dachs ──
    for (const run of runs(roof, false, -1)) {
      const outline = sheet(roof, run);
      const [p, q] = [roof.front[run[0]], roof.back[run[0]]];
      form(c, outline, colour('innen'), ...light(sh(...p, mix(p[0], q[0], 0.4), mix(p[1], q[1], 0.4), ton.dunkel, 0.9), warm && sh(...p, mix(p[0], q[0], 0.25), mix(p[1], q[1], 0.25), ton.warm, 0.35 * warm)));
    }

    // ── Gehäuse ──
    const warmRand = (lx, ly, hx, hy) => { const l = Math.hypot(hx - lx, hy - ly) || 1; const [dx, dy] = [(hx - lx) / l, (hy - ly) / l]; return sh(lx - dx * 70, ly - dy * 70, lx + dx * (20 + 90 * warm), ly + dy * (20 + 90 * warm), ton.warm, 0.85); };
    for (const run of runs(body, true, 1)) {
      const outline = sheet(body, run);
      const middle = run[Math.floor(run.length / 2)];
      const high = run.reduce((best, i) => (body.front[i][1] < body.front[best][1] ? i : best), run[0]);
      const low = run.reduce((best, i) => (body.front[i][1] > body.front[best][1] ? i : best), run[0]);
      const [hx, hy] = body.front[high];
      const [lx, ly] = body.front[low];
      form(c, outline, colour('grund'), ...light(
        sh(hx, hy, mix(hx, lx, 0.6), mix(hy, ly, 0.6), ton.dunkel, 0.95), // Schatten des Dachs
        sh(lx, ly + 20, mix(lx, hx, 0.34), mix(ly, hy, 0.34), ton.dunkel, 0.7),
        sh(...body.back[middle], ...[0, 1].map((k) => mix(body.back[middle][k], body.front[middle][k], 0.55)), ton.dunkel, 0.8),
        warm && warmRand(lx, ly, hx, hy)));
      if (!silhouette) { // Naht und Schrauben machen aus dem Spielzeug ein Schiff
        for (const a of [150, -250]) {
          const line = run.map((i) => flat(a, BODY[i][1] * 0.985, BODY[i][0] * 0.985));
          strich(c, line, ton.dunkel, 7);
          strich(c, line.map(([px, py]) => [px + 5, py + 3]), rgba(ton.hell, 0.5), 3);
        }
        if (size > 260) for (const i of run.filter((_, k) => k % 4 === 2)) for (const a of [205, 95, -195, -305]) {
          const [px, py] = flat(a, BODY[i][1] * 0.97, BODY[i][0] * 0.97);
          form(c, (q) => q.arc(px, py, 9, 0, 7), ton.dunkel, sh(px - 8, py - 8, px + 4, py + 4, ton.hell, 0.8));
        }
      }
    }


    // ── Objektiv ──
    if (facing) {
      const disc = (a, r, u = -40, count = 44) => circlePts(0, 0, r, count).map(([s, v]) => flat(a, u + v, s));
      const [ox, oy] = flat(420, -40, 0);
      form(c, body.front, colour('dunkel'), ...light(sh(...body.front[14], ox, oy, ton.grund, 0.8), warm && sh(...body.front[4], ox, oy, ton.warm, 0.5 * warm)));
      form(c, disc(425, 146), colour('innen'), ...light(sh(ox - 140, oy - 120, ox, oy, ton.hell, 0.55)));
      form(c, disc(430, 122), silhouette ?? '#050a26');
      if (!silhouette) {
        const on = clamp(auge);
        form(c, disc(434, 108), mixHex('#0b1c4d', '#0f7f9f', on), orb(ox - 40, oy - 44, 120, mixHex('#2f58b4', '#8fe6ff', on), 0.85));
        form(c, disc(438, 74), mixHex('#0a1540', '#8fe6ff', on), orb(ox, oy, 100, mixHex('#16307f', '#ecfcff', on), 0.4 + 0.6 * on));
        form(c, disc(442, 30 + 6 * Math.sin(t * 0.9)), mixHex('#04081f', '#07364d', on));
        form(c, disc(446, 15, 8).map(([px, py]) => [px - 40, py - 12]), rgba('#ffffff', 0.75));
        if (on > 0) halo(c, ox, oy, 460 * (0.94 + 0.06 * Math.sin(t * 1.3)), P.c1, 0.85 * on);
      }
    }

    // ── Außenseite des Dachs ──
    for (const run of runs(roof, false, 1)) {
      const outline = sheet(roof, run);
      const [first, last] = [run[0], run.at(-1)];
      const high = run.reduce((best, i) => (roof.front[i][1] < roof.front[best][1] ? i : best), run[0]);
      const low = roof.front[first][1] > roof.front[last][1] ? first : last;
      const [hx, hy] = roof.front[high];
      const [lx, ly] = roof.front[low];
      const [bx, by] = roof.back[high];
      form(c, outline, colour('grund'), ...light(
        sh(hx, hy - 6, mix(hx, lx, 0.75), mix(hy, ly, 0.75), ton.hell, 0.95),
        sh(lx, ly + 10, mix(lx, hx, 0.4), mix(ly, hy, 0.4), ton.dunkel, 0.7),
        sh(...roof.back[low], mix(roof.back[low][0], lx, 0.45), mix(roof.back[low][1], ly, 0.45), ton.dunkel, 0.75),
        kuehl && sh(hx, hy - 4, mix(hx, bx, 0.36), mix(hy, by, 0.36), ton.licht, 0.6 * kuehl)));
      if (!silhouette) {
        const edge = [6, 13].filter((i) => run.includes(i) && run.includes(i + 1));
        for (const i of edge) { // Lichtstreifen auf der Kante
          const stripe = [roof.front[i], roof.front[i + 1], roof.back[i + 1], roof.back[i]];
          form(c, stripe, rgba(ton.licht, 0.45 * kuehl));
        }
        if (size > 260) for (const u of [-30, 62]) for (const a of [430, 40, -350]) for (const s of [-205, 205]) {
          const i = ROOF.findIndex(([rs]) => rs === s);
          if (!run.includes(s < 0 ? 0 : ROOF.length - 1) || i < 0) continue;
          const [px, py] = flat(a, u, s);
          form(c, (q) => q.arc(px, py, 10, 0, 7), ton.dunkel, sh(px - 9, py - 9, px + 4, py + 4, ton.licht, 0.8));
        }
      }
    }
    if (!facing) { // Rückwand: das Dach ist hinten zu, der Kasten schaut ein Stück heraus
      const top = roof.back[10];
      const foot = roof.back[0];
      form(c, roof.back, colour('grund'), ...light(sh(...top, mix(top[0], foot[0], 0.7), mix(top[1], foot[1], 0.7), ton.hell, 0.7), sh(...foot, mix(foot[0], top[0], 0.6), mix(foot[1], top[1], 0.6), ton.dunkel, 0.9)));
      const root = BODY.map(([s, u]) => flat(-420, u * 0.94, s * 0.94));
      form(c, huelle([...root, ...body.back]), colour('dunkel'));
      form(c, body.back, colour('grund'), ...light(sh(...body.back[12], ...body.back[0], ton.dunkel, 1), sh(...body.back[4], ...body.back[18], ton.hell, 0.35)));
      if (!silhouette && Math.abs(Math.sin(yaw * RAD)) < 0.93) for (const [s, u] of [[-90, 40], [90, 40], [-90, -120], [90, -120]]) { const [px, py] = flat(-502, u, s); form(c, (q) => q.arc(px, py, 11, 0, 7), ton.innen, sh(px - 9, py - 9, px + 4, py + 4, ton.hell, 0.8)); }
    }
    if (facing && !silhouette) { // Kante der Öffnung
      const inner = ROOF.map(([s, u]) => flat(lip(u) + 2, u * 0.94 + (u < 0 ? -3 : -3), s * 0.94));
      form(c, [...roof.front, ...inner.toReversed()], ton.hell, sh(...roof.front[10], ...roof.front[0], ton.licht, 0.9), warm && sh(...roof.front[0], ...roof.front[5], ton.warm, 0.6 * warm));
    }
    if (zu > 0.02 && !silhouette) umwickeln(c, B, { zu, knoten, t, wind, glut, enden, seite: knoten * (Math.cos(yaw * RAD) >= 0 || Math.abs(yaw) < 91 ? 1 : 1) });
  });
}
/** Linie durch Punkte, w breit, mit runden Enden */
export function strich(ctx, points, colour, w) {
  ctx.save();
  Object.assign(ctx, { strokeStyle: colour, lineWidth: w, lineCap: 'round', lineJoin: 'round' });
  ctx.beginPath();
  points.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
  ctx.stroke();
  ctx.restore();
}
/** Glied ohne Einzelprüfung der Innenseite: schneller als limb(), für fast gerade Stangen */
function limb3(points, radii) {
  const line = points.length > 2 ? spline(points, 14) : points;
  const radius = (i) => { const p = (i / (line.length - 1)) * (radii.length - 1); const k = Math.min(radii.length - 2, Math.floor(p)); return mix(radii[k], radii[k + 1], p - k); };
  const normal = (i) => { const [a, b] = [line[Math.max(0, i - 1)], line[Math.min(line.length - 1, i + 1)]]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
  const edge = (side) => line.map(([px, py], i) => { const [nx, ny] = normal(i); return [px + side * nx * radius(i), py + side * ny * radius(i)]; });
  return [...edge(1), ...edge(-1).toReversed()];
}

/**
 * Lichtkegel vom Auge (oder einer Lampe) zu einer Fläche: von [x, y] mit Radius r0 zu zwei Punkten a und b. Cyan für die Kamera, gleitet ohne Schwung.
 * kraft 0..1, farbe, weit = wie weit vom Ursprung er im Korn verschwindet (0..1.4)
 */
export function lichtkegel(ctx, [x, y], r0, a, b, { kraft = 0.6, farbe = P.c1, weit = 1.1 } = {}) {
  if (kraft <= 0) return;
  const [mx, my] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const l = Math.hypot(mx - x, my - y) || 1;
  const [nx, ny] = [(-(my - y) / l) * r0, ((mx - x) / l) * r0];
  const side = (a[0] - x) * nx + (a[1] - y) * ny > 0 ? 1 : -1;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  form(ctx, [[x + side * nx, y + side * ny], a, b, [x - side * nx, y - side * ny]], rgba(farbe, 0.1 * kraft), sh(x, y, mix(x, mx, weit), mix(y, my, weit), farbe, 0.42 * kraft, 1.2));
  ctx.restore();
}

// ══ Das goldene Tuch ══════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
/** Falten als weiche Wellen im Stoff: Höhe −1..1 an der Stelle (u, v) */
const welle = (u, v, t, seed) => Math.sin(u * 7.2 + v * 2.1 + seed - t * 1.1) * 0.6 + Math.sin(u * 13.7 - v * 3.3 + seed * 2.3 + t * 0.7) * 0.4;

/**
 * Das Tuch in seinen Zuständen. Farbe immer Gold.
 *   tuch(ctx, 'ausgebreitet', { x, y, b, h, winkel, falten, t, wind })     Mitte, Breite, Höhe: frei wehendes Rechteck, z. B. für Stiche oder den Saum in 5.32. winkel in Grad
 *   tuch(ctx, 'haengend', { von: [x, y], bis: [x, y], h, t, wind })        an zwei Ecken aufgehängt, hängt dazwischen durch, h = wie tief es fällt
 *   tuch(ctx, 'schnur', { von, bis, dick, durch, t })                      zur Schnur gedreht und gespannt. durch = Durchhang in px (0 = straff, 3.18), Enden mit Knoten
 *   tuch(ctx, 'knoten', { x, y, gross, winkel, t, wind, enden })           nur der Knoten mit zwei wehenden Enden, gross = Breite des Knotens
 *   tuch(ctx, 'flaeche', { x, y, winkel, t })                              füllt das ganze Bild (1920 × 1080), Falten laufen in `winkel` durch die Mitte
 */
export function tuch(ctx, art_, { x = 960, y = 540, b = 800, h = 420, winkel = 0, falten = 1, t = 0, wind = 0.5, von = [400, 300], bis = [1500, 300], dick = 34, durch = 0, gross = 90, enden = 1, seed = 0 } = {}) {
  if (art_ === 'knoten') {
    for (const [i, turn, length] of [[1, 62, 3.2], [0, 18, 4.3]]) zipfel(ctx, x, y, gross * length * enden, winkel + turn - wind * 12, { t, wind: 0.3 + 0.5 * wind, seed: seed + i * 1.9, breit: gross * 0.86 });
    knotenBall(ctx, x, y, gross);
    return;
  }
  if (art_ === 'schnur') {
    const line = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [mix(von[0], bis[0], u), mix(von[1], bis[1], u) + (durch + 2 * Math.sin(t * 1.4 + u * 4)) * 4 * u * (1 - u)]; });
    const l = Math.hypot(bis[0] - von[0], bis[1] - von[1]) || 1;
    const [nx, ny] = [-(bis[1] - von[1]) / l, (bis[0] - von[0]) / l];
    const edge = (amount) => line.map(([px, py], i) => [px + nx * amount * dick * (0.5 + 0.045 * Math.sin(i * 2.1)), py + ny * amount * dick * (0.5 + 0.045 * Math.sin(i * 2.1))]);
    const outline = [...edge(-1), ...edge(1).toReversed()];
    form(ctx, outline, TUCH.grund, sh(...edge(-1)[20], ...line[20], TUCH.licht, 0.8), sh(...edge(1)[20], ...edge(-0.2)[20], TUCH.dunkel, 0.9));
    ctx.save();
    ctx.beginPath();
    outline.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
    ctx.clip();
    const turns = Math.max(4, Math.round(l / (dick * 1.5)));
    for (let i = 0; i < turns; i++) { // die Drehung des Stoffs
      const p = line[Math.min(40, Math.round((i / turns) * 40))];
      const [dx, dy] = [(bis[0] - von[0]) / l, (bis[1] - von[1]) / l];
      strich(ctx, [[p[0] - nx * dick * 0.6 - dx * dick * 0.35, p[1] - ny * dick * 0.6 - dy * dick * 0.35], [p[0] + dx * dick * 0.05, p[1] + dy * dick * 0.05], [p[0] + nx * dick * 0.6 + dx * dick * 0.4, p[1] + ny * dick * 0.6 + dy * dick * 0.4]], TUCH.tief, dick * 0.09);
    }
    ctx.restore();
    return;
  }
  if (art_ === 'haengend') {
    const count = 30;
    const upper = Array.from({ length: count + 1 }, (_, i) => { const u = i / count; return [mix(von[0], bis[0], u), mix(von[1], bis[1], u) + 0.34 * h * 4 * u * (1 - u) * 0.62 + 2 * Math.sin(t + u * 5)]; });
    const lower = upper.map(([px, py], i) => { const u = i / count; return [mix(px, (von[0] + bis[0]) / 2, 0.07) + 16 * wind * Math.sin(t * 1.3 + u * 4), py + h * (0.9 + 0.1 * Math.sin(u * Math.PI)) + 0.025 * h * Math.sin(u * 16 + t * 0.8)]; });
    stoff(ctx, upper, lower, { t, falten, seed });
    return;
  }
  const [cos, sin] = [Math.cos(winkel * RAD), Math.sin(winkel * RAD)];
  const [bw, bh] = art_ === 'flaeche' ? [2900, 2300] : [b, h];
  const place = (u, v) => {
    const lift = welle(u, v, t, seed) * (art_ === 'flaeche' ? 0 : 0.045 * bh * (0.5 + wind));
    const [px, py] = [(u - 0.5) * bw, (v - 0.5) * bh + lift];
    return [x + px * cos - py * sin, y + px * sin + py * cos];
  };
  const count = art_ === 'flaeche' ? 24 : 40;
  const upper = Array.from({ length: count + 1 }, (_, i) => place(i / count, 0));
  const lower = Array.from({ length: count + 1 }, (_, i) => place(i / count, 1));
  if (art_ === 'flaeche') stoffFlaeche(ctx, x, y, winkel, t);
  else stoff(ctx, upper, lower, { t, falten, seed });
}
function knotenBall(ctx, x, y, gross) {
  scaled(ctx, x, y, gross / 116, (c) => {
    form(c, (q) => blob(q, [[-58, -30], [-10, -52], [44, -36], [58, 6], [34, 44], [-20, 50], [-60, 26]]), TUCH.grund, sh(-50, -50, 10, 10, TUCH.licht, 0.9), sh(50, 60, 0, 0, TUCH.dunkel, 0.9));
    form(c, (q) => blob(q, [[-20, -50], [6, -30], [12, 10], [0, 50], [-16, 46], [-8, 6], [-14, -28]]), TUCH.dunkel, sh(-20, 0, 14, 0, TUCH.tief, 0.7));
  });
}
/** Stoff zwischen einer oberen und einer unteren Kante, Falten laufen von oben nach unten */
function stoff(ctx, upper, lower, { t, falten, seed }) {
  const n = upper.length - 1;
  const point = (u, v) => { const p = clamp(u) * n; const i = Math.min(n - 1, Math.floor(p)); const [a, b] = [upper, lower].map((edge) => [0, 1].map((k) => mix(edge[i][k], edge[i + 1][k], p - i))); return [mix(a[0], b[0], v), mix(a[1], b[1], v)]; };
  const [a, b, c, d] = [point(0, 0), point(1, 1), point(0.5, 0), point(0.5, 1)];
  form(ctx, [...upper, ...lower.toReversed()], TUCH.grund, sh(...a, ...point(0.55, 0.6), TUCH.hell, 0.9), sh(...b, ...point(0.5, 0.45), TUCH.dunkel, 0.75), sh(...d, ...[0, 1].map((k) => mix(d[k], c[k], 0.3)), TUCH.dunkel, 0.45));
  if (!falten) return;
  ctx.save();
  ctx.beginPath();
  [...upper, ...lower.toReversed()].forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
  ctx.clip();
  const random = prng(91 + seed * 17);
  for (let i = 0; i < 6; i++) {
    const [at0, wide, from, to] = [(i + 0.3 + 0.5 * random()) / 6, (0.03 + 0.035 * random()) * falten, 0.25 * random() * (i % 2), 1 - 0.4 * random() * (i % 3 === 1 ? 1 : 0)];
    const line = (shift) => Array.from({ length: 11 }, (_, k) => { const v = mix(from - 0.02, to + 0.02, k / 10); const swell = Math.sin((k / 10) * Math.PI) ** 0.6; return point(at0 + 0.018 * Math.sin(v * 5 + t * 0.8 + i * 1.7 + seed) + shift * (0.15 + 0.85 * swell), v); });
    const [left, right, shine] = [line(0), line(wide), line(-wide * 0.3)];
    form(ctx, [...left, ...right.toReversed()], TUCH.dunkel, sh(...right[5], ...left[5], TUCH.grund, 0.85));
    if (i % 2 === 0) form(ctx, [...shine, ...left.toReversed()], rgba(TUCH.licht, 0.7));
  }
  ctx.restore();
}
/** Bildfüllend, um (x, y) gedreht */
function stoffFlaeche(ctx, x, y, winkel, t) {
  scaled(ctx, x, y, 1, (c) => {
    form(c, box(-1500, -1500, 3000, 3000), TUCH.grund, sh(0, -900, 0, 60, TUCH.hell, 0.85), sh(0, 900, 0, 40, TUCH.dunkel, 0.7));
    for (const [i, [v, deep, sag]] of [[-560, 90, 60], [-395, 44, -40], [-225, 120, 50], [-60, 56, -30], [80, 130, 44], [270, 60, -50], [400, 110, 36], [600, 80, 20]].entries()) {
      const line = (shift, soft_) => Array.from({ length: 25 }, (_, k) => { const px = -1300 + k * 108; return [px, v + shift * (0.55 + 0.45 * Math.sin(px * 0.0021 + i * 2.2)) + sag * Math.sin(px * 0.0017 + i * 1.3 + t * 0.5) + soft_ * Math.sin(px * 0.004 + i + t * 0.8)]; });
      const [upper, lower, shine] = [line(0, 8), line(deep, 8), line(-deep * 0.16, 8)];
      form(c, [...upper, ...lower.toReversed()], TUCH.dunkel, sh(0, v + deep + 20, 0, v - 10, TUCH.grund, 0.9));
      form(c, [...shine, ...upper.toReversed()], rgba(TUCH.licht, 0.75));
    }
  }, winkel * RAD);
}
/**
 * Übergang mit dem Tuch, quer von links oben nach rechts unten. u 0 = nichts, 1 = das Tuch füllt das ganze Bild, 1..2 = es zieht nach rechts unten weiter und gibt das Bild frei.
 * NAHT Hook → 1: H.18 endet mit u = 1, 1.01 beginnt mit u = 1 bei demselben t und lässt u auf 2 laufen. Alles darunter vorher selbst zeichnen.
 */
export function tuchBlende(ctx, u, t = 0) {
  if (u <= 0 || u >= 2) return;
  const winkel = 32;
  const flat = Array.from({ length: 33 }, (_, i) => i / 32);
  const edge = (where) => flat.map((v) => { // eine Kante quer zur Bewegung, sie weht
    const [along, across] = [mix(-1500, 1500, where) + 90 * Math.sin(v * 9 + t * 3 + where * 5) + 130 * Math.sin(v * 3.1 + 1), mix(-1250, 1250, v)];
    const [cos, sin] = [Math.cos(winkel * RAD), Math.sin(winkel * RAD)];
    return [960 + along * cos - across * sin, 540 + along * sin + across * cos];
  });
  const front = edge(u <= 1 ? mix(-0.02, 1.1, u) : 1.1);
  const back = edge(u <= 1 ? -0.1 : mix(-0.1, 1.02, u - 1));
  const outline = [...front, ...back.toReversed()];
  ctx.save();
  ctx.beginPath();
  outline.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
  ctx.clip();
  stoffFlaeche(ctx, 960, 540, winkel, t);
  ctx.restore();
  for (const [line, side, on] of [[front, -1, u < 1], [back, 1, u > 1]]) if (on) { // umgeschlagener Saum
    const inner = line.map(([px, py], i) => [px + side * (34 + 14 * Math.sin(i * 0.7)) * Math.cos(winkel * RAD), py + side * (34 + 14 * Math.sin(i * 0.7)) * Math.sin(winkel * RAD)]);
    form(ctx, [...line, ...inner.toReversed()], TUCH.dunkel, sh(...line[16], ...inner[16], TUCH.licht, 0.8));
  }
}

const STICH_DICHTE = [0.5, 1, 2];
/** Die vier Stiche der Regel, in der Reihenfolge der Stimme */
export const REGEL = ['WATCHED', 'TRACKED', 'SCORED', 'LISTENED TO'];
/**
 * Genähte Schrift auf Stoff: x, y = Anfang der Grundlinie, size = Schriftgröße. u 0..1 = wie weit genäht ist (von links, der Faden läuft mit), faden = Farbe.
 * align 'left' | 'center'. nadel: true zeigt die Nadel an der Nahtstelle. winkel in Grad. Gibt [x, y] der Nadel zurück.
 * Alle vier: REGEL.forEach((wort, i) => stiche(ctx, wort, 500, 300 + i * 150, 130, { u: … }))
 */
export function stiche(ctx, text, x, y, size, { u = 1, faden = '#2b1d4a', align = 'left', nadel = false, winkel = 0, t = 0, a = 1 } = {}) {
  const style = { size: 200, font: 'sans', weight: 800, sp: 14 };
  const w = widthOf(ctx, text, style);
  const k = size / 200;
  const left = align === 'center' ? -w / 2 : 0;
  const density = STICH_DICHTE.find((step) => step >= k * unit()) ?? 2;
  const picture = art(`f131 stich ${text} ${faden} ${density}`, w + 80, 290, (c) => {
    // ein Schatten im Stoff, dann Satinstiche: schräge Fäden nebeneinander
    type(c, text, 44, 214, { ...style, color: rgba(TUCH.tief, 0.55) });
    const [page, pc] = canvas(Math.ceil((w + 80) * density), Math.ceil(290 * density));
    pc.scale(density, density);
    type(pc, text, 40, 208, { ...style, color: faden });
    pc.globalCompositeOperation = 'source-atop';
    pc.lineWidth = 3;
    for (let i = 0; i * 9 < w + 380; i++) {
      pc.strokeStyle = i % 2 ? rgba(mixHex(faden, '#ffffff', 0.28), 0.9) : rgba(mixHex(faden, '#000000', 0.35), 0.7);
      pc.beginPath();
      pc.moveTo(i * 9, 40);
      pc.lineTo(i * 9 - 150, 250);
      pc.stroke();
    }
    c.save();
    c.drawImage(page, 0, 0, w + 80, 290);
    c.restore();
    // Laufstich darunter
    for (let i = 0; i * 34 < w; i++) form(c, (q) => q.roundRect(42 + i * 34, 252, 20, 8, 4), faden);
  }, density);
  const edge = left + mix(0, w, clamp(u));
  let tip = [0, 0];
  scaled(ctx, x, y, k, (c) => {
    c.globalAlpha *= a;
    c.save();
    c.beginPath();
    c.rect(left - 40, -230, edge - left + (u >= 1 ? 80 : 40), 330);
    c.clip();
    c.drawImage(picture, left - 40, -208, w + 80, 290);
    c.restore();
    const bounce = Math.sin(t * 17);
    tip = [edge, -70 - 60 * Math.abs(bounce)];
    if (nadel && u > 0 && u < 1) {
      strich(c, spline([[edge - 8, -10], [edge + 90, 60], [edge + 150, -80], [edge + 92, -190]], 20), faden, 7);
      form(c, [[edge, tip[1] + 60], [edge + 78, tip[1] - 108], [edge + 96, tip[1] - 100], [edge + 5, tip[1] + 64]], '#cdd8ee', sh(edge + 90, tip[1] - 100, edge + 20, tip[1], '#ffffff', 0.9));
    }
  }, winkel * RAD);
  return [x + (tip[0] * Math.cos(winkel * RAD) - tip[1] * Math.sin(winkel * RAD)) * k, y + (tip[0] * Math.sin(winkel * RAD) + tip[1] * Math.cos(winkel * RAD)) * k];
}

// ══ Sprechblase ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
/**
 * Die warme Sprechblase, sie ist Licht und Nachricht zugleich. x, y = Mitte des Körpers, w = Breite in px (40 = winzig … 2600 = bildfüllend).
 * text: Zeilen mit \n, Vorgabe „Text me when\nyou get home.“ · leer: true = ohne Text · zeichen = nur so viele Zeichen (getippt oder gelöscht), zeiger: true = Strich dahinter
 * worte 0..1 je Wort: [1, 1, .4, 0 …] lässt den Text im Takt der Stimme aufsteigen · tippt 0..1 = drei Punkte statt Text (t bewegt sie)
 * auf 0..1 = geht auf (aus der Spitze heraus) · licht 0..1.5 = Schein ringsum · spitze: 'links' | 'rechts' | 'unten' | null · hoch = Höhe/Breite (Vorgabe aus der Zeilenzahl) · size = Schriftgröße in Teilen der Breite
 * ton: 'warm' (die Nachricht) | 'matt' (kein Licht, 4.18) | 'papier'
 */
export function blase(ctx, x, y, w, { text = 'Text me when\nyou get home.', leer = false, zeichen = null, zeiger = false, worte = null, tippt = 0, auf = 1, licht = 1, spitze = 'links', hoch = null, size = null, ton = 'warm', t = 0 } = {}) {
  if (auf <= 0.01) return;
  const [base, light, dark, ink] = { warm: ['#ffc35a', '#fff0b8', '#e08a34', '#43200f'], matt: ['#4b4a7a', '#7674ac', '#2a2a55', '#d9d4ec'], papier: ['#efe6cf', '#fffaf0', '#c4b594', '#2b2140'] }[ton];
  const lines = text.split('\n');
  const high = hoch ?? (0.14 + 0.17 * Math.max(1, lines.length));
  const grow = auf >= 1 ? 1 : auf;
  const tail = { links: [-380, 1], rechts: [380, 1], unten: [0, 1] }[spitze] ?? [0, 0];
  const [H1, R] = [high * 1000, Math.min(150, high * 430)];
  const foot = spitze ? [tail[0] - 40 * Math.sign(tail[0]), H1 / 2 + 92] : [0, 0]; // von hier geht sie auf
  scaled(ctx, x + (foot[0] * w * (1 - grow)) / 1000, y + (foot[1] * w * (1 - grow)) / 1000, (w * grow) / 1000, (c) => {
    if (licht > 0 && ton !== 'matt') {
      halo(c, 0, 0, 1150, P.amber, 0.5 * licht * (0.97 + 0.03 * Math.sin(t * 1.7)), { flat: 0.72 });
      halo(c, 0, 0, 700, '#ffd98a', 0.45 * licht, { flat: 0.62, grain: 0 });
    }
    const outline = (q) => {
      q.roundRect(-500, -H1 / 2, 1000, H1, R);
      if (spitze) { const way = Math.sign(tail[0] || -1); q.moveTo(tail[0] + 80, H1 / 2 - 12); q.quadraticCurveTo(tail[0] + (way < 0 ? 26 : 62), H1 / 2 + 58, tail[0] + 62 * way, H1 / 2 + 98); q.quadraticCurveTo(tail[0] + (way < 0 ? -62 : -26), H1 / 2 + 58, tail[0] - 80, H1 / 2 - 12); q.closePath(); }
    };
    form(c, outline, base, sh(-420, -H1 / 2 - 10, 60, H1 * 0.34, light, 0.95), sh(420, H1 / 2 + 60, 40, -H1 * 0.1, dark, 0.6), orb(-120, -H1 * 0.1, 420, light, 0.55));
    const dots = clamp(tippt);
    if (dots > 0) for (const i of [-1, 0, 1]) {
      const hop = Math.max(0, Math.sin(t * 5.4 - i * 0.9)) ** 2;
      c.save();
      c.globalAlpha *= dots;
      form(c, (q) => q.arc(i * 130, -26 * hop, 44, 0, 7), mixHex(dark, ink, 0.45 + 0.4 * hop));
      c.restore();
    }
    if (leer || dots >= 1) return;
    const style = { font: 'sans', weight: 600, sp: -1 };
    const longest = Math.max(...lines.map((line) => widthOf(c, line, { ...style, size: 100 })));
    const px = size ? size * 1000 : Math.min(200, (860 / longest) * 100, (H1 / lines.length) * 0.62);
    const step = px * 1.2;
    const left = (-longest * px) / 200;
    let count = zeichen ?? Infinity;
    let word = 0;
    let pen = [left, 0];
    c.save();
    c.globalAlpha *= 1 - dots;
    lines.forEach((line, i) => {
      const base_ = (i - (lines.length - 1) / 2) * step + px * 0.35;
      const shown = line.slice(0, Math.max(0, Math.ceil(count)));
      count -= line.length;
      if (worte) {
        let at_ = left;
        for (const part of line.split(' ')) {
          const share = worte[word++] ?? 1;
          if (share > 0) {
            c.save();
            c.beginPath();
            c.rect(at_ - 20, base_ - px, widthOf(c, part, { ...style, size: px }) + 40, px * 1.3);
            c.clip();
            type(c, part, at_, base_ + (1 - share) * px * 1.1, { ...style, size: px, color: ink });
            c.restore();
          }
          at_ += widthOf(c, `${part} `, { ...style, size: px });
        }
      } else if (shown) {
        type(c, shown, left, base_, { ...style, size: px, color: ink });
      }
      if (shown.length || i === 0) pen = [left + (shown ? widthOf(c, shown, { ...style, size: px }) : 0) + 8, base_];
    });
    if (zeiger) form(c, box(pen[0], pen[1] - px * 0.82, px * 0.08, px * 1.04), rgba(ink, 0.5 + 0.5 * Math.cos(t * 6)));
    c.restore();
  });
}

// ══ Die drei KIs ══════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
/** Wie eine KI im Bild heißt: [groß, klein darunter oder null] */
export const kiName = (name) => ({ claude: ['CLAUDE', null], chatgpt: ['ASTRA', 'CHATGPT'], gemini: ['GEMINI', null] })[name];
/**
 * Eine der drei KIs: ki(ctx, 'claude' | 'chatgpt' | 'gemini', x, y, r, {…}). x, y = Mitte der Scheibe, r = Radius in px. Darunter r × 2 Platz lassen.
 * wach 0..1 (0 = dunkles Glas, Logo schläft) · spricht 0..1 (Ringe laufen nach außen, das Logo schlägt mit) · denkt 0..1 (Ringe laufen nach innen)
 * dreh −1..1 = Scheibe zur Seite gedreht · neig = im Bild gekippt (Radiant)
 * name: null | 'unten' | 'rechts' | 'links' · schrift = Größe des Namens in px (Vorgabe .3 r) · namen: [groß, klein] = anderer Text, in H.04 heißt die mittlere CHATGPT · an 0..1 = Name ist da
 * tuch 0..1 = das goldene Tuch unten um den Rand gebunden (ab H.16, wenn sie planen) · t
 */
export function ki(ctx, name, x, y, r, { wach = 1, spricht = 0, denkt = 0, dreh = 0, neig = 0, name: wo = null, schrift = 0.3 * r, namen = kiName(name), an = 1, tuch: zu = 0, licht = 1, t = 0 } = {}) {
  const on = s2(wach);
  const narrow = Math.max(0.16, Math.cos(dreh * 1.15));
  const thick = 70 * Math.sin(dreh * 1.15); // Dicke der Scheibe, 1000 = Radius
  if (on * licht > 0) halo(ctx, x, y, r * 2.1, P.c2, 0.6 * on * licht * (0.96 + 0.04 * Math.sin(t * 1.1)));
  scaled(ctx, x, y, r / 1000, (c) => {
    const disc = (radius, shift = 0) => (q) => q.ellipse(shift, 0, radius * narrow, radius, 0, 0, 7);
    form(c, disc(1000, -thick * 1.6), mixHex('#081a3c', '#0b5873', on), sh(-900, 0, 200, 0, mixHex('#16307f', '#37bde0', on), 0.7));
    form(c, disc(1000), mixHex('#16306f', P.c1, on), sh(700, 800, -200, -100, mixHex('#0a1a4a', P.c3, on), 0.9), sh(-700, -800, 0, 0, mixHex('#2a4a9c', P.c0, on), 0.8 * on + 0.2)); // Rand
    form(c, disc(932), '#06143a', sh(-500 * narrow, -800, 200, 500, mixHex('#12286a', '#0d5f7e', on), 0.95), sh(600 * narrow, 900, 0, 0, '#030a24', 0.8), orb(0, 0, 900, mixHex('#0c1c50', '#0f7f9f', on), 0.5 * on)); // Glas
    const ringe = Math.max(spricht, denkt);
    if (ringe > 0) for (let i = 0; i < 3; i++) {
      const u = (((t * (denkt > spricht ? -0.5 : 0.7) + i / 3) % 1) + 1) % 1;
      c.save();
      c.globalAlpha *= ringe * on * 0.75 * Math.sin(u * Math.PI);
      Object.assign(c, { strokeStyle: P.c1, lineWidth: 16 });
      c.beginPath();
      disc(mix(600, 905, u))(c);
      c.stroke();
      c.restore();
    }
    c.save(); // Spiegelung im Glas
    c.beginPath();
    disc(932)(c);
    c.clip();
    form(c, [[-800 * narrow, -500], [-150 * narrow, -960], [120 * narrow, -960], [-860 * narrow, -120]], rgba('#bfefff', 0.1 + 0.07 * on));
    c.restore();
  }, neig);
  const beat = spricht * (0.6 * Math.sin(t * 13) + 0.4 * Math.sin(t * 21 + 1));
  aiLogo(ctx, x, y - r * 0.01, r * 1.12 * (1 + 0.025 * beat), { who: name, turn: dreh * 1.05, rot: neig + 0.02 * Math.sin(t * 1.1) + 0.03 * beat, glow: 0.35 + 0.6 * spricht, on });
  if (zu > 0.01) scaled(ctx, x, y, r / 1000, (c) => { // unten um den Rand gebunden wie ein Halstuch
    const u = s2(zu);
    const lower = (radius, from, to) => bogen(0, 0, radius, from, to, 24).map(([px, py]) => [px * narrow, py]);
    const [from, to] = [mix(100, 20, u), mix(100, 172, u)];
    const band = [...lower(1070, from, to), ...lower(700, from, to).map(([px, py]) => [px * 1.02, py + 70]).toReversed()];
    const K = [820 * narrow, 640];
    if (zu > 0.6) for (const [i, w, l] of [[1, 74, 620], [0, 34, 760]]) zipfel(c, ...K, l * lin(0.6, 1, zu), w, { t, wind: 0.5, seed: i * 2 + r % 3, breit: 190 });
    form(c, (q) => blob(q, band, { k: 0.4 }), TUCH.grund, sh(-900, 300, 100, 700, TUCH.hell, 0.85), sh(500, 1100, 200, 600, TUCH.dunkel, 0.8));
    c.save();
    c.beginPath();
    blob(c, band, { k: 0.4 });
    c.clip();
    for (const [radius, deep, shine] of [[1010, 60, 1], [900, 44, 0], [800, 60, 1]]) {
      form(c, [...lower(radius, from, to), ...lower(radius - deep, from + 12, to - 26).toReversed()], TUCH.dunkel, sh(-600, 600, 500, 700, TUCH.grund, 0.5));
      if (shine) form(c, [...lower(radius, from, to), ...lower(radius + 15, from + 14, to - 20).toReversed()], rgba(TUCH.licht, 0.75));
    }
    c.restore();
    if (zu > 0.6) { c.translate(...K); knotenBall(c, 0, 0, 230 * lin(0.55, 0.85, zu)); }
  }, neig);
  if (wo && an > 0) {
    const [big, small] = namen;
    const align = { unten: 'center', rechts: 'left', links: 'right' }[wo];
    const [nx, ny] = { unten: [x, y + r + schrift * 1.55], rechts: [x + r * narrow + schrift * 0.9, y + schrift * 0.35], links: [x - r * narrow - schrift * 0.9, y + schrift * 0.35] }[wo];
    const rise = (1 - xo(an)) * schrift;
    ctx.save();
    ctx.beginPath();
    ctx.rect(nx - 2000, ny - schrift * 1.05, 4000, schrift * 2.4);
    ctx.clip();
    type(ctx, big, nx, ny + rise * 1.2, { size: schrift, font: 'sans', weight: 700, sp: schrift * 0.2, align, color: P.cream });
    if (small) type(ctx, small, nx, ny + schrift * 0.95 + rise * 2.2, { size: Math.max(26, schrift * 0.52), font: 'sans', weight: 600, sp: schrift * 0.16, align, color: P.c1 });
    ctx.restore();
  }
}
export { AI_NAME };

// ══ Haustür mit halbrundem Oberlicht ══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const HOLZ = { grund: '#dcae78', hell: '#ffe6b8', dunkel: '#a8743f', tief: '#6a4222', rahmen: '#f0dcc0', stein: '#7d86b8', steinHell: '#c9cfe9', steinDunkel: '#3b4376' };
const HOLZ_NACHT = { grund: '#8f7a8e', hell: '#cdb6b2', dunkel: '#5a4c70', tief: '#352b52', rahmen: '#a99fc0', stein: '#39407c', steinHell: '#6670b4', steinDunkel: '#1b2154' };
const elf = (an) => (Array.isArray(an) ? an : Array(11).fill(an));
/**
 * Der Lichtfächer des Oberlichts: genau elf Strahlen. x, y = Mitte der Türschwelle, r = Länge der Strahlen in px.
 * an = 0..1 für alle oder elf einzelne Werte (7.21, 7.30) · flach = wie flach er auf dem Boden liegt (.45 = Augenhöhe, 1 = genau von oben) · von, bis = Winkel in Grad, 90 = auf uns zu ·
 * innen = Anteil, ab dem die Strahlen beginnen · farbe
 */
export function faecher(ctx, x, y, r, { an = 1, flach = 0.45, von = 12, bis = 168, innen = 0.1, farbe = P.amber, op = 'screen' } = {}) {
  const on = elf(an);
  const step = (bis - von) / 11;
  ctx.save();
  ctx.translate(x, y);
  ctx.globalCompositeOperation = op;
  const wedge = (i, inner, outer, narrow) => {
    const middle = von + (i + 0.5) * step;
    const half = (step / 2) * narrow;
    return [[-1, inner], [1, inner], [1, outer], [-1, outer]].map(([side, radius]) => { const a = (180 - middle + side * half) * RAD; return [Math.cos(a) * radius * r, Math.sin(a) * radius * r * flach]; });
  };
  on.forEach((share, i) => {
    if (share <= 0.01) return;
    const a = (180 - von - (i + 0.5) * step) * RAD;
    const [dx, dy] = [Math.cos(a) * r, Math.sin(a) * r * flach];
    form(ctx, wedge(i, innen, 1, 0.74), null, sh(dx * 0.02, dy * 0.02, dx, dy, farbe, 0.8 * share, 1.7));
    form(ctx, wedge(i, innen, 0.62, 0.5), null, sh(0, 0, dx * 0.6, dy * 0.6, P.g1, 0.55 * share, 1.4));
  });
  ctx.restore();
}
/**
 * Die Haustür des Films: schlichtes helles Holz, darüber ein halbrundes Oberlicht mit elf Scheiben. x = Mitte, y = Schwelle, h = Höhe des Türblatts in px (mit Oberlicht 1,36 h, mit Rahmen .56 h breit).
 * licht 0..1 oder elf Werte = Oberlicht · auf 0..1 = wie weit offen · von: 'aussen' (geht nach innen auf) | 'innen' (geht auf uns zu auf, dahinter ist draußen) · angel: 'links' | 'rechts'
 * raum(c) malt, was in der Öffnung zu sehen ist (Einheiten: 1000 = h, 0/0 = Mitte der Schwelle, Öffnung −220..220, 0..−1000), sonst warmer Flur (aussen) oder Nacht (innen)
 * stufen = Zahl der Stufen unter der Schwelle · faecher 0..1 = Lichtfächer auf Stufen und Boden davor · tag: true = helles Holz bei Tag oder warmem Licht, false = Nachtfarben, 0..1 = dazwischen
 * klinke: false lässt sie weg (dann klinke() selbst setzen: HAUSTUER_KLINKE = [150, −440] in Einheiten der Tür) · klein 0..1 = zweite kleine Klinke unten bei [150, −205] · druck 0..1 = Klinke gedrückt
 */
export const HAUSTUER_KLINKE = [150, -440];
export function haustuer(ctx, x, y, h, { licht = 1, auf = 0, von = 'aussen', angel = 'links', raum = null, stufen = 0, faecher: fan = 0, tag = 0.35, klinke: griff = true, klein = 0, druck = 0, t = 0 } = {}) {
  const on = elf(licht);
  const glow = on.reduce((sum, value) => sum + value, 0) / 11;
  const step = Math.round(clamp(tag) * 12) / 12;
  const C = Object.fromEntries(Object.keys(HOLZ).map((key) => [key, mixHex(HOLZ_NACHT[key], HOLZ[key], step)]));
  const side = angel === 'links' ? 1 : -1;
  scaled(ctx, x, y, h / 1000, (c) => {
    if (glow > 0) halo(c, 0, -1060, 900, P.amber, 0.5 * glow, { flat: 0.9 });
    // Stufen
    for (let i = stufen - 1; i >= 0; i--) {
      const [w, top] = [330 + 70 * i, 6 + i * 96];
      form(c, box(-w, top + 30, 2 * w, 68), C.steinDunkel, sh(-w, top + 20, w * 0.4, top + 60, C.stein, 0.8), sh(0, top + 100, 0, top + 40, '#0d1238', 0.55));
      form(c, [[-w + 24, top], [w - 24, top], [w, top + 32], [-w, top + 32]], C.stein, sh(0, top - 10, 0, top + 40, C.steinHell, 0.7));
    }
    // Rahmen
    const frame = [[-284, 6], [-284, -1062], ...bogen(0, -1062, 284, 180, 360, 28), [284, -1062], [284, 6]];
    form(c, frame, C.rahmen, sh(-290, -600, -60, -600, mixHex(C.rahmen, '#ffffff', 0.35), 0.6), sh(290, -500, 90, -600, C.dunkel, 0.7), sh(0, 10, 0, -260, C.dunkel, 0.45));
    form(c, [[-226, 6], [-226, -1010], [226, -1010], [226, 6]], '#0c1030');
    // Oberlicht: elf Scheiben
    const pane = (i, r0, r1, gap) => { const [a, b] = [(180 + (i * 180) / 11 + gap) * RAD, (180 + ((i + 1) * 180) / 11 - gap) * RAD]; return [[Math.cos(a) * r1, Math.sin(a) * r1], ...[0.33, 0.67].map((m) => [Math.cos(mix(a, b, m)) * r1, Math.sin(mix(a, b, m)) * r1]), [Math.cos(b) * r1, Math.sin(b) * r1], [Math.cos(b) * r0, Math.sin(b) * r0], [Math.cos(a) * r0, Math.sin(a) * r0]].map(([px, py]) => [px, py - 1062]); };
    form(c, [...bogen(0, -1056, 236, 180, 360, 28)], C.dunkel);
    on.forEach((share, i) => {
      const outline = pane(i, 70, 230, 1.5);
      const lit = Math.round(share * 12) / 12;
      form(c, outline, mixHex('#141c50', '#ffcf6b', lit), sh(0, -1062, outline[1][0], outline[1][1], mixHex('#0d1238', P.g0, lit), 0.9));
    });
    form(c, bogen(0, -1062, 58, 180, 360, 16), mixHex('#1c2662', P.g1, Math.round(glow * 12) / 12));
    // Öffnung
    const u = clamp(auf);
    if (u > 0) {
      c.save();
      c.beginPath();
      c.rect(-220, -1000, 440, 1006);
      c.clip();
      if (raum) raum(c);
      else if (von === 'aussen') {
        form(c, box(-220, -1000, 440, 1006), '#ffbf62', sh(side * 240, -700, side * -160, -600, '#a55a2a', 0.85), orb(side * -40, -820, 420, P.g0, 0.9));
        form(c, [[-220, 6], [220, 6], [150, -120], [-150, -120]], '#d98a3e', sh(0, 0, 0, -130, '#ffdc94', 0.8));
      } else form(c, box(-220, -1000, 440, 1006), P.night, sh(0, 0, 0, -900, P.ultra, 0.7));
      c.restore();
      if (von === 'aussen') halo(c, 0, -480, 900 * u, P.amber, 0.35 * u);
    }
    // Türblatt um die Angel gedreht
    const turn = u * 80 * RAD;
    const depth = (von === 'aussen' ? -0.24 : 0.3) * Math.sin(turn);
    const place = (px, py) => { const across = (px * side + 220) / 440; const k = 1 + depth * across; return [side * (-220 + 440 * across * Math.cos(turn) * k), -560 + (py + 560) * k]; };
    const quad = (x0, y0, x1, y1) => [place(x0, y0), place(x1, y0), place(x1, y1), place(x0, y1)];
    if (Math.cos(turn) > 0.02) {
      const [a, b] = [place(-220 * side, -900), place(220 * side, -500)];
      const lit = von === 'aussen' ? 0.5 + 0.2 * (1 - u) : 0.45;
      form(c, quad(-220, 0, 220, -1000), C.grund, sh(0, -1020, 0, -620, C.hell, lit), sh(b[0], -300, mix(b[0], a[0], 0.7), -400, C.dunkel, 0.6 + 0.3 * u), sh(0, 20, 0, -260, C.dunkel, 0.7));
      for (const px of [-132, -44, 44, 132]) form(c, quad(px - 2.5, 0, px + 2.5, -1000), C.dunkel); // Bretter
      const random = prng(7);
      for (let i = 0; i < 16; i++) { const [px, py] = [-205 + 410 * random(), -80 - 840 * random()]; form(c, quad(px, py, px + 3, py - 40 - 90 * random()), rgba(C.dunkel, 0.55)); }
      form(c, quad(-220, 0, 220, -74), C.dunkel, sh(0, -80, 0, 0, C.tief, 0.7));
      if (u > 0) { const [p, q] = [place(220 * side, 0), place(220 * side, -1000)]; form(c, [p, q, [q[0] + side * 26 * Math.sin(turn), q[1] + 6], [p[0] + side * 26 * Math.sin(turn), p[1] - 6]], C.tief); }
      const k = Math.cos(turn);
      if (griff) { const [px, py] = place(HAUSTUER_KLINKE[0] * side, HAUSTUER_KLINKE[1]); klinke(c, px, py, 128, { material: 'messing', druck, nach: side > 0 ? 'links' : 'rechts', schmal: k }); }
      if (klein > 0) { const [px, py] = place(HAUSTUER_KLINKE[0] * side, -205); klinke(c, px, py, 92 * klein, { material: 'holz', nach: side > 0 ? 'links' : 'rechts', schmal: k }); }
    }
    if (fan > 0) faecher(c, 0, 4, 1500, { an: on.map((value) => value * fan) });
  });
}

/**
 * Türklinke ganz groß oder klein. x, y = Mitte der Rosette, w = Länge des Hebels in px. nach: 'links' | 'rechts' = wohin der Hebel zeigt
 * material: 'messing' | 'holz' (die kleine Klinke, 7.37) | 'licht' (nur aus Licht, 5.27; an 0..1 = wie hell) · druck 0..1 = gedrückt (30 Grad) · schild: true = langes Schild dahinter · tuch 0..1 = das goldene Tuch darum geknotet (4.30, 5.01)
 * schmal 0..1 = in der Tür mitgedreht. Die kleine Klinke ist dieselbe Funktion mit halbem w.
 */
export function klinke(ctx, x, y, w, { material = 'messing', nach = 'links', druck = 0, an = 1, schild = false, tuch: zu = 0, schmal = 1, t = 0 } = {}) {
  const C = { messing: ['#c98f3a', '#ffeaa8', '#7a4a1c', '#4b2b14'], holz: ['#c08a55', '#ffdca6', '#7d4e29', '#50301a'], licht: ['#ffe9a6', '#fffbe2', '#f6c65a', '#e8a63c'] }[material];
  const way = nach === 'links' ? -1 : 1;
  const flat = Math.max(0.12, schmal);
  if (material === 'licht') halo(ctx, x + way * w * 0.4 * flat, y, w * 1.5, P.amber, 0.75 * an);
  ctx.save();
  if (material === 'licht') ctx.globalAlpha *= an;
  scaled(ctx, x, y, w / 1000, (c) => {
    c.scale(flat, 1);
    // Türschild mit Schlüsselloch, eckiger Griff mit abgewinkeltem Ende: auch ganz nah sofort eine Türklinke
    const [oben, hoch] = schild ? [-620, 1500] : [-330, 900];
    form(c, (q) => q.roundRect(-150, oben + 22, 330, hoch, 34), rgba(C[3], 0.55));
    form(c, (q) => q.roundRect(-165, oben, 330, hoch, 34), C[2], sh(-190, oben, 80, 40, C[0], 0.95), sh(-190, oben - 20, -20, oben + 260, C[1], 0.6));
    form(c, (q) => { q.arc(0, 330, 44, 0, 7); q.moveTo(-20, 340); q.lineTo(20, 340); q.lineTo(34, 460); q.lineTo(-34, 460); q.closePath(); }, C[3]);
    for (const y of [oben + 62, oben + hoch - 62]) form(c, (q) => q.arc(0, y, 24, 0, 7), C[0], sh(-20, y - 20, 8, y + 8, C[1], 0.9));
    c.rotate((way < 0 ? -1 : 1) * druck * 30 * RAD);
    const griff = [[-way * 40, -66], [way * 850, -58], [way * 950, -20], [way * 962, 190], [way * 868, 190], [way * 858, 62], [-way * 40, 70]];
    form(c, griff.map(([px, py]) => [px + 16, py + 34]), rgba(C[3], 0.5));
    form(c, griff, C[0], sh(0, 90, 0, 0, C[2], 0.95));
    form(c, [[-way * 40, -66], [way * 850, -58], [way * 950, -20], [way * 840, -14], [-way * 40, -20]], C[1]);
    form(c, (q) => q.roundRect(-96, -96, 192, 192, 22), C[0], sh(-90, -100, 20, 10, C[1], 0.95), sh(100, 110, 0, 0, C[2], 0.9));
    if (zu > 0) { // das Tuch, mehrmals herumgeschlungen
      const u = s2(zu);
      for (const [i, px] of [430, 330, 230].entries()) form(c, limb3([[way * px - 40, -150 * u], [way * px + 10, 0], [way * px + 50, 160 * u]], [70 * u, 84 * u, 66 * u]), TUCH.grund, sh(way * px - 80, -120, way * px + 10, 0, TUCH.licht, 0.85), sh(way * px + 90, 120, way * px, 10, TUCH.dunkel, 0.9), i === 1 && sh(way * px, -160, way * px, -60, TUCH.hell, 0.7));
      zipfel(c, way * 330, 150, 760 * u, 100, { t, wind: 0.25, seed: 1, breit: 210 });
      zipfel(c, way * 330, 150, 620 * u, 66, { t, wind: 0.3, seed: 3, breit: 190 });
      knotenBall(c, way * 330, 140, 250 * u);
    }
  });
  ctx.restore();
}

// ══ Wohnstraße ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const HAUS_TON = { // Nachtfarben der Fassaden: [Wand, hell, dunkel, Dach]
  blau: ['#22336f', '#4a64b8', '#111b45', '#0d1438'], pflaume: ['#3c2f66', '#6d5aa6', '#1e173d', '#141030'], schiefer: ['#33466f', '#667fb4', '#1a2546', '#101a38'], petrol: ['#1f4a5c', '#3f8092', '#0f2734', '#0b1c2b'], backstein: ['#5a3a56', '#94638a', '#2c1c33', '#1a1228'],
};
/** Fenster in Einheiten 1 × 1, an der Stelle [u, v] einer Fassade: place(u, v) → [x, y] auf dem Bildschirm */
function fenster(ctx, place, u0, v0, u1, v1, share, ton, seed = 0) {
  const quad = (a, b, c, d) => [place(a, b), place(c, b), place(c, d), place(a, d)];
  const lit = Math.round(share * 10) / 10;
  const [p, q] = [place((u0 + u1) / 2, v1), place((u0 + u1) / 2, v0)];
  form(ctx, quad(u0, v0, u1, v1), mixHex('#0d1744', '#ffbe5c', lit), sh(...p, mix(p[0], q[0], 0.9), mix(p[1], q[1], 0.9), mixHex('#23397f', '#fff0b4', lit), 0.8));
  if (lit > 0.2 && seed % 3 === 0) form(ctx, quad(u0, v0, mix(u0, u1, 0.32), v1), mixHex('#0d1744', '#e08a3c', lit)); // Vorhang
  const m = (u0 + u1) / 2;
  const [bar, sill] = [(u1 - u0) * 0.045, (v1 - v0) * 0.08];
  form(ctx, quad(m - bar, v0, m + bar, v1), ton[2]);
  form(ctx, quad(u0, mix(v0, v1, 0.58), u1, mix(v0, v1, 0.58) + sill * 0.6), ton[2]);
  form(ctx, quad(u0 - bar * 3, v0 - sill, u1 + bar * 3, v0), mixHex(ton[1], '#ffd9a0', lit * 0.6));
}
/**
 * Ein Haus von vorn: haus(ctx, x, y, w, {…}), x = Mitte, y = Boden, w = Breite in px.
 * art: 0 Reihenhaus mit Gesims · 1 Giebelhaus · 2 Haus mit Veranda · 3 breites Haus mit Gaube · 4 dreistöckig mit Erker. farbe: 'blau' | 'pflaume' | 'schiefer' | 'petrol' | 'backstein'
 * fenster(i) → 0..1 = Licht in Fenster i (Vorgabe: dunkel) · tuer 0..1 = Oberlicht der Haustür · auf 0..1 = Tür offen · lampe: 'l' | 'r' = von dort fällt Licht auf die Wand, stark 0..1 · tag 0..1 hellt alles auf
 */
export function haus(ctx, x, y, w, { art: kind = 0, farbe = 'blau', fenster: lit = () => 0, tuer = 0, auf = 0, lampe = 'l', stark = 0.7, warm = 0.5, tag = 0, t = 0 } = {}) {
  const ton = HAUS_TON[farbe].map((colour, i) => mixHex(colour, ['#e8c9a8', '#fff0d8', '#a77f7c', '#8a6478'][i], Math.round(tag * 10) / 10));
  const way = lampe === 'l' ? -1 : 1;
  const warmLight = mixHex(ton[1], '#e8a25a', warm);
  const wide = [1000, 1000, 1000, 1000, 1000][kind];
  const high = [1150, 860, 820, 640, 1560][kind];
  scaled(ctx, x, y, w / wide, (c) => {
    const place = (u, v) => [-500 + u * 1000, -v * high];
    const wall = (outline, ...more) => form(c, outline, ton[0], sh(way * 540, -high * 0.5, way * -260, -high * 0.45, warmLight, stark), sh(way * -540, 0, way * 100, 0, ton[2], 0.8), sh(0, 30, 0, -high * 0.35, ton[2], 0.6), ...more);
    const roof = (outline) => form(c, outline, ton[3], sh(way * 560, -high * 1.2, way * -100, -high, ton[0], 0.9));
    const sims = (v, out = 24, thick = 26) => form(c, box(-500 - out, -v * high - thick, 1000 + 2 * out, thick), mixHex(ton[1], ton[0], 0.4), sh(way * 540, 0, way * -200, 0, warmLight, stark), sh(0, -v * high + 4, 0, -v * high - thick, ton[2], 0.7));
    const door = (u, h) => haustuer(c, -500 + u * 1000, 0, h, { licht: tuer, auf, tag: Math.max(tag, 0.15 + 0.3 * tuer), stufen: 1, t });
    if (kind === 1) {
      roof([[-560, -high * 0.98], [0, -high * 1.72], [560, -high * 0.98], [560, -high * 0.9], [-560, -high * 0.9]]);
      wall([[-500, 0], [-500, -high * 0.94], [0, -high * 1.6], [500, -high * 0.94], [500, 0]]);
      form(c, box(230, -high * 1.7, 90, 260), ton[3], sh(way * 360, 0, way * 100, 0, ton[0], 0.8));
      [[0.1, 0.62, 0.34, 0.88], [0.66, 0.62, 0.9, 0.88], [0.1, 0.18, 0.4, 0.46], [0.41, 1.08, 0.59, 1.3]].forEach((f, i) => fenster(c, place, ...f, lit(i), ton, i));
      door(0.68, 330);
    } else if (kind === 2) {
      roof([[-540, -high * 0.95], [-380, -high * 1.42], [380, -high * 1.42], [540, -high * 0.95]]);
      wall(box(-500, -high * 0.96, 1000, high * 0.96));
      sims(0.95);
      [[0.1, 0.6, 0.28, 0.86], [0.41, 0.6, 0.59, 0.86], [0.72, 0.6, 0.9, 0.86], [0.08, 0.14, 0.36, 0.4]].forEach((f, i) => fenster(c, place, ...f, lit(i), ton, i));
      door(0.62, 300);
      roof([[-560, -high * 0.5], [-470, -high * 0.58], [470, -high * 0.58], [560, -high * 0.5], [560, -high * 0.47], [-560, -high * 0.47]]);
      for (const px of [-520, -170, 330, 490]) form(c, box(px, -high * 0.47, 30, high * 0.47), ton[1], sh(px - way * -36, 0, px + 14, 0, warmLight, stark), sh(px + (way < 0 ? 40 : -10), 0, px + 10, 0, ton[2], 0.8));
      for (const [px, l] of [[-520, 380], [360, 160]]) for (let i = 0; i * 34 < l; i++) form(c, box(px + 14 + i * 34, -120, 10, 120), ton[1]);
      for (const [px, l] of [[-520, 380], [360, 160]]) form(c, box(px, -134, l, 18), warmLight);
    } else if (kind === 3) {
      roof([[-570, -high * 0.96], [-420, -high * 1.75], [420, -high * 1.75], [570, -high * 0.96]]);
      wall(box(-500, -high * 0.98, 1000, high * 0.98));
      form(c, [[-150, -high * 1.02], [-150, -high * 1.42], [0, -high * 1.64], [150, -high * 1.42], [150, -high * 1.02]], ton[0], sh(way * 160, 0, way * -100, 0, warmLight, stark));
      sims(0.96, 40, 20);
      [[0.07, 0.3, 0.27, 0.74], [0.6, 0.3, 0.74, 0.74], [0.78, 0.3, 0.92, 0.74], [0.42, 1.12, 0.58, 1.38]].forEach((f, i) => fenster(c, place, ...f, lit(i), ton, i));
      door(0.43, 320);
    } else {
      wall(box(-500, -high, 1000, high));
      if (kind === 4) {
        form(c, [[-440, -high * 0.3], [-440, -high * 0.98], [-60, -high * 0.98], [-60, -high * 0.3], [-120, -high * 0.27], [-380, -high * 0.27]], mixHex(ton[0], ton[1], 0.25), sh(way * 460 - 250, 0, way * -200 - 250, 0, warmLight, stark), sh(-60, 0, -200, 0, ton[2], 0.7));
        [0.36, 0.58, 0.79].forEach((v, k) => [[0.09, 0.2], [0.23, 0.4], [0.6, 0.74], [0.8, 0.94]].forEach(([a, b], i) => fenster(c, place, a, v, b, v + 0.14, lit(k * 4 + i), ton, k * 4 + i)));
        sims(1, 40, 60); sims(0.3, 6, 16);
        door(0.77, 330);
        fenster(c, place, 0.12, 0.08, 0.4, 0.22, lit(12), ton, 12);
      } else {
        [0.4, 0.71].forEach((v, k) => [[0.1, 0.27], [0.415, 0.585], [0.73, 0.9]].forEach(([a, b], i) => fenster(c, place, a, v, b, v + 0.18, lit(k * 3 + i), ton, k * 3 + i)));
        fenster(c, place, 0.1, 0.1, 0.42, 0.28, lit(6), ton, 6);
        sims(1, 36, 54); sims(0.34, 4, 14);
        door(0.75, 290);
      }
    }
  });
}
/**
 * Eine Straßenseite in echter Perspektive: Häuserzeile entlang der Z-Achse einer stage() S. seite −1 | 1 = links oder rechts, x = Abstand der Fassade von der Straßenmitte in m.
 * von, bis = Z in m · seed = andere Häuser · hoehe = Faktor · licht(haus, fenster) → 0..1 · tuer(haus) → 0..1 · warm = [Z, Stärke] der Lichtquelle, die die Fassaden anstrahlt · ton: zwei bis fünf Farbnamen aus haus()
 */
export function strassenzug(ctx, S, { seite = -1, x = 7.5, von = -4, bis = 70, seed = 1, hoehe = 1, licht = () => 0, tuer = () => 0, warm = null, ton = ['blau', 'pflaume', 'schiefer', 'blau', 'petrol'] } = {}) {
  const random = prng(seed * 97 + 5);
  const houses = [];
  for (let z = von, i = 0; z < bis; i++) {
    const long = 6 + 4.5 * random();
    houses.push({ z, long: long - 0.0, high: (4.6 + 3.8 * random()) * hoehe, roof: Math.floor(random() * 3), back: 1.2 * random(), colour: HAUS_TON[ton[(i + seed) % ton.length]], i, gap: random() > 0.72 ? 1.6 : 0 });
    z += long + houses.at(-1).gap;
  }
  for (const { z, long, high, roof, back, colour, i } of houses.reverse()) {
    const wx = seite * (x + back);
    const near = Math.max(z, 0.6 - S.d);
    if (near >= z + long) continue;
    const place = (u, v) => S.pt(wx, v * high, Math.max(near, z + u * long));
    const quad = (a, b, c, d) => [place(a, b), place(c, b), place(c, d), place(a, d)];
    const lit = warm ? clamp(warm[1] * Math.exp(-((Math.abs(z + long / 2 - warm[0]) / 16) ** 1.4))) : 0;
    const rim = mixHex(colour[1], '#f0a656', Math.round(lit * 10) / 10);
    const [far, close, foot] = [place(1, 0.5), place(0, 0.5), place(0.5, 0)];
    // Dach, Stirnwand zu uns, Fassade
    const ridge = [S.pt(wx + seite * 4, high * 1.45, z + long * 0.5), S.pt(wx + seite * 4, high * 1.45, Math.max(near, z + 0.5))];
    if (roof === 0) form(ctx, [place(0, 1), place(0.5, 1.42), place(1, 1), S.pt(wx + seite * 9, high, z + long), S.pt(wx + seite * 9, high, near)], colour[3], sh(...place(1, 1), ...place(0, 1.1), colour[0], 0.7));
    if (roof === 1) form(ctx, [place(-0.02, 1), ridge[1], ridge[0], place(1.02, 1)], colour[3], sh(...ridge[0], ...place(0.5, 1), colour[0], 0.8));
    if (z > 0.6 - S.d) form(ctx, [place(0, 0), place(0, 1), S.pt(wx + seite * 9, high, z), S.pt(wx + seite * 9, 0, z)], colour[2], sh(...place(0, 0.6), ...S.pt(wx + seite * 5, high * 0.6, z), colour[0], 0.5));
    form(ctx, roof === 0 ? [place(0, 0), place(0, 1), place(0.5, 1.42), place(1, 1), place(1, 0)] : quad(0, 0, 1, 1), colour[0], sh(...far, ...close, rim, 0.25 + 0.75 * lit), sh(...foot, foot[0], mix(foot[1], place(0.5, 1)[1], 0.5), colour[2], 0.55), sh(...close, mix(close[0], far[0], 0.6), mix(close[1], far[1], 0.6), colour[2], 0.5));
    if (roof === 2) form(ctx, quad(-0.02, 0.96, 1.02, 1.05), mixHex(colour[1], rim, 0.5), sh(...place(0.5, 0.95), ...place(0.5, 1.05), colour[2], 0.7));
    const small = S.k(z + long / 2) < 9;
    if (small) continue;
    let index = 0;
    for (const v of high > 6.4 * hoehe ? [0.36, 0.68] : [0.6]) for (const [a, b] of [[0.1, 0.3], [0.4, 0.6], [0.7, 0.9]]) fenster(ctx, place, a, v, b, v + (high > 6.4 * hoehe ? 0.2 : 0.25), licht(i, index++), colour, index);
    fenster(ctx, place, 0.12, 0.1, 0.42, high > 6.4 * hoehe ? 0.28 : 0.42, licht(i, index++), colour, index);
    const top = 2.1 / high;
    const glow = tuer(i);
    form(ctx, quad(0.62, 0, 0.8, top), mixHex(colour[2], '#c99a6c', 0.45), sh(...place(0.71, top), ...place(0.71, 0), mixHex(colour[1], '#ffdca0', 0.4 + 0.5 * glow), 0.6));
    const arch = Array.from({ length: 9 }, (_, k) => { const a = (k / 8) * Math.PI; return place(0.71 - 0.085 * Math.cos(a), top + 0.02 + (0.62 / high) * Math.sin(a)); });
    form(ctx, arch, mixHex('#141c50', '#ffd27a', Math.round(glow * 10) / 10));
    if (glow > 0) halo(ctx, ...place(0.71, top + 0.05), S.k(z) * 1.8, P.amber, 0.6 * glow);
  }
}
/**
 * Straßenlaterne: x, y = Fuß, h = Höhe in px. an 0..1 = Licht (zum Flackern selbst bewegen, höchstens drei Wechsel in der Sekunde)
 * art: 'bogen' (gebogener Hals, nach = −1 | 1) | 'topf' (alte Laterne mit Haube) | 'peitsche' (hoher Mast, langer Ausleger) | 'kaputt' (Glas gesprungen, hängt schief)
 * kegel 0..1 = sichtbarer Lichtkegel, teich 0..1 = Lichtteich am Boden, flach = wie flach der Teich liegt. Gibt [x, y] der Lampe zurück.
 */
export function laterne(ctx, x, y, h, { an = 1, art: kind = 'bogen', nach = 1, kegel = 0.7, teich = 0.8, flach = 0.2, farbe = P.amber, ton = ['#1a2452', '#4a5fae', '#0b1030'], t = 0 } = {}) {
  const glow = an * (0.97 + 0.03 * Math.sin(t * 3.1));
  const head = { bogen: [nach * 190, -930], topf: [0, -900], peitsche: [nach * 330, -960], kaputt: [nach * 186, -905] }[kind];
  scaled(ctx, x, y, h / 1000, (c) => {
    const [hx, hy] = head;
    const spread = { bogen: 330, topf: 380, peitsche: 380, kaputt: 300 }[kind];
    if (teich > 0 && glow > 0) halo(c, hx, 0, spread * 1.45, farbe, 0.85 * teich * glow, { flat: flach });
    if (kegel > 0 && glow > 0) {
      c.save();
      c.globalCompositeOperation = 'screen';
      form(c, [[hx - 34, hy + 20], [hx + 34, hy + 20], [hx + spread, 0], [hx - spread, 0]], null, sh(hx, hy, hx, 60, farbe, 0.42 * kegel * glow, 1.3));
      c.restore();
    }
    const pole = (points, radii) => form(c, limb3(points, radii), ton[0], sh(-16, 0, 6, 0, ton[1], 0.95), sh(18, 0, 2, 0, ton[2], 0.8));
    form(c, box(-26, -90, 52, 92), ton[0], sh(-28, 0, 10, 0, ton[1], 0.7));
    if (kind === 'topf') {
      pole([[0, 0], [0, -800]], [13, 10]);
      form(c, [[-44, -950], [44, -950], [32, -830], [-32, -830]], mixHex('#1b2554', '#ffe6a4', glow), sh(0, -830, 0, -960, mixHex('#24316c', '#fffbe2', glow), 0.7));
      form(c, [[-66, -946], [0, -1012], [66, -946]], ton[0], sh(-60, -1000, 10, -940, ton[1], 0.7));
      form(c, box(-38, -832, 76, 16), ton[0]);
      form(c, box(-3, -950, 6, 120), ton[0]);
    } else {
      const neck = kind === 'peitsche' ? [[0, -40], [0, -700], [nach * 60, -930], [nach * 300, -975]] : [[0, -40], [0, -760], [nach * 40, -930], [nach * 120, -960], [nach * 180, -935]];
      pole([[0, 0], [0, -720]], [14, 11]);
      strich(c, spline(neck, 24).slice(5), ton[0], 20);
      strich(c, spline(neck, 24).slice(8).map(([px, py]) => [px, py - 6]), ton[1], 7);
      c.save();
      c.translate(hx, hy);
      if (kind === 'kaputt') c.rotate(nach * 0.34);
      form(c, [[-46, 0], [-30, -34], [30, -34], [46, 0]], ton[0], sh(-40, -30, 10, 0, ton[1], 0.8));
      form(c, (q) => q.ellipse(0, 2, 40, 15, 0, 0, Math.PI), mixHex('#24316c', '#fff3c0', glow));
      if (kind === 'kaputt') { strich(c, [[-20, 4], [-6, 14], [2, 3], [16, 12]], ton[2], 4); }
      c.restore();
    }
    if (glow > 0) { halo(c, hx, hy + (kind === 'topf' ? 10 : 6), 210, farbe, 0.9 * glow); halo(c, hx, hy + 8, 64, P.g0, glow, { grain: 0 }); }
  });
  return [x + (head[0] * h) / 1000, y + (head[1] * h) / 1000];
}

// ══ Gummistiefel und Spuren ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const GUMMI = ['#6d52a8', '#cdb6ff', '#38276a', '#f2e4c8'];
const STIEFEL = [[-150, -900], [130, -900], [128, -620], [140, -420], [240, -300], [400, -250], [452, -130], [440, -46], [-176, -46], [-190, -200], [-160, -480]];
/**
 * Das Paar kleine Gummistiefel (violett mit hellem Rand), sie stehen für das Kind. x, y = Boden zwischen den beiden, h = Höhe in px.
 * sicht: 'seite' | 'vorn' | 'hinten' · nach −1 | 1 = Zehen links oder rechts (seite) · l, r = Lichtkante links und rechts 0..1 · warm: Farbe des Lichts · einzeln: true = nur einer · kipp = der vordere lehnt um so viele Grad
 */
export function stiefel(ctx, x, y, h, { sicht = 'seite', nach = 1, l = 0.8, r = 0.2, warm = '#ffd9a0', einzeln = false, kipp = 0 } = {}) {
  const one = (c, far) => {
    const [base, , dark, rim] = far ? [mixHex(GUMMI[0], GUMMI[2], 0.55), 0, GUMMI[2], mixHex(GUMMI[3], GUMMI[2], 0.4)] : GUMMI;
    if (sicht === 'seite') {
      form(c, (q) => blob(q, [[-190, -60, 1], [450, -60, 1], [456, -8], [440, 6, 1], [-170, 6, 1], [-196, -10]]), rim, sh(0, 14, 0, -50, dark, 0.7));
      form(c, (q) => blob(q, STIEFEL.map(([px, py], i) => [px, py, i < 2 || i === 7 || i === 8 ? 1 : 0])), base, sh(120, -300, -80, -360, dark, 0.7), sh(0, -20, 0, -240, dark, 0.6), sh(-210, -500, -60, -480, warm, l), sh(470, -300, 300, -120, warm, r), orb(300, -240, 130, GUMMI[1], 0.7));
      form(c, [[-160, -930], [140, -930], [138, -838], [-156, -838]], rim, sh(150, 0, -40, 0, dark, 0.5), sh(-170, 0, -60, 0, '#fffaf0', l));
      strich(c, spline([[-172, -250], [60, -210], [170, -300]], 12), rgba(dark, 0.7), 14);
    } else {
      form(c, (q) => blob(q, [[-190, -60, 1], [190, -60, 1], [196, -6], [170, 8, 1], [-170, 8, 1], [-196, -6]]), rim, sh(0, 14, 0, -50, dark, 0.7));
      form(c, (q) => blob(q, [[-138, -900, 1], [138, -900, 1], [130, -480], [182, -210], [186, -50, 1], [-186, -50, 1], [-182, -210], [-130, -480]]), base, orb(0, -520, 260, dark, 0.6), sh(0, -20, 0, -260, dark, sicht === 'vorn' ? 0.35 : 0.8), sh(-200, -400, -50, -400, warm, l), sh(200, -400, 50, -400, warm, r), sicht === 'vorn' && orb(0, -180, 150, GUMMI[1], 0.6));
      form(c, [[-148, -930], [148, -930], [146, -838], [-146, -838]], rim, sh(160, 0, 20, 0, dark, 0.4), sh(-160, 0, -30, 0, '#fffaf0', l));
      form(c, (q) => q.ellipse(0, -930, 146, 30, 0, 0, 7), dark);
      if (sicht === 'hinten') form(c, box(-9, -830, 18, 640), rgba(dark, 0.6));
    }
  };
  scaled(ctx, x, y, h / 940, (c) => {
    const flip = sicht === 'seite' ? nach : 1;
    const apart = sicht === 'seite' ? [130, -46, -40, 14] : [-214, 0, 214, 6];
    if (!einzeln) scaled(c, apart[0] * flip, apart[1], sicht === 'seite' ? 0.94 : 1, (q) => one(q, sicht === 'seite'), 0, flip < 0);
    scaled(c, einzeln ? 0 : apart[2] * flip, apart[3], 1, (q) => one(q, false), kipp * RAD, flip < 0);
  });
}
/**
 * Spuren auf dem Boden: spuren(ctx, [[x, y], …], {…}) setzt Abdrücke entlang eines Weges (px auf dem Bildschirm), links und rechts abwechselnd.
 * art: 'stiefel' (Gummistiefel mit Riffeln) | 'schuh' (Erwachsene) · gross = Länge eines Abdrucks in px · schritt = Abstand in px · spreiz = Abstand der Füße · u 0..1 = wie viele schon da sind, sie kommen nacheinander ·
 * farbe · a = Deckkraft · flach = Stauchung in der Tiefe (1 = genau von oben) · nah(y) → Größenfaktor für Perspektive
 */
export function spuren(ctx, path, { art: kind = 'stiefel', gross = 60, schritt = gross * 1.7, spreiz = gross * 0.62, u = 1, farbe = '#0b1030', a = 0.75, flach = 1, nah = () => 1 } = {}) {
  const line = spline(path, 220);
  const steps = [];
  let travelled = 0;
  let next = schritt * 0.4;
  for (let i = 1; i < line.length; i++) {
    travelled += Math.hypot(line[i][0] - line[i - 1][0], (line[i][1] - line[i - 1][1]) / flach) / nah(line[i][1]);
    if (travelled >= next) { steps.push([...line[i], Math.atan2((line[i][1] - line[i - 1][1]) / flach, line[i][0] - line[i - 1][0])]); next += schritt; }
  }
  const count = u * steps.length;
  steps.forEach(([px, py, angle], i) => {
    const on = clamp((count - i) * 2);
    if (on <= 0) return;
    const side = i % 2 ? 1 : -1;
    const k = (gross / 100) * nah(py);
    ctx.save();
    ctx.globalAlpha *= a * on;
    ctx.translate(px, py);
    ctx.scale(1, flach);
    ctx.rotate(angle);
    ctx.translate(0, (side * spreiz * nah(py)) / 2);
    ctx.scale(k, k);
    ctx.fillStyle = farbe;
    ctx.beginPath();
    if (kind === 'stiefel') {
      for (let j = 0; j < 5; j++) ctx.roundRect(4 + j * 9, -(15 + 4 * Math.sin((j / 4) * Math.PI)), 5.5, 2 * (15 + 4 * Math.sin((j / 4) * Math.PI)), 2.5);
      for (let j = 0; j < 3; j++) ctx.roundRect(-44 + j * 9, -13, 5.5, 26, 2.5);
      ctx.fill();
      ctx.strokeStyle = farbe;
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      blob(ctx, [[-50, 0], [-40, -18], [-12, -16], [14, -22], [44, -18], [54, 0], [44, 18], [14, 22], [-12, 16], [-40, 18]]);
      ctx.stroke();
    } else {
      blob(ctx, [[-8, -14], [18, -18], [44, -13], [52, 0], [44, 13], [18, 17], [-8, 11]]);
      blob(ctx, [[-50, 0], [-42, -13], [-22, -12], [-18, 0], [-22, 12], [-42, 13]]);
      ctx.fill();
    }
    ctx.restore();
  });
}

// ══ Papier und Pappe ══════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const PAPPE = ['#e6dbc4', '#fffaf0', '#a99aa8', '#6f6282'];
/**
 * Aufbewahrungsschachtel mit Etikett. x, y = Mitte der Unterkante vorn, w = Breite in px (Höhe .62 w).
 * auf 0..1 = Deckel hebt sich und kippt nach hinten · glimm 0..1 = Licht von innen (Spalt, Griffloch, offen ein Schein nach oben) · etikett = Text (bis zwei Zeilen mit \n), '' = leeres Etikett, null = keins
 * tiefe −1..1 = von welcher Seite man die Schmalseite sieht (0 = genau von vorn) · dach 0..1 = wie viel man von oben sieht · l, r = Licht links, rechts · ton = vier Farben [Grund, hell, dunkel, tief]
 */
export function schachtel(ctx, x, y, w, { auf = 0, glimm = 0, etikett = 'KIT 11 023', tiefe = 0.4, dach = 0.35, l = 0.8, r = 0.2, ton = PAPPE, t = 0 } = {}) {
  const pulse = glimm * (0.94 + 0.06 * Math.sin(t * 1.9 + x));
  scaled(ctx, x, y, w / 1000, (c) => {
    const [high, dx, dy] = [620, 300 * tiefe, -250 * dach];
    const back = ([px, py]) => [px * 0.93 + dx, py + dy];
    const [A, B, C, D] = [[-500, 0], [500, 0], [500, -high], [-500, -high]];
    if (pulse > 0) halo(c, 0, -high * 0.8, 900, P.amber, 0.55 * pulse);
    const side = tiefe > 0 ? [B, back(B), back(C), C] : [A, back(A), back(D), D];
    form(c, side, ton[2], sh(...side[0], ...side[1], ton[0], 0.5), sh(0, 20, 0, -300, ton[3], 0.6));
    const open = clamp(auf);
    form(c, [D, C, back(C), back(D)], mixHex(ton[3], '#ffcf6a', pulse * 0.9), sh(0, -high, 0, -high + dy, mixHex(ton[3], P.g0, pulse), 0.8)); // Innen
    if (open > 0.02 && pulse > 0) { c.save(); c.globalCompositeOperation = 'screen'; form(c, [D, C, [620, -high - 760], [-520, -high - 760]], null, sh(0, -high, 0, -high - 700, P.amber, 0.6 * pulse * open, 1.3)); c.restore(); }
    form(c, [A, B, C, D], ton[0], sh(-520, -300, 80, -260, ton[1], 0.9 * l), sh(520, -300, -40, -260, r > 0.5 ? ton[1] : ton[2], r > 0.5 ? r : 0.8), sh(0, 20, 0, -260, ton[2], 0.5));
    form(c, (q) => q.roundRect(-110, -high + 150, 220, 58, 29), mixHex(ton[3], '#ffd98a', pulse), sh(0, -high + 150, 0, -high + 210, mixHex('#3a3054', P.g0, pulse), 0.7)); // Griffloch
    if (etikett !== null) {
      form(c, box(-330, -350, 660, 230), rgba(ton[3], 0.5));
      form(c, box(-338, -360, 660, 230), '#f6efdd', sh(-340, -300, 100, -260, '#ffffff', 0.7));
      form(c, box(-338, -360, 660, 40), '#2d4482');
      etikett.split('\n').forEach((line, i, all) => type(c, line, -8, all.length > 1 ? -238 + i * 78 : -196, { size: all.length > 1 ? 70 : 94, font: 'sans', weight: 700, sp: 4, align: 'center', color: '#1c2348' }));
      if (etikett === '') for (const py of [-262, -210, -160]) form(c, box(-290, py, py === -160 ? 300 : 560, 8), rgba('#1c2348', 0.35));
    }
    // Deckel
    const lift = open * 120;
    const lean = open * 74 * RAD;
    const lid = [[-522, -high + 96], [522, -high + 96], [522, -high - 14], [-522, -high - 14]];
    c.save();
    if (open > 0) { const [bx, by] = back([0, -high]); c.translate(bx, by - lift * 0.4); c.scale(1, Math.cos(lean) * 0.8 + 0.2); c.translate(-bx, -by - lift); }
    const top = [lid[3], lid[2], back(lid[2]), back(lid[3])];
    form(c, top, mixHex(ton[0], ton[1], 0.5), sh(...lid[3], ...back(lid[2]), ton[1], 0.8), pulse > 0 && open > 0.2 && sh(0, -high - 10, 0, -high + dy, '#ffd27a', 0.7 * pulse));
    form(c, tiefe > 0 ? [lid[1], back(lid[1]), back(lid[2]), lid[2]] : [lid[0], back(lid[0]), back(lid[3]), lid[3]], ton[2]);
    form(c, lid, ton[0], sh(-540, -high, 100, -high, ton[1], l), sh(540, -high, 0, -high, ton[2], 0.7), sh(0, -high + 104, 0, -high + 40, ton[2], 0.7));
    c.restore();
    if (pulse > 0 && open < 0.1) form(c, box(-500, -high + 96, 1000, 13), mixHex('#a86a2a', P.g1, pulse)); // der Spalt unter dem Deckel
  });
}
/**
 * Aktenmappe aus Karton mit Metallbügel. x, y = Mitte, h = Höhe in px. auf 0..1 = der Deckel klappt nach links auf (dann doppelt so breit), blatt(c) malt das Blatt darin (Einheiten: 1000 = Höhe, Blatt −330..330 × −430..430, 0/0 = Mitte)
 * titel = Schrift auf dem Reiter · bruch 0..1 = der Bügel springt auf · winkel in Grad · farbe = [Grund, hell, dunkel]
 */
export function mappe(ctx, x, y, h, { auf = 0, titel = '', blatt = null, bruch = 0, winkel = 0, farbe = ['#c9a06a', '#ffe3b0', '#7d5638'] } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const [base, lit, dark] = farbe;
    form(c, box(-352, -470, 730, 980), rgba('#050a22', 0.4));
    form(c, [[-366, -500], [80, -500], [110, -548], [330, -548], [360, -500], [366, 500], [-366, 500]], dark, sh(-380, -300, 200, 0, base, 0.9));
    if (titel) type(c, titel, 220, -508, { size: 34, font: 'sans', weight: 700, sp: 2, align: 'center', color: '#2b1c22' });
    for (const [i, turn] of [[2, 0.02], [1, -0.012], [0, 0]]) scaled(c, 0, 0, 1, (q) => form(q, box(-334, -440, 668, 880), i ? '#d9cfb8' : '#f6efdd', sh(-340, -440, 200, 200, '#ffffff', i ? 0.2 : 0.8), sh(350, 460, 60, 100, '#c0b29a', 0.5)), turn);
    if (blatt) { c.save(); c.beginPath(); c.rect(-334, -440, 668, 880); c.clip(); blatt(c); c.restore(); } else for (let i = 0; i < 11; i++) form(c, box(-270, -300 + i * 62, i % 4 === 3 ? 330 : 540, 11), rgba('#4a4468', 0.45));
    // Deckel um die linke Kante
    const u = clamp(auf);
    const turn = u * Math.PI;
    const wide = Math.cos(turn);
    const bulge = 0.12 * Math.sin(turn);
    const outside = wide > 0;
    const cover = [[-366, -500], [-366 + 732 * wide, -500 - 1000 * bulge], [-366 + 732 * wide, 500 + 1000 * bulge], [-366, 500]];
    if (Math.abs(wide) > 0.01) form(c, cover, outside ? base : mixHex(base, lit, 0.4), sh(-366, -500, -366 + 500 * wide, 100, lit, 0.75), sh(cover[2][0], 520, mix(cover[2][0], -366, 0.6), 0, dark, 0.7));
    if (outside && u < 0.5) { c.save(); c.transform(wide, 0, 0, 1, -366 + 366 * wide, 0); form(c, box(-200, -160, 400, 190), '#f3e8d0', sh(-200, -160, 100, 40, '#ffffff', 0.7)); if (titel) type(c, titel, 0, -44, { size: 64, font: 'sans', weight: 700, sp: 3, align: 'center', color: '#2b2140' }); else for (const py of [-100, -56, -12]) form(c, box(-150, py, 300, 8), rgba('#2b2140', 0.4)); c.restore(); }
    // Metallbügel oben
    const jump = bruch * 90;
    form(c, (q) => q.roundRect(-150, -470, 300, 44, 14), '#7f8fc0', sh(0, -474, 0, -430, '#eef3ff', 0.9));
    c.save();
    c.translate(-116, -446);
    c.rotate(-0.9 * bruch);
    c.translate(116, 446 - jump * 0.2);
    Object.assign(c, { strokeStyle: '#c9d5f2', lineWidth: 20, lineCap: 'round' });
    c.beginPath();
    c.moveTo(-116, -446); c.lineTo(-116, -566); c.quadraticCurveTo(-116, -600, -80, -600); c.lineTo(80, -600); c.quadraticCurveTo(116, -600, 116, -566); c.lineTo(116, -446);
    c.stroke();
    c.restore();
  }, winkel * RAD);
}
/**
 * Werkstattzettel mit Öse an der Schnur, Pappe. x, y = Mitte, w = Breite in px (Höhe .5 w). text: bis drei Zeilen mit \n, Vorgabe „FIX IT\nOR PAY“
 * winkel in Grad (baumeln: Kosinus davon, er dreht sich um die Öse) · schnur = Länge der Schnur nach oben in px (0 = keine) · u 0..1 = Schrift kommt Zeile für Zeile · oese: 'links' (Anhänger) | 'oben' (Schild an zwei Schnüren) · farbe = [Grund, hell, dunkel]
 */
export function zettel(ctx, x, y, w, { text = 'FIX IT\nOR PAY', winkel = 0, schnur = 0, u = 1, oese = 'links', farbe = ['#d9ae74', '#ffe6b6', '#8b5b34'], tinte = '#2b1a2c', hoch = 0.5, serif = true, size = null, worte = null } = {}) {
  const [base, lit, dark] = farbe;
  const H1 = hoch * 1000;
  scaled(ctx, x, y - (oese === 'oben' ? (w * hoch) / 2 : 0), w / 1000, (c) => {
    const top = oese === 'oben' ? H1 / 2 : 0;
    const holes = oese === 'oben' ? [[-400, top - H1 / 2 + 62], [400, top - H1 / 2 + 62]] : [[-408, top]];
    if (schnur > 0) for (const [hx, hy] of holes) { const l = (schnur * 1000) / w; const [sx, sy] = [hx, hy - l].map((v, k) => (k ? v : v * 0.98)); strich(c, [[hx, hy], [sx, sy]], '#4a3019', 17); strich(c, [[hx - 3, hy], [sx - 3, sy]], '#d8b27a', 9); }
    const outline = oese === 'oben' ? (q) => q.roundRect(-500, top - H1 / 2, 1000, H1, 26) : (q) => { q.moveTo(-400, -H1 / 2); q.lineTo(480, -H1 / 2); q.quadraticCurveTo(500, -H1 / 2, 500, -H1 / 2 + 20); q.lineTo(500, H1 / 2 - 20); q.quadraticCurveTo(500, H1 / 2, 480, H1 / 2); q.lineTo(-400, H1 / 2); q.lineTo(-500, H1 / 2 - 110); q.lineTo(-500, -H1 / 2 + 110); q.closePath(); };
    c.save(); c.translate(14, 22); form(c, outline, rgba('#050a22', 0.4)); c.restore();
    form(c, outline, base, sh(-500, top - H1 / 2 - 20, 80, top + H1 * 0.2, lit, 0.9), sh(500, top + H1 / 2 + 20, 60, top - H1 * 0.1, dark, 0.6));
    const random = prng(31);
    for (let i = 0; i < 26; i++) { const [px, py] = [-470 + 940 * random(), top - H1 / 2 + 20 + (H1 - 40) * random()]; form(c, box(px, py, 14 + 40 * random(), 3), rgba(dark, 0.28)); } // Fasern
    for (const [hx, hy] of holes) { form(c, (q) => q.arc(hx, hy, 44, 0, 7), '#b98a4d', sh(hx - 40, hy - 40, hx + 10, hy + 10, '#ffedc2', 0.9), sh(hx + 40, hy + 40, hx, hy, '#6a431f', 0.9)); form(c, (q) => q.arc(hx, hy, 22, 0, 7), '#0c1030'); }
    const lines = text.split('\n');
    const style = serif ? { font: 'serif' } : { font: 'sans', weight: 800 };
    const longest = Math.max(...lines.map((line) => widthOf(c, line, { ...style, size: 100 })));
    const px = size ? (size * 1000) / w : Math.min(((oese === 'oben' ? 860 : 780) / longest) * 100, ((H1 - 60) / lines.length) * 0.98);
    lines.forEach((line, i) => {
      const share = worte ? worte[i] ?? 1 : clamp(u * lines.length - i);
      const base_ = top + (i - (lines.length - 1) / 2) * px * 0.94 + px * 0.33;
      c.save();
      c.beginPath();
      c.rect(-480, base_ - px * 0.86, 970, px * 1.12);
      c.clip();
      type(c, line, oese === 'oben' ? 0 : 44, base_ + (1 - xo(share)) * px, { ...style, size: px, align: 'center', color: tinte });
      c.restore();
    });
  }, winkel * RAD);
}

// ══ Genau von oben ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
/**
 * Jemand genau von oben: x, y = Mitte, size = Schulterbreite in px, richtung in Grad (0 = geht nach rechts, −90 = nach oben im Bild). wer = WHO.… oder crowd(i)
 * ph, amp = Schritt wie bei personF (ph = Strecke / (1,3 × size) bei Schulterbreite size) · licht [dx, dy] = Richtung zur Lampe (Länge 1) · stark 0..1
 */
export function personOben(ctx, x, y, size, { wer = WHO.du, richtung = -90, ph = 0, amp = 0, licht = [0, 1], stark = 0.9, blick: kopf = 0 } = {}) {
  const { look, hair } = wer;
  const [coat, coatLit, coatDark] = look.coat;
  const cycle = 2 * Math.PI * ph;
  const swing = amp * Math.sin(cycle);
  const angle = richtung * RAD;
  // das Licht bleibt stehen, wenn sich der Körper dreht
  const [lx, ly] = [licht[0] * Math.cos(angle) + licht[1] * Math.sin(angle), -licht[0] * Math.sin(angle) + licht[1] * Math.cos(angle)];
  scaled(ctx, x, y, size / 1000, (c) => {
    for (const side of [-1, 1]) { const reach = 300 * swing * side; form(c, (q) => q.ellipse(reach + 60, side * 150, 150, 74, 0, 0, 7), look.shoe); }
    for (const side of [-1, 1]) {
      const reach = -210 * swing * side;
      form(c, limb3([[0, side * 380], [reach * 0.6, side * 470], [reach + 40, side * 420]], [130, 118, 84]), coat, sh(lx * 420, side * 400 + ly * 200, -lx * 60, side * 420 - ly * 40, coatLit, 0.7 * stark), sh(-lx * 300, side * 420 - ly * 200, lx * 60, side * 420, coatDark, 0.8));
      form(c, (q) => q.arc(reach + 110, side * 408, 62, 0, 7), look.skin[0], sh(reach + 110 + lx * 60, side * 408 + ly * 60, reach + 110, side * 408, look.skin[1], 0.8));
    }
    // der Mantel fällt nach unten weiter aus, dann Schultern, dann Kapuze
    form(c, (q) => q.ellipse(-50 - 40 * swing, 0, 350, 400, 0, 0, 7), mixHex(coat, coatDark, 0.55), sh(lx * 420, ly * 440, lx * 120, ly * 120, coatLit, 0.6 * stark), sh(-lx * 420, -ly * 440, 0, 0, coatDark, 0.9));
    c.rotate(0.07 * swing);
    form(c, (q) => blob(q, [[210, 0], [196, 240], [90, 430], [-90, 450], [-230, 290], [-270, 0], [-230, -290], [-90, -450], [90, -430], [196, -240]]), coat, sh(lx * 420, ly * 460, -lx * 40, -ly * 40, coatLit, stark), sh(-lx * 420, -ly * 480, lx * 60, ly * 60, coatDark, 0.9));
    form(c, (q) => blob(q, [[-60, -210], [60, -190], [96, 0], [60, 190], [-60, 210], [-300, 150], [-390, 0], [-300, -150]]), mixHex(coat, coatDark, 0.3), sh(lx * 260 - 140, ly * 260, -lx * 60 - 100, -ly * 60, coatLit, 0.85 * stark), sh(-lx * 300 - 100, -ly * 260, -100, 0, coatDark, 0.8)); // Kapuze
    c.rotate(kopf * RAD);
    form(c, (q) => q.ellipse(112, 0, 128, 112, 0, 0, 7), look.skin[0], sh(lx * 160 + 60, ly * 140, 60, 0, look.skin[1], 0.8)); // Stirn und Nase schauen vor
    const grow = { short: 158, bob: 188, curl: 194, bun: 158 }[hair];
    form(c, (q) => q.ellipse(-10, 0, grow * 1.02, grow, 0, 0, 7), look.hair, sh(lx * grow * 1.1, ly * grow * 1.1, -lx * 30, -ly * 30, mixHex(look.hair, coatLit, 0.55), stark));
    if (hair === 'bun') form(c, (q) => q.arc(-150, 0, 84, 0, 7), look.hair, sh(-150 + lx * 80, ly * 80, -150, 0, mixHex(look.hair, coatLit, 0.55), stark));
  }, angle);
}
/** Der lange Schatten einer Person auf dem Boden, genau von oben: vom Fußpunkt (x, y) bis zur Spitze [tx, ty], breit = Schulterbreite in px. fig(c) malt die Figur, 1000 hoch, Füße bei 0, in flatLook(farbe). a unter 1 lässt die Teile der Figur durchscheinen, lieber die Farbe heller wählen */
export function schattenOben(ctx, x, y, [tx, ty], breit, fig, { a = 1 } = {}) {
  const l = Math.hypot(tx - x, ty - y) || 1;
  const [ux, uy] = [(tx - x) / l, (ty - y) / l];
  const across = breit / 280;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.transform(-uy * across, ux * across, -(tx - x) / 1000, -(ty - y) / 1000, x, y);
  fig(ctx);
  ctx.restore();
}

// ══ Schrift und Bilder auf dem Boden ══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
/** Ein Text als Kreide oder Straßenfarbe, als fertiges Bild mit Lücken im Strich: { picture, w, h } in px bei size. art: 'kreide' | 'farbe'. In bodenbild() oder mit drawImage benutzen */
export const kreide = (text, size, { farbe = P.cream, art: kind = 'kreide', font = 'serif', weight = 800, sp = 0, dichte = 1 } = {}) => memo(`f131 kreide ${text} ${size} ${farbe} ${kind} ${font} ${weight} ${sp} ${dichte}`, () => {
  const [, probe] = canvas(8, 8);
  const [w, h] = [Math.ceil(widthOf(probe, text, { size, font, weight, sp }) + size * 0.3), Math.ceil(size * 1.24)];
  const [picture, c] = canvas(Math.ceil(w * dichte), Math.ceil(h * dichte));
  c.scale(dichte, dichte);
  type(c, text, size * 0.15, size * 0.92, { size, font, weight, sp, color: farbe });
  c.globalCompositeOperation = 'destination-out';
  const random = prng(text.length * 31 + Math.round(size));
  const holes = (w * h) / (kind === 'kreide' ? 34 : 130);
  for (let i = 0; i < holes; i++) { c.globalAlpha = 0.35 + 0.6 * random(); const r = kind === 'kreide' ? 0.6 + 1.6 * random() : 0.8 + 2.2 * random() ** 3; c.beginPath(); c.arc(w * random(), h * random(), r, 0, 7); c.fill(); }
  return { picture: freeze(picture), w, h };
});
/**
 * Legt ein flaches Bild auf den Boden einer stage() S, in richtiger Perspektive, streifenweise. picture = Leinwand, [x0, x1] = Breite in m, [zNah, zFern] = Tiefe in m (Unterkante des Bildes liegt bei zNah).
 * a = Deckkraft · fein = Höhe eines Streifens in px
 */
export function bodenbild(ctx, S, picture, [x0, x1], [near, far], { a = 1, fein = 2, op = 'source-over' } = {}) {
  const [yNear, yFar] = [S.Y(0, near), S.Y(0, far)];
  const zAt = (y) => (S.h * S.f) / Math.max(1e-3, y - S.yh) - S.d;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.globalCompositeOperation = op;
  const from = Math.max(yFar, -40);
  const to = Math.min(yNear, 1120);
  const row = (y) => picture.height * (1 - (clamp(zAt(y), near, far) - near) / (far - near));
  for (let y = from; y < to; y += fein) {
    const end = Math.min(to, y + fein);
    const [top, bottom] = [row(y), row(end)];
    const z = zAt((y + end) / 2);
    const [left, right] = [S.X(x0, z), S.X(x1, z)];
    ctx.drawImage(picture, 0, clamp(top, 0, picture.height - 0.5), picture.width, Math.max(0.5, bottom - top), left, y, right - left, end - y + 0.6);
  }
  ctx.restore();
}

// ══ USA ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
/** Umriss der USA (ohne Alaska und Hawaii), im Uhrzeigersinn ab der Nordwestecke, als Punkte 0..1 quer × 0..0.62 hoch: data/usa.json. USA.map(([u, v]) => [x + u * breite, y + v * breite]) */
export const USA = JSON.parse(fs.readFileSync(new URL('../data/usa.json', import.meta.url), 'utf8'));
