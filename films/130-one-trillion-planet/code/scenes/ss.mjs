// Station G, Schluss: S.01 bis S.15 und das Endbild. Die Bilder liegen in lib/s7_teile.mjs.
import { clamp, glide, H, kf, lin, LOOK, mix, q4, s2, W, xo } from '../../../../bausatz/index.mjs';
import { hand, handAt, makeThing, POSE, space, turnedBody } from '../../../../bausatz/hands.mjs';
import { zeilen } from '../lib/zeichen.mjs';
import { ORT, wannenbild } from '../lib/wanne.mjs';
import { bastelbild, MENGE, MODELL } from '../lib/s4b_teile.mjs';
import { schwenk } from '../lib/s5b_teile.mjs';
import { FE, feld, foto, glutsteigt, handrad, hitzelinien, imBild, jugendzimmer, KIND, kindHinten, lichtband, lichtsaum, planrand, RAD10, radblende, RADM, radkippt, RAND8, rueckfahrt } from '../lib/s7_teile.mjs';

const zu = (t, a, b) => s2(lin(a, b, t));
const arme = (a, b, u) => a.map((s, i) => s.map((p, j) => [mix(p[0], b[i][j][0], u), mix(p[1], b[i][j][1], u)]));
const HAENGT = [[[-132, -640], [-128, -500]], [[132, -640], [128, -500]]];
const SPALT = [[[-186, -880], [-84, -1030]], [[186, -880], [84, -1030]]]; // greift die Bahnen über dem Kopf
const WEIT = [[[-236, -850], [-390, -900]], [[236, -850], [390, -900]]];
const DRUECKT = [[[-150, -760], [-120, -850]], [[150, -760], [120, -850]]];
const OFFEN = [[[-240, -800], [-370, -800]], [[240, -800], [370, -800]]];
const SIMS = [[[-168, -640], [-150, -470]], [[168, -640], [150, -470]]];

/** Alle, die oben auf der Leiter stehen, das Kind zuerst */
const ALLE = [[KIND, 'short'], [LOOK.yellow, 'short'], [LOOK.plum, 'bob'], ...[2, 5, 0].map((i) => [MENGE[i].look, MENGE[i].hair])].map(([look, hair], i) => ({ u: 0.93 - 0.15 * i, look, hair, h: i ? 92 : 80, dx: -20 }));

export default (T) => {
  const R = zeilen(T);

  // ── S.01 bis S.03 · Licht: der glühende Spalt aus dem ersten Bild · riesig: der Vorhang · ohne Ton: ein Kind steht auf, zieht ihn auf und wird davor alt ──
  const zimmerCam = (t, s) => { const [auf, alt] = [s.w('pull back'), s.r(R('Around their'))]; return { x: glide(t, [[s.a - 0.8, 4], [s.a + 4.6, 26], [auf, 90], [alt, 110], [s.b + 1, 110]]), y: glide(t, [[s.a - 0.8, 10], [s.a + 4.6, 30], [auf, -30], [alt, -50], [s.b + 1, -50]]), z: glide(t, [[s.a - 0.8, 0.96], [s.a + 4.6, 1.015], [auf, 1.08], [alt, 1.16], [s.b + 1, 1.19]]) }; };
  const kindX = (t, s) => glide(t, [[s.w('get up') - 0.1, 830], [s.w('get up') + 0.8, 1160], [s.w('push the') - 0.2, 1160], [s.w('open and') + 1.4, 1270], [s.b + 1, 1270]]);
  const kindOpt = (t, s) => {
    const [p, c, d, o] = [s.w('pull back'), s.w('curtains'), s.w('push the'), s.w('open and')]; const alter = zu(t, s.r(R('Around their')) + 0.05, s.r(R('Around their')) + 1.6);
    let a = arme(HAENGT, SPALT, zu(t, p - 0.45, p - 0.02)); a = arme(a, WEIT, zu(t, c - 0.35, c + 0.35)); a = arme(a, DRUECKT, zu(t, d - 0.35, d + 0.05)); a = arme(a, OFFEN, zu(t, d + 0.15, o + 0.1)); a = arme(a, SIMS, zu(t, o + 0.35, o + 1.05));
    const w = s.w('get up'); const g = zu(t, o + 0.3, o + 1.3);
    return { t, arme: a, alter, ph: 1.7 * lin(w, w + 1.0, t) + 1.0 * g, amp: Math.max(Math.sin(Math.PI * lin(w - 0.05, w + 1.05, t)), 0.6 * Math.sin(Math.PI * g)), weht: 0.25 * Math.sin(t * 0.9) * zu(t, o, o + 0.6), nod: 0.4 * Math.sin(t * 0.7) - 0.6 * zu(t, s.w('air to') - 0.3, s.w('air to') + 0.3), h: 700 + 90 * alter };
  };
  const zimmer = (ctx, t, s, ohne = false) => {
    const [w, c, d, o] = [s.w('get up'), s.w('curtains'), s.w('push the'), s.w('open and')]; const auf = zu(t, c - 0.42, c + 0.4); const k = kindOpt(t, s); const wurf = lin(w - 0.36, w + 0.62, t);
    jugendzimmer(ctx, t, zimmerCam(t, s), {
      alter: k.alter, spalt: mix(14 + 2 * Math.sin(t * 1.3), 830, auf), wo: mix(0.705, 0.53, auf), offen: zu(t, d + 0.12, o + 0.25), liegt: wurf < 0.44 ? 1 : 0, wurf: wurf <= 0 ? -1 : wurf,
      worte: [xo(lin(s.w('Next summer') - 0.05, s.w('Next summer') + 0.3, t)), xo(lin(s.w('summer') - 0.05, s.w('summer') + 0.3, t))],
      figur: wurf < 0.44 || ohne ? null : (cc) => kindHinten(cc, kindX(t, s), 964, k.h, k),
    });
    lichtsaum(ctx, 0.4 * zu(t, c, c + 1), 990, 420);
  };
  const PLATZ = [1690, 1640, 1560]; // hier steht das Kind im nächsten Bild: x, y der Füße, Größe
  const kindVorn = (c, t, q, von) => { const v = von ?? PLATZ; const [x, y, h] = [mix(v[0], PLATZ[0], q), mix(v[1], PLATZ[1], q), Math.exp(mix(Math.log(v[2]), Math.log(PLATZ[2]), q))]; kindHinten(c, x, y, h, { t, arme: SIMS, alter: 1, weht: 0.25 * Math.sin(t * 0.9), nod: 0.4 * Math.sin(t * 0.7) - 0.6, l: mix(0.3, 0.9, q), r: mix(1, 0.25, q) }); };

  // ── S.04, S.05 · Licht: die Glut am Horizont · ohne Ton: die Linie kommt zur Ruhe, oder dahinter steht schon die nächste ──
  let still = false; // während des Übergangs malt der Übergang die Figur
  const hitze = (ctx, t, s) => { const z = s.r(R("Maybe it's just")); hitzelinien(ctx, t, { x: glide(t, [[s.a - 1, -40], [z, 20], [s.b + 1, 60]]), y: glide(t, [[s.a - 1, 30], [z, 0], [s.b + 1, -50]]), z: glide(t, [[s.a - 1, 1.0], [z, 1.05], [s.b + 1, 1.0]]) }, { ruht: zu(t, s.a + 0.3, s.a + 1.7), hoeher: zu(t, z + 0.35, s.w('way up') + 0.25), figur: still ? null : (c) => kindVorn(c, t, 1) }); };

  // ── S.06, S.07 · Licht: der Morgen kommt über den Rand · riesig: die Wanne · ohne Ton: alles hängt an dem einen Hahn ──
  const wanne7 = (ctx, t, s) => {
    const tap = s.w('tap'); const u = lin(s.a + 0.15, s.a + 2.45, t); const f = s2(u);
    rueckfahrt(ctx, t, f, { morgen: zu(t, s.a + 0.3, tap + 0.1), strahl: 1, du: false, leiter: 0, wasser: 0.86 });
    const g = zu(t, tap - 0.12, tap + 0.3) * (1 - 0.45 * zu(t, tap + 0.5, tap + 1.4)); // das Handrad fängt das erste Licht
    if (g > 0 && f > 0.98) glanz(ctx, ORT.hahn[0], ORT.hahn[1] - 0.74 * ORT.hahn[2], 90 + 40 * g, g, t);
  };

  // ── S.08, S.09 · Licht: die Sonne steht tief · riesig: Hahn und Rand · ohne Ton: die drei legen den Plan hin, ihr Licht wird zur Leiter ──
  const randCam = (t, s) => { const o = s.r(R('One day,')); return { x: glide(t, [[s.a - 0.7, 0], [o, 0], [s.b + 1, 14]]), y: glide(t, [[s.a - 0.7, 10], [o, 10], [s.b + 1, -60]]), z: glide(t, [[s.a - 0.7, 1.0], [o, 1.05], [s.b + 1, 1.0]]) }; };
  const rand = (ctx, t, s) => { const [p, o, h] = [s.w('plan on'), s.r(R('One day,')), s.w('carry it')]; planrand(ctx, t, randCam(t, s), { legt: lin(p - 0.95, p + 0.25, t), tritt: zu(t, o - 0.15, o + 0.5), licht: lin(o + 0.1, h + 0.35, t), schaut: zu(t, o, o + 0.45), talk: [0, 0, 0] }); };

  // ── S.10 bis S.12 · Licht: Morgensonne auf Messing · riesig: das Handrad · ohne Ton: das Kind klettert als Erstes hinauf und dreht ──
  const radCam = (t, s) => { const k = s.w('that kid'); const c = s.r(R('Is that worth')); return { x: glide(t, [[s.a - 0.7, -60], [k + 0.8, 0], [c, 40], [s.b + 1, 30]]), y: glide(t, [[s.a - 0.7, 70], [k + 0.8, 10], [c, -20], [s.b + 1, -20]]), z: glide(t, [[s.a - 0.7, 1.05], [k + 0.8, 1.02], [c + 0.6, 1.08], [s.b + 1, 1.05]]) }; };
  const rad = (ctx, t, s) => {
    const [k, c, n] = [s.w('that kid'), s.r(R('Is that worth')), s.w('Subscribe')];
    const ruck = lin(n - 0.02, n + 0.55, t); const dreh = 0.07 * Math.sin(Math.max(0, t - c) * 2.2) * zu(t, c + 0.4, c + 0.9) * (1 - zu(t, n - 0.3, n)) + 0.52 * (1 - Math.exp(-7 * ruck) * Math.cos(9 * ruck)) * (ruck > 0 ? 1 : 0);
    handrad(ctx, t, radCam(t, s), { kind: mix(0.25, 1, s2(lin(s.a - 0.4, s.w('the window') + 0.4, t))), greift: zu(t, s.w('the window') - 0.4, s.w('the window') + 0.35), schaut: zu(t, c + 0.3, c + 0.8) * (1 - zu(t, n - 0.35, n - 0.05)), schild: lin(n - 0.1, n + 0.32, t), dreh, strahl: 0.7 - 0.5 * zu(t, n, n + 0.6), leuchtet: zu(t, k, k + 0.8) * 0.5 + 0.5 * zu(t, n - 0.1, n + 0.3) });
  };

  // ── S.13 bis S.15 · Licht: erst die Taschenlampe, dann der Morgen · ohne Ton: die riesige Wanne war aus Papier ──
  const lampeDing = makeThing({ long: 980, hold: [0, 0] }, (c, { tilt, turn, light, shade }) => {
    const v = space({ tilt, turn });
    turnedBody(c, v, [[-380, 62], [330, 62]], { colours: ['#2f3f8c', '#8fa4ee', '#141a4c'], light, shade });
    turnedBody(c, v, [[330, 66], [400, 112], [540, 122]], { colours: ['#d79f38', '#ffe9a6', '#7a5222'], light, shade, end: ['#fffbe2', '#fffbe2', '#feeaa8'] });
  });
  const modellCam = (t, s) => { const [l, z] = [s.w('I will share'), s.w('waitlist')]; return { x: glide(t, [[s.a - 0.6, 90], [l, 30], [z, -20], [z + 3, -30]]), y: glide(t, [[s.a - 0.6, -40], [l, -10], [z, 10], [z + 3, 20]]), z: glide(t, [[s.a - 0.6, 1.16], [l, 1.08], [z + 3, 1.03]]) }; };
  const modell = (ctx, t, s) => {
    const l = s.w('I will share');
    bastelbild(ctx, t, modellCam(t, s), {
      nacht: Math.max(0.001, 1 - zu(t, l + 0.25, l + 1.25)), strahl: (1 - zu(t, l - 0.02, l + 0.16)) * (0.97 + 0.03 * Math.sin(t * 9)), hand: 1 - zu(t, l + 0.1, l + 0.85), blatt: t - s.w('waitlist') + 0.3,
      handBild: (c, [x, y]) => { const opt = { look: LOOK.yellow, side: 'left', pose: POSE.knife, yaw: 6, roll: -48, l: 0.9, r: 0.1, top: 0.4, t }; const g = handAt(0, 0, 380, opt).grip; hand(c, x + 176 - g.x, y + 118 - g.y, 380, { ...opt, holds: lampeDing.held() }); },
    });
  };
  const modellbild = (ctx, t, s) => { modell(ctx, t, s); lichtsaum(ctx, 0.65 * zu(t, s.w('I will share') + 0.25, s.w('I will share') + 1.25), 900, 480); };
  const endCam = (t, e) => { const v = t - e; return { x: 26 * Math.sin(v * 0.3), y: -150 + 8 * Math.sin(v * 0.42 + 1), z: 0.8 + 0.012 * Math.cos(v * 0.27) }; }; // oben bleibt ein Himmel frei, breit genug für zwei Kacheln
  const endbild = (ctx, t, e) => { wannenbild(ctx, t, endCam(t, e), { morgen: 1, strahl: 0, tropfen: 1, leiter: 1, leute: ALLE.map((p, i) => ({ ...p, u: p.u + 0.006 * Math.sin(t * 0.6 + i * 2) })), du: false, dreh: 0.25 * Math.sin((t - e) * 0.35) }); lichtsaum(ctx, 0.8, 900, 430); };
  const morgen = (s, e) => lichtband({ A: (t) => imBild(modellCam(t, s), 1, MODELL.x, MODELL.y).slice(0, 2).concat(MODELL.b * modellCam(t, s).z), B: (t) => { const [x, y, z] = imBild(endCam(t, e), 1, ORT.x, ORT.y); return [x, y, ORT.b * z]; } });
  const ENDE = 1.5;
  const werkstatt = (ctx, t, s) => {
    const e = s.w('pinned comment') + 0.95; const u = lin(e, e + ENDE, t);
    if (u <= 0) return modellbild(ctx, t, s);
    if (u >= 1) return endbild(ctx, t, e);
    morgen(s, e).fn(ctx, u, (c) => modellbild(c, t, s), (c) => endbild(c, t, e), t);
  };

  const saum = (bild, a, x, y) => (ctx, t, s) => { bild(ctx, t, s); lichtsaum(ctx, typeof a === 'function' ? a(t, s) : a, x, y); };
  return [
    { id: R('Next summer'), cam: zimmerCam, draw: zimmer, out: (next, s) => {
      const tr = glutsteigt({ lead: 0.4, dur: 1.4, A: (t) => feld(zimmerCam(t, s), 1, [FE[0] + FE[2] / 2, FE[1] + FE[3] / 2, FE[2], FE[3]]), wer: (ctx, q, u, t) => { const [x, y, z] = imBild(zimmerCam(t, s), 1.08, kindX(t, s), 964); const wie = (c) => kindVorn(c, t, q, [x, y, kindOpt(t, s).h * z]);
        if (q >= 0.98) return wie(ctx);
        const nur = foto(ctx, 'S.04 Umriss', wie); const mit = foto(ctx, 'S.04 Figur', (c) => { wie(c); lichtsaum(c, 0.4 * (1 - q), 990, 420); c.globalCompositeOperation = 'destination-in'; c.drawImage(nur, 0, 0, W, H); }); // der Lichtsaum des Zimmers liegt auch auf der Figur, sonst springt sie im ersten Bild heller
        ctx.drawImage(mit, 0, 0, W, H); } });
      return { ...tr, fn(ctx, u, before, after, t) { if (u <= 0) return before(ctx); if (u >= 1) return after(ctx); return tr.fn(ctx, u, (c) => zimmer(c, t, s, true), (c) => { still = true; try { after(c); } finally { still = false; } }, t); } };
    } },
    { id: R("Maybe it's as bad"), draw: hitze, out: schwenk({ dx: -1, lead: 0.35, dur: 1.1, saum: 560 }) },
    { id: R('Which one it'), draw: saum(wanne7, (t, s) => 0.7 * zu(t, s.a + 0.9, s.a + 2.4), 1000, 380), fast: (s) => [[s.a + 0.3, s.a + 2.2]], out: (next) => radblende({ A: () => [ORT.hahn[0], ORT.hahn[1] - 0.74 * ORT.hahn[2], ORT.hahn[2]], B: (t) => { const [x, y, z] = imBild(randCam(t, next.s), 1, ...RAND8.rad); return [x, y, 780 * z]; }, lead: 0.12, dur: 1.15 }) },
    { id: R('These three machines'), draw: saum(rand, 0.75, 860, 480), out: schwenk({ dy: -1, lead: 0.4, dur: 1.2, saum: 560 }) },
    { id: R('We make these'), draw: saum(rad, 0.6, 840, 470), out: (next, s) => radkippt({ A: (t) => { const [x, y, z] = imBild(radCam(t, s), 1, RADM[0], RADM[1]); return [x, y, RADM[2] * z, RADM[2] * z]; }, B: (t) => { const [x, y, z] = imBild(modellCam(t, next.s), 1, MODELL.x + 0.33 * MODELL.b, MODELL.y - 0.914 * MODELL.b); return [x, y, 0.092 * MODELL.b * z, 0.024 * MODELL.b * z]; }, lead: 0.3, dur: 1.2 }) },
    { id: R('Want to learn', 2), draw: werkstatt },
  ];
};

/** Ein Lichtstern auf dem Messing */
function glanz(ctx, x, y, r, a, t) {
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(x, y);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 2.6); g.addColorStop(0, `rgba(255,236,176,${0.85 * a})`); g.addColorStop(0.35, `rgba(255,190,90,${0.35 * a})`); g.addColorStop(1, 'rgba(255,170,80,0)'); ctx.fillStyle = g; ctx.fillRect(-r * 3, -r * 3, r * 6, r * 6);
  ctx.rotate(0.12 * Math.sin(t)); ctx.fillStyle = `rgba(255,250,226,${a})`;
  for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(-7, 0); ctx.lineTo(0, -r * (i % 2 ? 1.5 : 2.2)); ctx.lineTo(7, 0); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
void clamp; void kf; void q4; void RAD10;
