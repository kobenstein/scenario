// Station 1, 1.01 bis 1.31: die vier Worte, die Kameras, wer am Schalter sitzt. Bilder: docs/shots.md, Verwandlungen: Übergangskarte in docs/MOTION.md
import {
  art, at, bk, blob, c3i, c3o, canvas, circlePts, clamp, dress, even, flatLook, form, freeze, glide, H, halo, kf, layer, limb, lin, memo, mix, mixHex, morph, orb, orbIn, orbitStage, osc, P, personF, personS, personT, plate, prng, q4, resample, rgba, ring, rrPts, s2, scaled, sh, soft, spline, spring, stage, STRIDE, type, W, widthOf, words, xo, zoomTo,
} from '../../../../bausatz/index.mjs';
import { hand, handInHand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { auto } from '../lib/s2_teile.mjs';
import { bodenbild, crowd, kamera, kameraPunkte, ki, kreide, laterne, lichtkegel, personOben, REGEL, schattenOben, stiche, strich, tuch, tuchBlende, WHO, zipfel } from '../lib/f131_teile.mjs';
import { blass, innen, RAD, rect, rolle, sicht, st, standbild, wurf } from '../lib/hook_teile.mjs';
import {
  autoOben, autoSeite, buchstabe, drohne, ebene, faden, fassade, hinein, kachel, kasten, keystone, knaeuel, LACK, passend, PETROL, pilz, schein, STAHL, stuecke, wagen, XY, zirkel,
} from '../lib/s1_teile.mjs';

/** Was die Verwandlung gerade selbst zeichnet, lässt das Bild weg */
let traeger = null;
const ohne = (what, draw) => { const vorher = traeger; traeger = what; try { draw(); } finally { traeger = vorher; } };
/** Anfang und Ende einer Verwandlung bildgenau: über a (b) Anteile liegt das echte Bild noch (schon) darüber */
const genau = (spec, a, b) => ({ ...spec, fn(ctx, u, before, after, t, s) {
  spec.fn(ctx, u, before, after, t, s);
  if (a && u > 0 && u < a) blass(ctx, 1 - u / a, before);
  if (b && u < 1 && u > 1 - b) blass(ctx, 1 - (1 - u) / b, after);
} });
const du = { look: WHO.du.look, hair: WHO.du.hair };
const voll = rect(-60, -60, W + 120, H + 120);
const dunkelheit = (ctx, a, farbe = '#04111f') => blass(ctx, a, (c) => form(c, voll, farbe));

// ═══ 1.01 · die vier Worte als frische Farbe auf Beton, von ganz unten ═══
const SCHEIBE1 = { x: 1545, y: 232, r: 142 };
const wand1 = () => memo('s1 01 wand', () => plate(W + 180, 1010, (x, y) => {
  const [px, py] = [x - 90, y - 90];
  const weg = Math.hypot(px - SCHEIBE1.x, (py - SCHEIBE1.y) * 0.9);
  return 0.1 + 0.78 * Math.exp(-((weg / 780) ** 1.35)) + 0.025 * Math.sin(px * 0.013 + 2 * Math.sin(py * 0.011));
}, [[0, '#06141f'], [0.3, '#0f3342'], [0.62, '#2b6d7c'], [1, '#a9dfe2']], { grain: 0.4, seed: 101 }));
const flucht = (x, y) => 960 + (x - 960) * mix(0.8, 1, clamp((y + 90) / 1000)); // die Wand läuft nach oben zusammen
const WORTE1 = [['“Deploy', 236], ['total public', 452], ['surveillance.”', 668]];
const schrift01 = () => keystone('01', 2000, 900, 0.84, 960, (q) => {
  for (const [text, y] of WORTE1) { const k = kreide(text, 232, { farbe: '#eef6ee', art: 'farbe', dichte: 1 }); q.drawImage(k.picture, 84, y - k.h * 0.74); }
});
/** Unterkanten der Buchstaben suchen: dort hängt die Farbe */
const tropfen01 = () => memo('s1 01 tropfen', () => {
  const [, q] = canvas(2000, 900); q.drawImage(schrift01(), 0, 0);
  const { data } = q.getImageData(0, 0, 2000, 900);
  const voll_ = (x, y) => data[(Math.round(y) * 2000 + Math.round(x)) * 4 + 3] > 150;
  return [[300, 300, 120, 15], [560, 520, 90, 12], [905, 520, 130, 14], [396, 740, 90, 13], [700, 740, 128, 15], [1000, 740, 76, 12]].flatMap(([x0, y1, long, w]) => {
    let best = null;
    for (let x = x0 - 46; x < x0 + 46; x += 2) for (let y = y1 + 70; y > y1 - 170; y -= 2) if (voll_(x, y) && voll_(x - 7, y - 3) && voll_(x + 7, y - 3)) { if (!best || y > best[1]) best = [x, y]; break; }
    return best ? [[...best, long, w]] : [];
  });
});
function kulisse01(c) {
  c.drawImage(wand1(), -90, -90);
  for (const x of [-420, 60, 540, 1020, 1500, 1980, 2460]) { strich(c, [[flucht(x, -90), -90], [flucht(x, 905), 905]], 'rgba(4,16,26,.62)', 7); strich(c, [[flucht(x, -90) + 6, -90], [flucht(x, 905) + 7, 905]], 'rgba(190,238,240,.2)', 3); }
  for (const y of [-4, 326, 770]) { strich(c, [[-90, y], [W + 90, y]], 'rgba(4,16,26,.5)', 6); strich(c, [[-90, y + 6], [W + 90, y + 6]], 'rgba(190,238,240,.16)', 3); }
  for (const x of [-420, 60, 540, 1020, 1500, 1980]) for (const y of [48, 268, 384, 712]) for (const dx of [70, 410]) form(c, (q) => q.arc(flucht(x + dx, y), y, 9, 0, 7), '#0a2431', sh(flucht(x + dx, y) + 8, y - 8, flucht(x + dx, y) - 4, y + 4, '#7fc3cc', 0.6));
  // nasse Laufspuren im Beton
  const random = prng(11);
  for (let i = 0; i < 26; i++) { const x = random() * 1960; const h = 90 + 420 * random(); form(c, [[x, -90], [x + 26 + 30 * random(), -90], [x + 16, h - 90], [x + 8, h - 90]], null, sh(x, -90, x, h, '#06202c', 0.45)); }
  const schrift = schrift01();
  c.save(); c.globalAlpha *= 0.97; c.drawImage(schrift, 0, 0); c.restore();
  // Licht der Scheibe liegt auch auf der Farbe, links unten versinkt sie im Schatten
  form(c, rect(-90, -90, 2100, 1000), null, sh(-120, 900, 760, 330, '#06202e', 0.55));
  // Gehweg, nass
  form(c, rect(-90, 900, 2100, 280), '#0a1d2a', sh(0, 898, 0, 990, '#3f7f8c', 0.6), sh(0, 1180, 0, 1000, '#040c15', 0.9));
  form(c, rect(-90, 897, 2100, 9), '#6fb3bc');
  for (const [x, w, a] of [[1380, 330, 0.75], [1500, 520, 0.4], [330, 260, 0.2], [820, 200, 0.24]]) halo(c, x, 1010, w, P.c1, a, { flat: 0.12 });
  for (const x of [250, 700, 1150, 1600]) strich(c, [[960 + (x - 960) * 1, 906], [960 + (x - 960) * 1.5, 1180]], 'rgba(3,10,18,.6)', 5);
}
function h01(ctx, t, s) {
  const v = lin(s.a, s.a + 0.95, t);
  const share = lin(s.a, s.b, t);
  const cam = { x: 0, y: mix(16, -10, share), z: mix(1.015, 1.04, share) };
  layer(ctx, cam, 0.9, (c) => {
    c.drawImage(art('s1 01', W + 180, H + 180, (q) => { q.translate(90, 90); kulisse01(q); }), -90, -90);
    // frische Farbe läuft noch
    for (const [i, [x, y, long, w]] of tropfen01().entries()) {
      const l = long * (0.3 + 0.7 * c3o(lin(s.a - 0.4 + i * 0.15, s.b + 1.6, t)));
      form(c, [[x - w * 0.8, y - 10], [x + w * 0.8, y - 10], [x + w * 0.36, y + 12], [x + w * 0.36, y + l], [x - w * 0.36, y + l], [x - w * 0.36, y + 12]], '#dbe7e2'); form(c, (q) => q.ellipse(x, y + l, w * 0.62, w * 0.9, 0, 0, 7), '#f4fbf4');
    }
  });
  layer(ctx, cam, 1, (c) => {
    const { x, y, r } = SCHEIBE1;
    form(c, (q) => q.ellipse(x - 34, y + 40, r * 1.06, r * 1.04, 0, 0, 7), 'rgba(3,18,28,.5)');
    ki(c, 'gemini', x, y + 4 * Math.sin(t * 1.1), r, { name: 'unten', an: at(t, s.w('gemini') - 0.16, 0.4, (z) => z), spricht: 0.6, dreh: -0.12, t, schrift: 58 });
  });
  if (traeger !== 'du') du01(ctx, t, s);
  tuchBlende(ctx, 1 + v, t);
}
/** Du vor der Wand. Beim Umkippen sinkst du als Ganzes aus dem Bild, statt mit der Wand gedehnt zu werden */
function du01(ctx, t, s, tief = 0) {
  const share = lin(s.a, s.b, t);
  layer(ctx, { x: 0, y: mix(16, -10, share) , z: mix(1.015, 1.04, share) }, 1.25, (c) => {
    const [x, y, h] = [1585, 1030 + tief, 330];
    wurf(c, x, y - 4, h, [30, 92], (q) => personF(q, 0, 0, 1000, { look: flatLook('#030b14'), back: 1 }), 0.8);
    personF(c, x, y, h, { ...du, t, back: 1, nod: 0.75, turn: -0.2, l: 0.5, r: 0.6, shade: 0.75 });
  });
}
/** Die Wand kippt nach hinten und liegt als Straße da */
const nach02 = {
  k: 'fn', lead: 0.12, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    if (u >= 0.93) { after(ctx); return; }
    const blatt = stuecke('a', (c) => ohne('du', () => before(c)));
    after(ctx);
    const e = u < 0.62 ? (u / 0.62) ** 2.6 : 1 + 0.03 * Math.sin((u - 0.62) * 34) * (1 - lin(0.62, 0.85, u));
    const oben = mix(0, 250, e); const eng = mix(1, 0.34, e);
    const nass = s2(lin(0.2, 0.62, u));
    blass(ctx, 1 - s2(lin(0.62, 0.92, u)), (c) => {
      for (let y = Math.floor(oben); y < H; y += 6) {
        const z = (y - oben) / (H - oben);
        const tief = z / mix(1, mix(0.3, 1, z), e) ; // hinten gestaucht
        const k = mix(eng, 1, z);
        const src = clamp(1 - (1 - z) * mix(1, 1 / mix(0.55, 1, z), e) / mix(1, 1.82, e * (1 - z)), 0, 0.997);
        void tief;
        c.drawImage(blatt, 0, src * H, W, Math.min(6, H - src * H), 960 - 960 * k * mix(1, 1.25, e), y, W * k * mix(1, 1.25, e), 6.6);
      }
      form(c, [[960 - 1200 * eng, oben], [960 + 1200 * eng, oben], [2160, H], [-240, H]], `rgba(9,26,38,${0.72 * nass})`, sh(960, oben - 10, 960, oben + 420, '#2f6474', 0.5 * nass));
    });
    // Kante der Wand: sie ist dick
    blass(ctx, 1 - s2(lin(0.5, 0.72, u)), (c) => { const d = 46 * Math.sin(Math.min(1, e) * Math.PI) ** 0.7; if (d > 2) form(c, [[960 - 1200 * eng, oben], [960 + 1200 * eng, oben], [960 + 1200 * eng, oben + d], [960 - 1200 * eng, oben + d]], '#7fb3b8', sh(0, oben, 0, oben + d, '#dff3f1', 0.7)); });
    if (u < 0.45) du01(ctx, t, s, 460 * c3i(clamp(u / 0.45)));
  },
};

// ═══ 1.02 · Kreuzung im letzten Licht, schräg von oben ═══
const KREUZ = orbitStage({ at: [0, 0], px: [960, 640], k: 62, tilt: 0.52 });
const K = (x, y, z) => KREUZ.pt(x, y, z);
const boden02 = () => memo('s1 02 boden', () => plate(W + 180, H + 180, (x, y) => {
  const [px, py] = [x - 90, y - 90];
  return 0.17 + 0.5 * Math.exp(-((Math.hypot((px - 960) * 0.8, (py - 260) * 1.5) / 520) ** 1.5)) + 0.16 * Math.exp(-((Math.hypot(px - 1720, (py - 640) * 2) / 420) ** 2));
}, [[0, '#050f1a'], [0.35, '#12303f'], [0.7, '#35707e'], [1, '#8fc4c6']], { grain: 0.42, seed: 102 }));
function kulisse02(c) {
  c.drawImage(boden02(), -90, -90);
  const flach = (x0, x1, z0, z1, farbe, ...steps) => form(c, [K(x0, 0, z0), K(x1, 0, z0), K(x1, 0, z1), K(x0, 0, z1)], farbe, ...steps);
  // Gehwege, erhöht
  for (const [x0, x1] of [[-60, -5.6], [5.6, 60]]) for (const [z0, z1] of [[-12, -5.4], [5.4, 90]]) {
    const innenX = x0 < 0 ? x1 : x0;
    flach(x0, x1, z0, z1, '#24495a', sh(...K(innenX, 0, z0), ...K(innenX + (x0 < 0 ? -9 : 9), 0, z0), '#5e98a4', 0.6), sh(...K(0, 0, z1 > 50 ? 5.4 : -12), ...K(0, 0, z1 > 50 ? 16 : -5), '#0d2331', 0.5));
    form(c, [K(x0, 0, z0), K(x1, 0, z0), K(x1, -0.28, z0), K(x0, -0.28, z0)], '#0a1a26');
    form(c, [K(innenX, 0, z0), K(innenX, 0, z1), K(innenX, -0.22, z1), K(innenX, -0.22, z0)], '#8fc0c6');
  }
  // Streifen
  for (let z = 8; z < 60; z += 4.2) if (z > 8.6) flach(-0.12, 0.12, z, z + 2.2, '#bcd9d8');
  for (let z = -14; z < -10; z += 3.4) flach(-0.12, 0.12, z, z + 2, '#bcd9d8');
  for (const side of [-1, 1]) for (let x = side * 8; Math.abs(x) < 24; x += side * 4) flach(x, x + side * 2.2, -0.12, 0.12, '#9cc3c4');
  for (let x = -5; x < 5.2; x += 1.25) flach(x, x + 0.68, 5.9, 8.2, '#cfe4e1', sh(960, 330, 960, 440, '#7fb0b6', 0.5));
  for (let x = -5; x < 5.2; x += 1.25) flach(x, x + 0.68, -8.3, -6, '#b4d2d2');
  // Häuser: eine Schlucht, durch die das letzte Licht kommt
  const haus02 = (x0, x1, z0, z1, h, cols, rows, seed) => {
    const random = prng(seed);
    const vorn = [K(x0, h, z0), K(x1, h, z0), K(x1, 0, z0), K(x0, 0, z0)];
    const innenX = x0 < 0 ? x1 : x0;
    const seite = [K(innenX, h, z0), K(innenX, h, z1), K(innenX, 0, z1), K(innenX, 0, z0)];
    form(c, seite, '#1b4152', sh(...K(innenX, 2, z1), ...K(innenX, 2, z0), '#a5d2cf', 0.85), sh(...K(innenX, 0, z0), ...K(innenX, h, z0), '#0a1e2b', 0.35));
    fassade(c, seite, 10, rows * 2, () => (random() > 0.78 ? 0.9 : 0), '#123040');
    form(c, vorn, '#0d2735', sh(vorn[x0 < 0 ? 1 : 0][0], 300, vorn[x0 < 0 ? 1 : 0][0] + (x0 < 0 ? -420 : 420), 260, '#2f6676', 0.75), sh(0, vorn[2][1] + 4, 0, vorn[2][1] - 170, '#06131d', 0.8));
    fassade(c, vorn, cols * 2, rows * 2, () => (random() > 0.86 ? 1 : random() > 0.78 ? 0.35 : 0), '#091d29');
    form(c, [K(x0, h, z0), K(x1, h, z0), K(x1, h + 0.5, z0), K(x0, h + 0.5, z0)], '#5e98a4');
  };
  haus02(-34, -9.2, 24, 44, 13, 7, 5, 6); haus02(9.2, 34, 26, 46, 12, 7, 5, 7);
  haus02(-38, -9.2, 9.4, 22, 9.5, 8, 4, 3); haus02(9.2, 40, 9.8, 24, 8.4, 8, 3, 4);
  // vorn: Baumkronen von oben
  for (const [x, z, r] of [[-11.5, -7.6, 2.5], [12.6, -8.2, 2.9], [-16, 7.4, 1.7], [15, 7.6, 1.5]]) {
    const [bx, by] = K(x, 3.2, z); const R = r * KREUZ.k(z);
    form(c, (q) => q.ellipse(...K(x + 0.6, 0, z), R * 1.05, R * 0.5, 0, 0, 7), 'rgba(3,12,20,.55)'); strich(c, [K(x, 0, z), [bx, by]], '#0a1f28', R * 0.16);
    form(c, (q) => blob(q, circlePts(bx, by, R, 34).map(([px, py], i) => { const f = 0.93 + 0.09 * Math.sin(i * 1.85) + 0.05 * Math.cos(i * 0.74 + x); return [bx + (px - bx) * f, by + (py - by) * f * 0.88]; })), '#0f3b42', sh(bx + (960 - bx) * 0.3, by - R, bx, by + R * 0.4, '#4d9a94', 0.85), sh(bx, by + R, bx, by, '#06191f', 0.8)); for (let i = 0; i < 7; i++) { const a = i * 2.4; const [gx, gy] = [bx + Math.cos(a) * R * 0.45, by + Math.sin(a) * R * 0.4]; form(c, (q) => q.ellipse(gx, gy, R * 0.26, R * 0.2, 0, 0, 7), null, sh(gx + (960 - bx) * 0.06, gy - R * 0.2, gx, gy + R * 0.12, '#66b3a8', 0.5)); }
  }
}
const PORTAL = { z: 6.6, h: 6.3, x0: -7.6, x1: 6.4 };
function portal(c) {
  const { z, h, x0, x1 } = PORTAL; const k = KREUZ.k(z);
  const mast = (x) => { form(c, [K(x - 0.2, 0, z), K(x + 0.2, 0, z), K(x + 0.15, h, z), K(x - 0.15, h, z)], '#15364a', sh(...K(x + 0.3, 0, z), ...K(x - 0.1, 0, z), '#8fc4cb', 0.8)); form(c, [K(x - 0.4, 0, z), K(x + 0.4, 0, z), K(x + 0.4, 0.5, z), K(x - 0.4, 0.5, z)], '#0d2432'); };
  form(c, [K(x0 - 0.1, 0, z), K(x0 + 0.2, 0, z), K(x0 + 4.4, 0, z - 1.6), K(x0 + 4.2, 0, z - 1.8)], 'rgba(3,12,20,.5)');
  mast(x0); mast(x1);
  form(c, [K(x0 - 0.2, h, z), K(x1 + 0.2, h, z), K(x1 + 0.2, h + 0.36, z), K(x0 - 0.2, h + 0.36, z)], '#1c4a5e', sh(0, K(0, h + 0.4, z)[1], 0, K(0, h, z)[1], '#a9dbde', 0.8));
  for (const x of [-2.7, 2.7]) { const [px, py] = K(x, h - 0.1, z); form(c, (q) => q.roundRect(px - 0.27 * k, py, 0.54 * k, 1.34 * k, 6), '#081824', sh(px + 0.3 * k, 0, px, 0, '#3c7384', 0.6)); for (let i = 0; i < 3; i++) form(c, (q) => q.arc(px, py + (0.26 + 0.42 * i) * k, 0.14 * k, 0, 7), i === 2 ? '#bff7e4' : '#123141'); halo(c, px, py + 1.1 * k, 1.1 * k, '#a8f4dc', 0.7); }
}
const AUTOS02 = [
  { x: 2.7, z0: -7.4, v: 4.4, weg: true, lack: LACK.stahl, liest: 0.0 }, { x: 2.8, z0: 4.4, v: 4.4, weg: true, lack: LACK.pflaume, liest: 0.24 }, { x: 2.65, z0: 17, v: 4.4, weg: true, lack: LACK.nacht, liest: 0.48 },
  { x: -2.7, z0: 21, v: -4.2, weg: false, lack: LACK.petrol, liest: 0.62 }, { x: -2.75, z0: 9.4, v: -4.2, weg: false, lack: LACK.sand, liest: 0.8 }, { x: -2.7, z0: 33, v: -4.2, weg: false, lack: LACK.nacht, liest: 0.96 }, { x: 2.7, z0: 28, v: 4.4, weg: true, lack: LACK.sand, liest: 1.06 },
];
const EINSATZ = K(12.4, 0, 1.4);
/** Wo die Drohnen gerade sind: heben vom Portal ab, kippen, fliegen zur Seitenstraße */
const drohnen02 = (t, s) => [-4.6, 0.1, 4.4].map((x, i) => {
  const hoch = s2(lin(s.w('drones') - 0.15 + i * 0.12, s.w('drones') + 0.75 + i * 0.12, t));
  const hin = q4(lin(s.w('respond') - 0.05 + i * 0.12, s.w('happens') + 0.45 + i * 0.1, t));
  const [ax, ay] = K(x, PORTAL.h + 0.6, PORTAL.z);
  const [zx, zy] = [EINSATZ[0] - 190 + i * 140, EINSATZ[1] - 250 + 46 * Math.abs(i - 1)];
  return { x: mix(ax, zx, hin), y: mix(ay - 74 * hoch - 26 * Math.sin(hin * Math.PI), zy, hin) + 5 * hoch * Math.sin(t * 2.2 + i * 2), size: mix(82, 178, hin) * mix(1, 1.25, hoch), kipp: 0.34 * Math.sin(hin * Math.PI) + 0.07, hoch, hin, i };
});
function h02(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  sicht(ctx, [960, 330], [960, 330], mix(1.0, 1.05, s2(share)), (c) => {
    c.drawImage(art('s1 02', W + 180, H + 180, (q) => { q.translate(90, 90); kulisse02(q); }), -90, -90);
    // in der Seitenstraße blinkt etwas
    const ruf = s.w('something') - 0.75;
    const puls = lin(ruf, ruf + 0.3, t) * (0.62 + 0.38 * Math.sin((t - ruf) * 9));
    halo(c, ...EINSATZ, 330, P.amber, 0.95 * puls, { flat: 0.5 }); halo(c, EINSATZ[0], EINSATZ[1] - 16, 70, P.g0, puls);
    form(c, (q) => q.ellipse(EINSATZ[0], EINSATZ[1] - 6, 11, 13, 0, 0, 7), mixHex('#3a4c50', '#fff0c2', st(puls)));
    // Autos, hinten zuerst
    const gelesen = [];
    const liste = AUTOS02.map((a) => ({ ...a, z: a.z0 + a.v * (t - s.a) * 0.92 })).filter((a) => a.z > -15 && a.z < 58).sort((a, b) => b.z - a.z);
    let steht = false;
    for (const a of liste) {
      if (!steht && a.z < PORTAL.z) { portal(c); steht = true; }
      const wann = s.w('license') + a.liest;
      const blitz = lin(wann - 0.06, wann + 0.06, t) * mix(1, 0.42, s2(lin(wann + 0.2, wann + 0.6, t)));
      const p = wagen(c, KREUZ, a.x, a.z, { ...a, schild: blitz });
      if (blitz > 0) gelesen.push([p, wann]);
    }
    if (!steht) portal(c);
    // „artificial intelligence“: die gelesenen Schilder hängen an Fäden
    const [mx, my] = K(-0.4, PORTAL.h + 0.9, PORTAL.z);
    const ai = s.w('artificial');
    kamera(c, mx, my + 4, 128, { yaw: 14, pitch: 22, von: -18, auge: lin(s.w('license') - 0.5, s.w('license') - 0.1, t), t });
    gelesen.forEach(([[x, y]], i) => {
      const u = s2(lin(ai + i * 0.09, ai + 0.5 + i * 0.09, t));
      if (u <= 0) return;
      const linie = spline([[mx, my + 14], [mix(mx, x, 0.5) + (x - mx) * 0.1, mix(my, y, 0.5) - 26], [x, y]], 20);
      faden(c, linie.slice(0, Math.max(2, Math.ceil(21 * u))), 6, { a: 0.95 });
      const j = (i + 1) % gelesen.length; const v = s2(lin(ai + 0.55 + i * 0.08, ai + 1.15 + i * 0.08, t));
      if (v > 0) { const [[x2, y2]] = gelesen[j]; faden(c, [[x, y], [mix(x, x2, v), mix(y, y2, v)]], 3.5, { a: 0.7 }); }
    });
    if (traeger !== 'drohne') for (const d of drohnen02(t, s)) drohne(c, d.x, d.y, d.size, { t, kipp: d.kipp, auge: 0.3 + 0.7 * d.hoch, seed: d.i });
    else drohnen02(t, s).slice(0, 2).forEach((d) => drohne(c, d.x, d.y, d.size, { t, kipp: d.kipp, seed: d.i }));
  });
}
/** Ein Leinentuch rollt sich über die Kreuzung aus, eine Drohne klappt zum Zirkel zusammen */
const nach03 = {
  k: 'fn', lead: 0.35, dur: 1.3,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) { before(ctx); return; }
    if (u >= 1) { after(ctx); return; }
    const e = q4(lin(0, 0.86, u));
    const kante = mix(-190, W + 330, e);
    const unten = (y) => kante - 0.13 * (y - 100);
    if (kante < W + 260) ohne('drohne', () => before(ctx));
    innen(ctx, [[-60, -60], [unten(-60), -60], [unten(H + 60), H + 60], [-60, H + 60]], (c) => ohne('zirkel', () => after(c)));
    if (kante < W + 300) {
      form(ctx, [[unten(-60), -60], [unten(-60) + 190, -60], [unten(1140) + 190, 1140], [unten(1140), 1140]], null, sh(kante - 40, 500, kante + 190, 520, '#020a12', 0.75));
      rolle(ctx, [unten(1150), 1150], [unten(-70), -70], mix(88, 42, e), { dreh: e * 6, licht: '#f4f7f0', ton: ['#b9c9c6', '#f4f7f0', '#48636c'] });
    }
    // die Drohne kommt nach vorn und wird das Gelenk
    const roh = drohnen02(t, s)[2]; const naeher = mix(1, 1.05, s2(lin(s.a, s.b, t)));
    const d = { ...roh, x: 960 + (roh.x - 960) * naeher, y: 330 + (roh.y - 330) * naeher, size: roh.size * naeher };
    const z = zirkelStand(t, s.r('1.03'), s);
    const f = q4(lin(0.02, 0.8, u));
    const oben = [mix(z.nadel[0], z.stift[0], 0.42), Math.min(z.nadel[1], z.stift[1]) - z.hoch];
    const ort = [mix(d.x, oben[0], f), mix(d.y, oben[1], f) - 90 * Math.sin(f * Math.PI)];
    const klapp = s2(lin(0.5, 0.88, u));
    if (klapp > 0) { const m = (p) => [ort[0] + (p[0] - oben[0]) * klapp, ort[1] + (p[1] - oben[1]) * klapp]; zirkel(ctx, m(z.nadel), m(z.stift), z.hoch * klapp, { schatten: klapp, hebt: z.hebt, gross: mix(0.5, 1, klapp) }); }
    if (klapp < 1) blass(ctx, 1 - lin(0.8, 0.9, u), (c) => drohne(c, ort[0], ort[1], mix(d.size, 250, f) * mix(1, 0.6, klapp), { t, falten: s2(lin(0.45, 0.82, u)), kipp: d.kipp * (1 - f) }));
  },
};

// ═══ 1.03, 1.04 · Astra setzt den Zirkel sehr vorsichtig auf ═══
const PLAN = [[830, 112], [2040, 56], [2160, 1180], [610, 1180]];
const TATORTE = [[1010, 560], [1370, 352], [1690, 560], [1330, 780]];
const FLACH = 0.6; const RUND = 104;
const planPunkt = (u, v) => { const q = PLAN; return [0, 1].map((k) => mix(mix(q[0][k], q[1][k], u), mix(q[3][k], q[2][k], u), v ** 1.15)); };
const leinen = () => memo('s1 03 leinen', () => plate(W + 180, H + 180, (x, y) => {
  const [px, py] = [x - 90, y - 90];
  const web = 0.018 * (Math.sin(px * 1.05) + Math.sin(py * 1.05));
  return 0.24 + 0.72 * Math.exp(-((Math.hypot((px - 860) * 0.72, py - 430) / 720) ** 1.7)) + web;
}, [[0, '#0b2836'], [0.3, '#4e7480'], [0.62, '#b7c8c4'], [1, '#f3f4ea']], { grain: 0.3, step: 2, seed: 103 }));
function kulisse03(c) {
  form(c, voll, '#061725', sh(520, 300, 1500, 60, '#14485a', 0.7));
  form(c, PLAN.map(([x, y]) => [x + 26, y + 34]), 'rgba(2,8,14,.55)');
  c.save(); c.beginPath(); PLAN.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.clip();
  c.drawImage(leinen(), -90, -90);
  // gestickte Straßen: breite Bänder, dazwischen die Blöcke mit Naht
  const laengs = [0.05, 0.17, 0.3, 0.43, 0.555, 0.69, 0.82, 0.94]; const quer = [0.07, 0.2, 0.34, 0.47, 0.62, 0.78, 0.93];
  const random = prng(33);
  for (let i = 0; i < laengs.length - 1; i++) for (let j = 0; j < quer.length - 1; j++) {
    const park = (i === 4 && j === 1) || (i === 1 && j === 4);
    const [u0, u1, v0, v1] = [laengs[i] + 0.016, laengs[i + 1] - 0.016, quer[j] + 0.022, quer[j + 1] - 0.022];
    const ecke = [planPunkt(u0, v0), planPunkt(u1, v0), planPunkt(u1, v1), planPunkt(u0, v1)];
    form(c, ecke.map(([x, y]) => [x + 4, y + 6]), 'rgba(24,58,72,.4)');
    const ton = park ? '#8fb7a4' : ['#e2e6dc', '#d3dcd6', '#c5d3d1'][Math.floor(random() * 3)];
    form(c, ecke, ton, sh(...ecke[2], mix(ecke[2][0], ecke[0][0], 0.7), mix(ecke[2][1], ecke[0][1], 0.7), '#7e9ca2', 0.65), sh(...ecke[0], mix(ecke[0][0], ecke[2][0], 0.4), mix(ecke[0][1], ecke[2][1], 0.4), '#fbfbf3', 0.6));
    c.save(); c.setLineDash([11, 8]); strich(c, [planPunkt(u0 + 0.009, v0 + 0.012), planPunkt(u1 - 0.009, v0 + 0.012), planPunkt(u1 - 0.009, v1 - 0.012), planPunkt(u0 + 0.009, v1 - 0.012), planPunkt(u0 + 0.009, v0 + 0.012)], 'rgba(52,96,110,.6)', 2.5); c.restore();
  }
  const fluss = spline([planPunkt(-0.02, 0.62), planPunkt(0.2, 0.7), planPunkt(0.42, 0.9), planPunkt(0.66, 1.04)], 30);
  strich(c, fluss.map(([x, y]) => [x + 4, y + 6]), 'rgba(24,58,72,.4)', 62); strich(c, fluss, '#4f93a4', 58); strich(c, fluss.map(([x, y]) => [x, y - 12]), '#86c3cb', 14);
  // da passiert am meisten: dort ist der Faden dunkel und verknotet
  for (const [x, y] of TATORTE) { const r2 = prng(Math.round(x)); for (let i = 0; i < 26; i++) { const [a, l] = [r2() * 6.3, 20 + 42 * r2()]; strich(c, [[x - Math.cos(a) * l, y - Math.sin(a) * l * FLACH], [x + Math.cos(a + 0.6) * l, y + Math.sin(a + 0.6) * l * FLACH]], ['#12303f', '#24505f', '#0b2230'][i % 3], 3.4); } }
  form(c, voll, null, sh(2000, 1100, 1240, 700, '#0b2836', 0.75), sh(560, 1200, 860, 820, '#0b2836', 0.5));
  c.restore();
  strich(c, [PLAN[0], PLAN[1]], '#f3f4ea', 5); strich(c, [PLAN[0], PLAN[3]], '#dfe8e2', 6);
}
/** Wo der Zirkel steht. Erst nur aufsetzen und wieder heben (careful), dann vier Kreise */
function zirkelStand(t, a, s) {
  const T4 = s.T.G('it asked for public', 0, a) ;
  const vorsicht = s.T.G('careful', 0, a);
  const halt = [T4 + 0.08, T4 + 0.86, T4 + 1.62, T4 + 2.34];
  const runde = 0.56;
  let i = halt.findLastIndex((h) => t >= h - 0.26); if (i < 0) i = 0;
  const wechsel = q4(lin(halt[i] - 0.26, halt[i], t));
  const von = TATORTE[Math.max(0, i - 1)]; const nach = TATORTE[i];
  const mitte_ = i === 0 ? nach : [mix(von[0], nach[0], wechsel), mix(von[1], nach[1], wechsel)];
  const w = -0.4 + 2 * Math.PI * s2(lin(halt[i], halt[i] + runde, t)) + (i ? 0 : 0);
  const huepf = i === 0 ? 0 : 46 * Math.sin(Math.PI * wechsel);
  const tupf = kf(t, [[a - 1, 96], [a + 1.2, 74], [vorsicht - 0.35, 60], [vorsicht + 0.28, 0], [vorsicht + 0.55, 0], [T4 - 0.35, 38], [halt[0] - 0.02, 0]]);
  const hebt = Math.max(huepf, tupf) + 70 * s2(lin(halt[3] + runde + 0.05, halt[3] + runde + 0.6, t));
  const nadel = [mitte_[0] + 0.2 * hebt, mitte_[1] - hebt];
  return { nadel, stift: [nadel[0] + RUND * Math.cos(w), nadel[1] + RUND * FLACH * Math.sin(w)], hoch: 330, hebt, halt, runde, w };
}
function h03(ctx, t, s) {
  const a = s.r('1.03'); const share = lin(s.a, s.b, t);
  const cam = { x: mix(-10, 16, share), y: 0, z: mix(1.01, 1.035, s2(share)) };
  const z = zirkelStand(t, a, s);
  ebene(ctx, cam, 0.9, '03', kulisse03);
  layer(ctx, cam, 0.9, (c) => {
    TATORTE.forEach(([x, y], i) => {
      const u = s2(lin(z.halt[i], z.halt[i] + z.runde, t));
      if (u <= 0) return;
      const bogen = Array.from({ length: Math.max(2, Math.ceil(48 * u)) }, (_, k, all) => { const w = -0.4 + 2 * Math.PI * u * (k / (Math.max(2, Math.ceil(48 * u)) - 1)); void all; return [x + RUND * Math.cos(w), y + RUND * FLACH * Math.sin(w)]; });
      halo(c, x, y, RUND * 1.5, P.c2, 0.5 * u, { flat: FLACH, op: 'multiply', grain: 0 });
      strich(c, bogen.map(([px, py]) => [px + 2, py + 4]), 'rgba(12,48,62,.5)', 9); strich(c, bogen, '#128aa8', 8);
      pilz(c, x - 8, y + 8, 118, bk(lin(z.halt[i] + z.runde * 0.55, z.halt[i] + z.runde * 0.55 + 0.6, t), 1.3), { yaw: [-56, 40, -120, 64][i], t });
    });
    if (traeger !== 'zirkel') zirkel(c, z.nadel, z.stift, z.hoch, { hebt: z.hebt });
  });
  layer(ctx, cam, 1.15, (c) => {
    const an = at(t, a - 0.1, 0.5, (q) => q);
    ki(c, 'chatgpt', 372, 330 + 5 * Math.sin(t * 0.9), 226, { name: 'unten', namen: ['ASTRA', null], schrift: 64, an, denkt: 0.7, dreh: 0.28, t });
    const firma = at(t, s.w('company') - 0.45, 0.5, xo);
    if (firma > 0) blass(c, firma, (q) => ['FROM THE COMPANY', 'BEHIND CHATGPT'].forEach((line, i) => type(q, line, 372, 714 + i * 42 + 10 * (1 - firma), { size: 31, font: 'sans', weight: 600, sp: 5, align: 'center', color: P.c1 })));
    // sie führt den Zirkel mit einem Lichtstrahl
    const top = [mix(z.nadel[0], z.stift[0], 0.42), z.nadel[1] - z.hoch - 90];
    if (traeger !== 'zirkel') lichtkegel(c, [590, 330], 12, [top[0], top[1] - 26], [top[0], top[1] + 40], { kraft: 0.75, weit: 1 });
  });
}
const nach05 = {
  k: 'fn', lead: 0.55, dur: 1.2,
  fn: (ctx, u, before, after) => hinein(ctx, u, before, after, { von: circlePts(TATORTE[3][0] - 16, TATORTE[3][1] - 8, RUND * 0.98, 60).map(([x, y]) => [x, TATORTE[3][1] - 8 + (y - TATORTE[3][1] + 8) * FLACH]), nach: [CLAUDE5.x, CLAUDE5.y, CLAUDE5.r * 2], rand: '#8fe6ff', auf: [0.05, 0.86] }),
};

// ═══ 1.05 · Claude schiebt das Bündel zurück ═══
const CLAUDE5 = { x: 560, y: 380, r: 236 };
const FAEDEN = Array.from({ length: 40 }, (_, i) => -900 + i * 95.4 + 22 * Math.sin(i * 2.7)); // wo die Fäden den Bildrand zwischen 1.05 und 1.06 kreuzen
const boden05 = () => memo('s1 05', () => plate(W + 180, H + 180, (x, y) => {
  const [px, py] = [x - 90, y - 90];
  if (py < 846) return 0.1 + 0.6 * Math.exp(-((Math.hypot(px - 560, py - 380) / 560) ** 1.5)) + 0.22 * Math.exp(-((Math.hypot(px - 1180, py - 660) / 400) ** 2));
  return 0.16 + 0.5 * Math.exp(-((Math.hypot(px - 620, (py - 930) * 4) / 620) ** 1.8)) + 0.45 * Math.exp(-((Math.hypot(px - 1200, (py - 930) * 4) / 420) ** 2));
}, [[0, '#04101b'], [0.4, '#0d3344'], [0.75, '#2a7587'], [1, '#93dbe2']], { grain: 0.42, seed: 105 }));
function h05(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  const cam = { x: mix(-14, 12, share), y: 0, z: 1.02 };
  const schub = q4(lin(s.w('refused') - 0.15, s.we('everyone') - 0.15, t));
  const bx = mix(1030, 1196, schub); const r = 236;
  const by = 912 - r;
  layer(ctx, cam, 0.6, (c) => c.drawImage(boden05(), -90, -90));
  // die Fäden der ganzen Stadt laufen in das Bündel
  layer(ctx, cam, 1, (c) => FAEDEN.forEach((x, i) => { const ziel = [bx + (i - 19.5) * 9.4, by - r * Math.sqrt(1 - ((i - 19.5) / 26) ** 2) + 8]; faden(c, spline([[x, -100], [x, 0], [mix(x, ziel[0], 0.62), by * 0.42 + 24 * Math.sin(t * 0.8 + i)], ziel], 18), i % 3 ? 5 : 8, { a: i % 4 ? 0.75 : 1 }); }));
  layer(ctx, cam, 1.05, (c) => {
    const nach = CLAUDE5.x + 74 * schub;
    halo(c, nach, 930, 420, P.c1, 0.5, { flat: 0.12 });
    form(c, (q) => q.ellipse(bx + 30, 914, r * 1.12, 26, 0, 0, 7), 'rgba(2,9,15,.75)');
    knaeuel(c, bx, by, r, (bx - 1030) / r);
    ki(c, 'claude', nach, CLAUDE5.y + 5 * Math.sin(t), CLAUDE5.r, { name: 'unten', an: at(t, s.w('claude') - 0.14, 0.4, (z) => z), spricht: schub * (1 - schub) * 3, dreh: 0.34 * s2(schub), neig: 0.05 * Math.sin(schub * Math.PI), t, schrift: 66 });
  });
  layer(ctx, cam, 1.12, (c) => {
    const x = mix(1636, 1690, schub); const h = 560; const y = 990;
    wurf(c, x, y - 4, h, [250, 48], (q) => personS(q, 0, 0, 1000, { look: flatLook('#030d17'), flip: true }), 0.85);
    personS(c, x, y, h, { ...du, t, flip: true, arms: 'open', act: 0.35 + 0.65 * s2(lin(0.2, 0.9, schub)), lean: 0.8 * Math.sin(schub * Math.PI) + 0.35 * schub, l: 0.05, r: 0.9, front: 0.8, nod: 0.12 });
  });
}
/** Die Fäden hinauf: ein einziger Schwenk nach oben, am Bildrand liegen sie genau aufeinander */
const nach06 = {
  k: 'fn', lead: 0.62, dur: 1.25,
  fn(ctx, u, before, after) {
    const e = q4(u);
    const y = Math.round(H * e);
    if (y < H) sicht(ctx, [0, 0], [0, y], 1, before);
    if (y > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, y); ctx.clip(); sicht(ctx, [0, 0], [0, y - H], 1, after); ctx.restore(); }
    // Dunst über der Naht
    const a = Math.sin(clamp(u * 1.1 - 0.05) * Math.PI);
    if (y > 0 && y < H) { ctx.save(); ctx.globalCompositeOperation = 'source-over'; blass(ctx, a, (c) => { form(c, rect(-60, y - 240, W + 120, 242), null, sh(960, y + 2, 960, y - 240, '#0c3040', 0.9)); form(c, rect(-60, y - 2, W + 120, 242), null, sh(960, y - 2, 960, y + 240, '#0c3040', 0.9)); FAEDEN.forEach((x, i) => faden(c, [[x, y - 60], [x, y + 60]], i % 3 ? 5 : 8, { a: 0.8 })); }); ctx.restore(); }
  },
};

// ═══ 1.06 · WOW: alle Fäden der Stadt in einer Hand ═══
const HAND6 = { x: 960, y: 222, size: 392 };
const HANDSCHUH = dress(['#0f2534', '#6fd0e0', '#050d16'], ['#27424f', '#9fe9f2', '#0a1a24'], { hair: '#050d16' });
const himmel06 = () => memo('s1 06 himmel', () => plate(W + 180, H + 180, (x, y) => {
  const [px, py] = [x - 90, y - 90];
  return 0.08 + 0.92 * Math.exp(-((Math.hypot((px - 960) * 0.92, (py - 250) * 0.8) / 640) ** 1.35)) + 0.12 * (py / H);
}, [[0, '#051320'], [0.3, '#0e3a4b'], [0.6, '#2f8294'], [0.85, '#9fdde0'], [1, '#e9fbf6']], { grain: 0.42, seed: 106 }));
function kulisse06(c) {
  c.drawImage(himmel06(), -90, -90);
  // Häuser von ganz unten: alle Kanten laufen nach oben zusammen
  const zu = (x, y) => 960 + (x - 960) * mix(0.42, 1.16, clamp((y + 90) / 1200));
  const turm = (x0, x1, oben, ton, licht, seed) => {
    const quad = [[zu(x0, oben), oben], [zu(x1, oben), oben], [zu(x1, 1170), 1170], [zu(x0, 1170), 1170]];
    const inn = x0 < 960 ? 1 : 0;
    form(c, quad, ton, sh(quad[inn][0], 400, quad[inn][0] + (inn ? -330 : 330), 460, licht, 0.7), sh(960, 1180, 960, 700, '#04101a', 0.7));
    const random = prng(seed);
    fassade(c, quad, 4, 11, () => (random() > 0.86 ? 1 : 0), mixHex(ton, '#04101a', 0.55), '#ffd08c');
  };
  turm(-560, 60, -90, '#0c2c3b', '#3f8d9d', 1); turm(1860, 2480, -90, '#0c2c3b', '#3f8d9d', 2);
  turm(60, 330, 150, '#134052', '#5fb3c2', 3); turm(1590, 1860, 90, '#134052', '#5fb3c2', 4);
  turm(330, 520, 420, '#1d5a6b', '#86ccd2', 5); turm(1420, 1590, 470, '#1d5a6b', '#86ccd2', 6);
}
const zitat06 = [['“whoever ran that system', 'whoever', 'system', 508], ['could commit crimes', 'could commit', 'crimes', 640], ['nobody could stop.”', 'nobody', 'stop', 772]];
function balkon06(c) { // von unten: Platte, Konsolen, Gitter
  form(c, [[560, -90], [1360, -90], [1290, 74], [630, 74]], '#0a1f2c', sh(960, 90, 960, -60, '#2d6b7a', 0.8));
  form(c, [[630, 74], [1290, 74], [1290, 104], [630, 104]], '#123848', sh(960, 110, 960, 74, '#a9e4e6', 0.85));
  for (const x of [700, 1220]) form(c, [[x - 22, 104], [x + 22, 104], [x + 14, 150], [x - 14, 150]], '#0a1f2c', sh(960, 120, x, 130, '#5fb3c2', 0.6));
}
function h06(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  const cam = { x: 0, y: mix(24, -14, s2(share)), z: mix(1.0, 1.07, s2(share)) };
  const stop = s.w('nobody');
  const straff = s2(lin(stop - 0.1, stop + 0.42, t));
  const ruck = ring(t - stop - 0.3, 3.2, 5);
  ebene(ctx, cam, 0.5, '06', kulisse06);
  const griff = [HAND6.x, HAND6.y + 40 - 26 * straff + 5 * ruck];
  layer(ctx, cam, 1, (c) => {
    // Autos hängen an ihren Fäden, die Räder in der Luft
    const autos = [[330, 838, 350, 1, 0.12], [1610, 800, 330, -1, -0.1]].map(([x, y, l, nach, neig], i) => ({ x, l, nach, y: y - 66 * straff + 10 * ruck * (i ? 1 : -1), w: neig * straff + 0.05 * ruck }));
    FAEDEN.forEach((x, i) => {
      const locker = (1 - straff) * 34 * Math.sin(t * 1.1 + i * 1.3) + 5 * Math.sin(t * 9 + i) * straff * Math.exp(-3 * Math.max(0, t - stop - 0.3));
      const start = [griff[0] + (i - 19.5) * 3.1, griff[1] + 60];
      faden(c, spline([start, [mix(start[0], x, 0.36) + locker * 0.5, mix(start[1], 1080, 0.36)], [mix(start[0], x, 0.7) + locker, mix(start[1], 1080, 0.7)], [x, 1080], [x + (x - 960) * 0.1, 1180]], 16), i % 3 ? 5 : 8, { a: i % 4 ? 0.72 : 1 });
    });
    for (const a of autos) { // vor den Bahnen gemalt, damit kein Faden durch die Worte läuft
      const dach = a.y - 0.37 * a.l;
      for (const q of [-0.26, -0.06, 0.12, 0.3]) faden(c, [[a.x + q * a.l * a.nach, dach + 20], [mix(a.x, griff[0], 0.4) + q * 90, mix(dach, griff[1], 0.4)]], 6, { a: 0.95 });
    }
    // die Bahnen zwischen den Fäden, darauf die Worte
    zitat06.forEach(([text, von, bis, y], i) => {
      
      const auf = s2(lin(s.w(von) - 0.5, s.w(von) - 0.05, t));
      if (auf <= 0) return;
      const halb = widthOf(c, text, { size: 104 }) / 2 + 74 + i * 16;
      const band = [[-halb, y - 92], [halb, y - 92], [halb + 22, y + 38], [-halb - 22, y + 38]].map(([px, py]) => [960 + px * auf, py]);
      form(c, band.map(([px, py]) => [px + 8, py + 16]), 'rgba(2,10,18,.45)');
      form(c, band, '#062231', sh(960, y - 100, 960, y - 20, '#1c6577', 0.55), sh(band[3][0], 0, band[3][0] + 260, 0, '#04121d', 0.8), sh(band[2][0], 0, band[2][0] - 260, 0, '#04121d', 0.8));
      strich(c, [band[0], band[1]], '#8fe6ff', 3); strich(c, [band[3], band[2]], 'rgba(143,230,255,.5)', 2);
      const gesagt = s.T.GW(von, bis, s.a - 0.2).map((w) => w.s);
      words(c, t, text.split(' ').map((w, q) => ({ w, t: gesagt[q] ?? gesagt.at(-1) })), 960, y + 10, { size: 104, align: 'center', color: P.cream });
    });
    for (const a of autos) {
      scaled(c, a.x, a.y, 1, (q) => { autoSeite(q, 0, 0, a.l, { nach: a.nach, lack: ['#1b3450', '#a9dff0', '#081420'], lampen: 0.8, oben: 0.9 }); const puls = 0.5 + 0.5 * Math.sin(t * 6 + a.x); form(q, (z) => z.roundRect(-0.09 * a.l, -0.43 * a.l, 0.18 * a.l, 0.055 * a.l, 6), mixHex('#24508c', '#a9d2ff', st(puls))); halo(q, 0, -0.41 * a.l, 0.5 * a.l, '#5aa4ff', 0.75 * puls); }, a.w);
      form(c, (q) => q.ellipse(a.x, 964, a.l * 0.42 * (1 - 0.2 * straff), 13, 0, 0, 7), `rgba(2,8,14,${(0.75 - 0.35 * straff).toFixed(2)})`);
    }
    balkon06(c);
    // eine einzige Hand
    const lage = { look: HANDSCHUH, pose: POSE.fist, roll: 180, yaw: 24, l: 1, r: 0.75, under: 0.8, shade: 0.75, elbow: [990, -520], t: null };
    halo(c, griff[0], griff[1] + 60, 330, P.c0, 0.55);
    c.drawImage(art('s1 06 hand', 700, 900, (q) => hand(q, 350, 600, HAND6.size, { ...lage, elbow: [380, -200] }), 1), griff[0] - 350, griff[1] - 600);
  });
  // die Stadt darunter: winzige Leute, jeder an seinem Faden
  layer(ctx, cam, 1.2, (c) => { for (let i = 0; i < 17; i++) { const x = 90 + i * 112 + 18 * Math.sin(i * 3); if (Math.abs(x - 330) < 170 || Math.abs(x - 1610) < 160) continue; personF(c, x, 1052 + 8 * Math.sin(i * 2), 128, { look: flatLook('#03101a'), hair: ['short', 'bob', 'bun', 'curl'][i % 4], back: 1, nod: 0.6, ph: 0.2, amp: 0.3 * (1 - straff) }); } });
  layer(ctx, cam, 1.1, (c) => ki(c, 'claude', 150, 150, 62, { name: 'rechts', schrift: 44, t, spricht: lin(s.w('whoever') - 0.2, s.w('whoever'), t) * (1 - lin(s.we('stop'), s.we('stop') + 0.3, t)) }));
}


// ═══ 1.07 · du an der Scheibe ═══
const FENSTER7 = [[1262, 96, 1262, 752], [1536, 136, 1536, 727]]; // die eine Scheibe, in der gerade noch die Straßenschlucht lag
const FEN = (x) => { const u = (x - 838) / 1100; return { oben: mix(36, 196, u), unten: mix(794, 690, u) }; };
function draussen07(c) {
  c.drawImage(memo('s1 07 draussen', () => plate(1280, H + 180, (x, y) => {
    const [px, py] = [x + 780, y - 90];
    return 0.12 + 0.78 * Math.exp(-((Math.hypot(px - 1540, (py - 330) * 1.05) / 430) ** 1.3)) + 0.14 * clamp(py / 800);
  }, [[0, '#071a29'], [0.35, '#114458'], [0.7, '#3b93a4'], [1, '#c5f1ee']], { grain: 0.42, seed: 107 })), 780, -90);
  const random = prng(77);
  // ferne Stadt, drei Schichten
  for (const [schicht, y0, hoch, ton, licht] of [[0, 640, 210, '#2a7284', '#7cc5cd'], [1, 700, 260, '#17495a', '#4d9dac'], [2, 790, 280, '#0b2a39', '#2c6c7c']]) {
    for (let x = 800; x < 2010; x += 0) { const w = 60 + 80 * random(); const h = hoch * (0.45 + 0.6 * random()); form(c, rect(x, y0 - h, w + 1, h + 400), ton, sh(x + (x < 1540 ? w : 0), 0, x + (x < 1540 ? 0 : w), 0, licht, 0.55)); for (let k = 0; k < 7; k++) if (random() > 0.6) form(c, rect(x + 10 + random() * (w - 26), y0 - h + 16 + random() * h * 0.7, 7 + schicht * 2, 10 + schicht * 3), schicht === 2 ? P.amber : '#d5f3ee'); x += w; }
  }
}
function rahmen07(c) {
  const balken = (x, w) => { const { oben, unten } = FEN(x); form(c, [[x - w / 2, oben - 20], [x + w / 2, oben - 18], [x + w / 2, unten + 20], [x - w / 2, unten + 22]], '#0a2030', sh(x + w, 0, x - w * 0.1, 0, '#7fc9d2', 0.9)); };
  // Wand über und unter dem Fenster
  form(c, [[780, -90], [2010, -90], [2010, FEN(2010).oben], [780, FEN(780).oben]], '#081b29', sh(1500, 210, 1480, 40, '#1f5566', 0.7));
  form(c, [[780, FEN(780).unten], [2010, FEN(2010).unten], [2010, 1170], [780, 1170]], '#071826', sh(1500, 690, 1460, 940, '#1d5161', 0.8));
  form(c, [[780, FEN(780).unten + 4], [2010, FEN(2010).unten], [2010, FEN(2010).unten + 26], [780, FEN(780).unten + 52]], '#1c5162', sh(1600, 690, 1500, 770, '#a9e4e6', 0.85));
  for (const [x, w] of [[1250, 24], [1548, 17], [1768, 13], [1922, 10]]) balken(x, w);
  const { oben } = FEN(838);
  form(c, [[780, oben - 14], [2010, FEN(2010).oben - 8], [2010, FEN(2010).oben + 6], [780, oben + 14]], '#0f3040', sh(1500, 180, 1500, 120, '#7fc9d2', 0.7));
}
function h07(ctx, t, s) {
  const share = lin(s.a - 0.6, s.b + 0.6, t);
  const cam = { x: mix(-8, 10, share), y: 0, z: mix(1.015, 1.035, share) };
  ebene(ctx, cam, 0.4, '07 draussen', draussen07);
  layer(ctx, cam, 0.45, (c) => { halo(c, 1545, 300, 460, P.c1, 0.6); ki(c, 'gemini', 1545, 300 + 4 * Math.sin(t), 118, { spricht: 0.4, dreh: 0.12, t }); });
  ebene(ctx, cam, 1, '07 rahmen', rahmen07);
  layer(ctx, cam, 1, (c) => {
    // Innenraum
    form(c, [[-90, -90], [860, -90], [838, 1170], [-90, 1170]], '#061320', sh(900, 420, 420, 520, '#184354', 0.75));
    form(c, [[-90, 1010], [900, 960], [900, 1170], [-90, 1170]], '#050f1a');
    form(c, [[822, -90], [862, -90], [862, 1170], [822, 1170]], '#0b2433', sh(866, 0, 826, 0, '#9fe0e4', 0.95));
    // Hauch auf dem Glas, wo die Stirn liegt
    const hauch = 0.75 + 0.25 * Math.sin(t * 1.6);
    c.save(); c.beginPath(); c.rect(862, -90, 1200, 1300); c.clip(); c.translate(884, 236); c.scale(0.8, 1);
    halo(c, 0, 0, 250, '#8fe0ea', 0.62 * hauch, { grain: 1 }); halo(c, 0, 60, 120, P.c0, 0.42 * hauch);
    c.restore();
    personS(c, 742, 2010, 1830, { ...du, t, arms: 'none', lean: -0.32, nod: -0.32, l: 0.05, r: 1, front: 0.9, shade: 0.8 });
    // Hand an der Scheibe
    c.drawImage(art('s1 07 hand', 620, 620, (q) => hand(q, 300, 330, 300, { look: du.look, pose: POSE.flat, yaw: 118, roll: -8, elbow: [40, 700], l: 0.1, r: 1, shade: 0.7, t: null }), 1), 640, 440);
  });
}
/** Die Schlucht war nur das, was draußen vor deinem Fenster liegt: zurück ins Zimmer */
const nach07 = {
  k: 'fn', lead: 0.8, dur: 0.95,
  fn: (ctx, u, before, after) => hinein(ctx, 1 - u, after, u < 0.3 ? before : (c) => c.drawImage(art('s1 schlucht fern', W, H, before, 1), 0, 0), { von: [[1262, FEN(1262).oben + 8], [1540, FEN(1540).oben + 6], [1540, FEN(1540).unten - 4], [1262, FEN(1262).unten - 6]], nach: [960, 540, 1120], rein: 0.3, auf: [0.34, 0.97] }),
};

// ═══ 1.08, 1.09 · die Wand aus Kamerabildern ═══
const RA = [118, 69]; const FOKUS = [960, 484]; const NAH = 3.7;
const SPALTEN = 19; const REIHEN = 14;
const feld = (i, j) => [(i - 9) * RA[0] + 960, 484 + (j - 7) * RA[1]];
const FREMDE = { '9 7': 10, '8 7': 11, '10 7': 12, '9 6': 15, '8 6': 13, '10 6': 14, '9 8': 16, '8 8': 17, '10 8': 18, '7 7': 19, '11 7': 13, '7 6': 17, '11 6': 10, '7 8': 14, '11 8': 11 };
const WEG = [[9, 7, 0.45, -1], [8, 7, 0.95, -1], [8, 8, 1.45, 1], [9, 6, 1.95, 1]]; // welches Bild wann nach 1.09 weggewischt wird
const flug9 = (u, r) => ({ dx: r * (230 * u + 560 * u * u), dy: -90 * Math.sin(u * 3.1) * (1 - u) + 1500 * u ** 2.2, w: r * (0.25 * u + 1.4 * u * u) });
/** Einzelne Bilder leuchten heller, zur Mitte hin mehr: die Wand ist eine Lichtquelle */
const schimmer08 = () => art('s1 08 schimmer', W + 180, H + 180, (c) => { c.translate(90, 90); form(c, voll, '#000'); const r = prng(88); for (let j = 0; j < REIHEN; j++) for (let i = 0; i < SPALTEN; i++) { const [x, y] = feld(i, j); const d = Math.hypot((x - 820) / 1000, (y - 560) / 520); const a = 0.62 * Math.exp(-(d ** 1.6) * 1.5) * (0.35 + 0.65 * r()) + (r() > 0.93 ? 0.3 : 0); form(c, rect(x - 54, y - 30.4, 108, 60.75), `rgba(84,190,210,${a.toFixed(2)})`, sh(x, y - 34, x, y + 26, '#c9f7f8', a * 0.8)); } });
function wandkamera(t, s) {
  const z = q4(lin(s.r('1.09') - 0.35, s.r('1.09') + 0.65, t));
  return { z, k: Math.exp(mix(Math.log(mix(1, 1.05, lin(s.a, s.r('1.09'), t))), Math.log(NAH * mix(1, 1.04, lin(s.r('1.09'), s.b, t))), z)) };
}
/** Deine Hand wischt die Bilder weg; tief = wie weit sie schon nach unten aus dem Bild ist */
function hand09(ctx, t, s, tief = 0) {
  const { z, k } = wandkamera(t, s); const [fx, fy] = FOKUS; const nullt = s.r('1.09');
  const spur = [[nullt - 0.1, 1500, 1500], [nullt + 0.28, 1240, 760]];
  for (const [i, j, w, r] of WEG) { const [x, y] = feld(i, j); const [px, py] = [960 + (x - fx) * k, 520 + (y - fy) * k + 60]; spur.push([nullt + w - 0.04, px - r * 120, py + 10], [nullt + w + 0.24, px + r * 230, py + 90]); }
  spur.push([s.b + 0.5, 1300, 1400]);
  const hx = kf(t, spur.map(([a, x]) => [a, x])); const hy = kf(t, spur.map(([a, , y]) => [a, y]));
  const v = (kf(t + 0.05, spur.map(([a, x]) => [a, x])) - kf(t - 0.05, spur.map(([a, x]) => [a, x]))) / 260;
  const bild = art('s1 09 hand', 1000, 1500, (q) => hand(q, 500, 430, 640, { look: du.look, pose: mixPose(POSE.open, POSE.flat, 0.4), yaw: 172, roll: -14, elbow: [760, 1500], l: 0.9, r: 0.3, shade: 0.7, t: null }), 1);
  ctx.save(); ctx.translate(hx, hy + tief); ctx.rotate(clamp(v, -0.35, 0.35)); ctx.globalAlpha *= lin(0.6, 0.62, z); ctx.drawImage(bild, -500, -430); ctx.restore();
}
function h08(ctx, t, s) {
  const { z, k } = wandkamera(t, s);
  const [fx, fy] = FOKUS;
  form(ctx, voll, '#020b14');
  const alle = s.w('every');
  sicht(ctx, [fx, fy], [mix(fx, 960, z), mix(fy, 520, z)], k, (c) => {
    const nah = k > 1.7;
    const [halbB, halbH] = [960 / k + 70, 560 / k + 40];
    for (let j = 0; j < REIHEN; j++) {
      // erst acht Reihen, bei „every camera“ schieben sich immer noch welche nach oben dazu
      const da = j >= 4 ? 1 : bk(lin(alle - 0.1 + (3 - j) * 0.24, alle + 0.3 + (3 - j) * 0.24, t), 1.2);
      if (da <= 0) continue;
      for (let i = 0; i < SPALTEN; i++) {
        const [x, y] = feld(i, j);
        if (Math.abs(x - fx) > halbB || Math.abs(y - fy) > halbH) continue;
        const n = z > 0 || nah ? FREMDE[`${i} ${j}`] ?? (i * 7 + j * 3) % 10 : (i * 7 + j * 3) % 10;
        const weg = WEG.find(([a, b]) => a === i && b === j);
        if (weg && t > s.r('1.09') + weg[2]) continue;
        const zitter = ((i * 31 + j * 17) % 11) / 11;
        c.save();
        c.globalAlpha *= (0.8 + 0.2 * zitter) * Math.min(1, da) * (0.9 + 0.1 * Math.sin(t * (1 + zitter * 2) + i * 3 + j));
        const ruhig = (i * 7 + j * 3) % 10; const misch = n === ruhig ? 1 : lin(0, 0.35, z);
        if (misch < 1) c.drawImage(kachel(ruhig, nah ? 1 : 0.5), x - 54, y - 30.4 + (1 - da) * 60, 108, 60.75);
        c.globalAlpha *= misch; c.drawImage(kachel(n, nah ? 1 : 0.5), x - 54, y - 30.4 + (1 - da) * 60, 108, 60.75);
        c.restore();
      }
    }
    if (z < 1) { c.save(); c.globalAlpha *= 1 - z; c.globalCompositeOperation = 'screen'; c.drawImage(schimmer08(), -90, -90); c.restore(); }
    // Licht auf den mittleren Bildern
    if (z < 1) { c.save(); c.globalAlpha *= 1 - z; form(c, rect(-200, -200, 2320, 1180), null, sh(-160, 500, 420, 500, '#020b14', 0.7), sh(2080, 500, 1500, 500, '#020b14', 0.7), sh(960, -60, 960, 160, '#020b14', 0.6)); c.restore(); }
  });
  if (z < 1) sicht(ctx, [fx, fy], [960, 520], k, (c) => {
    // Boden, spiegelt die Wand
    form(c, rect(-200, 966, 2320, 400), '#06202c', sh(960, 962, 960, 1060, '#2f8294', 0.7), sh(-100, 1000, 500, 1000, '#020b14', 0.8), sh(2020, 1000, 1420, 1000, '#020b14', 0.8));
    for (let i = 0; i < 26; i++) form(c, rect(300 + i * 54, 968, 34, 60 + 30 * ((i * 7) % 5)), `rgba(143,220,230,${(0.05 + 0.03 * ((i * 5) % 4)).toFixed(2)})`);
    const kopf = 0.9 * Math.sin((t - s.a) * 1.25);
    wurf(c, 700, 1040, 268, [-16, 60], (q) => personF(q, 0, 0, 1000, { look: flatLook('#020a12'), back: 1 }), 0.8);
    halo(c, 700, 1010, 420, P.c1, 0.5, { flat: 0.14 });
    personF(c, 700, 1046, 268, { ...du, t, back: 1, turn: kopf, nod: 0.55, l: 0.8, r: 0.8, shade: 0.8 });
  });
  // 1.09: deine Hand wischt die fremden Leute weg
  const nullt = s.r('1.09');
  if (z > 0.6) {
    for (const [i, j, w, r] of WEG) {
      const u = lin(nullt + w, nullt + w + 1.15, t);
      if (u <= 0 || u >= 1) continue;
      const [x, y] = feld(i, j); const f = flug9(u, r);
      ctx.save(); ctx.translate(960 + (x - fx) * k + f.dx, 520 + (y - fy) * k + f.dy); ctx.rotate(f.w); ctx.scale(k, k * (1 - 0.35 * Math.sin(u * 5) ** 2)); ctx.globalAlpha *= 0.95;
      ctx.drawImage(kachel(FREMDE[`${i} ${j}`], 1), -54, -30.4, 108, 60.75); ctx.restore();
    }
if (traeger !== 'hand') hand09(ctx, t, s);
  }
}
/** Der Hauch auf der Scheibe zerfällt in lauter Bilder */
const nach08 = {
  k: 'fn', lead: 0.1, dur: 1.0,
  fn(ctx, u, before, after) {
    if (u <= 0) { before(ctx); return; }
    if (u >= 1) { after(ctx); return; }
    sicht(ctx, [884, 236], [mix(884, 960, q4(u)), mix(236, 440, q4(u))], mix(1, 1.9, u * u * (2 - u)), before);
    ctx.save(); ctx.beginPath();
    for (let j = -1; j < 17; j++) for (let i = -1; i < 20; i++) {
      const [x, y] = [(i - 9) * RA[0] + 960, 484 + (j - 7) * RA[1]];
      const d = Math.hypot(x - 960, (y - 440) * 1.3) / 1250;
      const a = bk(lin(d * 0.62, d * 0.62 + 0.3, u), 1.1);
      if (a <= 0) continue;
      const g = u > 0.86 ? 1 + lin(0.86, 0.96, u) : 1;
      ctx.rect(x - 59 * Math.min(a, 1.04) * g, y - 34.5 * Math.min(a, 1.04) * g, 118 * Math.min(a, 1.04) * g, 69 * Math.min(a, 1.04) * g);
    }
    ctx.clip(); after(ctx); ctx.restore();
  },
};

// ═══ 1.10 · Straßenrand am helllichten Tag ═══
const MAST10 = { x: 1478, y: 930, oben: 196 };
const GRAU = ['#7d949c', '#dfe9e8', '#3f5560'];
const zettel10 = (c, x, y, k, w) => scaled(c, x, y, k, (q) => { form(q, rect(-54, -30, 112, 66), 'rgba(12,30,40,.4)'); q.drawImage(kachel(12, 1), -54, -30.4, 108, 60.75); }, w);
function kulisse10(c) {
  c.drawImage(memo('s1 10 himmel', () => plate(W + 180, H + 180, (x, y) => 0.45 + 0.5 * clamp((y - 90) / 620) + 0.1 * Math.sin(x * 0.004 + y * 0.01), [[0, '#6f8f9b'], [0.5, '#a9c0c4'], [1, '#e3ebe6']], { grain: 0.4, seed: 110 })), -90, -90);
  // Ladenzeile
  const random = prng(9);
  let x = -90;
  for (const [w, h, ton, hell] of [[360, 520, '#6e8790', '#c4d4d5'], [300, 610, '#54707c', '#aec3c8'], [420, 470, '#85979a', '#dbe2de'], [330, 570, '#4b6673', '#a2bac1'], [380, 500, '#718a90', '#c9d6d5'], [340, 590, '#5b7681', '#b3c7ca']]) {
    const y0 = 800 - h;
    form(c, rect(x, y0, w, h), ton, sh(x + w * 0.2, y0 - 40, x + w * 0.5, y0 + h * 0.6, hell, 0.7), sh(x + w, 800, x + w * 0.6, 640, '#33505d', 0.5));
    form(c, rect(x - 6, y0 - 16, w + 12, 18), hell);
    for (let r = 0; r * 118 < h - 260; r++) for (let q = 0; q < Math.floor(w / 88); q++) { const [fx, fy] = [x + 28 + q * 88, y0 + 44 + r * 118]; form(c, rect(fx, fy, 46, 74), '#2d4a57', sh(fx + 46, fy, fx, fy + 74, '#8fb0b8', 0.7)); form(c, rect(fx - 4, fy + 74, 54, 6), hell); }
    const my = 800 - 172;
    form(c, rect(x + 22, my, w - 44, 172), '#223e4b', sh(x + w - 22, my, x + 40, 800, '#7fa2ab', 0.75));
    form(c, [[x + 14, my - 26], [x + w - 14, my - 26], [x + w - 2, my + 24], [x + 2, my + 24]], [['#3f7f86', '#b8d8d6'], ['#8c9ba0', '#e8edea'], ['#2f5f74', '#9cc3cd']][Math.floor(random() * 3)][0], sh(x, my - 30, x, my + 30, '#cfe0de', 0.45));
    x += w;
  }
  form(c, rect(-90, 800, W + 180, 60), '#9fb2b4', sh(0, 795, 0, 850, '#dbe5e2', 0.6));
  // Gehweg, Bordstein, Straße
  form(c, rect(-90, 836, W + 180, 124), '#a9babb', sh(0, 836, 0, 920, '#d8e2df', 0.7), sh(-90, 980, 700, 880, '#7f979d', 0.5));
  for (let i = -3; i < 14; i++) strich(c, [[960 + (i * 190 - 960) * 0.94, 838], [960 + (i * 190 - 960) * 1.06, 958]], 'rgba(63,88,98,.4)', 3);
  form(c, rect(-90, 954, W + 180, 24), '#dfe7e3', sh(0, 980, 0, 958, '#7d949c', 0.8));
  form(c, rect(-90, 976, W + 180, 200), '#4b636e', sh(0, 974, 0, 1080, '#33505d', 0.6));
}
const WESTE = (c) => { // helle Weste mit Streifen über dem Mantel, in Einheiten der Figur
  form(c, [[-104, -800], [104, -800], [118, -470], [-118, -470]], '#d8ebe6', sh(120, -800, -20, -560, '#ffffff', 0.7), sh(-120, -480, 0, -640, '#8fb0b0', 0.6));
  for (const y of [-690, -560]) form(c, rect(-114, y, 228, 30), '#7fa9ad'); form(c, rect(-7, -800, 14, 330), '#4f7278');
};
const ARBEIT = dress(['#3c5964', '#cfe0e0', '#213641'], 'deep', { hair: '#16222a' });
function h10(ctx, t, s) {
  const share = lin(s.a - 0.8, s.b + 0.5, t);
  const cam = { x: mix(-16, 14, share), y: 0, z: 1.02 };
  ebene(ctx, cam, 0.7, '10', kulisse10);
  layer(ctx, cam, 0.85, (c) => {
    // Leute gehen vorbei und schauen weg
    for (const [i, x0, v, h, flip] of [[2, 250, 118, 330, false], [5, 1010, -104, 322, true], [9, 660, 96, 338, false]]) {
      const x = x0 + v * (t - s.a); const p = Math.abs(v * (t - s.a) + 400) / (STRIDE * h);
      const wer = crowd(i);
      form(c, (q) => q.ellipse(x, 914, 62, 9, 0, 0, 7), 'rgba(40,64,74,.5)');
      personS(c, x, 912, h, { look: dress([['#4f6f7d', '#d5e2e2', '#2c4551'], ['#6d6f86', '#dcdfe6', '#3c4056'], ['#3f6a6c', '#c6dedb', '#213f43']][i % 3], ['light', 'brown', 'tan'][i % 3], { hair: '#20262e' }), hair: wer.hair, ph: p, amp: 1, flip, nod: -0.25, l: 0.3, r: 0.4, shade: 0.45, t });
    }
  });
  layer(ctx, cam, 1, (c) => {
    const { x, y, oben } = MAST10;
    form(c, (q) => q.ellipse(x - 90, y + 6, 330, 15, 0, 0, 7), 'rgba(40,64,74,.55)');
    if (traeger !== 'mast') mast10(c, x);
    // Leiter lehnt am Mast
    const l = (u, side) => [mix(x - 214, x - 26, u) + side * mix(36, 26, u), mix(y, 420, u)];
    for (const side of [-1, 1]) strich(c, [l(0, side), l(1, side)], '#dfe8e6', 11); for (let i = 1; i < 12; i++) strich(c, [l(i / 12, -1), l(i / 12, 1)], '#93a9ad', 8);
    // eine reicht hoch und schraubt, einer hält die Leiter
    const dreh = Math.sin(t * 7) * 6;
    personF(c, x - 112, 660, 400, { look: ARBEIT, hair: 'bun', back: 1, arms: 'reach', raise: 0.86 + 0.02 * Math.sin(t * 7), nod: 0.5, turn: 0.4, l: 0.6, r: 0.35, shade: 0.4, short: 1, t });
    scaled(c, x - 112, 660, 0.4, WESTE);
    personS(c, x - 330, y, 412, { look: ARBEIT, hair: 'short', arms: 'open', act: 0.9, nod: 0.5, l: 0.6, r: 0.4, shade: 0.4, short: 1, t });
    scaled(c, x - 330, y, 0.412, (q) => { q.scale(0.72, 1); WESTE(q); });
    strich(c, [[x, oben + 40], [x + 78, oben + 30], [x + 92, oben + 62]], '#6c848d', 17);
    kamera(c, x + 104, oben + 96, 190, { yaw: 46, pitch: 14 + dreh * 0.3, auge: 0.25 + 0.75 * lin(s.w('already') - 0.1, s.w('already'), t), kuehl: 0.3, warm: 0, ton: { licht: '#e6f0ff', hell: '#8db4ea', grund: '#4673c0', dunkel: '#25407c', innen: '#0f1f4a', warm: '#e8f2f4' }, t });
    const blink = lin(s.w('already') - 0.1, s.w('already') + 0.1, t); if (blink > 0) halo(c, x + 160, oben + 112, 120, P.c1, 0.8 * blink, { op: 'source-over' });
    if (traeger !== 'blatt') zettel10(c, x - 4, 742, 1.15, -0.09);
  });
}
const mast10 = (c, x, w = 26) => { const { y, oben } = MAST10; form(c, [[x - w / 2, oben], [x + w / 2, oben], [x + w * 0.62, y + 4], [x - w * 0.62, y + 4]], '#6c848d', sh(x + w * 0.7, 0, x - w * 0.3, 0, '#e8f0ee', 0.8), sh(x - w * 0.7, 0, x - w * 0.1, 0, '#33505d', 0.7)); form(c, rect(x - w, y - 16, w * 2, 20), '#4b636e', sh(0, y - 18, 0, y, '#b4c6c8', 0.6)); };
/** Alle Bilder fallen wie nasses Laub, eins bleibt am Mast kleben */
const nach10 = {
  k: 'fn', lead: 0.85, dur: 1.05,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) { before(ctx); return; }
    if (u >= 1) { after(ctx); return; }
    ohne('blatt', () => after(ctx));
    const bild = stuecke('b', (c) => ohne('hand', () => before(c))); // die Hand wird nicht mit zerschnitten
    const k = NAH * 1.04; const [bw, bh] = [RA[0] * k, RA[1] * k];
    const stein = [];
    for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) stein.push([i, j]);
    stein.sort((a, b) => a[1] - b[1]);
    for (const [i, j] of stein) {
      const [cx, cy] = [960 + i * bw, 520 + j * bh];
      const x0 = Math.max(0, cx - bw / 2); const x1 = Math.min(W, cx + bw / 2); const y0 = Math.max(0, cy - bh / 2); const y1 = Math.min(H, cy + bh / 2);
      if (x1 <= x0 || y1 <= y0 ) continue;
      if (WEG.some(([a, b]) => a === i + 9 && b === j + 7)) { const a = 1 - lin(0.02, 0.2, u); if (a > 0) blass(ctx, a, (c) => c.drawImage(bild, x0, y0, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0)); continue; }
      const klebt = i === 1 && j === 0;
      const spaet = klebt ? 0.05 : 0.02 + 0.09 * (2 - j) + 0.05 * (((i * 7 + j * 5) % 4 + 4) % 4) * 0.7;
      const v = lin(spaet, klebt ? 0.95 : spaet + 0.62, u);
      const r = ((i * 5 + j * 3) % 2 ? 1 : -1);
      if (v >= 1 && !klebt) continue;
      const ort = klebt ? [mix(cx, MAST10.x - 4, q4(v)) + 90 * Math.sin(v * 6.28) * (1 - v), mix(cy, 742, q4(v)) - 130 * Math.sin(v * Math.PI)] : [cx + r * (70 * Math.sin(v * 5) + 60 * v), cy + 1500 * v ** 2.1];
      const g = klebt ? mix(k, 1.15 * 1.02, q4(v)) : k * (1 - 0.25 * v);
      ctx.save(); ctx.translate(...ort); ctx.rotate(klebt ? -0.09 * v + 0.5 * Math.sin(v * 6.28) * (1 - v) : r * (0.9 * v * v + 0.2 * Math.sin(v * 7) * v)); ctx.scale(g / k, (g / k) * (1 - 0.45 * Math.sin(v * 6) ** 2 * (1 - (klebt ? v : 0))));
      if (klebt && v > 0.3) { ctx.globalAlpha *= 1; ctx.drawImage(kachel(12, 1), -54 * k, -30.4 * k, 108 * k, 60.75 * k); if (v < 0.6) { ctx.globalAlpha *= 1 - lin(0.3, 0.6, v); ctx.drawImage(bild, x0, y0, x1 - x0, y1 - y0, x0 - cx, y0 - cy, x1 - x0, y1 - y0); } } else ctx.drawImage(bild, x0, y0, x1 - x0, y1 - y0, x0 - cx, y0 - cy, x1 - x0, y1 - y0);
      ctx.restore();
    }
    if (u < 0.6) hand09(ctx, t, s, 1300 * c3i(lin(0, 0.6, u)));
  },
};

// ═══ 1.11 · die Allee ═══
const LAND = stage({ x: 0.5, h: 1.75, d: 3.4, yh: 640, f: 1000, cx: 1010 });
const L = (x, y, z) => LAND.pt(x, y, z);
const MASTZ = [1.6, 4.6, 8, 12, 17, 23.5, 32, 44, 62, 92];
const MASTL = L(-4.3, 0, MASTZ[0])[0];
function kulisse11(c) {
  c.drawImage(memo('s1 11 himmel', () => plate(W + 180, H + 180, (x, y) => {
    const [px, py] = [x - 90, y - 90];
    return 0.1 + 0.42 * clamp(py / 640) ** 1.5 + 0.55 * Math.exp(-((Math.hypot((px - 960) * 0.55, (py - 640) * 1.5) / 330) ** 1.25)) + 0.03 * Math.sin(py * 0.05 + px * 0.004);
  }, [[0, '#0a2536'], [0.25, '#1b5568'], [0.45, '#5d8f94'], [0.6, '#cfa98a'], [0.78, '#f0b27e'], [1, '#ffe6b4']], { grain: 0.42, seed: 111 })), -90, -90);
  for (const [y, h, ton, licht, seed] of [[640, 66, '#5c7f83', '#e6b58c', 3], [650, 38, '#2e5763', '#c79b80', 8]]) { const r = prng(seed); const pts = [[-90, y + 20]]; for (let i = 0; i <= 16; i++) pts.push([-90 + i * 131, y - h * (0.3 + 0.7 * r()) * (0.4 + Math.abs(i - 7.5) / 9)]); pts.push([2010, y + 20]); form(c, (q) => blob(q, pts.map(([x, yy], i) => [x, yy, i === 0 || i === pts.length - 1 ? 1 : 0])), ton, sh(960, y, 960 + 500, y - 40, licht, 0.3)); }
  form(c, rect(-90, 640, W + 180, 540), '#173f49', sh(960, 636, 960, 860, '#b58e74', 0.7), sh(960, 1180, 960, 860, '#07202a', 0.8));
  const r = prng(12);
  for (let i = 0; i < 150; i++) { const z = 0.4 + 60 * r() ** 2.2; const x = (r() < 0.5 ? -1 : 1) * (4.6 + 26 * r()); const [px, py] = L(x, 0, z); const k = LAND.k(z); strich(c, [[px, py], [px + 0.05 * k, py - 0.3 * k * (0.5 + r())]], r() < 0.4 ? '#c99b78' : '#0c2d37', Math.max(1.5, 0.03 * k)); }
  form(c, [L(-3.4, 0, -1.9), L(3.6, 0, -1.9), L(3.6, 0, 400), L(-3.4, 0, 400)], '#16323d', sh(960, 640, 960, 900, '#e2ab80', 0.8), sh(960, 1150, 960, 860, '#071a24', 0.7));
  for (const x of [-3.2, 3.4]) form(c, [L(x - 0.07, 0, -1.9), L(x + 0.07, 0, -1.9), L(x + 0.07, 0, 300), L(x - 0.07, 0, 300)], '#e8c9a4');
  for (let z = -1.4; z < 110; z += 3.4) form(c, [L(0.02, 0, z), L(0.18, 0, z), L(0.18, 0, z + 1.7), L(0.02, 0, z + 1.7)], '#f3dcb6');
  halo(c, 1000, 612, 330, '#ffd9a0', 0.85); form(c, (q) => q.arc(1000, 628, 56, Math.PI, 0), '#fff3cf');
}
const schild11 = (c, x, y, h, t0) => { // CRIME, h = Höhe des Schilds
  const w = h * 2.5;
  strich(c, [[x, y], [x, t0]], '#14323c', Math.max(1.5, h * 0.09));
  form(c, rect(x - w / 2, y - h / 2, w, h), '#0f2f3b', sh(x - w / 2, y - h / 2, x + w * 0.3, y + h / 2, '#4f8791', 0.6));
  strich(c, [...rect(x - w / 2 + h * 0.07, y - h / 2 + h * 0.07, w - h * 0.14, h - h * 0.14), [x - w / 2 + h * 0.07, y - h / 2 + h * 0.07]], '#f6e4c4', Math.max(1, h * 0.035));
  if (h > 9) type(c, 'CRIME', x, y + h * 0.24, { size: h * 0.66, font: 'sans', weight: 800, sp: h * 0.05, align: 'center', color: P.cream });
};
const DR11 = { x: 1190, y: 196, size: 190 };
const drohne11 = (t, s) => { const n = s2(lin(s.w('under') + 0.3, s.b, t)); return { x: mix(DR11.x, 1130, n), y: mix(DR11.y, 330, n) + 8 * Math.sin(t * 1.7), size: mix(DR11.size, 560, n ** 1.6), kipp: 0.05 * Math.sin(t * 1.1) }; };
function h11(ctx, t, s) {
  const share = lin(s.a - 0.4, s.b, t);
  const cam = { x: mix(-18, 22, share), y: 0, z: mix(1.01, 1.05, s2(share)) };
  ebene(ctx, cam, 0.8, '11', kulisse11);
  layer(ctx, cam, 1, (c) => {
    const ende = s.w('end'); const zehn = s.w('ten');
    for (let i = MASTZ.length - 1; i >= 0; i--) {
      const z = MASTZ[i]; const k = LAND.k(z);
      const fern = clamp(i / 9); const ton = mixHex('#0c2a36', '#7a7f7c', Math.round(fern * 6) / 6);
      const auf = 1;
      for (const seite of [-1, 1]) {
        if (seite < 0 && i === 0 && traeger === 'mast') continue;
        const [x, y] = L(seite < 0 ? -4.3 : 4.5, 0, z); const [, oben] = L(0, 4.7 * auf, z);
        form(c, [[x - 0.075 * k, y], [x + 0.075 * k, y], [x + 0.05 * k, oben], [x - 0.05 * k, oben]], ton, sh(x - seite * 0.1 * k, 0, x + seite * 0.03 * k, 0, '#f3b98c', 0.85 - 0.4 * fern));
        const gr = 0.92 * k;
        if (gr > 26) c.drawImage(kam11(seite, i < 3 ? 1 : 0), x - seite * 0.1 * k - gr * 0.8, oben - gr * 0.62, gr * 1.6, gr * 1.6);
        else form(c, rect(x - seite * 0.2 * k - 0.35 * k, oben - 0.1 * k, 0.7 * k, 0.34 * k), ton);
      }
      // CRIME, mit jedem Mast kleiner
      const an = bk(lin(ende + i * 0.2, ende + 0.4 + i * 0.2, t), 1.3);
      if (an > 0) {
        const [x, y] = L(3.95, 0, z);
        const h = [0.66, 0.5, 0.42, 0.36, 0.3, 0.26, 0.22, 0.18, 0.12, 0][i] * k * an;
        if (h > 1.5) schild11(c, x, y - 1.05 * k, h, y);
      }
    }
    // am zehnten Mast ist es nur noch ein Punkt
    const p = bk(lin(zehn - 0.05, zehn + 0.35, t), 2);
    if (p > 0) { const [x, y] = PUNKT11(); halo(c, x, y, 46 * p, '#fff3cf', 0.9); form(c, (q) => q.arc(x, y, 6.5 * p, 0, 7), '#0c2a36'); }
    // Vogelzug
    if (traeger !== 'drohne') { const d = drohne11(t, s); drohne(c, d.x, d.y, d.size, { t, kipp: d.kipp, auge: 0.9, lack: ['#1f4a59', '#f4c79c', '#0a202b'] }); }
    for (const seite of [-1, 1]) for (let i = 1; i < 6; i++) { const x = 1190 + seite * i * 128 - (t - s.a) * 7; const y = 232 - i * 27 + 9 * Math.sin(t * 1.5 + i + seite); drohne(c, x, y - 8, 132 - i * 11, { t, silhouette: mixHex('#06202c', '#21505f', st(i / 6)), kipp: 0.1 * Math.sin(t + i), seed: i }); }
  });
  layer(ctx, cam, 1.18, (c) => {
    const [x, y, h] = [640, 1088, 640];
    form(c, (q) => q.ellipse(x - 30, y - 8, 150, 18, 0, 0, 7), 'rgba(5,20,28,.6)');
    personF(c, x, y, h, { look: dress(['#33505f', '#f2bd92', '#142a36'], 'light', { hair: '#5a4334' }), hair: 'short', back: 1, arms: 'pocket', turn: 0.35, nod: 0.3, l: 0.15, r: 1, shade: 0.75, t });
    const an = xo(lin(s.w('license') - 0.2, s.w('license') + 0.4, t));
    if (an > 0) blass(c, an, (q) => { form(q, (z) => z.roundRect(170, 754, 368, 112, 12), '#0c2f3c', sh(170, 750, 420, 860, '#3f7f8c', 0.7)); strich(q, [[186, 768], [522, 768], [522, 852], [186, 852], [186, 768]], 'rgba(246,228,196,.55)', 3); ['LICENSE PLATE', 'CAMERA CEO'].forEach((line, i) => type(q, line, 354, 804 + i * 38 + 12 * (1 - an), { size: 34, font: 'sans', weight: 700, sp: 5, align: 'center', color: P.cream })); });
  });
}
const kam11 = (seite, nah) => art(`s1 11 kam ${seite} ${nah}`, 400, 400, (c) => { strich(c, [[200 + seite * 30, 176], [200, 128], [200, 170]], '#0c2a36', 20); kamera(c, 200 - seite * 14, 200, 250, { yaw: seite * -42, pitch: 12, auge: 1, warm: 0.9, kuehl: 0.2, ton: { licht: '#ffd9b0', hell: '#6f8fb4', grund: '#2c587c', dunkel: '#122f48', innen: '#081c30', warm: '#f4b27a' }, t: 0 }); }, nah ? 1 : 0.4);
const PUNKT11 = () => { const [x, y] = L(2.4, 0, MASTZ[9]); return [x + 4, y - 22]; };
/** Der Mast fährt als Wischkante durchs Bild und bleibt als erster Baum der Allee stehen */
const nach11 = {
  k: 'fn', lead: 0.2, dur: 1.0,
  fn(ctx, u, before, after) {
    if (u <= 0) { before(ctx); return; }
    if (u >= 1) { after(ctx); return; }
    const e = q4(u);
    const xe = 960 + (MASTL - 960) * 1.01 + 18;
    const x = mix(MAST10.x + 10, xe, e);
    const w = mix(26, 0.15 * LAND.k(MASTZ[0]), e);
    ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W - x, H); ctx.clip(); ohne('mast', () => after(ctx)); if (u < 0.24) blass(ctx, 1 - u / 0.24, before); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, x, H); ctx.clip();
    ohne('mast', () => { if (u > 0.55) after(ctx); });
    blass(ctx, 1 - s2(lin(0.62, 0.95, u)), (c) => ohne('mast', () => sicht(c, [MAST10.x + 10, 620], [x, 620], mix(1, 1.7, e), before)));
    ctx.restore();
    const oben = mix(MAST10.oben, L(0, 4.7, MASTZ[0])[1], e); const unten = mix(MAST10.y, L(0, 0, MASTZ[0])[1], e);
    form(ctx, [[x - w / 2, unten], [x + w / 2, unten], [x + w * 0.36, oben], [x - w * 0.36, oben]], mixHex('#6c848d', '#0c2a36', st(e)), sh(x + w * 0.7, 0, x - w * 0.2, 0, mixHex('#e8f0ee', '#f3b98c', st(e)), 0.85));
    const gr = mix(210, 0.92 * LAND.k(MASTZ[0]), e);
    ctx.drawImage(kam11(-1, 1), x + gr * 0.1 - gr * 0.8, oben - gr * 0.62 + 30 * (1 - e), gr * 1.6, gr * 1.6);
  },
};
const ring360 = (x, y, r) => { const p = circlePts(x, y, r, 90); return [...p, p[0], p[1]]; };
/** Durch das Glas der vordersten Drohne in den Clip */
const inClip = {
  k: 'fn', lead: 0.5, dur: 1.0,
  fn(ctx, u, before, after, t, s) {
    const d = drohne11(s.b + 0.5, s); void t;
    const [lx, ly, r0] = [960 + (d.x - 960) * 1.05 - 22, 540 + (d.y + 0.066 * d.size - 540) * 1.05, d.size * 0.0525];
    if (u <= 0) { before(ctx); return; }
    if (u >= 1) { after(ctx); return; }
    const e = s2(lin(0, 0.68, u));
    const R = u < 0.68 ? Math.exp(mix(Math.log(r0), Math.log(545), e)) : mix(545, 1130, s2(lin(0.68, 1, u)));
    const [cx, cy] = [mix(lx, 960, e), mix(ly, 540, e)];
    if (R < 1110) sicht(ctx, [lx, ly], [cx, cy], R / r0, R / r0 < 2.2 ? before : (c) => c.drawImage(art('s1 drohnenflug', W, H, before, 2), 0, 0, W, H));
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip(); ctx.globalAlpha *= s2(lin(0, 0.22, u));
    sicht(ctx, [960, 540], [cx, cy], Math.min(1, R / 540), after);
    ctx.restore();
    if (R < 1110) { const a = 1 - s2(lin(0.7, 1, u)); strich(ctx, ring360(cx, cy, R), rgba('#0a202b', a), R * 0.09); strich(ctx, ring360(cx, cy, R * 0.985), rgba('#8fe6ff', a), Math.max(2, R * 0.016)); }
  },
};

// ═══ 1.13 · der Hochglanzprospekt ═══
const HEFT = { x0: 124, x1: 1796, y0: 116, y1: 772, m: 960 };
const strasse13 = () => memo('s1 13 grund', () => plate(W + 180, H + 180, (x, y) => { const [px, py] = [x - 90, y - 90]; return 0.3 + 0.35 * clamp(1 - py / 900) + 0.12 * Math.sin(px * 0.006) * Math.cos(py * 0.008 + 1) + 0.2 * Math.exp(-((Math.hypot(px - 300, py - 200) / 500) ** 2)); }, [[0, '#132a37'], [0.4, '#3d6170'], [0.7, '#86a5ac'], [1, '#d5e2e0']], { grain: 0.4, seed: 113 }));
function seite13(c, wo) { // eine Hälfte, 836 × 656, Ursprung links oben
  const links = wo === 'links';
  c.save(); c.beginPath(); c.rect(0, 0, 836, 656); c.clip();
  form(c, rect(0, 0, 836, 656), '#8fd4dc', sh(links ? 836 : 0, 340, links ? 200 : 636, 20, '#e9fbf4', 0.9), sh(links ? 0 : 836, 0, links ? 300 : 536, 260, '#4fa9bb', 0.6));
  // Sonnenstrahlen aus der Mitte
  const mx = links ? 836 : 0;
  for (let i = 0; i < 9; i++) { const a = (links ? 180 : 0) + (links ? 1 : -1) * (4 + i * 20); const b = a + (links ? 9 : -9); form(c, [[mx, 420], [mx + 1200 * Math.cos(a * RAD), 420 + 1200 * Math.sin(a * RAD)], [mx + 1200 * Math.cos(b * RAD), 420 + 1200 * Math.sin(b * RAD)]], 'rgba(255,255,240,.34)'); }
  form(c, (q) => blob(q, [[-40, 460, 1], [260, 392], [560, 420], [880, 400, 1], [880, 700, 1], [-40, 700, 1]]), '#5fae8c', sh(420, 390, 420, 520, '#c9efb8', 0.75), sh(420, 670, 420, 560, '#2f7568', 0.6));
  form(c, (q) => blob(q, [[-40, 540, 1], [220, 500], [620, 520], [880, 486, 1], [880, 700, 1], [-40, 700, 1]]), '#3f9478', sh(420, 500, 420, 600, '#9fdca6', 0.7));
  const r = prng(links ? 4 : 5); for (let i = 0; i < 34; i++) { const [x, y] = [836 * r(), 540 + 110 * r()]; for (let k = 0; k < 5; k++) form(c, (q) => q.arc(x + 5 * Math.cos(k * 1.257), y + 5 * Math.sin(k * 1.257), 3.6, 0, 7), '#f6fbef'); form(c, (q) => q.arc(x, y, 3, 0, 7), '#8fe6ff'); }
  c.restore();
}
function freunde13(c, t) { // Auge und Fackel, Arm in Arm, Mitte 960/520
  const wipp = Math.sin(t * 3) * 0.035;
  const bein = (x, y, dx, farbe) => { strich(c, spline([[x, y], [x + dx * 0.4, y + 60], [x + dx, y + 118]], 10), farbe, 17); form(c, (q) => q.ellipse(x + dx + 10, y + 122, 24, 12, 0, 0, 7), farbe); };
  c.save(); c.translate(790, 640); c.rotate(wipp); c.translate(-790, -640);
  bein(748, 548, -16, '#0f5d73'); bein(822, 548, 12, '#0f5d73');
  strich(c, spline([[668, 470], [610, 430], [590, 360]], 12), '#0f5d73', 17); form(c, (q) => q.arc(590, 352, 19, 0, 7), '#0f5d73');
  form(c, (q) => blob(q, [[622, 440, 1], [700, 338], [788, 312], [880, 338], [956, 440, 1], [880, 536], [788, 566], [700, 536]], { k: 0.42 }), '#f7fffb', sh(700, 330, 860, 560, '#bfeef2', 0.5), sh(900, 560, 780, 440, '#6fc7d4', 0.6));
  form(c, (q) => q.arc(790, 428, 84, 0, 7), '#22a6c6', orb(766, 400, 100, '#a6f3ff', 0.9)); form(c, (q) => q.arc(790, 428, 40, 0, 7), '#06303f'); form(c, (q) => q.arc(764, 400, 18, 0, 7), '#ffffff');
  c.restore();
  c.save(); c.translate(1130, 640); c.rotate(-wipp); c.translate(-1130, -640);
  bein(1104, 560, -14, '#3e6d76'); bein(1156, 560, 14, '#3e6d76');
  strich(c, spline([[1190, 468], [1254, 430], [1280, 356]], 12), '#3e6d76', 17); form(c, (q) => q.arc(1281, 346, 19, 0, 7), '#3e6d76');
  form(c, [[1070, 392], [1192, 392], [1164, 572], [1098, 572]], '#7fb6b8', sh(1196, 400, 1110, 440, '#f1fffa', 0.9), sh(1060, 560, 1130, 500, '#3e6d76', 0.7));
  form(c, (q) => q.roundRect(1050, 366, 162, 36, 12), '#a9d5d2', sh(1050, 366, 1050, 404, '#ffffff', 0.7));
  const f = Math.sin(t * 9) * 7; form(c, (q) => blob(q, [[1076, 364], [1070, 300], [1112 + f, 250], [1124 + f * 1.6, 190, 1], [1172 + f * 0.6, 262], [1192, 306], [1184, 364]]), '#ffd9a0', sh(1130, 360, 1130, 220, '#fff7dc', 0.95), sh(1070, 260, 1110, 300, '#f0a868', 0.7));
  c.restore();
  strich(c, spline([[914, 476], [968, 520], [1022, 506], [1080, 462]], 16), '#0f5d73', 17); strich(c, spline([[960, 446], [1000, 498], [1040, 494], [1086, 446]], 16), '#3e6d76', 15);
}
const heft13 = (c, t, teil = 'beide') => {
  const links = art('s1 13 links', 836, 656, (q) => seite13(q, 'links')); const rechts = art('s1 13 rechts', 836, 656, (q) => seite13(q, 'rechts'));
  if (teil !== 'rechts') c.drawImage(links, HEFT.x0, HEFT.y0); if (teil !== 'links') c.drawImage(rechts, HEFT.m, HEFT.y0);
  freunde13(c, t);
  type(c, 'ALL SAFE.', 420, 250, { size: 84, font: 'sans', weight: 800, sp: 4, align: 'center', color: '#0c5468' }); type(c, 'ALL FREE.', 1510, 250, { size: 84, font: 'sans', weight: 800, sp: 4, align: 'center', color: '#0c5468' });
  // Falz und Glanz
  form(c, rect(HEFT.m - 46, HEFT.y0, 46, 656), null, sh(HEFT.m + 6, 0, HEFT.m - 46, 0, '#0c4250', 0.4)); form(c, rect(HEFT.m, HEFT.y0, 34, 656), null, sh(HEFT.m, 0, HEFT.m + 34, 0, '#ffffff', 0.35)); strich(c, [[HEFT.m, HEFT.y0], [HEFT.m, HEFT.y1]], 'rgba(12,66,80,.45)', 2);
};
const ECKE13 = (a) => [HEFT.x1, HEFT.y1, a];
function hintergrund13(c) { c.drawImage(strasse13(), -90, -90); for (const [x, y, r, a] of [[210, 240, 150, 0.5], [420, 90, 90, 0.4], [1730, 180, 170, 0.45], [1500, 940, 200, 0.3], [120, 860, 190, 0.35]]) halo(c, x, y, r, '#e9f4f0', a); }
const hand13 = (c, wo, dy = 0) => c.drawImage(art(`s1 13 hand ${wo}`, 700, 800, (q) => hand(q, wo === 'l' ? 330 : 370, 300, 400, { look: du.look, side: wo === 'l' ? 'left' : 'right', pose: POSE.fold, yaw: wo === 'l' ? 176 : 184, roll: wo === 'l' ? 38 : -38, elbow: [wo === 'l' ? 20 : 680, 900], l: wo === 'l' ? 0.9 : 0.4, r: wo === 'l' ? 0.4 : 0.9, shade: 0.5, t: null }), 1), wo === 'l' ? 40 : 1190, 470 + dy);
function h13(ctx, t, s) {
  const share = lin(s.a - 0.9, s.b, t);
  const cam = { x: 0, y: mix(8, -8, share), z: mix(1, 1.03, share) };
  ebene(ctx, cam, 0.5, '13 grund', hintergrund13);
  layer(ctx, cam, 1, (c) => {
    if (traeger !== 'heft') {
      form(c, rect(HEFT.x0 + 26, HEFT.y0 + 40, 1672, 656), 'rgba(8,26,36,.45)');
      heft13(c, t);
      const glanz = lin(s.w('all that') - 0.2, s.w('all that') + 1.2, t);
      if (glanz > 0 && glanz < 1) { c.save(); c.beginPath(); c.rect(HEFT.x0, HEFT.y0, 1672, 656); c.clip(); const gx = mix(-500, 2300, glanz); form(c, [[gx, 90], [gx + 190, 90], [gx - 90, 800], [gx - 280, 800]], 'rgba(255,255,255,.3)'); c.restore(); }
      // die Ecke löst sich
      const auf = 40 + 120 * bk(lin(s.w('liberties') - 0.1, s.w('liberties') + 0.6, t), 1.2);
      eck13(c, auf);
    }
  });
  layer(ctx, cam, 1.1, (c) => {
    if (traeger !== 'heft') { hand13(c, 'l'); hand13(c, 'r'); }
  });
}
/** Aufgebogene Ecke rechts unten, a = Kantenlänge in px. Darunter liegt schon nasser Asphalt */
function eck13(c, a) {
  const { x1, y1 } = HEFT;
  form(c, [[x1 - a, y1], [x1, y1 - a], [x1 + 2, y1 + 2]], '#14242e', sh(x1, y1, x1 - a * 0.4, y1 - a * 0.4, '#4b6b78', 0.8));
  form(c, (q) => { q.moveTo(x1 - a, y1); q.quadraticCurveTo(x1 - a * 0.62, y1 - a * 0.3, x1 - a * 0.78, y1 - a * 0.86); q.quadraticCurveTo(x1 - a * 0.3, y1 - a * 0.66, x1, y1 - a); q.closePath(); }, '#e9efe9', sh(x1 - a * 0.2, y1 - a * 0.4, x1 - a * 0.8, y1 - a * 0.8, '#9fb7b8', 0.8));
}
/** Aus dem Clip: das Bild wird die Titelseite, das Heft geht auf */
const ausClip = {
  k: 'fn', lead: 0.1, dur: 1.45,
  fn(ctx, u, clip, after, t) {
    const e = q4(lin(0, 0.56, u)); const auf = s2(lin(0.5, 0.94, u));
    ohne('heft', () => after(ctx));
    const xm = mix(HEFT.m, HEFT.m, auf);
    if (auf > 0) {
      ctx.save(); ctx.beginPath(); ctx.rect(xm, 0, W, H); ctx.clip(); heft13(ctx, t, 'rechts'); ctx.restore();
      form(ctx, rect(xm, HEFT.y0, 836, 656), null, sh(xm, 0, xm + 836 * Math.cos(auf * 1.57), 0, '#0c3340', 0.7 * (1 - auf)));
    }
    const phi = auf * Math.PI;
    if (phi < Math.PI / 2) { // Titelseite: der Clip selbst
      const b = 836 * Math.cos(phi); const hub = 60 * Math.sin(phi);
      const [x, y, w, h] = [mix(0, HEFT.m, e), mix(0, HEFT.y0, e), mix(W, b, e), mix(H, 656, e)];
      const bild = stuecke('clip', clip);
      const sx = mix(0, (W - (H * 836) / 656), e); // rechts im Bild sitzt er
      if (hub < 1) ctx.drawImage(bild, sx, 0, W - sx, H, x, y, w, h);
      else for (let i = 0; i < 48; i++) { const f = i / 48; const lift = hub * f; ctx.drawImage(bild, sx + (W - sx) * f, 0, (W - sx) / 48 + 1, H, x + w * f, y - lift, w / 48 + 1, h + 2 * lift); }
      if (phi > 0) form(ctx, [[x, y], [x + w, y - hub], [x + w, y + h + hub], [x, y + h]], `rgba(6,24,34,${(0.45 * Math.sin(phi)).toFixed(3)})`);
    } else {
      const f = -Math.cos(phi); const hub = 60 * Math.sin(phi);
      const bild = stuecke('heftlinks', (c) => heft13(c, t, 'links'));
      for (let i = 0; i < 48; i++) { const g = i / 48; const lift = hub * (1 - g); ctx.drawImage(bild, HEFT.x0 + 836 * g, HEFT.y0, 836 / 48 + 1, 656, HEFT.m - 836 * f * (1 - g), HEFT.y0 - lift, (836 * f) / 48 + 1.2, 656 + 2 * lift); }
      form(ctx, [[HEFT.m - 836 * f, HEFT.y0 - hub], [HEFT.m, HEFT.y0], [HEFT.m, HEFT.y1], [HEFT.m - 836 * f, HEFT.y1 + hub]], `rgba(6,24,34,${(0.45 * Math.sin(phi)).toFixed(3)})`);
      ctx.save(); ctx.beginPath(); ctx.rect(HEFT.m - 1, HEFT.y0, 900, 656); ctx.clip(); freunde13(ctx, t); ctx.restore();
    }
    hand13(ctx, 'r', 620 * (1 - s2(lin(0.22, 0.6, u)))); hand13(ctx, 'l', 620 * (1 - s2(lin(0.6, 0.95, u))));
  },
};


/** Der Prospekt schält sich ab: die lose Ecke läuft quer durchs Bild, darunter liegt nasser Asphalt */
const nach14 = {
  k: 'fn', lead: 0.25, dur: 1.05,
  fn(ctx, u, before, after) {
    if (u <= 0) { before(ctx); return; }
    if (u >= 1) { after(ctx); return; }
    const e = q4(u);
    // Kante: Gerade mit Richtung (1, −0.72), wandert von der Ecke rechts unten nach links oben
    const n = [0.584, 0.811]; const start = 2110;
    const d = mix(start, -330, e); const r = mix(60, 150, s2(u));
    const mitte = [n[0] * d, n[1] * d]; const laengs = [n[1], -n[0]];
    const q = (s0, tief) => [mitte[0] + laengs[0] * s0 + n[0] * tief, mitte[1] + laengs[1] * s0 + n[1] * tief];
    const vor = lin(0, 0.14, u);
    after(ctx);
    ctx.save(); ctx.globalAlpha *= 1; innen(ctx, [q(-3000, -4000), q(3000, -4000), q(3000, 0), q(-3000, 0)], before); ctx.restore();
    if (vor < 1) blass(ctx, 1 - vor, (c) => innen(c, [q(-3000, 0), q(3000, 0), q(3000, 1200), q(-3000, 1200)], before));
    form(ctx, [q(-3000, 0), q(3000, 0), q(3000, 330), q(-3000, 330)], null, sh(...q(0, r * 0.6), ...q(0, r * 2 + 90), '#020a12', 0.7));
    form(ctx, [q(-3000, -r * 0.2), q(3000, -r * 0.2), q(3000, r * 1.5), q(-3000, r * 1.5)], '#d3dedb', sh(...q(0, -r * 0.2), ...q(0, r * 0.7), '#ffffff', 0.9), sh(...q(0, r * 1.55), ...q(0, r * 0.5), '#6d8a92', 0.9));
  },
};

// ═══ 1.14 · ein einziger Buchstabe ═══
const morgen14 = () => memo('s1 14 morgen', () => plate(W + 180, H + 180, (x, y) => {
  const [px, py] = [x - 90, y - 90];
  if (py < 700) return 0.34 + 0.6 * clamp(py / 700) ** 1.6 + 0.12 * Math.exp(-((Math.hypot(px - 960, (py - 680) * 2) / 700) ** 2));
  return 0.16 + 0.66 * Math.exp(-((Math.hypot((px - 960) * 0.5, (py - 700) * 1.25) / 250) ** 1.3)) + 0.05 * Math.sin(px * 0.02 + 3 * Math.sin(py * 0.05));
}, [[0, '#0b1c28'], [0.3, '#2c4a59'], [0.6, '#7394a0'], [0.85, '#c3d5d7'], [1, '#eef4ee']], { grain: 0.42, seed: 114 }));
function kulisse14(c) {
  c.drawImage(morgen14(), -90, -90);
  const r = prng(14);
  for (const [y, ton, licht, hoch, n] of [[700, '#8ea9b2', '#d6e2e1', 120, 22], [708, '#4c6a78', '#93b0b8', 170, 13]]) for (let i = 0; i < n; i++) {
    const w = 60 + 120 * r(); const x = -80 + (i / n) * 2080; if (n === 13 && x > 640 && x < 1200) continue; const h = hoch * (0.4 + 0.7 * r());
    if (r() < 0.45) { strich(c, [[x + w / 2, y], [x + w / 2, y - h * 0.5]], ton, 8); form(c, (q) => q.ellipse(x + w / 2, y - h * 0.8, w * 0.42, h * 0.5, 0, 0, 7), ton, sh(x, y - h * 1.3, x + w * 0.6, y - h * 0.6, licht, 0.7)); }
    else { form(c, [[x, y], [x, y - h * 0.62], [x + w / 2, y - h], [x + w, y - h * 0.62], [x + w, y]], ton, sh(x, y - h, x + w * 0.7, y - h * 0.3, licht, 0.7)); if (r() > 0.5) form(c, rect(x + w * 0.3, y - h * 0.4, 14, 18), P.amber); }
  }
  form(c, rect(-90, 700, W + 180, 10), '#d3dfde');
  for (const [a, b] of [[520, -700], [1400, 2620]]) strich(c, [[a, 712], [b, 1170]], '#c9d8d8', 9);
}
const ZEICHEN14 = [[610, 0], [762, 1], [1158, 2], [1310, 3]]; // vereist, die liest niemand
const XPLATTE = [960, 548, 232];
function heck14(c) { // Heck von hinten, bildfüllend; Ursprung wie das Bild
  form(c, (q) => q.ellipse(960, 1290, 1010, 60, 0, 0, 7), 'rgba(3,10,16,.7)');
  for (const x of [260, 1660]) form(c, (q) => q.roundRect(x - 130, 1000, 260, 300, 50), '#0a141c', sh(x - 140, 1000, x + 40, 1100, '#35505e', 0.6));
  form(c, (q) => blob(q, [[70, 1130, 1], [40, 620], [170, 300], [330, 210], [470, -160], [700, -270], [1220, -270], [1450, -160], [1590, 210], [1750, 300], [1880, 620], [1850, 1130, 1]], { k: 0.42 }), '#3a5a69', sh(960, -280, 960, 230, '#a9c8cf', 0.8), sh(960, 1140, 960, 560, '#132733', 0.85), sh(1900, 500, 1560, 500, '#14303d', 0.6), sh(30, 480, 330, 480, '#c4dbde', 0.55));
  form(c, (q) => blob(q, [[430, 190, 1], [560, -130], [720, -190], [1200, -190], [1360, -130], [1490, 190, 1]], { k: 0.4 }), '#0c1e2a', sh(560, -190, 1000, 150, '#8fb0ba', 0.8));
  for (let i = 0; i < 6; i++) strich(c, [[500 - i * 8, 170 - i * 46], [1420 + i * 8, 170 - i * 46]], 'rgba(150,190,200,.22)', 4);
  form(c, (q) => q.roundRect(180, 226, 1560, 30, 15), '#7fa0ab', sh(0, 220, 0, 262, '#e9f2f0', 0.8));
  strich(c, [[210, 262], [250, 760], [360, 800], [1560, 800], [1670, 760], [1710, 262]], 'rgba(8,22,30,.65)', 6);
  for (const s of [-1, 1]) { const x = 960 + s * 745; form(c, (q) => q.roundRect(x - 110, 350, 220, 190, 40), '#3d4a52', sh(x, 350, x, 540, '#a58f7c', 0.7)); form(c, (q) => q.roundRect(x - 86, 374, 172, 50, 20), '#f0dcb8'); halo(c, x, 420, 210, '#f0cf98', 0.45); }
  form(c, (q) => q.roundRect(60, 868, 1800, 170, 60), '#2a4553', sh(960, 862, 960, 960, '#b9d1d5', 0.75), sh(960, 1040, 960, 960, '#0d1e29', 0.8));
  form(c, (q) => q.roundRect(424, 352, 1072, 392, 26), '#122430', sh(0, 340, 0, 420, '#050d14', 0.8));
  // das Schild
  form(c, (q) => q.roundRect(452, 378, 1016, 340, 22), '#dfe8e6', sh(500, 370, 1200, 700, '#ffffff', 0.8), sh(1480, 730, 1100, 520, '#93abb3', 0.7));
  c.save(); c.strokeStyle = '#35566a'; c.lineWidth = 7; c.beginPath(); c.roundRect(470, 396, 980, 304, 14); c.stroke(); c.restore();
  for (const x of [540, 1380]) for (const y of [424, 672]) form(c, (q) => q.arc(x, y, 11, 0, 7), '#7e98a2', orb(x - 3, y - 4, 11, '#ffffff', 0.8));
  // vereiste Zeichen: nur Stümpfe unter Frost
  const r = prng(41);
  for (const [x, i] of ZEICHEN14) {
    for (const p of [[[-34, -92], [-34, 92]], [[34, -92], [34, 92]], [[-34, i % 2 ? 92 : -92], [34, i % 2 ? 92 : -92]], [[-34, 0], [34, i % 3 ? 0 : 60]]].slice(0, 3 + (i % 2))) strich(c, p.map(([a, b]) => [x + a, 548 + b]), 'rgba(53,86,106,.5)', 32);
    for (let k = 0; k < 26; k++) { const [a, b] = [x + (r() - 0.5) * 150, 548 + (r() - 0.5) * 250]; form(c, (q) => q.ellipse(a, b, 20 + 34 * r(), 12 + 22 * r(), r() * 3, 0, 7), `rgba(236,244,243,${(0.4 + 0.45 * r()).toFixed(2)})`); }
    for (let k = 0; k < 9; k++) { const [a, b, w] = [x + (r() - 0.5) * 130, 548 + (r() - 0.5) * 210, r() * 3.14]; for (let m = 0; m < 3; m++) strich(c, [[a - 20 * Math.cos(w + m * 1.047), b - 20 * Math.sin(w + m * 1.047)], [a + 20 * Math.cos(w + m * 1.047), b + 20 * Math.sin(w + m * 1.047)]], 'rgba(255,255,255,.75)', 2); }
  }
  for (let k = 0; k < 60; k++) { const a = r() * 6.28; const [x, y] = [960 + 505 * Math.cos(a) * (0.9 + 0.12 * r()), 548 + 168 * Math.sin(a) * (0.9 + 0.12 * r())]; form(c, (q) => q.ellipse(clamp(x, 460, 1460), clamp(y, 386, 712), 26 * r() + 8, 12 * r() + 5, 0, 0, 7), 'rgba(246,250,249,.7)'); }
}
const ortschild = (c) => {
  form(c, [[166, 150], [190, 150], [196, 1170], [160, 1170]], '#4d6773', sh(200, 0, 160, 0, '#d5e2e2', 0.8));
  for (const [y, h, text, size, w] of [[74, 104, 'SHERWOOD, ARKANSAS', 48, 700], [190, 76, 'FEBRUARY 2026', 38, 440]]) {
    form(c, (q) => q.roundRect(98, y + 10, w, h, 14), 'rgba(6,20,28,.5)'); form(c, (q) => q.roundRect(90, y, w, h, 14), '#14566a', sh(100, y - 20, 420, y + h, '#4fa0b0', 0.7));
    c.save(); c.strokeStyle = '#e6f0ec'; c.lineWidth = 4; c.beginPath(); c.roundRect(99, y + 9, w - 18, h - 18, 9); c.stroke(); c.restore();
    type(c, text, 90 + w / 2, y + h / 2 + size * 0.35, { size, font: 'sans', weight: 700, sp: size * 0.08, align: 'center', color: P.cream });
  }
};
const X14 = [610, 470, 640]; const Y14 = [1290, 470, 640];
function h14(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  const los = s.w('letter') - 0.05; const ab = q4(lin(los, los + 1.05, t));
  const cam = { x: mix(-10, 12, share), y: 0, z: mix(1.005, 1.03, share) };
  ebene(ctx, cam, 0.4, '14', kulisse14);
  const yda = lin(s.w('letter') - 0.4, s.w('letter') - 0.1, t);
  const xy = (von, nach) => [mix(von[0], nach[0], ab), mix(von[1], nach[1], ab) - 90 * Math.sin(ab * Math.PI), Math.exp(mix(Math.log(von[2]), Math.log(nach[2]), ab))];
  const [xx, xyy, xh] = xy(XPLATTE, X14); const [yx, yy, yh] = xy([960, 822, 104], Y14);
  // das Auto fährt weg
  if (ab < 1) layer(ctx, cam, 1, (c) => {
    const zittert = 1.6 * Math.sin(t * 37) * (1 - ab);
    sicht(c, [960, 1290], [mix(960, 985, ab), mix(1290, 742, ab ** 0.6) + zittert], Math.exp(mix(0, Math.log(0.055), ab ** 0.9)), (q) => { q.globalAlpha *= 1 - lin(0.82, 1, ab); q.drawImage(art('s1 14 heck', 2000, 1720, (z) => { z.translate(40, 320); heck14(z); }), -40, -320); });
    halo(c, 500 * (1 - ab) + 960 * ab, 1130 - 380 * ab, 300 * (1 - ab), '#dfeceb', 0.35 * (1 - ab));
  });
  if (ab > 0) layer(ctx, cam, 1, (c) => {
    // Spiegelung und Schatten auf nassem Asphalt
    const a = lin(0.55, 1, ab);
    for (const [was, x, y, h] of [['X', xx, xyy, xh], ['Y', yx, yy, yh]]) {
      form(c, (q) => q.ellipse(x + 30, y + h * 0.505, h * 0.42, 20 * ab, 0, 0, 7), `rgba(4,14,20,${(0.6 * ab).toFixed(2)})`);
      if (a > 0) { c.save(); c.beginPath(); c.rect(-100, y + h * 0.5, 2200, 500); c.clip(); c.globalAlpha *= 0.3 * a; c.translate(0, 2 * (y + h * 0.5)); c.scale(1, -1); buchstabe(c, was, x, y, h, { tiefe: 0, anders: leucht(t, s) }); c.restore(); }
    }
  });
  layer(ctx, cam, 1, (c) => {
    if (traeger !== 'xy') buchstabe(c, 'X', xx, xyy, xh, { ton: ab < 0.05 ? ['#2b4c60', '#4a7288', '#1b3444'] : ['#dfe9ea', '#ffffff', '#7d97a5'].map((q, i) => mixHex(['#2b4c60', '#4a7288', '#1b3444'][i], q, st(lin(0.05, 0.6, ab), 12))), tiefe: 100 * ab, anders: leucht(t, s), ohneStrich: traeger === 'strich' });
    if (yda > 0 && traeger !== 'xy') {
      if (ab < 1) { const b = 1 - ab; blass(c, b * yda, (q) => { q.save(); q.strokeStyle = '#8fe6ff'; q.lineWidth = 7; q.beginPath(); q.roundRect(yx - 82, yy - 76, 164, 152, 12); form(q, (z) => z.roundRect(yx - 82, yy - 76, 164, 152, 12), '#06303f'); q.stroke(); q.restore(); halo(q, yx, yy, 170, P.c1, 0.7); }); }
      blass(c, Math.min(1, yda), (q) => buchstabe(q, 'Y', yx, yy, yh, { ton: ['#dff8ff', '#ffffff', '#8fcfe0'].map((z, i) => mixHex(z, ['#dfe9ea', '#ffffff', '#7d97a5'][i], st(ab))), tiefe: 100 * ab }));
    }
    // das Cyan-Kästchen tastet Zeichen für Zeichen
    const los1 = s.w('read') - 0.2;
    if (t > los1 - 0.4 && ab < 0.9) {
      const xs = [610, 762, 960, 1158, 1310, 960]; const T0 = [0, 0.34, 0.68, 1.02, 1.36, 1.66].map((d) => los1 + d);
      let i = T0.findLastIndex((z) => t >= z); i = Math.max(0, i);
      const x = i ? mix(xs[i - 1], xs[i], q4(lin(T0[i], T0[i] + 0.2, t))) : xs[0];
      const da = s2(lin(los1 - 0.4, los1, t)) * (1 - lin(0, 0.4, ab)); const [bw, bh] = [140, 262];
      blass(c, da, (q) => {
        const oben = 548 - bh / 2; const scan = 0.5 + 0.5 * Math.sin(t * 11);
        halo(q, x, 548, 260, P.c1, 0.55, { op: 'multiply', grain: 0 });
        form(q, [[x - 70, oben], [x + 70, oben], [x + 70, oben + bh], [x - 70, oben + bh]], 'rgba(47,185,220,.22)');
        strich(q, [[x - 70, oben + bh * scan], [x + 70, oben + bh * scan]], '#12a4c6', 6);
        for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) strich(q, [[x + a * bw / 2, 548 + b * (bh / 2 - 44)], [x + a * bw / 2, 548 + (b * bh) / 2], [x + a * (bw / 2 - 44), 548 + (b * bh) / 2]], '#0b8fb2', 11);
        if (yda > 0) strich(q, [[960, oben + bh], [960, 746]], '#0b8fb2', 7);
      });
    }
  });
  layer(ctx, cam, 1.05, (c) => {
    if (ab > 0.6) { const h = 118; const a = lin(0.6, 0.9, ab); blass(c, a, (q) => { form(q, (z) => z.ellipse(960, 868, 34, 6, 0, 0, 7), 'rgba(4,14,20,.6)'); personF(q, 960, 868, h, { look: dress(['#3e5866', '#cfe0e0', '#1c303b'], 'tan'), hair: 'curl', back: 1, nod: 0.9, l: 0.5, r: 0.5, shade: 0.5, t }); }); }
    c.save(); c.translate(-760 * ab * 0, 0); c.globalAlpha *= 1 - lin(0.3, 0.75, ab); c.translate(40 - 160 * ab, 6); c.drawImage(art('s1 14 ort', 780, 1190, ortschild), 0, 0); c.restore();
  });
}
const leucht = (t, s) => st(lin(s.w('an x') + 0.35, s.w('an x') + 0.7, t) * (0.85 + 0.15 * Math.sin(t * 5)), 12);
/** Der eine Strich fällt um und liegt als Mittellinie da; von ihm aus geht die Straße auf */
const nach15 = {
  k: 'fn', lead: 0.42, dur: 1.1,
  fn(ctx, u, before, after) {
    if (u <= 0) { before(ctx); return; }
    if (u >= 1) { after(ctx); return; }
    const e = q4(lin(0, 0.62, u)); const auf = q4(lin(0.42, 1, u));
    ohne('strich', () => before(ctx));
    const b = 1160 * auf;
    if (auf > 0) { const x0 = STRICH15.x; const kippt = 260 * (1 - auf); innen(ctx, [[x0 - b - kippt * auf, -20], [x0 + b - kippt * auf, -20], [x0 + b + kippt * auf, H + 20], [x0 - b + kippt * auf, H + 20]], after); if (auf < 0.98) for (const q of [-1, 1]) strich(ctx, [[x0 + q * b - kippt * auf, -20], [x0 + q * b + kippt * auf, H + 20]], '#bfeef2', 7 * (1 - auf)); }
    const [x0, y0, w0, l0] = [X14[0] + 96, X14[1] + 160, (0.092 * 2 * X14[2]), 0.583 * X14[2]];
    const [x, y, w, l] = [mix(x0, STRICH15.x, e), mix(y0, 640, e) - 160 * Math.sin(e * Math.PI), mix(w0, 14, e), mix(l0, 1200, e)];
    blass(ctx, 1 - s2(lin(0.78, 1, u)), (c) => { c.translate(x, y); c.rotate(mix(-0.54, 0, e)); form(c, rect(-w / 2, -l / 2, w, l), mixHex('#5fdcf5', '#dff3f0', st(e)), sh(-w, -l / 2, w, l / 2, '#ecfcff', 0.8)); halo(c, 0, 0, l * 0.5, P.c1, 0.6 * (1 - e)); });
  },
};

// ═══ 1.15, 1.16 · das falsche Auto ═══
const STRICH15 = { x: 960 };
const WEGL = spline([[1012, 1700], [1012, 1100], [1000, 820], [880, 560], [600, 300], [240, 60], [-100, -160]], 40);
const WEGR = spline([[1012, 1700], [1012, 1100], [1030, 820], [1150, 560], [1430, 300], [1790, 60], [2130, -160]], 40);
const bandUm = (pts, w) => { const l = []; const r = []; pts.forEach((p, i) => { const [a, b] = [pts[Math.max(0, i - 1)], pts[Math.min(pts.length - 1, i + 1)]]; const d = Math.hypot(b[0] - a[0], b[1] - a[1]); const n = [(-(b[1] - a[1]) / d) * w, ((b[0] - a[0]) / d) * w]; l.push([p[0] + n[0], p[1] + n[1]]); r.push([p[0] - n[0], p[1] - n[1]]); }); return [...l, ...r.reverse()]; };
function kulisse15(c) {
  c.drawImage(memo('s1 15 wiese', () => plate(W + 180, H + 180, (x, y) => 0.3 + 0.2 * Math.sin(x * 0.006 + 2 * Math.sin(y * 0.007)) * Math.cos(y * 0.005) + 0.3 * Math.exp(-((Math.hypot(x - 1000, y - 300) / 620) ** 2)), [[0, '#10282d'], [0.4, '#234a4d'], [0.75, '#4b7a76'], [1, '#93b7ab']], { grain: 0.45, seed: 115 })), -90, -90);
  const r = prng(15);
  for (let i = 0; i < 46; i++) { const [x, y] = [-60 + 2040 * r(), -40 + 1160 * r()]; const R = 34 + 40 * r(); const strasse = [...WEGL, ...WEGR].some(([a, b]) => Math.hypot(a - 52 - x, b - y) < 175 + R); if (strasse) continue; form(c, (q) => q.ellipse(x + R * 0.7, y + R * 0.8, R * 1.05, R * 0.95, 0.6, 0, 7), 'rgba(4,16,22,.5)'); form(c, (q) => blob(q, circlePts(x, y, R, 30).map(([a, b], k) => { const f = 0.93 + 0.07 * Math.sin(k * 1.9 + i) + 0.04 * Math.cos(k * 0.62 + i); return [x + (a - x) * f, y + (b - y) * f]; })), ['#1d4a4c', '#2a5a55', '#35615f'][i % 3], sh(x - R, y - R, x + R * 0.2, y + R * 0.3, '#a9cfc0', 0.7), sh(x + R, y + R, x, y, '#0c2529', 0.7)); }
  // Straßen: unten zwei Spuren, oben die Gabelung
  const mitteL = WEGL.map(([x, y]) => [x - 52, y]); const mitteR = WEGR.map(([x, y]) => [x - 52, y]);
  for (const [w, farbe] of [[162, '#8ba7a8'], [150, '#0d2029']]) { form(c, bandUm(mitteL, w), farbe); form(c, bandUm(mitteR, w), farbe); }
  for (const m of [mitteL, mitteR]) form(c, bandUm(m, 150), '#33505c', sh(960, 160, 960, 900, '#6d8f99', 0.55), sh(960, 1180, 960, 820, '#182f3a', 0.7));
  form(c, [[905, 640], [960, 470], [1018, 640]], '#33505c', sh(960, 160, 960, 900, '#6d8f99', 0.55), sh(960, 1180, 960, 820, '#182f3a', 0.7));
  for (const m of [mitteL, mitteR]) { c.save(); c.setLineDash([54, 40]); c.beginPath(); m.filter(([, y]) => y < 800).forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.strokeStyle = '#dff3f0'; c.lineWidth = 9; c.stroke(); c.restore(); }
  form(c, rect(953, 800, 14, 420), '#dff3f0');
}
const aufWeg = (weg, d) => { let rest = d; for (let i = 1; i < weg.length; i++) { const l = Math.hypot(weg[i][0] - weg[i - 1][0], weg[i][1] - weg[i - 1][1]); if (rest <= l) { const q = rest / l; return [mix(weg[i - 1][0], weg[i][0], q), mix(weg[i - 1][1], weg[i][1], q), Math.atan2(weg[i][1] - weg[i - 1][1], weg[i][0] - weg[i - 1][0]) / RAD]; } rest -= l; } const [a, b] = [weg.at(-2), weg.at(-1)]; return [b[0], b[1], Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD]; };
const DACH = (was) => (c) => { c.save(); c.rotate(Math.PI / 2); c.translate(0, 30); buchstabe(c, was, 0, 0, 230, { tiefe: 0, ton: ['#f3f8f6', '#ffffff', '#c3d5d8'], anders: was === 'X' ? 0.01 : 0 }); c.restore(); };
function boeschung(c) { // 1.16: Hang im Scheinwerferlicht
  c.drawImage(memo('s1 16', () => plate(W + 180, H + 180, (x, y) => {
    const [px, py] = [x - 90, y - 90];
    const kante = 170 + 60 * Math.sin(px * 0.0021 + 0.6);
    if (py < kante) return 0.1 + 0.2 * clamp(py / 260);
    const licht = Math.max(Math.exp(-((Math.hypot((px - 700) * 0.72, (py - 560) * 0.95) / 470) ** 3)), Math.exp(-((Math.hypot((px - 1240) * 0.72, (py - 560) * 0.95) / 470) ** 3)));
    return 0.13 + 0.8 * licht + 0.06 * Math.sin(px * 0.045 + py * 0.02) * licht;
  }, [[0, '#04101a'], [0.18, '#123040'], [0.5, '#4f7d86'], [0.8, '#bcd9d6'], [1, '#f6fbf2']], { grain: 0.5, seed: 116 })), -90, -90);
  const r = prng(16);
  for (let i = 0; i < 520; i++) { const [x, y] = [2060 * r() - 70, 240 + 700 * r() ** 0.8]; const h = 12 + 26 * r() * (y / 700); strich(c, [[x, y], [x + 4 - 8 * r(), y - h]], r() > 0.5 ? 'rgba(20,52,62,.4)' : 'rgba(214,236,228,.35)', 2.6); }
  for (let i = 0; i < 16; i++) { const x = -60 + i * 134 + 40 * r(); const y = 178 + 60 * Math.sin(x * 0.0021 + 0.6); const h = 120 + 130 * r(); strich(c, [[x, y + 16], [x + 4, y - h]], '#04101a', 9); for (let k = 0; k < 5; k++) strich(c, [[x + 3, y - h * (0.35 + k * 0.13)], [x + (k % 2 ? 46 : -44) * (1 - k * 0.12), y - h * (0.5 + k * 0.14)]], '#04101a', 4); }
  form(c, rect(-90, 930, 2100, 250), '#0b1f2a', sh(960, 926, 960, 1050, '#4f7d86', 0.6));
}
const ERGEBEN = dress(['#0a2230', '#0a2230', '#0a2230'], ['#0a2230', '#0a2230', '#0a2230'], { hair: '#0a2230' });
const schatten16 = (haar) => (c) => { // aufrecht, beide Arme oben
  personF(c, 0, 0, 1000, { look: flatLook('#0a2230'), hair: haar, arms: 'none' }); void ERGEBEN;
  for (const s of [-1, 1]) { form(c, limb([[s * 92, -762], [s * 196, -800], [s * 186, -985]], [66, 54, 34], 14), '#0a2230'); form(c, (q) => q.ellipse(s * 186, -1012, 25, 36, s * 0.1, 0, 7), '#0a2230'); for (let i = 0; i < 4; i++) strich(c, [[s * 186 + (i - 1.5) * 11, -1030], [s * 186 + (i - 1.5) * 19, -1078 + Math.abs(i - 1.5) * 7]], '#0a2230', 10); }
};
function h15(ctx, t, s) {
  const hoch = q4(lin(s.r('1.16') - 0.32, s.r('1.16') + 0.36, t));
  const v = 640; const start = s.a - 0.55;
  const weit = (t - start) * v * 0.62;
  if (hoch < 1) sicht(ctx, [960, 540], [960, 540 + H * hoch], mix(1.05, 1, lin(s.a, s.b, t)), (c) => {
    c.drawImage(art('s1 15', W + 180, H + 180, (q) => { q.translate(90, 90); kulisse15(q); }), -90, -90);
    const l = 250; const puls = (f) => 0.5 + 0.5 * Math.sin(t * 13 + f);
    // das gesuchte Auto fährt unbehelligt nach links, hinter dem anderen her: die Streifenwagen
    const [yx, yy, ya] = aufWeg(WEGL, weit + 640); autoOben(c, yx, yy, l, ya, { lack: LACK.sand, dach: DACH('Y') });
    const [ax, ay, aa] = aufWeg(WEGR, weit + 690 - 40 * lin(s.w('stopped'), s.w('car'), t)); autoOben(c, ax, ay, l, aa, { lack: LACK.sand, dach: DACH('X') });
    for (const [i, zu] of [[0, 330], [1, 40]]) { const [px, py, pa] = aufWeg(WEGR, weit + zu - 160 + 170 * s2(lin(start, s.w('car'), t))); halo(c, px, py, 330, '#5aa4ff', 0.45 * puls(i * 2)); autoOben(c, px, py, l, pa, { polizei: [puls(i * 2), 1 - puls(i * 2)], lampen: 0.8 }); }
  });
  if (hoch > 0) sicht(ctx, [960, 540], [960, 540 - H * (1 - hoch)], 1.02, (c) => {
    if (hoch < 1) { c.beginPath(); c.rect(-200, -200, W + 400, H + 189.4); c.clip(); } // der Hang endet an seiner Unterkante, darüber kommt das Bild 1.15
    c.drawImage(art('s1 16', W + 180, H + 180, (q) => { q.translate(90, 90); boeschung(q); }), -90, -90);
    const u = lin(s.r('1.16'), s.b, t); const heben = 1;
    for (const [x, h, haar, w] of [[770, 640, 'short', -0.05], [1130, 600, 'bob', 0.05]]) {
      const bild = art(`s1 16 schatten ${haar}`, 700, 1160, (q) => { q.translate(350, 1130); schatten16(haar)(q); }, 1);
      c.save(); c.translate(x + 6 * Math.sin(t * 1.3 + x), 948); c.transform(1, 0, w, 1, 0, 0); c.scale(h / 1000, (h / 1000) * (1.1 + 0.02 * u)); c.globalAlpha *= 0.86 * heben; c.drawImage(bild, -350, -1130); c.restore();
    }
    // kaltes Blau streicht über den Hang
    const b = 0.5 + 0.5 * Math.sin(t * 6.5); halo(c, 180, 420, 620, '#5aa4ff', 0.4 * b); halo(c, 1760, 420, 620, '#5aa4ff', 0.4 * (1 - b));
    form(c, (q) => blob(q, [[-120, 1200, 1], [-120, 1010, 1], [240, 976], [620, 1004], [760, 1200, 1]]), '#04101a', sh(300, 960, 300, 1050, '#6f9aa4', 0.6)); form(c, (q) => blob(q, [[1200, 1200, 1], [1330, 1008], [1700, 980], [2060, 1014, 1], [2060, 1200, 1]]), '#04101a', sh(1660, 960, 1660, 1050, '#6f9aa4', 0.6));
  });
  if (hoch > 0 && hoch < 1) blass(ctx, Math.min(lin(0, 0.3, hoch), lin(1, 0.7, hoch)), (c) => { const y = H * hoch; form(c, rect(-20, y - 150, W + 40, 300), null, sh(960, y, 960, y - 150, '#0b1f2a', 0.8), sh(960, y, 960, y + 150, '#0b1f2a', 0.8)); });
}
/** Der helle Fleck auf der Böschung ist die Heckscheibe, von innen gesehen */
const nach17 = {
  k: 'fn', lead: 0.36, dur: 1.15,
  fn: (ctx, u, before, after) => hinein(ctx, u, before, after, { von: rrPts(430, 250, 1070, 560, 210, 90).map(([x, y]) => [x + (960 - x) * 0.12 * (1 - (y - 250) / 560), y]), nach: [960, 300, 1240], rand: '#dff3f0', rein: 0.4, auf: [0.1, 0.92] }),
};

// ═══ 1.17 · auf der Rückbank ═══
function innen17(c) {
  c.drawImage(memo('s1 17', () => plate(W + 180, H + 180, (x, y) => { const [px, py] = [x - 90, y - 90]; return 0.1 + 0.62 * Math.exp(-((Math.hypot((px - 960) * 0.6, py - 330) / 420) ** 1.7)); }, [[0, '#040c15'], [0.4, '#0e2937'], [0.75, '#2c5a69'], [1, '#6f9ba4']], { grain: 0.42, seed: 117 })), -90, -90);
  // Himmel des Autos und Säulen
  const scheibe = [[356, 440, 1], [470, 196], [690, 128], [1230, 128], [1450, 196], [1564, 440, 1]];
  form(c, (q) => blob(q, scheibe, { k: 0.4 }), '#9fc0c6', sh(960, 120, 960, 420, '#eef6f0', 0.9), sh(330, 440, 640, 300, '#4f7a86', 0.6), sh(1590, 440, 1280, 300, '#4f7a86', 0.6));
  c.save(); c.beginPath(); blob(c, scheibe, { k: 0.4 }); c.clip();
  for (const [x, w] of [[620, 150], [820, 120], [1040, 170], [1270, 130]]) halo(c, x, 300 + (x % 70), w, '#ffffff', 0.55); // Tropfen im Gegenlicht
  const r = prng(17); for (let i = 0; i < 120; i++) { const [x, y] = [380 + 1160 * r(), 130 + 310 * r()]; const R = 3 + 6 * r(); form(c, (q) => q.ellipse(x, y, R, R * 1.25, 0, 0, 7), 'rgba(47,86,98,.4)'); form(c, (q) => q.ellipse(x - R * 0.2, y + R * 0.4, R * 0.5, R * 0.5, 0, 0, 7), 'rgba(255,255,255,.7)'); }
  for (let i = 0; i < 6; i++) strich(c, [[340, 190 + i * 44], [1580, 190 + i * 44]], 'rgba(47,86,98,.3)', 3);
  c.restore();
  strich(c, spline([[356, 440], [470, 196], [690, 128], [960, 118], [1230, 128], [1450, 196], [1564, 440]], 30), '#07151f', 24);
  // Bank
  form(c, (q) => blob(q, [[-120, 1200, 1], [-100, 560], [120, 452], [960, 424], [1800, 452], [2020, 560], [2040, 1200, 1]]), '#16323f', sh(960, 416, 960, 640, '#7fa9b1', 0.8), sh(960, 1180, 960, 760, '#050f18', 0.8));
  for (const x of [330, 1590]) { form(c, (q) => q.roundRect(x - 150, 318, 300, 170, 60), '#1b3b49', sh(x, 312, x, 430, '#9cc3c8', 0.8), sh(x, 490, x, 430, '#07151f', 0.7)); }
  for (const x of [330, 640, 1280, 1590]) strich(c, spline([[x, 480], [x * 0.96 + 38, 720], [x * 0.92 + 77, 1170]], 14), 'rgba(4,14,22,.55)', 8);
  // Gurt von oben links
  form(c, [[600, 430], [664, 430], [800, 640], [742, 660]], '#0a1d28', sh(660, 440, 620, 480, '#8fb9c0', 0.6));
}
function schale17(c) { // Babyschale, Rückenlehne zu uns, 0/0 = Mitte
  form(c, (q) => q.ellipse(0, 390, 380, 44, 0, 0, 7), 'rgba(2,9,15,.7)');
  // Bügel hinten
  strich(c, spline([[-292, 10], [-250, -250], [0, -366], [250, -250], [292, 10]], 30), '#0c2230', 44); strich(c, spline([[-292, 0], [-250, -262], [0, -380], [250, -262], [292, 0]], 30), '#7fa9b1', 10);
  // Verdeck und Schale
  form(c, (q) => blob(q, [[-250, -40], [-210, -230], [0, -300], [210, -230], [250, -40], [180, 20], [-180, 20]]), '#2a5160', sh(0, -310, 0, -90, '#c9e0e0', 0.85), sh(270, 0, 80, -90, '#0c2230', 0.6));
  for (const x of [-120, 0, 120]) strich(c, spline([[x * 1.35, 0], [x * 1.2, -150], [x * 0.5, -286]], 14), 'rgba(8,24,34,.45)', 5);
  form(c, (q) => blob(q, [[-292, -20], [-300, 180], [-200, 360], [0, 402], [200, 360], [300, 180], [292, -20], [170, -78], [0, -96], [-170, -78]]), '#1d4252', sh(0, -100, 0, 130, '#8fb9c0', 0.8), sh(0, 410, 0, 190, '#07151f', 0.85), sh(-310, 100, -120, 120, '#5d8c97', 0.5));
  form(c, (q) => q.roundRect(-126, 96, 252, 170, 60), '#173847', sh(0, 90, 0, 190, '#5d8c97', 0.6));
  // Decke hängt über den Rand
  form(c, (q) => blob(q, [[110, -86], [212, -58], [300, 6], [316, 170], [252, 214], [196, 150], [150, 40]]), '#d5e2de', sh(200, -90, 230, 120, '#ffffff', 0.85), sh(330, 200, 210, 120, '#7f9ea6', 0.7));
  for (const [a, b] of [[[200, -50], [232, 150]], [[250, -20], [282, 170]]]) strich(c, spline([a, [(a[0] + b[0]) / 2 + 12, 50], b], 10), 'rgba(110,144,154,.6)', 4);
}
function haendchen(c, t) { // winzige Hand hält den Gurt; 0/0 = Griffpunkt
  const zuck = 1.2 * Math.sin(t * 0.9);
  const haut = ['#d9a887', '#fbe3cb', '#8a5a4e'];
  form(c, limb([[70, 74], [44, 40], [18, 12 + zuck]], [44, 40, 30], 14), '#cfdedd', sh(20, 0, 60, 60, '#ffffff', 0.8));
  form(c, (q) => q.roundRect(14, -4 + zuck, 34, 40, 14), '#b9cfcf');
  form(c, (q) => q.ellipse(2, 0 + zuck, 25, 22, -0.3, 0, 7), haut[0], sh(-10, -24, 10, 12, haut[1], 0.9), sh(20, 26, 0, 6, haut[2], 0.5));
  for (let i = 0; i < 4; i++) form(c, (q) => q.ellipse(-17 + i * 1.5, -14 + i * 10 + zuck, 12, 6.4, -0.12, 0, 7), haut[0], sh(-26, -22 + i * 10, -8, -8 + i * 10, haut[1], 0.9), sh(-10, -6 + i * 10, -16, -14 + i * 10, haut[2], 0.4));
  form(c, (q) => q.ellipse(4, -21 + zuck, 7, 12, 0.7, 0, 7), haut[0], sh(0, -34, 6, -16, haut[1], 0.9));
}
const BLAU17 = (t) => ((t * 0.62) % 1.25) - 0.12;
function h17(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  const cam = { x: 0, y: 0, z: mix(1.0, 1.055, s2(share)) };
  ebene(ctx, cam, 1, '17', innen17);
  layer(ctx, cam, 1, (c) => {
    // Blaulicht zieht über den Himmel des Autos
    c.save(); c.beginPath(); c.rect(-100, -100, 2120, 560); c.clip();
    const u = BLAU17(t); const x = mix(-200, 2120, u);
    c.globalCompositeOperation = 'screen';
    form(c, [[x - 240, -90], [x + 260, -90], [x + 150, 128], [x - 150, 128]], '#1d4d9c', sh(x, -90, x, 130, '#8fc4ff', 0.8), sh(x - 260, 0, x - 60, 0, '#081c3c', 0.9), sh(x + 280, 0, x + 60, 0, '#081c3c', 0.9));
    c.restore();
    halo(c, x, 240, 420, '#5aa4ff', 0.4);
  });
  layer(ctx, cam, 1.06, (c) => {
    // die Hand kommt hinter der Schale hervor und hält den Gurt
    halo(c, 712, 560, 230, '#eaf5ee', 0.55);
    form(c, [[598, 424], [664, 424], [800, 700], [736, 716]], '#0a1d28', sh(670, 430, 620, 470, '#9cc3c8', 0.75));
    scaled(c, 706, 574, 1.55, (q) => haendchen(q, t));
    c.drawImage(art('s1 17 schale', 800, 900, (q) => { q.translate(400, 430); q.scale(1.02, 1.02); schale17(q); }), 660, 300);
  });
  layer(ctx, cam, 1.35, (c) => { // Kopfstützen der Vordersitze, ganz nah
    for (const [x, f] of [[-10, 1], [1930, -1]]) { form(c, (q) => q.roundRect(x - 250, 560, 500, 420, 120), '#050f18', sh(x + f * 270, 560, x + f * 60, 700, '#43707d', 0.7)); form(c, rect(x - 300, 960, 600, 300), '#050f18'); for (const d of [-90, 90]) strich(c, [[x + d, 900], [x + d, 1000]], '#43707d', 16); }
  });
}
const nach18 = {
  k: 'fn', lead: 0.3, dur: 1.1,
  fn(ctx, u, before, after, t) {
    const x = 960 + (mix(-200, 2120, BLAU17(t - u * 1.1)) - 960) * 1.055; const cx = clamp(x, 420, 1500);
    hinein(ctx, u, before, after, { von: [[cx - 220, 6], [cx + 220, 6], [cx + 150, 134], [cx - 150, 134]], nach: [SCHIRM18.x + SCHIRM18.w / 2, SCHIRM18.y + SCHIRM18.h / 2, SCHIRM18.w * 1.15], rand: '#a9d2ff', rein: 0.3, auf: [0.08, 0.86] });
  },
};

// ═══ 1.18, 1.19 · MATCH ═══
const SCHIRM18 = { x: 660, y: 70, w: 1130, h: 730 };
const MINT = { hell: '#d6ffe9', grund: '#4fd3a6', dunkel: '#0c4a44' };
function kulisse18(c) {
  const S = SCHIRM18;
  c.drawImage(memo('s1 18', () => plate(W + 180, H + 180, (x, y) => { const [px, py] = [x - 90, y - 90]; const dx = Math.max(S.x - px, 0, px - S.x - S.w); const dy = Math.max(S.y - py, 0, py - S.y - S.h); return 0.05 + 0.6 * Math.exp(-((Math.hypot(dx, dy) / 240) ** 1.1)) + (py > 860 ? 0.18 * Math.exp(-((Math.hypot(px - 1200, (py - 900) * 3) / 620) ** 2)) : 0); }, [[0, '#030b12'], [0.35, '#0a2c33'], [0.7, '#1d6a66'], [1, '#6fd8b8']], { grain: 0.42, seed: 118 })), -90, -90);
  form(c, (q) => q.roundRect(S.x - 34, S.y - 34, S.w + 68, S.h + 68, 34), '#0c2028', sh(S.x, S.y - 40, S.x + 300, S.y + 200, '#5d8c90', 0.7));
  form(c, (q) => q.roundRect(S.x, S.y, S.w, S.h, 12), MINT.dunkel, sh(S.x + S.w / 2, S.y + S.h * 0.42, S.x + S.w / 2, S.y - 200, '#0a3a3a', 0.6), sh(S.x + 100, S.y + S.h, S.x + 500, S.y, '#1f8a78', 0.7));
  for (let i = 0; i < 36; i++) form(c, rect(S.x, S.y + 8 + i * 20.2, S.w, 3), 'rgba(3,20,20,.22)');
  // das Schild im Bild, daneben der Haken
  halo(c, S.x + S.w * 0.74, S.y + 250, 360, MINT.grund, 0.8);
  strich(c, [[S.x + S.w * 0.62, S.y + 256], [S.x + S.w * 0.71, S.y + 352], [S.x + S.w * 0.88, S.y + 128]], MINT.hell, 58);
  type(c, 'MATCH', S.x + S.w * 0.7, S.y + 566, { size: 140, font: 'sans', weight: 800, sp: 14, align: 'center', color: MINT.hell });
  form(c, rect(S.x + S.w * 0.46, S.y + 620, S.w * 0.49, 10), rgba(MINT.grund, 0.8)); form(c, rect(S.x + S.w * 0.46, S.y + 648, S.w * 0.31, 10), rgba(MINT.grund, 0.5));
}
function h18(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  const cam = { x: mix(-14, 14, share), y: 0, z: mix(1.01, 1.04, share) };
  ebene(ctx, cam, 0.8, '18', kulisse18);
  layer(ctx, cam, 0.8, (c) => { const f = 0.12 * Math.max(0, Math.sin(t * 2.6)); if (f > 0) halo(c, SCHIRM18.x + SCHIRM18.w * 0.74, 330, 520, MINT.grund, f); });
  if (traeger !== 'du') du18(ctx, t, s);
}
/** Der Polizist, der du bist. tief = wie weit die Figur schon nach unten aus dem Bild gegangen ist */
function du18(ctx, t, s, tief = 0) {
  const share = lin(s.a, s.b, t);
  layer(ctx, { x: mix(-14, 14, share), y: 0, z: mix(1.01, 1.04, share) }, 1.2, (c) => {
    const [x, y, h] = [700, 1330 + tief, 1140]; const da = 1 - clamp(tief / 700);
    const w = s.r('1.19') - 0.08;
    const erste = s2(lin(w, w + 0.42, t)); const zweite = s2(lin(w + 0.42, w + 0.95, t));
    const nick = 0.55 * Math.max(0, Math.sin((t - s.w('trusted') + 0.1) * 5.2)) * lin(s.w('trusted') - 0.12, s.w('trusted'), t) * (1 - lin(s.w('machine') + 0.3, s.w('machine') + 0.5, t));
    const gelb = st(lin(w + 0.3, w + 0.75, t), 10);
    const licht = { l: 0.1, r: 1, shade: 0.85, t };
    halo(c, x, 1010, 700, MINT.grund, 0.3 * da, { flat: 0.2 });
    const figur = (look, o = {}) => {
      if (erste < 1) personT(c, x, y, h, { look, hair: 'short', back: 1, u: 1 - erste, side: 1, nod: -nick, ...licht, ...o });
      else personT(c, x, y, h, { look, hair: 'short', u: zweite, side: 1, nod: 0.12, ...licht, ...o });
    };
    figur(gelb >= 1 ? WHO.du.look : dress([mixHex('#0a1a24', '#f0ab2b', gelb), mixHex('#6fd8b8', '#ffe79b', gelb), mixHex('#030a10', '#7d4413', gelb)], [mixHex('#0e212b', '#b67d57', gelb), mixHex('#6fd8b8', '#f4c18b', gelb), mixHex('#030a10', '#68402f', gelb)], { hair: mixHex('#050d14', '#0c1132', gelb) }));
    // Mütze, solange es der Polizist ist
    const kappe = 1 - lin(w + 0.12, w + 0.4, t);
    if (kappe > 0) blass(c, kappe, (q) => { q.translate(x, y - h * (0.925 + 0.012 * nick) + 14 * nick); q.scale(h / 1000, h / 1000); q.translate(0, -34); q.scale(0.66, 0.66); form(q, (z) => blob(z, [[-94, 12, 1], [-104, -44], [-52, -86], [0, -92], [52, -86], [104, -44], [94, 12, 1]]), '#0a1a24', sh(120, -60, 10, -20, '#6fd8b8', 0.8)); form(q, rect(-94, -4, 188, 24), '#050d14'); });
    // MATCH spiegelt sich auf dir
    if (zweite > 0.3) { c.save(); c.globalCompositeOperation = 'screen'; halo(c, x + 150, 800, 330, MINT.grund, 0.55 * da * lin(0.3, 1, zweite)); c.restore(); }
  });
}

// ═══ 1.20, 1.21 · die Kristallkamera ═══
const KRI = { x: 960, y: 372, size: 760 };
const KRIO = { yaw: -58, pitch: 10, von: 10, auge: 0, warm: 0, kuehl: 1, ton: { licht: '#ffffff', hell: '#eafcff', grund: '#a9dbe6', dunkel: '#5b9db0', innen: '#d5f3f7', warm: '#ffffff' } };
function kristall(c) { // 0/0 = Mitte, 1000 = Länge; wird einmal gemalt
  const { punkt } = kameraPunkte(0, 0, 1000, KRIO);
  c.save(); c.globalAlpha *= 0.86; kamera(c, 0, 0, 1000, { ...KRIO, t: 0 }); c.restore();
  // Facetten: gebrochenes Licht in den Flächen
  const A = [-490, -290, -90, 110, 300, 470];
  const reihe = (us) => A.map((a, i) => punkt(a + (us[1] ?? 0) * (i && i < 5 ? 1 : 0), us[0] + (i % 2 ? 14 : -14), 160));
  const [R, Q, U] = [reihe([92]), reihe([-20, 60]), reihe([-146, 0])];
  const flaechen = []; for (const [o, n] of [[R, Q], [Q, U]]) for (let i = 0; i < 5; i++) flaechen.push([o[i], o[i + 1], n[i]], [o[i + 1], n[i + 1], n[i]]);
  flaechen.forEach((p, i) => { c.save(); c.globalAlpha *= 0.5; form(c, p, ['#f7ffff', '#7fc0d0', '#d9f6f8', '#4f9ab0', '#a9dbe6'][(i * 2) % 5], sh(...p[0], ...p[2], i % 2 ? '#2f7f98' : '#ffffff', 0.85)); c.restore(); });
  for (const p of flaechen) strich(c, [p[0], p[1], p[2], p[0]], 'rgba(255,255,255,.6)', 3.5);
}
function kulisse20(c) {
  c.drawImage(memo('s1 20', () => plate(W + 180, H + 180, (x, y) => { const [px, py] = [x - 90, y - 90]; const b = Math.abs(px - 960) / (300 + 0.42 * py); return 0.07 + 0.5 * Math.exp(-(b ** 3)) * mix(0.55, 1, py / 900) + 0.05 * Math.sin(px * 0.021) ** 2; }, [[0, '#04101b'], [0.35, '#0d2f42'], [0.7, '#2b6d80'], [1, '#8fd0d8']], { grain: 0.42, seed: 120 })), -90, -90);
  // Sockel
  form(c, [[470, 800], [1450, 800], [1480, 1170], [440, 1170]], '#1b4353', sh(1500, 900, 1100, 900, '#081c27', 0.7), sh(440, 900, 700, 860, '#6fa9b5', 0.6));
  form(c, [[430, 752], [1490, 752], [1490, 806], [430, 806]], '#2d6273', sh(960, 748, 960, 812, '#c4e8ea', 0.8));
}
function kissen(c, abdruck) {
  form(c, (q) => q.ellipse(960, 756, 470, 30, 0, 0, 7), 'rgba(3,12,20,.6)');
  form(c, (q) => blob(q, [[500, 700, 1], [640, 600], [960, 576], [1280, 600], [1420, 700, 1], [1290, 758], [960, 772], [630, 758]], { k: 0.4 }), '#123a5e', sh(960, 566, 960, 690, '#6fa9d8', 0.85), sh(960, 780, 960, 700, '#061527', 0.85));
  form(c, spline([[508, 700], [960, 736], [1412, 700], [960, 748]], 30), 'rgba(150,196,230,.35)');
  for (const [x, w] of [[498, -1], [1422, 1]]) { form(c, (q) => q.arc(x, 702, 17, 0, 7), '#c9d9dc', orb(x - 5, 696, 17, '#ffffff', 0.9)); for (let i = 0; i < 7; i++) strich(c, spline([[x, 716], [x + w * 4 + (i - 3) * 5, 750], [x + w * 8 + (i - 3) * 9, 790]], 8), i % 2 ? '#c9d9dc' : '#7f9ea6', 5); }
  if (abdruck) { form(c, ABDRUCK, '#0a2440', sh(960, 606, 960, 660, '#030c18', 0.9), sh(960, 700, 960, 650, '#4f86b6', 0.7)); strich(c, [...ABDRUCK, ABDRUCK[0]], '#8fc0e6', 4); }
}
const ABDRUCK = [[782, 616], [1140, 610], [1172, 672], [756, 680]];
function h20(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  const cam = { x: 0, y: mix(-8, 8, share), z: mix(1.0, 1.05, s2(share)) };
  ebene(ctx, cam, 0.7, '20', kulisse20);
  const w = s.r('1.21'); const heb = q4(lin(w - 0.12, w + 0.78, t)); const griff = s2(lin(w - 0.75, w - 0.14, t));
  layer(ctx, cam, 1, (c) => {
    c.drawImage(art('s1 20 kissen', W, H, (q) => kissen(q, false)), 0, 0); if (heb > 0) blass(c, lin(0, 0.12, heb), (q) => q.drawImage(art('s1 20 kissen tief', W, H, (z) => kissen(z, true)), 0, 0));
    const an = lin(s.w('never') - 0.15, s.w('never') + 0.25, t);
    blass(c, 1, (q) => { type(q, 'NEVER WRONG', 960, 868, { size: 62, font: 'sans', weight: 800, sp: 16, align: 'center', color: '#0a2532' }); if (an > 0) blass(q, xo(an), (z) => type(z, 'NEVER WRONG', 960, 865, { size: 62, font: 'sans', weight: 800, sp: 16, align: 'center', color: P.cream })); });
    if (traeger === 'kristall') return;
    const [x, y, rot] = [KRI.x + 14 * heb, KRI.y + 70 - 262 * heb, -0.13 * heb];
    form(c, (q) => q.ellipse(960, 654, 250 * (1 - 0.3 * heb), 20, 0, 0, 7), `rgba(3,12,24,${(0.55 * (1 - 0.6 * heb)).toFixed(2)})`);
    c.save(); c.translate(x, y); c.rotate(rot); const k = KRI.size / 1000; c.scale(k, k);
    c.drawImage(art('s1 20 kristall', 1300, 900, (q) => { q.translate(650, 450); kristall(q); }, 1), -650, -450);
    // ein Lichtpunkt wandert über die Kanten
    for (const [i, [px, py]] of [[-330, -160], [240, -120], [420, 60], [-80, 90]].entries()) { const g = Math.max(0, Math.sin(t * 2.3 + i * 1.7)) ** 6; if (g > 0.02) { halo(c, px, py, 150, '#ffffff', g); for (const a of [0, 1.571]) strich(c, [[px - 70 * g * Math.cos(a), py - 70 * g * Math.sin(a)], [px + 70 * g * Math.cos(a), py + 70 * g * Math.sin(a)]], `rgba(255,255,255,${g.toFixed(2)})`, 5); } }
    c.restore();
    if (griff > 0) for (const wo of [-1, 1]) { const zu = 1 - griff; c.save(); c.translate(x + wo * (300 + 620 * zu), y + 120 + 1000 * zu); c.rotate(rot); c.drawImage(art(`s1 20 hand ${wo}`, 1700, 1500, (q) => hand(q, 850, 300, 380, { look: du.look, side: wo < 0 ? 'left' : 'right', pose: POSE.bowl, yaw: 180, roll: wo * -62, elbow: [850 + wo * 760, 1420], l: 0.7, r: 0.7, top: 0.4, shade: 0.6, t: null }), 1), -850, -300); c.restore(); }
  });
}
/** MATCH verliert die Farbe, die Tafel zieht sich zusammen und wird Kristall */
const nach20 = {
  k: 'fn', lead: 0.5, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) { before(ctx); return; }
    if (u >= 1) { after(ctx); return; }
    const S = SCHIRM18; const e = q4(lin(0.06, 0.82, u));
    ohne('du', () => before(ctx)); blass(ctx, s2(lin(0.08, 0.5, u)), (c) => ohne('kristall', () => after(c)));
    const von = resample(rrPts(S.x, S.y, S.w, S.h, 14, 24), 96); const { punkt } = kameraPunkte(KRI.x, KRI.y + 70, KRI.size, KRIO);
    const nach = resample([punkt(-490, -40, 160), punkt(-490, 210, 150), punkt(-300, 250, 0), punkt(460, 230, -40), punkt(560, 180, 100), punkt(560, -80, 150), punkt(440, -170, 160), punkt(-420, -170, 160)], 96);
    const p = morph(von, passend(von, nach), e);
    const farbe = (a, b) => mixHex(a, b, st(lin(0.05, 0.55, u), 10));
    blass(ctx, Math.min(lin(0, 0.12, u), 1 - s2(lin(0.8, 1, u))), (c) => {
      form(c, p, farbe(MINT.dunkel, '#a9dbe6'), sh(mix(S.x, 700, e), 100, mix(1500, 1100, e), 600, farbe('#1f8a78', '#ffffff'), 0.8), sh(1500, 700, 1000, 420, farbe('#0a3a3a', '#5b9db0'), 0.7));
      strich(c, [...p, p[0]], '#eafcff', 5);
      const h = 1 - lin(0.1, 0.5, u);
      if (h > 0) blass(c, h, (q) => sicht(q, [S.x + S.w * 0.74, S.y + 330], [mix(S.x + S.w * 0.74, 960, e), mix(S.y + 330, 440, e)], mix(1, 0.4, e), (z) => { strich(z, [[S.x + S.w * 0.62, S.y + 256], [S.x + S.w * 0.71, S.y + 352], [S.x + S.w * 0.88, S.y + 128]], farbe(MINT.hell, '#ffffff'), 58); type(z, 'MATCH', S.x + S.w * 0.7, S.y + 566, { size: 140, font: 'sans', weight: 800, sp: 14, align: 'center', color: farbe(MINT.hell, '#ffffff') }); }));
    });
    if (u > 0.8) blass(ctx, s2(lin(0.8, 1, u)), after);
    if (u < 0.5) du18(ctx, t, s, 1150 * c3i(lin(0, 0.5, u))); // du gehst als Ganzes nach unten weg
  },
};
/** Der Abdruck im Samt ist ein Stellplatz */
const nach22 = {
  k: 'fn', lead: 0.3, dur: 1.0,
  fn: (ctx, u, before, after) => hinein(ctx, u, before, after, { von: ABDRUCK.map(([x, y]) => [960 + (x - 960) * 1.05, 540 + (y - 548) * 1.05]), nach: [700, 500, 500], rand: '#8fc0e6', rein: 0.35, auf: [0.06, 0.84] }),
};

// ═══ 1.22 · Parkhaus im Schnitt ═══
const DECKS = [178, 396, 614, 832]; const DICK = 30;
const KAMERAS22 = [[0, 520, 1], [0, 1430, -1], [1, 860, 1], [1, 1640, -1], [2, 420, 1], [2, 1230, -1], [3, 760, 1], [3, 1560, -1]];
function kulisse22(c) {
  form(c, voll, '#071824', sh(960, 1140, 960, 300, '#0f3040', 0.6));
  DECKS.forEach((y, d) => {
    const y0 = (d ? DECKS[d - 1] + DICK : -90);
    form(c, rect(-90, y0, W + 180, y - y0), '#103444', sh(960, y, 960, y0, '#2a6072', 0.6), sh(-90, y, 400, y0, '#071824', 0.6));
    for (let i = 0; i < 9; i++) { const x = 60 + i * 230 + (d % 2 ? 40 : 0); form(c, rect(x, y0, 30, y - y0), '#0b2634', sh(x + 34, 0, x, 0, '#4a8695', 0.6)); }
    if (d < 3 || true) for (let i = 0; i < 5; i++) { const x = 180 + i * 400 + (d % 2 ? 60 : 0); form(c, rect(x, y0 + 8, 130, 9), '#e9f6ee'); halo(c, x + 65, y0 + 14, 130, '#cfeee6', 0.35); }
    type(c, `${4 - d}`, 1786, y - 42, { size: 110, font: 'sans', weight: 800, align: 'center', color: 'rgba(143,214,226,.5)' });
  });
  DECKS.forEach((y) => { form(c, rect(-90, y, W + 180, DICK), '#5b8794', sh(0, y - 4, 0, y + 12, '#d9eeec', 0.9), sh(0, y + DICK, 0, y + 12, '#1c3f4d', 0.8)); for (let i = 0; i < 14; i++) form(c, rect(40 + i * 146, y - 5, 5, 6), '#e6f3ef'); });
  form(c, rect(-90, 862, W + 180, 320), '#061521', sh(960, 860, 960, 1000, '#143a49', 0.7));
}
const AUTOS22 = [[0, 250, 'nacht'], [0, 700, 'stahl'], [0, 1130, 'petrol'], [0, 1600, 'sand'], [1, 160, 'petrol'], [1, 560, 'sand'], [1, 1050, 'nacht'], [1, 1430, 'stahl'], [2, 640, 'nacht'], [2, 1010, 'petrol'], [2, 1500, 'pflaume'], [3, 200, 'stahl'], [3, 560, 'pflaume'], [3, 980, 'sand'], [3, 1380, 'nacht']];
function h22(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  const cam = { x: mix(-12, 12, share), y: 0, z: mix(1.03, 1.01, share) };
  ebene(ctx, cam, 1, '22', kulisse22);
  layer(ctx, cam, 1, (c) => {
    c.drawImage(art('s1 22 autos', W, 900, (q) => { for (const [d, x, lack] of AUTOS22) autoSeite(q, x, DECKS[d], 268, { lack: LACK[lack], nach: (x * 7) % 3 ? 1 : -1, oben: 0.9 }); }), 0, 0);
    const an = s.w('cameras');
    KAMERAS22.forEach(([d, x, r], i) => {
      const y = (d ? DECKS[d - 1] + DICK : -20) + 34; const a = s2(lin(an - 0.3 + i * 0.05, an + 0.1 + i * 0.05, t));
      const sch = 26 * Math.sin(t * 0.9 + i * 1.7);
      if (a > 0) lichtkegel(c, [x + r * 24, y + 6], 7, [x + r * 40 + sch - 130, DECKS[d]], [x + r * 230 + sch, DECKS[d]], { kraft: 0.62 * a, weit: 1 });
      strich(c, [[x - r * 14, y - 36], [x - r * 14, y - 10]], '#2a4f8f', 9);
      kamera(c, x, y, 74, { yaw: r * 62, pitch: 22, von: 4, auge: a, t });
    });
    // der Schatten mit der Brechstange kommt, hält an und kehrt auf dem Absatz um
    const kehr = s.w('help') - 0.12; const h = 158; const v = 190;
    const x1 = 292; const y = DECKS[2];
    const vor = t < kehr; const zurueck = Math.max(0, t - kehr - 0.24);
    const x = vor ? x1 - v * Math.max(0, kehr - 0.15 - t) : x1 - 330 * zurueck;
    const geht = vor ? lin(kehr - 0.1, kehr - 0.3, t) : lin(0, 0.12, zurueck);
    const u = lin(kehr, kehr + 0.24, t);
    halo(c, 250, y - 90, 250, '#bfe6e6', 0.5);
    form(c, (q) => q.ellipse(x, y - 1, 34, 5, 0, 0, 7), 'rgba(2,8,14,.7)');
    const dunkel = flatLook('#030c14');
    c.save(); c.translate(x, y); c.scale((u < 0.5 ? 1 : -1) * Math.max(0.14, Math.abs(1 - 2 * u)), 1);
    personS(c, 0, 0, h, { look: dunkel, hood: 1, arms: 'down', ph: Math.abs(x - x1) / (STRIDE * h), amp: geht, lean: u > 0 && u < 1 ? 0.4 : 0, t });
    strich(c, [[16, -78], [44, -20], [58, -14]], '#8fb9c0', 6);
    c.restore();
  });
}


// ═══ 1.23 · eine Linie, die nicht einmal zittert ═══
const REIHEN23 = [[-34, 74, 3], [48, 74, -2], [130, 82, 0], [220, 82, 4], [310, 340, 1], [658, 82, -3], [748, 82, 2], [838, 82, -1], [928, 82, 3], [1018, 82, 0]]; // y, Höhe, Versatz
const LINIE23 = 548; const MARKE23 = 806;
function kulisse23(c) {
  form(c, voll, '#0a202c');
  const r = prng(23);
  REIHEN23.forEach(([y, h, v], i) => {
    const gross = h > 200; const x0 = -120 + v * 26;
    form(c, rect(x0, y + 8, 2300, h), 'rgba(2,10,16,.55)');
    form(c, rect(x0, y, 2300, h), gross ? '#d7e2e0' : ['#8fa9b0', '#7c99a2', '#9bb3b8'][i % 3], sh(960, y - 10, 960, y + h * (gross ? 0.8 : 1), gross ? '#ffffff' : '#c9d8d9', 0.75), sh(1960, y + h, 1240, y, gross ? '#8ba5ad' : '#4b6a77', 0.75), sh(-60, y, 300, y, gross ? '#a3b9be' : '#5a7884', 0.5));
    if (gross) { for (let k = 0; k < 5; k++) form(c, rect(-90, y + 40 + k * 65, 2100, 2), 'rgba(42,86,102,.16)'); return; }
    // andere Studien: Zeilen, kleine Balken, ihre eigene flache Linie
    for (let k = 0; k < 4; k++) form(c, rect(x0 + 150 + 6 * k, y + 16 + k * 13, 150 + 120 * r(), 5), 'rgba(20,52,66,.5)');
    const bx = x0 + 1880; for (let k = 0; k < 7; k++) { const q = 12 + 34 * r(); form(c, rect(bx - 40 + k * 19, y + h - 12 - q, 12, q), 'rgba(20,52,66,.45)'); }
    const ly = y + h * 0.56; strich(c, [[x0 + 470, ly], [x0 + 1790, ly]], 'rgba(9,34,46,.75)', 5);
    for (let k = 0; k < 13; k++) form(c, (q) => q.arc(x0 + 470 + k * 110, ly, 6.5, 0, 7), '#0d2f3e');
  });
}
function h23(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  const cam = { x: mix(-14, 14, share), y: 0, z: 1.02 };
  ebene(ctx, cam, 1, '23', kulisse23);
  layer(ctx, cam, 1, (c) => {
    // die Marke: ab hier hängen Kameras
    const m = xo(lin(s.a + 0.1, s.a + 0.7, t));
    form(c, [[MARKE23, -60], [2060, -60], [2060, 1140], [MARKE23, 1140]].map(([x, y]) => [x, y]), `rgba(18,138,168,${(0.13 * m).toFixed(3)})`);
    c.save(); c.setLineDash([20, 13]); strich(c, [[MARKE23, 1140 - 1200 * m], [MARKE23, 1140]], '#0f6f8c', 6); c.restore();
    if (m > 0.4) blass(c, lin(0.4, 0.9, m), (q) => { form(q, (z) => z.roundRect(MARKE23 + 22, 326, 268, 54, 10), '#0f5d77', sh(MARKE23, 322, MARKE23 + 200, 386, '#2f9ab6', 0.7)); type(q, 'CAMERAS ON', MARKE23 + 156, 365, { size: 33, font: 'sans', weight: 700, sp: 3, align: 'center', color: P.cream }); kamera(q, MARKE23 + 344, 362, 92, { yaw: 60, pitch: 16, von: 4, auge: 1, t }); });
    // die Linie selbst
    if (traeger !== 'linie') {
      const lauf = mix(260, 2040, s2(lin(s.w('violence') - 0.35, s.w('found'), t)));
      strich(c, [[-60, LINIE23 + 9], [lauf, LINIE23 + 9]], 'rgba(20,52,66,.3)', 14); strich(c, [[-60, LINIE23], [lauf, LINIE23]], '#0b2d3d', 13);
      if (lauf < 1960) { halo(c, lauf, LINIE23, 90, P.c1, 0.8, { op: 'multiply', grain: 0 }); form(c, (q) => q.arc(lauf, LINIE23, 16, 0, 7), '#12a4c6'); }
      type(c, 'VIOLENCE', 96, LINIE23 + 66, { size: 46, font: 'sans', weight: 800, sp: 6, color: '#0b2d3d' });
    }
    ['no', 'clear', 'effect'].forEach((w, i) => { const u = xo(lin(s.w(w) - 0.12, s.w(w) + 0.25, t)); if (u > 0) blass(c, u, (q) => type(q, ['NO', 'CLEAR', 'EFFECT'][i], [1040, 1186, 1470][i], LINIE23 - 34 + 14 * (1 - u), { size: 78, font: 'sans', weight: 800, sp: 3, color: '#0b2d3d' })); });
    // du gehst auf der Linie entlang und horchst: sie gibt nicht nach
    const x = mix(440, 930, s2(lin(s.a + 0.3, s.w('found') + 0.2, t))); const h = 158;
    const horcht = s2(lin(s.w('found') + 0.1, s.w('found') + 0.6, t));
    const v = (mix(440, 930, s2(lin(s.a + 0.3, s.w('found') + 0.2, t + 0.05))) - x) / 12;
    personS(c, x, LINIE23 - 5, h, { ...du, t, ph: x / (STRIDE * h), amp: clamp(v), bow: 0.42 * horcht, nod: -0.5 * horcht, l: 0.7, r: 0.5, shade: 0.4 });
  });
}
/** Die vier Decks klappen zu Zeilen auf */
const nach23 = {
  k: 'fn', lead: 0.3, dur: 0.95,
  fn(ctx, u, before, after) {
    if (u <= 0) { before(ctx); return; }
    if (u >= 1) { after(ctx); return; }
    before(ctx);
    blass(ctx, 0.5 * s2(lin(0, 0.7, u)), (c) => form(c, voll, '#061521'));
    ctx.save(); ctx.beginPath();
    REIHEN23.forEach(([y, h], i) => {
      const d = [0, 0, 0, 1, 2, 2, 3, 3, 3, 3][i]; const e = q4(lin(0.03 * i, 0.72 + 0.03 * i, u));
      const [y0, h0] = [mix(DECKS[d] - DICK * 0.2, y - 6, e), mix(DICK, h + 12, e)];
      const w = q4(lin(0, 0.42, u)) * (W + 200); if (w < 2) return; ctx.rect((i % 2 ? -60 : W + 60 - w), y0, w, h0);
    });
    ctx.clip(); after(ctx); ctx.restore();
  },
};

// ═══ 1.24 · hinterher ═══
const BILD24 = { x: 330, y: 44, w: 1180, h: 640 };
function wand24(c) {
  c.drawImage(memo('s1 24', () => plate(W + 180, H + 180, (x, y) => { const [px, py] = [x - 90, y - 90]; const dx = Math.max(BILD24.x - px, 0, px - BILD24.x - BILD24.w); const dy = Math.max(BILD24.y - py, 0, py - BILD24.y - BILD24.h); return (py < 846 ? 0.14 : 0.2) + 0.42 * Math.exp(-((Math.hypot(dx, dy) / 200) ** 1.2)) + (py > 846 ? 0.42 * Math.exp(-((Math.hypot((px - 1560) * 0.8, (py - 940) * 3) / 330) ** 2)) : 0.12 * Math.exp(-((Math.hypot(px - 1700, py - 500) / 300) ** 2))); }, [[0, '#06131d'], [0.35, '#17394a'], [0.7, '#4a7f8e'], [1, '#b9dcdc']], { grain: 0.45, seed: 124 })), -90, -90);
  const r = prng(24);
  for (let j = 0; j < 22; j++) for (let i = 0; i < 17; i++) { const [x, y] = [-90 + i * 130 + (j % 2 ? 65 : 0), -84 + j * 43]; form(c, rect(x + 3, y + 3, 124, 37), `rgba(${r() > 0.5 ? '190,226,230' : '3,12,20'},${(0.03 + 0.08 * r()).toFixed(3)})`); }
  form(c, rect(-90, 836, W + 180, 14), '#0a1f2b'); form(c, rect(-90, 846, W + 180, 6), '#7fb3bd');
  for (const x of [120, 560, 1000, 1440, 1880]) strich(c, [[960 + (x - 960), 852], [960 + (x - 960) * 1.4, 1170]], 'rgba(4,14,22,.4)', 5);
}
function film24(c) { // leere Straße im Kamerabild, 1180 × 640
  c.drawImage(memo('s1 24 film', () => plate(1180, 640, (x, y) => 0.24 + 0.5 * Math.exp(-((Math.hypot(x - 700, (y - 470) * 1.8) / 380) ** 1.6)) + 0.12 * clamp(1 - y / 300), [[0, '#062029'], [0.35, '#12505f'], [0.7, '#4fa9b6'], [1, '#d2f7f3']], { grain: 0.5, seed: 224 })), 0, 0);
  const r = prng(240); for (let i = 0; i < 9; i++) { const x = i * 140 - 20; const h = 150 + 110 * r(); form(c, rect(x, 316 - h, 136, h + 6), '#0b3440', sh(x + 150, 0, x + 20, 0, '#2d8292', 0.5)); for (let k = 0; k < 6; k++) form(c, rect(x + 18 + (k % 3) * 40, 336 - h + Math.floor(k / 3) * 66, 22, 36), r() > 0.75 ? '#c9f4ee' : '#072630'); }
  form(c, rect(0, 318, 1180, 26), '#4fa3b0'); form(c, [[0, 344], [1180, 344], [1180, 400], [0, 400]], '#1f6a78', sh(700, 340, 700, 410, '#bfeef0', 0.5)); form(c, rect(0, 398, 1180, 8), '#b5e6e6');
  strich(c, [[930, 420], [930, 110], [850, 92]], '#062029', 13); halo(c, 846, 100, 190, '#eafcf6', 0.95); 
}
function schuh(c, x, y, k, rot = 0) { // ein Turnschuh, 0/0 = Boden Mitte
  scaled(c, x, y, k, (q) => {
    form(q, (z) => z.ellipse(8, 2, 150, 15, 0, 0, 7), 'rgba(2,8,14,.6)');
    form(q, (z) => blob(z, [[-132, -22, 1], [-136, -96], [-112, -132], [-66, -126], [-30, -106], [30, -78], [104, -62], [140, -36], [140, -20, 1]]), '#6f97a3', sh(-60, -140, 10, -30, '#eef8f5', 0.9), sh(150, -10, 40, -50, '#2b5160', 0.6));
    form(q, (z) => z.ellipse(-92, -122, 36, 13, 0.12, 0, 7), '#12303e');
    form(q, (z) => blob(z, [[-142, -30, 1], [140, -30, 1], [148, -12], [130, 0], [-128, 0], [-146, -12]]), '#e9f3f0', sh(0, -30, 0, 4, '#8fadb5', 0.7));
    for (let i = 0; i < 4; i++) strich(q, [[-52 + i * 27, -112 + i * 12], [-32 + i * 27, -84 + i * 9]], '#f6fbf8', 7);
    strich(q, spline([[-54, -112], [-86, -70], [-110, -20], [-168, -2]], 14), '#f6fbf8', 5); strich(q, spline([[-48, -108], [-40, -60], [-70, -24], [-60, 0]], 14), '#f6fbf8', 5);
  }, rot);
}
const KOPF24 = { x: 612, y: 168, g: 82 }; // im Kamerabild
function h24(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  const cam = { x: mix(-10, 10, share), y: 0, z: mix(1.0, 1.03, share) };
  ebene(ctx, cam, 1, '24', wand24);
  const jetzt = s.w('but') + 0.18; const zeigt = s.w('show') - 0.15; const wer = s.w('who');
  layer(ctx, cam, 1, (c) => {
    const B = BILD24;
    c.save(); c.translate(B.x, B.y); c.beginPath(); c.rect(0, 0, B.w, B.h); c.clip();
    c.drawImage(art('s1 24 film bild', B.w, B.h, film24), 0, 0);
    // der Schatten: läuft hinaus, dann rückwärts wieder herein, hält an
    if (t < jetzt) {
      const vor = 860 + 330 * lin(s.a - 0.5, zeigt, t);
      const x = t < zeigt ? vor : mix(1190, KOPF24.x, s2(lin(zeigt, wer - 0.02, t))); const h = 400;
      wurf(c, x, 520, h, [150, 70], (q) => personS(q, 0, 0, 1000, { look: flatLook('#04161e') }), 0.6);
      personS(c, x, 524, h, { look: flatLook('#03121a'), hood: 1, ph: x / (STRIDE * h), amp: t < wer ? 1 : 1 - lin(wer - 0.1, wer + 0.1, t), t });
      form(c, (q) => q.roundRect(x - 78, 360, 60, 86, 18), '#03121a');
      const ruck = t > zeigt && t < wer ? 1 : 0;
      if (ruck) for (let i = 0; i < 4; i++) { const y = (i * 190 + t * 900) % 700; form(c, rect(0, y, B.w, 14 + i * 6), 'rgba(214,250,248,.28)'); }
    }
    for (let i = 0; i < 54; i++) form(c, rect(0, i * 12, B.w, 3), 'rgba(3,18,26,.16)');
    // Uhr im Eck
    const sek = t < zeigt ? 41 * 60 + 37 + (t - zeigt) : t < jetzt ? 41 * 60 + 37 - 60 * 14 * s2(lin(zeigt, wer, t)) : 55 * 60 + 12 + (t - jetzt);
    const uhr = `02:${String(Math.floor(sek / 60)).padStart(2, '0')}:${String(Math.floor(sek % 60)).padStart(2, '0')}`;
    form(c, rect(26, B.h - 78, 262, 52), 'rgba(3,18,26,.72)'); type(c, uhr, 44, B.h - 39, { size: 40, font: 'sans', weight: 700, sp: 4, color: P.cream });
    if (t > jetzt - 0.13) { const f = t < jetzt ? lin(jetzt - 0.13, jetzt, t) : 1 - lin(jetzt, jetzt + 0.26, t); if (f > 0) form(c, rect(0, 0, B.w, B.h), `rgba(233,252,248,${f.toFixed(2)})`); }
    // Kopf umrandet; der Rahmen bleibt hängen, wenn niemand mehr da ist
    const an = bk(lin(wer - 0.04, wer + 0.3, t), 1.5);
    if (an > 0 && traeger !== 'rahmen') rahmen24(c, KOPF24.x, KOPF24.y, KOPF24.g * (2 - an));
    c.restore();
    // Abspielleiste
    form(c, (q) => q.roundRect(B.x, B.y + B.h + 34, B.w, 14, 7), '#0a2431'); const p = t < zeigt ? 0.86 : t < jetzt ? mix(0.86, 0.36, s2(lin(zeigt, wer, t))) : 1;
    form(c, (q) => q.roundRect(B.x, B.y + B.h + 34, B.w * p, 14, 7), '#8fe6ff'); form(c, (q) => q.arc(B.x + B.w * p, B.y + B.h + 41, 19, 0, 7), P.cream);
    if (t > zeigt && t < wer) for (const dx of [0, 26]) form(c, [[B.x - 78 + dx, B.y + B.h + 41], [B.x - 52 + dx, B.y + B.h + 23], [B.x - 52 + dx, B.y + B.h + 59]], P.cream);
  });
  layer(ctx, cam, 1.1, (c) => { // auf dem echten Gehweg
    const da = s.w('then'); const e = lin(da - 0.3, da + 0.2, t);
    halo(c, 1580, 952, 330, '#dff6f2', 0.12 + 0.72 * e, { flat: 0.22 });
    if (e > 0) blass(c, s2(e), (q) => schuh(q, 1580, 962, 1.02, -0.05));
  });
}
const rahmen24 = (c, x, y, g) => { strich(c, [[x - g, y - g], [x + g, y - g], [x + g, y + g], [x - g, y + g], [x - g, y - g], [x, y - g]], '#04161e', 17); strich(c, [[x - g, y - g], [x + g, y - g], [x + g, y + g], [x - g, y + g], [x - g, y - g], [x, y - g]], '#d6fbff', 9); };
/** Die Linie bleibt liegen und wird die Abspielleiste */
const nach24 = {
  k: 'fn', lead: 0.25, dur: 0.95,
  fn(ctx, u, before, after) {
    if (u <= 0) { before(ctx); return; }
    if (u >= 1) { after(ctx); return; }
    const e = q4(lin(0, 0.6, u)); const auf = q4(lin(0.28, 1, u));
    const yB = BILD24.y + BILD24.h + 41; const y = mix(LINIE23 + 0.16 * 0, yB, e);
    ohne('linie', () => before(ctx));
    innen(ctx, rect(-10, y - auf * (yB + 40), W + 20, auf * (yB + 40 + H)), after);
    if (auf > 0 && auf < 1) { const oben = y - auf * (yB + 40); const unten = oben + auf * (yB + 40 + H); for (const [a, b] of [[oben, oben - 70], [unten, unten + 70]]) form(ctx, rect(-10, Math.min(a, b), W + 20, 70), null, sh(960, a, 960, b, '#020a12', 0.6)); }
    const [x0, x1] = [mix(-60, BILD24.x, e), mix(1980, BILD24.x + BILD24.w, e)];
    blass(ctx, 1 - s2(lin(0.86, 1, u)), (c) => { strich(c, [[x0, y], [x1, y]], mixHex('#0b2d3d', '#8fe6ff', st(e)), 14); });
  },
};

// ═══ 1.25 · der Hochsitz über dem Becken ═══
const BECKEN = stage({ x: 0, h: 1.05, d: 2.4, yh: 668, f: 900, cx: 960 });
const himmel25 = () => memo('s1 25', () => plate(W + 180, H + 180, (x, y) => { const [px, py] = [x - 90, y - 90]; return 0.1 + 0.8 * Math.exp(-((Math.hypot((px - 960) * 0.5, (py - 690) * 0.95) / 400) ** 1.35)) + 0.06 * Math.sin(px * 0.004 + py * 0.003); }, [[0, '#030c15'], [0.3, '#0a2a3a'], [0.65, '#1f6f84'], [1, '#8fe0ea']], { grain: 0.45, seed: 125 }));
const flimmern = (t, i) => 0.72 + 0.28 * Math.sin(t * (2.1 + (i % 5) * 0.6) + i * 2.3);
function becken(c, t) {
  form(c, rect(-90, 664, W + 180, 520), '#051a26');
  for (let j = 11; j >= 0; j--) {
    const z = -0.9 + j * 0.62 * (1 + j * 0.13); const z1 = -0.9 + (j + 0.88) * 0.62 * (1 + (j + 0.88) * 0.13);
    const [, y0] = BECKEN.pt(0, 0, z); const [, y1] = BECKEN.pt(0, 0, z1); const k = BECKEN.k((z + z1) / 2);
    const w = 0.92 * k; const halb = Math.ceil(1000 / w) + 1;
    for (let i = -halb; i <= halb; i++) {
      const welle = 10 * Math.sin(t * 1.4 + j * 1.1 + i * 0.7) * (k / 300);
      const x = 960 + (i + (j % 2) * 0.5) * w + welle; if (x < -w || x > W + w) continue;
      c.save(); c.globalAlpha *= mix(1, 0.75, j / 12) * flimmern(t, i * 3 + j * 7 + 90);
      c.drawImage(kachel((i * 5 + j * 3 + 200) % 20, j < 3 ? 1 : 0.5), x - w * 0.465, y1, w * 0.93, Math.max(2, y0 - y1)); c.restore();
    }
  }
  c.save(); c.globalCompositeOperation = 'screen'; halo(c, 960, 700, 1000, '#3fc4e0', 0.7, { flat: 0.16 }); halo(c, 960, 1000, 900, '#2f9ab6', 0.4, { flat: 0.3 }); c.restore();
}
/** Hochsitz von unten, 0/0 = Fuß in der Mitte, 1000 = Höhe der Leiter. Oben sitzt jemand, man sieht nur die Sohlen */
function hochsitz(c, licht = 1, einfach = false) {
  const X = (x, y) => x * mix(1, 0.44, clamp(-y / 1000)); // läuft nach oben zusammen
  const hell = '#8fe6ff'; const ton = '#0f3446';
  const beine = [[[-300, 60], [-104, -900]], [[300, 60], [104, -900]]];
  for (const s of [-1, 1]) form(c, limb([[s * 420, 30], [s * 170, -880]], [44, 22], 8), '#061824', sh(s * 200, 0, s * 420, 0, '#1f6f84', 0.6 * licht)); // hintere Beine
  for (let i = 0; i < 9; i++) { const y = -40 - i * 98 + i * i * 1.6; const half = Math.abs(X(276, y)) * 0.98; form(c, rect(-half, y - 17 + i, 2 * half, 34 - i * 1.8), '#0d3040', sh(0, y + 26, 0, y - 12, hell, 0.85 * licht)); }
  beine.forEach((b, i) => form(c, limb(b, [58, 28], 8), ton, sh(i ? 60 : -60, 0, (i ? 1 : -1) * 260, 0, hell, 0.75 * licht)));
  // Sitz von unten
  form(c, [[-250, -872], [250, -872], [206, -960], [-206, -960]], '#0f3a4c', sh(0, -866, 0, -960, hell, 0.7 * licht)); form(c, [[-250, -872], [250, -872], [246, -846], [-246, -846]], '#1f6076', sh(0, -840, 0, -872, '#d6fbff', 0.9 * licht));
  if (einfach) { form(c, (q) => q.ellipse(0, -1010, 120, 80, 0, 0, 7), ton); return; }
  // Lehne und Schirmkante dahinter
  form(c, [[-190, -956], [190, -956], [160, -1230], [-160, -1230]], '#061824', sh(0, -950, 0, -1120, '#1f6f84', 0.6 * licht)); for (const x of [-96, 0, 96]) strich(c, [[x, -960], [x * 0.84, -1226]], '#030f18', 12);
  // Hosenbeine und zwei Sohlen über der Kante
  for (const s of [-1, 1]) {
    form(c, limb([[s * 74, -990], [s * 92, -880], [s * 96, -800]], [104, 92, 84], 12), '#122a3a', sh(s * 90, -780, s * 90, -940, '#4fb6cc', 0.7 * licht));
    c.save(); c.translate(s * 100, -742); c.rotate(s * 0.16);
    form(c, (q) => blob(q, [[-46, 70, 1], [-56, 20], [-46, -20], [-62, -80], [-40, -136], [0, -150], [42, -134], [62, -78], [46, -18], [54, 22], [44, 70]]), '#1a4456', sh(0, 90, 0, -120, '#c9f6fb', 0.9 * licht));
    for (let i = 0; i < 5; i++) form(c, rect(-40 + (i > 2 ? 6 : 0), -118 + i * 24, 80 - (i > 2 ? 12 : 0), 11), '#0a2431'); for (let i = 0; i < 3; i++) form(c, rect(-36, 14 + i * 18, 72, 9), '#0a2431');
    c.restore();
  }
}
const SITZ = { x: 960, y: 1016, k: 0.98 };
function h25(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  const cam = { x: 0, y: mix(18, -12, s2(share)), z: mix(1.03, 1.0, share) };
  layer(ctx, cam, 0.5, (c) => c.drawImage(himmel25(), -90, -90));
  layer(ctx, cam, 0.8, (c) => becken(c, t));
  if (traeger === 'sitz') return;
  layer(ctx, cam, 1, (c) => {
    form(c, (q) => q.ellipse(960, 1040, 420, 34, 0, 0, 7), 'rgba(2,10,18,.6)');
    const l = st(1 + 0.2 * Math.sin(t * 5.3) * Math.sin(t * 2.1 + 1), 10);
    scaled(c, SITZ.x, SITZ.y, SITZ.k, (q) => hochsitz(q, l));
    const wipp = Math.sin(t * 2.2); void wipp;
  });
}
/** Der leere Rahmen streckt sich zur Leiter */
const nach25 = {
  k: 'fn', lead: 0.35, dur: 1.15,
  fn(ctx, u, before, after) {
    if (u <= 0) { before(ctx); return; }
    if (u >= 1) { after(ctx); return; }
    const e = q4(lin(0.02, 0.72, u));
    ohne('rahmen', () => before(ctx));
    blass(ctx, s2(lin(0.12, 0.62, u)), (c) => ohne('sitz', () => after(c)));
    const [kx, ky, g] = [BILD24.x + KOPF24.x, BILD24.y + KOPF24.y, KOPF24.g];
    const P0 = [[kx - g, ky + g], [kx - g, ky - g], [kx + g, ky - g], [kx + g, ky + g]];
    const [sx, sy, k] = [SITZ.x, SITZ.y, SITZ.k];
    const P1 = [[sx - 300 * k, sy + 60 * k], [sx - 104 * k, sy - 900 * k], [sx + 104 * k, sy - 900 * k], [sx + 300 * k, sy + 60 * k]];
    const p = P0.map(([x, y], i) => [mix(x, P1[i][0], e), mix(y, P1[i][1], e)]);
    const fertig = s2(lin(0.7, 0.97, u));
    blass(ctx, 1 - fertig, (c) => {
      const w = mix(9, 40, e); const farbe = mixHex('#d6fbff', '#3f9db2', st(e));
      for (let i = 0; i < 9; i++) { const da = lin(0.25 + i * 0.045, 0.45 + i * 0.045, u); if (da <= 0) continue; const v = (i + 0.7) / 9.4; const [a, b] = [[mix(p[0][0], p[1][0], v), mix(p[0][1], p[1][1], v)], [mix(p[3][0], p[2][0], v), mix(p[3][1], p[2][1], v)]]; strich(c, [a, [mix(a[0], b[0], da), mix(a[1], b[1], da)]], farbe, w * 0.6); }
      strich(c, [p[0], p[1], p[2], p[3]], farbe, w); if (e < 0.5) strich(c, [p[3], p[0]], farbe, w * (1 - 2 * e));
    });
    if (fertig > 0) blass(ctx, fertig, after);
  },
};

// ═══ 1.26 · WOW: die Kameras drehen sich wie Sonnenblumen ═══
const STREICH = { x: 960, y: 742, k: 0.074 };
// das Innere unter dem Dach: von genau vorn wäre kamera() dort offen und der Himmel schiene durch
const HAUBE26 = [[-200, -66, 484], [-200, 60, 545], [-196, 130, 570], [-160, 190, 588], [-105, 214, 596], [105, 214, 596], [160, 190, 588], [196, 130, 570], [200, 60, 545], [200, -66, 484]];
const kam26 = (yaw, fein) => { const g = ((Math.round(yaw / fein) * fein) % 360 + 360) % 360; return art(`s1 26 kam ${g}`, 420, 420, (c) => { const o = { yaw: g > 180 ? g - 360 : g, pitch: mix(6, -16, s2(lin(125, 45, Math.abs(g - 180)))), von: mix(2, -14, s2(lin(135, 55, Math.abs(g - 180)))), auge: 0.85, kuehl: 1, ton: { licht: '#c9f6ff', hell: '#58a6cf', grund: '#1f5c8c', dunkel: '#0c2a4a', innen: '#061730', warm: '#c9f6ff' }, t: 0 }; const { punkt } = kameraPunkte(210, 210, 300, o); if (Math.abs(o.yaw) < 60) form(c, HAUBE26.map(([v, u, a]) => punkt(a, u, v)), '#061730', sh(210, 130, 210, 230, '#0c2a4a', 0.9)); kamera(c, 210, 210, 300, o); }, 1); };
const BEET = memo('s1 26 beet', () => { const r = prng(26); const list = []; for (const [j, y, h, n] of [[0, 800, 74, 25], [1, 846, 112, 19], [2, 912, 170, 14], [3, 1010, 262, 9], [4, 1150, 420, 6]]) for (let i = 0; i < n; i++) { const x = -40 + ((i + 0.5 + (r() - 0.5) * 0.5 + (j % 2) * 0.35) / n) * 2020; if (j === 4 && Math.abs(x - 960) < 210) continue; list.push({ x, y: y + 16 * r(), h: h * (0.82 + 0.36 * r()), j, von: 360 * r(), spaet: Math.abs(x - 960) / 2400 + 0.1 * r(), i: list.length }); } return list; });
const scheibe26 = () => art('s1 26 scheibe', 1200, 1200, (c) => {
  c.translate(600, 600);
  form(c, (q) => q.arc(0, 0, 560, 0, 7), '#0f6f8c', orb(-120, -190, 620, '#e9feff', 0.9), orbIn(0, 0, 560, '#0a3f58', 0.55));
  for (const [R, a, w] of [[500, 0.5, 9], [420, 0.4, 7], [330, 0.45, 7], [236, 0.5, 8]]) { c.save(); c.globalAlpha *= a; c.strokeStyle = '#d6fbff'; c.lineWidth = w; c.beginPath(); c.arc(0, 0, R, 0, 7); c.stroke(); c.restore(); }
  form(c, (q) => q.arc(0, 0, 150, 0, 7), '#c9f6ff', orb(-30, -50, 170, '#ffffff', 1));
  c.save(); c.strokeStyle = '#ecfeff'; c.lineWidth = 15; c.beginPath(); c.arc(0, 0, 552, 0, 7); c.stroke(); c.restore();
}, 1);
function daecher26(c) {
  const r = prng(261);
  for (const [y0, hoch, ton, licht, w0] of [[735, 90, '#1d6478', '#7fd3e0', 70], [782, 120, '#0d3a4c', '#3f9db2', 110]]) for (let x = -90; x < 2010;) { const w = w0 * (0.8 + 0.9 * r()); const h = hoch * (0.35 + 0.75 * r()); const mitteX = x + w / 2; const spitz = r() > 0.45; const inn = mitteX < 960 ? 1 : 0; const p = spitz ? [[x, y0 + 80], [x, y0 - h * 0.6], [mitteX, y0 - h], [x + w, y0 - h * 0.6], [x + w, y0 + 80]] : rect(x, y0 - h, w, h + 80); if (Math.abs(mitteX - 960) > 90 || y0 > 760) form(c, p, ton, sh(inn ? x + w : x, y0 - h, inn ? x + w * 0.3 : x + w * 0.7, y0 - h * 0.2, licht, 0.85)); if (r() > 0.6) form(c, rect(x + w * 0.4, y0 - h * 0.4, 9, 13), P.amber); x += w + 2; }
}
function h26(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  const cam = { x: 0, y: mix(10, -14, share), z: mix(1.0, 1.045, s2(share)) };
  const wuchs = mix(0.42, 1, s2(lin(s.w('before') - 0.7, s.w('machine') + 0.2, t))) * mix(1, 1.46, q4(lin(s.w('smarter') - 0.2, s.we('being') + 0.2, t)));
  const R = 300 * wuchs;
  const cy = mix(700, 492, s2(lin(s.a - 0.7, s.w('smarter') + 0.8, t)));
  layer(ctx, cam, 0.4, (c) => {
    c.drawImage(memo('s1 26 himmel', () => plate(W + 180, H + 180, (x, y) => { const [px, py] = [x - 90, y - 90]; return 0.1 + 0.8 * Math.exp(-((Math.hypot((px - 960) * 0.8, py - 480) / 640) ** 1.6)); }, [[0, '#04131f'], [0.3, '#0c3a4e'], [0.65, '#247f97'], [1, '#8fe0ea']], { grain: 0.45, seed: 126 })), -90, -90);
    halo(c, 960, cy, R * 1.7, P.c1, 0.6);
    c.drawImage(scheibe26(), 960 - (R * 600) / 560, cy - (R * 600) / 560, (R * 1200) / 560, (R * 1200) / 560);
    const puls = lin(s.w('look') - 0.1, s.we('at once') + 0.3, t);
    if (puls > 0) for (let i = 0; i < 3; i++) { const u = (puls * 2 + i / 3) % 1; c.save(); c.globalAlpha *= 0.6 * (1 - u) * Math.min(1, puls * 5); c.strokeStyle = '#ecfeff'; c.lineWidth = 8 * (1 - u) + 1; c.beginPath(); c.arc(960, cy, R * (1 + 0.5 * u), 0, 7); c.stroke(); c.restore(); }
  });
  ebene(ctx, cam, 0.7, '26 daecher', daecher26);
  layer(ctx, cam, 0.75, (c) => { if (traeger !== 'sitz') scaled(c, STREICH.x, STREICH.y, STREICH.k, (q) => hochsitz(q, 0.2, true)); });
  layer(ctx, cam, 1, (c) => {
    form(c, (q) => blob(q, [[-120, 1200, 1], [-120, 800, 1], [400, 772], [960, 764], [1500, 772], [2040, 800, 1], [2040, 1200, 1]]), '#0a2e3c', sh(960, 758, 960, 900, '#4fb6cc', 0.75), sh(960, 1180, 960, 950, '#04121c', 0.8));
    const los = s.w('all of those') - 0.12;
    for (const b of BEET) {
      const u = bk(lin(los + b.spaet, los + b.spaet + 0.55, t), 0.9);
      const ziel = 180 + clamp((960 - b.x) / 1000, -1, 1) * -58;
      let delta = ((ziel - b.von + 540) % 360) - 180; if (Math.abs(delta) < 60) delta += delta < 0 ? 360 : -360;
      const vorher = b.von + 5 * Math.sin(t * 0.7 + b.i);
      const yaw = mix(vorher, vorher + delta - 5 * Math.sin(t * 0.7 + b.i), u);
      const neig = (clamp((960 - b.x) / 1000, -1, 1) * 0.1) * u + 0.03 * Math.sin(t * 1.3 + b.i);
      const top = [b.x + b.h * Math.sin(neig) * 1, b.y - b.h];
      const w = b.h * 0.075; const dunkel = ['#0d3f52', '#0b3547', '#09293a', '#07202f', '#051824'][b.j]; const hell = ['#3f9db2', '#4fb6cc', '#6fd0e0', '#8fe6ff', '#8fe6ff'][b.j];
      const stiel = spline([[b.x, b.y + 10], [b.x - b.h * neig * 0.3, b.y - b.h * 0.5], top], 8);
      strich(c, stiel, dunkel, w); strich(c, stiel.map(([x, y]) => [x + (b.x < 960 ? 1 : -1) * w * 0.28, y]), hell, w * 0.22);
      for (const q of [-1, 1]) { const [lx, ly] = stiel[q > 0 ? 3 : 4]; form(c, (z) => z.ellipse(lx + q * b.h * 0.13, ly - b.h * 0.05, b.h * 0.15, b.h * 0.045, q * -0.5, 0, 7), dunkel, sh(lx, ly - b.h * 0.12, lx, ly, hell, 0.75)); }
      const g = b.h * 0.92 * (1 + 0.05 * Math.sin(clamp(u) * Math.PI));
      c.drawImage(kam26(yaw, u > 0 && u < 1 ? [4, 4, 3, 2, 2][b.j] : 1), top[0] - g * 0.7, top[1] - g * 0.74, g * 1.4, g * 1.4);
    }
  });
}
/** Zurück, immer weiter: der Hochsitz wird zum Streichholz, dahinter geht die Scheibe auf */
const nach26 = {
  k: 'fn', lead: 0.45, dur: 1.2,
  fn(ctx, u, before, after) {
    if (u <= 0) { before(ctx); return; }
    if (u >= 1) { after(ctx); return; }
    const e = q4(u);
    if (u < 0.7) ohne('sitz', () => sicht(ctx, [960, 690], [960, mix(690, 742, e)], mix(1, 1, e), before));
    blass(ctx, s2(lin(0.08, 0.6, u)), (c) => ohne('sitz', () => sicht(c, [960, 742], [960, 742], mix(1.5, 1, e), after)));
    const k = Math.exp(mix(Math.log(SITZ.k), Math.log(STREICH.k * 1.0), e));
    scaled(ctx, mix(SITZ.x, STREICH.x, e), mix(SITZ.y, STREICH.y, e), k, (q) => hochsitz(q, st(mix(0.8, 0.2, e), 10), u > 0.8));
  },
};
const nach27 = {
  k: 'fn', lead: 0.32, dur: 1.0,
  fn: (ctx, u, before, after) => { const b = BEET.filter((z) => z.j === 4 && z.x > 1100)[0] ?? BEET.at(-1); const [x, y, g] = [960 + (b.x - 960) * 1.045, 540 + (b.y - b.h - 540 + 14) * 1.045, b.h * 0.92]; hinein(ctx, u, before, after, { von: rrPts(x - g * 0.16, y - g * 0.13, g * 0.32, g * 0.19, 8, 40), nach: [TAG27.x, TAG27.y, TAG27.w], rand: '#8fe6ff', rein: 0.3, auf: [0.12, 0.88] }); },
};

// ═══ 1.27, 1.28 · der Handschlag ═══
const TAG27 = { x: 1206, y: 560, w: 132 };
const GRAU27 = ['#7f929b', '#e6eeec', '#3f525d'];
const KOEPFE = [[['light', '#4a3a30'], 'short'], ['tan', 'bob', '#2a1f24'], ['deep', 'short', '#10141c'], ['light', 'bun', '#8a6a4a'], ['brown', 'curl', '#1a1418'], ['light', 'short', '#c9c9c2']];
const kopfLook = (i) => { const [haut, haar, farbe] = i === 0 ? ['light', 'short', '#5a463a'] : KOEPFE[i]; return { look: dress(GRAU27, haut, { hair: farbe, jaw: 0.88 + 0.03 * (i % 5) }), hair: haar }; };
function kulisse27(c) {
  c.drawImage(memo('s1 27', () => plate(W + 180, H + 180, (x, y) => { const [px, py] = [x - 90, y - 90]; return 0.34 + 0.5 * Math.exp(-((Math.hypot((px - 960) * 0.7, py - 380) / 460) ** 1.6)) - 0.12 * clamp((py - 700) / 400); }, [[0, '#0e2a38'], [0.35, '#35606f'], [0.65, '#83a9b0'], [1, '#e6efe9']], { grain: 0.42, seed: 127 })), -90, -90);
  // Glasflur: hohe Scheiben, dahinter die Stadt im Morgen
  const r = prng(27);
  for (let i = 0; i < 15; i++) { const w = 80 + 90 * r(); const x = -80 + i * 138; const h = 180 + 330 * r(); form(c, rect(x, 860 - h, w, h), 'rgba(74,112,126,.55)', sh(x, 860 - h, x + w, 860, '#c9dcdc', 0.55)); for (let k = 0; k < 5; k++) if (r() > 0.55) form(c, rect(x + 12 + r() * (w - 34), 880 - h + r() * h * 0.7, 10, 15), '#f6e8c4'); }
  for (const x of [-60, 330, 720, 1110, 1500, 1890]) form(c, rect(x, -90, 22, 960), '#2b4b58', sh(x + 26, 0, x, 0, '#cfe0df', 0.8));
  form(c, rect(-90, 118, W + 180, 14), '#2b4b58', sh(0, 134, 0, 116, '#cfe0df', 0.7));
  form(c, rect(-90, 858, W + 180, 320), '#4b6c78', sh(960, 852, 960, 1010, '#d5e4e1', 0.8), sh(960, 1180, 960, 980, '#17323f', 0.7));
}
function h27(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  const cam = { x: mix(14, -14, share), y: 0, z: mix(1.02, 1.05, share) };
  ebene(ctx, cam, 0.6, '27', kulisse27);
  const w = s.r('1.28');
  const wechsel = [w - 0.02, w + 0.46, w + 0.84, w + 1.15, w + 1.42, w + 1.64]; // immer schneller
  const heute = xo(lin(s.a - 0.1, s.a + 0.35, t)) * (1 - s2(lin(w - 0.1, w + 0.25, t)));
  layer(ctx, cam, 0.8, (c) => {
    if (heute > 0) blass(c, heute, (q) => type(q, 'TODAY', 100, 330 + 20 * (1 - heute), { size: 100, font: 'sans', weight: 800, sp: 4, color: '#12394a' }));
    const T0 = s.w('in twenty'); ['IN', 'TWENTY', 'YEARS'].forEach((z, i) => { const u = xo(lin(T0 + [0, 0.12, 0.42][i] - 0.12, T0 + [0, 0.12, 0.42][i] + 0.25, t)); if (u > 0) blass(c, u, (q) => type(q, z, 100, 270 + i * 96 + 24 * (1 - u), { size: 86, font: 'sans', weight: 800, sp: 3, color: '#12394a' })); });
  });
  layer(ctx, cam, 1, (c) => {
    const schuettel = 9 * Math.sin((t - s.a) * 9) * Math.exp(-1.3 * Math.max(0, t - s.a - 0.5)) + 3 * Math.sin(t * 2.2);
    const [mx, my] = [956, 706 + schuettel]; const h = 1020; const fuss = 1262;
    const wanderer = (x, look, hair, flip, opt = {}) => personS(c, x, fuss, h, { look, hair, flip, arms: 'none', t, l: flip ? 0.9 : 0.35, r: flip ? 0.35 : 0.9, shade: 0.55, ...opt });
    // der Mann in Grau: der Mantel bleibt, der Kopf wechselt
    let i = wechsel.findLastIndex((z) => t >= z); const letzter = i === 5;
    const u = i < 0 ? 1 : lin(wechsel[i], wechsel[i] + Math.min(0.42, (wechsel[i + 1] ?? wechsel[i] + 0.5) - wechsel[i] - 0.04), t);
    const X = 1230; const kragen = fuss - h * 0.846;
    const kopf = (n, dy) => { c.save(); c.beginPath(); c.rect(X - 300, -200, 600, kragen + 200); c.clip(); c.translate(0, dy); if (n === 5) wanderer(X, dress(['#0a1c28', '#1f4a5c', '#050f18'], ['#0a1c28', '#1f4a5c', '#050f18'], { hair: '#050f18' }), 'short', true, { hood: 0 }); else { const k = kopfLook(n); wanderer(X, k.look, k.hair, true, { nod: 0.05 }); } c.restore(); };
    const tief = 240;
    if (i < 0) kopf(0, 0); else { if (u < 0.5) kopf(i === 0 ? 0 : i, tief * s2(u * 2)); else kopf(i + 1 > 5 ? 5 : i + 1, tief * (1 - s2((u - 0.5) * 2))); }
    const dunkel = letzter ? st(lin(0.3, 1, u), 10) : 0;
    const mantel = [mixHex(GRAU27[0], '#0a1c28', dunkel), mixHex(GRAU27[1], '#1f4a5c', dunkel), mixHex(GRAU27[2], '#050f18', dunkel)];
    c.save(); c.beginPath(); c.rect(X - 400, kragen, 800, 900); c.clip(); wanderer(X, dress(mantel, 'light'), 'short', true); c.restore();
    wanderer(676, du.look, du.hair, false, { nod: letzter ? -0.1 : 0.08 });
    // Arme und der Handschlag
    const arm = (x0, y0, ton, seite) => form(c, limb([[x0, y0], [mix(x0, mx, 0.42), y0 + 160], [mx + seite * 100, my + 4]], [104, 84, 62], 16), ton[0], sh(x0, y0 - 40, mx, my + 40, ton[1], 0.8), sh(mix(x0, mx, 0.3), y0 + 300, mix(x0, mx, 0.4), y0 + 130, ton[2], 0.75));
    arm(X + 14, 512, mantel, 1);
    const haut27 = (n) => (n >= 5 ? 'dunkel' : ['light', 'tan', 'deep', 'light', 'brown'][clamp(n, 0, 4)]);
    c.drawImage(griff27(haut27(Math.max(0, i))), mx - 300, my - 250);
    if (i >= 0 && u > 0.3) blass(c, lin(0.3, 0.8, u), (q) => q.drawImage(griff27(haut27(i + 1)), mx - 300, my - 250));
    arm(676 - 4, 512, ['#f0ab2b', '#ffe79b', '#b06c1a'], -1);
    // Namensschild
    const [tx, ty] = [TAG27.x, TAG27.y + schuettel * 0.2];
    form(c, (q) => q.roundRect(tx - 66, ty - 38, 132, 78, 10), 'rgba(12,36,48,.35)'); form(c, (q) => q.roundRect(tx - 66, ty - 42, 132, 78, 10), mixHex('#eef5f1', '#27424f', dunkel), sh(tx - 70, ty - 46, tx + 40, ty + 20, mixHex('#ffffff', '#4b6a77', dunkel), 0.8));
    form(c, rect(tx - 66, ty - 42, 132, 20), mixHex('#12708c', '#0f2a38', dunkel)); form(c, rect(tx - 48, ty - 8, 96 * (1 - 0.3 * ((i + 6) % 3)), 9), mixHex('#4b6a77', '#0f2a38', dunkel)); form(c, rect(tx - 48, ty + 11, 58, 7), mixHex('#8fa9b0', '#0f2a38', dunkel));
  });
}
const griff27 = (haut) => art(`s1 27 griff ${haut}`, 600, 500, (c) => {
  const fremd = haut === 'dunkel' ? dress(['#0a1c28', '#1f4a5c', '#050f18'], ['#0d2532', '#2f6478', '#050f18']) : dress(GRAU27, haut);
  handInHand(c, 300, 250, 250, { yaw: 62, roll: 88, l: 0.6, r: 0.6, top: 0.5, shade: 0.55, t: null, holder: { look: du.look, side: 'right', elbow: [-320, 300] }, held: { look: fremd, side: 'right', elbow: [920, 300] } });
}, 1);
/** Deine Hand zieht das Tuch herein, es füllt das Bild und dreht sich um */
const nach29 = {
  k: 'fn', lead: 0.8, dur: 1.0,
  fn(ctx, u, before, after, t) {
    if (u <= 0) { before(ctx); return; }
    if (u >= 1) { after(ctx); return; }
    if (u < 0.5) { before(ctx); tuchBlende(ctx, u * 2, t); return; }
    // das volle Tuch klappt um: die Rückseite kommt von rechts
    const v = q4((u - 0.5) * 2); const kante = mix(W + 260, -330, v);
    tuch(ctx, 'flaeche', { x: 960, y: 540, winkel: 32, t });
    const p = (y) => kante + 0.12 * (y - 540) + 14 * Math.sin(y * 0.012 + t * 3);
    const linie = Array.from({ length: 25 }, (_, i) => [p(-40 + i * 48), -40 + i * 48]);
    innen(ctx, [...linie, [W + 700, 1200], [W + 700, -100]], after);
    form(ctx, [...linie, ...linie.map(([x, y]) => [x + 120, y]).reverse()], '#8f5a1c', sh(kante - 6, 540, kante + 120, 540, '#ffe79b', 0.95)); form(ctx, [...linie.map(([x, y]) => [x - 150, y]), ...linie.slice().reverse()], null, sh(kante, 540, kante - 150, 540, '#4a240c', 0.75));
  },
};

// ═══ 1.29 · die Rückseite ═══
function rueckseite(c) {
  c.drawImage(memo('s1 29', () => plate(W + 180, H + 180, (x, y) => { const [px, py] = [x - 90, y - 90]; const falte = Math.sin((px * 0.55 + py * 0.9) * 0.0062) * 0.5 + 0.5; return 0.3 + 0.42 * falte ** 2 + 0.2 * Math.exp(-((Math.hypot(px - 700, py - 380) / 620) ** 2)) + 0.022 * (Math.sin(px * 0.9) + Math.sin(py * 0.9)); }, [[0, '#5c3310'], [0.3, '#a0661f'], [0.6, '#cf9238'], [0.85, '#e8b85c'], [1, '#f6d58a']], { grain: 0.34, step: 2, seed: 129 })), -90, -90);
  // gespiegelte, schiefe Stiche, dazwischen lange lose Fäden
  c.save(); c.translate(W, 0); c.scale(-1, 1);
  const zeilen = [['WATCHED', 640, 236, 168, -2.4], ['TRACKED', 700, 424, 156, 1.4], ['SCORED', 590, 648, 166, -1.6], ['LISTENED TO', 430, 838, 146, 1.6]];
  for (const [text, x, y, size, winkel] of zeilen) stiche(c, text, x, y, size, { winkel, a: 0.9 });
  c.restore();
  const r = prng(29); const F = '#2b1d4a';
  for (const [, x, y, size, winkel] of zeilen) {
    const mitteX = (u) => W - (x + u * size * 4.4);
    for (let i = 0; i < 9; i++) { const [a, b] = [r(), r()]; const q = [mitteX(a), y - size * (0.1 + 0.6 * r()) + (a * 4.4 * size) * Math.tan(winkel * RAD)]; const z = [mitteX(clamp(a + (b - 0.5) * 0.4)), y - size * (0.05 + 0.65 * r()) + (a * 4.4 * size) * Math.tan(winkel * RAD)]; const m = [(q[0] + z[0]) / 2 + 20 * r(), (q[1] + z[1]) / 2 + 26 * r()]; strich(c, spline([q, m, z], 10).map(([a2, b2]) => [a2 + 4, b2 + 5]), 'rgba(90,46,12,.4)', 6); strich(c, spline([q, m, z], 10), i % 3 ? F : '#5a437f', 5); }
    const [kx, ky] = [mitteX(r() * 0.2 + 0.05), y - size * 0.3]; for (let i = 0; i < 6; i++) { const a = i * 1.05; form(c, (q) => q.ellipse(kx + 10 * Math.cos(a), ky + 10 * Math.sin(a), 15, 6, a, 0, 7), i % 2 ? F : '#5a437f'); }
    strich(c, spline([[kx, ky], [kx - 30, ky + 46], [kx + 14, ky + 88], [kx - 26, ky + 128]], 14), F, 5);
  }
  // Saum rechts
  form(c, [[1700, -90], [2010, -90], [2010, 1170], [1650, 1170]], 'rgba(92,51,16,.16)'); c.save(); c.setLineDash([26, 18]); strich(c, [[1700, -90], [1650, 1170]], '#f6d58a', 6); c.restore();
}
function h29(ctx, t, s) {
  const share = lin(s.a - 0.4, s.b + 0.4, t);
  const cam = { x: mix(16, -16, share), y: mix(-8, 8, share), z: mix(1.02, 1.05, share) };
  ebene(ctx, cam, 1, '29', rueckseite);
  layer(ctx, cam, 1, (c) => { const x = mix(300, 1900, lin(s.a - 0.4, s.b + 0.5, t)); c.save(); c.globalCompositeOperation = 'screen'; form(c, [[x - 260, -90], [x + 120, -90], [x - 120, 1170], [x - 500, 1170]], '#3a2408', sh(x - 60, 540, x - 420, 540, '#000000', 0.9)); c.restore(); });
  layer(ctx, cam, 1.12, (c) => c.drawImage(art('s1 29 hand', 1100, 1000, (q) => hand(q, 420, 420, 520, { look: du.look, side: 'right', pose: POSE.pinch, yaw: 150, roll: -72, elbow: [1300, 860], l: 0.8, r: 0.3, top: 0.6, shade: 0.6, t: null }), 1), 1130 + 6 * Math.sin(t * 1.3), 470 + 5 * Math.sin(t * 1.1)));
}

// ═══ 1.30 · die Werkbank ═══
const MATTE30 = [[330, 716], [1590, 716], [1760, 1010], [160, 1010]];
const KAM30 = { x: 960, y: 838, rot: -0.13 };
const umriss30 = () => rrPts(-226, -86, 420, 164, 26, 80).map(([x, y]) => [KAM30.x + x * Math.cos(KAM30.rot) - y * Math.sin(KAM30.rot), KAM30.y + x * Math.sin(KAM30.rot) + y * Math.cos(KAM30.rot)]);
/** Der helle Fleck, an dem die Kamera gelegen hat: Seitenansicht mit Dach, Objektiv und Wandarm */
function umrissKamera(c) {
  const hell = '#fff6d8'; const naht = '#c98a35';
  const teile = (farbe, dick) => {
    const mal = (weg) => { c.save(); c.beginPath(); weg(c); c.fillStyle = farbe; c.fill(); if (dick) { c.strokeStyle = farbe; c.lineWidth = dick; c.lineJoin = 'round'; c.stroke(); } c.restore(); };
    mal((q) => q.roundRect(-178, -62, 356, 128, 24)); mal((q) => { q.moveTo(-232, -92); q.lineTo(188, -92); q.quadraticCurveTo(204, -92, 204, -74); q.lineTo(204, -56); q.lineTo(-216, -56); q.closePath(); });
    mal((q) => q.roundRect(-214, -44, 46, 94, 14)); mal((q) => { q.moveTo(62, 60); q.lineTo(112, 60); q.lineTo(150, 112); q.lineTo(236, 112); q.lineTo(236, 142); q.lineTo(134, 142); q.closePath(); }); mal((q) => q.roundRect(228, 84, 30, 88, 8));
  };
  teile('#8f5a1c', 13); teile(hell, 0);
  strich(c, [[-172, -52], [196, -52]], naht, 6); strich(c, [[-164, -38], [-164, 50]], naht, 6);
  for (const R of [30, 14]) { c.save(); c.strokeStyle = naht; c.lineWidth = 5; c.beginPath(); c.ellipse(-192, 3, R * 0.42, R, 0, 0, 7); c.stroke(); c.restore(); }
  for (const x of [-120, 140]) form(c, (q) => q.arc(x, 44, 6, 0, 7), naht);
}
function kulisse30(c) {
  c.drawImage(memo('s1 30', () => plate(W + 180, H + 180, (x, y) => { const [px, py] = [x - 90, y - 90]; return py < 640 ? 0.14 + 0.6 * Math.exp(-((Math.hypot((px - 960) * 0.72, py - 300) / 400) ** 1.6)) : 0.2 + 0.5 * Math.exp(-((Math.hypot((px - 960) * 0.55, (py - 830) * 1.1) / 430) ** 1.7)); }, [[0, '#071622'], [0.35, '#1c4252'], [0.7, '#5d8794'], [1, '#d2e2df']], { grain: 0.44, seed: 130 })), -90, -90);
  for (let i = 0; i < 9; i++) strich(c, [[-90, 40 + i * 74], [2010, 40 + i * 74]], 'rgba(4,16,24,.28)', 4); // Bretterwand
  // Umrisse von Werkzeug an der Wand
  for (const [x, y, rot, art_] of [[190, 250, 0.2, 0], [400, 330, -0.15, 1], [1530, 330, 0.12, 1], [1740, 250, -0.2, 0]]) { c.save(); c.translate(x, y); c.rotate(rot); if (art_) { form(c, (q) => q.roundRect(-17, -60, 34, 230, 12), '#33586a', sh(20, 0, -14, 0, '#a9c6cb', 0.7)); form(c, (q) => blob(q, [[-92, -120, 1], [60, -128], [104, -92], [60, -58], [-92, -62, 1]]), '#6c8f9b', sh(0, -130, 0, -60, '#e6f0ee', 0.8)); } else { form(c, (q) => q.roundRect(-15, -40, 30, 220, 14), '#55788a', sh(18, 0, -14, 0, '#d5e4e4', 0.8)); form(c, (q) => { q.arc(0, -84, 62, 2.2, 7.22); q.arc(0, -84, 28, 7.0, 2.4, true); q.closePath(); }, '#55788a', sh(-50, -140, 30, -60, '#d5e4e4', 0.8)); } c.restore(); }
  // die riesige Schraube
  const [x, y, R] = [960, 316, 276];
  form(c, (q) => q.arc(x + 20, y + 28, R, 0, 7), 'rgba(3,12,20,.6)');
  form(c, (q) => q.arc(x, y, R, 0, 7), '#6f929f', sh(x - 210, y - 230, x + 90, y + 120, '#f3faf7', 0.9), sh(x + 230, y + 230, x + 20, y + 20, '#1f4250', 0.85));
  c.save(); c.strokeStyle = '#e9f4f1'; c.lineWidth = 7; c.beginPath(); c.arc(x, y, R - 14, 0, 7); c.stroke(); c.restore();
  for (let i = 0; i < 5; i++) { c.save(); c.globalAlpha *= 0.25; c.strokeStyle = '#1f4250'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 90 + i * 34, 0, 7); c.stroke(); c.restore(); }
  form(c, rect(x - R + 6, y - 66, 2 * R - 12, 132), '#0a202c', sh(x, y - 70, x, y + 40, '#02080e', 0.7)); form(c, rect(x - R + 10, y + 60, 2 * R - 20, 9), '#eaf5f2');
  type(c, 'END CRIME', x, y + 33, { size: 92, font: 'sans', weight: 800, sp: 3, align: 'center', color: P.cream });
  // Bank
  form(c, rect(-90, 640, W + 180, 540), null, sh(960, 636, 960, 760, '#0a202c', 0.3)); form(c, rect(-90, 634, W + 180, 14), '#a9c6cb', sh(0, 650, 0, 634, '#33586a', 0.6));
  // die Matte aus dem goldenen Tuch
  form(c, MATTE30.map(([a, b]) => [a + 10, b + 16]), 'rgba(3,12,20,.55)');
  form(c, MATTE30, '#d8973a', sh(620, 700, 1100, 960, '#ffe08e', 0.8), sh(1760, 1010, 1200, 860, '#8f5a1c', 0.8), sh(200, 1010, 460, 860, '#a0661f', 0.5));
  c.save(); c.setLineDash([20, 13]); strich(c, [[352, 730], [1568, 730], [1724, 994], [196, 994], [352, 730]], '#8f5a1c', 5); c.restore();
  // Schlaufen mit Werkzeug links und rechts, in der Mitte der leere Platz
  const w30 = (x0, was) => { const lx = (v) => x0 + (x0 - 960) * 0.17 * v; form(c, [[lx(0.1) - 13, 742], [lx(0.1) + 13, 742], [lx(1) + 17, 978], [lx(1) - 17, 978]], was % 2 ? '#4a6d7c' : '#6c8f9b', sh(lx(0) - 20, 740, lx(0) + 14, 760, '#eef6f3', 0.85)); if (was % 3 === 0) form(c, (q) => q.ellipse(lx(0.05), 748, 34, 24, 0, 0, 7), '#4a6d7c', sh(lx(0) - 30, 730, lx(0) + 10, 760, '#eef6f3', 0.8)); form(c, [[lx(0.45) - 38, 838], [lx(0.45) + 38, 838], [lx(0.6) + 42, 884], [lx(0.6) - 42, 884]], '#b5762a', sh(lx(0.5), 834, lx(0.5), 884, '#ffe08e', 0.7)); };
  [452, 560, 664, 1256, 1360, 1468].forEach(w30);
  c.save(); c.translate(KAM30.x, KAM30.y); c.rotate(KAM30.rot); umrissKamera(c); c.restore();
}
const GREIFER = [[150, 730, 300, 62, 'tan', ['#3b2b68', '#a493bd', '#1a1340'], 0], [210, 560, 280, 100, 'light', ['#2d4482', '#9db7e0', '#121e4b'], 0.1], [1770, 730, 300, -62, 'deep', ['#3d6a6c', '#b5ddd8', '#1c3a3f'], 0.06], [1710, 560, 280, -100, 'brown', ['#5a4a6b', '#c4b2d2', '#2c2338'], 0.18], [560, 1110, 330, 36, 'deep', ['#33415f', '#a5b8d8', '#181f35'], 0.22], [1360, 1110, 330, -36, 'light', ['#1f3f6b', '#8fb4dc', '#0e1e3a'], 0.14], [960, 1180, 340, 2, 'tan', ['#4a3358', '#b89cc8', '#22162c'], 0.3]];
function h30(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  const cam = { x: 0, y: mix(-10, 14, s2(share)), z: mix(1.0, 1.06, s2(share)) };
  ebene(ctx, cam, 1, '30', kulisse30);
  const gier = s.w('one tool') - 0.25;
  layer(ctx, cam, 1, (c) => {
    const leer = 0.35 + 0.65 * s2(lin(gier - 0.1, gier + 0.5, t)); halo(c, 960, 846, 300, '#fff3cf', 0.75 * leer, { flat: 0.5 });
  });
  layer(ctx, cam, 1.12, (c) => GREIFER.forEach(([x0, y0, size, roll, haut, ton, spaet], i) => {
    const zu = s2(lin(gier + spaet, gier + spaet + 0.7, t)); const da = s2(lin(s.a - 0.6 + i * 0.12, s.a + 0.5 + i * 0.12, t));
    const [dx, dy] = [960 - x0, 846 - y0]; const l = Math.hypot(dx, dy); const halt = mix(-0.34, 0.12, da) + (1 - (i < 4 ? 390 : 285) / l - 0.12) * zu;
    const zitter = 5 * Math.sin(t * (9 + i) + i * 2) * zu;
    const [x, y] = [x0 + dx * halt + zitter, y0 + dy * halt + 6 * Math.sin(t * 1.3 + i)];
    const richt = Math.atan2(dy, dx) / RAD + 90;
    c.drawImage(art(`s1 30 greifer ${i}`, 2600, 2600, (q) => hand(q, 1300, 1300, size * 0.86, { look: dress(ton, haut), side: x0 < 960 ? 'left' : 'right', pose: POSE.reach, yaw: 180, roll: richt, elbow: [1300 - (dx / l) * 1300, 1300 - (dy / l) * 1300], l: 0.6, r: 0.6, top: 0.6, shade: 0.55, t: null }), 0.8), x - 1300, y - 1300, 2600, 2600); void roll;
  }));
}
/** Das Tuch wird die Matte, auf der das Werkzeug liegt */
const nach30 = {
  k: 'fn', lead: 0.13, dur: 1.0,
  fn: (ctx, u, before, after) => hinein(ctx, 1 - u, after, before, { von: MATTE30, nach: [960, 540, 1700], rein: 0.34, auf: [0.05, 0.8] }),
};
/** Der helle Umriss erlischt, er ist ein Loch aus Dunkelheit: hinein */
const nach31 = {
  k: 'fn', lead: 0.4, dur: 1.2,
  fn(ctx, u, before, after) {
    const zu = umriss30().map(([x, y]) => [960 + (x - 960) * 1.06, 540 + (y - 540 - 14) * 1.06]);
    hinein(ctx, u, before, (c) => { after(c); const d = 1 - s2(lin(0.35, 0.95, u)); if (d > 0) blass(c, d, (q) => form(q, voll, '#03080f')); }, { von: resample(zu, 80), nach: [960, 560, 1000], rand: '#fff3cf', rein: 0.22, auf: [0.2, 0.95] });
  },
};

// ═══ 1.31 · drei Scheiben, die nichts sehen dürfen ═══
const AUTO31 = { x: 1240, y: 702, w: 620 }; // NAHT: dieselbe Stelle wie in 2.01
function kulisse31(c) {
  c.drawImage(memo('s1 31', () => plate(W + 180, H + 180, (x, y) => { const [px, py] = [x - 90, y - 90]; return py < 690 ? 0.12 + 0.34 * Math.exp(-((Math.hypot((px - 560) * 0.6, py - 330) / 400) ** 1.7)) + 0.3 * Math.exp(-((Math.hypot(px - 1790, py - 200) / 420) ** 1.6)) : 0.1 + 0.5 * Math.exp(-((Math.hypot((px - 1640) * 0.5, (py - 780) * 1.7) / 290) ** 1.7)) + 0.24 * Math.exp(-((Math.hypot((px - 520) * 0.5, (py - 780) * 2) / 260) ** 1.7)); }, [[0, '#050f1a'], [0.35, '#123040'], [0.7, '#3a6675'], [1, '#d8c79a']], { grain: 0.46, seed: 131 })), -90, -90);
  const r = prng(31);
  for (let j = 0; j < 19; j++) for (let i = 0; i < 20; i++) { const [x, y] = [-90 + i * 112 + (j % 2 ? 56 : 0), -84 + j * 41]; form(c, rect(x + 3, y + 3, 106, 35), `rgba(${r() > 0.5 ? '170,214,220' : '2,8,14'},${(0.04 + 0.09 * r()).toFixed(3)})`); }
  for (const [x, w] of [[90, 210], [470, 210], [1300, 240]]) { form(c, rect(x - 16, 96, w + 32, 330), '#0a1f2b', sh(x + w + 20, 90, x, 300, '#4a7a88', 0.6)); form(c, rect(x, 112, w, 298), '#07131d', sh(x, 112, x + w, 410, '#1d4656', 0.7)); form(c, rect(x + w / 2 - 5, 112, 10, 298), '#0a1f2b'); form(c, rect(x, 250, w, 9), '#0a1f2b'); form(c, rect(x - 26, 424, w + 52, 18), '#5d8a96', sh(0, 420, 0, 444, '#a9cdd2', 0.6)); }
  strich(c, [[1130, -90], [1130, 690]], '#0a1f2b', 26); strich(c, [[1124, -90], [1124, 690]], '#4a7a88', 7); for (const y of [120, 380, 610]) form(c, rect(1108, y, 44, 16), '#2f5a68');
  form(c, rect(-90, 676, W + 180, 16), '#07131d'); form(c, rect(-90, 690, W + 180, 8), '#5d8a96');
  form(c, rect(-90, 812, W + 180, 14), '#8fb3b8', sh(0, 830, 0, 812, '#24495a', 0.7)); form(c, rect(-90, 826, W + 180, 360), '#081722', sh(1500, 820, 1400, 960, '#5a6f72', 0.45));
  for (const [x, w, a, f] of [[1640, 330, 0.5, P.amber], [1560, 160, 0.5, '#ffe2a0'], [520, 420, 0.3, P.c1], [900, 260, 0.22, P.c1]]) halo(c, x, 930, w, f, a, { flat: 0.2 });
  for (let i = 0; i < 26; i++) { const x = 1430 + 420 * r(); strich(c, [[x, 850 + 200 * r()], [x + 30 + 90 * r(), 850 + 200 * r()]].map(([a, b], k, all) => [a, all[0][1]]), 'rgba(255,220,150,.22)', 3.5); }
  form(c, (q) => q.ellipse(640, 962, 118, 27, 0, 0, 7), '#0f2733', sh(640, 930, 640, 990, '#4a7a88', 0.7)); form(c, (q) => q.ellipse(640, 960, 100, 21, 0, 0, 7), '#091a25'); for (let i = -3; i < 4; i++) strich(c, [[640 + i * 25 - 8, 944 + Math.abs(i) * 2], [640 + i * 25 + 8, 976 - Math.abs(i) * 2]], '#2f5a68', 5);
}
/** Das goldene Tuch als Augenbinde quer über einer Scheibe, der Knoten sitzt hinten (links) */
function binde(c, x, y, r, schmal, neig, t) {
  scaled(c, x, y, r / 100, (q) => {
    const b = 100 * schmal; const kante = (v, dy) => { const w = mix(-1.02, 1.02, v); return [b * w, dy + 9 * (1 - w * w) - 4]; };
    const oben = Array.from({ length: 21 }, (_, i) => kante(i / 20, -34 + 2 * Math.sin(i * 1.3))); const unten = Array.from({ length: 21 }, (_, i) => kante(i / 20, 30 + 2 * Math.sin(i * 1.7 + 1)));
    form(q, [...oben.map(([a, d]) => [a + 2, d + 9]), ...unten.map(([a, d]) => [a + 2, d + 9]).reverse()], 'rgba(3,12,24,.45)');
    form(q, [...oben, ...unten.slice().reverse()], '#f0ab2b', sh(10, -46, 10, 6, '#ffe79b', 0.85), sh(10, 42, 10, 8, '#a8641a', 0.8), sh(-b * 1.1, 0, -b * 0.3, 0, '#a8641a', 0.6));
    for (const [d, a] of [[-16, 0.5], [-1, 0.7], [15, 0.5]]) strich(q, Array.from({ length: 21 }, (_, i) => kante(i / 20, d + 3 * Math.sin(i * 0.5 + d))), `rgba(125,68,19,${a})`, 2.4);
    zipfel(q, -b * 1.0, 4, 96, 148, { t, wind: 0.7, seed: 1, breit: 30 }); zipfel(q, -b * 1.0, 2, 78, 188, { t, wind: 0.8, seed: 3, breit: 27 });
    form(q, (z) => blob(z, [[-b - 17, -10], [-b - 2, -20], [-b + 14, -8], [-b + 13, 14], [-b - 3, 22], [-b - 18, 10]]), '#f0ab2b', sh(-b - 14, -20, -b + 6, 10, '#ffe79b', 0.9), sh(-b + 14, 24, -b, 0, '#8f5210', 0.7));
  }, neig);
}
function h31(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  const cam = { x: mix(-16, 0, s2(share)), y: 0, z: 1 };
  ebene(ctx, cam, 1, '31', kulisse31);
  laterne(ctx, 1790 - cam.x, 742, 730, { art: 'peitsche', nach: -1, teich: 0, kegel: 0.7, ton: ['#12303e', '#8fa99e', '#07151f'], t });
  const stoss = s.w('look') - 0.02;
  const v = Math.max(0, t - stoss);
  const wank = 0.03 * Math.sin(v * 11) * Math.exp(-1.7 * v) * lin(0, 0.05, v);
  layer(ctx, cam, 1, (c) => {
    form(c, [[935, 702], [1545, 702], [1470, 792], [830, 792]], 'rgba(4,12,20,.7)');
    c.save(); c.translate(AUTO31.x, AUTO31.y); c.rotate(wank); c.transform(1, 0, wank * -2.2, 1, 0, 0); c.translate(-AUTO31.x, -AUTO31.y);
    auto(c, AUTO31.x, AUTO31.y, AUTO31.w, { lack: 'pflaume', nach: 1 });
    c.restore();
    // drei Scheiben tasten sich die Wand entlang, Strahl aus: nur ein goldener Rest unter dem Tuch
    const prall = 26 * Math.exp(-3 * v) * Math.sin(v * 9) * lin(0, 0.04, v);
    const rR = 146; const ziel = AUTO31.x - 0.5 * AUTO31.w - rR * 0.62;
    const x1 = mix(520, ziel, s2(lin(s.a - 0.4, stoss, t))) - Math.abs(prall) * 1.4;
    const tast = (i) => 12 * Math.sin(t * 2.3 + i * 2.1);
    [['gemini', x1 - 640 + 30 * Math.sin(t * 0.8), 540, 118, 2], ['chatgpt', x1 - 330 + 24 * Math.sin(t * 0.9 + 2), 556, 130, 1], ['claude', x1, 566, rR, 0]].forEach(([name, x, y, rr, i]) => {
      const auf = i ? s2(lin(stoss + 0.12 * i, stoss + 0.12 * i + 0.35, t)) * 46 : 0;
      const [px, py] = [x + auf * (i ? 1 : 0), y + tast(i)];
      form(c, (q) => q.ellipse(px, 748, rr * 0.7, 15, 0, 0, 7), 'rgba(3,10,16,.6)'); halo(c, px + 20, 742, rr * 1.4, P.amber, 0.4, { flat: 0.16 });
      const neig = 0.06 * Math.sin(t * 1.9 + i) + (i ? 0 : 0.012 * prall); ki(c, name, px, py, rr, { wach: 0.8, dreh: 0.6, neig, licht: 0.8, t }); binde(c, px, py, rr, 0.69, neig, t + i);
      type(c, name.toUpperCase(), px + 8, y - rr - 34, { size: 36, font: 'sans', weight: 700, sp: 7, align: 'center', color: P.cream });
    });
    if (v > 0 && v < 0.5) for (let i = 0; i < 5; i++) { const a = (-150 + i * 26) * RAD; const [ox, oy] = [AUTO31.x - 0.5 * AUTO31.w + 4, 590]; const l = 26 + 44 * xo(v * 2.4); strich(c, [[ox + l * Math.cos(a), oy + l * Math.sin(a)], [ox + (l + 26 * (1 - v * 2)) * Math.cos(a), oy + (l + 26 * (1 - v * 2)) * Math.sin(a)]], '#ffe79b', 6 * (1 - v * 2)); }
  });
}

export default (T) => [
  { id: '1.01', draw: h01, out: nach02 },
  { id: '1.02', draw: h02, out: genau(nach03, 0.06, 0.1), fast: (s) => [[s.w('drones'), s.b]] },
  { id: '1.03', draw: h03, out: nach05, fast: (s) => [[s.r('1.04'), s.r('1.04') + 3]] },
  { id: '1.05', draw: h05, out: nach06 },
  { id: '1.06', draw: h06, out: nach07 },
  { id: '1.07', draw: h07, out: nach08 },
  { id: '1.08', draw: h08, out: genau(nach10, 0, 0.1), fast: (s) => [[s.r('1.09') - 0.35, s.b]] },
  { id: '1.10', draw: h10, out: genau(nach11, 0.12, 0.1) },
  { id: '1.11', draw: h11, out: genau(inClip, 0, 0.24) },
  { id: '1.13', draw: h13, out: nach14, fromClip: genau(ausClip, 0, 0.1), pre: T.G('the promise') - T.clip('C1').end },
  { id: '1.14', draw: h14, out: genau(nach15, 0.1, 0) },
  { id: '1.15', draw: h15, out: nach17, fast: (s) => [[s.r('1.16') - 0.4, s.r('1.16') + 0.4]] },
  { id: '1.17', draw: h17, out: nach18 },
  { id: '1.18', draw: h18, out: nach20, fast: (s) => [[s.r('1.19') - 0.2, s.r('1.19') + 1]] },
  { id: '1.20', draw: h20, out: nach22 },
  { id: '1.22', draw: h22, out: nach23 },
  { id: '1.23', draw: h23, out: genau(nach24, 0.12, 0.26) },
  { id: '1.24', draw: h24, out: genau(nach25, 0.1, 0), fast: (s) => [[s.w('show'), s.w('did it') + 0.3]] },
  { id: '1.25', draw: h25, out: genau(nach26, 0.12, 0.1) },
  { id: '1.26', draw: h26, out: nach27, fast: (s) => [[s.w('all of those') - 0.2, s.we('at once') + 0.2]] },
  { id: '1.27', draw: h27, out: nach29, fast: (s) => [[s.r('1.28') - 0.1, s.b]] },
  { id: '1.29', draw: h29, out: nach30 },
  { id: '1.30', draw: h30, out: nach31 },
  { id: '1.31', draw: h31 },
];
