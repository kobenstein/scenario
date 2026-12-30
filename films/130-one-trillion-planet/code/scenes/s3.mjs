// Film #130, Station D, Teil 1: Akt 3 ganz, „You probably know somebody who wouldn't.“ bis „She knows what guilt does to them.“
import fs from 'node:fs';
import {
  at, bk, clamp, form, glide, H, halo, kf, layer, lin, mix, openInto, osc, P, q4, rgba, ring, s2, sh, spoken, type, W, words, xo, zoomTo,
} from '../../../../bausatz/index.mjs';
import { zeilen } from '../lib/zeichen.mjs';
import { feld, imBild, portal } from '../lib/s4b_teile.mjs';
import { schwenk } from '../lib/s5b_teile.mjs';
import * as D from '../lib/s3_teile.mjs';

const { sanft } = D;
/** Beginn einer Zeile in s. Nur für `pre`: Der harte Schnitt liegt genau auf der Marke der Werbepause 3 */
const ZEILENSTART = (id) => JSON.parse(fs.readFileSync(new URL('../data/rows.json', import.meta.url), 'utf8')).find((z) => z.id === id).start;

export default (T) => {
  const R = zeilen(T);

  // ── 3.01 · Licht: Lampions rechts · riesig: die Lampions über ihr · ohne Ton: alle ziehen, eine nicht ──
  const festCam = (t, s) => ({ x: mix(-20, 16, lin(s.a - 0.7, s.b, t)), y: 0, z: 1 });
  const festBild = (ctx, t, s) => D.fest(ctx, t, festCam(t, s), { hub: 0.35 + 0.65 * sanft(t, s.a + 0.1, s.b - 0.5), turn: -0.7 * sanft(t, s.w('somebody'), s.w('who')) + 0.5 * sanft(t, s.w('wouldn') - 0.1, s.w('wouldn') + 0.35), nod: 0 });
  /** Das ganze Fest zieht sich zu der gemalten Pappe zusammen, die auf der Bühne hängt */
  const zurKulisse = (next) => ({
    k: 'fn', lead: 0.35, dur: 1.25,
    fn(ctx, u, before, after, t) {
      const { x, y, s } = D.KULISSE;
      const q = q4(u);
      const k = Math.exp(mix(Math.log(1 / s), 0, q));
      const v = (k - 1) / (1 / s - 1);
      ctx.save();
      ctx.translate(-(x / s) * v, -(y / s) * v);
      ctx.scale(k, k);
      D.pappbuehne(ctx, t, buehneCam(t, next.s), {
        ...buehneP(t, next.s), schein: s2(lin(0, 0.6, u)), steigt: s2(lin(0.12, 0.95, u)),
        kulisse: u >= 1 ? null : (c) => {
          c.save();
          c.globalAlpha *= 1 - s2(lin(0.4, 0.95, u));
          c.beginPath();
          c.rect(x, y, W * s, H * s);
          c.clip();
          c.translate(x, y);
          c.scale(s, s);
          before(c);
          c.restore();
        },
      });
      ctx.restore();
    },
  });

  // ── 3.02 · Licht: Scheinwerfer · riesig: die Pappbühne · ohne Ton: du ziehst dir hinter dem Paravent ein Kostüm an ──
  const buehneP = (t, s) => {
    const person = s.w('that person');
    const sk = s.w('skeptic');
    const care = s.w("doesn't");
    return {
      schild: bk(lin(s.w('we played') - 0.1, s.w('we played') + 0.55, t), 1.2),
      du: lin(person - 0.15, sk + 0.1, t),
      gelb: lin(sk + 0.15, sk + 0.75, t),
      raus: lin(sk + 0.55, care + 0.55, t),
      dreh: lin(care + 0.55, care + 0.9, t),
      zu: sanft(t, care + 0.92, care + 1.4),
      kopf: 0.55 * Math.sin(Math.PI * 2 * lin(s.w('says so') - 0.1, s.w('says so') + 0.7, t)),
    };
  };
  const buehneCam = (t, s) => ({ x: glide(t, [[s.a + 0.9, 0], [s.w('skeptic'), 40], [s.b + 0.4, 130]]), y: 0, z: kf(t, [[s.a + 0.9, 1], [s.b + 0.4, 1.1, s2]]) });
  /** Die Pappen fahren auseinander, dahinter steht das dunkle Zimmer. Sie bleibt stehen */
  const kulissenfahrt = {
    k: 'fn', lead: 0.55, dur: 1.2,
    fn(ctx, u, before, after) {
      after(ctx);
      const n = 6;
      for (let i = 0; i < n; i++) {
        const v = q4(lin(0.05 * Math.abs(i - 3.4), 0.72 + 0.05 * Math.abs(i - 3.4), u));
        if (v >= 1) continue;
        const b = W / n;
        const [dx, dy] = i < 3 ? [-(i + 1.2) * b * v * 1.05, i % 2 ? 40 * v : -30 * v] : [(n - i + 0.2) * b * v * 1.05, i % 2 ? -30 * v : 40 * v];
        ctx.save();
        ctx.translate(dx, dy);
        ctx.beginPath();
        ctx.rect(i * b - (i ? 0 : 60), -80, b + (i === 0 || i === n - 1 ? 60 : 1), H + 160);
        ctx.clip();
        before(ctx);
        if (u > 0) for (const [x, a] of [[i * b, 1], [(i + 1) * b, -1]]) form(ctx, [[x, -80], [x + a * 12, -80], [x + a * 12, H + 80], [x, H + 80]], rgba('#f0cb94', 0.85 * Math.min(1, u * 9)));
        ctx.restore();
      }
    },
  };

  // ── 3.03 bis 3.07 · Licht: die Lampe in ihrer Hand · riesig: der eine Schatten · ohne Ton: drei nicken, ihr Schatten ist einer, alle hängen am selben Buch ──
  const verhoerP = (t, s) => {
    const einig = s.w('So you three');
    const schatten = s.r(R('Is that because it')); 
    const buch = s.r(R("Or because you've all"));
    const beide = s.r(R('It can be both'));
    const los = s.b - 0.55;
    const aus = los - 0.42;
    const hebt = kf(t, [[s.a, 0.15], [s.w('real skeptic') + 0.6, 0.45, s2], [schatten - 0.3, 0.45], [schatten + 0.6, 1, s2], [buch, 1], [buch + 0.7, 0.1, s2], [beide, 0.1], [mix(beide, aus, 0.5), 0.5, s2], [aus, 0, s2]]);
    const [x, y, h] = D.RAUM.sie;
    return {
      licht: sanft(t, s.w('starts') - 0.25, s.w('starts') + 0.35) * (1 - 0.25 * sanft(t, buch, buch + 0.6) + 0.25 * sanft(t, beide, beide + 0.5)), hebt,
      lampe: [x - 220 * h / 1000, y - mix(580, 770, hebt) * h / 1000],
      nickt: sanft(t, einig + 0.2, einig + 0.5) * (1 - sanft(t, einig + 1.35, einig + 1.65)),
      eins: sanft(t, schatten - 0.05, schatten + 0.75),
      blick: sanft(t, schatten - 0.1, schatten + 0.4) * (1 - sanft(t, beide + 0.1, beide + 0.6)), buch: sanft(t, buch + 0.05, buch + 0.7), namen: sanft(t, s.w('machines') - 0.3, s.w('machines') + 0.3),
      sie: t < los + 0.002, arm: lin(aus, los, t), lampeFaellt: lin(aus, aus + 0.34, t),
    };
  };
  const verhoerCam = (t, s) => {
    const buch = s.r(R("Or because you've all"));
    const beide = s.r(R('It can be both'));
    return {
      x: glide(t, [[s.a - 0.5, 90], [buch - 0.2, -30], [buch + 1.0, -130], [beide + 0.68, 0], [s.b + 0.6, 0]]),
      y: glide(t, [[s.a - 0.5, -60], [buch - 0.2, -96], [buch + 1.0, 62], [beide + 0.7, 0], [s.b + 0.6, 0]]),
      z: kf(t, [[s.a - 0.5, 1.1], [buch - 0.2, 1.16, s2], [buch + 1.0, 1.25, s2], [Math.min(beide + 0.68, s.b - 0.56), 1.0, s2], [s.b + 0.6, 1.0]]), // steht beim Loslassen genau, denn ab da zeichnet der Übergang sie
    };
  };

  // ── 3.08, 3.09 · Licht: die Sonne · riesig: der Himmel · ohne Ton: sie klettert aus dem Zimmer ins Freie, links brennt die Sonne, rechts qualmst du ──
  const dachFrage = (s) => s.r(R("How do we know it's us"));
  const dachP = (t, s) => {
    const f = dachFrage(s);
    return { sie: t >= s.a + 0.55, ki: lin(s.a + 0.35, s.a + 1.15, t), steigt: lin(s.a + 0.55, f - 0.1, t), frage: kf(t, [[f, 0], [s.w("it's us") - 0.1, 0], [s.w("it's us") + 0.35, 0.95, s2], [s.w('not the sun') - 0.05, 0.95], [s.w('not the sun') + 0.45, -0.95, s2]]) };
  };
  const dachBild = (ctx, t, s, dazu = {}) => {
    const f = dachFrage(s);
    const cy = mix(880, 0, sanft(t, s.a + 0.75, f + 0.35));
    D.dach(ctx, t, { x: mix(-14, 14, lin(s.a, s.b, t)), y: 0, z: mix(1, 1.05, lin(f, s.b, t)) }, cy, { ...dachP(t, s), ...dazu });
  };
  /** Wir gehen mit ihr nach rechts durch die Wand bis an die Leiter */
  const mitgehen = schwenk({
    dx: 1, lead: 0.55, dur: 1.1, saum: 420,
    bruecke(ctx, u, a, b, t) {
      const [x, y, h] = D.RAUM.sie;
      const gx = mix(x, D.DACH.leiter + 11.5, s2(u)); // + 11,5: so weit steht die Kamera im Dachbild noch links
      const boden = mix(y, D.DACH.kante + 930 - 880, s2(u));
      const gr = mix(h, 470, s2(u));
      const weg = s2(u) * (W - (x - D.DACH.leiter)) * 0.6;
      const dreh = lin(0, 0.22, u);
      if (u < 0.3) form(ctx, [[gx - 40, boden], [gx + 60, boden], [gx + 330, boden + 70], [gx + 190, boden + 90]], rgba('#050818', 0.55 * (1 - s2(lin(0, 0.3, u)))));
      const zur = lin(0.8, 1, u);
      if (dreh < 1) D.personSeite(ctx, gx, boden, gr, t, dreh);
      else if (zur > 0) D.personLeiter(ctx, gx, boden, gr, t, zur);
      else D.personGeht(ctx, gx, boden, gr, t, weg / (0.6 * gr));
    },
  });

  // ── 3.10 bis 3.17 · Licht: die Sonnenlampe, später die gestaute Wärme · riesig: acht Stockwerke Luft · ohne Ton: oben Reif, unten schmilzt die Butter ──
  const turmZeit = (s) => ({
    hoch: s.r(R("So you'd have to go up")), ballon: s.r(R('Weather balloons did')), oben: s.r(R("Up there, it's getting")), unten: s.r(R('And down here, it keeps')),
    aus: s.r(R("A stronger sun wouldn't")), co2: s.r(R('CO2 would')), haelt: s.r(R('It holds the heat')),
  });
  const GANZ = [0, -1600, 0.318];
  const turmCam = (t, s) => {
    const z = turmZeit(s);
    const e = D.TURM.etage;
    return D.weg(glide, t, [
      [s.a - 0.7, ...GANZ], [s.w('warmer') - 0.2, 0, -1610, 0.33], [s.w('high up') + 0.9, 0, -2210, 0.6], [z.hoch - 0.35, 0, -2200, 0.62], [z.hoch + 0.95, -330, -250, 1.12], [z.ballon - 0.15, -340, -270, 1.12],
      [s.w('satellites'), -100, -2420, 0.72], [s.w('satellites') + 0.55, 0, -2400, 0.6], [s.w('decades') + 0.55, 0, -1600, 0.322], [z.oben - 0.1, 0, -1600, 0.33], [z.oben + 0.95, -300, -6.4 * e, 0.98], [z.unten - 0.25, -310, -6.4 * e, 1.0],
      [z.unten + 1.15, -40, -170, 0.98], [z.aus - 0.25, -30, -170, 1.0], [z.aus + 0.95, 0, -1600, 0.322], [z.co2 - 0.05, 0, -1590, 0.326], [z.co2 + 1.0, 0, -300, 0.92], [s.b - 0.95, 0, -290, 0.94], [s.b + 0.45, 0, -1600, 0.318],
    ]);
  };
  const turmP = (t, s) => {
    const z = turmZeit(s);
    const an = 1 - sanft(t, s.w("wouldn't") - 0.1, s.w("wouldn't") + 0.35);
    const vorbei = 1 - sanft(t, z.hoch - 0.2, z.hoch + 0.7);
    const boden = sanft(t, z.unten, z.unten + 0.8);
    const flug = kf(t, [[z.ballon - 0.1, -200], [z.ballon + 1.35, -2560, q4]]);
    const muster = Math.max(sanft(t, s.w('decades'), s.w('decades') + 1.1));
    return {
      an, heiz: (i) => vorbei * sanft(t, s.w('heating') - 0.1 + i * 0.13, s.w('heating') + 0.6 + i * 0.13) * (i > 5 ? 1 : 0.85) + 0.16 * vorbei * Math.sin(Math.PI * lin(s.w('too.') - 0.2, s.w('too.') + 0.8, t)) * (i > 5 ? 1 : 0),
      muster, reif: sanft(t, z.oben + 0.3, s.w('colder') + 0.4), welk: sanft(t, s.w('keeps') - 0.2, s.w('keeps') + 1.3), kalt: at(t, s.w('colder') - 0.25, 0.4), warm: at(t, s.w('warmer', 1) - 0.25, 0.4) * (1 - sanft(t, z.aus - 0.25, z.aus + 0.2)),
      glas: sanft(t, z.co2 - 0.15, z.co2 + 0.85), stau: sanft(t, z.haelt - 0.1, z.haelt + 0.9), zug: sanft(t, z.haelt + 0.3, z.haelt + 1.1),
      du: [kf(t, [[z.hoch - 0.2, -150], [z.hoch + 1.0, -8, (x) => x]]), sanft(t, z.hoch + 0.9, z.hoch + 1.15), sanft(t, z.hoch + 1.1, z.hoch + 1.6) * (1 - boden)], gehtDu: t > z.hoch - 0.2 && t < z.hoch + 1.0 ? 1 : 0,
      ballonHand: t > z.hoch + 1.2 && t < z.ballon, ballon: t > z.hoch + 1.3 && t < s.w('satellites') + 1.3 ? [8, flug, bk(lin(z.hoch + 1.3, z.hoch + 1.75, t))] : null, sat: lin(s.w('satellites') - 0.25, s.w('satellites') + 0.75, t) * (t < z.oben + 0.3 ? 1 : 0),
      spuren: (i) => (i === 8 ? lin(z.ballon, z.ballon + 1.35, t) : s2(lin(s.w('satellites') + 0.3 + 0.03 * ((i * 7) % 26), s.w('decades') + 0.45 + 0.03 * ((i * 7) % 26), t))), name: sanft(t, s.a + 0.5, s.a + 1) * (1 - sanft(t, s.w('high up') - 0.15, s.w('high up') + 0.3)),
    };
  };
  const turm = (ctx, t, s) => D.treppenhaus(ctx, t, turmCam(t, s), turmP(t, s));
  /** Die Sonne über dem Dach wird die Lampe über dem Treppenhaus, das Dach mit uns darauf sinkt nach unten weg */
  const sonneWirdLampe = (next, s) => ({
    k: 'fn', lead: 0.55, dur: 1.2,
    fn(ctx, u, before, after, t) {
      after(ctx);
      if (u >= 1) return;
      const q = q4(u);
      const cam = turmCam(t, next.s);
      const [lx, ly] = [D.TURM.lampe[0] * cam.s + cam.x, (D.TURM.lampe[1] + 20) * cam.s + cam.y];
      const lr = D.TURM.lampe[2] * cam.s;
      const z = mix(1, 1.05, lin(dachFrage(s), s.b, t));
      const [sx, sy, sr] = D.DACH.sonne;
      const zoom = 1 + (z - 1) * 0.61;
      const von = [W / 2 + (sx - W / 2 - mix(-14, 14, lin(s.a, s.b, t)) * 0.4) * zoom, H / 2 + (sy - H / 2) * zoom, sr * zoom];
      ctx.save();
      const oben = mix(-80, H + 260, q);
      ctx.beginPath();
      ctx.moveTo(-80, oben);
      ctx.quadraticCurveTo(W / 2, oben - 200 * Math.sin(Math.PI * u), W + 80, oben);
      ctx.lineTo(W + 80, H + 400);
      ctx.lineTo(-80, H + 400);
      ctx.closePath();
      ctx.clip();
      ctx.translate(0, 420 * q);
      dachBild(ctx, t, s, { sonne: 1 - lin(0.02, 0.2, u) });
      ctx.restore();
      const [x, y, r] = [mix(von[0], lx, q), mix(von[1], ly, q) - 60 * Math.sin(Math.PI * q), Math.exp(mix(Math.log(von[2]), Math.log(lr), q))];
      ctx.save();
      ctx.globalAlpha *= lin(0.02, 0.2, u) * (1 - lin(0.8, 1, u));
      halo(ctx, x, y, r * 3.1, '#fff0b8', 0.8);
      form(ctx, D.kreis(x, y, r), '#fff3c8', sh(x + r, y + r, x - r * 0.1, y, P.g2, 0.75));
      ctx.restore();
    },
  });

  // ── 3.18, 3.19 · Wow · Licht: die Linien selbst · riesig: der Abdruck und der Daumen · ohne Ton: ein Fingerabdruck über der Erde, ein Daumen passt genau hinein ──
  const druckP = (t, s) => {
    const uns = s.w('is ours');
    return {
      linien: sanft(t, s.a + 0.6, s.a + 0.75), auf: 1 - (1 - lin(s.w('And the fingerprint') - 0.35, uns + 0.02, t)) ** 2.2, passt: sanft(t, uns - 0.02, uns + 0.3), welle: lin(uns, uns + 1.3, t),
      stoss: Math.sin(Math.PI * lin(uns - 0.04, uns + 0.3, t)),
    };
  };
  const druckCam = (t, s) => { const uns = s.w('is ours'); return { x: mix(-10, 12, lin(s.a, s.b, t)), y: kf(t, [[s.a, 0], [uns - 0.3, 0], [uns + 1.1, 170, s2]]), z: kf(t, [[s.a - 0.6, 1.0], [uns - 0.5, 1.07, s2], [uns + 1.2, 0.63, s2], [s.b + 1, 0.62]]) }; };
  /** Die Ballonspuren biegen sich zu den Linien des Abdrucks */
  const spurenWerdenAbdruck = (next, s) => ({
    k: 'fn', lead: 0.75, dur: 1.6,
    fn(ctx, u, before, after, t) {
      if (u >= 1) return after(ctx);
      const cam = turmCam(t, s);
      before(ctx);
      ctx.save();
      ctx.globalAlpha *= s2(lin(0.12, 0.62, u));
      after(ctx);
      ctx.restore();
      const an = s2(lin(0, 0.14, u));
      const { x, y, g } = D.DRUCK;
      const dc = druckCam(t, next.s);
      // Jeder Bogen besteht aus zwei Hälften: die linken Spuren werden linke Hälften, die rechten rechte, von außen nach innen. So kreuzt sich nichts
      const zug = D.abdruckLinien();
      const N = D.BOEGEN;
      ctx.save();
      ctx.globalAlpha *= an;
      const v0 = q4(lin(0.06, 0.94, u));
      const [y0, y1] = [mix(-2600 * cam.s + cam.y, y - 1.3 * g, v0), mix(cam.y, y + 1.3 * g, v0)];
      Object.assign(ctx, { strokeStyle: D.spurFarbe(ctx, y0, y1), lineWidth: mix(11 * cam.s, 0.036 * g * dc.z, v0), lineCap: 'round', lineJoin: 'round' });
      const platz = (a, b) => [W / 2 + (x + a * g - W / 2 - dc.x) * dc.z, H / 2 + (y + b * g - H / 2 - dc.y) * dc.z];
      for (let j = 0; j < N; j++) {
        const linie = zug[j];
        const top = linie.reduce((m, q, i) => (q[1] < linie[m][1] ? i : m), 0);
        for (const seite of [-1, 1]) {
          const halb = D.gleich(seite < 0 ? linie.slice(0, top + 1).reverse() : linie.slice(top), 32);
          const nr = seite < 0 ? N - 1 - j : N + j;
          const v = q4(lin(0.06 + 0.007 * j, 0.84 + 0.007 * j, u));
          ctx.beginPath();
          halb.forEach(([a, b], k) => {
            const wy = -30 - 2560 * (1 - k / 31);
            const i = (nr * (D.SPUREN - 1)) / (2 * N - 1);
            const von = [D.spurX(i, wy) * cam.s + cam.x, wy * cam.s + cam.y];
            const zu = platz(a, b);
            ctx.lineTo(mix(von[0], zu[0], v), mix(von[1], zu[1], v));
          });
          ctx.stroke();
        }
      }
      // die Querlinien laufen von der Mitte nach außen
      zug.slice(N).forEach((linie, i) => {
        const v = s2(lin(0.42 + 0.03 * i, 0.78 + 0.025 * i, u));
        if (v <= 0) return;
        const n = Math.max(1, Math.round(30 * v));
        ctx.beginPath();
        linie.slice(30 - n, 30 + n).forEach(([a, b]) => ctx.lineTo(...platz(a, b)));
        ctx.stroke();
      });
      ctx.restore();
    },
  });

  // ── 3.20, 3.21 · Licht: deine Lampe, dann das Prüfbrett · riesig: die Wand aus Rollen · ohne Ton: SUN und VOLCANOES passen nicht auf den gemessenen Abdruck ──
  const suche = (s) => s.r(R('He went looking for'));
  const archivX = (t, s) => kf(t, [[s.a, 20], [suche(s) - 0.25, 60, s2], [suche(s) + 1.05, 1830]]) + 14 * lin(suche(s) + 1.05, s.b, t);
  const archivP = (t, s) => {
    const z = suche(s);
    const [a, b] = [s.w('anything') - 0.1, s.b - 1.45];
    const huelle = (von, bis) => sanft(t, von, von + 0.4) * (1 - sanft(t, bis, bis + 0.4));
    return { du: 250 + 285 * (t - s.a + 0.4), geht: 1, name: sanft(t, s.a + 0.35, s.a + 0.7), sonne: huelle(a, b - 0.1), vulkan: huelle(b, b + 0.75) };
  };
  const archivBild = (ctx, t, s) => D.archiv(ctx, t, { x: 0, y: 0, z: 1 }, archivX(t, s), archivP(t, s));
  /** Der riesige Abdruck schrumpft auf das eine Blatt im Regal */
  const insArchiv = (next, s) => ({
    k: 'fn', lead: 0.45, dur: 1.2,
    fn(ctx, u, before, after, t) {
      const [bx, by, g] = D.ARCHIV.blatt;
      const kx = archivX(t, next.s);
      const dc = druckCam(t, s);
      const klein = { x: bx - kx, y: by - 46, g };
      const gross = { x: W / 2 + (D.DRUCK.x - W / 2 - dc.x) * dc.z, y: H / 2 + (D.DRUCK.y - H / 2 - dc.y) * dc.z, g: D.DRUCK.g * dc.z };
      const q = q4(u);
      const r = Math.exp(mix(Math.log(gross.g), Math.log(klein.g), q));
      const teil = (gross.g - r) / (gross.g - klein.g);
      const [mx, my] = [mix(gross.x, klein.x, teil), mix(gross.y, klein.y, teil)];
      const lege = (o, draw) => { ctx.save(); ctx.translate(mx, my); ctx.scale(r / o.g, r / o.g); ctx.translate(-o.x, -o.y); draw(ctx); ctx.restore(); };
      lege(klein, after);
      const zu = s2(lin(0.05, 0.8, u));
      ctx.save();
      ctx.beginPath();
      const k = r / gross.g;
      const [x0, y0, x1, y1] = [mix(mx - gross.x * k, mx - 210 * r / g, zu), mix(my - gross.y * k, my - 244 * r / g, zu), mix(mx + (W - gross.x) * k, mx + 210 * r / g, zu), mix(my + (H - gross.y) * k, my + 366 * r / g, zu)];
      ctx.rect(x0, y0, x1 - x0, y1 - y0);
      ctx.clip();
      ctx.globalAlpha *= 1 - s2(lin(0.3, 0.85, u));
      lege(gross, before);
      ctx.restore();
    },
  });

  // ── 3.23, 3.24 · Licht: Wandlicht auf Papier · riesig: der Daumen, die Rechnung · ohne Ton: ein rußiger Abdruck auf einer Rechnung, alle treten zurück ──
  const rollt = (s) => s.w('Then') - 0.1;
  const rechnungCam = (t, s) => ({ x: 0, y: 0, z: mix(1, 1.03, lin(s.a, s.b, t)) });
  const rechnungBild = (ctx, t, s) => {
    const z = rollt(s);
    D.rechnungsbild(ctx, t, rechnungCam(t, s), 1010 * sanft(t, z, z + 0.95), { hand: sanft(t, s.w("it's us") - 0.15, s.w("it's us") + 0.75), roll: kf(t, [[s.a, 846], [z - 0.1, 860], [z + 0.95, 2120, s2], [s.b + 1, 2500]]), weicht: lin(z + 0.6, z + 1.35, t) });
  };
  /** Die Kamera fährt weiter hinunter, die Rechnung läuft durch bis unter die Zimmertür */
  const hinunter = schwenk({ dy: 1, lead: 0.4, dur: 1.15, saum: 260 });

  // ── 3.25 · Licht: die Lampe über dem Glas · riesig: die Rechnung im Vordergrund · ohne Ton: drei Münzen fehlen, unter der Tür kommt die Rechnung herein ──
  const zimmerBild = (ctx, t, s) => {
    const zahlt = s.w('pay for');
    D.mietzimmer(ctx, t, { x: glide(t, [[s.a + 0.5, 60], [zahlt - 0.3, 34], [zahlt + 1.0, 0], [T.MR(3), 0]]), y: 0, z: kf(t, [[s.a + 0.5, 1.09], [zahlt - 0.3, 1.06, s2], [zahlt + 1.1, 1, s2]]) }, { lang: kf(t, [[s.w('barely') - 0.2, 0], [zahlt - 0.2, 0.3, s2], [T.MR(3) - 0.35, 1, s2]]), fehlt: sanft(t, s.w('rent') - 0.35, s.w('rent') + 0.1), blick: sanft(t, zahlt - 0.3, zahlt + 0.4) });
  };

  // ── 3.26, 3.27 · Licht: ein Scheinwerfer, der umschwenkt · riesig: der hölzerne Zeigefinger · ohne Ton: das Pult versinkt, sie bekommt das Mikrofon ──
  const pultP = (t, s) => {
    const a = s.w('Astra');
    return { an: sanft(t, a - 0.1, a + 0.3), holtEin: s2(lin(a - 0.2, a + 0.14, t)), sinkt: lin(a + 0.15, a + 1.25, t), mikro: lin(s.w('skeptic') - 0.35, s.w('skeptic') + 0.6, t) };
  };
  const pultCam = (t, s) => ({ x: glide(t, [[s.a - 1.5, 0], [s.w('Astra') + 0.2, 0], [s.b + 0.3, 70]]), y: 0, z: kf(t, [[T.MR(3), 1], [s.w('Astra'), 1.05, s2], [s.b + 0.3, 1.04, s2]]) });
  const pult = (ctx, t, s) => D.pultbild(ctx, t, pultCam(t, s), pultP(t, s));
  const handglas = (t, s) => feld(pultCam(t, s), 1, [1388, 509, 142, 198]);

  // ── 3.28 · Licht: das Glas leuchtet · riesig: das Mietglas · ohne Ton: das Zitat auf der Mietquittung ──
  const quittungCam = (t, s) => ({ x: mix(-16, 18, lin(s.a, s.b, t)), y: 0, z: mix(1, 1.035, lin(s.a, s.b, t)) });
  const quittungBild = (ctx, t, s) => {
    const zeile = (von, bis, y, map) => (c) => words(c, t, spokenKlein(von, bis, s.a, map), 96, y, { size: 128, color: '#2a2150' });
    D.quittung(ctx, t, quittungCam(t, s), {
      glanz: Math.sin(t * 2),
      schreibe: (c) => {
        zeile("If you're", 'struggling', -462, { 0: '“If' })(c);
        zeile('to pay', 'you have', -322, {})(c);
        zeile('a very', 'argument', -182, { 3: 'argument.”' })(c);
        const a = at(t, s.w('argument') + 0.1, 0.5);
        if (a > 0) { type(c, 'GPT ASTRA', 176, -62, { size: 48, font: 'sans', weight: 700, sp: 8, color: '#1f6f86', a }); astraKlein(c, 124, -78, 38, t, a); }
      },
    });
  };
  const spokenKlein = (von, bis, ab, map = {}) => T.GW(von, bis, ab - 0.2).map(({ w, s: z, e }, i) => ({ w: map[i] ?? w.replace(/'/g, '’').replace(/["“”.]/g, ''), t: z, e }));
  const astraKlein = (c, x, y, r, t, a) => { c.save(); c.globalAlpha *= a; D.maschinchen(c, 'astra', x, y, r, t); c.restore(); };

  // ── 3.29, 3.30 · Licht: der Lampenrand · riesig: das Schild · ohne Ton: zwei Wörter, mehr braucht es nicht ──
  const kinoP = (t, s) => { const [a, b] = [s.w('Guilt'), s.w('fails')]; return { redet: sanft(t, a - 0.1, a + 0.05) * (1 - sanft(t, b + 0.6, b + 0.9)), zeigt: sanft(t, s.w('Gemini') - 0.1, s.w('Gemini') + 0.5), w1: lin(a - 0.3, a + 0.12, t), w2: lin(b - 0.26, b + 0.14, t), blitz: Math.sin(Math.PI * lin(b, b + 0.7, t)) }; };
  const kinoCam = (t, s) => ({ x: mix(-14, 14, lin(s.a - 0.5, s.b, t)), y: 5 * ring(t - s.w('fails') - 0.08, 5, 6), z: mix(1, 1.045, lin(s.a - 0.5, s.b + 0.6, t)) });
  /** Die Münzen fliegen aus dem Glas und werden die Lampen am Rand des Schilds */
  const muenzenWerdenLampen = (next, s) => ({
    k: 'fn', lead: 0.45, dur: 1.35,
    fn(ctx, u, before, after, t) {
      if (u >= 1) return after(ctx);
      before(ctx);
      const [gx, gy, gh] = D.ZITATGLAS;
      const v = q4(lin(0.02, 0.72, u));
      // das neue Bild öffnet sich als Schild aus dem Glas
      const { x0, x1, y0, y1 } = D.KINO;
      const r = [mix(gx - 200, -300, v), mix(gy - 560, -300, v), mix(gx + 200, W + 300, v), mix(gy - 40, H + 300, v)];
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(r[0], r[1], r[2] - r[0], r[3] - r[1], mix(120, 10, v));
      ctx.clip();
      ctx.globalAlpha *= s2(lin(0.02, 0.2, u));
      const g = mix(0.42, 1, v);
      ctx.translate(mix(gx, (x0 + x1) / 2, v), mix(gy - 300, (y0 + y1) / 2, v));
      ctx.scale(g, g);
      ctx.translate(-(x0 + x1) / 2, -(y0 + y1) / 2);
      D.kinoschild(ctx, t, kinoCam(t, next.s), { ...kinoP(t, next.s), lampen: () => 0 });
      ctx.restore();
      const cam = kinoCam(t, next.s);
      for (let i = 0; i < D.LAMPEN; i++) {
        const w = q4(lin(0.01 * (i % 23), 0.76 + 0.01 * (i % 23), u));
        const [a, b] = D.muenzPlatz(i % 6);
        const von = imBild(quittungCam(t, s), 1, gx + a * gh, gy + b * gh);
        const zu = imBild(cam, 1, ...D.lampenPlatz(i));
        const x = mix(von[0], zu[0], w);
        const y = mix(von[1], zu[1], w) - 190 * Math.sin(Math.PI * w) * (0.5 + 0.5 * Math.sin(i * 2.4));
        const f = lin(0.6, 1, w);
        if (f < 1) { ctx.save(); ctx.globalAlpha *= lin(0, 0.05, u); D.muenze(ctx, x, y, mix(0.093 * gh, 17, w ** 0.6)); ctx.restore(); }
        if (f > 0) { ctx.save(); ctx.globalAlpha *= f; D.kinolampe(ctx, x, y, mix(1, 0.55 + 0.45 * Math.sin(t * 7 - i * 0.8), f), 17 * zu[2]); ctx.restore(); }
      }
    },
  });
  /** Die Kamera kippt vom Schild hinunter auf den Boden */
  const kippt = schwenk({ dy: 1, lead: 0.55, dur: 1.15, saum: 420 });

  // ── 3.31 bis 3.33 · Licht: Ladenlicht, dann Dämmerung · riesig: die Wolke am Ende · ohne Ton: eine Regenwolke am Handgelenk wächst dir über den Kopf ──
  const schuldP = (t, s) => {
    const [markt, flug, wie, prob, nutzt] = [s.w('supermarket'), s.w('airport'), s.w('feel like'), s.w('problem'), s.r(R("And it doesn't even work"))];
    const x = glide(t, [[s.a - 0.6, 640], [s.w('stand in') - 0.4, 760], [markt + 0.5, 1000], [flug - 0.55, 1180], [flug + 0.35, 2760], [wie - 0.35, 2900], [wie + 0.65, 5000], [nutzt - 0.1, 5160], [s.b + 1, 5150]]);
    const g = kf(t, [[s.a, 92], [markt - 0.2, 108], [markt + 0.5, 150, s2], [flug, 150], [flug + 0.4, 128, s2], [wie, 150, s2], [prob - 0.15, 260, s2], [prob + 0.45, 420, (v) => bk(v, 1.1)], [s.b, 440]]);
    // hinter dir, über dir, auf dem Band, riesig
    const wx = glide(t, [[s.a, 170], [markt - 0.4, 200], [markt + 0.4, 250], [flug - 0.5, 250], [flug + 0.35, 330], [wie - 0.4, 340], [wie + 0.6, 260], [prob + 0.3, 210], [s.b + 1, 210]]);
    const wy = glide(t, [[s.a, 420], [markt - 0.4, 420], [markt + 0.4, 392], [flug - 0.4, 392], [flug + 0.35, 580], [wie - 0.4, 580], [wie + 0.6, 380], [prob + 0.3, 296], [s.b + 1, 304]]);
    const zieht = sanft(t, nutzt - 0.05, nutzt + 0.35);
    return { x, g, wx, wy, zieht, weg: x * 0.55, geht: 0.8 * sanft(t, s.w('stand in') - 0.5, s.w('stand in') - 0.1) * (1 - sanft(t, prob, nutzt - 0.15)), gemuese: t < flug - 0.42 ? 1 : t < flug + 0.4 ? 0.4 : 0, wagenBis: 1200, t0: flug, nass: t < flug - 0.1 ? 690 : t < wie ? 645 : 905 };
  };
  const schuldBild = (ctx, t, s) => {
    const p = schuldP(t, s);
    const nutzt = s.r(R("And it doesn't even work"));
    D.schuldweg(ctx, t, { x: 0, y: 0, z: kf(t, [[s.a - 0.6, 1.16], [s.w('supermarket'), 1.05, s2], [s.w('problem'), 1.0, s2], [nutzt, 1], [s.b + 0.6, 1.05, s2]]) }, p.x - mix(760, 700, lin(s.a, s.b, t)), p);
  };
  /** Der Boden klappt hoch: aus der Seitenansicht wird die Draufsicht */
  const bodenKlappt = {
    k: 'fn', lead: 0.5, dur: 1.15,
    fn(ctx, u, before, after) {
      const q = q4(u);
      const kante = mix(H + 2, 0, q);
      ctx.save();
      ctx.beginPath();
      ctx.rect(-10, -10, W + 20, kante + 10);
      ctx.clip();
      ctx.translate(0, kante - H - 2);
      before(ctx);
      ctx.restore();
      if (u <= 0) { before(ctx); return; }
      const hoch = H - kante;
      ctx.save();
      ctx.beginPath();
      ctx.rect(-10, kante, W + 20, hoch + 10);
      ctx.clip();
      ctx.translate(0, kante);
      const k = hoch / H;
      ctx.transform(1, 0, 0, Math.max(0.05, k), 0, 0);
      after(ctx);
      ctx.fillStyle = rgba('#0c1a3c', 0.55 * (1 - s2(lin(0.1, 0.9, u))));
      ctx.fillRect(-10, -10, W + 20, H + 20);
      ctx.restore();
      ctx.save();
      ctx.globalAlpha *= Math.sin(Math.PI * u);
      ctx.fillStyle = rgba('#ffe9b8', 0.6);
      ctx.fillRect(0, kante - 3, W, 5);
      ctx.restore();
    },
  };

  // ── 3.34, 3.35 · Licht: Mittag von oben · riesig: der Topf neben den Leuten · ohne Ton: 37 goldene Zettel gehen hoch, 4 landen im Topf ──
  const platzCam = (t, s) => ({ x: 0, y: 0, z: mix(1.03, 1, lin(s.a, s.a + 2, t)) });
  const platzBild = (ctx, t, s) => {
    const [mehr, ein, ernst, fast] = [s.w('more than'), s.w('one percent'), s.r(R('When it counts')), s.w('almost')];
    D.platzVonOben(ctx, t, platzCam(t, s), {
      hebt: (nr) => lin(mehr - 0.1 + nr * 0.032, mehr + 0.2 + nr * 0.032, t),
      steckt: (nr) => (nr < D.GEBER ? 0 : lin(fast - 0.35 + (nr % 11) * 0.09, fast - 0.1 + (nr % 11) * 0.09, t)),
      gibt: (nr) => lin(fast + 0.15 + nr * 0.17, fast + 0.8 + nr * 0.17, t),
      topf: lin(ernst - 0.3, ernst + 0.3, t),
      text: (c) => {
        const zeig = (a, z, dx) => { if (a <= 0 || z >= 1) return false; c.save(); c.globalAlpha *= 1 - z; c.translate(dx, 0); return true; };
        const raus = s2(lin(ernst - 0.35, ernst + 0.05, t));
        if (zeig(1, raus, -50 * raus)) {
          const eins = at(t, mehr - 0.1, 0.5);
          type(c, 'MORE THAN', 80, 250, { size: 108, color: '#fff3cf', a: eins });
          type(c, 'A THIRD', 80, 356, { size: 108, color: P.g1, a: at(t, s.w('third') - 0.15, 0.4) });
          type(c, 'WOULD GIVE 1%', 80, 452, { size: 64, color: '#fff3cf', a: at(t, ein - 0.15, 0.4) });
          type(c, 'OF THEIR INCOME', 80, 524, { size: 64, color: '#fff3cf', a: at(t, s.w('income') - 0.15, 0.4) });
          type(c, 'SURVEY · GERMANY, US', 80, 590, { size: 32, font: 'sans', weight: 700, sp: 4, color: '#dfe9ea', a: at(t, s.w('Germany') - 0.1, 0.5) });
          c.restore();
        }
        if (t > ernst - 0.1) {
          type(c, 'WHEN IT COUNTS', 80, 206, { size: 78, color: '#fff3cf', a: at(t, ernst, 0.45) });
          type(c, '4 IN 100', 80, 346, { size: 146, color: P.g1, a: at(t, s.w('almost') + 0.35, 0.45) });
        }
      },
    });
  };

  /** Wir tauchen in die leere Öffnung des Topfs, auf seinem Grund liegt der Saal */
  const inDenTopf = {
    k: 'fn', lead: 0.55, dur: 1.2,
    fn(ctx, u, before, after) {
      if (u <= 0) return before(ctx);
      const [px, py, pr] = D.TOPFOBEN;
      const q = q4(u);
      const r = Math.exp(mix(Math.log(pr), Math.log(1180), q));
      const v = (r - pr) / (1180 - pr);
      const [mx, my] = [mix(px, W / 2, v), mix(py, H / 2, v)];
      ctx.save();
      ctx.translate(mx, my);
      ctx.scale(r / pr, r / pr);
      ctx.translate(-px, -py);
      before(ctx);
      ctx.restore();
      ctx.save();
      ctx.beginPath();
      ctx.arc(mx, my, r, 0, 7);
      ctx.clip();
      ctx.globalAlpha *= s2(lin(0.12, 0.45, u));
      const g = mix(Math.min(1, r / 535), 1, s2(lin(0.6, 1, u)));
      ctx.translate(mx, my);
      ctx.scale(g, g);
      ctx.translate(-W / 2, -H / 2);
      after(ctx);
      ctx.restore();
    },
  };

  // ── 3.36, 3.37 · Licht: die Leinwand · riesig: der Zeigefinger · ohne Ton: verschränkte Arme lösen sich, dann drehen sich alle weg ──
  const saalP = (t, s) => {
    const [name, redet, zweifel, schuld] = [s.a + 0.2, s.w('talks'), s.w('doubt'), s.w('guilt')];
    const folge = [2, 3, 1, 4, 0, 5];
    return {
      name: at(t, name, 0.5), warm: sanft(t, redet - 0.2, redet + 1.0) * (1 - 0.75 * sanft(t, schuld - 0.1, schuld + 0.6)),
      auf: (i) => lin(zweifel + 0.1 + folge.indexOf(i) * 0.2, zweifel + 0.65 + folge.indexOf(i) * 0.2, t),
      finger: s2(lin(schuld - 0.4, schuld + 0.25, t)) - 0.9 * s2(lin(s.b - 0.55, s.b - 0.05, t)), weg: (i) => lin(schuld + 0.05 + (5 - i) * 0.09, schuld + 0.6 + (5 - i) * 0.09, t),
    };
  };
  const saalCam = (t, s) => ({ x: glide(t, [[s.a, -20], [s.w('guilt') - 0.3, 14], [s.b + 0.5, 0]]), y: 0, z: kf(t, [[s.a - 0.4, 1.0], [s.w('guilt') - 0.4, 1.06, s2], [s.b, 1.0, s2]]) });
  const saalBild = (ctx, t, s) => D.saal(ctx, t, saalCam(t, s), saalP(t, s));

  return [
    { id: R('You probably know somebody'), draw: festBild, out: zurKulisse },
    { id: R('So we played that person'), draw: (ctx, t, s) => D.pappbuehne(ctx, t, buehneCam(t, s), buehneP(t, s)), out: kulissenfahrt },
    { id: R('And a real skeptic'), draw: (ctx, t, s) => D.verhoer(ctx, t, verhoerCam(t, s), verhoerP(t, s)), out: mitgehen },
    { id: R('So the answer to the next'), draw: dachBild, out: sonneWirdLampe },
    { id: R('If the sun were heating'), draw: turm, out: spurenWerdenAbdruck, fast: (s) => [[turmZeit(s).hoch, turmZeit(s).hoch + 0.9], [turmZeit(s).ballon + 0.2, turmZeit(s).ballon + 1.4], [turmZeit(s).unten, turmZeit(s).unten + 1]] },
    { id: R('That pattern is the'), draw: (ctx, t, s) => D.druckbild(ctx, t, druckCam(t, s), druckP(t, s)), out: insArchiv },
    { id: R('Ben Santer has spent'), draw: archivBild, out: (next, s) => openInto([D.ARCHIV.frame[0] - archivX(s.b, s), D.ARCHIV.frame[1], D.ARCHIV.frame[2]]) },
    { id: R("All right, so it's us"), draw: rechnungBild, screen: D.RAHMEN, out: hinunter, fast: (s) => [[rollt(s), rollt(s) + 1]] },
    { id: R('Why should somebody who'), draw: zimmerBild, out: null },
    { id: R('This would be the moment'), pre: ZEILENSTART(R('This would be the moment')) - T.MR(3), draw: pult, out: (next, s) => portal({ A: (t) => handglas(t, s), B: (t) => feld(quittungCam(t, next.s), 1, [420, 546, 504, 700]), lead: 0.45, dur: 1.2, rad: 0.2 }) },
    { id: R('"If you\'re struggling'), draw: quittungBild, out: muenzenWerdenLampen },
    { id: R('And Gemini needed only'), draw: (ctx, t, s) => D.kinoschild(ctx, t, kinoCam(t, s), kinoP(t, s)), out: kippt },
    { id: R('You probably know that'), draw: schuldBild, out: bodenKlappt, fast: (s) => [[s.w('airport') - 0.55, s.w('airport') + 0.35], [s.w('feel like') - 0.35, s.w('feel like') + 0.65]] },
    { id: R('Ask people in Germany'), draw: platzBild, out: inDenTopf },
    { id: R('Katharine Hayhoe is a'), draw: saalBild, out: () => openInto(D.LEINWAND) },
  ];
};
