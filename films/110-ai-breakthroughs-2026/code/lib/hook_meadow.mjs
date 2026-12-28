// Row H.11: a meadow at night. You lie in bed and count sheep, and behind your back every sheep with a prime number stays in the air. scenes/hook.mjs says when what happens.
// The place itself is in hook_night.mjs, the sheep are in hook_sheep.mjs.
//   meadow(ctx, t, when)                       the row
//   counting(when)                             { apex, turned } = the seconds at which each sheep is above the fence and turns to gold
//   fence(ctx, S, { up, rails }) · slat(i) · slatPicture()   29 slats, and with the bed that makes thirty
//   bed(ctx, S, t, { … }) · bedBehind · bedFront · nightcap · shadows(ctx, S, { a })   the bed as a whole and in parts, each for any camera
import { art, blob, circlePts, clamp, form, H, lin, mix, personS, rgba, s2, scaled, sh, spline, trace, W } from '../../../../bausatz/index.mjs';
import { handShape } from '../../../../bausatz/person-parts.mjs';
import { between, eye, hill, moon, moonAt, size, sky, spot, tufts, VIEW } from './hook_night.mjs';
import { counted, flock, STAY } from './hook_sheep.mjs';
import { WHO } from './look.mjs';
import { hill as rise } from './path.mjs';

// ── the fence ──
export const SLATS = 29;
const SLAT = { first: 2.1, step: 0.5, wide: 0.19, high: 0.95 }; // metres
export const WOOD = { base: '#4a3f8a', lit: '#b9c4f6', shade: '#241d58', deep: '#17123f' };
const edgeLine = (ctx, points, wide, a = 0.95) => {
  ctx.save();
  ctx.lineWidth = wide;
  ctx.lineJoin = 'round';
  ctx.strokeStyle = rgba(WOOD.lit, a);
  ctx.beginPath();
  trace(ctx, points, false);
  ctx.stroke();
  ctx.restore();
};
/** 48 × 220 px, its tip in the middle of the upper edge */
export const slatPicture = () => art('meadow slat', 48, 220, (c) => {
  form(c, [[2, 220], [2, 18], [24, 3], [46, 18], [46, 220]], WOOD.base, sh(2, 0, 46, 0, WOOD.shade, 0.7), sh(0, 224, 0, 90, WOOD.deep, 0.9));
  edgeLine(c, [[2, 18], [24, 3], [45, 18], [45, 196]], 3.4);
});
/** Slat i = 1 … 29: { z = its middle, y = the ground there, high, wide } in metres */
export const slat = (i) => {
  const z = SLAT.first + (i - 1) * SLAT.step;
  return { z, y: rise(z), high: SLAT.high * (1 + 0.05 * Math.sin(i * 2.4)), wide: SLAT.wide };
};
/** up(i) 0..1 = how far slat i stands out of the ground · rails 0..1 = how much of the two rails is there, counted from the front */
export function fence(ctx, S, { up = () => 1, rails = 1 } = {}) {
  const long = (SLATS - 0.4) * SLAT.step * rails;
  for (const y of rails > 0 ? [0.32, 0.68] : []) {
    const edge = (dy) => Array.from({ length: 13 }, (_, i) => SLAT.first - 0.15 + (i / 12) * long).map((z) => spot(S, 0.03, rise(z) + y + dy, z));
    form(ctx, [...edge(0.045), ...edge(-0.045).toReversed()], WOOD.shade);
    edgeLine(ctx, edge(0.045), 1.6, 0.6);
  }
  for (let i = SLATS; i > 0; i--) {
    const out = up(i);
    if (out <= 0.02) continue;
    const { z, y, high, wide } = slat(i);
    const [[left, foot], [right], [, top]] = [spot(S, 0, y, z - wide / 2), spot(S, 0, y, z + wide / 2), spot(S, 0, y + high * out, z)];
    ctx.drawImage(slatPicture(), 0, 0, 48, 220 * Math.min(1, out), left, top, Math.max(1.5, right - left), foot - top);
  }
}

// ── the bed ──
export const BED = { head: -1.1, foot: 1.05, near: 0.35, far: 1.3, low: 0.27, deck: 0.44, top: 0.6 }; // metres
const PATCHES = ['#33449f', '#7286d8', '#222c76', '#b3bff3', '#44358c', '#4d62c2', '#d3dbfb', '#5d4aa3'];
/** A point on the quilt, u 0 = at your hands … 1 = at the foot of the bed, v 0 = its hem on our side … 1 = the far side */
const quiltAt = (u, v) => {
  const over = clamp((v - 0.3) / 0.7); // 0 at the near edge of the mattress, 1 at the far one
  const across = Math.exp(-(((over - 0.5) / 0.27) ** 2));
  const body = mix(0.4, 0.13, s2(clamp(u / 0.4))) + 0.19 * Math.exp(-(((u - 0.47) / 0.19) ** 2)) + 0.06 * Math.exp(-(((u - 0.9) / 0.07) ** 2)); // chest, knees, feet
  const x = mix(-0.27 + 0.2 * across, BED.foot + 0.01, u);
  if (v < 0.3) return [x, mix(0.2 + 0.025 * Math.sin(u * 23), BED.top + 0.04, s2(v / 0.3)), BED.near - 0.03 - 0.045 * Math.cos((v / 0.3) * 1.57)];
  return [x, BED.top + 0.04 + body * across, mix(BED.near - 0.03, BED.far, over)];
};
const [COLUMNS, ROWS] = [8, 7];
/** One patch of the quilt between four points on the screen: plain, dots, stripes or a star */
function patch(ctx, corners, kind, light) {
  const [a, b, c, d] = corners;
  const inside = (u, v) => [mix(mix(a[0], b[0], u), mix(d[0], c[0], u), v), mix(mix(a[1], b[1], u), mix(d[1], c[1], u), v)];
  const dot = ([x, y], r) => form(ctx, circlePts(x, y, r, 9), light);
  const r = 0.055 * Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (kind === 1) for (const [u, v] of [[0.25, 0.25], [0.75, 0.25], [0.5, 0.5], [0.25, 0.75], [0.75, 0.75]]) dot(inside(u, v), r);
  if (kind === 2) for (const u of [0.2, 0.5, 0.8]) form(ctx, [inside(u - 0.05, 0), inside(u + 0.05, 0), inside(u + 0.05, 1), inside(u - 0.05, 1)], light);
  if (kind === 3) form(ctx, Array.from({ length: 10 }, (_, i) => inside(0.5 + (i % 2 ? 0.15 : 0.36) * Math.sin(i * 0.6283), 0.5 - (i % 2 ? 0.15 : 0.36) * Math.cos(i * 0.6283))), light);
}
function quilt(ctx, at) {
  const fine = 4;
  const grid = Array.from({ length: ROWS * fine + 1 }, (_, j) => Array.from({ length: COLUMNS * fine + 1 }, (__, i) => at(...quiltAt(i / (COLUMNS * fine), j / (ROWS * fine)))));
  for (let j = ROWS - 1; j >= 0; j--) {
    for (let i = 0; i < COLUMNS; i++) {
      const [x0, x1, y0, y1] = [i * fine, (i + 1) * fine, j * fine, (j + 1) * fine];
      const ring = [...grid[y0].slice(x0, x1 + 1), ...grid.slice(y0 + 1, y1).map((row) => row[x1]), ...grid[y1].slice(x0, x1 + 1).toReversed(), ...grid.slice(y0 + 1, y1).map((row) => row[x0]).toReversed()];
      const tone = (i * 3 + j * 5 + (i * j) % 3) % PATCHES.length;
      form(ctx, ring, PATCHES[tone]);
      patch(ctx, [grid[y1][x0], grid[y1][x1], grid[y0][x1], grid[y0][x0]], [0, 1, 0, 2, 3, 0, 1, 0, 2, 0, 0, 3][(i * 5 + j * 7) % 12], rgba(tone % 2 ? '#26307c' : '#aebbf2', 0.7));
    }
  }
  // one light over all of it: the side that hangs down lies in shadow, the moon comes from behind over the hills
  const [hem, edge] = [Math.max(...grid[0].map(([, y]) => y)), grid[Math.round(0.3 * ROWS * fine)]];
  const half = (COLUMNS * fine) / 2;
  form(ctx, [...grid[0], ...edge.toReversed()], null, sh(0, hem + 6, 0, edge[half][1] + 6, '#0d1350', 0.85));
  const back = grid[Math.round(0.62 * ROWS * fine)];
  form(ctx, [...edge, ...back.toReversed()], null, sh(0, edge[half][1] + 8, 0, mix(edge[half][1], back[half][1], 0.75), '#141b62', 0.6));
  edgeLine(ctx, edge, 1.6, 0.45);
}
const NIGHTCAP = { base: '#eca426', lit: '#ffe89c', dark: '#874713', ball: '#fff0c4' };
/** The nightcap in the units of the person, origin in the middle of the head, which looks to the right. swing −1..1 = its tip */
export function nightcap(c, swing) {
  const middle = spline([[8, -50], [-42, -78], [-94, -68], [-128, -22 + 8 * swing], [-138 + 10 * swing, 36 + 12 * swing]], 40);
  const sides = middle.map(([x, y], i) => {
    const [a, b] = [middle[Math.max(0, i - 1)], middle[Math.min(middle.length - 1, i + 1)]];
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const r = mix(58, 9, s2(clamp(i / 38)) ** 0.75);
    return [[x + ((a[1] - b[1]) / long) * r, y + ((b[0] - a[0]) / long) * r], [x - ((a[1] - b[1]) / long) * r, y - ((b[0] - a[0]) / long) * r]];
  });
  const outline = [[60, -44], [54, -78], ...sides.slice(2).map(([right]) => right), ...sides.slice(9).map(([, left]) => left).toReversed(), [-62, 4]];
  form(c, (q) => blob(q, outline, { k: 0.45 }), NIGHTCAP.base, sh(-70, 46, -40, -34, NIGHTCAP.dark, 0.85), sh(40, -130, 6, -66, NIGHTCAP.lit, 0.9));
  const [ballX, ballY] = middle.at(-1);
  form(c, circlePts(ballX - 1, ballY + 14, 20, 30), NIGHTCAP.ball, sh(ballX - 20, ballY + 30, ballX + 2, ballY + 10, '#b58a5c', 0.8));
  const band = [[63, -60], [34, -46], [4, -34], [-28, -20], [-66, -6], [-62, 20], [-26, 6], [6, -8], [38, -20], [66, -34]];
  form(c, (q) => blob(q, band), '#fbd980', sh(-66, 26, -20, -6, NIGHTCAP.dark, 0.55), sh(70, -64, 32, -36, '#fff6d8', 0.9));
}
export const LEAN = -0.74;
export const HAND = [[200, -560, 0.1], [172, -548, 0.1]]; // where personS({ arms: 'carry' }) has its hands
const MIDDLE = (BED.near + BED.far) / 2;
export const HIP = [-0.22, 0.74, MIDDLE]; // where you sit
/** Headboard, mattress and pillow. at(x, y, z) → screen, so that the bed can also change its shape */
export function bedBehind(ctx, S, at = (...point) => spot(S, ...point)) {
  const quad = (points, colour, ...steps) => form(ctx, points.map((point) => at(...point)), colour, ...steps);
  const { head, foot, near, far, low, deck, top } = BED;
  const k = size(S, 0, near);
  const thin = Math.max(1.2, 0.012 * k);
  quad([[head - 0.05, 0, near - 0.1], [foot + 0.05, 0, near - 0.1], [foot + 0.05, 0, far], [head - 0.05, 0, far]], '#070b33'); // its shadow on the grass
  // ── the headboard
  const board = Array.from({ length: 15 }, (_, i) => i / 14).map((u) => [head, 1.0 + 0.26 * Math.sin(Math.PI * u) ** 0.8, mix(near, far, u)]);
  const onScreen = [[head, 0, near], ...board, [head, 0, far]].map((point) => at(...point));
  const [, boardTop] = at(head, 1.26, MIDDLE);
  form(ctx, onScreen.map(([x, y]) => [x - 0.05 * k, y + 0.012 * k]), WOOD.deep);
  form(ctx, onScreen, WOOD.base, sh(0, boardTop + 0.95 * k, 0, boardTop + 0.25 * k, WOOD.shade, 0.9), sh(0, boardTop - 4, 0, boardTop + 0.16 * k, WOOD.lit, 0.55));
  edgeLine(ctx, onScreen.slice(1, -1), thin);
  // ── mattress and side board
  quad([[head, top, near], [foot, top, near], [foot, top, far], [head, top, far]], '#8f9be0');
  quad([[head, deck, near], [foot, deck, near], [foot, top, near], [head, top, near]], '#c3ccf6', sh(0, at(0, deck, near)[1], 0, at(0, top, near)[1], '#5a67b6', 0.9));
  quad([[head, low, near], [foot, low, near], [foot, deck, near], [head, deck, near]], WOOD.base, sh(0, at(0, low, near)[1] + 0.06 * k, 0, at(0, deck, near)[1], WOOD.shade, 0.9));
  edgeLine(ctx, [at(head, deck, near), at(-0.3, deck, near)], thin, 0.5);
  // ── pillow
  const pillow = Array.from({ length: 26 }, (_, i) => (i / 26) * 2 * Math.PI).map((angle) => {
    const [across, up] = [Math.cos(angle), Math.sin(angle)].map((v) => Math.sign(v) * Math.abs(v) ** 0.62);
    return at(head + 0.39 - 0.18 * up, top + 0.31 + 0.3 * up, MIDDLE + 0.42 * across);
  });
  const [px, py] = [0, 1].map((axis) => pillow.map((point) => point[axis]));
  const [left, right, up, down] = [Math.min(...px), Math.max(...px), Math.min(...py), Math.max(...py)];
  form(ctx, (q) => blob(q, pillow.map(([x, y]) => [x - 0.07 * k, y + 0.02 * k])), '#6f7ccb');
  form(ctx, (q) => blob(q, pillow), '#c5cef7', sh(left, down, mix(left, right, 0.6), mix(down, up, 0.6), '#6b78c8', 0.85), sh(right, up - 6, mix(right, left, 0.5), mix(up, down, 0.4), '#ffffff', 0.8));
}
/** The quilt with its edge turned back, and the foot of the bed */
export function bedFront(ctx, S, at = (...point) => spot(S, ...point)) {
  const { foot, near, far } = BED;
  const k = size(S, 0, near);
  quilt(ctx, at);
  const fold = Array.from({ length: 11 }, (_, i) => mix(0.1, 0.63, i / 10)).map((v) => quiltAt(0, v));
  const band = [...fold.map(([x, y, z]) => at(x - 0.02, y + 0.015, z)), ...fold.map(([x, y, z], i) => at(x + 0.17 - 0.06 * (i / 10) ** 3, y + 0.02, z)).toReversed()];
  const [up, down] = [Math.min(...band.map(([, y]) => y)), Math.max(...band.map(([, y]) => y))];
  form(ctx, (q) => blob(q, band, { k: 0.4 }), '#dfe6ff', sh(0, down, 0, mix(down, up, 0.55), '#7280d0', 0.85));
  const end = [[foot, 0, near], [foot, 0.74, near], [foot, 0.81, mix(near, far, 0.3)], [foot, 0.81, mix(near, far, 0.7)], [foot, 0.74, far], [foot, 0, far]].map((point) => at(...point));
  form(ctx, end.map(([x, y]) => [x - 0.045 * k, y]), WOOD.deep);
  form(ctx, end, WOOD.base, sh(0, end[0][1], 0, mix(end[0][1], end[1][1], 0.7), WOOD.shade, 0.95), sh(end[5][0] + 6, 0, mix(end[5][0], end[0][0], 0.5), 0, WOOD.lit, 0.6));
  edgeLine(ctx, end.slice(1, 5), Math.max(1.2, 0.012 * k));
}
/** The bed with you in it. nod 0..1 = the head follows a sheep · swing −1..1 = the tip of the cap · still = the camera rests in VIEW.bed, then only you are drawn anew */
export function bed(ctx, S, t, { nod = 0, swing = 0, still = false } = {}) {
  const part = (name, draw) => (still ? ctx.drawImage(art(`meadow bed ${name}`, W, H, (c) => draw(c, S)), 0, 0) : draw(ctx, S));
  const high = 1.75 * size(S, HIP[0], HIP[2]);
  const u = high / 1000;
  const lying = (draw) => {
    ctx.save();
    ctx.translate(...spot(S, ...HIP));
    ctx.rotate(LEAN);
    draw();
    ctx.restore();
  };
  const bow = 0.55 + 0.3 * nod;
  part('behind', bedBehind);
  lying(() => {
    personS(ctx, 0, 502 * u, high, { ...WHO.you, t, arms: 'carry', nod: -bow, l: 0.45, r: 0.95, shade: 0.55 });
    scaled(ctx, 12 * u, -420 * u, u, (c) => nightcap(c, swing), 0.012 * Math.sin(t * 0.8) + 0.2 * bow);
  });
  part('front', bedFront);
  lying(() => scaled(ctx, 0, 502 * u, u, (c) => {
    for (const [x, y, turned] of HAND) handShape(c, WHO.you.look, x, y, turned, 1);
  }));
}
/** The bed throws its shadow towards us, away from the moon */
export function shadows(ctx, S, { a = 1 } = {}) {
  const [mx] = moonAt(S);
  const away = ([x, y], far) => [x + (x - mx) * far, y + (y - S.yh) * far];
  const { head, foot, near, far } = BED;
  const corners = [[head, far], [head, near], [foot, near]].map(([x, z]) => spot(S, x, 0, z));
  const long = corners.map((corner, i) => away(corner, [0.85, 0.85, 0.62][i]));
  form(ctx, [corners[0], corners[1], corners[2], long[2], long[1], long[0]], null, sh(...corners[1], ...away(corners[1], 0.8), '#040726', 0.75 * a, 1.6));
}

// ── H.11 ──
/** The seventh sheep is above the fence just before "past" */
export function counting({ first, hiding, past }) {
  const steps = [0, 0.65, 1.3, 1.9, 2.45, 2.95, 3.45, 3.87, 4.27, 4.65, 5.0, 5.35, 5.7];
  const pace = (past - 0.33 - first) / steps[6];
  const apex = steps.map((step) => first + step * pace);
  return { apex, turned: apex.map((second, i) => Math.max(hiding + (i === 2 ? 0.13 : 0), second + 0.55)) };
}
/** Your head follows the sheep that is above the fence, and so does the tip of the cap */
export const following = (t, apex) => {
  const last = apex.findLast((second) => second < t + 0.3) ?? apex[0];
  return { nod: Math.sin(Math.PI * lin(last - 0.3, last + 0.32, t)), swing: 0.6 * Math.sin(Math.PI * 2 * lin(last - 0.2, last + 0.6, t)) };
};
export const NEAR = 1.7; // grass closer to the lens than the bed's place plus this stands in front of it
/** when = { first, hiding, past, life } in seconds: the first sheep is above the fence, 2 and 3 turn to gold, the camera draws back and gold runs over the sky, all of it is gold */
export function meadow(ctx, t, when) {
  const { past, life } = when;
  const back = s2(lin(past - 0.45, life - 0.35, t));
  const still = back === 0;
  const view = between(VIEW.bed, VIEW.far, back);
  const S = eye(view);
  const land = (c) => {
    sky(c, S);
    moon(c, ...moonAt(S));
    hill(c, S, { warm: s2(lin(past + 0.1, life - 0.2, t)) });
    shadows(c, S);
  };
  if (still) ctx.drawImage(art('meadow at rest', W, H, land), 0, 0);
  else land(ctx);
  flock(ctx, S, t, { gold: ({ x, z }) => lin(0, 0.2, t - past - 0.02 - 0.0155 * Math.hypot(x, z)) });
  tufts(ctx, S, t, { near: view.d + NEAR });
  fence(ctx, S);
  const { apex, turned } = counting(when);
  const list = apex.map((second, i) => i).sort((a, b) => Number(STAY.includes(b + 1)) - Number(STAY.includes(a + 1))); // the ones in the air are behind the others
  for (const i of list) counted(ctx, S, t, i + 1, apex[i], { turned: turned[i] });
  bed(ctx, S, t, { still, ...following(t, apex) });
  tufts(ctx, S, t, { far: view.d + NEAR });
}
