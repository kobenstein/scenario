// Film #130 · Akt 6 (Station F): „So what do I get?“ Zwei Welten, die lange gleich aussehen, und dann ein Bett in beiden.
import fs from 'node:fs';
import { clamp, glide, kf, lin, mix, q4, s2, spoken, words, xo } from '../../../../bausatz/index.mjs';
import { feld, imBild, portal } from '../lib/s4b_teile.mjs';
import { daemmer, lachenwisch, schwenk } from '../lib/s5b_teile.mjs';
import {
  bettraum, blaettern, brunnen, buch, decke, doppelseite, faecherbild, faecherort, feldmitluecken, flutwisch, gaerten, glasglocke, hahnUndMantel, handfahrt, hauswand, lakenwisch, LEERHAND, MANTEL, nachbarhaus, regenhand, RUND, SCHWELLE, staubwisch, tapetenhand, tapetenwisch, TROPFORT, wandschnitt, wannenrand,
} from '../lib/s6_teile.mjs';
import { zeilen } from '../lib/zeichen.mjs';

const ZEILENSTART = (id) => JSON.parse(fs.readFileSync(new URL('../data/rows.json', import.meta.url), 'utf8')).find((z) => z.id === id).start;

const [W2, H2] = [960, 540];

export default (T) => {
  const R = zeilen(T);

  // Abendlicht je Bild: [Schlüssel, [x, y, Weite], hell, dunkel]
  const mit = (draw, ...d) => (ctx, t, s) => { draw(ctx, t, s); daemmer(ctx, ...d); };

  // ── 6.01 bis 6.04 · Licht: tiefe Sonne auf der Hauswand · riesig: die Skeptikerfigur · ohne Ton: sie löst die Arme, nickt und hält dir die leere Hand hin ──
  const wandCam = (t, s) => ({ x: glide(t, [[s.a - 0.7, -90], [s.b + 0.8, 30]]), y: glide(t, [[s.a - 0.7, -30], [s.b + 0.8, -22]]), z: mix(0.98, 1.07, s2(lin(s.a - 0.7, s.b + 0.8, t))) });
  const wand = (ctx, t, s) => { const [f, n, g] = [s.r(R('And then asks')), s.r(R('Fine')), s.r(R('So what do I get'))]; hauswand(ctx, t, wandCam(t, s), { offen: q4(lin(f + 0.5, f + 1.7, t)), nickt: s2(lin(n, n + 0.22, t)) - s2(lin(n + 0.3, n + 0.65, t)), haelt: q4(lin(g - 0.25, g + 0.6, t)), blick: s2(lin(f, f + 0.8, t)) }); };

  // ── 6.05 · Licht: ein heller Fleck im Regenhimmel · riesig: die leere Hand · winzig: der Tropfen · ohne Ton: ein einziger Tropfen fällt hinein ──
  const handCam = (t, s) => ({ x: glide(t, [[s.a - 0.7, 40], [s.b + 0.8, -30]]), y: glide(t, [[s.a - 0.7, 20], [s.b + 0.8, 0]]), z: mix(1.0, 1.08, s2(lin(s.a - 0.6, s.b + 0.8, t))) });
  const tropf = (ctx, t, s) => regenhand(ctx, t, handCam(t, s), { fall: t - (s.w('nothing') - 0.55) });

  // ── 6.06 bis 6.08 · Licht: Lampe über dem Buch · riesig: zwei Seiten, spiegelgleich · ohne Ton: WITHOUT THE PLAN und WITH THE PLAN werden Strich für Strich dasselbe Bild, derselbe Sturm ──
  const buchCam = (t, s) => ({ x: glide(t, [[s.a - 0.7, -30], [s.b + 0.8, 0]]), y: glide(t, [[s.a - 0.7, 30], [s.b + 0.8, 0]]), z: mix(1.05, 0.985, s2(lin(s.a - 0.7, s.b + 0.8, t))) });
  const zwei = (ctx, t, s) => {
    const m = s.w('middle');
    buch(ctx, t, buchCam(t, s), {
      p: kf(t, [[s.a + 0.35, 0], [s.r(R('Until about')), 0.56, (x) => x], [m + 1.15, 1.02, (x) => x]]), titel: s2(lin(s.w('with the plan') - 0.4, s.w('with the plan') + 0.1, t)), mitte: s2(lin(m, m + 0.5, t)),
      hitze: s2(lin(s.w('heat') - 0.3, s.w('heat') + 0.3, t)) - 0.55 * s2(lin(s.w('storms') - 0.4, s.w('storms'), t)), sturm: s2(lin(s.w('storms') - 0.45, s.w('storms') + 0.15, t)),
    });
  };

  // ── 6.09, 6.10 · Licht: der Himmel auf dem Papier · riesig: ein Himmel, der nichts sagt · winzig: du mit dem Spaten · dann laufen am Buchrücken zwei Farben auseinander ──
  const himmelCam = (t, s) => { const a = s.r(R('And then, slowly')); return { x: glide(t, [[s.a - 0.7, 0], [s.b, 0]]), y: glide(t, [[s.a - 0.7, 0], [a - 0.3, -8], [a + 2.4, -90], [s.b + 0.6, -96]]), z: glide(t, [[s.a - 0.7, 0.985], [a - 0.3, 1.0], [a + 2.4, 1.5], [s.b + 0.6, 1.62]]) }; };
  const himmel = (ctx, t, s) => { const a = s.r(R('And then, slowly')); doppelseite(ctx, t, himmelCam(t, s), { tut: lin(s.a + 0.35, s.a + 2.5, t), schaut: s2(lin(s.w('sky') - 0.4, s.w('sky') + 0.3, t)), farbe: kf(t, [[a + 0.3, 0], [s.w('slowly') + 0.5, 0.12], [s.w('part') + 0.75, 1, s2]]) }); };

  // ── 6.11 bis 6.13 · Licht: links Glut, rechts Mond durch denselben Spalt · riesig: ein Bett · ohne Ton: dasselbe Zimmer, in der Mitte geteilt, beide wach, beide heben dieselbe Hand ──
  const bettCam = (t, s) => { const [z, k] = [s.r(R('Two people lie')), s.r(R('Both are a child'))]; return { x: glide(t, [[s.a - 1.5, 0], [s.b + 0.8, 0]]), y: glide(t, [[s.a - 1.5, -322], [z - 0.7, -318], [s.w('bedroom') + 0.2, 0], [k, 0], [k + 1.6, 12], [s.b + 0.8, 14]]), z: glide(t, [[s.a - 1.5, 3.5], [z - 0.7, 3.1], [s.w('bedroom') + 0.2, 1.0], [k, 1.03], [k + 1.6, 1.12], [s.b + 0.8, 1.14]]) }; };
  const bett = (ctx, t, s) => { const k = s.r(R('Both are a child')); bettraum(ctx, t, bettCam(t, s), { spalt: 10 + 3 * Math.sin(t * 0.8), hebt: q4(lin(k - 0.1, k + 1.2, t)), malt: s2(lin(s.w('know') - 0.2, s.w('know') + 0.5, t)),
    worte: (c) => { // auf den Vorhang gestickt, wird mit ihm klein
      const a = 1 - s2(lin(s.w('Two people') - 0.55, s.w('Two people') + 0.1, t));
      if (a <= 0) return;
      const [l, r] = [spoken(T, 'near the end', 'end', s.a), spoken(T, 'of the century', 'century', s.a, { 2: 'CENTURY' })];
      c.save(); c.globalAlpha *= a;
      const rund = [...Array.from({ length: 8 }, (_, i) => [1.3 * Math.cos(i * 0.785) + 0.4, 1.3 * Math.sin(i * 0.785) + 0.5, 1]), [0, 0, 0]]; // ein dunkler Saum, damit die Schrift auf den hellen Falten steht
      for (const [dx, dy, d] of rund) words(c, t, l, 934 + dx, 234 + dy, { size: 38, align: 'right', dur: 0.45, color: d ? '#4a1830' : '#fff8e6' });
      for (const [dx, dy, d] of rund) words(c, t, r, 986 + dx, 234 + dy, { size: 38, dur: 0.45, color: d ? '#14226a' : '#ffffff' });
      c.restore();
    } }); };

  // ════ links: die Welt ohne Plan ════
  const fahrt = (t, s, x0, x1, y0 = 0, y1 = 0, z0 = 1, z1 = 1.06) => { const u = lin(s.a - 0.7, s.b + 0.8, t); return { x: mix(x0, x1, u), y: mix(y0, y1, u), z: mix(z0, z1, u) }; };
  // 6.14 · Licht: die Glut am Horizont · riesig: die Tafel · ohne Ton: LAST SUMMER, NEXT SUMMER länger, PROBABLY
  const gartenCam = (t, s) => fahrt(t, s, 50, -50, 10, -14, 1.0, 1.07);
  const garten = (ctx, t, s) => gaerten(ctx, t, gartenCam(t, s), { alt: (lin(s.w('last summer') - 0.1, s.w('last summer') + 0.8, t)), neu: (lin(s.w('next one') - 0.1, s.w('next one') + 0.9, t)), wohl: s2(lin(s.w('probably') - 0.1, s.w('probably') + 0.35, t)) });
  // 6.15 · Licht: ein warmer Schein im Glas · riesig: ein einziger Maiskolben · ohne Ton: er liegt da wie ein Schmuckstück, dahinter nur Stoppeln
  const glasCam = (t, s) => fahrt(t, s, -34, 34, 16, 0, 1.0, 1.1);
  // 6.16 · Licht: die Fenster · ohne Ton: in jedem Fenster schlafen Menschen auf dem Boden
  const vollCam = (t, s) => fahrt(t, s, 30, -20, 0, 8, 1.02, 1.09);
  // 6.17 · Licht: Glut von rechts · riesig: ein trockener Kreis · winzig: die Familie von oben, sie geht
  const trockenCam = (t, s) => fahrt(t, s, 40, -20, 60, 10, 0.98, 1.06);

  // ════ rechts: die Welt mit Plan ════
  // 6.18, 6.19 · Licht: Mond · riesig: ein Papierfächer · ohne Ton: es ist heiß, das Thermometer steht höher als auf dem alten Foto
  const faecherCam = (t, s) => { const b = s.r(R('Hotter than')); return { x: glide(t, [[s.a - 0.6, -190], [b - 0.3, -130], [b + 0.8, 760], [s.b + 0.8, 800]]), y: glide(t, [[s.a - 0.6, 10], [b - 0.3, 0], [b + 0.8, -30], [s.b + 0.8, -30]]), z: glide(t, [[s.a - 0.6, 1.0], [b - 0.3, 1.04], [b + 0.8, 1.0], [s.b + 0.8, 1.04]]) }; };
  const faecher = (ctx, t, s) => { const b = s.r(R('Hotter than')); faecherbild(ctx, t, faecherCam(t, s), { steigt: s2(lin(b + 0.2, b + 1.2, t)) }); };
  const feldCam = (t, s) => fahrt(t, s, -60, 60, 10, -10, 1.0, 1.06);
  // 6.21, 6.22 · Licht: Mond · ohne Ton: dasselbe Haus, dunkel, die Schwelle ist leer
  const leerCam = (t, s) => { const b = s.r(R('That family never')); return { x: glide(t, [[s.a - 0.7, -40], [b - 0.3, -10], [b + 1.0, 0], [s.b + 0.8, 0]]), y: glide(t, [[s.a - 0.7, 0], [b - 0.3, 6], [b + 1.0, SCHWELLE[1] - 640], [s.b + 0.8, SCHWELLE[1] - 636]]), z: glide(t, [[s.a - 0.7, 1.0], [b - 0.3, 1.04], [b + 1.0, 1.75], [s.b + 0.8, 1.82]]) }; };
  // 6.23 · Licht: der Mond liegt im Wasser · ohne Ton: derselbe Brunnen, voll, daneben schläft die Familie in ihren Betten
  const wasserCam = (t, s) => { const w = s.w('tonight'); return { x: glide(t, [[s.a - 0.7, -230], [w - 0.4, -170], [w + 1.0, 420], [s.b + 0.8, 460]]), y: glide(t, [[s.a - 0.7, 0], [w - 0.4, -10], [w + 1.0, -90], [s.b + 0.8, -96]]), z: glide(t, [[s.a - 0.7, 1.12], [w - 0.4, 1.06], [w + 1.0, 1.0], [s.b + 0.8, 1.05]]) }; };
  // 6.24 · Licht: links Glut, rechts Mond · riesig: die Mauer · ohne Ton: Kopf an Kopf, dazwischen eine Wand
  const kick = (s) => s.a + 3.75;
  const mauerCam = (t, s) => { const k = kick(s); return { x: glide(t, [[s.a - 0.7, 0], [s.a + 1.9, 0], [k - 0.2, 330], [k + 1, 380]]), y: glide(t, [[s.a - 0.7, 0], [s.a + 1.9, 6], [k - 0.2, 60], [k + 1, 66]]), z: glide(t, [[s.a - 0.7, 1.0], [s.a + 1.9, 1.03], [k - 0.2, 1.3], [k + 1, 1.34]]) }; };
  const mauer = (ctx, t, s) => wandschnitt(ctx, t, mauerCam(t, s), { strampelt: s2(lin(kick(s) - 0.35, kick(s) + 0.35, t)) });
  // 6.25 · Licht: das Fenster an der Decke · riesig: die Decke · ohne Ton: der goldene Topf glimmt als Fleck und verdunstet
  const deckeCam = (t, s) => fahrt(t, s, -40, 40, -16, 16, 1.0, 1.06);
  const oben = (ctx, t, s) => {
    const [g, h] = [s.w('all that money'), s.w("and it's still")];
    decke(ctx, t, deckeCam(t, s), {
      auto: lin(s.a + 0.75, s.a + 3.5, t), geld: lin(g - 0.3, g + 0.5, t), weg: lin(h - 0.1, h + 1.3, t),
      worte: (c) => { const o = { size: 104, color: '#fff8e4', dur: 0.4 }; words(c, t, spoken(T, 'all that money', 'money', s.a), 250, 744, o); words(c, t, spoken(T, "and it's still hot", 'hot', s.a), 250, 856, o); },
    });
  };
  // 6.26, 6.27 · Licht: das Fenster · ohne Ton: die Hand an der Tapete, drüben nur ein stilles Haus, eine Grille
  const handwandCam = (t, s) => { const b = s.r(R('From that bed')); return { x: glide(t, [[s.a - 0.7, -330], [b - 0.2, -290], [b + 1.4, 800], [s.b + 0.8, 850]]), y: glide(t, [[s.a - 0.7, 20], [b + 1.4, -20], [s.b + 0.8, -20]]), z: glide(t, [[s.a - 0.7, 1.04], [b, 1.08], [b + 1.4, 1.06], [s.b + 0.8, 1.12]]) }; };

  // ── 6.28 bis 6.33 · Licht: Emaille · riesig: die Wasserlinie · winzig: Zäune, ein Dach · ohne Ton: Treibgut am Rand, ein Teelöffel geht von Hand zu Hand, der Saum darüber ist trocken, die Postkarte treibt fort ──
  const wannenCam = (t, s) => { const [d, v, h, g, n] = [s.r(R('A lot of the damage')), s.r(R('The tub is still')), s.r(R('But the water has')), s.r(R("That's what the skeptic")), s.r(R('Not the old'))]; return { x: glide(t, [[s.a - 0.7, -120], [d, -60], [v - 0.5, 290], [v + 0.5, 1360], [h - 0.35, 1420], [h + 0.75, 2560], [g, 2590], [n + 0.4, 2640], [s.b + 0.8, 2820]]), y: glide(t, [[s.a - 0.7, 10], [v - 0.5, -20], [v + 0.5, -110], [h - 0.35, -116], [h + 0.75, -20], [n, 0], [s.b + 0.8, 50]]), z: glide(t, [[s.a - 0.7, 1.0], [d, 1.05], [v - 0.5, 1.12], [v + 0.5, 1.0], [h - 0.35, 1.03], [h + 0.75, 1.1], [s.b + 0.8, 1.16]]) }; };
  const wanne = (ctx, t, s) => {
    const [v, h, g, n] = [s.r(R('The tub is still')), s.r(R('But the water has')), s.r(R("That's what the skeptic")), s.r(R('Not the old'))];
    wannenrand(ctx, t, wannenCam(t, s), { worte: (c) => words(c, t, spoken(T, 'stopped', 'rising', h - 0.2, { 'rising.': 'RISING' }), 3060, 262, { size: 92, color: '#2a3478', dur: 0.4 }), loeffel: t > v - 0.6 ? t - v - 0.75 : null, rand: s2(lin(h + 0.5, h + 1.2, t)), da: xo(lin(g - 0.45, g + 0.25, t)) - q4(lin(n + 0.1, n + 0.9, t)), finger: s2(lin(g + 0.25, g + 1.6, t)), karte: lin(n - 0.6, s.b + 1.4, t) });
  };

  // ── 6.34 bis 6.36 · Licht: ein heller Fleck auf den Fliesen · riesig: der geschlossene Hahn, dann der Mantel · ohne Ton: ein Tropfen, der nicht fällt; sie sieht dich an, zieht den Mantel aus und hält ihn dir hin, darin MY VERDICT ──
  const schluss = ZEILENSTART('7.01');
  const mantelCam = (t, s) => {
    const w = s.r(R("We don't know"));
    const [von, bis] = [w + 2.7, schluss - 0.95]; // danach steht das Bild genau nach der Naht
    const [zx, zy, zw] = MANTEL.zettel;
    const ende = 320 / zw;
    const z = Math.exp(mix(Math.log(1.06), Math.log(ende), q4(lin(von, bis, t)) * 0.7 + s2(lin(von, bis, t)) * 0.3));
    const u = (z - 1.06) / (ende - 1.06) * (ende / z); // der Zettel läuft geradlinig auf seinen Platz
    const vor = lin(s.a - 0.7, von, t);
    const start = { x: glide(t, [[s.a - 0.7, -150], [w - 0.4, 0], [von, 70]]), y: mix(-60, 0, s2(vor)) };
    return { x: mix(start.x, zx - W2, u), y: mix(start.y, zy - H2 + 20 / ende, u), z };
  };
  const mantel = (ctx, t, s) => { const [b, w] = [s.r(R('Is that enough')), s.r(R("We don't know"))]; hahnUndMantel(ctx, t, mantelCam(t, s), { blick: s2(lin(b - 0.1, b + 0.5, t)), aus: lin(w + 0.35, w + 1.75, t), zettel: s2(lin(w + 1.5, w + 2.0, t)), ruhe: s2(lin(w + 3.2, schluss - 1.3, t)) }); };

  return [
    { id: R('The skeptic takes'), draw: mit(wand, 'wand', [1100, 460, 900], '#f2e6ee', '#8478b4'), out: (next, s) => handfahrt({ A: (t) => { const [x, y, z] = imBild(wandCam(t, s), 1, ...LEERHAND); return [x, y, 186 * z]; }, B: (t) => { const [x, y, z] = imBild(handCam(t, next.s), 1, 940, 680); return [x, y, 880 * z]; }, lead: 0.4, dur: 1.2 }) },
    { id: R('In the weather'), draw: mit(tropf, 'hand', [900, 520, 900], '#f2eef6', '#8a86c0'), out: (next, s) => lachenwisch({ von: (t) => { const [x, y, z] = imBild(handCam(t, s), 1, ...TROPFORT); return [x, y, 58 * z, 0.36]; }, lead: 0.5, dur: 1.2, seed: 9, kante: '#5a7ab8', tint: '#a9c4e4' }) },
    { id: R('Put two worlds'), draw: mit(zwei, 'buch', [960, 470, 860], '#ecdfd8', '#6660a4'), out: (next, s) => blaettern((t) => buchCam(t, s), (t) => himmelCam(t, next.s), 0.45, 1.15) },
    { id: R("You'd do everything"), draw: mit(himmel, 'buch', [960, 470, 860], '#ecdfd8', '#6660a4') },
    { id: R("It's a summer night"), pre: ZEILENSTART(R("It's a summer night")) - T.MR(5), draw: mit(bett, 'bett', [960, 560, 760], '#fff6ee', '#8a80b8'), out: schwenk({ dx: -1, lead: 0.55, dur: 1.35, wand: ['#2a1838', '#ffb060', '#c8683f'], breit: 110 }) },
    { id: R('In the first world'), draw: mit(garten, 'garten', [960, 460, 900], '#f6eef0', '#947eac'), out: staubwisch({ key: 'heiss', farben: ['#d98a54', '#ffd49a', '#8a4448'], lead: 0.65, dur: 1.45 }) },
    { id: R('Food has become'), draw: mit((ctx, t, s) => glasglocke(ctx, t, glasCam(t, s), {}), 'glas', [960, 460, 640], '#fff6ee', '#8a7ab0'), out: schwenk({ dx: -1, lead: 0.72, dur: 1.05, saum: 460 }) },
    { id: R('And the house next'), draw: (ctx, t, s) => nachbarhaus(ctx, t, vollCam(t, s), { voll: true }), out: schwenk({ dy: 1, lead: 0.22, dur: 1.0, saum: 420 }) },
    { id: R('A family moved'), draw: mit((ctx, t, s) => brunnen(ctx, t, trockenCam(t, s), { geht: t - s.a }), 'brunnen', [900, 600, 900], '#f4ecf0', '#8f80b0'), out: (next, s) => portal({ A: (t) => feld(trockenCam(t, s), 1, [RUND[0], RUND[1], 2 * RUND[2] + 8, 2 * RUND[2] + 8]), B: (t) => feld(faecherCam(t, next.s), 1, faecherort(t)), lead: 0.5, dur: 1.1, rad: 1 }) },
    { id: R('In the second world'), draw: mit(faecher, 'faecher', [1000, 420, 900], '#e2e4f4', '#7a80bc'), out: schwenk({ dx: 1, lead: 0.5, dur: 1.15, saum: 420 }) },
    { id: R('The harvests have'), draw: mit((ctx, t, s) => feldmitluecken(ctx, t, feldCam(t, s)), 'feld', [800, 420, 900], '#eee6ee', '#7470b4'), out: staubwisch({ key: 'dunst', farben: ['#8aa4d8', '#e6eefc', '#4a64a8'], lead: 0.65, dur: 1.45, nach: -1 }) },
    { id: R('But next door'), draw: (ctx, t, s) => nachbarhaus(ctx, t, leerCam(t, s), { voll: false }), out: schwenk({ dy: -1, lead: 0.4, dur: 1.15, saum: 460 }) },
    { id: R('Their well still'), draw: mit((ctx, t, s) => brunnen(ctx, t, wasserCam(t, s), { wasser: true }), 'brunnen', [900, 600, 900], '#f4ecf0', '#8f80b0'), out: tapetenwisch(0.5, 1.25) },
    { id: R('Neither of the two'), draw: mit(mauer, 'mauer', [960, 560, 820], '#f4eef2', '#8a86bc'), out: lakenwisch(0.45, 1.15) },
    { id: R('So the one in the better'), pre: -1.35, draw: mit(oben, 'decke', [1240, 500, 820], '#dcdcf0', '#7078b8'), out: schwenk({ dy: 1, lead: 0.5, dur: 1.15, saum: 460 }) },
    { id: R('How could they'), draw: (ctx, t, s) => tapetenhand(ctx, t, handwandCam(t, s), { zirpt: s2(lin(s.r(R('From that bed')) + 0.8, s.r(R('From that bed')) + 1.5, t)) }), out: flutwisch(0.5, 1.25) },
    { id: R('And the thought'), draw: mit(wanne, 'wanne', [1000, 420, 900], '#ccccde', '#6a70b0'), out: schwenk({ dy: -1, lead: 0.45, dur: 1.15, saum: 420 }) },
    { id: R('An end to it'), draw: mantel },
  ];
};
