// Film #130, Hook, zweite Fassung (31.12. nach Linos Feedback): zuerst das Experiment mit dem Titelbild, dann Los Angeles, Texas, Hitze im Vorbeigehen, dann Essen und Flucht, dann die drei am Tisch, der Topf und eine Chance von zehn.
import {
  at, c3i, clamp, form, glide, H, layer, lin, mix, morph, orb, P, q4, resample, rgba, s2, sh, W, xo, scaled, type, widthOf, words, bk, halo, kf, LOOK, mixHex, personF, personS, STRIDE, osc, flatLook, zoomTo,
} from '../../../../bausatz/index.mjs';
import { goldTropfen, LETZTER, topf, topfRand, zehnHaehne, zeilen } from '../lib/zeichen.mjs';
import { ARM, arme, figurSchatten, ki, kiArme, KOPF, nameOben, namensschild, zeichnerin } from '../lib/hook_figuren.mjs';
import { UMSCHLAG, umschlaege, umschlag } from '../lib/naht.mjs';
import {
  AEQUATOR, amRad, aufTisch, boegen, etikett, faltlinie, fries, grund, hallenraum, handspiegel, HEISS, innerhalb, LEUCHTE, leuchttisch, lichtschrift, NISCHEN, papierboden, papiererde, planlinien, planstriche, rohrZiel, SONNE, SPALT_X, SPIEGEL, spiegelglas, staub, stiche, stossfunken, tisch, tischraum, voll, wanderer, wandschirm, wandschrift, weltall, zimmer, zug, zwischenbild,
} from '../lib/hook_teile.mjs';
import { aufKugel, feuerhang, HERDE, kugelbild, pegelbild, schilder, tellerbild } from '../lib/einstieg_teile.mjs';
import { flutwisch } from '../lib/s6_teile.mjs';
import { imBild, portal } from '../lib/s4b_teile.mjs';
import { schwenk } from '../lib/s5b_teile.mjs';

/** Fahrt innerhalb eines Bildes: 0..1 von a bis b, sanft an beiden Enden */
const fahrt = (t, a, b) => q4(lin(a, b, t));

/** Umriss des Topfkörpers aus lib/zeichen.mjs (kipp 0.55) als Punkte: Mitte des Bodens x, y, Breite b */
const topfUmriss = (x, y, b) => {
  const k = b / 1000;
  const bogen = (cy, rx, ry, a0, a1) => Array.from({ length: 41 }, (_, i) => { const w = mix(a0, a1, i / 40); return [rx * Math.cos(w), cy + ry * Math.sin(w)]; });
  const kurve = (p) => Array.from({ length: 30 }, (_, i) => { const q = i / 29; return [0, 1].map((d) => (1 - q) ** 3 * p[0][d] + 3 * (1 - q) ** 2 * q * p[1][d] + 3 * (1 - q) * q * q * p[2][d] + q ** 3 * p[3][d]); });
  const rechts = kurve([[500, -520], [496, -182], [486, -70], [426, -26]]);
  return [...bogen(-520, 500, 73.5, Math.PI, 0), ...rechts, ...bogen(-26, 426, 80.8, 0, Math.PI), ...rechts.map(([a, c]) => [-a, c]).reverse()].map(([a, c]) => [x + a * k, y + c * k]);
};

/** Ein altes Bild mit neuen Worten: woerter = { altes Wort: Zeit }. Sagt niemand mehr ein Wort, bekommt es NIE oder LAENGST */
const [NIE, LAENGST] = [1e6, -1e6];
const statt = (s, woerter, mehr = {}) => { const hol = (alt) => (w, ...r) => (w in woerter ? woerter[w] : alt(w, ...r)); return { ...s, ...mehr, w: hol(s.w), we: hol(s.we) }; };

export default (T) => {
  const R = zeilen(T);
  const spanne = (von, bis) => (s) => { const a = s.r(R(von)); return { ...s, a, b: s.e(R(bis)), w: (p) => T.G(p, 0, a - 0.05), we: (p) => T.GE(p, 0, a - 0.05) }; };

  // ── H.01 bis H.03 · das Titelbild wird lebendig ──
  const kugel = spanne('I gave three rival', "You've seen why");
  const kugelCam = (t, s) => { const n = s.r(R('Claude, Gemini, and')); const w = s.r(R("You've seen why")); return { x: 0, y: glide(t, [[0, 0], [n - 0.5, 14], [n + 0.7, 96], [w + 0.6, 120]]), z: glide(t, [[0, 1.0], [n - 0.5, 1.035], [n + 0.7, 1.07], [w + 0.6, 1.1]]) }; };
  const kugelBild = (ctx, t, s0, s = kugel(s0)) => {
    const n = s.r(R('Claude, Gemini, and')); const why = s.r(R("You've seen why"));
    const an = (w, d = 0.35) => s2(lin(w - 0.12, w - 0.12 + d, t));
    const rival = s.w('three');
    kugelbild(ctx, t, kugelCam(t, s), {
      wach: [0, 1, 2].map((i) => 0.55 + 0.45 * s2(lin(rival - 0.1 + 0.16 * i, rival + 0.35 + 0.16 * i, t))),
      geld: 1, jahr: an(s.w('a year')), fix: Math.max(an(s.w('fix climate')), 0.0), titel: 1 - s2(lin(n - 0.45, n + 0.05, t)),
      dreht: t * 0.8 + 3.2 * s2(lin(s.w('one job'), n, t)),
      namen: ['Claude', 'Gemini', 'GPT'].map((w) => lin(s.w(w) - 0.2, s.w(w) + 0.3, t) * (1 - s2(lin(why - 0.15, why + 0.25, t)))), macher: an(s.w('from the makers')) * (1 - s2(lin(why - 0.15, why + 0.25, t))),
      glut: [0, 1, 2].map((i) => s2(lin(why - 0.1 + 0.14 * i, why + 0.25 + 0.14 * i, t))), schaut: an(why),
    });
  };

  // ── H.04 ──
  const feuerCam = (t, s) => ({ x: mix(-40, 40, lin(s.a - 0.7, s.b + 0.7, t)), y: 0, z: mix(1.0, 1.07, lin(s.a - 0.7, s.b + 0.7, t)) });
  const feuerBild = (ctx, t, s) => feuerhang(ctx, t, feuerCam(t, s), { name: s2(lin(s.w('Los Angeles') - 0.1, s.w('Los Angeles') + 0.4, t)), frisst: mix(0.12, 0.92, lin(s.w('fire') - 0.4, s.b + 0.5, t)), zahl: lin(s.w('sixteen') - 0.1, s.we('thousand') + 0.05, t), haus: s2(lin(s.w('buildings') - 0.1, s.w('buildings') + 0.3, t)), winter: s2(lin(s.w('in winter') - 0.1, s.w('in winter') + 0.3, t)) });

  // ── H.05 ──
  const pegelCam = (t, s) => ({ x: mix(-20, 24, lin(s.a - 0.7, s.b + 0.7, t)), y: 0, z: mix(1.0, 1.05, lin(s.a - 0.7, s.b + 0.7, t)) });
  const pegelBild = (ctx, t, s) => { const u = lin(s.w('rose') - 0.15, s.we('minutes') + 0.05, t); pegelbild(ctx, t, pegelCam(t, s), { name: s2(lin(s.w('Texas') - 0.1, s.w('Texas') + 0.3, t)), fuss: 1 + 25 * (0.5 * u + 0.5 * s2(u)), zahl: s2(lin(s.w('rose') - 0.05, s.w('rose') + 0.3, t)), uhr: s2(lin(s.w('forty-five') - 0.2, s.w('forty-five') + 0.2, t)), minuten: 45 * (0.5 * u + 0.5 * s2(u)) }); };

  // ── H.08, H.09 ──
  const essen = spanne('But the biggest thing', 'At three degrees');
  const tellerCam = (t, s0, s = essen(s0)) => { const f = s.w('breakfast'); const u = s2(lin(f - 1.3, f, t)); return { x: mix(mix(-24, 10, lin(s.a - 0.6, f, t)), -210, u), y: mix(0, 10, u), z: mix(mix(1.0, 1.04, lin(s.a - 0.6, f, t)), 1.17, u) }; };
  const tellerBild = (ctx, t, s0, _ = 0, s = essen(s0)) => {
    const drei = s.r(R('At three degrees')); const weg = s.w('giving up'); const f = s.w('breakfast');
    tellerbild(ctx, t, tellerCam(t, s0), {
      kommt: [0, 1, 2].map((i) => lin(s.a - 0.1 + 0.16 * i, s.a + 0.5 + 0.16 * i, t)), namen: s2(lin(s.w('food') - 0.2, s.w('food') + 0.3, t)),
      grad: s2(lin(drei - 0.1, drei + 0.35, t)), leer: lin(weg - 0.55, f - 0.02, t), wort: s2(lin(s.w('everyone') - 0.1, s.w('everyone') + 0.4, t)),
    });
  };

  // ── H.06, H.07 ──
  const zimmerCam = (t, s) => {
    const z0 = s.r(R('Climate change made all')); const nah = fahrt(t, z0 - 0.6, z0 + 0.7); const a = s.a;
    // Atmender Halt davor und danach: ganz leise weiter hinein
    return { nah, x: mix(-42, 50, nah) + 82 * lin(a - 0.6, a + 5.4, t) * (1 - 0.93 * nah), y: mix(6, -206, nah), z: mix(1.0 + 0.17 * lin(a - 0.6, a + 5.4, t), 2.26, nah) + 0.13 * lin(a + 5.4, a + 8.4, t) };
  };
  const zimmerSatz = spanne("And in Europe's cities", 'Climate change made all'); // die Kamera rechnet ab dem Satzanfang
  const zimmerBild = (ctx, t, s0) => {
    const s = zimmerSatz(s0);
    const [fuenfzig, tausend] = [s.w('fifty'), s.we('thousand')];
    const cam = zimmerCam(t, s);
    const { nah } = cam;
    const heiss = s2(lin(s.r(R('Climate change made all')), s.we('worse'), t));
    const [hitze, tot] = [s.w('heat killed'), s.w('killed')];
    const [klima, wandel] = [s.w('Climate change'), s.w('Climate change') + 0.3];
    zimmer(ctx, t, cam, {
      glut: 0.44 + 0.08 * at(t, fuenfzig, 1.2, s2) + 0.36 * heiss,
      stufen: s2(lin(klima - 0.6, s.we('worse'), t)),
      spalt: 15 + 5 * at(t, fuenfzig, 1.6, s2) + 12 * heiss,
      // „Last summer“ ein Luftzug hebt die rechte Bahn, der Streif wandert vom Knie zur Hüfte · „heat“ das Laken geht zu den Füßen · „killed“ der Arm sinkt, dann ist alles still
      luft: Math.sin(Math.PI * lin(s.a - 0.4, s.a + 1.9, t) ** 0.72) ** 1.3,
      wandert: 1 - s2(lin(s.a - 0.4, s.a + 0.85, t)),
      schub: s2(lin(hitze - 0.12, hitze + 0.72, t)),
      sinkt: s2(lin(tot + 0.02, tot + 0.95, t)) + 0.035 * Math.sin(5 * (t - tot - 0.95)) * Math.exp(-2.6 * (t - tot - 0.95)) * (t > tot + 0.95 ? 1 : 0),
      auf: (c, _, nur) => {
        const da = 1 - s2(lin(0.1, 0.62, nah));
        if (da > 0) {
          lichtschrift(c, 'HEAT KILLED AN ESTIMATED', 474, 196, { nur, size: 31, font: 'sans', weight: 600, sp: 5.4, share: lin(s.w('heat killed') - 0.05, s.we('estimated') - 0.1, t), color: P.g1, schein: null, a: da });
          lichtschrift(c, '50,000', 462, 424, { nur, size: 278, share: lin(fuenfzig - 0.08, tausend - 0.1, t), a: da });
          lichtschrift(c, 'PEOPLE', 474, 506, { nur, size: 31, font: 'sans', weight: 600, sp: 9, share: lin(s.w('people last') - 0.08, s.we('people'), t), color: P.g1, schein: null, a: da });
          lichtschrift(c, 'IN EUROPE’S CITIES', 474 + widthOf(c, 'PEOPLE ', { size: 31, font: 'sans', weight: 600, sp: 9 }), 506, { nur, size: 31, font: 'sans', weight: 600, sp: 9, share: lin(s.w('last summer') - 0.04, s.we('last summer') - 0.1, t), color: P.g1, schein: null, a: da });
        }
        const stil = { size: 92, schein: null, color: P.cream };
        lichtschrift(c, 'CLIMATE', 658, 268, { nur, ...stil, share: lin(klima - 0.08, klima + 0.26, t) });
        lichtschrift(c, 'CHANGE', 658, 362, { nur, ...stil, share: lin(wandel - 0.08, wandel + 0.16, t) });
        if (nur[1] > 650 && nur[0] < 1100) type(c, 'MADE ALL THREE WORSE', 660, 408, { size: 25, font: 'sans', weight: 700, sp: 3.4, color: P.g1, a: s2(lin(s.w('made all') - 0.05, s.w('made all') + 0.4, t)) });
      },
    });
  };

  // ── H.10, H.11 ──
  const friesBlick = (t, s0, s = friesSatz(s0)) => glide(t, [[s.a - 0.6, 560], [s.w('well') + 0.1, 640], [s.w('nothing') - 0.1, 520], [s.w('grows') + 0.2, 560], [s.w('people have') + 0.35, 2560], [s.w('leave') + 0.35, 2800], [s.b + 0.8, 2900]]);
  const friesSatz = spanne('And when the well', 'By twenty fifty, that');
  const friesBild = (ctx, t, s0, da = true, sonne = da) => { const s = friesSatz(s0); // da: false = ohne Leute und ohne Sonne, der Übergang zeichnet sie selbst
    const [ernte, brunnenW, flut, gehen] = [s.w('nothing') - 0.45, s.w('well'), NIE, s.w('leave')];
    fries(ctx, t, {
      leute: da,
      sonne,
      x: friesBlick(t, s),
      wuchs: (x) => xo(lin(0, 0.75, t - (s.a - 0.35 + x * 0.00025))),
      knick: (x) => { // Reihe um Reihe, von links nach rechts
        const u = t - (ernte - 0.05 + x * 0.00062);
        return u <= 0 ? 0 : clamp(1 - Math.exp(-6 * u) * Math.cos(5 * u));
      },
      eimer: c3i(lin(brunnenW - 0.42, brunnenW + 0.14, t)),
      schlag: t - brunnenW - 0.14,
      pegel: s2(lin(flut - 0.55, flut + 0.5, t)),
      t0: gehen,
    });
    const zahl = s.w('two hundred'); const jahr = s.w('twenty fifty');
    if (sonne === true && t > jahr - 0.3) {
      type(ctx, 'BY 2050', 114, 104, { size: 62, a: s2(lin(jahr - 0.1, jahr + 0.3, t)), sp: 2 });
      lichtschrift(ctx, '200 MILLION', 108, 250, { size: 168, schein: null, share: lin(zahl - 0.08, s.we('million') - 0.05, t) });
      type(ctx, 'PEOPLE · WORLD BANK, UPPER ESTIMATE', 116, 300, { size: 24, font: 'sans', weight: 700, sp: 3, color: P.g1, a: s2(lin(s.we('million') - 0.3, s.we('million') + 0.1, t)) });
    }
  };

  // ── H.12, H.13 ──
  const lage = (naeher, tief) => ({ // von schräg oben, bei den drei Rivalen sinkt die Kamera auf Tischhöhe
    cx: 960, cy: mix(mix(492, 480, naeher), 826, tief), rx: mix(mix(826, 912, naeher), 1030, tief), k: mix(mix(0.49, 0.56, naeher), 0.135, tief), fall: mix(230, 330, tief), tief,
  });
  /** Das alte Tischbild (Glutring, die drei stehen auf) auf den neuen Satz gelegt. Namen fallen weg, die standen schon an der Kugel */
  const tischSpanne = spanne('On this channel', 'This may be the biggest');
  const alsTisch = (s0) => {
    const s = tischSpanne(s0); const [hand, prob, ki0, sehen, letzt] = [s.w('we hand'), s.w('problems'), s.w('to artificial'), s.w('to see'), s.r(R('This may be the biggest'))];
    const ende = s.we('problems');
    return statt(s, { places: s.a + 0.1, 'average day': NIE, 'dangerously hot': s.a + 0.2, 'very few': NIE, 'On today': hand - 0.7, "today's path": hand - 0.3, 'end of the century': prob - 0.1, 'two billion': prob + 0.1, 'So I took': ki0 + 0.25, 'three rivals': s.we('artificial') + 0.2, compete: sehen + 0.5, Claude: NIE, Gemini: NIE, GPT: NIE, Astra: NIE, 'from the makers': NIE, makers: NIE, ChatGPT: s.b }, { ende, letzt });
  };
  const ganzerTisch = (t, s) => lage(lin(s.a + 0.95, s.w('So I took') + 0.3, t) ** 1.25, q4(lin(s.w('So I took') - 0.35, s.w('three rivals') + 0.55, t)));
  /** Erst dicht über Nordafrika, auf „places“ von Mali hinüber zum Sudan, auf „On today's path“ hoch und zurück, bis der ganze Tisch da ist */
  const tischLage = (t, s) => {
    const fern = ganzerTisch(t, s);
    const u = q4(lin(s.w('On today') - 0.06, s.w('end of the century') + 0.42, t));
    if (u >= 1) return fern;
    const [px, py, rx] = glide(t, [[s.a - 0.5, [-0.066, 0.412, 3060]], [s.w('places') - 0.2, [-0.036, 0.418, 3220]], [s.w('dangerously hot') + 0.75, [0.086, 0.43, 3600]], [s.w('On today') + 0.6, [0.096, 0.432, 3680]]]);
    const k = 0.84;
    const waag = zoomTo({ s: rx, x: 960 - px * rx, y: 0 }, { s: fern.rx, x: fern.cx, y: 0 }, u);
    const senk = zoomTo({ s: rx * k, x: 0, y: 560 - py * rx * k }, { s: fern.rx * fern.k, x: 0, y: fern.cy }, u);
    return { ...fern, cx: waag.x, cy: senk.y, rx: waag.s, k: senk.s / waag.s, fall: (fern.fall * waag.s) / fern.rx };
  };
  const ringmitte = (v) => [v.cx, v.cy];
  const RIVALEN = [
    { wer: 'claude', x: 410, y: 276, r: 206, wort: 'Claude', knall: -1 },
    { wer: 'gemini', x: 960, y: 262, r: 206, wort: 'Gemini', knall: 0 },
    { wer: 'astra', x: 1510, y: 276, r: 206, wort: 'GPT', knall: 1 },
  ];
  const RIVALE = { h: 940, schild: 800 }; // Höhe der Figuren hinter dem Tisch, Unterkante der Namensschilder
  /** Haltung der drei hinter dem Tisch: bei „compete“ zeigen sie aufeinander, dann meldet sich, wer genannt wird, am Ende streiten sie weiter. Kopf und Arme gehen nie schneller als eine halbe Sekunde */
  const streit = (t, s, i) => {
    const [stoss, c, g, a, m] = [s.w('compete'), s.w('Claude'), s.w('Gemini'), s.w('GPT'), s.w('from the makers')];
    const eins = s2(lin(stoss - 0.6, stoss, t)) * (1 - s2(lin(c - 0.45, c + 0.15, t)));
    const zwei = s2(lin(m + 0.15, m + 0.85, t));
    const dran = [[c, g], [g, a], [a, m + 0.3]].map(([von, bis]) => s2(lin(von - 0.3, von + 0.2, t)) * (1 - s2(lin(bis - 0.25, bis + 0.3, t))));
    const zank = Math.max(eins, zwei);
    const rede = [0.5 + 0.5 * Math.sin(t * 2.6), 0.5 + 0.5 * Math.sin(t * 2.6 + 2.1), 0.5 + 0.5 * Math.sin(t * 2.6 + 4.2)][i];
    const hin = dran.reduce((z, d, j) => z + d * Math.sign(j - i) * 0.7, 0); // zu dem, der gerade genannt wird
    const zu = [0.75, 0.7 * Math.sin(t * 1.5), -0.75][i];
    const wippt = 0.12 * Math.sin(t * 3.1 + i);
    const zeig = [ARM.zeigt[0], [ARM.zeigt[1][0], ARM.zeigt[1][1] + 260 * wippt], ARM.zeigt[2]];
    return {
      talk: Math.max(zank * rede, 0.9 * dran[i]), turn: zu * zank + hin, tilt: 0.05 * dran[i] * Math.sin(t * 2), lean: [34, 0, -34][i] * zank, nod: 0.15 * dran[i],
      links: arme([[ARM.hoch, ARM.weit, zeig][i], [0, zank, zank][i]], [ARM.hoch, [dran[0], 0, 0][i]]),
      rechts: arme([[zeig, ARM.weit, ARM.haengt][i], [zank, zank, 0][i]], [ARM.hoch, [0, dran[1], dran[2]][i]]),
      l: 0.9, r: 0.9, dran: dran[i],
    };
  };
  /** Wo die drei Scheiben gerade sind: erst liegen sie als ein Ring auf dem Tisch, dann steigen sie auf, stoßen zusammen und rücken voneinander ab */
  const rivalen = (t, s) => {
    const hoch = s.w('So I took');
    const stoss = s.w('compete');
    return RIVALEN.map((m, i) => {
      const auf = q4(lin(hoch - 0.1 + i * 0.09, s.we('three rivals') + 0.35 + i * 0.09, t));
      const eng = q4(lin(stoss - 0.75, stoss, t)) * (1 - s2(lin(stoss, stoss + 0.55, t)));
      const u = t - stoss;
      const ruck = u > 0 ? 34 * Math.exp(-3.4 * u) * Math.sin(9 * u) : 0;
      const steigt = q4(lin(hoch + 0.3 + i * 0.09, s.we('three rivals') + 0.62 + i * 0.09, t)); // der Kopf steigt in seinen Ring hinein
      const an = s2(lin(s.w(m.wort) - 0.12, s.w(m.wort) + 0.32, t));
      const puls = u > 0 ? lin(0, 0.08, u) * Math.exp(-2.6 * u) * lin(1.9, 1.2, u) : 0; // der Stoß lässt alle kurz aufleuchten
      const weit = lin(s.w('compete') + 0.6, s.we('ChatGPT') + 0.8, t); // danach rücken sie weiter voneinander ab und kommen uns näher
      return {
        ...m, auf, steigt, an, puls, x: mix(960, m.x - m.knall * 105 * eng + m.knall * (0.6 * ruck + 30 * weit), auf), kx: m.x - m.knall * 105 * eng + m.knall * (0.6 * ruck + 30 * weit), y: m.y,
      };
    });
  };
  const tischBild = (ctx, t, s, { menschen = true, scheiben = true, punkte = 1, nurRaum = false } = {}) => {
    const v = tischLage(t, s);
    if (nurRaum) return tischraum(ctx, v);
    const [zwei, wenig] = [s.w('two billion'), s.w('very few')];
    const weg = s2(lin(s.w('So I took') - 0.1, s.w('So I took') + 0.7, t)); // die Glut hebt sich ab
    const phi = kf(t, [[s.w('On today') + 0.05, 0], [s.w('end of the century'), 1.5, s2], [zwei + 0.1, Math.PI + 0.66, s2]]);
    const figuren = scheiben && weg > 0;
    if (figuren) { // die drei kommen hinter dem Tisch hoch, er verdeckt sie bis zur Hüfte
      tischraum(ctx, v);
      rivalenFiguren(ctx, t, s);
    }
    tisch(ctx, t, {
      ...v,
      raum: !figuren,
      licht: mix(1, 0.34, s2(lin(1.2, 3.6, phi))),
      punkte: [at(t, wenig + 0.3, 0.8), 1].map((u) => u * punkte * (1 - s2(lin(0.35, 1.1, phi)))),
      phi,
      glut: (0.86 + 0.14 * at(t, zwei, 0.6, s2)) * (1 - 0.92 * weg),
    });
    // „dangerously hot“: ein angenähtes Etikett neben der Stelle im Sudan, ihr Licht fällt darauf
    const heute = s2(lin(s.w('average day') - 0.05, s.w('average day') + 0.55, t)) * (1 - s2(lin(s.w('On today') + 0.02, s.w('On today') + 0.4, t)));
    if (heute > 0) {
      const [px, py] = aufTisch(...HEISS[1]);
      etikett(ctx, v.cx + px * v.rx, v.cy + py * v.rx * v.k, v.rx / 3640, { auf: heute, zeile: s2(lin(s.w('dangerously hot') - 0.1, s.w('dangerously hot') + 0.45, t)) });
    }
    // „two billion“: groß im Ring
    const zahlWeg = 1 - s2(lin(s.w('So I took') - 0.15, s.w('So I took') + 0.35, t));
    if (zahlWeg > 0) {
      lichtschrift(ctx, 'HUMANITY’S', 960 - 172, v.cy - 40, { size: 74, schein: null, color: P.g1, share: lin(s.ende - 0.55, s.ende - 0.1, t), a: zahlWeg });
      lichtschrift(ctx, 'BIGGEST PROBLEMS', 960 - 278, v.cy + 40, { size: 74, schein: null, share: lin(s.ende - 0.35, s.ende + 0.2, t), a: zahlWeg });
    }
    if (scheiben && weg > 0) rivalenBild(ctx, t, s, v, weg);
    if (menschen && t > s.w('On today')) {
      staub(ctx, t, 960, 420, 1000, 460, { n: 60, farbe: '#c9d6ff', a: 0.42 * s2(lin(s.w('On today') + 0.8, s.w('end of the century') + 0.6, t)) });
      // Du kommst von links an den Tisch: von vorn unten auf ihn zu, auf hellem Boden
      const an = s2(lin(s.w("today's path") + 0.35, s.w('end of the century') + 1.0, t));
      const steht = s2(lin(0.8, 1, an));
      const h = mix(mix(400, 268, an), 560, v.tief);
      du(ctx, t, { x: mix(mix(-190, 104, an), 158, v.tief), y: mix(mix(1130, 968, an), 1210, v.tief), h, ph: an * 2.1, amp: (1 - steht) * lin(0, 0.05, an), nod: 0.25 + 0.3 * v.tief, boden: (1 - v.tief) * lin(0.1, 0.6, an) });
    }
  };
  const tischNeu = (ctx, t, s0, o) => {
    const s = alsTisch(s0); tischBild(ctx, t, s, o);
    const w = s.w('finds a way'); const auf = [0, 1, 2].map((i) => bk(lin(w - 0.5 + i * 0.22, w - 0.05 + i * 0.22, t), 1.1));
    if (!o?.nurRaum) schilder(ctx, auf, bk(lin(s.letzt + 0.15, s.letzt + 0.75, t), 1.15));
  };
  /** Du, von hinten, am Tischrand */
  const du = (ctx, t, { x, y, h, ph = 0, amp = 0, nod = 0.25, schein = 1, boden = 0 }) => {
    if (boden > 0) { // heller Bodenfleck, davor lesen sich beide Beine; der Schatten fällt vom Tisch weg nach links vorn
      halo(ctx, x + 6, y - 6, h * 0.95, '#7f95ea', 0.6 * boden * schein, { flat: 0.3 });
      halo(ctx, x + 4, y - h * 0.16, h * 0.42, '#7c92ea', 0.42 * boden * schein);
      ctx.save();
      ctx.globalAlpha *= 0.62 * boden * schein;
      ctx.translate(x, y);
      ctx.transform(1, 0, 0.75, -0.26, 0, 0);
      personF(ctx, 0, 0, h, { t, back: 1, look: flatLook('#0a1040'), ph, amp });
      ctx.restore();
    }
    halo(ctx, x, y - 4, h * 0.62, '#5a70d0', 0.42 * schein * (1 - boden), { flat: 0.3 });
    personF(ctx, x, y, h, { t, back: 1, look: LOOK.yellow, l: 0.35, r: 1, lean: 5 * Math.sin(t * 0.7), nod, ph, amp });
  };
  const rivalenFiguren = (ctx, t, s) => {
    const alle = rivalen(t, s);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, 780); // darunter liegt überall der Tisch, das spart Rechenzeit
    ctx.clip();
    for (const i of [1, 0, 2]) {
      const m = alle[i];
      if (m.steigt <= 0.002) continue;
      const hoch = 640 * (1 - m.steigt);
      kiArme(ctx, m.wer, m.kx, m.y + KOPF * RIVALE.h + hoch, RIVALE.h, { t: t + i * 1.7, on: mix(0.78, 1, Math.max(m.an, m.puls)), glow: 0.35 + 0.35 * m.an, ...streit(t, s, i) });
    }
    ctx.restore();
  };
  const rivalenBild = (ctx, t, s, v, weg) => {
    const alle = rivalen(t, s);
    // Glanz auf dem Tuch
    for (const m of alle) {
      halo(ctx, m.x, v.cy + 6, 330, P.c2, 0.5 * m.auf * mix(0.4, 1, Math.max(m.an, 0.8 * m.puls)), { flat: v.k * 1.25 });
    }
    for (const m of alle) {
      // Der Brandring hebt sich ab: aus der flachen Ellipse wird ein aufrechter Ring, aus Glut wird Cyan
      const ringA = (1 - s2(lin(0.72, 1, m.steigt))) * weg;
      if (ringA > 0) {
        const [cx, cy] = ringmitte(v);
        const rx = mix(AEQUATOR * v.rx, m.r * 0.985, m.auf);
        const ry = mix(AEQUATOR * v.rx * v.k, m.r * 0.985, m.auf);
        ctx.save();
        ctx.globalAlpha *= ringA;
        for (const [dick, a] of [[34, 0.22], [18, 0.5], [7, 1]]) {
          ctx.strokeStyle = rgba(mixHex(a === 1 ? P.g0 : P.amber, a === 1 ? P.c0 : P.c2, Math.round(s2(lin(0.15, 0.75, m.auf)) * 12) / 12), a);
          ctx.lineWidth = dick;
          ctx.beginPath();
          ctx.ellipse(mix(cx, m.x, m.auf), mix(cy, m.y, m.auf), rx, ry, 0, 0, 7);
          ctx.stroke();
        }
        ctx.restore();
      }
      const wo = s.w(m.wort);
      const liste = { claude: [{ w: 'CLAUDE', t: wo }], gemini: [{ w: 'GEMINI', t: wo }], astra: [{ w: 'GPT', t: wo }, { w: 'ASTRA', t: s.w('Astra') }] }[m.wer];
      namensschild(ctx, m.wer, m.kx, RIVALE.schild, bk(lin(wo - 0.22, wo + 0.28, t), 1.1), m.wer === 'astra' ? s2(lin(s.w('from the makers') - 0.3, s.w('from the makers') + 0.2, t)) : 0);
      words(ctx, t, liste, m.kx, RIVALE.schild - 22, { size: 60, align: 'center', sp: 3 });
    }
    stossfunken(ctx, t, t - s.w('compete'), alle.map((m) => ({ ...m, x: m.kx, y: 512 })), v.cy + 6, v.k, false); // wo die Finger aufeinander zeigen
    type(ctx, 'FROM THE MAKERS OF CHATGPT', alle[2].kx, RIVALE.schild + 22, { size: 26, align: 'center', font: 'sans', weight: 600, sp: 2, color: P.c1, a: s2(lin(s.w('from the makers') - 0.05, s.w('makers') + 0.35, t)) });
  };

  // ── H.14 ──
  const TOPF = { breite: 900, y: 806 };
  const alsTopf = (s0) => { const s = s0; const f = s.r(R('First, each planned')); return statt(s, { trillion: LAENGST, dollars: LAENGST + 1, 'a year': LAENGST + 1, 'on paper': LAENGST, 'the Earth': LAENGST, 'can live': LAENGST + 1, First: f + 0.72, 'each planned': f + 1.02 }, { a: f - 1.2 }); };
  const topfX = (t, s) => mix(545, 690, s2(lin(s.a - 0.5, s.we('a year') + 0.1, t)));
  const topfCam = (t, s) => { // erst der ganze Topf, dann hinüber zu den drei Nischen
    const u = q4(lin(s.w('First') - 0.42, s.w('each planned') + 0.45, t));
    return { x: mix(mix(-12, 25, lin(s.a - 0.5, s.w('First'), t)), 556, u), y: mix(0, -92, u), z: mix(mix(1, 1.065, lin(s.a - 0.5, s.w('First'), t)), 1.96, u) + 0.02 * u * lin(s.w('First'), s.b, t), u };
  };
  const STAND = { y: 690, h: 430, eng: 390 }; // die drei auf dem Papier, in der Nische etwas kleiner
  /** Haltung am Topf: sie schauen zu ihm hin, bei „trillion“ reißen sie die Arme hoch oder zeigen, bei „the Earth“ schauen sie hinunter auf das kleine Haus */
  const amTopf = (t, s, i) => {
    const [geld, papier, erde, first] = [s.w('trillion'), s.w('on paper'), s.w('the Earth'), s.w('First')];
    const staunt = s2(lin(geld - 0.15 + 0.12 * i, geld + 0.4 + 0.12 * i, t)) * (1 - s2(lin(papier - 0.3, papier + 0.4, t)));
    const rolle = s2(lin(papier - 0.1, papier + 0.45, t)) * (1 - s2(lin(papier + 1.0, papier + 1.6, t)));
    const haus = s2(lin(erde - 0.2, erde + 0.4, t));
    const allein = s2(lin(first - 0.1, first + 0.5, t));
    const redet = s2(lin(erde + 0.2, erde + 0.7, t)) * (1 - allein);
    return {
      turn: mix(mix(mix(-0.7, 0.6, rolle), [0.45, 0, -0.5][i], haus), 0, allein), nod: mix(0.25 * staunt - 0.5 * haus - 0.2 * rolle, -0.35, allein), talk: Math.max([0, 0.8, 0][i] * staunt, redet * (0.35 + 0.35 * Math.sin(t * 2.4 + i * 2.1))),
      links: arme([[ARM.zeigt, ARM.hoch, ARM.tief][i], staunt], [ARM.tief, [0, 0, 0.8][i] * haus * (1 - allein)]), rechts: arme([ARM.hoch, [0, 1, 0][i] * staunt], [ARM.tief, [0.8, 0, 0][i] * haus * (1 - allein)]), l: 0.7, r: 1,
    };
  };
  const topfBild = (ctx, t, s, { topfDa = true, scheiben = true, duDa = true, papierDa = 1 } = {}) => {
    const cam = topfCam(t, s);
    const [first, papier, erde] = [s.w('First'), s.w('on paper'), s.w('the Earth')];
    const x = topfX(t, s);
    layer(ctx, cam, 0.45, (c) => hallenraum(c));
    layer(ctx, cam, 1, (c) => {
      c.save();
      c.translate(0, 470 * (1 - papierDa));
      const roll = Math.sin(Math.PI * s2(lin(papier - 0.12, papier + 1.25, t)) ** 0.8);
      papierboden(c, t, { rollt: roll, teil: 'bogen' });
      c.restore();
      const stell = NISCHEN.map((_, i) => bk(lin(first + 0.12 + i * 0.12, first + 0.72 + i * 0.12, t), 1.1));
      const eng = s2(lin(first - 0.1, first + 0.6, t));
      // die drei Scheiben im Hintergrund, später jede in ihrer Nische
      NISCHEN.forEach((n, i) => {
        faltlinie(c, n.x, lin(first - 0.16 + i * 0.12, first + 0.16 + i * 0.12, t), 1 - s2(lin(0.1, 0.5, stell[i])));
        const h = mix(STAND.h, STAND.eng, eng);
        const kopf = STAND.y - KOPF * h;
        wandschirm(c, n.x, stell[i], eng, kopf);
        if (!scheiben) return;
        halo(c, n.x, kopf, 190, P.c2, 0.32 * (1 - 0.55 * eng));
        figurSchatten(c, n.x, STAND.y, h, { t: t + i, a: 0.42 * (1 - eng) });
        form(c, (q) => q.ellipse(n.x, STAND.y + 2, 0.13 * h, 7, 0, 0, 7), rgba('#1c1640', 0.45));
        // Jede zeichnet ihren eigenen Plan
        zeichnerin(c, n.wer, i, n.x, STAND.y, h, { t: t + i * 1.3, blatt: s2(lin(first + 0.35 + i * 0.12, first + 0.85 + i * 0.12, t)), share: lin(first + 0.35 + i * 0.12, s.b - 0.3, t), glow: 0.4, ...amTopf(t, s, i) });
        nameOben(c, n.wer, n.x, STAND.y, h, mix(30, 19, eng));
      });
      c.save();
      c.translate(0, 470 * (1 - papierDa));
      papierboden(c, t, { rollt: roll, teil: 'rolle' }); // die Ecke rollt sich vor den dreien hoch
      c.restore();
      const nah = cam.u > 0.97; // so nah an den Nischen liegen die gezeichnete Erde und du außerhalb des Bildes
      if (!nah) scaled(c, 1500 * -0.3, 850 * -0.3, 1.3, (q) => papiererde(q, 1500, 836, { strich: at(t, papier + 1.0, 0.75, s2), haus: lin(erde - 0.1, s.we('can live'), t) * (1 - s2(lin(first - 0.2, first + 0.3, t))), t }));
      // Der Topf: Schatten auf dem Papier, dann du, dann er
      if (topfDa) {
        topfMitSchrift(c, t, s, x);
        staub(c, t, x, 230, 480, 200, { n: 40, a: 0.7 });
      }
      if (duDa && !nah) schieben(c, t, s, x);
    });
  };
  /** Der goldene Topf mit der getriebenen Summe */
  const topfMitSchrift = (c, t, s, x) => {
    const bebt = s2(lin(s.we('a year') + 0.4, s.a, t)) * 1.2 * Math.sin(t * 23);
    topf(c, x, TOPF.y + bebt, TOPF.breite, {
      t, fuell: 0.8, kipp: 0.55, glanz: 0.9, licht: 1,
      rand: (q, f) => {
        form(q, (z) => z.ellipse(-210, f.oben + 235, 330, 210, 0, 0, 7), null, orb(-190, f.oben + 235, 330, P.g3, 0.95)); // Schein auf dem Blech, sonst versinkt „$1“ im Schatten
        topfRand(q, f, '$1,000,000,000,000', { size: 136, tief: 172, farbe: '#331a06', share: lin(s.w('trillion') - 0.12, s.we('dollars'), t) });
        topfRand(q, f, 'A YEAR', { size: 62, tief: 268, farbe: '#4a2a0c', font: 'sans', weight: 700, sp: 14, share: lin(s.w('a year') - 0.06, s.we('a year') + 0.05, t) });
      },
    });
  };
  /** Du stemmst dich mit dem ganzen Körper gegen den Topf */
  const schieben = (c, t, s, x) => {
    const steht = s2(lin(s.we('a year') - 0.1, s.we('a year') + 0.5, t));
    const h = 128;
    const px = x - TOPF.breite * 0.5 + 6 - 48 * steht;
    const gang = { t, ph: (px + 200) / (STRIDE * h), amp: 1 - steht, bow: 0.42 * (1 - steht), arms: steht > 0.6 ? 'down' : 'carry', hold: 1 - steht };
    c.save(); // der Schatten fällt wie der des Topfs nach links vorn
    c.translate(px, TOPF.y + 12);
    c.transform(1, 0, 1.05, -0.3, 0, 0);
    c.globalAlpha *= 0.6;
    personS(c, 0, 0, h, { ...gang, look: flatLook('#5b4d7a') });
    c.restore();
    personS(c, px, TOPF.y + 14, h, { t, ph: (px + 200) / (STRIDE * h), amp: 1 - steht, bow: 0.42 * (1 - steht), arms: steht > 0.6 ? 'down' : 'carry', hold: 1 - steht, look: LOOK.yellow, l: 0.3, r: 1, front: 0.6, nod: 0.5 * steht });
  };

  // ── H.12 ──
  const allCam = (t, s) => ({ x: mix(-44, 44, lin(s.a - 0.4, s.b + 0.6, t)), y: 0, z: mix(1.0, 1.085, lin(s.a - 0.4, s.b + 0.6, t)) });
  const spiegelLage = (t, s) => { // schwingt an unsichtbarer Schnur herein, mit etwas zu viel Schwung
    const da = s.w('mirror');
    const u = t - da + 0.55;
    return { rein: s2(lin(0.1, 0.7, u)), dy: -mix(1150, 700, s2(lin(-0.9, -0.3, u))) * (1 - bk(lin(0, 0.72, u), 1.3)), dreh: 0.12 + 0.34 * Math.exp(-1.5 * Math.max(0, u)) * Math.cos(4.4 * u) };
  };
  const spiegelBild = (ctx, t, s, mehr = {}) => weltall(ctx, t, allCam(t, s), { ...spiegelLage(t, s), ...mehr });

  // ── H.13 ──
  const bogenLage = (t, s) => {
    const deckt = s2(lin(s.w('almost') - 0.35, s.w('plan') + 0.1, t));
    return [[-1500, 40, -0.3, -84, 26, -0.075], [1450, -420, 0.26, 10, -44, 0.03], [1500, 60, 0.3, 92, 30, 0.088]].map(([vx, vy, vr, zx, zy, zr], i) => {
      const da = xo(lin(s.a + 0.46 + i * 0.16, s.a + 1.14 + i * 0.16, t));
      const rest = mix(1, 0.11, deckt);
      return { x: LEUCHTE.x + mix(vx, zx * rest, da), y: LEUCHTE.y + mix(vy, zy * rest, da) + 5 * Math.sin(t * 1.1 + i * 1.7), rot: mix(vr, zr * rest, da) + 0.004 * Math.sin(t * 1.3 + i * 2) };
    });
  };
  const HINAUF = [[214, -790], [372, -850], -0.3]; // Arm, der ein wenig nach oben zeigt
  const BRINGER = [{ wer: 'claude', x: 300, von: -560 }, { wer: 'gemini', x: 1536, von: 620 }, { wer: 'astra', x: 1782, von: 560 }];
  const LICHTBODEN = { y: 862, h: 590 };
  /** Die drei kommen von den Seiten und zeigen auf ihre Bögen. geht 0..1 = Gemini und GPT Astra gehen wieder, Claude geht nach hinten zur Wand */
  const bringer = (ctx, t, s, geht = 0, ziel = null) => {
    const [fast, plan] = [s.w('almost'), s.w('plan')];
    for (const i of [0, 2, 1]) {
      const m = BRINGER[i];
      const rein = q4(lin(s.a + 0.12 + 0.1 * i, s.a + 1.12 + 0.1 * i, t));
      const claude = i === 0;
      const w = q4(geht);
      const x = claude ? mix(m.x + m.von * (1 - rein), ziel?.[0] ?? m.x, w) : m.x + m.von * (1 - rein) + 640 * s2(geht);
      const y = claude ? mix(LICHTBODEN.y, ziel?.[1] ?? 0, w) : LICHTBODEN.y;
      const h = claude ? mix(LICHTBODEN.h, ziel?.[2] ?? 0, w) : LICHTBODEN.h;
      if (x > W + 260 || x < -260) continue;
      const lauf = Math.max(Math.sin(Math.PI * rein), Math.sin(Math.PI * clamp(geht)));
      const zeigt = s2(lin(fast - 0.45 + 0.1 * i, fast + 0.15 + 0.1 * i, t)) * (1 - s2(lin(0, 0.35, geht)));
      const an = s2(lin(plan - 0.15, plan + 0.35, t)) * (1 - s2(lin(0, 0.3, geht))); // sie schauen einander an
      const innen = claude ? 1 : -1;
      const hand = arme([HINAUF, zeigt], ...(claude && ziel ? [[HINAUF, s2(lin(0.6, 1, geht)) * ziel[3]]] : []));
      halo(ctx, x, y, 300 * (h / 590), '#c98a4a', 0.34 * (1 - geht), { flat: 0.2 });
      figurSchatten(ctx, x, y, h, { t: t + i, sx: innen * -0.55, sy: 0.05, farbe: '#05061c', a: 0.5 * (1 - geht), ph: 2 * rein + 2 * geht, amp: lauf });
      kiArme(ctx, m.wer, x, y, h, {
        t: t + i * 1.9, ph: 2 * rein + 2 * geht, amp: 0.9 * lauf, glow: 0.4, l: claude ? 0.2 : 1, r: claude ? 1 : 0.2,
        turn: mix(innen * mix(0.7, [0.75, 0.55, -0.7][i] * innen, an), claude ? 0.6 : 0.8, s2(lin(0, 0.4, geht))), nod: 0.25 * zeigt, tilt: 0.09 * an * [1, -1, 1][i],
        talk: zeigt * (0.4 + 0.4 * Math.sin(t * 2.7 + i * 2.1)), [claude ? 'rechts' : 'links']: hand,
      });
    }
  };
  const bogenBild = (ctx, t, s, rohre = true, figuren = true) => {
    leuchttisch(ctx, t);
    staub(ctx, t, LEUCHTE.x, LEUCHTE.y, 800, 420, { n: 46, a: 0.5 });
    boegen(ctx, t, bogenLage(t, s), { rohre, namen: s2(lin(s.w('all three') + 0.35, s.w('came back') + 0.3, t)) });
    if (figuren) bringer(ctx, t, s);
  };

  // ── H.14, H.15 ──
  const wandNah = (t, s) => mix(1, 1.06, lin(s.a + 0.3, s.b + 0.7, t));
  const wandZoom = (ctx, t, s, draw) => { // Fahrt auf den letzten Hahn zu, der Tropfen bleibt genau auf seiner Stelle
    const z = wandNah(t, s);
    scaled(ctx, LETZTER.x * (1 - z), LETZTER.y * (1 - z), z, draw);
  };
  const WANDKI = { x: 498, y: 872, h: 344 }; // Claude vor der Wand, unter den Hähnen: er verdeckt keinen
  /** Er zeigt auf den letzten Hahn und nennt die Zahl, bei „Why“ lässt er den Arm sinken und schaut zu dir */
  const wandHaltung = (t, s) => {
    const frage = s2(lin(s.w('Why') - 0.15, s.w('Why') + 0.45, t));
    return { zeigt: s2(lin(s.w('full plan') - 0.35, s.w('full plan') + 0.25, t)) * (1 - frage), frage, redet: s2(lin(s.w('gives') - 0.2, s.w('gives') + 0.1, t)) * (1 - s2(lin(s.we('ten') - 0.1, s.we('ten') + 0.25, t))) };
  };
  const wandClaude = (c, t, s) => {
    const { zeigt, frage, redet } = wandHaltung(t, s);
    const { x, y, h } = WANDKI;
    halo(c, x, y - 0.5 * h, h * 0.8, '#5a70d0', 0.3);
    halo(c, x, y - 6, h * 0.8, '#6f86dc', 0.5, { flat: 0.3 }); // heller Boden, davor lesen sich die Beine
    figurSchatten(c, x, y, h, { t, sx: -0.7, sy: 0.12, farbe: '#040618', a: 0.6 });
    kiArme(c, 'claude', x, y, h, { t, glow: 0.4, turn: 0.6, talk: 0.9 * redet, tilt: 0.1 * frage, l: 0.25, r: 1, rechts: arme([HINAUF, zeigt], [ARM.tief, 0.7 * frage]), links: arme([ARM.tief, 0.7 * frage]) });
  };
  const wandBild = (ctx, t, s, { tropfenDa = true, duDa = true } = {}) => {
    const [eins, warum, einig] = [s.w('one'), s.w('Why'), s.w('agree')];
    wandZoom(ctx, t, s, (c) => {
      const griff = s2(lin(einig - 0.5, einig - 0.05, t));
      const ruck = griff * (0.16 * Math.sin((t - einig) * 7) * Math.exp(-1.6 * Math.max(0, t - einig)));
      const { rad } = zehnHaehne(c, { t, glut: 0.42 + 0.58 * at(t, eins - 0.1, 0.7, s2), dreh: ruck, tropfen: tropfenDa, zittern: griff * 0.8, stufen: 60 });
      // CLAUDE sagt es, die Zahl läuft auf der Wand auf uns zu und wird mit jedem Wort größer
      const wer = at(t, s.w('Claude') - 0.1, 0.5);
      if (wer > 0) {
        type(c, 'CLAUDE', 160, 136, { size: 62, a: wer, sp: 2 });
        type(c, 'THE FULL PLAN', 162, 176, { size: 27, font: 'sans', weight: 600, sp: 4, color: P.c1, a: s2(lin(s.w('full plan') - 0.05, s.w('full plan') + 0.4, t)) });
      }
      wandschrift(c, [['AT MOST', s.w('at most')], ['1', eins], ['IN', s.w('in ten')], ['10', s.w('ten')]], { x: 360, y: 154, size: 184, t });
      staub(c, t, LETZTER.x, LETZTER.y, 420, 300, { n: 54, a: 0.75 * (0.4 + 0.6 * at(t, eins - 0.1, 0.7, s2)) });
      wandClaude(c, t, s);
      if (duDa) amRad(c, t, { rad, von: s.w('ten') - 0.1, bis: warum + 0.45, griff, ruck });
    });
  };

  return [
    { id: R('I gave three rival'), draw: kugelBild },
    { id: R('Claude, Gemini, and'), draw: kugelBild },
    { id: R("You've seen why"), draw: kugelBild, out: (next, s) => portal({ A: (t) => { const [gx, gy] = aufKugel(...HERDE[0]); const [x, y, z] = imBild(kugelCam(t, s), 1, gx, gy); return [x, y, 96 * z, 54 * z]; }, B: () => [960, 540, 1920, 1080], lead: 0.45, dur: 1.0, rad: 1 }) },
    { id: R('In Los Angeles, fire'), draw: feuerBild, out: schwenk({ dx: 1, lead: 0.4, dur: 1.0, saum: 420 }) },
    { id: R('In Texas, a river'), draw: pegelBild, out: flutwisch(0.45, 1.05) },
    { id: R("And in Europe's cities"), draw: zimmerBild },
    { id: R('Climate change made all'), draw: zimmerBild, out: schwenk({ dy: 1, lead: 0.5, dur: 1.05, saum: 420 }) },
    { id: R('But the biggest thing'), draw: tellerBild },
    { id: R('At three degrees'), draw: tellerBild, out: (next, s) => portal({ A: (t) => { const [x, y, z] = imBild(tellerCam(t, s), 1, 392, 600); return [x, y, 380 * z, 380 * 0.72 * z]; }, B: () => [960, 540, 1920, 1080], lead: 0.3, dur: 1.0, rad: 1 }) },
    {
      id: R('And when the well'),
      draw: (ctx, t, s) => friesBild(ctx, t, s),
    },
    {
      id: R('By twenty fifty, that'),
      draw: (ctx, t, s) => friesBild(ctx, t, s),
      out: (next) => ({ // Der Hügel wächst zum Tuch, das ganz nah vor uns liegt. Der Zug zerstreut sich: jeder wird ein Stich der Karte. Die Sonne brennt sich als erster Glutpunkt in den Sudan.
        k: 'fn', lead: 0.45, dur: 1.35,
        fn(ctx, u, before, after, t, s) {
          if (u <= 0) return before(ctx);
          if (u >= 1) return after(ctx);
          const v = tischLage(t, alsTisch(next.s));
          const aufBild = ([x, y]) => [v.cx + x * v.rx, v.cy + y * v.rx * v.k];
          const blick = friesBlick(t, s);
          const zu = q4(lin(0, 0.8, u));
          // Die Sonne steigt kleiner werdend über den Hügel und legt sich als erster Glutpunkt an den Rand der Sahara
          const sonne = (c) => {
            const [hx, hy] = aufBild(aufTisch(...HEISS[1]));
            const f = q4(lin(0.2, 0.9, u));
            const h = s2(lin(0, 0.3, u));
            const [sx, sy, sr] = [mix(SONNE.x, hx, f), mix(mix(SONNE.y, 330, h), hy, f), mix(mix(SONNE.r, 96, h), 0.013 * v.rx, f)];
            halo(c, sx, sy, mix(mix(560, 420, h), 0.085 * v.rx, f), P.amber, mix(0.55, 0.7, f), { flat: mix(1, v.k, f) });
            form(c, (q) => q.ellipse(sx, sy, sr * mix(1, 1.2, f), sr * mix(1, v.k, f), 0, 0, 7), P.g1, orb(sx, sy - 20 * (sr / SONNE.r), sr * 1.3, P.g0, 0.9));
          };
          const land = zwischenbild((c) => friesBild(c, t, s, false, sonne)); // die Sonne erst noch hinter den Hügeln
          ctx.drawImage(land, 0, 0);
          form(ctx, voll, rgba('#0b1038', s2(lin(0.05, 0.62, u))));
          const kamm = Array.from({ length: 100 }, (_, i) => mix(-60, W + 60, i / 99));
          const erde = [...kamm.map((x) => [x, mix(grund(blick + x), -90 - 120 * Math.sin((Math.PI * (x + 60)) / (W + 120)), zu)]), [W + 60, H + 60], [-60, H + 60]];
          const alt = [...kamm.map((x) => [x, grund(blick + x) - 2]), [W + 60, H + 60], [-60, H + 60]];
          innerhalb(ctx, erde, (c) => {
            form(c, voll, '#4b2c47'); // was der Hügel neu überdeckt, ist Erde
            innerhalb(c, alt, (q) => q.drawImage(land, 0, 0));
            form(c, voll, rgba('#141c56', s2(lin(0.05, 0.4, u))));
            const stoff = s2(lin(0.18, 0.55, u));
            if (stoff <= 0) return;
            c.save();
            c.globalAlpha *= stoff;
            tisch(c, t, { ...v, raum: false, licht: s2(lin(0.6, 0.92, u)) });
            c.restore();
          });
          // Der Zug: jeder schrumpft zu einem Stich, und ihm nach strömen alle anderen auf das Tuch
          const leute = zug(t, friesSatz(s).w('leave'));
          const { flaeche } = stiche();
          const weg = 1 - s2(lin(0.88, 1, u));
          ctx.save();
          ctx.lineCap = 'round';
          for (let i = 0; i < flaeche.length; i += 17) {
            const [ax, ay] = aufBild(flaeche[i]);
            if (ax < -20 || ax > W + 20 || ay < -20 || ay > H + 20) continue;
            const p = leute[(i * 7) % leute.length];
            const los = 0.1 + 0.34 * (((i * 13) % 101) / 101);
            const w = q4(lin(los, los + 0.44, u));
            if (w <= 0) continue;
            const [x0, y0] = [p.x - blick, grund(p.x) - 60];
            const [x, y] = [mix(x0, ax, w), mix(y0, ay, w) - 170 * Math.sin(Math.PI * w) * (0.3 + ((i * 29) % 60) / 60)];
            const lang = 0.5 * flaeche[i][4] * v.rx * mix(0.3, 1, w);
            const winkel = flaeche[i][2] + 2.4 * (1 - w) * ((i % 3) - 1);
            ctx.strokeStyle = rgba(mixHex('#ffd89a', '#dcdff2', Math.round(w * 8) / 8), lin(0, 0.12, w) * weg);
            ctx.lineWidth = 0.0026 * v.rx * mix(0.6, 1, w);
            ctx.beginPath();
            ctx.moveTo(x - lang * Math.cos(winkel), y - lang * Math.sin(winkel) * v.k);
            ctx.lineTo(x + lang * Math.cos(winkel), y + lang * Math.sin(winkel) * v.k);
            ctx.stroke();
          }
          ctx.restore();
          const da = s2(lin(0.8, 1, u));
          const vorn = s2(lin(0.12, 0.24, u)) * (1 - da);
          const sonneVorn = () => {
            if (vorn <= 0) return;
            ctx.save();
            ctx.globalAlpha *= vorn;
            sonne(ctx);
            ctx.restore();
          };
          if (u < 0.7) sonneVorn(); // vor dem Hügel, aber hinter den Leuten: niemand wird durchsichtig
          for (const [i, p] of leute.entries()) {
            const w = q4(lin(0.02 + i * 0.012, 0.42 + i * 0.012, u));
            if (w >= 1) continue;
            ctx.save();
            ctx.translate(-blick, -30 * Math.sin(Math.PI * w));
            wanderer(ctx, p, t, { h: mix(p.h, 5, w) });
            ctx.restore();
          }
          if (da > 0) {
            ctx.save();
            ctx.globalAlpha *= da;
            after(ctx);
            ctx.restore();
          }
          if (u >= 0.7) sonneVorn();
          return undefined;
        },
      }),
    },
    {
      id: R('On this channel'),
      draw: tischNeu,
    },
    {
      id: R('This may be the biggest'),
      draw: tischNeu,
      out: (next) => ({ // Der Tisch zieht sich zusammen: seine Platte wird die Öffnung des Topfs, die hängende Decke sein goldener Bauch. Die Scheiben rücken nach hinten.
        k: 'fn', lead: 0.98, dur: 1.2,
        fn(ctx, u, before, after, t, s0) {
          const [s, ns] = [alsTisch(s0), alsTopf(next.s)];
          if (u <= 0) return before(ctx);
          if (u >= 1) return after(ctx);
          const v = tischLage(t, s);
          const zu = q4(lin(0.02, 0.88, u));
          const x = topfX(t, ns);
          const cam = topfCam(t, ns);
          tischBild(ctx, t, s, { menschen: false, scheiben: false, nurRaum: true });
          const saal = s2(lin(0.1, 0.6, u));
          ctx.save();
          ctx.globalAlpha *= saal;
          topfBild(ctx, t, ns, { topfDa: false, scheiben: false, duDa: false, papierDa: q4(lin(0.15, 0.9, u)) });
          ctx.restore();
          // die drei gehen hinter dem Tisch hervor nach hinten auf das Papier
          for (const i of [2, 1, 0]) {
            const m = rivalen(t, s)[i];
            const n = NISCHEN[i];
            const w = q4(lin(0.04 + (2 - i) * 0.05, 0.84 + (2 - i) * 0.05, u));
            const [zx, zy] = [W / 2 + cam.z * (n.x - W / 2 - cam.x), H / 2 + cam.z * (STAND.y - H / 2 - cam.y)];
            const h = mix(RIVALE.h, STAND.h * cam.z, w);
            const [mx, my] = [mix(m.kx, zx, w), mix(m.y + KOPF * RIVALE.h, zy, w)];
            const [alt, neu] = [streit(t, s, i), amTopf(t, ns, i)];
            const misch = s2(lin(0, 0.5, u));
            const arm = (seite) => [0, 1].map((k) => [0, 1].map((d) => mix(alt[seite][k][d], neu[seite][k][d], misch))).concat(mix(alt[seite][2], neu[seite][2], misch));
            halo(ctx, mx, my - KOPF * h, 190 * mix(1.6, 1, w), P.c2, 0.32 * w);
            figurSchatten(ctx, mx, my, h, { t: t + i, a: 0.42 * s2(lin(0.75, 1, w)) });
            kiArme(ctx, m.wer, mx, my, h, { t: t + i * mix(1.7, 1.3, misch), glow: mix(0.7, 0.4, misch), ph: 2 * w, amp: Math.sin(Math.PI * w), l: 0.8, r: 0.95, turn: mix(alt.turn, neu.turn, misch), nod: mix(alt.nod, neu.nod, misch), lean: alt.lean * (1 - misch), talk: mix(alt.talk, neu.talk, misch), links: arm('links'), rechts: arm('rechts') });
            nameOben(ctx, m.wer, mx, my, h, 30 * cam.z, s2(lin(0.86, 1, w)));
          }
          // Tisch → Topf
          const b = TOPF.breite * cam.z;
          const [px, py] = [W / 2 + cam.z * (x - W / 2 - cam.x), H / 2 + cam.z * (TOPF.y - H / 2 - cam.y)];
          const jetzt = { cx: mix(v.cx, px, zu), cy: mix(v.cy, py - 0.52 * b, zu), rx: mix(v.rx, 0.5 * b, zu), fall: mix(v.fall, 0.47 * b, zu) };
          const ry = mix(v.rx * v.k, 0.0735 * b, zu);
          const gold = s2(lin(0.14, 0.5, u));
          const los = 1 - s2(lin(0, 0.24, u)); // Glanz auf dem Tuch und die kleine Zeile gehen zuerst
          const rest = 60 * (1 - gold);
          innerhalb(ctx, (c) => { // die Decke schaut nie unter dem Gold hervor
            c.ellipse(jetzt.cx, jetzt.cy, jetzt.rx + rest, ry + rest, 0, Math.PI, 0);
            const eng = mix(1.02, 0.9, zu);
            if (gold >= 1) c.ellipse(jetzt.cx, jetzt.cy, jetzt.rx, ry, 0, 0, Math.PI); // der Bauch ist jetzt Gold, vom Tuch bleibt nur die Platte
            else c.ellipse(jetzt.cx, jetzt.cy + jetzt.fall, jetzt.rx * eng + rest, mix(ry, 0.05 * b, zu) + rest, 0, 0, Math.PI);
          }, (c) => tisch(c, t, { ...jetzt, k: ry / jetzt.rx, raum: false, licht: 0.34, phi: 4, glut: 0.0688 }));
          if (los > 0) for (const m of rivalen(t, s)) halo(ctx, m.x, v.cy + 6, 330, P.c2, 0.5 * los, { flat: v.k * 1.25 });
          if (los > 0) { ctx.save(); ctx.globalAlpha *= los; schilder(ctx, [1, 1, 1], 1); ctx.restore(); }
          ctx.save();
          ctx.globalAlpha *= gold;
          const rund = s2(lin(0.5, 0.74, u));
          const topfForm = resample(topfUmriss(px, py, b), 200);
          const decke = [
            ...Array.from({ length: 41 }, (_, i) => [jetzt.cx - jetzt.rx * Math.cos((i / 40) * Math.PI), jetzt.cy + ry * Math.sin((i / 40) * Math.PI)]),
            ...Array.from({ length: 41 }, (_, i) => { // unten rundet sich die Decke zum Topfboden
              const w = (i / 40) * Math.PI;
              const eng = mix(1.02, 0.9, zu);
              return [jetzt.cx + jetzt.rx * eng * Math.cos(w), jetzt.cy + jetzt.fall + mix(ry, 0.05 * b, zu) * Math.sin(w)];
            }),
          ];
          const bauch = morph(resample(decke, 200), topfForm, rund);
          const [l, r] = [jetzt.cx - jetzt.rx, jetzt.cx + jetzt.rx];
          form(ctx, bauch, P.g3, sh(r + 20, 0, mix(l, r, 0.68), 0, P.g2, 0.95), sh(l, 0, mix(l, r, 0.5), 0, P.g4, 0.95), sh(l, 0, mix(l, r, 0.3), 0, P.g5, 0.8), sh(0, jetzt.cy + jetzt.fall + ry, 0, jetzt.cy + jetzt.fall * 0.5, P.g5, 0.8));
          form(ctx, (c) => c.ellipse(jetzt.cx, jetzt.cy, jetzt.rx * 0.94, ry * 0.86, 0, 0, 7), null, sh(0, jetzt.cy + ry, 0, jetzt.cy - ry * 0.2, P.g1, 0.9 * s2(lin(0.4, 0.8, u))));
          ctx.strokeStyle = P.g2;
          ctx.lineWidth = 0.024 * b;
          ctx.beginPath();
          ctx.ellipse(jetzt.cx, jetzt.cy, jetzt.rx, ry, 0, 0, 7);
          ctx.stroke();
          ctx.restore();
          const da = s2(lin(0.7, 0.98, u));
          if (da > 0) layer(ctx, cam, 1, (c) => {
            c.save();
            c.globalAlpha *= da;
            topfMitSchrift(c, t, ns, x);
            c.restore();
          });
          // Du gehst links aus dem Bild und kommst klein hinter dem Topf wieder herein
          const weg = q4(lin(0, 0.42, u));
          if (weg < 1) du(ctx, t, { x: mix(158, -260, weg), y: 1210, h: 560, nod: 0.55 });
          layer(ctx, cam, 1, (c) => {
            c.save();
            c.translate(-260 * (1 - q4(lin(0.5, 0.96, u))), 0);
            schieben(c, t, ns, x);
            c.restore();
          });
          const ganz = s2(lin(0.86, 1, u));
          if (ganz > 0) {
            ctx.save();
            ctx.globalAlpha *= ganz;
            after(ctx);
            ctx.restore();
          }
          return undefined;
        },
      }),
    },
    {
      id: R('First, each planned'),
      draw: (ctx, t, s) => topfBild(ctx, t, alsTopf(s)),
      out: { // Die Wandschirme falten das ganze Bild zusammen: es klappt nach links und rechts auf wie ein Zelt, dahinter steht das All.
        k: 'fn', lead: 0.3, dur: 1.0,
        fn(ctx, u, before, after) {
          const blatt = zwischenbild(before);
          after(ctx);
          const v = q4(lin(0, 0.96, u));
          const n = 5;
          const falt = Math.sin(Math.PI * Math.min(0.5, v * 0.8)); // wie steil die Bahnen stehen
          for (const seite of [-1, 1]) {
            for (let j = 0; j < n; j++) {
              const breit = W / 2 / n;
              const enger = 1 - v;
              const [q0, q1] = seite < 0 ? [j * breit, (j + 1) * breit] : [W - j * breit, W - (j + 1) * breit];
              const [x0, x1] = seite < 0 ? [q0 * enger - 40 * v, q1 * enger - 40 * v] : [W - (W - q0) * enger + 40 * v, W - (W - q1) * enger + 40 * v];
              if (Math.abs(x1 - x0) < 0.5) continue;
              const [h0, h1] = [(j % 2) * 70 * falt, ((j + 1) % 2) * 70 * falt];
              const [li, re, hl, hr, ql] = x0 < x1 ? [x0, x1, h0, h1, q0] : [x1, x0, h1, h0, q1];
              ctx.save();
              ctx.beginPath();
              ctx.moveTo(li, hl);
              ctx.lineTo(re + 0.8, hr);
              ctx.lineTo(re + 0.8, H - hr * 0.4);
              ctx.lineTo(li, H - hl * 0.4);
              ctx.closePath();
              ctx.clip();
              ctx.drawImage(blatt, ql, 0, breit, H, li, 0, re - li + 0.8, H);
              form(ctx, voll, null, j % 2 === (seite < 0 ? 0 : 1) ? sh(re, 0, li, 0, '#04051a', 0.85 * falt) : sh(li, 0, re, 0, '#ffe2a6', 0.32 * falt));
              ctx.restore();
            }
          }
        },
      },
    },
    {
      id: R('You might expect a giant mirror'),
      draw: (ctx, t, s) => spiegelBild(ctx, t, s),
      out: { // Rahmen und Griff fallen herunter, das Glas bleibt als runder Leuchtkreis stehen.
        k: 'fn', lead: 0.4, dur: 1.05,
        fn(ctx, u, before, after, t, s) {
          if (u <= 0) return before(ctx);
          if (u >= 1) return after(ctx);
          const cam = allCam(t, s);
          const l = spiegelLage(t, s);
          const z = 1 + (cam.z - 1) * (0.35 + 0.65 * 1.12);
          const [sx, sy] = [W / 2 + z * (SPIEGEL.x - W / 2 - cam.x * 1.12), H / 2 + z * (SPIEGEL.y + l.dy - H / 2)];
          if (u < 0.06) return spiegelBild(ctx, t, s, { schatten: 1 - s2(lin(0, 0.5, u)) }); // noch hängt der Spiegel ganz
          spiegelBild(ctx, t, s, { ohneSpiegel: true, schatten: 1 - s2(lin(0, 0.5, u)) });
          ctx.save();
          ctx.globalAlpha *= s2(lin(0.12, 0.7, u));
          leuchttisch(ctx, t, { r: 1 });
          ctx.restore();
          const v = q4(lin(0.1, 0.86, u));
          const [gx, gy] = [mix(sx, LEUCHTE.x, v), mix(sy, LEUCHTE.y, v)];
          halo(ctx, gx, gy, LEUCHTE.r * 1.75 * mix(0.6, 1, v), P.amber, (0.6 + osc(t, 0.03, 2)) * v);
          scaled(ctx, gx, gy, 1, (c) => {
            c.rotate(l.dreh * (1 - v));
            c.scale(mix(z * SPIEGEL.g, LEUCHTE.r / SPIEGEL.rx, v), mix(z * SPIEGEL.g, LEUCHTE.r / SPIEGEL.ry, v));
            c.save();
            spiegelglas(c, t);
            c.globalAlpha *= s2(lin(0.3, 0.8, u));
            form(c, (q) => q.ellipse(0, 0, SPIEGEL.rx, SPIEGEL.ry, 0, 0, 7), '#f8dc9c', orb(0, -12, 300, P.g0, 0.98));
            c.restore();
          });
          const f = lin(0.06, 0.8, u);
          if (f < 1) scaled(ctx, sx + 60 * f, sy + 1500 * f * f, z * SPIEGEL.g, (c) => {
            c.rotate(l.dreh + 0.5 * f * f);
            handspiegel(c, t, { glas: false });
          });
          const da = s2(lin(0.72, 1, u));
          if (da > 0) {
            ctx.save();
            ctx.globalAlpha *= da;
            after(ctx);
            ctx.restore();
          }
          return undefined;
        },
      },
    },
    {
      id: R('But all three came back'),
      draw: (ctx, t, s) => bogenBild(ctx, t, s),
      out: (next) => ({ // Die Linien des Plans werden die Rohre an der Wand, der Leuchtkreis schrumpft zum goldenen Tropfen.
        k: 'fn', lead: 0.4, dur: 1.25,
        fn(ctx, u, before, after, t, s) {
          if (u <= 0) return before(ctx);
          if (u >= 1) return after(ctx);
          const lage3 = bogenLage(t, s);
          const v = q4(lin(0.2, 0.88, u));
          const r = mix(LEUCHTE.r, LETZTER.hoch * 0.45, v);
          const [lx, ly] = [mix(LEUCHTE.x, LETZTER.x, v), mix(LEUCHTE.y, LETZTER.y, v)];
          const papier = 1 - s2(lin(0, 0.2, u));
          // Erst geht das Papier, solange der Kreis noch steht. Dahinter wird aus der dunklen Kammer die dunkle Wand, der Kreis bleibt immer voll und deckend.
          bogenBild(ctx, t, s, false, false);
          if (papier < 1) {
            ctx.save();
            ctx.globalAlpha *= 1 - papier;
            ctx.drawImage(zwischenbild((c) => leuchttisch(c, t)), 0, 0); // als ein Blatt, sonst wird der Kreis kurz dunkel
            ctx.restore();
          }
          if (papier <= 0) {
            leuchttisch(ctx, t, { r: 1 });
            ctx.save();
            ctx.globalAlpha *= s2(lin(0.2, 0.55, u));
            zehnHaehne(ctx, { t, glut: 0.42 * s2(lin(0.5, 1, u)), rohre: false, tropfen: false });
            ctx.restore();
            if (v < 0.94) leuchttisch(ctx, t, { nurKreis: true, r, x: lx, y: ly });
            else goldTropfen(ctx, t, { glut: 0.5 });
          }
          // Striche → Rohre
          const farben = ['#1f4f86', '#2c7a96', '#4a4590'];
          for (const k of [0, 1, 2]) {
            const { x, y, rot } = lage3[k];
            const dreh = ([a, b]) => [x + a * Math.cos(rot) - b * Math.sin(rot), y + a * Math.sin(rot) + b * Math.cos(rot)];
            planlinien(k).forEach(([a, b], i) => {
              const [pa, pb] = [dreh(a), dreh(b)];
              const [za, zb, dick] = rohrZiel(i);
              const f = q4(lin(0.16 + i * 0.012, 0.8 + i * 0.012, u));
              ctx.strokeStyle = mixHex(farben[k], i === 0 ? '#2a3470' : '#5a4a48', Math.round(f * 12) / 12);
              ctx.lineWidth = mix(6.4, dick, f);
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(mix(pa[0], za[0], f), mix(pa[1], za[1], f));
              ctx.lineTo(mix(pb[0], zb[0], f), mix(pb[1], zb[1], f));
              ctx.stroke();
              const ringe = 1 - s2(lin(0.02, 0.3, u));
              if (i > 0 && ringe > 0) {
                ctx.save();
                ctx.globalAlpha *= ringe;
                ctx.beginPath();
                ctx.arc(mix(pb[0], zb[0], f), mix(pb[1], zb[1], f) + 11, 11, 0, 7);
                ctx.stroke();
                ctx.restore();
              }
            });
          }
          { // Claude geht zur Wand, die beiden anderen nach rechts hinaus
            const z = wandNah(t, next.s);
            bringer(ctx, t, s, lin(0, 0.76, u), [LETZTER.x + (WANDKI.x - LETZTER.x) * z, LETZTER.y + (WANDKI.y - LETZTER.y) * z, WANDKI.h * z, wandHaltung(t, next.s).zeigt]);
          }
          const da = s2(lin(0.74, 1, u));
          if (da > 0) {
            ctx.save();
            ctx.globalAlpha *= da;
            after(ctx);
            ctx.restore();
          }
          return undefined;
        },
      }),
    },
    {
      id: R('And still, Claude gives'),
      draw: (ctx, t, s) => wandBild(ctx, t, s),
      out: { // Der goldene Tropfen löst sich nicht, er wandert: er wird das Siegel auf dem mittleren Umschlag.
        k: 'fn', lead: 0.45, dur: 1.2,
        fn(ctx, u, before, after, t, s) {
          if (u <= 0) return before(ctx);
          if (u >= 1) return after(ctx);
          wandBild(ctx, t, s, { tropfenDa: u < 0.14 });
          const v = q4(lin(0.02, 0.72, u));
          const nacht = s2(lin(0.58, 0.8, u));
          { // Der Tropfen ist das einzige Licht: geht er, schließt sich das Dunkel um ihn. Nichts wird durchsichtig.
            const zu = s2(lin(0, 0.58, u));
            const [mx, my] = [mix(LETZTER.x, 960, v), mix(LETZTER.y, UMSCHLAG.y, v) - 70 * Math.sin(Math.PI * v)];
            const innen = mix(1180, 0, zu);
            const g = ctx.createRadialGradient(mx, my, innen, mx, my, innen + mix(420, 90, zu));
            g.addColorStop(0, rgba('#0b1030', 0));
            g.addColorStop(1, rgba('#0b1030', lin(0, 0.08, u)));
            form(ctx, voll, u < 0.58 ? g : '#0b1030');
          }
          ctx.save();
          ctx.globalAlpha *= nacht;
          umschlaege(ctx, t, { da: () => 0 });
          ctx.restore();
          const [x, y] = [mix(LETZTER.x, 960, v), mix(LETZTER.y, UMSCHLAG.y, v) - 70 * Math.sin(Math.PI * v)];
          const gross = xo(lin(0.24, 0.78, u));
          const seit = q4(lin(0.5, 0.98, u));
          for (const i of [0, 2, 1]) {
            if (gross <= 0.01) continue;
            const a = i === 1 ? 1 : seit;
            if (a <= 0) continue;
            umschlag(ctx, x + (UMSCHLAG.x[i] - 960) * a, y, { dreh: (i - 1) * 0.012 * a + (i === 1 ? 0.25 * (1 - gross) : 0), groesse: gross, siegel: i !== 1, schein: 0.85 + osc(t, 0.1, i), zeile: lin(0.4, 0.9, a) * s2(lin(0.6, 1, gross)) });
          }
          ctx.save();
          ctx.globalAlpha *= s2(lin(0, 0.12, u));
          goldTropfen(ctx, t, { x, y, glut: mix(1, 0.4, v), hoch: LETZTER.hoch * mix(wandNah(t, s), 1, v) });
          ctx.restore();
          if (u > 0.86) {
            ctx.save();
            ctx.globalAlpha *= s2(lin(0.86, 1, u));
            after(ctx);
            ctx.restore();
          }
          return undefined;
        },
      },
    },
  ];
};
