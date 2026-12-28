// 3.21 to 3.29: a paddling pool that begins to tremble. The gate in the blue morning, half a year of shifts, 90,000 parts, and the one job, every day the same.
import { art, at, clamp, even, form, H, halo, lin, mix, orb, P, personS, q4, ring, s2, sh, STRIDE, type, W } from '../../../../bausatz/index.mjs';
import { glideTo, through } from './hook-parts.mjs';
import { flight } from './s6-fly.mjs';
import { armTo } from './s6.mjs';
import { pool as shadowPool, source } from './s4.mjs';
import { backdrop, drum, FRAME, outside, pool, PRESSED, pressed, sparks, stamped, STEEL, TAR, veil, weldArm } from './s3.mjs';
import { pastTheEdge } from './s3-brooks.mjs';
import { BOX, CAST, giant, handT, label, lunchbox, matter, other, oval, part, plank, put, robotS, ROBOT_STRIDE, SHELL } from './signs.mjs';

// ── 3.21: the pool ──
const NOON = [[0, '#3a7fc0'], [0.4, '#79b9e0'], [0.75, '#cfe6ee'], [1, '#fff0c8']];
const RUBBERY = matter('#e58a72', '#ffe2b4', '#8a3f66', '#fff6de');
const AIR = matter('#f0c24e', '#fff3b8', '#a8663a', '#ffffff');
const HIDE = matter('#a0643e', '#ffd39a', '#4a2a48', '#fff0cc');
const treads = (s) => [s.w('safe') - 1.4, s.w('safe') - 0.62, s.w('safe') + 0.02, s.w('safe') + 0.66]; // heavy steps, nearer every time
const shudder = (t, s) => treads(s).reduce((sum, when, i) => sum + (0.35 + 0.3 * i) * ring(t - when, 3.4, 3.4), 0);
const WATER = 640;
export function paddling(ctx, t, s) {
  const lamp = [420, -500];
  const heave = shudder(t, s);
  through(ctx, { s: 1.02 + 0.05 * lin(s.a, s.b, t), x: 960, y: 540 }, (c) => {
    backdrop(c, 'noon', (x, y) => 0.12 + 0.55 * clamp(y / 620) + 0.4 * pool(330, 120, 500)(x, y), NOON);
    for (const [x, y, w] of [[1240, 150, 330], [600, 250, 210], [1700, 300, 260]]) for (const [dx, dy, r] of [[-0.3, 0, 0.2], [-0.05, -0.1, 0.28], [0.25, -0.02, 0.22]]) form(c, oval([x + dx * w + 9 * t - 9 * s.a, y + dy * w], r * w, r * w * 0.62), '#f4f6f4', sh(x, y + r * w, x, y - r * w * 0.2, '#9fc6e2', 0.7));
    form(c, [...Array.from({ length: 240 }, (_, i) => [-80 + i * 9, 512 - 30 * Math.abs(Math.sin(i * 0.105)) - 16 * Math.abs(Math.sin(i * 0.231 + 1))]), [2080, 700], [-80, 700]], '#2f7d78', sh(300, 470, 300, 640, '#8fd08a', 0.6)); // the hedge
    // the far side of the pool
    part(c, plank(-120, WATER - 74, 2200, 60, 30), RUBBERY, lamp, { edge: 0.12 });
    part(c, plank(-120, WATER - 36, 2200, 50, 25), AIR, lamp, { edge: 0.12 });
    // the belt with the tools hangs over it
    c.save();
    c.translate(1560, WATER - 72 + 5 * heave);
    c.rotate(0.03 * heave);
    part(c, even([[-150, -8, 1], [150, -8, 1], [150, 22, 1], [-150, 22, 1]], 60, 0.3), HIDE, [-900, -900], { edge: 0.12 });
    part(c, [[-118, 14], [-30, 14], [-38, 104], [-108, 104]], HIDE, [-900, -900], { edge: 0.06 });
    part(c, [[36, 14], [124, 14], [112, 92], [48, 92]], HIDE, [-900, -900], { edge: 0.06 });
    part(c, plank(-88, -70, 20, 92, 5), RUBBERY, [-900, -900], { edge: 0.14 });
    part(c, plank(-112, -96, 68, 30, 6), STEEL, [-900, -900], { edge: 0.14 });
    part(c, plank(62, -58, 16, 80, 5), matter('#2f6f9a', '#aee0f0', '#173a68', '#ffffff'), [-900, -900], { edge: 0.14 });
    part(c, plank(92, -46, 12, 70, 5), AIR, [-900, -900], { edge: 0.14 });
    part(c, plank(-14, -14, 40, 42, 6), STEEL, [-900, -900], { edge: 0.14 });
    c.restore();
    // the water: rings that run out from where the steps come from
    form(c, plank(-120, WATER, 2200, 700), '#2f95b8', sh(960, 1180, 960, 640, '#154a86', 0.9), sh(300, 700, 1500, 860, '#1f6f9e', 0.0001), sh(1500, 760, 200, 700, '#9fe3e0', 0.6));
    c.save();
    c.beginPath();
    c.rect(-120, WATER, 2200, 600);
    c.clip();
    c.lineCap = 'round';
    treads(s).forEach((when, i) => {
      for (let k = 0; k < 3; k++) {
        const since = t - when - k * 0.13;
        if (since <= 0 || since > 2.2) continue;
        const r = 240 + 1150 * since;
        c.globalAlpha = 0.75 * (1 - since / 2.2) * (0.5 + 0.17 * i);
        for (const [shift, colour, w] of [[0, '#e6fffa', 7], [11, '#125080', 8]]) {
          c.strokeStyle = colour;
          c.lineWidth = w * (1 + since);
          c.beginPath();
          c.ellipse(2010, WATER + 150, r + shift, (r + shift) * 0.27, 0, 0, 2 * Math.PI);
          c.stroke();
        }
      }
    });
    c.globalAlpha = 0.5;
    for (let i = 0; i < 26; i++) form(c, plank(((i * 211 + 26 * t) % 2100) - 90, WATER + 24 + ((i * 67) % 400), 60 + ((i * 37) % 80), 4, 2), i % 2 ? '#9fe3e6' : '#1a6496');
    c.restore();
    // you on the air mattress
    c.save();
    c.translate(800 + 14 * Math.sin(t * 0.5), WATER + 92 + 6 * Math.sin(t * 1.3) + 15 * heave);
    c.rotate(0.012 * Math.sin(t * 1.1) + 0.03 * heave);
    form(c, oval([40, 66], 640, 44), '#0f3f74');
    for (let i = 0; i < 8; i++) part(c, plank(-570 + i * 146, -18, 152, 76, 36), i % 2 ? RUBBERY : AIR, [-400, -1000], { edge: 0.09 });
    part(c, plank(-600, -62, 190, 76, 38), AIR, [-400, -1000], { edge: 0.09 });
    c.save();
    c.translate(480, -58);
    c.rotate(-Math.PI / 2);
    const lying = [0, 0, 960];
    armTo(c, lying, CAST.you, [-60, -845], { from: [6, -746], bend: 1, pose: 'rest', thick: 1.05, lamp: [900, -600], dim: 0.4 });
    personS(c, 0, 0, 960, { ...CAST.you, t, arms: 'none', nod: 0.1, l: 0.2, r: 1, shade: 0.4 });
    armTo(c, lying, CAST.you, [-66, -880], { from: [-10, -746], bend: 1, pose: 'rest', thick: 1.05, long: [190, 178], lamp: [900, -600] });
    c.restore();
    c.restore();
    // the near edge
    part(c, plank(-120, 1010 + 6 * heave, 2200, 130, 60), RUBBERY, lamp, { edge: 0.09 });
  });
}

// ── 3.22: the gate ──
const MORNING = [[0, '#0f1c56'], [0.35, '#2a4a94'], [0.65, '#6f93cc'], [0.88, '#c9d6ea'], [1, '#ffe6c4']];
const BRICK = matter('#223a7c', '#7f9fd8', '#0c1644', '#dbe6ff');
const SIGN22 = [1364, 262, 312];
const SHADES = [BOX.plum, BOX.petrol, BOX.apricot, BOX.lilac, BOX.slate, BOX.cream];
export function clockIn(ctx, t, s, { sign = true } = {}) {
  const lamp = [1370, 300];
  const ding = s.w('clocked') + 0.02;
  through(ctx, { s: 1 + 0.045 * lin(s.a - 0.5, s.b + 0.5, t), x: 960, y: 540 }, (c) => {
    backdrop(c, 'morning', (x, y) => 0.1 + 0.6 * clamp((y - 60) / 640) + 0.26 * pool(300, 620, 700, 0.6)(x, y), MORNING);
    // the works, far behind
    for (let i = 0; i < 6; i++) form(c, [[i * 330 - 160, 700], [i * 330 - 160, 430], [i * 330 + 60, 520], [i * 330 + 170, 430], [i * 330 + 170, 700]], '#4a69ac', sh(i * 330 - 160, 700, i * 330 - 160, 460, '#9db6de', 0.7));
    for (const [x, w, h] of [[160, 46, 330], [260, 40, 280]]) form(c, plank(x, 700 - h - 120, w, h + 120), '#3d5a9e');
    // the gate
    part(c, plank(880, 110, 1300, 800), BRICK, [300, 200], { edge: 0.01, wrap: 0.35 });
    form(c, plank(1010, 420, 720, 500), '#0a1240', orb(1370, 560, 420, '#ffd79a', 0.9), orb(1370, 430, 300, '#fff0c8', 0.8));
    for (let x = 1030; x < 1730; x += 44) form(c, plank(x, 420, 9, 78), '#0c1644'); // it has been drawn up, its points still show
    form(c, plank(1010, 412, 720, 16), '#0c1644');
    if (sign) board(c, SIGN22, t, ding);
    // the ground
    form(c, plank(-100, 884, 2200, 300), '#1b2c6c', orb(1370, 900, 620, '#ffd79a', 0.75, 0.24), sh(0, 1090, 0, 930, '#080e36', 0.8));
    // the queue
    const walk = 118 * (t - s.a) + 26 * Math.sin((t - s.a) * 2);
    [['p', 0], ['p', 3], ['r', 0], ['p', 5], ['p', 2], ['r', 1], ['p', 4], ['p', 1], ['r', 2], ['p', 6], ['p', 7]].forEach(([kind, i], k) => {
      const x = 1530 - k * 178 + walk;
      const h = kind === 'r' ? 520 : 470 + ((i * 37) % 60);
      const y = 916 + (k % 2) * 16;
      const inside = s2(lin(1290, 1560, x));
      if (inside >= 1 || x < -200) return;
      c.save();
      c.globalAlpha *= 1 - s2(lin(0.75, 1, inside));
      form(c, [[x - 30, y - 2], [x + 30, y - 2], [x - 160, y + 60], [x - 260, y + 60]], null, sh(x, y, x - 220, y + 60, '#080e36', 0.7));
      if (kind === 'r') robotS(c, x, y, h, { who: SHELL.moon, lamp, ph: (walk + k * 60) / (ROBOT_STRIDE * h), amp: 0.7, mind: 1 });
      else {
        const ph = (walk + k * 90) / (STRIDE * h);
        const swing = 0.05 * h * Math.sin(2 * Math.PI * ph);
        personS(c, x, y, h, { ...other(i), t, ph, amp: 0.7, l: 0.15, r: 0.9, front: 1, shade: 0.9 });
        lunchbox(c, x + 6 - swing, y - 0.24 * h, 0.21 * h, { light: SHADES[i % 6], lamp, shadow: 0 });
      }
      c.restore();
    });
    // the frame of the gate stands in front of them
    part(c, plank(1700, 110, 480, 830), BRICK, [300, 200], { edge: 0.02, wrap: 0.35 });
    part(c, plank(1742, 560, 120, 170, 10), STEEL, lamp, { edge: 0.05 });
    form(c, oval([1802, 620], 38), '#f2f0e6');
    form(c, [[1799, 620], [1799, 592], [1805, 592], [1805, 620]], '#0c1644');
    form(c, [[1800, 617], [1826, 632], [1823, 637], [1799, 623]], '#0c1644');
    form(c, plank(1762, 680, 80, 9, 3), '#0c1644');
    halo(c, 1802, 684, 90, P.g2, 0.9 * lin(ding - 0.06, ding, t) * (1 - lin(ding + 0.4, ding + 0.9, t)));
  });
}
/** The sign over the gate: slats that turn over and say CLOCKED IN */
function board(c, [x, y, r], t, ding) {
  part(c, plank(x - r, y - 96, 2 * r, 192, 10), TAR, [x, y - 600], { edge: 0.03 });
  const text = 'CLOCKED IN';
  for (let i = 0; i < 10; i++) {
    const wide = (2 * r - 44) / 10;
    const px = x - r + 22 + (i + 0.5) * wide;
    const u = lin(ding - 0.3 + i * 0.03, ding - 0.08 + i * 0.03, t);
    c.save();
    c.translate(px, y);
    c.scale(1, Math.max(0.04, Math.abs(Math.cos(Math.PI * u))));
    form(c, plank(-wide / 2 + 3, -74, wide - 6, 148, 5), u > 0.5 ? '#0d1a52' : '#1f3274', sh(0, -74, 0, 74, '#4a64b4', u > 0.5 ? 0.25 : 0.6));
    if (u > 0.5) type(c, text[i], 0, 36, { size: 108, align: 'center', color: '#fff0c8' });
    c.restore();
    form(c, plank(px - wide / 2 + 3, y - 1.5, wide - 6, 3), '#070c30');
  }
}

// ── 3.23: half a year of shifts ──
const MONTHS = [4, 5, 4, 4, 5, 4];
const [CW, CH, GAP] = [57, 66, 26];
const COLUMNS = MONTHS.flatMap((weeks, m) => Array.from({ length: weeks }, () => m)).map((m, week) => 118 + week * CW + m * GAP + 38);
const WALL23 = [960, 385, 860];
const shiftView = (t, s) => glideTo({ s: 1, x: 960, y: 540 }, { s: 1.05, x: 960, y: 520 }, lin(s.a, s.b, t));
const workers = [[330, 1.15, 0], [930, 1.0, 0.9], [1560, 1.12, 1.7]];
export function shifts(ctx, t, s) {
  const lamp = [960, -300];
  through(ctx, shiftView(t, s), (c) => {
    backdrop(c, 'shift hall', (x, y) => 0.1 + 0.42 * pool(960, 300, 1100, 0.6)(x, y), MORNING);
    part(c, plank(70, 172, 1780, 420, 12), BRICK, lamp, { edge: 0.01, wrap: 0.3 });
    const done = lin(s.w('worked') - 0.35, s.w('year') + 0.25, t) * 130;
    COLUMNS.forEach((x, week) => {
      for (let day = 0; day < 5; day++) {
        const u = clamp((done - (week * 5 + day)) / 3.2);
        const y = 214 + day * CH;
        if (outside(c, x, y + CH / 2, CH)) continue;
        c.save();
        c.translate(x, y + CH / 2);
        const stir = lin(0, 0.5, t - s.a - 0.25 - week * 0.045 - day * 0.03); // a wave runs through the empty plates first
        c.scale(1, Math.max(0.06, Math.abs(Math.cos(Math.PI * (u > 0 ? u : stir)))));
        const on = u > 0.5;
        form(c, plank(-CW / 2 + 4, -CH / 2 + 4, CW - 8, CH - 8, 5), on ? '#cfe2f4' : '#1a2c6c', sh(-CW / 2, -CH / 2, CW / 2, CH / 2, on ? '#ffffff' : '#3a55a4', on ? 0.8 : 0.5));
        if (on) { // one sheet per shift
          form(c, [[-15, -11], [9, -11], [17, -4], [17, 11], [-15, 11]], '#3f62b4');
          form(c, oval([-9, 0], 2.4), '#cfe2f4');
        }
        c.restore();
        form(c, plank(x - CW / 2 + 4, y + CH / 2 - 1, CW - 8, 2), '#0c1644');
      }
    });
    // underneath they work
    form(c, plank(-100, 900, 2200, 300), '#16255f', orb(960, 900, 1000, '#7f9fd8', 0.7, 0.2), sh(0, 1090, 0, 940, '#080e36', 0.8));
    workers.forEach(([x, size, late], i) => {
      if (outside(c, x, 700, 330)) return;
      const beat = ((t - s.a + late) % 1.9) / 1.9;
      const down = s2(lin(0.05, 0.3, beat)) * (1 - s2(lin(0.62, 0.9, beat)));
      const h = 430 * size;
      const flip = i === 2;
      const side = flip ? -1 : 1;
      shadowPool(c, x + side * 60, 912, 190, 16, 0.6);
      part(c, plank(x + side * 0.38 * h - 90, 912 - 0.36 * h, 180, 20, 4), STEEL, lamp, { edge: 0.12 });
      for (const leg of [-70, 56]) part(c, plank(x + side * 0.38 * h + leg, 912 - 0.33 * h, 14, 0.33 * h), TAR, lamp, { edge: 0.1 });
      const spots = robotS(c, x, 912, h, { who: SHELL.moon, lamp, flip, mind: 1, bow: 0.16 * down, nod: 0.14, near: { to: [mix(230, 330, down), mix(-640, -500, down)], bend: 1, pose: 'cup' }, far: { to: [mix(250, 350, down), mix(-650, -505, down)], bend: 1, pose: 'cup' } });
      pressed(c, spots.hand[0] + side * 34, spots.hand[1] + 6, 150, { flat: 0.28, angle: side * mix(-0.3, 0, down), lamp }); // down on the bench, up again, down again
    });
  });
  const shown = s2(lin(s.w('worked') - 0.3, s.w('worked') + 0.05, t));
  type(ctx, '6 MONTHS · MON–FRI · 10-HOUR SHIFTS', 960, 104, { size: 76, align: 'center', color: '#fff0d2', a: shown });
  source(ctx, ['FIGURE AI (COMPANY FIGURES) · BMW PLANT SPARTANBURG · 2025'], 960, 148, { a: s2(lin(s.w('plant') - 0.1, s.w('plant') + 0.2, t)), color: '#e6ecff', align: 'center' });
}
const signToWall = (next) => ({
  k: 'fn', lead: 0.45, dur: 1.15,
  fn(ctx, u, before, after) {
    flight(ctx, u, before, after, { a: SIGN22, b: WALL23, m: [1040, 420, 900], edge: (r) => plank(-r, -0.25 * r, 2 * r, 0.5 * r) });
    void next;
  },
});

// ── 3.24: ninety thousand ──
const SKYLINE = 352;
const LENS = 1400;
const ROWS = 300; // 300 rows of 300 sheets
const [DEEP, SHEET, BROAD] = [0.72, 0.62, 0.92];
const strip = (px) => art(`strip of sheets ${px}`, 20 * px, Math.max(4, Math.round(px * 0.64)), (c) => {
  const k = px;
  for (let i = 0; i < 20; i++) {
    const x = i * k;
    form(c, [[x + 0.04 * k, 0.02 * k], [x + 0.7 * k, 0.02 * k], [x + 0.96 * k, 0.2 * k], [x + 0.96 * k, 0.62 * k], [x + 0.22 * k, 0.62 * k], [x + 0.04 * k, 0.48 * k]], i % 3 ? '#a9bbe4' : '#b9c8ec', sh(x, 0, x + k, 0.6 * k, i % 2 ? '#e6eeff' : '#d6e0fa', 0.7));
    if (px > 12) { form(c, oval([x + 0.16 * k, 0.32 * k], 0.045 * k), '#1b2f74'); form(c, plank(x + 0.3 * k, 0.12 * k, 0.4 * k, 0.05 * k), '#7f96d0'); form(c, plank(x + 0.34 * k, 0.5 * k, 0.4 * k, 0.05 * k), '#7f96d0'); }
  }
}, 1);
const fieldView = (t, s) => {
  const back = q4(lin(s.r('3.24') - 0.3, s.w('parts') + 0.25, t));
  const on = lin(s.r('3.24'), s.b, t);
  return { high: mix(1.35, 5.3, back) + 0.35 * on, near: mix(2.45, 9.6, back) + 0.4 * on };
};
const onField = ({ high, near }, column, row) => { // middle of a sheet: [x, y, width]
  const z = near + row * DEEP;
  return [960 + (column * LENS) / z, SKYLINE + (LENS * high) / z, LENS / z];
};
export function field(ctx, t, s) {
  const view = fieldView(t, s);
  backdrop(ctx, 'field sky', (x, y) => 0.14 + 0.72 * clamp(y / 400) ** 1.4 + 0.2 * pool(960, 380, 700, 0.3)(x, y), MORNING);
  form(ctx, plank(-60, SKYLINE - 3, W + 120, H), '#2a4488', sh(0, SKYLINE, 0, 700, '#8fa9dc', 0.8), sh(0, 1100, 0, 700, '#0f1c56', 0.7));
  const wave = s2(lin(s.w('ninety') - 0.4, s.w('parts') + 0.7, t));
  for (let row = ROWS - 1; row >= 0; row--) {
    const z = view.near + row * DEEP;
    const [top, low] = [SKYLINE + (LENS * view.high) / (z + SHEET), SKYLINE + (LENS * view.high) / z];
    const wide = LENS / z;
    if (top > H + 20) continue;
    const first = Math.max(-150, Math.floor(-960 / wide) - 1);
    const last = Math.min(150, Math.ceil(960 / wide) + 1);
    if (wide > 190) {
      const far = LENS / (z + SHEET);
      for (let i = first; i < last; i++) {
        const on = (u, v) => [960 + (i + u) * mix(far, wide, v), mix(top, low, v)];
        if (outside(ctx, ...on(0.5, 0.5), wide * 0.7)) continue;
        form(ctx, [on(0.04, 0.03), on(0.7, 0.03), on(0.96, 0.3), on(0.96, 1), on(0.22, 1), on(0.04, 0.75)].map(([x, y]) => [x, y + 0.03 * wide]), '#14245e');
        form(ctx, [on(0.04, 0), on(0.7, 0), on(0.96, 0.28), on(0.96, 0.97), on(0.22, 0.97), on(0.04, 0.73)], '#a4b7e2', sh(...on(1, 1), ...on(0.2, 0), '#eef3ff', 0.75));
        for (const [u, v] of [[0.13, 0.36], [0.13, 0.6], [0.88, 0.45], [0.88, 0.72]]) form(ctx, oval(on(u, v), wide * 0.022, wide * 0.022 * ((low - top) / (wide * 0.62))), '#1b2f74');
        form(ctx, [on(0.24, 0.12), on(0.66, 0.12), on(0.67, 0.18), on(0.24, 0.18)], '#6d86c8');
        form(ctx, [on(0.32, 0.82), on(0.86, 0.82), on(0.86, 0.88), on(0.32, 0.88)], '#6d86c8');
      }
      continue;
    }
    const px = wide > 120 ? 190 : wide > 60 ? 120 : wide > 26 ? 60 : wide > 12 ? 26 : 12;
    const image = strip(px);
    const tall = Math.max(1.2, (low - top) * 1.02);
    if (low - top > 5) form(ctx, plank(960 + first * wide, top + tall * 0.16, (last - first) * wide, tall), '#14245e');
    for (let i = Math.floor((first + 150) / 20) * 20 - 150; i < last; i += 20) ctx.drawImage(image, 960 + i * wide, top, 20 * wide, tall);
  }
  // the light runs over it as they are counted
  if (wave > 0 && wave < 1) {
    const y = mix(H, SKYLINE, wave ** 0.4);
    form(ctx, plank(-60, y - 60, W + 120, 120), null, sh(0, y + 60, 0, y, '#ffffff', 0.35));
  }
  form(ctx, plank(-60, SKYLINE - 6, W + 120, 90), null, sh(0, SKYLINE + 80, 0, SKYLINE - 6, '#dfe6f6', 0.55));
  // the robot that lays down the next one
  for (const [column, row, late, flip] of [[2.6, 5.2, 0, false], [-4.4, 11.3, 0.8, true], [9.3, 21.4, 1.5, true]]) {
    const [x, y, wide] = onField(view, column, row);
    const down = 0.5 - 0.5 * Math.cos((t + late) * 3.2);
    const h = 2.7 * wide;
    if (x > W + 300 || x < -300) continue;
    const side = flip ? -1 : 1;
    shadowPool(ctx, x - side * 0.2 * h, y, 0.3 * h, 0.05 * h, 0.55);
    const spots = robotS(ctx, x, y + 0.01 * h, h, { who: SHELL.moon, lamp: [x + 300, SKYLINE - 200], flip, mind: 1, bow: 0.4 * down, nod: 0.16, near: { to: [mix(280, 330, down), mix(-600, -430, down)], bend: 1, pose: 'cup' }, far: { to: [mix(300, 350, down), mix(-610, -440, down)], bend: 1, pose: 'cup' } });
    pressed(ctx, spots.hand[0] + side * 0.12 * h, spots.hand[1] + 0.02 * h, 0.36 * h, { flat: 0.34, angle: side * 0.12, lamp: [x + 300, SKYLINE - 400] });
  }
  const shown = at(t, s.w('ninety') - 0.12, 0.35, s2);
  type(ctx, '90,000+ PARTS', 960, 252 + 16 * (1 - shown), { size: 214, align: 'center', color: '#fff6e0', a: shown });
}
/** 3.23 to 3.24: from the plate of one shift to the parts themselves */
const plateToField = (next) => ({
  k: 'fn', lead: 0.45, dur: 1.1,
  fn(ctx, u, before, after, t, s) {
    const [x, y, wide] = onField(fieldView(t, next.s), 0.5, 0.45);
    const view = shiftView(t, s);
    const plate = [W / 2 + (COLUMNS[13] - view.x) * view.s, H / 2 + (214 + 2.5 * CH - view.y) * view.s, 27];
    flight(ctx, u, before, after, { a: plate, b: [x, y - 0.1 * wide, wide * 0.5], m: [960, 600, 420], edge: (r) => plank(-r, -0.7 * r, 2 * r, 1.4 * r, 0.1 * r) });
  },
});

// ── 3.25 to 3.27: three sheets ──
const FIXTURE = [[0, '#0a1240'], [0.4, '#1f3a86'], [0.75, '#5f83c4'], [1, '#d6e2f4']];
const SHEETS = [
  { row: '3.25', word: 'party', text: 'NO PARTY.', size: 19.5, x: 890, y: 500, w: 1180, angle: -0.035 },
  { row: '3.26', word: 'audience', text: 'NO AUDIENCE.', size: 14.8, x: 1020, y: 500, w: 1220, angle: 0.028 },
  { row: '3.27', word: 'job', text: 'JUST THE JOB.', size: 15.6, x: 960, y: 478, w: 1420, angle: 0 },
];
const lands = (s, i) => s.w(SHEETS[i].word) - 0.02;
const nearer = (t, s) => 1 + 0.03 * lin(s.a - 0.5, s.b + 0.5, t);
/** landed = the first sheet already lies there, because it is the one that brings us here. lift 0..1 = the last one is taken away: only its shadow is still drawn, fainter and fainter */
export function justTheJob(ctx, t, s, { upTo = 3, landed = false, lift = null } = {}) {
  const lamp = [420, -700];
  const shake = SHEETS.reduce((sum, _, i) => sum + ring(t - lands(s, i), 8, 11), 0);
  through(ctx, { s: nearer(t, s), x: 960, y: 540 + 7 * shake }, (c) => {
    backdrop(c, 'fixture', (x, y) => 0.08 + 0.6 * pool(620, 260, 900, 0.8)(x, y), FIXTURE);
    for (const [x, y, w, h] of [[-80, 90, 2080, 46], [-80, 860, 2080, 60]]) part(c, plank(x, y, w, h), STEEL, lamp, { edge: 0.04 });
    for (let x = 60; x < W; x += 150) for (const y of [113, 890]) form(c, oval([x, y], 11), '#0a1240');
    for (const [x, y] of [[250, 250], [1670, 250], [250, 770], [1670, 770]]) { part(c, plank(x - 74, y - 54, 148, 108, 10), TAR, lamp, { edge: 0.06 }); part(c, oval([x, y], 30), STEEL, lamp, { edge: 0.12 }); }
    SHEETS.slice(0, upTo).forEach((sheet, i) => {
      const land = lands(s, i);
      const fall = landed && i === 0 ? 1 : lin(land - 0.56, land, t);
      if (fall <= 0) return;
      const drop = fall ** 1.7;
      const gone = i === 2 && lift !== null;
      const w = sheet.w * mix(1.12, 1, drop);
      const [x, y] = [sheet.x, sheet.y - 1080 * (1 - drop)];
      veil(c, plank(x - 0.47 * w + 90 * (1 - drop), y - 0.3 * w + 60 + 120 * (1 - drop), 0.96 * w, 0.62 * w, 20), '#070c30', 0.5 * drop * (gone ? 1 - lift : 1));
      if (!gone) pressed(c, x, y, w, { angle: sheet.angle * drop, lamp, words: (q) => stamped(q, sheet.text, 0, sheet.size * 0.34, sheet.size, { dark: i === 2 ? '#1a2060' : '#2b397e' }) });
      // the hands of two of them, one at each side
      const let_go = s2(lin(land + 0.12, land + 0.4, t));
      if (let_go < 1) for (const side of [-1, 1]) {
        const [hx, hy] = [x + side * (0.5 * w + 205 + 480 * let_go), y + 30 + 70 * let_go];
        handT(c, hx, hy, 1.5, { who: side < 0 ? SHELL.moon : SHELL.hall, pose: 'grab', angle: side < 0 ? 0.06 : Math.PI - 0.06, mirror: side > 0, lamp, arm: 900, armR: [33, 58] });
      }
    });
  });
}
/** 3.24 to 3.25: one sheet of the 90,000 rises out of the field, turns towards us and is the first one in the fixture */
const partToSheet = (next) => ({
  k: 'fn', lead: 0.8, dur: 1.5,
  fn(ctx, u, before, after, t, s) {
    const [x, y, wide] = onField(fieldView(t, s), 0.5, 3.31);
    const [sheet] = SHEETS;
    const near = nearer(t, next.s);
    const there = [960 + (sheet.x - 960) * near, 540 + (sheet.y - 540) * near, 0.5 * sheet.w * near];
    flight(ctx, u, before, (c) => justTheJob(c, t, next.s, { landed: true }), {
      a: [x, y, 0.46 * wide], b: there, m: there,
      edge: (r) => put(PRESSED, [0, 0], sheet.angle, r / 50),
      carrier: (c, spot, v) => {
        if (v >= 0.5) return; // from here on it is the one that lies in the fixture
        c.save();
        c.globalAlpha *= lin(0.02, 0.24, v); // out of the pale one that lies in the field
        pressed(c, spot[0], spot[1], 2 * spot[2], { flat: mix(0.5, 1, s2(2 * v)), angle: sheet.angle * s2(2 * v), lamp: [420, -700], words: (q) => stamped(q, sheet.text, 0, sheet.size * 0.34, sheet.size, { a: s2(lin(0.12, 0.3, v)), dark: '#2b397e' }) });
        c.restore();
      },
    });
    void after;
  },
});

// ── 3.28, 3.29: the giant at the line ──
const HALL = [[0, '#060922'], [0.3, '#101a5e'], [0.62, '#2a3fae'], [0.85, '#7d88d8'], [1, '#f2dcc0']];
const GIANT = [420, 1610, 1560];
const TABLE = [1010, 838];
const turnOf = (s) => (s.r('3.29') - s.r('3.28')) / 1.5; // how long one of his moves takes
const beats = (s) => Array.from({ length: 6 }, (_, i) => s.w('robots') + 0.02 + i * turnOf(s));
const holding = (t, s) => { // 1 = the sheet lies in the fixture
  const p = ((((t - s.w('robots')) / turnOf(s)) % 1) + 1) % 1;
  return p < 0.45 ? 1 : 1 - s2(lin(0.45, 0.62, p)) * (1 - s2(lin(0.8, 1, p)));
};
const sheetOf = (t, s) => { const down = holding(t, s); return [TABLE[0] + 30 - 30 * (1 - down), mix(600, TABLE[1] - 62, down), mix(-0.2, 0, down)]; };
export function theLine(ctx, t, s, { sheet = true } = {}) {
  const weld = beats(s);
  const glow = weld.reduce((most, when) => Math.max(most, lin(when, when + 0.06, t) * (1 - lin(when + 0.3, when + 0.6, t))), 0);
  const lit = s2(lin(s.r('3.29') - 0.1, s.w('only') + 0.1, t));
  const flame = [1080, 700];
  backdrop(ctx, 'line hall', (x, y) => 0.1 + 0.34 * pool(1500, 300, 700, 0.8)(x, y), HALL);
  // the drum behind him, dark at first
  drum(ctx, { a: [760, 560, 150], b: [1500, 520, 262], open: 0.3, turn: 1.15 * (t - 272), lamp: [1300, -500], bands: 7 });
  veil(ctx, FRAME, '#080d3a', 0.52 * (1 - lit) + 0.12);
  if (lit > 0) halo(ctx, 1180, 420, 620, '#ffca80', 0.24 * lit);
  form(ctx, plank(-60, 880, W + 120, 300), '#111b5e', orb(flame[0], 900, 700, '#ffca80', 0.35 + 0.35 * glow, 0.24), sh(0, 1090, 0, 930, '#060922', 0.8));
  // the gate far to the right, and you in it
  form(ctx, [[1716, 560], [1930, 520], [1930, 900], [1716, 882]], '#ffe2b4', sh(1716, 0, 1800, 0, '#c98f8a', 0.6));
  form(ctx, [[1716, 882], [1930, 900], [1700, 1010], [1430, 960]], null, sh(1780, 880, 1520, 1000, '#ffe2b4', 0.7));
  personS(ctx, 1770, 902, 150, { ...CAST.you, t, flip: true, nod: 0.8, l: 1, r: 0.6 });
  const [x, y, angle] = sheetOf(t, s);
  const grip = [x - 150, y + 6];
  const at0 = ([px, py]) => [(px - GIANT[0]) / (GIANT[2] / 1000), (py - GIANT[1]) / (GIANT[2] / 1000)];
  giant(ctx, ...GIANT, { who: SHELL.moon, lamp: flame, near: { to: at0([grip[0] - 50, grip[1] - 30]), pose: 'cup', angle: 0.12 }, nod: 0.02 + 0.05 * holding(t, s), mind: 1, apron: null, t });
  part(ctx, plank(TABLE[0] - 260, TABLE[1] - 40, 560, 34, 6), STEEL, flame, { edge: 0.08 });
  for (const px of [TABLE[0] - 220, TABLE[0] + 210]) part(ctx, plank(px, TABLE[1] - 8, 46, 330), TAR, flame, { edge: 0.06 });
  if (sheet) pressed(ctx, x, y, 420, { flat: 0.26, angle, lamp: flame });
  // a small welding arm does the rest
  const back = 1 - glow;
  weldArm(ctx, [1420, 890], [x + 150 + 60 * back, TABLE[1] - 72 - 60 * back], 0.5, { way: Math.PI - 0.7, lamp: flame, tall: 200, hot: glow });
  weld.forEach((when, i) => sparks(ctx, TABLE[0] + 180, TABLE[1] - 74, t, when, { long: 0.32, power: 210, floor: 884, seed: 20 + i, count: 60 }));
  if (glow > 0) halo(ctx, 760, 480, 420, '#ffca80', 0.16 * glow);
  // every day looks like the last
  const days = [['MON', s.w('every') - 0.08, 975], ['=', s.w('day') - 0.1, 1142], ['TUE', s.w('day') - 0.04, 1292], ['=', s.w('looks') - 0.02, 1444], ['WED', s.w('looks') + 0.1, 1622]];
  for (const [text, when, px] of days) {
    const a = at(t, when, 0.2, s2);
    if (a > 0) label(ctx, text, px, 180 - 14 * (1 - a), { size: 122, align: 'center', color: text === '=' ? P.g1 : '#fff0d2', a });
  }
}
/** 3.27 to 3.28: the last sheet is lifted off the pile, tips over until it lies flat, and lies in his hand */
const sheetToHim = (next) => ({
  k: 'fn', lead: 0.5, dur: 1.3,
  fn(ctx, u, before, after, t, s) {
    const [x, y, angle] = sheetOf(t, next.s);
    const sheet = SHEETS[2];
    const near = nearer(t, s);
    const from = [960 + (sheet.x - 960) * near, 540 + (sheet.y - 540) * near, 0.5 * sheet.w * near];
    const flame = [1080, 700]; // his light, as in theLine
    const lift = s2(lin(0, 0.4, u));
    flight(ctx, u, (c) => justTheJob(c, t, s, { lift }), after, {
      a: from, b: [x, y, 210], m: [960, 500, 720],
      edge: (r) => put(PRESSED.map(([px, py]) => [px, 0.26 * py]), [0, 0], angle, r / 50),
      carrier: (c, spot, v) => {
        if (v >= 0.5) return; // from here on it is the one he holds
        const tip = s2(2 * v);
        const size = spot[2] / 210;
        const lamp = [mix(420, spot[0] + (flame[0] - x) * size, tip), mix(-700, spot[1] + (flame[1] - y) * size, tip)];
        pressed(c, spot[0], spot[1], 2 * spot[2], { flat: mix(1, 0.26, tip), angle: angle * tip, lamp, words: (q) => stamped(q, sheet.text, 0, sheet.size * 0.34, sheet.size, { a: 1 - s2(lin(0.2, 0.42, v)), dark: '#1a2060' }) });
      },
    });
    void before;
  },
});

export const lineShots = (onwards) => [
  { id: '3.21', draw: paddling, out: pastTheEdge({ colour: '#16255f' }) },
  { id: '3.22', draw: clockIn, out: signToWall },
  { id: '3.23', draw: shifts, out: plateToField },
  { id: '3.24', draw: field, out: partToSheet },
  { id: '3.25', draw: justTheJob, out: sheetToHim, fast: (s) => SHEETS.map((_, i) => [lands(s, i) - 0.42, lands(s, i) + 0.4]) },
  { id: '3.28', draw: theLine, out: onwards },
];
