// 8.29 to 8.33: the slow start is the lid of a trap, three clumsy moments on one long floor, NOTHING in the dust of the lid, a grain that trembles behind your back, and the popcorn that takes the whole picture.
import { art, even, form, H, halo, kf, limb, lin, mix, orb, P, personF, personS, prng, q4, rgba, ring, s2, scaled, sh, spline, STRIDE, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { capsule, CAST, coil, COIL, handT, kernel, matter, other, oval, part, plank, put, robotS, ROBOT_STRIDE, SHELL, skillet, YOURS } from './signs.mjs';
import { armTo, around, embossed, puffs, STEEL } from './s6.mjs';
import { wander } from './s4.mjs';
import { settled } from './hook-parts.mjs';
import { joins } from './joins.mjs';
import { APRICOT, backWall, creep, creptTo, inside, lies, popFill, SOOT, sunPatch, through8, TIMBER, TIMBER_DARK, TIN, vapour } from './s8.mjs';

const LAMP = [340, 60];

// ── 8.29: the floor is a lid ──
const DOWN = { from: 760, to: 440 }; // where the floor is on the screen before and after the look goes down
const floorAt = (t, s) => kf(t, [[s.w('hides') - 0.3, DOWN.from], [s.w('hides') + 0.45, DOWN.to, q4]]);
const plainSky = () => art('station 8 plain sky', W + 200, 2000, (c) => {
  form(c, plank(0, 0, W + 200, 2000), '#8e5170');
  c.save();
  c.translate(0, 330); // the part of it that one ever sees
  backWall(c, 'station 8 plain evening', (x, y) => 0.2 + 0.86 * around(600, 700, 880, 0.75, 1.3)(x, y), APRICOT);
  c.restore();
  form(c, oval([700, 1120], 96, 96, 0, 60), '#fff4d0');
  form(c, [[0, 1230], [420, 1140], [820, 1210], [1300, 1120], [1800, 1200], [2120, 1150], [2120, 2000], [0, 2000]], '#c37a6b', sh(2120, 1200, 700, 1300, '#93566f', 0.8));
  form(c, [[0, 1290], [520, 1250], [1060, 1284], [1620, 1230], [2120, 1270], [2120, 2000], [0, 2000]], '#93566f', sh(300, 1240, 1300, 1400, '#e2a070', 0.6));
});
const pit = () => art('station 8 pit', W + 200, 1000, (c) => {
  form(c, plank(0, 0, W + 200, 1000), '#1d1540', orb(1060, 620, 760, '#23507a', 0.75), sh(0, 0, 260, 0, '#0b0826', 0.8), sh(W + 200, 0, W - 60, 0, '#0b0826', 0.8));
  for (let i = 0; i < 9; i++) for (let k = 0; k < 12; k++) form(c, plank(k * 186 - (i % 2) * 90, 40 + i * 104, 178, 96, 6), rgba('#3c2f6e', 0.24));
}, 0.8);
function slowStart(ctx, t, s) {
  const trap = s.w('trap');
  const strain = lin(s.w('hides') + 0.2, trap + 0.2, t);
  const tremble = 3 * Math.sin(t * 52) * strain;
  const push = -16 * s2(lin(trap - 0.06, trap + 0.1, t)) + 5 * Math.sin((t - trap) * 30) * (t > trap ? Math.exp(-3 * (t - trap)) : 0);
  const base = floorAt(t, s);
  const y = base + push + 0.4 * tremble;
  ctx.drawImage(plainSky(), -100, base - 1300, W + 200, 2000);
  ctx.drawImage(pit(), -100, base + 40, W + 200, 1000);
  // a spring as large as a house, pressed together
  const spring = [[960, base + 584], [960, y + 176]];
  halo(ctx, 960, base + 480, 760, P.c3, 0.28 + 0.22 * strain, { flat: 0.6 });
  coil(ctx, ...spring, 560, { turns: 4, wire: 84, light: COIL.cyan, lamp: [500, base - 200] });
  part(ctx, plank(330, y + 104, 1260, 62, 10), STEEL, [600, base - 400], { edge: 0.08 });
  part(ctx, plank(300, base + 588, 1320, 60, 10), STEEL, [600, base - 400], { edge: 0.08 });
  // two hooks hold everything down
  for (const side of [-1, 1]) {
    const x = 960 + side * 720;
    part(ctx, limb(spline([[x, base + 900], [x, base + 420], [x + side * 14, base + 170], [x - side * 60, y + 134]], 40), [26, 26, 20], 70), SOOT, [600, base - 200], { edge: 0.1 });
    part(ctx, oval([x, base + 330 + tremble], 40), TIN, [600, base - 200], { edge: 0.1 });
    form(ctx, plank(x - 5, base + 306 + tremble, 10, 48, 4), '#4d3f76');
  }
  part(ctx, plank(-60, y, W + 120, 104, 4), TIMBER, [500, base - 800], { edge: 0.05 });
  for (let i = 0; i < 9; i++) form(ctx, plank(i * 238 - 40, y + 4, 5, 100), rgba('#3a2050', 0.55));
  const written = s2(lin(s.w('slow') - 0.12, s.w('slow') + 0.2, t));
  embossed(ctx, 'THE SLOW START', 960, y + 84, 92, { ground: '#3a2050', dark: '#1d1033', lit: '#ffd0a0', toLamp: -1, a: written });
  // you walk over it and hear nothing, until it creaks
  const h = 350;
  const walk = kf(t, [[s.a - 0.7, 250], [trap - 0.1, 890, (u) => u], [trap + 0.25, 930, s2]]);
  const goes = 1 - lin(trap - 0.12, trap + 0.12, t);
  const hop = t > trap ? 16 * Math.max(0, ring(t - trap, 2.4, 5)) : 0;
  lies(ctx, oval([walk + 40, y + 6], 90, 9), 0.5);
  personS(ctx, walk, y + 2 - hop, h, { ...CAST.you, t, ph: walk / (STRIDE * h), amp: goes, nod: mix(0, -0.7, 1 - goes), l: 1, r: 0.3, shade: 0.55 });
}
/** The window of the clip closes down to the wooden table in it, and that is the floor */
const clipToFloor = {
  k: 'fn', lead: 0.3, dur: 1,
  fn(ctx, u, clip, after) {
    after(ctx);
    const flat = s2(lin(0, 0.7, u));
    const a = 1 - lin(0.7, 0.94, u);
    if (a <= 0) return;
    const [top, bottom] = [mix(0, DOWN.from, flat), mix(H, DOWN.from + 104, flat)];
    inside(ctx, (c) => c.rect(0, top, W, bottom - top), (c) => {
      c.globalAlpha *= a;
      c.translate(0, -215 * flat);
      clip(c);
    });
  },
};

// ── 8.30: one long floor, three mishaps ──
const FLOOR = 770;
const EDGE = 2 * W + 1180; // where the stage ends
const lookAt = (t, s) => kf(t, [[s.a - 0.8, 0], [s.w('missed') - 0.42, 60], [s.w('missed') + 0.12, W, s2], [s.w('robots') - 0.35, W + 330, (u) => u], [s.w('robots') + 0.2, 2 * W, s2], [s.b + 0.8, 2 * W + 40]]);
const curtain = () => art('station 8 far curtain', W + 1200, H + 700, (c) => {
  form(c, plank(0, 0, W + 1200, H + 700), '#7a3f66', sh(0, 1420, 0, 620, '#e29a6b', 0.8), sh(0, 420, 0, 1050, '#2d1c46', 0.85), sh(W + 1200, 900, 1700, 900, '#432a5e', 0.6));
  for (let i = 0; i < 40; i++) form(c, [[i * 82, 0], [i * 82 + 50, 0], [i * 82 + 56, H + 700], [i * 82 - 8, H + 700]], rgba('#432a5e', 0.28));
}, 1);
const SPOT = [2 * W + 830, 440, 330]; // the round light behind the last robot
function glassPane(ctx, t, hit) {
  const [x, foot] = [1190, FLOOR + 6];
  const shudder = t > hit ? 0.025 * Math.sin((t - hit) * 34) * Math.exp(-5 * (t - hit)) : 0;
  scaled(ctx, x, foot, 1, (c) => {
    part(c, plank(-46, -26, 150, 30, 5), SOOT, [-400, -900], { edge: 0.1 });
    c.save();
    c.globalAlpha *= 0.34;
    form(c, [[0, -700], [58, -668], [58, -20], [0, -8]], '#fff0dc');
    c.restore();
    for (const line of [[[0, -700], [0, -8]], [[58, -668], [58, -20]], [[0, -700], [58, -668]]]) form(c, limb([line[0], line[0].map((v, i) => (v + line[1][i]) / 2), line[1]], [3, 3, 3], 10), '#fff6e6');
    form(c, [[14, -620], [26, -616], [26, -330], [14, -320]], rgba('#ffffff', 0.6));
    if (t > hit) { // a star of cracks where the forehead met it
      const grow = 1 - Math.exp(-14 * (t - hit));
      const random = prng(9);
      for (let i = 0; i < 11; i++) {
        const [a, far] = [(i / 11) * 6.28 + random() * 0.4, (46 + 90 * random()) * grow];
        form(c, limb(spline([[16, -560], [16 + Math.cos(a) * far * 0.22, -560 + Math.sin(a) * far * 0.55 + 6], [16 + Math.cos(a + 0.2) * far * 0.36, -560 + Math.sin(a + 0.1) * far]], 12), [3, 2, 0.6], 18), '#ffffff');
      }
    }
  }, shudder);
}
/** A lamp under the ceiling of the stage and the light it throws on one spot */
function stageLamp(ctx, x, to) {
  const way = Math.atan2(FLOOR - 40, to - x);
  form(ctx, [[x - 20, 84], [x + 40, 84], [to + 330, FLOOR + 14], [to - 330, FLOOR + 14]], null, sh(x, 40, to, FLOOR + 200, '#ffe9b8', 0.62, 1.1));
  form(ctx, oval([to, FLOOR + 14], 330, 12), rgba('#ffe9b8', 0.6));
  part(ctx, plank(x - 5, -300, 10, 330), SOOT, [x - 400, -100]);
  part(ctx, put(even([[-60, -34], [30, -44, 1], [56, -62, 1], [56, 62, 1], [30, 44, 1], [-60, 34]], 70, 0.4), [x, 44], way), SOOT, [x - 400, -100], { edge: 0.1 });
  form(ctx, put(oval([58, 0], 10, 56), [x, 44], way), '#fff6dc');
}
function filming(ctx, x, foot, h, t) { // somebody's phone on three legs
  for (const dx of [-60, 0, 64]) part(ctx, capsule([x, foot - h], [x + dx, foot + 40], 8, 6), SOOT, LAMP, { edge: 0.1 });
  part(ctx, plank(x - 118, foot - h - 126, 236, 134, 16), SOOT, LAMP, { edge: 0.06 });
  form(ctx, plank(x - 106, foot - h - 114, 212, 110, 8), '#e2a070', orb(x + 10, foot - h - 60, 110, '#ffe9b8', 0.8));
  robotS(ctx, x - 10, foot - h - 8, 98, { who: SHELL.day, lamp: [x - 300, 0], disc: false });
  form(ctx, oval([x - 88, foot - h - 98], 5 + 1.5 * Math.sin(t * 7)), '#e08a3e');
}
/** One of the people below the stage from behind, or their arm with the phone, painted once. Their feet stand at 260, 950 */
const viewer = (key, who, tall, { lamp, turn, holds }, arm) => art(`station 8 viewer ${key} ${arm ? 'arm' : 'body'}`, 560, 1000, (c) => {
  if (!arm) return personF(c, 260, 950, tall, { ...who, t: 0, back: 1, turn, arms: holds ? 'none' : 'down', l: 0.7, r: 0.7, shade: 0.85 });
  armTo(c, [260, 950, tall], who, [346, 950 - 0.98 * tall], { from: [104, -752], bend: 1, pose: 'closed', lamp, thick: 1.1 });
}, 1);
function crowd(ctx, t, flash) {
  const random = prng(88);
  for (let row = 0; row < 2; row++) for (let i = 0; i < 9; i++) {
    const x = 2 * W + 60 + i * 228 + row * 110 + 40 * random();
    const y = 1290 + row * 60 - 60 * random();
    const cheer = 8 * Math.sin(t * 6 + i * 1.7 + row);
    const back = 560 + 60 * random();
    const who = other(i * 2 + row * 3 + 1);
    const holds = (i + row) % 3 !== 1;
    const look = { lamp: [2 * W + 1060 - x, 1250 - y], turn: 0.2 * Math.sin(i), holds };
    if (holds) ctx.drawImage(viewer(`${row} ${i}`, who, back, look, true), x - 260, y - 950 + cheer, 560, 1000);
    ctx.drawImage(viewer(`${row} ${i}`, who, back, look, false), x - 260, y - 950 + cheer * 0.3, 560, 1000);
    if (!holds) continue;
    const [px, py] = [x + 94, y - 1.06 * back + cheer];
    part(ctx, put(plank(-26, -52, 52, 98, 8), [px, py], 0.06), SOOT, [2 * W + 800, 300], { edge: 0.1 });
    form(ctx, put(plank(-21, -46, 42, 84, 4), [px, py], 0.06), '#ffe0a8');
    const lit = Math.exp(-(((flash - 0.07 * ((i * 5 + row * 3) % 9)) / 0.09) ** 2));
    if (lit > 0.02) halo(ctx, px, py - 30, 150, '#ffffff', 0.9 * lit, { grain: 0.1 });
  }
}
function mishaps(ctx, t, s) {
  const look = lookAt(t, s);
  ctx.drawImage(curtain(), -100 - look * 0.16, -500, W + 1200, H + 700);
  ctx.save();
  ctx.translate(-look, 0);
  const low = [look + 300, -400];
  // the round light on the curtain of the stage
  form(ctx, oval([SPOT[0], SPOT[1]], SPOT[2], SPOT[2], 0, 90), rgba('#ffdf9c', 0.85), orb(SPOT[0] - 60, SPOT[1] - 60, SPOT[2], '#fff6dc', 0.8));
  if (look < W) stageLamp(ctx, 620, 1010);
  if (look > 20 && look < 2 * W) stageLamp(ctx, W + 420, W + 900);
  part(ctx, plank(-60, FLOOR, EDGE + 60, 104, 4), TIMBER, low, { edge: 0.04 });
  form(ctx, plank(-60, FLOOR + 104, EDGE + 30, 1000), '#2d1c46', sh(0, FLOOR + 104, 0, FLOOR + 400, '#8a4a5e', 0.7));
  for (let i = 0; i * 238 - 40 < EDGE - 10; i++) form(ctx, plank(i * 238 - 40, FLOOR + 4, 5, 100), rgba('#3a2050', 0.5));
  form(ctx, plank(EDGE, FLOOR + 40, 1200, 1100), '#1d1540', sh(EDGE, 0, EDGE + 300, 0, '#0b0826', 0.7));
  for (let x = 160; x < EDGE - 60; x += 240) if (Math.abs(x - look - W / 2) < W) { // the lamps along the edge
    halo(ctx, x, FLOOR + 96, 100, '#ffd98c', 0.5);
    part(ctx, [[x - 40, FLOOR + 112], ...oval([x, FLOOR + 112], 40, 34, 0, 40).filter(([, y]) => y < FLOOR + 111), [x + 40, FLOOR + 112]].sort((a, b) => a[0] - b[0]), SOOT, low, { edge: 0.1 });
  }
  if (look < W) part(ctx, plank(-130, -700, 200, 2100, 8), TIMBER_DARK, low, { edge: 0.08 }); // the post where the stage begins

  if (look < W) { // one runs into a pane of glass
    const hit = s.w('clips') - 0.02;
    const h = 640;
    const run = kf(t, [[s.a - 0.8, 330], [hit, 1048, (u) => u], [hit + 0.4, 930, s2]]);
    const knock = t > hit ? Math.exp(-3 * (t - hit)) : 0;
    const back = t > hit ? -0.3 * s2(lin(hit, hit + 0.22, t)) + 0.16 * s2(lin(hit + 0.3, hit + 0.8, t)) : 0.06;
    lies(ctx, oval([run + 30, FLOOR + 8], 130, 11), 0.45);
    robotS(ctx, run, FLOOR + 4, h, { who: SHELL.day, lamp: low, ph: run / (ROBOT_STRIDE * h), amp: t < hit ? 1 : 0.3 * knock, bow: back, nod: t > hit ? -0.3 * knock : 0, near: t > hit ? { to: [120, -640 + 30 * Math.sin(t * 20) * knock], bend: 1, pose: 'reach' } : null });
    glassPane(ctx, t, hit);
    puffs(ctx, 1190, FLOOR - 560, 90, t - hit, { colour: '#ffffff', a: 0.6, seed: 14 });
    filming(ctx, 1590, FLOOR + 110, 330, t);
  }
  if (look > 20 && look < 2 * W) { // the finish line is carried away before anybody gets there
    const run = lin(s.w('missed') - 0.5, s.w('robots') + 0.4, t);
    const line = W + mix(980, 2150, run);
    const h = 560;
    const ph = (line / (STRIDE * h)) * 1.0;
    const chaser = W + mix(170, 1120, run);
    robotS(ctx, chaser, FLOOR + 4, 600, { who: SHELL.day, lamp: low, ph: chaser / (ROBOT_STRIDE * 600), amp: 1, bow: 0.24, near: { to: [270, -720 + 24 * Math.sin(t * 14)], bend: -1, pose: 'reach' }, far: { to: [250, -650 - 24 * Math.sin(t * 14)], bend: -1, pose: 'reach' } });
    const [near, far] = [[line + 40, FLOOR + 10], [line + 260, FLOOR + 2]];
    personS(ctx, far[0], far[1], h * 0.94, { ...other(4), t, ph: ph + 0.3, amp: 1, bow: 0.1, arms: 'none', l: 1, r: 0.3 });
    armTo(ctx, [far[0], far[1], h * 0.94], other(4), [far[0] - 70, far[1] - 0.62 * h], { from: [-10, -752], bend: 1, pose: 'closed', lamp: low });
    const wave = (u) => 13 * Math.sin(t * 9 - u * 7) * (0.3 + u);
    const [a, b] = [[near[0] - 74, near[1] - 0.62 * h], [far[0] - 74, far[1] - 0.62 * h]];
    const tail = 560;
    const ribbon = [...Array.from({ length: 24 }, (_, i) => [a[0] - tail * (1 - i / 23), a[1] - 46 + 2 * wave(1 - i / 23)]), ...Array.from({ length: 24 }, (_, i) => [a[0] - tail * (i / 23), a[1] + 46 + 2 * wave(i / 23)])];
    part(ctx, [[a[0], a[1] - 46], [b[0], b[1] - 40], [b[0], b[1] + 40], [a[0], a[1] + 46]], { ...COIL.gold, ground: '#c78a3e' }, low, { edge: 0.03 });
    part(ctx, ribbon, COIL.gold, low, { edge: 0.05 });
    [...'DEADLINE'].forEach((letter, i) => { const u = 1 - (i + 0.7) / 8.4; type(ctx, letter, a[0] - tail * u, a[1] + 29 + 2 * wave(u), { size: 84, color: '#3a2050', align: 'center' }); });
    personS(ctx, near[0], near[1], h, { ...other(1), t, ph, amp: 1, bow: 0.1, arms: 'none', l: 1, r: 0.3 });
    armTo(ctx, [near[0], near[1], h], other(1), [near[0] - 74, near[1] - 0.62 * h], { from: [-10, -752], bend: 1, pose: 'closed', lamp: low });
  }
  if (look > W - 240) { // and one goes over the edge of the stage. The first heads of the crowd reach into the picture well before the robot does
    const tip = s.w('tipping') - 0.1;
    const h = 620;
    const x = kf(t, [[s.w('robots') - 0.4, EDGE - 560], [tip, EDGE - 26, (u) => u]]);
    const over = lin(tip, tip + 1, t);
    const down = tip + 1; // head first into the dark, and only the legs are left to see
    const lean = 1.4 * lin(0, 0.62, over) ** 2 + 1.66 * lin(0.5, 1, over) + (t > down ? 0.12 * ring(t - down, 2.2, 3) : 0);
    const spot = [330 * lin(0.35, 1, over), -390 * lin(0.45, 1, over) + 26 * (t > down ? Math.abs(ring(t - down, 2, 4)) : 0)];
    const flail = 60 * Math.sin(t * 24) * lin(tip - 0.1, tip + 0.1, t);
    const kick = lin(down + 0.1, down + 0.4, t);
    robotS(rotated(ctx, [x + 10, FLOOR + 4], lean, spot), x, FLOOR + 4, h, { who: SHELL.day, lamp: t < tip + 0.5 ? low : [x, 2 * FLOOR], ph: t < tip ? x / (ROBOT_STRIDE * h) : t * 1.7, amp: t < tip ? 0.8 : 0.9 * kick, near: { to: [210, -760 + flail], bend: -1, pose: 'reach' }, far: { to: [190, -800 - flail], bend: -1, pose: 'reach' } });
    ctx.restore();
    puffs(ctx, x + 330, FLOOR + 40, 200, t - down + 0.05, { colour: '#c99a9a', a: 0.7, long: 1.1, count: 8, seed: 5, wide: 1.4 });
    crowd(ctx, t, t - s.w('front of') + 0.05);
  }
  ctx.restore();
}
/** Turns everything that is drawn next round a spot and moves it; ctx.restore() ends it */
function rotated(ctx, [x, y], angle, [dx, dy]) {
  ctx.save();
  ctx.translate(x + dx, y + dy);
  ctx.rotate(angle);
  ctx.translate(-x, -y);
  return ctx;
}
/** The look goes on along the same floor */
const alongTheFloor = {
  k: 'fn', lead: 0.3, dur: 0.95,
  fn: (ctx, u, before, after) => wander(ctx, s2(u), before, after, [W + 130, DOWN.to - FLOOR]),
};

// ── 8.31: dust on the lid ──
const LID = [960, 520, 446];
const stoveTop = () => art('station 8 stove from above', W + 200, H + 200, (c) => {
  backWall(c,'station 8 stove light', (x, y) => 0.14 + 0.84 * around(300, 260, 1150, 0.8, 1.4)(x, y), APRICOT);
  c.translate(100, 100);
  // a folded cloth and a spoon that nobody has moved for a long time
  lies(c, put(plank(-150, -330, 300, 660, 14), [214, 640], 0.1), 0.4);
  part(c, put(plank(-150, -330, 300, 660, 14), [200, 622], 0.1), matter('#e8c9b4', '#fff6e2', '#8f6a94', '#ffffff'), LAMP, { edge: 0.04 });
  for (const v of [-250, -210, 210, 250]) form(c, put(plank(-150, v, 300, 18), [200, 622], 0.1), rgba('#8f5a94', 0.75));
  part(c, put(capsule([0, -160], [0, 330], 15, 11), [206, 560], -0.24), TIMBER, LAMP, { edge: 0.12 });
  part(c, put(oval([0, -210], 56, 82), [206, 560], -0.24), TIMBER, LAMP, { edge: 0.1 });
  for (let i = 0; i < 8; i++) part(c, put(plank(470, -15, 110, 30, 8), [LID[0], LID[1]], (i * Math.PI) / 4 + 0.2), SOOT, LAMP, { edge: 0.1 });
}, 1);
const HANDLE = 0.42; // which way the handle points from above
const handleOf = (ctx, r, turn, lamp) => part(ctx, put(even([[0.96, -0.1, 1], [1.26, -0.076], [2.33, -0.103], [2.38, 0], [2.33, 0.103], [1.26, 0.076], [0.96, 0.1, 1]].map(([x, y]) => [x * r, y * r]), 90, 0.4), [0, 0], turn), SOOT, lamp, { edge: 0.06 });
/** A cobweb between the edge of the pan and its handle, with the spider asleep in it */
const cobweb = () => art('station 8 cobweb', 700, 560, (c) => {
  const middle = [350, 240];
  const ends = [[60, 210], [150, 40], [420, 30], [650, 140], [600, 420], [330, 520], [110, 400]];
  const at = ([x, y], share) => [mix(middle[0], x, share), mix(middle[1], y, share)];
  for (const end of ends) form(c, limb([middle, at(end, 0.5), end], [1.3, 1.3, 1.3], 10), '#fff0dc');
  for (let k = 1; k < 7; k++) ends.forEach((end, i) => {
    const [a, b] = [at(end, k / 7.6), at(ends[(i + 1) % ends.length], k / 7.6)];
    form(c, limb([a, at([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], 0.9), b], [1, 1, 1], 14), '#fff0dc');
  });
  for (let i = 0; i < 8; i++) { const [side, k] = [i < 4 ? -1 : 1, i % 4]; form(c, limb([[350, 240], [350 + side * 24, 222 + k * 12], [350 + side * 32, 214 + k * 20]], [2.4, 2, 1], 12), '#1d1540'); }
  part(c, oval([350, 252], 15, 19), SOOT, [100, 0], { edge: 0.12 });
  part(c, oval([350, 230], 9, 9), SOOT, [100, 0], { edge: 0.12 });
}, 1.5);
/** The pan with its glass lid straight from above, dust 0..1 */
function panTop(ctx, [x, y, r], t, dust = 1, glow = 0.3) {
  lies(ctx, oval([x + 0.07 * r, y + 0.09 * r], 1.1 * r, 1.08 * r), 0.5);
  halo(ctx, x, y, 1.45 * r, P.c3, glow);
  part(ctx, oval([x, y], 1.07 * r, 1.07 * r, 0, 90), SOOT, [x - 800, y - 800], { edge: 0.03 });
  form(ctx, oval([x, y], 0.98 * r, 0.98 * r, 0, 90), '#2a1a44', orb(x, y, r, '#7a4a3c', 0.7));
  const random = prng(51);
  for (let i = 0; i < 60; i++) {
    const [a, far, turn] = [random() * 6.28, 0.88 * r * Math.sqrt(random()), random() * 6];
    kernel(ctx, x + Math.cos(a) * far, y + Math.sin(a) * far, 0.062 * r, { angle: turn, lamp: [x - 800, y - 800] });
  }
  part(ctx, ringShape(x, y, r, 0.955 * r), STEEL, [x - 800, y - 800], { edge: 0.02 });
  if (dust > 0) {
    ctx.save();
    ctx.globalAlpha *= 0.9 * dust;
    ctx.drawImage(dusty(), x - r, y - r, 2 * r, 2 * r);
    ctx.restore();
  }
}
const ringShape = (x, y, outer, inner) => [...oval([x, y], outer, outer, 0, 90), [x + outer, y], [x + inner, y], ...oval([x, y], inner, inner, 0, 90).reverse()];
const knob = (ctx, [x, y, r]) => {
  lies(ctx, oval([x + 0.03 * r, y + 0.04 * r], 0.13 * r, 0.13 * r), 0.5);
  part(ctx, oval([x, y], 0.125 * r), SOOT, [x - 800, y - 800], { edge: 0.12 });
  part(ctx, oval([x - 0.01 * r, y - 0.012 * r], 0.075 * r), SOOT, [x - 800, y - 800], { edge: 0.16 });
};
const dusty = () => art('station 8 dust', 900, 900, (c) => {
  form(c, oval([450, 450], 430, 430, 0, 90), '#c9b3b4', orb(300, 280, 560, '#fff0dc', 0.8), sh(860, 860, 380, 380, '#7f6590', 0.7));
  const random = prng(70);
  for (let i = 0; i < 900; i++) { const [a, far] = [random() * 6.28, 424 * Math.sqrt(random())]; form(c, oval([450 + Math.cos(a) * far, 450 + Math.sin(a) * far], 0.8 + 1.8 * random(), 0.8 + 1.2 * random(), 0, 8), random() < 0.5 ? '#fff6e6' : '#8f7898'); }
}, 1);
const WORD = { text: 'NOTHING', x: 640, y: 748, size: 176 };
/** pan false = only the stove round it, while the way draws the pan */
function inTheDust(ctx, t, s, pan = true) {
  ctx.drawImage(stoveTop(), -100, -100);
  const from = s.w('nothing') - 0.3;
  const wide = widthOf(ctx, WORD.text, { size: WORD.size });
  const left = LID[0] - wide / 2;
  const share = lin(from, from + 1.15, t);
  if (pan) {
    scaled(ctx, LID[0], LID[1], 1, (c) => handleOf(c, LID[2], HANDLE, [LAMP[0] - LID[0], LAMP[1] - LID[1]]));
    panTop(ctx, LID, t);
  }
  const at = left + wide * share;
  if (pan && share > 0) inside(ctx, (c) => c.rect(left - 20, WORD.y - 160, at - left + 20, 220), (c) => { // where the finger has been, one looks into the pan again
    type(c, WORD.text, LID[0] - 3, WORD.y - 3, { size: WORD.size, color: '#fffaf0', align: 'center' });
    type(c, WORD.text, LID[0], WORD.y, { size: WORD.size, color: '#33204e', align: 'center' });
  });
  if (pan) knob(ctx, LID);
  sunPatch(ctx, [[260, 0], [760, 0], [1250, H], [720, H]], 0.24);
  const breath = 1 + 0.012 * Math.sin(t * 1.9);
  scaled(ctx, 1290, 330, breath, (c) => c.drawImage(cobweb(), 0, 0, 700, 560), 0.42);
  const come = s2(lin(from - 0.5, from, t)) * (1 - s2(lin(from + 1.2, from + 1.6, t)));
  const stroke = share > 0 && share < 1 ? 58 * Math.sin(share * 7 * 2 * Math.PI) : 0;
  const tip = [at + 6, WORD.y - 62 + stroke];
  const wrist = [tip[0] + 200 + 560 * (1 - come), tip[1] + 196 + 640 * (1 - come)];
  if (come > 0) handT(ctx, ...wrist, 1.45, { who: YOURS, pose: 'point', angle: -Math.PI * 0.75 - 0.03, lamp: [300, -300], arm: 900, armR: [42, 68] });
}

// ── 8.32, 8.33: behind your back ──
const HOB = { x: 1330, y: 742, w: 520 };
const evening = () => art('station 8 last kitchen', W + 200, H + 200, (c) => {
  backWall(c,'station 8 last wall', (x, y) => 0.1 + 0.82 * around(420, 360, 860, 0.85, 1.4)(x, y), APRICOT);
  c.translate(100, 100);
  part(c, plank(90, 90, 520, 480, 8), TIMBER_DARK, [900, 200], { edge: 0.03 });
  form(c, plank(116, 116, 468, 428), '#ffb06e', orb(300, 420, 360, '#fff0c0', 1), sh(0, 116, 0, 380, '#a85f86', 0.7));
  form(c, [[116, 470], [260, 420], [400, 462], [584, 408], [584, 544], [116, 544]], '#6a3f66');
  for (const line of [plank(343, 116, 14, 428), plank(116, 320, 468, 14)]) form(c, line, '#6d4052');
  for (let i = 0; i < 8; i++) for (let k = 0; k < 3; k++) form(c, plank(960 + i * 124, 430 + k * 84, 116, 76, 5), rgba('#6d3a68', 0.2));
  part(c, plank(1070, 180, 620, 22, 4), TIMBER, LAMP, { edge: 0.08 });
  for (const [i, tall] of [70, 96, 58, 84].entries()) part(c, plank(1110 + i * 140, 180 - tall, 88, tall, 14), [COIL.gold, TIN, TIMBER, TIN][i], LAMP, { edge: 0.06 });
  part(c, plank(820, 752, 1240, 40, 6), matter('#a8647a', '#ffd9a8', '#432a5e', '#fff0c8'), [400, -100], { edge: 0.06 });
  form(c, plank(840, 792, 1220, 420), '#5c3363', sh(840, 792, 1700, 1000, '#a8604e', 0.6));
  for (let i = 0; i < 4; i++) part(c, oval([1080 + i * 170, 850], 28), TIN, LAMP, { edge: 0.12 });
  form(c, plank(900, 906, 1100, 240, 10), '#3a2456');
  form(c, plank(-120, 940, 960, 400), '#51305a', sh(0, 940, 800, 1180, '#c37a62', 0.7));
}, 1);
/** pan 0..1 = how much of the pan is there, while its lid is still on the way */
function behindYou(ctx, t, s, pan8 = 1) {
  const [r32, r33] = [s.r('8.32'), s.r('8.33')];
  const off = r33 + 0.78; // the lid flies on "take off"
  const near = s2(lin(r33 - 0.35, r33 + 0.62, t));
  const zoom = 1 + 0.02 * lin(r32 - 0.7, r33, t) + 0.44 * near;
  const heat = lin(r32 + 1.5, off, t);
  const quake = heat ** 2 * 5 * Math.sin(t * 57) * (t < off ? 1 : 0);
  const pan = [HOB.x, HOB.y];
  const focus = [mix(HOB.x, W / 2 + 80, near), mix(HOB.y, 850, near)];
  const mouth = [focus[0], focus[1] - 0.2 * HOB.w * zoom];
  const full = lin(off + 0.02, r33 + 2.5, t);
  if (full === 1) { // nothing is left to see of the kitchen
    form(ctx, plank(0, 0, W, H), '#7a4a6c');
    return popFill(ctx, 1, t, { from: mouth });
  }
  ctx.save();
  ctx.translate(focus[0] - pan[0] * zoom + 0.5 * quake, focus[1] - pan[1] * zoom);
  ctx.scale(zoom, zoom);
  ctx.drawImage(evening(), -100, -100);
  for (let i = -3; i < 4; i++) form(ctx, even([[-11, 0, 1], [-8, -18], [0, -36 - 8 * Math.sin(t * 13 + i * 2)], [8, -18], [11, 0, 1]], 30).map(([x, y]) => [HOB.x + i * 40 + x, HOB.y + 14 + y]), P.c3);
  halo(ctx, HOB.x, HOB.y - 70, 480, P.amber, 0.25 + 0.5 * heat, { flat: 0.7 });
  // the grains: one of them trembles, then all of them
  const random = prng(27);
  const size = HOB.w / 100;
  const gone = t - off;
  const lid = gone > 0 ? [60 * gone, -430 * gone + 90 * gone * gone, 3.4 * gone] : [0, -1.6 * heat * Math.abs(Math.sin(t * 31)), 0.02 * heat * Math.sin(t * 43)];
  ctx.save();
  ctx.globalAlpha *= pan8;
  if (pan8 > 0) skillet(ctx, HOB.x + quake, HOB.y, HOB.w, { flip: true, lamp: [500, 100], hot: 0.4 + 0.6 * heat, lid, over: (c) => {
    for (let i = 0; i < 26; i++) {
      const one = i === 9;
      const jump = one ? 8 * Math.abs(Math.sin(t * 15)) * s2(lin(r32 + 0.5, r32 + 1.2, t)) + 5 * heat * Math.abs(Math.sin(t * 21)) : 5 * lin(0.45, 1, heat) * Math.abs(Math.sin(t * (13 + (i % 5)) + i));
      const [x, y] = [-42 + i * 3.4, -21.4 - 2 * random() - jump];
      if (one) halo(c, x, y, 17, P.g1, 0.8 * s2(lin(r32 + 0.5, r32 + 1.2, t)));
      kernel(c, x, y, one ? 8.6 : 6.6, { angle: i * 1.3 + (one ? 0.6 * Math.sin(t * 19) : 0), lamp: [-300, -300], heat: 0.4 * heat });
    }
  } });
  ctx.restore();
  // you, with your back to it
  const [px, foot, h] = [610, 1180, 940];
  const up = s2(lin(r32 + 0.3, r32 + 0.95, t)) * (1 - s2(lin(r32 + 2.3, r32 + 2.9, t)));
  const start = s2(lin(off + 0.02, off + 0.22, t));
  const sway = 0.018 * Math.sin((t - r32) * 2.2) * up;
  lies(ctx, oval([px + 60, foot - 6], 260, 30), 0.4);
  const swing = -1.42 + 2.8 * up; // from beside the coat, out to the side, to above the head
  const at = (side) => [px + side * (0.104 + 0.362 * Math.cos(swing)) * h + 700 * sway, foot - (0.752 + 0.362 * Math.sin(swing)) * h];
  personF(ctx, px, foot, h, { ...CAST.you, t, arms: 'none', lean: sway * 2, turn: mix(-0.35, 0.8, start), nod: 0.2 * up, l: 1, r: 0.45, shade: 0.55 });
  for (const side of [-1, 1]) armTo(ctx, [px, foot, h], CAST.you, at(side), { from: [side * 104, -752], bend: -side, pose: 'closed', lamp: LAMP, thick: 1.08 });
  ctx.restore();
  // and then it does take off
  if (gone > 0) {
    vapour(ctx, t, mouth[0], mouth[1] + 40, 300, 700, 0.9 * Math.exp(-1.2 * gone));
    popFill(ctx, full, t, { from: mouth });
    puffs(ctx, ...mouth, 320, gone, { colour: '#ffe6cc', a: 0.8, long: 0.5, count: 9, seed: 3 });
  }
}

// ── the ways between them ──
/** The round light on the curtain is the lid */
const lightToLid = through8((t, s) => [SPOT[0] - lookAt(t, s), SPOT[1], SPOT[2]], () => [LID[0], LID[1], 0.95 * LID[2]], {
  m: [960, 530, 470], lead: 0.5, dur: 1.15, beyond: true, edge: (r) => oval([0, 0], r, r, 0, 90),
  draw: (c, [x, y, r], v) => {
    const a = lin(0.1, 0.4, v) * (1 - lin(0.62, 0.9, v));
    if (a <= 0) return;
    c.save();
    c.globalAlpha *= a;
    c.drawImage(dusty(), x - r * 1.05, y - r * 1.05, 2.1 * r, 2.1 * r);
    c.restore();
  },
});
/** The look goes down from above the lid to its side */
const lidToSide = (next) => settled({
  k: 'fn', lead: 0.45, dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    const share = s2(lin(0, 0.8, u));
    const angle = (Math.PI / 2) * share;
    const flat = Math.max(0.012, Math.cos(angle));
    const [x, base] = [mix(LID[0], HOB.x, share), mix(LID[1], HOB.y + 14, share)];
    const rise = 0.2 * HOB.w * Math.sin(angle); // the lid lies higher than the stove, and from the side one sees by how much
    const r = mix(creptTo(0.03, LID, LID)(t, s)[2], HOB.w * 0.5, share);
    const k = mix(1, (HOB.w * 0.5) / LID[2], share);
    behindYou(ctx, t, next.s, lin(0.66, 0.8, u));
    const plane = 1 - lin(0.78, 0.86, u);
    if (plane > 0) { // the whole top of the stove with all that lies on it, flatter and flatter until it is only the edge of the counter
      ctx.save();
      ctx.globalAlpha *= plane;
      ctx.translate(x, base);
      ctx.scale(k, k * flat);
      ctx.translate(-LID[0], -LID[1]);
      const cut = mix(-10, 90, s2(lin(0, 0.6, u))); // where the counter begins
      inside(ctx, (c) => c.rect(cut, 0, W + 200, H), (c) => creep(0.03, (q) => inTheDust(q, t, s, false), LID)(c, t, s));
      ctx.restore();
    }
    const a = 1 - lin(0.7, 0.84, u);
    if (a <= 0 || u <= 0) return;
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.translate(x, base - rise);
    if (rise > 2) part(ctx, [[-1.06 * r, 0], ...Array.from({ length: 21 }, (_, i) => { const a = Math.PI * (1 - i / 20); return [0.74 * r * Math.cos(a), 0.94 * rise + 0.74 * r * flat * Math.sin(a)]; }), [1.06 * r, 0]], SOOT, [-800, -800], { edge: 0.04 });
    ctx.scale(1, Math.max(0.1, flat));
    handleOf(ctx, r, mix(HANDLE, 0, share), [-800, -800]);
    panTop(ctx, [0, 0, r], 0, 1, 0);
    type(ctx, WORD.text, 0, ((WORD.y - LID[1]) * r) / LID[2], { size: (WORD.size * r) / LID[2], color: '#33204e', align: 'center' });
    knob(ctx, [0, 0, r]);
    ctx.restore();
  },
}, { first: 0.09 });

export default () => [
  { id: '8.29', draw: slowStart, fromClip: clipToFloor, out: alongTheFloor },
  { id: '8.30', draw: mishaps, out: lightToLid },
  { id: '8.31', draw: creep(0.03, inTheDust, [LID[0], LID[1]]), out: lidToSide },
  { id: '8.32', draw: behindYou },
  { id: '8.33', draw: behindYou, out: joins['8.33'] },
];
