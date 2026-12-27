// 2.04 · The medicine stands behind glass in a cabinet on the wall, like the fire extinguisher in the corridor. Three white coats stand before it with their hands in their pockets.
import {
  at as rises, canvas, circlePts, clamp, dress, form, H, halo, limb, lin, memo, mix, orb, P, rgba, rrPts, s2, scaled, sh, trace, type, W,
} from '../../../../bausatz/index.mjs';
import { ampoule } from './ampoule.mjs';
import { eye } from './eye.mjs';
import { turbine } from './machine.mjs';
import { smooth, timesOf, zoomBetween } from './passage.mjs';
import { ampouleInCrowd, crowdPicture } from './s2_crowd.mjs';
import { whiteCoat } from './s2_whitecoat.mjs';
import { clipped, longShadow } from './s3_teile.mjs';

const F = 1500;
/** The cabinet: middle of its opening and half its size in metres, the wall is the plane z = 0 */
const CABINET = { x: 0, y: 2.06, half: [1.08, 1.42] };
const HW_CM = 100 * CABINET.half[0];
const TALL = 2.36; // the ampoule in it, taller than the people before it
const FOOT = CABINET.y - CABINET.half[1] + 0.1;
const MIRROR = { x: 0.3, y: 0.66, r: 0.68 }; // the machine in its glass, metres from the middle of the cabinet
const HANDLE = { x: HW_CM - 19, y: 36, wide: 14, high: 62 }; // centimetres from the middle of the shut door, as high as a hand

/** When what happens in 2.04 */
export function cabinetPlan(s) {
  const row = s.id === '2.04' ? s : timesOf(s, '2.04', '2.05');
  return { a: row.a, shut: row.a + 0.32, back: row.a + 0.3, wide: row.a + 1.55, fda: row.w('FDA'), decide: row.w('decide'), reach: row.w('doctors') - 0.12, pocket: row.w('use it') + 0.12, mirror: row.w('can') - 0.36, end: row.b };
}

/** Close to the glass, then back until we stand behind the three. share = part of its distance from the wall (we come backwards through the opening), side = metres to the right along the wall */
function camera(t, p, { share = 1, side = 0 } = {}) {
  const u = smooth(p.back, p.wide, t);
  const d = share * (Math.exp(mix(Math.log(4.05), Math.log(6.3), u)) - 0.14 * s2(lin(p.wide, p.end + 0.5, t)));
  return eye({ at: [mix(CABINET.x, 0.12, u) + 0.03 * Math.sin(0.6 * t) + side, mix(CABINET.y - 0.1, 1.62, u), -d], f: F, cy: mix(560, 528, u) });
}
/** The ampoule in its cabinet on the screen */
function inside(see) {
  const [x, y, k] = see([CABINET.x, FOOT + TALL / 2, 0.12]);
  return { x, y, h: TALL * k };
}

/** Draws on the wall in centimetres, zero in the middle of the cabinet, y down */
const onWall = (ctx, see, draw, z = 0) => {
  const [x, y, k] = see([CABINET.x, CABINET.y, z]);
  scaled(ctx, x, y, k / 100, draw);
};
const [HW, HH] = CABINET.half.map((value) => value * 100);

const mirror = () => memo('mirror of the cabinet', () => canvas(640, 640));
/**
 * The glass door of the cabinet with its steel frame, lock and handle. open in half turns: 1 = it lies flat on the wall to the left, hinged on the left, 0 = shut. there 0..1 = how much of the machine shows in the glass of the shut door, side = how far we have gone along the wall, in metres: the mirror image goes with us for a while
 * All its parts are measured in centimetres from the middle of the shut door, and laid on the door as it stands
 */
function door(ctx, see, t, open, there = 0, side = 0) {
  const angle = Math.PI * open;
  const on = ([a, b]) => see([CABINET.x + (-HW + (a + HW) * Math.cos(angle)) / 100, CABINET.y - b / 100, (-(a + HW) * Math.sin(angle)) / 100]).slice(0, 2);
  const laid = (points) => points.map(on);
  const light = (a, b, colour, alpha) => sh(...on(a), ...on(b), colour, alpha);
  const [w, h] = [HW - 9, HH - 9];
  const pane = laid([[-w, -h], [w, -h], [w, h], [-w, h]]);
  if (there > 0) { // the machine
    onWall(ctx, see, (c) => clipped(c, (q) => q.rect(-HW, -HH, 2 * HW, 2 * HH), (q) => {
      const [picture, p] = mirror();
      p.reset();
      turbine(p, 320, 320, 290, { turn: -1.4 * t, blur: 0.6, lit: 1, glow: 0 });
      const size = (640 * MIRROR.r * 100) / 290;
      q.globalAlpha *= 0.8 * there;
      q.globalCompositeOperation = 'screen';
      q.drawImage(picture, 100 * (MIRROR.x + 0.4 * side) - size / 2, -100 * MIRROR.y - size / 2, size, size);
    }));
  }
  clipped(ctx, pane, (c) => { // what the glass mirrors runs over it while it swings
    const tint = smooth(0, 0.18, open);
    if (tint > 0) form(c, pane, rgba('#cfe9ff', 0.1 * tint), light([w, 0], [-w * 0.4, 0], '#dff4ff', 0.28 * tint));
    const slide = 8 * Math.sin(0.5 * t) - 314 * open;
    for (const [x, wide, a] of [[-70, 34, 0.2], [-26, 12, 0.16], [66, 52, 0.13], [210, 40, 0.18]]) form(c, laid([[x + slide + 90, -HH - 10], [x + slide + 90 + wide, -HH - 10], [x + slide - 90 + wide, HH + 10], [x + slide - 90, HH + 10]]), rgba('#dff1ff', a));
  });
  const [outer, hole] = [laid(rrPts(-HW - 6, -HH - 6, 2 * HW + 12, 2 * HH + 12, 11.4, 120)), pane.toReversed()];
  form(ctx, (c) => { trace(c, outer); trace(c, hole); }, '#a89fea', light([HW + 8, HH], [-HW * 0.4, -HH * 0.2], '#3f3790', 0.85), light([0, -HH - 8], [0, -HH + 8], '#fbf6ff', 0.85), light([-HW + 12, 0], [-HW - 4, 0], '#ffd9a0', 0.55));
  onWall(ctx, see, (c) => { // the hinges belong to the wall
    for (const y of [-HH * 0.62, HH * 0.62]) form(c, (q) => q.roundRect(-HW - 14, y - 15, 13, 30, 4), '#5d54ad', sh(-HW - 14, 0, -HW - 4, 0, '#cfc8ff', 0.8));
  });
  if (pane[1][0] <= pane[0][0]) return; // now we see its other side
  const { x, y, wide, high } = HANDLE;
  form(ctx, laid(rrPts(x, y, wide, high, 7, 60)), '#2b2370', light([x - 1, 0], [x + 9, 0], '#d9d2ff', 0.7)); // handle
  form(ctx, laid(circlePts(x + 7, y - 20, 5.5, 20)), '#e2b056', light([x + 13, y - 14], [x + 5, y - 24], '#7a4a2c', 0.8)); // lock
  form(ctx, laid(circlePts(x + 7, y - 20, 1.8, 12)), '#3a1c3e');
}

/** The steel box on the wall. Its opening is painted over by whoever comes next */
const boxOnTheWall = (ctx, see) => onWall(ctx, see, (c) => {
  form(c, (q) => q.roundRect(-HW - 22, -HH - 8, 2 * HW + 56, 2 * HH + 42, 14), rgba('#100b38', 0.55)); // its shadow on the wall
  form(c, (q) => q.roundRect(-HW - 20, -HH - 20, 2 * HW + 40, 2 * HH + 40, 13), '#6f66bd', sh(HW + 24, HH + 20, -HW * 0.2, 0, '#2a2270', 0.9), sh(0, -HH - 24, 0, -HH - 6, '#d9d2ff', 0.9));
});
/** What you see in its opening: the back wall, and the board on which the ampoule stands */
const backOfTheBox = (ctx, see) => onWall(ctx, see, (c) => {
  form(c, (q) => q.rect(-HW, -HH, 2 * HW, 2 * HH), '#3a1c4e', orb(0, 30, 190, '#b8653f', 0.75), sh(0, -HH, 0, -HH + 90, '#1a0d38', 0.95), sh(-HW, 0, -HW + 55, 0, '#1a0d38', 0.9), sh(HW, 0, HW - 40, 0, '#1a0d38', 0.75),
    (q) => form(q, (o) => o.rect(-HW, HH - 13, 2 * HW, 30), '#c98a5e', sh(0, HH, 0, HH - 12, '#5a2c4c', 0.7), sh(-HW, 0, -20, 0, '#4a2350', 0.8), sh(HW, 0, 40, 0, '#4a2350', 0.7)));
  form(c, (q) => q.ellipse(0, HH - 9, 70, 6, 0, 0, 7), rgba('#4a2350', 0.7));
});
/** The ampoule and its light. near 0..1 = 1: it stands in the cabinet, 0: it still stands over the crowd */
function lampInTheBox(ctx, lamp, t, near = 1) {
  if (near < 1) halo(ctx, lamp.x, lamp.y + lamp.h / 2, 0.8 * lamp.h, '#e8805a', 0.8 * (1 - near), { flat: 0.2 });
  halo(ctx, lamp.x, lamp.y, mix(1.05, 1.3, near) * lamp.h, '#e8805a', mix(0.4, 0.55, near), { grain: 0.3 });
  ampoule(ctx, lamp.x, lamp.y, lamp.h, t, { glow: 1, shine: mix(0.75, 0.55, near) });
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
  { x: 1.72, z: -1.5, high: 1.8, look: dress(COAT, 'tan', { hair: '#2a1b3c' }), hair: 'curl', side: -1, dares: true },
];
/** One of them, 1000 units high, feet at 0. reach 0..1 = the left hand of the one who dares comes out of the pocket and goes to the handle of the door, and thinks better of it */
function doctor(c, one, t, i, { look = one.look, turn = 0, reach = 0 } = {}) {
  const light = one.side > 0 ? { l: 0.1, r: 1 } : { l: 1, r: 0.1 };
  whiteCoat(c, 0, 0, 1000, { t: t + i * 1.7, look, hair: one.hair, away: 1 - 0.3 * Math.abs(turn), turn, nod: 0.12, lean: 5 * Math.sin(t * 0.7 + i * 2), shade: 0.8, ...light, left: one.dares ? { out: reach, palm: [-448, -790], roll: -88 } : 'pocket' }); // her fingers stop a hand's breadth before the handle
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

/** The wall of the corridor with a small hammer on a chain, to break the glass */
function wallWithHammer(ctx, see, t, p) {
  corridor(ctx, see, 1);
  onWall(ctx, see, (c) => {
    c.translate(-150, -64);
    c.rotate(0.09 * Math.sin(1.9 * t) * Math.exp(-0.25 * Math.max(0, t - p.shut)));
    form(c, limb([[0, 0], [0, 34]], [1.2, 1.2]), '#e2b056');
    form(c, limb([[0, 34], [0, 92]], [3.4, 4.4]), '#c98a4c', sh(6, 0, 0, 0, '#4a2838', 0.8));
    form(c, (q) => q.roundRect(-17, 24, 34, 15, 4), '#dcaa58', sh(0, 40, 0, 26, '#6b3f3a', 0.8), sh(18, 0, 8, 0, '#fff0c8', 0.8));
  });
}
/** The three before the wall with their shadows. Whoever is not in the picture is left out */
function people(ctx, see, t, p) {
  const reach = smooth(p.reach, p.reach + 0.66, t) * (1 - smooth(p.pocket, p.pocket + 0.6, t));
  const there = [...DOCTORS.entries()].map(([i, one]) => ({ i, one, at: see([one.x, 0, one.z]) })).filter(({ one, at: [x, , k, deep] }) => deep > 0.3 && x > -0.3 * one.high * k && x < W + 0.45 * one.high * k);
  for (const { i, one, at: [x, y, k] } of there) {
    const [tx, ty, , deep] = see([one.x * 1.62, 0, one.z - 1.85]);
    if (deep < 0.3) continue; // then the floor lies far below the picture
    longShadow(ctx, [x, y], [tx, ty], one.high * k, (c, look) => doctor(c, one, t, i, { look, reach: i === 2 ? reach : 0 }), { colour: '#0c0836', a: 0.72, wide: 1.25 });
  }
  const over = 1 - smooth(p.reach, p.reach + 0.4, t); // they look at each other, then at the one who dares
  for (const { i, one, at: [x, y, k] } of there) {
    const turn = [smooth(p.decide, p.decide + 0.4, t) * over, -smooth(p.decide + 0.35, p.decide + 0.75, t) * over + 0.7 * (1 - over) * (1 - smooth(p.pocket + 0.3, p.pocket + 0.7, t)), 0][i];
    scaled(ctx, x, y, (one.high * k) / 1000, (c) => doctor(c, one, t, i, { turn, reach: i === 2 ? reach : 0 }));
  }
}

/** 2.04. side = metres we have gone to the right along the wall */
export function cabinetPicture(ctx, t, s, { side = 0 } = {}) {
  const p = cabinetPlan(s);
  const see = camera(t, p, { side });
  wallWithHammer(ctx, see, t, p);
  boxOnTheWall(ctx, see);
  backOfTheBox(ctx, see);
  lampInTheBox(ctx, inside(see), t);
  door(ctx, see, t, 0, s2(lin(p.mirror, p.mirror + 0.5, t)), side);
  plateOnTheWall(ctx, see, t, p);
  people(ctx, see, t, p);
}

const GATE = { x: 4.8, post: 0.62, deep: 0.55 }; // the next opening in the same wall: metres from the middle of the cabinet, how wide the post before it is, how thick the wall
export const ALONG = 10.3; // metres to the right, then the post has gone out of the picture on the left
/** We go to the right along the wall, side = metres. beyond(c, from) paints the room behind the next opening, from = where the opening begins on the screen */
export function alongTheWall(ctx, t, s, side, beyond) {
  cabinetPicture(ctx, t, s, { side });
  const see = camera(t, cabinetPlan(s), { side });
  const at = (x, z) => see([x, 0, z])[0];
  const [left, front, rear] = [at(GATE.x - GATE.post, 0), at(GATE.x, 0), at(GATE.x, GATE.deep)];
  if (left > W + 60) return;
  const from = Math.max(front, rear);
  if (from < W + 60) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(from - 1, -60, W + 120 - from, H + 120);
    ctx.clip();
    beyond(ctx, from);
    ctx.restore();
  }
  if (from < -60) return;
  if (rear > front) form(ctx, (c) => c.rect(front - 1, -60, rear - front + 1, H + 120), '#1b1457', sh(rear, 0, mix(rear, front, 0.7), 0, '#8a6aa8', 0.8)); // the thickness of the wall, with a little light from the room
  form(ctx, (c) => c.rect(left, -60, front - left, H + 120), '#4d449c', sh(front, 0, mix(front, left, 0.75), 0, '#191350', 0.95), sh(left - 4, 0, left + 34, 0, '#cfc8ff', 0.6));
}

/** 2.04 while we come backwards through the opening of the cabinet: first its sides come into the picture, then the wall round it. share = see camera(), open = its door, back 0..1 = how much of its back wall is there, lamp = the ampoule on the screen { x, y, h }, near = see lampInTheBox(), behind(c) = what we still see through the opening */
function throughTheOpening(ctx, t, s, { share, open, back, lamp, near, behind }) {
  const p = cabinetPlan(s);
  const see = camera(t, p, { share });
  const hole = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => see([CABINET.x + 0.995 * i * CABINET.half[0], CABINET.y + 0.995 * j * CABINET.half[1], 0]));
  const [[left, low], , [right, high]] = hole;
  if (back < 1) behind(ctx);
  if (back > 0) {
    ctx.save();
    ctx.globalAlpha *= back;
    backOfTheBox(ctx, see);
    ctx.restore();
  }
  if (left > -60 || right < W + 60 || low < H + 60 || high > -60) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(-60, -60, W + 120, H + 120);
    trace(ctx, hole);
    ctx.clip('evenodd');
    wallWithHammer(ctx, see, t, p);
    boxOnTheWall(ctx, see);
    ctx.restore();
  }
  lampInTheBox(ctx, lamp, t, near);
  door(ctx, see, t, open);
  plateOnTheWall(ctx, see, t, p);
  people(ctx, see, t, p);
}

/** 2.03 → 2.04: the ampoule comes to us, and a steel frame closes round it from all sides: we go backwards out of a cabinet in the wall of a corridor. In its opening the crowd goes out, then its glass door swings shut */
export const glassCloses = {
  k: 'fn',
  lead: 0.1,
  dur: 1.25,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [from, to] = [ampouleInCrowd(t, s), inside(camera(t, cabinetPlan(s)))];
    const near = smooth(0, 0.68, u);
    const { x, y, r } = zoomBetween({ x: from.x, y: from.y, r: from.h }, { x: to.x, y: to.y, r: to.h }, near);
    throughTheOpening(ctx, t, s, {
      share: Math.exp(Math.log(0.3) * (1 - smooth(0.04, 0.84, u))),
      open: 1 - smooth(0.36, 0.98, u),
      back: smooth(0.42, 0.72, u),
      lamp: { x, y, h: r },
      near,
      behind: (c) => crowdPicture(c, t, s, { dark: smooth(0.1, 0.56, u), lamp: false }),
    });
    return undefined;
  },
};
