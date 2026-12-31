// Part 2b, 2.29 to 2.69: what stands in the pictures. A butler that comes in parts, two suitcases at your door, and everybody who would like to look inside.
import { art, bk, blob, castShadow, clamp, form, glide, grain, H, halo, limb, lin, memo, mix, mixHex, orb, osc, P, personF, personS, plate, prng, rgba, ring, rrPts, s2, scaled, sh, spring, stage, trace, type, vignette, W, widthOf, withUnit, xo } from '../../../../bausatz/index.mjs';
import { canvas } from '../../../../bausatz/index.mjs';
import { handShape } from '../../../../bausatz/person-parts.mjs';
import { hand, handAt, letGo, mixPose, POSE } from './hands.mjs';
import { layInto, LYING } from './hands_together.mjs';
import { plateDish, sponge, suitcase } from './hands_props.mjs';
import * as home from './home.mjs';
import { WHO } from './look.mjs';
import { ARM, chestDoor, giant, giantAt, GIANT_STRIDE, giantHead, POSE as HIS, thread } from './robot.mjs';
import { brush, brushHead, bucket, goggles, sock } from './things.mjs';
import { CREW_OF_PAPER, foam, garland, nameTag, step16 } from './s1a_parts.mjs';
import { coastSponge, FOUR, part, PART, raised, sprue, sprueAt } from './sprue.mjs';

// ── small helpers ──
/** Draws a picture so that its point `from` lies at `at`, zoom times as big */
export const placed = (ctx, at, zoom, from, draw, rot = 0) => {
  ctx.save();
  ctx.translate(...at);
  ctx.rotate(rot);
  ctx.scale(zoom, zoom);
  ctx.translate(-from[0], -from[1]);
  draw(ctx);
  ctx.restore();
};
/** Draws only inside an outline: points or fn(ctx) */
export const within = (ctx, outline, draw) => {
  ctx.save();
  ctx.beginPath();
  if (typeof outline === 'function') outline(ctx);
  else trace(ctx, outline);
  ctx.clip();
  draw(ctx);
  ctx.restore();
};
export const faded = (ctx, alpha, draw) => {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha *= Math.min(1, alpha);
  draw(ctx);
  ctx.restore();
};
export const veil = (ctx, colour, alpha) => { if (alpha > 0) { ctx.fillStyle = rgba(colour, alpha); ctx.fillRect(-60, -60, W + 120, H + 120); } };
export const pointBetween = (a, b, u) => a.map((value, i) => mix(value, b[i], u));
/** A picture that never changes, painted once */
const still = (name, draw, w = W, h = H, density = 1) => art(`s2b ${name} ${w}x${h}@${density}`, w, h, (c) => withUnit(density, () => draw(c)), density);
const finish = (ctx, t, dark = 0.3) => { vignette(ctx, dark); grain(ctx, t, 0.05); };
const caps = (ctx, text, x, y, size, a, more = {}) => type(ctx, text, x, y, { size, font: 'sans', weight: 700, sp: size * 0.05, a: clamp(a), ...more });

// ── 2.29 and 2.30: you, your tub, your cat ──
const LIT = { l: 1, r: 0.35 };
/** Where the cat sits, h = its height. joins['2.28'] lands it there */
export const CAT_SEAT = { x: 1330, y: 731, h: 292 };
/** Where the big hand holds your brush at the end of 2.30: middle of the handle, angle in degrees, size */
export const TAKEN = { x: 958, y: 290, roll: -74, size: 410 };
const TUB = { view: 'tub', curtain: null };
const YOU_X = 742;

/** One bare forearm with a rolled up sleeve, units of the figure: 1000 = its height, feet at 0, 0 */
function bareArm(c, look, side, elbow, wrist, { angle = side > 0 ? Math.PI + 0.1 : -0.1, behind = false } = {}) {
  const [coat, coatLit, coatDark] = look.coat;
  const [skin, skinLit, skinDark] = look.skin;
  const cuff = pointBetween(elbow, wrist, 0.26);
  const shoulder = [side * 100, -770];
  form(c, (q) => blob(q, limb([elbow, wrist], [31, 23], 14)), skin, sh(0, wrist[1] + 30, 0, wrist[1] - 24, skinDark, 0.8), sh(side * 190, 0, side * 90, 0, side < 0 ? skinLit : skinDark, 0.7));
  handShape(c, look, wrist[0] - side * 8, wrist[1], angle, side, 1.12, side);
  const bend = behind ? [side * 178, -745] : [side * 162, -700];
  form(c, (q) => blob(q, limb([shoulder, bend, elbow, cuff], [50, 50, 46, 42])), coat, sh(side * 60, -690, side * 150, -660, coatDark, 0.6), side < 0 ? sh(-232, 0, -160, 0, coatLit) : sh(232, 0, 196, 0, coatLit, 0.4), sh(0, -575, 0, -640, coatDark, 0.5));
  scaled(c, cuff[0], cuff[1], 1, (q) => form(q, (z) => z.roundRect(-15, -45, 30, 90, 13), coatLit, sh(0, 50, 0, -10, coat), sh(0, 60, 0, 20, coatDark, 0.6)), Math.atan2(wrist[1] - elbow[1], wrist[0] - elbow[0]));
}
/**
 * work 0..1 = how hard you scrub · give 0..1 = your right arm goes back over your shoulder with the brush in it, you do not turn round
 * reach 0..1 = the big hand comes down from above and closes · lift 0..1 = it takes the brush up and away · cat = false: it is not there yet · brushOn = false: the brush is drawn by somebody else
 */
export function atYourTub(ctx, t, { work = 1, give = 0, reach = 0, lift = 0, cat = true, brushOn = true } = {}) {
  const B = home.bath(TUB);
  const { you } = B.at;
  const k = you.h / 1000;
  const scrub = 46 * work * Math.sin(t * 8.4);
  const lean = 0.022 * work * Math.sin(t * 8.4 - 0.5) - 0.02;
  B.back(ctx, t);
  const kneel = (c, draw) => { c.save(); c.translate(YOU_X, you.y); c.rotate(lean); scaled(c, 0, 0, k, draw); c.restore(); };
  // what your arm holds back over your shoulder is seen behind you
  const swing = s2(give);
  const wrist = pointBetween([126 + scrub, -588 + Math.abs(scrub) * 0.12], [236, -1010], swing);
  const elbow = pointBetween([216 + scrub * 0.3, -660], [252, -800], swing);
  const over = [wrist[0] + 6 * swing, wrist[1] - 34 * swing];
  const yours = !brushOn || lift > 0 ? null : ((c) => brush(c, over[0] - 40 * (1 - swing), over[1] + 4 * (1 - swing), mix(430, 460, swing), { roll: mix(196, -74, swing), l: 1, r: 0.3, shade: 0.5 }));
  const figure = (c) => personF(c, 0, 0, 1000, { t, ...WHO.you, arms: 'none', nod: mix(0.75, 0.55, swing), turn: mix(0.28, -0.15, swing), ...LIT });
  kneel(ctx, (c) => {
    if (swing > 0.45) { bareArm(c, WHO.you.look, 1, elbow, wrist, { angle: -Math.PI / 2 + 0.3, behind: true }); yours?.(c); }
    figure(c);
  });
  B.front(ctx, t, (c) => {
    kneel(c, (q) => {
      bareArm(q, WHO.you.look, -1, [-178 + scrub * 0.3, -634], [-62 + scrub * 0.25, -556]);
      if (swing <= 0.45) { yours?.(q); bareArm(q, WHO.you.look, 1, elbow, wrist, { angle: mix(Math.PI + 0.1, Math.PI * 1.4, swing) }); }
    });
    for (const [x, y, r] of [[486, 712, 22], [522, 722, 30], [566, 716, 20], [952, 720, 26], [988, 712, 18], [1022, 724, 14]]) {
      form(c, (q) => q.arc(x + 6 * work * Math.sin(t * 8.4 - 0.9 + x), y + 2 * Math.sin(t * 2 + x), r, 0, 7), '#dfe1f6', sh(x + r, y + r, x - r * 0.3, y, '#8f95cf'), sh(x - r, y - r, x - r * 0.2, y - r * 0.2, P.g0));
    }
  });
  if (cat) home.cat(ctx, CAT_SEAT.x, CAT_SEAT.y, CAT_SEAT.h, { pose: 'sit', t, l: B.L.key, r: null, tail: 'hang', flip: true, turn: 0.3 * swing });
  if (reach > 0) bigHand(ctx, { reach, lift, brushOn });
  finish(ctx, t);
}
function bigHand(ctx, { reach, lift, brushOn }) {
  const down = bk(lin(0, 0.72, reach), 0.5);
  const shut = s2(lin(0.66, 1, reach));
  const up = s2(lift);
  const x = TAKEN.x + 52 + 60 * (1 - down);
  const y = TAKEN.y - 76 - 620 * (1 - down) - 760 * up;
  const options = { kind: 'robot', side: 'left', pose: mixPose(POSE.open, POSE.pinch, shut), yaw: 20, roll: 196, elbow: [x + 210, y - 900], l: 1, r: 0.2, top: 0.2, shade: 0.7 };
  if (brushOn && lift > 0) brush(ctx, TAKEN.x, y + 76, TAKEN.size, { roll: TAKEN.roll, l: 1, r: 0.3, shade: 0.5 });
  hand(ctx, x, y, 400, options);
}

// ── 2.31 to 2.34: the crate, the butler, the parts, the kit ──
const CRATE = { x0: 600, x1: 1480, foot: 930, high: 862, horizon: 884 };
const crateMid = (CRATE.x0 + CRATE.x1) / 2;
/** Where he stands in the crate, and where the kit stands afterwards */
const BUTLER = { x: 1010, y: 922, h: 690 };
export const KIT = { x: 1078, y: 588, w: 1500 };
/** Where you stand while you break the crate open. h = your height */
const PRYING = { x: 428, y: 1000, h: 330 };
/** The end of the crowbar in the gap of the crate, angle in degrees: 2.30 brings the handle of the brush there */
export const CROWBAR = { x: 606, y: 838, roll: -163, long: 205 };

const nightLot = () => still('lot', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.08 + 0.74 * Math.exp(-(((y - 884) / 330) ** 2)) * (0.45 + 0.55 * Math.exp(-(((x - 1040) / 800) ** 2))), [[0, '#070a22'], [0.3, '#101a5c'], [0.6, '#2b3a9c'], [0.85, '#6d62b8'], [1, '#b78fc4']], { grain: 0.3, seed: 31 }), 0, 0);
  const random = prng(8);
  for (let i = 0; i < 90; i++) form(c, (q) => q.arc(W * random(), 620 * random() ** 1.4, 1 + 1.7 * random(), 0, 7), rgba('#dfe6ff', 0.3 + 0.6 * random()));
  for (const [x, w, h] of [[-40, 230, 130], [170, 150, 86], [1640, 190, 150], [1800, 200, 96]]) {
    form(c, (q) => q.rect(x, 890 - h, w, h), '#0c1240', sh(x, 0, x + 60, 0, '#1c2768', 0.6));
    for (let i = 0; i < 5; i++) if (random() < 0.55) form(c, (q) => q.rect(x + 24 + i * 34, 890 - h + 26, 13, 20), '#f0c36a');
  }
  form(c, (q) => q.rect(0, 884, W, 220), '#1c2468', sh(0, 884, 0, 950, '#4a4a9e', 0.8), sh(0, 1090, 0, 960, '#0a0e36', 0.9));
});
/** The boards of its front, flat: 880 × 862. The year is burnt right through, the light comes out of it */
const crateFront = () => still('crate front', (c) => {
  const [w, h] = [CRATE.x1 - CRATE.x0, CRATE.high];
  const random = prng(4);
  form(c, (q) => q.rect(0, 0, w, h), '#ffd97a');
  const boards = 9;
  for (let i = 0; i < boards; i++) {
    const x = (i * w) / boards;
    const tone = mixHex('#6f5383', '#8c6a92', random());
    form(c, (q) => q.rect(x + 2.5, 0, w / boards - 5, h), tone, sh(x + w / boards, 0, x + 24, 0, '#3a2a66', 0.75), sh(x, 0, x + 20, 0, '#d8a77c', 0.75), sh(0, h, 0, h - 420, '#2c2160', 0.7), (q) => {
      for (let k = 0; k < 5; k++) { // grain of the wood
        const gx = x + 14 + random() * (w / boards - 28);
        const y0 = random() * h;
        form(q, (z) => z.ellipse(gx, y0, 2.4, 40 + 90 * random(), 0, 0, 7), rgba('#35265f', 0.6));
      }
    });
  }
  const plank = (points, along) => form(c, points, '#7d5f90', along ? sh(0, points[0][1], 0, points[0][1] + 34, '#e0b184', 0.85) : sh(points[0][0], 0, points[0][0] + 34, 0, '#e0b184', 0.85), along ? sh(0, points[2][1], 0, points[2][1] - 44, '#33265f', 0.9) : sh(points[1][0], 0, points[1][0] - 44, 0, '#33265f', 0.9));
  plank([[0, 0], [w, 0], [w, 84], [0, 84]], true);
  plank([[0, h - 84], [w, h - 84], [w, h], [0, h]], true);
  plank([[0, 84], [80, 84], [80, h - 84], [0, h - 84]], false);
  plank([[w - 80, 84], [w, 84], [w, h - 84], [w - 80, h - 84]], false);
  for (const x of [40, w - 40]) for (const y of [42, h - 42]) for (const [dx, dy] of [[-16, -14], [16, 14]]) form(c, (q) => q.arc(x + dx, y + dy, 6.5, 0, 7), '#231a4a', orb(x + dx - 2, y + dy - 2, 5, '#f3d9b0', 0.8));
  const year = (dx, dy, color) => type(c, '2027', w / 2 + dx, 548 + dy, { size: 350, color, align: 'center', sp: -6 });
  for (const [dx, dy] of [[-9, 0], [9, 0], [0, -9], [0, 9], [-7, -7], [7, 7], [-7, 7], [7, -7]]) year(dx, dy, '#241640');
  year(0, 0, '#ffd873');
}, 880, 862, 1.2);
/** The front as it falls towards us, down 0..1. Every row of boards lands where it is seen */
function fallingFront(ctx, down, shake = 0) {
  const angle = down * Math.PI / 2;
  const { high, foot, horizon } = CRATE;
  const at = (v) => {
    const s = 1 / (1 - (v * high * Math.sin(angle)) / (high * 1.7)) * (1 - 0.13 * v * Math.cos(angle)); // near = bigger, high up = smaller
    return { y: horizon + s * (foot - horizon) - v * high * Math.cos(angle) * mix(1, s, down), s };
  };
  const picture = crateFront();
  const rows = down > 0 ? 72 : 60;
  const [sw, sh_] = [picture.width, picture.height];
  const half = (CRATE.x1 - CRATE.x0) / 2;
  for (let i = 0; i < rows; i++) {
    const [low, up] = [at(i / rows), at((i + 1) / rows)];
    const s = (low.s + up.s) / 2;
    const [y0, y1] = [Math.min(low.y, up.y), Math.max(low.y, up.y)];
    ctx.drawImage(picture, 0, sh_ * (1 - (i + 1) / rows), sw, sh_ / rows, crateMid - half * s + shake, y0 - 0.5, 2 * half * s, y1 - y0 + 1.2);
  }
  return at(1);
}
/** The inside of the crate: gold. Clipped by whoever draws it */
const goldInside = () => still('crate inside', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.42 + 0.62 * Math.exp(-(((x - 1040) / 330) ** 2) - ((y - 520) / 400) ** 2) - 0.25 * lin(820, 960, y), [[0, '#8a4a34'], [0.3, '#c67a35'], [0.6, '#f0b14a'], [0.85, '#ffdc80'], [1, '#fff6cf']], { grain: 0.26, seed: 12 }), 0, 0);
  form(c, [[660, 880], [1420, 880], [1480, 940], [600, 940]], '#b9682f', sh(0, 940, 0, 880, '#5f3040', 0.8));
});
const mouth = [[CRATE.x0, CRATE.foot], [CRATE.x1, CRATE.foot], [crateMid + 440 * 0.87, CRATE.foot - CRATE.high * 0.935], [crateMid - 440 * 0.87, CRATE.foot - CRATE.high * 0.935]];
/** The box behind the front: its right side and the rim of the opening */
const crateBox = () => still('crate box', (c) => {
  form(c, [[mouth[1][0], mouth[1][1]], [1660, 892], [1598, 214], [mouth[2][0], mouth[2][1]]], '#3a2c70', sh(1480, 0, 1660, 0, '#1a1650', 0.9), sh(1440, 0, 1490, 0, '#8d6a9c', 0.6));
  for (const u of [0.25, 0.5, 0.75]) form(c, [[mix(1480, 1660, u), mix(930, 892, u)], [mix(1480, 1660, u) + 4, mix(930, 892, u)], [mix(1423, 1598, u) + 4, mix(124, 214, u)], [mix(1423, 1598, u), mix(124, 214, u)]], '#1a1650');
});
const crateRim = () => still('crate rim', (c) => {
  const t = 30;
  const [a, b, d, e] = mouth;
  for (const [p, q, r, s] of [[a, e, [e[0] + t, e[1]], [a[0] + t, a[1]]], [[b[0] - t, b[1]], [d[0] - t, d[1]], d, b], [e, d, [d[0], d[1] + t], [e[0], e[1] + t]]]) form(c, [p, q, r, s], '#4c3a7c', sh(p[0], p[1], p[0] + 40, p[1] + 40, '#a07aa4', 0.4));
});

/** A crowbar. (x, y) = its claw, it runs from there along `roll` degrees. steel 0..1: from the white handle of a brush to a crowbar */
export function crowbar(ctx, x, y, long, roll, steel = 1) {
  const s = step16(steel);
  scaled(ctx, x, y, long / 1000, (c) => {
    const bar = [[mix(0, 70, s), mix(30, -62, s)], [mix(10, 16, s), mix(30, -30, s)], [mix(30, 0, s), mix(30, 20, s)], [60, mix(30, 44, s)], [180, 30], [1000, 30]];
    form(c, (q) => blob(q, limb(bar, [mix(24, 10, s), 24, 26, 26, 26, 26])), mixHex('#e4e6fb', '#4356ac', s), sh(0, 72, 0, 24, mixHex('#8f95cf', '#111b56', s), 0.9), sh(0, -20, 0, 26, '#ffffff', mix(0.8, 0.75, s)));
  }, (roll * Math.PI) / 180);
}
/** The silver tray and the dome that is his head. (x, y) = middle of the tray, w = its width, tip = radians */
export function tray(ctx, x, y, w, { tip = 0, open = 0.12, flat = null, l = 1 } = {}) {
  scaled(ctx, x, y, w / 1000, (c) => {
    if (flat) { form(c, (q) => q.ellipse(0, 0, 500, 500 * open + 18, 0, 0, 7), flat); return; }
    form(c, (q) => q.ellipse(0, 26, 500, 500 * open + 8, 0, 0, 7), '#3b4688', sh(-500, 0, 100, 0, '#8d99da', 0.8));
    form(c, (q) => q.ellipse(0, 0, 500, 500 * open, 0, 0, 7), '#aeb8ea', sh(-500 * l, -40, 100, 0, '#ffffff', 0.95), sh(520, 60, 60, 0, '#4d5aa8', 0.9));
    form(c, (q) => q.ellipse(0, 4, 420, 420 * open, 0, 0, 7), '#8f9bd8', sh(420, 0, -160, 0, '#e6eaff', 0.85));
  }, tip);
}
export function dome(ctx, x, y, w, { rot = 0, flat = null } = {}) {
  scaled(ctx, x, y, w / 1000, (c) => {
    const bell = (q) => { q.moveTo(-500, 0); q.bezierCurveTo(-500, -420, -300, -640, 0, -640); q.bezierCurveTo(300, -640, 500, -420, 500, 0); q.closePath(); };
    if (flat) { form(c, bell, flat); form(c, (q) => q.arc(0, -690, 78, 0, 7), flat); form(c, (q) => q.roundRect(-560, -30, 1120, 60, 30), flat); return; }
    form(c, (q) => q.arc(0, -690, 78, 0, 7), '#8f9bd8', orb(-24, -716, 60, '#ffffff', 0.95), sh(80, -640, 0, -690, '#3d4a98', 0.9));
    form(c, bell, '#98a4de', sh(520, 0, -60, -200, '#39458f', 0.95), orb(-230, -380, 330, '#ffffff', 0.85), sh(0, 10, 0, -120, '#59669f', 0.5));
    form(c, (q) => q.roundRect(-560, -30, 1120, 60, 30), '#c4ccf4', sh(560, 0, -100, 0, '#4d5aa8', 0.9), sh(0, -34, 0, -6, '#ffffff', 0.8));
  }, rot);
}
const bowTie = (ctx, x, y, w, colour = '#141a4e', rot = 0) => scaled(ctx, x, y, w / 200, (c) => {
  form(c, (q) => blob(q, [[-14, -14, 1], [-100, -56], [-104, 0], [-100, 56], [-14, 14, 1], [14, 14, 1], [100, 56], [104, 0], [100, -56], [14, -14, 1]], { k: 0.3 }), colour, sh(-100, -50, -40, 10, '#5a6fd8', 0.7));
  form(c, (q) => q.roundRect(-20, -22, 40, 44, 12), colour, sh(-20, -22, 6, 6, '#7d90ea', 0.8));
}, rot);

const DARK_BUTLER = '#0b0b30';
const BUTLER_POSE = { yaw: 0, right: { at: [336, -830, 60], fingers: [0.2, -0.4, 1], palm: [0, -1, 0], elbow: [1, 0.9, 0], hand: 'open' }, left: ARM.behind, mode: 'flat', tint: DARK_BUTLER, eyes: 0, chest: null, ground: 0 };
/** The promise: a butler against the light, tails, bow tie, a dome on his fingertips. only 'body' = without legs, arm and hand, the part of the promise that is not in the box */
const butlerShape = (only = 'all') => still(`butler ${only}`, (c) => {
  const { x, y, h } = BUTLER;
  const k = h / 1000;
  giant(c, x, y, h, only === 'body' ? { ...BUTLER_POSE, only: ['torso', 'head', 'left'] } : BUTLER_POSE);
  form(c, (q) => { q.moveTo(x - 146 * k, y - 640 * k); q.quadraticCurveTo(x - 196 * k, y - 340 * k, x - 176 * k, y - 130 * k); q.lineTo(x - 118 * k, y - 150 * k); q.lineTo(x - 26 * k, y - 350 * k); q.lineTo(x + 26 * k, y - 350 * k); q.lineTo(x + 118 * k, y - 150 * k); q.lineTo(x + 176 * k, y - 130 * k); q.quadraticCurveTo(x + 196 * k, y - 340 * k, x + 146 * k, y - 640 * k); q.closePath(); }, DARK_BUTLER);
  if (only === 'all') { const [tx, ty] = trayOnHand(); tray(c, tx, ty, 250, { flat: DARK_BUTLER, open: 0.05 }); dome(c, tx, ty - 12, 158, { flat: DARK_BUTLER }); }
  form(c, (q) => blob(q, [[-8, -7, 1], [-40, -24], [-42, 0], [-40, 24], [-8, 7, 1], [8, 7, 1], [40, 24], [42, 0], [40, -24], [8, -7, 1]].map(([dx, dy, e]) => [x + dx, y - 796 * k + dy, e]), { k: 0.3 }), '#f0b650'); // seen as a gap of light
});
const trayOnHand = () => { const { grip } = giantAt(BUTLER.x, BUTLER.y, BUTLER.h, BUTLER_POSE).hands.right; return [grip[0] + 8, grip[1] - 34]; };

/** How the parts lie on the ground, and where they break off: [x, y, k, turned] */
const PIECES = {
  legs: { from: [BUTLER.x, BUTLER.y - 262 * 0.68, 0.68, 0], lies: [900, 846, 0.62, -1.42], late: 0.05 },
  arm: { from: [1180, 500, 0.6, -2.5], lies: [1300, 900, 0.6, 1.75], late: 0 },
  cleaning: { from: [BUTLER.x, 560, 0.6, 0.45], lies: [1120, 858, 0.6, 0.95], late: 0.1 },
  hand: { from: [1262, 420, 0.42, 0], lies: [1500, 926, 0.6, 1.4], late: 0.03 },
};
/** A piece `since` seconds after it broke off: it falls, hits the ground, jumps once and lies */
function fallen(name, since) {
  const { from, lies, late } = PIECES[name];
  const s = since - late;
  if (s <= 0) return from;
  const drop = 0.36;
  const u = clamp(s / drop);
  const hop = s > drop ? -34 * Math.max(0, Math.sin(Math.PI * clamp((s - drop) / 0.22))) : 0;
  return [mix(from[0], lies[0], clamp(s / (drop + 0.2))), mix(from[1], lies[1], u * u) + hop, mix(from[2], lies[2], u), mix(from[3], lies[3], clamp(s / (drop + 0.12)))];
}
/** …and `up` 0..1 on its way into its field of the kit, turning once */
function jumped(name, up) {
  const { lies } = PIECES[name];
  const at = sprueAt(KIT.x, KIT.y, KIT.w);
  const u = s2(up);
  const [x, y] = at.cells[name];
  return [mix(lies[0], x, u), mix(lies[1], y, u) - 260 * Math.sin(Math.PI * u) * (1 - 0.4 * u), mix(lies[2], at.k, u), mix(lies[3] - (name === 'legs' ? 0 : 2 * Math.PI), 0, u)];
}
/** Dust that the falling front throws up: solid billows with a gold side, they roll outwards and sink back into the ground. since = seconds */
function dust(c, since) {
  if (since <= 0 || since > 1.7) return;
  const random = prng(17);
  const billows = Array.from({ length: 26 }, (_, i) => {
    const side = i % 2 ? 1 : -1;
    const [far, size, late] = [random(), 34 + 62 * random(), 0.12 * random()];
    const u = clamp((since - late) / (1.1 + 0.45 * random()));
    return { x: 1040 + side * (430 + 330 * far * xo(u * 0.9) + 60 * u), y: 1010 + 40 * random() - 46 * Math.sin(Math.PI * Math.min(1, u * 1.15)), r: size * Math.sin(Math.PI * clamp(u) ** 0.55), side };
  }).filter(({ r }) => r > 2);
  for (const side of [-1, 1]) {
    const own = billows.filter((b) => b.side === side);
    if (own.length) form(c, (q) => { for (const { x, y, r } of own) { q.moveTo(x + r, y); q.arc(x, y, r, 0, 7); } }, '#6a5a9e', sh(1040 + side * 380, 0, 1040 + side * 640, 0, '#ffcf86', 0.85), sh(0, 1080, 0, 960, '#2a2468', 0.7));
  }
}
/**
 * 2.31 to 2.34 in one place.
 * light 0..1 = how much comes through the cracks · heave −1..1 = you lean on the crowbar · bar = false: the crowbar is drawn by somebody else, you = false: without you
 * down 0..1 = the front falls towards us, dusty = seconds since it hit the ground · broken = seconds since he fell apart (< 0 not yet) · grown 0..1 = the frame of the kit · ups = { legs: 0..1, … } each part on its way into the kit · clicked = seconds since each of them clicked in · off = parts that are gone from the kit
 */
export function crateScene(ctx, t, { light = 1, heave = 0, bar = true, you = true, down = 0, dusty = -1, broken = -1, grown = 0, ups = {}, clicked = {}, gone = [], cam = [0, 0, 1] } = {}) {
  placed(ctx, [960 + cam[0], 600 + cam[1]], cam[2], [960, 600], (q) => {
    q.drawImage(nightLot(), 0, 0);
    const flood = s2(lin(0.2, 1, down));
    // what the light does on the ground: stripes between the boards, then one flood
    const wedge = (x0, x1, a, colour = '#ffd06a') => within(q, [[x0, 931], [x1, 931], [mix(960, x1, 1 + 1.4 * 0.35) + (x1 - 1040) * 0.8, 1090], [x0 + (x0 - 1040) * 0.8, 1090]], (c) => { halo(c, 1040, 940, 980, colour, a, { flat: 0.5, op: 'screen', grain: 0.4 }); });
    if (flood < 1) for (let i = 0; i < 8; i++) { const x = 600 + ((i + 1) * 880) / 9; wedge(x - 4, x + 5, 0.75 * light * (1 - flood)); }
    if (flood > 0) wedge(600, 1480, 0.95 * flood);
    halo(q, 1040, 560, 900, '#ffb55c', 0.2 * light + 0.35 * flood, { grain: 0.35 });
    q.drawImage(crateBox(), 0, 0);
    if (down > 0) {
      within(q, mouth, (c) => {
        c.drawImage(goldInside(), 0, 0);
        for (const [x, y, r, s] of [[820, 300, 5, 1.1], [1210, 380, 4, 0.8], [960, 210, 3.5, 1.4], [1320, 620, 5, 0.9], [760, 560, 4, 1.2]]) form(c, (z) => z.arc(x + 30 * Math.sin(t * s + x), y - ((t * 26 * s) % 120), r, 0, 7), '#fff3c4');
        if (broken < 0) c.drawImage(butlerShape(), 0, 0);
        else if (broken < 0.34) { // what is not in the box goes out like an empty suit
          const u = c3(broken / 0.34);
          c.drawImage(butlerShape('body'), 0, 0, W, BUTLER.y, 0, BUTLER.y * u, W, BUTLER.y * (1 - u));
        }
      });
      q.drawImage(crateRim(), 0, 0);
    }
    const shake = heave > 0 ? 5 * heave * Math.sin(t * 40) : 0;
    fallingFront(q, c2(down), shake);
    if (down === 0) halo(q, 1040, 520, 520, '#ffcf70', 0.3 * light, { grain: 0.4 });
    dust(q, dusty);
    if (grown > 0) form(q, (c) => c.ellipse(KIT.x, 928, 800 * clamp(grown * 2), 24, 0, 0, 7), null, orb(KIT.x, 928, 800, '#0a0c33', 0.95));
    if (grown > 0) sprue(q, KIT.x, KIT.y, KIT.w, { grown, out: FOUR.filter((name) => (ups[name] ?? 0) < 1 && !gone.includes(name)), clicked, gone, shadow: null });
    if (broken >= 0) for (const name of ['cleaning', 'legs', 'arm', 'hand']) {
      const up = ups[name] ?? 0;
      if (up >= 1 || gone.includes(name)) continue;
      const [x, y, k, turned] = up > 0 ? jumped(name, up) : fallen(name, broken);
      const dark = 1 - s2(lin(0.16, 0.5, broken));
      if (up === 0 && broken > 0.3) form(q, (z) => z.ellipse(x, PIECES[name].lies[1] + 62, 170 * k * 1.4, 16, 0, 0, 7), rgba('#0a0c33', 0.6));
      part(q, name, x, y, k, turned, { dark, colour: DARK_BUTLER });
    }
    if (broken >= 0 && broken < 1.2) { // tray and dome roll away
      const [tx, ty] = trayOnHand();
      const u = broken / 1.2;
      const [fall, away] = [Math.min(1, (broken / 0.42) ** 2), 760 * u];
      const flat = broken < 0.3 ? DARK_BUTLER : null;
      tray(q, tx + away, mix(ty, 978, fall) - 60 * Math.abs(Math.sin(9 * Math.max(0, broken - 0.42))) * (1 - u), 250, { flat, open: 0.05 + 0.5 * Math.abs(Math.sin(broken * 7)), tip: broken * 5 });
      dome(q, tx + 40 + away * 0.8, mix(ty - 12, 960, fall), 158, { flat, rot: broken * 8 });
    }
    if (you) pryingYou(q, t, { heave, bar, away: s2(lin(0.02, 0.7, down)), up: s2(lin(0.1, 0.9, grown)) });
  });
  finish(ctx, t, 0.3);
}
const c3 = (u) => clamp(u) ** 2.4;
const c2 = (u) => u * u * (0.55 + 0.45 * u); // falls slowly at first
/** You with the crowbar, away 0..1 = you jump out of the way to the left and let it hang */
function pryingYou(ctx, t, { heave, bar, away, up }) {
  const x = PRYING.x - 238 * away;
  const { y, h } = PRYING;
  const k = h / 1000;
  const hop = -46 * Math.sin(Math.PI * away);
  castGround(ctx, x, y, 150, away);
  const busy = away < 0.3;
  const lean = busy ? -0.07 - 0.15 * heave : 0;
  personF(ctx, x, y + hop, h, { t, ...WHO.you, back: busy ? 0.55 : 0.8, turn: busy ? 0.7 : 0.5, lean, nod: -0.25 - 0.35 * up, wind: 0.2, arms: busy ? 'none' : 'down', l: 0.15, r: P.g1 });
  if (!busy) { crowbar(ctx, x + 88, y - 12 + hop, 185, -82); return; }
  const roll = CROWBAR.roll + 12 * heave;
  if (bar) crowbar(ctx, CROWBAR.x, CROWBAR.y, CROWBAR.long, roll);
  const along = (far) => [CROWBAR.x + far * Math.cos((roll * Math.PI) / 180), CROWBAR.y + far * Math.sin((roll * Math.PI) / 180)];
  for (const [dx, far, colour, lit] of [[-40, 158, P.coatDark, P.coat], [92, 106, P.coat, P.coatLit]]) {
    const from = [x + dx * k + 90 * lean, y - 742 * k];
    const grip = along(far);
    const elbow = [mix(from[0], grip[0], 0.45), Math.max(from[1], grip[1]) + 16];
    form(ctx, (c) => blob(c, limb([from, elbow, grip], [17, 15, 10], 24)), colour, sh(from[0], from[1] - 20, elbow[0], elbow[1], lit, 0.85), sh(grip[0] + 20, 0, grip[0] - 26, 0, P.g1, 0.8));
    form(ctx, (c) => c.arc(...grip, 9, 0, 7), WHO.you.look.skin[0], sh(grip[0] + 11, 0, grip[0] - 4, 0, WHO.you.look.skin[1], 0.9));
  }
}
const castGround = (ctx, x, y, w, long = 0) => form(ctx, [[x - 40, y - 4], [x + 40, y - 4], [x - 60 - 260 * long, y + 110], [x - 160 - 330 * long, y + 110]], null, (c) => { halo(c, x - 60 * long, y + 20, w * 1.6, '#060822', 0.85, { op: 'source-over', flat: 0.7, grain: 0.3 }); });

// ── 2.35: legs on a stage ──
const FLOOR = 842; // where he stands on the stage
const bulb = (on) => still(`bulb ${on}`, (c) => {
  if (on) halo(c, 40, 40, 38, '#ffc861', 0.9, { op: 'source-over', flat: 0.7, grain: 0 });
  form(c, (q) => q.arc(40, 40, 15, 0, 7), on ? '#ffe9a8' : '#8a6a86', on ? orb(36, 36, 12, '#ffffff', 1) : orb(36, 36, 10, '#c9a5a8', 0.9));
}, 80, 80, 1);
const put = (ctx, picture, x, y, size) => ctx.drawImage(picture, x - size / 2, y - size / 2, size, size);
const ARCH = Array.from({ length: 73 }, (_, i) => {
  const u = i / 72;
  const straight = 560;
  const [cx, r] = [960, 700];
  const total = 2 * straight + Math.PI * r * 0.86;
  const s = u * total;
  if (s < straight) return [cx - r, 900 - s];
  if (s > total - straight) return [cx + r, 900 - (total - s)];
  const a = Math.PI - ((s - straight) / (r * 0.86));
  return [cx + r * Math.cos(a), 340 - 268 * Math.sin(a)];
});
const stageSet = () => still('stage', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.12 + 0.75 * Math.exp(-(((x - 960) / 560) ** 2) - ((y - 760) / 620) ** 2), [[0, '#0b0f3a'], [0.35, '#1f2a86'], [0.65, '#4a3f9c'], [0.88, '#8a63b0'], [1, '#d598b0']], { grain: 0.3, seed: 41 }), 0, 0);
  for (let i = 0; i < 19; i++) { // the curtain behind him
    const x = 230 + i * 80;
    form(c, (q) => { q.moveTo(x, 0); q.quadraticCurveTo(x + 14, 420, x - 4, 780); q.lineTo(x + 46, 780); q.quadraticCurveTo(x + 58, 420, x + 40, 0); q.closePath(); }, null, sh(x + 58, 0, x + 4, 0, '#11124a', 0.62));
  }
  form(c, [[0, 772], [W, 772], [W, H], [0, H]], '#2a2f86', orb(960, 800, 800, '#f0b56a', 0.75), sh(0, 1000, 0, 860, '#0d1148', 0.95));
  for (let i = -9; i <= 9; i++) form(c, [[960 + i * 96, 772], [960 + i * 96 + 3, 772], [960 + i * 176 + 6, 920], [960 + i * 176, 920]], '#1b1f66');
  form(c, [[0, 906], [W, 906], [W, 930], [0, 930]], '#7c5fa6', sh(0, 930, 0, 908, '#1a1c5c', 0.9));
  // the portal
  form(c, (q) => { q.rect(0, 0, W, 930); q.moveTo(1620, 930); for (const [x, y] of [...ARCH].reverse()) q.lineTo(960 + (x - 960) * 0.925, y + 34); q.lineTo(300, 930); q.closePath(); }, '#141a5e', orb(960, 540, 900, '#5a3f92', 0.9), sh(0, 930, 0, 500, '#0a0d3a', 0.6));
});
/** Two rows of heads in front of us, dark, with the light of the stage on their edges. Each of them moves a little */
function heads(ctx, t, { y = 1010, seed = 3 } = {}) {
  const random = prng(seed);
  for (const [row, tint, rim] of [[0, '#171b5e', '#c98fb0'], [1, '#090c34', '#8d6fae']]) {
    for (let i = 0; i < 13; i++) {
      const [x, size, dy, long] = [row * 74 + i * 154 - 20 + 44 * (random() - 0.5), 47 + 13 * random() + row * 9, 26 * random(), random() < 0.4];
      const [px, py] = [x + 5 * Math.sin(t * 1.3 + i * 2.1 + row), y + row * 62 + dy + 4 * Math.sin(t * 2.2 + i + 2 * row)];
      form(ctx, (c) => {
        c.ellipse(px, py + size * 2.3, size * 1.75, size * 1.25, 0, 0, 7);
        c.moveTo(px + size * 0.8, py);
        c.ellipse(px, py, size * 0.8, size, 0.05 * Math.sin(t + i), 0, 7);
        if (long) c.roundRect(px - size * 0.92, py - size * 0.5, size * 1.84, size * 1.7, size * 0.55);
      }, tint, sh(0, py - size * 1.02, 0, py - size * 0.4, rim, 0.85), sh(px - size * 2, 0, px + size * 2, 0, tint, 0.01));
    }
  }
}
/** Two legs that walk without anybody on top. (x, y) = the ground under them, h = height of the giant they belong to */
export function legsAlone(ctx, t, { x, y = FLOOR, h = 1330, yaw = 0, ph = 0, amp = 0, kick = 0, l = 0.9, r = 0.6, shade = 0.5, ...more }) {
  giant(ctx, x, y, h, { only: ['legs'], yaw, ph, amp, wide: 0.12 * (1 - amp), crouch: 0.03 + 0.12 * kick, sway: kick * 0.4, l, r, shade, ground: 0, t, ...more });
}
/**
 * The show: legs = options of legsAlone · lights 0..1 how many bulbs burn · sign 0..1 the letters go on one after the other · spot = where the spotlight stands
 */
export function showStage(ctx, t, { legs, lights = 1, sign = 1, spot = legs?.x ?? 960, crowd = 1, cam = [0, 0, 1] } = {}) {
  placed(ctx, [960 + cam[0], 540 + cam[1]], cam[2], [960, 540], (q) => {
    q.drawImage(stageSet(), 0, 0);
    ARCH.forEach(([x, y], i) => {
      const on = i / 73 < lights && (Math.floor(t * 5.5) + i) % 4 !== 0;
      put(q, bulb(on), x, y, 84);
    });
    within(q, [[spot - 40, -40], [spot + 40, -40], [spot + 330, 860], [spot - 330, 860]], (c) => halo(c, spot, 300, 760, '#ffe3a8', 0.34, { flat: 0.3, grain: 0.4 }));
    if (sign > 0) {
      const text = 'LG  ·  LAS VEGAS';
      const w = widthOf(q, text, { size: 88, font: 'sans', weight: 800, sp: 9 });
      form(q, (c) => c.roundRect(960 - w / 2 - 60, 120, w + 120, 142, 71), '#0b0f3a', sh(0, 120, 0, 262, '#2c2f8a', 0.7));
      halo(q, 960, 190, 520, '#ffb54e', 0.5 * clamp(sign * 2), { grain: 0.35 });
      let x = 960 - w / 2;
      [...text].forEach((letter, i) => {
        const on = sign * text.length > i;
        type(q, letter, x, 222, { size: 88, font: 'sans', weight: 800, color: on ? '#ffe7a3' : '#4a3f7c' });
        x += widthOf(q, letter, { size: 88, font: 'sans', weight: 800 }) + 9;
      });
    }
    form(q, (c) => c.ellipse(spot, FLOOR + 6, 330, 42, 0, 0, 7), '#f3bf73', orb(spot, FLOOR, 250, '#fff0c4', 0.9), sh(0, FLOOR + 50, 0, FLOOR, '#c07f7a', 0.6));
    if (legs) {
      form(q, (c) => c.ellipse(legs.x + 14, FLOOR + 8, 210, 24, 0, 0, 7), null, orb(legs.x + 14, FLOOR + 8, 210, '#2a1c5c', 0.95));
      legsAlone(q, t, legs);
    }
    if (crowd > 0) heads(q, t, { y: 1016 + 260 * (1 - crowd) });
  });
  finish(ctx, t, 0.3);
}

// ── 2.36 and 2.37: last year's poster ──
export const POSTER = { x: 640, y: 470, w: 640, h: 800 };
const WALL_FOOT = 872;
/** Last year's robot: the same one down to the belt, below that a broad base on wheels. (x, y) = the ground, h = its height. rolled = metres on the floor turn the wheels */
export function onWheels(ctx, x, y, h, { yaw = 0, rolled = 0, t = 0, l = 1, r = 0.35, shade = 0.5, turn = 0, nod = 0, left, right, flat = null, eyes = 0 } = {}) {
  const k = h / 1000;
  const side = Math.abs(Math.sin((yaw * Math.PI) / 180));
  const half = mix(215, 270, side);
  scaled(ctx, x, y, k, (c) => {
    const [dark, base, lit] = flat ? [flat, flat, flat] : ['#2f3a86', '#a3a8da', '#eceefb'];
    form(c, (q) => { q.moveTo(-74, -470); q.lineTo(74, -470); q.bezierCurveTo(70, -330, 96, -240, 150, -170); q.lineTo(-150, -170); q.bezierCurveTo(-96, -240, -70, -330, -74, -470); q.closePath(); }, base, sh(140, 0, -30, 0, dark, 0.85), sh(-150, 0, -40, 0, lit, 0.9 * l));
    const wheels = side > 0.5 ? [-0.68, 0.68] : [-0.8, 0.8];
    for (const u of wheels) {
      const cx = u * half;
      form(c, (q) => q.ellipse(cx, -58, side > 0.5 ? 58 : 34, 58, 0, 0, 7), flat ?? '#161c54', flat ? null : orb(cx - 18, -84, 44, '#5a68b8', 0.9));
      if (!flat && side > 0.5) for (let i = 0; i < 5; i++) { const a = rolled / 58 + (i * 2 * Math.PI) / 5; form(c, (q) => q.arc(cx + 31 * Math.cos(a), -58 + 31 * Math.sin(a), 8.5, 0, 7), '#aab4ee'); }
    }
    form(c, (q) => q.roundRect(-half, -190, 2 * half, 112, [56, 56, 26, 26]), base, sh(0, -74, 0, -140, dark, 0.8), sh(half, 0, half * 0.2, 0, dark, 0.6), sh(-half, -190, -half * 0.3, -120, lit, l), sh(0, -192, 0, -160, lit, 0.7));
    if (!flat) form(c, (q) => q.roundRect(-half + 34, -112, 2 * half - 68, 12, 6), '#37bde0');
  });
  giant(ctx, x, y - 34 * k, h * 0.985, { only: ['torso', 'left', 'right', 'head'], yaw, turn, nod, left, right, l, r, shade, ground: 0, chest: null, eyes, t, ...(flat ? { mode: 'flat', tint: flat } : {}) });
}
const posterWall = () => still('poster wall', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.1 + 0.9 * Math.exp(-(((x - 700) / 640) ** 2) - ((y - 380) / 520) ** 2), [[0, '#0b103c'], [0.3, '#1b2878'], [0.6, '#3c4bb0'], [0.85, '#7b74c4'], [1, '#c9a3c8']], { grain: 0.32, seed: 23 }), 0, 0);
  const random = prng(12);
  for (let row = 0; row < 18; row++) { // bricks
    const y = row * 50;
    form(c, (q) => q.rect(0, y, W, 4), rgba('#0b103c', 0.45));
    for (let i = -1; i < 17; i++) {
      const x = i * 122 + (row % 2) * 61;
      form(c, (q) => q.rect(x, y, 4, 50), rgba('#0b103c', 0.45));
      if (random() < 0.24) form(c, (q) => q.rect(x + 4, y + 4, 118, 46), rgba(random() < 0.5 ? '#0f1650' : '#a9a0dc', 0.16));
    }
  }
  form(c, (q) => q.rect(0, WALL_FOOT, W, 220), '#232c7c', orb(760, 860, 900, '#a98bc4', 0.75), sh(0, 1090, 0, 960, '#0a0e38', 0.9));
  form(c, (q) => q.rect(0, WALL_FOOT - 12, W, 18), '#0f1548', sh(0, WALL_FOOT - 12, 0, WALL_FOOT, '#5a5cb4', 0.7));
});
/** What is printed on it. bot = false: he has rolled out, his place is white paper */
const posterPrint = (bot) => still(`poster ${bot}`, (c) => {
  const { w, h } = POSTER;
  form(c, (q) => q.rect(0, 0, w, h), '#f1e7cf', sh(w, h, w * 0.4, h * 0.4, '#c9a9c0', 0.7), sh(0, 0, 200, 200, '#fffdf2', 0.8));
  form(c, (q) => q.rect(26, 26, w - 52, h - 52), '#2f8fae', orb(w / 2, 400, 380, '#8fe0e4', 0.95), sh(0, h - 26, 0, h - 330, '#0f4f7c', 0.9));
  for (let i = 0; i < 20; i++) { const a = (i / 20) * 2 * Math.PI; within(c, (q) => q.rect(26, 26, w - 52, h - 52), (q) => form(q, [[w / 2, 420], [w / 2 + 900 * Math.cos(a), 420 + 900 * Math.sin(a)], [w / 2 + 900 * Math.cos(a + 0.15), 420 + 900 * Math.sin(a + 0.15)]], rgba('#dff7f4', 0.2))); }
  form(c, (q) => q.ellipse(w / 2, 664, 200, 20, 0, 0, 7), rgba('#07304f', bot ? 0.55 : 0.12));
  if (bot) onWheels(c, w / 2, 668, 560, { l: 1, r: 0.3 });
  else onWheels(c, w / 2, 668, 560, { flat: '#8fd3d8' });
  form(c, (q) => q.rect(26, h - 118, w - 52, 92), '#0f2f66');
  type(c, 'A YEAR AGO: WHEELS', w / 2, h - 56, { size: 45, font: 'sans', weight: 800, sp: 2, color: '#fff3cf', align: 'center' });
}, POSTER.w, POSTER.h, 1.4);
/** The poster on its wall, curl 0..1 = its upper right corner hangs forward */
function poster(ctx, t, { bot = true, curl = 0.7 } = {}) {
  const { x, y, w, h } = POSTER;
  const [x0, y0, x1, y1] = [x - w / 2, y - h / 2, x + w / 2, y + h / 2];
  const c0 = 150 * (curl + 0.07 * Math.sin(t * 1.7));
  form(ctx, [[x0 + 16, y0 + 20], [x1 + 18, y0 + 20 + c0], [x1 + 18, y1 + 22], [x0 + 16, y1 + 22]], rgba('#070b30', 0.6));
  within(ctx, [[x0, y0], [x1 - c0, y0], [x1, y0 + c0], [x1, y1], [x0, y1]], (c) => c.drawImage(posterPrint(bot), x0, y0, w, h));
  if (c0 > 2) {
    form(ctx, [[x1 - c0, y0], [x1, y0 + c0], [x1 - c0 * 1.1 - 14, y0 + c0 * 1.36]], rgba('#07304f', 0.45));
    form(ctx, (q) => { q.moveTo(x1 - c0, y0); q.quadraticCurveTo(x1 - c0 * 0.2, y0 + c0 * 0.2, x1, y0 + c0); q.quadraticCurveTo(x1 - c0 * 0.55, y0 + c0 * 0.9, x1 - c0 * 1.02, y0 + c0 * 1.12); q.quadraticCurveTo(x1 - c0 * 1.12, y0 + c0 * 0.5, x1 - c0, y0); q.closePath(); }, '#efe4cc', sh(x1 - c0 * 0.35, y0 + c0 * 0.35, x1 - c0 * 0.8, y0 + c0 * 0.85, '#a98fb4', 0.95), sh(x1 - c0 * 1.1, y0 + c0 * 1.1, x1 - c0 * 0.85, y0 + c0 * 0.8, '#ffffff', 0.8));
  }
}
/**
 * out 0..1 = he rolls out of the poster onto the pavement · push = seconds since you threw yourself against him (< 0 not yet) · stand 0..1 = the triangle he stands on glows · words 0..1 · print = false: the wall without the poster
 */
export const ROLLED = { x: 1330, y: 962, h: 800 };
export function lastYear(ctx, t, { out = 0, push = -1, stand = 0, words: said = 0, curl = 0.7, cam = [0, 0, 1] } = {}) {
  placed(ctx, [960 + cam[0], 540 + cam[1]], cam[2], [960, 540], (q) => {
    q.drawImage(posterWall(), 0, 0);
    within(q, [[520, -20], [700, -20], [1300, 880], [60, 880]], (c) => halo(c, 610, 60, 900, '#ffe3ae', 0.22, { grain: 0.4, flat: 0.2 }));
    poster(q, t, { bot: out <= 0, curl });
    const u = s2(out);
    const [x, y, h] = [mix(POSTER.x, ROLLED.x, u), mix(POSTER.y - POSTER.h / 2 + 668, ROLLED.y, u ** 0.8), mix(560, ROLLED.h, u)];
    const rock = push > 0 ? 0.012 * ring(push, 5, 5) : 0;
    if (stand > 0) {
      const [a, b, d] = [[x - 330, y - 22], [x + 330, y - 22], [x + 40, y + 56]];
      halo(q, x, y + 10, 460, '#8fe6ff', 0.55 * stand, { grain: 0.4 });
      form(q, [a, b, d], rgba('#37bde0', 0.9 * stand), orb(x, y + 10, 300, '#ecfcff', 0.95 * stand));
    }
    if (out > 0) {
      form(q, [[x - 220 * h / 800, y - 14], [x + 225 * h / 800, y - 14], [x + 470 * h / 800, y + 50], [x - 30, y + 50]], rgba('#070b30', 0.62 * clamp(u * 3)));
      q.save(); q.translate(x, y); q.rotate(rock); q.translate(-x, -y);
      onWheels(q, x, y, h, { yaw: mix(0, 76, s2(lin(0.15, 0.8, out))), rolled: (x - POSTER.x) * 1000 / h, t, nod: 0.25 * lin(0.1, 0.6, push), turn: 0 });
      q.restore();
    }
    if (push > -0.6) shoulderPush(q, t, x - 250 * h / 800, push);
    if (said > 0) {
      type(q, 'LG:', 1130, 118, { size: 40, font: 'sans', weight: 700, sp: 2, color: '#cfd8ff', a: clamp(said * 3) });
      caps(q, 'HARDER TO KNOCK OVER', 1204, 118, 40, said * 3 - 0.6, { color: '#fff3cf' });
    }
  });
  finish(ctx, t, 0.3);
}
/** You throw yourself against it with your shoulder. Nothing tips, but your shoes slip away behind you */
function shoulderPush(ctx, t, x, since) {
  const [y, h] = [976, 310];
  const run = clamp((since + 0.6) / 0.6);
  const on = since > 0;
  const slip = on ? 30 * Math.abs(Math.sin(since * 7)) * Math.min(1, since * 4) : 0;
  const tilt = mix(0.1, 0.5, s2(clamp(since * 7 + 1)));
  const px = x + 36 - 440 * (1 - run) ** 1.3 - slip;
  castGround(ctx, px + 40, y, 120, -0.1);
  ctx.save();
  ctx.translate(px, y);
  ctx.rotate(tilt);
  personS(ctx, 0, 0, h, { t, ...WHO.you, ph: on ? since * 2.2 : (since + 0.6) * 2.2, amp: on ? 0.75 : 1, bow: 0.12, wind: 0.6 * (1 - run), arms: since > -0.16 ? 'open' : 'down', act: 0.55, nod: -0.3, l: 0.9, r: 0.5 });
  ctx.restore();
}

/** A picture on a wall that runs away from us to the side: left edge x0 from y0 to y1, right edge x1 from y2 to y3. shift = how far it is still pushed out to the right, 0..1 of its width */
export function slanted(ctx, picture, [x0, y0, y1], [x1, y2, y3], { shift = 0, strips = 150 } = {}) {
  const [near, far] = [y1 - y0, y3 - y2];
  const screen = (v) => (1 / mix(1 / near, 1 / far, v) - near) / (far - near); // share of the wall → share of the picture
  for (let i = 0; i < strips; i++) {
    const [v0, v1] = [i / strips, (i + 1) / strips];
    if (v0 + 1e-6 < shift) continue;
    const [a, b] = [screen(v0), screen(v1)];
    const [ax, bx] = [mix(x0, x1, a), mix(x0, x1, b)];
    const m = (a + b) / 2;
    const [top, low] = [mix(y0, y2, m), mix(y1, y3, m)];
    ctx.drawImage(picture, Math.max(0, v0 - shift) * picture.width, 0, picture.width / strips, picture.height, ax, top, bx - ax + 0.8, low - top);
  }
}

// ── 2.38: the marquee ──
/** Its face on the screen, left edge near, right edge far */
export const FACE = { left: [250, 60, 640], right: [1700, 236, 606] };
const SIGN = { w: 1500, h: 560 };
const faceAt = (u, v) => { const { left, right } = FACE; const [near, far] = [left[2] - left[1], right[2] - right[1]]; const m = (1 / mix(1 / near, 1 / far, u) - near) / (far - near); return [mix(left[0], right[0], m), mix(mix(left[1], right[1], m), mix(left[2], right[2], m), v)]; };
export const faceQuad = () => [faceAt(0, 0), faceAt(1, 0), faceAt(1, 1), faceAt(0, 1)];
/** The rail that stays empty, middle on the screen */
export const EMPTY_RAIL = faceAt(0.76, 0.955);
const signBoard = () => still('marquee board', (c) => {
  const { w, h } = SIGN;
  form(c, (q) => q.rect(0, 0, w, h), '#ffe6ad', orb(w * 0.4, h * 0.5, 760, '#fffbe6', 0.95), sh(w, 0, w * 0.6, 0, '#e9b06a', 0.6), sh(0, h, 0, h * 0.75, '#efbd78', 0.6));
  for (const y of [202, 376, 536]) form(c, (q) => q.rect(0, y, w, 13), '#a9713f', sh(0, y, 0, y + 7, '#fff4cc', 0.9), sh(0, y + 13, 0, y + 6, '#5d3a30', 0.8));
}, SIGN.w, SIGN.h, 1);
const signRow = (text, y, size, sp) => still(`marquee row ${text}`, (c) => {
  let x = 60;
  const random = prng(text.length);
  for (const letter of text) { // every letter is a plate of its own, not one hangs quite straight
    scaled(c, x, y + 4 * (random() - 0.5), 1, (q) => type(q, letter, 0, 0, { size, font: 'sans', weight: 800, color: '#1b1746' }), 0.02 * (random() - 0.5));
    x += widthOf(c, letter, { size, font: 'sans', weight: 800 }) + sp;
  }
}, SIGN.w, SIGN.h, 1);
const ROWS = [['LEGS', 200, 222, 22], ['ANNOUNCED IN DECEMBER', 368, 88, 5], ['IN YOUR HOME:', 528, 98, 5]];
const marqueeStreet = () => still('marquee street', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.1 + 0.5 * Math.exp(-(((x - 900) / 900) ** 2) - ((y - 700) / 380) ** 2), [[0, '#080c2c'], [0.3, '#131d66'], [0.6, '#2f3c9c'], [1, '#8a6ab8']], { grain: 0.32, seed: 51 }), 0, 0);
  const random = prng(5);
  for (let i = 0; i < 60; i++) form(c, (q) => q.arc(W * random(), 420 * random(), 1 + 1.6 * random(), 0, 7), rgba('#dfe6ff', 0.3 + 0.5 * random()));
  // the front of the cinema, it runs away to the right
  form(c, [[0, -20], [360, -20], [1660, 150], [1720, 150], [1720, 830], [0, 960]], '#1a2470', sh(0, 0, 900, 0, '#0c1244', 0.8), orb(900, 700, 760, '#b0784f', 0.75));
  for (let i = 0; i < 9; i++) { const u = i / 9; form(c, [[mix(0, 1720, u), mix(-20, 150, u)], [mix(0, 1720, u) + 5, mix(-20, 150, u)], [mix(0, 1720, u) + 5, mix(960, 830, u)], [mix(0, 1720, u), mix(960, 830, u)]], '#0e1550'); }
  for (const [x0, x1, y0, y1, y2, y3] of [[640, 860, 660, 911, 652, 895], [890, 1080, 652, 893, 646, 879]]) form(c, [[x0, y0], [x1, y2], [x1, y3], [x0, y1]], '#f0b454', sh(0, y1, 0, y0, '#a9583f', 0.8), orb(x0 + 90, y0 + 60, 160, '#fff0c0', 0.9));
  form(c, [[0, 960], [1720, 830], [W, 830], [W, H], [0, H]], '#1f2a80', orb(900, 900, 760, '#e8a860', 0.85), sh(0, 1090, 0, 980, '#0b1040', 0.9));
  form(c, [[0, 1040], [W, 905], [W, 915], [0, 1056]], '#0d1450');
  for (const [x, y, h, w] of [[1760, 830, 420, 200]]) { form(c, (q) => q.rect(x, y - h, w, h), '#0c1246', sh(x, 0, x + 90, 0, '#2c3890', 0.8)); for (let i = 0; i < 8; i++) if (random() < 0.5) form(c, (q) => q.rect(x + 30 + (i % 3) * 48, y - h + 50 + Math.floor(i / 3) * 90, 22, 36), '#eeb964'); }
});
/** rows = [0..1, 0..1, 0..1] how far each line is pushed onto its rail · tap = seconds of tapping · tint = [colour, 0..1] over the face, for the way in */
export function marquee(ctx, t, { rows = [1, 1, 1], tint = null, cam = [0, 0, 1], foot = 1 } = {}) {
  placed(ctx, [960 + cam[0], 540 + cam[1]], cam[2], [960, 540], (q) => {
    q.drawImage(marqueeStreet(), 0, 0);
    const [a, b, d, e] = faceQuad();
    // the underside with its lamps
    const back = [[1660, 640], [470, 740]];
    form(q, [e, d, ...back], '#5a3f7c', sh(0, 600, 0, 740, '#ffcf86', 0.9));
    for (let row = 0; row < 3; row++) for (let i = 0; i < 13; i++) {
      const [u, v] = [(i + 0.5) / 13, (row + 0.5) / 3];
      const top = faceAt(u, 1);
      const x = mix(top[0], mix(back[1][0], back[0][0], (top[0] - 250) / 1450), v);
      const y = mix(top[1], mix(back[1][1], back[0][1], (top[0] - 250) / 1450), v);
      put(q, bulb((Math.floor(t * 5) + i + row) % 5 !== 0), x, y, mix(70, 38, u) * mix(1, 0.8, v));
    }
    halo(q, 960, 380, 1000, '#ffc26a', 0.42, { grain: 0.35 });
    form(q, [[a[0] - 26, a[1] - 26], [b[0] + 14, b[1] - 16], [d[0] + 14, d[1] + 12], [e[0] - 26, e[1] + 22]], '#23308f', sh(0, 40, 0, 200, '#6f86ee', 0.8), sh(200, 0, 420, 0, '#8ea2ff', 0.7));
    slanted(q, signBoard(), FACE.left, FACE.right);
    within(q, [a, b, d, e], (c) => ROWS.forEach((row, i) => { if (rows[i] > 0) slanted(c, signRow(...row), FACE.left, FACE.right, { shift: Math.round((1 - rows[i]) * 150) / 150 }); }));
    if (tint?.[1] > 0) form(q, [a, b, d, e], rgba(tint[0], tint[1]));
    for (let i = 0; i <= 26; i++) { const [x, y] = faceAt(i / 26, 0); put(q, bulb((Math.floor(t * 5) + i) % 4 !== 0), x, y - 14, mix(62, 36, i / 26)); }
    if (foot > 0) { // somebody waits under it
      const tap = Math.max(0, Math.sin(t * 8)) * (Math.sin(t * 1.3) > -0.75 ? 1 : 0);
      const [x, y] = [1330, 962];
      form(q, [[x - 70, y - 6], [x + 150, y - 6], [x + 300, y + 96], [x + 10, y + 96]], rgba('#0a0f3c', 0.7));
      within(q, [[x - 260, 655], [x + 400, 640], [x + 400, 1080], [x - 260, 1080]], (c) => giant(c, x + 60, y, 1000, { only: ['legs'], yaw: 38, wide: -0.1, amp: 0.3, ph: mix(0.52, 0.68, tap), l: 1, r: 0.3, shade: 0.55, ground: 0 }));
    }
  });
  finish(ctx, t, 0.3);
}

// ── 2.39 and 2.40: the arm over the carpet ──
/** The sprue bar over the carpet: middle, thickness */
export const BAR_AT = { y: 84, thick: 96 };
const PILE = ['#243a9e', '#3a56c4', '#5876dc', '#7f98ee'];
const pile = (row) => still(`carpet ${row}`, (c) => { // blades of wool, thick as grass, the sun comes flat from the right
  const random = prng(60 + row);
  const [step, tall, wide] = [[13, 74, 11], [19, 118, 16], [27, 170, 24], [40, 250, 36]][row];
  for (let layer = 0; layer < 3; layer++) {
    form(c, (q) => {
      for (let x = -40; x < 2140; x += step * (0.7 + 0.6 * random())) {
        const h = tall * (0.7 + 0.5 * random()) * (1 - 0.12 * layer);
        const lean = (random() - 0.4) * wide * 2.4;
        const y = 300;
        q.moveTo(x - wide / 2, y + 90);
        q.quadraticCurveTo(x - wide * 0.6 + lean * 0.3, y - h * 0.5, x + lean - wide * 0.24, y - h);
        q.quadraticCurveTo(x + lean, y - h - wide * 0.5, x + lean + wide * 0.24, y - h);
        q.quadraticCurveTo(x + wide * 0.7 + lean * 0.3, y - h * 0.5, x + wide / 2, y + 90);
        q.closePath();
      }
    }, mixHex(PILE[row], '#16226e', 0.42 - 0.2 * layer), sh(0, 300 - tall * 1.3, 0, 300 - tall * 0.42, layer === 2 ? '#ffd79a' : '#a9a0e0', 0.85), sh(0, 380, 0, 300 - tall * 0.3, '#111a5c', 0.9));
  }
  form(c, (q) => q.rect(-40, 330, 2180, 300), mixHex(PILE[row], '#111a5c', 0.72));
}, 2100, 560);
const sunnyRoom = () => still('sunny room', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.5 + 0.55 * Math.exp(-(((x - 1560) / 700) ** 2) - ((y - 420) / 460) ** 2) - 0.28 * lin(700, 0, x), [[0, '#7a5a9c'], [0.35, '#b57fa4'], [0.62, '#eab184'], [0.85, '#ffd996'], [1, '#fff4cc']], { grain: 0.3, seed: 71 }), 0, 0);
  for (const [x, w, y, h] of [[180, 330, 330, 330], [1180, 270, 250, 420]]) form(c, (q) => q.roundRect(x, y, w, h, 60), rgba('#8a5f98', 0.32), sh(x + w, 0, x, 0, '#ffdba0', 0.4)); // legs of chairs, far out of focus
  form(c, (q) => q.rect(0, 640, W, 60), rgba('#fff0cf', 0.55));
});
/** Snips: (x, y) = the point where they cut, size = their length, open 0..1 */
function snips(ctx, x, y, size, open, rot) {
  scaled(ctx, x, y, size / 1000, (c) => {
    for (const side of [-1, 1]) scaled(c, 260, 0, 1, (q) => {
      form(q, (z) => blob(z, [[-268, 4 * side], [-150, side * 62], [20, side * 58], [60, side * 10], [-40, -side * 18]], { k: 0.35 }), '#8d99d8', sh(-200, 60 * side, 0, -40 * side, '#2f3a86', 0.8), sh(-268, -30, -60, 10, '#ffffff', 0.9));
      form(q, (z) => blob(z, limb([[30, side * 6], [260, side * 120], [520, side * 150], [740, side * 96]], [40, 46, 44, 34], 30)), '#f0a53c', sh(740, side * 220, 200, side * 60, '#8a4a2c', 0.8), sh(0, -60, 200, 40, '#ffe2a0', 0.8));
    }, side * 0.24 * open);
    form(c, (q) => q.arc(262, 0, 34, 0, 7), '#5a68b4', orb(252, -10, 24, '#ffffff', 0.9));
  }, rot);
}
/** The vacuum, flat as a coin. (x, y) = the ground under its middle, w = its width */
export function vacuum(ctx, x, y, w, { t = 0, flat = null } = {}) {
  scaled(ctx, x, y, w / 1000, (c) => {
    if (flat) { form(c, (q) => q.roundRect(-500, -176, 1000, 160, 60), flat); form(c, (q) => q.roundRect(-150, -232, 300, 70, 30), flat); return; }
    form(c, (q) => q.roundRect(-500, -150, 1000, 134, [40, 40, 60, 60]), '#4a58ac', sh(-500, 0, -40, 0, '#1a2470', 0.9), sh(0, -16, 0, -90, '#141c5e', 0.9), sh(500, 0, 250, 0, '#ffcf8e', 0.8));
    form(c, (q) => q.ellipse(0, -150, 500, 54, 0, 0, 7), '#aab2e6', sh(-500, 0, 60, 0, '#5160b4', 0.8), sh(500, -190, 160, -140, '#fff0cc', 0.95));
    form(c, (q) => q.roundRect(-150, -232, 300, 86, 40), '#7f8cd2', sh(-150, 0, 40, 0, '#2f3a86', 0.8), sh(150, 0, 40, 0, '#ffe0a8', 0.8));
    form(c, (q) => q.roundRect(-300, -92, 600, 16, 8), '#8fe6ff');
    halo(c, 0, -84, 420, '#37bde0', 0.32 + 0.1 * Math.sin(3 * t), { grain: 0.2 });
  });
}
/** Upper arm from the shoulder to the elbow, in the shell of the robot, light from the right */
function upperArm(ctx, from, to, r) {
  const outline = limb([from, [mix(from[0], to[0], 0.5), mix(from[1], to[1], 0.5)], to], [r * 0.8, r, r * 0.62], 30);
  const [nx, ny] = [-(to[1] - from[1]), to[0] - from[0]];
  const long = Math.hypot(nx, ny);
  const mid = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2];
  const s = nx > 0 ? 1 : -1;
  form(ctx, (c) => blob(c, outline), '#9a9ed4', sh(mid[0] - (s * nx / long) * r, mid[1] - (s * ny / long) * r, mid[0], mid[1], '#4b4f98', 0.95), sh(mid[0] + (s * nx / long) * r, mid[1] + (s * ny / long) * r, mid[0] + (s * nx / long) * r * 0.2, mid[1] + (s * ny / long) * r * 0.2, '#ffe6bc', 0.9));
  form(ctx, (c) => c.arc(...to, r * 0.56, 0, 7), '#20285f', orb(to[0] + r * 0.2, to[1] - r * 0.2, r * 0.5, '#5a68b8', 0.9));
}
const ARM_SIZE = 330;
const saleSign = (ctx, x, y, w, rot) => scaled(ctx, x, y, w / 1000, (c) => {
  form(c, (q) => q.roundRect(-484, 14, 1000, 480, 40), rgba('#2a2468', 0.4));
  form(c, (q) => q.roundRect(-500, 0, 1000, 470, 40), '#fff3d2', sh(-500, 470, -100, 200, '#c3a3c4', 0.75), sh(500, 0, 200, 120, '#ffffff', 0.9));
  form(c, (q) => { q.roundRect(-466, 34, 932, 402, 24); q.roundRect(-452, 48, 904, 374, 16); }, null);
  type(c, 'FOR SALE', 0, 304, { size: 166, font: 'sans', weight: 800, sp: 6, color: '#2b1c5a', align: 'center' });
}, rot);
/**
 * hang = seconds since it swings on the bar · cut = seconds since the snips closed (< 0 not yet, the snips come) · drop 0..1 = it falls into the carpet
 * ride 0..1 = a vacuum carries it from the right into the middle · dive 0..1 = the hand goes down into the wool, up 0..1 = and holds up a sock · bar = false: the bar is drawn by somebody else
 */
export function overTheCarpet(ctx, t, { cut = -9, drop = 0, ride = 0, dive = 0, up = 0, sign = 1, bar = true, sockOn = true, cam = [0, 0, 1] } = {}) {
  placed(ctx, [960 + cam[0], 540 + cam[1]], cam[2], [960, 540], (q) => {
    q.drawImage(sunnyRoom(), 0, 0);
    const row = (i, y, speed) => q.drawImage(pile(i), -90 + 9 * Math.sin(t * speed + i), y - 300, 2100, 560);
    row(0, 850, 0.7);
    row(1, 905, 0.8);
    const swing = 0.05 * Math.sin(t * 2.1) * (1 - drop);
    if (ride <= 0) {
      const y0 = 74 + 1050 * drop * drop;
      const x = 960;
      if (bar) hangingBar(q, cut);
      q.save(); q.translate(x, y0); q.rotate(swing + 0.5 * drop);
      const [elbow, wrist] = [[26, 262], [-10, 446]];
      upperArm(q, [0, 130], elbow, 84);
      const o = { kind: 'robot', side: 'right', pose: POSE.pinch, yaw: 98, roll: 176, elbow, l: 0.25, r: 1, shade: 0.7 };
      if (sign > 0) saleSign(q, -10, 556, 480, -swing * 1.4 + 0.02);
      hand(q, ...wrist, 276, o);
      q.restore();
      if (cut > -0.7 && cut < 0.8) { // the snips come from the right
        const near = s2(lin(-0.7, -0.15, cut)) * (1 - s2(lin(0.3, 0.8, cut)));
        snips(q, 1000 + 800 * (1 - near), 190 - 30 * (1 - near), 460, cut < 0 ? 1 - 0.0 : 1 - lin(0, 0.08, cut), -0.28);
      }
    } else {
      const x = mix(2300, 960, s2(ride));
      const bump = 5 * Math.sin(x / 42);
      const y = 893 + bump;
      if (bar) hangingBar(q, 9);
      const shoulder = [x, y - 176];
      const down = s2(dive) * (1 - s2(up));
      const high = s2(up);
      const wrist = [x + mix(-120, -300, down) + 20 * high, mix(y - 440, y - 90, down) - 50 * high + 6 * Math.sin(3 * t)];
      const elbow = [x + mix(150, 60, down) + 40 * high, mix(y - 400, y - 440, down) + 20 * high];
      upperArm(q, shoulder, elbow, 78);
      vacuum(q, x, y + 10, 720, { t });
      const held = (high > 0 || dive >= 1) && sockOn;
      const o = { kind: 'robot', side: 'right', pose: held ? POSE.pinch : mixPose(POSE.rest, POSE.pinch, down * 0.6), yaw: 98, roll: mix(-50, -128, down) * (1 - high) - 62 * high, elbow, l: 0.25, r: 1, shade: 0.7 };
      const pinch = handAt(...wrist, ARM_SIZE * 0.94, o);
      const tip = [(pinch.index[0] + pinch.thumb[0]) / 2, (pinch.index[1] + pinch.thumb[1]) / 2];
      if (held) scaled(q, tip[0] + 6, tip[1] - 6, 1, (c) => sock(c, 0, 132, 300, { foot: mix(60, 28, high), sway: 14 * Math.sin(5 * t), l: 0.3, r: 1, shade: 0.7, fat: 0.55 }), 0.1 * Math.sin(5 * t - 0.6));
      hand(q, ...wrist, ARM_SIZE * 0.94, o);
    }
    row(2, 1020, 0.95);
    row(3, 1120, 1.1);
    halo(q, 1700, 420, 760, '#ffe2a4', 0.3, { grain: 0.35 });
  });
  finish(ctx, t, 0.24);
}
function hangingBar(q, cut) {
  const { y, thick } = BAR_AT;
  form(q, (c) => c.roundRect(-60, y - thick / 2, W + 120, thick, 20), '#5a78e8', sh(0, y + thick / 2, 0, y, '#26389c', 0.95), sh(0, y - thick / 2, 0, y - 6, '#cfdcff', 0.95), sh(W, 0, 900, 0, '#ffd9a0', 0.4));
  raised(q, '2  ARM', 420, y + 22, 62);
  for (const x of [900, 1012]) form(q, (c) => c.roundRect(x - 13, y + thick / 2 - 8, 26, cut < 0 ? 104 : 34, 10), '#5a78e8', sh(x + 13, 0, x - 2, 0, '#cfdcff', 0.9), sh(x - 13, 0, x, 0, '#26389c', 0.9));
}

/** The stage curtain, pulled to the right by its left edge x. Its folds are pushed together there */
export function curtain(ctx, t, x) {
  const wide = 300;
  form(ctx, [[x - 60, 0], [x + 30, 0], [x + 30, H], [x - 160, H]], rgba('#070a22', 0.45));
  for (let i = 0; i < 6; i++) {
    const [x0, x1] = [x + (i / 6) * wide, x + ((i + 1) / 6) * wide + 8];
    const sway = 26 * Math.sin(t * 5 - i * 0.7);
    form(ctx, (q) => { q.moveTo(x0, -20); q.quadraticCurveTo(x0 - 40, 540, x0 + sway - 70, H + 20); q.lineTo(x1 + sway - 70, H + 20); q.quadraticCurveTo(x1 - 40, 540, x1, -20); q.closePath(); }, '#5a4bb0', sh(x1, 0, x0 + 10, 0, '#1a1a62', 0.95), sh(x0 - 30, 0, x0 + 26, 0, '#e3a8c0', 0.8));
  }
}

// ── 2.41 and 2.42: California is a sponge ──
export const SPONGE = { x: 1010, y: 505, h: 930 };
const spongeRoom = () => still('sponge room', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.06 + 0.8 * Math.exp(-(((x - 180) / 760) ** 2) - ((y - 330) / 620) ** 2), [[0, '#080c2e'], [0.3, '#10206e'], [0.6, '#1f51a8'], [0.85, '#3f93cf'], [1, '#8fd6ee']], { grain: 0.34, seed: 83 }), 0, 0);
  form(c, (q) => q.rect(0, 930, W, 200), '#0d1a5c', orb(520, 950, 760, '#4fa9d8', 0.7), sh(0, 1090, 0, 1000, '#060a28', 0.9));
});
/** Places along the coast, from the north to the south, where it foams */
const SHORE = [[-392, -430], [-372, -300], [-352, -190], [-292, -60], [-214, 60], [-150, 190], [-70, 300], [30, 336], [110, 400], [160, 480]];
/** Everybody who comes with it, cut out of paper: x = the middle, y = the line they stand on, h = height of the small ones. open 0..1 */
function crewOfFoam(ctx, x, y, h, t, open) {
  garland(ctx, x, y, h, t, { gap: 1.3 * h, step: 0.5 * h, open: (k) => lin(0.22 * k, 0.22 * k + 0.55, open), wind: 1.1, shadow: null });
  const tall = still('paper giant', (c) => {
    c.translate(300, 1010);
    const pose = { ground: 0, chest: null, eyes: 0, mode: 'flat' };
    giant(c, 0, 0, 1000, { ...pose, tint: '#dfe6fb' });
    within(c, (q) => q.rect(0, -1010, 300, 1020), (q) => giant(q, 0, 0, 1000, { ...pose, tint: '#aebbec' }));
    const { visor } = { visor: [0, -905] };
    form(c, (q) => q.roundRect(visor[0] - 62, visor[1] - 34, 124, 68, 32), '#2443ad');
    const grip = giantAt(0, 0, 1000, pose).hands.left.grip;
    scaled(c, grip[0], grip[1] + 118, 1, (q) => { form(q, [[-78, -70], [78, -70], [58, 78], [-58, 78]], '#2443ad', sh(-80, 0, 20, 0, '#6f8ff0', 0.8)); q.strokeStyle = '#2443ad'; q.lineWidth = 9; q.beginPath(); q.arc(0, -70, 74, Math.PI, 0); q.stroke(); });
  }, 600, 1240);
  const u = s2(lin(0, 0.4, open));
  if (u <= 0) return;
  for (const side of [-1, 1]) {
    const big = 1.62 * h;
    ctx.save();
    ctx.translate(x + side * 0.47 * h * u, y + 6);
    ctx.transform(u * side * -1, 0, 0.03 * Math.sin(t * 2 + side), 1, 0, 0);
    ctx.drawImage(tall, -0.3 * big, -1.01 * big, 0.6 * big, 1.24 * big);
    ctx.restore();
  }
}
/** squeeze 0..1 = the hand presses · grown 0..1 = foam along the coast · pile 0..1 = foam on the ground · crew 0..1 = the paper people unfold · hands = false: without the hand · arrives 0..1 = hand on its way */
export function californiaSponge(ctx, t, { squeeze = 0, grown = 0, pile: heap = 0, crew = 0, arrives = 1, cam = [0, 0, 1], runs = 0 } = {}) {
  placed(ctx, [960 + cam[0], 540 + cam[1]], cam[2], [960, 540], (q) => {
    q.drawImage(spongeRoom(), 0, 0);
    const { x, y, h } = SPONGE;
    const k = h / 1000;
    within(q, [[-80, 120], [-80, 700], [1500, 1100], [1500, -200]], (c) => halo(c, 60, 380, 1300, '#ffe9bb', 0.16, { grain: 0.4, flat: 0.2 }));
    form(q, [[x - 160 * k, 956], [x + 430 * k, 946], [x + 1100 * k, 1010], [x + 300 * k, 1040]], rgba('#050824', 0.75));
    const fingers = { kind: 'robot', side: 'right', pose: mixPose(POSE.open, POSE.clasp, 0.35 + 0.4 * squeeze), yaw: 200, roll: -84 };
    const hx = x + mix(430, 262, bk(clamp(arrives), 0.6)) * k + 1000 * (1 - s2(arrives)) - 34 * squeeze;
    const at = [hx, y + 60 * k];
    const look = { ...fingers, elbow: [at[0] + 800, at[1] + 330], l: 0.9, r: 0.15, shade: 0.8 };
    if (arrives > 0) hand(q, ...at, 520, { ...look, only: 'behind' });
    coastSponge(q, x, y, h, { squeeze: 0.7 * squeeze, wet: 1, thick: [66, 40] });
    if (arrives > 0) hand(q, ...at, 520, { ...look, only: 'before' });
    SHORE.forEach(([px, py], i) => {
      const g = clamp(grown * 1.9 - i * 0.09);
      if (g > 0) foam(q, x + (px - 16) * k * (1 - 0.1 * squeeze), y + (py + 20 + 900 * runs * runs) * k, mix(60, 118, ((i * 7) % 5) / 4) * (0.5 + 0.5 * g) * (1 - 0.4 * runs), { n: 15, grown: g, seed: 5 + i, t, flat: 0.8 });
    });
    for (let i = 0; i < 8; i++) { // it drips
      const [px, py] = SHORE[(i * 3) % SHORE.length];
      const u = (t * 0.9 + i * 0.37) % 1;
      const fall = py * k + y + 40 + 760 * u * u;
      if (squeeze > 0.1 && fall < 952) form(q, (c) => c.ellipse(x + px * k - 8, fall, 7, 13, 0, 0, 7), '#d9f4ff');
    }
    if (heap > 0 && runs < 1) for (let i = 0; i < 9; i++) foam(q, 60 + i * 225, 1010 + 14 * Math.sin(i * 2.2) + 300 * runs, 175, { n: 14, grown: clamp(heap * 1.8 - Math.abs(i - 3.4) * 0.14), seed: 30 + i, t, flat: 0.45 });
    if (crew > 0) crewOfFoam(q, 960, 960 + 500 * runs, 330, t, crew);
    if (heap > 0 && runs < 1) for (let i = 0; i < 8; i++) foam(q, 170 + i * 232, 1066 + 300 * runs, 165, { n: 12, grown: clamp(heap * 1.8 - Math.abs(i - 3) * 0.14), seed: 50 + i, t: t + 1, flat: 0.45 });
  });
  finish(ctx, t, 0.26);
}

// ── 2.43 and 2.44: by invitation only ──
/** The card on your mat, its middle and size in the still picture */
export const CARD = { x: 960, y: 912, w: 470, h: 250 };
const PAIR = [{ x: 560, y: 962, h: 925 }, { x: 1360, y: 962, h: 925 }];
const morningPorch = () => still('morning porch', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.3 + 0.5 * lin(0, 760, y) + 0.45 * Math.exp(-(((x - 960) / 480) ** 2) - ((y - 700) / 330) ** 2), [[0, '#2a48b4'], [0.3, '#4f74d4'], [0.55, '#a394d2'], [0.78, '#f2b792'], [0.92, '#ffdf9e'], [1, '#fff6d6']], { grain: 0.3, seed: 91 }), 0, 0);
  const random = prng(44);
  for (const [y, tone, lit, n] of [[742, '#7a78c0', '#e9b0a4', 5], [786, '#4a58ac', '#c793b4', 6]]) form(c, (q) => { q.moveTo(-40, H); q.lineTo(-40, y); for (let i = 0; i < n; i++) q.quadraticCurveTo(((i + 0.5) * 2000) / n - 40, y - 60 - 60 * random(), ((i + 1) * 2000) / n - 40, y - 10 * random()); q.lineTo(1990, H); q.closePath(); }, tone, sh(0, y - 120, 0, y + 30, lit, 0.85));
  form(c, [[-20, 846], [W + 20, 846], [W + 20, H + 20], [-20, H + 20]], '#5a5fb4', orb(960, 850, 900, '#ffd9a0', 0.95), sh(0, H, 0, 960, '#28307e', 0.75));
  for (let i = -8; i <= 8; i++) form(c, [[960 + i * 128, 846], [960 + i * 128 + 3, 846], [960 + i * 250 + 7, H + 20], [960 + i * 250, H + 20]], rgba('#343a90', 0.8));
  // the mat
  const at = (u, v) => [960 + (u * mix(560, 860, v)), mix(884, 1092, v)];
  for (let i = 0; i < 15; i++) form(c, [at(-1 + (i * 2) / 15, 0), at(-1 + ((i + 1) * 2) / 15, 0), at(-1 + ((i + 1) * 2) / 15, 1), at(-1 + (i * 2) / 15, 1)], i % 2 ? '#f3e4c4' : '#3a55c0', sh(0, 884, 0, 960, i % 2 ? '#fff6dc' : '#7f98ee', 0.7), sh(0, 1100, 0, 1000, '#1c2468', 0.55));
});
const inviteCard = () => still('invitation', (c) => {
  form(c, (q) => q.roundRect(0, 0, 940, 500, 34), '#f0b84c', sh(0, 500, 200, 100, '#8a4f2c', 0.85), sh(300, 0, 500, 260, '#fff0b8', 0.95));
  form(c, (q) => q.roundRect(26, 26, 888, 448, 20), '#fff8e6', sh(0, 500, 300, 200, '#c9a9c8', 0.75), sh(940, 0, 600, 200, '#ffffff', 0.9));
  type(c, 'By invitation', 470, 232, { size: 132, font: 'serif', color: '#2b1c5a', align: 'center' });
  type(c, 'only', 470, 372, { size: 148, font: 'italic', color: '#2b1c5a', align: 'center' });
}, 940, 500, 1.6);
/** A little taximeter that jumps out of a chest. up 0..1, dollars = what it shows */
export function taximeter(ctx, x, y, w, { up = 1, dollars = 50, t = 0 } = {}) {
  if (up <= 0) return;
  scaled(ctx, x, y, (w / 420) * Math.max(0.02, up), (c) => {
    form(c, (q) => q.roundRect(-196, -96, 420, 236, 34), rgba('#0a0f3c', 0.5));
    form(c, (q) => q.roundRect(-210, -118, 420, 236, 34), '#27316f', sh(-210, 118, 0, 0, '#0c1238', 0.9), sh(210, -118, 40, -10, '#ffcf8e', 0.85));
    form(c, (q) => q.roundRect(-184, -92, 368, 184, 20), '#10143f');
    type(c, 'UP TO', -164, -38, { size: 38, font: 'sans', weight: 800, sp: 2, color: '#ffb35c' });
    type(c, `$${Math.round(dollars)}`, 164, 34, { size: 150, font: 'serif', color: '#ffd36b', align: 'right' });
    type(c, '/ HOUR', 164, 78, { size: 38, font: 'sans', weight: 800, sp: 2, color: '#ffb35c', align: 'right' });
    form(c, (q) => q.arc(-140, 58, 13, 0, 7), Math.sin(t * 9) > 0 ? '#ffd36b' : '#7a3b17');
  });
}
/** The board that folds down on two chains. (x, y) = the middle of its upper edge, down 0..1 swings open */
export function foldingSign(ctx, x, y, w, text, { down = 1, swing = 0, size = 74, h = 150, chains = 90 } = {}) {
  if (down <= 0) return;
  const fold = Math.cos((1 - down) * Math.PI / 2);
  const tall = h * fold;
  for (const side of [-1, 1]) form(ctx, [[x + side * w * 0.4 - 3, y - chains], [x + side * w * 0.4 + 3, y - chains], [x + side * w * 0.4 + 3, y + 6], [x + side * w * 0.4 - 3, y + 6]], '#3a2c70');
  ctx.save();
  ctx.translate(x, y);
  ctx.transform(1, 0, swing, fold, 0, 0);
  scaled(ctx, 0, 0, 1, (c) => {
    form(c, (q) => q.roundRect(-w / 2 + 14, 18, w, h, 22), rgba('#0a0f3c', 0.45));
    form(c, (q) => q.roundRect(-w / 2, 0, w, h, 22), '#fff3d2', sh(-w / 2, h, -w / 6, 0, '#d1a9bc', 0.75), sh(w / 2, 0, w / 5, h * 0.7, '#ffffff', 0.9));
    form(c, (q) => { q.roundRect(-w / 2 + 14, 13, w - 28, h - 26, 13); q.roundRect(-w / 2 + 20, 19, w - 40, h - 38, 9); }, null);
    type(c, text, 0, h / 2 + size * 0.36, { size, font: 'sans', weight: 800, sp: size * 0.06, color: '#2b1c5a', align: 'center' });
  });
  ctx.restore();
  void tall;
}
const HELLO = { from: [0.36, 0], who: [WHO.brian, WHO.brenda] };
/**
 * near 0..1 = the camera lies on the mat … 0 = it has climbed up · steps = [0..1, 0..1] each of the two on his way in · meters = [0..1, 0..1] · dollars · lean 0..1 = the people behind their shoulders · sign 0..1, words on it · card 0..1 = it lies there · giants = false
 */
export function byInvitation(ctx, t, { near = 0, steps = [1, 1], meters = [0, 0], dollars = 50, lean = 0, sign = 0, words: text = 'PEOPLE INCLUDED', card = true, giants = true, swing = 0 } = {}) {
  const zoom = mix(1, 1.92, near);
  placed(ctx, [960, mix(540, 545, near)], zoom, [960, mix(540, 1080 - 535 / 1.92, near)], (q) => {
    q.drawImage(morningPorch(), 0, 0);
    if (giants) PAIR.forEach(({ x, y, h }, i) => {
      const u = steps[i];
      if (u <= 0) return;
      const side = i ? 1 : -1;
      const px = x + side * 900 * (1 - s2(u));
      const walks = Math.min(1, 6 * (1 - u)) * (u < 1 ? 1 : 0);
      const pose = { t, yaw: -side * mix(6, 78, s2(clamp((1 - u) * 4))), ph: (px - x) / (GIANT_STRIDE * h) * -side, amp: walks, l: i ? 0.95 : 0.2, r: i ? 0.2 : 0.95, light: '#ffe2a0', shade: 0.8, eyes: 0.9, ground: 0, chest: null, nod: 0.05, sway: 0.4 * Math.sin(t * 1.1 + i) };
      const at = giantAt(px, y, h, pose);
      form(q, [[px - 130, y - 8], [px + 130, y - 8], [px + 150 + (px - 960) * 0.5, H + 60], [px - 250 + (px - 960) * 0.5, H + 60]], null, (c) => halo(c, px + (px - 960) * 0.2, y + 60, 330, '#1a1f6a', 0.8, { op: 'source-over', flat: 0.8, grain: 0.35 }));
      if (lean > 0) { // the people who steer them lean out from behind the shoulder that is turned to the middle
        const [sx, sy] = at.shoulders[i ? 'right' : 'left'] ?? Object.values(at.shoulders)[i ? 0 : 1];
        const out = bk(clamp(lean), 1.1);
        const inner = [px - side * 160, sy];
        void sx;
        q.save();
        q.beginPath();
        q.rect(0, -200, W, sy + 262);
        q.clip();
        q.translate(inner[0] + side * 70 * (1 - out), inner[1] + 130 + 150 * (1 - out));
        q.rotate(-side * 0.32 * out);
        personF(q, 0, 170, 430, { t: t + i, ...HELLO.who[i], arms: 'none', turn: -side * 0.35, l: i ? 0.4 : 0.9, r: i ? 0.9 : 0.4 });
        const look = HELLO.who[i].look;
        const wave = 0.35 * Math.sin(t * 9 + i);
        const [ex, ey] = [-side * 92, -176];
        const palm = [ex + side * 6 + 56 * Math.sin(wave), ey - 132];
        form(q, (c) => blob(c, limb([[-side * 44, -146], [ex, ey + 14], palm], [22, 20, 13], 20)), look.coat[0], sh(ex, ey + 40, ex, ey - 60, look.coat[1], 0.7));
        handShape(q, look, palm[0], palm[1] - 4, -Math.PI / 2 + wave, side, 0.62, side);
        q.restore();
      }
      const grip = at.hands[i ? 'left' : 'right'].grip;
      const out = i ? at.hands.left.grip : at.hands.right.grip;
      const outer = Math.abs(at.hands.left.grip[0] - 960) > Math.abs(at.hands.right.grip[0] - 960) ? at.hands.left.grip : at.hands.right.grip;
      void grip; void out;
      giant(q, px, y, h, pose);
      bucket(q, outer[0], outer[1] + 118, 250, { handle: 90, foam: 0.7, l: pose.l, r: pose.r, shade: 0.7, roll: 3 * Math.sin(t * 2 + i) });
      const chest = at.chest;
      taximeter(q, chest.x, chest.y + 8, 262, { up: meters[i] <= 0 ? 0 : meters[i], dollars, t });
    });
    if (card) {
      const { x, y, w, h } = CARD;
      form(q, [[x - w / 2 + 10, y + h / 2], [x + w / 2 - 10, y + h / 2], [x + w / 2 + 50, y + h / 2 + 50], [x - w / 2 - 50, y + h / 2 + 50]], rgba('#1a1f6a', 0.6));
      scaled(q, x, y, 1, (c) => c.drawImage(inviteCard(), -w / 2, -h / 2, w, h), -0.02);
    }
    if (sign > 0) foldingSign(q, 960, 560, 900, text, { down: sign, swing, size: 78, h: 150, chains: 0 });
  });
  finish(ctx, t, 0.24);
}

// ── 2.45: the same bath twice ──
const ROOM = { w: 890, h: 830, y: 206, k: 0.77, from: 372 };
export const ROOMS = { left: 40, right: 990 };
/** The door of the bath on its right wall, in the units of the bath */
const BATH_DOOR = [[1330, 67], [1570, -54], [1570, 929], [1330, 671]];
/** Where it is on the screen */
export const SHUT_DOOR = BATH_DOOR.map(([x, y]) => [ROOMS.right + (x - ROOM.from) * ROOM.k, ROOM.y + 0 + y * ROOM.k]);
const HER = { a: { ...WHO.brenda }, b: { ...WHO.brian } };
function roomOf(ctx, x, draw) {
  within(ctx, [[x, ROOM.y], [x + ROOM.w, ROOM.y], [x + ROOM.w, ROOM.y + ROOM.h], [x, ROOM.y + ROOM.h]], (c) => {
    c.translate(x, ROOM.y);
    scaled(c, 0, 0, ROOM.k, (q) => { q.translate(-ROOM.from, 0); draw(q); });
  });
}
const sparkle = (c, x, y, r, a) => { if (a > 0.02) form(c, [[x, y - r], [x + r * 0.16, y - r * 0.16], [x + r, y], [x + r * 0.16, y + r * 0.16], [x, y + r], [x - r * 0.16, y + r * 0.16], [x - r, y], [x - r * 0.16, y - r * 0.16]], rgba('#fff8dc', clamp(a))); };
/** clean = 0..1 how far the two people are, gone 0..1 = they are out, shut 0..1 = the door · same 0..1 = the tag · find = seconds he has been looking for */
export function twoBaths(ctx, t, { gone = 0, shut = 0, same = 1, busy = 1, tiles = 1 } = {}) {
  form(ctx, (q) => q.rect(0, 0, W, H), '#101a62', sh(0, 0, 0, 220, '#2c3f9c', 0.7), sh(0, H, 0, 1030, '#070a22', 0.9));
  const B = home.bath({ view: 'tub', curtain: null });
  // left: he is still looking for the head of his brush
  roomOf(ctx, ROOMS.left, (q) => {
    B.back(q, t);
    B.front(q, t);
    const look = Math.sin(t * 1.6);
    const place = [700, 1048, 800];
    form(q, (c) => c.ellipse(900, 1050, 460, 36, 0, 0, 7), null, orb(900, 1050, 460, '#070a26', 0.95));
    giant(q, ...place, { ...HIS.scrub, yaw: 74, turn: 0.25 * look, nod: 0.35, t, l: 0.9, r: 0.2, shade: 0.8, eyes: 1, ground: 0 });
    const roll = 26 * Math.sin(t * 1.1);
    brushHead(q, 1404 + roll, 1000, 170, { roll: 30 + roll * 2, l: 0.8, r: 0.2, shade: 0.7 });
  });
  roomOf(ctx, ROOMS.right, (q) => {
    B.back(q, t);
    // the door stands in the side wall
    form(q, BATH_DOOR, '#ffd98c', sh(1330, 0, 1570, 0, '#f0a84e', 0.8));
    const u = s2(shut);
    const swing = [[1330, 67], [mix(1352, 1570, u), mix(20, -54, u)], [mix(1352, 1570, u), mix(760, 929, u)], [1330, 671]];
    form(q, [[1310, 48], [1330, 67], [1330, 671], [1310, 650]], '#4766d0');
    if (gone < 1 && gone > 0) ['b', 'a'].forEach((who, i) => { const v = clamp(gone * 1.5 - i * 0.4); if (v > 0 && v < 1) personS(q, mix(1180, 1500, v), 930 - 40 * i, 560, { ...HER[who], t, ph: v * 2.2, amp: 1, l: 1, r: 0.6, load: (c, x, y) => bucket(c, x, y + 60, 130, { handle: 90 }), arms: 'carry' }); });
    form(q, swing, '#1f45a8', sh(1330, 0, 1590, 0, '#0f1f6a', 0.8), sh(1330, 0, 1350, 0, '#7f9bff', 0.6));
    if (u > 0.5) { form(q, (c) => c.ellipse(1546, 470, 9, 16, 0, 0, 7), P.g2); for (const [v0, v1] of [[0.08, 0.45], [0.55, 0.92]]) { const at = (a, v) => [mix(1330, 1570, a), mix(mix(67, -54, a), mix(671, 929, a), v)]; form(q, [at(0.16, v0), at(0.84, v0), at(0.84, v1), at(0.16, v1)], rgba('#0f1f6a', 0.6), sh(at(0.16, v0)[0], 0, at(0.5, v0)[0], 0, '#4f7be0', 0.5)); } }
    const scrubbing = (who, x, side, shift) => { const s = Math.sin(t * 13 + shift); personF(q, x + 12 * s, 1215, 850, { ...HER[who], t, arms: 'none', nod: 0.6, turn: side * 0.4, l: 1, r: 0.4 }); return s; };
    let [a, b] = [0, 0];
    if (gone <= 0) { a = scrubbing('a', 720, 1, 0); b = scrubbing('b', 1090, -1, 1.4); }
    B.front(q, t, (c) => {
      if (gone <= 0) for (const [who, x, s] of [['a', 720, a], ['b', 1090, b]]) scaled(c, x + 12 * s, 1215, 0.85, (z) => {
        for (const side of [-1, 1]) {
          const wrist = [side * 74 + 60 * s, -566];
          bareArm(z, { ...HER[who].look, skin: ['#58c4b4', '#c8fbe6', '#1b6a84'] }, side, [side * 186 + 24 * s, -640], wrist);
        }
      });
    });
    if (gone > 0) { // two pairs of rubber gloves on the rim are all that is left
      for (const [x, i] of [[640, 0], [712, 1], [1130, 2], [1204, 3]]) glove(q, x, 726, 150, 0.12 * Math.sin(t * 2.4 + i) * (1 - 0.6 * lin(0, 2, gone * 3)), ['#58c4b4', '#c8fbe6', '#1b6a84']);
      const shine = lin(0.1, 0.9, gone);
      [[540, 640], [960, 880], [1290, 812], [420, 260], [1190, 330], [820, 1010]].forEach(([x, y], i) => sparkle(q, x, y, 58, shine * Math.max(0, Math.sin(t * 2.6 + i * 1.7))));
    }
  });
  // the walls, cut through
  const beam = (x0, y0, x1, y1) => form(ctx, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], '#6f7fd8', sh(x0, 0, x0 + 30, 0, '#c9d4ff', 0.8), sh(0, y1, 0, y1 - 26, '#26348c', 0.8));
  beam(0, ROOM.y - 26, W, ROOM.y);
  beam(0, ROOM.y + ROOM.h, W, ROOM.y + ROOM.h + 24);
  beam(0, ROOM.y, 40, ROOM.y + ROOM.h);
  beam(1880, ROOM.y, W, ROOM.y + ROOM.h);
  beam(930, ROOM.y, 990, ROOM.y + ROOM.h);
  const label = { size: 46, font: 'sans', weight: 800, sp: 3, color: '#dbe4ff' };
  type(ctx, 'TWO ROBOTS', ROOMS.left + 26, 126, { ...label, a: tiles });
  type(ctx, 'TWO PEOPLE', ROOMS.right + ROOM.w - 26, 126, { ...label, align: 'right', a: tiles });
  if (same > 0) priceTag(ctx, 960, 106, same);
  finish(ctx, t, 0.24);
}
/** One tag on both sides of the wall */
function priceTag(ctx, x, y, up) {
  const s = bk(clamp(up), 1);
  scaled(ctx, x, y, Math.max(0.01, s), (c) => {
    form(c, (q) => q.roundRect(-286, -50, 600, 116, 58), rgba('#070a22', 0.5));
    form(c, (q) => q.roundRect(-300, -62, 600, 116, 58), '#ffd36b', sh(0, 54, 0, -10, '#c9813c', 0.7), sh(-200, -62, 0, 0, '#fff4c0', 0.9));
    type(c, 'ABOUT THE SAME PRICE', 0, 13, { size: 44, font: 'sans', weight: 800, sp: 1, color: '#3a2412', align: 'center' });
  });
}
/** A rubber glove over an edge, it hangs down from (x, y) */
function glove(ctx, x, y, size, sway, [base, lit, dark]) {
  scaled(ctx, x, y, size / 200, (c) => {
    form(c, (q) => {
      blob(q, limb([[0, -18], [2, 60], [0, 120]], [27, 25, 34], 20));
      for (const [px, py, ex, ey, r] of [[-24, 120, -34, 176, 10], [-9, 126, -12, 192, 10.5], [8, 126, 10, 190, 10.5], [22, 120, 30, 172, 9.5], [30, 88, 58, 122, 10]]) blob(q, limb([[px, py], [(px + ex) / 2, (py + ey) / 2 + 2], [ex, ey]], [r + 2, r, r * 0.8], 10));
    }, base, sh(60, 0, 0, 0, dark, 0.8), sh(-60, 0, -8, 0, lit, 0.9));
    form(c, (q) => q.roundRect(-34, -34, 68, 26, 12), lit, sh(34, 0, 0, 0, base, 0.8));
  }, sway);
}

// ── 2.46 to 2.49: thumbnail C. He stands before your house with two suitcases ──
export const ROOMMATE = { x: 770, y: 936, h: 880 };
const DOORSTEP = { x: 1309, y: 750 };
const STREET = { view: 'street', light: 'night', open: 1 };
/** What stands around your house on the thumbnail: the glow of the town, two dark neighbours, bushes, the garden wall with its posts, and the light of your door on the ground */
const aroundYou = () => still('around you', (c) => {
  // the sky behind the house gets its deep blue from the town, the house itself is spared
  const free = (q) => { q.rect(-10, -10, W + 20, 760); q.moveTo(1125, 760); q.lineTo(1125, 460); q.lineTo(1160, 450); q.lineTo(1142, 400); q.lineTo(1340, 66); q.lineTo(1537, 400); q.lineTo(1520, 450); q.lineTo(1580, 455); q.lineTo(1580, 760); q.closePath(); };
  c.save();
  c.beginPath();
  free(c);
  c.clip('evenodd');
  c.drawImage(plate(W, 780, (x, y) => 0.12 + 0.88 * Math.exp(-(((x - 1000) / 900) ** 2)) * lin(-60, 760, y) ** 1.5, [[0, '#080d38'], [0.3, '#0f1c66'], [0.6, '#1c37a4'], [0.85, '#3459cc'], [1, '#5d7fe0']], { grain: 0.3, seed: 104 }), 0, 0);
  const random = prng(77);
  for (let i = 0; i < 130; i++) form(c, (q) => q.arc(W * random(), 640 * random(), 1.1 + 1.9 * random(), 0, 7), rgba('#eaf0ff', 0.4 + 0.6 * random()));
  for (let i = 0; i < 34; i++) { // the town
    const [x, w, h] = [250 + i * 43 + 18 * random(), 34 + 34 * random(), 60 + 190 * random() * Math.exp(-(((i - 16) / 13) ** 2))];
    form(c, (q) => q.rect(x, 740 - h, w, h + 10), i % 2 ? '#12206e' : '#0e195c', sh(0, 740 - h, 0, 740, '#1d2f8c', 0.5));
    if (random() < 0.5) form(c, (q) => q.rect(x + 9, 740 - h + 22 + 40 * random(), 9, 14), '#ffcf6a');
  }
  c.restore();
  const neighbour = (x, side) => {
    const at = (px) => x + side * px;
    form(c, (q) => q.rect(Math.min(at(226), at(268)), 250, 42, 150), '#0b1450', sh(at(268), 0, at(230), 0, '#3b55b8', 0.6));
    form(c, [[at(-60), 760], [at(-60), 420], [at(120), 262], [at(300), 420], [at(300), 760]], '#0c1552', sh(at(310), 0, at(120), 0, '#22358f', 0.8));
    form(c, [[at(-90), 452], [at(120), 238], [at(346), 436], [at(332), 456], [at(120), 276], [at(-70), 474]], '#1a2a7c', sh(at(346), 0, at(120), 0, '#4a66cc', 0.7));
    form(c, (q) => q.rect(Math.min(at(196), at(236)), 500, 40, 72), '#ffc85a', sh(0, 580, 0, 500, '#c97a38', 0.6));
    halo(c, at(216), 536, 90, '#ffb95c', 0.5);
  };
  neighbour(-40, 1);
  neighbour(W + 40, -1);
  for (const [x, r] of [[250, 74], [350, 58], [450, 82], [990, 74], [1080, 60], [1610, 66], [1700, 84], [1800, 62]]) form(c, (q) => { for (let i = 0; i < 7; i++) { const a = Math.PI + (i / 6) * Math.PI; q.moveTo(x + r * Math.cos(a) * 0.8 + r * 0.5, 740 + r * Math.sin(a) * 0.8); q.arc(x + r * Math.cos(a) * 0.8, 740 + r * Math.sin(a) * 0.8, r * 0.5, 0, 7); } q.rect(x - r, 740, 2 * r, 40); }, '#0b1650', sh(x < 1300 ? x + r * 1.3 : x - r * 1.3, 0, x, 0, '#3b4a8e', 0.75), sh(0, 740 - r * 1.3, 0, 740, '#1f3390', 0.5));
  // garden wall
  for (const [x0, x1] of [[-20, 1010], [1650, W + 20]]) {
    form(c, (q) => q.rect(x0, 742, x1 - x0, 92), '#1b2a80', sh(0, 834, 0, 780, '#0a1144', 0.9), sh(x0 < 0 ? x1 : x0, 0, x0 < 0 ? x1 - 420 : x0 + 260, 0, '#a08068', 0.6));
    form(c, (q) => q.rect(x0, 734, x1 - x0, 14), '#3c52b8', sh(x0 < 0 ? x1 : x0, 0, x0 < 0 ? x1 - 420 : x0 + 260, 0, '#ffd79a', 0.75));
  }
  for (const [x, lit] of [[1010, 1], [1602, -1]]) { form(c, (q) => q.rect(x, 700, 62, 140), '#3a50b4', sh(lit > 0 ? x + 62 : x, 0, lit > 0 ? x : x + 62, 0, '#ffdf9c', 0.85)); form(c, (q) => q.rect(x - 8, 690, 78, 18), '#8ea2ee', sh(lit > 0 ? x + 70 : x - 8, 0, lit > 0 ? x : x + 62, 0, '#fff0c0', 0.8)); }
  // ground, and the fan of light from the door
  form(c, (q) => q.rect(-20, 832, W + 40, 280), '#141f66', sh(0, 1090, 0, 900, '#070b2e', 0.9));
  form(c, [[1072, 776], [1602, 776], [1602, 836], [1072, 836]], '#8a6a4c', orb(1309, 780, 300, '#ffd98a', 1));
  form(c, [[1120, 834], [1500, 834], [1840, 1100], [300, 1100]], '#8c6a5a', orb(1309, 800, 560, '#ffdf94', 1), sh(0, 1110, 0, 900, '#2a2a6c', 0.85));
  form(c, (q) => q.rect(-20, 830, W + 40, 5), '#4a5cc0');
});
/** One brown suitcase that hangs from a hand at (x, y), w wide. tag = what hangs on its handle: turned 0..1 shows its front · sticker(ctx, w, h) = what is stuck on its side, origin in its middle */
function luggage(ctx, x, y, w, { tag = null, sticker = null, lit = 0, sway = 0 } = {}) {
  scaled(ctx, x, y, w / 200, (c) => {
    form(c, (q) => { q.roundRect(-34, -8, 68, 34, 14); q.roundRect(-22, 4, 44, 40, 8); }, null);
    c.strokeStyle = '#d79f38'; c.lineWidth = 9; c.beginPath(); c.roundRect(-30, -2, 60, 44, 16); c.stroke();
    form(c, (q) => q.roundRect(-100, 34, 200, 236, 20), '#7b4a32', sh(-100, 270, 10, 120, '#33172a', 0.9), sh(104, 60, 20, 150, '#f0b878', 0.55 + 0.45 * lit), sh(0, 30, 0, 74, '#c98a56', 0.7));
    for (const u of [-50, 50]) { form(c, (q) => q.rect(u - 11, 34, 22, 236), '#4a2a28', sh(u + 11, 0, u - 6, 0, '#c98a56', 0.7)); form(c, (q) => q.roundRect(u - 15, 92, 30, 24, 5), '#f0c060', sh(u - 15, 92, u, 104, '#fff3c0', 0.9)); }
    for (const [cx, cy] of [[-88, 46], [88, 46], [-88, 258], [88, 258]]) form(c, (q) => q.arc(cx, cy, 15, 0, 7), '#d79f38', orb(cx - 4, cy - 5, 11, '#ffe9a8', 0.9));
    if (sticker) { c.save(); c.translate(0, 160); sticker(c); c.restore(); }
    if (tag) {
      const face = Math.cos(Math.PI * (1 - tag.turned));
      scaled(c, 26, 22, 1, (q) => {
        q.strokeStyle = '#ffe9a8'; q.lineWidth = 3; q.beginPath(); q.moveTo(0, 0); q.quadraticCurveTo(26, 18, 40, 40); q.stroke();
        q.translate(40, 40);
        q.rotate(0.10 * Math.sin(tag.t * 2.2));
        q.scale(Math.max(0.05, Math.abs(face)), 1);
        const label = (z) => { z.moveTo(-26, 0); z.lineTo(26, 0); z.lineTo(98, 34); z.lineTo(98, 152); z.lineTo(-98, 152); z.lineTo(-98, 34); z.closePath(); };
        form(q, label, face > 0 ? '#fff3d2' : '#d8a468', sh(-98, 152, 0, 40, '#b98aa0', 0.7), sh(98, 0, 10, 60, '#ffffff', 0.8));
        form(q, (z) => z.arc(0, 18, 8, 0, 7), '#7b4a32');
        if (face > 0) { type(q, 'NEO', 0, 76, { size: 46, font: 'sans', weight: 800, sp: 4, color: '#2b1c5a', align: 'center' }); type(q, '$20,000', 0, 136, { size: 62, font: 'serif', color: '#2b1c5a', align: 'center' }); }
      });
    }
  }, sway);
}
/** The sign over your door, w px wide, hanging from the porch */
const welcome = (ctx, x, y, w, t) => scaled(ctx, x, y, w / 600, (c) => {
  for (const dx of [-230, 230]) form(c, (q) => q.rect(dx - 3, -70, 6, 80), '#ffe3a0');
  form(c, (q) => q.roundRect(-300, 0, 600, 128, 18), '#fff3d2', sh(-300, 128, -80, 0, '#e8a860', 0.8), sh(300, 0, 60, 40, '#ffffff', 0.9));
  type(c, 'WELCOME,', 0, 50, { size: 42, font: 'sans', weight: 800, sp: 4, color: '#2b1c5a', align: 'center' });
  type(c, 'ROOMMATE', 0, 110, { size: 60, font: 'sans', weight: 800, sp: 5, color: '#1f45a8', align: 'center' });
}, 0.02 * Math.sin(t * 1.4));
const LIT_PAGE = { w: 720, h: 1000, x: 360, y: 940 };
const litPage = () => memo('s2b lit page', () => canvas(LIT_PAGE.w, LIT_PAGE.h));
/** The giant with your open door on his right: gold on that side, night on the other, as on the thumbnail */
function inDoorLight(pose) {
  const [page, c] = litPage();
  c.reset();
  giant(c, LIT_PAGE.x, LIT_PAGE.y, ROOMMATE.h, pose);
  c.globalCompositeOperation = 'source-atop';
  const wash = c.createLinearGradient(110, 0, 610, 0);
  [rgba('#152a94', 0.78), rgba('#2f4fc0', 0.42), rgba('#ffdf9a', 0), rgba('#ffd27a', 0.55)].forEach((colour, i) => wash.addColorStop(i / 3, colour));
  c.fillStyle = wash;
  c.fillRect(0, 0, LIT_PAGE.w, LIT_PAGE.h);
  return page;
}
const roommatePose = ({ t, turn = 0, eyes = 1, cyan = 0 }) => ({ t, yaw: 180, turn, nod: -0.02, left: ARM.carry, right: ARM.carry, l: 0.35, r: 1, light: '#ffe6b0', shade: 0.55, chest: null, ground: 0, sway: 0.25 * Math.sin(t * 0.9), eyes: eyes > 0 ? eyes : 0, think: cyan });
/**
 * tag 0..1 = the price tag turns round · sweep 0..1 = a light runs up him, from the socks to the head · turn 0..1 = he looks over to you, wave 0..1 = you raise your hand
 * name 0..1 = the name tag is stuck on the other suitcase · thread = { grown 0..1, fallen 0..1 } the thread from his back into the night, null = none · eyes 0..1 amber, cyan 0..1 · words 0..1 · him = false
 */
export function roommate(ctx, t, { tag = 0, sweep = -1, turn = -0.4, wave = 0, name = 0, line = null, eyes = 1, cyan = 0, words: said = 0, him = true, you = true, sign = 1, cam = [0, 0, 1], open = 1 } = {}) {
  placed(ctx, [960 + cam[0], 540 + cam[1]], cam[2], [960, 540], (q) => {
    const D = home.homeStreet({ ...STREET, open });
    D.back(q, t);
    q.drawImage(aroundYou(), 0, 0);
    const { x, y, h } = ROOMMATE;
    const pose = roommatePose({ t, turn, eyes: cyan > 0 ? 0 : eyes, cyan });
    halo(q, 1309, 640, 460, '#ffcf70', 0.42 * open, { grain: 0.4 });
    if (him) for (const [x0, x1, x2, x3] of [[x - 128, x - 24, x - 330, x - 560], [x + 26, x + 132, x - 40, x - 250]]) { // the light comes from the door, so his legs throw two long shadows towards us
      form(q, [[x0, y - 14], [x1, y - 14], [x2, H + 30], [x3, H + 30]], rgba('#070b30', 0.86));
    }
    if (you) {
      const [px, py, ph] = [DOORSTEP.x, DOORSTEP.y, 152];
      form(q, [[px - 18, py - 3], [px + 18, py - 3], [px + 8, py + 86], [px - 62, py + 86]], rgba('#3a2412', 0.6));
      personF(q, px, py, ph, { t, ...WHO.you, turn: -0.5, nod: 0.6, arms: 'down', raise: wave, l: 0.35, r: 0.35, wind: 0.3 });
    }
    if (sign > 0) welcome(q, 1318, 396, 290, t);
    if (him) {
      const at = giantAt(x, y, h, pose);
      const swing = 0.03 * Math.sin(t * 1.6);
      const hands = [at.hands.left, at.hands.right].map(({ grip }) => grip).sort((a, b) => a[0] - b[0]);
      if (line && line.fallen < 1) threadHome(q, t, at, line);
      q.drawImage(inDoorLight(pose), x - LIT_PAGE.x, y - LIT_PAGE.y);
      if (sweep > -0.2 && sweep < 1.2) runningLight(q, t, pose, sweep);
      if (line?.fallen >= 1 || line?.fallen > 0) fallenThread(q, t, line.fallen);
      luggage(q, hands[0][0], hands[0][1] - 8, 132, { sway: swing, sticker: name > 0 ? (c) => { const u = bk(clamp(name), 1.3); nameTag(c, 0, -10, 178 * mix(1.7, 1, u), { name: 'TURING', tilt: -0.09, flat: u, lift: 1 - u, l: 0.5, r: 1 }); } : null });
      luggage(q, hands[1][0], hands[1][1] - 8, 132, { sway: -swing, lit: 1, tag: tag > 0 ? { turned: tag, t } : { turned: 0, t } });
    }
    if (said > 0) {
      const style = { size: 84, font: 'sans', weight: 800, sp: 2, color: '#ecfcff', a: clamp(said) };
      type(q, 'NOBODY', 60, 150, style);
      type(q, 'STEERING', 60, 236, style);
      type(q, 'SAYS THE COMPANY', 62, 296, { size: 37, font: 'sans', weight: 700, sp: 2, color: '#8fe6ff', a: clamp(said) });
    }
  });
  finish(ctx, t, 0.3);
}
function threadHome(ctx, t, at, { grown = 1, fallen: down = 0 }) {
  const from = [at.back.x, at.back.y];
  const to = [-80, 700 + 130 * down];
  thread(ctx, [mix(from[0], from[0] - 60, down), mix(from[1], 900, down * down)], [to[0], mix(to[1], 940, down)], { slack: 0.16 * (1 - down) + 0.02, sway: 14 * (1 - down), pulse: down > 0 ? null : (t * 0.8) % 1.4, glow: 1 - 0.8 * down, grown, width: 7, t });
}
function fallenThread(ctx, t, down) {
  if (down < 1) return;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineWidth = 7;
  ctx.strokeStyle = '#8f5a3a';
  ctx.beginPath();
  ctx.moveTo(-40, 968);
  ctx.bezierCurveTo(120, 930, 180, 1010, 330, 966);
  ctx.bezierCurveTo(440, 936, 500, 1000, 640, 960);
  ctx.stroke();
  ctx.restore();
}
const [lightPage, lightCtx] = canvas();
/** A band of light that runs up him once: legs, arms, hands, head */
function runningLight(ctx, t, pose, u) {
  const { x, y, h } = ROOMMATE;
  lightCtx.reset();
  giant(lightCtx, x, y, h, { ...pose, mode: 'flat', tint: '#fff3c4', eyes: 0 });
  lightCtx.globalCompositeOperation = 'destination-in';
  const at = y - h * 1.02 * u;
  const band = lightCtx.createLinearGradient(0, at - 130, 0, at + 130);
  for (const [stop, a] of [[0, 0], [0.4, 0.85], [0.6, 0.85], [1, 0]]) band.addColorStop(stop, `rgba(0,0,0,${a})`);
  lightCtx.fillStyle = band;
  lightCtx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha *= 0.8;
  ctx.drawImage(lightPage, 0, 0);
  ctx.restore();
}
