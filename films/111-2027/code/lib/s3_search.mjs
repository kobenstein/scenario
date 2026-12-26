// 3.50 and 3.51 · A wall of discs, as high as a house. You walk along its foot with your golden sign and look for your gap. Then the camera goes back, and there is none.
import {
  canvas, circlePts, clamp, form, H, halo, lin, memo, mix, mixHex, osc, P, personS, plate, prng, rgba, s2, scaled, sh, W,
} from '../../../../bausatz/index.mjs';
import { mixPose, POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { eye } from './eye.mjs';
import { neededSign, outlineAt, WALL, wallBefore } from './needed.mjs';
import { smooth } from './passage.mjs';
import { CAST } from './people.mjs';
import { clipped, fullArm, longShadow } from './s3_teile.mjs';

const ROWS = 16;
/** Upper edge of the wall in metres: what lies on it is the road of 3.52 */
export const TOP = 2 * WALL.r + (ROWS - 1) * WALL.y;
const TALL = 1.75;
const AWAY = 0.95; // so far from the wall you walk

/** When what happens in 3.50 and 3.51 */
export function searchPlan(s) {
  const [a, b] = [s.r('3.50'), s.r('3.51')];
  const w = (phrase, from) => s.T.G(phrase, 0, from);
  return { a, right: w('right', a), fire: w('fire', a), you: w('you', a + 2.9), b, never: w('never', b), needed: w('needed', b), place: w('place', b), end: s.r('3.52') };
}
/** Where you are along the wall, in metres */
const walked = (t, p) => 2.7 * smooth(p.a - 0.7, p.fire + 0.35, t);
const STOPS = 2.7;

/** The camera: first it goes along beside you, then far back */
export function searchCamera(t, p) {
  const back = smooth(p.b - 0.3, p.b + 1.05, t);
  const drift = 0.05 * (t - p.b);
  const x = walked(t, p);
  const far = Math.exp(mix(Math.log(4.4), Math.log(19 - 0.35 * drift), back));
  const share = (far - 4.4) / (19 - 4.4);
  return eye({ at: [mix(x - 2.35, STOPS + 4.4, share), mix(1.55, 4.9, share), -far], yaw: mix(0.5, 0, back), f: 1250, cy: mix(459, 586, back) });
}

const night = () => memo('search night', () => plate(W + 120, 640, (x, y) => clamp((y / 560) ** 1.3 - 0.22 * Math.abs(x - 900) / 1000), [[0, '#0a1038'], [0.45, '#1a2160'], [0.8, '#3b3288'], [1, '#6a4a92']], { grain: 0.18, step: 6, seed: 501 }));
const stars = memo('search stars', () => { const random = prng(502); return Array.from({ length: 70 }, () => [W * random(), 420 * random(), 0.8 + 1.6 * random() ** 3, random()]); });

/** The light of your sign on the wall beside you: [x, y] in metres */
const glowAt = (t, p) => [walked(t, p) + 0.5, 1.05];
/** Then that light draws your outline and carries it over the whole wall: here, there, over there. Every time it shakes its head. Feet at [x, y] in metres, h = metres, u 0..1 = how bright, no = metres to the side */
const TRIES = [[0.3, 0], [3.3, 1.2], [9.4, 3.8], [15, 1.4]];
export function lightOfYou(t, p) {
  const starts = p.b + 0.36;
  const leg = 0.6; // so long from one place to the next, with a short rest
  const way = (t - starts) / leg;
  const i = clamp(Math.floor(way), 0, TRIES.length - 2);
  const share = s2(clamp((way - i) / 0.72));
  const [from, to] = [TRIES[i], TRIES[i + 1]];
  const rests = t - starts - (i + 0.7) * leg;
  return {
    x: STOPS + mix(from[0], to[0], share), y: mix(from[1], to[1], share) + 0.5 * Math.sin(Math.PI * share), h: mix(TALL, 3.3, s2(lin(0, 0.7, way))), u: smooth(starts - 0.05, starts + 0.3, t),
    no: rests > 0 && way > 0 ? 0.13 * Math.exp(-rests * 9) * Math.sin(rests * 34) : 0,
  };
}
/** Is a point inside your outline? In units of the body, feet at 0 */
const insideYou = memo('search mask', () => {
  const [w, h] = [200, 440];
  const [, c] = canvas(w, h);
  c.beginPath();
  outlineAt('you', w / 2, h - 10, 400).forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.fill();
  const data = c.getImageData(0, 0, w, h).data;
  return (x, y) => { const [i, j] = [Math.round(w / 2 + x * 0.4), Math.round(h - 10 + y * 0.4)]; return i >= 0 && j >= 0 && i < w && j < h && data[(j * w + i) * 4 + 3] > 120; };
});

/** Your arm on the far side lies in shade */
const SHADED = { ...CAST.you, coat: [mixHex(CAST.you.coat[0], CAST.you.coat[2], 0.42), CAST.you.coat[0], CAST.you.coat[2]] };
/** You from the side, walking to the right. One open hand feels along the wall behind you, the other one holds the sign at its upper edge. (x, y) = feet, h = px, up 0..1 = you stop and look up */
export function searcher(ctx, x, y, h, { t = 0, ph = 0, amp = 0, up = 0, lit = 1 } = {}) {
  const k = h / 1000;
  const swing = 0.035 * amp * Math.sin(4 * Math.PI * ph) + osc(t, 0.008);
  const wide = 500;
  const top = -528; // the upper edge of the sign
  const feels = 24 * Math.sin(2 * Math.PI * ph) * amp;
  scaled(ctx, x, y, k, (c) => {
    const how = { pose: mixPose(POSE.open, POSE.spread, up), side: 'left', ...turnTo([0.4 - 0.12 * up, -0.92, 0], [0, 0, -1], 'left') };
    fullArm(c, SHADED, [24, -764], [214 + feels, -812 - 34 * up], how, { elbow: [130 + 0.4 * feels, -648 - 8 * up], wide: [41, 37, 27], size: 112, sun: [0.86, 0.3], shine: 0.9 * lit, shade: 0.6 });
  });
  personS(ctx, x, y, h, { t, ph, amp, look: CAST.you, arms: 'none', lean: 0.12 + 0.2 * up, turn: 0.8, nod: 0.15 + 0.75 * up, away: 0.36, l: 0.35, r: 0.8 * lit });
  const [hx, hy] = [22, top + 4];
  ctx.save();
  ctx.translate(x + hx * k, y + hy * k);
  ctx.rotate(swing);
  neededSign(ctx, 0, (0.285 * wide + 6) * k, wide * k, { lit, from: 1, glow: 0.7 });
  ctx.restore();
  scaled(ctx, x, y, k, (c) => fullArm(c, CAST.you, [-10, -762], [hx + 4, top - 14], { pose: POSE.hook, side: 'right', ...turnTo([0.12, 1, 0.1], [0, 0, -1], 'right') }, { elbow: [-62, -628], size: 112, sun: [0.86, -0.3], shine: 0.7 * lit, shade: 0.7 }));
}

/**
 * 3.50 and 3.51. For the passages: show.see = another camera · show.you false = without you · show.grown(i, row) 0..1 = how large the discs are · show.under(ctx, see) = drawn before the discs
 * show.back 0..1 = how dark it is between the discs · show.lamp 0..1 = the light of your sign · show.night 0..1 = how much of sky and floor lies over what has been drawn before · show.light 0..1 = how bright the wall is · show.ends = metres along the wall where it stops on the left
 */
export function searching(ctx, t, s, show = {}) {
  const p = searchPlan(s);
  const see = show.see ?? searchCamera(t, p);
  const back = smooth(p.b - 0.3, p.b + 1.05, t);
  const horizon = see([0, see.at[1], 1e5])[1];
  const [left, right] = [see([-60, TOP, 0]), see([60, TOP, 0])];
  const dark = show.night ?? 1;
  const light = show.light ?? 1;
  if (dark >= 1) {
    ctx.fillStyle = '#0a1038';
    ctx.fillRect(-60, -60, W + 120, H + 120);
  }
  if (dark > 0 && Math.max(left[1], right[1]) > -40) { // the sky above the wall
    ctx.save();
    ctx.globalAlpha *= dark;
    ctx.drawImage(night(), -60, Math.min(-60, Math.min(see([see.at[0], TOP, 0])[1], horizon) - 560));
    for (const [x, y, r, a] of stars) form(ctx, circlePts(x, y, r, 8), rgba('#dff0ff', 0.25 + 0.6 * a));
    ctx.restore();
  }
  show.under?.(ctx, see);
  // the floor, and in it the wall upside down
  const foot = (x) => see([x, 0, 0]);
  const turned = Math.sin(see.yaw ?? 0);
  const clear = (-see.at[2] * Math.cos(see.yaw) - 0.6) / Math.max(0.001, Math.abs(turned)); // farther than this along the wall is behind us
  const reach = [Math.max(show.ends ?? -1e3, see.at[0] - (turned > 0 ? Math.min(30, clear) : 30)), see.at[0] + (turned < 0 ? Math.min(34, clear) : 34)];
  const [f0, f1] = reach.map((x) => foot(x));
  const visible = [f0, f1].every((point) => point[3] > 0.1);
  if (dark > 0 && visible) {
    ctx.save();
    ctx.globalAlpha *= dark;
    const floor = [[f0[0], f0[1]], [f1[0], f1[1]], [W + 300, H + 200], [-300, H + 200]];
    form(ctx, floor, '#101a52');
    clipped(ctx, floor, (c) => {
      c.save();
      c.globalAlpha *= 0.62;
      wallBefore(c, see, { rows: 6, from: reach[0], to: reach[1], t, mirror: true, back: null });
      c.restore();
    });
    const near = see([see.at[0], 0, see.at[2] + 2.4]);
    form(ctx, floor, null, sh(0, H + 40, 0, mix(foot(walked(t, p))[1], horizon, 0.15), '#0a1040', 0.94), sh(0, Math.min(H + 80, near[1]), 0, H - 140, '#070b2c', 0.6));
    ctx.restore();
  }
  const [gx, gy] = glowAt(t, p);
  const figure = lightOfYou(t, p);
  const lamp = (1 - 0.75 * smooth(p.b + 0.2, p.b + 0.7, t)) * (show.lamp ?? 1);
  const mask = insideYou;
  const shine = (x, y) => {
    const beside = lamp * 0.9 * clamp(1.5 - Math.hypot(x - gx, y - gy) / 0.95);
    if (figure.u <= 0) return beside;
    const k = 1000 / figure.h;
    return Math.max(beside, mask((x - figure.x) * k, (figure.y - y) * k) ? figure.u : 0);
  };
  wallBefore(ctx, see, { rows: ROWS, from: reach[0], to: reach[1], t, grown: show.grown, back: (show.back ?? 1) < 1 ? rgba('#0b1440', show.back) : '#0b1440', shine: show.you === false ? null : shine });
  if (light < 1 || show.ends !== undefined) { // its lamps go out, and there is its end
    const face = [[reach[0], 0, 0], [reach[1], 0, 0], [reach[1], TOP, 0], [reach[0], TOP, 0]].map(see);
    if (light < 1 && face.every((point) => point[3] > 0.1)) form(ctx, face, rgba('#0a1038', 0.82 * (1 - light))); // never quite black: the discs stay there, asleep
    const end = show.ends === undefined ? [] : [[reach[0], 0, 0], [reach[0], TOP, 0], [reach[0], TOP, 0.7], [reach[0], 0, 0.7]].map(see);
    if (reach[0] === show.ends && end.every((point) => point[3] > 0.3)) form(ctx, end, '#1c1a58');
  }
  if (show.you !== false) { // warm light of the sign on the discs
    const [sx, sy, k, deep] = see([gx, gy, 0]);
    if (deep > 0.5) halo(ctx, sx, sy, 1.6 * k, P.amber, 0.6 * lamp * light, { grain: 0.4 });
    if (deep > 0.5) halo(ctx, sx, sy, 0.9 * k, P.g1, 0.4 * lamp * light, { grain: 0.3 });
    if (figure.u * light > 0) { // and then in your form
      const [fx, fy, fk] = see([figure.x + figure.no, figure.y, 0]);
      const outline = outlineAt('you', fx, fy, figure.h * fk);
      halo(ctx, fx, fy - 0.55 * figure.h * fk, 0.72 * figure.h * fk, P.amber, 0.42 * figure.u * light, { flat: 1.3, grain: 0.4 });
      ctx.save();
      ctx.globalAlpha *= figure.u * light;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.setLineDash([20, 13]);
      ctx.lineDashOffset = -30 * t;
      for (const [width, colour] of [[11, rgba('#7a3b17', 0.55)], [5.5, P.g1]]) {
        ctx.lineWidth = width;
        ctx.strokeStyle = colour;
        ctx.beginPath();
        outline.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.closePath();
        ctx.stroke();
      }
      ctx.restore();
    }
  }
  // far away the wall sinks into the dark at both sides
  if (back > 0 && dark > 0) form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), null, sh(-80, 0, 520, 0, '#070b2c', 0.6 * back * dark), sh(W + 80, 0, W - 420, 0, '#070b2c', 0.6 * back * dark));
  if (dark > 0) {
    ctx.save();
    ctx.globalAlpha *= dark;
    coping(ctx, see, reach, back);
    ctx.restore();
  }
  if (show.you !== false) {
    const x = walked(t, p);
    const [px, py, k, deep] = see([x, 0, -AWAY]);
    const h = TALL * k;
    if (deep < 0.5 || px < -h || px > W + h || py - h > H + 100) return;
    const pace = { ph: x / (0.6 * TALL) + 0.12, amp: 0.85 * smooth(p.a - 0.6, p.a + 0.2, t) * (1 - smooth(p.fire - 0.3, p.fire + 0.3, t)) };
    const up = s2(lin(p.fire + 0.25, p.you + 0.2, t));
    const tip = see([x - 0.35, 0, -AWAY - 1.9]);
    const [lx, ly, lk] = see([x + 0.1, 0, -AWAY - 0.05]); // the sign also lights the floor round your feet, dark trousers stand out against it
    halo(ctx, lx, ly, 1.7 * lk, P.amber, 0.62 * mix(0.55, 1, lamp) * light, { flat: 0.32, grain: 0.42 });
    halo(ctx, lx, ly, 0.95 * lk, P.g1, 0.6 * mix(0.55, 1, lamp) * light, { flat: 0.3, grain: 0.3 });
    longShadow(ctx, [px, py], [tip[0], tip[1]], h, (c, look) => personS(c, 0, 0, 1000, { t, ...pace, look, arms: 'down', lean: 0.12 }), { colour: '#050822', a: 0.75 });
    searcher(ctx, px, py, h, { t, ...pace, up });
  }
}

/** The slab on top of the wall. Golden light comes over its edge: something runs there. u 0..1 = how bright */
export function coping(ctx, see, [from, to], u) {
  const [a, b, c, d] = [[from, TOP + 0.75, -0.3], [to, TOP + 0.75, -0.3], [to, TOP - 0.02, -0.3], [from, TOP - 0.02, -0.3]].map(see);
  if (Math.max(a[1], b[1], c[1], d[1]) < -80 || [a, b].some((point) => point[3] < 0.1)) return;
  const [mx, my] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const k = see([see.at[0], TOP, 0])[2];
  if (u > 0) { // the light above it
    ctx.save();
    ctx.translate(...see([see.at[0] + 1, TOP + 0.75, 0]).slice(0, 2)); // on its edge, also when the camera looks along it
    ctx.scale(1, 0.24);
    halo(ctx, 0, 0, 16 * k, '#f08a3c', 0.8 * u, { grain: 0.4 });
    halo(ctx, 0, 0, 11 * k, P.g3, 0.75 * u, { grain: 0.4 });
    ctx.restore();
  }
  form(ctx, [a, b, c, d], '#4a3d92', sh(mx, d[1] + 0.2 * k, mx, my, '#1a1a5a', 0.9), sh(mx, my - 0.05 * k, mx, my + 0.3 * k, P.g2, 0.9 * u));
  form(ctx, [a, b, [b[0], b[1] + 0.09 * k], [a[0], a[1] + 0.09 * k]], P.g1, sh(0, a[1] + 0.1 * k, 0, a[1], P.g3, 0.5));
}
