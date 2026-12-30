// Film #130, Station D, Teil 2: Akt 4 von „So a plan that needs billions of saints …“ bis „… the easy way has to be the cheaper way, too.“ (4.01 bis 4.23)
import {
  at, bk, clamp, form, glide, H, kf, lin, mix, P, q4, rgba, ring, s2, sh, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { LOOK } from '../../../../bausatz/index.mjs';
import { zeilen } from '../lib/zeichen.mjs';
import { feld, imBild, kasten, nahtDE, portal, strich } from '../lib/s4b_teile.mjs';
import { drehwisch, schwenk } from '../lib/s5b_teile.mjs';
import { klipp, sanft } from '../lib/s3_teile.mjs';
import * as B from '../lib/brief.mjs';
import * as D from '../lib/s4a_teile.mjs';

export default (T) => {
  const R = zeilen(T);

  // ── 4.01 · Licht: das Fenster hinten · riesig: die Kirche · winzig: ein einziger Heiliger · ohne Ton: unzählige leere Nischen, eine besetzt ──
  const kirchSt = (t, s) => D.kirchS(sanft(t, s.a + 0.75, s.b + 0.9));
  const kirchBild = (ctx, t, s) => D.kirche(ctx, t, kirchSt(t, s), { schein: 0.6 + 0.4 * sanft(t, s.w('saints') - 0.3, s.w('saints') + 0.3) });

  // ── 4.02 · Licht: Morgen auf der Wand · riesig: die Wand aus Briefkästen · ohne Ton: einer geht pfeifend vorbei, die Post kommt an ──
  const postX = (t, s) => mix(-90, 1760, lin(s.a + 0.1, s.b + 0.5, t));
  const fachCam = (t, s) => ({ x: mix(-10, 26, lin(s.a, s.b, t)), y: mix(0, -18, sanft(t, s.a + 0.5, s.b)), z: mix(1, 1.07, sanft(t, s.a + 0.6, s.b + 0.6)) });
  const fachBild = (ctx, t, s) => D.fachwand(ctx, t, fachCam(t, s), { x: postX(t, s), geht: 1, post: (i) => { const los = lin(-90, 1760, i * 240 + 20) * (s.b + 0.4 - s.a) + s.a + 0.1; return lin(los, los + 0.7, t); } });

  // ── 4.03 bis 4.08 · DER BRIEF · Licht: durch die offene Haustür · riesig: das Blatt · ohne Ton: aus Zeilen werden Halme, unten eine Linie zum Abschneiden ──
  const briefZeit = (s) => ({ firma: s.r(R("It's from your power")), start: s.r(R('Starting next month')), kostet: s.r(R('It costs a little')), nein: s.r(R("If you don't want it")), ende: s.r(R("You'll decide on")) });
  const mattenP = (t, s) => {
    const z = briefZeit(s);
    const { schnitt } = B.BLATT;
    const weg = sanft(t, z.ende + 0.55, z.ende + 1.55);
    const greift = sanft(t, z.ende - 0.35, z.ende + 0.45);
    const kommt = sanft(t, z.nein + 0.1, z.nein + 1.0);
    const auf = 0.34 + 0.1 * Math.sin(t * 3.4) * (1 - greift);
    const sx = mix(mix(-1250, -740, kommt), 1500, weg);
    const neigt = -0.8 * sanft(t, z.ende + 0.4, z.ende + 1.1);
    const sy = schnitt + 210 * Math.sin(Math.PI * 0.5 * weg);
    const blattY = glide(t, [[z.firma, 56], [z.kostet - 0.5, 40], [z.kostet + 0.35, -430], [z.nein - 0.15, -440], [z.nein + 0.75, -596], [s.b + 1, -610]]);
    return {
      da: 1 - (1 - lin(s.a - 0.2, s.a + 0.55, t)) ** 3, offen: lin(z.firma - 0.2, z.firma + 0.7, t), blattY,
      titel1: at(t, s.w('Starting') - 0.1, 0.4), titel2: at(t, s.w('green electricity') - 0.15, 0.5), halme: lin(s.w('green electricity') - 0.1, s.w('green electricity') + 1.3, t),
      balken: at(t, z.kostet - 0.05, 0.6), mehr: at(t, s.w('little more') - 0.05, 0.5), nein: at(t, s.w('tell us') - 0.35, 0.45),
      schere: t > z.nein ? [sx, sy, neigt, Math.abs(auf) * (1 - 0.8 * greift)] : null,
      hand: greift > 0 ? [960 + sx, blattY + sy, neigt, greift] : null,
    };
  };
  const mattenCam = (t, s) => ({ x: 0, y: 0, z: kf(t, [[s.a - 0.6, 1.12], [s.a + 1.2, 1.02, s2], [s.b, 1.0, s2]]) });
  const matte = (ctx, t, s) => B.mattenbild(ctx, t, mattenCam(t, s), mattenP(t, s));

  // ── 4.09, 4.10 · DEIN HANDSCHUHFACH · Licht: das kleine Lämpchen, dann ziehen zwei Tage vorbei · riesig: das Fach · ohne Ton: der Brief verschwindet hinter den Strafzetteln ──
  const fachP = (t, s) => {
    const [fach, zettel, woche] = [s.w('glove'), s.w('parking'), s.r(R('The weekend passes'))];
    const rein = sanft(t, fach + 0.15, zettel + 0.15);
    const zu = s2(lin(woche - 0.75, woche - 0.15, t));
    const tag = lin(woche - 0.1, s.b + 0.15, t) * 2; // Samstag, Sonntag
    return {
      auf: Math.max(0, bk(lin(fach - 0.65, fach + 0.05, t), 1.1)) * (1 - zu), tag: t > woche - 0.1 ? Math.max(0, Math.sin(Math.PI * (tag % 1))) ** 0.8 : 0, sonne: tag % 1,
      brief: zu < 0.9 ? [mix(1560, 1090, rein), mix(250, 520, rein) - 60 * Math.sin(Math.PI * rein), mix(0.5, 0.09, rein)] : null,
      hand: zu <= 0 && t < zettel + 1.0 ? [mix(1690, 1230, rein) + 1350 * sanft(t, zettel + 0.2, zettel + 1.0), mix(270, 470, rein) - 60 * Math.sin(Math.PI * rein)] : null,
    };
  };
  const fachlage = (t, s) => { const w = s.r(R('The weekend passes')); return { x: 0, y: mix(30, 0, sanft(t, w - 0.7, w)), z: kf(t, [[s.a - 0.4, 1.1], [w - 0.6, 1.2, s2], [w + 0.1, 1.04, s2], [s.b + 0.3, 1.1, s2]]) }; };
  const handschuh = (ctx, t, s) => B.handschuhfach(ctx, t, fachlage(t, s), fachP(t, s));
  /** Das Armaturenbrett schiebt sich von unten vor die Matte, oben sieht man noch kurz das Papier */
  const brettDavor = {
    k: 'fn', lead: 0.5, dur: 1.15,
    fn(ctx, u, before, after) {
      const q = q4(u);
      ctx.save();
      ctx.translate(0, -160 * q);
      before(ctx);
      ctx.restore();
      if (u <= 0) return;
      const y = 1130 * (1 - q);
      ctx.save();
      ctx.beginPath();
      const kante = mix(250, -140, s2(lin(0.45, 1, u)));
      ctx.moveTo(-20, y + kante);
      ctx.quadraticCurveTo(W / 2, y + kante - 74, W + 20, y + kante);
      ctx.lineTo(W + 20, H + 1200);
      ctx.lineTo(-20, H + 1200);
      ctx.closePath();
      ctx.clip();
      ctx.translate(0, y);
      after(ctx);
      ctx.restore();
    },
  };

  // ── 4.11 · Licht: Frühling · riesig: das Fach um uns · ohne Ton: der Brief liegt begraben, draußen blüht es, das Kabel leuchtet ──
  const ausP = (t, s) => ({ offen: 1, strom: sanft(t, s.w('green power') - 0.35, s.w('green power') + 0.35) });
  const ausCam = (t, s) => ({ x: glide(t, [[s.a - 0.4, -26], [s.w('green power') - 0.5, -6], [s.b + 0.5, 60]]), y: 0, z: kf(t, [[s.a - 0.4, 1.0], [s.b + 0.5, 1.1, s2]]) });
  const ausBild = (ctx, t, s) => D.ausDemFach(ctx, t, ausCam(t, s), ausP(t, s));
  /** Der Spalt der Klappe geht auf wie ein Lid */
  const lidschlag = {
    k: 'fn', lead: 0.4, dur: 1.05,
    fn(ctx, u, before, after) {
      before(ctx);
      if (u <= 0) return;
      const q = q4(u);
      const [mitte, hoch] = [mix(396, H / 2, q), mix(4, 1000, q)];
      const [l, r] = [mix(420, -1300, q4(lin(0, 1, u))), mix(1500, W + 1300, q4(lin(0, 1, u)))];
      ctx.save();
      ctx.globalAlpha *= lin(0, 0.12, u);
      ctx.beginPath();
      ctx.moveTo(l, mitte);
      ctx.bezierCurveTo(mix(l, r, 0.2), mitte - hoch * 1.25, mix(l, r, 0.8), mitte - hoch * 1.25, r, mitte);
      ctx.bezierCurveTo(mix(l, r, 0.8), mitte + hoch * 1.25, mix(l, r, 0.2), mitte + hoch * 1.25, l, mitte);
      ctx.closePath();
      ctx.save();
      ctx.lineWidth = 16 * (1 - q);
      ctx.strokeStyle = rgba('#fff4cc', 0.8);
      ctx.stroke();
      ctx.restore();
      ctx.clip();
      after(ctx);
      ctx.restore();
    },
  };

  // ── 4.12 · Licht: Mittag in den Bergen · riesig: die Schalttafeln · ohne Ton: zwei Hebel kippen von OLD KIND auf GREEN ──
  const schalterCam = (t, s) => ({ x: mix(-14, 18, lin(s.a, s.b, t)), y: 0, z: mix(1, 1.05, sanft(t, s.a + 0.3, s.b + 0.5)) });
  const schalterBild = (ctx, t, s) => D.schalter(ctx, t, schalterCam(t, s), { um: lin(s.w('normal choice') - 0.25, s.w('normal choice') + 0.6, t), titel: at(t, s.a + 0.25, 0.5), land: at(t, s.w('Switzerland') - 0.1, 0.5) });

  // ── 4.13, 4.14 · Licht: die Fenster · riesig: die zwei Hänge · ohne Ton: erst 3 von 120 hell, dann fast alle, und nach fünf Wintern immer noch ──
  const taelerBild = (ctx, t, s) => {
    const [jetzt, fuenf, noch] = [s.r(R('Now most people had')), s.w('five years'), s.w('still did')];
    const an = s2(lin(jetzt - 0.1, jetzt + 1.15, t));
    const danach = s2(lin(fuenf + 0.1, noch + 0.1, t));
    const winter = lin(fuenf - 0.1, noch + 0.15, t) * 5;
    const schnee = sanft(t, fuenf - 0.1, fuenf + 0.4) * (1 - sanft(t, noch - 0.1, noch + 0.6)); // ein ruhiger Schneefall, die fünf Winter zählen die Punkte
    const zahl = (c, x, texte) => texte.forEach(([wort, von, bis, farbe]) => { const a = at(t, von, 0.4) * (1 - lin(bis - 0.2, bis, t)); if (a > 0) type(c, wort, x, 300, { size: 168, align: 'center', color: farbe, a }); });
    D.taeler(ctx, t, { x: mix(-10, 10, lin(s.a, s.b, t)), y: mix(-14, 0, sanft(t, s.a, s.b)), z: mix(1.06, 1, sanft(t, s.a - 0.4, s.b)) }, {
      hell: (i) => mix([2, 1][i], mix([51, 53][i], 48, danach), an), schnee, flocken: schnee,
      text: (c) => {
        const titel = (wort, von, bis) => { const a = at(t, von, 0.4) * (1 - lin(bis - 0.2, bis, t)); if (a > 0) type(c, wort, 960, 130, { size: 74, align: 'center', color: P.cream, a, sp: 3 }); };
        titel('BEFORE', s.a + 0.3, jetzt);
        titel('GREEN AS THE DEFAULT', jetzt + 0.02, fuenf - 0.05);
        titel('FIVE YEARS LATER', fuenf, s.b + 9);
        zahl(c, 470, [['3%', s.w('hardly') - 0.1, jetzt, P.g1], ['85%', jetzt + 0.45, fuenf - 0.05, P.g1]]);
        zahl(c, 1450, [['1%', s.w('hardly') + 0.1, jetzt, P.g1], ['89%', jetzt + 0.6, fuenf - 0.05, P.g1]]);
        const a = at(t, noch - 0.25, 0.4);
        if (a > 0) type(c, 'ABOUT 80%', 960, 356, { size: 168, align: 'center', color: P.g1, a });
        for (let i = 0; i < 5; i++) { const b = lin(i + 0.3, i + 0.6, winter); if (t > fuenf - 0.1) form(c, (q) => q.arc(864 + i * 48, 182, 11, 0, 7), rgba(P.g1, 0.25 + 0.75 * b)); }
      },
    });
  };

  // ── 4.15 bis 4.17 · Licht: die Windschutzscheibe · riesig: das Blatt im Gegenlicht · ohne Ton: sie sucht den Trick und findet dich schlafend im Wasserzeichen ──
  const gegenP = (t, s) => ({ holt: kf(t, [[s.a + 0.1, 0.08], [s.w('Hold') + 0.95, 0.8, s2], [s.r(R("You're tricking me")), 0.9, s2], [s.r(R("You're just counting")), 1, s2]]), zeichen: sanft(t, s.w('counting') - 0.1, s.w('forget') + 0.2), schuettelt: Math.sin(Math.PI * lin(s.w('tricking') - 0.1, s.w('tricking') + 0.6, t)) });
  const gegenCam = (t, s) => { const z = s.r(R("You're just counting")); return { x: glide(t, [[s.a, -30], [z - 0.1, 0], [z + 1.0, 120], [s.b + 0.5, 130]]), y: glide(t, [[s.a, 20], [z, 0], [z + 1.0, -24], [s.b + 0.5, -26]]), z: kf(t, [[s.a - 0.4, 1.0], [z, 1.06, s2], [z + 1.2, 1.24, s2], [s.b + 0.6, 1.27, s2]]) }; };
  const gegenBild = (ctx, t, s) => D.gegenlicht(ctx, t, gegenCam(t, s), gegenP(t, s));
  /** Hold on: eine Hand packt das Bild am Rand und zieht es weg wie ein Blatt */
  const weggezogen = {
    k: 'fn', lead: 0.3, dur: 1.05,
    fn(ctx, u, before, after, t) {
      after(ctx);
      if (u >= 1) return;
      const g = s2(lin(0, 0.32, u));
      const z = lin(0.26, 1, u) ** 2.1;
      const k = mix(1, 0.9, g);
      ctx.save();
      ctx.translate(W / 2 - 2350 * z, H / 2 + 330 * z);
      ctx.rotate(-0.05 * g - 0.42 * z);
      ctx.scale(k, k);
      ctx.translate(-W / 2, -H / 2);
      if (g > 0) { form(ctx, kasten(-26, -26, W + 90, H + 96), rgba('#101840', 0.32 * g)); form(ctx, kasten(-30 * g, -30 * g, W + 60 * g, H + 60 * g), P.paper); }
      klipp(ctx, kasten(0, 0, W, H), before);
      ctx.restore();
      if (u > 0) { const a = s2(lin(0, 0.24, u)); hand(ctx, mix(-420, 150, a) - 2350 * z, 700 + 330 * z + 30 * Math.sin(Math.PI * a), 640, { look: LOOK.plum, pose: POSE.pinch, side: 'left', yaw: -178, roll: 74, elbow: [-900 - 2350 * z, 1300], l: 0.2, r: 0.9, t }); }
    },
  };

  // ── 4.18 bis 4.20 · Licht: der helle Garten dahinter · riesig: das Schloss · ohne Ton: es war nie zu, wer will, geht hindurch, sie tippt auf den Brief ──
  const torZeit = (s) => ({ frei: s.r(R('But anyone who asked')), sie: s.r(R('Still, the skeptic is')) });
  const torP = (t, s) => {
    const z = torZeit(s);
    const zu = s.w('locked');
    return {
      ruettelt: Math.sin(Math.PI * lin(zu - 0.15, zu + 0.65, t)), faellt: lin(z.frei - 0.15, z.frei + 0.75, t) , auf: q4(lin(z.frei + 0.25, z.frei + 1.45, t)),
      geher: (i) => lin(z.frei + 0.3 + i * 0.3, z.frei + 3.0 + i * 0.3, t), lampe: (i) => sanft(t, z.frei + 2.45 + i * 0.32, z.frei + 2.8 + i * 0.32),
      sie: lin(z.sie - 1.0, z.sie + 0.5, t), tippt: sanft(t, z.sie + 0.75, z.sie + 1.0) * (1 - sanft(t, s.b - 0.4, s.b)),
    };
  };
  const torCam = (t, s) => { const z = torZeit(s); return { x: glide(t, [[s.a - 0.5, 130], [z.frei, 120], [z.frei + 1.2, 40], [z.sie, 0], [s.b + 0.6, -40]]), y: glide(t, [[s.a - 0.5, 60], [z.frei, 60], [z.frei + 1.2, 0], [s.b + 1, 0]]), z: kf(t, [[s.a - 0.5, 1.42], [z.frei - 0.1, 1.5, s2], [z.frei + 1.3, 1.04, s2], [s.b + 0.5, 1.06, s2]]) }; };
  const torBild = (ctx, t, s) => D.gartentor(ctx, t, torCam(t, s), torP(t, s));
  /** Das Blatt sinkt vor die Linse, durch das Papier hindurch scheint schon der Garten */
  const blattVorDerLinse = (next, s) => ({
    k: 'fn', lead: 0.45, dur: 1.15,
    fn(ctx, u, before, after, t) {
      if (u >= 1) return after(ctx);
      const q = q4(lin(0, 0.62, u));
      const [mx, my] = imBild(gegenCam(t, s), 1, D.GEGENLICHT[0], D.GEGENLICHT[1]);
      const k = mix(1, 3.7, q);
      ctx.save();
      ctx.translate(mix(mx, W / 2, q), mix(my, H / 2, q));
      ctx.scale(k, k);
      ctx.translate(-mx, -my);
      before(ctx);
      ctx.restore();
      ctx.save();
      ctx.globalAlpha *= s2(lin(0.12, 0.5, u));
      ctx.fillStyle = '#fbeecb';
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
      if (u > 0.46) { ctx.save(); ctx.globalAlpha *= s2(lin(0.46, 0.98, u)); after(ctx); ctx.restore(); }
    },
  });

  // ── 4.21 bis 4.23 · ZWEI WEGE · Licht: später Mittag, Creme bis Abendblau · riesig: der Preis als Stufe · ohne Ton: du stolperst über den Preis, die Maschinen rollen ihn auf den steilen Weg ──
  const wegZeit = (s) => ({ merkt: s.r(R("And one day, you'd")), regel: s.r(R('So the machines took')), stolper: s.w('notice') });
  const wegeP = (t, s) => {
    const z = wegZeit(s);
    const [easy, cheap, auch] = [s.w('easy way'), s.w('cheaper'), s.w('too.')];
    const roll = lin(easy - 0.5, cheap + 0.4, t);
    const x = kf(t, [[s.a - 0.6, 430], [z.stolper + 0.02, 1006, (v) => v], [z.stolper + 0.5, 1034], [z.stolper + 1.15, 700, s2], [easy - 0.1, 690], [s.b + 1, 1330, (v) => v]]);
    return {
      stufe: bk(lin(s.w('bill') - 0.25, s.w('go up') + 0.35, t), 1.3), roll: s2(roll), ueber: lin(cheap + 0.4, s.b - 0.2, t),
      du: { x, stolpert: lin(z.stolper - 0.02, z.stolper + 0.75, t), geht: t < z.stolper ? 1 - lin(z.stolper - 0.1, z.stolper, t) : t < easy - 0.1 ? 0.7 * Math.sin(Math.PI * lin(z.stolper + 0.5, z.stolper + 1.15, t)) : lin(easy - 0.1, easy + 0.15, t) },
      ki: lin(z.regel - 0.05, easy - 0.55, t), schiebt: sanft(t, easy - 0.85, easy - 0.5) * (1 - 0.6 * sanft(t, cheap + 0.1, cheap + 0.6)), ruft: sanft(t, z.regel + 0.6, z.regel + 0.8) * (1 - sanft(t, easy - 0.6, easy - 0.3)), sie: t > z.regel - 0.1 ? mix(-170, 620, s2(lin(z.regel, cheap - 0.25, t)) * 0.35 + 0.65 * lin(z.regel, cheap - 0.25, t)) : null, geht: 1 - sanft(t, cheap - 0.5, cheap - 0.25),
      text: (c) => {
        const farbe = '#fff6dc';
        type(c, 'THE EASY WAY', 90, 152, { size: 104, color: farbe, a: at(t, easy - 0.1, 0.4) });
        type(c, '= THE CHEAPER WAY', 90, 256, { size: 104, color: P.g1, a: at(t, cheap - 0.1, 0.4) });
      },
      auch,
    };
  };
  const wegeCam = (t, s) => { const z = wegZeit(s); return { x: glide(t, [[s.a - 0.6, 90], [z.merkt, 150], [z.regel - 0.1, 160], [z.regel + 1.5, 0], [s.b + 1, 0]]), y: glide(t, [[s.a - 0.6, 150], [z.regel - 0.1, 150], [z.regel + 1.5, 0], [s.b + 1, 0]]) , z: kf(t, [[s.a - 0.6, 1.4], [z.regel - 0.1, 1.48, s2], [z.regel + 1.6, 1.0, s2]]) }; };
  const wegeBild = (ctx, t, s) => D.zweiwege(ctx, t, wegeCam(t, s), wegeP(t, s));
  /** Eine helle Linie läuft über das Bild und macht eine Stufe, darunter liegt schon der Weg */
  const stufenlinie = {
    k: 'fn', lead: 0.5, dur: 1.15,
    fn(ctx, u, before, after) {
      if (u >= 1) return after(ctx);
      before(ctx);
      if (u <= 0) return;
      const lauf = s2(lin(0, 0.45, u));
      const hebt = q4(lin(0.22, 1, u));
      const y = (v) => v + mix(0, -1300, hebt);
      const linie = [[-60, y(980)], [1060, y(940)], [1060, y(780)], [W + 60, y(750)]];
      const laenge = [0, 1120, 1280, 2200];
      const pts = [linie[0]];
      const bis = lauf * 2200;
      for (let i = 1; i < 4; i++) { if (laenge[i] <= bis) pts.push(linie[i]); else { const v = clamp((bis - laenge[i - 1]) / (laenge[i] - laenge[i - 1])); pts.push([mix(linie[i - 1][0], linie[i][0], v), mix(linie[i - 1][1], linie[i][1], v)]); break; } }
      ctx.save();
      ctx.globalAlpha *= s2(lin(0.12, 0.34, u));
      klipp(ctx, [...linie, [W + 60, H + 60], [-60, H + 60]], after);
      ctx.restore();
      strich(ctx, pts, '#fffaf0', 12);
      strich(ctx, pts, P.g2, 5);
    },
  };

  const kirchrahmen = D.kirchfenster(D.kirchS(0));

  return [
    { id: R('So a plan that needs'), draw: kirchBild, screen: kirchrahmen, out: D.kachelklapp() },
    { id: R('A good one has to work'), draw: fachBild, out: (next, s) => portal({ A: (t) => feld(fachCam(t, s), 1, D.SCHLITZ), B: () => [W / 2, H / 2, 1920, 252], lead: 0.4, dur: 1.15, rad: 0.5, kante: '#fff0c8' }) },
    { id: R('Like a letter you'), draw: matte, out: brettDavor, fast: (s) => [[briefZeit(s).kostet - 0.5, briefZeit(s).kostet + 0.35], [briefZeit(s).nein - 0.15, briefZeit(s).nein + 0.75]] },
    { id: R('So the letter goes in'), draw: handschuh, out: lidschlag },
    { id: R("By spring, it's still"), draw: ausBild, out: drehwisch({ um: [960, 1560], von: -Math.PI * 1.02, bis: 0.06, balken: D.wischer, lead: 0.5, dur: 1.15 }) },
    { id: R('Two companies in'), draw: schalterBild, out: schwenk({ dy: -1, lead: 0.45, dur: 1.2, saum: 420 }) },
    { id: R('Before, hardly anyone'), draw: taelerBild, out: weggezogen },
    { id: R('Hold on, says the'), draw: gegenBild, out: blattVorDerLinse },
    { id: R('It would be a trick'), draw: torBild, out: stufenlinie },
    { id: R('That letter made your'), draw: wegeBild, out: nahtDE },
  ];
};
