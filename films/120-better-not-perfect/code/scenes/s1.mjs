// Film 120 · station 1, the fence: 1.01 to 1.19. Own parts: lib/s1_teile.mjs, things of the whole film: lib/f120_teile.mjs
import { art, at, bk, clamp, form, H, kf, lin, mix, mixHex, q4, rgba, s2, scaled, sh, spline, type, W, xi, xo, zoomTo } from '../../../../bausatz/index.mjs';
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
    const weit = at(t, s.w('probably') + 0.06, 1.75, s2) ** 1.4; // the page runs out from under the pearl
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
const IM_ANDEREN = (T) => T.G('In the other');
const s103 = (a) => (ctx, t, s) => {
  const nach = s.T.G('after', 0, a);
  const z = 1 + 0.045 * lin(a + 0.8, s.r('1.04') + 0.4, t); // the same on the screen and on the leaf of 1.04
  ctx.save(); ctx.translate(960 * (1 - z), 700 * (1 - z)); ctx.scale(z, z);
  B.schloss(ctx, t, { wort: WORTE(t, s.T, a), linie: lin(nach + 0.24, nach + 1.25, t), zug: at(t, nach + 1.2, 0.35, bk) });
  ctx.restore();
};

// ── 1.04 ──
const links = () => art('s1 left ending', W, H, (c) => B.maschinen(c, 100.7, { licht: 0 }), 0.8);
const s104Buch = (ctx, t, s) => B.buch(ctx, t, { K: B.buchKamera(1), innen: [(c) => c.drawImage(links(), 0, 0, W, H), (c) => s103(IM_ANDEREN(s.T))(c, t, s)] });
function s104Du(ctx, t, s) {
  const lehnt = at(t, s.T.G('hoping', 0, s.r('1.04') - 0.3) - 0.1, 1.1, (x) => bk(x, 0.8));
  const [x, y, h] = [905, 985, 520];
  B.blende(ctx, 0.5, (c) => form(c, [[x - 46, y], [x + 46, y], [x - 60, y + 130], [x - 200, y + 130]], '#2a2058'));
  scaled(ctx, x, y, 1, (c) => du(c, 0, 0, h, { t, back: 1, l: 0.35, r: 1, shade: 0.55, turn: 0.75 * lehnt, nod: 0.3, lean: 60 * lehnt, swing: -0.2 * lehnt }), 0.085 * lehnt);
}

const s104 = (ctx, t, s) => { s104Buch(ctx, t, s); s104Du(ctx, t, s); };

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
const kolonneAn = (t, s) => { const h = halt(s); const kleid = s.T.G('clothes'); const da = s.T.G('Everyone', 0, s.r('1.08') - 0.4); // the hook has the word too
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
const schnipselAn = (ctx, t, s) => { const z = s.T.G('caught twice'); B.schnipsel(ctx, 1410, t - z - 0.14); B.schnipsel(ctx, 1522, t - z - 0.46); };
function s110(ctx, t, s, extra = {}) {
  const z = ringZeit(t, s);
  const f = s.T.G('slave');
  const e = s2(lin(s.T.G('they make') - 0.1, f, t));
  B.pflock(ctx, t, { ...z, halter: 1, x: mix(960, B.PFLOCK.x, e), y: mix(470, B.PFLOCK.y - 40, e), breit: mix(1500, 1640, e), h: mix(170, 178, e), ...extra });
  B.klemmen(ctx, 1, bk(lin(f - 0.8, f - 0.56, t), 0.8)); // they let go, and the paper snaps together
  schnipselAn(ctx, t, s);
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
const s113Kamera = (t, s) => { const z = mix(1, 1.035, lin(s.T.G('Until') + 0.75, s.T.G('Nobody could run') + 0.6, t)); return { s: z, x: 1250 * (1 - z), y: 1050 * (1 - z) }; }; // about you at the edge, so that you stay in the picture
const s113 = (ctx, t, s) => B.lichtung(ctx, t, s113Kamera(t, s));
const turmKamera = (t, s) => { const g = s.T.G('Guards'); const u = q4(lin(g - 0.55, g + 0.35, t)); return { x: mix(-330, 400, u) + 16 * lin(s.a, s.b, t), y: mix(20, -36, u), z: mix(1.2, 1.1, u) }; };
function s114(ctx, t, s, extra = {}) {
  const run = s.T.G('Nobody could run');
  B.turm(ctx, t, { hebt: at(t, run - 0.1, 0.6, s2), kippt: lin(run + 0.42, run + 1.35, t), schnarch: (t - s.a) / 1.5, cam: turmKamera(t, s), ...extra });
}

// ── 1.16 to 1.19 ──
const SI = (s) => s.T.G('A superintelligence', 0, s.T.G('Sooner or later')); // the hook says the same two words
const nah116 = (t, s) => lin(s.T.G('Sooner or later') - 0.6, SI(s) + 0.5, t);
const s116 = (ctx, t, s, { feder = true } = {}) => {
  const ab = s.T.G('Sooner or later');
  B.luecke(ctx, t, { schritt: (i) => lin(ab + i * 0.16, ab + i * 0.16 + 0.95, t), wer: lin(s.T.G('somebody found') - 0.1, SI(s) + 0.5, t), nah: nah116(t, s) });
  if (feder) B.feder(ctx, ...federOrt(t, s));
};
/** It leaves the nest while the guard snores, and lies down where the light gets out */
const federOrt = (t, s) => {
  const [a, b] = [s.T.G('Sooner or later') - 0.5, s.T.G('Sooner or later') + 0.95];
  const u = lin(a, b, t);
  const e = 1 - (1 - u) ** 1.6;
  return [mix(905, 842, e) + 110 * Math.sin(u * 9) * (1 - u), mix(170, 338, e), mix(0.62, 0.46, e), mix(-0.6, 2.5, e) + 0.7 * Math.cos(u * 9) * (1 - u)];
};
const s117 = (ctx, t, s, extra = {}) => { const [a, sl] = [SI(s), s.T.G('sleepy')]; B.waechter(ctx, t, { mond: lin(a - 0.75, sl + 0.75, t), falter: lin(a + 0.35, sl - 0.05, t), zu: at(t, sl, 0.4, q4), ...extra }); };
const wandZeit = (t, s) => {
  const [bau, halt, sein, grausam] = [s.T.G('build that fence'), s.T.G('keep it standing'), s.T.G('cruel') - 0.95, s.T.G('cruel')];
  return { zu: lin(bau - 0.08, bau + 0.82, t), strahl: s2(lin(bau - 0.45, bau - 0.1, t)) * (1 - s2(lin(bau + 0.7, bau + 1.1, t))), lauf: mix(-1, 20.5, lin(bau + 0.72, bau + 1.75, t)), sturmAn: s2(lin(halt - 0.2, halt + 0.35, t)) * (1 - s2(lin(sein, sein + 0.85, t))), bank: at(t, sein - 0.1, 0.5, (x) => bk(x, 1.2)), kissen: lin(sein + 0.1, sein + 0.75, t), rosen: lin(sein - 0.05, sein + 1.2, t), blick: s2(lin(grausam - 0.2, grausam + 0.25, t)) };
};
const s118 = (ctx, t, s, extra = {}) => B.wand(ctx, t, { ...wandZeit(t, s), ...extra });
const FLUG = 0.72;
function s119(ctx, t, s) {
  const ende = s.T.MR(1);
  const st = s.w('stop');
  const flug = lin(ende - FLUG, ende - 0.04, t);
  const e = s2(flug);
  const ruhe = 1 + 0.02 * s2(lin(st - 1.15, ende, t));
  B.kugel(ctx, t, { x: 960, y: mix(B.KUGEL.y, 400, e), r: mix(B.KUGEL.r * ruhe, 60 / B.LOCH, e), flug });
  // the word stays with us while the ball closes round it, and goes the only way there is at the very last moment
  const da = at(t, st - 0.05, 0.2, (x) => bk(x, 1.2));
  const w = s2(lin(ende - 0.24, ende - 0.05, t));
  if (da > 0 && w < 1) { const g = 128 * da * (1 - w) + 2; type(ctx, 'stop.', 960, mix(mix(352, 412, e), 400, w) + g * 0.3, { size: g, font: 'serif', align: 'center', color: '#26204e' }); }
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
    ctx.drawImage(art('s1 castle at rest', W, H, (c) => B.schloss(c, s.r('1.03') + 0.7, { wort: [0, 0, 0], linie: 0, ranken: 0 })), 0, 0, W, H);
    ctx.restore();
    B.RANKEN.forEach((_, i) => B.ranke(ctx, t, i, { zier: e }));
    if (u > 0.9) B.blende(ctx, s2(lin(0.9, 1, u)), after);
  } },
  // the picture is a page, and beside it stands the other one
  w103: { lead: 0.65, dur: 1.0, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const r = B.blattRect(B.buchKamera(1), 'r');
    const cam = zoomTo(aufBlatt(r), voll, q4(u));
    const mit = (y, draw) => { ctx.save(); ctx.translate(cam.x, cam.y + y); ctx.scale(cam.s, cam.s); draw(ctx, t, s); ctx.restore(); };
    mit(0, s104Buch);
    const [x, y, w, h] = [cam.x + r.x * cam.s, cam.y + r.y * cam.s, r.w * cam.s, r.h * cam.s];
    const mehr = (1 - s2(lin(0, 0.4, u))) * 720; // the leaf is narrower than the screen
    B.blende(ctx, 1 - s2(lin(0.8, 1, u)), (c) => { // by now both of them show the same
      c.beginPath(); c.rect(x - mehr, y - 6, w + 2 * mehr, h + 8); c.clip();
      const k = h / H; c.translate(x + w / 2 - 960 * k, y); c.scale(k, k); before(c);
    });
    if (mehr > 1) for (const d of [-1, 1]) { const kante = d < 0 ? x - mehr : x + w + mehr; form(ctx, box(kante - 3, y, 6, h), '#fff3da', sh(kante + 3 * d, 0, kante - 3 * d, 0, '#c3b0c4', 0.8)); }
    mit(980 * (1 - s2(lin(0, 0.62, u))), s104Du); // and you come up from below
  } },
};
const weg2 = {
  // the gold runs off the leaf, down over the page, and comes back up as the crest of a sea
  w104: { lead: 0.32, dur: 1.1, fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    before(ctx);
    const gold = (pts, dick, a = 1) => { B.strichweg(ctx, pts, dick * 1.5, '#8a6aa8', 0.35 * a); B.strichweg(ctx, pts, dick, '#c98f34', a); B.strichweg(ctx, pts.map(([x, y]) => [x - 1, y - 2]), dick * 0.3, '#ffeab0', a); };
    const faden = spline([[1330, 640], [1392, 700], [1356, 770], [1400, 850], [1448, 930], [1412, 1010], [1430, 1120]], 60);
    gold(B.teil(faden, s2(lin(0, 0.24, u))), 9, s2(lin(0, 0.08, u)));
    const e = q4(lin(0.08, 1, u));
    const lebt = Math.sin(Math.PI * lin(0.08, 0.98, u));
    const welle = (x) => mix(H + 60, -40, e) + (46 * Math.sin(x / 230 + u * 7) + 22 * Math.sin(x / 96 - u * 9)) * lebt - 190 * Math.exp(-(((x - 1420) / 330) ** 2)) * lebt * (1 - e); // it starts where the gold went down
    const linie = Array.from({ length: 81 }, (_, i) => { const x = -20 + i * 24.5; return [x, welle(x)]; });
    ctx.save(); ctx.beginPath(); [...linie, [W + 40, H + 80], [-40, H + 80]].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.clip(); after(ctx); ctx.restore();
    B.strichweg(ctx, linie.map(([x, y]) => [x, y + 26 + 6 * Math.sin(x / 60 + t * 3)]), 5, '#e6f2d2', 0.7); B.strichweg(ctx, linie.map(([x, y]) => [x, y + 12]), 7, '#0f3947', 0.8);
    gold(linie, 11);
  } },
  // we go down: one of the fields is a square, its rows are people
  w107: { lead: 0.62, dur: 1.15, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const e = s2(lin(0, 1, u)) ** 1.15;
    const [K, M] = B.sinkflug(ueber(t, s), e);
    B.see(ctx, t, K, { stehen: () => 1, insel: 1 });
    const weit = lin(0.58, 0.94, e) ** 2;
    const halb = mix(10.4, 110, weit);
    B.blende(ctx, s2(lin(0, 0.24, u)), (c) => B.kolonne(c, t, { ...kolonneAn(t, s), K: M, feld: [-halb, halb, mix(4.8, 3.3, weit), mix(25.2, 240, weit)] }));
    B.schriftrolle(ctx, 960, 792, 520, 1 - s2(lin(0, 0.26, u)), 'THOMAS MORE · 1516');
  } },
  // the strip stays, everything above it goes up, everything below it goes down, and two posts were waiting for it
  w109: { lead: 0.5, dur: 1.1, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const e = q4(u);
    B.pflock(ctx, t, { ring: false, hoch: 0, halter: 1 });
    const { y, h } = B.STREIFEN;
    const [oben, unten] = [mix(y - h / 2, -20, e), mix(y + h / 2, H + 30, e)];
    for (const [a, b, weg0] of [[0, oben, oben - (y - h / 2)], [unten, H, unten - (y + h / 2)]]) { if (b <= a) continue; ctx.save(); ctx.beginPath(); ctx.rect(0, a, W, b - a); ctx.clip(); ctx.translate(0, weg0); s108(ctx, t, s, { streifen: false }); ctx.restore(); }
    const [mx, my, mb, mh] = [960, mix(y, 470, e), 1500, mix(h, 170, e)];
    const rest = 1 - s2(lin(0.15, 0.7, u));
    B.blende(ctx, 0.5 * (1 - s2(lin(0, 0.35, u))), (c) => form(c, box(-40, my - mh / 2 + 34, W + 240, mh), '#1a1440')); // the shadow of the strip
    if (rest > 0) for (const [a, b] of [[mix(212, -60, rest), 212], [1708, mix(1708, W + 60, rest)]]) form(ctx, box(a, my - mh / 2, b - a, mh), B.FLACH);
    B.band3d(ctx, mx, my, mb, mh, { neig: 0, kerben: ringZeit(t, s).kerben });
    B.klemmen(ctx, s2(lin(0.6, 0.74, u)), 1 - bk(lin(0.68, 1, u), 0.8));
    schnipselAn(ctx, t, s);
  } },
};
const weg3 = {
  // the ring tilts until we look through it, rolls to the quay and is the O
  w110: { lead: 0.55, dur: 1.3, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const e = q4(lin(0.05, 0.92, u));
    const auf = s2(lin(0, 0.42, u));
    const [x, y] = [mix(B.PFLOCK.x, B.kaiO.x, e), mix(B.PFLOCK.y - 40, B.kaiO.y, e) - 90 * Math.sin(Math.PI * e)];
    const [breit, neig] = [mix(1640, 1180, auf), mix(0.34, 1.45, auf)];
    const R = breit / (2 * Math.PI);
    const ring = { ...ringZeit(s.T.G('slave') + 1, s), neig };
    const durch = auf < 0.6; // so long the stake is still in the ring
    // stake, posts and houses go into the ground
    B.pflock(ctx, t, { ...ring, x, y: y + R * Math.sin(neig) * (mix(0.5, 1, auf) - 0.5), breit, h: 178 * (1 - 0.5 * auf), ring: durch, hoch: 1 - auf, halter: 1 - auf, versinkt: auf });
    B.klemmen(ctx, 1, 1, 1 - auf);
    schnipselAn(ctx, t, s);
    // another night, and its quay comes up in front of it. Behind the quay the letters rise
    s111(ctx, t, s, { ohneO: 1, himmel: s2(lin(0.24, 0.56, u)), hub: 620 * (1 - q4(lin(0.04, 0.66, u))), auf: (i) => xo(lin(0.44 + 0.04 * Math.abs(i - 3), 0.8 + 0.04 * Math.abs(i - 3), u)) });
    const flach = s2(lin(0.35, 0.41, u));
    const dick = s2(lin(0.37, 0.5, u)); // seen from above the band is thin, and gets the strength of a letter
    if (!durch && flach < 1) B.band3d(ctx, x, y + R * Math.sin(neig) * mix(0.5, 1, auf), breit, 178 * (1 - 0.5 * auf), ring);
    const f = s2(lin(0.44, 0.86, u)); // the circle stretches into the letter
    if (flach > 0) B.blende(ctx, flach * (1 - lin(0.86, 1, u)), (c) => form(c, B.ringpfad(x, y, mix(R + 14 * dick, 108, f), mix(R + 14 * dick, 224, f), mix(mix(11, 38, dick), 62, f), f), mixHex('#8d95a8', '#7d9a96', stufe(f)), sh(x - 150, y - 200, x + 40, y + 40, '#fbf3d2', 0.95), sh(x + 160, y + 200, x + 10, y + 10, '#1c4452', 0.9)));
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
  // up to the watchtower and into its hut: it is dark in there until we are close
  w113: { lead: 0.8, dur: 1.4, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const h = B.HUETTE;
    const k = (2 * h.b * 0.94) / W; // the next picture, as small as it hangs in the opening
    const cam = zoomTo(s113Kamera(t, s), { s: 1 / k, x: 960 - h.x / k, y: 540 - h.y / k }, mix(q4(u), s2(u), 0.6));
    const nah = s2(lin(2, 3.9, cam.s));
    const [nx, ny, nw, nh] = B.NAH;
    const ganz = cam.x + nx * cam.s < -20 && cam.y + ny * cam.s < -20 && cam.x + (nx + nw) * cam.s > W + 20 && cam.y + (ny + nh) * cam.s > H + 20;
    if (nah < 1 || !ganz) B.lichtung(ctx, t, cam);
    if (nah <= 0) return;
    scaled(ctx, cam.x, cam.y, cam.s, (g) => {
      B.blende(g, nah, B.turmUmgebung);
      g.beginPath(); g.rect(h.x - 130, h.y - 130, 260, 176); g.clip(); // its legs stand behind other things
      B.wachturm(g, (c) => {
        const zu = 1 - s2(lin(0.4, 0.8, u));
        if (zu < 1) scaled(c, h.x, h.y, k, (q) => { q.translate(-960, -540); after(q); });
        if (zu > 0) form(c, box(h.x - 60, h.y - 50, 120, 100), rgba('#1a1534', stufe(zu)));
      });
    });
  } },
  // a feather falls out of the nest, over the edge of the platform, and we look down after it
  w115: { lead: 0.5, dur: 1.15, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const e = q4(u);
    const kante = 1235 * (1 - e);
    const z = mix(0.8, 1, e);
    ctx.save(); ctx.translate(960, 540 + 90 * (1 - e)); ctx.scale(z, z); ctx.translate(-960, -540); s116(ctx, t, s, { feder: false }); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, Math.max(0, kante)); ctx.clip(); ctx.translate(0, kante - 1235); before(ctx); ctx.restore();
    if (kante < H + 40) form(ctx, box(-10, kante - 130, W + 20, 136), '#1a1230', sh(0, kante + 12, 0, kante - 60, '#6a4a4a', 0.7));
    const [x, y, k, w] = federOrt(t, s); B.feder(ctx, x, y, k, w, s2(lin(0, 0.12, u)));
  } },
  // the head of the post beside the gap lights up: it is a ring, it rises, and what its beam passes over is the next night
  w116: { lead: 0.55, dur: 1.1, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const A = B.AUGE;
    const [kx, ky, kr] = B.lueckenPfahl(nah116(t, s));
    const e = q4(lin(0.08, 0.6, u));
    const [x, y, r] = [mix(kx, A.x, e), mix(ky, A.y, e), mix(kr, A.r, e)];
    before(ctx);
    form(ctx, box(0, 0, W, H), rgba('#050c1f', stufe(0.5 * s2(lin(0.05, 0.5, u)))));
    const p = s2(lin(0.16, 0.95, u));
    const w = B.strahlWinkel(t);
    if (p > 0) {
      ctx.save(); ctx.beginPath();
      for (const d of [0, Math.PI]) { ctx.moveTo(x, y); ctx.arc(x, y, 2600, w - Math.PI + d - 0.01, w - Math.PI * (1 - p) + d); ctx.closePath(); }
      ctx.clip(); s117(ctx, t, s, { ohneAuge: 1, ohneFalter: 0 }); ctx.restore();
      for (const d of [0, Math.PI]) for (const breit of [1, 0.45]) B.strahlKeil(ctx, x, y, w - Math.PI * (1 - p) + d, s2(lin(0, 0.12, p)) * (1 - lin(0.86, 1, p)) * breit * 1.6);
    }
    B.augeVoll(ctx, x, y, r, { dicht: s2(lin(0.05, 0.5, u)), licht: s2(lin(0, 0.18, u)), a: s2(lin(0, 0.14, u)) });
  } },
  // the posts under the tower rise and stand round us, the ring leaves its tower and stays above them
  w117: { lead: 0.42, dur: 1.1, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const e = q4(u);
    const [A, Z] = [B.AUGE, B.AUGE18];
    const [x, y, r] = [mix(A.x, Z.x, e), mix(A.y, Z.y, e), mix(A.r, Z.r, e)];
    const strahlen = (c) => { for (const d of [0, Math.PI]) B.strahlKeil(c, x, y, B.strahlWinkel(t) + d, 1 - s2(lin(0, 0.4, u))); };
    s117(ctx, t, s, { ohneAuge: 1, strahlen, ohnePfaehle: 1, sinkt: 700 * e, himmel: (c) => B.blende(c, s2(lin(0.25, 1, u)), B.mauerNacht) });
    if (u < 0.04) B.augeVoll(ctx, x, y, r); else s118(ctx, t, s, { auf: e, ring: { x, y, r } });
    if (u < 0.16) B.blende(ctx, 1 - s2(lin(0.04, 0.16, u)), B.reihe17); // the same posts, still in the light of the watchtower
    { const f = xi(lin(0, 0.62, u)); if (f < 1) B.motte(ctx, x + r * Math.cos(-0.62) + 1050 * f, y + r * Math.sin(-0.62) - 420 * f - 60 * Math.sin(u * 14) * f, mix(0.16, 0.35 + 0.65 * Math.abs(Math.cos(t * 26)), s2(lin(0, 0.16, u)))); }
  } },
  // the wall leans in over us and closes, a sun comes up inside, and from far away it is a ball
  w118: { lead: 0.5, dur: 1.25, fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const biegt = q4(lin(0, 0.6, u));
    const weit = q4(lin(0.24, 1, u));
    const Z = B.KUGEL;
    const ball = { x: 960, y: mix(470, Z.y, weit), r: mix(1500, Z.r, weit) };
    const sonne = s2(lin(0.3, 0.84, u)) * 1.5 * ball.r;
    const [sx, sy] = [960, ball.y - 0.08 * ball.r];
    const st = wandZeit(t, s);
    const [a0, b0] = [B.DUWAND, B.duInKugel(Z)];
    const v = q4(lin(0.1, 0.95, u));
    const [x, y, h] = [mix(a0.x, b0.x, v), mix(a0.y, b0.y, v), mix(a0.h, b0.h, v)];
    const fig = (c) => {
      if (u < 0.12) return B.duWand(c, t, { blick: st.blick, x, y, h });
      B.blende(c, 0.5, (q) => form(q, (z) => z.ellipse(x, y + 3, 0.2 * h, 0.028 * h, 0, 0, 7), '#28304e'));
      B.duGlas(c, x, y, h, { t, heb: lin(0.3, 0.8, u) });
      const f = lin(0.12, 0.36, u) ** 2; schuh(c, x + 0.27 * h, y - mix(0.36, 0.01, f) * h, 0.17 * h, { rot: 1.1 * (1 - f), l: 0.9, r: 0.6, laces: false });
    };
    B.kugel(ctx, t, { ...ball, fig, glas: s2(lin(0.55, 0.95, u)), loch: s2(lin(0.6, 0.92, u)), davor: (c) => {
      if (sonne >= 1.45 * ball.r) return;
      c.save(); c.beginPath(); c.rect(-10, -10, W + 20, H + 20); if (sonne > 1) { c.moveTo(sx + sonne, sy); c.arc(sx, sy, sonne, 0, 2 * Math.PI, true); } c.clip('evenodd');
      B.wand(c, t, { ...st, ohneDu: true, ohneAuge: true, kuppel: Math.max(1e-4, biegt), ball }); c.restore();
      if (sonne > 1) { const g = c.createRadialGradient(sx, sy, sonne * 0.72, sx, sy, sonne * 1.22); g.addColorStop(0, rgba('#fff3c0', 0)); g.addColorStop(0.62, rgba('#fff3c0', 0.95 * (1 - s2(lin(0.5, 0.66, u))))); g.addColorStop(1, rgba('#ffcf72', 0)); c.fillStyle = g; c.fillRect(0, 0, W, H); }
    } });
    // the ring comes down and is the rim of the only hole
    { const A = B.AUGE18; const v = weit; const [hx, hy, a, b] = [960, ball.y - ball.r * Math.cos(0.42), B.LOCH * ball.r * 1.2, B.LOCH * ball.r * 1.2 * Math.sin(0.42)]; const n = q4(lin(0.1, 0.72, u)); const [rx0, ry0, rx, ry] = [hx, mix(A.y, Math.max(hy, 60), n), mix(A.r, Math.min(a, 90), n), mix(A.r, Math.min(b, 60), n)]; void v; B.blende(ctx, 1 - s2(lin(0.72, 0.96, u)), (c) => { c.translate(rx0, ry0); c.scale(1, ry / rx); B.augeVoll(c, 0, 0, rx, { dicht: 1 - n }); }); }
    if (u < 0.07) B.blende(ctx, 1 - s2(lin(0, 0.07, u)), before);
  } },
};
const fn = (w) => ({ k: 'fn', ...w });

export default (T) => [
  { id: '1.01', draw: s101, fast: (s) => { const da = s.T.G('probably', 0, s.r('1.01') - 0.3); return [[da - 0.2, da + 3.0]]; }, out: fn(weg.w101) },
  { id: '1.02', draw: s102, out: fn(weg.w102) },
  { id: '1.03', draw: s103(IM_ANDEREN(T)), out: fn(weg.w103) },
  { id: '1.04', draw: s104, out: fn(weg2.w104) },
  { id: '1.05', draw: s105, fast: (s) => [[s.T.G('Utopia') - 0.5, s.T.G('Utopia') + 1.6]], out: fn(weg2.w107) },
  { id: '1.08', draw: s108, out: fn(weg2.w109) },
  { id: '1.10', draw: s110, out: fn(weg3.w110) },
  { id: '1.11', draw: s111, fast: (s) => [[s.T.G('no place') - 0.3, s.T.G('no place') + 1.3]], out: fn(weg4.w112) },
  { id: '1.13', draw: s113, out: fn(weg4.w113) },
  { id: '1.14', draw: s114, fast: (s) => [[s.T.G('Nobody could run') + 0.4, s.T.G('Guards') + 0.4]], out: fn(weg4.w115) },
  { id: '1.16', draw: s116, out: fn(weg4.w116) },
  { id: '1.17', draw: s117, out: fn(weg4.w117) },
  { id: '1.18', draw: s118, fast: (s) => [[s.T.G('build that fence') - 0.15, s.T.G('build that fence') + 0.95], [s.T.G('keep it standing') - 0.2, s.T.G('cruel') - 0.9], [s.T.G('cruel') - 0.95, s.T.G('cruel') + 0.1]], out: fn(weg4.w118) },
  { id: '1.19', draw: s119, fast: (s) => [[s.T.MR(1) - 0.9, s.T.MR(1)]] },
];
