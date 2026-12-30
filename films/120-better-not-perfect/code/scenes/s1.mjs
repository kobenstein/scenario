// Film 120 · station 1, the fence: 1.01 to 1.19. Own parts: lib/s1_teile.mjs, things of the whole film: lib/f120_teile.mjs
import { art, at, bk, blob, circlePts, clamp, form, H, halo, kf, lin, mix, mixHex, orb, orbIn, osc, P, q4, rgba, s2, scaled, sh, spline, type, W, xi, xo, zoomTo } from '../../../../bausatz/index.mjs';
import { NACHT, perle, schuh } from '../lib/f120_teile.mjs';
import { box, du, stufe } from '../lib/hook_teile.mjs';
import * as B from '../lib/s1_teile.mjs';

const NAHT = { x: 960, y: 430, r: 400 };

// ── 1.01 ──
const START = { w: 1.1 }; // seconds the pearl needs to lie down
function s101(ctx, t, s) {
  const e = at(t, s.w('probably') - 0.12, START.w, q4);
  const K = B.buchKamera();
  form(ctx, box(0, 0, W, H), NACHT);
  const [zx, zy, zk] = K.p(0, 0, 11);
  const flach = 0.27;
  const [rx, ry] = [mix(NAHT.r, 2.55 * zk, e), mix(NAHT.r, 2.55 * zk * flach, e)];
  const y = mix(NAHT.y, zy, e);
  const phi = [at(t, s.w('intelligence has') - 0.05, 1.35, (x) => bk(x, 0.6)), at(t, s.w('only two') + 0.1, 1.35, (x) => bk(x, 0.6))];
  if (e > 0) {
    const weit = at(t, s.w('probably') + 0.3, 1.75, s2) ** 1.5; // the page runs out from under the pearl
    ctx.save();
    ctx.beginPath(); ctx.ellipse(zx, y + ry * 0.2, rx * 0.9 + 2300 * weit, ry * 0.8 + 1500 * weit, 0, 0, 7); ctx.clip();
    B.buch(ctx, t, { K, phi });
    { const da = s.w('of artificial') + 0.75; const weg0 = 1 - s2(lin(da - 0.12, da + 0.2, t)); if (weg0 > 0) B.blende(ctx, weg0, (c) => B.blaettern(c, K, mix(0.62, Math.PI - 0.03, s2(lin(s.w('told'), da, t))))); }
    ctx.restore();
  }
  // the ball loses its body: what stays is print
  const druck = s2(lin(0.72, 1, e));
  if (druck < 1) B.blende(ctx, 1 - druck, (c) => { c.translate(zx, y); c.scale(rx / NAHT.r, ry / NAHT.r); perle(c, 0, 0, NAHT.r, { glow: 1 - s2(lin(0, 0.7, e)) }); });
  B.vignetteDruck(ctx, zx, y, rx, ry, druck);
  const geh = lin(s.w('told'), s.w('has only') + 0.4, t);
  const kommt = at(t, s.w('told') - 0.15, 1.25, s2);
  if (kommt > 0) {
    const [X, Z] = [mix(2.1, 1.0, geh), mix(8.2, 10.0, geh)];
    const [px, py, k] = K.p(X, 0, Z);
    const h = 1.75 * k;
    B.blende(ctx, 0.5, (c) => form(c, [[px - 0.09 * h, py], [px + 0.09 * h, py], [px - 0.02 * h, py + 0.62 * h * kommt], [px - 0.3 * h, py + 0.62 * h * kommt]], '#2a2058'));
    du(ctx, px, py + (1 - kommt) * 500, h, { t, back: 1, ph: geh * 2.7, amp: 0.5 * lin(0, 0.05, geh) * (1 - lin(0.92, 1, geh)), l: 0.8, r: 0.9, shade: 0.5, nod: 0.6 * phi[1] });
  }
}

// ── 1.02 ──
const WUCHS = (t, s) => [0, 0.12, 0.3, 0.42].map((d, i) => 0.18 + 0.82 * s2(lin(s.a - 0.5 + d, s.w('everything') + 0.12 + d * 0.5, t)) - 0 * i);
function s102(ctx, t, s) {
  const aus = s.w('everything') + 0.3;
  const flackert = t < aus ? 1 - 0.35 * lin(aus - 0.3, aus - 0.22, t) + 0.3 * lin(aus - 0.2, aus - 0.1, t) : 0.95 * (1 - lin(aus, aus + 0.16, t));
  B.maschinen(ctx, t, { wuchs: WUCHS(t, s), licht: clamp(flackert), share: lin(s.a, s.b, t) });
}

// ── 1.03 ──
const WORTE = (t, T, a) => ['happily', 'ever after', 'after'].map((w, i) => { const n = T.G(w, 0, a - 0.2); return s2(lin(n - 0.08, n + [0.42, 0.24, 0.36][i], t)); });
const s103 = (a) => (ctx, t, s) => {
  const nach = s.T.G('after', 0, a);
  const z = 1 + 0.045 * lin(s.a + 0.8, s.b + 0.4, t);
  ctx.save(); ctx.translate(960 * (1 - z), 700 * (1 - z)); ctx.scale(z, z);
  B.schloss(ctx, t, { wort: WORTE(t, s.T, a), linie: lin(nach + 0.24, nach + 1.25, t), zug: at(t, nach + 1.2, 0.35, bk) });
  ctx.restore();
};

// ── 1.04 ──
const links = () => art('s1 left ending', W, H, (c) => B.maschinen(c, 100.7, { licht: 0 }), 0.8);
function s104(ctx, t, s, { nah = 1 } = {}) {
  const K = B.buchKamera(nah);
  const a = s.r('1.03');
  B.buch(ctx, t, { K, innen: [(c) => c.drawImage(links(), 0, 0, W, H), (c) => s103(a)(c, t, s)] });
  const lehnt = at(t, s.w('hoping') - 0.1, 1.1, (x) => bk(x, 0.8));
  const [x, y, h] = [905, 985, 520];
  B.blende(ctx, 0.5, (c) => form(c, [[x - 46, y], [x + 46, y], [x - 60, y + 130], [x - 200, y + 130]], '#2a2058'));
  scaled(ctx, x, y, 1, (c) => du(c, 0, 0, h, { t, back: 1, l: 0.35, r: 1, shade: 0.55, turn: 0.75 * lehnt, nod: 0.3, lean: 60 * lehnt, swing: -0.2 * lehnt }), 0.085 * lehnt);
}

// ── 1.05 to 1.07 ──
const ueber = (t, s) => { const [r, u, i] = [s.r('1.05'), s.T.G('Utopia'), s.T.G('novel about')]; return kf(t, [[r - 0.9, [48, -0.74]], [r + 0.75, [44, -0.71], (x) => x], [u - 0.05, [4.4, 0.03], q4], [i - 0.6, [5.2, 0.035], (x) => x], [i + 1.55, [112, -0.43], q4], [i + 3.6, [122, -0.445], (x) => x]]); };
const s105 = (ctx, t, s) => {
  const u = s.T.G('Utopia');
  const [hoehe, neig] = ueber(t, s);
  B.see(ctx, t, B.seeKamera([hoehe, neig]), {
    stehen: (i) => at(t, u - 0.55 + i * 0.075, 0.95, (x) => bk(s2(x), 0.6)), insel: at(t, u + 0.75, 0.6, s2), schiffX: mix(-33, -8, lin(u - 2.4, u + 3.2, t)),
  });
  B.schriftrolle(ctx, 960, 792, 520, at(t, s.T.G('novel about') + 0.75, 0.6, q4) * (1 - 0), 'THOMAS MORE · 1516');
};

// ── 1.08, 1.09 ──
const TEMPO = 1.7; // metres a second
const halt = (s) => s.T.G('permit') + 0.02;
const strecke = (t, s) => { const h = halt(s); const d = 0.6; const x = clamp((t - (h - d)) / (2 * d)); return TEMPO * (Math.min(t, h - d) - s.r('1.08') + 4 + 2 * d * (x - x * x / 2)); };
const kolonneAn = (t, s) => { const h = halt(s); const kleid = s.T.G('clothes'); const da = s.T.G('Everyone');
  return { strecke: strecke(t, s), vorn: mix(33.5, 18.4, s2(lin(s.T.G('wears') + 0.2, h + 0.35, t))), stau: at(t, h - 0.05, 1.2, s2), amp: 1 - at(t, h - 0.15, 0.5, s2),
    ich: { r: 15, c: 2, dz: 6.2 * (1 - s2(lin(da - 0.55, kleid - 0.2, t))), gelb: 1 - s2(lin(kleid - 0.02, kleid + 0.6, t)) } }; };
function s108(ctx, t, s, { streifen = true } = {}) {
  B.kolonne(ctx, t, kolonneAn(t, s));
  if (streifen) schranke(ctx, t, s);
}
const schranke = (ctx, t, s, a = 1) => { // a roll of paper runs across the road
  const e = at(t, halt(s) - 0.45, 0.72, q4);
  if (e <= 0) return;
  const { x, y, h } = B.STREIFEN;
  const ende = mix(-140, W + 200, e);
  B.blende(ctx, 0.5 * a, (c) => form(c, box(-40, y - h / 2 + 34, ende + 40, h), '#1a1440'));
  ctx.save(); ctx.beginPath(); ctx.rect(-60, y - 200, ende + 60, 400); ctx.clip();
  form(ctx, box(-60, y - h / 2, W + 120, h), B.FLACH);
  B.band3d(ctx, x, y, B.STREIFEN.w, h, { neig: 0 });
  ctx.restore();
  if (e < 0.999) form(ctx, box(ende - 34, y - h / 2 - 7, 68, h + 14), '#d9c39a', sh(ende - 40, 0, ende + 6, 0, '#fffaf0', 0.9), sh(ende + 40, 0, ende, 0, '#7a6680', 0.8));
};

// ── 1.10 ──
const ringZeit = (t, s) => { const [z, f] = [s.T.G('caught twice'), s.T.G('slave')]; const zu = kf(t, [[f - 0.62, 0], [f + 0.02, 0.86, q4], [f + 0.16, 1, xo]]);
  return { rund: zu, metall: s2(lin(f - 0.45, f + 0.1, t)), kerben: [at(t, z + 0.1, 0.16), at(t, z + 0.42, 0.16)], hoch: at(t, f - 0.75, 0.75, q4), neig: mix(0, 0.34, s2(lin(f - 0.8, f - 0.1, t))), schrift: 1 - 0.45 * lin(f - 0.3, f + 0.2, t), wackel: 7 * Math.exp(-7 * Math.max(0, t - f - 0.14)) * Math.sin(40 * Math.max(0, t - f - 0.14)) }; };
function s110(ctx, t, s, extra = {}) {
  const z = ringZeit(t, s);
  const e = s2(lin(s.T.G('they make') - 0.1, s.T.G('slave'), t));
  B.pflock(ctx, t, { ...z, x: mix(960, B.PFLOCK.x, e), y: mix(470, B.PFLOCK.y - 40, e), breit: mix(1500, 1640, e), h: mix(170, 178, e), ...extra });
}

// ── 1.11, 1.12 ──
const kaiZug = (t, s) => 1 + 0.04 * lin(s.T.G('slave') + 1.95, s.T.G('no place') + 1.2, t);
const s111 = (ctx, t, s, extra = {}) => {
  const [pun, no, place] = [s.T.G('pun'), s.T.G('no place'), s.T.G('no place') + 0.24];
  const z = kaiZug(t, s);
  ctx.save(); ctx.translate(960 * (1 - z), 822 * (1 - z)); ctx.scale(z, z);
  B.kai(ctx, t, { tausch: q4(lin(pun - 0.3, pun + 0.8, t)), weg: q4(lin(pun + 0.95, no - 0.35, t)), dreh: (i) => at(t, i < 2 ? no - 0.28 + i * 0.09 : place - 0.3 + (i - 2) * 0.08, 0.62, (x) => bk(s2(x), 0.5)), ...extra });
  ctx.restore();
};

// ── 1.13 to 1.15 ──
const s113Kamera = (t, s) => { const z = mix(1, 1.09, lin(s.T.G('Until') + 0.75, s.T.G('Nobody') + 0.6, t)); return { s: z, x: 960 * (1 - z), y: 480 * (1 - z) }; };
const s113 = (ctx, t, s) => B.lichtung(ctx, t, s113Kamera(t, s));
const turmKamera = (t, s) => { const g = s.T.G('Guards'); const u = q4(lin(g - 0.55, g + 0.35, t)); return { x: mix(-330, 400, u) + 16 * lin(s.a, s.b, t), y: mix(20, -36, u), z: mix(1.2, 1.1, u) }; };
function s114(ctx, t, s, extra = {}) {
  const run = s.T.G('Nobody could run');
  B.turm(ctx, t, { hebt: at(t, run - 0.1, 0.6, s2), kippt: lin(run + 0.42, run + 1.35, t), schnarch: (t - s.a) / 1.5, cam: turmKamera(t, s), ...extra });
}

// ── 1.16 to 1.19 ──
const s116 = (ctx, t, s, { feder = true } = {}) => {
  const ab = s.T.G('Sooner or later') - 0.05;
  B.luecke(ctx, t, { schritt: (i) => lin(ab + i * 0.3, ab + i * 0.3 + 0.75, t), wer: lin(s.T.G('somebody found') - 0.25, s.T.G('in the fence') + 0.7, t), nah: lin(ab - 0.6, s.T.G('A superintelligence') + 0.4, t) });
  if (feder) B.feder(ctx, ...federOrt(t, s));
};
/** It leaves the nest while the guard snores and lands in front of the gap */
const federOrt = (t, s) => {
  const [a, b] = [s.T.G('Sooner or later') - 0.5, s.T.G('Sooner or later') + 1.0];
  const u = lin(a, b, t);
  const e = 1 - (1 - u) ** 1.6;
  return [mix(905, 1180, e) + 90 * Math.sin(u * 9) * (1 - u), mix(170, 930, e), 0.62, mix(-0.6, 1.35, e) + 0.7 * Math.cos(u * 9) * (1 - u)];
};
const s117 = (ctx, t, s, extra = {}) => { const [a, sl] = [s.T.G('A superintelligence'), s.T.G('sleepy')]; B.waechter(ctx, t, { mond: lin(a - 0.1, sl + 0.55, t), falter: lin(a + 0.35, sl - 0.05, t), zu: at(t, sl, 0.4, q4), ...extra }); };
const wandZeit = (t, s) => {
  const [bau, halt, sein, grausam] = [s.T.G('build that fence'), s.T.G('keep it standing'), s.T.G('cruel') - 0.95, s.T.G('cruel')];
  return { lauf: mix(-1, 10, lin(bau - 0.25, bau + 1.0, t)), zu: q4(lin(bau + 0.05, bau + 0.75, t)), sturmAn: s2(lin(halt - 0.35, halt + 0.25, t)) * (1 - s2(lin(sein + 0.1, sein + 1.0, t))), bank: at(t, sein - 0.1, 0.5, (x) => bk(x, 1.2)), kissen: lin(sein + 0.1, sein + 0.75, t), rosen: lin(sein, sein + 1.3, t), blick: s2(lin(grausam - 0.2, grausam + 0.25, t)) };
};
const s118 = (ctx, t, s, extra = {}) => B.wand(ctx, t, { ...wandZeit(t, s), ...extra });
const FLUG = 0.74;
function s119(ctx, t, s) {
  const ende = s.T.MR(1);
  const st = s.w('stop');
  const flug = lin(ende - FLUG - 0.03, ende - 0.03, t);
  const e = s2(flug);
  const ruhe = 1 + 0.02 * s2(lin(st - 1.15, ende, t));
  B.kugel(ctx, t, { x: 960, y: mix(B.KUGEL.y, 400, e), r: mix(B.KUGEL.r * ruhe, 60 / B.LOCH, e), flug });
  // the word goes the only way there is
  const da = at(t, st - 0.04, 0.2, (x) => bk(x, 1.2));
  const w = lin(st + 0.3, ende - 0.1, t);
  if (da > 0 && w < 1) { const g = 118 * da * (1 - s2(w)) + 6; type(ctx, 'stop.', 960, mix(345, 400, s2(w)) + g * 0.3, { size: g, font: 'serif', align: 'center', color: '#26204e' }); }
}

// ── the ways ──
const voll = { s: 1, x: 0, y: 0 };
/** The camera that fills the screen with a leaf (its middle, as high as the leaf) */
const aufBlatt = (r) => { const k = H / r.h; return { s: k, x: 960 - k * (r.x + r.w / 2), y: -k * r.y }; };
const weg = {
  // through the left leaf: its ink is already growing
  w101: { lead: 0.62, dur: 1.2, fn(ctx, u, before, after, t) {
    const r = B.blattRect(B.buchKamera(), 'l');
    const ziel = aufBlatt(r);
    const e = q4(u);
    const cam = zoomTo(voll, ziel, e);
    ctx.save(); ctx.translate(cam.x, cam.y); ctx.scale(cam.s, cam.s); before(ctx); ctx.restore();
    const da = s2(lin(0.04, 0.55, u));
    if (da <= 0) return;
    const [x, y, w, h] = [cam.x + r.x * cam.s, cam.y + r.y * cam.s, r.w * cam.s, r.h * cam.s];
    const mehr = s2(lin(0.6, 1, u)) * 720; // the leaf is narrower than the screen: it widens at the end
    ctx.save(); ctx.beginPath(); ctx.rect(x - mehr, y - 4, w + 2 * mehr, h + 8); ctx.clip();
    ctx.globalAlpha *= da;
    const k = h / H;
    ctx.translate(x + w / 2 - 960 * k, y); ctx.scale(k, k); after(ctx);
    ctx.restore();
  } },
  // the plugs open and are blossoms, every blossom lets the other ending through
  w102: { lead: 0.55, dur: 1.3, fn(ctx, u, before, after, t, s) {
    before(ctx);
    if (u <= 0) return;
    const e = s2(lin(0, 0.92, u));
    const mitten = [[900, 90], [1150, 130], [960, 440], [1120, 520], [330, 380], [1560, 420], [560, 660], [1430, 700], [120, 860], [1780, 900], [960, 1000]];
    ctx.save();
    ctx.beginPath();
    mitten.forEach(([x, y], i) => { const r = 640 * s2(lin(0.03 * (i % 5), 0.62 + 0.03 * (i % 5), u)); if (r < 1) return; for (let k = 0; k < 6; k += 1) { const w = (k / 6) * 6.2832 + i; ctx.moveTo(x + Math.cos(w) * r * 0.55 + r * 0.5, y + Math.sin(w) * r * 0.55); ctx.arc(x + Math.cos(w) * r * 0.55, y + Math.sin(w) * r * 0.55, r * 0.5, 0, 7); } ctx.moveTo(x + r * 0.4, y); ctx.arc(x, y, r * 0.4, 0, 7); });
    ctx.clip();
    B.schloss(ctx, t, { wort: [0, 0, 0], linie: 0, ranken: 0 });
    ctx.restore();
    B.RANKEN.forEach((_, i) => B.ranke(ctx, t, i, { zier: e }));
    if (u > 0.9) B.blende(ctx, s2(lin(0.9, 1, u)), after);
  } },
  // the picture is a page, and beside it stands the other one
  w103: { lead: 0.65, dur: 1.0, fn(ctx, u, before, after) {
    const r = B.blattRect(B.buchKamera(1), 'r');
    const cam = zoomTo(aufBlatt(r), voll, q4(u));
    ctx.save(); ctx.translate(cam.x, cam.y); ctx.scale(cam.s, cam.s); after(ctx); ctx.restore();
    const da = 1 - s2(lin(0.3, 0.75, u));
    if (da <= 0) return;
    const [x, y, w, h] = [cam.x + r.x * cam.s, cam.y + r.y * cam.s, r.w * cam.s, r.h * cam.s];
    const mehr = (1 - s2(lin(0, 0.4, u))) * 720;
    ctx.save(); ctx.beginPath(); ctx.rect(x - mehr, y - 6, w + 2 * mehr, h + 12); ctx.clip();
    const k = h / H; ctx.translate(x + w / 2 - 960 * k, y); ctx.scale(k, k); ctx.globalAlpha *= mehr > 0 ? 1 : da; before(ctx);
    ctx.restore();
  } },
};
const weg2 = {
  // the flourish runs down as ink, and under its line the sea begins
  w104: { lead: 0.32, dur: 1.1, fn(ctx, u, before, after, t) {
    before(ctx);
    if (u <= 0) return;
    const e = q4(u);
    const welle = (x) => mix(690, -60, e) + (60 * Math.sin(x / 210 + u * 5) + 26 * Math.sin(x / 88 - u * 7)) * Math.sin(Math.PI * Math.min(1, u * 1.15));
    const breit = s2(lin(0, 0.34, u)); // it starts at the coach and runs to both sides
    const [l, r] = [mix(1290, -40, breit), mix(1500, W + 40, breit)];
    const linie = Array.from({ length: 61 }, (_, i) => { const x = mix(l, r, i / 60); return [x, welle(x)]; });
    const tief = mix(0, H + 60, s2(lin(0.03, 0.42, u)));
    ctx.save(); ctx.beginPath(); [...linie, ...linie.slice().reverse().map(([x, y]) => [x, Math.max(y + 2, Math.min(H + 60, y + tief))])].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.clip(); ctx.globalAlpha *= s2(lin(0, 0.14, u));
    after(ctx); ctx.restore();
    B.strichweg(ctx, linie, 11 * (1 - lin(0.9, 1, u)) + 1, '#c98f34', s2(lin(0, 0.25, u)) * (1 - lin(0.9, 1, u))); B.strichweg(ctx, linie.map(([x, y]) => [x, y + 9]), 5, '#0f3947', s2(lin(0, 0.25, u)) * (1 - lin(0.9, 1, u)));
    void t;
  } },
  // the smoke of the towns comes nearer from above and is a column of coats
  w107: { lead: 0.62, dur: 1.15, fn(ctx, u, before, after, t, s) {
    const e = q4(u);
    const k = mix(1, 3.4, e ** 1.3);
    ctx.save(); ctx.translate(960, 420); ctx.scale(k, k); ctx.translate(-960, -420 - 60 * e); before(ctx); ctx.restore();
    const da = s2(lin(0.3, 0.8, u));
    if (da > 0) B.blende(ctx, da, after);
    if (u >= 1) return;
    const [K, M, an] = [B.seeKamera(ueber(t, s)), B.MENGE, kolonneAn(t, s)];
    let i = 0;
    for (let r = 4; r < 18; r += 1) for (let c = -7; c <= 7; c += 1) { // every puff knows its coat
      const st = B.STAEDTE[(i += 1) % 13];
      const [sx, sy, sk] = K.p(st[0], 8 + 12 + B.RAUCH * ((i * 7) % 11) / 10, st[1]);
      const von = [960 + (sx - 960) * k, 420 + (sy - 480 - 60 * e + 60) * k];
      const [nx, ny, nk] = M.p(c * B.REIHE.dx, 1.0, Math.max(3.4, an.vorn - r * B.REIHE.dz));
      const v = s2(lin(0.1 + 0.02 * ((r + c + 20) % 6), 0.8, u));
      const [x, y, rad] = [mix(von[0], nx, v), mix(von[1], ny, v), mix(2.6 * sk * k, 0.52 * nk, v) * (1 - lin(0.8, 1, u)) * s2(lin(0, 0.2, u))];
      if (rad > 0.5) form(ctx, (q) => q.ellipse(x, y, rad, rad * mix(1, 1.5, v), 0, 0, 7), '#cbbf9f', sh(x - rad, y - rad, x + rad * 0.3, y + rad * 0.3, '#f8efd6', 0.8), sh(x + rad, y + rad, x, y, '#5e5570', 0.6));
    }
  } },
  // the strip stays, everything above it goes up, everything below it goes down
  w109: { lead: 0.5, dur: 1.1, fn(ctx, u, before, after, t, s) {
    const e = q4(u);
    B.pflock(ctx, t, { ring: false, hoch: 0 });
    const { y, h } = B.STREIFEN;
    const [oben, unten] = [mix(y - h / 2, -20, e), mix(y + h / 2, H + 30, e)];
    const shot = { ...s };
    for (const [a, b, weg0] of [[0, oben, oben - (y - h / 2)], [unten, H, unten - (y + h / 2)]]) { if (b <= a) continue; ctx.save(); ctx.beginPath(); ctx.rect(0, a, W, b - a); ctx.clip(); ctx.translate(0, weg0); s108(ctx, t, shot, { streifen: false }); ctx.restore(); }
    const [mx, my, mb, mh] = [960, mix(y, 470, e), 1500, mix(h, 170, e)];
    const rest = 1 - s2(lin(0.15, 0.7, u));
    if (rest > 0) for (const seite of [-1, 1]) { const x0 = seite < 0 ? mix(210, -80, 1 - rest) - 0 : mix(1710, W + 80, 1 - rest); form(ctx, box(seite < 0 ? -60 : x0, my - mh / 2, seite < 0 ? Math.max(0, x0 * rest + 60) : W + 60 - x0, mh), B.FLACH); }
    B.band3d(ctx, mx, my, mb, mh, { neig: 0 });
    if (u < 0.16) B.blende(ctx, 1 - s2(lin(0, 0.16, u)), before);
    if (u > 0.86) B.blende(ctx, s2(lin(0.86, 1, u)), after);
  } },
};
const weg3 = {
  // the ring tilts until we look through it, rolls to the quay and is the O
  w110: { lead: 0.55, dur: 1.3, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const e = q4(lin(0.05, 0.92, u));
    const z = ringZeit(s.T.G('slave') + 1, s);
    B.pflock(ctx, t, { ...z, x: B.PFLOCK.x, y: B.PFLOCK.y - 40, breit: 1640, h: 178, ring: false, hoch: 1 - s2(lin(0, 0.42, u)) });
    // the harbour comes through, its letters rise from behind the quay
    B.blende(ctx, s2(lin(0.12, 0.6, u)), (c) => s111(c, t, s, { ohneO: 1, auf: (i) => xo(lin(0.34 + 0.05 * Math.abs(i - 3), 0.78 + 0.05 * Math.abs(i - 3), u)) }));
    const [x, y] = [mix(B.PFLOCK.x, B.kaiO.x, e), mix(B.PFLOCK.y - 40, B.kaiO.y, e) - 90 * Math.sin(Math.PI * e)];
    const auf = s2(lin(0, 0.42, u));
    const breit = mix(1640, 1180, auf);
    const R = breit / (2 * Math.PI);
    const flach = s2(lin(0.3, 0.42, u));
    if (flach < 1) B.band3d(ctx, x, y + R * Math.sin(mix(0.34, 1.45, auf)) * mix(0.5, 1, auf), breit, 178 * (1 - 0.5 * auf), { ...z, neig: mix(0.34, 1.45, auf) });
    const f = s2(lin(0.44, 0.86, u)); // the circle stretches into the letter
    if (flach > 0) B.blende(ctx, flach * (1 - lin(0.86, 1, u)), (c) => form(c, B.ringpfad(x, y, mix(R + 14, 108, f), mix(R + 14, 224, f), mix(38, 62, f), f), mixHex('#8d95a8', '#7d9a96', stufe(f)), sh(x - 150, y - 200, x + 40, y + 40, '#fbf3d2', 0.95), sh(x + 160, y + 200, x + 10, y + 10, '#1c4452', 0.9)));
    if (u < 0.14) B.blende(ctx, 1 - s2(lin(0, 0.14, u)), before);
    if (u > 0.84) B.blende(ctx, lin(0.84, 0.97, u), (c) => B.turmDrehen(c, B.KAI.x(3), B.KAI.y, B.KAI.k, 'O', 'L', 0));
  } },
};
const weg4 = {
  // the O of NO lies down, grows and is the fence
  w112: { lead: 0.42, dur: 1.2, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const R = B.RINGBILD;
    const e = q4(lin(0, 0.78, u));
    const z = kaiZug(t, s);
    const [x0, y0] = [960 + (B.KAI.x(1) - 960) * z, 822 + (B.KAI.y - 200 * B.KAI.k - 822) * z];
    const [x, y, a, b] = [mix(x0, R.x, e), mix(y0, R.y, e), mix(106, R.rx + 14, e ** 1.15), mix(224, R.ry + 14, e ** 1.15)];
    const d = mix(62, 40, e);
    before(ctx);
    const da = s2(lin(0.56, 0.86, u));
    if (da > 0) B.blende(ctx, da, after);
    const an = s2(lin(0, 0.16, u));
    ctx.save(); ctx.globalAlpha *= an; ctx.beginPath(); B.ringpfad(x, y, a - d * 0.5, b - d * 0.5, 1e5, 1 - lin(0, 0.5, u))(ctx); ctx.clip();
    const k = Math.max(a / (R.rx + 14), b / (R.ry + 14), 0.4);
    ctx.save(); ctx.translate(x, y); ctx.scale(mix(k, 1, lin(0.8, 1, u)), mix(k, 1, lin(0.8, 1, u))); ctx.translate(-R.x, -R.y); after(ctx); ctx.restore();
    ctx.restore();
    const weg0 = an * (1 - s2(lin(0.8, 1, u)));
    B.blende(ctx, weg0, (c) => form(c, B.ringpfad(x, y, a, b, d, 1 - lin(0, 0.5, u)), mixHex('#d9c7a4', '#8a6a5c', stufe(e)), sh(x - a, y - b, x + a * 0.2, y + b * 0.2, '#fffbe6', 0.9 * (1 - 0.5 * e)), sh(x + a, y + b, x, y, '#4a3046', 0.85)));
    // it splits into posts
    const riss = s2(lin(0.35, 0.65, u)) * weg0;
    if (riss > 0) for (let i = 0; i < 104; i += 1) { const w = (i / 104) * 2 * Math.PI; B.strichweg(ctx, [[x + Math.cos(w) * (a - d), y + Math.sin(w) * (b - d)], [x + Math.cos(w) * (a + 2), y + Math.sin(w) * (b + 2)]], 4, '#20183a', riss); }
  } },
  // up to the watchtower, through the open side of its hut
  w113: { lead: 0.8, dur: 1.4, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const Z = s113Kamera(t, s);
    const [hx, hy] = [Z.x + Z.s * B.TURMORT[0], Z.y + Z.s * B.TURMORT[1]];
    const [hb, hh] = [104, 104 * (H / W)];
    const e = q4(u);
    const ziel = { s: W / hb, x: 960 - (W / hb) * hx, y: 540 - (W / hb) * hy };
    const cam = zoomTo(voll, ziel, e);
    ctx.save(); ctx.translate(cam.x, cam.y); ctx.scale(cam.s, cam.s); before(ctx); ctx.restore();
    form(ctx, box(0, 0, W, H), rgba('#0c1a30', stufe(0.6 * s2(lin(0.38, 0.66, u)))));
    const [w, h] = [hb * cam.s, hh * cam.s];
    const [x, y] = [cam.x + hx * cam.s, cam.y + hy * cam.s];
    ctx.save(); ctx.globalAlpha *= s2(lin(0.08, 0.4, u)); ctx.beginPath(); ctx.rect(x - w / 2, y - h / 2, w, h); ctx.clip(); ctx.translate(x, y); ctx.scale(w / W, w / W); ctx.translate(-960, -540); after(ctx); ctx.restore();
  } },
  // a feather falls out of the nest, past the platform, down to the grass
  w115: { lead: 0.5, dur: 1.15, fn(ctx, u, before, after, t, s) {
    const e = q4(u);
    const D = 1235;
    ctx.save(); ctx.translate(0, D * (1 - e)); s116(ctx, t, s, { feder: u >= 1 }); ctx.restore();
    if (e < 1) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, Math.max(0, D * (1 - e))); ctx.clip(); ctx.translate(0, -D * e); before(ctx); ctx.restore(); if (D * (1 - e) < H + 40) form(ctx, box(-10, D * (1 - e) - 130, W + 20, 136), '#1a1230', sh(0, D * (1 - e) + 12, 0, D * (1 - e) - 60, '#6a4a4a', 0.7)); }
    if (e < 1) { const [x, y, k, w] = federOrt(t, s); B.feder(ctx, x, y, k, w, s2(lin(0, 0.12, u))); }
  } },
  // the round heel of the boot lights up, rises and never closes again
  w116: { lead: 0.55, dur: 1.1, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const e = q4(lin(0.12, 0.9, u));
    ctx.save(); ctx.translate(0, 420 * e); before(ctx); ctx.restore();
    form(ctx, box(0, 0, W, H), rgba('#071427', stufe(0.85 * s2(lin(0.06, 0.45, u)))));
    B.blende(ctx, s2(lin(0.26, 0.7, u)), (c) => { c.save(); c.translate(0, -160 * (1 - q4(u))); s117(c, t, s, { ohneAuge: 1 }); c.restore(); });
    const A = B.AUGE;
    const [x, y] = [mix(B.absatz[0], A.x, e), mix(B.absatz[1], A.y, e)];
    const r = mix(30, A.r, e);
    const da = s2(lin(0, 0.2, u));
    ctx.save(); ctx.globalAlpha *= da; ctx.translate(x, y); ctx.scale(1, mix(0.45, 1, s2(lin(0, 0.5, u)))); form(ctx, circlePts(0, 0, r - 3), rgba('#071a30', stufe(e))); B.auge(ctx, 0, 0, r, { k: mix(0.4, 1, e) }); ctx.restore();
    if (u > 0.8) B.blende(ctx, s2(lin(0.8, 1, u)), after);
  } },
  // the posts under the tower grow until they are all there is
  w117: { lead: 0.42, dur: 1.1, fn(ctx, u, before, after, t, s) {
    before(ctx);
    if (u <= 0) return;
    if (u >= 1) return after(ctx);
    const e = q4(u);
    ctx.save(); ctx.beginPath();
    const kante = [];
    for (let i = -1; i < 15; i += 1) { const g = q4(lin(0.03 * Math.abs(i - 6.67), 0.72 + 0.03 * Math.abs(i - 6.67), u)); const x = B.REIHE17.x(i); const o = mix(B.REIHE17.y, -80, g); ctx.moveTo(x - 76, H + 10); ctx.lineTo(x - 76, o + 66); ctx.lineTo(x, o); ctx.lineTo(x + 76, o + 66); ctx.lineTo(x + 76, H + 10); ctx.closePath(); kante.push([x, o]); }
    ctx.clip(); ctx.globalAlpha *= s2(lin(0, 0.3, u)); s118(ctx, t, s, { ohneDu: true }); ctx.restore();
    ctx.save(); ctx.translate(0, 560 * (1 - q4(lin(0.02, 0.72, u)))); B.duWand(ctx, t, { blick: 0 }); ctx.restore();
    const licht = lin(0, 0.12, u) * (1 - s2(lin(0.7, 1, e)));
    for (const [x, o] of kante) B.strichweg(ctx, [[x - 68, o + 66], [x, o], [x + 68, o + 66]], 7, '#9ff0ff', licht);
  } },
  // post after post turns to glass, then the wall bends round you and is a ball
  w118: { lead: 0.5, dur: 1.25, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const zu = q4(lin(0.22, 1, u));
    const Z = { ...B.KUGEL, r: B.KUGEL.r };
    const rund = { x: 960, y: mix(-180, Z.y, zu), r: mix(1600, Z.r, zu) };
    const st = wandZeit(t, s);
    ctx.save();
    if (zu > 0) B.kugel(ctx, t, { ...rund, ohneDu: true, glas: s2(lin(0.3, 0.7, u)), loch: s2(lin(0.6, 0.95, u)) });
    const rest = (i) => 1 - s2(lin(0.02 + 0.045 * Math.abs(i - 6.67), 0.2 + 0.045 * Math.abs(i - 6.67), u));
    // the old picture stays where its post is not yet glass
    if (u < 0.62) { if (zu <= 0) B.kugel(ctx, t, { ...rund, ohneDu: true, glas: 0, loch: 0 }); for (let i = -1; i < 15; i += 1) { const a = rest(i); if (a <= 0) continue; ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.rect(B.WAND.x(i) - 75, 0, 150, H); ctx.clip(); ctx.beginPath(); ctx.arc(rund.x, rund.y, rund.r, 0, 7); ctx.clip(); s118(ctx, t, s, { ohneDu: true }); ctx.restore(); } }
    ctx.restore();
    const [a, b] = [B.DUWAND, B.duInKugel(Z)];
    const [x, y, h] = [mix(a.x, b.x, zu), mix(a.y, b.y, zu), mix(a.h, b.h, zu)];
    const heb = lin(0.2, 0.75, u);
    if (u < 0.2) B.duWand(ctx, t, { blick: st.blick });
    if (u > 0.08) B.blende(ctx, lin(0.08, 0.2, u), (c) => { B.blende(c, 0.5, (q) => form(q, (z) => z.ellipse(x, y + 3, 0.2 * h, 0.028 * h, 0, 0, 7), '#28304e')); B.duGlas(c, x, y, h, { t, heb }); });
    if (u >= 0.2) { const f = lin(0.2, 0.42, u) ** 2; schuh(ctx, x + 0.27 * h, y - mix(0.36, 0.01, f) * h, 0.17 * h, { rot: 1.1 * (1 - f), l: 0.9, r: 0.6 }); }
  } },
};
const fn = (w) => ({ k: 'fn', ...w });

export default (T) => [
  { id: '1.01', draw: s101, fast: (s) => [[s.T.G('probably') - 0.2, s.T.G('probably') + 3.0]], out: fn(weg.w101) },
  { id: '1.02', draw: s102, out: fn(weg.w102) },
  { id: '1.03', draw: s103(T.G('In the other')), out: fn(weg.w103) },
  { id: '1.04', draw: s104, out: fn(weg2.w104) },
  { id: '1.05', draw: s105, fast: (s) => [[s.T.G('Utopia') - 0.5, s.T.G('Utopia') + 1.6]], out: fn(weg2.w107) },
  { id: '1.08', draw: s108, out: fn(weg2.w109) },
  { id: '1.10', draw: s110, out: fn(weg3.w110) },
  { id: '1.11', draw: s111, fast: (s) => [[s.T.G('no place') - 0.3, s.T.G('no place') + 1.3]], out: fn(weg4.w112) },
  { id: '1.13', draw: s113, out: fn(weg4.w113) },
  { id: '1.14', draw: s114, fast: (s) => [[s.T.G('Nobody could run') + 0.4, s.T.G('Guards') + 0.4]], out: fn(weg4.w115) },
  { id: '1.16', draw: s116, out: fn(weg4.w116) },
  { id: '1.17', draw: s117, out: fn(weg4.w117) },
  { id: '1.18', draw: s118, fast: (s) => [[s.T.G('build that fence') - 0.2, s.T.G('build that fence') + 0.9], [s.T.G('cruel') - 0.95, s.T.G('cruel') + 0.1]], out: fn(weg4.w118) },
  { id: '1.19', draw: s119, fast: (s) => [[s.T.MR(1) - 0.9, s.T.MR(1)]] },
];
