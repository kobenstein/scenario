// 6.16 to 6.22: the iron foot, the fall through a quarter of a circle, the pole of three metres outside and in a small flat, three things on a workbench, and the checkout where the robot is not sold yet.
import { c3i, clamp, even, form, halo, kf, limb, lin, mix, openInto, orb, osc, personF, personS, q4, resample, rgba, ring, s2, scaled, sh, spline, STRIDE, type, W } from '../../../../bausatz/index.mjs';
import { between, capsule, CAST, CHINA, cup, label, matter, other, oval, part, plank, put, robotS, ROBOT_STRIDE, SHELL } from './signs.mjs';
import { armTo, around, BARE, becoming, CASTING, embossed, ENAMEL, FOOT, inBetween, INKED, ironFoot, ledge, nameTag, puffs, shade, SKY, sock, toaster, wall, WOODS } from './s6.mjs';
import { fit, wander } from './s4.mjs';
import { flight } from './s6-fly.mjs';
import { bareFoot } from './s6-speed.mjs';

// ── 6.16: the iron foot ──
const LAMP16 = [240, -420];
const GROUND16 = 846;
const IRON_FOOT = { x: 800, w: 940 };
const heavy = (t, s) => {
  const slam = s.w('weight') + 0.02;
  return { up: 250 * (1 - c3i(lin(slam - 0.26, slam, t))), since: t - slam };
};
/** The middle of the foot as [x, y, r] */
const ironSpot = (t, s) => [IRON_FOOT.x + 4 * (IRON_FOOT.w / 106), GROUND16 - heavy(t, s).up - 33 * (IRON_FOOT.w / 106), 58 * (IRON_FOOT.w / 106)];
function weight(ctx, t, s) {
  const { up, since } = heavy(t, s);
  const quake = ring(since, 9, 5.5);
  const jump = (i) => 120 * Math.max(0, Math.sin(Math.PI * lin(0.02 + 0.03 * i, 0.4 + 0.05 * i, since))) + 24 * Math.max(0, Math.sin(Math.PI * lin(0.42 + 0.05 * i, 0.6 + 0.05 * i, since)));
  ctx.save();
  ctx.translate(960, 540 + 22 * quake);
  ctx.rotate(0.006 * ring(since, 7, 6));
  ctx.scale(1.03, 1.03);
  ctx.translate(-960, -540);
  wall(ctx, 'the wall that shakes', (x, y) => 0.2 + 0.74 * around(420, 160, 1050, 0.9)(x, y));
  form(ctx, [[100, -40], [640, -40], [1580, 846], [900, 846]], null, sh(300, 0, 1150, 846, '#fffaf0', 0.4));
  // a shelf full of cups
  for (const [x, y] of [[1330, 560], [1330, 250]]) {
    const tilt = 5 * quake;
    part(ctx, plank(x, y + tilt, 700, 24, 4), WOODS.pale, LAMP16, { edge: 0.1, deep: 200 });
    shade(ctx, plank(x, y + 24 + tilt, 700, 24), 0.35);
    [70, 214, 356, 492].forEach((dx, i) => {
      const k = i + (y > 300 ? 0 : 2);
      cup(ctx, x + dx, y + tilt - jump(k % 5), 96, { coffee: 0, lamp: LAMP16, angle: 0.4 * Math.sin(k * 2.1) * lin(0, 110, jump(k % 5)), light: k % 3 === 1 ? matter('#7f9fd0', '#eef4ff', '#4a5aa4', '#ffffff') : CHINA });
    });
  }
  // the floor from the side
  part(ctx, plank(-140, GROUND16 + 46, W + 280, 300), WOODS.oak, [500, -500], { edge: 0, wrap: 0.5 });
  ledge(ctx, -140, GROUND16, W + 280, 46);
  for (let x = -40; x < 2000; x += 236) form(ctx, plank(x, GROUND16 + 2, 4, 44), '#7a4f5c');
  shade(ctx, oval([IRON_FOOT.x + 60, GROUND16 + 5], 560 - 0.7 * up, 16), 0.55 - up * 0.001, '#1c1a48');
  puffs(ctx, 380, GROUND16 + 6, 150, since, { colour: '#fff6e6', a: 0.9, up: 0.5, wide: 1.7, seed: 3 });
  puffs(ctx, 1330, GROUND16 + 6, 170, since, { colour: '#fff6e6', a: 0.9, up: 0.5, wide: 1.7, seed: 5 });
  ironFoot(ctx, IRON_FOOT.x, GROUND16 - up, IRON_FOOT.w, { lamp: LAMP16, leg: 90, face: (c) => embossed(c, '3 · WEIGHT', 3, -12.6, 14.5, { ground: '#8089c8', dark: '#171a4c', lit: '#dfe4ff', toLamp: -1, deep: 0.022 }) });
  ctx.restore();
}
/** Your bare foot treads down and is iron */
export const footToIron = (next) => ({
  k: 'fn', lead: 0.36, dur: 0.7,
  fn(ctx, u, before, after, t, s) {
    const goal = ironSpot(t, next.s);
    const { spot, turn } = bareFoot(t, s);
    const from = resample(put(BARE, [-30 / 74, 17 / 74], 0, 1 / 74), FOOT.length);
    const to = put(FOOT, [-4 / 58, 33 / 58], 0, 1 / 58);
    flight(ctx, u, before, after, {
      a: spot, b: goal, m: [880, 600, 530], edge: (r) => put(to, [0, 0], 0, r), // the new picture opens in the shape of the iron foot
      carrier(c, [x, y, r], v) {
        const there = clamp(v / 0.06) * (1 - lin(0.62, 0.8, v));
        if (there <= 0) return;
        c.save();
        c.globalAlpha *= there;
        const share = s2(lin(0.12, 0.5, v));
        scaled(c, x, y, r, (q) => {
          // the iron shin only comes with the iron, until then your own leg stands on the foot
          const shin = lin(0.55, 0.9, share);
          if (shin > 0) {
            q.save();
            q.globalAlpha *= shin;
            part(q, capsule([-0.41, -0.5], [-0.31, -2.05], 0.29, 0.41), CASTING.day, [-3, -5], { edge: 0.06 });
            q.restore();
          }
          becoming(q, from, to, share, [matter(...CAST.you.look.skin), CASTING.day], [-3, -5], { edge: 0.05 });
        }, turn * (1 - share));
        c.restore();
      },
    });
  },
});

// ── 6.17: he can fall ──
const BOARDS = 590; // the floor in the section
const LAMP17 = [300, -300];
const IRONMAN = { shell: matter('#5a62a4', '#ccd2f8', '#23285f', '#ffffff'), joint: matter('#1f2356', '#7d85cc', '#0c0f34', '#dfe4ff') };
const TALL = 536;
const PIVOT = 846; // his toe, round which he tips
const walkOf = (t, s) => kf(t, [[s.a - 0.4, 400], [s.w('can') - 0.05, PIVOT - 58]]);
const tipOf = (t, s) => {
  const start = s.w('fall') - 0.12;
  const go = lin(start, start + 0.62, t);
  return { rot: (Math.PI / 2) * go ** 2.6 - 0.02 * Math.PI * Math.max(0, ring(t - start - 0.62, 4, 6)), landed: t - start - 0.62, go };
};
/** How far the floor sags at x under the weight at `at` */
const sag = (x, at, deep) => deep * Math.exp(-(((x - at) / 330) ** 2));
function section(ctx, t, s) {
  const x = walkOf(t, s);
  const { rot, landed, go } = tipOf(t, s);
  const crash = ring(landed, 6, 5);
  const middle = mix(x, PIVOT + TALL * 0.5, clamp(rot));
  const steps = Math.abs(Math.sin(((x - 400) / (ROBOT_STRIDE * TALL)) * 2 * Math.PI));
  const deep = 34 + 5 * steps + 34 * crash;
  const floorAt = (px) => BOARDS + sag(px, middle, deep);
  const share = lin(s.a, s.b, t);
  const zoom = mix(1, 1.04, s2(share));
  scaled(ctx, 960 * (1 - zoom), BOARDS * (1 - zoom) + 10 * crash, zoom, (c) => {
    wall(c, 'room over the boards', (px, py) => 0.22 + 0.76 * around(520, 180, 1000, 0.8)(px, py));
    // the room above: a window, a picture
    part(c, plank(150, 90, 250, 300, 8), WOODS.white, LAMP17, { edge: 0.04 });
    form(c, plank(172, 112, 206, 256), '#a9c0f4', sh(0, 370, 0, 140, '#fff0d6', 0.9));
    form(c, plank(270, 112, 10, 256), '#e6def0');
    form(c, [[400, 110], [400, 380], [1080, BOARDS], [700, BOARDS]], null, sh(400, 200, 960, 590, '#fffaf0', 0.4));
    scaled(c, 1620, 250, 1, (q) => { part(q, plank(-110, -80, 220, 160, 6), WOODS.oak, [-900, -500], { edge: 0.05 }); form(q, plank(-92, -62, 184, 124), '#a9b8ea', sh(0, 60, 0, -40, '#fff0d8', 0.8)); form(q, spline([[-92, 40], [-20, 4], [40, 30], [92, -6]], 14).concat([[92, 62], [-92, 62]]), '#7d86cc'); }, 0.12 * ring(landed, 1.6, 2));
    // the flat below
    form(c, plank(-140, BOARDS + 60, W + 280, 600), '#8f86c4', orb(1240, 830, 820, '#f6e2dc', 0.95), sh(0, BOARDS + 60, 0, BOARDS + 200, '#5a5296', 0.55));
    form(c, plank(-140, 1034, W + 280, 160), '#7d6fa8', sh(1300, 1030, 600, 1100, '#ffe2bc', 0.6));
    // your sofa, your books, your plant
    const dusk = matter('#6d66ae', '#e8bfb4', '#3d3880', '#ffe2bc');
    part(c, plank(250, 900, 420, 130, 26), dusk, [1400, 800], { edge: 0.03 });
    part(c, plank(228, 940, 60, 96, 20), dusk, [1400, 800], { edge: 0.05 });
    part(c, plank(640, 940, 60, 96, 20), dusk, [1400, 800], { edge: 0.05 });
    part(c, plank(1660, 730, 200, 306, 5), dusk, [1300, 800], { edge: 0.04 });
    for (let row = 0; row < 3; row++) for (let i = 0; i < 6; i++) if ((row * 7 + i * 3) % 5) part(c, plank(1676 + i * 29, 748 + row * 98 + 6 * (i % 3), 22, 76 - 6 * (i % 3), 2), matter(['#8d7fc4', '#c98a54', '#5f9fc0', '#a98fc0'][(row + i) % 4], '#ffe2bc', '#443e8c', '#fff0d0'), [1300, 800], { edge: 0.1 });
    const swing = 0.1 * ring(landed, 1.3, 1.6) + 0.012 * osc(t, 1, 0);
    scaled(c, 1440, floorAt(1440) + 60, 1, (q) => {
      form(q, plank(-3, 0, 6, 120), '#34306e');
      part(q, [[-26, 116], [26, 116], [96, 190], [-96, 190]], matter('#e6b04c', '#ffeeb8', '#9a5c3c', '#fffbe2'), [0, 400], { edge: 0.06 });
      halo(q, 0, 196, 210, P_LIGHT, 0.6);
    }, swing);
    // you sit down there and look up
    const table = [1330, 1040];
    part(c, plank(table[0] - 10, 936, 250, 14, 4), WOODS.pale, [1240, 800], { edge: 0.12 });
    for (const dx of [10, 212]) part(c, plank(table[0] + dx, 950, 12, 90), WOODS.oak, [1240, 800]);
    cup(c, table[0] + 100, 936 - 26 * Math.max(0, Math.sin(Math.PI * lin(0, 0.3, landed))), 40, { lamp: [1240, 800] });
    part(c, plank(1166, 960, 80, 14, 6), WOODS.oak, [1240, 700]);
    part(c, plank(1198, 970, 14, 70), WOODS.oak, [1240, 700]);
    personS(c, 1204, 1040, 330, { ...CAST.you, t, sit: 1, arms: 'desk', nod: 1, l: 0.5, r: 1 });
    // dust comes through the joints
    for (let i = 0; i < 9; i++) {
      const px = 520 + i * 96;
      const u = ((t * 0.9 + i * 0.37) % 1);
      const strong = clamp(0.25 + 1.6 * Math.max(0, crash) + (landed > 0 ? 0.8 * Math.exp(-landed * 2) : 0));
      orb(px, floorAt(px) + 70 + 200 * u * u, 7 + 10 * u, '#fff6e6', strong * (1 - u), 1)(c);
    }
    // joists and boards
    for (let px = -60; px < 2000; px += 330) {
      const y = floorAt(px);
      part(c, plank(px - 34, y + 26, 68, 62, 3), WOODS.oak, [px - 300, y + 300], { edge: 0.05 });
      c.strokeStyle = rgba('#7a4f5c', 0.7);
      c.lineWidth = 3;
      for (const r of [8, 16]) { c.beginPath(); c.arc(px, y + 58, r, 0, 2 * Math.PI); c.stroke(); }
    }
    const edgeLine = Array.from({ length: 60 }, (_, i) => -140 + i * 38);
    const strip = (from, to) => edgeLine.map((px) => [px, floorAt(px) + from]).concat(edgeLine.map((px) => [px, floorAt(px) + to]).reverse());
    form(c, strip(0, 30), '#d8b394', sh(300, 0, 1900, 0, '#8f6f9a', 0.5));
    form(c, strip(0, 5), '#fff0d2');
    form(c, strip(24, 30), '#7a4f5c');
    for (let px = -60; px < 2000; px += 110) form(c, plank(px, floorAt(px) + 4, 3, 24), '#7a4f5c');
    // the marble comes rolling
    const roll = lin(s.w('walking') - 0.1, s.w('can') - 0.2, t);
    const kicked = Math.max(0, go - 0.03);
    const mx = mix(1960, PIVOT + 18, 1 - (1 - roll) ** 1.6) + 900 * kicked;
    const my = floorAt(mx) - 21;
    if (mx < 1990) {
      shade(c, oval([mx + 10, my + 20], 24, 5), 0.5);
      part(c, oval([mx, my], 21), matter('#3aa6b8', '#d6fff8', '#1c4a88', '#ffffff'), LAMP17, { edge: 0.1 });
      form(c, put(limb(spline([[-14, 6], [0, -6], [14, 4]], 10), [1, 5, 1]), [mx, my], mx / 21), rgba('#f3efe2', 0.85));
    }
    // the quarter of a circle that he needs
    const drawn = rot / (Math.PI / 2);
    const base = [PIVOT, floorAt(mix(x, PIVOT, clamp(rot * 3))) - 4];
    if (drawn > 0.02) {
      const arc = Array.from({ length: 50 }, (_, i) => { const a = -Math.PI / 2 + (i / 49) * Math.PI / 2 * clamp(drawn); return [base[0] + Math.cos(a) * TALL, base[1] + Math.sin(a) * TALL]; });
      form(c, [base, ...arc], rgba('#ffd884', 0.3));
      form(c, limb(arc, [6, 7, 7], 80), '#d98e1e');
    }
    // he
    shade(c, oval([mix(x + 30, PIVOT + TALL * 0.5, clamp(rot)), floorAt(x) + 4], mix(90, 300, clamp(rot)), 9), 0.5, '#2a2358');
    scaled(c, base[0], base[1] + 4, 1, (q) => {
      const flail = 1 - s2(lin(0.6, 0.97, go)); // his arms go up beside his head before he lies on them
      robotS(q, x - PIVOT, 0, TALL, {
        who: IRONMAN, lamp: put([[LAMP17[0] - base[0], LAMP17[1] - base[1]]], [0, 0], -rot)[0], ph: (x - 400) / (ROBOT_STRIDE * TALL), amp: 1 - lin(s.w('can') - 0.3, s.w('can'), t), mind: 0.8 * (1 - lin(0, 0.4, landed)), eye: 1 - 0.7 * lin(0, 0.5, landed),
        near: go > 0 ? { to: [mix(40, mix(70, 330, flail), clamp(go * 3)), mix(-430, mix(-1060, -900 + 60 * Math.sin(t * 26), flail), clamp(go * 3))], pose: 'reach' } : null, far: go > 0 ? { to: [mix(40, mix(80, 340, flail), clamp(go * 3)), mix(-430, mix(-1040, -760 - 60 * Math.sin(t * 26), flail), clamp(go * 3))], pose: 'reach' } : null,
      });
    }, rot);
    puffs(c, PIVOT + 330, floorAt(PIVOT + 330) - 8, 150, landed, { colour: '#ffffff', a: 0.85, up: 0.5, wide: 2.2, seed: 8 });
  });
}
const P_LIGHT = '#ffe2a0';
/** The foot of the robot as robotS() draws it, round its ankle in units of the body */
const ROBOT_FOOT = even([[-40, 30], [-34, 0], [2, -18], [34, -8], [84, 14], [90, 30, 1], [90, 44, 1], [-44, 44, 1]], 60);
/** The camera steps back: the foot belongs to a robot, and he stands on boards */
const footToBoards = (next) => ({
  k: 'fn', lead: 0.36, dur: 1.0,
  fn(ctx, u, before, after, t, s) {
    // the near foot of the robot stands still on the boards all the while, half a stance in front of where it started
    const planted = 400 + (0.5 * 0.6 * ROBOT_STRIDE + 0.023) * TALL;
    const r2 = 38;
    const goal = [planted, BOARDS + sag(planted, walkOf(t, next.s), 36) - 0.57 * r2 + 4, r2];
    const from = put(FOOT, [-4 / 58, 33 / 58], 0, 1 / 58);
    const to = resample(ROBOT_FOOT.map(([px, py]) => [((px - 23) * TALL) / 1000 / r2, ((py - 44) * TALL) / 1000 / r2 + 0.57]), FOOT.length);
    flight(ctx, u, before, after, {
      a: ironSpot(t, s), b: goal, m: [820, 600, 470], edge: (r) => put(from, [0, 0], 0, r), // the new picture opens in the shape of the foot
      carrier(c, [cx, cy, r], v) {
        const there = clamp(v / 0.16) * clamp((1 - v) / 0.03); // the words in the iron go slowly
        if (there <= 0) return;
        c.save();
        c.globalAlpha *= there;
        const share = s2(lin(0.3, 0.75, v));
        const leg = 1 - lin(0.36, 0.5, v);
        scaled(c, cx, cy, r, (q) => {
          if (leg > 0) {
            q.save();
            q.globalAlpha *= leg;
            part(q, capsule([-0.41, -0.5], [-0.31, -2.05], 0.29, 0.41), CASTING.day, [-3, -5], { edge: 0.06 });
            q.restore();
          }
          becoming(q, from, to, share, [CASTING.day, IRONMAN.shell], [-3, -5], { edge: 0.05 });
        });
        c.restore();
      },
    });
  },
});

// ── 6.18 and 6.19: three metres ──
const POLE = { x: 452, y: 566, long: 1020 }; // 340 px are one metre
const METRE = POLE.long / 3;
const LAMP18 = [300, -300];
/** The pole with its marks. shown 0..3 = metres that are counted already */
function pole(ctx, { shown = 3, dx = 0 } = {}) {
  const { x, y, long } = POLE;
  part(ctx, plank(x + dx - 104, y - 12, 110, 24, 12), INKED, [600, -600], { edge: 0.14 }); // the grip in front of the first mark
  part(ctx, plank(x + dx - 8, y - 15, long + 22, 30, 8), WOODS.white, [600, -600], { edge: 0.14, deep: 160 });
  for (let i = 0; i < 6; i++) if (i % 2 === 0) form(ctx, plank(x + dx + (i * METRE) / 2, y - 15, METRE / 2, 30), rgba('#3d4390', 0.85), sh(0, y - 15, 0, y + 8, '#8f97dc', 0.7));
  for (let i = 0; i <= 3; i++) {
    const on = s2(clamp((shown - i + 0.5) * 1.1));
    form(ctx, plank(x + dx + i * METRE - 4, y - 15 - 34 * on, 8, 30 + 68 * on, 2), '#2b2a68');
  }
  part(ctx, plank(x + dx + long + 6, y - 24, 26, 48, 12), matter('#c98a54', '#ffe2b4', '#7a4a5a', '#fff6dc'), LAMP18, { edge: 0.1 });
}
function apart(ctx, t, s) {
  wall(ctx, 'the hall where he keeps his distance', (x, y) => 0.24 + 0.72 * around(560, 200, 1100, 0.8)(x, y));
  // tall windows, floor
  for (const x of [120, 520, 920, 1320, 1720]) {
    form(ctx, plank(x, -40, 250, 520, 0), '#b8caf4', sh(0, 480, 0, 80, '#fff3df', 0.9));
    for (const line of [plank(x + 120, -40, 10, 520), plank(x, 210, 250, 10)]) form(ctx, line, '#a79fd6');
  }
  form(ctx, plank(-10, 852, W + 20, 260), '#b3a6d2', sh(500, 850, 1500, 1100, '#fff0dc', 0.85));
  for (const x of [200, 700, 1200, 1700]) form(ctx, [[x, 852], [x + 190, 852], [x + 40, 1100], [x - 200, 1100]], rgba('#fffaf0', 0.3));
  const meet = s.w('closer') + 0.02;
  const push = ring(t - meet, 2.4, 4) * 12;
  // the robot walks and does not get any further
  const come = lin(s.a - 0.5, meet, t);
  const rx = mix(2160, POLE.x + POLE.long + 116, come) - push * 0.6;
  const phase = -(t - s.a) * 0.95;
  shade(ctx, oval([rx + 60, 950], 150, 13), 0.42);
  robotS(ctx, rx, 946, 640, { who: SHELL.day, lamp: LAMP18, flip: true, ph: phase, amp: mix(1, 0.72, lin(meet, meet + 0.3, t)), bow: 0.07 * lin(meet - 0.1, meet + 0.3, t), mind: 0.8, near: { to: [230 + 30 * Math.sin(t * 6), -600], pose: 'reach' }, far: { to: [230 - 30 * Math.sin(t * 6), -560], pose: 'reach' } });
  const shown = kf(t, [[s.w('three') - 0.55, -0.4], [s.w('three') + 0.1, 3.2]]);
  pole(ctx, { shown, dx: -push });
  // Brooks holds it without any effort
  const brooks = [236 - push * 0.7, 950, 690];
  shade(ctx, oval([brooks[0] + 50, 954], 140, 12), 0.42);
  const hold = { lamp: LAMP18, bend: -1, pose: 'closed', turn: 0 };
  armTo(ctx, brooks, CAST.brooks, [POLE.x + 20 - push, POLE.y - 8], { ...hold, dim: 0.5 });
  personS(ctx, ...brooks, { ...CAST.brooks, t, arms: 'none', l: 1, r: 0.35, lean: -0.3, ph: 0.06, amp: 0.4, nod: 0.05 });
  armTo(ctx, brooks, CAST.brooks, [POLE.x - 74 - push, POLE.y - 8], hold);
  // how much that is
  const gone = 1 - s2(lin(s.b - 0.62, s.b - 0.36, t));
  const three = s2(lin(s.w('three') - 0.05, s.w('meters') + 0.02, t)) * gone;
  const ten = s2(lin(s.w('about') + 0.05, s.w('ten') + 0.1, t)) * gone;
  const middle = POLE.x + 1.5 * METRE;
  if (three > 0) type(ctx, '3 M', middle, POLE.y - 52 + 60 * (1 - three), { size: 210, align: 'center', color: '#2b2a68', a: three });
  if (ten > 0) label(ctx, '≈ 10 FT', middle, POLE.y + 168 - 40 * (1 - ten), { size: 130, align: 'center', color: '#5a4fa8', a: ten });
  nameTag(ctx, 108, 118, 'Rodney Brooks', ['ESSAY “WHY TODAY’S HUMANOIDS', 'WON’T LEARN DEXTERITY” · 2025'], s2(lin(s.a + 0.45, s.a + 0.8, t)), { size: 72, bar: '#c0561a' });
}
function flat(ctx, t, s) {
  const grow = q4(lin(s.a - 0.42, s.a + 0.42, t));
  wall(ctx, 'over the roofs', (x, y) => 0.2 + 0.5 * clamp(y / 1000) + 0.4 * around(200, 200, 700)(x, y), SKY);
  // the roofs of the others
  for (const [x, y, w, h] of [[-60, 800, 260, 320], [180, 880, 250, 260], [1640, 820, 330, 320]]) {
    part(ctx, plank(x, y, w, h), matter('#b9b3e0', '#fff3df', '#7f78c0', '#ffffff'), LAMP18, { edge: 0.02 });
    part(ctx, [[x - 14, y + 4], [x + w / 2, y - 84], [x + w + 14, y + 4]], matter('#7f74bc', '#ecc9c4', '#544a94', '#fff2dc'), LAMP18, { edge: 0.03 });
  }
  // the room is built round the pole
  const room = { x: 690, y: 176, w: 904, h: 756 };
  part(ctx, plank(room.x - 46, room.y - 46, room.w + 92, room.h + 300), matter('#6f68b0', '#e2cfe0', '#443e8c', '#fff0d8'), LAMP18, { edge: 0.01, wrap: 0.3 });
  form(ctx, plank(room.x, room.y, room.w, room.h), '#d9cbe6', orb(room.x + 160, 480, 760, '#fff6ea', 0.95), sh(room.x + room.w, 0, room.x + 500, 0, '#8f86c4', 0.6));
  form(ctx, plank(room.x, room.y + room.h - 60, room.w, 60), '#c79f84', sh(room.x, 0, room.x + room.w, 0, '#8f6f9a', 0.5));
  form(ctx, plank(room.x - 46, room.y + room.h, room.w + 92, 24), '#443e8c');
  // everything he owns, all in one room: bed on a loft, stove, shelf, lamp
  part(ctx, plank(1180, 354, 414, 26, 4), WOODS.pale, [700, 200], { edge: 0.08 });
  part(ctx, plank(1196, 380, 18, 492), WOODS.pale, [700, 200], { edge: 0.1 });
  for (let y = 440; y < 860; y += 76) form(ctx, plank(1214, y, 60, 10), '#a5785e');
  part(ctx, plank(1190, 306, 400, 50, 20), matter('#8fa3dc', '#eef4ff', '#4a5aa4', '#ffffff'), [700, 200], { edge: 0.05 });
  part(ctx, plank(1204, 284, 120, 34, 16), CHINA, [700, 200], { edge: 0.08 });
  part(ctx, plank(890, 680, 250, 192, 6), matter('#a79fd6', '#f0e6f6', '#6257a6', '#ffffff'), [700, 200], { edge: 0.03 });
  part(ctx, plank(880, 664, 270, 20, 4), WOODS.white, [700, 200], { edge: 0.1 });
  form(ctx, plank(916, 730, 90, 110, 6), '#6f68b0', sh(916, 0, 1000, 0, '#c9bbea', 0.5));
  cup(ctx, 1090, 664, 48, { lamp: [700, 200] });
  part(ctx, plank(900, 330, 220, 14, 3), WOODS.pale, [700, 200], { edge: 0.12 });
  [0, 1, 2, 3, 4].forEach((i) => part(ctx, plank(916 + i * 34, 330 - 70 - 14 * Math.sin(i * 2), 26, 70 + 14 * Math.sin(i * 2), 3), matter(['#7d74b8', '#c98a54', '#5fb6c9', '#9f94cc', '#6d86d8'][i], '#fff3df', '#443e8c', '#ffffff'), [700, 200], { edge: 0.1 }));
  // the window it has to leave through
  form(ctx, plank(room.x - 46, 486, 48, 168), '#c3d2f6');
  part(ctx, plank(room.x - 60, 646, 74, 16, 4), WOODS.white, LAMP18, { edge: 0.1 });
  // he fits exactly
  const rx = POLE.x + POLE.long + 116;
  robotS(ctx, rx - 24, 946 - 74 * s2(grow), 640 - 60 * s2(grow), { who: SHELL.day, lamp: [700, 200], flip: true, ph: -(t - s.a) * 0.95, amp: mix(0.6, 0.24, grow), bow: 0.03 * osc(t, 0.9, 0), mind: 0.8, near: { to: [150 + 14 * Math.sin(t * 6), -480], pose: 'rest' }, far: { to: [190 - 14 * Math.sin(t * 6), -500], pose: 'rest' } });
  // you make yourself thin
  const breath = 2 * osc(t, 0.8, 0);
  const you = [room.x + 88, 872, 560];
  shade(ctx, oval([you[0] + 20, 876], 90, 8), 0.4);
  personF(ctx, ...you, { ...CAST.you, t, arms: 'none', l: 0.4, r: 0.9, turn: 0.4 });
  armTo(ctx, you, CAST.you, [room.x + 26, 640 + breath], { from: [-92, -752], lamp: [1200, 100], bend: 1, pose: 'flat', turn: 0.2 });
  armTo(ctx, you, CAST.you, [room.x + 168, 640 - breath], { from: [92, -752], lamp: [1200, 100], bend: -1, pose: 'flat', turn: -0.2 });
  pole(ctx, {});
  // outside a bird has already sat down on it
  const lands = s2(lin(s.w('small') - 0.45, s.w('small') + 0.05, t));
  bird(ctx, mix(120, 508, lands), mix(250, POLE.y - 14, lands) - 60 * Math.sin(Math.PI * lands), 74, t, lands < 1);
}
function bird(ctx, x, y, w, t, flying) {
  const light = matter('#6d7fd0', '#e6eeff', '#33408f', '#ffffff');
  scaled(ctx, x, y, w / 100, (c) => {
    const bob = flying ? 0 : 3 * Math.max(0, Math.sin(t * 7));
    if (!flying) for (const leg of [-6, 6]) form(c, plank(leg, -16, 3, 16), '#33408f');
    part(c, even([[-62, -30, 1], [-20, -46], [10, -56 - bob], [30, -70 - bob], [46, -58 - bob], [36, -34], [10, -14], [-24, -16]], 60, 0.5), light, [-200, -500], { edge: 0.06 });
    form(c, [[45, -62 - bob], [62, -55 - bob], [44, -51 - bob]], '#d98e1e');
    form(c, oval([33, -60 - bob], 3.2), '#141a4c');
    part(c, flying ? [[-6, -40], [16, -44], [-20, -86 - 34 * Math.sin(t * 22)]] : even([[-44, -34, 1], [-8, -42], [12, -32], [-10, -22]], 30), { ...light, ground: light.dark }, [-200, -500], { edge: 0.1 });
  });
}
const arcToPole = {
  k: 'fn', lead: 0.5, dur: 1.0,
  fn(ctx, u, before, after) {
    const zoom = 1.04; // so far the section has come near by then
    const [base, tall] = [[960 + (PIVOT - 960) * zoom, BOARDS + 17 * zoom], TALL * zoom];
    const arc = Array.from({ length: 41 }, (_, i) => { const a = -Math.PI / 2 + (i / 40) * Math.PI / 2; return [Math.cos(a) * TALL - TALL / 2, Math.sin(a) * TALL + TALL / 2].map((n) => n / (TALL / 2)); });
    const line = Array.from({ length: 41 }, (_, i) => [-1 + i / 20, 0]);
    flight(ctx, u, before, after, {
      a: [base[0] + tall / 2, base[1] - tall / 2, tall / 2], b: [POLE.x + POLE.long / 2, POLE.y, POLE.long / 2], m: [960, 560, 460],
      edge: (r) => [[-r, r], ...arc.map(([ax, ay]) => [ax * r, ay * r])], // the quarter that the fall needed opens like a door
      carrier(c, [x, y, r], v) {
        const there = inBetween(v, 0.08);
        if (there <= 0) return;
        const share = s2(lin(0.1, 0.52, v));
        c.save();
        c.globalAlpha *= there;
        const points = arc.map(([ax, ay], i) => [x + r * mix(ax, line[i][0], share), y + r * mix(ay, line[i][1], share)]);
        part(c, limb(points, [mix(7, 15, share), mix(7, 15, share)], 80), share < 0.5 ? matter('#d98e1e', '#ffe2a0', '#9a5c2c') : WOODS.white, [x - 300, y - 900], { edge: 0.1 });
        c.restore();
      },
    });
  },
};
/** The pole stays where it is, only the place round it changes: the small room comes up out of the floor like a lift, and the sky behind it wipes the hall away */
const roomRoundPole = {
  k: 'fn', lead: 0.42, dur: 0.9,
  fn(ctx, u, before, after) {
    if (u >= 1) return void after(ctx);
    before(ctx);
    if (u <= 0) return;
    const v = s2(u);
    const [middle, half] = [1142, mix(498, 1240, s2(lin(0.45, 1, u)))];
    ctx.save();
    ctx.beginPath();
    ctx.rect(middle - half, 1080 - mix(0, 1100, v), 2 * half, 1200);
    ctx.clip();
    after(ctx);
    ctx.restore();
  },
};

// ── 6.20: three things on a workbench ──
const BENCH = 700;
const LAMP20 = [1500, -260];
const HELMET = even([[-62, 0, 1], [-60, -26], [-40, -56], [0, -68], [40, -56], [60, -26], [62, 0, 1]], 70);
function helmet(ctx, x, y, w, angle, lamp) {
  const size = w / 150;
  scaled(ctx, x, y, size, (c) => {
    const near = put([[(lamp[0] - x) / size, (lamp[1] - y) / size]], [0, 0], -angle)[0];
    part(c, HELMET, matter('#7fc3d0', '#e6fff8', '#3a6aa4', '#ffffff'), near, { edge: 0.05 });
    for (const side of [-1, 0, 1]) part(c, limb(spline([[side * 26 - 8, -4], [side * 24 - 2, -40], [side * 14, -64]], 12), [4, 4, 3]), matter('#a4dce2', '#ffffff', '#4a80b0', '#ffffff'), near);
    part(c, plank(-74, -8, 148, 13, 6), matter('#7fc3d0', '#e6fff8', '#3a6aa4', '#ffffff'), near, { edge: 0.1 });
  }, angle);
}
function bench(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  const zoom = mix(1, 1.04, s2(share));
  scaled(ctx, 960 * (1 - zoom), BENCH * (1 - zoom), zoom, (c) => {
    wall(c, 'the workshop', (x, y) => 0.2 + 0.76 * around(1560, 180, 1050, 0.9)(x, y));
    // a board with tools, only their shapes
    part(c, plank(130, 70, 640, 400, 10), matter('#a79fd6', '#e9dff2', '#7068b0', '#ffffff'), LAMP20, { edge: 0.015 });
    const tool = matter('#5a5fae', '#c9cdf4', '#2f3274', '#ffffff');
    for (const [x, kind] of [[230, 0], [350, 1], [480, 2], [610, 0], [700, 1]]) {
      if (kind === 0) { part(c, plank(x - 9, 170, 18, 220, 8), tool, LAMP20, { edge: 0.1 }); part(c, plank(x - 46, 140, 92, 40, 8), tool, LAMP20, { edge: 0.1 }); }
      if (kind === 1) { part(c, plank(x - 11, 190, 22, 190, 10), tool, LAMP20, { edge: 0.1 }); part(c, even([[-34, -30, 1], [-14, -10], [14, -10], [34, -30, 1], [40, 6], [14, 34], [-14, 34], [-40, 6]], 50, 0.5).map(([px, py]) => [px + x, py + 166]), tool, LAMP20, { edge: 0.1 }); }
      if (kind === 2) { part(c, plank(x - 16, 130, 32, 110, 10), tool, LAMP20, { edge: 0.1 }); part(c, plank(x - 5, 236, 10, 160, 3), tool, LAMP20, { edge: 0.1 }); }
    }
    part(c, plank(1290, 60, 480, 440, 10), WOODS.white, LAMP20, { edge: 0.03 });
    form(c, plank(1316, 86, 428, 388), '#a9c0f4', sh(0, 470, 0, 130, '#fff0d6', 0.95));
    for (const line of [plank(1524, 86, 12, 388), plank(1316, 274, 428, 12)]) form(c, line, '#e6def0');
    // she takes her helmet off to them
    const off = s2(lin(s.w('respect') - 0.42, s.w('respect') + 0.12, t));
    const lay = s2(lin(s.w('builders') + 0.1, s.w('don\'t') + 0.25, t));
    const h = 1060;
    const she = [1010, 1290 + 2.5 * osc(t, 0.5, 0), h];
    const nod = off * (1 - lay) * 0.5;
    personF(c, ...she, { ...other(4), t, arms: 'none', nod: -nod, l: 0.35, r: 1 });
    const crown = [she[0], she[1] - 0.955 * h + 20 * nod];
    const chest = [1150, 540];
    const down = [1258, BENCH - 6];
    const at0 = lay > 0 ? [mix(chest[0], down[0], lay), mix(chest[1], down[1], lay) - 90 * Math.sin(Math.PI * lay)] : [mix(crown[0], chest[0], off), mix(crown[1], chest[1], off) - 130 * Math.sin(Math.PI * off)];
    const angle = 0.5 * Math.sin(Math.PI * off) - 0.12 * Math.sin(Math.PI * lay);
    const reach = s2(lin(s.w('case') - 0.3, s.w('respect') - 0.42, t));
    const leave = s2(lin(s.w('don\'t') + 0.3, s.w('otherwise'), t));
    const grip = [at0[0] + 78, at0[1] - 6];
    const calm = [1330, BENCH - 14];
    const right = leave > 0 ? grip.map((n, i) => mix(n, calm[i], leave)) : [mix(1330, grip[0], reach), mix(BENCH - 14, grip[1], reach)];
    armTo(c, she, other(4), right, { from: [104, -752], lamp: LAMP20, bend: -1, pose: reach > 0.5 ? 'pinch' : 'flat', turn: -0.3 });
    helmet(c, ...at0, 190, angle, LAMP20);
    benchTop(c, WOODS.pale);
    // the three of the case, side by side
    shade(c, plank(110, BENCH - 8, 420, 16, 8), 0.4);
    toaster(c, 250, BENCH + 2, 350, { lamp: LAMP20, light: ENAMEL.cream, lever: 0 });
    sock(c, 610, BENCH - 48, 236, { inside: 1, lamp: LAMP20, shadow: 0.25 });
    // her other hand rests on the sock
    armTo(c, she, other(4), [594, BENCH - 112], { from: [-104, -752], lamp: LAMP20, bend: 1, pose: 'flat', turn: -0.75, flip: true });
    shade(c, plank(1440, BENCH - 8, 380, 16, 8), 0.4);
    ironFoot(c, 1630, BENCH + 2, 350, { lamp: LAMP20, leg: 0, flip: true });
  });
}
function benchTop(c, wood) {
  ledge(c, -160, BENCH, W + 320, 56, wood);
  form(c, plank(-160, BENCH + 56, W + 320, 400), '#7d74b8', sh(1500, 760, 500, 1080, '#d9c6e0', 0.7));
  for (let x = 60; x < 2000; x += 470) form(c, plank(x, BENCH + 74, 420, 260, 8), rgba('#5a5296', 0.35), sh(x + 420, 0, x, 0, '#e9dff2', 0.4));
}
const poleToBench = {
  k: 'fn', lead: 0.4, dur: 0.9,
  fn(ctx, u, before, after) {
    flight(ctx, u, before, after, {
      a: [POLE.x + POLE.long / 2, POLE.y, POLE.long / 2], b: [960, BENCH + 28, 1100], m: [960, 660, 1110], edge: (r) => oval([0, -0.06 * r], r * 0.3, r * 0.24, 0, 90),
      carrier(c, [x, y, r], v) {
        const there = s2(lin(0, 0.3, v)) * (1 - lin(0.8, 0.95, v));
        if (there <= 0) return;
        c.save();
        c.globalAlpha *= there;
        const tall = mix(0.03, 0.0255, v) * r;
        ledge(c, x - r, y - tall, 2 * r, 2 * tall, between(WOODS.white, WOODS.pale, s2(lin(0.25, 0.55, v))));
        c.restore();
      },
    });
  },
};

// ── 6.21 and 6.22: the checkout ──
const BACK = 604; // the far edge of the belt, its near edge is the height of the bench
const LAMP21 = [700, -320];
const PAN = 190;
const panOf = (t, s) => PAN * q4(lin(s.w('Carolina') - 0.35, s.w('Parada') + 0.3, t));
const SCREEN = { x: 1470, y: 130, w: 400 };
const LIES = 700; // the middle of the robot when the belt has stopped
const BAR = 1196; // where the divider comes down
const BLACK = matter('#363b80', '#8088cc', '#1b1e55', '#c9cdf4');
function belt(ctx, moved) {
  form(ctx, plank(-160, BACK, 2060, BENCH - BACK), '#454a92', sh(0, BACK, 0, BENCH, '#6d73ba', 0.7), sh(1900, 0, 900, 0, '#2c3074', 0.4));
  for (let i = 0; i < 26; i++) {
    const x = -160 + ((i * 84 + moved) % 2060);
    form(ctx, [[x, BACK], [x + 6, BACK], [x - 34, BENCH], [x - 44, BENCH]], rgba('#262a68', 0.55));
  }
}
function checkout(ctx, t, s) {
  const pan = panOf(t, s);
  const stop = s.w('ready');
  const run = kf(t, [[s.a - 0.6, 0], [stop - 0.25, 1], [stop + 0.08, 1.06]]);
  const moved = 760 * run;
  const jolt = ring(t - stop - 0.08, 3.4, 5);
  const place = (x) => x - 760 * 1.06 + moved - 9 * jolt;
  const clack = s.w('blunt') + 0.02;
  const thud = ring(t - clack, 8, 7);
  // the look comes a little nearer while he rolls up, and is back before the clip opens in the screen
  const near = 1 + 0.045 * s2(lin(s.a + 0.5, s.w('buy') + 0.3, t)) * (1 - s2(lin(s.w('Carolina') - 0.2, s.w('at'), t)));
  ctx.save();
  ctx.translate(960 * (1 - near) - pan, BENCH * (1 - near) + 5 * thud);
  ctx.scale(near, near);
  scaled(ctx, pan, 0, 1, (c) => wall(c, 'the shop with the belt', (x, y) => 0.2 + 0.74 * around(760, 160, 1150, 0.8)(x, y)));
  // shelves far behind move less
  ctx.save();
  ctx.translate(pan * 0.4, 0);
  for (let row = 0; row < 3; row++) {
    form(ctx, plank(-60, 176 + row * 148, 2400, 12), rgba('#8f86c4', 0.7));
    for (let i = 0; i < 30; i++) {
      const h = 60 + 44 * Math.abs(Math.sin(i * 2.3 + row));
      form(ctx, plank(-40 + i * 80, 176 + row * 148 - h, 54, h, 8), rgba(['#a79fd6', '#c3b6de', '#9db0e4', '#cbb0c8'][(i * 3 + row) % 4], 0.75), sh(-40 + i * 80, 0, 14 + i * 80, 0, '#fff3df', 0.4));
    }
  }
  ctx.restore();
  // you would take him
  const want = s2(lin(s.w('buy') - 0.3, s.w('buy') + 0.05, t));
  const back = s2(lin(s.w('buy') + 0.6, s.w('Parada'), t));
  const you = [270 - 300 * back, 1110, 860];
  personS(ctx, ...you, { ...CAST.you, t, arms: 'none', l: 0.5, r: 0.8, nod: -0.1 });
  // she
  const come = s2(lin(s.w('Carolina') - 0.2, s.w('leads') + 0.1, t));
  const lift = s2(lin(s.w('answer') - 0.3, s.w('answer') + 0.2, t));
  const drop = c3i(lin(clack - 0.2, clack, t));
  const she = [mix(2300, 1400, come), 1110, 900];
  const walking = 1 - lin(0.8, 1, come);
  // the bar in her hands: its middle, then where it lies
  const held = [she[0] - 286 + 5 * osc(t, 0.45, 0), mix(440, 376, lift) + 6 * osc(t, 0.7, 1)];
  const bar = [mix(held[0], BAR, drop), mix(held[1], (BACK + BENCH) / 2 - 30, drop)];
  const showBar = come > 0;
  if (showBar) personS(ctx, ...she, { ...CAST.parada, t, flip: true, arms: 'none', ph: -(she[0] - 1400) / (STRIDE * 900), amp: walking, l: 0.3, r: 1, bow: 0.02 + 0.05 * drop });
  register(ctx, t, s);
  belt(ctx, moved);
  // the things on the belt
  milk(ctx, place(LIES - 480), BENCH - 26);
  shade(ctx, oval([place(LIES - 10), BENCH - 26], 400, 16), 0.5, '#1b1e55');
  scaled(ctx, place(LIES), BENCH - 88, 1, (c) => robotS(c, 0, 390, 770, { who: SHELL.day, lamp: [-900, -300], look: 1, mind: 0.7, eye: 1, near: { to: [70, -400], pose: 'flat' }, far: null }), Math.PI / 2);
  bread(ctx, place(BAR + 340), BENCH - 24);
  // his tag
  const hang = 0.1 * jolt + 0.03 * osc(t, 0.6, 1);
  // the bar comes down between him and the till
  if (showBar) {
    divider(ctx, bar[0], bar[1] - 26, 1.95);
    armTo(ctx, she, CAST.parada, [bar[0] + 84, bar[1] - 40], { flipped: true, lamp: LAMP21, bend: -1, pose: 'closed', flip: true });
    puffs(ctx, BAR, BENCH - 10, 110, t - clack, { colour: '#ffffff', a: 0.8, up: 0.6, wide: 2, long: 0.5 });
  }
  armTo(ctx, you, CAST.you, [you[0] + mix(172, 306, want * (1 - back)), mix(BACK - 10, 520, want * (1 - back))], { lamp: LAMP21, bend: 1, pose: 'reach', turn: -0.2 });
  form(ctx, plank(-160, BENCH, 2900, 40, 5), '#c9cdf0', sh(0, BENCH, 0, BENCH + 40, '#666aa8', 0.7));
  form(ctx, plank(-160, BENCH + 40, 2900, 400), '#7d74b8', sh(800, 740, 1900, 1080, '#d9c6e0', 0.6));
  for (let x = 60; x < 2700; x += 470) form(ctx, plank(x, BENCH + 74, 420, 260, 8), rgba('#5a5296', 0.35), sh(x, 0, x + 420, 0, '#e9dff2', 0.4));
  tagOf(ctx, place(LIES) - 150, BENCH + 8, hang);
  ctx.restore();
  nameTag(ctx, 108, 200, 'Carolina Parada', ['VP & HEAD OF ROBOTICS,', 'GOOGLE DEEPMIND · 2026'], s2(lin(s.w('leads') - 0.05, s.w('leads') + 0.3, t)), { size: 78 });
}
function tagOf(ctx, x, y, angle) {
  form(ctx, limb(spline([[x + 20, y - 60], [x + 6, y - 20], [x, y + 16]], 10), [2.4, 2.4]), '#2b2a68');
  scaled(ctx, x, y + 10, 1, (c) => {
    part(c, even([[-56, 26, 1], [-22, 0, 1], [22, 0, 1], [56, 26, 1], [56, 120, 1], [-56, 120, 1]], 60, 0.5), matter('#f3e7d8', '#fffdf4', '#b9a6cf', '#ffffff'), [-400, -600], { edge: 0.05 });
    form(c, oval([0, 18], 7), '#5a5296');
    for (const [y0, w] of [[52, 70], [74, 70], [96, 44]]) form(c, plank(-35, y0, w, 8, 3), '#8f86c4');
  }, angle);
}
function milk(ctx, x, y) {
  const light = matter('#e3e6f8', '#ffffff', '#8f97d0', '#ffffff');
  shade(ctx, oval([x + 30, y], 90, 12), 0.5, '#1b1e55');
  part(ctx, plank(x - 62, y - 230, 124, 230, 4), light, LAMP21, { edge: 0.04 });
  part(ctx, [[x - 62, y - 230], [x - 40, y - 282], [x + 40, y - 282], [x + 62, y - 230]], light, LAMP21, { edge: 0.05 });
  part(ctx, plank(x - 40, y - 312, 80, 32, 3), light, LAMP21, { edge: 0.1 });
  form(ctx, spline([[x - 62, y - 90], [x - 20, y - 126], [x + 24, y - 84], [x + 62, y - 110]], 14).concat([[x + 62, y - 2], [x - 62, y - 2]]), '#6d86d8', sh(x - 62, 0, x + 40, 0, '#cfdcff', 0.5));
}
function bread(ctx, x, y) {
  const crust = matter('#c98a54', '#ffe2a8', '#7a4350', '#fff6dc');
  shade(ctx, oval([x + 20, y], 120, 12), 0.5, '#1b1e55');
  const loaf = even([[-104, 0, 1], [-114, -50], [-80, -100], [0, -114], [80, -100], [114, -50], [104, 0, 1]], 80, 0.5).map(([px, py]) => [px + x, py + y]);
  part(ctx, loaf, crust, LAMP21, { edge: 0.05 });
  form(ctx, loaf, null, (c) => { for (const dx of [-56, -6, 44]) form(c, limb(spline([[x + dx - 20, y - 112], [x + dx, y - 84], [x + dx + 26, y - 62]], 10), [2, 9, 2]), '#ffe9bc'); });
}
/** The bar that ends one purchase and begins the next, seen along its length. x, y = its middle, size 1 = 80 px wide */
function divider(ctx, x, y, size) {
  const light = matter('#e9e0ee', '#ffffff', '#8f86c4', '#ffffff');
  const on = (points) => put(points, [x, y], 0, size);
  shade(ctx, on([[34, -30], [60, -28], [22, 54], [-48, 54]]), 0.4, '#1b1e55');
  part(ctx, on([[24, -86], [52, -44], [14, 52], [-22, 2]]), { ...light, ground: '#b9aedd' }, LAMP21, { edge: 0.03 });
  part(ctx, on([[24, -86], [0, -46], [-58, 52], [-22, 2]]), light, LAMP21, { edge: 0.04 });
  part(ctx, on([[-22, 2], [14, 52], [-58, 52]]), matter('#5fb6c9', '#dff8f4', '#2f5f9a', '#ffffff'), LAMP21, { edge: 0.06 });
}
function register(ctx, t, s) {
  const { x, y, w } = SCREEN;
  const h = (w * 9) / 16;
  part(ctx, plank(x + 180, 340, 40, 330, 6), INKED, LAMP21, { edge: 0.1 });
  part(ctx, plank(x + 60, 572, 700, 144, 14), matter('#a79fd6', '#f0e6f6', '#6257a6', '#ffffff'), LAMP21, { edge: 0.03 });
  part(ctx, plank(x - 22, y - 22, w + 44, h + 44, 18), BLACK, LAMP21, { edge: 0.04 });
  form(ctx, plank(x, y, w, h, 4), '#151a55', sh(0, y, 0, y + h, '#2f3a90', 0.8));
  const on = lin(s.w('ready') - 0.05, s.w('ready') + 0.07, t);
  const scan = y + 14 + (h - 28) * (0.5 + 0.5 * Math.sin(t * 2.6)); // the till looks and looks
  form(ctx, plank(x + 12, scan - 3, w - 24, 6, 3), rgba('#8fe6ff', 0.5), sh(x + 12, 0, x + w / 2, 0, '#2f3a90', 0.6));
  type(ctx, 'READY?', x + w / 2, y + h / 2 + 38, { size: fit(ctx, 'READY?', 310), align: 'center', color: '#8fe6ff', a: 0.25 + 0.75 * on });
}
/** Both edges are one line, so the camera simply travels along it */
const benchToBelt = {
  k: 'fn', lead: 0.45, dur: 1.0,
  fn(ctx, u, before, after) {
    const v = q4(u);
    wander(ctx, v, before, after, [W + 200, 0]);
    part(ctx, plank(W - (W + 200) * v, -60, 200, BENCH + 60), matter('#8f86c4', '#f0e2ea', '#5a5296', '#ffffff'), [W - (W + 200) * v + 900, -200], { edge: 0.02, wrap: 0.5 });
    part(ctx, plank(W - (W + 200) * v - 4, BENCH, 208, 400), matter('#7d74b8', '#d9c6e0', '#5a5296', '#ffffff'), [2400, 200], { edge: 0.02 });
  },
};

export default (T) => [
  { id: '6.16', draw: weight, out: footToBoards },
  { id: '6.17', draw: section, out: arcToPole, fast: (s) => [[s.w('fall') - 0.12, s.w('fall') + 0.6]] },
  { id: '6.18', draw: apart, out: roomRoundPole },
  { id: '6.19', draw: flat, out: poleToBench },
  { id: '6.20', draw: bench, out: benchToBelt },
  { id: '6.21', draw: checkout, out: openInto([SCREEN.x - PAN, SCREEN.y, SCREEN.w]) },
];
