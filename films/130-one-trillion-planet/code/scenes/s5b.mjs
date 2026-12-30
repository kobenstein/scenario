// Film #130, Station F, Teil 1: „That leaves the question that ends most arguments about the climate.“ bis zum Ende von Akt 5.
import fs from 'node:fs';
import { clamp, glide, kf, lin, mix, orbitStage, q4, rgba, s2, spoken, stage, type, words, xo } from '../../../../bausatz/index.mjs';
import { zeilen } from '../lib/zeichen.mjs';
import { feld, imBild, portal, strich } from '../lib/s4b_teile.mjs';
import {
  bahnort, buswisch, daemmer, draht, drahtenden, drehwisch, hafen, hafentor, KISTEN, kreuzung, LACHE, lachenwisch, LADE, LEITUNG, leitungsweg, NAH, radhoehe, radWeg, rauchtorte, schlagbaum, schwenk, strichbahn, theke, tribuene, wolkenwisch, zapfsaeule, ZIFFERBLATT,
} from '../lib/s5b_teile.mjs';

const CO2 = JSON.parse(fs.readFileSync(new URL('../data/s5b_china_co2.json', import.meta.url), 'utf8')).reihe;

export default (T) => {
  const R = zeilen(T);
  // Abendlicht je Bild: [Schlüssel, [x, y, Weite], hell, dunkel]
  const mit = (draw, ...d) => (ctx, t, s) => { draw(ctx, t, s); daemmer(ctx, ...d); };

  // ── 5.21, 5.22 · Licht: das Flutlicht hinter der Tribüne · riesig: die Menge, winzig: jede Stimme · ohne Ton: alle reden, eine steht auf, alle Blasen fallen herunter ──
  const triCam = (t, s) => ({ x: glide(t, [[s.a, 0], [s.w('ends'), 34], [s.b + 0.7, 10]]), y: glide(t, [[s.a, 0], [s.w('ends') + 0.3, -6], [s.b + 0.7, 74]]), z: glide(t, [[s.a, 1.0], [s.w('ends') + 0.4, 1.07], [s.b + 0.7, 1.17]]) });
  const tri = (ctx, t, s) => {
    const auf = s.w('ends') - 0.15;
    tribuene(ctx, t, triCam(t, s), { an: s2(lin(s.a - 0.45, s.a + 0.35, t)), frage: xo(lin(s.w('What about') + 0.1, s.w('What about') + 0.6, t)), steht: s2(lin(auf, auf + 0.7, t)), fall: t - auf - 0.4, still: s2(lin(auf, auf + 0.9, t)) });
  };

  // ── 5.23 · Licht: Scheinwerfer und Leuchtbänder im nassen Asphalt · riesig: die Kreuzung · winzig: du auf der Mittelinsel · ohne Ton: Stoßzeit im Regen, alle warten ──
  const kreuzS = (t, s) => { const u = lin(s.a - 0.5, s.b + 0.7, t); return orbitStage({ at: [mix(4, 0, u), mix(-1, -8, u)], px: [960, mix(640, 760, u)], k: Math.exp(mix(Math.log(23), Math.log(36), s2(u))), tilt: mix(0.42, 0.25, u), rot: mix(0.34, 0.1, s2(u)), f: 1700 }); };
  const kreuz = (ctx, t, s) => kreuzung(ctx, t, kreuzS(t, s), { fahrt: t });

  // ── 5.24 · Licht: die Ampel im nassen Asphalt · riesig: ein Rad · ohne Ton: die Ampel springt um, sie rollen los, nur Wasser spritzt, kein Auspuff (bis auf einen) ──
  const radCam = (t, s) => ({ x: glide(t, [[s.a - 0.6, -40], [s.b + 0.7, 60]]), y: glide(t, [[s.a - 0.6, 14], [s.b + 0.7, -10]]), z: mix(1.0, 1.05, lin(s.a - 0.6, s.b + 0.6, t)) });
  const nahLos = (s) => s.w('pull away') + 0.12;
  const rad = (ctx, t, s) => radhoehe(ctx, t, radCam(t, s), { gruen: s2(lin(s.w('green') - 0.12, s.w('green') + 0.12, t)), los: s.w('green') + 0.05, nah: nahLos(s) });

  // ── 5.25 · Licht: der Morgen rechts und das helle Zifferblatt · riesig: die Zapfsäule · ohne Ton: OIL, der Zug gleitet darüber weg, der Zeiger sinkt ──
  const zapfCam = (t, s) => ({ x: glide(t, [[s.a - 0.6, -44], [s.b + 0.8, 76]]), y: glide(t, [[s.a - 0.6, 10], [s.b + 0.8, -6]]), z: mix(1.07, 1.0, s2(lin(s.a - 0.6, s.b + 0.6, t))) });
  const zapf = (ctx, t, s) => {
    const [z, weniger] = [s.w('trains'), s.w('less')];
    zapfsaeule(ctx, t, zapfCam(t, s), { zug: 2300 - 1500 * Math.max(0, t - z + 0.9), stand: mix(0.86, 0.6, s2(lin(weniger - 0.75, weniger + 0.55, t))) + 0.006 * Math.sin(t * 5), fahrt: t - s.a + 4 });
  };

  // ── 5.26 · Licht: Pfützen und Scheinwerfer · riesig: die Linie · ohne Ton: CHINA, CO2 PER YEAR, steil hinauf, dann MOSTLY FLAT ──
  const bahnU = (t, s) => { const f = s.w('its CO2'); return kf(t, [[s.a - 0.5, 0.03], [f - 0.05, 0.852, (x) => 0.5 * x + 0.5 * s2(x)], [s.w('growing') + 0.45, 1, (x) => 0.5 * x + 0.5 * s2(x)]]); };
  const bahnCam = (t, s) => { const f = s.w('its CO2'); return { x: glide(t, [[s.a - 0.6, 0], [s.a + 0.6, 0], [f + 0.5, 560], [s.b + 0.8, 640]]), y: glide(t, [[s.a - 0.6, 0], [s.a + 0.6, -10], [f + 0.5, -340], [s.b + 0.8, -356]]), z: glide(t, [[s.a - 0.6, 1.0], [s.a + 0.6, 1.02], [f + 0.6, 1.72], [s.b + 0.8, 1.8]]) }; };
  const bahn = (ctx, t, s) => strichbahn(ctx, t, bahnCam(t, s), CO2, { u: bahnU(t, s), titel: 1, flach: xo(lin(s.w('mostly') - 0.1, s.w('mostly') + 0.5, t)), dauer: s2(lin(s.w('stopped') - 0.2, s.w('stopped') + 0.6, t)) });

  // ── 5.27, 5.28 · Licht: der Morgen hinter dem Werk · riesig: das neue Kraftwerk · winzig: wer es streicht · ohne Ton: der Draht führt aus der Stadt über Felder und Berge zu glänzend frischen Schornsteinen, es sind viele ──
  const wegCam = (t, s) => {
    const viele = s.r(R('China hasn'));
    return { x: glide(t, [[s.a - 0.7, -300], [s.a + 0.3, 60], [s.w('far enough'), 1900], [s.w('coal plant'), 3500], [s.w('so new') + 0.2, 4000], [viele - 0.1, 4060], [viele + 1.1, 4420], [s.b + 0.8, 4470]]), y: glide(t, [[s.w('coal plant'), 0], [s.w('so new') + 0.3, -46], [viele, -30], [viele + 1.1, 0]]), z: glide(t, [[s.w('far enough'), 1.0], [s.w('so new') + 0.4, 1.16], [viele, 1.18], [viele + 1.2, 0.86], [s.b + 0.8, 0.84]]) };
  };
  const weg = (ctx, t, s) => {
    const viele = s.r(R('China hasn'));
    leitungsweg(ctx, t, wegCam(t, s), {
      glanz: lin(s.w('paint') - 0.1, s.w('shines') + 0.5, t),
      fall: (i) => (i === 0 ? 9 : t - (viele + [0, 0.1, 0.3, 0.5, 0.7, 0.2][i])),
      rauch: (i) => lin(viele + 0.9 + i * 0.1, viele + 3.6, t),
      tafel: xo(lin(viele + 0.3, viele + 1.0, t)),
      worte: (c) => {
        const o = { size: 88, color: '#fff3d0', dur: 0.4, align: 'center' };
        words(c, t, spoken(T, 'China', 'many', viele - 0.2, { 0: 'MOST', "hasn't": 'NEW', added: 'COAL', this: 'PLANTS', many: '' }).filter((w) => w.w), 0, -30, o);
        words(c, t, spoken(T, 'in about ten', 'years', viele - 0.2), 0, 70, o);
        type(c, 'CHINA', 0, 132, { size: 32, font: 'sans', weight: 700, sp: 12, align: 'center', color: '#d9c8dc', a: s2(lin(viele + 0.4, viele + 0.8, t)) });
      },
    });
  };

  // ── 5.29 · Licht: links die Laterne, rechts der Morgen · riesig: der Schornstein · ohne Ton: ein Draht, an dem beide hängen ──
  const endCam = (t, s) => ({ x: glide(t, [[s.a - 0.6, 44], [s.b + 0.8, -26]]), y: glide(t, [[s.a - 0.6, 0], [s.b + 0.8, -26]]), z: mix(1.0, 1.05, lin(s.a - 0.6, s.b + 0.7, t)) });
  const enden = (ctx, t, s) => drahtenden(ctx, t, endCam(t, s), { strom: s2(lin(s.w('smokestack') + 0.3, s.w('wire') + 0.15, t)) });

  // ── 5.30 · Licht: Abendschein von unten · riesig: die Wolke der Welt · winzig: die Schlote · ohne Ton: ein Stück der Wolke rückt heraus: CHINA, ALMOST 1/3 ──
  const torteCam = (t, s) => ({ x: glide(t, [[s.a - 0.6, -40], [s.b + 0.8, 50]]), y: glide(t, [[s.a - 0.6, 24], [s.a + 0.8, 0], [s.b + 0.8, -8]]), z: mix(0.98, 1.05, s2(lin(s.a - 0.6, s.b + 0.8, t))) });
  const torte = (ctx, t, s) => rauchtorte(ctx, t, torteCam(t, s), { aus: xo(lin(s.w('third') - 0.35, s.w('third') + 0.75, t)), schrift: xo(lin(s.w('third') - 0.05, s.w('third') + 0.6, t)), name: s2(lin(s.w('one country') - 0.15, s.w('one country') + 0.3, t)) });

  // ── 5.31 bis 5.33 · Licht: die Hafenlampe, mit der Claude auf der Mole steht · riesig: drei Frachtkisten · ohne Ton: der Kegel holt Zeile um Zeile aus dem Dunkel ──
  const Z = (s) => { const q = s.r(R('"Without China')); return [q - 0.05, s.w('but China'), s.w("and I'm")]; };
  const bed = (s) => s.r(R("But there's a condition"));
  const kaiCam = (t, s) => { const z = Z(s); const b = bed(s); return { x: glide(t, [[s.a - 0.7, -70], [z[0], 0], [b - 0.1, 30], [b + 0.9, 236], [s.b + 0.8, 250]]), y: glide(t, [[s.a - 0.7, 0], [b - 0.1, 6], [b + 0.9, 172], [s.b + 0.8, 178]]), z: glide(t, [[s.a - 0.7, 1.06], [z[0], 1.0], [b - 0.1, 1.02], [b + 0.9, 1.34], [s.b + 0.8, 1.36]]) }; };
  const kai = (ctx, t, s) => {
    const z = Z(s);
    hafen(ctx, t, kaiCam(t, s), {
      feuer: 0.35 + 0.65 * s2(lin(s.a + 0.1, s.a + 0.7, t)), an: (i) => s2(lin(z[i] - 0.3, z[i] + 0.2, t)),
      ziel: glide(t, [[s.a, 60], [z[0] - 0.5, 120], [z[0] + 0.15, 245], [z[1] - 0.45, 245], [z[1] + 0.15, 457], [z[2] - 0.45, 457], [z[2] + 0.15, 660]]),
      redet: s2(lin(z[0] - 0.1, z[0] + 0.15, t)) * (1 - s2(lin(s.we('buying') - 0.1, s.we('buying') + 0.25, t))) * (0.75 + 0.25 * Math.sin(t * 3)),
      anhaenger: lin(s.w('condition') - 0.35, s.w('condition') + 0.35, t),
      worte: (c, i, x, y) => {
        const o = { size: 68, color: '#fffbee', dur: 0.35 };
        const q = z[0];
        const zeile = (von, bis, map, wx, wy, w) => { words(c, t, spoken(T, von, bis, q - 0.2, map), wx + 5, wy + 6, { ...o, ...w, color: 'rgba(14,18,64,.62)' }); words(c, t, spoken(T, von, bis, q - 0.2, map), wx, wy, { ...o, ...w }); }; // ein Schatten in den Rillen, damit die Schrift am Handy steht
        if (i === 0) zeile('Without China', 'fails', { 0: '“WITHOUT' }, x + 46, y + 134, { size: 96 });
        if (i === 1) zeile('but China builds', 'panels', {}, x + 50, y + 126, { size: 67 });
        if (i === 2) zeile("and I'm", 'buying', { 2: 'BUYING.”' }, x + 46, y + 132, { size: 92 });
      },
    });
  };

  // ── 5.34 · Licht: der Morgen im rechten Tor · riesig: die Schilder · ohne Ton: NEW COAL PLANTS bleibt zu, NO NEW COAL PLANTS geht auf, Kisten und Gold fahren hindurch ──
  const torCam = (t, s) => ({ x: glide(t, [[s.a - 0.6, -60], [s.w('only'), 0], [s.b + 0.8, 90]]), y: glide(t, [[s.a - 0.6, 20], [s.b + 0.8, -14]]), z: mix(1.0, 1.07, s2(lin(s.w('only'), s.b + 0.8, t))) });
  const tor = (ctx, t, s) => hafentor(ctx, t, torCam(t, s), { auf: q4(lin(s.w('only') - 0.1, s.w('only') + 0.95, t)), faehrt: s2(lin(s.w('only') + 0.5, s.b + 0.6, t)), hub: lin(s.w('stop') + 0.2, s.b + 0.2, t), glut: s2(lin(s.w('stop') + 0.2, s.w('stop') + 0.6, t)) });

  // ── 5.35 bis 5.38 · Licht: das Kontorfenster zum Hafen · riesig: das Auftragsbuch und der Schornstein im Karton · ohne Ton: das Geschenk wird weggeschoben, darin war ein Auftragsbuch, die Hand schwebt zwischen beiden ──
  const thekeCam = (t, s) => { const [g, w, n] = [s.r(R("China doesn't")), s.r(R('It has to want')), s.r(R('And nobody can'))]; return { x: glide(t, [[s.a - 0.7, -100], [s.a + 0.6, -90], [g, -230], [w - 0.2, -230], [w + 1.1, 20], [n, 40], [s.b + 0.8, 80]]), y: glide(t, [[s.a - 0.7, 96], [w - 0.2, 104], [w + 1.1, -10], [s.b + 0.8, -60]]), z: glide(t, [[s.a - 0.7, 1.34], [w - 0.2, 1.42], [w + 1.1, 1.0], [n, 1.02], [s.b + 0.8, 1.12]]) }; };
  const kontor = (ctx, t, s) => {
    const [g, w, n] = [s.r(R("China doesn't")), s.r(R('It has to want')), s.r(R('And nobody can'))];
    const nein = s.w("isn't");
    theke(ctx, t, thekeCam(t, s), {
      schiebt: kf(t, [[nein - 0.7, 0], [nein - 0.05, 1, xo], [nein + 0.75, 1], [nein + 1.4, 0, s2]]), weg: s2(lin(nein - 0.05, nein + 0.75, t)),
      los: lin(g + 0.1, g + 0.95, t), auf: lin(g + 0.75, g + 1.45, t), da: xo(lin(w + 0.05, w + 0.95, t)),
      handX: glide(t, [[w, 900], [s.w('want') + 0.2, 820], [s.w('the order') + 0.25, 640], [s.w('smokestack') + 0.2, 1300], [n + 1.1, 890], [n + 2.2, 850], [s.b + 0.8, 880]]), // erst zum Buch, dann zum Schornstein, dann bleibt sie dazwischen in der Luft
      lockt: [s2(lin(s.w('the order') - 0.2, s.w('the order') + 0.4, t)), s2(lin(s.w('smokestack') - 0.2, s.w('smokestack') + 0.4, t))],
    });
  };

  return [
    { id: R('That leaves the question'), draw: tri, out: (next, s) => lachenwisch({ von: (t) => { const [x, y, z] = imBild(triCam(t, s), 0.9, LACHE[0], LACHE[1]); return [x, y, LACHE[2] * z, LACHE[3]]; }, lead: 0.5, dur: 1.15, sinkt: 60, kante: '#ffe6b0' }) },
    { id: R('So stand at an intersection'), draw: kreuz, out: buswisch },
    { id: R('The light turns green'), draw: rad, out: (next, s) => portal({ A: (t) => feld(radCam(t, s), 1, [NAH.x + radWeg(t, nahLos(s), 1500) - 0.312 * NAH.l, NAH.y - 0.072 * NAH.l, 0.144 * NAH.l, 0.144 * NAH.l]), B: (t) => feld(zapfCam(t, next.s), 1, [ZIFFERBLATT[0], ZIFFERBLATT[1], 2 * ZIFFERBLATT[2], 2 * ZIFFERBLATT[2]]), lead: 0.55, dur: 1.15, rad: 1 }) },
    { id: R('There are so many'), draw: zapf, out: schwenk({ dy: 1, lead: 0.55, dur: 1.2, saum: 420 }) },
    { id: R('And for more than two'), draw: bahn, out: (next, s) => schwenk({
      dx: 1, lead: 0.5, dur: 1.4, saum: 460,
      bruecke: (ctx, u, a, b, t) => { // die flache Linie läuft über den Bordstein hinaus und ist der Draht
        const [px, py] = bahnort(CO2, 1);
        const [x0, y0] = imBild(bahnCam(t, s), 1, px, py);
        const [x1, y1] = imBild(wegCam(t, next.s), 1, LEITUNG.masten[0], LEITUNG.boden - 626);
        const an = lin(0, 0.12, u) * (1 - lin(0.86, 1, u));
        strich(ctx, draht([x0 + a[0] + 150, y0 + a[1]], [x1 + b[0], y1 + b[1]], 40), rgba('#ffecc4', an), mix(26, 8, s2(u)));
      },
    }) },
    { id: R('But follow the power line'), draw: mit(weg, 'weg', [1100, 480, 900], '#f0eaf2', '#8a82ba'), out: (next, s) => schwenk({ dx: -1, lead: 0.4, dur: 1.2, saum: 620 }) },
    { id: R('The quiet car'), draw: enden, out: schwenk({ dy: -1, lead: 0.55, dur: 1.2, saum: 560 }) },
    { id: R('And almost a third'), draw: mit(torte, 'torte', [900, 460, 900], '#f0eaf2', '#8a82ba'), out: wolkenwisch() },
    { id: R("Claude doesn't talk"), draw: mit(kai, 'kai', [900, 470, 900], '#f2f0f6', '#8a8ac0'), out: schwenk({ dx: 1, lead: 0.45, dur: 1.25, saum: 420 }) },
    { id: R('The money and the orders'), draw: mit(tor, 'tor', [1200, 480, 900], '#f4eef0', '#8a82ba'), out: drehwisch({ um: [2060, 1170], von: Math.PI, bis: 1.5 * Math.PI, balken: (c, l) => schlagbaum(c, l, 96), lead: 0.5, dur: 1.1 }) },
    { id: R("Listen to what it isn't"), draw: mit(kontor, 'theke', [1050, 500, 900], '#ece6ee', '#7a74b0'), out: schwenk({ dx: 1, lead: 0.5, dur: 1.25, wand: ['#3a2a5c', '#c08478', '#f0b48c'], breit: 120 }) },
  ];
};
