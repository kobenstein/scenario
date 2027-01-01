// Part 4b, 4.48 to 4.82: Aya in Tokyo, the eyes that light up, the one who said hello, and Henry with the little girl in his family.
import { art, bk, blob, canvas, clamp, dress, flatLook, form, H, halo, limb, lin, memo, mix, mixHex, orb, P, personF, personS, plate, prng, q4, rgba, s2, scaled, sh, soft, spline, stage, trace, type, unit, W, widthOf, withUnit, words } from '../../../../bausatz/index.mjs';
import { hull } from '../../../../bausatz/hands-shape.mjs';
import { hand, POSE } from './hands.mjs';
import { betweenViews, HENRY, henryRoom } from './henry.mjs';
import { frontDoor } from './home_door.mjs';
import { page } from './home_stage.mjs';
import { WHO } from './look.mjs';
import { CHILD_TOWEL, childHood } from './s2a_parts.mjs';
import { box, faded, placed, rr, within } from './s4a_parts.mjs';
import { giant, giantAt, pole, poleAt, thread } from './robot.mjs';
import { nameTag } from './s1a_parts.mjs';
import { LITTLE, little, littleAt, twoEyes } from './tokyo.mjs';

// ── things that other parts use as well: the little girl, her three soft toys, her ball ──────────────────────────────
const RAD = Math.PI / 180;
const flatten = (colours, flat) => (flat ? colours.map(() => flat) : colours);
const EAR = ['#fbdcc4', '#fff6e4', '#c58aa8'];
/** What she wears when it is time to go (5.01 to 5.04): the purple cloth of the clip round her shoulders, a small satchel on her back. Base, lit, dark */
export const CLOAK = ['#6f2a80', '#c474cc', '#36114e'];
export const SATCHEL = ['#2f8f8a', '#a6e6cc', '#124a58'];
/** An ear of the towel, its foot at (x, y) */
function hoodEar(c, x, y, size, lean, flat, light) {
  const [base, lit, dark] = flatten(CHILD_TOWEL, flat);
  const at = (points) => points.map(([u, v]) => { const [co, si] = [Math.cos(lean), Math.sin(lean)]; return [x + size * (u * co - v * si), y + size * (u * si + v * co)]; });
  form(c, (q) => blob(q, at([[-0.36, 0.12], [-0.42, -0.45], [-0.16, -0.94], [0.2, -0.92], [0.42, -0.42], [0.36, 0.12]])), base, !flat && sh(x - 0.5 * size, y - 0.6 * size, x + 0.1 * size, y - 0.4 * size, lit, 0.9 * light), !flat && sh(x + 0.5 * size, y, x + 0.05 * size, y - 0.3 * size, dark, 0.75));
  if (!flat) form(c, (q) => blob(q, at([[-0.18, 0.06], [-0.23, -0.4], [-0.07, -0.72], [0.12, -0.7], [0.24, -0.36], [0.18, 0.06]])), EAR[0], sh(x, y + 0.1 * size, x, y - 0.45 * size, EAR[2], 0.8), sh(x - 0.2 * size, y - 0.7 * size, x + 0.1 * size, y - 0.4 * size, EAR[1], 0.7));
}

/** How the poses differ, in her units (1000 = her height with the hood on): how far her body sinks, how her legs lie */
const GIRL = {
  stand: { drop: 0, sits: 0 }, hold: { drop: 0, sits: 0 }, sit: { drop: 200, sits: 1 }, push: { drop: 200, sits: 1 }, hide: { drop: 200, sits: 1 },
};
/**
 * The little girl in lilac, a toddler: big head, short legs. girl(ctx, x, y, h, options): x, y = the floor under her, h = her height standing, to the top of the hood.
 *
 * pose  'stand' · 'sit' on the floor, legs towards us · 'push' = sits and gives the ball a push, both hands on `reach` · 'hold' = stands, both arms round something in front of her, or one hand at `reach`
 *       'hide' = crouches under the towel, only her face looks out (hood is 1 then)
 * yaw   0 faces us · 90 from the side, looking right, −90 left · 180 from behind. In between it shows the nearest of these views, her head follows the rest
 * turning  true = she is in the middle of a turn (yaw −90..90): between the views her legs, ears and towel come round with her, so that nothing jumps where one view takes over from the other
 * reach [x, y] in px of the picture: where her hands go ('push': both, 'stand' and 'hold': the one on that side). A number 0..1 for 'push' = how far her arms are stretched out
 * lean  units her upper body goes further forward, only from the side
 * hood  0..1: the towel with the ears. 0 = none, on the way it slides up over her head. nod, turn −1..1 her head · ph, amp = she walks (one cycle = .32 h)
 * l, r 0..1 light from the left and right, shade 0..1, flat = a colour, only her silhouette · leaves = true: with cloth and satchel, see CLOAK
 * face = true: eyes, cheeks and a smile as in the close picture of 5.01
 */
export function girl(ctx, x, y, h, { pose = 'stand', yaw = 0, reach = null, hood = 1, t = 0, l = 0.8, r = 0.3, shade = 0.6, flat = null, nod = 0, turn = 0, lean = 0, ph = 0, amp = 0, turning = false, leaves = false, face = false } = {}) {
  const way = GIRL[pose];
  if (!way) throw new Error(`the girl has no pose '${pose}', only ${Object.keys(GIRL).join(', ')}`);
  const facing = ((((yaw + 180) % 360) + 360) % 360) - 180;
  const side = Math.abs(facing) > 45 && Math.abs(facing) < 135;
  const back = Math.abs(facing) >= 135;
  const mirrored = side && facing < 0;
  const goal = Array.isArray(reach) ? [((reach[0] - x) / h) * 1000 * (mirrored ? -1 : 1), ((reach[1] - y) / h) * 1000] : null;
  const { look } = WHO.granddaughter;
  const colours = { coat: flatten(look.coat, flat), skin: flatten(look.skin, flat), legs: flatten(['#ece3ee', '#fff8ec', '#9a8cc0'], flat), shoe: flatten(['#4a3a86', '#a58ad6', '#2a1f5c'], flat), hair: flatten(['#a67c49', '#f0d096', '#6a4526'], flat) };
  const [li, ri] = mirrored ? [r, l] : [l, r];
  const lit = (...steps) => (flat ? [] : steps);
  if (pose === 'hide') return underTowel(ctx, x, y, h, { t, l, r, shade, flat, colours, back });
  scaled(ctx, x, y, h / 1000, (c) => {
    const bob = 1.5 * Math.sin(1.9 * t) + (amp ? -14 * amp * Math.abs(Math.sin(2 * Math.PI * ph)) : 0);
    const down = way.drop + bob;
    const step = amp * Math.sin(2 * Math.PI * ph);
    const headTurn = clamp(turn + (side || back ? 0 : facing / 60), -1, 1);
    const parts = { c, colours, lit, li, ri, shade, t, flat, down, step, amp, headTurn, nod, goal, reach, pose, forward: lean, hood: clamp(hood), sits: way.sits, spin: turning && !side ? facing / 45 : 0, legsOut: turning ? Math.sin(Math.abs(facing) * RAD) / Math.sin(80 * RAD) : 1, turning, leaves, face: face && !flat };
    if (side) return void fromSide(parts);
    if (!turning) return void fromFront(parts, back);
    if (way.sits) legsRound(parts, facing * RAD, false);
    c.save();
    c.scale(1 - 0.28 * Math.abs(parts.spin), 1); // seen at an angle she is narrower
    fromFront(parts, back);
    c.restore();
    if (way.sits) legsRound(parts, facing * RAD, true);
  }, 0, mirrored);
  return undefined;
}

/** Her neck, short and in the shadow of her chin. Only without the towel can it be seen */
const neck = ({ c, colours, hood, flat }, from, to) => { if (hood < 1) form(c, limb([from, to], [46, 42], 10), flat ?? mixHex(colours.skin[0], colours.skin[2], 0.55)); };
const HOODED = 0.155; // radius of her head
/** Her eyes at [x, y], the cheeks below them, a hint of a nose and her smile as [from, over, to] */
function herFeatures(c, { skin }, eyes, nose, [from, over, to]) {
  for (const [x, y] of eyes) form(c, (q) => q.ellipse(x + 8 * Math.sign(x - over[0]), y + 42, 32, 25, 0, 0, 7), null, orb(x + 8 * Math.sign(x - over[0]), y + 42, 34, '#f08a78', 0.7));
  for (const [x, y] of eyes) form(c, (q) => q.ellipse(x, y, 13, 19, 0, 0, 7), '#3a2038');
  if (nose) form(c, (q) => q.ellipse(...nose, 12, 9, 0, 0, 7), mixHex(skin[0], skin[2], 0.45));
  c.strokeStyle = '#a0494e';
  c.lineWidth = 9;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(...from);
  c.quadraticCurveTo(...over, ...to);
  c.stroke();
}
/** Cloth, hair, face, ears: what sits on her neck. Origin = middle of her head. back = we see it from behind */
function headOf({ c, colours, lit, li, ri, shade, t, flat, headTurn, hood, face, spin = 0 }, back, layer) {
  const R = HOODED * 1000;
  const [base, clothLit, dark] = flatten(CHILD_TOWEL, flat);
  const up = s2(hood);
  const slide = (1 - up) * 210; // before she has it on, the hood lies on her shoulders
  if (layer === 'behind') {
    if (hood > 0) {
      for (const s of [-1, 1]) hoodEar(c, s * 118 * (1 - 0.34 * Math.abs(spin)), -148 + slide, 152 * (0.35 + 0.65 * up), s * 0.34 + 0.035 * Math.sin(1.9 * t + s) + s * (1 - up) * 1.1, flat, Math.max(li, ri));
      form(c, (q) => blob(q, [[0, -218 + slide], [150, -160 + slide], [206, -20 + 0.6 * slide], [196, 130], [0, 176], [-196, 130], [-206, -20 + 0.6 * slide], [-150, -160 + slide]]), flat ?? mixHex(base, dark, 0.62));
    }
    return;
  }
  const [hair, hairLit, hairDark] = colours.hair;
  if (back) {
    if (up < 0.95) form(c, (q) => blob(q, [[0, -R - 14], [R + 4, -64], [R + 10, 60], [R - 26, 122], [0, 132], [-R + 26, 122], [-R - 10, 60], [-R - 4, -64]]), hair, ...lit(sh(-R - 20, 0, -40, 0, hairLit, li), sh(R + 20, 0, 60, 0, hairLit, ri), sh(0, 160, 0, 20, hairDark, shade)));
    if (hood > 0) {
      form(c, (q) => blob(q, [[0, -218 + slide], [150, -160 + slide], [206, -20 + 0.6 * slide], [212, 150], [120, 190], [0, 200], [-120, 190], [-212, 150], [-206, -20 + 0.6 * slide], [-150, -160 + slide]]), base, ...lit(sh(-250, -80, -20, -20, clothLit, li), sh(250, -80, 60, -20, clothLit, ri), sh(30, 240, -10, 0, dark, shade)));
      if (!flat) for (const u of [-0.5, 0.1, 0.55]) form(c, limb([[u * 60, -120 + slide], [u * 160, 20 + 0.6 * slide], [u * 250, 170]], [1, 5, 9], 12), rgba(dark, 0.4));
    }
    return;
  }
  const gaze = 30 * headTurn + 26 * spin;
  form(c, (q) => blob(q, [[0, -R - 8], [R + 2, -60], [R + 12, 70], [R - 6, 118], [-R + 6, 118], [-R - 12, 70], [-R - 2, -60]]), hair, ...lit(sh(-R - 20, 0, -60, 0, hairLit, li), sh(R + 20, 0, 80, 0, hairLit, ri))); // bob
  form(c, (q) => blob(q, [[gaze, -118], [gaze + 104, -66], [gaze + 112, 30], [gaze + 66, 118], [gaze, 142], [gaze - 66, 118], [gaze - 112, 30], [gaze - 104, -66]]), colours.skin[0], ...lit(sh(-150 + gaze, 60, 30 + gaze, 10, colours.skin[1], 0.95 * li), sh(150 + gaze, 60, 30 + gaze, 10, colours.skin[1], ri), sh(0, -150, 0, -40, colours.skin[2], 0.55 * shade)));
  if (face) herFeatures(c, colours, [[gaze - 52, 16], [gaze + 52, 16]], [gaze + 4, 52], [[gaze - 33, 82], [gaze + 3, 116], [gaze + 38, 80]]);
  form(c, (q) => blob(q, [[gaze - 120, -40], [gaze - 96, -120], [gaze, -164], [gaze + 96, -120], [gaze + 120, -40], [gaze + 84, -52], [gaze + 34, -68], [gaze - 10, -56], [gaze - 60, -62]]), hair, ...lit(sh(-140 + gaze, -120, -20 + gaze, -60, hairLit, 0.8 * li), sh(0, -30, 0, -100, hairDark, 0.5 * shade))); // fringe
  if (hood > 0) { // the rim of the hood, open in front
    const rim = [[0, -226 + slide], [146, -172 + slide], [206, -30 + 0.7 * slide], [196, 118], [128, 176], [104, 138], [136, 60 + 0.3 * slide], [134, -56 + 0.8 * slide], [88, -138 + slide], [0, -166 + slide], [-88, -138 + slide], [-134, -56 + 0.8 * slide], [-136, 60 + 0.3 * slide], [-104, 138], [-128, 176], [-196, 118], [-206, -30 + 0.7 * slide], [-146, -172 + slide]];
    form(c, (q) => blob(q, rim), base, ...lit(sh(-250, -110, -70, -40, clothLit, li), sh(250, -110, 110, -40, clothLit, ri), sh(0, 240, 0, 60, dark, shade), sh(120, -100, 90, -90, dark, 0.4)));
    if (!flat) {
      c.strokeStyle = EAR[0];
      c.lineWidth = 15;
      c.beginPath();
      blob(c, rim.slice(5, 14), { close: false });
      c.stroke();
    }
  }
}

/** She sits on the floor and turns: her legs come round with her, a = the angle (0 = towards us). First the legs, and once the dress is there, the shoes */
function legsRound({ c, colours, lit, li, ri, shade }, a, shoes) {
  const [sin, cos] = [Math.sin(a), Math.cos(a)];
  for (const s of a > 0 ? [-1, 1] : [1, -1]) {
    const [fx, fy] = [252 * sin + s * 62 * cos, -50 + 40 * cos];
    if (!shoes) form(c, limb([[30 * sin + s * 44 * cos, -92], [128 * sin + s * 56 * cos, -108 + 20 * cos], [fx, fy]], [66, 56, 42], 24), colours.legs[0], ...lit(sh(fx - 90, 0, fx - 10, 0, colours.legs[1], li), sh(0, -160, 0, -60, colours.legs[2], 0.6)));
    else form(c, (q) => blob(q, [[fx - 44, fy - 40], [fx - 28, fy - 70], [fx + 28, fy - 70], [fx + 44, fy - 40], [fx + 46, fy + 24], [fx + 22, fy + 46], [fx - 22, fy + 46], [fx - 46, fy + 24]]), colours.shoe[0], ...lit(sh(fx - 60, fy - 60, fx, fy - 10, colours.shoe[1], 0.7 * li), sh(fx + 70, fy - 50, fx + 6, fy, colours.shoe[1], 0.9 * ri), sh(fx, fy + 70, fx, fy, colours.shoe[2], 0.4 + 0.5 * shade)));
  }
}

/** Light on a sleeve, from the edge of it that looks at the light, whatever way the arm goes */
const sleeveLight = (points, li, ri, colour) => { const xs = points.map((q) => q[0]); const ys = points.map((q) => q[1]); const [x0, x1, y0] = [Math.min(...xs) - 56, Math.max(...xs) + 56, Math.min(...ys) - 56]; return [sh(x0 - 26, 0, x0 + 62, 0, colour, li), sh(x1 + 26, 0, x1 - 62, 0, colour, ri), sh(0, y0 - 30, 0, y0 + 52, colour, 0.45 * Math.max(li, ri))]; };

function fromFront(g, back) {
  const { c, colours, lit, li, ri, shade, down, step, goal, reach, pose, sits, nod, headTurn, hood, t, flat, spin } = g;
  const [coat, coatLit, coatDark] = colours.coat;
  const [cloth, clothLit, clothDark] = flatten(CHILD_TOWEL, flat);
  const legs = () => {
    for (const s of [-1, 1]) {
      const forward = s * step;
      const [hip, knee, foot] = sits
        ? [[s * 56, -96], [s * 128, -84], [s * 176, back ? -52 : -30]]
        : [[s * 56, -270 + down], [s * 60, -150 - 22 * Math.max(0, forward)], [s * 62, -44 - 60 * Math.max(0, forward)]];
      form(c, limb([hip, knee, foot], [62, 54, 42], 24), colours.legs[0], ...lit(sh(s * 60 - 70, 0, s * 60 - 14, 0, colours.legs[1], li), sh(s * 60 + 80, 0, s * 60 + 16, 0, colours.legs[2], 0.4 + 0.5 * shade), sh(0, -240 + down, 0, -150 + down, colours.legs[2], 0.7)));
      const [fx, fy] = foot;
      const sole = sits ? [[fx - 46, fy - 70], [fx + 4, fy - 88], [fx + 52, fy - 64], [fx + 56, fy + 4], [fx + 10, fy + 32], [fx - 44, fy + 8]] : [[fx - 50, fy - 8], [fx - 34, fy - 44], [fx + 34, fy - 44], [fx + 50, fy - 8], [fx + 52, fy + 40], [fx, fy + 48], [fx - 52, fy + 40]];
      form(c, (q) => blob(q, sole), colours.shoe[0], ...lit(sh(fx - 60, 0, fx - 6, 0, colours.shoe[1], 0.9 * li), sh(fx + 64, fy + 30, fx + 12, fy, colours.shoe[2], 0.8)));
    }
  };
  if (!(g.turning && sits)) legs(); // otherwise legsRound() draws them
  const top = -610 + down;
  const cape = (behind) => { // the towel over her shoulders
    if (hood <= 0) return;
    const long = mix(180, 400, s2(hood));
    const swing = 7 * Math.sin(1.6 * t) + 10 * step;
    const shape = [[-150, top - 30], [0, top - 60], [150, top - 30], [216, top + 0.4 * long], [246 + swing, top + long], [90 + swing, top + long + 22], [-90 + swing, top + long + 22], [-246 + swing, top + long], [-216, top + 0.4 * long]].map(([u, v]) => [u - 64 * spin, v]); // in a turn it hangs on the side she turns away from
    form(c, (q) => blob(q, shape), behind ? flat ?? mixHex(cloth, clothDark, 0.55) : cloth, ...(behind ? [] : lit(sh(-300, 0, -60, 0, clothLit, li), sh(300, 0, 90, 0, clothLit, ri), sh(20, top + long + 80, 0, top + 0.3 * long, clothDark, shade))));
    if (!behind && !flat) for (const u of [-0.7, -0.15, 0.4, 0.8]) form(c, limb([[u * 130, top + 20], [u * 190, top + 0.5 * long], [u * 230 + swing, top + long]], [1, 6, 12], 12), rgba(clothDark, 0.42));
  };
  if (g.leaves) cloakBehind(g, [[-118, top + 10], [0, top - 20], [118, top + 10], [196, top + 250], [212 + 6 * Math.sin(1.6 * t), top + 400], [0, top + 420], [-212 + 6 * Math.sin(1.6 * t), top + 400], [-196, top + 250]]);
  if (!back) { cape(true); c.save(); c.translate(22 * spin, top - 160 - 10 * nod); headOf(g, false, 'behind'); c.restore(); }
  neck(g, [0, top + 40], [12 * headTurn, top - 70 - 10 * nod]);
  // dress
  const hem = sits ? -36 : -190 + down;
  const dress = [[-96, top + 6], [0, top - 14], [96, top + 6], [138, top + 190], [sits ? 210 : 188, hem - 30], [sits ? 190 : 176, hem], [0, hem + 16], [sits ? -190 : -176, hem], [sits ? -210 : -188, hem - 30], [-138, top + 190]];
  form(c, (q) => blob(q, dress), coat, ...lit(sh(-230, 0, -40, 0, coatLit, li), sh(230, 0, 80, 0, coatLit, ri), sh(60, hem + 70, 20, top + 150, coatDark, 0.35 + 0.55 * shade), sh(0, top - 40, 0, top + 70, coatDark, 0.55)));
  if (!flat) for (const u of [-0.62, 0.05, 0.6]) form(c, limb([[u * 90, top + 210], [u * 150, hem - 20]], [1, 7], 8), rgba(coatDark, 0.4));
  // arms
  const stretched = typeof reach === 'number' ? reach : 1;
  const handsOf = (s) => {
    if (goal && (pose === 'push' || (pose === 'hold' && !Array.isArray(g.reach)))) return [goal[0] + s * 62, goal[1]];
    if (goal && s === (goal[0] < 0 ? -1 : 1)) return goal;
    if (pose === 'push') return [s * 70, mix(top + 240, -70, stretched)];
    if (pose === 'hold') return [s * 60, top + 176];
    if (pose === 'sit') return [s * 150, -96];
    return [s * 178, top + 268 + 8 * s * step];
  };
  const arm = (s) => {
    const shoulder = [s * 104, top + 44];
    let hand = handsOf(s);
    const far = Math.hypot(hand[0] - shoulder[0], hand[1] - shoulder[1]);
    if (far > 330) hand = shoulder.map((v, i) => v + ((hand[i] - v) * 330) / far);
    const slack = Math.sqrt(Math.max(0, 150 ** 2 - (Math.min(far, 299) / 2) ** 2));
    const elbow = [(shoulder[0] + hand[0]) / 2 + s * slack * 0.75, (shoulder[1] + hand[1]) / 2 + slack * 0.5];
    form(c, (q) => q.arc(hand[0], hand[1], 34, 0, 7), colours.skin[0], ...lit(sh(hand[0] - 40, hand[1] - 30, hand[0] + 6, hand[1], colours.skin[1], Math.max(li, ri)), sh(hand[0] + 40, hand[1] + 40, hand[0], hand[1], colours.skin[2], 0.6)));
    const wrist = [mix(hand[0], elbow[0], 0.3), mix(hand[1], elbow[1], 0.3)];
    form(c, limb([shoulder, elbow, wrist], [56, 54, 40], 28), coat, ...lit(...sleeveLight([shoulder, elbow, wrist], li, ri, coatLit), sh(wrist[0], Math.max(wrist[1], elbow[1]) + 70, wrist[0], Math.max(wrist[1], elbow[1]) - 40, coatDark, 0.7 * shade)));
  };
  if (back) {
    if (goal) arm(goal[0] < 0 ? -1 : 1);
    cape(false);
    c.save(); c.translate(0, top - 160 - 10 * nod); c.rotate(0.06 * headTurn); headOf(g, true, 'behind'); headOf(g, true, 'front'); c.restore();
    return;
  }
  if (g.leaves) for (const s of [-1, 1]) form(c, limb([[s * 62, top + 6], [s * 78, top + 90], [s * 104, top + 190]], [15, 17, 14], 14), SATCHEL[0], ...lit(sh(s * 78 - 24, 0, s * 78 + 4, 0, SATCHEL[1], 0.8 * li), sh(0, top + 220, 0, top + 110, SATCHEL[2], 0.7)));
  arm(-1);
  arm(1);
  if (g.leaves) cloakKnot(g, 0, top + 14);
  c.save();
  c.translate(12 * headTurn + 22 * spin, top - 160 - 10 * nod);
  c.rotate(0.05 * headTurn);
  headOf(g, false, 'front');
  c.restore();
}

/** From the side, looking right */
function fromSide(g) {
  const { c, colours, lit, li, ri, shade, down, step, amp, goal, reach, pose, sits, nod, hood, t, flat, legsOut } = g;
  const [coat, coatLit, coatDark] = colours.coat;
  const [cloth, clothLit, clothDark] = flatten(CHILD_TOWEL, flat);
  const top = -610 + down;
  const lean = (pose === 'push' ? 26 : 8 * amp) + g.forward;
  const hem = sits ? -34 : -190 + down;
  const dress = [[lean - 84, top + 10], [lean + 10, top - 14], [lean + 92, top + 40], [lean * 0.6 + 112, top + 180], [sits ? 190 : 150, hem - 26], [sits ? 150 : 140, hem + 6], [-10, hem + 16], [-150, hem], [-156, hem - 40], [-116, top + 180]];
  const leg = (far) => {
    const s = far ? -1 : 1;
    const [hip, knee, foot] = sits ? [[-10, -92], [128 * legsOut, -112 + 14 * s], [252 * legsOut, -50]] : [[0, -270 + down], [18 + 60 * s * step, -160 - 20 * Math.max(0, s * step)], [s * (amp ? 100 * step : 16), -44 - 46 * amp * Math.max(0, s * Math.cos(2 * Math.PI * g.ph || 0))]];
    form(c, limb([hip, knee, foot], [68, 56, 42], 24), flat ?? mixHex(colours.legs[0], colours.legs[2], far ? 0.5 : 0), ...lit(sh(foot[0] - 90, 0, foot[0] - 10, 0, colours.legs[1], li), sh(0, -200 + down, 0, -120 + down, colours.legs[2], 0.6)));
    const [fx, fy] = foot;
    form(c, (q) => blob(q, sits ? [[fx - 20, fy - 60], [fx + 30, fy - 74], [fx + 62, fy - 40], [fx + 54, fy + 44], [fx - 6, fy + 48], [fx - 30, fy + 10]] : [[fx - 44, fy - 34], [fx + 10, fy - 44], [fx + 74, fy + 2], [fx + 86, fy + 34], [fx + 30, fy + 46], [fx - 42, fy + 44]]), colours.shoe[0], ...lit(sh(fx - 60, fy - 60, fx + 10, fy, colours.shoe[1], 0.9 * li), sh(fx + 80, fy + 50, fx + 10, fy, colours.shoe[2], 0.8)));
  };
  const head = [lean + 16, top - 160 - 10 * nod];
  const arm = (far) => {
    const shoulder = [lean + 6, top + 56];
    let hand = goal ? [goal[0], goal[1] + (far ? -16 : 16)] : pose === 'push' ? [mix(150, 300, typeof reach === 'number' ? reach : 1), mix(top + 220, top + 250, 0.5)] : pose === 'hold' ? [170, top + 170] : pose === 'sit' ? [90, -110] : [40 - (far ? -1 : 1) * 70 * step, top + 270];
    const long = Math.hypot(hand[0] - shoulder[0], hand[1] - shoulder[1]);
    if (long > 340) hand = shoulder.map((v, i) => v + ((hand[i] - v) * 340) / long);
    const slack = Math.sqrt(Math.max(0, 152 ** 2 - (Math.min(long, 303) / 2) ** 2));
    const elbow = [(shoulder[0] + hand[0]) / 2 - slack * 0.45, (shoulder[1] + hand[1]) / 2 + slack * 0.8];
    const [a, b, d] = far && !flat ? [mixHex(coat, coatDark, 0.55), coatLit, coatDark] : colours.coat;
    const wrist = [mix(hand[0], elbow[0], 0.45), mix(hand[1], elbow[1], 0.45)];
    const way = Math.atan2(hand[1] - wrist[1], hand[0] - wrist[0]);
    const from = ([u, v], turn, far1) => [u + far1 * Math.cos(way + turn), v + far1 * Math.sin(way + turn)];
    if (!far && !flat) within(c, (q) => blob(q, dress), (q) => form(q, limb([shoulder, elbow, wrist].map(([u, v]) => [u - 15, v + 13]), [60, 57, 42], 28), rgba(coatDark, 0.45 * shade))); // what her arm throws on the dress
    const tone = flat ?? mixHex(colours.skin[0], colours.skin[2], far ? 0.35 : 0);
    const skin = lit(sh(hand[0] + 50, hand[1] - 40, hand[0], hand[1], colours.skin[1], (far ? 0.3 : 0.9) * Math.max(li, ri)), sh(hand[0] - 20, hand[1] + 46, hand[0], hand[1] + 4, colours.skin[2], 0.55 * shade));
    form(c, limb([from(hand, -0.9, 16), from(hand, -0.75, 46)], [13, 10], 8), tone, ...skin); // thumb
    form(c, limb([wrist, hand, from(hand, 0, 24)], [24, 30, 22], 14), tone, ...skin);
    form(c, limb([shoulder, elbow, wrist], [58, 54, 37], 28), a, ...lit(...sleeveLight([shoulder, elbow, hand], far ? 0.2 * li : li, far ? 0.2 * ri : ri, b), sh(0, Math.max(elbow[1], hand[1]) + 70, 0, Math.max(elbow[1], hand[1]) - 40, d, 0.7)));
  };
  leg(true);
  arm(true);
  if (hood > 0) for (const [ex, lag] of [[62, 0.24], [-34, -0.1]]) hoodEar(c, head[0] + ex - 20, head[1] - 150, 150, lag + 0.035 * Math.sin(1.9 * t + ex), flat, li);
  leg(false);
  neck(g, [lean + 10, top + 40], [head[0] - 2, head[1] + 90]);
  form(c, (q) => blob(q, dress), coat, ...lit(sh(-190, 0, -20, 0, coatLit, li), sh(190, 0, 90, 0, coatLit, ri), sh(60, hem + 60, 10, top + 160, coatDark, 0.35 + 0.55 * shade), sh(0, top - 40, 0, top + 60, coatDark, 0.5)));
  if (g.leaves) { // the cloth flies out behind her when she runs, the satchel hops on her back
    const fly = 0.5 * clamp(amp / 1.6);
    const flap = (late, far) => far * fly * 62 * Math.sin(2 * Math.PI * (g.ph ?? 0) * 2 + late);
    const at = (u, v, late) => [lean - 20 - u * mix(0.62, 1.15, 2 * fly), top + 10 + v * mix(1, 0.42, 2 * fly) + flap(late, u / 300)];
    cloakBehind(g, [[lean + 20, top - 6], [lean + 30, top + 40], at(40, 190, 0), at(70, 380, 0.4), at(200, 420, 0.9), at(330, 400, 1.5), at(280, 230, 1.9), at(150, 90, 2.4)]);
    c.save();
    c.translate(lean - 92, top + 158 + 9 * Math.sin(4 * Math.PI * (g.ph ?? 0) + 0.8) * amp);
    c.rotate(0.06 * amp);
    form(c, (q) => blob(q, [[-52, -128], [30, -134], [66, -90], [72, 60], [40, 122], [-50, 118], [-98, 74], [-104, -50]]), SATCHEL[0], ...lit(sh(-150, -60, -30, -20, SATCHEL[1], li), sh(120, -60, 50, -20, SATCHEL[1], 0.6 * ri), sh(0, 190, -10, 20, SATCHEL[2], 0.5 + 0.4 * shade)));
    form(c, (q) => blob(q, [[-98, 22], [-20, 8], [56, 24], [50, 92], [-44, 98], [-90, 66]]), flat ?? mixHex(SATCHEL[0], SATCHEL[1], 0.22), ...lit(sh(0, 140, -10, 50, SATCHEL[2], 0.6)));
    c.restore();
  }
  // head: hair, face with a small nose, fringe
  const [hx, hy] = head;
  c.save();
  c.translate(hx, hy);
  c.rotate(-0.16 * nod + (pose === 'push' ? 0.1 : 0));
  const [hair, hairLit, hairDark] = colours.hair;
  form(c, (q) => blob(q, [[20, -128], [96, -92], [122, -20], [140, 22], [128, 44], [118, 92], [66, 138], [-10, 134], [-70, 80], [-80, -40]]), colours.skin[0], ...lit(sh(170, 30, 60, 10, colours.skin[1], 0.9 * ri), sh(-90, 60, 20, 30, colours.skin[2], 0.5 * shade), sh(60, 160, 40, 80, colours.skin[2], 0.6 * shade)));
  if (g.face) herFeatures(c, colours, [[84, 4]], null, [[122, 62], [106, 84], [84, 66]]);
  form(c, (q) => blob(q, [[-20, -168], [70, -146], [116, -84], [104, -44], [60, -66], [26, -30], [34, 40], [10, 116], [-96, 122], [-158, 60], [-166, -40], [-112, -134]]), hair, ...lit(sh(-190, -60, -60, -20, hairLit, li), sh(20, 140, -20, 30, hairDark, shade)));
  c.restore();
  if (hood > 0) { // the cloth from her forehead over her back
    const swing = 8 * Math.sin(1.6 * t) - 26 * amp;
    const low = top + mix(160, 380, s2(hood)) - (sits ? 0 : 0);
    const shape = [[hx + 46, hy - 216], [hx + 96, hy - 176], [hx + 92, hy - 118], [hx + 52, hy - 60], [hx + 46, hy + 30], [hx + 40, hy + 130], [lean + 26, top + 60], [lean - 20, top + 200], [-64 + swing, low], [-214 + swing, low + 14], [-196, top + 120], [hx - 190, hy + 40], [hx - 186, hy - 90], [hx - 90, hy - 200]];
    form(c, (q) => blob(q, shape), cloth, ...lit(sh(-300, hy, -40, hy + 40, clothLit, li), sh(200, hy - 100, hx + 40, hy - 90, clothLit, 0.6 * ri), sh(20, low + 60, -60, hy + 40, clothDark, shade)));
    if (!flat) {
      for (const u of [0, 1]) form(c, limb([[hx - 90 - 50 * u, hy + 60], [-110 - 40 * u, top + 120], [-120 - 60 * u + swing, low]], [1, 6, 11], 12), rgba(clothDark, 0.45));
      c.strokeStyle = EAR[0];
      c.lineWidth = 15;
      c.beginPath();
      blob(c, shape.slice(1, 7), { close: false });
      c.stroke();
    }
  }
  if (g.leaves) { form(c, limb([[lean - 30, top + 20], [lean + 34, top + 70], [lean + 20, top + 170], [lean - 40, top + 250]], [14, 17, 16, 12], 16), SATCHEL[0], ...lit(sh(lean + 70, top + 60, lean + 16, top + 100, SATCHEL[1], 0.8 * ri))); cloakKnot(g, lean + 14, top + 12); }
  arm(false);
}
const cloakBehind = ({ c, lit, li, ri, shade, flat }, shape) => form(c, (q) => blob(q, shape), flat ?? CLOAK[0], ...lit(sh(-330, 0, -60, 0, CLOAK[1], 0.75 * li), sh(300, 0, 80, 0, CLOAK[1], 0.6 * ri), sh(0, 60, 0, -360, CLOAK[2], 0.3 + 0.5 * shade)));
const cloakKnot = ({ c, lit, li, ri, flat }, x, y) => form(c, (q) => blob(q, [[x - 104, y - 24], [x, y - 6], [x + 104, y - 24], [x + 96, y + 22], [x + 22, y + 46], [x - 22, y + 46], [x - 96, y + 22]]), flat ?? CLOAK[0], ...lit(sh(x - 130, y, x - 20, y, CLOAK[1], 0.9 * li), sh(x + 130, y, x + 20, y, CLOAK[1], 0.9 * ri), sh(x, y + 70, x, y + 10, CLOAK[2], 0.8)));

/** 'hide': the whole towel over her, as childHood() draws it, and in the opening her face in the shadow */
function underTowel(ctx, x, y, h, { t, l, r, shade, flat, colours, back }) {
  const tall = 0.74 * h;
  if (flat) { scaled(ctx, x, y, tall / 1000, (c) => { for (const s of [-1, 1]) hoodEar(c, s * 115, -930, 150, s * 0.32, flat, 0); form(c, (q) => blob(q, [[-150, -900], [0, -1000], [150, -900], [190, -740], [240, -420], [270, -50, 1], [0, -30], [-270, -50, 1], [-240, -420], [-190, -740]]), flat); }); return; }
  if (back) return void childHood(ctx, x, y, tall, { t, back: true, l, r, shade });
  childHood(ctx, x, y, tall, { t, part: 'behind', l, r, shade });
  scaled(ctx, x, y - 0.79 * tall, tall / 1000, (c) => {
    form(c, (q) => q.ellipse(0, 0, 132, 172, 0, 0, 7), colours.skin[0], sh(-140, 60, 40, 20, colours.skin[1], 0.8 * l), sh(0, -170, 0, 0, colours.skin[2], 0.85), sh(150, 40, 20, 0, colours.skin[2], 0.55));
    form(c, (q) => blob(q, [[-140, -20], [-110, -140], [0, -180], [110, -140], [140, -20], [90, -70], [30, -82], [-30, -72], [-90, -66]]), colours.hair[0], sh(0, -190, 0, -80, colours.hair[2], 0.7));
  });
  childHood(ctx, x, y, tall, { t, part: 'front', l, r, shade });
}

/** Plush: base, lit, shadow, and the pale patch on belly, muzzle, ears */
const PLUSH = {
  bear: ['#8a5a4a', '#f0c08e', '#472a3e', '#d9ae88'],
  elephant: ['#6f86c0', '#d3e0fa', '#36447e', '#b9b3dc'],
  dino: ['#4f9a86', '#c4ecc8', '#1f4f5c', '#cfe3b4'],
};
const TOYS = ['bear', 'dino', 'elephant'];
/** One soft toy, sitting, legs towards us. Units: 1000 = its height, origin on the floor. back = from behind */
function plush(c, kind, { t, l, r, shade, flat, back, nod, tone }) {
  const [base, lit, dark, pale] = flatten(tone ?? PLUSH[kind], flat);
  const steps = (x0, x1, y0, y1) => (flat ? [] : [sh(x0 - 0.1 * (x1 - x0), y0, x0 + 0.42 * (x1 - x0), y0, lit, l), sh(x1 + 0.1 * (x1 - x0), y0, x1 - 0.3 * (x1 - x0), y0, lit, r), sh(x1, y1 + 0.1 * (y1 - y0), mix(x0, x1, 0.45), mix(y0, y1, 0.35), dark, shade)]);
  const lump = (points, colour, box) => form(c, (q) => blob(q, points), colour, ...steps(...box));
  const seam = (points) => { if (flat) return; c.strokeStyle = rgba(dark, 0.6); c.lineWidth = 6; c.setLineDash([16, 13]); c.beginPath(); blob(c, points, { close: false }); c.stroke(); c.setLineDash([]); };
  const oval = (x, y, a, b, colour, turn = 0) => form(c, (q) => q.ellipse(x, y, a, b, turn, 0, 7), colour, ...steps(x - a, x + a, y - b, y + b));
  const limbs = () => {
    for (const s of [-1, 1]) {
      form(c, limb([[s * 110, -120], [s * 220, -96], [s * 268, -74]], [96, 92, 84], 20), base, ...steps(s * 190 - 150, s * 190 + 150, -180, 10));
      if (!back) { oval(s * 272, -84, 74, 82, base); if (!flat) form(c, (q) => q.ellipse(s * 276, -86, 48, 54, 0, 0, 7), pale, sh(s * 276 + 50, -30, s * 276 - 10, -90, dark, 0.45)); }
    }
  };
  const arms = () => { for (const s of [-1, 1]) form(c, limb([[s * 140, -450], [s * 230, -350], [s * 246, -240]], [64, 66, 58], 20), base, ...steps(s * 220 - 80, s * 220 + 80, -490, -180)); };
  if (kind === 'dino') { // the tail lies on the floor, plates down the back
    form(c, limb([[60, -110], [300, -80], [470, -40]], [120, 74, 22], 24), base, ...steps(0, 480, -200, 0));
    if (back) for (let i = 0; i < 6; i++) { const y = -900 + i * 140; const w = 60 + 24 * Math.sin((i / 5) * Math.PI); form(c, (q) => blob(q, [[-w, y + 40], [0, y - 70], [w, y + 40]]), pale, ...steps(-w, w, y - 60, y + 40)); }
  }
  if (!back) { // body, then limbs, then head
    lump([[0, -560], [150, -500], [214, -300], [190, -90], [90, -10], [-90, -10], [-190, -90], [-214, -300], [-150, -500]], base, [-214, 214, -560, 0]);
    if (!flat) form(c, (q) => q.ellipse(0, -250, 130, 170, 0, 0, 7), pale, sh(150, -60, 0, -260, dark, 0.5), sh(-140, -300, -20, -260, lit, 0.7 * l));
    arms();
    limbs();
  } else {
    limbs();
    arms();
    lump([[0, -560], [150, -500], [214, -300], [196, -90], [90, 0], [-90, 0], [-196, -90], [-214, -300], [-150, -500]], base, [-214, 214, -560, 0]);
    seam([[0, -540], [8, -300], [0, -30]]);
    if (kind === 'bear') oval(0, -90, 62, 58, base);
    if (kind === 'elephant') { form(c, limb([[0, -190], [26, -110], [10, -40]], [12, 11, 16], 16), dark); }
    if (kind === 'dino' && !flat) for (let i = 2; i < 5; i++) { const y = -760 + i * 140; form(c, (q) => blob(q, [[-52, y + 60], [0, y - 60], [52, y + 60]]), pale, ...steps(-52, 52, y - 60, y + 60)); }
  }
  c.save();
  c.translate(0, -560);
  c.rotate(0.05 * Math.sin(1.1 * t) * 0.3 + nod);
  if (kind === 'bear') {
    for (const s of [-1, 1]) { oval(s * 190, -350, 88, 88, base); if (!back && !flat) form(c, (q) => q.ellipse(s * 190, -344, 50, 52, 0, 0, 7), pale, sh(s * 190 + 50, -300, s * 190, -350, dark, 0.5)); }
    lump([[0, -420], [170, -370], [246, -210], [212, -50], [90, 30], [-90, 30], [-212, -50], [-246, -210], [-170, -370]], base, [-246, 246, -420, 30]);
    if (!back && !flat) { form(c, (q) => q.ellipse(0, -110, 112, 88, 0, 0, 7), pale, sh(110, -30, -10, -120, dark, 0.45)); oval(0, -152, 40, 28, '#2a1a3a'); for (const s of [-1, 1]) form(c, (q) => q.arc(s * 104, -226, 21, 0, 7), '#21163a', sh(s * 104 - 20, -246, s * 104, -226, '#a99ad0', 0.9)); }
  } else if (kind === 'elephant') {
    for (const s of [-1, 1]) { const e = [[s * 120, -330], [s * 330, -400], [s * 450, -230], [s * 390, -30], [s * 230, 0], [s * 130, -80]]; lump(e, base, [s * 280 - 170, s * 280 + 170, -400, 0]); if (!back && !flat) form(c, (q) => blob(q, e.map(([a, b]) => [mix(s * 290, a, 0.66), mix(-200, b, 0.66)])), pale, sh(s * 280 + 120, -60, s * 270, -200, dark, 0.5)); }
    lump([[0, -400], [150, -350], [214, -200], [180, -50], [80, 20], [-80, 20], [-180, -50], [-214, -200], [-150, -350]], base, [-214, 214, -400, 20]);
    if (!back) { form(c, limb([[0, -170], [10, -20], [36, 130], [104, 190], [150, 150]], [78, 64, 52, 44, 38], 40), base, ...steps(-70, 150, -200, 220)); if (!flat) for (const s of [-1, 1]) form(c, (q) => q.arc(s * 112, -210, 20, 0, 7), '#21163a', sh(s * 112 - 20, -230, s * 112, -210, '#a99ad0', 0.9)); }
  } else {
    if (!back) for (const [px, py, a] of [[-70, -390, -0.3], [40, -410, 0.1], [140, -350, 0.55]]) form(c, (q) => blob(q, [[-52, 40], [0, -84], [52, 40]].map(([u, v]) => [px + u * Math.cos(a) - v * Math.sin(a), py + u * Math.sin(a) + v * Math.cos(a)])), pale, ...steps(px - 52, px + 52, py - 80, py + 40));
    lump([[0, -390], [160, -350], [224, -220], [250, -90], [150, 26], [0, 46], [-150, 26], [-250, -90], [-224, -220], [-160, -350]], base, [-250, 250, -390, 46]);
    if (back && !flat) for (const y of [-330, -210, -90]) form(c, (q) => blob(q, [[-52, y + 60], [0, y - 70], [52, y + 60]]), pale, ...steps(-52, 52, y - 60, y + 60));
    if (!back && !flat) { form(c, (q) => blob(q, [[-190, -96], [0, -150], [190, -96], [150, 0], [0, 22], [-150, 0]]), pale, sh(190, 30, 0, -90, dark, 0.4)); for (const s of [-1, 1]) { form(c, (q) => q.arc(s * 118, -226, 21, 0, 7), '#21163a', sh(s * 118 - 20, -246, s * 118, -226, '#a99ad0', 0.9)); form(c, (q) => q.ellipse(s * 44, -112, 10, 8, 0, 0, 7), dark); } }
  }
  c.restore();
}
/**
 * The three soft toys of the little girl: bear, dinosaur, elephant (TOYS). toys(ctx, x, y, s, options): x, y = the floor under it, s = its height in px.
 * which = 'bear' | 'dino' | 'elephant' or its number 0..2. Without it all three sit side by side, x = their middle, 1.02 s apart
 * fall −1..1 = the toy (of all three: the last one) tips over on its side, to the left or right, until it lies on the floor · back = from behind
 * l, r, shade = light, flat = a colour, only the silhouette, tone = other colours [base, lit, dark, pale]
 */
export function toys(ctx, x, y, s, { t = 0, which = null, fall = 0, back = false, l = 0.8, r = 0.3, shade = 0.65, flat = null, nod = 0, tone = null } = {}) {
  const one = (kind, px, tip) => {
    const side = tip < 0 ? -1 : 1;
    const lies = Math.abs(tip);
    ctx.save();
    ctx.translate(px + side * 0.26 * s, y);
    ctx.rotate(side * lies * 86 * RAD); // it rolls over its own hip
    ctx.translate(-px - side * 0.26 * s, -y - 0.02 * s * lies);
    scaled(ctx, px, y, s / 1000, (c) => plush(c, kind, { t, l: mix(l, side > 0 ? r : l, lies), r, shade, flat, back, nod, tone }));
    ctx.restore();
  };
  if (which === null) TOYS.forEach((kind, i) => one(kind, x + (i - 1) * 1.02 * s, i === 2 ? fall : 0));
  else one(TOYS[which] ?? which, x, fall);
}

const BALL = { cream: ['#f4ead8', '#ffffff', '#a99bc6'], colours: ['#3f63c9', '#8f74cf', '#3f9f94'] };
/**
 * Her ball: six stripes from pole to pole, cream between blue, lilac and green. ball(ctx, x, y, r, options): x, y = its middle.
 * turn = radians it has rolled along the picture (to the right: turn = way / r) · roll = radians it has rolled towards us (way / r) · l, right 0..1 = light from the left and right, shade · flat = a colour
 */
export function ball(ctx, x, y, r, { turn = 0, roll = 0, l = 0.9, right = 0.25, shade = 0.65, flat = null } = {}) {
  if (flat) return void form(ctx, (c) => c.arc(x, y, r, 0, 7), flat);
  const [ct, st, cr, sr] = [Math.cos(turn), Math.sin(turn), Math.cos(roll + 0.5), Math.sin(roll + 0.5)];
  /** A spot on the ball (longitude, latitude) → on screen; behind the edge it slides along the edge */
  const spot = (lon, lat) => {
    const [px, py, pz] = [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
    const [y1, z1] = [py * cr + pz * sr, -py * sr + pz * cr];
    return [px * ct - y1 * st, px * st + y1 * ct, z1];
  };
  scaled(ctx, x, y, r / 100, (c) => form(c, (q) => q.arc(0, 0, 100, 0, 7), BALL.cream[0], (q) => {
    BALL.colours.forEach((colour, i) => {
      const from = (i * 2 * Math.PI) / 3;
      const edge = [];
      const N = 26;
      for (let k = 0; k <= N; k++) edge.push([from, -Math.PI / 2 + (k / N) * Math.PI]);
      for (let k = 0; k <= N; k++) edge.push([from + Math.PI / 3, Math.PI / 2 - (k / N) * Math.PI]);
      const points = edge.map(([a, b]) => spot(a, b));
      if (!points.some((p) => p[2] > 0)) return;
      const line = clipFront(points);
      if (line.length > 2) { q.fillStyle = colour; q.beginPath(); line.forEach(([u, v], k) => (k ? q.lineTo(100 * u, 100 * v) : q.moveTo(100 * u, 100 * v))); q.closePath(); q.fill(); }
    });
    for (const lat of [-Math.PI / 2, Math.PI / 2]) { const [u, v, z] = spot(0, lat); if (z > 0) { q.save(); q.translate(100 * u, 100 * v); q.rotate(Math.atan2(v, u)); q.fillStyle = BALL.cream[0]; q.beginPath(); q.ellipse(0, 0, 19 * z + 0.1, 19, 0, 0, 7); q.fill(); q.restore(); } }
  }, sh(-110, -70, -4, -6, '#fff8e6', 0.8 * l), sh(110, -40, 40, -10, '#ffe9c0', right), sh(60, 104, -6, 0, '#2c2160', 0.35 + 0.5 * shade)));
}
/** What of a closed line on a sphere looks towards us. Where it goes behind the edge, it follows the edge */
function clipFront(points) {
  const out = [];
  const cross = (a, b) => { const u = a[2] / (a[2] - b[2]); const [px, py] = [mix(a[0], b[0], u), mix(a[1], b[1], u)]; const d = Math.hypot(px, py) || 1; return [px / d, py / d]; };
  let left = null;
  let first = null;
  const arc = (a, b) => { const from = Math.atan2(a[1], a[0]); let way = Math.atan2(b[1], b[0]) - from; way = Math.atan2(Math.sin(way), Math.cos(way)); for (let i = 1; i <= 10; i++) out.push([Math.cos(from + (way * i) / 10), Math.sin(from + (way * i) / 10)]); };
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length];
    if (a[2] > 0) out.push(a);
    if (a[2] > 0 && b[2] <= 0) { left = cross(a, b); out.push(left); }
    if (a[2] <= 0 && b[2] > 0) { const back = cross(a, b); if (left) arc(left, back); else first = back; if (!left) out.push(back); left = null; }
  });
  if (left && first) arc(left, first);
  return out;
}

// ── small helpers of this part ───────────────────────────────────────────────────────────────────────────────────────
const TAU = 2 * Math.PI;
/** The visitor who lends her a shoulder */
const GUEST = { look: dress(['#2f7a6e', '#ffdf9c', '#123c44'], 'light', { hair: '#5a3a30' }), hair: 'bun' };
const CREAM = ['#f7eeda', '#fffdf2', '#c9b3c8'];
const poly = (points) => (q) => trace(q, points);
/** A finished picture of the whole screen with 60 px to spare on every side, for grounds that a camera moves over */
const ground = (key, draw) => (ctx, dx = 0, dy = 0) => ctx.drawImage(art(`s4b ${key}`, W + 120, H + 120, (c) => { c.translate(60, 60); draw(c); }), dx - 60, dy - 60);
const wash = (c, value, stops, seed = 1, grain = 0.3) => c.drawImage(plate(W + 120, H + 120, (x, y) => value(x - 60, y - 60), stops, { grain, seed }), -60, -60);

// ── 4.48, 4.49 · a ticket in the sun, on its back a visiting card ────────────────────────────────────────────────────
const TICKET = { x: 380, y: 170, w: 1160, h: 610, field: [560, 250, 800], corner: 236 };
const CARD = { w: 1010, h: 566 };
const NAME_GAP = -13; // between AYA and KAJI, px beside the middle of the card
const CARD_PUSH = 0.13; // so much nearer is the camera in the end
const sunnyTable = ground('sunny table', (c) => {
  wash(c, (x, y) => 0.5 + 0.34 * Math.exp(-(((x - 620) / 900) ** 2) - ((y - 380) / 620) ** 2) - 0.2 * lin(1100, 2000, x + 0.5 * y), [[0, '#4a2a66'], [0.42, '#8a4f7a'], [0.72, '#d8935c'], [1, '#f3c98a']], 21);
  // the bars of a window and a branch lie over it as shadows
  for (const x of [170, 1010, 1690]) form(c, [[x, -80], [x + 74, -80], [x - 420, H + 80], [x - 500, H + 80]], rgba('#4a2560', 0.42));
  for (const y of [70, 930]) form(c, [[-80, y + 90], [W + 80, y - 150], [W + 80, y - 92], [-80, y + 150]], rgba('#4a2560', 0.36));
});
function leafShadow(c, t) {
  const r = prng(5);
  const sway = 16 * Math.sin(0.9 * t);
  form(c, limb([[1980, 130], [1700, 210 + sway], [1450, 330 + 2 * sway]], [9, 7, 3], 20), rgba('#4a2560', 0.4));
  for (let i = 0; i < 17; i++) {
    const u = i / 16;
    const [x, y] = [mix(1940, 1440, u), mix(140, 335, u) + 2 * sway * u];
    const a = (i % 2 ? 1 : -1) * (0.7 + 0.5 * r()) + 2.7 + 0.09 * Math.sin(1.4 * t + i);
    const long = 90 + 60 * r();
    form(c, (q) => blob(q, [[x, y, 1], [x + 0.5 * long * Math.cos(a - 0.35), y + 0.5 * long * Math.sin(a - 0.35)], [x + long * Math.cos(a), y + long * Math.sin(a), 1], [x + 0.5 * long * Math.cos(a + 0.35), y + 0.5 * long * Math.sin(a + 0.35)]]), rgba('#4a2560', 0.36));
  }
}
/** The ticket without its corner, and the corner alone. Origin = its middle */
const NICKS = (() => { // the torn line between ticket and corner, from the upper edge to the right edge
  const r = prng(12);
  const { w, h, corner } = TICKET;
  return Array.from({ length: 27 }, (_, i) => { const u = i / 26; const off = i % 26 === 0 ? 0 : (i % 2 ? 7 : -5) + 4 * (r() - 0.5); return [w / 2 - corner * (1 - u) + 0.7 * off, -h / 2 + corner * u - 0.7 * off]; });
})();
const ticketShape = (edge) => { const { w, h } = TICKET; const left = Array.from({ length: 9 }, (_, i) => i); return (q) => { q.moveTo(-w / 2, -h / 2); trace(q, [[-w / 2, -h / 2], ...edge, [w / 2, h / 2], [-w / 2, h / 2]], false); for (const i of left) { const y = h / 2 - ((i + 0.5) * h) / 9; q.lineTo(-w / 2, y + 17); q.arc(-w / 2, y, 17, Math.PI / 2, -Math.PI / 2, true); } q.closePath(); }; };
const PETROL = '#1c6b76';
function ticketPrint(c) {
  const { w, h, field } = TICKET;
  c.strokeStyle = PETROL;
  c.lineWidth = 5;
  c.strokeRect(-w / 2 + 44, -h / 2 + 34, w - 88, h - 68);
  const [fx, fy, fw, fh] = [field[0] - 960, field[1] - 475, field[2], field[2] * 0.5625];
  form(c, box(-w / 2 + 58, -h / 2 + 48, w - 116, h - 96), PETROL, sh(-w / 2, -h / 2, 0, 60, '#4fa3a0', 0.75));
  for (const side of [-1, 1]) for (let i = 0; i < 9; i++) for (const r of [30, 19, 8]) form(c, (q) => { const [x, y] = [side * (w / 2 - 96), h / 2 - 78 - i * 56]; q.arc(x, y, r, Math.PI, 0); q.arc(x, y, r - 5, 0, Math.PI, true); q.closePath(); }, '#cfe6d6');
  form(c, rr(fx, fy, fw, fh, 12), CREAM[1], sh(fx + fw + 60, fy + fh + 40, fx + 0.62 * fw, fy + 0.5 * fh, CREAM[0], 0.9));
}
const ticketLight = () => sh(-TICKET.w / 2, -TICKET.h / 2, 100, 60, CREAM[1], 0.8);
/** whole = as it is before anybody tears at it: in one piece, or the line of the tear would be there from the start */
const ticketArt = (whole) => art(whole ? 's4b ticket whole' : 's4b ticket', TICKET.w + 40, TICKET.h + 40, (c) => {
  c.translate(TICKET.w / 2 + 20, TICKET.h / 2 + 20);
  form(c, ticketShape(whole ? [[TICKET.w / 2, -TICKET.h / 2]] : NICKS), CREAM[0], ticketLight(), ticketPrint);
});
const cornerArt = () => art('s4b ticket corner', TICKET.w + 40, TICKET.h + 40, (c) => {
  c.translate(TICKET.w / 2 + 20, TICKET.h / 2 + 20);
  form(c, poly([...NICKS, [TICKET.w / 2, -TICKET.h / 2]]), CREAM[0], ticketLight(), ticketPrint); // in the same light, so nobody sees the moment when it becomes a piece of its own
});
const EVENING = [[220, 230, 120, 0], [560, 150, 92, 1], [880, 100, 74, 0], [1230, 96, 78, 1], [1560, 150, 98, 0], [1920, 250, 128, 0], [90, 700, 170, 2], [2060, 760, 180, 2], [420, 1010, 120, 3], [1700, 1040, 130, 3]];
/** A whole picture out of focus. It is painted beyond the edges of the picture, because a blur fades out at its own */
const unsharp = (key, draw, blur) => (c) => c.drawImage(soft(`s4b ${key}`, W + 160, H + 160, (q) => { q.translate(80, 80); draw(q); }, blur), -80, -80, W + 160, H + 160);
const eveningSky = unsharp('evening', (q) => {
  const all = box(-80, -80, W + 160, H + 160);
  form(q, all, '#3a1d56', sh(880, 1380, 880, 180, '#a8566a', 0.8), sh(-200, 80, 780, 380, '#7a3f86', 0.6));
}, 30);
const softTable = unsharp('table out of focus', (q) => { sunnyTable(q); leafShadow(q, 0); }, 24);
/** Lamps of the town far out of focus, each of them drifts and breathes. aside = px, how far the camera has gone to the right */
function eveningLamps(c, t, aside) {
  eveningSky(c);
  const lamp = (i) => soft(`s4b evening lamp ${i}`, 480, 480, (q) => { q.fillStyle = ['#ffc873', '#f0a04e', '#e08a3c', '#c8648a'][i]; q.beginPath(); q.arc(240, 240, 150, 0, 7); q.fill(); }, 40);
  EVENING.forEach(([x, y, r, tone], i) => {
    const size = (r / 150) * 480 * (1 + 0.05 * Math.sin(1.1 * t + 2 * i));
    c.save();
    c.globalAlpha *= 0.72 + 0.16 * Math.sin(0.9 * t + 1.7 * i);
    c.drawImage(lamp(tone), x - 60 - aside * (0.6 + r / 200) + 80 * Math.sin(0.55 * t + i) - size / 2, y - 120 + 34 * Math.cos(0.65 * t + 2 * i) - size / 2, size, size);
    c.restore();
  });
}
/** Her two hands at the lower corners of the card: the fingers behind it, the thumbs on it */
function ayaHand(c, side, half) {
  const [x, y] = [side * (CARD.w / 2 + 12), 196];
  const [skin, skinLit, skinDark] = WHO.aya.look.skin;
  if (half === 'behind') return void hand(c, x, y, 400, { side: side < 0 ? 'left' : 'right', look: WHO.aya.look, pose: POSE.flat, yaw: 0, roll: side * -52, elbow: [side * 1010, 880], l: side < 0 ? 0.7 : 0.4, r: side < 0 ? 0.3 : 0.9, shade: 0.6 });
  const at = (u, v) => [x - side * u, y + v];
  form(c, limb([at(-14, 6), at(4, -34), at(58, -72)], [28, 27, 22], 24), rgba('#6a3a5a', 0.35)); // its shadow on the card
  form(c, limb([at(-34, 22), at(-14, -42), at(36, -88), at(66, -96)], [38, 35, 29, 24], 30), skin, sh(...at(-60, -130), ...at(4, -56), skinLit, 0.75), sh(...at(60, 10), ...at(6, -40), skinDark, 0.7));
  form(c, (q) => q.ellipse(...at(66, -103), 17, 12, side * 0.18, 0, 7), mixHex(skin, '#ffe6d8', 0.55), sh(...at(90, -90), ...at(60, -104), skinDark, 0.35));
  return undefined;
}
/** A clip that plays in a 16:9 field [x, y, width] of a shot, seen by a camera that goes in or out. share 0 = the clip fills the picture, 1 = the shot as it is, a = how much of the clip is on the field */
export function clipInField(ctx, [x, y, width], share, a, shot, clip) {
  const [at, size] = [[x * share, y * share], mix(1, width / W, share)];
  if (share > 0) placed(ctx, at, (size * W) / width, [x, y], shot);
  faded(ctx, a, (c) => placed(c, at, size, [0, 0], (q) => within(q, (e) => e.roundRect(0, 0, W, H, (12 * share) / size), clip)));
}
/** Printed like the rest of the ticket: a fish out of the aquarium leaps once over its wave, from the left to the right */
function fishLeaps(c, u) {
  const [x, y] = [mix(-205, 165, u), 196 - 4 * u * (1 - u) * 214];
  for (const [edge, start] of [[-160, 0.1], [118, 0.86]]) { // where it breaks through the wave, drops go up
    const k = lin(start, start + (edge < 0 ? 0.34 : 0.14), u);
    if (k > 0 && k < 1) for (const i of [-1, 0, 1]) form(c, (q) => q.arc(edge + 30 * i * k + 8 * i, 140 - (30 + 14 * (i === 0)) * 4 * k * (1 - k), 4.4, 0, 7), PETROL);
  }
  const wag = 7 * Math.sin(26 * u);
  scaled(c, x, y, 1.3, (q) => {
    form(q, (e) => blob(e, [[-34, 0, 1], [-66, -23 + wag, 1], [-57, 0.6 * wag], [-66, 23 + wag, 1]]), PETROL);
    form(q, (e) => blob(e, [[-8, -18, 1], [4, -34, 1], [20, -17, 1]]), PETROL);
    form(q, (e) => blob(e, [[-42, 0, 1], [-12, -19], [22, -17], [50, 0, 1], [22, 17], [-12, 19]]), '#e08a2e', sh(10, 30, 4, -8, PETROL, 0.95), sh(20, -30, 10, 0, '#ffd889', 0.9));
    form(q, (e) => e.arc(29, -4, 3.6, 0, 7), PETROL);
  }, Math.atan2(-4 * (1 - 2 * u) * 214, 370));
}
/**
 * list = the words on the ticket, leap 0..1 = a fish leaps over the wave, sun 0..1 = the small one printed on it comes up, tear 0..1 = the corner comes off and flies out with a hand, turn 0..1 = the ticket turns over and becomes her card,
 * hands 0..1 they come in from below, name, job 0..1 = letters on the card, near = the card comes closer
 */
export function ticketAndCard(ctx, t, { list, leap = 0, sun = 1, tear = 0, turn = 0, hands: held = 0, name = 0, job = 0, near = 0 } = {}) {
  const flip = Math.cos(Math.PI * turn);
  const [blur, evening] = [s2(lin(0, 0.38, turn)), s2(lin(0.38, 0.92, turn))]; // the card comes up to us: first the table behind it goes out of focus, then its light goes
  if (blur < 1) placed(ctx, [960, 540], 1 + 0.06 * near, [960, 540], (c) => { sunnyTable(c); leafShadow(c, t); });
  if (blur > 0 && evening < 1) onItsPage(ctx, blur, softTable);
  if (evening > 0) onItsPage(ctx, evening, (c) => eveningLamps(c, t, 150 * near));
  const lift = Math.sin(Math.PI * turn);
  const [w, h] = [mix(TICKET.w, CARD.w, turn), mix(TICKET.h, CARD.h, turn)];
  const centre = [960, mix(475, 452, s2(turn)) - 26 * lift];
  const zoom = 1 + 0.1 * lift + CARD_PUSH * near;
  if (blur < 1) { // its shadow, without the corner as soon as that is gone
    const [side, cut] = [(w / 2) * Math.abs(flip), TICKET.corner * s2(lin(0.32, 0.6, tear))];
    ctx.save();
    ctx.globalAlpha *= 1 - blur;
    ctx.translate(centre[0] + 26 + 60 * lift, centre[1] + 34 + 110 * lift);
    ctx.scale(zoom, zoom);
    form(ctx, [[-side, -h / 2], [side - cut * Math.abs(flip), -h / 2], [side, -h / 2 + cut], [side, h / 2], [-side, h / 2]], rgba('#3a1a50', 0.5));
    ctx.restore();
  }
  placed(ctx, centre, zoom, [0, 0], (c) => {
    c.translate(7 * Math.sin(0.8 * t + 1) * held, 13 * Math.sin(1.5 * t) * held);
    c.rotate(0.02 * lift + 0.018 * Math.sin(1.1 * t) * held);
    const come = (1 - s2(held)) * 900;
    if (held > 0) for (const side of [-1, 1]) { c.save(); c.translate(side * come * 0.5, come); ayaHand(c, side, 'behind'); c.restore(); }
    c.save();
    c.scale(Math.max(0.012, Math.abs(flip)), 1);
    if (flip > 0) {
      c.drawImage(ticketArt(tear < TEARS), -TICKET.w / 2 - 20, -TICKET.h / 2 - 20);
      if (list) words(c, t, list, 0, 62, { size: 142, align: 'center', color: '#5a2f6e' });
      const rise = 36 * (1 - s2(lin(0, 0.55, sun)));
      if (rise < 36) within(c, box(-60, -140, 120, 44), (q) => form(q, (e) => e.arc(0, -96 + rise, 34, 0, 7), '#e08a2e', sh(-40, -140, 10, -96, '#ffd889', 0.9)));
      for (let i = 0; i < 7; i++) {
        const [a, long] = [Math.PI * (1 + (i + 0.5) / 7), 20 * bk(lin(0.34 + 0.07 * i, 0.58 + 0.07 * i, sun))];
        if (long > 0) form(c, limb([[46 * Math.cos(a), -96 + 46 * Math.sin(a)], [(46 + long) * Math.cos(a), -96 + (46 + long) * Math.sin(a)]], [3, 3], 6), '#e08a2e');
      }
      const wave = Array.from({ length: 41 }, (_, i) => [-300 + 15 * i, 142 + 7 * Math.sin(i * 0.78 + 1.2 * t)]);
      if (leap > 0 && leap < 1) within(c, [[-300, -200], [300, -200], ...[...wave].reverse()], (q) => fishLeaps(q, leap));
      form(c, limb(wave, Array(41).fill(3), 80), PETROL);
    } else {
      form(c, rr(-w / 2, -h / 2, w, h, 10), CREAM[0], sh(-w / 2, -h / 2, 0.25 * w, 0.2 * h, CREAM[1], 0.9), sh(w * 0.62, h * 0.7, 0.1 * w, 0.1 * h, '#e2b8a0', 0.7));
      form(c, box(-w / 2 + 60, 70, 3 + (w - 123) * s2(name), 3), '#2347b5');
      type(c, 'AYA KAJI', 0, 26, { size: 168, align: 'center', color: '#1c2a78', a: s2(name) });
      type(c, 'PILOT  ·  TOKYO', 0, 148, { size: 46, font: 'sans', weight: 600, sp: 12, align: 'center', color: '#5a2f6e', a: s2(job) });
    }
    c.restore();
    if (held > 0) for (const side of [-1, 1]) { c.save(); c.translate(side * come * 0.5, come); ayaHand(c, side, 'before'); c.restore(); }
    if (tear > 0 && tear < 1 && flip > 0) tearOff(c, tear);
  });
}
const TEARS = 0.34; // of `tear`: the hand has hold of the corner and pulls
/** A hand takes the corner and goes with it, out of the picture at the upper right */
function tearOff(c, u) {
  const pull = s2(lin(TEARS, 1, u));
  const come = 1 - s2(lin(0, 0.3, u));
  const middle = [TICKET.w / 2 - 70, -TICKET.h / 2 + 70];
  const [dx, dy] = [720 * pull ** 1.5 + 40 * pull, -620 * pull ** 1.5 + 30 * pull];
  if (u >= TEARS) {
    c.save();
    c.translate(middle[0] + dx, middle[1] + dy);
    c.rotate(0.5 * pull);
    c.save(); c.translate(-middle[0], -middle[1]); c.drawImage(cornerArt(), -TICKET.w / 2 - 20, -TICKET.h / 2 - 20); c.restore();
    c.restore();
  }
  hand(c, middle[0] + dx + 128 + 760 * come, middle[1] + dy - 96 - 640 * come, 420, { side: 'left', look: WHO.wife.look, pose: POSE.pinch, yaw: 40, roll: -128, elbow: [middle[0] + dx + 900, middle[1] + dy - 760], l: 0.9, r: 0.2, shade: 0.55 });
}

// ── 4.50 · Aya at her window, far below the lane with the rickshaws ──────────────────────────────────────────────────
const PANE = { x: 520, y: 62, w: 1290, h: 800, bar: 46 };
const LANE = { from: [1020, 1010], to: [1370, -160], wide: 520 }; // its middle line in the picture
const LANE_TURN = Math.atan2(LANE.to[1] - LANE.from[1], LANE.to[0] - LANE.from[0]) + Math.PI / 2;
const laneAt = (way, aside) => { const [dx, dy] = [LANE.to[0] - LANE.from[0], LANE.to[1] - LANE.from[1]]; const long = Math.hypot(dx, dy); return [LANE.from[0] + dx * way - (dy / long) * aside, LANE.from[1] + dy * way + (dx / long) * aside]; };
const laneGround = ground('lane from above', (c) => {
  const turned = (draw) => { c.save(); c.translate(...laneAt(0.5, 0)); c.rotate(LANE_TURN); draw(); c.restore(); };
  turned(() => {
    form(c, box(-1400, -1100, 2800, 2200), '#b5707c', sh(-LANE.wide / 2 - 60, 0, 60, 0, '#ffcb86', 0.95), sh(LANE.wide / 2 + 40, 0, 40, 0, '#6d3a72', 0.9));
    for (let row = 0; row < 32; row++) for (let i = 0; i < 7; i++) form(c, rr(-LANE.wide / 2 + i * 76 + (row % 2 ? 38 : 0) - 30, -1000 + row * 62, 70, 56, 7), rgba((row * 3 + i * 5) % 4 ? '#ffdca4' : '#7a4478', 0.13 + 0.09 * ((row * 7 + i * 3) % 3)));
    // the roofs on both sides, tile after tile, and the lamps under their edges
    for (const side of [-1, 1]) {
      const x0 = side * (LANE.wide / 2 - 6);
      form(c, box(side < 0 ? x0 - 900 : x0 - 34, -1100, 934, 2200), rgba('#2a1240', 0.55));
      form(c, box(side < 0 ? x0 - 940 : x0, -1100, 940, 2200), '#4a2f7a', sh(x0, 0, x0 + side * 210, 0, side < 0 ? '#8d62a8' : '#f0a868', side < 0 ? 0.6 : 0.9), sh(x0 + side * 700, 0, x0 + side * 250, 0, '#241046', 0.9));
      for (let y = -1100; y < 1100; y += 34) form(c, limb([[x0, y], [x0 + side * 420, y]], [7, 5], 4), rgba(side < 0 ? '#241046' : '#3a1a56', 0.62), sh(0, y - 8, 0, y + 2, side < 0 ? '#b98cc8' : '#ffd9a0', 0.45));
      for (let i = 1; i < 8; i++) form(c, box(x0 + side * i * 58 - 3, -1100, 5, 2200), rgba('#241046', 0.35));
      form(c, box(side < 0 ? x0 - 452 : x0 + 404, -1100, 48, 2200), '#3a2468', sh(x0 + side * 404, 0, x0 + side * 450, 0, side < 0 ? '#7d58a4' : '#ffc583', 0.8));
      for (let y = -960; y < 1000; y += 236) { const x = x0 - side * 26; halo(c, x, y, 130, '#ffb35c', 0.55, { grain: 0.4 }); form(c, (q) => q.arc(x, y, 21, 0, 7), '#f5a94e', orb(x, y, 20, '#fff0c0', 1)); }
    }
  });
});
const HOODS = [['#e2923a', '#ffdf9a', '#94482c'], ['#8a5fc0', '#dcc0f0', '#4a2a80'], ['#2f8f8a', '#b8ecd2', '#14505c'], ['#f0dcc0', '#fff8ea', '#b08aa8'], ['#c8689a', '#ffd0d8', '#7a3068']];
/** A rickshaw from right above, heading up. Units: px of the picture, origin on its axle. The hood hangs on two hinges, its hoops lie behind one another like the ribs of a fan */
function rickshaw(c, tone, run, flat = null) {
  const [base, lit, dark] = HOODS[tone % HOODS.length];
  const col = (colour) => flat ?? colour;
  const add = (...steps) => (flat ? [] : steps);
  for (const side of [-1, 1]) form(c, limb([[side * 44, 6], [side * 40, -90], [side * 30, -196]], [5, 5, 4], 12), col('#5a2c3c'), ...add(sh(side * 44 - 8, 0, side * 44, 0, '#f0b070', 0.8)));
  form(c, limb([[-32, -196], [32, -196]], [4.5, 4.5], 4), col('#5a2c3c'));
  for (const side of [-1, 1]) form(c, (q) => q.ellipse(side * 74, 6, 8, 62, 0, 0, 7), col('#2a1240'), ...add(sh(side * 74 - 9, 0, side * 74 + 3, 0, '#ffd08a', 0.75)));
  form(c, rr(-50, -54, 100, 78, 16), col('#3a1a50'));
  form(c, rr(-42, -58, 84, 60, 18), col(mixHex(dark, '#f7eeda', 0.25)), ...add(sh(-50, -60, 10, -30, '#ffe6b8', 0.8))); // the rug over their knees
  // the runner between the shafts: hat, shoulders, one foot after the other
  const step = Math.sin(run);
  for (const side of [-1, 1]) form(c, (q) => q.ellipse(side * 15, -176 - side * 26 * step, 8, 15, 0, 0, 7), col('#2a1240'));
  form(c, limb([[-34, -186], [0, -176], [34, -186]], [12, 17, 12], 12), col('#28357e'), ...add(sh(-46, -190, -6, -178, '#ffcf90', 0.8)));
  const bob = 1.5 * Math.cos(2 * run);
  form(c, (q) => q.arc(0, -180 + bob, 30, 0, 7), col('#eec27a'), ...add(sh(-34, -200, 6, -176, '#fff2cc', 0.95), sh(34, -150, 4, -174, '#a45a34', 0.8)));
  if (!flat) for (const r of [22, 14, 6]) { c.strokeStyle = rgba('#a45a34', 0.45); c.lineWidth = 1.6; c.beginPath(); c.arc(0, -180 + bob, r, 0, 7); c.stroke(); }
  form(c, hoodShape(1), col(base), ...add(sh(-76, 10, 6, 20, lit, 0.95), sh(78, 70, 10, 30, dark, 0.85)));
  if (!flat) for (const u of [0.16, 0.34, 0.52, 0.7, 0.87]) form(c, hoop(u), dark, sh(-60, 0, 0, 20, mixHex(dark, lit, 0.3), 0.6));
}
const HOOD = 1.12; // px per unit of a rickshaw in the lane
const hoodShape = (u) => (q) => blob(q, [[-60, -16, 1], [-64, 26 * u], [-40, 72 * u], [0, 88 * u], [40, 72 * u], [64, 26 * u], [60, -16, 1], [0, -26]]);
const hoop = (u) => limb([[-60, -14 + 8 * u], [-61 * (1 - 0.12 * (1 - u)), 26 * u - 4], [-38, 74 * u - 8 * (1 - u)], [0, 88 * u - 10 * (1 - u)], [38, 74 * u - 8 * (1 - u)], [61 * (1 - 0.12 * (1 - u)), 26 * u - 4], [60, -14 + 8 * u]], [1.2, 1.8, 2.2, 2.4, 2.2, 1.8, 1.2], 40);
/** All of them: how fast, on which side, which colour. The first one is the one the camera goes to at the end */
const RIDES = [[0.095, 96, 0, 0.09], [0.095, 96, 3, 0.57], [0.095, 104, 2, -0.35], [-0.075, -112, 1, 1.02], [-0.075, -104, 4, 0.56], [-0.075, -112, 2, 1.48]];
export const rideAt = (i, sec) => { const [speed, aside, , start] = RIDES[i]; const [x, y] = laneAt(start + speed * sec, aside); return { x, y, turn: LANE_TURN + (speed < 0 ? Math.PI : 0) }; };
function laneFromAbove(ctx, sec) {
  laneGround(ctx);
  for (const flat of ['#3a1650', null]) RIDES.forEach(([speed, , tone], i) => {
    const { x, y, turn } = rideAt(i, sec);
    ctx.save();
    if (flat) ctx.globalAlpha *= 0.5;
    scaled(ctx, x + (flat ? 58 : 0), y + (flat ? 34 : 0), HOOD, (c) => rickshaw(c, tone, 9 * sec + 2 * i + (speed < 0 ? 1 : 0), flat), turn);
    ctx.restore();
  });
}
const cosyWall = ground('her wall', (c) => {
  wash(c, (x, y) => 0.16 + 0.3 * lin(1200, 200, x) * lin(1100, 300, y) + 0.1 * lin(700, 1080, y), [[0, '#2a1746'], [0.4, '#523070'], [1, '#8a4f8a']], 31);
});
/** The frame of her window: r = its opening [x, y, w, h], cream like the card it was */
function paneFrame(ctx, [x, y, w, h], bar) {
  form(ctx, (q) => { q.rect(x - bar, y - bar, w + 2 * bar, h + 2 * bar); q.rect(x + w, y, -w, h); }, CREAM[0], sh(x - bar, y - bar, x + 0.5 * w, y + 0.5 * h, CREAM[1], 0.7), sh(x + w + bar, y + h + bar, x + 0.45 * w, y + 0.4 * h, '#d09a96', 0.7));
}
/** Aya from behind, sitting at her window. (x, y) = the floor under her, h = her height if she stood */
function ayaSeated(ctx, x, y, h, { t = 0, turn = 0, nod = 0, l = 0.3, r = 1, shade = 0.75, blow = 0.1, back = true, look = WHO.aya.look, arms = 'down' } = {}) {
  personF(ctx, x, y, h, { t, back: 1, sit: 1, hair: 'bob', look, turn, nod, away: 1, arms, l, r, shade });
  scaled(ctx, x, y, h / 1000, (c) => {
    c.translate(0, 214 - 1.6 * Math.sin(1.85 * t));
    const [base, lit, dark] = look.flat ? [look.hair, look.hair, look.hair] : ['#f3e2bc', '#fffaf0', '#b58a86'];
    const wave = 10 * Math.sin(1.7 * t);
    const step = (...steps) => (look.flat ? [] : steps);
    const tail = [[10, -800], [52 + 60 * blow, -700], [44 + 130 * blow + 0.5 * wave, -600 - 60 * blow], [34 + 210 * blow + wave, -500 - 130 * blow]];
    form(c, limb(tail, [30, 34, 38, 42], 30), base, ...step(sh(120 + 60 * blow, -640, 30, -640, lit, r), sh(-40, -640, 36, -640, dark, 0.7)));
    form(c, (q) => blob(q, [[-88, -838], [-40, -866], [40, -866], [88, -838], [94, -806], [50, -780], [0, -772], [-50, -780], [-94, -806]]), base, ...step(sh(120, -850, 10, -820, lit, r), sh(-110, -780, -6, -812, dark, 0.75)));
    if (!look.flat) for (const [u, v] of [[-0.6, 0], [0.1, 10], [0.55, -4]]) form(c, limb([[u * 70 - 34, -846 + v], [u * 60, -812 + v], [u * 60 + 40, -794 + v]], [1, 4, 1], 14), rgba(dark, 0.6));
  });
  if (back) scaled(ctx, x, y, h / 1000, (c) => { // the low back of her chair
    form(c, (q) => blob(q, [[-176, -470], [0, -492], [176, -470], [186, -410], [176, -372], [0, -388], [-176, -372], [-186, -410]]), '#7a4a4c', sh(200, -470, 20, -430, '#ffc88a', 0.85 * r), sh(-190, -380, -20, -420, '#3a1e42', 0.8));
    for (const side of [-1, 1]) form(c, limb([[side * 150, -390], [side * 158, -200], [side * 164, 0]], [17, 16, 15], 12), '#7a4a4c', sh(side * 150 + 26, 0, side * 150 - 6, 0, '#ffc88a', 0.8 * r));
  });
}
/** frame 0..1 = the room round the window is there, she 0..1 = she comes in from below */
export function ayaAtWindow(ctx, t, sec, { she = 1, look: glance = 0 } = {}) {
  cosyWall(ctx);
  within(ctx, box(PANE.x, PANE.y, PANE.w, PANE.h), (c) => laneFromAbove(c, sec));
  halo(ctx, PANE.x + 0.5 * PANE.w, PANE.y + 0.5 * PANE.h, 1100, '#ff9f4a', 0.26, { grain: 0.4 });
  paneFrame(ctx, [PANE.x, PANE.y, PANE.w, PANE.h], PANE.bar);
  form(ctx, [[PANE.x - 90, 896], [PANE.x + PANE.w + 90, 896], [PANE.x + PANE.w + 140, 960], [PANE.x - 140, 960]], '#a8647c', sh(0, 880, 0, 966, '#ffd79a', 0.95));
  form(ctx, box(PANE.x - 140, 958, PANE.w + 280, 26), '#6a3a68', sh(0, 990, 0, 958, '#3a1a50', 0.8));
  ayaSeated(ctx, 560, 1560 + 900 * (1 - s2(she)), 1560, { t, turn: glance, nod: -0.35 });
}

// ── 4.51 · evening in the old part of town, under a lantern as large as a house ──────────────────────────────────────
const LANTERN = { x: 760, y: -400, rx: 830, ry: 880, foot: 452 }; // its middle, its size, its lower ring
const lanternArt = () => art('s4b lantern', 1900, 1960, (c) => {
  c.translate(950, 980);
  const { rx, ry } = LANTERN;
  const body = (q) => blob(q, [[-430, -ry], [430, -ry], [690, -0.74 * ry], [rx, -0.3 * ry], [rx, 0.3 * ry], [690, 0.74 * ry], [430, ry - 26], [-430, ry - 26], [-690, 0.74 * ry], [-rx, 0.3 * ry], [-rx, -0.3 * ry], [-690, -0.74 * ry]]);
  form(c, body, '#e08d38', orb(-40, 260, 860, '#ffdf96', 1, 1.1), orb(-60, 420, 520, '#fff2c4', 0.9, 1.2), sh(rx + 30, 0, 330, 0, '#a24a3a', 0.85), sh(-rx - 30, 0, -470, 0, '#b8583a', 0.7), sh(0, -ry, 0, -0.35 * ry, '#a24a3a', 0.8), (q) => {
    // ribs of bamboo under the paper, seen from below: every one hangs through a little more
    for (let i = 0; i < 31; i++) {
      const v = -0.97 + (i / 30) * 1.94;
      const wide = rx * Math.min(1.02, 1.06 * Math.sqrt(Math.max(0, 1 - Math.abs(v) ** 3.1)) + 0.02);
      const y = v * ry;
      const sag = 26 + 84 * (v + 1) / 2;
      const line = (dy) => Array.from({ length: 13 }, (_, k) => { const a = -1 + k / 6; return [a * wide, y + dy + sag * (1 - a * a) - sag * 0.5]; });
      form(q, limb(line(9), Array(13).fill(9), 60), rgba('#b8622e', 0.3));
      form(q, limb(line(0), Array(13).fill(3.4), 60), rgba('#8a3f2c', 0.62));
      form(q, limb(line(-6), Array(13).fill(2.2), 60), rgba('#fff0c0', 0.4));
    }
  });
});
const lanternFoot = () => art('s4b lantern foot', 1100, 420, (c) => { // the wide ring at its lower end, with the name of the place
  c.translate(550, 130);
  form(c, (q) => q.ellipse(0, 96, 452, 92, 0, 0, 7), '#2a1240', orb(0, 100, 380, '#ffcf7a', 0.95));
  form(c, (q) => { q.moveTo(-470, -70); q.bezierCurveTo(-300, 26, 300, 26, 470, -70); q.lineTo(462, 66); q.bezierCurveTo(300, 176, -300, 176, -462, 66); q.closePath(); }, '#3a1c50', sh(-480, 0, -120, 40, '#e39a4c', 0.75), sh(480, 60, 130, 40, '#170a30', 0.8));
  for (const [y, sag] of [[-62, 92], [58, 104]]) form(c, limb(Array.from({ length: 13 }, (_, k) => { const a = -1 + k / 6; return [a * 466, y + 0.9 * sag * (1 - a * a) - 4]; }), Array(13).fill(6), 60), '#e8a94c', sh(-470, 0, 200, 0, '#fff0c0', 0.8));
});
const oldTown = ground('old town', (c) => {
  wash(c, (x, y) => 0.06 + 0.92 * lin(-120, 800, y) ** 1.25 * (0.75 + 0.25 * Math.exp(-(((x - 1180) / 700) ** 2))), [[0, '#2a1746'], [0.35, '#5b2f76'], [0.68, '#b85a78'], [0.86, '#f0934e'], [1, '#ffd68a']], 41);
  // a pagoda and roofs far away, one behind the other
  const eave = (x, y, w, h, up) => (q) => { q.moveTo(x - w, y); q.quadraticCurveTo(x - 0.72 * w, y - 0.1 * h, x - 0.5 * w, y - h); q.lineTo(x + 0.5 * w, y - h); q.quadraticCurveTo(x + 0.72 * w, y - 0.1 * h, x + w, y); q.quadraticCurveTo(x, y + up, x - w, y); q.closePath(); };
  for (let i = 0; i < 5; i++) { const [y, w] = [742 - i * 74, 118 - i * 13]; form(c, box(1420 - 0.52 * w, y - 24, 1.04 * w, 60), '#8a4470', sh(1420 + w, 0, 1420, 0, '#6a3168', 0.7)); form(c, eave(1420, y - 22, w, 30, 8), '#6a3168', sh(1300, 0, 1430, 0, '#d9786a', 0.7)); }
  form(c, limb([[1420, 440], [1420, 340]], [5, 2], 6), '#6a3168');
  for (const side of [-1, 1]) for (let i = 6; i >= 0; i--) { // two rows of shops, larger towards us
    const near = (6 - i) / 6;
    const k = 0.34 * (1 / 0.34) ** near;
    const x = 1180 + side * (150 + 900 * near ** 1.7);
    const [w, top] = [260 * k, 800 - 330 * k];
    const tone = mixHex('#7a3a70', '#38184e', near);
    form(c, box(side < 0 ? x - w : x, top, w, 420 * k), tone, sh(x, 0, x + side * 0.8 * w, 0, mixHex('#e8875a', '#a04a68', near), 0.8));
    form(c, box(side < 0 ? x - 0.86 * w : x + 0.14 * w, top + 150 * k, 0.72 * w, 150 * k), '#ffbe6a', sh(0, top + 320 * k, 0, top + 190 * k, '#e0783c', 0.8));
    for (const u of [0.32, 0.5, 0.68]) form(c, box((side < 0 ? x - w : x) + u * w - 2 * k, top + 146 * k, 5 * k, 160 * k), tone);
    form(c, eave(side < 0 ? x - 0.5 * w : x + 0.5 * w, top + 20 * k, 0.72 * w, 88 * k, 16 * k), mixHex('#54255e', '#241040', near), sh(x - side * 0.3 * w, 0, x + side * 0.5 * w, 0, mixHex('#f0a060', '#c8687a', near), 0.75));
    const [lx, ly] = [x - side * 24 * k, top + 74 * k];
    halo(c, lx, ly, 120 * k, '#ffb35c', 0.6, { grain: 0.4 });
    form(c, (q) => q.ellipse(lx, ly, 22 * k, 30 * k, 0, 0, 7), '#ffb85c', orb(lx, ly, 26 * k, '#fff4cc', 1));
  }
  // the paving, wet from the evening: it holds the light of the lantern
  form(c, [[-60, 1140], [-60, 800], [W + 60, 800], [W + 60, 1140]], '#7a3f72', sh(0, 780, 0, 930, '#ffbf78', 0.85), sh(0, 1160, 0, 960, '#3a1a52', 0.85));
  for (let i = -16; i <= 16; i++) form(c, [[1180 + i * 40, 800], [1180 + i * 40 + 2, 800], [1180 + i * 190 + 9, 1140], [1180 + i * 190 - 3, 1140]], rgba('#3a1a52', 0.42));
  for (let i = 0; i < 11; i++) { const y = 800 + 340 * (i / 11) ** 1.9; form(c, box(-60, y, W + 120, 1 + 5 * (i / 11)), rgba('#3a1a52', 0.4)); }
  halo(c, 760, 960, 760, '#ffb35c', 0.8, { flat: 0.24, grain: 0.6 });
});
/** One post of the gate we stand under, its left edge at x. lit = the light comes from its right */
function gatePost(c, x, w, lit) {
  form(c, box(x, -60, w, 1200), '#4a1f58', sh(lit ? x + w + 20 : x - 20, 0, lit ? x + 40 : x + 130, 0, '#f09a52', 0.95), sh(0, 1160, 0, 760, '#1f0d36', 0.7));
  form(c, box(x - 22, 930, w + 44, 210), '#5e4a80', sh(lit ? x + w + 40 : x - 40, 0, lit ? x + 60 : x + 110, 0, '#ffc583', 0.9), sh(0, 1150, 0, 960, '#241040', 0.8));
  for (const y of [86, 128]) form(c, box(x, y, w, 12), '#d9963e', sh(lit ? x + w : x, 0, lit ? x : x + w, 0, '#ffe6a8', 0.9));
}
const RIGHT_POST = [1768, 220];
const gatePosts = ground('gate posts', (c) => { gatePost(c, -60, 176, true); gatePost(c, ...RIGHT_POST, false); });
const rightPost = ground('right gate post', (c) => gatePost(c, ...RIGHT_POST, false)); // with the same grain
const GINKGO = [[-3, 0, 1], [-36, -30], [-86, -46, 1], [-84, -74], [-56, -98], [-24, -100], [-4, -88, 1], [22, -106], [58, -94], [84, -70], [88, -42, 1], [38, -28], [3, 0, 1]];
/** A few golden leaves of the ginkgo trees come down, from the right */
function leavesFall(ctx, t, seed, n = 9) {
  const r = prng(seed);
  for (let i = 0; i < n; i++) {
    const [x0, start, time, size, speed] = [W * (0.1 + 1.1 * r()), r(), 6.5 + 4 * r(), 0.2 + 0.2 * r(), 0.7 + 0.6 * r()];
    const u = (start + t / time) % 1;
    const swing = Math.sin(2.1 * speed * t + 7 * i);
    scaled(ctx, x0 - 460 * u + 70 * swing, -60 + (H + 120) * u + 16 * Math.cos(4.2 * speed * t + 14 * i), size, (c) => {
      c.scale(0.35 + 0.65 * Math.abs(Math.cos(1.7 * speed * t + i)), 1);
      form(c, limb([[0, 0], [5, 26], [-3, 48]], [3, 2.5, 2], 8), '#c8843a');
      form(c, (q) => blob(q, GINKGO), '#ffc65a', sh(-80, -120, 10, -50, '#fff2b8', 0.9), sh(70, 0, 0, -60, '#c8703a', 0.6));
      for (const [px, py] of [[-52, -70], [-18, -82], [22, -84], [56, -66]]) form(c, limb([[0, -6], [px, py]], [2, 0.8], 6), rgba('#c8703a', 0.5));
    }, 0.9 * swing + i);
  }
}
/** Where the small robot sits on a visitor seen from behind: x, y = feet, h = height → [x, y, its height] */
const perchOf = (x, y, h) => [x + 0.118 * h, y - 0.785 * h, 0.2 * h];
/** The shadow of something, drawn once: 1000 units high, its foot in the middle. Dark at the foot, thin at the tip. draw(c, colour) = the flat thing */
const shadeOf = (key, draw, blur = 16) => soft(`s4b shade ${key}`, 1300, 1200, (c) => {
  c.translate(650, 1100);
  draw(c, '#3a1244');
  const g = c.createLinearGradient(0, 0, 0, -1050);
  g.addColorStop(0, '#000000');
  g.addColorStop(1, 'rgba(0,0,0,0.28)');
  c.globalCompositeOperation = 'destination-in';
  c.fillStyle = g;
  c.fillRect(-650, -1100, 1300, 1200);
}, blur);
/** That shadow on the floor from foot to tip, both in px. wide = px of 1000 units across */
function lies(c, foot, tip, wide, picture, a = 0.62) {
  c.save();
  c.globalAlpha *= a;
  c.transform(wide / 1000, 0, (foot[0] - tip[0]) / 1000, (foot[1] - tip[1]) / 1000, ...foot);
  c.drawImage(picture, -650, -1100, 1300, 1200);
  c.restore();
}
/** The visitor from behind, walking away from us, on one shoulder the small robot. (x, y) = feet, h = height, ph = walk */
function guestWalks(ctx, x, y, h, t, { ph = 0, amp = 1, turn = 0, l = 1, r = 0.7, shadow = 1, robot = {} } = {}) {
  if (shadow) { // the sun is down behind the houses, what it leaves is long
    const step = amp > 0 ? Math.round((((ph % 1) + 1) % 1) * 8) % 8 : 0;
    lies(ctx, [x, y], [x + 0.42 * h, y + 0.62 * h], h, shadeOf(`visitor ${step}`, (c, colour) => {
      personF(c, 0, 0, 1000, { ph: step / 8, amp: 1, back: 1, look: flatLook(colour), hair: GUEST.hair });
      little(c, ...perchOf(0, 0, 1000), { yaw: 180, flat: colour });
    }), 0.9);
  }
  const sway = -0.011 * amp * h * Math.sin(TAU * ph);
  const drop = amp * h * (0.007 - 0.015 * Math.abs(Math.sin(TAU * ph)));
  personF(ctx, x, y, h, { t, ph, amp, back: 1, look: GUEST.look, hair: GUEST.hair, turn, l, r, shade: 0.7 });
  const [px, py, size] = perchOf(x + sway, y + drop, h);
  little(ctx, px, py, size, { yaw: 180, eyes: 1, t, sway: 0.5 * amp * Math.sin(TAU * ph + 0.6), l, r, shade: 0.5, ...robot });
}
/**
 * 4.50 → 4.51: down to the amber hood of the rickshaw. While we come nearer a light goes on under its cloth, its hoops become the ribs of the lantern, and when it fills the picture we stand in front of the lantern.
 * It has the outline of the lantern anyway, so the paper is only ever seen inside the hood: the lane never shines through it. ride = rideAt() of the rickshaw, lantern(c) = the picture the hood turns into
 */
export function intoTheHood(ctx, u, before, lantern, { x, y, turn }) {
  const [FULL, LOW] = [20, 38]; // how many times nearer we come until the hood reaches beyond every corner, how far its middle lies below its axle
  const dive = s2(lin(0, 0.6, u));
  if (dive >= 1) return void lantern(ctx);
  const zoom = FULL ** dive;
  const lit = s2(lin(0.29, 0.45, u));
  ctx.save();
  ctx.translate(mix(x, W / 2, s2(dive)), mix(y, H / 2, s2(dive)));
  ctx.rotate(-turn * s2(dive));
  ctx.scale(zoom, zoom);
  ctx.translate(-x + LOW * Math.sin(turn) * dive, -y - LOW * Math.cos(turn) * dive);
  withUnit(zoom, () => before(ctx));
  if (lit > 0) {
    ctx.translate(x, y);
    ctx.rotate(turn);
    ctx.scale(HOOD, HOOD);
    within(ctx, hoodShape(1), (c) => {
      c.scale(1 / HOOD, 1 / HOOD);
      c.translate(0, LOW);
      c.scale(1 / FULL, 1 / FULL);
      c.translate(-W / 2, -H / 2);
      withUnit(zoom / FULL, () => onItsPage(c, lit, lantern));
    });
  }
  ctx.restore();
}
/** down 0..1 = how far the camera has come down from the paper of the lantern to the street, title 0..1, ph = steps the guest has walked */
export function underLantern(ctx, t, { down = 1, title = 1, ph = 0, guest = true, push = 0 } = {}) {
  const fall = (1 - down) * 760; // what is near moves more
  const zoom = (1 + 0.05 * push) * 1.75 ** (1 - down);
  placed(ctx, [960, 620], zoom, [mix(LANTERN.x, 960, down), 620], (c) => { // with down = 0 the middle of the paper is the middle of the picture, as in the hood it comes from
    if (fall > 0) { c.fillStyle = '#331450'; c.fillRect(-W, -H, 3 * W, 3 * H); }
    oldTown(c, 0, 0.62 * fall);
    if (guest) { c.save(); c.translate(0, 0.72 * fall); guestWalks(c, 1236, 958 - 12 * ph, 316 - 7 * ph, t, { ph, robot: { yaw: 180 - 62 * s2(lin(1, 1.9, ph)) } }); c.restore(); }
    c.save(); c.translate(0, fall); leavesFall(c, t, 5); c.restore(); // behind the lantern, so none lies over its letters
    c.save();
    c.translate(LANTERN.x, LANTERN.y - 900 + fall);
    c.rotate(0.013 * Math.sin(1.15 * t));
    c.translate(0, 900);
    halo(c, 0, 260, 1500, '#ff9f45', 0.42, { grain: 0.4 });
    c.drawImage(lanternArt(), -950, -980);
    const flame = 0.5 + 0.5 * Math.sin(2.3 * t) * Math.sin(3.7 * t);
    halo(c, -40, 330, 760, '#ffe2a0', 0.2 + 0.1 * flame, { grain: 0.2 });
    c.translate(0, LANTERN.foot - LANTERN.y);
    c.drawImage(lanternFoot(), -550, -130);
    if (title > 0) arched(c, 'OLD TOKYO', 0, 74, 460, 100, { size: 68, sp: 17, a: title }); // the source names no district
    c.restore();
    if (down > 0) gatePosts(c, 0, 1.1 * fall); // before that they stand outside the picture
  });
}
/** Letters along the lower edge of a round ring: every one stands on its own spot of the curve */
function arched(c, text, x, y, half, sag, { size, a = 1, color = '#ffe2a0', sp = 9 }) {
  const style = { size, font: 'sans', weight: 600 };
  const wide = [...text].map((letter) => widthOf(c, letter, style) + sp);
  const total = wide.reduce((sum, w) => sum + w, 0) - sp;
  let left = -total / 2;
  [...text].forEach((letter, i) => {
    const middle = left + (wide[i] - sp) / 2;
    const u = middle / half;
    c.save();
    c.translate(x + middle, y + 0.75 * sag * (1 - u * u) - 0.75 * sag);
    c.rotate(Math.atan((-1.5 * sag * u) / half));
    type(c, letter, 0, 0.36 * size, { ...style, align: 'center', color, a: clamp(1.8 * a - (0.8 * i) / text.length) });
    c.restore();
    left += wide[i];
  });
}

// ── 4.52 · on one shoulder ───────────────────────────────────────────────────────────────────────────────────────────
const SHOULDER_VIEW = { x: 560, y: 2068, h: 1760 };
const YARD = { at: [1300, 560], zoom: (push) => 1 + 0.11 * push }; // how the camera comes nearer in there
/** Where the visitor stands in the picture then: [x, y of the feet, height] */
export const visitorAt = (push) => { const [z, [x, y]] = [YARD.zoom(push), YARD.at]; return [x + (SHOULDER_VIEW.x - x) * z, y + (SHOULDER_VIEW.y - y) * z, SHOULDER_VIEW.h * z]; };
const LIONS = { y: 802, h: 446, left: 1142, right: 1716 };
const STONE = ['#8d7fae', '#ffdca4', '#43306e'];
/** A stone lion, sitting, looking to the right. Units: 1000 = its height, origin on its plinth */
const LION = [[300, 0, 1], [336, -46], [262, -104], [236, -330], [280, -450], [380, -520], [440, -640], [424, -790], [312, -900], [120, -962], [-60, -900], [-150, -740], [-214, -560], [-318, -380], [-366, -190], [-330, 0, 1]];
function lionCurl(c, x, y, r, dir = 1) {
  form(c, (q) => q.arc(x, y, r, 0, 7), STONE[0], sh(x - r, y - r, x + 0.2 * r, y, STONE[1], 0.75), sh(x + r, y + r, x, y, STONE[2], 0.75));
  form(c, limb(Array.from({ length: 16 }, (_, i) => { const a = dir * (0.5 * i) + 1; const k = 0.78 * r * (1 - i / 17); return [x + k * Math.cos(a), y + k * Math.sin(a)]; }), Array(16).fill(0.075 * r), 40), rgba(STONE[2], 0.8));
}
function stoneLion(c, alert = 0) {
  const lit = [sh(-420, -500, -60, -420, STONE[1], 0.35), sh(0, -1080, 0, -700, STONE[1], 0.4), sh(520, -500, 200, -420, STONE[1], 0.8), sh(-60, 60, -40, -330, STONE[2], 0.75)];
  for (const [x, y, r] of [[-392, -330, 92], [-436, -470, 74], [-404, -590, 52]]) lionCurl(c, x, y, r, -1); // its tail
  form(c, (q) => blob(q, LION), STONE[0], ...lit);
  form(c, (q) => blob(q, [[-330, -10], [-350, -220], [-210, -380], [-30, -300], [20, -120], [-20, -10]]), STONE[0], sh(-120, -400, -140, -160, STONE[1], 0.5), sh(60, 10, -160, -160, STONE[2], 0.7)); // its haunch
  form(c, (q) => blob(q, [[-160, 0, 1], [-140, -70], [20, -86], [66, -40], [60, 0, 1]]), STONE[0], sh(40, -100, 10, -30, STONE[1], 0.7));
  form(c, limb([[262, -110], [250, -300], [200, -450]], [8, 9, 4], 14), rgba(STONE[2], 0.6));
  for (const [x, y, r, d] of [[-70, -560, 92, 1], [30, -430, 84, -1], [150, -520, 78, 1], [-100, -720, 88, -1], [40, -650, 96, 1], [-30, -840, 86, 1], [110, -800, 84, -1], [210, -650, 66, 1]]) lionCurl(c, x, y, r, d);
  form(c, (q) => blob(q, [[214, -790], [330, -806], [424, -770], [470, -690], [474, -590], [420, -500], [310, -476], [226, -540]]), STONE[0], sh(560, -660, 330, -650, STONE[1], 0.85), sh(300, -430, 330, -580, STONE[2], 0.75)); // broad face
  form(c, (q) => blob(q, [[268, -560], [330, -590], [400, -572], [462, -592], [456, -548], [404, -520], [320, -512]]), '#2a1546'); // open mouth with its fangs
  for (const [fx, fy] of [[330, -586], [428, -584]]) form(c, [[fx - 13, fy], [fx + 13, fy], [fx + 2, fy + 34]], '#f3e3cc');
  form(c, (q) => blob(q, [[250, -600], [330, -640], [440, -650], [478, -620], [440, -596], [380, -600], [320, -580]]), STONE[0], sh(520, -660, 380, -610, STONE[1], 0.9), sh(300, -560, 330, -610, STONE[2], 0.6)); // upper lip
  form(c, (q) => q.ellipse(452, -676, 34, 25, 0.2, 0, 7), '#4a3474', sh(480, -700, 446, -676, STONE[1], 0.8));
  form(c, (q) => q.ellipse(366, -722, 34, 34 * (0.8 + 0.2 * alert), 0, 0, 7), '#f3e3cc', sh(330, -690, 366, -722, STONE[2], 0.7));
  form(c, (q) => q.arc(378, -720, 14, 0, 7), '#22123c');
  form(c, limb([[270, -770], [340, -786], [420, -752]], [22, 30, 18], 16), STONE[0], sh(400, -830, 340, -770, STONE[1], 0.9), sh(330, -740, 340, -776, STONE[2], 0.6)); // brow
  form(c, limb([[250, -866], [196, -954], [136, -900]], [44, 26, 40], 12), STONE[0], sh(260, -960, 190, -880, STONE[1], 0.8)); // ear
}
const lionArt = () => art('s4b lion', 1100, 1180, (c) => { c.translate(560, 1080); stoneLion(c); });
/** One of the two: side −1 = the left one, looks right */
function lionAt(ctx, side) {
  ctx.save();
  ctx.translate(side < 0 ? LIONS.left : LIONS.right, LIONS.y);
  ctx.scale(((side < 0 ? 1 : -1) * LIONS.h) / 1000, LIONS.h / 1000);
  ctx.drawImage(lionArt(), -560, -1080);
  ctx.restore();
}
const templeYard = ground('temple yard', (c) => {
  wash(c, (x, y) => 0.1 + 0.86 * lin(-200, 860, y) ** 1.3, [[0, '#331a52'], [0.35, '#6a3480'], [0.66, '#c2607e'], [0.86, '#f39a54'], [1, '#ffdc94']], 45);
  // houses of the town behind the wall, all their windows dark
  const r = prng(17);
  for (const [x, w, top] of [[900, 300, 430], [1190, 250, 330], [1770, 260, 300], [1430, 350, 96]]) {
    form(c, box(x, top, w, 800), '#5a2c70', sh(x - 40, 0, x + 0.7 * w, 0, '#9a4c80', 0.7), sh(0, 1000, 0, 560, '#c8687c', 0.7));
    form(c, box(x - 10, top - 14, w + 20, 18), '#432058');
    for (let i = 0; i < Math.floor(w / 78); i++) for (let k = 0; k < 7; k++) if (x !== 1430 || k > 2) form(c, box(x + 26 + i * 78, top + 44 + k * 84, 42, 52), rgba('#2c1444', 0.5 + 0.3 * r()));
  }
  // the long wall of the temple with its roof, and the yard
  form(c, box(-80, 600, W + 160, 260), '#b8647a', sh(700, 0, 1500, 0, '#e8946a', 0.6), sh(0, 900, 0, 700, '#6a3074', 0.7));
  form(c, [[-80, 560], [W + 80, 560], [W + 80, 624], [-80, 624]], '#3d1f58', sh(0, 552, 0, 616, '#d9786a', 0.6));
  for (let x = -60; x < W + 80; x += 44) form(c, box(x, 560, 8, 64), rgba('#22103a', 0.6));
  form(c, box(-80, 846, W + 160, 320), '#7a3f72', sh(0, 830, 0, 1000, '#ffbf78', 0.8), sh(0, 1180, 0, 1000, '#3a1a52', 0.85));
  for (let i = -14; i <= 14; i++) form(c, [[1100 + i * 70, 846], [1103 + i * 70, 846], [1108 + i * 210, 1140], [1096 + i * 210, 1140]], rgba('#3a1a52', 0.35));
  for (const y of [868, 908, 974, 1070]) form(c, box(-80, y, W + 160, 3), rgba('#3a1a52', 0.35));
  for (const x of [LIONS.left, LIONS.right]) { // plinths and the shadows the low sun draws
    form(c, [[x - 210, 950], [x + 250, 950], [x + 470, 1010], [x + 20, 1010]], rgba('#2a1040', 0.45));
    form(c, box(x - 226, LIONS.y - 4, 452, 34), '#9a8ab8', sh(0, LIONS.y - 10, 0, LIONS.y + 26, '#ffe2b0', 0.9));
    form(c, box(x - 200, LIONS.y + 30, 400, 122), '#7d6ca2', sh(x - 260, 0, x + 40, 0, '#ffc98c', 0.75), sh(0, LIONS.y + 170, 0, LIONS.y + 60, '#3d2a66', 0.7));
  }
});
const HOME_LIGHT = { x: 1454, y: 122, w: 302, h: 230 }; // it takes the whole upper floor of the house
/** The one bright window above the town: she sits in it. on 0..1 = her light, point 0..1 = she shows something with the same arm as the robot, turn −1..1 = her head goes with the head of the robot, flare 0..1 = the light swells once */
function farWindow(ctx, t, on, { point = 0, turn = 0, flare = 0 } = {}) {
  const { x, y, w, h } = HOME_LIGHT;
  const k = w / 208;
  if (on > 0) halo(ctx, x + w / 2, y + h / 2, 400 + 90 * flare, '#ffb65c', (0.7 + 0.25 * flare) * on, { grain: 0.4 });
  form(ctx, box(x - 12, y - 12, w + 24, h + 24), '#3d1f58', sh(x - 14, y - 14, x + 60, y + 60, '#e8b088', 0.7 * on));
  form(ctx, box(x, y, w, h), mixHex('#2c1444', '#ffce7c', Math.round(on * 16) / 16), on > 0.4 && orb(x + 0.4 * w, y + 0.55 * h, 240, '#fff4cc', on), (c) => {
    if (on <= 0.02) return;
    c.globalAlpha *= on;
    const { look } = WHO.aya;
    const [bx, by, bh] = [x + 78 * k, y + h + 96 * k, 262 * k];
    personF(c, bx, by, bh, { t, sit: 1, look, hair: 'bob', arms: 'none', turn: 0.45 + 0.5 * turn, l: 0.5, r: 0.9, shade: 0.4 });
    const up = mix(0.62, -0.52, point) + 0.05 * Math.sin(5 * t) * point;
    const [sx, sy] = [bx + 24 * k, by - 0.545 * bh];
    const elbow = [sx + mix(20, 34, point) * k, sy + mix(24, 4, point) * k];
    const wrist = [elbow[0] + 36 * k * Math.cos(up), elbow[1] + 36 * k * Math.sin(up)];
    const onHand = (along, over) => [wrist[0] + k * (along * Math.cos(up) + over * Math.sin(up)), wrist[1] + k * (along * Math.sin(up) - over * Math.cos(up))];
    const tone = mixHex(look.skin[0], look.skin[2], 0.55); // against the light: her hand is as dark as her face, or it is lost before the window
    const long = mix(12, 24, point); // the finger that shows the way
    for (const [tip, over, r] of [[long, 2.4, 2.5], [mix(6, 5, point), 9, 2.3]]) form(c, limb([onHand(-2, 0.4 * over), onHand(0.55 * tip, over), onHand(tip, over)], [3 * k, 2.6 * k, r * k], 10), tone);
    form(c, limb([onHand(-8, 0), onHand(3, 0), onHand(9, -1)], [5 * k, 6.6 * k, 5.4 * k], 10), tone, sh(...onHand(4, 12), ...onHand(4, 1), look.skin[1], 0.7));
    form(c, limb([[sx, sy], elbow, onHand(-7, 0)], [12 * k, 10 * k, 7.4 * k], 16), look.coat[0], sh(sx, sy - 20 * k, sx, sy + 6 * k, '#ffd67a', 0.5));
    form(c, box(x - 4, y + h - 36 * k, w + 8, 40 * k), '#7a4a6c', sh(0, y + h - 40 * k, 0, y + h - 14 * k, '#ffe0a8', 0.9)); // the sill
  });
  form(ctx, box(x + 0.66 * w - 4, y, 8, h), '#3d1f58');
}
/**
 * turn −1..1 = the robot's head, face = degrees its body has turned to the right, tilt like a parrot, point 0..1 = its arm shows the lions, ph, amp = the visitor's walk
 * home 0..1 = her window lights up, line 0..1 = the thread runs from her down to the robot, flare 0..1 = her light swells
 * part: 'ground' | 'people' draws only that, drift = px the ground still stands too far to the right, gone = px the visitor has left to the left
 */
export function onOneShoulder(ctx, t, { face = 0, turn = 0, tilt = 0, nod = 0, point = 0, home = 0, line = 0, flare = 0, amp = 0, ph = 0, push = 0, part = null, drift = 0, gone = 0 } = {}) {
  if (part !== 'people') placed(ctx, YARD.at, YARD.zoom(push), YARD.at, (c) => {
    templeYard(c, drift, 0);
    c.translate(drift, 0);
    farWindow(c, t, home, { point, turn: turn + 0.6 * tilt, flare });
    if (line > 0) { // from her hand down to the crown of the robot, never to its eye: that would be a beam it sends out
      const [px, py, size] = perchOf(SHOULDER_VIEW.x, SHOULDER_VIEW.y, SHOULDER_VIEW.h);
      thread(c, [HOME_LIGHT.x + 0.16 * HOME_LIGHT.w, HOME_LIGHT.y + 0.84 * HOME_LIGHT.h], [px + 0.03 * size - gone, py - 0.9 * size], { slack: 0.02, sway: 5, t, width: 4.2, grown: s2(line), pulse: line >= 1 ? [(0.8 * t) % 1, (0.8 * t + 0.5) % 1] : 0.97 * s2(line) });
    }
    for (const side of [-1, 1]) lionAt(c, side);
    for (const x of [LIONS.left, LIONS.right]) halo(c, x - 60, 700, 420, '#ffb35c', 0.16 + 0.12 * point, { grain: 0.4 });
    leavesFall(c, t, 18); // none of them falls past her window
  });
  if (part === 'ground') return;
  halo(ctx, SHOULDER_VIEW.x + 300, 560, 700, '#ffb35c', 0.14, { grain: 0.4 });
  const [x, y, h] = visitorAt(push);
  guestWalks(ctx, x - gone, y, h, t, { ph, amp, turn: 0.25 * point, shadow: 0, l: 0.5, r: 1, robot: { yaw: 180 - face, turn, tilt, nod, arms: [0.6 * point, 0], l: 0.45, r: 1, shade: 0.55 } });
}

// ── 4.53, 4.54 · two wrestlers like mountains, and a handful of salt ─────────────────────────────────────────────────
export const RING = { left: 660, right: 1260, y: 812, h: 716, aside: 520, aya: [960, 1190, 460] };
const FIGHTERS = [
  { skin: ['#c98a62', '#ffdca0', '#6a3350'], belt: ['#2f56b8', '#9dc0ff', '#16286e'], hair: '#1c1030' },
  { skin: ['#b8764f', '#ffc988', '#552a4c'], belt: ['#2f8f7a', '#a8efd0', '#12494c'], hair: '#1c1030' },
];
/** The outline of his body, looking to the right, as many hard corners as the lion has. Units: 1000 = his height as he leans, origin on the ground */
const FIGHTER_BODY = [[-170, -300, 1], [60, -320], [220, -420], [330, -590], [360, -760], [280, -890], [120, -960], [-60, -950], [-220, -880], [-340, -750], [-410, -580], [-400, -430], [-330, -330], [-280, -305], [-230, -300], [-200, -300, 1]];
/** swing = how far the stiff cords in front of his belt have swung, in his units */
function fighter(c, who, { t = 0, push = 0, breath: big = 1, swing = 0 } = {}) {
  const { skin, belt, hair } = FIGHTERS[who];
  const back = [sh(-460, -760, -170, -600, skin[1], 0.9), sh(-100, -1040, -60, -760, skin[1], 0.75)];
  const swell = 8 * big * Math.sin(2.4 * t + 2 * who);
  const leg = (points, radii, far) => {
    form(c, limb(points, radii, 40), far ? mixHex(skin[0], skin[2], 0.55) : skin[0], sh(points[1][0] - 190, 0, points[1][0] - 20, 0, skin[1], far ? 0.3 : 0.8), sh(points[2][0] + 160, 40, points[1][0] - 20, -260, skin[2], 0.75));
    const [fx, fy] = points[2];
    form(c, (q) => blob(q, [[fx - 76, fy + 12], [fx - 40, fy - 34], [fx + 40, fy - 24], [fx + 138, fy + 14], [fx + 150, fy + 44, 1], [fx - 76, fy + 44, 1]]), far ? mixHex(skin[0], skin[2], 0.55) : skin[0], sh(fx - 80, fy - 40, fx + 40, fy, skin[1], 0.6), sh(fx + 60, fy + 70, fx + 20, fy, skin[2], 0.8));
  };
  leg([[60, -330], [250, -220], [230, -46]], [160, 122, 66], true); // the far leg stands in front
  leg([[-170, -350], [-330, -200], [-430, -46]], [182, 132, 70], false);
  const body = FIGHTER_BODY.map(([x, y, corner]) => [x + (y < -500 ? push * 26 : 0), y - (y < -700 ? swell : 0), corner]);
  form(c, (q) => blob(q, body), skin[0], ...back, sh(380, -260, 40, -560, skin[2], 0.8));
  form(c, limb([[-170, -560], [40, -470], [250, -560]], [3, 9, 3], 24), rgba(skin[2], 0.55)); // the fold under his chest and over his belly
  form(c, limb([[-60, -830], [-110, -700], [-70, -590]], [2, 9, 2], 24), rgba(skin[2], 0.5));
  // the belt, its knot at his back, the stiff cords that hang from its front and rattle when the two meet
  const band = [[-404, -424], [-260, -372], [-60, -346], [120, -366], [226, -428]];
  for (let i = 0; i < 9; i++) {
    const [x, y] = [-64 + i * 29, -346 - 40 * lin(3, 8, i) ** 1.4];
    const out = (i - 4) * 5 + swing * (0.75 + 0.25 * Math.sin(2.4 * i)) + 3 * Math.sin(1.6 * t + 0.7 * i + who);
    const cord = [[x, y], [x + 0.36 * out, y + 104], [x + out, y + 176 - 0.0016 * out * out]];
    form(c, limb(cord, [9, 8.5, 8], 12), i % 2 ? belt[0] : mixHex(belt[0], belt[2], 0.45), sh(x - 14, 0, x + 6, 0, belt[1], 0.7), sh(0, y + 200, 0, y + 90, belt[2], 0.5));
  }
  form(c, limb(band, [46, 50, 52, 50, 44], 40), belt[0], sh(-440, -470, -200, -390, belt[1], 0.85), sh(240, -340, 0, -350, belt[2], 0.7));
  for (const off of [-16, 8]) form(c, limb(band.map(([x, y]) => [x, y + off]), Array(5).fill(3), 40), rgba(belt[2], 0.55));
  form(c, (q) => q.ellipse(-398, -440, 46, 62, 0.3, 0, 7), belt[0], sh(-450, -490, -390, -430, belt[1], 0.9));
  // his head, cheek to cheek with the other one, the hair tied up on top
  const [hx, hy] = [316 + 20 * push, -930 - 0.4 * swell]; // so far in front that both heads touch when their chests do, and no further
  form(c, limb([[hx - 60, hy - 96], [hx - 116, hy - 128], [hx - 40, hy - 140]], [26, 30, 22], 20), hair, sh(hx - 160, hy - 170, hx - 70, hy - 120, skin[1], 0.35));
  form(c, (q) => blob(q, [[hx - 118, hy + 20], [hx - 110, hy - 70], [hx - 20, hy - 124], [hx + 70, hy - 96], [hx + 104, hy - 10], [hx + 70, hy + 80], [hx - 20, hy + 112], [hx - 100, hy + 80]]), skin[0], sh(hx - 160, hy - 60, hx, hy, skin[1], 0.7), sh(hx + 40, hy + 140, hx, hy + 10, skin[2], 0.7));
  form(c, (q) => blob(q, [[hx - 124, hy + 16], [hx - 118, hy - 74], [hx - 20, hy - 132], [hx + 74, hy - 104], [hx + 88, hy - 60], [hx + 10, hy - 62], [hx - 40, hy - 24], [hx - 64, hy + 30]]), hair, sh(hx - 170, hy - 110, hx - 60, hy - 60, skin[1], 0.4));
  form(c, (q) => q.ellipse(hx - 48, hy + 22, 20, 30, 0.1, 0, 7), skin[0], sh(hx - 20, hy + 40, hx - 56, hy + 10, skin[2], 0.7));
}
/** His near arm: gripping = round the other one, throwing 0..1 = it goes up and lets the salt fly */
export const fighterHand = (push, up, rest = 0) => [mix(560 + 20 * push, 640, up) - 190 * rest, mix(-640, -905, up) + 210 * rest];
function fighterArm(c, who, push, up, rest) {
  const { skin } = FIGHTERS[who];
  const shoulder = [150 + 26 * push, -800];
  const wrist = fighterHand(push, up, rest);
  if (who === 1) wrist[0] -= 140 * (1 - up); // his hand lies behind the arm of the other one, no fingertips look out beside it
  const elbow = [mix(330, 400, up) - 40 * rest, mix(-600, -700, up) + 30 * rest];
  form(c, limb([shoulder, elbow, wrist], [118, 92, 52], 40), skin[0], sh(shoulder[0] - 60, -960, shoulder[0] + 60, -760, skin[1], 0.85), sh(420, Math.max(elbow[1], wrist[1]) + 150, 360, Math.max(elbow[1], wrist[1]) - 50, skin[2], 0.75));
  const way = Math.atan2(wrist[1] - elbow[1], wrist[0] - elbow[0]);
  const at = (u, v) => [wrist[0] + u * Math.cos(way) - v * Math.sin(way), wrist[1] + u * Math.sin(way) + v * Math.cos(way)];
  const open = 0.35 + 0.65 * up;
  for (const [v, long] of [[-46, 92], [-16, 116], [16, 112], [46, 90]]) form(c, limb([at(40, v * 0.8), at(40 + 0.6 * long, v * (1 + 0.3 * open)), at(40 + long, v * (1 + 0.5 * open) + 40 * (1 - open))], [26, 25, 20], 16), skin[0], sh(...at(60, v - 40), ...at(60, v + 6), skin[1], 0.7));
  form(c, limb([at(6, -44), at(46, -92), at(84, -104)], [28, 25, 19], 14), skin[0], sh(...at(40, -140), ...at(46, -84), skin[1], 0.8));
  form(c, (q) => blob(q, [at(-30, 40), at(-26, -46), at(40, -66), at(74, -30), at(74, 34), at(36, 62)]), skin[0], sh(...at(20, -110), ...at(20, 0), skin[1], 0.7));
}
const arena = ground('sumo hall', (c) => {
  wash(c, (x, y) => 0.05 + 0.95 * Math.exp(-(((x - 960) / (300 + 0.75 * Math.max(0, y))) ** 2)) * (0.45 + 0.5 * lin(0, 900, y)), [[0, '#1f0f3c'], [0.3, '#4b2468'], [0.6, '#a04a74'], [0.85, '#ec8e50'], [1, '#ffd78e']], 51, 0.34);
  // the rows of people in the dark, only their edges catch light
  const r = prng(23);
  for (let row = 0; row < 7; row++) for (let i = 0; i < 44; i++) {
    const k = 0.5 + 0.12 * row;
    const [x, y] = [i * 46 - 30 + 22 * (row % 2) + 10 * r(), 400 + row * 62 + 8 * r()];
    if (Math.abs(x - 960) < 60) continue;
    const near = Math.exp(-(((x - 960) / 620) ** 2));
    const tone = ['#3a1e5e', '#4a2466', '#33205a', '#54285e'][Math.floor(r() * 4)];
    form(c, (q) => { q.ellipse(x, y + 44 * k, 34 * k, 40 * k, 0, Math.PI, 0); q.closePath(); }, tone, sh(x < 960 ? x + 40 * k : x - 40 * k, y, x, y + 10, '#e08a64', 0.15 + 0.7 * near));
    form(c, (q) => q.arc(x, y - 10 * k, 17 * k, 0, 7), mixHex(tone, '#8a4a5a', 0.4), sh(x < 960 ? x + 22 * k : x - 22 * k, y - 30 * k, x, y, '#ffc27c', 0.2 + 0.7 * near));
  }
  // the ring of clay with its straw rope
  form(c, (q) => { q.ellipse(960, 846, 1220, 118, 0, 0, 7); }, '#c98850', sh(960, 720, 960, 900, '#ffdf9e', 0.9));
  form(c, [[-260, 846], [2180, 846], [2320, 1160], [-400, 1160]], '#9a5a4a', sh(0, 830, 0, 950, '#f0b070', 0.9), sh(0, 1160, 0, 960, '#3a1a4c', 0.9));
  form(c, (q) => { q.ellipse(960, 846, 1220, 118, 0, 0, 7); }, '#d49a5c', sh(0, 980, 0, 800, '#8a4c48', 0.55), sh(560, 0, 900, 0, '#ffe2a4', 0.0));
  c.strokeStyle = '#f3dba6'; c.lineWidth = 20; c.beginPath(); c.ellipse(960, 838, 1080, 86, 0, 0, 7); c.stroke();
  c.strokeStyle = rgba('#8a5a3c', 0.5); c.lineWidth = 3; c.setLineDash([10, 16]); c.beginPath(); c.ellipse(960, 838, 1080, 86, 0, 0, 7); c.stroke(); c.setLineDash([]);
});
/** Clay dust that the blow throws up: since = seconds after it */
function clayDust(ctx, since) {
  if (since <= 0 || since > 2.2) return;
  const r = prng(77);
  for (let i = 0; i < 46; i++) {
    const side = i % 2 ? 1 : -1;
    const [far, high, late] = [120 + 700 * r(), 60 + 260 * r(), 0.16 * r()];
    const u = lin(late, 1.5 + 0.6 * r(), since);
    const go = 1 - (1 - u) ** 2.4;
    halo(ctx, 960 + side * far * go, 830 - high * go + 90 * u * u, 50 + 120 * go, '#ffcf92', 0.4 * Math.min(1, u * 9) * (1 - u) ** 1.2, { grain: 0.8, op: 'source-over' });
  }
}
/**
 * gap = px that still lie between the two, hit = seconds since they met (negative before), apart 0..1 = they have let go of each other and stand aside, thrown 0..1 = the right one throws his salt
 * salt(ctx) draws what flies between them and Aya
 */
export function sumoHall(ctx, t, { gap = 0, hit = -1, apart = 0, thrown = 0, salt = null } = {}) {
  const quake = hit > 0 ? 26 * Math.exp(-3.6 * hit) : 0;
  const shake = [quake * Math.sin(47 * hit), 0.8 * quake * Math.sin(61 * hit + 1)];
  placed(ctx, [960 + shake[0], 540 + shake[1]], 1 + 0.0014 * quake, [960, 540], (c) => {
    arena(c);
    const push = hit > 0 ? Math.exp(-5 * hit) * Math.cos(16 * hit) : 0;
    const place = (side) => (side < 0 ? RING.left - gap / 2 - RING.aside * s2(apart) : RING.right + gap / 2 + RING.aside * s2(apart));
    for (const side of [-1, 1]) form(c, (q) => q.ellipse(place(side) - side * 40, RING.y + 22, 400, 34, 0, 0, 7), rgba('#4a1f48', 0.6));
    const draw = (side, what) => scaled(c, place(side), RING.y, RING.h / 1000, (q) => what(q, side < 0 ? 0 : 1, -push * 1.5, side < 0 ? 0 : s2(thrown), side < 0 ? s2(apart) : 0), 0, side > 0);
    const swing = (hit > 0 ? 62 * Math.exp(-2.2 * hit) * Math.sin(12 * hit) : -26 * lin(330, 0, gap) * lin(0, 60, gap)) - 26 * Math.sin(Math.PI * apart);
    draw(1, (q, who, p) => fighter(q, who, { t, push: p, swing }));
    draw(-1, (q, who, p) => fighter(q, who, { t, push: p, swing }));
    draw(1, fighterArm);
    draw(-1, fighterArm);
    clayDust(c, hit);
    halo(c, 960, 60, 900, '#ffcf7a', 0.3 + 0.1 * apart, { grain: 0.4 });
    if (apart > 0) { c.fillStyle = rgba('#2a1244', 0.34 * s2(apart)); c.fillRect(-80, -80, W + 160, H + 160); }
    salt?.(c);
  });
  {
    const [ax, ay, ah] = RING.aya;
    const wind = hit > 0 ? Math.min(1, hit * 6) * Math.exp(-1.1 * hit) : 0;
    ayaSeated(ctx, ax + 0.5 * shake[0], ay + 0.6 * shake[1], ah, { t: t + 4 * wind * Math.sin(3 * t), blow: 0.1 + 1.3 * wind, nod: 0.6, l: 0.8, r: 0.9, shade: 0.8, back: false });
  }
}

/** Letters made of grains: where they lie, as [x, y] around the middle of the line, sorted by chance. The same number for every text, so that one word can become another */
const GRAINS = 1500;
const grainsOf = (text, style) => memo(`s4b grains ${text} ${style.size} ${style.font}`, () => {
  const wide = Math.ceil(widthOf(canvas(4, 4)[1], text, style)) + 40;
  const [picture, c] = canvas(wide, Math.ceil(1.5 * style.size));
  type(c, text, wide / 2, 1.05 * style.size, { ...style, align: 'center', color: '#ffffff' });
  const { data } = c.getImageData(0, 0, picture.width, picture.height);
  const r = prng(text.length * 31 + 7);
  const found = [];
  for (let i = 0; i < 400000 && found.length < GRAINS; i++) { const [x, y] = [Math.floor(r() * picture.width), Math.floor(r() * picture.height)]; if (data[4 * (y * picture.width + x) + 3] > 140) found.push([x - wide / 2, y - 1.05 * style.size]); }
  return found.sort((a, b) => a[0] - b[0]);
});
const SELFISHLY = { text: '“Selfishly”', style: { size: 290, font: 'italic' }, at: [960, 480] };
/** The salt: u 0..1 = the time of its flight from the hand to its letters, done 0..1 = the letters stand full in the light. from = the hand in px, a, light = how much of the word and of its light is there */
export function saltWord(ctx, t, { u = 1, done = 1, from, a = 1, light = 1 }) {
  const { text, style, at } = SELFISHLY;
  const spots = grainsOf(text, style);
  const r = prng(99);
  if (done > 0) halo(ctx, 960, 400, 820, '#ffd48a', 0.4 * done * light, { grain: 0.3, flat: 0.6 });
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  if (done > 0) { type(ctx, text, ...at, { ...style, align: 'center', color: '#fff8e6', a: s2(done) }); }
  for (const colour of ['#ffffff', '#ffe3b0']) {
    ctx.fillStyle = colour;
    ctx.beginPath();
    spots.forEach(([x, y], i) => {
      const [late, high, wide, size] = [r(), r(), r(), 2.4 + 3.6 * r()];
      if ((i % 3 === 0) === (colour === '#ffffff')) return;
      const go = lin(0.32 * late, 0.62 + 0.38 * late, u);
      if (go <= 0) return;
      const e = 1 - (1 - go) ** 2.2;
      const arc = Math.sin(Math.PI * go) * (150 + 240 * high);
      const drift = 2.2 * Math.sin(1.6 * t + 7 * late);
      const [px, py] = [mix(from[0], at[0] + x, e) + 130 * (wide - 0.5) * Math.sin(Math.PI * go) + drift, mix(from[1], at[1] + y, e) - arc + 1.6 * Math.cos(1.9 * t + 5 * high)];
      const k = size * (1 - 0.35 * done);
      ctx.rect(px - k / 2, py - k / 2, k, k);
    });
    ctx.fill();
  }
  ctx.restore();
}

// ── 4.55 · a front door of her own ───────────────────────────────────────────────────────────────────────────────────
const SLANT = [0.92, 0.115, 0, 1]; // we stand to the right of the door: its lines fall towards the right
const SIGN = { x: 700, y: 400, w: 1060, h: 430, last: [474, 158] };
const onDoor = (ctx, draw) => { ctx.save(); ctx.translate(SIGN.x, SIGN.y); ctx.transform(...SLANT, 0, 0); draw(ctx); ctx.restore(); };
const doorPoint = ([x, y]) => [SIGN.x + SLANT[0] * x, SIGN.y + SLANT[1] * x + y];
/** The screw that becomes a wheel: where it is, and how its cross stands once it is in, as radians below a quarter turn */
const LAST_SCREW = doorPoint(SIGN.last);
const TURNS = 26;
export const SCREWED = (TURNS + 0.3) % (Math.PI / 2);
const morningDoor = ground('morning door', (c) => {
  onDoor(c, () => {
    form(c, box(-1000, -900, 1900, 2100), '#b06a4e', sh(980, 0, -100, 0, '#ffd79a', 0.9), sh(-960, 0, -420, 0, '#6a3160', 0.85));
    for (let x = -940; x < 900; x += 214) { // boards with a groove between them
      form(c, box(x, -900, 9, 2100), rgba('#4c2350', 0.75));
      form(c, box(x + 9, -900, 6, 2100), rgba('#ffe6b4', 0.5));
      const r = prng(200 + x);
      for (let i = 0; i < 5; i++) { const y = -860 + 330 * i + 200 * r(); const px = x + 40 + 130 * r(); form(c, limb([[px, y], [px + 12 * (r() - 0.5), y + 130], [px + 8, y + 260]], [0.6, 3, 0.6], 20), rgba('#6a3148', 0.3)); }
    }
    // the frame on the right, and the wall behind it in the morning
    form(c, box(812, -900, 96, 2100), '#f0dfc6', sh(940, 0, 820, 0, '#fff8e6', 0.9), sh(806, 0, 846, 0, '#a878a0', 0.8));
    form(c, box(908, -900, 700, 2100), '#e8a878', sh(1500, -500, 920, 0, '#ffe9b8', 0.9), sh(905, 0, 960, 0, '#a05a78', 0.7));
  });
});
function vineShadow(c, t) {
  for (const [x, y, k, seed] of [[1500, -70, 1.25, 3], [1790, 260, 0.95, 9]]) {
    const r = prng(seed);
    const sway = 12 * Math.sin(0.8 * t + seed);
    for (let i = 0; i < 15; i++) {
      const u = i / 14;
      const [px, py] = [x - 520 * k * u + sway * u, y + 300 * k * u + 60 * Math.sin(3 * u)];
      const a = 2.4 + (i % 2 ? 1 : -1) * 0.95 + 0.06 * Math.sin(1.3 * t + i);
      const long = k * (110 + 70 * r());
      form(c, (q) => blob(q, [[px, py, 1], [px + 0.45 * long * Math.cos(a - 0.5), py + 0.45 * long * Math.sin(a - 0.5)], [px + long * Math.cos(a), py + long * Math.sin(a), 1], [px + 0.45 * long * Math.cos(a + 0.5), py + 0.45 * long * Math.sin(a + 0.5)]]), rgba('#7a3a5a', 0.26));
    }
  }
}
/** A screw with a cross in its head. Units: px, origin in its middle */
function screwHead(c, r, turn, { brass = ['#d8a24a', '#fff2c4', '#7a4238'] } = {}) {
  form(c, (q) => q.arc(0, 0, r, 0, 7), brass[0], sh(-r, -r, 0.2 * r, 0, brass[1], 0.9), sh(r, r, 0, 0.1 * r, brass[2], 0.85));
  c.save();
  c.rotate(turn);
  for (const a of [0, Math.PI / 2]) { c.save(); c.rotate(a); form(c, rr(-0.66 * r, -0.13 * r, 1.32 * r, 0.26 * r, 0.1 * r), brass[2], sh(0, 0.2 * r, 0, -0.05 * r, brass[1], 0.35)); c.restore(); }
  c.restore();
}
const signArt = (text) => art(`s4b sign ${text}`, SIGN.w + 80, SIGN.h + 240, (c) => {
  const { w, h } = SIGN;
  c.translate(w / 2 + 40, h / 2 + 40);
  for (const [x, y, sw, sh2, corner] of [[-w / 2, -h / 2, w, h, 22], [-w / 2 + 40, h / 2 + 34, w - 80, 92, 12]]) {
    form(c, rr(x + 12, y + 16, sw, sh2, corner), rgba('#4c2350', 0.5));
    form(c, rr(x, y, sw, sh2, corner), CREAM[0], sh(x + sw + 60, y - 40, x + 0.3 * sw, y + 0.6 * sh2, CREAM[1], 0.95), sh(x - 30, y + sh2 + 50, x + 0.5 * sw, y + 0.4 * sh2, '#d0a0a8', 0.75));
  }
  c.strokeStyle = '#5a2f6e'; c.lineWidth = 5; c.beginPath(); c.roundRect(-w / 2 + 24, -h / 2 + 24, w - 48, h - 48, 12); c.stroke();
  if (!text) return;
  type(c, 'ANOTHER ROBOT PILOT  ·  SAYS HER COMPANY', 0, h / 2 + 91, { size: 31, font: 'sans', weight: 600, sp: 3.4, align: 'center', color: '#5a2f6e' });
});
const ENGRAVED = { text: 'MY OWN HOME', style: { size: 178 }, at: [0, 58] };
function engraving(c, a) { const { text, style, at } = ENGRAVED; type(c, text, at[0] + 3, at[1] + 4, { ...style, align: 'center', color: '#ffffff', a }); type(c, text, ...at, { ...style, align: 'center', color: '#4a2360', a }); }
const GRAIN = 4.6; // px of one grain of salt on the sign
const RUN = 0.42; // seconds the salt takes to leave the letters, from the first to the last
/** The letters with the salt still in them. The drill shakes it out: a few grains fall from the start, then all of them, from the left to the right, and what stays is the engraving. since = seconds after the first letter begins to run empty, negative before · hum 0..1 = the screwdriver runs, the grains jump */
function saltInLetters(c, t, since, hum) {
  const { w, h } = SIGN;
  const front = w * (lin(0, RUN, since) - 0.5);
  if (front > -w / 2) within(c, box(-w / 2, -h / 2, front + w / 2, h), (q) => engraving(q, 1));
  if (front < w / 2) within(c, box(front, -h / 2, w / 2 - front, h), (q) => engraving(q, 0.4));
  if (since > RUN + 0.9) return;
  const r = prng(61);
  const [lying, falling] = [[], []];
  grainsOf(ENGRAVED.text, ENGRAVED.style).forEach(([x, y], i) => {
    const [when, aside, jump] = [r(), r(), r()];
    const start = i % 7 ? (RUN * (x + w / 2)) / w + 0.09 * when : 1.25 * (when - 1); // every seventh is loose and goes on its own
    const age = since - start;
    const [px, py] = [ENGRAVED.at[0] + x, ENGRAVED.at[1] + y];
    if (age > 0) falling.push([px + (90 * aside - 45) * age, py - 60 * jump * age + 1500 * age * age]);
    else lying.push([px + 1.4 * hum * Math.sin(67 * t + 40 * aside), py - 5 * hum * Math.abs(Math.sin(31 * t + 40 * jump)) * jump]);
  });
  const heap = (spots, colour, off) => { c.fillStyle = colour; c.beginPath(); for (const [x, y] of spots) if (y < 900) c.rect(x - GRAIN / 2 + off, y - GRAIN / 2 + 1.3 * off, GRAIN, GRAIN); c.fill(); };
  heap(lying, '#a583a8', 1.8);
  heap(lying, '#fffdf4', 0);
  heap(falling, '#fffdf4', 0);
}
/** The cordless screwdriver, its bit at the origin, its axis to the right. Units: px */
function driver(c, spin) {
  const [base, lit, dark] = ['#2f7f86', '#bdeee0', '#123c50'];
  form(c, box(0, -7, 120, 14), '#8f8aa8', sh(0, -12, 0, 6, '#ffffff', 0.8));
  form(c, (q) => blob(q, [[108, -30, 1], [196, -48, 1], [204, 0], [196, 48, 1], [108, 30, 1]]), '#3a2f5e', sh(0, -60, 0, 6, '#c9b8e8', 0.8));
  for (let i = 0; i < 5; i++) { const y = 44 * Math.sin(spin + i * 1.257); if (Math.cos(spin + i * 1.257) > 0) form(c, limb([[116, 0.62 * y], [194, y]], [2.5, 3.5], 4), rgba('#150f30', 0.7)); }
  form(c, limb([[430, 40], [470, 250], [492, 420]], [62, 56, 60], 24), base, sh(560, 200, 440, 230, lit, 0.7), sh(360, 200, 450, 230, dark, 0.7)); // grip
  form(c, rr(352, 396, 292, 122, 26), '#3a2f5e', sh(680, 380, 480, 450, '#c9b8e8', 0.7), sh(500, 540, 500, 440, '#17102e', 0.7)); // battery
  form(c, (q) => blob(q, [[196, -66, 1], [300, -92], [520, -96], [600, -60], [612, 6], [580, 62], [470, 84], [300, 78], [196, 62, 1]]), base, sh(0, -130, 0, 10, lit, 0.85), sh(300, 120, 300, 10, dark, 0.75));
  form(c, rr(236, -22, 250, 30, 15), '#f0b050', sh(0, -30, 0, 2, '#fff0c0', 0.8));
}
/** screwed 0..1 = how far the last screw is in, away 0..1 = the screwdriver is not there yet or goes back out, hum 0..1 = it runs · letters 0..1 = the engraving while the salt still flies there, salt = the seconds of saltInLetters() instead of it */
export function ownDoor(ctx, t, { screwed = 1, away = 0, letters = null, salt = 9, hum = 0 } = {}) {
  morningDoor(ctx);
  vineShadow(ctx, t);
  const { w, h, last } = SIGN;
  onDoor(ctx, (c) => {
    const shiver = [0.9 * hum * Math.sin(59 * t), 0.9 * hum * Math.cos(73 * t)]; // the whole sign trembles under the drill
    c.save();
    c.translate(...shiver);
    c.drawImage(signArt('small print'), -w / 2 - 40, -h / 2 - 40);
    if (letters === null) saltInLetters(c, t, salt, hum);
    else if (letters > 0) engraving(c, 0.4 * letters);
    for (const [x, y, a] of [[-last[0], -last[1], 0.4], [last[0], -last[1], 1.1], [-last[0], last[1], 0.8]]) { c.save(); c.translate(x, y); screwHead(c, 25, a); c.restore(); }
    c.restore();
    c.save();
    c.translate(...last);
    const out = 1 - screwed;
    form(c, limb([[0, 0], [44 * out, 20 * out]], [11, 11], 6), '#a8743c', sh(0, -14, 0, 6, '#fff2c4', 0.7));
    c.translate(44 * out, 20 * out);
    screwHead(c, 27, TURNS * screwed + 0.3);
    c.restore();
  });
  if (away >= 1) return;
  const [x, y] = LAST_SCREW;
  const back = 1300 * away ** 1.6;
  const jitter = hum * 2.4;
  ctx.save();
  ctx.translate(x + 46 * (1 - screwed) + back + jitter * Math.sin(71 * t), y + 26 * (1 - screwed) + 0.42 * back + jitter * Math.cos(83 * t));
  ctx.rotate(0.27);
  form(ctx, limb([[90, 130], [330, 210], [620, 250]], [22, 74, 90], 20), rgba('#5a2350', 0.3 * (1 - away)));
  scaled(ctx, 0, 0, 1.12, (c) => {
    driver(c, 30 * t * hum);
    hand(c, 474, 214, 400, { side: 'left', look: PILOT_COAT, pose: POSE.grip, yaw: 178, roll: -82, elbow: [1200, 520], l: 0.3, r: 1, top: 0.4, shade: 0.55 });
  });
  ctx.restore();
}
const PILOT_COAT = dress(['#a8486e', '#ffe0b0', '#5a2350'], 'light', { hair: '#2a1a30' });
/** From salt to salt: the grains of the first word move into the letters on the sign and lie there as saltInLetters() has them */
export function saltToSign(ctx, u) {
  const from = grainsOf(SELFISHLY.text, SELFISHLY.style);
  const to = grainsOf(ENGRAVED.text, ENGRAVED.style);
  const r = prng(61);
  const e = s2(u);
  const spots = from.map(([x, y], i) => {
    const late = 0.25 * r();
    const go = s2(lin(late, 0.75 + late, e));
    const [tx, ty] = doorPoint([to[i][0] + ENGRAVED.at[0], to[i][1] + ENGRAVED.at[1]]);
    const lift = Math.sin(Math.PI * go);
    return [mix(SELFISHLY.at[0] + x, tx, go) + 60 * (r() - 0.5) * lift, mix(SELFISHLY.at[1] + y, ty, go) - 50 * r() * lift, mix(3.6, GRAIN, go), go];
  });
  const all = (colour, far) => { ctx.fillStyle = colour; ctx.beginPath(); for (const [x, y, size, go] of spots) if (!far || go > 0.3) ctx.rect(x - size / 2 + (far ? mix(14, 1.8, s2(lin(0.3, 1, go))) : 0), y - size / 2 + (far ? mix(20, 2.3, s2(lin(0.3, 1, go))) : 0), size, size); ctx.fill(); };
  all(rgba('#8a5f92', 0.75 * lin(0.3, 0.6, u)), true); // on the light sign it is their shadows we see
  all('#fffdf4', false);
}

// ── 4.56 · among the toys at night ───────────────────────────────────────────────────────────────────────────────────
export const SHELF = { y: 889, robot: 640, car: [372, 889, 560], wheel: [218, 806, 82] };
const TIN = ['#c98a3a', '#fff0c0', '#5c2a48'];
/** A tin car with a key in its back. Units: 1000 = its length, origin on the shelf, faces right */
function tinCar(c, turn, { l = 0.5, r = 0.4, flat = null } = {}) {
  const col = (x) => flat ?? x;
  const add = (...steps) => (flat ? [] : steps);
  const body = [[-480, -150], [-470, -270], [-380, -330], [-250, -350], [-190, -480], [-60, -545], [90, -540], [190, -460], [240, -350], [400, -320], [484, -240], [490, -150], [440, -110], [-440, -110]];
  form(c, (q) => { q.rect(-560, -330, 90, 16); q.ellipse(-590, -360, 46, 34, 0, 0, 7); q.moveTo(-544, -288); q.ellipse(-590, -288, 46, 34, 0, 0, 7); }, col('#8f7a9a'), ...add(sh(-640, -400, -560, -320, '#ffe8c0', l)));
  form(c, (q) => blob(q, body), col(TIN[0]), ...add(sh(-540, -300, -200, -260, TIN[1], 0.85 * l), sh(560, -260, 280, -240, TIN[1], 0.85 * r), sh(0, -580, 0, -420, TIN[1], 0.4 + 0.3 * Math.max(l, r)), sh(0, -60, 0, -260, TIN[2], 0.8)));
  if (flat) { for (const x of [-275, 285]) form(c, (q) => q.arc(x, -148, 148, 0, 7), flat); return; }
  for (const w of [[[-170, -380], [-140, -470], [-20, -505], [-20, -380]], [[20, -380], [20, -505], [96, -500], [176, -430], [196, -380]]]) form(c, (q) => blob(q, w.map(([x, y]) => [x, y, 1])), '#2a1a52', sh(-200, -520, 0, -400, '#b8a4e0', 0.5 * l), sh(240, -500, 60, -420, '#ffe8c0', 0.6 * r));
  form(c, limb([[-470, -236], [0, -214], [480, -232]], [9, 11, 9], 24), '#f3e2bc', sh(0, -250, 0, -210, '#ffffff', 0.6));
  form(c, (q) => q.arc(470, -262, 34, 0, 7), '#f3e2bc', sh(520, -290, 460, -262, '#ffffff', 0.4 + 0.6 * r));
  for (const x of [-275, 285]) { c.save(); c.translate(x, -148); tyre(c, 148, turn, l, r); c.restore(); }
}
/** Its wheel: rubber round a screw head */
function tyre(c, r, turn, l = 0.5, light = 0.4) {
  form(c, (q) => q.arc(0, 0, r, 0, 7), '#2c1a4c', sh(-r, -r, -0.3 * r, -0.3 * r, '#b48acb', 0.6 * l), sh(r, -r, 0.3 * r, -0.3 * r, '#ffd9a0', 0.7 * light), sh(0, r * 1.1, 0, 0.3 * r, '#12082a', 0.8));
  screwHead(c, 0.62 * r, turn);
}
/** A spinning top that lies on its side. Units: 1000 = its height */
function spinningTop(c, { l = 0.5, r = 0.4, flat = null } = {}) {
  const fromLeft = s2(clamp(0.5 + 2.5 * (l - r)));
  const shape = [[-40, -960, 1], [40, -960, 1], [52, -700], [250, -640], [430, -500], [400, -400], [180, -190], [30, 0, 1], [-30, 0, 1], [-180, -190], [-400, -400], [-430, -500], [-250, -640], [-52, -700]];
  form(c, (q) => blob(q, shape), flat ?? '#3f8f8a', ...(flat ? [] : [(q) => { for (const [y, colour, high] of [[-640, '#f3e2bc', 74], [-470, '#c8689a', 92], [-300, '#f3e2bc', 60]]) { q.fillStyle = colour; q.beginPath(); q.ellipse(0, y - 40, 470, 60, 0, 0, Math.PI); q.lineTo(-470, y - 40 + high); q.ellipse(0, y - 40 + high, 470, 60, 0, Math.PI, 0, true); q.closePath(); q.fill(); } }, sh(-470, -500, -60, -460, '#ffffff', 0.6 * l), sh(470, -500, 100, -460, '#ffe8c0', 0.8 * r), sh(0, 60, 0, -420, '#22103e', 0.8), fromLeft > 0.01 && sh(480, -400, 0, -420, '#22103e', 0.6 * fromLeft), fromLeft < 0.99 && sh(-480, -400, 0, -420, '#22103e', 0.6 * (1 - fromLeft))]));
}
const BEAR_TONE = ['#a87648', '#ffdca0', '#4a2348', '#e2bd8c'];
const TOY_SPOTS = { bear: [1420, 700], top: [1770, 330] };
const shelfWall = ground('toy shelf', (c) => {
  wash(c, (x, y) => 0.2 + 0.24 * lin(1500, 100, x) + 0.14 * lin(900, 200, y), [[0, '#1c1040'], [0.45, '#3c2468'], [1, '#6a4494']], 61);
  const r = prng(31);
  for (let row = 0; row < 7; row++) for (let i = 0; i < 13; i++) { const [x, y] = [i * 160 + (row % 2 ? 80 : 0) - 20, 110 + row * 118]; form(c, (q) => { for (let k = 0; k < 10; k++) { const a = (k * Math.PI) / 5 - Math.PI / 2; const d = k % 2 ? 6 : 15; q[k ? 'lineTo' : 'moveTo'](x + d * Math.cos(a), y + d * Math.sin(a)); } q.closePath(); }, rgba('#a07fd0', 0.16 + 0.14 * r())); }
});
const shelfBoards = ground('toy shelf boards', (c) => {
  form(c, box(-60, SHELF.y - 34, W + 120, 60), '#6a3f66', sh(0, SHELF.y - 40, 0, SHELF.y + 20, '#b07a94', 0.7));
  form(c, box(-60, SHELF.y + 24, W + 120, 70), '#8a5470', sh(0, SHELF.y + 14, 0, SHELF.y + 70, '#ecb48c', 0.75), sh(0, SHELF.y + 110, 0, SHELF.y + 60, '#3a1f52', 0.8));
  form(c, box(-60, SHELF.y + 94, W + 120, 200), '#1a0e38');
  form(c, box(-60, -60, W + 120, 108), '#4a2c62', sh(0, 58, 0, 4, '#1c1040', 0.7));
  form(c, box(-60, 38, W + 120, 14), '#8a5470', sh(0, 58, 0, 40, '#2a1650', 0.6));
});
/** How the camera comes nearer to the shelf, push 0..1 */
export const shelfZoom = (push) => 1 + 0.07 * push;
/** sweep = where the light of a passing car is, 0 = left of the picture, 1 = right of it (null: none), wheel = how far the car's wheels have turned */
export function toyShelf(ctx, { sweep = null, wheel = 0, push = 0 } = {}) {
  const lx = sweep === null ? -4000 : mix(-700, W + 700, sweep);
  const light = (x) => Math.exp(-(((x - lx) / 620) ** 2));
  const strong = sweep === null ? 0 : clamp(3 * sweep) * clamp(3 * (1 - sweep));
  placed(ctx, [960, 460], shelfZoom(push), [960, 460], (c) => {
    shelfWall(c);
    if (strong > 0) { // two headlights through the shop window: a bright field with the cross of the window in it
      const x = lx;
      form(c, [[x - 430, 20], [x + 330, 20], [x + 500, SHELF.y - 30], [x - 300, SHELF.y - 30]], rgba('#ffdc9a', 0.72 * strong), sh(x - 520, 0, x - 60, 0, '#d98a50', 0.5 * strong));
      form(c, [[x - 46, 20], [x - 22, 20], [x + 112, SHELF.y - 30], [x + 84, SHELF.y - 30]], rgba('#4a2c6e', 0.8 * strong));
      halo(c, x, 460, 900, '#ffcf8a', 0.4 * strong, { grain: 0.3 });
    }
    const [cx, cy, cw] = SHELF.car;
    const things = [
      [cx, (q, flat) => scaled(q, cx, cy, cw / 1000, (k) => tinCar(k, wheel, { flat, l: 0.42 + 0.6 * light(cx - 300) * strong, r: 0.18 + 0.8 * light(cx + 500) * strong }))],
      [TOY_SPOTS.bear[0], (q, flat) => toys(q, TOY_SPOTS.bear[0], SHELF.y, TOY_SPOTS.bear[1], { which: 'bear', flat, tone: BEAR_TONE, l: 0.42 + 0.55 * light(TOY_SPOTS.bear[0] - 400) * strong, r: 0.1 + 0.9 * light(TOY_SPOTS.bear[0] + 420) * strong, shade: 0.85 })],
      [TOY_SPOTS.top[0], (q, flat) => scaled(q, TOY_SPOTS.top[0], SHELF.y, TOY_SPOTS.top[1] / 1000, (k) => spinningTop(k, { flat, l: 0.4 + 0.6 * light(TOY_SPOTS.top[0] - 400) * strong, r: 0.1 + 0.9 * light(TOY_SPOTS.top[0] + 380) * strong }), 0.0)],
      [960, (q, flat) => little(q, 960, SHELF.y, SHELF.robot, { flat, l: 0.5 + 0.5 * light(560) * strong, r: 0.16 + 0.84 * light(1380) * strong, shade: 0.8 - 0.35 * light(960) * strong })],
    ];
    if (strong > 0) for (const [x, draw] of things) { // their shadows run over the wall, away from the light
      const near = light(x) * strong;
      if (near < 0.03) continue;
      onItsPage(c, near * 0.62, (q) => { q.translate(clamp((x - lx) * 0.42, -330, 330), 0); q.translate(x, SHELF.y); q.scale(1.12, 1.12); q.translate(-x, -SHELF.y); draw(q, '#2a1450'); });
    }
    shelfBoards(c);
    for (const [x] of things) form(c, (q) => q.ellipse(x + 20, SHELF.y - 2, 230 * (x === 1770 ? 0.5 : 1), 15, 0, 0, 7), rgba('#22103e', 0.55));
    for (const [, draw] of things) draw(c, null);
    if (strong > 0) { // the light runs once over its two dark eyes, that is all
      const at = littleAt(960, SHELF.y, SHELF.robot);
      at.eyes.forEach(([x, y]) => within(c, (q) => q.ellipse(x, y, at.eyeSize[0], at.eyeSize[1], 0, 0, 7), (q) => { const g = light(960) * strong; form(q, limb([[x + 0.5 * (lx - 960) * 0.2 - 30, y - 70], [x + 0.5 * (lx - 960) * 0.2 + 10, y + 70]], [9, 9], 8), rgba('#ffe6b4', 0.55 * g)); }));
    }
  });
}
/** Remembers how the picture lies on the page now: the function it returns draws in these px again, wherever the pen has gone since */
const pxOf = (ctx) => { const [at, px] = [ctx.getTransform(), unit()]; return (c, draw) => { c.save(); c.setTransform(at); withUnit(px / unit(), () => draw(c)); c.restore(); }; };
let deep = 0; // a page inside a page needs a sheet of its own
/** A drawing of several parts laid over the picture as one, `alpha` strong */
export function onItsPage(ctx, alpha, draw) {
  if (alpha <= 0) return;
  const [sheet, c] = page(`s4b sheet ${deep}`, ctx.canvas.width, ctx.canvas.height);
  c.setTransform(ctx.getTransform());
  deep++;
  draw(c);
  deep--;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.resetTransform();
  ctx.drawImage(sheet, 0, 0);
  ctx.restore();
}

// ── 4.57 to 4.62 · two on a counter ──────────────────────────────────────────────────────────────────────────────────
const PAIR = { y: 776, h: 560, left: 470, right: 1350 };
/** Between the eyes of the right one, and one of its eyes, as the counter stands in the picture without a camera */
export const RIGHT_EYES = (() => { const { eyes } = littleAt(PAIR.right, PAIR.y, PAIR.h); return [(eyes[0][0] + eyes[1][0]) / 2, eyes[0][1]]; })();
const APART = (() => { const { eyes } = littleAt(PAIR.right, PAIR.y, PAIR.h); return eyes[1][0] - eyes[0][0]; })();
export const EYES_CLOSE = 680 / APART; // the zoom at which its eyes stand 680 px apart
/** Its left opening when the middle between both lies at `at`: [x, y, half its width, half its height] in px */
export const eyeAt = ([x, y], zoom) => { const { eyeSize: [rx, ry] } = littleAt(PAIR.right, PAIR.y, PAIR.h); return [x - 0.5 * APART * zoom, y, rx * zoom, ry * zoom]; };
const counterGround = (key, wall, top) => ground(`counter ${key}`, (c) => {
  wash(c, (x, y) => 0.12 + 0.8 * Math.exp(-(((x - 1350) / 900) ** 2) - ((y - 420) / 560) ** 2), wall, 71, 0.32);
  for (let i = 0; i < 9; i++) form(c, box(-20 + i * 232, -60, 10, 760), rgba(wall[0][1], 0.45), sh(i * 232 - 30, 0, i * 232 + 4, 0, wall.at(-1)[1], 0.22)); // boards of the wall
  form(c, box(-60, 148, W + 120, 18), rgba(wall[0][1], 0.6));
  form(c, box(-60, 700, W + 120, 214), top[0], sh(1500, 640, 400, 960, top[1], 0.85), sh(0, 700, 0, 730, top[2], 0.6));
  for (const [y, k] of [[742, 1], [796, 1.6], [862, 2.4]]) form(c, limb([[-60, y], [600, y + 6], [1300, y - 4], [W + 60, y + 4]], [k, 1.4 * k, k, k], 40), rgba(top[2], 0.35));
  form(c, box(-60, 908, W + 120, 240), top[2], sh(0, 900, 0, 1010, top[0], 0.8));
  form(c, box(-60, 904, W + 120, 12), top[1]);
});
const COUNTER = {
  dark: counterGround('dark', [[0, '#120b2e'], [0.5, '#251a4e'], [1, '#3d2f70']], ['#33295e', '#4e4284', '#150d33']),
  bright: counterGround('bright', [[0, '#5a2a62'], [0.4, '#a4527a'], [0.72, '#e8935a'], [1, '#ffd58c']], ['#b8683f', '#ffcf88', '#5c2a4e']),
};
/** Three paper lamps over the counter, they swing a little. on 0..1 */
function paperLamps(c, t, on) {
  const u = Math.round(12 * on) / 12;
  const [paper, lit, dark] = [mixHex('#3a3068', '#f3b562', u), mixHex('#5a4c94', '#fff2cc', u), mixHex('#1c1440', '#c2683e', u)];
  [[250, 92], [700, 74], [1120, 66]].forEach(([x, r], i) => {
    c.save();
    c.translate(x, -60);
    c.rotate(0.055 * Math.sin((1.05 + 0.13 * i) * t + 2 * i));
    form(c, box(-2, 0, 4, 40), dark);
    if (on > 0) halo(c, 0, 100, 3 * r, '#ffb65c', 0.4 * on, { grain: 0.3 });
    form(c, (q) => q.ellipse(0, 100, r, 0.82 * r, 0, 0, 7), paper, orb(10, 110, r, lit, 0.95), sh(-1.2 * r, 60, -0.3 * r, 90, dark, 0.7));
    for (const v of [-0.6, -0.3, 0, 0.3, 0.6]) form(c, limb([[-r * Math.sqrt(1 - v * v), 100 + 0.82 * r * v], [0, 100 + 0.82 * r * v + 7], [r * Math.sqrt(1 - v * v), 100 + 0.82 * r * v]], [1, 2, 1], 20), rgba(dark, 0.6));
    c.restore();
  });
}
/** A little sign on the counter, folded like a tent. fall = px its shadow runs to the side on its way to the front, at its left and its right corner */
function tentCard(c, x, y, text, { up = 1, tone = 'dark', size = 66, fall = [0, 0] } = {}) {
  if (up < 0.01) return;
  const w = widthOf(c, text, { size, sp: 4 }) + 74;
  const h = 104 * up;
  const [base, lit, dark, ink] = tone === 'dark' ? ['#8a80b8', '#c5bee4', '#3c3270', '#1c1442'] : [CREAM[0], CREAM[1], '#d09a7a', '#4a2360'];
  form(c, [[x - w / 2, y - 2], [x + w / 2, y - 2], [x + w / 2 + fall[1], y + 24], [x - w / 2 + fall[0], y + 24]], rgba('#120826', 0.4 * up));
  form(c, [[x - w / 2 + 12, y - h], [x + w / 2 - 12, y - h], [x + w / 2, y], [x - w / 2, y]], base, sh(x + w / 2 + 40, y - h, x, y, lit, 0.85), sh(x, y + 30, x, y - 0.4 * h, dark, 0.4));
  c.save();
  c.translate(x, y - 27 * up);
  c.scale(1, up);
  type(c, text, 0, 0, { size, sp: 4, align: 'center', color: ink });
  c.restore();
}
/** Her desk behind its eyes, in units of that room: she comes in from the left, sits down and opens her laptop. flat = a colour, only the shapes, for the moment when the light is behind them */
function pilotAtDesk(c, t, { there = 0, sit = 0, door = 0, lap = 0, flat = null }) {
  const lit = (...steps) => (flat ? [] : steps);
  form(c, box(26, 44, 92, 7), flat ?? '#7a4a62', ...lit(sh(0, 40, 0, 52, '#ffc27a', 0.8 * lap)));
  for (const px of [32, 108]) form(c, box(px, 50, 5, 62), flat ?? '#3a2050');
  form(c, rr(-44, 62, 40, 6, 3), flat ?? '#3a2050'); // the stool
  form(c, box(-26, 66, 5, 46), flat ?? '#3a2050');
  if (there > 0) personS(c, mix(-168, -26, there < 1 ? 1 - (1 - there) ** 1.35 : 1), 112, 172, { t, sit: s2(sit), ph: 1.36 * there, amp: Math.min(1, 6 * (1 - there)), look: flat ? flatLook(flat) : PILOT_COAT, hair: 'bob', arms: sit > 0.5 ? 'desk' : 'down', l: 0.95 * door, r: 0.15 + 0.85 * lap, shade: 0.75 });
  const open = s2(lap);
  form(c, [[56, 44], [96, 44], [96 + 12 * open, 44 - 34 * open - 3], [90 + 18 * open, 44 - 34 * open - 3]], flat ?? '#c9c2e8', ...lit(sh(110, 10, 80, 30, '#6a5a9a', 0.8)));
}
const BEHIND_EYES = { zoom: 1.75, shift: [16, -30], y: -8 }; // so large that she fills half of the opening; both openings look into the same room
/** What is behind its dark eyes: a small room. i = which eye, x, y = middle of that eye in px. door 0..1 = the light that falls in from the left when it opens, there, sit, lap 0..1 = somebody comes in, sits down, opens the laptop, run = where the light on the thread is */
function roomBehindEyes(c, t, x, y, i, { sit = 0, there = 0, door = 0, lap = 0, run = null }) {
  const { zoom, shift, y: up } = BEHIND_EYES;
  placed(c, [x + shift[i], y + up], zoom, [0, 0], (q) => {
    form(q, box(-260, -320, 560, 640), '#0c0726');
    const glow = Math.round(12 * (0.1 + 0.9 * Math.max(lap, 0.6 * door))) / 12;
    form(q, [[-108, -190], [128, -190], [128, 92], [-108, 92]], mixHex('#1c1446', '#7a3f74', glow), sh(-150, 40, 90, -20, '#ffb05c', 0.75 * door * (1 - 0.35 * lap)), orb(62, 10, 170, '#ffb65c', 0.85 * lap));
    form(q, [[-108, 92], [128, 92], [330, 330], [-330, 330]], mixHex('#140d36', '#54285e', glow), sh(-190, 200, 60, 120, '#ff9f4a', 0.7 * door * (1 - 0.35 * lap)), orb(50, 110, 190, '#ff9f4a', 0.55 * lap));
    form(q, [[-108, -190], [-330, -430], [-330, 330], [-108, 92]], '#100a2c', sh(-60, 0, -200, 0, '#5a3068', 0.5 * glow));
    form(q, [[128, -190], [330, -430], [330, 330], [128, 92]], '#100a2c', sh(80, 0, 220, 0, '#5a3068', 0.5 * glow));
    if (door > 0) form(q, [[-114, -112], [mix(-114, -168, door), -112 - 54 * door], [mix(-114, -168, door), 98 + 54 * door], [-114, 98]], '#ffd48a', sh(-190, 0, -110, 0, '#fff4cc', 0.9)); // the door stands open, there is light behind it
    if (door > 0) form(q, [[-240, 236], [-108, 100], [mix(-104, 40, door), 100], [mix(-236, 10, door), 236]], rgba('#ffd48a', 0.5 * door * (1 - 0.4 * lap))); // it falls over the floor, wider and wider
    if (there > 0.05) form(q, (e) => e.ellipse(mix(-150, -6, there), 116, 54, 6, 0, 0, 7), rgba('#1c0f38', 0.5));
    pilotAtDesk(q, t, { there, sit, door: door * (1 - 0.4 * lap), lap });
    if (lap > 0) halo(q, 72, 26, 120, '#ffd27a', 0.8 * lap, { grain: 0.3 });
    if (lap > 0.2) thread(q, [92, 40], [i ? 50 : 30, 176], { slack: 0.14, sway: 3, t, width: 2.2, grown: s2(lin(0.2, 1, lap)), glow: 0.9, pulse: run !== null && run > 0 && run < 1 ? run : null });
  });
}
/** The eyes light up, and for a moment we still see who is inside, a dark shape before the light. a 0..1 = how much of it */
function shapeInEye(ctx, t, x, y, i, rx, ry, a) {
  const { zoom, shift, y: up } = BEHIND_EYES;
  within(ctx, (q) => q.ellipse(x, y, 0.96 * rx, 0.96 * ry, 0, 0, 7), (c) => onItsPage(c, a, (q) => placed(q, [x + shift[i], y + up], zoom, [0, 0], (e) => pilotAtDesk(e, t, { there: 1, sit: 1, lap: 1, flat: '#9a4f34' }))));
}
/** The shadow right under each of them, and the one that the light of the other throws of the left one: over the counter and up the wall. The middle of its foot is at (620, 776) */
const underIt = () => soft('s4b under it', 420, 90, (c) => form(c, (q) => q.ellipse(210, 45, 150, 17, 0, 0, 7), '#0e0624'), 7);
const onTheWall = () => soft('s4b on the wall', 900, 900, (c) => {
  c.translate(620, 0);
  within(c, box(-700, -60, 1100, 762), (q) => little(q, -230, 812, 650, { yaw: 10, flat: '#2a0f3e' }));
  form(c, [[-96, 784], [96, 784], [-92, 700], [-368, 700]], '#2a0f3e');
}, 9);
const PASSER = dress(['#33205f', '#ffb06a', '#150d36'], 'dark', { hair: '#150d36' });
/** Far away somebody goes home: from, to in px from the middle of the eye, start, end in seconds, height, ground, hair */
const PASSER_BY = [30, 0, -1, 9, 74, 66, 'bun'];
/** What the lanterns of the lane do to its head, on the left and on the right, the light is never quite still */
const laneLight = (t) => [0.42 + 0.1 * Math.sin(1.7 * t), 0.62 + 0.12 * Math.sin(1.3 * t + 2)];
/** The visitor who carried the small robot, against the lanterns of the lane: only her edges catch light, so that she is a reflection and nobody who is in there */
const MIRRORED = (() => { const dim = (colours, share) => colours.map((colour) => mixHex(colour, '#1a1048', share)); const { look } = GUEST; return { ...look, coat: [mixHex(look.coat[0], '#1a1048', 0.56), '#ffc07a', mixHex(look.coat[2], '#120a34', 0.6)], skin: [...dim(look.skin.slice(0, 1), 0.5), '#ffc88e', ...dim(look.skin.slice(2), 0.6)], legs: dim(look.legs, 0.6), hair: mixHex(look.hair, '#1a1048', 0.45) }; })();
/** She comes up to its eyes, bends down and greets. come 0..1 = from the lane to right in front of it, bend 0..1 = nearer still, wave 0..1 = the hand is up, glance −1..1 = into which eye */
function looksIn(q, t, { come = 0, bend = 0, wave = 0, glance = 0 }) {
  const h = 190 * (840 / 190) ** come * (1 + 0.26 * bend);
  const beat = wave * 0.07 * Math.sin(15 * t);
  personF(q, mix(4, -44, come) + 22 * bend + 26 * glance * bend, (0.7 + 0.05 * come + 0.09 * bend) * h - 14, h, { t, ph: 2.1 * come, amp: Math.min(1, 5 * (1 - come)) * (1 - bend), look: MIRRORED, hair: GUEST.hair, arms: 'reach', raise: mix(-0.35, 0.48, s2(wave)) + beat, turn: 0.34 * glance, nod: -0.25 * bend, lean: 10 * bend + 8 * glance, l: 1, r: 1, shade: 1 });
}
/** The lane at night that its dark eyes look at: lanterns, lit shops, and who looks in. since = seconds in this picture, visitor = options for looksIn(), a = how strong */
function laneInEye(c, t, since, visitor, x, y, i, a) {
  if (a <= 0) return;
  onItsPage(c, a, (q) => {
    q.translate(x + (i ? 14 : -8), y + 20);
    const at = (side, u, v) => [side * mix(24, 236, u), mix(mix(-30, 44, v), mix(-250, 262, v), u)]; // along the row of houses, 0 = its far end
    form(q, box(-260, -320, 520, 660), '#150d3a', orb(0, 0, 260, '#7a4a96', 0.7));
    form(q, [at(-1, 0, 1), at(1, 0, 1), at(1, 1, 1), [236, 400], [-236, 400], at(-1, 1, 1)], '#2a1856', orb(0, 30, 250, '#c0708a', 0.6));
    for (const side of [-1, 1]) {
      form(q, [at(side, 0, 0), at(side, 1.1, 0), at(side, 1.1, 1), at(side, 0, 1)], '#231450', sh(side * 20, 0, side * 190, 0, '#7a4a92', 0.6));
      for (const [u0, u1] of [[0.05, 0.2], [0.3, 0.52], [0.66, 1.04]]) form(q, [at(side, u0, 0.5), at(side, u1, 0.5), at(side, u1, 0.98), at(side, u0, 0.98)], '#b8683f', sh(...at(side, u1, 0.4), ...at(side, u0, 1), '#ffc878', 0.7));
      for (const [n, u] of [0.1, 0.25, 0.58].entries()) {
        const [lx, ly] = at(side, u, 0.3);
        const r = mix(3, 26, u);
        halo(q, lx - side * 0.8 * r, ly, 3.4 * r, '#ffb65c', 0.6, { grain: 0.3 });
        form(q, (e) => e.ellipse(lx - side * 0.8 * r + 0.12 * r * Math.sin(1.3 * t + n), ly, 0.72 * r, r, 0, 0, 7), '#f3b562', orb(lx - side * 0.8 * r, ly, r, '#fff0c4', 0.9));
      }
    }
    const [from, to, start, end, tall, foot, hair] = PASSER_BY;
    const px = from + ((to - from) * (since - start)) / (end - start);
    personS(q, px, foot, tall, { t, look: PASSER, hair, flip: true, ph: Math.abs(px - from) / (0.6 * tall), amp: 1, l: 0.3, r: 0.9, shade: 0.9 });
    looksIn(q, t, visitor);
    const edge = q.createRadialGradient(-10, -30, 130, 0, 0, 262); // the eye is round, towards its rim the lane gets dark
    edge.addColorStop(0, 'rgba(14,8,44,0)');
    edge.addColorStop(1, 'rgba(14,8,44,0.9)');
    q.fillStyle = edge;
    q.fillRect(-300, -360, 600, 760);
  });
}
/** A moth: x, y = its body, size = its span, open 0..1 = wings folded … spread, turn = how it leans, against 0..1 = it is in front of something dark … bright */
function moth(c, x, y, size, open, turn = 0, against = 0) {
  const [wing, lit, body] = [['#cdbcec', '#6f3a78'], ['#fff6e4', '#d79ab4'], ['#4a3a7c', '#33103c']].map(([dark, bright]) => mixHex(dark, bright, Math.round(8 * against) / 8));
  scaled(c, x, y, size / 100, (q) => {
    q.rotate(turn);
    for (const side of [-1, 1]) {
      const w = side * mix(0.28, 1, open);
      form(q, (e) => blob(e, [[0, 0, 1], [24 * w, 2], [37 * w, 17], [24 * w, 30], [8 * w, 21], [0, 11, 1]]), wing, sh(0, 20, 26 * w, 8, body, 0.5));
      form(q, (e) => blob(e, [[0, -6, 1], [18 * w, -35], [48 * w, -40], [51 * w, -14], [22 * w, 3], [0, 5, 1]]), wing, sh(60 * w, -44, 12 * w, -8, lit, 0.9));
      form(q, limb([[0, -14], [side * 8, -27], [side * 15, -31]], [1.2, 1, 0.8], 8), body);
    }
    form(q, limb([[0, -15], [0, 2], [0, 19]], [4.5, 5.5, 3], 12), body);
  });
}
/**
 * The counter with the two of them, and the camera: at = where the point `from` lies in the picture, zoom.
 * bright 0..1 = colour and light come to the counter, eyes 0..1 = those of the right one, yaw = where it looks, dim 0..1 = the dark before the first light, behind = options for roomBehindEyes(), thing, someone 0..1 = the signs, away 0..1 = the left one makes room, guest = { x, y, open, turn } of the moth, beam(ctx) = light on the wall behind them, in px
 */
export function onCounter(ctx, t, { at = [960, 540], zoom = 1, from = [960, 540], bright = 0, eyes = 0, yaw = 0, nod = 0, sway = 0, dim = 0, behind = null, thing = 0, someone = 0, away = 0, guest = null, beam = null } = {}) {
  const glow = Math.max(0.35 * eyes, bright);
  const [left, right] = behind ? laneLight(t).map((v) => v * behind.street) : [0, 0];
  placed(ctx, at, zoom, from, (c) => {
    if (bright < 1) COUNTER.dark(c);
    faded(c, bright, () => COUNTER.bright(c));
    if (zoom < 4) paperLamps(c, t, bright);
    if (glow > 0) { const [ex, ey] = RIGHT_EYES; halo(c, ex, ey + 40, 760, '#ffb65c', 0.5 * glow, { grain: 0.4 }); halo(c, ex, PAIR.y + 20, 620, '#ffcf8a', 0.7 * glow, { flat: 0.2, grain: 0.5 }); }
  });
  beam?.(ctx);
  placed(ctx, at, zoom, from, (c) => {
    const aside = PAIR.left - 190 * away;
    faded(c, 0.6 * bright, (q) => q.drawImage(onTheWall(), aside - 620, 0, 900, 900));
    faded(c, 0.6, (q) => { for (const x of [aside, PAIR.right]) q.drawImage(underIt(), x - 210, PAIR.y - 41, 420, 90); });
    little(c, aside, PAIR.y, PAIR.h, { t, yaw: 10, l: 0.14, r: 0.2 + 0.7 * bright, shade: 0.95 - 0.2 * bright, look: DUSKY });
    little(c, PAIR.right, PAIR.y, PAIR.h, { t, yaw, nod, sway, eyes: behind ? 0 : eyes, l: 0.45 + 0.4 * glow + 0.4 * left - 0.3 * right, r: 0.2 + 0.5 * glow + 0.65 * right, shade: 0.9 - 0.45 * glow, look: passing(tinted(glow), Math.max(left, right)) });
    tentCard(c, aside, 884, 'A THING', { up: bk(thing, 1.3), fall: [-110, -70] });
    tentCard(c, PAIR.right, 884, 'SOMEONE', { up: bk(someone, 1.3), tone: 'bright', fall: [-24, 24] });
    if (guest) moth(c, guest.x, guest.y, 96, guest.open, guest.turn, bright);
  });
  if (behind) {
    if (dim > 0) { ctx.fillStyle = rgba('#0a0622', dim * mix(0.46, 0.16, behind.street)); ctx.fillRect(0, 0, W, H); }
    const wide = APART * zoom;
    twoEyes(ctx, ...at, wide, { glow: eyes, inside: (c, i) => { const x = at[0] + (i ? 0.5 : -0.5) * wide; onItsPage(c, 1 - behind.street, (q) => roomBehindEyes(q, t, x, at[1], i, behind)); laneInEye(c, t, behind.since, behind.visitor, x, at[1], i, 0.92 * behind.street); }, look: tinted(glow), rim: 0.45 + 0.4 * glow + 0.3 * behind.street }); // its rings as little() draws them
    if (behind.shape > 0 && eyes > 0) for (const i of [0, 1]) shapeInEye(ctx, t, at[0] + (i ? 0.5 : -0.5) * wide, at[1], i, 0.265 * wide, 0.37 * wide, behind.shape * Math.min(1, 1.6 * eyes));
  }
}
const DUSKY = { ...LITTLE, base: '#6f66a0', lit: '#f0b684', dark: '#2a2058', seam: '#4c4280' };
/** The light of a lantern that goes past on it */
const passing = (look, share) => (share > 0.03 ? { ...look, lit: mixHex(look.lit, '#f0b0b8', Math.round(share * 12) / 12) } : look);
const tinted = (share) => { const u = Math.round(share * 16) / 16; return { ...LITTLE, base: mixHex('#7d75ae', LITTLE.base, u), lit: mixHex('#b9b2de', LITTLE.lit, u), dark: mixHex('#2f2660', LITTLE.dark, u), seam: mixHex('#544a8c', LITTLE.seam, u) }; };
const fade = (c, x0, x1, stops) => { const g = c.createLinearGradient(x0, 0, x1, 0); for (const [u, colour] of stops) g.addColorStop(u, colour); return g; };
const BEAM_INK = '#4a1a52';
/** The light of its eyes on the wall, and the words in it. eye = where it comes from in px, reach 0..1 = how far to the left it has come, a = how strong it is */
export function coneOfEyes(ctx, t, { list, eye: [x, y], reach = 1, a = 1, credit = 0 }) {
  if (a <= 0 || reach <= 0) return;
  const half = (px) => 20 + 0.44 * (x - px);
  const swings = 0.013 * Math.sin(0.95 * t); // it moves its head a little, and far away the light goes up and down
  const edge = (px, side, more = 0) => [px, y + 14 + side * (half(px) + more) + swings * (x - px)];
  onItsPage(ctx, a, (c) => {
    const dark = s2(lin(0, 0.7, reach));
    c.fillStyle = fade(c, 1500, -60, [[0, 'rgba(58,22,84,0)'], [0.35, `rgba(58,22,84,${0.86 * dark})`], [1, `rgba(38,14,66,${0.95 * dark})`]]);
    c.fillRect(-60, -60, 1560, 1200);
    onItsPage(c, 1, (b) => {
      for (const [more, share] of [[46, 0.28], [22, 0.4]]) form(b, [[x, y - 30], edge(-60, -1, more), edge(-60, 1, more), [x, y + 40]], rgba('#ffb765', share));
      within(b, poly([[x, y - 26], edge(-60, -1), edge(-60, 1), [x, y + 36]]), (q) => {
        form(q, box(-80, -80, W + 160, H + 160), '#ffd489', sh(x + 60, y, x - 760, y, '#fff6d4', 0.95), sh(-260, 460, 260, 460, '#f0a45c', 0.6));
        const r = prng(14);
        for (let i = 0; i < 90; i++) { // dust that drifts in it
          const [u, v, size] = [(r() + 0.026 * t * (0.5 + r())) % 1, r() - 0.5, 1.6 + 3.4 * r() ** 2];
          const px = mix(x - 60, -40, u);
          form(q, (k) => k.arc(px, y + 14 + 1.7 * v * half(px) + 10 * Math.sin(0.8 * t + 9 * v), size, 0, 7), rgba('#fffdf0', Math.min(1, 6 * u, 6 * (1 - u))));
        }
      });
      if (reach < 1) { // its front is soft, it runs to the left
        const front = mix(x + 80, -520, reach);
        b.globalCompositeOperation = 'destination-in';
        b.fillStyle = fade(b, front, front + 460, [[0, 'rgba(0,0,0,0)'], [1, '#000']]);
        b.fillRect(-60, -60, W + 120, H + 120);
      }
    });
    const style = { size: 164, font: 'italic', color: BEAM_INK };
    words(c, t, list.slice(0, 3), 96, 446, style);
    words(c, t, list.slice(3), 96, 612, style);
    type(c, 'ORYLAB, TOKYO', 104, 706, { size: 36, font: 'sans', weight: 700, sp: 8, color: '#7a3468', a: credit });
  });
}

// ── 4.64 · one long line over the roofs ──────────────────────────────────────────────────────────────────────────────
/** The lit window under the roof in the picture without a camera: its middle and its width, 16 : 9 */
const ATTIC = { x: 1420, y: 270, w: 160 };
const ATTIC_UNIT = ATTIC.w / 800; // the room behind it is drawn 800 wide
const townDusk = ground('town at dusk', (c) => {
  wash(c, (x, y) => 0.04 + y / 900 + 0.05 * Math.sin(x / 330 + y / 90) + 0.18 * Math.exp(-(((x - 1250) / 700) ** 2) - ((y - 560) / 200) ** 2), [[0, '#241a5c'], [0.32, '#54358c'], [0.56, '#a8558e'], [0.74, '#ec9a62'], [1, '#ffd58e']], 83, 0.26);
  const r = prng(27);
  for (let i = 0; i < 46; i++) { const y = 420 * r() ** 1.6 + 14; form(c, (q) => q.arc(W * r(), y, 1.2 + 1.8 * r(), 0, 7), rgba('#fff2d8', 0.75 - y / 700)); }
  for (const [x, y, w, k] of [[330, 250, 320, 1], [760, 150, 250, 0.7], [1010, 420, 330, 0.8], [1760, 470, 300, 0.9]]) form(c, (q) => blob(q, [[x - w, y, 1], [x - 0.5 * w, y - 16 * k], [x - 0.1 * w, y - 34 * k], [x + 0.3 * w, y - 14 * k], [x + w, y, 1], [x, y + 8]]), rgba('#ffb98a', 0.34), sh(x + w, y - 20, x, y, '#ffe0b0', 0.5));
});
/** The two boards of a gable: straight from the ridge to the eaves */
const gable = (x, top, half, y, thick) => [[x, top], [x + half, y], [x + half - thick * 0.55, y + thick * 0.75], [x, top + thick * 1.5], [x - half + thick * 0.55, y + thick * 0.75], [x - half, y]];
/** One house: eaves at y, ridge w * pitch above them. side = its long side faces us, otherwise its gable */
function roofHouse(c, x, y, w, pitch, [wall, roof, lit, dark], { side = true, chimney = 0.3, panes = 2, seed = 1 } = {}) {
  const high = w * pitch;
  const down = 700;
  form(c, box(x - w * 0.46, y - 4, w * 0.92, down), wall, sh(x + 0.5 * w, y, x - 0.1 * w, y, mixHex(wall, lit, 0.45), 0.7), sh(x, y + 380, x, y + 60, dark, 0.95));
  if (chimney) { const cx = x + (chimney - 0.5) * w; const top = y - high * (side ? 1.24 : 1.05); form(c, box(cx - 0.045 * w, top, 0.09 * w, high * 0.8), roof, sh(cx + 0.06 * w, top, cx - 0.02 * w, top, lit, 0.7), sh(cx - 0.07 * w, top, cx, top, dark, 0.7)); form(c, box(cx - 0.055 * w, top - 0.02 * w, 0.11 * w, 0.025 * w), dark, sh(cx + 0.07 * w, top, cx, top, lit, 0.7)); }
  const shape = side ? [[x - 0.42 * w, y - high], [x + 0.42 * w, y - high], [x + 0.54 * w, y], [x - 0.54 * w, y]] : [[x, y - high], [x + 0.55 * w, y], [x + 0.48 * w, y + 0.02 * w], [x - 0.48 * w, y + 0.02 * w], [x - 0.55 * w, y]];
  if (side) {
    form(c, shape, roof, sh(x + 0.6 * w, y - high, x - 0.1 * w, y, lit, 0.75), sh(x - 0.6 * w, y, x, y - high, dark, 0.7), (q) => {
      for (let row = 1; row < 8; row++) form(q, box(x - 0.6 * w, y - high + (row / 8) * high, 1.2 * w, Math.max(1.2, 0.006 * w)), rgba(dark, 0.45));
      const r = prng(seed);
      for (let i = 0; i < 26; i++) form(q, box(x - 0.55 * w + r() * 1.05 * w, y - high + (Math.floor(r() * 8) / 8) * high, 0.05 * w, high / 8), rgba(r() > 0.5 ? lit : dark, 0.16));
    });
    form(c, limb([[x - 0.425 * w, y - high], [x + 0.425 * w, y - high]], [0.012 * w, 0.012 * w], 8), dark, sh(x, y - high - 0.02 * w, x, y - high, lit, 0.9));
  } else {
    form(c, [[x, y - high + 0.05 * w], [x + 0.46 * w, y], [x - 0.46 * w, y]], wall, sh(x + 0.5 * w, y, x - 0.1 * w, y, mixHex(wall, lit, 0.45), 0.7));
    form(c, gable(x, y - high, 0.55 * w, y, 0.05 * w), roof, sh(x + 0.5 * w, y - high, x, y - 0.4 * high, lit, 0.9));
  }
  for (let i = 0; i < panes; i++) { const px = x + (((i + 0.5) / panes) - 0.5) * 0.7 * w; const [pw, ph] = [0.1 * w, 0.15 * w]; form(c, box(px - pw / 2, y + 0.09 * w, pw, ph), mixHex(dark, '#0c0828', 0.35), sh(px + pw, y + 0.09 * w, px - 0.3 * pw, y + 0.2 * w, mixHex(wall, lit, 0.6), 0.5)); form(c, box(px - pw * 0.62, y + 0.09 * w + ph, pw * 1.24, 0.016 * w), roof); }
}
const FAR = ['#7a4a90', '#8c5698', '#f0a680', '#4a2f7c'];
const MIDDLE = ['#5a3a82', '#6b4290', '#f2a878', '#2f2064'];
const NEAR = ['#3a2868', '#4a3078', '#e89474', '#1a1244'];
const roofsFar = ground('roofs far', (c) => {
  for (const [x, y, w, p, side] of [[90, 560, 240, 0.3, 1], [300, 585, 200, 0.46, 0], [500, 556, 250, 0.3, 1], [735, 590, 220, 0.42, 0], [960, 560, 250, 0.32, 1], [1160, 590, 210, 0.44, 0], [1700, 560, 230, 0.32, 1], [1880, 590, 200, 0.44, 0]]) roofHouse(c, x, y, w, p, FAR, { side, seed: x });
});
const roofsMiddle = ground('roofs in the middle', (c) => {
  for (const [x, y, w, p, side, chimney] of [[190, 720, 380, 0.32, 1, 0.24], [560, 760, 330, 0.44, 0, 0], [900, 712, 380, 0.3, 1, 0.75], [1210, 770, 340, 0.4, 0, 0.7], [1760, 740, 380, 0.32, 1, 0.7]]) roofHouse(c, x, y, w, p, MIDDLE, { side, chimney, seed: x });
});
const roofsNear = ground('roofs near by', (c) => {
  for (const [x, y, w, p, side, chimney] of [[980, 960, 560, 0.26, 1, 0.8], [1560, 985, 620, 0.27, 1, 0.22]]) roofHouse(c, x, y, w, p, NEAR, { side, chimney, seed: x });
});
/** The house with the lit window, drawn with lines so that it stays sharp from near by. Its middle is ATTIC */
function atticHouse(c) {
  const [hx, top, eaves, half] = [ATTIC.x, 116, 470, 330];
  form(c, box(hx - 0.86 * half, eaves - 60, 1.72 * half, 500), '#6a4590', sh(hx + half, 0, hx - 0.2 * half, 0, '#f0a680', 0.55), sh(0, 800, 0, 560, '#3a2468', 0.9));
  form(c, [[hx, top + 20], [hx + 0.93 * half, eaves], [hx - 0.93 * half, eaves]], '#6a4590', sh(hx + half, eaves, hx - 40, top + 160, '#f0a680', 0.6), sh(hx - half, eaves, hx - 60, 300, '#40296e', 0.8));
  for (let i = 1; i < 13; i++) { const y = top + 40 + i * 25; const wide = (0.93 * half * (y - top - 20)) / (eaves - top - 20); form(c, box(hx - wide, y, 2 * wide, 1.6), rgba('#36225f', 0.5)); }
  form(c, gable(hx, top, half + 14, eaves + 14, 34), '#4a2f78', sh(hx + half, top, hx + 20, 300, '#ffbe8a', 0.95), sh(hx - half, eaves, hx - 120, 260, '#2c1c56', 0.8));
}
/** The lamp in there has just gone on and is too bright to see anything else. glare 0..1 = how far it reaches, in the units of atticRoom() */
const atticGlare = (c, glare) => { if (glare > 0) form(c, box(-404, -230, 808, 460), rgba('#fff0c0', lin(0.75, 1, glare)), orb(118, 70, 1300 * glare ** 1.7, '#fff0c0', 1, 0.4)); };
const atticBar = (c) => form(c, box(168, -226, 12, 452), '#5c2f6e', sh(192, 0, 168, 0, '#ffd09a', 0.8)); // of its window, in the same units
/** Out of the clip into that window: the camera goes back, then the lamp in the room goes on and its light swallows the clip. With u = 0.84 there is only light */
export function clipToAttic(ctx, field, u, after, clip) {
  const glare = lin(0.3, 0.84, u);
  clipInField(ctx, field, q4(u), glare < 1 ? 1 : 0, after, (c) => { clip(c); placed(c, [W / 2, H / 2], W / 800, [0, 0], (q) => { atticGlare(q, glare); faded(q, lin(0.25, 0.85, glare), atticBar); }); });
}
/** Who sits there: the room under the slope, 800 × 450, origin in its middle. A stranger at a laptop, on the head a pointed cap with a bobble. glare 0..1 = the lamp still blinds us, and as its light goes back we see who sits there */
function atticRoom(c, t, glare) {
  form(c, box(-404, -230, 808, 460), '#f0a24c', orb(90, 20, 470, '#ffe9a8', 1, 0.6), sh(-420, 0, -90, 0, '#a8527a', 0.85), sh(0, 260, 0, 90, '#b8608a', 0.6));
  form(c, [[-404, -230], [-120, -230], [-404, 60]], '#8c4478', sh(-140, -100, -330, -160, '#e8925a', 0.7)); // the slope of the roof on both sides
  form(c, [[404, -230], [190, -230], [404, 10]], '#a8556e', sh(200, -60, 360, -170, '#ffc878', 0.8));
  for (const [x0, x1] of [[-300, -404], [-210, -404]]) form(c, limb([[x0, -230], [x1, -230 + (x0 - x1)]], [6, 6], 6), rgba('#5c2a66', 0.55));
  halo(c, 118, 70, 260, '#fff4c8', 0.9, { grain: 0.35 });
  // the desk, the laptop seen from its side
  form(c, box(-20, 168, 424, 14), '#6a2f5e', sh(0, 160, 0, 184, '#ffdc98', 0.9));
  form(c, [[96, 168], [210, 168], [262, 34], [252, 32], [200, 158], [96, 160]], '#4a2058', sh(80, 100, 230, 110, '#fff0c0', 0.9));
  stranger(c, t, 5 * Math.sin(1.7 * t));
  atticGlare(c, glare); // over everything: nobody becomes see-through, the light goes back into its lamp and leaves them standing there
}
/** The one who looks through its eyes: only an outline at the desk, busy with both hands */
function stranger(c, t, nod) {
  const dark = '#43184e';
  const types = 5 * Math.sin(9 * t) * (0.5 + 0.5 * Math.sin(1.9 * t));
  form(c, (q) => blob(q, [[-250, 260, 1], [-236, 120], [-196, 38], [-120, 8 + nod], [-52, 40], [-24, 130], [-30, 260, 1]]), dark, sh(40, 60, -110, 90, '#d9774e', 0.75));
  form(c, limb([[-86, 74 + nod], [-40, 146], [60, 156], [128, 158 + types]], [36, 30, 22, 13], 26), dark, sh(60, 60, 20, 150, '#ffb872', 0.8));
  form(c, box(-104, -30 + nod, 44, 56), dark);
  form(c, (q) => blob(q, [[-142, -76 + nod], [-108, -118 + nod], [-52, -112 + nod], [-30, -72 + nod], [-22, -44 + nod], [-34, -8 + nod], [-70, 8 + nod], [-118, -6 + nod], [-144, -36 + nod]]), dark, sh(10, -50, -56, -50, '#ffbe78', 0.85));
  // the cap falls back over
  const swing = 8 * Math.sin(1.7 * t - 0.6);
  form(c, (q) => blob(q, [[-20, -84 + nod, 1], [-34, -128 + nod], [-86, -170 + nod], [-150, -172 + nod], [-206, -128 + swing], [-222, -78 + swing], [-204, -76 + swing], [-180, -106 + swing], [-160, -88 + nod], [-148, -62 + nod, 1]]), '#2a6a72', sh(10, -120, -90, -130, '#a8e0c0', 0.8), sh(-230, -60, -150, -120, '#173c50', 0.8));
  form(c, limb([[-154, -66 + nod], [-90, -96 + nod], [-16, -84 + nod]], [17, 18, 16], 20), '#fff2dc', sh(-170, -60, -80, -80, '#c98ab0', 0.8));
  form(c, (q) => q.arc(-214, -66 + swing, 21, 0, 7), '#fff2dc', sh(-240, -46 + swing, -208, -70 + swing, '#c98ab0', 0.8));
}
const LINE = [[1366, 306], [1130, 398], [762, 588], [560, 800]]; // from the laptop over two ridges to his back
/**
 * The line from the eye of the robot over the roofs to the stranger. out 0..1 = the camera goes back from the window to the whole town,
 * lamp 0..1 = the light in there is on, glare 0..1 = it still blinds us, line 0..1 = how far the light on it has come, look, eyes = the robot in front of us, second 0..1 = another thread, from outside the picture, goes over the town to the left
 */
export function overTheRoofs(ctx, t, { out = 1, lamp = 1, glare = 0, line = 1, eyes = 1, nod = 0, turn = 0, second = 0, screen = [560, 250, 800] } = {}) {
  const from = [ATTIC.x, ATTIC.y];
  const start = [screen[0] + screen[2] / 2, screen[1] + (screen[2] * 9) / 32];
  const zoom = (screen[2] / ATTIC.w) ** (1 - out);
  const near = (zoom - 1) / (screen[2] / ATTIC.w - 1);
  const at = [mix(from[0], start[0], near ** 0.8), mix(from[1], start[1], near ** 0.8)];
  const layer = (depth, draw) => placed(ctx, [mix(from[0], at[0], depth), mix(from[1], at[1], depth) + 260 * near * (depth > 1 ? depth : 0)], zoom ** depth, from, draw);
  layer(0.25, (c) => townDusk(c));
  layer(0.75, (c) => roofsFar(c));
  layer(1, (c) => {
    atticHouse(c);
    const [w, h] = [ATTIC.w, ATTIC.w * 0.5625];
    halo(c, ...from, 330, '#ffc070', 0.75 * lamp + 0.2 * glare * lamp, { grain: 0.35 });
    form(c, box(from[0] - w / 2 - 8, from[1] - h / 2 - 8, w + 16, h + 16), '#4a2a6c', sh(from[0] + 100, 0, from[0], 0, '#ffd09a', 0.9));
    within(c, box(from[0] - w / 2, from[1] - h / 2, w, h), (q) => placed(q, from, ATTIC_UNIT, [0, 0], (r) => { atticRoom(r, t, glare); atticBar(r); }));
    form(c, box(from[0] - w / 2 - 15, from[1] + h / 2 + 5, w + 30, 9), '#7a4a86', sh(from[0], from[1] + h / 2 + 2, from[0], from[1] + h / 2 + 14, '#ffd8a0', 0.9 * lamp));
  });
  layer(1.06, (c) => roofsMiddle(c));
  layer(1.12, (c) => {
    LINE.slice(1).forEach((to, i) => {
      const here = clamp(line * 3 - i);
      thread(c, LINE[i], to, { slack: 0.07 + 0.02 * i, sway: 5, t: t + i, width: 2.4 + 0.9 * i, pulse: here > 0 && here < 1 ? here : null, glow: 0.75 + 0.25 * (here > 0 ? 1 : 0) });
    });
  });
  // another line, from somebody we do not see: it comes from outside, passes high above her roof and goes on to the left. It never touches her window, for she has nothing to do with what stood in your bathroom
  if (second > 0) thread(ctx, [2000, -8], [-70, 98], { slack: 0.022, sway: 5, t, width: 3.4, grown: second, pulse: second < 1 ? second * 0.97 : null });
  layer(1.4, (c) => roofsNear(c));
  layer(1.9, (c) => {
    form(c, limb([[-80, 1010], [500, 1002], [1000, 1012]], [22, 22, 22], 30), '#5a3a82', sh(0, 975, 0, 1012, '#ffc08a', 0.8)); // the ledge it sits on
    form(c, box(-80, 1016, 1100, 200), '#2a1c58');
    little(c, 372, 1004, 830, { t, yaw: 13, turn, nod, eyes, l: 0.22, r: 0.95, shade: 0.75, lamp: 0.7 });
  });
}
/** 4.65: the thread comes from the right, from where that attic is, and goes under the dark ceiling to the back of his head. Before the bright window it would be a brown stick, up there it shines */
export function threadToHisBack(ctx, t, u, pulse) {
  thread(ctx, [1980, 22], [620, 236], { slack: 0.012, sway: 6, t, grown: u, width: 4.6, pulse: [lin(pulse - 0.2, pulse + 0.9, t), lin(pulse + 0.55, pulse + 1.65, t), lin(pulse + 1.3, pulse + 2.4, t)] });
}

// ── 4.66 to 4.68 · the same two, and one of them says hello ──────────────────────────────────────────────────────────
const TWO = { left: 500, right: 1420, y: 876, h: 640 };
const goldWall = ground('gold wall', (c) => {
  wash(c, (x, y) => 0.24 + 0.52 * Math.exp(-(((x - 1050) / 1000) ** 2) - ((y - 330) / 560) ** 2), [[0, '#c97a58'], [0.35, '#e6a260'], [0.7, '#f8cb7c'], [1, '#ffe6a4']], 91, 0.24);
  c.drawImage(plate(W + 120, 330, (x, y) => 0.15 + 0.75 * Math.exp(-(((x - 1210) / 900) ** 2)) - y / 900, [[0, '#8a4a72'], [0.45, '#cf7f62'], [0.8, '#f3b970'], [1, '#ffd98c']], { grain: 0.3, seed: 92 }), -60, 842);
  form(c, box(-60, 814, W + 120, 31), '#e8b070', sh(-60, 0, 900, 0, '#b86a58', 0.6), sh(0, 812, 0, 836, '#fff0c4', 0.8)); // the skirting board
  form(c, box(-60, 842, W + 120, 4), rgba('#7a3a5c', 0.55));
});
/** The sun of a window that we do not see lies on this wall: four slanting panes, in them the shadow of a branch that moves a little */
const PANES = (() => { const at = (u, v) => [470 + 1010 * u + 170 * (0.5 - v), 26 + 700 * v + 74 * u]; const [b, d] = [0.016, 0.022]; return [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, k]) => [at(i ? 0.5 + b : 0, k ? 0.5 + d : 0), at(i ? 1 : 0.5 - b, k ? 0.5 + d : 0), at(i ? 1 : 0.5 - b, k ? 1 : 0.5 - d), at(i ? 0.5 + b : 0, k ? 1 : 0.5 - d)]); })();
const sunOnWall = () => art('s4b sun on the wall', W, H, (c) => { for (const pane of PANES) form(c, pane, '#ffeeb4', sh(1500, 60, 700, 700, '#fffbe2', 0.9)); });
const LEAVES = [[1452, 92, 2.5, 150], [1396, 166, 2.9, 132], [1470, 236, 2.2, 150], [1300, 90, 3.4, 124], [1388, 330, 2.35, 140], [1356, 262, 2.95, 92], [1476, 410, 1.95, 128]]; // none of them behind the O of HELLO
function windowSun(ctx, t, a) {
  if (a <= 0) return;
  onItsPage(ctx, a, (c) => {
    c.drawImage(sunOnWall(), 0, 0);
    within(c, (q) => { for (const pane of PANES) { q.moveTo(...pane[0]); for (const p of pane.slice(1)) q.lineTo(...p); q.closePath(); } }, (q) => {
      const shade = '#e3a06a';
      form(q, limb([[1580, 20], [1452, 170 + 5 * Math.sin(0.9 * t)], [1300, 250 + 9 * Math.sin(0.9 * t - 0.4)]], [8, 6, 3], 20), shade);
      LEAVES.forEach(([x, y, way, long], i) => {
        const a1 = way + 0.09 * Math.sin(1.1 * t + 0.9 * i);
        const [dx, dy] = [Math.cos(a1), Math.sin(a1)];
        const [px, py] = [x + 6 * Math.sin(0.9 * t - 0.3 * i), y + 5 * Math.sin(0.9 * t - 0.2 * i)];
        const spot = (u, v) => [px + long * (u * dx - v * dy), py + long * (u * dy + v * dx)];
        form(q, (e) => blob(e, [[...spot(0, 0), 1], spot(0.32, 0.19), spot(0.7, 0.17), [...spot(1.02, 0), 1], spot(0.7, -0.17), spot(0.32, -0.19)]), shade);
      });
    });
  });
}
/**
 * The giant on the left, the small one on the right, in front of light. same 0..1 = both become as large as the other, word 0..1 = HELLO, letter by letter,
 * greet 0..1 = the flipper goes up and it leans forward, eyes, tags 0..1 = the two signs come out, dusk 0..1 = the wall goes dark and the light of its eyes is left
 * below = px: the floor and the two on it are still that much too low, there is only light
 */
export function sideBySide(ctx, t, { same = 1, word = 0, greet = 0, eyes = 0, tags = 0, dusk = 0, near = 0, below = 0 } = {}) {
  const [tall, small] = [mix(850, TWO.h, same), mix(250, TWO.h, same)];
  placed(ctx, [960, 540 - 8 * s2(dusk)], 1 + 0.11 * near + 0.18 * s2(dusk), [960 + 40 * s2(dusk), 505], (c) => {
    if (below > 0) { c.save(); c.translate(0, below - 119); c.scale(1, -1); goldWall(c); c.restore(); c.translate(0, below); } // the wall goes on upwards
    goldWall(c);
    windowSun(c, t, 1 - s2(lin(0, 0.7, dusk)));
    if (dusk > 0) { const [high, low] = [['#cf9cc4', '#4c328e'], ['#c48cc6', '#5c3488']].map(([between, night]) => (dusk < 0.5 ? mixHex('#ffffff', between, 2 * dusk) : mixHex(between, night, 2 * dusk - 1))); tint(c, 'multiply', 1, [0, 0, 0, H], [[0, high], [1, low]]); }
    const glow = eyes * (0.35 + 0.65 * dusk);
    if (glow > 0) { halo(c, TWO.right, 420, 900, '#ffc05c', 0.75 * glow, { grain: 0.35 }); halo(c, TWO.right - 120, TWO.y + 40, 900, '#ffcf80', 0.95 * glow, { flat: 0.12, grain: 0.5 }); }
    // The word is dark on the bright wall and bright on the dark one. It never takes on the tone of the wall in between: the light of its eyes runs over it from the right, letter after letter
    const edge = mix(1290, 620, lin(0.42, 0.68, dusk));
    const inks = [[-60, edge, mixHex('#7a3a74', '#3d1452', Math.round(12 * lin(0, 0.5, dusk)) / 12)], [edge, W + 60, mixHex('#fff6d6', '#ffdf9a', Math.round(12 * lin(0.6, 1, dusk)) / 12)]];
    for (const [from, to, ink] of dusk <= 0.42 ? [inks[0]] : dusk >= 0.68 ? [inks[1]] : inks) {
      const word5 = (q) => 'HELLO'.split('').forEach((letter, i) => {
        const u = lin(i * 0.14, i * 0.14 + 0.44, word);
        if (u > 0) type(q, letter, [716, 850, 966, 1068, 1180][i], 300 + 18 * dusk + 26 * (1 - bk(u, 1.6)) - 8 * greet * Math.sin(3 * t + i), { size: 212, align: 'center', color: ink, a: Math.min(1, 3 * u) });
      });
      if (dusk > 0.42 && dusk < 0.68) within(c, [[from + (from === edge ? 24 : 0), 60], [to + (to === edge ? 24 : 0), 60], [to - (to === edge ? 24 : 0), 360], [from - (from === edge ? 24 : 0), 360]], word5);
      else word5(c);
    }
    for (const [x, h, w] of [[TWO.left, tall, 0.2], [TWO.right, small, 0.27]]) form(c, [[x - 0.7 * w * h, TWO.y - 3], [x + 0.7 * w * h, TWO.y - 3], [x + (x < 900 ? -0.5 : 0.6) * h * 0.8 + w * h, TWO.y + 200], [x + (x < 900 ? -0.5 : 0.6) * h * 0.8 - w * h, TWO.y + 200]], rgba('#6a2c62', 0.5 * (1 - 0.6 * dusk)), sh(0, TWO.y + 210, 0, TWO.y + 40, '#d98a5c', 0.9 * (1 - dusk)));
    const him = { t, yaw: 6, eyes: 0, l: 0.35 * (1 - dusk), r: 0.75, shade: 0.75 + 0.25 * dusk, ground: 1 };
    giant(c, TWO.left, TWO.y, tall, him);
    const { chest } = giantAt(TWO.left, TWO.y, tall, him);
    const flip = bk(tags, 1.3);
    if (tags > 0) nameTag(c, chest.x, chest.y - 0.02 * tall, 0.32 * tall, { name: '', flat: clamp(flip, 0.02, 1), l: 0.4, r: 0.8, lift: 3 });
    little(c, TWO.right, TWO.y, small, { t, yaw: -8 * same * (1 - 0.4 * tags), eyes, wave: greet, arms: [0, 0], sway: -0.32 * greet, nod: -0.12 * greet + 0.05 * Math.sin(1.6 * t), tilt: -0.22 * greet * (1 - tags) + 0.12 * Math.sin(0.9 * t) * greet, l: 0.7, r: 0.6, shade: 0.55, lamp: 0.8 * eyes, sign: tags > 0 ? { name: 'CHIFUYU', w: 440, flat: clamp(flip, 0.02, 1), lift: 3 } : null });
  });
}

// ── 4.69 and 4.70 · in hiding, and with a name ───────────────────────────────────────────────────────────────────────
const NIGHT_DOOR = { view: { x: 3.35, h: 1.55, d: 5.6, yh: 364, f: 2200 }, light: 'night', lamp: 1, inside: 0, plant: false };
const nightDoor = () => memo('s4b night door', () => frontDoor(NIGHT_DOOR));
const CAKE_LOOK = dress(['#b9668c', '#ffd8c4', '#55295e'], 'light', { hair: '#6a3a2a' }); // not the green of the visitor in Asakusa: somebody else
const HIDDEN_LOOK = dress(['#161a48', '#7d9cf0', '#0a0c2c'], 'dark', { hair: '#0a0c2c' });
/** A cake on a plate, w wide, its lower edge at y */
function cake(c, x, y, w) {
  form(c, (q) => q.ellipse(x, y, 0.62 * w, 0.075 * w, 0, 0, 7), '#f4ecff', sh(x + 0.6 * w, y - 10, x, y, '#ffffff'), sh(x - 0.7 * w, y + 10, x, y, '#8a80c0', 0.8));
  const tier = (cy, tw, th, colours) => {
    form(c, (q) => { q.moveTo(x - tw / 2, cy - th); q.lineTo(x - tw / 2, cy); q.ellipse(x, cy, tw / 2, 0.11 * tw, 0, Math.PI, 0, true); q.lineTo(x + tw / 2, cy - th); q.closePath(); }, colours[0], sh(x - 0.6 * tw, 0, x, 0, colours[1], 0.9), sh(x + 0.62 * tw, 0, x + 0.12 * tw, 0, colours[2], 0.8));
    form(c, (q) => blob(q, [[x - tw / 2 - 3, cy - th], [x - tw * 0.36, cy - th + 0.17 * w], [x - tw * 0.22, cy - th + 0.07 * w], [x - tw * 0.06, cy - th + 0.2 * w], [x + tw * 0.12, cy - th + 0.08 * w], [x + tw * 0.3, cy - th + 0.16 * w], [x + tw / 2 + 3, cy - th], [x + tw * 0.3, cy - th - 0.1 * w], [x - tw * 0.3, cy - th - 0.1 * w]]), '#fff6e2', sh(x + 0.6 * tw, cy, x, cy - th, '#d9b6d8', 0.8));
  };
  tier(y - 0.03 * w, 0.92 * w, 0.32 * w, ['#c88a5a', '#ffd9a0', '#7a4058']);
  for (const [dx, dy] of [[-0.3, 0], [-0.14, 0.035], [0.15, 0.04], [0.31, 0]]) form(c, (q) => q.arc(x + dx * w, y - 0.41 * w + dy * w, 0.055 * w, 0, 7), '#6a42b8', sh(x + dx * w - 8, y - 0.48 * w, x + dx * w, y - 0.39 * w, '#d8c0ff'));
}
/** The sticker of the two before, with words that can be read from over here. (x, y) = its middle, w = its width */
function guestSign(ctx, x, y, w) {
  placed(ctx, [x, y], w / 100, [0, 0], (c) => {
    form(c, rr(-49, -26, 100, 56, 2.6), rgba('#0a1040', 0.5));
    form(c, rr(-50, -28, 100, 56, 2.6), CREAM[0], sh(-50, -28, 0, 10, CREAM[1], 0.6), sh(50, 28, 5, 0, '#c4c9e6', 0.6), (q) => {
      form(q, box(-50, -28, 100, 20), '#2450b8', sh(-50, 0, 6, 0, '#4f7be0', 0.7), sh(50, 0, 10, 0, '#16308a', 0.6));
      type(q, 'MY NAME IS', 0, -12.6, { size: 14.8, font: 'sans', weight: 700, sp: 0.2, align: 'center', color: CREAM[1] });
      type(q, 'SAM', 0, 20.5, { size: 30, align: 'center', color: '#1c2a78' });
    });
  });
}
/** In px: the lamp, the middle of its light, where the one in hiding stands, where the guest stands */
const guestAt = () => {
  const { S, at } = nightDoor();
  const lamp = [at.lamp.x, at.lamp.y];
  const spot = (X, Z) => { const [x, y] = S.pt(X, 0, Z); return { x, y, k: S.k(Z) }; };
  return { lamp, pool: spot(3.0, 0.1), hides: spot(4.95, 0.95), stands: spot(3.05, -0.35) };
};
/** The camera out there comes nearer, the boards of the floor stay where they are */
const PORCH = { at: [960, 990], from: [960, 1010], zoom: (near) => 1 + 0.08 * near };
const porchPoint = ([x, y], near) => [PORCH.at[0] + (x - PORCH.from[0]) * PORCH.zoom(near), PORCH.at[1] + (y - PORCH.from[1]) * PORCH.zoom(near)];
/**
 * Your front door at night. step 0..1 = whoever hides beside the light steps into it, warm 0..1 = the light turns warm,
 * on 0..1 = the lamp comes on and its hard circle falls on the mat, near 0..1 = the camera comes nearer
 */
export function besideTheLight(ctx, t, { step = 0, warm = 0, on = 1, near = 0, breath: chest = 0 } = {}) {
  const { lamp, pool, hides, stands } = guestAt();
  placed(ctx, PORCH.at, PORCH.zoom(near), PORCH.from, (c) => {
    nightDoor().back(c, 0);
    c.fillStyle = rgba('#070a2a', 0.3); c.fillRect(-60, -60, W + 120, H + 120);
    const [rx, ry] = [1.22 * pool.k, 0.24 * pool.k];
    const cone = (q) => { q.moveTo(lamp[0] - 26, lamp[1]); q.lineTo(pool.x - rx, pool.y); q.ellipse(pool.x, pool.y, rx, ry, 0, Math.PI, 0, true); q.lineTo(lamp[0] + 26, lamp[1]); q.closePath(); };
    const tone = mixHex('#ffe3a0', '#ffc76a', Math.round(12 * warm) / 12);
    if (on > 0) {
      form(c, cone, rgba(tone, 0.24 * on), sh(lamp[0], lamp[1] - 40, lamp[0], pool.y, tone, 0.5 * on));
      form(c, (q) => q.ellipse(pool.x, pool.y, rx, ry, 0, 0, 7), rgba(tone, 0.8 * on), orb(pool.x - 40, pool.y - 10, rx, '#fff6d4', 0.9 * on, 0.5));
      if (warm > 0) halo(c, pool.x, pool.y - 260, 1000, '#ff9f4a', 0.4 * warm, { grain: 0.45 });
    }
    const u = s2(step);
    const [x, y, k] = [mix(hides.x, stands.x, u), mix(hides.y, stands.y, u), mix(hides.k, stands.k, u)];
    const h = 1.75 * k;
    const lit = (q, inLight) => {
      const load = inLight ? (l, lx, ly) => cake(l, lx, ly + 128, 250) : null;
      const look = inLight ? CAKE_LOOK : HIDDEN_LOOK;
      form(q, (e) => e.ellipse(x + (inLight ? 6 : 20), y + 3, 0.2 * h, 0.028 * h, 0, 0, 7), rgba('#1c0f38', inLight ? 0.55 : 0.3));
      personF(q, x, y, h, { t, look, hair: 'curl', ph: 0.5 * step, amp: Math.sin(Math.PI * clamp(step)), arms: 'carry', load, loadW: 260, turn: mix(-0.75, 0, s2(lin(0.3, 1, step))) + (inLight ? 0.1 * Math.sin(1.4 * t) * u : 0), nod: 0.1 * u, l: inLight ? 0.6 : 0.95 * (1 - 0.5 * u), r: inLight ? 0.5 : 0, shade: inLight ? 0.5 : 1, lean: 14 * (1 - u) + 5 * chest });
      if (inLight) guestSign(q, x - 0.004 * h, y - 0.768 * h, 0.26 * h);
    };
    if (u < 1) lit(c, false);
    if (u < 1) for (const late of [0, 1.3]) { // its breath gives it away: small clouds that drift into the light
      const v = ((t + late) % 2.6) / 2.6;
      halo(c, x - 0.06 * h - 360 * v, y - 0.88 * h - 60 * v, 60 + 170 * v, '#d2d8ff', 0.75 * (1 - u) * Math.min(1, 7 * v) * (1 - v) ** 1.2, { grain: 0.35, flat: 0.8 });
    }
    if (on > 0.4 && step > 0) within(c, (q) => { cone(q); q.moveTo(pool.x + rx, pool.y); q.ellipse(pool.x, pool.y, rx, ry, 0, 0, Math.PI * 2, true); }, (q) => lit(q, true)); // all in one direction, or the circle would be a hole
  });
}

// ── 4.71 · somebody's room behind the little door ──────────────────────────────────────────────────────────────────────
/**
 * The giant's chest as large as the picture. open 0..1 = the little door, handle 0..1 = its lever is pressed, near 0..1 = how close we have come, light 0..1 = how much of it comes out through the door
 * back 0..1 = how far the camera has come out through that door · standing(ctx) = what lies behind the door, in px of the picture: it stays where it is while the frame comes nearer
 */
const CHEST = (() => { const h = 4500; const { chest } = giantAt(0, 0, h, { yaw: 0 }); return { x: 1050 - chest.x, y: 520 - chest.y, h }; })();
const chestGap = () => { const { chest } = giantAt(CHEST.x, CHEST.y, CHEST.h, { yaw: 0 }); return chest; };
const chestZoom = (near) => 1 + 0.07 * near;
export function someoneYouKnow(ctx, t, { open = 0, handle = 0, near = 0, light = 1, back = 1, standing = null } = {}) {
  const picture = pxOf(ctx);
  placed(ctx, [mix(960, 1050, back), mix(540, 520, back)], chestZoom(near) * 4.9 ** (1 - back), [1050, 520], (c) => {
    ONE_CHEST.wall(c);
    const glare = 1 - s2(lin(0.1, 0.92, open)); // first we see nothing but light, then it draws back into the lamp, and somebody is there
    const inside = standing && ((q, { w, h }) => {
      picture(q, standing);
      const glow = (r, colour) => orb(0.42 * w, -0.34 * h, r * h, colour, Math.min(1, 1.8 * glare) * light, 0.45);
      if (glare > 0) form(q, box(-w / 2, -h, w, h), null, glow(mix(0.16, 2.7, glare), P.g2), glow(mix(0.1, 2.2, glare), P.g1), glow(mix(0.05, 1, glare), P.g0));
    });
    giant(c, CHEST.x, CHEST.y, CHEST.h, { t, only: ['torso', 'left', 'right'], l: 0.45, r: 0.7, shade: 0.8, chest: { seam: 1, light, open, handle, hinge: 'right', inside } });
    const { chest } = giantAt(CHEST.x, CHEST.y, CHEST.h, { yaw: 0 });
    halo(c, chest.x, chest.y, 900, '#ffb65c', 0.2 * light * (0.4 + open) * lin(0.4, 1, back), { grain: 0.4 });
  });
}
const ONE_CHEST = { wall: ground('wall behind his chest', (c) => wash(c, (x, y) => 0.1 + 0.85 * Math.exp(-(((x - 1500) / 1000) ** 2) - ((y - 300) / 760) ** 2), [[0, '#2a1650'], [0.5, '#5e2f72'], [1, '#b05f7c']], 77, 0.3)) };

// ── 4.72 to 4.79 · Henry's room in the gold of the afternoon ─────────────────────────────────────────────────────────
/** Cameras in Henry's room: at his pillow, the whole room, nearer to door and bed, on the carpet at her height, up along the mast */
export const HENRY_VIEWS = {
  beside: { x: 1.18, h: 1.1, d: 3.68, yh: 600, f: 1500 }, // at his pillow: his head and the lamp in the middle of the picture
  whole: { x: -0.2, h: 1.5, d: 7.1, yh: 724, f: 1500 },
  nearer: { x: -0.95, h: 1.1, d: 4.1, yh: 612, f: 1500 },
  carpet: { x: -0.6, h: 0.34, d: 2.6, yh: 640, f: 1300 }, // so far to the right that the lamp is in the picture
  bedside: { x: -0.48, h: 0.34, d: 2.44, yh: 640, f: 1300 }, // where the camera on the carpet stops
};
/** Colour over the whole picture. way = [x0, y0, x1, y1] a line, [x, y, r] a circle */
const tint = (c, mode, alpha, way, stops) => {
  c.save();
  c.globalCompositeOperation = mode;
  c.globalAlpha *= alpha;
  const g = way.length === 4 ? c.createLinearGradient(...way) : c.createRadialGradient(way[0], way[1], 0.2 * way[2], ...way);
  for (const [u, colour] of stops) g.addColorStop(u, colour);
  c.fillStyle = g;
  c.fillRect(-W, -H, 3 * W, 3 * H); // also when a camera moves the picture
  c.restore();
};
/** The low sun comes in through the window: gold around it, plum in the corners it does not reach */
function afternoon(c, S, a = 1) {
  const [x, y] = S.pt(0.9, 3, 3.4);
  const way = [x, y, 6.6 * S.k(3.4)];
  tint(c, 'color', 0.66 * a, way, [[0, '#ffb45c'], [0.42, '#eaa868'], [1, '#a04a9c']]);
  tint(c, 'multiply', a, way, [[0, '#ffdca6'], [0.5, '#f8c8a4'], [1, '#e0909c']]);
  tint(c, 'overlay', 0.72 * a, way, [[0, '#ffd880'], [0.5, '#e0aa86'], [1, '#9a4c84']]);
  halo(c, x, y, 3.6 * S.k(3.4), '#ffe09a', 0.5 * a, { grain: 0.3 });
}
/** Before the day comes in only his lamp burns: he is a dark shape beside it */
function lampOnly(c, { lamp }, t, a) {
  const [x, y, w] = [lamp.x, lamp.y + 0.5 * lamp.h, lamp.w];
  tint(c, 'multiply', a, [x, y, 6.4 * w], [[0, '#ffd9a0'], [0.14, '#c98a78'], [0.34, '#54307a'], [1, '#1c1450']]);
  halo(c, x, y, 2.3 * w, '#ffb84d', (0.85 + 0.04 * Math.sin(2.1 * t)) * a, { grain: 0.4 });
}
/** A patch of sun on the floor in the shape of the window, its middle at X, Z */
function sunPatch(c, S, X, Z, a) {
  if (a <= 0) return;
  const at = (u, v) => S.pt(X + 0.75 * u - 0.45 * v, 0, Z + 0.62 * v);
  form(c, [at(-1, 1), at(1, 1), at(1, -1), at(-1, -1)], rgba('#ffdf94', 0.9 * a), orb(...at(0, 0), 0.8 * S.k(Z), '#fff8dc', 0.9 * a, 0.5));
  for (const [p, q] of [[[-0.02, 1], [-0.02, -1]], [[-1, 0], [1, 0]]]) form(c, limb([at(...p), at(...q)], [0.02 * S.k(Z), 0.025 * S.k(Z)], 6), rgba('#a8505a', 0.4 * a));
}
/** Dust that floats in the light of the window */
function motes(c, t, S) {
  const r = prng(64);
  for (let i = 0; i < 46; i++) {
    const [X, Y, Z, late, size] = [-2.6 + 4.6 * r(), 0.5 + 3 * r(), -0.9 + 3.6 * r(), 7 * r(), 0.006 + 0.007 * r()];
    const [x, y] = S.pt(X + 0.22 * Math.sin(0.31 * t + late) - 0.05 * ((t + 9 * late) % 12), Y + 0.16 * Math.sin(0.43 * t + 2 * late), Z);
    const shine = 0.5 + 0.5 * Math.sin(0.9 * t + 3 * late);
    form(c, (q) => q.arc(x, y, Math.min(5.5, size * S.k(Z)), 0, 7), rgba('#fff6cc', 0.16 + 0.5 * shine));
  }
}
/** What makes him the same man in his bed and on the screen: the colours henry.mjs gives him, and his glasses */
const HIM = { skin: ['#c98f69', '#f6c494', '#74483a'], hair: ['#7d7690', '#f0dcc4', '#4a4468'], shirt: ['#56699a', '#c4cfee', '#28325e'], glasses: '#2f1a40' };
/** The sun is low, behind the room on the right: as far over the floor, in X and Z, one metre of height throws its shadow */
export const SUN_FALL = [-1, -1.15]; // along the light of the window on the floor, see henry.mjs
/** The shadow of something `size` metres high at X, Z on the floor of the room. high 0..1 = how much of it still stands */
const throwShade = (c, { S, fall }, X, Z, size, picture, high = 1) => lies(c, S.fl(X, Z), S.fl(X + fall[0] * size * high, Z + fall[1] * size * high), size * S.k(Z), picture);
/** The bed keeps the sun off the floor before it */
function bedShade(c, S, fall) {
  const { x, Z, long } = HENRY.bed;
  const corners = [[x, 0.3], [x, 0.98], [x + long, 0.3], [x + long, 1.3]].flatMap(([X, high]) => [Z, Z + 0.95].map((far) => S.fl(X + high * fall[0], far + high * fall[1])));
  form(c, hull(corners), null, sh(0, S.Y(0, Z), 0, S.Y(0, Z + fall[1]), '#3a1244', 0.62));
}
const ballShade = () => shadeOf('ball', (c, colour) => ball(c, 0, -500, 500, { flat: colour }));
const poleShade = () => shadeOf('pole', (c, colour) => pole(c, 0, 0, 1000, { yaw: 40, tint: colour, tag: null }), 7);
/**
 * The room. cam = a camera { x, h, d, yh, f } · door 0..1 · nod = his head · title 0..1 = HENRY EVANS on the wall over the door
 * day 0..1 = how much of the afternoon has come in: 0 = night, only his lamp burns
 * sun = { X, Z, a } a patch of sun on the floor, fall = where the shadows go · things = [{ X, Z, draw(c, { x, y, k, S, fall }) }, …] whatever stands or lies in the room, from any distance, the bed among them
 */
export function henryDay(ctx, t, { cam, day = 1, door = 0, nod = 0, title = 0, sun = null, fall = SUN_FALL, things = [], over = null }) {
  const room = henryRoom({ view: cam, hour: mix(0.12, 1, day), lamp: 1, door, nod, neat: true });
  const { S } = room;
  room.back(ctx, t);
  afternoon(ctx, S, day);
  if (title > 0) {
    const size = 0.8 * S.k(3.38);
    const [x, y] = S.pt(-3.6, 5.05, 3.38);
    ['HENRY', 'EVANS'].forEach((word, line) => type(ctx, word, x + line * (widthOf(ctx, 'HENRY', { size }) + 0.27 * size), y, { size, color: '#fff0cc', a: s2(lin(line * 0.35, 0.6 + line * 0.35, title)) }));
  }
  const sorted = [...things].sort((a, b) => b.Z - a.Z);
  const put = ({ X, Z, draw }) => { const [x, y] = S.pt(X, 0, Z); draw(ctx, { x, y, k: S.k(Z), S, fall }); };
  sorted.filter(({ Z }) => Z > 1.2).forEach(put);
  faded(ctx, day, (c) => bedShade(c, S, fall));
  room.bed(ctx, t);
  if (sun) sunPatch(ctx, S, sun.X, sun.Z, sun.a);
  const nearer = sorted.filter(({ Z }) => Z <= 1.2);
  const beforeBeam = (thing) => sun?.a > 0 && thing.Z < sun.Z - 0.2; // nearer to us than the beam: it does not fall on them
  nearer.filter((thing) => !beforeBeam(thing)).forEach(put);
  if (sun?.a > 0) { // the beam from the window down to the patch: everything it passes becomes bright
    const foot = (u) => S.pt(sun.X + 0.75 * u, 0, sun.Z);
    form(ctx, [S.pt(0.1, 4.4, 3.4), S.pt(1.7, 4.4, 3.4), foot(1), foot(-1)], rgba('#fff0bc', 0.26 * sun.a), sh(...S.pt(0.9, 4.4, 3.4), ...foot(0), '#fffbe4', 0.4 * sun.a));
  }
  nearer.filter(beforeBeam).forEach(put);
  if (day < 1) lampOnly(ctx, room.at, t, 1 - day);
  faded(ctx, day, (c) => motes(c, t, S));
  over?.(ctx, room);
}
export const BALL_R = 0.2;
const GOLDEN = { l: 0.25, r: 1, shade: 0.62 };
const HER_HEIGHT = 0.86;
/** For `reach` of inRoom.girl(), when she looks to the left: both hands go from her lap onto the ball that lies before her. ball = { X, Z }, share 0..1, up = m they are lifted off it */
export const onTheBall = (ball, share, up = 0) => ({ x, y, k, S }) => {
  const h = HER_HEIGHT * k;
  const [bx, by] = S.pt(ball.X, BALL_R, ball.Z);
  const r = BALL_R * S.k(ball.Z);
  return [mix(x - 0.15 * h, bx + 0.7 * r, share), mix(y - 0.17 * h, by - 0.52 * r, share) + up * k];
};
/** The things in the room, for henryDay(). X, Z in metres */
export const inRoom = {
  /** The same thing, and while it is still behind the wall only what the open door shows of it */
  comingIn: (thing, cam) => ({ ...thing, draw: (c, at) => {
    if (thing.Z <= HENRY.back) return thing.draw(c, at);
    const S = stage(cam);
    const [[x0, y0], [x1, y1]] = [S.pt(HENRY.door.x[0], HENRY.door.y, HENRY.back), S.pt(HENRY.door.x[1], 0, HENRY.back)];
    return within(c, box(x0, y0, x1 - x0, y1 - y0), (q) => onItsPage(q, 1, (own) => thing.draw(own, at)));
  } }),
  girl: (X, Z, options = {}) => ({ X, Z, draw: (c, { x, y, k, ...at }) => {
    const { pose = 'stand', ph = 0, amp = 0 } = options;
    const step = amp > 0.5 ? Math.round((((ph % 1) + 1) % 1) * 8) % 8 : null; // her shadow walks as well
    throwShade(c, at, X, Z, HER_HEIGHT, shadeOf(`girl ${pose} ${step}`, (q, colour) => girl(q, 0, 0, 1000, { pose, reach: 0, ph: (step ?? 0) / 8, amp: step === null ? 0 : 1, flat: colour })));
    girl(c, x, y, HER_HEIGHT * k, { ...GOLDEN, ...options, reach: typeof options.reach === 'function' ? options.reach({ x, y, k, S: at.S }) : options.reach ?? null });
  } }),
  toy: (which, X, Z, options = {}) => ({ X, Z, draw: (c, { x, y, k, ...at }) => {
    throwShade(c, at, X, Z, 0.46, shadeOf(`toy ${which}`, (q, colour) => toys(q, 0, 0, 1000, { which, flat: colour })), 1 - 0.5 * Math.abs(options.fall ?? 0));
    toys(c, x, y, 0.46 * k, { which, ...GOLDEN, ...options });
  } }),
  /** there = false: only its shadow · up = m it hops off the floor */
  ball: (X, Z, { there = true, up = 0, ...options } = {}) => ({ X, Z, draw: (c, { x, y, k, ...at }) => {
    throwShade(c, at, X, Z, 2 * BALL_R, ballShade());
    if (there) ball(c, x, y - (BALL_R + up) * k, BALL_R * k, { l: 0.3, right: 1, shade: 0.6, ...options });
  } }),
};

// ── 4.76 · under the towel ───────────────────────────────────────────────────────────────────────────────────────────
const clothInside = ground('under the towel', (c) => {
  wash(c, (x, y) => 0.06 + 0.98 * Math.exp(-(((x - 1240) / 780) ** 2) - ((y - 430) / 520) ** 2), [[0, '#8a3a72'], [0.3, '#d0708a'], [0.6, '#f6ab8c'], [0.84, '#ffd9a4'], [1, '#fff0c8']], 113, 0.3);
  for (let i = 0; i < 88; i++) form(c, box(-60 + i * 23, -60, 2, H + 120), rgba('#a04a78', 0.07)); // the weave
  for (let i = 0; i < 52; i++) form(c, box(-60, -60 + i * 23, W + 120, 2), rgba('#a04a78', 0.07));
  // the two ears of the towel stand up over her head, in the very shape that hoodEar() gives them from outside: there the cloth lies double and lets less light through. Their feet run out into the cloth
  for (const [x, lean] of [[330, -0.28], [775, 0.28]]) {
    const at = (points) => points.map(([u, v]) => { const [co, si] = [Math.cos(lean), Math.sin(lean)]; return [x + 350 * (u * co - v * si), 344 + 350 * (u * si + v * co)]; });
    form(c, (q) => blob(q, at([[-0.34, 0.2], [-0.42, -0.45], [-0.16, -0.94], [0.2, -0.92], [0.42, -0.42], [0.34, 0.2]])), null, sh(x, 60, x, 420, '#a8447a', 0.78));
    form(c, (q) => blob(q, at([[-0.17, 0.1], [-0.23, -0.4], [-0.07, -0.72], [0.12, -0.7], [0.24, -0.36], [0.17, 0.1]])), null, sh(x, 60, x, 360, '#84306c', 0.42));
  }
  // the folds hang as cloth hangs, long and uneven, from above the picture down to the hem. None where the shadow comes to stand
  for (const [top, bend, foot, w, dark] of [[60, 34, -80, 13, 0.44], [975, 1002, 960, 15, 0.4], [1505, 1512, 1592, 10, 0.34], [1660, 1640, 1712, 7, 0.26], [1850, 1822, 1925, 16, 0.44]])
    form(c, limb([[top, -40], [mix(top, bend, 0.7), 300], [bend, 640], [foot, 1140]], [0.5 * w, 0.8 * w, w, 1.7 * w], 60), rgba('#a8527c', dark), sh(bend - 2 * w, 0, bend + 2 * w, 0, '#ffe2b4', 0.4));
});
/** Its lower edge, from inside: hem(x) = how high it hangs there, up = px it is lifted */
const hemLine = (x, up, t) => 1012 - up + 13 * Math.sin(x / 96 + 0.5 * t) + 9 * Math.sin(x / 41 - 0.4 * t);
/** The outline of the towel from its upper end down to the hem, `up` px lifted */
const clothShape = (up, t) => { const edge = Array.from({ length: 41 }, (_, i) => { const x = -80 + (i / 40) * (W + 160); return [x, hemLine(x, up, t)]; }); return [[-80, -2400], [W + 80, -2400], ...edge.toReversed()]; };
/**
 * We sit with her under the towel, the light comes through it. x = where the thin shadow stands, px, lean = how it tips when it brakes, up = px the hem is lifted, look = turn of her head
 * pan = px the camera still has to go to the left until it finds her beside us, past 0..1 = it goes on past her, she = false: without her
 * Under the hem the picture that lies there already can be seen.
 */
export function underTheTowel(ctx, t, { x = 1240, lean = 0, up = 0, she = true, look = 0, pan = 0, past = 0 } = {}) {
  within(ctx, clothShape(up, t), (c) => {
    c.save();
    c.translate(-pan, -0.55 * up);
    clothInside(c);
    if (pan > 0) { c.save(); c.translate(2 * W + 120, 0); c.scale(-1, 1); clothInside(c); c.restore(); } // it goes on to the right
    if (up > 0) { c.fillStyle = '#8a3a72'; c.fillRect(-60, H + 40, W + 120, 900); }
    // the shadow on the cloth: a base, a pole as thin as a finger, a small screen on top. It goes on far above us
    onItsPage(c, 0.62, (q) => {
      q.translate(x, 1030);
      q.rotate(lean);
      const wave = (y) => 5 * Math.sin(y / 70 + 0.8 * t);
      form(q, limb(Array.from({ length: 12 }, (_, i) => [wave(i * 80), -i * 80 - 20]), Array.from({ length: 12 }, () => 11), 60), '#6a2a5e');
      form(q, (e) => blob(e, [[-92, 10, 1], [-84, -44], [-40, -66], [40, -66], [84, -44], [92, 10, 1]]), '#6a2a5e');
      form(q, (e) => e.roundRect(-82 + wave(900), -1000, 164, 122, 14), '#6a2a5e');
      form(q, limb([[4, -310], [-60, -336], [-150, -320]], [12, 10, 9], 20), '#6a2a5e');
      form(q, limb([[-150, -320], [-186, -352], [-214, -338]], [8, 7, 6], 20), '#6a2a5e');
      form(q, limb([[-150, -320], [-186, -292], [-212, -302]], [8, 7, 6], 20), '#6a2a5e');
    });
    c.translate(pan, 0);
    form(c, limb(Array.from({ length: 24 }, (_, i) => { const px = -80 + i * 92; return [px, hemLine(px, up, t) + 0.55 * up - 15]; }), Array.from({ length: 24 }, () => 11), 130), '#ffe6cf', sh(0, 1070 - 0.45 * up, 0, 990 - 0.45 * up, '#b05f86', 0.7));
    c.restore();
    if (she && past < 1) placed(c, [1330 - pan, 620], 1 + 1.7 * past, [1330, 620], (q) => {
      form(q, (e) => e.ellipse(560, 1016, 330, 34, 0, 0, 7), rgba('#6a2358', 0.6));
      girl(q, 560, 1052, 1010, { t, pose: 'sit', yaw: 78, hood: 0, turn: look, nod: 0.1 + 0.25 * look, l: 0, r: 1, shade: 1, face: true });
    });
  });
}

// ── 4.77 to 4.79 · a pole, a screen, a face ──────────────────────────────────────────────────────────────────────────
/** He, drawn on its screen: an outline with glasses, no portrait. on 0..1 = he opens out of a small amber light · call 0..1 = that light is there already, with rings that run from it: somebody is calling · veil 0..1 = how much the lamp before the glass washes him out: his skin gets that much deeper, so that he stays the man in the bed */
const himDrawn = (on, tilt = 0, call = 0, t = 0, veil = 0) => (c, { w, h, wide = w }) => {
  form(c, box(-wide / 2, -h / 2, wide, h), mixHex('#141a48', '#5a2c4e', Math.round(12 * Math.max(on, 0.45 * call)) / 12), orb(0, 0.1 * h, 0.75 * wide, '#e8893a', 0.7 * on));
  if (call > 0 && on < 1) onItsPage(c, call * (1 - s2(on)), (q) => {
    halo(q, 0, 0, 0.42 * h, '#ffb648', 0.8, { grain: 0.3 });
    for (let i = 0; i < 3; i++) {
      const age = (0.9 * t + i / 3) % 1;
      q.strokeStyle = rgba('#ffcf7a', 0.9 * (1 - age) * Math.min(1, 6 * age));
      q.lineWidth = 0.03 * h;
      q.beginPath();
      q.arc(0, 0, (0.1 + 0.34 * age) * h, 0, TAU);
      q.stroke();
    }
    form(q, (e) => e.arc(0, 0, 0.075 * h, 0, 7), '#fff1c0');
  });
  if (on <= 0) return;
  if (on >= 1) return void himself(c, w, h, tilt, veil);
  onItsPage(c, Math.min(1, 3 * on), (q) => within(q, (e) => e.arc(0, 0, mix(0.075 * h, 0.72 * wide, s2(on)), 0, 7), (r) => himself(r, w, h, tilt, veil)));
};
function himself(c, w, h, tilt, veil) {
  const skin = HIM.skin.map((tone) => mixHex(tone, '#7c3a22', veil));
  c.save();
  c.translate(0, 0.5 * h);
  c.rotate(0.12 * tilt);
  c.translate(0, -0.5 * h);
  form(c, (q) => blob(q, [[-0.42 * w, 0.7 * h, 1], [-0.36 * w, 0.4 * h], [-0.12 * w, 0.27 * h], [0.12 * w, 0.27 * h], [0.36 * w, 0.4 * h], [0.42 * w, 0.7 * h, 1]]), HIM.shirt[0], sh(0.4 * w, 0.2 * h, 0, 0.5 * h, HIM.shirt[1], 0.8), sh(-0.44 * w, 0.4 * h, -0.1 * w, 0.5 * h, HIM.shirt[2], 0.6));
  form(c, box(-0.055 * w, 0.14 * h, 0.11 * w, 0.18 * h), skin[2]);
  form(c, (q) => blob(q, [[0, -0.37 * h], [0.14 * w, -0.29 * h], [0.17 * w, -0.04 * h], [0.11 * w, 0.17 * h], [0, 0.25 * h], [-0.11 * w, 0.17 * h], [-0.17 * w, -0.04 * h], [-0.14 * w, -0.29 * h]]), skin[0], sh(0.2 * w, -0.3 * h, -0.04 * w, 0, skin[1], 0.75), sh(-0.2 * w, 0.2 * h, 0, 0, skin[2], 0.5));
  form(c, (q) => blob(q, [[-0.165 * w, -0.1 * h], [-0.175 * w, -0.28 * h], [-0.08 * w, -0.41 * h], [0.08 * w, -0.41 * h], [0.175 * w, -0.28 * h], [0.165 * w, -0.1 * h], [0.12 * w, -0.23 * h], [-0.12 * w, -0.23 * h]]), HIM.hair[0], sh(0.22 * w, -0.4 * h, 0.04 * w, -0.24 * h, HIM.hair[1], 0.55), sh(-0.2 * w, -0.1 * h, -0.06 * w, -0.3 * h, HIM.hair[2], 0.6));
  c.strokeStyle = HIM.glasses;
  c.lineWidth = 0.02 * w;
  c.beginPath();
  for (const s of [-1, 1]) { c.moveTo(s * 0.076 * w + 0.058 * w, -0.05 * h); c.arc(s * 0.076 * w, -0.05 * h, 0.058 * w, 0, 7); c.moveTo(s * 0.134 * w, -0.06 * h); c.lineTo(s * 0.168 * w, -0.09 * h); }
  c.moveTo(-0.018 * w, -0.06 * h);
  c.lineTo(0.018 * w, -0.06 * h);
  c.stroke();
  c.restore();
}
/** What is still to be seen under the hem, from the picture before the towel came to the one it will be lifted from, share 0..1. Both are painted once */
export function underTheHem(ctx, share, before, after) {
  within(ctx, box(-10, 920, W + 20, 170), (c) => {
    c.drawImage(art('s4b under the hem, before', W, H, before), 0, 0);
    if (share > 0) faded(c, share, (q) => q.drawImage(art('s4b under the hem, after', W, H, after), 0, 0));
  });
}
/** How it stands in its two pictures: over her while she sits on the carpet (4.77), and beside her, to play (4.78). X, Z, tall in metres, the rest for pole() and himDrawn() */
const overHer = ({ bend = 0, face = 0, tilt = 0, call = 0 }) => ({ X: 1.613, Z: -1.42, tall: 1.24, eye: 40, far: 1100, yaw: -24, look: 14, nod: mix(0.35, -0.95, bend), lift: 0, out: 0.18, droop: 0.15, grip: 0.9, shine: 0.35 + 0.65 * Math.max(face, 0.5 * call), face, call, tilt });
const besideHer = (t, { reach, nudge, glow }) => ({ X: -1.92, Z: 0.1, tall: 1.42, eye: 560, far: 3600, yaw: 72, look: -34, nod: -0.5 * (1 - 0.4 * glow), lift: mix(0.42, 0.06, reach), out: mix(0.2, 0.5, reach) + 0.14 * nudge, droop: 0, grip: 0.9, shine: 0.9, face: 1, tilt: Math.sin(1.7 * t) });
/** It as a thing for henryDay(), with its height and the middle of its screen in px. rolled = metres its wheels have turned, shines(ctx) = only its screen once more, over a room that has become dark */
function itStands(cam, t, { X, Z, tall, face, tilt, call = 0, rolled = 0, ...pose }) {
  const S = stage(cam);
  const [x, y] = S.pt(X, 0, Z);
  const h = tall * S.k(Z);
  const options = { t, ...pose, roll: rolled * S.k(Z), light: 1, lamp: P.amber, tag: null, tone: { l: 0.35, r: 1, shade: 0.6, light: '#ffe0a0' }, ground: 0.6, screen: himDrawn(face, tilt, call, t, 0.3) };
  const { screen } = poleAt(x, y, h, options);
  return { X, Z, h, screen, shines: (c) => pole(c, x, y, h, { ...options, only: ['screen'] }), draw: (c, at, light = 0) => { throwShade(c, at, X, Z, tall, poleShade()); pole(c, x, y, h, options); if (light > 0) halo(c, screen[0], screen[1] + 30, 340, '#ffc060', 0.24 * light, { grain: 0.4 }); } };
}
const mastCam = (up) => ({ x: 1.25, h: 0.3, d: 2.4, yh: mix(610, 1240, up), f: 1000 }); // it stands on the right, where its shadow stood, he and his lamp beside it are free
/** Where its screen has come to when we are `near` 0..1 to it, and how large everything is then */
const closeTo = ([x, y], near) => ({ at: [mix(x, 960, near), mix(y, 520, near)], zoom: 1 + 1.25 * near });
/** 4.77: from the carpet up along the mast. up 0..1 = the look goes up, bend 0..1 = the screen bows down to her, face 0..1 = he comes on, near 0..1 = we go close to the screen, hem = px the towel still hangs into the picture */
export function upTheMast(ctx, t, { up = 0, near = 0, hem = 0, face = 0, ...look } = {}) {
  const cam = mastCam(up);
  const it = itStands(cam, t, overHer({ ...look, face }));
  const { at, zoom } = closeTo(it.screen, near);
  placed(ctx, at, zoom, it.screen, (c) => henryDay(c, t, { cam, things: [{ ...it, draw: (q, where) => it.draw(q, where, face) }] }));
  if (hem > 0) underTheTowel(ctx, t, { x: -900, up: H + 60 - hem, she: false });
}
const BEHIND_LETTERS = { x: 0.3, h: 0.95, d: 2.3, yh: 520, f: 1500 };
const playCam = (near, away) => betweenViews({ ...HENRY_VIEWS.carpet, x: -0.62, d: 2.6 - 0.12 * near }, BEHIND_LETTERS, away);
/** The way from the last picture of upTheMast(), with its options `mast`, to the pose and the camera of playedBack(): it rolls backwards, turns to the ball, and we go with its screen */
function rollsBack(t, mast, last, pose, back) {
  const [first, start] = [mastCam(1), overHer(mast)];
  const ahead = { X: 1 - (1 - back) ** 1.7, Z: 1 - (1 - back) ** 1.7, out: back ** 3 }; // it is past her before the camera is down with her, its arm not yet out
  const now = Object.fromEntries(Object.keys(pose).map((key) => [key, mix(start[key], pose[key], ahead[key] ?? back)]));
  const cam = betweenViews(first, last, back);
  const it = itStands(cam, t, { ...now, rolled: now.X - pose.X });
  const [from, to] = [itStands(first, t, start), itStands(last, t, pose)];
  const close = closeTo(from.screen, mast.near);
  const zoom = close.zoom ** (1 - back);
  const share = (it.h * zoom - to.h) / (from.h * close.zoom - to.h);
  return { cam, it, zoom, at: [0, 1].map((i) => mix(to.screen[i], close.at[i], share)) };
}
/**
 * 4.78 and 4.79: on the carpet again. The pole stands on the left, she sits in the middle, his bed is on the right
 * way = { X, Z, turn, roll } of the ball · reach 0..1 = the gripper comes down to it, nudge 0..1 = it gives it a push · glow 0..1 = the thread from the screen to him, him 0..1 = the light at his end
 * back 0..1 = how far it and the camera have come from the picture before, mast = the options of that one · away 0..1 = the camera on its way to the letters
 */
export function playedBack(ctx, t, { way, reach = 0, nudge = 0, glow = 0, him = 0, joy = 0, near = 0, away = 0, back = 1, mast = null } = {}) {
  const [last, pose] = [playCam(near, away), besideHer(t, { reach, nudge, glow })];
  const { cam, it, zoom = 1, at = it.screen } = back < 1 ? rollsBack(t, mast, last, pose, back) : { cam: last, it: itStands(last, t, pose) };
  placed(ctx, at, zoom, it.screen, (page) => henryDay(page, t, {
    cam, nod: (0.15 * Math.sin(1.1 * t) - 0.3) * back,
    things: [
      { ...it, draw: (c, where) => it.draw(c, where, 1 - back) },
      inRoom.girl(-0.3, -0.35, { t, pose: 'push', reach: onTheBall(way, joy), lean: 34 * joy, yaw: -80, nod: 0.35 * (1 - joy) + 0.3 * glow }),
      inRoom.toy('elephant', 0.16, -0.75, { t, nod: 0.3 * joy * Math.sin(7 * t) }),
      inRoom.ball(way.X, way.Z, { turn: way.turn, roll: way.roll }),
    ],
    over: (c, { at: his }) => {
      if (glow <= 0) return;
      tint(c, 'multiply', 0.55 * glow, [0, 0, 0, H], [[0, '#8a4a8a'], [1, '#6a3a80']]);
      const [sx, sy] = it.screen;
      const to = [his.head.x - 34, his.head.y + 96];
      halo(c, sx, sy, 230, '#ffb54a', 0.6 * Math.min(1, 2 * glow), { grain: 0.4 });
      faded(c, Math.min(1, 2 * glow), it.shines);
      if (him > 0) { halo(c, ...to, 250, '#ffb54a', 0.6 * him, { grain: 0.4 }); form(c, (q) => q.arc(...to, 15 * him, 0, 7), rgba('#fff1c0', 0.95)); }
      thread(c, [sx + 40, sy], to, { slack: 0.1, sway: 7, t, width: 5, grown: s2(glow), pulse: glow < 1 ? glow * 0.96 : [(0.7 * t) % 1] });
    },
  }));
}
/** Where the light at his end is while the camera goes over to him */
export const hisLight = (near, away) => { const { at } = henryRoom({ view: playCam(near, away), hour: 1 }); return [at.head.x - 34, at.head.y + 96]; };

// ── 4.80 · letter by letter ──────────────────────────────────────────────────────────────────────────────────────────
const BOARD = { x: 210, y: 116, w: 1090, h: 700, columns: 7, lean: [-0.03, 0.018] }; // it stands a little askew
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const cell = (letter) => { const i = ALPHABET.indexOf(letter); const [col, row] = [i % BOARD.columns, Math.floor(i / BOARD.columns)]; return [BOARD.x + 118 + col * 142, BOARD.y + 142 + row * 130]; };
/** Where the ball lies in the end */
export const STAYS = { X: -0.76, Z: -0.32, turn: 0, roll: 0 };
const LETTER = { size: 104, align: 'center' };
const SPELLS = 'THEREST';
const roomBehindBoard = unsharp('room behind the board', (c) => playedBack(c, 0, { way: STAYS, away: 1, joy: 1 }), 13);
const roomBehindMast = unsharp('room behind the mast', (c) => henryDay(c, 0, { cam: BEHIND_LETTERS, nod: 0.1 }), 13);
/** Where the last letter lets go: x, y = its foot, size */
const LAST_LETTER = { letter: 'T', at: cell('T'), size: 104 };
/** The u of the transition at which it does */
export const LET_GO = 0.06;
/** The light that jumps from letter to letter, with a short tail, in px of the board. up = px the board has gone up */
function lightOnBoard(c, word, step, from, up) {
  const spots = word.split('').map((letter) => { const [x, y] = cell(letter); return [x, y - 36]; });
  const place = (n) => { const m = clamp(n, 0, word.length); const i = Math.min(word.length - 1, Math.floor(m)); const u = s2(lin(0.3, 1, m - i)); const [a, b] = [i === 0 ? [from[0], from[1] + up] : spots[i - 1], spots[i]]; return m >= word.length ? spots.at(-1) : [mix(a[0], b[0], u), mix(a[1], b[1], u) - 70 * Math.sin(Math.PI * u) * Math.min(1, Math.hypot(b[0] - a[0], b[1] - a[1]) / 200)]; };
  for (let i = 7; i > 0; i--) { const [x, y] = place(step - i * 0.035); form(c, (q) => q.arc(x, y, 14 - i * 1.4, 0, 7), rgba('#ffc65a', 0.5 - 0.05 * i)); }
  const [x, y] = place(step);
  halo(c, x, y, 130, '#ffbf52', 0.9, { grain: 0.3 });
  form(c, (q) => q.arc(x, y, 15, 0, 7), '#fff6d4');
}
/**
 * A board of glass with letters, and the light that jumps from one to the next. word = what it spells, step = how many letters it has reached (2.4 = on the way from the second to the third)
 * from = where the light comes from in px, voice = seconds since the small speaker began, null = silent, warm 0..1 = its rings, board 0..1 = it is there, up = px it still hangs too high or has gone up again, the speaker goes down meanwhile, lost 0..1 = the last letter lets go, see fallingLetter(), the light on it goes out, room 0..1 = the room behind it is out of focus
 */
export function letterBoard(ctx, t, { word = SPELLS, step = 0, from = [1500, 330], voice = null, warm = 0, board = 1, up = 0, lost = 0, room = 1 } = {}) {
  faded(ctx, room, roomBehindBoard);
  tint(ctx, 'multiply', 0.85 * room, [1500, 200, 100, 1000], [[0, '#dca0a4'], [1, '#6c4a98']]);
  // the speaker and its rings
  ctx.save();
  ctx.translate(0, 0.6 * Math.abs(up));
  const [vx, vy] = [1610, 742];
  if (voice !== null) for (let i = 0; i < 9; i++) {
    const age = voice - i * 0.34;
    if (age <= 0 || age > 2.1) continue;
    const u = age / 2.1;
    const tone = mixHex('#9a8ae0', '#ffb648', s2(clamp(warm + 0.12 * i - 0.2)));
    ctx.strokeStyle = rgba(tone, 0.85 * (1 - u) ** 1.3 * Math.min(1, 8 * u));
    ctx.lineWidth = 11 * (1 - 0.6 * u);
    ctx.beginPath();
    ctx.arc(vx, vy - 10, 88 + 560 * (1 - (1 - u) ** 1.6), 0, TAU);
    ctx.stroke();
  }
  if (warm > 0) halo(ctx, vx, vy, 420, '#ffb648', 0.6 * warm, { grain: 0.4 });
  form(ctx, box(1380, 846, 700, 300), '#5c2f5e', sh(1920, 830, 1400, 900, '#e8a05a', 0.8));
  form(ctx, box(1370, 836, 700, 16), '#9a5a62', sh(1920, 830, 1500, 840, '#ffd08a', 0.9));
  form(ctx, rr(vx - 98, vy - 118, 196, 212, 40), '#d8cdea', sh(vx - 110, vy, vx + 10, vy, '#fff3da', 0.9), sh(vx + 120, vy + 100, vx + 10, vy, '#6a559c', 0.85));
  const beat = voice === null ? 0 : 0.5 + 0.5 * Math.sin(16 * t) * Math.sin(5.3 * t);
  const inner = mixHex('#8a7ac8', '#ffc870', Math.round(10 * warm) / 10);
  for (let row = 0; row < 7; row++) for (let i = 0; i < 7; i++) { // the holes in its front, the voice makes them swell
    const [dx, dy] = [(i - 3) * 22, (row - 3) * 22];
    const far = Math.hypot(dx, dy);
    if (far < 74) form(ctx, (q) => q.arc(vx + dx, vy - 14 + dy, 5.5 + 2.6 * beat * (1 - far / 90), 0, 7), mixHex('#3a2a6c', inner, 0.25 + 0.6 * beat * (1 - far / 90)));
  }
  ctx.restore();
  // the board
  if (board <= 0) return;
  onItsPage(ctx, 1, (c) => {
    c.translate(BOARD.x, BOARD.y + 60 * (1 - board) - up);
    c.transform(1, BOARD.lean[1], BOARD.lean[0], 1, 0, 0);
    c.translate(-BOARD.x, -BOARD.y);
    c.globalAlpha *= board;
    const [arm, high] = [BOARD.x + 0.5 * BOARD.w, BOARD.y]; // it hangs on an arm from above, clamped at its upper edge
    form(c, box(arm - 13, high - 1500, 26, 1506), '#7c6fb4', sh(arm + 22, 0, arm - 2, 0, '#ffe2ac', 0.85), sh(arm - 20, 0, arm - 2, 0, '#2f2560', 0.8));
    form(c, rr(BOARD.x, BOARD.y, BOARD.w, BOARD.h, 34), rgba('#fff4e4', 0.2), sh(BOARD.x + BOARD.w, BOARD.y - 100, BOARD.x + 500, BOARD.y + 420, '#fffbe8', 0.3), sh(BOARD.x, BOARD.y + BOARD.h, BOARD.x + 300, BOARD.y + 300, '#d8b8f0', 0.22));
    form(c, [[BOARD.x + 640, BOARD.y], [BOARD.x + 800, BOARD.y], [BOARD.x + 450, BOARD.y + BOARD.h], [BOARD.x + 290, BOARD.y + BOARD.h]], rgba('#ffffff', 0.08));
    c.strokeStyle = rgba('#fff6e2', 0.85);
    c.lineWidth = 6;
    c.beginPath();
    c.roundRect(BOARD.x, BOARD.y, BOARD.w, BOARD.h, 34);
    c.stroke();
    form(c, rr(arm - 74, high - 20, 148, 42, 14), '#6a5ca6', sh(arm + 90, high - 40, arm, high, '#ffe2ac', 0.8), sh(arm - 90, high + 30, arm - 20, high, '#2f2560', 0.7));
    for (const letter of ALPHABET) {
      const falls = lost > 0 && letter === LAST_LETTER.letter;
      const [x, y] = cell(letter);
      const lit = Math.max(0, ...word.split('').map((one, i) => (one !== letter ? 0 : step < i + 1 ? s2(lin(i + 0.7, i + 1, step)) : 1 - 0.65 * s2(lin(i + 1.3, i + 3, step)))));
      if (lit > 0) halo(c, x, y - 34, 110, '#ffb648', 0.75 * lit * (falls ? 1 - lost : 1), { grain: 0.35 });
      if (!falls) type(c, letter, x, y, { ...LETTER, color: mixHex('#fff4e2', '#ffd06a', Math.round(8 * lit) / 8) });
    }
    word.split('').forEach((letter, i) => { const u = s2(lin(i + 0.92, i + 1.35, step)); if (u > 0) type(c, letter.toLowerCase(), BOARD.x + 150 + i * 62 + (i > 2 ? 44 : 0), BOARD.y + 652 + 14 * (1 - u), { size: 92, font: 'italic', align: 'center', color: '#ffd06a', a: u }); });
    if (lost < 1) faded(c, room * (1 - lost), (q) => lightOnBoard(q, word, step, from, up));
  });
}

// ── 4.81 · its name ──────────────────────────────────────────────────────────────────────────────────────────────────
/** The screen on the mast, and the field it is in the picture when the camera is `near` */
const BIG_SCREEN = [716, 70, 488];
const SCREEN_LIGHT = '#fff0cc';
const noteZoom = (near) => 1 + 0.055 * near;
export const screenField = (near) => { const z = noteZoom(near); return [960 + (BIG_SCREEN[0] - 960) * z, 560 + (BIG_SCREEN[1] - 560) * z, BIG_SCREEN[2] * z]; };
const NOTE = { x: 960, y: 726, w: 900, h: 258, turn: -0.045 };
const SCRAWL = [['S', -0.1, 6], ['T', 0.07, -8], ['R', -0.05, 10], ['E', 0.1, -4], ['T', -0.12, 8], ['C', 0.05, -6], ['H', 0.13, 6]];
const CRAYON = ['#3f63c9', '#7a4cc0', '#2f8f7c', '#c0507e', '#7a4cc0', '#3f63c9', '#2f8f7c'];
/** Where letter i of the note stands in the picture: { x, y, turn, zoom }. swing, near as in nameOnTheMast() */
function onNote(i, swing, near) {
  const [turn, zoom] = [NOTE.turn + 0.035 * swing, noteZoom(near)];
  const [dx, dy] = [NOTE.x - 366 + i * 122 - 960, NOTE.y + 62 + SCRAWL[i][2] - 470]; // the note hangs at (960, 470)
  const [x, y] = [960 + dx * Math.cos(turn) - dy * Math.sin(turn), 470 + dx * Math.sin(turn) + dy * Math.cos(turn)];
  return { x: 960 + (x - 960) * zoom, y: 560 + (y - 560) * zoom, turn: turn + SCRAWL[i][1], zoom };
}
const LILAC = WHO.granddaughter.look;
/** A sleeve along these points: like limb(), but where the hand looks out it is cut off square */
const sleeveShape = (points, radii) => (q) => {
  const way = spline(points, 40);
  const edge = (side) => way.map(([x, y], i) => {
    const [[ax, ay], [bx, by]] = [way[Math.max(0, i - 1)], way[Math.min(40, i + 1)]];
    const place = (i / 40) * (radii.length - 1);
    const n = Math.min(radii.length - 2, Math.floor(place));
    const r = (side * mix(radii[n], radii[n + 1], s2(place - n))) / Math.hypot(bx - ax, by - ay);
    return [x - r * (by - ay), y + r * (bx - ax)];
  });
  trace(q, [...edge(1), ...edge(-1).reverse()]);
};
/** One of her arms, s = −1 left, 1 right, as she sees them herself: they come from below with the elbow out to the side, so the forearm passes over the corner of the note and covers no letter. (x, y) = her wrist, away 0..1 = she has not come yet or has gone again, downwards */
function herArm(c, s, [x, y], away, t) {
  c.save();
  c.translate(s * 430 * s2(lin(0, 0.62, away)), 780 * away ** 2.3); // round the corner of the note, not across its letters
  const elbow = [mix(x + s * 300, 960 + s * 514, 0.7), y + (s < 0 ? 150 : 132)]; // out there all the time. The note hangs higher on the right
  const long = Math.hypot(elbow[0] - x, elbow[1] - y);
  const [dx, dy] = [(elbow[0] - x) / long, (elbow[1] - y) / long];
  const at = (down, over = 0) => [x + dx * down + s * dy * over, y + dy * down - s * dx * over]; // over > 0 = above the middle of the sleeve
  const [base, lit, dark] = LILAC.coat;
  hand(c, x, y, 206, { kind: 'child', side: s < 0 ? 'left' : 'right', look: LILAC, sleeve: false, pose: POSE.pinch3, yaw: 60, roll: s * -64, elbow, l: s < 0 ? 0.3 : 0.6, r: 1, shade: 0.6, t });
  const [far, down] = [[elbow[0] + s * 74, elbow[1] + 176], [elbow[0] + s * 160, elbow[1] + 500]];
  form(c, sleeveShape([at(14), at(170, 2), [elbow[0] + s * 14, elbow[1] + 8], far, down], [41, 47, 54, 60, 70]), base,
    sh(...at(120, 90), ...at(130, 8), lit, 0.95), s > 0 && orb(far[0] + 96, far[1] - 70, 170, lit, 0.75), // the window is up there on the right
    sh(...at(120, -96), ...at(112, -8), dark, 0.42), sh(0, 1130, 0, 820, dark, 0.45),
    (q) => { form(q, limb([at(34, 60), at(37, 0), at(34, -60)], [1.6, 2, 1.6], 12), rgba(dark, 0.6)); form(q, limb([at(long - 26, -52), at(long - 40, -20), at(long - 34, 8)], [1, 5, 1], 12), rgba(dark, 0.35)); }); // the seam of the cuff, a fold in the crook of her arm
  c.restore();
}
/** letters = how many are written, except the one that falls: fallen 0..1 · bow 0..1 = the ribbon is tied, hands 0..1 = hers are there, swing = how the note swings, rise = px it still stands too low, room 0..1 = the room behind it, live 0..1 = the screen goes bright from its middle until there is only light on it, and out of that comes the clip */
export function nameOnTheMast(ctx, t, { letters = 7, fallen = 1, bow = 1, hands = 1, swing = 0, near = 0, rise = 0, room = 1, live = 0 } = {}) {
  placed(ctx, [960, 560], noteZoom(near), [960, 560], (c) => {
    c.save();
    c.globalAlpha *= room;
    roomBehindMast(c);
    halo(c, 1250, 330, 900, '#ffe2a0', 0.45, { grain: 0.35 });
    c.restore();
    c.translate(0, rise);
    // the mast, its screen, his face on it
    form(c, box(926, 300, 68, 860), '#aab0dc', sh(1010, 0, 960, 0, '#fff0c8', 0.95), sh(910, 0, 956, 0, '#4a4488', 0.85));
    for (const y of [360, 980]) form(c, box(918, y, 84, 26), '#3a3478', sh(1010, 0, 960, 0, '#c8b8e8', 0.7));
    const [x, y, w] = BIG_SCREEN;
    const h = (w * 9) / 16;
    form(c, rr(x - 26, y - 24, w + 52, h + 48, 40), '#b9bce4', sh(x + w + 60, y, x + 0.4 * w, y + 0.6 * h, '#fff4d2', 0.95), sh(x - 40, y + h + 40, x + 0.3 * w, y + 0.4 * h, '#4c4690', 0.85));
    c.save();
    c.beginPath();
    c.roundRect(x, y, w, h, 16);
    c.clip();
    c.translate(x + w / 2, y + h / 2);
    himDrawn(1, Math.sin(1.5 * t))(c, { w: w * 0.86, h: h * 1.02, wide: w });
    if (live > 0) form(c, box(-w / 2, -h / 2, w, h), rgba(SCREEN_LIGHT, lin(0.8, 1, live)), orb(0, 0, mix(0.6, 1.7, live) * w, SCREEN_LIGHT, s2(Math.min(1, 1.5 * live)), 0.6));
    c.restore();
    halo(c, x + w / 2, y + h / 2, 430 + 160 * live, '#ffc060', (0.2 + 0.4 * live) * room, { grain: 0.4 });
    // the note hangs on the ribbon
    c.save();
    c.translate(960, 470);
    c.rotate(NOTE.turn + 0.035 * swing);
    c.translate(-960, -470);
    const hole = NOTE.y - NOTE.h / 2 + 32;
    form(c, limb([[950, 470], [936, hole - 40], [958, hole]], [7, 6, 6], 20), '#8a5ec8');
    form(c, limb([[972, 470], [982, hole - 36], [962, hole]], [7, 6, 6], 20), '#a884e0');
    form(c, (q) => { q.roundRect(NOTE.x - NOTE.w / 2 - 14, NOTE.y - NOTE.h / 2 + 18, NOTE.w, NOTE.h, 14); }, rgba('#3a1a52', 0.4));
    form(c, (q) => { q.roundRect(NOTE.x - NOTE.w / 2, NOTE.y - NOTE.h / 2, NOTE.w, NOTE.h, 12); q.moveTo(NOTE.x + 13, hole); q.arc(NOTE.x, hole, 13, 0, TAU, true); }, '#fff3dc', sh(NOTE.x + NOTE.w / 2, NOTE.y - 200, NOTE.x, NOTE.y, '#fffdf2'), sh(NOTE.x - NOTE.w / 2, NOTE.y + 180, NOTE.x - 60, NOTE.y - 20, '#e4b4c4', 0.75));
    for (const v of [-0.16, 0.32]) form(c, limb([[NOTE.x - 420, NOTE.y + v * NOTE.h + 4], [NOTE.x + 420, NOTE.y + v * NOTE.h - 2]], [1.6, 1.6], 4), rgba('#b48ad0', 0.5));
    SCRAWL.forEach(([letter, turn, dy], i) => {
      const u = i === 1 ? (fallen >= 1 ? 1 : 0) : lin(i > 1 ? i - 1 : i, i > 1 ? i : i + 1, letters);
      if (u <= 0) return;
      c.save();
      c.translate(NOTE.x - 366 + i * 122, NOTE.y + 62 + dy);
      c.rotate(turn);
      c.scale(mix(0.7, 1, bk(u, 1.4)), mix(0.7, 1, bk(u, 1.4)));
      type(c, letter, 0, 0, { size: 158, font: 'sans', weight: 800, align: 'center', color: CRAYON[i], a: Math.min(1, 3 * u) });
      c.restore();
    });
    c.restore();
    // the ribbon round the mast and its bow
    form(c, limb([[918, 452], [960, 462], [1002, 450]], [15, 16, 15], 20), '#a884e0', sh(1010, 430, 950, 460, '#efe0ff', 0.8));
    const big = bk(clamp(bow), 1.2);
    for (const s of [-1, 1]) {
      const at = (u, v) => [960 + s * u * mix(0.3, 1, big), 458 + v * mix(0.4, 1, big)];
      form(c, limb([[960, 462], at(66, 40), at(112, 96), at(170, 110)], [9, 12, 13, 10], 40), '#8a5ec8', sh(...at(180, 40), ...at(60, 70), '#d8c0fa', 0.7));
      form(c, (q) => blob(q, [[960, 456], at(70, -62), at(148, -74), at(178, -18), at(140, 26), at(60, 16)]), '#a884e0', sh(...at(s > 0 ? 190 : -20, -90), ...at(80, -10), '#f2e6ff', 0.85), sh(...at(60, 40), ...at(100, -20), '#6a3fae', 0.6));
      form(c, (q) => blob(q, [at(34, -8), at(80, -34), at(130, -40), at(138, -16), at(96, 4)]), '#6a3fae', sh(...at(150, -50), ...at(80, -20), '#a884e0', 0.6));
    }
    form(c, (q) => blob(q, [[930, 442], [960, 434], [992, 444], [994, 474], [962, 484], [930, 474]]), '#b896ea', sh(1000, 430, 956, 462, '#f4eaff', 0.9), sh(925, 490, 950, 462, '#6a3fae', 0.7));
    if (hands > 0) for (const s of [-1, 1]) herArm(c, s, [960 + s * mix(104, 214, big), 470 + mix(14, 34, big)], 1 - hands, t);
  });
}

// ── ways from one picture into the next ──────────────────────────────────────────────────────────────────────────────
/** 4.49 → 4.50: we go close to her card, and it opens like a paper door, AYA to the left and KAJI to the right. Behind it is her window */
export function cardToWindow(ctx, u, before, after) {
  const near = s2(lin(0, 0.56, u));
  const zoom = 2.04 ** near;
  const share = (zoom - 1) / 1.04;
  const at = [960, mix(452, 540, share)];
  const paper = (c) => placed(c, at, zoom, [960, 452], before);
  const open = s2(lin(0.34, 1, u));
  if (open <= 0) return void paper(ctx);
  placed(ctx, [960, 540], 1 + 0.07 * (1 - s2(u)), [960, 540], after);
  const middle = 960 + (1 + CARD_PUSH) * zoom * NAME_GAP;
  const ways = [-1, 1].map((side) => side * open * ((side < 0 ? middle : W - middle) + 170));
  within(ctx, box(middle + ways[0], 0, ways[1] - ways[0], H), (c) => [-1, 1].forEach((side, i) => { // the shadows on what is behind
    const edge = middle + ways[i];
    c.fillStyle = fade(c, edge, edge - side * 150, [[0, 'rgba(42,18,68,0.5)'], [1, 'rgba(42,18,68,0)']]);
    c.fillRect(Math.min(edge, edge - side * 150), 0, 150, H);
  }));
  for (const side of [-1, 1]) {
    const way = ways[side < 0 ? 0 : 1];
    ctx.save();
    ctx.translate(way, 0);
    within(ctx, side < 0 ? box(-60, -60, middle + 60, H + 120) : box(middle, -60, W - middle + 60, H + 120), paper);
    form(ctx, box(middle - (side < 0 ? 9 : 0), -20, 9, H + 40), side < 0 ? '#d9a89c' : CREAM[1]); // the paper is as thick as a card
    ctx.restore();
  }
}
/** 4.51 → 4.52: we go after her. The right post of the gate passes close in front of us, and behind it she walks into the yard of the temple. start, end = [x, y, h] of the guest in both pictures, z = zoom of the first */
export function pastThePost(ctx, u, before, yard, guest, start, end, z) {
  const e = s2(u);
  const h = start[2] * (end[2] / start[2]) ** e;
  const share = (h - start[2]) / (end[2] - start[2]);
  const at = [mix(start[0], end[0], share), mix(start[1], end[1], share)];
  const go = s2(lin(0.02, 0.9, u));
  const [x, w] = RIGHT_POST;
  const left = mix(960 + (x - 960) * z, -760, go);
  const k = mix(z, 3, go);
  const seam = left + 0.5 * w * k;
  if (seam > 0) within(ctx, box(-20, -20, seam + 20, H + 40), (c) => placed(c, at, h / start[2], start, before));
  if (seam < W) within(ctx, box(Math.max(seam, -20), -20, W + 40 - Math.max(seam, -20), H + 40), (c) => { yard(c, 230 * (1 - e) ** 1.4); placed(c, at, h / end[2], end, guest); });
  if (left + w * k > 0) placed(ctx, [left, 620], k, [x, 620], (c) => (go < 0.02 ? rightPost(c, 0, 0) : gatePost(c, x, w, false))); // it stays the post of the picture before until it is in motion
}
const BLIND = ['#d8a860', '#fff0c0', '#74405a'];
/** 4.52 → 4.53: we go up to the two lions until they stand where the wrestlers will. The picture is a blind of bamboo, it is rolled up from below, and there the two are. yard(c, gone) = the first picture, the visitor has left it by so many px */
export function blindGoesUp(ctx, u, yard, after) {
  const go = s2(lin(0, 0.62, u));
  const near = YARD.zoom(1);
  const [x0, x1] = [LIONS.left, LIONS.right].map((x) => YARD.at[0] + (x - YARD.at[0]) * near);
  const [y0, middle] = [YARD.at[1] + (LIONS.y - YARD.at[1]) * near, (x0 + x1) / 2];
  const zoom = (RING.h / (near * LIONS.h)) ** go;
  const up = s2(lin(0.24, 1, u));
  const r = mix(30, 70, up);
  const y = mix(H + 60, -190, up);
  if (up > 0) after(ctx);
  if (up >= 1) return;
  if (up > 0) { ctx.fillStyle = 'rgba(42,18,68,0.42)'; ctx.fillRect(0, y + 0.4 * r, W, 1.5 * r); }
  within(ctx, box(-20, -20, W + 40, y + 20), (c) => {
    placed(c, [mix(middle, 960, go), mix(y0, RING.y, go)], zoom, [middle, y0], (q) => yard(q, 1100 * s2(lin(0, 0.62, u))));
    const slats = s2(lin(0.06, 0.3, u)); // the light between the canes, and the threads that hold them
    for (const [colour, a, off, high] of [['#2a1240', 0.32, 0, 5], ['#ffe6b4', 0.2, 6, 5]]) { c.fillStyle = rgba(colour, a * slats); for (let i = 1; i < 44; i++) c.fillRect(-20, y - 27 * i + off, W + 40, high); }
    for (const x of [230, 960, 1690]) form(c, box(x - 5, -20, 10, H + 60), rgba('#7a4cc0', 0.7 * slats));
  });
  if (up <= 0) return;
  form(ctx, box(-20, y - r, W + 40, 2 * r), BLIND[0], sh(0, y - 1.1 * r, 0, y - 0.1 * r, BLIND[1], 0.95), sh(0, y + 1.1 * r, 0, y - 0.1 * r, BLIND[2], 0.95), (c) => {
    c.fillStyle = rgba(BLIND[2], 0.4);
    for (const v of [-0.86, -0.64, -0.36, -0.04, 0.3, 0.6, 0.84]) c.fillRect(-20, y + v * r, W + 40, 2.4);
  });
  for (const x of [230, 960, 1690]) { // cords round the roll, a tassel on each
    form(ctx, box(x - 8, y - r - 3, 16, 2 * r + 6), '#7a4cc0', sh(0, y - r, 0, y, '#d8c0fa', 0.7), sh(0, y + r, 0, y, '#3f2480', 0.8));
    const swing = 16 * Math.sin(9 * u + x);
    form(ctx, limb([[x, y + r], [x + 0.4 * swing, y + r + 34]], [4, 4], 8), '#7a4cc0');
    form(ctx, (q) => blob(q, [[x + 0.4 * swing - 10, y + r + 30, 1], [x + 0.4 * swing + 10, y + r + 30, 1], [x + swing + 20, y + r + 104, 1], [x + swing - 20, y + r + 104, 1]]), '#8a5ec8', sh(x - 26, y + r, x + 6, y + r + 40, '#d8c0fa', 0.8), sh(0, y + r + 130, 0, y + r + 50, '#3f2480', 0.6));
  }
}
/** When the screw has become the hub, as share of the way */
export const HUB_AT = 0.36;
/** 4.55 → 4.56: we go up to the screw, straight in front of it, until its cross is all there is. It is the hub of a wheel, and we go back from it. wheel = [x, y, r] of the hub in the second picture */
export function screwToWheel(ctx, u, before, after, wheel) {
  const FULL = 1240;
  const first = u < HUB_AT;
  const disc = first ? [...LAST_SCREW, 27] : wheel;
  const near = s2(first ? lin(0, HUB_AT, u) : 1 - lin(HUB_AT, 1, u)); // the camera comes to rest on the cross before it goes back
  const r = disc[2] * (FULL / disc[2]) ** near;
  const way = (r - disc[2]) / (FULL - disc[2]);
  const at = [mix(disc[0], W / 2, way), mix(disc[1], H / 2, way)];
  placed(ctx, at, r / disc[2], [disc[0], disc[1]], (c) => {
    if (first) { const turn = s2(lin(0, HUB_AT, u)); c.translate(disc[0], disc[1]); c.transform(1 + turn * (1 / SLANT[0] - 1), (-turn * SLANT[1]) / SLANT[0], 0, 1, 0, 0); c.translate(-disc[0], -disc[1]); }
    (first ? before : after)(c);
  });
}
const BRIGHT_PANE = [[953, 239], [1163.5, 239], [1179, 448], [953, 448]]; // of the bathroom window, beside his visor
/**
 * 4.65 → 4.66: through one bright pane of the bathroom window. Behind it is light, we look down, and there the two already stand.
 * bath(c, pane) = the first picture, pane(c) belongs on its window, behind the thread and him · wall(c, below) = the second picture, its floor so many px too low
 */
export function throughThePane(ctx, u, bath, wall) {
  const [full, x, y] = [9.4, 1058, 343];
  const zoom = full ** s2(lin(0, 0.76, u));
  const go = (zoom - 1) / (full - 1);
  const light = (c) => wall(c, 940 * (1 - s2(lin(0.26, 1, u))));
  if (go === 1) return light(ctx);
  const picture = pxOf(ctx);
  placed(ctx, [mix(x, 960, go), mix(y, 540, go)], zoom, [x, y], (c) => {
    const room = pxOf(c);
    bath(c, (q) => room(q, () => within(q, poly(BRIGHT_PANE), () => picture(q, () => onItsPage(q, s2(lin(0.06, 0.34, u)), light)))));
  });
}
/** 4.68 → 4.69: the light shrinks to a hard circle, slides over and becomes the pool under your lamp. The giant is left outside, in the dark */
export function lightToPool(ctx, u, before, after, night) {
  const { pool } = guestAt();
  const [rx, ry] = [1.22 * pool.k, 0.24 * pool.k];
  const go = s2(lin(0, 0.62, u));
  const down = s2(lin(0.34, 0.9, u));
  const ring = (q) => q.ellipse(mix(1290, pool.x, down), mix(560, porchPoint([pool.x, pool.y], 0)[1], down), mix(1700, mix(330, rx, down), go), mix(1700, mix(330, ry, down), go), 0, 0, 7);
  night(ctx, 0);
  faded(ctx, 1 - 0.94 * s2(lin(0.2, 0.62, u)) - 0.06 * lin(0.62, 0.72, u), (c) => { c.fillStyle = '#1b1240'; c.fillRect(-60, -60, W + 120, H + 120); });
  if (u < 0.63) within(ctx, ring, before);
  faded(ctx, s2(lin(0.3, 0.62, u)), (c) => form(c, ring, '#ffe9b4', orb(pool.x - 40, pool.y - 30, rx, '#fff6d4', 0.9, 0.5)));
  if (u > 0.72) onItsPage(ctx, s2(lin(0.72, 1, u)), after);
}
/** 4.70 → 4.71: the camera goes backwards, and the guest under your lamp stands in the little door in his chest. It falls shut. look = how someoneYouKnow() stands at this moment */
export function outOfHisChest(ctx, t, u, porch, look, near) {
  const back = s2(lin(0, 0.62, u));
  const { stands } = guestAt();
  const from = porchPoint([stands.x, stands.y], near);
  const shut = lin(0.6, 0.88, u) ** 1.7;
  const standing = (c) => placed(c, [mix(from[0], 1050, back), mix(from[1], 880, back)], mix(1, 0.76, back), from, porch);
  someoneYouKnow(ctx, t, { ...look, back, light: mix(0.25, 1, s2(lin(0.7, 1, u))), ...(shut < 1 && { open: 1 - shut, standing }) });
}
/** 4.71 → 4.72: we go in through the little door. Its frame comes nearer and goes past us, the room behind it is the same one all the time. look = how someoneYouKnow() stands at this moment, room(ctx) = what is behind the door, in px of the picture */
export function throughTheGap(ctx, t, u, look, room) {
  const { x, y, scale } = chestGap();
  const [cx, cy] = [1050, 520];
  const z = chestZoom(look.near);
  const hole = [cx + (x - 49 * scale - cx) * z, cy + (y - 85 * scale - cy) * z, 98 * scale * z, 171 * scale * z];
  const middle = [hole[0] + hole[2] / 2, hole[1] + hole[3] / 2];
  const zoom = (Math.max(W / hole[2], H / hole[3]) * 1.06) ** (u ** 1.7);
  const go = (zoom - 1) / (Math.max(W / hole[2], H / hole[3]) * 1.06 - 1);
  const picture = pxOf(ctx);
  placed(ctx, [mix(middle[0], W / 2, go), mix(middle[1], H / 2, go)], zoom, middle, (c) => someoneYouKnow(c, t, { ...look, light: 1 - s2(lin(0.1, 0.8, u)), standing: (q) => picture(q, room) })); // its glow stays behind with the door
}
/** 4.72 → 4.73: her ball rolls up to us until it is all there is, and rolls away again to where she sits now. from, to = { at: [x, y, r], tip: where its shadow ends, roll, turn } of the ball in both pictures; `after(ctx, rolling)` shows only the shadow of its ball, and in the end draws rolling(ctx) where that ball lies */
export function behindTheBall(ctx, u, before, after, from, to) {
  const FULL = 1240;
  const first = u < 0.5;
  const a = (first ? from : to).at;
  const near = first ? lin(0, 0.5, u) ** 1.8 : (1 - lin(0.5, 1, u)) ** 1.8;
  const r = a[2] * (FULL / a[2]) ** near;
  const way = (r - a[2]) / (FULL - a[2]);
  const [x, y] = [mix(a[0], 960, way), mix(a[1], 560, way)];
  const grown = r / a[2];
  const gone = 2.4; // radians it rolls away again; on its way to us it rolls as far as it has to, fast while it is small
  const most = from.roll + ((((to.roll + gone - from.roll - 1.2) % TAU) + TAU) % TAU) + 1.2;
  const half = lin(first ? 0 : 0.5, first ? 0.5 : 1, u);
  const rolling = (c) => {
    if (!first) lies(c, [x, y + r], [x + (to.tip[0] - a[0]) * grown, y + r + (to.tip[1] - a[1] - a[2]) * grown], 2 * r, ballShade(), 0.62 * (1 - s2(lin(0.8, 1, u))));
    ball(c, x, y, r, { roll: first ? mix(from.roll, most, half * (2 - half)) : most - gone * half ** 2, turn: mix(from.turn, to.turn, s2(u)), l: 0.3, right: 1, shade: 0.6 });
  };
  if (first) before(ctx); else after(ctx, u > 0.88 ? rolling : null); // it has almost arrived: from now on it lies among the other things, so that her hands can go onto it
  if (u <= 0.88) rolling(ctx);
}
/** 4.80 → 4.81: the T of the board turns over once and lands as the second letter on the note, which still swings. It covers the one on the board from u = LET_GO on */
export function fallingLetter(ctx, u, { swing, near }) {
  const { letter, at, size } = LAST_LETTER;
  const e = s2(lin(0.04, 0.94, u));
  const goal = onNote(1, swing, near);
  const flip = Math.cos(Math.PI * lin(0.2, 0.7, u));
  ctx.save();
  const [skewX, skewY] = BOARD.lean;
  ctx.translate(mix(at[0] + skewX * (at[1] - BOARD.y), goal.x, e), mix(at[1] + skewY * (at[0] - BOARD.x), goal.y, e ** 1.5) - 90 * Math.sin(Math.PI * e));
  ctx.rotate(goal.turn * e + 0.3 * Math.sin(Math.PI * e));
  ctx.transform(1, skewY * (1 - e), skewX * (1 - e), 1, 0, 0);
  const k = mix(size, 158 * goal.zoom, e) / 158;
  ctx.scale(Math.max(0.04, Math.abs(flip)) * k, k);
  type(ctx, letter, 0, 0, flip > 0 ? { size: 158, align: 'center', color: '#ffd06a', a: lin(0, LET_GO, u) } : { size: 158, font: 'sans', weight: 800, align: 'center', color: CRAYON[1] });
  ctx.restore();
}
