// Film #120, station 3 · fifty years on: the same front door, the girl from upstairs, homework the other way around, the river, the stars, the whales, the trumpet.
// Rows 3.01 to 3.54. One light per picture: low evening sun, then stars, then the deep sea, then evening again.
import {
  art, at, bk, blob, circlePts, clamp, dress, even, flatLook, form, glide, H, halo, handShape, kf, layer, limb, lin, memo, mix, mixHex, morph, orb, orbIn, osc, P, personF, personS, pixels, plate, prng, q4, resample, rgba, ring, rrPts, s2, scaled, sh, soft, spline, spring, trace, type, W, widthOf, words, xi, xo, zoomTo,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { anlage, COAT, flurBild, FLUR, HOLZ, holz, kindF, lichtkreis, loeffel, MARKEN, matte, MUSTER, NACHT, pfosten, SCHUH, schuh, senkel, strich, WARM, WHO } from '../lib/f120_teile.mjs';
import {
  abendTreppe, ALL, armF, bank, bild, blatt, duSitzt, efeu, einmal, einStueck, fbm, fenster, funkeln, geht, grund, haendchen, haken, heraus, hinein, hut, karte, kartenPlatz, kartenStapel, knuell, leeresBlatt, maedchen, milchstrasse, otter, otterKopf, otterTreibt, paarStufe, poly, posen, POSE3, rausch, schatten, sieSitzt, step16, STUFE, stufenPaar, trompete, wal, walUmriss,
} from '../lib/s3_teile.mjs';

const nach = (cam, [x, y]) => [cam.x + cam.s * x, cam.y + cam.s * y];
/** Random numbers for the i-th of many small things: streu(seed, i) → () => 0..1 */
const STREU = (() => { const r = prng(4711); return Array.from({ length: 6007 }, () => r()); })();
const streu = (seed, i) => { let k = (seed * 211 + i * 17) % 6007; return () => STREU[k = (k + 1) % 6007]; };
const share = (s, t) => lin(s.a, s.b, t);

// ═══ 3.01 · the same door, very close: fifty years of paint in a second ═══
const NAH = { s: 5.2, x: 960 - 1175 * 5.2, y: 430 - 500 * 5.2 }; // hall → close-up, so that the door here is the door of 3.02
const nx = (x) => NAH.x + NAH.s * x;
const ny = (y) => NAH.y + NAH.s * y;
const ANSTRICH = { alt: ['#3c5f4c', '#8fa878', '#16302f', 1], ocker: ['#b98436', '#ffdf98', '#5a3520', 0], blau: ['#33609c', '#a8cdf0', '#142a5c', 0], neu: ['#2f7a62', '#c4e6a8', '#123c3c', 0] };
const tuerNah = (name) => art(`s3 door ${name}`, W + 200, H + 200, (c) => {
  const [base, lit, dark, old] = ANSTRICH[name];
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => clamp(0.44 + 0.26 * Math.exp(-(((y - 530) / 330) ** 2)) + 0.16 * (rausch(x / 9, y / 190) - 0.5) + 0.12 * (1 - x / 2100)), [[0, dark], [0.4, base], [1, mixHex(base, lit, 0.62)]], { grain: 0.2, step: 3, seed: 21 }), -100, -100);
  for (const [px, py, pw, ph] of [[1048, 222, 112, 236], [1190, 222, 112, 236], [1048, 550, 112, 168], [1190, 550, 112, 168]]) {
    const [x, y, w, h] = [nx(px), ny(py), pw * 5.2, ph * 5.2];
    form(c, poly(x, y, w, h), mixHex(base, dark, 0.34), sh(x + w, y + h, x + w * 0.55, y + h * 0.6, lit, 0.3));
    for (const [a, b, d] of [[poly(x, y, w, 26), dark, 0.85], [poly(x, y, 26, h), dark, 0.7], [poly(x, y + h - 22, w, 22), lit, 0.5], [poly(x + w - 22, y, 22, h), lit, 0.35]]) form(c, a, mixHex(base, b, d));
  }
  if (old) { // fifty summers: flakes gone, wood shows
    const random = prng(8);
    for (let i = 0; i < 70; i += 1) {
      const [x, y, r] = [150 + random() * 1640, random() * H, 8 + 46 * random() ** 2.4];
      const spot = Array.from({ length: 7 }, (_, k) => { const a = (k / 7) * 6.28; const q = r * (0.6 + 0.7 * random()); return [x + Math.cos(a) * q * 1.3, y + Math.sin(a) * q]; });
      form(c, spot.map(([a, b]) => [a - 4, b - 4]), lit);
      form(c, spot, HOLZ[0], sh(x, y - r, x, y + r * 0.3, HOLZ[2], 0.7));
    }
  }
  // the two posts of the frame
  form(c, poly(-100, -100, nx(1007) + 100, H + 200), '#e2b474');
  pfosten(c, nx(976), -100, H + 100, 62 * 5.2, { tone: 'tag', side: 0, size: 'nah' });
  form(c, poly(nx(1007), -100, 34, H + 200), rgba('#101c2a', 0.62));
  form(c, poly(nx(1340), -100, 300, H + 200), HOLZ[2], sh(nx(1340), 0, nx(1340) + 160, 0, HOLZ[0], 0.7));
});
const SCHLITZ = [nx(1115), ny(488), 120 * 5.2, 24 * 5.2];
function briefschlitz(c, blank) {
  const [x, y, w, h] = SCHLITZ;
  const [base, lit] = [mixHex('#5d4a30', '#c08a34', step16(blank)), mixHex('#a08a5c', '#fff3c0', step16(blank))];
  form(c, rrPts(x - 40, y - 34, w + 80, h + 80, 20), rgba('#0a1a20', 0.5));
  form(c, rrPts(x - 47, y - 47, w + 94, h + 94, 20), base, sh(x - 60, y - 60, x + w * 0.5, y + h, lit, 0.85), sh(x + w + 60, y + h + 60, x + w * 0.6, y + h * 0.4, '#3a2418', 0.7));
  form(c, poly(x, y, w, h), '#2a1a18');
  form(c, [[x + 6, y + 6], [x + w - 6, y + 6], [x + w - 14, y + h - 12], [x + 14, y + h - 12]], mixHex(base, '#3a2418', 0.12), sh(x, y - 10, x, y + h, lit, 0.7), sh(x + w, y + h + 20, x + w * 0.7, y + 20, '#3a2418', 0.6));
  for (const sx of [x - 26, x + w + 26]) { form(c, circlePts(sx, y + h / 2, 10, 24), '#3a2418'); form(c, circlePts(sx - 2, y + h / 2 - 2, 8, 24), lit); }
}
/** The bar of sun: y 408 to 452 over the whole picture */
function sonnenbalken(c, a = 1) {
  c.save();
  c.globalAlpha *= a;
  halo(c, 960, 430, 1500, '#ffb65c', 0.42, { flat: 0.17 });
  form(c, poly(-120, 408, W + 240, 44), rgba(WARM, 0.93), sh(0, 404, 0, 436, '#fff6d8', 0.8), sh(0, 458, 0, 444, '#ffb458', 0.7));
  c.restore();
}
const wischKante = (u, seed) => { // a ragged edge of paint that runs over the door
  const edge = [];
  for (let i = 0; i <= 26; i += 1) { const y = -60 + i * 46; edge.push([mix(-260, W + 320, u) + 210 * (rausch(i * 0.34 + seed, seed) - 0.5) + 60 * (rausch(i * 1.7, seed + 3) - 0.5) + (y - 540) * -0.22, y]); }
  return edge;
};
function tuer(ctx, t, s) {
  const steps = ['alt', 'ocker', 'blau', 'neu'];
  ctx.drawImage(tuerNah('alt'), -100, -100);
  const starts = [0.14, 0.44, 0.74];
  starts.forEach((start, i) => {
    const u = s2(lin(start, start + 0.36, t - s.a));
    if (u <= 0) return;
    const edge = wischKante(u, i * 5 + 2);
    fenster(ctx, [[-200, -80], ...edge, [-200, H + 80]], (c) => c.drawImage(tuerNah(steps[i + 1]), -100, -100));
    if (u < 1) {
      const curl = [...edge.map(([x, y], k) => [x + 16 + 22 * rausch(k * 0.8, i), y]), ...[...edge].reverse()];
      form(ctx, curl.map(([x, y]) => [x + 16, y + 14]), rgba('#0a1420', 0.45));
      form(ctx, curl, mixHex(ANSTRICH[steps[i]][0], '#fff4d8', 0.5), sh(0, 400, 0, 640, ANSTRICH[steps[i]][0], 0.4));
      const random = prng(i * 13 + 4);
      for (let k = 0; k < 16; k += 1) { // flakes
        const born = random();
        const age = (u - born * 0.8) * 1.2;
        const [ex, ey] = edge[3 + Math.floor(random() * 20)];
        const r = 7 + 17 * random();
        if (age > 0 && age < 0.5) form(ctx, [[-r, 0], [0, -r * 0.7], [r, r * 0.2], [r * 0.1, r * 0.8]].map(([a, b]) => [ex + 20 + 130 * age * (0.4 + random()) + a * Math.cos(age * 9), ey + 700 * age * age + b]), ANSTRICH[steps[i]][0]);
      }
    }
  });
  briefschlitz(ctx, s2(lin(0.5, 1.2, t - s.a)));
  sonnenbalken(ctx);
}

// ═══ 3.02 · the hall, one summer evening in fifty years ═══
const flurKam = (t, s) => { const u = s2(lin(s.a - 0.4, s.b, t)); const z = mix(1.2, 1.27, u); return { s: z, x: W / 2 - z * mix(850, 880, u), y: H / 2 - z * mix(500, 512, u) }; };
const EFEU = [[1064, 90], [1100, 156], [1046, 190], [1004, 172], [946, 206], [920, 300], [938, 380], [908, 470]];
function flurLeute(c, t, s) {
  // the paper garland of a birthday long ago: 1 0 0
  const line = spline([[214, 318], [330, 372], [470, 344], [566, 312]], 40);
  c.save();
  c.strokeStyle = rgba('#fff0d0', 0.7);
  c.lineWidth = 2.4;
  c.beginPath();
  trace(c, line, false);
  c.stroke();
  c.restore();
  ['1', '0', '0'].forEach((sign, i) => {
    const [x, y] = line[8 + i * 11];
    c.save();
    c.translate(x, y);
    c.rotate((i === 2 ? 0.34 : -0.06 + i * 0.1) + 0.03 * Math.sin(t * 1.4 + i));
    form(c, [[-36, 0], [36, 0], [30, 72], [0, 92], [-30, 72]], ['#d8c3a0', '#cdb79c', '#d8c3a0'][i], sh(40, 0, -20, 40, '#fff2d2', 0.7), sh(-40, 90, 10, 30, '#8a5c6a', 0.6));
    type(c, sign, 0, 62, { size: 70, align: 'center', color: '#7a4a5a' });
    c.restore();
  });
  efeu(c, EFEU, { size: 25, count: 30, t, u: 1, l: 1 });
  efeu(c, [[1190, 92], [1230, 132], [1296, 120], [1352, 170], [1366, 270]], { size: 20, count: 16, t, seed: 9 });
  schatten(c, 806, 866, 408, [-420, 96], (q) => personF(q, 0, 0, 1000, { t, look: flatLook('#3a1838'), short: 1 }), 0.5);
  personF(c, 806, 866, 408, { ...WHO.old, t, turn: mix(-0.1, 0.55, s2(lin(s.w('old one') - 0.3, s.w('old one') + 0.6, t))), nod: 0.25, l: 0.15, r: 1 });
}
function flurBalken(c, a = 1) { // the bar of 3.01 is a narrow stripe of sun over door and wall here
  halo(c, 1175, 500, 300, '#ffb65c', 0.4 * a, { flat: 0.17 });
  form(c, poly(-100, 495.8, W + 200, 8.5), rgba(WARM, 0.85 * a), sh(100, 0, 700, 0, '#e08a5c', 0.5));
}
function flur2(ctx, t, s, cam = flurKam(t, s), arrive = 1) {
  scaled(ctx, cam.x, cam.y, cam.s, (c) => {
    c.drawImage(flurBild('abend'), -100, -100);
    const { x, w } = FLUR.post;
    for (let i = 0; i < 6; i += 1) strich(c, x + 16 - w * 0.36, MARKEN[i], w * 0.62, { thick: 3.4, seed: i + 2 });
    for (let i = 0; i < 3; i += 1) strich(c, x + 16 + w * 0.02, MARKEN[i] - 14, w * 0.42, { thick: 3, seed: i + 12, color: '#7a3a1a' });
    anlage(c, FLUR.anlage.x, FLUR.anlage.y, FLUR.anlage.r, { l: 1, right: 1 });
    flurBalken(c);
    flurLeute(c, t, s);
    halo(c, 1175, 120, 620, '#ffcf82', 0.35);
  });
  // a coat on its hook, right before the lens
  const drift = 20 * share(s, t) + 420 * (1 - s2(lin(0.45, 1, arrive)));
  ctx.drawImage(soft('s3 coat', 560, 1300, (q) => {
    form(q, (z) => blob(z, [[40, 0, 1], [300, 40], [420, 260], [470, 700], [440, 1300, 1], [0, 1300, 1], [0, 0, 1]]), '#24123a', sh(500, 300, 330, 300, '#d8784e', 0.8));
    form(q, (z) => blob(z, [[250, 210], [360, 300], [430, 640], [420, 900], [340, 880], [300, 560]]), '#2f1a46', sh(460, 300, 360, 340, '#f0975c', 0.7));
  }, 14), -330 - drift, -40, 560, 1300);
}
const tuerWeg = (next) => ({ k: 'fn', lead: 0.12, dur: 1.15, fn(ctx, u, before, after, t) {
  const cam = zoomTo(NAH, flurKam(t, next.s), q4(u));
  if (u >= 1) return after(ctx);
  flur2(ctx, t, next.s, cam, u);
  const a = 1 - s2(lin(0.3, 0.72, u));
  if (a <= 0.002) return null;
  const k = cam.s / NAH.s;
  const [ox, oy] = [cam.x + 1175 * cam.s - 960 * k, cam.y + 500 * cam.s - 430 * k];
  const wide = 1 - s2(lin(0.04, 0.4, u)); // the close-up shrinks to its door leaf
  const [left, right] = [mix(nx(1010), -140, wide), mix(nx(1340), W + 140, wide)];
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.beginPath();
  ctx.rect(ox + left * k, oy - 200 * k, (right - left) * k, (H + 400) * k);
  ctx.clip();
  scaled(ctx, ox, oy, k, (c) => before(c));
  return ctx.restore();
} });

/** Past the post at the foot of the stairs: on this side the hall, on the other side the way up */
const treppenpfosten = () => soft('s3 newel post', 420, 1300, (c) => {
  form(c, poly(74, -40, 272, 1380), '#2a1434', sh(360, 0, 190, 0, '#e08a5c', 0.75), sh(60, 0, 170, 0, '#120820', 0.8));
  for (const x of [128, 176, 224, 272]) form(c, limb([[x, 300], [x, 900]], [9, 9], 6), rgba('#120820', 0.55));
  for (const [y, h] of [[190, 62], [930, 74]]) form(c, rrPts(56, y, 308, h, 26, 40), '#3a1c40', sh(370, 0, 200, 0, '#f0a068', 0.8), sh(0, y + h + 10, 0, y + 10, '#120820', 0.6));
}, 13);
const amPfostenVorbei = () => ({ k: 'fn', lead: 0.32, dur: 1.15, fn(ctx, u, before, after) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const k = s2(u);
  const far = W + 160;
  const zug = -far * k;
  const naht = zug + W + 60; // here the hall ends and the stairs begin, always under the post
  ctx.save(); ctx.translate(zug + far, 0); after(ctx); ctx.restore();
  fenster(ctx, poly(-300, -100, naht + 300, H + 200), (c) => { c.save(); c.translate(zug, 0); before(c); c.restore(); });
  ctx.drawImage(treppenpfosten(), naht + mix(96, -96, k) - 210, -60, 420, 1300);
} });

// ═══ 3.03 · up the stairs two at a time, past the 120 ═══
const ST = (i) => ({ x: 120 + i * 92, y: 930 - i * 66 });
const treppauf = (t, s) => { // how many steps up you are
  const u = lin(s.a - 0.6, s.a + 4.4, t);
  return mix(0.6, 21, u ** 1.12);
};
const treppKam = (t, s) => {
  const p = treppauf(t, s);
  const near = { x: ST(p).x, y: ST(p).y - 200 };
  const out = q4(lin(s.w('starting'), s.w('stingy') + 0.25, t));
  const z = Math.exp(mix(Math.log(1.22), Math.log(0.52), out));
  return { s: z, x: mix(860, 960, out) - z * mix(near.x, 1480, out), y: mix(590, 560, out) - z * mix(near.y, 20, out) };
};
const TREPPFENSTER = poly(2560, -1010, 330, 520);
/** The front door down there in the dark, shut: the door of 3.04 in small. x, y, w = its leaf */
const TUERUNTEN = { x: 2060, y: 487, w: 271 };
const TUERMASS = TUERUNTEN.w / 436; // the leaf in 3.04 is 436 wide
const imDunkeln = (c, a) => { for (const [x, w, b] of [[997, 99, 0.5], [1096, 436, 0.42], [1532, 76, 0.5]]) form(c, poly(x, x === 1096 ? 150 : 20, w, x === 1096 ? 712 : 842), rgba('#1c0d30', b * a)); }; // nobody has let the evening in yet
const kleineTuer = () => art('s3 small door', 760, 900, (c) => {
  c.translate(-960, 0);
  tuerrahmen(c, 0);
  tuerblatt(c);
  imDunkeln(c, 1);
  form(c, poly(1096, 856, 436, 6), '#ffd58a'); form(c, poly(1096, 150, 5, 712), rgba('#ffd58a', 0.9));
}, 1.4);
const putzWand = () => memo('s3 plaster', () => plate(W + 200, H + 200, (x, y) => clamp(0.12 + 0.84 * Math.exp(-((Math.hypot((x - 1720) / 1500, (y - 60) / 1050)) ** 1.5)) + 0.05 * (fbm(x / 70, y / 70) - 0.5)), [[0, '#3a1f4e'], [0.3, '#8f4a62'], [0.58, '#dd8558'], [0.82, '#f9bd74'], [1, '#ffe6ac']], { grain: 0.26, step: 4, seed: 31 }));
function treppe3(ctx, t, s, { door = 1 } = {}) {
  ctx.drawImage(putzWand(), -100, -100);
  const cam = treppKam(t, s);
  const p = treppauf(t, s);
  scaled(ctx, cam.x, cam.y, cam.s, (c) => {
    // the window at the top, the sun stands in it
    halo(c, 2720, -760, 1100, '#ffd58a', 0.6);
    form(c, poly(2530, -1040, 390, 580), HOLZ[2], sh(2500, 0, 2700, 0, HOLZ[0], 0.8));
    form(c, TREPPFENSTER, '#ffe9b4', orb(2640, -640, 260, '#ffffff', 0.7), sh(0, -480, 0, -700, '#ffb866', 0.6));
    form(c, poly(2716, -1010, 16, 520), HOLZ[2]);
    form(c, poly(2560, -780, 330, 14), HOLZ[2]);
    // the numbers lie in the plaster, light from the upper right
    [[100, 4.8], [110, 9.1], [120, 13.4]].forEach(([n, i]) => {
      const { x, y } = ST(i);
      const near = Math.exp(-(((p - i - 0.6) / 2.2) ** 2));
      for (const [d, colour, a] of [[-5, '#5a2a4c', 0.75], [5, '#fff0c8', 0.8], [0, mixHex('#c06a50', '#ffe2a0', step16(near)), 1]]) type(c, String(n), x + d, y - 330 - d, { size: 236, color: colour, a: a * (1 - lin(800, 880, cam.y + cam.s * (y - 330))) });
    });
    // under the stairs it is dark
    const foot = ST(-4);
    const top = ST(44);
    form(c, [[foot.x, foot.y], [top.x, top.y], [top.x, 2400], [foot.x, 2400]], '#26123a', sh(ST(10).x, ST(10).y, ST(10).x + 260, ST(10).y + 380, '#6d3350', 0.75));
    for (let i = -2; i < 40; i += 2) { // boards under the stairs
      const { x, y } = ST(i);
      const sx = cam.x + cam.s * x;
      if (sx > -300 && sx < W + 200) form(c, [[x + 14, y + 74], [x + 170, y - 38], [x + 170, y + 1300], [x + 14, y + 1300]], '#321844', sh(x + 176, 0, x + 60, 0, '#7a3c54', 0.6), sh(0, y + 620, 0, y + 60, '#1c0d30', 0.9));
    }
    // the hall down there, with the front door in it
    if (cam.x + cam.s * 1700 < W && door) {
      const { x, y } = TUERUNTEN;
      form(c, poly(1500, 928, 1800, 400), '#1f0f33', sh(0, 922, 0, 980, '#6d3350', 0.7));
      halo(c, x + 136, y - 40, 520, '#ffb868', 0.42);
      c.drawImage(kleineTuer(), x - 136 * TUERMASS, y - 150 * TUERMASS, 760 * TUERMASS, 900 * TUERMASS);
      halo(c, x + 136, y - 44, 230, '#ffe0a0', 0.55);
      form(c, [[x, 930], [x + 271, 930], [x + 330, 960], [x - 60, 960]], rgba('#ffcf86', 0.34));
    }
    for (let i = -4; i < 42; i += 1) {
      const { x, y } = ST(i);
      const sx = cam.x + cam.s * x;
      if (sx < -160 || sx > W + 160) continue;
      form(c, poly(x, y - 66, 95, 80), '#7a4230', sh(x + 96, 0, x + 30, 0, '#ffc98a', 0.55), sh(0, y + 20, 0, y - 30, '#26123a', 0.8));
      form(c, poly(x - 14, y - 74, 110, 17), '#e0a066', sh(x + 100, 0, x - 10, 0, '#fff0c4', 0.8));
    }
    // you, two at a time
    const cycle = p / 4;
    const hop = Math.abs(Math.sin(2 * Math.PI * cycle + 0.4));
    const { x, y } = ST(p);
    schatten(c, x - 6, y - 66, 400, [-250, -180], (q) => personS(q, 0, 0, 1000, { t, ph: cycle, amp: 1, look: flatLook('#5a2a4c'), hair: 'short' }), 0.42);
    personS(c, x, y - 60 - 26 * hop, 400, { ...WHO.old, t, ph: cycle, amp: 1, bow: 0.1, nod: 0.35, l: 0.3, r: 1 });
    // banister in front of everything
    const rail = (i, up) => [ST(i).x + 40, ST(i).y - up];
    for (let i = -4; i < 42; i += 1) {
      const [bx, by] = rail(i, 60);
      const sx = cam.x + cam.s * bx;
      if (sx < -60 || sx > W + 60) continue;
      form(c, limb([[bx, by + 6], [bx + 2, by - 90], [bx, by - 210]], [7, 12, 7], 14), '#3b1c38', sh(bx + 14, 0, bx - 4, 0, '#ffb878', 0.75));
    }
    form(c, limb([rail(-5, 270), rail(18, 270), rail(43, 270)], [17, 17, 17], 60), '#4a2438', sh(rail(10, 270)[0], rail(10, 270)[1] - 30, rail(10, 270)[0] + 14, rail(10, 270)[1] - 8, '#ffce8e', 0.85));
  });
  // one more baluster, close to the lens
  const move = (cam.x * 0.35) % 1500;
  ctx.drawImage(soft('s3 near rail', 330, 1300, (q) => form(q, limb([[165, -40], [170, 400], [160, 700], [165, 1340]], [54, 92, 50, 66], 60), '#190b2a', sh(290, 0, 170, 0, '#b8604e', 0.7)), 20), 1720 + move * 0.2 - 130 * lin(s.a, s.b, t), -100, 330, 1300);
}

// ═══ 3.04 · the girl comes in and slams the door ═══
const KNALL = (s) => s.w('slams') + 0.2;
const TUERLOCH = [[1096, 150], [1532, 150], [1532, 862], [1096, 862]];
/** What stands around the opening: post, fanlight, ivy */
function tuerrahmen(c, t) {
  pfosten(c, 1046, 20, 862, 98, { tone: 'tag', side: 0.14, r: 0.5 });
  for (let i = 0; i < 5; i += 1) strich(c, 1010, 700 - i * 56, 62, { thick: 5, seed: i + 2 });
  form(c, poly(1532, 20, 76, 842), HOLZ[2], sh(1524, 0, 1600, 0, HOLZ[0], 0.8));
  form(c, poly(1096, 20, 436, 130), HOLZ[2], sh(0, 150, 0, 40, HOLZ[0], 0.7));
  form(c, poly(1112, 40, 404, 82), '#ffdf9c', orb(1300, 80, 260, '#fff8dc', 0.8));
  form(c, poly(1308, 40, 12, 82), HOLZ[2]);
  efeu(c, [[1130, 30], [1180, 110], [1110, 160], [1060, 130], [1010, 210], [1000, 320]], { size: 32, count: 20, t });
}
/** The leaf on its hinge at the right. angle 0 = shut, 1.57 = straight at us. light 0..1 = how far the evening comes in */
function tuerblatt(c, angle = 0, light = 0) {
  const near = Math.sin(angle);
  const free = 1532 - 436 * Math.cos(angle);
  const k = 1 + 0.42 * near;
  const [top, foot] = [516 - 366 * k, 516 + 346 * k];
  const leaf = [[free, top], [1532, 150], [1532, 862], [free, foot]];
  const at2 = (a, b) => { const x = mix(free, 1532, a); const yt = mix(top, 150, a); const yb = mix(foot, 862, a); return [x, mix(yt, yb, b)]; };
  form(c, leaf, mixHex('#2f7a62', '#123c3c', step16(light * 0.55)), sh(free, 0, 1532, 0, '#cfe0a8', 0.4 * (1 - light)), sh(1532, 900, free, 300, '#123c3c', 0.7));
  for (const [a0, a1, b0, b1] of [[0.12, 0.45, 0.08, 0.48], [0.55, 0.88, 0.08, 0.48], [0.12, 0.45, 0.62, 0.92], [0.55, 0.88, 0.62, 0.92]]) form(c, [at2(a0, b0), at2(a1, b0), at2(a1, b1), at2(a0, b1)], '#1d5647', sh(...at2(a1, b1), ...at2(a0, b0), '#a8c890', 0.3));
  form(c, [at2(0.32, 0.53), at2(0.7, 0.53), at2(0.7, 0.58), at2(0.32, 0.58)], '#b9842f', sh(...at2(0.3, 0.5), ...at2(0.7, 0.6), '#fff0b8', 0.8));
  form(c, [at2(0, 0), at2(0.03, 0), at2(0.03, 1), at2(0, 1)], mixHex('#123c3c', '#ffd58a', step16(light)));
  const knob = at2(0.07, 0.56);
  form(c, circlePts(...knob, 17 * k, 30), '#8a5f2a', orb(knob[0] - 6, knob[1] - 6, 17 * k, '#ffe9b4', 0.95));
}
const tuerKam = (t, s) => { const hit = KNALL(s); return { x: mix(-24, 26, share(s, t)), y: t > hit ? 13 * ring(t - hit, 7, 9) : 0, z: mix(1.02, 1.07, share(s, t)) }; };
/** auf 0..1 = how far the door may be open · raum 0 = only door, light and girl, without the hall around them · dunkel 0..1 = the door still stands in the dark */
function straftuer(ctx, t, s, { auf = 1, raum = 1, dunkel = 0 } = {}) {
  const hit = KNALL(s);
  const shut = t < hit ? (lin(hit - 0.42, hit, t)) ** 2.4 : 1;
  const angle = auf * mix(1.72, 0, shut) + (t > hit ? 0.05 * Math.abs(ring(t - hit, 5, 7)) : 0.02 * auf * osc(t, 1));
  const light = clamp(Math.sin(Math.min(angle, 1.57)) * 1.08);
  const jolt = t > hit ? ring(t - hit, 7, 9) : 0;
  const cam = tuerKam(t, s);
  layer(ctx, cam, 0.9, (c) => {
    if (raum) {
      c.drawImage(memo('s3 slam wall', () => plate(W + 200, 1000, (x, y) => clamp(0.1 + 0.62 * Math.exp(-((Math.hypot((x - 1400) / 860, (y - 480) / 640)) ** 1.6)) + (Math.floor(x / 88) % 2 ? 0.016 : 0)), [[0, '#241542'], [0.3, '#6d3a62'], [0.6, '#c4694e'], [1, '#f6ae68']], { grain: 0.26, seed: 41 })), -100, -100);
      c.drawImage(memo('s3 slam floor', () => plate(W + 200, 330, (x, y) => clamp(0.14 + 0.5 * Math.exp(-((Math.hypot((x - 1300) / 760, (y - 20) / 230)) ** 1.5)) + (Math.abs((((x - 1414) / (1 + y / 260)) / 150 + 40) % 1 - 0.5) > 0.488 ? -0.1 : 0)), [[0, '#241236'], [0.45, '#7d3f42'], [1, '#eba05e']], { grain: 0.24, seed: 42 })), -100, 850);
      form(c, poly(-100, 818, W + 200, 36), '#5a2c50', sh(1300, 812, 1300, 836, '#ffbe7a', 0.45));
    }
    // wedge of evening on the floor, it closes with the door
    if (light > 0.01) {
      c.save();
      c.globalAlpha *= clamp(light * 3);
      const reach = 1300 * light;
      form(c, [[1100, 860], [1530, 860], [1530 - reach * 0.3, 1200], [1100 - reach, 1200]], rgba('#ffd083', 0.86), sh(1300, 850, 900, 1130, '#fff0c0', 0.65), sh(500, 1200, 900, 1000, '#e08a4e', 0.5));
      c.restore();
    }
    // outside: the street in the evening sun
    form(c, TUERLOCH, '#ffcf86', orb(1300, 430, 420, '#fff6d6', 0.95), sh(0, 880, 0, 560, '#e98a54', 0.8));
    form(c, [[1096, 620], [1180, 560], [1180, 500], [1250, 470], [1320, 510], [1320, 580], [1420, 540], [1532, 600], [1532, 760], [1096, 740]], '#d9805a', sh(1300, 470, 1300, 640, '#ffd9a0', 0.6));
    form(c, [[1096, 742], [1532, 716], [1532, 862], [1096, 862]], '#f3a867', sh(1300, 700, 1300, 850, '#ffe2a6', 0.6));
    for (const [tx, ty, tr] of [[1150, 640, 60], [1470, 620, 78]]) form(c, circlePts(tx, ty, tr, 40), '#7a8a4a', orb(tx + 14, ty - 26, tr, '#ffe6a0', 0.7), sh(tx - tr, ty + tr, tx, ty, '#3a4a3c', 0.7));
  });
  layer(ctx, cam, 1, (c) => {
    const enter = lin(s.a - 0.4, hit - 0.1, t);
    const drin = s2(lin(s.a - 0.1, s.a + 0.6, t)); // over the threshold
    const x = mix(1330, 832, 1 - (1 - enter) ** 1.35);
    const walked = (1330 - x) / (0.62 * 520);
    const stand = s2(lin(hit - 0.3, hit + 0.12, t));
    const fling = lin(hit - 0.5, hit - 0.1, t) * (1 - s2(lin(hit + 0.1, hit + 0.55, t)));
    const zorn = { ...POSE3.steht, lean: -0.13, head: -0.2 - 0.05 * Math.sin(t * 2), aN: [[-54, -96], [-34, 30]], aF: [[60, -100], [74, 26]], lN: [[24, 196], [-26, 384]], lF: [[44, 196], [70, 384]] };
    let pose = posen(geht(walked, 1), zorn, stand);
    pose = posen(pose, { ...pose, aN: [[-150, -200], [-290, -230]] }, s2(clamp(fling * 1.6)));
    const [y, h] = [mix(866, 946, drin), mix(478, 520, drin)];
    const sie = (q) => {
      schatten(q, x + 6, y, h, [-300 - 200 * light, 90], (g) => maedchen(g, 0, -430, 1000, pose, { t, flip: true, flat: '#2a1038' }), 0.45);
      maedchen(q, x, y - 0.43 * h - 6 * Math.max(0, jolt), h, pose, { t, flip: true, l: 0.55 + 0.45 * light, r: 0.35, top: 0.7 * Math.abs(jolt) });
    };
    tuerrahmen(c, t + 3 * Math.abs(jolt));
    if (auf < 0.98) { if (drin < 0.4) fenster(c, poly(1096, 150, 436, 720), sie); else sie(c); } // as long as the leaf swings she stands behind it
    tuerblatt(c, angle, light);
    if (dunkel > 0) imDunkeln(c, dunkel);
    // dust from the lintel
    if (t > hit) { const random = prng(12); for (let i = 0; i < 34; i += 1) { const age = t - hit - random() * 0.25; const [dx, v] = [1060 + random() * 520, 60 + random() * 170]; if (age > 0) form(c, circlePts(dx + 22 * Math.sin(age * 3 + i), 150 + v * age + 200 * age * age * random(), 2 + 4 * random(), 10), rgba('#ffe6b8', 0.8 * (1 - lin(0.5, 1.6, age)))); } }
    if (auf >= 0.98) sie(c);
  });
  if (!raum) return;
  // hats on their hooks, right before us
  layer(ctx, cam, 1.35, (c) => {
    form(c, poly(-140, 206, 860, 58), '#3a1c34', sh(740, 0, 200, 0, '#d8894e', 0.9));
    const fly = (delay, high) => { const v = t - hit - delay; if (v < 0) return 0; const T1 = 0.62; if (v < T1) return high * 4 * (v / T1) * (1 - v / T1); const w = v - T1; return w < 0.3 ? high * 0.16 * 4 * (w / 0.3) * (1 - w / 0.3) : 0; };
    const items = [[40, 470, ['#5a3a78', '#ffc58c', '#1f1138'], 1, 0.03, 190], [330, 520, ['#3a4a7a', '#ffd0a0', '#151a40'], 0, 0, 240], [612, 400, ['#6a4030', '#ffcf98', '#25122a'], 0, 0.06, 210]];
    items.forEach(([hx, w, colours, kind, delay, high], i) => {
      const up = fly(delay, high);
      form(c, limb([[hx, 250], [hx + 2, 300], [hx + 30, 322], [hx + 52, 296]], [9, 9, 8, 6]), '#d8a45c', sh(hx + 40, 0, hx - 4, 0, '#fff0b8', 0.7));
      hut(c, hx + 24 + up * 0.12, 366 - up + (kind ? 40 : 0) + 3 * osc(t, 1, i), w, { colours, kind, rot: -0.12 + (up / high) * 0.34 * (i % 2 ? 1 : -1) + 0.012 * Math.sin(t * 1.7 + i), band: i === 2 ? '#f2cf8a' : '#c9b8e0' });
    });
  });
}

/** Down to the front door. It opens, and the evening lights the hall */
const hinunterZurTuer = (next) => ({ k: 'fn', lead: 0.5, dur: 1.25, fn(ctx, u, before, after, t, s) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const [a, b] = [treppKam(t, s), tuerKam(t, next.s)];
  const from = { x: a.x + a.s * TUERUNTEN.x, y: a.y + a.s * TUERUNTEN.y, w: a.s * TUERUNTEN.w };
  const to = { x: W / 2 + b.z * (1096 - W / 2 - b.x), y: H / 2 + b.z * (150 - H / 2 - b.y), w: b.z * 436 };
  const big = to.w / from.w;
  const cam = zoomTo({ s: 1, x: 0, y: 0 }, { s: big, x: to.x - big * from.x, y: to.y - big * from.y }, q4(lin(0, 0.9, u)));
  scaled(ctx, cam.x, cam.y, cam.s, (c) => before(c));
  const m = cam.s / big; // the new picture hangs on its door
  const [mx, my] = [cam.x + cam.s * from.x - m * to.x, cam.y + cam.s * from.y - m * to.y];
  const hell = s2(lin(0.6, 0.92, u));
  if (hell > 0) { ctx.save(); ctx.globalAlpha *= hell; scaled(ctx, mx, my, m, (c) => after(c)); ctx.restore(); }
  const auf = q4(lin(0.34, 0.8, u));
  const eigen = 1 - s2(lin(0.92, 0.99, u)); // by now the same door stands in the new picture
  const tuer = (q) => scaled(q, mx, my, m, (c) => straftuer(c, t, next.s, { auf, raum: 0, dunkel: 1 - s2(lin(0, 0.3, auf)) }));
  if (eigen < 1) einStueck(ctx, tuer, { a: eigen }); else if (auf > 0) tuer(ctx);
} });

// ═══ 3.05 · the house, cut open: everything about the door is worked out. It slams. ═══
const RAUM = { x: 470, w: 1010, floor: [858, 656, 454, 252], h: 190 };
const FLURRAUM = poly(RAUM.x, RAUM.floor[0] - RAUM.h, RAUM.w, RAUM.h);
/** The stairwell on the second floor, open to us: the wall of 3.06 hangs in it from the start */
const AUGE2 = [1186, RAUM.floor[2] - RAUM.h, 294, RAUM.h - 7];
const hausKam = (t, s) => { const hit = KRACH(s); const shake = t > hit ? 7 * ring(t - hit, 8, 7) : 0; return { x: shake + 10, y: shake * 0.6 + 34, z: mix(1.1, 1.17, share(s, t)) }; };
const hausSchnitt = () => art('s3 house', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => clamp(0.1 + 0.62 * (y / 1100) ** 1.6 + 0.24 * Math.exp(-((Math.hypot(x - 1900, y - 980) / 700) ** 2))), [[0, '#141a4e'], [0.4, '#4a3a7e'], [0.7, '#c06a72'], [1, '#ffbf7c']], { grain: 0.24, seed: 51 }), -100, -100);
  // neighbours, low and dark
  for (const [x, y, w, roof] of [[-120, 520, 330, 90], [200, 640, 210, 70], [1590, 560, 260, 80], [1840, 470, 260, 100]]) form(c, [[x, y], [x + w / 2, y - roof], [x + w, y], [x + w, 1200], [x, 1200]], '#2a2358', sh(x + w + 20, y, x + w * 0.4, y + 200, '#c8707a', 0.55));
  for (const [x, y, r] of [[366, 846, 74], [1580, 838, 86], [1700, 868, 60]]) { form(c, poly(x - 8, y, 16, 200), '#2a1a3a'); form(c, circlePts(x, y - 30, r, 40), '#3f4a5e', orb(x + 20, y - 70, r, '#f3b27c', 0.6)); }
  const { x, w, floor, h } = RAUM;
  form(c, [[x - 76, 112], [x + w / 2, -70], [x + w + 76, 112]], '#6d3a4a', sh(x + w + 90, 100, x + w * 0.4, -20, '#ffb27a', 0.75));
  form(c, poly(x - 40, 60, w + 80, 846), '#8a5146', sh(x + w + 60, 0, x + w - 60, 0, '#ffc78c', 0.8), sh(x - 60, 0, x + 40, 0, '#3a1f40', 0.7));
  form(c, poly(-120, 890, W + 240, 260), '#3a2048', sh(1500, 880, 1500, 960, '#f0955e', 0.6));
  const walls = [['#5a2c50', '#ffb66e'], ['#2f5a5e', '#ffe0a0'], ['#4a3a78', '#ffc98a'], ['#6a3f3a', '#ffd08a']];
  floor.forEach((fy, i) => {
    form(c, poly(x, fy - h, w, h), walls[i][0], orb(x + w * [0.62, 0.36, 0.6, 0.3][i], fy - h * 0.7, 470, walls[i][1], 0.72, 1.3));
    if (i < 3) { // the stairwell at the right, warm light on every floor
      form(c, poly(AUGE2[0], fy - h, AUGE2[2], h), '#7a3a50', orb(AUGE2[0] + 90, fy - h * 0.6, 250, '#f4b068', 0.85, 1.2));
      if (i === 2) c.drawImage(treppenhausWand(), 282, 100, 1738, 1080, ...AUGE2);
      form(c, poly(AUGE2[0] - 14, fy - h, 14, h), '#c98552', sh(AUGE2[0] - 16, 0, AUGE2[0] - 2, 0, '#ffe2ac', 0.7));
    }
    form(c, poly(x, fy - 7, w, 14), '#e0a066', sh(0, fy - 8, 0, fy + 8, '#ffe2ac', 0.7));
  });
});
function regal(c, x, y, w, n, jump, t) { // shelf with cups
  form(c, poly(x, y, w, 9), '#5a3020', sh(0, y - 2, 0, y + 8, '#ffc98a', 0.6));
  for (let i = 0; i < n; i += 1) {
    const hop = Math.abs(jump(i * 0.045)) * 26;
    const cx = x + 26 + (i * (w - 52)) / (n - 1);
    c.save();
    c.translate(cx, y - hop);
    c.rotate(hop * 0.012 * (i % 2 ? 1 : -1));
    form(c, [[-14, -26], [14, -26], [11, 0], [-11, 0]], ['#d8e2ee', '#e0a066', '#8fb4c8'][i % 3], sh(-14, 0, 8, 0, '#ffffff', 0.7));
    form(c, limb([[12, -20], [23, -15], [11, -6]], [3, 3, 3], 10), ['#d8e2ee', '#e0a066', '#8fb4c8'][i % 3]);
    c.restore();
  }
}
const KRACH = (s) => s.w('slam', 1) + 0.02;
function hausInnen(ctx, t, s, { cyan = 1 } = {}) {
  const hit = KRACH(s);
  const { x, w, floor, h } = RAUM;
  const wave = (floorIndex) => t - hit - floorIndex * 0.13;
  const jump = (i) => (lag) => ring(Math.max(0, wave(i) - lag), 3.1, 4.6);
  layer(ctx, hausKam(t, s), 1, (c) => {
    c.drawImage(hausSchnitt(), -100, -100);
    // stairs run up through all floors at the right
    for (let i = 0; i < 3; i += 1) for (let k = 0; k < 9; k += 1) form(c, poly(x + w - 330 + k * 26, floor[i] - 8 - (k + 1) * 21.4, 27 + (8 - k) * 0, 14), '#c98552', sh(0, floor[i] - 24 - k * 22, 0, floor[i] - 4 - k * 22, '#ffe2ac', 0.6));
    // attic: a bed under the round window
    form(c, circlePts(x + 600, floor[3] - 128, 42, 40), '#8a4a5a');
    form(c, circlePts(x + 600, floor[3] - 128, 34, 40), '#ffcf92', orb(x + 606, floor[3] - 136, 34, '#fff4d0', 0.8));
    const bed = 7 * Math.abs(jump(3)(0));
    form(c, poly(x + 360, floor[3] - 44 - bed, 190, 26), '#e5702d', sh(0, floor[3] - 48, 0, floor[3] - 20, '#ffcfa0', 0.6));
    form(c, poly(x + 352, floor[3] - 60 - bed, 10, 56), '#5a3020');
    form(c, poly(x + 548, floor[3] - 44 - bed, 8, 40), '#5a3020');
    form(c, (q) => blob(q, [[x + 366, floor[3] - 44 - bed], [x + 370, floor[3] - 66 - bed], [x + 410, floor[3] - 62 - bed], [x + 414, floor[3] - 44 - bed]]), P.paper);
    // second floor: the father practises
    regal(c, x + 90, floor[2] - 112, 190, 5, jump(2), t);
    personS(c, x + 470, floor[2] - 6 - 12 * Math.abs(jump(2)(0.02)), 152, { ...WHO.father, t, arms: 'open', act: 0.9, nod: 0.2 });
    trompete(c, x + 540, floor[2] - 122 - 12 * Math.abs(jump(2)(0.02)), 118, { rot: -0.12 });
    // first floor: your chair and your shelf
    regal(c, x + 60, floor[1] - 124, 220, 6, jump(1), t);
    form(c, rrPts(x + 150, floor[1] - 108, 34, 96, 12), '#b9842f', sh(x + 190, 0, x + 150, 0, '#ffe29a', 0.6));
    form(c, rrPts(x + 160, floor[1] - 58, 110, 48, 14), '#c9932f', sh(x + 270, floor[1] - 60, x + 180, floor[1] - 20, '#ffe29a', 0.7));
    // lamps swing on every floor
    [[0, 300], [1, 372], [2, 330], [3, 230]].forEach(([i, lx]) => {
      const a = 0.5 * jump(i)(0.02) + 0.03 * Math.sin(t * 1.3 + i);
      const [px, py] = [x + lx, floor[i] - h + 4];
      const [qx, qy] = [px + 52 * Math.sin(a), py + 52 * Math.cos(a)];
      c.save();
      Object.assign(c, { strokeStyle: '#2a1430', lineWidth: 3 });
      c.beginPath(); c.moveTo(px, py); c.lineTo(qx, qy); c.stroke();
      c.restore();
      halo(c, qx, qy + 10, 130, P.amber, 0.7);
      form(c, [[qx - 9, qy - 6], [qx + 9, qy - 6], [qx + 22, qy + 14], [qx - 22, qy + 14]], '#ffdf98', sh(qx + 24, 0, qx - 8, 0, '#fffbe2', 0.7));
    });
    // ground floor: the door, seen from the front, swinging shut as calculated
    const [dx, dy, dw, dh] = [x + 130, floor[0] - 158, 104, 150];
    const swing = mix(1.15, 0.52, s2(lin(s.a - 0.2, s.w('doors'), t)));
    const angle = t < hit ? swing * (1 - lin(hit - 0.2, hit, t) ** 2.2) : 0.0;
    form(c, poly(dx - 14, dy - 14, dw + 28, dh + 14), HOLZ[0], sh(dx + dw + 14, 0, dx + 30, 0, HOLZ[1], 0.8));
    form(c, poly(dx, dy, dw, dh), '#ffcf86', orb(dx + 60, dy + 50, 100, '#fff6d6', 0.8));
    const free = dx + dw * Math.cos(angle);
    const kk = 1 + 0.2 * Math.sin(angle);
    form(c, [[dx, dy], [free, dy + dh / 2 - (dh / 2) * kk], [free, dy + dh / 2 + (dh / 2) * kk], [dx, dy + dh]], '#2f7a62', sh(dx, dy, free, dy + dh, '#a8d090', 0.5));
    form(c, circlePts(mix(dx, free, 0.9), dy + dh * 0.55, 5, 16), P.g2);
    // once the door is shut she stamps off, up the stairs
    const weg = lin(hit + 0.36, hit + 1.5, t);
    maedchen(c, x + 352 + 330 * weg, floor[0] - 8 - 0.43 * 128, 128, weg > 0 ? geht((330 * weg) / (0.62 * 128), Math.min(1, weg * 8)) : POSE3.steht, { t, l: 0.6 });
    // the machine has worked it all out
    const on = cyan * s2(lin(s.w('superintelligence') - 0.7, s.w('superintelligence'), t)) * (1 - 0.86 * s2(lin(hit, hit + 0.35, t)));
    if (on > 0.01) {
      c.save();
      c.globalAlpha *= on;
      halo(c, dx + 60, dy + 70, 300, P.c2, 0.5);
      c.strokeStyle = P.c1;
      c.lineWidth = 3.4;
      const draw = s2(lin(s.w('superintelligence') - 0.6, s.w('superintelligence') + 0.5, t));
      for (const r of [dw, dw + 46, dw + 92]) { c.beginPath(); c.arc(dx, dy + dh, r, -1.35, -1.35 + 1.35 * draw); c.stroke(); }
      for (const [x1, y1, x2, y2] of [[dx, dy + dh, dx + 250, dy + dh], [dx, dy + dh, dx + 250 * Math.cos(-angle * 0.9), dy + dh + 250 * Math.sin(-angle * 0.9)], [dx - 60, dy - 36, dx - 60, dy + dh], [dx - 60, dy - 36, dx + dw + 150, dy - 36]]) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(mix(x1, x2, draw), mix(y1, y2, draw)); c.stroke(); }
      c.restore();
      // what it has measured stands outside on the dusk, on a wire from the door
      const shown = (i) => s2(lin(s.w('superintelligence') + i * 0.24, s.w('superintelligence') + 0.3 + i * 0.24, t)) * on;
      c.save();
      c.globalAlpha *= on;
      c.strokeStyle = P.c1;
      c.lineWidth = 3;
      c.beginPath(); c.moveTo(dx - 60, dy + 40); c.lineTo(mix(dx - 60, 420, draw), dy + 40); c.stroke();
      c.restore();
      [['ANGLE', 0], ['DRAFT', 1], ['DAMPER', 2]].forEach(([label, i]) => {
        const y = 640 + i * 62;
        form(c, rrPts(184, y - 40, 236, 52, 10), rgba('#07263f', 0.82 * shown(i)), sh(174, 0, 360, 0, P.c3, 0.4 * shown(i)));
        type(c, label, 202, y - 5, { size: 28, font: 'sans', weight: 700, sp: 3, color: P.c1, a: shown(i) });
        haken(c, 390, y - 14, 32, shown(i), rgba(P.c0, 1));
      });
    }
    // SLAM goes up through every floor and gets quieter
    [212, 158, 116, 82].forEach((size, i) => {
      const v = wave(i);
      if (v <= 0) return;
      const a = s2(lin(0, 0.09, v)) * (1 - 0.35 * lin(0.5, 1.3, v));
      const pop = 1 + 0.16 * Math.exp(-v * 7) + 0.03 * ring(v, 4, 4);
      scaled(c, x + 616 - i * 14, floor[i] - 16 - [0, 14, 22, 24][i], pop, (q) => {
        type(q, 'SLAM', 6, 7, { size, align: 'center', color: '#2a1030', a: 0.6 * a });
        type(q, 'SLAM', 0, 0, { size, align: 'center', color: [P.g0, P.g1, '#fbd68a', '#f0bf78'][i], a });
      });
    });
    if (t > hit) for (let i = 0; i < 3; i += 1) { // the shock
      const v = (t - hit - i * 0.09) / 0.8;
      if (v <= 0 || v >= 1) continue;
      c.save();
      c.strokeStyle = rgba(P.g0, 0.7 * (1 - v));
      c.lineWidth = 12 * (1 - v) + 2;
      c.beginPath(); c.arc(dx + 60, dy + 80, 60 + 900 * v, 0, 7); c.stroke();
      c.restore();
    }
  });
}

// ═══ 3.06 to 3.08 · unbearable: she hangs over the banister, her shadow dies on stage ═══
const treppenhausWand = () => art('s3 stairwell', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => clamp(0.05 + 0.9 * Math.exp(-((Math.hypot((x - 800) / 900, (y - 520) / 700)) ** 2.1)) + 0.05 * (fbm(x / 60, y / 60) - 0.5)), [[0, '#1c1036'], [0.25, '#5a2a58'], [0.52, '#c0664c'], [0.78, '#f4b068'], [1, '#ffe6a8']], { grain: 0.26, step: 4, seed: 61 }), -100, -100);
  // three storeys: landings with small doors, they give the shadow its size
  for (const [y, xs] of [[262, [96, 1130]], [552, [150, 1080]], [846, [70]]]) {
    form(c, poly(-100, y, 1330, 17), '#6d3350', sh(500, y - 6, 500, y + 12, '#ffd08a', 0.7));
    form(c, poly(-100, y + 17, 1330, 22), rgba('#3a1838', 0.35));
    for (const x of xs) {
      form(c, poly(x - 8, y - 150, 92, 150), '#6d3a34', sh(x + 90, 0, x + 40, 0, '#ffc98a', 0.7));
      form(c, poly(x, y - 142, 76, 142), '#3f5a56', sh(x + 80, y - 140, x, y - 20, '#cfd8a0', 0.45));
      form(c, circlePts(x + 14, y - 70, 5, 12), P.g2);
    }
    for (let i = 0; i < 27; i += 1) { const bx = -90 + i * 49; form(c, poly(bx, y - 62, 5, 62), '#5a2a48', sh(bx + 6, 0, bx, 0, '#ffc98a', 0.5)); }
    form(c, poly(-100, y - 70, 1330, 10), '#6d3350', sh(500, y - 74, 500, y - 60, '#ffd8a0', 0.7));
  }
});
/** The dying heroine as a flat shadow: feet around x, y, h = height. sink 0..1 = her knees give way, belly 0..1 = one hand on her stomach */
function heldin(c, x, y, h, { t = 0, sink = 0, belly = 0, colour = '#4a2150' } = {}) {
  scaled(c, x, y, h / 1000, (q) => {
    const sway = 14 * Math.sin(t * 1.5) + 8 * Math.sin(t * 2.7);
    const drop = sink * 250;
    const hip = [-20 + sway * 0.5, -470 + drop];
    const chest = [-86 + sway - sink * 40, -716 + drop * 1.12];
    const head = [-176 + sway * 1.3 - sink * 66, -850 + drop * 1.26 + 16 * Math.sin(t * 1.5)];
    // gown with a train
    form(q, (z) => blob(z, [[hip[0] - 66, hip[1] - 30], [hip[0] + 70, hip[1] - 24], [150 + sink * 60, -250 + drop * 0.5], [260 + sink * 80, -70], [470 + sink * 70, -16], [560, 12], [200, 16], [-160, 14], [-240 - sink * 40, -10], [-150, -200 + drop * 0.4]]), colour);
    form(q, limb([hip, [mix(hip[0], chest[0], 0.5) + 16, mix(hip[1], chest[1], 0.5)], chest], [64, 50, 74], 30), colour);
    form(q, limb([chest, [mix(chest[0], head[0], 0.5) - 6, mix(chest[1], head[1], 0.5)], head], [44, 25, 26], 20), colour);
    // the profile looks up, hair falls back
    form(q, (z) => blob(z, [[head[0] - 66, head[1] - 10], [head[0] - 38, head[1] - 60], [head[0] + 20, head[1] - 66], [head[0] + 60, head[1] - 20], [head[0] + 46, head[1] + 38], [head[0] - 10, head[1] + 56], [head[0] - 56, head[1] + 34]]), colour);
    for (const [dx, dy, r] of [[62, 6, 44], [48, 52, 46], [82, 62, 40], [30, -48, 44], [92, 116, 34], [74, -36, 36]]) form(q, circlePts(head[0] + dx + sway * 0.3, head[1] + dy, r, 30), colour);
    // back of the hand on the forehead
    const wrist = [head[0] - 74, head[1] - 74];
    form(q, limb([[chest[0] - 20, chest[1] - 34], [chest[0] - 172, chest[1] - 110 + sink * 30], wrist, [head[0] - 20, head[1] - 84]], [32, 24, 17, 20], 40), colour);
    // the other arm: thrown out, or on her stomach
    const outE = [chest[0] + 190, chest[1] - 26 + 12 * Math.sin(t * 1.9)];
    const outH = [chest[0] + 370, chest[1] - 120 + 26 * Math.sin(t * 1.9)];
    const inE = [chest[0] + 176, chest[1] + 130];
    const inH = [hip[0] + 6, hip[1] - 60];
    const [e, w] = [[mix(outE[0], inE[0], belly), mix(outE[1], inE[1], belly)], [mix(outH[0], inH[0], belly), mix(outH[1], inH[1], belly)]];
    form(q, limb([[chest[0] + 40, chest[1] - 20], e, w], [31, 23, 17], 40), colour);
    for (const a of [-0.7, -0.35, 0, 0.35]) form(q, limb([w, [w[0] + 46 * Math.cos(a - 0.5 + belly * 3.2), w[1] + 46 * Math.sin(a - 0.5 + belly * 3.2)]], [11, 7], 8), colour);
  });
}
const DINNER = (t, s) => { // where the note hangs
  const u = spring(Math.max(0, t - s.w('dinner') + 1.2), 0.48, 3);
  const swing = 0.1 * ring(Math.max(0, t - s.w('dinner') + 0.7), 0.55, 0.9);
  return { x: 1210, y: mix(-330, 214, u), rot: swing };
};
const dinnerEcken = (t, s) => { const { x, y, rot } = DINNER(t, s); return [[-190, 0], [190, 0], [190, 218], [-190, 218]].map(([a, b]) => [x + a * Math.cos(rot) - b * Math.sin(rot), y + a * Math.sin(rot) + b * Math.cos(rot)]); };
function dinnerZettel(c, t, s) {
  const { x, y, rot } = DINNER(t, s);
  if (y < -320) return;
  c.save();
  Object.assign(c, { strokeStyle: '#f3e6c6', lineWidth: 5 });
  c.beginPath(); c.moveTo(x + 10, -80); c.lineTo(x, y + 8); c.stroke();
  c.translate(x, y);
  c.rotate(rot);
  form(c, poly(-176, 18, 380, 218), rgba('#2a1030', 0.4));
  form(c, poly(-190, 0, 380, 218), P.paper, sh(200, -10, -60, 120, '#fffaf0', 0.8), sh(-200, 230, 60, 90, '#b98a7a', 0.55));
  type(c, 'DINNER', 0, 98, { size: 92, align: 'center', color: '#3a1f4e' });
  type(c, '10 MIN', 0, 176, { size: 62, align: 'center', color: '#a8562e' });
  form(c, circlePts(0, 10, 11, 20), P.g3, orb(-3, 7, 11, P.g0, 0.9));
  c.restore();
}
function unertraeglich(ctx, t, s) {
  const cam = { x: mix(-20, 18, share(s, t)), y: mix(16, -8, share(s, t)), z: mix(1.0, 1.06, s2(share(s, t))) };
  const hungry = s2(lin(s.r('3.07') + 0.1, s.w('starving') + 0.65, t));
  layer(ctx, cam, 0.75, (c) => {
    c.drawImage(treppenhausWand(), -100, -100);
    c.save();
    c.globalCompositeOperation = 'darken'; // the parts of the shadow may overlap
    heldin(c, 700, 862, 850, { t, sink: hungry * 0.86 + 0.1 * Math.sin(t * 1.1) * (1 - hungry), belly: s2(lin(s.w('starving'), s.w('starving') + 0.5, t)) });
    c.restore();
  });
  layer(ctx, cam, 1, (c) => {
    dinnerZettel(c, t, s);
    // the upper landing with its banister, she hangs over it like washing
    const rail = [[1290, 640], [1600, 622], [2060, 600]];
    for (let i = 0; i < 9; i += 1) { const bx = 1330 + i * 92; form(c, limb([[bx, 646 - i * 4], [bx + 2, 760], [bx, 990]], [10, 17, 11], 24), '#4a2038', sh(bx - 16, 0, bx + 6, 0, '#ffb878', 0.8)); }
    form(c, [[1230, 960], [2100, 930], [2100, 1200], [1230, 1200]], '#35163a', sh(1400, 940, 1400, 1010, '#e88f5a', 0.75));
    const look = s2(lin(s.w('dinner') - 0.35, s.w('dinner') + 0.25, t));
    const groan = Math.sin(t * 1.5);
    const pose = posen({ ...POSE3.haengt, aN: [[196, 176], [180 + 16 * groan, 344]], aF: [[236, 158], [262 + 20 * groan, 330]], head: 0.55 + 0.09 * groan }, { ...POSE3.haengt, head: -0.5, aN: [[210, 150], [240, 320]] }, look);
    form(c, limb(rail, [23, 23, 23], 50), '#6d3040', sh(1500, 600, 1500, 640, '#ffd49a', 0.9));
    maedchen(c, 1530, 566 + 5 * groan, 560, pose, { t, flip: true, l: 0.25, r: 1, top: 0.4 });
  });
  layer(ctx, cam, 1.5, (c) => c.drawImage(soft('s3 lamp near', 520, 460, (q) => {
    form(q, [[120, 100], [400, 100], [500, 460], [20, 460]], '#5a2438', sh(0, 90, 0, 250, '#ffbf70', 0.95));
  }, 16), 1560, 850, 520, 460));
}

// ═══ 3.09 · the word in the dictionary, a page as large as a square ═══
const SEITE = { a: 1.02, b: -0.13, c: -0.34, d: 0.9, e: 420, f: 208 }; // page → picture
const aufSeite = (x, y) => [SEITE.a * x + SEITE.c * y + SEITE.e, SEITE.b * x + SEITE.d * y + SEITE.f];
const buchseite = () => art('s3 dictionary', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => clamp(0.3 + 0.62 * Math.exp(-((Math.hypot((x - 1700) / 1500, (y - 260) / 1000)) ** 1.8)) + 0.03 * (fbm(x / 50, y / 90) - 0.5)), [[0, '#6d4a68'], [0.3, '#c99a86'], [0.6, '#efdcb8'], [1, '#fff8e2']], { grain: 0.2, step: 4, seed: 71 }), -100, -100);
  c.transform(SEITE.a, SEITE.b, SEITE.c, SEITE.d, SEITE.e, SEITE.f);
  const ink = '#33224c';
  type(c, 'STARVING', -170, 130, { size: 210, color: ink });
  type(c, '/ STAR · VING /   ADJECTIVE', 760, 118, { size: 40, font: 'sans', weight: 600, sp: 3, color: '#8a6a72' });
  form(c, poly(-420, 172, 2700, 7), '#b08a80');
  // the entries before and after it, too small to read
  const random = prng(33);
  for (const [bx, by, rows] of [[1330, 320, 9], [1330, 760, 6], [-560, 240, 14], [-170, -190, 3], [900, -190, 3]]) for (let i = 0; i < rows; i += 1) form(c, poly(bx, by + i * 44, 250 + random() * 260, 11), rgba('#7a5a68', 0.42));
});
const LINSE = [[190, 372, 214], [706, 372, 214]]; // on the page
function woerterbuch(ctx, t, s) {
  const seen = s2(lin(s.w('old enough') - 0.45, s.w('remember') + 0.25, t));
  const u = share(s, t);
  layer(ctx, { x: mix(-26, 26, u), y: mix(12, -10, u), z: mix(1.02, 1.08, u) }, 1, (c) => {
    c.drawImage(buchseite(), -100, -100);
    const slide = (1 - xo(lin(s.w('old enough') - 0.75, s.w('remember') + 0.35, t))) * 1500;
    const onPage = (draw) => { c.save(); c.transform(SEITE.a, SEITE.b, SEITE.c, SEITE.d, SEITE.e, SEITE.f); draw(c); c.restore(); };
    onPage((q) => {
      type(q, '1', -190, 408, { size: 150, color: rgba('#7a5a68', 0.4) });
      type(q, 'NOTHING', 190, 360, { size: 104, align: 'center', color: rgba('#7a5a68', 0.34) });
      type(q, 'TO EAT', 706, 360, { size: 104, align: 'center', color: rgba('#7a5a68', 0.34) });
      type(q, '2', -190, 752, { size: 150, color: '#33224c' });
      type(q, 'TEN MINUTES TO DINNER', 40, 728, { size: 102, color: '#33224c' });
    });
    // your glasses, large as a bridge, lie over the first meaning
    const eye = ([lx, ly, r], k = 1) => circlePts(lx, ly, r * k, 80).map(([x, y]) => aufSeite(x - slide, y));
    const bow = (pts, w, col, ...steps) => form(c, limb(pts, pts.map(() => w), 50), col, ...steps);
    const shadow = (pts) => pts.map(([x, y]) => [x - 46, y + 40]);
    for (const lens of LINSE) form(c, (q) => { for (const k of [1.09, 0.98]) { trace(q, k > 1 ? shadow(eye(lens, k)) : shadow(eye(lens, k)).reverse()); } }, rgba('#4a2448', 0.38));
    LINSE.forEach((lens, side) => {
      const ring1 = eye(lens);
      const mid = aufSeite(lens[0] - slide, lens[1]);
      fenster(c, ring1, (q) => {
        form(q, ring1, '#2b2a68', orb(mid[0] + 60, mid[1] - 90, 330, '#6a5aa8', 0.75), sh(mid[0] - 260, mid[1] + 260, mid[0], mid[1], '#0f1240', 0.8));
        q.save();
        q.transform(SEITE.a, SEITE.b, SEITE.c, SEITE.d, SEITE.e, SEITE.f);
        type(q, side ? 'TO EAT' : 'NOTHING', lens[0], 330, { size: 104, align: 'center', color: '#f6dca8', a: 0.25 + 0.75 * seen });
        q.restore();
        // the people of back then, with their empty spoons
        for (let i = 0; i < 5; i += 1) {
          const [px, py] = aufSeite(lens[0] - 156 + i * 78, lens[1] + 160 - (i % 2) * 24);
          const tall = 128 + (i % 3) * 12;
          const look = dress([['#5a5a86', '#b0a8d8', '#2c2c5c'], ['#6a4a76', '#c09ac8', '#34204a'], ['#4a5a7a', '#9ab0d0', '#22304e']][(i + side) % 3], ['tan', 'deep', 'light'][(i * 2 + side) % 3], { hair: '#171232' });
          q.save();
          q.globalAlpha *= seen;
          const wer = art(`s3 back then ${side} ${i}`, tall, Math.ceil(tall * 1.2), (a) => personF(a, tall / 2, tall * 1.15, tall, { t: i, look, hair: ['bun', 'short', 'bob', 'curl', 'short'][(i + side) % 5], short: 1, arms: 'hold', raise: 0.35, nod: -0.3, l: 0.2, r: 0.7,
            thing: (z) => loeffel(z, 6, -150, 170, { gold: 0, funke: 0.9, long: 2.6 }) }));
          q.translate(px, py); q.rotate(0.012 * Math.sin(t * 1.6 + i * 1.9 + side)); q.drawImage(wer, -tall / 2, -tall * 1.15);
          q.restore();
        }
        form(q, [[mid[0] - 300, mid[1] - 60], [mid[0] - 90, mid[1] - 300], [mid[0] - 10, mid[1] - 300], [mid[0] - 300, mid[1] + 40]], rgba('#ffffff', 0.13));
      });
      form(c, (q) => { trace(q, eye(lens, 1.1)); trace(q, [...ring1].reverse()); }, '#4a2a24', sh(mid[0] + 200, mid[1] - 260, mid[0] - 40, mid[1] + 40, '#f7bf7e', 0.9));
    });
    const [l1, l2] = LINSE;
    const bridge = [aufSeite(l1[0] + 226 - slide, 350), aufSeite(448 - slide, 296), aufSeite(l2[0] - 226 - slide, 350)];
    bow(bridge, 14, '#4a2a24', sh(bridge[1][0], bridge[1][1] - 30, bridge[1][0], bridge[1][1] + 10, '#f7bf7e', 0.9));
    const arm = [aufSeite(l2[0] + 228 - slide, 340), aufSeite(1064 - slide, 210), aufSeite(1080 - slide, -80), aufSeite(1040 - slide, -330)];
    bow(arm.map(([x, y]) => [x - 40, y + 40]), 13, rgba('#4a2448', 0.3));
    bow(arm, 15, '#4a2a24', sh(arm[1][0], arm[1][1] - 40, arm[1][0], arm[1][1] + 14, '#f7bf7e', 0.9));
    // the two of you on the page
    const [gx, gy] = aufSeite(1200, 700);
    schatten(c, gx, gy, 250, [-330, 120], (q) => kindF(q, 0, 0, 1000, { t, who: { look: flatLook('#6a3a5a'), hair: 'curl' }, shoes: 2, bib: false }), 0.4);
    kindF(c, gx, gy, 250, { t, shoes: 1, arms: 'cross', turn: -0.7, nod: 0.4, l: 0.3, r: 1 });
    const [ux, uy] = aufSeite(1350, 640);
    schatten(c, ux, uy, 320, [-420, 150], (q) => personF(q, 0, 0, 1000, { t, look: flatLook('#6a3a5a'), short: 1 }), 0.4);
    personF(c, ux, uy, 320, { ...WHO.old, t, turn: -0.75, nod: -0.25, arms: 'pocket', l: 0.3, r: 1 });
  });
}

// ═══ 3.10 · homework, the other way around ═══
const BOGEN = { x: 1130, y: 452, w: 800, h: 800 };
const heft = (kind) => art(`s3 homework ${kind}`, BOGEN.w, BOGEN.h, (c) => {
  form(c, poly(0, 0, 800, 800), '#f3ead2', sh(800, 0, 200, 260, '#fffdf4', 0.85), sh(0, 800, 260, 420, '#c9a08c', 0.6));
  for (let i = 0; i < 3; i += 1) form(c, circlePts(34, 140 + i * 260, 13, 24), '#8a5a5a');
  const ink = '#2d2350';
  type(c, 'HOMEWORK', 84, 96, { size: 76, color: ink });
  form(c, poly(84, 120, 650, 5), '#c08a6a');
  const label = { size: 27, font: 'sans', weight: 700, sp: 3, color: '#a8663a' };
  if (kind === 'alt') { // as we knew it: questions printed, answers to be filled in
    ['7 × 8 ?', 'CAPITAL OF PERU ?', 'WHAT IS A NEWT ?'].forEach((q, i) => { type(c, 'QUESTION', 84, 188 + i * 174, label); type(c, q, 84, 254 + i * 174, { size: 68, color: ink }); type(c, 'ANSWER', 84, 304 + i * 174, label); form(c, poly(250, 300 + i * 174, 480, 4), '#8a7a96'); });
  } else {
    ['56', 'LIMA', 'A SMALL AMPHIBIAN', 'WILLIAM, NARROWLY'].forEach((q, i) => { type(c, 'ANSWER', 84, 184 + i * 100, label); type(c, q, 262, 188 + i * 100, { size: 60, color: ink }); });
    form(c, poly(60, 560, 690, 196), '#fffdf4', sh(60, 760, 60, 640, '#ffd890', 0.55));
    type(c, 'QUESTION', 84, 612, { ...label, size: 34, color: '#b84a1c' });
    form(c, poly(84, 716, 640, 6), '#b84a1c');
  }
}, 1.5);
const ACHSE = 640; // the height at which she holds the sheet: it turns over about this line
const bogenLage = (t) => -0.035 + 0.008 * osc(t, 1);
/** Her right arm, from her shoulder to the left edge of the sheet. reach 0..1 = how far it has come up. behind(c) = what lies between the fingers and the thumb */
function haltArm(c, [sx, sy], [gx, gy], behind = null) {
  const [skin, lit, dark] = WHO.girl.look.skin;
  const elbow = [mix(sx, gx, 0.52) + 14, Math.max(sy, gy) + 74];
  const turn = Math.atan2(gy - elbow[1], gx - elbow[0]) * 0.55;
  haendchen(c, gx - 6, gy + 4, turn, [skin, lit, dark], false, 1.62);
  if (behind) behind(c);
  c.save(); c.translate(gx, gy); c.rotate(turn + 0.18);
  form(c, limb([[-30, 14], [16, -8], [62, -14]], [19, 21, 14], 10), skin, sh(0, -34, 0, -4, lit, 0.75), sh(0, 30, 0, 4, dark, 0.6));
  c.restore();
  const wrist = [gx - 34 * Math.cos(turn), gy + 4 - 34 * Math.sin(turn)];
  form(c, limb([[sx, sy], elbow, wrist], [70, 60, 45]), '#efe3c8', sh(0, elbow[1] - 90, 0, elbow[1] - 10, '#fffaf0', 0.6), sh(0, elbow[1] + 84, 0, elbow[1], '#a08a78', 0.65));
}
const BOGENKAM = (t, s) => { const u = share(s, t); return { x: mix(-18, 22, u), y: mix(10, -8, u), z: mix(1.01, 1.06, u) }; };
/** The corners of the sheet in picture px */
const bogenEcken = (t, s) => { const cam = BOGENKAM(t, s); const w = bogenLage(t); return poly(-400, -400, 800, 800).map(([x, y]) => [W / 2 + cam.z * (BOGEN.x + x * Math.cos(w) - y * Math.sin(w) - W / 2 - cam.x), H / 2 + cam.z * (BOGEN.y + x * Math.sin(w) + y * Math.cos(w) - H / 2 - cam.y)]); };
/** auf 0..1 = how far the sheet stands open (it turns about ACHSE), arm 0..1 = how far her hand has come up to it */
function hausaufgabe(ctx, t, s, { sheet = true, auf = 1, arm = 1 } = {}) {
  const u = share(s, t);
  const cam = BOGENKAM(t, s);
  const back = { x: mix(-18, 22, u), y: 0, z: 1.02 };
  const nod = 8 * Math.sin(t * 1.2);
  // her shoulder, seen from the layer of the sheet
  const deep = 1 + (back.z - 1) * (0.35 + 0.65 * 1.4);
  const shoulder = [[250 + nod + 0.128 * 1460, W, back.x * 1.4, cam.x], [1720 - 0.628 * 1460, H, 0, cam.y]].map(([v, size, far, own]) => size / 2 + own + (deep * (v - size / 2 - far)) / cam.z);
  layer(ctx, cam, 1, (c) => {
    // her step on the stairs, evening through the window at the right
    c.drawImage(memo('s3 homework room', () => plate(W + 200, H + 200, (x, y) => clamp(0.12 + 0.74 * Math.exp(-((Math.hypot((x - 1980) / 1150, (y - 260) / 900)) ** 1.7))), [[0, '#221240'], [0.3, '#6a3460'], [0.6, '#d07a55'], [1, '#ffd58c']], { grain: 0.26, seed: 81 })), -100, -100);
    einmal(c, 'homework stairs', -100, -100, W + 200, H + 200, (q) => { // she sits at the top, the stairs run down and away from her
      const row = (i) => { const k = 0.83 ** i; return { y: 90 + 1130 * k, l: 1120 - 1240 * k, r: 1120 + 1130 * k }; };
      for (let i = 0; i < 13; i += 1) {
        const [near, far] = [row(i), row(i + 1)];
        const edge = mix(near.y, far.y, 0.78);
        form(q, [[near.l, near.y], [near.r, near.y], [far.r, far.y], [far.l, far.y]], mixHex('#8a4a48', '#3a1a48', i / 13), sh(1960, near.y - 200, 700, near.y, '#ffce8e', 0.75), sh(0, far.y - 2, 0, edge + 4, '#2a1238', 0.85));
        const run = (r0, k) => 1120 + (r0.l - 1120) * k;
        form(q, [[run(near, 0.52), near.y], [1120 + (near.r - 1120) * 0.52, near.y], [1120 + (far.r - 1120) * 0.52, far.y], [run(far, 0.52), far.y]], mixHex('#2f7a78', '#1d2f5e', i / 13), sh(1700, near.y - 160, 800, near.y, '#cfe8c0', 0.5), sh(0, far.y - 2, 0, edge + 4, '#14183e', 0.85));
      }
      const [n, f] = [row(-1), row(13)];
      form(q, [[-140, -140], [f.l, -140], [f.l, f.y], [n.l, n.y], [-140, H + 140]], '#3a1c4a', sh(f.l, 300, -100, 700, '#8a4058', 0.8));
      form(q, [[W + 140, -140], [f.r, -140], [f.r, f.y], [n.r, n.y], [W + 140, H + 140]], '#a85a50', sh(W + 100, 0, f.r, 400, '#ffd08a', 0.75));
      form(q, [[f.l, -140], [f.r, -140], [f.r, f.y], [f.l, f.y]], '#2a1440');
    });
    const flip = lin(s.w('works') - 0.05, s.w('other way') + 0.42, t);
    const turn = flip <= 0 || flip >= 1 ? 1 : Math.cos(Math.PI * q4(flip));
    const up = Math.sin(Math.PI * q4(flip)) * 50;
    const high = Math.max(0.02, Math.abs(turn) * auf);
    const w = bogenLage(t);
    const grip = [BOGEN.x - 396 * Math.cos(w) - (ACHSE - BOGEN.y) * Math.sin(w), ACHSE - 400 * Math.sin(w) - up];
    const rest = [shoulder[0] + 190, 1130];
    const zeichne = !sheet ? null : (q) => {
      q.save();
      q.translate(BOGEN.x, ACHSE - up);
      q.rotate(w);
      q.scale(1, high);
      q.drawImage(heft(q4(flip) < 0.5 ? 'alt' : 'neu'), -400, -400 - (ACHSE - BOGEN.y), 800, 800);
      q.restore();
    };
    if (sheet) {
      const [top, bottom] = [ACHSE - (ACHSE - BOGEN.y + 400) * high, ACHSE + (BOGEN.y + 400 - ACHSE) * high];
      form(c, [[BOGEN.x - 360, top + 40], [BOGEN.x + 440, top + 30], [BOGEN.x + 400, bottom + 60], [BOGEN.x - 400, bottom + 70]], rgba('#1a0a2c', 0.35));
    }
    if (arm > 0) haltArm(c, shoulder, [mix(rest[0], grip[0], arm), mix(rest[1], grip[1], arm)], zeichne); else if (zeichne) zeichne(c);
    if (sheet) { // a blank, waiting cursor on the empty line
      const wait = s2(lin(s.w('now') - 0.2, s.w('now') + 0.1, t));
      form(c, poly(BOGEN.x - 296, BOGEN.y + 246, 9, 58), rgba('#b84a1c', wait * (0.4 + 0.6 * Math.abs(Math.sin(t * 3)))));
    }
  });
  // the back of her head, close to us
  layer(ctx, back, 1.4, (c) => kindF(c, 250, 1720 + nod, 1460, { t, shoes: 1, back: 1, arms: 'none', turn: 0.4, l: 0.25, r: 1 }));
}
const umblaettern = (next) => ({ k: 'fn', lead: 0.5, dur: 1.2, fn(ctx, u, before, after, t) { // the dictionary page turns over and is the homework sheet in her hand
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const v = s2(u);
  if (v >= 0.5) { hausaufgabe(ctx, t, next.s, { auf: Math.max(0.012, -Math.cos(Math.PI * v)) }); return; }
  hausaufgabe(ctx, t, next.s, { sheet: false, arm: s2(lin(0.2, 0.5, v)) });
  const k = Math.cos(Math.PI * v);
  const go = s2(v * 2);
  const cam = BOGENKAM(t, next.s);
  const [cx, cy] = [mix(W / 2, W / 2 + cam.z * (BOGEN.x - W / 2 - cam.x), go), mix(H / 2, H / 2 + cam.z * (ACHSE - H / 2 - cam.y), go)];
  const wide = mix(1, (800 * cam.z) / W, go);
  const rise = mix(0.5, (ACHSE - BOGEN.y + 400) / 800, go); // share of the page above the line it turns about
  form(ctx, poly(cx - 960 * wide - 20, cy - 1080 * rise * k + 30, 1920 * wide + 40, 1080 * k + 20), rgba('#1a0a2c', 0.4 * Math.min(1, v * 8)));
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(bogenLage(t) * go);
  ctx.scale(wide, Math.max(0.012, k * mix(1, (800 * cam.z) / H, go)));
  ctx.translate(-W / 2, -H * rise);
  const more = 260 * (1 - s2(lin(0.2, 0.9, go))); // the page of the book is a little larger than the sheet it becomes
  ctx.beginPath(); ctx.rect(-more, -more, W + 2 * more, H + 2 * more); ctx.clip();
  before(ctx);
  form(ctx, poly(-300, -300, W + 600, H + 600), rgba('#f3ead2', 0.9 * s2(lin(0.15, 0.5, v))));
  ctx.restore();
} });

// ═══ 3.11 · practice wall: questions come back ═══
const LOCH3 = [1212, 344];
const cyanWand = () => art('s3 wall', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, 900, (x, y) => { const d = Math.hypot(x - 100 - LOCH3[0], (y - 100 - LOCH3[1])); return clamp(0.2 + 0.62 * Math.exp(-((d / 900) ** 1.6)) + 0.05 * Math.cos(d / 14) * (d > 60 ? 1 : 0)); }, [[0, '#0a3350'], [0.35, '#12648a'], [0.65, '#3fb6d8'], [1, '#c4f4ff']], { grain: 0.18, step: 3, seed: 91 }), -100, -100);
  c.drawImage(plate(W + 200, 420, (x, y) => clamp(0.2 + 0.6 * Math.exp(-((Math.hypot((x - 1300) / 900, y / 300)) ** 1.6))), [[0, '#2a1440'], [0.4, '#8a4152'], [0.75, '#e08c58'], [1, '#ffd08a']], { grain: 0.24, seed: 92 }), -100, 780);
  form(c, poly(-100, 768, W + 200, 16), '#0a2c48', sh(900, 760, 900, 786, '#8fe6ff', 0.5));
  // court lines
  for (const pts of [[[-100, 958], [W + 100, 958], [W + 100, 972], [-100, 972]], [[420, 784], [440, 784], [150, 1200], [96, 1200]], [[1640, 784], [1660, 784], [2000, 1200], [1940, 1200]]]) form(c, pts, rgba('#fff0cc', 0.8));
  const random = prng(19); // balls that have come back
  for (let i = 0; i < 26; i += 1) { const [x, y] = [560 + random() * 1360, 800 + random() * 60]; const r = 9 + (y - 780) * 0.09; form(c, (q) => q.ellipse(x - r, y + r, r * 1.5, r * 0.4, 0, 0, 7), rgba('#2a1040', 0.4)); form(c, circlePts(x, y, r, 24), '#e4d25a', orb(x + r * 0.4, y - r * 0.5, r, '#fffbd0', 0.85)); }
});
function tennisball(c, x, y, r, spin = 0) {
  form(c, circlePts(x, y, r, 60), '#d9c948', orb(x + r * 0.35, y - r * 0.45, r * 1.1, '#fffcd8', 0.9), sh(x - r, y + r, x, y, '#8a6a24', 0.75), (q) => {
    q.strokeStyle = rgba('#fff8e0', 0.9);
    q.lineWidth = r * 0.11;
    q.beginPath(); q.arc(x + r * 1.1 * Math.cos(spin), y + r * 1.1 * Math.sin(spin), r * 0.86, 0, 7); q.stroke();
    q.beginPath(); q.arc(x - r * 1.1 * Math.cos(spin), y - r * 1.1 * Math.sin(spin), r * 0.86, 0, 7); q.stroke();
  });
}
/** A racket, its grip in the hand at the origin, pointing up */
const schlaeger = (c) => {
  form(c, limb([[0, 60], [0, -120]], [17, 15], 10), '#3a2448', sh(-20, 0, 8, 0, '#e0a070', 0.7));
  form(c, limb([[0, -110], [-44, -190]], [11, 10], 10), '#c98a4a');
  form(c, limb([[0, -110], [44, -190]], [11, 10], 10), '#c98a4a');
  c.save();
  c.strokeStyle = rgba('#fff4d8', 0.75);
  c.lineWidth = 4;
  c.beginPath(); c.ellipse(0, -310, 100, 136, 0, 0, 7); c.save(); c.clip();
  for (let i = -5; i <= 5; i += 1) { c.beginPath(); c.moveTo(i * 22, -460); c.lineTo(i * 22, -160); c.moveTo(-120, -310 + i * 26); c.lineTo(120, -310 + i * 26); c.stroke(); }
  c.restore();
  c.strokeStyle = '#d8843c'; c.lineWidth = 21; c.beginPath(); c.ellipse(0, -310, 106, 142, 0, 0, 7); c.stroke();
  c.strokeStyle = '#ffd9a0'; c.lineWidth = 6; c.beginPath(); c.ellipse(-4, -314, 106, 142, 0, 2.2, 5.2); c.stroke();
  c.restore();
};
const BAELLE = (s) => [ // hit, on the wall, back · where on the wall · what it asks
  { hit: s.w('almost') - 0.55, wall: s.w('almost') - 0.1, back: s.w('anything') + 0.25, at: [900, 250], text: 'WHY IS THE SKY BLUE?', ty: 268 },
  { hit: s.w('by tomorrow') - 0.18, wall: s.w('by tomorrow') + 0.14, back: s.w('morning') + 0.1, at: [980, 470], text: 'HOW OLD IS THE SEA?', ty: 486 },
];
const wandKam = (t, s) => { const u = q4(lin(s.w('question that') - 0.15, s.w('stumps') + 0.5, t)); const z = Math.exp(mix(Math.log(mix(1.02, 1.05, share(s, t))), Math.log(3.1), u)); const f = [mix(W / 2, LOCH3[0], u), mix(H / 2, LOCH3[1], u)]; const g = [mix(W / 2, 1010, u), mix(H / 2, 420, u)]; return { s: z, x: g[0] - z * f[0], y: g[1] - z * f[1], u }; };
function uebungswand(ctx, t, s) {
  const cam = wandKam(t, s);
  scaled(ctx, cam.x, cam.y, cam.s, (c) => {
    c.drawImage(cyanWand(), -100, -100);
    const balls = BAELLE(s);
    for (const { wall, at: [bx, by], text, ty } of balls) { // the wall rings, reads the question and has the answer at once
      const v = t - wall;
      if (v <= 0) continue;
      for (let i = 0; i < 3; i += 1) { const r = (v - i * 0.1) * 620; if (r > 0 && r < 760) { c.save(); c.strokeStyle = rgba(P.c0, 0.75 * (1 - r / 760)); c.lineWidth = 12; c.beginPath(); c.rect(-100, -100, W + 200, 868); c.clip(); c.beginPath(); c.arc(bx, by, r, 0, 7); c.stroke(); c.restore(); } }
      const a = s2(lin(0.02, 0.2, v));
      const done = s2(lin(0.34, 0.55, v));
      type(c, text, 164 + 3, ty + 4, { size: 118, color: '#06304a', a: 0.7 * a });
      const width = type(c, text, 164, ty, { size: 118, color: mixHex('#fff3d0', P.c0, step16(done)), a }) ?? widthOf(c, text, { size: 118 });
      haken(c, 164 + widthOf(c, text, { size: 118 }) + 74, ty - 36, 92, done, P.c0);
    }
    // the tiny hole
    const glow = s2(lin(s.w('question that'), s.w('stumps') + 0.3, t));
    form(c, circlePts(LOCH3[0] + 2, LOCH3[1] + 3, 14, 30), rgba('#eaffff', 0.8));
    form(c, circlePts(...LOCH3, 13, 30), '#04203a', orb(LOCH3[0] - 4, LOCH3[1] - 5, 12, '#000818', 0.9));
    if (glow > 0) { c.save(); c.strokeStyle = rgba('#fff3d0', 0.9 * glow); c.lineWidth = 2.6; c.setLineDash([9, 8]); c.beginPath(); c.arc(...LOCH3, 40 + 3 * Math.sin(t * 4), t * 0.6, t * 0.6 + 6.283 * glow); c.stroke(); c.restore(); }
    // she, from behind, with her racket
    const [gx, gy] = [560, 1010];
    const stroke = balls.reduce((sum, { hit }) => sum + Math.exp(-(((t - hit) / 0.13) ** 2)), 0);
    const wind = balls.reduce((sum, { hit }) => sum + s2(lin(hit - 0.42, hit - 0.12, t)) * (t < hit ? 1 : 0), 0);
    schatten(c, gx, gy, 520, [-300, 150], (q) => kindF(q, 0, 0, 1000, { t, who: { look: flatLook('#33163f'), hair: 'curl' }, bib: false }), 0.5);
    armF(c, gx, gy, 520, -1, [[-210, -540], [-250, -420 + 30 * stroke]], { l: 0.4 });
    kindF(c, gx, gy, 520, { t, shoes: 1, back: 1, arms: 'none', turn: 0.3 + 0.4 * stroke, hop: 24 * stroke, l: 0.3, r: 1 });
    const rest = [[206, -520], [280, -650]];
    const back = [[250, -560], [400, -560]];
    const front = [[230, -740], [250, -930]];
    const lerp = (a, b, k) => a.map((p, i) => p.map((v, j) => mix(v, b[i][j], k)));
    const pose = lerp(lerp(rest, back, clamp(wind)), front, clamp(stroke));
    armF(c, gx, gy - 12 * stroke, 520, 1, pose, { l: 0.4, held: (q, [hx, hy]) => { q.save(); q.translate(hx, hy); q.rotate(mix(mix(0.5, 1.5, clamp(wind)), -0.35, clamp(stroke))); schlaeger(q); q.restore(); } });
    // the balls
    for (const { hit, wall, back: home, at: [bx, by] } of balls) {
      const from = [760, 540];
      if (t > hit && t < wall) { const v = lin(hit, wall, t); tennisball(c, mix(from[0], bx, v), mix(from[1], by, v) - 90 * Math.sin(Math.PI * v), mix(42, 15, v ** 0.7), t * 9); }
      else if (t >= wall && t < home + 0.4) { const v = lin(wall, home, t); const r = mix(15, 150, v ** 2.2); tennisball(c, mix(bx, 1500, v), mix(by, 700, v) - 210 * Math.sin(Math.PI * v * 0.8) + 900 * lin(home - 0.1, home + 0.4, t) ** 1.4 * 0.9, r * (1 + 1.1 * lin(home, home + 0.4, t)), -t * 6); }
    }
  });
}

// ═══ 3.12 · an empty page as large as a sail, and everybody else is to blame ═══
/** Light, breath and grain of both pictures run on over the two ends of a transition: the real picture lies over them for a moment. von, bis = until when and from when, in u */
const sanft = (out, { von = 0.12, bis = 0.88, lead = null, dur = null } = {}) => {
  const wrap = (way) => ({ ...way, ...(lead === null ? {} : { lead }), ...(dur === null ? {} : { dur }), fn(ctx, u, before, after, t, s) {
    if (u <= 0) { before(ctx); return; }
    if (u >= 1) { after(ctx); return; }
    way.fn(ctx, u, before, after, t, s);
    for (const [a, picture] of [[1 - s2(lin(0, von, u)), before], [s2(lin(bis, 1, u)), after]]) if (a > 0.004) { ctx.save(); if (a < 0.995) ctx.globalAlpha *= a; picture(ctx); ctx.restore(); }
  } });
  return typeof out === 'function' ? (next) => wrap(out(next)) : wrap(out);
};
const PUNKT = [1180, 392];
const TAGE = [['MON', 214, 250], ['TUE', 470, 172], ['WED', 1482, 176], ['THU', 1706, 270]];
function segelSeite(c, t, { wind = 1, bottom = 780 } = {}) {
  const wave = (x, k = 1) => 15 * wind * Math.sin(t * 1.5 + x * 0.006) * k;
  const [l, r, top] = [600, 1360, 74];
  const left = Array.from({ length: 14 }, (_, i) => [l - 34 * Math.sin((i / 13) * Math.PI) * wind + wave(i * 70), mix(top, bottom, i / 13)]);
  const right = Array.from({ length: 14 }, (_, i) => [r + 40 * Math.sin((i / 13) * Math.PI) * wind + wave(500 + i * 70), mix(bottom, top, i / 13)]);
  const foot = Array.from({ length: 12 }, (_, i) => [mix(l, r, i / 11), bottom + 22 * Math.sin((i / 11) * Math.PI) + wave(i * 160)]);
  const line = [...left, ...foot, ...right];
  form(c, line.map(([x, y]) => [x - 60, y + 44]), rgba('#3a1a40', 0.3));
  form(c, line, '#f4ecd8', sh(1420, 100, 860, 380, '#ffffff', 0.9), sh(560, 800, 900, 520, '#c79a96', 0.65), (q) => {
    for (let i = 0; i < 9; i += 1) form(q, limb([[540, 190 + i * 68 + wave(i * 40, 0.5)], [980, 196 + i * 68 + wave(i * 40 + 440, 0.6)], [1430, 190 + i * 68 + wave(i * 40 + 900, 0.5)]], [2, 2, 2], 24), rgba('#8fb0c8', 0.55));
    form(q, poly(686 + wave(0, 0.5), 40, 4, 860), rgba('#d8785a', 0.5));
    for (let i = 0; i < 5; i += 1) form(q, limb([[640 + i * 170 + wave(i * 170), 80], [668 + i * 172, 420], [646 + i * 170 + wave(i * 170), 800]], [22, 34, 22], 24), rgba('#b98a90', 0.12));
  });
  for (const hy of [170, 400, 640]) form(c, circlePts(640 + wave(hy, 0.6), hy, 13, 24), '#9a5a5a', orb(646, hy + 6, 13, '#5a2a44', 0.8));
}
function leereSeite(ctx, t, s, { page = true, others = 1 } = {}) {
  const u = share(s, t);
  const out = xo(lin(s.w('none') - 0.05, s.w('none') + 0.35, t));
  const cam = { x: mix(-20, 20, u), y: 0, z: mix(1.02, 1.07, u) };
  layer(ctx, cam, 0.7, (c) => {
    c.drawImage(memo('s3 page sky', () => plate(W + 200, H + 200, (x, y) => clamp(0.16 + 0.7 * Math.exp(-((Math.hypot((x - 1080) / 1100, (y - 520) / 640)) ** 1.9))), [[0, '#2a1850'], [0.32, '#7a3f70'], [0.62, '#e0835c'], [1, '#ffd390']], { grain: 0.26, seed: 101 })), -100, -100);
    TAGE.forEach(([day, x, y], i) => { // four days, crumpled, hang there like tired suns
      const swing = 0.05 * Math.sin(t * 1.1 + i * 1.4);
      const [bx, by] = [x + (y + 90) * Math.sin(swing), y];
      c.save(); Object.assign(c, { strokeStyle: rgba('#ffe6b8', 0.6), lineWidth: 3 }); c.beginPath(); c.moveTo(x, -90); c.lineTo(bx, by - 70); c.stroke(); c.restore();
      halo(c, bx, by, 220, '#ffd58a', 0.5);
      knuell(c, bx, by, 92, { seed: i + 2, rot: i + swing * 2, dark: '#b97a5c' });
      type(c, day, bx, by + 158, { size: 62, align: 'center', color: '#fff0cc' });
    });
  });
  layer(ctx, cam, 0.9, (c) => {
    c.drawImage(memo('s3 page floor', () => plate(W + 200, 330, (x, y) => clamp(0.2 + 0.66 * Math.exp(-((Math.hypot((x - 1100) / 900, (y - 60) / 260)) ** 1.6))), [[0, '#2a1440'], [0.4, '#8a4454'], [0.8, '#eda062'], [1, '#ffd898']], { grain: 0.24, seed: 102 })), -100, 838);
    form(c, poly(-100, 832, W + 200, 9), '#ffd898');
    if (page) {
      for (const [x1, y1, x2, y2] of [[600, 76, 380, -90], [1360, 76, 1600, -90], [600, 780, 430, 846], [1360, 780, 1530, 846]]) { c.save(); Object.assign(c, { strokeStyle: '#f3e6c6', lineWidth: 6 }); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.restore(); }
      segelSeite(c, t);
      form(c, circlePts(PUNKT[0], PUNKT[1], 13, 30), '#33224c');
    }
  });
  layer(ctx, cam, 1.05, (c) => {
    // everybody else: you, the father with his trumpet, an otter with a shoe, a street lamp
    const lamp = 1846 + (1 - others) * 300;
    form(c, limb([[lamp, 940], [lamp, 590]], [13, 9], 10), '#33204a', sh(lamp - 14, 0, lamp + 4, 0, '#ffc07c', 0.8));
    form(c, [[lamp - 30, 520], [lamp + 30, 520], [lamp + 20, 590], [lamp - 20, 590]], '#ffe7a8', orb(lamp, 550, 40, '#ffffff', 0.7));
    form(c, [[lamp - 40, 520], [lamp, 482], [lamp + 40, 520]], '#33204a');
    const back = 24 * out;
    schatten(c, 200 - back, 936, 452, [-150, 110], (q) => personF(q, 0, 0, 1000, { t, look: flatLook('#3a1a40'), short: 1 }), 0.4);
    personF(c, 200 - back, 936, 452, { ...WHO.old, t, turn: 0.5, nod: 0.3 * out, lean: -30 * out, l: 0.3, r: 1 });
    schatten(c, 400 - back, 966, 470, [-150, 110], (q) => personS(q, 0, 0, 1000, { t, look: flatLook('#3a1a40') }), 0.4);
    personS(c, 400 - back, 966, 470, { ...WHO.father, t, arms: 'open', act: 0.55, nod: 0.3 * out, lean: 0.3 * out, l: 0.3, r: 1 });
    trompete(c, 540 - back, 966 - 330, 240, { rot: -0.1 - 0.25 * out });
    otter(c, 1560 + back, 962, 330, { t, flip: true, reach: 0.4, nod: -0.25 * out, l: 0.4, r: 1, held: (q, [hx, hy]) => schuh(q, hx + 30, hy - 10, 330, { colours: SCHUH.girl, rot: 0.15 }) });
    // she
    const [gx, gy, gh] = [972, 1000, 430];
    const hop = 16 * Math.max(0, ring(t - s.w('none'), 2.4, 4));
    schatten(c, gx, gy, gh, [-190, 110], (q) => { armF(q, 0, 0, 1000, -1, [[mix(-180, -270, out), mix(-520, -640, out)], [mix(-160, -430, out), mix(-392, -660, out)]], { flat: '#3a1a40' }); armF(q, 0, 0, 1000, 1, [[mix(180, 270, out), mix(-520, -640, out)], [mix(160, 430, out), mix(-392, -660, out)]], { flat: '#3a1a40' }); kindF(q, 0, 0, 1000, { t, who: { look: flatLook('#3a1a40'), hair: 'curl' }, bib: false, arms: 'none' }); }, 0.45);
    kindF(c, gx, gy, gh, { t, shoes: 1, arms: 'none', turn: 0.75 * Math.sin((t - s.w('none')) * 4) * out * (1 - lin(s.w('fault') - 0.1, s.w('fault') + 0.3, t)), nod: 0.45, hop, l: 0.7, r: 1 });
    for (const side of [-1, 1]) armF(c, gx, gy - hop, gh, side, [[side * mix(180, 262, out), mix(-520, -640, out)], [side * mix(160, 410, out), mix(-392, -664 - 12 * Math.sin(t * 7 + side), out)]], {});
  });
}
/** The wall round the hole turns to paper, and the hole is the dot on the empty page */
const lochWirdPunkt = (next) => ({ k: 'fn', lead: 0.45, dur: 1.25, fn(ctx, u, before, after, t, s) {
  const cam = wandKam(t, s);
  const hole = nach(cam, LOCH3);
  const un = share(next.s, t);
  const zN = 1 + (mix(1.02, 1.07, un) - 1) * (0.35 + 0.65 * 0.9);
  const dot = [W / 2 + zN * (PUNKT[0] - W / 2 - 0.9 * mix(-20, 20, un)), H / 2 + zN * (PUNKT[1] - H / 2)];
  const share1 = s2(u);
  const zA = mix(1, 1.5, s2(lin(0, 0.6, u)));
  const at0 = [mix(hole[0], dot[0], share1), mix(hole[1], dot[1], share1)];
  scaled(ctx, at0[0] - hole[0] * zA, at0[1] - hole[1] * zA, zA, (c) => before(c));
  const zB = Math.exp(mix(Math.log(3), 0, share1));
  const r = 1500 * s2(lin(0.03, 0.86, u)) ** 1.2;
  if (r > 1) {
    fenster(ctx, (q) => q.arc(at0[0], at0[1], r, 0, 7), (c) => scaled(c, at0[0] - dot[0] * zB, at0[1] - dot[1] * zB, zB, (q) => after(q)));
    ctx.save();
    ctx.strokeStyle = rgba('#ffffff', 0.8 * (1 - lin(0.62, 0.86, u)));
    ctx.lineWidth = 16;
    ctx.beginPath(); ctx.arc(at0[0], at0[1], r, 0, 7); ctx.stroke();
    ctx.restore();
  }
  if (u < 0.7) form(ctx, circlePts(...at0, 13 * mix(cam.s * zA, zB, s2(lin(0, 0.6, u))), 40), mixHex('#04203a', '#33224c', step16(u)));
} });

// ═══ 3.13 to 3.15 · the river through the middle of town: one world, one camera. y = 0 is the surface ═══
const FLUCHT = 1130; // where the river vanishes
const amUfer = (side, d, h) => [FLUCHT + (side * 1040) / d, -h / d];
const flussKam = (t, s) => {
  const [a, b, c] = [s.r('3.13'), s.r('3.14'), s.r('3.15')];
  const u = q4(lin(b - 0.75, b + 1.25, t));
  const v = q4(lin(c - 0.75, c + 0.35, t));
  const wide = { z: mix(1, 1.045, lin(b, c, t)), cx: mix(950, 1000, lin(b, c, t)), cy: 74 };
  const near = { z: mix(2.02, 2.1, lin(a - 0.7, b, t)), cx: 560, cy: -168 };
  const last = { z: mix(1.74, 1.8, lin(c, s.b, t)), cx: 770, cy: -104 };
  const m = (p, q, k) => ({ z: Math.exp(mix(Math.log(p.z), Math.log(q.z), k)), cx: mix(p.cx, q.cx, k), cy: mix(p.cy, q.cy, k) });
  return m(m(near, wide, u), last, v);
};
/** A layer of the river world: all of them share the line of the water */
const flussEbene = (ctx, cam, depth, draw) => {
  const z = 1 + (cam.z - 1) * (0.25 + 0.75 * depth);
  const line = H / 2 - cam.z * cam.cy;
  scaled(ctx, W / 2 - z * mix(960, cam.cx, depth), line, z, draw);
};
const wasserlinie = (cam) => H / 2 - cam.z * cam.cy;
const stadtAmFluss = () => art('s3 river town', 2520, 860, (c) => {
  c.translate(300, 800);
  c.drawImage(plate(2520, 900, (x, y) => { const [px, py] = [x - 300, y - 800]; return clamp(0.2 + 0.86 * Math.exp(-((Math.hypot((px - FLUCHT - 60) / 1250, (py + 90) / 620)) ** 1.25)) + 0.1 * (fbm(px / 420, py / 90) - 0.5)); }, [[0, '#41306e'], [0.26, '#8f5480'], [0.5, '#e8876a'], [0.74, '#ffbf78'], [1, '#fff0b8']], { grain: 0.22, step: 4, seed: 131 }), -300, -800);
  halo(c, FLUCHT + 40, -120, 560, '#ffe9a8', 0.75);
  form(c, circlePts(FLUCHT + 40, -118, 74, 60), '#fff6d2');
  const cuts = [7.2, 5.4, 4.2, 3.3, 2.65, 2.15, 1.76, 1.46, 1.22, 1.03, 0.88];
  const colours = [['#8a5a86', '#ffc890'], ['#b8706c', '#ffd9a0'], ['#5f7f8a', '#ffd9a8'], ['#c98a5e', '#ffe6b0'], ['#6f5a92', '#ffc9a0'], ['#a8626e', '#ffd2a0'], ['#4f7a7a', '#ffe0a8']];
  const haze = (col, d) => mixHex(col, '#f7a870', clamp((d - 1) / 6.4) ** 0.8 * 0.8);
  const bridge = (d, high, seed) => {
    const [l, r] = [amUfer(-1, d, 0)[0] - 40, amUfer(1, d, 0)[0] + 40];
    const top = -high / d;
    const mid = (l + r) / 2;
    const w = (r - l) / 2;
    const col = haze('#6a4a72', d);
    const deck = (x) => top - 26 / d * (1 - ((x - mid) / w) ** 2);
    form(c, (q) => {
      q.moveTo(l, 8); q.lineTo(l, top);
      for (let i = 0; i <= 20; i += 1) { const x = mix(l, r, i / 20); q.lineTo(x, deck(x)); }
      q.lineTo(r, 8);
      for (const [a, b] of [[0.62, 0.97], [-0.55, 0.55], [-0.97, -0.62]]) { q.lineTo(mid + b * w, 8); q.ellipse(mid + ((a + b) / 2) * w, 8, ((b - a) / 2) * w, -(top + 40 / d) * (a < -0.6 || a > 0.6 ? 0.72 : 0.92), 0, 0, Math.PI, true); }
      q.closePath();
    }, col, sh(0, top - 30 / d, 0, top + 50 / d, haze('#ffd9a0', d), 0.75), sh(mid + w, 0, mid, 0, haze('#2f2050', d), 0.35));
    const random = prng(seed);
    for (let i = 0; i < 15; i += 1) { const x = l + 60 / d + random() * (r - l - 120 / d); personS(c, x, deck(x) + 2, (76 + 14 * random()) / d, { look: flatLook(haze('#3a2450', d + 0.4)), flip: random() > 0.5, ph: random(), amp: 0.8 }); }
    form(c, Array.from({ length: 21 }, (_, i) => { const x = mix(l, r, i / 20); return [x, deck(x) - 34 / d]; }).concat(Array.from({ length: 21 }, (_, i) => { const x = mix(r, l, i / 20); return [x, deck(x) - 27 / d]; })), haze('#ffd9a0', d));
    for (let i = 0; i <= 40; i += 1) { const x = mix(l, r, i / 40); form(c, poly(x - 1.6 / d, deck(x) - 32 / d, 4 / d, 34 / d), haze('#4a3058', d)); }
  };
  cuts.slice(0, -1).forEach((far, i) => {
    const near = cuts[i + 1];
    if (i === 2) bridge(4.4, 250, 3);
    if (i === 5) bridge(2.35, 262, 7);
    for (const side of [-1, 1]) {
      const [base, lit] = colours[(i * 2 + (side > 0 ? 3 : 0)) % 7];
      const high = 470 + 210 * (((i * 7 + (side > 0 ? 3 : 0)) % 5) / 4) + (side < 0 ? -40 : 0);
      const [a, b] = [amUfer(side, far, high), amUfer(side, near, high)];
      const [a0, b0] = [amUfer(side, far, 0), amUfer(side, near, 0)];
      const d = (far + near) / 2;
      // trees on the roof, big ones
      const random = prng(i * 13 + side + 40);
      for (let k = 0; k < 4; k += 1) {
        const td = mix(far, near, (k + 0.5) / 4);
        const [tx, ty] = amUfer(side, td, high);
        const r = (92 + 46 * random()) / td;
        form(c, limb([[tx, ty + 6], [tx + 3 / td, ty - r * 1.1]], [9 / td, 6 / td], 8), haze('#4a2c3c', d));
        const crown = Array.from({ length: 9 }, (_, m) => { const an = (m / 9) * 6.283; const q = r * (0.82 + 0.3 * random()); return [tx + Math.cos(an) * q, ty - r * 1.6 + Math.sin(an) * q * 0.86]; });
        form(c, (q) => blob(q, crown), haze(k % 2 ? '#4f7a52' : '#6d8a4a', d), sh(tx - side * -r, ty - r * 2.4, tx, ty - r * 1.3, haze('#ffdf90', d), 0.75), sh(tx + side * r, ty, tx, ty - r * 1.5, haze('#23424e', d), 0.65));
      }
      form(c, [a, b, b0, a0], haze(base, d), sh(a[0], 0, b[0], 0, haze(lit, d), 0.55), sh(0, 6, 0, -high / d * 0.55, haze('#3a2458', d), 0.4));
      form(c, [a, b, [b[0], b[1] + 18 / near], [a[0], a[1] + 18 / far]], haze(lit, d));
      const rows = Math.round(high / 108);
      const cols = 2 + (i > 5 ? 1 : 0);
      for (let r = 0; r < rows; r += 1) for (let k = 0; k < cols; k += 1) {
        const [d0, d1] = [mix(far, near, (k + 0.22) / cols), mix(far, near, (k + 0.72) / cols)];
        const [y0, y1] = [60 + r * 104, 60 + r * 104 + 62];
        const on = random() > 0.45;
        const win = [amUfer(side, d0, y1), amUfer(side, d1, y1), amUfer(side, d1, y0), amUfer(side, d0, y0)];
        form(c, win, on ? '#ffe39a' : haze('#3d2a5c', d), on ? null : sh(win[0][0], win[0][1], win[2][0], win[2][1], haze(lit, d), 0.35));
        if (r % 2 === 0 && i > 3) form(c, [amUfer(side, d0 + 0.02, y0 + 2), amUfer(side, d1 - 0.02, y0 + 2), amUfer(side, d1 - 0.02, y0 - 16), amUfer(side, d0 + 0.02, y0 - 16)], haze('#4f7a52', d), sh(0, win[2][1], 0, win[2][1] + 14, haze('#ffdf90', d), 0.5));
      }
      form(c, [amUfer(side, far, 40), amUfer(side, near, 40), b0, a0], haze('#5a3f66', d), sh(0, -46 / d, 0, -24 / d, haze('#ffd9a0', d), 0.8)); // quay
    }
  });
});
const STEINE = Array.from({ length: 190 }, (r => (_, i) => { const d = 0.86 + 4.6 * (i / 190) ** 1.5; return { d, x: -420 + 2800 * r(), r: 34 + 74 * r(), k: r() }; })(prng(171))).sort((a, b) => b.d - a.d);
const unterWasser = () => art('s3 under water', 2520, 1100, (c) => {
  c.translate(300, 20);
  c.drawImage(plate(2520, 1100, (x, y) => { const [px, py] = [x - 300, y - 20]; return clamp(0.1 + 0.5 * Math.exp(-((Math.hypot((px - FLUCHT) / 900, (py - 90) / 420)) ** 1.5)) + 0.36 * Math.exp(-py / 170) + 0.07 * (fbm(px / 160, py / 60) - 0.5)); }, [[0, '#083a5e'], [0.22, '#0f6f8c'], [0.45, '#25a8ae'], [0.7, '#7fe0cc'], [1, '#e6fbdc']], { grain: 0.2, step: 4, seed: 137 }), -300, -20);
  // walls and pillars go on below and lose themselves in the light
  for (const side of [-1, 1]) for (const [far, near, a] of [[5, 2.4, 0.2], [2.4, 1.4, 0.3], [1.4, 0.88, 0.42]]) form(c, [amUfer(side, far, 0), amUfer(side, near, 0), [amUfer(side, near, 0)[0], 700 / near], [amUfer(side, far, 0)[0], 700 / far]], rgba('#0a4a6c', a), sh(0, 0, 0, 260 / near, '#8feadb', a * 0.7));
  for (const x of [-0.58, 0.58]) form(c, [[FLUCHT + x * 440 - 34, 0], [FLUCHT + x * 440 + 34, 0], [FLUCHT + x * 440 + 30, 330], [FLUCHT + x * 440 - 30, 330]], rgba('#125a78', 0.5), sh(0, 0, 0, 200, '#9defe0', 0.4));
  // the bed: pebbles, large ones in front
  const bed = (d) => 262 + 330 / d;
  form(c, [[-300, 1100], [-300, 470], [FLUCHT - 300, 306], [FLUCHT + 300, 306], [2220, 470], [2220, 1100]], '#1d7f92', sh(0, 290, 0, 520, '#8fe6cf', 0.6), sh(0, 1080, 0, 620, '#06304e', 0.9));
  for (const { d, x, r, k } of STEINE) {
    const [px, py, q] = [FLUCHT + (x - FLUCHT) / d ** 0.6, bed(d) + 40 * k, r / d];
    const col = mixHex(['#5f8f9a', '#86a08e', '#4a7a94', '#a39a86'][Math.floor(k * 4)], '#3bb0b4', clamp((d - 1) / 4));
    form(c, (g) => g.ellipse(px + q * 0.2, py + q * 0.42, q * 1.1, q * 0.4, 0, 0, 7), rgba('#04304c', 0.45));
    form(c, (g) => blob(g, [[px - q, py + q * 0.1], [px - q * 0.6, py - q * 0.55], [px + q * 0.2, py - q * 0.68], [px + q * 0.95, py - q * 0.2], [px + q * 0.8, py + q * 0.4], [px - q * 0.5, py + q * 0.5]]), col, sh(px - q * 0.4, py - q, px + q * 0.1, py + q * 0.1, '#e8ffe0', 0.7), sh(px + q, py + q, px, py, '#0a4060', 0.7));
  }
  c.save(); c.globalCompositeOperation = 'screen'; c.lineCap = 'round'; // the net of light on the ground
  const random = prng(9);
  for (let i = 0; i < 120; i += 1) {
    const d = 0.9 + 4.4 * (i / 120) ** 1.4;
    const [x, y, w] = [FLUCHT + (random() - 0.5) * 2600 / d ** 0.6, bed(d) + 30 * random() - 20, 120 / d ** 0.8];
    c.strokeStyle = rgba('#e8ffd8', 0.34); c.lineWidth = 7 / d;
    c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x - w * 0.4, y - 26 / d, x, y + 4 / d); c.quadraticCurveTo(x + w * 0.5, y + 30 / d, x + w, y - 8 / d); c.stroke();
    c.beginPath(); c.moveTo(x, y + 4 / d); c.quadraticCurveTo(x + w * 0.1, y + 40 / d, x - w * 0.3, y + 66 / d); c.stroke();
  }
  c.restore();
});
const UFER = [[468, -168], [468, 900], [-500, 900], [-500, -168]];
const kaimauer = () => art('s3 quay', 1040, 1100, (c) => {
  c.translate(540, 200);
  c.save(); c.beginPath(); UFER.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.clip();
  c.drawImage(plate(1040, 1100, (x, y) => clamp(y < 200 ? 0.3 + 0.62 * clamp((x - 360) / 640) : 0.16 + 0.26 * clamp((x - 500) / 500) * Math.exp(-(y - 200) / 300)), [[0, '#0b2f52'], [0.3, '#3a3a6a'], [0.6, '#a8646a'], [1, '#ffd09a']], { grain: 0.24, step: 3, seed: 141 }), -540, -200);
  const random = prng(19);
  for (let r = 0; r < 14; r += 1) for (let k = 0; k < 7; k += 1) {
    const [x, y, w] = [-560 + k * 168 + (r % 2) * 84, -150 + r * 74, 160];
    const wet = y > -20;
    form(c, rrPts(x, y, w, 66, 12, 40), mixHex(wet ? '#1c5a78' : '#8a5a72', wet ? '#0a3558' : '#5a3a62', random()), sh(x + w, 0, x + w - 60, 0, wet ? '#7fe0d0' : '#ffca90', (wet ? 0.35 : 0.6) * clamp((x + 420) / 700)), sh(0, y, 0, y + 18, wet ? '#5fc8c4' : '#ffe0ac', 0.4));
  }
  form(c, poly(-540, -168, 1040, 26), '#e0a078', sh(480, 0, -100, 0, '#fff0c4', 0.8));
  for (let i = 0; i < 26; i += 1) { const x = -500 + i * 38 + 14 * random(); form(c, (q) => blob(q, [[x - 26, -6], [x, -26 - 20 * random()], [x + 26, -4], [x + 10, 34 + 40 * random()], [x - 14, 26]]), '#3f8a6c', sh(x + 20, -20, x - 20, 20, '#c8f0a8', 0.5)); } // weed on the water line
  c.restore();
});
/** Somebody swims home from work, in a suit. x, y = shoulder at the surface, len = length. Looks right */
const FEIERABEND = [
  { coat: COAT.schiefer, skin: ['#f0c39a', '#fff0d0', '#a0607a'], hair: '#3a2230', bag: 'kopf', tie: '#c9a24a' },
  { coat: COAT.pflaume, skin: ['#8a5238', '#ffcf9a', '#4a2430'], hair: '#1c1226', bag: 'hand', tie: '#4fa0a0' },
  { coat: COAT.captain, skin: ['#d9a070', '#ffe6c0', '#8a4a58'], hair: '#4a3444', bag: 'hut', tie: '#8a9ad0' },
  { coat: COAT.flasche, skin: ['#5e3626', '#e0a070', '#2c1624'], hair: '#140c1c', bag: 'hand', tie: '#d0a878' },
];
function aktentasche(c, x, y, w, { rot = 0, colours = ['#7a4a2c', '#ffd09a', '#34182a'] } = {}) {
  scaled(c, x, y, w / 200, (q) => {
    q.rotate(rot);
    form(q, limb([[-34, -4], [-30, -34], [30, -34], [34, -4]], [7, 7, 7, 7], 30), colours[2]);
    form(q, rrPts(-100, 0, 200, 132, 16, 60), colours[0], sh(-90, -20, 40, 100, colours[1], 0.7), sh(100, 140, 10, 40, colours[2], 0.7));
    form(q, poly(-100, 46, 200, 9), colours[2]);
    form(q, poly(-13, 38, 26, 26), '#e6c070');
  });
}
function schwimmer(ctx, x, y, len, { t = 0, kind = 0, flip = false, seed = 0, shoe = 1, fern = 0 } = {}) {
  const { coat, skin, hair, bag, tie } = FEIERABEND[kind];
  const w = (col) => (fern ? mixHex(col, '#2fa9b0', fern) : col);
  const [base, lit, dark] = coat.map(w);
  const [sk, skL, skD] = skin.map(w);
  const ph = t * 2.5 + seed;
  scaled(ctx, x, y + 5 * Math.sin(ph) * (len / 500), len / 1000, (c) => {
    if (flip) c.scale(-1, 1);
    const kick = (o) => 46 * Math.sin(ph * 1.6 + o);
    const legs = (o, near) => {
      const [knee, foot] = [[-250, 100 + kick(o) * 0.6], [-462, 104 + kick(o - 0.9) * 1.4]];
      form(c, limb([[-40, 84], knee, foot], [58, 44, 32]), mixHex(base, dark, near ? 0.35 : 0.8), sh(0, 0, 0, 110, lit, near ? 0.4 : 0.1));
      if (near && !shoe) form(c, (q) => blob(q, [[-450, 78 + kick(o - 0.9) * 1.4], [-560, 90 + kick(o - 0.9) * 1.6], [-576, 124 + kick(o - 0.9) * 1.6], [-450, 138 + kick(o - 0.9) * 1.4]]), w('#f4ead2'));
      else form(c, (q) => blob(q, [[-446, 70 + kick(o - 0.9) * 1.4], [-540, 70 + kick(o - 0.9) * 1.5], [-590, 100 + kick(o - 0.9) * 1.6], [-580, 134 + kick(o - 0.9) * 1.6], [-446, 142 + kick(o - 0.9) * 1.4]]), w('#2a1a2c'), sh(0, 60, 0, 110, w('#c9906a'), 0.6));
    };
    const pull = 0.5 + 0.5 * Math.sin(ph);
    const arm = (o, near) => {
      const k = 0.5 + 0.5 * Math.sin(ph + o);
      const [e, h] = [[mix(420, 330, k), mix(80, 170, k)], [mix(600, 400, k), mix(40, 260, k)]];
      const turn = Math.atan2(h[1] - e[1], h[0] - e[0]);
      form(c, limb([[h[0] - 10, h[1]], [h[0] + 60 * Math.cos(turn), h[1] + 60 * Math.sin(turn)]], [26, 18], 16), near ? sk : skD, sh(0, h[1] - 40, 0, h[1] + 10, skL, 0.6));
      form(c, limb([[262, 40], e, h], [54, 42, 32]), near ? base : mixHex(base, dark, 0.6), sh(e[0], e[1] - 70, e[0], e[1], lit, near ? 0.6 : 0.2));
    };
    legs(2.6, false);
    arm(0.9, false);
    legs(0, true);
    form(c, limb([[-90, 84], [90, 66], [270, 30]], [78, 96, 84]), base, sh(0, -40, 0, 70, lit, 0.7), sh(0, 180, 0, 80, dark, 0.8));
    // coat tail and tie float behind him
    form(c, (q) => blob(q, [[-20, 0], [-170, 10 + 16 * Math.sin(ph * 0.8)], [-250, 40 + 26 * Math.sin(ph * 0.8 - 1)], [-150, 84], [0, 130]]), mixHex(base, lit, 0.12), sh(0, -20, -60, 60, lit, 0.5));
    form(c, limb([[300, 96], [230, 170 + 14 * Math.sin(ph)], [130, 190 + 24 * Math.sin(ph - 1)], [40, 176 + 30 * Math.sin(ph - 2)]], [14, 20, 26, 8]), w(tie), sh(0, 150, 0, 190, '#ffffff', 0.4));
    // head over the water
    c.save();
    c.translate(372, -96);
    c.rotate(-0.12 + 0.05 * Math.sin(ph));
    form(c, limb([[-50, 96], [-16, 40]], [44, 40], 10), skD);
    form(c, (q) => blob(q, [[-66, -30], [-30, -108], [48, -104], [86, -44], [106, 6], [80, 74], [10, 92], [-50, 50]]), sk, sh(130, -40, 40, 0, skL, 0.8), orb(-20, 90, 90, skD, 0.6));
    form(c, (q) => blob(q, [[-92, 30], [-104, -60], [-50, -132], [44, -130], [88, -70], [30, -64], [-14, -40], [-26, 40], [-70, 60]]), hair, sh(60, -170, -10, -60, w('#ffd09a'), 0.55));
    form(c, circlePts(-20, -4, 12, 20), mixHex(sk, skD, 0.6));
    if (bag === 'kopf') aktentasche(c, -8 + 4 * Math.sin(ph), -252, 230, { rot: 0.05 * Math.sin(ph + 1) });
    if (bag === 'hut') hut(c, 2, -98, 250, { colours: COAT.schiefer, rot: -0.06 });
    c.restore();
    arm(0, true);
    if (bag === 'hand') { form(c, limb([[-10, 40], [-120, 220], [-160, 250]], [6, 6, 6], 20), w('#34182a')); aktentasche(c, -170 + 14 * Math.sin(ph), 258 + 16 * Math.sin(ph * 0.7), 240, { rot: 0.22 + 0.12 * Math.sin(ph * 0.7) }); }
    if (pull > 0.97) c.globalAlpha *= 1;
  });
}
/** An otter treads water: head over the surface, the rest below. up 0..1 = how far it has come up. x, y = surface */
function otterTaucht(ctx, x, y, h, { t = 0, up = 1, front = 1, flip = false, seed = 0, look = 0, held = null } = {}) {
  if (up <= 0) return;
  scaled(ctx, x, y + (1 - up) * h * 0.95, h / 1000, (c) => {
    if (flip) c.scale(-1, 1);
    const [base, lit, dark] = ['#7a5238', '#f0bd84', '#2f1c26'];
    const w = (col, k = 0.3) => mixHex(col, '#1f8f9c', k);
    const sway = Math.sin(t * 2.4 + seed);
    form(c, limb([[0, 560], [30 * sway, 760], [90 * sway, 960]], [64, 44, 14]), w(dark), sh(-60, 0, 0, 0, w(lit), 0.4));
    for (const side of [-1, 1]) { const k = Math.sin(t * 5 + side * 1.5 + seed); form(c, limb([[side * 70, 520], [side * (120 + 30 * k), 660], [side * (150 + 60 * k), 730]], [54, 36, 44]), w(dark), sh(-200, 0, 0, 0, w(lit), 0.3)); }
    form(c, limb([[0, 60], [10 * sway, 300], [0, 540]], [118, 150, 120]), w(base), sh(-160, 0, -20, 0, w(lit), 0.65), sh(160, 0, 40, 0, w(dark), 0.6), sh(0, 0, 0, 200, '#bff5dc', 0.35));
    form(c, limb([[0, 110], [8 * sway, 300], [0, 480]], [66, 88, 60]), w('#d9b78e'), sh(-90, 0, 0, 0, '#fff0d4', 0.5));
    if (held) held(c, 0, 250);
    for (const side of [-1, 1]) form(c, limb([[side * 110, 160], [side * 128, 270], [side * 30, 290 + 10 * sway]], [44, 38, 36]), w(base, 0.2), sh(side * 110 - 60, 0, side * 110, 0, w(lit), 0.5));
    c.save();
    c.translate(0, -72);
    c.rotate(0.05 * sway + look * 0.12);
    c.scale(1.34, 1.34);
    otterKopf(c, { front, l: 0.9, r: 1, wet: 1 });
    c.restore();
  });
}
const OTTER_REIHE = [[600, 0.02, 330], [800, 0.16, 350], [1010, 0.3, 372], [1235, 0.46, 380], [1470, 0.62, 366], [1700, 0.76, 340]];
const SCHUHOTTER = (t, s) => { const r = s.r('3.15'); return { x: mix(2080, 880, s2(lin(r - 1.15, r + 0.2, t))) - 24 * (t - r), y: 6 * Math.sin(t * 1.7), len: 430 }; };
function fluss(ctx, t, s, { shoe = true } = {}) {
  const cam = flussKam(t, s);
  const line = wasserlinie(cam);
  const [r14, r15] = [s.r('3.14'), s.r('3.15')];
  const ot = s.w('otters');
  // town
  flussEbene(ctx, cam, 0.35, (c) => c.drawImage(stadtAmFluss(), -300, -800));
  // far swimmers: only their heads, coming towards us out of the sun
  flussEbene(ctx, cam, 0.55, (c) => {
    for (const [i, [x, h]] of [[1010, 13], [1075, 16], [1172, 15], [1236, 19], [940, 21], [1318, 24]].entries()) {
      const bob = 1.6 * Math.sin(t * 2.2 + i);
      form(c, circlePts(x, -h * 0.55 + bob, h * 0.62, 20), '#4a2a48', sh(x + 14, 0, x, 0, '#ffe0a0', 0.8));
      if (i % 2) form(c, poly(x - h * 0.8, -h * 1.75 + bob, h * 1.6, h * 0.72), '#6a3a34');
    }
  });
  // below the surface
  const surface = (x, k = 1) => line + cam.z * k * (6 * Math.sin(x * 0.0068 + t * 1.7) + 3.4 * Math.sin(x * 0.017 - t * 2.3));
  const under = [...Array.from({ length: 61 }, (_, i) => { const x = -40 + i * 33.4; return [x, surface(x)]; }), [W + 60, H + 60], [-60, H + 60]];
  fenster(ctx, under, (c0) => {
    flussEbene(c0, cam, 0.35, (c) => c.drawImage(unterWasser(), -300, -20));
    // shafts of evening light
    flussEbene(c0, cam, 0.5, (c) => {
      c.save();
      c.globalCompositeOperation = 'screen';
      for (let i = 0; i < 9; i += 1) {
        const x = FLUCHT + (i - 4) * 205 + 26 * Math.sin(t * 0.5 + i * 2);
        const lean = (x - FLUCHT) * 0.62;
        const wide = 34 + 30 * ((i * 7) % 5) / 4;
        c.save();
        c.globalAlpha *= 0.2 + 0.1 * Math.sin(t * 0.9 + i * 1.9);
        form(c, [[x - wide, -10], [x + wide, -10], [x + lean + wide * 2.6, 760], [x + lean - wide * 2.6, 760]], null, sh(x, -40, x + lean * 0.8, 640, '#d8fbd0', 1));
        c.restore();
      }
      c.restore();
    });
    flussEbene(c0, cam, 0.62, (c) => { // further away, bluer
      for (const [i, [x0, y, len, v, kind]] of [[180, 26, 250, 42, 1], [860, 30, 230, 46, 3], [1500, 24, 260, 40, 2]].entries()) schwimmer(c, x0 + v * (t - r14), y, len, { t, kind, seed: i * 2, fern: 0.55 });
      for (let i = 0; i < 24; i += 1) { const [r, q] = [streu(5, i), i % 3]; const [bx, sp] = [500 + r() * 1300, 0.3 + r() * 0.3]; const w = 60 * Math.sin(t * sp + i); const y = 200 + r() * 160; form(c, (g) => blob(g, [[bx + w - 13, y], [bx + w, y - 5], [bx + w + 12, y], [bx + w + 20, y - 6], [bx + w + 20, y + 6], [bx + w, y + 5]]), q ? '#bff0d8' : '#0c5a78'); }
    });
  });
  // the near ones cut the surface
  flussEbene(ctx, cam, 1, (c) => {
    c.drawImage(kaimauer(), -540, -200);
    const go = t - r14;
    const people = [[850, 500, 0, 62, 0], [1500, 540, 1, 58, 2.1], [-330, 500, 2, 60, 4.4]];
    for (const [x0, len, kind, v, seed] of people) schwimmer(c, x0 + v * go, 26, len, { t, kind, seed, shoe: kind === 1 ? 1 - Math.round(lin(ot + 0.3, ot + 0.36, t)) : 1 });
    // under water one of them is already at work on a shoe
    const px = 1500 + 58 * go - 540 * 0.55;
    const near = s2(lin(r14 + 0.7, ot - 0.6, t));
    const off = xo(lin(ot + 0.3, ot + 1.2, t));
    const [ox, oy] = [mix(px - 520, px - 78, near) - off * 160, mix(360, 118, near) + off * 90 + 6 * Math.sin(t * 3)];
    scaled(c, ox, oy, 0.3, (q) => {
      q.rotate(-0.35 + 0.9 * off);
      q.scale(-1, 1);
      const [base, lit, dark] = ['#54483c', '#d9c890', '#1c2a38'];
      const tail = Math.sin(t * 6);
      form(q, limb([[260, 40], [470, 60 + 50 * tail], [650, 20 + 100 * tail]], [74, 48, 12]), base, sh(0, -60, 0, 60, lit, 0.5));
      form(q, limb([[180, 70], [330, 150 - 40 * tail], [420, 190 - 60 * tail]], [44, 32, 40]), dark);
      form(q, limb([[-250, 0], [0, -30], [260, 40]], [96, 122, 90]), base, sh(0, -160, 0, 0, lit, 0.75), sh(0, 160, 0, 20, dark, 0.8));
      if (off > 0) schuh(q, -470, 30, 330, { colours: ['#2a1a2c', '#c9906a', '#140a18'], rot: 0.3, flip: true });
      form(q, limb([[-200, 40], [-330, 60], [-440, 10]], [40, 34, 32]), base, sh(0, 0, 0, 60, lit, 0.5));
      q.save(); q.translate(-330, -60); q.scale(-1.1, 1.1); otterKopf(q, { l: 0.6, r: 0.4 }); q.restore();
    });
    OTTER_REIHE.forEach(([x, wait, h], i) => {
      const up = bk(lin(ot - 0.12 + wait * 0.8, ot + 0.42 + wait * 0.8, t), 1.7) * (1 - s2(lin(r15 - 0.5 + wait * 0.4, r15 - 0.05 + wait * 0.4, t)));
      otterTaucht(c, x, 10 + 6 * Math.sin(t * 1.9 + i), h, { t, up, seed: i, look: Math.sin(t * 1.3 + i) });
    });
  });
  // the skin of the water
  fenster(ctx, under, (c) => form(c, ALL, rgba('#2fb3b4', 0.13)));
  const ridge = Array.from({ length: 61 }, (_, i) => { const x = -40 + i * 33.4; return [x, surface(x)]; });
  form(ctx, [...ridge.map(([x, y]) => [x, y - 5 * cam.z]), ...ridge.map(([x, y], i) => [x, y + cam.z * (7 + 5 * Math.sin(i * 0.8 + t * 2))]).reverse()], rgba('#eafde0', 0.86), sh(0, line - 8, 0, line + 14, '#ffe2a0', 0.6));
  form(ctx, [...ridge.map(([x, y]) => [x, y + 13 * cam.z]), ...ridge.map(([x, y], i) => [x, y + cam.z * (17 + 3 * Math.sin(i * 1.1 - t * 2))]).reverse()], rgba('#0c6a80', 0.4));
  flussEbene(ctx, cam, 1, (c) => {
    for (const [i, [x, wait]] of OTTER_REIHE.entries()) { // rings where they came up
      const k = lin(ot - 0.1 + wait * 0.8, ot + 1.1 + wait * 0.8, t);
      if (k <= 0 || k >= 1) continue;
      c.save(); Object.assign(c, { strokeStyle: rgba('#fffbe0', 0.8 * (1 - k)), lineWidth: 6 * (1 - k) + 1 }); c.beginPath(); c.ellipse(x, 4, 60 + 120 * k, 9 + 8 * k, 0, 0, 7); c.stroke();
      for (let d = 0; d < 6; d += 1) { const a = -0.5 - d * 0.42; const f = k * 1.6; if (f < 1) form(c, circlePts(x + Math.cos(a) * 110 * f, -20 + Math.sin(a) * 120 * f + 150 * f * f, 6 * (1 - f) + 1.5, 10), '#f4ffe8'); }
      c.restore();
    }
    // the one with her shoe
    if (t > r15 - 1.2) {
      const o = SCHUHOTTER(t, s);
      otterTreibt(c, o.x, o.y, o.len, { t, load: shoe ? (q, x, y) => schuh(q, x, y - 6, 420, { colours: SCHUH.girl, rot: -0.06, swing: 0.2 * Math.sin(t * 2.2) }) : null });
      form(c, (q) => { q.moveTo(o.x - 250, 26); for (let i = 1; i <= 20; i += 1) q.lineTo(o.x - 250 + i * 25, 28 + 4 * Math.sin(i + t * 2)); q.quadraticCurveTo(o.x + 160, 92, o.x, 94); q.quadraticCurveTo(o.x - 170, 92, o.x - 250, 26); }, rgba('#2fb3b4', 0.42), sh(0, 24, 0, 44, '#eafde0', 0.7));
    }
    // she sits on the wall. When her shoe swims by, both arms go up
    const oh = xo(lin(r15 + 0.05, r15 + 0.5, t));
    const swing = Math.sin(t * 2.1);
    const sit = { ...POSE3.gruebelt, lN: [[222, -8], [236 + 40 * swing, 196]], lF: [[234, 0], [262 - 44 * swing, 186]], toeN: 0.2, toeF: 0.35 };
    const cry = { ...sit, lean: -0.06, head: -0.18, aN: [[190, -290], [300, -420]], aF: [[230, -230], [370, -330]] };
    form(c, (q) => q.ellipse(400, -162, 104, 10, 0, 0, 7), rgba('#2a1440', 0.4));
    maedchen(c, 420, -188, 336, posen(sit, cry, oh), { t, l: 0.45, r: 1, top: oh * 0.6 });
  });
  // close to the lens: a rail of the landing, out of focus
  flussEbene(ctx, cam, 1.5, (c) => c.drawImage(soft('s3 reeds', 520, 900, (q) => { for (let i = 0; i < 9; i += 1) form(q, limb([[150 + i * 34, 900], [160 + i * 30 + (i % 3) * 20, 480], [120 + i * 46, 90 + (i % 4) * 70]], [13, 11, 3], 24), i % 2 ? '#0b4a58' : '#12384e', sh(100 + i * 30, 0, 160 + i * 34, 0, '#9fd8a0', 0.4)); }, 9, 2), 1830, 40, 520, 900));
}
/** The page comes off its ropes, falls and is water: the ruled lines are waves */
const segelWirdWasser = (next) => ({ k: 'fn', lead: 0.45, dur: 1.3, fn(ctx, u, before, after, t) {
  before(ctx);
  const line = wasserlinie(flussKam(t, next.s));
  const wide = s2(lin(0.04, 0.5, u));
  const fall = s2(lin(0.12, 0.92, u));
  const drop = s2(lin(0, 0.34, u));
  const wave = (x) => (10 + 26 * Math.sin(Math.PI * clamp(u * 1.1))) * Math.sin(x * 0.0062 + u * 7) + 12 * Math.sin(x * 0.015 - u * 9) * (1 - fall);
  const [l, r] = [mix(590, -80, wide), mix(1372, W + 80, wide)];
  const top = (x) => mix(76, line, fall) + wave(x) * Math.min(1, u * 5) * (1 - 0.9 * lin(0.8, 1, u));
  const foot = mix(800, H + 90, drop);
  const xs = Array.from({ length: 41 }, (_, i) => mix(l, r, i / 40));
  const cover = H * 1.2 * s2(lin(0, 0.26, u));
  // the new sky stands above the falling edge
  const sky = [[l, -80], ...xs.map((x) => [x, top(x) + 2]), [r, -80]];
  fenster(ctx, sky, (c) => { c.globalAlpha *= s2(lin(0, 0.1, u)); after(c); });
  fenster(ctx, poly(-100, -100, W + 200, cover + 100), (c0) => fenster(c0, [...xs.map((x) => [x, top(x)]), [r, foot], [l, foot]], (c) => {
    form(c, ALL, mixHex('#f4ecd8', '#6fd0c4', step16(lin(0.2, 0.7, u))), sh(0, top(960) - 20, 0, top(960) + 420, '#ffffff', 0.7 * (1 - u)), sh(0, H, 0, H * 0.45, mixHex('#c79a96', '#0f6f8c', step16(lin(0.1, 0.6, u))), 0.8));
    c.save();
    c.globalAlpha *= s2(lin(0.45, 1, u));
    after(c);
    c.restore();
    for (let i = 0; i < 9; i += 1) {
      const y = (x) => top(x) + 70 + i * mix(68, 96, fall) + 9 * Math.sin(x * 0.01 + i + u * 8);
      form(c, [...xs.map((x) => [x, y(x)]), ...xs.map((x) => [x, y(x) + 5 + 4 * Math.sin(x * 0.02 + i)]).reverse()], rgba(mixHex('#8fb0c8', '#eafde0', step16(u)), 0.6 * (1 - lin(0.7, 1, u))));
    }
  }));
  if (u >= 1) after(ctx);
} });

// ═══ 3.16, 3.17 · the shoe store of the otters, under the bridge, cut open ═══
const LAGER = { ground: 838, hole: [742, 214, 104], boards: { SIZE: [1010, 236], COLOR: [1290, 236], TASTE: [1570, 236] }, rows: [392, 520, 648, 776] };
const ORANGE = [1318, 520]; // where the second orange shoe lands: foot of the shoe
const lagerKam = (t, s) => {
  const u = q4(lin(s.r('3.17') - 0.5, s.r('3.17') + 0.75, t));
  const z = Math.exp(mix(Math.log(mix(3.05, 3.2, share(s, t))), Math.log(mix(1, 1.035, lin(s.r('3.17'), s.b, t))), u));
  const f = [mix(1372, 960, u), mix(470, 540, u)];
  return { s: z, x: W / 2 - z * f[0], y: H / 2 - z * f[1] };
};
const HOEHLE = [[150, 900], [92, 760], [118, 560], [210, 380], [380, 210], [600, 92], [860, 60], [1180, 74], [1480, 60], [1720, 120], [1830, 260], [1862, 520], [1840, 760], [1800, 900]];
const SCHUHFARBEN = [['#e2b04a', '#fff0b0', '#8a5a1e'], ['#5f9a62', '#d8f0a8', '#22483e'], ['#3f7fb0', '#c0e4f8', '#1a3260'], ['#8468b0', '#e8d4ff', '#3c2560'], ['#e8dcc4', '#ffffff', '#9a8478']];
const regalSchuh = (c, x, y, len, colours, bites = 0, flip = false) => {
  if (!bites) { schuh(c, x, y, len, { colours, laces: len > 60, flip }); return; }
  c.drawImage(art(`s3 bitten ${colours[0]} ${bites}`, 260, 200, (q) => { // a piece is missing, with teeth marks
    schuh(q, 130, 168, 210, { colours, laces: false });
    q.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < bites; i += 1) { const [bx, by] = [[212, 96], [52, 62], [150, 40]][i]; for (const [dx, dy, r] of [[0, 0, 24], [-20, 13, 17], [17, 17, 17], [-3, 27, 17]]) { q.beginPath(); q.arc(bx + dx, by + dy, r, 0, 7); q.fill(); } }
  }, 2.4), x - len * 0.62, y - len * 0.8, len * 1.24, len * 0.954);
};
const lagerBild = () => art('s3 shoe store', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  // earth and the stones of the bridge
  c.drawImage(plate(W + 200, H + 200, (x, y) => clamp(0.14 + 0.2 * (fbm(x / 130, y / 90) - 0.3) + 0.2 * Math.exp(-(((y - 160) / 260) ** 2))), [[0, '#150c26'], [0.3, '#33203f'], [0.6, '#5a3a4a'], [1, '#8a5a4a']], { grain: 0.3, step: 4, seed: 151 }), -100, -100);
  const random = prng(33);
  for (let i = 0; i < 120; i += 1) { const [x, y, r] = [-60 + random() * 2040, -60 + random() * 1200, 10 + 30 * random()]; form(c, (q) => blob(q, [[x - r, y], [x - r * 0.3, y - r * 0.6], [x + r, y - r * 0.2], [x + r * 0.7, y + r * 0.5], [x - r * 0.6, y + r * 0.6]]), mixHex('#4a3048', '#6a4a56', random()), sh(x, y - r, x, y + r * 0.4, '#b08074', 0.4)); }
  fenster(c, (q) => blob(q, HOEHLE), (q) => {
    q.drawImage(plate(W + 200, H + 200, (x, y) => clamp(0.12 + 0.86 * Math.exp(-((Math.hypot((x - 1290) / 820, (y - 480) / 470)) ** 1.7)) + 0.09 * (fbm(x / 60, y / 60) - 0.5)), [[0, '#2a1436'], [0.3, '#6a3442'], [0.6, '#c0703e'], [0.84, '#f0b060'], [1, '#ffe2a0']], { grain: 0.26, step: 4, seed: 152 }), -100, -100);
    // vault of stones, in arcs
    for (let i = 0; i < 26; i += 1) { const a = Math.PI + (i / 26) * Math.PI; for (const [r, k] of [[1, 0.5], [0.86, 0]]) { const a1 = a + (k * Math.PI) / 26; const [x, y] = [975 + Math.cos(a1) * 900 * r, 900 + Math.sin(a1) * 850 * r]; scaled(q, x, y, 1, (g) => { g.rotate(a1 + Math.PI / 2); form(g, rrPts(-46, -46, 92, 82, 12, 40), mixHex('#6a3a46', '#8a5048', random()), sh(0, 60, 0, -30, '#ffc070', 0.5), sh(0, -60, 0, 10, '#2a1436', 0.6)); }); } }
    // floor
    form(q, poly(-60, LAGER.ground, W + 120, 400), '#7a4634', sh(0, LAGER.ground - 6, 0, LAGER.ground + 40, '#ffd48a', 0.8), sh(0, 1080, 0, 880, '#2a1230', 0.8));
    // water in the entrance
    form(q, [[-60, 862], [300, 862], [250, 900], [330, 1100], [-60, 1100]], '#1f8f9c', sh(0, 850, 0, 900, '#c8f6e0', 0.8), sh(0, 1100, 0, 900, '#083a5e', 0.8));
  });
  // rim of the opening
  form(c, (q) => { blob(q, HOEHLE); }, null, (q) => { q.strokeStyle = rgba('#ffcf8a', 0.35); q.lineWidth = 16; q.beginPath(); blob(q, HOEHLE); q.stroke(); });
  // round opening to the evening sky
  const [hx, hy, hr] = LAGER.hole;
  form(c, circlePts(hx, hy, hr + 26, 80), '#8a5a4e', sh(hx, hy + hr + 40, hx, hy - 20, '#ffd49a', 0.7), sh(hx, hy - hr - 40, hx, hy, '#2a1436', 0.7));
  form(c, circlePts(hx, hy, hr, 80), '#1a2260', sh(hx, hy + hr, hx, hy - hr * 0.6, '#e0857a', 0.85), orb(hx + 20, hy + hr, hr * 1.1, '#ffc27a', 0.6));
  for (const [sx, sy] of [[-40, -46], [30, -62], [58, -14], [-66, 4]]) form(c, circlePts(hx + sx, hy + sy, 3, 10), '#fff4d8');
  // the shelves
  for (const [name, [x, y]] of Object.entries(LAGER.boards)) {
    form(c, poly(x - 16, 318, 262, LAGER.ground - 318), '#4a2630', sh(x - 20, 0, x + 120, 0, '#8a4a34', 0.6), sh(0, 830, 0, 500, '#24102a', 0.6));
    for (const px of [x - 22, x + 238]) form(c, poly(px, 300, 16, LAGER.ground - 300), '#9a6238', sh(px - 2, 0, px + 12, 0, '#ffe0a0', 0.8));
    for (const ry of LAGER.rows) { form(c, poly(x - 22, ry + 12, 276, 9), rgba('#1c0c24', 0.6)); form(c, poly(x - 22, ry, 276, 13), '#b87a44', sh(0, ry - 2, 0, ry + 8, '#fff0b8', 0.9)); }
    // sign on two strings
    for (const dx of [40, 190]) form(c, poly(x + dx, y - 46, 3, 60), '#e8c890');
    form(c, [[x + 6, y - 4], [x + 224, y + 4], [x + 220, y + 66], [x + 2, y + 60]], '#e8c48a', sh(x, y - 10, x + 160, y + 60, '#fff4d0', 0.8), sh(x + 230, y + 70, x + 120, y + 20, '#a8703e', 0.6));
    type(c, name, x + 113, y + 49, { size: 52, align: 'center', color: '#3a1c34' });
  }
  const [sx, cx, tx] = ['SIZE', 'COLOR', 'TASTE'].map((n) => LAGER.boards[n][0]);
  LAGER.rows.forEach((ry, r) => {
    [[30, 36, 42, 48], [54, 60, 66], [84, 98], [188]][r].reduce((x, len, i) => { regalSchuh(c, x + len * 0.52, ry, len, [SCHUH.grau, SCHUH.you, SCHUHFARBEN[2], SCHUH.child, SCHUHFARBEN[3]][(r + i) % 5]); return x + len * 1.14 + 6; }, sx + 4);
    if (r !== 1) [0, 1, 2].forEach((i) => regalSchuh(c, cx + 42 + i * 72, ry, 74, SCHUHFARBEN[[0, 0, 1, 2][r] + (r === 3 && i === 2 ? 1 : 0)]));
    [0, 1].forEach((i) => regalSchuh(c, tx + 62 + i * 108, ry, 96, [SCHUH.you, SCHUHFARBEN[4], SCHUH.grau, SCHUHFARBEN[1], SCHUH.child, SCHUHFARBEN[0], SCHUH.you, SCHUHFARBEN[3]][r * 2 + i], 1 + ((r + i) % 3)));
  });
  // two strokes in chalk on a slate
  form(c, rrPts(1430, 424, 76, 74, 6, 40), '#7a4a2c', sh(1420, 420, 1470, 470, '#ffd9a0', 0.7));
  form(c, poly(1437, 431, 62, 60), '#2a2a48', sh(1437, 431, 1490, 490, '#5a5a86', 0.5));
}, 2);
function lager(ctx, t, s, { shoe = true } = {}) {
  const cam = lagerKam(t, s);
  scaled(ctx, cam.x, cam.y, cam.s, (c) => {
    c.drawImage(lagerBild(), -100, -100, W + 200, H + 200);
    // lamp that swings
    const swing = 0.05 * Math.sin(t * 1.3);
    halo(c, 1290, 300, 700, '#ffc870', 0.34);
    regalSchuh(c, 1268, ORANGE[1], 88, SCHUH.girl);
    const land = s.a - 0.16;
    if (shoe) schuh(c, ORANGE[0] + 52, ORANGE[1] - 14 * Math.abs(ring(t - land, 1.7, 5)), 92, { colours: SCHUH.girl, rot: 0.16 * ring(t - land, 2.6, 5), swing: 0.7 * ring(t - land, 1.8, 2.2) });
    for (const [i, x] of [1455, 1478].entries()) { // the tally: the second stroke is made now
      const k = i ? lin(s.w('second') - 0.05, s.w('second') + 0.22, t) : 1;
      if (k > 0) form(c, limb([[x + 2, 443], [x - 2, 443 + 36 * k]], [3, 3.4], 12), '#fff6dc');
    }
    // single socks on a line: this too has its order
    const cord = (k) => [mix(196, 992, k), 470 + 74 * Math.sin(Math.PI * k) - 40 * k];
    form(c, limb(Array.from({ length: 13 }, (_, i) => cord(i / 12)), [2.4, 2.4], 30), '#f0d8a8');
    for (let i = 0; i < 8; i += 1) {
      const [sx, sy] = cord((i + 0.7) / 8.4);
      const [col, stripe] = [['#5f9a62', '#e8dcc4'], ['#8468b0', '#e2b04a'], ['#e8dcc4', '#3f7fb0'], ['#e2b04a', '#8a4a34'], ['#3f7fb0', '#e8dcc4'], ['#4b4a66', '#8468b0'], ['#c98a9a', '#5f9a62'], ['#6a4a3a', '#e2b04a']][i];
      scaled(c, sx, sy, 0.62 + 0.07 * (i % 4), (q) => {
        q.rotate(0.07 * Math.sin(t * 1.6 + i));
        form(q, (g) => blob(g, [[-26, 0, 1], [26, 0, 1], [28, 96], [74, 128], [72, 158], [20, 164], [-26, 130]]), col, sh(60, 0, 10, 0, '#fff0c0', 0.6), sh(-30, 0, 4, 0, '#2a1436', 0.45));
        form(q, poly(-26, 16, 53, 12), stripe); form(q, poly(-26, 40, 53, 12), stripe);
        form(q, poly(-5, -18, 10, 32), '#d8a860');
      });
    }
    // the chain: every otter throws its shoe on to the next
    const T0 = 0.92;
    const beat = ((t - s.a) % T0) / T0;
    const where = [300, 456, 612, 768, 924];
    const hold = s2(lin(0, 0.42, beat));
    const reach = beat < 0.42 ? mix(0.1, 1, hold) : mix(1, 0.1, s2(lin(0.5, 0.95, beat)));
    const count = Math.floor((t - s.a) / T0);
    const h = 300;
    const handAtR = (r) => [mix(170, 330, r) * h / 1000, mix(-430, -500, r) * h / 1000];
    where.forEach((x, i) => {
      form(c, (q) => q.ellipse(x - 10, LAGER.ground + 8, 66, 11, 0, 0, 7), rgba('#1c0c24', 0.5));
      otter(c, x, LAGER.ground + 8, h, { t, seed: i, reach, nod: -0.12 + 0.26 * reach, l: 0.35, r: 1 });
    });
    for (let i = -1; i < where.length; i += 1) {
      const kind = ((count - i) % 6 + 6) % 6;
      const col = [SCHUHFARBEN[0], SCHUH.grau, SCHUHFARBEN[1], SCHUH.you, SCHUHFARBEN[3], SCHUHFARBEN[2]][kind];
      const from = i < 0 ? [250, LAGER.ground + 60] : [where[i], LAGER.ground + 8];
      if (beat < 0.42) { if (i >= 0) { const [hx, hy] = handAtR(reach); schuh(c, from[0] + hx + 8, from[1] + hy + 6, 66, { colours: col, laces: false }); } } else {
        const f = lin(0.42, 1, beat);
        const [ax, ay] = i < 0 ? [250, LAGER.ground + 70] : [from[0] + handAtR(1)[0] + 8, from[1] + handAtR(1)[1] + 6];
        const next = i + 1 < where.length ? [where[i + 1] + handAtR(0.1)[0] + 8, LAGER.ground + 8 + handAtR(0.1)[1] + 6] : [1050, LAGER.rows[3] - 10];
        if (i + 1 < where.length) schuh(c, mix(ax, next[0], f), mix(ay, next[1], f) - 96 * 4 * f * (1 - f), 66, { colours: col, laces: false, rot: f * 6.283 });
      }
    }
    // one tastes, one counts
    otter(c, 1792, LAGER.ground + 10, 262, { t, flip: true, seed: 5, reach: 0.02, lift: 0.62 + 0.06 * Math.sin(t * 9), nod: 0.08 * Math.sin(t * 9), l: 1, r: 0.3, held: (q, [hx, hy]) => schuh(q, hx + 40, hy + 20, 250, { colours: SCHUHFARBEN[4], rot: -0.9, laces: false }) });
    const nod = 0.16 * Math.sin(t * 6.8);
    form(c, poly(1122, 800, 96, 60), '#7a4a2c', sh(1116, 790, 1180, 850, '#ffd9a0', 0.8)); // on a box
    form(c, poly(1122, 826, 96, 5), '#3a1c30');
    otter(c, 1172, 800, 288, { t, seed: 3, board: true, reach: 0.12, nod, l: 1, r: 0.6 });
  });
  // a root in front of the lens
  const near = clamp((1.8 - cam.s) / 0.8);
  if (near > 0) ctx.drawImage(soft('s3 cave root', 900, 420, (q) => { form(q, (g) => blob(g, [[-60, -60], [700, -60], [520, 60], [360, 90], [250, 190], [90, 230], [-60, 400]]), '#160a22', sh(400, 260, 200, 60, '#7a4438', 0.5)); }, 14), -120 - 300 * (1 - near), -90, 900, 420);
}
/** Her shoe flies off the belly, and the dark behind it is the cave */
const schuhInsRegal = (next) => ({ k: 'fn', lead: 0.42, dur: 1.1, fn(ctx, u, before, after, t, s) {
  const [cam, to] = [flussKam(t, s), lagerKam(t, next.s)];
  const o = SCHUHOTTER(t, s);
  const from = [W / 2 + cam.z * (o.x - cam.cx) - 4, wasserlinie(cam) + cam.z * (o.y - 46)];
  const goal = [to.x + to.s * (ORANGE[0] + 52), to.y + to.s * ORANGE[1]];
  const go = s2(lin(0.02, 0.86, u));
  const at0 = [mix(from[0], goal[0], go), mix(from[1], goal[1], go) - 330 * Math.sin(Math.PI * go)];
  if (u <= 0) { before(ctx); return; }
  fluss(ctx, t, s, { shoe: false });
  // the arch opens round the shoe
  const big = s2(lin(0.08, 0.92, u));
  const r = 1500 * big ** 1.25;
  const cx = mix(at0[0], W / 2, big);
  const cy = mix(at0[1], H / 2 + 200, big);
  const arch = (k) => (q) => { q.moveTo(cx - r - k, H * 2); q.lineTo(cx - r - k, cy); q.arc(cx, cy, r + k, Math.PI, 0); q.lineTo(cx + r + k, Math.min(H * 2, cy + r * 1.2)); q.lineTo(cx - r - k, Math.min(H * 2, cy + r * 1.2)); q.closePath(); };
  if (r > 4) {
    form(ctx, arch(46 * Math.min(1, big * 3)), '#8a5a72', sh(cx, cy - r - 60, cx, cy - r + 20, '#ffd9a0', 0.8));
    fenster(ctx, arch(0), (c) => { lager(c, t, next.s, { shoe: false }); form(c, ALL, rgba('#1c0c24', 0.86 * (1 - s2(lin(0.3, 0.8, u))))); });
  }
  if (u < 1) schuh(ctx, at0[0], at0[1], mix(180 * cam.z, 92 * to.s, go), { colours: SCHUH.girl, rot: -0.06 + 6.283 * go + 0.06 * go, swing: 0.8 * Math.sin(u * 14) }); else after(ctx);
} });

// ═══ 3.18 to 3.20 · in bed, and the lamps that have learned to go dark ═══
const DACHFENSTER = [1330, 392, 262];
const zimmer = () => art('s3 attic', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => clamp(0.1 + 0.62 * Math.exp(-((Math.hypot((x - 1330) / 720, (y - 520) / 560)) ** 1.5)) + (Math.abs(((x + y * 0.02) / 96) % 1 - 0.5) > 0.47 ? -0.05 : 0)), [[0, '#0a0f34'], [0.3, '#232258'], [0.58, '#5c3f74'], [0.84, '#b9727a'], [1, '#f0b288']], { grain: 0.26, step: 4, seed: 161 }), -100, -100);
  // the slope of the roof with its beams
  form(c, [[-100, -100], [960, -100], [-100, 640]], '#141440', sh(700, 400, 200, 60, '#4a3a72', 0.6));
  form(c, [[960, -100], [1016, -100], [-100, 690], [-100, 640]], '#5a3c5c', sh(560, 330, 470, 230, '#f0b288', 0.6));
  for (const [x, y] of [[640, 126], [260, 392]]) form(c, [[x, y], [x + 34, y - 24], [x + 34, H + 100], [x, H + 100]], '#3a2856', sh(x + 40, 0, x + 6, 0, '#d8907c', 0.6));
  // things on the wall
  form(c, poly(1690, 470, 330, 16), '#5a3448', sh(1690, 466, 1800, 480, '#f0b288', 0.7));
  for (const [x, h, w, col] of [[1712, 96, 30, '#4a6a8a'], [1744, 120, 24, '#8a6a4a'], [1770, 84, 34, '#5a4a80'], [1806, 108, 26, '#3a6a62']]) form(c, poly(x, 470 - h, w, h), col, sh(x - 4, 0, x + 14, 0, '#ffd0a0', 0.6));
}, 1);
/** The street seen from her window. on(i) = brightness of lamp pair i. stars(j) 0..1 = how much of piece j of the sky has come */
const GASSE = { vx: 960, y: 640 };
const LAMPEN = [1.15, 1.5, 2, 2.7, 3.7, 5.2, 7.6]; // depth of the pairs, the nearest first
const gassePt = (side, d, h, w = 780) => [GASSE.vx + (side * w) / d, GASSE.y + (420 - h) / d];
const gasseHaus = (nacht) => art(`s3 lane ${nacht}`, 2320, 1500, (c) => { // nacht 0 = lit by the lamps, 1 = dark
  c.translate(200, 300);
  form(c, [[-200, 1200], [GASSE.vx - 60, GASSE.y + 6], [GASSE.vx + 60, GASSE.y + 6], [2120, 1200]], nacht ? '#0d1238' : '#5a3a56', sh(0, 1200, 0, 700, nacht ? '#05081f' : '#2a1a40', 0.8));
  for (let i = 0; i < 16; i += 1) { const d = 1 + i * 0.55; form(c, [gassePt(-1, d, 0, 560), gassePt(1, d, 0, 560), gassePt(1, d + 0.05, 0, 560), gassePt(-1, d + 0.05, 0, 560)], rgba(nacht ? '#2a3470' : '#f0b070', 0.22)); }
  const cuts = [9.4, 7, 5.2, 4, 3.1, 2.4, 1.9, 1.5, 1.2, 0.95, 0.72];
  for (const side of [-1, 1]) cuts.slice(0, -1).forEach((far, i) => {
    const near = cuts[i + 1];
    const random = prng(i * 7 + side + 90);
    const high = 720 + 260 * random();
    const d = (far + near) / 2;
    const fog = clamp((d - 1) / 8);
    const base = nacht ? mixHex('#0b1036', '#1a2258', fog) : mixHex(['#6a4468', '#4a4a78', '#7a4a5a', '#3f4f72'][(i + (side > 0 ? 1 : 0)) % 4], '#c08068', fog * 0.8);
    const gable = [gassePt(side, far, high), gassePt(side, (far + near) / 2, high + 170), gassePt(side, near, high), gassePt(side, near, 0), gassePt(side, far, 0)];
    form(c, gable, base, sh(0, GASSE.y + 420 / d, 0, GASSE.y + (420 - high * 0.6) / d, nacht ? '#1c2560' : '#ffb870', nacht ? 0.4 : 0.6), sh(0, gable[1][1] - 20, 0, gable[1][1] + 260 / d, nacht ? '#050820' : '#1c1440', 0.8));
    for (let r = 0; r < 5; r += 1) for (let k = 0; k < 2; k += 1) {
      const [d0, d1] = [mix(far, near, (k + 0.24) / 2), mix(far, near, (k + 0.7) / 2)];
      const y0 = 190 + r * 140;
      if (y0 > high - 60) continue;
      form(c, [gassePt(side, d0, y0 + 84), gassePt(side, d1, y0 + 84), gassePt(side, d1, y0), gassePt(side, d0, y0)], nacht ? '#070b28' : '#2a1f4a', sh(gassePt(side, d0, 0)[0], 0, gassePt(side, d1, 0)[0], 0, nacht ? '#36468c' : '#e0a080', 0.4));
    }
  });
});
const STUECKE = [[330, 830], [610, 640], [860, 470], [1120, 420], [1350, 250], [1640, 210], [1900, 90]];
const sternStueck = (i) => memo(`s3 star piece ${i}`, () => { // a soft patch cut from the finished sky
  const [x0, y0] = STUECKE[i];
  const mask = pixels(`s3 star mask ${i}`, 530, 295, (x, y) => { // every pixel is shared among the patches, their sum is 1
    let sum = 0;
    let own = 0;
    STUECKE.forEach(([px, py], j) => { const w = Math.exp(-((Math.hypot(x * 4 - px, (y * 4 - py) * 0.7) / 300) ** 2)) + 1e-5; sum += w; if (j === i) own = w; });
    return [255, 255, 255, own / sum];
  });
  return art(`s3 star patch ${i} ${x0} ${y0}`, 2120, 1180, (c) => { c.drawImage(mask, 0, 0, 2120, 1180); c.globalCompositeOperation = 'source-in'; c.drawImage(milchstrasse(), 0, 0); });
});
const LAMPE_AUS = (s, i) => mix(s.w('go dark') - 0.25, s.w('stars') + 0.05, i / 6);
function gasse(ctx, t, s, { girl = 1, sink = 0, sky = null } = {}) {
  const tilt = q4(lin(s.w('and the stars') - 0.4, s.b - 0.4, t));
  const push = share(s, t);
  const on = (i) => { const t0 = LAMPE_AUS(s, i); const f = lin(t0, t0 + 0.45, t); return f <= 0 ? 1 : (1 - f) * (0.86 + 0.14 * Math.cos(f * 13)); };
  const lit = LAMPEN.reduce((a, _, i) => a + on(i), 0) / 7;
  const dy = mix(0, 300, tilt) + 900 * sink;
  const [skyX, skyY, skyZ] = [-100 - 30 * push, -110 + 300 * tilt * 0.34, 1].map((v, i) => (sky ? mix(v, sky[i], sink) : v));
  const z = mix(1.02, 1.08, push);
  // the sky over the city: first a brown glow, then piece by piece the Milky Way
  ctx.drawImage(memo('s3 dark sky', () => plate(W + 200, H + 300, (x, y) => clamp(0.1 + 0.2 * (y / H)), [[0, '#04061c'], [0.5, '#0d1444'], [1, '#22286a']], { grain: 0.2, step: 6, seed: 171 })), -100, -100);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  STUECKE.forEach((_, i) => {
    const a = s2(lin(LAMPE_AUS(s, i) - 0.05, LAMPE_AUS(s, i) + 0.75, t));
    if (a <= 0) return;
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.drawImage(sternStueck(i), skyX, skyY + 10 * (1 - a), 2120 * skyZ, 1180 * skyZ);
    ctx.restore();
  });
  ctx.restore();
  if (lit < 0.6) funkeln(ctx, t, 26, 9, [0, 0, W, 620 + dy], s2(lin(0.6, 0, lit)) * (1 - sink));
  const glow = memo('s3 city glow', () => plate(W + 200, H + 300, (x, y) => clamp(0.24 + 0.72 * (y / 760) ** 1.6 + 0.12 * (fbm(x / 300, y / 80) - 0.5)), [[0, '#2a1c4a', 0.9], [0.4, '#6a3f5a', 0.92], [0.7, '#c07a58', 0.95], [1, '#ffbf78', 1]], { grain: 0.24, step: 5, seed: 172 }));
  if (lit > 0.01) { ctx.save(); ctx.globalAlpha *= clamp(lit * 1.02) ** 0.8; ctx.drawImage(glow, -100, -100 + dy * 0.5); ctx.restore(); }
  scaled(ctx, W / 2 - z * GASSE.vx, GASSE.y + dy - z * GASSE.y, z, (c) => {
    c.drawImage(gasseHaus(1), -200, -300);
    if (lit > 0.01) { // the lit street is laid over it band by band, from the far end to the lens
      LAMPEN.forEach((d, i) => {
        const a = on(i);
        if (a <= 0.01) return;
        const [dn, df] = [i ? (LAMPEN[i - 1] + d) / 2 : 0.5, i < 6 ? (LAMPEN[i + 1] + d) / 2 : 40];
        c.save();
        c.beginPath();
        for (const side of [-1, 1]) { const [n, f] = [gassePt(side, dn, 0), gassePt(side, df, 0)]; if (side < 0) { c.moveTo(n[0], -300); c.lineTo(f[0], -300); c.lineTo(...f); c.lineTo(...n); } else { c.moveTo(f[0], -300); c.lineTo(n[0], -300); c.lineTo(...n); c.lineTo(...f); } c.closePath(); }
        const [yn, yf] = [GASSE.y + 420 / dn, GASSE.y + 420 / df];
        c.moveTo(gassePt(-1, df, 0)[0], yf); c.lineTo(gassePt(1, df, 0)[0], yf); c.lineTo(gassePt(1, dn, 0)[0], yn); c.lineTo(gassePt(-1, dn, 0)[0], yn); c.closePath();
        c.clip();
        c.globalAlpha *= a;
        c.drawImage(gasseHaus(0), -200, -300);
        c.restore();
      });
    }
    // lamps, far ones first
    for (let i = 6; i >= 0; i -= 1) {
      const d = LAMPEN[i];
      const a = on(i);
      for (const side of [-1, 1]) {
        const [x, y] = gassePt(side, d, 0, 560);
        const k = 1 / d;
        const arm = -side * 64 * k;
        form(c, limb([[x, y], [x, y - 420 * k], [x + arm * 0.4, y - 474 * k], [x + arm, y - 470 * k]], [9 * k, 7 * k, 5 * k, 5 * k], 30), mixHex('#0a0f30', '#3a2440', a), a > 0.05 ? sh(x + arm, 0, x - arm * 0.3, 0, '#ffd59a', 0.7 * a) : null);
        if (a > 0.02) { halo(c, x + arm, y - 440 * k, 260 * k, '#ffc878', 0.85 * a); halo(c, x + arm, y + 4 * k, 330 * k, '#ffb868', 0.5 * a, { flat: 0.2 }); }
        form(c, [[x + arm - 26 * k, y - 446 * k], [x + arm - 15 * k, y - 480 * k], [x + arm + 15 * k, y - 480 * k], [x + arm + 26 * k, y - 446 * k]], mixHex('#0a0f30', '#fff0c0', a));
      }
    }
    // the last one walks home. He stops where the last lamp was and looks up
    const w0 = s.a - 0.7;
    const stop = s.w('and the stars') + 0.5;
    const way = (tt) => { const k = clamp((tt - w0) / (stop - w0)); return k; };
    const depth = 1.32 + 2.6 * way(t) ** 1.25;
    const [px, py] = gassePt(-0.12, depth, 0);
    const h = 330 / depth * 1.12;
    const amp = 1 - s2(lin(stop - 0.35, stop, t));
    if (lit > 0.05) form(c, (q) => blob(q, [[px - h * 0.1, py], [px + h * 0.12, py], [px + h * 0.2, py + h * 0.6 * lit], [px - h * 0.2, py + h * 0.6 * lit]]), rgba('#12103a', 0.5 * lit));
    personF(c, px, py, h, { look: dress(COAT.schiefer, 'deep'), hair: 'short', back: 1, t, ph: (t - w0) * 1.15, amp, nod: 0.9 * s2(lin(stop - 0.1, stop + 0.4, t)), l: 0.25 + 0.65 * lit, r: 0.25 + 0.65 * lit });
  });
  // her own window at the left edge: dark frame, she leans out
  const gx = -60 * tilt;
  ctx.save();
  ctx.translate(gx, dy * 1.25);
  form(ctx, [[-60, -500], [196, -500], [196, 1500], [-60, 1500]], '#080c2a', sh(210, 0, 90, 0, mixHex('#5a6ad0', '#c87a60', step16(lit)), 0.55));
  for (let i = 0; i < 13; i += 1) form(ctx, poly(-60, -380 + i * 128 + (i % 2) * 6, 250, 5), rgba('#050820', 0.7));
  form(ctx, poly(20, 556, 214, 26), '#2a2456', sh(0, 550, 0, 574, mixHex('#aab8ff', '#ffc890', step16(lit)), 0.7));
  if (girl) maedchen(ctx, 104, 566, 460, { ...POSE3.gruebelt, lean: 0.42, head: -0.15 - 0.5 * tilt, aN: [[170, -40], [226, -196]], aF: [[190, -40], [250, -190]] }, { t, legs: false, l: 0.12, r: 0.9 });
  form(ctx, poly(-60, 582, 262, 900), '#0b1034', sh(210, 0, 90, 0, mixHex('#5a6ad0', '#c87a60', step16(lit)), 0.5));
  ctx.restore();
}
/** Round window with its cross of bars */
function rundfenster(c, x, y, r, { view = null, wood = '#4a2c4a', lit = '#f0b288', bars = 1 } = {}) {
  form(c, circlePts(x, y, r + 30, 100), wood, sh(x, y + r + 40, x, y, lit, 0.6), sh(x, y - r - 40, x, y, '#0a0a2c', 0.7));
  if (view) fenster(c, (q) => q.arc(x, y, r, 0, 7), view);
  if (bars) for (const pts of [poly(x - 8, y - r - 4, 16, 2 * r + 8), poly(x - r - 4, y - 8, 2 * r + 8, 16)]) form(c, pts, wood, sh(x - r, y - 20, x + r, y + 20, lit, 0.4));
}
function imBett(ctx, t, s) {
  const u = share(s, t);
  const cam = { x: mix(-14, 26, u), y: 0, z: mix(1.03, 1.08, u) };
  const [fx, fy, fr] = DACHFENSTER;
  layer(ctx, cam, 0.8, (c) => {
    c.drawImage(zimmer(), -100, -100);
    rundfenster(c, fx, fy, fr, { view: (q) => { // the lit lane outside
      q.drawImage(memo('s3 city glow', () => plate(W + 200, H + 300, (x, y) => clamp(0.24 + 0.72 * (y / 760) ** 1.6 + 0.12 * (fbm(x / 300, y / 80) - 0.5)), [[0, '#2a1c4a', 0.9], [0.4, '#6a3f5a', 0.92], [0.7, '#c07a58', 0.95], [1, '#ffbf78', 1]], { grain: 0.24, step: 5, seed: 172 })), fx - 560, fy - 420, 1060, 700);
      scaled(q, fx - 0.42 * GASSE.vx, fy + 40 - 0.42 * GASSE.y, 0.42, (g) => {
        g.drawImage(gasseHaus(0), -200, -300);
        for (let i = 6; i >= 0; i -= 1) for (const side of [-1, 1]) { const d = LAMPEN[i]; const [x, y] = gassePt(side, d, 0, 560); const k = 1 / d; form(g, limb([[x, y], [x, y - 420 * k], [x - side * 64 * k, y - 470 * k]], [9 * k, 7 * k, 5 * k], 20), '#3a2440'); halo(g, x - side * 64 * k, y - 440 * k, 300 * k, '#ffd080', 0.95); form(g, circlePts(x - side * 64 * k, y - 456 * k, 26 * k, 20), '#fff4cc'); }
      });
    } });
    halo(c, fx, fy + 40, 640, '#ffb870', 0.3);
  });
  layer(ctx, cam, 1, (c) => {
    // the light of the lamps falls on the bed as a round patch
    const bed = 772;
    form(c, poly(250, bed + 96, 1320, 60), '#3a2348', sh(0, bed + 90, 0, bed + 120, '#a86a72', 0.7));
    for (const x of [262, 1500]) form(c, poly(x, bed + 90, 46, 170), '#2a1a3c', sh(x + 50, 0, x + 10, 0, '#c87a70', 0.6));
    form(c, rrPts(196, 520, 62, 420, 26, 60), '#4a2c4a', sh(270, 0, 210, 0, '#f0b288', 0.6)); // head of the bed
    form(c, rrPts(1546, 640, 56, 300, 24, 60), '#4a2c4a', sh(1540, 0, 1590, 0, '#f0b288', 0.6));
    form(c, (q) => blob(q, [[250, 800, 1], [262, 740], [700, 726], [1200, 732], [1552, 742], [1556, 880, 1], [250, 880, 1]]), '#b9a8c8', sh(0, 720, 0, 800, '#fff0dc', 0.7), sh(0, 890, 0, 800, '#4a3468', 0.7));
    form(c, (q) => blob(q, [[262, 760], [280, 660], [400, 628], [520, 660], [560, 740], [420, 770]]), '#d8cce0', sh(560, 620, 380, 720, '#fff4e2', 0.9), sh(240, 780, 380, 720, '#5a4478', 0.7)); // pillow
    // she lies on her back, one arm hangs over the edge, the blank sheet rises and falls with her breath
    const breath = 5 * Math.sin(t * 1.7);
    const sigh = s2(lin(s.w('bed') - 0.1, s.w('bed') + 0.5, t));
    const arm = { ...POSE3.ruecken, lean: -1.5, head: -0.08 - 0.12 * sigh, aN: [[-190, 90], [-130, 210 + 14 * Math.sin(t * 1.2)]], aF: [[-240, -90], [-330, -110]], lN: [[190, -150 - 14 * Math.sin(t * 0.9)], [270, 40]], lF: [[230, -10], [400, 10]] };
    maedchen(c, 838, 704, 700, arm, { t, l: 0.35, r: 0.9, shoes: 1 });
    // blanket over the far half, kicked to the foot of the bed
    form(c, (q) => blob(q, [[1120, 860, 1], [1130, 760], [1210, 676], [1330, 700], [1440, 664], [1540, 720], [1566, 860, 1]]), '#3a4a92', sh(1200, 640, 1360, 800, '#ffce9a', 0.65), sh(0, 890, 0, 770, '#141a52', 0.8), (q) => { for (let i = 0; i < 26; i += 1) { const r = streu(60, i); form(q, circlePts(1130 + r() * 430, 680 + r() * 170, 4 + r() * 4, 10), '#ffe6b0'); } });
    const [px, py] = [690, 616 + breath];
    form(c, [[px - 118, py + 20], [px + 122, py + 6], [px + 146, py + 38], [px - 104, py + 56]], rgba('#1a1038', 0.5));
    form(c, [[px - 122, py + 6], [px - 60, py - 40], [px + 176, py - 46], [px + 118, py + 4]], P.paper, sh(px + 170, py - 60, px - 40, py + 10, '#ffffff', 0.9), sh(px - 130, py + 20, px, py - 10, '#a78aa8', 0.6));
  });
  // bedpost with a lamp shade close to the lens
  layer(ctx, cam, 1.7, (c) => c.drawImage(soft('s3 bed near', 620, 700, (q) => { form(q, [[210, 130], [430, 130], [520, 360], [120, 360]], '#0c0f34', sh(540, 130, 380, 240, '#b8687a', 0.4)); form(q, poly(300, 350, 40, 420), '#0c0f34'); }, 14), 1640, 560, 620, 700));
}
/** From behind: she sits up in bed in front of all that */
function vorDenSternen(ctx, t, s, { sky = true } = {}) {
  const u = share(s, t);
  const cam = { x: 0, y: mix(12, -10, u), z: mix(1.02, 1.06, u) };
  if (sky) layer(ctx, cam, 0.3, (c) => { c.drawImage(milchstrasse(), -100, -60); funkeln(c, t, 30, 4, [160, 0, 1600, 640]); });
  layer(ctx, cam, 0.6, (c) => { // roofs below
    const random = prng(71);
    let x = -100;
    const line = [[-120, 1200]];
    while (x < 2050) { const w = 90 + 130 * random(); const y = 700 + 90 * random(); line.push([x, y + 30], [x + w / 2, y - 26], [x + w, y + 30]); x += w; }
    form(c, [...line, [2100, 1200]], '#0a1036', sh(0, 660, 0, 800, '#5a5ab0', 0.4));
  });
  layer(ctx, cam, 0.9, (c) => { // the round window, very large, cut by the picture
    const [x, y, r] = [960, 430, 700];
    form(c, (q) => { q.rect(-1400, -1500, 4720, 4100); q.moveTo(x + r, y); q.arc(x, y, r, 0, 2 * Math.PI, true); }, '#0b0e30', (q) => { q.strokeStyle = '#3a2f6a'; q.lineWidth = 54; q.beginPath(); q.arc(x, y, r + 20, 0, 7); q.stroke(); q.strokeStyle = rgba('#c8a8d8', 0.55); q.lineWidth = 7; q.beginPath(); q.arc(x, y, r - 4, 0, 7); q.stroke(); });
    form(c, poly(x - 11, -300, 22, 1500), '#1c1c50', sh(x - 14, 0, x + 4, 0, '#9a90d8', 0.5));
  });
  layer(ctx, cam, 1.1, (c) => {
    const give = s2(lin(s.w('think') - 0.1, s.w('think') + 0.45, t));
    // blank sheet on her raised knees at the side: the stars are in it
    const sheet = [[1090, 566], [1392, 520 + 8 * Math.sin(t)], [1450, 842], [1132, 880]];
    form(c, sheet.map(([a, b]) => [a + 12, b + 18]), rgba('#05071e', 0.6));
    form(c, sheet, '#8f92c8', sh(1100, 540, 1300, 760, '#f2eefc', 0.85), (q) => { q.globalAlpha *= 0.78; q.save(); q.transform(-0.5, 0.075, 0.2, 0.62, 1640, 340); q.drawImage(milchstrasse(), -100, 0); q.restore(); });
    form(c, limb([[1122, 826], [1154, 806]], [20, 16], 10), '#5a3626', sh(1132, 780, 1132, 816, '#c8a0d0', 0.6)); // the thumb of the hand that holds it. The other hand is at her head
    kindF(c, 940, 1150, 860, { t, back: 1, arms: 'none', nod: 0.4 + 0.25 * give, turn: 0.2, l: 0.6, r: 0.8 });
    for (const [side, pts] of [[1, [[300, -500], [230, -392]]], [-1, [[mix(-210, -262, give), mix(-470, -560, give)], [mix(-160, -92, give), mix(-350, -812, give)]]]]) armF(c, 940, 1150, 860, side, pts, { l: 0.6 });
    // the bed as hills, the star blanket
    form(c, (q) => blob(q, [[-160, 1300, 1], [-120, 850], [260, 812], [620, 858], [960, 826], [1300, 860], [1660, 806], [2080, 870], [2080, 1300, 1]]), '#26336f', sh(0, 790, 0, 900, '#c0b4f0', 0.75), sh(0, 1100, 0, 940, '#0a0f38', 0.9), (q) => { for (let i = 0; i < 60; i += 1) { const r = streu(160, i); form(q, circlePts(-60 + r() * 2040, 850 + r() * 230, 4 + r() * 5, 10), '#ffe6b0'); } });
  });
}

/** The roofs sink, the round window comes round the sky, and we stand behind her */
const zurueckInsZimmer = (next) => ({ k: 'fn', lead: 0.4, dur: 1.2, fn(ctx, u, before, after, t, s) {
  if (u <= 0) { before(ctx); return; }
  const k = q4(u);
  gasse(ctx, t, s, { sink: k, sky: [-111.6, -70, 1.011] });
  const z = Math.exp(mix(Math.log(2.6), 0, k));
  scaled(ctx, 960 - 960 * z, 470 - 470 * z + 1500 * (1 - k) ** 2, z, (c) => vorDenSternen(c, t, next.s, { sky: u > 0.985 }));
} });

// ═══ 3.21 · five stars, one hand ═══
const FUENF = { x: 700, y: 590, size: 620, opt: { look: WHO.you.look, pose: POSE.spread, yaw: 178, pitch: 0, roll: -8, elbow: [1010, 1400] } };
const kuppe = memo('s3 finger tips', () => { const seen = handAt(FUENF.x, FUENF.y, FUENF.size, FUENF.opt); return ['thumb', 'index', 'middle', 'ring', 'little'].map((f) => { const [x, y] = seen[f]; const [dx, dy] = [x - FUENF.x, y - FUENF.y - 120]; const l = Math.hypot(dx, dy); return [x + (dx / l) * 36, y + (dy / l) * 36]; }); });
const smog = () => memo('s3 smog', () => plate(W + 200, H + 200, (x, y) => clamp(0.12 + 0.88 * Math.exp(-((Math.hypot((x - 1250) / 1500, (y - 1120) / 860)) ** 1.6)) + 0.13 * (fbm(x / 330, y / 110) - 0.5)), [[0, '#2c1a30'], [0.25, '#5a3338'], [0.5, '#a05c3c'], [0.76, '#e39a4e'], [1, '#ffd994']], { grain: 0.26, step: 4, seed: 181 }));
const kleineStadt = (key, far) => art(`s3 smog city ${key}`, 2120, 620, (c) => {
  const random = prng(far ? 5 : 11);
  let x = 0;
  while (x < 2120) {
    const w = (far ? 60 : 100) + random() * (far ? 70 : 130);
    const h = (far ? 120 : 150) + random() * (far ? 260 : 300);
    const col = far ? '#7a4238' : '#3a2036';
    form(c, poly(x, 620 - h, w - 4, h), mixHex(col, '#1c1230', far ? 0 : random() * 0.5), sh(0, 620 - h - 10, 0, 620 - h + 130, far ? '#e8a05a' : '#a85c40', 0.4), sh(x, 0, x + w * 0.5, 0, '#ffc070', 0.25));
    for (let i = 0; i < w / 22 - 1; i += 1) for (let k = 0; k < h / 30 - 1; k += 1) if (random() > 0.5) form(c, poly(x + 9 + i * 22, 620 - h + 14 + k * 30, 11, 15), random() > 0.3 ? '#ffdf8e' : '#fff6d8');
    x += w;
  }
});
function stern(c, x, y, r, a = 1) {
  halo(c, x, y, r * 6, '#fff0c0', 0.85 * a);
  form(c, (q) => { for (let i = 0; i < 8; i += 1) { const an = (i / 8) * 6.2832 - Math.PI / 2; const k = i % 2 ? 0.3 : 1; q[i ? 'lineTo' : 'moveTo'](x + Math.cos(an) * r * 1.7 * k, y + Math.sin(an) * r * 1.7 * k); } q.closePath(); }, rgba('#fffbe6', a));
}
const duKind = { look: WHO.you.look, hair: 'short' };
/** The mop of hair of you as a child, over the head of kindF */
const schopf = (c, x, y, h, back = 1) => scaled(c, x, y, h / 1000, (q) => form(q, (g) => blob(g, back
  ? [[-122, -800], [-136, -890], [-96, -980], [-30, -1010], [26, -1034], [40, -1004], [100, -976], [138, -890], [124, -800], [86, -742], [40, -724], [0, -746], [-44, -722], [-92, -744]]
  : [[-118, -850], [-128, -920], [-84, -990], [-10, -1014], [40, -1036], [48, -1004], [104, -976], [126, -910], [112, -850], [70, -906], [10, -890], [-50, -912]]), '#141433', sh(-150, -1000, -10, -880, '#ffcf8a', 0.7), orb(50, -960, 90, '#6a5a9a', 0.5)));
function fuenfSterne(ctx, t, s, { stars = 1 } = {}) {
  const cam = { x: mix(-16, 20, share(s, t)), y: 0, z: mix(1.02, 1.07, share(s, t)) };
  layer(ctx, cam, 0.2, (c) => c.drawImage(smog(), -100, -100));
  layer(ctx, cam, 0.4, (c) => { c.drawImage(kleineStadt('far', 1), -100, 520); halo(c, 1250, 1080, 900, '#ffb35c', 0.5, { flat: 0.45 }); });
  layer(ctx, cam, 0.65, (c) => c.drawImage(kleineStadt('near', 0), -100, 640));
  layer(ctx, cam, 1, (c) => {
    const at0 = s.w('fingers') - 0.95;
    kuppe.forEach(([x, y], i) => {
      const hit = lin(at0 + i * 0.2, at0 + i * 0.2 + 0.14, t) * (1 - lin(at0 + i * 0.2 + 0.14, at0 + i * 0.2 + 0.7, t));
      if (stars) stern(c, x, y, 15 * (1 + 0.12 * Math.sin(t * 5 + i * 2)) + 13 * hit, 1);
    });
    // you, a child, from behind: one arm goes up to the sky
    kindF(c, 1470, 1440, 1020, { t, who: duKind, back: 1, arms: 'none', nod: 0.5, turn: -0.3, l: 1, r: 0.5 });
    schopf(c, 1470, 1440, 1020);
    const [coat, lit, dark] = WHO.you.look.coat;
    form(c, limb([[1352, 812], [1170, 1030], [980, 1120]], [66, 60, 54]), coat, sh(1200, 780, 1230, 960, lit, 0.6), sh(1300, 1100, 1230, 980, dark, 0.6));
    c.drawImage(art('s3 five fingers', 1100, 1300, (q) => { q.translate(-190, -10); hand(q, FUENF.x, FUENF.y, FUENF.size, { ...FUENF.opt, elbow: [960, 1180], t: 0, l: 0.35, r: 0.8, under: 0.5, sleeve: 0.2 }); }), 190, 10 + 5 * Math.sin(t * 1.3));
  });
}
/** Brown light rises over the stars. Five of them stay and go to their places */
const smogSteigt = (next) => ({ k: 'fn', lead: 0.35, dur: 1.25, fn(ctx, u, before, after, t) {
  before(ctx);
  if (u <= 0) return;
  const rise = s2(lin(0, 0.86, u));
  const edge = (x) => mix(H + 130, -190, rise) + 52 * Math.sin(x * 0.005 + 1.4 + u * 2) + 26 * Math.sin(x * 0.013 - u * 3);
  const puffs = Array.from({ length: 14 }, (_, i) => [-60 + i * 160, edge(-60 + i * 160)]);
  fenster(ctx, (c) => { c.moveTo(-200, H + 300); c.lineTo(-200, puffs[0][1]); for (const [x, y] of puffs) c.arc(x, y + 40, 104, Math.PI, 0); c.lineTo(W + 300, H + 300); c.closePath(); }, (c) => {
    fuenfSterne(c, t, next.s, { stars: 0 });
    c.save();
    c.globalAlpha *= 0.8 * (1 - lin(0.6, 0.95, u));
    for (const [x, y] of puffs) halo(c, x, y + 60, 210, '#ffc078', 0.6);
    c.restore();
  });
  const cam = { s: 1.02, x: W / 2 - 1.02 * (W / 2 - 16), y: H / 2 - 1.02 * (H / 2) };
  const from = [[420, 470], [560, 210], [1180, 150], [1500, 230], [1580, 420]];
  const go = s2(lin(0.05, 0.92, u));
  kuppe.forEach((to, i) => { const [x, y] = nach(cam, to); stern(ctx, mix(from[i][0], x, go), mix(from[i][1], y, go) - 60 * Math.sin(Math.PI * go) * (i % 2 ? 1 : -0.4), 15, Math.min(1, u * 6)); });
  if (u > 0.985) after(ctx);
} });

// ═══ 3.22 · you grew up without a sky: she lifts the lid ═══
const DECKEL = { x: 2050, y: 300 }; // its hinge
/** Her blanket, seen from the front: x, y = the feet of the one who wears it, wrap 0 = held open by two corners, 1 = round the shoulders */
function sternDecke(c, x, y, wrap, flap = 0) {
  const cloth = [[x - 58, y - 262], [x + 60, y - 262], [x + mix(230, 104, wrap), y - 214 + flap], [x + mix(300, 136, wrap), y - 90], [x + mix(210, 148, wrap), y - 26 - flap], [x, y - mix(120, 18, wrap)], [x - mix(210, 148, wrap), y - 26 + flap], [x - mix(300, 136, wrap), y - 90], [x - mix(230, 104, wrap), y - 214 - flap]];
  form(c, (q) => blob(q, cloth), '#2f4090', sh(x - 260, 0, x + 10, 0, '#c4c8ff', 0.75), sh(x + 200, y, x + 40, y - 60, '#121a52', 0.8), (q) => { for (let i = 0; i < 34; i += 1) { const r = streu(260, i); form(q, circlePts(x - 280 + r() * 560, y - 250 + r() * 240, 4 + r() * 4, 10), '#ffe6b0'); } if (wrap > 0.4) form(q, limb([[x + 6, y - 262], [x + 18, y - 120], [x + 4, y]], [3, 5, 3], 16), rgba('#121a52', 0.7)); });
}
function deckelStadt(ctx, t, s) {
  const u = share(s, t);
  const lift = bk(lin(s.w('looks') + 0.1, s.w('looks') + 1.0, t), 0.8);
  const kind = s.w('kind') - 0.5;
  const lay = s2(lin(kind - 0.66, kind + 0.35, t));
  const wrap = s2(lin(kind + 0.05, kind + 0.55, t));
  const back = lin(kind + 0.66, kind + 1.34, t);
  const cam = { x: 0, y: 0, z: mix(1.02, 1.07, u) };
  const angle = -0.02 + 0.155 * lift + 0.004 * Math.sin(t * 1.4);
  const zoomAt = (depth) => 1 + (cam.z - 1) * (0.35 + 0.65 * depth);
  const nahe = (depth, [x, y]) => { const q = zoomAt(depth) / zoomAt(1); return [W / 2 + q * (x - W / 2), H / 2 + q * (y - H / 2)]; }; // a point of a farther layer in px of the nearest one
  // she is as large as a house and bends over to you with the blanket
  const lean = s2(lin(s.w('looks') + 0.5, s.w('looks') + 1.5, t));
  const over = lay * (1 - 0.7 * s2(back));
  const riese = { x: mix(430, 486, lean) + 116 * over, y: 1640 - 30 * lean, h: 1420 };
  const [gx, gy] = nahe(0.5, [riese.x, riese.y]);
  const gh = riese.h * (zoomAt(0.5) / zoomAt(1));
  // you on the highest roof
  const [x, y, h] = [1130, 850, 400];
  // the blanket: up from behind the houses, over them, round your shoulders from behind
  const [dx, dy] = [0, 1].map((k) => (1 - lay) ** 2 * [-590, 330][k] + 2 * lay * (1 - lay) * [-330, -560][k]);
  const ecken = [-1, 1].map((side) => [x + dx + side * mix(236, 122, wrap) - (side < 0 ? 16 : 84), y - 236 + dy]); // where her sleeves end, the hands lie on the cloth
  const daheim = [[304, 944], [776, 944]];
  const kante = [DECKEL.x - 1790 * Math.cos(angle) - 108 * Math.sin(angle), DECKEL.y - 1790 * Math.sin(angle) + 108 * Math.cos(angle)]; // where she holds the lid
  const los = s2(lin(kind - 1.16, kind - 0.66, t));
  const haende = [-1, 1].map((side, i) => {
    if (back > 0) { const frei = [ecken[i][0] + (side < 0 ? -80 : 60), ecken[i][1] - (side < 0 ? 40 : 112)]; const [v, w] = [s2(lin(0, 0.34, back)), s2(lin(0.34, 1, back))]; return [0, 1].map((k) => mix(mix(ecken[i][k], frei[k], v), daheim[i][k], w)); }
    if (lay > 0) return ecken[i];
    return side < 0 ? nahe(0.7, kante).map((v, k) => mix(v, daheim[0][k], los)) : daheim[1];
  });
  const arme = haende.map((hd, i) => { // elbows out and up: over the houses
    const S = [gx + (i ? 1 : -1) * 0.122 * gh, gy - 0.632 * gh];
    const d = Math.max(1, Math.hypot(hd[0] - S[0], hd[1] - S[1]));
    const bend = Math.sqrt(Math.max(((i || los < 1 ? 0.14 : 0.07) * d) ** 2, 150 ** 2 - (d / 2) ** 2));
    const e = [(S[0] + hd[0]) / 2 + (bend * (hd[1] - S[1])) / d, (S[1] + hd[1]) / 2 - (bend * (hd[0] - S[0])) / d];
    return [e, hd].map(([a, b]) => [((a - gx) / gh) * 1000, ((b - gy) / gh) * 1000]);
  });
  const arm = (c, i) => armF(c, gx, gy, gh, i ? 1 : -1, arme[i], { l: 0.9 });
  const griff = (c, i) => scaled(c, gx, gy, gh / 1000, (q) => { const [e, hd] = arme[i]; const a = Math.atan2(hd[1] - e[1], hd[0] - e[0]); haendchen(q, hd[0] + 26 * Math.cos(a), hd[1] + 26 * Math.sin(a), a, WHO.girl.look.skin, false, 1.1); });
  const vorn = lay >= 0.46; // from here on the blanket is above the roofs and nearer than you
  layer(ctx, cam, 0.25, (c) => { c.drawImage(milchstrasse(), -100, -220); });
  layer(ctx, cam, 0.5, (c) => { // the lid hides the rest of her
    kindF(c, riese.x, riese.y, riese.h, { t, arms: 'none', turn: 0.55, nod: -0.35 - 0.2 * lean - 0.25 * over, l: 0.5, r: 1 });
  });
  if (los <= 0) layer(ctx, cam, 1, (c) => arm(c, 0));
  layer(ctx, cam, 0.7, (c) => {
    // the lid from below: that was the sky
    c.save();
    c.translate(DECKEL.x, DECKEL.y);
    c.rotate(angle);
    form(c, [[-2300, -210], [300, -210], [300, 40], [-2300, 40]], '#6a3a3a', sh(-2300, 0, -1500, 0, '#c8b8f0', 0.35));
    c.drawImage(memo('s3 lid', () => plate(2600, 420, (px, py) => clamp(0.3 + 0.62 * (py / 420) + 0.12 * (fbm(px / 260, py / 80) - 0.5) - 0.24 * Math.abs(px / 2600 - 0.55)), [[0, '#4a2a38'], [0.35, '#8a4c3c'], [0.7, '#cf8648'], [1, '#f6bd70']], { grain: 0.26, step: 4, seed: 191 })), -2300, -330);
    form(c, poly(-2310, 84, 2620, 26), '#f0b068', sh(-2300, 0, -1200, 0, '#dcd0ff', 0.7), sh(0, 112, 0, 90, '#5a2f3a', 0.6));
    for (const [px, py] of [[-1690, -40], [-1330, -130], [-1010, -30], [-700, -150], [-420, -60]]) stern(c, px, py, 13 + 1.5 * Math.sin(t * 4 + px), 1);
    c.restore();
  });
  layer(ctx, cam, 1, (c) => {
    if (los <= 0) griff(c, 0); // the fingers come round the edge of the lid
    else arm(c, 0);
    arm(c, 1);
    if (lay > 0 && !vorn) { sternDecke(c, x + dx, y + dy, wrap, 22 * Math.sin(t * 5)); [0, 1].forEach((i) => griff(c, i)); }
  });
  // the town in its box
  layer(ctx, cam, 0.8, (c) => {
    halo(c, 200, 700, 700, '#a8b8ff', 0.18 * lift);
    c.drawImage(kleineStadt('far', 1), -100, 440);
    form(c, poly(-100, 1050, W + 200, 200), '#2a1830');
  });
  layer(ctx, cam, 1, (c) => {
    c.drawImage(kleineStadt('near', 0), -100, 585);
    form(c, poly(x - 260, y, 520, 400), '#33203c', sh(x - 270, 0, x + 60, 0, mixHex('#b06a48', '#aab0f0', step16(lift)), 0.6), sh(0, 1100, 0, 900, '#140c26', 0.8));
    form(c, poly(x - 278, y - 8, 556, 26), '#7a4a48', sh(0, y - 10, 0, y + 12, mixHex('#ffc880', '#dcd4ff', step16(lift)), 0.8));
    for (let i = 0; i < 4; i += 1) form(c, poly(x - 210 + i * 116, y + 66, 60, 76), i % 2 ? '#ffdf8e' : '#4a2c4a');
    form(c, (q) => blob(q, [[x + 20, y - 4], [x + 60, y - 12], [x + 340 * (0.4 + 0.6 * lift), y + 2], [x + 60, y + 8]]), rgba('#180c28', 0.5));
    const du = (q) => { kindF(q, x, y, h, { t, who: duKind, arms: 'down', turn: -0.6 * lift, nod: 0.55 * lift, l: 1, r: 0.3 }); schopf(q, x, y, h, 0); };
    du(c);
    if (vorn) {
      sternDecke(c, x + dx, y + dy, wrap, 22 * Math.sin(t * 5) * (1 - wrap));
      fenster(c, poly(x - 90, y - 470, 180, 202), du); // the head stays in front of the cloth
      if (back < 0.34) [0, 1].forEach((i) => griff(c, i));
    }
  });
}
/** You stay where you are, the camera goes back until the sky has an edge */
const himmelIstDeckel = (next) => ({ k: 'fn', lead: 0.4, dur: 1.25, fn(ctx, u, before, after) {
  if (u <= 0) { before(ctx); return; }
  const k = q4(u);
  const [zoom, from, to] = [1020 / 400, [1470, 1440], [1130, 850]]; // your feet and your size in both pictures
  const camB = zoomTo({ s: zoom, x: from[0] - to[0] * zoom, y: from[1] - to[1] * zoom }, { s: 1, x: 0, y: 0 }, k);
  scaled(ctx, camB.x, camB.y, camB.s, (c) => after(c));
  const camA = { s: camB.s / zoom };
  const feet = [camB.x + to[0] * camB.s, camB.y + to[1] * camB.s];
  // the old sky goes up like a lid: its lower edge runs from the feet to the top of the picture
  const lid = mix(H + 90, -160, s2(lin(0.02, 0.8, u)));
  const tilt = 46 * Math.sin(Math.PI * u);
  if (lid > -100) {
    form(ctx, [[-100, lid + 40 - tilt], [W + 100, lid + 40 + tilt], [W + 100, lid + tilt - 60], [-100, lid - tilt - 60]], rgba('#06081f', 0.45));
    fenster(ctx, [[-200, -300], [W + 200, -300], [W + 200, lid + tilt * 1.1], [-200, lid - tilt * 1.1]], (c) => scaled(c, feet[0] - from[0] * camA.s, Math.min(0, feet[1] - from[1] * camA.s), camA.s, (q) => before(q)));
    form(ctx, [[-200, lid - tilt * 1.1 - 7], [W + 200, lid + tilt * 1.1 - 7], [W + 200, lid + tilt * 1.1 + 9], [-200, lid - tilt * 1.1 + 9]], '#ffd29a', sh(0, lid + 14, 0, lid - 8, '#8a4a3c', 0.6));
  }
} });

// ═══ 3.23, 3.24 · the Milky Way gets folds, and behind it stands her father ═══
const ZU = (t, s) => { const c = s.w('curtains'); return 0.86 * q4(lin(c - 0.75, c + 0.35, t)) + 0.14 * bk(lin(c + 0.25, c + 0.6, t), 1.4); };
function vorhang(c, t, shut, { warm = 0 } = {}) { // shut 0..1, the sky is the cloth
  const sky = milchstrasse();
  const N = 15;
  for (const side of [-1, 1]) {
    const edge = side < 0 ? mix(250, 964, shut) : W - mix(250, 964, shut);
    const outer = side < 0 ? -60 : W + 60;
    for (let i = 0; i < N; i += 1) {
      const [a, b] = [i / N, (i + 1) / N];
      const sway = (k) => 7 * Math.sin(t * 1.9 + k * 9) * (1 - k * 0.3) * (0.4 + 0.6 * (1 - shut));
      const [x0, x1] = [mix(outer, edge, a) + sway(a), mix(outer, edge, b) + sway(b)];
      const [l, r] = [Math.min(x0, x1), Math.max(x0, x1)];
      const src = side < 0 ? a * 1010 : 2120 - b * 1010;
      c.drawImage(sky, src, 40, 1010 / N, 1080, l - 0.6, -10, r - l + 1.2, H + 20);
      form(c, poly(l - 0.6, -10, r - l + 1.2, H + 20), null, sh(l, 0, l + (r - l) * 0.62, 0, '#040720', mix(0.85, 0.62, shut)), sh(r, 0, r - (r - l) * 0.45, 0, warm > 0 ? mixHex('#a9b4ff', '#ffc890', step16(warm)) : '#a9b4ff', 0.34));
    }
    form(c, poly(side < 0 ? edge - 10 : edge - 4, -10, 14, H + 20), '#0c1240', sh(edge - 8, 0, edge + 6, 0, '#c4ccff', 0.5));
  }
  form(c, poly(-60, -10, W + 120, 34), '#4a2c4a', sh(0, -10, 0, 16, '#f0b288', 0.7));
}
function vater(q, t, flat, { h = 1000 } = {}) { // his shape with the trumpet, 1000 high, feet at 0
  personS(q, 0, 0, h, { ...WHO.father, t, look: flat ? flatLook(flat) : WHO.father.look, arms: 'open', act: 0.82, nod: 0.35, lean: -0.12 });
  trompete(q, 0.34 * h, -0.765 * h, 0.5 * h, { rot: -0.18, flat });
}
const VATER = { x: 850, y: 1040, h: 880 };
/** His shadow in one piece, so that it can fade without his arms showing through each other. Feet at 0, 1000 high */
const vaterRiss = () => art('s3 father shadow', 1500, 1200, (c) => { c.translate(500, 1100); vater(c, 3.1, '#26361f'); });
const vaterWiegt = (t) => 0.007 * Math.sin(t * 1.7);
function vorhangBild(ctx, t, s, { who = 1, mann = 1, shutTo = null } = {}) {
  const shut = shutTo ?? ZU(t, s);
  const lamp = s2(lin(s.r('3.24') - 0.25, s.r('3.24') + 0.35, t)) * who;
  const cam = { x: 0, y: 0, z: mix(1.02, 1.06, share(s, t)) };
  layer(ctx, cam, 0.2, (c) => c.drawImage(memo('s3 night plain', () => plate(W + 200, H + 200, (x, y) => clamp(0.1 + 0.5 * Math.exp(-((Math.hypot((x - 1060) / 700, (y - 640) / 520)) ** 1.7))), [[0, '#050822'], [0.5, '#1a2464'], [1, '#6a78d0']], { grain: 0.24, step: 5, seed: 201 })), -100, -100));
  layer(ctx, cam, 0.8, (c) => {
    vorhang(c, t, shut, { warm: lamp });
    if (lamp > 0) { // the lamp in the next room shines through the cloth
      halo(c, 960, 500, 820, '#ffb868', 0.8 * lamp);
      halo(c, 960, 470, 420, '#fff0c0', 0.6 * lamp);
      if (mann) { c.save(); c.globalAlpha *= lamp; scaled(c, VATER.x, VATER.y, VATER.h / 1000, (q) => { q.rotate(vaterWiegt(t)); q.drawImage(vaterRiss(), -500, -1100); }); c.restore(); }
    }
  });
  layer(ctx, cam, 1.15, (c) => { // her hands and the back of her head
    const away = s2(lin(s.r('3.24') - 0.3, s.r('3.24') + 0.4, t));
    const y0 = 330 * away;
    for (const side of [-1, 1]) {
      const edge = side < 0 ? mix(250, 930, shut) : W - mix(250, 930, shut);
      const hx = mix(edge, 960 + side * 190, away);
      const hy = mix(560, 1150, away);
      const [skin, sl, sd] = WHO.girl.look.skin;
      form(c, limb([[hx + side * 6, hy + 30], [mix(hx, 960, 0.35) + side * 130, 860 + y0], [960 + side * 170, 1180 + y0]], [54, 74, 92]), '#efe3c8', sh(hx - 80, 0, hx + 40, 0, '#ffffff', 0.7), sh(0, 1100, 0, 800, '#6a5a8a', 0.6));
      scaled(c, hx, hy, 1, (q) => { if (side > 0) q.scale(-1, 1); haendchen(q, 0, -20, -0.9, [skin, sl, sd], false, 1.45); });
    }
    kindF(c, 960, 1990 + y0, 1240, { t, back: 1, arms: 'none', nod: 0.3 + 0.3 * away, l: 0.8, r: 0.8 });
  });
}

// ═══ 3.25 to 3.27 · his job is a board, sawn lengthwise ═══
const BRETT = { x: 120, y: 560, w: 1390, h: 100 };
const brettBild = (grey) => art(`s3 board ${grey}`, 1500, 130, (c) => {
  c.drawImage(holz(`s3 board ${grey ? 1 : 0}`, 130, 1500, { tone: 'tag', knots: grey ? [] : [[0.4, 0.12, 1], [0.62, 0.47, 0.8], [0.35, 0.8, 1]] }), 0, 0, 1, 1); // paints the wood once
  c.save(); c.translate(0, 130); c.rotate(-Math.PI / 2); c.drawImage(holz(`s3 board ${grey ? 1 : 0}`, 130, 1500, { tone: 'tag', knots: grey ? [] : [[0.4, 0.12, 1], [0.62, 0.47, 0.8], [0.35, 0.8, 1]] }), 0, 0, 130, 1500); c.restore();
  if (grey) { c.globalCompositeOperation = 'color'; c.fillStyle = '#7c8098'; c.fillRect(0, 0, 1500, 130); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#8f93ac'; c.fillRect(0, 0, 1500, 130); }
}, 1.4);
function brett(c, x, y, w, h, { grey = 0, top = 1 } = {}) {
  if (top) form(c, [[x + 26, y - 30], [x + w + 26, y - 30], [x + w, y], [x, y]], grey ? '#a4a8c0' : '#ffe0a0', sh(0, y - 34, 0, y, '#fff6d8', 0.7));
  form(c, [[x + w, y], [x + w + 26, y - 30], [x + w + 26, y + h - 30], [x + w, y + h]], grey ? '#4a4d68' : '#8a5230');
  c.drawImage(brettBild(grey), x, y, w, h);
  form(c, poly(x, y, w, h), null, sh(0, y - 6, 0, y + h * 0.3, '#fff4cc', grey ? 0.3 : 0.6), sh(0, y + h + 10, 0, y + h * 0.5, '#3a1c30', 0.5));
}
const werkland = () => art('s3 day', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, 960, (x, y) => clamp(0.2 + 0.8 * (y / 900) + 0.08 * (fbm(x / 420, y / 100) - 0.5)), [[0, '#2f8f9f'], [0.3, '#6fc0b4'], [0.6, '#f3dca4'], [0.85, '#ffbf80'], [1, '#f79a68']], { grain: 0.2, step: 5, seed: 211 }), -100, -100);
  for (const [y, amp, col, lit, seed] of [[650, 50, '#d98a6a', '#ffd9a0', 1], [730, 40, '#a8607a', '#ffb890', 4], [800, 30, '#6a3f72', '#e08a80', 7]]) {
    const pts = Array.from({ length: 25 }, (_, i) => [-120 + i * 92, y + amp * Math.sin(i * 0.55 + seed) + amp * 0.5 * Math.sin(i * 1.3 + seed * 2)]);
    form(c, [[-140, 1200], ...pts, [2120, 1200]], col, sh(0, y - amp, 0, y + 120, lit, 0.55));
    const random = prng(seed + 300);
    for (let i = 0; i < 16; i += 1) { const k = 1 + Math.floor(random() * 22); const [x, yy] = pts[k]; const h = 24 + 44 * random(); form(c, poly(x, yy - h, 28 + 26 * random(), h + 30), mixHex(col, '#2a1a44', 0.25), sh(x, 0, x + 24, 0, lit, 0.5)); form(c, poly(x + 9, yy - h + 10, 7, 9), '#ffe8a8'); }
  }
  form(c, poly(-100, 920, W + 200, 300), '#33204a', sh(0, 915, 0, 960, '#a8607a', 0.6));
});
const SONNE = (t, s) => { const k = s2(lin(s.a - 0.6, s.w('lunch') + 0.1, t)); const v = s2(lin(s.r('3.27') - 0.2, s.b + 0.3, t)); return [mix(mix(210, BRETT.x + BRETT.w, k), 1690, v), mix(430 - 320 * Math.sin((k * Math.PI) / 2), 150, v)]; };
/** The hours cut into the wood, 12:00 at its end */
function stunden(c, x, y, w, noon = 0) {
  [8, 9, 10, 11].forEach((n, i) => { const nx0 = x + 30 + (i * (w - 60)) / 4; form(c, poly(nx0, y + 66, 5, 34), '#6b3a20'); type(c, String(n), nx0 + 18, y + 84, { size: 64, color: '#6b3a20' }); form(c, poly(nx0 + 6, y + 67, 2, 33), '#fff0c0'); });
  form(c, poly(x + w - 16, y + 30, 6, 70), '#6b3a20');
  type(c, '12:00', x + w - 30, y + 84, { size: mix(64, 84, noon), align: 'right', color: mixHex('#6b3a20', '#3a1420', step16(noon)) });
}
const zahlKam = (t, s) => ({ x: mix(-10, 24, share(s, t)), y: 0, z: mix(1.02, 1.05, share(s, t)) });
/** He stands on the board, his shadow gets shorter as the sun climbs. auf 0..1 = he gets up from the wood */
function vaterAufBrett(c, t, s, auf = 1) {
  const [kept, lunch, home] = [s.w('kept'), s.w('lunch'), s.r('3.27')];
  const { y } = BRETT;
  const [sx] = SONNE(t, s);
  const go = lin(home - 0.25, s.b + 0.2, t);
  const fx = mix(mix(560, 1180, s2(lin(kept + 0.6, lunch, t))), 1650, s2(go));
  const amp = Math.max(Math.sin(Math.PI * lin(kept + 0.6, lunch, t)), Math.sin(Math.PI * clamp(go)) > 0.02 ? Math.min(1, go * 5) * (1 - lin(0.85, 1, go)) : 0);
  const H0 = 330;
  const long = clamp((fx - sx) / 620, -0.9, 1.1);
  form(c, (q) => blob(q, [[fx - 34, y - 18], [fx + 34, y - 22], [fx + 60 + long * 300, y - 10], [fx + long * 300, y - 5]]), rgba('#5a2a3a', 0.5 * clamp(auf)));
  c.save();
  if (auf < 1) { c.translate(0, y - 14); c.scale(1, Math.max(0.001, auf)); c.translate(0, 14 - y); }
  const grin = ring(t - kept, 2, 4) * 0.12;
  personS(c, fx, y - 14, H0, { ...WHO.father, t, ph: fx / (0.6 * H0), amp, arms: 'down', nod: 0.25 + grin, lean: -0.06 - grin, l: 1, r: 0.8 });
  form(c, limb([[fx - 6, y - 168], [fx - 2, y - 150]], [4, 4], 6), '#2a1a30'); // trumpet case
  form(c, rrPts(fx - 60, y - 152, 116, 46, 18, 40), '#33203c', sh(fx - 60, y - 156, fx + 10, y - 110, '#e0a080', 0.7)); form(c, poly(fx - 58, y - 131, 112, 4), '#e0b060');
  c.restore();
}
/** The pay slip lies over both halves and does not tear. ab 0..1 = it rolls down from its clip */
function lohnzettel(c, t, s, ab = 1) {
  const slide = s.w('machines') - 0.35;
  const { y } = BRETT;
  const px = 884;
  const free = s2(lin(slide, slide + 0.6, t));
  const wind = free * (9 * Math.sin(t * 2.6) + 26 * ring(t - slide - 0.4, 1.5, 2.6));
  const slip = [[px, y - 24], [px + 252, y - 24], [px + 252 + wind * 0.4, y + 120], [px + 252 + wind, y + 232], [px + wind, y + 232], [px + wind * 0.4, y + 120]];
  if (ab > 0.01) {
    c.save();
    if (ab < 1) { c.translate(0, y - 24); c.scale(1, ab); c.translate(0, 24 - y); }
    form(c, slip.map(([a, b]) => [a + 14, b + 14]), rgba('#2a1230', 0.4));
    form(c, slip, P.paper, sh(px, y, px + 190, y + 120, '#ffffff', 0.8), sh(px + 290, y + 260, px + 120, y + 100, '#b9947e', 0.5), (q) => {
      q.transform(1, 0, wind / 232, 1, (-wind * y) / 232, 0);
      type(q, 'PAY', px + 131, y + 62, { size: 68, align: 'center', color: '#33224c' });
      form(q, poly(px + 28, y + 80, 206, 4), '#8a7a96');
      type(q, '100%', px + 131, y + 172, { size: 96, align: 'center', color: '#a8641c' });
      for (const [i, wd] of [150, 190].entries()) form(q, poly(px + 28, y + 192 + i * 16, wd, 6), '#b9aac0');
    });
    c.restore();
  }
  form(c, poly(px + 116, y - 40, 34, 34 * clamp(ab * 4)), '#c08a34', sh(px + 110, 0, px + 146, 0, '#fff0b8', 0.8)); // a brass clip holds it
}
const saegt = (s) => Math.max(s.w('machines') - 0.85, s.a + 0.84); // the cut runs through the wood as soon as it lies still
/** The cut: one thin light, without a jolt */
function schnitt(c, t, s) {
  const cut = lin(saegt(s), s.w('machines') - 0.35, t);
  if (cut <= 0 || cut >= 1) return;
  const { x, y, w, h } = BRETT;
  const cx = mix(x, x + w, cut);
  form(c, poly(x, y + h - 2, cx - x, 5), P.c0);
  halo(c, cx, y + h, 130, P.c2, 0.9);
  form(c, circlePts(cx, y + h, 7, 20), '#ffffff');
  for (let i = 0; i < 12; i += 1) { const r = streu(400, i); const f = (t * 2.2 + r()) % 1; form(c, circlePts(cx - 10 - 90 * f * r(), y + h + 6 + 130 * f * f, 3.4 * (1 - f) + 0.6, 8), '#ffe0a0'); }
}
/** board 0 = nothing lies there yet, and nobody stands on it */
function zahltag(ctx, t, s, { board = 1 } = {}) {
  const [slide, kept, lunch, home] = [s.w('machines') - 0.35, s.w('kept'), s.w('lunch'), s.r('3.27')];
  const saw = saegt(s);
  const cam = zahlKam(t, s);
  const [sx, sy] = SONNE(t, s);
  layer(ctx, cam, 0.25, (c) => {
    c.drawImage(werkland(), -100, -100);
    halo(c, sx, sy, 620, '#fff0b8', 0.75);
    form(c, circlePts(sx, sy, 62, 60), '#fffbe2', orb(sx, sy, 62, '#ffffff', 0.8));
  });
  layer(ctx, cam, 1, (c) => {
    const { x, y, w, h } = BRETT;
    // the home at the end of it
    form(c, poly(1620, 236, 460, 760), '#b8646a', sh(1600, 0, 1800, 0, '#ffd9a0', 0.75), sh(0, 1000, 0, 700, '#4a2454', 0.7));
    form(c, [[1590, 250], [1850, 90], [2110, 250]], '#5a3a6a', sh(1590, 250, 1700, 120, '#ffc890', 0.7));
    form(c, poly(1688, 344, 124, 218), '#2f7a62', sh(1680, 0, 1760, 0, '#cfe8a8', 0.6)); form(c, poly(1712, 372, 76, 70), '#ffdf90'); form(c, circlePts(1794, 466, 6, 14), '#ffe6a8');
    efeu(c, [[1660, 560], [1650, 440], [1668, 330], [1750, 300], [1850, 322]], { size: 19, count: 22, t });
    form(c, poly(1604, 560, 480, 24), '#e8b080', sh(0, 556, 0, 576, '#fff0c0', 0.8));
    form(c, circlePts(1750, 212, 46, 50), '#5a3a6a'); form(c, circlePts(1750, 212, 39, 50), P.paper);
    const hour = mix(8.5, 12, s2(lin(s.a - 0.6, lunch + 0.1, t))) + 2 * s2(lin(home - 0.2, s.b - 0.1, t));
    for (const [turn, l, wd] of [[(hour / 12) * 6.2832, 20, 4], [((hour % 1) * 6.2832), 30, 2.6]]) form(c, limb([[1750, 212], [1750 + Math.sin(turn) * l, 212 - Math.cos(turn) * l]], [wd, wd], 6), '#33204a');
    // the machine below: a slot of light
    const open = s2(lin(saw - 0.6, slide, t)) * (1 - 0.7 * s2(lin(kept - 0.2, kept + 0.5, t)));
    form(c, rrPts(60, 836, 1520, 420, 40, 80), '#121a48', sh(0, 830, 0, 900, '#3f58b0', 0.6));
    form(c, rrPts(104, 862, 1430, 26, 12, 260), mixHex('#0a1030', '#8feaff', step16(open)));
    halo(c, 820, 872, 900, P.c2, 0.5 * open, { flat: 0.18 });
    // grey half
    const k = lin(slide, slide + 1.05, t);
    const fall = s2(k);
    if (board && k < 1) fenster(c, poly(-200, -200, W + 400, 1075), (q) => { const dy = 8 * lin(saw + 0.4, saw + 0.52, t) + fall * 330; brett(q, x, y + h + dy, w, h, { grey: 1, top: dy > 3 ? 1 : 0 }); if (fall > 0.3) form(q, poly(x, y + h + dy, w, h), null, sh(0, 890, 0, 760, P.c2, 0.7 * lin(0.3, 0.8, fall))); });
    if (board) brett(c, x, y, w, h);
    const noon = xo(lin(lunch - 0.2, lunch + 0.25, t));
    if (board) stunden(c, x, y, w, noon);
    if (noon > 0) { c.save(); c.globalAlpha *= 0.6 * noon * (1 - s2(lin(home - 0.1, home + 0.4, t))); form(c, [[x + w - 26, sy + 50], [x + w + 26, sy + 50], [x + w + 40, y - 26], [x + w - 20, y - 26]], rgba('#fff6c8', 0.6), sh(0, sy, 0, y, '#ffffff', 0.7)); c.restore(); }
    if (board) schnitt(c, t, s);
    if (board) { vaterAufBrett(c, t, s); lohnzettel(c, t, s); }
  });
}
/** The curtains open. His shadow stiffens into a board and tips over */
const schattenWirdBrett = (next) => ({ k: 'fn', lead: 0.3, dur: 1.3, fn(ctx, u, before, after, t, s) {
  if (u <= 0) { before(ctx); return; }
  const open = s2(lin(0.1, 0.72, u));
  zahltag(ctx, t, next.s, { board: 0 });
  if (open < 1) { // the cloth slides away to both sides
    for (const side of [-1, 1]) {
      const dx = side * 1010 * open;
      ctx.save();
      ctx.beginPath();
      ctx.rect(side < 0 ? -100 : W / 2 + dx, -100, side < 0 ? W / 2 + dx + 100 : W, H + 200);
      ctx.clip();
      ctx.translate(dx, 0);
      vorhangBild(ctx, t, s, { mann: 0 });
      ctx.restore();
    }
  }
  const stiff = s2(lin(0.03, 0.36, u));
  const tip = lin(0.34, 0.86, u);
  const turn = (Math.PI / 2) * (tip < 1 ? tip ** 2.3 : 1) - 0.03 * lin(1, 0.96, u) * ring((u - 0.86) * 1.6, 3, 7);
  const { x, y, w, h } = BRETT;
  const z = 1 + (mix(1.02, 1.06, share(s, t)) - 1) * 0.87;
  const steht = [W / 2 + z * (VATER.x - W / 2), H / 2 + z * (VATER.y - H / 2)];
  // the upright board grows inside his shadow, both are one dark shape. Then it falls to where it lies
  const cam = zahlKam(t, next.s);
  const upright = [W / 2 + cam.x + (steht[0] - W / 2) / cam.z + h, H / 2 + (steht[1] - H / 2) / cam.z];
  const fall = s2(lin(0.3, 0.86, u));
  const long = mix(900, w, s2(lin(0.1, 0.8, u)));
  const grow = s2(lin(0.06, 0.32, u));
  if (grow > 0) layer(ctx, cam, 1, (c) => {
    c.save();
    c.translate(mix(upright[0], x, fall), mix(upright[1], y + 2 * h, fall));
    c.rotate(turn - Math.PI / 2);
    c.translate(0, -h); c.scale(1, grow); c.translate(0, h);
    brett(c, 0, -h, long, h, { grey: 1, top: 0 });
    brett(c, 0, -2 * h, long, h, { top: turn > 1.2 ? 1 : 0 });
    if (u > 0.3) stunden(c, 0, -2 * h, long);
    form(c, [[-2, -2 * h - 2], [long, -2 * h - 2], [long + 28, -2 * h - 32], [long + 28, -30], [long + 2, 2], [-2, 2]], rgba('#26361f', 1 - s2(lin(0.3, 0.6, u))));
    if (u > 0.8) { c.translate(-x, -y - 2 * h); schnitt(c, t, next.s); vaterAufBrett(c, t, next.s, bk(lin(0.8, 0.99, u), 1.4)); lohnzettel(c, t, next.s, s2(lin(0.8, 0.98, u))); } // both come down with the wood
    c.restore();
  });
  if (stiff < 1) scaled(ctx, ...steht, (VATER.h / 1000) * z, (q) => { q.rotate(vaterWiegt(t) * (1 - stiff)); q.scale(mix(1, 0.11, stiff), 1); q.drawImage(vaterRiss(), -500, -1100); });
} });

// ═══ 3.28 · the trumpet comes through the ceiling ═══
const TRICHTER = [872, 214, 118];
const notePts = (x, y, k) => { // a quaver as one outline
  const head = Array.from({ length: 22 }, (_, i) => { const a = -0.5 + (i / 21) * 5.6; return [x + Math.cos(a) * 88 * k, y + Math.sin(a) * 62 * k]; });
  return [...head, [x + 62 * k, y - 330 * k], [x + 190 * k, y - 250 * k], [x + 206 * k, y - 130 * k], [x + 178 * k, y - 190 * k], [x + 92 * k, y - 236 * k]];
};
function deckeUnten(ctx, t, s, { bell = 1, plank = 1 } = {}) {
  const hit = s.w('trumpet') - 0.16;
  const puls = Math.max(0, ring(t - hit, 4.4, 3.2)) + 0.6 * Math.max(0, ring(t - hit - 0.42, 4.4, 3.4));
  const cam = { x: 3 * Math.sin(t * 60) * puls, y: -10 * puls, z: mix(1.02, 1.05, share(s, t)) };
  layer(ctx, cam, 0.7, (c) => {
    c.drawImage(memo('s3 under ceiling', () => plate(W + 200, H + 200, (x, y) => clamp(0.1 + 0.86 * Math.exp(-((Math.hypot((x - 1420) / 900, (y - 640) / 560)) ** 1.6)) + (Math.floor(x / 66) % 2 ? 0.025 : 0)), [[0, '#27153f'], [0.3, '#5c2f5c'], [0.6, '#c0665a'], [0.84, '#f2ab6c'], [1, '#ffe2a8']], { grain: 0.26, step: 4, seed: 221 })), -100, -100);
    // pictures on the wall jump out of line
    for (const [i, [x, y, w, h]] of [[180, 470, 150, 190], [390, 520, 210, 140], [1640, 500, 170, 210]].entries()) scaled(c, x, y, 1, (q) => { q.rotate(0.16 * ring(t - hit - i * 0.04, 2.6, 2.4) + (i - 1) * 0.02); form(q, poly(-w / 2 + 12, 14, w, h), rgba('#1c0c2c', 0.4)); form(q, poly(-w / 2, 0, w, h), '#c08a4a', sh(w / 2, 0, -w / 2, h, '#ffe6b0', 0.7)); form(q, poly(-w / 2 + 14, 14, w - 28, h - 28), ['#3f7a8a', '#6a4a7a', '#4f7a52'][i], sh(0, h, 0, 30, '#ffd9a0', 0.5)); });
  });
  layer(ctx, cam, 1, (c) => {
    // the ceiling from below, a thick slab in the section, plaster at its lower side
    form(c, [[-120, -120], [W + 120, -120], [W + 120, 236], [-120, 236]], '#e9cfa8', sh(0, 250, 0, 120, '#a8707a', 0.6), sh(1500, 240, 900, 180, '#fff2d0', 0.7));
    if (plank) { brett(c, -140, 0, 2200, 112, { top: 0 }); }
    form(c, poly(-120, 112, W + 240, 10), '#7a4a4a');
    form(c, poly(-120, 226, W + 240, 14), '#c89a86', sh(1500, 0, 600, 0, '#fff0c8', 0.7));
    // cracks run from the bulge
    const crack = xo(lin(hit, hit + 0.35, t));
    for (let i = 0; i < 9; i += 1) { const r = streu(500, i); const a = Math.PI * (0.04 + (i / 8) * 0.92) * (i % 2 ? 1 : -1); const l = (170 + 230 * r()) * crack; const [cx, cy] = [900, 178]; const e = [cx + Math.cos(a) * l * 1.6, clamp(cy + Math.sin(a) * l * 0.4, 126, 232)]; form(c, limb([[cx + Math.cos(a) * 90, cy + Math.sin(a) * 30], [(cx + e[0]) / 2 + 20 * r(), (cy + e[1]) / 2 + 14 - 20 * r()], e], [4.5, 3, 0.8], 14), '#7a4a56'); }
    // the note presses itself out of the plaster
    const press = bk(lin(hit - 0.02, hit + 0.2, t), 2.2) * (1 + 0.07 * puls);
    if (press > 0) {
      const pts = notePts(842, 318 - 110 * (1 - press), 0.98 * press);
      form(c, pts.map(([x, y]) => [x - 26 * press, y + 34 * press]), rgba('#4a2040', 0.42));
      form(c, pts, '#f4dcb4', sh(1080, 60, 900, 260, '#fffaf0', 0.95), sh(720, 440, 860, 280, '#a8606a', 0.85), sh(0, 110, 0, 236, '#e9cfa8', 0.9));
    }
    // the lamp dances
    const swing = 0.62 * ring(t - hit, 1.5, 1.1) + 0.03 * Math.sin(t * 1.5);
    scaled(c, 1440, 236, 1, (q) => { q.rotate(swing); form(q, poly(-4, 0, 8, 210), '#4a2c44'); halo(q, 0, 300, 640, '#ffd080', 0.7); form(q, [[-46, 200], [46, 200], [128, 318], [-128, 318]], '#f0a850', sh(-128, 0, 20, 0, '#fff4c8', 0.9), sh(130, 0, 60, 0, '#9a4a34', 0.5)); form(q, (g) => g.ellipse(0, 318, 128, 20, 0, 0, 7), '#fff6d0'); });
  });
  layer(ctx, cam, 1.15, (c) => {
    // you below it: dust on the white hair. She holds her ears shut
    const duck = 26 * Math.max(0, ring(t - hit, 1.2, 2.6));
    personF(c, 880, 1500 + duck, 1000, { ...WHO.old, t, nod: 0.75, turn: 0.12, l: 0.4, r: 1 });
    const ear = xo(lin(hit - 0.05, hit + 0.16, t));
    kindF(c, 1300, 1340 + duck * 1.2, 760, { t, arms: 'none', nod: -0.3 * ear, turn: -0.35, l: 0.5, r: 1 });
    for (const side of [-1, 1]) armF(c, 1300, 1340 + duck * 1.2, 760, side, [[side * mix(180, 296, ear), mix(-520, -640, ear)], [side * mix(160, 158, ear), mix(-392, -808, ear)]], { l: 0.6 });
    for (let i = 0; i < 90; i += 1) { // plaster dust
      const r = streu(600, i);
      const [x0, start, v, size] = [760 + r() * 300 + (r() - 0.5) * 120, hit + r() * 0.8, 300 + 260 * r(), 2 + 6 * r() ** 2];
      const age = t - start;
      if (age < 0) continue;
      const floor = 540 + duck + 26 * Math.abs((x0 - 884) / 90) ** 2;
      const y = Math.min(250 + v * age * (0.5 + age * 0.6), Math.abs(x0 - 884) < 86 ? floor : 1200);
      form(c, circlePts(x0 + 16 * Math.sin(age * 4 + i), y, size, 8), '#fff4dc');
    }
  });
  const poke = bell * bk(lin(s.b - 0.55, s.b - 0.32, t), 1.6);
  if (poke > 0.01) schalltrichter(ctx, TRICHTER[0], TRICHTER[1], TRICHTER[2] * poke, t);
}
/** The bell from the front: a brass ring, then a throat that has no end */
function schalltrichter(c, x, y, r, t) {
  form(c, circlePts(x - r * 0.08, y + r * 0.14, r * 1.1, 80), rgba('#3a1430', 0.5));
  form(c, circlePts(x, y, r * 1.12, 90), '#c98f2e', sh(x + r, y - r, x - r * 0.4, y + r * 0.4, '#fff0b8', 0.95), sh(x - r, y + r, x, y, '#6a3d14', 0.8));
  form(c, circlePts(x, y, r, 90), '#8a5a1e', sh(x - r, y + r, x + r * 0.3, y - r * 0.2, '#ffdf90', 0.8), sh(x + r, y - r, x, y, '#2a1430', 0.9));
  form(c, circlePts(x, y, r * 0.8, 80), '#04061a', orbIn(x, y, r * 0.8, '#6a3d14', 0.8, 4));
}
/** We go down under the board: it is the ceiling of the room below */
const brettWirdDecke = (next) => ({ k: 'fn', lead: 0.35, dur: 1.15, fn(ctx, u, before, after, t) {
  if (u <= 0) { before(ctx); return; }
  const k = q4(u);
  const z = Math.exp(mix(0, Math.log(2200 / BRETT.w), k));
  const y = mix(560, 0, k); // the upper edge of the board
  const x = mix(BRETT.x, -140, k);
  scaled(ctx, x - BRETT.x * z, y - BRETT.y * z, z, (c) => before(c));
  const under = y + mix(BRETT.h, 112, k);
  fenster(ctx, poly(-100, under, W + 200, H + 200), (c) => { c.save(); c.translate(0, under - 112); after(c); c.restore(); });
  if (u < 0.985) brett(ctx, x, y, mix(BRETT.w, 2200, k), mix(BRETT.h, 112, k), { top: k < 0.8 ? 1 : 0 }); else after(ctx);
} });

// ═══ 3.29, 3.30 · something very large goes by ═══
const HAUT = { w: 4300, h: 1500 };
const haut = () => art('s3 skin', HAUT.w, HAUT.h, (c) => {
  const belly = (x) => 1290 + 70 * Math.sin(x / 900 + 0.6);
  const back = (x) => 96 + 60 * Math.sin(x / 1300 + 2.2) + 14 * Math.sin(x / 210);
  c.drawImage(plate(HAUT.w, HAUT.h, (x, y) => {
    const [t0, b0] = [back(x), belly(x)];
    if (y < t0 || y > b0) return 0;
    const k = (y - t0) / (b0 - t0);
    const fold = 0.2 * (rausch(x / 74, y / 17 + 2 * Math.sin(x / 260)) - 0.5) * lin(1300, 1800, x); // behind the head it is wrinkled like a prune
    return clamp(0.1 + 0.62 * Math.exp(-((k / 0.3) ** 1.5)) + 0.16 * Math.exp(-(((k - 0.72) / 0.2) ** 2)) + fold + 0.07 * (fbm(x / 240, y / 120) - 0.5));
  }, [[0, '#050a24', 0], [0.02, '#070d2c', 1], [0.2, '#14215a'], [0.45, '#2f4a8c'], [0.72, '#6f97c8'], [1, '#c4e2f4']], { grain: 0.24, step: 4, seed: 301 }), 0, 0);
  const random = prng(88);
  c.lineCap = 'round';
  const belegt = [[1140, 772, 300], [520, 1020, 90]]; // the eye and the corner of the mouth stay clear
  const platz = (r) => { for (let k = 0; k < 40; k += 1) { const p = [140 + random() * 4020, 230 + random() * 860, r]; if (belegt.every(([x, y, q]) => Math.hypot(p[0] - x, p[1] - y) > q + r)) { belegt.push(p); return p; } } return null; };
  for (let i = 0; i < 9; i += 1) { // the arms of squid leave rings in two rows, smaller and smaller
    const p = platz(150);
    let [turn, q] = [random() * 6.3, 19 + 9 * random()];
    const curl = (random() - 0.5) * 0.4;
    const n = 9 + Math.floor(random() * 4);
    if (!p) continue;
    let [x, y] = [p[0] - Math.cos(turn) * 130, p[1] - Math.sin(turn) * 130];
    for (let k = 0; k < n; k += 1) {
      const side = k % 2 ? 1 : -1;
      const [px, py, from, a] = [x - Math.sin(turn) * side * q * 1.05, y + Math.cos(turn) * side * q * 1.05, random() * 6.3, 0.3 + 0.34 * random()];
      if (py > 190 && py < 1130) for (const [dx, dy, colour, f] of [[2, 4, '#060c2c', 0.9], [0, 0, '#bcd6ee', 1]]) { c.strokeStyle = rgba(colour, a * f); c.lineWidth = 2.5 + q * 0.13; c.beginPath(); c.arc(px + dx, py + dy, q, from, from + 4.2 + 2 * (k % 3) * 0.5); c.stroke(); }
      x += Math.cos(turn) * q * 1.3; y += Math.sin(turn) * q * 1.3; turn += curl; q *= 0.92;
    }
  }
  for (let i = 0; i < 20; i += 1) { // the scars of an old life: teeth always leave several, side by side
    const p = platz(i % 4 ? 105 : 165);
    if (!p) continue;
    const [turn, long, n, wd, a] = [(i % 3 ? 0.5 : -0.7) + (random() - 0.5) * 0.8, p[2] * (1.5 + 0.4 * random()), 3 + Math.floor(random() * 3), 4 + 3 * random(), 0.34 + 0.3 * random()];
    const [cos, sin, bend] = [Math.cos(turn), Math.sin(turn), (random() - 0.5) * 26];
    for (let k = 0; k < n; k += 1) {
      const [off, from, to] = [(k - (n - 1) / 2) * 27, -long / 2 + random() * 40, long * (0.5 - 0.13 * Math.abs(k - (n - 1) / 2)) - random() * 30];
      const line = spline([from, mix(from, to, 0.35), mix(from, to, 0.7), to].map((d, j) => { const o = off + [0, 0.8, 0.9, 0][j] * bend; return [p[0] + cos * d - sin * o, p[1] + sin * d + cos * o]; }), 12);
      form(c, limb(line.map(([x, y]) => [x + 2, y + 5]), [1, wd, wd * 0.8, 1], 24), rgba('#060c2c', a));
      form(c, limb(line, [1, wd * 0.8, wd * 0.6, 1], 24), rgba('#bcd6ee', a));
    }
  }
  for (const [x, y] of [[210, 1120], [1790, 210], [2760, 1090], [3560, 250]]) { // guests who stayed
    for (let k = 0; k < 8; k += 1) { const [dx, dy, q] = [(random() - 0.5) * 170, (random() - 0.5) * 70, 9 + 12 * random()]; form(c, circlePts(x + dx + 3, y + dy + 6, q, 18), rgba('#060c2c', 0.55)); form(c, circlePts(x + dx, y + dy, q, 18), '#7f9cc4', orb(x + dx - q * 0.3, y + dy - q * 0.4, q, '#d6e8f8', 0.7)); form(c, circlePts(x + dx, y + dy, q * 0.36, 12), '#1a2756'); }
  }
  // the line of the mouth and the eye
  form(c, limb([[60, 1010], [460, 1040], [760, 1000], [900, 930]], [3, 9, 9, 3], 40), rgba('#040820', 0.85));
  for (let i = 0; i < 8; i += 1) form(c, limb([[1010 - i * 15, 720 - i * 15], [1130, 650 - i * 21], [1270 + i * 16, 736 - i * 10]], [1, 5 - i * 0.4, 1], 26), rgba('#060c2c', 0.5 - i * 0.045));
  for (let i = 0; i < 6; i += 1) form(c, limb([[1020 - i * 14, 800 + i * 15], [1136, 862 + i * 21], [1262 + i * 14, 796 + i * 14]], [1, 4.5 - i * 0.4, 1], 26), rgba('#060c2c', 0.45 - i * 0.05));
  form(c, (q) => blob(q, [[1020, 776], [1080, 714], [1150, 704], [1226, 736], [1262, 782], [1200, 832], [1110, 838]]), '#0a1238', sh(1140, 690, 1140, 770, '#8fb4dc', 0.6));
});
const AUGE = [1140, 772];
const hautLage = (t, s) => { const u = lin(s.a - 0.7, s.b + 1, t); const x = kf(t, [[s.a - 0.7, -2650], [s.r('3.30') + 0.75, -140, (k) => 1 - (1 - k) ** 2.2], [s.b + 1, -20, (k) => k]]); return { x, y: -160 + 20 * Math.sin(u * 3) - 30 * u, z: 1.04 }; };
const tiefwasser = () => memo('s3 black water', () => plate(W + 200, H + 200, (x, y) => clamp(0.05 + 0.5 * Math.exp(-y / 330) + 0.06 * (fbm(x / 300, y / 130) - 0.5)), [[0, '#020416'], [0.3, '#070f36'], [0.6, '#14296a'], [1, '#2f5fa0']], { grain: 0.22, step: 5, seed: 302 }));
function schwebstoff(ctx, t, n, seed, a = 0.5) { // snow of the sea
  for (let i = 0; i < n; i += 1) { const r = streu(seed, i); const [x, y, q, v] = [r() * W, r() * H, 1 + 2.6 * r(), 8 + 18 * r()]; form(ctx, circlePts((x + v * t * 0.6) % W, (y + v * t) % H, q, 8), rgba('#a8d4f0', a * (0.3 + 0.7 * r()))); }
}
/** The small buoy that can talk to them: light 0..1 */
function boje(c, x, y, h, { t = 0, on = 1, tilt = 0, rope = 1 } = {}) {
  scaled(c, x, y, h / 300, (q) => {
    if (rope) form(q, limb([[0, -150], [10 * Math.sin(t), -900], [-20, -3000]], [4, 3, 3], 30), '#8a94c0');
    q.rotate(tilt + 0.05 * Math.sin(t * 1.6));
    halo(q, 0, 20, 420, P.c2, 0.75 * on);
    form(q, limb([[0, -160], [0, -110]], [13, 20], 8), '#c8c4d8');
    form(q, rrPts(-74, -112, 148, 222, 62, 90), '#dcd8e6', sh(-90, -100, 30, 0, '#ffffff', 0.9), sh(90, 90, 0, 20, '#3a4a80', 0.8));
    form(q, rrPts(-74, -28, 148, 34, 10, 60), '#2c3a78');
    form(q, circlePts(0, 62, 34, 40), '#0a1840'); form(q, circlePts(0, 62, 26, 40), mixHex('#1c4a78', '#dffaff', step16(on)), orb(-8, 54, 20, '#ffffff', 0.8 * on));
    form(q, [[-46, 108], [46, 108], [26, 148], [-26, 148]], '#2c3a78', sh(-50, 0, 10, 0, '#8fa4e0', 0.6));
  });
}
const klickt = (t, times) => times.reduce((a, k) => Math.max(a, t >= k ? Math.min(1, 0.2 + (t - k) * 9) * Math.exp(-(t - k) * 7) : 0), 0);
const KLICKS = (s) => { const a = s.w('talk') - 0.1; return [a, a + 0.16, a + 0.32, a + 0.75, a + 0.91]; };
const BOJE = (t, s) => [mix(430, 452, lin(s.r('3.30'), s.b, t)), mix(-260, 512, xo(lin(s.r('3.30') - 0.25, s.r('3.30') + 1.0, t) * 0.62)) + 10 * Math.sin(t * 1.3)];
function walHaut(ctx, t, s, { buoy = 1, up = 0 } = {}) {
  ctx.drawImage(tiefwasser(), -100, -100);
  const { x, y, z } = hautLage(t, s);
  const click = klickt(t, KLICKS(s));
  scaled(ctx, x, y - up, z, (c) => {
    c.drawImage(haut(), 0, 0);
    // the eye turns to the small light
    const seen = s2(lin(s.r('3.30') + 0.2, s.r('3.30') + 0.8, t));
    const [ex, ey] = AUGE;
    form(c, circlePts(ex, ey, 52, 50), '#1c1230', orb(ex - 10, ey + 26, 60, '#8a5a3a', 0.8), orb(ex, ey, 26, '#02030e', 0.9));
    form(c, circlePts(ex - 14 * seen, ey + 2, 25, 40), '#02030e');
    form(c, circlePts(ex - 14 * seen - 15, ey - 14, 9, 20), '#eaf8ff');
    if (seen) form(c, circlePts(ex - 14 * seen + 10, ey + 12, 5 + 3 * click, 16), rgba(P.c1, seen));
    form(c, (q) => blob(q, [[1066, 742], [1140, 706], [1218, 746], [1200, mix(792, 752, seen)], [1140, mix(782, 728, seen)], [1080, mix(790, 750, seen)]]), '#1c2f6a', sh(1140, 690, 1140, 760, '#8fb4dc', 0.7));
    if (buoy) halo(c, ex - 460, ey - 120, 760, P.c2, (0.16 + 0.3 * click) * seen);
  });
  schwebstoff(ctx, t, 70, 31, 0.55);
  if (buoy) {
    const [bx, by] = BOJE(t, s);
    for (const k of KLICKS(s)) { const age = t - k; if (age < 0 || age > 0.9) continue; ctx.save(); Object.assign(ctx, { strokeStyle: rgba(P.c1, 0.8 * Math.min(1, age * 7) * (1 - age / 0.9)), lineWidth: 5 }); ctx.beginPath(); ctx.arc(bx, by + 30, 90 + 460 * age, -0.7, 0.7); ctx.stroke(); ctx.restore(); }
    boje(ctx, bx, by, 190, { t, on: 0.7 + 0.3 * click });
  }
}

// ═══ 3.31 · they had expected an oracle ═══
/** A scholar on both knees in the sand, side view to the right: x, y = knees on the ground, h = height if he stood */
function kniet(ctx, x, y, h, { look, hair = '#2a2040', flip = false, t = 0, bow = 0.1, seed = 0, pad = 1, write = 0, l = 0.4, r = 1 } = {}) {
  const [base, lit, dark] = look.coat;
  const [skin, sl, sd] = look.skin;
  scaled(ctx, x, y, h / 1000, (c) => {
    if (flip) c.scale(-1, 1);
    const float = 14 * Math.sin(t * 1.1 + seed);
    form(c, (q) => blob(q, [[-20, -50], [-260, -56], [-390, -20], [-400, 6, 1], [30, 6, 1], [60, -30]]), mixHex(base, dark, 0.4), sh(0, -80, 0, -10, lit, 0.4 * r)); // lower legs
    form(c, (q) => blob(q, [[-330, -46], [-420, -4], [-300, 12]]), '#1a1230');
    c.save();
    c.translate(-90, -200);
    c.rotate(bow);
    form(c, (q) => blob(q, [[-110, 60], [-150 - float, 150], [-90, 190], [70, 180], [120, 90], [110, -150], [60, -330], [-40, -340], [-110, -170]]), base, sh(150, 0, 20, 0, lit, 0.8 * r), sh(-160, 0, -30, 0, lit, 0.5 * l), sh(0, 210, 0, 60, dark, 0.7));
    form(c, limb([[14, -300], [20, -370]], [42, 40], 10), sd);
    form(c, (q) => blob(q, [[-50, -420], [-20, -510], [50, -512], [92, -450], [104, -420], [84, -366], [20, -340], [-40, -370]]), sk(skin), sh(130, 0, 30, 0, sl, 0.8 * r));
    form(c, (q) => blob(q, [[-72, -400], [-76, -490], [-10, -546], [70, -530], [92, -476], [40, -486], [-6, -440], [-30, -370]]), hair, sh(100, -560, 0, -470, lit, 0.4 * r));
    form(c, (q) => blob(q, [[-60, -340], [60, -350], [84, -290], [0, -262], [-70, -290]]), mixHex(base, lit, 0.25), sh(80, 0, 0, 0, lit, 0.6 * r));
    c.restore();
    if (pad) {
      const [px, py] = [170, -372];
      form(c, [[px - 40, py + 20], [px + 130, py - 40], [px + 170, py + 70], [px + 4, py + 128]], P.paper, sh(px + 170, py - 60, px, py + 60, '#ffffff', 0.7), sh(px - 30, py + 120, px + 60, py + 40, '#6a7ab0', 0.6));
      for (let i = 0; i < 3; i += 1) form(c, limb([[px + 2 + i * 8, py + 34 + i * 22], [px + 96 + i * 10, py + 2 + i * 22]], [3, 3], 6), '#7a86b8');
      form(c, limb([[px + 60, py - 20], [px + 100 + 6 * Math.sin(t * 9) * write, py - 110]], [6, 5], 6), '#f0d8a0');
      haendchen(c, px + 88, py - 60, -0.4, [skin, sl, sd], false, 0.95);
    }
    form(c, limb([[-20, -470], [90, -330], [200, -380]], [54, 46, 34]), mixHex(base, lit, 0.08), sh(100, -460, 90, -340, lit, 0.7 * r), sh(0, -260, 60, -360, dark, 0.6));
  });
}
const sk = (v) => v;
const ORAKEL = { x: 1010, y: 356, len: 1240 };
const TEMPELBOJE = [1010, 78];
const tempel = () => art('s3 temple', W + 200, H + 700, (c) => {
  c.translate(100, 500);
  c.drawImage(plate(W + 200, H + 700, (x, y) => { const [px, py] = [x - 100, y - 500]; return clamp(0.04 + 0.78 * Math.exp(-((Math.abs(px - 1010) / (180 + Math.max(0, py + 60) * 0.72)) ** 2.4)) * Math.exp(-Math.max(0, py) / 1500) * lin(-420, 60, py) + 0.06 * (fbm(px / 200, py / 90) - 0.5)); }, [[0, '#030620'], [0.25, '#0b1f56'], [0.5, '#1f5a8c'], [0.76, '#6fc0c8'], [1, '#e2fbf2']], { grain: 0.22, step: 4, seed: 311 }), -100, -500);
  // rows of columns, smaller and bluer to the back
  const col = (x, foot, w, high, haze) => {
    const [b, l, d] = [mixHex('#8fa6b8', '#1c4a7c', haze), mixHex('#f0fbe8', '#5fa8c0', haze), mixHex('#16285c', '#0c2356', haze)];
    const lamp = x < 1010 ? 1 : -1;
    form(c, poly(x - w / 2, foot - high, w, high), b, sh(x + lamp * w * 0.62, 0, x - lamp * w * 0.2, 0, l, 0.9), sh(x - lamp * w * 0.6, 0, x, 0, d, 0.85));
    for (let i = 1; i < 6; i += 1) form(c, poly(x - w / 2 + (i * w) / 6 - w * 0.02, foot - high + w * 0.4, w * 0.04, high - w * 0.7), rgba(d, 0.5));
    for (const [yy, k, hh] of [[foot - w * 0.3, 1.36, 0.3], [foot - high, 1.44, 0.34], [foot - w * 0.5, 1.18, 0.2]]) form(c, poly(x - (w * k) / 2, yy, w * k, w * hh), b, sh(x + lamp * w * 0.8, 0, x - lamp * w * 0.3, 0, l, 0.9), sh(0, yy + w * hh, 0, yy, d, 0.5));
  };
  form(c, [[-100, 1300], [-100, 850], [700, 806], [1330, 806], [2020, 850], [2020, 1300]], '#5f93a8', sh(1010, 800, 1010, 1010, '#f0fbe0', 0.8), sh(-100, 0, 560, 0, '#0a1c50', 0.85), sh(2020, 0, 1460, 0, '#0a1c50', 0.85));
  for (const [dx, foot, w, high, haze] of [[250, 812, 40, 520, 0.8], [400, 826, 60, 660, 0.55], [590, 852, 90, 900, 0.28], [860, 900, 140, 1300, 0]]) { col(1010 - dx, foot, w, high, haze); col(1010 + dx, foot, w, high, haze); }
  form(c, [[700, 806], [1320, 806], [1360, 838], [660, 838]], '#a8c4c4', sh(0, 800, 0, 836, '#ffffff', 0.6)); form(c, [[640, 838], [1380, 838], [1410, 872], [610, 872]], '#8fb0b8', sh(0, 834, 0, 868, '#f4fff0', 0.7));
  const random = prng(66);
  for (let i = 0; i < 60; i += 1) { const [x, y] = [-60 + random() * 2040, 890 + random() * 240]; form(c, limb([[x, y], [x + 40 + 60 * random(), y - 6], [x + 130 + 60 * random(), y + 2]], [1, 3.4, 1], 14), rgba(i % 2 ? '#e8fbe8' : '#0c2a5c', 0.32)); }
  // one drum has fallen
  form(c, (q) => q.ellipse(214, 962, 96, 80, 0, 0, 7), '#5f82a0', sh(320, 900, 180, 960, '#d8f4e8', 0.7), sh(120, 1040, 220, 960, '#0a1c50', 0.8)); form(c, circlePts(240, 958, 52, 40), '#3a5f88', sh(300, 900, 220, 970, '#a8dce0', 0.5));
});
const GELEHRTE = [[430, 942, 420, 'pflaume', 'light', false, 0.1], [690, 912, 350, 'schiefer', 'deep', false, 0.02], [1560, 950, 430, 'flasche', 'tan', true, 0.08], [1310, 912, 344, 'captain', 'light', true, 0.0]];
function orakel(ctx, t, s, { whale = 1, buoy = 1 } = {}) {
  const cam = { x: 0, y: mix(8, -14, share(s, t)), z: mix(1.02, 1.06, share(s, t)) };
  layer(ctx, cam, 0.7, (c) => c.drawImage(tempel(), -100, -500));
  layer(ctx, cam, 0.8, (c) => {
    c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha *= 0.42; form(c, [[960, 60], [1060, 60], [1560, 900], [460, 900]], null, sh(1010, 40, 1010, 900, '#bff6f4', 1)); c.restore();
    if (buoy) { boje(c, TEMPELBOJE[0], TEMPELBOJE[1], 130, { t, on: 1 }); }
    if (whale) { wal(c, ORAKEL.x, ORAKEL.y + 10 * Math.sin(t * 0.9), ORAKEL.len, { t, tone: 'nah', scars: 12, seed: 3, fin: 0.35, beat: 0.4, lid: 0.7 }); }
  });
  layer(ctx, cam, 1, (c) => {
    form(c, (q) => q.ellipse(1010, 876, 520, 40, 0, 0, 7), rgba('#0a1c50', 0.35)); // his shadow
    GELEHRTE.forEach(([x, y, h, coat, skin, flip, bow], i) => {
      form(c, (q) => q.ellipse(x + (flip ? 60 : -60), y + 6, h * 0.3, h * 0.045, 0, 0, 7), rgba('#081640', 0.55));
      kniet(c, x, y, h, { look: dress(COAT[coat], skin), hair: ['#d8d4e4', '#1c1230', '#5a3a2c', '#a8a4bc'][i], flip, t, seed: i * 2, bow: bow - 0.1, l: 0.2, r: 1 });
      if (i % 2 === 0) for (let k = 0; k < 3; k += 1) { const f = ((t * 0.32 + i * 0.3 + k * 0.33) % 1); form(c, circlePts(x + (flip ? -40 : 40) + 10 * Math.sin(f * 9), y - h * 0.72 - 260 * f, 3 + 6 * f, 14), rgba('#d8f8ff', 0.55 * (1 - f))); }
    });
  });
  layer(ctx, cam, 1.5, (c) => c.drawImage(soft('s3 temple near', 900, 620, (q) => { kniet(q, 470, 600, 820, { look: flatDress('#050a28'), hair: '#050a28', pad: 0, l: 0, r: 0 }); }, 12), -240, 640, 900, 620));
  schwebstoff(ctx, t, 50, 32, 0.45);
}
const flatDress = (col) => ({ coat: [col, '#3a7aa0', col], skin: [col, '#3a7aa0', col] });
/** We sink with the buoy, along the body, down to the temple */
const bojeSinkt = (next) => ({ k: 'fn', lead: 0.45, dur: 1.3, fn(ctx, u, before, after, t, s) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const k = s2(u);
  const rise = 1420 * k;
  ctx.save();
  ctx.translate(0, 1420 * (1 - k));
  orakel(ctx, t, next.s, { buoy: 0 });
  ctx.restore();
  // the skin goes up out of the picture, its belly is the edge
  const edge = H + 330 - rise;
  fenster(ctx, poly(-100, -200, W + 200, Math.max(0, 1420 * (1 - k) - 480 + 200)), (c) => c.drawImage(tiefwasser(), -100, -100));
  const { x, y, z } = hautLage(t, s);
  if (edge > -400) scaled(ctx, x, y - rise, z, (c) => { c.drawImage(haut(), 0, 0); form(c, circlePts(AUGE[0] - 14, AUGE[1], 40, 40), '#02030e'); form(c, circlePts(AUGE[0] - 29, AUGE[1] - 14, 9, 20), '#eaf8ff'); });
  schwebstoff(ctx, t, 60, 31, 0.5);
  const from = BOJE(t, s);
  const go = s2(u);
  boje(ctx, mix(from[0], TEMPELBOJE[0], go), mix(from[1], TEMPELBOJE[1] - 8, go) + 150 * Math.sin(Math.PI * go), mix(190, 133, go), { t, on: 0.9 });
} });

// ═══ 3.32 · gossip ═══
const GERUECHT = (s) => { const a = s.w('gossip'); return { eins: a - 0.25, zwei: a + 1.45, drei: s.w("neighbors'") - 0.75, vier: s.w('accent') - 0.05 }; };
const TRATSCH = { x: 470, y: 372, len: 900 };
/** A board of the translator: dark glass, thin cyan edge, hangs in the water. It grows out of the line of clicks */
function tafel(c, x, y, text, u, { size = 58, big = 0, sway = 0 } = {}) {
  if (u <= 0) return;
  const w = widthOf(c, text, { size }) + 92;
  const k = bk(u, 1.2);
  scaled(c, x, y, Math.max(0.01, k), (q) => {
    q.rotate(sway);
    form(q, rrPts(-w / 2 + 10, -size * 0.82 + 14, w, size * 1.64, size * 0.5, 90), rgba('#020618', 0.45));
    form(q, rrPts(-w / 2, -size * 0.82, w, size * 1.64, size * 0.5, 90), big ? '#dff6f8' : '#0a1c4c', big ? sh(0, -size, 0, size, '#ffffff', 0.8) : sh(0, -size, 0, size * 0.4, '#2a6a9c', 0.8), (g) => { g.strokeStyle = P.c2; g.lineWidth = 7; g.beginPath(); trace(g, rrPts(-w / 2, -size * 0.82, w, size * 1.64, size * 0.5, 90)); g.stroke(); });
    type(q, text, 0, size * 0.34, { size, align: 'center', color: big ? '#0a1c4c' : '#eafcff' });
  });
}
/** Clicks as a line of dots from a to b: those that have just been said run on */
function klickbahn(c, a, b, bow, t, start, n = 20, colour = '#fff0c8') {
  const u = lin(start, start + 0.55, t);
  if (u <= 0) return;
  const line = spline([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + bow], b], n);
  line.forEach(([x, y], i) => {
    const k = i / n;
    if (k > u) return;
    const beat = Math.max(0, Math.sin((t - start) * 9 - k * 14));
    form(c, circlePts(x, y, 5 + 5 * beat, 16), colour);
    if (beat > 0.6) halo(c, x, y, 34, colour, 0.5 * beat, { grain: 0 });
  });
}
const meer = () => memo('s3 gossip sea', () => plate(W + 200, H + 200, (x, y) => clamp(0.08 + 0.8 * Math.exp(-((y + 40) / 430)) * (0.75 + 0.4 * Math.exp(-(((x - 960) / 700) ** 2))) + 0.1 * (fbm(x / 420, y / 70) - 0.5)), [[0, '#0a1650'], [0.25, '#123f86'], [0.5, '#2a86b4'], [0.75, '#7fd4cc'], [1, '#f2fbd8']], { grain: 0.22, step: 4, seed: 321 }));
function tratsch(ctx, t, s, { lead = 1 } = {}) {
  const g = GERUECHT(s);
  const cam = { x: mix(-14, 14, share(s, t)), y: 0, z: mix(1.02, 1.05, share(s, t)) };
  layer(ctx, cam, 0.2, (c) => {
    c.drawImage(meer(), -100, -100);
    c.save(); c.globalCompositeOperation = 'screen';
    for (let i = 0; i < 7; i += 1) { c.save(); c.globalAlpha *= 0.13 + 0.07 * Math.sin(t * 0.8 + i * 2); const x = 260 + i * 250 + 20 * Math.sin(t * 0.4 + i); form(c, [[x - 30, -60], [x + 40, -60], [x + 190 - i * 50, 900], [x - 60 - i * 50, 900]], null, sh(x, -60, x + 40 - i * 40, 820, '#f0ffe0', 1)); c.restore(); }
    c.restore();
    for (const [x, y, len, flip, seed] of [[240, 700, 210, false, 5], [900, 760, 170, true, 6], [1200, 150, 190, false, 7]]) wal(c, x + 34 * Math.sin(t * 0.23 + seed), y, len, { t, tone: 'fern', flip, seed, scars: 0, l: 0.6 });
  });
  const talk = (from, to) => (t > from && t < to ? 0.35 + 0.35 * Math.sin(t * 15) + 0.2 * Math.sin(t * 23) : 0);
  layer(ctx, cam, 0.7, (c) => {
    // the calf that wants to hear everything
    const near = s2(lin(g.eins, g.eins + 1.2, t));
    wal(c, mix(1010, 944, near), 612 + 9 * Math.sin(t * 1.5), 400, { t: t * 1.6, tone: 'nah', rot: -0.32, seed: 9, scars: 0, fin: 0.3 + 0.2 * Math.sin(t * 5), mouth: 0.18 * s2(lin(g.zwei, g.zwei + 0.3, t)) });
  });
  layer(ctx, cam, 1, (c) => {
    klickbahn(c, [800, 480], [1090, 470], -66, t, g.eins);
    klickbahn(c, [1130, 540], [840, 556], 60, t, g.zwei, 20, '#c8f4ff');
    // she tells, one flipper before her mouth
    if (lead) wal(c, TRATSCH.x, TRATSCH.y + 7 * Math.sin(t * 1.1), TRATSCH.len, { t, flip: true, rot: -0.04, tone: 'nah', scars: 7, seed: 3, mouth: Math.max(0, talk(g.eins, g.eins + 1.3) + talk(g.drei, g.vier + 0.9)), fin: mix(0.35, 2.15, s2(lin(g.eins - 0.5, g.eins, t))) });
    // she cannot believe it
    const gasp = bk(lin(g.eins + 1.15, g.eins + 1.45, t), 1.6);
    wal(c, 1470, 372 - 16 * gasp + 7 * Math.sin(t * 1.2 + 2), 840, { t, tone: 'nah', rot: 0.05 + 0.05 * gasp, scars: 5, seed: 8, mouth: clamp(0.75 * gasp * (1 - lin(g.zwei + 0.1, g.zwei + 0.3, t)) + talk(g.zwei, g.zwei + 1.2)), fin: mix(0.4, 2.0, s2(lin(g.zwei - 0.25, g.zwei + 0.1, t))) });
  });
  layer(ctx, cam, 1.15, (c) => {
    // the one from the north, with a woolly hat, hears it all and leaves
    const turn = s2(lin(g.vier + 0.1, g.vier + 0.62, t));
    const off = lin(g.vier + 0.5, g.vier + 1.7, t) ** 1.6;
    const [x, y] = [1480 + 500 * off, 770 + 60 * off];
    c.save();
    c.translate(x, y);
    const face = Math.cos(Math.PI * turn);
    c.scale(Math.abs(face) < 0.16 ? 0.16 * (face < 0 ? -1 : 1) : face, 1);
    c.rotate(-0.05 - 0.1 * Math.sin(Math.PI * turn));
    withHat(c, t, talk(-1, -2), turn);
    c.restore();
    if (off > 0) for (let i = 0; i < 16; i += 1) { const r = streu(700, i); const f = clamp(off * 1.4 - r() * 0.5); if (f > 0 && f < 1) form(c, circlePts(1400 + 260 * r() - 120 * f, 740 + 130 * r() - 150 * f, 5 + 12 * r(), 16), rgba('#e8fcff', 0.7 * (1 - f))); }
  });
  // the translations hang above the lines
  const show = (from, to) => Math.min(lin(from, from + 0.3, t), 1 - lin(to - 0.22, to, t));
  tafel(ctx, 960, 118, 'DID YOU HEAR THE ONES FROM THE NORTH?', show(g.eins + 0.05, g.zwei + 0.05), { size: 66, sway: 0.008 * Math.sin(t * 1.5) });
  tafel(ctx, 1190, 118, 'THEY SAY CLICK-CLICK', show(g.zwei + 0.05, g.drei + 0.05), { size: 78, sway: 0.01 * Math.sin(t * 1.5) });
  tafel(ctx, 640, 118, 'WE SAY CLICK', show(g.drei + 0.05, s.b + 3), { size: 78, sway: 0.01 * Math.sin(t * 1.5) });
  tafel(ctx, 1290, 126, 'CLICK', show(g.vier - 0.05, s.b + 3), { size: 120, big: 1, sway: -0.04 + 0.05 * ring(t - g.vier, 2.4, 4) });
}
function withHat(c, t, mouth, turn) {
  wal(c, 0, 0, 660, { t, tone: 'tief', scars: 3, seed: 12, mouth, fin: 0.45, l: 0.9 });
  c.save();
  c.translate(-250, -100);
  c.rotate(-0.12 + 0.12 * Math.sin(Math.PI * turn));
  hut(c, 0, 8, 190, { kind: 1, colours: ['#7a5a9a', '#f0e0ff', '#33204a'] });
  c.restore();
}
/** The whale stays, the temple sinks under him, and there are others */
const orakelRedet = (next) => ({ k: 'fn', lead: 0.4, dur: 1.2, fn(ctx, u, before, after, t, s) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const k = q4(u);
  // the sea of the others comes down from above, the temple goes down with its columns
  ctx.save(); ctx.translate(0, -1160 * (1 - k)); tratsch(ctx, t, next.s, { lead: 0 }); ctx.restore();
  const edge = -110 + 1240 * k;
  fenster(ctx, [[-100, edge], ...Array.from({ length: 21 }, (_, i) => [i * 96, edge + 40 * Math.sin(i * 0.7 + u * 5) * Math.sin(Math.PI * u)]), [W + 100, edge], [W + 100, H + 100], [-100, H + 100]], (c) => { c.save(); c.translate(0, 1160 * k); orakel(c, t, s, { whale: 0 }); c.restore(); form(c, poly(-100, edge - 60, W + 200, 460), null, sh(0, edge - 30, 0, edge + 400, '#14468c', 0.95 * Math.min(1, u * 5))); });
  const cam = 1.05;
  const from = { x: W / 2 + cam * (ORAKEL.x - W / 2), y: H / 2 + cam * (ORAKEL.y - H / 2), len: ORAKEL.len * cam };
  // he turns to the right while he opens his mouth
  const turn = Math.cos(Math.PI * s2(lin(0.15, 0.85, u)));
  const [x, y, len] = [mix(from.x, W / 2 + 1.02 * (TRATSCH.x + 14 - W / 2), k), mix(from.y, H / 2 + 1.02 * (TRATSCH.y - H / 2), k), Math.exp(mix(Math.log(from.len), Math.log(TRATSCH.len * 1.02), k))];
  ctx.save(); ctx.translate(x, y); ctx.scale(Math.abs(turn) < 0.2 ? 0.2 * (turn < 0 ? -1 : 1) : turn, 1);
  wal(ctx, 0, 0, len, { t, tone: 'nah', rot: -0.04 * k, scars: Math.round(mix(12, 7, k)), seed: 3, beat: mix(0.4, 1, k), mouth: 0.8 * Math.sin(Math.PI * lin(0.3, 1, u)), fin: 0.35, lid: 0.7 * (1 - u) });
  ctx.restore();
} });

// ═══ 3.33, 3.34 · a question on a string ═══
const MOLE = { top: 232, edge: 560, line: 336 };
const fragezeichen = (c, x, y, h, { rot = 0, l = 1 } = {}) => scaled(c, x, y, h / 300, (q) => { // a thing of brass, hangs from its top
  q.rotate(rot);
  const hook = spline([[-74, 62], [-52, 8], [10, -8], [66, 28], [60, 92], [8, 132], [0, 196]], 40);
  form(q, limb(hook, [22, 25, 25, 25, 24, 22, 20], 60), '#c98f2e', sh(-100, 0, 10, 60, '#fff0b8', 0.9 * l), sh(110, 200, 20, 80, '#6a3d14', 0.7));
  form(q, circlePts(0, 262, 29, 40), '#c98f2e', orb(-10, 252, 28, '#fff0b8', 0.9), orb(14, 276, 22, '#6a3d14', 0.6));
  form(q, circlePts(6, -20, 12, 20), '#8a5a1e');
});
const abendsee = () => art('s3 pier', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, 460, (x, y) => clamp(0.24 + 0.7 * (y / 440) * (0.6 + 0.5 * Math.exp(-(((x - 1450) / 620) ** 2))) + 0.1 * (fbm(x / 340, y / 60) - 0.5)), [[0, '#3f4c94'], [0.3, '#8a5f9a'], [0.6, '#f08f74'], [0.82, '#ffc684'], [1, '#fff0bc']], { grain: 0.22, step: 4, seed: 331 }), -100, -100);
  c.drawImage(plate(W + 200, 860, (x, y) => clamp(0.9 * Math.exp(-y / 210) + 0.05 + 0.09 * (fbm(x / 300, y / 80) - 0.5)), [[0, '#05103c'], [0.2, '#0c3476'], [0.45, '#1f7aa4'], [0.7, '#6fc8c0'], [1, '#ffe8b8']], { grain: 0.22, step: 4, seed: 332 }), -100, MOLE.line);
  // the pier of stone, the small house on it
  form(c, [[-100, MOLE.top], [MOLE.edge, MOLE.top], [MOLE.edge + 30, 700], [-100, 760]], '#6a4a6a', sh(MOLE.edge + 40, 0, 300, 0, '#ffc890', 0.6), sh(0, 780, 0, 420, '#0c2a66', 0.95));
  const random = prng(12);
  for (let i = 0; i < 7; i += 1) for (let k = 0; k < 6; k += 1) form(c, rrPts(-90 + k * 116 + (i % 2) * 56, MOLE.top + 30 + i * 60, 108, 52, 10, 30), mixHex(i > 1 ? '#1c4a7c' : '#7a5470', i > 1 ? '#0c2a5c' : '#5a3c60', random()), sh(0, MOLE.top + 26 + i * 60, 0, MOLE.top + 46 + i * 60, i > 1 ? '#5fa8c0' : '#ffd0a0', 0.4));
  form(c, poly(-100, MOLE.top - 4, MOLE.edge + 112, 26), '#d89a78', sh(MOLE.edge + 20, 0, 0, 0, '#fff0c4', 0.8));
  form(c, poly(-30, 64, 200, 168), '#3f7a8a', sh(180, 0, 20, 0, '#ffd9a0', 0.75)); form(c, [[-56, 70], [70, -26], [196, 70]], '#5a3450', sh(200, 60, 60, 0, '#ffb880', 0.7)); form(c, poly(96, 120, 44, 50), '#ffe39a'); form(c, poly(6, 116, 56, 116), '#2c4a62');
});
const STIRN = (t, s) => { const c = lin(s.a - 0.6, s.a + 2.2, t); return { x: 1700 - 60 * c, y: 1000 - 110 * s2(c), len: 2500 }; };
const ABRISS = (s) => s.w('off') - 0.12;
function mole(ctx, t, s, { zoom = null } = {}) {
  const leave = ABRISS(s);
  const cam = { x: 0, y: 0, z: mix(1.02, 1.06, share(s, t)) };
  const draw = (depth, fn) => (zoom ? scaled(ctx, zoom.x, zoom.y, zoom.s, fn) : layer(ctx, cam, depth, fn));
  draw(1, (c) => {
    c.drawImage(abendsee(), -100, -100);
    halo(c, 1450, 320, 420, '#fff0c0', 0.7, { flat: 0.6 }); form(c, (q) => { q.arc(1450, 330, 66, Math.PI, 0); q.closePath(); }, '#fff8dc');
    for (let i = 0; i < 26; i += 1) { const r = streu(44, i); const y = 346 + 60 * r() ** 2; const w = 20 + 90 * r(); const x = 1450 + (r() - 0.5) * 340 * (0.4 + (y - 340) / 60) + 6 * Math.sin(t * 2 + i); form(c, (q) => blob(q, [[x - w, y], [x, y - 2.6], [x + w, y], [x, y + 2.6]]), rgba('#fff4cc', 0.75)); }
    // the forehead below, as big as a house
    const { x, y, len } = STIRN(t, s);
    const tip = s2(lin(leave + 0.05, leave + 1.5, t));
    wal(c, x + 360 * tip, y + 900 * tip ** 1.5, len, { t, tone: 'nah', rot: 0.02 + (tip ? -0.9 * tip : 0), scars: 16, seed: 3, mouth: 0.3 * Math.max(0, Math.sin(t * 13)) * lin(s.w('story') - 0.9, s.w('story') - 0.7, t) * (1 - lin(leave - 0.1, leave, t)), fin: 0.5, eye: 1, lid: 0.35 });
    form(c, poly(-100, MOLE.line, W + 200, 900), null, sh(0, 1100, 0, 640, '#05103c', 0.75));
  });
  draw(1, (c) => {
    // squid: one flash, gone
    const dash = lin(leave - 0.42, leave + 0.75, t);
    if (dash > 0 && dash < 1) {
      const [x, y] = [mix(980, 2100, dash ** 1.5), mix(610, 760, dash) - 70 * Math.sin(dash * 6)];
      const come = s2(lin(0, 0.26, dash));
      halo(c, x, y, 330, '#ffb0d0', 0.85 * come); halo(c, x, y, 130, '#fff0f8', 0.8 * come);
      scaled(c, x, y, 0.04 + 0.86 * come, (q) => { q.rotate(0.12);
        for (let i = 0; i < 8; i += 1) form(q, limb([[-60, -20 + i * 6], [-150, -34 + i * 10 + 12 * Math.sin(t * 20 + i)], [-250 - (i % 3) * 26, -40 + i * 12 + 18 * Math.sin(t * 20 + i + 1)]], [9, 7, 2.5], 20), '#ff9fbe');
        form(q, (g) => blob(g, [[-70, -40], [40, -52], [170, -20], [210, 0], [170, 20], [40, 52], [-70, 40]]), '#ffc4d8', sh(0, -70, 0, 0, '#ffffff', 0.9)); form(q, [[120, -30], [190, -78], [214, 0], [190, 78], [120, 30]], '#ff9fbe'); form(q, circlePts(-46, -6, 13, 20), '#1a1238'); });
    }
    // her: she lets the question down on its string
    const look = s2(lin(leave + 0.35, leave + 0.8, t));
    const gx = MOLE.edge - 40;
    const down = s2(lin(s.a - 0.3, s.w('question') + 0.1, t));
    const sway = 0.05 * Math.sin(t * 1.5) + 0.34 * ring(t - leave - 0.3, 0.9, 1.0);
    const hand0 = [gx + 122, MOLE.top - 100];
    const len = mix(120, 366, down);
    const end = [hand0[0] + 96 + Math.sin(sway) * len * 0.5, hand0[1] + 24 + len];
    form(c, limb([[gx + 60, MOLE.top - 60], [hand0[0] + 96, hand0[1] + 8]], [5, 3.4], 10), '#8a5a34');
    form(c, limb([[hand0[0] + 96, hand0[1] + 8], [(hand0[0] + 96 + end[0]) / 2 + 12 * Math.sin(t * 2), (hand0[1] + end[1]) / 2], end], [2.6, 2.6], 40), '#fff0cc');
    fragezeichen(c, end[0], end[1], 200, { rot: -sway * 1.6 });
    form(c, (q) => q.ellipse(gx - 20, MOLE.top + 4, 84, 9, 0, 0, 7), rgba('#2a1440', 0.4));
    maedchen(c, gx, MOLE.top - 14, 300, posen({ ...POSE3.sitzt, lean: 0.2, head: 0.24, aN: [[120, -110], [230, -170]], aF: [[140, -110], [240, -160]] }, { ...POSE3.sitzt, lean: 0.52, head: 0.42, aN: [[190, -30], [180, 60]], aF: [[230, -90], [250, -150]] }, look), { t, l: 0.3, r: 1 });
  });
  // his story, translated, and torn off in the middle
  const say = s.w('Hers') - 0.05;
  const u = lin(say, say + 0.35, t);
  if (u > 0) draw(1, (c) => {
    const text = 'SO THEN SHE TURNS AROUND AND';
    const size = 66;
    const told = lin(say + 0.15, leave - 0.05, t);
    const w = widthOf(c, text, { size }) + 80;
    const fall = lin(leave + 0.1, leave + 1.3, t);
    const [x, y] = [830, 512 + 30 * fall ** 2];
    const rip = [[0, -56], [-22, -34], [8, -20], [-26, 4], [6, 22], [-18, 40], [-6, 56]];
    const right = x + w * s2(u);
    c.save();
    c.translate(x, y); c.rotate(0.05 * fall + 0.006 * Math.sin(t * 1.4)); c.translate(-x, -y);
    const torn = t > leave - 0.1;
    form(c, [[x, y - 56], ...(torn ? rip.map(([a, b]) => [right + a, y + b]) : [[right, y - 56], [right, y + 56]]), [x, y + 56], [x - 34, y]], '#0a1c4c', sh(0, y - 70, 0, y + 20, '#2a6a9c', 0.8), (g) => { g.strokeStyle = P.c2; g.lineWidth = 7; g.beginPath(); g.moveTo(right - 30, y - 56); g.lineTo(x, y - 56); g.lineTo(x - 34, y); g.lineTo(x, y + 56); g.lineTo(right - 30, y + 56); g.stroke(); });
    fenster(c, poly(x, y - 60, Math.max(1, Math.min(right - x - 20, 26 + (w - 70) * told)), 120), (g) => type(g, text, x + 26, y + 23, { size, color: '#eafcff' }));
    c.restore();
  });
}
/** The dotted line of clicks pulls itself straight: a string from the pier down to him */
const punktlinieWirdSchnur = (next) => ({ k: 'fn', lead: 0.4, dur: 1.2, fn(ctx, u, before, after, t, s) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const k = q4(u);
  // the surface comes down into the picture: we rise until we see the evening above
  ctx.save(); ctx.translate(0, -(MOLE.line + 60) * 0 - 1180 * (1 - k)); after(ctx); ctx.restore();
  const edge = -90 + 1260 * k;
  fenster(ctx, [[-100, edge], ...Array.from({ length: 21 }, (_, i) => [i * 96, edge + 34 * Math.sin(i * 0.8 - u * 6) * Math.sin(Math.PI * u)]), [W + 100, edge], [W + 100, H + 100], [-100, H + 100]], (c) => { c.save(); c.translate(0, 1180 * k); before(c); c.restore(); form(c, poly(-100, edge - 60, W + 200, 400), null, sh(0, edge - 30, 0, edge + 330, '#0c3476', 0.9 * Math.min(1, u * 5))); });
  const n = 21;
  const a = spline([[800, 480], [945, 408], [1090, 470]], n);
  const top = [748, 162];
  const end = [758, 270];
  for (let i = 0; i <= n; i += 1) {
    const f = i / n;
    const line = [mix(top[0], end[0], f), mix(top[1], end[1], f)];
    const go = s2(lin(0.1 * f, 0.7 + 0.25 * f, u));
    form(ctx, circlePts(mix(a[i][0], line[0], go), mix(a[i][1], line[1], go), mix(7, 3, go), 14), '#fff0c8');
  }
} });

// ═══ 3.35 · four days ═══
const TAGFARBEN = [
  [[0, '#3f4c94'], [0.4, '#c0728a'], [0.75, '#ffb880'], [1, '#fff0bc']], [[0, '#2f8fa8'], [0.4, '#8fd0bc'], [0.75, '#ffe2a0'], [1, '#fff8d8']],
  [[0, '#4a4a8c'], [0.4, '#8a86b0'], [0.75, '#d8b8b0'], [1, '#f4e4d0']], [[0, '#3a2a6a'], [0.4, '#a0508a'], [0.75, '#f58a6a'], [1, '#ffd090']],
];
const TAGPOSEN = [
  { ...POSE3.sitzt, lean: 0.52, head: 0.42, aN: [[190, -30], [180, 60]], aF: [[230, -90], [250, -150]] },
  { ...POSE3.gruebelt },
  { ...POSE3.sitzt, lean: -0.5, head: -0.55, aN: [[-170, -110], [-230, 10]], aF: [[-120, -100], [-200, 10]] },
  { ...POSE3.bauch },
];
const tagHimmel = (i) => memo(`s3 day sky ${i}`, () => plate(560, 620, (x, y) => clamp(0.12 + 0.86 * (y / 600) + 0.08 * (fbm(x / 160 + i * 9, y / 50) - 0.5)), TAGFARBEN[i], { grain: 0.24, step: 4, seed: 340 + i }));
const tagMeer = (i) => memo(`s3 day sea ${i}`, () => plate(560, 640, (x, y) => clamp(0.9 * Math.exp(-y / 190) + 0.04 + 0.08 * (fbm(x / 120, y / 30) - 0.5)), [[0, '#05103c'], [0.3, '#0f4a86'], [0.6, ['#4a9ab0', '#5fc4b8', '#6a8ab0', '#8a6aa8'][i]], [1, TAGFARBEN[i][3][1]]], { grain: 0.24, step: 4, seed: 350 + i }));
function tag(c, i, t, s) { // one day, 480 wide, origin at its upper left corner
  const start = s.w('four') - 0.25 + i * 0.28;
  const up = xo(lin(start, start + 0.9, t));
  c.drawImage(tagHimmel(i), -20, -20);
  const sx = 330 - i * 20;
  const sy = 590 - (190 + i * 62) * up;
  halo(c, sx, sy, 300, '#fff0c0', 0.75);
  form(c, circlePts(sx, sy, 54, 50), '#fffbe0');
  c.drawImage(tagMeer(i), -20, 590);
  for (let k = 0; k < 9; k += 1) { const r = streu(800 + i, k); const y = 600 + 70 * r(); const w = 14 + 40 * r(); form(c, (q) => blob(q, [[sx - w, y], [sx + 4 * Math.sin(t * 3 + k), y - 2.4], [sx + w, y], [sx, y + 2.4]]), rgba('#fffbe0', 0.7)); }
  // pier
  form(c, [[-20, 520], [222, 520], [232, 760], [-20, 790]], '#5f4468', sh(240, 0, 60, 0, '#ffc890', 0.6), sh(0, 800, 0, 610, '#0c2a66', 0.9));
  form(c, poly(-20, 514, 246, 20), '#d89a78', sh(230, 0, 0, 0, '#fff0c4', 0.8));
  const lying = i === 3;
  const [gx, gy] = lying ? [104, 484] : [168, 500];
  const sway = 0.07 * Math.sin(t * 1.4 + i);
  form(c, limb([[212, 470 - (lying ? -20 : 0)], [300, 430]], [5, 3], 8), '#8a5a34');
  form(c, limb([[300, 430], [302 + 14 * sway, 640], [300 + 60 * sway, 800]], [2.4, 2.4], 20), '#fff0cc');
  fragezeichen(c, 300 + 60 * sway, 800, 150, { rot: -sway });
  if (i === 1) { form(c, limb([[60, 512], [58, 440]], [3, 3], 6), '#33204a'); form(c, (q) => { q.arc(58, 442, 66, Math.PI, 0); q.closePath(); }, '#4a7a9a', sh(120, 380, 40, 440, '#ffffff', 0.5)); } // she has brought things: an umbrella
  if (i > 1) { form(c, rrPts(14, 462, 62, 54, 8, 30), '#8a6a4a', sh(80, 0, 20, 0, '#ffe0a8', 0.7)); form(c, poly(14, 480, 62, 6), '#5a3a2c'); } // provisions
  maedchen(c, gx, gy, 330, TAGPOSEN[i], { t: t + i, l: 0.35, r: 1 });
}
function vierTage(ctx, t, s, { first = 1 } = {}) {
  for (let i = first ? 0 : 1; i < 4; i += 1) fenster(ctx, poly(i * 480, -10, 480, H + 20), (c) => { c.save(); c.translate(i * 480, 0); tag(c, i, t, s); c.restore(); });
  for (let i = 1; i < 4; i += 1) form(ctx, poly(i * 480 - 5, -10, 10, H + 20), '#f6e8cc', sh(i * 480 + 6, 0, i * 480 - 4, 0, '#c09a8a', 0.6));
}
/** The camera goes to her, and the next three days drop in beside her */
const tageFallen = (next) => ({ k: 'fn', lead: 0.35, dur: 1.15, fn(ctx, u, before, after, t, s) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const k = q4(lin(0, 0.8, u));
  const z0 = 1.06;
  const z = Math.exp(mix(Math.log(z0), Math.log(1.1), k)); // she is 300 there and 330 here
  const a = { s: z0, x: W / 2 - z0 * (W / 2), y: H / 2 - z0 * (H / 2) };
  const goal = [168, 500];
  const g = [MOLE.edge - 40, MOLE.top - 14];
  const cam = { s: z, x: mix(a.x + a.s * g[0], goal[0], k) - z * g[0], y: mix(a.y + a.s * g[1], goal[1], k) - z * g[1] };
  if (u < 0.99) { form(ctx, poly(0, 600, W, 500), '#1f6a98', sh(0, 1100, 0, 720, '#0a1f58', 0.95)); ctx.drawImage(tagHimmel(0), 0, -20, 1920, 640); }
  mole(ctx, t, s, { zoom: cam });
  const day = s2(lin(0.66, 0.86, u));
  if (day > 0) fenster(ctx, poly(-10, -10, 490, H + 20), (c) => { c.globalAlpha *= day; tag(c, 0, t, next.s); });
  for (let i = 1; i < 4; i += 1) {
    const f = lin(0.02 + i * 0.09, 0.64 + i * 0.12, u);
    const y = -1160 * (1 - s2(f) * 0.6 - 0.4 * Math.min(1, f));
    fenster(ctx, poly(i * 480 - 5, y - 40, 490, H + 60), (c) => { c.save(); c.translate(i * 480, y); tag(c, i, t, next.s); form(c, poly(-5, -40, 10, H + 60), '#f6e8cc', sh(6, 0, -4, 0, '#c09a8a', 0.6)); c.restore(); });
  }
} });

// ═══ 3.36 · the largest brain on the planet ═══
const HIRN = { w: 1840, h: 760, x: 60, y: 200 }; // its box in the picture
const hirnUmriss = () => memo('s3 brain outline', () => { // the whale as an outline, in the box: body and fluke in one
  const body = [...walUmriss(0, 0)];
  const i = body.findIndex(([x, y]) => x === 452 && y === -26);
  const tail = [[500, -34], [548, -104], [600, -132], [586, -52], [566, 0], [592, 52], [612, 98], [552, 82], [500, 26]];
  const all = [...body.slice(0, i + 1), ...tail, ...body.slice(i + 2)];
  return even(all.map(([x, y]) => [(x + 520) * (HIRN.w / 1160), (y + 200) * (HIRN.h / 380)]), 420, 0.45);
});
const WELLEN = memo('s3 brain waves', () => { const r = prng(360); return Array.from({ length: 34 }, () => { const a = r() * Math.PI * 2; const k = 0.105 * (0.82 + 0.36 * r()); return [Math.cos(a) * k, Math.sin(a) * k, r() * 6.283]; }); });
/** Height of the folds: long winding hills with narrow valleys */
const huegel = (x, y) => {
  const [wx, wy] = [x + 46 * (fbm(x / 170, y / 170) - 0.5), y + 46 * (fbm(x / 170 + 9, y / 170) - 0.5)];
  let f = 0;
  for (const [a, b, p] of WELLEN) f += Math.cos(a * wx + b * wy + p);
  f /= 4.1;
  return 1 - Math.exp(-((f / 0.62) ** 2));
};
const hirnBild = (kind) => memo(`s3 brain ${kind}`, () => {
  const [w, h] = [HIRN.w, HIRN.h];
  const map = memo('s3 brain heights', () => { const m = new Float32Array((w + 2) * (h + 2)); for (let y = 0; y < h + 2; y += 1) for (let x = 0; x < w + 2; x += 1) m[y * (w + 2) + x] = huegel(x, y); return m; });
  const at0 = (x, y) => map[Math.min(h + 1, y) * (w + 2) + Math.min(w + 1, x)];
  const lit = kind === 'hell';
  const ramp = lit ? [[0.03, 0.01, 0.05], [0.52, 0.2, 0.26], [0.98, 0.62, 0.34], [1, 0.95, 0.78]] : [[0.012, 0.014, 0.06], [0.09, 0.07, 0.22], [0.27, 0.2, 0.46], [0.6, 0.48, 0.74]];
  const picture = pixels(`s3 brain relief ${kind}`, w, h, (x, y, n) => {
    const z = at0(x, y);
    const [dx, dy] = [at0(x + 1, y) - z, at0(x, y + 1) - z];
    const round = Math.sin((clamp(x / w) * 0.9 + 0.05) * Math.PI) ** 0.5; // the whole body bows
    const shade = clamp(0.12 + 0.5 * z ** 1.5 + 7.5 * (-dx * 0.45 - dy * 0.9) + 0.18 * (1 - y / h) + n * 0.2) * (0.55 + 0.45 * round);
    const k = clamp(shade) * 2.999;
    const i = Math.floor(k);
    const c = ramp[i].map((v, j) => mix(v, ramp[i + 1][j], k - i) * 255);
    return [...c, 1];
  });
  return art(`s3 brain cut ${kind}`, w, h, (c) => {
    c.beginPath(); trace(c, hirnUmriss()); c.clip();
    c.drawImage(picture, 0, 0);
    form(c, hirnUmriss(), null, sh(0, h, 0, h * 0.45, lit ? '#4a1838' : '#03051c', 0.85), sh(0, -20, 0, h * 0.24, lit ? '#fff4d8' : '#a89ae0', 0.35));
  }, 1);
});
const FLECKEN = Array.from({ length: 9 }, (_, i) => [90 + i * 208, 330 + 90 * Math.sin(i * 1.9)]);
const hirnFleck = (i) => memo(`s3 brain spot ${i}`, () => { // light in one part of it
  const [px, py] = FLECKEN[i];
  const mask = pixels(`s3 brain mask ${i}`, 230, 95, (x, y) => [255, 255, 255, Math.exp(-((Math.hypot(x * 8 - px, (y * 8 - py) * 0.8) / 190) ** 2))]);
  return art(`s3 brain spot picture ${i}`, HIRN.w, HIRN.h, (c) => { c.drawImage(mask, 0, 0, HIRN.w, HIRN.h); c.globalCompositeOperation = 'source-in'; c.drawImage(hirnBild('hell'), 0, 0); });
});
const hirnKam = (t, s) => {
  const u = q4(lin(s.a + 0.35, s.w('largest') + 0.75, t));
  const v = lin(s.w('largest'), s.b + 0.5, t);
  const z = Math.exp(mix(Math.log(2.7), Math.log(mix(0.97, 1.03, v)), u));
  const f = [mix(500 + 60 * lin(s.a - 0.6, s.a + 1.5, t), 960, u), mix(560, 540, u)];
  return { s: z, x: W / 2 - z * f[0], y: H / 2 - z * f[1] };
};
function gehirn(ctx, t, s, { sea = 1, phone = 1 } = {}) {
  if (sea) form(ctx, ALL, '#02030f', sh(0, -80, 0, 420, '#0c1a4c', 0.75));
  const cam = hirnKam(t, s);
  const awake = s2(lin(s.a - 0.5, s.a + 0.9, t));
  scaled(ctx, cam.x, cam.y, cam.s, (c) => {
    halo(c, 900, 560, 1250, '#4a2f8a', 0.42 * awake, { flat: 0.5 });
    c.save();
    c.translate(HIRN.x, HIRN.y + 8 * Math.sin(t * 0.7));
    c.globalAlpha *= 0.25 + 0.75 * awake;
    c.drawImage(hirnBild('dunkel'), 0, 0);
    c.restore();
    c.save();
    c.translate(HIRN.x, HIRN.y + 8 * Math.sin(t * 0.7));
    c.globalCompositeOperation = 'lighter';
    FLECKEN.forEach((_, i) => { // thoughts run through the valleys
      const wave = clamp(0.24 + 0.55 * Math.sin(t * 2.1 - i * 0.85) + 0.3 * Math.sin(t * 3.3 + i * 2.1));
      if (wave * awake <= 0.01) return;
      c.save(); c.globalAlpha *= wave * awake; c.drawImage(hirnFleck(i), 0, 0); c.restore();
    });
    c.restore();
    // eye, closed: it does not even look
    const [ex, ey] = [HIRN.x + (-196 + 520) * (HIRN.w / 1160), HIRN.y + (44 + 200) * (HIRN.h / 380) + 8 * Math.sin(t * 0.7)];
    c.globalAlpha *= s2(lin(1.7, 1.25, cam.s));
    form(c, (q) => q.ellipse(ex, ey, 34, 24, 0, 0, 7), '#070616', orb(ex, ey - 14, 34, '#8a78c0', 0.4)); form(c, limb([[ex - 24, ey + 2], [ex, ey + 10], [ex + 24, ey + 2]], [2, 4, 2], 14), '#f0c8a0');
  });
  schwebstoff(ctx, t, 60, 36, 0.4);
  // her phone, very small, up there where the light ends
  if (phone) {
    const down = xo(lin(s.w('largest') + 0.5, s.w('largest') + 1.6, t));
    if (down > 0) {
      const sway = 0.05 * Math.sin(t * 1.3);
      const [x, y] = [1530, mix(-260, 190, down)];
      const sent = lin(s.w('text') - 0.05, s.w('text') + 0.2, t);
      form(ctx, limb([[x - 40, -60], [x - 10 + 60 * sway, y - 130]], [2.6, 2.6], 10), '#fff0cc');
      halo(ctx, x, y, 330, '#cfe0ff', 0.5);
      scaled(ctx, x, y, 1, (c) => { c.rotate(sway);
        form(c, rrPts(-104, -136, 208, 272, 26, 90), '#1a2050', sh(-110, -140, 60, 60, '#8f9ad8', 0.7));
        form(c, rrPts(-92, -122, 184, 244, 16, 90), '#eef0fa', sh(0, 130, 0, -20, '#aab4e0', 0.6));
        form(c, rrPts(-70, -96, 146, 108, 24, 80), '#e5702d', sh(0, -100, 0, 0, '#ffcfa0', 0.5));
        type(c, '?', 4, -10, { size: 100, align: 'center', color: '#fff6e4' });
        if (sent > 0) type(c, 'DELIVERED', 0, 52, { size: 26, font: 'sans', weight: 700, sp: 1, align: 'center', color: '#3a4488', a: sent });
        const dots = lin(s.w('back') - 0.1, s.w('back') + 0.2, t); // three dots that never come
        for (let i = 0; i < 3; i += 1) form(c, circlePts(-26 + i * 26, 92, 5, 14), rgba('#8a94c8', 0.35 + 0.3 * dots * Math.sin(t * 7 - i)));
      });
    }
  }
}
/** Down along the string, until there is no light any more */
const hinab = (next) => ({ k: 'fn', lead: 0.45, dur: 1.4, fn(ctx, u, before, after, t) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const k = q4(u);
  gehirn(ctx, t, next.s, { phone: 0 });
  const y = -1500 * k;
  if (y > -H - 420) { ctx.save(); ctx.translate(0, y); before(ctx); ctx.restore(); }
  const edge = H + y;
  // the four seas run out into the dark
  const pts = Array.from({ length: 21 }, (_, i) => [i * 96, edge - 30]);
  fenster(ctx, poly(-100, edge - 460, W + 200, 1100), (c) => { c.drawImage(memo('s3 sea fade', () => plate(W + 200, 1100, (x, yy) => (yy < 440 ? yy / 440 : 1 - (yy - 440) / 660), [[0, '#05103c', 0], [0.5, '#050c30', 0.8], [1, '#04081f', 1]], { grain: 0.2, step: 5 })), -100, edge - 460); });
  for (let i = 0; i < 4; i += 1) { const x = i * 480 + 300; const long = 900 * Math.sin(Math.PI * k); form(ctx, limb([[x, pts[0][1] - 100], [mix(x, 960, 0.4 * k) + 10 * Math.sin(t * 2 + i), pts[0][1] + long * 0.5], [mix(x, 960, k), pts[0][1] + long]], [2.4, 2, 0.8], 24), rgba('#fff0cc', 0.7 * (1 - lin(0.6, 1, u)))); }
} });

// ═══ 3.37 · sympathy, and what the shadow is really doing ═══
const BEERE = [[0, -88, 1], [60, -96], [116, -60], [120, 6], [80, 84], [20, 138], [0, 146], [-20, 138], [-80, 84], [-120, 6], [-116, -60], [-60, -96]];
function erdbeere(c, x, y, size, { rot = 0, l = 1 } = {}) { // size = height
  scaled(c, x, y, size / 240, (q) => {
    q.rotate(rot);
    form(q, (g) => blob(g, BEERE), '#b5476a', sh(-130, -110, 0, 0, '#ffb3a8', 0.85 * l), sh(130, 130, 10, 20, '#5a1f4a', 0.8));
    for (let r0 = 0; r0 < 5; r0 += 1) for (let i = 0; i < 6 - r0; i += 1) { const [sx, sy] = [(i - (5 - r0) / 2) * 38, -52 + r0 * 38]; form(q, (g) => g.ellipse(sx, sy, 4.6, 8, 0, 0, 7), '#ffe0a0'); }
    for (const [a, n] of [[-1.25, 74], [-0.6, 82], [0, 60], [0.6, 82], [1.25, 74]]) { const [dx, dy] = [Math.sin(a) * n, -84 + (1 - Math.cos(a)) * 40]; form(q, (g) => blob(g, [[0, -108, 1], [dx * 0.5 - 14, dy - 22], [dx, dy + 14, 1], [dx * 0.5 + 14, dy + 10]]), '#4f8a52', sh(-80, -130, 0, -80, '#d8f0a0', 0.6 * l)); }
    form(q, limb([[0, -100], [8, -136]], [8, 6], 8), '#4f8a52');
  });
}
const SCHIPPE = { x: 1290, y: 470, size: 178 };
const schippeHub = (t, s) => { // one throw every 1.25 s, u 0..1; the first one is still lying on the shovel
  const w0 = s.w('strawberries') - 1.05;
  const T0 = 1.3;
  if (t < w0) return [0, 0];
  return [((t - w0) % T0) / T0, Math.floor((t - w0) / T0)];
};
function mitgefuehl(ctx, t, s, { berry = 1 } = {}) {
  const cam = { x: mix(-16, 18, share(s, t)), y: 0, z: mix(1.02, 1.06, share(s, t)) };
  const [u, n] = schippeHub(t, s);
  layer(ctx, cam, 0.7, (c) => {
    c.drawImage(memo('s3 shadow wall', () => plate(W + 200, H + 200, (x, y) => clamp(0.1 + 0.9 * Math.exp(-((Math.hypot((x - 1180) / 1060, (y - 520) / 620)) ** 2.2)) + 0.04 * (fbm(x / 50, y / 50) - 0.5) + (Math.floor(x / 84) % 2 ? 0.018 : 0)), [[0, '#2a1440'], [0.3, '#743a58'], [0.6, '#dd8a5c'], [0.85, '#f8c884'], [1, '#ffe6b4']], { grain: 0.26, step: 4, seed: 371 })), -100, -100);
    // January on the wall: a hill of snow, flakes
    const snow = [[1060, 1300, 1], [1100, 980], [1210, 850], [1360, 770], [1500, 676], [1640, 640], [1790, 672], [1960, 760], [2120, 820], [2120, 1300, 1]];
    form(c, (q) => blob(q, snow), '#e4e6f4', sh(1360, 640, 1600, 860, '#ffffff', 0.9), sh(0, 1160, 0, 860, '#9a94c4', 0.65));
    for (let i = 0; i < 46; i += 1) { const r = streu(901, i); const y = (r() * 900 + t * (40 + 40 * r())) % 860; const x = 1130 + r() * 860 + 18 * Math.sin(t * 1.1 + i); form(c, circlePts(x, y, 3 + 6 * r(), 12), rgba('#ffffff', 0.85)); }
    // strawberries that already stick in it
    const lying = [[1600, 690, -0.4], [1745, 668, 0.5], [1500, 740, 0.2], [1852, 742, -0.7], [1660, 772, 0.8]];
    lying.forEach(([x, y, rot], i) => { const there = i < 2 ? 1 : n > i - 2 ? 1 : 0; if (there) { form(c, (q) => q.ellipse(x, y + 44, 64, 15, 0, 0, 7), rgba('#8a84ba', 0.6)); erdbeere(c, x, y, 116, { rot }); } });
    // the shadow of you: stands up, straight as a candle, and shovels
    const swing = u < 0.45 ? s2(u / 0.45) : 1 - s2((u - 0.45) / 0.55);
    const S = '#4a2150';
    const [fx, fy, h] = [1010, 1010, 900];
    c.save();
    c.globalCompositeOperation = 'darken';
    const bow = mix(0.24, -0.02, swing);
    personS(c, fx, fy, h, { t, look: flatLook(S), hair: 'short', short: 1, arms: 'none', bow, lean: 0 });
    const shoulder = [fx + 10 + Math.sin(bow) * 330, fy - 0.46 * h - Math.cos(bow) * 270];
    const blade = [mix(SCHIPPE.x, SCHIPPE.x - 10, swing), mix(SCHIPPE.y + 56, SCHIPPE.y - 110, swing)];
    const grip = [fx - 90 + 60 * swing, mix(700, 590, swing)];
    const mid = [mix(grip[0], blade[0], 0.58), mix(grip[1], blade[1], 0.58)];
    form(c, limb([grip, blade], [10, 10], 10), S);
    form(c, limb([[grip[0] - 4, grip[1] - 34], [grip[0] + 4, grip[1] + 34]], [10, 10], 8), S);
    const turn = Math.atan2(blade[1] - grip[1], blade[0] - grip[0]);
    scaled(c, blade[0], blade[1], 1, (q) => { q.rotate(turn); form(q, (g) => blob(g, [[-20, -22], [40, -60], [150, -54], [196, -6], [150, 46], [40, 50], [-20, 22]]), S); });
    form(c, limb([shoulder, [mix(shoulder[0], grip[0], 0.5) - 60, mix(shoulder[1], grip[1], 0.5) + 60], grip], [36, 30, 24]), S);
    form(c, limb([shoulder, [mix(shoulder[0], mid[0], 0.5) + 20, mix(shoulder[1], mid[1], 0.5) + 70], mid], [36, 30, 24]), S);
    c.restore();
    // the strawberry on the shovel, then in the air
    if (berry) {
      const load = [blade[0] + 92 * Math.cos(turn), blade[1] + 92 * Math.sin(turn) - 74];
      if (u < 0.42 || u === 0) erdbeere(c, load[0], load[1], SCHIPPE.size, { rot: 0.08 });
      else if (n < 3) { const f = (u - 0.42) / 0.58; const to = lying[n + 2]; erdbeere(c, mix(SCHIPPE.x + 70, to[0], f), mix(SCHIPPE.y - 180, to[1], f) - 330 * 4 * f * (1 - f) * 0.5, mix(SCHIPPE.size, 116, f), { rot: 0.08 + f * 6.28 + to[2] * f }); }
      if (u > 0.8) erdbeere(c, load[0], mix(load[1] + 240, load[1], s2((u - 0.8) / 0.2)), SCHIPPE.size * s2((u - 0.8) / 0.2), { rot: 0.08 });
    }
  });
  layer(ctx, cam, 1.05, (c) => {
    // the bench, she is telling, you are nodding
    form(c, poly(-200, 846, 1060, 34), '#a8693c', sh(0, 840, 0, 868, '#ffe6b0', 0.8)); form(c, poly(-200, 878, 1060, 300), '#4a2438', sh(0, 870, 0, 980, '#8a4a40', 0.5));
    const nod = -0.2 + 0.32 * Math.sin((t - s.a) * 5.2) * (1 - 0.6 * lin(s.w('strawberries'), s.w('strawberries') + 0.4, t));
    personS(c, 560, 846 + 0.265 * 640, 640, { ...WHO.old, t, sit: 1, arms: 'down', flip: true, nod, turn: 0.7, l: 1, r: 0.4 });
    const wail = Math.sin(t * 3.4);
    maedchen(c, 210, 822, 560, posen({ ...POSE3.sitzt, lean: 0.1, head: -0.15, aN: [[150, -210], [270, -300 + 30 * wail]], aF: [[170, -170], [300, -200 - 40 * wail]] }, { ...POSE3.gruebelt }, s2(lin(s.w('strawberries') - 0.2, s.w('strawberries') + 0.4, t))), { t, l: 1, r: 0.3 });
  });
  layer(ctx, cam, 1.6, (c) => { c.drawImage(soft('s3 lamp near', 520, 720, (q) => { form(q, [[90, 60], [360, 60], [470, 380], [-20, 380]], '#ffcf7e', sh(0, 60, 0, 400, '#fff4cc', 0.8)); form(q, poly(200, 380, 46, 420), '#2a1230'); }, 10), -330, 470, 520, 720); halo(c, -110, 760, 900, '#ffc070', 0.4); });
}
const beereRand = (t, s) => { const cam = { s: 1.02, x: W / 2 - 1.02 * (W / 2 - 11), y: H / 2 - 1.02 * H / 2 }; const [bx, by] = [SCHIPPE.x + 92 * Math.cos(-0.24) + 2, SCHIPPE.y + 56 - 92 * 0.24 - 74]; return even(BEERE.map(([x, y]) => [x, y]), 120).map(([x, y]) => nach(cam, [bx + (x * SCHIPPE.size) / 240, by + (y * SCHIPPE.size) / 240])); };

// ═══ 3.38 · somebody will have to do something about the trumpet ═══
const FASSADE = { cols: [330, 960, 1590], rows: [320, 760], w: 300, h: 300 };
const TROMPETENFENSTER = [960, 320];
const fassadeBild = () => art('s3 facade', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => clamp(0.2 + 0.7 * Math.exp(-((Math.hypot((x - 380) / 1500, (y - 260) / 900)) ** 1.6)) + 0.12 * (fbm(x / 36, y / 36) - 0.5) + 0.08 * (fbm(x / 260, y / 200) - 0.5)), [[0, '#6a3a62'], [0.3, '#b0656a'], [0.56, '#ec9d6e'], [0.8, '#ffcf92'], [1, '#fff0cc']], { grain: 0.3, step: 3, seed: 381 }), -100, -100);
  for (const y of [548, 996]) form(c, poly(-100, y, W + 200, 26), '#e8b088', sh(0, y - 4, 0, y + 18, '#fff4d4', 0.8), sh(0, y + 40, 0, y + 16, '#5a2f5a', 0.7));
  for (const x of FASSADE.cols) for (const y of FASSADE.rows) {
    const { w, h } = FASSADE;
    form(c, poly(x - w / 2 + 14, y - h / 2 + 18, w, h), rgba('#4a2050', 0.4));
    form(c, poly(x - w / 2 - 22, y - h / 2 - 22, w + 44, h + 44), '#f4d8b0', sh(x - w / 2 - 30, 0, x, 0, '#fffaf0', 0.8), sh(x + w / 2 + 30, y + h, x + 20, y, '#a8607a', 0.6));
    form(c, poly(x - w / 2, y - h / 2, w, h), '#3a1c48', orb(x + 40, y - 60, 250, '#f0a058', 0.8), orb(x + 60, y - 80, 110, '#ffe2a0', 0.7));
    for (const side of [-1, 1]) { const sx = x + side * (w / 2 + 88) - 62; form(c, poly(sx + 8, y - h / 2 - 8, 124, h + 16), rgba('#4a2050', 0.4)); form(c, poly(sx, y - h / 2 - 14, 124, h + 16), '#3f7a72', sh(sx - 6, 0, sx + 90, 0, '#d8f0b8', 0.6), sh(sx + 130, 0, sx + 60, 0, '#1a3a4a', 0.6)); for (let i = 0; i < 9; i += 1) form(c, poly(sx + 12, y - h / 2 + 4 + i * 32, 100, 9), '#22505a'); }
  }
});
/** Sill and a box of flowers, drawn over whoever leans out */
function sims(c, x, y, k) {
  const b = y + FASSADE.h / 2;
  form(c, poly(x - 196, b - 6, 392, 28), '#f4d8b0', sh(x - 200, b - 10, x + 40, b + 20, '#fffdf0', 0.9), sh(0, b + 40, 0, b + 10, '#8a4a68', 0.7));
  if (k) {
    form(c, [[x - 176, b + 4], [x + 176, b + 4], [x + 164, b + 58], [x - 164, b + 58]], '#8a5a68', sh(x - 180, 0, x + 60, 0, '#ffd0a8', 0.6), sh(0, b + 64, 0, b + 24, '#3a1c48', 0.6));
    for (let i = 0; i < 26; i += 1) { const r = streu(k * 31, i); const [px, py, q] = [x - 172 + (i / 25) * 344, b + 2 - 26 * r(), 15 + 11 * r()]; form(c, circlePts(px, py, q, 16), ['#4f8a52', '#3f7a5a', '#6a9a4c'][i % 3], sh(px - q, py - q, px + q * 0.4, py + q * 0.3, '#e0f0a0', 0.6)); if (i % 3 === 1) { form(c, circlePts(px + 4, py - 8, 9, 14), ['#d890b0', '#f4e4ec', '#a88ad0'][k % 3], orb(px + 1, py - 11, 8, '#ffffff', 0.5)); } }
  }
}
/** Somebody in a window, from the chest up. arm: [elbow, hand] in px of the picture, thing(c, hand) */
function ausFenster(c, x, y, look, hair, { t, flip = false, arm = null, thing = null, lean = 0, nod = 0, turn = 0, gold = false } = {}) {
  const h = 560;
  const [coat, lit, dark] = look.coat;
  const [skin, sl, sd] = look.skin;
  const side = flip ? -1 : 1;
  fenster(c, poly(x - FASSADE.w / 2 - (arm ? 200 : 0), y - FASSADE.h / 2, FASSADE.w + (arm ? 400 : 0), FASSADE.h), (q) => personF(q, x + side * lean, y + 150 + 0.5 * h, h, { t, look, hair, arms: 'none', turn: turn || 0.7 * side, nod, l: 1, r: 0.4 }));
  if (arm) {
    const from = [x + side * (62 + lean), y + 6];
    const [e, hd] = arm;
    const an = Math.atan2(hd[1] - e[1], hd[0] - e[0]);
    if (thing) thing(c, hd, an);
    haendchen(c, hd[0], hd[1], an, [skin, sl, sd], false, 0.62);
    const [cos, sin] = [Math.cos(an), Math.sin(an)];
    const wrist = [hd[0] - 26 * cos, hd[1] - 26 * sin];
    form(c, limb([from, e, wrist], [38, 33, 25]), coat, sh(e[0], e[1] + 46, e[0], e[1] - 2, dark, 0.7));
    for (const [p, q, w] of [[from, e, 35], [e, wrist, 28]]) { // the light lies along the upper edge of the sleeve
      const long = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
      let [nx, ny] = [(q[1] - p[1]) / long, -(q[0] - p[0]) / long];
      if (ny > 0.25 || (Math.abs(ny) <= 0.25 && nx > 0)) [nx, ny] = [-nx, -ny];
      form(c, limb([[p[0] + nx * w * 0.5, p[1] + ny * w * 0.5], [q[0] + nx * w * 0.5, q[1] + ny * w * 0.5]], [w * 0.5, w * 0.5], 12), null, sh((p[0] + q[0]) / 2 + nx * w * 1.05, (p[1] + q[1]) / 2 + ny * w * 1.05, (p[0] + q[0]) / 2 + nx * w * 0.2, (p[1] + q[1]) / 2 + ny * w * 0.2, lit, 0.6));
    }
    const [nx, ny] = [-sin, cos];
    if (gold) for (const d of [14, 30, 46]) form(c, limb([[wrist[0] - d * cos + nx * 23, wrist[1] - d * sin + ny * 23], [wrist[0] - d * cos - nx * 23, wrist[1] - d * sin - ny * 23]], [4, 4], 6), '#e8b24a');
  }
}
function fassade(ctx, t, s) {
  const act = bk(lin(s.w('do something') - 0.35, s.w('do something') + 0.1, t), 1.5);
  const come = (i) => xo(lin(s.w('somebody') - 0.3 + i * 0.16, s.w('somebody') + 0.3 + i * 0.16, t));
  const toot = Math.max(0, Math.sin((t - s.a) * 7.5)) * (0.5 + 0.5 * Math.sin((t - s.a) * 1.9 + 1));
  const cam = { x: mix(-12, 16, share(s, t)), y: mix(0, -8, share(s, t)), z: mix(1.02, 1.07, share(s, t)) };
  layer(ctx, cam, 1, (c) => {
    c.drawImage(fassadeBild(), -100, -100);
    const [tx, ty] = TROMPETENFENSTER;
    // sound: rings that shake the plaster
    for (let i = 0; i < 3; i += 1) { const f = ((t * 1.25 + i / 3) % 1); c.save(); Object.assign(c, { strokeStyle: rgba('#fff6d8', 0.75 * (1 - f)), lineWidth: 9 * (1 - f) + 1, lineCap: 'round' }); c.beginPath(); c.arc(1206, 282, 40 + 190 * f, -0.75, 0.6); c.stroke(); c.restore(); }
    // father with his trumpet: he hears nothing else
    fenster(c, poly(tx - 150, ty - 150, 300, 300), (q) => personS(q, tx - 60, ty + 150 + 290, 560, { ...WHO.father, t, arms: 'none', nod: 0.35, lean: -0.1, l: 1, r: 0.8 }));
    trompete(c, tx + 118, ty - 40, 270, { rot: -0.12 + 0.03 * toot });
    const [fc, fl, fd] = WHO.father.look.coat;
    haendchen(c, tx + 96, ty - 30, -1.2, WHO.father.look.skin, false, 0.6);
    form(c, limb([[tx - 40, ty + 36], [tx + 46, ty + 60], [tx + 92, ty - 14]], [38, 32, 24]), fc, sh(tx + 4, ty - 6, tx + 10, ty + 40, fl, 0.55), sh(tx + 40, ty + 110, tx + 40, ty + 60, fd, 0.6));
    sims(c, tx, ty, 3);
    // from the left a pillow
    const p0 = come(0);
    if (p0 > 0.02) ausFenster(c, 330, 320, dress(COAT.pflaume, 'light'), 'bun', { t, lean: 40 * p0, arm: [[mix(420, 520, p0), 372], [mix(430, mix(640, 716, act), p0), mix(400, mix(330, 236, act), p0)]], thing: (q, [hx, hy]) => scaled(q, hx + 40, hy - 40, 1, (g) => { g.rotate(-0.25 + 0.1 * Math.sin(t * 3)); form(g, (b) => blob(b, [[-120, -76, 1], [0, -92], [122, -78, 1], [132, 0], [120, 80, 1], [0, 92], [-122, 78, 1], [-132, 0]]), '#f6f0e8', sh(-130, -90, 20, 20, '#ffffff', 0.9), sh(130, 90, 10, 10, '#9a86b0', 0.7)); form(g, limb([[-90, -40], [-20, -20], [30, 10]], [1, 4, 1], 14), rgba('#9a86b0', 0.6)); }) });
    sims(c, 330, 320, 1);
    // from the right a cork, as large as a bucket
    const p1 = come(1);
    if (p1 > 0.02) ausFenster(c, 1590, 320, dress(COAT.schiefer, 'deep'), 'short', { t, flip: true, lean: 44 * p1, arm: [[mix(1500, 1452, p1), 384], [mix(1490, mix(1390, 1330, act), p1), mix(400, mix(330, 266, act), p1)]], thing: (q, [hx, hy]) => scaled(q, hx - 46, hy - 18, 1, (g) => { g.rotate(-0.14); form(g, [[-64, -48], [50, -66], [50, 66], [-64, 48]], '#c08a58', sh(0, -70, 0, 20, '#ffe2b0', 0.8), sh(0, 80, 0, 10, '#6a3a34', 0.7)); form(g, (b) => b.ellipse(50, 0, 18, 66, 0, 0, 7), '#a8734a'); for (let i = 0; i < 9; i += 1) { const r = streu(911, i); form(g, circlePts(-50 + 90 * r(), -40 + 80 * r(), 3 + 4 * r(), 8), '#7a4a34'); } }) });
    sims(c, 1590, 320, 0);
    // from below a cheese on a fork
    const p2 = come(2);
    const cheese = [mix(1080, 1236, act * 0.55 + 0.35 * p2), mix(720, mix(470, 408, act), p2)];
    ausFenster(c, 960, 760, dress(COAT.captain, 'light', { hair: '#a7abc4' }), 'short', { t, lean: 0, nod: 0.8 * p2, gold: true, arm: p2 > 0.02 ? [[mix(1050, 1112, p2), mix(810, 756, p2)], [mix(1040, 1146, p2), mix(800, 610, p2)]] : null, thing: (q, [hx, hy]) => { form(q, limb([[hx - 8, hy + 30], cheese], [7, 6], 8), '#8a5a34', sh(hx, hy, hx + 14, hy, '#ffe0a0', 0.6)); scaled(q, cheese[0], cheese[1] - 34, 1, (g) => { g.rotate(0.12); form(g, [[-104, 26], [70, -58], [110, 14], [110, 60], [-104, 60]], '#e8b24a', sh(-90, -60, 40, 40, '#fff0b8', 0.85), sh(120, 80, 20, 20, '#a86a24', 0.6)); form(g, [[-104, 26], [70, -58], [110, 14]], '#ffe49a'); for (const [a, b, q0] of [[-20, 44, 12], [44, 36, 16], [86, 46, 8], [10, 2, 9]]) form(g, (e) => e.ellipse(a, b, q0, q0 * 0.8, 0, 0, 7), '#b57a28', orb(a - 3, b + 6, q0, '#ffe49a', 0.6)); }); } });
    sims(c, 960, 760, 2);
    // you and the girl: ears shut
    fenster(c, poly(180, 610, 300, 300), (q) => { personF(q, 262, 760 + 150 + 280, 560, { ...WHO.old, t, turn: 0.4, nod: 0.6, l: 1, r: 0.4 }); kindF(q, 402, 760 + 150 + 250, 520, { t, arms: 'none', turn: 0.2, nod: 0.3, l: 1, r: 0.4 }); for (const side of [-1, 1]) armF(q, 402, 1160, 520, side, [[side * 296, -640], [side * 158, -808]], {}); });
    sims(c, 330, 760, 0);
    // someone has a megaphone made of a flower pot, and only shuts the window
    const shutW = s2(lin(s.w('trumpet') - 0.2, s.w('trumpet') + 0.4, t));
    fenster(c, poly(1440, 610, 300, 300), (q) => { personF(q, 1590, 1190, 560, { look: dress(COAT.flasche, 'light', { hair: '#1b1230' }), hair: 'bob', t, turn: -0.5, nod: 0.5, arms: 'pocket', l: 1, r: 0.4 }); form(q, poly(1440 + 300 * (1 - shutW), 610, 300, 300), '#3f7a72', sh(1440, 0, 1640, 0, '#d8f0b8', 0.6)); for (let i = 0; i < 9; i += 1) form(q, poly(1452 + 300 * (1 - shutW), 628 + i * 32, 276, 9), '#22505a'); });
    sims(c, 1590, 760, 4);
  });
}

// ═══ 3.39 · always something people can do ═══
const FASSADENPLATZ = [1010, 214, 330, 186]; // where the house of 3.38 stands in the street
const strasse = () => art('s3 street', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, 760, (x, y) => clamp(0.12 + 0.8 * (y / 640) * (0.55 + 0.6 * Math.exp(-(((x - 600) / 620) ** 2)))), [[0, '#1c1c58'], [0.3, '#4a3a86'], [0.56, '#b0608a'], [0.8, '#f49a78'], [1, '#ffd698']], { grain: 0.22, step: 4, seed: 391 }), -100, -100);
  const random = prng(392);
  // far row of roofs
  let x = -100;
  while (x < 2050) { const w = 90 + 120 * random(); const y = 330 + 90 * random(); form(c, [[x, 700], [x, y], [x + w / 2, y - 60], [x + w, y], [x + w, 700]], '#5a3a7a', sh(0, y - 60, 0, y + 80, '#c87a8a', 0.5)); for (let i = 0; i < 3; i += 1) if (random() > 0.4) form(c, poly(x + 18 + i * 28, y + 30 + 40 * random(), 11, 16), '#ffd98a'); x += w; }
  // the front row
  const houses = [[-90, 330, 214, '#7a4a7a'], [250, 370, 150, '#a85f6a'], [630, 370, 236, '#4f6a8a'], [1010, 330, 214, '#d88a68'], [1350, 300, 130, '#6a5a92'], [1660, 380, 200, '#9a5a6a']];
  for (const [hx, w, y, col] of houses) {
    form(c, poly(hx, y, w - 8, 560 - y + 60), col, sh(hx - 10, 0, hx + w * 0.8, 0, '#ffd0a0', 0.55), sh(0, 640, 0, 420, '#33204f', 0.6));
    if (hx !== 1010) form(c, [[hx - 14, y + 4], [hx + w / 2, y - 92], [hx + w + 6, y + 4]], mixHex(col, '#1c1440', 0.55), sh(hx, y - 80, hx + w * 0.5, y, '#ffb890', 0.5));
    if (hx !== 1010) for (let r = 0; r < Math.floor((540 - y) / 92); r += 1) for (let k = 0; k < 3; k += 1) { const [wx, wy] = [hx + 34 + (k * (w - 60)) / 3, y + 34 + r * 92]; form(c, poly(wx - 5, wy - 5, 62, 66), mixHex(col, '#ffe8c0', 0.5)); form(c, poly(wx, wy, 52, 56), random() > 0.35 ? '#ffd98a' : '#33204f', sh(wx, wy + 60, wx + 30, wy, '#f09a5a', 0.4)); }
    form(c, poly(hx + w / 2 - 34, 524, 62, 96), '#2f5a5c', sh(hx + w / 2 - 40, 0, hx + w / 2 + 20, 0, '#c8e0a8', 0.5));
  }
  c.drawImage(fassadeBild(), 100 + 60, 100 + 60, W - 120, H - 120, ...FASSADENPLATZ); // the house with the trumpet, small
  form(c, poly(1010, 400, 322, 220), '#d88a68', sh(1000, 0, 1260, 0, '#ffd0a0', 0.55), sh(0, 640, 0, 460, '#33204f', 0.6)); form(c, poly(1140, 524, 62, 96), '#2f7a62', sh(1130, 0, 1196, 0, '#d8f0b0', 0.6)); form(c, poly(1000, 200, 350, 18), '#5a3a5a');
  // the road
  c.drawImage(plate(W + 200, 620, (xx, y) => clamp(0.16 + 0.62 * Math.exp(-((Math.hypot((xx - 760) / 1000, (y - 120) / 360)) ** 1.5)) + 0.09 * (fbm(xx / 60, y / 18) - 0.5)), [[0, '#1c1440'], [0.35, '#5a3a68'], [0.7, '#b8788a'], [1, '#ffd09a']], { grain: 0.26, step: 4, seed: 393 }), -100, 612);
  form(c, poly(-100, 606, W + 200, 16), '#ffcfa0', sh(0, 624, 0, 610, '#6a3a62', 0.7));
  for (let i = 0; i < 30; i += 1) { const y = 640 + i * i * 0.72; form(c, poly(-100, y, W + 200, 2 + i * 0.08), rgba('#1c1440', 0.16)); }
});
/** Who does what, small first. [x, foot, height, fn(c, h, t, look)] , all drawn from the feet */
const tut = {
  streicht: (c, h, t, o) => { form(c, poly(60 * h, -0.86 * h, 0.1 * h, 0.86 * h), '#8a5a68'); form(c, poly(0.2 * h, -0.8 * h, 0.9 * h, 0.66 * h), '#e8c8a0', sh(0, -0.8 * h, 0, -0.3 * h, '#fff4d8', 0.6)); form(c, poly(0.2 * h, -0.8 * h, (0.3 + 0.2 * o.k) * h, 0.66 * h), '#3f9a8a', sh(0, -0.8 * h, 0, -0.3 * h, '#c0f0c8', 0.5)); for (let i = 0; i < 4; i += 1) form(c, poly((0.42 + i * 0.22) * h, -0.8 * h, 0.012 * h, 0.66 * h), rgba('#4a2a4a', 0.5)); const y = -0.5 * h + 0.17 * h * Math.sin(t * 3.2); personS(c, 0, 0, h, { ...o, t, arms: 'pull', nod: 0.1 }); form(c, limb([[0.17 * h, -0.55 * h], [0.4 * h, y]], [0.014 * h, 0.012 * h], 8), '#c8a070'); form(c, poly(0.36 * h, y - 0.06 * h, 0.15 * h, 0.1 * h), '#7fd8b8'); },
  saegt: (c, h, t, o) => { const d = 0.09 * h * Math.sin(t * 7); form(c, poly(0.14 * h, -0.42 * h, 0.95 * h, 0.07 * h), HOLZ[0], sh(0, -0.44 * h, 0, -0.38 * h, HOLZ[1], 0.8)); for (const x of [0.26, 0.92]) form(c, limb([[(x - 0.1) * h, 0], [x * h, -0.36 * h], [(x + 0.1) * h, 0]], [0.018 * h, 0.018 * h], 8), '#5a3a3a'); personS(c, 0, 0, h, { ...o, t, bow: 0.42, arms: 'none', nod: -0.4 }); const [hx, hy] = [0.46 * h + d, -0.56 * h + d * 0.5]; form(c, [[hx, hy], [hx + 0.4 * h, hy + 0.2 * h], [hx + 0.36 * h, hy + 0.27 * h], [hx - 0.02 * h, hy + 0.12 * h]], '#c8d0e4', sh(hx, hy, hx + 0.1 * h, hy + 0.2 * h, '#ffffff', 0.7)); form(c, limb([[0.32 * h, -0.62 * h], [0.34 * h, -0.5 * h], [hx, hy + 0.05 * h]], [0.045 * h, 0.04 * h, 0.03 * h], 16), o.look.coat[0], sh(0, -0.7 * h, 0, -0.52 * h, o.look.coat[1], 0.6)); for (let i = 0; i < 6; i += 1) { const r = streu(930, i); const f = (t * 1.6 + r()) % 1; form(c, circlePts(0.62 * h + (r() - 0.5) * 0.2 * h, -0.34 * h + 0.34 * h * f * f, 0.008 * h, 8), '#ffe0a0'); } },
  leiter: (c, h, t, o) => { const ph = (t * 90) / (0.6 * h); const x = o.walk; for (const [dx, w] of [[0, o.look], [1.35, o.look2]]) personS(c, x + dx * h, 0, h, { ...o, look: w, hair: dx ? 'bun' : 'short', t, ph: ph + dx * 0.4, amp: 1, arms: 'none' }); for (const y of [-0.7, -0.62]) form(c, poly(x - 0.35 * h, (y + 0.008 * Math.sin(ph * 12.6)) * h, 2.05 * h, 0.028 * h), HOLZ[0], sh(0, (y - 0.01) * h, 0, (y + 0.02) * h, HOLZ[1], 0.8)); for (let i = 0; i < 9; i += 1) form(c, poly(x + (-0.25 + i * 0.23) * h, -0.7 * h, 0.022 * h, 0.1 * h), HOLZ[0]); for (const dx of [0, 1.35]) form(c, limb([[x + dx * h, -0.76 * h], [x + (dx + 0.14) * h, -0.72 * h], [x + (dx + 0.1) * h, -0.63 * h]], [0.045 * h, 0.038 * h, 0.03 * h], 16), mixHex((dx ? o.look2 : o.look).coat[0], '#ffd0a0', 0.12)); },
  giesst: (c, h, t, o) => { personS(c, 0, 0, h, { ...o, t, arms: 'pull', nod: -0.4 }); const [x, y] = [0.26 * h, -0.655 * h]; form(c, [[x - 0.08 * h, y], [x + 0.08 * h, y], [x + 0.09 * h, y + 0.13 * h], [x - 0.09 * h, y + 0.13 * h]], '#6a8ab0', sh(x - 0.1 * h, 0, x, 0, '#e0f0ff', 0.6)); form(c, limb([[x + 0.06 * h, y + 0.1 * h], [x + 0.22 * h, y - 0.01 * h]], [0.014 * h, 0.02 * h], 8), '#6a8ab0'); for (let i = 0; i < 7; i += 1) { const f = (t * 1.5 + i / 7) % 1; form(c, circlePts(x + (0.22 + 0.13 * f) * h, y + 0.5 * h * f * f, 0.009 * h, 8), '#cfeefc'); } const g = 0.1 * h * o.k; form(c, poly(0.52 * h, -0.13 * h, 0.2 * h, 0.13 * h), '#a8603c', sh(0.5 * h, 0, 0.62 * h, 0, '#ffd0a0', 0.6)); for (const a of [-0.5, 0, 0.5]) form(c, (q) => blob(q, [[0.62 * h, -0.13 * h, 1], [(0.62 + a * 0.12 - 0.03) * h, -0.2 * h - g], [(0.62 + a * 0.24) * h, -0.27 * h - g, 1], [(0.62 + a * 0.12 + 0.03) * h, -0.18 * h - g]]), '#4f8a52', sh(0.5 * h, -0.4 * h, 0.64 * h, -0.2 * h, '#d8f0a0', 0.6)); },
  fegt: (c, h, t, o) => { const d = 0.1 * h * Math.sin(t * 2.7); personS(c, 0, 0, h, { ...o, t, bow: 0.12, arms: 'pull' }); form(c, limb([[0.12 * h, -0.66 * h], [0.4 * h + d, -0.06 * h]], [0.012 * h, 0.012 * h], 8), '#c8a070'); form(c, [[0.36 * h + d, -0.09 * h], [0.46 * h + d, -0.07 * h], [0.52 * h + d, 0], [0.32 * h + d, 0]], '#e0b060'); for (let i = 0; i < 4; i += 1) form(c, (q) => q.ellipse(0.66 * h + i * 0.06 * h + d * 0.4, -0.015 * h, 0.028 * h, 0.014 * h, i, 0, 7), i % 2 ? '#c98a4a' : '#8a5a4a'); },
  haelt: (c, h, t, o) => { personF(c, 0, 0, h, { ...o, t, arms: 'reach', raise: 0.9 }); }, 
};
const TUER = (i, x, y, h, what, coat, skin, hair, flip = 0, more = {}) => ({ i, x, y, h, what, look: dress(COAT[coat], skin), hair, flip, ...more });
const TAETIG = [
  TUER(0, 330, 668, 132, 'fegt', 'pflaume', 'light', 'bun'), TUER(1, 820, 672, 138, 'giesst', 'schiefer', 'deep', 'short'), TUER(2, 1330, 670, 134, 'streicht', 'captain', 'tan', 'short'),
  TUER(3, 1770, 690, 150, 'giesst', 'flieder', 'light', 'bob', 1), TUER(4, 700, 772, 214, 'leiter', 'flasche', 'light', 'short', 0, { look2: dress(COAT.schlaf, 'deep') }),
  TUER(5, 1580, 838, 262, 'saegt', 'schiefer', 'light', 'bun', 1), TUER(6, 330, 880, 316, 'streicht', 'flasche', 'deep', 'curl'), TUER(7, 800, 1010, 380, 'giesst', 'pflaume', 'light', 'bun'),
];
/** The small light over somebody who is busy */
const lichtlein = (c, x, y, r, t, i, a = 1) => { const live = a * (0.85 + 0.15 * Math.sin(t * 3.1 + i * 1.7)); halo(c, x, y, r * 14, '#ffd888', 0.95 * live); halo(c, x, y, r * 5, '#fff0c0', live); form(c, circlePts(x, y, r * 1.3, 24), mixHex('#ffd888', '#fffbe6', 0.7)); };
const lichtOrt = (o, t, s) => [o.x + (o.what === 'leiter' ? leiterWeg(t, s) + o.h * 0.68 : 0), o.y - o.h * 1.2 - 5 * Math.sin(t * 1.6 + o.i)];
const leiterWeg = (t, s) => (t - s.a) * 90 - 160;
const strassenKam = (t, s) => ({ x: mix(20, 70, share(s, t)), y: mix(64, 76, share(s, t)), z: mix(1.2, 1.28, share(s, t)) });
function beschaeftigt(ctx, t, s, { lights = 1 } = {}) {
  const cam = strassenKam(t, s);
  layer(ctx, cam, 0.8, (c) => c.drawImage(strasse(), -100, -100));
  layer(ctx, cam, 1, (c) => {
    for (const o of TAETIG) {
      const on = s2(lin(s.a + 0.1 + o.i * 0.24, s.a + 0.6 + o.i * 0.24, t));
      const [lx, ly] = lichtOrt(o, t, s);
      form(c, (q) => q.ellipse(o.x + (o.what === 'leiter' ? leiterWeg(t, s) + o.h * 0.6 : (o.flip ? -1 : 1) * o.h * 0.25), o.y, o.h * (o.what === 'leiter' ? 1 : 0.55), o.h * 0.045, 0, 0, 7), rgba('#1c1040', 0.4));
      if (lights) halo(c, o.x + (o.what === 'leiter' ? leiterWeg(t, s) + o.h * 0.6 : 0), o.y + 4, o.h * 1.5, '#ffc878', 0.85 * on, { flat: 0.24 });
      scaled(c, o.x, o.y, 1, (q) => { if (o.flip) q.scale(-1, 1); tut[o.what](q, o.h, t + o.i, { look: o.look, look2: o.look2, hair: o.hair, k: lin(s.a, s.b, t), walk: o.what === 'leiter' ? leiterWeg(t, s) : 0, l: 0.9, r: 0.8 }); });
      if (lights) lichtlein(c, lx, ly, o.h * 0.045, t, o.i, on);
    }
    // she too: she screws a bulb into the lamp, standing on your shoulders
    const [x, y, h] = [1130, 880, 330];
    form(c, limb([[1290, 896], [1290, 330], [1262, 290]], [12, 9, 7], 20), '#2a1a48', sh(1270, 0, 1296, 0, '#ffb890', 0.7)); form(c, [[1222, 292], [1302, 292], [1286, 250], [1238, 250]], '#2a1a48');
    const on = s2(lin(s.w('something people') - 0.1, s.w('something people') + 0.2, t));
    form(c, (q) => q.ellipse(x + 40, y + 4, 130, 14, 0, 0, 7), rgba('#1c1040', 0.4));
    personF(c, x + 40, y, h * 1.06, { ...WHO.old, t, arms: 'down', nod: 0.7, turn: 0.3, l: 1, r: 0.6 });
    kindF(c, x + 44, y - h * 0.8, h * 0.86, { t, arms: 'none', nod: 0.6, turn: 0.4, l: 1, r: 0.7 });
    armF(c, x + 44, y - h * 0.8, h * 0.86, 1, [[230, -760], [282, -960]], {}); armF(c, x + 44, y - h * 0.8, h * 0.86, -1, [[-280, -600], [-330, -470]], {});
    if (lights) { halo(c, 1262, 316, 300, '#ffd888', 0.42 * on); halo(c, 1262, 890, 330, '#ffc878', 0.5 * on, { flat: 0.2 }); }
    form(c, circlePts(1262, 312, 20, 24), mixHex('#8a7a9a', '#fffbe6', step16(on)));
  });
}
/** We go back from the facade: it is one house in the street */
const fassadeWirdHaus = heraus((t, s) => { const cam = strassenKam(t, s); const z = 1 + (cam.z - 1) * (0.35 + 0.65 * 0.8); const [x, y, w, h] = FASSADENPLATZ; return poly(x, y, w, h).map(([a, b]) => [W / 2 + z * (a - W / 2 - cam.x * 0.8), H / 2 + z * (b - H / 2 - cam.y * 0.8)]); }, { lead: 0.4, dur: 1.25, ease: s2 });

// ═══ 3.40 · more ideas than anyone could use ═══
const RING = [1000, 212, 250];
/** A slip of paper with an idea on it, x, y = middle, w = width */
function idee(c, x, y, w, { n = '', rot = 0, tilt = 1, dark = 0, edge = 1 } = {}) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.transform(1, 0, 0.12 * (1 - tilt), tilt, 0, 0);
  const h = w * 0.52;
  const col = mixHex(P.paper, '#6a6a9a', dark);
  form(c, poly(-w / 2, -h / 2, w, h), col, sh(-w / 2, -h / 2, w * 0.3, h * 0.4, mixHex('#ffffff', '#8a8ab8', dark), 0.8), sh(w / 2, h / 2, 0, 0, mixHex('#c8a090', '#3a2f62', dark), 0.55));
  if (edge) form(c, poly(-w / 2, -h / 2, w * 0.03, h), P.c2);
  if (n) { type(c, 'IDEA', -w * 0.4, -h * 0.2, { size: Math.max(26, w * 0.07), font: 'sans', weight: 700, sp: w * 0.008, color: '#8a5a3a' }); type(c, n, -w * 0.41, h * 0.24, { size: w * 0.29, color: '#33224c' }); } else for (let i = 0; i < 3; i += 1) form(c, poly(-w * 0.38, -h * 0.22 + i * h * 0.22, w * (0.7 - 0.17 * i), h * 0.06), rgba('#7a6a96', 0.5));
  c.restore();
}
const dachreihe = () => art('s3 roofs', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => clamp(0.06 + 0.72 * (y / 900) ** 1.3 + 0.1 * (fbm(x / 340, y / 90) - 0.5)), [[0, '#12144a'], [0.3, '#33307a'], [0.6, '#8a4f8c'], [0.85, '#e8897a'], [1, '#ffc48a']], { grain: 0.24, step: 4, seed: 401 }), -100, -100);
  for (const [hx, w, y, col] of [[-120, 420, 430, '#7a4a7a'], [310, 380, 520, '#a85f6a'], [700, 440, 470, '#4f6a8a'], [1150, 380, 540, '#d88a68'], [1540, 480, 440, '#6a5a92']]) {
    form(c, poly(hx, y, w - 8, 900), col, sh(0, y, 0, y + 420, '#ffd0a0', 0.3), sh(hx + w, 0, hx + w * 0.4, 0, '#33204f', 0.5));
    form(c, [[hx - 22, y + 6], [hx + w / 2, y - 170], [hx + w + 14, y + 6]], mixHex(col, '#1c1440', 0.5), sh(hx + w / 2, y - 190, hx + w / 2, y - 20, '#8fdcf0', 0.45)); for (let i = 1; i < 5; i += 1) form(c, limb([[hx + (w / 2) * (1 - i / 5), y - 170 + i * 34], [hx + (w / 2) * (1 + i / 5), y - 170 + i * 34]], [2.4, 2.4], 6), rgba('#12103a', 0.5));
    for (let k = 0; k < 3; k += 1) { const [wx, wy] = [hx + 40 + (k * (w - 60)) / 3, y + 60]; form(c, poly(wx - 9, wy - 9, 96, 138), mixHex(col, '#ffe8c0', 0.5)); form(c, poly(wx, wy, 78, 120), k === 1 ? '#ffd98a' : '#4a2c5c', sh(wx, wy + 130, wx + 40, wy, '#f09a5a', 0.45)); form(c, poly(wx - 18, wy + 124, 114, 15), '#f4d8b0'); }
  }
});
const HAUFEN = Array.from({ length: 330 }, (_, i) => { const r = streu(940, i); const k = i / 330; return { x: -80 + r() * 2080, y: 660 + 440 * k + 40 * (r() - 0.5) + 60 * Math.sin(i * 12.9), w: 120 + 90 * k + 50 * r(), rot: (r() - 0.5) * 1.5, tilt: 0.45 + 0.4 * r(), dark: 0.55 - 0.5 * k + 0.14 * r() }; });
const haufenBild = () => art('s3 heap', W + 200, 700, (c) => { c.translate(100, -500); form(c, (q) => blob(q, [[-120, 1300, 1], [-120, 720], [300, 670], [700, 716], [1100, 650], [1500, 706], [2040, 660], [2040, 1300, 1]]), '#8a86b4', sh(0, 640, 0, 900, '#e8e0ea', 0.7)); for (const o of HAUFEN) idee(c, o.x, o.y, o.w, o); });
function ideenregen(ctx, t, s, { ring: on = 1 } = {}) {
  const cam = { x: mix(-14, 18, share(s, t)), y: 0, z: mix(1.02, 1.06, share(s, t)) };
  const rise = s2(lin(s.a - 0.9, s.b, t));
  layer(ctx, cam, 0.7, (c) => {
    c.drawImage(dachreihe(), -100, -100);
    if (on) { lichtkreis(c, RING[0], RING[1], RING[2], { flat: 0.34 }); halo(c, RING[0], RING[1] + 60, 760, P.c2, 0.35); }
  });
  const fallend = (c, from, to, wide) => { for (let i = from; i < to; i += 1) { const r = streu(960, i); const T0 = 2.1 + 1.2 * r(); const f = ((t / T0 + r()) % 1); const a = r() * 6.283; const start = [RING[0] + Math.cos(a) * RING[2] * 0.85, RING[1] + Math.sin(a) * RING[2] * 0.28]; const goal = [start[0] + (start[0] - RING[0]) * (1.2 + 2.4 * r()), 960]; const x = mix(start[0], goal[0], f) + 40 * Math.sin(t * 2.4 + i * 2); idee(c, x, mix(start[1], goal[1], f ** 1.25), wide * mix(0.35, 1, f), { rot: 0.6 * Math.sin(t * 1.9 + i * 1.3), tilt: 0.3 + 0.7 * Math.abs(Math.cos(t * 2.2 + i)), edge: 1 }); } };
  layer(ctx, cam, 0.85, (c) => fallend(c, 0, 34, 110));
  layer(ctx, cam, 1, (c) => {
    c.drawImage(haufenBild(), -100, mix(620, 486, rise));
    const y0 = mix(134, 0, rise);
    // people who still find their way out
    const wave = Math.sin(t * 5);
    fenster(c, (q) => { q.rect(-100, -200, W + 200, 942 + y0); }, (q) => {
      personF(q, 420, 1010 + y0, 430, { look: dress(COAT.pflaume, 'light'), hair: 'bun', t, arms: 'reach', raise: 0.9 + 0.1 * wave, nod: 0.6, l: 0.8, r: 0.6 });
      personF(q, 1490, 1040 + y0, 450, { look: dress(COAT.schiefer, 'deep'), hair: 'short', t, arms: 'reach', raise: 0.9 - 0.1 * wave, nod: 0.5, l: 0.8, r: 0.6 });
      kindF(q, 1000, 990 + y0, 400, { t, arms: 'up', nod: 0.9, l: 0.8, r: 0.6 });
    });
    for (const [i, [x, y]] of [[330, 748], [450, 760], [520, 742], [960, 750], [1050, 744], [1410, 766], [1530, 752], [1600, 770]].entries()) idee(c, x, y + y0, 150, { rot: (i % 3 - 1) * 0.3, tilt: 0.55, dark: 0.05 });
  });
  // two that come right at us, still numbered
  layer(ctx, cam, 1.2, (c) => {
    const a = lin(s.a - 0.5, s.b + 0.5, t);
    idee(c, mix(440, 350, a) + 14 * Math.sin(t * 1.7), mix(210, 520, a), 540, { n: '4,012', rot: -0.13 + 0.05 * Math.sin(t * 1.5) });
    const b = lin(s.w('more') + 0.2, s.b + 0.9, t);
    if (b > 0) idee(c, mix(1130, 1530, b) + 14 * Math.sin(t * 1.6 + 2), mix(200, 580, s2(b)), 540 * mix(0.22, 1, xo(b * 1.7)), { n: '4,013', rot: 0.1 + 0.06 * Math.sin(t * 1.4 + 1) + 0.4 * (1 - xo(b * 1.7)) });
  });
}
/** We rise over the roofs. The small lights go up with us into the ring, and paper comes back */
const lichterWerdenZettel = (next) => ({ k: 'fn', lead: 0.45, dur: 1.35, fn(ctx, u, before, after, t, s) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const k = q4(u);
  const cam = strassenKam(t, s);
  const edge = -100 + 1220 * k;
  ctx.save(); ctx.translate(0, -1080 * (1 - k)); ideenregen(ctx, t, next.s); ctx.restore();
  // the old street sinks, its roofs are the seam
  const roofs = [[-100, H + 200], [-100, edge]]; for (let i = 0; i < 9; i += 1) roofs.push([i * 240 + 10, edge + 40], [i * 240 + 120, edge - 60 * Math.sin(Math.PI * Math.min(1, u * 1.4))], [i * 240 + 230, edge + 40]); roofs.push([W + 100, edge], [W + 100, H + 200]);
  fenster(ctx, roofs, (c) => { c.save(); c.translate(0, 1080 * k); beschaeftigt(c, t, s, { lights: 0 }); c.restore(); });
  const goalC = nach({ s: 1.012, x: W / 2 - 1.012 * (W / 2 - 10), y: H / 2 - 1.012 * (H / 2) }, RING);
  [...TAETIG.map((o) => [...lichtOrt(o, t, s), o.h * 0.045, o.i]), [1262, 312, 20, 7]].forEach(([x, y, r, i]) => {
    const go = s2(lin(0.02 + i * 0.03, 0.72 + i * 0.03, u));
    const from = [W / 2 + cam.z * (x - W / 2 - cam.x), H / 2 + cam.z * (y - H / 2 - cam.y)];
    const a = (i / 8) * 6.283;
    const to = [goalC[0] + Math.cos(a) * RING[2], goalC[1] + Math.sin(a) * RING[2] * 0.34];
    const at0 = [mix(from[0], to[0], go), mix(from[1], to[1], go) + 200 * Math.sin(Math.PI * go)];
    halo(ctx, ...at0, 110, mixHex('#ffd888', P.c2, step16(go)), 0.8 * (1 - lin(0.85, 1, u)));
    form(ctx, circlePts(...at0, r, 20), rgba('#fffbe6', 1 - lin(0.85, 1, u)));
  });
} });

// ═══ 3.41 · one, and it can always be given back ═══
const RUECKGABE = { x: 1310, y: 392, w: 480, h: 74 };
const platz = () => art('s3 square', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => clamp(0.12 + 0.86 * Math.exp(-((Math.hypot((x - 700) / 900, (y - 700) / 520)) ** 1.6)) + 0.08 * (fbm(x / 44, y / 26) - 0.5)), [[0, '#241848'], [0.3, '#5f3a70'], [0.6, '#c4757a'], [0.84, '#f8b884'], [1, '#ffe4b0']], { grain: 0.26, step: 4, seed: 411 }), -100, -100);
  for (let k = 0; k < 9; k += 1) { c.save(); c.strokeStyle = rgba('#4a2a5c', 0.26); c.lineWidth = 4; c.beginPath(); c.ellipse(660, 660, 90 + k * 118, (90 + k * 118) * 0.5, 0, 0, 7); c.stroke(); c.restore(); }
  for (let k = 0; k < 24; k += 1) { const a = (k / 24) * 6.283; form(c, limb([[660 + Math.cos(a) * 90, 660 + Math.sin(a) * 45], [660 + Math.cos(a) * 1200, 660 + Math.sin(a) * 600]], [1.6, 2.6], 6), rgba('#4a2a5c', 0.2)); }
  // the wall of a house on the right with the slot
  form(c, [[1180, -100], [2020, -100], [2020, 1180], [1180, 800]], '#d8886a', sh(1160, 0, 1700, 0, '#ffdca8', 0.75), sh(1700, 1180, 1700, 640, '#5a2f62', 0.75));
  form(c, [[1140, -100], [1180, -100], [1180, 800], [1140, 782]], '#7a4464');
  const random = prng(77);
  for (let r = 0; r < 17; r += 1) for (let k = 0; k < 6; k += 1) if (random() > 0.6) form(c, rrPts(1190 + k * 150 + (r % 2) * 70, -90 + r * 64, 138, 54, 8, 24), rgba(random() > 0.5 ? '#ffe0b0' : '#a85a60', 0.22));
  const { x, y, w, h } = RUECKGABE;
  form(c, rrPts(x - 62, y - 170, w + 124, h + 268, 26, 90), rgba('#4a2050', 0.4)); form(c, rrPts(x - 74, y - 184, w + 124, h + 268, 26, 90), '#c08a34', sh(x - 90, y - 190, x + w * 0.7, y + 160, '#fff0b8', 0.9), sh(x + w + 60, y + 200, x + w * 0.5, y, '#5a3020', 0.7));
  form(c, rrPts(x - 54, y - 164, w + 84, h + 228, 18, 90), null, (q) => { q.strokeStyle = rgba('#5a3020', 0.6); q.lineWidth = 5; q.beginPath(); trace(q, rrPts(x - 54, y - 164, w + 84, h + 228, 18, 90)); q.stroke(); });
  type(c, 'RETURNS', x + w / 2 - 12, y - 44, { size: 118, align: 'center', color: '#4a2418' }); type(c, 'RETURNS', x + w / 2 - 12, y - 41, { size: 118, align: 'center', color: '#fff0b8', a: 0.3 });
  form(c, rrPts(x - 26, y, w + 28, h, 10, 80), '#1c0f24', sh(0, y - 6, 0, y + 20, '#5a3020', 0.8));
});
const KREIS = Array.from({ length: 17 }, (_, i) => { const a = -Math.PI / 2 + ((i + 0.5) / 17) * 2 * Math.PI; const looks = [['pflaume', 'light', 'bun'], ['schiefer', 'deep', 'short'], ['flasche', 'light', 'bob'], ['captain', 'tan', 'short'], ['flieder', 'light', 'bob'], ['schlaf', 'deep', 'curl']]; return { a, x: 640 + Math.cos(a) * 470, y: 640 + Math.sin(a) * 214, who: looks[(i * 5) % 6], i }; }).filter(({ a }) => !(a > 0.2 && a < 2.7)).sort((p, q) => p.y - q.y);
const ZETTELHAND = (t, s) => { const up = bk(lin(s.w('picks one') - 0.25, s.w('picks one') + 0.25, t), 1.3); return [1010 + 8 * Math.sin(t * 1.1), mix(1560, 800, up)]; };
function einZettel(ctx, t, s) {
  const cam = { x: mix(-12, 14, share(s, t)), y: 0, z: mix(1.02, 1.06, share(s, t)) };
  const [hx, hy] = ZETTELHAND(t, s);
  const go = s2(lin(s.w('give') - 0.35, s.w('give') + 0.35, t));
  const slip = s2(lin(s.w('give') + 0.3, s.w('give') + 0.85, t));
  layer(ctx, cam, 0.8, (c) => {
    c.drawImage(platz(), -100, -100);
    // the paper in the slot, behind its lower lip
    for (const o of KREIS) {
      const h = 236 + (o.y - 430) * 0.32;
      const look = dress(COAT[o.who[0]], o.who[1]);
      const cheer = Math.max(0, ring(t - s.w('picks one') - 0.1 - o.i * 0.03, 2, 3));
      form(c, (q) => blob(q, [[o.x - 30, o.y], [o.x + 30, o.y + 4], [o.x + (o.x - 640) * 0.5 + 40, o.y + 40 + (o.y - 640) * 0.16], [o.x + (o.x - 640) * 0.5 - 40, o.y + 44 + (o.y - 640) * 0.16]]), rgba('#2a1448', 0.4));
      const away = o.y > 640 ? 1 : 0;
      personF(c, o.x, o.y - 26 * cheer, h, { look, hair: o.who[2], t, back: away, turn: clamp((640 - o.x) / 500, -0.8, 0.8) * (away ? -1 : 1), nod: 0.55, arms: o.i % 4 === 1 ? 'pocket' : 'down', l: 0.8, r: 0.6 });
    }
  });
  // one hand, one paper
  layer(ctx, cam, 1.1, (c) => {
    const at0 = [hx - 396, hy - 232];
    const paper = (x, y, w, rot, tilt = 1) => { idee(c, x, y, w, { n: '4,013', rot, tilt }); };
    const [rx, ry] = [RUECKGABE.x + RUECKGABE.w / 2 - 12, RUECKGABE.y + 34];
    if (go > 0) { // it flies to the slot and slides in
      const [px, py] = [mix(at0[0], rx, go), mix(at0[1], ry + 112, go) - 60 * Math.sin(Math.PI * go) - 236 * slip];
      const w = mix(560, 420, go);
      fenster(c, (q) => { if (go >= 1) q.rect(-200, ry - 2, W + 400, H); else q.rect(-200, -200, W + 400, H + 400); }, () => paper(px, py, w, mix(-0.05, 0, go) + 0.5 * Math.sin(Math.PI * go) * 0.4, mix(1, 0.92, go)));
    }
    const griff = (open) => art(`s3 hand ${open}`, 900, 1300, (q) => { hand(q, 420, 520, 520, { look: dress(COAT.pflaume, 'light'), pose: mixPose(POSE.pinch, POSE.relaxed, open / 8), yaw: 90, roll: 0, elbow: [540, 1500], t: 0, l: 0.4, r: 0.9 }); });
    const [ax, ay] = [hx - 420, hy - 520 + 760 * s2(lin(s.w('give') + 0.1, s.w('give') + 0.8, t))];
    if (go <= 0) { // the slip lies between thumb and finger
      c.drawImage(griff(0), ax, ay);
      paper(at0[0], at0[1], 560, -0.05 + 0.02 * Math.sin(t * 2.2));
      fenster(c, [[-200, -50], [-186, -146], [-130, -146], [-6, -30], [30, 60], [-60, 60]].map(([a, b]) => [hx + a, hy + b]), (q) => q.drawImage(griff(0), ax, ay));
    } else c.drawImage(griff(Math.round(8 * s2(lin(0, 0.3, go)))), ax, ay);
  });
}
/** The heap falls together, one slip stays in the air */
const einerBleibt = (next) => ({ k: 'fn', lead: 0.4, dur: 1.2, fn(ctx, u, before, after, t) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  before(ctx);
  // the papers of the heap sweep across the picture, behind them lies the square
  const front = mix(-420, W + 460, s2(u));
  fenster(ctx, [[-100, -100], [front + 220, -100], [front - 180, H + 100], [-100, H + 100]], (c) => after(c));
  for (let i = 0; i < 74; i += 1) {
    const r = streu(980, i);
    const y = r() * H * 1.1 - 40;
    const x = front + 220 - 400 * (y / H) + (r() - 0.62) * 420;
    idee(ctx, x + 60 * Math.sin(u * 9 + i), y - 200 * Math.sin(Math.PI * u) * r(), 190 + 170 * r(), { rot: (r() - 0.5) * 2 + u * 5 * (r() - 0.5), tilt: 0.45 + 0.55 * Math.abs(Math.cos(u * 7 + i)), dark: 0.25 * r() });
  }
} });

// ═══ 3.42 to 3.44 · park benches with good advice ═══
const RAT = ['SIT UP STRAIGHT', 'CALL YOUR BROTHER', 'HAVE YOU TRIED WALKING?'];
const TEMPO = 330; // px per second
const abendpark = () => art('s3 park', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, 760, (x, y) => clamp(0.24 + 0.78 * (y / 600) * (0.6 + 0.5 * Math.exp(-(((x - 1300) / 620) ** 2))) + 0.08 * (fbm(x / 330, y / 80) - 0.5)), [[0, '#2f6a8c'], [0.3, '#6aaeb0'], [0.58, '#f0c89a'], [0.8, '#ffc07c'], [1, '#fff0c0']], { grain: 0.22, step: 4, seed: 421 }), -100, -100);
  halo(c, 1370, 470, 520, '#fff0b8', 0.8); form(c, circlePts(1370, 486, 66, 60), '#fffbe2');
  const random = prng(422);
  for (const [y0, n, size, col, lit, dark] of [[560, 16, 88, '#7aa08a', '#ffe0a0', '#4a7a8a'], [640, 11, 150, '#4f8a6a', '#ffe49a', '#2a5a6a']]) for (let i = 0; i < n; i += 1) {
    const [x, r0] = [-100 + (i / (n - 1)) * 2120 + 50 * random(), size * (0.8 + 0.5 * random())];
    form(c, limb([[x, y0 + 40], [x + 6, y0 - r0]], [r0 * 0.09, r0 * 0.06], 8), dark);
    form(c, (q) => blob(q, Array.from({ length: 9 }, (_, k) => { const a = (k / 9) * 6.283; const q0 = r0 * (0.84 + 0.3 * random()); return [x + Math.cos(a) * q0, y0 - r0 * 1.4 + Math.sin(a) * q0]; })), col, sh(x + r0, y0 - r0 * 2.2, x - r0 * 0.3, y0 - r0, lit, 0.75), sh(x - r0, y0, x, y0 - r0 * 1.4, dark, 0.7));
  }
  c.drawImage(plate(W + 200, 620, (x, y) => clamp(0.2 + 0.66 * Math.exp(-((Math.hypot((x - 1300) / 1100, (y - 60) / 320)) ** 1.5)) + 0.12 * (fbm(x / 26, y / 12) - 0.5)), [[0, '#123c44'], [0.35, '#2f7a5c'], [0.7, '#8ab86a'], [1, '#ffe49a']], { grain: 0.26, step: 3, seed: 423 }), -100, 628);
  form(c, [[-100, 800], [2020, 760], [2020, 900], [-100, 960]], '#e8b88a', sh(0, 760, 0, 830, '#fff0c8', 0.7), sh(-100, 0, 700, 0, '#8a5a78', 0.5));
});
const traeger = (c, x, y, h, t, i, extra = {}) => { const looks = [['pflaume', 'light', 'bun'], ['schiefer', 'deep', 'short'], ['flasche', 'tan', 'bob'], ['captain', 'light', 'short'], ['schlaf', 'deep', 'curl'], ['flieder', 'light', 'bun']]; const [a, b, hair] = looks[i % 6]; const look = dress(COAT[a], b); const ph = (-TEMPO * (extra.k || 1) * t) / (0.6 * h) * -1 + i * 0.37;
  personS(c, x, y, h, { look, hair, t, flip: true, ph, amp: 1, arms: 'none', l: 0.6, r: 1, nod: 0.1 });
  return look; };
const armHoch = (c, x, y, h, look) => { form(c, limb([[x - 0.01 * h, y - 0.76 * h], [x - 0.13 * h, y - 0.8 * h], [x - 0.09 * h, y - 0.985 * h]], [0.048 * h, 0.04 * h, 0.03 * h], 16), look.coat[0], sh(x - 0.2 * h, y - 0.9 * h, x - 0.06 * h, y - 0.8 * h, look.coat[1], 0.45)); haendchen(c, x - 0.085 * h, y - 1.0 * h, -1.5, look.skin, false, 0.55 * (h / 480)); };
/** A bench on the shoulders of two people. x = its middle, y = the feet of the people */
function getragen(c, x, y, h, w, t, i, text, glow, k = 1, bench = 1) {
  const step = 7 * Math.abs(Math.sin((t * TEMPO * k / (0.6 * h)) * 2 * Math.PI)) * (h / 480);
  form(c, (q) => q.ellipse(x, y + 4, w * 0.52, h * 0.045, 0, 0, 7), rgba('#1a2a40', 0.36));
  const l1 = traeger(c, x - w * 0.36, y, h, t, i, { k });
  const l2 = traeger(c, x + w * 0.36, y, h, t, i + 1, { k });
  const text0 = text ? Math.min(82, 76000 / Math.max(1, widthOf(c, text, { size: 100 }))) : 0;
  if (bench) bank(c, x, y - h * 0.8 - step, w, { text, glow, size: text0, rot: 0.012 * Math.sin(t * 5 + i), tone: ['#8a5a34', '#9a5f4a', '#7a5a3c'][i % 3] });
  armHoch(c, x - w * 0.36, y - step * 0.4, h, l1);
  armHoch(c, x + w * 0.36, y - step * 0.4, h, l2);
}
const spricht = (t, i) => clamp(0.35 + 0.65 * Math.max(0, Math.sin(t * 8.3 + i * 2.2)) * (0.6 + 0.4 * Math.sin(t * 3.1 + i)));
const bankweg = (t, s, i) => [900, 1880, 3150][i] - TEMPO * (t - s.a - 0.25);
function bankzug(ctx, t, s, { last = 1 } = {}) {
  const cam = { x: 0, y: 0, z: mix(1.02, 1.05, share(s, t)) };
  layer(ctx, cam, 0.4, (c) => c.drawImage(abendpark(), -100 - 60 * share(s, t), -100));
  layer(ctx, cam, 0.7, (c) => { for (let i = 0; i < 3; i += 1) getragen(c, 1650 + i * 520 - 150 * (t - s.a), 742, 210, 330, t, i + 3, '', 0, 0.375); });
  layer(ctx, cam, 1, (c) => RAT.forEach((text, i) => getragen(c, bankweg(t, s, i), 960, 470, 880, t, i * 2, text, spricht(t, i), 1, i < 2 || last)));
}
const PARKBANK = { x: 760, y: 872, w: 820 };
/** A person who stands about. what: 'ruecken' | 'seite' */
function steht(c, x, y, h, i, t, { back = 0, turn = 0, arms = 'pocket', nod = 0 } = {}) {
  const looks = [['pflaume', 'light', 'bun'], ['schiefer', 'deep', 'short'], ['flasche', 'tan', 'bob'], ['captain', 'light', 'short'], ['schlaf', 'deep', 'curl'], ['flieder', 'light', 'bun'], ['schiefer', 'light', 'bob']];
  const [a, b, hair] = looks[i % 7];
  form(c, (q) => blob(q, [[x - h * 0.1, y - 2], [x + h * 0.1, y + 3], [x - h * 0.34, y + h * 0.13], [x - h * 0.52, y + h * 0.11]]), rgba('#12303c', 0.4));
  const [tr, hr] = [Math.round(turn * 5) / 5, Math.round(h)];
  const stands = art(`s3 stands ${i % 7} ${hr} ${back} ${tr} ${arms}`, Math.ceil(hr * 0.8), Math.ceil(hr * 1.14), (q) => personF(q, hr * 0.4, hr * 1.1, hr, { look: dress(COAT[a], b), hair, t: i, back, turn: tr, arms, nod: -0.25, l: 0.35, r: 1 }));
  c.save(); c.translate(x, y); c.rotate(0.009 * Math.sin(t * 1.5 + i * 2.1)); c.drawImage(stands, -hr * 0.4, -hr * 1.1 + 0.2 * nod); c.restore();
}
const ausKam = (t, s) => { const u = q4(lin(s.r('3.44') - 0.35, s.r('3.44') + 0.95, t)); const z = Math.exp(mix(Math.log(mix(1.36, 1.42, lin(s.a, s.r('3.44'), t))), Math.log(mix(0.7, 0.72, lin(s.r('3.44'), s.b, t))), u)); const f = [mix(800, 1130, u), mix(640, 700, u)]; return { s: z, x: W / 2 - z * f[0], y: mix(H / 2, 560, u) - z * f[1], u }; };
function niemandSitzt(ctx, t, s, { bench = 1 } = {}) {
  const cam = ausKam(t, s);
  const far = 0.45;
  const z0 = 1.05 + (cam.s - 1) * 0.12;
  scaled(ctx, W / 2 - z0 * (W / 2 + 40), mix(-70, -250, cam.u), z0, (c) => c.drawImage(abendpark(), -100, -100));
  scaled(ctx, cam.x, cam.y, cam.s, (c) => {
    // the lawn of this place, wider than the picture
    c.drawImage(memo('s3 lawn', () => plate(4200, 1300, (x, y) => clamp(0.16 + 0.72 * Math.exp(-((Math.hypot((x - 2300) / 1500, (y - 180) / 620)) ** 1.6)) + 0.12 * (fbm(x / 34, y / 14) - 0.5)) * lin(0, 40, y), [[0, '#123c44', 0], [0.02, '#123c44', 1], [0.35, '#2f7a5c'], [0.7, '#8ab86a'], [1, '#ffe49a']], { grain: 0.26, step: 4, seed: 431 })), -1100, 560);
    const kreis = (bx, by, w, i0, n, text, i) => {
      const [rx, ry] = [w * 0.86, w * 0.34];
      const spots = Array.from({ length: n }, (_, k) => { const a = Math.PI * (1.08 + (k / (n - 1)) * 0.84); return [bx + Math.cos(a) * rx, by - w * 0.05 + Math.sin(a) * ry, k]; });
      for (const [x, y, k] of spots) steht(c, x, y, w * 0.62, i0 + k * 3, t, { turn: clamp((bx - x) / (w * 0.6), -0.9, 0.9), nod: -0.3 + 0.1 * Math.sin(t * 2 + k), arms: k % 2 ? 'pocket' : 'down' });
      if (i !== 0 || bench) { form(c, (q) => q.ellipse(bx - w * 0.1, by, w * 0.6, w * 0.07, 0, 0, 7), rgba('#12303c', 0.45)); bank(c, bx, by, w, { text, glow: spricht(t, i), size: Math.min(82, 76000 / widthOf(c, text, { size: 100 })), tone: ['#7a5a3c', '#8a5a34', '#9a5f4a'][i] }); }
      return () => { for (const [k, dx] of [[0, -1.02], [1, 1.04]]) steht(c, bx + dx * w * 0.8, by + w * (0.16 + 0.1 * (k === 2)), w * 0.7, i0 + 5 + k * 2, t, { back: 1, turn: dx > 0 ? -0.5 : 0.5, nod: -0.2 }); };
    };
    const come = 1 - s2(lin(0, 0.85, cam.u)); // the people come in from both sides
    const crowd = cam.u;
    if (cam.u > 0) kreis(1960 + 700 * come, 700, 560, 1, 5, RAT[1], 1)();
    if (cam.u > 0) kreis(150 - 900 * come, 706, 520, 4, 5, RAT[0], 2)();
    const front = crowd > 0 ? (() => { for (const [k, a] of [[0, 1.12], [1, 1.36], [2, 1.64], [3, 1.88]]) steht(c, PARKBANK.x + Math.cos(Math.PI * a) * 760 + (a < 1.5 ? -1300 : 1300) * come, PARKBANK.y - 90 + Math.sin(Math.PI * a) * 150, 500, k * 2 + 2, t, { turn: a < 1.5 ? 0.7 : -0.7, nod: -0.3 }); })() : null;
    if (bench) { form(c, (q) => q.ellipse(PARKBANK.x - 60, PARKBANK.y, 480, 44, 0, 0, 7), rgba('#12303c', 0.45)); bank(c, PARKBANK.x, PARKBANK.y, PARKBANK.w, { text: RAT[2], glow: spricht(t, 0), size: Math.min(82, 76000 / widthOf(c, RAT[2], { size: 100 })), tone: '#7a5a3c' }); }
    // a woman nods to the bench: it is right. She does not sit down
    const nod = -0.35 + 0.5 * Math.max(0, Math.sin((t - s.a - 0.25) * 6)) * (1 - lin(s.r('3.44') - 0.2, s.r('3.44') + 0.2, t));
    const wx = 1330;
    form(c, (q) => blob(q, [[wx - 50, 902], [wx + 44, 906], [wx - 170, 974], [wx - 290, 962]]), rgba('#12303c', 0.45));
    personS(c, wx, 906, 560, { look: dress(COAT.flieder, 'light', { hair: '#5a3524' }), hair: 'bun', t, flip: true, nod, bow: 0.1 + 0.08 * nod, arms: 'open', act: 0.25, l: 0.5, r: 1 });
    if (cam.u > 0) for (const [k, x] of [[0, -40], [1, 180], [2, 1500]]) steht(c, x + (k < 2 ? -900 : 700) * come, 1180 - (k === 1 ? 0 : 50), 620, k * 2 + 1, t, { back: 1, turn: x < 700 ? 0.4 : -0.4, nod: -0.2 });
    return front;
  });
}
/** The tree between the two places: 380 px of trunk */
const parkbaum = () => art('s3 park tree', 1300, 1300, (c) => {
  c.translate(650, 60);
  form(c, limb([[4, 1230], [-4, 560], [6, -140]], [198, 164, 186], 30), '#1c3a44', sh(230, 0, 40, 0, '#f2b87c', 0.8), sh(-210, 0, -60, 0, '#0c1c30', 0.75), (q) => {
    const random = prng(77);
    for (let i = 0; i < 26; i += 1) { const [x, y, l] = [-170 + 340 * random(), -60 + 1100 * random(), 90 + 190 * random()]; form(q, limb([[x, y], [x + 10 - 20 * random(), y + l * 0.5], [x + 6 * random(), y + l]], [1, 5 + 5 * random(), 1], 12), rgba(i % 3 ? '#0c1c30' : '#ffd9a0', i % 3 ? 0.5 : 0.35)); }
    form(q, (g) => g.ellipse(-40, 470, 46, 70, 0.1, 0, 7), '#0f2232', orbIn(-40, 470, 74, '#c98a5c', 0.5, 4));
  });
  // the lowest leaves hang into the picture, no wider than the trunk: the tree comes in from the side
  const random = prng(78);
  for (let i = 0; i < 46; i += 1) { const [x, y, r] = [-150 + 310 * random(), -30 + 170 * random() ** 1.6, 26 + 24 * random()]; form(c, (q) => blob(q, [[x - r, y], [x, y - r * 0.5], [x + r, y + r * 0.2], [x, y + r * 0.6]]), ['#2f6a5a', '#4f8a6a', '#1f4f50'][i % 3], sh(x + r, y - r, x - r * 0.2, y + r * 0.2, '#ffe0a0', 0.6)); }
});
/** The procession walks on, one bench is set down and stays. The edge between the two places lies under the trunk of a tree */
const bankBleibt = (next) => ({ k: 'fn', lead: 0.35, dur: 1.15, fn(ctx, u, before, after, t, s) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const k = s2(u);
  const zA = mix(1.02, 1.05, share(s, t));
  const far = W + 430; // from the one place to the other
  const zug = -far * k;
  ctx.save(); ctx.translate(zug + far, 0); niemandSitzt(ctx, t, next.s, { bench: 0 }); ctx.restore();
  fenster(ctx, poly(-100, -100, zug + W + 160, H + 200), (c) => { c.save(); c.translate(zug, 0); bankzug(c, t, s, { last: 0 }); c.restore(); });
  if (zug + W + 420 > 0) ctx.drawImage(parkbaum(), zug + W + 212 - 650, -60);
  const cam = ausKam(t, next.s);
  const from = [W / 2 + zA * (bankweg(t, s, 2) - W / 2), H / 2 + zA * (960 - 470 * 0.8 - H / 2), 880 * zA];
  const to = [cam.x + cam.s * PARKBANK.x, cam.y + cam.s * PARKBANK.y, PARKBANK.w * cam.s];
  const land = u < 0.7 ? s2(u / 0.7) : 1;
  const [bx, near] = [mix(from[0], to[0], k), s2(lin(0.3, 0.7, u))]; // its shadow grows under it as it comes down
  form(ctx, (q) => q.ellipse(bx - 60 * cam.s, to[1], mix(300, 480, near) * cam.s, mix(20, 44, near) * cam.s, 0, 0, 7), rgba('#12303c', 0.45 * near));
  bank(ctx, bx, mix(from[1], to[1], land) - 90 * Math.sin(Math.PI * land) + 10 * (1 - lin(0.9, 1, u)) * Math.abs(ring((u - 0.7) * 1.4, 3, 7)), mix(from[2], to[2], k), { text: RAT[2], glow: spricht(t, 0), size: Math.min(82, 76000 / widthOf(ctx, RAT[2], { size: 100 })), tone: '#7a5a3c' });
} });

// ═══ 3.45 · a mountain of answers, and one empty page ═══
const ANTWORTEN = Array.from({ length: 300 }, (_, i) => { const r = streu(1001, i); const k = i / 300; const a = r() * 2 - 1; const y = 560 + 640 * k; return { x: 960 + a * (330 + 1000 * k ** 0.8), y: y + 70 * Math.abs(a) - 30 * r(), w: 130 + 120 * k + 40 * r(), rot: (r() - 0.5) * 1.3, tilt: 0.42 + 0.4 * r(), dark: clamp(0.42 - 0.42 * k + 0.14 * r()) }; });
const antwortBerg = (part) => art(`s3 answers ${part}`, W + 200, 1000, (c) => { c.translate(100, -300); for (const o of ANTWORTEN) if (part ? o.y > 860 : o.y <= 860) { idee(c, o.x, o.y, o.w, o); haken(c, o.x + o.w * 0.28, o.y, o.w * 0.17, 1, rgba('#3f9a9a', 0.75)); } });
const seiteVorn = [[770, 566], [1160, 548], [1186, 860], [752, 884]];
function berg(ctx, t, s) {
  const cam = { x: mix(-14, 16, share(s, t)), y: mix(10, -8, share(s, t)), z: mix(1.02, 1.07, share(s, t)) };
  layer(ctx, cam, 0.5, (c) => {
    c.drawImage(memo('s3 stairwell evening', () => plate(W + 200, H + 200, (x, y) => clamp(0.08 + 0.92 * Math.exp(-((Math.hypot((x - 1060) / 860, (y - 300) / 620)) ** 1.6)) + (Math.floor(x / 74) % 2 ? 0.018 : 0)), [[0, '#2a1640'], [0.3, '#743a5c'], [0.58, '#d8785a'], [0.82, '#f8b878'], [1, '#ffe8b8']], { grain: 0.26, step: 4, seed: 441 })), -100, -100);
    // the stairs go up behind her
    for (let i = 9; i >= 0; i -= 1) { const w = 1180 * 0.9 ** i; const y = 640 - 560 * (1 - 0.9 ** i); form(c, poly(960 - w / 2, y, w, 90), mixHex('#8a4a48', '#4a2450', i / 10), sh(0, y - 4, 0, y + 16, '#ffd8a0', 0.8), sh(0, y + 90, 0, y + 20, '#2a1238', 0.7)); }
    for (const side of [-1, 1]) { form(c, limb([[960 + side * 720, 700], [960 + side * 330, 90]], [26, 14], 10), '#4a2038', sh(960 + side * 720 - 30, 0, 960 + side * 700, 0, '#ffc890', 0.5)); for (let i = 0; i < 8; i += 1) { const k = i / 8; const [x, y] = [960 + side * mix(700, 344, k), mix(680, 120, k)]; form(c, limb([[x, y], [x, y + 150 * (1 - 0.55 * k)]], [9 - 5 * k, 9 - 5 * k], 6), '#4a2038'); } }
  });
  layer(ctx, cam, 1, (c) => {
    c.drawImage(antwortBerg(0), -100, 300);
    halo(c, 960, 640, 560, '#fff0cc', 0.4);
    const lift = s2(lin(s.w('asked') - 0.5, s.w('asked') + 0.2, t));
    kindF(c, 960, 1230, 900, { t, arms: 'none', nod: mix(-0.5, 0.35, lift) - 0.05, turn: 0.55 * Math.sin((t - s.w('asked')) * 2.2) * lift, l: 0.9, r: 0.8 });
    for (const side of [-1, 1]) armF(c, 960, 1230, 900, side, [[side * 268, -430], [side * 236, -520]], { l: 0.8 });
    const page = seiteVorn.map(([x, y]) => [x, y + 4 * Math.sin(t * 1.6)]);
    form(c, page.map(([x, y]) => [x + 16, y + 22]), rgba('#2a1230', 0.4));
    form(c, page, '#fdf8ea', sh(760, 540, 1040, 700, '#ffffff', 0.9), sh(1230, 900, 1020, 720, '#c8a090', 0.4), (q) => { for (let i = 0; i < 6; i += 1) form(q, limb([[750, 620 + i * 46], [1190, 606 + i * 46]], [1.6, 1.6], 6), rgba('#8fb0c8', 0.6)); });
    for (const side of [-1, 1]) for (let i = 0; i < 4; i += 1) { const [skin, lit, dark] = WHO.girl.look.skin; const [px, py] = [side < 0 ? 762 : 1172, 690 + i * 25 + 4 * Math.sin(t * 1.6)]; form(c, limb([[px + side * 14, py], [px - side * (24 + 5 * (i === 1 || i === 2)), py + 4]], [13, 11], 12), skin, sh(px, py - 16, px, py + 4, lit, 0.6), sh(px, py + 18, px, py + 4, dark, 0.5)); }
  });
  layer(ctx, cam, 1.12, (c) => c.drawImage(antwortBerg(1), -100, 300));
  layer(ctx, cam, 1.3, (c) => { for (let i = 0; i < 3; i += 1) { const f = ((t - s.a) * 0.36 + i * 0.37) % 1; idee(c, [330, 1590, 1380][i] + 50 * Math.sin(f * 7 + i), mix(-120, 820, f), 230, { rot: 0.5 * Math.sin(f * 6 + i), tilt: 0.4 + 0.5 * Math.abs(Math.cos(f * 7)) }); } });
}

// ═══ 3.46, 3.47 · why cats purr, what is inside a black hole ═══
const KATZE = { x: 960, y: 520, r: 330 };
const katzUmriss = (t) => { // curled up, seen from above: a round back, a head with two ears
  const pts = [];
  for (let i = 0; i < 200; i += 1) {
    const a = (i / 200) * 2 * Math.PI - Math.PI / 2;
    const breath = 1 + 0.008 * Math.sin(t * 2.4 + a);
    let r0 = KATZE.r * (1.02 + 0.04 * Math.sin(a * 2 + 0.6)) * breath;
    const d = Math.atan2(Math.sin(a - 2.62), Math.cos(a - 2.62)); // the head sits lower left
    r0 += 40 * Math.exp(-((d / 0.5) ** 2));
    r0 += 16 * Math.sin(a * 34 + t * 24) * Math.exp(-((d / 0.9) ** 2)) * 0.18;
    pts.push([KATZE.x + Math.cos(a) * r0, KATZE.y + Math.sin(a) * r0]);
  }
  return pts;
};
const LOCHKREIS = circlePts(KATZE.x, KATZE.y, 236, 200);
function katzenkopf(q, t) {
  q.rotate(-0.2 + 0.012 * Math.sin(t * 2.4));
  const O = '#cf8450';
  form(q, circlePts(16, 26, 150, 60), rgba('#3a1620', 0.4));
  for (const e of [-1, 1]) { form(q, (g) => blob(g, [[e * 34, -108], [e * 118, -212, 1], [e * 146, -60]]), O, sh(-150, -210, 60, -80, '#ffe0a8', 0.7)); form(q, (g) => blob(g, [[e * 62, -112], [e * 112, -178, 1], [e * 124, -84]]), '#8a4650'); }
  form(q, (g) => blob(g, [[-152, 0], [-122, -96], [0, -128], [122, -96], [152, 0], [104, 92], [0, 118], [-104, 92]]), O, sh(-160, -140, 30, 20, '#ffe6b4', 0.8), sh(150, 130, 20, 20, '#7a3440', 0.6));
  for (const [a, w] of [[-34, 66], [0, 84], [34, 66]]) form(q, limb([[a, -122], [a * 0.8, -122 + w]], [13, 3], 10), '#8a4636');
  form(q, (g) => { g.ellipse(-34, 52, 48, 38, 0, 0, 7); g.moveTo(82, 52); g.ellipse(34, 52, 48, 38, 0, 0, 7); }, '#fbe6c4');
  for (const e of [-1, 1]) form(q, limb([[e * 92, -6], [e * 64, 14], [e * 36, -2]], [4, 8, 4], 18), '#3a1620');
  form(q, (g) => blob(g, [[-17, 20], [17, 20], [0, 40]]), '#d87a86');
  form(q, limb([[0, 38], [0, 56]], [3, 3], 6), '#3a1620'); for (const e of [-1, 1]) form(q, limb([[0, 56], [e * 18, 68], [e * 36, 60]], [3.4, 3.4, 2], 12), '#3a1620');
  for (let i = 0; i < 6; i += 1) { const e = i < 3 ? -1 : 1; const k = i % 3; form(q, limb([[e * 50, 48 + k * 9], [e * 210, 26 + k * 34 + 5 * Math.sin(t * 40 + i)]], [3, 1], 8), '#fff4dc'); }
}
/** A hatch in the fur, behind it a very small engine with one cylinder: flywheel, piston, exhaust */
function motorluke(c, x, y, t) {
  scaled(c, x, y, 1.16, (q) => {
    const [zuckt, dreh] = [2.6 * Math.sin(t * 74), t * 15];
    form(q, circlePts(0, 0, 142, 80), '#f6e0c0', sh(-140, -140, 0, 0, '#ffffff', 0.7));
    fenster(q, (g) => g.arc(0, 0, 128, 0, 7), (g) => {
      form(g, circlePts(0, 0, 128, 70), '#5a2440', orb(-20, -30, 140, '#c8687a', 0.8), orbIn(0, 0, 128, '#2a0c28', 0.85, 4));
      for (let i = 0; i < 4; i += 1) { const f = (t * 1.9 + i / 4) % 1; form(g, circlePts(-86 - 14 * f, -58 - 70 * f, 9 + 17 * f, 18), rgba('#f6e6d0', 0.85 * (1 - f))); } // putt, putt, putt
      g.translate(zuckt, zuckt * 0.5);
      form(g, poly(-96, 74, 196, 16), '#3a2436', sh(0, 70, 0, 84, '#e0a080', 0.7));
      form(g, limb([[-40, -30], [-78, -28], [-88, -56]], [10, 10, 11], 16), '#8a5a34', sh(-100, -60, -60, -20, '#ffd8a0', 0.7));
      const hub = 9 * Math.sin(dreh);
      form(g, poly(-24, -104 + hub, 16, 44), '#e8ecf6', sh(-26, 0, -12, 0, '#ffffff', 0.8)); form(g, rrPts(-34, -112 + hub, 36, 13, 5, 16), '#e8b24a', sh(-34, -114, -8, -100, '#fff4c8', 0.9));
      form(g, poly(-44, -66, 56, 82), '#8a94b8', sh(-46, 0, -12, 0, '#ffffff', 0.75), sh(16, 0, -8, 0, '#2a2f56', 0.6));
      for (let i = 0; i < 5; i += 1) form(g, rrPts(-54, -62 + i * 15, 76, 7, 3, 16), '#c4cce4', sh(-54, 0, -10, 0, '#ffffff', 0.8), sh(26, 0, -4, 0, '#4a5280', 0.6));
      form(g, rrPts(-66, 12, 108, 64, 16, 40), '#2f8a86', sh(-70, 0, 0, 60, '#c8f0d0', 0.75), sh(50, 80, 0, 40, '#123c4a', 0.7));
      // the flywheel in front
      form(g, circlePts(54, 34, 58, 50), '#d8963e', sh(0, -26, 70, 60, '#fff0b8', 0.85), sh(110, 90, 60, 40, '#7a3a24', 0.7)); form(g, circlePts(54, 34, 43, 50), '#4a1f3c');
      for (let i = 0; i < 4; i += 1) { const a = dreh + (i / 4) * 6.2832; form(g, limb([[54, 34], [54 + Math.cos(a) * 46, 34 + Math.sin(a) * 46]], [6, 6], 8), '#d8963e', sh(20, 0, 60, 40, '#ffe2a0', 0.6)); }
      form(g, circlePts(54 + Math.cos(dreh) * 26, 34 + Math.sin(dreh) * 26, 7, 16), '#fff4d8'); // the crank pin shows how fast it runs
      form(g, circlePts(54, 34, 13, 20), '#ffe2a0', orb(50, 30, 11, '#ffffff', 0.8));
    });
  });
}
function katze(ctx, t, s) {
  const hole = s.r('3.47');
  const u = s2(lin(hole - 0.3, hole + 0.55, t));
  const cam = { x: 0, y: 0, z: mix(1.03, 1.1, share(s, t)) };
  layer(ctx, cam, 0.4, (c) => {
    c.drawImage(memo('s3 cat cushion', () => plate(W + 200, H + 200, (x, y) => clamp(0.12 + 0.86 * Math.exp(-((Math.hypot((x - 700) / 900, (y - 360) / 620)) ** 1.6)) + 0.09 * (Math.sin(x / 13) * Math.sin(y / 13)) * 0.5), [[0, '#123a4a'], [0.35, '#2a7a80'], [0.7, '#8fc8a8'], [1, '#ffe8b0']], { grain: 0.26, step: 3, seed: 451 })), -100, -100);
    if (u > 0) { c.save(); c.globalAlpha *= u; c.drawImage(memo('s3 deep space', () => plate(W + 200, H + 200, (x, y) => clamp(0.06 + 0.4 * Math.exp(-((Math.hypot((x - 1060) / 800, (y - 620) / 460)) ** 1.5)) * (0.6 + 0.8 * fbm(x / 170, y / 170))), [[0, '#03041a'], [0.4, '#1c1c5c'], [0.8, '#6a3f8a'], [1, '#e08a8a']], { grain: 0.26, step: 4, seed: 452 })), -100, -100); c.restore(); }
  });
  layer(ctx, cam, 0.6, (c) => { // stars, drawn into a spiral by the tail
    if (u <= 0.02) return;
    for (let i = 0; i < 420; i += 1) {
      const r = streu(1100, i);
      const arm = i % 2;
      const d = 300 + 760 * r() ** 0.8;
      const a = arm * Math.PI + 4.4 * Math.log(d / 260) + (r() - 0.5) * 1.1 + (t - hole) * (160 / d) * 2.2 - 0.6;
      const [x, y] = [KATZE.x + Math.cos(a) * d * mix(1.5, 1, u), KATZE.y + Math.sin(a) * d * 0.86 * mix(1.5, 1, u)];
      const q = (1.5 + 4 * r() ** 3) * u;
      form(c, circlePts(x, y, q, 10), rgba(i % 3 ? '#fff0cc' : '#cfe0ff', 0.9 * u));
      if (q > 3.6) halo(c, x, y, q * 6, '#ffe0b0', 0.6 * u, { grain: 0 });
    }
  });
  layer(ctx, cam, 1, (c) => {
    const out = morph(even(katzUmriss(t), 200), even(LOCHKREIS, 200), u);
    const [x, y] = [KATZE.x, KATZE.y];
    if (u < 0.9) form(c, out.map(([a, b]) => [a + 26 * (1 - u), b + 40 * (1 - u)]), rgba('#0c2430', 0.45 * (1 - u)));
    // the glowing rim
    if (u > 0) { halo(c, x, y, 620, '#ffb45c', 0.95 * u); halo(c, x, y, 380, '#fff0c0', 0.7 * u); form(c, circlePts(x, y, 236 + 62 * u, 120), mixHex('#c87a4a', '#ffd78a', step16(u)), orbIn(x, y, 300, '#e06a3a', 0.6 * u, 5)); form(c, circlePts(x, y, 236 + 26 * u, 120), mixHex('#c87a4a', '#fffbe6', step16(u))); }
    // the whole cat turns black in one piece, head and tail draw in, and what is left is the hole
    const rein = s2(lin(0.06, 0.66, u));
    if (u < 0.7) {
      einStueck(c, (q) => {
        form(q, out, '#c87a4a', sh(x - 420, y - 420, x + 60, y + 40, '#ffe0a8', 0.75), sh(x + 420, y + 400, x + 60, y + 60, '#5a2436', 0.75), (g) => {
          // the purring runs through the fur in waves
          g.lineCap = 'round';
          for (let k = 0; k < 9; k += 1) { const d = 90 + ((k * 74 + t * 240) % 666); g.strokeStyle = rgba('#fff0c8', 0.5 * (1 - d / 760)); g.lineWidth = 13; g.beginPath(); for (let i = 0; i <= 90; i += 1) { const a = (i / 90) * 6.2832; const rr = d + 7 * Math.sin(a * 26 + t * 30); g[i ? 'lineTo' : 'moveTo'](1000 + Math.cos(a) * rr, 560 + Math.sin(a) * rr); } g.stroke(); }
          for (let i = 0; i < 7; i += 1) form(g, limb([[x - 60 + i * 62, y - 350 + Math.abs(i - 3) * 22], [x - 40 + i * 62, y - 250 + Math.abs(i - 3) * 16]], [15, 3], 12), '#8a4636');
        });
        // tail round the body, the tip twitches
        const tip = 0.1 * Math.sin(t * 5);
        const rund = mix(KATZE.r + 6, 176, rein);
        const arc = Array.from({ length: 22 }, (_, i) => { const a = -0.5 + (i / 21) * (2.35 + tip); return [x + Math.cos(a) * rund, y + Math.sin(a) * (rund - 4)]; });
        form(q, limb(arc, [44, 48, 44, 26], 60), '#b86a40', sh(0, y - 80, 0, y + 360, '#ffd8a0', 0.4), sh(x + 420, y + 400, x + 160, y + 160, '#5a2436', 0.7));
        // the head lies on the paws, ears up, eyes shut
        scaled(q, x - mix(268, 40, rein), y + mix(170, 30, rein), mix(1, 0.6, rein), (g) => katzenkopf(g, t));
        motorluke(q, 1000, 560, t);
      }, { tint: '#03030e', tintA: s2(lin(0, 0.5, u)) });
    } else { // the disk of light runs across in front of the hole and is lost at both ends
      form(c, out, '#03030e');
      const show = lin(0.7, 1, u);
      c.save(); c.globalAlpha *= show; c.translate(x, y); c.rotate(-0.16);
      const band = memo('s3 disk of light', () => plate(1900, 300, (px, py) => { const [a, b] = [(px - 950) / 940, (py - 150) / (16 + 60 * Math.exp(-(((px - 950) / 420) ** 2)))]; return clamp(Math.exp(-(b * b) * 1.4) * Math.max(0, 1 - Math.abs(a)) ** 1.2 * (0.86 + 0.3 * Math.sin(b * 7 + a * 2))); }, [[0, '#ff8a4a', 0], [0.12, '#ff8a4a', 0.35], [0.4, '#ffb45c', 0.9], [0.7, '#ffe6ac', 1], [1, '#fffdf0', 1]], { grain: 0.2, step: 2, seed: 453 }));
      c.drawImage(band, -950, -110);
      c.restore();
    }
  });
}
/** One of the answers unfolds, twice as large with every fold, and is a picture */
const antwortKlapptAuf = (next) => ({ k: 'fn', lead: 0.35, dur: 1.0, fn(ctx, u, before, after) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const go = s2(lin(0, 0.42, u));
  scaled(ctx, -W * 0.03 * go, -H * 0.03 * go, 1 + 0.06 * go, (c) => before(c));
  // a card comes up from the heap and opens to the left, right, up and down
  const size = Math.exp(mix(Math.log(0.13), 0, q4(lin(0, 1, u))));
  const [cx, cy] = [mix(1420, W / 2, s2(u)), mix(900, H / 2, s2(u))];
  const [w, h] = [(W + 60) * size, (H + 60) * size];
  const fold1 = s2(lin(0.18, 0.6, u));
  const fold2 = s2(lin(0.42, 0.86, u));
  const third = w / 3;
  const x0 = cx - w / 2;
  const y0 = cy - h / 2;
  const mid = h / 2;
  const turn = (1 - u) * -0.16;
  ctx.save();
  ctx.translate(cx, cy); ctx.rotate(turn); ctx.translate(-cx, -cy);
  form(ctx, poly(x0 + third * (1 - fold1) + 18, y0 + 26, third + 2 * third * fold1, mid + mid * fold2), rgba('#1a0c28', 0.4 * (1 - u)));
  const flap = (a, b, top, bottom, open, dark) => { // a panel of the paper, squeezed while it turns
    if (open <= 0.01) return;
    fenster(ctx, [[a, top], [b, top], [b, bottom], [a, bottom]], (c) => { form(c, [[a, top], [b, top], [b, bottom], [a, bottom]], P.paper); c.save(); c.translate(x0 + 30 * size, y0 + 30 * size); c.scale(size, size); after(c); c.restore(); form(c, [[a - 2, top - 2], [b + 2, top - 2], [b + 2, bottom + 2], [a - 2, bottom + 2]], rgba(dark ? '#2a1440' : '#fff6dc', (1 - open) * 0.6)); });
  };
  const [l, r] = [x0 + third, x0 + 2 * third];
  flap(l, r, y0, y0 + mid, 1, 0);
  flap(l - third * fold1, l + 1, y0, y0 + mid, fold1, 1);
  flap(r - 1, r + third * fold1, y0, y0 + mid, fold1, 0);
  flap(l - third * fold1, r + third * fold1, y0 + mid - 1, y0 + mid + mid * fold2, fold2, 1);
  for (const x of [l, r]) form(ctx, poly(x - 2, y0, 4, mid + mid * fold2), rgba('#8a6a7a', 0.5 * (1 - lin(0.7, 1, u))));
  form(ctx, poly(l - third * fold1, y0 + mid - 2, third + 2 * third * fold1, 4), rgba('#8a6a7a', 0.5 * (1 - lin(0.7, 1, u))));
  ctx.restore();
} });

// ═══ 3.48 · why her father hums ═══
const RUNDE = { x: 830, y: 540, rx: 330, ry: 262 };
const wohnung = () => art('s3 flat from above', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => clamp(0.2 + 0.72 * Math.exp(-((Math.hypot((x - 1500) / 1200, (y - 420) / 760)) ** 1.6)) + (Math.abs((x / 62) % 1 - 0.5) > 0.47 ? -0.08 : 0) + 0.06 * (rausch(x / 8, y / 130) - 0.5)), [[0, '#3a1c44'], [0.3, '#7a4048'], [0.6, '#c9824e'], [0.85, '#f4bd74'], [1, '#ffe4a8']], { grain: 0.24, step: 3, seed: 461 }), -100, -100);
  // the round rug he walks on
  form(c, (q) => q.ellipse(RUNDE.x + 10, RUNDE.y + 16, 452, 378, 0, 0, 7), rgba('#2a1030', 0.4));
  form(c, (q) => q.ellipse(RUNDE.x, RUNDE.y, 450, 376, 0, 0, 7), '#22405c', sh(1300, 200, 800, 560, '#8fc0c0', 0.6), sh(380, 900, 760, 600, '#10203c', 0.7)); form(c, (q) => { q.ellipse(RUNDE.x, RUNDE.y, 430, 356, 0, 0, 2 * Math.PI); q.closePath(); q.moveTo(RUNDE.x + 420, RUNDE.y); q.ellipse(RUNDE.x, RUNDE.y, 420, 346, 0, 0, -2 * Math.PI, true); q.closePath(); }, '#f0d8a0');
  // walls in section
  const wall = '#1c1038';
  for (const [x, y, w, h] of [[-100, -100, 2120, 150], [-100, 1066, 2120, 170], [-100, -100, 150, 1280], [1640, -100, 60, 440], [1640, 640, 60, 540]]) { form(c, poly(x + 14, y + 20, w, h), rgba('#1a0a28', 0.45)); form(c, poly(x, y, w, h), wall, sh(0, y + h + 4, 0, y + h - 26, '#d8906a', y < 0 ? 0.7 : 0.001)); }
  // sofa, table with plates, plant, shelf
  const box = (x, y, w, h, r0, col, lit = '#ffd8a0') => { form(c, rrPts(x + 12, y + 18, w, h, r0, 60), rgba('#1a0a28', 0.4)); form(c, rrPts(x, y, w, h, r0, 60), col, sh(x + w, y, x + w * 0.2, y + h * 0.7, lit, 0.55), sh(x, y + h, x + w * 0.5, y + h * 0.3, '#2a1238', 0.5)); };
  box(80, 330, 170, 460, 40, '#8a4a6a'); for (let i = 0; i < 2; i += 1) box(110, 356 + i * 210, 120, 196, 30, '#a8607a');
  box(780, 480, 130, 130, 64, '#a8683c'); form(c, circlePts(830, 530, 26, 40), '#f4e4c8', sh(810, 505, 840, 540, '#ffffff', 0.6)); form(c, circlePts(872, 560, 15, 30), '#3f7a8a');
  box(420, 66, 420, 82, 12, '#6a3a34'); for (let i = 0; i < 15; i += 1) form(c, poly(432 + i * 27, 74, 21, 64), ['#3f7a8a', '#c98a4a', '#6a4a8a', '#4f8a5a', '#d8c8a8'][i % 5], sh(0, 70, 0, 120, '#ffe8c0', 0.4));
  for (const [x, y] of [[1480, 900], [330, 920]]) { box(x - 40, y - 40, 80, 80, 39, '#a8603c'); for (let i = 0; i < 8; i += 1) { const a = i * 0.785 + 0.2; form(c, (q) => blob(q, [[x, y, 1], [x + Math.cos(a - 0.35) * 62, y + Math.sin(a - 0.35) * 62], [x + Math.cos(a) * 104, y + Math.sin(a) * 104, 1], [x + Math.cos(a + 0.35) * 62, y + Math.sin(a + 0.35) * 62]]), i % 2 ? '#4f8a52' : '#3a6f56', sh(x + 90, y - 90, x - 20, y + 20, '#e0f0a0', 0.6)); } }
  // threshold, evening outside
  form(c, poly(1640, 340, 60, 300), '#e8b880', sh(1700, 0, 1640, 0, '#fff4cc', 0.8)); form(c, poly(1700, -100, 420, 1280), '#f0a868', sh(2020, 0, 1700, 0, '#ffe8a8', 0.8), sh(0, 1180, 0, 700, '#b0606a', 0.6));
  form(c, [[1700, 340], [2020, 200], [2020, 780], [1700, 640]], '#ffe8b0', sh(1700, 0, 2000, 0, '#fffbe6', 0.7));
});
/** Father from above: hair, shoulders, two feet that take turns */
function vaterOben(c, x, y, size, dir, t) {
  scaled(c, x, y, size / 200, (q) => {
    q.rotate(dir);
    form(q, (g) => g.ellipse(-16, 26, 118, 104, 0, 0, 7), rgba('#1a0a28', 0.4));
    for (const side of [-1, 1]) { const k = Math.sin(t * 7.4) * side; form(q, (g) => g.ellipse(20 + 50 * k, side * 36, 40, 19, 0, 0, 7), '#2a1a30'); }
    const [coat, lit, dark] = WHO.father.look.coat;
    for (const side of [-1, 1]) { const k = -Math.sin(t * 7.4) * side; form(q, limb([[0, side * 82], [30 + 30 * k, side * 108], [76 + 46 * k, side * 84]], [28, 24, 18], 16), coat, sh(0, -120, 0, 0, lit, side < 0 ? 0.6 : 0.1)); haendchen(q, 84 + 48 * k, side * 82, 0, WHO.father.look.skin, false, 0.5); }
    form(q, (g) => blob(g, [[-52, -40], [-34, -96], [20, -104], [50, -50], [52, 0], [50, 50], [20, 104], [-34, 96], [-52, 40]]), coat, sh(20, -120, -10, 10, lit, 0.75), sh(-60, 110, 0, 20, dark, 0.7));
    form(q, circlePts(16, 0, 52, 50), WHO.father.look.skin[0]);
    form(q, circlePts(4, 0, 56, 60), '#2a1622');
    for (let i = 0; i < 9; i += 1) { const a = 0.7 + (i / 8) * 4.9; form(q, circlePts(4 + Math.cos(a) * 44, Math.sin(a) * 44, 22, 24), '#2a1622', orb(4 + Math.cos(a) * 44 - 2, Math.sin(a) * 44 - 9, 18, '#a87a5a', 0.5)); }
  });
}
const LAUF = (t, s) => { const a = -2.5 + (t - s.a) * 2.15; return a; };
function schluessel(c, x, y, size, rot, glint = 0) {
  scaled(c, x, y, size / 200, (q) => {
    q.rotate(rot);
    form(q, (g) => { g.arc(0, 0, 46, 0, 7); g.moveTo(24, 0); g.arc(0, 0, 24, 0, 7, true); }, '#d8a03c', sh(-50, -50, 30, 30, '#fff8d8', 0.9), sh(50, 50, 0, 0, '#7a4a1c', 0.7));
    form(q, poly(42, -10, 150, 20), '#d8a03c', sh(0, -12, 0, 6, '#fff8d8', 0.9)); for (const [k, l] of [[140, 34], [166, 24]]) form(q, poly(k, 8, 14, l), '#b8802c');
    if (glint) halo(q, 0, 0, 230, '#fff0b0', glint);
  });
}
function suchtSchluessel(ctx, t, s) {
  const cam = { x: mix(-10, 30, share(s, t)), y: 0, z: mix(1.02, 1.08, share(s, t)) };
  const a = LAUF(t, s);
  layer(ctx, cam, 1, (c) => {
    c.drawImage(wohnung(), -100, -100);
    // his trail: five lines and what he hums
    const from = a - Math.min(5.6, 2.6 + (t - s.a) * 2.1);
    const at0 = (k, r0) => [RUNDE.x + Math.cos(k) * (RUNDE.rx + r0), RUNDE.y + Math.sin(k) * (RUNDE.ry + r0)];
    for (let l = 0; l < 5; l += 1) form(c, limb(Array.from({ length: 60 }, (_, i) => at0(mix(from, a - 0.22, i / 59), -36 + l * 18)), [0.6, 2.6, 2.6], 90), '#ffe8b4');
    const step = 0.36;
    for (let n = Math.ceil(from / step); n * step < a - 0.36; n += 1) {
      const k = n * step;
      const pitch = [-36, -9, 9, -18, 27, 0, 18, -27][((n % 8) + 8) % 8];
      const born = clamp((a - 0.36 - k) / 0.2) * clamp((k - from) / 0.3);
      const [x, y] = at0(k, pitch);
      const sway = 0.16 * Math.sin(t * 6 + n);
      scaled(c, x, y, bk(born, 2), (q) => { q.rotate(sway); form(q, (g) => g.ellipse(0, 0, 17, 12, -0.4, 0, 7), '#fff4d4'); form(q, poly(12, -62, 4.6, 62), '#fff4d4'); if (n % 3 === 0) form(q, (g) => blob(g, [[15, -62, 1], [40, -40], [34, -14], [30, -34], [15, -44]]), '#fff4d4'); });
    }
    const [x, y] = at0(a, 0);
    vaterOben(c, x, y, 190, Math.atan2(Math.cos(a) * RUNDE.ry, -Math.sin(a) * RUNDE.rx), t);
    // the door stands open, and in it hangs what he is looking for
    const seen = bk(lin(s.w('keys') - 0.2, s.w('keys') + 0.2, t), 1.6);
    form(c, [[1636, 360], [1672, 330], [1440, 158], [1410, 196]].map(([p, q]) => [p + 12, q + 20]), rgba('#1a0a28', 0.4));
    form(c, [[1636, 360], [1672, 330], [1440, 158], [1410, 196]], '#2f7a62', sh(1674, 330, 1540, 280, '#d8f0b0', 0.7));
    halo(c, 1496, 262, 300, '#ffe6a0', 0.75 * seen);
    const swing = 0.34 * ring(t - s.w('keys') + 0.1, 1.9, 1.8);
    form(c, circlePts(1490, 254, 13, 24), '#d8a45c', orb(1486, 250, 12, '#fff8d8', 0.9));
    schluessel(c, 1462, 300, 128 + 22 * seen, -0.95 + swing * 0.4, 0.4 * seen);
    c.save(); Object.assign(c, { strokeStyle: '#f0c860', lineWidth: 7 }); c.beginPath(); c.arc(1440 + 16 * swing, 344, 38, 0, 7); c.stroke(); c.restore();
    for (const [i, [dx, dy, rot]] of [[-30, 34, 1.9], [14, 40, 1.3]].entries()) schluessel(c, 1440 + 16 * swing + dx, 344 + dy, 82, rot + swing * (1 + i * 0.4));
  });
}

// ═══ 3.49 · four seconds each ═══
const STAPELORT = { x: 930, y: 800, w: 720 };
const KARTENTAKT = (s) => { const a = s.r('3.49') + 0.02; const step = Math.min(0.5, (s.w('each') + 0.1 - a) / 3); return [0, 1, 2, 3].map((i) => a + i * step); };
function vierSekunden(ctx, t, s) {
  const beats = KARTENTAKT(s);
  const n = beats.reduce((sum, b) => sum + lin(b - 0.46, b, t), 0);
  const hit = beats.reduce((m, b) => m + Math.max(0, ring(t - b, 5, 9)), 0);
  const cam = { x: 0, y: 5 * hit, z: mix(1.03, 1.1, share(s, t)) };
  layer(ctx, cam, 0.5, (c) => {
    c.drawImage(memo('s3 stack wall', () => plate(W + 200, H + 200, (x, y) => clamp(0.1 + 0.9 * Math.exp(-((Math.hypot((x - 760) / 900, (y - 420) / 560)) ** 1.7))), [[0, '#2a1640'], [0.3, '#7a3c5c'], [0.6, '#e0825a'], [0.84, '#f9be7c'], [1, '#ffe9ba']], { grain: 0.26, step: 4, seed: 471 })), -100, -100);
    form(c, poly(-100, 640, W + 200, 600), '#8a4a40', sh(0, 634, 0, 700, '#ffe0a8', 0.85), sh(0, 1180, 0, 820, '#2a1238', 0.85));
  });
  // the shadow of the cards on the wall
  layer(ctx, cam, 0.6, (c) => { c.save(); c.globalCompositeOperation = 'darken'; const top = Math.floor(n); for (let i = 0; i < top; i += 1) form(c, [[1240 + (i % 2) * 12, 640 - i * 62], [1840 + (i % 2) * 12, 606 - i * 62], [1840 + (i % 2) * 12, 556 - i * 62], [1240 + (i % 2) * 12, 588 - i * 62]], '#b0605a'); c.restore(); });
  layer(ctx, cam, 1, (c) => {
    kartenStapel(c, STAPELORT.x, STAPELORT.y, STAPELORT.w, n, { fall: 640, t });
    beats.forEach((b, i) => { const age = t - b; if (age <= 0 || age > 0.45) return; const [dx, dy] = kartenPlatz(STAPELORT.w, i); for (let k = 0; k < 9; k += 1) { const r = streu(1200 + i, k); const side = k % 2 ? 1 : -1; const f = age / 0.45; form(c, circlePts(STAPELORT.x + dx + side * (300 + 190 * f * (0.5 + r())), STAPELORT.y + dy + 60 - 60 * f * r(), 9 * (1 - f) + 1, 10), rgba('#fff0cc', 0.8 * (1 - f))); } });
  });
}
const stapelUmriss = () => { const { x, y, w } = STAPELORT; const pts = []; const c = (i) => { const [dx, dy] = kartenPlatz(w, i); return [x + dx, y + dy]; }; for (let i = 0; i < 4; i += 1) { const [cx, cy] = c(i); pts.push([cx - w * 0.6, cy + w * 0.19], [cx - w * 0.6, cy + w * 0.11]); } const [tx, ty] = c(3); pts.push([tx - w * 0.36, ty - w * 0.18], [tx + w * 0.62, ty - w * 0.18]); for (let i = 3; i >= 0; i -= 1) { const [cx, cy] = c(i); pts.push([cx + w * 0.62, cy - w * 0.1], [cx + w * 0.4, cy + w * 0.2]); } return pts.map(([a, b]) => [W / 2 + 1.09 * (a - W / 2), H / 2 + 1.09 * (b - H / 2)]); };

// ═══ 3.50 to 3.53 · next to you on the stairs ═══
const treppenKam = (t, s) => { const u = q4(lin(s.r('3.52') - 0.4, s.r('3.53') + 0.4, t)); return { x: mix(mix(-40, -10, share(s, t)), 190, u), y: mix(20, -40, u), z: mix(mix(1.12, 1.18, share(s, t)), 1.62, u) }; };
const PAAR = (t, s) => {
  const fall = s.w('drops') - 0.12;
  return { drop: lin(fall, fall + 0.3, t) ** 2, land: s2(lin(fall + 0.42, fall + 1.0, t)),
    look: 0.9 * Math.sin(Math.PI * lin(s.r('3.51') - 0.1, s.r('3.51') + 1.9, t)) - 0.5 * Math.sin(Math.PI * lin(s.r('3.51') + 0.7, s.r('3.52') + 0.1, t)),
    page: s2(lin(s.r('3.52') - 0.15, s.r('3.52') + 0.4, t)), lace: lin(s.r('3.53') - 0.1, s.r('3.53') + 1.35, t) };
};
function aufDerTreppe(ctx, t, s) {
  const p = PAAR(t, s);
  const cam = treppenKam(t, s);
  const knock = Math.max(0, ring(t - (s.w('drops') + 0.18), 5, 6));
  abendTreppe(ctx, t, { cam: { ...cam, y: cam.y + 6 * knock }, between: (c) => stufenPaar(c, t, p), rail: 1 });
}

// ═══ 3.54 · the post between you grows into the dark ═══
const LEITZOOM = (t, s) => mix(186, 230, s2(lin(s.a - 0.4, s.b - 0.35, t))) / 230;
const leitwand = (ctx) => ctx.drawImage(memo('s3 leitbild wall', () => plate(W + 200, H + 200, (x, y) => clamp(0.05 + 0.66 * Math.exp(-((Math.hypot((x - 1060) / 620, (y - 820) / 460)) ** 1.6))), [[0, '#060a26'], [0.3, '#15194c'], [0.56, '#3a2a62'], [0.8, '#8a5548'], [1, '#e8a65c']], { grain: 0.28, step: 4, seed: 481 })), -100, -100);
const leitstufe = (c) => { form(c, poly(-600, 866, 3200, 60), '#8a5236', sh(960, 860, 960, 896, '#ffd9a0', 0.75), sh(-200, 0, 500, 0, '#0b0f30', 0.9), sh(2120, 0, 1420, 0, '#0b0f30', 0.9)); form(c, poly(-600, 924, 3200, 500), '#2a1836', sh(0, 920, 0, 1010, '#6a3c3c', 0.5)); };
/** The post comes up out of the step between them, marks and light and all */
function leitpfosten(c, t, s) {
  const older = s2(lin(s.w('since') - 0.3, s.w('late evening') + 0.5, t));
  const down = 1768 * (1 - s2(lin(s.a - 0.24, s.a + 1.2, t)));
  if (down >= 1767) return;
  c.save(); c.beginPath(); c.rect(780, -900, 360, 1768); c.clip(); c.translate(0, down);
  pfosten(c, 960, -900, 868, 230, { tone: 'lampe', side: 0.1, size: 'nah' });
  if (down > 0) form(c, poly(845, -900, 230, 12), '#ffe2ac');
  // the round light of that evening is still in the wood
  lichtkreis(c, 960, 716, 84, { offen: 1, a: 0.3 + 0.7 * older, wide: 0.09 });
  // the marks, and on the highest of them you, fifty years younger, with the shoe
  [596, 548, 506, 470, 438].forEach((y, i) => strich(c, 868, y, 150, { thick: 7, seed: i + 2 }));
  [566, 522, 484].forEach((y, i) => strich(c, 986, y, 74, { thick: 6, seed: i + 12, color: '#7a3a1a' }));
  c.restore();
  c.save(); c.beginPath(); c.rect(845, -900 + down, 230, 1768 - down); c.clip();
  form(c, poly(845, -900, 230, 1300), null, sh(0, -200, 0, 330, '#070b28', 0.92)); // up there it is lost in the dark
  if (older > 0.01) {
    halo(c, 960, 300, 330, '#ffd08a', 0.42 * older);
    c.save(); c.translate(0, down); c.globalCompositeOperation = 'darken';
    const S = '#2c1638';
    einStueck(c, (q) => {
      personF(q, 914, 440, 340, { t, look: flatLook(S), hair: 'short', arms: 'none' });
      scaled(q, 914, 440, 0.34, (h) => {
        form(h, limb([[-98, -768], [-138, -606], [-134, -466]], [47, 45, 31]), S);
        handShape(h, flatLook(S), -134, -440, Math.PI / 2, -1);
        form(h, limb([[98, -768], [190, -650], [299, -726]], [47, 43, 29]), S);
        handShape(h, flatLook(S), 319, -742, -0.6, 1, 1, -1);
        // he holds the shoe up by its lace, and it swings from his hand
        h.translate(322, -738);
        h.rotate(0.07 * Math.sin(t * 1.8));
        form(h, limb([[0, 0], [3, 98], [0, 208]], [6, 6, 6], 20), S);
        schuh(h, -11, 290, 235, { colours: [S, S, S], rot: 0.22, laces: false, l: 0, r: 0 });
      });
    }, { a: 0.86 * older });
    c.restore();
  }
  c.restore();
}
/** The two of them left and right of it, the light from the ring on both. As numbers, like paarStufe() */
function leitpaar(t, s) {
  const look = s2(lin(s.w('right here') - 0.4, s.w('right here') + 0.3, t));
  const at = [1330, 866 + 0.265 * 640 - 8];
  const rel = ([x, y]) => [x - at[0], y - at[1]];
  const hand = [1168, 640 + 5 * Math.sin(t * 1.3)];
  const sway = 0.12 * Math.sin(t * 2.2);
  return {
    you: { at, h: 640, turn: 1, nod: mix(-0.3, 0.45, look), l: 1, r: 0.12, come: 1, hand: rel(hand), rot: Math.PI - 0.1, size: 0.72, thick: 7, wide: [34, 31, 24],
      arm: [[1352, 640], [1290, 716], [hand[0] + 20, hand[1] + 6]].map(rel),
      lang: [[-4, -26], [0, 0], [-70 * sway, 90], [80 * sway, 160], [-60 * sway, 214]], kurz: [[0, 0], [28, 70], [34 + 60 * sway, 150]],
      lit: [1180, at[1], 1300, at[1]].map((v, i) => v - at[i % 2]), dark: [1400, 760, 1330, 660].map((v, i) => v - at[i % 2]) },
    girl: { at: [560, 836], h: 540, l: 0.1, r: 1, lap: 1, page: 1, top: 0,
      pose: posen({ ...POSE3.sitzt, lean: 0.06, head: 0.05, aN: [[86, -130], [162, -104]] }, { ...POSE3.sitzt, lean: -0.06, head: -0.38, aN: [[52, -134], [134, -102]], aF: [[180, -230], [330, -330]] }, look) },
  };
}
const leitlicht = (c, a = 1) => {
  halo(c, 960, 740, 760, '#ffcf8a', 0.32 * a);
  form(c, (q) => q.ellipse(560, 872, 150, 14, 0, 0, 7), rgba('#0b0a24', 0.5 * a)); form(c, (q) => q.ellipse(1370, 872, 170, 14, 0, 0, 7), rgba('#0b0a24', 0.5 * a));
};
function leitbild(ctx, t, s) {
  const zoom = LEITZOOM(t, s);
  leitwand(ctx);
  scaled(ctx, 960 - 960 * zoom, 900 - 900 * zoom, zoom, (c) => {
    leitstufe(c);
    leitpfosten(c, t, s);
    leitlicht(c);
    const p = leitpaar(t, s);
    c.save(); c.translate(...p.girl.at); sieSitzt(c, t, p.girl); c.restore();
    c.save(); c.translate(...p.you.at); duSitzt(c, t, p.you); c.restore();
  });
}
/** The camera draws back, the evening goes out behind them, and the post comes up between the two. They stay as they are, solid and lit, the whole time */
const pfostenWaechst = (next) => ({ k: 'fn', lead: 0.45, dur: 1.35, fn(ctx, u, before, after, t, s) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const k = q4(lin(0.02, 0.8, u));
  const cam = treppenKam(t, s);
  const zoom = LEITZOOM(t, next.s);
  const [alt, neu] = [paarStufe(t, PAAR(t, s)), leitpaar(t, next.s)];
  const who = (key) => {
    const [a, b] = [alt[key], neu[key]];
    const from = [W / 2 + cam.z * (a.at[0] - W / 2 - cam.x), H / 2 + cam.z * (a.at[1] - H / 2 - cam.y)];
    const to = [960 - 960 * zoom + zoom * b.at[0], 900 - 900 * zoom + zoom * b.at[1]];
    return { ...posen(a, b, k), pose: a.pose && posen(a.pose, b.pose, k), at: [mix(from[0], to[0], k), mix(from[1], to[1], k)], z: mix(cam.z, zoom, k) };
  };
  const [you, girl] = [who('you'), who('girl')];
  const z = you.z * you.h / alt.you.h; // the stairs stay under you while you still see them
  abendTreppe(ctx, t, { cam: { x: alt.you.at[0] - W / 2 - (you.at[0] - W / 2) / z, y: alt.you.at[1] - H / 2 - (you.at[1] - H / 2) / z, z }, rail: 0, between: (c) => form(c, (q) => q.ellipse(alt.you.at[0], STUFE(3).y - 5, 92, 9, 0, 0, 7), rgba('#2a1230', 0.42 * (1 - s2(lin(0, 0.3, u))))) });
  form(ctx, ALL, rgba('#0a0d2c', 0.5 * s2(lin(0, 0.3, u))));
  ctx.save(); ctx.globalAlpha *= s2(lin(0.1, 0.52, u)); leitwand(ctx); ctx.restore();
  const auf = s2(lin(0.12, 0.62, u));
  scaled(ctx, 960 - 960 * zoom, 900 - 900 * zoom, zoom, (c) => {
    c.save(); c.translate(0, 330 * (1 - auf)); leitstufe(c); c.restore();
    c.save(); c.translate(0, 330 * (1 - auf)); leitpfosten(c, t, next.s); c.restore();
    leitlicht(c, s2(lin(0.45, 0.95, u)));
  });
  scaled(ctx, you.at[0], you.at[1], you.z, (c) => duSitzt(c, t, you));
  scaled(ctx, girl.at[0], girl.at[1], girl.z, (c) => sieSitzt(c, t, girl));
} });

export default () => [
  { id: '3.01', draw: tuer, out: tuerWeg, fast: (s) => [[s.a, s.b]] },
  { id: '3.02', draw: (ctx, t, s) => flur2(ctx, t, s), out: amPfostenVorbei },
  { id: '3.03', draw: (ctx, t, s) => treppe3(ctx, t, s), out: hinunterZurTuer },
  { id: '3.04', draw: (ctx, t, s) => straftuer(ctx, t, s), fast: (s) => [[KNALL(s) - 0.4, KNALL(s) + 0.7]], out: heraus(FLURRAUM, { lead: 0.35, dur: 1.15 }) },
  { id: '3.05', draw: hausInnen, fast: (s) => [[KRACH(s) - 0.2, KRACH(s) + 0.6]], out: hinein((t, s) => { const cam = hausKam(t, s); return poly(...AUGE2).map(([x, y]) => [W / 2 + cam.z * (x - W / 2 - cam.x), H / 2 + cam.z * (y - H / 2 - cam.y)]); }, { lead: 0.14, dur: 1.15, colour: '#c0664c', veilA: 0.35, rim: (c, line, u) => { const wide = 15 + 60 * u; c.save(); c.globalAlpha *= 1 - lin(0.8, 0.96, u); form(c, [[line[0][0] - wide, line[0][1]], [line[0][0], line[0][1]], [line[3][0], line[3][1]], [line[3][0] - wide, line[3][1]]], '#c98552', sh(line[0][0] - wide, 0, line[0][0], 0, '#ffe2ac', 0.7)); c.restore(); } }) },
  { id: '3.06', draw: unertraeglich, out: sanft(hinein(dinnerEcken, { lead: 0.35, dur: 1.15, ease: s2, colour: P.paper }), { von: 0.02, bis: 0.86 }) },
  { id: '3.09', draw: woerterbuch, out: umblaettern },
  { id: '3.10', draw: hausaufgabe, out: hinein(bogenEcken, { lead: 0.4, dur: 1.15, colour: '#3fb6d8' }) },
  { id: '3.11', draw: uebungswand, out: sanft(lochWirdPunkt), fast: (s) => BAELLE(s).map(({ hit, back }) => [hit - 0.1, back + 0.4]) },
  { id: '3.12', draw: leereSeite, out: segelWirdWasser },
  { id: '3.13', draw: fluss, fast: (s) => [[s.r('3.14') - 0.6, s.r('3.14') + 1.1]], out: sanft(schuhInsRegal) },
  { id: '3.16', draw: lager, fast: (s) => [[s.r('3.17') - 0.4, s.r('3.17') + 0.7]], out: hinein((t, s) => { const cam = lagerKam(t, s); const [x, y, r] = LAGER.hole; return circlePts(...nach(cam, [x, y]), r * cam.s, 80); }, { lead: 0.4, dur: 1.15, colour: '#1a2260', rim: (c, line, u) => { c.save(); Object.assign(c, { strokeStyle: '#8a5a4e', lineWidth: 26 * (1 + 5 * u) }); c.beginPath(); line.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.globalAlpha *= Math.min(1, u * 8) * (1 - lin(0.75, 0.95, u)); c.stroke(); c.restore(); } }) },
  { id: '3.18', draw: imBett, out: hinein(circlePts(DACHFENSTER[0] + 2, DACHFENSTER[1], DACHFENSTER[2] * 1.05, 80), { lead: 0.28, dur: 1.45, ease: s2, colour: '#c07a58', veilA: 0.5 }) },
  { id: '3.19', draw: (ctx, t, s) => gasse(ctx, t, s), out: sanft(zurueckInsZimmer, { von: 0.16, lead: 0.5, dur: 1.05 }) },
  { id: '3.20', draw: (ctx, t, s) => vorDenSternen(ctx, t, s), out: sanft(smogSteigt, { von: 0.08, lead: 0.12, dur: 1.15 }) },
  { id: '3.21', draw: (ctx, t, s) => fuenfSterne(ctx, t, s), out: himmelIstDeckel },
  { id: '3.22', draw: deckelStadt, out: hinein((t, s) => [[1072, 588], [1190, 588], [1236, 640], [1266, 760], [1276, 826], [1130, 832], [984, 826], [994, 760], [1024, 640]], { lead: 0.35, dur: 1.15, colour: '#2f4090' }) },
  { id: '3.23', draw: (ctx, t, s) => vorhangBild(ctx, t, s), out: schattenWirdBrett, fast: (s) => [[s.w('curtains') - 0.6, s.w('curtains') + 0.4]] },
  { id: '3.25', draw: (ctx, t, s) => zahltag(ctx, t, s), out: sanft(brettWirdDecke, { von: 0.26, lead: 0.5, dur: 0.98 }) },
  { id: '3.28', draw: (ctx, t, s) => deckeUnten(ctx, t, s), fast: (s) => [[s.w('trumpet') - 0.2, s.b]], out: hinein((t, s) => circlePts(960 + 1.05 * (TRICHTER[0] - 960) + 4, TRICHTER[1], TRICHTER[2] * 0.8, 90), { lead: 0.1, dur: 1.05, colour: '#04061a', rim: (c, line, u) => { c.save(); Object.assign(c, { strokeStyle: '#c98f2e', lineWidth: 24 + 150 * u }); c.beginPath(); line.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.globalAlpha *= Math.min(1, u * 6) * (1 - lin(0.8, 1, u)); c.stroke(); c.restore(); } }) },
  { id: '3.29', draw: (ctx, t, s) => walHaut(ctx, t, s), out: sanft(bojeSinkt, { von: 0.2 }) },
  { id: '3.31', draw: (ctx, t, s) => orakel(ctx, t, s), out: sanft(orakelRedet) },
  { id: '3.32', draw: (ctx, t, s) => tratsch(ctx, t, s), out: sanft(punktlinieWirdSchnur, { lead: 0.44 }), fast: (s) => [[s.w('accent'), s.b]] },
  { id: '3.33', draw: (ctx, t, s) => mole(ctx, t, s), out: sanft(tageFallen, { lead: 0.6, dur: 1.0 }), fast: (s) => [[ABRISS(s) - 0.4, ABRISS(s) + 1.4]] },
  { id: '3.35', draw: (ctx, t, s) => vierTage(ctx, t, s), out: sanft(hinab, { von: 0.24, bis: 0.8, lead: 0.15, dur: 1.25 }) },
  { id: '3.36', draw: (ctx, t, s) => gehirn(ctx, t, s), out: heraus(beereRand, { lead: 0.5, dur: 1.9, ease: (x) => mix(x, s2(x), 0.35), colour: '#b5476a', veilA: 0.85, back: '#02030f' }) },
  { id: '3.37', draw: (ctx, t, s) => mitgefuehl(ctx, t, s), out: hinein((t, s) => { const cam = { s: 1.041, x: W / 2 - 1.041 * (W / 2 + 12), y: H / 2 - 1.041 * H / 2 }; return even([[1330, 800], [1500, 686], [1640, 650], [1790, 682], [1900, 740], [1880, 860], [1600, 880], [1380, 870]], 90).map((p) => nach(cam, p)); }, { lead: 0.45, dur: 1.4, ease: s2, colour: '#f4e8dc' }) },
  { id: '3.38', draw: (ctx, t, s) => fassade(ctx, t, s), out: fassadeWirdHaus },
  { id: '3.39', draw: (ctx, t, s) => beschaeftigt(ctx, t, s), out: sanft(lichterWerdenZettel, { von: 0.22 }) },
  { id: '3.40', draw: (ctx, t, s) => ideenregen(ctx, t, s), out: sanft(einerBleibt) },
  { id: '3.41', draw: (ctx, t, s) => einZettel(ctx, t, s), fast: (s) => [[s.w('give') - 0.4, s.w('give') + 0.9]], out: hinein((t, s) => { const { x, y, w, h } = RUECKGABE; const z = 1 + 0.06 * (0.35 + 0.65 * 0.8); return poly(x - 26, y, w + 28, h).map(([a, b]) => [W / 2 + z * (a - W / 2 - 11), H / 2 + z * (b - H / 2)]); }, { lead: 0.4, dur: 1.15, colour: '#8a5a34' }) },
  { id: '3.42', draw: (ctx, t, s) => bankzug(ctx, t, s), out: bankBleibt, fast: (s) => [[s.a, s.b]] },
  { id: '3.43', draw: (ctx, t, s) => niemandSitzt(ctx, t, s), out: hinein((t, s) => { const cam = ausKam(t, s); return [[640, 916], [1230, 900], [1330, 1036], [560, 1056]].map((p) => nach(cam, p)); }, { lead: 0.4, dur: 1.15, colour: '#fdf8ea', veilA: 1 }) },
  { id: '3.45', draw: (ctx, t, s) => berg(ctx, t, s), out: sanft(antwortKlapptAuf) },
  { id: '3.46', draw: (ctx, t, s) => katze(ctx, t, s), out: hinein((t, s) => circlePts(KATZE.x, H / 2 + 1.1 * (KATZE.y - H / 2), 236 * 1.09, 90), { lead: 0.3, dur: 1.1, colour: '#03030e', rim: (c, line, u) => { c.save(); Object.assign(c, { strokeStyle: '#f0c860', lineWidth: 26 + 60 * u }); c.beginPath(); line.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.globalAlpha *= Math.min(1, u * 6) * (1 - lin(0.8, 1, u)); c.stroke(); c.restore(); } }) },
  { id: '3.48', draw: (ctx, t, s) => suchtSchluessel(ctx, t, s), out: hinein((t, s) => { const z = 1.08; return circlePts(W / 2 + z * (1440 - W / 2 - 30), H / 2 + z * (344 - H / 2), 36 * z, 60); }, { lead: 0.38, dur: 1.25, ease: (x) => mix(x, s2(x), 0.5), colour: '#ffe0a0', rim: (c, line, u) => { c.save(); Object.assign(c, { strokeStyle: '#f0c860', lineWidth: 8 + 90 * u }); c.globalAlpha *= Math.min(1, u * 8); c.beginPath(); line.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.globalAlpha *= 1 - lin(0.8, 1, u); c.stroke(); c.restore(); } }) },
  { id: '3.49', draw: (ctx, t, s) => vierSekunden(ctx, t, s), out: hinein(stapelUmriss(), { lead: 0.18, dur: 1.1, ease: s2, colour: '#eaf6f2' }), fast: (s) => [[s.a, s.b]] },
  { id: '3.50', draw: (ctx, t, s) => aufDerTreppe(ctx, t, s), out: pfostenWaechst, fast: (s) => [[s.w('drops') - 0.2, s.w('drops') + 0.6]] },
  { id: '3.54', draw: (ctx, t, s) => leitbild(ctx, t, s) },
];
