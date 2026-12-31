// Part 4b, 4.48 to 4.82: Aya in Tokyo, the eyes that light up, the one who said hello, and Henry with the little girl in his family.
import { blob, circlePts, clamp, form, limb, mix, mixHex, P, rgba, s2, scaled, sh } from '../../../../bausatz/index.mjs';
import { WHO } from './look.mjs';
import { CHILD_TOWEL, childHood } from './s2a_parts.mjs';

// ── things that other parts use as well: the little girl, her three soft toys, her ball ──────────────────────────────
const RAD = Math.PI / 180;
const flatten = (colours, flat) => (flat ? colours.map(() => flat) : colours);
const EAR = ['#fbdcc4', '#fff6e4', '#c58aa8'];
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
 * reach [x, y] in px of the picture: where her hands go ('push': both, 'stand' and 'hold': the one on that side). A number 0..1 for 'push' = how far her arms are stretched out
 * hood  0..1: the towel with the ears. 0 = none, on the way it slides up over her head. nod, turn −1..1 her head · ph, amp = she walks (one cycle = .32 h)
 * l, r 0..1 light from the left and right, shade 0..1, flat = a colour, only her silhouette
 */
export function girl(ctx, x, y, h, { pose = 'stand', yaw = 0, reach = null, hood = 1, t = 0, l = 0.8, r = 0.3, shade = 0.6, flat = null, nod = 0, turn = 0, ph = 0, amp = 0 } = {}) {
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
    const parts = { c, colours, lit, li, ri, shade, t, flat, down, step, amp, headTurn, nod, goal, reach, pose, hood: clamp(hood), sits: way.sits };
    if (side) fromSide(parts); else fromFront(parts, back);
  }, 0, mirrored);
  return undefined;
}

const HOODED = 0.155; // radius of her head
/** Cloth, hair, face, ears: what sits on her neck. Origin = middle of her head. back = we see it from behind */
function headOf({ c, colours, lit, li, ri, shade, t, flat, headTurn, hood }, back, layer) {
  const R = HOODED * 1000;
  const [base, clothLit, dark] = flatten(CHILD_TOWEL, flat);
  const up = s2(hood);
  const slide = (1 - up) * 210; // before she has it on, the hood lies on her shoulders
  if (layer === 'behind') {
    if (hood > 0) {
      for (const s of [-1, 1]) hoodEar(c, s * 118, -148 + slide, 152 * (0.35 + 0.65 * up), s * 0.34 + 0.035 * Math.sin(1.9 * t + s) + s * (1 - up) * 1.1, flat, Math.max(li, ri));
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
  const gaze = 30 * headTurn;
  form(c, (q) => blob(q, [[0, -R - 8], [R + 2, -60], [R + 12, 70], [R - 6, 118], [-R + 6, 118], [-R - 12, 70], [-R - 2, -60]]), hair, ...lit(sh(-R - 20, 0, -60, 0, hairLit, li), sh(R + 20, 0, 80, 0, hairLit, ri))); // bob
  form(c, (q) => blob(q, [[gaze, -118], [gaze + 104, -66], [gaze + 112, 30], [gaze + 66, 118], [gaze, 142], [gaze - 66, 118], [gaze - 112, 30], [gaze - 104, -66]]), colours.skin[0], ...lit(sh(-150 + gaze, 60, 30 + gaze, 10, colours.skin[1], 0.95 * li), sh(150 + gaze, 60, 30 + gaze, 10, colours.skin[1], ri), sh(0, -150, 0, -40, colours.skin[2], 0.55 * shade)));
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

/** Light on a sleeve, from the edge of it that looks at the light, whatever way the arm goes */
const sleeveLight = (points, li, ri, colour) => { const xs = points.map((q) => q[0]); const ys = points.map((q) => q[1]); const [x0, x1, y0] = [Math.min(...xs) - 56, Math.max(...xs) + 56, Math.min(...ys) - 56]; return [sh(x0 - 26, 0, x0 + 62, 0, colour, li), sh(x1 + 26, 0, x1 - 62, 0, colour, ri), sh(0, y0 - 30, 0, y0 + 52, colour, 0.45 * Math.max(li, ri))]; };

function fromFront(g, back) {
  const { c, colours, lit, li, ri, shade, down, step, goal, reach, pose, sits, nod, headTurn, hood, t, flat } = g;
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
  legs();
  const top = -610 + down;
  const cape = (behind) => { // the towel over her shoulders
    if (hood <= 0) return;
    const long = mix(180, 400, s2(hood));
    const swing = 7 * Math.sin(1.6 * t) + 10 * step;
    const shape = [[-150, top - 30], [0, top - 60], [150, top - 30], [216, top + 0.4 * long], [246 + swing, top + long], [90 + swing, top + long + 22], [-90 + swing, top + long + 22], [-246 + swing, top + long], [-216, top + 0.4 * long]];
    form(c, (q) => blob(q, shape), behind ? flat ?? mixHex(cloth, clothDark, 0.55) : cloth, ...(behind ? [] : lit(sh(-300, 0, -60, 0, clothLit, li), sh(300, 0, 90, 0, clothLit, ri), sh(20, top + long + 80, 0, top + 0.3 * long, clothDark, shade))));
    if (!behind && !flat) for (const u of [-0.7, -0.15, 0.4, 0.8]) form(c, limb([[u * 130, top + 20], [u * 190, top + 0.5 * long], [u * 230 + swing, top + long]], [1, 6, 12], 12), rgba(clothDark, 0.42));
  };
  if (!back) { cape(true); c.save(); c.translate(0, top - 160 - 10 * nod); headOf(g, false, 'behind'); c.restore(); }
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
  arm(-1);
  arm(1);
  c.save();
  c.translate(12 * headTurn, top - 160 - 10 * nod);
  c.rotate(0.05 * headTurn);
  headOf(g, false, 'front');
  c.restore();
}

/** From the side, looking right */
function fromSide(g) {
  const { c, colours, lit, li, ri, shade, down, step, amp, goal, reach, pose, sits, nod, hood, t, flat } = g;
  const [coat, coatLit, coatDark] = colours.coat;
  const [cloth, clothLit, clothDark] = flatten(CHILD_TOWEL, flat);
  const top = -610 + down;
  const lean = pose === 'push' ? 26 : 8 * amp;
  const leg = (far) => {
    const s = far ? -1 : 1;
    const [hip, knee, foot] = sits ? [[-10, -92], [128, -112 + 14 * s], [252, -50]] : [[0, -270 + down], [18 + 60 * s * step, -160 - 20 * Math.max(0, s * step)], [s * (amp ? 100 * step : 16), -44 - 46 * amp * Math.max(0, s * Math.cos(2 * Math.PI * g.ph || 0))]];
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
    form(c, (q) => q.arc(hand[0], hand[1], 33, 0, 7), flat ?? mixHex(colours.skin[0], colours.skin[2], far ? 0.35 : 0), ...lit(sh(hand[0] - 40, hand[1] - 30, hand[0] + 6, hand[1], colours.skin[1], far ? 0.3 : 0.9)));
    form(c, limb([shoulder, elbow, [mix(hand[0], elbow[0], 0.3), mix(hand[1], elbow[1], 0.3)]], [58, 54, 40], 28), a, ...lit(...sleeveLight([shoulder, elbow, hand], far ? 0.2 * li : li, far ? 0.2 * ri : ri, b), sh(0, Math.max(elbow[1], hand[1]) + 70, 0, Math.max(elbow[1], hand[1]) - 40, d, 0.7)));
  };
  leg(true);
  arm(true);
  if (hood > 0) for (const [ex, lag] of [[62, 0.24], [-34, -0.1]]) hoodEar(c, head[0] + ex - 20, head[1] - 150, 150, lag + 0.035 * Math.sin(1.9 * t + ex), flat, li);
  leg(false);
  const hem = sits ? -34 : -190 + down;
  form(c, (q) => blob(q, [[lean - 84, top + 10], [lean + 10, top - 14], [lean + 92, top + 40], [lean * 0.6 + 112, top + 180], [sits ? 190 : 150, hem - 26], [sits ? 150 : 140, hem + 6], [-10, hem + 16], [-150, hem], [-156, hem - 40], [-116, top + 180]]), coat, ...lit(sh(-190, 0, -20, 0, coatLit, li), sh(190, 0, 90, 0, coatLit, ri), sh(60, hem + 60, 10, top + 160, coatDark, 0.35 + 0.55 * shade), sh(0, top - 40, 0, top + 60, coatDark, 0.5)));
  // head: hair, face with a small nose, fringe
  const [hx, hy] = head;
  c.save();
  c.translate(hx, hy);
  c.rotate(-0.16 * nod + (pose === 'push' ? 0.1 : 0));
  const [hair, hairLit, hairDark] = colours.hair;
  form(c, (q) => blob(q, [[20, -128], [96, -92], [122, -20], [140, 22], [128, 44], [118, 92], [66, 138], [-10, 134], [-70, 80], [-80, -40]]), colours.skin[0], ...lit(sh(170, 30, 60, 10, colours.skin[1], 0.9 * ri), sh(-90, 60, 20, 30, colours.skin[2], 0.5 * shade), sh(60, 160, 40, 80, colours.skin[2], 0.6 * shade)));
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
  arm(false);
}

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
export const TOYS = ['bear', 'dino', 'elephant'];
/** One soft toy, sitting, legs towards us. Units: 1000 = its height, origin on the floor. back = from behind */
function plush(c, kind, { t, l, r, shade, flat, back, nod }) {
  const [base, lit, dark, pale] = flatten(PLUSH[kind], flat);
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
 * l, r, shade = light, flat = a colour, only the silhouette
 */
export function toys(ctx, x, y, s, { t = 0, which = null, fall = 0, back = false, l = 0.8, r = 0.3, shade = 0.65, flat = null, nod = 0 } = {}) {
  const one = (kind, px, tip) => {
    const side = tip < 0 ? -1 : 1;
    const lies = Math.abs(tip);
    ctx.save();
    ctx.translate(px + side * 0.26 * s, y);
    ctx.rotate(side * lies * 86 * RAD); // it rolls over its own hip
    ctx.translate(-px - side * 0.26 * s, -y - 0.02 * s * lies);
    scaled(ctx, px, y, s / 1000, (c) => plush(c, kind, { t, l: mix(l, side > 0 ? r : l, lies), r, shade, flat, back, nod }));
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
