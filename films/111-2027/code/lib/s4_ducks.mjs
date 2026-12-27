// The duck family of 4.27, solid like the planes: every duck is a few balls in metres, so that a camera on the ground sees her waddle from any side.
// A duck puts her weight on one foot after the other: her body leans over the foot she stands on, her head stays level, her tail wags a little late.
import { circlePts, clamp, form, limb, mix, mixHex, prng, rgba, s2, sh } from '../../../../bausatz/index.mjs';
import { outline, place, together } from './eye.mjs';

const TURN = 2 * Math.PI;
/** How long a foot stays on the ground, as a share of the two steps */
const STAND = 0.56;

/**
 * Mother and child in metres, the ground under the middle of the body is [0, 0, 0]. All parts are chains of balls [ahead, up, right, radius].
 * reach = how far a foot goes before and behind the hip, lean = how far she leans over it
 */
const MOTHER = {
  body: [[-0.175, 0.2, 0, 0.04], [-0.1, 0.183, 0, 0.082], [-0.005, 0.172, 0, 0.106], [0.085, 0.172, 0, 0.102], [0.14, 0.188, 0, 0.07]],
  tail: [[-0.16, 0.2, 0, 0.042], [-0.27, 0.246, 0, 0.013]],
  neck: [[0.122, 0.208, 0, 0.066], [0.158, 0.262, 0, 0.044], [0.172, 0.302, 0, 0.04]],
  head: [[0.172, 0.322, 0, 0.05], [0.2, 0.317, 0, 0.044]],
  bill: [[0.232, 0.31, 0, 0.0205], [0.287, 0.293, 0, 0.0165], [0.303, 0.292, 0, 0.0115]],
  hip: [-0.012, 0.1, 0.055], foot: 0.075, girth: [0.014, 0.0095], reach: 0.05, up: 0.034, lean: 0.2, thrust: 0.013,
};
const CHILD = {
  body: [[-0.062, 0.078, 0, 0.026], [-0.028, 0.076, 0, 0.052], [0.026, 0.077, 0, 0.053], [0.055, 0.088, 0, 0.041]],
  tail: [[-0.068, 0.086, 0, 0.022], [-0.099, 0.106, 0, 0.008]],
  neck: [[0.05, 0.1, 0, 0.04], [0.062, 0.135, 0, 0.034]],
  head: [[0.062, 0.158, 0, 0.0445], [0.077, 0.154, 0, 0.04]],
  bill: [[0.111, 0.147, 0, 0.0155], [0.136, 0.138, 0, 0.0115]],
  hip: [-0.004, 0.044, 0.028], foot: 0.04, girth: [0.008, 0.006], reach: 0.027, up: 0.02, lean: 0.26, thrust: 0.008,
};
const TONES = {
  mother: { base: '#b27a62', light: '#ffd7a4', dark: '#4a2c60', head: '#c08a6c', cap: '#5a3350', bill: '#ff9d4a', foot: '#ff9440', edge: '#ffeab8' },
  child: { base: '#f5c552', light: '#fff5c2', dark: '#a8623f', head: '#fbd56c', cap: '#84504c', bill: '#e08257', foot: '#f0893e', edge: '#fffbe2' },
};
/** How far she comes with two steps, in metres */
export const twoSteps = (small) => (2 * (small ? CHILD : MOTHER).reach) / STAND;

/** One foot at a moment of its two steps 0..1: where it is before or behind the hip (1 … −1), how high, and how its toes hang */
function footAt(phase) {
  const q = phase - Math.floor(phase);
  if (q < STAND) return { along: 1 - (2 * q) / STAND, up: 0, hang: 0.55 * s2((q - STAND * 0.78) / (STAND * 0.22)) };
  const s = (q - STAND) / (1 - STAND);
  return { along: -1 + 2 * s2(s), up: Math.sin(Math.PI * s) ** 0.8, hang: mix(0.55, -0.25, s2(s)) + 0.7 * Math.sin(Math.PI * s) };
}

/** Many balls as one shape on the screen */
const chain = (to, balls, count = 16) => {
  const rounds = balls.map(([a, u, r, radius]) => { const [x, y, k] = to([a, u, r]); return circlePts(x, y, Math.max(0.4, radius * k), count); });
  return together(rounds.length < 2 ? rounds : rounds.slice(1).map((ring, i) => outline([...rounds[i], ...ring])));
};
/** A shape with a thin golden line on the side where the sun stands: first all of it in gold, then its colours, pushed away from the sun */
function gilded(ctx, path, edge, [dx, dy], ...paint) {
  if (!edge) {
    form(ctx, path, ...paint);
    return;
  }
  form(ctx, path, edge);
  ctx.save();
  ctx.beginPath();
  path(ctx);
  ctx.clip();
  ctx.translate(dx, dy);
  form(ctx, path, ...paint);
  ctx.restore();
}

/** Little brown feathers on the flank of the mother: [along −1 … 1, angle above the middle] */
const FEATHERS = (() => {
  const random = prng(427);
  const list = [];
  for (let row = 0; row < 5; row++) for (let i = 0; i < 9; i++) list.push([-0.82 + 0.2 * i + 0.1 * (row % 2) + 0.05 * random(), -0.8 + 0.36 * row + 0.1 * random(), 0.7 + 0.5 * random()]); // none on the ridge of the back, there they would look like thorns
  return list;
})();
/** Where the light of her shadow ends: how wide she is at each height, for her long shadow on the ground */
const PROFILE = {
  mother: [[0, 0.02], [0.06, 0.03], [0.08, 0.085], [0.17, 0.106], [0.24, 0.08], [0.265, 0.046], [0.285, 0.044], [0.32, 0.052], [0.35, 0.04], [0.37, 0.014]],
  child: [[0, 0.012], [0.028, 0.02], [0.05, 0.045], [0.08, 0.05], [0.115, 0.036], [0.13, 0.034], [0.16, 0.042], [0.19, 0.03], [0.2, 0.008]],
};
/** The long shadow of something with a profile [[height, half its width], …] at the spot [x, z]. sun = [dx, dz] on the ground for every metre of height, away from the sun */
export function groundShadowOf(ctx, see, [x, z], profile, sun, { colour = '#17103f', a = 0.8, sway = 0 } = {}) {
  const long = Math.hypot(...sun);
  const [ax, az] = [-sun[1] / long, sun[0] / long];
  const top = profile.at(-1)[0];
  const until = Math.min(top, (see.at[2] + 0.3 - z) / sun[1]); // it ends in front of the lens
  if (until <= 0) return;
  const wideAt = (high) => { const i = clamp(profile.findIndex(([h]) => h >= high), 1, profile.length - 1); const [[h0, w0], [h1, w1]] = [profile[i - 1], profile[i]]; return mix(w0, w1, clamp((high - h0) / (h1 - h0 || 1))); };
  const edge = (side) => Array.from({ length: 33 }, (_, i) => {
    const high = (i / 32) * until;
    const w = side * wideAt(high) + sway * high;
    return see([x + sun[0] * high + ax * w, 0, z + sun[1] * high + az * w]);
  });
  form(ctx, [...edge(1), ...edge(-1).reverse()], rgba(colour, a));
}

/**
 * One duck. at = [x, z] under her, heading as in place() of eye.mjs, phase = how many double steps she has made, small = a duckling
 * sun = [dx, dz] of her shadow per metre of height, edge = [dx, dy] in px, how far the golden line lies on her, look = −1 … 1 turns her head, size = 1 is a grown duck or a duckling of a week
 */
export function duck(ctx, see, { at, heading, phase, small = false, sun = null, edge = [-1.4, 1.2], look = 0, nod = 0, size = 1, shake = 0 }) {
  const shape = small ? CHILD : MOTHER;
  const tone = small ? TONES.child : TONES.mother;
  const where = place({ at: [at[0], 0, at[1]], heading, size });
  const px = see([at[0], 0.1, at[1]])[2] * size;
  if (px < 20) return;
  const lean = shape.lean * Math.cos(TURN * (phase - STAND / 2)); // > 0: over the right foot
  const swing = 0.09 * Math.sin(TURN * (phase - STAND / 2));
  const lift = 0.05 * shape.hip[1] * Math.cos(2 * TURN * (phase - STAND / 2));
  /** From the upright duck to the screen. loose 0..1 = how much of the leaning a part does not join */
  const posed = (loose = 0, wag = 0, ahead = 0, turn = 0, about = 0) => ([a, u, r]) => {
    const tilt = lean * (1 - loose);
    const base = lean * loose * (shape.neck[0][1] / Math.max(u, 0.01)); // the head stays level, but it rides on the neck
    const yaw = swing * (1 - loose) + turn;
    const [fa, fr] = [a - about, r];
    const [a1, r1] = [about + fa * Math.cos(yaw) - fr * Math.sin(yaw) + ahead, fr * Math.cos(yaw) + fa * Math.sin(yaw) + wag * Math.max(0, -a - 0.1)];
    const angle = tilt + base;
    return see(where.put([a1, u * Math.cos(tilt) - r1 * Math.sin(tilt) + lift, r1 * Math.cos(tilt) + u * Math.sin(angle)]));
  };
  const body = posed();
  const thrust = shape.thrust * Math.sin(2 * TURN * phase + 0.6);
  const head = posed(0.72, 0, thrust, 0.55 * look, shape.neck.at(-1)[0]);
  const neck = posed(0.4, 0, thrust * 0.6);
  const nearRight = see(where.put([0, 0.1, 0.05]))[3] < see(where.put([0, 0.1, -0.05]))[3];
  const near = nearRight ? 1 : -1;
  if (sun) groundShadowOf(ctx, see, at, small ? PROFILE.child : PROFILE.mother, sun, { sway: 0.4 * lean * (Math.sin(heading) > 0 ? 1 : -1) });

  // ── her feet, the far one first ──
  for (const side of [-near, near]) {
    const { along, up, hang } = footAt(phase + (side > 0 ? 0 : 0.5));
    const ground = ([a, u, r]) => see(where.put([a, u, r]));
    const [fa, fu, fr] = [shape.hip[0] + along * shape.reach, up * shape.up, side * shape.hip[2] * 0.78];
    const hip = body([shape.hip[0], shape.hip[1], side * shape.hip[2]]);
    const ankle = ground([fa - 0.1 * shape.foot, fu + 0.16 * shape.foot, fr]);
    const heel = ground([fa - 0.32 * shape.foot, fu + 0.2 * shape.foot * Math.max(0, hang), fr]);
    const toes = [-0.52, 0, 0.52].map((spread) => {
      const open = 1 - 0.75 * clamp(up * 1.4); // the web folds as soon as it leaves the ground
      const long = shape.foot * (spread ? 0.93 : 1);
      return ground([fa + long * Math.cos(spread * open) * Math.cos(hang), Math.max(0.002, fu - long * Math.sin(hang) + 0.004), fr - side * 0.12 * long + long * Math.sin(spread * open)]);
    });
    const colour = side === near ? tone.foot : mixHex(tone.foot, tone.dark, 0.55);
    form(ctx, limb([hip, ankle], [shape.girth[0] * px, shape.girth[1] * px], 6), colour);
    form(ctx, (c) => { c.moveTo(heel[0], heel[1]); toes.forEach(([x, y], i) => { const [mx, my] = i ? [mix(toes[i - 1][0], x, 0.5), mix(toes[i - 1][1], y, 0.5)] : [x, y]; if (i) c.quadraticCurveTo(mix(mx, ankle[0], 0.22), mix(my, ankle[1], 0.22), x, y); else c.lineTo(x, y); }); c.closePath(); c.moveTo(ankle[0] + shape.girth[1] * px, ankle[1]); c.arc(ankle[0], ankle[1], shape.girth[1] * px, 0, 7); }, mixHex(colour, '#ffffff', side === near ? 0.08 : 0));
  }

  // ── tail and body ──
  const [top, belly] = [body([0, shape.body[1][1] + 0.1 * (small ? 0.5 : 1), 0]), body([0, shape.body[1][1] - 0.1 * (small ? 0.5 : 1), 0])];
  const wag = 0.35 * Math.sin(TURN * (phase - 0.12)) + shake;
  gilded(ctx, chain(posed(0, wag), shape.tail), tone.edge, edge, mixHex(tone.base, tone.dark, 0.35));
  gilded(ctx, chain(body, shape.body), tone.edge, edge, tone.base,
    sh(belly[0], belly[1], mix(belly[0], top[0], 0.72), mix(belly[1], top[1], 0.72), tone.dark, 0.95),
    sh(top[0], top[1], mix(top[0], belly[0], 0.42), mix(top[1], belly[1], 0.42), tone.light, small ? 0.8 : 0.6));
  if (small) form(ctx, chain(body, [[-0.055, 0.104, 0, 0.018], [0.02, 0.118, 0, 0.016]]), rgba(tone.cap, 0.85)); // the dark down on the back
  else {
    // speckles, the folded wing, and on it the blue mirror that every mallard has
    const flank = (along, angle, out = 1) => { const wide = Math.sqrt(1 - along * along) * 0.097 * out; return [-0.012 + 0.19 * along, 0.187 + wide * Math.sin(angle), near * wide * Math.cos(angle)]; };
    ctx.fillStyle = rgba(tone.dark, 0.4);
    ctx.beginPath();
    for (const [along, angle, big] of FEATHERS) {
      const [a, b, c] = [flank(along + 0.05, angle), flank(along - 0.035, angle + 0.16 * big), flank(along - 0.035, angle - 0.16 * big)].map(body);
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.quadraticCurveTo(mix(a[0], (b[0] + c[0]) / 2, 0.55), mix(a[1], (b[1] + c[1]) / 2, 0.55), c[0], c[1]);
      ctx.closePath();
    }
    ctx.fill();
    const wing = [[0.075, 0.206, near * 0.07, 0.036], [-0.03, 0.207, near * 0.078, 0.047], [-0.13, 0.222, near * 0.058, 0.032], [-0.225, 0.246, near * 0.03, 0.009]];
    const [wTop, wFoot] = [body([-0.04, 0.255, near * 0.08]), body([-0.04, 0.15, near * 0.08])];
    form(ctx, chain(body, wing), mixHex(tone.base, tone.dark, 0.28), sh(wFoot[0], wFoot[1], mix(wFoot[0], wTop[0], 0.6), mix(wFoot[1], wTop[1], 0.6), tone.dark, 0.85), sh(wTop[0], wTop[1], mix(wTop[0], wFoot[0], 0.4), mix(wTop[1], wFoot[1], 0.4), tone.light, 0.7));
    // six short feathers side by side, each with a pale tip. Together they shimmer blue, and the feathers of the back cover their upper ends
    const onWing = (along, high) => body([mix(-0.052, -0.158, along) - 0.012 * high, mix(0.186, 0.216, high) + 0.012 * along, near * mix(0.104, 0.082, along)]);
    for (let i = 5; i >= 0; i--) {
      const [from, until] = [i / 6, (i + 1.35) / 6];
      const [a, b, c, d, tip] = [onWing(from, 1), onWing(until, 1), onWing(until, 0.12), onWing(from, 0.12), onWing((from + until) / 2, -0.14)];
      const feather = (q) => { q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.lineTo(c[0], c[1]); q.quadraticCurveTo(tip[0], tip[1], d[0], d[1]); q.closePath(); };
      form(ctx, feather, mixHex('#3a3fb4', '#5a6be0', (i % 2) * 0.6), sh(a[0], a[1], mix(a[0], d[0], 0.55), mix(a[1], d[1], 0.55), tone.dark, 0.9), sh(tip[0], tip[1], mix(tip[0], a[0], 0.3), mix(tip[1], a[1], 0.3), '#ffe6c4', 0.95));
    }
  }

  // ── neck, head, bill ──
  const [ha, hu, , hr] = shape.head[0];
  const [crown, chin] = [head([ha, hu + hr, 0]), head([ha, hu - hr, 0])];
  const breast = body([shape.neck[0][0], shape.neck[0][1] - 0.4 * shape.neck[0][3], 0]);
  gilded(ctx, chain(neck, shape.neck), null, edge, tone.head,
    sh(breast[0], breast[1], mix(breast[0], chin[0], 0.8), mix(breast[1], chin[1], 0.8), tone.base, 1),
    sh(belly[0], belly[1], mix(belly[0], top[0], 0.72), mix(belly[1], top[1], 0.72), tone.dark, 0.95), // the same shadow as on the body, so the neck grows out of the breast without a border
    sh(chin[0], chin[1] - 0.2 * hr * px, chin[0], chin[1] + 0.9 * hr * px, tone.dark, 0.45)); // and lies in the shadow of the head
  const bill = chain(head, shape.bill.map(([a, u, r, radius]) => [a, u - 0.02 * nod, r, radius]), 12);
  const billFirst = head([shape.bill[1][0], shape.bill[1][1], 0])[3] > head([ha, hu, 0])[3];
  const drawBill = () => gilded(ctx, bill, mixHex(tone.bill, '#ffffff', 0.5), edge.map((value) => value * 0.6), tone.bill, sh(chin[0], chin[1] + 0.01 * px, chin[0], mix(chin[1], crown[1], 0.45), tone.dark, 0.55));
  if (billFirst) drawBill();
  const on = (forward, high) => head([ha + forward * hr, hu + high * hr, near * hr * 0.96 * Math.sqrt(Math.max(0, 1 - Math.min(1, forward * forward * 0.55 + high * high)))]).slice(0, 2);
  const stripe = (points, girths, a) => (c) => form(c, limb(points, girths.map((share) => share * hr * px), 14), rgba(tone.cap, a));
  gilded(ctx, chain(head, shape.head, 22), tone.edge, edge, tone.head,
    sh(chin[0], chin[1], mix(chin[0], crown[0], 0.6), mix(chin[1], crown[1], 0.6), tone.dark, 0.5),
    stripe([on(-1.1, 0.2), on(-0.7, 0.86), on(0.1, 1.06), on(0.9, 0.86), on(1.4, 0.5)], [0.5, 0.42, 0.34, 0.3, 0.1], 0.92), // the dark crown
    stripe([on(-1.1, 0.02), on(-0.3, 0.2), on(0.5, 0.24), on(1.4, 0.12)], [0.02, 0.1, 0.12, 0.08], 0.85), // and the line through the eye
    sh(crown[0], crown[1], mix(crown[0], chin[0], 0.3), mix(crown[1], chin[1], 0.3), tone.light, 0.5));
  const eyeAt = on(0.52, 0.24);
  form(ctx, circlePts(eyeAt[0], eyeAt[1], 0.17 * hr * px, 12), '#140b26');
  form(ctx, circlePts(eyeAt[0] + 0.04 * hr * px, eyeAt[1] - 0.05 * hr * px, 0.055 * hr * px, 8), '#ffffff');
  if (!billFirst) drawBill();
}
