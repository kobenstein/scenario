// 3.21 to 3.29: a paddling pool that begins to tremble. The gate in the blue morning, half a year of shifts, 90,000 parts, and the one job, every day the same.
import { art, at, clamp, even, form, H, halo, lin, mix, orb, P, personS, q4, ring, s2, sh, STRIDE, type, W } from '../../../../bausatz/index.mjs';
import { glideTo, through } from './hook-parts.mjs';
import { calm } from './s1.mjs';
import { flight } from './s6-fly.mjs';
import { armTo } from './s6.mjs';
import { pool as shadowPool, source } from './s4.mjs';
import { backdrop, drum, FRAME, outside, pool, PRESSED, pressed, settled, sparks, stamped, STEEL, TAR, veil, weldArm } from './s3.mjs';
import { BOX, capsule, casing, CAST, giant, handT, label, lunchbox, matter, other, oval, part, plank, put, robotS, ROBOT_STRIDE, SHELL } from './signs.mjs';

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

// ── 3.21 to 3.22: whose steps they were ──
const LEG = [900, 1560]; // the still of one lower leg: knee on top, foot at the bottom
const legCloseBy = () => art('leg close by', ...LEG, (c) => {
  const lamp = [-700, -500];
  const { shell, joint } = SHELL.day;
  part(c, casing([470, 250], [430, 1290], 0, 1, 312, 190), shell, lamp, { edge: 0.02, wrap: 0.4 });
  form(c, casing([500, 420], [470, 1080], 0, 1, 26, 16), joint.ground); // the seam along the calf
  for (const y of [520, 940]) part(c, oval([y > 700 ? 360 : 330, y], 15), joint, lamp, { edge: 0.2 });
  part(c, oval([470, 150], 330), joint, lamp, { edge: 0.03 });
  part(c, oval([470, 150], 236), shell, lamp, { edge: 0.03, wrap: 0.4 });
  part(c, oval([470, 150], 70), joint, lamp, { edge: 0.06 });
  part(c, oval([430, 1330], 176), joint, lamp, { edge: 0.05 });
  part(c, even([[90, 1540, 1], [110, 1450], [250, 1390], [470, 1372], [640, 1420], [690, 1540, 1]], 90, 0.4), shell, lamp, { edge: 0.03 });
});
/** The one whose steps shook the water walks past, close to us and from the right. Behind its leg the summer ends, and there stands the gate */
const theLegGoesBy = (next, s) => ({
  k: 'fn', lead: 0.6, dur: 1.15,
  fn(ctx, u, before, after, t) {
    const covered = next.a - 0.6 + 0.3 * 1.15; // from here on nobody looks at the water any more
    const water = (c) => (t < covered ? before(c) : c.drawImage(art('pool behind the leg', W, H, (d) => paddling(d, covered, s)), 0, 0));
    const gate = (c) => clockIn(c, t, next.s, { from: x });
    void after;
    const x = mix(W + 560, -560, 0.35 * u + 0.65 * s2(u));
    const side = (from, to, draw) => {
      if (to <= from) return;
      ctx.save();
      ctx.beginPath();
      ctx.rect(from, 0, to - from, H);
      ctx.clip();
      draw(ctx);
      ctx.restore();
    };
    side(0, Math.min(W, x), water);
    side(Math.max(0, x), W, gate);
    ctx.save();
    ctx.translate(x, 1330 - 70 * Math.sin(Math.PI * u)); // it lifts a little on its way and leans into the step
    ctx.rotate(mix(-0.1, 0.1, u));
    ctx.drawImage(legCloseBy(), -450, -1330);
    ctx.restore();
  },
});

// ── 3.22: the gate ──
const MORNING = [[0, '#0f1c56'], [0.35, '#2a4a94'], [0.65, '#6f93cc'], [0.88, '#c9d6ea'], [1, '#ffe6c4']];
const BRICK = matter('#223a7c', '#7f9fd8', '#0c1644', '#dbe6ff');
const SIGN22 = [1364, 262, 312];
const SHADES = [BOX.plum, BOX.petrol, BOX.apricot, BOX.lilac, BOX.slate, BOX.cream];
const CLOCK = [1802, 620, 38];
const gateView = (t, s) => 1 + 0.045 * lin(s.a - 0.5, s.b + 0.5, t);
/** What never moves at the gate, once behind the queue and once in front of it. 100 px larger than the frame on every side */
const gateBehind = () => art('gate behind the queue', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  backdrop(c, 'morning', (x, y) => 0.1 + 0.6 * clamp((y - 60) / 640) + 0.26 * pool(300, 620, 700, 0.6)(x, y), MORNING);
  // the works, far behind
  for (let i = 0; i < 6; i++) form(c, [[i * 330 - 160, 700], [i * 330 - 160, 430], [i * 330 + 60, 520], [i * 330 + 170, 430], [i * 330 + 170, 700]], '#4a69ac', sh(i * 330 - 160, 700, i * 330 - 160, 460, '#9db6de', 0.7));
  for (const [x, w, h] of [[160, 46, 330], [260, 40, 280]]) form(c, plank(x, 700 - h - 120, w, h + 120), '#3d5a9e');
  // the gate
  part(c, plank(880, 110, 1300, 800), BRICK, [300, 200], { edge: 0.01, wrap: 0.35 });
  form(c, plank(1010, 420, 720, 500), '#0a1240', orb(1370, 560, 420, '#ffd79a', 0.9), orb(1370, 430, 300, '#fff0c8', 0.8));
  for (let x = 1030; x < 1730; x += 44) form(c, plank(x, 420, 9, 78), '#0c1644'); // it has been drawn up, its points still show
  form(c, plank(1010, 412, 720, 16), '#0c1644');
  // the ground
  form(c, plank(-100, 884, 2200, 300), '#1b2c6c', orb(1370, 900, 620, '#ffd79a', 0.75, 0.24), sh(0, 1090, 0, 930, '#080e36', 0.8));
});
const PILLAR = [1690, 90];
const gatePillar = () => art('gate pillar', 500, 860, (c) => {
  c.translate(-PILLAR[0], -PILLAR[1]);
  part(c, plank(1700, 110, 480, 830), BRICK, [300, 200], { edge: 0.02, wrap: 0.35 });
  part(c, plank(1742, 560, 120, 170, 10), STEEL, [1370, 300], { edge: 0.05 });
  form(c, oval([CLOCK[0], CLOCK[1]], CLOCK[2], CLOCK[2], 0, 90), '#f2f0e6');
});
/** from = whoever stands further to the left than this is hidden right now and need not be drawn */
export function clockIn(ctx, t, s, { from = -200 } = {}) {
  const lamp = [1370, 300];
  const ding = s.w('clocked') + 0.02;
  through(ctx, { s: gateView(t, s), x: 960, y: 540 }, (c) => {
    c.drawImage(gateBehind(), -100, -100);
    board(c, SIGN22, t, ding);
    // the queue
    const walk = 118 * (t - s.a) + 26 * Math.sin((t - s.a) * 2);
    [['p', 0], ['p', 3], ['r', 0], ['p', 5], ['p', 2], ['r', 1], ['p', 4], ['p', 1], ['r', 2], ['p', 6], ['p', 7]].forEach(([kind, i], k) => {
      const x = 1610 - k * 178 + walk;
      const h = kind === 'r' ? 520 : 470 + ((i * 37) % 60);
      const y = 916 + (k % 2) * 16;
      if (x > 1860 || x < Math.max(-200, from - 60) || outside(c, x, y - h / 2, 0.62 * h)) return; // they walk in behind the pillar of the gate
      form(c, [[x - 30, y - 2], [x + 30, y - 2], [x - 160, y + 60], [x - 260, y + 60]], null, sh(x, y, x - 220, y + 60, '#080e36', 0.7));
      if (kind === 'r') robotS(c, x, y, h, { who: SHELL.moon, lamp, ph: (walk + k * 60) / (ROBOT_STRIDE * h), amp: 0.7, mind: 1 });
      else {
        const ph = (walk + k * 90) / (STRIDE * h);
        const swing = 0.05 * h * Math.sin(2 * Math.PI * ph);
        personS(c, x, y, h, { ...other(i), t, ph, amp: 0.7, l: 0.15, r: 0.9, front: 1, shade: 0.9 });
        lunchbox(c, x + 6 - swing, y - 0.24 * h, 0.21 * h, { light: SHADES[i % 6], lamp, shadow: 0 });
      }
    });
    // the frame of the gate stands in front of them
    c.drawImage(gatePillar(), ...PILLAR);
    const race = 2 * Math.PI * 7 * lin(ding, s.b + 0.6, t) ** 2; // once they are in, the hours fly
    form(c, put(capsule([0, 4], [0, -28], 3), CLOCK, race), '#0c1644');
    form(c, put(capsule([-2, 0], [21, 0], 3.4), CLOCK, 0.5 + race / 12), '#0c1644');
    form(c, plank(1762, 680, 80, 9, 3), '#0c1644');
    halo(c, 1802, 684, 90, P.g2, 0.9 * lin(ding - 0.06, ding, t) * (1 - lin(ding + 0.4, ding + 0.9, t)));
  });
}
/** The sign over the gate: letters cut out of steel, and behind them the lamp goes on */
function board(c, [x, y, r], t, ding) {
  const on = lin(ding - 0.04, ding + 0.05, t) * (1 - 0.7 * lin(ding + 0.09, ding + 0.12, t) * (1 - lin(ding + 0.17, ding + 0.2, t))); // it flickers once
  if (on > 0) halo(c, x, y, 420, '#ffd08a', 0.7 * on, { flat: 0.45 });
  part(c, plank(x - r, y - 84, 2 * r, 168, 8), TAR, [x - 900, y - 700], { edge: 0.03, wrap: 0.5 });
  for (const [px, py] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) part(c, oval([x + px * (r - 18), y + py * 64], 7), STEEL, [x - 900, y - 700], { edge: 0.2 });
  type(c, 'CLOCKED IN', x, y + 40, { size: 112, align: 'center', color: '#090d33' });
  if (on > 0) type(c, 'CLOCKED IN', x, y + 40, { size: 112, align: 'center', color: '#fff0c8', a: on });
}

// ── 3.23: half a year of shifts ──
const MONTHS = [4, 5, 4, 4, 5, 4]; // weeks: 26 in all, five panes in each
const [CW, CH, GAP] = [57, 66, 26];
const LEFT = 118;
const COLUMNS = MONTHS.flatMap((weeks, m) => Array.from({ length: weeks }, () => m)).map((m, week) => LEFT + week * CW + m * GAP + 38);
const HIGH = 196; // upper edge of the windows
const PLANT = [[0, '#141d5c'], [0.35, '#34479a'], [0.65, '#8f8fc8'], [0.88, '#e8c8b4'], [1, '#ffe9c4']];
const shiftView = (t, s) => glideTo({ s: 1, x: 960, y: 540 }, { s: 1.06, x: 990, y: 548 }, lin(s.a, s.b, t));
const pane = (day) => art(`pane ${day}`, 2 * (CW - 6), 2 * (CH - 6), (c) => form(c, plank(0, 0, 2 * CW, 2 * CH), day ? '#ffe0a6' : '#22367e', sh(0, day ? 0 : 130, 30, day ? 130 : 0, day ? '#fff8e2' : '#3f59ae', 0.75)));
const ironwork = () => art('shift ironwork', W + 200, H, (c) => {
  c.translate(100, 0);
  const lamp = [960, -500];
  const iron = matter('#26357e', '#93a4e2', '#0e174c', '#ffe9c4');
  part(c, plank(LEFT - 34, HIGH - 26, 1728, 5 * CH + 46, 6), iron, lamp, { edge: 0.02, wrap: 0.3 });
  part(c, plank(-100, HIGH + 5 * CH + 60, W + 200, 30), iron, lamp, { edge: 0.12 }); // the gallery
  let weeks = 0;
  for (const count of [0, ...MONTHS]) { // a column stands between two months
    weeks += count;
    const x = weeks ? COLUMNS[weeks - 1] + CW / 2 + 2 : LEFT - 18;
    part(c, plank(x, HIGH - 60, 21, 760), iron, lamp, { edge: 0.12 });
  }
});
/** A welding fixture: a heavy foot, a bed with clamps. x, y = middle of the bed, w = its width in px */
function fixture(c, x, y, w, floor, lamp) {
  part(c, [[x - 0.3 * w, y + 0.1 * w], [x + 0.3 * w, y + 0.1 * w], [x + 0.4 * w, floor], [x - 0.4 * w, floor]], TAR, lamp, { edge: 0.04 });
  part(c, plank(x - 0.58 * w, y, 1.16 * w, 0.12 * w, 5), STEEL, lamp, { edge: 0.12 });
  for (const side of [-1, 1]) part(c, plank(x + side * 0.54 * w - 0.03 * w, y - 0.13 * w, 0.06 * w, 0.15 * w, 3), TAR, lamp, { edge: 0.16 });
}
const TURN = 1.9; // one sheet
const CREW = [ // x and floor of a robot, its height, the way it looks, how far it is ahead. The last one stands close to us
  { x: 236, y: 852, h: 372, way: 1, ahead: 0.05 }, { x: 806, y: 856, h: 384, way: 1, ahead: 0.7 }, { x: 1690, y: 1262, h: 830, way: -1, ahead: 0.5 },
];
const bedOf = ({ x, y, h, way }) => [x + way * 0.46 * h, y - 0.44 * h, 0.44 * h];
const shiftBeat = (t, s, { ahead }) => (((t - s.b) / TURN + ahead) % 1 + 1) % 1;
const layDown = (p) => s2(lin(0.02, 0.24, p)) * (1 - s2(lin(0.66, 0.9, p)));
export function shifts(ctx, t, s) {
  const lamp = [960, 260];
  const done = lin(s.a - 0.4, s.w('year') + 0.1, t) * 134; // the last one is up when the year is half over
  const day = done / 134;
  through(ctx, shiftView(t, s), (c) => {
    backdrop(c, 'shift hall', (x, y) => 0.2 + 0.3 * pool(960, 340, 1200, 0.6)(x, y), PLANT);
    form(c, plank(-100, 690, 2200, 500), '#33438f', sh(0, 1100, 0, 820, '#101a56', 0.85), sh(0, 690, 0, 800, '#8f8fc8', 0.5));
    c.drawImage(ironwork(), -100, 0);
    // the sun rises 130 times, and what comes through lies on the floor
    COLUMNS.forEach((x, week) => {
      const [px, w, h] = [x - CW / 2 + 3, CW - 6, CH - 6];
      const full = clamp((done - week * 5) / 5);
      if (full > 0) {
        const near = (v) => 960 + (x - 960) * mix(1.02, 1.5, v) + mix(-20, -160, v);
        const far = mix(0, 1, s2(full));
        form(c, [[near(0) - 24, 704], [near(0) + 24, 704], [near(far) + mix(24, 36, far), 704 + 330 * far], [near(far) - mix(24, 36, far), 704 + 330 * far]], null, sh(0, 690, 0, 1080, '#ffd99c', 0.62));
      }
      for (let k = 0; k < 5; k++) {
        const y = HIGH + k * CH + 3;
        c.drawImage(pane(false), px, y, w, h);
        const up = s2(clamp((done - (week * 5 + k)) / 2.4));
        if (up > 0) c.drawImage(pane(true), 0, 2 * h * (1 - up), 2 * w, 2 * h * up, px, y + h * (1 - up), w, h * up);
      }
    });
    halo(c, 960 - 700 * (1 - day), HIGH + 170, 760, '#ffdca0', 0.5 * day, { flat: 0.5 });
    // underneath they lay sheet after sheet into the fixtures
    CREW.forEach((one, i) => {
      const { x, y, h, way } = one;
      const p = shiftBeat(t, s, one);
      const down = layDown(p);
      const [bx, by, bw] = bedOf(one);
      if (outside(c, x + way * 0.2 * h, y - 0.5 * h, 0.7 * h)) return;
      shadowPool(c, x + way * 0.2 * h, y, 0.5 * h, 0.04 * h, 0.5);
      const start = t - (p - 0.28) * TURN;
      const hot = lin(0.28, 0.31, p) * (1 - lin(0.5, 0.58, p));
      const k = h / 830;
      const drawn = 1 - s2(lin(0.16, 0.27, p)) * (1 - s2(lin(0.52, 0.64, p)));
      weldArm(c, [bx + way * (i === 2 ? 0.52 : 0.62) * h, y - 0.02 * h], [bx + way * (0.12 + 0.12 * drawn) * h, by - (0.05 + 0.1 * drawn) * h], i === 2 ? 0.7 : k, { way: way > 0 ? Math.PI - 0.7 : 0.7, bend: -way, lamp, tall: 300, hot });
      fixture(c, bx, by, bw, y, lamp);
      const hold = (lift) => [mix(330, 372, down) - lift, mix(-640, -470, down) - lift];
      const spots = robotS(c, x, y, h, { who: SHELL.moon, lamp, flip: way < 0, mind: 1, bow: 0.12 * down, nod: 0.16, near: { to: hold(0), bend: 1, pose: 'cup' }, far: { to: hold(-16), bend: 1, pose: 'cup' } });
      const at0 = sheet23(one, down, spots.hand);
      pressed(c, at0[0], at0[1], bw, { flat: 0.3, angle: at0[2], lamp });
      sparks(c, bx + way * 0.12 * h, by - 0.04 * h, t, start, { long: 0.42, power: 330 * k, floor: y, seed: 40 + i, count: 46 });
    });
  });
  veil(ctx, plank(0, 0, W, 172), '#141d5c', 0.55);
  const shown = s2(lin(s.w('worked') - 0.3, s.w('worked') + 0.05, t));
  type(ctx, '6 MONTHS · MON–FRI · 10-HOUR SHIFTS', 960, 104, { size: 76, align: 'center', color: '#fff0d2', a: shown });
  source(ctx, ['FIGURE AI (COMPANY FIGURES) · BMW PLANT SPARTANBURG · 2025'], 960, 148, { a: s2(lin(s.w('plant') - 0.1, s.w('plant') + 0.2, t)), color: '#e6ecff', align: 'center' });
}
/** Where the sheet of one of them is: in the hand, or on the bed. [x, y, angle] */
const sheet23 = (one, down, hand) => {
  const [bx, by, bw] = bedOf(one);
  return [mix(hand[0] + one.way * 0.3 * bw, bx, down), mix(hand[1], by - 0.1 * bw, down), one.way * mix(-0.24, 0, down)];
};
/** 3.22 to 3.23: into the clock on which they have clocked in. Its hands race, and behind it lie the shifts */
const intoTheClock = () => ({
  k: 'fn', lead: 0.45, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    const size = gateView(t, s);
    flight(ctx, u, before, after, { a: [960 + (CLOCK[0] - 960) * size, 540 + (CLOCK[1] - 540) * size, CLOCK[2] * size], b: [960, 540, 420], m: [960, 540, 420] });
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
/** 3.23 to 3.24: the sheet that lies in the fixture is one of very many */
const oneOfMany = (next) => ({
  k: 'fn', lead: 0.45, dur: 1.1,
  fn(ctx, u, before, after, t, s) {
    const [x, y, wide] = onField(fieldView(t, next.s), 0.5, 0.45);
    const view = shiftView(t, s);
    const [bx, by, bw] = bedOf(CREW[2]);
    const from = [W / 2 + (bx - view.x) * view.s, H / 2 + (by - 0.1 * bw - view.y) * view.s, 0.5 * bw * view.s];
    const flat = 0.43; // how flat a sheet of the first row looks
    flight(ctx, u, before, after, {
      a: from, b: [x, y, wide * 0.46], m: [960, 600, 420],
      edge: (r) => put(PRESSED.map(([px, py]) => [px, flat * py]), [0, 0], 0, r / 50),
      carrier(c, [px, py, r], v) { // the sheet itself, until it is one of the others
        const on = lin(0, 0.06, v) * (1 - s2(lin(0.52, 0.68, v)));
        if (on <= 0) return;
        c.save();
        c.globalAlpha *= on;
        pressed(c, px, py, 2 * r, { flat: mix(0.3, flat, s2(2 * v)), lamp: [px, py - 900] });
        c.restore();
      },
    });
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
      veil(c, put(PRESSED, [x + 20 + 90 * (1 - drop), y + 34 + 120 * (1 - drop)], sheet.angle * drop, w / 100), '#070c30', 0.5 * drop * (gone ? 1 - lift : 1));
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
/** The hall of the leading picture, 200 px larger than the frame on every side: high windows, a crane beam on which the days are written, pillars */
const lineHall = () => art('line hall', W + 400, H + 400, (c) => {
  c.translate(200, 200);
  const lamp = [1500, -500];
  const iron = matter('#17226c', '#7f92e6', '#090e3a', '#ffe9c8');
  backdrop(c, 'line hall', (x, y) => 0.16 + 0.34 * pool(1500, 300, 900, 0.8)(x, y), HALL);
  for (let x = -120; x < 2200; x += 330) {
    form(c, plank(x - 10, -160, 260, 660, 4), iron.dark);
    form(c, plank(x, -150, 240, 640), '#5a70cc', sh(0, 520, 0, 60, '#ffdcb0', 0.85), sh(0, -150, 0, 160, '#2c3f9a', 0.7));
    for (const bar of [[x + 76, -150, 8, 640], [x + 156, -150, 8, 640], [x, 300, 240, 8], [x, 396, 240, 8]]) form(c, plank(...bar), iron.dark);
    part(c, plank(x + 262, -200, 36, 1080), iron, lamp, { edge: 0.12 });
  }
  part(c, plank(-200, 78, W + 400, 22), iron, lamp, { edge: 0.3 });
  part(c, plank(-200, 98, W + 400, 112), TAR, lamp, { edge: 0.03, wrap: 0.3 });
  part(c, plank(-200, 208, W + 400, 22), iron, lamp, { edge: 0.3 });
});
export function theLine(ctx, t, s, { sheet = true } = {}) {
  const weld = beats(s);
  const glow = weld.reduce((most, when) => Math.max(most, lin(when, when + 0.06, t) * (1 - lin(when + 0.3, when + 0.6, t))), 0);
  const lit = s2(lin(s.r('3.29') - 0.1, s.w('only') + 0.1, t));
  const flame = [1080, 700];
  ctx.drawImage(lineHall(), -200, -200);
  // the drum behind him, dark at first
  const lamp = [1300, -500];
  part(ctx, [[720, 560], [790, 560], [830, 858], [680, 858]], TAR, lamp, { edge: 0.06 });
  drum(ctx, { a: [760, 560, 150], b: [1500, 520, 262], open: 0.3, turn: 1.15 * (t - 272), lamp, bands: 7 });
  part(ctx, [[1462, 520], [1540, 520], [1640, 884], [1576, 884], [1500, 650], [1420, 884], [1356, 884]], TAR, lamp, { edge: 0.05 });
  part(ctx, oval([1500, 520], 34, 56), STEEL, lamp, { edge: 0.08 });
  veil(ctx, FRAME, '#080d3a', 0.4 * (1 - lit) + 0.04);
  if (lit > 0) halo(ctx, 1180, 420, 620, '#ffca80', 0.24 * lit);
  form(ctx, plank(-60, 860, W + 120, 320), '#1c2a78', orb(flame[0], 900, 700, '#ffca80', 0.35 + 0.35 * glow, 0.24), sh(0, 1090, 0, 930, '#060922', 0.8));
  // the gate far to the right: the others come in with the next sheets, and you stand by
  form(ctx, [[1716, 560], [1930, 520], [1930, 900], [1716, 870]], '#ffe2b4', sh(1716, 0, 1800, 0, '#c98f8a', 0.6));
  form(ctx, [[1716, 870], [1930, 890], [1700, 1010], [1430, 960]], null, sh(1780, 880, 1520, 1000, '#ffe2b4', 0.7));
  const gone = 74 * (t - s.a);
  for (let i = -1; i < 7; i++) {
    const px = 1960 - (((i * 236 + gone) % 1652) + 1652) % 1652;
    if (px < 560) continue; // behind him
    const tall = 176;
    form(ctx, [[px - 16, 880], [px + 16, 880], [px - 60, 906], [px - 100, 906]], null, sh(px, 880, px - 80, 906, '#060922', 0.6));
    const spots = robotS(ctx, px, 882, tall, { who: SHELL.moon, lamp: [1900, 500], flip: true, mind: 1, ph: (gone + i * 90) / (ROBOT_STRIDE * tall), amp: 0.7, near: { to: [250, -560], bend: 1, pose: 'cup' }, far: { to: [262, -575], bend: 1, pose: 'cup' } });
    pressed(ctx, spots.hand[0] - 16, spots.hand[1] - 4, 86, { flat: 0.3, lamp: [1900, 300] });
  }
  personS(ctx, 1806, 922, 158, { ...CAST.you, t, flip: true, nod: 0.8, l: 1, r: 0.6 });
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
    if (a > 0) label(ctx, text, px, 176 - 14 * (1 - a), { size: 116, align: 'center', color: text === '=' ? P.g1 : '#fff0d2', a });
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
  { id: '3.21', draw: paddling, out: theLegGoesBy },
  { id: '3.22', draw: clockIn, out: settled('gate', clockIn, calm(intoTheClock, 1)) },
  { id: '3.23', draw: shifts, out: settled('shifts', shifts, calm(oneOfMany, 1)) },
  { id: '3.24', draw: field, out: settled('field', field, calm(partToSheet, 1), 0.2) },
  { id: '3.25', draw: justTheJob, out: calm(sheetToHim, 1), fast: (s) => SHEETS.map((_, i) => [lands(s, i) - 0.42, lands(s, i) + 0.4]) },
  { id: '3.28', draw: theLine, out: onwards },
];
