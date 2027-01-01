// Part 2b, 2.29 to 2.69: what stands in the pictures. A butler that comes in parts, two suitcases at your door, and everybody who would like to look inside.
import { art, bk, blob, clamp, dress, form, grain, H, halo, limb, lin, memo, mix, mixHex, orb, P, personF, personS, plate, prng, rgba, ring, s2, scaled, sh, stage, trace, type, vignette, W, widthOf, withUnit, xo } from '../../../../bausatz/index.mjs';
import { canvas } from '../../../../bausatz/index.mjs';
import { handShape } from '../../../../bausatz/person-parts.mjs';
import { hand, handAt, handPath, mixPose, POSE } from './hands.mjs';
import { layInto, LYING } from './hands_together.mjs';
import { sponge } from './hands_props.mjs';
import * as home from './home.mjs';
import * as flat from './flat.mjs';
import { WHO } from './look.mjs';
import { ARM, chestDoor, giant, giantAt, GIANT_STRIDE, giantHead, POSE as HIS } from './robot.mjs';
import { brush, brushHead, bucket, sock } from './things.mjs';
import { foam, garland, nameTag, step16 } from './s1a_parts.mjs';
import { coastSponge, FOUR, part, raised, rod, sprue, sprueAt } from './sprue.mjs';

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
/**
 * Pages as large as the canvas that is drawn on. People and animals inside a clip (door, window, transition) need one: the library now and then
 * loses the inner one of two nested clips, and then the light of a small shape floods the whole field. So things are painted freely on a page, and only the page is clipped
 */
let depth = 0;
const aPage = (ctx, use) => {
  const { width, height } = ctx.canvas;
  const [page, c] = memo(`s2b own page ${depth} ${width}x${height}`, () => canvas(width, height));
  depth += 1;
  try {
    c.reset();
    use(page, c);
  } finally { depth -= 1; }
};
const layDown = (ctx, page) => { ctx.save(); ctx.resetTransform(); ctx.globalAlpha = 1; ctx.drawImage(page, 0, 0); ctx.restore(); };
const clipTo = (ctx, outline) => { ctx.beginPath(); if (typeof outline === 'function') outline(ctx); else trace(ctx, outline); ctx.clip(); };
/** Draws only inside an outline: points or fn(ctx). For light and flat things. For anything with people, animals or hands: framed() */
export const within = (ctx, outline, draw) => {
  ctx.save();
  clipTo(ctx, outline);
  draw(ctx);
  ctx.restore();
};
/** Shows a whole picture, figures and all, inside an outline */
export const framed = (ctx, outline, draw) => within(ctx, outline, (c) => onItsPage(c, draw));
/** Paints freely and lays it down where something is already clipped */
export const onItsPage = (ctx, draw) => aPage(ctx, (page, c) => {
  c.setTransform(ctx.getTransform());
  c.globalAlpha = ctx.globalAlpha;
  draw(c);
  layDown(ctx, page);
});
/** Something that stands in front of a finished picture, in the same dark corners as the picture. Call it without a camera */
export const cornered = (ctx, draw, dark = 0.3) => onItsPage(ctx, (c) => {
  draw(c);
  c.save();
  c.globalCompositeOperation = 'source-atop';
  vignette(c, dark);
  c.restore();
});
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
/** A whole picture as a small one: drawn at full size on a page, laid down in the field [x, y, w, h] */
export const asPicture = (ctx, [x, y, w, h], alpha, draw) => aPage(ctx, (page, c) => {
  c.scale(page.width / W, page.height / H);
  draw(c);
  faded(ctx, alpha, (q) => q.drawImage(page, 0, 0, page.width, page.height, x, y, w, h));
});
const finish = (ctx, t, dark = 0.3) => { vignette(ctx, dark); grain(ctx, t, 0.05); };
const caps = (ctx, text, x, y, size, a, more = {}) => type(ctx, text, x, y, { size, font: 'sans', weight: 700, sp: size * 0.05, a: clamp(a), ...more });

// ── 2.29 and 2.30: you, your tub, your cat ──
const LIT = { l: 1, r: 0.35 };
/** Where the cat sits, h = its height. joins['2.28'] lands it there */
export const CAT_SEAT = { x: 1330, y: 731, h: 292 };
/** Where the big hand holds your brush at the end of 2.30: middle of the handle, angle in degrees, size */
export const TAKEN = { x: 939, y: 285, roll: -75.1, size: 410 };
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
 * held(ctx) = draws what the big hand holds, under its fingers · reach 0..1 = the big hand comes from the upper right and closes · tossed 0..1 = it opens again · lift 0..1 = it takes the brush up and away · cat = false: it is not there yet · brushOn = false: the brush is drawn by somebody else
 */
export function atYourTub(ctx, t, { work = 1, give = 0, reach = 0, tossed = 0, lift = 0, cat = true, brushOn = true, held = null } = {}) {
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
  B.front(ctx, t, (inTub) => onItsPage(inTub, (c) => {
    kneel(c, (q) => {
      bareArm(q, WHO.you.look, -1, [-178 + scrub * 0.3, -634], [-62 + scrub * 0.25, -556]);
      if (swing <= 0.45) { yours?.(q); bareArm(q, WHO.you.look, 1, elbow, wrist, { angle: mix(Math.PI + 0.1, Math.PI * 1.4, swing) }); }
    });
    for (const [x, y, r] of [[486, 712, 22], [522, 722, 30], [566, 716, 20], [952, 720, 26], [988, 712, 18], [1022, 724, 14]]) {
      form(c, (q) => q.arc(x + 6 * work * Math.sin(t * 8.4 - 0.9 + x), y + 2 * Math.sin(t * 2 + x), r, 0, 7), '#dfe1f6', sh(x + r, y + r, x - r * 0.3, y, '#8f95cf'), sh(x - r, y - r, x - r * 0.2, y - r * 0.2, P.g0));
    }
  }));
  if (cat) home.cat(ctx, CAT_SEAT.x, CAT_SEAT.y, CAT_SEAT.h, { pose: 'sit', t, l: B.L.key, r: null, tail: 'hang', flip: true, turn: 0.3 * swing });
  if (reach > 0) bigHand(ctx, { reach, lift, brushOn, held, tossed });
  finish(ctx, t);
}
/** Where his fist closes round the handle: below the head of the brush and above your hand, so that one sees all three */
const FIST = { x: TAKEN.x + 76, y: TAKEN.y - 49, size: 300 };
function bigHand(ctx, { reach, lift, brushOn, held, tossed }) {
  const away = 1 - bk(lin(0, 0.72, reach), 0.5);
  const shut = s2(lin(0.66, 1, reach)) * (1 - s2(tossed));
  const up = 760 * s2(lift);
  const [x, y] = [FIST.x + 700 * away + 26 * s2(tossed), FIST.y - 390 * away - up];
  const options = { kind: 'robot', side: 'left', pose: mixPose(POSE.open, POSE.grip, shut), yaw: 0, roll: -110, elbow: [x + 760, y - 420], l: 1, r: 0.2, top: 0.2, shade: 0.7 };
  hand(ctx, x, y, FIST.size, { ...options, only: 'behind' });
  if (brushOn && (lift > 0 || reach > 0.6)) brush(ctx, TAKEN.x, TAKEN.y - up, TAKEN.size, { roll: TAKEN.roll, l: 1, r: 0.3, shade: 0.5 }); // the handle lies between his thumb and his fingers
  held?.(ctx);
  hand(ctx, x, y, FIST.size, { ...options, only: 'before' });
}

// ── 2.31 to 2.34: the crate, the butler, the parts, the kit ──
const CRATE = { x0: 600, x1: 1480, foot: 930, high: 862, horizon: 884 };
const crateMid = (CRATE.x0 + CRATE.x1) / 2;
/** Where he stands in the crate, and where the kit stands afterwards */
const BUTLER = { x: 1010, y: 922, h: 690 };
export const KIT = { x: 1078, y: 572, w: 1500 };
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
  const [sw, sh_] = [picture.width, picture.height];
  const half = (CRATE.x1 - CRATE.x0) / 2;
  const boards = (v0, v1, rows) => { // one stretch of its height, cut along its true edges: thin rows alone leave steps on both sides
    const edge = (side) => Array.from({ length: 17 }, (_, i) => { const { y, s } = at(mix(v0, v1, i / 16)); return [crateMid + side * half * s + shake, y]; });
    within(ctx, [...edge(-1), ...edge(1).reverse()], (c) => {
      for (let i = 0; i < rows; i++) {
        const [u0, u1] = [mix(v0, v1, i / rows), mix(v0, v1, (i + 1) / rows)];
        const [low, up] = [at(u0), at(u1)];
        const s = Math.max(low.s, up.s);
        const [y0, y1] = [Math.min(low.y, up.y), Math.max(low.y, up.y)];
        c.drawImage(picture, 0, sh_ * (1 - u1), sw, sh_ * (u1 - u0), crateMid - half * s + shake - 0.5, y0 - 0.6, 2 * half * s + 1, y1 - y0 + 1.4);
      }
    });
  };
  if (down <= 0) boards(0, 1, 60);
  else { // as soon as it leans so far that its upper edge comes down again, we see it in two stretches
    let bend = 1;
    while (bend > 0 && at(bend - 0.01).y < at(bend).y) bend -= 0.01;
    if (bend > 0.01) boards(0, bend, Math.ceil(200 * bend));
    if (bend < 0.99) boards(bend, 1, Math.ceil(200 * (1 - bend)));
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
function dome(ctx, x, y, w, { rot = 0, flat = null } = {}) {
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
 * light 0..1 = how much comes through the cracks · heave −1..1 = you lean on the crowbar · bar = false: the crowbar is drawn by somebody else, bar = fn(ctx): you draw it, under his hands, you = false: without you
 * down 0..1 = the front falls towards us, dusty = seconds since it hit the ground · broken = seconds since he fell apart (< 0 not yet) · grown 0..1 = the frame of the kit · ups = { legs: 0..1, … } each part on its way into the kit · clicked = seconds since each of them clicked in · off = parts that are gone from the kit
 */
export function crateScene(ctx, t, { light = 1, heave = 0, bar = true, you = true, down = 0, dusty = -1, broken = -1, grown = 0, ups = {}, clicked = {}, gone = [], snip = 1, cam = [0, 0, 1] } = {}) {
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
      framed(q, mouth, (c) => {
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
    if (down < 0.2) halo(q, 1040, 520, 520, '#ffcf70', 0.3 * light * (1 - lin(0, 0.2, down)), { grain: 0.4 });
    dust(q, dusty);
    if (grown > 0) form(q, (c) => c.ellipse(KIT.x, 928, 800 * clamp(grown * 2), 24, 0, 0, 7), null, orb(KIT.x, 928, 800, '#0a0c33', 0.95));
    if (grown > 0) sprue(q, KIT.x, KIT.y, KIT.w, { grown, out: FOUR.filter((name) => (ups[name] ?? 0) < 1 && !gone.includes(name)), clicked, gone, snip, shadow: null });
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
      const dark = 1 - s2(lin(0.16, 0.5, broken)); // out of the dark as slowly as the other parts
      const both = (z, flat) => {
        tray(z, tx + away, mix(ty, 978, fall) - 60 * Math.abs(Math.sin(9 * Math.max(0, broken - 0.42))) * (1 - u), 250, { flat, open: 0.05 + 0.5 * Math.abs(Math.sin(broken * 7)), tip: broken * 5 });
        dome(z, tx + 40 + away * 0.8, mix(ty - 12, 960, fall), 158, { flat, rot: broken * 8 });
      };
      if (dark >= 1) both(q, DARK_BUTLER);
      else onItsPage(q, (z) => { both(z, null); z.globalCompositeOperation = 'source-atop'; veil(z, DARK_BUTLER, dark); });
    }
    if (you) pryingYou(q, t, { heave, bar, away: s2(lin(0.02, 0.7, down)), up: s2(lin(0.1, 0.9, grown)) });
  });
  finish(ctx, t, 0.3);
}
const c3 = (u) => clamp(u) ** 2.4;
const c2 = (u) => u * u * (0.55 + 0.45 * u); // falls slowly at first
/** You with the crowbar, away 0..1 = you jump out of the way to the left, one hand lets go and the crowbar comes along in the other */
function pryingYou(ctx, t, { heave, bar, away, up }) {
  const x = PRYING.x - 238 * away;
  const { y, h } = PRYING;
  const k = h / 1000;
  const hop = -58 * Math.sin(Math.PI * away);
  const v = s2(lin(0, 0.85, away));
  castGround(ctx, x, y, 150, away);
  const lean = (-0.07 - 0.15 * heave) * (1 - v) - 0.16 * Math.sin(Math.PI * away);
  personF(ctx, x, y + hop, h, { t, ...WHO.you, back: mix(0.55, 0.8, v), turn: mix(0.7, 0.5, v), lean, nod: -0.25 - 0.35 * up, wind: 0.2, arms: 'none', ph: 2.6 * away, amp: 0.9 * Math.sin(Math.PI * away), l: 0.15, r: P.g1 });
  const [bx, by, long] = [mix(CROWBAR.x, x + 74, v), mix(CROWBAR.y, y - 14, v) + hop * v, mix(CROWBAR.long, 185, v)];
  const roll = mix(CROWBAR.roll + 12 * heave, -86, v);
  if (typeof bar === 'function') bar(ctx);
  else if (bar) crowbar(ctx, bx, by, long, roll);
  const along = (far) => [bx + far * Math.cos((roll * Math.PI) / 180), by + far * Math.sin((roll * Math.PI) / 180)];
  const hangs = [x - 118 * k + 60 * lean, y - 452 * k + hop];
  for (const [dx, held, side, colour, lit] of [[-40, pointBetween(along(158), hangs, v), -1, P.coatDark, P.coat], [92, along(mix(106, 150, v)), 1, P.coat, P.coatLit]]) {
    const from = [x + mix(dx, side * 104, v) * k + 90 * lean, y - 742 * k + hop];
    const elbow = [mix(mix(from[0], held[0], 0.45), (from[0] + held[0]) / 2 + side * 9, v), mix(Math.max(from[1], held[1]) + 16, (from[1] + held[1]) / 2 + 6, v)];
    form(ctx, (c) => blob(c, limb([from, elbow, held], [17, 15, 10], 24)), colour, sh(from[0], from[1] - 20, elbow[0], elbow[1], lit, 0.85), sh(held[0] + 20, 0, held[0] - 26, 0, P.g1, 0.8));
    form(ctx, (c) => c.arc(...held, 9, 0, 7), WHO.you.look.skin[0], sh(held[0] + 11, 0, held[0] - 4, 0, WHO.you.look.skin[1], 0.9));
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
/** The arch of bulbs: up at the left, over us, down at the right, everywhere the same way from one bulb to the next */
const ARCH = (() => {
  const line = [[260, 900], ...Array.from({ length: 121 }, (_, i) => { const a = Math.PI * (1 - i / 120); return [960 + 700 * Math.cos(a), 340 - 268 * Math.sin(a)]; }), [1660, 900]];
  const far = [0];
  for (let i = 1; i < line.length; i++) far.push(far[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  return Array.from({ length: 67 }, (_, i) => {
    const at = (i / 66) * far.at(-1);
    const k = Math.max(1, far.findIndex((d) => d >= at - 1e-6));
    return pointBetween(line[k - 1], line[k], (at - far[k - 1]) / (far[k] - far[k - 1]));
  });
})();
// The name of the show in letters made of bulbs. They hang in the arch on one wide curve
const arc = (x, y, rx, ry, from, to, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const a = ((from + ((to - from) * i) / n) * Math.PI) / 180; return [x + rx * Math.cos(a), y + ry * Math.sin(a)]; });
/** The strokes of each letter, 1 = its height */
const STROKES = {
  L: [[[0, 0], [0, 1], [0.58, 1]]],
  G: [[...arc(0.42, 0.5, 0.42, 0.5, -42, -352, 28), [0.84, 0.56], [0.5, 0.56]]],
  A: [[[0, 1], [0.39, 0], [0.78, 1]], [[0.24, 0.7], [0.54, 0.7]]],
  S: [[...arc(0.33, 0.25, 0.3, 0.25, -32, -270), ...arc(0.33, 0.75, 0.34, 0.25, -90, 148).slice(1)]],
  V: [[[0, 0], [0.39, 1], [0.78, 0]]],
  E: [[[0.58, 0], [0, 0], [0, 1], [0.58, 1]], [[0.2, 0.5], [0.5, 0.5]]],
};
const LETTER = { high: 92, wide: 30, room: 28, apart: 16.5 }; // px: height, thickness of a stroke, edge around it, from bulb to bulb
const wideAs = (name) => LETTER.high * Math.max(...STROKES[name].flat().map(([x]) => x));
/** Bulbs along a stroke, the same way apart from its first to its last point */
function bulbsOn(line) {
  const far = [0];
  for (let i = 1; i < line.length; i++) far.push(far[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  const n = Math.max(1, Math.round((far.at(-1) * LETTER.high) / LETTER.apart));
  return Array.from({ length: n + 1 }, (_, i) => {
    const at = (i / n) * far.at(-1);
    const k = Math.max(1, far.findIndex((d) => d >= at - 1e-6));
    return pointBetween(line[k - 1], line[k], (at - far[k - 1]) / (far[k] - far[k - 1]));
  });
}
const letterPicture = (name, on) => still(`bulb letter ${name} ${on}`, (c) => {
  c.translate(LETTER.room, LETTER.room);
  c.lineCap = c.lineJoin = 'round';
  const stroke = (colour, wide, dy = 0) => {
    c.strokeStyle = colour;
    c.lineWidth = wide;
    for (const line of STROKES[name]) { c.beginPath(); line.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x * LETTER.high, y * LETTER.high + dy)); c.stroke(); }
  };
  stroke('#070a30', LETTER.wide, 7); // its depth
  stroke(on ? '#ffb765' : '#7f6fc0', LETTER.wide);
  stroke(on ? '#7c2f52' : '#1a1d63', LETTER.wide - 7, 1);
  for (const line of STROKES[name]) for (const [x, y] of bulbsOn(line)) put(c, bulb(on), x * LETTER.high, y * LETTER.high, 38);
}, wideAs(name) + 2 * LETTER.room, LETTER.high + 2 * LETTER.room, 2);
/** Where each letter hangs: its middle, how it leans, and which one of its word it is */
const SHOW_NAME = (() => {
  const [GAP, WORD, DOT, R, TOP] = [44, 78, 112, 1550, 172]; // px between letters, between words, around the bulb after LG, radius of the curve, its highest point
  const letters = ['LG', 'LAS', 'VEGAS'].flatMap((word, w) => [...word].map((name, i) => ({ name, word: w, i, of: word.length, before: i ? GAP : [0, DOT, WORD][w] })));
  const long = letters.reduce((sum, { name, before }) => sum + before + wideAs(name), 0);
  const on = (at) => { const lean = (at - long / 2) / R; return { x: 960 + R * Math.sin(lean), y: TOP + R * (1 - Math.cos(lean)), lean }; };
  let at = 0;
  return letters.flatMap(({ before, ...letter }) => {
    const dot = before === DOT ? [{ name: 'dot', word: 0, i: 1, of: 2, ...on(at + DOT / 2) }] : [];
    const middle = at + before + wideAs(letter.name) / 2;
    at += before + wideAs(letter.name);
    return [...dot, { ...letter, ...on(middle) }];
  });
})();
/** One letter of the sign, lit 0..1. It flares up when it goes on */
function bulbLetter(ctx, { name, x, y, lean }, lit, t, i) {
  const [w, h] = name === 'dot' ? [84, 84] : [wideAs(name) + 2 * LETTER.room, LETTER.high + 2 * LETTER.room];
  const draw = (on) => (c) => c.drawImage(name === 'dot' ? bulb(on) : letterPicture(name, on), -w / 2, -h / 2, w, h);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(lean);
  if (lit > 0) halo(ctx, 0, 0, 150, '#ffae4a', s2(lit) * (0.34 + 0.3 * Math.sin(Math.PI * lit) + 0.04 * Math.sin(5 * t + i)), { grain: 0.3 });
  draw(false)(ctx);
  if (lit > 0) faded(ctx, s2(lit), draw(true));
  ctx.restore();
}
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
/** Two rows of heads in front of us, dark, with the light of the stage on their edges, and three of them so near that we see how they wear their hair. Each of them moves a little */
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
  aPage(ctx, (page, c) => {
    c.setTransform(ctx.getTransform());
    for (const [i, [x, h, hair, top]] of [[330, 900, 'bun', -38], [1000, 1000, 'curl', -12], [1590, 960, 'bob', 0]].entries()) {
      const [px, py] = [x + 6 * Math.sin(t * 1.1 + 2 * i), y + 5 * Math.sin(t * 2 + 1.7 * i)];
      personF(c, px, py + 1.02 * h - 78, h, { t, look: dress(['#171b5e', '#8d6fae', '#0a0d3a'], 'deep', { hair: '#15123f' }), hair, back: 1, arms: 'none', turn: 0.15 * Math.sin(t * 0.8 + i), l: 0.3, r: 0.3, shade: 0.9 });
      halo(c, px - 14, py - 100 + top, 132, '#d99ab8', 1, { op: 'source-atop', grain: 0.5 });
    }
    layDown(ctx, page);
  });
}
/** A chain of bulbs, one in `every` is out, and the gap wanders. It dims and lights up, it never snaps */
const chase = (t, i, every) => { const d = ((t * 3.2 + i) % every + every) % every; return s2(clamp(Math.min(d, every - d) * 1.25 - 0.1)); };
const twinkle = (c, x, y, size, lit) => { put(c, bulb(false), x, y, size); faded(c, lit, (q) => put(q, bulb(true), x, y, size)); };
/** Two legs that walk without anybody on top. (x, y) = the ground under them, h = height of the giant they belong to */
export function legsAlone(ctx, t, { x, y = FLOOR, h = 1330, yaw = 0, ph = 0, amp = 0, kick = 0, l = 0.9, r = 0.6, shade = 0.5, ...more }) {
  giant(ctx, x, y, h, { only: ['legs'], yaw, ph, amp, wide: 0.12 * (1 - amp), crouch: 0.03 + 0.12 * kick, sway: kick * 0.4, l, r, shade, ground: 0, t, ...more });
}
/**
 * The show: legs = options of legsAlone · lights 0..1 how many bulbs burn · sign = how far LG, LAS and VEGAS burn, 0..1 each, letter after letter · spot = where the spotlight stands
 */
export function showStage(ctx, t, { legs, lights = 1, sign = [1, 1, 1], spot = legs?.x ?? 960, shadow = legs ? { x: legs.x, a: 1 } : null, crowd = 1, cam = [0, 0, 1] } = {}) {
  placed(ctx, [960 + cam[0], 540 + cam[1]], cam[2], [960, 540], (q) => {
    q.drawImage(stageSet(), 0, 0);
    ARCH.forEach(([x, y], i) => {
      twinkle(q, x, y, 84, clamp(lights * 73 - i) * chase(t, i, 4));
    });
    within(q, [[spot - 40, -40], [spot + 40, -40], [spot + 330, 860], [spot - 330, 860]], (c) => halo(c, spot, 300, 760, '#ffe3a8', 0.34, { flat: 0.3, grain: 0.4 }));
    SHOW_NAME.forEach((letter, i) => bulbLetter(q, letter, clamp(sign[letter.word] * letter.of - letter.i), t, i));
    form(q, (c) => c.ellipse(spot, FLOOR + 6, 330, 42, 0, 0, 7), '#f3bf73', orb(spot, FLOOR, 250, '#fff0c4', 0.9), sh(0, FLOOR + 50, 0, FLOOR, '#c07f7a', 0.6));
    if (shadow) form(q, (c) => c.ellipse(shadow.x + 14, FLOOR + 8, 210, 24, 0, 0, 7), null, orb(shadow.x + 14, FLOOR + 8, 210, '#2a1c5c', 0.95 * shadow.a));
    if (legs) legsAlone(q, t, legs);
    if (crowd > 0) heads(q, t, { y: 1016 + 260 * (1 - crowd) });
  });
  finish(ctx, t, 0.3);
}

// ── 2.36 and 2.37: last year's poster ──
const POSTER = { x: 640, y: 470, w: 640, h: 800 };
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
 * out 0..1 = he rolls out of the poster onto the pavement · push = seconds since you threw yourself against him (< 0 not yet) · stand 0..1 = the triangle he stands on glows · words 0..1
 * drives = how far he then rolls on to the right, in pixels, falls 0..1 = and you, who still lean against him, land on your nose
 */
export const ROLLED = { x: 1330, y: 962, h: 800 };
export function lastYear(ctx, t, { out = 0, push = -1, stand = 0, words: said = 0, curl = 0.7, drives = 0, falls = 0, cam = [0, 0, 1] } = {}) {
  placed(ctx, [960 + cam[0], 540 + cam[1]], cam[2], [960, 540], (q) => {
    q.drawImage(posterWall(), 0, 0);
    if (cam[0] > 0) { q.save(); q.scale(-1, 1); q.drawImage(posterWall(), -1, 0); q.restore(); } // the wall goes on to the left
    if (cam[0] < 0) { q.save(); q.translate(2 * W - 1, 0); q.scale(-1, 1); q.drawImage(posterWall(), 0, 0); q.restore(); } // and to the right
    within(q, [[520, -20], [700, -20], [1300, 880], [60, 880]], (c) => halo(c, 610, 60, 900, '#ffe3ae', 0.22, { grain: 0.4, flat: 0.2 }));
    poster(q, t, { bot: out <= 0, curl });
    const u = s2(out);
    const [x, y, h] = [mix(POSTER.x, ROLLED.x, u) + drives, mix(POSTER.y - POSTER.h / 2 + 668, ROLLED.y, u ** 0.8), mix(560, ROLLED.h, u)];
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
    if (push > -RUN_UP.takes) shoulderPush(q, t, x - drives - 250 * h / 800, push, falls);
    if (said > 0) {
      const who = { size: 40, font: 'sans', weight: 700, sp: 2 };
      type(q, 'LG:', 1122, 118, { ...who, color: '#cfd8ff', a: clamp(said * 3) });
      caps(q, 'HARDER TO KNOCK OVER', 1122 + widthOf(q, 'LG:', who) + 18, 118, 40, said * 3 - 0.6, { color: '#fff3cf' });
    }
  });
  finish(ctx, t, 0.3);
}
/** You come running after him from beyond the left edge: seconds, and where you start */
const RUN_UP = { takes: 1.45, from: -300 };
/** You throw yourself against it with your shoulder. Nothing tips, but your shoes slip away behind you. falls 0..1 = he is gone, and you go on */
function shoulderPush(ctx, t, x, since, falls = 0) {
  const [y, h] = [976, 310];
  const on = since > 0;
  const goal = ROLLED.x - 250 * ROLLED.h / 800 + 36; // where his base will be when you hit it
  const left = (goal - RUN_UP.from) * clamp(-since / RUN_UP.takes); // pixels still to run
  const slip = on ? 30 * Math.abs(Math.sin(since * 7)) * Math.min(1, since * 4) : 0;
  const tilt = mix(mix(0.1, 0.5, s2(clamp(since * 7 + 1))), 1.46, falls ** 1.6);
  const px = on ? x + 36 - slip + 40 * falls : goal - left;
  form(ctx, [[px - 30, y - 5], [px + 30, y - 5], [px + 60 + 210 * tilt, y + 46], [px + 210 * tilt - 40, y + 46]], rgba('#070b30', 0.55)); // the lamp hangs at the upper left, for you as for him
  ctx.save();
  ctx.translate(px, y);
  ctx.rotate(tilt);
  personS(ctx, 0, 0, h, { t, ...WHO.you, ph: on ? since * 2.2 : -left / (1.4 * h), amp: mix(1, 0.75, clamp(since * 6)), bow: 0.12, wind: 0.6 * s2(clamp(-since * 4)), arms: since > -0.2 ? 'open' : 'down', act: mix(-0.7, 0.55, s2(lin(-0.2, 0, since))), nod: -0.3, l: 0.9, r: 0.5 });
  ctx.restore();
}

/** A picture on a wall that runs away from us to the side: left edge x0 from y0 to y1, right edge x1 from y2 to y3. shift = how far it is still pushed out to the right, 0..1 of its width */
function slanted(ctx, picture, [x0, y0, y1], [x1, y2, y3], { shift = 0, strips = 150 } = {}) {
  const [near, far] = [y1 - y0, y3 - y2];
  const screen = (v) => (1 / mix(1 / near, 1 / far, v) - near) / (far - near); // share of the wall → share of the picture
  for (let i = 0; i < strips; i++) {
    const [v0, v1] = [Math.max(shift, i / strips), (i + 1) / strips]; // the first strip is as narrow as it has to be, so that the letters glide and do not jump from strip to strip
    if (v1 - v0 < 1e-6) continue;
    const [a, b] = [screen(v0), screen(v1)];
    const [ax, bx] = [mix(x0, x1, a), mix(x0, x1, b)];
    const m = (a + b) / 2;
    const [top, low] = [mix(y0, y2, m), mix(y1, y3, m)];
    ctx.drawImage(picture, (v0 - shift) * picture.width, 0, (v1 - v0) * picture.width, picture.height, ax, top, bx - ax + 0.8, low - top);
  }
}

// ── 2.38: the marquee ──
/** Its face on the screen, left edge near, right edge far */
const FACE = { left: [250, 60, 640], right: [1700, 236, 606] };
const SIGN = { w: 1500, h: 560 };
const faceAt = (u, v) => { const { left, right } = FACE; const [near, far] = [left[2] - left[1], right[2] - right[1]]; const m = (1 / mix(1 / near, 1 / far, u) - near) / (far - near); return [mix(left[0], right[0], m), mix(mix(left[1], right[1], m), mix(left[2], right[2], m), v)]; };
export const faceQuad = () => [faceAt(0, 0), faceAt(1, 0), faceAt(1, 1), faceAt(0, 1)];
/** The rail that stays empty, middle on the screen */
export const EMPTY_RAIL = faceAt(0.88, 0.955); // far to the right of the waiting legs, so that they leave the picture when the camera goes in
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
/** rows = [0..1, 0..1, 0..1] how far each line is pushed onto its rail · walk = how far whoever waits under it still has to go to his place, in pixels, settled 0..1 = he stands and taps his foot */
export function marquee(ctx, t, { rows = [1, 1, 1], empty = 0, walk = 0, settled = 1, cam = [0, 0, 1] } = {}) {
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
      twinkle(q, x, y, mix(70, 38, u) * mix(1, 0.8, v), chase(t, i + row, 5));
    }
    halo(q, 960, 380, 1000, '#ffc26a', 0.42, { grain: 0.35 });
    form(q, [[a[0] - 26, a[1] - 26], [b[0] + 14, b[1] - 16], [d[0] + 14, d[1] + 12], [e[0] - 26, e[1] + 22]], '#23308f', sh(0, 40, 0, 200, '#6f86ee', 0.8), sh(200, 0, 420, 0, '#8ea2ff', 0.7));
    const [face, f] = memo('s2b marquee face', () => canvas(SIGN.w, SIGN.h)); // board and letters first lie flat on one page, then they are slanted together in fine strips: wide ones put steps into the letters
    f.reset();
    f.drawImage(signBoard(), 0, 0);
    if (empty > 0) { // the board goes dim but for the place where the date would hang
      form(f, (c) => c.rect(0, 0, SIGN.w, 389), rgba('#4a2c6a', 0.5 * empty));
      const from = 892; // with air behind the colon
      form(f, (c) => c.rect(0, 389, from, 171), rgba('#4a2c6a', 0.22 * empty));
      const [x0, x1, y0, y1] = [from + 16, 1474, 404, 524];
      form(f, (c) => c.rect(from, 389, SIGN.w - from, 147), rgba('#fffef6', empty), sh(SIGN.w + 200, 0, 1300, 0, rgba('#ffe9b0', 1), 0.5 * empty));
      f.save();
      f.globalAlpha = empty; f.strokeStyle = '#c0743a'; f.lineWidth = 7; f.lineCap = 'round'; f.setLineDash([22, 20]);
      f.beginPath(); f.roundRect(x0 + 10, y0 + 2, x1 - x0 - 20, y1 - y0 - 6, 10); f.stroke();
      f.restore();
    }
    ROWS.forEach((row, i) => { if (rows[i] > 0) f.drawImage(signRow(...row), (1 - rows[i]) * SIGN.w, 0); });
    slanted(q, face, FACE.left, FACE.right, { strips: 600 });
    if (empty > 0) { const [gx, gy] = faceAt(0.79, 0.82); halo(q, gx, gy, 430, '#fff0c0', (0.5 + 0.08 * Math.sin(5 * t)) * empty, { flat: 0.45, grain: 0.35 }); }
    for (let i = 0; i <= 26; i++) { const [x, y] = faceAt(i / 26, 0); twinkle(q, x, y - 14, mix(62, 36, i / 26), chase(t, i, 4)); }
    // somebody waits under it
    const tap = Math.max(0, Math.sin(t * 8)) * (Math.sin(t * 1.3) > -0.75 ? 1 : 0);
    const [x, y] = [1330 - walk, 962];
    const below = (px) => 655 - ((px - 1070) * 15) / 660; // the lower edge of the sign, it runs away to the right
    form(q, [[x - 70, y - 6], [x + 150, y - 6], [x + 300, y + 96], [x + 10, y + 96]], rgba('#0a0f3c', 0.7));
    framed(q, [[x - 260, below(x - 260)], [x + 400, below(x + 400)], [x + 400, 1080], [x - 260, 1080]], (c) => giant(c, x + 60, y, 1000, { only: ['legs'], yaw: mix(74, 38, settled), wide: -0.1, amp: mix(1, 0.3, settled), ph: mix(0.52, 0.68, tap * settled) - walk / (GIANT_STRIDE * 1000), l: 1, r: 0.3, shade: 0.55, ground: 0 }));
  });
  finish(ctx, t, 0.3);
}

/** A pillar of the arcade, close to us, light from the marquee on its right side. x = its middle, half = half its width */
export function pillar(ctx, x, half) {
  form(ctx, (c) => c.rect(x - half, -20, 2 * half, H + 40), '#10175a', sh(x + half + 10, 0, x - 0.1 * half, 0, '#c98f6a', 0.85), sh(x - half - 10, 0, x - 0.2 * half, 0, '#3a4cae', 0.6));
  for (const y of [150, 420, 690, 960]) form(ctx, (c) => c.rect(x - half, y, 2 * half, 7), rgba('#070b30', 0.7));
  form(ctx, (c) => c.rect(x - half - 14, H - 96, 2 * half + 28, 140), '#141c66', sh(x + half + 24, 0, x, 0, '#c98f6a', 0.8), sh(0, H + 40, 0, H - 60, '#070b30', 0.8));
}

// ── 2.39 and 2.40: the arm over the carpet ──
/** The sprue bar over the carpet: middle, thickness */
export const BAR_AT = { y: 84, thick: 96 };
/** The floor of the living room, lens just above it: boards, and on them a woven rug. Metres, Z = 0 at the lower edge of the picture */
const BOARDS = stage({ x: 0, h: 0.35, d: 1, yh: 470, f: 1771 });
const RUG = { left: -0.63, far: 1.06, border: 0.15 };
const onFloor = (y) => (0.35 * 1771) / (y - 470) - 1; // Z of a line on the screen
const YARN = { field: '#3e55bd', deep: '#26389c', cream: '#f4dfc6', rose: '#d08a98', plum: '#8a6ab4' };
/** The pattern of the rug: a border with a cream line and little rhombs in it, rows of large rhombs in the field */
function yarnAt(X, Z) {
  const edge = Math.min(X - RUG.left, RUG.far - Z);
  if (edge < 0.018) return YARN.plum;
  if (edge < RUG.border) {
    if (edge < 0.034 || edge > RUG.border - 0.018) return YARN.cream;
    const along = X - RUG.left < RUG.far - Z ? Z : X;
    const rhomb = Math.abs((((along + 5) / 0.11) % 1) - 0.5) * 0.11 + Math.abs(edge - 0.083);
    return rhomb < 0.03 ? YARN.rose : rhomb < 0.043 ? YARN.cream : YARN.deep;
  }
  const [across, away] = [0.36, 0.3];
  const row = Math.floor((Z + 5) / away);
  const d = Math.abs((((X + 5 + (row % 2) * across * 0.5) / across) % 1) - 0.5) * 2 + Math.abs((((Z + 5) / away) % 1) - 0.5) * 2;
  return d < 0.24 ? YARN.cream : d < 0.52 ? YARN.rose : d < 0.66 ? YARN.deep : d < 0.78 ? YARN.cream : YARN.field;
}
const LOOP = 0.0165;
/** Loops of wool, one beside the other, row behind row from Z0 (far) to Z1 (near) and from X0 to X1. Each has the colour of the pattern at its place */
function loops(c, X0, X1, Z0, Z1) {
  for (let j = Math.floor(Z0 / 0.0155); j >= Math.ceil(Z1 / 0.0155); j--) {
    const Z = j * 0.0155;
    const k = BOARDS.k(Z);
    const y = BOARDS.Y(0, Z);
    const [w, h] = [LOOP * k * 0.62, LOOP * k * 0.5];
    for (let i = Math.ceil(Math.max(X0, RUG.left) / LOOP); i * LOOP <= X1; i++) {
      const X = (i + (j % 2 ? 0.5 : 0)) * LOOP;
      const chance = Math.abs(Math.sin(i * 12.9898 + j * 78.233) * 43758.5453) % 1;
      const x = BOARDS.X(X, Z) + w * 0.3 * (chance - 0.5);
      if (x < -40 || x > W + 40) continue;
      const wool = yarnAt(X, Z);
      const high = h * (0.95 + 0.35 * chance);
      c.fillStyle = mixHex(wool, '#1a1f66', 0.42);
      c.beginPath(); c.ellipse(x - w * 0.12, y + h * 0.15, w, high, 0, 0, 7); c.fill();
      c.fillStyle = mixHex(wool, chance > 0.5 ? '#ffe2b0' : wool, 0.1 + 0.12 * chance);
      c.beginPath(); c.ellipse(x + w * 0.06, y - h * 0.16, w * 0.8, high * 0.76, 0, 0, 7); c.fill();
      c.strokeStyle = mixHex(wool, '#fff0cc', 0.55); // the sun on its right shoulder
      c.lineWidth = Math.max(1, 0.11 * w);
      c.beginPath(); c.ellipse(x + w * 0.06, y - h * 0.16, w * 0.62, high * 0.6, 0, -1.9, -0.1); c.stroke();
    }
  }
}
const rugFloor = () => still('rug on boards', (c) => {
  form(c, (q) => q.rect(-20, 686, W + 40, 420), '#a86f74', orb(1660, 760, 900, '#ffd79a', 0.95), sh(-60, 0, 620, 0, '#5a3f7e', 0.85), sh(0, 682, 0, 720, '#6d4a80', 0.6));
  const random = prng(238);
  for (const [i, y] of [706, 733, 768, 814, 876, 960].entries()) { // boards
    form(c, (q) => q.rect(-20, y, W + 40, 1.6 + 0.9 * i), rgba('#4a2f60', 0.75));
    form(c, (q) => q.rect(-20, y + 1.6 + 0.9 * i, W + 40, 1.4 + 0.5 * i), rgba('#ffe6bc', 0.35));
    for (let n = 0; n < 3; n++) { const X = -1.6 + 3.2 * random(); const [za, zb] = [onFloor(y), onFloor([706, 733, 768, 814, 876, 960, 1085][i + 1])]; form(c, limb([BOARDS.pt(X, 0, za), BOARDS.pt(X, 0, zb)], [1.2 + 0.4 * i, 1.4 + 0.5 * i], 4), rgba('#4a2f60', 0.7)); }
  }
  // its fringe: knots at the short edge, threads that lie on the boards
  const [far, near] = [RUG.far, -0.02];
  for (let Z = far - 0.012; Z > near; Z -= 0.058) {
    const k = BOARDS.k(Z);
    const [x, y] = BOARDS.pt(RUG.left, 0.004, Z);
    const [long, way] = [(0.1 + 0.02 * random()) * k, 0.03 * (random() - 0.4) * k];
    form(c, limb([[x + 4, y + 0.006 * k], [x - long * 0.5, y + 0.01 * k + way * 0.2], [x - long, y + 0.008 * k + way * 0.45]], [0.003 * k, 0.0034 * k, 0.002 * k], 10), rgba('#3a2560', 0.5));
    for (const off of [-0.0022, 0.0026]) form(c, limb([[x + 4, y + off * k], [x - long * 0.5, y + off * k + way * 0.2 - 0.002 * k], [x - long * 0.96, y + 1.6 * off * k + way * 0.45]], [0.0022 * k, 0.0023 * k, 0.0014 * k], 10), '#f4dfc6', sh(x - long, y + 0.012 * k, x - long * 0.5, y - 0.004 * k, '#b58aa6', 0.6));
    form(c, (q) => q.arc(x - 0.006 * k, y, 0.0085 * k, 0, 7), '#fff0d6', sh(x - 0.016 * k, y + 0.01 * k, x, y, '#b58aa6', 0.8));
  }
  // the rug: its thickness first, a dark seam on the boards
  const quad = [BOARDS.pt(RUG.left, 0, far), BOARDS.pt(2.2, 0, far), BOARDS.pt(2.2, 0, near - 0.06), BOARDS.pt(RUG.left, 0, near - 0.06)];
  form(c, quad.map(([x, y], i) => [x - (i === 0 || i === 3 ? 5 : 0), y - (i < 2 ? 9 : -4)]), '#4a3a8e');
  loops(c, RUG.left, 1.8, far - 0.006, near - 0.05);
  const light = (q) => trace(q, quad.map(([x, y], i) => [x - 12, y - (i < 2 ? 12 : 0)]));
  form(c, light, null, orb(1700, 860, 980, '#ffdf9e', 0.5), sh(-100, 0, 700, 0, '#1b2272', 0.55), sh(0, 1100, 0, 990, '#1b2272', 0.5));
});
const sunnyRoom = () => still('sunny room', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.5 + 0.55 * Math.exp(-(((x - 1560) / 700) ** 2) - ((y - 420) / 460) ** 2) - 0.28 * lin(700, 0, x), [[0, '#7a5a9c'], [0.35, '#b57fa4'], [0.62, '#eab184'], [0.85, '#ffd996'], [1, '#fff4cc']], { grain: 0.3, seed: 71 }), 0, 0);
  // the window throws its panes on the wall, far behind the carpet stand your sofa and a chair
  for (const [x, y] of [[1240, 214], [1452, 180], [1240, 424], [1452, 390]]) form(c, [[x, y], [x + 190, y - 30], [x + 190, y + 158], [x, y + 188]], rgba('#fffae2', 0.62));
  form(c, (q) => q.rect(0, 640, W, 60), rgba('#fff0cf', 0.55));
  form(c, (q) => q.rect(-20, 560, 620, 124), '#4a357e', sh(620, 0, 360, 0, '#9a6a9a', 0.7));
  for (const x of [70, 520]) form(c, [[x, 566], [x + 44, 566], [x + 34, 690], [x + 10, 690]], '#a8708a', sh(x + 50, 0, x + 8, 0, '#ffd9a0', 0.8));
  form(c, (q) => q.roundRect(-80, 190, 690, 392, 74), '#8a6ab4', sh(620, 0, 250, 0, '#e3a8bc', 0.75), sh(0, 600, 0, 400, '#5a3f8e', 0.8));
  form(c, (q) => q.rect(-20, 392, 616, 7), rgba('#4a357e', 0.6));
  for (const [x, lean, wide] of [[1108, -16, 30], [1246, 8, 24], [1668, -8, 24], [1806, 18, 30]]) form(c, [[x - lean, 120], [x - lean + wide, 120], [x + lean + wide * 0.72, 676], [x + lean + wide * 0.28, 676]], '#a9708c', sh(x + wide + 8, 0, x, 0, '#ffe6b4', 0.8));
  form(c, (q) => q.rect(1112, 470, 706, 18), '#a9708c', sh(0, 466, 0, 484, '#ffe6b4', 0.8));
});
/** Snips: (x, y) = the point where they cut, size = their length, open 0..1 */
function snips(ctx, x, y, size, open, rot) {
  scaled(ctx, x, y, size / 1000, (c) => {
    for (const side of [-1, 1]) scaled(c, 260, 0, 1, (q) => {
      form(q, (z) => blob(z, [[-268, 4 * side], [-150, side * 62], [20, side * 58], [60, side * 10], [-40, -side * 18]], { k: 0.35 }), '#8d99d8', sh(-200, 60 * side, 0, -40 * side, '#2f3a86', 0.8), sh(-268, -30, -60, 10, '#ffffff', 0.9));
      form(q, (z) => blob(z, limb([[30, side * 6], [260, side * 96], [560, side * 124], [1060, side * 110]], [40, 44, 44, 42], 30)), '#7a5cb8', sh(700, 220, 660, 20, '#35267a', 0.8), sh(0, -240, 60, 10, '#dcc0ff', 0.8));
    }, side * 0.24 * open);
    form(c, (q) => q.arc(262, 0, 34, 0, 7), '#5a68b4', orb(252, -10, 24, '#ffffff', 0.9));
  }, rot);
}
/** The vacuum, flat as a coin. (x, y) = the ground under its middle, w = its width, on 0..1 = its strip of light */
export function vacuum(ctx, x, y, w, { t = 0, on = 1, flat = null } = {}) {
  scaled(ctx, x, y, w / 1000, (c) => {
    if (flat) { form(c, (q) => q.roundRect(-500, -176, 1000, 160, 60), flat); form(c, (q) => q.roundRect(-150, -232, 300, 70, 30), flat); return; }
    form(c, (q) => q.roundRect(-500, -150, 1000, 134, [40, 40, 60, 60]), '#4a58ac', sh(-500, 0, -40, 0, '#1a2470', 0.9), sh(0, -16, 0, -90, '#141c5e', 0.9), sh(500, 0, 250, 0, '#ffcf8e', 0.8));
    form(c, (q) => q.ellipse(0, -150, 500, 54, 0, 0, 7), '#aab2e6', sh(-500, 0, 60, 0, '#5160b4', 0.8), sh(500, -190, 160, -140, '#fff0cc', 0.95));
    form(c, (q) => q.roundRect(-150, -232, 300, 86, 40), '#7f8cd2', sh(-150, 0, 40, 0, '#2f3a86', 0.8), sh(150, 0, 40, 0, '#ffe0a8', 0.8));
    form(c, (q) => q.roundRect(-300, -92, 600, 16, 8), mixHex('#27347e', '#8fe6ff', step16(on)));
    if (on > 0) halo(c, 0, -84, 420, '#37bde0', (0.32 + 0.1 * Math.sin(3 * t)) * on, { grain: 0.2 });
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
/** The arm on the bar: shoulder, elbow, wrist, angle and size of its hand, thickness */
const HANGS = { s: [960, 204], e: [986, 336], w: [950, 520], roll: 176, size: 276, r: 84 };
/** …and as it grows out of the vacuum that stands at x, y. down 0..1 = into the wool, high 0..1 = up again with what it has found, lag = it hangs back when he drives */
const onVacuum = (x, y, { down = 0, high = 0, lag = 0, t = 0 }) => ({
  s: [x, y - 176], e: [x + mix(150, 60, down) + 40 * high + 34 * lag, mix(y - 400, y - 440, down) + 20 * high],
  w: [x + mix(-120, -300, down) + 20 * high + 80 * lag, mix(y - 440, y - 90, down) - 50 * high + 6 * Math.sin(3 * t)], roll: mix(-50, -128, down) * (1 - high) - 62 * high + 16 * lag, size: ARM_SIZE * 0.94, r: 78,
});
/** Off the bar it falls, turns over once like a cat and has its shoulder below. w 0..1, x, y = the vacuum it lands on */
const turnsOver = (w, x, y) => {
  const [spin, from] = [Math.PI * s2(w), [960, 380]];
  const at = [mix(from[0], x, w), mix(from[1], y - 352, w * w)];
  const round = ([px, py]) => { const [dx, dy] = [px - from[0], py - from[1]]; return [at[0] + dx * Math.cos(spin) - dy * Math.sin(spin), at[1] + dx * Math.sin(spin) + dy * Math.cos(spin)]; };
  return { ...HANGS, s: round(HANGS.s), e: round(HANGS.e), w: round(HANGS.w), roll: HANGS.roll - 360 + 180 * s2(w) };
};
const armBetween = (a, b, u) => ({ s: pointBetween(a.s, b.s, u), e: pointBetween(a.e, b.e, u), w: pointBetween(a.w, b.w, u), roll: mix(a.roll, b.roll, u), size: mix(a.size, b.size, u), r: mix(a.r, b.r, u) });
/** The sock: high 0 = it lies on the rug, its top where the hand pinches it · 1 = it hangs from the hand */
function foundSock(q, [wrist, size, roll, elbow], high, t) {
  const pinch = handAt(...wrist, size, { kind: 'robot', side: 'right', pose: POSE.pinch, yaw: 98, roll, elbow });
  const tip = [(pinch.index[0] + pinch.thumb[0]) / 2, (pinch.index[1] + pinch.thumb[1]) / 2];
  const hangs = s2(lin(0.05, 0.75, high));
  const sock2 = (c, flat = null) => { c.translate(6, -6); c.scale(1, mix(0.62, 1, hangs)); c.rotate(mix(1.42, 0, hangs) + 0.1 * Math.sin(5 * t - 0.6) * hangs); c.translate(0, 132); sock(c, 0, 0, 300, { foot: mix(60, 28, high), sway: 14 * Math.sin(5 * t) * hangs, l: 0.3, r: 1, shade: 0.7, fat: 0.55, ...(flat ? { flat } : {}) }); };
  if (hangs < 1) form(q, (c) => c.ellipse(tip[0] - 150, tip[1] + 22, 150, 20, 0, 0, 7), rgba('#141a5c', 0.45 * (1 - hangs)));
  scaled(q, tip[0], tip[1], 1, (c) => sock2(c));
}
/**
 * cut = seconds since the snips closed (< 0 not yet, they come) · unsold 0..1 = the sign falls out of its hand
 * comes 0..1 = the vacuum rolls under it · falls 0..1 = it turns over and lands on the vacuum · click = seconds since its shoulder clicked in (< 0 not yet)
 * goes 0..1 = the vacuum drives on with it · dive 0..1 = the hand goes down into the wool, up 0..1 = and holds up a sock · bar = false: the bar is drawn by somebody else
 */
export function overTheCarpet(ctx, t, { cut = -9, unsold = 0, comes = 0, falls = 0, click = -1, goes = 0, dive = 0, up = 0, bar = true, cam = [0, 0, 1] } = {}) {
  placed(ctx, [960 + cam[0], 540 + cam[1]], cam[2], [960, 540], (q) => {
    q.drawImage(sunnyRoom(), 0, 0);
    q.drawImage(rugFloor(), 0, 0);
    if (bar) hangingBar(q, cut);
    // where the vacuum is
    const x = mix(mix(2380, 960, s2(comes)), 880, s2(goes));
    const jolt = click < 0 ? 0 : 15 * Math.exp(-7 * click) * Math.cos(24 * click);
    const y = 893 + 5 * Math.sin(x / 42) + jolt;
    // where the arm is
    const swing = 0.05 * Math.sin(t * 2.1) * (1 - falls);
    const [down, high] = [s2(dive) * (1 - s2(up)), s2(up)];
    const lag = Math.sin(Math.PI * goes) * (1 - s2(dive));
    let joints = click < 0 ? turnsOver(falls, x, y) : armBetween(turnsOver(1, x, y), onVacuum(x, y, { down, high, lag, t }), bk(lin(0, 0.36, click), 1));
    if (click < 0 && swing) { const about = ([px, py]) => { const [dx, dy] = [px - 960, py - 74]; return [960 + dx * Math.cos(swing) - dy * Math.sin(swing), 74 + dx * Math.sin(swing) + dy * Math.cos(swing)]; }; joints = { ...joints, s: about(joints.s), e: about(joints.e), w: about(joints.w), roll: joints.roll + (swing * 180) / Math.PI }; }
    // the sun comes from the right, so what stands here throws its shadow to the left
    if (comes > 0) { form(q, (c) => c.ellipse(x - 110, y + 2, 400, 40, 0, 0, 7), rgba('#141a5c', 0.5)); form(q, (c) => c.ellipse(x - 12, y - 2, 362, 22, 0, 0, 7), rgba('#0c1040', 0.7)); }
    const holdsSock = high > 0 || dive >= 1;
    const reach = onVacuum(880, 893 + 5 * Math.sin(880 / 42), { down: 1, t: 0 }); // the sock lies where the hand will come down
    if (!holdsSock) foundSock(q, [reach.w, reach.size, reach.roll, reach.e], 0, t);
    upperArm(q, joints.s, joints.e, joints.r);
    if (comes > 0) vacuum(q, x, y + 10, 720, { t, on: click < 0 ? 0 : s2(lin(0.02, 0.2, click)) });
    if (unsold < 1) { const [gx, gy] = [joints.w[0] - 6, joints.w[1] + 110]; saleSign(q, falls > 0 ? 950 : gx, (falls > 0 ? 630 : gy) + 540 * unsold * unsold, 480, -swing * 1.4 + 0.02 - 0.34 * unsold); }
    const holds = holdsSock ? 1 : click < 0 ? 1 - s2(lin(0, 0.45, unsold)) : 0.6 * down;
    const o = { kind: 'robot', side: 'right', pose: mixPose(click < 0 ? POSE.open : POSE.rest, POSE.pinch, holds), yaw: 98, roll: joints.roll, elbow: joints.e, l: 0.25, r: 1, shade: 0.7 };
    if (holdsSock) foundSock(q, [joints.w, joints.size, joints.roll, joints.e], high, t);
    hand(q, ...joints.w, joints.size, o);
    if (click >= 0 && click < 0.5) halo(q, x, y - 150, 330, '#8fe6ff', 0.8 * lin(-0.02, 0.06, click) * Math.exp(-6 * click), { grain: 0.3 });
    if (cut > -0.75 && cut < 0.9) { // the snips come from the right, whoever holds them stands outside
      const near = s2(lin(-0.75, -0.14, cut)) * (1 - s2(lin(0.24, 0.9, cut)));
      snips(q, 1000 + 1150 * (1 - near), 186 + 60 * (1 - near), 900, 1 - lin(0, 0.08, cut), 0.1);
    }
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
export const SPONGE = { x: 1010, y: 520, h: 884 }; // all of California is in the picture, from its straight edge in the north to its tip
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
    framed(c, (q) => q.rect(0, -1010, 300, 1020), (q) => giant(q, 0, 0, 1000, { ...pose, tint: '#aebbec' }));
    const { visor } = { visor: [0, -905] };
    form(c, (q) => q.roundRect(visor[0] - 62, visor[1] - 34, 124, 68, 32), '#2443ad');
    const grip = giantAt(0, 0, 1000, pose).hands.left.grip;
    scaled(c, grip[0], grip[1] + 142, 1, (q) => { form(q, [[-78, -70], [78, -70], [58, 78], [-58, 78]], '#2443ad', sh(-80, 0, 20, 0, '#6f8ff0', 0.8)); q.strokeStyle = '#2443ad'; q.lineWidth = 9; q.beginPath(); q.arc(0, -70, 74, Math.PI, 0); q.stroke(); });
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
/** The sponge and the robot hand that holds it. rot = radians, it turns about the middle of the sponge, reach 0..1 = the arm is stretched for a long stroke */
export function spongeInHand(ctx, { x, y, h, rot = 0, squeeze = 0, reach = 0 }) {
  const k = h / 1000;
  coastSponge(ctx, x, y, h, { squeeze: 0.7 * squeeze, wet: 1, thick: [66, 40], rot, fine: true });
  const [dx, dy] = [262 * k - 34 * squeeze, 60 * k];
  const at = [x + dx * Math.cos(rot) - dy * Math.sin(rot), y + dx * Math.sin(rot) + dy * Math.cos(rot)];
  const far = Math.max(800, W + 260 - at[0]); // its elbow always stays outside the picture
  hand(ctx, ...at, 0.56 * h, { kind: 'robot', side: 'right', pose: mixPose(POSE.open, POSE.clasp, 0.6), yaw: 200, roll: -84 + (rot * 180) / Math.PI, elbow: [at[0] + far, at[1] + far * mix(0.4125, 0.5, reach)], l: 0.9, r: 0.15, shade: 0.8 });
}
/** Down the middle of the sponge, in its own units: what it wipes away ends here, and nobody sees the edge */
export const WIPES = [[-235, -720], [-235, -500], [-220, -180], [15, 100], [290, 450], [330, 720]];
/** squeeze 0..1 = the hand presses · grown 0..1 = foam along the coast · pile 0..1 = foam on the ground · crew 0..1 = the paper people unfold · drips = seconds since the hand first pressed, no drop is older than that · held = false: sponge and hand are drawn by somebody else, shade 0..1 = its shadow on the ground */
export function californiaSponge(ctx, t, { held = true, shade = 1, squeeze = 0, drips = Infinity, grown = 0, pile: heap = 0, crew = 0, cam = [0, 0, 1], runs = 0 } = {}) {
  placed(ctx, [960 + cam[0], 540 + cam[1]], cam[2], [960, 540], (q) => {
    q.drawImage(spongeRoom(), 0, 0);
    const { x, y, h } = SPONGE;
    const k = h / 1000;
    within(q, [[-80, 120], [-80, 700], [1500, 1100], [1500, -200]], (c) => halo(c, 60, 380, 1300, '#ffe9bb', 0.16, { grain: 0.4, flat: 0.2 }));
    form(q, [[x - 160 * k, 956], [x + 430 * k, 946], [x + 1100 * k, 1010], [x + 300 * k, 1040]], rgba('#050824', 0.75 * shade));
    for (let i = 0; i < 8; i++) { // it drips
      const [px, py] = SHORE[(i * 3) % SHORE.length];
      const u = (t * 0.9 + i * 0.37) % 1;
      const fall = py * k + y + 40 + 760 * u * u;
      if (squeeze > 0.1 && u / 0.9 < drips && fall < 952) form(q, (c) => c.ellipse(x + px * k - 8, fall, 7, 13, 0, 0, 7), '#d9f4ff');
    }
    if (held) spongeInHand(q, { ...SPONGE, squeeze });
    SHORE.forEach(([px, py], i) => {
      const g = clamp(grown * 1.9 - i * 0.09);
      if (g > 0) foam(q, x + (px - 16) * k * (1 - 0.1 * squeeze), y + (py + 20 + 900 * runs * runs) * k, mix(60, 118, ((i * 7) % 5) / 4) * (0.5 + 0.5 * g) * (1 - 0.4 * runs), { n: 15, grown: g, seed: 5 + i, t, flat: 0.8 });
    });
    veil(q, '#0a1350', 0.62 * s2(lin(0, 0.45, crew))); // the lamp goes over to the crew: hand and sponge step back into the dark
    if (heap > 0 && runs < 1) for (let i = 0; i < 9; i++) foam(q, 60 + i * 225, 1010 + 14 * Math.sin(i * 2.2) + 300 * runs, 175, { n: 14, grown: clamp(heap * 1.8 - Math.abs(i - 3.4) * 0.14), seed: 30 + i, t, flat: 0.45 });
    if (crew > 0) crewOfFoam(q, 960, 960 + 500 * runs, 330, t, crew);
    if (heap > 0 && runs < 1) for (let i = 0; i < 8; i++) foam(q, 170 + i * 232, 1066 + 300 * runs, 165, { n: 12, grown: clamp(heap * 1.8 - Math.abs(i - 3) * 0.14), seed: 50 + i, t: t + 1, flat: 0.45 });
  });
  finish(ctx, t, 0.26);
}

// ── 2.43 and 2.44: by invitation only ──
/** A belt of foam from edge to edge, foamy above and below. The new picture may begin behind its middle */
const BELT = { w: 2120, h: 760, middle: 380 };
const foamBelt = () => still('foam belt', (c) => {
  const random = prng(19);
  form(c, (q) => q.rect(0, 250, BELT.w, 260), '#dfe9ff', sh(0, 560, 0, 300, '#9db4ee', 0.7));
  for (const [y, low, high, n] of [[268, 150, 205, 11], [500, 130, 190, 12], [384, 170, 225, 10]]) for (let i = 0; i < n; i++) foam(c, ((i + 0.5) * BELT.w) / n + 60 * (random() - 0.5), y + 56 * (random() - 0.5), mix(low, high, random()), { n: 13, grown: 1, seed: 100 + y + i, t: 0, flat: 0.8 });
  for (let i = 0; i < 26; i++) { const up = i % 2; foam(c, BELT.w * random(), up ? mix(40, 150, random()) : mix(620, 720, random()), mix(26, 60, random()), { n: 9, grown: 1, seed: 300 + i, t: 0, flat: 0.8 }); }
  c.globalCompositeOperation = 'source-atop'; // in the shade of the room, so that it does not flash
  c.fillStyle = rgba('#5f86dc', 0.32);
  c.fillRect(0, 0, BELT.w, BELT.h);
}, BELT.w, BELT.h);
/** y = its middle on the screen */
export function foamWave(ctx, t, y) {
  ctx.drawImage(foamBelt(), -100 + 24 * Math.sin(t * 3), y - BELT.middle, BELT.w, BELT.h);
}

/** The card on your mat, its middle and size in the still picture. It stands at the back edge of the mat: its type stays above the subtitles, near and far */
const CARD = { x: 960, y: 800, w: 418, h: 222 };
/** The middle of the board that folds down in 2.44 and then is the wall of 2.45 */
export const INCLUDED = { x: 960, y: 595 };
/** Their buckets, size = from the middle up to the grip */
const PAIL = 212;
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
    type(c, 'UP TO', -168, -38, { size: 44, font: 'sans', weight: 800, sp: 0, color: '#ffb35c' });
    type(c, `$${Math.round(dollars)}`, 164, 26, { size: 136, font: 'serif', color: '#ffd36b', align: 'right' });
    type(c, '/ HOUR', 164, 79, { size: 44, font: 'sans', weight: 800, sp: 0, color: '#ffb35c', align: 'right' });
    form(c, (q) => q.arc(-140, 58, 13, 0, 7), Math.sin(t * 9) > 0 ? '#ffd36b' : '#7a3b17');
  });
}
/** The board that folds down on two chains. (x, y) = the middle of its upper edge, down 0..1 swings open */
export function foldingSign(ctx, x, y, w, text, { down = 1, swing = 0, size = 74, h = 150, chains = 90 } = {}) {
  if (down <= 0) return;
  const fold = Math.cos((1 - down) * Math.PI / 2);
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
}
const HELLO = { from: [0.36, 0], who: [WHO.brian, WHO.brenda] };
/**
 * near 0..1 = the camera lies on the mat … 0 = it has climbed up · steps = [0..1, 0..1] each of the two on his way in · meters = [0..1, 0..1] · dollars · lean 0..1 = the people behind their shoulders · sign 0..1, words on it · card 0..1 = it lies there · giants = false
 */
export function byInvitation(ctx, t, { near = 0, steps = [1, 1], meters = [0, 0], dollars = 50, lean = 0, sign = 0, words: text = 'PEOPLE INCLUDED', card = true, giants = true, swing = 0 } = {}) {
  const zoom = mix(1, 1.92, near);
  placed(ctx, [960, mix(540, 545, near)], zoom, [960, mix(540, 1080 - 535 / 1.92, near)], (q) => {
    q.drawImage(morningPorch(), 0, 0);
    const lies = CARD; // its shadow first: it must not lie over their feet
    if (card) form(q, [[lies.x - lies.w / 2 + 10, lies.y + lies.h / 2], [lies.x + lies.w / 2 - 10, lies.y + lies.h / 2], [lies.x + lies.w / 2 + 50, lies.y + lies.h / 2 + 50], [lies.x - lies.w / 2 - 50, lies.y + lies.h / 2 + 50]], rgba('#1a1f6a', 0.6));
    if (giants) PAIR.forEach(({ x, y, h }, i) => {
      const u = steps[i];
      if (u <= 0) return;
      const side = i ? 1 : -1;
      const px = x + side * 900 * (1 - s2(u));
      const walks = Math.min(1, 6 * (1 - u)) * (u < 1 ? 1 : 0);
      const outer = i ? 'right' : 'left'; // the hand that carries
      const pose = { t, [outer]: ARM.carry, yaw: -side * mix(6, 78, s2(clamp((1 - u) * 4))), ph: (px - x) / (GIANT_STRIDE * h) * -side, amp: walks, l: i ? 0.95 : 0.2, r: i ? 0.2 : 0.95, light: '#ffe2a0', shade: 0.8, eyes: 0.9, ground: 0, chest: null, nod: 0.05, sway: 0.4 * Math.sin(t * 1.1 + i) };
      const at = giantAt(px, y, h, pose);
      form(q, [[px - 130, y - 8], [px + 130, y - 8], [px + 150 + (px - 960) * 0.5, H + 60], [px - 250 + (px - 960) * 0.5, H + 60]], null, (c) => halo(c, px + (px - 960) * 0.2, y + 60, 330, '#1a1f6a', 0.8, { op: 'source-over', flat: 0.8, grain: 0.35 }));
      if (lean > 0) { // the people who steer them lean out from behind the shoulder that is turned to the middle
        const [, sy] = at.shoulders[i ? 'right' : 'left'] ?? Object.values(at.shoulders)[i ? 0 : 1];
        const out = bk(clamp(lean), 1.1);
        const inner = [px - side * 160, sy];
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
      giant(q, px, y, h, pose);
      const [[gx, gy], roll] = [at.hands[outer].grip, 3 * Math.sin(t * 2 + i) + 5 * walks * Math.sin(2 * Math.PI * pose.ph)]; // the pail swings from his fist
      const hangs = (roll * Math.PI) / 180;
      bucket(q, gx - PAIL * Math.sin(hangs), gy - 13 + PAIL * Math.cos(hangs), PAIL, { handle: 90, foam: 0.7, l: pose.l, r: pose.r, shade: 0.7, roll });
      within(q, (c) => c.rect(gx - 60, gy - 34, 120, 90), (c) => giant(c, px, y, h, { ...pose, only: [outer] })); // and his fingers close round the wire
      const chest = at.chest;
      taximeter(q, chest.x, chest.y + 8, 270, { up: meters[i] <= 0 ? 0 : meters[i], dollars, t });
    });
    if (card) {
      const { x, y, w, h } = CARD;
      scaled(q, x, y, 1, (c) => c.drawImage(inviteCard(), -w / 2, -h / 2, w, h), -0.02);
    }
    if (sign > 0) foldingSign(q, INCLUDED.x, INCLUDED.y - 75, 900, text, { down: sign, swing, size: 78, h: 150, chains: 0 });
  });
  finish(ctx, t, 0.24);
}

// ── 2.45: the same bath twice ──
const ROOM = { w: 890, h: 830, y: 206, k: 0.77, from: 372 };
const ROOMS = { left: 40, right: 990 };
/** The door of the bath on its right wall, in the units of the bath */
const BATH_DOOR = [[1330, 67], [1570, -54], [1570, 929], [1330, 671]];
/** Where it is on the screen */
const swingOf = (u) => [[1330, 67], [mix(1352, 1570, u), mix(20, -54, u)], [mix(1352, 1570, u), mix(760, 929, u)], [1330, 671]];
export const doorQuad = (shut) => swingOf(s2(shut)).map(([x, y]) => [ROOMS.right + (x - ROOM.from) * ROOM.k, ROOM.y + 0 + y * ROOM.k]);
/** A blue door with two fields, any four corners: left top, right top, right bottom, left bottom */
export function paintDoor(ctx, [a, b, c, d]) {
  const at = (u, v) => pointBetween(pointBetween(a, b, u), pointBetween(d, c, u), v);
  form(ctx, [a, b, c, d], '#1f45a8', sh(b[0], 0, a[0], 0, '#0f1f6a', 0.7), sh(a[0], 0, mix(a[0], b[0], 0.1), 0, '#7f9bff', 0.6));
  for (const [v0, v1] of [[0.08, 0.45], [0.55, 0.92]]) form(ctx, [at(0.16, v0), at(0.84, v0), at(0.84, v1), at(0.16, v1)], '#183790', sh(at(0.16, v0)[0], 0, at(0.5, v0)[0], 0, '#4f7be0', 0.5));
  const [x, y] = at(0.92, 0.52);
  const r = 0.035 * Math.abs(b[0] - a[0]);
  form(ctx, (q) => q.ellipse(x, y, r, r * 1.5, 0, 0, 7), P.g2);
}
const HER = { a: { ...WHO.brenda }, b: { ...WHO.brian } };
function roomOf(ctx, x, draw) {
  framed(ctx, [[x, ROOM.y], [x + ROOM.w, ROOM.y], [x + ROOM.w, ROOM.y + ROOM.h], [x, ROOM.y + ROOM.h]], (c) => {
    c.translate(x, ROOM.y);
    scaled(c, 0, 0, ROOM.k, (q) => { q.translate(-ROOM.from, 0); draw(q); });
  });
}
const sparkle = (c, x, y, r, a) => { if (a > 0.02) form(c, [[x, y - r], [x + r * 0.16, y - r * 0.16], [x + r, y], [x + r * 0.16, y + r * 0.16], [x, y + r], [x - r * 0.16, y + r * 0.16], [x - r, y], [x - r * 0.16, y - r * 0.16]], rgba('#fff8dc', clamp(a))); };
const RUBBER = ['#58c4b4', '#c8fbe6', '#1b6a84'];
/** The two behind the tub on their knees: where, which side they face, when each of them gets up, where the two gloves of each stay on the rim */
const CLEANERS = [{ who: 'b', x: 1090, side: -1, shift: 1.4, waits: 0, rim: [1130, 1204] }, { who: 'a', x: 720, side: 1, shift: 0, waits: 0.13, rim: [640, 712] }];
/** One of them at `gone`: he scrubs, gets up, turns to the door and walks out through it */
function cleaner({ x, side, shift, waits }, t, gone) {
  const up = s2(lin(waits, waits + 0.15, gone));
  const turned = lin(waits + 0.13, waits + 0.25, gone);
  const goes = lin(waits + 0.19, waits + 0.19 + (1640 - x) / 1330, gone);
  const s = Math.sin(t * 13 + shift) * (1 - up);
  return { up, turned, goes, s, side, x: mix(x + 12 * s, 1640, goes), y: mix(mix(1215, 1040, up), 872, goes), h: mix(850, 650, goes), way: (1640 - x) * goes };
}
/** gone 0..1 = the two people get up, turn and walk out of the door, shut 0..1 = the door · same 0..1 = the plate drops onto the beam between the rooms, swing = how it rocks there · tiles = the lettering */
export function twoBaths(ctx, t, { gone = 0, shut = 0, same = 1, swing = 0, tiles = 1 } = {}) {
  form(ctx, (q) => q.rect(0, 0, W, H), '#101a62', sh(0, 0, 0, 220, '#2c3f9c', 0.7), sh(0, H, 0, 1030, '#070a22', 0.9));
  const B = home.bath({ view: 'tub', curtain: null });
  // left: one is still looking for the head of the brush, the other one holds its handle
  roomOf(ctx, ROOMS.left, (q) => {
    B.back(q, t);
    const look = Math.sin(t * 1.6);
    const puzzled = 0.5 + 0.5 * Math.sin(t * 0.9 + 0.4);
    giant(q, 770, 1236, 900, {
      t: t + 3, yaw: 14, turn: mix(0.62, 0.3, puzzled), tilt: 0.3 * Math.sin(t * 1.3), nod: mix(0.4, -0.12, puzzled), l: 1, r: 0.3, shade: 0.7, eyes: 1, ground: 0, chest: null,
      right: { at: [292, -888, 170], fingers: [0.15, -0.3, 0.9], palm: [-0.94, 0, 0.3], elbow: [1, 0.8, -0.2], hand: 'fist', holds: (c) => brush(c, 0, -46, 470, { roll: -90 + 14 * Math.sin(t * 2.6), off: true, l: 1, r: 0.8 }) },
      left: { at: [236, -500, 120], fingers: [0, 0.3, 1], palm: [0, 1, 0], elbow: [1, 0.4, -0.3], hand: 'rest' },
    });
    B.front(q, t);
    form(q, (c) => c.ellipse(900, 1050, 460, 36, 0, 0, 7), null, orb(900, 1050, 460, '#070a26', 0.95));
    giant(q, 700, 1048, 800, { ...HIS.scrub, yaw: 74, turn: 0.25 * look, nod: 0.35, t, l: 0.9, r: 0.2, shade: 0.8, eyes: 1, ground: 0 });
    const roll = 26 * Math.sin(t * 1.1);
    brushHead(q, 1404 + roll, 1000, 170, { roll: 30 + roll * 2, l: 0.8, r: 0.2, shade: 0.7 });
  });
  roomOf(ctx, ROOMS.right, (q) => {
    B.back(q, t);
    // the door stands in the side wall
    form(q, BATH_DOOR, '#ffd98c', sh(1330, 0, 1570, 0, '#f0a84e', 0.8));
    form(q, [[1310, 48], [1330, 67], [1330, 671], [1310, 650]], '#4766d0');
    paintDoor(q, swingOf(s2(shut)));
    const two = CLEANERS.map((one) => ({ ...one, ...cleaner(one, t, gone) }));
    for (const { who, x, y, h, side, s, up, turned, goes, way } of two) {
      if (goes >= 1) continue;
      if (turned < 0.5) scaled(q, x, y, 1, (c) => { c.scale(mix(1, 0.55, turned * 2), 1); personF(c, 0, 0, h, { ...HER[who], t, arms: turned > 0 ? 'down' : 'none', nod: mix(0.6, 0.1, up), turn: side * 0.4 * (1 - up) + 0.5 * up, l: 1, r: 0.4 }); });
      else scaled(q, x, y, 1, (c) => { c.scale(mix(0.7, 1, turned * 2 - 1), 1); personS(c, 0, 0, h, { ...HER[who], t, ph: way / (0.6 * h), amp: s2(lin(0, 0.12, goes)), l: 1, r: 0.6, load: (z, px, py) => bucket(z, px, py + 60, 130, { handle: 90 }), arms: 'carry' }); });
    }
    const wrists = ({ x, y, s }) => [-1, 1].map((side) => [x + 0.85 * (side * 74 + 60 * s), y - 0.85 * 566]);
    B.front(q, t, (inTub) => onItsPage(inTub, (c) => {
      for (const one of two) if (one.turned <= 0) for (const side of [-1, 1]) scaled(c, one.x, one.y, 0.85, (z) => bareArm(z, { ...HER[one.who].look, skin: RUBBER }, side, [side * 186 + 24 * one.s, -640], [side * 74 + 60 * one.s, -566]));
    }));
    for (const one of two) if (one.turned > 0) wrists(one).forEach(([px, py], i) => { // they strip the gloves off: two pairs on the rim are all that is left of them
      const off = lin(one.waits + 0.13 + 0.03 * i, one.waits + 0.25 + 0.03 * i, gone);
      const hang = Math.max(0, gone - one.waits - 0.25 - 0.03 * i);
      glove(q, mix(px, one.rim[i], s2(off)), mix(py, 726, off * off) - 70 * Math.sin(Math.PI * off), 150, mix(0, 0.5 * Math.exp(-9 * hang) * Math.sin(1 + 34 * hang) + 0.05 * Math.sin(t * 2.4 + i), off), RUBBER);
    });
    if (gone > 0) {
      const shine = lin(0.12, 0.5, gone);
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
  type(ctx, 'TWO ROBOTS', ROOMS.left + 54, 126, { ...label, a: tiles });
  type(ctx, 'TWO PEOPLE', ROOMS.right + ROOM.w - 54, 126, { ...label, align: 'right', a: tiles });
  if (same > 0) samePrice(ctx, 960, 214, same, swing);
  finish(ctx, t, 0.24);
}
/** One plate for both rooms: it drops onto the beam over the wall between them and points both ways. (x, y) = the middle of its lower edge, rock = it settles */
function samePrice(ctx, x, y, down, rock) {
  const fall = down < 0.6 ? (down / 0.6) ** 2 : 1 - 0.07 * Math.sin((Math.PI * (down - 0.6)) / 0.4);
  scaled(ctx, x, y - 260 * (1 - fall), 1, (c) => {
    const [half, h, tip] = [206, 148, 52];
    const plate = [[-half, -h], [half, -h], [half + tip, -h / 2], [half, 0], [-half, 0], [-half - tip, -h / 2]];
    form(c, plate.map(([px, py]) => [px + 12, py + 14]), rgba('#070a22', 0.5));
    form(c, plate, '#ffd36b', sh(0, 16, 0, -96, '#c9813c', 0.7), sh(-half - 70, -h, -60, -60, '#fff4c0', 0.9));
    for (const side of [-1, 1]) form(c, (q) => q.arc(side * (half + 14), -h / 2, 7, 0, 7), '#8a5a2c', orb(side * (half + 14) - 2, -h / 2 - 3, 5, '#fff4c0', 0.9)); // two screws
    type(c, 'ABOUT THE', 0, -94, { size: 38, font: 'sans', weight: 800, sp: 2, color: '#3a2412', align: 'center' });
    type(c, 'SAME PRICE', 0, -32, { size: 58, font: 'sans', weight: 800, sp: 1, color: '#3a2412', align: 'center' });
  }, 0.16 * rock);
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
    if (random() < 0.5) { const top = 740 - h + 22 + 40 * random(); if (i !== 11) form(c, (q) => q.rect(x + 9, top, 9, 14), '#ffcf6a'); } // the one in house 11 would stick out beside his thigh like a yellow chip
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
/** One brown suitcase that hangs from a hand at (x, y), w wide. tag = what hangs on its handle: turned 0..1 shows its front · body: false = only the tag, it hangs outside his fist */
function luggage(ctx, x, y, w, { tag = null, lit = 0, sway = 0, body = true } = {}) {
  scaled(ctx, x, y, w / 200, (c) => {
    if (body) {
      c.strokeStyle = '#d79f38'; c.lineWidth = 9; c.beginPath(); c.roundRect(-30, -2, 60, 44, 16); c.stroke();
      form(c, (q) => q.roundRect(-100, 34, 200, 236, 20), '#7b4a32', sh(-100, 270, 10, 120, '#33172a', 0.9), sh(104, 60, 20, 150, '#f0b878', 0.55 + 0.45 * lit), sh(0, 30, 0, 74, '#c98a56', 0.7));
      for (const u of [-50, 50]) { form(c, (q) => q.rect(u - 11, 34, 22, 236), '#4a2a28', sh(u + 11, 0, u - 6, 0, '#c98a56', 0.7)); form(c, (q) => q.roundRect(u - 15, 92, 30, 24, 5), '#f0c060', sh(u - 15, 92, u, 104, '#fff3c0', 0.9)); }
      for (const [cx, cy] of [[-88, 46], [88, 46], [-88, 258], [88, 258]]) form(c, (q) => q.arc(cx, cy, 15, 0, 7), '#d79f38', orb(cx - 4, cy - 5, 11, '#ffe9a8', 0.9));
    }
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
  type(c, 'WELCOME,', 0, 53, { size: 54, font: 'sans', weight: 800, sp: 4, color: '#2b1c5a', align: 'center' });
  type(c, 'ROOMMATE', 0, 113, { size: 60, font: 'sans', weight: 800, sp: 5, color: '#1f45a8', align: 'center' });
}, 0.02 * Math.sin(t * 1.4));
const LIT_PAGE = { w: 860, h: 1040, x: 430, y: 980 };
const litPage = () => memo('s2b lit page', () => canvas(LIT_PAGE.w, LIT_PAGE.h));
/** His joints, in the order in which they close: what moves, and by how much while he is still a kit, px */
const JOINTS = { legs: [0, 46], left: [84, 10], right: [-84, 10], head: [0, -30] }; // from behind his left arm is on the right
const apartOf = (apart, name) => JOINTS[name].map((value) => value * (apart?.[name] ?? 0));
/** The giant with your open door on his right: gold on that side, night on the other, as on the thumbnail. apart = { legs, left, right, head } 0..1 = this part is not on him yet */
function inDoorLight(pose, apart = null) {
  const [page, c] = litPage();
  c.reset();
  if (!apart) giant(c, LIT_PAGE.x, LIT_PAGE.y, ROOMMATE.h, pose);
  else {
    const at = giantAt(LIT_PAGE.x, LIT_PAGE.y, ROOMMATE.h, pose);
    for (const name of ['legs', 'torso', 'left', 'right', 'head'].filter((one) => !pose.only || pose.only.includes(one))) {
      const [dx, dy] = name === 'torso' ? [0, 0] : apartOf(apart, name);
      if (name === 'torso') { // the sockets, dark and round: here something belongs
        for (const side of ['left', 'right']) if (apart[side] > 0.02) socket(c, at.hands[side].shoulder, [34, 50], [side === 'left' ? -24 : 24, 0], apartOf(apart, side));
        if (apart.head > 0.02) socket(c, [at.head.x, at.head.y + at.head.r * 1.16], [52, 20], [0, 0], [0, -30 * apart.head]);
        if (apart.legs > 0.02) for (const dx of [-76, 76]) socket(c, [at.waist[0] + dx, at.waist[1] + 62], [52, 26], [0, 0], [0, 40 * apart.legs]);
      }
      c.save();
      c.translate(dx, dy);
      giant(c, LIT_PAGE.x, LIT_PAGE.y, ROOMMATE.h, { ...pose, only: [name] });
      c.restore();
    }
  }
  c.globalCompositeOperation = 'source-atop';
  const wash = c.createLinearGradient(180, 0, 680, 0);
  [rgba('#152a94', 0.78), rgba('#2f4fc0', 0.42), rgba('#ffdf9a', 0), rgba('#ffd27a', 0.55)].forEach((colour, i) => wash.addColorStop(i / 3, colour));
  c.fillStyle = wash;
  c.fillRect(0, 0, LIT_PAGE.w, LIT_PAGE.h);
  return page;
}
/** A socket in his trunk, and the dashed line of a building kit that leads from it to the part */
const socket = (c, [x, y], [rx, ry], [ox, oy], [dx, dy]) => {
  form(c, (q) => q.ellipse(x + ox, y + oy, rx, ry, 0, 0, 7), '#0b1140');
  c.save();
  c.strokeStyle = '#fff3c4'; c.lineWidth = 5; c.lineCap = 'round'; c.setLineDash([9, 13]);
  c.beginPath(); c.moveTo(x + ox, y + oy); c.lineTo(x + 1.3 * dx, y + 1.3 * dy); c.stroke();
  c.restore();
};
/** The seam of a joint as it shuts: a strip of light round it. u = 0..1 from the click until it has gone */
function seamLight(ctx, at, name, u) {
  if (u <= 0 || u >= 1) return;
  const a = lin(0, 0.06, u) * (1 - s2(lin(0.3, 1, u)));
  const wide = mix(0.86, 1.08, 1 - (1 - u) ** 3);
  const [hx, hy] = [at.head.x, at.head.y + at.head.r * 1.02];
  const side = (one) => { const [x, y] = at.hands[one].shoulder; const way = x < at.waist[0] ? 1 : -1; return [x + way * 34, y, way]; };
  const arcs = name === 'head' ? [[hx, hy, 84, 26, 0.12, Math.PI - 0.12]] : name === 'legs' ? [[at.waist[0], at.waist[1] + 14, 134, 54, 0.12, Math.PI - 0.12]] : [[...side(name).slice(0, 2), 30, 66, side(name)[2] > 0 ? -1.45 : Math.PI - 1.45, side(name)[2] > 0 ? 1.45 : Math.PI + 1.45]];
  for (const [x, y, rx, ry, from, to] of arcs) {
    halo(ctx, x, y, 190 * wide, '#ffe6a0', 0.5 * a, { grain: 0.5 });
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.lineCap = 'round';
    for (const [width, colour] of [[26, rgba('#ffdf8a', 0.35)], [13, '#ffeebb'], [6, '#ffffff']]) { ctx.strokeStyle = colour; ctx.lineWidth = width; ctx.beginPath(); ctx.ellipse(x, y, rx * wide, ry * wide, 0, from, to); ctx.stroke(); }
    ctx.restore();
    for (let i = 0; i < 9; i++) { // a few sparks
      const way = (i / 9) * 2 * Math.PI + 0.4;
      const far = mix(46, 92 + 34 * ((i * 7) % 5) / 5, 1 - (1 - u) ** 2);
      form(ctx, (q) => q.arc(x + far * Math.cos(way) * 1.2, y + far * Math.sin(way), 5.5 * (1 - u), 0, 7), '#fff3c4');
    }
  }
}
const roommatePose = ({ t, turn = 0, eyes = 1, cyan = 0 }) => ({ t, yaw: 180, turn, nod: -0.02, left: ARM.carry, right: ARM.carry, l: 0.35, r: 1, light: '#ffe6b0', shade: 0.55, chest: null, ground: 0, sway: 0.25 * Math.sin(t * 0.9), eyes: eyes > 0 ? eyes : 0, think: cyan });
/**
 * tag 0..1 = the price tag turns round · sweep 0..1 = a light runs up him, from the socks to the head · turn 0..1 = he looks over to you, wave 0..1 = you raise your hand
 * eyes 0..1 amber, cyan 0..1 · him = false
 */
export function roommate(ctx, t, { tag = 0, sweep = -1, turn = -0.4, wave = 0, eyes = 1, cyan = 0, apart = null, clicks = null, raw = false, him = true, shadows = him, you = true, sign = 1, cam = [0, 0, 1], open = 1 } = {}) {
  placed(ctx, [960 + cam[0], 540 + cam[1]], cam[2], [960, 540], (q) => {
    const D = home.homeStreet({ ...STREET, open });
    D.back(q, t);
    q.drawImage(aroundYou(), 0, 0);
    const { x, y, h } = ROOMMATE;
    const pose = roommatePose({ t, turn, eyes: cyan > 0 ? 0 : eyes, cyan });
    halo(q, 1309, 640, 460, '#ffcf70', 0.42 * open, { grain: 0.4 });
    if (shadows) for (const [x0, x1, x2, x3] of [[x - 128, x - 24, x - 330, x - 560], [x + 26, x + 132, x - 40, x - 250]]) { // the light comes from the door, so his legs throw two long shadows towards us
      form(q, [[x0, y - 14], [x1, y - 14], [x2, H + 30], [x3, H + 30]], rgba('#070b30', 0.86));
    }
    if (you) {
      const [px, py, ph] = [DOORSTEP.x, DOORSTEP.y, 152];
      form(q, [[px - 18, py - 3], [px + 18, py - 3], [px + 8, py + 86], [px - 62, py + 86]], rgba('#3a2412', 0.6));
      personF(q, px, py, ph, { t, ...WHO.you, turn: -0.5, nod: 0.6, arms: 'none', l: 0.35, r: 0.35, wind: 0.3 });
      for (const side of [1, -1]) greetingArm(q, px, py, ph, side, side < 0 ? wave : 0, t);
    }
    if (sign > 0) welcome(q, 1318, 396, 290, t);
    if (him) {
      const at = giantAt(x, y, h, pose);
      const swing = 0.03 * Math.sin(t * 1.6);
      const hands = ['left', 'right'].map((side) => at.hands[side].grip.map((value, i) => value + apartOf(apart, side)[i])).sort((a, b) => a[0] - b[0]);
      q.drawImage(inDoorLight(pose, apart), x - LIT_PAGE.x, y - LIT_PAGE.y);
      luggage(q, hands[0][0], hands[0][1] + 4, 132, { sway: swing });
      luggage(q, hands[1][0], hands[1][1] + 4, 132, { sway: -swing, lit: 1 });
      const fists = inDoorLight({ ...pose, only: ['left', 'right'] }, apart && { ...apart, legs: 0, head: 0 }); // his fingers close round the two grips
      within(q, (c) => { for (const [hx, hy] of hands) c.rect(hx - 50, hy - 24, 100, 70); }, (c) => c.drawImage(fists, x - LIT_PAGE.x, y - LIT_PAGE.y));
      if (clicks) for (const [name, u] of Object.entries(clicks)) seamLight(q, at, name, u);
      if (sweep > -0.2 && sweep < 1.2) runningLight(q, t, pose, sweep);
      luggage(q, hands[1][0], hands[1][1] + 4, 132, { sway: -swing, body: false, tag: { turned: Math.max(0, tag), t } });
    }
  });
  if (raw) return;
  finish(ctx, t, 0.3);
}
/** One of your arms, up 0..1 = from hanging to a wave. It turns round the shoulder and the elbow, side −1 = at the left in the picture */
function greetingArm(ctx, x, y, h, side, up, t) {
  const { look } = WHO.you;
  const [upper, fore] = [mix(0.24, 1.2, up), mix(-0.03, 3.05 + 0.3 * Math.sin(t * 9), up)]; // radians from straight down, outwards
  const elbow = [98 + 167 * Math.sin(upper), -768 + 167 * Math.cos(upper)];
  const wrist = [elbow[0] + 140 * Math.sin(fore), elbow[1] + 140 * Math.cos(fore)];
  scaled(ctx, x, y, h / 1000, (c) => {
    form(c, limb([[98, -768], elbow, wrist].map(([px, py]) => [side * px, py]), [47, 45, 31]), look.coat[0], sh(side * 40, -640, side * 160, -640, look.coat[2], 0.5));
    handShape(c, look, side * (wrist[0] + 26 * Math.sin(fore)), wrist[1] + 26 * Math.cos(fore), Math.atan2(Math.cos(fore), side * Math.sin(fore)), side, 1, side);
  });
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

// ── 2.47 to 2.49: beside him, on the road he came from ───────────────────────────────────────────
// One winter street, seen from the verge. The camera stands close to his head, slides along the thread, then goes back and down. World px = screen px at the start, 200 px further left
const ROAD = { w: 4200, top: -640, h: 1880, x: -160, vx: 700, vy: 600 };
const VERGE = stage({ x: 0, h: 1.5, d: 2, yh: ROAD.vy, f: 1100, cx: ROAD.vx });
const NIGHT = ['#3450b2', '#5f7fdc', '#1c2f86'];
/** A house at the road: gable to us, one long wall to the road. side −1 left, 1 right; the lit windows are warm */
function roadHouse(q, side, Z, { inner = 5.6, wide = 6.4, deep = 7, wall = 3.2, top = 7.6, seed = 0 }) {
  const S = VERGE;
  const X = (u) => side * (inner + u);
  const far = lin(4, 60, Z);
  const tone = (near, away) => mixHex(near, away, far);
  const face = tone('#1a2670', '#2f4bb0');
  const eave = [S.pt(X(-0.5), wall - 0.35, Z - 0.3), S.pt(X(-0.5), wall - 0.35, Z + deep)];
  const ridge = [S.pt(X(wide / 2), top, Z - 0.3), S.pt(X(wide / 2), top, Z + deep)];
  form(q, [S.pt(X(0), 0, Z), S.pt(X(0), 0, Z + deep), S.pt(X(0), wall, Z + deep), S.pt(X(0), wall, Z)], tone('#26378f', '#3854ba'), sh(...S.pt(X(0), 0, Z), ...S.pt(X(0), wall, Z), tone('#4b68cc', '#4b68cc'), 0.5));
  form(q, [eave[0], eave[1], ridge[1], ridge[0]], tone('#8fa6ef', '#6f8ce2'), sh(...eave[0], ...ridge[0], tone('#dfe7ff', '#a9bdf6'), 0.8), sh(...ridge[1], ...eave[0], tone('#4058b4', '#4058b4'), 0.5)); // snow on the roof
  form(q, [S.pt(X(0), 0, Z), S.pt(X(wide), 0, Z), S.pt(X(wide), wall, Z), S.pt(X(wide / 2), top - 0.5, Z), S.pt(X(0), wall, Z)], face, sh(...S.pt(X(wide / 2), 0, Z), ...S.pt(X(wide / 2), top, Z), tone('#0c1448', '#2f4bb0'), 0.6));
  const slab = (from, to) => form(q, [S.pt(...from, Z - 0.3), S.pt(...to, Z - 0.3), S.pt(to[0], to[1] + 0.5, Z - 0.3), S.pt(from[0], from[1] + 0.5, Z - 0.3)], tone('#7f98ea', '#8ba6f0'), sh(...S.pt(...from, Z), ...S.pt(from[0], from[1] + 0.6, Z), '#eef3ff', 0.85));
  slab([X(-0.6), wall - 0.5], [X(wide / 2), top - 0.3]);
  slab([X(wide + 0.6), wall - 0.5], [X(wide / 2), top - 0.3]);
  const pane = (u, y, w, h, lit) => {
    const [x0, y0] = S.pt(X(u), y + h, Z); const [x1, y1] = S.pt(X(u + w), y, Z);
    if (lit) halo(q, (x0 + x1) / 2, (y0 + y1) / 2, Math.abs(x1 - x0) * 1.7, '#ffcf70', 0.5, { grain: 0.5 });
    form(q, box4(x0, y0, x1, y1), lit ? '#ffd978' : tone('#101a5a', '#22368f'), ...(lit ? [sh(0, y1, 0, y0, '#fff3c4', 0.8)] : []));
    q.fillStyle = tone('#141e60', '#263b98'); const bar = 0.05 * S.k(Z);
    q.fillRect((x0 + x1) / 2 - bar / 2, y0, bar, y1 - y0); q.fillRect(Math.min(x0, x1), (y0 + y1) / 2 - bar / 2, Math.abs(x1 - x0), bar);
  };
  pane(wide * 0.16, 1, 1.3, 1.5, seed % 3 !== 1);
  pane(wide * 0.62, 1, 1.3, 1.5, seed % 3 === 1);
  pane(wide * 0.4, 3.9, 1.3, 1.4, false);
}
const box4 = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const HOME = { X: 9.5, door: [2.72, 3.56], near: 0.9, far: 7.4 };
/** A spot on the wall of your house that looks at the road: z metres away, y metres up */
const onHome = (z, y) => VERGE.pt(HOME.X, y, z);
/** The whole street as a still: sky, two rows of houses, the road, your house at the right with its door open. Origin at ROAD.x, ROAD.top */
const roadAtNight = () => still('road at night', (q) => {
  q.translate(-ROAD.x, -ROAD.top);
  const S = VERGE;
  const [x0, x1, y0, y1] = [ROAD.x, ROAD.x + ROAD.w, ROAD.top, ROAD.top + ROAD.h];
  q.drawImage(plate(ROAD.w / 2, 1260 / 2, (x, y) => 0.06 + 0.94 * Math.exp(-(((x * 2 + x0 - ROAD.vx) / 1500) ** 2)) * lin(0, 620, y) ** 2.1, [[0, '#080d38'], [0.3, '#0f1c66'], [0.6, '#1c37a4'], [0.85, '#3459cc'], [1, '#6f8fea']], { grain: 0.3, seed: 207 }), x0, y0, ROAD.w, 1260);
  const random = prng(91);
  for (let i = 0; i < 170; i++) { const [x, y, r] = [x0 + ROAD.w * random(), y0 + 1150 * random() ** 1.3, 1.3 + 2.6 * random() ** 3]; form(q, (c) => c.arc(x, y, r, 0, 7), rgba('#ffffff', 0.35 + 0.6 * random())); }
  for (let i = 0; i < 26; i++) { const [x, w, h] = [ROAD.vx - 560 + i * 44, 50, 26 + 70 * random()]; form(q, (c) => c.rect(x, ROAD.vy - h, w, h + 12), mixHex('#2a45ac', '#3d5cc6', random())); } // the town, far away
  // snow on both sides, the swept road in the middle
  form(q, box4(x0, ROAD.vy, x1, y1), NIGHT[0], sh(0, ROAD.vy - 10, 0, ROAD.vy + 170, '#86a2f2', 0.85), sh(0, y1, 0, ROAD.vy + 260, '#22389a', 0.8));
  const strip = (a, b, colour, ...light) => form(q, [S.pt(a, 0, 400), S.pt(b, 0, 400), S.pt(b, 0, -1.2), S.pt(a, 0, -1.2)], colour, ...light);
  strip(-2.7, 2.7, '#26399a', sh(ROAD.vx, y1, ROAD.vx, ROAD.vy, '#4a68cf', 0.8));
  for (const [a, b] of [[-1.35, -0.85], [0.85, 1.35]]) strip(a, b, '#1b2a7c', sh(ROAD.vx, y1, ROAD.vx, ROAD.vy, '#3d59c0', 0.9)); // ruts
  for (const side of [-1, 1]) form(q, [S.pt(side * 2.7, 0, 400), S.pt(side * 3.5, 0, 400), S.pt(side * 3.5, 0.02, -1.2), S.pt(side * 3.1, 0.4, -1.2), S.pt(side * 2.7, 0, -1.2)], '#9db4f6', sh(0, ROAD.vy, 0, y1, '#c9d7ff', 0.5)); // the ridge the plough leaves
  for (const [i, Z] of [88, 66, 50, 38, 28, 19.5, 11.5, 4.6].entries()) {
    roadHouse(q, -1, Z, { inner: 5.4 + (i % 3) * 0.5, seed: i, top: 7.2 + (i % 2) });
    if (Z > 9) roadHouse(q, 1, Z, { inner: 6 + (i % 2) * 0.6, seed: i + 1, top: 7.6 - (i % 2) * 0.6 });
    lamp(q, i % 2 ? 1 : -1, Z - 1);
  }
  // your house: the wall with the door looks at the road
  const wall = [onHome(HOME.far, 0), onHome(HOME.near, 0), onHome(HOME.near, 3.3), onHome(HOME.far, 3.3)];
  const [mx, my] = onHome((HOME.door[0] + HOME.door[1]) / 2, 1.1);
  form(q, wall, '#3b3a7c', orb(mx, my, 620, '#ffcf7c', 0.75), sh(wall[1][0], 0, mx + 300, 0, '#1a1f5c', 0.9), sh(wall[0][0] - 20, 0, wall[0][0] + 190, 0, '#232a74', 0.9));
  q.strokeStyle = rgba('#1c1f5e', 0.4); // boards
  for (let y = 0.3; y < 3.3; y += 0.3) { q.lineWidth = 2.4; q.beginPath(); q.moveTo(...onHome(HOME.far, y)); q.lineTo(...onHome(HOME.near, y)); q.stroke(); }
  const peak = 8.6; // the steep roof with snow on it
  const roof = [VERGE.pt(HOME.X - 0.7, 3, HOME.near - 0.2), VERGE.pt(HOME.X - 0.7, 3, HOME.far + 0.3), VERGE.pt(HOME.X + 3.4, peak, HOME.far + 0.3), VERGE.pt(HOME.X + 3.4, peak, HOME.near - 0.2)];
  form(q, roof, '#8299ec', sh(...roof[1], ...roof[2], '#dfe7ff', 0.7), sh(roof[1][0] + 1500, 0, roof[1][0] + 200, 0, '#3a50b0', 0.8));
  form(q, [roof[0], roof[1], [roof[1][0], roof[1][1] + 26], [roof[0][0], roof[0][1] + 66]], '#e6ecff', sh(0, roof[1][1] - 20, 0, roof[1][1] + 60, '#8fa6ef', 0.7));
  for (const z of [6.9, 6.1, 5.2]) { const [x, y] = onHome(z, 3); form(q, [[x - 5, y - 4], [x + 5, y - 4], [x + 1, y + 30 + 14 * (z % 1)]], '#eef3ff'); } // icicles
  const pane = (za, zb, ya, yb, colour, ...light) => form(q, [onHome(za, ya), onHome(zb, ya), onHome(zb, yb), onHome(za, yb)], colour, ...light);
  halo(q, mx, my, 560, '#ffcf70', 0.55, { grain: 0.5 });
  pane(5.9, 4.9, 1.1, 2.3, '#7f98ea'); pane(5.8, 5, 1.2, 2.2, '#ffdc80', sh(0, onHome(5, 1.2)[1], 0, onHome(5, 2.2)[1], '#fff3c4', 0.7));
  pane(HOME.door[1] + 0.14, HOME.door[0] - 0.12, 0, 2.34, '#8fa6ef', sh(0, onHome(3, 2.4)[1], 0, onHome(3, 1.9)[1], '#eef3ff', 0.7));
  pane(HOME.door[1], HOME.door[0], 0, 2.2, '#ffdf86', sh(0, onHome(3, 0)[1], 0, onHome(3, 1.6)[1], '#fff6d2', 0.8), sh(onHome(HOME.door[0], 0)[0] + 20, 0, mx, 0, '#f0b04e', 0.6));
  // its light on the snow
  const beam = [onHome(HOME.door[1], 0), onHome(HOME.door[0], 0), VERGE.pt(3.1, 0, 0.1), VERGE.pt(3.1, 0, 5.6)];
  form(q, beam, null, orb(mx - 60, onHome(3.1, 0)[1] + 40, 1180, '#ffe09a', 1), orb(mx, onHome(3.1, 0)[1], 420, '#fff2c8', 0.8));
  // a mound of snow here and there, footprints towards the door
  for (const [x, y, w, h] of [[-120, 1010, 560, 130], [1500, 1150, 760, 120], [2560, 1180, 900, 140]]) form(q, (c) => { c.moveTo(x - w / 2, y + 160); c.bezierCurveTo(x - w * 0.3, y - h * 0.4, x - w * 0.1, y - h * 0.5, x, y - h * 0.5); c.bezierCurveTo(x + w * 0.2, y - h * 0.5, x + w * 0.3, y - h * 0.1, x + w / 2, y + 160); }, '#3e59bd', sh(x, y - h * 0.6, x, y + 60, '#a9bdf8', 0.85));
  { // the sign over the door, and the leaf that stands open against the wall
    const [[ax, ay], [bx, by], [cx, cy]] = [onHome(4.1, 3.0), onHome(2.2, 3.0), onHome(4.1, 2.42)];
    q.save();
    q.transform((bx - ax) / 600, (by - ay) / 600, 0, (cy - ay) / 128, ax, ay);
    form(q, (c) => c.roundRect(0, 0, 600, 128, 18), '#fff3d2', sh(0, 128, 200, 0, '#e8a860', 0.8), sh(600, 0, 360, 40, '#ffffff', 0.9));
    type(q, 'WELCOME,', 300, 53, { size: 54, font: 'sans', weight: 800, sp: 4, color: '#2b1c5a', align: 'center' });
    type(q, 'ROOMMATE', 300, 113, { size: 60, font: 'sans', weight: 800, sp: 5, color: '#1f45a8', align: 'center' });
    q.restore();
    const leaf = [onHome(2.72, 0), onHome(1.9, 0), onHome(1.9, 2.2), onHome(2.72, 2.2)];
    form(q, leaf, '#22409f', sh(leaf[0][0], 0, leaf[1][0], 0, '#5f8af0', 0.7), sh(0, leaf[1][1], 0, leaf[1][1] - 300, '#122463', 0.7));
  }
}, ROAD.w, ROAD.h);
/** Where everything is in the three looks. vp = where the road ends on the screen, zoom = of the street · him = between his feet and his height · tag = middle of the name tag and its width */
const LOOKS = {
  head: { vp: [-560, 600], zoom: 1, him: [1010, 1880, 1700], tag: [-420, 560, 640], yaw: 112, turn: -1.5 },
  line: { vp: [330, 560], zoom: 1, him: [1850, 1850, 1700], tag: [850, 640, 640], yaw: 112, turn: -1.5 },
  low: { vp: [374, 700], zoom: 0.62, him: [800, 905, 800], tag: [500, 560, 290], yaw: 70, turn: -0.2 },
};
/** Between two looks. He comes nearer along a straight line: where he stands follows his size */
const lookBetween = (a, b, u) => { const look = lookAt(a, b, u); const v = (look.him[2] - a.him[2]) / (b.him[2] - a.him[2] || 1); return a.him[2] === b.him[2] ? look : { ...look, him: [mix(a.him[0], b.him[0], v), mix(a.him[1], b.him[1], v), look.him[2]] }; };
const lookAt = (a, b, u) => ({ vp: pointBetween(a.vp, b.vp, u), zoom: Math.exp(mix(Math.log(a.zoom), Math.log(b.zoom), u)), him: [mix(a.him[0], b.him[0], u), mix(a.him[1], b.him[1], u), Math.exp(mix(Math.log(a.him[2]), Math.log(b.him[2]), u))], tag: a.tag.map((value, i) => mix(value, b.tag[i], u)), yaw: mix(a.yaw, b.yaw, u), turn: mix(a.turn, b.turn, u) });
const asOnePage = (ctx, alpha, draw) => faded(ctx, alpha, (q) => aPage(q, (page, c) => { c.setTransform(q.getTransform()); draw(c); q.save(); q.resetTransform(); q.drawImage(page, 0, 0); q.restore(); }));
/** He as he stands on the road, his two suitcases and the price on one of them. Night from the left, your door from the right */
function himOnTheRoad(ctx, [x, y, h], pose, t, { price = false, sway = 0 } = {}) {
  const at = giantAt(x, y, h, pose);
  const k = h / ROOMMATE.h;
  const grips = ['left', 'right'].map((side) => at.hands[side].grip);
  const lit = (options) => onItsPage(ctx, (c) => {
    giant(c, x, y, h, { ...pose, ...options });
    c.globalCompositeOperation = 'source-atop';
    const wash = c.createLinearGradient(x - 250 * k, 0, x + 250 * k, 0);
    [rgba('#152a94', 0.78), rgba('#2f4fc0', 0.42), rgba('#ffdf9a', 0), rgba('#ffd27a', 0.55)].forEach((colour, i) => wash.addColorStop(i / 3, colour));
    c.fillStyle = wash;
    c.fillRect(-60, -60, W + 120, H + 120);
    if (!options.only) return;
    c.globalCompositeOperation = 'destination-in'; // only the hand itself, without the soft shadow it throws on him
    onItsPage(c, (q) => giant(q, x, y, h, { ...pose, ...options, mode: 'flat', tint: '#000000', eyes: 0, think: 0 }));
  });
  const swing = 0.03 * Math.sin(t * 1.6) + sway;
  const bag = ([gx, gy], way, more) => luggage(ctx, gx, gy + 4 * k, 132 * k, { sway: way * swing, ...more });
  const fist = (side) => within(ctx, (c) => { const [gx, gy] = at.hands[side].grip; c.rect(gx - 50 * k, gy - 26 * k, 100 * k, 72 * k); }, () => lit({ only: [side] }));
  if (pose.yaw < 150) { bag(grips[1], -1); lit({}); bag(grips[0], 1, { lit: mix(0.4, 1, lin(112, 150, pose.yaw)), tag: price && pose.yaw > 125 ? { turned: 1, t } : null }); fist('left'); } // he is turned to the side: one suitcase is behind him
  else { const way = 1 - 2 * s2(lin(150, 178, pose.yaw)); lit({}); bag(grips[0], way, { lit: 1, tag: price ? { turned: 1, t } : null }); bag(grips[1], -way); fist('left'); fist('right'); }
  return at;
}
/**
 * 2.47 to 2.49, all in one street: pan 0..1 = from his head along the thread to the name tag · down 0..1 = back and down to the snow
 * fallen 0..1 = the thread has let go of him and lies · step = { x, ph, amp, tip, arms } his first own step · eyes, cyan, words 0..1 · him = null: without
 */
export function onTheRoad(ctx, t, { look = null, pan = 0, down = 0, fallen = 0, step = {}, eyes = 1, cyan = 0, words: said = 0, him = true, grown = 1, turn = null, yaw = null, back = true, line = true, price = false, front = null, dark = 0.1 } = {}) {
  const L = look ?? (down > 0 ? lookBetween(LOOKS.line, LOOKS.low, down) : lookBetween(LOOKS.head, LOOKS.line, pan));
  if (typeof back === 'function') back(ctx, L);
  else if (back) placed(ctx, L.vp, L.zoom, [ROAD.vx, ROAD.vy], (c) => c.drawImage(roadAtNight(), ROAD.x, ROAD.top, ROAD.w, ROAD.h));
  const [x, y, h] = [L.him[0] + (step.x ?? 0), L.him[1], L.him[2]];
  const carry = (side) => (step.arms ? { mix: [ARM.carry, { at: [330, -560 - 60 * side, 40], fingers: [0.4, 1, 0.1], palm: [-1, 0.3, 0.1], elbow: [0.8, 0.4, -1], hand: 'fist' }, step.arms] } : ARM.carry);
  const back180 = lin(112, 180, yaw ?? L.yaw); // 1 = he stands exactly as in front of the house in 2.46
  const pose = { t, yaw: yaw ?? L.yaw, turn: turn ?? L.turn, nod: mix(0.02, -0.02, back180) + (step.nod ?? 0), left: carry(0), right: carry(1), l: 0.3 + 0.05 * back180, r: 1, light: '#ffe6b0', shade: 0.5 + 0.05 * back180, ground: 0, sway: step.ph ? 0 : 0.25 * Math.sin(t * 0.9), eyes, think: cyan, ph: step.ph ?? 0, amp: step.amp ?? 0, tip: step.tip ?? 0, crouch: step.crouch ?? 0, lean: step.lean ?? 0 };
  const at = giantAt(x, y, h, pose);
  if (him && y < 1100 && pose.yaw < 179) asOnePage(ctx, 0.62 * s2(lin(179, 168, pose.yaw)), (c) => { // the door throws his shadow far along the snow
    c.translate(x, y - 6); c.transform(1, 0, 1.05, -0.13, 0, 0);
    giant(c, 0, 0, h, { ...pose, mode: 'flat', tint: '#16236e', eyes: 0, think: 0 });
  });
  const still = step.x ? giantAt(L.him[0], y, h, { ...pose, ph: 0, amp: 0, tip: 0 }) : at; // what has fallen does not walk with him
  const amber = () => { if (line) threadAndTag(ctx, t, { from: [still.back.x, still.back.y], look: L, fallen, grown, floor: L.him[1] }); };
  const behind = pose.yaw < 92; // now his back is round the corner, and so is the thread
  if (behind) amber();
  if (him) himOnTheRoad(ctx, [x, y, h], pose, t, { sway: step.bags ?? 0, price });
  if (!behind) amber();
  if (front) front(ctx, at);
  finish(ctx, t, dark);
  if (said > 0) {
    const style = { size: 92, font: 'sans', weight: 800, sp: 2, color: '#eaf4ff', a: clamp(said) };
    type(ctx, 'NOBODY', 110, 166, style);
    type(ctx, 'STEERING', 110, 262, style);
    type(ctx, 'SAYS THE COMPANY', 112, 322, { size: 38, font: 'sans', weight: 700, sp: 2, color: '#8fe6ff', a: clamp(said) });
  }
  return { at, pose, him: [x, y, h] };
}
/** The amber thread from his back to the end of the road, and on it, large, the name of the one who steered. fallen 0..1 = both lie in the snow */
function threadAndTag(ctx, t, { from, look: { vp, tag: [tx, ty, w] }, fallen, grown = 1, floor }) {
  const sway = (1 - fallen) * Math.sin(1.7 * t);
  const clip = (side) => [tx + side * 0.34 * w, ty - 0.42 * w + 6 * sway * side];
  const n = 72;
  const hang = (a, b, u, deep) => [mix(a[0], b[0], u), mix(a[1], b[1], u) + 4 * u * (1 - u) * deep];
  const lies = [[from[0] - 90, floor - 6], [mix(from[0], vp[0], 0.2), floor - 30], [mix(from[0], vp[0], 0.42), floor - 88], [mix(from[0], vp[0], 0.62), floor - 100], [mix(from[0], vp[0], 0.8), floor - 120], [vp[0] + 30, vp[1] + 50], vp];
  const onSnow = (u) => { const f = u * (lies.length - 1); const i = Math.min(lies.length - 2, Math.floor(f)); const s = s2(f - i); return [mix(lies[i][0], lies[i + 1][0], f - i), mix(lies[i][1], lies[i + 1][1], s)]; };
  const points = Array.from({ length: n + 1 }, (_, i) => {
    const u = i / n;
    const up = u < 0.4 ? hang(from, clip(1), u / 0.4, 0.1 * w) : u < 0.55 ? hang(clip(1), clip(-1), (u - 0.4) / 0.15, 0.05 * w) : hang(clip(-1), vp, 1 - (1 - (u - 0.55) / 0.45) ** 1.6, 0.16 * w);
    if (fallen <= 0) return [...up, u];
    const late = 0.45 * u;
    const f = lin(late, late + 0.55, fallen) ** 2;
    const low = onSnow(u);
    return [mix(up[0], low[0], f), mix(up[1], low[1], f), u];
  }).filter(([, , u]) => u <= grown);
  const thick = (u) => mix(0.021 * Math.max(w, 330), 1.6, lin(0.42, 1, u) ** 0.6);
  const glow = mix(1, 0.15, fallen);
  ctx.save();
  ctx.lineCap = 'round';
  for (const [wide, colour, a] of [[6, '#ffb648', 0.05 * glow], [4.4, '#ffb648', 0.06 * glow], [3, '#ffb648', 0.09 * glow], [1.9, '#ffb648', 0.16 * glow], [1, mixHex('#8f5a3a', '#ffb648', glow), 1], [0.4, '#fff0c4', 0.8 * glow]]) for (let i = 1; i < points.length; i++) {
    ctx.strokeStyle = colour;
    ctx.globalAlpha = a;
    ctx.lineWidth = wide * thick(points[i][2]);
    if (a < 1 && wide > 1) ctx.lineCap = 'butt'; else ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(points[i - 1][0], points[i - 1][1]); ctx.lineTo(points[i][0], points[i][1]); ctx.stroke();
  }
  ctx.restore();
  if (fallen < 0.1 && grown >= 1) for (const off of [0, 0.5]) { // somebody at the other end is steering: lights run along it, towards him
    const u = 1 - ((0.55 * t + off) % 1);
    const [bx, by] = points[Math.round(u * n)];
    const big = 1.5 * thick(u) * lin(0, 0.06, u) * lin(1, 0.94, u) * (1 - fallen * 10);
    if (big > 0.4) { halo(ctx, bx, by, 7 * big, '#ffb648', 0.8, { grain: 0.5 }); form(ctx, (c) => c.arc(bx, by, big, 0, 7), '#fff3c4'); }
  }
  if (grown < 0.6) return;
  const drop = lin(0.12, 0.72, fallen) ** 2;
  const [cx, cy] = [mix(tx, tx - 30, drop), mix(ty, floor - 100, drop)];
  const tilt = 0.035 * sway + 0.5 * Math.sin(Math.PI * Math.min(1, drop)) - 0.12 * drop;
  if (drop < 1) for (const side of [-1, 1]) { // two little rings hold it
    ctx.strokeStyle = '#f0c060'; ctx.lineWidth = 0.014 * w;
    ctx.beginPath(); ctx.ellipse(cx + side * 0.34 * w, cy - 0.335 * w * (1 - 0.6 * drop), 0.022 * w, 0.075 * w, 0, 0, 7); ctx.stroke();
  }
  nameTag(ctx, cx, cy, w, { name: 'TURING', tilt, flat: mix(1, 0.46, s2(drop)), lift: 0, l: 0.4, r: 1 });
}
const HIS_BACK = { ...LOOKS.head, vp: [-1350, 600], him: [ROOMMATE.x, ROOMMATE.y, ROOMMATE.h], yaw: 180 };
/** 2.46 into 2.47: the camera goes in to him and round him at the same time. A fir passes behind him, and on its other side lies the road he came by. u 0..1, turn = his head, street(ctx) = the picture with your house, without him */
export function roundHim(ctx, t, u, { turn = -0.4, street, grown = 0 }) {
  const go = s2(u);
  const L = lookBetween(HIS_BACK, LOOKS.head, go);
  const tree = mix(-620, W + 640, s2(lin(0.06, 0.86, u)));
  onTheRoad(ctx, t, {
    look: L, turn, grown, line: grown > 0, price: true, dark: mix(0.3, 0.1, go),
    back: (c) => {
      const near = L.him[2] / ROOMMATE.h;
      placed(c, [L.him[0], L.him[1]], near * (1 + 0.09 * (near - 1)), [ROOMMATE.x, ROOMMATE.y], street);
      if (tree > -600) framed(c, [[-60, -60], [tree, -60], [tree, H + 60], [-60, H + 60]], (q) => placed(q, L.vp, 1, [ROAD.vx, ROAD.vy], (z) => z.drawImage(roadAtNight(), ROAD.x, ROAD.top, ROAD.w, ROAD.h)));
      if (tree > -600 && tree < W + 620) c.drawImage(bigFir(), tree - 620, -560, 1240, 1760);
    },
  });
}
/** A fir close by, higher than the picture, with snow on its branches */
const bigFir = () => still('big fir', (q) => {
  const r = prng(17);
  form(q, (c) => c.rect(588, 300, 64, 1460), '#0b1244');
  for (let i = 9; i >= 0; i--) {
    const [y, half] = [150 + i * 165, 130 + i * 50];
    const branch = [[620, y - 250]];
    for (let j = 0; j <= 8; j++) { const v = -1 + j / 4; branch.push([620 - v * half + 20 * (r() - 0.5), y + (j % 2 ? 46 : 96) - 50 * Math.abs(v) + 24 * r()]); }
    form(q, branch, '#16236e', sh(620 - half, y, 620 + half * 0.4, y, '#3a55b8', 0.55), sh(620 + half, 0, 620 + half * 0.3, 0, '#c98f5a', 0.5), sh(0, y + 90, 0, y - 60, '#0a113f', 0.8));
    for (const side of [-1, 1]) form(q, (c) => { c.moveTo(620, y - 236); c.quadraticCurveTo(620 + side * half * 0.5, y - 60, 620 + side * half * 0.97, y + 24); c.quadraticCurveTo(620 + side * half * 0.5, y - 20, 620 + side * 12, y - 110); c.closePath(); }, '#a9bdf8', sh(620 + side * half, y + 20, 620, y - 60, '#e6edff', 0.7));
  }
}, 1240, 1760);
/** The line round him and his suitcases, traced from his own shape: he is only an outline now. Same arguments as he stands in onTheRoad() */
export function dashedHim(ctx, { him: [x, y, h], pose, at }, { colour = '#fff3d0', wide = 9, march = 0 } = {}) {
  const line = memo(`s2b dashed him ${Math.round(x)} ${Math.round(y)} ${Math.round(h)} ${pose.ph}`, () => {
    const [w, tall, scale] = [480, 270, 0.25];
    const [, c] = canvas(w, tall);
    c.scale(scale, scale);
    giant(c, x, y, h, { ...pose, mode: 'flat', tint: '#000000', eyes: 0, think: 0 });
    for (const side of ['left', 'right']) { const [gx, gy] = at.hands[side].grip; const k = (132 * h) / ROOMMATE.h / 200; c.beginPath(); c.roundRect(gx - 104 * k, gy + 30 * k, 208 * k, 246 * k, 20 * k); c.rect(gx - 32 * k, gy - 6 * k, 64 * k, 44 * k); c.fillStyle = '#000'; c.fill(); }
    const { data } = c.getImageData(0, 0, w, tall);
    const inside = (px, py) => px >= 0 && py >= 0 && px < w && py < tall && data[4 * (py * w + px) + 3] > 127;
    let start = null;
    for (let py = 0; py < tall && !start; py++) for (let px = 0; px < w; px++) if (inside(px, py)) { start = [px, py]; break; }
    const around = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
    const found = []; // once round the edge, always with the outside at the left hand
    let [px, py, from] = [...start, 6];
    for (let i = 0; i < 6000; i++) {
      found.push([px, py]);
      let next = null;
      for (let j = 0; j < 8; j++) { const d = (from + j) % 8; if (inside(px + around[d][0], py + around[d][1])) { next = d; break; } }
      if (next === null) break;
      px += around[next][0]; py += around[next][1]; from = (next + 6) % 8;
      if (px === start[0] && py === start[1]) break;
    }
    const count = found.length;
    return found.map((_, i) => { let [sx, sy] = [0, 0]; for (let j = -4; j <= 4; j++) { const q = found[(i + j + count) % count]; sx += q[0]; sy += q[1]; } return [(sx / 9 + 0.5) / scale, (sy / 9 + 0.5) / scale]; }).filter((_, i) => i % 2 === 0);
  });
  ctx.save();
  ctx.lineWidth = wide; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = colour;
  ctx.setLineDash([39, 26]); ctx.lineDashOffset = -march * 53;
  ctx.beginPath(); trace(ctx, line); ctx.stroke();
  ctx.restore();
}
/** A street lamp with its round light on the snow */
function lamp(q, side, Z) {
  const S = VERGE; const k = S.k(Z);
  const [x, y] = S.pt(side * 3.9, 0, Z); const [hx, hy] = S.pt(side * 3.3, 4.6, Z);
  form(q, (c) => c.ellipse(hx, y + 0.1 * k, 2.1 * k, 0.5 * k, 0, 0, 7), null, orb(hx, y + 0.1 * k, 2 * k, '#dfe9ff', 0.6));
  form(q, limb([[x, y], [x, hy + 0.3 * k], [x - side * 0.1 * k, hy], [hx, hy]], [0.07 * k, 0.05 * k, 0.05 * k, 0.04 * k]), '#16205f', sh(x + side * 0.1 * k, 0, x, 0, '#5f7fdc', 0.6));
  halo(q, hx, hy + 0.1 * k, 1.1 * k, '#dfe9ff', 0.8, { grain: 0.5 });
  form(q, (c) => c.ellipse(hx, hy + 0.06 * k, 0.24 * k, 0.1 * k, 0, 0, 7), '#ffffff');
}
// ── his outline alone, dashed: he is not there yet ──
const HALF = [[60, -985], [104, -948], [122, -940], [122, -862], [100, -858], [84, -830], [52, -812], [150, -792], [205, -802], [262, -800], [284, -740], [272, -690], [310, -600], [330, -555], [345, -470], [330, -395], [300, -362], [284, -400], [262, -460], [256, -540], [224, -620], [190, -684], [180, -560], [166, -480], [150, -420], [164, -380], [158, -280], [148, -200], [150, -70], [172, -20], [150, 0], [84, 4], [48, -12], [46, -70], [40, -200], [30, -300], [10, -362]];
export const OUTLINE = [[0, -1000], ...HALF, ...HALF.slice().reverse().map(([x, y]) => [-x, y])];
const CASES = [-1, 1].map((side) => [side * 318, -372, 150, 196]);
/** x, y = between his feet, h = his height. down = his head points down, as a shadow would lie. march = seconds, the dashes wander · cases = with two suitcases */
export function dashedGuest(ctx, x, y, h, { colour = '#a9c2ff', down = false, march = 0, cases = true, wide = 13, dash = [44, 30], fill = null } = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(h / 1000, ((down ? -1 : 1) * h) / 1000);
  ctx.beginPath();
  blob(ctx, OUTLINE, 0.5);
  if (cases) for (const [cx, cy, w, tall] of CASES) { ctx.roundRect(cx - w / 2, cy, w, tall, 18); ctx.moveTo(cx - 28, cy); ctx.lineTo(cx - 28, cy - 24); ctx.lineTo(cx + 28, cy - 24); ctx.lineTo(cx + 28, cy); }
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  ctx.lineWidth = wide;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = colour;
  ctx.setLineDash(dash);
  ctx.lineDashOffset = -march * 60;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

// ── 2.50 and 2.51: the street from above, a winter night ──
const PLOT = { w: 760, deep: 660, road: 104, pitch: 1590, porch: -270 };
/** One house with its garden from above. Its street edge is y = 0, dir 1: the house lies above the street, −1: below. The moon stands at the upper left */
const plot = (seed, dir) => still(`plot ${seed} ${dir}`, (c) => {
  const random = prng(200 + seed);
  c.translate(PLOT.w / 2, dir > 0 ? PLOT.deep : 0);
  c.scale(1, dir);
  const up = (y) => y * dir; // which way the moon is, in the units of this house
  // hedges and trees with snow on them
  const tree2 = (x, y, r) => {
    form(c, (q) => q.ellipse(x + r * 0.6, y + up(r * 0.6), r * 1.05, r * 0.9, 0.6 * dir, 0, 7), '#1f3288');
    form(c, (q) => { for (let i = 0; i < 9; i++) { const a = (i / 9) * 2 * Math.PI; q.moveTo(x, y); q.arc(x + r * 0.62 * Math.cos(a), y + r * 0.62 * Math.sin(a), r * 0.44, 0, 7); } }, '#26409a', orb(x - r * 0.35, y - up(r * 0.35), r * 1.15, '#a9c0ff', 0.95));
  };
  for (let x = -350; x < 350; x += 44) if (Math.abs(x + 22) > 80) { form(c, (q) => q.roundRect(x + 5, -30 + up(6), 42, 26, 12), '#1f3288'); form(c, (q) => q.roundRect(x, -34, 42, 24, 12), '#8fa9f2', sh(0, dir > 0 ? -8 : -36, 0, dir > 0 ? -34 : -10, '#3a54b8', 0.9)); }
  tree2(-276 + 30 * random(), -230 - 250 * random(), 46 + 16 * random());
  tree2(284 - 20 * random(), -330 - 200 * random(), 40 + 20 * random());
  if (random() < 0.7) tree2(270, -120, 34);
  // the path, swept
  form(c, (q) => q.rect(-52, PLOT.porch, 104, -PLOT.porch), '#2f479f', sh(-52, 0, -20, 0, '#22358a', 0.8));
  // the shadow of the house, then its roof: two slopes, a ridge, snow that has slid down to the gutter
  form(c, [[-190, -604], [206, -604 + up(20)], [250, -560 + up(44)], [250, PLOT.porch + 20 + up(20)], [-160, PLOT.porch + 20 + up(20)]], '#1b2b7a');
  const [far, near, ridge] = [-604, PLOT.porch, -437];
  const lit = dir > 0; // the slope at the top of the picture looks at the moon
  const slope = (y0, y1, bright) => form(c, (q) => q.rect(-206, y0, 412, y1 - y0), bright ? '#3a4fae' : '#1c2872', sh(0, y1, 0, y0, bright ? '#24358c' : '#121b56', 0.7), sh(-206, 0, -60, 0, bright ? '#6d88e6' : '#2e409c', 0.7));
  slope(far, ridge, lit);
  slope(ridge, near, !lit);
  for (let y = far + 22; y < near - 8; y += 22) form(c, (q) => q.rect(-206, y, 412, 2.4), rgba('#0b1348', 0.45));
  const snow = (y0, side) => form(c, (q) => { q.moveTo(-206, y0); for (let i = 0; i <= 10; i++) q.lineTo(-206 + i * 41.2, y0 + side * (26 + 34 * random())); q.lineTo(206, y0); q.closePath(); }, '#c3d2ff', sh(206, 0, -60, 0, '#7f98ea', 0.7));
  snow(near, -1);
  snow(far, 1);
  form(c, (q) => q.roundRect(-212, ridge - 7, 424, 14, 7), '#dfe8ff', sh(212, 0, -40, 0, '#8ba3ee', 0.7));
  const cx = seed % 2 ? 120 : -120;
  form(c, (q) => q.rect(cx - 24 + 14, -534 + up(14), 52, 44), '#101a56');
  form(c, (q) => q.rect(cx - 28, -538, 56, 46), '#7c6fae', sh(cx + 28, 0, cx - 10, 0, '#4a4384', 0.8));
  form(c, (q) => q.rect(cx - 16, -528, 32, 26), '#0c1240');
  if (seed % 3 === 1) form(c, (q) => q.rect(-cx - 30, -384, 60, 44), '#ffd36b', sh(-cx + 30, 0, -cx, 0, '#e09a3c', 0.6));
}, PLOT.w, PLOT.deep, 1.15);
/** The light of one front door lamp on the snow, with the mat in it */
const lampPool = (dir) => still(`lamp pool ${dir}`, (c) => {
  c.translate(320, dir > 0 ? 20 : 400);
  c.scale(1, dir);
  c.save();
  c.beginPath();
  c.rect(-320, 0, 640, 400);
  c.clip();
  halo(c, 0, 6, 318, '#f2b456', 1, { op: 'source-over', flat: 0.3, grain: 0.75 });
  halo(c, 0, 6, 190, '#ffe39a', 1, { op: 'source-over', flat: 0.3, grain: 0.6 });
  c.restore();
  for (let i = 0; i < 9; i++) form(c, (q) => q.rect(-58 + i * 12.9, 16, 13, 50), i % 2 ? '#fff3d0' : '#3a55c0');
}, 640, 420, 1.15);
/** A giant with two suitcases and somebody who hugs him, exactly from above, with their long shadow on the snow. Its mat is at 0, 0, the street is below */
function arrived(ctx, x, y, dir, t, hug, seed, kid = 0) {
  scaled(ctx, x, y, 1.18, (c) => {
    c.scale(1, dir);
    const sway = 3 * Math.sin(t * 2.2 + seed);
    const at = [sway * 0.6, 88];
    // shadow: feet at him, head far away on the road
    c.save();
    c.transform(1, 0, 0.1 * (seed % 2 ? 1 : -1), 1, 0, 0);
    dashedGuest(c, at[0], at[1] - 4, 172, { down: true, cases: true, colour: '#17246c', fill: '#17246c', wide: 8, dash: [] });
    form(c, (q) => { q.ellipse(-40 + sway, at[1] + 46, 18, 40, 0.1, 0, 7); q.moveTo(-26, at[1] + 96); q.arc(-40 + sway, at[1] + 94, 13, 0, 7); }, '#17246c');
    c.restore();
    for (const side of [-1, 1]) {
      const [cx, cy] = [at[0] + side * 76, at[1] + 6];
      form(c, (q) => q.roundRect(cx - 15, cy - 34, 30, 68, 7), '#7b4a32', sh(cx + 15, 0, cx - 8, 0, '#4a2a28', 0.8), sh(0, cy - 34, 0, cy - 6, '#ffc98a', 0.9));
      form(c, (q) => { q.rect(cx - 15, cy - 20, 30, 5); q.rect(cx - 15, cy + 15, 30, 5); }, '#f0c060');
      form(c, (q) => blob(q, limb([[at[0] + side * 40, at[1]], [at[0] + side * 62, at[1] + 2], [cx, cy]], [19, 16, 11], 14)), '#8e93c4', sh(0, cy + 20, 0, cy - 16, '#4a4f92', 0.7), sh(0, cy - 22, 0, cy, '#ffe6b0', 0.8));
    }
    form(c, (q) => q.ellipse(at[0], at[1], 56, 33, 0, 0, 7), '#a3a8d6', sh(0, at[1] + 33, 0, at[1] - 8, '#4a4f92', 0.8), sh(0, at[1] - 33, 0, at[1] - 6, '#fff0c8', 0.95));
    form(c, (q) => { q.roundRect(at[0] - 38, at[1] - 9, 76, 20, 6); }, '#6b70ac');
    form(c, (q) => q.ellipse(at[0], at[1] + 1, 29, 31, 0, 0, 7), '#d5d6f0', sh(0, at[1] + 30, 0, at[1], '#7d82ba', 0.8), sh(0, at[1] - 30, 0, at[1] - 8, '#fff6dc', 0.9));
    form(c, (q) => q.ellipse(at[0], at[1] - 24, 21, 9, 0, 0, 7), '#0b1030');
    // the one who comes running from the door
    const u = s2(hug);
    const [px, py] = [at[0] - 4 + 3 * Math.sin(t * 3 + seed), mix(-40, at[1] - 52, u)];
    const coat = [['#8a5fc0', '#d9b8ff', '#432a7a'], ['#3fae9c', '#bdf5e2', '#17566a'], ['#4f7be0', '#c3d6ff', '#1c2f86'], ['#a04f9c', '#f3bdea', '#54255f']][seed % 4];
    if (hug > 0) framed(c, [[-200, 2], [200, 2], [200, 300], [-200, 300]], () => {
      for (const side of [-1, 1]) form(c, (q) => blob(q, limb([[px + side * 18, py + 2], [px + side * mix(30, 44, u), py + mix(18, 24, u)], [px + side * mix(26, 34, u), py + mix(34, 52, u)]], [10, 9, 6], 12)), coat[0], sh(0, py - 10, 0, py + 20, coat[1], 0.8));
      form(c, (q) => q.ellipse(px, py, 29, 16, 0, 0, 7), coat[0], sh(0, py - 16, 0, py + 4, coat[1], 0.9), sh(0, py + 16, 0, py, coat[2], 0.7));
      form(c, (q) => q.arc(px, py + 5, 13.5, 0, 7), ['#3a2432', '#8a5636', '#1d1a3a', '#a8683e'][seed % 4], orb(px - 3, py, 11, '#ffdf9e', 0.6));
    });
    if (kid > 0) framed(c, [[-200, 2], [200, 2], [200, 300], [-200, 300]], (z) => { // the family: a child runs out too and hangs on to his leg
      const v = s2(kid);
      const side = seed % 2 ? 1 : -1;
      const hop = Math.abs(Math.sin(kid * 9)) * (1 - v);
      scaled(z, at[0] + side * mix(30, 47, v) + 2 * Math.sin(t * 5 + seed), mix(-30, at[1] - 31, v), 0.86 + 0.06 * hop, (q) => {
        const [base, lit, dark] = coat;
        for (const arm of [-1, 1]) form(q, (g) => blob(g, limb([[arm * 17, 2], [arm * mix(28, 24, v), mix(4, 20, v)], [arm * mix(34, 15, v) - side * 8 * v, mix(-8, 36, v)]], [9, 8, 6], 12)), lit, sh(0, 24, 0, -6, base, 0.9));
        form(q, (g) => g.ellipse(0, 0, 25, 15, 0, 0, 7), lit, sh(0, 15, 0, -4, base, 0.9), sh(0, 17, 0, 4, dark, 0.6));
        const hair = ['#5a3a44', '#a8683e', '#2a2650', '#8a5636'][seed % 4];
        if (seed % 3) for (const tail of [-1, 1]) form(q, (g) => g.ellipse(tail * 16, 3 + 2 * Math.sin(kid * 14 + tail), 7, 5.5, 0, 0, 7), hair); // two pigtails
        form(q, (g) => g.arc(0, 4, 13, 0, 7), hair, orb(-3, -1, 10, '#ffdf9e', 0.6));
      });
    });
  });
}
/** You on your step, from above: coat, hair, knees, a short shadow. A little breath in the cold */
function onYourStep(ctx, x, y, t) {
  scaled(ctx, x, y, 1.5, (c) => {
    const nod = 2 * Math.sin(t * 1.3);
    form(c, [[-20, 8], [20, 8], [27, 96], [12, 130], [-20, 128], [-30, 92]], '#17246c');
    for (const side of [-1, 1]) form(c, (q) => blob(q, limb([[side * 11, 4], [side * 13, 30], [side * 12, 44]], [11, 10, 8], 12)), '#1b2a7c', sh(0, 0, 0, 26, '#5f7be0', 0.8));
    form(c, (q) => q.ellipse(0, 0, 33, 20, 0, 0, 7), P.coat, sh(0, -20, 0, 2, P.coatLit), sh(0, 20, 0, 4, P.coatDark, 0.7));
    for (const side of [-1, 1]) form(c, (q) => blob(q, limb([[side * 26, 2], [side * 25, 22], [side * 6, 32]], [10, 9, 7], 12)), P.coat, sh(0, 0, 0, 20, P.coatLit, 0.8));
    form(c, (q) => q.arc(nod, 6, 14, 0, 7), '#241a2e', orb(nod - 4, 0, 12, '#c98f5a', 0.7));
  });
}
const DOOR_Y = PLOT.road - PLOT.porch; // from the middle of the street to a front door
/** Your house: column, street, above the street */
export const WAITING = { x: 380, y: PLOT.pitch - DOOR_Y + 14 };
/** Where an outline lies on the screen for a camera [x, y, zoom] */
const doorOf = (column, street, dir) => [380 + column * PLOT.w, street * PLOT.pitch - dir * DOOR_Y];
const snowField = () => still('snow field', (c) => c.drawImage(plate(W, H, (x, y) => clamp(1 - 0.75 * Math.hypot((x - 960) / 1150, (y - 540) / 760)), [[0, '#1c2f86'], [0.45, '#3450b2'], [1, '#4c6cd0']], { grain: 0.34, seed: 131 }), 0, 0));
/** cam = [x, y, zoom] the spot of the street we look at · words 0..1 on the road · hugs = seconds since they ran out, null = nobody has arrived · kids = seconds since the children followed */
export function winterStreet(ctx, t, { cam: [camX, camY, zoom] = [0, 0, 1], words: said = 1, hugs = 9, kids = 9, you = true, outlines = 1 } = {}) {
  ctx.drawImage(snowField(), 0, 0);
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(zoom, zoom);
  ctx.translate(-camX, -camY);
  const [x0, x1, y0, y1] = [camX - 960 / zoom, camX + 960 / zoom, camY - 540 / zoom, camY + 540 / zoom];
  const seen = [];
  for (let street = Math.floor(y0 / PLOT.pitch - 0.5); street <= Math.ceil(y1 / PLOT.pitch + 0.5); street++) {
    const middle = street * PLOT.pitch;
    if (middle + PLOT.road > y0 && middle - PLOT.road < y1) {
      form(ctx, (c) => c.rect(x0 - 10, middle - PLOT.road - 1, x1 - x0 + 20, 2 * PLOT.road + 2), '#22358c');
      for (const y of [-56, 56]) form(ctx, (c) => { c.rect(x0 - 10, middle + y - 11, x1 - x0 + 20, 8); c.rect(x0 - 10, middle + y + 3, x1 - x0 + 20, 8); }, '#192a78');
    }
    for (const dir of [1, -1]) for (let column = Math.floor((x0 - 380) / PLOT.w - 0.5); column <= Math.ceil((x1 - 380) / PLOT.w + 0.5); column++) {
      const top = dir > 0 ? middle - PLOT.road - PLOT.deep : middle + PLOT.road;
      if (top > y1 || top + PLOT.deep < y0) continue;
      const seed = (((column * 3 + street * 5 + (dir > 0 ? 0 : 2)) % 6) + 6) % 6;
      ctx.drawImage(plot(seed, dir), 380 + column * PLOT.w - PLOT.w / 2, top, PLOT.w, PLOT.deep);
      seen.push([column, street, dir, seed]);
    }
  }
  for (const [column, street, dir] of seen) {
    const [x, y] = doorOf(column, street, dir);
    ctx.drawImage(lampPool(dir), x - 320, dir > 0 ? y - 20 : y - 400, 640, 420);
  }
  if (said > 0) {
    const style = { font: 'sans', weight: 800, color: '#f3f7ff', align: 'center' };
    type(ctx, 'FIRST ONES: FRIENDS AND FAMILY', 0, 10, { ...style, size: 72, sp: 4, a: clamp(said) });
    type(ctx, 'SAYS THE COMPANY', 0, 58, { ...style, size: 36, sp: 5, color: '#a9c8ff', a: clamp(said) });
  }
  for (const [column, street, dir, seed] of seen) {
    const [x, y] = doorOf(column, street, dir);
    if (street === 0 && (column === 0 || column === -1)) { const i = (column + 1) * 2 + (dir > 0 ? 0 : 1); if (hugs !== null) arrived(ctx, x, y, dir, t, lin(0.25 * i, 0.25 * i + 0.6, hugs), i, lin(0.1 * i, 0.1 * i + 0.5, kids)); }
    else if (you && column === 0 && street === 1 && dir > 0) { dashedGuest(ctx, x + 96, y + 40, 270, { down: true, colour: '#fff3d0', march: 0.5 * t, wide: 17 }); onYourStep(ctx, x - 92, y + 40, t); }
    else if (outlines > 0 && Math.abs(column + street + (dir > 0 ? 0 : 1)) % 2 === 1) dashedGuest(ctx, x, y + dir * 40, 270, { down: dir > 0, colour: '#e6eeff', march: 0.5 * t, wide: 15 });
    // smoke rises towards us: the higher it is, the bigger and the further from the middle
    const [cx, cy] = [x + (seed % 2 ? 120 : -120), y - dir * 246];
    for (let i = 0; i < 4; i++) {
      const u = (t * 0.11 + i / 4 + seed * 0.17) % 1;
      const off = 1 + 0.35 * u;
      const r = (16 + 74 * u) * Math.min(1, 9 * u) * (u > 0.82 ? (1 - u) / 0.18 : 1);
      if (r > 1) foam(ctx, camX + (cx - camX) * off + 60 * u * u, camY + (cy - camY) * off - 70 * u, r, { n: 7, seed: seed + i * 7, t: t * 0.4, flat: 1, colours: ['#6d86dc', '#a9bcf6', '#dbe5ff'] });
    }
  }
  ctx.restore();
  finish(ctx, t, 0.34);
}

// ── 2.52: part 4. It turns in the light like a jewel ──
const VITRINE = { x0: 330, x1: 1590, y0: 104, y1: 980 };
/** The bar over the hand, on the screen: [[x0, y0], [x1, y1]]. The dashed line of your doormat becomes it */
export const HAND_BAR = [[VITRINE.x0, VITRINE.y0], [VITRINE.x1, VITRINE.y0]];
const velvet = () => still('velvet', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.1 + 0.95 * Math.exp(-(((x - 980) / 720) ** 2) - ((y - 560) / 430) ** 2), [[0, '#0c1552'], [0.35, '#1c3390'], [0.7, '#3d5cc8'], [1, '#7f9bee']], { grain: 0.36, seed: 151 }), 0, 0);
  halo(c, 1010, 470, 640, '#ffe9bb', 0.4, { flat: 0.8, grain: 0.45 });
});
/** turned 0..1 = how far the soft hand has turned · grown 0..1 = the frame grows round it · fold 0..1 = the frame folds away · slip 0..1 = its sleeve slides off the arm */
export function likeAJewel(ctx, t, { turned = 0, fold = 0, grown = 1, cam = [0, 0, 1], letters = 1, handToo = true, cast = 1, slip = 0, bar = true } = {}) {
  placed(ctx, [960 + cam[0], 540 + cam[1]], cam[2], [960, 540], (q) => {
    q.drawImage(velvet(), 0, 0);
    const { x0, x1, y0, y1 } = VITRINE;
    const middle = 560;
    const g = (a, b) => s2(lin(a, b, grown));
    // the frame round its field: side bars swing up under the upper one when it folds
    const f = s2(fold);
    rod(q, x0, y0, x0, y1 - (y1 - y0) * f, 46, g(0.3, 0.75));
    rod(q, x1, y0, x1, y1 - (y1 - y0) * f, 46, g(0.3, 0.75));
    if (f < 1) { rod(q, x0, mix(y1, y0, f), x1, mix(y1, y0, f), 46, g(0.6, 1)); }
    if (f < 0.24) { const left = 1 - s2(lin(0, 0.24, f)); rod(q, 1130, y1, 1130, 700, 20, g(0.6, 1) * left); rod(q, 900, y0, 900, 420, 20, g(0.6, 1) * left); }
    if (handToo) {
      const yaw = mix(75, 38, turned);
      const roll = mix(60, 90, turned);
      const end = mix(x0, -90, slip * slip); // where the sleeve of the frame sits on the arm
      framed(q, [[end, -200], [W, -200], [W, H + 200], [end, H + 200]], (z) => {
        if (cast > 0) faded(z, cast, () => within(z, [[end + 23, -200], [W, -200], [W, H + 200], [end + 23, H + 200]], (c) => softCast(c, 990, middle + 20, 720, { yaw, roll }))); // on the velvet, not on the rod that stands in front of it
        hand(z, 990, middle + 20, 720, { ...LYING, yaw, roll, elbow: [160, middle - 4], l: 0.95, r: 0.12, top: 0.6, shade: 0.85 });
      });
      form(q, (z) => z.roundRect(end - 40, middle - 124, 84, 272, 30), '#5a78e8', sh(end + 44, 0, end - 10, 0, '#26389c', 0.9), sh(0, middle - 124, 0, middle - 50, '#cfdcff', 0.95));
    }
    if (bar) form(q, (c) => c.roundRect(x0 - 40, y0 - 66, (x1 - x0 + 80), 122, 24), '#5a78e8', sh(0, y0 + 56, 0, y0, '#26389c', 0.95), sh(0, y0 - 66, 0, y0 - 14, '#cfdcff', 0.95));
    if (letters > 0) { raised(q, '4   HAND', x0 + 20, y0 + 22, 74, { align: 'left', a: letters, sp: 6 }); raised(q, 'CHINA', x1 - 20, y0 + 22, 74, { align: 'right', a: letters, sp: 10 }); }
  });
  finish(ctx, t, 0.36);
}
/** Its shadow on the velvet, a little larger and lower */
function softCast(c, x, y, size, options) {
  c.save();
  c.globalAlpha *= 0.5;
  form(c, handPath(x + 70, y + 110, size * 1.04, { ...LYING, elbow: [330, y + 90], ...options }), '#0a1146');
  c.restore();
}

// ── 2.53 and 2.54: two that look up at you ──
export const SITTING = { her: { x: 560, y: 900, h: 560 }, dog: { x: 960, y: 912, h: 372 }, you: { x: 1560, y: 1022, h: 960 } };
const hallFloor = () => still('hall floor', (c) => {
  c.drawImage(plate(W, 700, (x, y) => 0.12 + 0.85 * Math.exp(-(((x - 840) / 620) ** 2) - ((y - 560) / 420) ** 2), [[0, '#0b1350'], [0.4, '#22388f'], [0.75, '#5a5cb4'], [1, '#c08a98']], { grain: 0.34, seed: 161 }), 0, 0);
  for (let x = 40; x < W; x += 148) form(c, (q) => q.rect(x, 0, 3, 640), rgba('#0a1146', 0.5), null);
  form(c, (q) => q.rect(0, 634, W, 40), '#33479f', sh(0, 634, 0, 650, '#a99bd0', 0.8), sh(0, 674, 0, 660, '#0b1350', 0.8));
  form(c, (q) => q.rect(0, 672, W, 410), '#2c3f98', sh(0, H, 0, 800, '#0b1350', 0.8));
  form(c, (q) => q.ellipse(790, 886, 760, 176, 0, 0, 7), '#d99a5c', orb(790, 870, 620, '#ffe2a0', 1), sh(0, 1070, 0, 960, '#a86f58', 0.7));
  for (let i = 0; i < 9; i++) { const y = 676 + 9 * i * i * 0.72 + 14 * i; form(c, (q) => q.rect(0, y, W, 2.5 + i * 0.3), rgba('#1a1f5a', 0.42)); }
});
const HER_SKIN = ['#eadedb', '#fffaf0', '#a596b4'];
const HER_SUIT = ['#93a2dc', '#dfe6ff', '#4a5598'];
/** Where her little door sits, from the floor under her, in thousandths of her height: middle, width of the leaf */
export const HER_DOOR = { x: 12, y: -446, w: 128 };
/** What is behind it: a small cold room, and nobody */
function nobodyThere(c, { w, h }, t) {
  form(c, [[-w, -1.2 * h], [w, -1.2 * h], [w, 0.1 * h], [-w, 0.1 * h]], '#1492b6', orb(0, -0.56 * h, 0.62 * h, '#a8f6ff', 1), sh(0, 0.1 * h, 0, -0.3 * h, '#0a4a68', 0.8));
  form(c, [[-0.5 * w, 0], [0.5 * w, 0], [0.3 * w, -0.13 * h], [-0.3 * w, -0.13 * h]], '#0a5674', sh(0, -0.14 * h, 0, 0, '#7be9fa', 0.7)); // its floor
  for (let i = 0; i < 6; i++) { const u = (t * 0.45 + i / 6) % 1; form(c, (z) => z.roundRect(-0.32 * w + ((i * 23) % 52) * 0.01 * w, -0.16 * h - 0.76 * h * u, 0.16 * w, 0.03 * w, 1), rgba('#ecfcff', Math.sin(Math.PI * u))); }
}
/** Her head, looking up to the right. shine = from where to where the light falls on her cheek */
function herHead(c, r, shine = [190, -60, 70, 0]) {
  c.save();
  c.translate(84, -838);
  c.rotate(-0.46);
  form(c, (q) => blob(q, [[-96, 40], [-104, -60], [-50, -138], [40, -142], [98, -80], [108, -14], [128, 14], [104, 34], [92, 82], [40, 112], [-40, 98]]), HER_SKIN[0], sh(-140, 0, 60, 0, HER_SKIN[2], 0.75), sh(...shine, HER_SKIN[1], r));
  form(c, (q) => blob(q, [[-20, -8], [-22, 92], [-66, 158], [-146, 142], [-152, 10], [-138, -106], [-60, -176], [50, -176], [112, -110], [98, -76], [40, -92], [-4, -58]]), '#3a2f78', sh(130, -180, -40, -60, '#a48be0', r), sh(-160, 60, -60, 0, '#17143f', 0.8));
  form(c, (q) => q.ellipse(66, 0, 7, 15, 0.1, 0, 7), '#23c1e6');
  c.restore();
}
/** The figure from the maker of the hand seen from her right, as she sits among the others outside your door. x, y = floor under her, h = her height sitting */
function companionBeside(ctx, x, y, h) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const skin = (path) => form(c, path, HER_SKIN[0], sh(-140, 0, 60, 0, HER_SKIN[2], 0.75), sh(260, -900, 90, -700, HER_SKIN[1]));
    const suit = (path, x0, x1) => form(c, path, HER_SUIT[0], sh(x0, 0, mix(x0, x1, 0.6), 0, HER_SUIT[2], 0.85), sh(x1, 0, mix(x1, x0, 0.5), 0, HER_SUIT[1]));
    // far arm
    form(c, (q) => blob(q, limb([[86, -560], [140, -300], [176, -40]], [46, 38, 28], 16)), HER_SUIT[2]);
    form(c, (q) => blob(q, limb([[176, -40], [196, -16], [244, -12]], [26, 24, 16], 12)), HER_SKIN[2]);
    // folded legs
    suit((q) => blob(q, limb([[-190, -60], [20, -52], [96, -70]], [44, 58, 60], 20)), -240, 140);
    skin((q) => blob(q, limb([[-178, -34], [-240, -30], [-292, -26]], [32, 30, 18], 12)));
    suit((q) => blob(q, limb([[-150, -150], [-20, -170], [92, -92]], [132, 104, 64], 24)), -280, 170);
    // body
    suit((q) => blob(q, [[-272, -140], [-250, -300], [-170, -470], [-70, -610], [10, -664], [92, -640], [128, -560], [96, -420], [40, -270], [-10, -120], [-140, -60]]), -280, 140);
    skin((q) => blob(q, limb([[20, -628], [62, -740]], [50, 44], 12)));
    herHead(c, 1, [260, -900, 90, -700]);
    // near arm
    suit((q) => blob(q, limb([[44, -574], [78, -300], [96, -60]], [54, 44, 32], 18)), 10, 130);
    skin((q) => blob(q, limb([[96, -52], [116, -20], [176, -14]], [30, 28, 18], 14)));
  });
}
/**
 * The figure from the maker of the hand. She sits as a dog sits, her chest turned to us, her head to you. No face, no thread, and behind the little door nobody.
 * x, y = floor under her, h = her height sitting. door 0..1 · handle 0..1
 */
export function companion(ctx, x, y, h, { door = 0, handle = 0, t = 0, l = 0.4, r = 1 } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const skin = (path, x0, x1) => form(c, path, HER_SKIN[0], sh(x0, 0, mix(x0, x1, 0.7), 0, HER_SKIN[2], 0.75), sh(x1, 0, mix(x1, x0, 0.5), 0, HER_SKIN[1], r));
    const suit = (path, x0, x1, ...more) => form(c, path, HER_SUIT[0], sh(x0, 0, mix(x0, x1, 0.55), 0, HER_SUIT[2], 0.85), sh(x1, 0, mix(x1, x0, 0.42), 0, HER_SUIT[1], r), ...more);
    const low = sh(0, 10, 0, -150, HER_SUIT[2], 0.9);
    // knees to both sides, the shins are folded under her
    skin((q) => blob(q, limb([[214, -34], [286, -30], [330, -24]], [32, 28, 16], 12)), 200, 340);
    suit((q) => blob(q, limb([[70, -150], [176, -132], [252, -84]], [118, 96, 66], 24)), 40, 320, low);
    skin((q) => blob(q, limb([[-236, -32], [-300, -28], [-352, -22]], [34, 30, 17], 12)), -360, -230);
    suit((q) => blob(q, limb([[-70, -150], [-184, -132], [-262, -78]], [126, 108, 74], 24)), -350, 20, low);
    // body: shoulders, waist, hips. She is turned a little to you, so the far shoulder is the narrower one
    suit((q) => blob(q, [[-34, -672], [-128, -634], [-164, -574], [-146, -470], [-122, -350], [-142, -230], [-166, -130], [-110, -62], [20, -48], [130, -66], [164, -140], [144, -240], [132, -350], [158, -470], [176, -574], [146, -636], [66, -672]]), -190, 190, low);
    form(c, (q) => blob(q, [[-26, -676], [20, -640], [76, -676], [58, -700], [-10, -700]]), HER_SUIT[2]); // the collar
    // neck and head, looking up at you
    skin((q) => blob(q, limb([[22, -656], [58, -752]], [48, 44], 12)), -20, 100);
    herHead(c, r);
    // both arms come down in front of her, the hands lie side by side on the boards as two paws
    const arm = (side, [[x0, y0], [x1, y1], [x2, y2]], radii) => {
      suit((q) => blob(q, limb([[x0, y0], [x1, y1], [x2, y2]], radii, 24)), Math.min(x0, x2) - 60, Math.max(x0, x1) + 50, low);
      skin((q) => blob(q, limb([[x2, y2 + 12], [x2 + 8, y2 + 46], [x2 + 34, y2 + 62], [x2 + 66, y2 + 64]], [28, 30, 24, 13], 16)), x2 - 30, x2 + 80);
    };
    arm(1, [[150, -586], [176, -334], [118, -82]], [44, 37, 29]);
    arm(-1, [[-138, -580], [-176, -320], [-82, -68]], [52, 43, 33]);
    const o = s2(door); // when it opens it stands out from her chest, before the arm
    const { x: dx, y: dy, w } = HER_DOOR;
    if (o > 0) halo(c, dx, dy, 360, '#37d2f2', 0.62 * o, { grain: 0.4 });
    chestDoor(c, dx, dy, w, { open: o, handle, hinge: 'left', inside: (q, size) => nobodyThere(q, size, t), tone: { base: HER_SUIT[0], light: HER_SUIT[1], dark: HER_SUIT[2], lit: HER_SUIT[1], joint: HER_SUIT[2] } });
    if (o > 0) halo(c, dx, dy, 190, '#8ff0ff', 0.3 * o, { grain: 0.4 });
  });
}
/** lit 0..1 = the lamp in your hall goes on · door, handle 0..1 in her chest, without anybody behind it · sign 0..1 */
export function lookingUp(ctx, t, { lit = 1, door = 0, handle = 0, sign = 0, swing = 0, cam = [0, 0, 1], her = true } = {}) {
  placed(ctx, [960 + cam[0], 540 + cam[1]], cam[2], [960, 540], (q) => {
    q.drawImage(hallFloor(), 0, 0);
    const { her: H1, dog: D1, you: Y1 } = SITTING;
    for (const [{ x, y, h }, w] of [[H1, 0.37], [D1, 0.34]]) form(q, (c) => c.ellipse(x - 0.07 * h, y + 6, w * h * 1.3, 24, 0, 0, 7), rgba('#5a3038', 0.72), sh(x - h, 0, x, 0, '#2a1c50', 0.8));
    if (her) companion(q, H1.x, H1.y, H1.h, { door, handle, t });
    home.dog(q, D1.x, D1.y, D1.h, { pose: 'before', t, wag: 1, tilt: -0.22 + 0.08 * Math.sin(t * 2.1), pant: 0.6, l: null, r: '#ffe2a0' });
    form(q, (c) => c.ellipse(Y1.x - 10, Y1.y - 4, 210, 24, 0, 0, 7), rgba('#0a1146', 0.75));
    personS(q, Y1.x, Y1.y, Y1.h, { t, ...WHO.you, flip: true, nod: 0.5 + 0.06 * Math.sin(t * 1.4), arms: 'down', l: 1, r: 0.2, shade: 0.7 });
    if (door > 0) halo(q, 585, 985, 330, '#37d2f2', 0.42 * s2(door), { flat: 0.3, grain: 0.4 }); // what comes out of the door falls on the boards before her
    halo(q, 800, 470, 780, '#ffcf7a', 0.2, { grain: 0.4 });
    if (sign > 0) foldingSign(q, 810, 86, 1120, 'PEOPLE NOT INCLUDED', { down: sign, swing, size: 82, h: 150, chains: 110 });
    veil(q, '#0a1244', 0.86 * (1 - lit));
  });
  finish(ctx, t, 0.32);
}

// ── 2.55 to 2.57 (and 5.10, 5.11): the soft hand that does not hold ──
/** The soft hand on the screen: (x, y) = middle of its palm, size = its length. The same in every scene that uses softHandScene() */
export const SOFT_AT = { x: 800, y: 742, size: 800 };
const hillElbow = [-900, SOFT_AT.y - 60];
const handNight = () => still('hand night', (c) => {
  c.drawImage(plate(W, H, (x, y) => (y < 430 ? 0.1 + 0.5 * lin(-60, 430, y) ** 2 : 0.5 * Math.exp(-(((y - 430) / 260) ** 2)) + 0.12), [[0, '#0a1144'], [0.3, '#142372'], [0.6, '#2a45ac'], [1, '#5a7be0']], { grain: 0.34, seed: 171 }), 0, 0);
  form(c, (q) => { q.moveTo(-20, 442); q.bezierCurveTo(400, 408, 700, 452, 1100, 428); q.bezierCurveTo(1400, 410, 1700, 446, W + 20, 424); q.lineTo(W + 20, H + 20); q.lineTo(-20, H + 20); q.closePath(); }, '#152470', sh(0, 420, 0, 560, '#3450b4', 0.8), sh(0, H, 0, 860, '#070d3a', 0.9));
});
const lampOnHands = () => still('lamp on hands', (c) => {
  halo(c, 1040, 700, 1250, '#e0a878', 0.8, { op: 'source-over', flat: 0.62, grain: 0.7 });
});
/** The queue: it comes from the horizon and winds round the hand. Each light is [x, y, r, share of the way] */
const QUEUE = (() => {
  const random = prng(613);
  const way = [[1890, 452], [1500, 462], [900, 470], [300, 486], [60, 520], [300, 552], [900, 542], [1500, 540], [1820, 580], [1870, 660], [1840, 800], [1700, 940], [1300, 1010], [800, 1030], [200, 1034], [-80, 1040]];
  const line = [];
  for (let i = 0; i < way.length - 1; i++) {
    const [p0, p1, p2, p3] = [way[Math.max(0, i - 1)], way[i], way[i + 1], way[Math.min(way.length - 1, i + 2)]];
    for (let j = 0; j < 30; j++) { const u = j / 30; line.push([0, 1].map((k) => 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u * u + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * u ** 3))); }
  }
  const lights = [];
  const N = 3600;
  for (let i = 0; i < N; i++) {
    const share = Math.pow(i / N, 0.62);
    const [x, y] = line[Math.min(line.length - 1, Math.floor(share * line.length))];
    const near = lin(440, 1040, y);
    const spread = mix(5, 62, near);
    lights.push([x + (random() - 0.5) * spread * 2.4, y + (random() - 0.5) * spread, mix(0.9, 5.4, near) * (0.7 + 0.6 * random()), share, random()]);
  }
  return lights;
})();
/** queue 0..1 = how far it has come, out 0..1 = the lights go out from the back, birth 0..1 = they are still cyan. Drawn in eight groups, so that it twinkles and costs nothing */
function queueOfLights(ctx, t, { queue = 1, out = 0, cyan = 0, burst = 1, part: which = 'all' }) {
  const groups = Array.from({ length: 8 }, () => []);
  for (const light of QUEUE) {
    if (light[3] > queue || light[4] < out) continue;
    if (which === 'far' ? light[1] > 700 : which === 'near' ? light[1] <= 700 : false) continue;
    groups[Math.floor(light[4] * 7.99)].push(light);
  }
  groups.forEach((group, i) => {
    const glow = 0.62 + 0.38 * Math.sin(t * (1.6 + 0.23 * i) + i * 2.1);
    ctx.fillStyle = rgba(mixHex(i % 3 ? '#ffd98a' : '#fff4d0', '#8fe6ff', cyan), glow);
    ctx.beginPath();
    for (const [x0, y0, r, , luck] of group) { // burst < 1: they still fly out of the little door
      const u = burst >= 1 ? 1 : xo(clamp(burst * 1.7 - 0.7 * luck));
      const [x, y] = [mix(960, x0, u), mix(560, y0, u) + 0.5 * r * Math.sin(t * 3 + x0)];
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, 6.3);
    }
    ctx.fill();
  });
}
/** Three things for one chore, each `u` 0..1: it falls into the palm, slides along the fingers and off their tips. Nothing holds it */
const CHORES = {
  brush: (c, x, y, turn) => brush(c, x, y, 620, { roll: turn, l: 0.5, r: 1, shade: 0.7 }),
  sponge: (c, x, y, turn) => coastSponge(c, x, y, 300, { rot: (turn * Math.PI) / 180, thick: [60, 40] }),
  sock: (c, x, y, turn) => scaled(c, x, y - 150, 1, (q) => sock(q, 0, 0, 320, { foot: 40, sway: 10, l: 0.4, r: 1, shade: 0.7, fat: 0.5 }), (turn * Math.PI) / 180),
};
function slips(ctx, name, u) {
  if (u <= 0 || u >= 1) return;
  const { x, y, size } = SOFT_AT;
  const path = [[0, [x + 0.12 * size, y - 1.15 * size], -30], [0.3, [x + 0.14 * size, y - 0.2 * size], 4], [0.42, [x + 0.3 * size, y - 0.24 * size], 12], [0.68, [x + 0.72 * size, y - 0.1 * size], 26], [1, [x + 1.0 * size, y + 0.72 * size], 130]];
  let i = 0;
  while (i < path.length - 2 && u > path[i + 1][0]) i++;
  const [[a, from, r0], [b, to, r1]] = [path[i], path[i + 1]];
  const v = (u - a) / (b - a);
  const fall = i === 0 || i === 3 ? v * v : v;
  CHORES[name](ctx, mix(from[0], to[0], v), mix(from[1], to[1], fall), mix(r0, r1, v));
}
/**
 * The scene for 2.55 to 2.57 and for 5.10, 5.11: night, the soft hand lies open like a hill, a warm lamp may go on over it, your hand may lie down in it.
 *   yours 0..1 = the way of your hand (0 off the screen at the right … 0.62 in the palm … 1 closed; run it straight over 1.7 to 2.4 s) · squeeze −1..1 = you press, best 0.6 * Math.sin(t * 1.6). Her hand never answers
 *   lamp 0..1 = warm light on both hands · burst 0..1 = the lights fly out of the middle to their places · queue 0..1 = the lights of the orders have come so far, out 0..1 = they have gone out, cyan 0..1 = they are still software
 *   count = the number at the upper left (13000), null = none · words 0..1 · things = { brush: 0..1, sponge: 0..1, sock: 0..1 } each on its way over the fingers · extra(ctx) draws on the open palm, behind your hand
 *   cam = [dx, dy, zoom] · soft = options for the soft hand, her = false: somebody else draws it
 */
export function softHandScene(ctx, t, { yours = 0, squeeze = 0, lamp = 0, queue = 0, out = 0, cyan = 0, burst = 1, count = null, words: said = 0, things = {}, extra = null, cam = [0, 0, 1], soft = {}, her = true, hand2 = {} } = {}) {
  const { x, y, size } = SOFT_AT;
  placed(ctx, [960 + cam[0], 540 + cam[1]], cam[2], [960, 540], (q) => {
    q.drawImage(handNight(), 0, 0);
    faded(q, lamp, (c) => c.drawImage(lampOnHands(), 0, 0));
    if (queue > 0 && out < 1) queueOfLights(q, t, { queue, out, cyan, burst, part: 'far' });
    q.save();
    q.globalAlpha *= 0.72;
    form(q, (c) => c.ellipse(x + 60, y + 0.2 * size, 0.98 * size, 0.1 * size, 0.02, 0, 7), '#060b34');
    q.restore();
    const light = { l: mix(0.25, 0.1, lamp), r: mix(0.6, 1, lamp), top: mix(0.75, 1, lamp), under: 0, shade: mix(0.9, 0.7, lamp) };
    const lying = { ...LYING, elbow: hillElbow, ...light, ...soft };
    if (her && yours <= 0) hand(q, x, y, size, lying);
    extra?.(q);
    if (her && yours > 0) layInto(q, x, y, size, yours, { ...light, squeeze, t: null, from: [1.75, -1.15], open: { elbow: hillElbow, ...soft }, yours: { pitch: 3, elbow: [x + 2.9 * size, y - 1.5 * size], ...hand2 } });
    for (const [name, u] of Object.entries(things)) slips(q, name, u);
    if (queue > 0 && out < 1) queueOfLights(q, t, { queue, out, cyan, burst, part: 'near' });
    if (count !== null && said > 0) {
      const a = clamp(said);
      type(q, `${Math.round(count / 100) >= 130 ? '13,000+' : (Math.round(count / 100) * 100).toLocaleString('en-US')}`, 132, 240, { size: 190, font: 'serif', color: '#fff3c8', a });
      type(q, 'ORDERS AT LAUNCH', 140, 334, { size: 50, font: 'sans', weight: 800, sp: 4, color: '#f3f7ff', a });
      type(q, 'SAYS ITS MAKER', 141, 384, { size: 34, font: 'sans', weight: 700, sp: 4, color: '#a9c2ff', a });
    }
  });
  finish(ctx, t, 0.32);
}

// ── 2.58: the butler once more, out of his parts, and then not ──
/** Where the tray stands on the hand of the stack, w = its width */
export const STACK_TRAY = { x: 1372, y: 402, w: 300 };
const coneOnStage = () => still('cone on stage', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.14 + 0.3 * Math.exp(-(((x - 960) / 900) ** 2)) * lin(H, 200, y), [[0, '#090f3c'], [0.5, '#16267a'], [1, '#2e48ac']], { grain: 0.32, seed: 181 }), 0, 0);
  form(c, (q) => q.rect(0, 858, W, 230), '#131f68', sh(0, H, 0, 880, '#070b2e', 0.9));
});
const coneItself = () => still('cone itself', (c) => {
  form(c, [[860, -20], [1060, -20], [1660, 950], [260, 950]], '#3a57c4', sh(260, 0, 760, 0, '#1a2c84', 0.9), sh(1660, 0, 1160, 0, '#1a2c84', 0.9), sh(0, -60, 0, 640, '#cfe0ff', 0.7));
  form(c, (q) => q.ellipse(960, 950, 700, 104, 0, 0, 7), '#d9a866', orb(960, 940, 600, '#fff0c0', 1));
});
/** As much of the cone as the light has reached when it falls from the lamp, falls 0..1 */
export const coneDown = (falls) => (c) => {
  const y = mix(-20, 950, falls);
  const half = mix(100, 700, falls);
  c.moveTo(860, -20);
  c.lineTo(1060, -20);
  c.lineTo(960 + half, y);
  c.ellipse(960, y, half, 0.1486 * half, 0, 0, Math.PI);
  c.closePath();
};
/** Each part in the stack [x, y, k, rot] and when it lets go, and where it comes to lie */
const TOWER = {
  legs: { at: [960, 948 - 262 * 0.86, 0.86, 0], lies: [700, 900, 0.86, -1.5], late: 0.16 },
  cleaning: { at: [962, 470, 0.72, 0.56], lies: [1010, 880, 0.72, 1.4], late: 0.08 },
  arm: { at: [1178, 588, 0.62, -1.72], lies: [1330, 930, 0.62, 1.7], late: 0.02 },
  hand: { at: [1356, 470, 0.5, 0.0], lies: [1500, 900, 0.5, 1.5], late: 0 },
};
/** bow 0..1 · apart = seconds since he came apart (< 0: he stands) · cone 0..1 the light · tray = false: somebody else draws it. Returns nothing */
export function lastBow(ctx, t, { bow = 0, apart = -1, cone = 1, spin = null, cam = [0, 0, 1], withTray = true, withHand = true, there = true } = {}) { // there = false: the dark stage without him
  placed(ctx, [960 + cam[0], 540 + cam[1]], cam[2], [960, 540], (q) => {
    q.drawImage(coneOnStage(), 0, 0);
    if (!there) return;
    faded(q, cone, (c) => c.drawImage(coneItself(), 0, 0));
    const lean = 0.34 * s2(bow);
    const pivot = [960, 640];
    const bent = ([x, y, k, rot]) => { const [dx, dy] = [x - pivot[0], y - pivot[1]]; return [pivot[0] + dx * Math.cos(lean) - dy * Math.sin(lean), pivot[1] + dx * Math.sin(lean) + dy * Math.cos(lean), k, rot + lean]; };
    const now = (name) => {
      const { at, lies, late } = TOWER[name];
      const from = name === 'legs' ? at : bent(at);
      const s = apart - late;
      if (s <= 0) return from;
      const u = clamp(s / 0.42);
      const hop = s > 0.42 ? -40 * Math.max(0, Math.sin(Math.PI * clamp((s - 0.42) / 0.24))) : 0;
      return [mix(from[0], lies[0], clamp(s / 0.6)), mix(from[1], lies[1], u * u) + hop, from[2], mix(from[3], lies[3], clamp(s / 0.55))];
    };
    form(q, (c) => c.ellipse(960, 958, mix(230, 640, s2(lin(0.2, 0.6, apart))), 26, 0, 0, 7), rgba('#4a2c48', 0.55));
    for (const name of ['legs', 'arm', 'cleaning', 'hand']) if (name !== 'hand' || withHand) { const [x, y, k, rot] = now(name); part(q, name, x, y, k, rot, { density: 1 }); }
    // the dome is his head, the bow tie holds nothing together
    const headAt = bent([952, 262, 1, 0]);
    const s = Math.max(0, apart);
    const drop = clamp(s / 0.55);
    const away = 520 * clamp((s - 0.1) / 1.3);
    dome(q, headAt[0] - away, mix(headAt[1], 930, drop * drop) - 70 * Math.abs(Math.sin(5 * Math.max(0, s - 0.55))) * Math.exp(-2.4 * s), 218, { rot: lean - 4.2 * s * (s < 1.6 ? 1 : 0) - (s >= 1.6 ? 6.72 : 0) });
    const tie = bent([956, 292, 1, 0]);
    bowTie(q, tie[0] + 90 * s, mix(tie[1], 938, clamp(s / 0.62) ** 2), 116, '#141a4e', lean + 5 * Math.min(s, 0.62));
    if (withTray) {
      const [tx, ty] = bent([STACK_TRAY.x, STACK_TRAY.y, 1, 0]);
      if (apart < 0) { tray(q, tx, ty, STACK_TRAY.w, { open: 0.1, tip: 0.02 * Math.sin(t * 3) }); }
      else spinningTray(q, apart, [tx, ty]);
    }
  });
  finish(ctx, t, 0.34);
}
/** The tray falls, stands on its edge and goes on turning like a coin. s = seconds since it fell. Where it is: trayNow(s) */
export const trayNow = (s, from = [STACK_TRAY.x, STACK_TRAY.y]) => {
  const u = clamp(s / 0.46);
  return { x: mix(from[0], 1130, clamp(s / 0.75)), y: mix(from[1], 822, u * u) - (s > 0.46 ? 46 * Math.max(0, Math.sin(Math.PI * clamp((s - 0.46) / 0.26))) : 0), turn: 1.5 + 9.2 * s, up: s2(clamp(s / 0.4)) };
};
export function spinningTray(ctx, s, from) {
  const { x, y, turn, up } = trayNow(s, from);
  const thin = mix(0.1, Math.cos(turn), up);
  form(ctx, (c) => c.ellipse(x, 956, 40 + 110 * Math.abs(thin), 16, 0, 0, 7), rgba('#4a2c48', 0.6 * up));
  coin(ctx, x, y, STACK_TRAY.w, mix(Math.PI / 2, 0.08, up), up > 0.02 ? thin : 0.1);
}
/** The tray as a disc that stands: w = its width, rot 0 = upright, wide −1..1 = how much of its face we see */
export function coin(ctx, x, y, w, rot, wide) {
  scaled(ctx, x, y, w / 1000, (c) => {
    const face = Math.max(0.05, Math.abs(wide));
    form(c, (q) => q.ellipse(26 * (1 - face), 0, 500 * face + 12, 500, 0, 0, 7), '#3b4688');
    form(c, (q) => q.ellipse(0, 0, 500 * face, 500, 0, 0, 7), wide > 0 ? '#aeb8ea' : '#7f8bd0', sh(-500 * face, -300, 200 * face, 200, '#ffffff', 0.95), sh(500 * face, 300, 0, 0, '#4d5aa8', 0.9));
    form(c, (q) => q.ellipse(0, 0, 410 * face, 410, 0, 0, 7), wide > 0 ? '#8f9bd8' : '#6a76be', sh(420 * face, -200, -160 * face, 200, '#e6eaff', 0.85));
  }, rot);
}

// ── 2.59 and 2.60: thumbnail B. The year of the doorbell ──
const NAVY = { dark: '#070b2e', base: '#121c56', lit: '#3f52a8', joint: '#060a28', visor: '#050820' };
/** Who stands outside: his hand is up, his helmet just fits under the lintel */
export const GREETER = { x: 912, y: 850, h: 690 };
const greeting = (t, up = 1) => ({ t, yaw: 0, eyes: 1, chest: null, ground: 0, shell: NAVY, light: '#ffc45a', l: 0.75, r: 0.75, shade: 0.5, sway: 0.15 * Math.sin(t * 1.1), right: ARM.down, left: { at: [mix(300, 214, up), mix(-420, -880, up), 60], fingers: [0.14 * Math.sin(t * 2.6), -1, 0], palm: [0, 0, 1], elbow: [1, 0.7, 0.1], hand: 'open' } });
const goldHaze = () => still('gold haze', (c) => {
  halo(c, 912, 900, 420, '#ffcc66', 1, { op: 'source-over', flat: 0.55, grain: 0.7 });
  halo(c, 912, 900, 250, '#ffe6a0', 1, { op: 'source-over', flat: 0.6, grain: 0.6 });
});
/** Where the tray is on its way along your wall: x of its middle, it hits the frame of the door at x = 636 */
export const TRAY_STOP = 628;
/**
 * roll = x of the tray (null = none), hit = seconds since it hit the frame · open 0..1 the door · year 0..1 the number and its line · you = { x, y, h, pull 0..1 } · greet 0..1 = his hand goes up
 */
export function doorbell(ctx, t, { rollX = null, rolls = null, hit = -1, open = 0, year = 0, pull = 0, stepUp = 0, greet = 1, rim = 1, cam = [0, 0, 1, 912, 500], you = true, outside = true } = {}) {
  placed(ctx, [960 + cam[0], 540 + cam[1]], cam[2], [960, 540], (q) => {
    const D = home.hall({ view: 'hall', light: 'night', open, glow: 'gold', chain: 0, handle: pull, rim: 0.7 * rim, jacket: false });
    D.back(q, t, (c) => {
      if (!outside) return;
      halo(c, GREETER.x, 380, 420, '#fff4cc', 0.8, { grain: 0.5 });
      onItsPage(c, (z) => giant(z, GREETER.x, GREETER.y, GREETER.h, greeting(t, greet)));
      c.drawImage(goldHaze(), 0, 0);
    });
    const gold = s2(open);
    if (hit > 0 && hit < 1.9 && gold < 1) { // the bell rings over the wall, never over him, and it is quiet as soon as you answer
      const [{ x0, y1 }, { x, y, k }] = [D.at.door, D.at.threshold];
      const waves = (z) => home.rings(z, x - 2.32 * k, y - 1.32 * k, hit, { k, count: 3, every: 0.34, reach: 4.6 });
      halo(q, x - 2.32 * k, y - 1.32 * k, 760, '#ffc25e', 0.42 * Math.min(1, hit * 8) * Math.exp(-0.9 * hit) * (1 - s2(gold)), { grain: 0.4 });
      const flat = (z) => { z.translate(0, y1); z.scale(1, 0.34); z.translate(0, -y1); waves(z); }; // at the foot of the wall they bend and run on over the floor
      const halves = open > 0 ? [[-300, x0 + 300, 1], [x0, 2300 - x0, 1 - lin(0, 0.16, open)]] : [[-300, 2600, 1]]; // the half that lies on the door fades within four pictures as it opens
      for (const [from, wide, a] of halves) {
        if (a <= 0) continue;
        within(q, (c) => c.rect(from, -300, wide, 300 + y1), (c) => faded(c, a * (1 - s2(gold)), waves));
        within(q, (c) => c.rect(from, y1, wide, 500), (c) => faded(c, 0.5 * a * (1 - s2(gold)), flat));
      }
    }
    halo(q, 760, 420, 1100, '#5f86ff', 0.44 * (1 - gold), { grain: 0.4 });
    if (gold > 0) halo(q, 912, 480, 760, '#ffb84a', 0.12 * gold, { grain: 0.4 });
    if (year > 0) {
      const lit = mixHex('#ffd98a', '#ffc24a', gold);
      halo(q, 1480, 280, 520, '#ffbe55', (0.12 + 0.18 * gold) * year, { grain: 0.4 });
      type(q, '2027', 1488, 352, { size: 372, font: 'serif', color: lit, align: 'center', a: clamp(year * 1.6) });
      type(q, 'THE YEAR OF THE DOORBELL', 1490, 446, { size: 41, font: 'sans', weight: 800, sp: 2, color: '#fff0cc', align: 'center', a: clamp(year * 1.6 - 0.6) });
    }
    rolls?.(q);
    if (rollX !== null) {
      const fallen = hit < 0 ? 0 : s2(lin(0.05, 0.4, hit)); // it hits the frame and settles, humming
      const wob = hit < 0 ? 0 : 0.5 * Math.exp(-2.2 * hit) * Math.sin(24 * hit);
      const y = mix(872, 928, fallen);
      form(q, (c) => c.ellipse(rollX, mix(884, 938, fallen), 74 + 60 * fallen, 13, 0, 0, 7), rgba('#060a2c', 0.75)); // it rolls along the foot of the wall, so its shadow is under its rim
      if (fallen < 1) scaled(q, rollX - 16 * fallen, y - 62 * (1 - fallen), 1, (c) => { c.scale(1, mix(1, 0.2, fallen)); rolledTray(c, 0, 0, 152, rollX / 76); });
      else tray(q, rollX - 16, 928, 152, { open: 0.1 + 0.05 * Math.abs(wob), tip: 0.12 * wob });
    }
    if (you) {
      const [x, y, h] = [mix(764, 912, stepUp), mix(898, 872, stepUp), mix(318, 296, stepUp)];
      if (gold > 0) for (const [w0, w1, a] of [[108, 260, 0.34], [30, 92, 0.6]]) form(q, [[912 - w0, 868], [912 + w0, 868], [912 + w1, H + 30], [912 - w1, H + 30]], rgba('#26184e', a * gold));
      if (gold < 0.3) form(q, (c) => c.ellipse(x, y + 2, 84, 12, 0, 0, 7), rgba('#060a2c', 0.7 * (1 - gold / 0.3)));
      personF(q, x, y, h, { t, ...WHO.you, back: 1, arms: 'down', raise: 0, wind: 0.5 * gold, l: gold > 0.3 ? P.g1 : 0.35, r: gold > 0.3 ? P.g1 : 0.35, ph: stepUp * 2 * Math.PI, amp: stepUp > 0 && stepUp < 1 ? 1 : 0 });
    }
  });
  finish(ctx, t, 0.34);
}
/** The tray on its rim: a disc with a dent and a gleam, so that one sees it roll */
export function rolledTray(c, x, y, w, turn) {
  coin(c, x, y, w, 0, 1);
  scaled(c, x, y, w / 1000, (q) => { for (let i = 0; i < 3; i++) form(q, (z) => blob(z, limb([[0, -440], [70, -432], [140, -414]], [16, 20, 12], 10)), '#ffffff'); }, turn);
  scaled(c, x, y, w / 1000, (q) => form(q, (z) => blob(z, limb([[0, -440], [90, -430], [170, -400]], [16, 22, 12], 10)), '#4d5aa8'), turn + 2.4);
}

// ── 2.61 and 2.62: the same door from outside. Everybody wants to see past you ──
const BACKS = [
  { name: 'cleaner', x: 566, y: 1092, h: 930, lean: 0.1 },
  { name: 'cleaner2', x: 1354, y: 1092, h: 930, lean: -0.1 },
  { name: 'legs', x: 214, y: 1070, h: 1080, lean: 0.07 },
  { name: 'vacuum', x: 380, y: 1108, h: 1, lean: 0.16 },
  { name: 'companion', x: 1580, y: 1104, h: 440, lean: -0.1 },
];
export const BACK_OF = { x: 566, y: 470 };
const GROUP = { w: 900, h: 1200, x: 450, y: 1120 };
const backView = (name) => art(`s2b back ${name}`, GROUP.w, GROUP.h, (c) => {
  const { x, y } = GROUP;
  const toDoor = ['cleaner', 'legs', 'vacuum'].includes(name) ? { l: 0.12, r: 1 } : { l: 1, r: 0.12 };
  const look = { ...toDoor, light: '#ffcf70', shell: NAVY, shade: 0.75, ground: 0, eyes: 0, chest: null };
  const h = BACKS.find((b) => b.name === name).h;
  if (name.startsWith('cleaner')) {
    const pose = { ...look, yaw: 180, left: name === 'cleaner' ? ARM.behind : ARM.carry, right: name === 'cleaner' ? ARM.carry : ARM.behind, turn: name === 'cleaner' ? -0.5 : 0.5 };
    const at = giantAt(x, y, h, pose);
    const outer = [at.hands.left.grip, at.hands.right.grip].sort((a, b) => (name === 'cleaner' ? a[0] - b[0] : b[0] - a[0]))[0];
    giant(c, x, y, h, pose);
    bucket(c, outer[0], outer[1] + 100, 210, { handle: 90, foam: 0.5, ...toDoor, shade: 0.9 });
  }
  if (name === 'legs') giant(c, x, y, h, { ...look, yaw: 180, only: ['legs'] });
  if (name === 'vacuum') {
    const [vx, vy] = [x, y - 30];
    upperArm(c, [vx, vy - 120], [vx - 70, vy - 330], 74);
    hand(c, vx + 40, vy - 520, 190, { kind: 'robot', side: 'right', pose: POSE.open, yaw: 180, roll: 14, elbow: [vx - 70, vy - 330], ...toDoor, shade: 0.8 });
    vacuum(c, vx, vy, 480, { t: 0 });
  }
  if (name === 'companion') { c.save(); c.translate(x - 30, y); c.scale(-1, 1); companionBeside(c, 0, 0, h); c.restore(); }
  // against the light: the edge towards the door burns, the rest lies in the blue of the night, never black
  c.globalCompositeOperation = 'source-atop';
  c.fillStyle = name.startsWith('cleaner') ? rgba('#3450c4', 0.3) : rgba('#0c1450', 0.3);
  c.fillRect(0, 0, GROUP.w, GROUP.h);
}, 1);
/** peek 0..1 = they lean to the side and look past you · home 0..1 = how bright it is behind you · near 0..1 = the camera goes into the gap */
export function peeking(ctx, t, { peek = 0, near = 0, warm = 1, cam = null } = {}) {
  const [cx, cy, zoom] = cam ?? [mix(960, 960, near), mix(540, 590, near), mix(1, 1.22, near)];
  placed(ctx, [960, 540], zoom, [cx, cy], (q) => {
    const D = home.frontDoor({ view: 'middle', light: 'night', open: 1, inside: 1, glow: 'gold', plant: false, bracket: false }); // the right head hides the lamp but for the tip of its bracket, and that stood on the head like a horn
    D.back(q, t, (c) => {
      halo(c, 960, 420, 520, '#fff0c0', 0.5 * warm, { grain: 0.4 });
      onItsPage(c, (z) => personF(z, 990, 872, 330, { t, ...WHO.you, arms: 'down', nod: -0.35, turn: 0.25 * Math.sin(t * 1.2), l: 0.5, r: 0.5, shade: 0.5 }));
      onItsPage(c, (z) => home.dog(z, 866, 876, 150, { pose: 'sit', t, wag: 1, tilt: 0.15 * Math.sin(t * 2), l: '#ffe7b0' }));
      for (const x of [1082, 1112]) form(c, (z) => { z.ellipse(x, 868, 17, 8, 0.1, 0, 7); z.roundRect(x - 13, 846, 17, 22, 6); }, '#7b3f2a', sh(x - 20, 0, x + 6, 0, '#ffcf8e', 0.7));
    });
    D.shadow?.(q, D.at.you, () => {});
    halo(q, 960, 620, 900, '#ffbe55', 0.24 * warm, { grain: 0.4 });
    // their shadows come towards us
    for (const { x } of BACKS) form(q, [[x - 90, 960], [x + 90, 960], [x + (x - 960) * 0.5 + 170, H + 60], [x + (x - 960) * 0.5 - 170, H + 60]], rgba('#070b30', 0.5));
    const lean = (own, i) => own * s2(clamp(peek * 1.35 - 0.08 * i)) + 0.008 * Math.sin(t * 1.7 + i * 2);
    dashedLean(q, t, lean(-0.09, 1));
    BACKS.forEach(({ name, x, y, lean: own }, i) => {
      q.save();
      q.translate(x, y);
      q.rotate(lean(own, i));
      q.drawImage(backView(name), -GROUP.x, -GROUP.y, GROUP.w, GROUP.h);
      q.restore();
    });
  });
  finish(ctx, t, 0.34);
}
function dashedLean(q, t, angle) {
  q.save();
  q.translate(1704, 1072);
  q.rotate(angle);
  dashedGuest(q, 0, 0, 840, { colour: '#dbe6ff', march: 0.6 * t, wide: 10, fill: rgba('#0c1450', 0.72) });
  q.restore();
}

// ── 2.63: the flat in India, very close to a corner ──
/** The strip that is being smoothed: x0, x1. Beside it, at the edge of the wall, one sees everything underneath */
export const FRESH = { x0: 300, x1: 1130 };
const LAYERS = (() => { const random = prng(263); const tones = ['#f2c66a', '#7a5cb8', '#e6dcc8', '#3f8f94', '#c98a5a', '#5f7fd8', '#d9b8e6', '#8a5636', '#a8d0b0', '#33458f', '#f7e3b0', '#9a7fd0']; return Array.from({ length: 74 }, (_, i) => ({ tone: tones[Math.floor(random() * tones.length)], w: 5 + 5.4 * random(), wave: random(), dots: random() < 0.3, i })); })();
const layerAt = (x, y, wave) => x + 7 * Math.sin(y / 150 + wave * 1.4) + 4 * Math.sin(y / 61 + wave * 3);
const layerStack = () => still('hundred wallpapers', (c) => {
  form(c, (q) => q.rect(1100, 0, 900, H), '#1c1a58', sh(1960, 0, 1500, 0, '#ffcf8e', 0.75), sh(0, H, 0, 500, '#12103c', 0.8));
  let x = 1130;
  for (const { tone, w, wave, dots } of LAYERS) {
    const edge = (dx) => Array.from({ length: 28 }, (_, j) => [layerAt(x + dx, j * 42 - 20, wave), j * 42 - 20]);
    form(c, (q) => { const [a, b] = [edge(0), edge(w + 5).reverse()]; trace(q, [...a, ...b]); }, tone);
    form(c, (q) => { const [a, b] = [edge(-1.2), edge(1.6).reverse()]; trace(q, [...a, ...b]); }, rgba('#1c1444', 0.75));
    if (dots) for (let y = 18 + 40 * wave; y < H; y += 46) form(c, (q) => q.arc(layerAt(x + w / 2, y, wave), y, w * 0.32, 0, 7), '#fff3d0');
    x += w;
  }
  // it swells like a mattress: light on the round of it, shade in the corner
  within(c, (q) => q.rect(1120, 0, x - 1112, H), (q) => {
    form(q, (z) => z.rect(1120, 0, x - 1112, H), null, sh(1120, 0, 1330, 0, '#1a1246', 0.86), sh(x + 6, 0, x - 210, 0, '#fff1c4', 0.7), sh(0, H, 0, 560, '#1a1246', 0.55));
  });
  form(c, (q) => q.rect(x, 0, 60, H), null, sh(x, 0, x + 60, 0, '#0b0a30', 0.9));
}, W, H);
/** u 0..1 = how far the brush has come down · next 0..1 = already the next strip comes from above · lizard = seconds */
export function newWallpaper(ctx, t, { u = 0, next = 0, cam = [0, 0, 1], hands: withHands = true } = {}) {
  placed(ctx, [960 + cam[0], 540 + cam[1]], cam[2], [960, 540], (q) => {
    flat.wallpaper(q, 'dots', { size: 2.1, name: 's2b under' });
    const at = mix(150, 900, s2(u)) + 26 * Math.sin(t * 5.2) * Math.sin(Math.PI * clamp(u * 1.05));
    const { x0, x1 } = FRESH;
    // the fresh strip lies flat down to the brush, below that it still hangs loose and throws a shadow
    form(q, [[x0 - 34, -20], [x0 + 6, -20], [x0 + 6, at], [x0 - 10, H + 20], [x0 - 80, H + 20], [x0 - 40, at]], null, sh(x0 + 10, 0, x0 - 80, 0, '#1a1246', 0.8));
    within(q, [[x0, -20], [x1, -20], [x1, H + 20], [x0, H + 20]], (c) => {
      flat.wallpaper(c, 'flowers', { size: 2.5, name: 's2b fresh', light: (px, py) => 0.82 - 0.3 * (py / H) + 0.16 * (px / W) });
      const loose = (1 - s2(u)) * 1;
      for (let i = 0; i < 5; i++) { // folds of the loose part
        const px = x0 + 90 + i * 172 + 14 * Math.sin(t * 1.6 + i);
        form(c, [[px, at + 60], [px + 60, at + 60], [px + 100, H + 20], [px - 20, H + 20]], null, sh(px - 10, 0, px + 60, 0, '#1f1a54', 0.5 * loose + 0.12), sh(px + 96, 0, px + 40, 0, '#fff3d0', 0.4 * loose));
      }
      form(c, [[x0, at - 60], [x1, at - 60], [x1, at + 130], [x0, at + 130]], null, sh(0, at + 20, 0, at + 130, '#1a1246', 0.55 * (1 - 0.6 * s2(u))));
    });
    q.drawImage(layerStack(), 0, 0);
    form(q, (c) => c.rect(x1 - 5, -20, 12, H + 40), '#fff3d6', sh(x1 + 8, 0, x1, 0, '#c9a06a', 0.8));
    if (next > 0) { // the next one already comes down
      const y = mix(-150, 330, s2(next));
      flatStrip(q, x0 + 6, x1 + 18, y, 'stripes');
      paperRoll(q, x0 - 24, x1 + 46, y, 64, 'stripes');
    }
    flat.gecko(q, 1700 - 26 * Math.sin(t * 0.7), 330 + 60 * Math.sin(t * 0.5), 190, { way: 0.35 * Math.sin(t * 0.7) - 0.3, step: t * 1.2 });
    if (withHands) smoothing(q, 720 + 150 * Math.sin(t * 2.6) * Math.sin(Math.PI * clamp(u * 1.1)), at, t);
    halo(q, 1760, 220, 900, '#ffd79a', 0.22, { grain: 0.4 });
  });
  finish(ctx, t, 0.28);
}
/** A strip of paper on the wall down to y, with its shadow on the left */
export const flatStrip = (c, x0, x1, y, paper) => { form(c, [[x0 - 30, -20], [x0, -20], [x0, y], [x0 - 44, y + 60]], null, sh(x0 + 8, 0, x0 - 40, 0, '#1a1246', 0.7)); within(c, [[x0, -20], [x1, -20], [x1, y], [x0, y]], (q) => flat.wallpaper(q, paper, { size: 2.2, name: 's2b next', light: () => 0.75 })); };
/** A roll of paper that comes down, seen from the front */
export function paperRoll(c, x0, x1, y, r, paper) {
  const { ground: [dark, base, lit] } = flat.PAPERS[paper];
  form(c, (q) => q.roundRect(x0 + 16, y - r + 30, x1 - x0, 2 * r, r * 0.4), rgba('#140f3e', 0.6));
  form(c, (q) => q.roundRect(x0, y - r, x1 - x0, 2 * r, r * 0.35), base, sh(0, y + r, 0, y - r * 0.2, dark, 0.95), sh(0, y - r, 0, y - r * 0.3, lit, 0.9));
  for (const x of [x0 + 6, x1 - 6]) form(c, (q) => q.ellipse(x, y, r * 0.24, r * 0.94, 0, 0, 7), '#f3e6c8', sh(x, y + r, x, y, '#a07a70', 0.7));
}
/** The wide paste brush in the hand of somebody of the crew */
function smoothing(q, x, y, t) {
  const o = { look: { skin: WHO.brian.look.skin, coat: ['#5f78c8', '#c3d2ff', '#2c3a86'] }, side: 'right', pose: POSE.clasp, yaw: 186, roll: -14, elbow: [x + 330, y + 900], l: 0.3, r: 1, top: 0.4, shade: 0.75, t };
  form(q, (c) => c.roundRect(x - 236, y - 8, 490, 96, 26), rgba('#140f3e', 0.5));
  form(q, (c) => { c.moveTo(x - 250, y + 6); c.lineTo(x + 250, y + 6); for (let i = 0; i <= 40; i++) c.lineTo(x + 250 - i * 12.5, y - 92 - 9 * ((i * 7) % 3) - 6 * Math.sin(t * 9 + i)); c.closePath(); }, '#e9d3a4', sh(0, y - 100, 0, y - 10, '#fff6dc', 0.8), sh(x - 250, 0, x, 0, '#a07a70', 0.6));
  form(q, (c) => c.roundRect(x - 262, y - 14, 524, 66, 18), '#c98a4c', sh(x - 262, 0, x + 40, 0, '#6a3a2c', 0.8), sh(0, y - 14, 0, y + 14, '#ffe0a8', 0.8));
  hand(q, x + 40, y + 88, 330, o);
}

// ── 2.64: one ride up through your house ──
const STAIR = { run: 118, rise: 74, count: 15 };
const TOP = -STAIR.count * STAIR.rise; // the floor upstairs
const LAND = STAIR.count * STAIR.run; // where it begins
/** Middle of the bed upstairs and the width of the mattress */
export const YOUR_BED = { x: LAND + 1560, y: TOP - 230, w: 1050 };
const BOX = { x: -900, y: TOP - 1150, w: LAND + 900 + 2500, h: 1150 - TOP + 520 };
const wallTone = [[0, '#16256e'], [0.35, '#2f4cae'], [0.65, '#6f7fd8'], [0.85, '#d9a8b0'], [1, '#ffe0a0']];
const houseSection = (part2) => {
  const w = part2 ? 2700 : BOX.w - 2700;
  return still(`house section ${part2}`, (c) => {
    c.translate(-BOX.x - (part2 ? BOX.w - 2700 : 0), -BOX.y);
    const from = BOX.x + (part2 ? BOX.w - 2700 : 0);
    const glow = plate(w, BOX.h, (px, py) => { const [X, Y] = [px + from, py + BOX.y]; return 0.3 + 0.7 * Math.exp(-(((X - LAND - 180) / 760) ** 2) - ((Y - TOP + 330) / 620) ** 2) + 0.85 * Math.exp(-(((X - YOUR_BED.x - 260) / 700) ** 2) - ((Y - TOP + 420) / 460) ** 2) + 0.34 * Math.exp(-(((X - 900 - 0.6 * (Y + 700)) / 330) ** 2)); }, wallTone, { grain: 0.34, seed: 641 });
    c.drawImage(glow, from, BOX.y);
    // the window over the stairs and the one beside your bed
    for (const [x, y, ww, hh] of [[LAND - 60, TOP - 690, 330, 420], [YOUR_BED.x + 330, TOP - 860, 420, 470]]) {
      form(c, (q) => q.roundRect(x - 26, y - 26, ww + 52, hh + 52, 10), '#e9e2f6', sh(x, 0, x + ww, 0, '#8a8fd0', 0.7));
      form(c, (q) => q.rect(x, y, ww, hh), '#ffe9ad', orb(x + ww * 0.6, y + hh * 0.7, ww, '#fffbe2', 1), sh(0, y, 0, y + hh * 0.6, '#f0b46a', 0.7));
      form(c, (q) => { q.rect(x + ww / 2 - 6, y, 12, hh); q.rect(x, y + hh * 0.45, ww, 12); }, '#c3b8e6');
    }
    // the family on the wall of the stairs
    [[150, -520, 120, 150], [430, -760, 150, 118], [760, -880, 112, 146], [1080, -1160, 150, 120]].forEach(([x, y, ww, hh], i) => {
      form(c, (q) => q.rect(x + 12, y + 14, ww, hh), rgba('#0c1450', 0.55));
      form(c, (q) => q.rect(x, y, ww, hh), i % 2 ? '#c98a4c' : '#8fa3ec', sh(x, y, x + ww, y + hh, '#fff0c8', 0.6));
      form(c, (q) => q.rect(x + 12, y + 12, ww - 24, hh - 24), '#e9dfc9');
      for (const dx of i % 2 ? [-26, 26] : [0]) form(c, (q) => { q.arc(x + ww / 2 + dx, y + hh * 0.42, 17, 0, 7); q.rect(x + ww / 2 + dx - 24, y + hh * 0.42 + 20, 48, hh * 0.46 - 32); }, '#3a4a9e');
    });
    // stairs with a striped runner
    form(c, (q) => { q.moveTo(BOX.x, 0); q.lineTo(0, 0); for (let i = 0; i < STAIR.count; i++) { q.lineTo(i * STAIR.run, -(i + 1) * STAIR.rise); q.lineTo((i + 1) * STAIR.run, -(i + 1) * STAIR.rise); } q.lineTo(BOX.x + BOX.w, TOP); q.lineTo(BOX.x + BOX.w, 700); q.lineTo(BOX.x, 700); q.closePath(); }, '#2f48ae', sh(-200, 500, 700, 0, '#1a2a80', 0.8), sh(LAND + 900, TOP, LAND + 900, TOP + 300, '#5a62b8', 0.7), sh(LAND, 0, 500, -100, '#6f86e0', 0.55));
    for (let i = 0; i < STAIR.count; i++) {
      const [x, y] = [i * STAIR.run, -(i + 1) * STAIR.rise];
      form(c, (q) => q.rect(x - 14, y, STAIR.run + 16, 15), '#f0c98c', sh(x - 14, 0, x + STAIR.run, 0, '#8a6aa0', 0.6), sh(0, y, 0, y + 9, '#fff6d8', 0.8));
      const stripe = (q, x0, x1) => q.rect(x0, y + 15, x1 - x0, STAIR.rise - 15);
      form(c, (q) => stripe(q, x - 2, x + 22), '#f3d9a0', sh(0, y + STAIR.rise, 0, y + 20, '#8a5f86', 0.8));
      form(c, (q) => stripe(q, x + 22, x + 34), '#6f56ae');
    }
    form(c, (q) => q.rect(LAND, TOP, BOX.w, 20), '#e2b47c', sh(0, TOP, 0, TOP + 10, '#fff3cc', 0.9));
    form(c, (q) => q.rect(LAND, TOP + 20, BOX.w, 46), '#3a4aa4', sh(0, TOP + 66, 0, TOP + 20, '#141f68', 0.8));
    // the skirting, the frame of the bedroom
    form(c, (q) => q.rect(LAND + 20, TOP - 34, 900, 34), '#7f8be0', sh(0, TOP, 0, TOP - 30, '#4356ac', 0.7));
    form(c, (q) => { q.rect(LAND + 760, TOP - 780, 44, 780); q.rect(LAND + 760, TOP - 824, 1900, 44); }, '#ede4f4', sh(LAND + 804, 0, LAND + 760, 0, '#8a8fd0', 0.7));
    // the cupboard under the stairs, the skirting, a ball
    form(c, [[LAND - 700, 0], [LAND - 700, TOP + 640], [LAND - 380, TOP + 440], [LAND - 380, 0]], '#33479f', sh(LAND - 700, 0, LAND - 520, 0, '#111b56', 0.8), sh(LAND - 370, 0, LAND - 480, 0, '#8f9bee', 0.6));
    form(c, (q) => q.arc(LAND - 430, -210, 15, 0, 7), P.g2, orb(LAND - 434, -214, 11, '#fff3c0', 1));
    form(c, (q) => q.rect(STAIR.run * 2, -26, LAND * 1.4, 26), '#4a5fc0', sh(0, 0, 0, -20, '#16245e', 0.6));
    // your shoes on the stairs, a book
    for (const [x, y] of [[3 * STAIR.run + 44, -4 * STAIR.rise], [3 * STAIR.run + 86, -4 * STAIR.rise]]) form(c, (q) => { q.ellipse(x + 8, y - 10, 27, 11, 0, 0, 7); q.roundRect(x - 20, y - 36, 27, 34, 8); }, '#8a4a2c', sh(x + 34, 0, x, 0, '#ffd092', 0.8));
    form(c, (q) => { q.rect(8 * STAIR.run + 20, -9 * STAIR.rise - 14, 74, 14); q.rect(8 * STAIR.run + 28, -9 * STAIR.rise - 27, 64, 13); }, '#4fa89c', sh(0, -9 * STAIR.rise - 28, 0, -9 * STAIR.rise, '#c8fbe6', 0.6));
  }, w, BOX.h, 0.9);
};
const railing = (c) => {
  const top = (x) => -(x / STAIR.run) * STAIR.rise - 330;
  for (let i = 0; i <= STAIR.count * 2; i++) { const x = i * STAIR.run * 0.5 + 26; const foot = -(Math.floor(x / STAIR.run) + 1) * STAIR.rise; if (x < LAND) form(c, (q) => q.rect(x - 6, top(x), 12, foot - top(x)), '#5f74d4', sh(x + 6, 0, x - 4, 0, '#ffe0a8', 0.75)); }
  form(c, (q) => blob(q, limb([[-20, top(-20)], [LAND * 0.5, top(LAND * 0.5)], [LAND + 10, top(LAND)]], [17, 17, 17], 10)), '#8fa3ec', sh(0, top(0) + 30, -14, top(0) - 10, '#fff3cc', 0.6));
};
const CHECK = ['#2f8f7e', '#eadfc6', '#8fc0a0'];
/** The checked blanket of your bed. high 0..1 = it billows after somebody has landed on it · land = where, −1..1 */
function blanket(c, high, t) {
  const { x, y, w } = YOUR_BED;
  const crest = (u) => 76 + 40 * Math.sin(u * 7.3 + 0.6) + 26 * Math.sin(u * 15 + 2) + high * (230 * Math.exp(-(((u - 0.16) / 0.13) ** 2)) + 250 * Math.exp(-(((u - 0.72) / 0.15) ** 2)) - 60 * Math.exp(-(((u - 0.44) / 0.1) ** 2))) + 5 * Math.sin(t * 3 + u * 9);
  const [x0, x1] = [x - w * 0.56, x + w * 0.3];
  const hem = (u) => y + 178 + 16 * Math.sin(u * 19) + 8 * Math.sin(t * 2.2 + u * 11);
  const line = (v, n = 44, over = 0) => Array.from({ length: n + 1 }, (_, i) => { const u = mix(-over, 1 + over, i / n); return [mix(x0, x1, u) + 18 * Math.sin(v * 5 + u * 4), mix(y - crest(u), hem(u), v)]; });
  const [upper, lower] = [line(0), line(1).reverse()];
  form(c, [...upper, ...lower.map(([px, py]) => [px, py - 2])], CHECK[1]); // the cream ends before the green does, else it shines out under the hem as a thin line
  within(c, [...upper, ...lower], (q) => {
    const rows = 7; const cols = 14;
    for (let r = 0; r < rows; r++) if (r % 2 === 0) form(q, [...line(r / rows, 44, 0.04), ...line(r === rows - 1 ? 1.05 : (r + 1) / rows, 44, 0.04).reverse()], rgba(CHECK[0], 0.62)); // past the edges, the outline cuts them off
    for (let k = 0; k < cols; k++) if (k % 2 === 0) { const side = (u) => Array.from({ length: 9 }, (_, i) => { const v = (1.05 * i) / 8; return [mix(x0, x1, u) + 18 * Math.sin(v * 5 + u * 4), mix(y - crest(u), hem(u), v)]; }); form(q, [...side(k / cols), ...side((k + 1) / cols).reverse()], rgba(CHECK[0], 0.62)); }
    form(q, [...upper, ...lower], null, sh(x0, 0, x + 60, 0, '#16245e', 0.72), sh(x1 + 60, y - 300, x + 120, y, '#fff3c8', 0.75), sh(0, y + 200, 0, y + 40, '#16245e', 0.6));
  });
}
/** Pillow with four soft corners */
const pillow = (c, x, y, w, rot) => scaled(c, x, y, w / 200, (q) => form(q, (z) => blob(z, [[-104, -62, 1], [0, -76], [104, -66, 1], [96, 0], [106, 66, 1], [0, 58], [-102, 62, 1], [-94, 0]], { k: 0.4 }), '#efe9fb', sh(-110, 60, 30, -20, '#7f86c8', 0.8), sh(110, -70, 30, 0, '#fff6d8', 0.9)), rot);
/**
 * Where the camera is and what the dog does on its way: way 0..1 from the first step to the bed
 * way 0 … .42 up the stairs, … .74 round the corner upstairs on the boards, … 1 through the air into the bed. since = seconds after it has landed
 */
export function throughYourHouse(ctx, t, { way = 0, since = -1, cam: [camX, camY, zoom, tilt] = [0, 0, 1, 0] } = {}) {
  ctx.save();
  ctx.translate(960, 540);
  ctx.rotate(tilt);
  ctx.scale(zoom, zoom);
  ctx.translate(-camX, -camY);
  const split = BOX.x + BOX.w - 2700;
  if (camX - 1200 / zoom < split) ctx.drawImage(houseSection(false), BOX.x, BOX.y, BOX.w - 2700, BOX.h);
  if (camX + 1200 / zoom > split) ctx.drawImage(houseSection(true), split, BOX.y, 2700, BOX.h);
  const warm = '#ffe0a0';
  const bed = YOUR_BED;
  const high = since < 0 ? 0 : Math.exp(-2.1 * since) * Math.abs(Math.cos(5.2 * since)) * Math.min(1, since * 12);
  if (camX > LAND - 200) {
    form(ctx, (c) => c.ellipse(bed.x, TOP + 4, bed.w * 0.66, 22, 0, 0, 7), rgba('#16245e', 0.7));
    form(ctx, (c) => c.rect(bed.x - bed.w * 0.52, TOP - 150, bed.w * 1.02, 150), '#1d1c62', sh(0, TOP - 150, 0, TOP, '#3a3a94', 0.7));
    form(ctx, (c) => c.roundRect(bed.x + bed.w * 0.5 - 10, TOP - 640, 74, 640, 34), '#8a5a48', sh(bed.x + bed.w * 0.5, 0, bed.x + bed.w * 0.5 + 60, 0, '#3a2454', 0.8), sh(0, TOP - 640, 0, TOP - 520, '#ffd9a0', 0.8));
    form(ctx, (c) => { c.roundRect(bed.x - bed.w * 0.55, TOP - 190, bed.w * 1.08, 90, 20); c.rect(bed.x - bed.w * 0.5, TOP - 110, 44, 110); c.rect(bed.x + bed.w * 0.44, TOP - 110, 44, 110); }, '#8a5a48', sh(0, TOP - 60, 0, TOP - 180, '#3a2454', 0.8), sh(bed.x + bed.w * 0.6, 0, bed.x, 0, '#ffc98a', 0.6));
    form(ctx, (c) => c.roundRect(bed.x - bed.w * 0.53, bed.y - 40 + 22 * high, bed.w * 1.04, 130, 44), '#e4e0f6', sh(bed.x - bed.w * 0.5, 0, bed.x + 100, 0, '#7f86c8', 0.8));
    const fly = since < 0 ? 0 : 4 * clamp(since / 1.3) * (1 - clamp(since / 1.3));
    pillow(ctx, bed.x + bed.w * 0.33, bed.y - 96 - 210 * fly, 270, -0.24 - 1.1 * fly);
    pillow(ctx, bed.x + bed.w * 0.42 - 90 * fly, bed.y - 170 - 320 * fly, 250, -0.75 + 1.9 * fly);
  }
  // the dog, with your sock
  const at = dogOnItsWay(way, since);
  const run = at.pose === 'run' ? { ph: at.gone / (DOG_H * home.DOG_STRIDE) } : {};
  const mouth = { run: [0.74, 0.63], skid: [0.6, 0.8], sit: [0.41, 0.81] }[at.pose];
  const withSock = (c) => {
    scaled(c, at.x + mouth[0] * DOG_H, at.y - mouth[1] * DOG_H, 1, (q) => onItsPage(q, (z) => {
      sock(z, 0, 82, 190, { foot: 40 * Math.sin(t * 11), sway: 24 * Math.sin(t * 13), l: 0.4, r: 1, shade: 0.7, fat: 0.5 });
      z.globalCompositeOperation = 'source-atop'; // its cuff is blue here: cream on his white muzzle would make him a trunk
      form(z, (p) => p.rect(-90, -60, 180, 77), '#3f63c9', sh(60, 0, -20, 0, '#8fb0ff', 0.6), sh(-60, 0, 0, 0, '#1d2f7c', 0.6));
    }), at.pose === 'run' ? 0.78 + 0.2 * Math.sin(t * 9) : 0.25);
  };
  const behindBlanket = since >= 0;
  if (!behindBlanket && camX > LAND - 200) blanket(ctx, 0, t);
  ctx.save();
  ctx.translate(at.x, at.y);
  ctx.rotate(at.rot);
  ctx.translate(-at.x, -at.y);
  const dog = (q) => home.dog(q, at.x, at.y, DOG_H, { pose: at.pose, ...run, t, wag: 1, l: null, r: warm });
  onItsPage(ctx, (q) => {
    dog(q);
    withSock(q);
    const [mx, my] = [at.x + mouth[0] * DOG_H, at.y - mouth[1] * DOG_H]; // his nose lies over the sock: he carries it, it does not hide him
    within(q, (c) => c.rect(mx - 0.3 * DOG_H, my - 0.5 * DOG_H, 0.6 * DOG_H, 0.52 * DOG_H), dog);
  });
  ctx.restore();
  if (behindBlanket) blanket(ctx, high, t);
  if (camX < LAND + 1000) railing(ctx);
  if (way > 0.44 && way < 0.72) for (let i = 0; i < 4; i++) { const u = clamp((way - 0.46) / 0.24); foam(ctx, at.x - 60 - 70 * i * u, TOP - 12 - 20 * i * u, (34 - 6 * i) * Math.sin(Math.PI * u), { n: 7, seed: i, t, flat: 0.5, colours: ['#8f86c8', '#d9c6e0', '#fff0cc'] }); }
  ctx.restore();
  finish(ctx, t, 0.26);
}
const DOG_H = 250;
function dogOnItsWay(way, since = -1) {
  if (way < 0.42) {
    const u = way / 0.42;
    const x = mix(-420, LAND + 60, u);
    const y = x < 0 ? 0 : Math.max(TOP, -(x / STAIR.run + 0.55) * STAIR.rise);
    return { x, y, rot: x < -60 ? 0 : -0.5 * Math.min(1, (x + 60) / 160) * (1 - lin(LAND - 160, LAND + 60, x)), pose: 'run', gone: (x + 420) * 1.18 };
  }
  if (way < 0.74) { const u = (way - 0.42) / 0.32; const x = mix(LAND + 60, LAND + 760, 1 - (1 - u) ** 2); return { x, y: TOP, rot: 0.1 * Math.sin(Math.PI * u), pose: u < 0.22 ? 'run' : 'skid', gone: (LAND + 480) * 1.18 + 300 * u }; }
  if (since < 0) { const u = (way - 0.74) / 0.26; const x = mix(LAND + 760, YOUR_BED.x + 10, u); return { x, y: mix(TOP, YOUR_BED.y - 30, u) - 330 * Math.sin(Math.PI * u), rot: mix(-0.5, 0.5, u), pose: 'run', gone: 2600 + 380 * u }; }
  const hop = 70 * Math.exp(-2.4 * since) * Math.abs(Math.sin(6 * since));
  return { x: YOUR_BED.x + 10, y: YOUR_BED.y - 20 - hop, rot: 0, pose: 'sit', gone: 0 };
}

// ── 2.65: what he sees. One foreign bath after another in his visor ──
/** The picture of one bath as it is mirrored: 1000 x 610 */
const mirrored = (n) => still(`mirrored bath ${n}`, (c) => {
  const [base, lit, joint, dark] = [['#2f8f7e', '#bdeed2', '#154a52', '#0f3340'], ['#7a5cb8', '#ffe0b0', '#4a3488', '#23184e'], ['#3f74d8', '#d8f0ff', '#1c3a8c', '#101f58'], ['#c98a5c', '#fff0c8', '#7a4a4a', '#3a2038']][n];
  form(c, (q) => q.rect(0, 0, 1000, 470), base, sh(1000, 0, 300, 0, lit, 0.75), sh(0, 0, 340, 0, dark, 0.85));
  const random = prng(65 + n);
  if (n === 0) for (let y = 0; y < 470; y += 47) for (let x = 0; x < 1000; x += 47) { if ((x / 47 + y / 47) % 2 === 0) form(c, (q) => q.rect(x, y, 47, 47), rgba('#eafff0', 0.34)); }
  if (n === 0) form(c, (q) => { for (let x = 0; x <= 1000; x += 47) q.rect(x - 1.5, 0, 3, 470); for (let y = 0; y <= 470; y += 47) q.rect(0, y - 1.5, 1000, 3); }, rgba(joint, 0.7));
  if (n === 1) for (let i = 0; i < 24; i++) { const [x, y] = [70 + (i % 6) * 172 + (Math.floor(i / 6) % 2) * 86, 62 + Math.floor(i / 6) * 118]; for (let k = 0; k < 6; k++) { const a = (k / 6) * 2 * Math.PI + i; form(c, (q) => q.ellipse(x + 23 * Math.cos(a), y + 23 * Math.sin(a), 20, 12, a, 0, 7), k % 2 ? '#ffd98a' : '#fff0c8'); } form(c, (q) => q.arc(x, y, 11, 0, 7), '#8a4a2c'); }
  if (n === 2) for (let y = 0; y < 470; y += 24) for (let x = 0; x < 1000; x += 24) { const v = random(); const wave = Math.sin(x / 90 + y / 60); form(c, (q) => q.roundRect(x + 2, y + 2, 20, 20, 4), v < 0.16 ? '#ffd36b' : wave > 0.35 ? '#9fe0f0' : v < 0.6 ? '#4f86e8' : '#2d58b8'); }
  if (n === 3) for (let y = 0; y < 470; y += 60) for (let x = -60; x < 1000; x += 120) { const dx = (y / 60) % 2 ? 60 : 0; form(c, (q) => q.roundRect(x + dx + 3, y + 3, 114, 54, 6), random() < 0.5 ? '#e0a878' : '#f0c896', sh(x + dx + 117, 0, x + dx, 0, '#fff3d0', 0.5)); }
  form(c, (q) => q.rect(0, 0, 1000, 470), null, sh(0, 0, 300, 0, dark, 0.7));
  // a window, from which the light comes
  const wx = [640, 610, 690, 640][n];
  form(c, (q) => q.roundRect(wx - 12, 48, 204, 244, 10), '#f3eefa');
  form(c, (q) => q.rect(wx, 60, 180, 220), '#ffe9ad', orb(wx + 110, 210, 170, '#ffffff', 0.95), sh(0, 60, 0, 200, '#f0b46a', 0.6));
  form(c, (q) => { q.rect(wx + 86, 60, 8, 220); q.rect(wx, 160, 180, 8); }, '#d5c9ee');
  // floor, and what he has to clean in there
  form(c, (q) => q.rect(0, 466, 1000, 150), mixHex(base, dark, 0.45), sh(0, 610, 0, 500, dark, 0.8), sh(1000, 0, 500, 0, lit, 0.4));
  form(c, (q) => q.rect(0, 460, 1000, 10), rgba(lit, 0.7));
  const china = [sh(120, 0, 420, 0, '#8f9bd8', 0.8), sh(660, 330, 420, 420, '#ffffff', 0.9)];
  if (n === 0) { form(c, (q) => { q.moveTo(150, 372); q.lineTo(560, 372); q.quadraticCurveTo(550, 540, 470, 548); q.lineTo(240, 548); q.quadraticCurveTo(160, 540, 150, 372); q.closePath(); }, '#e6e9fb', ...china); form(c, (q) => q.roundRect(136, 358, 438, 26, 13), '#ffffff'); }
  if (n === 1) { form(c, (q) => q.roundRect(290, 420, 90, 150, 20), '#e6e0f6', ...china); form(c, (q) => { q.moveTo(180, 340); q.lineTo(500, 340); q.quadraticCurveTo(480, 440, 340, 444); q.quadraticCurveTo(200, 440, 180, 340); q.closePath(); }, '#efeafc', ...china); form(c, (q) => blob(q, limb([[352, 344], [352, 280], [334, 254], [306, 254], [296, 276]], [11, 10, 10, 10, 9], 12)), P.g2, sh(296, 0, 330, 0, '#fff3c8', 0.7)); form(c, (q) => q.roundRect(336, 330, 32, 14, 6), P.g2); }
  if (n === 2) { // cistern with a lid and a button, bowl with its seat
    c.translate(0, -80);
    form(c, (q) => q.roundRect(240, 270, 200, 150, 16), '#dfe9ff', ...china);
    form(c, (q) => q.ellipse(340, 250, 26, 10, 0, 0, 7), '#8f9bd8');
    form(c, (q) => q.roundRect(228, 252, 224, 28, 12), '#ffffff', sh(0, 284, 0, 266, '#8f9bd8', 0.8));
    form(c, (q) => { q.moveTo(200, 420); q.lineTo(500, 420); q.quadraticCurveTo(490, 500, 410, 512); q.lineTo(420, 570); q.lineTo(280, 570); q.lineTo(290, 512); q.quadraticCurveTo(210, 500, 200, 420); q.closePath(); }, '#eef4ff', ...china);
    form(c, (q) => q.roundRect(188, 404, 324, 26, 13), '#ffffff', sh(0, 434, 0, 414, '#8f9bd8', 0.9));
    c.translate(0, 80);
  }
  if (n === 3) { form(c, (q) => { q.moveTo(90, 360); q.lineTo(600, 360); q.lineTo(560, 560); q.lineTo(130, 560); q.closePath(); }, '#8a5a48', sh(90, 0, 340, 0, '#3a2038', 0.8), sh(600, 0, 420, 0, '#ffd9a0', 0.7)); for (const u of [0.2, 0.4, 0.6, 0.8]) form(c, [[mix(90, 600, u) - 3, 360], [mix(90, 600, u) + 3, 360], [mix(130, 560, u) + 3, 560], [mix(130, 560, u) - 3, 560]], rgba('#3a2038', 0.6)); form(c, (q) => q.roundRect(74, 344, 542, 28, 14), '#f3dcb8'); }
}, 1000, 610, 1.3);
const VISOR = { x: 960, y: 520, w: 1800 };
/** baths = which bath stands in the visor, 0 … 3, stepless: 1.5 = the second slides out, the third comes in. zoom, shift = the reflection nearer */
const reflection = (c, { w, h }, baths, zoom = 1) => {
  const slices = 46;
  const span = 1000 / zoom;
  const tall = 610 / zoom;
  for (let i = 0; i < slices; i++) { // domed: in the middle wide, narrow towards the edges
    const [a, b] = [i, i + 1].map((k) => { const x = (k / slices) * 2 - 1; return 0.5 + 0.5 * (x * (0.78 + 0.22 * x * x)); });
    const x = -w / 2 + (i / slices) * w;
    const bend = 1 + 0.12 * ((i + 0.5) / slices * 2 - 1) ** 2;
    const at = baths + a; // place on the long strip of all baths
    const n = clamp(Math.floor(at), 0, 3);
    const inside = at - n;
    const from = 500 - span / 2 + inside * span;
    c.drawImage(mirrored(n), Math.min(998, Math.max(0, from)), 305 - tall / 2 + (zoom > 1 ? -70 * (1 - 1 / zoom) : 0), Math.max(1, (b - a) * span + 0.6), tall, x, (-h / 2) * bend, w / slices + 0.12, h * bend);
  }
  // the wall between two baths
  const edge = Math.ceil(baths) - baths;
  if (edge > 0) { const px = -w / 2 + w * (() => { let k = edge; for (let n = 0; n < 6; n++) { const v = k * 2 - 1; k += edge - (0.5 + 0.5 * v * (0.78 + 0.22 * v * v)); } return k; })(); const wide = 0.05 * w * Math.sqrt(Math.max(0, 1 - ((2 * px) / w) ** 2)); form(c, (q) => q.rect(px - wide, -h * 0.6, 2 * wide, h * 1.2), '#26348e', sh(px - wide, 0, px + wide * 0.4, 0, '#0c1450', 0.9), sh(px + wide, 0, px + wide * 0.3, 0, '#c9c0ee', 0.9)); }
  form(c, (q) => q.rect(-w / 2, -h / 2, w, h), null, sh(-w / 2, 0, -w * 0.2, 0, '#070b2e', 0.72), sh(w / 2, 0, w * 0.33, 0, '#070b2e', 0.62), sh(0, h / 2, 0, h * 0.26, '#070b2e', 0.6));
  form(c, (q) => { q.moveTo(-w * 0.4, -h * 0.2); q.quadraticCurveTo(-w * 0.34, -h * 0.4, -w * 0.12, -h * 0.43); q.quadraticCurveTo(-w * 0.3, -h * 0.34, -w * 0.36, -h * 0.12); q.closePath(); }, rgba('#ffffff', 0.4));
};
/** The visor, picture-wide · baths as above · scrub = strokes made, off 0..1 = the head of the brush hops off the handle, turns once and lands on it again (< 0: it holds), high = how far up · zoom ≥ 1 = the reflection comes nearer, near ≥ 1 = the helmet itself */
export function inHisVisor(ctx, t, { baths = 0, scrub = 0, off = -1, high = 0, zoom = 1, near = 1, arm = true, tight = 0 } = {}) {
  ctx.drawImage(visorRoom(), 0, 0);
  placed(ctx, [960, 540], near, [960, 540], (q) => {
    giantHead(q, VISOR.x, VISOR.y, VISOR.w, { yaw: 3 * Math.sin(t * 0.8), nod: 0.03 * Math.sin(t * 1.3), t, l: 0.35, r: 1, shade: 0.8, light: '#ffe2ae', eyes: 0, reflect: (c, size) => reflection(c, size, baths, zoom) });
  });
  if (!arm) return finish(ctx, t, 0.3);
  const swing = Math.sin(scrub * 2 * Math.PI);
  const x = 1120 + 190 * swing;
  const y = 938 + 16 * Math.abs(swing);
  const roll = 196 + 7 * swing;
  const angle = (roll * Math.PI) / 180;
  const size = 560;
  const tip = [x + 0.44 * size * Math.cos(angle), y + 0.44 * size * Math.sin(angle)];
  const lands = [1120 + 0.371 * size * Math.cos((196 * Math.PI) / 180), 938 + 0.371 * size * Math.sin((196 * Math.PI) / 180)]; // where the head sits in the middle of a stroke: there it goes up and there it comes down
  const light = { l: 0.5, r: 1, shade: 0.75 };
  const o = { kind: 'robot', side: 'right', pose: POSE.grip, yaw: 180, roll: -62 + 5 * swing, elbow: [x + 900, y + 420], ...light };
  hand(ctx, x + 250, y + 74, 360, { ...o, only: 'behind' });
  brush(ctx, x, y, size, { roll, ...light, off: off >= 0, loose: off >= 0 ? 0 : (1 - tight) * 0.4 * Math.abs(swing) });
  if (off >= 0) brushHead(ctx, lands[0], lands[1] - 4 * high * off * (1 - off), 0.2445 * size, { roll: 196 - 360 * off, ...light });
  hand(ctx, x + 250, y + 74, 360, { ...o, only: 'before' });
  for (let i = 0; i < 5; i++) foam(ctx, tip[0] - 60 + i * 44 - 40 * swing, 1064 + 8 * Math.sin(i * 2), 62, { n: 9, seed: 70 + i, t, flat: 0.5 });
  finish(ctx, t, 0.3);
}
const visorRoom = () => still('visor room', (c) => c.drawImage(plate(W, H, (x, y) => 0.15 + 0.7 * lin(0, W, x) * lin(H, 0, y), [[0, '#101a5c'], [0.5, '#3a55b8'], [1, '#e0b0a0']], { grain: 0.32, seed: 652 }), 0, 0));

// ── 2.66 and 2.67: coin telescopes ──
// [x, foot, h, side the house lies on, when it turns 0..1] from far to near
const SCOPES = [[1034, 968, 256, 1, 0.62], [1404, 984, 330, -1, 0.72], [926, 1000, 384, 1, 0.44], [1556, 1036, 516, -1, 0.84], [766, 1056, 570, 1, 0.24], [1772, 1130, 800, -1, 1], [500, 1144, 900, 1, 0]];
const VALLEY = { light: 'evening', lamp: 1, x: -30, y: -96, zoom: 1.5 };
/** The window that all of them look at, on the screen */
export const YOUR_WINDOW = (() => { const { x, y } = home.homeValley(VALLEY).at.window; return [x, y]; })();
/** The slow camera at the end of its way (drift 1): zoom and middle */
function seenFrom(drift, [x, y] = [960, 540]) { return [1.012 + 0.03 * drift, mix(x, YOUR_WINDOW[0], 0.35 * drift), mix(y, YOUR_WINDOW[1], 0.12 * drift)]; }
/** Where the glass of your window is on the screen, for the same drift and cam as telescopes(): its middle and half its size */
export function windowSeen(drift, cam = [960, 540, 1]) {
  const [k, mx, my] = seenFrom(drift, cam);
  const zoom = cam[2] * k;
  return { x: 960 + (YOUR_WINDOW[0] - mx) * zoom, y: 540 + (YOUR_WINDOW[1] - my) * zoom, w: 18.3 * zoom, h: 31.6 * zoom };
}
/** The nearest telescope: its eyepiece on the screen [x, y, r]. Through it we get to 2.67 */
export const EYEPIECE = (() => {
  const [x, foot, h] = SCOPES[SCOPES.length - 1];
  const y = foot - 0.79 * h;
  const tilt = Math.atan2(YOUR_WINDOW[1] - y, YOUR_WINDOW[0] - x);
  const [k, cx, cy] = seenFrom(1);
  const [px, py] = [x - 0.31 * h * Math.cos(tilt), y - 0.31 * h * Math.sin(tilt)];
  return [960 + (px - cx) * k, 540 + (py - cy) * k, 0.04 * h * k];
})();
/**
 * One coin telescope. (x, y) = its foot, h = its height, to = 1 | −1 the side it looks at in the end, tilt = radians
 * u 0..1 = it turns round, and on the way its glass looks at us
 */
function coinScope(ctx, x, y, h, to, u, tilt, t) {
  const spun = u <= 0 ? 0 : u >= 1 ? 1 : bk(u, 0.7);
  const yaw = ((mix(212, -20, spun) + (u <= 0 ? 3 * Math.sin(t * 0.8 + x) : 0)) * Math.PI) / 180;
  const [d, e] = [Math.cos(yaw), Math.sin(yaw)]; // along the picture, towards us
  scaled(ctx, x, y, h / 1000, (c) => {
    c.scale(to, 1);
    const [warm, dark] = [to > 0 ? 1 : -1, to > 0 ? -1 : 1];
    form(c, (q) => q.ellipse(0, 4, 210, 34, 0, 0, 7), '#0c0a2c');
    form(c, (q) => { q.moveTo(-120, 0); q.quadraticCurveTo(-60, -40, -46, -120); q.lineTo(-34, -640); q.lineTo(34, -640); q.lineTo(46, -120); q.quadraticCurveTo(60, -40, 120, 0); q.closePath(); }, '#2f45a8', sh(dark * 60, 0, dark * -10, 0, '#0f1650', 0.9), sh(warm * 64, 0, warm * 16, 0, '#ffc07a', 0.9));
    form(c, (q) => q.roundRect(-78, -700, 156, 92, 24), '#3d55b8', sh(dark * 78, 0, 0, 0, '#141f68', 0.8), sh(warm * 80, 0, warm * 24, 0, '#ffc98a', 0.85));
    c.translate(0, -790);
    c.rotate(tilt * d - 0.05 * e);
    const [front, back] = [[238 * d, 14 * e], [-214 * d, -10 * e]];
    const cap = (px, py, r, z = 1) => (q) => q.ellipse(px, py, Math.max(2, r * Math.abs(e) * z), r, 0, 0, 7);
    const eyepiece = () => {
      form(c, [[back[0], -56], [-300 * d, -52], [-300 * d, 52], [back[0], 56]], '#1b2870', sh(0, 60, 0, -20, '#0b1040', 0.9));
      form(c, cap(-300 * d, back[1], 53), e < 0 ? '#ffd98a' : '#141f68', e < 0 && sh(-300 * d - 30, 40, -300 * d, -20, '#c97a3a', 0.8));
    };
    if (e >= 0) eyepiece();
    if (e < 0) form(c, cap(...front, 132), '#7a90ee');
    form(c, cap(...back, 92), '#33489e', sh(0, 90, 0, -30, '#141f68', 0.9));
    form(c, [[back[0], back[1] - 92], [front[0], front[1] - 128], [front[0], front[1] + 128], [back[0], back[1] + 92]], '#4a66d0', sh(0, 130, 0, -20, '#141f68', 0.95), sh(0, -130, 0, -46, '#ffcf9a', 0.95), sh(front[0], 0, front[0] * 0.4, 0, '#ffb07a', 0.4));
    const ring = (at, r) => form(c, [[front[0] * at - 26 * Math.abs(d), -r], [front[0] * at + 26 * Math.abs(d), -r], [front[0] * at + 26 * Math.abs(d), r], [front[0] * at - 26 * Math.abs(d), r]], '#8da0f2', sh(0, 130, 0, 0, '#26389c', 0.9), sh(0, -136, 0, -60, '#ffe8c0', 0.95));
    ring(0.92, 134); ring(-0.3, 104);
    if (e >= 0) { // the glass looks at us
      form(c, cap(...front, 134), '#8da0f2', sh(front[0] - 90, 100, front[0], 0, '#26389c', 0.8), sh(front[0] + 80, -120, front[0], -30, '#ffe8c0', 0.9));
      form(c, cap(...front, 108), '#0e1a5c', orb(front[0] + 10, 40, 96, '#ffbe5c', 0.95), sh(front[0] - 60, -110, front[0] + 10, -10, '#7f9bff', 0.75));
      form(c, (q) => q.ellipse(front[0] - 44 * e, -46, 20 * e + 1, 34, 0.5, 0, 7), '#fff6dc');
      if (e > 0.6) halo(c, front[0], 0, 330, '#ffe3a0', 0.75 * lin(0.6, 1, e), { grain: 0.4 });
    } else { eyepiece(); form(c, cap(-300 * d, back[1], 40), '#ffe9ad'); }
    // the box for the coin hangs below
    form(c, (q) => q.roundRect(-66, 84, 132, 96, 18), '#d39550', sh(dark * 66, 180, 0, 110, '#6a3448', 0.85), sh(warm * 70, 84, 0, 120, '#ffe9b8', 0.85));
    form(c, (q) => q.roundRect(-6, 104, 12, 54, 5), '#2a1838');
  });
}
/** turned = 0..1 how far the wave of turning has gone through the row · drift 0..1 slow camera · window = 0..1 how bright yours is */
export function telescopes(ctx, t, { turned = 1, drift = 0, cam = [960, 540, 1], lit = 1 } = {}) {
  const [k, ...middle] = seenFrom(drift, cam);
  placed(ctx, [960, 540], cam[2] * k, middle, (q) => {
    const V = home.homeValley(VALLEY);
    V.back(q, t);
    halo(q, 1180, 470, 1250, '#ff9f6a', 0.5, { flat: 0.45, grain: 0.35 });
    halo(q, YOUR_WINDOW[0], YOUR_WINDOW[1] + 10, 420, '#ffd27a', (0.6 + 0.06 * Math.sin(t * 2)) * lit, { grain: 0.4 });
    V.front(q, t);
    halo(q, 960, 1000, 1250, '#7a66d8', 0.3, { flat: 0.4, grain: 0.4 }); // the last daylight lies on the meadow
    form(q, [[-60, 1010], [700, 950], [1200, 950], [1990, 1000], [1990, 1160], [-60, 1160]], null, sh(1200, 930, 1200, 1100, '#5a4a9e', 0.7));
    const eyes = SCOPES.map(([x, foot, h, to, late]) => {
      const u = clamp((turned * 1.6 - late * 0.6) / 1);
      const y = foot - 0.79 * h;
      return { x, foot, h, to, u, y, tilt: Math.atan2(YOUR_WINDOW[1] - y, Math.abs(YOUR_WINDOW[0] - x)) };
    });
    for (const { x, y, h, to, u, tilt } of eyes) { // what each of them sees
      const a = s2(lin(0.72, 1, u));
      if (a <= 0) continue;
      const [fx, fy, r] = [x + to * 0.238 * h * Math.cos(tilt), y + 0.238 * h * Math.sin(tilt), 0.1 * h];
      const goal = YOUR_WINDOW;
      const v = Math.min(1, 2 * a); // the light runs out softly, it has no front edge
      form(q, [[fx, fy - r], pointBetween([fx, fy - r], [goal[0], goal[1] - 12], v), pointBetween([fx, fy + r], [goal[0], goal[1] + 12], v), [fx, fy + r]], null, sh(fx, fy, mix(fx, goal[0], 2 * a), mix(fy, goal[1], 2 * a), '#ffd98a', 0.5));
    }
    for (const { x, foot, h, to, u, tilt } of eyes) coinScope(q, x, foot, h, to, u, tilt, t);
  });
  finish(ctx, t, 0.2);
}
/** The round picture in the eyepiece, close: [x, y, r] */
export const LOOK_IN = [860, 372, 318];
const livingRoom = () => still('living room far away', (c) => {
  c.drawImage(plate(700, 700, (x, y) => 0.25 + 0.4 * lin(700, 0, y), [[0, '#1c1a5a'], [0.6, '#5a3f88'], [1, '#c97a78']], { grain: 0.3, seed: 671 }), 0, 0);
  form(c, (q) => q.rect(0, 0, 700, 700), '#26307c', sh(700, 0, 200, 0, '#6a4a92', 0.7));
  for (let y = 0; y < 700; y += 46) form(c, (q) => q.rect(0, y, 700, 3), rgba('#0f1650', 0.6));
  form(c, (q) => q.roundRect(108, 128, 484, 424, 10), '#d5cdf0', sh(108, 0, 260, 0, '#6f7fd8', 0.8));
  form(c, (q) => q.rect(132, 152, 436, 376), '#ffca72', orb(380, 260, 330, '#fff6d0', 1), sh(0, 528, 0, 400, '#c97a4a', 0.7));
  // your lamp, your sofa, a picture, the cat on the back of the sofa
  form(c, [[452, 214], [520, 214], [548, 292], [424, 292]], '#fffbe2', sh(424, 0, 470, 0, '#ffd36b', 0.7));
  form(c, (q) => q.rect(482, 292, 8, 160), '#8a4a2c');
  form(c, (q) => q.rect(190, 196, 88, 70), '#7a4a6a', sh(190, 0, 250, 0, '#4a2a58', 0.7));
  form(c, (q) => q.rect(200, 206, 68, 50), '#a8d0c0');
  form(c, (q) => { q.roundRect(170, 380, 300, 90, 26); q.roundRect(152, 420, 336, 108, 24); }, '#3f8f94', sh(152, 0, 330, 0, '#1f4a6a', 0.7), sh(490, 0, 380, 0, '#c8fbe6', 0.6));
}, 700, 700, 1.2);
/** coin 0..1 = on its way into the slot, 1 = gone · clack = seconds since · curtain 0..1 closed */
export function coinSlot(ctx, t, { coin: way = 0, clack = -1, cam = [0, 0, 1] } = {}) {
  const jolt = clack < 0 ? 0 : 9 * Math.exp(-9 * clack) * Math.sin(60 * clack);
  placed(ctx, [960 + cam[0], 540 + cam[1] + jolt], cam[2], [960, 540], (q) => {
    q.drawImage(scopeBody(), 0, 0);
    const [x, y, r] = LOOK_IN;
    framed(q, (c) => c.arc(x, y, r, 0, 7), (c) => {
      const open = 1;
      scaled(c, x, y, (r / 330) * (1 + 0.05 * Math.sin(t * 0.7)), (z) => {
        z.drawImage(livingRoom(), -350, -350 + 4 * Math.sin(t * 1.1), 700, 700);
        home.cat(z, -120 + 26, 32, 96, { t, look: undefined, l: '#ffe7b0' });
        // you walk past in your own light
        const u = (t * 0.16) % 1;
        framed(z, [[-216, -196], [216, -196], [216, 178], [-216, 178]], (k) => personS(k, mix(300, -300, u), 250, 330, { t, ...WHO.you, flip: true, ph: u * 9, amp: 1, l: 1, r: 0.6, shade: 0.5 }));
        for (const side of [-1, 1]) form(z, (k) => { k.moveTo(side * 232, -214); k.lineTo(side * (232 - 86 * open), -214); k.quadraticCurveTo(side * (170 + 10 * Math.sin(t * 1.4)), 0, side * 196, 190); k.lineTo(side * 232, 190); k.closePath(); }, '#7a5cb8', sh(side * 236, 0, side * 170, 0, '#3a2a78', 0.8));
      });
      form(c, (z) => { z.rect(x - r - 5, y - r - 5, 2 * r + 10, 2 * r + 10); z.moveTo(x + r - 46, y); z.arc(x, y, r - 46, 0, -2 * Math.PI, true); z.closePath(); }, null, // a ring: without moveTo a dark wedge lies across the window
        (z) => { z.fillStyle = rgba('#070b2e', 0.3); z.fillRect(x - r, y - r, 2 * r, 2 * r); });
    });
    q.save(); q.strokeStyle = '#0a0f3c'; q.lineWidth = 16; q.beginPath(); q.arc(x, y, r, 0, 7); q.stroke(); q.restore();
    halo(q, x, y, r * 1.7, '#ffd27a', 0.2, { grain: 0.4 });
    // the coin, in the fingers of somebody who would love to see it
    const goal = [1360, 806];
    const away = clack < 0 ? 0 : s2(lin(0.02, 0.5, clack));
    if (way > 0 && away < 1) {
      const near = s2(lin(0, 0.55, way)) - 1.05 * away;
      const [cx, cy] = [mix(1980, goal[0] + 26, near), mix(1010, goal[1], near)];
      const into = s2(lin(0.6, 1, way));
      const o = { look: { skin: WHO.brian.look.skin, coat: ['#6f7fd8', '#dfe6ff', '#2c3a86'] }, side: 'right', pose: POSE.pinch, yaw: 150, roll: -62, l: 0.2, r: 1, shade: 0.75, elbow: [cx + 900, cy + 520] };
      const pinch = handAt(cx, cy, 360, o);
      const tip = [(pinch.index[0] + pinch.thumb[0]) / 2, (pinch.index[1] + pinch.thumb[1]) / 2];
      const [dx, dy] = [cx - tip[0] + 74 * (1 - into), cy - tip[1]];
      within(q, [[goal[0] - 2, 0], [2200, 0], [2200, H + 60], [goal[0] - 2, H + 60]], (c) => { if (away <= 0) form(c, (z) => z.ellipse(cx - 62 * into - 6, cy, 60, 74, 0.1, 0, 7), '#f0b84c', sh(cx - 70, 0, cx + 10, 0, '#8a4f2c', 0.8), orb(cx + 4, cy - 26, 60, '#fff3c0', 0.95)); });
      hand(q, cx + dx, cy + dy, 360, o);
    }
    if (clack >= 0 && clack < 0.6) for (let i = 0; i < 7; i++) { const a = -2.6 + i * 0.36; const d = 60 + 190 * xo(clack / 0.6); form(q, (c) => blob(c, limb([[goal[0] + d * Math.cos(a), goal[1] + d * Math.sin(a)], [goal[0] + (d + 44) * Math.cos(a), goal[1] + (d + 44) * Math.sin(a)]], [6 * (1 - clack / 0.6), 3 * (1 - clack / 0.6)], 6)), '#ffe3a0'); }
  });
  finish(ctx, t, 0.3);
}
const scopeBody = () => still('scope body', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.2 + 0.7 * lin(500, W, x) * lin(H, 100, y), [[0, '#141a5a'], [0.45, '#4a3f96'], [0.8, '#d98a78'], [1, '#ffd08a']], { grain: 0.32, seed: 672 }), 0, 0);
  form(c, (q) => { q.moveTo(180, H + 20); q.lineTo(230, 200); q.quadraticCurveTo(250, -60, 560, -60); q.lineTo(1330, -60); q.quadraticCurveTo(1600, -40, 1620, 220); q.lineTo(1680, H + 20); q.closePath(); }, '#3d55b8', sh(180, 0, 820, 0, '#111b5c', 0.92), sh(1690, 0, 1180, 0, '#ffb98a', 0.8), sh(0, H, 0, 700, '#111b5c', 0.7));
  const [x, y, r] = LOOK_IN;
  form(c, (q) => q.arc(x, y, r + 78, 0, 7), '#7a90ee', orb(x + 130, y - 160, 330, '#ffe2b0', 0.9), sh(x - 400, y + 200, x, y, '#1b2a7c', 0.9));
  form(c, (q) => q.arc(x, y, r + 34, 0, 7), '#141f68', sh(x + 340, y + 300, x, y, '#5f7be0', 0.6));
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.2; form(c, (q) => q.arc(x + (r + 57) * Math.cos(a), y + (r + 57) * Math.sin(a), 9, 0, 7), '#2a3c94'); }
  // the slot
  form(c, (q) => q.roundRect(1236, 636, 262, 330, 34), '#c98a4c', sh(1236, 0, 1400, 0, '#6a3a3c', 0.8), sh(1500, 636, 1360, 760, '#ffe8b8', 0.95));
  form(c, (q) => q.roundRect(1256, 656, 222, 290, 22), '#d99a55', sh(1256, 946, 1370, 800, '#8a4f3c', 0.7));
  form(c, (q) => q.roundRect(1350, 716, 20, 180, 9), '#1c0f2c');
  form(c, (q) => q.roundRect(1370, 716, 7, 180, 4), '#fff0c8');
  type(c, '1 COIN', 1367, 700, { size: 38, font: 'sans', weight: 800, sp: 3, color: '#3a1f2c', align: 'center' });
}, W, H);

// ── 2.68: your door exactly from above ──
/** Your cat in the dark hall: the same fur, lighter, or one sees only a blob */
const NIGHT_CAT = { dark: '#28327e', base: '#525eb4', lit: '#b4bdf4', bib: '#f4f2fb', bibDark: '#a5a6d6', eye: P.g1 };
/** The door as a circle on the screen: hinge and length, [x, y, r] */
export const DOOR_CIRCLE = [1319, 531, 718];
/** Outside is up, your hall is down (the camera of home_door_views stands on its head). open −1..1: 1 = into the hall · inward, outward 0..1 = golden quarter circles */
export function bothWays(ctx, t, { open = 0, inward = 0, outward = 0, cat = true } = {}) {
  ctx.save();
  ctx.translate(W, H);
  ctx.scale(-1, -1);
  const D = home.doorAbove({ view: 'swing', open, inward, outward, light: 'dawn' });
  D.back(ctx, t);
  D.front(ctx, t);
  ctx.restore();
  if (cat) onItsPage(ctx, (q) => home.cat(q, 330, 836, 290, { pose: 'above', t, look: NIGHT_CAT, l: '#c3ccff', r: '#ffe0a0' }));
  finish(ctx, t, 0.16);
}

// ── 2.69: what leaves with the robot ──
/** The bright field of the door, the picture before the ad break: x0, y0, x1, y1 */
export const LAST_DOOR = [620, 40, 1300, 870];
const morningOut = () => still('morning outside', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.45 + 0.55 * Math.exp(-(((x - 1000) / 460) ** 2) - ((y - 520) / 330) ** 2), [[0, '#f0b46a'], [0.4, '#ffdc94'], [0.75, '#fff3c8'], [1, '#fffbe2']], { grain: 0.24, seed: 691 }), 0, 0);
  form(c, (q) => { q.moveTo(500, 640); q.quadraticCurveTo(760, 560, 980, 610); q.quadraticCurveTo(1160, 640, 1400, 570); q.lineTo(1400, 900); q.lineTo(500, 900); q.closePath(); }, '#e0b48a', sh(0, 560, 0, 720, '#fff0c0', 0.85));
  form(c, (q) => { q.moveTo(500, 720); q.quadraticCurveTo(700, 670, 960, 700); q.quadraticCurveTo(1200, 720, 1400, 680); q.lineTo(1400, 900); q.lineTo(500, 900); q.closePath(); }, '#c99a94', sh(0, 680, 0, 800, '#ffe2ae', 0.8));
  form(c, [[930, 704], [1010, 704], [1330, 900], [600, 900]], '#ffe6b0', sh(600, 0, 860, 0, '#e8b48a', 0.7));
});
const darkHall = () => still('dark hall', (c) => {
  const [x0, y0, x1, y1] = LAST_DOOR;
  c.save();
  c.beginPath();
  c.rect(-10, -10, W + 20, H + 20);
  c.rect(x0, y0, x1 - x0, y1 - y0);
  c.clip('evenodd');
  c.drawImage(plate(W, H, (x, y) => 0.1 + 0.62 * Math.exp(-Math.max(0, Math.max(x0 - x, x - x1)) / 280) * (y < y1 ? 1 : 0.8), [[0, '#0a1146'], [0.35, '#1c2f86'], [0.6, '#4a4a9e'], [0.8, '#b0788a'], [1, '#ffcf8e']], { grain: 0.36, seed: 692 }), 0, 0);
  for (let i = 0; i < 9; i++) for (const side of [-1, 1]) { const x = side < 0 ? x0 - 60 - i * 78 : x1 + 60 + i * 78; form(c, (q) => q.rect(x, 0, 3, 700), rgba('#070b2e', 0.35)); }
  // the floor with the light of the door
  form(c, [[-20, 872], [W + 20, 872], [W + 20, H + 20], [-20, H + 20]], '#16247a', sh(0, H, 0, 900, '#070b2e', 0.8));
  form(c, [[x0, 872], [x1, 872], [x1 + 330, H + 20], [x0 - 330, H + 20]], '#e0a868', orb(960, 860, 640, '#fff0c0', 1));
  for (let i = -9; i <= 9; i++) form(c, [[960 + i * 74, 872], [963 + i * 74, 872], [966 + i * 118, H + 20], [960 + i * 118, H + 20]], rgba('#2a1c4a', 0.4));
  // the frame, and the open leaf at the right
  form(c, (q) => { q.rect(x0 - 40, y0 - 40, 40, y1 - y0 + 42); q.rect(x1, y0 - 40, 40, y1 - y0 + 42); q.rect(x0 - 40, y0 - 40, x1 - x0 + 80, 40); }, '#5a62b8', sh(x0 - 40, 0, x0, 0, '#1c2f86', 0.8), sh(0, y0 - 40, 0, y0, '#1c2f86', 0.6));
  form(c, (q) => { q.rect(x0 - 7, y0 - 7, 7, y1 - y0 + 9); q.rect(x1, y0 - 7, 7, y1 - y0 + 9); q.rect(x0, y0 - 7, x1 - x0, 7); }, '#fff0c0');
  form(c, [[x1 + 34, 6], [x1 + 250, -80], [x1 + 250, 1010], [x1 + 34, 876]], '#1f45a8', sh(x1 + 260, 0, x1 + 90, 0, '#0b1656', 0.9), sh(x1 + 34, 0, x1 + 66, 0, '#ffd79a', 0.85));
  for (const [v0, v1] of [[0.07, 0.44], [0.52, 0.93]]) { const at = (u, v) => [mix(x1 + 34, x1 + 250, u), mix(mix(6, -80, u), mix(876, 1010, u), v)]; form(c, [at(0.2, v0), at(0.82, v0), at(0.82, v1), at(0.2, v1)], rgba('#0c1850', 0.6), sh(at(0.2, v0)[0], 0, at(0.4, v0)[0], 0, '#7f9bff', 0.5)); }
  // your jacket is not there, you are not to be seen: hooks, umbrella
  form(c, (q) => q.roundRect(250, 470, 190, 16, 8), '#3a4aa4', sh(440, 0, 300, 0, '#ffcf8e', 0.7));
  c.restore();
});
/** Your home in his shape, in his units (1000 = his height, 0, 0 = between his feet): the lamp in your hall, the room behind the telescope, your wallpaper. His socks stay his own */
const IN_HIM = { w: 640, h: 900, x: 320, y: 1040 };
const homeInHim = () => still('home in him', (c) => {
  flat.wallpaper(c, 'flowers', { w: IN_HIM.w, h: IN_HIM.h, size: 0.46, name: 's2b in him', light: () => 0.74 });
  form(c, (q) => q.rect(0, 0, IN_HIM.w, IN_HIM.h), rgba('#3a2c86', 0.3)); // he stands against the light: the window in his back is the brightest of him
  c.translate(IN_HIM.x, IN_HIM.y);
  form(c, (q) => q.rect(-160, -1040, 320, 238), '#3a2f86', sh(-160, 0, 40, 0, '#1b1658', 0.7));
  halo(c, 0, -900, 170, '#ffd27a', 1, { op: 'source-over', flat: 0.5, grain: 0.5 });
  form(c, (q) => q.rect(-3, -1040, 6, 96), '#2a1c4a');
  form(c, [[-34, -950], [34, -950], [62, -884], [-62, -884]], '#fffbe2', sh(-70, 0, 0, 0, '#ffcf6a', 0.8));
  c.save();
  c.beginPath();
  c.rect(-240, -802, 480, 372);
  c.clip();
  c.drawImage(livingRoom(), -218, -838, 436, 436);
  c.restore();
}, IN_HIM.w, IN_HIM.h, 1.2);
/** For his arms: the checks of your blanket (side -1) and the tiles of your bath (side 1) */
const SLEEVE = [456, 684];
const sleeve = (side) => still(`sleeve ${side}`, (c) => {
  for (let i = 0; i < 12; i++) for (let j = 0; j < 18; j++) form(c, (q) => q.rect(i * 38, j * 38, 38, 38), side < 0 ? ['#eadfc6', '#8fc0a0', '#2f8f7e'][(i % 2) + (j % 2)] : (i + j) % 2 ? '#5f8df0' : '#dfe9ff');
  form(c, (q) => q.rect(0, 0, ...SLEEVE), rgba('#3a2c86', 0.2), sh(side < 0 ? 380 : 76, 0, side < 0 ? 160 : 296, 0, '#2a1c6a', 0.4));
}, ...SLEEVE, 1.2);
/** Him from behind with your home in him. shows 0..1 = it spreads from the middle of his back over all of him · walk = seconds you have walked about in it */
function himWithHome(ctx, t, x, y, h, shows, walk, pose) {
  const him = (c) => giant(c, x, y, h, pose);
  if (shows <= 0) return onItsPage(ctx, him);
  // Every limb takes its own cloth, so a pattern ends where the limb ends
  const wears = (only, draw) => onItsPage(ctx, (c) => {
    giant(c, x, y, h, { ...pose, only });
    c.save();
    c.globalCompositeOperation = 'source-atop';
    c.beginPath();
    c.arc(x, y - 0.62 * h, 0.72 * h * s2(shows) + 1, 0, 7);
    c.clip();
    scaled(c, x, y, h / 1000, draw);
    c.restore();
  });
  wears(['legs', 'torso', 'head'], (q) => {
    q.drawImage(homeInHim(), -IN_HIM.x, -IN_HIM.y, IN_HIM.w, IN_HIM.h);
    framed(q, [[-136, -743], [135, -743], [135, -509], [-136, -509]], (z) => {
      home.cat(z, -66, -600, 62, { t, l: '#ffe7b0' });
      personS(z, 116 - 84 * walk, -462, 208, { t, ...WHO.you, flip: true, ph: (84 * walk) / 125, amp: 1, l: 1, r: 0.6, shade: 0.5 });
    });
  });
  // from behind his left arm is at the right of the picture
  for (const side of [-1, 1]) wears([side < 0 ? 'right' : 'left'], (q) => q.drawImage(sleeve(side), side < 0 ? -SLEEVE[0] - 60 : 60, -860, ...SLEEVE));
  asPicture(ctx, [0, 0, W, H], 0.3 * s2(shows), him); // his joints and edges stay: it is still him
}
/** gone 0..1 = how far he has walked away from your door · mine 0..1 = your home shows in him, walk = seconds you walk about in it */
export function outWithHim(ctx, t, { gone = 0, mine = 1, walk = 0, him = true } = {}) {
  const [x0, y0, x1, y1] = LAST_DOOR;
  const near = 1 / (1 + 0.62 * gone);
  const [x, y, h] = [mix(966, 950, near), 664 + 194 * near, 812 * near];
  within(ctx, [[x0, y0], [x1, y0], [x1, y1 + 4], [x0, y1 + 4]], (c) => {
    c.drawImage(morningOut(), 0, 0);
    if (!him) return;
    form(c, [[x - 0.13 * h, y - 6], [x + 0.13 * h, y - 6], [x + 0.13 * h + 120 * near, y1 + 40], [x - 0.13 * h - 150 * near, y1 + 40]], rgba('#8a5a68', 0.6));
    himWithHome(c, t, x, y, h, mine, walk, { t, yaw: 180, ph: 4.2 * gone, amp: 1, chest: null, eyes: 0, ground: 0, l: 0.9, r: 0.9, light: '#fff0c0', shade: 0.55, shell: { dark: '#1a2468', base: '#4a55a4', lit: '#aeb4e6', joint: '#0f1650', visor: '#0b1030' }, right: ARM.down, left: ARM.down });
  });
  ctx.drawImage(darkHall(), 0, 0);
  if (him) form(ctx, [[x - 0.2 * h, 874], [x + 0.2 * h, 874], [x + 0.36 * h, H + 60], [x - 0.4 * h, H + 60]], rgba('#4a2c58', 0.55));
  halo(ctx, 960, 480, 780, '#ffe2a0', 0.2, { grain: 0.35 });
  finish(ctx, t, 0.36);
}
