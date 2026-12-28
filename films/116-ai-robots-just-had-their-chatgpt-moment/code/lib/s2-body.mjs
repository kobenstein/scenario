// 2.01 to 2.07, what your body does without asking you: the tram, the wet glass, the paper bag, and where you learned all of it. Daylight in cream and lilac.
import { art, bk, clamp, even, flatLook, form, halo, limb, lin, mix, orb, P, personS, rgba, s2, scaled, sh, spline, trace, W, xo } from '../../../../bausatz/index.mjs';
import { capsule, CAST, GOLD, handS, label, matter, other, oval, part, plank, robotS, SHELL, trail, YOURS } from './signs.mjs';
import { between, elbow, put } from './matter.mjs';
import { food } from './hook-food.mjs';
import { inHand, sleeve } from './hook-parts.mjs';
import { creeping, crept } from './s2.mjs';
import { flight, ghost } from './s4.mjs';
import { ground, lay, roundJoin, shade, spots } from './s1.mjs';

/** Things in daylight */
export const LIGHT = {
  wall: matter('#d9cfe6', '#fff8ea', '#9a8fc8', '#ffffff'),
  lilac: matter('#a79bd2', '#f6eaff', '#5f549c', '#ffffff'),
  steel: matter('#b7bbdc', '#ffffff', '#6a6fa8', '#ffffff'),
  wood: matter('#d0a080', '#fff0cc', '#7f5a86', '#fff8e4'),
  dark: matter('#4a4486', '#b9a9e0', '#1f1b50', '#ffe9c8'),
  cream: matter('#f0e6d8', '#ffffff', '#b8aace', '#ffffff'),
};
export const DAYS = [[0, '#8d84c0'], [0.4, '#b9aedb'], [0.72, '#e4d8e8'], [1, '#fff4e0']];

// ── 2.01, 2.02: in the tram ──
const YOU = { x: 650, y: 1911, h: 1380 }; // your shoulder is where the shoulder of the robot was
const HAND = [1085, 468];
const RAIL = 128;
const SUN = [-500, -300];
const braking = (s) => s.r('2.02') + 0.02;
/** How everything leans, in radians: calm, then the brake, then it swings out */
function sway(t, s, more = 1) {
  const since = t - braking(s);
  const ride = 0.006 * Math.sin(t * 2.3) + 0.004 * Math.sin(t * 5.1 + 1);
  return since < 0 ? ride : ride + 0.17 * more * Math.exp(-2.5 * since) * Math.sin(8.2 * since);
}
const travelled = (t, s) => { const stop = braking(s); return t < stop ? 620 * (t - stop) : 620 * 0.42 * (1 - Math.exp(-(t - stop) / 0.42)); };
const city = () => art('city behind the tram', 2400, 900, (c) => {
  form(c, plank(0, 0, 2400, 900), '#cfe0f6', sh(0, 0, 0, 900, '#8fa8e6', 0.6), sh(0, 900, 0, 240, '#ffeed2', 0.85));
  [[0, 210, 0.42], [230, 330, 0.62], [470, 250, 0.5], [720, 420, 0.7], [1010, 300, 0.46], [1240, 520, 0.6], [1500, 260, 0.5], [1760, 380, 0.66], [2060, 300, 0.52], [2260, 220, 0.4]].forEach(([x, high, tone], i) => {
    const house = matter(i % 3 ? '#b9add8' : '#e0c3b8', '#fff4e0', '#8479b8', '#ffffff');
    part(c, plank(x, 900 - high - 160, 240, high + 200), house, [-900, 0], { edge: 0.02, wrap: tone });
    for (let r = 0; r < Math.floor(high / 90); r++) for (let q = 0; q < 4; q++) form(c, plank(x + 28 + q * 52, 900 - high - 120 + r * 88, 26, 44, 2), (r * 3 + q * 5 + i) % 4 ? '#7a78b4' : '#fff0c8');
  });
}, 0.8);
/** The car of the tram in px of 2.01, wide enough for both looks */
function tram(ctx, t, s) {
  form(ctx, plank(-1700, -200, 5200, 2100), '#d5c9e2', sh(-1000, 0, 2200, 900, '#b1a4d6', 0.7));
  const drift = ((travelled(t, s) % 2400) + 2400) % 2400;
  for (let i = -1; i < 4; i++) {
    const [x, y, w, h] = [-1010 + i * 900, 236, 790, 850];
    part(ctx, plank(x - 26, y - 26, w + 52, h + 52, 60), LIGHT.lilac, SUN, { edge: 0.02 });
    ctx.save();
    ctx.beginPath();
    trace(ctx, plank(x, y, w, h, 44));
    ctx.clip();
    for (const shift of [0, 2400, -2400]) { const cx = -1300 + shift - drift + 1200; if (cx < x + w && cx + 2400 > x) ctx.drawImage(city(), cx, y, 2402, 860); } // two px more, so that no line shows where it begins again
    form(ctx, [[x + 90, y], [x + 230, y], [x - 60, y + h], [x - 200, y + h]], rgba('#ffffff', 0.22));
    ctx.restore();
  }
  // the wall under the windows with its grab line, and the floor
  part(ctx, plank(-1700, 1190, 5200, 540), LIGHT.wall, SUN, { edge: 0, wrap: 0.4, dark: 0.3, deep: 420 });
  form(ctx, plank(-1700, 1190, 5200, 14), '#8d82bd');
  form(ctx, plank(-1700, 1690, 5200, 50), '#8278b4');
  form(ctx, plank(-1700, 1738, 5200, 900), '#6c629f', sh(0, 1738, 0, 2150, '#b9aad8', 0.8));
  for (let i = -1; i < 4; i++) form(ctx, [[-760 + i * 900, 1738], [-200 + i * 900, 1738], [160 + i * 900, 2300], [-560 + i * 900, 2300]], null, sh(0, 1738, 0, 2200, '#fff0d0', 0.62));
  // the rail with the straps
  part(ctx, plank(-1700, RAIL - 17, 5200, 34, 17), LIGHT.steel, SUN, { edge: 0.2 });
}
/** A strap from the rail. angle = how it hangs. Returns the middle of its loop */
function strap(ctx, x, angle, long = 340) {
  const from = [x, RAIL];
  const to = [x + Math.sin(angle) * long, RAIL + Math.cos(angle) * long];
  part(ctx, put(plank(-17, -10, 34, long - 60, 6), from, -angle), LIGHT.dark, SUN, { edge: 0.12 });
  part(ctx, plank(x - 26, RAIL - 26, 52, 52, 10), LIGHT.dark, SUN, { edge: 0.12 });
  const around = (r) => even([[0, -r * 1.1], [r, r * 0.7], [-r, r * 0.7]], 60, 0.8);
  const middle = to;
  form(ctx, (c) => { trace(c, put(around(74), middle, -angle)); trace(c, put(around(48), middle, -angle).reverse()); }, '#efe6dc', sh(middle[0] - 80, middle[1] - 60, middle[0] + 60, middle[1] + 60, '#ffffff', 0.7), sh(middle[0] + 80, middle[1] + 60, middle[0] - 20, middle[1], '#8f84bc', 0.8));
  return middle;
}
const THREADS = [
  [[4, -470], [-14, -600], [-6, -720], [16, -772]], // the back
  [[0, -480], [26, -400], [34, -262], [30, -150], [30, -40]], [[-8, -480], [-34, -390], [-22, -250], [-40, -140], [-40, -40]], // both legs
  [[30, -560], [52, -640], [44, -720], [10, -780]], [[-34, -520], [-48, -630], [-36, -720], [-4, -780]], // round the ribs
];
const SHADED = matter('#c4821f', '#f0b94c', '#6e3a1c', '#ffe0a0'); // your sleeve on the far side
function inTheTram(ctx, t, s) {
  const back = s2(lin(s.r('2.02') - 0.42, s.r('2.02') + 0.4, t));
  const z = mix(1 + 0.03 * lin(s.a, s.r('2.02'), t), 0.54, back);
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(z, z);
  ctx.translate(-mix(960, 900, back), -mix(540, 1093, back));
  tram(ctx, t, s);
  const lean = sway(t, s);
  for (const x of [-560, -110, 340, 1950, 2400]) strap(ctx, x, 1.6 * sway(t - 0.03, s) + 0.02 * Math.sin(t * 2 + x), 300);
  const inside = s2(lin(s.w('body') - 0.1, s.w('body') + 0.7, t)); // we look into you
  // somebody else rides along, less lucky with the brake
  const wobble = sway(t - 0.05, s, 1.7);
  part(ctx, capsule([2130, RAIL], [2130, 1900], 17), LIGHT.steel, SUN, { edge: 0.2 });
  scaled(ctx, 2010, 1930, 1, (c) => {
    personS(c, 0, 0, 1290, { ...other(4), t, flip: true, arms: 'carry', bow: 0.05, l: 0.3, r: 1, turn: 0.5 - 1.2 * clamp(Math.abs(wobble) * 8), load: (q, x, y, w, h) => part(q, plank(x - w * 0.5, y - 60, w * 0.9, h + 30, 8), LIGHT.cream, [-700, -900], { edge: 0.03 }) });
  }, wobble);
  part(ctx, plank(1500 + 900 * (wobble - lean * 0.2), 1620, 250, 320, 26), LIGHT.dark, SUN, { edge: 0.05 }); // a case that rolls
  for (const wx of [1545, 1705]) part(ctx, oval([wx + 900 * (wobble - lean * 0.2), 1946], 22), LIGHT.dark, SUN);
  // you
  shade(ctx, oval([YOU.x + 60, YOU.y + 14], 330, 40), [YOU.x, YOU.y - 20], [YOU.x, YOU.y + 60], '#2c2560', 0.6);
  const turned = (point) => put([[(point[0] / 1000) * YOU.h, (point[1] / 1000) * YOU.h]], [YOU.x, YOU.y], lean)[0];
  const loop = strap(ctx, HAND[0] - 14, 0.9 * lean, 340);
  const [shoulder, farShoulder] = [turned([-10, -806]), turned([22, -760])];
  const dusk = between(YOURS.sleeve, matter('#5a3a62', '#c98a5a', '#2a1c4e', '#ffd890'), inside);
  const phone = turned([240, -738]);
  const lit = [phone[0] - 30, phone[1] - 40];
  const mine = { ...YOURS, sleeve: dusk };
  // the phone lies in your far hand: fingers behind it, the thumb on this side
  const tilt = 0.36 + lean;
  const phoneWrist = put([[18, 116]], phone, tilt)[0];
  const upwards = tilt + Math.PI / 2; // where the hand points, turned over
  const device = (c) => scaled(c, ...phone, 1, (d) => {
    part(d, plank(-34, -84, 26, 176, 8), LIGHT.dark, [-600, -600], { edge: 0.14 });
    form(d, plank(-38, -74, 6, 156, 3), '#e8f6ff');
  }, tilt);
  sleeve(ctx, farShoulder, phoneWrist, {
    who: { ...mine, sleeve: between(SHADED, matter('#46305a', '#a8744e', '#21164a', '#ffd890'), inside) }, wide: [52, 34], size: 0.95, bend: -1, long: [230, 215], lamp: SUN,
    hand: (c, x, y) => handS(c, x, y, 0.95, { who: mine, pose: { f: [0.04, 0.16, 0.34], fan: 0.05, th: [0.42, -0.5] }, angle: upwards, flip: true, lamp: SUN, arm: 0, inside: inHand(x, y, 0.95, upwards, true, device) }),
  });
  scaled(ctx, YOU.x, YOU.y, 1, (c) => {
    personS(c, 0, 0, YOU.h, { ...CAST.you, t, arms: 'none', nod: -0.85, l: 1, r: 0.25 });
    if (inside > 0) { // everything under the head turns into dusk, so that the gold shows
      c.save();
      c.beginPath();
      c.rect(-900, -0.856 * YOU.h, 1800, 1300);
      c.clip();
      c.globalAlpha *= 0.84 * inside;
      personS(c, 0, 0, YOU.h, { ...CAST.you, look: flatLook('#3a2456'), t, arms: 'none', nod: -0.85 });
      c.restore();
    }
  }, lean);
  halo(ctx, ...lit, 210, '#dff2ff', 0.5, { grain: 0.3 });
  const wrist = [loop[0] - 76, loop[1] + 88]; // so that the fist closes round the lower bar of the loop
  const total = Math.hypot(wrist[0] - shoulder[0], wrist[1] - shoulder[1]);
  const long = [Math.max(292, total * 0.52), Math.max(276, total * 0.51)];
  sleeve(ctx, shoulder, wrist, { who: mine, wide: [60, 42], size: 1.12, bend: 1, long, pose: 'closed', turn: -0.42, lamp: SUN });
  // golden threads work inside the outline, all by themselves
  if (inside > 0) {
    const joint = elbow(shoulder, wrist, ...long, 1);
    const arm = [turned([-8, -640]), shoulder, [mix(shoulder[0], joint[0], 0.6), mix(shoulder[1], joint[1], 0.6)], joint, [mix(joint[0], wrist[0], 0.6), mix(joint[1], wrist[1], 0.6)], wrist];
    const lines = [arm, arm.map(([x, y], i) => [x + 15 * Math.sin(i * 1.4 + 1), y + 18 * Math.cos(i * 1.7)]), ...THREADS.map((line) => line.map(turned))];
    const effort = 1 + 0.6 * clamp(Math.abs(lean) * 9);
    lines.forEach((line, i) => {
      trail(ctx, line, { w: 5, alpha: 0.4 * inside });
      const run = (t * (0.7 + 0.13 * (i % 3)) + i * 0.29) % 1.3;
      trail(ctx, line, { from: clamp(run - 0.32), to: clamp(run), w: 9 * effort, alpha: inside * lin(0, 0.18, run) * (1 - lin(1.1, 1.3, run)) });
    });
  }
  // 2.02: a plumb line from the belly, it swings out and stands
  const line = s2(lin(braking(s) + 0.02, braking(s) + 0.22, t));
  if (line > 0) {
    const top = turned([0, -470]);
    const swing = Math.sin(1.9 * lean + 0.0);
    const end = [mix(top[0], top[0] + 900 * swing * 0.3, 1), mix(top[1], YOU.y - 24, line)];
    form(ctx, capsule(top, end, 5), '#fff0b0');
    halo(ctx, (top[0] + end[0]) / 2, (top[1] + end[1]) / 2, 420, P.g2, 0.5 * line, { flat: 1, grain: 0.3 });
    part(ctx, put([[0, 66], [26, 0], [16, -26], [-16, -26], [-26, 0]], end, 0), GOLD, SUN, { edge: 0.14 });
    label(ctx, 'BALANCE', 1030, 1500, { size: 232, color: '#4a3f86', a: at0(t, s.w('balance') - 0.06) });
  }
  ctx.restore();
}
const at0 = (t, start, long = 0.25) => s2(lin(start, start + long, t));
/** Where the loop of your strap is on the screen at the end of 2.02 */
const loopSeen = () => [960 + 0.54 * (HAND[0] - 14 - 900), 540 + 0.54 * (RAIL + 340 - 1093), 40, 1];

// ── 2.03: a wet glass ──
const TUMBLER = { x: 1010, top: 150, r: 470, foot: 400, flat: 0.17 };
const fogged = () => ground('behind the wet glass', spots(0.2, [460, 260, 1000, 800, 0.72, 1.5]), DAYS, { grain: 0.24 });
const DROPS = Array.from({ length: 90 }, (_, i) => [((i * 0.754877) % 1), ((i * 0.569840) % 1), 4 + 13 * ((i * 0.38197) % 1) ** 2]);
const tumblerSide = (x) => { const v = clamp((x - TUMBLER.top) / 1000); return mix(TUMBLER.r, TUMBLER.foot, v); };
function wetGlass(ctx, t, s) {
  const { x, top, r, foot, flat } = TUMBLER;
  lay(ctx, fogged());
  form(ctx, plank(-120, 930, W + 240, 300), '#a596cc', sh(0, 930, 0, 1100, '#7d70b0', 0.7));
  const presses = [0, 1, 2, 3, 4].map((i) => mix(s.w('gripping') + 0.02, s.w('glass') + 0.02, i / 4));
  const held = s2(lin(presses[1], presses[4], t));
  const slip = 46 * s2(lin(s.a - 0.3, presses[2], t)) - 6 * held; // it slides through your fingers, then it stops
  ctx.save();
  ctx.translate(0, slip);
  const body = [[x - r, top], ...Array.from({ length: 21 }, (_, i) => { const a = Math.PI - (i / 20) * Math.PI; return [x + r * Math.cos(a), top + r * flat * Math.sin(a)]; }), [x + r, top], [x + foot, 1250], [x - foot, 1250]];
  form(ctx, body, '#b9c9ee', sh(x - r, 500, x - r + 260, 500, '#ffffff', 0.85), sh(x + r, 500, x + r - 380, 520, '#6f7cc0', 0.8));
  // water inside, ice cold
  form(ctx, [[x - r * 0.95, top + 190], ...Array.from({ length: 21 }, (_, i) => { const a = Math.PI - (i / 20) * Math.PI; return [x + r * 0.95 * Math.cos(a), top + 190 + r * flat * 0.9 * Math.sin(a)]; }), [x + r * 0.95, top + 190], [x + foot * 0.94, 1250], [x - foot * 0.94, 1250]], '#8fa9e6', sh(x - r, 700, x - 100, 700, '#e4efff', 0.75), sh(x + r, 700, x + 60, 740, '#4e62b4', 0.75));
  part(ctx, oval([x, top + 190], r * 0.95, r * flat * 0.9, 0, 80), matter('#c6d8fa', '#ffffff', '#8297d8', '#ffffff'), SUN, { edge: 0.04 });
  for (const [ix, iy, turn] of [[-170, 300, 0.3], [90, 250, -0.2], [230, 360, 0.6]]) part(ctx, put(plank(-90, -80, 180, 160, 26), [x + ix, top + iy], turn), matter('#d8e6ff', '#ffffff', '#93a8e2', '#ffffff'), SUN, { edge: 0.08 });
  // the fog on it and its drops
  form(ctx, body, null, (c) => { c.globalAlpha *= 0.34; c.fillStyle = '#f4f2ff'; c.fill(); });
  const drop = (c, [u, v, size], runs) => {
    const y = top + 130 + v * 900 + runs;
    const dx = (u * 2 - 1) * tumblerSide(y) * 0.93;
    part(c, oval([x + dx, y], size * 0.86, size, 0, 18), matter('#dbe6ff', '#ffffff', '#6d80c8', '#ffffff'), [x - 900, y - 900], { edge: 0.2 });
  };
  const runs = (_, i) => i % 7 === 0;
  ctx.drawImage(art('drops that hold on the wet glass', 1000, 1000, (c) => { c.translate(500 - x, -240); DROPS.filter((d, i) => !runs(d, i)).forEach((d) => drop(c, d, 0)); }, 1.1), x - 500, 240, 1000, 1000);
  DROPS.filter(runs).forEach((d) => drop(ctx, d, 40 * (t - s.a)));
  form(ctx, (c) => { trace(c, oval([x, top], r, r * flat, 0, 90)); trace(c, oval([x, top], r * 0.95, r * flat * 0.88, 0, 90).reverse()); }, '#f4f8ff', sh(x + r, top, x, top, '#8f9ddc', 0.7));
  ctx.restore();
  // the hand from the right: four fingers on the front, the thumb comes round from the left
  const skin = YOURS.skin;
  const pale = matter('#f3cfae', '#fff2de', '#c08a68', '#ffffff');
  const back = [[1960, 210], [1720, 180], [1480, 250], [1430, 480], [1450, 760], [1520, 960], [1960, 1010]];
  const finger = (i, line, thick) => {
    const press = at0(t, presses[i], 0.16);
    const tip = line.at(-1);
    const into = 1 + 0.08 * press;
    if (press > 0) {
      form(ctx, oval([tip[0], tip[1]], thick * 1.9, thick * 1.5, 0, 40), rgba('#ffffff', 0.35 * press));
      ctx.save();
      ctx.globalAlpha *= press * (1 - 0.45 * at0(t, presses[i] + 0.2, 0.5));
      ctx.strokeStyle = P.g2;
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(tip[0], tip[1], thick * mix(1.1, 1.75, press), 0, 2 * Math.PI);
      ctx.stroke();
      ctx.restore();
    }
    shade(ctx, limb(spline(line.map(([px, py]) => [px + 10, py + 34]), 20), [thick * 1.1, thick, thick * 0.95], 60), [tip[0], tip[1] + 60], [tip[0], tip[1] - 40], '#4a4490', 0.5);
    part(ctx, limb(spline(line, 20), [thick * 1.12, thick * 1.02, thick * 0.96 * into], 80), skin, SUN, { edge: 0.06, wrap: 0.5 });
    const end = oval([tip[0] + thick * 0.1, tip[1]], thick * 1.0 * into, thick * 0.9 * into, 0, 50);
    ctx.save();
    ctx.globalAlpha *= 0.86 * press;
    form(ctx, end, null, orb(tip[0], tip[1], thick * 1.2, pale.lit, 1, 0.9));
    ctx.restore();
    // nail
    const way = Math.atan2(tip[1] - line.at(-2)[1], tip[0] - line.at(-2)[0]);
    part(ctx, put(plank(-thick * 0.42, -thick * 0.5, thick * 0.98, thick * 0.86, thick * 0.36), [tip[0] + Math.cos(way) * thick * 0.12, tip[1] - thick * 0.18], way), matter('#eec3a2', '#fff0e2', '#b07a5e', '#ffffff'), SUN, { edge: 0.1 });
  };
  part(ctx, even(back, 90, 0.5), YOURS.skin, SUN, { edge: 0.03, wrap: 0.4 });
  const w = 78;
  // the thumb is behind the glass, we see it through the water
  ctx.save();
  ctx.beginPath();
  trace(ctx, body.map(([bx, by]) => [bx, by + slip]));
  ctx.clip();
  ctx.globalAlpha *= 0.42;
  finger(0, [[1300, 640], [940, 520], [700, 500]], w * 1.15);
  ctx.restore();
  finger(4, [[1900, 800], [1560, 888], [1260, 900], [1060, 866]], w * 0.82);
  finger(3, [[1900, 660], [1560, 706], [1200, 724], [930, 716]], w * 0.94);
  finger(2, [[1900, 540], [1560, 520], [1180, 540], [870, 556]], w);
  finger(1, [[1900, 420], [1560, 334], [1220, 366], [930, 396]], w * 0.96);
  part(ctx, even([[1770, 130, 1], [2100, 60, 1], [2100, 1120, 1], [1750, 1060, 1], [1712, 600]], 80, 0.4), YOURS.sleeve, SUN, { edge: 0.05, wrap: 0.4 });
}
/** The strap in your hand is the wet rim */
const loopToRim = roundJoin(loopSeen, () => [TUMBLER.x, TUMBLER.top + 6, TUMBLER.r, TUMBLER.flat], { m: [960, 236, 460], lead: 0.4, dur: 0.86, swap: 0.11, draw(ctx, [x, y, r], flat, v) {
  ctx.globalAlpha *= lin(0.36, 0.45, v); // before that his fist holds the real one
  form(ctx, (c) => { trace(c, oval([x, y], r, r * flat, 0, 90)); trace(c, oval([x, y], r * 0.86, r * flat * 0.84, 0, 90).reverse()); }, '#f4f0f4', sh(x + r, y, x, y, '#8f84c4', 0.7));
} });

// ── 2.04: a paper bag that is about to tear ──
const BAG = { x: 900, y: 560, half: 430 };
const DAMP = [930, 640];
const KRAFT = matter('#c89a72', '#ffe8bc', '#7a4f70', '#fff8e0');
const WET = matter('#7d5468', '#dda98c', '#3f2650', '#ffe2b8'); // the same paper, soaked
const underBag =() => ground('sky under the bag', spots(0.34, [300, 120, 1200, 900, 0.62, 1.4]), [[0, '#8a86cc'], [0.45, '#b9b8ea'], [0.75, '#ead9ea'], [1, '#fff3da']], { grain: 0.24 });
const giving = (s) => ({ first: s.w('noticing') + 0.35, tears: s.w('tear') - 0.42, falls: s.w('tear') + 0.14 });
function paperBag(ctx, t, s) {
  lay(ctx, underBag());
  // the houses of the street lean in, we lie on the ground and look up
  part(ctx, [[-120, -120], [250, -120], [90, 1200], [-120, 1200]], LIGHT.lilac, [900, 200], { edge: 0.02 });
  part(ctx, [[1700, -120], [2060, -120], [2060, 1200], [1880, 1200]], LIGHT.lilac, [300, 200], { edge: 0.02, s: 0.6 });
  for (let i = 0; i < 4; i++) { form(ctx, [[60 - i * 26, 60 + i * 250], [170 - i * 28, 70 + i * 250], [150 - i * 28, 210 + i * 250], [40 - i * 26, 204 + i * 250]], '#6a62a8'); form(ctx, [[1790 + i * 30, 60 + i * 250], [1890 + i * 24, 56 + i * 250], [1910 + i * 24, 196 + i * 250], [1812 + i * 30, 204 + i * 250]], '#fff0d0'); }
  const { first, tears, falls } = giving(s);
  const { x, y, half } = BAG;
  const sag = 22 * s2(lin(s.a, tears, t)) + 3 * Math.sin(t * 7);
  const rip = s2(lin(tears, falls, t));
  const gone = lin(falls, falls + 0.26, t);
  // its front, then its bottom, which we see from below
  part(ctx, [[x - half * 0.86, -140], [x + half * 0.9, -140], [x + half, y], [x + half * 0.2, y + 14 + sag * 0.6], [x - half, y - 8]], KRAFT, [-300, -300], { edge: 0.02, wrap: 0.5, dark: 0.5 });
  for (const [a, b, k] of [[-0.62, -0.7, 0.5], [0.3, 0.42, 0.4], [0.66, 0.72, 0.5]]) form(ctx, [[x + a * half, -140], [x + (a + 0.03) * half, -140], [x + (b + 0.05) * half, y - 40], [x + b * half, y - 30]], rgba('#7a4f70', k));
  const bottom = [[x - half, y - 8], [x + half * 0.2, y + 14 + sag * 0.6], [x + half, y], [x + half * 0.7, y + 150 + sag * 0.8], [x + 0.06 * half, y + 196 + 1.5 * sag], [x - half * 0.74, y + 140 + sag * 0.8]];
  part(ctx, bottom, { ...KRAFT, ground: '#a97a66', lit: '#e0b48c' }, [-300, 900], { edge: 0.02, wrap: 0.5, dark: 0.6 });
  form(ctx, [[x - half * 0.9, y + 66], [x + half * 0.86, y + 80 + sag], [x + half * 0.85, y + 86 + sag], [x - half * 0.9, y + 72]], rgba('#5a3860', 0.55)); // the glued seam
  // the damp spot grows
  const wet = mix(0.55, 1.15, s2(lin(s.a - 0.2, tears + 0.1, t)));
  const [dx, dy] = [DAMP[0], DAMP[1] + sag];
  const blot = (k) => Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * 2 * Math.PI; const r = 172 * wet * k * (1 + 0.1 * Math.sin(3 * a + 1) + 0.06 * Math.sin(7 * a)); return [dx + r * 1.15 * Math.cos(a), dy + r * 0.62 * Math.sin(a)]; });
  ctx.save(); // paper can only be wet where there is paper
  ctx.beginPath();
  trace(ctx, [[x - half, y - 8], [x - half * 0.86, -140], [x + half * 0.9, -140], [x + half, y], ...bottom.slice(3)]);
  ctx.clip();
  form(ctx, blot(1), rgba('#5e3a5c', 0.55));
  form(ctx, blot(0.8), rgba('#4a2c54', 0.6));
  ctx.restore();
  // the lemon presses into the wet paper from above: a dome with folds that run away from it. Later it hangs down empty
  const landed = Math.max(0, t - falls - 0.26);
  const drop = gone * 118 + (gone >= 1 ? 6 * Math.exp(-6 * landed) * Math.sin(22 * landed) : 0);
  const bulge = s2(lin(first - 0.1, tears, t));
  const full = bulge * (1 - 0.14 * s2(gone));
  const lemonAt = [dx - 6, dy + 6 + 26 * rip + drop];
  ghost(ctx, lin(0, 0.6, bulge) * (1 - 0.35 * gone), (c) => {
    const dome = Array.from({ length: 70 }, (_, i) => { const a = (i / 70) * 2 * Math.PI; const r = mix(0.5, 1, full) * (1 + 0.035 * Math.sin(3 * a + 1) + 0.02 * Math.sin(5 * a)); return [dx - 2 + 172 * r * Math.cos(a), dy - 4 + 98 * r * Math.sin(a) + 10 * full]; });
    part(c, dome, WET, [dx - 500, dy - 700], { edge: 0.03, wrap: 0.72, dark: 0.5 });
    for (const [a, long, bent] of [[-2.45, 0.42, 0.24], [-1.86, 0.3, -0.1], [-1.2, 0.38, 0.14], [-0.62, 0.46, -0.2], [0.72, 0.4, 0.2], [2.3, 0.44, -0.24]]) {
      const on = (r, turn) => [dx - 2 + 172 * r * Math.cos(a + turn), dy - 4 + 10 * full + 98 * r * Math.sin(a + turn)];
      form(c, limb(spline([on(1.06 - long * full, bent), on(1 - 0.3 * long * full, bent * 0.3), on(1 + 0.24 * full, -0.3 * bent)], 10), [0.6, 3, 0.6], 24), rgba('#3a2148', 0.34));
    }
  });
  // the hole opens in the dome. Whatever is not under it stays behind the paper, until the lemon pushes the lower edge away
  const [wide, high] = [150 * rip ** 0.7, 56 * rip];
  const hole = (push = 0) => Array.from({ length: 80 }, (_, i) => {
    const a = (i / 80) * 2 * Math.PI;
    const r = 1 + 0.06 * Math.sin(5 * a + 2) + 0.045 * Math.sin(11 * a) + 0.03 * Math.sin(23 * a + 1);
    const low = Math.max(0, Math.sin(a));
    return [dx - 2 + (wide + 60 * push * low) * r * Math.cos(a), dy + 8 + high * r * Math.sin(a) + 260 * push * low];
  });
  const lemon = (c) => food(c, 'lemon', lemonAt[0], lemonAt[1], 226, { angle: 0.5 + 0.4 * gone, lamp: SUN, shadow: 0 });
  if (rip > 0) {
    form(ctx, hole(), '#2a1840');
    if (gone <= 0) {
      ctx.save();
      ctx.beginPath();
      trace(ctx, hole());
      ctx.clip();
      lemon(ctx);
      form(ctx, plank(dx - 200, dy - 80, 400, 200), null, sh(dx, dy - 8 - high, dx, dy - 8 - high + 44, '#2a1840', 0.8)); // the paper above throws its shadow on it
      ctx.restore();
    }
    // the torn edge is light, and fibre after fibre lets go
    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#c4957f';
    ctx.lineWidth = 3.6 * Math.min(1, 3 * rip);
    ctx.beginPath();
    trace(ctx, hole());
    ctx.stroke();
    ctx.strokeStyle = '#efcfa8';
    for (let i = 0; i < 11; i++) {
      const u = -0.9 + 0.18 * i + 0.07 * Math.sin(i * 2.7);
      const slant = 0.16 * Math.sin(i * 4.1);
      const snaps = tears + 0.1 + 0.42 * ((i * 0.618) % 1);
      const back = s2(lin(snaps, snaps + 0.12, t)); // 0 = taut, 1 = hangs loose
      const reach = (v) => high * 0.94 * Math.sqrt(Math.max(0, 1 - v * v));
      const [ax, ay, bx, by] = [dx - 2 + u * wide, dy + 8 - reach(u), dx - 2 + clamp(u + slant, -0.95, 0.95) * wide, dy + 8 + reach(clamp(u + slant, -0.95, 0.95))];
      ctx.lineWidth = (1.8 + 2.6 * ((i * 0.38) % 1)) * Math.min(1, 3 * rip);
      const free = (12 + 16 * ((i * 0.57) % 1)) * back;
      const wave = 9 * back * Math.sin(t * 5 + i * 1.7);
      const part1 = mix(0.5, 0.05, back);
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.quadraticCurveTo(ax + 6 * Math.sin(i), ay + free * 0.5 + 4, mix(ax, bx, part1) + wave, mix(ay, by, part1) + free);
      ctx.moveTo(bx, by);
      ctx.quadraticCurveTo(bx - 5 * Math.sin(i), by + free * 0.3, mix(bx, ax, part1) - 0.6 * wave, mix(by, ay, part1) + free * 0.8);
      ctx.stroke();
    }
    ctx.restore();
  }
  // your other hand is there before it falls, and closes round it
  const come = s2(lin(tears - 0.62, tears + 0.12, t));
  const palm = [mix(-260, dx - 268, come), mix(1240, dy + 292, come) + (gone >= 1 ? 16 * Math.exp(-7 * landed) * Math.sin(12 * landed) : 0)];
  trail(ctx, [[-240, 1240], [120, 1090], [420, 1010], [dx - 60, dy + 250]], { from: 0, to: come, w: 12, alpha: 0.9 * (1 - 0.6 * lin(falls + 0.3, falls + 1, t)) });
  const angle = Math.PI - 0.06;
  const caught = inHand(...palm, 3.1, angle, true, (c) => {
    const push = lin(0, 0.4, gone);
    if (push < 1) { c.beginPath(); trace(c, hole(push)); c.clip(); }
    lemon(c);
  });
  handS(ctx, ...palm, 3.1, { who: YOURS, pose: 'cup', angle, flip: true, lamp: SUN, arm: 420, armR: [36, 58], inside: gone > 0 ? caught : null });
}
/** A drop runs down from the glass and is the damp spot on the bag */
const dropToSpot = {
  k: 'fn', lead: 0.4, dur: 0.92,
  fn(ctx, u, before, after, t, s) {
    flight(ctx, u, before, after, {
      swap: 0.16, a: crept(0.035, [700, 640, 26])(t, s), b: [DAMP[0], DAMP[1] + 4, 150], m: [960, 560, 420], edge: (r) => oval([0, 0], r, r * 0.8, 0, 80),
      carrier(c, [x, y, r], v) {
        const a = lin(0.02, 0.14, v) * (1 - lin(0.66, 0.92, v));
        if (a <= 0) return;
        const wetter = s2(lin(0.4, 0.7, v));
        ghost(c, a, (d) => {
          if (wetter < 1) part(d, even([[x, y - 1.25 * r], [x + 0.78 * r, y - 0.05 * r], [x + 0.6 * r, y + 0.72 * r], [x, y + r], [x - 0.6 * r, y + 0.72 * r], [x - 0.78 * r, y - 0.05 * r]], 70, 0.5), matter('#cfdcff', '#ffffff', '#5a6cc0', '#ffffff'), [x - 900, y - 900], { edge: 0.08 });
          d.globalAlpha *= wetter;
          form(d, oval([x, y], r * 1.06, r * 0.72, 0, 70), '#6b4560', orb(x, y, r, '#472a52', 0.8));
        });
      },
    });
  },
};

// ── 2.05: a toddler and its towers ──
const NURSERY = { floor: 880 };
const nursery = () => ground('nursery wall', spots(0.36, [1500, 200, 1100, 760, 0.6, 1.4]), DAYS, { grain: 0.24 });
const CUPS = [matter('#e9b04a', '#fff0b0', '#96603e', '#fffbe0'), matter('#a99bd8', '#f8f0ff', '#5a4a94', '#ffffff'), matter('#7fb0c8', '#eefcff', '#3f5f96', '#ffffff'), matter('#e2b6a9', '#fff2dc', '#8f6494', '#ffffff')];
const TOWER = { x: 1010, cup: 92, count: 6 };
/** Cup i of a tower as it stands: [x, y of its foot, width] from the ground up, a little crooked */
const cupSpot = (i, seed = 0, k = 1) => [TOWER.x + k * (13 * Math.sin(i * 1.9 + seed * 2.1) + (seed ? i * 5 * Math.sin(seed * 3.3) : 0)), NURSERY.floor - i * TOWER.cup * 0.92, 128 - i * 9];
function stackCup(ctx, x, y, w, material, angle = 0, lamp = [1900, -300]) {
  const h = TOWER.cup;
  scaled(ctx, x, y - h / 2, 1, (c) => {
    part(c, [[-w * 0.5, h / 2], [w * 0.5, h / 2], [w * 0.4, -h / 2], [-w * 0.4, -h / 2]], material, [lamp[0] - x, lamp[1] - y], { edge: 0.06, wrap: 0.5 });
    part(c, plank(-w * 0.53, h / 2 - 15, w * 1.06, 15, 6), material, [lamp[0] - x, lamp[1] - y], { edge: 0.2 });
  }, angle);
}
/** The toddler in the tiny yellow coat, seen from behind. x, y = floor, h = height in px. hands = [[x, y], [x, y]] in units of 100 = h */
export function toddler(ctx, x, y, h, { hands = [[-26, -44], [26, -44]], lean = 0, t = 0, lamp = [1900, -300], hop = 0 } = {}) {
  shade(ctx, oval([x, y + 3], 0.3 * h, 0.045 * h), [x, y - 10], [x, y + 0.05 * h], '#4b4590', 0.6);
  scaled(ctx, x, y - hop * h, h / 100, (c) => {
    const near = [(lamp[0] - x) / (h / 100), (lamp[1] - y) / (h / 100)];
    const coat = YOURS.sleeve;
    for (const side of [-1, 1]) {
      part(c, capsule([side * 8, -20], [side * 9, -5], 6.4, 6), matter('#5a5aa0', '#d8d4ff', '#2c2a66'), near);
      part(c, oval([side * 9.6, -3], 7.4, 4.2, 0, 26), LIGHT.dark, near, { edge: 0.16 });
    }
    hands.forEach(([hx, hy], i) => {
      const side = i ? 1 : -1;
      part(c, oval([hx, hy], 4, undefined, 0, 22), YOURS.skin, near, { edge: 0.12 });
      part(c, limb(spline([[side * 11, -50], [mix(side * 13, hx, 0.5) + side * 3, mix(-46, hy, 0.5) + 2], [hx * 0.94, hy + 1.6 * Math.sign(-50 - hy) * -1]], 12), [6.8, 6, 5], 30), coat, near, { edge: 0.1 });
    });
    part(c, even([[-11, -56], [11, -56], [18, -40], [24, -17, 1], [0, -13.5], [-24, -17, 1], [-18, -40]], 80, 0.5), coat, near, { edge: 0.05, wrap: 0.5 });
    form(c, [[-0.5, -54], [0.6, -54], [0.8, -14], [-0.4, -14]], rgba('#874713', 0.55));
    part(c, even([[-14, -57], [0, -51], [14, -57], [10, -63], [-10, -63]], 50, 0.6), coat, near, { edge: 0.12 });
    // the head is large and round, a tuft of hair stands up
    const nod = 0.05 * Math.sin(t * 2.2);
    part(c, put(oval([0, 0], 18.5, 18, 0, 60), [0, -77], nod), YOURS.skin, near, { edge: 0.06 });
    part(c, put(even([[-19.4, 5], [-19.5, -7], [-10, -19.5], [4, -20.5], [16, -13], [19.6, 3], [15, 11.5], [0, 13.5], [-14, 12]], 70, 0.5), [0, -77], nod), matter('#2a1f56', '#a07ab0', '#120e34', '#ffd9a0'), near, { edge: 0.05, wrap: 0.4 });
    part(c, put(limb(spline([[1, -19], [4, -26], [10, -27]], 8), [2.4, 1.8, 0.5], 14), [0, -77], nod), matter('#2a1f56', '#a07ab0', '#120e34'), near);
  }, lean);
}
const tumbles = (s) => [s.w('toddler') + 0.45, s.w('clumsy') + 0.02];
/** The fallen towers stay on the wall as pale prints: [x of the foot, height in cups, way they lean, size] */
const PRINTS = [[180, 7, -0.5, 1.15], [372, 4, 0.6, 1.3], [560, 9, 0.35, 0.95], [742, 5, -0.8, 1.2], [1250, 8, 0.7, 1.05], [1430, 5, -0.4, 1.3], [1610, 9, -0.55, 0.92], [1790, 6, 0.8, 1.2], [1000, 6, -0.6, 1.5], [860, 8, 0.75, 1.25]];
function towerPrint(ctx, [x, count, lean, size], a, i) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  for (let n = 0; n < count; n++) {
    const bent = lean * (n / 7) ** 2 * 1.4;
    const [cx, cy] = [x + lean * 7 * n ** 1.75 * size, NURSERY.floor - 24 - n * 82 * size * Math.cos(bent)];
    const w = (124 - n * 7) * size;
    form(ctx, put([[-w * 0.5, 0], [w * 0.5, 0], [w * 0.4, -80 * size], [-w * 0.4, -80 * size]], [cx, cy], bent), i % 2 ? '#a99dd2' : '#9b8fca', sh(cx, cy, cx, cy - 80 * size, '#d6caea', 0.6));
  }
  ctx.restore();
}
function toddlerPhase(ctx, t, s) {
  const { floor } = NURSERY;
  lay(ctx, nursery());
  const [one, two] = tumbles(s);
  const endless = s.w('endless');
  PRINTS.forEach((print, i) => {
    const start = i < 4 ? s.a - 0.4 + i * 0.1 : i < 8 ? endless - 0.1 + (i - 4) * 0.14 : i === 8 ? one + 0.5 : two + 0.5;
    towerPrint(ctx, print, 0.72 * at0(t, start, 0.4), i);
  });
  form(ctx, plank(-120, floor - 24, W + 240, 26), '#fbf2ea');
  form(ctx, plank(-120, floor, W + 240, 400), '#cda891', sh(1500, floor, 900, 1140, '#fff0d2', 0.8), sh(-100, 1000, 700, 960, '#7f6aa8', 0.6));
  form(ctx, [[1120, floor], [1720, floor], [1500, 1110], [640, 1110]], null, sh(1500, floor, 900, 1100, '#fff8e4', 0.75));
  // three towers after each other. Two of them fall
  const tower = t < one + 0.62 ? 0 : t < two + 0.62 ? 1 : 2;
  const falls = [one, two, 1e6][tower];
  const built = [-10, one + 0.62, two + 0.66][tower];
  const lamp = [1900, -300];
  const top = tower === 2 ? 7 : TOWER.count;
  const reachY = NURSERY.floor - top * TOWER.cup * 0.92;
  for (let i = 0; i < top; i++) {
    const arrive = built + 0.085 * i;
    const come = lin(arrive, arrive + 0.13, t);
    if (come <= 0) continue;
    const [x, y, w] = cupSpot(i, tower);
    const since = Math.max(0, t - falls - 0.03 * (top - i));
    const way = tower ? -1 : 1;
    const angle = way * Math.min(since * (2 + i * 0.7), 1.5 + i * 0.9);
    const down = Math.min(floor, y + 1500 * since * since * (0.4 + i * 0.1));
    const side = way * i * 74 * Math.min(since * 2.6, 1.3 + 0.1 * i);
    const fade = 1 - lin(0.42, 0.6, since);
    if (fade <= 0) continue;
    ctx.save();
    ctx.globalAlpha *= fade;
    stackCup(ctx, x + side + 60 * (1 - come), mix(y - 120, down, come), w, CUPS[i % 4], since > 0 ? angle : 0.03 * Math.sin(t * 3 + i) * (i / 6), lamp);
    ctx.restore();
  }
  // the yellow ball on top
  const [bx, by] = cupSpot(top, tower);
  const since = Math.max(0, t - falls);
  const ballIn = lin(built + 0.62, built + 0.8, t);
  if (ballIn > 0 && since < 0.7) {
    const fall = Math.min(floor - 36, by - 36 + 1500 * since * since);
    ball(ctx, bx + (tower ? -1 : 1) * 620 * since, mix(by - 200, fall, ballIn), 40, since * 6);
  }
  // it stands on tiptoe, claps, and has only one word for all of this
  const word = s.w('words') - 0.06;
  const proud = at0(t, two + 1.5, 0.3);
  const tall = 470;
  const [x, y] = [mix(700, 730, proud), floor + 74];
  const reach = [((TOWER.x - 60 - x) / tall) * 100, -((y - Math.max(reachY + 60, y - 0.98 * tall)) / tall) * 100];
  const fright = Math.max(Math.sin(Math.PI * lin(one, one + 0.6, t)), Math.sin(Math.PI * lin(two, two + 0.6, t)));
  const shout = Math.sin(Math.PI * lin(word, word + 0.5, t));
  toddler(ctx, x - 16 * fright, y, tall, { t, lean: 0.05 - 0.12 * fright, hop: 0.07 * Math.abs(shout), hands: [[mix(mix(-22, -30, fright), -34, proud), mix(mix(-38, -82, fright), -96 + 4 * Math.sin(t * 16), proud)], [mix(mix(reach[0] * 0.62, 32, fright), 34, proud), mix(mix(-78, -86, fright), -96 - 4 * Math.sin(t * 16), proud)]] });
  if (t > word) {
    const loud = bk(lin(word, word + 0.24, t));
    scaled(ctx, 400, 372, Math.max(0.02, loud), (c) => { label(c, 'BA!', 6, 82, { size: 330, align: 'center', color: '#fff6e4' }); label(c, 'BA!', 0, 74, { size: 330, align: 'center', color: '#4a3a8c' }); }, -0.07);
  }
}
/** The yellow ball */
function ball(ctx, x, y, r, turn = 0) {
  part(ctx, oval([x, y], r, undefined, 0, 60), matter('#f0b83e', '#fff2b4', '#a0643e', '#fffde8'), [1900, -300], { edge: 0.08, wrap: 0.5 });
  ctx.save();
  ctx.beginPath();
  trace(ctx, oval([x, y], r));
  ctx.clip();
  form(ctx, put(oval([0, -1.05 * r], 1.1 * r, 0.62 * r), [x, y], turn), rgba('#ffffff', 0.4));
  ctx.restore();
}
const lemonToBall = roundJoin(crept(0.035, (t, s) => { const { falls } = giving(s); return [DAMP[0] - 6, DAMP[1] + 22 + 6 + 26 + 118 * lin(falls, falls + 0.26, t), 100, 0.86]; }), () => { const [x, y] = cupSpot(TOWER.count, 0); return [x, y - 36, 40, 1]; }, { m: [960, 520, 400], lead: 0.4, dur: 1.0, draw(ctx, [x, y, r], flat, v) {
  const pointed = 1 - s2(lin(0.3, 0.7, v));
  part(ctx, even([[x - r * (1 + 0.16 * pointed), y], [x - 0.68 * r, y - 0.72 * r], [x, y - r], [x + 0.68 * r, y - 0.72 * r], [x + r * (1 + 0.16 * pointed), y], [x + 0.68 * r, y + 0.72 * r], [x, y + r], [x - 0.68 * r, y + 0.72 * r]], 90, 0.55), matter('#f0b83e', '#fff2b4', '#a0643e', '#fffde8'), [x + 600, y - 900], { edge: 0.05, wrap: 0.5 });
} });

// ── 2.06: test 212 ──
const CHAIR = { x: 800, y: 540 };
const LINO = () => ground('floor under the high chair', spots(0.4, [1500, 80, 1300, 900, 0.56, 1.4]), DAYS, { grain: 0.24 });
const SPOON = [[-7, -100], [7, -100], [6, 20], [16, 44], [19, 72], [10, 98], [0, 104], [-10, 98], [-19, 72], [-16, 44], [-6, 20]];
/** A little spoon from above, size = px per 100 units, angle 0 = its bowl points down */
function babySpoon(ctx, x, y, size, angle, material = LIGHT.steel, lift = 0) {
  const lamp = [1900, -400];
  form(ctx, put(SPOON, [x - 12 - 60 * lift, y + 14 + 80 * lift], angle, size / 100), rgba('#4b4590', mix(0.4, 0.2, clamp(lift))));
  part(ctx, put(SPOON, [x, y], angle, size / 100), material, lamp, { edge: 0.12 });
  part(ctx, put(oval([0, 72], 13, 23, 0, 26), [x, y], angle, size / 100), material, [2 * x - lamp[0], 2 * y - lamp[1]], { edge: 0.12 });
}
const RAYS = Array.from({ length: 15 }, (_, i) => ({ angle: -0.42 + (i + 1) * ((2 * Math.PI) / 16), far: 372 + 46 * Math.sin(i * 2.4) }));
const THROW = { from: [CHAIR.x + 150, CHAIR.y - 40], to: [1500, 655] };
const flying = (s) => [s.w('threw') - 0.05, s.w('experiment') + 0.02];
function test212(ctx, t, s) {
  lay(ctx, LINO());
  const creep = 1 + 0.025 * lin(s.a, s.b, t);
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(creep, creep);
  ctx.rotate(0.02 * lin(s.a, s.b, t));
  ctx.translate(-960, -540);
  for (let i = -3; i < 13; i++) { form(ctx, plank(-200, i * 150 - 40, 2400, 4), rgba('#7d70b4', 0.22)); form(ctx, plank(i * 190 - 60, -200, 4, 1500), rgba('#7d70b4', 0.22)); }
  // the spoons lie round the chair like the rays of a star, each with its number
  RAYS.forEach(({ angle, far }, i) => {
    const [x, y] = [CHAIR.x + Math.cos(angle) * far, CHAIR.y + Math.sin(angle) * far * 0.98];
    const come = at0(t, s.a - 0.5 + 0.03 * i, 0.2);
    babySpoon(ctx, x, y, 92, angle - Math.PI / 2 + 0.2 * Math.sin(i * 5), i % 4 ? LIGHT.steel : GOLD);
    const [cx, cy] = [CHAIR.x + Math.cos(angle) * (far + 142), CHAIR.y + Math.sin(angle) * (far + 122)];
    if (cy > 70 && cy < 850 && cx > 60) numberCard(ctx, cx, cy, 92, String(197 + i), 0.12 * Math.sin(i * 3), come);
  });
  // the chair, the tray, and who sits in it
  shade(ctx, oval([CHAIR.x - 40, CHAIR.y + 60], 300, 290), [CHAIR.x, CHAIR.y], [CHAIR.x - 330, CHAIR.y + 330], '#4b4590', 0.7);
  for (const [lx, ly] of [[-196, -180], [196, -180], [-196, 200], [196, 200]]) part(ctx, capsule([CHAIR.x + lx * 0.6, CHAIR.y + ly * 0.6], [CHAIR.x + lx, CHAIR.y + ly], 20, 17), LIGHT.wood, [1900, -400]);
  part(ctx, plank(CHAIR.x - 150, CHAIR.y - 150, 270, 300, 70), LIGHT.wood, [1900, -400], { edge: 0.04 });
  const [go, land] = flying(s);
  const swing = s2(lin(go - 0.42, go - 0.1, t)) * -1 + 2.1 * xo(lin(go - 0.1, go + 0.14, t)) - 0.6 * s2(lin(go + 0.3, go + 0.8, t));
  const [bx, by] = [CHAIR.x - 34, CHAIR.y + 6];
  const lamp = [1900, -400];
  const throwing = [bx + 172 + 34 * swing, by - 64 + 40 * -swing];
  part(ctx, even([[CHAIR.x + 60, CHAIR.y - 210], [CHAIR.x + 176, CHAIR.y - 170], [CHAIR.x + 212, CHAIR.y], [CHAIR.x + 176, CHAIR.y + 170], [CHAIR.x + 60, CHAIR.y + 210], [CHAIR.x + 34, CHAIR.y + 120], [CHAIR.x + 48, CHAIR.y], [CHAIR.x + 34, CHAIR.y - 120]], 90, 0.5), LIGHT.cream, lamp, { edge: 0.03, wrap: 0.5 }); // the tray
  part(ctx, oval([CHAIR.x + 132, CHAIR.y + 92], 48, undefined, 0, 40), LIGHT.lilac, lamp, { edge: 0.06 });
  part(ctx, oval([CHAIR.x + 132, CHAIR.y + 92], 36, undefined, 0, 40), matter('#e9b04a', '#fff0b0', '#96603e'), [0, 1500], { edge: 0.06 });
  // coat, arms, hair from above
  part(ctx, even([[bx - 74, by], [bx - 46, by - 118], [bx + 20, by - 132], [bx + 62, by - 70], [bx + 70, by], [bx + 62, by + 70], [bx + 20, by + 132], [bx - 46, by + 118]], 90, 0.5), YOURS.sleeve, lamp, { edge: 0.05, wrap: 0.5 });
  for (const [from, to] of [[[bx + 14, by - 104], throwing], [[bx + 14, by + 104], [bx + 150, by + 62 + 6 * Math.sin(t * 5)]]]) {
    part(ctx, oval(to, 23, undefined, 0, 30), YOURS.skin, lamp, { edge: 0.1 });
    part(ctx, limb(spline([from, [(from[0] + to[0]) / 2 + 6, (from[1] + to[1]) / 2 + (to[1] < by ? -16 : 16)], [to[0] - 14, to[1]]], 14), [36, 32, 27], 40), YOURS.sleeve, lamp, { edge: 0.08 });
  }
  part(ctx, oval([bx - 2, by], 88, 84, 0, 70), matter('#2a1f56', '#b48ab8', '#120e34', '#ffe0b0'), lamp, { edge: 0.04, wrap: 0.45 });
  for (let i = 0; i < 3; i++) form(ctx, limb(spline(Array.from({ length: 7 }, (_, n) => { const a = n * 0.7 + i * 2.1; return [bx - 14 + (10 + n * 9) * Math.cos(a), by + (10 + n * 9) * Math.sin(a)]; }), 20), [1, 3, 1], 30), rgba('#c9a0cc', 0.4)); // the whorl
  // spoon 212
  const u = lin(go, land, t);
  if (u <= 0) babySpoon(ctx, throwing[0] + 12, throwing[1] - 12, 96, -2.2 + 0.4 * swing, GOLD);
  else {
    const [x, y] = [mix(THROW.from[0], THROW.to[0], u), mix(THROW.from[1], THROW.to[1], u) - 60 * Math.sin(Math.PI * u)];
    const high = Math.sin(Math.PI * u);
    if (t < s.b - 0.419) babySpoon(ctx, x, y, mix(96, 150, u) * (1 + 0.95 * high), -Math.PI / 2 + 0.24 - 4 * Math.PI * (1 - u), GOLD, high); // then it flies on into 2.07
    const knock = at0(t, land, 0.2);
    if (knock > 0) numberCard(ctx, 1560, 300, 470, 'TEST 212', -0.05, bk(lin(land, land + 0.3, t)));
  }
  ctx.restore();
}
function numberCard(ctx, x, y, w, text, angle, come) {
  if (come <= 0) return;
  scaled(ctx, x, y, Math.max(0.02, mix(0.6, 1, come)), (c) => {
    c.globalAlpha *= clamp(come * 2);
    const h = w * (w > 200 ? 0.36 : 0.56);
    form(c, plank(-w / 2 - 6, -h / 2 + 9, w, h, 4), rgba('#4b4590', 0.38));
    part(c, plank(-w / 2, -h / 2, w, h, 4), LIGHT.cream, [900, -900], { edge: 0.03 });
    label(c, text, 0, h * 0.24, { size: h * 0.74, align: 'center', color: '#3a2f78' });
  }, angle);
}

// ── 2.07: no toddler phase ──
const SHOES = [1430, 862];
const FOOT = { x: 560, y: 872, h: 5200 };
const hallway = () => ground('hallway', spots(0.3, [1500, 260, 1000, 700, 0.66, 1.4]), DAYS, { grain: 0.24 });
function tinyShoes(ctx, [x, y], w) {
  for (const [dx, dy, turn] of [[-0.42, -0.1, 0.06], [0.42, 0.04, -0.1]]) {
    const k = w / 100;
    shade(ctx, oval([x + dx * w - 0.1 * w, y + dy * w + 0.02 * w], 0.5 * w, 0.09 * w), [x, y - 10], [x, y + 0.1 * w], '#4b4590', 0.7);
    scaled(ctx, x + dx * w, y + dy * w, k, (c) => {
      const lamp = [600, -700];
      const boot = [[-39, -8], [-41, -32], [-37, -62], [-31, -68], [-6, -68], [-1, -62], [3, -46], [22, -40], [40, -31], [49, -18], [47, -8]];
      part(c, even(boot, 90, 0.5), YOURS.sleeve, lamp, { edge: 0.07, wrap: 0.5 });
      part(c, oval([-18, -67], 17, 5, 0, 30), LIGHT.dark, lamp, { edge: 0.1 }); // empty, nobody is in it
      c.save();
      c.beginPath();
      trace(c, even(boot, 90, 0.5));
      c.clip();
      part(c, oval([46, -10], 24, 25, 0, 40), LIGHT.lilac, lamp, { edge: 0.08 }); // the cap at the toes
      c.restore();
      part(c, plank(-43, -11, 94, 12, 6), LIGHT.dark, lamp, { edge: 0.14 });
      for (let i = 0; i < 3; i++) form(c, capsule([-8 + i * 7, -57 + i * 9], [6 + i * 7, -50 + i * 6], 2.4), '#fff6e4');
      for (const [sx, sy, long] of [[-30, -26, 15], [-10, -20, 11], [36, -20, 8]]) form(c, capsule([sx, sy], [sx + long, sy - 5], 1.3), rgba('#7a3f2a', 0.85)); // scuffs of a thousand falls
      form(c, limb(spline([[-38, -50], [-50, -58], [-46, -70], [-36, -64]], 10), [2.2, 2.2, 2], 18), '#d9902c');
    }, turn);
  }
}
/** He looks to the left, so that he sits on the right side of the table afterwards: the whole hallway is drawn the other way round */
function noToddlerPhase(ctx, t, s) {
  ctx.save();
  ctx.translate(W, 0);
  ctx.scale(-1, 1);
  hall(ctx, t, s);
  ctx.restore();
}
function hall(ctx, t, s) {
  lay(ctx, hallway());
  form(ctx, plank(-120, 780, W + 240, 420), '#b7a9d6', sh(1500, 780, 800, 1110, '#fff2dc', 0.85), sh(-100, 1000, 700, 960, '#7f72b4', 0.6));
  form(ctx, plank(-120, 756, W + 240, 26), '#f6eee8');
  // the door he came through is far too large for the shoes, too
  part(ctx, plank(1500, 90, 330, 668, 4), LIGHT.lilac, [900, -200], { edge: 0.02 });
  form(ctx, plank(1524, 114, 282, 644), '#fff6e2', orb(1665, 380, 460, '#ffffff', 0.7));
  form(ctx, [[1524, 780], [1806, 780], [1500, 1100], [820, 1100]], null, sh(1660, 780, 1000, 1090, '#fffaf0', 0.8));
  // his foot: larger than the picture, blank, without a scratch
  const lamp = [1750, 200];
  shade(ctx, oval([FOOT.x + 210, FOOT.y + 26], 760, 70), [FOOT.x, FOOT.y - 20], [FOOT.x, FOOT.y + 100], '#3c3680', 0.75);
  robotS(ctx, FOOT.x, FOOT.y, FOOT.h, { who: SHELL.day, lamp, mind: 1 });
  // factory new: a sole, the joint over the toes, seams and screws, and nothing that ever scraped along a floor
  const groove = (points, w = 5) => { form(ctx, limb(spline(points.map(([x, y]) => [x + 5, y + 3]), 24), [w * 0.6, w * 0.6, w * 0.6], 40), '#fffaf0'); form(ctx, limb(spline(points, 24), [w, w, w], 40), '#8078a0'); };
  part(ctx, plank(326, 850, 694, 30, 12), SHELL.day.joint, lamp, { edge: 0.16 });
  for (let i = 0; i < 16; i++) form(ctx, plank(348 + i * 41, 864, 20, 16, 3), '#171842');
  groove([[870, 676], [828, 752], [806, 848]], 9);
  groove([[908, 696], [864, 768], [842, 848]]);
  groove([[356, 790], [520, 776], [806, 800]]);
  for (const [x, y] of [[392, 820], [560, 812], [730, 824]]) { part(ctx, oval([x, y], 15), SHELL.day.joint, lamp, { edge: 0.14 }); form(ctx, put(plank(-10, -2, 20, 4), [x, y], x), '#c9c6ee'); }
  const glint = lin(s.w('never') - 0.45, s.w('never') + 0.35, t); // a glint runs over the shell
  if (glint > 0 && glint < 1) {
    const gx = mix(300, 1180, glint);
    halo(ctx, gx, 690 + 60 * glint, 190, '#ffffff', 0.85 * Math.sin(Math.PI * glint), { grain: 0.2 });
  }
  tinyShoes(ctx, SHOES, 150);
  if (t > s.a + 0.579) babySpoon(ctx, 1150, 990, 74, 1.3, GOLD); // the spoon came along
}
/** The spoon flies out of the picture and lands beside the little shoes */
const spoonToShoes = {
  k: 'fn', lead: 0.42, dur: 1.0,
  fn(ctx, u, before, after) {
    flight(ctx, u, before, after, {
      swap: 0.16, a: [1509.9, 667.5, 136.9], b: [W - 1150, 990, 74 / 1.12], m: [960, 540, 420], edge: (r) => oval([0, 0], r * 1.1, r * 0.62, 0, 70),
      carrier(c, [x, y, r], v) {
        const angle = mix(-Math.PI / 2 + 0.2576, -1.3 + 2 * Math.PI, s2(v));
        const lift = 0.5 * Math.sin(Math.PI * v);
        if (v < 0.5) babySpoon(c, x, y, r * 1.12, angle, GOLD, lift);
        else { // 2.07 has its light from the other side
          c.save();
          c.translate(W, 0);
          c.scale(-1, 1);
          babySpoon(c, W - x, y, r * 1.12, -angle, GOLD, lift);
          c.restore();
        }
      },
    });
  },
};
/** Where his foot is, for the way up along his leg */
export const FOOT_SPOT = [W - FOOT.x - 200, FOOT.y - 210, 360];
/** The camera goes over the last cup, and we look down on the head in the high chair */
const ballToHead = roundJoin((t, s) => { void s; const [x, y] = cupSpot(7, 2); return [x, y - 36, 40, 1]; }, () => [CHAIR.x - 36, CHAIR.y + 6, 86, 1], { m: [960, 540, 420], lead: 0.45, dur: 1.0, draw(ctx, [x, y, r], flat, v) {
  const hair = s2(lin(0.42, 0.66, v));
  part(ctx, oval([x, y], r, undefined, 0, 80), hair > 0.5 ? matter('#2a1f56', '#b48ab8', '#120e34', '#ffe0b0') : matter('#f0b83e', '#fff2b4', '#a0643e', '#fffde8'), [x + 700, y - 800], { edge: 0.05, wrap: 0.5 });
} });

export const body = (onwards) => [
  { id: '2.01', pre: 1.6, draw: inTheTram, out: loopToRim },
  { id: '2.03', draw: creeping(0.035, wetGlass), out: dropToSpot },
  { id: '2.04', draw: creeping(0.035, paperBag), out: lemonToBall },
  { id: '2.05', draw: toddlerPhase, out: ballToHead },
  { id: '2.06', draw: test212, out: spoonToShoes },
  { id: '2.07', draw: noToddlerPhase, out: onwards },
];
