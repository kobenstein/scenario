// Film #130, Station A: „All three had been given the same words.“ bis „CO2 decides where it ends.“
import {
  bk, clamp, glide, H, kf, lin, mix, openInto, osc, q4, s2, spoken, type, W, widthOf, xo,
} from '../../../../bausatz/index.mjs';
import { zeilen } from '../lib/zeichen.mjs';
import { portal } from '../lib/s4b_teile.mjs';
import { lachenwisch, schwenk } from '../lib/s5b_teile.mjs';
import { nahtAB } from '../lib/s1b_teile.mjs';
import * as A from '../lib/s1a_teile.mjs';

const { sanft } = A;

export default (T) => {
  const R = zeilen(T);
  /** Mehrere Zeilen teilen ein Bild: a und b gelten dann für die ganze Spanne, w und we suchen ab ihrer ersten Zeile */
  const spanne = (von, bis) => (s) => { const a = s.r(R(von)); return { ...s, a, b: s.e(R(bis)), w: (p) => T.G(p, 0, a - 0.05), we: (p) => T.GE(p, 0, a - 0.05) }; };

  // ── 1.01 · Licht: das goldene Siegel · riesig: die Umschläge · ohne Ton: drei Empfänger bekommen genau dieselbe Post ──
  const post = (ctx, t, s) => A.zoomt(ctx, 1 + 0.05 * Math.sin(Math.PI * lin(s.a + 0.76, s.b - 0.36, t)), 0.004 * Math.sin(Math.PI * lin(s.a + 0.76, s.b - 0.36, t)), () => A.post(ctx, t, { kommt: lin(s.a + 0.76, s.a + 1.75, t), hell: Math.sin(Math.PI * lin(s.w('same') - 0.1, s.w('same') + 1.0, t)) }));

  // ── 1.02 bis 1.04 · Licht: die Glut hinter dem Riegel · riesig: Riegel und Dach · ohne Ton: Hitze aufhalten, Menschen schützen; alle rennen nach links, zwei gehen nach rechts ──
  const bau = spanne('"Your job: stop', 'Claude and Astra begin');
  const bauCam = (t, s0, s = bau(s0)) => {
    const drei = s.r(R("You'd probably jump"));
    const vier = s.r(R('Claude and Astra begin'));
    const links = sanft(t, s.a - 0.4, s.w('hotter')) * (1 - sanft(t, s.w('protect') - 0.5, s.w('protect') + 0.6));
    const lauf = sanft(t, drei, drei + 1.1) * (1 - sanft(t, vier - 0.3, vier + 0.8));
    const rechts = sanft(t, vier - 0.3, vier + 0.8);
    return { x: -40 * links - 20 * lauf + 372 * rechts, y: 4 * links + 10 * lauf + 14 * rechts, z: 1 + 0.03 * links + 0.035 * lauf + 0.06 * rechts + 0.01 * lin(s.a, s.b, t) };
  };
  const auftragBild = (ohneDach) => (ctx, t, s0, s = bau(s0)) => {
    const drei = s.r(R("You'd probably jump"));
    const an = (von, bis) => sanft(t, von - 0.12, bis + 0.1, (v) => v);
    const p = s.w('protect');
    const senkt = q4(lin(p - 0.75, p + 0.15, t));
    const c = s.r(R('Claude and Astra begin'));
    A.auftrag(ctx, t, bauCam(t, s), {
      wort: [an(s.a, s.we('job')), an(s.w('stop'), s.we('planet')), an(s.w('from getting'), s.we('getting')), an(s.w('any hotter'), s.we('hotter'))],
      dachDa: senkt, liste: [spoken(T, 'protect', 'people', s.a), spoken(T, 'from the warming', 'can', s.a), spoken(T, 'no longer', 'avoided', s.a, { 'avoided."': 'AVOIDED' })],
      lauf: lin(drei + 0.05, drei + 1.75, t), stemmt: sanft(t, drei + 1.7, drei + 2.1) * (0.7 + 0.3 * Math.sin(t * 5)),
      kis: [lin(c - 0.4, c + 0.55, t), lin(c - 0.15, c + 0.95, t)], ohneDach, wortLicht: 1 - sanft(t, c - 0.5, c - 0.05),
    });
  };
  const hausCam = (t, s) => { const u = sanft(t, s.a + 0.9, s.b + 0.6); return { x: mix(-10, 60, u), y: mix(0, 26, u), z: mix(1, 1.09, u) }; };
  const hausBild = (ohneDach) => (ctx, t, s) => A.haus(ctx, t, hausCam(t, s), { heiss: sanft(t, s.w('storm') - 1.3, s.w('storm') + 0.3), summt: sanft(t, s.b - 0.5, s.b - 0.2), ohneDach });

  // ── 1.06, 1.07 · Licht: der Bildschirm · riesig: Telefon und Glas · ohne Ton: es brummt nachts, du liest wie heiß es wird und wohin ──
  const warnung = spanne('Your phone buzzes', 'It tells you how high');
  const tischCam = (t, s0, s = warnung(s0)) => ({ x: mix(-40, 30, lin(s.a - 0.6, s.b + 0.4, t)), y: mix(-24, 6, sanft(t, s.a - 0.5, s.a + 1)), z: mix(1.12, 1.03, sanft(t, s.a - 0.5, s.a + 2)) });
  const tisch = (ctx, t, s0, punkte = true, s = warnung(s0)) => {
    const b = s.w('buzzes');
    const les = s.r(R('It tells you how high'));
    const puls = (von) => sanft(t, von, von + 0.06) * (1 - sanft(t, von + 0.42, von + 0.5));
    const z = puls(b - 0.05) + puls(b + 0.62) + puls(b + 1.22);
    const x = kf(t, [[b - 0.05, 1290], [b + 0.4, 1190, s2], [b + 0.62, 1190], [b + 1.05, 1090, s2], [b + 1.22, 1090], [b + 1.6, 1032, s2]]);
    const wohin = s.w('where to go');
    return A.nachttisch(ctx, t, tischCam(t, s), {
      x, zittert: z, wellen: sanft(t, b + 0.6, b + 1.1), an: sanft(t, b - 0.1, b + 0.1), liegt: sanft(t, les - 0.5, les + 0.35, (v) => v),
      grad: sanft(t, s.w('how high'), s.we('get') + 0.1), karte: q4(lin(wohin - 0.45, wohin + 0.15, t)), weg: lin(wohin - 0.05, s.we('to go') + 0.1, t), punkte,
    });
  };

  // ── 1.08, 1.09 · Licht: es läuft kühl aus dem Tor · riesig: die Halle · ohne Ton: Betten, Nachbarn, ein schlafendes Kind, jemand reicht dir Wasser ──
  const kuehl = spanne("Up on the hill, the school", "It doesn't sound like genius");
  const halleCam = (t, s0, s = kuehl(s0)) => { const n = s.r(R("It doesn't sound like genius")); const u = sanft(t, n - 0.6, n + 1.1); return { x: mix(mix(-30, 30, lin(s.a, n, t)), -120, u), y: mix(0, 74, u), z: mix(mix(1.0, 1.04, lin(s.a, n, t)), 1.42, u) }; };
  const halleBild = (ctx, t, s0, s = kuehl(s0)) => {
    const n = s.r(R("It doesn't sound like genius"));
    const ich = mix(-120, 672, sanft(t, s.a - 0.1, s.a + 2.9, (v) => 1 - (1 - v) ** 1.6));
    const v = (672 - ich) / 792;
    const hil = mix(1240, 912, sanft(t, n - 1.3, n + 0.25, (w) => 0.4 * w + 0.6 * s2(w)));
    A.halle(ctx, t, halleCam(t, s), {
      ich, geht: ich + 120, amp: clamp(v * 9), licht: sanft(t, s.a - 0.2, s.a + 1.9), hilft: hil, hgeht: 1240 - hil, hamp: Math.min(1, sanft(t, n - 1.3, n - 1.1), 1 - sanft(t, n - 0.1, n + 0.25)),
      becher: mix(-1, 1, sanft(t, n + 0.2, s.w('genius') + 0.2, (w) => w)), punkte: 1 - 0.75 * sanft(t, s.a + 0.7, s.a + 2),
    });
  };

  // ── 1.10 · Licht: die Laternen selbst · riesig: der dunkle Fluss · ohne Ton: links sechs Reihen Lichter für die Toten, rechts eine ──
  const flS = (t, s) => A.flussS(mix(-0.7, 0.4, sanft(t, s.a - 0.2, s.b + 0.2)), mix(7.7, 6.6, lin(s.a - 0.4, s.b + 0.5, t)));
  const fluss = (ctx, t, s) => {
    const sechs = s.w('six times');
    A.lichterfluss(ctx, t, flS(t, s), { links: sanft(t, s.a - 0.6, sechs + 0.5, (v) => v), rechts: sanft(t, s.a - 0.4, s.a + 0.9, (v) => v), worte: [sanft(t, s.a + 0.3, s.a + 0.7), sanft(t, s.w('good') - 0.1, s.w('good') + 0.3)], zahl: sanft(t, sechs - 0.4, sechs + 0.2) });
    const v = (w, d = 0.4) => sanft(t, s.w(w) - 0.1, s.w(w) + d);
    A.schrift(ctx, 'ABOUT', 1300, 424, { size: 62, a: v('about') });
    A.schrift(ctx, '6 TIMES', 1300, 572, { size: 176, a: v('six times'), color: '#ffe9a8' });
    A.schrift(ctx, 'FEWER DEATHS', 1300, 650, { size: 74, a: v('fewer') });
    A.schrift(ctx, 'UN · COMPARING COUNTRIES', 1304, 696, { size: 27, font: 'sans', weight: 600, sp: 4, a: v('disasters'), color: '#cdd6f6' });
  };

  // ── 1.11 · Licht: die weiße Sonne am Ende der Straße · riesig: die Schienen vor uns · ohne Ton: es ist so heiß, dass Stahl und Draht nachgeben ──
  const glS = (t, s) => A.flussS(mix(0.25, 0.05, sanft(t, s.a - 0.5, s.b)), mix(6.9, 6.2, lin(s.a - 0.5, s.b + 0.5, t)), mix(2.7, 2.4, sanft(t, s.a, s.b)));
  const strasse = (teile = {}) => (ctx, t, s) => A.gleise(ctx, t, glS(t, s), { heiss: sanft(t, s.w('heat wave') - 0.5, s.w('killed') + 0.9), ...teile });

  // ── 1.12 · Licht: die Sonne von rechts oben · riesig: das Heft · ohne Ton: ein Bericht von 2009, darin das Bild, in das wir gehen ──
  const berCam = (t, s) => ({ x: mix(-20, 40, sanft(t, s.a, s.b)), y: mix(10, -16, lin(s.a - 0.5, s.b, t)), z: mix(1.0, 1.1, sanft(t, s.a, s.b)) });
  const ber = (teile = {}) => (ctx, t, s) => A.bericht(ctx, t, berCam(t, s), { name: sanft(t, s.a + 0.35, s.a + 0.8), blatt: lin(s.w('seen') - 0.35, s.w('seen') + 0.55, t), ...teile });

  // ── 1.14, 1.15 · Licht: der Abend hinter der Stadt · riesig: Fluss und Mauer im Schnitt · ohne Ton: das Wasser steht höher als die Gärten, die Mauer hält, und du hast einen Stein ──
  const damm = spanne('And by the river, a new wall', 'You could never build that');
  const dammS = (t, s0, s = damm(s0)) => { const n = s.r(R('You could never build that')); const u = sanft(t, n - 0.35, n + 1.5); return A.uferS(mix(mix(0.5, 0.9, lin(s.a, n, t)), 1.5, u), mix(mix(12.4, 11.8, lin(s.a, n, t)), 8.4, u), mix(330, 430, u), mix(5.4, 4.2, u)); };
  const SCHIRM = [1180, 120, 460];
  const dammBild = (ctx, t, s0, s = damm(s0)) => { const n = s.r(R('You could never build that')); return A.ufer(ctx, t, dammS(t, s), { flut: mix(1.1, 2.9, sanft(t, s.w('waiting') - 0.2, s.w('flood') + 0.7)), mauer: mix(1.2, 6, sanft(t, s.a, s.w('waiting') + 0.5, (v) => v)), blick: sanft(t, n - 0.2, n + 0.5), tafel: (S) => { const S0 = dammS(s.a, s); const [x, y] = S0.pt(5, 0, 5); const [nx, ny] = S.pt(5, 0, 5); const k = S.k(5) / S0.k(5); return [nx + (SCHIRM[0] - x) * k, ny + (SCHIRM[1] - y) * k, SCHIRM[2] * k]; } }); };

  // ── 1.16, 1.17 · Licht: warm von rechts · riesig: der Teppich · ohne Ton: ein neuer Teppich ist schnell da, darunter liegt, was keiner allein baut ──
  const zit = spanne('Astra put it like this', 'You cannot individually');
  const teppichBild = (ctx, t, s0, s = zit(s0)) => A.zoomt(ctx, 1 + 0.07 * lin(s.a - 0.5, s.b + 0.6, t), 0, () => {
    const n = s.r(R('You cannot individually'));
    const zeile = (c, worte, x, y, size, farbe) => { for (const [text, von] of worte) { type(c, text, x, y, { size, color: farbe, a: sanft(t, von - 0.08, von + 0.14) }); x += widthOf(c, text, { size }) + size * 0.24; } };
    const w = (p) => s.w(p);
    A.teppichbild(ctx, t, {
      auf: q4(lin(n - 0.45, n + 0.62, t)), gold: sanft(t, s.b - 0.5, s.b),
      muster: (c) => { zeile(c, [['“You', w('You can buy')], ['can', w('can buy')], ['buy', w('buy')], ['a', w('a new carpet')], ['new', w('new carpet')]], 190, 420, 142, '#ffe2a0'); zeile(c, [['carpet', w('carpet')], ['after', w('after a flood')]], 190, 580, 142, '#ffe2a0'); zeile(c, [['a', w('a flood')], ['flood.', w('flood')]], 190, 740, 142, '#ffe2a0'); },
      unten: (c) => { const z = (p) => T.G(p, 0, n - 0.05); const k = (p, y) => zeile(c, p, 150, y, 116, '#ffffff'); c.save(); c.drawImage(A.dunst(), 40, 260, 1240, 640); c.restore(); k([['You', z('You cannot')], ['cannot', z('cannot')], ['individually', z('individually')]], 416); k([['rebuild', z('rebuild')], ['your', z("your town's")], ['town’s', z("town's")]], 556); k([['drainage', z('drainage')], ['system.”', z('system')]], 696); },
    });
    A.astraRedet(ctx, t, { da: 1 - q4(lin(1, 1, t)) || 1, talk: Math.max(sanft(t, s.w('You can buy') - 0.1, s.w('You can buy') + 0.1) * (1 - sanft(t, s.we('flood') - 0.1, s.we('flood') + 0.15)), sanft(t, n, n + 0.2) * (1 - sanft(t, s.b - 0.4, s.b - 0.1))) });
  });

  // ── 1.18 · Licht: das Gold · riesig: der aufgeschnittene Topf · ohne Ton: eine Kelle nimmt ein Viertel, es läuft zu vielen, die meisten weit drüben ──
  const vierCam = (t, s) => ({ x: mix(-30, 40, sanft(t, s.a, s.b)), y: mix(0, 8, lin(s.a, s.b, t)), z: mix(1.0, 1.05, sanft(t, s.a, s.b)) });
  const vier = (ctx, t, s) => A.viertel(ctx, t, vierCam(t, s), { taucht: sanft(t, s.a - 0.1, s.w('quarter') + 0.1), hebt: sanft(t, s.w('quarter') + 0.15, s.w('goes') + 0.1), giesst: lin(s.w('goes') + 0.05, s.w('countries') + 0.5, t), worte: [sanft(t, s.w('quarter') - 0.1, s.w('quarter') + 0.35), sanft(t, s.w('protecting') - 0.1, s.w('protecting') + 0.35), sanft(t, s.w('poorer') - 0.1, s.w('poorer') + 0.35)] });

  // ── 1.19 · Licht: warm von rechts, wo Astra steht · riesig: drei Kellen · ohne Ton: eine ist voller, die anderen sehen hin ──
  const kellCam = (t, s) => ({ x: mix(-20, 70, sanft(t, s.a, s.b)), y: mix(-6, 10, lin(s.a - 0.5, s.b, t)), z: mix(1.0, 1.07, sanft(t, s.a, s.b)) });
  const kell = (ctx, t, s) => A.kellen(ctx, t, kellCam(t, s), { mehr: lin(s.w('more') - 0.25, s.w('more') + 0.7, t), schaut: sanft(t, s.w('more') + 0.1, s.w('others') + 0.1) });

  // ── 1.20, 1.21 · Licht: zwei Sonnen nacheinander · riesig: das Fenster · ohne Ton: ein Sommer geht unter, das Telefon ist still, hinter dem Hügel kommt ein größerer ──
  const somm = spanne('But a warning only gets you', 'The next one can still be');
  const sommCam = (t, s0, s = somm(s0)) => ({ x: mix(-40, 40, sanft(t, s.a - 0.3, s.b + 0.3)), y: mix(14, -18, lin(s.a - 0.3, s.b + 0.3, t)), z: mix(1.02, 1.12, lin(s.a - 0.5, s.b + 0.4, t)) });
  const sinkt = (t, s) => sanft(t, s.a + 0.6, s.r(R('The next one can still be')) - 0.1);
  const sommer = (ctx, t, s0, s = somm(s0)) => { const n = s.r(R('The next one can still be')); return A.fensterbrett(ctx, t, sommCam(t, s), { klein: sinkt(t, s), gross: sanft(t, n - 0.25, s.w('hotter') + 0.35), laub: 1 - sanft(t, n - 0.2, n + 0.8), worte: [sanft(t, s.w('this summer') - 0.1, s.w('this summer') + 0.3) * (1 - sanft(t, n - 0.2, n + 0.1)), sanft(t, n + 0.1, n + 0.5)] }); };

  // ── 1.22, 1.23 · Licht: erst das der drei, dann glüht das Gas selbst · riesig: die Schleier · ohne Ton: stille Nacht, und auf einmal sieht man, was überall herausweht ──
  const gas = spanne('To slow that down, the machines', 'Tonight, gas is escaping');
  const gasCam = (t, s0, s = gas(s0)) => {
    const n = s.r(R('Tonight, gas is escaping')); const [b, p, d] = ['old well', 'pipelines', 'garbage'].map((w) => s.w(w));
    return { x: kf(t, [[s.a - 0.5, -40], [n - 0.8, 60, s2], [b - 0.3, 1010, s2], [p - 0.95, 1090], [p - 0.1, 2010, s2], [d - 0.75, 2080], [d + 0.3, 3180, s2], [s.b + 0.8, 3260]]), y: kf(t, [[n - 0.8, 0], [b - 0.3, -20, s2], [p - 0.1, -46, s2], [d + 0.3, -70, s2]]), z: kf(t, [[s.a - 0.4, 1.06], [n - 0.8, 1, s2], [b, 1.05, s2], [p, 1.0, s2], [s.b, 1.02]]) };
  };
  const nacht = (ctx, t, s0, s = gas(s0)) => {
    const v = s.w("can't see"); const auf = (w, d = 1.1) => lin(0, 1, xo(lin(s.w(w) - 0.25, s.w(w) + d, t)));
    A.gasland(ctx, t, gasCam(t, s), { rest: 1 - sanft(t, s.a, s.a + 1.6), hebt: sanft(t, s.w('machines') - 0.4, s.w('machines') + 0.5), band: lin(s.w('went after') - 0.1, v + 0.9, t), farbe: sanft(t, v - 0.3, v + 0.8), an: [auf('old well'), auf('pipelines'), auf('garbage')], name: sanft(t, s.w('machines') - 0.2, s.w('machines') + 0.2) });
  };

  // ── 1.24 bis 1.26 · Licht: die gestaute Wärme unter dem Saum, dann die Sterne · riesig: die Decke · ohne Ton: sie liegt über allem, ein Faden hängt, du ziehst, zwölf Reihen gehen auf ──
  const dec = spanne("It's methane, and it traps", 'After about twelve');
  const decCam = (t, s0, s = dec(s0)) => { const z = s.r(R('But it has one weakness')); const n = s.r(R('After about twelve')); const u = sanft(t, z - 0.2, z + 0.9) * (1 - sanft(t, n - 0.1, n + 0.9)); return { x: mix(-20, 20, lin(s.a, s.b, t)) + 120 * u, y: 62 * u + mix(-10, 10, sanft(t, s.a, z)), z: 1 + 0.03 * lin(s.a, s.b, t) + 0.15 * u }; };
  const decke = (ctx, t, s0, s = dec(s0), extra = {}) => {
    const z = s.r(R('But it has one weakness')); const n = s.r(R('After about twelve')); const f = s.w('fades');
    const u = lin(n + 0.05, f + 0.75, t);
    const roh = 12 * (0.5 * u + 0.5 * u * u);
    A.deckenbild(ctx, t, decCam(t, s), { weg: roh, faden: sanft(t, z - 0.5, z + 0.4), du: lin(z + 0.35, n - 0.05, t), zieht: sanft(t, n - 0.1, n + 0.1) * (1 - sanft(t, f + 0.6, f + 0.9)), wort: sanft(t, s.w('methane') - 0.15, s.w('methane') + 0.3), waerme: 0.55 + 0.45 * sanft(t, s.w('heat') - 0.4, s.w('heat') + 0.3) + 0.06 * Math.sin(t * 3), ...extra });
    A.schrift(ctx, 'ABOUT 12 YEARS', 130, 868, { size: 124, a: sanft(t, s.w('twelve') - 0.12, s.w('twelve') + 0.3) });
  };

  // ── 1.27 · Licht: die Dachlichter · riesig: die Wagen · ohne Ton: Trupps fahren und gehen los ──
  const trupps = (ctx, t, s) => { const v = t - s.a; A.ausfahrt(ctx, t, { x: mix(-20, 60, sanft(t, s.a - 0.5, s.b + 0.5)), y: 0, z: mix(1.0, 1.06, sanft(t, s.a - 0.5, s.b + 0.5)) }, { weg: 330 * (v + 0.6), geht: 150 * (v + 0.5) }); };
  // ── 1.28 · Licht: der Schleier selbst, dann ist er weg · riesig: Rohr und Schelle · ohne Ton: ein Zug am Schlüssel, und es ist dicht ──
  const dicht = (ctx, t, s) => A.schelle(ctx, t, { x: mix(-30, 20, sanft(t, s.a - 0.5, s.b)), y: 0, z: mix(1.0, 1.08, sanft(t, s.a - 0.5, s.w('seal') + 0.3)) }, { dreht: lin(s.a + 0.1, s.w('seal') + 0.3, t), zu: sanft(t, s.w('holes') - 0.2, s.w('seal') + 0.1), riss: lin(s.w('seal'), s.w('seal') + 0.85, t) });
  // ── 1.29, 1.30 · Licht: Laternen, die mit dem Gas brennen · riesig: der Müllberg · ohne Ton: Rohre trinken das Gas, Lampen gehen an, du gehst vorbei und merkst nichts ──
  const hal = spanne('They catch the gas', "You'd barely notice");
  const halCam = (t, s0, s = hal(s0)) => { const n = s.r(R("You'd barely notice")); const u = sanft(t, n - 0.6, n + 0.7); return { x: mix(mix(-90, -40, lin(s.a, n, t)), 0, u), y: 0, z: mix(1.06, 1, u) }; };
  const haldeBild = (ctx, t, s0, s = hal(s0)) => { const n = s.r(R("You'd barely notice")); A.halde(ctx, t, halCam(t, s), { saugt: sanft(t, s.w('catch') - 0.1, s.w('dump') + 0.2), brennt: lin(s.w('dump') - 0.1, n + 0.3, t), ich: 1020 + 415 * (t - (s.b - 0.4)), dunst: 0.62 * sanft(t, n - 0.3, s.b - 0.3) }); };
  // ── 1.31 · Licht: der Himmel wird von Bild zu Bild klarer · riesig: der Filmstreifen · ohne Ton: unten ändert sich nichts, oben alles ──
  const strLauf = (t, s) => mix(0, 4, sanft(t, s.a + 0.55, s.w('decades') + 0.7, (v) => 0.6 * v + 0.4 * s2(v)));
  const strCam = (t, s) => ({ x: 0, y: mix(0, -6, lin(s.a, s.b, t)), z: mix(1, 1.04, lin(s.a - 0.5, s.b + 0.5, t)) });
  const strBild = (ctx, t, s) => A.streifen(ctx, t, strCam(t, s), { lauf: strLauf(t, s), wort: sanft(t, s.w('years') - 0.1, s.w('years') + 0.3), wort2: sanft(t, s.w('instead') - 0.1, s.w('instead') + 0.4) });

  // ── 1.32 bis 1.35 · Licht: eine Sonne für beide · riesig: zwei Blöcke · ohne Ton: links bleibt doppelt so viel stehen; du willst alles dorthin tragen; rechts steht Rauch, der nicht weggeht ──
  const rech = spanne('Claude did the math', "Because CO2 doesn't fade");
  const rechCam = (t, s0, s = rech(s0)) => { const v = s.r(R('Then why not put')); const f = s.r(R("Because CO2 doesn't fade")); return { x: kf(t, [[s.a - 0.6, -70], [v - 0.3, 60], [v + 0.9, -100, s2], [f - 0.2, -90], [f + 1.2, -104, s2], [s.b + 0.8, -84]]), y: kf(t, [[s.a, 0], [v, -8, s2], [f + 1, -4, s2]]), z: kf(t, [[s.a - 0.6, 0.99], [v - 0.3, 1.07], [f - 0.2, 1.04, s2], [f + 1.2, 1.02, s2], [s.b + 0.8, 1.06]]) }; };
  const rechBild = (ctx, t, s0, bloecke = true, s = rech(s0)) => {
    const d = s.r(R('Done fast, this prevents')); const v = s.r(R('Then why not put')); const f = s.r(R("Because CO2 doesn't fade")); const G = (p, von) => T.G(p, 0, von - 0.05);
    const z50 = G('twenty fifty', d);
    A.rechnung(ctx, t, rechCam(t, s), {
      bloecke, redet: sanft(t, s.a + 0.5, s.a + 0.7) * (1 - sanft(t, d - 0.1, d + 0.2)), schmilz: sanft(t, d + 0.1, z50 + 0.6, (u) => 0.5 * u + 0.5 * s2(u)), jahr: sanft(t, d, d + 0.35) * (1 - sanft(t, f - 0.4, f - 0.1)),
      namen: [sanft(t, d - 0.1, d + 0.3), sanft(t, G('all the money', d) - 0.1, G('all the money', d) + 0.3)], doppelt: sanft(t, G('twice', d) - 0.1, G('twice', d) + 0.35) * (1 - sanft(t, v + 0.2, v + 0.5)),
      schaut: sanft(t, v, v + 0.5) * -0.8 + sanft(t, f, f + 0.6) * 1.6, du: lin(v - 0.1, v + 1.7, t), halt: sanft(t, f, f + 0.6), glas: sanft(t, f - 0.35, f + 0.45), jahre: 12 * lin(f + 0.3, f + 2.75, t), zaehlt: sanft(t, f + 0.2, f + 0.5),
    });
  };
  // ── 1.36 · Licht: der Abend über den Schloten · riesig: die Schichten · ohne Ton: in jeder liegt derselbe Rauch, oben kommt jedes Jahr eine dazu ──
  const schCam = (t, s) => ({ x: mix(-20, 20, lin(s.a, s.b, t)), y: mix(990, 0, sanft(t, s.a - 0.75, s.w('every year') + 0.55, (v) => 0.6 * v + 0.4 * s2(v))), z: 1 });
  const sch = (ctx, t, s) => { const [e, a, m] = [s.w('every year'), s.w('add'), s.w('more')]; A.schichten(ctx, t, schCam(t, s), { neu: q4(lin(e, e + 0.75, t)) + q4(lin(a - 0.4, a + 0.2, t)) + q4(lin(m - 0.2, m + 0.4, t)) }); const tief = sanft(schCam(t, s).y, 60, 420) * sanft(t, s.w('centuries') - 0.2, s.w('centuries') + 0.2); if (tief > 0) { ctx.save(); ctx.globalAlpha *= tief; ctx.drawImage(A.dunst(), 180, 20, 1560, 270); ctx.restore(); } A.schrift(ctx, 'STAYS FOR CENTURIES', 960, 190, { size: 124, align: 'center', a: sanft(t, s.w('centuries') - 0.12, s.w('centuries') + 0.3) }); };
  // ── 1.37, 1.38 · Licht: die Glut im Wagen · riesig: die Rampe · ohne Ton: jemand bremst, aber am Ende wird immer weiter gebaut ──
  const ram = spanne('Methane can slow the heat', 'CO2 decides where');
  const ramBild = (ctx, t, s0, s = ram(s0)) => {
    const n = s.r(R('CO2 decides where')); const v = t - (s.a - 0.5); const b = s.w('slow');
    const brems = sanft(t, b - 0.35, b + 0.5);
    const rollt = (x) => 640 * Math.min(x, 0.9) + (x > 0.9 ? 640 * (1 - Math.exp(-1.35 * (x - 0.9))) / 1.35 : 0);
    const wo = rollt(v); const ende = 2500 + 74 * 5 * lin(n + 0.2, s.w('ends') + 0.1, t);
    const vor = sanft(t, n - 0.5, n + 0.55); const weg = s2(lin(s.w('ends') - 0.1, s.b - 0.47, t));
    A.rampe(ctx, t, { ort: [mix(mix(1010, 540, vor), -330, weg), mix(mix(820, 450, vor), 280, weg)], weg: weg >= 1, bei: mix(wo, ende, vor), wagen: wo, ende, brems, da: sanft(t, n + 0.5, n + 1.35), wort: sanft(t, s.a - 0.1, s.a + 0.25), wort2: sanft(t, n - 0.1, n + 0.3), bretter: sanft(t, n, n + 0.4) });
  };

  return [
    { id: R('All three had been given'), draw: post, out: (next, s) => A.postwird((t) => bauCam(t, next.s)) },
    { id: R('"Your job: stop'), draw: auftragBild(false) },
    { id: R("You'd probably jump"), draw: auftragBild(false) },
    { id: R('Claude and Astra begin'), draw: auftragBild(false), out: (next, s) => A.dachfahrt((t) => bauCam(t, s), (t) => hausCam(t, next.s), (c, t) => auftragBild(true)(c, t, s), (c, t) => hausBild(true)(c, t, next.s)) },
    { id: R('They begin with you'), draw: hausBild(false), out: (next, s) => portal({ A: (t) => A.feld(hausCam(t, s), 1, A.NACHTTISCH), B: () => [960, 540, 1920, 1080], lead: 0.55, dur: 1.3, rad: 0.05 }) },
    { id: R('Your phone buzzes'), draw: tisch },
    { id: R('It tells you how high'), draw: tisch, out: (next, s) => A.punktfahrt((c, t, p) => tisch(c, t, s, p), (t) => halleCam(t, next.s), (t) => { const z = warnung(s); return lin(z.w('where to go') - 0.05, z.we('to go') + 0.1, t); }) },
    { id: R("Up on the hill, the school"), draw: halleBild },
    { id: R("It doesn't sound like genius"), draw: halleBild, out: (next, s) => lachenwisch({ von: (t) => { const [x, y] = A.becherOrt(912, 672, 1); const [px, py, z] = A.imBild(halleCam(t, s), 1, x, y - 8 - 54 * 0.64); return [px, py, 15.4 * z, 0.3]; }, lead: 0.45, dur: 1.15, kante: '#bfe8ff', seed: 9, unruhe: 0.12 }) },
    { id: R('But countries with good'), draw: fluss, out: A.stegwirdgleis() },
    { id: R('In twenty twenty-one'), draw: strasse(), out: (next, s) => A.schildfaellt((t) => glS(t, s), (t) => berCam(t, next.s), (c, t) => strasse({ tafelDa: false })(c, t, s), (c, t) => ber({ ohneHeft: true })(c, t, next.s)) },
    { id: R('Vivek Shandas'), draw: ber(), out: (next, s) => openInto(((t) => { const [x, y, z] = A.imBild(berCam(t, s), 1, A.FOTO[0], A.FOTO[1]); return [x, y, A.FOTO[2] * z]; })(s.b)) },
    { id: R('And by the river, a new wall'), screen: SCHIRM, draw: dammBild },
    { id: R('You could never build that'), draw: dammBild, out: A.rollwisch() },
    { id: R('Astra put it like this'), draw: teppichBild },
    { id: R('You cannot individually'), draw: teppichBild, out: A.hinab({ ding: (c, a, b, t, u) => A.goldrohr(c, a, b, t, u) }) },
    { id: R('So about a quarter'), draw: vier, out: A.erdwisch() },
    { id: R('Astra puts in more'), draw: kell, out: (next, s) => A.goldsonne({ von: (t) => { const [x, y, z] = A.imBild(kellCam(t, s), 1, A.KELLEN.x[2], A.KELLEN.y - 40); return [x, y, 120 * z]; }, nach: (t) => A.sonneKlein(sommCam(t, next.s), 0) }) },
    { id: R('But a warning only gets you'), draw: sommer },
    { id: R('The next one can still be'), draw: sommer, out: (next, s) => portal({ A: (t) => A.feld(sommCam(t, s), 1, A.FENSTERLOCH), B: () => [960, 540, 1920, 1084], lead: 0.45, dur: 1.15, rad: 0.01, weich: [0.04, 0.17] }) },
    { id: R('To slow that down, the machines'), draw: nacht },
    { id: R('Tonight, gas is escaping'), draw: nacht, out: (next, s) => A.deckenfall((c, t, hem, voll) => decke(c, t, next.s, dec(next.s), { hem, nurDecke: !voll })) },
    { id: R("It's methane, and it traps"), draw: (c, t, s) => decke(c, t, s) },
    { id: R('But it has one weakness'), draw: (c, t, s) => decke(c, t, s) },
    { id: R('After about twelve'), draw: (c, t, s) => decke(c, t, s), out: A.fadenwisch([1430, 960]) },
    { id: R('So you send out crews'), draw: trupps, out: (next, s) => A.rohrwisch() },
    { id: R('They find the holes'), draw: dicht, out: A.landet(schwenk({ dx: 1, lead: 0.4, dur: 1.0, saum: 420 })) },
    { id: R('They catch the gas'), draw: haldeBild },
    { id: R("You'd barely notice"), draw: haldeBild, out: (next, s) => A.filmwisch((t) => strCam(t, next.s), (t) => strLauf(t, next.s)) },
    { id: R('But the air would'), draw: strBild, out: (next, s) => A.eiswisch((t) => strCam(t, s), (t) => rechCam(t, next.s), (c, t) => rechBild(c, t, next.s, false)) },
    { id: R('Claude did the math'), draw: (c, t, s) => rechBild(c, t, s) },
    { id: R('Done fast, this prevents'), draw: (c, t, s) => rechBild(c, t, s) },
    { id: R('Then why not put'), draw: (c, t, s) => rechBild(c, t, s) },
    { id: R("Because CO2 doesn't fade"), draw: (c, t, s) => rechBild(c, t, s), out: A.hinab({ lead: 0.5, dur: 1.15 }) },
    { id: R('It stays for centuries'), draw: sch, out: A.kippwisch() },
    { id: R('Methane can slow the heat'), draw: (c, t, s) => ramBild(c, t, s) },
    { id: R('CO2 decides where'), draw: (c, t, s) => ramBild(c, t, s), out: nahtAB },
  ];
};
