// Gemeinsame Bauteile von Film #130. Gebaut vom Hook-Agenten, benutzt von allen Stationen, nicht nachbauen.
//
//   zeilen(T)       Satzanfang → Zeilennummer                     maschine(…)     CLAUDE, GEMINI, GPT ASTRA als Cyan-Scheiben
//   topf(…)         der goldene Suppentopf = das Geld              topfRand(…)     Schrift, die in seinen Rand getrieben ist
//   hahn(…)         Messinghahn mit Handrad                        tropfen(…)      ein einzelner Tropfen, golden oder Wasser
//   zehnHaehne(…)   die Wand mit zehn Hähnen, ein goldener Tropfen  vorhang(…)      der Vorhang mit glühendem Spalt
//
// Alles sind reine Funktionen von t. Größen in px, das Korn bleibt in jeder Größe 1:1.
import fs from 'node:fs';
import {
  blob, clamp, form, halo, lin, memo, mix, mixHex, orb, orbIn, osc, P, plate, prng, rgba, s2, scaled, sh, type, W, H, widthOf,
} from '../../../../bausatz/index.mjs';

// ── Zeilen ──
const nackt = (text) => String(text).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const ZEILEN = JSON.parse(fs.readFileSync(new URL('../data/rows.json', import.meta.url), 'utf8'));

/**
 * const R = zeilen(T): R('Think of a bathtub') → '1.44'. Groß, klein und Satzzeichen zählen nicht, gesucht wird am Satzanfang.
 * Bei keinem oder mehreren Treffern ein Fehler. Kommt ein Satz mehrmals vor, nennt das zweite Argument den Treffer: R('Want to learn', 2) = der zweite.
 * T ist die Zeitleiste der Szene. Sie wird nur gebraucht, um zu prüfen, dass der Satz auch wirklich gesprochen wird.
 */
export const zeilen = (T) => (anfang, n) => {
  const gesucht = nackt(anfang);
  if (!gesucht) throw new Error('zeilen: leerer Satzanfang');
  const treffer = ZEILEN.filter(({ text }) => `${nackt(text)} `.startsWith(gesucht));
  if (!treffer.length) throw new Error(`zeilen: kein Satz beginnt mit „${anfang}“`);
  if (n === undefined && treffer.length > 1) {
    throw new Error(`zeilen: ${treffer.length} Sätze beginnen mit „${anfang}“ (${treffer.map(({ id }) => id).join(', ')}). Länger zitieren oder den Treffer nennen: R('…', 1)`);
  }
  const zeile = treffer[(n ?? 1) - 1];
  if (!zeile) throw new Error(`zeilen: „${anfang}“ hat nur ${treffer.length} Treffer, nicht ${n}`);
  if (T?.gHas && !T.gHas(anfang)) throw new Error(`zeilen: „${anfang}“ steht in rows.json, aber niemand sagt es`);
  return zeile.id;
};

// ── Hilfen ──
const stufe = (a, b, u, n = 16) => mixHex(a, b, Math.round(clamp(u) * n) / n);
const ring = (x, y, aussen, innen) => (c) => {
  c.arc(x, y, aussen, 0, 2 * Math.PI);
  c.closePath();
  c.moveTo(x + innen, y);
  c.arc(x, y, innen, 0, 2 * Math.PI, true);
  c.closePath();
};
const kreis = (x, y, r) => (c) => c.arc(x, y, r, 0, 2 * Math.PI);
const oval = (x, y, rx, ry, a = 0) => (c) => c.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), a, 0, 2 * Math.PI);

// ── die drei Maschinen ──
const NAMEN = { claude: 'CLAUDE', gemini: 'GEMINI', astra: 'GPT ASTRA' };

/** Ein Leuchtring aus Material: Grundton, helle Kante oben links, dunkle Kante unten rechts */
function leuchtring(c, x, y, aussen, innen, on) {
  form(c, ring(x, y, aussen, innen), stufe('#0d3a55', P.c2, on),
    sh(x - aussen, y - aussen * 0.8, x + aussen * 0.25, y + aussen * 0.2, stufe('#1b5874', P.c0, on), 0.92),
    sh(x + aussen, y + aussen * 0.9, x + aussen * 0.05, y + aussen * 0.1, stufe('#07263f', P.c3, on), 0.85));
}

/**
 * maschine(ctx, wer, x, y, r, { t, on, name, dreh }): eine der drei KIs. wer = 'claude' (ein dicker Ring) | 'gemini' (zwei verschränkte Ringe) | 'astra' (Kern mit einem Punkt auf der Umlaufbahn).
 * x, y = Mitte der Scheibe · r = Radius in px, gut von 40 bis 700 · on 0..1 = aus bis leuchtend (0 ist eine dunkle Scheibe, kein Loch)
 * name: true schreibt den Namen darunter, false nicht, 0..1 lässt ihn hinter seiner Grundlinie hochkommen · schrift = Größe des Namens in px, sonst passend zu r, nie unter 26
 * dreh = zusätzliche Drehung der Zeichnung in rad · glanz 0..1 = Lichthof um die Scheibe
 */
export function maschine(ctx, wer, x, y, r, { t = 0, on = 1, name = true, schrift = null, dreh = 0, glanz = 1 } = {}) {
  if (!NAMEN[wer]) throw new Error(`maschine: „${wer}“ gibt es nicht, nur ${Object.keys(NAMEN).join(', ')}`);
  const puls = 1 + osc(t, 0.02, r % 7, 1.4);
  halo(ctx, x, y, r * 2.15 * puls, P.c2, 0.62 * on * glanz);
  scaled(ctx, x, y, r / 100, (c) => {
    // Scheibe: dunkles Glas, Licht von oben links, dünner heller Rand
    form(c, kreis(0, 0, 100), stufe('#0b2440', P.c4, on),
      orbIn(0, 0, 104, '#061a30', 0.85),
      sh(-104, -70, -20, -10, stufe('#17486a', P.c3, on), 0.75));
    form(c, ring(0, 0, 100, 95.5), stufe('#1d5876', P.c1, on), sh(80, 80, -20, -20, stufe('#0b2440', P.c3, on), 0.9));
    if (wer === 'claude') {
      orb(0, 0, 60, P.c2, 0.35 * on)(c);
      leuchtring(c, 0, 0, 74 * (0.985 + 0.015 * puls), 43, on);
    } else if (wer === 'gemini') {
      c.save();
      c.rotate(dreh + 0.12 * Math.sin(t * 0.5));
      const [d, aussen, innen] = [25, 49, 34.5];
      leuchtring(c, d, 0, aussen, innen, on);
      form(c, ring(-d, 0, aussen + 3, innen - 3), stufe('#0b2440', '#0a4058', on)); // Schattenfuge, damit man drüber und drunter liest
      leuchtring(c, -d, 0, aussen, innen, on);
      c.beginPath(); // unten liegt der rechte Ring wieder oben: so sind sie verschränkt
      c.rect(-16, 6, 34, 60);
      c.clip();
      form(c, ring(d, 0, aussen + 3, innen - 3), stufe('#0b2440', '#0a4058', on));
      leuchtring(c, d, 0, aussen, innen, on);
      c.restore();
    } else {
      form(c, kreis(0, 0, 25), stufe('#12425e', P.c1, on), sh(-26, -22, 8, 6, stufe('#1d5876', P.c0, on), 0.95), sh(26, 24, 2, 0, stufe('#0b2440', P.c3, on), 0.8));
      const neigung = dreh - 0.42;
      const winkel = t * 0.9 + 0.6;
      const [a, b] = [79, 41];
      c.strokeStyle = stufe('#1d5876', P.c1, on);
      c.lineWidth = Math.max(3.2, 90 / r);
      c.beginPath();
      c.ellipse(0, 0, a, b, neigung, 0, 2 * Math.PI);
      c.stroke();
      const [px, py] = [a * Math.cos(winkel), b * Math.sin(winkel)];
      const [mx, my] = [px * Math.cos(neigung) - py * Math.sin(neigung), px * Math.sin(neigung) + py * Math.cos(neigung)];
      form(c, kreis(mx, my, 15.5), stufe('#0b2440', '#0a4058', on));
      halo(c, mx, my, 34, P.c1, 0.8 * on);
      form(c, kreis(mx, my, 12), stufe('#2a6d8a', P.c0, on), sh(mx + 12, my + 12, mx - 2, my - 2, stufe('#12425e', P.c2, on), 0.8));
    }
  });
  const share = name === true ? 1 : Number(name) || 0;
  if (share <= 0) return;
  const size = schrift ?? clamp(r * 0.2, 26, 58);
  const base = y + r + size * 1.75;
  ctx.save();
  if (share < 0.999) {
    ctx.beginPath();
    ctx.rect(x - 9 * size, base - size, 18 * size, size * 1.25);
    ctx.clip();
  }
  type(ctx, NAMEN[wer], x, base + (1 - share) * size * 1.2, { size, font: 'sans', weight: 700, sp: size * 0.2, align: 'center', color: stufe('#5f93a8', P.c0, on) });
  ctx.restore();
}

// ── der goldene Topf ──
// Einheiten: 1000 = Breite des Topfs ohne Henkel, Ursprung in der Mitte seines Bodens, y nach unten
const TOPF = { r: 500, hoch: 520, fuss: 452, wand: 30 };

/** Umriss des Topfkörpers: oben die vordere Kante der Öffnung, unten rund */
const koerper = (ry, unten = 0) => (c) => {
  c.moveTo(-TOPF.r, -TOPF.hoch);
  c.ellipse(0, -TOPF.hoch, TOPF.r, ry, 0, Math.PI, 0, true);
  c.bezierCurveTo(TOPF.r - 4, -TOPF.hoch * 0.35, TOPF.fuss + 34, -70, TOPF.fuss - 26, -26 + unten);
  c.ellipse(0, -26 + unten, TOPF.fuss - 26, ry * 0.8 + 22, 0, 0, Math.PI);
  c.bezierCurveTo(-TOPF.fuss - 34, -70, -TOPF.r + 4, -TOPF.hoch * 0.35, -TOPF.r, -TOPF.hoch);
  c.closePath();
};

/** Ein Henkel: ein flacher Bügel an der Seite. side −1 links, 1 rechts */
function henkel(c, side, hell) {
  const p = [[486, -412], [560, -432], [600, -396], [600, -330], [560, -296], [480, -312], [482, -338], [548, -330], [566, -348], [566, -378], [546, -396], [486, -384]];
  form(c, (q) => blob(q, p.map(([x, y]) => [side * x, y]), { k: 0.75 }), P.g3,
    sh(0, -440, 0, -350, side === hell ? P.g1 : P.g2, 0.9), sh(0, -290, 0, -350, P.g5, 0.85));
}

/**
 * topf(ctx, x, y, breite, { fuell, t, deckel, kipp, umriss, schnitt, glanz, licht, rand }): der goldene Suppentopf = das Geld. Breit, niedrig, zwei Henkel, nie ein Krug.
 * x, y = Mitte des Bodens, auf dem er steht · breite = Breite des Körpers in px. Mit Henkeln 1,2 × breite, Höhe 0,52 × breite
 * fuell 0..1 = Füllstand (0 leer) · deckel: null ohne, 0 geschlossen … 1 hoch angehoben · kipp = wie weit man von oben hineinsieht (0 von der Seite, 1 ein gutes Stück)
 * umriss: true = ein fehlender Topf, nur gestrichelt · schnitt: true = vorn aufgeschnitten, man sieht den Füllstand · strich = Farbe der gestrichelten Linie
 * glanz 0..1 = Schein des Goldes nach oben · licht −1 | 1 = von welcher Seite das Licht kommt · rand(c) zeichnet auf den Topf, in seinen Einheiten, siehe topfRand()
 */
export function topf(ctx, x, y, breite, {
  fuell = 1, t = 0, deckel = null, kipp = 0.5, umriss = false, schnitt = false, glanz = 1, licht = -1, strich = P.g2, rand = null,
} = {}) {
  const ry = 24 + 90 * kipp;
  const oben = -TOPF.hoch;
  scaled(ctx, x, y, breite / 1000, (c) => {
    if (umriss) {
      const dick = Math.max(6, 3200 / breite);
      Object.assign(c, { strokeStyle: strich, lineWidth: dick, lineCap: 'round' });
      c.setLineDash([dick * 3.4, dick * 2.6]);
      c.lineDashOffset = -t * 14;
      c.beginPath();
      koerper(ry)(c);
      c.stroke();
      c.beginPath();
      c.ellipse(0, oben, TOPF.r, ry, 0, Math.PI, 2 * Math.PI);
      c.stroke();
      for (const side of [-1, 1]) {
        c.beginPath();
        blob(c, [[492, -412], [566, -430], [600, -392], [598, -334], [558, -298], [486, -312]].map(([px, py]) => [side * px, py]), { close: false, k: 0.75 });
        c.stroke();
      }
      c.setLineDash([]);
      return;
    }
    const innenRx = TOPF.r - TOPF.wand;
    const innenRy = Math.max(6, ry - TOPF.wand * 0.35);
    const welle = osc(t, 3, 2, 1.6);
    const stand = mix(-48, oben + 26, clamp(fuell)); // Höhe des Goldes im Topf
    if (fuell > 0.02) halo(c, 0, oben, 620 + 20 * osc(t, 1, 4), P.g2, 0.7 * glanz * fuell, { flat: 0.72 });

    henkel(c, -1, licht);
    henkel(c, 1, licht);
    // hintere Innenwand und das Gold darin
    form(c, oval(0, oben, TOPF.r + 12, ry + 7), P.g3, sh(licht * TOPF.r, 0, -licht * 100, 0, P.g1, 0.9), sh(-licht * TOPF.r, 0, -licht * 200, 0, P.g4, 0.7));
    form(c, oval(0, oben, innenRx, innenRy), '#3a2114', sh(0, oben - ry, 0, oben + ry * 0.4, stufe('#5b3a1c', P.g4, fuell), 0.9), (q) => {
      if (fuell <= 0.02) return;
      const tiefe = stand - oben;
      form(q, oval(0, oben + tiefe * 0.9 + welle * 0.4, innenRx * (1 - tiefe / 6000), innenRy), P.g2,
        orb(-licht * -170, oben + tiefe * 0.9 - 6, 330, P.g0, 0.95), sh(-licht * 480, 0, -licht * 130, 0, P.g3, 0.7));
    });
    // Körper
    form(c, koerper(ry), P.g3,
      sh(licht * 520, -300, licht * 190, -270, P.g2, 0.95),
      sh(licht * 505, -300, licht * 390, -300, P.g1, 0.9),
      sh(-licht * 440, -200, licht * 60, -260, P.g4, 0.95),
      sh(-licht * 500, -190, -licht * 190, -235, P.g5, 0.85),
      sh(0, 10, 0, -230, P.g5, 0.8),
      sh(0, oben + ry * 0.5, 0, oben + ry + 46, P.g5, 0.5));
    if (schnitt) {
      const vorn = (c2) => { // Fenster in der vorderen Wand
        c2.moveTo(-innenRx + 26, oben + ry + 70);
        c2.ellipse(0, oben + 70, innenRx - 26, ry, 0, Math.PI, 0, true);
        c2.bezierCurveTo(TOPF.r - 62, oben * 0.4, TOPF.fuss - 26, -110, TOPF.fuss - 84, -74);
        c2.ellipse(0, -74, TOPF.fuss - 84, ry * 0.7 + 10, 0, 0, Math.PI);
        c2.bezierCurveTo(-TOPF.fuss + 26, -110, -TOPF.r + 62, oben * 0.4, -innenRx + 26, oben + ry + 70);
        c2.closePath();
      };
      const spiegel = mix(-40, oben + 96, clamp(fuell));
      form(c, vorn, '#2a1712', sh(0, oben, 0, -120, '#4a2c19', 0.8), (q) => {
        if (fuell <= 0.005) return;
        form(q, [[-520, spiegel], [520, spiegel], [520, 60], [-520, 60]], P.g3,
          sh(0, 40, 0, spiegel, P.g4, 0.8), sh(licht * 480, -200, licht * 60, -200, P.g2, 0.9));
        form(q, oval(0, spiegel + welle, TOPF.r - 40, ry * 0.8), P.g2, orb(licht * 130, spiegel, 300, P.g0, 0.9));
      });
      c.strokeStyle = P.g1;
      c.lineWidth = 9;
      c.beginPath();
      vorn(c);
      c.stroke();
    }
    // umgelegter Rand
    form(c, (q) => {
      q.ellipse(0, oben, TOPF.r + 12, ry + 7, 0, 0, Math.PI);
      q.ellipse(0, oben, TOPF.r - 14, ry - 9, 0, Math.PI, 0, true);
      q.closePath();
    }, P.g2, sh(licht * 520, 0, licht * 40, 0, P.g0, 0.95), sh(-licht * 520, 0, -licht * 90, 0, P.g4, 0.85));
    if (rand) {
      c.save();
      rand(c, { ry, oben });
      c.restore();
    }
    if (deckel !== null) {
      const hoch = 260 * deckel;
      c.save();
      c.translate(140 * deckel, oben - hoch - 4);
      c.rotate(0.16 * deckel);
      form(c, (q) => {
        q.moveTo(-514, 0);
        q.bezierCurveTo(-430, -96 - ry * 0.5, -180, -128 - ry * 0.5, 0, -128 - ry * 0.5);
        q.bezierCurveTo(180, -128 - ry * 0.5, 430, -96 - ry * 0.5, 514, 0);
        q.ellipse(0, 0, 514, ry + 8, 0, 0, Math.PI);
        q.closePath();
      }, P.g3, sh(licht * 500, -60, licht * 60, -40, P.g1, 0.95), sh(-licht * 520, 0, -licht * 60, -40, P.g5, 0.75), sh(0, ry + 14, 0, ry - 34, P.g5, 0.6));
      form(c, (q) => q.roundRect(-74, -196 - ry * 0.5, 148, 40, 20), P.g2, sh(licht * 74, 0, -licht * 30, 0, P.g0, 0.9), sh(0, -150 - ry * 0.5, 0, -178 - ry * 0.5, P.g5, 0.8));
      form(c, (q) => q.roundRect(-26, -166 - ry * 0.5, 52, 46, 8), P.g4);
      c.restore();
    }
  });
}

/**
 * topfRand(c, { ry, oben }, text, { size, tief, weit, share, farbe }): Schrift, die rund um den Topf in sein Blech getrieben ist. Für die Angabe rand in topf():
 *   topf(ctx, x, y, 900, { rand: (c, form) => topfRand(c, form, '$1,000,000,000,000', { size: 128, tief: 150 }) })
 * size in Topf-Einheiten (1000 = Breite des Topfs) · tief = wie weit unter dem Rand die Grundlinie liegt · share 0..1 = von links nach rechts geprägt
 */
export function topfRand(c, { ry, oben }, text, { size = 128, tief = 150, share = 1, sp = 0, farbe = P.g5, font = 'serif', weight = 600 } = {}) {
  const stil = { size, font, weight, sp };
  const weite = widthOf(c, text, stil);
  const radius = TOPF.r - 6;
  for (let i = 0; i < text.length; i++) {
    const an = s2(lin(i / text.length, (i + 3) / (text.length + 2), share));
    if (an <= 0) continue;
    const mitte = widthOf(c, text.slice(0, i), stil) + widthOf(c, text[i], stil) / 2 - weite / 2;
    const winkel = mitte / radius;
    c.save();
    c.translate(radius * Math.sin(winkel), oben + tief + ry * Math.cos(winkel));
    c.transform(Math.cos(winkel), -Math.sin(winkel) * (ry / radius), 0, 1, 0, 0);
    type(c, text[i], 1.5, 3 * an, { ...stil, align: 'center', color: P.g1, a: 0.85 * an });
    type(c, text[i], 0, 0, { ...stil, align: 'center', color: farbe, a: an });
    c.restore();
  }
}

// ── Tropfen und Hahn ──
/**
 * tropfen(ctx, x, y, hoehe, { farbe, schein, wackeln }): ein Tropfen, x, y = seine Mitte. farbe 'gold' | 'wasser'
 * schein 0..1 = Licht, das er auf seine Umgebung wirft (nur Gold leuchtet) · dehn = Streckung nach unten, 1 = in Ruhe
 */
export function tropfen(ctx, x, y, hoehe, { farbe = 'gold', schein = 1, dehn = 1, a = 1 } = {}) {
  const gold = farbe === 'gold';
  if (gold && schein > 0) halo(ctx, x, y, hoehe * 3.6, P.g2, 0.75 * schein * a);
  ctx.save();
  ctx.globalAlpha *= a;
  scaled(ctx, x, y, hoehe / 100, (c) => {
    const l = 50 * dehn;
    form(c, (q) => {
      q.moveTo(0, -l);
      q.bezierCurveTo(6, -l * 0.55, 34, -8, 34, 16);
      q.bezierCurveTo(34, 38, 18, 50 * dehn, 0, 50 * dehn);
      q.bezierCurveTo(-18, 50 * dehn, -34, 38, -34, 16);
      q.bezierCurveTo(-34, -8, -6, -l * 0.55, 0, -l);
      q.closePath();
    }, gold ? P.g2 : '#1c3480',
    sh(-36, -10, 10, 14, gold ? P.g0 : '#7ea4f0', 0.95), sh(36, 44, 4, 10, gold ? P.g3 : '#0b1440', 0.85));
  });
  ctx.restore();
}

/** Messing: hell, Grund, Schatten, je nachdem wie viel Licht darauf fällt (0 = Nacht) */
const messing = (hell) => ({
  licht: stufe('#53639f', P.g1, hell), grund: stufe('#262d62', P.g3, hell), schatten: stufe('#0c1033', P.g5, hell), kante: stufe('#3a4684', P.g2, hell),
});

/** Handrad. von vorn: ein voller Kreis mit fünf Speichen; platt < 1 legt es in die Ebene, wie von der Seite gesehen */
function handrad(c, x, y, r, dreh, m, platt = 1, lichtX = -1) {
  c.save();
  c.translate(x, y);
  const speichen = 5;
  const dick = r * 0.17;
  if (platt < 1) form(c, oval(0, dick * 0.7, r, r * platt), m.schatten); // Dicke des liegenden Rads
  for (let i = 0; i < speichen; i++) {
    const w = dreh + (i / speichen) * 2 * Math.PI;
    const [ex, ey] = [Math.cos(w) * r * 0.9, Math.sin(w) * r * 0.9 * platt];
    const l = Math.hypot(ex, ey) || 1;
    const [nx, ny] = [(-ey / l) * r * 0.075, (ex / l) * r * 0.075];
    form(c, [[nx, ny], [ex + nx, ey + ny], [ex - nx, ey - ny], [-nx, -ny]], m.grund, sh(lichtX * r, -r * platt, 0, 0, m.licht, 0.8));
  }
  form(c, (q) => {
    q.ellipse(0, 0, r, r * platt, 0, 0, 2 * Math.PI);
    q.closePath();
    q.moveTo(r - dick, 0);
    q.ellipse(0, 0, r - dick, Math.max(1, r * platt - dick * Math.max(0.55, platt)), 0, 0, 2 * Math.PI, true);
    q.closePath();
  }, m.grund, sh(lichtX * r, -r * platt, lichtX * r * 0.1, r * 0.1 * platt, m.licht, 0.95), sh(-lichtX * r, r * platt, -lichtX * r * 0.15, 0, m.schatten, 0.8));
  form(c, oval(0, 0, r * 0.2, r * 0.2 * Math.max(0.6, platt)), m.kante, sh(lichtX * r * 0.2, -r * 0.2, 0, r * 0.05, m.licht, 0.9), sh(-lichtX * r * 0.2, r * 0.2, 0, 0, m.schatten, 0.7));
  c.restore();
}

/** Der Strahl unter der Mündung: weit oben, schlanker im Fall, unten offen */
function strahl(c, breit, lang, auf, t, farbe) {
  const w = breit * (0.12 + 0.88 * auf);
  const links = [];
  const rechts = [];
  for (let i = 0; i <= 14; i++) {
    const v = i / 14;
    const schmal = w * (0.5 - 0.16 * Math.min(1, v * 2.2)) + (1.2 + w * 0.02) * Math.sin(v * 17 - t * 9);
    links.push([-schmal, v * lang]);
    rechts.unshift([schmal, v * lang]);
  }
  form(c, [...links, ...rechts], farbe[1], sh(-w * 0.5, 0, 0, 0, farbe[0], 0.85), sh(w * 0.5, 0, w * 0.08, 0, farbe[2], 0.8));
}

/**
 * hahn(ctx, x, y, groesse, { ansicht, auf, t, dreh, tropfen, farbe, fall, hell, licht, rohr }): Messinghahn mit Handrad.
 * x, y = Mitte der Mündung, dort wo das Wasser herauskommt · groesse = Höhe von der Mündung bis zur Oberkante in px, von 60 bis 1500 gut
 * ansicht 'seite' = das Rohr kommt waagrecht von einer Seite, das Rad liegt oben auf der Spindel (der Riese über der Wanne) · 'vorn' = der Hahn sitzt an einer Wand und zeigt zu uns, das Rad ist ein voller Kreis
 * rohr = Länge des Zulaufs bei 'seite' in px, von links. flip: true spiegelt ihn · auf 0..1 = Strahl · fall = wie tief der Strahl fällt in px · dreh = Drehung des Rads in rad, ohne Angabe aus auf
 * tropfen 0..1 = Größe des hängenden Tropfens (nur bei auf 0) · farbe 'wasser' | 'gold' · hell 0..1 = wie viel Licht auf dem Messing liegt · licht −1 | 1 = Seite, von der es kommt
 * Gibt { rad: [x, y, r] } zurück: Mitte und Radius des Handrads auf dem Bild, damit eine Hand es greifen kann.
 */
export function hahn(ctx, x, y, groesse, {
  ansicht = 'seite', auf = 0, t = 0, dreh = null, tropfen: haengt = 0, farbe = 'wasser', fall = 600, hell = 1, licht = -1, rohr = 900, flip = false,
} = {}) {
  const m = messing(hell);
  const k = groesse / 100;
  const winkel = dreh ?? auf * 5;
  const nass = farbe === 'gold' ? [P.g1, P.g2, P.g3] : ['#5f86dc', '#1a2f78', '#0d1a4c'];
  const vorn = ansicht === 'vorn';
  scaled(ctx, x, y, k, (c) => {
    if (auf > 0.004) strahl(c, vorn ? 13 : 20, fall / k, auf, t, nass);
    if (vorn) {
      form(c, kreis(0, -38, 19), m.schatten, sh(licht * 19, -58, 0, -36, m.kante, 0.8)); // Rosette an der Wand
      form(c, (q) => blob(q, [[-9, -40, 1], [9, -40, 1], [10.5, -20], [8.6, 0, 1], [-8.6, 0, 1], [-10.5, -20]]), m.grund,
        sh(licht * 11, -20, -licht * 1, -20, m.licht, 0.95), sh(-licht * 11, -20, licht * 1, -20, m.schatten, 0.9), sh(0, -40, 0, -24, m.schatten, 0.7));
      form(c, (q) => q.roundRect(-10.6, -5, 21.2, 6, 2), m.kante, sh(licht * 11, 0, 0, 0, m.licht, 0.9), sh(-licht * 11, 0, 0, 0, m.schatten, 0.8));
      form(c, kreis(0, -66, 30), null, orb(6, -60, 30, m.schatten, 0.55)); // Schatten des Rads
      handrad(c, 0, -70, 30, winkel, m, 1, licht);
    } else {
      const lang = rohr / k;
      // Zulauf, Körper, Auslauf
      form(c, [[-lang, -58], [-14, -58], [-14, -34], [-lang, -34]], m.grund, sh(0, -60, 0, -46, m.licht, 0.9), sh(0, -32, 0, -44, m.schatten, 0.9));
      for (const fx of [-40, -34]) form(c, (q) => q.roundRect(fx - 3, -62, 5, 32, 1.6), m.kante, sh(0, -62, 0, -48, m.licht, 0.9), sh(0, -30, 0, -44, m.schatten, 0.85));
      form(c, (q) => {
        q.moveTo(-26, -61);
        q.lineTo(-6, -61);
        q.bezierCurveTo(9, -61, 14, -47, 14, -30);
        q.lineTo(12, -1);
        q.lineTo(-12, -1);
        q.lineTo(-12, -24);
        q.bezierCurveTo(-12, -31, -17, -32, -26, -32);
        q.closePath();
      }, m.grund, sh(licht < 0 ? -18 : 15, -64, licht < 0 ? 8 : -6, -36, m.licht, 0.85), sh(licht < 0 ? 16 : -14, -10, licht < 0 ? -4 : 6, -24, m.schatten, 0.85));
      form(c, (q) => q.roundRect(-14.5, -6, 29, 7.5, 2.4), m.kante, sh(licht * 15, 0, 0, 0, m.licht, 0.9), sh(-licht * 15, 0, 0, 0, m.schatten, 0.85));
      // Spindel und Rad
      form(c, (q) => blob(q, [[-24, -60, 1], [-19, -72], [-14, -74, 1], [2, -74, 1], [7, -72], [12, -60, 1]]), m.grund, sh(-24, -66, -4, -66, m.licht, 0.85), sh(12, -62, -6, -66, m.schatten, 0.85));
      form(c, [[-9.4, -92], [-2.6, -92], [-2.6, -73], [-9.4, -73]], m.kante, sh(-10, 0, -5, 0, m.licht, 0.9), sh(-2, 0, -6, 0, m.schatten, 0.9));
      handrad(c, -6, -92, 27, winkel, m, 0.28, licht);
    }
    if (haengt > 0 && auf <= 0.004) tropfen(c, 0, 9.5 * haengt + 0.6, 17 * haengt, { farbe });
  }, 0, flip);
  const [rx, ry, rr] = vorn ? [0, -70, 30] : [-6, -92, 27];
  return { rad: [x + (flip ? -rx : rx) * k, y + ry * k, rr * k] };
}

// ── die Wand mit den zehn Hähnen ──
/** Fluchtpunkt der Wand und die Stelle des letzten Hahns. Er steht vorn rechts, die anderen neun laufen nach links in die Tiefe. */
const FLUCHT = { x: -900, y: 604 };
export const LETZTER = { x: 1390, y: 560, hoch: 46 }; // der goldene Tropfen, genau nach docs/MOTION.md „Nähte“
const TIEFE = 0.141;
/** Punkt der Wand, der vorn (beim letzten Hahn) bei [x, y] läge, i Hähne weiter hinten: [x, y, Maßstab]. haehnePlatz(9) ist der letzte, 0 der erste */
export function haehnePlatz(i, x = LETZTER.x, y = LETZTER.y - 27) {
  const s = 1 / (1 + (9 - i) * TIEFE);
  return [FLUCHT.x + (x - FLUCHT.x) * s, FLUCHT.y + (y - FLUCHT.y) * s, s];
}
const WAND = { boden: 868, rohr: 196, hahn: 262 };

const bodenkante = (x) => FLUCHT.y + (WAND.boden - FLUCHT.y) * ((x - FLUCHT.x) / (LETZTER.x - FLUCHT.x));
const WANDFARBEN = [[0, '#050820'], [0.2, '#0b1030'], [0.5, '#172056'], [1, '#2a3f92']];
const wandFlaeche = () => memo('zehn haehne wand', () => plate(W + 200, H + 200, (px, py) => {
  const [x, y] = [px - 100, py - 100];
  const kante = bodenkante(x);
  const kuehl = 0.34 * Math.exp(-(((x - 420) / 900) ** 2) - ((y - 160) / 420) ** 2); // ein Rest Licht oben links, dort steht die Schrift
  return clamp(0.2 + kuehl + 0.08 * lin(kante, kante - 500, y) - 0.12 * lin(kante - 90, kante, y));
}, WANDFARBEN, { grain: 0.22, seed: 21 }));
const bodenFlaeche = () => memo('zehn haehne boden', () => plate(W + 200, 520, (px, py) => clamp(0.09 + 0.2 * lin(420, 0, py) + 0.06 * lin(200, 1500, px)), WANDFARBEN, { grain: 0.24, seed: 23 }));

const warmesLicht = () => memo('zehn haehne schein', () => plate(1500, 1300, (x, y) => {
  const d = Math.hypot(x - 750, (y - 650) * 1.12) / 640;
  return Math.exp(-((d * 1.9) ** 1.35)) * lin(1.0, 0.7, d);
}, [[0, '#5a3520', 0], [0.02, '#5a3520', 0], [0.1, '#5a3520', 0.14], [0.4, '#7a4a26', 0.6], [0.75, '#c98a3c', 0.86], [1, P.g1, 1]], { grain: 0.34, seed: 22 }));

/**
 * zehnHaehne(ctx, { t, glut, dreh, zeig, tropfen }): das ganze Bild „eine Chance von zehn“. Lange dunkle Wand in Flucht, zehn Hähne, nur am letzten hängt ein goldener Tropfen (x 1390, y 560, 46 px).
 * glut 0..1 = Licht des Tropfens · dreh = Drehung des letzten Handrads in rad · tropfen: false lässt ihn weg, wenn ihn ein Übergang selbst zeichnet
 * haehne(i) 0..1 = wie weit Hahn i schon da ist (0 … 9, er wächst aus seinem Rohr) · rohre: false lässt Rohre und Hähne weg, nur die Wand · zittern = kleine Unruhe des Tropfens
 * Freie Wand für Schrift: x 90 … 1180, y 80 … 380. Gibt { rad: [x, y, r] } des letzten Hahns zurück.
 */
export function zehnHaehne(ctx, { t = 0, glut = 1, dreh = 0, tropfen: mitTropfen = true, haehne = () => 1, rohre = true, zittern = 0, stufen = 12 } = {}) {
  ctx.drawImage(wandFlaeche(), -100, -100);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-100, bodenkante(-100));
  ctx.lineTo(W + 100, bodenkante(W + 100));
  ctx.lineTo(W + 100, H + 100);
  ctx.lineTo(-100, H + 100);
  ctx.clip();
  ctx.drawImage(bodenFlaeche(), -100, bodenkante(-100) - 10);
  ctx.restore();
  const atem = 1 + osc(t, 0.035, 3, 1.7);
  if (glut > 0) {
    ctx.save();
    ctx.globalAlpha *= clamp(0.95 * glut * atem);
    ctx.drawImage(warmesLicht(), LETZTER.x - 750, LETZTER.y - 650);
    ctx.restore();
  }
  // Fugen der Wand und die Bodenkante
  ctx.save();
  ctx.strokeStyle = rgba('#050820', 0.55);
  ctx.lineWidth = 3;
  for (const y of [-160, 60, 330, 640]) {
    const [a, b] = [haehnePlatz(-3, LETZTER.x, y), haehnePlatz(12, LETZTER.x, y)];
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.stroke();
  }
  ctx.restore();
  let rad = null;
  if (!rohre) return { rad };
  // Sammelrohr oben, davon zehn Fallrohre
  const [l, r] = [haehnePlatz(-4, LETZTER.x, WAND.rohr), haehnePlatz(12.5, LETZTER.x, WAND.rohr)];
  const quer = (d) => [[l[0], l[1] - d * l[2]], [r[0], r[1] - d * r[2]], [r[0], r[1] + d * r[2]], [l[0], l[1] + d * l[2]]];
  form(ctx, quer(19).map(([x, y]) => [x, y + 16]), rgba('#040618', 0.6));
  form(ctx, quer(15), '#232b62', sh(0, l[1] - 26, 0, l[1] + 60, '#46559c', 0.5), sh(LETZTER.x + 60, 330, LETZTER.x - 60, 150, P.g4, 0.55 * glut));
  for (let i = 0; i < 10; i++) {
    const da = clamp(haehne(i));
    if (da <= 0) continue;
    const [x, y, s] = haehnePlatz(i);
    const nah = i === 9 ? 1 : 0.62 * Math.exp(-(9 - i) * 0.85);
    const hell = Math.round(nah * glut * stufen) / stufen;
    const von = haehnePlatz(i, LETZTER.x, WAND.rohr)[1];
    const bis = y - WAND.hahn * 0.38 * s;
    const m = messing(hell);
    form(ctx, [[x + 8 * s, von], [x + 24 * s, von], [x + 24 * s, mix(von, bis, da)], [x + 8 * s, mix(von, bis, da)]], rgba('#040618', 0.45));
    form(ctx, [[x - 9 * s, von], [x + 9 * s, von], [x + 9 * s, mix(von, bis, da)], [x - 9 * s, mix(von, bis, da)]], m.grund, sh(x - 10 * s, 0, x + 1, 0, m.licht, 0.7), sh(x + 10 * s, 0, x, 0, m.schatten, 0.85));
    form(ctx, (c) => c.roundRect(x - 16 * s, von - 18 * s, 32 * s, 36 * s, 5 * s), m.kante, sh(x - 16 * s, von - 18 * s, x + 4, von + 6, m.licht, 0.6), sh(x + 16 * s, von + 18 * s, x, von, m.schatten, 0.8));
    const gross = s2(lin(0.45, 1, da));
    if (gross > 0) {
      const gebaut = hahn(ctx, x, y, WAND.hahn * s * gross, { ansicht: 'vorn', hell, licht: i === 9 ? -1 : 1, dreh: (i === 9 ? dreh : 0) + i * 0.37, t });
      if (i === 9) rad = gebaut.rad;
    }
  }
  if (mitTropfen) goldTropfen(ctx, t, { glut, zittern });
  return { rad };
}

/** Der eine goldene Tropfen am zehnten Hahn, allein: für Übergänge, die ihn weitertragen */
export function goldTropfen(ctx, t, { glut = 1, zittern = 0, x = LETZTER.x, y = LETZTER.y, hoch = LETZTER.hoch } = {}) {
  const lang = 1 + 0.03 * Math.sin(t * 2.1) + zittern * 0.1 * Math.sin(t * 23);
  tropfen(ctx, x + zittern * 1.6 * Math.sin(t * 31), y, hoch, { schein: 0.9 * glut, dehn: lang, a: clamp(glut * 3) });
}

// ── der Vorhang ──
/**
 * vorhang(ctx, x, y, w, h, { spalt, wo, glut, t, farbe, falten, stufen, stange, auf }): zwei zugezogene Stoffbahnen, dazwischen ein glühender Spalt.
 * x, y, w, h = Fläche des ganzen Vorhangs in px · spalt = Breite des Spalts in px · wo 0..1 = wo der Spalt liegt · glut 0..1 = Hitze dahinter: der Stoff scheint durch, je näher am Spalt, desto mehr
 * farbe = Grundton des Stoffs ('#…'), so sieht er im Dunkeln aus · licht = Farbe, in der er durchscheint · falten = Zahl der Falten über die ganze Breite
 * stufen 0..1 = jede Falte wird ein eigener, von links nach rechts hellerer Balken (die Messstreifen im Hook) · stange: true zeichnet Stange und Ringe
 * auf(ctx, i, [von, bis]) malt auf den Stoff, etwa Schrift: wird je Falte ein wenig versetzt, damit sie im Stoff liegt. [von, bis] = x-Bereich dieser Falte: was außerhalb liegt, weglassen, das spart viel Zeit
 * hell = [Kern, Rand, Schein] des Lichts im Spalt, sonst Weißgold (für Mondlicht andere Farben)
 * hinten: false lässt das Licht hinter dem Spalt weg, wenn dort etwas anderes liegt
 */
export function vorhang(ctx, x, y, w, h, {
  spalt = 14, wo = 0.5, glut = 0.5, t = 0, farbe = '#241f52', licht = '#c9742c', falten = 16, stufen = 0, stange = false, auf = null, hinten = true, hell = [P.g0, P.g1, P.amber], luft = 0,
} = {}) {
  const mitte = x + w * wo;
  const zufall = memo(`vorhang zufall ${falten}`, () => {
    const p = prng(77 + falten);
    return Array.from({ length: falten * 2 + 4 }, () => p());
  });
  const links = Math.max(1, Math.round(falten * wo));
  const rechts = Math.max(1, falten - links);
  // Kanten der Falten, von links nach rechts. Der Stoff hängt oben fest und bewegt sich unten ein wenig mehr.
  const weht = (i, v) => (3 + 5 * v) * Math.min(w / 1230, h / 300) * Math.sin(v * 3.1 + i * 1.9 + t * 0.62) * (0.35 + v) + 2 * v * Math.sin(t * 0.9 + i);
  const kante = (basis, i, fest) => Array.from({ length: 9 }, (_, k) => {
    const v = k / 8;
    return [basis + (fest ? 0 : weht(i, v)), y + v * h];
  });
  const bahn = (von, bis, n, seite) => Array.from({ length: n + 1 }, (_, i) => {
    const streu = i && i < n ? (zufall[i + (seite > 0 ? falten : 0)] - 0.5) * 0.42 : 0;
    const basis = mix(von, bis, (i + streu) / n);
    const amSpalt = seite < 0 ? i === n : i === 0;
    return kante(basis, i + (seite > 0 ? 9 : 0), !amSpalt && (seite < 0 ? i === 0 : i === n)).map(([px, py], k) => [amSpalt ? px + seite * (spalt * 0.16) * Math.sin(k * 0.9 + 1.2) : px, py]);
  });
  const linke = bahn(x, mitte - spalt / 2, links, -1);
  const rechte = bahn(mitte + spalt / 2, x + w, rechts, 1);
  // Ein Luftzug (0..1) hebt die rechte Bahn: am Spalt am meisten, unten mehr als oben, die Falten legen sich nacheinander schräg
  if (luft > 0) rechte.forEach((k, i) => k.forEach((p, j) => {
    const v = j / 8;
    const nah = (1 - i / rechts) ** 1.4;
    p[0] += luft * w * (0.085 * nah * v ** 1.7 + 0.008 * Math.sin(v * 4.2 - t * 3.4 + i * 0.8) * v);
    p[1] -= luft * h * 0.075 * nah * v ** 2.2;
  }));

  if (hinten) {
    form(ctx, [[mitte - spalt * 3 - 40, y], [mitte + spalt * 3 + 40, y], [mitte + spalt * 3 + 40 + luft * w * 0.09, y + h], [mitte - spalt * 3 - 40, y + h]], hell[1], orb(mitte, y + h * 0.5, h * 0.62, hell[0], 0.95));
  }
  const saum = (i) => 7 * (w / 1230) * (1 + (i % 2)); // die Falten enden nicht alle auf einer Höhe
  const zeichne = (kanten, seite, versatz) => {
    for (let i = 0; i < kanten.length - 1; i++) {
      const [a, b] = [kanten[i], kanten[i + 1]];
      const nr = versatz + i;
      const breit = b[4][0] - a[4][0];
      const xm = (a[4][0] + b[4][0]) / 2;
      const fern = Math.abs(xm - mitte) / w;
      const durch = clamp(glut * Math.exp(-((fern / (0.16 + 0.26 * glut)) ** 1.25)));
      const pfad = [...a, [mix(a[8][0], b[8][0], 0.5), (a[8][1] + b[8][1]) / 2 + saum(nr) + 5], ...b.toReversed()];
      const zu = seite < 0 ? 1 : -1; // Seite der Falte, die zum Spalt schaut
      const [zumLicht, dunkel] = zu > 0 ? [b[4][0], a[4][0]] : [a[4][0], b[4][0]];
      const stand = nr / (falten - 1); // Messstreifen
      const an = s2(lin(stand * 0.72, stand * 0.72 + 0.28, stufen));
      const balken = mixHex(mixHex('#3a2148', '#b5652a', clamp(stand * 1.7)), P.g1, clamp(stand * 1.7 - 0.62));
      form(ctx, pfad, farbe,
        (c) => { // der Stoff scheint durch
          c.save();
          c.globalAlpha *= durch * 0.8;
          c.fillStyle = licht;
          c.fillRect(a[4][0] - 60, y - 10, breit + 120, h + 60);
          c.restore();
        },
        an > 0 && ((c) => {
          c.save();
          c.globalAlpha *= an * 0.9;
          c.fillStyle = balken;
          c.fillRect(a[4][0] - 60, y - 10, breit + 120, h + 60);
          c.restore();
        }),
        sh(zumLicht + zu * 2, y, zumLicht - zu * breit * 0.62, y, mixHex(licht, hell[1], 0.35), clamp(0.1 + 0.95 * durch * (1 - an * 0.6))),
        sh(dunkel - zu * 4, y, dunkel + zu * breit * 0.72, y, mixHex(farbe, '#05061a', 0.62), 0.86 - 0.42 * an - 0.2 * durch),
        auf && ((c) => {
          c.save();
          c.translate((zufall[nr % zufall.length] - 0.5) * 2, (zufall[(nr + 5) % zufall.length] - 0.5) * 3.2);
          auf(c, nr, [Math.min(...a.map(([px]) => px)) - 6, Math.max(...b.map(([px]) => px)) + 6]);
          c.restore();
        }),
        auf && sh(dunkel - zu * 4, y, dunkel + zu * breit * 0.3, y, mixHex(farbe, '#05061a', 0.7), 0.3 * (1 - an * 0.5)));
    }
  };
  zeichne(linke, -1, 0);
  zeichne(rechte, 1, links);
  // Glühende Säume am Spalt und das Licht davor
  halo(ctx, mitte, y + h * 0.52, h * (0.42 + 0.3 * glut), hell[2], 0.5 * glut + 0.12, { flat: 1.35 });
  if (stange) {
    const [sy, d] = [y - 16, 9];
    form(ctx, (c) => c.roundRect(x - 60, sy - d, w + 120, 2 * d, d), '#3a2a4a', sh(mitte, sy + d, mitte, sy - d, '#8a5230', 0.7), sh(mitte - 700, sy, mitte - 100, sy, '#15123a', 0.8), sh(mitte + 500, sy, mitte + 90, sy, '#15123a', 0.8));
    [...linke, ...rechte].forEach((punkte, i) => {
      const px = punkte[0][0];
      ctx.save();
      ctx.strokeStyle = mixHex('#2c2450', '#c07a3a', Math.exp(-Math.abs(px - mitte) / 220));
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(px, sy + 4, 8, 16, 0.1 * Math.sin(i), 0, 2 * Math.PI);
      ctx.stroke();
      ctx.restore();
    });
  }
}
