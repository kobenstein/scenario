// Station G, Akt 7: „Half" · 7.01 bis 7.35. Die Bilder liegen in lib/s7_teile.mjs, hier steht, was wann geschieht.
import { clamp, glide, kf, lin, mix, openInto, q4, s2, scaled, xo } from '../../../../bausatz/index.mjs';
import { zeilen } from '../lib/zeichen.mjs';
import { portal } from '../lib/s4b_teile.mjs';
import { schwenk } from '../lib/s5b_teile.mjs';
import { verdikt } from '../lib/s6_teile.mjs';
import { HEILIGER, kirche, kirchfenster, kirchS } from '../lib/s4a_teile.mjs';
import {
  antarktis, antwortbild, blattort, buchtor, deckezug, einzelteile, erddecke, erdring, feld, felderklapp, feuerwisch, FOTO7, fotowand, garage, griffwand, halbebilanz, HANDRAD7, HIMMEL7, hinterdemschrank, imBild,
  kachelfoto, kathedrale, keller, KS, kuehlwelt, lamellen, leerekirche, MARKEN7, milchbild, milchflut, papierwirddecke, pfeilerwisch, planet, radzeiger, RAD7, rahmen7, ringwird, roehreaus, sanft, SCHIRM32,
  sprungtuch, topftisch, TOPF7, TUCH, tuerwisch, TVFELD, tvladen, verbrannt, werkbaenke, schaftwirdspalt, VH, lichtsaum,
} from '../lib/s7_teile.mjs';

const NULL = { x: 0, y: 0, z: 1 };

export default (T) => {
  const R = zeilen(T);

  // ── 7.01, 7.02 · Licht: die zwei Welten leuchten auf den Boden · riesig: die Buchseiten · ohne Ton: du zwischen zwei Welten, CLAUDE geht mitten hindurch ──
  const torCam = (t, s) => { // fängt genau auf dem Zettel der Station F an: Mitte (960, 520), 320 breit
    const u = s2(lin(s.a + 0.1, s.a + 1.35, t)); const z0 = 320 / 117.5; const z = Math.exp(mix(Math.log(z0), 0, u)) * (1 + 0.05 * s2(lin(s.a + 1.2, s.a + 4.6, t)));
    const zh = 962 - 612 * 0.47; const [px, py] = [mix(960, 760, u), mix(520, zh, u)];
    return { x: 760 - 960 - (px - 960) / z, y: zh - 540 - (py - 540) / z, z };
  };
  const kommt = (t, s) => s2(lin(s.w('expects') - 0.55, s.w('neither') + 0.75, t));
  const tor = (ctx, t, s) => {
    const cam = torCam(t, s); const da = lin(s.a + 0.04, s.a + 0.75, t);
    const k = kommt(t, s);
    buchtor(ctx, t, cam, { links: q4(lin(s.a + 0.35, s.a + 1.25, t)), rechts: q4(lin(s.a + 0.7, s.a + 1.6, t)), blick: kf(t, [[s.a + 1.0, 0], [s.a + 1.35, -0.85], [s.w('will it') - 0.05, -0.85], [s.w('will it') + 0.35, 0.85], [s.w('Claude expects') - 0.1, 0.85], [s.w('Claude expects') + 0.35, 0.35]]), kommt: k, ph: 2.6 * k, dunkel: 1 - s2(da) });
    const oben = 1 - s2(lin(0.72, 1, da));
    if (oben > 0) { const [x, y, z] = imBild(cam, 1, 760, 962 - 612 * 0.47); const w = 117.5 * z; ctx.save(); ctx.globalAlpha *= oben; ctx.drawImage(verdikt(), x - w / 2, y - (w * 105) / 320, w, (w * 210) / 320); ctx.restore(); }
  };

  // ── 7.03 bis 7.05 · Licht: ein suchender Kegel · riesig: HALF · ohne Ton: alles fällt weg, ein Wort bleibt ──
  const zeileT = (s) => s.w('If half');
  const blattCam = (t, s) => ({ x: glide(t, [[s.a - 0.6, 10], [zeileT(s) - 1.2, -60], [zeileT(s), 0], [s.b + 1, 0]]), y: glide(t, [[s.a - 0.6, -330], [s.a + 1.0, -150], [zeileT(s) - 0.1, 0], [s.b + 1, 6]]), z: glide(t, [[s.a - 0.6, 1.34], [zeileT(s) - 0.2, 1.06], [s.w('Half', 1), 1.0], [s.b + 1, 1.03]]) });
  const blatt = (ctx, t, s) => {
    const z = zeileT(s); const h = s.r(R('Half.'));
    const worte = ['If half', 'half happens', 'happens', 'which I', 'I expect'].map((w) => s.w(w)); worte.push(worte[4] + 0.12);
    const p = kf(t, [[s.a, [560, 60, 330]], [s.a + 0.75, [1330, 180, 320]], [s.a + 1.45, [520, 330, 330]], [s.a + 2.1, [1240, 520, 340]], [z - 0.05, [760, 400, 420]], [z + 1.7, [1040, 410, 640]]]);
    antwortbild(ctx, t, blattCam(t, s), {
      wort: (i) => xo(lin(worte[i] - 0.1, worte[i] + 0.24, t)), weg: lin(h - 0.06, h + 1.05, t), gross: q4(lin(h - 0.14, h + 0.42, t)), suche: p,
      hell: Math.max(1 - s2(lin(s.a - 0.1, s.a + 0.7, t)), 0.8 * s2(lin(h - 0.1, h + 0.5, t))), claude: s2(lin(z - 0.75, z - 0.05, t)) * (1 - s2(lin(h + 0.1, h + 0.7, t))), talk: s2(lin(z - 0.05, z + 0.15, t)) * (1 - s2(lin(h - 0.3, h, t))), name: s2(lin(z - 0.4, z - 0.05, t)),
    });
  };

  // ── 7.06, 7.07 · Licht: Mond von links, die Hitze von unten · riesig: Nadeln und Knäuel · ohne Ton: eine Decke für die Erde bleibt halb fertig ──
  const saumPhi = (t, s) => { const stop = s.w('stop somewhere'); return mix(1.3, 1.74, 0.75 * lin(s.a - 0.5, stop, t) + 0.25 * s2(lin(s.w('start and') - 0.2, stop + 0.2, t))); };
  const deckCam = (t, s) => ({ x: glide(t, [[s.a - 0.5, 0], [s.w('stop somewhere'), 40], [s.b + 0.8, 120]]), y: glide(t, [[s.a - 0.5, 0], [s.b + 0.8, 10]]), z: glide(t, [[s.a - 0.5, 1], [s.w('mean it'), 1.07], [s.b + 0.8, 1.0]]) });
  const decke = (ctx, t, s) => {
    const stop = s.w('stop somewhere'); const v = Math.min(t, stop) - s.a; const nach = Math.max(0, t - stop);
    const takt = 9 * v + 7 * Math.max(0, Math.min(t, stop) - s.w('start and')) + 9 * 0.35 * (1 - Math.exp(-nach / 0.35));
    erddecke(ctx, t, deckCam(t, s), { phi: saumPhi(t, s), takt, warm: s2(lin(s.w('mean it') - 0.1, s.w('mean it') + 0.4, t)) * (1 - 0.8 * s2(lin(stop, stop + 0.7, t))), steckt: lin(stop + 0.12, stop + 0.95, t), haengt: s2(lin(stop + 0.05, stop + 0.9, t)), sitzt: lin(stop + 0.35, stop + 1.3, t) });
  };

  // ── 7.08, 7.09 · Licht: die Laterne draußen · ohne Ton: das Tor geht hoch, etwas liegt unter der Decke ──
  const garCam = (t, s) => { const g = s.r(R("It's in your")); return { x: glide(t, [[s.a - 0.6, 60], [g, 0], [s.b + 0.8, -120]]), y: glide(t, [[s.a - 0.6, -10], [g, 10], [s.b + 0.8, 90]]), z: glide(t, [[s.a - 0.6, 1.03], [g, 1.08], [s.b + 0.8, 1.32]]) }; };
  const gar = (ctx, t, s) => { const u = q4(lin(s.a + 0.1, s.a + 1.35, t)); garage(ctx, t, garCam(t, s), { tor: u, hell: s2(lin(0.12, 0.9, u)) }); };

  // ── 7.10, 7.11 · Licht: der Streif durchs offene Tor, Staub steht darin · riesig: das Rad · ohne Ton: jemand hat aufgehört ──
  const radCam = (t, s) => { const k = s.w('A bike'); return { x: glide(t, [[s.a - 0.6, -150], [s.w('took apart'), -40], [k - 0.2, 190], [s.b + 1.2, 330]]), y: glide(t, [[s.a - 0.6, 90], [s.w('took apart'), 50], [k - 0.2, 0], [s.b + 1.2, -26]]), z: glide(t, [[s.a - 0.6, 1.2], [s.w('took apart'), 1.12], [k - 0.2, 1.22], [k + 0.8, 1.42], [s.b + 1.2, 1.5]]) }; };
  const teile = (ctx, t, s) => { const k = s.w('A bike'); einzelteile(ctx, t, radCam(t, s), { netz: s2(lin(k - 1.5, k + 0.55, t)), spinne: s2(lin(k + 0.05, k + 0.75, t)) * (0.5 + 0.04 * Math.sin(t * 2)) }); };

  // ── 7.12, 7.13 · Licht: Messing vor blauen Fliesen · riesig: das Handrad · ohne Ton: das Wasser steigt an den Marken vorbei, erst die zweite Hand hält es an ──
  const bilCam = (t, s) => { const m = s.r(R('With half the plan')); const u = q4(lin(s.a + 0.75, m + 0.75, t)); return { x: mix(-330, 0, u), y: mix(-240, 0, u) + 10 * s2(lin(m + 1, s.b, t)), z: mix(1.72, 1, u) * (1 + 0.03 * lin(m + 0.7, s.b + 0.6, t)) }; };
  const bilanz = (ctx, t, s) => {
    const [zehn, zwanzig, zweite] = [s.w('ten or'), s.w('twenty years'), s.w('other half')];
    const pegel = kf(t, [[s.a - 0.5, 905], [s.w('keeps getting'), 866, (x) => x], [zehn, 806, (x) => x], [zehn + 1.25, 712, (x) => x], [zweite - 0.9, 652, (x) => x], [zweite - 0.1, 628, (x) => x], [zweite + 0.75, 612, (x) => 1 - (1 - x) ** 2], [s.b + 2, 611]]);
    const zu = s2(lin(zweite + 0.05, zweite + 0.8, t));
    halbebilanz(ctx, t, bilCam(t, s), {
      pegel, strahl: 0.55 * (1 - zu), dreh: 0.55 * s2(lin(s.w('With half') + 0.0, s.w('With half') + 0.7, t)) + 0.9 * zu + 0.05 * Math.sin(t * 1.1), m: [[s.w('the plan it'), 0.4], [zehn, 0.4], [zwanzig, 0.4]].map(([a, d]) => s2(lin(a - 0.12, a + d, t))),
      haende: [lin(s.w('With half') - 0.55, s.w('With half') + 0.05, t), lin(zweite - 0.65, zweite - 0.02, t)], glanz: 1 - s2(lin(s.a, s.a + 1.2, t)),
    });
  };

  // ── 7.14 bis 7.17 · Licht: warmer Flur · ohne Ton: dieselbe Person wird älter, je nachdem, wie weit der Hahn zu ist ──
  const fotoCam = (t, s) => { const [w, h, a] = [s.w('around fifty'), s.r(R('With half of it')), s.w('almost eighty')]; return { x: glide(t, [[s.a - 0.6, -620], [s.a + 1.2, -590], [w + 0.1, -130], [h - 0.35, 60], [h + 1.3, 940], [a + 0.1, 1170], [s.b + 1, 1200]]), y: glide(t, [[s.a - 0.6, 6], [s.b + 1, -4]]), z: glide(t, [[s.a - 0.6, 1.02], [s.a + 1.2, 1.05], [w + 0.1, 1], [h + 1.3, 1], [s.b + 1, 1.03]]) }; };
  let fliegt = false; // im Übergang fehlt das erste Foto an der Wand
  const fotos = (ctx, t, s) => {
    const dreht = q4(lin(s.a + 0.8, s.a + 1.5, t)); const [w, g, u6, u8] = [s.w('around fifty'), s.r(R("That's with")), s.w('over sixty'), s.w('almost eighty')];
    const an = (a, d = 0.42) => xo(lin(a - 0.08, a + d, t));
    fotowand(ctx, t, fotoCam(t, s), { ohneErstes: fliegt, dreh: dreht, da: [1, lin(w - 0.75, w + 0.05, t), lin(u6 - 0.95, u6 - 0.1, t), lin(u8 - 0.85, u8 - 0.05, t)], schild: [an(s.w('fourteen today')), an(w), an(u6), an(u8)], plan: [0, s2(lin(g - 0.05, g + 0.6, t)), s2(lin(u6 + 0.1, u6 + 0.5, t)), s2(lin(u8 - 0.4, u8 + 0.25, t))] });
  };

  // ── 7.18 · Licht: erst fast keins, dann das kalte aus dem Kühlschrank · ohne Ton: du ziehst an einem von hundert Griffen ──
  const wandCam = (t, s) => { const d = s.w('door twice'); return { x: glide(t, [[s.a - 0.6, -300], [d - 1.2, -20], [s.b + 0.8, 0]]), y: glide(t, [[s.a - 0.6, -40], [d, 0], [s.b + 0.8, -10]]), z: glide(t, [[s.a - 0.6, 1.12], [d - 0.3, 1.03], [s.b + 0.8, 1.12]]) }; };
  const wand = (ctx, t, s) => { const d = s.w('door twice'); griffwand(ctx, t, wandCam(t, s), { fahrt: lin(d - 1.55, d - 0.25, t), auf: 1.98 * s2(lin(d - 0.12, d + 0.95, t)) + 0.03 * Math.sin(t * 1.3) * s2(lin(d, d + 1, t)), weg: lin(d + 0.32, d + 0.95, t) }); };

  // ── 7.19 · ein einziger Aufstieg: Kühlschlange, Kamin, Himmel, Loch ──
  const kuehlCam = (t, s) => {
    const [c, a, l] = [s.w('chemicals that'), s.w('ate a hole'), s.w('layer that')];
    return { x: glide(t, [[s.a - 0.6, -40], [c, 60], [a, 190], [l, 130], [s.b + 1, 130]]), y: glide(t, [[s.a - 0.6, 10], [c - 0.1, -30], [a + 0.1, -1760], [l - 0.2, -1880], [s.b + 1, -1800]]), z: glide(t, [[s.a - 0.6, 1.24], [c, 1.04], [a, 0.86], [l + 0.5, 0.56], [s.b + 1, 0.55]]) };
  };
  const kuehl = (ctx, t, s) => { const [c, a, l] = [s.w('chemicals that'), s.w('ate a hole'), s.w('layer that')]; kuehlwelt(ctx, t, kuehlCam(t, s), { gas: s2(lin(c - 0.7, a + 0.25, t)), loch: s2(lin(a - 0.05, a + 1.0, t)) * (1 + 0.02 * Math.sin(t * 3)), strahl: s2(lin(a + 0.55, l + 0.6, t)), duckt: s2(lin(s.w('from the sun') - 0.4, s.w('from the sun') + 0.35, t)) }); };

  // ── 7.20, 7.21 · Licht: die Sonne durchs Loch · ohne Ton: alle halten den Rand, zwei Plätze leuchten leer ──
  const tuchCam = (t, s) => { const w = s.r(R('And at first')); return { x: 14 * Math.sin(t * 0.4), y: glide(t, [[s.a - 0.6, -20], [s.b + 1, 6]]), z: glide(t, [[s.a - 0.6, 1.1], [w, 1.03], [s.b + 1, 1.0]]) }; };
  const tuch = (ctx, t, s) => { const w = s.w('China and'); sprungtuch(ctx, t, tuchCam(t, s), { offen: 1.0 - 0.1 * s2(lin(s.w('stop making') - 0.2, s.w('making them') + 0.4, t)), zug: s2(lin(s.w('whole world') - 0.2, s.w('stop making') + 0.2, t)) * (1 - 0.6 * s2(lin(w, w + 0.5, t))), schild: lin(w - 0.16, w + 0.84, t) }); };
  // ── 7.25 · China und Indien laufen heran und greifen zu ──
  const voll = (ctx, t, s) => { const [c, i, k] = [s.w('China and'), s.w('India came'), s.w('came in')]; sprungtuch(ctx, t, { x: 0, y: 0, z: mix(1.05, 1, s2(lin(s.a - 0.6, s.b, t))) }, { offen: mix(0.9, 0.62, s2(lin(k - 0.1, k + 0.8, t))), zug: 1, schild: 1, da: { china: lin(c - 0.45, c + 0.75, t), indien: lin(i - 0.45, i + 0.65, t) } }); };

  // ── 7.22, 7.23 · Licht: acht Röhren · ohne Ton: man hält dir das Mikrofon hin, du zuckst die Schultern ──
  const tvCam = (t, s) => ({ x: glide(t, [[s.a - 0.6, -120], [s.a + 1.6, 0], [s.b + 1, 20]]), y: glide(t, [[s.a - 0.6, -60], [s.a + 1.6, 0], [s.b + 1, -20]]), z: glide(t, [[s.a - 0.6, 1.16], [s.a + 1.6, 1.0], [s.b + 1, 1.06]]) });
  const tv = (ctx, t, s) => { const z = s.w('might have'); const h = s.w('half', 0); tvladen(ctx, t, tvCam(t, s), { mikro: lin(s.w('asked you') - 0.35, s.w('asked you') + 0.45, t), zuckt: s2(lin(z - 0.1, z + 0.35, t)) * (1 - 0.75 * s2(lin(s.w('says now') + 0.5, s.w('says now') + 1.0, t))), halb: lin(s.w("do half") - 0.12, s.w("do half") + 0.72, t) }); void h; };

  // ── 7.24 · Licht: der Topf · ohne Ton: viele legen hinein, daraus gehen neue Kühlschränke an ──
  const topfCam = (t, s) => ({ x: 0, y: glide(t, [[s.a - 0.6, 60], [s.w('pot paid'), 10], [s.b + 1, 20]]), z: glide(t, [[s.a - 0.6, 1.26], [s.w('money and'), 1.06], [s.b + 1, 1.0]]) });
  const topf7 = (ctx, t, s) => { const p = s.w('pot paid'); topftisch(ctx, t, topfCam(t, s), { gibt: lin(s.a - 0.1, s.a + 2.6, t), fuell: mix(0.12, 0.92, s2(lin(s.a + 0.6, s.a + 2.4, t))), an: (i) => { const d = p + 0.4 + 0.55 * Math.abs(175 + 230 * i - 1240) / 1240; return s2(lin(d, d + 0.25, t)); }, kelle: lin(p - 0.95, p + 0.7, t), rinnt: lin(p + 0.2, p + 0.95, t) }); };

  const ringT = (ctx, t, s) => erdring(ctx, t, { x: 0, y: 0, z: mix(1.12, 1, s2(lin(s.a - 0.7, s.b + 0.6, t))) }, { zu: mix(0.12, 1, q4(lin(s.a - 0.3, s.w('country on') + 0.1, t))), hell: 0.7 + 0.3 * s2(lin(s.w('on Earth') - 0.1, s.w('on Earth') + 0.4, t)) });

  // ── 7.27 · Licht: das Kellerfenster · ohne Ton: alte Dosen verstauben, draußen schließt sich das Loch ──
  const kellerbild = (ctx, t, s) => keller(ctx, t, { x: glide(t, [[s.a - 0.6, -140], [s.w('those chemicals'), 40], [s.b + 1, 200]]), y: glide(t, [[s.a - 0.6, 40], [s.b + 1, -60]]), z: glide(t, [[s.a - 0.6, 1.06], [s.w('those chemicals'), 1.08], [s.b + 1, 1.24]]) }, { zu: s2(lin(s.a + 0.2, s.w('anymore') + 0.35, t)) });
  const milch = (ctx, t, s) => { const k = s.w('cold milk'); milchbild(ctx, t, { x: glide(t, [[s.a - 0.6, -40], [s.b + 1, 60]]), y: glide(t, [[s.a - 0.6, 0], [s.b + 1, -20]]), z: glide(t, [[s.a - 0.6, 1.0], [s.b + 1, 1.13]]) }, { hebt: s2(lin(k - 0.4, k + 0.35, t)) }); };
  const eis = (ctx, t, s) => { const f = s.w('find out'); antarktis(ctx, t, { x: glide(t, [[s.a - 0.6, -60], [s.b + 1, 90]]), y: glide(t, [[s.a - 0.6, 60], [f, 0], [s.b + 1, -30]]), z: glide(t, [[s.a - 0.6, 1.14], [s.b + 1, 1.04]]) }, { misst: s2(lin(f - 0.5, f + 0.35, t)) }); };
  const baenke = (ctx, t, s) => werkbaenke(ctx, t, { v: s2(lin(s.a - 0.6, s.b, t)), an: lin(s.a - 0.4, s.w('built the') + 0.3, t) });

  // ── 7.32 bis 7.35 ──
  const riese = (ctx, t, s) => hinterdemschrank(ctx, t, { ragt: lin(s.a - 0.35, s.w('bigger') + 0.3, t) * 1, blick: 0 });
  const brand = (ctx, t, s) => verbrannt(ctx, t, { zieht: mix(-60, 330, lin(s.a - 0.7, s.b + 0.7, t)), hoch: mix(0.8, 1.12, s2(lin(s.w('everything') - 0.3, s.w('burn') + 0.2, t))) });
  const dom = (ctx, t, s) => {
    const [h, p] = [s.w('saints back'), s.w('took a pot')]; const S = kirchS(0.55 * s2(lin(s.a - 0.6, p, t)));
    kathedrale(ctx, t, (c) => { kirche(c, t, S, { schein: 0 }); leerekirche(c, S, kirchfenster(S), HEILIGER); }, { aus: s2(lin(h + 0.1, h + 1.15, t)), topfan: s2(lin(p - 0.12, p + 0.42, t)) * (0.96 + 0.04 * Math.sin(t * 5)), zoom: mix(1, 1.16, s2(lin(p - 0.4, s.b + 0.5, t))) });
  };

  const saum = (bild, a, x, y) => (ctx, t, s) => { bild(ctx, t, s); lichtsaum(ctx, typeof a === 'function' ? a(t, s) : a, x, y); };
  return [
    { id: R('So which of the two'), draw: saum(tor, (t, s) => 0.4 * s2(lin(s.a + 0.8, s.a + 2, t))), out: (next, s) => portal({ A: (t) => blattort(torCam(t, s), kommt(t, s)), B: (t) => feld(blattCam(t, next.s), 1, [960, 350, 1500, 2100]), lead: 0.42, dur: 1.1, rad: 0.01 }) },
    { id: R("There's a line"), draw: saum(blatt, (t, s) => 0.8 * s2(lin(s.a + 0.7, s.a + 1.6, t)) * (1 - s2(lin(s.b - 0.5, s.b, t)))), out: (next) => papierwirddecke({ camB: (t) => deckCam(t, next.s), phi: (t) => saumPhi(t, next.s), lead: 0.22, dur: 1.2 }) },
    { id: R("So Claude doesn't"), draw: saum(decke, 0.35, 900, 480), out: lamellen({ n: 13, lead: 0.42, dur: 1.0 }) },
    { id: R('You know that'), draw: saum(gar, 0.2), out: (next, s) => deckezug({ von: (t) => imBild(garCam(t, s), 1, 780, 720), lead: 0.28, dur: 1.15 }) },
    { id: R("It's the bike"), draw: saum(teile, 0.3), out: (next, s) => radzeiger({ A: (t) => { const [x, y, z] = imBild(radCam(t, s), 1, RAD7.x, RAD7.y); return [x, y, RAD7.r * z]; }, B: (t) => { const [x, y, z] = imBild(bilCam(t, next.s), 1, HANDRAD7[0], HANDRAD7[1]); return [x, y, HANDRAD7[2] * z]; }, lead: 0.3, dur: 1.05 }) },
    { id: R("The tub can't"), draw: saum(bilanz, 0.8, 700, 420), out: (next, s) => kachelfoto({ A: (t) => feld(bilCam(t, s), 1, [1210, 360, 240, 150]), B: (t) => { const f = FOTO7[0]; return feld(fotoCam(t, next.s), 1, [f.x, f.y, f.w + 100, f.h + 100]); }, ohne: (f) => { fliegt = true; try { f(); } finally { fliegt = false; } }, lead: 0.42, dur: 1.15 }) },
    { id: R('Put an age'), draw: saum(fotos, 0.35), out: felderklapp({ lead: 0.45, dur: 1.15 }) },
    { id: R("But there's one"), draw: wand, out: (next, s) => portal({ A: (t) => feld(wandCam(t, s), 1, [KS.x + KS.w / 2, KS.y + 520, 400, 200]), B: (t) => feld(kuehlCam(t, next.s), 1, [935, 480, 1022, 640]), lead: 0.5, dur: 1.15, rad: 0.05 }) },
    { id: R('Refrigerators used'), draw: kuehl, fast: (s) => [[s.w('chemicals that'), s.w('ate a hole')]], out: (next, s) => schwenk({ dy: 1, lead: 0.55, dur: 1.3, saum: 560, bruecke: null }) },
    { id: R('To heal it'), draw: saum(tuch, 0.5, 960, 540), out: (next, s) => portal({ A: () => [960, 540, 1920, 1350], B: (t) => { const [x, y, z] = imBild(tvCam(t, next.s), 0.9, TVFELD[0] - 22, TVFELD[1] - 5); return [x, y, 332 * z, 246 * z]; }, lead: 0.5, dur: 1.2, rad: 0.26 }) },
    { id: R('If somebody had'), draw: saum(tv, 0.4), out: (next) => roehreaus({ ziel: (t) => imBild(topfCam(t, next.s), 1, TOPF7.x, 610), lead: 0.42, dur: 1.2 }) },
    { id: R('Then came a'), draw: saum(topf7, 0.3, 960, 620), out: (next, s) => ringwird({ A: (t) => { const [x, y, z] = imBild(topfCam(t, s), 1, TOPF7.x, 606); return [x, y, 150 * z, 24 * z]; }, B: () => [TUCH.bx, TUCH.by + 6, TUCH.brx, TUCH.bry], lead: 0.72, dur: 1.0 }) },
    { id: R('China and India came'), draw: saum(voll, 0.5, 960, 540), out: planet({ boden: 850, lead: 0.22, dur: 1.35 }) },
    { id: R('In the end, so did'), draw: ringT, out: schwenk({ dy: 1, lead: 0.12, dur: 1.1, saum: 480 }) },
    { id: R('Today, the world'), draw: saum(kellerbild, 0.35), out: tuerwisch({ lead: 0.45, dur: 1.1 }) },
    { id: R('And you still'), draw: saum(milch, 0.85, 900, 460), out: milchflut({ lead: 0.3, dur: 1.1 }) },
    { id: R('Susan Solomon'), draw: saum(eis, 0.65), out: schwenk({ dx: 1, lead: 0.5, dur: 1.15, saum: 620 }) },
    { id: R('She gives'), draw: saum(baenke, 0.2), out: openInto(rahmen7()) },
    { id: R("This time it's"), draw: riese, screen: SCHIRM32, out: feuerwisch({ lead: 0.22, dur: 0.85 }) },
    { id: R("It's nearly"), draw: brand, out: pfeilerwisch({ lead: 0.22, dur: 1.0 }) },
    { id: R("But it didn't"), draw: dom, out: (next) => schaftwirdspalt({ spalt: (t) => { const [x, y, z] = imBild(next.cam(t, next.s), 1, VH.x + VH.w * 0.705, VH.y); return [x, y, 16 * z, VH.h * z]; }, lead: 0.55, dur: 1.35 }) },
  ];
};
void clamp; void scaled; void HIMMEL7; void MARKEN7; void NULL;
