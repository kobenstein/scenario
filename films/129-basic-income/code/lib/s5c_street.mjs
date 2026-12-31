// You walk along the bill by torchlight like along a road (5.78), the place you look for is blank (5.79), the torch goes out (5.80). Then the light of the plan comes on, and exactly two boards are missing (5.81). One camera, one place.
import { art, form, halo, lin, mix, P, personF, q4, rgba, s2, sh, stage, STRIDE, type, W, H } from '../../../../bausatz/index.mjs';
import { chances, clod, crowd, floorEye, lay, placed, TONE, WHO } from './signs.mjs';
import { extra } from './s3b_parts.mjs';
import { inside, nightfall, rect, settle } from './s4_parts.mjs';
import { cone, couple, gardenBench, INK, lit, PRINT, stars, torch } from './s5c_parts.mjs';

const ROAD = { w: 5.6, z: -4, d: 30 };
const PX = 170;
const PLACE = 14.6; // where it should stand
export const PAIR = { x: 0, z: 19 };
const BOARD = { plank: 0.55, long: 3.6 };
const roadArt = () => art('129g road', ROAD.w * PX, ROAD.d * PX, (c) => {
  const [w, h] = [ROAD.w * PX, ROAD.d * PX];
  const y = (z) => h - (z - ROAD.z) * PX;
  form(c, rect(0, 0, w, h), TONE.paper[0], sh(-40, 0, w * 0.6, 0, '#fff8e4', 0.7), sh(w + 60, 0, w * 0.5, 0, '#9a8094', 0.6));
  const v = chances(781, 160);
  for (let i = 0; i < 44; i++) {
    const z = ROAD.z + 0.6 + i * 0.66;
    if (z > PLACE - 0.4 && z < PLACE + 7.6) continue;
    form(c, rect(60, y(z) - 34, 220 + 240 * v[i], 30), rgba(PRINT, 0.62));
    form(c, rect(w - 60 - 90 - 90 * v[i + 50], y(z) - 34, 90 + 90 * v[i + 50], 30), rgba(PRINT, 0.62));
    if (i % 4 === 3) form(c, rect(40, y(z) + 24, w - 80, 5), rgba(PRINT, 0.4));
  }
  type(c, 'THEY GET', w / 2, y(PLACE + 0.95), { size: 128, align: 'center', color: PRINT });
  type(c, 'THAT BACK', w / 2, y(PLACE + 0.1), { size: 128, align: 'center', color: PRINT });
  Object.assign(c, { strokeStyle: PRINT, lineWidth: 11, lineCap: 'round' });
  c.setLineDash([44, 34]);
  c.strokeRect(90, y(PLACE + 6.9), w - 180, 4.9 * PX);
}, 1);
const goesOn = (s) => s.r('5.81') - 0.2;
const streetStage = (t, s) => {
  const z = zNow(t, s);
  const up = settle(goesOn(s), s.w('catch') + 0.25, t);
  const down = q4(lin(s.w('catch') - 0.1, s.w('just') + 0.12, t));
  const at = settle(s.w('place') + 0.2, s.w("isn't one") + 0.3, t);
  const on = lin(s.w('just'), s.b + 0.7, t);
  const back = 0.75 * lin(s.w("isn't one") - 0.3, goesOn(s), t); // slowly away from the empty field
  const cam = mix(mix(z - 4.2 - back, 5.4, up), PAIR.z - 5.5 + 0.7 * on, down);
  return stage({ x: mix(mix(0.25, 0.2, up), 0.12, down), h: mix(mix(mix(2.35, 3.3, at), 5.4, up), 2.25 + 0.3 * on, down), d: -cam, yh: mix(mix(mix(300, 70, at), 210, up), 250 - 35 * on, down), f: 1700 });
};
const zNow = (t, s) => { const walk = lin(s.a - 0.7, s.w("isn't one") - 0.05, t); return mix(0.4, PLACE - 3.1, walk * 0.94 + 0.06 * s2(walk)); };
const FOLK = (() => { const v = chances(811, 300); const list = []; for (let row = 1; row < 7; row++) for (let i = 0; i < 9; i++) { const n = row * 9 + i; const [x, z] = [-9.2 + i * 2.3 + 1.1 * (v[n] - 0.5) + (row % 2) * 1.1, 12.2 + row * 3 + 1.2 * (v[n + 70] - 0.5)]; if (Math.hypot(x - PAIR.x, (z - PAIR.z) * 0.55) < 2.5 || (Math.abs(x) < 1.6 && z < PAIR.z)) continue; list.push([x, z, n]); } return list.sort((a, b) => b[1] - a[1]); })();
/** The two boards under them: rows −1 and 0, from z0 to z1 */
const GAP = { x0: -0.55, x1: 0.55, z0: PAIR.z - 1.75, z1: PAIR.z + 0.55 };
export const goldenFloor = (ctx, S) => floorEye(ctx, S, { x0: -18.15, x1: 18.15, z0: PAIR.z - 1.75 - 7 * BOARD.long, z1: 46, ...BOARD, light: [0, PAIR.z, 15], tones: ['#3a3350', '#b57f2c', '#f6d586'], fog: '#15204c', seed: 9, gone: () => 0 });
export const streetShot = (ctx, t, s) => {
  const S = streetStage(t, s);
  // in the dark the bill is gone and the floor is there, then the light comes up on it
  const gold = t < goesOn(s) ? 0 : 1;
  const dark = gold ? 1 - settle(goesOn(s), goesOn(s) + 0.5, t) : settle(goesOn(s) - 0.18, goesOn(s), t);
  const fallen = s.w('just') - 0.02;
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, W, H);
  ctx.drawImage(lit('bill night', W, 1500, [[960, 640, 360, 2.6, 0.5]], { stops: [[0, INK], [0.4, '#101d4a'], [0.7, '#33406e'], [1, '#c79a62']], seed: 782 }), 0, S.yh - 660, W, 1500);
  stars(ctx, t, { h: Math.max(40, S.yh), count: 50, seed: 783 });
  if (gold > 0) {
    goldenFloor(ctx, S);
    if (t > fallen) gap(ctx, S, t, [0, 1].map((side) => { const age = Math.max(0, t - fallen - 0.09 * side); return { deep: 4.9 * age * age, tip: 1.6 * age * age * (side ? 1 : -1.3), roll: 0.5 * age * (side ? 1 : -1) }; }));
  }
  if (gold < 1) lay(ctx, S, roadArt(), { x: 0, z: ROAD.z, w: ROAD.w, d: ROAD.d, step: 1.5 });
  // night, and the light you carry
  const out = lin(s.r('5.80') + 0.12, s.r('5.80') + 0.2, t);
  const z = zNow(t, s);
  const look = lin(s.w("isn't one") - 0.3, s.w("isn't one") + 0.2, t);
  const round = 2.6 * (t - s.w("isn't one")); // the light goes round the empty field
  const search = [mix(1.35 * Math.sin((t - s.a) * 3.1), 0.2 + 0.85 * Math.sin(round), look), z + mix(2.7 + 0.5 * Math.sin((t - s.a) * 2.3), 6 + 1.1 * Math.cos(round), s2(look))];
  const k = S.k(z);
  const [x, y] = S.pt(-1.15, 0, z);
  const tall = 1.8 * k;
  const beam = 1 - out;
  const [lx, ly] = S.pt(search[0], 0, search[1]);
  const handAt = [x + 0.205 * tall, y - 0.47 * tall];
  if (gold < 1) {
    nightfall(ctx, lx, ly + 20, mix(720, 1000, out), mix(0.93, 0.95, out), INK);
    if (out > 0) form(ctx, rect(0, 0, W, H), rgba(INK, 0.86 * out));
    if (beam > 0) { cone(ctx, handAt, [lx, ly], 1.05 * S.k(search[1]), { a: 0.62 * beam, flat: 0.5 }); halo(ctx, lx, ly, 1.5 * S.k(search[1]), P.g0, 0.5 * beam, { flat: 0.42 }); }
  }
  if (gold > 0) crowdOf(ctx, S, t, { sit: (px, py, size) => {
    const shock = settle(s.w('just') - 0.02, s.w('just') + 0.18, t);
    const after = Math.max(0, t - s.w('just'));
    const feet = { amp: 0.3 * shock, ph: 0.42 * t, nod: -0.45 * shock };
    gardenBench(ctx, px, py, 1.8 * size, { den: 1, sitters: streetShot.gone ? null : (c) => couple(c, px, py + (0.04 + 0.05 * Math.sin(20 * after) * Math.exp(-5 * after)) * size, 1.8 * size, { t, l: 0.8, r: 0.7, her: feet, him: { ...feet, ph: 0.42 * t + 0.3 } }) });
    billSheet(ctx, t, s, px, py, size);
  } });
  if (dark > 0) form(ctx, rect(0, 0, W, H), rgba(INK, dark));
  const risen = gold * (1 - dark);
  if (y - tall < H + 40 && k < 1700 / 0.9) {
    form(ctx, (c) => c.ellipse(x, y, 0.2 * tall, 0.03 * tall, 0, 0, 7), rgba(INK, 0.5));
    const walking = 1 - lin(s.w("isn't one") - 0.25, s.w("isn't one") - 0.05, t);
    personF(ctx, x, y, tall, { t, look: WHO.you.look, back: 1, away: 0.85, turn: 0.4 * mix(Math.sin((t - s.a) * 3.1), Math.sin(round), look), ph: z / (STRIDE * 1.8), amp: 0.9 * walking, arms: 'hold', raise: 0.12 * beam, thing: torch, nod: -0.25, l: 0.12 + 0.4 * risen, r: 0.25 + 0.7 * beam + 0.4 * risen, shade: 0.8 });
  }
  if (out > 0 && risen < 1) form(ctx, rect(0, 0, W, H), rgba(INK, 0.6 * out * (1 - risen)));
  if (gold > 0) nightfall(ctx, S.X(PAIR.x, PAIR.z), S.Y(0.8, PAIR.z), 1350, 0.62 * settle(s.w('catch') + 0.3, s.w('just') + 0.3, t), INK);
};
/** The gap in the golden floor: what lies under it, and the two boards that belong there: deep = metres they still are below, tip and roll = how they lean */
export function gap(ctx, S, t, boards) {
  const quad = [S.pt(GAP.x0, 0, GAP.z1), S.pt(GAP.x1, 0, GAP.z1), S.pt(GAP.x1, 0, GAP.z0), S.pt(GAP.x0, 0, GAP.z0)];
  inside(ctx, quad, (c) => {
    form(c, quad, '#070c26');
    const [cx, cy] = S.pt(0.05, 0, PAIR.z - 0.9);
    halo(c, cx, cy + 60, 260, '#4560c8', 0.55);
    const v = chances(784, 60);
    for (let i = 0; i < 30; i++) form(c, (q) => q.arc(cx - 260 + 520 * v[i], cy - 130 + 320 * v[i + 30], 1.5 + 2 * v[i], 0, 7), rgba('#dfe6ff', 0.6 + 0.3 * Math.sin(t * 2 + i)));
    clod(c, cx + 60, cy + 70, 150, { kind: 'houses', seed: 4, haze: 0.35, den: 1 });
    for (const [side, { deep, tip, roll }] of boards.entries()) {
      if (deep > 40) continue;
      const [l, r] = [GAP.x0 + side * 0.55, GAP.x0 + side * 0.55 + 0.55];
      const corner = (x, z, end) => S.pt(x, -deep + end * tip - (x - (l + r) / 2) * roll, z);
      const outline = [corner(l, GAP.z1, 1), corner(r, GAP.z1, 1), corner(r, GAP.z0, -1), corner(l, GAP.z0, -1)];
      form(c, outline, '#c98a32', sh(0, cy - 90, 0, cy + 160, '#fbdc84', 0.6), sh(outline[1][0], 0, outline[1][0] - 14, 0, '#6b3f2a', 0.7));
    }
    // the cut edges: behind and on the left
    form(c, [quad[0], quad[1], S.pt(GAP.x1, -0.1, GAP.z1), S.pt(GAP.x0, -0.1, GAP.z1)], '#8a5a34');
    form(c, [quad[0], S.pt(GAP.x0, -0.1, GAP.z1), S.pt(GAP.x0, -0.1, GAP.z0), quad[3]], '#5a3426');
    form(c, [quad[1], S.pt(GAP.x1, -0.1, GAP.z1), S.pt(GAP.x1, -0.1, GAP.z0), quad[2]], '#5a3426');
  });
  ctx.strokeStyle = rgba('#fff0c0', 0.8);
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(...quad[3]); ctx.lineTo(...quad[2]); ctx.stroke();
}
export function crowdOf(ctx, S, t, { sit }) {
  const seat = () => { const k = S.k(PAIR.z); sit(...S.pt(PAIR.x, 0, PAIR.z), k); };
  let seated = false;
  for (const [x, z, n] of FOLK) {
    if (!seated && z < PAIR.z) { seat(); seated = true; }
    if (z < 0.7 - S.d) continue;
    const k = S.k(z);
    const [px, py] = S.pt(x, 0, z);
    if (px < -160 || px > W + 160) continue;
    const who = crowd(n);
    form(ctx, [[px - 0.16 * k, py], [px + 0.16 * k, py], [px + 0.1 * k, py + 0.4 * k], [px - 0.34 * k, py + 0.4 * k]], rgba(INK, 0.3));
    extra(ctx, `g all ${n % 24}`, px, py, (1.7 + 0.12 * (n % 3) / 2) * k, 0.02 * Math.sin(t * 1.5 + n), (c) => personF(c, 0, 0, 1000, { look: who.look, hair: who.hair, turn: ((n * 7) % 9) / 9 - 0.5, arms: n % 3 ? 'down' : 'pocket', l: 0.8, r: 0.6, shade: 0.5 }));
  }
  if (!seated) seat();
}
/** The bill comes down on their laps */
function billSheet(ctx, t, s, x, y, k) {
  const fall = lin(s.w('sent these') - 0.15, s.w('bill') + 0.02, t);
  if (fall <= 0) return;
  const down = 1 - (1 - fall) ** 1.6;
  const swing = Math.sin(fall * 9) * (1 - fall);
  placed(ctx, x + 0.02 * k + 0.7 * k * swing, y - mix(2.5, 0.6, down) * k, k / 330, 0.5 * swing - 0.05, (c) => {
    c.scale(1, mix(1, 0.62, s2(lin(0.75, 1, fall))));
    form(c, rect(-88, -122, 190, 252), rgba(INK, 0.4));
    form(c, [[-95, -130], [95, -130], [95, 118], [70, 130], [-95, 130]], TONE.paper[0], sh(-110, -140, 40, 60, '#fff8e4', 0.9), sh(120, 150, 30, 50, '#8d7090', 0.6));
    type(c, 'SALES TAX', 0, -78, { size: 38, align: 'center', color: PRINT });
    for (let i = 0; i < 6; i++) { form(c, rect(-72, -44 + i * 26, 62 + 18 * Math.abs(Math.sin(i * 2)), 9), rgba(PRINT, 0.5)); form(c, rect(34, -44 + i * 26, 38, 9), rgba(PRINT, 0.5)); }
  });
}
/** Between the feet of the two, and the height of somebody standing there */
export const pairPlace = (t, s) => { const S = streetStage(t, s); const k = S.k(PAIR.z); return [S.X(PAIR.x, PAIR.z), S.Y(0, PAIR.z) + 0.04 * k, 1.8 * k]; };
