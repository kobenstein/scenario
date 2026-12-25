// 2.04 · The medicine stands behind glass in a cabinet on the wall, like the fire extinguisher in the corridor. Three white coats stand before it with their hands in their pockets.
import {
  at as rises, canvas, circlePts, clamp, dress, form, H, halo, limb, lin, memo, mix, orb, P, rgba, s2, scaled, sh, trace, type, W,
} from '../../../../bausatz/index.mjs';
import { mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { ampoule } from './ampoule.mjs';
import { eye } from './eye.mjs';
import { turbine } from './machine.mjs';
import { smooth, through, timesOf } from './passage.mjs';
import { ampouleInCrowd, crowdPicture } from './s2_crowd.mjs';
import { whiteCoat } from './s2_whitecoat.mjs';
import { clipped, longShadow } from './s3_teile.mjs';

const F = 1500;
/** The cabinet: middle of its opening and half its size in metres, the wall is the plane z = 0 */
const CABINET = { x: 0, y: 2.06, half: [1.08, 1.42] };
const TALL = 2.36; // the ampoule in it, taller than the people before it
const FOOT = CABINET.y - CABINET.half[1] + 0.1;
const MIRROR = { x: 0.3, y: 0.66, r: 0.68 }; // the machine in its glass, metres from the middle of the cabinet

/** When what happens in 2.04 */
export function cabinetPlan(s) {
  const row = s.id === '2.04' ? s : timesOf(s, '2.04', '2.05');
  return { a: row.a, shut: row.a + 0.32, back: row.a + 0.3, wide: row.a + 1.55, fda: row.w('FDA'), decide: row.w('decide'), reach: row.w('doctors') - 0.12, pocket: row.w('use it') + 0.12, mirror: row.w('use it') + 0.12, end: row.b };
}

/** Close to the glass, then back until we stand behind the three */
function camera(t, p) {
  const u = smooth(p.back, p.wide, t);
  const d = Math.exp(mix(Math.log(4.05), Math.log(6.3), u)) - 0.14 * s2(lin(p.wide, p.end + 0.5, t));
  return eye({ at: [mix(CABINET.x, 0.12, u) + 0.03 * Math.sin(0.6 * t), mix(CABINET.y - 0.1, 1.62, u), -d], f: F, cy: mix(560, 528, u) });
}
/** The ampoule in its cabinet on the screen */
function inside(see) {
  const [x, y, k] = see([CABINET.x, FOOT + TALL / 2, 0.12]);
  return { x, y, h: TALL * k };
}
/** Where the machine is mirrored in the glass at time t: { x, y, r } on the screen */
export function mirroredAt(t, s) {
  const see = camera(t, cabinetPlan(s));
  const [x, y, k] = see([CABINET.x + MIRROR.x, CABINET.y + MIRROR.y, 0]);
  return { x, y, r: MIRROR.r * k };
}

/** Draws on the wall in centimetres, zero in the middle of the cabinet, y down */
const onWall = (ctx, see, draw, z = 0) => {
  const [x, y, k] = see([CABINET.x, CABINET.y, z]);
  scaled(ctx, x, y, k / 100, draw);
};
const [HW, HH] = CABINET.half.map((value) => value * 100);

/** Steel frame of the door as one path with its window cut out */
const frame = (out, inner) => (c) => {
  c.roundRect(-HW - out, -HH - out, 2 * (HW + out), 2 * (HH + out), 9 + out * 0.4);
  const [x, y, w, h] = [HW - inner, HH - inner, 2 * (HW - inner), 2 * (HH - inner)];
  c.moveTo(-x, -y);
  c.lineTo(-x, -y + h);
  c.lineTo(-x + w, -y + h);
  c.lineTo(-x + w, -y);
  c.closePath();
};

/** The door while it closes, open 0..1: 1 = it stands out towards us, hinged on the left. We see its glass and its steel frame */
function door(ctx, see, open) {
  const angle = open * 1.9;
  const wide = 2 * CABINET.half[0];
  const at = (u, v) => see([CABINET.x - CABINET.half[0] + u * wide * Math.cos(angle), CABINET.y + v * CABINET.half[1], -0.06 - u * wide * Math.sin(angle)]);
  const quad = (u0, u1, v0, v1) => [at(u0, v1), at(u1, v1), at(u1, v0), at(u0, v0)];
  const e = 0.055;
  const [left, right] = [at(0, 0), at(1, 0)];
  form(ctx, quad(e, 1 - e, -0.955, 0.955), rgba('#cfe9ff', 0.1), sh(right[0], 0, mix(right[0], left[0], 0.7), 0, '#dff4ff', 0.28));
  const [outer, hole] = [quad(0, 1, -1, 1), quad(e, 1 - e, -0.955, 0.955).reverse()];
  form(ctx, (c) => { trace(c, outer); trace(c, hole); }, '#9d95e0', sh(right[0], 0, mix(right[0], left[0], 0.5), 0, '#fff3d8', 0.8), sh(left[0], 0, mix(left[0], right[0], 0.4), 0, '#3f3790', 0.8));
}

/** The cabinet on the wall and what stands in it */
function cabinet(ctx, see, t) {
  const lamp = inside(see);
  onWall(ctx, see, (c) => {
    form(c, (q) => q.roundRect(-HW - 22, -HH - 8, 2 * HW + 56, 2 * HH + 42, 14), rgba('#100b38', 0.55)); // its shadow on the wall
    form(c, (q) => q.roundRect(-HW - 20, -HH - 20, 2 * HW + 40, 2 * HH + 40, 13), '#6f66bd', sh(HW + 24, HH + 20, -HW * 0.2, 0, '#2a2270', 0.9), sh(0, -HH - 24, 0, -HH - 6, '#d9d2ff', 0.9));
    form(c, (q) => q.rect(-HW, -HH, 2 * HW, 2 * HH), '#3a1c4e', orb(0, 30, 190, '#b8653f', 0.75), sh(0, -HH, 0, -HH + 90, '#1a0d38', 0.95), sh(-HW, 0, -HW + 55, 0, '#1a0d38', 0.9), sh(HW, 0, HW - 40, 0, '#1a0d38', 0.75),
      (q) => form(q, (o) => o.rect(-HW, HH - 13, 2 * HW, 30), '#c98a5e', sh(0, HH, 0, HH - 12, '#5a2c4c', 0.7), sh(-HW, 0, -20, 0, '#4a2350', 0.8), sh(HW, 0, 40, 0, '#4a2350', 0.7)));
    form(c, (q) => q.ellipse(0, HH - 9, 70, 6, 0, 0, 7), rgba('#4a2350', 0.7));
  });
  halo(ctx, lamp.x, lamp.y, lamp.h * 1.3, '#e8805a', 0.55, { grain: 0.3 });
  ampoule(ctx, lamp.x, lamp.y, lamp.h, t, { glow: 1, shine: 0.55 });
}

const mirror = () => memo('mirror of the cabinet', () => canvas(640, 640));
/** Glass, frame, lock and handle of the closed door, and the machine that shows in it (there 0..1) */
function closedDoor(ctx, see, t, there) {
  onWall(ctx, see, (c) => {
    clipped(c, (q) => q.rect(-HW, -HH, 2 * HW, 2 * HH), (q) => {
      if (there > 0) {
        const [picture, p] = mirror();
        p.reset();
        turbine(p, 320, 320, 290, { turn: -1.4 * t, blur: 0.6, lit: 1, glow: 0 });
        const size = (640 * MIRROR.r * 100) / 290;
        q.save();
        q.globalAlpha *= 0.8 * there;
        q.globalCompositeOperation = 'screen';
        q.drawImage(picture, 100 * MIRROR.x - size / 2, -100 * MIRROR.y - size / 2, size, size);
        q.restore();
      }
      const slide = 8 * Math.sin(0.5 * t);
      for (const [x, w, a] of [[-70, 34, 0.2], [-26, 12, 0.16], [66, 52, 0.13]]) form(q, [[x + slide + 90, -HH - 10], [x + slide + 90 + w, -HH - 10], [x + slide - 90 + w, HH + 10], [x + slide - 90, HH + 10]], rgba('#dff1ff', a));
    });
    form(c, frame(6, 9), '#a89fea', sh(HW + 8, HH, -HW * 0.4, -HH * 0.2, '#3f3790', 0.85), sh(0, -HH - 8, 0, -HH + 8, '#fbf6ff', 0.85), sh(-HW + 12, 0, -HW - 4, 0, '#ffd9a0', 0.55));
    for (const y of [-HH * 0.62, HH * 0.62]) form(c, (q) => q.roundRect(-HW - 14, y - 15, 13, 30, 4), '#5d54ad', sh(-HW - 14, 0, -HW - 4, 0, '#cfc8ff', 0.8));
    form(c, (q) => q.roundRect(HW - 19, -14, 14, 62, 7), '#2b2370', sh(HW - 20, 0, HW - 10, 0, '#d9d2ff', 0.7)); // handle
    form(c, circlePts(HW - 12, 66, 5.5, 20), '#e2b056', sh(HW - 6, 72, HW - 14, 62, '#7a4a2c', 0.8)); // lock
    form(c, circlePts(HW - 12, 66, 1.8, 12), '#3a1c3e');
  });
}

/** The corridor: wall, skirting, shining floor */
function corridor(ctx, see, warm) {
  const wall = see([0, 0, 0])[1];
  const [cx, cy, k] = see([CABINET.x, CABINET.y, 0]);
  const rail = see([0, 1.06, 0])[1];
  form(ctx, (c) => c.rect(-60, -60, W + 120, wall + 62), '#6c61bd', sh(-60, 0, 700, 300, '#1b1558', 0.96), sh(W + 60, 0, 1230, 300, '#1b1558', 0.96), sh(0, -60, 0, 260, '#1b1558', 0.7), orb(cx, cy, 3.9 * k, '#e59a77', 0.62 * warm));
  form(ctx, (c) => c.rect(-60, rail, W + 120, wall - rail + 2), '#463b97', sh(-60, 0, 800, 0, '#140f48', 0.95), sh(W + 60, 0, 1120, 0, '#140f48', 0.95), orb(cx, rail, 3.1 * k, '#c0745e', 0.55 * warm));
  form(ctx, (c) => c.rect(-60, rail - 0.045 * k, W + 120, 0.07 * k), '#8a7fd6', sh(-60, 0, 760, 0, '#2a2270', 0.9), sh(W + 60, 0, 1160, 0, '#2a2270', 0.9));
  form(ctx, (c) => c.rect(-60, wall - 0.14 * k, W + 120, 0.15 * k), '#231b62');
  form(ctx, (c) => c.rect(-60, wall, W + 120, H + 60 - wall), '#2c2473', sh(0, H + 60, 0, wall + 20, '#0d0a34', 0.95), sh(0, wall - 4, 0, wall + 60, '#6a4a7c', 0.6 * warm));
  for (let i = 0; i < 3; i++) halo(ctx, cx, wall + (0.16 + 0.3 * i) * k, (1.35 - 0.2 * i) * k, '#ff9f55', (0.6 - 0.16 * i) * warm, { flat: 0.3, grain: 0.7 }); // the cabinet mirrored in the polish
}

// ── the three ──
const COAT = ['#b1acdf', '#fff0cf', '#3f3788'];
const DOCTORS = [
  { x: -2.24, z: -1.8, high: 1.9, look: dress(COAT, 'light', { hair: '#43283a' }), hair: 'short', side: 1 },
  { x: -1.42, z: -1.2, high: 1.7, look: dress(COAT, 'brown', { hair: '#191338' }), hair: 'bob', side: 1 },
  { x: 1.72, z: -1.5, high: 1.8, look: dress(COAT, 'tan', { hair: '#2a1b3c' }), hair: 'curl', side: -1 },
];
/** One of them, 1000 units high, feet at 0. reach 0..1 = the left hand goes to the handle of the door, and thinks better of it */
function doctor(c, one, t, i, { look = one.look, turn = 0, reach = 0 } = {}) {
  const light = one.side > 0 ? { l: 0.1, r: 1 } : { l: 1, r: 0.1 };
  const left = reach > 0 ? { palm: [mix(-128, -404, reach), mix(-474, -694, reach)], bend: 1, how: { pose: mixPose(POSE.relaxed, POSE.reach, reach), side: 'left', yaw: mix(165, 172, reach), pitch: 0, roll: mix(-160, -82, reach) } } : 'pocket';
  whiteCoat(c, 0, 0, 1000, { t: t + i * 1.7, look, hair: one.hair, away: 1 - 0.3 * Math.abs(turn), turn, nod: 0.12, lean: 5 * Math.sin(t * 0.7 + i * 2), shade: 0.8, ...light, left });
}

/** The plate on the wall: whose decision, until when, which two answers */
function plateOnTheWall(ctx, see, t, p) {
  onWall(ctx, see, (c) => {
    c.translate(258, -80);
    form(c, (q) => q.roundRect(-86, -70, 184, 158, 7), rgba('#100b38', 0.5));
    form(c, (q) => q.roundRect(-91, -79, 182, 158, 7), '#8b84c4', sh(0, -81, 0, -71, '#ffffff', 0.8));
    form(c, (q) => q.roundRect(-87, -75, 174, 150, 5), P.cream, sh(110, 80, 0, 6, '#8f86c8', 0.85), sh(-100, 0, -30, 0, '#ffe2b4', 0.9));
    for (const [x, y] of [[-79, -67], [79, -67], [-79, 67], [79, 67]]) form(c, circlePts(x, y, 3, 14), '#6b62a8');
    const line = (text, y, size, start) => {
      const u = rises(t, start, 0.34);
      if (u > 0) type(c, text, 0, y + 5 * (1 - u), { size, font: 'sans', weight: 800, color: '#1a1f66', align: 'center', a: clamp(u * 1.4) });
    };
    line('FDA', -9, 72, p.fda);
    line('BY JUNE 28', 23, 25.5, p.fda + 0.16);
    form(c, (q) => q.rect(-62, 33, 124, 2.2), '#8f86c8');
    line('YES OR NO', 62, 27.5, p.decide);
  });
}

/** 2.04. open 0..1 = its door, for the way into the picture · dark 0..1 = no light yet, only the ampoule shines */
export function cabinetPicture(ctx, t, s, { open = 0, dark = 0 } = {}) {
  const p = cabinetPlan(s);
  const see = camera(t, p);
  corridor(ctx, see, 1);
  onWall(ctx, see, (c) => { // a small hammer on a chain, to break the glass
    c.translate(-150, -64);
    c.rotate(0.09 * Math.sin(1.9 * t) * Math.exp(-0.25 * Math.max(0, t - p.shut)));
    form(c, limb([[0, 0], [0, 34]], [1.2, 1.2]), '#e2b056');
    form(c, limb([[0, 34], [0, 92]], [3.4, 4.4]), '#c98a4c', sh(6, 0, 0, 0, '#4a2838', 0.8));
    form(c, (q) => q.roundRect(-17, 24, 34, 15, 4), '#dcaa58', sh(0, 40, 0, 26, '#6b3f3a', 0.8), sh(18, 0, 8, 0, '#fff0c8', 0.8));
  });
  cabinet(ctx, see, t);
  if (open > 0.001) door(ctx, see, open);
  else closedDoor(ctx, see, t, s2(lin(p.mirror, p.mirror + 0.5, t)));
  plateOnTheWall(ctx, see, t, p);
  const reach = smooth(p.reach, p.reach + 0.5, t) * (1 - smooth(p.pocket, p.pocket + 0.5, t));
  for (const [i, one] of DOCTORS.entries()) {
    const [x, y, k] = see([one.x, 0, one.z]);
    const [tx, ty] = see([one.x * 1.62, 0, one.z - 1.85]);
    longShadow(ctx, [x, y], [tx, ty], one.high * k, (c, look) => doctor(c, one, t, i, { look, reach: i === 2 ? reach : 0 }), { colour: '#0c0836', a: 0.72, wide: 1.25 });
  }
  const over = 1 - smooth(p.reach, p.reach + 0.4, t); // they look at each other, then at the one who dares
  for (const [i, one] of DOCTORS.entries()) {
    const [x, y, k] = see([one.x, 0, one.z]);
    const turn = [smooth(p.decide, p.decide + 0.4, t) * over, -smooth(p.decide + 0.35, p.decide + 0.75, t) * over + 0.7 * (1 - over) * (1 - smooth(p.pocket + 0.3, p.pocket + 0.7, t)), 0][i];
    scaled(ctx, x, y, (one.high * k) / 1000, (c) => doctor(c, one, t, i, { turn, reach: i === 2 ? reach : 0 }));
  }
  if (dark > 0) {
    const lamp = inside(see);
    form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), rgba('#0b0c36', dark));
    halo(ctx, lamp.x, lamp.y + lamp.h / 2, 0.8 * lamp.h, '#e8805a', 0.8 * dark, { flat: 0.2 });
    ampoule(ctx, lamp.x, lamp.y, lamp.h, t, { glow: 1, shine: 0.55 + 0.2 * dark });
    if (open > 0.001) door(ctx, see, open);
  }
}

/** 2.03 → 2.04: we go up to the ampoule, the crowd goes out, light comes on in a corridor, and a glass door closes before it */
export const glassCloses = {
  k: 'fn',
  lead: 0.1,
  dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const from = ampouleInCrowd(t, s);
    const to = inside(camera(t, cabinetPlan(s)));
    const near = smooth(0, 0.5, u);
    const now = { x: mix(from.x, to.x, near), y: mix(from.y, to.y, near), r: Math.exp(mix(Math.log(from.h), Math.log(to.h), near)) };
    if (u < 0.36) through(ctx, { x: from.x, y: from.y, r: from.h }, now, (c) => crowdPicture(c, t, s, { dark: smooth(0.02, 0.35, u) }));
    else through(ctx, { x: to.x, y: to.y, r: to.h }, now, (c) => cabinetPicture(c, t, s, { open: 1 - smooth(0.42, 0.98, u), dark: 1 - smooth(0.36, 0.72, u) }));
    return undefined;
  },
};
