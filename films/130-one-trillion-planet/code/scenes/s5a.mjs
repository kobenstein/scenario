// Film #130, Station E, Teil 2: „In Weirton, West Virginia, …“ bis zu Astras Satz über die Stadt (5.01 bis 5.20). Der Clip C6 liegt dazwischen.
import fs from 'node:fs';
import { clamp, glide, H, halo, kf, lin, mix, openInto, orbitStage, P, q4, s2, spoken, stage, type, W, words, xo } from '../../../../bausatz/index.mjs';
import { zeilen } from '../lib/zeichen.mjs';
import { nahtEF } from '../lib/s5b_teile.mjs';
import { feld, portal } from '../lib/s4b_teile.mjs';
import {
  appalachen, BEIN, beinfenster, einbein, GLUTSCHEIBE, hallenfeld, HALLENRECHT, hallentor, helmlampe, LETZTESFENSTER, mainstreet, montagehalle, NEUHALLE, neubau, OFEN, ofenhalle, ortsschild,
  PAPIERFENSTER, plattenfeld, scheinbild, schichtwechsel, SCHILD, stahlpfeiler, STRASSENGLUT, TAFEL, TRIKOT, vorstellung, weirton, WERKTOR, ZAHL, ZIEGELWAND, zitatwand,
} from '../lib/s5a_teile.mjs';

/** Beginn einer Zeile in s. Nur für `pre`: Der harte Schnitt liegt genau auf der Marke der Werbepause 4 */
const ZEILENSTART = (id) => JSON.parse(fs.readFileSync(new URL('../data/rows.json', import.meta.url), 'utf8')).find((z) => z.id === id).start;
const fahrt = (t, a, b, e = q4) => e(lin(a, b, t));
const torfeld = (S, [x, y, z, b, h] = WERKTOR) => { const [px, py] = S.pt(x, y, z); const k = S.k(z); return [px, py, b * k, h * k]; };

export default (T) => {
  const R = zeilen(T);

  // ── 5.01 · Licht: die Glut des Werks · riesig: das Stahlwerk im engen Tal · winzig: ein Mann in Orange · ohne Ton: WEIRTON, sein Werk, seine Häuser am Hang ──
  const talS = (t, s) => { const u = lin(s.a, s.b + 0.8, t); return stage({ x: mix(3, -5, u), h: mix(36.5, 27, u), d: mix(92, 52, u), yh: mix(250, 262, u), f: 1700 }); };
  const schildCam = (t, s) => ({ x: mix(-20, 46, lin(s.a, s.b, t)), y: mix(-10, 26, lin(s.a, s.b, t)), z: mix(1.0, 1.07, lin(s.a, s.b, t)) });
  const ort = (ctx, t, s) => { weirton(ctx, t, talS(t, s), {}); ortsschild(ctx, t, schildCam(t, s), {}); };

  // ── 5.02, 5.03 · Licht: der Ofen · riesig: drei Schatten · ohne Ton: drei Generationen vor derselben Glut, dann er ──
  const ofenCam = (t, s) => ({ x: glide(t, [[s.a - 0.6, -60], [s.w('three generations'), 20], [s.b + 0.7, 120]]), y: mix(-10, 16, lin(s.a, s.b, t)), z: mix(1.0, 1.1, s2(lin(s.a - 0.6, s.b + 0.6, t))) });
  const ofen = (ctx, t, s) => {
    const [los, drei] = [s.w('family') - 0.1, s.w('generations')];
    const da = [los, los + 0.62, Math.min(los + 1.3, drei - 0.1)];
    const n = s.r(R('His name is'));
    ofenhalle(ctx, t, ofenCam(t, s), { da: (i) => lin(da[i], da[i] + 0.95, t), dot: lin(n - 0.55, n + 0.75, t), name: xo(lin(s.w('Dot') - 0.1, s.w('Dot') + 0.5, t)) });
  };

  // ── 5.04 · Licht: das Werk am Ende der Straße · riesig: das Trikot · ohne Ton: derselbe Schein auf Trikot, Spielfeld und Kinderbett ──
  const scheinCam = (t, s) => ({ x: mix(-50, 66, s2(lin(s.a - 0.6, s.b + 0.6, t))), y: 0, z: mix(1.03, 1.1, lin(s.a - 0.6, s.b + 0.6, t)) });
  const schein = (ctx, t, s) => scheinbild(ctx, t, scheinCam(t, s), { an: (i) => s2(lin(0, 0.55, t - (s.a + [0.5, 1.15, 1.75][i]))) });

  // ── 5.05 · Licht: die Glutscheibe hinter den Händen · riesig: zwei Leute von vorn · ohne Ton: auf dem Namensschild steht statt des Namens die Halle ──
  const handCam = (t, s) => ({ x: mix(-24, 24, lin(s.a - 0.6, s.b + 0.6, t)), y: 0, z: mix(1.0, 1.09, lin(s.a - 0.6, s.b + 0.6, t)) });
  const haende = (ctx, t, s) => vorstellung(ctx, t, handCam(t, s), { auf: (i) => s2(lin(0, 0.3, t - (s.w('explain') - 0.1 + i * 0.5))) });

  // ── 5.06 · Licht: es geht aus · riesig: das dunkle Werk · ohne Ton: Fenster um Fenster wird blau ──
  const endeS = (t, s) => { const u = s2(lin(s.a - 0.6, s.b + 0.7, t)); return stage({ x: mix(-3, 3, u), h: mix(27, 31, u), d: mix(46, 58, u), yh: mix(226, 250, u), f: 1700 }); };
  const ende = (ctx, t, s) => {
    const los = s.w('ended') - 0.5;
    weirton(ctx, t, endeS(t, s), { glut: 1 - s2(lin(los, los + 0.7, t)), dunkel: 0.85 * s2(lin(los + 0.1, los + 1.2, t)), blau: (v) => s2(lin(0, 0.22, t - los - 0.1 - v * 1.05)) });
  };

  // ── 5.07 · Licht: die Morgensonne · riesig: die neue Halle · ohne Ton: auf derselben Platte wachsen Pfeiler, Wände, Dach, BATTERIES ──
  const bauS = (t, s) => { const u = s2(lin(s.a - 0.5, s.b + 0.6, t)); return orbitStage({ at: [0, 0], px: [mix(960, 950, u), mix(620, 640, u)], k: Math.exp(mix(Math.log(27), Math.log(34), u)), tilt: mix(0.3, 0.115, u), rot: mix(0.62, 0.2, u), f: 3400 }); };
  const bau = (ctx, t, s) => {
    const [neu, macht] = [s.w('new factory'), s.w('batteries')];
    neubau(ctx, t, bauS(t, s), {
      alt: 1 - lin(s.w('that same') - 0.1, neu - 0.3, t), raster: lin(s.w('same land') - 0.2, neu + 0.35, t), wand: lin(neu - 0.1, neu + 1.0, t), dach: lin(neu + 0.55, neu + 1.35, t), schrift: lin(macht - 0.55, macht + 0.1, t), tor: s2(lin(s.b - 0.9, s.b - 0.3, t)),
    });
  };

  // ── 5.08 bis 5.10 · Licht: erst helles Hallenlicht, dann warme Abendsonne · riesig: die leere Halle · ohne Ton: eine Maschine ohne Schrauben, Dot zieht die erste fest, setzt sich, nimmt den Helm ab ──
  const innenS = (t, s) => {
    const [dot, sitz] = [s.r(R('One of them was')), s.r(R('It would be nice'))];
    return stage({ x: glide(t, [[s.a - 0.6, -1.2], [dot, 0.9], [sitz + 0.2, 0.9], [s.b + 0.6, 0.45]]), h: glide(t, [[s.a - 0.6, 2.3], [dot, 1.5], [s.b + 0.6, 1.25]]), d: glide(t, [[s.a - 0.6, 9.5], [dot + 0.1, 5.4], [sitz, 4.9], [s.b + 0.6, 4.5]]), yh: glide(t, [[s.a - 0.6, 440], [dot, 500], [s.b + 0.6, 540]]) });
  };
  const innen = (ctx, t, s) => {
    const [dot, sitz] = [s.w('Dot') - 0.55, s.r(R('It would be nice'))];
    montagehalle(ctx, t, innenS(t, s), { schraube: lin(dot, sitz - 0.15, t), sitzt: lin(sitz - 0.1, sitz + 0.75, t), helm: lin(sitz + 0.65, sitz + 1.35, t), warm: s2(lin(sitz - 0.4, sitz + 0.9, t)) });
  };

  // ── 5.11 bis 5.14 · WOW · Licht: zwölftausend Stirnlampen · riesig: der Strom aus dem Tor · winzig: fünfhundert · ohne Ton: 12,000, dann ABOUT 500, der Rest der Straße bleibt dunkel ──
  const rest = 500 / ZAHL;
  const schichtS = (t, s) => {
    const [halle, ja, nein] = [s.r(R('The battery factory has')), s.r(R('So yes')), s.r(R('And no, it isn\'t enough'))];
    return orbitStage({
      at: [glide(t, [[s.a - 0.6, 0], [halle, 0], [ja, -26], [ja + 1.4, -29], [nein + 0.2, -28], [nein + 1.7, 2], [s.b + 0.6, 6]]), glide(t, [[s.a - 0.6, 20], [halle, 44], [ja, 36], [nein, 34], [nein + 1.7, 60], [s.b + 0.6, 70]])],
      px: [960, 640],
      k: Math.exp(glide(t, [[s.a - 0.6, Math.log(26)], [s.a + 2.6, Math.log(12)], [halle + 0.3, Math.log(11.2)], [ja, Math.log(15)], [ja + 1.4, Math.log(21)], [nein, Math.log(20)], [nein + 1.8, Math.log(12.5)], [s.b + 0.6, Math.log(13)]])),
      tilt: glide(t, [[s.a - 0.6, 0.95], [s.a + 2.8, 0.62], [ja, 0.6], [ja + 1.6, 0.5], [s.b + 0.6, 0.56]]),
    });
  };
  const schicht = (ctx, t, s) => {
    const [zwoelf, bat, fuenf, ja, nein] = [s.w('twelve'), s.r(R('The battery factory has')), s.w('five hundred'), s.r(R('So yes')), s.r(R('And no, it isn\'t enough'))];
    const leer = s2(lin(bat - 0.15, fuenf - 0.1, t));
    schichtwechsel(ctx, t, schichtS(t, s), {
      da: Math.exp(mix(0, Math.log(rest), leer)),
      sammeln: lin(bat + 0.1, fuenf + 0.25, t),
      halle: lin(bat - 0.05, bat + 0.7, t),
      werk: 1 - s2(lin(bat, bat + 1.2, t)),
      streifen: 1 - s2(lin(s.w('about') - 0.3, s.w('about'), t)) * (1 - s2(lin(nein + 0.2, nein + 0.8, t))),
      schein: s2(lin(ja - 0.1, ja + 0.5, t)) * (0.85 + 0.15 * Math.sin(t * 4)) * (1 - 0.35 * s2(lin(nein, nein + 1, t))),
    });
    const a = 1 - s2(lin(bat - 0.2, bat + 0.2, t));
    if (a > 0) {
      ctx.save();
      ctx.globalAlpha *= a;
      halo(ctx, 480, 800, 820, '#1b1a52', 0.95 * s2(lin(zwoelf - 0.35, zwoelf + 0.15, t)), { flat: 0.4, op: 'source-over', grain: 0.2 });
      words(ctx, t, [{ w: '12,000', t: zwoelf, e: zwoelf + 0.6 }, { w: 'JOBS', t: zwoelf + 0.45, e: zwoelf + 1 }], 110, 800, { size: 176, color: '#fffbe8' });
      type(ctx, 'STEEL, MID-1970s', 118, 868, { size: 42, font: 'sans', weight: 700, sp: 4, color: '#ffe9b4', a: s2(lin(zwoelf + 0.6, zwoelf + 1, t)) });
      ctx.restore();
    }
    const b = 1 - s2(lin(nein - 0.1, nein + 0.4, t));
    if (b > 0 && t > fuenf - 1) {
      ctx.save();
      ctx.globalAlpha *= b;
      const about = s.w('about');
      words(ctx, t, [{ w: 'ABOUT', t: about, e: about + 0.3 }, { w: '500', t: fuenf, e: fuenf + 0.5 }], 1250, 800, { size: 150, color: '#fffbe8' });
      type(ctx, 'BATTERY FACTORY', 1258, 868, { size: 42, font: 'sans', weight: 700, sp: 4, color: '#ffe9b4', a: s2(lin(fuenf + 0.2, fuenf + 0.6, t)) });
      ctx.restore();
    }
  };

  // ── 5.15 · Licht: tiefe Sonne von rechts · riesig: die Scholle mit der ganzen Stadt · ohne Ton: alles wackelt auf einem Bein ──
  const beinCam = (t, s) => ({ x: mix(-26, 26, lin(s.a - 0.6, s.b + 0.6, t)), y: mix(20, -6, lin(s.a - 0.6, s.b + 0.6, t)), z: mix(1.0, 1.05, lin(s.a - 0.6, s.b + 0.6, t)) });
  const kipp = (t, s) => { const v = t - s.a - 0.2; return v <= 0 ? 0 : (0.075 * Math.sin(v * 2.9) + 0.02 * Math.sin(v * 6.1)) * s2(lin(0, 0.9, v)); };
  const bein = (ctx, t, s) => einbein(ctx, t, beinCam(t, s), { kipp: kipp(t, s), fall: 1 });

  // ── 5.16, 5.17 · Licht: einzelne Fenster · riesig: Berge aus gefaltetem Papier · winzig: der Pickup mit Kartons · ohne Ton: der Zug steht leer, einer nach dem anderen geht ──
  const bergCam = (t, s) => {
    const los = s.r(R('He told Congress'));
    return { x: kf(t, [[s.a - 0.6, -60], [los - 0.5, 90, s2], [s.b - 0.62, 1600, s2]]), y: kf(t, [[los - 0.5, 0], [s.b - 0.62, -46, s2]]), z: kf(t, [[s.a - 0.6, 1.0], [los - 0.4, 1.06, s2], [s.b - 0.62, 1.0, s2]]) };
  };
  const berg = (ctx, t, s) => {
    const los = s.r(R('He told Congress'));
    const aus = [los + 0.1, los - 0.6, los - 0.1, los + 0.35, los + 0.6, los + 0.85, los + 1.15, los + 1.4, los + 1.65, 1e9];
    const brennt = [1, 0, 1, 1, 0, 1, 1, 0, 1, 1];
    appalachen(ctx, t, bergCam(t, s), {
      an: (i) => brennt[i] * (1 - s2(lin(aus[i], aus[i] + 0.12, t))),
      faltet: lin(s.a - 0.5, s.a + 0.8, t),
      wagen: lin(los - 0.7, s.b + 0.6, t) ** 0.9,
      name: xo(lin(s.w('Peter') - 0.1, s.w('Peter') + 0.55, t)) * (1 - s2(lin(los - 0.35, los + 0.1, t))),
    });
  };

  // ── 5.19 · Licht: Abendsonne auf den Fassaden · riesig: der Zollstock · winzig: die Erde · ohne Ton: Astra misst die Hauptstraße, nicht den Planeten ──
  const mainCam = (t, s) => ({ x: glide(t, [[s.a + 0.7, 0], [s.b + 0.6, 170]]), y: glide(t, [[s.a + 0.7, 0], [s.b + 0.6, 24]]), z: glide(t, [[s.a + 0.7, 1.0], [s.b + 0.6, 1.1]]) });
  const main = (ctx, t, s) => mainstreet(ctx, t, mainCam(t, s), { stab: lin(s.w('Astra') + 0.1, s.w('town') + 0.35, t), astra: s2(lin(s.w('Astra') - 0.5, s.w('Astra') + 0.05, t)), name: s2(lin(s.w('Astra') - 0.2, s.w('Astra') + 0.2, t)) });

  // ── 5.20 · Licht: die Laternen über der Straße · riesig: der Satz an der Ziegelwand · ohne Ton: der Schornstein hört auf, die Laternen bleiben an ──
  const wandCam = (t, s) => { const u = s2(lin(s.a - 0.6, s.b, t)); return { x: mix(-50, 26, u), y: mix(-10, 4, u), z: mix(1.0, 1.09, u) }; };
  const zitat = (ctx, t, s) => {
    const zeile = (von, bis, worte) => spoken(T, von, bis, s.a - 0.3).map((w, i) => ({ ...w, w: worte[i] ?? w.w }));
    const [aus, stadt, schluss] = [s.we('shut down'), s.w('the town'), s.r(R('That leaves the question'))];
    zitatwand(ctx, t, wandCam(t, s), {
      still: Math.max(0, t - (aus - 0.15)),
      laternen: mix(0.45, 1, s2(lin(stadt - 0.1, stadt + 0.35, t))),
      dunkel: s2(lin(schluss - 0.42, schluss - 0.03, t)),
      astra: 1 - s2(lin(s.we('the town') + 0.05, s.we('the town') + 0.35, t)),
      text: (c) => {
        const o = { size: 106, color: '#fff6e2', dur: 0.4 };
        words(c, t, zeile('The planet', 'we can', ['“The', 'planet', 'gets', 'fixed', 'when', 'we', 'can']), 420, 560, o);
        words(c, t, zeile('shut down', 'coal plant', ['shut', 'down', 'the', 'coal', 'plant']), 420, 694, o);
        words(c, t, zeile('without shutting', 'the town', ['without', 'shutting', 'down', 'the', 'town.”']), 420, 828, o);
      },
    });
  };

  /** Die Kamera fährt an der Hallenwand entlang nach rechts, vorbei am letzten Stahlpfeiler: dahinter beginnt die Straße mit dem Laden */
  const amPfeiler = {
    k: 'fn', lead: 0.45, dur: 1.15,
    fn(ctx, u, before, after) {
      if (u <= 0) return before(ctx);
      if (u >= 1) return after(ctx);
      const breit = 360;
      const x = W + breit / 2 - q4(u) * (W + breit); // Mitte des Pfeilers
      const teil = (malen, x0, x1, dx) => { ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, x1 - x0, H); ctx.clip(); ctx.translate(dx, 0); malen(ctx); ctx.restore(); };
      teil(before, -10, x, x - breit / 2 - W);
      teil(after, x, W + 10, x + breit / 2);
      stahlpfeiler(ctx, x, breit);
    },
  };

  return [
    { id: R('In Weirton'), pre: ZEILENSTART(R('In Weirton')) - T.MR(4), draw: ort, out: (next, s) => portal({ A: (t) => torfeld(talS(t, s)), B: (t) => feld(ofenCam(t, next.s), 1, OFEN), lead: 0.55, dur: 1.15, rad: 0.1 }) },
    { id: R('His family made'), draw: ofen, out: amPfeiler },
    { id: R('In a town like that'), draw: schein, out: (next, s) => portal({ A: (t) => feld(scheinCam(t, s), 0.5, STRASSENGLUT), B: (t) => feld(handCam(t, next.s), 0.4, GLUTSCHEIBE), lead: 0.7, dur: 1.0, rad: 1 }) },
    { id: R('It\'s how you explain'), draw: haende, out: (next, s) => portal({ A: (t) => feld(handCam(t, s), 1, SCHILD), B: (t) => torfeld(endeS(t, next.s)), lead: 0.5, dur: 0.9, rad: 0.2 }) },
    { id: R('Then the steel days'), draw: ende, out: (next, s) => portal({ A: (t) => { const S = endeS(t, s); const [x, y] = S.pt(0, 5, 66); const k = S.k(66); return [x, y, 34 * k, 16 * k]; }, B: (t) => plattenfeld(bauS(t, next.s)), lead: 0.08, dur: 1.05, rad: 0.04 }) },
    { id: R('And a couple of years'), draw: bau, out: (next, s) => portal({ A: (t) => hallentor(bauS(t, s)), B: (t) => HALLENRECHT(innenS(t, next.s)), lead: 0.55, dur: 1.15, rad: 0.02 }) },
    { id: R('Somebody had to help'), draw: innen, out: (next, s) => portal({ A: (t) => helmlampe(innenS(t, s)), B: (t) => { const S = schichtS(t, next.s); const [x, y] = S.pt(0, 1.7, 22); return [x, y, 14, 14]; }, lead: 0.5, dur: 1.2, rad: 1, kante: '#fffbe2' }) },
    { id: R('But in the steel days'), draw: schicht, out: (next, s) => portal({ A: (t) => hallenfeld(schichtS(t, s)), B: (t) => feld(beinCam(t, next.s), 1, BEIN), lead: 0.5, dur: 1.15, rad: 0.02 }) },
    { id: R('A town can\'t live'), draw: bein, out: (next, s) => portal({ A: (t) => feld(beinCam(t, s), 1, beinfenster(kipp(t, s))), B: (t) => feld(bergCam(t, next.s), 1, PAPIERFENSTER), lead: 0.5, dur: 1.15, rad: 0.02 }) },
    { id: R('Peter Hille works'), draw: berg, out: (next, s) => { const [x, y, w, h] = feld(bergCam(s.b, s), 1, LETZTESFENSTER); return openInto([x - w / 2, y - h / 2, w]); } },
    { id: R('Maybe that\'s why'), draw: main, screen: TAFEL, out: (next, s) => portal({ A: (t) => feld(mainCam(t, s), 1, ZIEGELWAND), B: (t) => feld(wandCam(t, next.s), 0.9, [960, 800, 1920, 800]), lead: 0.5, dur: 1.15, rad: 0.02 }) },
    { id: R('"The planet gets'), draw: zitat, out: nahtEF },
  ];
};
