// Station 5 "the mistake you can take back", 9:59 to 12:01. Every picture hangs on a row of docs/shots.md and on spoken words.
import {
  art, at, blob, canvas, circlePts, clamp, even, flatLook, form, H, halo, handShape, kf, layer, limb, lin, memo, mix, mixHex, morph, orb, orbIn, osc, P, personF, personS, personT, plate, prng, q4, rgba, ring,
  rrPts, s2, scaled, sh, shading, soft, spline, spoken, spring, stage, STRIDE, type, W, widthOf, words, xi, xo, zoomTo,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, handPath, POSE } from '../../../../bausatz/hands.mjs';
import { hanging } from '../../../../bausatz/person-arms.mjs';
import { breath, joint } from '../../../../bausatz/person-parts.mjs';
import { holz, kindF, NACHT, perle, schuh, SCHUH, WHO } from '../lib/f120_teile.mjs';
import * as B from '../lib/s5_teile.mjs';

const { ALL, poly, veil, regen, ringe } = B;

/** The helpers of the next shot, for transitions that draw it in pieces */
const folgt = (s, id, next) => ({ ...s, a: s.r(id), b: s.r(next) });
/** A transition whose first and last frames grow out of the real pictures: rain, grain and shade then run on without a step. von, bis = how long, in u */
const sanft = (way, { von = 0.12, bis = 0.88 } = {}) => ({
  ...way,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    way.fn(ctx, u, before, after, t, s);
    for (const [a, picture] of [[1 - s2(lin(0, von, u)), before], [s2(lin(bis, 1, u)), after]]) if (a > 0.004) { ctx.save(); ctx.globalAlpha *= a; picture(ctx); ctx.restore(); }
    return undefined;
  },
});
/** The picture k times as large around the point x, y: a slow camera. Between save and restore */
const nah = (ctx, x, y, k) => { ctx.translate(x * (1 - k), y * (1 - k)); ctx.scale(k, k); };
/** Several shapes put down as one picture, so that none shines through the other while it fades */
function alsBild(ctx, a, draw, mask = null) {
  if (a <= 0) return;
  const [page, c] = canvas(W, H);
  c.save(); c.setTransform(ctx.getTransform()); draw(c); c.restore();
  if (mask) {
    const [soft, m] = canvas(W, H);
    m.setTransform(ctx.getTransform()); mask(m);
    c.globalCompositeOperation = 'destination-in'; c.drawImage(soft, 0, 0);
  }
  ctx.save(); ctx.resetTransform(); ctx.globalAlpha *= a; ctx.drawImage(page, 0, 0); ctx.restore();
}
/** A field without an edge: solid in its middle three quarters, gone at its rim */
const weichesFeld = () => memo('s5 weiches feld', () => {
  const [page, c] = canvas(480, 270);
  for (const [x, y, op] of [[480, 0, 'source-over'], [0, 270, 'destination-in']]) {
    const g = c.createLinearGradient(0, 0, x, y);
    for (let i = 0; i <= 8; i += 1) { g.addColorStop(i / 64, `rgba(255,255,255,${s2(i / 8)})`); g.addColorStop(1 - i / 64, `rgba(255,255,255,${s2(i / 8)})`); }
    c.globalCompositeOperation = op; c.fillStyle = g; c.fillRect(0, 0, 480, 270);
  }
  return page;
});
/** Through a gate: rectangle A of the old picture becomes rectangle B of the new one. [x, y, w, h]. cover = colour the gate has while the pictures change places. zu = share of the way at which `before` itself has closed the gate in that colour. weich = the new picture has no edge around the gate */
function tor(ctx, u, before, after, A, Bx, { cover = null, ease = q4, p = 1, auf = [0.45, 1], zu = 0, weich = false } = {}) {
  const e = ease(u);
  const w = Math.exp(mix(Math.log(A[2]), Math.log(Bx[2]), e));
  const g = (w - A[2]) / (Bx[2] - A[2]);
  const r = [mix(A[0], Bx[0], g), mix(A[1], Bx[1], g), w, mix(A[3], Bx[3], g)];
  const [ka, kb] = [r[2] / A[2], r[2] / Bx[2]];
  const [kya, kyb] = [r[3] / A[3], r[3] / Bx[3]];
  ctx.save();
  const sx = Math.sqrt(ka * kya) ** p; // p < 1: the old picture grows less than the gate
  const sy = sx;
  ctx.translate(r[0] + r[2] / 2 - (A[0] + A[2] / 2) * sx, r[1] + r[3] / 2 - (A[1] + A[3] / 2) * sy);
  ctx.scale(sx, sy);
  before(ctx);
  ctx.restore();
  const open = s2(lin(...auf, u));
  const edge = [mix(r[0], -60, open), mix(r[1], -60, open), mix(r[0] + r[2], W + 60, open), mix(r[1] + r[3], H + 60, open)];
  const z = Math.max(kb, kyb);
  const [ox, oy] = [r[0] + r[2] / 2 - (Bx[0] + Bx[2] / 2) * z, r[1] + r[3] / 2 - (Bx[1] + Bx[3] / 2) * z];
  edge[0] = Math.max(edge[0], ox - 20 * z); edge[1] = Math.max(edge[1], oy - 20 * z); edge[2] = Math.min(edge[2], ox + (W + 20) * z); edge[3] = Math.min(edge[3], oy + (H + 20) * z);
  const seen = cover ? (u >= (zu || 0.2) ? 1 : 0) : s2(lin(zu, zu + (weich ? 0.16 : 0.3), u));
  if (weich) {
    const [w2, h2] = [(edge[2] - edge[0]) / 0.75, (edge[3] - edge[1]) / 0.75];
    alsBild(ctx, seen, (c) => { c.translate(ox, oy); c.scale(z, z); after(c); }, (m) => m.drawImage(weichesFeld(), edge[0] - w2 / 8, edge[1] - h2 / 8, w2, h2));
  } else {
    ctx.save();
    ctx.beginPath();
    ctx.rect(edge[0], edge[1], edge[2] - edge[0], edge[3] - edge[1]);
    ctx.clip();
    ctx.globalAlpha *= seen;
    ctx.translate(ox, oy);
    ctx.scale(z, z);
    after(ctx);
    ctx.restore();
  }
  const seat = { ox, oy, z };
  if (cover) { ctx.save(); ctx.beginPath(); ctx.rect(edge[0], edge[1], edge[2] - edge[0], edge[3] - edge[1]); ctx.clip(); veil(ctx, cover, (zu ? seen : s2(lin(0, 0.2, u))) * (1 - s2(lin((zu || 0.2) + 0.04, 0.62, u)))); ctx.restore(); }
  return seat; // where the new picture lies just now
}

// ── 5.01, 5.02 · two pearls. Light: the white one ──
const KUGEL = { y: 430, r: 330, l: 581, m: 1339 };
const perlRaum = () => art('s5 perlraum', W, H, (c) => {
  c.drawImage(plate(W, 762, (x, y) => 0.1 + 0.62 * Math.exp(-((Math.hypot(x - 581, (y - 470) * 1.1) / 620) ** 1.7)), [[0, '#080c2c'], [0.35, NACHT], [0.75, '#2a3f86'], [1, '#6d8fd0']], { grain: 0.3, seed: 31 }), 0, 0);
  c.drawImage(plate(W, H - 760, (x, y) => 0.08 + 0.85 * Math.exp(-((Math.hypot(x - 581, y * 2.1) / 640) ** 1.5)), [[0, '#060922'], [0.4, '#141d56'], [0.8, '#4a68b4'], [1, '#c3dcf6']], { grain: 0.3, seed: 32 }), 0, 760);
  // the shadow of the black one falls away from the white one
  form(c, (q) => blob(q, [[1240, 762], [1500, 762], [1900, 800], [2000, 860], [1700, 880], [1360, 806]]), rgba('#04061c', 0.8));
  form(c, (q) => q.ellipse(581, 766, 170, 15, 0, 0, 7), rgba('#0a1030', 0.55));
  form(c, (q) => q.ellipse(1339, 766, 190, 17, 0, 0, 7), rgba('#030418', 0.85));
});
const RANKEN = memo('s5 ranken', () => { // thorny tendrils on the ball: [lon, height]
  const random = prng(77);
  return Array.from({ length: 7 }, (_, i) => {
    const [from, bend] = [-1.25 + i * 0.42, (random() - 0.5) * 1.1];
    return Array.from({ length: 13 }, (__, k) => [from + bend * (k / 12) + 0.13 * Math.sin(k * 0.5 + i * 2), 0.93 - (k / 12) * (1.05 + 0.65 * random())]);
  });
});
function ranken(ctx, x, y, r, turn, u) {
  RANKEN.forEach((line, i) => {
    const n = Math.max(2, Math.round(13 * clamp(u * 1.5 - i * 0.06)));
    const seen = line.slice(0, n).map(([lon, v]) => [lon + turn, v]).filter(([lon]) => Math.cos(lon) > 0.06);
    if (u <= 0.02 || seen.length < 3) return;
    const pts = seen.map(([lon, v]) => [x + r * Math.sqrt(1 - v * v) * Math.sin(lon) * 1.004, y + r * v]);
    form(ctx, limb(pts, [11, 8, 3], 30), '#38255e', sh(x - r, 0, x + r * 0.4, 0, '#a98be0', 0.7));
    pts.forEach(([px, py], k) => { if (k % 2 && k < pts.length - 1) form(ctx, [[px - 4, py + 5], [px + (k % 4 === 1 ? 24 : -24), py - 11], [px + 5, py - 6]], '#54398a'); });
  });
}
/** You with both hands on the smooth walls. feel 0..1 = arms on their way up, wall(side, y) = where the wall is */
function duZwischen(c, t, x, feet, h, { feel, seek, ph = 0, amp = 0, wall }) {
  const shoulder = feet - 0.768 * h;
  form(c, (q) => q.ellipse(x + 0.09 * h, feet, h * 0.26, h * 0.035, 0, 0, 7), rgba('#04061c', 0.7));
  personF(c, x, feet, h, { ...WHO.you, t, ph, amp, arms: feel > 0.02 ? 'none' : 'down', l: 1, r: 0.12, turn: 0.8 * Math.sin(seek * 1.7) * feel, nod: 0.3 * Math.sin(seek * 2.3) * feel });
  if (feel <= 0.02) return;
  const [skin, lit, sd] = WHO.you.look.skin;
  const [coat, cl, cd] = WHO.you.look.coat;
  for (const side of [-1, 1]) {
    const hy = mix(shoulder + 0.32 * h, shoulder - 0.05 * h + side * Math.sin(seek * 3.1) * 0.11 * h, feel);
    const hx = mix(x + side * 0.134 * h, wall(side, hy) - side * 0.014 * h, feel);
    if (side < 0) halo(c, hx, hy, 0.16 * h, '#bfe9ff', 0.5 * feel);
    const S = [x + side * 0.092 * h, shoulder + 0.012 * h];
    const E = [mix(S[0], hx, 0.52) + side * 0.03 * h * (1 - feel), mix((S[1] + hy) / 2, Math.max(S[1], hy) + 0.045 * h, feel)];
    form(c, limb([S, E, [mix(E[0], hx, 0.8), mix(E[1], hy, 0.8)]], [0.047 * h, 0.044 * h, 0.034 * h]), coat, sh(0, hy - 0.06 * h, 0, hy + 0.01 * h, cl, side < 0 ? 0.9 : 0.35), sh(0, hy + 0.1 * h, 0, hy + 0.01 * h, cd, 0.8));
    form(c, limb([[hx - side * 0.05 * h, hy + 0.008 * h], [hx - side * 0.012 * h, hy - 0.004 * h], [hx - side * 0.004 * h, hy - 0.052 * h]], [0.022 * h, 0.021 * h, 0.012 * h]), skin, sh(hx - 0.05 * h, 0, hx + 0.02 * h, 0, side < 0 ? lit : sd, 0.7));
  }
}
function perlen(ctx, t, s, du = 1) {
  const both = s.w('in both');
  const cut = at(t, s.a + 0.05, 1.5, q4);
  const heal = at(t, s.a + 0.32, 1.15, s2);
  const room = at(t, s.a + 0.35, 1.3, s2);
  const back = at(t, s.w('same thing') - 0.1, 1.5, q4) * Math.PI;
  const roll = (1 - at(t, s.a + 0.3, 1.45, q4)) * 1.9;
  const push = at(t, both - 0.55, 1.7, q4);
  const cam = zoomTo({ s: 1, x: 0, y: 0 }, { s: 2.5, x: 960 - 2.5 * 960, y: 560 - 2.5 * 612 }, push);
  form(ctx, ALL, NACHT);
  scaled(ctx, cam.x, cam.y, cam.s, (c) => {
    c.save();
    c.globalAlpha *= room;
    c.drawImage(perlRaum(), 0, 0);
    c.restore();
    const [xl, xr] = [mix(960, KUGEL.l, cut), mix(960, KUGEL.m, cut)];
    const { y, r } = KUGEL;
    const seam = 1 - lin(0.02, 0.3, heal);
    const schnitt = 6 * Math.sin(Math.PI * clamp(cut * 3)); // it opens before it goes apart
    // the black half was in there all the time
    const dark = s2(lin(s.a + 0.1, s.a + 0.7, t));
    halo(c, xr, y, r * 1.9, '#4a3d8f', 0.5 * dark);
    halo(c, xl, y, r * 1.9, '#a9d8f4', 0.5);
    c.save();
    c.beginPath();
    c.rect(xr + r * 0.02 + schnitt - (r + 40) * heal, -300, 2400, 1700);
    c.clip();
    perle(c, xr, y, r, { naht: seam, glow: 0 });
    if (dark > 0) {
      c.save();
      c.beginPath();
      c.rect(xr - r * 1.05, -300, r * (1.05 + 0.02) + r * 1.02 * dark + (dark >= 1 ? 900 : 0), 1700); // night runs over it, from the seam outwards
      c.clip();
      form(c, circlePts(xr, y, r * 1.02), '#151233');
      perle(c, xr, y, r, { dunkel: true, naht: 0, glow: 0 });
      c.restore();
    }
    ranken(c, xr, y, r, -roll - back, at(t, s.w('doom') - 0.1, 1.3, s2));
    B.wortAufKugel(c, 'DOOM', xr, y, r, -roll - back, { size: 150, v: 0.02, color: '#c9b4f4', edge: '#05051a' });
    c.restore();
    c.save();
    c.beginPath();
    c.rect(-600, -300, xl + r * 0.02 - schnitt + (r + 40) * heal + 600, 1700);
    c.clip();
    perle(c, xl, y, r, { naht: seam, glow: 0 });
    B.wortAufKugel(c, 'PARADISE', xl, y, r, roll + back, { size: 124, v: -0.3, color: '#5d6799', edge: '#ffffff' });
    B.aufKugel(c, xl, y, r, roll + back, 0.24, (q) => B.schloss(q, 128));
    c.restore();
    if (du && t > s.a + 1.3) { // you, between them. He comes out of the dark behind
      const there = s2(lin(s.a + 1.3, s.a + 1.9, t));
      const page = there < 1 ? canvas(W, H) : null; // as one picture, or his coat would shine through his arms
      const p = page ? page[1] : c;
      if (page) p.setTransform(c.getTransform());
      const come = at(t, s.a + 1.35, 2.2, (v) => v);
      duZwischen(p, t, 960, mix(764, 776, come), mix(150, 215, come), {
        feel: s2(lin(both - 0.5, both + 0.25, t)), seek: t > both ? t - both : 0, ph: (t - s.a) * 1.15, amp: 1 - at(t, s.a + 3.1, 0.5, s2),
        wall: (side, hy) => (side < 0 ? KUGEL.l + Math.sqrt(r * r - (hy - y) ** 2) : KUGEL.m - Math.sqrt(r * r - (hy - y) ** 2)),
      });
      if (page) { // first a dark shape, then the light of the white pearl finds him
        p.resetTransform(); p.globalCompositeOperation = 'source-atop'; p.fillStyle = rgba('#0c1340', 1 - there); p.fillRect(0, 0, W, H);
        c.save(); c.resetTransform(); c.globalAlpha *= lin(0, 0.35, there); c.drawImage(page[0], 0, 0); c.restore();
      }
    }
  });
}
/** Their smooth walls turn into two walls of posters, you stay where you are */
const kugelWirdStrasse = {
  k: 'fn', lead: 0.5, dur: 1.4,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const e = q4(u);
    const next = { ...s, a: s.b, b: s.b + 7.62, w: s.w };
    strasse(ctx, t, next, 0);
    for (const side of [-1, 1]) { // each half of the old picture swings aside like a gate
      const w = mix(960, 0, e);
      if (w < 1) continue;
      ctx.save();
      ctx.beginPath();
      const bend = 130 * Math.sin(Math.PI * e);
      if (side < 0) { ctx.moveTo(-60, -60); ctx.lineTo(w, -60); ctx.quadraticCurveTo(w + bend, 540, w, 1140); ctx.lineTo(-60, 1140); }
      else { ctx.moveTo(1980, -60); ctx.lineTo(W - w, -60); ctx.quadraticCurveTo(W - w - bend, 540, W - w, 1140); ctx.lineTo(1980, 1140); }
      ctx.closePath();
      ctx.clip();
      ctx.translate(side * 960 * e * 0.55, 0);
      perlen(ctx, t, s, 0);
      ctx.restore();
    }
    const [feet, h] = [mix(970, STEHT.y, e), mix(537.5, STEHT.h, e)];
    const down = 1 - s2(lin(0.02, 0.45, u));
    if (down > 0.001) duZwischen(ctx, t, 960, feet, h, { feel: down, seek: t - s.w('in both'), wall: (side, hy) => 960 + side * 2.5 * (960 - KUGEL.l - Math.sqrt(KUGEL.r ** 2 - (560 + (hy - 560) / 2.5 + 52 - KUGEL.y) ** 2)) });
    else duKarte(ctx, t, next, { feet, h, hold: s2(lin(0.45, 0.95, u)) });
    return regenVorn(ctx, t, lin(0.3, 1, u));
  },
};

// ── 5.03, 5.04 · a street of futures in the rain. Light: the bright posters ──
const STEHT = { y: 930, h: 560 };
const GASSE = { wall: 4.3, long: 3.5, step: 4.1 };
const gasse = () => art('s5 gasse', W, H, (c) => {
  c.drawImage(plate(W, 470, (x, y) => 0.25 + 0.55 * Math.exp(-((Math.hypot((x - 960) * 0.8, y - 470) / 430) ** 2)), [[0, '#0a0f36'], [0.5, '#232c6a'], [1, '#6f78b4']], { grain: 0.3, seed: 41 }), 0, 0);
  c.drawImage(plate(W, H - 468, (x, y) => {
    const side = x < 960 ? 1 : 0.32;
    const lane = Math.exp(-((Math.abs(x - 960) - 200 - y * 1.05) ** 2) / (2 * (70 + y * 0.42) ** 2));
    return 0.08 + 0.72 * side * lane + 0.2 * Math.exp(-((y / 90) ** 2));
  }, [[0, '#070a28'], [0.35, '#1c2560'], [0.7, '#8a5f5c'], [1, '#ffcf86']], { grain: 0.34, seed: 42 }), 0, 468);
});
const VERKAEUFER = [ // x, z, look, hair
  [-2.75, 1.2, { coat: ['#3b2b68', '#ffd67a', '#1a1340'], who: 'woman1926' }], [2.75, 2.1, { who: 'rival' }], [-2.75, 6.6, { who: 'engineer' }], [2.75, 7.6, { who: 'captain' }],
];
const SAKKO = [WHO.woman1926, { look: { ...WHO.engineer.look, coat: ['#2b2152', '#c9b0ff', '#120c2e'] }, hair: 'bun' }, { look: { ...WHO.woman1926.look, coat: ['#5a3420', '#ffd9a0', '#26142a'] }, hair: 'short' }, { look: { ...WHO.engineer.look, coat: ['#171c48', '#a99bf0', '#080b26'] }, hair: 'curl' }];
const regenVorn = (ctx, t, a = 1) => {
  regen(ctx, t, { n: 130, long: 46, a: 0.3 * a, seed: 1, colour: '#b9c6f0' });
  regen(ctx, t, { n: 26, long: 130, a: 0.26 * a, thick: 5, speed: 2300, seed: 2, colour: '#cdd8f8' });
};
function duKarte(c, t, s, { feet = STEHT.y, h = STEHT.h, hold = 1, card = true, amp = 0, near = 0, ground = true } = {}) {
  if (ground) form(c, (q) => q.ellipse(1010, feet, 150, 16, 0, 0, 7), rgba('#050722', 0.65));
  personF(c, 960, feet, h, {
    ...WHO.you, t, ph: (t - s.a) * 0.92, amp, l: 1, r: 0.35, arms: 'carry', hold, loadW: 262, nod: -0.25 + 0.25 * near,
    load: (q, x, y, w, hh, { look }) => { if (card && hold > 0.05) { const k = s2(hold); form(q, poly(x - w / 2 * k, y + (1 - k) * 90, w * k, hh * k), look ? look.coat[0] : '#e9dfc8', look ? null : sh(x - w / 2, y, x + w * 0.3, y + 30, '#fffaf0', 0.8), look ? null : sh(x + w / 2, y + hh, x, y, '#a08a98', 0.6)); } },
  });
}
/** du 0 = without him. nur 1 = him and his card alone, for the way out of the street */
function strasse(ctx, t, s, du = 1, nur = 0) {
  const ask = s.w('ask them');
  const flip = at(t, s.w('one thing') - 0.05, 1.2, s2);
  const quiet = s2(lin(ask, ask + 0.9, t));
  const S = stage({ x: 0, h: 1.75, d: 6.2, yh: 452, f: 1250 });
  const run = (t - s.a) * 0.62; // he walks towards us, the street goes back
  const near = s2(flip);
  const cam = { x: 0, y: mix(0, 20, near), z: 1 + 0.09 * s2(lin(s.a + 1, s.b, t)) + 0.16 * near };
  layer(ctx, cam, 1, (c) => {
    if (!nur) c.drawImage(gasse(), 0, 0);
    const bright = 0.55 + 0.45 * at(t, s.w('bright') - 0.12, 0.35, s2);
    const gloom = 0.5 + 0.5 * at(t, s.w('dark') - 0.12, 0.35, s2);
    for (let i = nur ? -1 : 6; i >= 0; i -= 1) for (const side of [-1, 1]) {
      const z = -6 + i * GASSE.step + (run % GASSE.step);
      const nr = i - Math.floor(run / GASSE.step) + 7;
      const X = side * GASSE.wall;
      const [z0, z1] = [z, z + GASSE.long];
      if (z1 < -5.2) continue;
      // hoarding behind the poster
      const za = Math.max(z - 0.3, -5.6);
      form(c, [[S.X(X, za), S.Y(5.3, za)], [S.X(X, z1 + 0.3), S.Y(5.3, z1 + 0.3)], [S.X(X, z1 + 0.3), S.Y(0, z1 + 0.3)], [S.X(X, za), S.Y(0, za)]], side < 0 ? '#3a2748' : '#0c0f35', sh(S.X(X, za), 0, S.X(X, z1 + 0.3), 0, side < 0 ? '#8a5560' : '#181d56', 0.5));
      B.anWand(c, B.plakat(side < 0 ? 'hell' : 'dunkel', nr % 3), S, X, z0, z1, 0.75, 4.75, side > 0);
      const dim = side < 0 ? 1 - bright : 1 - gloom;
      if (dim > 0.01) form(c, [[S.X(X, za), S.Y(4.8, za)], [S.X(X, z1), S.Y(4.8, z1)], [S.X(X, z1), S.Y(0.7, z1)], [S.X(X, za), S.Y(0.7, za)]], rgba('#0a0c30', dim));
      const zm = (Math.max(z0, -4.6) + z1) / 2;
      if (side < 0) halo(c, S.X(X, zm), S.Y(2.8, zm), 2.6 * S.k(zm), '#ffc46a', 0.34 * bright);
      else halo(c, S.X(X, zm), S.Y(2.8, zm), 2.4 * S.k(zm), '#8a63cc', 0.3 * gloom);
    }
    for (const [k, i] of nur ? [] : [[3, 3], [2, 2], [1, 1], [0, 0]]) {
      const [x, z0] = VERKAEUFER[i];
      const z = z0 + run;
      const who = SAKKO[k];
      const [fx, fy] = S.pt(x, 0, z);
      const px = S.k(z);
      const loud = (1 - quiet) * (0.55 + 0.45 * Math.sin(t * (3.3 + 0.4 * i) + i * 2));
      const lit = x < 0;
      form(c, (q) => q.ellipse(fx + (lit ? 0.35 : -0.1) * px, fy + 4, 0.75 * px, 0.1 * px, 0, 0, 7), rgba('#050722', 0.6));
      form(c, poly(fx - 0.42 * px, fy - 0.52 * px, 0.84 * px, 0.54 * px), lit ? '#7a4a34' : '#2a2352', sh(fx - 0.45 * px, 0, fx + 0.2 * px, 0, lit ? '#f0b070' : '#4c3f86', 0.7), sh(0, fy + 6, 0, fy - 0.3 * px, '#140f30', 0.6));
      form(c, poly(fx - 0.42 * px, fy - 0.3 * px, 0.84 * px, 0.03 * px), rgba('#140f30', 0.6));
      personF(c, fx, fy - 0.52 * px, 1.78 * px, { ...who, t: t + i, arms: 'reach', raise: 0.35 + 0.6 * clamp(loud), l: lit ? 1 : 0.15, r: lit ? 0.3 : 0.7, turn: lit ? 0.7 : -0.7, lean: 8 * loud * (lit ? 1 : -1), nod: 0.3 });
    }
    if (!nur) ringe(c, t, { n: 34, area: [120, 760, 1680, 300], a: 0.42 });
    const { h } = STEHT;
    if (du) duKarte(c, t, s, { card: flip < 0.004, amp: 1 - at(t, ask + 0.15, 0.5, s2), near, ground: !nur });
    if (flip >= 0.004) {
      if (du === 0) return;
      // he turns the card round and holds it out to us
      const g = lin(0.004, 1, flip);
      const [cw, ch] = [mix(145, 1060, g), mix(95, 520, g)];
      const [cx, cy] = [960, mix(959 - 0.647 * h, 520, g)];
      const face = Math.cos(Math.PI * (1 - flip));
      const squeeze = Math.max(0.04, Math.abs(face));
      const sway = 0.006 * Math.sin(t * 1.7);
      scaled(c, cx, cy, 1, (q) => {
        if (!nur) form(q, poly(-cw / 2 * squeeze + 16 * g, -ch / 2 + 24 * g, cw * squeeze, ch), rgba('#050722', 0.45 * g));
        const skin = WHO.you.look;
        form(q, poly(-cw / 2 * squeeze, -ch / 2, cw * squeeze, ch), '#e9dfc8', sh(-cw / 2, -ch / 2, cw * 0.3, ch * 0.1, '#fffaf0', 0.8), sh(cw * 0.6, ch * 0.7, 0, 0, '#a08a98', 0.55));
        if (face > 0.05) {
          q.save();
          q.scale(squeeze * (cw / 1060), ch / 520);
          const said = spoken(s.T, 'could we still change it tomorrow', undefined, s.w('could we') - 0.2, { 'tomorrow?': 'TOMORROW?' });
          const zeilen = [[said.slice(0, 3), -88, 150, '#1b1f4a'], [said.slice(3, 5), 60, 150, '#1b1f4a'], [said.slice(5), 212, 164, '#a55a18']];
          for (const [list, y, size, color] of zeilen) { // it has been on the card all along in pencil, the voice goes over it in ink
            words(q, t, list.map((w) => ({ ...w, t: s.a })), -462, y, { size, align: 'left', color: rgba(color, 0.2) });
            words(q, t, list, -462, y, { size, align: 'left', color, from: 0, dur: 0.3, lead: 0.16, tint: (i, k) => rgba(color, k) });
          }
          q.restore();
        }
        const k = mix(0.22, 1, g);
        const come = s2(lin(0.02, 0.16, flip)); // first the hands that carried it are still there
        for (const side of [-1, 1]) for (let f = 0; f < 4; f += 1) { // his fingers come round the edge from behind
          const [hx, hy] = [side * cw / 2 * squeeze, ch * 0.08 + (f - 1.5) * 47 * k];
          if (come < 0.02) continue;
          const deep = [40, 48, 44, 32][f] * k * come;
          form(q, limb([[hx + side * 26 * k * come, hy + 3 * k], [hx - side * deep * 0.4, hy], [hx - side * deep, hy + 5 * k]], [23 * k * come, 21 * k * come, 17 * k * come]), skin.skin[0], sh(0, hy - 26 * k, 0, hy + 2 * k, skin.skin[1], side < 0 ? 0.8 : 0.4), sh(0, hy + 26 * k, 0, hy + 5 * k, skin.skin[2], 0.75));
        }
      }, sway);
    }
  });
  if (du && !nur) regenVorn(ctx, t);
}

// ── 5.05 · a wall of knitting. Light: a warm lamp from the upper left ──
const STRICK = { top: 372, cols: 17, rows: 8, x0: 0, bad: 6 };
const strickPos = (row, col) => [STRICK.x0 + col * B.MASCHE.w, STRICK.top + (row + 1) * B.MASCHE.h];
const strickGrund = () => memo('s5 strickgrund', () => plate(W, H, (x, y) => 0.12 + 0.8 * Math.exp(-((Math.hypot(x - 260, (y + 40) * 1.1) / 900) ** 1.6)), [[0, '#0b1034'], [0.35, '#1b2a66'], [0.7, '#5d4a78'], [1, '#e39a5e']], { grain: 0.3, seed: 51 }));
const strickLicht = (ctx, a = 1) => { // the lamp falls across the wall of wool: a soft shade, only a little grain in it
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.globalAlpha *= a;
  ctx.drawImage(memo('s5 strickschatten', () => { const [page, c] = canvas(240, 135); const g = c.createLinearGradient(60, 40, 236, 150); g.addColorStop(0, '#ffffff'); g.addColorStop(0.45, '#c9b4c8'); g.addColorStop(1, '#5b4a86'); c.fillStyle = g; c.fillRect(0, 0, 240, 135); return page; }), -60, -60, W + 120, H + 120);
  ctx.restore();
};
const strickWand = () => art('s5 strickwand', W, H, (c) => {
  for (let row = STRICK.rows; row >= 1; row -= 1) for (let col = -1; col < STRICK.cols; col += 1) B.drawMasche(c, ...strickPos(row, col));
});
const faden = (t, s, loop, curl = 1) => { // from the open stitch to the hand, still curly from the knitting
  const pull = at(t, s.w('take it') - 0.75, 1.75, s2);
  const [hx, hy] = [mix(1440, 1640, pull) + osc(t, 5), mix(250, 170, pull) + osc(t, 5, 2)];
  const n = 40;
  return { hand: [hx, hy], points: Array.from({ length: n + 1 }, (_, i) => {
    const u = i / n;
    const calm = curl * Math.sin(Math.PI * u) * (1 - 0.35 * pull);
    return [mix(loop[0], hx, u) + 9 * calm * Math.sin(u * 60), mix(loop[1], hy, u) + 96 * Math.sin(Math.PI * u) * (1 - 0.72 * pull) + 15 * calm * Math.cos(u * 60)];
  }) };
};
const zieht = (t, s) => { // which stitch is open now, 16 … −1
  const [a, b] = [s.w('mistake') + 0.55, s.w('take it') + 0.62];
  return mix(STRICK.cols - 1, -1.6, s2(lin(a, b, t)) * 0.7 + 0.3 * lin(a, b, t));
};
const fadenhand = () => art('s5 fadenhand', 900, 760, (c) => hand(c, 400, 330, 430, { look: WHO.you.look, pose: POSE.pinch, yaw: 90, roll: -72, side: 'left', l: 0.9, r: 0.2, elbow: [900, 640] }), 1);
const GRIFF = memo('s5 griff', () => handAt(400, 330, 430, { pose: POSE.pinch, yaw: 90, roll: -72, side: 'left', elbow: [900, 640] }).grip);
const garn = (ctx, points, wide = 15) => form(ctx, limb(points, [wide, wide], 90), '#d9c7a4', sh(points[0][0] - 60, 0, points[0][0] + 700, 0, '#fff6dc', 0.7), sh(0, points[0][1] + 60, 0, points[0][1] - 260, '#5a4a6c', 0.25));
const strickKam = (t, s) => ({ x: mix(-14, 16, lin(s.a, s.b, t)), y: 0, z: mix(1, 1.045, s2(lin(s.a, s.b, t))) });
/** wie(row, col) → { dx, dy, sx, sy, rot } of a stitch that is not yet, or no longer, in its place. licht 0..1 = the shade on the wool, hin 0..1 = how far the hand still is outside the picture */
function stricken(ctx, t, s, { ground = 1, thread = true, wie = null, licht = 1, hin = 0 } = {}) {
  if (ground > 0) { ctx.save(); ctx.globalAlpha *= ground; ctx.drawImage(strickGrund(), 0, 0); ctx.restore(); }
  const open = zieht(t, s);
  const seen = at(t, s.w('mistake') - 0.1, 0.5, s2);
  layer(ctx, strickKam(t, s), 1, (c) => {
    if (!wie) c.drawImage(strickWand(), 0, 0);
    for (let row = wie ? STRICK.rows : 0; row >= 0; row -= 1) for (let col = -1; col < STRICK.cols; col += 1) {
      const [x, y] = strickPos(row, col);
      const { dx = 0, dy = 0, sx = 1, sy = 1, rot = 0 } = wie ? wie(row, col) ?? { dy: 9999 } : {};
      if (y + dy < -60 || y + dy > H + 240) continue;
      if (row > 0) { B.drawMasche(c, x + dx, y + dy, { sx, sy, rot }); continue; }
      const gone = clamp(col - open); // 0 there … 1 pulled out
      if (gone >= 1) continue;
      const near = Math.max(0, 1 - Math.abs(col - open) / 2);
      if (col === STRICK.bad) {
        halo(c, x + dx, y + dy - 60, 300, '#ffb35c', 0.85 * seen * (1 - gone));
        B.drawMasche(c, x + dx, y + dy - 6 - 26 * gone, { kind: 'schlecht', rot: rot + 0.05 * Math.sin(t * 2.2) * seen, sx: sx * (1 - gone) * 1.1, sy: sy * (1.14 + 0.2 * gone) });
      } else B.drawMasche(c, x + dx + near * 5, y + dy - 26 * gone, { sx: sx * (1 - gone), sy: sy * (1 + 0.1 * near + 0.16 * gone), rot: rot + near * 0.1 });
    }
    strickLicht(c, licht);
    if (thread) {
      const loop = [clamp(open + 0.4, -1.2, STRICK.cols) * B.MASCHE.w, STRICK.top + 34];
      const { hand: [hx, hy], points } = faden(t, s, loop, (1 - hin) ** 2);
      const away = 620 * hin;
      const end = points.map(([px, py], i) => [px + away * (i / 40) ** 2, py]);
      garn(c, end);
      garn(c, spline([[hx + away, hy], [hx + away + 34, hy + 90], [hx + away - 20 + osc(t, 14), hy + 230], [hx + away + 30 + osc(t, 20, 1), hy + 360]], 30));
      c.drawImage(fadenhand(), hx + away - GRIFF.x, hy - GRIFF.y);
    }
  });
}
/** The lamp-lit dark behind the wall, with a soft lower edge: it comes down over the street */
const strickHimmel = () => art('s5 strickhimmel', W, H + 300, (c) => {
  c.drawImage(strickGrund(), 0, 0, W, H);
  c.save(); c.translate(0, 2 * H); c.scale(1, -1); c.beginPath(); c.rect(0, H - 300, W, 300); c.clip(); c.drawImage(strickGrund(), 0, 0, W, H); c.restore();
  const g = c.createLinearGradient(0, H, 0, H + 300);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)');
  c.globalCompositeOperation = 'destination-out'; c.fillStyle = g; c.fillRect(0, H, W, 300);
}); // at full size: under a scale the fading edge stays hard
/** The rain turns into wool and piles up to the wall. The street goes dark from above, and he and his card, solid to the last, go down behind the wall */
const regenWirdMaschen = (next) => ({
  k: 'fn', lead: 0.25, dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const down = (H + 40) * q4(lin(0.06, 0.8, u));
    if (down < H) { ctx.save(); ctx.translate(0, down); before(ctx); ctx.restore(); }
    ctx.drawImage(strickHimmel(), 0, Math.min(0, down - H - 300 * (1 - s2(lin(0, 0.4, u)))), W, H + 300);
    const er = (c) => { c.save(); c.translate(0, down); strasse(c, t, s, 1, 1); c.restore(); }; // over his own picture, before the dark reaches him
    if (u < 0.12) alsBild(ctx, lin(0.01, 0.12, u), er); else if (down < H) er(ctx);
    stricken(ctx, t, next.s, {
      ground: 0, licht: s2(lin(0.2, 0.75, u)), thread: u > 0.5, hin: 1 - s2(lin(0.5, 0.98, u)),
      wie: (row, col) => {
        const r = ((col * 37 + row * 61 + 200) % 97) / 97;
        const start = 0.01 + 0.2 * r + 0.06 * (STRICK.rows - row);
        const g = s2(lin(start, start + 0.29, u));
        if (g <= 0) return null;
        const fall = (1 - g) ** 1.4 * (900 + 400 * r);
        return { dx: fall * 0.12, dy: -fall, rot: 0.12 * (1 - g), sx: mix(0.07, 1, g ** 2), sy: mix(2.2, 1, g) };
      },
    });
    return undefined;
  },
});

// ── 5.06 · shoes on the belt. Light: the mouth of the scanner ──
const BAND = { y: 800, h: 150, step: 74 };
const halle = () => art('s5 halle', W + 200, H, (c) => {
  c.drawImage(plate(W + 200, 640, (x, y) => 0.12 + 0.75 * Math.exp(-((Math.hypot(x - 1760, (y - 420) * 1.2) / 780) ** 1.5)), [[0, '#111638'], [0.4, '#2c3a72'], [0.75, '#7690bd'], [1, '#dcefff']], { grain: 0.3, seed: 61 }), 0, 0);
  c.drawImage(plate(W + 200, H - 636, (x, y) => 0.1 + 0.75 * Math.exp(-((Math.hypot(x - 1720, y * 2.2) / 900) ** 1.5)), [[0, '#0b0f30'], [0.45, '#2a366e'], [1, '#a9c8ec']], { grain: 0.3, seed: 62 }), 0, 636);
  for (let i = 0; i < 9; i += 1) form(c, poly(i * 250 - 60, 60, 170, 22), i > 4 ? '#c9dcf6' : '#4a5a92', sh(0, 60, 0, 84, '#ffffff', 0.4));
});
const LEUTE = [['captain', 0], ['woman1926', 1], ['engineer', 2], ['rival', 3], ['father', 4], ['daughter', 5]];
const SOCKE = ['#efe6cf', '#a8b6e0', '#e9b9a0', '#c8c0e8', '#d9cfa0', '#bcd6e0'];
const wanneVorn = (c, x, y, w, k = 1) => { // tray seen from slightly above, x = middle, y = its lower edge
  const h = w * 0.2;
  form(c, [[x - w * 0.47, y - h], [x + w * 0.47, y - h], [x + w * 0.5, y - h * 0.82], [x - w * 0.5, y - h * 0.82]], '#1c2348');
  return () => {
    form(c, (q) => { q.moveTo(x - w * 0.5, y - h * 0.86); q.lineTo(x + w * 0.5, y - h * 0.86); q.lineTo(x + w * 0.465, y - h * 0.08); q.quadraticCurveTo(x + w * 0.46, y, x + w * 0.44, y); q.lineTo(x - w * 0.44, y); q.quadraticCurveTo(x - w * 0.46, y, x - w * 0.465, y - h * 0.08); q.closePath(); },
      '#6d7aa6', sh(x + w * 0.55, 0, x - w * 0.1, 0, '#d6e6fb', 0.85 * k), sh(0, y + 10, 0, y - h * 0.7, '#252d58', 0.75));
    form(c, poly(x - w * 0.51, y - h * 0.9, w * 1.02, h * 0.11), '#8c9ac6', sh(x + w * 0.5, 0, x - w * 0.2, 0, '#f4fbff', 0.8 * k));
  };
};
const SCHUHE = (t, s) => { const run = (t - s.a) * 62; return { x: 640 + run, y: 792, run }; };
const senkelPunkte = (t, x, y) => { const sw = 9 * Math.sin(t * 2.4); return spline([[x + 40, y - 270], [x + 92, y - 246], [x + 120, y - 190], [x + 112 + sw * 0.3, y - 120], [x + 120 + sw, y - 34]], 40); };
const senkelVorn = (c, t, x, y) => { const p = senkelPunkte(t, x, y); garn(c, p, 6.5); form(c, limb(p.slice(-4), [7.5, 7.5], 8), '#a9824a'); };
const wannenKam = (t, s) => { const share = lin(s.a, s.b, t); return { x: mix(-20, 26, share), y: 0, z: mix(1.02, 1.07, s2(share)) }; };
/** What people have to give away, x, y = its foot, seen over the rim of the tray */
const HABE = [
  (c, x, y, l) => B.muetze(c, x, y - 6, 176, { lit: '#d6e6fb', a: 0.75 * l }),
  (c, x, y) => { form(c, limb([[x - 34, y - 60], [x - 20, y - 112], [x + 20, y - 112], [x + 34, y - 60]], [6, 6, 6, 6], 30), '#5a2f42'); form(c, rrPts(x - 66, y - 70, 132, 84, 16, 60), '#8a3f52', sh(x + 80, 0, x - 20, 0, '#ffd0c0', 0.7)); form(c, poly(x - 66, y - 46, 132, 8), '#5a2438'); },
  (c, x, y) => schuhe(c, x, y, ['#2c3a70', '#cfe0fa', '#12183e']),
  (c, x, y) => schuhe(c, x, y, ['#1f5a4a', '#cfe8dc', '#0e2a2a']),
  (c, x, y) => schuhe(c, x, y, ['#5a3a2c', '#f0cfa8', '#2a1a24']),
  (c, x, y) => { form(c, (q) => q.ellipse(x, y - 24, 92, 16, 0, 0, 7), '#6a4a7a', sh(x + 96, 0, x - 10, 0, '#e8d8ff', 0.7)); form(c, (q) => blob(q, [[x - 52, y - 28], [x - 44, y - 76], [x, y - 90], [x + 44, y - 76], [x + 52, y - 28]]), '#6a4a7a', sh(x + 60, 0, x - 20, 0, '#e8d8ff', 0.7)); form(c, poly(x - 52, y - 44, 104, 12), '#3a2450'); },
];
const schuhe = (c, x, y, colours) => { for (const [dx, dy] of [[-24, -8], [16, 0]]) schuh(c, x + dx, y + dy, 150, { colours, l: 0.2, r: 1, laces: false }); };
function wannen(ctx, t, s, { lace = true } = {}) {
  const { x, y, run } = SCHUHE(t, s);
  const cam = wannenKam(t, s);
  layer(ctx, cam, 0.5, (c) => c.drawImage(halle(), -100, 0));
  layer(ctx, cam, 0.8, (c) => { // the queue, everybody in socks
    LEUTE.forEach(([name], i) => {
      const px = 1090 - i * 228 - 40;
      const h = 505 - i * 6;
      const who = WHO[name];
      form(c, (q) => blob(q, [[px - 60, 700], [px + 50, 694], [px + 60, 708], [px - 250, 742], [px - 330, 734]]), rgba('#080b2a', 0.5));
      personF(c, px, 704 - i * 2, h, {
        ...who, look: { ...who.look, shoe: SOCKE[i] }, t: t + i * 1.7, arms: 'carry', loadW: 300, l: 0.1, r: 1, turn: 0.75, nod: -0.3,
        load: (q, lx, ly, w) => { const front = wanneVorn(q, lx, ly + 96, w); HABE[i](q, lx, ly + 52, 1); front(); },
      });
    });
    const yx = 1330;
    form(c, (q) => blob(q, [[yx - 60, 716], [yx + 50, 710], [yx + 60, 724], [yx - 290, 766], [yx - 380, 756]]), rgba('#080b2a', 0.55));
    personF(c, yx, 722, 540, { ...WHO.you, look: { ...WHO.you.look, shoe: '#f4ead2' }, t, l: 0.15, r: 1, turn: mix(-0.6, 0.6, s2(lin(s.w('whenever') - 0.3, s.w('board') + 0.2, t))), nod: -0.35, arms: 'down' });
  });
  // the scanner on the right: its mouth is the light
  layer(ctx, cam, 1, (c) => {
    halo(c, 1800, 610, 620, '#bfe6ff', 0.55);
    form(c, (q) => { q.moveTo(1560, 806); q.lineTo(1560, 330); q.quadraticCurveTo(1566, 262, 1640, 258); q.lineTo(2140, 258); q.lineTo(2140, 806); q.closePath(); }, '#39457e', sh(1540, 0, 1700, 0, '#a9c4ee', 0.6), sh(0, 240, 0, 420, '#8ea9da', 0.6));
    form(c, (q) => { q.moveTo(1640, 806); q.lineTo(1640, 470); q.quadraticCurveTo(1644, 430, 1690, 428); q.lineTo(2140, 428); q.lineTo(2140, 806); q.closePath(); }, '#e6f7ff', orb(1880, 640, 420, '#ffffff', 0.9));
    for (let i = 0; i < 7; i += 1) { // rubber strips
      const near = clamp(1 - Math.abs(1660 + i * 52 - (x + 300)) / 160);
      const lift = 60 * near + 5 * Math.sin(t * 2 + i);
      form(c, [[1642 + i * 52, 430], [1688 + i * 52, 430], [1688 + i * 52 + lift, 792], [1644 + i * 52 + lift, 796]], '#141b46', sh(1690 + i * 52, 0, 1650 + i * 52, 0, '#4f6bb0', 0.7));
    }
    // belt
    form(c, poly(-60, BAND.y - 14, W + 120, BAND.h + 30), '#0d1234');
    for (let i = -1; i < 28; i += 1) {
      const rx = i * BAND.step;
      form(c, rrPts(rx, BAND.y, 54, BAND.h, 20, 60), '#3f4c80', sh(rx + 60, 0, rx + 8, 0, '#cfe3fb', 0.35 + 0.5 * lin(0, W, rx)), sh(rx - 4, 0, rx + 26, 0, '#10163e', 0.85));
      const spin = ((run / 27) % 1 + 1) % 1; // a mark that turns with it
      form(c, (q) => q.ellipse(rx + 27 + 25 * Math.cos(Math.PI * spin), BAND.y + 36 + (i % 3) * 34, 4 * Math.sin(Math.PI * spin) + 0.4, 8, 0, 0, 7), rgba('#dff0ff', 0.5 * Math.sin(Math.PI * spin)));
    }
    form(c, poly(-60, BAND.y + BAND.h + 6, W + 120, 140), '#1b2350', sh(W, 0, 700, 0, '#6f8bc4', 0.6), sh(0, H, 0, BAND.y + BAND.h, '#090d2a', 0.6));
    form(c, (q) => q.ellipse(x - 30, y + 14, 420, 15, 0, 0, 7), rgba('#060920', 0.6));
    const front = wanneVorn(c, x, y + 8, 780);
    schuh(c, x - 100, y - 74, 500, { colours: SCHUH.you, l: 0.35, r: 1, laces: false });
    c.save();
    c.beginPath();
    c.rect(x - 500, 0, 1000, y - 60);
    c.clip();
    schuh(c, x + 60, y - 56, 540, { colours: SCHUH.you, l: 0.4, r: 1, swing: 0.06 * Math.sin(t * 2.4) });
    c.restore();
    front();
    if (lace) senkelVorn(c, t, x, y); // one lace hangs out over the edge
  });
  // someone just in front of the lens
  layer(ctx, cam, 1.7, (c) => c.drawImage(soft('s5 schulter', 520, 900, (q) => {
    form(q, (z) => blob(z, [[-60, 900], [-60, 330], [60, 230], [200, 250], [330, 380], [380, 900]]), '#0a0d2c', sh(400, 0, 250, 0, '#8fb0e4', 0.7));
  }, 16), -120, 420, 520, 900));
}
/** The light goes on behind the wall, the knitting falls away row by row, and its thread becomes the lace */
const fadenWirdSenkel = (next) => ({
  k: 'fn', lead: 0.35, dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const dark = 1 - s2(lin(0.04, 0.27, u));
    if (dark < 1) wannen(ctx, t, next.s, { lace: false });
    stricken(ctx, t, s, { ground: dark, licht: 1 - s2(lin(0.15, 0.7, u)), thread: false, wie: (row, col) => { const at0 = 0.12 + 0.035 * (STRICK.rows - row) + 0.0035 * (STRICK.cols - col); return { dy: 1150 * xi(lin(at0, at0 + 0.42, u)), rot: 0.05 * Math.sin(col * 2.3) * lin(at0, at0 + 0.3, u) }; } });
    const { points, hand: [hx, hy] } = faden(t, s, [-1.2 * B.MASCHE.w, STRICK.top + 34]);
    const { x, y } = SCHUHE(t, next.s);
    const lace = senkelPunkte(t, x, y);
    const e = q4(lin(0.06, 0.94, u));
    const [from, to] = [strickKam(t, s), wannenKam(t, next.s)];
    layer(ctx, { x: mix(from.x, to.x, e), y: 0, z: mix(from.z, to.z, e) }, 1, (c) => {
      const line = points.map(([a, b], i) => [mix(a, lace[i][0], e), mix(b, lace[i][1], e)]);
      garn(c, line, mix(15, 6.5, e));
      if (e > 0.9) form(c, limb(line.slice(-4), [7.5 * lin(0.9, 1, e), 7.5 * lin(0.9, 1, e)], 8), '#a9824a');
      c.save();
      c.translate(620 * xi(lin(0, 0.6, u)), -700 * xi(lin(0, 0.6, u)));
      const loose = [[hx, hy], [hx + 34, hy + 90], [hx - 20 + osc(t, 14), hy + 230], [hx + 30 + osc(t, 20, 1), hy + 360]];
      garn(c, spline(loose, 30));
      c.drawImage(fadenhand(), hx - GRIFF.x, hy - GRIFF.y);
      c.restore();
    });
    return undefined;
  },
});

// ── 5.07 · WOW: a map stands up. Light: a low sun behind torn clouds ──
const himmel = () => memo('s5 himmel', () => plate(W + 200, 760, (x, y) => 0.12 + 0.86 * Math.exp(-((Math.hypot((x - 420) * 0.72, y - 470) / 520) ** 1.6)), [[0, '#141c52'], [0.35, '#33498c'], [0.62, '#8d7f9c'], [0.82, '#f0ae70'], [1, '#fff0c0']], { grain: 0.3, seed: 71 }));
const wolke = (i, hell = 1) => art(`s5 wolke ${i} ${hell}`, 900, 260, (c) => {
  const random = prng(90 + i);
  const pts = [[20, 210], ...Array.from({ length: 7 }, (_, k) => [90 + k * 115, 200 - (60 + 90 * Math.sin((Math.PI * (k + 0.6)) / 7.4)) * (0.7 + 0.5 * random())]), [880, 212], [600, 232], [300, 230]];
  const col = hell ? ['#7f8fc0', '#ffe3b4', '#2a3a7c'] : ['#1a2560', '#5a6fb4', '#0a0f36'];
  form(c, (q) => blob(q, pts), col[0], sh(0, 40, 260, 200, col[1], 0.85), sh(700, 260, 480, 90, col[2], 0.75));
});
const UEBER = 4 / 7;
const flug = (kind) => memo(`s5 flug ${kind}`, () => {
  const g = B.GIPFEL();
  const over = (x, up) => [x, B.kammY(x) - up];
  if (kind === 'knapp') return spline([[-60, g.y - 262], [300, g.y - 218], [650, g.y - 150], [g.x - 200, g.y - 72], [g.x, g.y - 20], [g.x + 200, g.y - 26], [g.x + 450, g.y - 70], [W + 120, g.y - 128]], 240);
  if (kind === 'ende') return spline([[-60, g.y - 262], [300, g.y - 212], [650, g.y - 134], [g.x - 180, g.y - 34], over(g.x - 26, -12)], 220);
  return spline([[-60, 190], [500, 150], [1000, 112], [1500, 96], [W + 80, 92]], 200);
});
const tisch = () => memo('s5 tisch', () => plate(W + 200, 220, (x, y) => 0.15 + 0.5 * Math.exp(-((x - 300) ** 2) / 500000) * (1 - y / 260), [[0, '#0a0d2c'], [0.6, '#3a2a4a'], [1, '#a8693f']], { grain: 0.3, seed: 73 }));
const berg = (wann) => art(`s5 berg ${wann}`, W + 200, H + 100, (c) => {
  c.translate(100, 0);
  B.kartenblatt(c, B.FERN, wann);
  B.gebirge(c, B.FERN, wann);
});
const kartusche = (ctx, view, draw) => { // lying flat on the near edge of the map
  const see = B.sicht(view);
  const [a, b] = [see(-760, 396, 0), see(-660, 396, 0)];
  ctx.save();
  const tall = mix(0.62, 1, clamp((view.tilt - 0.45) / 0.55)) * ((b[0] - a[0]) / 100);
  ctx.translate(a[0], Math.min(a[1], 872 - 46 * tall)); // while the map is still tipping it stays above the subtitles
  ctx.scale((b[0] - a[0]) / 100, tall);
  draw(ctx);
  ctx.restore();
};
const STREIFEN = { x: 660, y: 96, w: 1120, h: 118 };
function funkstreifen(ctx, t, s, { u = 1, smear = 0 } = {}) { // the paper strip of the radio
  const { x, y, w, h } = STREIFEN;
  const right = mix(W + 80, x, u);
  ctx.save();
  ctx.translate(0, osc(t, 5, 1));
  ctx.transform(1, -0.035, 0, 1, 0, 40);
  form(ctx, poly(right + 10, y + 16, W + 200 - right, h), rgba('#0a0f36', 0.35));
  form(ctx, poly(right, y, W + 200 - right, h), P.paper, sh(right - 60, 0, right + 420, 0, '#fffaf0', 0.7), sh(0, y + h + 10, 0, y + h * 0.35, '#b9a6a0', 0.55));
  for (let i = 0; i < 30; i += 1) form(ctx, circlePts(right + 26 + i * 44, y + 13, 5, 12), rgba('#3b3f78', 0.5));
  ctx.beginPath();
  ctx.rect(right, y, 2000, h);
  ctx.clip();
  const said = spoken(s.T, 'one instruction', undefined, s.w('crew'));
  ctx.save();
  ctx.translate(right - x, 0);
  words(ctx, t, said.slice(0, 1), x + 40, y + 88, { size: 84, color: '#1b1f4a' });
  const x2 = x + 40 + widthOf(ctx, 'ONE ', { size: 84 }) + 6;
  if (smear < 0.02) words(ctx, t, said.slice(1), x2, y + 88, { size: 84, color: '#1b1f4a' });
  else for (let i = 0; i < 40; i += 1) { // a wet thumb has gone over it
    const f = i / 39;
    type(ctx, 'INSTRUCTION', x2 + 150 * smear * f ** 1.3, y + 88 + 8 * smear * Math.sin(f * 3), { size: 84, color: '#1b1f4a', a: mix(i === 0 ? 1 : 0, 0.075 * (1 - f * 0.65), smear) });
  }
  ctx.restore();
  ctx.restore();
}
function gebirge(ctx, t, s) {
  const up = s2(lin(s.a + 0.35, s.a + 2.35, t));
  const view = { tilt: mix(0.98, 0.45, up), cy: mix(560, 655, up), rise: mix(1, 0.86, up) };
  const spread = (k) => spring(Math.max(0, t - (s.a + 0.55 + k * 0.038)), 1.1, 4.6);
  const standing = s2(lin(s.a + 2.5, s.a + 2.9, t));
  const missed = s.w('only just');
  const g = B.GIPFEL();
  const push = s2(lin(missed - 0.7, missed + 0.75, t));
  const cam = zoomTo({ s: 1, x: 0, y: 0 }, { s: 1.62, x: 1060 - 1.62 * g.x, y: 430 - 1.62 * g.y }, push);
  const drift = lin(s.a, s.b, t);
  scaled(ctx, cam.x, cam.y, cam.s, (c) => {
    c.drawImage(himmel(), -100 + 20 * drift, mix(-420, -180, up), W + 200, 920);
    const cloud = (i, x, y, k, hell, v) => { c.save(); c.globalAlpha *= up; c.drawImage(wolke(i, hell), x + v * (t - s.a), y, 900 * k, 260 * k); c.restore(); };
    cloud(1, 1330, 250, 0.7, 1, -9);
    cloud(2, -330, 330, 0.8, 1, -6);
    form(c, ALL.map(([x, y]) => [x, y < 0 ? 915 : y + 100]), '#0a0d2c');
    c.drawImage(tisch(), -100, 902);
    if (standing < 1) { B.kartenblatt(c, view, 'tag'); B.gebirge(c, view, 'tag', { spread, schnell: true }); }
    if (standing > 0) { c.save(); c.globalAlpha *= standing; c.drawImage(berg('tag'), -100, 0); c.restore(); }
    kartusche(c, view, (q) => {
      q.globalAlpha *= 1 - s2(lin(0, 0.2, push)); // gone before the camera takes it down into the subtitles
      words(q, t, spoken(s.T, 'the seventies', undefined, s.a - 0.2, { 1: 'SEVENTIES' }), 0, 44, { size: 128, color: '#fff0cf' });
    });
    // the flight
    const [from, over] = [s.w('misunderstood') - 0.5, s.w('missed') - 0.16];
    const u = kf(t, [[from, 0], [over, UEBER, (v) => v], [over + 0.75, 5.6 / 7, (v) => v], [over + 2.2, 1, (v) => v]]);
    const shiver = Math.max(0, t - over);
    const line = flug('knapp').map(([x, y], i) => [x, y + (shiver > 0 && i > 60 ? 7 * Math.exp(-shiver * 0.9) * Math.sin(i * 0.22 - t * 26) * clamp((i - 60) / 80) : 0)]);
    B.fluglinie(c, line, u);
    cloud(3, 120, 20, 0.62, 1, -16);
    // the air that was left: not wider than a finger
    const air = at(t, over - 0.05, 0.3, s2);
    halo(c, g.x, g.y - 8, 150, P.g0, 0.9 * air * Math.exp(-Math.max(0, t - over) * 1.2));
  });
  const strip = at(t, s.w('misunderstood') - 0.35, 0.85, xo) * (1 - at(t, missed - 1.2, 1.15, s2));
  if (strip > 0.002) funkstreifen(ctx, t, s, { u: strip, smear: at(t, s.we('one instruction') + 0.02, 0.5, s2) });
}
/** The rollers become contour lines, the belt becomes the map */
const rollenWerdenLinien = {
  k: 'fn', lead: 0.5, dur: 1.3,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const e = q4(u);
    const lift = 900 * e;
    const flat = { tilt: 0.98, cy: 560, rise: 1 };
    const top = mix(BAND.y - 14, -60, q4(lin(0, 0.85, u)));
    if (top > -20) { ctx.save(); ctx.translate(0, -lift); before(ctx); ctx.restore(); } // later the map covers it
    const bottom = mix(BAND.y + BAND.h + 16, H + 60, s2(lin(0, 0.5, u)));
    ctx.save();
    ctx.beginPath();
    ctx.rect(-60, top, W + 120, bottom - top);
    ctx.clip();
    ctx.globalAlpha *= s2(lin(0, 0.25, u));
    B.kartenblatt(ctx, flat, 'tag');
    ctx.restore();
    const see = B.sicht(flat);
    const colours = (k) => { const a = k / (B.LAGEN - 1); return a < 0.5 ? mixHex('#27477f', '#8fa3bd', a * 2) : mixHex('#8fa3bd', '#fff3d6', a * 2 - 1); };
    B.linien().forEach((loops, k) => {
      if (!loops.length) return;
      const rx = 90 + k * 0.86 * BAND.step;
      const own = s2(lin(0.02 + k * 0.008, 0.72 + k * 0.008, u));
      const target = even(loops[0].map(([x, z]) => see(x, z, 0)).filter((_, i) => i % 2 === 0), 120);
      const a = s2(lin(0, 0.12, u));
      form(ctx, morph(rrPts(rx, BAND.y, 54, BAND.h, 20, 120), target, own), rgba(mixHex('#3f4c80', colours(k), own), a));
    });
    ctx.save();
    ctx.globalAlpha *= s2(lin(0.72, 1, u));
    after(ctx);
    ctx.restore();
    return undefined;
  },
};


// ── 5.08, 5.09 · one wall, two halves. Light: a brass lamp over the left one ──
const WAND = { v: [960, 470] };
const holzwand = () => holz('s5 wand', 860, 1240, { tone: 'nacht' });
/** Pushes a piece of the wall: cam = x of the world at the left edge of the screen. lit = [left, right], notes(block, i, j) → draws what lies in the hole */
function faecherwand(ctx, cam, lit, inhalt = null) {
  for (let k = 0; k < 4; k += 1) { const x = -120 + k * 1240 - cam; if (x < W + 60 && x > -1300) { ctx.save(); ctx.translate(x, H + 40); ctx.rotate(-Math.PI / 2); ctx.scale(1, k % 2 ? -1 : 1); ctx.drawImage(holzwand(), 0, k % 2 ? -1240 : 0, 1160, 1240); ctx.restore(); } }
  for (const block of [0, 1]) {
    const bx = B.FACH.x + block * B.FACH.block - cam;
    if (bx > W + 40 || bx < -1560) continue;
    const v = lit[block];
    form(ctx, poly(bx - 150, -60, 1734, H + 120), null, sh(0, H + 60, 0, 200, '#0a0a26', 0.9), (c) => { c.fillStyle = rgba('#0a0b2a', 0.82 * (1 - v) + 0.12); c.fillRect(bx - 150, -60, 1734, H + 120); });
    if (block === 0) form(ctx, poly(bx - 150, -60, 1734, 420), null, orb(bx + 707, 60, 760, '#ffc777', 0.5 * v));
    for (let j = 0; j < 3; j += 1) for (let i = 0; i < 5; i += 1) {
      const [wx, wy] = B.fachOrt(block, i, j);
      if (wx - cam > W + 20 || wx - cam < -300) continue;
      const own = block === 0 ? clamp(v * (1.1 - Math.hypot((i - 2) * 0.24, j * 0.3))) : v * (0.32 + 0.2 * i / 4);
      B.fach(ctx, wx - cam, wy, B.FACH.w, B.FACH.h, WAND.v, own, { warm: block === 0 });
      inhalt?.(block, i, j, wx - cam, wy, own);
      form(ctx, poly(wx - cam - 5, wy + B.FACH.h, B.FACH.w + 10, 13), block === 0 ? '#7a4a30' : '#232c5c', sh(0, wy + B.FACH.h - 2, 0, wy + B.FACH.h + 14, block === 0 ? '#ffd895' : '#7f9be0', 0.75 * Math.max(0.25, own)));
    }
    B.schild(ctx, block ? 'THE OTHERS' : 'OUR PILOTS', bx + 707, 150, { size: 72, lit: block ? 0.3 * v + 0.06 : v });
  }
  // the post between the two halves
  form(ctx, poly(B.FACH.block - 40 + 120 - cam, -60, 62, H + 120), '#2a1c34', sh(B.FACH.block + 78 - cam, 0, B.FACH.block + 120 - cam, 0, '#e8a75a', 0.6 * lit[0]));
}
const ZETTELZEIT = (s, i, j) => s.a + 0.62 + ((i * 7 + j * 5) % 15) * 0.07 + (i === 2 && j === 1 ? -9 : 0);
const imFach = (x, y) => [x + 131 + (WAND.v[0] - x - 131) * 0.1, y + 118 + (WAND.v[1] - y - 100) * 0.05]; // where a note leans
function zettelIn(ctx, x, y, i, j, u, t) { // u = seconds since it was let go
  if (u <= 0) return;
  const [tx, ty] = imFach(x, y);
  const e = s2(lin(0, 0.42, u));
  const fall = u > 0.42 ? 9 * Math.abs(ring(u - 0.42, 1.8, 8)) : 0;
  const rot = 0.05 * Math.sin(i * 4 + j * 7) + (1 - e) * (0.35 * Math.sin(i + j * 3)) + 0.03 * ring(u - 0.42, 2.6, 6);
  const z = mix(0.7, 0.78, e);
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y + 1, B.FACH.w, B.FACH.h - 3); ctx.clip(); // it is dropped in from above, through a slot, and never crosses another hole
  const [px, py] = [mix(tx + 26 * Math.sin(i * 3 + j), tx, e), mix(y - 130, ty, e * e) - fall];
  form(ctx, poly(px - 70 * z + 14, py - 100 * z + 18, 165 * z, 210 * z), rgba('#080618', 0.45 * e));
  ctx.translate(px, py);
  ctx.rotate(rot);
  ctx.scale(z, z);
  ctx.drawImage(B.warnzettel(), -120, -145, 240, 290);
  ctx.drawImage(miniberg(), ...B.ZETTELBILD);
  ctx.restore();
}
const miniberg = () => art('s5 miniberg', 164 * 3, 92 * 3, (c) => { c.scale(0.25625, 0.25625); c.drawImage(himmel(), -100, -180, W + 200, 920); c.drawImage(berg('tag'), -100, 0); }, 1);
const ERSTER = [2, 1];
function faecher(ctx, t, s, { erste = true } = {}) {
  const nobody = s.r('5.09');
  const ride = s2(lin(nobody - 0.55, nobody + 1.2, t));
  const cam = B.FACH.block * ride + mix(-14, 14, lin(s.a, s.b, t));
  const right = 0.55 + 0.1 * Math.sin(t * 0.9);
  faecherwand(ctx, cam, [1, right], (block, i, j, x, y, own) => {
    if (block === 0) {
      if (i === ERSTER[0] && j === ERSTER[1] && !erste) return;
      zettelIn(ctx, x, y, i, j, t - ZETTELZEIT(s, i, j), t);
    } else if ((i * 3 + j) % 7 === 1) { // a cobweb in the corner
      ctx.save();
      ctx.strokeStyle = rgba('#a9bdf0', 0.5);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let k = 0; k < 5; k += 1) { const q = (k / 4) * Math.PI / 2; ctx.moveTo(x, y); ctx.lineTo(x + 96 * Math.cos(q), y + 84 * Math.sin(q)); }
      for (const f of [0.35, 0.6, 0.85]) for (let k = 0; k < 4; k += 1) { const [q, p] = [(k / 4) * Math.PI / 2, ((k + 1) / 4) * Math.PI / 2]; ctx.moveTo(x + 96 * f * Math.cos(q), y + 84 * f * Math.sin(q)); ctx.quadraticCurveTo(x + 84 * f * Math.cos((q + p) / 2), y + 72 * f * Math.sin((q + p) / 2), x + 96 * f * Math.cos(p), y + 84 * f * Math.sin(p)); }
      ctx.stroke();
      ctx.restore();
    }
  });
  // the lamp over the left half, moonlight and dust over the right one
  const lx = B.FACH.x + 707 - cam;
  if (lx > -500) { halo(ctx, lx, 40, 460, P.amber, 0.5); form(ctx, [[lx - 150, -20], [lx + 150, -20], [lx + 118, 34], [lx - 118, 34]], '#8a5a2c', sh(lx - 150, 0, lx + 60, 30, '#ffe2a0', 0.8)); form(ctx, poly(lx - 112, 34, 224, 10), '#fff3cf'); }
  const mx = B.FACH.block + 1500 - cam;
  if (mx < W + 1500) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha *= 0.55;
    ctx.drawImage(soft('s5 mondstrahl', 1700, 1300, (q) => form(q, [[1150, 60], [1480, 60], [760, 1240], [180, 1240]], '#3f5fb4', sh(1300, 0, 700, 700, '#a9c6ff', 0.6)), 26), mx - 1260, -100, 1700, 1300);
    ctx.restore();
    const random = prng(58);
    for (let i = 0; i < 46; i += 1) {
      const [a, b, c, d] = [random(), random(), random(), random()];
      const x = mx - 900 + a * 1100 + 26 * Math.sin(t * 0.35 + d * 9);
      const y = 80 + ((b * 900 + t * (12 + 14 * c)) % 900);
      halo(ctx, x, y, 7 + 6 * d, '#cfe0ff', 0.28 + 0.3 * c, { grain: 0 });
    }
  }
}
/** The whole mountain becomes the picture on the note, the note goes into its hole */
const bergWirdZettel = {
  k: 'fn', lead: 0.35, dur: 0.95,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    faecher(ctx, t, folgt(s, '5.08', '5.10'), { erste: false });
    const cam = mix(-14, 14, 0);
    const [wx, wy] = B.fachOrt(0, ...ERSTER);
    const [tx, ty] = imFach(wx - cam, wy);
    const e = q4(u);
    const z = Math.exp(mix(Math.log(W / 164), Math.log(0.78), e)); // size of the note
    const rot = 0.05 * Math.sin(ERSTER[0] * 4 + ERSTER[1] * 7) * e + 0.12 * Math.sin(Math.PI * e);
    const g = (z - W / 164) / (0.78 - W / 164);
    const full = [W / 2, H / 2 + (-H / 2) - B.ZETTELBILD[1] * (W / 164)];
    const [px, py] = [mix(full[0], tx, g), mix(full[1], ty, g) - 60 * Math.sin(Math.PI * lin(0.55, 1, u)) ];
    ctx.save();
    ctx.beginPath();
    ctx.rect(-60, -200, W + 120, 200 + mix(H + 60, wy + B.FACH.h - 2, s2(lin(0.72, 0.95, u))));
    ctx.clip();
    form(ctx, poly(px - 80 * z + 14, py - 106 * z + 18, 165 * z, 210 * z), rgba('#080618', 0.45));
    ctx.translate(px, py);
    ctx.rotate(rot);
    ctx.scale(z, z);
    ctx.drawImage(B.warnzettel(), -120, -145, 240, 290);
    ctx.drawImage(miniberg(), ...B.ZETTELBILD);
    const own = 1 - s2(lin(0.5, 0.8, u));
    if (own > 0) { ctx.beginPath(); ctx.rect(-82, -106, 164, 92.25); ctx.clip(); ctx.globalAlpha *= own; ctx.translate(-82, -106); ctx.scale(164 / W, 164 / W); before(ctx); }
    ctx.restore();
    return undefined;
  },
};


// ── 5.10 · the stillest picture. Light: ninety-two lamps ──
const nachthimmel = (k) => memo(`s5 nachthimmel ${k}`, () => plate(W + 200, 760, (x, y) => 0.06 + 0.5 * Math.exp(-((Math.hypot((x - 1500) * 0.5, y - 640) / 460) ** 1.7)) * (k ? 1.7 : 1), k ? [[0, '#101a4e'], [0.4, '#33498c'], [0.7, '#8b83ac'], [1, '#f0c3a0']] : [[0, '#070b28'], [0.4, '#16225c'], [1, '#33478f']], { grain: 0.26, seed: 74 }));
const DORF = memo('s5 dorf', () => { // ninety-two houses in the plain before the mountain
  const random = prng(92);
  const see = B.sicht(B.FERN);
  const out = [];
  while (out.length < 92) {
    const [x, z] = [-85 + random() * 965, 350 + random() * 184];
    if (z < 372 + 26 * Math.sin(x / 90) || out.some(([a, b]) => Math.hypot(a - x, (b - z) * 1.5) < 34)) continue;
    out.push([x, z, random()]);
  }
  return out.sort((a, b) => a[1] - b[1]).map(([x, z, v]) => [...see(x, z, 0), v, 1 + z * 0.0004]);
});
const hausForm = (c, kind) => { // foot at y 100. One window is lit, and the lamp beside the door
  const lit = (...pts) => { for (const [x, y, w, h] of pts) { form(c, poly(x, y, w, h), '#ffdf98', orb(x + w / 2, y + h / 2, w, '#fff6d8', 0.9)); form(c, poly(x + w / 2 - 0.9, y, 1.8, h), '#6a4a4a'); form(c, poly(x, y + h * 0.45, w, 1.6), '#6a4a4a'); } };
  const door = (x, w = 12, h = 27) => { form(c, poly(x, 100 - h, w, h), '#131b48'); form(c, circlePts(x + w + 5, 100 - h + 3, 2.6, 12), '#fff2c4'); };
  const body = (x, y, w) => form(c, poly(x, y, w, 100 - y), '#2f417c', sh(x - 6, 0, x + w * 0.7, 0, '#8f9fd6', 0.5), sh(0, 104, 0, 72, '#c98f5a', 0.4));
  const roof = (...pts) => form(c, pts, '#4a5da0', sh(pts[0][0] - 4, pts[0][1], pts[0][0] + 44, pts[0][1] - 26, '#cbd6ff', 0.6));
  if (kind === 0) { form(c, poly(64, 20, 9, 24), '#26356c'); body(24, 48, 52); roof([14, 54], [50, 16], [86, 54]); lit([34, 62, 18, 20]); door(58); }
  if (kind === 1) { form(c, poly(24, 26, 9, 20), '#26356c'); body(12, 56, 76); roof([4, 60], [22, 30], [78, 30], [96, 60]); lit([20, 68, 16, 16], [66, 68, 14, 16]); door(43); }
  if (kind === 2) { body(30, 34, 42); roof([21, 40], [51, 6], [81, 40]); lit([42, 46, 16, 15]); form(c, poly(36, 74, 12, 14), '#1c2860'); door(54, 11, 26); }
  if (kind === 3) { form(c, poly(28, 22, 9, 24), '#26356c'); body(22, 50, 56); roof([12, 56], [44, 20], [88, 56]); lit([52, 63, 18, 19]); door(30); }
};
const haus = (kind) => art(`s5 haus ${kind}`, 100, 110, (c) => hausForm(c, kind), 2);
const hausNah = () => art('s5 haus nah', 1000, 1100, (c) => scaled(c, 0, 0, 10, (q) => hausForm(q, 0)));
/** The same ninety-two once we have come down into the valley: seven rows, [x, foot, height, kind] in the order of DORF */
const TAL = memo('s5 tal', () => {
  const random = prng(921);
  const order = DORF.map(([x, y], i) => [x, y, i]).sort((p, q) => p[1] - q[1]);
  const out = [];
  let from = 0;
  for (const [n, y, size] of [[20, 486, 34], [17, 520, 43], [15, 562, 54], [13, 617, 69], [11, 688, 88], [9, 776, 110], [7, 884, 138]]) {
    order.slice(from, from + n).sort((p, q) => p[0] - q[0]).forEach(([, , i], k) => { out[i] = [24 + ((k + 0.5 + (random() - 0.5) * 0.34) * (W - 48)) / n, y - random() * size * 0.12, size, Math.floor(random() * 4)]; });
    from += n;
  }
  return out;
});
const TALFOLGE = DORF.map((_, i) => i).sort((p, q) => TAL[p][2] - TAL[q][2] || TAL[p][1] - TAL[q][1]);
const HAUS = TALFOLGE.filter((i) => TAL[i][2] === 110).sort((p, q) => Math.abs(TAL[p][0] - 1130) - Math.abs(TAL[q][0] - 1130))[0]; // through its window we get to the book
TAL[HAUS][3] = 0;
const waldrand = () => art('s5 waldrand', W + 400, 130, (c) => { // dark trees between the last houses and the mountain
  const random = prng(64);
  for (let x = -20; x < W + 420; x += 13 + random() * 22) { const [h, w] = [34 + random() * 66, 13 + random() * 13]; form(c, [[x - w, 130], [x - w * 0.5, 130 - h * 0.55], [x, 130 - h], [x + w * 0.5, 130 - h * 0.55], [x + w, 130]], '#0a1036', sh(x - w, 0, x, 0, '#33478f', 0.5)); }
});
const talboden = () => memo('s5 talboden', () => plate(W + 200, 700, (x, y) => 0.12 + 0.5 * Math.exp(-((Math.hypot((x - 1100) * 0.6, (y - 190) * 1.5) / 520) ** 1.6)), [[0, '#080c2c'], [0.4, '#16225c'], [1, '#3a4a86']], { grain: 0.28, seed: 105 }));
function stille(ctx, t, s) {
  const dawn = s2(lin(s.w('never') - 0.2, s.b + 0.9, t));
  const stop = s.w('mountain') + 0.02;
  const down = s2(lin(stop + 0.42, stop + 2.0, t)); // nothing falls and nothing bursts. We only go down into the valley, where the lamps are
  const ridge = B.GIPFEL();
  const m = mix(1, 1.42, down);
  ctx.drawImage(nachthimmel(0), -100, -190 - 60 * down, W + 200, 830);
  if (dawn > 0) { ctx.save(); ctx.globalAlpha *= 0.75 * dawn; ctx.drawImage(nachthimmel(1), -100, -190 - 60 * down, W + 200, 830); ctx.restore(); }
  form(ctx, poly(-60, 905, W + 120, 300), '#070a24');
  scaled(ctx, mix(ridge.x, 1150, down) - ridge.x * m, mix(ridge.y, 128, down) - ridge.y * m, m, (c) => {
    c.drawImage(berg('nacht'), -100, 0);
    if (t < stop + 0.5) kartusche(c, B.FERN, (q) => words(q, t, spoken(s.T, 'six weeks later', undefined, s.a - 0.3, { 2: 'LATER' }), 0, 38, { size: 98, color: rgba('#dfe6ff', 1 - s2(lin(stop + 0.05, stop + 0.5, t))) }));
    const gone = s2(lin(stop + 0.05, stop + 1.5, t)); // it does not fall and does not burst. It is only not there any more
    B.fluglinie(c, flug('ende'), kf(t, [[s.a + 0.2, 0], [stop, 1, (v) => v]]), { head: 1 - s2(lin(stop, stop + 0.5, t)), glow: 1 - gone, a: 1 - 0.8 * gone });
  });
  if (down > 0) { // the floor of the valley comes up under us, out of the dark
    ctx.save();
    ctx.globalAlpha *= s2(lin(0, 0.24, down));
    const y0 = mix(930, 458, s2(lin(0, 0.86, down)));
    const g = mix(0.55, 1, down);
    scaled(ctx, W / 2 - (W / 2 + 200) * g, y0 - 118 * g, g, (c) => c.drawImage(waldrand(), 0, 0));
    ctx.drawImage(talboden(), -100, y0 - 4, W + 200, 700);
    ctx.restore();
  }
  for (const i of TALFOLGE) {
    const [x0, y1, v, k] = DORF[i];
    const [x2, y2, size, kind] = TAL[i];
    const [x, foot, h] = [mix(x0, x2, down), mix(y1, y2, down), Math.exp(mix(Math.log(38 * k), Math.log(size), down))];
    const live = 1 + 0.12 * Math.sin(t * (1.3 + v) + i * 2.1);
    if (x < -120 || x > W + 120) continue;
    halo(ctx, x + 0.06 * h, foot + 0.02 * h, 1.25 * h, P.amber, 0.46 * live, { flat: 0.42 });
    ctx.drawImage(haus(kind), x - 0.5 * h, foot - h, h, 1.1 * h);
    halo(ctx, x + 0.2 * h, foot - 0.24 * h, 0.34 * h, '#fff0c0', 0.8 * live, { grain: 0 });
  }
}

// ── 5.11 · a log book in an open drawer. Light: the one sentence ──
const SEITE = [760, 178, 700, 560];
const lade = () => art('s5 lade', W + 200, 1240, (c) => {
  c.translate(100, 60);
  c.save(); c.translate(-100, 1180); c.rotate(-Math.PI / 2); c.drawImage(holz('s5 lade', 1240, 2120, { tone: 'nacht' }), 0, 0); c.restore();
  form(c, poly(-100, -60, W + 200, 1240), null, orb(960, 440, 1100, '#e6a65c', 0.35));
  form(c, poly(-100, -60, W + 200, 1240), null, (q) => { q.fillStyle = rgba('#0c0a28', 0.45); q.fillRect(-100, -60, W + 200, 1240); });
  // the walls of the drawer and its front board
  form(c, poly(120, -60, 1680, 940), null, sh(120, 0, 260, 0, '#05061a', 0.9), sh(1800, 0, 1660, 0, '#05061a', 0.8), sh(0, 890, 0, 800, '#05061a', 0.8));
  for (const x of [60, 1800]) form(c, poly(x, -60, 60, 1010), '#4a2f38', sh(x, 0, x + 60, 0, '#c98b4a', x > 900 ? 0.7 : 0.4));
  form(c, poly(-20, 880, W + 40, 92), '#5a3830', sh(0, 874, 0, 926, '#ffcf8a', 0.75), sh(0, 980, 0, 930, '#150e2a', 0.8));
  form(c, poly(-100, 1150, W + 200, 30), null, sh(0, 1182, 0, 1156, '#0a0820', 0.85)); // lower edge of the front
  // things that lie in there: a pencil, a paper clip, a key
  form(c, poly(1552, 690, 220, 16), '#c98b2a', sh(0, 688, 0, 700, '#ffe2a0', 0.8));
  form(c, [[1552, 690], [1552, 706], [1524, 698]], '#ead3a8');
  c.lineWidth = 6; c.strokeStyle = '#8f9cc8';
  c.beginPath(); c.arc(214, 620, 30, 0, 7); c.moveTo(214, 650); c.lineTo(226, 760); c.moveTo(224, 740); c.lineTo(254, 736); c.moveTo(226, 758); c.lineTo(252, 754); c.stroke();
  // the book
  c.translate(150, 0);
  form(c, poly(212, 170, 1130, 610), rgba('#04051a', 0.7));
  form(c, rrPts(186, 146, 1140, 616, 14, 80), '#243263', sh(1330, 0, 1100, 0, '#7d95d6', 0.6));
  form(c, [[206, 172], [608, 180], [608, 738], [206, 742]], '#b9ab9c', sh(620, 0, 420, 0, '#4a3f66', 0.85), sh(200, 0, 330, 0, '#efe2c8', 0.6));
  form(c, poly(SEITE[0] - 150, ...SEITE.slice(1)), '#e4d8bf', sh(604, 0, 760, 0, '#6a5a78', 0.8), sh(1320, 160, 800, 560, '#fff8e6', 0.8));
  c.strokeStyle = rgba('#4a5a96', 0.4); c.lineWidth = 2;
  c.beginPath();
  for (let y = 250; y < 730; y += 48) { c.moveTo(236, y); c.lineTo(584, y); if (y !== 442) { c.moveTo(650, y); c.lineTo(1280, y); } }
  for (const x of [330, 470, 760]) { c.moveTo(x, 200); c.lineTo(x, 724); }
  c.stroke();
  const random = prng(11);
  for (let y = 250; y < 730; y += 48) for (const [from, to] of [[242, 322], [342, 458], [482, 578], [664, 750]]) { // figures from other days, unreadable
    if (from > 600 && y > 330 && y < 560) continue;
    let x = from;
    while (x < to - 14) { const w = 8 + random() * 26; form(c, limb([[x, y - 9 - random() * 6], [x + w * 0.5, y - 14 - random() * 8], [x + w, y - 8]], [2.2, 2.6, 1.6], 10), rgba('#2a3068', 0.6)); x += w + 7; }
  }
});
const zu = (t, s) => ((v) => v * v * (3 - 2 * v))(lin(s.b - 0.42, s.b + 0.5, t)); // the drawer runs in, 0 … 1
const ladeNah = (t, s) => 1 + 0.045 * s2(lin(s.a, s.b + 0.4, t)); // we lean towards the entry
function schublade(ctx, t, s, { raum = 1 } = {}) {
  const said = spoken(s.T, 'landed safely', undefined, s.a, { 1: 'SAFELY' });
  const lit = s2(lin(s.a + 0.2, s.a + 1.1, t)) * 0.35 + 0.65 * s2(lin(s.w('landed') - 0.1, s.w('safely') + 0.4, t));
  if (raum) form(ctx, ALL, '#05061c');
  ctx.save();
  nah(ctx, 1112, 438, ladeNah(t, s));
  ctx.save();
  ctx.translate(0, -790 * zu(t, s));
  ctx.drawImage(lade(), -100, -60);
  halo(ctx, 1080, 420, 660, '#ffcf82', 0.24 + 0.22 * lit, { flat: 0.75 });
  // the entry has always stood there. When the voice reads it, it is ink again
  words(ctx, t, said.map((w) => ({ ...w, t: s.a - 9 })), 1112, 438, { size: 100, align: 'center', color: rgba('#1b1f4a', 0.34) });
  words(ctx, t, said, 1112, 438, { size: 100, align: 'center', color: '#1b1f4a', from: 0, dur: 0.3, tint: (i, k) => rgba('#1b1f4a', k) });
  form(ctx, poly(840, 456, 540, 4), rgba('#b87423', lit));
  halo(ctx, 1110, 400, 420, '#ffe9b0', 0.55 * lit, { flat: 0.34 });
  ctx.restore();
  // the table above it, its edge throws a shadow into the drawer
  form(ctx, poly(-60, 92, W + 120, 60), null, sh(0, 90, 0, 170, '#03041a', 0.95));
  form(ctx, poly(-60, -60, W + 120, 156), '#33222f', sh(0, 100, 0, 40, '#d99a5a', 0.55 + 0.3 * lit), sh(-60, 0, 700, 0, '#0c0a24', 0.8));
  ctx.restore();
}

/** Into one of the empty holes: the night is in there */
const insDunkel = {
  k: 'fn', lead: 0.45, dur: 1.15,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [x, y] = B.fachOrt(1, 2, 1);
    const [px, py, w, h] = [x - B.FACH.block - 14, y, B.FACH.w, B.FACH.h];
    return tor(ctx, u, before, after, [px + w * 0.15, py + h * 0.15, w * 0.7, w * 0.7 * 9 / 16], [0, 0, W, H]);
  },
};
/** The lit window of one of the houses is the page of a book */
const fensterWirdSeite = {
  k: 'fn', lead: 0.35, dur: 1.2,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [x, foot, h] = TAL[HAUS];
    const near = s2(lin(0.3, 0.52, u)); // close up it is a house of its own, not an enlarged little one
    return tor(ctx, u, (c) => {
      before(c);
      if (near <= 0) return;
      form(c, poly(x - W, foot - W, 2 * W, 2 * W), rgba('#111a4e', 0.92 * near));
      halo(c, x + 0.06 * h, foot + 0.02 * h, 1.25 * h, P.amber, 0.46 * near, { flat: 0.42, grain: 0 });
      c.save(); c.globalAlpha *= near; c.drawImage(hausNah(), x - 0.5 * h, foot - h, h, 1.1 * h); c.restore();
      halo(c, x + 0.2 * h, foot - 0.24 * h, 0.34 * h, '#fff0c0', 0.8 * near, { grain: 0 });
    }, after, [x - 0.16 * h, foot - 0.38 * h, 0.18 * h, 0.2 * h], SEITE, { p: 0.82, auf: [0.64, 1], weich: true });
  },
};

/** The drawer runs in under the table, and below it lies the room in which nobody can hand it in */
const ladeWirdZimmer = {
  k: 'fn', lead: 0.42, dur: 1.3,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    after(ctx);
    form(ctx, ALL, rgba('#05061c', 0.5 * (1 - s2(lin(0.3, 0.9, u)))));
    ctx.save();
    ctx.translate(0, -420 * xi(lin(0.34, 0.86, u)));
    const low = 438 + ladeNah(t, s) * (742 - 790 * zu(t, s));
    form(ctx, poly(-60, low - 6, W + 120, 150), null, sh(0, low - 6, 0, low + 140, '#03041a', 0.85 * (1 - s2(lin(0.5, 0.92, u))))); // its shadow on what lies behind
    schublade(ctx, t, s, { raum: 0 });
    return ctx.restore();
  },
};

// ── 5.12, 5.13 · hands over keys. Light: the screen ──
const step16 = B.step;
const SCHIRM = [430, 70, 1060, 560];
const tastatur = () => art('s5 tastatur', W + 200, 620, (c) => {
  c.translate(100, 40);
  form(c, [[250, 0], [1670, 0], [1990, 560], [-70, 560]], '#1b234e', sh(0, -10, 0, 230, '#a9c6f2', 0.8), sh(0, 600, 0, 260, '#080c28', 0.8));
  form(c, [[310, 30], [1610, 30], [1800, 400], [120, 400]], '#0b1034');
  const X = (u, v) => mix(mix(326, 142, v), mix(1594, 1778, v), u);
  const Y = (v) => 40 + 350 * v ** 1.12;
  for (let j = 0; j < 5; j += 1) {
    const n = [14, 14, 13, 12, 7][j];
    const edge = j === 4 ? [0, 0.1, 0.2, 0.3, 0.72, 0.81, 0.9, 1] : Array.from({ length: n + 1 }, (_, i) => i / n);
    for (let i = 0; i < n; i += 1) {
      const [v0, v1] = [(j + 0.06) / 5, (j + 0.88) / 5];
      const g = 0.004;
      const q = [[X(edge[i] + g, v0), Y(v0)], [X(edge[i + 1] - g, v0), Y(v0)], [X(edge[i + 1] - g, v1), Y(v1)], [X(edge[i] + g, v1), Y(v1)]];
      form(c, q.map(([x, y]) => [x, y + 6]), '#060a24');
      form(c, q, '#2f3b74', sh(0, q[0][1] - 4, 0, q[2][1] + 6, '#cfe2fb', 0.75 - j * 0.1));
    }
  }
  form(c, [[690, 420], [1230, 420], [1268, 545], [652, 545]], '#232c5e', sh(0, 410, 0, 540, '#8fa9de', 0.45));
});
const wandlicht = () => memo('s5 wandlicht', () => plate(W + 200, H + 260, (x, y) => 0.06 + 0.72 * Math.exp(-((Math.hypot((x - 1060) * 0.62, y - 1250) / 760) ** 1.8)), [[0, '#070a26'], [0.35, '#1c2a6a'], [0.62, '#46619f'], [0.85, '#8fb0dc'], [1, '#d5e8fb']], { grain: 0.3, seed: 131 }));
const schattenhand = (side) => soft(`s5 schattenhand ${side}`, 2800, 700, (c) => { // a flat hand is enough to be an aircraft
  const pose = { side: 'right', pose: POSE.flat, sleeve: 0.12, ...(side < 0 ? { yaw: 90, roll: -88 } : { yaw: -90, roll: 88 }) };
  form(c, handPath(side < 0 ? 700 : 2100, 350, 820, { ...pose, elbow: side < 0 ? [2700, 420] : [100, 420] }), '#0a0e33');
}, 3, 2);
const kommt = (t, s) => s.r ? [s.r('5.13'), s.w('up there'), s.w('own mistake')] : [];
const blinkt = (since) => (since < 0.3 ? 1 : 0.5 + 0.5 * clamp(3.4 * Math.cos((since - 0.3) * Math.PI * 2 * 0.95), -1, 1));
/** The laptop on its way from the side view on his knees (0) to the front view (1): how its lid and its deck lie in the picture. Both hang on the hinge */
const GELENK = [960, 683];
function drehung(u, [x0, y0]) {
  const e = q4(lin(0.06, 1, u));
  const turn = s2(lin(0, 0.86, u)) * Math.PI / 2;
  const [S, C] = [Math.max(0.045, Math.sin(turn)), Math.cos(turn)];
  const k = Math.exp(mix(Math.log(176 / 650), 0, e));
  const [hx, hy] = [mix(x0, GELENK[0], e), mix(y0, GELENK[1], e)];
  const over = s2(lin(0.1, 0.9, u)); // we also rise a little and look down on the keys
  const legt = (a, b, c, d) => (ctx) => ctx.transform(k * a, k * b, k * c, k * d, hx - k * (a * GELENK[0] + c * GELENK[1]), hy - k * (b * GELENK[0] + d * GELENK[1]));
  const D = mix(0.066, 1, Math.min(S, over));
  const flat = 1 - s2(lin(0, 0.35, u)); // seen from the side the lid is a dark edge with a thin bright line in front of it
  const thin = -6 * flat * k / (176 / 650);
  const right = (y) => [hx + thin + k * (S * 564 - 0.354 * C * (y - GELENK[1])), hy + k * (0.42 * C * over * 564 + y - GELENK[1])];
  return { k, hx, hy, thin, kante: [right(GELENK[1]), right(36), 7.5 * flat * k / (176 / 650)], rand: [hx - 1.372 * C * k * 560, hy + D * k * 560, 27 * k * (1 - s2(lin(0, 0.5, u)))], deckel: legt(S, 0.42 * C * over, -0.354 * C, 1), tasten: legt(S, 0.42 * C * over, -1.372 * C, D) };
}
/** dreh < 1 = the laptop is still turning towards us: zimmer(ctx, k, x, y) paints the room behind it, enlarged k times around its hinge at x, y */
function haende(ctx, t, s, { seite = 1, dreh = 1, ab = GELENK, zimmer = null } = {}) {
  const [thirteen, up, own] = kommt(t, s);
  const way = dreh < 1 ? drehung(dreh, ab) : null;
  const wand = way ? s2(lin(0.4, 0.76, dreh)) : 1;
  const pan = s2(lin(thirteen - 0.3, thirteen + 0.6, t)) * (1 - s2(lin(own - 0.95, own - 0.1, t)));
  const cleared = t > (thirteen + own) / 2;
  ctx.save();
  ctx.translate(0, 960 * pan);
  if (wand < 1) zimmer(ctx, way.k, way.hx, way.hy);
  ctx.save();
  ctx.globalAlpha *= wand;
  form(ctx, poly(-60, 200, W + 120, 960), '#0a0e30', sh(0, 190, 0, 420, '#33468c', 0.55));
  ctx.drawImage(wandlicht(), -100, -1130);
  ctx.restore();
  if (pan > 0.01) { // two hands at the sky
    const xa = kf(t, [[thirteen - 0.2, -330], [up + 0.12, 700, (v) => v], [own - 0.3, 1330, (v) => v]]);
    const near = s2(lin(up - 0.5, up, t)) * (1 - s2(lin(up + 0.35, up + 0.9, t)));
    const shake = 3 * near * Math.sin(t * 34);
    ctx.drawImage(schattenhand(1), xa - 2100, -952 - 74 * (1 - near) + shake, 2800, 700); // a hand's breadth, then they pull away from each other
    ctx.drawImage(schattenhand(-1), W - xa - 700, -743 + 74 * (1 - near) - shake, 2800, 700);
  }
  // the screen
  const [x, y, w, h] = SCHIRM;
  halo(ctx, way ? way.hx : x + w / 2, way ? way.hy - 333 * way.k : y + h / 2, 1050 * (way ? way.k : 1), '#cfe6ff', 0.6 * (way ? s2(lin(0, 0.5, dreh)) : 1), { flat: 0.7 });
  if (way) { ctx.save(); ctx.translate(way.thin, 0); way.deckel(ctx); }
  form(ctx, rrPts(x - 34, y - 34, w + 68, h + 90, 26, 100), '#0c1136', sh(0, y - 40, 0, y - 10, '#5f7cc0', 0.5));
  form(ctx, poly(x, y, w, h), mixHex('#8fa9d4', '#e8f1fb', seite), orb(x + w * 0.5, y + h * 0.4, w * 0.6, '#ffffff', 0.9), sh(0, y + h + 60, 0, y + h * 0.55, '#b7cbe8', 0.5));
  if (!seite) { /* the page has left */ } else if (!cleared) { // what he has written so far, too far away to read
    const random = prng(512);
    const done = lin(s.r('5.12') + 1, thirteen + 0.6, t) * 3.4;
    for (let k = 0; k < 4; k += 1) {
      let lx = x + 90;
      const full = lx + (w - 190) * (k === 3 ? 0.5 : 1);
      const stop = mix(lx, full, clamp(done - k));
      while (lx < full - 30) { const ww = 34 + random() * 96; const q = Math.min(ww, stop - lx); if (q > 4) form(ctx, rrPts(lx, y + 96 + k * 84, q, 22, Math.min(10, q / 2 - 0.5), 24), rgba('#33407c', 0.72)); lx += ww + 26; }
      if (done >= k && done < k + 1) form(ctx, poly(stop + 6, y + 82 + k * 84, 6, 50), '#1b1f4a');
    }
  } else {
    const there = at(t, own - 0.12, 0.3, s2);
    const wide = widthOf(ctx, 'I', { size: 230 });
    type(ctx, 'I', x + 120, y + 300, { size: 230, color: '#1b1f4a', a: there });
    const since = t - own;
    const blink = blinkt(since);
    form(ctx, poly(x + 120 + (wide + 34) * there, y + 122, 12, 196), rgba('#1b1f4a', blink));
  }
  if (way) {
    ctx.restore();
    const [low, high, wide] = way.kante;
    if (wide > 0.4) form(ctx, limb([low, high], [wide, wide * 0.9], 20), '#1a2148', sh(low[0] + 60, low[1], low[0] + 10, low[1] - 20, '#4a5fa0', 0.4));
    const [rx, ry, thick] = way.rand; // seen from the side the deck still has an edge
    if (thick > 0.4) form(ctx, limb([[way.hx, way.hy], [rx, ry]], [thick, thick], 8), '#3f4a78', sh(0, way.hy - 10, 0, way.hy + 8, '#e9f5ff', 0.9));
    ctx.save();
    way.tasten(ctx);
  }
  ctx.drawImage(tastatur(), -100, 640);
  if (way) ctx.restore();
  const far = way ? 640 * (1 - s2(lin(0.4, 1, dreh))) : 0; // they come in from below when the keys lie before us
  // his hands. They type, then they hold still, but not quite
  const work = 1 - s2(lin(thirteen - 0.7, thirteen - 0.2, t));
  const look = B.KUEHL;
  if (far < 560) for (const side of [1, -1]) {
    const tap = work * Math.max(0, Math.sin((t * 3.1 + (side > 0 ? 0 : 0.5)) * Math.PI)) ** 3;
    const tremble = [2.6 * Math.sin(t * 57 + side) + 1.5 * Math.sin(t * 83), 2.2 * Math.sin(t * 63 + side * 2)];
    const px = 960 + side * 285 + tremble[0] + 5 * Math.sin(t * 1.3 + side);
    const py = 838 + far + tremble[1] + 13 * tap + 24 * (1 - work);
    ctx.drawImage(soft('s5 handschatten', 460, 360, (q) => form(q, (z) => z.ellipse(230, 180, 150, 95, 0, 0, 7), rgba('#050824', 0.75)), 16), px - 230, py - 250, 460, 360);
    const opt = { side: side > 0 ? 'right' : 'left', look, pose: POSE.hover, yaw: 180, roll: side * -12, pitch: -34, top: 1, l: 0.1, r: 0.1, shade: 0.9, t: t * 2.2, elbow: [960 + side * 520, 1500 + far] };
    hand(ctx, px, py, 430, opt);
    // golden rings on the sleeves
    const [wx, wy] = handAt(px, py, 430, opt).wrist;
    const dir = Math.atan2(1500 + far - wy, 960 + side * 520 - wx);
    scaled(ctx, wx, wy, 1, (c) => { for (let i = 0; i < 4; i += 1) form(c, limb([[128 + i * 26, -84 - i * 2], [136 + i * 26, 0], [128 + i * 26, 84 + i * 2]], [6, 6.5, 6], 16), P.g3, sh(100, -90, 260, 90, P.g0, 0.7)); }, dir);
  }
  ctx.restore();
}
/** 5.12: first the room. On "typing" we go round to his side of the laptop: it turns towards us and his hands lie before us */
function bettrand(ctx, t, s) {
  const from = s.w('typing') - 0.85;
  const u = lin(from, from + 1.25, t);
  if (u >= 1) return haende(ctx, t, s);
  const k0 = 1 + 0.06 * s2(lin(s.a, from + 0.5, t));
  const [x, y] = B.ZIMMER.lap;
  const at0 = [x * k0 - 1240 * (k0 - 1), y * k0 - 640 * (k0 - 1)];
  if (u <= 0) return scaled(ctx, at0[0] - x * k0, at0[1] - y * k0, k0, (q) => B.hotelzimmer(q, t));
  const raum = (c, k, hx, hy, when) => { const z = k0 * k / (176 / 650); scaled(c, hx - x * z, hy - y * z, z, (q) => B.hotelzimmer(q, when, { laptop: 0 })); };
  const half = drehung(0.5, at0); // from half way on the room is far too big and already half covered: one still of it is enough
  const still = () => memo('s5 zimmer nah', () => { const [page, c] = canvas(W, H); raum(c, half.k, half.hx, half.hy, from + 0.625); return page; });
  return haende(ctx, t, s, { dreh: u, ab: at0, zimmer: (c, k, hx, hy) => { if (u < 0.5) return raum(c, k, hx, hy, t); return scaled(c, hx - half.hx * k / half.k, hy - half.hy * k / half.k, k / half.k, (q) => q.drawImage(still(), 0, 0)); } });
}

// ── 5.14 · a counter and the wall behind it. Light: the lamp inside the counter ──
const LUKE = [130, 236, 640, 560];
const BRIEF = [236, 250, 400, 540];
const KLEIN = { x: 960, y: 262, w: 156, h: 122, dx: 172, dy: 138 };
const schalterwand = () => memo('s5 schalterwand', () => plate(W + 200, H + 200, (x, y) => 0.08 + 0.6 * Math.exp(-((Math.hypot((x - 550) * 0.8, y - 560) / 560) ** 1.7)), [[0, '#0a0c2c'], [0.35, '#232457'], [0.65, '#5a4a7a'], [1, '#c98f6a']], { grain: 0.28, seed: 141 }));
const staebe = Array.from({ length: 9 }, (_, i) => LUKE[0] + 40 + i * 70);
const geschnitten = (s) => s.we('takes the name off') - 0.12;
function ganzerBrief(ctx, t, s) {
  const [bx, by, bw, bh] = BRIEF;
  const whole = t < geschnitten(s);
  B.brief(ctx, bx, by, bw, bh, { strip: whole ? 1 : 0, big: 1 });
  if (whole) type(ctx, 'NAME', bx + bw * 0.09, by + bh * 0.125, { size: bh * 0.105, color: '#1b1f4a', a: s2(lin(s.a + 0.3, s.a + 0.7, t)) });
}
function scherenarm(ctx, t, s) {
  const [bx, by, bw, bh] = BRIEF;
  const [cut, gone] = [s.w('takes the name off'), geschnitten(s)];
  const snip = 0.42 * (1 - s2(lin(cut + 0.05, gone, t))) + 0.02;
  const come = at(t, s.w('story') - 0.15, 0.55, xo) * (1 - at(t, gone + 0.12, 0.6, xi));
  if (come > 0.002) B.schere(ctx, mix(W + 500, bx + bw * mix(1.05, 0.62, lin(cut, gone, t)), come), by + bh * 0.17, 1.15, snip, 0);
}
function schalter(ctx, t, s, { ohneBrief = 0 } = {}) {
  ctx.drawImage(schalterwand(), -100, -100);
  const pass = s.w('passes') - 0.05;
  // the wall of all the others, from afar
  form(ctx, rrPts(KLEIN.x - 34, KLEIN.y - 30, 5 * KLEIN.dx + 52, 3 * KLEIN.dy + 48, 10, 60), '#2a1f3c', sh(KLEIN.x - 40, 0, KLEIN.x + 200, 0, '#8a5f58', 0.6));
  const blatt = [];
  for (let k = 0; k < 60; k += 1) { const c = (k * 7) % 15; blatt.push([c % 5, Math.floor(c / 5), pass + 0.02 + k * 0.017, Math.floor(k / 15)]); }
  for (let j = 0; j < 3; j += 1) for (let i = 0; i < 5; i += 1) {
    const first = Math.min(...blatt.filter(([a, b]) => a === i && b === j).map((v) => v[2]));
    const lit = 0.12 + 0.75 * s2(lin(first + 0.5, first + 0.9, t));
    B.fach(ctx, KLEIN.x + i * KLEIN.dx, KLEIN.y + j * KLEIN.dy, KLEIN.w, KLEIN.h, [900, 480], lit, { warm: lit > 0.13 || t > first + 0.5 });
  }
  B.schild(ctx, 'THE OTHERS', KLEIN.x + 2.5 * KLEIN.dx - 8, 178, { size: 50, lit: 0.25 + 0.6 * s2(lin(pass + 0.4, pass + 1, t)) });
  // the counter
  const [x, y, w, h] = LUKE;
  form(ctx, poly(x - 34, y - 40, w + 68, h + 96), '#3a2a4a', sh(x - 40, y - 60, x + 200, y + 100, '#c08a66', 0.7), sh(0, y + h + 60, 0, y + h - 60, '#120e2c', 0.8));
  form(ctx, poly(x, y, w, h), '#f3c98a', orb(x + w / 2, y + 120, 460, '#fff3cf', 0.95), sh(0, y + h, 0, y + h * 0.5, '#8a4f3c', 0.7));
  form(ctx, poly(x + w * 0.24, y - 154, w * 0.52, 104), '#141a48', sh(x + 100, y - 160, x + 380, y - 60, '#4a5fa8', 0.6));
  type(ctx, 'NASA', x + w / 2, y - 74, { size: 88, align: 'center', color: '#fff0cf' });
  halo(ctx, x + w / 2, y + 200, 620, '#ffcf82', 0.35);
  for (const bx of staebe) form(ctx, limb([[bx, y - 4], [bx, y + h]], [6, 6], 10), '#6a4a5a', sh(bx - 8, 0, bx + 4, 0, '#ffe2a6', 0.8));
  form(ctx, limb([[x, y + 86], [x + w, y + 86]], [6, 6], 10), '#6a4a5a', sh(0, y + 78, 0, y + 90, '#ffe2a6', 0.8));
  form(ctx, poly(x - 90, y + h, w + 180, 34), '#7a4a3c', sh(0, y + h - 4, 0, y + h + 30, '#ffd895', 0.85));
  form(ctx, poly(x - 70, y + h + 34, w + 140, 400), '#1b1738', sh(0, y + h + 30, 0, y + h + 130, '#070820', 0.8));
  if (ohneBrief) return;
  // the letter
  const [bx, by, bw, bh] = BRIEF;
  const gone = geschnitten(s);
  const leave = t < blatt.at(-1)[2] ? 0 : 1;
  const cutoff = t >= gone;
  for (const [i, j, from, k] of blatt) { // a hundred copies run out from behind it
    const u = lin(from, from + 0.62, t);
    if (u <= 0) continue;
    const e = s2(u);
    const [tx, ty] = [KLEIN.x + i * KLEIN.dx + 42 + k * 9, KLEIN.y + j * KLEIN.dy + 22 + 5 * k];
    const z = mix(1, 0.2, e);
    const [px, py] = [mix(bx, tx, e), mix(by, ty, e) - 210 * Math.sin(Math.PI * e) * (0.6 + 0.4 * Math.sin(k + i))];
    ctx.save();
    ctx.translate(px + (bw * z) / 2, py + (bh * z) / 2);
    ctx.rotate(0.5 * Math.sin(Math.PI * e) * (j - 1) + 0.04 * Math.sin(i * 5 + k * 3));
    ctx.scale(z, z);
    ctx.drawImage(kleinbrief(), -bw / 2 - 10, -bh / 2 - 10, bw + 40, bh + 40);
    ctx.restore();
  }
  if (leave < 1) { ganzerBrief(ctx, t, s); }
  if (cutoff) { // the strip with the name turns over and falls
    const f = t - gone;
    B.namensstreifen(ctx, bx - 60 * f, by + 1500 * f * f, bw, bh * 0.17, -0.9 * f);
  }
  scherenarm(ctx, t, s);
}
const kleinbrief = () => art('s5 kleinbrief', 440, 580, (c) => B.brief(c, 10, 10, 400, 540, { strip: 0, big: 1 }), 1.2);
/** The camera tilts up from the laptop, the page comes along and is a letter */
const seiteWirdBrief = {
  k: 'fn', lead: 0.45, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const e = q4(u);
    const next = folgt(s, '5.14', '5.15');
    const lift = (H + 40) * e;
    ctx.save(); ctx.translate(0, lift - H - 40); schalter(ctx, t, next, { ohneBrief: 1 }); ctx.restore();
    if (lift < H) { // the light of the laptop runs up into the wall of the counter
      ctx.save(); ctx.beginPath(); ctx.rect(-60, lift - 60, W + 120, H + 200); ctx.clip(); ctx.translate(0, lift); haende(ctx, t, s, { seite: 0 }); ctx.restore();
      form(ctx, poly(-60, lift - 100, W + 120, 60), '#0a0e30', sh(0, lift - 110, 0, lift - 60, '#1b1738', 0.8));
    }
    const q = s2(lin(0.05, 0.95, u));
    const [x, y, w, h] = SCHIRM.map((v, i) => mix(v, BRIEF[i], q));
    const p = s2(lin(0.3, 0.9, u));
    form(ctx, poly(x + 12 * q, y + 16 * q, w, h), rgba('#050820', 0.45));
    form(ctx, poly(x, y, w, h), step16('#e8f1fb', '#e4e6ee', q), orb(x + w / 2, y + h * 0.4, w * 0.6, '#ffffff', 0.9), sh(x + w, y + h, x + w * 0.3, y + h * 0.5, '#b7bcd8', 0.6 * q), sh(0, y + h + 60, 0, y + h * 0.55, '#b7cbe8', 0.5 * (1 - q)));
    type(ctx, 'I', mix(x + 120, x + w * 0.11, q), mix(y + 300, y + h * 0.43, q), { size: mix(230, h * 0.24, q), color: '#1b1f4a' });
    form(ctx, poly(mix(x + 236, x + w * 0.2, q), mix(y + 122, y + h * 0.24, q), 12, Math.max(0, 196 * (1 - q * 1.4))), rgba('#1b1f4a', blinkt(t - s.w('own mistake')) * (1 - s2(lin(0.1, 0.45, u)))));
    for (let k = 0; k < 6; k += 1) { const g = s2(lin(0.3 + k * 0.07, 0.65 + k * 0.07, u)); if (g > 0) form(ctx, poly(x + w * (k < 2 ? 0.26 : 0.11), y + h * (0.29 + k * 0.105) - w * 0.012, w * (k < 2 ? 0.6 : k === 5 ? 0.42 : 0.76) * g, w * 0.026), rgba('#33407c', 0.7)); }
    const real = s2(lin(0.72, 1, u));
    if (real > 0) { ctx.save(); ctx.globalAlpha *= real; ganzerBrief(ctx, t, next); ctx.restore(); }
    scherenarm(ctx, t, next);
    return undefined;
  },
};

// ── 5.15 · the grille of a confessional. Light: only from the other side ──
const GITTER = [800, 120, 320, 700];
const beichtstuhl = () => art('s5 beichtstuhl', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => 0.05 + 0.72 * Math.exp(-((Math.hypot((x - 1620) * 0.9, y - 560) / 520) ** 1.6)), [[0, '#0a0820'], [0.3, '#2a1838'], [0.6, '#7a4636'], [0.85, '#d99a58'], [1, '#ffe0a0']], { grain: 0.3, seed: 151 }), -100, -100);
  // two arches of dark wood
  for (const [x0, x1, lit] of [[-40, 760, 0.25], [1160, 1960, 0.9]]) {
    form(c, (q) => { q.rect(x0 - 200, -120, x1 - x0 + 400, 1400); q.moveTo(x0 + 70, 1300); q.lineTo(x0 + 70, 330); q.bezierCurveTo(x0 + 70, -20, x1 - 70, -20, x1 - 70, 330); q.lineTo(x1 - 70, 1300); q.closePath(); }, null);
    c.save();
    c.beginPath();
    c.rect(x0 - 40, -120, x1 - x0 + 80, 1400);
    c.moveTo(x0 + 70, 1300); c.lineTo(x0 + 70, 330); c.bezierCurveTo(x0 + 70, 20, x1 - 70, 20, x1 - 70, 330); c.lineTo(x1 - 70, 1300); c.closePath();
    c.clip('evenodd');
    form(c, poly(x0 - 40, -120, x1 - x0 + 80, 1400), '#21142e', sh(x1 + 40, 0, x0 + 200, 0, '#8a5234', 0.35 * lit), orb((x0 + x1) / 2, 460, 520, '#b9763f', 0.55 * lit));
    c.restore();
  }
  form(c, poly(740, -120, 440, 1400), '#2b1a34', sh(1190, 0, 960, 0, '#a8683c', 0.7), sh(730, 0, 800, 0, '#0c0922', 0.8));
  form(c, poly(-60, 960, W + 120, 260), '#0c0922', sh(1500, 950, 1500, 1040, '#8a5234', 0.5));
});
const RAUTE = 80;
const gitterlinien = memo('s5 gitter', () => { // from edge to edge of the grille: [[x, y], [x, y]]
  const [x, y, w, h] = GITTER;
  const out = [];
  for (const dir of [1, -1]) for (let k = -Math.ceil(h / RAUTE); k <= Math.ceil((w + h) / RAUTE); k += 1) {
    const x0 = x + k * RAUTE; // the line x = x0 + dir · (py − y)
    const ends = [];
    for (const py of [y, y + h]) { const px = x0 + dir * (py - y); if (px >= x && px <= x + w) ends.push([px, py]); }
    for (const px of [x, x + w]) { const py = y + (px - x0) / dir; if (py > y && py < y + h) ends.push([px, py]); }
    if (ends.length >= 2 && Math.hypot(ends[0][0] - ends[1][0], ends[0][1] - ends[1][1]) > 20) out.push(ends.slice(0, 2).sort((a, b) => a[1] - b[1]));
  }
  return out;
});
const gitterstab = (ctx, [p, q], wide = 8) => form(ctx, limb([p, q], [wide, wide], 8), '#4a2c30', sh(Math.max(p[0], q[0]) + 10, 0, Math.min(p[0], q[0]) - 30, 0, '#e0a45e', 0.55));
const kappeHalt = (c, x, y) => B.muetze(c, x + 6, y + 4, 200, { rot: -0.42, lit: '#ffd9a0', a: 0.7 });
function beichte(ctx, t, s, { stab = 1 } = {}) {
  ctx.drawImage(beichtstuhl(), -100, -100);
  const [x, y, w, h] = GITTER;
  const live = 1 + osc(t, 0.03, 2);
  form(ctx, poly(x, y, w, h), '#f0b566', orb(x + w, y + h * 0.42, 460, '#fff0c4', 0.95));
  // its light falls through to him, cut into diamonds
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.drawImage(soft('s5 rauten', 900, 1000, (q) => {
    for (let i = 0; i < 6; i += 1) for (let j = 0; j < 9; j += 1) { const [cx, cy] = [880 - i * 150 - (j % 2) * 75, 130 + j * 82 + i * 26]; form(q, [[cx, cy - 44], [cx + 50, cy + 6], [cx, cy + 52], [cx - 50, cy + 2]], rgba('#ffb765', 0.34 * (1 - i / 7))); }
  }, 9), -110, 60, 900, 1000);
  ctx.restore();
  if (stab) for (const line of gitterlinien) gitterstab(ctx, line);
  form(ctx, (q) => { q.rect(x - 26, y - 26, w + 52, h + 52); q.rect(x + w, y, -w, h); }, '#3a2234', sh(x + w + 30, 0, x + 40, 0, '#d9985a', 0.7));
  // the captain, his cap before his chest
  const shame = s2(lin(s.w('ashamed') - 0.4, s.w('ashamed') + 0.5, t));
  form(ctx, (q) => q.ellipse(420, 1010, 260, 20, 0, 0, 7), rgba('#04041a', 0.7));
  personS(ctx, 430, 1010, 830, { ...WHO.captain, t, arms: 'carry', loadH: 70, load: kappeHalt, bow: 0.05 + 0.13 * shame, nod: -0.25 - 0.65 * shame, l: 0.05, r: 1, front: 1 });
  // the other side: an ear made of light, and a pad
  const [ex, ey] = [1590, 420];
  halo(ctx, ex, ey, 520 * live, '#ffcf82', 0.6);
  ohr(ctx, ex, ey, 1);
  const pen = lin(s.a + 0.5, s.b - 0.2, t);
  block(ctx, 1590, 830, pen, t);
}
function ohr(ctx, x, y, k) {
  scaled(ctx, x, y, k, (c) => {
    c.scale(-1, 1); // it listens to the left
    const rim = [[-30, 210], [-84, 150], [-60, 70], [-112, -20], [-128, -120], [-60, -214], [50, -226], [122, -150], [126, -40], [86, 40], [56, 110], [30, 190]];
    form(c, (q) => blob(q, rim), '#ffdf9c', orb(-20, -80, 260, '#fffbe9', 0.95), sh(130, 60, 40, -20, '#f0a652', 0.5));
    form(c, limb([[-54, 60], [-86, -30], [-90, -120], [-34, -176], [44, -178], [84, -120], [80, -40]], [10, 13, 15, 16, 15, 12, 6], 70), '#e08f3c', sh(-100, 0, 60, 0, '#ffc877', 0.5));
    form(c, limb([[-26, 90], [6, 40], [28, -30], [14, -92], [-30, -96], [-44, -48]], [8, 14, 15, 14, 11, 6], 60), '#e08f3c', sh(0, 100, 0, -90, '#ffc877', 0.5));
    form(c, (q) => blob(q, [[-34, 20], [-10, -26], [12, 4], [-4, 52], [-26, 56]]), '#a85a26');
  });
}
function block(ctx, x, y, u, t) {
  scaled(ctx, x, y, 1, (c) => {
    form(c, [[-210, -70], [150, -92], [214, 80], [-176, 108]], rgba('#0a0720', 0.7));
    form(c, [[-222, -88], [138, -110], [202, 62], [-188, 90]], '#efe3c8', sh(0, -120, 60, 80, '#fffaf0', 0.9), sh(210, 90, 60, 40, '#b98a68', 0.5));
    const L = (k, v) => [mix(-190, 134, v) + k * 9, -58 + k * 27 - 21 * v];
    for (let k = 0; k < 4; k += 1) { const v = clamp(u * 4 - k) * (k === 3 ? 0.6 : 1); if (v > 0.02) form(c, limb(Array.from({ length: 13 }, (_, i) => { const [a, b] = L(k, (i / 12) * v); return [a, b + (i % 2 ? -5 : 4)]; }), [2.6, 2.6], 60), '#3a2a4a'); }
    const k = Math.min(3, Math.floor(u * 4));
    const [a, b] = L(k, clamp(u * 4 - k) * (k === 3 ? 0.6 : 1));
    form(c, limb([[a + 2, b], [a + 14, b - 26]], [1.5, 7], 8), '#ead3a8');
    form(c, limb([[a + 14, b - 26], [a + 116, b - 214]], [8, 8], 10), '#c98b2a', sh(a, b - 90, a + 80, b - 90, '#ffe2a0', 0.8));
  }, 0.004 * Math.sin(t));
}
/** The bars of the counter lean over and become the grille */
const gitterWirdGitter = {
  k: 'fn', lead: 0.4, dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const { ox, oy, z } = tor(ctx, u, before, (c) => beichte(c, t, folgt(s, '5.15', '5.16'), { stab: 0 }), LUKE, GITTER, { p: 0, auf: [0.08, 0.7] });
    const e = q4(u);
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.12, u);
    ctx.beginPath();
    const r = [ox + GITTER[0] * z, oy + GITTER[1] * z, GITTER[2] * z, GITTER[3] * z];
    ctx.rect(r[0], r[1], r[2], r[3]);
    ctx.clip();
    gitterlinien.forEach((line, i) => {
      const bx = staebe[i % staebe.length];
      const own = s2(lin(0.1, 0.95, u));
      const from = [[bx, LUKE[1] - 4], [bx, LUKE[1] + LUKE[3]]];
      gitterstab(ctx, line.map(([px, py], k) => [mix(from[k][0], ox + px * z, own), mix(from[k][1], oy + py * z, own)]), mix(6, 8, e));
    });
    ctx.restore();
    return undefined;
  },
};

// ── 5.16 · it rains penalties. Light: what is dry ──
const DACH = { x: 960, y: 146, r: 590 };
const TEXT = [['HONEST', 'MISTAKE'], ['NOTHING', 'CRASHED'], ['TELL ON', 'YOURSELF']];
const nachtregen = () => memo('s5 nachtregen', () => plate(W + 200, H + 200, (x, y) => 0.08 + 0.5 * Math.exp(-((Math.hypot((x - 1060) * 0.7, y - 900) / 520) ** 1.7)), [[0, '#090c2e'], [0.4, '#1a2358'], [0.75, '#4a5796'], [1, '#93a4d6']], { grain: 0.28, seed: 161 }));
const strafe = () => art('s5 strafe', 220, 150, (c) => {
  form(c, poly(10, 10, 200, 124), '#aab0ce', sh(0, 0, 150, 90, '#dfe4f4', 0.8), sh(214, 140, 90, 70, '#4a5088', 0.6));
  type(c, 'PENALTY', 110, 62, { size: 42, align: 'center', color: '#1b1f4a' });
  for (const [y, w] of [[84, 150], [102, 120]]) form(c, poly(36, y, w, 5), rgba('#1b1f4a', 0.5));
}, 1.4);
function strafzettel(ctx, t, s, open, hinten) {
  const random = prng(hinten ? 616 : 617);
  const n = hinten ? 40 : 34;
  for (let i = 0; i < n; i += 1) {
    const [rx, ry, rv, rr, rz] = [random(), random(), random(), random(), random()];
    const z = hinten ? 0.42 + 0.22 * rz : 0.62 + 0.28 * rz;
    const speed = (hinten ? 300 : 470) * (0.85 + 0.3 * rv);
    const round = 1500 / speed;
    const time = t + ry * round;
    const born = Math.floor(time / round);
    const life = time - born * round;
    const x0 = -60 + ((rx + born * 0.37) % 1) * (W + 120);
    let [x, y] = [x0 + 34 * Math.sin(life * 2 + i), -160 + speed * life];
    let rot = 0.7 * Math.sin(life * (1.4 + rr) + i * 2);
    let a = 1;
    if (!hinten) {
      const dx = x0 - DACH.x;
      if (Math.abs(dx) < DACH.r * 1.02) {
        const hit = DACH.y + B.dach(dx, DACH.r) - 34 * z;
        const when = (hit + 160) / speed; // it meets the roof
        const k = dx < -0.37 * DACH.r ? 0 : dx < 0.37 * DACH.r ? 1 : 2;
        const day = t - life + when;
        if (day > open[k] - 0.05) {
          if (life > when) { // slides down the paper and over its edge
            const f = life - when;
            const way = Math.sign(dx || 1);
            const run = Math.abs(dx) + 330 * f + 900 * f * f;
            const over = Math.max(0, run - DACH.r);
            x = DACH.x + way * run;
            y = DACH.y + (run < DACH.r ? B.dach(run, DACH.r) : B.dach(DACH.r, DACH.r) + 1.5 * over) - 34 * z - 70 * Math.sin(Math.PI * clamp(f / 0.7));
            rot = mix(rot, way * Math.min(1.3, 0.2 + 1.1 * (run / DACH.r) ** 2), clamp(f * 5));
          }
        } else if (t > open[k] - 0.1 && y > DACH.y + 100) a = 1 - s2(lin(open[k] - 0.1, open[k] + 0.5, t)) * lin(DACH.r, DACH.r * 0.8, Math.abs(dx));
      }
    }
    if (hinten && y > DACH.y + 120) a = 1 - s2(lin(open[2], open[2] + 0.7, t)) * lin(DACH.r * 1.05, DACH.r * 0.85, Math.abs(x - DACH.x));
    if (y > H + 120 || a <= 0.01) continue;
    ctx.save();
    ctx.globalAlpha *= a * (hinten ? 0.55 : 1);
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(z, z);
    ctx.drawImage(strafe(), -110, -75, 220, 150);
    ctx.restore();
  }
}
const klappt = (s) => [s.w('honest mistake') - 0.05, s.w('nothing crashed') - 0.05, s.w('tell on yourself') - 0.05];
function unterSchirm(ctx, t, s, { gestell = 1 } = {}) {
  const open = klappt(s);
  const auf = open.map((o) => (t <= o ? 0 : Math.min(1.05, spring(t - o, 1.7, 5.2))));
  const dry = s2(lin(open[2], open[2] + 0.9, t));
  ctx.drawImage(nachtregen(), -100, -100);
  strafzettel(ctx, t, s, open, true);
  form(ctx, poly(-60, 930, W + 120, 260), '#0d1238', sh(960, 920, 960, 1010, '#5a6cb0', 0.55));
  halo(ctx, 960, 700, 620, P.amber, 0.2 * open.reduce((v, o) => v + 0.4 * s2(lin(o, o + 0.5, t)), 0.1) + 0.42 * dry);
  form(ctx, (q) => q.ellipse(960, 966, mix(180, 520, dry), mix(14, 42, dry), 0, 0, 7), step16('#0a0e30', '#c98f55', dry), orb(960, 960, 420, '#ffdf9c', 0.7 * dry));
  const { x, y, r } = DACH;
  personF(ctx, 960 - 78, 966, 455, { ...WHO.captain, t, arms: 'hold', raise: 0.3 + 0.1 * dry, l: 0.3 + 0.7 * dry, r: 0.3 + 0.7 * dry, nod: mix(-0.6, 0.15, dry), thing: null });
  if (gestell) B.schirm(ctx, x, y + 7 * ring(t - open[2], 2.2, 5), r, { auf, t, text: TEXT, wann: open.map((o) => s2(lin(o + 0.12, o + 0.4, t))), stock: 0.945, griff: 1 });
  strafzettel(ctx, t, s, open, false);
}
/** The bars of the grille bend and are the ribs of an umbrella */
const gitterWirdGestell = {
  k: 'fn', lead: 0.4, dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = folgt(s, '5.16', '5.17');
    const full = [DACH.x - DACH.r, DACH.y, 2 * DACH.r, DACH.r * 0.56];
    tor(ctx, u, (c) => beichte(c, t, s, { stab: 0 }), (c) => unterSchirm(c, t, next, { gestell: 0 }), GITTER, full, { p: 0.5, auf: [0.1, 0.75] });
    const e = s2(lin(0.05, 0.9, u));
    const { x, y, r } = DACH;
    const rib = (f, q) => [x + f * r * Math.sin((q * Math.PI) / 2), y + 0.56 * r * (1 - Math.cos((q * Math.PI) / 2))];
    const four = [-1, -0.37, 0.37, 1];
    gitterlinien.forEach(([p, q], i) => {
      const f = four[(q[0] > p[0] ? 2 : 0) + (i % 2)]; // whatever leans to the right goes to the right
      const up = [p, q];
      const line = Array.from({ length: 9 }, (_, k) => { const v = k / 8; const [a, b] = rib(f, v); return [mix(mix(up[0][0], up[1][0], v), a, e), mix(mix(up[0][1], up[1][1], v), b, e)]; });
      form(ctx, limb(line, [mix(8, r * 0.008, e), mix(8, r * 0.006, e)], 24), step16('#4a2c30', '#4a4f7c', e), sh(0, 0, 0, 500, step16('#e0a45e', '#dfe6ff', e), 0.5));
    });
    ctx.save();
    const grow = s2(lin(0.35, 1, u));
    ctx.beginPath(); ctx.rect(0, 0, W, DACH.y - 80 + 900 * grow); ctx.clip();
    if (grow > 0.02) B.schirm(ctx, x, y, r, { auf: [0, 0, 0], stock: 0.945, griff: 1 });
    ctx.restore();
    return undefined;
  },
};

// ── 5.17 · WOW: the reports. Light: the sun comes up behind them ──
const morgenhimmel = () => memo('s5 morgenhimmel', () => plate(W + 200, 800, (x, y) => 0.1 + 0.95 * Math.exp(-((Math.hypot((x - 700) * 0.5, y - 640) / 440) ** 1.5)), [[0, '#2a3a86'], [0.3, '#6a6aa8'], [0.55, '#d99a8a'], [0.78, '#ffcb85'], [1, '#fff3cf']], { grain: 0.28, seed: 171 }));
function papiergebirge(ctx, t, s, { linie = 1 } = {}) {
  const cam = { s: 1 + 0.05 * s2(lin(s.a, s.b + 0.6, t)) };
  scaled(ctx, -960 * (cam.s - 1), -300 * (cam.s - 1), cam.s, (c) => {
    c.drawImage(morgenhimmel(), -100, -120, W + 200, 860);
    for (const [i, x, y, k] of [[1, 1240, 150, 0.7], [2, 20, 60, 0.62], [3, 620, 210, 0.42]]) c.drawImage(wolke(i, 1), x - 8 * (t - s.a), y, 900 * k, 260 * k);
    form(c, poly(-60, 540, W + 120, 700), '#8a6a86', sh(0, 530, 0, 700, '#ffd9a0', 0.7), sh(0, H + 60, 0, 760, '#2a2560', 0.85));
    if (linie) B.fluglinie(c, flug('hoch'), lin(s.a - 0.1, s.b + 0.5, t), { wide: 7 });
    for (let j = 0; j < B.STAPEL.rows; j += 1) {
      const { foot, picture } = B.stapelreihe(j);
      const u = spring(t - (s.a - 0.35 + j * 0.035), 0.9, 5.5);
      if (u <= 0.003) continue;
      c.save();
      c.beginPath();
      c.rect(-100, -100, W + 200, foot + 104);
      c.clip();
      c.drawImage(picture, -100, foot * (1 - u));
      c.restore();
    }
    form(c, poly(-60, 560, W + 120, 316), null, sh(0, 880, 0, 600, '#3a2a62', 0.7));
    // the number stands in front of it
    const big = s.w('two million') - 0.1;
    const u = at(t, big, 0.5, xo);
    if (u > 0) {
      c.save();
      c.beginPath(); c.rect(0, 580, W, 300); c.clip();
      const y = 836 + 300 * (1 - u);
      type(c, '2,000,000+', 966, y + 6, { size: 250, align: 'center', color: '#3a2a5c' });
      type(c, '2,000,000+', 960, y, { size: 250, align: 'center', color: '#fff6de' });
      c.restore();
      form(c, (q) => q.ellipse(960, 872, 640 * u, 8, 0, 0, 7), rgba('#2a2050', 0.55));
    }
  });
}
/** The paper of the umbrella becomes the ridge */
const schirmWirdBerg = {
  k: 'fn', lead: 0.5, dur: 1.1,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const { x, y, r } = DACH;
    const roof = [];
    for (let i = 0; i <= 60; i += 1) { const dx = mix(-r, r, i / 60); roof.push([x + dx, y + B.dach(dx, r)]); }
    const ridge = Array.from({ length: 61 }, (_, i) => { const px = mix(-60, W + 60, i / 60); return [px, B.kammY(px)]; });
    const e = q4(lin(0, 0.8, u));
    const line = roof.map(([a, b], i) => [mix(a, ridge[i][0], e), mix(b, ridge[i][1], e)]);
    const under = roof.map(([a], i) => [mix(a, ridge[i][0], e), mix(y + 0.56 * r - 34 * Math.abs(Math.sin((i / 60) * Math.PI * 3)), H + 80, e)]).reverse();
    before(ctx);
    ctx.save();
    ctx.beginPath(); ctx.rect(-60, -60, W + 120, H + 120); ctx.clip();
    const sky = s2(lin(0.15, 0.7, u));
    if (sky > 0) { ctx.save(); ctx.beginPath(); ctx.moveTo(-60, mix(-60, H + 60, sky)); ctx.lineTo(W + 60, mix(-60, H + 60, sky)); ctx.lineTo(W + 60, -60); ctx.lineTo(-60, -60); ctx.clip(); papiergebirge(ctx, t, folgt(s, '5.17', '5.18')); ctx.restore(); }
    ctx.globalAlpha *= lin(0, 0.3, u) * (1 - s2(lin(0.4, 0.86, u)));
    form(ctx, [...line, ...under], '#ece2cb', sh(100, 0, 900, 300, '#fffaf0', 0.8), sh(1800, 700, 900, 400, '#a08d92', 0.6));
    ctx.restore();
    return undefined;
  },
};

// ── 5.18, 5.19 · a thousand quiet lights. Light: they ──
const HERZ = [760, 80]; // the restless one, x and z in the hall
const GANG = { trunk: [[-1700, 372], [-620, 372], [-620, 132], [120, 132]], wrong: [[120, 132], [660, 132]], right: [[120, 132], [120, -108], [860, -108], [860, -348], [1700, -348]] };
const wegPunkte = (list, n) => { // evenly along the aisles, corners a little rounded
  const out = [];
  for (let i = 1; i < list.length; i += 1) { const long = Math.hypot(list[i][0] - list[i - 1][0], list[i][1] - list[i - 1][1]); const k = Math.max(1, Math.round(long / n)); for (let j = 0; j < k; j += 1) out.push([mix(list[i - 1][0], list[i][0], j / k), mix(list[i - 1][1], list[i][1], j / k)]); }
  out.push(list.at(-1));
  for (let g = 0; g < 3; g += 1) for (let i = 1; i < out.length - 1; i += 1) out[i] = [(out[i - 1][0] + 2 * out[i][0] + out[i + 1][0]) / 4, (out[i - 1][1] + 2 * out[i][1] + out[i + 1][1]) / 4];
  return out.map(([x, z]) => B.saal(x, z, 0));
};
const WEG = memo('s5 weg', () => { const trunk = wegPunkte(GANG.trunk, 16); return { falsch: [...trunk, ...wegPunkte(GANG.wrong, 16)], richtig: [...trunk, ...wegPunkte(GANG.right, 16)], n: trunk.length }; });
function rechenzentrum(ctx, t, s, { racks = 1 } = {}) {
  const still = s.w('still');
  const take = s.w('take their');
  const back = s.we('mistakes back');
  const { falsch, richtig, n } = WEG;
  const part = (list, k) => k / (list.length - 1);
  const wrong = kf(t, [[s.a - 0.2, 0], [still - 0.55, part(falsch, n), (v) => v], [still - 0.1, 1, xo], [take - 0.1, 1], [back - 0.35, part(falsch, n - 1)]]);
  const right = lin(back - 0.4, s.r('5.20') + 0.5, t);
  const heart = 1 - s2(lin(back - 0.4, back + 0.1, t));
  const beat = (t * 1.9) % 1;
  const pulse = Math.max(Math.exp(-((beat - 0.12) ** 2) / 0.0035), 0.75 * Math.exp(-((beat - 0.36) ** 2) / 0.005));
  const k = 1.05 + 0.05 * lin(s.a, s.b, t);
  form(ctx, ALL, '#070a26');
  scaled(ctx, 960 - 1010 * k, 540 - 560 * k, k, (c) => {
    form(c, poly(-100, -100, W + 200, H + 200), '#0c1138', sh(960, H + 60, 960, 200, '#26357a', 0.55), sh(0, -100, 0, 260, '#05061c', 0.85));
    c.save(); // the floor in tiles
    c.strokeStyle = rgba('#4a5fb0', 0.14); c.lineWidth = 2; c.beginPath();
    for (let x = -1700; x <= 1800; x += 95) { c.moveTo(...B.saal(x, -700)); c.lineTo(...B.saal(x, 800)); }
    for (let z = -700; z <= 800; z += 95) { c.moveTo(...B.saal(-1800, z)); c.lineTo(...B.saal(1800, z)); }
    c.stroke(); c.restore();
    const drawWay = () => {
      if (wrong > part(falsch, n) || right <= 0) B.fluglinie(c, falsch, wrong, { colour: P.c2, core: '#eaffff', wide: 8, head: 1, hof: P.c1 });
      else B.fluglinie(c, richtig, mix(part(richtig, n), 1, s2(right)), { colour: P.c2, core: '#eaffff', wide: 8, head: 1, hof: P.c1 });
    };
    if (racks) for (let j = 0; j < B.REIHE.z.length; j += 1) {
      c.drawImage(B.rackreihe(j), -100, -100, W + 200, 1300);
      if (B.REIHE.z[j] === HERZ[1]) {
        const [hx, hy] = B.saal(HERZ[0] - 90, HERZ[1], 48);
        const live = mix(0.75, 0.25 + 0.9 * pulse, heart);
        halo(c, hx, hy, 190, step16('#ffd58a', '#8fe6ff', heart), 0.75 * live);
        form(c, poly(hx - 25, hy - 34, 50, 68), step16('#ffdf98', step16('#3f74b4', '#d8fbff', clamp(live)), heart));
      }
      if (j === 4) drawWay();
    }
  });
}
/** The golden line turns cyan and draws the night in behind it */
const goldWirdCyan = {
  k: 'fn', lead: 0.45, dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    papiergebirge(ctx, t, s, { linie: 0 });
    const e = q4(u);
    const high = flug('hoch').map(([x, y]) => [x, y]);
    const way = (y) => high.map(([x, v], i) => [x, mix(v, y + 90 * Math.sin((i / 200) * Math.PI) , e)]);
    const line = way(H + 160); // sinks through the whole picture, above it is night
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-80, -80); ctx.lineTo(W + 100, -80);
    [...line].reverse().forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.closePath();
    ctx.clip();
    ctx.globalAlpha *= lin(0, 0.08, u);
    after(ctx);
    ctx.restore();
    B.fluglinie(ctx, line, mix(lin(s.a - 0.1, s.b + 0.5, t), 1, s2(lin(0, 0.3, u))), { wide: 8, colour: step16(P.g2, P.c2, s2(lin(0, 0.45, u))), core: step16(P.g0, '#eaffff', s2(lin(0, 0.45, u))), head: 1 - u, glow: 1 });
    return undefined;
  },
};


// ── 5.20, 5.21 · a week made of houses, in the rain. Light: Thursday ──
const TAGE = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const HOCH = [470, 560, 430, 610, 500, 390, 450];
const BODEN = 830;
const THU = { x: 838, w: 236, win: [932, 398, 38, 52], door: [852, 676, 164, 154] };
const woche = () => art('s5 woche', W + 1000, 1300, (c) => {
  c.translate(500, 100);
  c.drawImage(plate(W + 1000, 1000, (x, y) => 0.08 + 0.36 * Math.exp(-((Math.hypot((x - 1456) * 0.6, y - 900) / 520) ** 1.7)), [[0, '#080b2a'], [0.5, '#1b255e'], [1, '#4c5f9f']], { grain: 0.28, seed: 201 }), -500, -100);
  const random = prng(207);
  for (let i = -2; i < 9; i += 1) {
    const x = 40 + i * 266;
    const day = TAGE[i];
    const h = HOCH[i] ?? 420;
    const y = BODEN - h;
    const thu = i === 3;
    form(c, poly(x, y, 236, h), thu ? '#2c3a78' : '#18205250'.slice(0, 7), sh(x + 246, 0, x + 80, 0, i < 3 ? '#3d4f94' : '#0a0e34', 0.7), sh(x - 10, 0, x + 120, 0, i > 3 ? '#3d4f94' : '#0a0e34', 0.6));
    form(c, poly(x - 8, y - 12, 252, 16), thu ? '#4a5aa0' : '#232d68');
    if (i % 3 === 1) form(c, poly(x + 150, y - 70, 40, 60), '#151c4a');
    if (i % 3 === 2) { form(c, limb([[x + 60, y - 10], [x + 60, y - 96]], [3, 2], 6), '#232d68'); }
    for (let row = 0; row < Math.floor((h - 280) / 74); row += 1) for (let k = 0; k < 4; k += 1) {
      const [wx, wy] = [x + 22 + k * 52, y + 128 + row * 74];
      form(c, poly(wx, wy, 38, 52), '#0b1036', sh(wx, wy + 60, wx + 30, wy, '#3a4a90', 0.35 + 0.3 * random()));
    }
    if (day) type(c, day, x + 118, y + 88, { size: 80, align: 'center', color: thu ? '#ffe2a0' : '#6f82c4' });
    if (!thu) { form(c, poly(x + 80, BODEN - 118, 76, 118), '#0a0e32'); form(c, poly(x + 68, BODEN - 130, 100, 12), '#232d68'); }
  }
  form(c, poly(-500, BODEN, W + 1000, 500), '#0e1440', sh(960, BODEN - 10, 960, BODEN + 190, '#4c5f9f', 0.4));
}, 1.35);
const eingang = (c, t) => { // the one entrance with light in it
  const [x, y, w, h] = THU.door;
  form(c, poly(x - 8, y - 12, w + 16, h + 12), '#141a48', sh(x + w + 10, 0, x + w - 6, 0, '#ffcf86', 0.4));
  form(c, poly(x, y, w, h), '#e2a45e', orb(x + 60, y + 24, 150, '#fff0c4', 0.95), sh(0, y + h, 0, y + h * 0.55, '#6b3a34', 0.7));
  form(c, poly(x, BODEN - 22, w, 22), '#8a5236', sh(0, BODEN - 24, 0, BODEN, '#ffd694', 0.6));
  form(c, poly(x + 92, y + 8, 60, h - 30), '#c98a50', sh(x + 92, 0, x + 130, 0, '#8a4f3c', 0.6)); // the way on to the labs
  form(c, poly(x + 52, y - 3, 34, 4), '#fff6da');
  B.staender(c, 868, BODEN, 34, { schirm: 1, l: 0.3, r: 0.9 });
};
const RENNT = (t, s) => { const [on, at0, end] = [s.r('5.21') - 0.25, s.w('umbrella') - 0.45, s.b + 0.1]; return kf(t, [[on, 1500], [at0, 962, (v) => v], [end, 930.5, (v) => 1 - (1 - v) ** 2]]); };
const strassenkamera = (t, s) => {
  const e = s2(lin(s.r('5.21') - 0.15, s.w('umbrella') + 0.05, t));
  const k = Math.exp(mix(0, Math.log(4), e));
  const g = (k - 1) / 3;
  return { s: k, x: mix(0, 230 - 868 * 4, g), y: mix(0, 900 - BODEN * 4, g) };
};
const renner = (c, t, s, x) => {
  const slow = s2(lin(s.w('umbrella') - 0.5, s.b - 0.1, t));
  const reach = s2(lin(s.w('for his') - 0.35, s.w('umbrella') + 0.1, t));
  form(c, (q) => q.ellipse(x + 8, BODEN + 2, 36, 3, 0, 0, 7), rgba('#04061c', 0.6));
  personS(c, x, BODEN, 130, { ...WHO.engineer, t, flip: true, ph: (1500 - x) / (STRIDE * 130), amp: 1 - 0.85 * slow, bow: 0.16 * (1 - slow) + 0.06, arms: 'carry', hold: reach, wind: 0.7 * (1 - slow), l: 0.7, r: 0.1 });
};
function strasse2(ctx, t, s, { mann = 1 } = {}) {
  const cam = strassenkamera(t, s);
  scaled(ctx, cam.x, cam.y, cam.s, (c) => {
    c.drawImage(woche(), -500, -100, W + 1000, 1300);
    const live = 1 + osc(t, 0.03, 4);
    const [wx, wy, ww, wh] = THU.win;
    halo(c, wx + ww / 2, wy + wh / 2, 210, P.amber, 0.75 * live);
    form(c, poly(wx, wy, ww, wh), '#ffdf98', orb(wx + 18, wy + 18, 40, '#fffbe6', 0.8));
    halo(c, 934, 760, 330, P.amber, 0.5 * live);
    eingang(c, t);
    form(c, [[852, BODEN], [1016, BODEN], [1130, 1100], [700, 1100]], rgba('#f0b566', 0.24), sh(934, BODEN, 934, 1010, '#ffd694', 0.5)); // on the wet pavement
    form(c, poly(wx + 2, BODEN + 12, ww, 150), rgba('#ffd694', 0.16));
    ringe(c, t, { n: 40, area: [0, BODEN + 10, W, 230], r: 26 });
    const x = RENNT(t, s);
    if (mann && x < 1490) {
      renner(c, t, s, x);
    }
  });
  regen(ctx, t, { n: 70, long: 60, slant: 0.13, speed: 1300, a: 0.3, seed: 31 });
  regen(ctx, t, { n: 26, long: 170, slant: 0.13, speed: 2300, a: 0.22, thick: 4, seed: 32 });
}
/** The frightened light is a window: the only one that is lit in a week */
const lichtWirdFenster = {
  k: 'fn', lead: 0.35, dur: 1.05,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [hx, hy] = B.saal(HERZ[0] - 90, HERZ[1], 48);
    const k = 1.05 + 0.05 * lin(s.a, s.b, t);
    const [x, y] = [960 - 1010 * k + hx * k, 540 - 560 * k + hy * k];
    return tor(ctx, u, before, after, [x - 25 * k, y - 34 * k, 50 * k, 68 * k], THU.win, { p: 0.9, auf: [0.05, 0.7] });
  },
};

// ── 5.22 to 5.24 · a hatch that is on no plan. Light: the machine ──
const MANN = { x: 480, h: 520 };
const SCHIRMPLATZ = [230, 900, 136];
const spur = [520, 590, 660, 730, 800, 870];
/** An arm of a figure seen from the side (drawn with arms 'none') whose hand gets where it should: ziel = [x, y, rotation] in the picture, g 0 … 1 = on its way there from hanging */
function langArm(ctx, { x, y, h, bow, amp, ph, dip }, [zx, zy, turn], g, look, { far = false, l = 0.3, r = 0.5 } = {}) {
  const [k, hip, cycle] = [h / 1000, -474, 2 * Math.PI * ph];
  const bob = amp * (6 - 13 * Math.abs(Math.sin(cycle))) + dip;
  const swing = (far ? 0.46 : -0.46) * amp * Math.cos(cycle - 0.3);
  scaled(ctx, x, y, k, (c) => {
    c.translate(0, bob + hip);
    c.rotate(bow);
    c.translate(0, -hip);
    const shoulder = far ? [14 * g, -764] : [-10, -762];
    const [dx, dy] = [(zx - x) / k, (zy - y) / k - bob - hip];
    const goal = [dx * Math.cos(bow) + dy * Math.sin(bow), dy * Math.cos(bow) - dx * Math.sin(bow) + hip];
    const short = Math.min(1, 304 / Math.hypot(goal[0] - shoulder[0], goal[1] - shoulder[1]));
    const rest = hanging(shoulder, swing).palm;
    const palm = [0, 1].map((i) => mix(rest[i], mix(shoulder[i], goal[i], short), g));
    const elbow = joint(shoulder, palm, 150, 157.8, -1);
    const wrist = [mix(elbow[0], palm[0], 0.846), mix(elbow[1], palm[1], 0.846)];
    const [coat, coatLit, coatDark] = look.coat;
    const [skin, , skinDark] = look.skin;
    const pose = [...palm, mix(rest[2], turn - bow, g)];
    if (far) {
      handShape(c, { ...look, skin: [mixHex(skin, skinDark, 0.55), skin, skinDark] }, ...pose, 1);
      form(c, limb([shoulder, elbow, wrist], [42, 38, 27]), coatDark, ...shading(look, sh(wrist[0] + 30, wrist[1] + 30, elbow[0], elbow[1] - 10, coat, 0.7 * r * g)));
      return;
    }
    const outline = limb([shoulder, elbow, wrist], [50, 46, 31]);
    const left = Math.min(...outline.map(([px]) => px));
    form(c, outline, coat, ...shading(look,
      sh(left + 150, elbow[1], left + 40, elbow[1] - 20, coatDark, 0.09),
      sh(left - 10, elbow[1] - 60, left + 70, elbow[1], coatDark, 0.4),
      sh(left - 4, 0, left + 34, 0, coatLit, l),
      sh(wrist[0] + 20, wrist[1] + 44, wrist[0] - 30, wrist[1] - 40, coatLit, 0.8 * r * g)));
    handShape(c, look, ...pose, 1);
  });
}
/** The hatch of the lab: how far it is closed, and the place on its upper side, rho from the hinge. Its light goes when it hits */
const ZU = (shut, t) => lin(shut - 0.12, shut + 0.15, t) ** 1.8;
function aufKlappe(zu, rho, off = 17) {
  const angle = mix(Math.PI * 1.03, Math.PI / 2, zu);
  return [1175 + rho * Math.cos(angle) - off * Math.sin(angle) * (angle > Math.PI ? -1 : 1), 650 + rho * Math.sin(angle) + off * Math.cos(angle), angle - Math.PI];
}
function labor22(ctx, t, s, { figur = 1, ort = 1 } = {}) {
  const shut = s.w('shuts');
  const half = s.w('halfway out');
  const go = s.we('nobody knew was there') - 0.25;
  const zu = ZU(shut, t);
  const cut = shut + 0.15;
  const aussen = t > cut ? 0 : kf(t, [[s.a - 0.4, 0.1], [half + 0.3, 0.55, s2], [s.w('door'), 0.68, (v) => v], [cut, 1, (v) => v]]);
  const innen = t > cut ? 1 - s2(lin(cut, cut + 1.1, t)) : 1;
  const x = kf(t, [[go, MANN.x], [shut - 0.14, 884, s2], [shut - 0.06, 888, (v) => v], [shut + 0.16, 966, s2]]);
  const push = s2(lin(s.a + 0.6, shut - 0.2, t)) * (1 - s2(lin(shut + 0.5, shut + 2, t)));
  const knock = 9 * ring(t - cut, 5, 7);
  const k = 1 + 0.09 * push;
  scaled(ctx, -1190 * (k - 1), -760 * (k - 1) + knock, k, (c) => {
    let davor = null; // his near arm lies over the hatch
    B.laborSchnitt(c, t, { innen, aussen, klappe: 1 - zu, dampf: t > cut ? t - cut : -1, ganz: (q) => {
      const dryAt = (i) => s2(lin(shut + 1.5 + i * 0.16, shut + 2.5 + i * 0.22, t)) * (i === 3 ? 0.35 : 1);
      B.nasseSpur(q, t, spur.filter((v) => v < x + 20), (i) => dryAt(i));
      if (ort) { halo(q, 190, 640, 420, P.amber, 0.34); B.staender(q, ...SCHIRMPLATZ, { l: 0.9, r: 0.9 * innen }); }
      if (!figur) return;
      // he has only just let go of the umbrella. Then he turns round, on the spot
      const [free, half1, there] = [s.a + 1, s.a + 1.42, s.a + 1.84];
      const hand0 = 1 - s2(lin(s.a + 0.4, free, t));
      const cyan = s2(lin(free, there, t)) * s2(lin(0.15, 0.6, innen));
      const plain = WHO.engineer.look;
      const look = { ...plain, coat: [plain.coat[0], B.step(plain.coat[1], B.CYANLICHT.coat[1], cyan), plain.coat[2]] };
      form(q, (z) => z.ellipse(x, 906, 130, 9, 0, 0, 7), rgba('#04061c', 0.65));
      const he = { ...WHO.engineer, look, t };
      const [back, front] = [mix(0.7, 0.4, lin(free, half1, t)), mix(0.1, 0.5, lin(free, half1, t))];
      const [back2, front2] = [mix(0.5, 0.12, lin(half1, there, t)), mix(0.4, 0.95, lin(half1, there, t)) * mix(0.35, 1, innen)];
      const before = (z) => personS(z, x, 900, MANN.h, { ...he, flip: true, ph: (1500 - 930.5) / (STRIDE * 130), amp: 0.15 * hand0, bow: 0.002 + 0.058 * hand0, arms: 'carry', hold: hand0, l: 0.7, r: 0.1 });
      const turned = (z) => personT(z, x, 900, MANN.h, { ...he, side: 1, u: 1 - lin(half1, there, t), l: back2, r: front2 });
      // now he sees it: hands up. He bends down to the hole, looks for it on the plan, it is not there. Then he runs and throws himself on the hatch
      const [oh, look1, plan] = [[there, there + 0.26, there + 0.8, there + 1.2], [s.w('network') + 0.2, s.w('network') + 0.6, s.w('door') - 0.05, s.w('door') + 0.25], [s.w('door'), s.w('door') + 0.34, s.w('knew') - 0.1, s.w('knew') + 0.25]].map(([p0, p1, p2, p3]) => s2(lin(p0, p1, t)) * (1 - s2(lin(p2, p3, t))));
      const wirft = s2(lin(shut - 0.2, shut + 0.06, t)) * (1 - s2(lin(shut + 0.85, shut + 1.6, t)));
      const man = { x, y: 900, h: MANN.h, ph: (x - MANN.x) / (STRIDE * MANN.h), amp: kf(t, [[go, 0], [go + 0.25, 0.85, s2], [shut - 0.16, 0.85], [shut + 0.1, 0.5, s2], [shut + 0.85, 0.5], [shut + 1.5, 0, s2]]), bow: 0.002 + 0.05 * s2(lin(there, there + 0.6, t)) * (1 - wirft) + 0.15 * look1 - 0.05 * plan + 0.98 * wirft, dip: 44 * wirft };
      const g = s2(lin(shut - 0.36, shut - 0.13, t)) * (1 - s2(lin(shut + 0.85, shut + 1.45, t)));
      const am = Math.min(zu, 0.6); // from here on it falls by itself, and he leans against it
      const follow = s2(lin(shut + 0.09, shut + 0.34, t));
      const griff = [aufKlappe(am, mix(188, 112, am / 0.6)), aufKlappe(am, mix(160, 88, am / 0.6))].map((p0, i) => p0.map((v, j) => mix(v, [[1160, 716, -1.2], [1162, 684, -1.2]][i][j], follow)));
      const hoch = [[x + 92, 566 + 3 * Math.sin(t * 9), -1.15], [x + 108, 548 + 3 * Math.sin(t * 9 + 1), -1.15]];
      const arm = (z, i) => langArm(z, man, g > 0 ? griff[i] : hoch[i], g > 0 ? g : oh, look, { far: i === 1, l: back2, r: front2 });
      const after = (z) => {
        arm(z, 1);
        personS(z, x, 900, MANN.h, { ...he, ...man, lean: 0.5 * oh, arms: 'none', nod: -0.1 * s2(lin(there + 0.2, there + 0.6, t)) * (1 - plan) - 0.14 * look1 + 0.42 * plan - 0.2 * wirft, turn: 1 - 0.3 * plan, l: back2, r: front2, front: s2(lin(there, there + 0.5, t)) });
        if (g > 0) davor = () => arm(z, 0); else arm(z, 0);
      };
      const fade = (old, a) => { if (a <= 0) return; const [page, z] = canvas(W, H); z.setTransform(q.getTransform()); old(z); q.save(); q.resetTransform(); q.globalAlpha *= a; q.drawImage(page, 0, 0); q.restore(); }; // same figure, only the legs stand a little differently
      if (t < free) before(q);
      else if (t < half1) { personT(q, x, 900, MANN.h, { ...he, side: -1, u: lin(free + 0.06, half1, t), l: front, r: back }); fade(before, 1 - lin(free, free + 0.16, t)); }
      else if (t < there) turned(q);
      else { after(q); fade(turned, 1 - lin(there, there + 0.3, t)); }
      return undefined;
    } });
    davor?.();
  });
}
/** Stand and man stay where they are. Around them the street becomes the lab */
const hausWirdLabor = {
  k: 'fn', lead: 0.35, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    strasse2(ctx, t, s, { mann: 0 });
    const x = mix(-80, W + 460, q4(u)); // a wall moves through the picture and leaves the lab behind it
    ctx.save();
    ctx.beginPath();
    ctx.rect(-60, -60, x + 60, H + 120);
    ctx.clip();
    labor22(ctx, t, folgt(s, '5.22', '5.25'), { figur: 0 });
    ctx.restore();
    form(ctx, poly(x, -60, 420, H + 120), '#2a2448', sh(x + 430, 0, x + 60, 0, '#0a0c2c', 0.8), sh(x - 6, 0, x + 60, 0, '#8b93bd', 0.6));
    if (x < 470) B.staender(ctx, ...SCHIRMPLATZ, { l: 0.9, r: 0.9 });
    const m = RENNT(t, s);
    const cam = strassenkamera(t, s);
    scaled(ctx, cam.x, cam.y, cam.s, (c) => renner(c, t, s, m));
    return undefined;
  },
};


// ── 5.25 · the drive. Light: his headlights, then only the dashboard ──
const AUTO = { x: 800, y: 936, w: 1010 };
const BAD = [1500, 150, 104, 138];
const hausfront = () => art('s5 hausfront', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, 900, (x, y) => 0.1 + 0.3 * Math.exp(-(((y - 760) / 420) ** 2)), [[0, '#070a28'], [0.5, '#141d52'], [1, '#33447f']], { grain: 0.26, seed: 251 }), -100, -100);
  form(c, [[1180, 70], [1560, -90], [1960, -90], [1960, 90], [1200, 96]], '#0c1238', sh(1180, 90, 1500, -40, '#3f529a', 0.5));
  form(c, poly(1230, 92, 740, 720), '#1b265c', sh(1220, 0, 1420, 0, '#41549c', 0.5), sh(0, 830, 0, 560, '#0a0e30', 0.7));
  form(c, poly(1212, 84, 760, 16), '#2c3a78');
  form(c, poly(1680, 480, 170, 320), '#0c1136', sh(1676, 0, 1720, 0, '#3f529a', 0.4)); // the front door, dark
  form(c, poly(1656, 456, 218, 24), '#2c3a78');
  form(c, poly(1330, 520, 210, 150), '#0a0f34', sh(1330, 670, 1440, 540, '#33447f', 0.4));
  for (const [x, y, s] of [[90, 800, 1.2], [330, 806, 0.9], [1160, 806, 0.7]]) form(c, (q) => blob(q, [[x - 150 * s, y], [x - 130 * s, y - 130 * s], [x - 20 * s, y - 190 * s], [x + 110 * s, y - 140 * s], [x + 150 * s, y]]), '#0a1036', sh(x - 100, y - 200 * s, x, y - 90 * s, '#33478a', 0.55));
  form(c, poly(-100, 800, W + 200, 400), '#0f1540', sh(960, 790, 960, 960, '#3a4c8c', 0.5), sh(0, 1180, 0, 960, '#060922', 0.8));
});
function einfahrt(ctx, t, s, { auto = 1 } = {}) {
  const off = s.w('engine') + 0.02;
  const arrive = 1 - xo(lin(s.a - 0.3, s.w('turns off') - 0.1, t));
  const an = 1 - s2(lin(off, off + 0.45, t));
  const push = s2(lin(off + 0.2, s.b + 0.6, t));
  const k = 1 + 0.07 * push;
  scaled(ctx, -800 * (k - 1), -600 * (k - 1), k, (c) => {
    c.drawImage(hausfront(), -100, -100);
    const [bx, by, bw, bh] = BAD;
    halo(c, bx + bw / 2, by + bh / 2, 330, P.amber, 0.7);
    form(c, poly(bx - 10, by - 10, bw + 20, bh + 20), '#2c3a78');
    form(c, poly(bx, by, bw, bh), '#ffdb8e', orb(bx + 40, by + 40, 90, '#fff6d6', 0.9));
    form(c, poly(bx + bw / 2 - 3, by, 6, bh), '#8a5a3c');
    halo(c, bx + bw / 2, 900, 260, '#ffcf86', 0.4, { flat: 0.22 });
    regen(c, t, { n: 90, long: 60, slant: 0.1, speed: 1200, a: 0.26, seed: 41 });
    const { x, y, w } = AUTO;
    const [cx, cy, cw] = [x - 60 * arrive, y - 44 * arrive, w * (1 - 0.16 * arrive)];
    if (auto) {
      if (an > 0.01) for (const side of [-1, 1]) form(c, [[cx + side * 290, cy - 8], [cx + side * 420, cy - 8], [cx + side * 760, H + 80], [cx + side * 60, H + 80]], rgba('#ffdf9c', 0.12 * an), sh(0, cy - 20, 0, H + 40, '#fff3cf', 0.6 * an));
      B.autoVorn(c, cx, cy, cw, { an, innen: 0.35 + 0.5 * (1 - an), spiegel: s2(lin(off + 0.05, off + 0.8, t)), t });
    }
    ringe(c, t, { n: 60, area: [0, 850, W, 240], r: 40, a: 0.5 });
    if (an > 0.01) regen(c, t, { n: 70, long: 90, slant: 0.1, speed: 1500, a: 0.5 * an, colour: '#ffe9b8', seed: 42, box: [cx - 640, 420, 1280, 660] });
  });
  regen(ctx, t, { n: 22, long: 190, slant: 0.1, speed: 2300, a: 0.2, thick: 4, seed: 43 });
}
/** The last wet print grows and is the wet drive */
const fleckWirdEinfahrt = {
  k: 'fn', lead: 0.4, dur: 1.2,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    before(ctx);
    const e = q4(u);
    const [x0, y0] = [spur[3], 930];
    const from = circlePts(x0, y0, 25, 80).map(([x, y]) => [x, y0 + (y - y0) * 0.24]);
    const wide = even([[-1500, 500], [-700, -500], [960, -900], [2600, -500], [3400, 500], [2700, 1700], [960, 2100], [-800, 1700]], 80);
    const mid = circlePts(900, 930, 1200, 80).map(([x, y]) => [x, 930 + (y - 930) * 0.3]);
    const pts = e < 0.5 ? morph(from, mid, e * 2) : morph(mid, wide, e * 2 - 1);
    ctx.save();
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.clip();
    ctx.globalAlpha *= lin(0, 0.12, u);
    after(ctx);
    ctx.restore();
    const rim = Math.sin(Math.PI * lin(0, 0.95, u));
    ctx.save(); ctx.globalAlpha *= 0.5 * rim; ctx.strokeStyle = '#a9bdf0'; ctx.lineWidth = 5; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.stroke(); ctx.restore();
    return undefined;
  },
};

// ── 5.26 · from the car, through the wet glass. Light: a bathroom ──
const GLAS = [730, 130, 460, 590];
const bad = () => art('s5 bad', GLAS[2], GLAS[3], (c) => {
  const [, , w, h] = GLAS;
  form(c, poly(0, 0, w, h), '#f3b866', orb(w * 0.62, 90, 430, '#fff3c8', 0.95), sh(0, h + 20, 0, h * 0.5, '#c97f45', 0.6));
  c.strokeStyle = rgba('#c98a4c', 0.35); c.lineWidth = 3; c.beginPath();
  for (let x = 38; x < w; x += 76) { c.moveTo(x, 0); c.lineTo(x, h); }
  for (let y = 40; y < h; y += 76) { c.moveTo(0, y); c.lineTo(w, y); }
  c.stroke();
  form(c, poly(338, 210, 86, 210), '#8d78b8', sh(330, 0, 400, 0, '#f0ddff', 0.6)); // a towel
  form(c, poly(326, 200, 110, 9), '#a8632a');
  form(c, poly(283, 0, 4, 40), '#a8632a');
  form(c, rrPts(250, 38, 70, 44, 20, 40), '#fffbe6');
});
const TROPFEN = memo('s5 tropfen', () => { const q = prng(262); return Array.from({ length: 150 }, () => [q() * W, q() * 960, 3 + 11 * q() ** 3, q(), q()]); });
function nasseScheibe(ctx, t) {
  const warm = (x, y) => clamp(1 - Math.hypot((x - 960) / 520, (y - 420) / 460));
  for (const [x, y0, r, v, q] of TROPFEN) {
    const running = r > 9;
    const y = running ? (y0 + t * (14 + 50 * v)) % 1000 : y0;
    const w = Math.round(warm(x, y) * 8) / 8;
    if (running) form(ctx, limb([[x + 5 * Math.sin(y / 60), y - 150 - 120 * v], [x + 4 * Math.sin(y / 44), y - 60], [x, y]], [0.6, r * 0.24, r * 0.5], 24), rgba(mixHex('#7f98d8', '#ffd795', w), 0.32));
    form(ctx, (c) => c.ellipse(x, y, r * 0.82, r, 0, 0, 7), rgba(mixHex('#23337a', '#c98a4c', w), 0.75), sh(x, y + r, x, y - r * 0.4, mixHex('#a9c0ff', '#fff0c0', w), 0.95));
    if (q > 0.4) form(ctx, circlePts(x - r * 0.25, y - r * 0.4, r * 0.18, 8), rgba('#ffffff', 0.7));
  }
}
function badfenster(ctx, t, s) {
  const [x, y, w, h] = GLAS;
  const wave = s.w('waves');
  const drift = lin(s.a, s.b, t);
  const k = 1 + 0.05 * s2(drift);
  scaled(ctx, -960 * (k - 1), -430 * (k - 1), k, (c) => {
    c.drawImage(memo('s5 fassade', () => plate(W + 200, H + 200, (px, py) => 0.07 + 0.5 * Math.exp(-((Math.hypot((px - 1060) * 0.8, py - 530) / 470) ** 1.6)), [[0, '#070a26'], [0.4, '#18225a'], [0.75, '#4a4c80'], [1, '#b98a74']], { grain: 0.3, seed: 261 })), -100, -100);
    for (let yy = 40; yy < 1000; yy += 58) form(c, poly(-60, yy, W + 120, 3), rgba('#060922', 0.35));
    form(c, [[-60, -60], [W + 60, -60], [W + 60, 34], [-60, 74]], '#0a0e30', sh(0, 90, 0, 30, '#8a6a78', 0.35)); // the eaves
    halo(c, x + w / 2, y + h / 2, 760, P.amber, 0.55);
    form(c, poly(x - 30, y - 30, w + 60, h + 60), '#3a3560', sh(0, y + h + 40, 0, y + h - 30, '#f0b566', 0.5));
    c.save();
    c.beginPath(); c.rect(x, y, w, h); c.clip();
    c.drawImage(bad(), x, y, w, h);
    // the boy
    const [bx, by, bh] = [x + w * 0.43, y + h + 262, 660];
    const u = bh / 1000;
    const up = s2(lin(wave - 0.15, wave + 0.35, t));
    const brush = 1 - up;
    kindF(c, bx, by, bh, { t, who: WHO.boy, arms: 'none', turn: 0.1 * brush, nod: 0.1 * up, l: 0.9, r: 1 });
    // foam on his chin
    form(c, (q) => blob(q, [[bx - 20, by - 733 * u], [bx + 2, by - 746 * u], [bx + 25, by - 732 * u], [bx + 24, by - 710 * u], [bx + 3, by - 692 * u], [bx - 17, by - 706 * u]]), '#ffffff', sh(bx, by - 680 * u, bx, by - 730 * u, '#c4d6ee', 0.6));
    const S = [bx + 122 * u, by - 636 * u];
    const mouth = [bx + 74 * u + 15 * Math.sin(t * 24) * brush, by - 716 * u + 3 * Math.sin(t * 12) * brush];
    const high = [bx + (236 + 62 * Math.sin((t - wave) * 9.5)) * u, by - 902 * u + 14 * Math.abs(Math.sin((t - wave) * 9.5))];
    const Hd = [mix(mouth[0], high[0], up), mix(mouth[1], high[1], up) - 30 * Math.sin(Math.PI * up)];
    const E = [mix(bx + 220 * u, bx + 236 * u, up), mix(by - 560 * u, by - 690 * u, up)];
    const turn = mix(Math.PI * 1.02, -Math.PI * 0.42 + 0.35 * Math.sin((t - wave) * 9.5), up);
    const [dx, dy] = [Math.cos(turn), Math.sin(turn)];
    form(c, limb([[Hd[0] - dx * 20, Hd[1] - dy * 20], [Hd[0] + dx * 92, Hd[1] + dy * 92]], [5, 4], 8), '#1fb6d8', sh(0, Hd[1] - 20, 0, Hd[1] + 10, '#c9f6ff', 0.7));
    form(c, limb([[Hd[0] + dx * 72, Hd[1] + dy * 72 - 5], [Hd[0] + dx * 96, Hd[1] + dy * 96 - 5]], [9, 9], 6), '#ffffff');
    form(c, circlePts(Hd[0], Hd[1], 27, 30), WHO.boy.look.skin[0], sh(Hd[0] + 28, 0, Hd[0] - 6, 0, WHO.boy.look.skin[1], 0.7));
    const wrist = [mix(E[0], Hd[0], 0.84), mix(E[1], Hd[1], 0.84)];
    form(c, limb([S, E, wrist], [36, 31, 24]), WHO.boy.look.coat[0], sh(E[0] + 50, 0, E[0] - 14, 0, WHO.boy.look.coat[1], 0.7), sh(0, E[1] + 50, 0, E[1] - 10, WHO.boy.look.coat[2], 0.55));
    c.restore();
    form(c, poly(x - 40, y + h, w + 80, 22), '#4a4370', sh(0, y + h - 4, 0, y + h + 22, '#ffd694', 0.7));
  });
  nasseScheibe(ctx, t);
  regen(ctx, t, { n: 40, long: 60, slant: 0.06, speed: 1000, a: 0.16, seed: 51 });
  // his car around us, out of focus: pillar, mirror, the wheel with his hands off it
  ctx.drawImage(soft('s5 cockpitlos', W + 120, H + 60, (q) => {
    form(q, [[-20, -20], [150, -20], [40, 700], [-20, 980]], '#04061a', sh(160, 0, 60, 0, '#8a6a68', 0.4));
    form(q, [[W + 140, -20], [1900, -20], [2020, 700], [W + 140, 980]], '#04061a');
    form(q, rrPts(1290, -40, 380, 128, 40, 60), '#04061a', sh(1290, 90, 1400, 40, '#6a5a78', 0.4));
    form(q, (z) => blob(z, [[-60, 1200], [-60, 960], [400, 925], [1100, 915], [1700, 935], [2100, 980], [2100, 1200]]), '#04061a', sh(0, 900, 0, 960, '#8a6a68', 0.35));
    form(q, (z) => { z.ellipse(560, 1180, 400, 290, 0, Math.PI, 0); z.ellipse(560, 1180, 350, 244, 0, 0, Math.PI, true); }, '#04061a', sh(0, 880, 0, 930, '#c98f6a', 0.5));
  }, 12), -60 - 10 * drift, -20, W + 120, H + 60);
}
const spiegelWirdFenster = {
  k: 'fn', lead: 0.45, dur: 1.3,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const k = 1.055;
    const f = AUTO.w / 1000;
    const [sx, sy, sw, sh1] = B.SPIEGEL;
    const [x, y] = [AUTO.x + sx * f, AUTO.y + sy * f];
    return tor(ctx, u, before, after, [x * k - 800 * (k - 1), y * k - 600 * (k - 1), sw * f * k, sh1 * f * k], GLAS, { p: 0.75, auf: [0.35, 0.95] });
  },
};

// ── 5.27, 5.28 · the way to the door. Light: the door ──
const TUER = [1012, 214, 176, 322];
const wegbild = () => art('s5 wegbild', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  const [x, y, w, h] = TUER;
  const cx = x + w / 2;
  c.drawImage(plate(W + 200, 640, (px, py) => 0.07 + 0.66 * Math.exp(-((Math.hypot((px - 100 - cx) * 0.75, py - 100 - 420) / 380) ** 1.5)), [[0, '#080b2a'], [0.35, '#1b2458'], [0.65, '#5a4a74'], [1, '#d99a68']], { grain: 0.3, seed: 271 }), -100, -100);
  form(c, poly(560, 236, 200, 190), '#0a0e32', sh(770, 430, 640, 300, '#6a5a86', 0.45));
  form(c, poly(1400, 236, 200, 190), '#0a0e32', sh(1396, 430, 1500, 300, '#6a5a86', 0.45));
  form(c, poly(-100, 534, W + 200, 700), '#0b1036', sh(cx, 520, cx, 700, '#6a5478', 0.45));
  form(c, [[x - 10, 540], [x + w + 10, 540], [1560, 1190], [-140, 1190]], '#4a4470', sh(cx, 530, cx - 80, 980, '#ffd08a', 0.9), sh(200, 1190, 420, 900, '#0b1036', 0.5));
  c.save(); c.strokeStyle = rgba('#1a1a48', 0.4); c.lineWidth = 3; c.beginPath();
  for (const v of [0.09, 0.2, 0.35, 0.55, 0.8]) { const yy = mix(540, 1190, v); c.moveTo(mix(x - 10, -140, v), yy); c.lineTo(mix(x + w + 10, 1560, v), yy); }
  c.stroke(); c.restore();
  for (const [bx, by, k] of [[330, 620, 1], [1700, 610, 1.2], [1420, 566, 0.6]]) form(c, (q) => blob(q, [[bx - 170 * k, by + 40], [bx - 140 * k, by - 90 * k], [bx, by - 150 * k], [bx + 140 * k, by - 90 * k], [bx + 170 * k, by + 40]]), '#0a1036', sh(bx + (bx < cx ? 170 : -170) * k, by, bx, by - 40, '#c98a68', 0.5));
  // the door is open
  form(c, poly(x - 22, y - 26, w + 44, h + 26), '#3a3560', sh(0, y - 30, 0, y, '#f0c48a', 0.5));
  form(c, poly(x, y, w, h), '#ffd58a', orb(cx, y + 90, 210, '#fffbe6', 0.95), sh(0, y + h, 0, y + h * 0.6, '#d98f4a', 0.6));
  form(c, [[x + w, y], [x + w + 70, y - 22], [x + w + 70, y + h + 26], [x + w, y + h]], '#2f6a58', sh(x + w, 0, x + w + 60, 0, '#ffe0a0', 0.75));
});
const tuerNah = (t, s) => 1 + 0.06 * s2(lin(s.a, s.b + 0.8, t)); // we follow him a few steps
/** licht 0..1 = the door is still the bright blind, kommt 0..1 = he comes from the car, from below, into its light */
function haustuer(ctx, t, s, { licht = 0, kommt = 1 } = {}) {
  const cx = TUER[0] + TUER[2] / 2;
  ctx.save();
  nah(ctx, 1100, 860, tuerNah(t, s)); // around his words, or they slide into the subtitles
  ctx.drawImage(wegbild(), -100, -100);
  halo(ctx, cx, 360, 560, P.amber, 0.6);
  halo(ctx, cx, 560, 520, '#ffcf82', 0.35, { flat: 0.3 });
  if (licht > 0) form(ctx, poly(...TUER), rgba('#ffe6ac', licht));
  const go = lin(s.a - 0.4, s.b + 0.5, t);
  const h = mix(420, 366, go) * mix(1.7, 1, kommt);
  const [mx, my] = [mix(1034, 1052, go) - 60 * (1 - kommt), mix(742, 700, go) + 640 * (1 - kommt)];
  const walk = { t, back: 1, ph: go * 2.1, amp: 0.55 };
  const zu = (c, look) => B.schirmZu(c, 178, -520, 440, look ? { flat: look } : { rot: 0.04, l: 0.9, r: 0.5 });
  // his shadow comes towards us
  ctx.save();
  ctx.translate(mx, my);
  ctx.transform(1, 0, 0.62, -1, 0, 0);
  scaled(ctx, 0, 0, h / 1000 * 1.45, (c) => { c.scale(1.15, 1); personF(c, 0, 0, 1000, { ...WHO.engineer, ...walk, look: flatLook('#0a0c2e') }); zu(c, '#0a0c2e'); });
  ctx.restore();
  form(ctx, (q) => q.ellipse(mx, my + 2, 70, 8, 0, 0, 7), rgba('#060820', 0.6));
  scaled(ctx, mx, my, h / 1000, (c) => { personF(c, 0, 0, 1000, { ...WHO.engineer, ...walk, l: 0.8, r: 0.9 }); zu(c); });
  // what he will say lies over the shadow like a coat
  ctx.save();
  ctx.translate(780, 872);
  ctx.transform(1, 0, -0.42, 0.74, 0, 0);
  const said = spoken(s.T, 'it was fine', undefined, s.r('5.28') - 0.4, { 2: 'FINE.' });
  words(ctx, t, said, 7, 6, { size: 212, align: 'center', color: '#2a2050', lead: 0.14 });
  words(ctx, t, said, 0, 0, { size: 212, align: 'center', color: '#fff0cf', lead: 0.14 });
  ctx.restore();
  ctx.restore();
}
/** The blind comes down in front of the boy, the bright rectangle is the open front door, and his father walks into its light */
const fensterWirdTuer = {
  k: 'fn', lead: 0.42, dur: 1.25,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const k = 1 + 0.05 * s2(lin(s.a, s.b, t));
    const [x, y, w, h] = [960 + (GLAS[0] - 960) * k, 430 + (GLAS[1] - 430) * k, GLAS[2] * k, GLAS[3] * k];
    const down = h * s2(lin(0, 0.29, u));
    return tor(ctx, u, (c) => {
      before(c);
      for (const [px, py, pw, ph] of [[-600, -600, 602, 2400], [W - 2, -600, 602, 2400], [-600, -600, W + 1200, 600], [-600, H - 2, W + 1200, 602]]) form(c, poly(px, py, pw, ph), '#05071a'); // the dark of the car around the windscreen
      form(c, poly(x, y, w, down), '#ffe6ac');
      if (down > 24 && down < h) { form(c, poly(x, y + down - 16, w, 16), '#d59a55', sh(0, y + down - 20, 0, y + down - 6, '#ffe9b8', 0.7)); form(c, poly(x + w / 2 - 2, y + down, 4, Math.min(38, h - down)), '#8a5a3c'); }
    }, (c) => haustuer(c, t, folgt(s, '5.27', '5.29'), { licht: 1 - s2(lin(0.44, 0.76, u)), kommt: xo(lin(0.4, 0.92, u)) }), [x, y, w, h], TUER, { p: 0.35, auf: [0.34, 0.92], zu: 0.29, weich: true });
  },
};

// ── 5.29 · from above. Light: a thing in a glove box ──
const BLOCK = [560, 430]; // one block with its half streets, in units of the first picture
const dachfarbe = ['#1f2a62', '#26336f', '#1a2354', '#2c3a78', '#232c5e'];
const fluss = (x) => 5200 + 1500 * Math.sin(x / 9000) + 700 * Math.sin(x / 3100);
/** The city around the car. level = how many units one pixel covers. The same houses in every level */
const stadt = (level) => art(`s5 stadt ${level}`, W, H, (c) => {
  form(c, poly(0, 0, W, H), '#111a48');
  c.translate(W / 2, H / 2);
  c.scale(1 / level, 1 / level);
  const [bw, bh] = BLOCK;
  const [nx, ny] = [Math.ceil((W / 2) * level / bw) + 1, Math.ceil((H / 2) * level / bh) + 1];
  for (let j = -ny; j <= ny; j += 1) for (let i = -nx; i <= nx; i += 1) {
    const [x, y] = [i * bw - 190, j * bh - 260];
    if (Math.abs(y - fluss(x)) < 1500 + 300 * Math.sin(x / 2400)) continue; // the river
    const random = prng(9000 + ((i * 733 + j * 9173) % 100003));
    const far = Math.hypot(i / 22 - 0.7, j / 24 + 0.55);
    const centre = far < 0.55;
    const park = random() < 0.07;
    c.fillStyle = park ? '#0c1a3c' : ['#0c1239', '#0e1540', '#0a1034'][Math.floor(random() * 3)];
    c.fillRect(x + 34, y + 34, bw - 68, bh - 68);
    if (level < 20) for (let row = 0; row < 2; row += 1) for (let k = 0; k < (centre ? 3 : 4); k += 1) {
      const [v, q, tree] = [random(), random(), random()];
      if (park) { c.fillStyle = '#102349'; c.beginPath(); c.arc(x + 80 + k * 120, y + 110 + row * 190, 30 + 30 * v, 0, 7); c.fill(); continue; }
      if (i === 0 && j === 0 && row === 0) continue; // here stands his house
      const cell = (bw - 88) / (centre ? 3 : 4);
      const [w, h] = [cell * (0.62 + 0.22 * v), centre ? 140 : 92 + 40 * q];
      const [hx, hy] = [x + 46 + k * cell, y + 50 + row * 176 + (row ? 20 : 0)];
      const col = dachfarbe[Math.floor(q * 5)];
      c.fillStyle = 'rgba(4,6,26,.6)';
      c.fillRect(hx + 10, hy + 12, w, h);
      c.fillStyle = col;
      c.fillRect(hx, hy, w, h);
      c.fillStyle = mixHex(col, '#0a0f34', 0.45);
      c.fillRect(hx, hy + h / 2, w, h / 2);
      if (centre) { c.fillStyle = mixHex(col, '#5a6fb4', 0.35); c.fillRect(hx + w * 0.2, hy + h * 0.2, w * 0.5, h * 0.4); }
      if (tree < 0.5) { c.fillStyle = '#0d1e40'; c.beginPath(); c.arc(hx + w + 14, hy + h - 10, 15 + 14 * tree, 0, 7); c.fill(); }
    } else if (!park) { c.fillStyle = dachfarbe[Math.floor(random() * 5)]; c.fillRect(x + 60, y + 60, bw - 200 * random() - 120, bh - 140); c.fillStyle = '#0c1239'; c.fillRect(x + 40, y + bh / 2 - 20, bw - 80, 34); }
    // a street lamp at the corner, small and dull
    if (random() < 0.8) { const rr = Math.max(7, 1.5 * level); c.fillStyle = centre ? 'rgba(120,150,220,.55)' : 'rgba(214,160,110,.42)'; c.beginPath(); c.arc(x, y, rr, 0, 7); c.fill(); if (level < 4) { const g = c.createRadialGradient(x, y, 0, x, y, 130); g.addColorStop(0, 'rgba(224,170,110,.34)'); g.addColorStop(0.4, 'rgba(214,160,110,.12)'); g.addColorStop(1, 'rgba(214,160,110,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, 130, 0, 7); c.fill(); } }
  }
}, 1);
const heim = () => art('s5 heim', 900, 900, (c) => { // his house, the drive and the car, seen from above. The glove box is the middle of the picture
  c.translate(450, 450);
  form(c, poly(-140, -218, 380, 390), '#0c1239');
  form(c, poly(-66, -100, 118, 286), '#1b2454', sh(60, 190, 0, 0, '#4a5a98', 0.4)); // drive
  form(c, poly(78, -196, 176, 214), rgba('#04061a', 0.6));
  form(c, poly(66, -210, 176, 214), '#33427f', sh(66, -210, 200, -100, '#6f84c8', 0.45));
  form(c, poly(66, -103, 176, 107), '#222d66');
  form(c, poly(66, -105, 176, 4), '#6f84c8');
  form(c, [[96, 4], [136, 4], [156, 74], [76, 74]], '#e8a95c', sh(116, 0, 116, 70, '#fff0c0', 0.9)); // the door throws its light on the path
  for (const [x, y, k] of [[-108, -140, 34], [-112, 60, 26], [196, 120, 38], [20, -170, 24]]) form(c, circlePts(x, y, k, 40), '#0d2044', orb(x - k * 0.3, y - k * 0.4, k, '#3a5a94', 0.6));
  // the car, its nose points up
  form(c, rrPts(-46, -52, 82, 176, 24, 80), rgba('#04061a', 0.7));
  form(c, rrPts(-52, -58, 82, 176, 24, 80), '#2a3a78', sh(-54, 0, 0, 0, '#8fa6ea', 0.6), sh(0, 122, 0, 40, '#0c1238', 0.6));
  form(c, [[-44, -8], [22, -8], [14, 20], [-36, 20]], '#0a0f34');
  form(c, rrPts(-40, 20, 58, 58, 10, 40), '#33458a', sh(-40, 20, 0, 60, '#8fa6ea', 0.5));
  form(c, [[-36, 80], [14, 80], [20, 98], [-42, 98]], '#0a0f34');
}, 2);
const LEVELS = [32, 10, 3.2, 1];
function vonOben(ctx, t, s) {
  const e = glideZoom(t, s);
  const z = Math.exp(mix(Math.log(1.75), Math.log(1 / 25), e)); // px per unit
  const [cx, cy] = [960, mix(560, 450, e)];
  form(ctx, ALL, '#0a0f36');
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.22 + 0.3 * e);
  for (const level of LEVELS) {
    const k = z * level; // px per pixel of this picture
    if (k > 9 || k < 0.02) continue;
    if (level > 1 && LEVELS[LEVELS.indexOf(level) + 1] * z * W > 2700) continue; // the finer one covers the whole screen
    ctx.save();
    if (level < 32) ctx.globalAlpha *= s2(lin(0.1, 0.32, k));
    ctx.scale(k, k);
    ctx.drawImage(stadt(level), -W / 2, -H / 2);
    ctx.restore();
  }
  if (z > 0.06) { ctx.save(); ctx.scale(z, z); ctx.drawImage(heim(), -450, -450, 900, 900); ctx.restore(); }
  ctx.restore();
  form(ctx, ALL, null, sh(-60, -60, 700, 420, '#070a28', 0.55 * e), sh(W + 60, H + 60, 1300, 700, '#070a28', 0.6 * e));
  const pulse = 1 + 0.07 * Math.sin(t * 2.4);
  const show = s2(lin(s.a + 0.2, s.a + 1.1, t));
  halo(ctx, cx, cy, mix(150, 330, e) * pulse, '#ffe2a0', 0.8 * show);
  halo(ctx, cx, cy, mix(60, 90, e) * pulse, '#fff6d6', 0.95 * show);
  form(ctx, circlePts(cx, cy, mix(9, 10, e), 30), rgba('#fffdf0', show));
  regen(ctx, t, { n: 60, long: mix(50, 16, e), slant: 0.05, speed: 900, a: 0.16 * (1 - e), seed: 61 });
}
const glideZoom = (t, s) => s2(lin(s.a + 0.9, s.b + 0.3, t));
/** We rise over the eaves and look down: the front of the house drops away with him, solid and lit, and behind it lies the street from above */
const tuerWirdStadt = {
  k: 'fn', lead: 0.25, dur: 1.15,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const v = lin(0.04, 0.98, u);
    const e = v < 0.5 ? 0.5 * (2 * v) ** 2.6 : 1 - 0.5 * (2 - 2 * v) ** 2.6;
    ctx.save(); ctx.translate(0, -260 * (1 - e)); after(ctx); ctx.restore();
    ctx.save();
    ctx.translate(0, (H + 260) * e);
    form(ctx, poly(-60, -240, W + 120, 90), null, sh(0, -146, 0, -240, '#04061c', 0.8)); // the depth behind the gutter
    ctx.save(); ctx.beginPath(); ctx.rect(-60, -100, W + 120, H + 400); ctx.clip(); before(ctx); ctx.restore();
    form(ctx, poly(-60, -100, W + 120, 70), null, sh(0, -102, 0, -40, '#04061c', 0.75)); // its shadow on the wall
    form(ctx, rrPts(-60, -152, W + 120, 56, 26, 40), '#2b3777', sh(0, -156, 0, -120, '#8fa6ea', 0.7), sh(1100, -90, 1100, -122, '#f0b070', 0.55), sh(-60, 0, 500, 0, '#0a0f34', 0.6));
    return ctx.restore();
  },
};

// ── 5.30 · dominoes, backwards. Light: a drop ──
const STEIN = { w: 186, h: 392, y: 806, x: [250, 560, 890, 1220, 1550] };
const WORTE = [null, ['FORGOT'], ['CAME', 'BACK'], ['FOUND'], ['SHUT']];
const stein = (i) => art(`s5 stein ${i}`, 240, 440, (c) => {
  const { w, h } = STEIN;
  form(c, rrPts(20, 20, w, h, 16, 80), '#d9cbb0', sh(10, 10, 140, 130, '#fffaf0', 0.9), sh(w + 30, h + 20, w * 0.5, h * 0.5, '#8a7a94', 0.65));
  form(c, poly(38, 20 + h / 2 - 2, w - 36, 5), rgba('#3a2f5c', 0.55));
  const list = WORTE[i];
  list.forEach((line, k) => type(c, line, 20 + w / 2, 20 + h * 0.25 + 18 + (k - (list.length - 1) / 2) * 58, { size: list.length > 1 ? 62 : i === 1 ? 47 : 56, align: 'center', color: '#1b1f4a' }));
  const pips = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]] }[i];
  for (const [a, b] of pips) form(c, circlePts(20 + w / 2 + a * 42, 20 + h * 0.75 + b * 46, 14, 30), '#1b1f4a', orb(20 + w / 2 + a * 42 + 5, 20 + h * 0.75 + b * 46 + 6, 14, '#6a6ab0', 0.6));
}, 1.6);
const TROPF = [1550, 0]; // it falls on the last one
const steht = (s) => [s.w('umbrella') - 0.1, s.w('forgot') - 0.15, s.w('because') - 0.08, s.w('found') + 0.45, s.a + 0.48];
function domino(ctx, t, s, { schirm: da = 1, tropfen = 1 } = {}) {
  ctx.drawImage(memo('s5 dominowand', () => plate(W + 200, H + 200, (x, y) => 0.1 + 0.5 * Math.exp(-((Math.hypot((x - 1060) * 0.55, y - 760) / 460) ** 1.6)), [[0, '#090c2e'], [0.4, '#1b2660'], [0.75, '#4a5ba4'], [1, '#93a6e0']], { grain: 0.28, seed: 301 })), -100, -100);
  form(ctx, poly(-60, STEIN.y, W + 120, 400), '#131b4e', sh(960, STEIN.y - 4, 960, STEIN.y + 120, '#6f86cc', 0.6), sh(0, H + 40, 0, STEIN.y + 80, '#070a26', 0.7));
  const up = steht(s);
  const lean = [58, 57, 58, 61, 90].map((v) => (v * Math.PI) / 180);
  const angle = (i) => { const u = t - up[i]; return u <= 0 ? lean[i] : u < 0.34 ? lean[i] * (1 - s2(u / 0.34)) : -0.05 * ring(u - 0.34, 2.4, 6); };
  const { w, h, y, x } = STEIN;
  // light comes along with the one that is just getting up
  const lx = kf(t, [[up[4] - 0.4, x[4]], [up[4] + 0.2, x[4]], [up[3] + 0.1, x[3]], [up[2] + 0.1, x[2]], [up[1] + 0.1, x[1]], [up[0] + 0.15, x[0]]]);
  halo(ctx, lx, 560, 520, '#ffd58a', 0.5);
  halo(ctx, lx, y + 20, 420, '#ffd58a', 0.5, { flat: 0.16 });
  for (let i = 4; i >= 1; i -= 1) {
    const a = angle(i);
    const px = x[i] + w / 2;
    form(ctx, (q) => q.ellipse(px - w / 2 * Math.cos(a) + (h / 2) * Math.sin(a), y + 8, w / 2 + 40 + (h / 2) * Math.sin(Math.abs(a)), 9, 0, 0, 7), rgba('#050820', 0.55));
    ctx.save();
    ctx.translate(px, y);
    ctx.rotate(a);
    ctx.drawImage(stein(i), -w - 20, -h - 20, 240, 440);
    ctx.restore();
  }
  if (da) { const [hx, hy, rot] = schirmOrt(angle(0)); B.schirmZu(ctx, hx, hy, SCHIRMLANG, { rot, l: 0.9, r: 0.8 }); }
  if (tropfen) {
    const f = lin(s.a + 0.2, up[4], t);
    if (f < 1) tropf(ctx, TROPF[0], mix(DROP[1], STEIN.y - w - 30, f * f), 1);
    const sp = t - up[4];
    if (sp > 0 && sp < 0.7) for (let i = 0; i < 9; i += 1) { const v = (i - 4) * 90; form(ctx, circlePts(TROPF[0] + v * sp * 1.6, STEIN.y - w - 20 - (520 - Math.abs(v) * 0.5) * sp + 1500 * sp * sp, 7 * (1 - sp / 0.7), 12), rgba('#ffeec0', 1 - sp / 0.7)); }
  }
}
const SCHIRMLANG = 470;
const schirmOrt = (a) => { const [fx, fy] = [STEIN.x[0] + 30, STEIN.y + 4]; return [fx + SCHIRMLANG * Math.sin(a), fy - SCHIRMLANG * Math.cos(a), a]; };
const DROP = [1550, 250, 58];
const tropfPts = (x, y, r) => Array.from({ length: 90 }, (_, i) => { const q = (i / 90) * 2 * Math.PI; return [x + r * 1.02 * Math.sin(q) * Math.sin(q / 2) ** 1.5, y + r * (-0.45 - 1.45 * Math.cos(q))]; });
function tropf(ctx, x, y, a) {
  const r = DROP[2];
  halo(ctx, x, y, r * 4.4, '#ffe2a0', 0.75 * a);
  form(ctx, tropfPts(x, y, r), rgba('#5f7fd0', a), sh(x, y + r, x, y - r * 0.6, '#ffeec0', 0.9 * a), orbIn(x, y, r * 1.1, '#cfe0ff', 0.6 * a, 5));
  form(ctx, circlePts(x, y, 9, 20), rgba('#fffdf0', a));
  form(ctx, (q) => q.ellipse(x - r * 0.4, y - r * 0.3, 7, 14, 0.4, 0, 7), rgba('#ffffff', 0.85 * a));
}
/** The whole city hangs in a drop of rain, the bright point in its middle */
const punktWirdTropfen = {
  k: 'fn', lead: 0.95, dur: 1.1,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    domino(ctx, t, folgt(s, '5.30', '5.31'), { tropfen: 0 });
    const e = q4(u);
    const r = Math.exp(mix(Math.log(1500), Math.log(DROP[2]), e));
    const g = (r - 1500) / (DROP[2] - 1500);
    const [x, y] = [mix(960, DROP[0], g), mix(450, DROP[1], g)];
    const outline = tropfPts(x, y, r);
    if (r < 500) halo(ctx, x, y, r * 4.4, '#ffe2a0', 0.75 * s2(lin(0.6, 1, u)));
    ctx.save();
    ctx.beginPath();
    outline.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)));
    ctx.closePath();
    ctx.clip();
    const z = Math.min(1, r / 600);
    form(ctx, ALL, '#0a0f36');
    ctx.translate(x - 960 * z, y - 450 * z);
    ctx.scale(z, z);
    before(ctx);
    ctx.restore();
    const c = s2(lin(0.45, 1, u));
    if (c > 0) { ctx.save(); form(ctx, outline, rgba('#5f7fd0', 0.85 * c), sh(x, y + r, x, y - r * 0.6, '#ffeec0', 0.9 * c), orbIn(x, y, r * 1.1, '#cfe0ff', 0.6 * c, 5)); form(ctx, circlePts(x, y, 9, 20), rgba('#fffdf0', c)); form(ctx, (q) => q.ellipse(x - r * 0.4, y - r * 0.3, 7 * (r / DROP[2]), 14 * (r / DROP[2]), 0.4, 0, 7), rgba('#ffffff', 0.85 * c)); ctx.restore(); }
    return undefined;
  },
};

// ── 5.31 · one room, twice. Light: on the right a lamp, in the end only the slit ──
const mitte = (ctx, a = 1) => { form(ctx, poly(950, -60, 20, H + 120), rgba('#a8632a', a), sh(948, 0, 966, 0, '#ffd694', 0.8 * a), sh(974, 0, 960, 0, '#4a2416', 0.6 * a)); };
const laborNah = (t, s) => 1 + 0.07 * (1 - s2(lin(s.a, s.r('6.01') - 0.5, t))); // we draw back, slowly, and stand still in time for the slit
function zweiLabore(ctx, t, s, { linie = 1, halb = null } = {}) {
  ctx.save();
  nah(ctx, 960, 620, laborNah(t, s)); // the line between them stays where it is
  const never = s.w('never forgets');
  const end = s.r('6.01');
  const open = s2(lin(never + 0.15, end - 0.85, t));
  const dim = s2(lin(s.w('hers') + 0.1, end - 0.4, t));
  const look = s2(lin(s.w('across town') - 0.2, s.w('rival lab') + 0.4, t));
  if (halb !== 'rechts') {
    B.labor(ctx, 0, 960, { klappe: 0, licht: 0, dunkel: 0.15 + 0.2 * look + 0.45 * dim });
    B.staender(ctx, 780, 890, 150, { schirm: 0, l: 0.4 * (1 - dim), r: 0.6 * (1 - dim) });
  }
  if (halb !== 'links') {
    B.labor(ctx, 960, 960, { klappe: open, licht: 1, spiegel: true, dunkel: 0.6 * dim });
    // a lever on a stand, her hand is on it
    const test = s2(lin(s.w('about to run') - 0.3, s.w('same test') + 0.3, t));
    const nervous = 0.012 * Math.sin(t * 2.2) * test;
    const [px, py] = [1060, 660];
    form(ctx, poly(1010, 930, 110, 14), '#0a0e30');
    form(ctx, [[1040, 720], [1092, 720], [1100, 934], [1030, 934]], '#2a3468', sh(1102, 0, 1050, 0, mixHex('#e0b48a', '#5a5f8a', dim), 0.6));
    form(ctx, rrPts(1016, 652, 100, 78, 12, 50), '#39457e', sh(1120, 0, 1040, 0, mixHex('#ffe0b0', '#6a6f9a', dim), 0.7));
    const [hx, hy] = [1098 + 3 * test, 562 + 6 * test];
    form(ctx, limb([[px + 6, py + 12], [hx, hy]], [7, 6], 10), '#c4cfee', sh(hx + 10, 0, hx - 10, 0, '#ffffff', 0.7));
    form(ctx, circlePts(hx, hy, 17, 30), P.g3, orb(hx + 5, hy - 6, 16, P.g0, 0.9));
    const [wx, wy, wh] = [1212, 944, 590];
    form(ctx, (q) => q.ellipse(wx, wy + 2, 130, 11, 0, 0, 7), rgba('#050820', 0.6));
    // furled, it hangs from her forearm: the bow goes over the sleeve, its short end is behind the arm
    const ueberDemArm = () => B.schirmZu(ctx, 1148, 531 - 0.001 * wh * breath(t), 290, { rot: 0.03 * Math.sin(t * 1.6) + 0.05 * ring(t - s.w('hers'), 1.4, 2.4), l: 0.7 - 0.4 * dim, r: 0.9 });
    ueberDemArm();
    personS(ctx, wx, wy, wh, { ...WHO.rival, t, flip: true, arms: 'pull', nod: -0.12 + nervous, bow: 0.03, l: 0.35 * (1 - dim), r: mix(0.9, 1, open) });
    ctx.save(); ctx.beginPath(); ctx.rect(1136, 480, 140, 400); ctx.clip(); ueberDemArm(); ctx.restore();
  }
  if (linie) mitte(ctx);
  ctx.restore();
}
/** The umbrella goes to the middle and is the line between two rooms */
const schirmWirdMitte = {
  k: 'fn', lead: 0.35, dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    domino(ctx, t, s, { schirm: 0 });
    const next = folgt(s, '5.31', '6.01');
    const e = q4(u);
    for (const side of ['links', 'rechts']) {
      const off = (side === 'links' ? -1 : 1) * 980 * (1 - e);
      ctx.save();
      ctx.translate(off, 0);
      ctx.beginPath();
      ctx.rect(side === 'links' ? -60 : 960, -60, 1020, H + 120);
      ctx.clip();
      zweiLabore(ctx, t, next, { linie: 0, halb: side });
      ctx.restore();
    }
    const grow = s2(lin(0, 0.85, u));
    const long = Math.exp(mix(Math.log(SCHIRMLANG), Math.log(4200), grow));
    const g = (long - SCHIRMLANG) / (4200 - SCHIRMLANG);
    const [hx, hy] = schirmOrt(0);
    const solid = s2(lin(0.8, 1, u));
    if (solid > 0) { ctx.save(); nah(ctx, 960, 620, laborNah(t, next)); mitte(ctx, solid); ctx.restore(); }
    ctx.save();
    ctx.globalAlpha *= 1 - s2(lin(0.78, 0.95, u));
    const w = 1 - 0.62 * grow;
    ctx.translate(mix(hx, 960, s2(lin(0, 0.7, u))), mix(hy, -60, g));
    ctx.scale(w, 1);
    B.schirmZu(ctx, 0, 0, long, { l: 0.9, r: 0.8 });
    ctx.restore();
    return undefined;
  },
};

export default () => [
  { id: '5.01', draw: perlen, out: sanft(kugelWirdStrasse) },
  { id: '5.03', draw: strasse, out: regenWirdMaschen },
  { id: '5.05', draw: stricken, out: fadenWirdSenkel, fast: (s) => [[s.b - 0.4, s.b]] },
  { id: '5.06', draw: wannen, out: rollenWerdenLinien },
  { id: '5.07', draw: gebirge, out: sanft(bergWirdZettel) },
  { id: '5.08', draw: faecher, fast: (s) => [[s.r('5.09') - 0.25, s.r('5.09') + 0.95]], out: insDunkel },
  { id: '5.10', draw: stille, out: fensterWirdSeite },
  { id: '5.11', draw: (ctx, t, s) => schublade(ctx, t, s), out: ladeWirdZimmer, fast: (s) => [[s.b - 0.42, s.b + 0.5]] },
  { id: '5.12', draw: bettrand },
  { id: '5.13', draw: haende, out: sanft(seiteWirdBrief, { von: 0.05 }) },
  { id: '5.14', draw: schalter, out: sanft(gitterWirdGitter) },
  { id: '5.15', draw: beichte, out: sanft(gitterWirdGestell, { bis: 0.8 }) },
  { id: '5.16', draw: unterSchirm, out: schirmWirdBerg },
  { id: '5.17', draw: papiergebirge, out: sanft(goldWirdCyan) },
  { id: '5.18', draw: rechenzentrum, out: lichtWirdFenster },
  { id: '5.20', draw: strasse2, out: sanft(hausWirdLabor), fast: (s) => [[s.w('back after'), s.b]] },
  { id: '5.22', draw: labor22, out: sanft(fleckWirdEinfahrt), fast: (s) => [[s.w('shuts'), s.w('shuts') + 0.3]] },
  { id: '5.25', draw: einfahrt, out: spiegelWirdFenster },
  { id: '5.26', draw: badfenster, out: fensterWirdTuer },
  { id: '5.27', draw: haustuer, out: tuerWirdStadt },
  { id: '5.29', draw: vonOben, out: sanft(punktWirdTropfen) },
  { id: '5.30', draw: domino, out: sanft(schirmWirdMitte) },
  { id: '5.31', draw: zweiLabore },
];
