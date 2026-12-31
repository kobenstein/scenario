// The golden floor in chapter 4: it catches you (4.08), half of all clods come down (4.09), the test with half the pillars (4.10 to 4.12), it breaks (4.13, 4.14).
import { art, clamp, form, halo, kf, lin, mix, mixHex, orb, P, personF, personS, plate, q4, rgba, ring, s2, sh, stage, trace, type, W, H, words, xo } from '../../../../bausatz/index.mjs';
import { CHECK, chances, clod, CLOD_KINDS, crowd, envelope, floorEdge, floorEye, machine, paycheck, pillar, placed, pot, potLevel, stamp, thread, TONE } from './signs.mjs';
import { floorWords } from './s2_parts.mjs';
import { COLD, filmed, ground, inside, longShadow, rect, settle, track } from './s4_parts.mjs';

// ── 4.08, 4.09 · caught, and then half the country ──
const skyArt = () => ground('sky over the floor', (x, y) => 0.1 + 0.78 * Math.exp(-(((y - 900) / 420) ** 2)) * (0.55 + 0.45 * Math.exp(-(((x - 1400) / 900) ** 2))), [[0, '#111d36'], [0.35, '#33496b'], [0.7, '#7e93ad'], [1, '#cfd8dc']], { h: 1400, seed: 408 });
const checkPicture = (haze) => art(`129e little check ${haze}`, CHECK.w / 4, CHECK.h / 4, (c) => { // one paycheck for one clod
  c.scale(0.25, 0.25);
  form(c, rect(10, 10, CHECK.w - 20, CHECK.h - 20), TONE.paper[0], sh(0, CHECK.h + 40, 0, 120, TONE.paper[1], 0.9), sh(CHECK.w, 0, 900, 0, TONE.paper[2], 0.5));
  type(c, 'PAY TO: YOU', 110, 262, { size: 190, color: '#2a2458' });
  c.fillStyle = rgba('#2a2458', 0.6);
  c.fillRect(1240, 150, 400, 110);
  c.fillRect(120, 316, 1500, 14);
  if (haze) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = rgba('#51678a', haze); c.fillRect(0, 0, CHECK.w, CHECK.h); }
}, 1);
/** The others: one clod, one paycheck each, in rows that run to the horizon. every second one comes down */
const LAND = (() => {
  const v = chances(409, 200);
  const list = [];
  for (let row = 0; row < 8; row++) for (let i = -4 - row; i <= 4 + row; i++) {
    const n = list.length;
    const z = 5 + row * 5.4;
    if (row === 0 && Math.abs(i) < 1) continue;
    list.push({ x: i * 5.2 + (row % 2 ? 2.6 : 0) + 1.2 * (v[n % 200] - 0.5), z: z + 1.6 * (v[(n + 50) % 200] - 0.5), up: 1.9 + 0.8 * v[(n + 90) % 200], kind: CLOD_KINDS[1 + (n * 5) % (CLOD_KINDS.length - 1)], seed: 1 + (n % 4), falls: (i + row) % 2 === 0, late: 0.22 * v[(n + 20) % 200], n });
  }
  return list.sort((a, b) => b.z - a.z);
})();
const rubble = Array.from({ length: 13 }, (_, i) => { const v = chances(80 + i, 4); return { a: (i / 13) * 6.28, far: 0.5 + 1.5 * v[0], size: 0.12 + 0.26 * v[1], turn: v[2] * 4, up: 0.4 + 0.9 * v[3] }; });
const LEVEL = 1.02; // metres: this high the ground of your clod hangs over the floor
export function caughtShot(ctx, t, s) {
  const [does, land, half] = [s.w('plan does'), s.w('promised') + 0.02, s.w('half') - 0.05];
  const snap = land - 0.42;
  const rise = lin(s.w('Then I') - 0.35, s.b + 0.5, t);
  const early = lin(s.a - 0.7, s.w('Then I') - 0.2, t);
  const S = stage({ x: kf(rise, [[0, mix(-0.9, -0.55, early)], [1, 0.5, s2]]), h: mix(mix(2.1, 1.75, early), 9.4, s2(rise)), d: mix(mix(8.6, 6.9, early), 20, s2(rise)), yh: mix(mix(500, 520, early), 150, s2(rise)) });
  ctx.drawImage(skyArt(), 0, S.yh - 900);
  floorEye(ctx, S, { x0: -44, x1: 44, z0: -13, z1: 62, plank: 0.95, long: 6, light: [0.2, 1.5, mix(8, 17, rise)], tones: ['#3f3f58', '#b98a3e', '#f6d98a'], fog: '#8195ae' });
  // the others over the floor
  const drop = (item) => { const at = t - half - item.late; return item.falls && at > 0 ? Math.min(1, (at / 0.62) ** 2) : 0; };
  for (const item of LAND) {
    const k = S.k(item.z);
    if (item.z + S.d < 2) continue;
    const down = drop(item);
    const since = t - half - item.late - 0.62;
    const bounce = down >= 1 ? 0.05 * Math.abs(ring(since, 1.6, 6)) : 0;
    const w = 3.1 * k;
    const px = S.X(item.x + 0.05 * Math.sin(t * 0.8 + item.n), item.z);
    if (px < -w || px > W + w) continue;
    const haze = [0, 0.35, 0.6][item.z < 14 ? 0 : item.z < 27 ? 1 : 2];
    const top = S.Y(mix(item.up + 0.9, 0.62, down) + bounce, item.z);
    const [checkY, checkW] = [S.Y(item.up + 4.4, item.z), 3 * k];
    // its shadow and the dust it raises
    form(ctx, (q) => q.ellipse(px, S.Y(-0.25 * down, item.z), w * mix(0.32, 0.46, down), w * mix(0.32, 0.5, down) * Math.max(0.04, S.h / (item.z + S.d)), 0, 0, 7), rgba('#33263f', mix(0.2, 0.5, down)));
    if (down >= 1 && since < 1.1) for (const side of [-1, 1]) form(ctx, (q) => q.ellipse(px + side * w * (0.42 + 0.4 * xo(since / 1.1)), S.Y(0.18 + 0.3 * since, item.z), w * (0.16 + 0.16 * since), w * 0.09, 0, 0, 7), rgba('#e4d3b0', 0.42 * (1 - since / 1.1)));
    const slip = item.falls ? s2(lin(-0.35, 0.25, t - half - item.late)) : 0; // this paycheck is gone
    if (slip < 1) {
      ctx.save();
      ctx.globalAlpha *= 1 - lin(0.6, 1, slip);
      placed(ctx, px, checkY + 1.8 * k * slip * slip, 1, 0.5 * slip + 0.02 * Math.sin(t + item.n), (c) => c.drawImage(checkPicture(haze), -checkW / 2, -checkW * 0.114, checkW, checkW * 0.227));
      ctx.restore();
    }
    for (const side of [-1, 1]) if (slip < 0.55) thread(ctx, [px + side * checkW * 0.4, checkY + 0.3 * k], [px + side * w * 0.46, top], { cut: lin(0.05, 0.55, slip), thick: Math.max(1.4, 0.028 * k), colour: haze ? '#c9b48a' : TONE.thread });
    const tilt = (item.n % 3 === 0 ? 0.2 : item.n % 3 === 1 ? -0.17 : 0.12) * (down >= 1 ? 1 + 0.6 * ring(since, 2, 5) : down * 0.5);
    clod(ctx, px, top, w, { kind: item.kind, seed: item.seed, deep: 0.6, haze, den: haze === 0 ? 0.5 : 0.25, rot: 0.03 * Math.sin(t * 0.7 + item.n) * (1 - down) + tilt });
    const dark = lin(0, 0.35, since) * 0.62; // down there the light goes out
    if (dark > 0) { ctx.save(); ctx.globalAlpha *= dark; clod(ctx, px, top, w, { kind: item.kind, seed: item.seed, deep: 0.6, haze: 0.8, den: 0.25, rot: tilt }); ctx.restore(); }
  }
  // yours: the threads go, the clod falls to pieces, and you stand
  const k = S.k(0);
  const fall = lin(snap, land, t) ** 2;
  const broke = lin(snap + 0.1, land + 0.05, t);
  const sway = 0.035 * Math.sin(t * 1.2) * (1 - fall);
  const you = [S.X(sway, 0), S.Y(LEVEL * (1 - fall), 0)];
  const after = t - land;
  const up = S.Y(4.6, 0);
  if (broke < 1) {
    for (const side of [-1, 1]) thread(ctx, [S.X(side * 0.9, 0), up - 300], [you[0] + side * 1.15 * k, S.Y(LEVEL - 0.2 * fall, 0)], { cut: lin(snap - 0.05, snap + 0.4, t), thick: 5 });
    if (fall < 0.35) clod(ctx, you[0], S.Y(LEVEL * (1 - fall), 0), 2.6 * k, { kind: 'you', seed: 2, deep: 0.62, den: 1.5, rot: sway * 0.4 });
  }
  const burst = lin(snap + 0.2, land + 0.45, t);
  longShadow(ctx, S.X(0, 0), S.Y(0, 0), 1.75 * k * fall, -0.62, 0.17, '#33203a', 0.5 * fall);
  if (burst > 0) for (const { a, far, size, turn, up: high } of rubble) {
    const u = xo(burst);
    const [X, Z] = [Math.cos(a) * far * u * 1.25, Math.sin(a) * far * 0.8 * u - 0.1];
    const y = LEVEL * 0.4 * (1 - burst) + high * Math.sin(Math.PI * Math.min(1, burst * 1.05)) * 0.7;
    const [x, py] = S.pt(X, Math.max(0, y), Z);
    const r = size * S.k(Z);
    placed(ctx, x, py - r * 0.3, 1, turn * u, (c) => form(c, [[-r, 0.2 * r], [-0.6 * r, -0.62 * r], [0.3 * r, -0.75 * r], [r, -0.1 * r], [0.6 * r, 0.5 * r], [-0.5 * r, 0.55 * r]], TONE.earth[0], sh(0, -r, 0, 0.2 * r, TONE.earth[1], 0.9)));
  }
  if (after > 0) {
    halo(ctx, ...S.pt(0, 0, 0), 3.4 * k * xo(after / 0.8), P.g1, 0.55 * (1 - 0.6 * lin(0.3, 1.6, after)), { flat: 0.3 });
    if (after < 1.2) for (const side of [-1, 1]) form(ctx, (q) => q.ellipse(S.X(side * (0.7 + 1.1 * xo(after / 1.2)), 0), S.Y(0.1 + 0.2 * after, 0), 0.5 * k, 0.12 * k, 0, 0, 7), rgba('#f0dfb8', 0.35 * (1 - after / 1.2)));
  }
  const give = 26 * Math.max(0, ring(after, 1.5, 6)); // the knees take it
  personF(ctx, you[0], you[1], 1.75 * k - give * 0.4, { t, back: 1, away: 0.6 * (1 - early * 0.3), lean: 40 * sway * 8, turn: 0.4 * Math.sin(t * 0.9), nod: -0.35 * lin(land - 0.1, land + 0.3, t) + 0.5 * rise, wind: 0.8 * lin(snap, snap + 0.2, t) * (1 - lin(land, land + 0.3, t)), l: 0.6, r: 0.9, shade: 0.65 });
}

// ── 4.10 to 4.12 · the test ──
const SLAB = { x: -260, y: 250, w: 2600, thick: 96 };
const FEET = 690;
const COUNT = 11;
const pillarX = (i) => -20 + i * 200;
const cellarArt = () => art('129e cellar', 2600, 1900, (c) => { // origin −340, −560
  c.drawImage(plate(2600, 1900, (x, y) => (y < 830 ? 0.12 + 0.62 * Math.exp(-(((y - 820) / 330) ** 2)) : 0.1 + 0.4 * Math.exp(-((Math.hypot(x - 1300, (y - 1080) * 2) / 1000) ** 2))), [[0, '#101a30'], [0.4, '#2f4566'], [0.72, '#6f87a6'], [1, '#bccad4']], { grain: 0.26, seed: 410 }), 0, 0);
  form(c, rect(0, 1250, 2600, 660), '#22324f', sh(1500, 1230, 1500, 1420, '#7d93b2', 0.6), sh(0, 1900, 0, 1560, COLD.ink, 0.8));
  for (let i = 0; i < 40; i++) form(c, (q) => q.ellipse(2600 * ((i * 0.618) % 1), 1460 + 380 * ((i * 0.37) % 1), 16 + 20 * ((i * 0.71) % 1), 9, 0, 0, 7), rgba(COLD.ink, 0.35));
}, 1);
const GUTTER = { y: 704, high: 40, end: 1360 };
const POT = { x: 1520, y: 1130, w: 560 };
/** Who lives upstairs: no two of the same height, some take it with both hands */
const UPSTAIRS = [[150, 252, 1], [392, 226, 0, 1], [610, 172, 1], [806, 268, 0], [1076, 244, 1], [1330, 260, 0], [1540, 180, 0], [1748, 240, 1]].map(([x, h, both, sits], i) => ({ x, h, both, sits, look: crowd(i + 3) }));
const testCam = track((s) => [[s.a - 0.7, 1000, 430, 0.94], [s.a + 0.7, 1000, 434, 0.95, (u) => u], [s.w('run the') - 0.1, 960, 400, 1.02, (u) => u], [s.w('payments') + 0.25, 940, 190, 1.16], [s.w('out', 0) + 0.15, 960, 178, 1.2, (u) => u], [s.w('paychecks') - 0.05, 1220, 800, 1.24], [s.b + 0.7, 1420, 900, 1.5, (u) => u]]);
export const testShot = filmed(testCam, (ctx, t, s) => {
  const [take, work, back] = [s.w('Take away'), s.w('machines do'), s.w('far less')];
  ctx.drawImage(cellarArt(), -340, -560);
  halo(ctx, 1000, 700, 1300, '#8fa8c2', 0.25, { flat: 0.4 });
  const out = (i) => (i % 2 ? q4(lin(take + 0.12 * (i >> 1), take + 0.12 * (i >> 1) + 0.85, t)) : 0);
  const sag = 26 * settle(back, s.b + 0.4, t);
  const pillars = [];
  for (let i = 0; i < COUNT; i++) if (i % 2 === 0) pillars.push({ x: pillarX(i), kind: 'checks', w: 104 });
  // a second row far behind goes the same way
  for (let i = 0; i < 15; i++) pillar(ctx, 60 + i * 140, 664, 40, 330, { kind: 'checks', haze: 0.6, grow: 1 - 0.999 * (i % 2 ? q4(lin(take + 0.05 * i, take + 0.05 * i + 0.7, t)) : 0), den: 0.5 });
  const F = floorEdge(ctx, SLAB.x, SLAB.y, SLAB.w, { thick: SLAB.thick, foot: FEET - SLAB.y - SLAB.thick, sag, beams: 34, pillars, den: 1, light: [1000, 700] });
  // every second one sinks into the ground, and a machine comes up in its place. It carries nothing
  for (let i = 1; i < COUNT; i += 2) {
    const down = out(i);
    const x = pillarX(i);
    form(ctx, (q) => q.ellipse(x, FEET + 2, 74, 13, 0, 0, 7), COLD.ink);
    if (down < 1) inside(ctx, rect(x - 90, F.top(x) + SLAB.thick - 4, 180, FEET - F.top(x) - SLAB.thick + 6), (c) => pillar(c, x, FEET + 400 * down, 104, FEET - SLAB.y - SLAB.thick, { kind: 'checks', den: 1 }));
    const rise = bkSoft(lin(work - 0.35 + 0.1 * (i >> 1), work + 0.3 + 0.1 * (i >> 1), t));
    if (rise > 0) inside(ctx, rect(x - 150, 200, 300, FEET - 198), (c) => machine(c, x, mix(FEET + 90, 540, rise) + 7 * Math.sin(t * 1.6 + i), 62, { t: t + i, rot: 0, den: 1, glow: 0.8 }));
  }
  const half = settle(take + 0.4, take + 1.6, t);
  words(ctx, t, [['HALF', 'half'], ['OF', 'half'], ['ALL', 'all'], ['PAY', 'the pay'], ['GONE', 'the pay']].map(([w, at], i) => ({ w, t: s.w(at) + (i === 1 ? 0.2 : i === 4 ? 0.3 : 0) })), 1000, SLAB.y + 78 + sag, { size: 84, align: 'center', color: '#4a2620', gap: 0.3 });
  // what the pillars pay in runs along the gutter to the pot: half of it, then a trickle
  const flow = mix(1, 0.5, half) * mix(1, 0.2, settle(back - 0.1, s.we('came back') + 0.1, t));
  form(ctx, rect(-300, GUTTER.y - 2, GUTTER.end + 300, 52), '#51698c', sh(0, GUTTER.y - 6, 0, GUTTER.y + 30, COLD.fog, 0.6), sh(0, GUTTER.y + 60, 0, GUTTER.y + 24, COLD.ink, 0.7));
  const wave = (x) => 2.5 * Math.sin(x * 0.03 - t * 7);
  const thick = 34 * flow;
  form(ctx, (q) => { q.moveTo(-300, GUTTER.y + 40); for (let x = -300; x <= GUTTER.end; x += 22) q.lineTo(x, GUTTER.y + 40 - thick + wave(x) * flow); q.lineTo(GUTTER.end, GUTTER.y + 40); q.closePath(); }, P.g3, sh(0, GUTTER.y + 36 - thick, 0, GUTTER.y + 50, P.g0, 0.85));
  for (let i = 0; i < 34; i++) { const x = ((i * 131 + t * 340) % (GUTTER.end + 280)) - 280; form(ctx, (q) => q.ellipse(x, GUTTER.y + 40 - thick * (0.3 + 0.5 * ((i * 0.37) % 1)), 20, 3 * Math.max(0.5, flow), 0, 0, 7), rgba(P.g0, 0.85)); }
  for (let i = 0; i < COUNT; i++) { const a = 1 - out(i); const x = pillarX(i); if (a > 0.02 && x < GUTTER.end) form(ctx, [[x - 40 * a, FEET - 14], [x + 40 * a, FEET - 14], [x + 30 * a, GUTTER.y + 14], [x - 30 * a, GUTTER.y + 14]], P.g2, sh(x - 40, 0, x + 10, 0, P.g0, 0.9)); }
  // it falls into the pot
  const wide = 62 * flow;
  const level = 0.72 - 0.16 * settle(take + 0.6, s.w('But that'), t) - 0.42 * settle(s.w('But that'), s.b + 0.4, t);
  const surface = potLevel(POT.y, POT.w, level);
  form(ctx, (q) => { q.moveTo(GUTTER.end - 4, GUTTER.y + 40 - thick); q.bezierCurveTo(GUTTER.end + 90, GUTTER.y + 34 - thick, 1476, 750, 1476, 850); q.lineTo(1476 - wide, 850); q.bezierCurveTo(1476 - wide, 770, GUTTER.end + 50, GUTTER.y + 46, GUTTER.end - 4, GUTTER.y + 42); q.closePath(); }, P.g3, sh(1476 - wide, 0, 1486, 0, P.g0, 0.8));
  pot(ctx, POT.x, POT.y, POT.w, { cut: true, level, t, label: null, den: 1.5 });
  form(ctx, (q) => { q.moveTo(1476, 838); q.lineTo(1476 + 3 * Math.sin(t * 9), surface + 4); q.lineTo(1476 - wide + 3 * Math.sin(t * 9 + 1), surface + 4); q.lineTo(1476 - wide, 838); q.closePath(); }, P.g2, sh(1476 - wide, 0, 1486, 0, P.g0, 0.8));
  words(ctx, t, [{ w: 'THE', t: s.w('that pot') }, { w: 'POT', t: s.w('pot lives') }], POT.x + 86, 926, { size: 70, align: 'center' });
  // upstairs nothing has changed: every one gets the envelope
  UPSTAIRS.forEach(({ x, h, both, sits, look }, i) => {
    const base = F.top(x) + 4;
    const fall = lin(-0.55, 0.35, t - s.w('payments') - 0.11 * ((i * 4) % 7));
    form(ctx, (q) => q.ellipse(x, base, 60, 7, 0, 0, 7), rgba('#4a2620', 0.5));
    const step = Math.round(8 * fall); // each of them is painted once per step, seven people live would cost most of the picture's time
    placed(ctx, x, base, h / 260, 0.012 * Math.sin(t * 1.4 + i * 2), (q) => stamp(q, `upstairs ${i} ${step}`, 240, 310, (c) => {
      if (sits) form(c, (k) => k.roundRect(82, 206, 76, 94, 8), '#3a4f74', sh(60, 0, 130, 0, COLD.fog, 0.6));
      const reach = lin(0.1, 0.8, step / 8);
      personF(c, 120, sits ? 318 : 300, 260, { t: i, ...look, ...(both ? { arms: 'carry', hold: reach, load: null, loadW: 120 } : { arms: 'hold', raise: 0.8 * reach }), sit: sits ? 1 : 0, nod: 0.75 * (1 - step / 8) + (both ? -0.15 : 0.1), turn: both ? 0 : 0.45, l: 0.7, r: 0.7 });
    }, -120, -300, 1, 1.5));
    if (fall > 0) envelope(ctx, mix(x + 30 * Math.sin(i), x + (both ? 0 : 0.232 * h), fall), mix(-560, base - (both ? 0.6 : 0.71) * h - (both ? 0 : 26), fall), 104, { rot: 0.5 * Math.sin(fall * 6 + i) * (1 - fall) - (both ? 0 : 0.08), den: 0.5 });
  });
}, (t, s) => [980, 500, 1400, 0.5]);
/** The golden floor, seen from above, tips up until only its edge is left: the slab of the next picture */
export const tipToEdge = (next) => ({ k: 'fn', lead: 0.5, dur: 1.2, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const share = q4(u);
  after(ctx);
  const [a, , c] = testShot.on(rect(0, SLAB.y, W, SLAB.thick))(t, next.s);
  const [y0, y1] = [mix(0, a[1], share), mix(H, c[1], share)];
  ctx.save();
  ctx.globalAlpha *= 1 - lin(0.8, 1, u);
  ctx.beginPath();
  ctx.rect(0, y0, W, y1 - y0);
  ctx.clip();
  ctx.translate(0, y0);
  const from = 0.42 * H * lin(0, 0.7, share); // the sky goes first, the boards stay
  ctx.scale(1, (y1 - y0) / (H - from));
  ctx.translate(0, -from);
  before(ctx);
  ctx.restore();
  return undefined;
} });
const bkSoft = (u) => 1 + 2.2 * (clamp(u) - 1) ** 3 + 1.2 * (clamp(u) - 1) ** 2;
/** The dark inside of the pot over the last gold */
export const emptyPot = testShot.on([[POT.x - 205, POT.y - 280], [POT.x + 205, POT.y - 280], [POT.x + 200, POT.y - 60], [POT.x - 200, POT.y - 60]]);

// ── 4.13, 4.14 · it breaks ──
const BOARD = { wide: 0.92, long: 4.1 };
const HOLE = { x: 0.9, z: 7.5, a: 8.2, b: 6.4 };
const BOARDS = (() => {
  const v = chances(413, 997);
  const list = [];
  for (let i = -26; i < 26; i++) for (let k = -4; k < 11; k++) {
    const pick = (n) => v[(((i * 37 + k * 101 + n * 211) % 997) + 997) % 997];
    const z0 = (k + v[(i + 26) * 3]) * BOARD.long;
    const [x, z] = [(i + 0.5) * BOARD.wide, z0 + BOARD.long / 2];
    const far = Math.hypot((x - HOLE.x) / HOLE.a, (z - HOLE.z) / HOLE.b) + 0.16 * (pick(1) - 0.5);
    list.push({ i, k, x, z0, z1: z0 + BOARD.long, far, tone: pick(2), spin: (pick(3) - 0.5) * 3.4, roll: (pick(4) - 0.5) * 3, dir: Math.sign(z - HOLE.z) || 1 });
  }
  return list.sort((a, b) => b.z0 - a.z0);
})();
const ME = { x: -8.6, z: 5.4 };
const breakAt = (s) => s.w('trillions') - 0.12;
const breakCam = (t, s) => {
  const [first, again] = [s.a - 0.6, s.w('Trillions', 1)];
  return kf(t, [[first, [-0.9, 7.4, 11.5, 170]], [breakAt(s), [-0.9, 7.6, 11.8, 176], (u) => u], [s.w('short') + 0.7, [-0.6, 9.2, 13.2, 120], s2], [again - 0.25, [-0.6, 9.4, 13.3, 112], (u) => u], [s.b - 0.15, [-5.0, 6.2, 5.6, -250], s2], [s.b + 0.8, [-4.6, 6.5, 5.2, -330], (u) => u]]);
};
const lastLight = () => ground('light behind the floor', (x, y) => 0.06 + 0.8 * Math.exp(-(((y - 900) / (y < 900 ? 300 : 120)) ** 2)) * (0.4 + 0.6 * Math.exp(-(((x - 1250) / 800) ** 2))), [[0, '#0b1428'], [0.35, '#20355a'], [0.7, '#5d7596'], [1, '#b9c8d2']], { h: 1400, seed: 414 });
export function breakShot(ctx, t, s) {
  const [x, h, d, yh] = breakCam(t, s);
  const start = breakAt(s);
  const S = stage({ x: x + 0.05 * ring(t - start, 5, 3), h, d, yh: yh + 10 * ring(t - start, 6, 3) });
  const near = 0.4 - d;
  const rim = S.Y(0, 41); // the far edge of the floor, a last cold light behind it
  ctx.drawImage(lastLight(), 0, rim - 900);
  form(ctx, rect(0, rim + 480, W, H + 400), '#0b1428');
  // under it: the stumps of the pillars, in a cold haze
  const depth = (X, y, Z) => S.pt(X, y, Z);
  form(ctx, rect(0, S.yh, W, H), null, orb(...depth(HOLE.x, -9, HOLE.z), 10 * S.k(HOLE.z), '#2d4a72', 0.9));
  for (const [X, Z, high] of [[-4, 12, -5], [3, 13, -7], [7, 10, -4.4], [-1, 9, -8], [4.4, 6, -6.4], [-5.4, 6.4, -7.4]]) { const [px, py] = depth(X, high, Z); const k = S.k(Z + 3); pillar(ctx, px, py + 9 * k, 1.1 * k, 9 * k, { kind: 'checks', den: 0.5, haze: 0.35 }); }
  const dip = (X, Z) => { const r = Math.hypot((X - HOLE.x) / HOLE.a, (Z - HOLE.z) / HOLE.b); return -(1.5 * settle(s.a - 0.1, start + 0.15, t) + 0.5 * lin(start, start + 1.2, t)) * Math.exp(-((r / 0.95) ** 2)); };
  const fallen = (b) => (b.far > 1 ? -1 : t - start - 0.06 - 1.25 * b.far ** 1.4);
  const light = (b) => clamp(0.92 - 0.052 * Math.hypot(b.x + 3, (b.z0 - 1) * 0.8) + (b.tone - 0.5) * 0.24);
  const colour = (level) => (level < 0.5 ? mixHex('#3a3550', '#b27f36', level * 2) : mixHex('#b27f36', '#f8dc90', level * 2 - 1));
  const quadOf = (b) => { const [l, r] = [b.x - BOARD.wide / 2 + 0.014, b.x + BOARD.wide / 2 - 0.014]; const front = Math.max(b.z0, near); return [[l, b.z1], [r, b.z1], [r, front], [l, front]].map(([X, Z]) => S.pt(X, dip(X, Z), Z)); };
  // first what falls, the deepest first
  for (const b of BOARDS) {
    const gone = fallen(b);
    if (gone <= 0 || gone > 1.9) continue;
    const y = dip(b.x, (b.z0 + b.z1) / 2) - 6.4 * gone * gone;
    const [pitch, bank] = [b.dir * -1.3 * Math.min(1.2, gone * 1.5) + b.spin * gone * 0.4, b.roll * gone];
    const middle = (b.z0 + b.z1) / 2;
    const points = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([a, c]) => { const across = (a * BOARD.wide) / 2; const along = (c * BOARD.long) / 2; return S.pt(b.x + across * Math.cos(bank), y + across * Math.sin(bank) + along * Math.sin(pitch), Math.max(near, middle + along * Math.cos(pitch))); });
    form(ctx, points, mixHex(colour(light(b) * 0.95), '#16264a', clamp(gone * 0.62)));
  }
  for (const b of BOARDS) {
    if (fallen(b) > 0 || b.z1 <= near) continue;
    const quad = quadOf(b);
    if (quad[1][0] < -60 && quad[2][0] < -60) continue;
    if (quad[0][0] > W + 60 && quad[3][0] > W + 60) continue;
    const level = light(b);
    const base = colour(level);
    ctx.fillStyle = base;
    ctx.beginPath();
    trace(ctx, quad);
    ctx.fill();
    ctx.strokeStyle = rgba('#3a1f30', 0.65);
    ctx.lineWidth = clamp(0.02 * S.k(Math.max(b.z0, near)), 0.6, 4);
    ctx.stroke();
    if (b.z0 > near && b.far < 1.75) { // where the board in front of it is missing we see how thick it is, and splinters
      const k = S.k(b.z0);
      const front = t > start ? 0.34 : 0;
      if (front && BOARDS.some((o) => o.i === b.i && o.k === b.k - 1 && fallen(o) > 0)) {
        const [r, l] = [quad[2], quad[3]];
        const teeth = Array.from({ length: 7 }, (_, n) => [mix(l[0], r[0], n / 6), l[1] + (n % 2 ? 0.55 : 0.08) * 0.5 * k * (0.5 + b.tone)]);
        form(ctx, [...teeth, [r[0], r[1] + front * k], [l[0], l[1] + front * k]].slice(0, 7).concat([[r[0], r[1]], [l[0], l[1]]]), base);
        form(ctx, [[l[0], l[1]], [r[0], r[1]], [r[0], r[1] + front * k], [l[0], l[1] + front * k]], '#6b3f22', sh(0, l[1] + front * k, 0, l[1], '#1a1230', 0.8));
        form(ctx, [[l[0], l[1] - 2], [r[0], r[1] - 2], [r[0], r[1] + 3], [l[0], l[1] + 3]], P.g0);
      }
    }
  }
  // cracks run ahead of it
  const crack = lin(s.a + 0.2, start + 0.1, t) * (1 - lin(start + 0.3, start + 0.9, t));
  if (crack > 0) for (let i = 0; i < 9; i++) { const a = i * 0.7 + 0.3; const pts = Array.from({ length: 7 }, (_, n) => { const r = (n / 6) * crack * (0.7 + 0.3 * Math.sin(i * 5)); const X = HOLE.x + Math.cos(a + 0.12 * (n % 2 ? 1 : -1)) * r * HOLE.a; const Z = HOLE.z + Math.sin(a + 0.12 * (n % 2 ? 1 : -1)) * r * HOLE.b; return S.pt(X, dip(X, Z), Math.max(near, Z)); }); ctx.save(); Object.assign(ctx, { strokeStyle: rgba('#2a1430', Math.min(1, crack * 2)), lineWidth: 5, lineJoin: 'round' }); ctx.beginPath(); trace(ctx, pts, false); ctx.stroke(); ctx.restore(); }
  // dust stands over the hole
  const dust = lin(start, start + 0.7, t) * (1 - lin(start + 0.9, start + 2.6, t));
  if (dust > 0) for (let i = 0; i < 9; i++) { const v = chances(500 + i, 3); const [px, py] = S.pt(HOLE.x + (v[0] - 0.5) * 13, 0.3 + (t - start) * (0.5 + v[1]), HOLE.z - 1 + (v[2] - 0.5) * 7); halo(ctx, px, py, 230 + 160 * v[1], '#a9937a', 0.32 * dust, { flat: 0.6 }); }
  // the words lie on the floor in front of us
  const letters = (text, at, X, Z, size) => { const u = lin(at - 0.08, at + 0.3, t); if (u > 0) floorWords(ctx, S, text, X, Z, size, { color: P.g0, share: u, long: 2.1 }); };
  const [tr, sho, year] = [s.w('trillions'), s.w('short'), s.w('Every year')];
  letters('EVERY YEAR', year, -10.2, 21.6, 2);
  letters('TRILLIONS', tr, -10.4, 15.3, 2.7);
  letters('SHORT', sho, 2.9, 15.3, 2.7);
  // you, at the rim
  const step = settle(start + 0.5, start + 1.2, t);
  const [mx, my] = S.pt(ME.x - 0.5 * step, 0, ME.z);
  const high = 1.8 * S.k(ME.z);
  longShadow(ctx, mx, my, high, -0.6, 0.25, '#2a1a34', 0.5);
  personS(ctx, mx, my, high, { t, ph: -0.5 * step / 1.08, amp: Math.sin(Math.PI * step) * 0.8, nod: -0.5 * settle(s.w('Trillions', 1) - 0.3, s.w('Trillions', 1) + 0.2, t) - 0.1, bow: 0.22 * settle(s.w('Trillions', 1) - 0.4, s.w('Trillions', 1) + 0.4, t), wind: 0.25 + 0.4 * dust, l: 0.4, r: 1 });
}
/** The hole on the screen, for the way out */
export const holeOutline = (t, s) => { const [x, h, d, yh] = breakCam(t, s); const S = stage({ x, h, d, yh }); return Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * 2 * Math.PI - Math.PI / 2; return S.pt(HOLE.x + 0.5 + Math.cos(a) * 5.4, 0, HOLE.z + 0.4 - Math.sin(a) * 4.4); }); };
