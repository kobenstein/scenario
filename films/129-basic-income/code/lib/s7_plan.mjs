// The finished plan (7.36, 7.37), one for every country (7.38), Claude's small beginning (7.39) and the next board, on which the short version is written (7.40, 7.41).
import { art, form, H, halo, lin, mix, orb, P, personF, personS, rgba, ring, s2, sh, stage, STRIDE, W, words, worldDots, xo } from '../../../../bausatz/index.mjs';
import { hand, POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { ballpoint, chances, CLIP, clipboard, crowd, lay, machine, placed, stamp, WHO } from './signs.mjs';
import { filmed, longShadow, rect, sleeveArm, track } from './s4_parts.mjs';
import { ridge, skyPlate } from './s3a_parts.mjs';
import { tick } from './s3b_parts.mjs';
import { above } from './s2_parts.mjs';
import { smallPrint } from './s5b_parts.mjs';
import { ai, DUSK, glow, ground, nameOf, settle } from './s7_parts.mjs';

/** The coast of the United States, lon and lat (as in s4_end) */
const COAST = [[-124.7, 48.4], [-123, 48.3], [-122.7, 49], [-116, 49], [-110, 49], [-104, 49], [-97.2, 49], [-95.1, 49.3], [-92.5, 48.4], [-89.6, 48], [-88.3, 47.4], [-85, 46.7], [-83.6, 45.8], [-83.4, 44.2], [-82.5, 43], [-83.2, 41.9], [-81.5, 41.6], [-79, 42.7], [-79, 43.3], [-76.4, 43.6], [-75.2, 44.9], [-71.5, 45], [-70.3, 46.2], [-69.2, 47.4], [-67.8, 47], [-67, 44.8], [-69.8, 43.8], [-70.7, 42.6], [-70, 41.8], [-73.8, 40.7], [-74.1, 39.6], [-75.4, 38.4], [-76, 36.8], [-75.6, 35.3], [-77.9, 33.9], [-79.6, 32.8], [-81.3, 31.2], [-81, 29.2], [-80.1, 26.8], [-80.6, 25.2], [-81.8, 26.2], [-82.7, 28], [-83.8, 29.9], [-85.6, 29.9], [-88, 30.3], [-89.4, 29.2], [-91.3, 29.4], [-94, 29.6], [-95.9, 28.6], [-97.3, 27.4], [-97.2, 25.9], [-99.3, 26.6], [-101.3, 29.7], [-103, 29], [-104.6, 29.8], [-106.5, 31.8], [-108.2, 31.4], [-111, 31.4], [-114.7, 32.6], [-117.1, 32.5], [-118.5, 34], [-120.6, 34.6], [-121.9, 36.6], [-123.7, 38.9], [-124.3, 40.4], [-124.1, 43], [-123.9, 46.1]];
/** Lon and lat flattened as on a wall map, in metres round the middle of the country */
const flat = ([lon, lat]) => { const [n, rad] = [0.616, Math.PI / 180]; const rho = 1.28 - (lat - 38.5) * rad; const a = n * (lon + 96) * rad; return [rho * Math.sin(a) * 14, (rho * Math.cos(a) - 1.28) * 14]; };

// ── 7.36, 7.37 · the bill is full, and it is pushed over to you ──
const FAR = 6.3; // the far edge of the table in metres
const tableStage = (t, s) => { const u = lin(s.a - 0.8, s.w('fixed'), t); const p = settle(s.r('7.37') - 0.45, s.r('7.37') + 0.75, t); return stage({ x: mix(-0.35, 0.05, u) - 0.1 * p, h: mix(5.2, 4.6, u) - 0.5 * p, d: mix(5.0, 4.5, u), yh: mix(-420, -340, u) + 190 * p, f: 1250 }); };
const roomArt = () => ground('room of the plan', 1920, 1080, [[1000, 200, 620, 1.7, 0.62]], { seed: 780 });
const topArt = () => art('129i plan table', 1600, 1100, (c) => {
  c.drawImage(ground('plan table', 1600, 1100, [[820, 640, 560, 1.4, 0.72]], { seed: 781, stops: [[0, '#120f22'], [0.4, '#3a2a34'], [0.75, '#8a5f45'], [1, '#ecc48a']] }), 0, 0);
  const v = chances(782, 90);
  for (let i = 0; i < 30; i++) form(c, rect(v[i] * 1500 - 100, v[i + 30] * 1100, 200 + 500 * v[i + 60], 2.5), rgba('#120f22', 0.3));
}, 1);
/** The clipboard as a flat picture, painted anew in the few states it has */
const billArt = (state) => art(`129i full bill ${state}`, CLIP.w + 60, CLIP.h + 60, (c) => {
  c.translate(30, 30);
  clipboard(c, 500, 650, 1000, { bars: [0.5, 0.5], pen: false, shadow: 0, den: 1.5, });
  smallPrint(c, 690, 420, 200, 9, { step: 46, thick: 9, color: '#2b46a8', a: 0.75, seed: 12 }); // who pays, in ballpoint
  form(c, rect(92, 872, 816, 5), '#2a2146'); // the two fields the check did not have
  for (const [y, text] of [[900, 'AMOUNT'], [1010, 'MATH']]) { form(c, rect(92, y, 300, 86), '#fffaea', sh(80, y - 10, 260, y + 90, '#e8d4a4', 0.4)); nameOf(c, text, 112, y + 56, { size: 34, align: 'left', color: '#2a2146' }); }
  for (const [x, y, r] of [[838, 1130, 44], [768, 1172, 38], [120, 1172, 42]]) for (let i = 0; i < 5; i++) { c.strokeStyle = rgba('#1c1836', 0.34); c.lineWidth = 5; c.beginPath(); c.ellipse(x, y, r - i * 8, (r - i * 8) * 1.3, 0.5, 0, 7); c.stroke(); }
}, 1);
const TAPES = [{ x: 662, y: 944, text: 'THE DAY THE JOBS GO', rot: -0.05 }, { x: 670, y: 1052, text: 'THE GRANDPARENTS', rot: 0.04 }];
const tapeArt = (i) => art(`129i tape ${i}`, 520, 120, (c) => { c.save(); clipTape(c, TAPES[i].text); c.restore(); }, 1.5);
const clipTape = (c, text) => {
  form(c, [[14, 14], [506, 10], [512, 40], [504, 70], [510, 104], [10, 108], [16, 76], [8, 44]], '#dcc48c', sh(0, 0, 0, 60, '#fff2c8', 0.8), sh(0, 124, 0, 64, '#9a7850', 0.6));
  nameOf(c, text, 260, 74, { size: 36, color: '#3a2a52' });
};
const smoothing = () => art('129i smoothing hand', 1100, 900, (c) => hand(c, 420, 330, 430, { look: WHO.you.look, side: 'right', pose: POSE.point, ...turnTo([-0.85, -0.5, 0.05], [0, 0.45, -1]), elbow: [1150, 900], l: 0.6, r: 0.7, top: 0.8, shade: 0.7 }), 1);
export const planShot = (ctx, t, s) => {
  const S = tableStage(t, s);
  ctx.drawImage(roomArt(), 0, 0);
  const [comes, please] = [s.r('7.37'), s.w('please')];
  // the three stand at the far edge and push
  const edge = S.Y(0, FAR);
  const k = S.k(FAR);
  const push = settle(please - 0.3, please + 0.35, t);
  [['claude', -2.5, 0.2], ['astra', 0.0, 1.6], ['gemini', 2.5, 2.9]].forEach(([who, x, d], i) => {
    const up = xo(lin(comes + 0.1 + 0.14 * i, comes + 0.7 + 0.14 * i, t));
    ai(ctx, who, S.X(x, FAR), edge + mix(4.6, 1.5, up) * k, 3.7 * k, { t: t + d, arms: 'hold', raise: 0.1 + 0.2 * push, lean: 0, nod: -0.25 * push + 0.1 * Math.sin(t * 3 + d), turn: [0.4, 0, -0.4][i] * (1 - push), l: 0.8, r: 0.8 });
  });
  form(ctx, [[-20, edge], [W + 20, edge], [W + 20, H + 20], [-20, H + 20]], '#3a2a34');
  lay(ctx, S, topArt(), { x: 0.2, z: 0.2 - 4.2, w: 13, d: FAR + 4, step: 3 });
  form(ctx, rect(-20, edge - 3, W + 40, 9), '#e8b87a');
  // the bill lies on it. It comes closer on "please"
  const B = { x: mix(0.2, -0.05, push), z: mix(-0.5, -1.1, push), w: 5.0, d: 6.0 };
  form(ctx, [[-2.45, -0.12], [2.85, -0.12], [2.75, 5.9], [-2.45, 5.9]].map(([x, z]) => S.pt(B.x + x, 0, Math.max(B.z + z, 0.4 - S.d))), rgba(DUSK.ink, 0.45));
  lay(ctx, S, billArt('full'), { ...B, step: 1.5 });
  const on = (ux, uy) => S.pt(B.x + ((ux + 30) / 1060 - 0.5) * B.w, 0, B.z + (1 - (uy + 30) / 1360) * B.d);
  const both = s.w('both');
  [[330, 942], [330, 1052]].forEach(([ux, uy], i) => { const [x, y] = on(ux, uy); tick(ctx, x, y - 20, 62, lin(both - 0.15 + 0.22 * i, both + 0.12 + 0.22 * i, t)); });
  // two strips of tape, the second one is smoothed down by hand
  const starts = [s.w('two') - 0.05, s.w('holes') - 0.02];
  TAPES.forEach(({ x, y, rot }, i) => {
    const u = lin(starts[i], starts[i] + 0.3, t);
    if (u <= 0) return;
    const land = u >= 1 ? 1 : u * u;
    const [a, b, c] = [on(x - 238, y - 46 - 238 * -rot), on(x + 238, y - 46 + 238 * rot), on(x - 238 , y + 50 - 238 * -rot)];
    const up = 260 * (1 - land);
    ctx.save();
    ctx.transform((b[0] - a[0]) / 520, (b[1] - a[1]) / 520, (c[0] - a[0]) / 120, (c[1] - a[1]) / 120, a[0], a[1] - up);
    if (u < 1) form(ctx, rect(10, 20 + up * 0.9, 500, 90), rgba(DUSK.ink, 0.3 * land));
    ctx.drawImage(tapeArt(i), 0, 0, 520, 120);
    ctx.restore();
  });
  const fixed = s.w('already');
  const rub = lin(fixed - 0.25, s.w('fixed') + 0.35, t);
  if (rub > 0 && rub < 1) { const u = s2(lin(0.12, 0.85, rub)); const away = s2(lin(0, 0.16, rub)) * (1 - s2(lin(0.84, 1, rub))); const [x, y] = on(mix(470, 860, u), 1046); ctx.drawImage(smoothing(), x - 235 + 700 * (1 - away), y - 205 + 500 * (1 - away), 1100, 900); }
  // the blue pen, for you
  const pen = s.w('pick') - 0.1;
  const fall = lin(pen - 0.25, pen, t);
  if (fall > 0) { const [x, y] = on(1130, 760); const roll = 0.12 * ring(t - pen, 1.6, 3); form(ctx, (c) => c.ellipse(x + 10, y + 16, 40, 240 * fall, 0.3, 0, 7), rgba(DUSK.ink, 0.3 * fall)); ballpoint(ctx, x, y - 500 * (1 - fall) ** 2, 470, -1.25 + roll + 0.6 * (1 - fall)); }
};
/** Where the sheet lies, for the way into the next picture */
export const planOutline = (t, s) => { const S = tableStage(t, s); return [[-2.4, 0], [2.4, 0], [2.4, 5.9], [-2.4, 5.9]].map(([x, z]) => S.pt(x, 0, z - 1)); };

// ── 7.38 · one in every country ──
const GLOBE = { x: 960, y: 640, r: 560 };
const LANDS = [[-100, 39], [-102, 58], [-102, 23], [-74, 4], [-52, -10], [-65, -35], [-75, -10], [-3, 40], [2, 47], [-2, 54], [10, 51], [13, 42], [20, 52], [16, 63], [30, 49], [35, 39], [-6, 32], [2, 28], [30, 27], [8, 9], [38, 8], [37, 0], [24, -3], [18, -12], [25, -30], [45, 24], [53, 32], [66, 48], [78, 22], [100, 15], [104, 35], [113, -2], [138, 37], [134, -25], [90, 62], [45, 57]];
const project = ([lon, lat], spin, tilt = 0.38) => {
  const [a, b] = [((lon - spin) * Math.PI) / 180, (lat * Math.PI) / 180];
  const [x, y, z] = [Math.cos(b) * Math.sin(a), Math.sin(b), Math.cos(b) * Math.cos(a)];
  return [GLOBE.x + GLOBE.r * x, GLOBE.y - GLOBE.r * (y * Math.cos(tilt) - z * Math.sin(tilt)), y * Math.sin(tilt) + z * Math.cos(tilt)];
};
const spinAt = (t, s) => mix(-6, -96, s2(lin(s.a - 0.9, s.b + 0.5, t)));
const spaceArt = () => art('129i space', 1920, 1080, (c) => { c.drawImage(ground('space', 1920, 1080, [[560, 330, 700, 1.3, 0.34]], { seed: 784, stops: [[0, '#050818'], [0.5, '#16225c'], [1, '#5b74cc']] }), 0, 0); const v = chances(785, 330); for (let i = 0; i < 110; i++) form(c, (q) => q.arc(v[i] * 1920, v[i + 110] * 900, 0.8 + 1.8 * v[i + 220], 0, 7), rgba('#dfe6ff', 0.6)); }, 1);
const ballArt = () => art('129i globe', 1240, 1240, (c) => form(c, (q) => q.arc(620, 620, GLOBE.r, 0, 7), '#122a5a', orb(300, 260, 760, '#4f8fb0', 0.85), sh(1180, 1160, 520, 560, '#050818', 0.9)), 1);
const shadeArt = () => art('129i globe shade', 1240, 1240, (c) => { c.beginPath(); c.arc(620, 620, GLOBE.r + 1, 0, 7); c.clip(); form(c, rect(0, 0, 1240, 1240), null, sh(1200, 1180, 640, 660, '#050818', 0.85)); }, 1);
const tinyArt = () => art('129i empty clipboard', 200, 260, (c) => clipboard(c, 100, 130, 180, { heads: [0, 0, 0], pen: false, shadow: 0.6, den: 0.5 }), 1);
const dotArt = () => art('129i land dot', 16, 16, (c) => { c.fillStyle = '#5fa88a'; c.beginPath(); c.arc(8, 8, 8, 0, 7); c.fill(); }, 1);
export const globeShot = filmed(track((s) => [[s.a - 0.8, 960, 560, 0.94], [s.b + 0.7, 960, 545, 1.04, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(spaceArt(), -80, -40, 2080, 1170);
  glow(ctx, GLOBE.x - 60, GLOBE.y - 60, 820, '#6f9fe0', 0.42);
  ctx.drawImage(ballArt(), GLOBE.x - 620, GLOBE.y - 620, 1240, 1240);
  const spin = spinAt(t, s);
  for (const { lon, lat } of worldDots()) { const [x, y, z] = project([lon, lat], spin); if (z < 0.04 || y > 1100) continue; const r = 1.6 + 5.4 * z; const flat01 = 0.45 + 0.55 * z; ctx.drawImage(dotArt(), x - r, y - r * flat01, 2 * r, 2 * r * flat01); }
  ctx.drawImage(shadeArt(), GLOBE.x - 620, GLOBE.y - 620, 1240, 1240);
  const start = s.w('every') - 0.25;
  LANDS.map((land, i) => [project(land, spin), i]).filter(([[, , z]]) => z > 0.1).sort(([a], [b]) => a[2] - b[2]).forEach(([[x, y, z], i]) => {
    const when = start + 0.045 * ((i * 11) % 36);
    const u = lin(when, when + 0.35, t);
    if (u <= 0) return;
    const drop = (1 - u) ** 2 * 260;
    const size = (0.3 + 0.36 * z) * lin(0.1, 0.3, z) * (1 + 0.16 * ring(t - when - 0.35, 3, 6));
    halo(ctx, x, y, 60 * z * u, P.g1, 0.35);
    placed(ctx, x, y - drop - 20 * size, size, 0.12 * Math.sin(i * 2.1), (c) => { c.scale(0.55 + 0.45 * z, 1); c.drawImage(tinyArt(), -100, -130, 200, 260); });
  });
}, () => [900, 520, 1450, 0.32]);
export const homeOutline = globeShot.on((t, s) => { const [x, y] = project([-99, 39], spinAt(t, s)); return Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * 2 * Math.PI; return [x + 74 * Math.cos(a), y + 48 * Math.sin(a)]; }); });

// ── 7.39 · a small beginning ──
const COUNTRY = COAST.map(flat);
const PLACES = [[-122.2, 37.6], [-122.3, 47.5], [-97.6, 30.4], [-84.4, 33.8], [-74.4, 40.6], [-87.8, 41.8], [-112, 33.5], [-77.4, 39], [-104.9, 39.7]].map(flat);
const START = flat([-92.6, 34]);
const benchStage = (t, s) => { const [small, first] = [s.w('small'), s.w('first')]; const u = s2(lin(s.a - 0.9, small, t)); const v = s2(lin(small, first, t)); return above({ tilt: mix(1.12, 0.86, u) - 0.06 * v, rot: mix(-0.12, 0.02, u) + 0.06 * v, k: mix(150, 178, u) + 42 * v, at: [mix(mix(0, 0.1, u), START[0] + 0.25, v), mix(mix(0, -0.2, u), START[1] + 0.78, v)], px: [960, 590] }); };
const benchArt = () => ground('map bench', 1920, 1080, [[1000, 420, 800, 1.5, 0.52]], { seed: 787, stops: [[0, '#070d20'], [0.45, '#152a4c'], [0.8, '#2f5f72'], [1, '#a5d0c0']] });
export function mapShot(ctx, t, s) {
  ctx.drawImage(benchArt(), 0, 0);
  const S = benchStage(t, s);
  const at = (list, z) => list.map(([x, y]) => S.p(x, y, z));
  const [low, high] = [at(COUNTRY, 0), at(COUNTRY, 0.34)];
  form(ctx, at(COUNTRY.map(([x, y]) => [x + 0.18, y + 0.24]), 0), rgba('#04081a', 0.55));
  for (let i = 0; i < low.length; i++) { const j = (i + 1) % low.length; form(ctx, [low[i], low[j], high[j], high[i]], low[j][0] < low[i][0] ? '#243f5c' : '#16294a'); }
  form(ctx, high, '#3b6a6e', orb(...S.p(-1.6, -1.6, 0.34), 1000, '#a9d8b4', 0.75), sh(...S.p(6, 3, 0.3), ...S.p(0, 0.2, 0.3), '#13294a', 0.8));
  ctx.save();
  ctx.beginPath();
  high.forEach(([x, y]) => ctx.lineTo(x, y));
  ctx.clip();
  ctx.lineWidth = 2;
  ctx.strokeStyle = rgba('#dff4e0', 0.13);
  for (let i = -14; i <= 14; i++) { ctx.beginPath(); ctx.moveTo(...S.p(i * 0.5, -5, 0.34)); ctx.lineTo(...S.p(i * 0.5, 5, 0.34)); ctx.moveTo(...S.p(-7, i * 0.5, 0.34)); ctx.lineTo(...S.p(7, i * 0.5, 0.34)); ctx.stroke(); }
  ctx.restore();
  // the first board, small, and Claude who lays it
  const small = s.w('small');
  const down = lin(small - 0.05, small + 0.32, t);
  const [bx, by] = START;
  const [bw, bd] = [1.36, 0.62];
  const lift = 0.36 + 1.1 * (1 - down * down);
  const corner = S.p(bx, by, 0.36);
  if (down >= 1) halo(ctx, ...corner, 420, P.g1, lin(small + 0.3, small + 0.6, t) * 0.5 + 0.35 * ring(t - small - 0.32, 1.5, 3), { flat: 0.6 });
  form(ctx, at([[bx - bw / 2, by - bd / 2], [bx + bw / 2, by - bd / 2], [bx + bw / 2, by + bd / 2], [bx - bw / 2, by + bd / 2]], 0.35), rgba('#04081a', 0.4));
  const machines = s.w('machines');
  // the machines come on, one place after the other
  PLACES.forEach((place, i) => {
    const when = machines - 0.25 + 0.1 * ((i * 4) % 9);
    const on = lin(when, when + 0.2, t);
    const [x, y] = S.p(...place, 0.36);
    form(ctx, (c) => c.ellipse(x, y, 26, 14, 0, 0, 7), rgba('#0a1830', 0.7));
    if (on > 0) { halo(ctx, x, y - 30, 190 * on, P.c1, 0.55); machine(ctx, x, y - 34, 32 * xo(on), { on, t: t + i }); }
  });
  S.box(ctx, [bx - bw / 2, by - bd / 2, lift], [bw, bd, 0.12], [P.g2, P.g4, P.g5], sh(...S.p(bx - bw / 2, by - bd / 2, lift), ...S.p(bx + bw / 2, by + bd / 2, lift), P.g0, 0.85));
  for (let i = 1; i < 3; i++) { const y = by - bd / 2 + (bd * i) / 3; ctx.strokeStyle = rgba('#7a4a22', 0.6); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(...S.p(bx - bw / 2, y, lift + 0.12)); ctx.lineTo(...S.p(bx + bw / 2, y, lift + 0.12)); ctx.stroke(); }
  const people = s.w('million');
  for (let i = 0; i < 22; i++) {
    const [ux, uy] = [((i * 7) % 11) / 10, Math.floor(i / 11) * 0.5 + 0.2 + 0.12 * ((i * 3) % 4)];
    const [x, y] = S.p(bx - bw / 2 + 0.08 + ux * (bw - 0.16), by - bd / 2 + 0.06 + Math.min(0.9, uy) * (bd - 0.1), lift + 0.12);
    const up = xo(lin(people - 0.25 + 0.022 * i, people + 0.1 + 0.022 * i, t));
    if (up > 0) stamp(ctx, `settler ${i % 12}`, 60, 130, (c) => personF(c, 30, 124, 112, { t: i, ...crowd(i), arms: i % 3 ? 'pocket' : 'reach', raise: 0.7, l: 1, r: 0.4 }), x - 22 * up, y - 90 * up + 3 * Math.sin(t * 4 + i), 0.72 * up, 2);
  }
  const stoop = settle(small - 0.5, small, t) * (1 - settle(small + 0.4, small + 0.9, t));
  const [cx, cy] = S.p(bx + 1.28, by + 0.2, 0.36);
  longShadow(ctx, cx, cy, 340, 0.8, 0.12, '#04081a', 0.45);
  ai(ctx, 'claude', cx, cy + 6, 400, { t, flip: true, arms: 'hold', raise: mix(0.75, 0.2, settle(small - 0.1, small + 0.3, t)) + 0.3 * settle(machines - 0.3, machines, t), lean: 26 * stoop, turn: -0.45, nod: -0.2 * stoop + 0.08 * Math.sin(t * 3), l: 0.4, r: 1 });
  words(ctx, t, [{ w: '1', t: s.w('a million') }, { w: 'MILLION', t: people }, { w: 'PEOPLE', t: s.w('people') }], 960, 846, { size: 150, align: 'center', color: P.g0 });
}
/** The upper side of the small board */
export const boardOnMap = (t, s) => { const S = benchStage(t, s); const [bx, by] = START; return [[-0.66, -0.29], [0.66, -0.29], [0.66, 0.29], [-0.66, 0.29]].map(([x, y]) => S.p(bx + x, by + y, 0.48)); };

// ── 7.40, 7.41 · the next board is carried up, and something is written on it ──
const PLANK = { w: 1720, h: 170 };
const plankArt = () => art('129i carried plank', PLANK.w, PLANK.h, (c) => {
  form(c, rect(0, 0, PLANK.w, PLANK.h), P.g2, sh(0, -20, 0, 150, P.g0, 0.8), sh(PLANK.w, 260, 900, 60, P.g4, 0.75));
  const v = chances(791, 120);
  for (let i = 0; i < 26; i++) { c.strokeStyle = rgba('#7a4a22', 0.12 + 0.16 * v[i]); c.lineWidth = 2 + 3 * v[i + 26]; const y = PLANK.h * v[i + 52]; c.beginPath(); c.moveTo(-10, y); c.bezierCurveTo(500, y + 20 * (v[i + 78] - 0.5), 1100, y - 26 * (v[i + 78] - 0.5), 1740, y + 8); c.stroke(); }
  form(c, rect(0, 0, PLANK.w, 9), P.g0);
}, 1.5);
const siteArt = () => art('129i site', 2700, 1400, (c) => {
  c.drawImage(skyPlate('i low sun', 2700, 1000, [[0, '#23285e'], [0.4, '#6a5a94'], [0.7, '#d08a70'], [0.9, '#f8c478'], [1, '#fff0c0']], [620, 900, 560], 792), 0, 0);
  form(c, (q) => q.arc(620, 800, 92, 0, 7), '#fff6d8');
  ridge(c, [[-20, 860], [500, 800], [1200, 850], [2000, 780], [2720, 840]], 1000, '#8a5c84', sh(620, 780, 1300, 900, '#ffd08a', 0.7));
  ridge(c, [[-20, 930], [800, 890], [1700, 930], [2720, 880]], 1100, '#4a3a6e', sh(620, 860, 1500, 1000, '#e8a070', 0.55));
}, 0.8);
/** Who carries it: [place under the plank, who, height, arms longer or shorter by, steps ahead] */
const CARRIERS = [[-735, 2, 372, 0], [-520, 9, 408, 0.3], [-60, 16, 346, 0.55], [330, 13, 414, 0.1], [700, 4, 384, 0.72]];
const hipAt = (t, s) => mix(600, 1240, lin(s.a - 0.9, s.r('7.41') - 0.2, t) ** 0.9) + 26 * lin(s.r('7.41') - 0.2, s.b, t);
export const plankShot = filmed(track((s) => [[s.a - 0.8, 760, 570, 0.94], [s.w('now'), 1050, 590, 0.94, (u) => u], [s.r('7.41') - 0.35, 1190, 600, 0.98, (u) => u], [s.w('wrote') + 0.35, 1370, 470, 1.62], [s.b + 0.8, 1410, 470, 1.74, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(siteArt(), -400, -260, 2900, 1400);
  const S = stage({ x: 0, h: 1.35, d: 8, yh: 640, f: 1200 });
  ctx.save();
  ctx.translate(-400, 0);
  ctx.scale(1.42, 1);
  golden(ctx, S);
  ctx.restore();
  const x = hipAt(t, s);
  const stop = lin(s.r('7.41') - 0.6, s.r('7.41') - 0.1, t);
  const y = 408 + 7 * Math.sin(((x / (STRIDE * 440)) * 4 * Math.PI) % 628) * (1 - stop);
  const feet = 1010;
  for (const [dx, who, h, step] of CARRIERS) {
    const at = x + dx;
    longShadow(ctx, at, feet, h, 1.0, 0.2, '#3a2340', 0.4);
    personS(ctx, at, feet, h, { t: t + dx, ...crowd(who), arms: 'none', ph: (at - 200) / (STRIDE * h) + step, amp: 1 - stop, l: 1, r: 0.25, shade: 0.7, nod: 0.05 + 0.1 * Math.sin(t * 1.7 + dx), turn: [1, 0.7, 1, 0.55, 1][CARRIERS.findIndex(([place]) => place === dx)] });
  }
  form(ctx, [[x - 820, feet - 6], [x + 860, feet - 6], [x + 1250, feet + 60], [x - 420, feet + 60]], rgba('#3a2340', 0.3));
  ctx.drawImage(plankArt(), x - PLANK.w / 2, y, PLANK.w, PLANK.h);
  for (const [dx, who, h] of CARRIERS) for (const side of [-1, 1]) {
    const [shoulder, palm] = [[x + dx + side * 0.045 * h, feet - 0.765 * h], [x + dx + side * 0.2 * h, y + PLANK.h + 2]];
    sleeveArm(ctx, [shoulder, [x + dx + side * 0.215 * h, mix(shoulder[1], palm[1], 0.42)], palm], h, crowd(who).look, { lit: side < 0 ? 0.3 : 0.08 });
  }
  // Claude sits on it and writes with a pencil as long as he is tall. The short version is still small
  const wrote = lin(s.w('wrote') - 0.3, s.b + 0.35, t);
  const rows = 3;
  const [tx, ty, long] = [x - 130, y + 40, 430];
  for (let row = 0; row < rows; row++) { const u = lin((row + (row ? 0.22 : 0)) / rows, (row + 1) / rows, wrote); for (let i = 0; i < 9; i++) { const wx = i * 48; if (wx + 40 < long * u) form(ctx, rect(tx + wx, ty + row * 40, [38, 26, 40, 20, 36, 30, 40, 24, 34][i], 10), '#4a2a30'); } }
  const line = Math.min(rows - 1, Math.floor(wrote * rows));
  const share = lin(line / rows, (line + 1) / rows, wrote);
  const back = line > 0 ? 1 - s2(lin(0, 0.22, share)) : 0; // on its way to the next line it is lifted off the wood
  const tip = [tx + mix(long * (line > 0 ? lin(0.22, 1, share) : share), long, back) + 5 * Math.sin(t * 30) * (1 - back), ty + line * 40 + 4 - 40 * back - 46 * Math.sin(Math.PI * back)];
  const show = settle(s.r('7.41') - 0.75, s.r('7.41') - 0.2, t);
  const him = { x: x + 470, y: y + 74 + 3 * Math.sin(t * 5) * (1 - stop), h: 320 };
  const grip = [him.x - 0.2 * him.h, him.y - 0.285 * him.h];
  const rest = [grip[0] - 120, grip[1] + 96]; // until then it leans on his shoulder
  const at = [mix(rest[0], tip[0], show), mix(rest[1], tip[1], show)];
  const angle = Math.atan2(grip[1] - at[1], grip[0] - at[0]);
  placed(ctx, ...at, 1, angle, (c) => { form(c, [[0, 0], [38, -12], [38, 12]], '#e8cf9a'); form(c, [[0, 0], [14, -4.5], [14, 4.5]], '#2a2146'); form(c, rect(38, -13, 470, 26), '#3a8a6a', sh(0, -15, 0, 8, '#c4f0c8', 0.9)); form(c, rect(508, -13, 30, 26), '#d8a0a0'); });
  ai(ctx, 'claude', him.x, him.y, him.h, { t, sit: 1, flip: true, arms: 'hold', raise: 0.12, lean: 14 * (1 - share) * show, turn: -0.5 * show, nod: -0.12 * show + 0.08 * Math.sin(t * 6) * show, l: 1, r: 0.4 });
}, () => [860, 520, 1600, 0.3]);
/** Ground of fresh boards at eye level */
function golden(ctx, S) { form(ctx, [[-20, S.yh + 90], [1940, S.yh + 90], [1940, 1200], [-20, 1200]], '#7a4a3a', sh(700, S.yh + 60, 900, 1150, '#f0b060', 0.85)); for (let i = -14; i < 16; i++) { ctx.strokeStyle = rgba('#3a2036', 0.4); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(960 + i * 52, S.yh + 90); ctx.lineTo(960 + i * 330, 1200); ctx.stroke(); } form(ctx, rect(-20, S.yh + 84, 1960, 8), '#ffe0a0'); }
export const plankOutline = plankShot.on((t, s) => rect(hipAt(t, s) - 130, 414, 520, 158));
