// Film #130, Station B: „Claude found a picture for it.“ bis „So where does that one in ten come from?“
import {
  bk, clamp, glide, H, kf, lin, mix, openInto, osc, q4, ring, s2, spoken, W,
} from '../../../../bausatz/index.mjs';
import { zeilen } from '../lib/zeichen.mjs';
import { aufWanne, ORT, wannenbild } from '../lib/wanne.mjs';
import { portal } from '../lib/s4b_teile.mjs';
import { lachenwisch, schwenk } from '../lib/s5b_teile.mjs';
import { flutwisch, staubwisch, tapetenwisch } from '../lib/s6_teile.mjs';
import * as B from '../lib/s1b_teile.mjs';

const { auf, sanft } = B;

export default (T) => {
  const R = zeilen(T);
  /** Mehrere Zeilen teilen ein Bild: a und b gelten dann für die ganze Spanne, w und we suchen ab ihrer ersten Zeile */
  const spanne = (von, bis) => (s) => { const a = s.r(R(von)); return { ...s, a, b: s.e(R(bis)), w: (p) => T.G(p, 0, a - 0.05), we: (p) => T.GE(p, 0, a - 0.05) }; };
  const amRad = spanne('Now turn the tap', 'It feels like progress');
  const nachts = spanne('One night you notice', 'It sounds finished');
  const amWerk = spanne('Astra was paying', 'Astra saw it, too');
  const anWand = spanne('"Building clean power', 'And later');

  /** 0..1 solange jemand redet */
  const spricht = (t, von, bis) => sanft(t, von - 0.08, von + 0.12) * (1 - sanft(t, bis - 0.1, bis + 0.25));

  // ── 1.39 · Licht: die Scheibe über dem Wasser · riesig: der dunkle See · ohne Ton: jemand spiegelt sich, wir steigen ──
  const seeCam = (t, s) => { const a = s.r(R('Claude found a picture')); return { x: 0, y: mix(0, -34, sanft(t, a + 0.3, a + 2.3)), z: 1 }; };
  const see = (ctx, t, s) => { const a = s.r(R('Claude found a picture')); B.see(ctx, t, seeCam(t, s), { redet: sanft(t, a - 0.05, a + 0.15) * (1 - sanft(t, a + 1.2, a + 1.5)), zeigt: sanft(t, a + 0.35, a + 0.95) }); };

  // ── 1.40, 1.41 · Licht: der Mond hinter dir · riesig: die Wanne, höher als die Berge · ohne Ton: der See war das Wasser in einer Badewanne ──
  // CLAUDE steht noch da, wo er eben am Ufer stand: es ist der hintere Rand der Wanne. Punkt KIRAND liegt am Anfang genau auf seinem Platz in see()
  const KIRAND = [720, 298, 78];
  const wanneCam = (t, s) => {
    const a = s.r(R('Think of a bathtub'));
    const u = q4(lin(a - 0.12, a + 0.95, t));
    const nah = B.SEE.ki[2] / KIRAND[2];
    const spaet = sanft(t, a + 1.1, a + 4.6);
    const z = Math.exp(mix(Math.log(nah), Math.log(0.93), u)) * mix(1, 1.09, spaet);
    // sein Platz auf dem Schirm wandert von der Stelle im See an die Stelle im ganzen Bild
    const c0 = [KIRAND[0] - W / 2 - (B.SEE.ki[0] - W / 2) / nah, KIRAND[1] - H / 2 - (B.SEE.ki[1] - seeCam(t, s).y - H / 2) / nah];
    const v = (nah / z - 1) / (nah / 0.93 - 1); // so bleibt die Fahrt auf einer Linie
    return { x: mix(c0[0], 0, clamp(u >= 1 ? 1 : v)) + mix(0, -30, spaet), y: mix(c0[1], -6, clamp(u >= 1 ? 1 : v)) + mix(0, 14, spaet), z };
  };
  const wanne = (ctx, t, s) => {
    const zeile = R('The tub is the air');
    const w = (wort) => s.w(wort);
    wannenbild(ctx, t, wanneCam(t, s), {
      spiegel: mix(0.8, 1.5, sanft(t, s.r(zeile) + 0.4, s.r(zeile) + 1.4)),
      wolken: sanft(t, s.r(R('Think of a bathtub')) + 0.3, s.r(R('Think of a bathtub')) + 1.4),
      hinten: (c) => { // CLAUDE auf dem hinteren Rand, zeigt auf das Wasser
        const [x, y] = [(KIRAND[0] - ORT.x) / ORT.b * 1000, (KIRAND[1] - ORT.y) / ORT.b * 1000];
        B.kiArme(c, 'claude', x, y, KIRAND[2] / ORT.b * 1000, { t, nod: -0.45, turn: 0.35, tilt: 0.05, talk: spricht(t, s.r(zeile), s.r(zeile) + 2.6), l: 1, r: 0.6, rechts: B.ARM.tief, glow: 0.7 });
      },
      auf: (c, m) => {
        aufWanne(c, m, 'THE TUB = THE AIR', { tief: 126, share: t < s.r(zeile) - 0.1 ? 0 : lin(w('tub') - 0.1, w('air') + 0.3, t) });
        aufWanne(c, m, 'THE WATER = CO2', { tief: 212, share: t < s.r(zeile) ? 0 : lin(w('water') - 0.1, w('water') + 0.85, t) });
      },
    });
  };

  // ── 1.42 · Licht: Mond von rechts, warme Fenster · riesig: das Rohr · ohne Ton: Fabrik, Auto, Herd, Schiff drücken Rauch hinein, unten kommt Wasser heraus ──
  const rohrCam = (t, s) => ({ x: mix(150, 20, sanft(t, s.a - 0.4, s.b + 0.5)), y: mix(-30, 24, sanft(t, s.a, s.b + 0.5)), z: mix(1.02, 1.1, lin(s.a - 0.4, s.b + 0.5, t)) });
  const rohr = (ctx, t, s) => B.rohrbild(ctx, t, rohrCam(t, s), {});

  // ── 1.43, 1.44, 1.46 · Licht: der Mond links · riesig: Hahn und Rad, du stemmst dich dagegen · ohne Ton: du drehst, der Strahl wird dünn; später ganz zu ──
  const radCam = (t, s0, s = amRad(s0)) => ({ x: mix(-70, 30, sanft(t, s.a - 0.5, s.b + 0.5)), y: mix(-10, -34, sanft(t, s.a - 0.5, s.b + 0.5)), z: mix(1.03, 1.1, lin(s.a - 0.5, s.b + 0.5, t)) });
  const rad = (ctx, t, s0, s = amRad(s0)) => {
    const a = s.r(R('Now turn the tap'));
    const zug = sanft(t, a + 0.15, a + 1.0) * 0.5 + sanft(t, a + 1.0, a + 1.75) * 0.5;
    const weg = sanft(t, s.r(R('It feels like progress')) - 0.05, s.r(R('It feels like progress')) + 0.65);
    B.radbild(ctx, t, radCam(t, s), { dreh: 5 - 2.5 * zug, strahl: mix(1, 0.42, zug), stemmt: Math.sin(Math.PI * lin(a, a + 1.9, t)) * 1.4, zurueck: weg, klopft: sanft(t, s.r(R('It feels like progress')) + 0.5, s.r(R('It feels like progress')) + 1.0) });
  };
  const zuCam = (t, s) => ({ x: mix(40, -30, lin(s.a - 0.6, s.b + 0.5, t)), y: -84, z: mix(1.14, 1.19, lin(s.a - 0.6, s.b + 0.5, t)) });
  const zu = (ctx, t, s) => {
    const w = s.w('shut');
    const zug = sanft(t, s.a - 0.1, w + 0.22);
    const schlag = t > w + 0.2 ? Math.exp(-(t - w - 0.2) * 9) * Math.sin((t - w - 0.2) * 38) : 0;
    B.radbild(ctx, t, zuCam(t, s), { dreh: 2.5 - 2.5 * zug + 0.05 * schlag, strahl: 0.42 * (1 - sanft(t, s.a, w + 0.24)), stemmt: 1.5 * Math.sin(Math.PI * lin(s.a - 0.3, w + 0.6, t)), tropf: sanft(t, w + 0.4, w + 0.9), ruhig: sanft(t, w + 0.2, w + 1.0) });
  };

  // ── 1.45 · Licht: weiß auf den Fliesen · riesig: die Schrift an der Wand · ohne Ton: das Wasser steigt trotzdem und schluckt den Satz ──
  const latteCam = (t, s) => ({ x: mix(-26, 34, lin(s.a - 0.5, s.b + 0.5, t)), y: mix(26, 0, sanft(t, s.a - 0.5, s.b)), z: mix(1.0, 1.05, lin(s.a - 0.5, s.b + 0.5, t)) });
  const lattePegel = (t, s) => mix(930, 512, sanft(t, s.w('half') - 0.6, s.b + 0.35, (u) => 0.5 * u + 0.5 * s2(u)));
  const latte = (ctx, t, s) => B.messlatte(ctx, t, latteCam(t, s), {
    pegel: lattePegel(t, s), strahl: 0.42, redet: spricht(t, s.w('half'), s.we('bath')), zeigt: sanft(t, s.w('half') - 0.5, s.w('half') + 0.1), schaut: sanft(t, s.w('fills') - 0.1, s.w('fills') + 0.4),
    share: [t < s.w('half') - 0.45 ? 0 : lin(s.w('half') - 0.4, s.we('tap') - 0.1, t), t < s.w('still') - 0.2 ? 0 : lin(s.w('still') - 0.15, s.we('bath') - 0.1, t)],
  });

  // ── 1.47 · Licht: das Gold selbst · riesig: das Rad als Gefäß · ohne Ton: die Hälfte des Geldes läuft in den Hahn ──
  const goldCam = (t, s) => ({ x: mix(150, -30, sanft(t, s.a - 0.3, s.a + 2.2)), y: mix(-10, 24, sanft(t, s.a, s.b)), z: mix(1.12, 1.0, sanft(t, s.a - 0.3, s.a + 2.4)) * mix(1, 1.04, lin(s.a, s.b + 0.5, t)) });
  const goldWerte = (t, s) => {
    const share = s.w('biggest');
    const halb = s.w('half');
    return { gekippt: sanft(t, share - 0.55, share + 0.25), fliesst: 1.25 * lin(share - 0.05, share + 0.95, t), fuell: 0.5 * sanft(t, share + 0.7, halb + 0.85), worte: sanft(t, halb - 0.15, halb + 0.35), dreh: 0.3 + 0.05 * Math.sin(t * 0.8) };
  };
  const gold = (ctx, t, s) => B.goldbild(ctx, t, goldCam(t, s), goldWerte(t, s));

  // ── 1.48 · Licht: der Mond links, dann jede Terrasse · riesig: der Berg · ohne Ton: vier Arten Strom gehen eine nach der anderen an ──
  const terCam = (t, s) => ({ x: mix(-60, 60, sanft(t, s.a - 0.4, s.b)), y: mix(120, 6, sanft(t, s.a + 1.2, s.w('nuclear') + 0.4)), z: mix(1.12, 0.96, sanft(t, s.a, s.b - 0.6)) });
  const terrassen = (ctx, t, s) => {
    const zeit = ['sun', 'wind', 'water', 'nuclear'].map((w) => s.w(w));
    B.terrassen(ctx, t, terCam(t, s), { an: (i) => sanft(t, zeit[i] - 0.15, zeit[i] + 0.45), strom: sanft(t, zeit[0], zeit[0] + 1) });
  };

  // ── 1.49 · Licht: die Lampe der Garage, unten die Flamme · riesig: der Schnitt durchs Haus · ohne Ton: Stecker rastet ein, die Flamme wird ein Lüfter ──
  const hausCam = (t, s) => { const u = sanft(t, s.w('furnace') - 0.75, s.w('furnace') + 0.45, q4); return { x: mix(mix(-60, 10, lin(s.a - 0.6, s.w('furnace'), t)), 30, u), y: mix(-120, 730, u), z: mix(1.02, 1.08, lin(s.a, s.b + 0.5, t)) }; };
  const haus = (ctx, t, s) => {
    const k = s.w('basement');
    B.hausschnitt(ctx, t, hausCam(t, s), { ein: q4(lin(s.w('car') - 0.45, s.w('car') + 0.12, t)), flamme: 1 - sanft(t, k - 0.35, k + 0.1), luefter: sanft(t, k, k + 0.4) });
  };

  // ── 1.50, 1.51 · Licht: Laterne und Mond von rechts · riesig: die Katze · ohne Ton: ein Auto gleitet vorbei, erst danach merkt sie es ──
  const strCam = (t, s0, s = nachts(s0)) => ({ x: mix(-40, 60, lin(s.a - 0.6, s.b + 0.5, t)), y: mix(-6, 10, sanft(t, s.a, s.b)), z: mix(1.0, 1.09, lin(s.a - 0.6, s.b + 0.5, t)) });
  const strasse = (ctx, t, s0, s = nachts(s0)) => {
    const a = s.r(R('One night you notice'));
    const u = lin(a - 0.1, a + 2.7, t);
    const fertig = s.r(R('It sounds finished'));
    B.strassenbild(ctx, t, strCam(t, s), { wagen: mix(-760, 2900, u), weg: 3660 * u, laub: sanft(t, a + 0.9, a + 1.7) * (1 - 0.8 * sanft(t, a + 2.2, a + 4)), kopf: sanft(t, a + 1.75, a + 2.2) * (1 - sanft(t, fertig + 0.35, fertig + 1.15)), dreht: sanft(t, a + 2.4, a + 2.9) });
  };

  // ── 1.52 · Licht: hinter dem Bogen · riesig: die drei Schirme · ohne Ton: die Pläne wandern weiter, in einem ist ein Loch ──
  const schCam = (t, s) => { const u = sanft(t, s.w('Gemini') - 0.2, s.w('hole') + 0.2); return { x: mix(mix(-24, 24, lin(s.a, s.b, t)), 60, u), y: mix(0, 46, u), z: mix(1.0, 1.16, u) * mix(1, 1.03, lin(s.w('hole'), s.b + 0.6, t)) }; };
  const schirme = (ctx, t, s) => B.schirme(ctx, t, schCam(t, s), { auf: mix(0.9, 1, sanft(t, s.a - 0.3, s.a + 0.7)), wandern: lin(s.w('read') - 0.2, s.we('plans') + 0.15, t), redet: spricht(t, s.w('Gemini'), s.we('Astra')), hoch: sanft(t, s.w('Gemini') - 0.1, s.w('hole') - 0.05), scheint: sanft(t, s.w('hole') - 0.25, s.w('hole') + 0.25) });

  // ── 1.53, 1.54 · Licht: fahler Dunst hinter dem Werk · riesig: die neuen Windräder vorn · ohne Ton: das alte Werk raucht einfach weiter ──
  const werkCam = (t, s0, s = amWerk(s0)) => { const u = sanft(t, s.w('nothing') - 0.2, s.w('nothing') + 1.5); return { x: mix(mix(-70, -30, lin(s.a - 0.6, s.a + 2, t)), 70, u) + 40 * sanft(t, s.b - 1.6, s.b), y: mix(10, -20, u), z: mix(1.0, 1.16, u) }; };
  const werk = (ctx, t, s0, s = amWerk(s0)) => B.werkblick(ctx, t, werkCam(t, s), { kommt: lin(s.w('early') - 0.75, s.r(R('Astra saw it, too')) + 0.35, t), sieht: sanft(t, s.r(R('Astra saw it, too')) + 0.2, s.r(R('Astra saw it, too')) + 0.65), zeigt: sanft(t, s.w('early') + 0.6, s.w('early') + 1.1) });

  // ── 1.55, 1.56 · Licht: streift die Ziegel von links · riesig: die Mauer · ohne Ton: der Eintrag steht dort wie alte Reklame, darunter wird frisch weitergemalt ──
  const mauerCam = (t, s0, s = anWand(s0)) => ({ x: mix(-10, 14, lin(s.a - 0.5, s.b + 0.5, t)), y: mix(-26, -14, sanft(t, s.w('later') - 0.6, s.w('later') + 0.9)), z: mix(1.0, 1.035, lin(s.a - 0.5, s.b + 0.5, t)) });
  const mauer = (ctx, t, s0, s = anWand(s0)) => {
    const zug = (von, bis) => lin(von, bis, t);
    // der Pinsel fährt durchgehend: Zeile malen, zum nächsten Zeilenanfang schwenken, weiter
    const [m0, n1] = [s.w('paid') - 0.15, s.w('without') + 0.02];
    const m1 = Math.min(m0 + 1.5, n1 - 0.4); const [m2, m3, m4] = [n1 + 0.95, n1 + 1.28, n1 + 1.95];
    const spaet = s.w('later');
    B.brandmauer(ctx, t, mauerCam(t, s), {
      redet: Math.max(spricht(t, s.w('Building clean'), s.we('coal plant')), spricht(t, s.w('paid') - 0.1, s.we('coal plants'))), zeigt: sanft(t, s.a - 0.3, s.a + 0.2) * (1 - sanft(t, spaet - 0.1, spaet + 0.5)), hebt: sanft(t, spaet - 0.1, spaet + 0.75),
      pinsel: { da: sanft(t, m0 - 0.5, m0) * (1 - sanft(t, m4 + 0.02, m4 + 0.5)), zeile: sanft(t, m1, n1) + sanft(t, m2, m3), malt: t < m4 ? 1 : 0 },
      alt: [zug(s.a - 0.05, s.we('power') + 0.05), zug(s.w('necessarily') - 0.45, s.we('close') + 0.05), zug(s.w('single') - 0.3, s.we('plant') + 0.05)],
      neu: [zug(m0, m1), zug(n1, m2), zug(m3, m4)],
    });
  };

  // ── 1.57 · Licht: der goldene Topf · riesig: der Topf über dem Werk · ohne Ton: eine zweite, schmale Rinne läuft bis vors Tor ──
  const rinCam = (t, s) => ({ x: mix(170, -130, sanft(t, s.a - 0.2, s.b - 0.2)), y: mix(-60, 60, sanft(t, s.a - 0.2, s.b - 0.2)), z: mix(1.12, 1.18, lin(s.a - 0.5, s.b + 0.5, t)) });
  const rinne = (ctx, t, s) => B.rinnenbild(ctx, t, rinCam(t, s), { u: sanft(t, s.a + 0.2, s.w('well') - 0.05), an: sanft(t, s.w('well') - 0.1, s.w('well') + 0.45), redet: 0, zeigt: sanft(t, s.w('close') - 0.4, s.w('close') + 0.2) });

  // ── 1.58, 1.59 · Licht: von links oben auf dem Messing · riesig: Rad und Fäuste · ohne Ton: jemand hält genau diesen Hahn, und das bist du ──
  const griff = spanne('But somewhere', "Say it's yours");
  const haende = (ctx, t, s0, s = griff(s0)) => {
    const du = s.r(R("Say it's yours"));
    const u = sanft(t, du - 0.15, du + 1.05);
    B.haendeAmRad(ctx, t, { x: mix(-24, 18, lin(s.a - 0.5, s.b + 0.5, t)), y: mix(-176, 40, u), z: mix(mix(1.62, 1.54, lin(s.a - 0.5, du, t)), 1.0, u) }, { ruck: 0.035 * Math.sin((t - s.a) * 1.5) + 0.05 * sanft(t, s.w('job') - 0.2, s.w('job') + 0.5) });
  };

  // ── 1.60 · Licht: die Lampe über dir · riesig: der Kühlturm im Fenster · ohne Ton: alle hier tragen denselben Helm ──
  const pause = (ctx, t, s) => B.pausenraum(ctx, t, { x: mix(-90, 90, lin(s.a - 0.6, s.b + 0.5, t)), y: 10, z: mix(1.14, 1.02, sanft(t, s.a - 0.4, s.b)) }, { schicht: lin(s.a - 0.2, s.b - 0.9, t) });

  // ── 1.61 · Licht: die Torlampen, die Scheinwerfer · riesig: das Tor · ohne Ton: ein Wagen, ein Schild, du stehst dahinter ──
  const tor = (ctx, t, s) => {
    const h = s.w('shut');
    const an = q4(lin(h - 0.75, h - 0.05, t));
    const nach = Math.max(0, t - h + 0.05);
    const u = sanft(t, h - 0.3, s.b + 0.2);
    B.werkstor(ctx, t, { x: mix(-50, 0, sanft(t, s.a - 0.4, h)), y: mix(8, -20, u), z: mix(1.0, 1.14, u) }, { wagen: lin(s.a - 0.9, s.w('buy') + 0.1, t), kommt: lin(s.w('somebody') - 0.3, h - 0.7, t), haengt: an, schwung: an >= 1 ? 0.1 * Math.exp(-nach * 1.7) * Math.sin(nach * 7) : 0, nach: an >= 1 ? nach : 0 });
  };

  // ── 1.62 bis 1.64 · Licht: CLAUDE wirft es auf den Hof · riesig: die Felder · ohne Ton: Vertrag, Helm, und erst dann rollt das Tor zu ──
  const hof = spanne("Claude's plan has a rule", 'Only then does the gate');
  const felder = (ctx, t, s0, s = hof(s0)) => {
    const zu = s.r(R('Only then does the gate'));
    const v1 = s.w('contract');
    const h1 = s.w('first pick');
    const S = B.hofS(sanft(t, h1 - 0.5, zu + 0.9));
    const weg = [[s.a - 1, -3.5], [v1 + 0.45, -3.5], [h1 + 0.15, -1.75], [h1 + 1.0, -1.75], [zu + 0.95, 7.45]];
    const x = glide(t, weg);
    const tempo = (glide(t + 0.05, weg) - glide(t - 0.05, weg)) / 0.1;
    B.felderbild(ctx, t, S, {
      an: (i) => sanft(t, [s.w('rule') - 0.2, s.w('rule') + 0.15, s.w('rule') + 0.55][i], [s.w('rule') + 0.3, s.w('rule') + 0.65, s.w('rule') + 1.15][i]),
      licht: sanft(t, s.w('rule') - 0.55, s.w('rule') - 0.05), redet: spricht(t, s.w('rule') - 0.4, s.w('new jobs')), blick: mix(-0.6, mix(0, 0.6, sanft(t, zu - 0.2, zu + 0.8)), sanft(t, h1 - 0.5, h1)), zeigt: sanft(t, v1 - 0.6, v1 - 0.1) * (1 - sanft(t, h1 + 0.9, zu + 0.2)), vertrag: lin(v1 - 0.75, v1, t), name: lin(v1 + 0.05, v1 + 0.55, t), helme: sanft(t, h1 - 0.75, h1 - 0.2), greift: lin(h1 + 0.2, h1 + 0.6, t), zu: sanft(t, zu + 0.45, zu + 1.55),
      du: { x, z: 0.9, ph: (x + 3.5) / (0.6 * 1.75), amp: clamp(Math.abs(tempo) / 1.6), arm: t > h1 - 0.1 && t < h1 + 0.7 ? 'open' : 'down', act: 0.8 },
    });
  };

  // ── 1.65 · Licht: links im Dunst · riesig: der Tropfen · ohne Ton: im Tropfen steht eine Kuh, im nächsten ein Betonmischer ──
  const letzte = (ctx, t, s) => {
    const [kuh, beton] = [s.w('farms'), s.w('cement')];
    const los = beton - 0.42;
    B.letzteTropfen(ctx, t, { x: mix(-26, 26, lin(s.a - 0.5, s.b + 0.5, t)), y: 0, z: mix(1.08, 1.02, lin(s.a - 0.5, s.b + 0.5, t)) }, { eins: t > los + 0.6 ? 0 : mix(0.16, 1, sanft(t, s.w('drips') - 0.75, kuh - 0.1)), faellt1: 3400 * Math.max(0, t - los) ** 2, zwei: sanft(t, los + 0.05, beton + 0.45) });
  };

  // ── 1.66 · Licht: von der Oberfläche, deine Lampe · riesig: Stöpsel und Kette · ohne Ton: du suchst unten nach dem Abfluss ──
  const boden = (ctx, t, s) => { const x = mix(330, 850, sanft(t, s.a - 0.5, s.b - 0.3, (u) => 0.6 * u + 0.4 * s2(u))); B.wannenboden(ctx, t, { x: mix(-90, 70, sanft(t, s.a - 0.4, s.b + 0.4)), y: 0, z: mix(1.02, 1.1, lin(s.a - 0.5, s.b + 0.5, t)) }, { x, ph: x / (0.6 * 330), amp: 1 - sanft(t, s.b - 0.6, s.b - 0.3), licht: sanft(t, s.a, s.a + 0.5) }); };

  // ── 1.67 · Licht: Mond links · riesig: die Bäume · ohne Ton: der Wald trinkt aus der Wanne und wird grün, die Säge bleibt liegen ──
  const wald = (ctx, t, s) => B.waldbild(ctx, t, { x: mix(-50, 50, lin(s.a - 0.5, s.b + 0.5, t)), y: mix(60, -10, sanft(t, s.a - 0.2, s.b)), z: mix(1.12, 1.03, sanft(t, s.a - 0.3, s.b)) }, { satt: sanft(t, s.a + 0.2, s.b - 0.2) });

  // ── 1.68 · Licht: links im Dunst · riesig: die Fächer in der Wannenwand · ohne Ton: Luft wird Stein, zuletzt die Abgase des ersten Autos ──
  const faecher = (ctx, t, s) => {
    const alt = s.w('very first');
    const tempo = sanft(t, s.w('machines') - 0.3, s.w('machines') + 1.2);
    const v = t < s.w('machines') - 0.3 ? 0 : (t - s.w('machines') + 0.3 - 0.6 * tempo);
    B.faecherwand(ctx, t, { x: mix(120, -40, sanft(t, s.w('straight') - 0.8, alt + 0.2)) + mix(-12, 12, lin(s.a, s.b, t)), y: mix(30, -10, sanft(t, s.a, alt)), z: mix(1.12, 1.02, sanft(t, s.w('pull'), alt)) }, { laeuft: tempo, dreh: v * 2.6 * tempo, alt: lin(alt - 1.5, s.b + 0.45, t) });
  };

  // ── 1.69, 1.70 · Licht: die Glut am Horizont · riesig: die Wanne im Schnitt · ohne Ton: ein Tropfen herein, einer hinaus, die Linie steht, die Glut wächst nicht mehr ──
  const stand = spanne('Once as much goes out', 'The Earth stops getting');
  const querCam = (t, s0, s = stand(s0)) => ({ x: mix(-20, 14, lin(s.a - 0.5, s.b + 0.5, t)), y: mix(4, -18, sanft(t, s.r(R('The Earth stops getting')) - 0.3, s.b)), z: mix(1.07, 0.96, lin(s.a - 0.6, s.b + 0.6, t)) });
  const quer = (ctx, t, s0, s = stand(s0)) => {
    const [aus, ein, halt] = [s.w('out'), s.w('drips'), s.w('stops')];
    const heiss = s.w('hotter');
    const takt = 1.9;
    const fall = (los) => { if (t < los) return -1; const v = (t - los) / 0.62; return t < halt ? v : ((t - los) % takt) / 0.62; };
    B.schnittbild(ctx, t, querCam(t, s), { wasser: 0.56 + 0.06 * lin(s.a - 0.5, halt + 0.1, t) ** 0.8, raus: fall(aus - 0.2), rein: fall(ein - 0.2), still: sanft(t, halt - 0.1, halt + 0.5), glut: mix(0.35, 0.82, lin(s.a - 0.5, heiss - 0.3, t)) + 0.05 * Math.sin(t * 3) * (1 - sanft(t, heiss - 0.4, heiss)) - 0.12 * sanft(t, heiss, heiss + 0.8) });
  };

  // ── 1.71, 1.72 · Licht: eine Schreibtischlampe · riesig: der leere Saal · ohne Ton: die Wanne war ein Blatt Papier, es liegt vor einem leeren Stuhl ──
  const papier = spanne("That's not just a picture", 'Michael Mann, a climate');
  const saalCam = (t, s0, s = papier(s0)) => { const u = sanft(t, s.r(R('Michael Mann, a climate')) - 0.1, s.w('Congress') - 0.4); return { x: mix(0, 0, u), y: mix(-20, 0, u), z: mix(mix(1.1, 1.14, lin(s.a, s.a + 2, t)), 1.0, u) }; };
  const saal = (ctx, t, s0, s = papier(s0)) => { const m = s.r(R('Michael Mann, a climate')); B.saal(ctx, t, saalCam(t, s), { hoch: 1 - q4(lin(m + 0.05, m + 1.5, t)), licht: 0.85 + 0.15 * sanft(t, m, m + 1), rahmen: lin(s.w('Congress') + 0.1, s.w('same thing') + 0.2, t) }); };

  // ── 1.74 bis 1.79 · Licht: der erste Schimmer von links unten · riesig: dein Handrücken · ohne Ton: vier Zeichen, dann passt alles auf eine Hand und deckt das Werk zu ──
  const plan = spanne('Protect people', 'It fits on the back');
  const STARTS = ['Protect people', 'Stop the leaks', 'Shut the tap', 'Catch the last drips'];
  const GROSS = 2650;
  const handOrt = (t, s0, s = plan(s0)) => {
    const los = STARTS.map((z) => s.r(R(z)));
    const alles = s.r(R("That's the whole plan"));
    const ab = s.r(R('It fits on the back'));
    // Mitte des gerade geschriebenen Zeichens auf (900, 600)
    const ziel = B.ZEICHEN.map((name) => { const [zx, zy] = B.zeichenOrt(name, 0, 0, GROSS, -7); const o = B.planOrt(0, 0, GROSS, -7); return [930 - mix(o.x, zx, 0.4), 590 - mix(o.y, zy, 0.4)]; });
    const px = glide(t, los.flatMap((a, i) => [[a + (i ? 0.25 : -0.5), ziel[i][0]], [a + 0.72, ziel[i][0] - 8]]));
    const py = glide(t, los.flatMap((a, i) => [[a + (i ? 0.25 : -0.5), ziel[i][1]], [a + 0.72, ziel[i][1] - 6]]));
    const u1 = sanft(t, alles - 0.25, alles + 0.75, q4);
    const u2 = sanft(t, ab - 0.1, ab + 1.25);
    const g = Math.exp(mix(mix(Math.log(GROSS), Math.log(1750), u1), Math.log(900), u2));
    return [mix(mix(px, 960, u1), 830, u2), mix(mix(py, 500, u1), 560, u2) + 6 * Math.sin(t * 1.3), g, mix(mix(-7, -5, u1), 4, u2) + 0.5 * Math.sin(t * 0.9)];
  };
  const hand = (ctx, t, s0, s = plan(s0)) => {
    const los = STARTS.map((z) => s.r(R(z)));
    const ab = s.r(R('It fits on the back'));
    const ort = handOrt(t, s);
    B.himmelhinten(ctx, t, { stadt: sanft(t, ab - 0.1, ab + 1.2) });
    const wer = los.findLastIndex((a) => t >= a + 0.14);
    B.planhand(ctx, t, ort, {
      u: los.map((a) => lin(a + 0.14, a + 0.98, t)), nass: los.map((a, i) => 1 - sanft(t, los[3] + 1.2 + i * 0.12, los[3] + 2.2 + i * 0.12)),
      feder: Math.max(0, wer), weiter: wer >= 0 && wer < 3 ? sanft(t, los[wer] + 0.98, los[wer + 1] + 0.14) : 0, hoch: sanft(t, los[3] + 1.05, los[3] + 1.5),
    });
  };

  // ── 1.80 · Licht: der goldene Tropfen · riesig: die Wand mit zehn Hähnen · ohne Ton: hinter dem fertigen Plan hängt noch immer die eine Chance ──
  const letzteHand = (t, s) => [mix(560, 520, lin(s.a - 0.6, s.b + 0.6, t)), 700 + 5 * Math.sin(t * 1.2), 760, mix(4, -6, lin(s.a - 0.6, s.b + 0.6, t))];
  const haehne = (ctx, t, s) => { B.zehnHaehne(ctx, { t, glut: 0.85 + 0.15 * sanft(t, s.w('one in ten') - 0.1, s.w('one in ten') + 0.4), zittern: 1 }); B.planhand(ctx, t, letzteHand(t, s)); };

  return [
    { id: R('Claude found a picture'), draw: see, out: B.auftauchen({ lead: 0.62, dur: 0.7 }) },
    { id: R('Think of a bathtub'), draw: wanne },
    { id: R('The tub is the air'), draw: wanne, out: (next, s) => portal({ A: (t) => B.muendungFeld(wanneCam(t, s)), B: () => [960, 540, 1920, 1080], lead: 0.6, dur: 1.15, rad: 0.5 }) },
    { id: R('Everything we burn'), draw: B.gedimmt(rohr, 0.05), out: schwenk({ dx: -1, dy: 0, lead: 0.55, dur: 1.15, wand: ['#3a2418', P_G, '#8a5a20'], breit: 70 }) },
    { id: R('Now turn the tap'), draw: rad },
    { id: R('It feels like progress'), draw: rad, out: schwenk({ dy: 1, lead: 0.5, dur: 1.15, saum: 420 }) },
    { id: R('But Claude says'), draw: B.gedimmt(latte, 0.12), out: schwenk({ dy: -1, lead: 0.4, dur: 1.0, saum: 420 }) },
    { id: R('It has to be shut'), draw: zu, out: (next, s) => B.radkippt({ radA: (t) => B.radKreis(zuCam(t, s)), radB: (t) => { const [x, y, w] = B.feld(goldCam(t, next.s), 1, [B.GROSSRAD[0], B.GROSSRAD[1], B.GROSSRAD[2], 1]); return [x, y, w]; }, dreh: (t) => 0.3 + 0.05 * Math.sin(t * 0.8), hinten: (c, t) => B.goldbild(c, t, goldCam(t, next.s), { ...goldWerte(t, next.s), rad: false }) }) },
    { id: R('So this is where the biggest'), draw: gold, out: (next, s) => B.speichenwisch({ um: [B.GROSSRAD[0], B.GROSSRAD[1]], von: 0.3 - 1.2, bis: 0.3 - 1.2 + 2 * Math.PI, balken: B.speichenbalken, lead: 0.5, dur: 1.2 }) },
    { id: R('You make electricity'), draw: B.gedimmt(terrassen, 0.08), out: schwenk({ dx: 1, lead: 0.6, dur: 1.2, saum: 460 }) },
    { id: R('Then you plug in'), draw: B.gedimmt(haus, 0.08), out: (next, s) => portal({ A: (t) => B.feld(hausCam(t, s), 1, B.HAUSKABEL.fenster), B: () => [960, 540, 1920, 1080], lead: 0.5, dur: 1.15, rad: 0.04 }) },
    { id: R('One night you notice'), draw: B.gedimmt(strasse, 0.05) },
    { id: R('It sounds finished'), draw: B.gedimmt(strasse, 0.05), out: tapetenwisch(0.4, 1.1, 6) },
    { id: R('But then the three'), draw: B.gedimmt(schirme, 0.16), out: (next, s) => portal({ A: (t) => B.lochFeld(schCam(t, s)), B: () => [960, 540, 2000, 1800], lead: 0.5, dur: 1.2, rad: 1 }) },
    { id: R('Astra was paying'), draw: werk },
    { id: R('Astra saw it, too'), draw: werk, out: (next, s) => portal({ A: (t) => B.werkMauer(werkCam(t, s)), B: () => [960, 540, 1920, 1080], lead: 0.45, dur: 1.1, rad: 0.02 }) },
    { id: R('"Building clean power'), draw: B.gedimmt(mauer, 0.07) },
    { id: R('And later'), draw: B.gedimmt(mauer, 0.07), out: staubwisch({ key: 'B rauch', farben: ['#6a62a0', '#b9aed4', '#2c2a66'], lead: 0.5, dur: 1.1 }) },
    { id: R('Now Astra pays'), draw: rinne, out: lachenwisch({ von: (t) => { const k = 1.18; return [960 + (690 - 960 + 130) * k, 540 + (846 - 540 - 60) * k, 110, 0.2]; }, lead: 0.5, dur: 1.1, kante: '#ffe9b0' }) },
    { id: R('But somewhere'), draw: B.gedimmt(haende, 0.04) },
    { id: R("Say it's yours"), draw: B.gedimmt(haende, 0.04), out: schwenk({ dx: 1, lead: 0.4, dur: 1.05, saum: 520 }) },
    { id: R('You work at the coal'), draw: B.gedimmt(pause, 0.07), out: schwenk({ dx: 1, lead: 0.5, dur: 1.15, wand: ['#4a3f74', '#b0a0c0', '#2a2464'], breit: 120 }) },
    { id: R('Now somebody wants'), draw: tor },
    // Werbepause 1: harter Schnitt, das Schild am Tor reimt sich auf das mittlere Feld
    { id: R("Claude's plan has a rule"), pre: T.G("Claude's plan has a rule") - T.MR(1), draw: B.gedimmt(felder, 0.16) },
    { id: R('First, you get a contract'), draw: B.gedimmt(felder, 0.16) },
    { id: R('Only then does the gate'), draw: B.gedimmt(felder, 0.16), out: schwenk({ dy: 1, lead: 0.5, dur: 1.1, wand: null, saum: 380 }) },
    { id: R('And a little still drips'), draw: letzte, out: flutwisch(0.45, 1.15) },
    { id: R('So something has to'), draw: boden, out: schwenk({ dy: -1, lead: 0.5, dur: 1.2, saum: 460 }) },
    { id: R('Forests do it'), draw: wald, out: schwenk({ dx: 1, lead: 0.5, dur: 1.15, wand: ['#54467c', '#c4b0c8', '#2a2464'], breit: 150 }) },
    { id: R('Later, machines'), draw: B.gedimmt(faecher, 0.1), out: (next, s) => B.speichenwisch({ um: [960 + (B.FAECHER2[0][0] - 960 + 40) * 1.02, 540 + (B.FAECHER2[0][1] - 540 + 10) * 1.02], von: -1.6, bis: -1.6 + 2 * Math.PI, balken: B.fluegelbalken, lead: 0.4, dur: 1.15 }) },
    { id: R('Once as much goes out'), draw: quer },
    { id: R('The Earth stops getting'), draw: quer, out: (next, s) => portal({ A: () => [960, 540, 1920, 1080], B: (t) => B.blattFeld(saalCam(t, next.s)), lead: 0.4, dur: 1.15, rad: 0 }) },
    { id: R("That's not just a picture"), draw: saal },
    { id: R('Michael Mann, a climate'), draw: saal, out: openInto(B.RAHMEN) },
    { id: R('Protect people'), draw: hand, screen: B.FILMBILD },
    { id: R('Stop the leaks'), draw: hand },
    { id: R('Shut the tap'), draw: hand },
    { id: R('Catch the last drips'), draw: hand },
    { id: R("That's the whole plan"), draw: hand },
    { id: R('It fits on the back'), draw: hand, out: (next, s) => B.hinterDerHand((t) => handOrt(t, s), (t) => letzteHand(t, next.s), { hinten: (c, t) => B.himmelhinten(c, t, { stadt: 1 }), vorn: (c, t) => B.zehnHaehne(c, { t, glut: 0.85, zittern: 1 }) }) },
    { id: R('So where does that one'), draw: haehne, out: B.nahtBC(letzteHand) },
  ];
};
const P_G = '#e8b04a';
