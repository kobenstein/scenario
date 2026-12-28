// 10.21 to 10.25: the newspaper hits your door, but you already hold the card. The door opens on the stranger's flat of the hook, and this time he walks right through and pours. Cup after cup, the lesson from the television, and “Never.” loses its N.
import { art, clamp, even, form, halo, limb, lin, mix, orb, P, personS, prng, rgba, ring, s2, sh, spline, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { FLAT, lesson, LESSON, NEVER, neverTable, pot, strangeFlat, TOPS_OF } from './hook.mjs';
import { glideTo, sleeve, through } from './hook-parts.mjs';
import { flight } from './s6-fly.mjs';
import { battery, card, CAST, cup, GOLD, handS, label, LINEN, matter, oval, part, plank, put, ROBOT_STRIDE, robotS, SHELL, steam, YOURS } from './signs.mjs';
import { tick } from './s10-checks.mjs';
import { laterSpot } from './s10-measure.mjs';
import { come, EVENING, field } from './s10.mjs';

// ── 10.21: the front door in the morning ──
const DOOR = { x: 372, y: 212, w: 372, h: 640 };
const PANE = { x: 1010, y: 250, w: 640, h: 420 };
const SUN = [-300, 120];
const BOARDS = matter('#d99a92', '#ffe2b4', '#7f5a94', '#fff6dc');
const TRIM = matter('#f0dccb', '#fffaf0', '#a28ab8', '#ffffff');
const LEAF = matter('#2b6a7c', '#a6e0d2', '#123050', '#eafff6');
const facade = () => art('s10 facade', 2160, 1300, (c) => {
  c.translate(120, 110);
  part(c, plank(-120, -110, 2160, 1000), BOARDS, SUN, { edge: 0, wrap: 0.7, dark: 0.5 });
  for (let y = -80; y < 860; y += 62) { form(c, plank(-120, y, 2160, 3), rgba('#6d4a86', 0.55)); form(c, plank(-120, y + 3, 2160, 7), rgba('#fff0d0', 0.22)); }
  form(c, plank(-120, 856, 2160, 340), '#7a5b98', sh(-100, 0, 1300, 0, '#ffcf9a', 0.75), sh(0, 1190, 0, 960, '#3a3470', 0.6));
  form(c, plank(-120, 850, 2160, 10), '#4a3674');
  // frame of the door and of the window, with the long shadow of the morning
  for (const f of [DOOR, PANE]) { form(c, plank(f.x - 20, f.y - 12, f.w + 84, f.h + 56), rgba('#6d4a86', 0.4)); part(c, plank(f.x - 34, f.y - 34, f.w + 68, f.h + (f === DOOR ? 40 : 68)), TRIM, SUN, { edge: 0.02 }); }
  part(c, plank(PANE.x - 58, PANE.y + PANE.h + 22, PANE.w + 116, 26, 3), TRIM, SUN, { edge: 0.12 });
  part(c, plank(DOOR.x - 90, 852, DOOR.w + 180, 44, 4), matter('#a890b4', '#fff0d4', '#5a4684', '#ffffff'), SUN, { edge: 0.06 });
  // a lamp beside the door that is still on, a number, flowers under the window
  part(c, plank(856, 330, 26, 60, 6), GOLD, SUN, { edge: 0.1 });
  halo(c, 869, 360, 120, P.g1, 0.5, { grain: 0.3 });
  const random = prng(4);
  part(c, plank(PANE.x - 20, 742, PANE.w + 40, 76, 6), matter('#8a5a86', '#ffc7a0', '#43286c', '#ffe6c8'), SUN, { edge: 0.05 });
  for (let i = 0; i < 46; i++) { const [x, y] = [PANE.x + 12 + random() * (PANE.w - 24), 744 - random() * 44]; part(c, oval([x, y], 20 + 10 * random(), 14), matter('#2f7f72', '#c9f0b0', '#17425c', '#f4ffd8'), SUN); }
  for (let i = 0; i < 17; i++) part(c, oval([PANE.x + 24 + i * 37 + 10 * random(), 712 - 24 * random()], 13), [GOLD, matter('#f4e2ee', '#ffffff', '#a98cc0', '#ffffff'), matter('#c06a9a', '#ffd0dc', '#6a3478', '#ffffff')][i % 3], SUN, { edge: 0.1 });
});
/** The leaf of the door in its frame: open 0..1 = it swings in, hinge on the left */
function leaf(c, open) {
  const { x, y, w, h } = DOOR;
  const angle = 1.42 * open;
  const [wide, deep] = [w * Math.cos(angle), 0.13 * Math.sin(angle)];
  const at = (u, v) => [x + u * wide, y + h * (v + (0.5 - v) * deep * 2 * u)];
  const quad = (u0, v0, u1, v1) => [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)];
  part(c, quad(0, 0, 1, 1), LEAF, SUN, { edge: 0.02, wrap: 0.4 });
  for (const [v0, v1] of [[0.07, 0.42], [0.52, 0.92]]) part(c, quad(0.14, v0, 0.86, v1), { ...LEAF, ground: '#22566c' }, SUN, { edge: 0.02 });
  if (open < 0.9) { const [kx, ky] = at(0.9, 0.5); part(c, oval([kx, ky], 14 * Math.cos(angle) + 3, 15), GOLD, SUN, { edge: 0.12 }); }
  const [sx, sy] = at(0.5, 0.475);
  if (open < 0.5) part(c, plank(sx - 56 * Math.cos(angle), sy - 9, 112 * Math.cos(angle), 18, 4), GOLD, SUN, { edge: 0.12 });
}
const HELD = [1246, 446, 214]; // the card in your hand: middle, width
/** You at the table behind the window, with coffee and the card. card = false: it is still on its way */
function atHome(c, t, s, shown) {
  c.save();
  c.beginPath();
  c.rect(PANE.x, PANE.y, PANE.w, PANE.h);
  c.clip();
  form(c, plank(PANE.x, PANE.y, PANE.w, PANE.h), '#5a3a78', orb(PANE.x + 430, PANE.y + 60, 480, '#ffc684', 0.95, 0.7));
  form(c, plank(PANE.x + 30, PANE.y + 90, 130, 170), '#3c2766');
  part(c, even([[1420, 262, 1], [1500, 262, 1], [1540, 318, 1], [1380, 318, 1]], 40), matter('#ffcf8c', '#fff4d2', '#c9793f', '#ffffff'), [1460, 300], { wrap: 0.7 });
  const lamp = [1460, 200];
  personS(c, 1480, 832, 610, { ...CAST.you, t, flip: true, sit: 1, arms: 'none', nod: -0.12 + 0.3 * come(t, s.w('headlines'), 0.3), l: 0.6, r: 0.9 });
  part(c, plank(PANE.x - 20, 606, PANE.w + 40, 90), LINEN.dusk, lamp, { edge: 0.05 });
  cup(c, 1120, 616, 92, { lamp, coffee: 0.9, eye: 0.3 });
  steam(c, 1120, 540, 130, t, { strength: 0.8, colour: '#fff3da' });
  const [x, y, w] = HELD;
  const nudge = 5 * Math.sin(1.7 * t);
  if (shown) card(c, x, y + 0.28 * w + nudge, w, { text: 'HOURS', lamp });
  const reach = come(t, s.a + 0.2, 0.45); // the card comes to you, your hand comes to it
  if (reach > 0) {
    sleeve(c, [1452, 470], [mix(1420, x + 0.5 * w - 6, reach), mix(640, y + 40 + nudge, reach)], { who: YOURS, wide: [44, 27], long: [120, 110], size: 0.5, bend: -1, pose: 'pinch', flip: true, lamp });
  }
  c.restore();
  form(c, plank(PANE.x + PANE.w / 2 - 7, PANE.y, 14, PANE.h), TRIM.ground);
  form(c, plank(PANE.x, PANE.y + PANE.h * 0.3, PANE.w, 12), TRIM.ground);
  c.save(); // the morning on the glass
  c.globalAlpha *= 0.2;
  for (const dx of [40, 130, 400]) form(c, [[PANE.x + dx + 120, PANE.y], [PANE.x + dx + 180, PANE.y], [PANE.x + dx + 20, PANE.y + PANE.h], [PANE.x + dx - 40, PANE.y + PANE.h]].map(([px, py]) => [clamp(px, PANE.x, PANE.x + PANE.w), py]), '#ffffff');
  c.restore();
}
const PAPER = matter('#e9dfd6', '#fffaf0', '#8f7fb4', '#ffffff');
/** The newspaper: it comes flying, slaps flat against the door and slides down to the step */
function newspaper(c, t, s, tipped = 0) {
  const hit = s.w('headlines') + 0.03;
  const fly = lin(hit - 0.62, hit, t);
  if (fly <= 0) return;
  const slide = Math.max(0, t - hit - 0.3);
  const fall = Math.min(168, 520 * slide * slide);
  const [cx, cy] = [DOOR.x + DOOR.w / 2 + 4, 512];
  const flat = clamp((t - hit) / 0.09);
  const x = mix(-260, cx, fly);
  const y = mix(940, cy, fly) - 300 * Math.sin(Math.PI * fly) * (1 - fly * 0.2) + fall;
  const angle = mix(-9.2, 0, fly) + 0.07 * (1 - Math.exp(-9 * slide)) + 0.03 * ring(t - hit, 6, 8);
  const [w, h] = [mix(150, 316, flat), mix(330, 392, flat)];
  const near = put([[SUN[0] - x, SUN[1] - y]], [0, 0], -angle)[0];
  if (fly > 0.86 && tipped < 0.02) form(c, put(plank(-w / 2 + 18, -h / 2 + 22, w, h), [x, y], angle), rgba('#0c2440', 0.45 * lin(0.86, 1, fly)));
  c.save();
  c.translate(x, y + (h / 2) * tipped); // when the door goes away behind it, it falls in over its lower edge
  c.scale(1 + 0.1 * tipped, 1 - 0.92 * tipped);
  c.rotate(angle);
  part(c, flat < 1 ? plank(-w / 2, -h / 2, w, h, 40 * (1 - flat)) : even([[-w / 2, -h / 2, 1], [w / 2, -h / 2 + 4, 1], [w / 2 - 6, h / 2 - 8, 1], [-w / 2 + 4, h / 2, 1]], 60, 0.4), PAPER, near, { edge: 0.03, wrap: 0.4 });
  if (flat < 1) for (let i = 0; i < 4; i++) form(c, plank(-w / 2 + 14 + i * 30, -h / 2 + 10, 4, h - 20), '#8f7fb4');
  else {
    label(c, 'HEADLINES', 0, -h / 2 + 66, { size: 58, align: 'center', color: P.ink });
    form(c, plank(-w / 2 + 18, -h / 2 + 82, w - 38, 5), P.ink);
    form(c, plank(-w / 2 + 18, -h / 2 + 100, 168, 150), '#5a63b0', sh(-160, 80, 60, -60, '#ffd2a0', 0.7));
    part(c, oval([-w / 2 + 100, -h / 2 + 176], 36, 42), SHELL.day.shell, near);
    form(c, oval([-w / 2 + 104, -h / 2 + 182], 23, 26), '#141a4c');
    for (let i = 0; i < 8; i++) form(c, plank(44, -h / 2 + 104 + i * 19, w / 2 - 64 - (i % 3) * 14, 6), '#8f86ac');
    for (let i = 0; i < 6; i++) for (const side of [0, 1]) form(c, plank(-w / 2 + 18 + side * 146, -h / 2 + 268 + i * 18, 128 - (i % 2) * 20, 6), '#8f86ac');
  }
  c.restore();
  if (t > hit && t < hit + 0.5) for (let i = 0; i < 9; i++) { const a = i * 0.7; const go = 1 - Math.exp(-7 * (t - hit)); form(c, oval([cx + Math.cos(a) * (190 + 130 * go), cy + Math.sin(a) * (220 + 90 * go)], 5 * (1 - 2 * (t - hit))), rgba('#fff0cc', 0.8 * (1 - 2 * (t - hit)))); }
}
const yard = (t, s) => ({ x: 960 + 12 * lin(s.a, s.b, t), y: 540, s: 1.01 + 0.02 * lin(s.a, s.b, t) });
function morning(ctx, t, s, { shown = true, open = 0 } = {}) {
  const hit = ring(t - s.w('headlines') - 0.03, 8, 9);
  through(ctx, { ...yard(t, s), y: 540 + 5 * hit }, (c) => {
    c.drawImage(facade(), -120, -110);
    atHome(c, t, s, shown);
    if (open <= 0) { leaf(c, 0); newspaper(c, t, s); }
    // the trunk and the shade of a tree close to us, cut off
    form(c, limb(spline([[1840, 1200], [1822, 760], [1850, 380], [1800, -140]], 24), [78, 58, 52, 60], 60), '#4a2f6e', sh(1740, 0, 1850, 0, '#ffb88c', 0.7));
  });
}
/** 10.20 to 10.21: the card from the table is in your hand in the morning */
export const intoTheMorning = (next) => ({
  k: 'fn', lead: 0.45, dur: 1.05,
  fn(ctx, u, before, after, t, s) {
    const [x, y, r] = laterSpot(t, s);
    const view = yard(t, next.s);
    const still = u > 0.96;
    flight(ctx, u, before, still ? after : (c) => morning(c, t, next.s, { shown: false }), {
      a: [x, y, r], b: [960 + (HELD[0] - view.x) * view.s, 540 + (HELD[1] + 5 * Math.sin(1.7 * t) - view.y) * view.s, 0.5 * HELD[2] * view.s], m: [960, 500, 520], edge: (size) => plank(-size, -0.56 * size, 2 * size, 1.12 * size),
      carrier: (c, [cx, cy, size], v) => {
        if (still) return;
        const turn = Math.PI * s2(lin(0.28, 0.72, v));
        card(c, cx, cy + 0.56 * size, 2 * size, { turn: turn > Math.PI / 2 ? Math.PI - turn : turn, text: turn > Math.PI / 2 ? 'HOURS' : 'LATER', a: lin(0, 0.05, v) });
      },
    });
  },
});

// ── 10.22: he walks right through ──
const TALL = 486;
const view22 = (t, s) => {
  const go = s2(lin(s.w('walk') + 0.1, s.w('make') + 0.2, t));
  return glideTo({ s: 1.02, x: 952, y: 606 }, { s: 2.1, x: 1590, y: 556 }, go);
};
/** x of the robot in the flat: he starts outside and does not slow down before the cup */
const wayIn = (t, s) => { const u = lin(s.a - 0.5, s.w('make') - 0.12, t); return mix(96, 1532, 0.8 * u + 0.2 * s2(u)); };
const FLOOR = FLAT.floor - 14;
function comesIn(c, t, s) {
  const x = wayIn(t, s);
  const up = s2(lin(214, 296, x)); // the step
  const y = mix(FLAT.outside + 3, FLOOR, up);
  const there = lin(1500, 1532, x);
  const lift = s2(lin(s.w('make') - 0.4, s.w('make') + 0.1, t)); // he has the pot in his hand before he stands still
  const tip = s2(lin(s.w('cup') - 0.3, s.w('cup') + 0.05, t));
  const grip = [mix(1620, 1640, lift), mix(560, 476, lift)];
  const size = TALL / 1000;
  const ph = (x - 96) / (ROBOT_STRIDE * TALL);
  const amp = 1 - there;
  const reach = come(t, s.w('make') - 0.85, 0.4); // out of its swing the hand goes to the pot that stands on the counter
  const hangs = Math.PI / 2 - 0.08 - 0.42 * amp * Math.sin(2 * Math.PI * ph + 0.35);
  const near = reach > 0 ? { to: [mix(-10 + 340 * Math.cos(hangs), (grip[0] - x) / size - 18, reach), mix(-738 + 340 * Math.sin(hangs), (grip[1] - y) / size, reach)], pose: 'closed' } : undefined;
  const hops = [430, 706, 780].reduce((sum, at) => sum + Math.exp(-(((x - at) / 62) ** 2)), 0); // shoes, umbrellas, cat: over them
  form(c, oval([x, y + 1], 96, 9), rgba('#070a26', 0.55));
  robotS(c, x, y - 12 * hops, TALL, { who: SHELL.flame, lamp: FLAT.lamp, ph, amp, eye: 1, mind: 1, nod: 0.12 * there + 0.05, bow: 0.05 * there, light: { s: 0.86, wrap: 0.36, edge: 0.07 }, ...(near && { near }) });
  c.save();
  c.translate(grip[0], grip[1]);
  c.scale(-1, 1);
  const spout = pot(c, 0, 0, 52, { tip: -0.5 * tip, lamp: [-200, -200] });
  c.restore();
  const [sx, sy] = [grip[0] - spout[0], grip[1] + spout[1]];
  const run = lin(s.w('cup') - 0.02, s.w('cup') + 0.14, t);
  if (run > 0) pour(c, [sx, sy], [FLAT.cup[0] + 2, 562], 5, run);
  if (reach >= 1) handS(c, ...grip, 0.3, { who: SHELL.flame, pose: 'closed', angle: 0.1, lamp: FLAT.lamp, arm: 0 });
}
const COFFEE = '#6a3a2c';
/** Coffee falls in a bow from the spout into the cup */
function pour(c, [x, y], [tx, ty], w, run) {
  const end = [mix(x, tx, run), mix(y, ty, run)];
  form(c, limb(spline([[x, y], [mix(x, end[0], 0.6), mix(y, end[1], 0.16)], [end[0], mix(y, end[1], 0.5)], end], 22), [w * 0.8, w, w * 0.86, w * 0.8], 40), COFFEE, sh(x - w, 0, x + 2 * w, 0, '#e0a060', 0.7));
}
function thisTime(ctx, t, s) {
  through(ctx, view22(t, s), (c) => strangeFlat(c, { t, cupUp: 0, guest: (q) => comesIn(q, t, s) }));
  const a = come(t, s.w('some') - 0.02, 0.25) * (1 - come(t, s.w('home') - 0.1, 0.35));
  type(ctx, 'SOME YEAR', 1060, 874, { size: 128, align: 'center', color: '#fff0d2', a });
}
/** 10.21 to 10.22: the front door opens, and behind it lies the strange flat */
const doorOpens = (next) => ({
  k: 'fn', lead: 0.6, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const swing = s2(lin(0, 0.5, u));
    const go = s2(lin(0.2, 1, u));
    const small = { x: DOOR.x + DOOR.w / 2, y: DOOR.y + DOOR.h / 2, w: 1180 }; // how wide the flat stands behind the door
    const from = yard(t, s);
    const view = glideTo(from, { s: W / small.w, x: small.x, y: small.y }, go);
    through(ctx, view, (c) => {
      c.save();
      c.translate(from.x, from.y);
      c.scale(1 / from.s, 1 / from.s);
      c.translate(-960, -540);
      morning(c, t, s, { open: 1 });
      c.restore();
      c.save();
      const wider = lin(0.55, 0.95, go);
      const [x0, x1] = [mix(DOOR.x, small.x - small.w / 2 - 80, wider), mix(DOOR.x + DOOR.w, small.x + small.w / 2 + 80, wider)];
      const [y0, y1] = [mix(DOOR.y, small.y - 420, wider), mix(DOOR.y + DOOR.h, small.y + 420, wider)];
      c.beginPath();
      c.rect(x0, y0, x1 - x0, y1 - y0);
      c.clip();
      const k = small.w / W;
      c.translate(small.x, small.y);
      c.scale(k, k);
      c.translate(-960, -540);
      after(c);
      c.restore();
      if (go < 0.9) { leaf(c, swing); newspaper(c, t, s, lin(0.04, 0.34, u) ** 1.8); }
    });
  },
});

// ── 10.23: every single time ──
const ROW = [330, 734, 1138, 1542];
const CUP = { y: 792, w: 236 };
const beats23 = (s) => [s.w('own'), s.w('every'), s.w('single'), s.w('time')].map((time) => time + 0.02);
const bar = (c) => {
  field(c, 'every time', EVENING, 0.24, [1100, 160, 900, 520, 0.7]);
  for (let x = -100; x < 2100; x += 190) form(c, plank(x, -120, 5, 800), rgba('#1a1348', 0.4));
  for (let y = -30; y < 660; y += 150) form(c, plank(-120, y, 2200, 5), rgba('#1a1348', 0.4));
  form(c, plank(-120, 640, 2200, 330), '#8a5a78', sh(0, 980, 0, 660, '#ffd29a', 0.85), orb(1100, 760, 900, '#fff0c4', 0.5, 0.4));
  form(c, plank(-120, 634, 2200, 9), '#2f2560');
  form(c, plank(-120, 968, 2200, 300), '#2f2560', sh(0, 966, 0, 1010, '#ffc98a', 0.5));
};
function everyTime(ctx, t, s) {
  const times = beats23(s);
  const lamp = [1100, -300];
  through(ctx, { x: 960 + 10 * lin(s.a, s.b, t), y: 540, s: 1.01 + 0.015 * lin(s.a, s.b, t) }, (c) => {
    bar(c);
    // where the spout is: from cup to cup, it waits on every beat
    let x = ROW[0];
    for (let i = 1; i < 4; i++) x += (ROW[i] - ROW[i - 1]) * s2(lin(times[i] - 0.3, times[i] - 0.03, t));
    const enter = s2(lin(times[0] - 0.75, times[0] - 0.1, t));
    const leave = s2(lin(times[3] + 0.34, times[3] + 0.8, t));
    const pours = times.map((time, i) => clamp(lin(time - 0.05, time + 0.05, t) - lin(i < 3 ? times[i + 1] - 0.34 : time + 0.3, i < 3 ? times[i + 1] - 0.26 : time + 0.4, t)));
    const now = Math.max(...pours);
    const full = times.map((time, i) => lin(time, i < 3 ? times[i + 1] - 0.3 : time + 0.36, t));
    ROW.forEach((cx, i) => {
      form(c, oval([cx + 20, CUP.y + 2], 150, 17), rgba('#3a1f4c', 0.55));
      cup(c, cx, CUP.y, CUP.w, { lamp, coffee: full[i], eye: 0.34 });
      if (full[i] > 0.6) steam(c, cx - 8, CUP.y - 200, 220, t + i, { strength: 0.8 * lin(0.6, 1, full[i]), colour: '#fff3da' });
    });
    const grip = [x + 372 + 900 * (1 - enter) + 900 * leave, 250 - 26 * (1 - now) - 120 * (1 - enter)];
    const spout = pot(c, ...grip, 214, { tip: -0.34 - 0.2 * now, lamp });
    if (now > 0) ROW.forEach((cx, i) => { if (pours[i] > 0) pour(c, spout, [cx - 6, CUP.y - 186], 13, pours[i]); });
    handS(c, grip[0] + 4, grip[1] - 4, 1.16, { who: SHELL.flame, pose: 'closed', flip: true, angle: 0.12, lamp, arm: 1700, armR: [36, 100] });
    // nobody needs these any more
    for (const [bx, by, w, angle, turn] of [[1386, 906, 206, -0.06, 0.6], [1636, 890, 190, 0.24, 2]]) { form(c, oval([bx, by + 28], w * 0.52, 11), rgba('#3a1f4c', 0.6)); battery(c, bx, by, w, { angle, turn, lamp }); }
  });
}
const cupTo = (from, to, m) => (next) => ({ k: 'fn', lead: 0.4, dur: 0.95, fn: (ctx, u, before, after, t, s) => flight(ctx, u, before, after, { a: from(t, s), b: to(t, next.s), m }) });
const strangeCup = (t, s) => { const v = view22(t, s); return [960 + (FLAT.cup[0] - v.x) * v.s, 540 + (FLAT.cup[1] - 22 - v.y) * v.s, 28 * v.s]; };
const rowCup = (i) => () => [960 + (ROW[i] - 960) * 1.02, 540 + (CUP.y - 104 - 540) * 1.02, 122];

// ── 10.24: he was right about how ──
const view24 = (t, s) => ({ x: 960, y: 540, s: 1.015 + 0.025 * lin(s.a, s.b, t) });
function how(ctx, t, s, { on = 1 } = {}) {
  const word = s.w('how');
  through(ctx, view24(t, s), (c) => {
    const run = lin(s.w('wozniak') + 0.02, s.w('right') + 0.1, t);
    const learned = s2(lin(s.w('right') - 0.1, word - 0.1, t));
    lesson(c, t, {
      on, bow: [mix(0.4, 1, s2(lin(s.a - 0.5, s.w('wozniak') + 0.2, t))), 1 - 0.3 * lin(0.6, 1, run)], line: run > 0 ? [0, run] : null,
      reach: learned, tip: lin(0.72, 1, learned), flow: lin(word - 0.12, word, t), full: lin(word - 0.02, s.b + 0.3, t), nod: 0.2 * learned,
    });
  });
  const a = come(t, word - 0.06, 0.18) * on;
  if (a <= 0) return;
  form(ctx, plank(900, -120, 1200, 520), null, sh(1500, -60, 1360, 420, '#0a0e38', 0.75 * a));
  type(ctx, 'HOW', 1016, 258, { size: 226, color: '#fff0d2', a });
  const pop = clamp((t - word - 0.12) / 0.2);
  if (pop > 0) tick(ctx, 1530, 190, 164 * s2(pop) * on, P.g1);
}

// ── 10.25: he was wrong about never ──
/** A single thick letter as it lies on the table: turned by angle round its middle, x, y = the middle of its foot, lies 0..1 = how much of its shadow is there */
function letterN(c, x, y, k, angle, lies) {
  const { ink, side, shade } = TOPS_OF.night;
  const wide = widthOf(c, 'N', { size: NEVER.size });
  const high = NEVER.size * 0.68;
  c.save();
  c.translate(x, y - (high * NEVER.flat * k) / 2);
  c.rotate(angle);
  c.scale(k, k * NEVER.flat);
  if (lies > 0) for (let i = 30; i > 0; i -= 3) type(c, 'N', -wide / 2 + i * 0.9, high / 2 + i * 1.1 + 14, { size: NEVER.size, color: shade, a: lies });
  for (let i = 18; i > 0; i -= 2) type(c, 'N', -wide / 2, high / 2 + i, { size: NEVER.size, color: side });
  type(c, 'N', -wide / 2, high / 2, { size: NEVER.size, color: ink });
  c.restore();
}
function never(ctx, t, s) {
  const say = s.w('never');
  const zoom = 1.012 + 0.03 * lin(s.a, s.b, t);
  const jump = lin(s.w('wrong') + 0.12, say - 0.06, t); // the cup leaves its place, turns over and lands before the N
  const drop = lin(say + 0.02, say + 0.44, t);
  const splash = t - say - 0.4;
  through(ctx, { x: 960, y: 540 - 8 * ring(t - say + 0.06, 8, 9) / zoom, s: zoom }, (c) => neverTable(c, {
    without: 1, stop: jump > 0 ? null : { up: 0, angle: Math.PI },
    over: (q, line) => { // the N is loose from the beginning, nobody sees it yet
      const wide = widthOf(q, 'N', { size: NEVER.size });
      const nx = line.left + widthOf(q, '“', { size: NEVER.size }) + wide / 2;
      if (jump <= 0) { letterN(q, nx, NEVER.foot, 1, 0, 1); return; }
      const go = s2(jump);
      const w = mix(NEVER.cup, 350, go);
      const [cx, cy] = [mix(line.cup, nx - 34, go), mix(NEVER.foot + 18, NEVER.foot + 128, go)];
      const up = 360 * Math.sin(Math.PI * go);
      const lamp = [620, -200];
      // the N trembles, goes up a little and falls in head first
      const rise = s2(lin(0, 0.42, drop));
      const fall = lin(0.42, 1, drop) ** 2;
      const rim = cy - up - 0.86 * w;
      const tremble = drop > 0 || jump < 0.75 ? 0 : 0.012 * Math.sin(60 * t);
      const letter = () => letterN(q, nx, mix(mix(NEVER.foot, rim - 24, rise), rim + 470, fall), mix(1, 0.74, rise), mix(tremble, 0.5, rise) + 0.3 * fall, 1 - lin(0, 0.3, rise));
      if (drop <= 0) letter();
      form(q, oval([cx + 26 + up * 0.2, cy + up * 0.05], w * 0.62, w * 0.13), rgba('#1c1038', 0.75 * (1 - up / 700)));
      if (drop > 0 && drop < 1) { // behind the front rim of the cup
        cup(q, cx, cy, w, { angle: Math.PI * 2, lift: up, lamp, eye: 0.36, coffee: 0.7 });
        q.save();
        q.beginPath();
        q.rect(-400, -900, 2800, rim + 900 + 0.05 * w);
        q.ellipse(cx, rim + 0.05 * w, 0.47 * w, 0.14 * w, 0, 0, 7);
        q.clip();
        letter();
        q.restore();
      } else cup(q, cx, cy, w, { angle: Math.PI * (1 + go), lift: up, lamp, eye: 0.36, coffee: drop < 1 ? 0.7 * s2(lin(say - 0.06, say + 0.04, t)) : 0.95 });
      if (splash > 0 && splash < 0.8) for (let i = 0; i < 12; i++) { // coffee jumps over the rim and comes down on the table
        const [vx, vy] = [(i - 5.5) * 62, -560 - 210 * Math.sin(i * 2.4)];
        const y = rim + vy * splash + 1500 * splash * splash;
        if (y < cy + 20) form(q, oval([cx + vx * splash + (i - 5.5) * 12, y], 17 - (i % 4) * 3), COFFEE, sh(cx - 40, rim - 60, cx + 40, rim + 60, '#e0a060', 0.6));
      }
      if (splash > 0) steam(q, cx, rim - 10, 230, t, { strength: 0.7 * lin(0, 0.4, splash), colour: '#ffe9c8' });
    },
  }));
}
/** 10.24 to 10.25: the look goes into the screen, it turns off, and its dark glass is the table top */
const screenToTable = {
  k: 'fn', lead: 0.5, dur: 1.05,
  fn(ctx, u, before, after, t, s) {
    const view = view24(t, s);
    const { x, y } = LESSON.screen;
    flight(ctx, u, u > 0 ? (c) => how(c, t, s, { on: 1 - 0.85 * s2(lin(0, 0.42, u)) }) : before, after, { a: [960 + (x - view.x) * view.s, 540 + (y - view.y) * view.s, 254 * view.s], b: [960, 560, 940], m: [960, 540, 700], edge: (r) => plank(-r, -0.76 * r, 2 * r, 1.52 * r, 0.18 * r) });
  },
};

export default (T, underTheTable) => [
  { id: '10.21', draw: morning, out: doorOpens },
  { id: '10.22', draw: thisTime, out: cupTo(strangeCup, rowCup(0), [760, 560, 360]) },
  { id: '10.23', draw: everyTime, out: cupTo(rowCup(3), (t, s) => { const v = view24(t, s); return [960 + (LESSON.cup[0] - v.x) * v.s, 540 + (LESSON.cup[1] - 38 - v.y) * v.s, 46 * v.s]; }, [1100, 560, 380]) },
  { id: '10.24', draw: how, out: screenToTable },
  { id: '10.25', draw: never, out: underTheTable },
];
