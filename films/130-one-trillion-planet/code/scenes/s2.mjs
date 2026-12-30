// Film #130, Station C: Akt 2, „A plan can be simple and still be wrong.“ bis „Claude doubts that voters and governments …“
import {
  bk, clamp, glide, H, kf, lin, mix, osc, P, q4, ring, s2, spline, type, W, words, xo,
} from '../../../../bausatz/index.mjs';
import { ki, zeilen } from '../lib/zeichen.mjs';
import { kiSchild, MENGE, portal, SKEPSIS } from '../lib/s4b_teile.mjs';
import { drehwisch, lachenwisch, schwenk } from '../lib/s5b_teile.mjs';
import { flutwisch, tapetenwisch } from '../lib/s6_teile.mjs';
import { kachelklapp } from '../lib/s4a_teile.mjs';
import { vorn } from '../lib/s3_teile.mjs';
import * as C from '../lib/s2_teile.mjs';

const { ARM, armMix, feld, imBild, kiArme, sanft, schatten } = C;

export default (T) => {
  const R = zeilen(T);
  /** Mehrere Zeilen teilen ein Bild: a und b gelten dann für die ganze Spanne, w und we suchen ab ihrer ersten Zeile */
  const spanne = (von, bis) => (s) => { const a = s.r(R(von)); return { ...s, a, b: s.e(R(bis)), w: (p, n) => T.G(p, n ?? 0, a - 0.05), we: (p, n) => T.GE(p, n ?? 0, a - 0.05) }; };
  const ab = (s, zeile) => s.r(zeile === 'And Gemini' ? R(zeile, 1) : R(zeile));
  /** Ein kurzer Schlag auf jede der Zeiten: 0 → 1 → 0 */
  const schlag = (t, zeiten, holt = 0.2) => zeiten.reduce((m, z) => Math.max(m, t < z ? s2(lin(z - holt, z, t)) : 1 - s2(lin(z, z + 0.24, t))), 0);
  const nachher = (t, zeiten, f = 5, d = 5) => zeiten.reduce((m, z) => m + ring(t - z, f, d), 0);

  // ── 2.01, 2.02 · Licht: der goldene Tropfen rechts · riesig: die vier Karten des Plans · ohne Ton: ein schlichtes Haus, das Dach rutscht ab, drei KIs klopfen es mit Hämmerchen ab ──
  const haus = spanne('A plan can be simple', 'So I asked the machines');
  const hausCam = (t, s0, s = haus(s0)) => { const u = q4(lin(s.w('simple') + 0.1, s.w('wrong') + 0.9, t)); return { x: mix(0, -76, u) + 20 * sanft(t, s.w('wrong') + 0.8, s.b + 0.5), y: mix(0, 6, u), z: mix(1, 0.86, u) * mix(1, 1.05, sanft(t, s.w('wrong') + 0.9, s.b + 0.5)) }; };
  const kartenhaus = (ctx, t, s0, s = haus(s0)) => {
    const falsch = s.w('wrong');
    const [los, an] = [ab(s, 'So I asked the machines'), s.w('attack')];
    const klopft = { claude: [an - 0.32, an + 0.42], gemini: [an - 0.02, an + 0.62], astra: [an + 0.2, an + 0.82] };
    const dreht = sanft(t, s.b - 0.45, s.b);
    C.kartenhaus(ctx, t, hausCam(t, s), {
      dach: xo(lin(s.w('simple') - 0.05, s.w('simple') + 0.5, t)), rutscht: lin(falsch - 0.08, falsch + 0.75, t),
      nachglanz: t < s.a + 0.849 ? 0 : 1 - sanft(t, s.a + 0.85, s.a + 1.6),
      wackel: (i) => 0.05 * nachher(t, [falsch + 0.05], 2.2, 2.6) * (i % 2 ? 1 : -1) + 0.055 * (i === 0 ? nachher(t, klopft.claude) : i === 3 ? -nachher(t, klopft.astra) : 0.6 * nachher(t, klopft.gemini)),
      leute: (c, ebene) => {
        const o = { t, h: 450, l: 0.4, r: 1, name: sanft(t, an - 0.5, an - 0.1), schrift: 30 };
        if (ebene === 'hinten') {
          const y = mix(1330, 846, xo(lin(los + 0.15, los + 0.85, t)));
          if (y < 1300) kiSchild(c, 'gemini', 656, y - 90, 456, sanft(t, an - 0.5, an - 0.1), 30);
          if (y < 1300) C.klipp(c, [[-400, -600], [2500, -600], [2500, 806], [-400, 806]], (q) => ki(q, 'gemini', 656, y - 90, 450, { ...o, name: false, arms: 'hold', raise: 0.78, thing: C.hammer(schlag(t, klopft.gemini)), turn: mix(0.1, 0.9, dreht), tilt: 0.05 * nachher(t, klopft.gemini) }));
          return;
        }
        const wegC = 520 * (1 - s2(lin(los - 0.35, an - 0.35, t)));
        const wegA = 860 * (1 - s2(lin(los - 0.45, an - 0.1, t)));
        if (wegC < 515) { const x = 28 - wegC; schatten(c, x, 852, 450, -190, 70); ki(c, 'claude', x, 852, 450, { ...o, arms: 'hold', raise: 0.62, thing: C.hammer(schlag(t, klopft.claude)), turn: mix(0.7, 1, dreht), ph: wegC / 190, amp: s2(lin(0, 40, wegC)) }); }
        if (wegA < 855) { const x = 1300 + wegA; schatten(c, x, 860, 450, -190, 70); ki(c, 'astra', x, 860, 450, { ...o, r: 0.9, l: 0.9, flip: true, arms: 'hold', raise: 0.6, thing: C.hammer(schlag(t, klopft.astra)), turn: mix(0.8, -0.9, dreht), ph: wegA / 190, amp: s2(lin(0, 40, wegA)) }); }
      },
    });
  };

  // ── 2.03 · Licht: von links auf das Blech · riesig: der Topf, größer als das Bild · ohne Ton: Claude klopft, man sieht durch das Blech, wie wenig darin ist ──
  const klopfCam = (t, s) => ({ x: mix(40, -20, sanft(t, s.a - 0.5, s.b + 0.6)), y: 0, z: mix(1.0, 1.06, lin(s.a - 0.6, s.b + 0.5, t)) });
  const klopfen = (ctx, t, s) => {
    const k = s.w('starts');
    const schaut = sanft(t, k + 0.5, k + 0.95);
    C.topfwand(ctx, t, klopfCam(t, s), {
      klopf: t - k,
      leute: (c) => {
        const o = { t, l: 1, r: 0.45, name: true, schrift: 30 };
        [[430, 806], [716, 812], [1150, 808]].forEach(([x, y]) => schatten(c, x, y, 520, 300, 66));
        ki(c, 'gemini', 430, 806, 500, { ...o, arms: 'down', turn: mix(0.8, 0.25, schaut), tilt: 0.06 * schaut });
        kiArme(c, 'claude', 716, 812, 520, { ...o, rechts: armMix(ARM.schiebt, ARM.zeigt, 0.4 + 0.6 * schlag(t, [k, k + 0.34], 0.16)), turn: mix(1, -0.1, schaut), tilt: 0.1 * schaut });
        kiArme(c, 'astra', 1150, 808, 510, { ...o, links: armMix(ARM.schiebt, ARM.zuckt, schaut), rechts: armMix(ARM.haengt, ARM.zuckt, schaut), turn: mix(-0.9, -0.5, schaut), tilt: mix(-0.34, 0.08, schaut) }); // legt den Kopf ans Blech und horcht
      },
    });
  };

  // ── 2.04 · Licht: der Abend hinter den Bergen · riesig: der Topf, höher als Berge und Türme · ohne Ton: Schiff, Hochhaus, Schloss und Zug passen alle hinein ──
  const rieseCam = (t, s) => ({ x: mix(-20, 24, lin(s.a - 0.6, s.b + 0.6, t)), y: mix(16, -14, sanft(t, s.a - 0.5, s.b + 0.5)), z: mix(1.04, 1.0, sanft(t, s.a - 0.6, s.b + 0.5)) });
  const riese = (ctx, t, s) => {
    const l = s.a - 0.1;
    C.riesentopf(ctx, t, rieseCam(t, s), {
      fall: (i) => lin(l + 0.36 * i, l + 0.36 * i + 1.5, t),
      leute: (c) => [['gemini', 644], ['claude', 693], ['astra', 768]].forEach(([wer, x], i) => { schatten(c, x, 836, 90, -46, 12); ki(c, wer, x, 836, 88, { t: t + i, l: 0.6, r: 0.9, turn: 0.4, nod: 1 }); }),
    });
  };

  // ── 2.05, 2.06 · Licht: von oben links auf die Wand · riesig: die Rinne des Plans · ohne Ton: ein Topf füllt nur ein Drittel, zwei fehlen: ABOUT $3 TRILLION A YEAR ──
  const rinne = spanne("It doesn't even buy", 'The plan needs about');
  const rinneCam = (t, s0, s = rinne(s0)) => { const u = q4(lin(s.w('needs') - 0.55, s.w('three') + 0.35, t)); return { x: mix(-150, 0, u), y: mix(56, 0, u), z: mix(1.2, 1.0, u) * mix(1, 1.025, lin(s.w('three'), s.b + 0.6, t)) }; };
  const planrinne = (ctx, t, s0, s = rinne(s0)) => {
    const d = s.w('three');
    const kippt = xo(lin(s.a - 0.15, s.a + 0.75, t));
    C.planrinne(ctx, t, rinneCam(t, s), {
      kipp: kippt, fuell: s2(lin(s.a + 0.35, s.a + 2.0, t)), fehlt: [sanft(t, d - 0.42, d + 0.05), sanft(t, d - 0.2, d + 0.3)],
      schrift: (c) => { words(c, t, [{ w: 'ABOUT', t: s.w('about') }, { w: '$3 TRILLION', t: d - 0.08 }, { w: 'A YEAR', t: d + 0.18 }], 1250, 150, { size: 112, align: 'center', color: P.cream, dur: 0.35 }); },
      leute: (c, ebene) => {
        const o = { t, l: 1, r: 0.5 };
        if (ebene === 'hinten') { // Claude stemmt den Topf von unten hoch
          kiArme(c, 'claude', 292, 474, 236, { ...o, links: armMix(ARM.schiebt, ARM.hoch, kippt), rechts: armMix(ARM.schiebt, ARM.hoch, kippt), turn: mix(0.5, 0.85, kippt), nod: 0.3, tilt: 0.03 * Math.sin(t * 9) });
          return;
        }
        const zeig = sanft(t, d - 0.3, d + 0.15);
        kiArme(c, 'gemini', 1190, 474, 236, { ...o, links: armMix(ARM.haengt, ARM.zeigt, zeig), rechts: armMix(ARM.haengt, ARM.zeigt, sanft(t, d, d + 0.4)), turn: mix(-0.9, 0, zeig), nod: -0.5 * (1 - zeig) });
        kiArme(c, 'astra', 1776, 474, 232, { ...o, links: armMix(ARM.haengt, ARM.zuckt, zeig), rechts: armMix(ARM.haengt, ARM.zuckt, zeig), turn: mix(-0.9, 0.2, zeig), tilt: 0.12 * zeig });
      },
    });
  };

  // ── 2.07 · Licht: Mond auf Schnee, darin Kellerlichter · riesig: die Vorstadt bis zum Horizont · ohne Ton: oben schlafen alle Häuser, unten in jedem Keller geht ein Licht an ──
  const vorstadtCam = (t, s) => { const u = sanft(t, s.a - 0.5, s.b + 0.7); const v = q4(lin(s.w('yours') - 0.5, s.b + 0.7, t)); return { x: 26 * (1 - u), y: mix(-70, 26, u) + 60 * v, z: mix(1.02, 1.1, u) + 0.12 * v }; };
  const vorstadt = (ctx, t, s) => {
    const l = s.w('hiding') - 0.55;
    C.vorstadtbild(ctx, t, vorstadtCam(t, s), { an: (i, reihe, px) => (reihe === 0 && Math.abs(px - C.DEINFENSTER[0]) < 90 ? sanft(t, s.w('yours') - 0.12, s.w('yours') + 0.12) : sanft(t, l + 0.13 * reihe + 0.1 * ((i * 7) % 5), l + 0.2 + 0.13 * reihe + 0.1 * ((i * 7) % 5))) });
  };

  // ── 2.08 · Licht: erst die Ofenflamme, dann nur noch der Schnee am Fenster · ohne Ton: die Flamme geht aus, der Raum wird kalt, dein Atem ist zu sehen ──
  const kellerCam = (t, s) => { const u = sanft(t, s.a - 0.4, s.b + 0.5); return { x: mix(-34, 30, u), y: mix(-10, 8, u), z: mix(1.0, 1.07, u) }; };
  const keller = (ctx, t, s) => {
    const d = s.w('died');
    const klick = [s.w('furnace') + 0.1, d - 0.42, d - 0.1];
    C.kellerbild(ctx, t, kellerCam(t, s), { an: 1 - s2(lin(d - 0.02, d + 0.24, t)) - 0.3 * Math.max(0, schlag(t, klick.slice(0, 2), 0.1)) * (t < d - 0.05 ? 1 : 0), zuckt: 7 * nachher(t, klick, 13, 9), schaut: sanft(t, s.w('furnace') - 0.2, s.w('furnace') + 0.5) });
  };

  // ── 2.09 · Licht: die offene Tür oben · riesig: die Treppe · ohne Ton: ein Handwerker mit zwei Blättern wartet auf deine Wahl ──
  const treppeCam = (t, s) => { const u = sanft(t, s.a - 0.3, s.b + 0.6); return { x: 0, y: mix(70, -30, u), z: mix(1.0, 1.16, u) }; };
  const treppe = (ctx, t, s) => C.treppenbild(ctx, t, treppeCam(t, s), { kommt: xo(lin(s.a + 0.05, s.a + 0.9, t)), hebt: bk(lin(s.w('two') - 0.45, s.w('two') + 0.2, t)) });

  // ── 2.10, 2.11 · Licht: links die Flamme, rechts der Schnee · ohne Ton: einer brennt und hängt am Rohr, der andere dreht nur einen Fächer ──
  const zwei = spanne('One is a new furnace', 'The other is a heat pump');
  const zweiCam = (t, s0, s = zwei(s0)) => { const u = q4(lin(ab(s, 'The other is a heat pump') - 0.2, s.w('pump') + 0.1, t)); const e = q4(lin(s.w('nothing') + 0.1, s.b + 0.4, t)); return { x: mix(mix(-190, 190, u), 0, 0.7 * e), y: 12, z: mix(1.03 + 0.06 * lin(s.a - 0.5, s.a + 2.9, t), 1.0, e) }; };
  const angebote = (ctx, t, s0, s = zwei(s0)) => {
    const an = s.w('pump') - 0.4;
    const v = Math.max(0, t - an);
    C.angebotsbild(ctx, t, zweiCam(t, s), { glut: s2(lin(s.w('burns') - 0.25, s.w('burns') + 0.15, t)), gas: s2(lin(s.w('gas') - 0.3, s.w('gas') + 0.55, t)), dreh: 7.5 * (v - 0.6 * (1 - Math.exp(-v / 0.6))), kalt: sanft(t, an, an + 0.6) });
  };

  // ── 2.12, 2.13 · Licht: Schnee durchs Fenster · ohne Ton: du frierst in zwei Pullovern und liest nur die unterste Zeile, der kleine Globus an der Tür bleibt unbeachtet ──
  const stufe = spanne("You're not thinking about", "You're wearing two sweaters");
  const stufeCam = (t, s0, s = stufe(s0)) => { const m = ab(s, "You're wearing two sweaters"); const u = q4(lin(m - 0.25, m + 0.95, t)); const v = sanft(t, s.w('looking') - 0.3, s.b + 0.5); return { x: mix(150, -40, u), y: mix(0, -6, u) + 22 * v, z: mix(1.0 + 0.06 * lin(s.a - 0.5, m + 0.4, t), 1.2, u) + 0.07 * v }; };
  const stufenbild = (ctx, t, s0, s = stufe(s0)) => C.stufenbild(ctx, t, stufeCam(t, s), { zieht: sanft(t, s.w('two') - 0.1, s.w('sweaters') + 0.3), zeile: sanft(t, s.w('looking') + 0.05, s.w('price') + 0.1), blick: sanft(t, s.w('looking') - 0.1, s.w('looking') + 0.5) });

  // ── 2.14 · Licht: von rechts oben auf das Papier · riesig: zwei Preise als Treppenstufen · ohne Ton: der Finger nimmt die niedrigere ──
  const preisCam = (t, s) => ({ x: mix(-30, 24, sanft(t, s.a - 0.4, s.b + 0.4)), y: 0, z: mix(1.0, 1.05, lin(s.a - 0.5, s.b + 0.5, t)) });
  const preis = (ctx, t, s) => { const k = s.w('take'); C.preisbild(ctx, t, preisCam(t, s), { stufen: xo(lin(s.a - 0.05, s.w('better'), t)), da: xo(lin(s.w('deal') - 0.4, s.w('deal') + 0.35, t)), tippt: Math.max(schlag(t, [k], 0.22), sanft(t, k - 0.2, k)), glanz: sanft(t, k - 0.05, k + 0.25) }); };

  // ── 2.15 · Licht: der Schein aus dem Loch · ohne Ton: du liest und merkst nicht, dass deine Münze in den zweiten Topf fällt ──
  const muenzZeit = (s) => { const n = s.w('noticing'); return { los: n - 0.35, boden: n - 0.05, spalt: n + 0.85, unten: s.w('plan') - 0.02 }; };
  const muenzOrt = (t, s) => {
    const { los, boden, spalt, unten } = muenzZeit(s);
    const M = C.MUENZE;
    if (t < boden) { const u = lin(los, boden, t); return [mix(770, 800, u), mix(M.boden - 230, M.boden - 46, u * u), 0.4 * u, 1]; }
    if (t < spalt) { const u = lin(boden, spalt, t); const x = mix(800, M.spalt, 0.3 * u + 0.7 * u * u); return [x, M.boden - 46 - 26 * Math.abs(Math.sin(u * 9)) * Math.exp(-4 * u), 0.4 + (x - 800) / 46, 1]; }
    const u = lin(spalt, unten, t);
    return [M.spalt, mix(M.boden - 46, M.topf[1] - 40, u * u * 0.8 + u * 0.2), 8.9 + 3 * u, Math.abs(Math.cos(u * 9)) * 0.8 + 0.2];
  };
  const schnittCam = (t, s) => { const z = muenzZeit(s); return { x: mix(0, 230, sanft(t, z.boden, z.spalt)), y: 1120 * q4(lin(z.spalt - 0.15, z.unten + 0.25, t)), z: 1.02 }; };
  const schnitt = (ctx, t, s) => {
    const g = Math.max(0, t - s.a + 0.5) * 78;
    const z = muenzZeit(s);
    C.bodenschnitt(ctx, t, schnittCam(t, s), { muenze: muenzOrt(t, s), geht: g, ph: g / (0.6 * 560), amp: 1, topfglanz: sanft(t, z.unten - 0.1, z.unten + 0.3) });
  };

  // ── 2.16, 2.17 · WOW · Licht: tausend offene Keller über uns · riesig: der zweite Topf · ohne Ton: aus allen Kellern regnet Gold, der gestrichelte Topf wird fest, der dritte bleibt leer ──
  const zweiter = spanne('Enough nights like that', 'But the third one');
  const regenCam = (t, s0, s = zweiter(s0)) => { const u = sanft(t, s.a - 0.5, s.w('trillion')); const r = q4(lin(ab(s, 'But the third one') - 0.35, s.w('third') + 0.55, t)); return { x: mix(0, 900, r), y: mix(-60, 0, u), z: mix(1.12, 1.0, u) * mix(1, 0.94, r) }; };
  const regnet = (ctx, t, s0, s = zweiter(s0)) => {
    const d = ab(s, 'But the third one');
    C.goldregen(ctx, t, regenCam(t, s), { regen: lin(s.a - 0.5, s.w('enough', 1) + 0.6, t) * (1 - 0.75 * lin(d - 0.2, d + 1.4, t)), fuell: s2(lin(s.w('nights'), s.w('trillion') + 0.1, t)), schrift: lin(s.w('trillion') - 0.1, s.w('year') + 0.35, t), leer: sanft(t, d - 0.3, d + 0.7) });
  };

  // ── 2.18 · Licht: Dachlicht und eine Taschenlampe in Cyan · riesig: die Prärie · ohne Ton: Claude leuchtet eine einsame Zapfsäule an ──
  const tankCam = (t, s) => { const u = sanft(t, s.a - 0.5, s.b + 0.6); return { x: mix(-60, 60, u), y: mix(-10, 14, u), z: mix(1.0, 1.1, u) }; };
  const tanke = (ctx, t, s) => { const g = 420 * (1 - s2(lin(s.a - 0.7, s.w('looking') + 0.05, t))); C.tankstelle(ctx, t, tankCam(t, s), { geht: g, ph: g / (0.6 * 400), licht: s2(lin(s.w('looking') - 0.1, s.w('looking') + 0.35, t)) }); };

  // ── 2.19 · Licht: Abend über der Prärie · riesig: die Preistafel · ohne Ton: aus den Ämtern läuft Gold in die Tafel, die Preise für Öl, Gas und Kohle sinken ──
  const tafelCam = (t, s) => { const u = q4(lin(s.w('spend') - 0.7, s.w('trillion') + 0.5, t)); const v = q4(lin(s.w('making') - 0.2, s.w('oil') + 0.5, t)); return { x: mix(mix(0, -10, u), -150, v), y: mix(0, -44, v), z: mix(mix(1.05, 1.0, u), 1.1, v) * mix(1, 1.035, lin(s.w('oil'), s.b + 0.5, t)) * mix(1.0, 1.05, lin(s.a - 0.5, s.w('making'), t)) }; };
  const preistafel = (ctx, t, s) => {
    const w = [s.w('oil'), s.w('gas'), s.w('coal')];
    C.preistafel(ctx, t, tafelCam(t, s), { gold: lin(s.w('governments') - 0.2, s.w('spend') + 0.3, t), an: (i) => sanft(t, w[i] - 0.1, w[i] + 0.2), billig: (i) => sanft(t, w[i] + 0.05, w[i] + 0.9), share: [sanft(t, s.a + 0.2, s.a + 0.6), sanft(t, s.w('about') - 0.1, s.w('about') + 0.35), sanft(t, s.w('making') - 0.1, s.w('making') + 0.4)] });
  };

  // ── 2.20 · Licht: tief von rechts · ohne Ton: derselbe Schlauch füllt jetzt Briefkästen mit Scheinen, erst danach steigt der Preis an der Säule ──
  const strasseCam = (t, s) => { const f = s.w('families'); const u = q4(lin(f - 0.4, s.w('cash') + 0.3, t)); const v = q4(lin(s.w('before') - 0.1, s.w('filling') + 0.5, t)); return { x: mix(mix(-110, -20, u), 110, v), y: 24, z: mix(mix(1.12, 1.05, u), 1.03, v) }; };
  const strasse = (ctx, t, s) => {
    const f = s.w('families') - 0.35;
    C.geldstrasse(ctx, t, strasseCam(t, s), { gesteckt: s2(lin(s.a - 0.1, f + 0.7, t)), voll: (i) => lin(f + 0.26 * i, f + 0.26 * i + 1.3, t), greift: xo(lin(s.w('yours') - 0.6, s.w('yours') + 0.5, t)), teuer: s2(lin(s.w('gets') - 0.1, s.w('expensive') + 0.35, t)), rest: lin(s.w('expensive') - 0.2, s.b, t) });
  };

  // ── 2.21, 2.22 · Licht: das runde Stück Himmel über uns · riesig: der leere Topf, wir stehen auf seinem Grund · ohne Ton: es tropft nur wenig, dann gar nicht mehr, drei Köpfe schauen hinein ──
  const grund = spanne('Only a part would', 'And if that money');
  const grundCam = (t, s0, s = grund(s0)) => ({ x: 14 * Math.sin((t - s.a) * 0.7), y: mix(24, -16, sanft(t, s.a - 0.4, s.b + 0.5)), z: mix(1.16, 1.0, sanft(t, s.a - 0.4, s.b + 0.5)) });
  const topfgrund = (ctx, t, s0, s = grund(s0)) => { const n = s.w('never'); C.topfgrund(ctx, t, grundCam(t, s), { da: lin(s.a - 0.1, s.a + 0.9, t), tropft: 1 - lin(n - 0.5, n + 0.1, t), staub: sanft(t, n - 0.2, n + 0.5), zuckt: sanft(t, n - 0.1, n + 0.35) }); };

  // ── 2.23, 2.24 · Licht: Mond auf Messing · riesig: der Hahn, drei Maschinen sitzen auf dem Rohr · ohne Ton: das Rad dreht sich langsam, das Wasser frisst Reihe um Reihe ──
  const rad = spanne('The tap still closes', 'It just closes later');
  const radCam = (t, s0, s = rad(s0)) => { const m = ab(s, 'It just closes later'); const u = q4(lin(m - 0.1, m + 1.2, t)); return { x: mix(230, 0, u), y: mix(-70, 0, u), z: mix(1.36, 1.28, lin(s.a - 0.5, m, t)) ** (1 - u) }; };
  const muehle = (ctx, t, s0, s = rad(s0)) => {
    const v = Math.max(0, t - s.a + 0.4);
    C.mahlrad(ctx, t, radCam(t, s), { dreh: 0.55 * v, strahl: mix(1, 0.55, lin(s.a, s.b, t)), pegel: 968 - 150 * sanft(t, s.w('later') + 0.1, s.w('until') + 0.1) - 150 * sanft(t, s.w('water') - 0.1, s.w('rising') + 0.35), angst: sanft(t, s.w('water') - 0.2, s.w('rising')) });
  };

  // ── 2.25 · Licht: von oben auf den Schiefer · ohne Ton: du verteilst Kreide, eine leere Tafel wartet ──
  const ausCam = (t, s) => { const u = sanft(t, s.a - 0.4, s.b + 0.5); return { x: mix(-46, 40, u), y: 0, z: mix(1.0, 1.05, u) }; };
  const ausgabe = (ctx, t, s) => { const z = [s.w('asked'), s.w('all'), s.w('three') + 0.12]; C.kreideausgabe(ctx, t, ausCam(t, s), { hat: (i) => bk(lin(z[i] - 0.1, z[i] + 0.35, t)), reicht: sanft(t, s.a - 0.3, s.a + 0.25), kreisU: s2(lin(s.w('for') - 0.1, s.b - 0.02, t)) }); };

  // ── 2.26 · Licht: der glühende Ring · riesig: die Erde als Kochplatte · ohne Ton: noch steht der Knopf auf ON, du spürst die Hitze · Werbepause 2 danach ──
  const RING = [960, 470, 296, 330];
  const herdCam = (t, s) => { const u = sanft(t, s.a + 0.6, s.b + 0.05); return { x: 0, y: mix(0, -20, u), z: mix(1, 1.09, u) }; };
  const herd = (ctx, t, s) => C.herdbild(ctx, t, herdCam(t, s), { ring: RING, glut: 0.94 + 0.06 * Math.sin(t * 3.1), handU: s2(lin(s.w('would') - 0.1, s.w('earth') + 0.45, t)), fragt: nachher(t, [s.w('stop')], 1.4, 2) });

  // ── 2.27 bis 2.29 · Licht: erst Schiefer, dann Theaterlicht · riesig: die Jahreszahlen · ohne Ton: einer schreibt, der andere schreibt ab, beide verbeugen sich ──
  const antwort = spanne('Astra said twenty fifty', "It's a beautiful answer");
  const NULL = [C.TAFEL.x[0] + (0.84 + 0.33) * C.TAFEL.h, C.TAFEL.y - 0.5 * C.TAFEL.h]; // Mitte der ersten 0
  const nahCam = (() => { const z = 660 / C.TAFEL.h; return { z, x: NULL[0] - 960 - (RING[0] - 960) / z, y: NULL[1] - 540 - (RING[1] - 14 - 540) / z }; })();
  const wandCam = (t, s0, s = antwort(s0)) => { const g = ab(s, 'So did Gemini'); const u = q4(lin(s.a + 0.25, s.w('fifty') + 0.15, t)); const v = q4(lin(g - 0.35, g + 0.7, t)); const w = sanft(t, ab(s, "It's a beautiful answer") - 0.3, s.b + 0.4); return { x: mix(mix(nahCam.x, -200, u), 30, v), y: mix(mix(nahCam.y, -46, u), 0, v), z: Math.exp(mix(mix(Math.log(nahCam.z) + 0.05 * lin(T.MR(2), s.a + 0.6, t), Math.log(1.3), u), Math.log(mix(0.95, 0.99, w)), v)) }; };
  const zweimal = (ctx, t, s0, s = antwort(s0)) => {
    const g = ab(s, 'So did Gemini');
    const b = s.w('beautiful');
    C.jahreswand(ctx, t, wandCam(t, s), {
      schreibt: [mix(C.bisZiffer('2050', 2), 1, s2(lin(s.w('twenty') - 0.15, s.w('fifty') + 0.42, t))), s2(lin(g - 0.05, g + 1.15, t)), 0], da: [1, 1, 0],
      licht: sanft(t, b - 0.35, b), beugt: sanft(t, b + 0.05, b + 0.45) * (1 - 0.6 * sanft(t, b + 0.7, b + 1.1)),
      namen: sanft(t, g - 0.1, g + 0.5), mitte: sanft(t, b - 0.5, b), blick: [mix(0.4, 0.8, sanft(t, g, g + 0.4)) * (1 - sanft(t, b - 0.3, b)), mix(-0.9, 0.3, sanft(t, g + 0.1, g + 0.5)) * (1 - sanft(t, b - 0.3, b)), 0],
    });
  };

  // ── 2.30 · Licht: Mond, dann der erste eigene Morgen · ohne Ton: das Bettchen wird zum Zimmer, aus dem Bündel eine junge Frau, die Decke ist dieselbe ──
  const bettCam = (t, s) => { const u = sanft(t, s.a - 0.4, s.w('starting')); return { x: 0, y: mix(20, 0, u), z: mix(1.0, 1.1, u) }; };
  const zimmerCam = (t, s) => { const u = sanft(t, s.w('just'), s.b + 0.6); return { x: mix(-30, 40, u), y: 0, z: mix(1.0, 1.09, u) }; };
  const geburt = (ctx, t, s) => {
    const [los, an] = [s.w('would') + 0.02, s.w('starting') + 0.05];
    const wird = portal({ A: (z) => feld(bettCam(z, s), 1, C.BETT), B: () => [960, 540, W, H], rad: 0.2, weich: [0.1, 0.6], kante: '#eef3ff' });
    wird.fn(ctx, lin(los, an, t), (c) => C.saeugling(c, t, bettCam(t, s)), (c) => C.erstesZimmer(c, t, zimmerCam(t, s), { geht: xo(lin(los + 0.3, s.w('life') + 0.1, t)) }), t, s);
  };

  // ── 2.31, 2.32 · Licht: Schiefer · riesig: die leere Strecke von dreizehn Jahren · ohne Ton: Claude steht weit abseits mit einer ganz anderen Zahl ──
  const abseits = spanne('Claude was the odd one', 'Its date was more');
  const abseitsCam = (t, s0, s = abseits(s0)) => { const m = ab(s, 'Its date was more'); const u = q4(lin(m - 0.25, s.w('years') + 0.35, t)); return { x: mix(3150, 1838, u) + 40 * lin(s.a - 0.5, m, t), y: mix(30, -240, u), z: Math.exp(mix(Math.log(1.04), Math.log(0.495), u)) }; };
  const einzeln = (ctx, t, s0, s = abseits(s0)) => {
    const m = ab(s, 'Its date was more');
    C.jahreswand(ctx, t, abseitsCam(t, s), { schreibt: [1, 1, s2(lin(s.a - 0.1, m + 0.1, t))], felder: lin(m - 0.1, s.w('later') + 0.1, t), blick: [0.9, 0.9, mix(0.4, -0.7, sanft(t, m + 0.2, m + 0.8))], staunt: sanft(t, m + 0.4, m + 1), namen: 1 - sanft(t, m - 0.1, m + 0.35) });
  };

  // ── 2.33, 2.34 · Licht: der Scheinwerfer über der Matte · ohne Ton: drei Rivalen in drei Ecken, jeder unter seiner eigenen Zahl, dann springen sie auf und machen sich breit ──
  const ringSpanne = (s) => { const a = s.r(R('Remember, these are rivals')); return { ...s, a, b: s.e(R("You'd expect each of them")), w: (p, n) => T.G(p, n ?? 0, a - 0.05) }; };
  const ringCam = (t, s0, s = ringSpanne(s0)) => { const u = sanft(t, s.a - 0.4, s.b + 0.5); return { x: mix(-44, 44, u), y: mix(30, 66, u), z: mix(1.0, 1.07, u) }; };
  const ringbild = (ctx, t, s0, s = ringSpanne(s0)) => {
    const d = s.w('defend');
    const r = s.w('rivals');
    const misst = (i) => [mix(-0.8, 0.8, sanft(t, r + 0.35, r + 0.8)), mix(0.9, 0.3, sanft(t, r + 0.2, r + 0.6)), mix(-0.9, -0.3, sanft(t, r + 0.1, r + 0.5))][i];
    C.ringbild(ctx, t, ringCam(t, s), { steht: bk(lin(d - 0.3, d + 0.2, t)), blick: (i) => misst(i) * (1 - 0.8 * sanft(t, d - 0.2, d + 0.2)) });
  };

  // ── 2.35 bis 2.40 · Licht: ein Scheinwerfer, der mitwandert · riesig: die Murmelbahn, hoch wie ein Haus · ohne Ton: jede KI stellt ihre eigene Weiche um und schickt ihre Murmel zur Zahl der anderen ──
  const B = C.BAHN;
  const wette = spanne('So I asked them to bet', '"I\'d bet on Claude\'s early');
  const wegpunkte = (p) => { const l = [0]; for (let i = 1; i < p.length; i++) l.push(l[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return { p, l }; };
  const aufWeg = ({ p, l }, v) => { const z = l.at(-1) * clamp(v); let k = 0; while (k < p.length - 2 && l[k + 1] < z) k++; const u = clamp((z - l[k]) / (l[k + 1] - l[k] || 1)); return [mix(p[k][0], p[k + 1][0], u), mix(p[k][1], p[k + 1][1], u), z / 46]; };
  const W1 = wegpunkte(spline([[985, 418], [780, 540], [330, 620], [250, 750], [260, 950], [330, 1036], [430, 1036]], 60));
  const W1b = wegpunkte(spline([[1085, 424], [1150, 640], [1000, 750], [620, 840], [200, 1200], [150, 1520], [230, 1640], [430, 1646]], 60));
  const brett = ({ von, bis }, v) => { const w = Math.atan2(bis[1] - von[1], bis[0] - von[0]); return [mix(von[0] - 10, bis[0], v) + 60 * Math.sin(w), mix(von[1], bis[1], v) - 60 * Math.cos(w), (v * 1125) / 46]; };
  const FALLA = wegpunkte(spline([[1580, 1204], [1700, 1300], [1730, 1600], [1722, 2100], [1650, 2330], [1500, 2424]], 60));
  const FALLB = wegpunkte(spline([[1580, 1812], [1660, 1960], [1650, 2220], [1600, 2424]], 40));
  const wettZeit = (s) => {
    const [zeigt, astra, sagtA, fragt, sagtB] = ['Whose date would you', "Astra didn't protect", '"I\'d bet on Claude\'s 2063', 'And Gemini', '"I\'d bet on Claude\'s early'].map((z) => ab(s, z));
    return { zeigt, astra, sagtA, fragt, sagtB };
  };
  const wettCam = (t, s0, s = wette(s0)) => {
    const z = wettZeit(s);
    const [x, y, l] = glide(t, [
      [s.a + 0.6, [930, 396, Math.log(1.16)]], [z.zeigt - 0.12, [940, 416, Math.log(1.12)]], [z.zeigt + 0.95, [1010, 2330, Math.log(1.0)]], [z.astra - 0.35, [1010, 2320, Math.log(1.03)]],
      [z.astra + 0.75, [560, 1080, Math.log(1.32)]], [z.sagtA + 0.1, [680, 1100, Math.log(1.24)]], [z.sagtA + 1.1, [1000, 1130, Math.log(1.06)]], [z.fragt - 0.25, [1040, 1150, Math.log(1.06)]],
      [z.fragt + 0.65, [560, 1690, Math.log(1.3)]], [z.sagtB + 0.15, [600, 1700, Math.log(1.26)]], [z.sagtB + 1.0, [1000, 1740, Math.log(1.06)]], [z.sagtB + 1.95, [1020, 1760, Math.log(1.06)]], [s.b + 0.15, [1400, 2310, Math.log(1.22)]],
    ]);
    return { x: x - 960, y: y - 540, z: Math.exp(l) };
  };
  const bahn = (ctx, t, s0, s = wette(s0)) => {
    const z = wettZeit(s);
    const flipA = s.w('protect');
    const flipB = z.sagtB + 0.02;
    const rollA = [s.w('put'), z.sagtA - 0.1, z.sagtA + 2.9, z.sagtA + 4.1];
    const rollB = [z.sagtA + 2.6, z.fragt + 0.3, z.sagtB + 0.12, z.sagtB + 2.15, s.b + 0.05];
    const ort = (wer) => {
      if (wer === 'astra') {
        if (t < rollA[1]) return aufWeg(W1, s2(lin(rollA[0], rollA[1], t)));
        if (t < rollA[2]) return brett(B.a, lin(rollA[1], rollA[2], t) ** 1.15);
        return aufWeg(FALLA, lin(rollA[2], rollA[3], t) ** 1.4);
      }
      if (t < rollB[1]) return aufWeg(W1b, s2(lin(rollB[0], rollB[1], t)));
      if (t < rollB[3]) return brett(B.b, lin(rollB[2], rollB[3], t) ** 1.15);
      return aufWeg(FALLB, lin(rollB[3], rollB[4], t) ** 1.3);
    };
    const m = (wer, [x, y, w], drin, vorn = 1) => ({ wer, x, y, w, vorn, rohr: vorn < 1, ...(drin ? { in: 2 } : {}) });
    const claudeRollt = lin(z.astra, z.astra + 1.6, t);
    const murmeln = [m('claude', claudeRollt <= 0 ? [...B.start[2], 0] : claudeRollt < 1 ? [1185 + 500 * claudeRollt, 430 + 2000 * claudeRollt ** 2, 9 * claudeRollt] : [1640, 2412, 0.2], claudeRollt >= 1), m('astra', ort('astra'), t > rollA[2] + 1.05, lin(rollA[1] - 0.12, rollA[1] + 0.12, t)), m('gemini', ort('gemini'), t > rollB[4] - 0.12, lin(rollB[1] - 0.3, rollB[1] - 0.06, t))];
    const legt = sanft(t, s.a + 0.1, s.w('bet') + 0.1);
    const red = (von, bis) => sanft(t, von - 0.1, von + 0.15) * (1 - sanft(t, bis - 0.2, bis + 0.1));
    const redA = red(z.sagtA, z.sagtA + 3.4);
    const redB = red(z.sagtB, z.sagtB + 2.7);
    const zoegert = sanft(t, z.fragt, z.fragt + 0.4) * (1 - sanft(t, flipB - 0.25, flipB));
    const hebel = (u) => armMix([[212, -700], [330, -700], 0], [[232, -640], [380, -560], 0.5], u);
    C.murmelbahn(ctx, t, wettCam(t, s), {
      licht: glide(t, [[z.zeigt - 0.1, [1000, 420]], [z.zeigt + 0.9, [960, 2380]], [z.astra - 0.3, [960, 2380]], [z.astra + 0.7, [420, 1050]], [z.sagtA + 0.3, [420, 1050]], [z.sagtA + 3, [1500, 1200]], [z.fragt - 0.2, [1500, 1200]], [z.fragt + 0.5, [420, 1640]], [z.sagtB + 0.4, [420, 1640]], [z.sagtB + 2.2, [1500, 1840]], [s.b, [1560, 2400]]]),
      legt, mulden: (i) => { const w = [s.w('whose') + 0.55, s.w('put'), s.w('money')][i]; return sanft(t, w - 0.05, w + 0.25) * (i < 2 ? 1 - 0.8 * sanft(t, z.fragt, z.fragt + 1) : 1); },
      weicheA: bk(lin(flipA - 0.12, flipA + 0.22, t)), weicheB: bk(lin(flipB - 0.12, flipB + 0.2, t)), murmeln,
      zitatA: [{ w: '\u201cI\u2019d bet', t: z.sagtA - 0.05 }, { w: 'on Claude\u2019s', t: T.G("on Claude's", 0, z.sagtA) }, { w: '2063', t: T.G('2063', 0, z.sagtA) }, { w: 'over our', t: T.G('over', 0, z.sagtA) }, { w: '2050.\u201d', t: T.G('2050', 0, z.sagtA) }],
      zitatB: [{ w: '\u201cI\u2019d bet', t: z.sagtB - 0.05 }, { w: 'on Claude\u2019s', t: T.G("on Claude's", 0, z.sagtB) }, { w: 'early', t: T.G('early', 0, z.sagtB) }, { w: '2060s.\u201d', t: T.G('2060s', 0, z.sagtB) }],
      nameA: sanft(t, z.sagtA - 0.3, z.sagtA), nameB: sanft(t, z.sagtB - 0.3, z.sagtB),
      astra: { talk: redA, turn: mix(0.7, 0.35, redA), rechts: hebel(sanft(t, flipA - 0.12, flipA + 0.22)), links: armMix(ARM.haengt, ARM.huefte, sanft(t, flipA + 0.3, flipA + 0.8)), tilt: 0.05 * redA },
      gemini: { talk: redB, turn: mix(-0.2, 0.55, sanft(t, flipB - 0.3, flipB)), rechts: armMix(ARM.haengt, hebel(sanft(t, flipB - 0.12, flipB + 0.2)), sanft(t, flipB - 0.5, flipB - 0.2)), links: armMix(ARM.haengt, ARM.kratzt, zoegert), tilt: 0.14 * zoegert },
      claude: { turn: -0.7, nod: 0.2, links: armMix(ARM.haengt, ARM.zuckt, sanft(t, z.sagtB + 1.6, z.sagtB + 2.2)), rechts: armMix(ARM.haengt, ARM.zuckt, sanft(t, z.sagtB + 1.6, z.sagtB + 2.2)), tilt: 0.08 * Math.sin(t * 2) },
    });
  };

  // ── 2.41 · Licht: warm auf der einen vollen Mulde · von oben · ohne Ton: drei Murmeln in einer Mulde, zwei Mulden leer, darüber die Schatten der drei ──
  const obenCam = (t, s) => { const u = sanft(t, s.a - 0.4, s.b + 0.5); return { x: mix(80, -20, u), y: 0, z: mix(1.1, 1.0, u) }; };
  const oben = (ctx, t, s) => C.muldenOben(ctx, t, obenCam(t, s), { rollt: lin(s.a - 0.1, s.a + 0.95, t) });

  // ── 2.42 · Licht: von oben · riesig: der Turm aus fremden Geldbeuteln · ohne Ton: die Beutel werden schlaff, die beiden 2050 sinken mit ihnen ──
  const turmCam = (t, s) => { const u = sanft(t, s.a - 0.4, s.b + 0.4); return { x: mix(-64, 64, u), y: mix(-10, -34, u), z: mix(1.0, 1.1, u) }; };
  const turm = (ctx, t, s) => {
    const o = s.w('other');
    C.beutelturm(ctx, t, turmCam(t, s), {
      sack: s2(lin(s.w('early') - 0.1, s.w('showing') + 0.5, t)), dreht: sanft(t, s.w('counted') - 0.2, s.w('counted') + 0.4),
      worte: (c) => words(c, t, [{ w: "OTHER PEOPLE\u2019S", t: o - 0.05 }, { w: 'MONEY', t: s.w('money') - 0.05 }], 900, 176, { size: 132, align: 'center', color: P.g1, dur: 0.35 }),
    });
  };

  // ── 2.43, 2.44 · WOW · Licht: dreizehn Sonnen · riesig: der Himmel · ohne Ton: zwischen den Schildern 2050 und 2063 geht Sonne um Sonne auf, fast jede größer, das Feld verdorrt ──
  const sommer = spanne('So picture what lies', 'More than ten summers');
  const sommerCam = (t, s0, s = sommer(s0)) => { const m = ab(s, 'More than ten summers'); const u = q4(lin(m - 0.55, m + 0.7, t)); const v = sanft(t, m, s.b + 0.5); return { x: mix(-130, 0, u) + 30 * v, y: mix(46, 0, u) - 14 * v, z: mix(1.21 + 0.04 * lin(s.a - 0.5, m, t), 1.0, u) + 0.085 * v }; };
  const sommer13 = (ctx, t, s0, s = sommer(s0)) => {
    const m = ab(s, 'More than ten summers');
    const n = (i) => m - 0.25 + i * 0.24;
    C.sonnenweg(ctx, t, sommerCam(t, s), {
      auf: (i) => xo(lin(n(i), n(i) + 0.75, t)), hitze: sanft(t, m + 0.4, s.b - 0.3), geht: 0.62 * Math.max(0, t - s.a + 0.5), ziel: sanft(t, s.w('dates') - 0.25, s.w('dates') + 0.15) * (1 - 0.6 * sanft(t, m, m + 1)),
      worte: (c) => words(c, t, [{ w: 'MORE THAN', t: m - 0.05 }, { w: '10 SUMMERS', t: s.w('ten') - 0.05 }], 800, 190, { size: 128, align: 'center', color: '#fffaf0', dur: 0.35 }),
    });
  };

  // ── 2.45 · Licht: die Lampe der Lok · ohne Ton: der Zug kommt, aber spät, drei Wartende auf einem Koffer ──
  const zugCam = (t, s) => { const u = sanft(t, s.a - 0.4, s.b + 0.5); return { x: mix(-20, 60, u), y: 0, z: mix(1.0, 1.08, u) }; };
  const zug = (ctx, t, s) => C.zugbild(ctx, t, zugCam(t, s), { kommt: s2(lin(s.a, s.b + 0.6, t)), spaet: sanft(t, s.w('late') - 0.15, s.w('late') + 0.15) });
  const lokLampe = (t, s) => { const k = s2(lin(s.a, s.b + 0.6, t)); const g = mix(0.52, 0.8, k); const [x, y, z] = imBild(zugCam(t, s), 1, 820, mix(712, 792, k) - 596 * g); return [x, y, 62 * g * z]; };

  // ── 2.46 · Licht: der eine goldene Tropfen · ohne Ton: zehn Hähne, nur einer hat noch einen Tropfen ──
  const zehn = (ctx, t, s) => {
    const o = s.w('one');
    const z = 1 + 0.1 * lin(s.a - 0.5, s.b + 0.5, t);
    ctx.save(); ctx.translate(960, 540); ctx.scale(z, z); ctx.translate(-960, -540);
    C.zehnHaehne(ctx, { t, glut: 1, zittern: 1 });
    C.halo(ctx, 620, 300, 900, '#5a74d8', 0.42);
    words(ctx, t, [{ w: '1', t: o - 0.05 }, { w: 'IN 10', t: s.w('ten') - 0.1 }], 640, 330, { size: 260, align: 'center', color: P.cream, dur: 0.35 });
    ctx.restore();
  };

  // ── 2.47, 2.49, 2.50 · Licht: aus den Fächern · ohne Ton: das Werkzeug ist da, im Deckel spiegeln wir uns ──
  const kastenCam = (t, s) => ({ x: 0, y: mix(20, 0, sanft(t, s.a - 0.4, s.b + 0.4)), z: mix(1.0, 1.05, lin(s.a - 0.5, s.b + 0.5, t)) });
  const kasten1 = (ctx, t, s) => C.werkzeugkasten(ctx, t, kastenCam(t, s), { hell: (i) => (i === 2 ? 0 : 0.35 * sanft(t, s.a + 0.2 * i, s.a + 0.2 * i + 0.4)) });
  const kastenAlles = spanne('But almost everything else', "Mostly, it's us");
  const kasten2Cam = (t, s0, s = kastenAlles(s0)) => { const m = ab(s, "Mostly, it's us"); const u = q4(lin(m - 0.4, m + 0.6, t)); return { x: 0, y: mix(mix(30, 0, sanft(t, s.a - 0.4, s.a + 2)), -262, u), z: mix(1.0 + 0.09 * lin(s.a - 0.5, m, t), 1.62, u) + 0.09 * lin(m, s.b + 0.5, t) }; };
  const kasten2 = (ctx, t, s0, s = kastenAlles(s0)) => { const z = [s.w('almost'), s.w('everything') + 0.25, 0, s.w('plan') - 0.1, s.w('already')]; C.werkzeugkasten(ctx, t, kasten2Cam(t, s), { hell: (i) => (i === 2 ? 0 : sanft(t, z[i] - 0.1, z[i] + 0.35)), spiegel: sanft(t, s.w('mostly') - 0.45, s.w('mostly') + 0.15) }); };

  // ── 2.48 · Licht: von links, am Boden ein Punkt Cyan · riesig: der Rauch · winzig: die Maschine · ohne Ton: Claude hockt besorgt vor etwas viel zu Kleinem ──
  const rauchCam = (t, s) => { const u = sanft(t, s.a - 0.4, s.w('tiny')); const v = sanft(t, s.w('worry') - 0.6, s.b + 0.5); return { x: mix(mix(-250, 30, u), -120, v), y: mix(mix(150, 0, u), 60, v), z: mix(mix(1.5, 1.0, u), 1.12, v) }; };
  const rauch = (ctx, t, s) => C.rauchbild(ctx, t, rauchCam(t, s), { sorgt: sanft(t, s.w('worry') - 0.3, s.w('worry') + 0.3) });

  // ── 2.51 · Licht: die Sonne läuft durch die Jahre · riesig: das Rad · ohne Ton: viele ziehen, das Rad rührt sich nicht, einer nach dem anderen lässt los, eine verschränkt die Arme ──
  const seilCam = (t, s) => { const u = sanft(t, s.a - 0.4, s.b - 0.75); return { x: mix(-40, 0, u), y: mix(10, 0, u), z: mix(1.06, 1.0, u) }; };
  const seil = (ctx, t, s) => {
    const z = [null, null, null, null, s.w('governments') + 0.15, s.w('voters') + 0.35, s.w('governments') - 0.25, s.w('voters') - 0.1];
    const kommt = 0.5 * lin(s.w('years') + 0.1, s.b - 1.5, t) + 0.5 * s2(lin(s.w('years') + 0.1, s.b - 1.5, t));
    C.seilbild(ctx, t, seilCam(t, s), {
      los: (i) => (z[i] === null ? 0 : lin(z[i], z[i] + 2.1, t)), jahr: 0.25 + 0.16 * Math.max(0, t - s.a) + 0.2 * Math.max(0, Math.min(t, s.b - 0.3) - s.w('through')) * lin(s.w('through'), s.w('through') + 0.6, t), zweifel: sanft(t, s.w('doubts') - 0.3, s.w('doubts') + 0.3),
      skepsis: t > s.w('years') ? { weg: 620 * (1 - kommt), dreht: lin(s.b - 1.5, s.b - 1.22, t), zu: sanft(t, s.b - 1.22, s.b - 0.74), vorn } : null,
    });
  };

  // ── Januarabend: wo das Licht des Bildes sitzt [x, y, rx, ry] und wie viel am Rand bleibt ──
  const dunkel = (draw, wo, d, m = 1) => (ctx, t, s) => { draw(ctx, t, s); C.abend(ctx, typeof wo === 'function' ? wo(t, s) : wo, d, typeof m === 'function' ? m(t, s) : m); };
  const L = {
    klopfen: dunkel(klopfen, [860, 560, 1250, 800], 0.8),
    riese: dunkel(riese, [1080, 420, 1150, 700], 0.5, 0.85),
    vorstadt: dunkel(vorstadt, [900, 760, 1000, 560], 0.4),
    keller: dunkel(keller, [960, 520, 1200, 760], 0.75, 0.95),
    treppe: dunkel(treppe, [960, 470, 1100, 760], 0.5, 0.92),
    angebote: dunkel(angebote, [960, 560, 1150, 700], 0.32, 0.8),
    stufenbild: dunkel(stufenbild, [900, 520, 1150, 760], 0.48, 0.82),
    preis: dunkel(preis, [1180, 560, 1250, 700], 0.42, 0.8),
    schnitt: dunkel(schnitt, [960, 540, 1250, 780], 0.7, 0.92),
    regnet: dunkel(regnet, [960, 620, 1200, 760], 0.55, 0.88),
    tanke: dunkel(tanke, [1100, 560, 1050, 640], 0.45, 0.9),
    preistafel: dunkel(preistafel, [660, 480, 1300, 760], 0.8),
    strasse: dunkel(strasse, [960, 560, 1250, 720], 0.65, 0.93),
    topfgrund: dunkel(topfgrund, [960, 480, 1000, 720], 0.4, 0.85),
    muehle: dunkel(muehle, [1000, 540, 1100, 700], 0.4, 0.77),
    ausgabe: dunkel(ausgabe, [960, 480, 1200, 720], 0.55, 0.9),
    herd: dunkel(herd, [960, 480, 1150, 700], 0.5, 0.9),
    zweimal: dunkel(zweimal, [960, 500, 1200, 680], 0.45, 0.82),
    geburt: dunkel(geburt, [960, 540, 1100, 680], 0.32, 0.79),
    einzeln: dunkel(einzeln, [960, 500, 1300, 760], 0.85, 0.93),
    ringbild: dunkel(ringbild, [960, 520, 1200, 760], 0.55, 0.85),
    bahn: dunkel(bahn, [960, 540, 1250, 760], 0.5, 0.84),
    oben: dunkel(oben, [1200, 440, 1300, 780], 0.5, 0.86),
    turm: dunkel(turm, [960, 480, 1200, 760], 0.72, 0.93),
    sommer13: dunkel(sommer13, [1020, 380, 1250, 760], 0.36, 0.76),
    zug: dunkel(zug, [1120, 430, 1250, 720], 0.36, 0.78),
    kasten1: dunkel(kasten1, [960, 600, 1300, 760], 0.82),
    rauch: dunkel(rauch, [960, 560, 1200, 700], 0.48, 0.85),
    kasten2: dunkel(kasten2, [960, 560, 1200, 700], 0.55, 0.86),
    seil: dunkel(seil, (t, s) => { const u = sanft(t, s.b - 3.2, s.b - 0.9); return [mix(980, 1500, u), mix(560, 610, u), 1300, 800]; }, 0.45, (t, s) => mix(0.86, 1, sanft(t, s.b - 3.2, s.b - 0.9))),
  };

  return [
    { id: R('A plan can be simple'), draw: kartenhaus },
    { id: R('So I asked the machines'), draw: kartenhaus, out: (next, s) => lachenwisch({ von: (t) => { const [x, y, z] = imBild(hausCam(t, s), 1, 1390, 564); return [x, y, 24 * z, 1]; }, lead: 0.5, dur: 0.95, unruhe: 0.1, kante: '#fff0c0', tint: P.g3 }) },
    { id: R('And the trouble starts'), draw: L.klopfen, out: C.dingfall({ lead: 0.42, dur: 0.9 }) },
    { id: R('It sounds like enough'), draw: L.riese, out: C.goldsaum({ lead: 0.38, dur: 0.95 }) },
    { id: R("It doesn't even buy"), draw: planrinne },
    { id: R('The plan needs about'), draw: planrinne, out: schwenk({ dy: 1, lead: 0.45, dur: 1.15, wand: ['#3f3a7c', '#cfc4ea', '#15163f'], breit: 120 }) },
    { id: R('The second trillion is hiding'), draw: L.vorstadt, out: (next, s) => portal({ A: (t) => feld(vorstadtCam(t, s), 1, C.DEINFENSTER), B: () => [960, 540, W, H], lead: 0.45, dur: 1.15, rad: 0.05, kante: P.amber }) },
    { id: R("It's January"), draw: L.keller, out: drehwisch({ um: [-80, 540], von: -1.62, bis: 1.62, lead: 0.4, dur: 1.05, balken: C.tuerblatt }) },
    { id: R('A repairman stands'), draw: L.treppe, out: C.blattwuchs({ von: (t, s) => C.BLATTL(treppeCam(t, s)), lead: 0.45, dur: 1.05 }) },
    { id: R('One is a new furnace'), draw: L.angebote },
    { id: R('The other is a heat pump'), draw: L.angebote, out: C.blattfall({ lead: 0.45, dur: 0.95 }) },
    { id: R("You're not thinking about"), draw: L.stufenbild },
    { id: R("You're wearing two sweaters"), draw: L.stufenbild, out: (next, s) => portal({ A: (t) => { const c = stufeCam(t, stufe(s)); return feld(c, 1, [890, 676, 530, 318]); }, B: () => [960, 540, W, H], lead: 0.42, dur: 1.0, rad: 0.02, weich: [0.02, 0.2] }) },
    { id: R('If the clean one'), draw: L.preis, out: C.muenzwisch({ lead: 0.45, dur: 1.05 }) },
    { id: R('And without noticing'), draw: L.schnitt, out: C.topfsog({ lead: 0.42, dur: 1.1 }) },
    { id: R('Enough nights like that'), draw: L.regnet },
    { id: R('But the third one'), draw: L.regnet, out: schwenk({ dx: 1, lead: 0.5, dur: 1.2, saum: 700 }) },
    { id: R('And Claude would start looking'), draw: L.tanke, out: drehwisch({ um: [1500, -500], von: 2.98, bis: 0.62, lead: 0.45, dur: 1.1, balken: C.schlauchbalken }) },
    { id: R('In twenty twenty-six, governments'), draw: L.preistafel, out: C.goldlauf({ lead: 0.45, dur: 1.1 }) },
    { id: R('Claude would give most'), draw: L.strasse, out: C.topfsturz({ lead: 0.45, dur: 1.1 }) },
    { id: R('Only a part would'), draw: L.topfgrund },
    { id: R('And if that money'), draw: L.topfgrund, out: C.tropfenwisch({ von: (t, s) => imBild(grundCam(t, grund(s)), 1, 1180, 292), lead: 0.42, dur: 1.1 }) },
    { id: R('The tap still closes'), draw: L.muehle },
    { id: R('It just closes later'), draw: L.muehle, out: flutwisch(0.45, 1.15) },
    { id: R('So I asked all three'), draw: L.ausgabe, out: C.kreisglut({ von: (t, s) => { const [x, y, z] = imBild(ausCam(t, s), 1, C.KREISORT[0], C.KREISORT[1]); return [x, y, C.KREISORT[2] * z, C.KREISORT[3] * z]; }, bis: () => RING, lead: 0.4, dur: 1.05 }) },
    { id: R('When would the Earth'), draw: L.herd },
    { id: R('Astra said twenty fifty'), pre: T.G('Astra said twenty fifty') - T.MR(2), draw: L.zweimal },
    { id: R('So did Gemini'), draw: L.zweimal },
    { id: R("It's a beautiful answer"), draw: L.zweimal, out: (next, s) => lachenwisch({ von: (t) => { const [x, y, z] = imBild(wandCam(t, s), 1, C.TAFEL.x[1] + C.zahlbreite('2050', C.TAFEL.h) / 2, 834); return [x, y, 440 * z, 0.1]; }, lead: 0.42, dur: 1.05, kante: '#fff0c0', tint: '#ffe0a0', seed: 9 }) },
    { id: R('A baby born tonight'), draw: L.geburt, out: kachelklapp({ lead: 0.45, dur: 1.15 }) },
    { id: R('Claude was the odd one'), draw: L.einzeln },
    { id: R('Its date was more'), draw: L.einzeln, out: C.seilwisch({ lead: 0.4, dur: 0.95 }) },
    { id: R('Remember, these are rivals'), draw: L.ringbild },
    { id: R("You'd expect each of them"), draw: L.ringbild, out: schwenk({ dy: -1, lead: 0.5, dur: 1.15, saum: 420 }) },
    { id: R('So I asked them to bet'), draw: L.bahn },
    { id: R('Whose date would you'), draw: L.bahn },
    { id: R("Astra didn't protect"), draw: L.bahn },
    { id: R('"I\'d bet on Claude\'s 2063'), draw: L.bahn },
    { id: R('And Gemini', 1), draw: L.bahn },
    { id: R('"I\'d bet on Claude\'s early'), draw: L.bahn, out: (next, s) => portal({ A: (t) => feld(wettCam(t, s), 1, [B.mulde[2][0], B.mulde[2][1] - 8, 300, 60]), B: (t) => { const c = obenCam(t, next.s); const [x, y, r] = C.VONOBEN.mulden[2]; return feld(c, 1, [x, y, 2 * r, 2 * r]); }, lead: 0.4, dur: 1.1, rad: 1, weich: [0.04, 0.3], kante: P.g1 }) },
    { id: R('Two of the three machines'), draw: L.oben, out: schwenk({ dy: 1, lead: 0.5, dur: 1.15, saum: 600 }) },
    { id: R("The reason was other people's"), draw: L.turm, out: C.sacken({ lead: 0.45, dur: 1.1 }) },
    { id: R('So picture what lies'), draw: L.sommer13 },
    { id: R('More than ten summers'), draw: L.sommer13, out: (next, s) => C.scheinwird({ von: (t) => { const [x, y, r] = C.SONNEN[12]; const [a, b, z] = imBild(sommerCam(t, s), 0.3, x, y); return [a, b, r * z]; }, bis: (t) => lokLampe(t, next.s), lead: 0.45, dur: 1.1 }) },
    { id: R('But that only explains'), draw: L.zug, out: C.zugwisch({ lead: 0.5, dur: 1.0 }) },
    { id: R('Late is not the same'), draw: zehn, out: C.deckelwisch({ lead: 0.45, dur: 1.05 }) },
    { id: R("It's only partly the tools"), draw: L.kasten1, out: (next, s) => portal({ A: (t) => feld(kastenCam(t, s), 1, C.FACHMITTE), B: () => [960, 540, W, H], lead: 0.42, dur: 1.05, rad: 0.06, weich: [0.04, 0.4], kante: '#c8d2ff' }) },
    { id: R('The machines that pull CO2'), draw: L.rauch, out: tapetenwisch(0.45, 1.1) },
    { id: R('But almost everything else'), draw: L.kasten2 },
    { id: R("Mostly, it's us"), draw: L.kasten2, out: (next, s) => portal({ A: (t) => feld(kasten2Cam(t, s), 1, C.KASTEN.spiegel), B: () => [960, 540, W, H], lead: 0.45, dur: 1.15, rad: 0.06, kante: P.g2 }) },
    { id: R('Claude doubts that voters'), draw: L.seil, out: (next) => C.nahtZuD(next.s) },
  ];
};
