// Station 6 "Thursdays", 12:01 to 13:21. Every picture hangs on a row of docs/shots.md and on spoken words.
import {
  art, at, blob, canvas, circlePts, clamp, dress, even, flatLook, form, H, halo, kf, layer, limb, lin, memo, mix, mixHex, morph, orb, orbIn, osc, P, personF, personS, plate, prng, q4, resample, rgba, ring,
  rrPts, s2, scaled, sh, soft, spline, spoken, STRIDE, type, W, words, xi, xo,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { flur, FLUR, loeffel, NACHT, WHO } from '../lib/f120_teile.mjs';
import * as B from '../lib/s5_teile.mjs';
import * as K from '../lib/s6_teile.mjs';

const { ALL, poly, veil, regen, ringe, step } = B;

/** The helpers of the next shot, for transitions that draw it in pieces */
const folgt = (s, id, next) => ({ ...s, a: s.r(id), b: s.r(next) });
/** A transition whose first and last frames grow out of the real pictures. von, bis = how long, in u */
const sanft = (way, { von = 0.1, bis = 0.9 } = {}) => ({
  ...way,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    way.fn(ctx, u, before, after, t, s);
    for (const [a, picture] of [[1 - s2(lin(0, von, u)), before], [s2(lin(bis, 1, u)), after]]) if (a > 0.004) { ctx.save(); ctx.globalAlpha *= a; picture(ctx); ctx.restore(); }
    return undefined;
  },
});
/** Through a gate: rectangle A of the old picture becomes rectangle Bx of the new one. [x, y, w, h] */
function tor(ctx, u, before, after, A, Bx, { ease = q4, p = 1, auf = [0.45, 1], form: shape = null } = {}) {
  const e = ease(u);
  const w = Math.exp(mix(Math.log(A[2]), Math.log(Bx[2]), e));
  const g = (w - A[2]) / (Bx[2] - A[2]);
  const r = [mix(A[0], Bx[0], g), mix(A[1], Bx[1], g), w, mix(A[3], Bx[3], g)];
  const sx = Math.sqrt((r[2] / A[2]) * (r[3] / A[3])) ** p;
  ctx.save();
  ctx.translate(r[0] + r[2] / 2 - (A[0] + A[2] / 2) * sx, r[1] + r[3] / 2 - (A[1] + A[3] / 2) * sx);
  ctx.scale(sx, sx);
  before(ctx);
  ctx.restore();
  const open = s2(lin(...auf, u));
  const z = Math.max(r[2] / Bx[2], r[3] / Bx[3]);
  const [ox, oy] = [r[0] + r[2] / 2 - (Bx[0] + Bx[2] / 2) * z, r[1] + r[3] / 2 - (Bx[1] + Bx[3] / 2) * z];
  const edge = [Math.max(mix(r[0], -60, open), ox - 20 * z), Math.max(mix(r[1], -60, open), oy - 20 * z), Math.min(mix(r[0] + r[2], W + 60, open), ox + (W + 20) * z), Math.min(mix(r[1] + r[3], H + 60, open), oy + (H + 20) * z)];
  ctx.save();
  ctx.beginPath();
  if (shape) shape(ctx, edge, open); else ctx.rect(edge[0], edge[1], edge[2] - edge[0], edge[3] - edge[1]);
  ctx.clip();
  ctx.globalAlpha *= s2(lin(0, 0.3, u));
  ctx.translate(ox, oy);
  ctx.scale(z, z);
  after(ctx);
  ctx.restore();
  return { ox, oy, z };
}
/** The camera moves on to the next place: dir [dx, dy] in pictures. naht(ctx, place, u) paints what passes at the joint, place = px in the direction of the move */
function fahrt(ctx, u, before, after, [dx, dy], naht, ease = q4) {
  const e = ease(u);
  ctx.save(); ctx.translate(-dx * W * e, -dy * H * e); before(ctx); ctx.restore();
  ctx.save(); ctx.translate(dx * W * (1 - e), dy * H * (1 - e)); after(ctx); ctx.restore();
  naht?.(ctx, dx ? (dx > 0 ? W * (1 - e) : W * e) : dy > 0 ? H * (1 - e) : H * e, u);
}
/** A soft band of night across the joint of two pictures */
const schleier = (colour, wide = 200) => (ctx, y, u) => {
  const a = lin(0, 0.15, u) * (1 - lin(0.85, 1, u));
  if (a > 0) { const g = ctx.createLinearGradient(0, y - wide, 0, y + wide); g.addColorStop(0, rgba(colour, 0)); g.addColorStop(0.5, rgba(colour, 0.95 * a)); g.addColorStop(1, rgba(colour, 0)); ctx.save(); ctx.fillStyle = g; ctx.fillRect(-20, y - wide, W + 40, 2 * wide); ctx.restore(); }
};

// ── 6.01 · an arcade, one machine is a tower. Light: its slot ──
const ziffer = (s) => [[s.a - 9, '9'], [s.a + 0.72, '8'], [s.a + 1.45, '7']];
function halle(ctx, t, s, { du = 1 } = {}) {
  const push = s2(lin(s.a - 0.5, s.b + 0.6, t));
  const k = 1 + 0.045 * push;
  scaled(ctx, -1400 * (k - 1), -470 * (k - 1), k, (c) => {
    c.drawImage(K.spielhalle(), -100, -100);
    c.drawImage(K.automat(), 900, -160);
    // the screen
    const flick = 1 + 0.03 * Math.sin(t * 23) * Math.sin(t * 7);
    form(c, poly(1070, 22, 660, 276), '#1b1038', orb(1400, 150, 400, '#c9733c', 0.75), sh(1070, 22, 1500, 200, '#5a3060', 0.4));
    halo(c, 1400, 170, 560, '#ff9f52', 0.34 * flick);
    type(c, 'CONTINUE?', 1400, 122, { size: 112, align: 'center', color: '#ffe2a0', sp: 4 });
    c.save();
    c.beginPath(); c.rect(1080, 140, 640, 150); c.clip();
    ziffer(s).forEach(([from, sign], i, all) => {
      const come = xo(lin(from, from + 0.3, t));
      const go = all[i + 1] ? xo(lin(all[i + 1][0], all[i + 1][0] + 0.3, t)) : 0;
      if (come <= 0 || go >= 1) return;
      type(c, sign, 1400, 284 + 170 * (1 - come) - 170 * go, { size: 178, align: 'center', color: '#fff3cf' });
    });
    c.restore();
    for (let i = 0; i < 17; i += 1) form(c, poly(1070, 30 + i * 16, 660, 3), rgba('#120c30', 0.2));
    // the slot, the light of the picture
    const [x, y, w, h] = K.SCHLITZ;
    halo(c, x + w / 2, y + h / 2, 330 * (1 + osc(t, 0.03)), '#ffd58a', 0.75);
    form(c, poly(x, y, w, h), '#ffe2a0');
    form(c, [[1300, 956], [1500, 956], [1330, 1180], [560, 1180]], rgba('#ffdf9c', 0.12), sh(1400, 940, 1000, 1150, '#ffe0a0', 0.35));
    if (du) leereTaschen(c, t, s, 566, 962, 480);
  });
}
/** You, both pockets pulled out. A button falls, that is all there was */
function leereTaschen(c, t, s, x, y, h) {
  K.steht(c, x, y, h, { dx: -0.95, dy: 0.13, a: 0.65 });
  const shrug = 0.5 + 0.5 * Math.sin(t * 1.6);
  personF(c, x, y, h, { ...WHO.you, t, arms: 'none', l: 0.1, r: 1, turn: 0.42, nod: 0.45 });
  scaled(c, x, y, h / 1000, (q) => {
    for (const side of [-1, 1]) {
      const sway = 12 * Math.sin(t * 2.2 + side);
      const hd = [side * 214, -418 - 14 * shrug];
      form(q, (z) => blob(z, [[side * 92, -470, 1], [side * 122, -392, 1], [side * 170, -372 + sway * 0.4], [side * 222, -350 + sway], [hd[0] + side * 14, hd[1] - 6], [side * 160, -452]]), '#f3e6c8', sh(240, 0, side > 0 ? 130 : -260, 0, '#ffffff', 0.8), sh(0, -330, 0, -410, '#a08a98', 0.6));
      K.arm(q, WHO.you.look, [[side * 96, -752], [side * 206, -590], hd], { l: 0.12, r: 1 });
    }
  });
  const fall = lin(s.a + 0.35, s.a + 0.95, t); // the button
  if (fall > 0) { const by = mix(y - 0.36 * h, y - 4, fall ** 2) - (fall >= 1 ? 26 * Math.abs(Math.sin(lin(s.a + 0.95, s.a + 1.35, t) * Math.PI)) : 0); form(c, (q) => q.ellipse(x + 0.27 * h + 34 * fall, by, 9, 9 * (fall < 1 ? 1 : 0.5), 0, 0, 7), '#d79f38', orb(x + 0.27 * h + 36 * fall, by - 3, 8, P.g0, 0.9)); }
}

// ── 6.02, 6.03 · the drive from the kerb. Light: the token, then nothing, then a street lamp ──
const ROLL = { r: 126, x0: 470, x1: 1290 };
const rollX = (t, s) => { const go = s.w('when one'); const [a, c] = [s.a + 0.55, s.w('driveway') + 0.12]; return kf(t, [[a, ROLL.x0 - 40, (v) => v], [go + 0.05, ROLL.x0 + 44, (v) => v], [c, ROLL.x1, (v) => v * v * (3 - 2 * v) * 0.55 + v * 0.45]]); };
const markeAt = (t, s) => {
  const x = rollX(t, s);
  const y = mix(968, 900, lin(ROLL.x0, ROLL.x1, x));
  const fall = s.w('driveway') + 0.12;
  const liegt = clamp(s2(lin(fall, fall + 0.55, t)) + 0.13 * ring(t - fall - 0.5, 2.6, 5));
  const sink = s2(lin(s.w('wasted') - 0.12, s.we('wasted it') + 0.35, t));
  return { x, y: mix(y - ROLL.r, 868, s2(lin(fall, fall + 0.55, t))), rot: ((x - ROLL.x0) / (ROLL.x1 - ROLL.x0)) * 2 * Math.PI, liegt, sink };
};
const LEUTE3 = [ // x, feet, height, view, look — all of them turn their backs to the car
  { x: 318, y: 690, h: 372, back: 1, look: WHO.father.look, hair: 'curl' }, { x: 812, y: 684, h: 366, back: 1, look: { ...WHO.woman1926.look }, hair: 'bun' },
  { x: 92, y: 800, h: 470, side: -1, look: { ...WHO.engineer.look, coat: ['#2d4482', '#ffdf9c', '#121e4b'] }, hair: 'short' }, { x: 1052, y: 792, h: 462, side: 1, look: WHO.rival.look, hair: 'bob' },
  { x: 262, y: 892, h: 500, arms: 'phone', look: { ...WHO.rival.look, coat: ['#3b2b68', '#ffd67a', '#1a1340'] }, hair: 'bun' }, { x: 906, y: 896, h: 506, arms: 'pocket', look: { ...WHO.engineer.look, coat: ['#1c2662', '#ffd67a', '#0c1138'] }, hair: 'curl' },
];
function einfahrt6(ctx, t, s, { geld = 1, leute = 1, morgen = 0, ab = -999 } = {}) {
  const who = s.w('so who') - 0.1;
  const lamp = s2(lin(who, who + 0.6, t));
  const out = q4(lin(s.w('driveway') - 0.2, who + 0.9, t));
  const k = mix(1.1, 1, out);
  const m = markeAt(t, s);
  const glut = (1 - m.sink) * geld;
  scaled(ctx, -900 * (k - 1), -1000 * (k - 1), k, (c) => {
    c.drawImage(K.kerbe(), -100, -100);
    const LX = 1660;
    form(c, limb([[LX, 700], [LX, 150], [LX - 26, 96], [LX - 104, 88]], [11, 8, 7, 7], 40), '#0a0d2a', sh(LX - 20, 0, LX + 10, 0, '#ffcf8a', 0.5 * lamp));
    form(c, [[LX - 160, 82], [LX - 84, 82], [LX - 98, 108], [LX - 150, 108]], step('#1b2458', '#fff0c4', lamp));
    if (lamp > 0) {
      halo(c, LX - 124, 112, 300, '#ffd58a', 0.8 * lamp);
      form(c, [[LX - 150, 108], [LX - 98, 108], [2060, 1200], [-500, 1200]], rgba('#ffd9a0', 0.05 * lamp), sh(LX - 124, 90, 1000, 700, '#ffdf9c', 0.26 * lamp));
      halo(c, 860, 820, 900, '#e9b070', 0.42 * lamp, { flat: 0.26 });
    }
    const person = (p, i) => {
      const lit = 0.06 + 0.94 * lamp;
      K.steht(c, p.x, p.y, p.h, { dx: -0.6, dy: 0.1, a: 0.6 * lamp + 0.1 });
      const look = { l: 0, r: lit, t: t + i * 1.7 };
      if (p.side) personS(c, p.x, p.y, p.h, { look: p.look, hair: p.hair, flip: p.side < 0, arms: 'down', nod: -0.1, l: p.side > 0 ? 0 : lit, r: p.side > 0 ? lit : 0, t: t + i });
      else personF(c, p.x, p.y, p.h, { ...p, ...look, turn: p.back ? 0 : 0.2 * Math.sin(t * 0.6 + i), nod: p.arms === 'phone' ? -0.5 : 0 });
      if (lamp < 1) personDark(c, p, i, t, 1 - lamp);
    };
    if (leute) LEUTE3.filter((p) => p.back && p.x > ab).forEach(person);
    B.autoVorn(c, 556, 800, 700, { an: 0, innen: 0.55, spiegel: 0, t, lit: '#6a80c8' });
    if (glut > 0) halo(c, m.x, m.y + ROLL.r * (1 - m.liegt), 620, '#e9a04e', 0.34 * glut, { flat: 0.3 });
    if (leute) LEUTE3.filter((p) => !p.back && p.x > ab).forEach(person);
    pfuetzeMit(c, t, s, morgen);
    if (lamp < 1) form(c, poly(-200, -200, W + 500, H + 500), rgba('#060a28', 0.42 * (1 - lamp)));
    if (geld) {
      const wet = m.y + ROLL.r * (1 - m.liegt);
      if (m.liegt < 0.9) { c.save(); c.globalAlpha *= 0.2 * (1 - m.liegt); c.translate(0, wet + 6); c.scale(1, -0.36); c.translate(0, -wet); K.marke(c, m.x, m.y, ROLL.r, { rot: m.rot, glow: 0, text: 0 }); c.restore(); }
      if (m.sink < 1) {
        if (glut > 0) halo(c, m.x, m.y + 62 * m.sink, ROLL.r * 2.6, '#ffc870', 0.6 * glut);
        c.save();
        c.beginPath(); c.rect(-200, -200, 2400, 200 + (m.sink > 0 ? 868 + ROLL.r * 0.27 + 46 * (1 - s2(lin(0, 0.3, m.sink))) : 1100)); c.clip();
        K.marke(c, m.x, m.y + 62 * m.sink, ROLL.r * (1 - 0.12 * m.sink), { rot: m.rot, liegt: m.liegt, glow: 0 });
        c.restore();
        if (m.sink > 0) { form(c, K.pfuetzePts().filter(([, y]) => y > K.PFUETZE.y + 6), rgba('#1a2766', 0.62 * s2(m.sink) * (1 - s2(lin(0.6, 1, m.sink)))), sh(0, 940, 0, 880, '#0c1242', 0.4 * s2(lin(0, 0.4, m.sink)) * (1 - s2(lin(0.6, 1, m.sink))))); }
      }
      const hit = s.w('driveway') + 0.5;
      for (let i = 0; i < 4; i += 1) for (const from of [hit, s.w('wasted')]) { const u = lin(from + i * 0.16, from + 1.3 + i * 0.16, t); if (u > 0 && u < 1) { c.save(); c.globalAlpha *= 0.6 * (1 - u) * lin(0, 0.12, u); c.strokeStyle = '#c9d6ff'; c.lineWidth = 4 * (1 - u) + 1; c.beginPath(); c.ellipse(1290, 872, 130 + 240 * u, 34 + 46 * u, 0, 0, 7); c.stroke(); c.restore(); } }
    }
  });
  regen(ctx, t, { n: 24, long: 40, slant: 0.06, speed: 900, a: 0.12, seed: 61 });
}
const personDark = (c, p, i, t, a) => { // before the lamp comes on they are only a darker dark
  c.save(); c.globalAlpha *= a * 0.9;
  const look = flatLook('#0b1136');
  if (p.side) personS(c, p.x, p.y, p.h, { look, hair: p.hair, flip: p.side < 0, arms: 'down', nod: -0.1, t: t + i });
  else personF(c, p.x, p.y, p.h, { ...p, look, arms: p.arms === 'phone' ? 'carry' : p.arms, load: () => {}, t: t + i * 1.7 });
  c.restore();
};
const pfuetzeMit = (c, t, s, morgen) => K.pfuetze(c, t, { innen: (q) => { if (morgen > 0) form(q, ALL, rgba('#e9a58a', 0.7 * morgen)); } });
/** The token falls out of the tray, the camera goes down with it */
const markeFaellt = {
  k: 'fn', lead: 0.5, dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = folgt(s, '6.02', '6.04');
    fahrt(ctx, u, (c) => halle(c, t, s), (c) => einfahrt6(c, t, next, { geld: 0 }), [0, 1], schleier('#0a0c30', 240));
    const m = markeAt(t, next);
    const k = 1.1;
    const to = [m.x * k - 90, m.y * k - 100];
    const e = u;
    const drop = lin(0, 0.72, e);
    const [x, y] = [mix(K.FACH[0], to[0], s2(lin(0.04, 0.8, e))), mix(K.FACH[1] - 6, to[1], drop ** 1.7) - 90 * Math.sin(Math.PI * lin(0.72, 1, e)) * (1 - lin(0.72, 1, e))];
    return K.marke(ctx, x, y, mix(34, ROLL.r * k, s2(lin(0, 0.7, e))), { rot: mix(-2.6, m.rot, s2(e)), glow: s2(lin(0, 0.4, u)) * 1, a: lin(0, 0.06, u) });
  },
};

// ── 6.04 · New York at daybreak. Light: behind the gate ──
const TORX = 1262;
const himmel = () => art('s6 himmel', W + 200, H + 200, (c) => c.drawImage(plate(W + 200, H + 200, (x, y) => 0.12 + 0.86 * Math.exp(-((Math.hypot((x - 100 - TORX) * 0.6, y - 100 - 640) / 520) ** 1.4)), [[0, '#232a66'], [0.3, '#5a4f8c'], [0.55, '#b97a8e'], [0.78, '#f2b184'], [1, '#ffeab8']], { grain: 0.24, seed: 641 }), 0, 0));
/** [x, w, h, kind]: kind 1 = stepped with a spire, 2 = a slanted top, 3 = a water tank */
const FERN = [[-60, 150, 330, 0], [80, 110, 420, 2], [190, 150, 350, 3], [330, 130, 470, 0], [452, 170, 640, 1], [630, 120, 410, 2], [742, 150, 360, 0], [1500, 140, 390, 3], [1622, 160, 560, 1], [1790, 180, 420, 0]];
const NAH = [[-90, 230, 520, 3], [128, 170, 640, 0], [1536, 190, 500, 0], [1712, 260, 700, 2]];
const haeuser = (key, list, base, colours, windows) => art(`s6 haeuser ${key}`, W + 200, 1000, (c) => {
  const [fill, lit, dark, glas] = colours;
  c.translate(100, 1000 - 40);
  const random = prng(645);
  for (const [x, w, h, kind] of list) {
    const toward = x + w / 2 < TORX ? 1 : -1;
    const shade = [sh(toward > 0 ? x + w + 6 : x - 6, 0, x + w * 0.5, 0, lit, 0.75), sh(toward > 0 ? x - 6 : x + w + 6, 0, x + w * 0.6, 0, dark, 0.6)];
    if (kind === 1) {
      form(c, poly(x + w * 0.16, -h * 1.0, w * 0.68, h), fill, ...shade);
      form(c, [[x + w * 0.27, -h], [x + w * 0.31, -h - 60], [x + w * 0.42, -h - 60], [x + w * 0.46, -h - 110], [x + w * 0.54, -h - 110], [x + w * 0.58, -h - 60], [x + w * 0.69, -h - 60], [x + w * 0.73, -h]], fill, ...shade);
      form(c, limb([[x + w / 2, -h - 100], [x + w / 2, -h - 210]], [6, 2], 10), fill, ...shade);
      form(c, poly(x, -h * 0.66, w, h * 0.7), fill, ...shade);
    } else if (kind === 2) form(c, [[x, 40], [x, -h + 70], [x + w, -h], [x + w, 40]], fill, ...shade);
    else form(c, poly(x, -h, w, h + 40), fill, ...shade);
    if (kind === 3) { form(c, [[x + w * 0.3, -h - 26], [x + w * 0.62, -h - 26], [x + w * 0.62, -h - 84], [x + w * 0.46, -h - 116], [x + w * 0.3, -h - 84]], dark, ...shade); for (const q of [0.33, 0.58]) form(c, limb([[x + w * q, -h], [x + w * q, -h - 30]], [3, 3], 6), dark); }
    for (let yy = -h + 50; yy < -30; yy += windows) for (let xx = x + 16; xx < x + w - 24; xx += windows * 0.72) if (random() > 0.42 && (kind !== 1 || (yy > -h * 0.62 || (xx > x + w * 0.2 && xx < x + w * 0.74)))) form(c, poly(xx, yy, windows * 0.3, windows * 0.46), random() > 0.8 ? '#ffe2a0' : glas);
  }
}, 1);
const PLATZ = 804;
const stadttor = (c, t, s) => {
  const sign = s2(lin(s.a + 0.1, s.a + 0.6, t));
  for (const side of [-1, 1]) {
    const x = TORX + side * 224;
    for (let i = 0; i < 3; i += 1) {
      const y = PLATZ - 150 * (i + 1);
      form(c, poly(x - 74, y, 148, 152), '#4a3f7a', sh(x - side * 80, 0, x - side * 10, 0, '#ffd9a0', 0.85), sh(x + side * 84, 0, x + side * 10, 0, '#231c50', 0.8));
      form(c, poly(x - 74, y + 144, 148, 8), '#231c50');
      type(c, '§', x + 3, y + 114, { size: 142, align: 'center', color: '#231c50' });
      type(c, '§', x, y + 111, { size: 142, align: 'center', color: '#ffe2a0' });
    }
    form(c, poly(x - 92, PLATZ - 16, 184, 26), '#33296a', sh(0, PLATZ - 18, 0, PLATZ + 8, '#ffcf9a', 0.5));
  }
  form(c, [[TORX - 330, 262], [TORX + 330, 262], [TORX + 306, 358], [TORX - 306, 358]], '#4a3f7a', sh(0, 366, 0, 300, '#ffcf9a', 0.8), sh(0, 256, 0, 290, '#2a2258', 0.7));
  form(c, [[TORX - 350, 240], [TORX + 350, 240], [TORX + 336, 266], [TORX - 336, 266]], '#5a4c8c', sh(TORX - 360, 0, TORX, 0, '#ffd9a0', 0.4));
  type(c, 'JANUARY 2027', TORX, 340, { size: 86, align: 'center', color: '#fff3cf', a: sign, sp: 2 });
};
const LABS = [[0, 440, 0], [1, 474, -300], [2, 430, -590]]; // look, height, place in the queue
function newyork(ctx, t, s, { tilt = 0, tuerme = 1 } = {}) {
  const report = s.w('report');
  const cam = { x: mix(-30, 24, lin(s.a - 0.6, s.b, t)), y: 0, z: mix(1.02, 1.06, s2(lin(s.a, s.b, t))) };
  const city = (c, a = 1) => {
    layer(c, cam, 0.25, (q) => q.drawImage(himmel(), -100, -100));
    layer(c, cam, 0.4, (q) => { halo(q, TORX, 640, 520, '#ffe9b0', 0.6); q.drawImage(haeuser('fern', FERN, 0, ['#a0708e', '#ffcf9c', '#6a5490', '#c98f94'], 34), -100, PLATZ - 60 - 960); });
    layer(c, cam, 0.7, (q) => q.drawImage(haeuser('nah', NAH, 0, ['#3f3a78', '#f2b184', '#1d1d52', '#5f5596'], 46), -100, PLATZ - 6 - 960));
  };
  city(ctx);
  layer(ctx, cam, 1, (c) => {
    // the wet square, everything stands on its head in it
    form(c, poly(-120, PLATZ - 4, W + 240, 1100), '#5a4a84');
    c.save();
    c.beginPath(); c.rect(-120, PLATZ - 4, W + 240, 1100); c.clip();
    c.save(); c.translate(0, 2 * PLATZ - 4); c.scale(1, -1); c.globalAlpha *= 0.62; c.drawImage(himmel(), -100, -100 + 0); c.drawImage(haeuser('fern', FERN, 0, ['#a0708e', '#ffcf9c', '#6a5490', '#c98f94'], 34), -100, PLATZ - 60 - 960); c.drawImage(haeuser('nah', NAH, 0, ['#3f3a78', '#f2b184', '#1d1d52', '#5f5596'], 46), -100, PLATZ - 6 - 960); c.restore();
    form(c, poly(-120, PLATZ - 4, W + 240, 1100), null, sh(0, H + 160, 0, PLATZ + 60, '#231c50', 0.85), sh(0, PLATZ - 6, 0, PLATZ + 20, '#ffd9a8', 0.35));
    ringe(c, t, { n: 14, area: [0, PLATZ + 40, W, 220], r: 60, a: 0.3, colour: '#ffe2c0' });
    c.restore();
    form(c, [[TORX - 150, PLATZ], [TORX + 150, PLATZ], [TORX - 480, H + 660], [TORX - 1900, H + 660]], rgba('#ffe2a8', 0.22), sh(TORX, PLATZ, TORX - 300, H, '#fff0c4', 0.55));
    // the light in the gate
    halo(c, TORX, 640, 330, '#fff3cf', 0.75);
    stadttor(c, t, s);
    if (!tuerme) return;
    const go = (from, to) => s2(lin(from, to, t)) ;
    const way = 90 * lin(s.a - 0.5, s.a + 1.2, t) + 470 * go(report - 0.75, s.w('accidents') + 0.7);
    [...LABS].reverse().forEach(([nr, h, place]) => {
      const x = 700 + place + way * (place ? 0.86 : 1);
      const moving = Math.max(lin(s.a - 0.5, s.a - 0.2, t) * (1 - lin(s.a + 0.8, s.a + 1.2, t)), lin(report - 0.75, report - 0.3, t) * (1 - lin(s.w('accidents') + 0.2, s.w('accidents') + 0.7, t)));
      const feet = PLATZ + 60 + nr * 14;
      form(c, (q) => blob(q, [[x - 0.2 * h, feet - 6], [x + 0.2 * h, feet - 6], [x + 0.1 * h, feet + 20], [x - 0.7 * h, feet + 120], [x - 1.0 * h, feet + 110]]), rgba('#231c50', 0.6));
      K.labturm(c, x, feet, h, {
        nr, t, ph: x / (0.42 * h), amp: 0.9 * moving, lean: 0.015 * Math.sin(t * 1.4 + nr), seite: 1,
        vor: (q) => {
          const up = nr === 0 ? s2(lin(s.w('accidents') - 0.35, s.w('accidents') + 0.15, t)) : 0;
          const [ax, ay] = [mix(20, 150, up), mix(-330, -430, up)];
          K.akte(q, ax, ay, 330, { rot: mix(-0.05, 0.04, up) + 0.02 * Math.sin(t * 3 + nr) * moving });
          const look = { coat: K.LABFARBE[nr], skin: ['#efe0c4', '#fffaf0', '#a08a98'] };
          K.arm(q, look, [[200, -560], [mix(272, 330, up), -420 + 0 * up], [ax + 176, ay + 90]], { l: 0.2, r: 1, wide: 0.95 });
          K.arm(q, look, [[-200, -560], [-268, -390], [ax - 170, ay + 130]], { l: 0.25, r: 0.4, wide: 0.95 });
        },
      });
    });
  });
}
/** Down into the puddle: it grows, the mirrored city in it becomes the city */
const pfuetzeWirdStadt = {
  k: 'fn', lead: 0.55, dur: 1.45,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const e = q4(u);
    const z = Math.exp(mix(0, Math.log(4.6), e));
    ctx.save();
    ctx.translate(K.PFUETZE.x * (1 - z) * 1 + (960 - K.PFUETZE.x) * e, K.PFUETZE.y * (1 - z) + (620 - K.PFUETZE.y) * e);
    ctx.scale(z, z);
    if (u < 0.62) einfahrt6(ctx, t, s, { morgen: s2(lin(0, 0.3, u)), ab: K.PFUETZE.x - (960 + 330 * z) / z });
    ctx.restore();
    const small = K.pfuetzePts(1, 120);
    const big = even([[-900, -700], [960, -1300], [2800, -700], [3300, 540], [2700, 1900], [960, 2400], [-800, 1900], [-1300, 540]], 120);
    const [cx, cy] = [960 * e + K.PFUETZE.x * (1 - e), mix(K.PFUETZE.y, 620, e)];
    const grown = small.map(([x, y]) => [cx + (x - K.PFUETZE.x) * z, cy + (y - K.PFUETZE.y) * z]);
    const pts = morph(grown, big, s2(lin(0.35, 1, u)));
    ctx.save();
    ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.clip();
    ctx.globalAlpha *= s2(lin(0.04, 0.34, u));
    const off = -(1 - q4(lin(0.15, 1, u))) * 520; // first only what the wet ground mirrors, then the camera looks up
    ctx.translate(0, off);
    after(ctx);
    ctx.restore();
    ctx.save(); ctx.globalAlpha *= 0.6 * Math.sin(Math.PI * lin(0, 0.8, u)); ctx.strokeStyle = '#ffe2c8'; ctx.lineWidth = 4; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.stroke(); ctx.restore();
    return undefined;
  },
};

// ── 6.05 · down on the ground, past the gate. Light: low sun ──
const GRUND = 790;
const ameisengrund = () => art('s6 ameisengrund', W + 1300, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 1300, GRUND + 110, (x, y) => 0.14 + 0.84 * Math.exp(-((Math.hypot((x - 1300) * 0.5, y - 860) / 560) ** 1.4)), [[0, '#2f2c6a'], [0.35, '#8a6190'], [0.65, '#e9a081'], [1, '#ffe9b4']], { grain: 0.24, seed: 651 }), -100, -100);
  // far towers, out of focus because we lie on the ground
  for (const [x, w, h] of [[40, 160, 420], [260, 120, 560], [1010, 130, 330], [1500, 170, 480], [1720, 120, 380], [2050, 200, 560]]) form(c, poly(x, GRUND - h, w, h), rgba('#a77590', 0.75), sh(1300 > x ? x + w : x, 0, x + w / 2, 0, '#ffd2a0', 0.6));
  c.drawImage(plate(W + 1300, H + 100 - GRUND, (x, y) => 0.12 + 0.7 * Math.exp(-((Math.hypot((x - 1300) * 0.45, y * 1.9) / 520) ** 1.4)), [[0, '#231c50'], [0.45, '#6a4a7c'], [1, '#f6c48c']], { grain: 0.34, seed: 652 }), -100, GRUND);
  // the foot of the gate, high as a house
  const x = 820;
  form(c, poly(x, -100, 470, GRUND + 60), '#4a3f7a', sh(x + 490, 0, x + 180, 0, '#ffd9a0', 0.85), sh(x - 20, 0, x + 200, 0, '#231c50', 0.8));
  type(c, '§', x + 245, 520, { size: 620, align: 'center', color: '#231c50' });
  type(c, '§', x + 235, 510, { size: 620, align: 'center', color: '#ffe2a0' });
  form(c, poly(x - 60, GRUND - 90, 590, 130), '#5a4c8c', sh(x + 560, 0, x + 260, 0, '#ffe2b0', 0.85), sh(0, GRUND + 50, 0, GRUND - 40, '#231c50', 0.8));
  form(c, poly(x - 60, GRUND + 40, 590, 14), rgba('#1b1548', 0.7));
});
/** The black file and the shoe of the lab that carries it, seen by an ant */
const riesig = () => art('s6 riesig', 760, H + 200, (c) => {
  c.translate(100, 100);
  form(c, (q) => blob(q, [[-100, GRUND + 60, 1], [-100, 620], [30, 560], [210, 600], [330, 700], [400, GRUND + 20], [392, GRUND + 60, 1]]), '#0d0e2a', sh(420, 640, 160, 700, '#ffcf9a', 0.75), sh(0, GRUND + 70, 0, GRUND - 40, '#05061c', 0.7));
  form(c, (q) => blob(q, [[-100, GRUND + 66, 1], [-100, GRUND + 30, 1], [398, GRUND + 30, 1], [410, GRUND + 66, 1]]), '#4a3f7a', sh(420, 0, 200, 0, '#ffd9a0', 0.8));
  form(c, poly(-100, -100, 300, 720), '#141c4e', sh(220, 0, 20, 0, '#6a7ab8', 0.8));
});
/** Towards the black file of the first lab, until it is as high as a house and its corner stands beside an ant */
const zurAkte = { k: 'fn', lead: 0.45, dur: 1.2, fn(ctx, u, before, after, t, s) {
  const c1 = { x: mix(-30, 24, lin(s.a - 0.6, s.b, t)), z: mix(1.02, 1.06, s2(lin(s.a, s.b, t))) };
  const p1 = [W / 2 + (700 + 90 + 470 + 150 * 0.44 - W / 2 - c1.x) * c1.z, H / 2 + (PLATZ + 60 - 560 * 0.44 - H / 2) * c1.z];
  const next = folgt(s, '6.05', '6.06');
  const c2 = grundkamera(t, next);
  const p2 = [W / 2 + (480 - W / 2 - c2.x) * c2.z, H / 2 + (330 - H / 2) * c2.z];
  const [w1, w2] = [330 * 0.44 * c1.z, 640 * c2.z];
  const R = (p, w) => [p[0] - w / 2, p[1] - w * 0.65, w, w * 1.3];
  durch(ctx, u, before, after, R(p1, w1), R(p2, w2), R([p2[0], p2[1]], w2 * 1.04), { mid: 0.62, soft: 0.07, p: 1.9 });
} };
const ameiseX = (t, s) => mix(420, 1560, lin(s.a - 0.2, s.r('6.06') - 1.55, t) ** 0.95);
const grundkamera = (t, s) => ({ x: mix(0, 640, s2(lin(s.a + 0.75, s.r('6.06') - 0.9, t))), y: 0, z: 1.02 });
const TRAG = { long: 330, w: 470 };
function ameisenweg(ctx, t, s, { zettel = 1 } = {}) {
  const cam = grundkamera(t, s);
  layer(ctx, cam, 1, (c) => {
    c.drawImage(ameisengrund(), -100, -100);
    halo(c, 1330, 640, 460, '#fff0c0', 0.55);
    c.drawImage(riesig(), -140, -100);
    c.save(); c.translate(420, 0); K.akte(c, 60, 330, 640, { rot: -0.08 }); c.restore();
    const x = ameiseX(t, s);
    const ph = x / 230;
    const g = GRUND + 118;
    form(c, (q) => q.ellipse(x - 90, g + 4, 230, 14, 0, 0, 7), rgba('#1b1548', 0.6));
    K.ameise(c, x, g, TRAG.long, { ph, traegt: zettel ? (q) => K.schnipsel(q, 30, -300, 1424, { rot: 0 }) : null });
  });
}
const zettelOrt = (t, s) => { const cam = grundkamera(t, s); const x = ameiseX(t, s); return [W / 2 + (x + 10 - W / 2 - cam.x) * cam.z, H / 2 + (GRUND + 118 - 208 - H / 2) * cam.z]; };

// ── 6.06 · in the car, from the back seat. Light: the glove box ──
const BOX = [1120, 566, 470, 176];
const klappeZu = (t, s) => { const [zu, auf] = [s.w('the car') + 0.05, s.w("doesn't have to") - 0.05]; return s2(lin(zu, zu + 0.32, t)) * (1 - at(t, auf, 0.55, (v) => 1 - (1 - clamp(v)) ** 3 * Math.cos(5 * v))); };
const wagen = () => art('s6 wagen', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  // through the windscreen: the house, asleep
  c.drawImage(plate(W + 200, 640, (x, y) => 0.1 + 0.34 * Math.exp(-(((y - 520) / 260) ** 2)), [[0, '#0a0f34'], [0.5, '#1b2560'], [1, '#42539a']], { grain: 0.26, seed: 661 }), -100, -100);
  form(c, [[560, 200], [1180, 200], [1240, 270], [500, 270]], '#0e1540');
  form(c, poly(540, 266, 660, 260), '#1b265c', sh(1210, 0, 900, 0, '#41549c', 0.5));
  form(c, poly(600, 320, 130, 96), '#0c1138'); form(c, poly(1010, 330, 100, 190), '#0c1138');
  form(c, limb([[1500, 520], [1500, 60]], [7, 6], 12), '#0c1138'); form(c, poly(1440, 50, 70, 16), '#0c1138');
});
const wagenVorn = () => art('s6 wagen vorn', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  form(c, (q) => { q.rect(-100, -100, W + 200, H + 200); q.moveTo(150, 520); q.quadraticCurveTo(960, 470, 1810, 520); q.lineTo(1660, 90); q.quadraticCurveTo(960, 40, 300, 90); q.closePath(); }, '#0b0f33', sh(960, 540, 960, 380, '#2a3670', 0.5), sh(0, -60, 0, 120, '#1f2a62', 0.4));
  // dashboard
  form(c, (q) => blob(q, [[-100, 560, 1], [120, 512], [520, 494], [960, 488], [1500, 498], [1840, 520], [2020, 560, 1], [2020, 1180, 1], [-100, 1180, 1]]), '#161d50', sh(0, 480, 0, 560, '#5a6cb0', 0.55), sh(0, 1100, 0, 740, '#070a24', 0.85));
  form(c, limb([[830, 96], [830, 128]], [6, 6], 6), '#0b0f33');
  form(c, rrPts(742, 122, 200, 62, 26, 60), '#0a0d2c', sh(740, 0, 860, 0, '#4a5ca4', 0.5));
});
function imAuto(ctx, t, s, { zettel = 1 } = {}) {
  const zu = klappeZu(t, s);
  const auf = s.w("doesn't have to") - 0.05;
  const licht = s2(lin(auf, auf + 0.5, t));
  const push = s2(lin(s.a, s.b + 0.6, t));
  const k = 1.02 + 0.05 * push;
  scaled(ctx, -1355 * (k - 1), -650 * (k - 1), k, (c) => {
    c.drawImage(wagen(), -100, -100);
    regen(c, t, { n: 40, long: 34, slant: 0.05, speed: 700, a: 0.25, box: [140, 60, 1700, 480], seed: 66 });
    c.drawImage(wagenVorn(), -100, -100);
    if (licht > 0) { halo(c, 1355, 650, 980, '#ffc06a', 0.7 * licht); form(c, (q) => { q.moveTo(150, 520); q.lineTo(300, 90); q.quadraticCurveTo(960, 40, 1660, 90); q.lineTo(1810, 520); q.lineTo(1840, 540); q.lineTo(1700, 60); q.lineTo(260, 60); q.lineTo(120, 540); q.closePath(); }, rgba('#ffcf8a', 0.35 * licht)); }
    // the glove box: a hole, its lid hangs from the lower edge
    const [x, y, w, h] = BOX;
    form(c, rrPts(x - 14, y - 14, w + 28, h + 28, 20, 60), '#0a0d2c', sh(0, y + h + 20, 0, y, '#5a6cb0', 0.3));
    form(c, rrPts(x, y, w, h, 12, 60), step('#04061a', '#ffd58a', licht), licht > 0.03 && orb(x + w / 2, y + h * 0.55, w * 0.55, '#fffbe2', 0.95 * licht), sh(0, y - 6, 0, y + 40, '#05061c', 0.7 * (1 - 0.4 * licht)));
    if (zettel) { // the slip slides in
      const inn = s2(lin(s.r('6.05') + 3.05, s.w('the car') + 0.02, t));
      c.save(); c.beginPath(); c.rect(x - 700, y - 400, w + 700 + 0, h + 400 - 4); c.clip();
      K.schnipsel(c, x + w / 2 - mix(0, 0, inn), mix(y - 60, y + 92, inn), mix(520, 400, inn), { rot: mix(0.0, -0.05, inn), l: 0.4 + 0.5 * licht });
      c.restore();
    }
    const open = 1 - zu; // lid: 1 = hangs down, 0 = shut
    const yy = y + h;
    const tall = open > 0.5 ? mix(0, 118, (open - 0.5) * 2) : -mix(h + 6, 0, open * 2);
    if (Math.abs(tall) > 2) {
      form(c, [[x - 4, yy], [x + w + 4, yy], [x + w + (tall > 0 ? 22 : 4), yy + tall], [x - (tall > 0 ? 22 : 4), yy + tall]], '#222c68', tall > 0 ? sh(0, yy - 4, 0, yy + 90, '#ffcf8a', 0.25 + 0.7 * licht) : sh(0, yy + tall - 4, 0, yy + tall + 60, '#6a7cc0', 0.5));
      if (tall < 0) form(c, rrPts(x + w / 2 - 44, yy + tall * 0.82, 88, 20 * Math.min(1, -tall / 100), 8, 30), '#0a0d2c', sh(0, yy + tall * 0.82, 0, yy + tall * 0.82 + 18, '#8fa2dc', 0.5));
    }
    // steering wheel and he, from behind
    const look = licht > 0.01 || t > auf ? WHO.engineer.look : WHO.engineer.look;
    personF(c, 470, 1500, 1330, { ...WHO.engineer, look, t, back: 1, arms: 'down', turn: 0.9, away: mix(1, 0.45, s2(lin(auf + 0.1, auf + 0.7, t))), nod: -0.25, l: 0.12, r: 0.25 + 0.75 * licht });
    // seats
    for (const [sx, a] of [[470, 0.35], [1420, 0.6]]) {
      form(c, (q) => blob(q, [[sx - 330, 1260], [sx - 320, 960], [sx - 250, 840], [sx, 812], [sx + 250, 840], [sx + 320, 960], [sx + 330, 1260]]), '#10164a', sh(0, 800, 0, 900, '#4a5ca4', a * (1 - licht)), sh(0, 800, 0, 900, '#ffbf74', (a + 0.3) * licht), sh(sx - 340, 0, sx - 180, 0, '#070a24', 0.6));
    }
  });
}
/** The slip stays where it is, the ant's road goes and the car comes */
const zettelInsAuto = {
  k: 'fn', lead: 0.35, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = { ...folgt(s, '6.06', '6.07'), a: s.r('6.06') - PRE };
    fahrt(ctx, u, (c) => ameisenweg(c, t, s, { zettel: 0 }), (c) => imAuto(c, t, next, { zettel: 0 }), [1, 0], (c, x) => { // the dark flank of the car
      form(c, [[x - 60, -40], [x + 90, -40], [x + 60, H + 40], [x - 90, H + 40]], '#080b28', sh(x - 90, 0, x - 20, 0, '#e9a081', 0.5 * (1 - u)));
    });
    const k = 1.02;
    const [ax, ay] = zettelOrt(t, s);
    const e = s2(lin(0.05, 0.95, u));
    const to = [(BOX[0] + BOX[2] / 2) * k - 1355 * (k - 1), (BOX[1] - 60) * k - 650 * (k - 1)];
    return K.schnipsel(ctx, mix(ax, to[0], e), mix(ay, to[1], e) - 40 * Math.sin(Math.PI * e), mix(TRAG.w, 520 * k, e));
  },
};
const PRE = 1.75;

/** Match in two moves: rectangle A of the old picture grows to M, there rectangle Bx of the new one takes over and settles. [x, y, w, h] */
function durch(ctx, u, before, after, A, Bx, M, { mid = 0.5, soft: wide = 0.12, blitz = null, p = 2.2 } = {}) {
  const geo = (R, S, k) => { const w = Math.exp(mix(Math.log(R[2]), Math.log(S[2]), k)); const g = Math.abs(S[2] - R[2]) < 1 ? k : (w - R[2]) / (S[2] - R[2]); return [mix(R[0] + R[2] / 2, S[0] + S[2] / 2, g), mix(R[1] + R[3] / 2, S[1] + S[3] / 2, g), Math.sqrt(w * Math.exp(mix(Math.log(R[3]), Math.log(S[3]), k)))]; };
  const [cx, cy, size] = u < mid ? geo(A, M, (u / mid) ** p) : geo(M, Bx, 1 - (1 - (u - mid) / (1 - mid)) ** 3);
  const over = s2(lin(mid - wide, mid + wide, u));
  const put = (draw, R, a) => { if (a < 0.004) return; const z = size / Math.sqrt(R[2] * R[3]); ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx - (R[0] + R[2] / 2) * z, cy - (R[1] + R[3] / 2) * z); ctx.scale(z, z); draw(ctx); ctx.restore(); };
  if (over < 1) put(before, A, 1);
  put(after, Bx, over);
  if (blitz) { const a = 1 - Math.abs(u - mid) / (wide * 2.4); if (a > 0) { veil(ctx, blitz, 0.62 * s2(clamp(a))); } }
}

// ── 6.07 · one edge of a bed for two. Light: the lamp on the night table ──
const NACHTLAMPE = [330, 452];
const PAAR = { captain: [788, 948], neu: [1184, 948], h: 790 };
const hotel7 = () => art('s6 hotel', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => 0.07 + 0.84 * Math.exp(-((Math.hypot((x - 100 - NACHTLAMPE[0]) * 0.62, y - 100 - NACHTLAMPE[1]) / 520) ** 1.35)), [[0, '#0a0d2e'], [0.25, '#251f52'], [0.5, '#6d4a68'], [0.76, '#c98a62'], [1, '#ffdc9c']], { grain: 0.28, seed: 671 }), -100, -100);
  form(c, rrPts(150, 120, 300, 190, 8, 40), '#3a2a4c', sh(150, 320, 300, 200, '#d9955f', 0.6)); // a picture of a hill
  form(c, (q) => blob(q, [[172, 288, 1], [172, 240], [260, 190], [330, 236], [428, 214], [428, 288, 1]]), '#7a5a74', sh(0, 300, 0, 200, '#ffd08a', 0.5));
});
const bettVorn = () => art('s6 bett', W + 200, 700, (c) => {
  c.translate(100, 40);
  form(c, (q) => blob(q, [[-100, 40, 1], [300, 16], [780, 44], [960, 30], [1190, 46], [1640, 14], [2020, 34, 1], [2020, 660, 1], [-100, 660, 1]]), '#4a4a86', sh(NACHTLAMPE[0] - 200, 0, 1500, 260, '#ffd9a0', 0.7), sh(0, 640, 0, 150, '#0d1038', 0.9));
  for (const [y0, lift, a] of [[150, 34, 0.34], [300, 50, 0.3]]) form(c, (q) => blob(q, [[-100, y0], [420, y0 - lift], [960, y0 + 22], [1500, y0 - lift * 0.6], [2020, y0 + 16], [2020, y0 + 40], [1480, y0 + 6], [960, y0 + 58], [420, y0 + 14], [-100, y0 + 30]]), rgba('#1a1c50', a), sh(300, y0 - 40, 900, y0 + 40, '#e0a878', 0.2));
  form(c, (q) => blob(q, [[1560, 40], [1590, -20], [1700, -30], [1960, 0], [2020, 60], [1800, 90]]), '#6d6aa4', sh(1500, 0, 1800, 40, '#ffd9a0', 0.6), sh(0, 100, 0, 20, '#1a1c50', 0.7));
});
const strafzettel = (t, s) => [0, 1, 2].map((i) => [s.w('no penalty') - 0.12 + i * 0.3, [-1, 1, 1][i], i]);
function bettkante(ctx, t, s) {
  const give = s.w('somebody to tell') - 0.3;
  const push = s2(lin(s.a - 0.4, s.b + 0.4, t));
  const k = 1.01 + 0.085 * push;
  scaled(ctx, -990 * (k - 1), -420 * (k - 1), k, (c) => {
    c.drawImage(hotel7(), -100, -100);
    B.regenfenster(c, t, 1420, 130, 340, 420, { seed: 9 });
    form(c, (q) => blob(q, [[1330, 70], [1400, 70], [1396, 400], [1424, 800], [1310, 800], [1334, 400]]), '#5a3a5c', sh(1310, 0, 1390, 0, '#f0b070', 0.6), sh(1430, 0, 1380, 0, '#141440', 0.6));
    form(c, (q) => blob(q, [[1780, 70], [1900, 70], [1930, 800], [1766, 800], [1792, 400]]), '#33264e', sh(1770, 0, 1830, 0, '#a86f68', 0.5));
    K.nachttisch(c, ...NACHTLAMPE);
    const over = at(t, give, 0.9, (v) => 1 - (1 - clamp(v)) ** 3 * Math.cos(4.4 * v));
    const ux = mix(650, 986, over);
    const uy = 66 - 26 * Math.sin(Math.PI * lin(give, give + 0.6, t));
    const r = 480;
    const tip = 0.055 * Math.sin(Math.PI * lin(give, give + 0.8, t)) + osc(t, 0.006, 0.35);
    const grab = [ux + tip * 60, 620];
    // slips with PENALTY slide off it
    for (const [when, side, i] of strafzettel(t, s)) {
      const u = lin(when, when + 1.25, t);
      if (u <= 0 || u >= 1) continue;
      const slide = clamp(u / 0.62);
      const f = side * mix(0.12, 1.04, slide ** 1.7);
      const fall = Math.max(0, u - 0.62) / 0.38;
      const px = ux + f * r + side * 120 * fall;
      K.wortzettel(c, 'PENALTY', px, uy + B.dach(Math.min(Math.abs(f), 0.98) * r, r) - 34 + 640 * fall ** 1.8 - (u < 0.22 ? (1 - u / 0.22) ** 1.4 * 240 : 0), 210, { rot: side * Math.min(1.1, 0.1 + 0.85 * slide ** 1.6 + 0.8 * fall) + 0.1 * i, h: 70 });
    }
    c.save(); c.translate(grab[0], grab[1]); c.rotate(tip); c.translate(-grab[0], -grab[1]);
    B.schirm(c, ux, uy, r, { t, stock: 1.2, text: [['HONEST', 'MISTAKE'], ['NOTHING', 'CRASHED'], ['TELL ON', 'YOURSELF']], l: 1 });
    c.restore();
    form(c, (q) => { q.moveTo(ux - r, uy + 300); q.lineTo(ux + r, uy + 300); q.lineTo(1560, 800); q.lineTo(560, 800); q.closePath(); }, rgba('#0d1038', 0.18)); // its shade
    const two = s2(lin(give + 0.35, give + 0.95, t));
    const sitz = (x, y, who, side, more, arms) => {
      personF(c, x, y, PAAR.h, { ...who, t: t + x, back: 1, sit: 1, arms: 'none', ...more });
      scaled(c, x, y - 0 * side, PAAR.h / 1000, (q) => arms(q));
    };
    const sy = -752 + 214;
    const [cx, cy] = PAAR.captain; const [nx, ny] = PAAR.neu; const u1 = PAAR.h / 1000;
    const local = (x, y, px) => [(px - x) / u1, (grab[1] - y) / u1];
    sitz(cx, cy, { ...WHO.captain, look: WHO.captain.look }, 1, { l: 1, r: 0.15, away: mix(1, 0.35, s2(lin(s.a + 0.2, s.a + 0.7, t))), turn: 0.9, nod: 0.1 }, (q) => {
      K.arm(q, WHO.captain.look, [[-96, sy], [-150, sy + 180], [-120, sy + 330]], { l: 1, r: 0 });
      const w = local(cx, cy, grab[0] - 8);
      K.arm(q, WHO.captain.look, [[96, sy], [mix(96, w[0], 0.55) + 30, w[1] + 120], w], { l: 0.25, r: 0.2 });
    });
    sitz(nx, ny, WHO.engineer, -1, { l: 0.85, r: 0.1, away: mix(1, 0.4, two), turn: -0.9, nod: mix(-0.6, 0.15, two) }, (q) => {
      K.arm(q, WHO.engineer.look, [[96, sy], [150, sy + 180], [110, sy + 330]], { l: 0.2, r: 0.1 });
      const w = local(nx, ny, grab[0] + 8);
      const to = [mix(-100, w[0], two), mix(sy + 330, w[1] + 52, two)];
      K.arm(q, WHO.engineer.look, [[-96, sy], [mix(-150, (w[0] - 96) / 2 - 20, two), mix(sy + 180, w[1] + 150, two)], to], { l: 1, r: 0 });
    });
    c.drawImage(bettVorn(), -100, 700);
    B.muetze(c, 1590, 752, 220, { rot: -0.08, lit: '#ffe0a8', a: 0.7 });
  });
}
const kastenWirdLampe = { k: 'fn', lead: 0.4, dur: 1.1, fn(ctx, u, before, after) { durch(ctx, u, before, after, [1120, 566, 470, 176], [230, 380, 200, 146], [560, 330, 900, 420], { blitz: '#ffd58a', mid: 0.45, soft: 0.09 }); } };

// ── 6.08, 6.09 · the city before and after sunrise. Light: first only its windows, then the sun ──
const REIHE = [[-160, 390, 640], [236, 250, 716], [492, 300, 590], [798, 230, 672], [1034, 330, 548], [1370, 250, 636], [1626, 310, 572], [1942, 262, 676]];
const LAB9 = { x: 2230, w: 860, dy: 227 };
const LZ = LAB9.w / 960;
const LUKE = [LAB9.x + 520 * LZ, 470 * LZ + LAB9.dy];
const BODEN9 = 640 * LZ + LAB9.dy + 54;
const fensterOrte = () => memo('s6 fenster', () => { const random = prng(690); return REIHE.flatMap(([x, w, top], b) => { const n = Math.floor((w - 40) / 62); const pad = (w - n * 62 + 22) / 2; return Array.from({ length: n * 6 }, (_, i) => ({ b, x: x + pad + (i % n) * 62, y: top + 44 + Math.floor(i / n) * 82, when: random(), early: random() > 0.93 })); }); });
const himmel9 = (wann) => art(`s6 himmel9 ${wann}`, W + 200, H + 200, (c) => c.drawImage(wann === 'nacht'
  ? plate(W + 200, H + 200, (x, y) => 0.08 + 0.34 * Math.exp(-(((y - 900) / 420) ** 2)), [[0, '#070a26'], [0.5, '#1b2560'], [1, '#4a5aa0']], { grain: 0.26, seed: 691 })
  : plate(W + 200, H + 200, (x, y) => 0.1 + 0.88 * Math.exp(-((Math.hypot((x - 660) * 0.55, y - 780) / 560) ** 1.3)), [[0, '#5a4a92'], [0.3, '#a9688e'], [0.55, '#ee9a78'], [0.78, '#ffcd8a'], [1, '#fff0c4']], { grain: 0.24, seed: 692 }), 0, 0));
const fernstadt = () => art('s6 fernstadt', 3000, 900, (c) => {
  c.translate(100, 860);
  const random = prng(693);
  for (let x = -100; x < 2860;) { const w = 90 + random() * 130; const h = 260 + random() * 420; const cut = random(); form(c, cut > 0.7 ? [[x, 40], [x, -h + 60], [x + w, -h], [x + w, 40]] : cut > 0.5 ? [[x, 40], [x, -h], [x + w * 0.3, -h], [x + w * 0.38, -h - 60], [x + w * 0.62, -h - 60], [x + w * 0.7, -h], [x + w, -h], [x + w, 40]] : poly(x, -h, w, h + 40), '#8a5a8c', sh(0, -h - 60, 0, -h + 190, '#ffc08a', 0.65), sh(0, 40, 0, -230, '#4a3a7c', 0.7)); x += w + 8 + random() * 26; }
}, 1);
const nahstadt = () => art('s6 nahstadt', 2460, 800, (c) => {
  c.translate(200, -300);
  REIHE.forEach(([x, w, top], b) => {
    form(c, poly(x, top, w, 1200 - top), ['#33296a', '#3d3078', '#2d2862'][b % 3], sh(x + w / 2, top - 10, x + w / 2, top + 150, '#c96f78', 0.5), sh(x - 10, 0, x + w * 0.5, 0, '#17143f', 0.75));
    form(c, poly(x - 8, top - 12, w + 16, 16), '#5a427e', sh(0, top - 16, 0, top + 8, '#ffd09a', 0.9));
    if (b % 3 === 1) { const m = x + w * 0.74; form(c, [[m - 34, top - 40], [m + 34, top - 40], [m + 34, top - 104], [m, top - 136], [m - 34, top - 104]], '#2d2862', sh(m + 40, 0, m - 20, 0, '#ffb98a', 0.6)); for (const q of [-24, 24]) form(c, limb([[m + q, top - 40], [m + q, top - 8]], [4, 4], 6), '#17143f'); }
    if (b % 3 === 0) form(c, poly(x + w * 0.16, top - 62, 40, 54), '#2d2862', sh(x + w * 0.16 + 46, 0, x + w * 0.16, 0, '#ffb98a', 0.6));
  });
  for (const f of fensterOrte()) form(c, poly(f.x, f.y, 40, 54), '#141140', sh(f.x, f.y + 60, f.x + 40, f.y, '#5a4a92', 0.4));
}, 1);
const nahNacht = () => art('s6 nahstadt nacht', 2460, 800, (c) => { c.drawImage(nahstadt(), 0, 0, 2460, 800); c.globalCompositeOperation = 'source-atop'; c.fillStyle = '#0a0e38'; c.fillRect(0, 0, 2460, 800); }, 1);
const dachY = (x) => {
  const i = REIHE.findIndex(([a, w]) => x < a + w + 3);
  if (i < 0) return x > LAB9.x + 60 ? BODEN9 : mix(REIHE.at(-1)[2] - 12, BODEN9, s2(lin(2204, LAB9.x + 60, x))) - 60 * Math.sin(Math.PI * lin(2204, LAB9.x + 60, x));
  const y = REIHE[i][2] - 12;
  for (const [e, a, b] of [[REIHE[i][0], REIHE[i - 1]?.[2] ?? REIHE[i][2], REIHE[i][2]], [REIHE[i][0] + REIHE[i][1], REIHE[i][2], REIHE[i + 1]?.[2] ?? REIHE[i][2]]]) {
    const u = lin(e - 74, e + 74, x);
    if (u > 0 && u < 1) return mix(a, b, s2(u)) - 12 - 92 * Math.sin(Math.PI * u);
  }
  return y;
};
const laufX = (t, s) => { const [a, b] = [s.a - 0.6, s.w('door to check') - 0.05]; const u = lin(a, b, t); return mix(-240, LUKE[0] - 150, u < 0.9 ? u * 1.045 : mix(0.9405, 1, 1 - (1 - (u - 0.9) / 0.1) ** 2)); };
const stadtkamera = (t, s) => ({ x: mix(-40, LUKE[0] - W / 2 - 60, s2(lin(s.a - 0.1, s.w('door to check') + 0.1, t))), y: 0, z: 1 });
function stadt(ctx, t, s, { morgen = 1, cam = { x: -40, y: 0, z: 1 }, lauf = null, frau = 0, schieben = 0 } = {}) {
  ctx.drawImage(himmel9('nacht'), -100, -100);
  if (morgen > 0) { ctx.save(); ctx.globalAlpha *= morgen; ctx.drawImage(himmel9('morgen'), -100, -100); ctx.restore(); }
  layer(ctx, cam, 0.12, (c) => {
    const y = mix(1300, 560, morgen);
    if (morgen > 0.01) { halo(c, 540, y, 900, '#ffd58a', 0.75 * morgen); form(c, circlePts(540, y, 330, 120), '#ffe2a0', orb(540, y - 60, 330, '#fffbe6', 0.95), sh(0, y + 340, 0, y + 60, '#ffb469', 0.7)); }
  });
  layer(ctx, cam, 0.34, (c) => c.drawImage(fernstadt(), -160, 180));
  if (morgen < 1) veil(ctx, '#0b1040', 0.72 * (1 - morgen));
  layer(ctx, cam, 1, (c) => {
    c.drawImage(nahstadt(), -200, 300);
    if (morgen < 1) { c.save(); c.globalAlpha *= 0.66 * (1 - morgen); c.drawImage(nahNacht(), -200, 300); c.restore(); }
    const seen = (f) => (f.early ? 1 : lauf === null ? 0 : lin(0, 230, lauf - f.x - 20 - 160 * f.when));
    if (lauf !== null) for (const [x, w, top] of REIHE) { const a = lin(x + w * 0.4, x + w + 260, lauf); if (a > 0) halo(c, x + w / 2, top + 200, w * 0.95, '#ffb968', 0.42 * a); }
    for (const f of fensterOrte()) { const a = seen(f); if (a <= 0 || f.y > 1100 || f.x < cam.x - 60 || f.x > cam.x + W + 60) continue; c.fillStyle = rgba('#ffe2a0', a); c.fillRect(f.x, f.y, 40, 54); c.fillStyle = rgba('#a8603a', 0.8 * a); c.fillRect(f.x + 18, f.y, 4, 54); }
    if (cam.x > 240) labor9(c, t, s, { frau, schieben, morgen });
    if (lauf !== null) { const go = 1 - lin(0.985, 1, (lauf + 240) / (LUKE[0] + 90)); K.laufzettel(c, lauf, dachY(lauf), 150, { ph: lauf / 190, amp: Math.max(0.05, go), glow: 0.8 }); }
  });
}
function labor9(c, t, s, { schieben, morgen }) {
  const { x, w, dy } = LAB9;
  form(c, [[x - 46, dy - 40], [x + w * 0.5, dy - 130], [x + w + 60, dy - 40]], '#5a427e', sh(0, dy - 130, 0, dy - 30, '#ffd09a', 0.8));
  c.save(); c.beginPath(); c.rect(x, dy - 42, w, 1200); c.clip(); c.translate(0, dy);
  B.labor(c, x, w, { klappe: 1 - schieben, licht: 1 }); c.restore();
  form(c, poly(x, dy - 42, w, 44), '#241f56', sh(0, dy + 6, 0, dy - 40, '#e0a878', 0.4));
  if (morgen > 0.5) { form(c, poly(x, dy, w, 1000), rgba('#ff9f6a', 0.16 * schieben)); form(c, [[x, 526], [x, BODEN9 - 40], [x + 640, BODEN9 + 330], [x + 1000, BODEN9 + 330], [x + w, BODEN9 - 40]], rgba('#ffd9a0', 0.2 * schieben), sh(x, 700, x + 700, 900, '#fff0c4', 0.5 * schieben)); }
  form(c, poly(x + w - 4, dy - 42, 60, 1200), '#33296a', sh(x + w - 10, 0, x + w + 50, 0, '#c98a88', 0.5));
  for (const [y0, y1] of [[dy - 42, 520], [BODEN9 + 2, 1200]]) form(c, poly(x - 40, y0, 46, y1 - y0), '#33296a', sh(x - 46, 0, x, 0, '#ffb98a', 0.6));
  form(c, poly(x - 60, 512, 80, 14), '#5a427e', sh(0, 508, 0, 524, '#ffd09a', 0.8));
  // the woman in green
  const know = s2(lin(s.w('knows which') - 0.05, s.w('knows which') + 0.4, t));
  const fx = mix(LUKE[0] + 330, LUKE[0] + 172, s2(lin(s.w('door to check') - 0.35, s.w('check') + 0.05, t)));
  const walk = Math.sin(Math.PI * lin(s.w('door to check') - 0.35, s.w('check') + 0.05, t));
  K.steht(c, fx, BODEN9 + 40, 560, { dx: 0.5, dy: 0.12, a: 0.4 });
  personS(c, fx, BODEN9 + 40, 560, { ...WHO.rival, t, flip: true, ph: fx / (0.6 * 560), amp: walk * 0.8, arms: 'open', act: mix(0, 0.55, lin(s.w('check') - 0.25, s.w('check'), t)), bow: 0.3 * s2(lin(s.w('check') - 0.3, s.w('check') + 0.05, t)) + 0.05 * schieben, nod: mix(0.05, -0.35, know), turn: mix(0.4, 1, know), l: 0.4, r: 1 });
}
const wach = (s) => s.r('6.09') - 0.5;
function stadtlauf(ctx, t, s) {
  const zu = s.w('check');
  stadt(ctx, t, s, { morgen: s2(lin(s.a - 0.75, s.a + 0.75, t)), cam: stadtkamera(t, s), lauf: laufX(t, s), frau: 1, schieben: at(t, zu, 0.35, (v) => 1 - (1 - clamp(v)) ** 3) });
}
// the lever of 6.08
const HEBEL = [960, 560];
const LABSHAND = dress(['#33508f', '#ffe0a8', '#141c4e'], 'tan');
const LAWHAND = dress(['#5a2f5c', '#ffd9a0', '#24123a'], 'deep');
function hebelbild(ctx, t, s, { zug = 0, dahinter = 1 } = {}) {
  if (dahinter) stadtlauf(ctx, t, folgt(s, '6.09', '6.10'));
  const y = HEBEL[1] + 1720 * zug;
  const sway = osc(t, 0.006, 0.5);
  ctx.save();
  ctx.translate(HEBEL[0], y); ctx.rotate(sway);
  halo(ctx, 0, 60, 620, '#ffb968', 0.38);
  ctx.drawImage(K.hebel(), -500, -1000);
  const schild = (when) => { const v = lin(when, when + 0.5, t); return v <= 0 ? 0 : 1 + 0.09 * ring(t - when - 0.12, 2.4, 6); };
  const [a, b] = [schild(s.a - 0.9), schild(s.a - 0.7)];
  if (a) { ctx.save(); ctx.scale(Math.min(1, a), a); K.emaille(ctx, -330, -290, 460, 210, [['LABS', 120, 10], ['TOMORROW', 58, 74, '#a8603a']], { rot: -0.03 }); ctx.restore(); }
  if (b) { ctx.save(); ctx.scale(Math.min(1, b), b); K.emaille(ctx, 330, -290, 460, 210, [['LAW', 150, 52]], { rot: 0.03 }); ctx.restore(); }
  for (const [side, when, look] of [[-1, s.w('labs could') - 0.1, LABSHAND], [1, s.w('law could') - 0.1, LAWHAND]]) {
    const come = at(t, when, 0.6, (v) => 1 - (1 - clamp(v)) ** 3 * Math.cos(3.6 * v));
    if (come <= 0.001) continue;
    ctx.save(); ctx.translate(side * 300 + side * 420 * (1 - come), -20 + 620 * (1 - come));
    const pic = art(`s6 hebelhand ${side}`, 900, 1000, (c) => hand(c, 450, 260, 330, { look, pose: POSE.grip, yaw: 180, roll: side * 6, side: side < 0 ? 'left' : 'right', elbow: [450 + side * 210, 960], l: side < 0 ? 0.4 : 1, r: side < 0 ? 1 : 0.4, top: 0.4 }));
    ctx.drawImage(pic, -450, -260); ctx.restore();
  }
  ctx.restore();
}
const griffWirdHebel = { k: 'fn', lead: 0.45, dur: 1.15, fn(ctx, u, before, after) { durch(ctx, u, before, after, [945, 596, 82, 60], [612, 440, 696, 420], [640, 430, 640, 420], { mid: 0.56, soft: 0.1, p: 1.8 }); } };
/** The lever goes down and as if it hung on the same rope the sun comes up */
const hebelFaellt = { k: 'fn', lead: 0.6, dur: 1.0, fn(ctx, u, before, after, t, s) {
  after(ctx);
  hebelbild(ctx, t, s, { dahinter: 0, zug: u < 0.18 ? 0.03 * Math.sin((u / 0.18) * Math.PI) * -1 : ((u - 0.18) / 0.82) ** 1.8 });
} };

// ── 6.10 to 6.12 · a school bench across the city. Light: the same morning ──
const BANK = 668;
const himmel10 = () => art('s6 himmel10', W + 200, H + 200, (c) => c.drawImage(plate(W + 200, H + 200, (x, y) => 0.2 + 0.78 * Math.exp(-((Math.hypot((x - 1060) * 0.5, y - 640) / 560) ** 1.3)), [[0, '#6a5a9e'], [0.3, '#c0789a'], [0.6, '#f4b08a'], [1, '#fff0cc']], { grain: 0.24, seed: 701 }), 0, 0));
const bank = () => art('s6 bank', W + 200, 640, (c) => {
  c.translate(100, 60 - BANK);
  form(c, [[70, BANK], [1850, BANK], [1960, BANK + 118], [-40, BANK + 118]], '#c98b4a', sh(960, BANK - 10, 960, BANK + 90, '#ffe6b0', 0.75), sh(-40, 0, 300, 0, '#7a4a3a', 0.5), sh(1960, 0, 1700, 0, '#7a4a3a', 0.5));
  form(c, [[230, BANK + 14], [1690, BANK + 14], [1700, BANK + 26], [220, BANK + 26]], '#8a5530');
  form(c, poly(-40, BANK + 118, 2000, 34), '#8a5530', sh(0, BANK + 114, 0, BANK + 136, '#ffe0a2', 0.7));
  form(c, poly(20, BANK + 152, 1880, 420), '#4a3f7a', sh(0, BANK + 146, 0, BANK + 250, '#241f56', 0.75), sh(0, H + 60, 0, 900, '#e09a80', 0.35));
  // houses at its foot, that is how high the bench is
  const random = prng(702);
  for (let x = -100; x < W + 60;) { const w = 50 + random() * 60; const h = 60 + random() * 90; form(c, random() > 0.5 ? [[x, H + 40], [x, H - h], [x + w / 2, H - h - 26], [x + w, H - h], [x + w, H + 40]] : poly(x, H - h, w, h + 40), '#241f56', sh(0, H - h - 30, 0, H - h + 50, '#f4a884', 0.6)); for (let i = 0; i < 4; i += 1) if (random() > 0.4) form(c, poly(x + 10 + (i % 2) * (w * 0.45), H - h + 14 + (i > 1 ? 34 : 0), 12, 16), '#ffe2a0'); x += w + 6; }
}, 1);
const blattPunkte = (x, up, w, rot = 0) => { // a sheet lying on the bench (up 0) or held up (1)
  const flat = [[x - 118, BANK + 24], [x + 118, BANK + 24], [x + 150, BANK + 98], [x - 150, BANK + 98]];
  const [cx, cy, h] = [x - 30, 430, w * 0.62];
  const stand = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(([a, b]) => [cx + a * Math.cos(rot) - b * Math.sin(rot), cy + a * Math.sin(rot) + b * Math.cos(rot)]);
  return flat.map((p, i) => [mix(p[0], stand[i][0], up), mix(p[1], stand[i][1], up)]);
};
const TUERME = [[610, 0, 1], [1320, 1, -1]]; // x, look, which side the neighbour sits on
const KAPITAEN = [['#1f4f7a', '#e9ecf6', '#10173e'], ['#2f6f5a', '#dfe9d8', '#173a38'], ['#7a5a8c', '#efe2f4', '#33204f'], ['#c9b083', '#f6ecd2', '#6b4a2a'], ['#4a7f9a', '#e2f1f6', '#1b3a5a'], ['#5a4a3e', '#efe2cb', '#2a1c22'], ['#9aa4c4', '#ffffff', '#2f3a6a'], ['#26386e', '#e9ecf6', '#0c1138']];
const HAAR = [['short', '#a7abc4'], ['bun', '#2a1622'], ['curl', '#2a1622'], ['bob', '#5a3524'], ['short', '#1b1230'], ['bun', '#c9925a'], ['curl', '#e9e6f2'], ['short', '#3a2230']];
const HAUT = ['light', 'brown', 'deep', 'tan', 'brown', 'light', 'deep', 'tan'];
const kapLook = KAPITAEN.map(([coat], i) => dress([coat, '#ffe6b0', mixHex(coat, '#0c1138', 0.65)], HAUT[i], { hair: HAAR[i][1] }));
const kapX = (i) => 148 + i * 232;
const weiter = (t, s) => { const [a, b] = [s.w('were competitors') + 0.02, s.r('6.13') - 0.38]; const u = lin(a, b, t) * 7.9; const i = Math.floor(u); return i + s2(clamp((u - i) * 1.35)); };
function schulbank(ctx, t, s, { zettel = 1 } = {}) {
  const idea = s.w('the idea') - 0.12;
  const duck = q4(lin(s.w('the airlines') - 0.3, s.w('the airlines') + 0.4, t));
  const wand = q4(lin(s.w('the airlines') - 0.42, s.w('the airlines') + 0.32, t));
  const push = s2(lin(s.r('6.10') - 0.4, s.w('the airlines'), t));
  const k = 1 + 0.035 * push * (1 - wand);
  scaled(ctx, -960 * (k - 1), -500 * (k - 1), k, (c) => {
    if (wand < 1) {
      c.drawImage(himmel10(), -100, -100);
      halo(c, 965, 520, 420, '#fff3cf', 0.65);
      c.drawImage(haeuser('fern', FERN, 0, ['#a0708e', '#ffcf9c', '#6a5490', '#c98f94'], 34), -100, BANK - 960 + 130);
    }
    if (wand > 0) c.drawImage(K.spind(), -100, -100 - (H + 110) * (1 - wand));
    const arme = [];
    // two labs. Each hides its sheet, and each peeps
    if (duck < 1) TUERME.forEach(([x, nr, side], i) => {
      const peep = i ? Math.sin(Math.PI * lin(754.35 - 752.86 + s.r('6.10'), s.r('6.10') + 2.5, t)) : Math.sin(Math.PI * lin(s.r('6.10') + 0.25, s.r('6.10') + 1.45, t));
      const guard = i ? Math.sin(Math.PI * lin(s.r('6.10') + 0.5, s.r('6.10') + 1.6, t)) : Math.sin(Math.PI * lin(s.r('6.10') + 1.7, s.r('6.10') + 2.7, t));
      const show = i ? at(t, idea, 0.6, (v) => 1 - (1 - clamp(v)) ** 3 * Math.cos(4 * v)) : 0;
      const look2 = i ? 0 : s2(lin(idea + 0.3, idea + 0.7, t));
      const lean = side * (0.11 * peep + 0.1 * look2) - side * 0.05 * guard + 0.008 * Math.sin(t * 3 + i);
      const h = 900; const fy = BANK + 300;
      const [bx, by] = [x - side * 26 * guard, fy + 980 * duck];
      K.labturm(c, bx, by + 6 * Math.sin(t * 2 + i), h, { nr, t, beine: 0, lean, seite: side });
      arme.push(() => {
        const look = { coat: K.LABFARBE[nr], skin: ['#efe0c4', '#fffaf0', '#a08a98'] };
        const m = h / 1000;
        const toy = (py) => (py + 1050 * duck - by) / m;
        const tox = (px) => (px - bx) / m;
        const scrib = 9 * Math.sin(t * 15 + i * 2) * (1 - peep) * (1 - show) * (1 - look2);
        const up = show;
        const sh0 = (e) => [e * 196 * Math.cos(lean) + 640 * Math.sin(lean), -640 * Math.cos(lean) + e * 196 * Math.sin(lean)];
        const flat = blattPunkte(x, up, 720, -0.03);
        scaled(c, bx, by, m, (q) => {
          const pts = flat.map(([px, py]) => [tox(px), toy(py)]);
          const paper = () => {
            form(q, pts, '#f6ecd2', sh(pts[0][0], 0, pts[1][0], 0, '#fffdf4', 0.7), sh(0, pts[3][1] + 10, 0, pts[0][1], '#c9a08a', 0.35));
            if (up < 0.5) { q.save(); q.globalAlpha *= 1 - 2 * up; for (let k2 = 0; k2 < 4; k2 += 1) form(q, poly(tox(x) - 104 - k2 * 7, toy(BANK + 38 + k2 * 14), 190 + k2 * 10 - (k2 % 2) * 40, 5), '#8d83a4'); q.restore(); }
            else { const mm = [(pts[0][0] + pts[2][0]) / 2, (pts[0][1] + pts[2][1]) / 2]; q.save(); q.globalAlpha *= 2 * up - 1; q.translate(...mm); q.rotate(-0.03); type(q, 'CHECK', 0, -22, { size: 190, align: 'center', color: K.TINTE }); type(q, 'THIS DOOR', 0, 150, { size: 164, align: 'center', color: '#a8603a' }); q.restore(); }
          };
          const near = side; // the arm on the neighbour's side is the wall
          const to = (e) => (e < 0 ? [pts[3][0] + 6, mix(pts[0][1], pts[3][1], 0.62)] : [pts[2][0] - 6, mix(pts[1][1], pts[2][1], 0.62)]);
          const wall = [sh0(near), [near * mix(330, 310, guard), toy(BANK + 30)], [near * mix(20, -70, guard) + near * 60 * peep, toy(BANK + 92)]];
          const wri = [sh0(-near), [-near * 320, toy(BANK - 10)], [-near * 178 + scrib, toy(BANK + 60) + scrib * 0.4]];
          const held = (e) => [sh0(e), [e * 420, -330], to(e)];
          const go = (A, Bx) => A.map((p, j) => [mix(p[0], Bx[j][0], up), mix(p[1], Bx[j][1], up)]);
          if (up <= 0.02) paper();
          const wb = go(wri, held(-near));
          if (up < 0.4) form(q, limb([[wb[2][0] + near * 26, wb[2][1] + 34], [wb[2][0] - near * 30, wb[2][1] - 96]], [5, 9], 10), '#e9b14e', sh(0, wb[2][1] - 90, 0, wb[2][1], '#ffe6ae', 0.6));
          K.arm(q, look, wb, { l: 0.4, r: 0.4, wide: 1.12 });
          const wa = go(wall, held(near));
          K.arm(q, look, wa, { l: near < 0 ? 1 : 0.2, r: near > 0 ? 1 : 0.2, wide: 1.12 });
          if (up > 0.02 && duck <= 0) { paper(); for (const [fx, fy2] of [wa[2], wb[2]]) form(q, circlePts(fx, fy2, 34, 30), look.skin[0], sh(fx + 36, 0, fx - 6, 0, look.skin[1], 0.8), sh(0, fy2 + 36, 0, fy2, look.skin[2], 0.6)); }
        });
      });
    });
    // eight captains of eight airlines
    const pos = weiter(t, s);
    const nx = kapX(0) + pos * 232;
    const ny = 560 - 26 * Math.sin(Math.PI * (pos - Math.floor(pos)));
    if (wand > 0.2) for (let i = 0; i < 8; i += 1) {
      const pop = at(t, s.w('the airlines') - 0.02 + i * 0.045, 0.5, (v) => 1 - (1 - clamp(v)) ** 3 * Math.cos(4.4 * v));
      if (pop <= 0.001) continue;
      const [x, h] = [kapX(i), 720 + [0, -24, 18, -10, 26, -30, 8, -6][i]];
      const y = 990 + 700 * (1 - pop);
      const d = pos - i;
      const turn = clamp(d * 0.8, -0.85, 0.85);
      personF(c, x, y, h, { look: kapLook[i], hair: HAAR[i][0], t: t + i, arms: 'none', short: 1, turn, nod: -0.25 * Math.max(0, 1 - Math.abs(d)), l: 0.8, r: 0.7 });
      scaled(c, x, y, h / 1000, (q) => {
        for (const e of [-1, 1]) for (let g = 0; g < 3; g += 1) form(q, limb([[e * (62 + g * 13), -776 + g * 4], [e * (58 + g * 13), -742 + g * 3]], [3.4, 3.4], 6), P.g2);
        q.save(); q.translate(turn * 14, -944 + 12 * Math.max(0, 1 - Math.abs(d))); K.muetzeF(q, 196, { stoff: KAPITAEN[i][1], band: KAPITAEN[i][2], turn }); q.restore();
        for (const e of [-1, 1]) {
          const w = s2(clamp(1.15 - Math.abs(d - e * 0.2) / 0.62));
          const rest = [e * 74, -470];
          const to = [clamp((nx - x) / (h / 1000) + e * 62, -290, 290), (ny + 12 - y) / (h / 1000)];
          const hd = [mix(rest[0], to[0], w), mix(rest[1], to[1], w)];
          K.arm(q, kapLook[i], [[e * 94, -752], [mix(e * 160, e * 150 + 0.2 * hd[0], w), mix(-560, -600, w)], hd], { l: e < 0 ? 0.8 : 0.2, r: e > 0 ? 0.7 : 0.1 });
        }
      });
    }
    c.drawImage(bank(), -100, BANK - 60);
    if (duck > 0) { c.save(); c.beginPath(); c.rect(-60, -60, W + 120, BANK + 60 + 150 * (1 - duck)); c.clip(); }
    arme.forEach((paint) => paint());
    if (duck > 0) c.restore();
    if (zettel && duck > 0) { // the sheet goes over to the airlines and is a note there
      const fly = s2(lin(s.w('the airlines') - 0.3, s.w('the airlines') + 0.3, t));
      const w = Math.exp(mix(Math.log(720), Math.log(132), fly));
      c.save(); c.translate(mix(TUERME[1][0] - 30, nx, fly), mix(430, ny + 6, fly) - 70 * Math.sin(Math.PI * fly)); c.rotate(mix(-0.03, 0.12 * Math.sin(pos * 3.1), fly) - 0.25 * Math.sin(Math.PI * fly));
      const h2 = w * mix(0.62, 0.86, fly);
      halo(c, 0, 0, w * 1.1, '#ffe2a0', 0.3 * fly);
      form(c, poly(-w / 2, -h2 / 2, w, h2), '#f6ecd2', sh(-w / 2, 0, w / 2, 0, '#fffdf4', 0.7), sh(0, h2 / 2, 0, -h2 / 2, '#c9a08a', 0.35));
      type(c, 'CHECK', 0, -h2 * 0.05, { size: w * 0.236, align: 'center', color: K.TINTE }); type(c, 'THIS DOOR', 0, h2 * 0.29, { size: w * 0.2, align: 'center', color: '#a8603a' });
      c.restore();
    }
  });
}
const zettelAufBank = { k: 'fn', lead: 0.35, dur: 1.0, fn(ctx, u, before, after, t, s) {
  const x = (LUKE[0] - 150) - stadtkamera(t, s).x; // the note that has arrived becomes the sheet on the bench
  durch(ctx, u, before, after, [x - 76, BODEN9 - 206, 152, 152], [1202, BANK + 24, 236, 74], [900, 380, 620, 420], { mid: 0.55, soft: 0.1, blitz: '#efe4cb' });
} };

// ── 6.13 · between two who want something. Light: warm from the lectern, cyan from under the cloth ──
const PLATZ13 = 868;
const platz13 = () => art('s6 platz13', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  c.drawImage(plate(W + 200, H + 200, (x, y) => 0.08 + 0.7 * Math.exp(-((Math.hypot((x - 420) * 0.7, y - 560) / 430) ** 1.4)), [[0, '#0b0f36'], [0.3, '#2f2560'], [0.6, '#8a4f6c'], [1, '#f0a870']], { grain: 0.28, seed: 711 }), -100, -100);
  c.save(); c.globalAlpha *= 0.75; c.globalCompositeOperation = 'lighter'; c.drawImage(plate(W + 200, H + 200, (x, y) => 0.62 * Math.exp(-((Math.hypot((x - 1700) * 0.8, y - 820) / 380) ** 1.4)), [[0, '#000000'], [1, '#2f86a8']], { grain: 0.24, seed: 712 }), -100, -100); c.restore();
  const random = prng(713);
  for (let x = -100; x < W + 80;) { const w = 80 + random() * 90; const h = 120 + random() * 150 + 60 * Math.abs(x - 960) / 960; form(c, random() > 0.4 ? [[x, 720], [x, 720 - h], [x + w / 2, 720 - h - 44], [x + w, 720 - h], [x + w, 720]] : poly(x, 720 - h, w, h), '#1b1748', sh(x < 960 ? x - 6 : x + w + 6, 0, x + w / 2, 0, x < 960 ? '#a8607a' : '#2f7a9a', 0.45)); for (let i = 0; i < 4; i += 1) if (random() > 0.55) form(c, poly(x + 16 + (i % 2) * 34, 720 - h + 26 + (i > 1 ? 50 : 0), 16, 24), '#ffd58a'); x += w + 4; }
  c.drawImage(plate(W + 200, H + 100 - 716, (x, y) => 0.1 + 0.6 * Math.exp(-((Math.hypot((x - 480) * 0.6, (y - 140) * 1.5) / 400) ** 1.5)), [[0, '#0b0f36'], [0.5, '#4a2f5c'], [1, '#e0a070']], { grain: 0.32, seed: 714 }), -100, 716);
  c.save(); c.globalCompositeOperation = 'lighter'; c.drawImage(plate(W + 200, H + 100 - 716, (x, y) => 0.62 * Math.exp(-((Math.hypot((x - 1720) * 0.7, (y - 150) * 1.7) / 380) ** 1.5)), [[0, '#000000'], [1, '#2f8fb0']], { grain: 0.24, seed: 715 }), -100, 716); c.restore();
});
function zwischen(ctx, t, s, { tuch = 1 } = {}) {
  const [vote, money, ask, day] = [s.w('your vote') - 0.1, s.w('your money') - 0.1, s.w('ask them') - 0.05, s.w('on Thursday') + 0.18];
  const still = s2(lin(day, day + 0.25, t));
  const up = at(t, ask, 0.7, (v) => 1 - (1 - clamp(v)) ** 3 * Math.cos(4.2 * v));
  const push = s2(lin(s.a - 0.4, s.b, t));
  const k = 1 + 0.09 * push;
  const wants = (w) => s2(lin(w, w + 0.45, t));
  scaled(ctx, -960 * (k - 1), -560 * (k - 1), k, (c) => {
    c.drawImage(platz13(), -100, -100);
    K.pult(c, 318, PLATZ13 + 40, 960, { t, laut: (0.35 + 0.65 * wants(vote)) * (1 - still), lean: 0.2 * wants(vote) * (1 - 0.95 * up) - 0.05 * still + 0.012 * Math.sin(t * 8.5) * (1 - still) });
    K.verhuellt(c, 1580, PLATZ13 + 40, 830, { t, lean: -0.085 * wants(money) * (1 - up) + 0.03 * up, glow: 0.75 + 0.25 * wants(money) - 0.35 * still, tuch });
    const [x, y, h] = [952, PLATZ13 + 4, 470];
    K.steht(c, x, y, h, { dx: 0.9, dy: 0.2, a: 0.5 });
    const u1 = h / 1000;
    const back = (1 - up);
    personF(c, x, y, h, { ...WHO.you, t, arms: 'none', l: 1, r: 0.75, turn: mix(-0.75, 0.75, s2(lin(vote + 0.55, money + 0.1, t))) * (1 - clamp(up)) , nod: 0.25 });
    const L = [mix(-196, -250, up), mix(-600 - 60 * wants(vote), -1020, up)];
    const R = [mix(196, 250, up), mix(-560 - 80 * wants(money), -1020, up)];
    scaled(c, x, y, u1, (q) => {
      if (back > 0.05) { K.wahlzettel(q, L[0] - 30, L[1] - 116, 220 * clamp(back * 1.4), { rot: -0.12 + 0.04 * Math.sin(t * 2) }); K.schein(q, R[0] + 60, R[1] - 66, 320 * clamp(back * 1.4) * lin(s.a - 0.2, s.a + 0.2, t), { rot: 0.14 + 0.04 * Math.sin(t * 2.3) }); }
      if (up > 0.02) { // the card
        const cy = mix(-760, -1262, clamp(up, 0, 1.1));
        const z = mix(0.4, 1, clamp(up, 0, 1));
        q.save(); q.translate(0, cy); q.scale(z, z); q.rotate(-0.015 + 0.01 * Math.sin(t * 1.9));
        form(q, poly(-790 + 14, -230 + 18, 1580, 490), rgba('#070922', 0.5));
        form(q, poly(-790, -230, 1580, 490), '#f3e6c8', sh(-800, -100, 0, 0, '#fffaf0', 0.85), sh(820, 200, 200, 0, '#8fb0c4', 0.5));
        type(q, 'WHAT HAPPENED', 0, -42, { size: 196, align: 'center', color: K.TINTE });
        const w2 = lin(day - 0.12, day + 0.16, t);
        if (w2 > 0) type(q, 'ON THURSDAY?', 0, 148 + 16 * (1 - xo(w2)), { size: 196, align: 'center', color: '#a8603a', a: w2 });
        q.restore();
      }
      K.arm(q, WHO.you.look, [[-96, -752], [mix(-196, -240, up), mix(-610, -860, up)], L], { l: 1, r: 0.2 });
      K.arm(q, WHO.you.look, [[96, -752], [mix(196, 240, up), mix(-590, -860, up)], R], { l: 0.2, r: 0.8 });
    });
  });
}
/** The camera goes on with the note. A locker door passes */
const zettelZuDir = { k: 'fn', lead: 0.5, dur: 1.1, fn(ctx, u, before, after, t, s) {
  const next = folgt(s, '6.13', '6.14');
  fahrt(ctx, u, (c) => schulbank(c, t, s, { zettel: 0 }), after, [1, 0], (c, x) => form(c, poly(x - 46, -40, 92, H + 80), '#1b1748', sh(x - 50, 0, x + 10, 0, '#ffd9a0', 0.5)));
  const pos = weiter(t, s);
  const from = [kapX(0) + pos * 232, 560];
  const e = s2(u);
  const to = [952 + (-214) * 0.47, PLATZ13 + 4 - 690 * 0.47 + 40];
  if (u < 0.92) K.laufzettel(ctx, mix(from[0], to[0], e), mix(from[1] + 62, to[1], e) - 90 * Math.sin(Math.PI * e), mix(132, 100, e), { beine: 0, amp: 0, rot: -0.12 * e, glow: 0.4, lines: ['CHECK', 'THIS DOOR'] });
} };


// ── 6.14 · the hall, late. Light: the lamp above the cloud, it comes through when a corner is lifted ──
const LAMPE14 = [880, 116];
const WOLKE14 = [840, 388, 660];
const mantelSatz = { x: 330, y: 206, h: 700 };
const heben = (t, s) => at(t, s.w('ask again') - 0.05, 0.9, (v) => 1 - (1 - clamp(v)) ** 3 * Math.cos(3.4 * v));
function spaet(ctx, t, s, { mantel = 1, wolke = 1, weg = 0 } = {}) {
  const k = 1.36 + 0.05 * s2(lin(s.a - 0.5, s.b + 0.6, t));
  const heb = heben(t, s);
  const come = s2(lin(s.w('it was fine') - 0.12, s.w('it was fine') + 0.5, t));
  scaled(ctx, LAMPE14[0] - 610 * k, LAMPE14[1] - 208 * k, k, (c) => flur(c, t, { wann: 'nacht', on: 0.92, marks: 5 }));
  const dunkel = come * (1 - 0.75 * heb);
  if (dunkel > 0) form(ctx, [[LAMPE14[0] - 40, LAMPE14[1] + 60], [LAMPE14[0] + 40, LAMPE14[1] + 60], [1330, 1140], [380, 1140]], rgba('#120c30', 0.42 * dunkel)); // what the cloud keeps from her
  // stool and she
  const [x, y, h] = [820, 1072, 700];
  form(ctx, rrPts(x - 128, 872, 256, 34, 12, 40), '#6b3a2a', sh(0, 866, 0, 900, '#ffd08a', 0.7 * (1 - 0.6 * dunkel)));
  for (const e of [-1, 1]) form(ctx, limb([[x + e * 96, 900], [x + e * 112, 1120]], [13, 11], 12), '#3a2030', sh(x + e * 96 - 20, 0, x + e * 96 + 6, 0, '#e0a060', 0.5));
  personF(ctx, x, y, h, { ...WHO.daughter, t: t * 0.8, sit: 1, arms: 'none', turn: mix(-0.25, 0.7, s2(lin(s.w('ask again') + 0.35, s.w('ask again') + 1.1, t))), nod: mix(-1, 0.2, s2(lin(s.w('ask again') + 0.3, s.w('ask again') + 1.05, t))), l: 0.5, r: 0.8 });
  scaled(ctx, x, y, h / 1000, (q) => { for (const e of [-1, 1]) K.arm(q, WHO.daughter.look, [[e * 92, -540], [e * 146, -390], [e * 26, -300]], { l: e < 0 ? 0.5 : 0.1, r: e > 0 ? 0.8 : 0.1 }); });
  if (dunkel > 0.01) form(ctx, (q) => blob(q, [[690, 700], [820, 500], [950, 700], [1000, 1100], [640, 1100]]), rgba('#1a1240', 0.4 * dunkel));
  if (heb > 0.02) form(ctx, [[LAMPE14[0] - 20, LAMPE14[1] + 50], [LAMPE14[0] + 60, LAMPE14[1] + 30], [1180, 1140], [700, 1140]], rgba('#ffdf9c', 0.1 * heb), sh(LAMPE14[0], 200, 940, 1000, '#ffdca0', 0.32 * heb));
  // you, coming from the right
  const wx = mix(1440, 1262, s2(lin(s.w('comes home') + 0.1, s.w('ask again') - 0.05, t)));
  const walk = Math.sin(Math.PI * lin(s.w('comes home') + 0.1, s.w('ask again') - 0.05, t));
  const wd = WOLKE14[2];
  const e = K.wolkenEcke(wd, heb);
  const [wox, woy] = [WOLKE14[0] + 0.012 * wd * Math.sin(t * 0.7), WOLKE14[1] + 9 * Math.sin(t * 0.9)];
  if (wolke && come > 0) K.wolke(ctx, mix(wox - 60, wox, come), woy - 40 * (1 - come) - 900 * weg, wd * mix(0.72, 1, come), { t, heb, a: come });
  personF(ctx, wx, 1100, 800, { ...WHO.you, t, ph: wx / 480, amp: walk * 0.5, arms: 'none', turn: -0.8, nod: 0.05, l: 1, r: 0.2 });
  const reach = s2(lin(s.w('ask again') - 0.75, s.w('ask again') - 0.1, t));
  scaled(ctx, wx, 1100, 0.8, (q) => {
    const to = [(wox + e[0] + 8 - wx) / 0.8, (woy + e[1] + 16 - 1100) / 0.8];
    const w = [mix(-150, to[0], reach), mix(-450, to[1], reach)];
    K.arm(q, WHO.you.look, [[96, -752], [156, -590], [140, -440]], { l: 0.1, r: 0.3 });
    K.arm(q, WHO.you.look, [[-96, -752], [mix(-160, (w[0] - 96) / 2 - 14, reach), mix(-600, (w[1] - 752) / 2 + 60, reach)], w], { l: 1, r: 0.1 });
  });
  if (mantel) K.nasserMantel(ctx, mantelSatz.x, mantelSatz.y, mantelSatz.h, { t, sway: 0.02 * ring(t - s.a - 0.2, 0.9, 1.4) });
}
/** The cloth is pulled off, fills the picture and hangs on the hook as a wet coat */
const tuchWirdMantel = { k: 'fn', lead: 0.55, dur: 1.35, fn(ctx, u, before, after, t, s) {
  const next = folgt(s, '6.14', '6.15');
  if (u < 0.5) zwischen(ctx, t, s, { tuch: 0 }); else spaet(ctx, t, next, { mantel: 0 });
  const e1 = s2(lin(0, 0.46, u)); const e2 = q4(lin(0.48, 1, u));
  const cloth = [[-150, -960], [10, -1000], [160, -950], [226, -740], [262, -420], [330, -150], [170, -140], [0, -130], [-170, -140], [-338, -156], [-268, -420], [-230, -740]].map(([x, y]) => [1580 + x * 0.83, PLATZ13 + 40 + y * 0.83]);
  const full = even([[-500, -300], [500, -520], [1500, -500], [2500, -260], [2700, 540], [2500, 1300], [1500, 1520], [900, 1440], [300, 1500], [-500, 1300], [-640, 700], [-600, 200]], 120);
  const g = mantelSatz.h / 1000;
  const coat = [[-160, 100], [-30, 0], [70, 30], [180, 110], [236, 420], [262, 800], [230, 990], [60, 1004], [-60, 992], [-210, 1000], [-250, 780], [-214, 400]].map(([x, y]) => [mantelSatz.x + x * g, mantelSatz.y + y * g]);
  const pts = u < 0.48 ? morph(even(cloth, 120), full, e1) : morph(full, even(coat, 120), e2);
  const wob = (1 - Math.abs(u - 0.48) * 1.6);
  const path = pts.map(([x, y], i) => [x + 22 * wob * Math.sin(i * 0.42 + u * 9), y + 16 * wob * Math.cos(i * 0.36 - u * 8)]);
  const c = s2(lin(0.3, 0.7, u));
  const [a, l, d] = [mixHex(K.TUCH[0], '#2b3a7a', c), mixHex(K.TUCH[1], '#ffd08a', c), mixHex(K.TUCH[2], '#0e1440', c)];
  const x0 = Math.min(...path.map((p) => p[0])); const x1 = Math.max(...path.map((p) => p[0]));
  form(ctx, path, a, ...[[K.TUCH[1], x0, 0.4, 1 - c], ['#0e1440', x0, 0.4, c], [K.TUCH[2], x1, 0.6, 1 - c], ['#ffd08a', x1, 0.6, c]].filter((q) => q[3] > 0.01).map(([q, from, to, o]) => sh(from, 0, mix(x0, x1, to), 0, q, 0.7 * o))); // fixed colours cross-fade: a colour mixed anew in every frame costs a new grain ramp each time
  const ww = x1 - x0; // folds, soft, they sway
  form(ctx, path, null, (cc) => { const g = cc.createLinearGradient(x0, 0, x1, 160 * Math.sin(u * 5)); const N = 14; for (let i = 0; i <= N; i += 1) { const o = clamp(i / N + 0.022 * Math.sin(i * 2.3 + u * 8)); g.addColorStop(o, rgba(i % 2 ? d : l, i % 2 ? 0.6 : 0.42 * (1 - 0.5 * c))); } cc.fillStyle = g; cc.fillRect(x0 - 5, -900, ww + 10, 3000); });
  if (u > 0.9) { ctx.save(); ctx.globalAlpha *= lin(0.9, 1, u); K.nasserMantel(ctx, mantelSatz.x, mantelSatz.y, mantelSatz.h, { t }); ctx.restore(); }
} };

// ── 6.15, 6.16 · the switch for everything. Light: the house THU, then nothing but a spark ──
const SCH = { x: 1010, y: 470, h: 900 };
const kippen = (t, s) => { const a = s.w('no more') - 0.12; return at(t, a, 0.5, (v) => (v < 0.75 ? (v / 0.75) ** 2.2 : 1) ); };
const nacht15 = () => art('s6 nacht15', W + 200, H + 200, (c) => c.drawImage(plate(W + 200, H + 200, (x, y) => 0.08 + 0.42 * Math.exp(-((Math.hypot((x - 1100) * 0.6, y - 520) / 560) ** 1.5)), [[0, '#10164a'], [0.5, '#3a4698'], [1, '#a9a4dc']], { grain: 0.28, seed: 731 }), 0, 0));
const stadt15 = () => art('s6 stadt15', 3000, 520, (c) => { const random = prng(732); for (let x = -40; x < 3000;) { const w = 70 + random() * 70; const h = 90 + random() * 150; const y = 420; form(c, random() > 0.4 ? [[x, y + 90], [x, y - h], [x + w / 2, y - h - 40], [x + w, y - h], [x + w, y + 90]] : poly(x, y - h, w, h + 90), '#1b2158', sh(x + w + 4, 0, x + w * 0.4, 0, '#7f8ac8', 0.4)); for (let i = 0; i < 6; i += 1) if (random() > 0.45) form(c, poly(x + 14 + (i % 2) * w * 0.4, y - h + 24 + Math.floor(i / 2) * 44, 15, 22), '#ffd58a'); x += w + 5; } }, 1);
const MEER = { x: 1260, y: 560, w: 700, h: 560 };
function schalterwelt(ctx, t, s) {
  const um = kippen(t, s);
  const zur = q4(lin(s.w('no more') + 0.02, s.w('thursdays') + 0.12, t)); // the camera goes back
  const z = mix(1, 0.52, zur);
  const push = 1 + 0.02 * lin(s.a - 0.5, s.w('no more'), t);
  ctx.drawImage(nacht15(), -100, -100);
  const thu = 1 - s2(lin(s.w('thursdays') + 0.12, s.w('thursdays') + 0.3, t));
  const riss = lin(s.w('whales') - 0.05, s.w('whales') + 1.0, t);
  const dunkel = 0.55 * (1 - thu) * zur;
  if (zur > 0) welt16(ctx, t, s, { zur, thu, riss });
  scaled(ctx, mix(0, 960 - SCH.x * 0.52 - 6, zur), mix(0, 292 - SCH.y * 0.52, zur), z * push, (c) => {
    if (zur < 1) { c.save(); c.globalAlpha *= 1 - zur; c.drawImage(stadt15(), -500, 660); c.restore(); }
    K.schalter(c, SCH.x, SCH.y, SCH.h, { um });
    // you hang on it
    const [gx, gy] = K.griffOrt(SCH.h, um);
    const kick = ring(t - s.w('no more') - 0.36, 1.5, 2.2);
    const swing = 0.09 * Math.sin(t * 2.9) * (1 - um) + 0.2 * kick;
    const h = 430; const pull = 16 * Math.sin(t * 5.8) * (1 - um) * s2(lin(s.w('switch the') - 0.1, s.w('switch the') + 0.3, t));
    c.save(); c.translate(SCH.x + gx, SCH.y + gy + 34); c.rotate(swing); c.translate(0, h * 1.02 + pull);
    personF(c, 0, 0, h, { ...WHO.you, t, back: 1, arms: 'none', ph: t * 0.9, amp: 0.28 * (1 - um), l: 1, r: 0.35 });
    scaled(c, 0, 0, h / 1000, (q) => { for (const e of [-1, 1]) K.arm(q, WHO.you.look, [[e * 94, -752], [e * 150, -880], [e * 62, -1030 - pull / 0.43]], { l: e < 0 ? 1 : 0.2, r: 0.4 }); });
    c.restore();
  });
  if (dunkel > 0) form(ctx, ALL, rgba('#050722', dunkel * 0.16));
  if (zur > 0.2) loeffel16(ctx, t, s);
}
function welt16(ctx, t, s, { zur, thu, riss }) {
  ctx.save(); ctx.globalAlpha *= s2(lin(0.1, 0.7, zur));
  const off = 160 * (1 - zur);
  // the house THU, left
  const [x, y] = [130 - off, 640];
  form(ctx, poly(-60, y, W + 120, 500), '#1f2766', sh(0, y - 4, 0, y + 110, '#7f8cd0', 0.5), sh(0, H + 40, 0, 800, '#0d1240', 0.7));
  halo(ctx, x + 190, y - 150, 430, '#ffb968', 0.75 * thu);
  form(ctx, [[x - 34, y - 280], [x + 190, y - 440], [x + 414, y - 280]], '#241c50', sh(x, y - 300, x + 190, y - 440, '#3a4486', 0.5 * (1 - thu)), sh(x, y - 300, x + 190, y - 440, '#e09a70', 0.5 * thu));
  form(ctx, poly(x, y - 284, 380, 288), step('#1a2158', '#4a3468', thu), sh(x + 384, 0, x + 200, 0, '#3a4486', 0.5 * (1 - thu)), sh(x + 384, 0, x + 200, 0, '#e09a70', 0.5 * thu));
  for (const wx of [34, 262]) form(ctx, poly(x + wx, y - 128, 84, 88), step('#080b2a', '#ffe2a0', thu));
  form(ctx, poly(x + 152, y - 132, 78, 136), step('#080b2a', '#ffd58a', thu), sh(0, y, 0, y - 80, '#a8603a', 0.4 * thu));
  form(ctx, rrPts(x + 60, y - 262, 260, 108, 12, 40), step('#39417c', '#f3e6c8', thu));
  type(ctx, 'THU', x + 190, y - 174, { size: 108, align: 'center', color: step('#141a4c', '#1b1f4a', thu) });
  // the sea, cut open, right
  const { w, h } = MEER; const mx = MEER.x + off; const my = 290;
  form(ctx, (q) => { q.moveTo(mx, H + 40); q.lineTo(mx, my + 14); for (let i = 0; i <= 20; i += 1) q.lineTo(mx + (i / 20) * w, my + 9 * Math.sin(i * 1.1 + t * 1.8)); q.lineTo(mx + w, H + 40); q.closePath(); }, '#1f3f86', sh(0, my - 10, 0, my + 260, '#5fa6d8', 0.6), sh(0, H, 0, my + 240, '#0a1040', 0.9));
  form(ctx, (q) => blob(q, [[mx - 420, 640, 1], [mx - 300, 636], [mx - 220, 600], [mx - 150, 520], [mx - 90, 360], [mx - 30, my - 14], [mx + 46, my + 4], [mx + 60, 470], [mx + 120, 760], [mx + 260, H + 60, 1], [mx - 420, H + 60, 1]]), '#1f2766', sh(mx - 60, my - 30, mx + 10, my + 150, '#a9b2ea', 0.7), sh(mx + 230, 0, mx + 40, 0, '#0d1240', 0.8), sh(0, H + 40, 0, 800, '#0d1240', 0.7)); // the shore
  K.wal(ctx, mx + 270, my + 112, 390, { t }); K.wal(ctx, mx + 470, my + 300, 430, { t, flip: true });
  K.punktlinie(ctx, [mx + 350, my + 66], [mx + 520, my + 206], { riss, t, n: 9, r: 10 });
  K.punktlinie(ctx, [mx + 210, my + 196], [mx + 330, my + 330], { riss: clamp(riss * 1.2 - 0.15), t: t + 1, n: 9, r: 10 });
  ctx.restore();
}
const LOEFFEL16 = [[560, 752, 176], [960, 776, 206], [1360, 752, 176], [250, 786, 140], [1670, 786, 140]];
function loeffel16(ctx, t, s) {
  const hunger = s.w('hunger') - 0.1;
  LOEFFEL16.forEach(([x, y, size], i) => {
    const up = at(t, s.w('news from') + 0.75 + i * 0.07, 0.8, (v) => 1 - (1 - clamp(v)) ** 3 * Math.cos(3.6 * v));
    if (up <= 0) return;
    const spark = s2(lin(hunger + i * 0.05, hunger + 0.4 + i * 0.05, t));
    const yy = y + (1 - up) * 560;
    form(ctx, (q) => q.ellipse(x, 1010, size * 0.6, 18, 0, 0, 7), rgba('#050722', 0.6 * clamp(up)));
    halo(ctx, x, yy, size * 1.2, '#ffcf8a', 0.32 * spark);
    loeffel(ctx, x, yy, size, { funke: 0.12 + 0.88 * spark, long: 3.6 });
  });
}
const wolkenbank = () => art('s6 wolkenbank', 1320, 600, (c) => K.wolke(c, 660, 360, 1200, { text: 0 }));
/** Up through the cloud: the cloud fills the picture, behind it stands the switch */
const wolkeReisst = { k: 'fn', lead: 0.45, dur: 1.2, fn(ctx, u, before, after, t, s) {
  const next = folgt(s, '6.15', '6.17');
  const e = q4(u);
  if (e < 0.74) { ctx.save(); ctx.translate(0, 620 * e); before(ctx); ctx.restore(); }
  if (e > 0.5) { ctx.save(); ctx.globalAlpha *= s2(lin(0.5, 0.74, e)); ctx.translate(0, -160 * (1 - e)); schalterwelt(ctx, t, next); ctx.restore(); }
  for (const [i, bx, by, w, dir] of [[0, 520, 560, 1500, -1], [1, 1480, 480, 1500, 1], [2, 900, 860, 1900, -1], [3, 1000, 170, 1700, 1]]) {
    const inn = s2(lin(0, 0.5, u)); const out = s2(lin(0.5, 1, u));
    const [cx, cy] = [bx + dir * 1900 * out, by - 1100 * (1 - inn) * (i === 2 ? 0.9 : 1) + 200 * out];
    if (Math.abs(cx - 960) < 960 + w * 0.52 && cy > -w * 0.2) ctx.drawImage(wolkenbank(), cx - w * 0.55, cy - w * 0.3, w * 1.1, w * 0.5);
  }
} };

// ── 6.17 · the pharmacy. Light: from the left behind the spoon, through the brown glass ──
const FL = { x: 604, y: 262, k: 0.46 };
const LOEFFEL17 = [380, 420, 330];
function apotheke17(ctx, t, s, { label = 1 } = {}) {
  const k = 1 + 0.03 * lin(s.a - 0.5, s.b, t);
  scaled(ctx, -1100 * (k - 1), -480 * (k - 1), k, (c) => {
    scaled(c, FL.x, FL.y, FL.k, (q) => K.apotheke(q, { label }));
    form(c, (q) => q.ellipse(LOEFFEL17[0] + 30, 905, 190, 20, 0, 0, 7), rgba('#0e0b26', 0.6));
    halo(c, LOEFFEL17[0] - 60, LOEFFEL17[1], 420, '#ffcf8a', 0.3);
    const [x, y, z] = LOEFFEL17;
    c.save(); c.beginPath(); c.rect(-100, -100, W + 200, 1000 + 0); c.clip();
    loeffel(c, x, y + 9 * Math.sin(t * 0.9) * 0, z, { funke: 1, long: 3.0 });
    c.restore();
  });
}
const loeffelZuLoeffel = { k: 'fn', lead: 0.7, dur: 1.05, fn(ctx, u, before, after) {
  const [x, y, z] = LOEFFEL16[1]; const [a, b, zz] = LOEFFEL17;
  durch(ctx, u, before, after, [x - z / 3, y - z / 2, z * 0.68, z], [a - zz / 3, b - zz / 2, zz * 0.68, zz], [700, 90, 612, 900], { mid: 0.55, soft: 0.1 });
} };
/** The camera goes up to the label, and the label speaks */
const insEtikett = { k: 'fn', lead: 0.4, dur: 0.85, fn(ctx, u, before, clip, t, s) {
  const e = q4(lin(0, 0.92, u)); const k0 = 1 + 0.03 * lin(s.a - 0.5, s.b, t);
  const z0 = FL.k * k0; const [x0, y0] = [FL.x * k0 - 1100 * (k0 - 1), FL.y * k0 - 480 * (k0 - 1)];
  const z = Math.exp(mix(Math.log(z0), 0, e)); const g = (z - z0) / (1 - z0);
  const [ox, oy] = [mix(x0, 0, g), mix(y0, 0, g)];
  ctx.save(); ctx.translate(ox, oy); ctx.scale(z / z0, z / z0); ctx.translate(-x0, -y0); apotheke17(ctx, t, s, { label: 1 - s2(lin(0.12, 0.42, u)) }); ctx.restore();
  const put = (a, box) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(ox, oy); ctx.scale(z, z); ctx.beginPath(); ctx.rect(...box); ctx.clip(); clip(ctx); ctx.restore(); };
  put(s2(lin(0.36, 0.66, u)), [K.ETIKETT[0], K.ETIKETT[1], K.ETIKETT[2], K.ETIKETT[2]]);
  put(s2(lin(0.6, 1, u)), [-10, -10, W + 20, H + 20]);
} };


// ── 6.19 · a net of questions. Light: from the surface above ──
const wasser = () => art('s6 wasser', W + 200, H + 200, (c) => {
  c.drawImage(plate(W + 200, H + 200, (x, y) => 0.06 + 0.88 * Math.exp(-((Math.hypot((x - 760) * 0.52, y * 0.8) / 560) ** 1.4)), [[0, '#081238'], [0.3, '#124a72'], [0.62, '#2f8f9f'], [0.85, '#9fdcc8'], [1, '#f4fbdc']], { grain: 0.26, seed: 761 }), 0, 0);
  c.translate(100, 100);
  for (const [x, w, b, a] of [[420, 90, -260, 0.12], [620, 150, -60, 0.16], [860, 80, 180, 0.12], [1060, 130, 480, 0.1]]) form(c, [[x, -100], [x + w, -100], [x + w * 2.6 + b, H + 100], [x + b - w, H + 100]], rgba('#eafbe0', a), sh(0, -100, 0, 700, '#f4fbdc', a * 1.6));
}, 1);
const FISCHE = [[330, 330, 210, 0.2, 0, 0], [560, 610, 250, -0.3, 1, 1], [830, 300, 190, 0.5, 0, 2], [1010, 560, 270, -0.12, 1, 0], [1260, 330, 210, 0.3, 0, 3], [1450, 640, 240, -0.4, 1, 2], [720, 800, 200, 0.1, 0, 3], [1640, 400, 190, -0.2, 1, 1], [270, 720, 190, -0.3, 0, 2], [1200, 800, 190, 0.35, 0, 1]];
const FARBE = [['#d9a24e', '#fff0c0', '#6a3a30'], ['#8d78b8', '#f0ddff', '#3a2a62'], ['#7fb08a', '#f4ffd0', '#1f4a50'], ['#d98a9a', '#ffe6dc', '#5a2f5c']];
const LOCHI = [6, 2]; // the mesh that is too wide
const netzOrt = (t, zu = 0) => (i, j) => {
  const [u, v] = [i / 12, j / 6];
  const pull = 26 * Math.sin(t * 1.1 + u * 5) + 12 * Math.sin(t * 1.7 + v * 4);
  let x = 960 + (u - 0.5) * 2050 * (1 - 0.1 * v) + pull * 0.4;
  let y = -60 + v * 960 + 150 * Math.sin(Math.PI * u) * v + pull * 0.6;
  const [hx, hy] = [960 + ((LOCHI[0] + 0.5) / 12 - 0.5) * 1950, -60 + ((LOCHI[1] + 0.5) / 6) * 960 + 70];
  const away = Math.hypot(x - hx, y - hy) || 1; const push = 62 * Math.exp(-((away / 190) ** 2)) * (1 - zu);
  x += ((x - hx) / away) * push; y += ((y - hy) / away) * push;
  return [x, y];
};
const LOCHORT = [960 + ((LOCHI[0] + 0.5) / 12 - 0.5) * 1950, -60 + ((LOCHI[1] + 0.5) / 6) * 960 + 70];
function netzbild(ctx, t, s) {
  const k = 1 + 0.04 * s2(lin(s.a - 0.6, s.b + 0.6, t));
  const u = lin(s.a - 0.25, s.b + 0.5, t);
  const fx = mix(1750, 60, u ** 0.95); const fy = LOCHORT[1] + 190 * (fx - LOCHORT[0]) / 900 + 24 * Math.sin(t * 3.4);
  scaled(ctx, -LOCHORT[0] * (k - 1), -LOCHORT[1] * (k - 1), k, (c) => {
    c.drawImage(wasser(), -100, -100);
    for (let i = 0; i < 7; i += 1) K.fisch(c, ((i * 317 + t * 26 * (1 + i % 3)) % 2200) - 140, 180 + ((i * 211) % 720), 74 + (i % 3) * 16, { t: t + i, col: ['#1a5a80', '#4fa0b0', '#0c2a56'], eilig: 0.6 });
    const behind = fx > LOCHORT[0] - 20;
    const frei = () => K.fisch(c, fx, fy, 300, { t: t * 1.4, flip: true, rot: 0.1 * Math.cos(t * 3.4), col: ['#9fe6ee', '#ffffff', '#2f7a9a'], glow: 1 });
    FISCHE.forEach(([x, y, l, rot, flip, col], i) => { const z = 9 * Math.sin(t * 6 + i * 2); if (i % 2) K.fisch(c, x + z, y, l, { t: t * 1.3 + i, rot: rot + 0.07 * Math.sin(t * 8 + i), flip: !!flip, col: FARBE[col] }); });
    if (behind) frei();
    K.fragennetz(c, netzOrt(t), 13, 7);
    FISCHE.forEach(([x, y, l, rot, flip, col], i) => { const z = 9 * Math.sin(t * 6 + i * 2); if (!(i % 2)) { K.fisch(c, x + z, y, l, { t: t * 1.3 + i, rot: rot + 0.07 * Math.sin(t * 8 + i), flip: !!flip, col: FARBE[col] }); const o = netzOrt(t); const near = Math.round(((x / 960 - 1) * 960 / 2050 + 0.5) * 12); c.strokeStyle = '#c9a468'; c.lineWidth = 5; c.beginPath(); const p = o(near, 0); const q = o(near, 6); c.moveTo(x + z - 6, y - l * 0.24); c.quadraticCurveTo(x + z + 10, y, x + z - 4, y + l * 0.24); c.stroke(); void p; void q; } });
    if (!behind) frei();
  });
}
/** The label comes off the bottle, its paper threads are the net */
const etikettWirdNetz = { k: 'fn', lead: 0.4, dur: 1.05, fn(ctx, u, clip, after, t, s) {
  const next = folgt(s, '6.19', '6.20');
  const [x, y, z] = K.ETIKETT;
  const flood = s2(lin(0.05, 0.55, u));
  if (u < 0.3) clip(ctx);
  if (flood < 1) { ctx.save(); ctx.globalAlpha *= s2(lin(0, 0.26, u)); K.apotheke(ctx, { label: 0 }); ctx.restore(); }
  if (flood > 0) { // the water rises
    const top = mix(H + 60, -80, flood);
    ctx.save(); ctx.beginPath(); ctx.moveTo(-20, H + 40); for (let i = 0; i <= 24; i += 1) ctx.lineTo(-20 + (i / 24) * (W + 40), top + 20 * Math.sin(i * 0.8 + u * 14)); ctx.lineTo(W + 20, H + 40); ctx.closePath(); ctx.clip();
    after(ctx); ctx.restore();
  }
  const go = s2(lin(0.1, 0.95, u)); const k = mix(1, 0.3, go); const a = 1 - lin(0.7, 0.95, u);
  const [cx, cy] = [x + z / 2, y + z / 2];
  if (a > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(mix(cx, 1010, go), mix(cy, 640, go) - 60 * Math.sin(Math.PI * go)); ctx.rotate(0.09 * Math.sin(go * 4.2)); ctx.scale(k, k); ctx.translate(-cx, -cy); ctx.beginPath(); ctx.rect(x, y, z, z); ctx.clip(); clip(ctx); ctx.restore(); }
  void next;
} };

// ── 6.20 · it keeps its mouth shut. Light: what is still behind the zip, then the machine's own cyan ──
const TIEF = 1220; // how far down the ground floor is
const TEPPICH = [[880, 690], [1840, 640], [2010, 905], [780, 960]];
const keller = () => art('s6 keller', W + 200, 1300, (c) => {
  c.translate(100, 100);
  form(c, poly(-100, -100, W + 200, 100), '#22346e', sh(0, -4, 0, -60, '#6a86bc', 0.6)); form(c, poly(-100, -20, W + 200, 40), '#0a1038');
  c.drawImage(plate(W + 200, 640, (x, y) => 0.06 + 0.5 * Math.exp(-((Math.hypot((x - 700) * 0.7, y - 560) / 420) ** 1.5)), [[0, '#070a26'], [0.4, '#142a5a'], [0.75, '#2a6a90'], [1, '#7fd0e4']], { grain: 0.28, seed: 771 }), -100, 16);
  for (let i = 0; i < 5; i += 1) { const x = 60 + i * 400; form(c, poly(x, 120, 230, 420), '#0c1440', sh(x < 640 ? x + 240 : x - 10, 0, x + 115, 0, '#4fa8c4', 0.4)); for (let k = 0; k < 7; k += 1) for (let q = 0; q < 9; q += 1) if ((k * 7 + q * 5 + i * 3) % 4) form(c, poly(x + 22 + q * 21, 150 + k * 54, 11, 6), (k + q) % 5 ? '#2f7f9f' : '#a9f2ff'); }
  c.drawImage(plate(W + 200, 660, (x, y) => 0.06 + 0.66 * Math.exp(-((Math.hypot((x - 640) * 0.6, (y - 180) * 1.3) / 380) ** 1.5)), [[0, '#070a26'], [0.4, '#16305e'], [0.75, '#2f7f9f'], [1, '#a9ecf4']], { grain: 0.3, seed: 772 }), -100, 540);
  form(c, poly(-100, 532, W + 200, 16), '#0a1038');
});
const SCHERBEN = Array.from({ length: 13 }, (_, i) => { const r = prng(780 + i); return { x: 400 + r() * 380, y: 700 + r() * 210, s: 26 + r() * 46, rot: r() * 6, w: r() }; });
const fegen = (t, s) => s2(lin(s.w('might hide') - 0.1, s.w('near misses') + 0.35, t));
const kellerzug = (t, s) => 1 + 0.09 * lin(s.w('clever') + 0.2, s.b + 0.8, t);
function untenDrin(c, t, s) {
  const kz = kellerzug(t, s); c.translate(900 * (1 - kz), 760 * (1 - kz)); c.scale(kz, kz);
  c.drawImage(keller(), -100, -100);
  const go = fegen(t, s);
  const lift = s2(lin(0.12, 0.4, go)) * (1 - s2(lin(0.82, 1, go)));
  const done = s2(lin(0.8, 1, go));
  const lx = mix(210, 800, go); const ly = 760;
  // the broken glass: goes ahead of the light
  const frag = (f, i) => { const px = Math.max(f.x, lx + 130 + 250 * f.w); const y = f.y + 0.02 * (px - f.x); const spin = f.rot + (px - f.x) * 0.012; form(c, [[px + f.s * Math.cos(spin), y + f.s * 0.5 * Math.sin(spin)], [px + f.s * 0.9 * Math.cos(spin + 2.2), y + f.s * 0.45 * Math.sin(spin + 2.2)], [px + f.s * 0.7 * Math.cos(spin + 4), y + f.s * 0.35 * Math.sin(spin + 4)]], '#bfe9f4', sh(px - f.s, y - f.s, px + f.s * 0.4, y + f.s * 0.3, '#ffffff', 0.9), sh(px + f.s, y + f.s, px, y, '#2f6f9a', 0.6)); void i; };
  form(c, [[TEPPICH[3][0] + 12, TEPPICH[3][1] + 16], [TEPPICH[2][0] + 20, TEPPICH[2][1] + 22], [TEPPICH[1][0], TEPPICH[1][1]], [TEPPICH[0][0], TEPPICH[0][1]]], rgba('#050722', 0.6));
  if (lift > 0) form(c, [[TEPPICH[0][0] + 90, TEPPICH[0][1]], [TEPPICH[0][0] - 10, TEPPICH[0][1] - 130 * lift], [TEPPICH[3][0] - 10, TEPPICH[3][1] - 170 * lift], [TEPPICH[3][0] + 150, TEPPICH[3][1]]], '#050722');
  if (go < 1) { // what is left of the glass, and its pieces
    const px = Math.max(430, lx + 190); const a = 0.1 + (px - 430) * 0.004;
    if (go < 0.86) { c.save(); c.translate(px, 800); c.rotate(-0.28 + a * 0.5); c.scale(1.25, 1.25); form(c, [[-62, 0], [-78, -120], [-44, -92], [-26, -168], [4, -104], [34, -150], [52, -96], [80, -128], [62, 0]], rgba('#9fdcee', 0.55), sh(-80, 0, -10, 0, '#ffffff', 0.9), sh(80, 0, 20, 0, '#2f6f9a', 0.7)); form(c, (q) => q.ellipse(0, 0, 62, 17, 0, 0, 7), '#d9f6ff', sh(0, 18, 0, -10, '#2f6f9a', 0.5)); c.restore(); }
    SCHERBEN.forEach(frag);
  }
  teppich(c, lift);
  if (done > 0) for (const [bx, by, bw] of [[1010, 800, 120], [1120, 850, 90]]) form(c, (q) => q.ellipse(bx, by, bw, 26, -0.05, 0, 7), rgba('#1b1f4a', 0.0), sh(bx, by - 30, bx, by + 6, '#fff3cf', 0.5 * done), sh(bx, by + 34, bx, by, '#1b1f4a', 0.6 * done));
  // the light that sweeps: perfect, it glides
  halo(c, lx, ly, 520, P.c1, 0.75);
  form(c, (q) => q.ellipse(lx, ly + 96, 150, 24, 0, 0, 7), rgba('#eafcff', 0.6));
  form(c, [[lx + 40, ly - 60], [lx + 330, ly - 6], [lx + 350, ly + 150], [lx + 40, ly + 90]], rgba(P.c1, 0.22), sh(lx + 20, 0, lx + 340, 0, '#eafcff', 0.4));
  perle6(c, lx, ly);
}
const perle6 = (c, x, y) => { form(c, circlePts(x, y, 92, 90), P.c1, orb(x - 24, y - 26, 110, '#ffffff', 0.95), sh(x + 100, y + 100, x + 10, y + 10, '#1f7fae', 0.8)); };
/** The carpet has the pattern of fields. lift 0..1 = its left edge is up */
function teppich(c, lift = 0) {
  const q = [[TEPPICH[0][0] + 90 * lift, TEPPICH[0][1]], TEPPICH[1], TEPPICH[2], [TEPPICH[3][0] + 150 * lift, TEPPICH[3][1]]];
  c.drawImage(teppichBild(), -100, -100);
  if (lift > 0.004) { // the bent corner covers the first piece
    form(c, [TEPPICH[0], q[0], q[3], TEPPICH[3]], '#050722');
    form(c, (z) => { const [A, D] = [TEPPICH[0], TEPPICH[3]]; z.moveTo(...q[0]); z.quadraticCurveTo(A[0] + 96, A[1] - 150 * lift, A[0] - 30, A[1] - 128 * lift); z.lineTo(D[0] - 40, D[1] - 178 * lift); z.quadraticCurveTo(D[0] + 156, D[1] - 200 * lift, ...q[3]); z.closePath(); }, '#c9a06a', sh(0, TEPPICH[0][1] - 180, 0, TEPPICH[3][1], '#fff0c0', 0.5), sh(q[3][0], 0, TEPPICH[3][0], 0, '#4a3f7a', 0.7));
  }
}
const LAND = { nah: [[-400, 988], [2100, 173], [3300, 1500], [-900, 1900]], fern0: [[-400, 988], [2100, 173], [2100, 173], [-400, 988]], fern: [[-400, 988], [2100, 173], [2260, 116], [-900, 116]] };
const teppichBild = () => art('s6 teppich', W + 200, H + 200, (c) => { c.translate(100, 100); K.felder(c, K.ebene(TEPPICH), { fine: 1, dim: 0.12 }); const p = TEPPICH; for (const [a, b] of [[p[0], p[1]], [p[1], p[2]], [p[2], p[3]], [p[3], p[0]]]) form(c, limb([a, b], [7, 7], 8), '#e9c890'); for (let i = 0; i <= 26; i += 1) for (const [a, b, d] of [[p[1], p[2], 1], [p[0], p[3], -1]]) { const [x, y] = [mix(a[0], b[0], i / 26), mix(a[1], b[1], i / 26)]; form(c, limb([[x, y], [x + d * 26, y + 6]], [2.4, 1.6], 6), '#e9c890'); } });
const maulzu = (t, s) => s2(lin(s.w('keep its') - 0.05, s.w('shut') + 0.12, t));
const hinunter = (t, s) => TIEF * q4(lin(s.w('clever') - 0.42, s.w('clever') + 0.72, t));
function schweigen(ctx, t, s) {
  const zu = maulzu(t, s);
  const y = hinunter(t, s);
  const ruck = 9 * ring(t - s.w('shut') - 0.12, 3, 7);
  if (y < H + 60) { ctx.save(); ctx.translate(0, -y); ctx.drawImage(K.front(), -100, -100); K.maul(ctx, { zu, t, ruck }); ctx.restore(); }
  if (y > 60) { ctx.save(); ctx.translate(0, TIEF - y); untenDrin(ctx, t, s); ctx.restore(); }
}
/** The fish has swum through the mesh, the mesh is a window of the lab */
const mascheWirdFenster = { k: 'fn', lead: 0.3, dur: 1.05, fn(ctx, u, before, after) { durch(ctx, u, before, after, [LOCHORT[0] - 80, LOCHORT[1] - 74, 160, 150], [628, 830, 112, 110], [560, 120, 800, 780], { mid: 0.5, soft: 0.1, blitz: '#124a72' }); } };

// ── 6.21 · the land. Light: the sun at the horizon, and what comes out of the ground ──
const himmel21 = () => art('s6 himmel21', W + 200, 700, (c) => { c.drawImage(plate(W + 200, 700, (x, y) => 0.1 + 0.9 * Math.exp(-((Math.hypot((x - 640) * 0.45, y - 230) / 300) ** 1.3)), [[0, '#4a4a92'], [0.35, '#a9789a'], [0.65, '#f59a72'], [1, '#ffcf8f']], { grain: 0.22, seed: 791 }), 0, 0); });
const landNah = () => art('s6 land nah', W + 200, H + 200, (c) => { c.translate(100, 100); K.felder(c, K.ebene(LAND.nah), {}); });
const landFern = () => art('s6 land fern', W + 200, H + 200, (c) => { c.translate(100, 100); K.felder(c, K.ebene(LAND.fern), { cols: 11, rows: 7, seed: 757, gleich: [[-420, 2150], 0.35] }); form(c, poly(-100, 100, W + 200, 420), null, sh(0, 110, 0, 300, '#ffe0b4', 0.6)); });
/** Cracks in the ground: middle [x, y] in the picture, half length, slope, who kneels there, when it is mended */
const RISSE = [[640, 838, 210, -0.12, 'you', 0.2, 250, 0], [1190, 640, 190, -0.3, 'rival', 0.55, 200, 1], [1500, 860, 260, 0.1, 'girl', 1.0, 250, 0], [980, 985, 220, -0.2, 'captain', 1.4, 290, 1], [1640, 560, 130, -0.2, 'engineer', 0.8, 160, 0], [1370, 470, 100, -0.35, 'father', 1.3, 128, 1], [1790, 700, 120, -0.1, 'daughter', 1.7, 190, 1], [1650, 372, 70, -0.35, 'woman1926', 0.5, 92, 0]];
const rissLinie = memo('s6 risse', () => RISSE.map(([x, y, l, m], n) => { const r = prng(800 + n); return Array.from({ length: 12 }, (_, i) => { const u = i / 11 * 2 - 1 + (i && i < 11 ? (r() - 0.5) * 0.13 : 0); return [x + u * l, y + u * l * m, (r() < 0.8 ? (i % 2 ? 1 : -1) : (i % 2 ? -0.4 : 0.4)) * (0.1 + r()) * l * 0.12]; }); }));
function riss(c, n, mended, t) {
  const line = rissLinie[n]; const l = RISSE[n][2];
  const done = (i) => s2(lin(i / 11 - 0.12, i / 11 + 0.12, mended * 1.24 - 0.12));
  const pts = line.map(([x, y, o], i) => [x, y + o * (1 - done(i))]);
  const wide = (i) => mix(i === 0 || i === 11 ? 1 : l * (0.035 + 0.05 * Math.sin(Math.PI * i / 11)) * (i % 3 ? 1 : 0.6), l * 0.014 + 2, done(i));
  const open = 1 - s2(mended);
  halo(c, RISSE[n][0], RISSE[n][1], l * 1.7, '#ffd58a', 0.85 - 0.3 * mended, { flat: 0.42 });
  const gap = (extra) => [...pts.map(([x, y], i) => [x - (i % 2) * l * 0.02, y - wide(i) - extra]), ...pts.map(([x, y], i) => [x + (i % 2) * l * 0.025, y + wide(i) + extra * 0.4]).reverse()];
  if (open > 0.02) form(c, gap(l * 0.035 * open), rgba('#2a1c4a', 0.9));
  if (open > 0.02) for (const i of [3, 6, 8]) { const [x, y] = pts[i]; const d = i % 2 ? 1 : -1; const k = 1 - done(i); if (k > 0.05) form(c, [[x - l * 0.03, y], [x + l * 0.09 * k, y + d * l * 0.11 * k], [x + l * 0.17 * k, y + d * l * 0.2 * k], [x + l * 0.04, y]], '#ffd58a'); }
  form(c, gap(0), '#ffe2a0', orb(RISSE[n][0], RISSE[n][1], l, '#fffbe6', 0.95));
  c.strokeStyle = '#fff6d8'; c.lineWidth = Math.max(2, l * 0.016); c.beginPath();
  pts.forEach(([x, y], i) => { const a = done(i); if (a > 0.5 && i % 2) { c.moveTo(x - l * 0.016, y - l * 0.042 * a); c.lineTo(x + l * 0.016, y + l * 0.042 * a); } }); c.stroke();
  void t;
}
const KANTE = [[300, 760], [1620, 330]];
const LANG = [[-420, 760 + 720 * 430 / 1320], [2200, 760 - 1900 * 430 / 1320]];
const WEITER = (s) => s.w('you can go on') - 0.05;
function land(ctx, t, s) {
  const grow = q4(lin(WEITER(s), WEITER(s) + 1.0, t));
  const aus = s.r('S.01');
  const night = s2(lin(aus - 0.95, aus - 0.12, t));
  const drift = 0;
  if (night < 1) {
    const zoom = mix(1.13, 1, s2(lin(s.a - 0.8, WEITER(s) - 0.3, t)) ** 0.9);
    ctx.save(); ctx.translate(960 * (1 - zoom), 545 * (1 - zoom)); ctx.scale(zoom, zoom);
    ctx.drawImage(himmel21(), -100, -100);
    halo(ctx, 560, 118, 420, '#fff0c4', 0.5);
    form(ctx, circlePts(560, mix(150, 96, lin(s.a - 0.5, WEITER(s) + 1, t)), 92, 80), '#fffbe6', sh(0, 200, 0, 90, '#ffe2a0', 0.7));
    // where there was no land yet: the dark water of the morning
    form(ctx, poly(-20, 116, W + 40, 1000), '#4a5a9c', sh(560, 100, 560, 520, '#ffcf9a', 0.75), sh(0, 1100, 0, 420, '#1f2a6a', 0.75));
    for (let i = 0; i < 22; i += 1) { const r = prng(820 + i); const y = 140 + 620 * r() ** 1.6; const x = 560 + (r() - 0.5) * (260 + y); const l = 16 + y * 0.12 * r(); form(ctx, limb([[x - l, y], [x + l, y + 1]], [0.6, 0.6 + y * 0.004], 6), rgba('#fff0cc', 0.35 + 0.3 * Math.sin(t * 2 + i))); }
    if (grow > 0) {
      ctx.save();
      // the new land comes out from the old edge and runs to the horizon
      const p = K.ebene(LAND.fern); const [yy0, yy1] = [p(0.35, 0)[1], p(0.35, 1)[1]]; let [v, hi] = [0, 1]; for (let i = 0; i < 18; i += 1) { const m = (v + hi) / 2; if (p(0.35, m)[1] > mix(yy0, yy1, grow)) v = m; else hi = m; } if (grow >= 1) v = 1;
      ctx.beginPath(); ctx.moveTo(...LANG[0]); ctx.lineTo(...LANG[1]); const steps = 24; for (let i = steps; i >= 0; i -= 1) { const wave = clamp(v * (1 - 0.3 * (0.5 + 0.5 * Math.sin(i * 1.7)) * (1 - v))); ctx.lineTo(...p(i / steps, wave)); } ctx.closePath(); ctx.clip();
      ctx.drawImage(landFern(), -100, -100);
      for (const [a, b, c2, d] of [[0.14, 0.2, 0.34, 0.5], [0.42, 0.5, 0.66, 0.36], [0.2, 0.72, 0.5, 0.8], [0.6, 0.7, 0.9, 0.62]]) { const w = lin(0.7, 1, grow); form(ctx, limb([p(a, b), p((a + c2) / 2, (b + d) / 2 + 0.03), p(c2, d)], [3.4 * w, 4 * w, 3 * w], 30), rgba('#ffe9b4', w)); }
      ctx.restore();
    }
    // the old land, thick as a carpet
    form(ctx, [LANG[0], LANG[1], [LANG[1][0], LANG[1][1] - 12], [LANG[0][0], LANG[0][1] - 26]], rgba('#3a2a5a', 0.85 * (1 - grow)));
    ctx.save(); ctx.beginPath(); ctx.moveTo(...LANG[0]); ctx.lineTo(...LANG[1]); ctx.lineTo(W + 400, H + 400); ctx.lineTo(-400, H + 400); ctx.closePath(); ctx.clip();
    ctx.drawImage(landNah(), -100, -100);
    form(ctx, ALL, rgba('#2a2470', mix(0.42, 0.12, grow)), sh(300, 0, 1500, 900, '#ffcf9a', 0.0)); // before sunrise the ground is still blue, so one sees what comes out of it
    ctx.restore();
    RISSE.forEach(([x, y, l, m, who, when, h, flip], i) => {
      const mended = lin(s.a + 0.35 + when, s.a + 1.75 + when, t);
      riss(ctx, i, mended, t);
      K.kniet(ctx, x + (flip ? 0.42 : -0.42) * l, y + (flip ? 0.42 : -0.42) * l * m - h * 0.06, h, WHO[who].look, { t: t + i, flip: !!flip, arbeit: 1 - 0.8 * lin(0.9, 1, mended), hair: WHO[who].look.hair });
    });
    ctx.restore();
  }
  // the seam of old and new land
  const seam = s2(lin(WEITER(s) - 0.35, WEITER(s) + 0.6, t));
  if (night > 0) form(ctx, ALL, rgba(NACHT, night));
  if (seam > 0) { // at the very end it is the edge with which the hall begins: 12 px, its glow below it
    const long = Math.hypot(1320, 430); const far = s2(lin(0.1, 0.95, night));
    const [x0, x1] = [mix(0, -700, far), mix(long * seam, 2200, far)];
    ctx.save(); ctx.translate(...KANTE[0]); ctx.rotate(Math.atan2(-430, 1320));
    if (night < 1) form(ctx, poly(x0, -22, x1 - x0, 44), null, (c) => { const g = c.createLinearGradient(0, -22, 0, 34); g.addColorStop(0, rgba('#ffd58a', 0)); g.addColorStop(0.42, rgba('#ffd58a', 0.5 * (1 - night))); g.addColorStop(1, rgba('#ffd58a', 0)); c.fillStyle = g; c.fillRect(x0, -22, x1 - x0, 60); });
    if (night > 0) form(ctx, poly(x0, 0, x1 - x0, 200), null, sh(0, 0, 0, 26, '#ffd58a', 0.75 * night));
    form(ctx, poly(x0, 0, x1 - x0, 12), mixHex('#fff0c4', '#ffd58a', s2(night)));
    ctx.restore();
  }
  void drift;
}
/** The carpet lifts, comes up to us and is the land */
const teppichWirdLand = { k: 'fn', lead: 0.55, dur: 1.4, fn(ctx, u, before, after, t, s) {
  const e = q4(lin(0.02, 0.86, u)); const kz = kellerzug(t, s);
  const quad = TEPPICH.map(([px, py]) => [900 + (px - 900) * kz, 760 + (py - 760) * kz]).map((p, i) => { const n = [[-400, 988], [2100, 173], [3300, 1500], [-900, 1900]][i]; const l = i === 0 || i === 3 ? 0.85 : 1.1; const v = clamp(e ** l); return [mix(p[0], n[0], v), mix(p[1], n[1], v) - 260 * Math.sin(Math.PI * v) * (i === 0 || i === 1 ? 1 : 0.4)]; });
  if (u < 0.6) before(ctx);
  const back = s2(lin(0.26, 0.58, u));
  if (back > 0) { ctx.save(); ctx.globalAlpha *= back; after(ctx); ctx.restore(); }
  if (u < 0.92) { ctx.save(); ctx.globalAlpha *= 1 - s2(lin(0.72, 0.92, u)); if (e < 0.7) form(ctx, quad.map(([x, y]) => [x + 40, y + 260 * Math.sin(Math.PI * e)]), rgba('#050722', 0.4 * (1 - e))); K.felder(ctx, K.ebene(quad), { fine: 1, dim: 0.12 * (1 - e), schnell: 1 }); ctx.restore(); }
} };

export default () => [
  { id: '6.01', draw: halle, out: sanft(markeFaellt, { von: 0.06 }) },
  { id: '6.02', draw: einfahrt6, out: sanft(pfuetzeWirdStadt) },
  { id: '6.04', draw: newyork, out: sanft(zurAkte) },
  { id: '6.05', draw: ameisenweg, out: sanft(zettelInsAuto) },
  { id: '6.06', pre: PRE, draw: imAuto, out: sanft(kastenWirdLampe) },
  { id: '6.07', draw: bettkante, out: sanft(griffWirdHebel), fast: (s) => [[s.w('no penalty') - 0.2, s.b]] },
  { id: '6.08', draw: hebelbild, out: hebelFaellt, fast: (s) => [[s.b - 0.6, s.b + 0.5]] },
  { id: '6.09', draw: stadtlauf, out: sanft(zettelAufBank), fast: (s) => [[s.a - 0.4, s.w('door to check') + 0.2]] },
  { id: '6.10', draw: schulbank, out: sanft(zettelZuDir), fast: (s) => [[s.w('the airlines') - 0.4, s.b + 0.6]] },
  { id: '6.13', draw: zwischen, out: sanft(tuchWirdMantel) },
  { id: '6.14', draw: spaet, out: sanft(wolkeReisst) },
  { id: '6.15', draw: schalterwelt, out: sanft(loeffelZuLoeffel) },
  { id: '6.17', draw: apotheke17, out: insEtikett, fast: (s) => [[s.a - 0.7, s.a + 0.4], [s.b - 0.4, s.b + 0.5]] },
  { id: '6.19', draw: netzbild, fromClip: etikettWirdNetz, out: sanft(mascheWirdFenster) },
  { id: '6.20', draw: schweigen, out: sanft(teppichWirdLand) },
  { id: '6.21', draw: land },
];
