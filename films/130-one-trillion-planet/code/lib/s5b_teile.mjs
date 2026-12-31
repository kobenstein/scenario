// Film #130, Station F, Teil 1: Bauteile für scenes/s5b.mjs (Akt 5 ab „That leaves the question“). s6_teile.mjs benutzt die Hilfen von hier.
//
//   nahtEF        Übergang vom Zitat an der Ziegelwand (5.20, Station E) auf die Tribüne: das runde Licht bei x 960, y 300 bleibt stehen
//   schwenk(…)    Übergang: die Kamera gleitet weiter, das neue Bild liegt neben, über oder unter dem alten        lachenwisch(…)  eine Lache läuft über das Bild
//   buswisch      ein Bus fährt dicht vor der Linse vorbei                                                         drehwisch(…)    ein Balken schwingt durchs Bild, dahinter liegt das neue
import {
  art, blob, canvas, circlePts, clamp, dress, flatLook, form, H, halo, layer, lin, LOOK, memo, mix, mixHex, orb, orbIn, osc, P, personF, personS, plate, prng, q4, rgba, s2, scaled, sh, soft, spline, stage, trace, type, W, widthOf, words, xo,
} from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { ki, topf } from './zeichen.mjs';
import { ARM, kiArm } from './s1b_teile.mjs';
import { feld, flaeche, imBild, kasten, kreis, oval, rund, SKEPSIS, strich, stufe, wuerfel } from './s4b_teile.mjs';

const TAU = 2 * Math.PI;

// ════ Übergänge ════
/** Eigene Seite für ein Bild, das mit weicher Kante auf ein anderes gelegt wird. Wird je Bild geleert. */
const seite = () => memo('F seite', () => { const [p, c] = canvas(W, H); return { p, c }; });
/** Malt draw auf eine eigene Seite, schneidet mit maske(c) (destination-in) zu und legt sie ab */
export function mitMaske(ctx, draw, maske) {
  const { p, c } = seite();
  c.reset();
  c.setTransform(ctx.getTransform());
  c.save();
  draw(c);
  c.restore();
  c.save();
  c.globalCompositeOperation = 'destination-in';
  maske(c);
  c.restore();
  ctx.save();
  ctx.resetTransform();
  ctx.drawImage(p, 0, 0);
  ctx.restore();
}
/** Abendlicht über das ganze Bild (multiply): um (x, y) bleibt es hell, zum Rand hin wird es dunkler. hell, dunkel = Farben, mit denen malgenommen wird */
export function daemmer(ctx, key, [x, y, weit], hell, dunkel) {
  const p = memo(`F daemmer ${key}`, () => plate(W, H, (px, py) => Math.exp(-(((px - x) / weit) ** 2 + ((py - y) / (weit * 0.72)) ** 2)), [[0, dunkel], [1, hell]], { grain: 0, seed: 1 }));
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(p, 0, 0, W, H);
  ctx.restore();
}
/** Weicher Lauf der Kamera: ruhiger Start, langes Ausklingen, nie ein Reißschwenk */
export const gleit = (u) => { const v = clamp(u); return mix(s2(v), 1 - (1 - v) ** 2.4, 0.35 * s2(v)); };

/**
 * Die Kamera gleitet vom alten zum neuen Bild, das in Richtung (dx, dy) daneben liegt. saum = Breite der weichen Naht in px.
 * bruecke(ctx, u, [ax, ay], [bx, by], t) zeichnet das Ding, das beide verbindet, obenauf: a, b = Versatz des alten und des neuen Bilds. wand = Farbe eines dunklen Streifens (Mauer im Schnitt) in der Naht, breit = seine Breite
 */
export function schwenk({ dx = 0, dy = 0, lead = 0.6, dur = 1.3, saum = 520, bruecke = null, wand = null, breit = 90 }) {
  return {
    k: 'fn', lead, dur,
    fn(ctx, u, before, after, t) {
      if (u <= 0) return before(ctx);
      if (u >= 1) return after(ctx);
      const q = gleit(u);
      const [L, quer] = dx ? [W, Math.sign(dx)] : [H, Math.sign(dy)];
      const naht = wand ? 0 : Math.min(saum, L * 0.9) * Math.sin(Math.PI * q) ** 0.8;
      const luft = wand ? breit * Math.min(1, 6 * q, 6 * (1 - q)) : 0; // die Mauer liegt zwischen den Bildern
      const [ma, mb] = [-q * (L + luft), (1 - q) * (L + luft) - naht * (1 - q)];
      const a = dx ? [ma * quer, 0] : [0, ma * quer];
      const b = dx ? [mb * quer, 0] : [0, mb * quer];
      ctx.save();
      ctx.translate(...a);
      before(ctx);
      ctx.restore();
      const lege = (c) => { c.translate(...b); after(c); };
      if (naht > 2) {
        mitMaske(ctx, lege, (c) => {
          c.translate(...b);
          const v = quer > 0 ? [0, naht] : [L, L - naht];
          const g = dx ? c.createLinearGradient(v[0], 0, v[1], 0) : c.createLinearGradient(0, v[0], 0, v[1]);
          for (let i = 0; i <= 8; i++) g.addColorStop(i / 8, `rgba(0,0,0,${s2(i / 8)})`);
          c.fillStyle = g;
          c.fillRect(-2 * W, -2 * H, 5 * W, 5 * H);
        });
      } else {
        ctx.save(); // nur sein eigenes Feld, nicht was es über den Rand hinaus malt
        ctx.beginPath();
        ctx.rect(b[0], b[1], W, H);
        ctx.clip();
        lege(ctx);
        ctx.restore();
      }
      if (wand && luft > 0) {
        const x = quer > 0 ? b[0] - luft : b[0] + W;
        form(ctx, kasten(x - 1, -10, luft + 2, H + 20), wand[0], sh(x, 0, x + luft * 0.5, 0, wand[1], 0.85), sh(x + luft, 0, x + luft * 0.5, 0, wand[2], 0.85));
      }
      bruecke?.(ctx, u, a, b, t);
    },
  };
}

/** Unregelmäßiger Umriss, der von (x, y) aus wächst: eine Lache, ein Fleck. n Zipfel aus seed. flach < 1 = liegt am Boden */
export function lachenrand(x, y, r, { seed = 5, flach = 1, unruhe = 0.2, t = 0, n = 26 } = {}) {
  const w = wuerfel(`lache ${seed}`, 700 + seed, n);
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * TAU;
    const rr = r * (1 + unruhe * (w[i] * 2 - 1) + 0.03 * Math.sin(t * 2 + i));
    return [x + rr * Math.cos(a), y + rr * flach * Math.sin(a)];
  });
}
/** Aus einem Fleck in A läuft das neue Bild über den Schirm. von = [x, y, r, flach] in A · kante = Farbe des Saums · davor(ctx, u, t) */
export function lachenwisch({ von, lead = 0.5, dur = 1.1, seed = 5, kante = '#cfe0ff', unruhe = 0.22, sinkt = 0, tint = null }) {
  return {
    k: 'fn', lead, dur,
    fn(ctx, u, before, after, t) {
      if (u <= 0) return before(ctx);
      if (u >= 1) return after(ctx);
      const [x, y, r, flach] = von(t);
      const q = s2(u) ** 1.35;
      ctx.save();
      ctx.translate(0, -sinkt * s2(u));
      before(ctx);
      ctx.restore();
      const weit = 2350;
      const rand = lachenrand(mix(x, W / 2, q), mix(y, H / 2, q), mix(r, weit, q), { seed, flach: mix(flach, 1, s2(lin(0, 0.75, u))), unruhe: unruhe * mix(1, 0.5, q), t });
      const da = s2(lin(0, 0.16, u));
      ctx.save();
      ctx.globalAlpha *= da;
      ctx.beginPath();
      blob(ctx, rand, { k: 0.9 });
      ctx.clip();
      after(ctx);
      if (tint) flaeche(ctx, tint, 0.6 * (1 - s2(lin(0.1, 0.8, u))));
      ctx.restore();
      if (kante) {
        ctx.save();
        Object.assign(ctx, { strokeStyle: rgba(kante, 0.75 * da * (1 - lin(0.7, 1, u))), lineWidth: 5 });
        ctx.beginPath();
        blob(ctx, rand, { k: 0.9 });
        ctx.stroke();
        ctx.restore();
      }
    },
  };
}

/** Ein Balken schwingt um `um` = [x, y] von Winkel von nach bis (rad), was er überstrichen hat, zeigt das neue Bild. balken(c, laenge) zeichnet ihn, liegend nach rechts, Ursprung im Drehpunkt */
export function drehwisch({ um, von, bis, balken, lead = 0.5, dur = 1.1 }) {
  return {
    k: 'fn', lead, dur,
    fn(ctx, u, before, after, t) {
      if (u <= 0) return before(ctx);
      if (u >= 1) return after(ctx);
      const q = q4(u) * 0.6 + s2(u) * 0.4;
      const w = mix(von, bis, q);
      before(ctx);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(...um);
      const n = 14;
      for (let i = 0; i <= n; i++) { const a = mix(von, w, i / n); ctx.lineTo(um[0] + 3600 * Math.cos(a), um[1] + 3600 * Math.sin(a)); }
      ctx.closePath();
      ctx.clip();
      after(ctx);
      ctx.restore();
      ctx.save();
      ctx.translate(...um);
      ctx.rotate(w);
      balken(ctx, 3000, t);
      ctx.restore();
    },
  };
}

// ════ Wetter ════
/** Regen: schräge Striche, vorn länger. n = wie viele, a = wie hell */
export function regen(ctx, t, { n = 130, a = 0.3, farbe = '#cfdcff', lang = 46, seed = 3, schraeg = 0.12, tempo = 1500 } = {}) {
  const w = wuerfel(`regen ${seed}`, 900 + seed, n * 3);
  ctx.save();
  ctx.lineCap = 'round';
  for (const nah of [0, 1]) {
    ctx.beginPath();
    for (let i = nah; i < n; i += 2) {
      const [r0, r1, r2] = [w[i * 3], w[i * 3 + 1], w[i * 3 + 2]];
      const v = tempo * (0.7 + 0.5 * r2) * (nah ? 1.25 : 0.85);
      const y = ((r1 * 1300 + t * v) % 1300) - 110;
      const x = r0 * 2200 - 100 - y * schraeg;
      const l = lang * (0.6 + 0.8 * r2) * (nah ? 1.4 : 0.8);
      ctx.moveTo(x, y);
      ctx.lineTo(x - l * schraeg, y + l);
    }
    ctx.strokeStyle = rgba(farbe, a * (nah ? 1 : 0.6));
    ctx.lineWidth = nah ? 2.6 : 1.7;
    ctx.stroke();
  }
  ctx.restore();
}
/** Ringe, wo Tropfen auf nasse Fläche treffen. feld = [x0, y0, x1, y1], gross(y) = Größe je Höhe */
export function ringe(ctx, t, [x0, y0, x1, y1], { n = 26, a = 0.4, farbe = '#cfdcff', flach = 0.32, gross = () => 26, seed = 1 } = {}) {
  const w = wuerfel(`ringe ${seed}`, 950 + seed, n * 3);
  ctx.save();
  ctx.lineWidth = 2;
  for (let i = 0; i < n; i++) {
    const lauf = t * (0.9 + 0.5 * w[i * 3 + 2]) + w[i * 3] * 9;
    const [k, u] = [Math.floor(lauf), lauf % 1];
    const px = x0 + (x1 - x0) * ((w[i * 3] + k * 0.618) % 1);
    const py = y0 + (y1 - y0) * ((w[i * 3 + 1] + k * 0.382) % 1);
    const r = gross(py) * (0.15 + 0.85 * xo(u * 0.8));
    ctx.strokeStyle = rgba(farbe, a * (1 - u) ** 1.4 * Math.min(1, u * 9));
    ctx.beginPath();
    ctx.ellipse(px, py, r, r * flach, 0, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();
}

// ════ 5.21, 5.22 · die Tribüne ════
export const FLUT = [960, 300, 60]; // Naht von Station E: rundes Licht, Grund #14183f
const NACHT = '#14183f';
const tribuenenhimmel = () => memo('F tribuene himmel', () => plate(W + 200, H + 200, (x, y) => {
  const d = Math.hypot((x - 1060) / 900, (y - 400) / 620);
  return 0.2 + 0.66 * Math.exp(-((d * 1.35) ** 1.5));
}, [[0, '#080b26'], [0.2, NACHT], [0.5, '#2c3080'], [0.78, '#5a57a6'], [1, '#a9905f']], { grain: 0.3, seed: 501 }));
const REIHEN = [[474, 168], [546, 198], [634, 234], [742, 278], [872, 332]]; // [Fuß y, Größe] von hinten nach vorn
const PUBLIKUM = [
  ['indigo', 'light', 'short', '#2a1a2a'], ['slate', 'deep', 'curl', '#120f24'], [['#1d4a5c', '#ffd98f', '#0c2433'], 'tan', 'bob', '#3a2230'], [['#4a4a8c', '#ffdf9c', '#22224e'], 'brown', 'bun', '#0c1132'],
  ['indigo', 'tan', 'curl', '#5a3a2c'], [['#2f5a6a', '#ffdf9c', '#12303c'], 'light', 'bun', '#6a4a3a'], [['#394a7a', '#ffd67a', '#161e44'], 'deep', 'short', '#0c1132'], [['#5a4f86', '#ffe2b0', '#2a2250'], 'light', 'short', '#8a86a4'],
].map(([mantel, haut, haar, farbe]) => ({ look: dress(mantel, haut, { hair: farbe }), hair: haar }));
const zuschauer = (i, s, g) => art(`F zuschauer ${i} ${s} ${g}`, 0.62 * g, 1.02 * g, (c) => {
  const w = PUBLIKUM[i];
  personF(c, 0.31 * g, 0.98 * g, g, { look: w.look, hair: w.hair, sit: 1, turn: 0.35 * ((i * 7) % 5 - 2) / 2, nod: 0.1, l: s > 0 ? 0.25 : 1, r: s > 0 ? 1 : 0.25, shade: 0.7 });
}, 1.3);

/** Eine Sprechblase aus Licht, Ursprung in der Mitte, b breit. zeichen = was darin steht: 0 Striche, 1 ?, 2 ! · an 1..0 = sie leuchtet noch */
function blase(c, b, farbe, art3, an, spiegel) {
  const h = b * 0.62;
  halo(c, 0, 0, b * 1.15, farbe, 0.55 * an);
  const hell = stufe('#4a4c94', farbe, an, 8);
  form(c, [[spiegel * b * 0.1, h * 0.36], [spiegel * b * 0.3, h * 0.84], [spiegel * b * 0.36, h * 0.3]], hell, sh(b * 0.3, h * 0.9, b * 0.2, h * 0.4, stufe('#2a2c6c', '#c98f4a', an, 8), 0.5));
  form(c, rund(-b / 2, -h / 2, b, h, h * 0.42),
    hell, sh(-b * 0.4, -h * 0.6, b * 0.1, h * 0.1, stufe('#6d6fb4', '#fffdf0', an, 8), 0.85), sh(b * 0.4, h * 0.7, 0, 0, stufe('#2a2c6c', '#c98f4a', an, 8), 0.45));
  const tinte = stufe('#23265e', '#4a3a6a', an, 8);
  if (art3 === 0) for (const [y, l] of [[-0.18, 0.62], [0.04, 0.5], [0.24, 0.3]]) form(c, rund(-b * 0.32, y * h - b * 0.025, b * l, b * 0.05, b * 0.025), tinte);
  else type(c, art3 === 1 ? '?' : '!', 0, h * 0.3, { size: h * 0.86, align: 'center', color: tinte });
}
const BLASEN = [ // [x, y, Breite, Farbe, Inhalt, Spiegel, Phase]
  [300, 210, 210, '#ffd98a', 0, 1, 0.2], [560, 330, 150, '#f3e6ff', 2, -1, 1.4], [520, 110, 180, '#ffe9b8', 1, 1, 2.2], [760, 190, 170, '#c9c2ff', 0, 1, 3.6], [1200, 160, 230, '#ffe1a0', 0, -1, 0.9], [1410, 300, 160, '#d8d2ff', 1, 1, 2.9],
  [1650, 180, 200, '#ffd07a', 2, -1, 4.4], [120, 390, 150, '#cfc6ff', 1, 1, 5.2], [1780, 390, 170, '#ffeec4', 0, 1, 0.5], [860, 60, 130, '#ffd98a', 2, 1, 1.9], [1560, 60, 150, '#efe6ff', 0, -1, 3.2],
];
/** Wo Blase i nach dem Fall liegt */
const LIEGT = (i) => [BLASEN[i][0] + 30 * Math.sin(i * 3.1), 962 + ((i * 53) % 90)];
export const LACHE = [980, 1000, 210, 0.24]; // die Lache in der Mitte, aus ihr läuft die Kreuzung

/** an 0..1 = das Flutlicht geht an (0 = nur die runde Lampe auf #14183f) · steht 0..1 = die Skeptikerfigur steht auf · frage 0..1 = ihre eine Blase geht auf · fall = Sekunden, seit die Blasen fallen · still 0..1 */
export function tribuene(ctx, t, cam, { an = 1, steht = 0, fall = -1, still = 0, frage = 0 }) {
  layer(ctx, cam, 0.3, (c) => {
    c.drawImage(tribuenenhimmel(), -100, -100);
    form(c, [[952, 300], [968, 300], [978, 480], [942, 480]], '#23286a', sh(942, 0, 962, 0, '#8a84c0', 0.6));
    form(c, [[960 - 30, 330], [990, 330], [1420, 620], [500, 620]], null, sh(960, 300, 960, 640, '#ffe0a0', 0.26 * (1 - 0.35 * still)));
  });
  layer(ctx, cam, 0.9, (c) => {
    REIHEN.forEach(([y, g], r) => {
      const oben = y - g * 0.3;
      form(c, kasten(-300, oben, W + 600, g * 0.6), stufe('#1b1f58', '#23286a', r / 4), sh(960, oben - 60, 960, oben + 60, '#7f78b8', 0.4), sh(-200, 0, 700, 0, '#0c1038', 0.75), sh(2120, 0, 1220, 0, '#0c1038', 0.75));
      form(c, kasten(-300, oben, W + 600, Math.max(5, g * 0.035)), '#5a559c', sh(960, 0, 200, 0, '#ffd9a0', 0.85), sh(960, 0, 1720, 0, '#ffd9a0', 0.85));
      const schritt = g * 0.47;
      const n = Math.ceil((W + 260) / schritt);
      const w = wuerfel(`tribuene ${r}`, 520 + r, n + 2);
      const skeptisch = r === 3 ? Math.round((1236 + 130) / schritt) : -1;
      for (let i = 0; i < n; i++) {
        const x = -130 + i * schritt + (r % 2) * schritt * 0.5;
        if (i === skeptisch) continue;
        if (w[i] > 0.93) continue;
        const wer = Math.floor(w[i] * 97) % PUBLIKUM.length;
        const redet = 1 - still;
        const [wx, wy] = [g * 0.012 * Math.sin(t * (1.6 + w[i]) + i) * (0.3 + redet), -g * 0.018 * Math.abs(Math.sin(t * (2.1 + 1.7 * w[i + 1]) + i * 2)) * redet];
        c.drawImage(zuschauer(wer, x < 960 ? 1 : -1, g), x - 0.31 * g + wx, y - 0.98 * g + wy, 0.62 * g, 1.02 * g);
      }
      if (r === 3) {
        const x = 1236;
        halo(c, x, y - g * 0.7, g * 1.5, '#ffe0a0', 0.5 * steht);
        personF(c, x, y + 4, g * 1.08, { t, look: SKEPSIS.look, hair: SKEPSIS.hair, sit: 1 - steht, turn: mix(-0.4, 0, steht), l: 1, r: 0.35, shade: 0.55, arms: 'down', nod: 0.15 * steht });
      }
    });
    // Laufbahn davor, nass vom Regen
    form(c, kasten(-300, 892, W + 600, 400), '#1c205c', sh(960, 880, 960, 1060, '#5a57a6', 0.55), sh(-200, 0, 760, 0, '#0c1038', 0.8), sh(2120, 0, 1160, 0, '#0c1038', 0.8));
    for (const y of [936, 1010]) form(c, kasten(-300, y, W + 600, 7), rgba('#a9a4dc', 0.3));
    halo(c, 960, 990, 620, '#ffe0a0', 0.4, { flat: 0.22 });
    form(c, oval(LACHE[0], LACHE[1], LACHE[2] * 1.2, LACHE[2] * LACHE[3] * 1.3), '#2c3282', sh(960, 960, 960, 1040, '#ffe6b0', 0.6));
  });
  // Die Blasen schwirren, dann fällt eine nach der anderen herunter und zerfließt am Boden
  layer(ctx, cam, 1.1, (c) => {
    BLASEN.forEach(([x, y, b, farbe, was, spiegel, ph], i) => {
      const los = fall - i * 0.07;
      const [sx, sy] = [x + 46 * Math.sin(t * 1.5 + ph) + 16 * Math.sin(t * 3.7 + ph * 2), y + 34 * Math.cos(t * 1.9 + ph * 1.7)];
      const [zx, zy] = LIEGT(i);
      if (los <= 0) {
        scaled(c, sx, sy, 1 + 0.05 * Math.sin(t * 5 + ph), (q) => blase(q, b, farbe, was, 1, spiegel), 0.09 * Math.sin(t * 2.3 + ph));
        return;
      }
      const dauer = 0.74;
      const u = clamp(los / dauer);
      const auf = s2(lin(dauer, dauer + 0.3, los));
      const [px, py] = [mix(sx, zx, u), mix(sy, zy, u * u)];
      if (auf < 1) {
        c.save();
        c.translate(px, py);
        c.scale(1 + 0.7 * auf, 1 - 0.84 * auf);
        scaled(c, 0, 0, 1, (q) => blase(q, b, farbe, was, 1 - 0.6 * u, spiegel), 0.5 * u * spiegel * (1 - auf));
        c.restore();
      }
      if (auf > 0) {
        halo(c, zx, zy, b * 0.95, farbe, 0.6 * auf * (1 - 0.3 * still), { flat: 0.24 });
        form(c, oval(zx, zy, b * 0.52 * auf, b * 0.1 * auf), rgba(farbe, 0.55), sh(zx, zy - 14, zx, zy + 20, '#fffbe8', 0.5));
      }
    });
  });
  if (frage > 0) layer(ctx, cam, 0.9, (c) => { // die eine Frage, die übrig bleibt
    c.save();
    c.translate(1262, 414 + 4 * Math.sin(t * 1.8));
    c.scale(frage, frage);
    c.translate(66, -112);
    halo(c, 0, 0, 380, '#ffe0a0', 0.6);
    form(c, [[-96, 50], [-66, 116], [-20, 50]], '#ffe9b8');
    form(c, rund(-196, -84, 392, 156, 62), '#ffe9b8', sh(-170, -100, 60, 30, '#fffdf0', 0.85), sh(196, 90, 40, 0, '#d99a5c', 0.45));
    type(c, 'CHINA?', 0, 32, { size: 112, align: 'center', color: '#2a2560' });
    c.restore();
  });
  if (an < 1) flaeche(ctx, NACHT, 1 - an);
  const [lx, ly, lr] = FLUT;
  const [px, py] = [mix(lx, imBild(cam, 0.3, lx, ly)[0], an), mix(ly, imBild(cam, 0.3, lx, ly)[1], an)];
  halo(ctx, px, py, lr * mix(4.2, 9, an), P.g2, mix(0.55, 0.7, an));
  form(ctx, kreis(px, py, lr * (1 + 0.12 * an)), rgba('#2a2f78', an));
  form(ctx, kreis(px, py, lr), '#ffe9a6', sh(px - lr, py - lr, px + lr * 0.4, py + lr * 0.4, '#fffdf0', 0.9), sh(px + lr, py + lr, px, py, P.g2, 0.7));
}

/** Übergang 5.20 → 5.21. Einzusetzen in scenes/s5a.mjs: { id: R('"The planet gets'), draw: zitat, out: nahtEF }. Beide Bilder zeigen an der Naht dasselbe: die runde Lampe auf #14183f. */
export const nahtEF = { // die Ziegelwand sinkt weg, die Lampe bleibt stehen, dahinter sitzt schon die Menge
  k: 'fn', lead: 0.44, dur: 1.0,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const kante = 384; // Oberkante der Wand
    const tief = 720 * (0.45 * u ** 1.8 + 0.55 * s2(u));
    after(ctx);
    ctx.save();
    ctx.globalAlpha *= 1 - s2(lin(0.05, 0.6, u));
    ctx.beginPath();
    ctx.rect(-60, -60, W + 120, kante + 60 + tief);
    ctx.clip();
    before(ctx);
    ctx.restore();
    if (u > 0.62) return undefined;
    ctx.save();
    ctx.globalAlpha *= 1 - s2(lin(0.22, 0.62, u)); // sie wird im Sinken Nacht
    ctx.beginPath();
    ctx.rect(-60, kante + tief, W + 120, H);
    ctx.clip();
    ctx.translate(0, tief);
    before(ctx);
    ctx.restore();
    return undefined;
  },
};

// ════ 5.23 · die Kreuzung ════
/** Punkt im Raum mit der Drehung der Kamera um ihren Drehpunkt */
export const im = (S, x, y, z) => { const [tx, tz] = S.turn(x, z); return S.pt(tx, y, Math.max(1 - S.d, tz)); };
const eck = (S, punkte, y = 0) => punkte.map(([x, z]) => im(S, x, y, z));
const STR = 11; // halbe Straßenbreite in m
/** Lichtpfütze vor einem Auto und Regencape eines Rollers, einmal gemalt: an der Kreuzung stehen hundert davon */
const lichtfleck = () => art('F lichtfleck', 200, 200, (c) => halo(c, 100, 100, 100, '#ffc05c', 0.62), 1);
const umhang = (cape) => art(`F umhang ${cape[0]}`, 96, 136, (c) => {
  const k = 80;
  const [fx, fy] = [48, 144];
  form(c, (q) => blob(q, [[fx - 0.46 * k, fy - 0.36 * k, 1], [fx - 0.3 * k, fy - 1.2 * k], [fx, fy - 1.42 * k], [fx + 0.3 * k, fy - 1.2 * k], [fx + 0.46 * k, fy - 0.36 * k, 1], [fx, fy - 0.24 * k]]), cape[0], sh(fx - 0.5 * k, fy - 1.5 * k, fx + 0.1 * k, fy - 0.7 * k, cape[1], 0.6));
  form(c, kreis(fx, fy - 1.52 * k, 0.17 * k), '#dfe3f6', sh(fx + 0.2 * k, fy - 1.4 * k, fx, fy - 1.6 * k, '#6a72ac', 0.8));
}, 1);
/** Ein Auto als flacher Körper im Raum. (x, z) Mitte, w Fahrtrichtung in rad (0 = nach +x), l Länge */
function wagen(c, S, x, z, w, f, l = 4.5, licht = 1) {
  const [co, si] = [Math.cos(w), Math.sin(w)];
  const ort = (a, b) => [x + a * co - b * si, z + a * si + b * co];
  const b = l * 0.205;
  const ring = (a0, a1, bb, r) => [[a1 - r, -bb], [a1, -bb + r], [a1, bb - r], [a1 - r, bb], [a0 + r, bb], [a0, bb - r], [a0, -bb + r], [a0 + r, -bb]].map(([p, q]) => ort(p, q));
  const unten = ring(-l / 2, l / 2, b, 0.35);
  const koerper = (umriss, y0, y1, seite2, dach, extra) => {
    const [A, B] = [eck(S, umriss, y0), eck(S, umriss, y1)];
    form(c, [...hulle([...A, ...B])], seite2);
    form(c, B, dach, extra);
  };
  form(c, eck(S, ring(-l / 2 - 0.25, l / 2 + 0.25, b + 0.25, 0.4), 0.01), 'rgba(6,8,32,.55)');
  const k = S.k(z);
  if (licht > 0) for (const s of [-1, 1]) {
    const [p, q] = [im(S, ...((v) => [v[0], 0, v[1]])(ort(l / 2 + 2.6, s * b * 0.62))), im(S, ...((v) => [v[0], 0, v[1]])(ort(l / 2 + 0.3, s * b * 0.62)))];
    const r = 2.3 * k;
    c.save();
    c.globalAlpha *= licht;
    c.drawImage(lichtfleck(), (p[0] + q[0]) / 2 - r, (p[1] + q[1]) / 2 - r * 0.5, 2 * r, r);
    c.restore();
  }
  koerper(unten, 0.25, 0.86, f[1], f[0]);
  koerper(ring(-l * 0.36, l * 0.2, b * 0.86, 0.3), 0.86, 1.42, '#141a48', f[2]);
  for (const s of [-1, 1]) {
    const [v, h] = [ort(l / 2 + 0.02, s * b * 0.68), ort(-l / 2 - 0.02, s * b * 0.7)];
    const r = Math.max(1.6, 0.17 * k);
    form(c, kreis(...im(S, v[0], 0.62, v[1]), r), '#fff6d8');
    form(c, kreis(...im(S, h[0], 0.66, h[1]), r * 0.85), '#d8843c');
  }
}
/** Konvexe Hülle, für die Seitenflächen eines Körpers */
export function hulle(p) {
  const q = [...p].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const kreuz = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const halb = (liste) => { const s = []; for (const v of liste) { while (s.length > 1 && kreuz(s.at(-2), s.at(-1), v) <= 0) s.pop(); s.push(v); } s.pop(); return s; };
  return [...halb(q), ...halb(q.reverse())];
}
const LACK = [['#dfe2f2', '#9aa0cc', '#c7cbe6'], ['#38437f', '#1e2658', '#4a56a0'], ['#8f97c8', '#565e9c', '#a9b0da'], ['#2c5566', '#163442', '#3f6f82'], ['#cdbf9f', '#8f7f78', '#e2d6b8'], ['#5b4f8c', '#352c62', '#7468a8'], ['#1c2354', '#10153a', '#2c3678']];
const CAPES = [['#5a6cc0', '#c9d4ff'], ['#3d7f8c', '#c6f0f0'], ['#7a68b4', '#e2d6ff'], ['#b9b2d8', '#ffffff'], ['#33407c', '#9fb0ee'], ['#8a7a9c', '#f0e2f0']];
/** Ein Roller mit Regencape. Er schaut in Richtung w */
function roller(c, S, x, z, w, cape, t, i) {
  const [fx, fy] = im(S, x, 0, z);
  const k = S.k(z);
  const [vx, vy] = im(S, x + Math.cos(w), 0, z + Math.sin(w));
  const [ux, uy] = [(vx - fx) / k, (vy - fy) / k];
  form(c, oval(fx, fy, 0.62 * k, 0.3 * k), 'rgba(6,8,32,.5)');
  form(c, [[fx - ux * 0.8 * k - 0.1 * k, fy - uy * 0.8 * k], [fx + ux * 0.9 * k - 0.1 * k, fy + uy * 0.9 * k], [fx + ux * 0.9 * k + 0.1 * k, fy + uy * 0.9 * k - 0.7 * k], [fx - ux * 0.8 * k + 0.1 * k, fy - uy * 0.8 * k - 0.4 * k]], '#10153c');
  const wank = 0.03 * k * Math.sin(t * 1.3 + i);
  c.drawImage(umhang(cape), fx - 0.6 * k + wank * 0.6, fy - 1.8 * k, 1.2 * k, 1.7 * k);
  form(c, kreis(fx + ux * 0.86 * k, fy + uy * 0.86 * k - 0.62 * k, 0.09 * k), uy > 0 ? '#fff6d8' : '#d8843c');
}
const kreuzungsboden = () => memo('F kreuzungsboden', () => plate(W + 200, H + 200, (x, y) => 0.2 + 0.4 * Math.exp(-(Math.hypot((x - 1060) / 900, (y - 640) / 460) ** 2)) + 0.16 * lin(500, 0, y), [[0, '#0e1342'], [0.35, '#1c2466'], [0.7, '#3a4394'], [1, '#6a6fc0']], { grain: 0.32, seed: 531 }));
const HAEUSER = [ // [x0, x1, z, Tiefe, Höhe, Ton, Schildfarbe]
  [-60, -36, 20, 22, 44, 0, '#ffcf7a'], [-35, -14.5, 17, 40, 60, 1, '#9fe0d8'], [14.5, 35, 17, 40, 56, 2, '#ffb87a'], [36, 64, 20, 20, 48, 0, '#d8c2ff'],
];
/** hell 0..1 = Ampellicht der Querstraße · fahrt = Zeit des Querverkehrs · du = Figur auf der Insel */
export function kreuzung(ctx, t, S, { fahrt = t }) {
  ctx.drawImage(kreuzungsboden(), -100, -100);
  // Gehwege an den vier Ecken
  for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
    const e = [[sx * STR, sz * 70], [sx * STR, sz * (STR + 3)], [sx * (STR + 0.9), sz * (STR + 0.9)], [sx * (STR + 3), sz * STR], [sx * 90, sz * STR], [sx * 90, sz * 70]].map(([x, z]) => [x, Math.max(z, -34)]);
    form(ctx, eck(S, e, 0), '#0c113c');
    form(ctx, eck(S, e, 0.25), '#2b3180', sh(960, 1100, 960, 300, '#5458a8', 0.55), sz > 0 && ((c) => { for (const [x0, x1, z, , , , schild] of HAEUSER) { const p = im(S, (x0 + x1) / 2, 0, z - 5); halo(c, p[0], p[1], 15 * S.k(z), schild, 0.6, { flat: 0.5 }); } }));
  }
  // Häuser drüben: nasse Fassaden mit Fensterzeilen und Leuchtbändern
  for (const [x0, x1, z, tief, h, ton, schild] of HAEUSER) {
    if (tief > 30) { // die Wand zur Straße hin
      const x = x0 < 0 ? x1 : x0;
      const wand = [im(S, x, 0, z), im(S, x, 0, z + tief), im(S, x, h, z + tief), im(S, x, h, z)];
      form(ctx, wand, '#171d58', sh(wand[0][0], wand[0][1], wand[0][0], wand[0][1] - 300, schild, 0.3));
      for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) if ((i * 5 + j * 3) % 4) form(ctx, [[0.2, 0], [0.8, 0], [0.8, 1], [0.2, 1]].map(([p, q]) => im(S, x, 5.6 + j * 3.4 + q * 2, z + ((i + p) / 8) * tief)), (i + j) % 3 ? '#4a529e' : '#e8b96c');
    }
    const fl = [im(S, x0, 0, z), im(S, x1, 0, z), im(S, x1, h, z), im(S, x0, h, z)];
    form(ctx, fl, ['#232a72', '#2b2f7c', '#1f2a68'][ton], sh(fl[0][0], fl[0][1], fl[0][0], fl[0][1] - 420, '#6a6cc0', 0.7), sh(fl[1][0], 0, fl[0][0], 0, '#0e1342', 0.5));
    const w = wuerfel(`haus ${x0}`, 540 + Math.round(x0 + 70), 160);
    for (let j = 0; j < 7; j++) for (let i = 0; i < 9; i++) {
      const v = w[(j * 9 + i) % 160];
      const [a, b] = [im(S, mix(x0, x1, (i + 0.2) / 9), 5.6 + j * 3.4, z), im(S, mix(x0, x1, (i + 0.8) / 9), 7.6 + j * 3.4, z)];
      if (a[1] < -20) continue;
      form(ctx, [[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]], v > 0.62 ? '#ffd88c' : v > 0.4 ? '#7f86d0' : '#161c54');
    }
    const [a, b] = [im(S, x0 + 1, 3.0, z), im(S, x1 - 1, 4.7, z)];
    form(ctx, rund(a[0], b[1], b[0] - a[0], a[1] - b[1], 6), schild, sh(a[0], a[1], a[0], b[1], '#8a5a4a', 0.4));
    halo(ctx, (a[0] + b[0]) / 2, a[1] + 16, (b[0] - a[0]) * 0.8, schild, 0.5, { flat: 0.45 });
    // Spiegelung im nassen Asphalt
    const sp = im(S, (x0 + x1) / 2, 0, z - 8);
    halo(ctx, sp[0], sp[1] + 20, (b[0] - a[0]) * 0.62, schild, 0.34, { flat: 0.8 });
  }
  const weiss = '#c9cdee';
  for (const s of [-1, 1]) for (let i = -8; i <= 8; i++) {
    const a = i * 1.28;
    form(ctx, eck(S, [[a - 0.34, s * 12.6], [a + 0.34, s * 12.6], [a + 0.34, s * 17], [a - 0.34, s * 17]], 0.01), rgba(weiss, 0.86));
    form(ctx, eck(S, [[s * 12.6, a - 0.34], [s * 17, a - 0.34], [s * 17, a + 0.34], [s * 12.6, a + 0.34]], 0.01), rgba(weiss, 0.86));
  }
  for (const s of [-1, 1]) for (const b of [-7.4, -3.7, 3.7, 7.4]) for (let i = 0; i < 5; i++) {
    const z0 = s * (19 + i * 5);
    if (z0 < -30) continue;
    form(ctx, eck(S, [[b - 0.09, z0], [b + 0.09, z0], [b + 0.09, z0 + s * 2.6], [b - 0.09, z0 + s * 2.6]], 0.01), rgba(weiss, 0.5));
    form(ctx, eck(S, [[z0, b - 0.09], [z0 + s * 2.6, b - 0.09], [z0 + s * 2.6, b + 0.09], [z0, b + 0.09]], 0.01), rgba(weiss, 0.5));
  }
  for (const s of [-1, 1]) form(ctx, eck(S, [[-0.16, s * 18.4], [0.16, s * 18.4], [0.16, s * 60], [-0.16, s * 60]].map(([x, z]) => [x, Math.max(z, -32)]), 0.01), rgba('#ffd98a', 0.8));
  // Mittelinsel, auf ihr stehst du
  form(ctx, eck(S, circlePts(0, -14.8, 1.9, 30), 0), '#0c113c');
  form(ctx, eck(S, circlePts(0, -14.8, 1.9, 30), 0.28), '#7a7ec8', sh(960, 900, 960, 600, '#b9b6e4', 0.5));
  // Alles, was steht und fährt, von hinten nach vorn
  const dinge = [];
  const r = wuerfel('kreuzung', 555, 400);
  let n = 0;
  for (const [bahn, s] of [[1.9, -1], [5.6, -1], [9.2, -1], [-1.9, 1], [-5.6, 1], [-9.2, 1]]) { // sie warten: vorn Richtung Norden, hinten zu uns
    const breite = Math.abs(bahn);
    for (let i = 0; i < 4; i++) {
      const z = s * (22.6 + i * 5.9 + r[n++] * 0.7);
      if (z < -33) continue;
      const f = LACK[Math.floor(r[n++] * LACK.length)];
      if (breite < 8) dinge.push([z, (c) => wagen(c, S, bahn, z, s < 0 ? Math.PI / 2 : -Math.PI / 2, f, 4.5, 0.8)]);
    }
    for (let i = 0; i < (breite > 8 ? 12 : 4); i++) {
      const [px, pz] = [bahn + (r[n++] - 0.5) * 2.9, s * (18.6 + (breite > 8 ? i * 1.1 : r[n++] * 1.2))];
      const cape = CAPES[Math.floor(r[n++] * CAPES.length)];
      const j = n;
      dinge.push([pz, (c) => roller(c, S, px, pz, s < 0 ? Math.PI / 2 : -Math.PI / 2, cape, t, j)]);
    }
  }
  for (const [bahn, s] of [[-1.9, 1], [-5.6, 1], [1.9, -1], [5.6, -1]]) for (let i = 0; i < 8; i++) { // der Querverkehr fließt
    const x = s * (((i * 13.4 + r[(n += 1)] * 4 + fahrt * 8.4) % 107) - 53);
    const f = LACK[Math.floor(r[(n += 1)] * LACK.length)];
    dinge.push([bahn, (c) => wagen(c, S, x, bahn, s > 0 ? 0 : Math.PI, f, 4.5, 1)]);
  }
  for (const [bahn, s] of [[-9.2, 1], [9.2, -1]]) for (let i = 0; i < 9; i++) {
    const x = s * (((i * 10.8 + r[(n += 1)] * 6 + fahrt * 6.2) % 97) - 48);
    const cape = CAPES[Math.floor(r[(n += 1)] * CAPES.length)];
    dinge.push([bahn, (c) => roller(c, S, x, bahn, s > 0 ? 0 : Math.PI, cape, t, i)]);
  }
  dinge.push([-14.8, (c) => {
    const [x, y] = im(S, 0, 0.28, -14.8);
    const k = S.k(S.turn(0, -14.8)[1]);
    halo(c, x, y, 2.6 * k, '#ffe0a0', 0.55, { flat: 0.5 });
    personF(c, x, y, 1.85 * k, { t, back: 1, hood: 1, look: LOOK.yellow, l: 1, r: 1 });
  }]);
  for (let i = 0; i < 26; i++) { // Leute mit Capes und Kapuzen an den Ecken, sie warten auch
    const [sx, sz] = [[-1, 1], [1, 1], [-1, -1], [1, -1]][i % 4];
    const [x, z] = [sx * (STR + 1.6 + r[(n += 1)] * 9), sz * (STR + 1.8 + r[(n += 1)] * 6)];
    const farbe = ['#3a4694', '#2f6474', '#6a5aa4', '#25306e'][i % 4];
    if (z < -26) continue;
    dinge.push([z, (c) => { const [px, py] = im(S, x, 0.25, z); const g = 1.75 * S.k(S.turn(x, z)[1]); c.drawImage(art(`F wartet ${i}`, 96, 150, (q) => personF(q, 48, 144, 134, { t: i, look: dress([farbe, '#ffdca0', '#141a4a'], ['light', 'tan', 'deep'][i % 3]), hood: i % 3 ? 1 : 0, back: sz < 0 ? 1 : 0, l: 0.6, r: 0.6 }), 1.2), px - (48 / 134) * g + 0.012 * g * Math.sin(t + i), py - (144 / 134) * g, (96 / 134) * g, (150 / 134) * g); }]);
  }
  // Ampelmasten an den Ecken: Querbalken über der Fahrbahn, Leuchtscheibe für die Wartenden bernsteinfarben
  for (const [mx, mz, dir] of [[12.6, 19, -1], [-12.6, -19, 1]]) dinge.push([mz, (c) => {
    const k = S.k(S.turn(mx, mz)[1]);
    strich(c, [im(S, mx, 0, mz), im(S, mx, 7, mz), im(S, mx + dir * 9, 7, mz)], '#0c113c', 0.3 * k);
    for (const [q, col] of [[4.2, '#ffc46a'], [8.4, '#ffc46a']]) {
      const [x, y] = im(S, mx + dir * q, 6.6, mz);
      form(c, rund(x - 0.95 * k, y - 0.4 * k, 1.9 * k, 0.8 * k, 0.2 * k), '#0c113c');
      halo(c, x + 0.55 * k, y, 2.4 * k, col, 0.8);
      form(c, kreis(x + 0.55 * k, y, 0.28 * k), '#ffe9b8');
      form(c, kreis(x - 0.05 * k, y, 0.24 * k), '#2c3470');
      form(c, kreis(x - 0.62 * k, y, 0.24 * k), '#2c3470');
    }
  }]);
  dinge.sort((a, b) => b[0] - a[0]);
  for (const [, malen] of dinge) malen(ctx);
  ringe(ctx, t, [60, 420, 1860, 1060], { n: 34, a: 0.35, flach: 0.55, gross: (y) => 12 + 22 * lin(400, 1080, y) });
  regen(ctx, t, { n: 170, a: 0.34 });
}

// ── der Bus vor der Linse ──
const bus = () => soft('F bus', 1900, 1500, (c) => {
  form(c, (q) => q.roundRect(30, 60, 1840, 1500, 70), '#2b3a86', sh(0, 40, 0, 420, '#8f9ae0', 0.6), sh(0, 1500, 0, 900, '#0a0e34', 0.9));
  for (let i = 0; i < 5; i++) form(c, (q) => q.roundRect(90 + i * 352, 220, 316, 470, 26), '#ffd68c', sh(0, 720, 0, 330, '#a8683c', 0.75), (q) => {
    for (const [dx, g] of [[80, 1], [210, 0.9]]) if ((i * 3 + dx) % 4 !== 1) form(q, (z) => { z.ellipse(90 + i * 352 + dx, 520, 46 * g, 56 * g, 0, 0, 7); z.roundRect(90 + i * 352 + dx - 84, 584, 168, 300, 60); }, '#2a2350');
  });
  form(c, kasten(30, 800, 1840, 60), '#dfe4ff');
}, 14);
export const buswisch = {
  k: 'fn', lead: 0.62, dur: 1.25,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const L = 1900;
    const nase = mix(-20, W + L + 20, 0.55 * u + 0.45 * s2(u));
    const mitte = nase - L / 2;
    if (mitte < W) before(ctx);
    ctx.save();
    ctx.beginPath();
    ctx.rect(-20, -20, mitte + 20, H + 40);
    ctx.clip();
    if (mitte > 0) after(ctx);
    ctx.restore();
    ctx.drawImage(bus(), nase - L, -190, L, 1500);
  },
};

// ════ 5.24 · auf Radhöhe ════
const FAHRTEN = [ // [Länge, Boden y, Mitte x am Anfang, Lack, Verzug in s, Beschleunigung px/s²]
  [560, 648, 640, 1, 0.55, 420], [600, 654, 1390, 3, 0.35, 460], [1010, 716, 250, 4, 1.0, 660], [1050, 726, 1500, 2, 0.75, 700],
];
export const NAH = { l: 2700, y: 934, x: 343 };
const autokoerper = (key, l, [hell, dunkel, licht], dichte = 1) => art(`F auto ${key}`, l * 1.04, l * 0.36, (c) => {
  c.translate(l * 0.52, l * 0.35);
  c.scale(l / 1000, l / 1000);
  const koerper = [[-484, -52, 1], [-499, -120], [-494, -196], [-440, -222], [-262, -290], [-60, -322], [110, -304], [296, -222], [430, -194], [488, -146], [499, -90], [482, -50, 1]];
  form(c, (q) => blob(q, koerper, { k: 0.8 }), hell, sh(0, -330, 0, -190, licht, 0.8), sh(0, -30, 0, -170, dunkel, 0.95), sh(-520, 0, -330, 0, dunkel, 0.5), sh(520, -120, 380, -150, '#fff3cf', 0.45));
  form(c, (q) => blob(q, [[-404, -214, 1], [-248, -272], [-60, -302], [92, -288], [262, -212, 1]], { k: 0.8 }), '#10164a', sh(-380, -300, 80, -200, '#8fa0e6', 0.6), sh(300, -200, 160, -240, '#ffd9a0', 0.4));
  form(c, [[-108, -304], [-90, -305], [-84, -210], [-104, -210]], hell);
  for (const x of [-96, 176, -330]) strich(c, [[x, -206], [x + (x > 100 ? 14 : 4), -70]], rgba(dunkel, 0.9), 4);
  strich(c, [[-476, -176], [300, -172], [470, -150]], rgba(licht, 0.6), 4);
  for (const x of [-40, 236]) form(c, rund(x - 56, -178, 44, 9, 4), dunkel);
  form(c, (q) => blob(q, [[424, -178, 1], [486, -146, 1], [440, -146, 1]]), '#fffbe2');
  form(c, rund(-497, -190, 40, 16, 7), '#e2924a');
  for (const x of [-312, 312]) form(c, kreis(x, -77, 82), '#080b2a');
  form(c, kasten(-226, -60, 452, 18), '#0b0f36');
}, dichte);
export function radseite(c, x, y, r, w) {
  c.save();
  c.translate(x, y);
  form(c, kreis(0, 0, r), '#0b0e30', sh(-r, -r, r * 0.2, r * 0.1, '#3a4288', 0.6));
  form(c, kreis(0, 0, r * 0.72), '#8f98cc', sh(-r * 0.7, -r * 0.7, r * 0.2, r * 0.2, '#f0f2ff', 0.85), sh(r * 0.7, r * 0.7, 0, 0, '#2a3070', 0.8));
  c.rotate(w);
  for (let i = 0; i < 5; i++) { c.rotate(TAU / 5); form(c, [[-r * 0.16, -r * 0.2], [r * 0.16, -r * 0.2], [r * 0.24, -r * 0.64], [-r * 0.24, -r * 0.64]], '#1a2060'); }
  form(c, kreis(0, 0, r * 0.16), '#dfe3fa');
  c.restore();
}
/** Ein Auto von der Seite, Mitte x, Boden y, l lang, fährt nach rechts. weg = gefahrene px (dreht die Räder) */
export function autoSeite(c, x, y, l, lack, { weg = 0, dichte = 1, licht = 1, nass = true, key = lack } = {}) {
  const r = 0.072 * l;
  const bild = autokoerper(`${key} ${Math.round(l)}`, l, LACK[lack], dichte);
  if (nass) {
    c.save();
    c.beginPath();
    c.rect(x - l, y - 2, 2 * l, l * 0.2);
    c.clip();
    c.globalAlpha *= 0.3;
    c.translate(0, 2 * y - 4);
    c.scale(1, -1);
    c.drawImage(bild, x - 0.52 * l, y - 0.35 * l, 1.04 * l, 0.36 * l);
    c.restore();
  }
  form(c, oval(x, y + r * 0.1, l * 0.5, r * 0.26), 'rgba(6,8,32,.62)');
  if (licht > 0) {
    halo(c, x + 0.62 * l, y + 0.01 * l, 0.34 * l, '#ffe0a0', 0.55 * licht, { flat: 0.22 });
    form(c, [[x + 0.47 * l, y - 0.16 * l], [x + 1.05 * l, y - 0.2 * l], [x + 1.05 * l, y + 0.03 * l], [x + 0.47 * l, y - 0.145 * l]], null, sh(x + 0.46 * l, 0, x + 1.0 * l, 0, '#ffe6b0', 0.3 * licht));
  }
  c.drawImage(bild, x - 0.52 * l, y - 0.35 * l, 1.04 * l, 0.36 * l);
  for (const s of [-1, 1]) radseite(c, x + s * 0.312 * l, y - r, r, weg / r);
}
/** Das Wasser spritzt hinter einem Rad hoch. v = Geschwindigkeit 0..1 */
function spritzer(c, t, x, y, r, v, seed) {
  if (v <= 0.01) return;
  const w = wuerfel(`spritz ${seed}`, 610 + seed, 120);
  form(c, (q) => blob(q, [[x, y, 1], [x - r * 1.2 * v, y - r * 0.9 * v], [x - r * 2.9 * v, y - r * 0.75 * v], [x - r * 2.2 * v, y - r * 0.1], [x - r * 2.6 * v, y, 1]]), rgba('#b9c8ff', 0.22 * v), sh(x, y, x - r * 2.6 * v, y - r * 0.5, '#e8eeff', 0.4 * v));
  for (let i = 0; i < 40; i++) {
    const u = (t * (1.9 + w[i * 3]) + w[i * 3 + 1]) % 1;
    const [vx, vy] = [-r * (1.4 + 3.2 * w[i * 3 + 2]) * v, -r * (1.1 + 2.4 * w[i * 3]) * v];
    form(c, kreis(x + vx * u, y + vy * u + r * 2.6 * u * u, r * (0.035 + 0.035 * w[i * 3 + 1]) * (1 - 0.5 * u)), rgba('#e6ecff', 0.8 * (1 - u)));
  }
}
const nasseStrasse = () => memo('F nasse strasse', () => plate(W + 200, 560, (x, y) => 0.2 + 0.5 * Math.exp(-(((x - 700) / 760) ** 2)) * (0.4 + 0.6 * lin(0, 500, y)) + 0.16 * lin(120, 0, y), [[0, '#0d1240'], [0.4, '#222a74'], [0.75, '#4a529e'], [1, '#8f8fcc']], { grain: 0.4, seed: 611 }));
const stadtnebel = () => soft('F stadtnebel', 2300, 760, (c) => {
  form(c, kasten(0, 0, 2300, 760), '#2a2f80', sh(0, 760, 0, 60, '#8a7cc0', 0.8));
  const r = prng(612);
  for (let i = 0; i < 17; i++) { const [x, b, h] = [i * 140 - 30, 90 + 90 * r(), 260 + 420 * r()]; form(c, kasten(x, 740 - h, b, h), i % 3 ? '#1f2670' : '#343a90'); for (let k = 0; k < 16; k++) if (r() > 0.45) form(c, kasten(x + 12 + (k % 3) * 30, 760 - h + Math.floor(k / 3) * 52, 18, 26), r() > 0.4 ? '#ffd68a' : '#9fb0f0'); }
  for (const [x, y, w, f] of [[260, 380, 220, '#ffb87a'], [820, 460, 180, '#9fe0d8'], [1260, 360, 260, '#ffd68a'], [1760, 440, 200, '#d8c2ff']]) form(c, rund(x, y, w, 52, 20), f);
}, 11);
export const radWeg = (t, los, a) => 0.5 * a * Math.max(0, t - los) ** 2;
/** gruen 0..1 = die Ampel springt um · los = Sekunde, in der die hinteren Autos anrollen · nah = Sekunde, in der das vordere anrollt */
export function radhoehe(ctx, t, cam, { gruen = 0, los, nah }) {
  layer(ctx, cam, 0.35, (c) => c.drawImage(stadtnebel(), -190, -90, 2300, 760));
  const farbe = stufe('#ffb95c', '#8fd6a2', gruen, 10);
  layer(ctx, cam, 0.6, (c) => {
    c.drawImage(nasseStrasse(), -100, 604);
    for (const [x, f, a] of [[250, '#ffb87a', 0.5], [800, '#9fe0d8', 0.42], [1300, '#ffd68a', 0.55], [1760, '#d8c2ff', 0.42]]) halo(c, x, 700, 130, f, a, { flat: 1.3 });
    halo(c, 1716, 780, 330, farbe, 0.85, { flat: 0.8 });
    // Ampel, waagrecht, an einem Mast rechts
    strich(c, [[1986, 170], [1560, 170]], '#10153f', 20);
    form(c, rund(1560, 112, 316, 116, 34), '#141a4c', sh(1560, 100, 1560, 200, '#5a62ac', 0.5));
    [0, 1, 2].forEach((i) => {
      const an = i === 1 ? 1 - gruen : i === 2 ? gruen : 0;
      const x = 1620 + i * 98;
      form(c, kreis(x, 170, 38), stufe('#262e70', i === 2 ? '#a8e8b8' : '#ffd08a', an, 8), sh(x - 30, 140, x + 10, 180, stufe('#3a4288', '#fffbe8', an, 8), 0.7));
      halo(c, x, 170, 190, i === 2 ? '#8fd6a2' : '#ffb95c', 0.85 * an);
    });
  });
  const dinge = FAHRTEN.map(([l, y, x, lack, verzug, a], i) => () => layer(ctx, cam, 0.62 + 0.2 * (l > 900), (c) => {
    const weg = radWeg(t, los + verzug, a);
    if (x + weg > W + l) return;
    if (i === 0) for (let k = 0; k < 7; k++) { // eines hat noch einen Auspuff
      const v = (t * 0.55 + k / 7) % 1;
      form(c, oval(x + weg - l * 0.5 - 130 * v, y - 24 - 70 * v, 16 + 46 * v, 12 + 32 * v), rgba('#b3a9c8', 0.5 * (1 - v)));
    }
    autoSeite(c, x + weg, y, l, lack, { weg });
    const v = clamp((a * Math.max(0, t - los - verzug)) / 900);
    for (const s of [-1, 1]) spritzer(c, t, x + weg + s * 0.312 * l - 0.04 * l, y, 0.072 * l, v, i);
  }));
  dinge.forEach((d) => d());
  layer(ctx, cam, 1, (c) => {
    const weg = radWeg(t, nah, 1500);
    halo(c, 1560, 960, 520, farbe, 0.5, { flat: 0.24 });
    ringe(c, t, [0, 770, 1920, 1060], { n: 22, a: 0.5, gross: (y) => 24 + 40 * lin(760, 1060, y), flach: 0.22, seed: 4 });
    if (NAH.x + weg < W + NAH.l) {
      autoSeite(c, NAH.x + weg, NAH.y, NAH.l, 5, { weg, key: 'nah', dichte: 0.8, nass: false });
      const v = clamp((1500 * Math.max(0, t - nah)) / 1300);
      for (const s of [-1, 1]) spritzer(c, t, NAH.x + weg + s * 0.312 * NAH.l - 110, NAH.y + 6, 0.072 * NAH.l, v, 9 + s);
    }
  });
  regen(ctx, t, { n: 90, a: 0.3, lang: 60, seed: 5 });
}

// ════ 5.25 · die Zapfsäule unter der Bahn ════
export const ZIFFERBLATT = [500, 372, 186]; // Mitte und Radius
const morgenhimmel = () => memo('F morgenhimmel', () => plate(W + 400, H + 200, (x, y) => clamp(0.12 + 0.86 * lin(-60, 900, y) ** 1.5 * (0.72 + 0.28 * lin(0, 1900, x))), [[0, '#232a78'], [0.4, '#5450a0'], [0.72, '#a77fae'], [1, '#ffc890']], { grain: 0.28, seed: 621 }));
const bahndeck = () => art('F bahndeck', W + 500, 620, (c) => {
  form(c, kasten(0, 96, W + 500, 74), '#4a4690', sh(0, 90, 0, 170, '#a99cd0', 0.6), sh(0, 180, 0, 130, '#1c1f5c', 0.8));
  form(c, kasten(0, 88, W + 500, 14), '#c8b6d8');
  form(c, [[0, 170], [W + 500, 170], [W + 500, 206], [0, 206]], '#26286c');
  for (const x of [220, 960, 1700]) { form(c, [[x - 130, 206], [x + 130, 206], [x + 62, 268], [x + 62, 620], [x - 62, 620], [x - 62, 268]], '#3a3a86', sh(x + 150, 0, x - 10, 0, '#d9a0a4', 0.7), sh(x - 110, 0, x - 10, 0, '#1a1d58', 0.8)); }
  for (let i = 0; i < 15; i++) { const x = 60 + i * 170; form(c, kasten(x, -6, 7, 98), '#3a3a86'); form(c, kasten(x, 2, 60, 5), '#3a3a86'); }
}, 1);
const bahnzug = () => art('F bahnzug', 3000, 130, (c) => {
  form(c, (q) => { q.moveTo(2700, 12); q.lineTo(300, 12); q.bezierCurveTo(170, 14, 70, 62, 6, 100); q.lineTo(20, 122); q.lineTo(2980, 122); q.lineTo(2994, 100); q.bezierCurveTo(2930, 62, 2830, 14, 2700, 12); q.closePath(); }, '#eef0fb', sh(0, 130, 0, 50, '#6a68b0', 0.75), sh(0, 0, 0, 40, '#fffaf0', 0.8));
  for (const d of [1, -1]) form(c, (q) => { const m = (x) => (d > 0 ? x : 3000 - x); q.moveTo(m(268), 34); q.bezierCurveTo(m(200), 38, m(150), 58, m(112), 78); q.lineTo(m(230), 78); q.closePath(); }, '#181e58', sh(d > 0 ? 150 : 2850, 30, d > 0 ? 220 : 2780, 80, '#8f9ae0', 0.6));
  for (let i = 0; i < 24; i++) form(c, rund(340 + i * 94 + Math.floor(i / 9) * 30, 40, 64, 32, 8), '#ffdf9c', sh(0, 78, 0, 44, '#d99a5c', 0.5));
  form(c, kasten(70, 96, 2860, 9), '#4a6cd0');
  for (const x of [1220, 2100]) form(c, kasten(x, 12, 14, 110), '#4a4a90');
}, 1);
/** zug = x der Zugspitze · stand 0..1 = Zeiger der Zapfsäule */
export function zapfsaeule(ctx, t, cam, { zug, stand, fahrt = 0 }) {
  layer(ctx, cam, 0.12, (c) => c.drawImage(morgenhimmel(), -200, -100));
  layer(ctx, cam, 0.3, (c) => {
    const r = wuerfel('zapfstadt', 622, 60);
    for (let i = 0; i < 18; i++) { const [x, h] = [i * 128 - 160, 150 + 260 * r[i]]; form(c, kasten(x, 800 - h, 96, h), '#5d559f', sh(x + 120, 0, x, 0, '#d79aa8', 0.55)); for (let k = 0; k < 9; k++) if (r[(i * 7 + k) % 60] > 0.55) form(c, kasten(x + 14 + (k % 3) * 26, 824 - h + Math.floor(k / 3) * 46, 14, 22), '#ffd99a'); }
  });
  layer(ctx, cam, 0.55, (c) => {
    if (zug < W + 400) { c.drawImage(bahnzug(), zug, 100, 3000, 130); }
    c.drawImage(bahndeck(), -250, 130);
    form(c, kasten(-300, 748, W + 600, 400), '#2f3380', sh(0, 740, 0, 900, '#b98fb4', 0.55));
    // Die Straße unter der Bahn: Autos rollen an der Säule vorbei
    for (const [l, y, v, x0, lack] of [[330, 800, 250, 500, 1], [350, 806, 250, 1300, 4], [340, 802, 250, 2100, 0]]) { const x = ((x0 + fahrt * v) % 2700) - 350; autoSeite(c, x, y, l, lack, { weg: fahrt * v, key: `klein${lack}` }); }
  });
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-300, 880, W + 600, 400), '#23276c', sh(1900, 880, 500, 960, '#e0a890', 0.4), sh(0, 1080, 0, 900, '#11164a', 0.7));
    form(c, kasten(-300, 872, W + 600, 14), '#8a7cb8');
    // Spiegelung in der Pfütze
    form(c, (q) => blob(q, lachenrand(1180, 992, 330, { seed: 8, flach: 0.16, unruhe: 0.16 }), { k: 0.9 }), '#7a6fb4', sh(1180, 930, 1180, 1050, '#ffd0a0', 0.75));
    ringe(c, t, [900, 960, 1460, 1024], { n: 5, a: 0.5, gross: () => 40, flach: 0.18, seed: 7 });
    const [zx, zy, zr] = ZIFFERBLATT;
    form(c, [[270, 900], [738, 900], [1240, 1010], [640, 1030]], rgba('#0c1040', 0.5));
    // Säule: Sockel, Gehäuse, Kopf
    form(c, rund(262, 862, 476, 44, 10), '#1a1f5c', sh(262, 860, 262, 900, '#6a62a8', 0.6));
    form(c, rund(290, 150, 420, 730, 46), '#d9d2ea', sh(740, 0, 520, 0, '#ffe2bc', 0.85), sh(270, 0, 450, 0, '#5a549c', 0.9), sh(0, 900, 0, 640, '#6a62a8', 0.6));
    form(c, rund(326, 600, 348, 236, 20), '#3a3f94', sh(326, 600, 560, 760, '#6a70c0', 0.5), sh(700, 850, 520, 720, '#1c2160', 0.6));
    type(c, 'OIL', 500, 742, { size: 138, align: 'center', color: '#fff3d6' });
    type(c, 'CHINA', 500, 806, { size: 34, font: 'sans', weight: 700, sp: 14, align: 'center', color: '#e4dcf6' });
    // Zifferblatt
    halo(c, zx, zy, zr * 2.1, '#ffe3a8', 0.55);
    form(c, kreis(zx, zy, zr + 14), '#2a2e78', sh(zx + zr, zy + zr, zx - zr, zy - zr, '#c9b8d8', 0.5));
    form(c, kreis(zx, zy, zr), '#fff6df', orbIn(zx, zy, zr * 1.05, '#d9a878', 0.6));
    const w0 = Math.PI * 0.8;
    const w1 = Math.PI * 2.2;
    for (let i = 0; i <= 10; i++) { const w = mix(w0, w1, i / 10); const [co, si] = [Math.cos(w), Math.sin(w)]; const l = i % 5 ? 24 : 42; strich(c, [[zx + co * (zr - 18), zy + si * (zr - 18)], [zx + co * (zr - 18 - l), zy + si * (zr - 18 - l)]], '#2a2e78', i % 5 ? 6 : 10); }
    const bogen = (a, b, f, d) => strich(c, Array.from({ length: 24 }, (_, i) => { const w = mix(w0, w1, mix(a, b, i / 23)); return [zx + Math.cos(w) * (zr - 84), zy + Math.sin(w) * (zr - 84)]; }), f, d);
    bogen(0, 1, '#d8cbd6', 16);
    bogen(0, stand, '#d98a3c', 16);
    const w = mix(w0, w1, stand) + 0.008 * Math.sin(t * 7);
    const [co, si] = [Math.cos(w), Math.sin(w)];
    form(c, [[zx - si * 11 - co * 34, zy + co * 11 - si * 34], [zx + co * (zr - 34), zy + si * (zr - 34)], [zx + si * 11 - co * 34, zy - co * 11 - si * 34]], '#1c2160', sh(zx - 40, zy - 60, zx + 30, zy + 30, '#5a62b0', 0.5));
    form(c, kreis(zx, zy, 24), '#1c2160', sh(zx - 20, zy - 20, zx + 8, zy + 8, '#8a90d0', 0.8));
    form(c, kreis(zx, zy, zr), null, sh(zx - zr, zy - zr, zx - zr * 0.2, zy - zr * 0.1, '#ffffff', 0.35));
    // Schlauch und Pistole hängen unbenutzt
    strich(c, spline([[712, 300], [820, 420], [852, 640], [800, 812], [744, 742], [752, 560]], 40), '#12174c', 26);
    strich(c, spline([[708, 296], [814, 416], [846, 636], [796, 804]], 30), 'rgba(220,170,170,.45)', 6);
    form(c, rund(724, 470, 54, 118, 16), '#1c2160', sh(790, 0, 740, 0, '#f0b8a0', 0.7));
    form(c, [[738, 470], [764, 470], [806, 392], [788, 384]], '#c9b8d8');
  });
}

// ════ 5.26 · die Linie auf der Fahrbahn ════
// CO2 aus fossilen Quellen und Zement, Mrd. t im Jahr: siehe data/s5b_china_co2.json. Gezeigt wird nur die Form, keine Zahl.
const KURVE = (reihe) => ({ x: (jahr) => 330 + (jahr - 2000) * 52, y: (wert) => 985 - wert * 70, reihe });
/** Punkt der Linie beim Anteil u der ganzen Länge */
const bahnpunkte = (reihe) => memo('F co2 bahn', () => { const k = KURVE(reihe); return spline(reihe.map(([j, v]) => [k.x(j), k.y(v)]), 260); });
export const bahnort = (reihe, u) => { const p = bahnpunkte(reihe); const i = clamp(u) * (p.length - 1); const a = Math.min(p.length - 2, Math.floor(i)); return [mix(p[a][0], p[a + 1][0], i - a), mix(p[a][1], p[a + 1][1], i - a), Math.atan2(p[a + 1][1] - p[a][1], p[a + 1][0] - p[a][0])]; };
const RAND = 330 + 26.5 * 52 + 96; // Bordstein: hier hört heute auf
const asphalt = () => memo('F asphalt', () => { // Pfützenlicht und grobes Korn, von oben
  const r = prng(631);
  const lichter = Array.from({ length: 9 }, () => [r() * 2700, r() * 1500, 130 + 240 * r(), 0.16 + 0.24 * r()]);
  return plate(2700, 1500, (x, y) => clamp(0.24 + lichter.reduce((s, [a, b, g, k]) => s + k * Math.exp(-(((x - a) / g) ** 2 + ((y - b) / (g * 0.7)) ** 2)), 0) + 0.12 * lin(0, 2700, x)), [[0, '#0f1444'], [0.3, '#232a74'], [0.6, '#474c9a'], [1, '#c79aa4']], { grain: 0.6, seed: 632 });
});
const vonOben = (l, lack) => art(`F auto oben ${lack}`, l * 1.1, l * 0.56, (c) => {
  c.translate(l * 0.55, l * 0.28);
  const [hell, dunkel, licht] = LACK[lack];
  form(c, rund(-l / 2 + 6, -l * 0.2 + 10, l, l * 0.42, l * 0.12), 'rgba(6,8,32,.5)');
  form(c, rund(-l / 2, -l * 0.205, l, l * 0.41, l * 0.13), hell, sh(0, -l * 0.24, 0, l * 0.02, licht, 0.8), sh(0, l * 0.24, 0, 0, dunkel, 0.8));
  form(c, rund(-l * 0.34, -l * 0.165, l * 0.52, l * 0.33, l * 0.08), '#141a50', sh(-l * 0.3, -l * 0.2, 0, 0, '#7f8fdc', 0.6));
  form(c, rund(-l * 0.2, -l * 0.145, l * 0.26, l * 0.29, l * 0.05), hell, sh(0, -l * 0.18, 0, 0, licht, 0.7));
  for (const s of [-1, 1]) form(c, rund(l * 0.44, s * l * 0.15 - l * 0.03, l * 0.05, l * 0.06, 4), '#fffbe2');
}, 2);
/** u 0..1 = so weit ist die Linie gezogen · titel, flach, dauer 0..1 = Schrift */
export function strichbahn(ctx, t, cam, reihe, { u, titel = 1, flach = 0, dauer = 0 }) {
  layer(ctx, cam, 1, (c) => {
    c.drawImage(asphalt(), -300, -240);
    const p = bahnpunkte(reihe);
    for (let j = 2000; j <= 2025; j += 5) strich(c, [[330 + (j - 2000) * 52, -60], [330 + (j - 2000) * 52, 985]], rgba('#c9cdf0', 0.13), 4);
    strich(c, [[-200, 985], [RAND, 985]], rgba('#c9cdf0', 0.3), 6);
    // Bordstein und Wiese dahinter
    form(c, kasten(RAND, -400, 1400, 2000), '#1c2c5c', sh(RAND + 40, 0, RAND + 420, 0, '#4a5a94', 0.55));
    form(c, kasten(RAND, -400, 34, 2000), '#a9a4d2', sh(RAND, 0, RAND + 34, 0, '#efe2e6', 0.7));
    for (let y = -400; y < 1500; y += 120) form(c, kasten(RAND, y, 34, 4), '#4a4a90');
    const n = Math.max(2, Math.floor(u * (p.length - 1)) + 1);
    const kopf = bahnort(reihe, u);
    const weg = [...p.slice(0, n), kopf];
    strich(c, weg.map(([x, y]) => [x + 3, y + 5]), 'rgba(8,10,40,.5)', 24);
    strich(c, weg, '#fff3d0', 20);
    strich(c, weg.map(([x, y]) => [x, y - 5]), 'rgba(255,255,255,.55)', 4);
    if (titel > 0) {
      c.save();
      c.globalAlpha *= titel;
      type(c, 'CHINA', 420, 330, { size: 128, color: '#fff3d0' });
      type(c, 'CO2 PER YEAR', 428, 392, { size: 38, font: 'sans', weight: 700, sp: 5, color: '#d9d6f2' });
      c.restore();
    }
    const [x1, y1] = p.at(-1);
    if (flach > 0) {
      c.save();
      c.beginPath();
      c.rect(1000, y1 - 128, 900, 98);
      c.clip();
      type(c, 'MOSTLY FLAT', x1 + 24, y1 - 48 + 90 * (1 - flach), { size: 76, align: 'right', color: '#fff3d0' });
      c.restore();
    }
    if (dauer > 0) { // Maßlinie unter dem flachen Stück
      const x0 = 330 + 24 * 52;
      const e = mix(x0, x1, dauer);
      strich(c, [[x0, y1 + 44], [e, y1 + 44]], '#ffcf7a', 6);
      for (const x of [x0, e]) strich(c, [[x, y1 + 32], [x, y1 + 56]], '#ffcf7a', 6);
      type(c, '2+ YEARS', x1 + 6, y1 + 92, { size: 30, font: 'sans', weight: 700, sp: 3, align: 'right', color: '#ffe3b0', a: s2(lin(0.3, 0.9, dauer)) });
    }
    const [kx, ky, kw] = kopf;
    c.save();
    c.translate(kx, ky);
    c.rotate(kw);
    halo(c, 190, 0, 150, '#ffe3a0', 0.75, { flat: 0.55 });
    form(c, [[62, -22], [330, -80], [330, 80], [62, 22]], null, sh(60, 0, 330, 0, '#fff0c4', 0.55));
    c.drawImage(vonOben(150, 0), -82, -42, 165, 84);
    c.restore();
  });
}

// ════ 5.27, 5.28 · der Weg der Leitung ════
export const LEITUNG = { boden: 838, masten: [560, 1500, 2440, 3380, 4320], hoch: 212, haken: 0 };
const leitungshimmel = () => memo('F leitungshimmel', () => plate(3100, H + 240, (x, y) => clamp(0.08 + 0.42 * lin(0, 900, y) ** 1.4 + 0.5 * lin(500, 2500, x) * lin(-100, 860, y) ** 1.2), [[0, '#161b58'], [0.32, '#38398c'], [0.6, '#7d6cae'], [0.82, '#d99a9c'], [1, '#ffd79a']], { grain: 0.3, seed: 641 }));
const karst = (key, n, hoch, farbe, licht, seed, lang) => art(`F karst ${key}`, lang, 620, (c) => {
  const r = prng(seed);
  for (let i = 0; i < n; i++) {
    const [x, b, h] = [((i + 0.2 + 0.6 * r()) / n) * lang, 150 + 170 * r(), hoch * (0.5 + 0.5 * r())];
    form(c, (q) => blob(q, [[x - b * 0.62, 620, 1], [x - b * 0.44, 620 - h * 0.62], [x - b * 0.2, 620 - h * 0.95], [x + b * 0.1, 620 - h], [x + b * 0.36, 620 - h * 0.7], [x + b * 0.66, 620, 1]], { k: 0.9 }), farbe, sh(x + b * 0.6, 620 - h, x - b * 0.1, 620 - h * 0.6, licht, 0.75), sh(0, 640, 0, 430, licht, 0.5));
  }
}, 1);
const stadtband = () => art('F stadtband', 1500, 860, (c) => {
  const r = prng(645);
  for (const [z, f, li] of [[0, '#2f3488', '#6a66b0'], [1, '#1d2368', '#5a58a4']]) for (let i = 0; i < 11; i++) {
    const [x, b] = [i * 134 + z * 50 - 60, 84 + 50 * r()];
    const h = (z ? 260 : 470) * (1 - 0.5 * (i / 11)) + 200 * r();
    form(c, kasten(x, 860 - h, b, h), f, sh(x + b, 0, x, 0, li, 0.6), sh(0, 870, 0, 640, '#8a7cc0', 0.35));
    for (let k = 0; k < 30; k++) if (r() > 0.5) form(c, kasten(x + 12 + (k % 3) * (b / 3.4), 880 - h + Math.floor(k / 3) * 34, 13, 18), r() > 0.3 ? '#ffd68a' : '#8f9ae0');
  }
}, 1);
const terrassen = () => art('F terrassen', 2200, 520, (c) => {
  c.beginPath();
  blob(c, [[0, 540, 1], [90, 330], [330, 190], [700, 70], [1150, 20], [1600, 90], [1960, 230], [2200, 540, 1]], { k: 0.9 });
  c.clip();
  for (let j = 0; j < 9; j++) {
    const y = 40 + j * 46 + j * j * 1.6;
    const rand = Array.from({ length: 24 }, (_, i) => { const v = i / 23; return [v * 2200, y + 58 * (1 - Math.sin(Math.PI * v) ** 0.6) + 13 * Math.sin(v * 13 + j * 1.3) + 9 * Math.sin(v * 29 + j)]; });
    form(c, [...rand, [2200, 540], [0, 540]], '#3f5a78', sh(0, y, 0, y + 70, '#7fa08c', 0.7));
    form(c, [...rand.map(([x, yy]) => [x, yy + 12]), [2200, 540], [0, 540]], ['#e2b2a8', '#b79ac6', '#d8a8ac'][j % 3], sh(1900, y, 700, y + 60, '#ffe2b4', 0.7), sh(0, 0, 900, 0, '#5a62ac', 0.65));
  }
}, 1);
/** Gittermast, Ursprung unten in der Mitte, h hoch */
export function mast(c, x, y, h, farbe = '#1a1f5c', licht = '#c98f9c') {
  const s = h / 620;
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  for (const [f, d, dx] of [[farbe, 11, 0], [licht, 3, 4]]) {
    strich(c, [[-78 + dx, 0], [-16 + dx, -470], [0 + dx, -626]], f, d);
    strich(c, [[78 + dx, 0], [16 + dx, -470], [0 + dx, -626]], f, d);
    if (dx) break;
    for (let i = 0; i < 6; i++) { const [a, b] = [i / 6, (i + 1) / 6]; const w = (v) => mix(78, 16, v); strich(c, [[-w(a), -470 * a], [w(b), -470 * b]], f, 6); strich(c, [[w(a), -470 * a], [-w(b), -470 * b]], f, 6); }
    for (const [yy, b] of [[-470, 150], [-560, 108]]) { strich(c, [[-b, yy], [b, yy]], f, 9); strich(c, [[-b, yy], [0, yy - 44], [b, yy]], f, 5); for (const q of [-b, b]) strich(c, [[q, yy], [q, yy + 34]], '#d9cfe6', 9); }
  }
  c.restore();
}
/** Durchhängender Draht von a nach b */
export const draht = (a, b, tief, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const v = i / n; return [mix(a[0], b[0], v), mix(a[1], b[1], v) + 4 * tief * v * (1 - v)]; });
export const KAMIN = { x: [4960, 5250, 5540, 5830, 6120, 4670], b: 118, oben: [150, 214, 176, 238, 200, 246] };
const kamin = (h) => art(`F kamin ${h}`, 200, h + 20, (c) => {
  form(c, [[42, 4], [158, 4], [184, h + 20], [16, h + 20]], '#f1ecf4', sh(196, 0, 110, 0, '#ffd9a4', 0.85), sh(0, 0, 100, 0, '#6a68b4', 0.85));
  for (const y of [26, 120, 214]) { const k = (y / h) * 26; form(c, [[42 - k, y], [158 + k, y], [160 + k, y + 46], [40 - k, y + 46]], '#5f86d8', sh(196, 0, 110, 0, '#b9d4ff', 0.8), sh(0, 0, 100, 0, '#2c3f98', 0.8)); }
  form(c, rund(32, 0, 136, 16, 5), '#3a4296');
}, 1);
/** glanz = x-Lauf des Lichtscheins auf der frischen Farbe 0..1 · fall(i) = Sekunden, seit das Gerüst an Schornstein i fällt · tafel 0..1 · rauch(i) 0..1 · worte(c) schreibt auf den Bauzaun */
export function leitungsweg(ctx, t, cam, { glanz = 0, fall = () => -1, tafel = 0, worte = null, rauch = () => 0, maler = 1 }) {
  layer(ctx, cam, 0.17, (c) => c.drawImage(leitungshimmel(), -260, -120));
  layer(ctx, cam, 0.2, (c) => { halo(c, 1980, 640, 760, '#ffd79a', 0.6); });
  layer(ctx, cam, 0.3, (c) => c.drawImage(karst('fern', 16, 430, '#7a6cb0', '#e0a8ae', 642, 3000), 300, 262));
  layer(ctx, cam, 0.48, (c) => c.drawImage(karst('mitte', 15, 380, '#4a4c98', '#b98cb0', 643, 3600), 700, 300));
  layer(ctx, cam, 0.8, (c) => {
    form(c, kasten(-500, 800, 7600, 900), '#2c3480', sh(0, 790, 0, 900, '#a487b4', 0.6));
    if (cam.x < 1800) c.drawImage(stadtband(), -240, 0);
    if (cam.x < 4600) c.drawImage(terrassen(), 1300, 560);
  });
  layer(ctx, cam, 1, (c) => {
    const B = LEITUNG.boden;
    form(c, [[-600, B + 60], [900, B + 40], [1700, B + 90], [3700, B + 90], [4300, B - 4], [7600, B - 4], [7600, 2000], [-600, 2000]], '#1c2266', sh(0, B, 0, B + 160, '#7a68a8', 0.6));
    // das neue Kraftwerk
    if (cam.x > 2500) {
      for (const [x, b, h] of [[4420, 210, 300], [5080, 130, 250], [5370, 130, 220], [5660, 150, 270], [5960, 130, 230], [6260, 260, 330]]) {
        form(c, kasten(x, B - h, b, h), '#dfdcf0', sh(x + b, 0, x + b * 0.2, 0, '#ffd9a4', 0.8), sh(x, 0, x + b * 0.5, 0, '#6a68b4', 0.8));
        form(c, kasten(x, B - h + 30, b, 26), '#5f86d8', sh(x + b, 0, x, 0, '#b9d4ff', 0.6));
        for (let i = 0; i < Math.floor(b / 44); i++) form(c, kasten(x + 14 + i * 44, B - h + 84, 26, 50), '#2a3080');
      }
      [5, 0, 1, 2, 3, 4].forEach((i) => {
        const [x, o] = [KAMIN.x[i], KAMIN.oben[i]];
        const h = B - o;
        const ra = rauch(i);
        if (ra > 0) for (let k = 0; k < 9; k++) { const v = (k / 9 + t * 0.09 + i * 0.13) % 1; const da = s2(lin(0, 0.1, ra - v)) * Math.min(1, v * 14); if (da <= 0) continue; form(c, oval(x + 150 * v + 14 * Math.sin(t + k), o - 12 - 330 * v, (34 + 96 * v) * (0.5 + 0.5 * da), (28 + 70 * v) * (0.5 + 0.5 * da)), rgba('#cdbcd4', 0.75 * (1 - v) * da), sh(x + 220 * v + 90, 0, x + 100 * v - 20, 0, '#ffe2bc', 0.6 * (1 - v) * da)); }
        c.drawImage(kamin(h), x - 100, o, 200, h + 20);
        if (i === 0 && glanz > 0 && glanz < 1) { // Der Schein läuft über die frische Farbe
          const y = mix(o - 260, B + 200, glanz);
          form(c, [[x - 58, o + 4], [x + 58, o + 4], [x + 84, B], [x - 84, B]], null, (q) => { q.save(); q.globalCompositeOperation = 'screen'; q.fillStyle = 'rgba(255,250,232,.85)'; q.beginPath(); trace(q, [[x - 120, y + 60], [x + 120, y - 60], [x + 120, y + 60], [x - 120, y + 180]]); q.fill(); q.fillStyle = 'rgba(255,250,232,.4)'; q.beginPath(); trace(q, [[x - 120, y + 200], [x + 120, y + 80], [x + 120, y + 110], [x - 120, y + 230]]); q.fill(); q.restore(); });
        }
        const f = fall(i); // Gerüst: Rohre und Bretter, sie stürzen in Stücken
        if (f < 1.3) for (let k = 0; k < 7; k++) {
          const u = Math.max(0, f - (6 - k) * 0.045);
          const y0 = o + 30 + (k * (h - 30)) / 7;
          const dy = 1500 * u * u;
          const hh = (h - 30) / 7;
          if (y0 + dy > B) continue;
          c.save();
          c.beginPath();
          c.rect(x - 400, -500, 800, B + 500);
          c.clip();
          c.translate(x + (k % 2 ? 1 : -1) * 90 * u, y0 + dy + hh / 2);
          c.rotate((k % 2 ? 1 : -1) * 1.1 * u);
          for (const q of [-112, -38, 38, 112]) strich(c, [[q, -hh / 2], [q, hh / 2]], '#2a2f7c', 7);
          strich(c, [[-122, hh / 2], [122, hh / 2]], '#c98a5c', 11);
          strich(c, [[-112, hh / 2], [-38, -hh / 2]], '#2a2f7c', 5);
          strich(c, [[38, -hh / 2], [112, hh / 2]], '#2a2f7c', 5);
          c.restore();
        }
        if (i === 0 && maler > 0) { // Ein Mensch am Seil streicht noch den letzten Streifen
          const py = 560 + 5 * Math.sin(t * 1.3);
          const px = x + 26 + 5 * Math.sin(t * 0.9);
          strich(c, [[px, o], [px, py - 150]], '#1a1f5c', 5);
          personF(c, px, py + 24, 184, { t, back: 1, arms: 'reach', raise: 0.35 + 0.3 * Math.sin(t * 2.6), look: LOOK.slate, l: 0.2, r: 1 });
          form(c, rund(px - 50, py - 28, 100, 13, 4), '#8a5a3a');
          form(c, rund(px - 72, py - 22, 30, 36, 5), '#5f86d8', sh(px - 40, 0, px - 66, 0, '#cfe0ff', 0.8));
        }
      });
    }
    // Der Draht: von Mast zu Mast bis ans Kraftwerk
    const M = LEITUNG.masten;
    const haken = (x) => [x, B - 626];
    const ende = [4524, B - 300];
    const stationen = [[-700, 330], ...M.map(haken), ende];
    M.forEach((x) => mast(c, x, B + (x > 1700 && x < 3700 ? 60 : 20), 620 + (x > 1700 && x < 3700 ? 40 : 0)));
    for (let i = 0; i < stationen.length - 1; i++) {
      if (stationen[i + 1][0] < cam.x - 500 || stationen[i][0] > cam.x + 2700) continue;
      const d = draht(stationen[i], stationen[i + 1], 52 + 3 * Math.sin(t * 0.9 + i));
      strich(c, d.map(([x, y]) => [x, y + 58]), '#23286e', 4);
      strich(c, d, '#ffe6b4', 8);
      strich(c, d.map(([x, y]) => [x, y + 3]), 'rgba(140,90,70,.6)', 3);
    }
  });
  if (tafel > 0) layer(ctx, cam, 1.08, (c) => { // Bauzaun mit der Zeile, er schiebt sich vor die Baustelle
    c.save();
    c.translate(5240 * 1 + 320, 690 + 520 * (1 - tafel));
    form(c, kasten(-980, -146, 1960, 900), '#20266c', sh(980, 0, 200, 0, '#8a6a94', 0.6), sh(0, 180, 0, -20, '#10154a', 0.6));
    for (let i = -7; i <= 7; i++) strich(c, [[i * 140, -146], [i * 140, 760]], 'rgba(10,12,48,.35)', 4);
    form(c, kasten(-1000, -160, 2000, 18), '#d9b8a4');
    worte?.(c);
    c.restore();
  });
}

// ════ 5.29 · ein Draht, zwei Enden ════
const drahthimmel = () => memo('F drahthimmel', () => plate(W + 300, H + 200, (x, y) => clamp(0.1 + 0.34 * lin(0, 900, y) + 0.56 * lin(500, 2100, x) * lin(0, 860, y) ** 1.1 + 0.3 * Math.exp(-(((x - 420) / 360) ** 2 + ((y - 560) / 340) ** 2))), [[0, '#12174e'], [0.3, '#2c3184'], [0.58, '#6d5ea8'], [0.82, '#d2909c'], [1, '#ffd094']], { grain: 0.3, seed: 651 }));
export const LADE = { auto: [470, 822, 720], saeule: [956, 822], haken: [1010, 306], werk: [1500, 330] };
/** strom 0..1 = die Glut läuft vom Schornstein durch den Draht bis zum Auto · an 0..1 */
export function drahtenden(ctx, t, cam, { strom = 0, wagen: da = 1 }) {
  layer(ctx, cam, 0.15, (c) => c.drawImage(drahthimmel(), -150, -100));
  layer(ctx, cam, 0.4, (c) => c.drawImage(karst('klein', 11, 210, '#5a549c', '#d39aa8', 652, 2500), -260, 212));
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-400, 812, W + 800, 500), '#20266c', sh(2000, 800, 700, 880, '#d9a098', 0.55), sh(0, 1100, 0, 860, '#0e1342', 0.7));
    halo(c, 470, 850, 620, '#ffe6b0', 0.6, { flat: 0.2 });
    // rechts: der frische Schornstein mit Haus
    for (let k = 0; k < 11; k++) { const v = (k / 11 + t * 0.075) % 1; form(c, oval(1690 + 210 * v + 16 * Math.sin(t * 0.8 + k), 116 - 260 * v, 56 + 140 * v, 46 + 96 * v), rgba('#b9a6c8', 0.85 * (1 - v)), sh(1860 + 240 * v, 0, 1640 + 200 * v, 0, '#ffe2bc', 0.7 * (1 - v))); }
    c.save();
    c.translate(1690, 126);
    c.scale(1.35, 1.35);
    c.drawImage(kamin(520), -100, 0, 200, 540);
    c.restore();
    form(c, kasten(1430, 480, 170, 350), '#dfdcf0', sh(1610, 0, 1480, 0, '#ffd9a4', 0.8), sh(1420, 0, 1520, 0, '#5a589f', 0.85));
    form(c, kasten(1430, 520, 170, 30), '#5f86d8');
    for (const y of [590, 670]) for (const x of [1452, 1508, 1556]) form(c, kasten(x, y, 30, 46), '#2a3080');
    strich(c, [[1500, 480], [1500, 330]], '#1a1f5c', 14);
    // links: Laterne, Auto, Ladesäule
    strich(c, [[170, 826], [170, 214], [292, 192]], '#141a50', 14);
    form(c, [[262, 180], [362, 180], [386, 208], [240, 208]], '#141a50');
    form(c, [[244, 208], [382, 208], [800, 826], [60, 826]], null, sh(312, 200, 340, 860, '#ffe9b8', 0.34));
    halo(c, 312, 214, 170, '#fff0c4', 0.95);
    strich(c, [[LADE.haken[0], 826], LADE.haken], '#141a50', 14);
    strich(c, [[LADE.haken[0] - 44, 326], [LADE.haken[0] + 44, 326]], '#141a50', 10);
    autoSeite(c, LADE.auto[0], LADE.auto[1], LADE.auto[2], 0, { licht: 0, key: 'lade' });
    form(c, rund(900, 610, 94, 212, 22), '#e9e4f4', sh(880, 0, 950, 0, '#fff6e0', 0.8), sh(1000, 0, 940, 0, '#6a68b4', 0.7));
    form(c, rund(918, 634, 58, 46, 8), '#1c2264');
    const an = lin(0.86, 1, strom);
    form(c, rund(926, 650, 42 * (0.25 + 0.75 * an), 14, 5), stufe('#4a52a0', '#ffe08a', an, 8));
    halo(c, 947, 657, 130, P.g2, 0.8 * an);
    const kabel = spline([[902, 720], [872, 786], [842, 800], [820, 740], [806, 700]], 26);
    strich(c, kabel, '#141a50', 12);
    if (an > 0) strich(c, kabel, rgba('#ffe08a', 0.9 * an), 5);
    // der eine Draht
    const d = [...draht(LADE.werk, LADE.haken, 66 + 4 * Math.sin(t * 1.1), 60), ...Array.from({ length: 10 }, (_, i) => [mix(1010, 962, (i + 1) / 10), mix(306, 480, (i + 1) / 10)]), ...Array.from({ length: 8 }, (_, i) => [mix(962, 948, (i + 1) / 8), mix(480, 612, (i + 1) / 8)])];
    strich(c, d, '#171c56', 11);
    strich(c, d.map(([x, y]) => [x, y - 2]), '#c9a0ac', 3);
    if (strom > 0) {
      const q = strom * (d.length - 1);
      const n = Math.min(d.length - 2, Math.floor(q));
      const teil = [...d.slice(0, n + 1), [mix(d[n][0], d[n + 1][0], q - n), mix(d[n][1], d[n + 1][1], q - n)]];
      const da = s2(lin(0, 0.12, strom));
      strich(c, teil, rgba('#ffb95c', 0.35 * da), 26);
      strich(c, teil, rgba('#ffe6a8', da), 9);
      const [x, y] = teil.at(-1);
      halo(c, x, y, 130, '#ffe08a', 0.95 * da * (1 - s2(lin(0.9, 1, strom))));
    }
  });
}

// ════ 5.30 · die Wolke der Welt ════
export const TORTE = { x: 800, y: 420, r: 610, flach: 0.54, von: -0.5, bis: -0.5 + 0.32 * TAU }; // China: 32 % der Wolke
const wolkenstueck = (key, a0, a1, [hell, dunkel, licht], seed) => art(`F wolke ${key}`, 1560, 1120, (c) => {
  const { r, flach } = TORTE;
  c.translate(780, 430);
  const w = wuerfel(`wolke ${key}`, seed, 260);
  const n = Math.round(((a1 - a0) / TAU) * 30);
  const oben = (q, dy) => {
    for (let i = 0; i <= n; i++) {
      const a = mix(a0 + 0.11, a1 - 0.11, i / n);
      const rr = r * (0.13 + 0.05 * w[i]);
      const [x, y] = [(r - rr * 0.8) * Math.cos(a), (r - rr * 0.8) * flach * Math.sin(a) + dy];
      q.moveTo(x + rr, y);
      q.ellipse(x, y, rr, rr * 0.74, 0, 0, TAU);
    }
    q.moveTo(0, dy);
    for (let i = 0; i <= 30; i++) { const a = mix(a0, a1, i / 30); q.lineTo(r * 0.92 * Math.cos(a), r * 0.92 * flach * Math.sin(a) + dy); }
    q.closePath();
  };
  form(c, (q) => { for (let k = 9; k >= 0; k--) oben(q, k * 15); }, dunkel, sh(0, 480, 0, 60, '#1b1f60', 0.8), sh(-700, 0, 300, 100, licht, 0.35));
  form(c, (q) => oben(q, 0), hell, sh(-640, -300, 200, 160, licht, 0.8), sh(640, 330, 0, 40, dunkel, 0.6));
  c.save();
  c.beginPath();
  oben(c, 0);
  c.clip();
  for (let i = 0; i < 46; i++) {
    const a = mix(a0, a1, w[60 + i * 2]);
    const q = r * (0.16 + 0.78 * Math.sqrt(w[61 + i * 2]));
    const g = 40 + 62 * w[160 + i];
    const [x, y] = [q * Math.cos(a), q * flach * Math.sin(a)];
    form(c, oval(x, y, g, g * 0.62), hell, sh(x - g, y - g * 0.6, x + g * 0.2, y + g * 0.1, licht, 0.7), sh(x + g * 0.6, y + g * 0.6, x, y, dunkel, 0.45));
  }
  c.restore();
}, 1);
const wolkenhimmel = () => memo('F wolkenhimmel', () => plate(W + 300, H + 300, (x, y) => clamp(0.12 + 0.5 * Math.exp(-(((x - 700) / 900) ** 2 + ((y - 330) / 520) ** 2)) + 0.42 * lin(620, 1200, y)), [[0, '#12174e'], [0.35, '#2f3588'], [0.65, '#6f62ac'], [1, '#e2a294']], { grain: 0.3, seed: 661 }));
/** aus 0..1 = das Stück rückt heraus · schrift 0..1 */
export function rauchtorte(ctx, t, cam, { aus = 0, name = 1, schrift = 0, auf = 1 }) {
  layer(ctx, cam, 0.2, (c) => c.drawImage(wolkenhimmel(), -150, -150));
  const r = wuerfel('torte schlote', 662, 60);
  layer(ctx, cam, 0.8, (c) => {
    form(c, (q) => blob(q, [[-300, 1300, 1], [-300, 960], [400, 926], [960, 918], [1500, 926], [2200, 960], [2200, 1300, 1]]), '#1a1f5e', sh(0, 910, 0, 1010, '#b98498', 0.6));
    for (let i = 0; i < 23; i++) { // die Schlote der Welt, jeder zieht seinen Faden hinauf
      const x = -120 + i * 98 + 44 * r[i];
      const h = 70 + 60 * r[30 + i % 28];
      const y = 940 - 14 * Math.sin((x / 1920) * Math.PI);
      const oben = 640 + 40 * r[i + 20];
      const rand = (s) => Array.from({ length: 9 }, (_, k) => { const v = k / 8; return [x + s * mix(9, 40, v) + 16 * v * Math.sin(v * 5 - t * 1.4 + i), mix(y - h, oben, v)]; });
      form(c, [...rand(-1), ...rand(1).reverse()], null, sh(0, y - h, 0, oben, '#c3aed0', 0.7), sh(0, oben, 0, y - h - 30, '#8a7cc0', 0.5));
      form(c, [[x - 10, y - h], [x + 10, y - h], [x + 16, y + 12], [x - 16, y + 12]], '#d9d2ea', sh(x - 16, 0, x + 8, 0, '#4a4a94', 0.8));
      form(c, kasten(x - 12, y - h + 10, 24, 13), '#5f86d8');
    }
  });
  layer(ctx, cam, 1, (c) => {
    const { x, y, von, bis } = TORTE;
    const wiegt = 5 * Math.sin(t * 0.8);
    const w = (von + bis) / 2;
    const [dx, dy] = [205 * aus * Math.cos(w), 205 * aus * TORTE.flach * Math.sin(w) + 14 * aus];
    c.drawImage(wolkenstueck('rest', bis, von + TAU, ['#8f86c8', '#4c4796', '#d9cdee'], 663), x - 780, y - 430 + wiegt);
    if (aus > 0) halo(c, x + 330 + dx, y + 80 + dy, 560, '#ffce8a', 0.5 * aus);
    c.drawImage(wolkenstueck('china', von, bis, ['#f2c795', '#a8688c', '#fff0d0'], 664), x - 780 + dx, y - 430 + dy + wiegt);
    if (name > 0) type(c, 'CHINA', x + 342 + dx, y - 6 + dy + wiegt, { size: 40, font: 'sans', weight: 700, sp: 14, align: 'center', color: '#3a2a66', a: name });
    if (schrift > 0) {
      type(c, 'ALMOST 1/3', x + 340 + dx, y + 104 + dy + wiegt + 26 * (1 - schrift), { size: 122, align: 'center', color: '#1f1c58', a: schrift });
      type(c, 'OF THE WORLD’S CO2', x + 330 + dx, y + 156 + dy + wiegt, { size: 34, font: 'sans', weight: 700, sp: 3, align: 'center', color: '#3a2a66', a: s2(lin(0.5, 1, schrift)) });
    }
  });
}
const wolkenbank = () => soft('F wolkenbank', 1900, 1300, (c) => {
  const w = wuerfel('wolkenbank', 665, 200);
  for (let i = 0; i < 64; i++) { const [x, y, g] = [230 + 1440 * w[i * 3], 40 + 1220 * w[i * 3 + 1], 150 + 110 * w[i * 3 + 2]]; form(c, oval(x, y, g, g * 0.86), '#a79ad2', sh(x - g, y - g, x + g * 0.3, y + g * 0.3, '#efdcea', 0.8), sh(x + g, y + g, x, y, '#5a55a6', 0.7)); }
}, 7);
/** Eine Wolkenbank zieht dicht vor der Linse vorbei, dahinter liegt das neue Bild */
export const wolkenwisch = (lead = 0.75, dur = 1.5) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const x = mix(W + 40, -1940, 0.8 * u + 0.2 * s2(u));
    const mitte = x + 950;
    if (mitte > 0) before(ctx);
    if (mitte < W) { ctx.save(); ctx.beginPath(); ctx.rect(Math.max(-60, mitte), -60, W + 200, H + 120); ctx.clip(); after(ctx); ctx.restore(); }
    ctx.drawImage(wolkenbank(), x, -110, 1900, 1300);
  },
});

// ════ 5.31 bis 5.33 · das Leuchtfeuer am Kai ════
export const FEUER = [330, 822, 580]; // Claude auf der Mole: Füße x, y, Höhe. Er hält die Hafenlampe, aus ihr kommt der Kegel
export const KISTEN = { x: 716, w: 1090, h: 206, y: [142, 354, 566] };
const hafenhimmel = () => memo('F hafenhimmel', () => plate(W + 300, H + 200, (x, y) => clamp(0.14 + 0.5 * Math.exp(-(((x - 400) / 620) ** 2 + ((y - 420) / 420) ** 2)) + 0.3 * lin(200, 880, y)), [[0, '#0f1448'], [0.35, '#23307c'], [0.65, '#4a62a8'], [1, '#a9b4cf']], { grain: 0.3, seed: 671 }));
const frachtkiste = (i, [farbe, hell, dunkel], offen) => art(`F frachtkiste ${i}`, KISTEN.w, KISTEN.h, (c) => {
  const { w, h } = KISTEN;
  form(c, kasten(0, 0, w, h), farbe, sh(0, 0, w * 0.8, 0, hell, 0.75), sh(0, h, 0, h * 0.3, dunkel, 0.6));
  for (let x = 26; x < w - 26; x += 34) { form(c, kasten(x, 20, 6, h - 40), dunkel); form(c, kasten(x + 6, 20, 4, h - 40), hell); }
  for (const y of [0, h - 18]) form(c, kasten(0, y, w, 18), farbe, sh(0, y, 0, y + 18, hell, 0.8));
  for (const x of [0, w - 22]) form(c, kasten(x, 0, 22, h), farbe, sh(x, 0, x + 22, 0, hell, 0.7));
  for (const [x, y] of [[0, 0], [w - 34, 0], [0, h - 24], [w - 34, h - 24]]) form(c, rund(x, y, 34, 24, 4), dunkel, sh(x, y, x + 34, y + 20, hell, 0.6));
  if (offen) { // rechts steht sie offen: Solarplatten, eine an der anderen
    form(c, kasten(640, 20, 420, h - 38), '#0a0e36', sh(640, 0, 800, 0, '#2a3a80', 0.6));
    for (let k = 0; k < 9; k++) {
      const x = 668 + k * 41;
      const f = [[x, h - 22], [x + 96, h - 22], [x + 116, 48], [x + 20, 48]];
      form(c, f, '#1f3f8c', sh(x, 40, x + 110, h, '#7fb4ea', 0.7));
      for (const v of [0.33, 0.66]) strich(c, [[mix(x, x + 96, v), h - 22], [mix(x + 20, x + 116, v), 48]], '#c3dcf4', 2);
      for (const v of [0.25, 0.5, 0.75]) strich(c, [[x + 20 * v, mix(h - 22, 48, v)], [x + 96 + 20 * v, mix(h - 22, 48, v)]], '#c3dcf4', 2);
      strich(c, f, '#e8eef8', 4, { zu: true });
    }
    form(c, kasten(618, 8, 26, h - 14), farbe, sh(618, 0, 644, 0, hell, 0.9));
  }
}, 1.3);
/** Hafenlampe in der Hand: Trommel mit Linse, sie zeigt in Richtung w */
function hafenlampe(c, x, y, w, an) {
  c.save();
  c.translate(x, y);
  c.rotate(w);
  if (an > 0.05) halo(c, 62, 0, 190, '#c9f2fa', 0.75 * an);
  form(c, rund(-30, -28, 60, 56, 14), '#232c74', sh(0, -30, 0, 12, '#8fa4e0', 0.8), sh(0, 32, 0, 6, '#0b0f3a', 0.7));
  form(c, [[26, -30], [62, -42], [62, 42], [26, 30]], '#3a4798', sh(0, -44, 0, 10, '#b4c6f0', 0.8), sh(0, 46, 0, 12, '#10154a', 0.7));
  form(c, oval(62, 0, 13, 42), '#5a6cae', orb(62, 0, 46, '#f4fdff', an), sh(62, -44, 62, 44, '#dff8fc', 0.7 * an));
  c.restore();
}
/** redet 0..1 = Claude spricht · an(i) 0..1 = Zeile i steht im Licht · ziel = Höhe, auf die der Kegel zeigt (y) · feuer 0..1 · worte(c, i, x, y) · anhaenger 0..1 */
export function hafen(ctx, t, cam, { an, ziel, feuer = 1, worte, anhaenger = 0, redet = 0 }) {
  // Der Arm folgt dem Kegel: Schulter → Ellbogen → Lampe auf einer Geraden zur beleuchteten Zeile
  const [kx, ky, kh] = FEUER;
  const kk = kh / 1320;
  const w = Math.atan2(ziel - (ky - 740 * kk), KISTEN.x + 300 - (kx + 98 * kk));
  const hebt = s2(lin(0.35, 0.8, feuer)); // erst hängt der Arm mit der dunklen Lampe tief, dann hebt er sie
  const wa = mix(0.9, w, hebt);
  const [el, ha] = [[98 + 132 * Math.cos(wa + 0.16), -744 + 132 * Math.sin(wa + 0.16)], [98 + 268 * Math.cos(wa), -744 + 268 * Math.sin(wa)]];
  const lampe = [kx + (ha[0] + 34 * Math.cos(wa)) * kk, ky + (ha[1] + 34 * Math.sin(wa) - 1.6 * Math.sin(t * 1.85)) * kk];
  layer(ctx, cam, 0.15, (c) => c.drawImage(hafenhimmel(), -150, -100));
  layer(ctx, cam, 0.45, (c) => { // Kräne und ein Schiff weit hinten
    for (const [x, h] of [[40, 300], [610, 380], [1880, 340]]) { form(c, [[x, 800], [x + 22, 800], [x + 22, 800 - h], [x, 800 - h]], '#1a2264'); strich(c, [[x - 150, 800 - h], [x + 260, 800 - h]], '#1a2264', 18); strich(c, [[x + 10, 750 - h], [x + 260, 800 - h]], '#1a2264', 6); strich(c, [[x + 10, 750 - h], [x - 150, 800 - h]], '#1a2264', 6); }
  });
  layer(ctx, cam, 1, (c) => {
    form(c, kasten(-400, 800, W + 800, 600), '#141b56', sh(356, 800, 356, 1100, '#5f8fc4', 0.55), sh(1920, 900, 900, 900, '#0c1040', 0.6));
    for (let i = 0; i < 26; i++) { const y = 822 + i * 11; const b = 120 + 60 * Math.sin(i * 2.3 + t * 1.3); strich(c, [[356 - b / 2 + 14 * Math.sin(i + t), y], [356 + b / 2, y]], rgba('#bfeaf4', 0.4 * feuer * (1 - i / 30)), 4); }
    // die Mole mit dem Turm
    form(c, [[60, 812], [650, 812], [690, 880], [20, 880]], '#2a3178', sh(356, 800, 356, 890, '#9fc4dc', 0.6));
    halo(c, kx, ky - 0.62 * kh, 330, '#ff9a6a', 0.22 + 0.14 * feuer);
    form(c, [[kx - 78, ky + 2], [kx + 70, ky + 2], [kx - 40, ky + 50], [kx - 250, ky + 50]], null, sh(kx, ky, kx - 170, ky + 50, '#070a2c', 0.7)); // sein Schatten auf den Steinen, weg von der Lampe
    ki(c, 'claude', kx, ky, kh, { t, on: 0.86 + 0.14 * feuer, talk: redet, turn: 0.55 * hebt, nod: 0.12 * redet, arms: 'none', glow: 0.35 + 0.25 * feuer, l: 0.45, r: 1 });
    kiArm(c, 'claude', kx, ky, kh, -1, ARM.haengt, { t, hell: 0.5 });
    hafenlampe(c, lampe[0], lampe[1], wa, feuer);
    kiArm(c, 'claude', kx, ky, kh, 1, [el, ha, wa], { t, hell: 1 });
    type(c, 'CLAUDE', kx, ky + 43, { size: 36, font: 'sans', weight: 700, sp: 7, align: 'center', color: P.cream });
    // der Kai mit den Kisten
    form(c, kasten(660, 772, 1700, 60), '#4a5298', sh(0, 770, 0, 830, '#b9c4e0', 0.5));
    form(c, kasten(660, 832, 1700, 500), '#1a2060', sh(660, 0, 900, 0, '#4a5aa0', 0.6));
    for (let x = 720; x < 2300; x += 210) form(c, rund(x, 846, 60, 100, 26), '#0b0f38', sh(x, 0, x + 40, 0, '#3a4688', 0.6));
    const T3 = [['#5a6cb8', '#a9c0ea', '#2a3478'], ['#4d7f98', '#a4dae0', '#22405c'], ['#7a68b4', '#c8baf0', '#3a3078']];
    KISTEN.y.forEach((y, i) => {
      c.drawImage(frachtkiste(i, T3[i], i === 2), KISTEN.x, y, KISTEN.w, KISTEN.h);
      const h = an(i);
      if (h < 0.99) { c.save(); c.globalAlpha *= 0.62 * (1 - h); form(c, kasten(KISTEN.x, y, KISTEN.w, KISTEN.h), '#0b1040'); c.restore(); }
      worte?.(c, i, KISTEN.x, y);
    });
    // der Kegel
    c.save();
    c.translate(...lampe);
    c.rotate(Math.atan2(ziel - lampe[1], KISTEN.x + 300 - lampe[0]) * hebt + wa * (1 - hebt));
    form(c, [[62, -34], [1500, -196], [1500, 196], [62, 34]], null, sh(50, 0, 1440, 0, '#d6f6fa', 0.42 * feuer * hebt));
    c.restore();
    if (anhaenger > 0) {
      const s = bk01(anhaenger);
      const [hx, hy] = [1140, 762];
      c.save();
      c.translate(hx, hy);
      c.rotate(0.34 * (1 - s) + 0.022 * Math.sin(t * 2.1));
      c.scale(1, Math.min(1, anhaenger * 3));
      strich(c, [[0, -14], [0, 40]], '#ffe6b0', 6);
      const form1 = [[-60, 34], [60, 34], [262, 78], [262, 196], [-262, 196], [-262, 78]];
      form(c, form1.map(([x, y]) => [x + 8, y + 12]), 'rgba(6,8,36,.55)');
      form(c, form1, '#ffe2ac', sh(-262, 30, 160, 200, '#fff8e4', 0.8), sh(262, 210, 60, 100, '#d9985c', 0.5));
      form(c, kreis(0, 58, 13), '#2a2f70');
      type(c, 'CONDITION', 0, 160, { size: 82, align: 'center', color: '#23235e' });
      c.restore();
    }
  });
}
const bk01 = (u) => { const v = clamp(u) - 1; return 1 + 2.2 * v ** 3 + 1.2 * v ** 2; };

// ════ 5.34 · das Hafentor ════
const torhimmel = () => memo('F torhimmel', () => plate(W + 300, 900, (x, y) => clamp(0.1 + 0.36 * lin(0, 640, y) + 0.62 * Math.exp(-(((x - 1560) / 620) ** 2 + ((y - 620) / 420) ** 2))), [[0, '#141950'], [0.32, '#363a8e'], [0.6, '#8671b0'], [0.82, '#e2a094'], [1, '#ffd898']], { grain: 0.3, seed: 681 }));
const kistenwagen = () => art('F kistenwagen', 640, 640, (c) => { // von hinten: Pritsche mit Kisten, obenauf der Topf
  c.translate(320, 600);
  for (const s of [-1, 1]) form(c, rund(s * 190 - 42, -96, 84, 110, 18), '#080b2a', sh(s * 190 + 42, 0, s * 190, 0, '#3a4080', 0.6));
  form(c, rund(-276, -150, 552, 66, 8), '#2a3078', sh(276, -150, 0, -100, '#e0a890', 0.6));
  for (const x of [-250, 210]) form(c, rund(x, -134, 40, 26, 6), '#ffb95c');
  for (const [x, y, w, h, f] of [[-262, -330, 250, 180, '#a77a5c'], [-4, -330, 262, 180, '#b88a64'], [-250, -480, 200, 150, '#b88a64'], [96, -470, 160, 140, '#a77a5c']]) {
    form(c, kasten(x, y, w, h), f, sh(x + w, y, x, y + h, '#ffdfa8', 0.6), sh(x, y + h, x + w * 0.5, y, '#4a3468', 0.6));
    for (const q of [0.33, 0.66]) form(c, kasten(x, y + h * q - 3, w, 6), '#5a3f5c');
    strich(c, [[x + 5, y + 5], [x + w - 5, y + 5], [x + w - 5, y + h - 5], [x + 5, y + h - 5]], '#d9a878', 9, { zu: true });
  }
  type(c, 'ORDERS', 127, -216, { size: 58, align: 'center', color: '#3a2450' });
  topf(c, -40, -372, 250, { fuell: 1, t: 0, kipp: 0.35, licht: 1 });
}, 1.3);
export const schlagbaum = (c, lang, dick = 30) => {
  form(c, rund(-60, -dick / 2, lang + 60, dick, dick * 0.3), '#f6ead2', sh(0, dick * 0.6, 0, -dick * 0.2, '#a68ab0', 0.7));
  for (let x = 60; x < lang - 30; x += dick * 4.4) form(c, [[x, -dick / 2], [x + dick * 2, -dick / 2], [x + dick * 1.6, dick / 2], [x - dick * 0.4, dick / 2]], '#e8983e', sh(0, dick * 0.6, 0, -dick * 0.2, '#9a5a4a', 0.6));
};
/** faehrt 0..1 = der Wagen rollt durch das rechte Tor · auf 0..1 = rechte Schranke · hub 0..1 = der Kran links setzt noch ein Stück auf · glut 0..1 = links leuchtet das Haltelicht */
export function hafentor(ctx, t, cam, { faehrt = 0, auf = 0, hub = 0, glut = 0 }) {
  layer(ctx, cam, 0.2, (c) => c.drawImage(torhimmel(), -150, -100));
  layer(ctx, cam, 0.45, (c) => c.drawImage(karst('tor', 9, 170, '#6a5fa8', '#e8b0a0', 683, 2300), -180, 50));
  layer(ctx, cam, 0.72, (c) => {
    form(c, kasten(-400, 640, W + 800, 700), '#2c3480', sh(1500, 640, 700, 760, '#e8a890', 0.6), sh(0, 1100, 0, 700, '#12174e', 0.7));
    // links: hinter dem Bauzaun wächst ein Schornstein
    const y0 = 250;
    c.drawImage(kamin(400), 330, y0 + 30, 200, 420);
    const hebt = s2(hub);
    form(c, [[372, y0 - 40 - 90 * (1 - hebt)], [488, y0 - 40 - 90 * (1 - hebt)], [494, y0 + 34 - 90 * (1 - hebt)], [366, y0 + 34 - 90 * (1 - hebt)]], '#f1ecf4', sh(494, 0, 420, 0, '#ffd9a4', 0.7), sh(366, 0, 430, 0, '#6a68b4', 0.8));
    strich(c, [[430, -160], [430, y0 - 40 - 90 * (1 - hebt)]], '#141a50', 5);
    strich(c, [[700, 660], [700, -200]], '#141a50', 22);
    strich(c, [[180, -40], [820, -40]], '#141a50', 18);
    for (let i = 0; i < 9; i++) form(c, kasten(60 + i * 82, 520, 74, 190), i % 2 ? '#3a4090' : '#434a9c', sh(700, 0, 100, 0, '#8a7cc0', 0.4));
    // rechts: der Bauplatz ist leer geblieben, Gras, dahinter ein Windrad
    form(c, (q) => blob(q, [[1080, 660, 1], [1200, 610], [1500, 590], [1800, 606], [2100, 660, 1]]), '#5f7f8c', sh(1500, 580, 1500, 670, '#ffe0a0', 0.8));
    strich(c, [[1700, 620], [1706, 250]], '#f6ead2', 12);
    for (let i = 0; i < 3; i++) { const w = t * 1.1 + (i * TAU) / 3; form(c, [[1706 + 9 * Math.sin(w), 250 - 9 * Math.cos(w)], [1706 + 170 * Math.cos(w), 250 + 170 * Math.sin(w)], [1706 - 9 * Math.sin(w), 250 + 9 * Math.cos(w)]], '#fff3dc'); }
    for (let i = 0; i < 9; i++) for (const q of [0, 1]) strich(c, [[1090 + i * 88, 560 + q * 34], [1090 + (i + 1) * 88, 560 + q * 34]], '#4a4a90', 5);
    for (let i = 0; i < 10; i++) strich(c, [[1090 + i * 88, 545], [1090 + i * 88, 650]], '#4a4a90', 8);
  });
  layer(ctx, cam, 1, (c) => {
    // zwei Spuren
    form(c, [[330, 660], [620, 660], [900, 1130], [-260, 1130]], '#1d2468', sh(0, 640, 0, 1080, '#5a56a0', 0.4));
    form(c, [[1290, 660], [1580, 660], [2180, 1130], [1020, 1130]], '#2a2f78', sh(1500, 640, 1600, 1100, '#ffc890', 0.6));
    for (const [a, b] of [[[475, 670], [330, 1130]], [[1435, 670], [1600, 1130]]]) for (let i = 0; i < 6; i++) { const [u, v] = [(i / 6) ** 1.4, ((i + 0.5) / 6) ** 1.4]; strich(c, [[mix(a[0], b[0], u), mix(a[1], b[1], u)], [mix(a[0], b[0], v), mix(a[1], b[1], v)]], 'rgba(255,240,210,.5)', 3 + 8 * v); }
    const wagen = (c1) => { // er wartet vorn in der Mitte und nimmt die rechte Spur
      const u = faehrt;
      const g = mix(1.0, 0.26, 1 - (1 - u) ** 1.5);
      const [x, y] = [mix(930, 1436, s2(Math.min(1, u * 1.35))), mix(1040, 668, 1 - (1 - u) ** 1.6)];
      form(c1, oval(x, y + 6 * g, 330 * g, 34 * g), 'rgba(6,8,36,.5)');
      c1.drawImage(kistenwagen(), x - 320 * g, y - 600 * g + 3 * Math.sin(t * 9) * g * (u > 0 && u < 1), 640 * g, 640 * g);
    };
    const tore = (c1) => {
      for (const [x, s, text, an] of [[120, 1, ['NEW', 'COAL PLANTS'], 0], [1810, -1, ['NO NEW', 'COAL PLANTS'], 1]]) {
        const m = x + s * 355;
        for (const q of [x, x + s * 710]) form(c1, kasten(q - 15, 250, 30, 590), '#171d5a', sh(q + 15, 0, q - 10, 0, '#c98f9c', 0.6));
        form(c1, rund(m - 372, 196, 744, 200, 14), an ? '#f4d9a8' : '#232a72', sh(m + 372, 196, m - 200, 396, an ? '#fff6dc' : '#5a5aa8', 0.7), sh(m, 410, m, 300, an ? '#d9985c' : '#12174e', 0.5));
        type(c1, text[0], m, 276, { size: 74, align: 'center', color: an ? '#23235e' : '#e9e2f6' });
        type(c1, text[1], m, 362, { size: 84, align: 'center', color: an ? '#23235e' : '#e9e2f6' });
        const hell = an ? auf : glut;
        form(c1, kreis(x + s * 0, 700, 24), stufe('#2a3178', an ? '#a8e8b8' : '#ffb95c', hell, 8));
        halo(c1, x, 700, 110, an ? '#8fd6a2' : '#ffb95c', 0.9 * hell);
        form(c1, rund(x - 44, 740, 88, 110, 12), '#2f3684', sh(x + 44, 0, x - 30, 0, '#c98f9c', 0.6));
        c1.save();
        c1.translate(x, 768);
        c1.scale(s, 1);
        c1.rotate(an ? -1.32 * auf : 0.006 * Math.sin(t * 3));
        schlagbaum(c1, 700, 34);
        c1.restore();
      }
    };
    if (faehrt > 0.5) { wagen(c); tore(c); } else { tore(c); wagen(c); }
  });
}

// ════ 5.35 bis 5.38 · die Theke ════
export const THEKE = { y: 706, buch: 620, karton: 1400 };
const kontorwand = () => memo('F kontorwand', () => plate(W + 700, H + 300, (x, y) => clamp(0.18 + 0.66 * Math.exp(-(((x - 1300) / 760) ** 2 + ((y - 380) / 430) ** 2))), [[0, '#161a54'], [0.35, '#34327e'], [0.65, '#75599c'], [1, '#d99a8a']], { grain: 0.4, seed: 691 }));
const thekenblatt = () => memo('F thekenblatt', () => plate(W + 700, 230, (x, y) => clamp(0.24 + 0.6 * Math.exp(-(((x - 1300) / 800) ** 2)) - 0.2 * lin(120, 230, y) + 0.05 * Math.sin(y * 0.5 + 3 * Math.sin(x * 0.004))), [[0, '#2c2560'], [0.4, '#6a4a80'], [0.75, '#c08478'], [1, '#ffd29a']], { grain: 0.3, seed: 692 }));
const kontorfenster = () => soft('F kontorfenster', 900, 560, (c) => {
  form(c, kasten(0, 0, 900, 560), '#8f86c0', sh(0, 560, 0, 60, '#ffd6a0', 0.9));
  form(c, kasten(0, 420, 900, 140), '#6a6cb4', sh(0, 420, 0, 560, '#ffcf9a', 0.6));
  for (const [x, h] of [[110, 270], [420, 330], [760, 240]]) { form(c, kasten(x, 430 - h, 16, h), '#3a3a86'); form(c, kasten(x - 90, 430 - h, 260, 14), '#3a3a86'); }
  for (let i = 0; i < 8; i++) form(c, kasten(20 + i * 108, 372 - (i % 3) * 34, 100, 60 + (i % 3) * 34), ['#5a62ac', '#7a68b0', '#4a7a94'][i % 3]);
}, 5);
const auftragsbuch = () => art('F auftragsbuch', 520, 420, (c) => {
  form(c, [[60, 380], [470, 380], [500, 400], [40, 400]], 'rgba(10,10,46,.6)');
  form(c, [[96, 66], [452, 40], [470, 380], [70, 384]], '#efe0c4', sh(470, 0, 380, 0, '#b98f9c', 0.7)); // Seiten
  form(c, [[60, 74], [430, 44], [446, 380], [44, 388]], '#2f5a86', sh(440, 40, 120, 300, '#8fc0dc', 0.75), sh(40, 390, 200, 200, '#142c58', 0.7));
  form(c, [[60, 74], [96, 71], [84, 387], [44, 388]], '#1a3560');
  form(c, [[138, 132], [390, 114], [394, 236], [132, 250]], '#fff0cf', sh(390, 110, 160, 240, '#ffffff', 0.6), sh(130, 260, 300, 180, '#d9a878', 0.4));
  c.save();
  c.translate(264, 206);
  c.rotate(-0.062);
  type(c, 'ORDERS', 0, 6, { size: 74, align: 'center', color: '#1f2560' });
  c.restore();
  form(c, [[330, 380], [362, 379], [360, 420], [344, 408], [328, 420]], '#ffcf7a');
}, 1.5);
const schlotkarton = () => art('F schlotkarton', 560, 660, (c) => {
  form(c, [[40, 620], [520, 620], [548, 644], [20, 644]], 'rgba(10,10,46,.6)');
  c.drawImage(kamin(440), 170, 10, 220, 460);
  for (const [x, y, g] of [[120, 402, 60], [210, 390, 54], [350, 388, 62], [440, 404, 56], [280, 408, 60]]) form(c, oval(x, y, g, g * 0.6), '#f1e6ea', sh(x + g, y - g, x - g * 0.2, y + g * 0.2, '#fffaf0', 0.7), sh(x - g, y + g, x, y, '#7a6aa8', 0.6)); // Seidenpapier
  form(c, kasten(56, 410, 448, 220), '#b88a64', sh(504, 410, 200, 600, '#ffdca4', 0.75), sh(56, 640, 240, 480, '#54386c', 0.7));
  form(c, [[56, 410], [4, 470], [18, 492], [66, 432]], '#94694e');
  form(c, [[504, 410], [556, 466], [544, 490], [494, 432]], '#d9ac7c');
  form(c, kasten(262, 410, 36, 220), '#d9b48c');
}, 1.5);
const geschenk = () => art('F geschenk', 460, 360, (c) => {
  form(c, [[20, 336], [440, 336], [458, 356], [2, 356]], 'rgba(10,10,46,.55)');
  form(c, kasten(24, 40, 412, 300), '#d8c2ee', sh(436, 40, 120, 300, '#fff0dc', 0.8), sh(24, 350, 200, 160, '#5a4a94', 0.7));
  for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) form(c, kreis(58 + i * 62 + (j % 2) * 26, 74 + j * 58, 7), '#f6eafa');
  form(c, rund(10, 14, 440, 62, 6), '#e2d0f4', sh(450, 0, 120, 60, '#fff6e4', 0.8), sh(10, 90, 180, 40, '#6a58a0', 0.6));
}, 1.5);
const schleife = () => art('F schleife', 420, 230, (c) => {
  const gold = (x0, y0, x1, y1) => [sh(x0, y0, x1, y1, '#fff0b8', 0.85), sh(x1, y1, x0, y0, '#a8643c', 0.6)];
  for (const s of [-1, 1]) {
    form(c, (q) => blob(q, [[210, 130, 1], [210 + s * 70, 52], [210 + s * 170, 34], [210 + s * 186, 108], [210 + s * 100, 152], [210, 140, 1]]), '#f0b04c', ...gold(210 + s * 60, 30, 210 + s * 120, 160));
    form(c, (q) => blob(q, [[210 + s * 40, 118, 1], [210 + s * 100, 78], [210 + s * 146, 76], [210 + s * 120, 116]]), '#a8643c');
    form(c, [[210, 138], [210 + s * 60, 220], [210 + s * 96, 206], [210 + s * 18, 134]], '#e09a3c');
  }
  form(c, rund(178, 100, 64, 58, 18), '#ffcf6c', ...gold(180, 100, 240, 150));
}, 1.5);
const schwebehand = (key, roll, yaw, pose, ell) => art(`F schwebehand ${key}`, 1500, 1500, (c) => hand(c, 750, 750, 430, { look: dress(['#2c3a72', '#ffdba4', '#121840'], 'tan'), pose, yaw, roll, elbow: ell, l: 0.2, r: 1, top: 0.3, shade: 0.8 }), 1);
/** weg 0..1 = das Geschenk wird zurückgeschoben · los 0..1 = die Schleife fällt · auf 0..1 = das Papier sinkt, darunter das Buch · handX, handY = die schwebende Hand · da 0..1 = sie ist im Bild · lockt = [Buch, Karton] 0..1 */
export function theke(ctx, t, cam, { weg = 0, los = 0, auf = 0, schiebt = 0, handX = 1000, handY = 330, da = 0, lockt = [0, 0] }) {
  const Y = THEKE.y;
  layer(ctx, cam, 0.6, (c) => {
    c.drawImage(kontorwand(), -350, -150);
    c.drawImage(kontorfenster(), 880, 90, 900, 470);
    form(c, kasten(850, 60, 960, 30), '#1c1f60'); form(c, kasten(850, 560, 960, 34), '#3a3484', sh(0, 556, 0, 590, '#ffd0a0', 0.7));
    for (const x of [850, 1318, 1780]) form(c, kasten(x, 60, 26, 520), '#1c1f60', sh(x + 26, 0, x, 0, '#a87a94', 0.5));
    for (let j = 0; j < 3; j++) { form(c, kasten(-260, 210 + j * 170, 900, 18), '#1f2264', sh(640, 0, 0, 0, '#a87a94', 0.5)); for (let i = 0; i < 13; i++) { const h = 84 + 36 * ((i * 7 + j * 5) % 4) / 3; form(c, kasten(-240 + i * 66, 210 + j * 170 - h, 52, h), ['#3a4090', '#5a4a90', '#2f5a80', '#4a3a80'][(i + j) % 4], sh(-188 + i * 66, 0, -240 + i * 66, 0, '#b08aa4', 0.4)); } }
  });
  layer(ctx, cam, 1, (c) => {
    c.drawImage(thekenblatt(), -350, Y - 60);
    form(c, kasten(-400, Y + 168, W + 800, 26), '#ffd8a4', sh(-200, 0, 1200, 0, '#6a4a80', 0.85));
    form(c, kasten(-400, Y + 194, W + 800, 500), '#262662', sh(1300, 890, 700, 1060, '#a86a80', 0.5));
    for (let x = -320; x < 2300; x += 240) strich(c, [[x, Y + 196], [x, 1500]], '#14164a', 5);
    if (lockt[0] > 0) halo(c, THEKE.buch, Y - 110, 420, '#bfe0f4', 0.45 * lockt[0]);
    if (lockt[1] > 0) halo(c, THEKE.karton, Y - 200, 460, '#ffd6a0', 0.5 * lockt[1]);
    // das Schild auf der Theke
    form(c, [[930, Y + 60], [1180, Y + 60], [1200, Y + 138], [910, Y + 138]], '#ffe2ac', sh(1200, Y + 50, 960, Y + 140, '#fff8e4', 0.8), sh(910, Y + 150, 1040, Y + 80, '#c9886a', 0.5));
    type(c, 'CHINA', 1055, Y + 116, { size: 46, font: 'sans', weight: 700, sp: 8, align: 'center', color: '#2a2560' });
    c.drawImage(schlotkarton(), THEKE.karton - 280, Y - 560, 560, 660);
    const gx = THEKE.buch + 250 * (1 - weg);
    if (auf > 0) c.drawImage(auftragsbuch(), gx - 260, Y - 330, 520, 420);
    if (auf < 1) { // das Papier gleitet nach unten weg wie ein Tuch
      c.save();
      c.beginPath();
      c.rect(gx - 260, Y - 330, 520, 430);
      c.clip();
      c.drawImage(geschenk(), gx - 230, Y - 262 + 380 * auf * auf, 460, 360);
      for (const [x, y, w, h] of [[gx - 22, Y - 250, 44, 332]]) form(c, kasten(x, y + 380 * auf * auf, w, h), '#f0b04c', sh(x + w, 0, x, 0, '#fff0b8', 0.8));
      c.restore();
    }
    if (los < 1) { // die Schleife rutscht ab und fällt neben die Kiste
      c.save();
      c.translate(gx - 330 * s2(los) * (los > 0), Y - 270 - 120 * Math.sin(Math.PI * Math.min(1, los * 1.4)) * (los < 0.72) + 330 * los * los);
      c.rotate(-1.5 * los);
      c.drawImage(schleife(), -210, -160, 420, 230);
      c.restore();
    } else { c.save(); c.translate(gx - 330, Y + 60); c.rotate(-1.5); c.drawImage(schleife(), -210, -160, 420, 230); c.restore(); }
    if (schiebt > 0) c.drawImage(schwebehand('schiebt', -78, 118, POSE.flat, [1700, 1000]), gx + 236 + 900 * (1 - schiebt) + 190 - 750, Y - 110 + 120 * (1 - schiebt) - 750, 1500, 1500);
    if (da > 0) {
      const y = handY - 760 * (1 - da) + 7 * Math.sin(t * 2.3) + 3 * Math.sin(t * 5.1);
      form(c, oval(handX, Y + 40, 150, 26), rgba('#100e3c', 0.35 * da));
      c.drawImage(schwebehand('hoch', 172, 150, POSE.hover, [840, -900]), handX - 750, y - 750, 1500, 1500);
    }
  });
}
