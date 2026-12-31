// Film #130, Station E, Teil 1: „That lesson came from somebody who doubted the machines.“ bis „But is it enough for a whole town?“
import {
  at, bk, clamp, form, glide, H, halo, kf, layer, lin, LOOK, mix, mixHex, morph, osc, P, q4, resample, rgba, ring, rrPts, s2, scaled, scrawl, sh, spoken, stage, trace, type, W, words, xo,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, makeThing, mixPose, POSE, space, turnedBody } from '../../../../bausatz/hands.mjs';
import { zeilen } from '../lib/zeichen.mjs';
import {
  ANZEIGE, australienbild, bastelbild, BUND, hofbild, kabel, KABELX, maschinenbild, SPINNE, bleistift, BOGEN, DU_ZEILE, feld, freieZeile, heftraum, imBild, KNOPF, MODELL, papierwanne, platteFeld, portal, solarmeer, strich, stufe, uhrFeld, wannenUmriss, zaehlerbild, ZIMMER,
  zimmermittag, hausbild, HAUS, torbild, DRUEBEN, AUFNAEHER, werkshof, feldRect, LAMPE,
} from '../lib/s4b_teile.mjs';

/** 0..1 von a bis b, sanft an beiden Enden */
const fahrt = (t, a, b, e = q4) => e(lin(a, b, t));

export default (T) => {
  const R = zeilen(T);

  // ── 4.24, 4.25 · Licht: das offene Heft · riesig: die Seiten werden Wände · ohne Ton: jemand schreibt eine Lehre, dann schreiben alle ──
  const heftCam = (t, s) => {
    const kanal = s.r(R('This channel wants'));
    return { x: glide(t, [[s.a + 0.2, 0], [kanal + 1.4, 60], [kanal + 3.4, 60], [s.b + 1, 10]]), y: mix(0, -8, lin(s.a, s.b, t)), z: kf(t, [[s.a + 0.2, 1.0], [kanal + 1.5, 1.1, s2], [kanal + 3.3, 1.0, s2], [s.b + 1, 1.12, s2]]) };
  };
  const heft = (ctx, t, s) => {
    const w = s.w('turn out well');
    const mehr = s.w('many more');
    heftraum(ctx, t, heftCam(t, s), {
      erste: s2(lin(s.w('came from') - 0.2, s.we('doubted') + 0.2, t)),
      puls: Math.sin(Math.PI * lin(s.w('superintelligence') - 0.1, s.we('superintelligence') + 0.4, t)),
      hoert: s2(lin(s.w('came from') - 0.1, s.w('came from') + 0.5, t)),
      gross: fahrt(t, w - 0.15, w + 1.45),
      leute: (i) => {
        const los = w + 0.55 + [0.5, 0.25, 0.1, 0, 0.15, 0.32, 0.55][i];
        const da = lin(los, los + 1.55, t);
        const arm = s2(lin(los + 1.4, los + 1.85, t));
        return [da, arm, lin(Math.max(los + 1.7, mehr - 0.35), s.b + 0.3, t)];
      },
    });
  };

  // ── 4.26 bis 4.28 · Licht: warmer Fleck auf dem Papier · riesig: Stift und Hand · ohne Ton: eine freie Zeile, du füllst sie, sie wird der Knopf ──
  const zeileCam = (t, s) => ({ x: mix(-46, 46, lin(s.a - 0.6, s.b, t)), y: mix(-14, 12, lin(s.a - 0.6, s.b, t)), z: mix(1.0, 1.09, lin(s.a - 0.6, s.b, t)) });
  const stiftDing = makeThing({ long: 760, hold: [0, 0] }, () => {});
  const zeileBild = (ctx, t, s) => {
    const cam = zeileCam(t, s);
    const gut = s.w('Good');
    const sub = s.w('Subscribe');
    const [vonW, bisW] = [sub - 0.3, sub + 0.86];
    const knopf = s2(lin(bisW - 0.02, bisW + 0.4, t));
    const druck = t - (s.we('along') + 0.12);
    const gedrueckt = Math.exp(-((druck / 0.09) ** 2));
    freieZeile(ctx, t, cam, { schein: 0.7 + 0.3 * Math.sin(t * 1.6) * (1 - knopf) });
    layer(ctx, cam, 1, (c) => {
      const [kx, ky, kw, kh] = KNOPF;
      if (knopf > 0) {
        c.save();
        c.translate(kx, ky + 6 * gedrueckt);
        const g = (0.86 + 0.14 * bk(lin(0, 1, knopf))) * (1 - 0.035 * gedrueckt);
        c.scale(g, g);
        form(c, (q) => q.roundRect(-kw / 2 + 10, -kh / 2 + 20 - 10 * gedrueckt, kw, kh, kh / 2), rgba('#5a4030', 0.42 * knopf));
        c.globalAlpha *= clamp(knopf * 1.6);
        form(c, (q) => q.roundRect(-kw / 2, -kh / 2, kw, kh, kh / 2), P.g2, sh(-kw * 0.3, -kh / 2, -kw * 0.2, kh * 0.4, P.g0, 0.85), sh(0, kh * 0.62, 0, -kh * 0.1, P.g3, 0.9));
        c.restore();
      }
      const spur = [0.02, 0.05, 0.08, 0.11].map((d) => scrawl(c, 'subscribe', 596, 498, 78, { u: lin(vonW, bisW, t - d), lw: 0.17, a: 0 }));
      const spitze = [0, 1].map((k) => spur.reduce((q, v) => q + v[k], 0) / spur.length); // der Stift gleitet, er springt nicht zum i-Punkt
      scrawl(c, 'subscribe', 596, 498, 78, { u: lin(vonW, bisW, t), color: '#2a2456', lw: 0.17, a: 1 - s2(lin(0, 0.45, knopf)) });
      type(c, 'SUBSCRIBE', kx, ky + 45 + 6 * gedrueckt, { size: 136, align: 'center', sp: 5, color: '#2a2150', a: s2(lin(0.5, 1, knopf)) });
      // Stift und Hand
      const liegt = { x: 1010, y: 742, a: 0.1 };
      const nehmen = s2(lin(gut - 0.05, gut + 0.24, t));
      const hin = s2(lin(gut - 0.62, gut - 0.02, t));
      const zurZeile = s2(lin(gut + 0.2, vonW, t));
      const weg = s2(lin(bisW + 0.05, bisW + 0.5, t));
      const spitzeZiel = t < vonW ? [596, 498] : spitze;
      let px = mix(liegt.x, spitzeZiel[0], zurZeile);
      let py = mix(liegt.y, spitzeZiel[1], zurZeile) - 60 * Math.sin(Math.PI * zurZeile);
      let winkel = mix(liegt.a, 0.72, Math.max(0.35 * nehmen, zurZeile));
      // danach hebt sich die Hand vom Papier und tippt den Knopf an
      const tippen = s2(lin(druck < 0 ? -0.36 : 0.3, druck < 0 ? 0 : 0.05, druck));
      px = mix(px, mix(1420, 1290, tippen), weg);
      py = mix(py, mix(690, 520, tippen), weg);
      winkel = mix(winkel, 0.8, weg);
      const schatten = 26 + 30 * Math.sin(Math.PI * zurZeile) + 40 * weg * (1 - tippen);
      const lang = 760;
      c.save();
      c.translate(px + schatten * 0.5, py + schatten);
      c.rotate(winkel);
      form(c, [[10, -4], [120, -20], [lang, -20], [lang, 20], [120, 20]], rgba('#5a4058', 0.34));
      c.restore();
      const griff = 250; // so weit hinter der Spitze fasst sie zu
      const [gx, gy] = [px + Math.cos(winkel) * griff, py + Math.sin(winkel) * griff];
      const opt = { look: LOOK.yellow, pose: mixPose(POSE.relaxed, POSE.pinch3, nehmen), yaw: 100, pitch: -10, roll: -48, l: 0.9, r: 0.2, top: 0.6, t };
      const griffAt = handAt(0, 0, 620, opt).grip;
      const [hx, hy] = [mix(gx + 560, gx, hin) - griffAt.x, mix(gy + 620, gy, hin) - griffAt.y];
      const zeigeStift = () => {
        c.save();
        c.translate(px, py);
        c.rotate(winkel);
        bleistift(c, lang, 46);
        c.restore();
      };
      if (hin > 0) {
        hand(c, hx, hy, 620, { ...opt, only: 'behind' });
        zeigeStift();
        hand(c, hx, hy, 620, { ...opt, only: 'before' });
      } else zeigeStift();
    });
  };

  // ── 4.29 bis 4.31 · Licht: Fenster, dann die Taschenlampe · riesig: der Schatten der Wanne · ohne Ton: ein Papiermodell, angeleuchtet wie im Film ──
  const modellCam = (t, s) => {
    const licht = s.w('I will share');
    return { x: glide(t, [[s.a - 0.6, -40], [licht, 10], [s.r(R('The waitlist is', 1)), 60], [s.b + 0.8, 150]]), y: glide(t, [[s.a - 0.6, 40], [licht, 10], [s.b + 0.8, -30]]), z: glide(t, [[s.a - 0.6, 1.14], [licht, 1.07], [s.b + 0.8, 1.03]]) };
  };
  const lampeDing = makeThing({ long: 980, hold: [0, 0] }, (c, { tilt, turn, light, shade }) => {
    const v = space({ tilt, turn });
    turnedBody(c, v, [[-380, 62], [330, 62]], { colours: ['#2f3f8c', '#8fa4ee', '#141a4c'], light, shade });
    turnedBody(c, v, [[330, 66], [400, 112], [540, 122]], { colours: ['#d79f38', '#ffe9a6', '#7a5222'], light, shade, end: ['#fffbe2', '#fffbe2', '#feeaa8'] });
  });
  const modell = (ctx, t, s, extra = {}) => {
    const licht = s.w('I will share');
    const zettelT = s.w('waitlist');
    bastelbild(ctx, t, modellCam(t, s), {
      nacht: s2(lin(licht - 0.12, licht + 0.3, t)),
      strahl: s2(lin(s.w('share my') - 0.04, s.w('share my') + 0.14, t)) * (0.96 + 0.04 * Math.sin(t * 9)),
      hand: s2(lin(licht - 0.62, licht + 0.12, t)),
      blatt: t - zettelT + 0.3,
      handBild: (c, [x, y]) => {
        const opt = { look: LOOK.yellow, side: 'left', pose: POSE.knife, yaw: 6, roll: -48, l: 0.9, r: 0.1, top: 0.4, t };
        const g = handAt(0, 0, 380, opt).grip;
        hand(c, x + 176 - g.x, y + 118 - g.y, 380, { ...opt, holds: lampeDing.held() });
      },
      ...extra,
    });
  };
  /** Die Heftseite sinkt als Bogen Papier auf die Dielen, der Knopf richtet sich auf und wird die Wanne */
  const seiteFaellt = (next) => ({
    k: 'fn', lead: 0.62, dur: 1.25,
    fn(ctx, u, before, after, t, s) {
      const [cam, nach] = [zeileCam(t, s), modellCam(t, next.s)];
      const fall = q4(lin(0, 0.86, u));
      const auf = s2(lin(0.12, 0.9, u));
      const bogen = resample(BOGEN.map(([x, y]) => imBild(nach, 1, x, y).slice(0, 2)), 120);
      const voll = resample([[-80, -80], [W + 80, -80], [W + 80, H + 80], [-80, H + 80]], 120);
      modell(ctx, t, next.s, { wanne: u >= 1, bogen: u >= 1 });
      const umriss = morph(voll, bogen, fall);
      ctx.save();
      ctx.beginPath();
      trace(ctx, umriss);
      ctx.clip();
      const v = s2(lin(0.12, 0.6, u));
      before(ctx);
      form(ctx, umriss, rgba('#f0e6cf', v), sh(1240, 0, 700, 0, '#c5ac9c', 0.7 * v), sh(900, 900, 900, 780, '#f7eddb', 0.6 * v));
      ctx.restore();
      const da = s2(lin(0.8, 0.98, u));
      if (da > 0) { // Schere und Reste liegen auf dem Bogen, sobald er liegt
        ctx.save();
        ctx.globalAlpha *= da;
        modell(ctx, t, next.s, { wanne: false, bogen: true });
        ctx.restore();
      }
      if (u > 0) {
        const [kx, ky, kz] = imBild(cam, 1, KNOPF[0], KNOPF[1]);
        const [mx, my, mz] = imBild(nach, 1, MODELL.x, MODELL.y);
        const von = rrPts(kx - (KNOPF[2] * kz) / 2, ky - (KNOPF[3] * kz) / 2, KNOPF[2] * kz, KNOPF[3] * kz, (KNOPF[3] * kz) / 2 - 1, 160);
        const zu = wannenUmriss(mx, my, MODELL.b * mz, 160);
        const koerper = morph(von, zu, auf).map(([x, y]) => [x, y - 90 * Math.sin(Math.PI * auf)]);
        const fest = lin(0.66, 0.95, u);
        const farbe = stufe(P.g2, '#efe6d6', lin(0.1, 0.6, u));
        const bei = lin(0, 0.12, u);
        if (fest < 1) form(ctx, koerper, rgba(farbe, bei), sh(kx - 420, 0, kx + 100, 0, stufe(P.g0, '#fffaf0', auf), 0.8 * bei), sh(kx + 420, 0, kx + 60, 0, stufe(P.g3, '#a79fb4', auf), 0.7 * bei));
        if (u < 0.3) type(ctx, 'SUBSCRIBE', kx, ky + 45 * kz - 90 * Math.sin(Math.PI * auf), { size: 136 * kz, align: 'center', sp: 5, color: '#2a2150', a: bei * (1 - s2(lin(0.06, 0.3, u))) });
        if (fest > 0) {
          form(ctx, (q) => q.ellipse(...imBild(nach, 1, MODELL.x + 90, 812).slice(0, 2), 330 * mz, 30 * mz, 0, 0, 7), rgba('#2a1f4a', 0.55 * s2(fest) * (1 - da)));
          ctx.save();
          ctx.globalAlpha *= s2(fest);
          scaled(ctx, mx, my - 90 * Math.sin(Math.PI * auf), mz, (c) => papierwanne(c, 0, 0, MODELL.b, { licht: -1, hell: 1 }));
          ctx.restore();
        }
      }
    },
  });

  // ── 4.32, 4.33 · Licht: Mittagssonne durch die Jalousie · riesig: der Wäscheberg, aus der Höhe der Katze · ohne Ton: jemand wartet, dass es zwölf wird ──
  const zimmerS = (t, s) => {
    const runter = s.r(R('There\'s a pile of laundry')) - 0.35;
    const u = fahrt(t, runter, runter + 2.1);
    const vor = lin(s.a - 0.6, runter + 1, t);
    const nach = s2(lin(runter + 1.6, s.b + 0.9, t));
    return stage({ x: mix(mix(-1.0, -0.5, vor), 0.28, u) + 0.12 * nach, h: mix(mix(1.62, 1.5, vor), 0.3, u), d: Math.exp(mix(Math.log(mix(4.5, 3.9, vor)), Math.log(1.32), u)) - 0.22 * nach, yh: mix(mix(500, 520, vor), 660, u) });
  };
  const zimmer = (ctx, t, s) => zimmermittag(ctx, t, zimmerS(t, s), { uhr: s2(lin(s.w('clock') + 0.22, s.w('clock') + 0.52, t)) });
  /** Der Zettel an der Wand ist das Fenster: Seine Schriftzeilen werden Lamellen */
  const ZETTELMITTE = [1500, 278, 470, 290];

  // ── 4.34 · Licht: Sonne von links oben · riesig: der Zähler · ohne Ton: 0.00, gratis von 12 bis 3 ──
  const zaehlerCam = (t, s) => ({ x: mix(80, -70, lin(s.a - 0.6, s.b + 0.6, t)), y: mix(-30, 24, lin(s.a - 0.6, s.b + 0.6, t)), z: mix(1.02, 1.12, lin(s.a - 0.6, s.b + 0.6, t)) });
  const zaehler = (ctx, t, s) => {
    const null0 = s.w('nothing');
    const rest = Math.max(0, null0 + 0.12 - t);
    zaehlerbild(ctx, t, zaehlerCam(t, s), {
      preis: 0.42 * rest ** 1.7,
      dreht: 9 - 2.6 * Math.max(0, null0 + 0.5 - t) ** 1.6,
      stunden: lin(s.w('three hours') - 0.05, s.w('three hours') + 0.4, t),
      frei: xo(lin(s.w('power costs') + 0.25, s.w('power costs') + 0.8, t)),
    });
  };

  // ── 4.35 · WOW · Licht: die hohe Sonne · riesig: das Meer aus Platten bis zum Horizont · ohne Ton: Dächer machen Gold, es fließt durch die Straßen ──
  const meerS = (t, s) => {
    const u = fahrt(t, s.a - 0.5, s.w('panels') + 0.35, s2);
    const v = lin(s.a, s.b + 0.6, t);
    return stage({ x: mix(0.4, -2.2, v), h: Math.exp(mix(Math.log(5.6), Math.log(23), u)) + 4 * v, d: mix(3.4, 17, u) - 5 * v, yh: mix(150, 330, u), f: 1500 });
  };
  const meer = (ctx, t, s) => {
    const welle = s.w('solar') - 0.35;
    solarmeer(ctx, t, meerS(t, s), {
      kipp: (X, Z) => s2(lin(0, 0.75, t - welle - Z * 0.0145 - Math.abs(X) * 0.006)),
      fluss: Math.max(0, t - s.w('pouring')),
      voll: s2(lin(s.w('pouring') - 0.1, s.w('electricity') + 0.5, t)),
      sonne: 0.9 + 0.1 * Math.sin(t * 1.3),
    });
  };

  // ── 4.36 bis 4.38 · Licht: das Zimmer hinter dem Bullauge · riesig: die Trommel um uns herum · ohne Ton: waschen, spülen, laden ──
  const rundCam = (t, s) => ({ x: mix(-40, 40, lin(s.a - 0.6, s.b + 0.6, t)), y: mix(-20, 20, lin(s.a - 0.6, s.b + 0.6, t)), z: kf(t, [[s.a - 0.6, 1.0], [s.r(R('Then the dishwasher')), 1.1, s2], [s.b + 0.6, 1.0, s2]]) });
  const maschinen = (ctx, t, s) => {
    const spuel = s.r(R('Then the dishwasher'));
    const tel = s.r(R('Then every phone'));
    maschinenbild(ctx, t, rundCam(t, s), {
      m1: lin(spuel - 0.42, spuel + 0.36, t),
      m2: lin(tel - 0.42, tel + 0.42, t),
      winkel: glide(t, [[s.a - 0.7, 0], [s.w('goes on') - 0.3, 0.7], [spuel, 2.6], [tel - 0.42, 2 * Math.PI], [tel + 0.42, 3 * Math.PI]]),
      von: 2 * Math.PI,
      wurf: t - s.a - 0.16,
      telefon: (i) => lin(tel + 0.3 + i * 0.17, tel + 0.92 + i * 0.17, t),
    });
  };

  // ── 4.39 · Licht: die drei Gegenden · riesig: der Schlüsselbund vor uns · ohne Ton: Teile Australiens, auch für Mieter ──
  const ozCam = (t, s) => ({ x: mix(-70, 70, lin(s.a - 0.6, s.b + 0.6, t)), y: mix(20, -14, lin(s.a - 0.6, s.b + 0.6, t)), z: mix(1.0, 1.1, lin(s.a - 0.6, s.b + 0.6, t)) });
  const oz = (ctx, t, s) => australienbild(ctx, t, ozCam(t, s), {
    an: (i) => bk(lin(0, 0.62, t - (s.w('Australia') + [0, 0.5, 0.95][i]))),
    schluessel: t - (s.w('even if') - 0.12),
  });
  /** Wir folgen dem Kabel der Leiste nach unten, es liegt am Rand der See weiter */
  const amKabel = (next) => ({
    k: 'fn', lead: 0.55, dur: 1.15,
    fn(ctx, u, before, after, t, s) {
      const q = q4(u) * H;
      const [a, b] = [rundCam(t, s), ozCam(t, next.s)];
      for (const [malen, dy, y0] of [[before, -q, -q], [after, H - q, H - q]]) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, y0, W, H);
        ctx.clip();
        ctx.translate(0, dy);
        malen(ctx);
        ctx.restore();
      }
      if (q > 1 && q < H - 1) {
        const [x1, y1] = imBild(a, 1, KABELX, 960);
        const [x2, y2] = imBild(b, 1, KABELX - 6, 60);
        form(ctx, [[0, H - q - 26], [W, H - q - 26], [W, H - q], [0, H - q]], rgba('#3a1f3c', 0.6 * lin(0, 120, q) * lin(H, H - 120, q)));
        kabel(ctx, [[x1, y1 - q], [mix(x1, x2, 0.33), mix(y1, y2 + H, 0.33) - q], [mix(x1, x2, 0.66), mix(y1, y2 + H, 0.66) - q], [x2, y2 + H - q]]);
      }
    },
  });

  // ── 4.40 bis 4.42 · Licht: letzte Sonne, dann die Glühbirne · riesig: die Wäschespinne von unten · ohne Ton: trockene Hemden, jemand hat einfach die Wäsche gemacht ──
  const hofS = (t, s) => {
    const [nie, wer] = [s.r(R('Nobody became')), s.r(R('Somebody did'))];
    return stage({ x: glide(t, [[s.a - 0.6, -0.5], [nie - 0.2, 0.35], [nie + 1.6, 1.15], [wer + 0.8, 0.75], [s.b + 0.8, 0.9]]), h: glide(t, [[s.a - 0.6, 0.85], [nie + 1.2, 1.1], [s.b + 0.8, 0.8]]), d: glide(t, [[s.a - 0.6, 6.6], [nie + 1.4, 5.4], [s.b + 0.8, 6.3]]), yh: 690, f: 1700 });
  };
  const hof = (ctx, t, s) => {
    const [nie, wer] = [s.r(R('Nobody became')), s.r(R('Somebody did'))];
    const los = nie - 0.75;
    hofbild(ctx, t, hofS(t, s), {
      dreh: 0.3 + 0.62 * (t - s.a),
      weg: (i) => lin(los + i * 0.17, los + i * 0.17 + 0.55, t),
      korb: lin(los + 0.4, los + 2.4, t),
      geh: 1.25 * Math.max(0, t - (wer - 0.35)) * lin(wer - 0.35, wer + 0.2, t),
      amp: s2(lin(wer - 0.35, wer - 0.1, t)),
      licht: s2(lin(s.w('better person') - 0.06, s.w('better person') + 0.16, t)),
      dunkel: s2(lin(nie, wer + 0.8, t)),
    });
  };

  // ── 4.43, 4.44 · Licht: der Mittagsbogen, dann der Tank im Keller · riesig: der Bogen über dem Haus · ohne Ton: Dach macht Strom, Zaun teilt ihn, Keller hebt ihn für die Nacht auf ──
  const hausCam = (t, s) => {
    const [dach, teil, akku, nacht] = [s.w('panels on your'), s.w('shared with'), s.w('battery'), s.r(R('Then the sun works'))];
    const z = kf(t, [[s.a - 0.6, 1.0], [dach - 0.9, 1.04, s2], [dach + 0.8, 1.26, s2], [teil + 0.9, 1.02, s2], [akku + 0.6, 1.42, s2], [nacht - 0.2, 1.46, s2], [nacht + 1.7, 2.35, s2], [s.b + 0.8, 2.5, s2]]);
    const x = glide(t, [[s.a - 0.6, -30], [dach - 0.6, 0], [dach + 0.8, 40], [teil + 1, 60], [akku + 0.6, 0], [nacht + 1.7, -56], [s.b + 0.8, -66]]);
    const y = glide(t, [[s.a - 0.6, 0], [dach - 0.6, 0], [dach + 0.8, -60], [teil + 1, 0], [akku + 0.6, 170], [nacht, 180], [nacht + 1.7, -4], [s.b + 0.8, -14]]);
    return { x, y, z };
  };
  const hausSzene = (ctx, t, s) => {
    const [mid, gem, dach, teil, akku, nacht] = [s.w('midday'), s.w('Gemini'), s.w('panels on your'), s.w('shared with'), s.w('battery'), s.w('night')];
    hausbild(ctx, t, hausCam(t, s), {
      bogen: lin(s.a - 0.3, mid + 0.2, t),
      mittag: s2(lin(mid - 0.05, mid + 0.7, t)),
      sonne: mix(0.44, 1.02, s2(lin(s.a, nacht + 0.5, t)) * 0.35 + 0.65 * lin(akku - 0.6, nacht + 0.3, t) ** 1.6),
      cl: s2(lin(s.a - 0.1, s.a + 0.4, t)),
      ge: s2(lin(gem - 0.12, gem + 0.4, t)),
      clRede: s2(lin(s.a - 0.1, s.a + 0.35, t)) * (1 - s2(lin(gem - 0.55, gem - 0.1, t))),
      geRede: s2(lin(gem - 0.1, gem + 0.35, t)) * (1 - s2(lin(akku + 0.2, akku + 0.8, t))),
      offen: (i) => s2(lin(0, 0.5, t - (dach - 0.12 + (i % 6) * 0.09 + (i > 5 ? 0.16 : 0)))),
      leitung: (i) => s2(lin(0, 0.85, t - (teil - 0.1 + [0.12, 0, 0.62, 0.75][i]))),
      tank: 0.12 * s2(lin(dach + 0.6, teil, t)) + 0.88 * s2(lin(akku - 0.35, nacht + 0.55, t)),
      nacht: s2(lin(akku + 0.35, nacht + 0.75, t)),
    });
  };

  // ── 4.45 bis 4.47 · Licht: das eine Fenster drüben, sein Weg über das Wasser · riesig: das Werkstor · ohne Ton: ein sauberer Overall hängt am Tor, MY JOB ──
  const torCam = (t, s) => {
    const [wasch, was, schluss] = [s.r(R('A cheap wash')), s.r(R('What good is it')), s.w('closing')];
    return {
      x: glide(t, [[s.a - 0.6, -90], [s.a + 1.2, -40], [wasch + 0.2, 180], [was + 0.8, 268], [schluss, 262], [s.b + 0.6, 270]]),
      y: glide(t, [[s.a - 0.6, 0], [s.a + 1.2, 0], [wasch + 0.2, 0], [was + 0.8, -104], [schluss, -100], [s.b + 0.6, -100]]),
      z: kf(t, [[s.a - 0.6, 1.0], [s.a + 1.4, 1.05, s2], [wasch + 0.3, 1.22, s2], [was + 0.9, 2.1, s2], [schluss, 2.0, s2], [s.b + 0.6, 2.3, s2]]),
    };
  };
  const tor = (ctx, t, s) => {
    const [was, job] = [s.r(R('What good is it')), s.w('my job')];
    torbild(ctx, t, torCam(t, s), {
      schein: s2(lin(s.a + 0.2, s.w('coal') + 0.2, t)),
      vertrag: lin(was - 0.1, was + 0.55, t),
      dreh: fahrt(t, job - 0.75, job + 0.12, s2),
      name: 1,
    });
  };

  // ── 4.48 bis 4.50 · Licht: heller Mittag · riesig: das Tal mit der ganzen Stadt · winzig: dein Feld · ohne Ton: drei Felder, du im ersten, dahinter alle anderen ──
  const hofkamera = (t, s) => {
    const weit = s.r(R('But is it enough'));
    const u = s2(lin(weit - 0.75, s.T.MR(4) + 0.35, t));
    const vor = s2(lin(s.a - 0.6, weit - 0.4, t));
    return stage({ x: mix(mix(-2.7, 0, vor), 3, u), h: Math.exp(mix(Math.log(mix(5.4, 6.4, vor)), Math.log(36.5), u)), d: Math.exp(mix(Math.log(mix(7.6, 10.4, vor)), Math.log(92), u)), yh: mix(mix(-560, -420, vor), 250, u), f: 1700 });
  };
  const felder = (ctx, t, s) => {
    const [vertrag, wahl, gut] = [s.w('contract'), s.w('first pick'), s.r(R('That\'s good for you'))];
    const los = gut - 1.35;
    const g = lin(los, gut + 0.25, t);
    const X = mix(-9.4, -4.4, g);
    werkshof(ctx, t, hofkamera(t, s), {
      an: (i) => s2(lin(0, 0.35, t - [vertrag - 0.05, wahl, s.w('new jobs') - 0.1][i])),
      du: { x: X, z: -0.9, ph: (X + 9.4) / (0.6 * 1.75), amp: 1 - s2(lin(gut + 0.1, gut + 0.42, t)), dreh: lin(gut + 0.42, gut + 0.95, t) },
    });
  };

  return [
    { id: R('That lesson came from'), draw: heft, out: (next, s) => portal({ A: (t) => feld(heftCam(t, s), 1, DU_ZEILE), B: (t) => feld(zeileCam(t, next.s), 1, [960, 474, 1600, 185]), lead: 0.62, dur: 1.1 }) },
    { id: R('Got doubts of your own'), draw: zeileBild, out: seiteFaellt },
    { id: R('Want to learn how films', 1), draw: modell, out: (next, s) => portal({
      A: (t) => feld(modellCam(t, s), 0.62, ZETTELMITTE),
      B: (t) => { const S = zimmerS(t, next.s); const [x, y, w, h] = ZIMMER.fenster; const [px, py] = S.pt(x + w / 2, y + h / 2, ZIMMER.wand); const k = S.k(ZIMMER.wand); return [px, py, w * k, h * k]; },
      lead: 0.6, dur: 1.2, rad: 0.02, kante: '#fff4dc',
    }) },
    { id: R('It\'s noon'), draw: zimmer, out: (next, s) => portal({ A: (t) => uhrFeld(zimmerS(t, s)), B: (t) => feld(zaehlerCam(t, next.s), 1, ANZEIGE), lead: 0.55, dur: 1.15, rad: 0.12 }) },
    { id: R('Because now, for three hours'), draw: zaehler, out: (next, s) => portal({ A: (t) => feld(zaehlerCam(t, s), 1, ANZEIGE), B: (t) => platteFeld(meerS(t, next.s), 0, 0), lead: 0.42, dur: 1.1, rad: 0.04 }) },
    { id: R('The sun is high'), draw: meer, out: (next, s) => portal({ A: (t) => { const S = meerS(t, s); return [1110, S.yh - 215, 156, 156]; }, B: (t) => feld(rundCam(t, next.s), 0.7, [960, 500, 584, 584]), lead: 0.6, dur: 1.15, rad: 1, kante: '#fffbe2' }) },
    { id: R('So the washing machine'), draw: maschinen, out: amKabel },
    { id: R('In parts of Australia'), draw: oz, out: (next, s) => portal({ A: (t) => feld(ozCam(t, s), 1.25, BUND), B: (t) => { const S = hofS(t, next.s); const [x, y] = S.pt(0, SPINNE.mast, 0); const k = S.k(0); return [x, y + 0.35 * k, 3.4 * k, 1.5 * k]; }, lead: 0.6, dur: 1.15, rad: 0.4 }) },
    { id: R('By evening'), draw: hof, out: (next, s) => portal({
      A: (t) => { const S = hofS(t, s); const [x, y] = S.pt(...LAMPE); const k = S.k(LAMPE[2]); return [x, y, 0.17 * k, 0.17 * k]; },
      B: (t) => feld(hausCam(t, next.s), 0.8, [960 - 700 * Math.cos(Math.PI * 0.44), 660 - 510 * Math.sin(Math.PI * 0.44), 124, 124]), lead: 0.6, dur: 1.15, rad: 1, kante: '#fffbe2',
    }) },
    { id: R('Claude wants midday'), draw: hausSzene, out: (next, s) => portal({ A: (t) => feld(hausCam(t, s), 1, HAUS.fenster), B: (t) => feld(torCam(t, next.s), 0.45, DRUEBEN), lead: 0.6, dur: 1.3, rad: 0.02 }) },
    { id: R('But try telling that'), draw: tor, out: (next, s) => portal({ A: (t) => feld(torCam(t, s), 1, AUFNAEHER), B: (t) => feldRect(hofkamera(t, next.s), 0), lead: 0.5, dur: 1.1, rad: 0.06 }) },
    { id: R('There\'s the contract'), draw: felder }, // harter Schnitt an der Werbepause MR 4
  ];
};
