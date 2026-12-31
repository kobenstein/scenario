// Film #130, Station D, Teil 2: Bauteile für scenes/s4a.mjs (Akt 4 bis „the easy way has to be the cheaper way, too.“). Brief und Handschuhfach: lib/brief.mjs
//
//   kirche       ein Kirchenschiff aus leeren Nischen, in einer steht jemand      fachwand   dieselben Bögen als Briefkästen      kachelklapp  Übergang: das Bild klappt Feld für Feld um
//   schalter, taeler   die zwei Schweizer Stromfirmen                              tor        das Gartentor mit dem Schloss          zweiwege     die Stufe in der Rechnung und die zwei Wege
import {
  blob, circlePts, clamp, form, H, halo, layer, limb, lin, LOOK, memo, mix, orb, P, personF, personS, personT, plate, q4, rgba, s2, scaled, sh, spline, stage, trace, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { ki } from './zeichen.mjs';
import { kasten, kiSchatten, kreis, MENGE, oval, rund, SKEPSIS, strich, stufe, wuerfel } from './s4b_teile.mjs';
import { mast } from './s5b_teile.mjs';
import { klipp, sanft, TAU } from './s3_teile.mjs';
import { kleinbrief, TINTE } from './brief.mjs';

const flaechig = (name, b, h, fn, farben, seed, grain = 0.4) => memo(`D4 ${name}`, () => plate(b, h, fn, farben, { grain, seed }));
const fleck = (x, y, cx, cy, rx, ry, e = 2) => Math.exp(-(Math.hypot((x - cx) / rx, (y - cy) / ry) ** e));

// ════ 4.01 · die Kirche der leeren Nischen ════
export const kirchS = (v) => stage({ x: mix(-0.6, 0.9, v), h: mix(5.2, 6.2, v), d: mix(6.5, 1.5, v), yh: 610, f: 1240 });
const ENDE = 74; // so weit weg steht die Stirnwand
const FENSTER = [0, 17.5, 16]; // Mitte x, Mitte y, Breite in m, 16:9
/** Das helle Fenster hinten, in das der Clip zurückgeht: [x, y, breite] auf dem Schirm */
export const kirchfenster = (S) => { const k = S.k(ENDE); const [x, y] = S.pt(FENSTER[0], FENSTER[1], ENDE); return [x - (FENSTER[2] * k) / 2, y - (FENSTER[2] * k * 9) / 32, FENSTER[2] * k]; };
export const HEILIGER = { seite: 1, z: 15.5, y: 3.9 };
/** p: { schein 0..1 */
export function kirche(ctx, t, S, { schein = 1 }) {
  const luft = flaechig('kirchluft', W, H, (x, y) => 0.1 + 0.86 * fleck(x, y, 960, 440, 420, 420, 1.5), [[0, '#0d1236'], [0.35, '#2c3a70'], [0.65, '#8a86a4'], [0.85, '#e6cfa4'], [1, '#fff3cf']], 911, 0.3);
  ctx.drawImage(luft, 0, 0);
  const X = 9.4;
  const farbe = (z, hell = 0) => stufe(stufe('#1b2454', '#d8c4a4', clamp((z - 4) / 74) ** 0.8, 20), '#fff0c8', hell, 8);
  const boden = [S.pt(-X, 0, 0.2), S.pt(X, 0, 0.2), S.pt(X, 0, ENDE), S.pt(-X, 0, ENDE)];
  form(ctx, boden, '#2a3264', sh(0, boden[2][1], 0, boden[2][1] + 330, '#ffe4b0', 0.9));
  // Fenster vorn auf dem Boden gespiegelt
  const k0 = S.k(ENDE);
  const [ex, ey] = S.pt(0, 0, ENDE);
  form(ctx, kasten(S.X(-X, ENDE), S.Y(27, ENDE), 2 * X * k0, 27 * k0), '#cdbb9c', sh(0, S.Y(27, ENDE), 0, ey, '#6a6a94', 0.6));
  const [fx, fy, fb] = kirchfenster(S);
  form(ctx, kasten(fx, fy, fb, (fb * 9) / 16), '#fffbe8');
  halo(ctx, fx + fb / 2, fy + (fb * 9) / 32, 620, '#fff0c4', 0.75);
  form(ctx, [[fx + 20, fy + fb * 0.56], [fx + fb - 20, fy + fb * 0.56], [1500, 1100], [420, 1100]], rgba('#fff0c4', 0.12));
  // die zwei Wände voller Nischen, von hinten nach vorn
  const bogen = (seite, z, y, b, h, weit = 0) => {
    const pts = [[-b / 2 - weit, -weit], [-b / 2 - weit, h * 0.62], ...Array.from({ length: 9 }, (_, i) => { const a = Math.PI - (Math.PI * i) / 8; return [(b / 2 + weit) * Math.cos(a), h * 0.62 + (h * 0.38 + weit) * Math.sin(a)]; }), [b / 2 + weit, h * 0.62], [b / 2 + weit, -weit]];
    return pts.map(([u, v]) => S.pt(seite * X, y + v, Math.max(0.3 - S.d, z + u)));
  };
  for (const seite of [-1, 1]) {
    const wand = [S.pt(seite * X, 0, -1), S.pt(seite * X, 30, -1), S.pt(seite * X, 27, ENDE), S.pt(seite * X, 0, ENDE)];
    form(ctx, wand, '#2f3a72', sh(wand[2][0], 0, seite < 0 ? 60 : W - 60, 0, '#f0d8b0', 0.95));
    for (let j = 27; j >= 0; j--) {
      const z = 2.4 + j * 2.62;
      if (z + S.d < 1.2) continue;
      for (let r = 0; r < 7; r++) {
        const y = 0.7 + r * 3.2;
        const hier = seite === HEILIGER.seite && j === 5 && r === 1;
        if (z < 34) form(ctx, bogen(seite, z, y, 1.62, 2.5, 0.16), farbe(z + 16));
        form(ctx, bogen(seite, z, y, 1.62, 2.5), hier ? '#ffe2a0' : stufe('#0a0e2c', '#8a86a0', clamp((z - 6) / 66), 20), z < 26 && !hier ? sh(S.X(seite * X, z - 0.8), 0, S.X(seite * X, z + 0.5), 0, stufe('#33407c', '#a49cb4', clamp(z / 40), 10), 0.55) : null);
        if (hier) {
          const [px, py] = S.pt(seite * X, y, z);
          const k = S.k(z);
          halo(ctx, px, py - 1.3 * k, 5.4 * k, '#ffe2a0', 0.75 * schein);
          personF(ctx, px, py, 1.78 * k, { t, look: MENGE[3].look, hair: 'bun', arms: 'down', nod: -0.2, l: 1, r: 0.6 });
          strich(ctx, circlePts(px, py - 1.93 * k, 0.36 * k, 30).map(([a, b]) => [a, py - 1.93 * k + (b - py + 1.93 * k) * 0.34]), P.g1, Math.max(2, 0.06 * k), { zu: true });
        }
      }
    }
  }
  // Staub im Licht
  const w = wuerfel('kirchstaub', 912, 120);
  for (let i = 0; i < 34; i++) form(ctx, kreis(500 + 920 * w[i] + 30 * Math.sin(t * 0.4 + i), (240 + 760 * w[i + 40] + t * 12) % 1040, 2 + 2.4 * w[i + 80]), rgba('#fff6d8', 0.35 + 0.25 * Math.sin(t + i)));
}

// ════ 4.02 · die Wand der Briefkästen ════
export const FELDER = { b: 240, h: 205, spalten: 8, zeilen: 4 };
export const MEINER = [4, 1]; // Spalte, Zeile: dein Kasten
export const SCHLITZ = [MEINER[0] * 240 + 120, MEINER[1] * 205 + 92, 152, 20];
export function briefkasten(c, x, y, { mein = false, post = 0, klappe = 0 } = {}) {
  form(c, (q) => { q.moveTo(x + 22, y + 196); q.lineTo(x + 22, y + 82); q.quadraticCurveTo(x + 24, y + 14, x + 120, y + 14); q.quadraticCurveTo(x + 216, y + 14, x + 218, y + 82); q.lineTo(x + 218, y + 196); q.closePath(); }, mein ? '#d99c34' : '#4a6a9c', sh(x + 10, y, x + 120, y + 120, mein ? '#ffeaa8' : '#c4d8ee', 0.75), sh(x + 230, y + 210, x + 130, y + 90, mein ? '#8a5424' : '#1f3264', 0.75));
  form(c, rund(x + 40, y + 78, 160, 28, 8), '#10183c');
  if (post > 0 && post < 1) form(c, kasten(x + 58, y + 92 - 88 * (1 - post) * Math.min(1, post * 5), 124, 88 * (1 - post) * Math.min(1, post * 5)), P.paper, sh(x + 50, y, x + 120, y + 60, '#ffffff', 0.6));
  form(c, [[x + 38, y + 78], [x + 202, y + 78], [x + 202 + 6 * klappe, y + 102 - 34 * klappe], [x + 38 - 6 * klappe, y + 102 - 34 * klappe]], mein ? '#f0c060' : '#7f9cc8', sh(0, y + 74, 0, y + 100, '#ffffff', 0.4));
  form(c, kasten(x + 78, y + 128, 84, 26), mein ? '#fff4d4' : '#c9d4e8');
  strich(c, [[x + 90, y + 141], [x + (mein ? 148 : 132), y + 141]], rgba('#1c2450', 0.7), 6);
  form(c, kreis(x + 192, y + 168, 8), mein ? '#8a5424' : '#1f3264');
}
/** p: { x Postbote, post(spalte) 0..1, klappt } */
export function fachwand(ctx, t, cam, p) {
  const wand = flaechig('fachwand', W + 300, 1100, (x, y) => 0.4 + 0.5 * fleck(x, y, 1310, 420, 900, 560), [[0, '#2a3a6c'], [0.4, '#7f8fa8'], [0.75, '#d8c8a4'], [1, '#fff0c8']], 913);
  const boden = flaechig('fachboden', W + 300, 420, (x, y) => 0.24 + 0.6 * fleck(x, y, 1110, 90, 900, 220), [[0, '#1c2a58'], [0.5, '#7a7a90'], [1, '#e8cfa0']], 914);
  layer(ctx, cam, 1, (c) => {
    c.drawImage(wand, -150, -150);
    c.drawImage(boden, -150, 880);
    form(c, kasten(-150, 852, W + 300, 34), '#33447c', sh(0, 848, 0, 880, '#e8d8b4', 0.6));
    for (let r = 0; r < FELDER.zeilen; r++) for (let s = 0; s < FELDER.spalten; s++) {
      const da = r === 2 ? p.post(s) : 0;
      briefkasten(c, s * FELDER.b, r * FELDER.h, { mein: s === MEINER[0] && r === MEINER[1], post: da, klappe: da > 0 ? Math.sin(Math.PI * clamp(da * 1.05)) : 0 });
    }
    // der Postbote, die Tasche an der Seite
    const h = 620;
    const y = 1010;
    form(c, [[p.x - 60, y], [p.x + 60, y], [p.x + 260, y + 50], [p.x + 110, y + 56]], rgba('#141c44', 0.45));
    personS(c, p.x, y, h, { t, ph: p.x / (0.6 * h), amp: p.geht, look: MENGE[6].look, hair: MENGE[6].hair, arms: 'open', act: 0.5 + 0.25 * Math.sin(p.x / 38), l: 0.9, r: 0.5, nod: 0.25 });
    form(c, rund(p.x - 132, y - 372, 176, 150, 18), '#8a5a3c', sh(p.x - 140, y - 380, p.x - 10, y - 270, '#ffd9a0', 0.8), sh(p.x + 50, y - 220, p.x - 30, y - 300, '#4a2c34', 0.7));
    form(c, kasten(p.x - 134, y - 374, 180, 58), '#a87048', sh(p.x - 140, y - 380, p.x, y - 330, '#ffe0a8', 0.7));
    strich(c, [[p.x - 100, y - 372], [p.x - 26, y - 500]], '#5c3830', 13);
    for (const [i, d] of [0, 34, 62].entries()) form(c, [[p.x - 108 + d, y - 374], [p.x - 108 + d + 40, y - 374], [p.x - 100 + d + 40, y - 420 - 12 * i], [p.x - 100 + d, y - 414 - 12 * i]], ['#fff4dc', '#dfe6f4', '#fbeccb'][i]);
    // er pfeift: kleine Wellen vor dem Mund
    for (let i = 0; i < 3; i++) { const v = (t * 0.9 + i / 3) % 1; const mx = p.x + 70 + 150 * v; const my = y - 545 - 46 * v; strich(c, Array.from({ length: 9 }, (_, k) => [mx + k * 5, my + 9 * Math.sin(k * 0.9 + t * 6)]), rgba('#fff6d8', 0.9 * Math.sin(Math.PI * v)), 6); }
  });
}
/** Übergang: das alte Bild klappt Feld für Feld um, auf der Rückseite sitzt das neue */
export const kachelklapp = ({ lead = 0.55, dur = 1.35 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const { b, h, spalten } = FELDER;
    const zeilen = Math.ceil(H / h);
    const gruppen = [[], [], []]; // noch alt, klappt gerade, schon neu
    for (let r = 0; r < zeilen; r++) for (let s = 0; s < spalten; s++) {
      const weit = Math.hypot(s - 3.5, (r - 2) * 0.9) / 5;
      const v = lin(0.62 * weit, 0.62 * weit + 0.36, u);
      gruppen[v <= 0 ? 0 : v >= 1 ? 2 : 1].push([s, r, v]);
    }
    const flaeche = (liste, malen) => {
      if (!liste.length) return;
      ctx.save();
      ctx.beginPath();
      for (const [s, r] of liste) ctx.rect(s * b - 0.5, r * h - 0.5, b + 1, h + 1);
      ctx.clip();
      malen(ctx);
      ctx.restore();
    };
    ctx.fillStyle = '#0c1130';
    ctx.fillRect(0, 0, W, H);
    flaeche(gruppen[0], before);
    flaeche(gruppen[2], after);
    // Die klappenden Felder einer Spalte haben fast denselben Winkel, darum genügt je Phase ein Durchgang
    for (const [malen, halb] of [[before, 0], [after, 1]]) {
      const teil = gruppen[1].filter(([, , v]) => (v >= 0.5) === Boolean(halb));
      if (!teil.length) continue;
      ctx.save();
      ctx.beginPath();
      for (const [s, r, v] of teil) { const k = Math.abs(Math.cos(Math.PI * s2(v))); ctx.rect(s * b + (b / 2) * (1 - k), r * h - 0.5, b * k, h + 1); }
      ctx.clip();
      malen(ctx);
      for (const [s, r, v] of teil) { const k = Math.abs(Math.cos(Math.PI * s2(v))); ctx.fillStyle = rgba(halb ? '#fff0c8' : '#0c1130', 0.55 * (1 - k)); ctx.fillRect(s * b + (b / 2) * (1 - k), r * h, b * k, h); }
      ctx.restore();
    }
  },
});

// ════ 4.11 · Blick aus dem Fach ════
/** p: { offen 0..1, strom 0..1 } */
export function ausDemFach(ctx, t, cam, p) {
  const himmel = flaechig('fruehling', W + 300, 1100, (x, y) => 0.06 + 0.64 * fleck(x, y, 1500, 480, 700, 440), [[0, '#4a80b0'], [0.4, '#a4cdd0'], [0.75, '#f0e6b8'], [1, '#fffbe4']], 921, 0.25);
  layer(ctx, cam, 0.4, (c) => {
    c.drawImage(himmel, -150, -150);
    form(c, (q) => { q.moveTo(-200, 1200); blob(q, [[-200, 640], [200, 560], [700, 620], [1200, 560], [1700, 610], [2150, 560]], { close: false, move: false }); q.lineTo(2150, 1200); q.closePath(); }, '#8fb48c', sh(1700, 520, 1000, 760, '#f4eab0', 0.8));
  });
  layer(ctx, cam, 0.7, (c) => {
    // das Haus, sein Kabel leuchtet
    form(c, [[1240, 640], [1240, 420], [1420, 300], [1600, 420], [1600, 640]], '#e8d4b0', sh(1610, 400, 1400, 520, '#fffaf0', 0.8), sh(1230, 0, 1330, 0, '#a88f9c', 0.6));
    form(c, [[1210, 436], [1420, 286], [1630, 436], [1606, 452], [1420, 320], [1234, 452]], '#8a4f5c', sh(1640, 400, 1420, 330, '#ffcfa4', 0.7));
    for (const x of [1290, 1470]) form(c, kasten(x, 480, 76, 76), stufe('#6f8fb0', '#fff0a8', p.strom), sh(x, 480, x + 60, 540, '#ffffff', 0.5));
    mast(c, 700, 660, 420, '#4a4a74', '#e8c9a4');
    const draht = Array.from({ length: 25 }, (_, i) => { const v = i / 24; return [mix(766, 1420, v), mix(300, 322, v) + 120 * 4 * v * (1 - v) * 0.5]; });
    strich(c, draht, '#4a4a74', 6);
    if (p.strom > 0) { c.save(); c.globalAlpha *= p.strom; strich(c, draht, '#7fb03c', 11); for (let i = 0; i < 4; i++) { const v = (t * 0.45 + i / 4) % 1; const [a, b] = draht[Math.round(v * 24)]; form(c, kreis(a, b, 15), '#a8d84c', sh(a - 15, b - 15, a + 4, b + 4, '#f8ffd0', 0.9)); } halo(c, 1420, 500, 260, '#fff4a8', 0.6); c.restore(); }
    // blühender Baum
    form(c, limb([[330, 720], [350, 540], [330, 400], [420, 280]], [34, 26, 20, 10]), '#6a4a54', sh(380, 500, 330, 520, '#e8b890', 0.6));
    const w = wuerfel('blueten', 922, 300);
    for (const [bx, by, br] of [[210, 330, 150], [380, 230, 180], [540, 350, 150], [340, 420, 130]]) form(c, kreis(bx, by, br), '#e8c4c0', sh(bx + br, by - br, bx - br * 0.2, by, '#fff6ea', 0.85), sh(bx - br, by + br, bx, by, '#b98a9c', 0.6));
    for (let i = 0; i < 90; i++) form(c, kreis(110 + 560 * w[i], 110 + 420 * w[i + 90], 6 + 8 * w[i + 180]), i % 3 ? '#fff4ec' : '#f0cfcc');
    for (let i = 0; i < 16; i++) { const v = (t * 0.16 + w[i + 200]) % 1; form(c, oval(300 + 900 * v + 120 * w[i], 300 + 420 * v + 40 * Math.sin(t * 2 + i), 9, 5, t + i), '#fff4ec'); }
  });
  // Rahmen der Windschutzscheibe
  layer(ctx, cam, 1, (c) => {
    c.save();
    c.beginPath();
    c.rect(-400, -400, W + 800, H + 800);
    c.moveTo(250, 120);
    c.lineTo(120, 640);
    c.quadraticCurveTo(960, 700, 1800, 640);
    c.lineTo(1670, 120);
    c.quadraticCurveTo(960, 60, 250, 120);
    c.closePath();
    c.clip('evenodd');
    form(c, kasten(-400, -400, W + 800, H + 800), '#2a2f5c', sh(960, 640, 960, 1000, '#c9b49c', 0.5), sh(1900, 0, 1700, 400, '#5a64a0', 0.6));
    c.restore();
    strich(c, [[250, 120], [120, 640]], '#10142f', 14);
    strich(c, [[1670, 120], [1800, 640]], '#10142f', 14);
  });
  // das Fach um uns: dunkler Rand, unten der Haufen
  layer(ctx, cam, 1.35, (c) => {
    for (const [x, y, w, f] of [[540, 960, -0.2, 0], [1430, 984, 0.16, 0], [1160, 950, -0.05, 0]]) { c.save(); c.translate(x, y); c.rotate(w); form(c, kasten(-250, -120, 500, 420), '#6a5a8c', sh(0, -130, 0, 60, '#ffe8b8', 0.75)); form(c, kasten(-250, -120, 500, 74), '#7a5aa0', sh(0, -126, 0, -40, '#ffe8c8', 0.4)); c.restore(); if (x === 1430) { c.save(); c.translate(850, 912); c.rotate(0.1); c.scale(1.9, 1.9); c.translate(0, 190); kleinbrief(c, 270); c.restore(); } }
    const oben = mix(1160, 40, s2(p.offen));
    c.save();
    c.beginPath();
    c.rect(-900, -900, W + 1800, H + 1800);
    c.roundRect(90, oben < 1000 ? oben - 0 : oben, W - 180, 1300, 40);
    c.clip('evenodd');
    form(c, kasten(-900, -900, W + 1800, H + 1800), '#0c1030');
    c.restore();
    c.strokeStyle = rgba('#ffe0a8', 0.7);
    c.lineWidth = 6;
    c.beginPath();
    c.roundRect(90, oben, W - 180, 1300, 40);
    c.stroke();
  });
}
/** Der Scheibenwischer für drehwisch() */
export const wischer = (c, lang) => {
  form(c, kasten(0, -13, lang, 26), '#12163a', sh(0, -16, 0, 6, '#8f9ad0', 0.8));
  form(c, kasten(420, 10, lang - 420, 18), '#05081c');
};

// ════ 4.12 · zwei Stromfirmen ════
const berge = (c, punkte, y1, farbe, schnee) => {
  form(c, [...punkte, [punkte.at(-1)[0], y1], [punkte[0][0], y1]], farbe, sh(1500, 100, 700, 600, '#fff0c8', 0.5));
  if (schnee) for (let i = 1; i < punkte.length - 1; i++) { const [a, b, d] = [punkte[i - 1], punkte[i], punkte[i + 1]]; if (b[1] < a[1] && b[1] < d[1]) { const [l, r] = [[mix(b[0], a[0], 0.34), mix(b[1], a[1], 0.34)], [mix(b[0], d[0], 0.34), mix(b[1], d[1], 0.34)]]; form(c, [b, r, [mix(b[0], r[0], 0.45), r[1] - 14], [b[0] + 6, r[1] + 22], [mix(b[0], l[0], 0.5), l[1] - 16], l], '#f6f8fc', sh(l[0], 0, b[0] + 6, 0, '#a4b4d8', 0.7)); } }
};
const alpen = (c) => {
  c.drawImage(flaechig('alpenhimmel', W + 300, 1000, (x, y) => 0.04 + 0.44 * (y / 900) + 0.14 * fleck(x, y, 1500, 300, 600, 400), [[0, '#3f7fb4'], [0.45, '#74a8c4'], [0.8, '#d8d2b0'], [1, '#fff8dc']], 931, 0.25), -150, -150);
  berge(c, [[-150, 520], [120, 330], [260, 420], [520, 170], [760, 440], [960, 300], [1160, 450], [1420, 150], [1660, 400], [1840, 280], [2100, 470]], 1100, '#6f8cb4', true);
  berge(c, [[-150, 640], [240, 520], [560, 640], [960, 560], [1340, 650], [1720, 520], [2100, 630]], 1100, '#5f8a7c', false);
};
export const HAEUSER2 = [520, 1400];
/** p: { um 0..1 (Hebel nach oben auf GREEN), titel 0..1, land 0..1 } */
export function schalter(ctx, t, cam, p) {
  layer(ctx, cam, 0.5, alpen);
  layer(ctx, cam, 1, (c) => {
    form(c, (q) => { q.moveTo(-200, 1300); q.lineTo(-200, 880); q.quadraticCurveTo(960, 820, 2120, 880); q.lineTo(2120, 1300); q.closePath(); }, '#7aa078', sh(1500, 800, 1200, 1100, '#f4eab0', 0.7));
    HAEUSER2.forEach((x, i) => {
      const f = ['#b98a6a', '#8f94b8'][i];
      form(c, [[x - 270, 900], [x + 270, 900], [x + 420, 950], [x - 150, 954]], rgba('#24405c', 0.35));
      form(c, kasten(x - 270, 330, 540, 570), f, sh(x + 280, 330, x - 40, 640, '#fff2d0', 0.8), sh(x - 290, 0, x - 120, 0, '#4a3a5c', 0.6));
      form(c, [[x - 316, 340], [x, 214], [x + 316, 340], [x + 316, 366], [x - 316, 366]], '#5a3f54', sh(x + 320, 300, x, 330, '#ffd9a4', 0.7));
      for (const d of [-190, 190]) { strich(c, [[x + d, 300], [x + d, 196]], '#3a3f6c', 12); form(c, oval(x + d, 214, 28, 9), '#dfe6f4'); form(c, oval(x + d, 238, 28, 9), '#dfe6f4'); }
      strich(c, [[x - 190, 200], [x + 190, 200]], '#3a3f6c', 6);
      // Schalttafel
      form(c, rund(x - 206, 398, 412, 470, 18), '#f3e6c8', sh(x - 210, 390, x + 60, 620, '#ffffff', 0.6), sh(x + 220, 880, x + 40, 700, '#b89a84', 0.6));
      const v = clamp(p.um * 1.15 - i * 0.15);
      type(c, 'GREEN', x, 482, { size: 86, align: 'center', color: stufe('#a8b0a0', '#2f7a4c', v) });
      type(c, 'OLD KIND', x, 846, { size: 62, align: 'center', color: stufe('#5a4a6c', '#b4a8a4', v) });
      halo(c, x, 520, 250, '#d4f0a0', 0.6 * v);
      form(c, rund(x - 40, 512, 80, 270, 20), '#2a2f5c', sh(x - 44, 0, x + 10, 0, '#7f8ac4', 0.7));
      const q = xo(v) + 0.05 * Math.sin(v * 14) * (1 - v);
      const ky = mix(738, 556, q);
      strich(c, [[x, 647], [x, ky]], '#c9cfe4', 26);
      form(c, rund(x - 78, ky - 28, 156, 56, 24), stufe('#8a5a6c', '#4f9a68', v), sh(0, ky - 32, 0, ky + 10, '#ffffff', 0.55), sh(0, ky + 32, 0, ky, '#241c40', 0.6));
    });
    type(c, 'TWO POWER COMPANIES', 960, 116, { size: 88, align: 'center', color: '#1f2c5c', a: p.titel });
    type(c, 'SWITZERLAND', 960, 178, { size: 44, font: 'sans', weight: 700, sp: 12, align: 'center', color: '#1f2c5c', a: p.land });
  });
}

// ════ 4.13, 4.14 · zwei Hänge mit je sechzig Häusern ════
const HANG = () => memo('D4 hang', () => {
  const w = wuerfel('hang', 932, 400);
  return [-1, 1].map((d, s) => Array.from({ length: 60 }, (_, i) => {
    const r = Math.floor(i / 10);
    const k = i % 10;
    const x = 960 + d * (150 + k * 80 + (r % 2) * 34 + (w[i + 60 * s] - 0.5) * 22);
    return { x, y: 846 - r * 62 - k * 24 + (w[i + 60 * s + 120] - 0.5) * 14, g: 1.02 - r * 0.045, nr: w[i + 60 * s + 240], f: i % 4 };
  }).map((q, _, a) => ({ ...q, nr: a.filter((z) => z.nr < q.nr).length })).sort((a, b) => a.y - b.y));
});
/** p: { hell(seite) = wie viele der 60 leuchten, schnee 0..1, text(c) } */
export function taeler(ctx, t, cam, p) {
  layer(ctx, cam, 0.4, alpen);
  layer(ctx, cam, 1, (c) => {
    c.save();
    c.globalAlpha *= 0.62;
    c.fillStyle = '#17265c';
    c.fillRect(-300, -300, W + 600, H + 600);
    c.restore();
    for (const d of [-1, 1]) {
      const X = (x) => 960 + d * x;
      form(c, (q) => { q.moveTo(X(0), 1300); q.lineTo(X(0), 900); q.bezierCurveTo(X(260), 850, X(620), 520, X(1130), 330); q.lineTo(X(1130), 1300); q.closePath(); }, stufe('#2f5a5c', '#c4d4e8', p.schnee, 24), sh(X(60), 940, X(700), 500, stufe('#8fae84', '#ffffff', p.schnee, 24), 0.6), sh(X(1100), 1100, X(500), 800, '#14244c', 0.6));
      for (let r = 0; r < 6; r++) strich(c, Array.from({ length: 13 }, (_, i) => [X(120 + i * 82), 876 - r * 62 - i * 24]), rgba('#f0e0b0', 0.13), 5);
    }
    form(c, [[930, 900], [990, 900], [1120, 1300], [800, 1300]], '#5f93b8', sh(900, 0, 1000, 0, '#e4f4f4', 0.6));
    HANG().forEach((liste, s) => liste.forEach(({ x, y, g, nr, f }) => {
      const an = clamp(p.hell(s) - nr);
      scaled(c, x, y, g, (q) => {
        if (an > 0) halo(q, 0, -22, 74, '#ffeaa0', 0.75 * an);
        form(q, [[-23, 0], [-23, -28], [0, -48], [23, -28], [23, 0]], ['#a88a7c', '#8f8ca8', '#b49c80', '#9a8494'][f], sh(-s ? 24 : -24, -40, 4, -10, '#ffe4bc', 0.4 + 0.3 * an));
        form(q, [[-28, -26], [0, -52], [28, -26], [22, -24], [0, -43], [-22, -24]], stufe('#4a3450', '#f4f8ff', p.schnee, 12));
        form(q, kasten(-10, -24, 20, 17), stufe('#1c2650', '#fff4b8', an));
      });
    }));
    p.text(c);
  });
  if (p.flocken > 0) {
    const w = wuerfel('flocken', 934, 300);
    for (let i = 0; i < 110; i++) { const v = (w[i] + t * (0.5 + 0.4 * w[i + 100])) % 1; form(ctx, kreis((W * w[(i + 200) % 300] + 60 * Math.sin(t * 1.5 + i) + W) % W, -20 + 1120 * v, 3 + 5 * w[(i * 3) % 300]), rgba('#ffffff', 0.85 * p.flocken)); }
  }
}

// ════ 4.15 bis 4.17 · der Brief gegen das Licht ════
export const GEGENLICHT = [1166, 440, 560]; // Blatt: Mitte x, Mitte y, Breite
/** Das Sofa mit dir darauf, als Wasserzeichen. Ursprung Mitte unten, Breite 400 */
function schlafsofa(c, t, a) {
  c.save();
  c.globalAlpha *= a;
  const f = '#a8763a';
  form(c, rund(-190, -140, 380, 110, 34), rgba(f, 0.55));
  form(c, rund(-200, -84, 400, 72, 26), rgba(f, 0.75));
  for (const x of [-206, 150]) form(c, rund(x, -112, 56, 104, 24), rgba(f, 0.85));
  for (const x of [-160, 146]) form(c, kasten(x, -14, 14, 22), f);
  const atem = 5 * Math.sin(t * 1.6);
  form(c, limb([[-96, -100], [-10, -112 - atem], [80, -98], [146, -94]], [27, 40 + atem * 0.4, 28, 15]), '#d9951f', sh(0, -160, 0, -96, '#ffe08a', 0.8));
  form(c, kreis(-124, -112, 27), '#9a6238');
  form(c, (q) => { q.arc(-124, -112, 28, 0.75 * Math.PI, 1.75 * Math.PI); q.closePath(); }, '#4a2c1c');
  form(c, limb([[-20, -100], [6, -66], [2, -34]], [13, 11, 9]), '#c9851a');
  c.restore();
}
/** p: { holt 0..1 (Blatt kommt hoch), zeichen 0..1, schuettelt, naehe } */
export function gegenlicht(ctx, t, cam, p) {
  const licht = flaechig('gegenlicht', W + 300, H + 300, (x, y) => 0.02 + 0.62 * fleck(x, y, 1330, 560, 640, 500), [[0, '#3a5a86'], [0.35, '#94b0ac'], [0.7, '#e0cf9e'], [1, '#fbeabb']], 941, 0.22);
  layer(ctx, cam, 0.4, (c) => {
    c.drawImage(licht, -150, -150);
    form(c, (q) => { q.moveTo(-200, 1200); blob(q, [[-200, 660], [400, 580], [900, 640], [1500, 570], [2150, 640]], { close: false, move: false }); q.lineTo(2150, 1200); q.closePath(); }, '#86a688', sh(1500, 540, 1100, 780, '#f4e4b0', 0.8));
  });
  layer(ctx, cam, 1, (c) => {
    // Auto von innen: Holm, Dach, Brett mit offener Klappe
    form(c, (q) => { q.moveTo(-200, -200); q.lineTo(2200, -200); q.lineTo(2200, 120); q.quadraticCurveTo(1200, 40, 560, 70); q.quadraticCurveTo(330, 90, 120, 700); q.lineTo(-200, 760); q.closePath(); }, '#2a2f5c', sh(1300, 200, 1200, -40, '#a49cb0', 0.5));
    form(c, (q) => { q.moveTo(-200, 1300); q.lineTo(-200, 800); q.quadraticCurveTo(1100, 740, 2200, 860); q.lineTo(2200, 1300); q.closePath(); }, '#2a2f5c', sh(1300, 740, 1300, 1000, '#d8c0a0', 0.65));
    form(c, [[1360, 900], [2000, 930], [2000, 1200], [1360, 1200]], '#0f1332', sh(1980, 940, 1700, 1100, '#e0a45a', 0.6));
    form(c, [[1320, 1050], [2040, 1050], [2100, 1200], [1260, 1200]], '#4a4470', sh(1500, 1040, 1500, 1160, '#ffc87a', 0.5));
    const [bx, by, bw] = GEGENLICHT;
    const act = p.holt;
    const h = 1340;
    const [px, py] = [560, 1480];
    const [hx, hy] = [px + mix(214, 226, act) * h / 1000, py - mix(580, 770, act) * h / 1000];
    const w = mix(0.5, -0.02, act) + 0.012 * Math.sin(t * 1.4) + 0.03 * p.schuettelt * Math.sin(t * 16);
    c.save();
    c.translate(hx, hy);
    c.rotate(w);
    c.translate(bx - (px + 0.226 * h), by - (py - 0.77 * h));
    // das Blatt, das Licht kommt durch
    halo(c, 0, 0, 760, '#fff6d4', 0.5 * act);
    const [b2, h2] = [bw / 2, bw * 0.66];
    form(c, kasten(-b2, -h2, bw, 2 * h2), stufe('#b8a494', '#f2dfae', act, 24), sh(-b2, h2, b2 * 0.4, -h2 * 0.3, '#c49a74', 0.5));
    c.save();
    c.scale(-1, 1); // wir sehen die Rückseite, die Schrift scheint gespiegelt durch
    c.globalAlpha *= 0.3 * (1 - 0.55 * p.zeichen);
    mast(c, -190, -190, 110, TINTE, TINTE);
    for (let i = 0; i < 8; i++) if (i !== 3) strich(c, [[-220, -130 + i * 56], [-220 + [430, 380, 420, 0, 400, 300, 430, 260][i], -130 + i * 56]], TINTE, 12);
    c.restore();
    if (p.zeichen > 0) { halo(c, 0, 30, 330, '#ffe9a4', 0.7 * p.zeichen); c.save(); c.translate(30, 130); c.scale(1.08, 1.08); schlafsofa(c, t, p.zeichen); c.restore(); }
    c.restore();
    personS(c, px, py, h, { t, look: { ...SKEPSIS.look, coat: ['#3f2e70', '#ffd67a', '#37265f'] }, hair: SKEPSIS.hair, arms: 'open', act, l: 0.05, r: 1, front: 0.9, nod: mix(-0.6, 0.35, act) + 0.08 * Math.sin(t * 2.2) });
  });
}

// ════ 4.18 bis 4.20 · das Gartentor ════
export const TOR = { x: 1080, y: 900, halb: 250, h: 560 };
/** p: { ruettelt 0..1, faellt 0..1 (Schloss), auf 0..1, geher(i) 0..1, lampe(i) 0..1, sie 0..1 da, tippt 0..1 } */
export function gartentor(ctx, t, cam, p) {
  const himmel = flaechig('torhimmel', W + 300, 1100, (x, y) => 0.02 + 0.62 * fleck(x, y, 1230, 560, 680, 420), [[0, '#3f6c94'], [0.4, '#9cb8b0'], [0.75, '#e6d3a0'], [1, '#fff0c4']], 951, 0.22);
  const wiese = flaechig('torwiese', W + 300, 620, (x, y) => 0.04 + 0.72 * fleck(x, y, 1230, 40, 640, 360), [[0, '#2c5a5c'], [0.45, '#7a9c78'], [0.8, '#b8b684'], [1, '#ecdca4']], 952);
  const { x, y, halb, h } = TOR;
  layer(ctx, cam, 0.5, (c) => {
    c.drawImage(himmel, -150, -150);
    berge(c, [[-150, 620], [300, 500], [700, 590], [1100, 520], [1500, 600], [1900, 510], [2100, 580]], 1100, '#a4c0a0', false);
  });
  layer(ctx, cam, 1, (c) => {
    c.drawImage(wiese, -150, 660);
    // der Weg führt durchs Tor nach hinten
    form(c, [[x - 420, 1200], [x + 380, 1200], [x + 120, 800], [x + 66, 664], [x - 8, 664], [x - 120, 800]], '#f0dcb0', sh(x, 640, x, 860, '#fffaf0', 0.7), sh(x - 420, 1200, x - 120, 1000, '#b99c84', 0.5));
    // drei Masten mit dem alten Licht, hinter dem Tor
    for (const [i, [lx, ly, g]] of [[x - 128, 716, 0.72], [x + 136, 712, 0.68], [x + 92, 690, 0.46]].entries()) {
      const a = p.lampe(i);
      strich(c, [[lx, ly], [lx, ly - 300 * g]], '#4a4460', 13 * g);
      halo(c, lx, ly - 316 * g, 210 * g, '#ffb85c', 0.95 * a);
      form(c, kreis(lx, ly - 318 * g, 30 * g), stufe('#7f7a8c', '#ffce7a', a), sh(lx - 30, ly - 350 * g, lx, ly - 310 * g, '#ffffff', 0.5));
    }
    // wer fragt, geht hindurch: erst außen an der Mauer entlang bis vor das Tor, dann mit dem Rücken zu uns hinein
    const geher = (hinten) => [0, 1, 2].forEach((i) => {
      const v = p.geher(i);
      const teil = 0.5;
      const ein = lin(teil, 1, v);
      if ((ein > 0.16) !== hinten) return;
      const { look, hair } = MENGE[[4, 1, 2][i]];
      const von = [395, 1775, 250][i];
      const vor = x + [-70, 70, 6][i];
      const quer = lin(0, teil, v);
      const px = mix(vor, x + [-62, 62, 6][i], ein);
      if (v < teil - 0.05) return personS(c, mix(von, vor, quer), 1000, 470, { t, flip: vor < von, ph: (Math.abs(vor - von) * quer) / 282, amp: Math.min(1, v * 12), look, hair, l: 0.6, r: 0.6 });
      if (v < teil) return personT(c, mix(von, vor, quer), 1000, 470, { t, u: lin(teil - 0.05, teil, v), side: vor < von ? -1 : 1, back: 1, look, hair, l: 0.6, r: 0.6 });
      const tief = Math.exp(-1.0 * ein);
      personF(c, px, 664 + 336 * tief * mix(1, 0.92, ein), 470 * tief, { t, back: 1, ph: ein * 2.2, amp: Math.min(1, ein * 8, (1 - ein) * 8), look, hair, l: 0.7, r: 0.8 });
    });
    geher(true);
    // Mauer links und rechts, dann die Flügel
    for (const d of [-1, 1]) {
      const a = d < 0 ? -300 : x + halb + 70;
      const e = d < 0 ? x - halb - 70 : 2300;
      form(c, kasten(a, y - 330, e - a, 350), '#94829a', sh(d < 0 ? e + 20 : a - 20, 0, d < 0 ? e - 420 : a + 420, 0, '#ffecc4', 0.7), sh(0, y + 30, 0, y - 160, '#4a4470', 0.7));
      for (let r = 0; r < 4; r++) for (let k = 0; k < 14; k++) { const bx = (d < 0 ? e : a) + d * (k * 108 + (r % 2) * 54 + 20); if (bx > a + 6 && bx < e - 6) strich(c, [[bx, y - 318 + r * 86], [bx, y - 246 + r * 86]], rgba('#7a6478', 0.32), 5); if (!k && r) strich(c, [[a, y - 330 + r * 86], [e, y - 330 + r * 86]], rgba('#7a6478', 0.32), 5); }
      form(c, kasten(a - 6, y - 352, e - a + 12, 28), '#c4b0a8', sh(0, y - 356, 0, y - 330, '#fff4d8', 0.7));
      const px = x + d * (halb + 36);
      form(c, kasten(px - 42, y - h - 40, 84, h + 70), '#b49c8c', sh(px + 50, 0, px - 20, 0, '#fffaf0', 0.7), sh(px - 50, 0, px, 0, '#6a566c', 0.5));
      form(c, kreis(px, y - h - 78, 44), '#c9b49c', sh(px + 40, y - h - 120, px - 10, y - h - 70, '#fffaf0', 0.8));
    }
    const w = 1.32 * p.auf;
    for (const d of [-1, 1]) {
      const an = x + d * halb;
      const zu = Math.cos(w) * halb; // sichtbare Breite des Flügels
      const X = (v) => an - d * zu * v;
      const kl = (v) => 1 - 0.2 * Math.sin(w) * v; // er schwingt von uns weg, sein freies Ende wird kleiner
      const Y = (v, hoch) => y - 26 - hoch * kl(v) - 40 * Math.sin(w) * v;
      const f = '#2f3a5c';
      for (const hoch of [30, 250, 440]) strich(c, [[X(0), Y(0, hoch)], [X(1), Y(1, hoch)]], f, 17);
      for (let k = 0; k <= 5; k++) { const v = k / 5; const o = 440 + 70 * v; strich(c, [[X(v), Y(v, 10)], [X(v), Y(v, o)]], f, 13); form(c, [[X(v) - 13, Y(v, o)], [X(v), Y(v, o + 40)], [X(v) + 13, Y(v, o)]], f); strich(c, [[X(v) + 4, Y(v, 20)], [X(v) + 4, Y(v, o - 10)]], '#a9b8d8', 3); }
      strich(c, spline([[X(0), Y(0, 440)], [X(0.5), Y(0.5, 470)], [X(1), Y(1, 510)]], 14), f, 15);
    }
    geher(false);
    // das große Schloss. Es war nie zu: der Bügel hängt nur im Ring
    if (p.faellt < 1) {
      const v = p.faellt;
      c.save();
      c.translate(x + 7 * p.ruettelt * Math.sin(t * 34), y - 262 + 640 * v * v);
      c.rotate(0.06 * p.ruettelt * Math.sin(t * 27) + 0.9 * v);
      c.save();
      c.translate(-58, -62);
      c.rotate(-0.62 * s2(lin(0, 0.2, v)) - 0.1);
      strich(c, [[0, 20], [0, -58], ...Array.from({ length: 9 }, (_, i) => { const a = Math.PI + (Math.PI * i) / 8; return [58 + 58 * Math.cos(a), -58 + 58 * Math.sin(a)]; }), [116, -20]], '#8f9ab8', 27);
      strich(c, [[-6, 10], [-6, -60]], '#f4f8ff', 5);
      c.restore();
      form(c, rund(-104, -66, 208, 186, 30), P.g3, sh(-110, -70, 30, 60, P.g0, 0.9), sh(110, 130, 20, 20, P.g5, 0.85));
      form(c, kreis(0, 10, 23), '#4a2c1c');
      form(c, [[-11, 16], [11, 16], [17, 72], [-17, 72]], '#4a2c1c');
      c.restore();
    }
    // sie, mit dem Brief
    if (p.sie > 0) {
      const sx = mix(-160, 400, p.sie);
      const sh0 = 590;
      const sy = 985;
      form(c, [[sx - 60, sy], [sx + 60, sy], [sx - 130, sy + 50], [sx - 260, sy + 46]], rgba('#24405c', 0.4));
      const act = 0.25 + 0.1 * Math.sin(t * 1.3);
      const [hx, hy] = [sx + mix(214, 226, act) * sh0 / 1000, sy - mix(580, 770, act) * sh0 / 1000];
      c.save();
      c.translate(hx + 44, hy - 40);
      c.rotate(0.08 - 0.05 * p.tippt * Math.max(0, Math.sin(t * 13)));
      kleinbrief(c, 150);
      if (p.tippt > 0) for (let i = 0; i < 2; i++) { const v = (t * 2.07 + i * 0.5) % 1; strich(c, circlePts(30, -34, 14 + 70 * v, 40), rgba(P.g3, p.tippt * (1 - v)), 6, { zu: true }); }
      c.restore();
      personS(c, sx, sy, sh0, { t, ph: sx / (0.6 * sh0), amp: p.sie < 1 ? Math.min(1, 8 * (1 - p.sie)) : 0, look: SKEPSIS.look, hair: SKEPSIS.hair, arms: 'open', act, l: 0.3, r: 1, front: 0.7, nod: 0.05 });
    }
  });
}

// ════ 4.21 bis 4.23 · die Stufe und die zwei Wege ════
export const WEG = (x) => 800 - ((x + 100) * 105) / 2120; // Oberkante des bequemen Wegs
const STEIL = () => memo('D4 steil', () => spline([[1180, 742], [1330, 690], [1500, 640], [1430, 570], [1330, 520], [1440, 440], [1580, 380], [1660, 300], [1740, 232]], 80));
/** Wo der Preisblock liegt: u 0..1 = vom bequemen auf den steilen Weg */
export const preisOrt = (u) => {
  if (u <= 0) return [1210, WEG(1210) + 56, 1];
  const p = STEIL();
  const v = clamp(u) * 78;
  const i = Math.min(p.length - 2, Math.floor(v));
  const q = [mix(p[i][0], p[i + 1][0], v - i), mix(p[i][1], p[i + 1][1], v - i)];
  const an = s2(lin(0, 0.24, u));
  return [mix(1210, q[0], an), mix(WEG(1210) + 56, q[1] + 16, an), mix(1, 0.7, s2(u))];
};
const SCHIEBWEG = 78 / 80; // so weit auf dem steilen Weg endet der Block, der Weg ist etwa 1050 lang
const WEGSTART = 1012; // hier stehen sie hinter dem Block, der erste ganz dicht
/** Der Grat des Bergs. Über ihn verschwinden Block und Figuren */
const GRAT = [[900, 780], [1080, 690], [1230, 500], [1420, 360], [1580, 250], [1730, 190], [1860, 260], [2140, 420]];
const grat = (q) => blob(q, GRAT, { close: false, move: false });
const ueberGrat = (c, n, draw) => (n <= 1.03 ? draw(c) : klipp(c, (q) => { q.moveTo(900, 1000); grat(q); q.lineTo(2140, -900); q.lineTo(-900, -900); q.lineTo(-900, 1000); q.closePath(); }, draw));
const steilOrt = (u) => {
  if (u > 1) { const d = (u - 1) * 1050; const v = Math.min(1, d / 40); return [1740 + 30 * v + 0.4 * Math.max(0, d - 40), 232 - 28 * v + Math.max(0, d - 40)]; }
   const p = STEIL(); const v = clamp(u) * (p.length - 1); const i = Math.min(p.length - 2, Math.floor(v)); return [mix(p[i][0], p[i + 1][0], v - i), mix(p[i][1], p[i + 1][1], v - i)]; };
/** p: { stufe 0..1 (Block wächst aus dem Weg), du { x, stolpert 0..1, nach 0..1 }, roll 0..1, ki 0..1 (die drei kommen), schiebt 0..1, ruft 0..1, sie x | null, t1, t2 0..1 } */
export function zweiwege(ctx, t, cam, p) {
  const himmel = flaechig('wegehimmel', W + 300, 1200, (x, y) => 0.02 + 0.5 * lin(100, 900, y) ** 1.1 + 0.3 * fleck(x, y, 1250, 820, 800, 360), [[0, '#2c3a7c'], [0.25, '#5f6ca4'], [0.5, '#b49cac'], [0.72, '#f0cfa4'], [1, '#fff3d0']], 961, 0.3);
  layer(ctx, cam, 0.35, (c) => c.drawImage(himmel, -150, -150));
  layer(ctx, cam, 1, (c) => {
    // der Berg mit dem steilen Weg
    form(c, (q) => { q.moveTo(900, 1000); grat(q); q.lineTo(2140, 1000); q.closePath(); }, '#6a6f9c', sh(1200, 300, 1500, 640, '#f4d4a8', 0.75), sh(2100, 900, 1700, 600, '#2c3468', 0.7));
    const s = STEIL();
    strich(c, s.map(([x, y]) => [x + 5, y + 10]), rgba('#2c3468', 0.5), 32);
    strich(c, s, '#f0dcb4', 26);
    for (let i = 3; i < s.length; i += 4) strich(c, [[s[i][0] - 13, s[i][1]], [s[i][0] + 13, s[i][1]]], rgba('#8a7494', 0.7), 4);
    // der bequeme Weg
    const weg = flaechig('bequem', W + 300, 520, (x, y) => 0.06 + 0.6 * fleck(x, y, 1250, 60, 820, 240), [[0, '#5f5a90'], [0.4, '#b0918c'], [0.75, '#dcc49c'], [1, '#f6e4bc']], 962);
    klipp(c, [[-200, WEG(-200)], [2120, WEG(2120)], [2120, 1400], [-200, 1400]], (q) => q.drawImage(weg, -150, 660, W + 300, 620));
    strich(c, [[-200, WEG(-200)], [2120, WEG(2120)]], '#fffaf0', 6);
    for (let i = 0; i < 9; i++) { const x = -100 + i * 260; strich(c, [[x, 1010 - i * 8], [x + 120, 1004 - i * 8]], rgba('#b99c94', 0.4), 9); }
    // der Preis: ein Block, der aus dem Weg wächst
    const ueber = 0.58 * (p.ueber ?? 0);
    const [bx, by, g] = (() => { const o = preisOrt(p.roll); if (ueber <= 0) return o; const q = steilOrt(SCHIEBWEG + ueber); return [q[0], q[1] + 16, o[2]]; })();
    const hoch = 190 * p.stufe;
    const block = () => {
      if (hoch <= 1) return;
      ueberGrat(c, SCHIEBWEG + ueber, (cc) => klipp(cc, kasten(bx - 400, by - 900, 800, 900 + 4), (q) => scaled(q, bx, by, g, (z) => {
        z.save();
        const w = p.roll > 0 && p.roll < 1 ? 0.09 * Math.sin(p.roll * 46) * lin(0, 0.05, p.roll) * lin(1, 0.93, p.roll) : 0;
        z.rotate(w);
        form(z, [[-128, 6], [140, 6], [250, 30], [-10, 40]], rgba('#4a3a5c', 0.35));
        form(z, kasten(-132, -hoch, 264, 190), P.g3, sh(-140, -hoch - 10, 40, -hoch + 120, P.g0, 0.85), sh(140, 10, 20, -60, P.g5, 0.75));
        form(z, [[-132, -hoch], [132, -hoch], [172, -hoch - 34], [-92, -hoch - 34]], P.g1, sh(-130, 0, 60, 0, '#fffbe4', 0.8));
        form(z, [[132, -hoch], [172, -hoch - 34], [172, 156 - hoch], [132, 190 - hoch]], P.g4, sh(0, 190 - hoch, 0, 40 - hoch, P.g5, 0.7));
        type(z, 'PRICE', 0, -hoch + 122, { size: 92, align: 'center', color: '#5a2f1c', sp: 3 });
        z.restore();
      })));
    };
    const duBild = () => {
      const { x, stolpert, geht } = p.du;
      const y = WEG(x) + 62;
      form(c, oval(x + 20, y + 4, 90, 11), rgba('#4a3a5c', 0.4));
      personS(c, x, y - 10 * Math.sin(Math.PI * stolpert), 400, { t, look: LOOK.yellow, ph: x / 240, amp: geht, bow: 0.62 * Math.sin(Math.PI * Math.min(1, stolpert * 1.1)), arms: stolpert > 0 && stolpert < 1 ? 'carry' : 'down', hold: Math.sin(Math.PI * clamp(stolpert)), low: -0.7 * Math.sin(Math.PI * clamp(stolpert)), l: 0.8, r: 0.5, nod: -0.3 * stolpert });
    };
    if (p.roll > 0.2) { block(); duBild(); } else { duBild(); block(); }
    // die drei kommen von links, schieben ihn an und laufen ihm auf dem steilen Weg nach
    if (p.ki > 0) for (const i of [2, 1, 0]) {
      const wer = ['claude', 'gemini', 'astra'][i];
      const [qx, , qg] = preisOrt(p.roll);
      const da = lin(0.06 * i, 0.82 + 0.06 * i, p.ki);
      const start = [WEGSTART - i * 118, 0];
      const x0 = mix(330 - i * 130, start[0], da);
      const nach = p.roll * SCHIEBWEG + ueber - ((206 + 92 * i) * qg) / 1050; // wie weit er auf dem steilen Weg ist, vorher auf dem bequemen
      const [sx, sy] = steilOrt(nach);
      const hoch = s2(lin(-0.06, 0.05, nach));
      const x = mix(x0 + Math.min(230, qx - 1210), sx, hoch);
      const y = mix(WEG(x) + 58 + 8 * i, sy + 12, hoch);
      const h = 320 * mix(1, Math.min(1, qg * 1.12), hoch) * (1 - 0.36 * s2(lin(0.8, 1.03, nach))); // am Grat kleiner, damit die Köpfe im Bild bleiben
      const lauf = (da < 1 ? x : 1000 + 900 * (p.roll + ueber)) / (0.42 * 320);
      const geht = Math.max(Math.min(1, da * 8, (1 - da) * 8), Math.min(1, p.roll * 20, Math.max((1 - p.roll) * 12, ueber * 20)));
      kiSchatten(c, x, y, h, -0.3, 0.3 * (1 - hoch), '#4a3a5c');
      ueberGrat(c, nach, (cc) => ki(cc, wer, x, y, h, { t: t + i, ph: lauf, amp: 0.8 * geht, lean: 46 * p.schiebt, turn: 0.6 - 0.25 * i * (1 - p.schiebt), arms: 'hold', raise: 0.3 * p.schiebt, talk: i === 1 ? p.ruft : 0, l: 0.25, r: 0.9 }));
    }
    if (p.sie !== null) {
      form(c, [[p.sie - 60, 850], [p.sie + 60, 850], [p.sie - 90, 900], [p.sie - 250, 896]], rgba('#4a3a5c', 0.36));
      personS(c, p.sie, 850, 556, { t, ph: p.sie / 333.6, amp: p.geht, look: SKEPSIS.look, hair: SKEPSIS.hair, arms: 'down', l: 0.12, r: 0.6, front: 0.8, nod: 0.12 + 0.05 * Math.sin(1.3 * t) });
    }
    p.text?.(c);
  });
}
