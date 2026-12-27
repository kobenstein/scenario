// Your kitchen at night, as one room in metres for stage(): the big wall with the moonlight on it, far below your own worktop with window, cup and board. Used by H.01 to H.03.
import { canvas, circlePts, clamp, even, form, freeze, halo, lin, memo, orb, orbIn, P, plate, prng, rgba, ring, scaled, sh, trace } from '../../../../bausatz/index.mjs';
import { giant } from './giant.mjs';
import { cup, drawer, FRONT, GOLD, skillet } from './kitchen.mjs';
import { curl } from './hook-stove.mjs';
import { capsule, flatMatter, lampFor, matter, part, plank, put } from './matter.mjs';

/** Where the walls and the worktop stand, in metres */
export const HOME = { wall: 5, front: 4.4, top: 0.92, sticky: -0.3, left: -13, right: 2.3 };

/** The big wall, dark at the edges. Seen from far it is a graded picture, close by one colour with grain */
export function homeWall(ctx, S, { fire = 0 } = {}) {
  const zoom = S.k(HOME.wall) / 85.2;
  const [x, y] = S.pt(0, 0, HOME.wall);
  form(ctx, plank(-60, -60, 2040, 1200), '#0b1343');
  const far = 1 - lin(1.5, 3.2, zoom);
  if (far <= 0) return;
  ctx.save();
  ctx.globalAlpha *= far;
  ctx.translate(x, y);
  ctx.scale(zoom, zoom);
  ctx.drawImage(memo('home wall', () => plate(2200, 1180, (px, py) => 1.02 - Math.hypot((px - 1380) / 1250, (py - 560) / 900) ** 1.1, [[0, '#070a26'], [0.35, '#0a1240'], [0.7, '#12205f'], [1, '#1d3488']], { grain: 0.2 })), -1100, -940);
  ctx.restore();
}
/** Its floor. pool = where the light of the flame lies */
export function homeFloor(ctx, S, { fire = 0, pool = [1200, 880], size = 1 } = {}) {
  const y = S.Y(0, HOME.wall);
  form(ctx, plank(-60, y, 2040, Math.max(10, 1140 - y)), '#080e36', sh(0, y - 4, 0, y + 150, '#16246c', 0.85), fire > 0 && ((c) => halo(c, ...pool, 760 * size, P.amber, 0.62 * fire, { flat: 0.24, grain: 0.7 })), fire > 0 && ((c) => halo(c, ...pool, 420 * size, P.g2, 0.6 * fire, { flat: 0.2, grain: 0.5 })));
}

const at = (S, Z, points) => points.map(([X, Y, corner]) => [...S.pt(X, Y, Z), corner]);
const box = (S, Z, x0, x1, y0, y1) => at(S, Z, [[x0, y1], [x1, y1], [x1, y0], [x0, y0]]);

/** Moonlight that falls through a tall window onto the wall: six panes, leaning. strength 0..1 */
export function moonPatch(ctx, S, { strength = 1, x = 0.4, y = 3.1, w = 9.6, h = 6.1, lean = 2.1, columns = 3, rows = 2, colour = '#2f50ac', bright = '#86a6f4' } = {}) {
  if (strength <= 0) return;
  const spot = (u, v) => S.pt(x + u * w - (1 - v) * lean, y + v * h, HOME.wall);
  const bar = [0.022, 0.03];
  ctx.save();
  ctx.globalAlpha *= strength;
  const [near, far] = [spot(1.06, 0.95), spot(-0.12, 0.1)];
  form(ctx, (c) => {
    for (let column = 0; column < columns; column++) for (let row = 0; row < rows; row++) {
      const [a, b, low, high] = [column / columns + bar[0], (column + 1) / columns - bar[0], row / rows + bar[1], (row + 1) / rows - bar[1]];
      trace(c, [spot(a, low), spot(b, low), spot(b, high), spot(a, high)]);
    }
  }, colour, sh(...near, ...far, bright, 1, 1.3));
  ctx.restore();
}

const DARK = '#060a28';
/** The shadow of the giant with his pan on the wall: one flat shape, kept as a picture. x, y = floor under him, h = his height in px */
export function giantShadow(ctx, x, y, h, alpha) {
  if (alpha <= 0) return;
  const picture = memo('giant shadow', () => {
    const [made, c] = canvas(1000, 1000);
    const flat = { shell: flatMatter(DARK), joint: flatMatter(DARK) };
    skillet(c, 816, 640, 200, { lamp: [0, 0] });
    giant(c, 380, 990, 960, { who: flat, eye: 0, apron: flatMatter(DARK) });
    c.globalCompositeOperation = 'source-in';
    c.fillStyle = DARK;
    c.fillRect(0, 0, 1000, 1000);
    return freeze(made);
  });
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.drawImage(picture, x - (380 / 960) * h, y - (990 / 960) * h, (1000 / 960) * h, (1000 / 960) * h);
  ctx.restore();
}

/** The night outside: sky, moon, roofs. x, y, w, h = the opening in px */
export function nightView(ctx, x, y, w, h, { moon = [0.68, 0.34, 0.13], t = 0, glow = 1 } = {}) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  form(ctx, plank(x, y, w, h), '#142a78', sh(x, y, x, y + h * 0.9, '#0b1548', 0.95));
  const [mx, my, mr] = [x + moon[0] * w, y + moon[1] * h, moon[2] * w];
  halo(ctx, mx, my, mr * 4.2, '#8fb0ff', 0.75 * glow, { grain: 0.5 });
  part(ctx, circlePts(mx, my, mr, 60), matter('#f4e6bd', '#fffbe6', '#c9b48a', '#ffffff'), [mx - 300, my - 200], { edge: 0.05 });
  form(ctx, circlePts(mx, my, mr, 60), null, orb(mx + mr * 0.3, my + mr * 0.25, mr * 0.34, '#d8c08c', 0.7), orb(mx - mr * 0.35, my - mr * 0.1, mr * 0.22, '#d8c08c', 0.55));
  // roofs, far and near
  const roof = (points, colour) => form(ctx, points.map(([u, v]) => [x + u * w, y + v * h]), colour);
  roof([[0, 1], [0, 0.78], [0.12, 0.66], [0.26, 0.78], [0.26, 0.84], [0.44, 0.84], [0.56, 0.72], [0.7, 0.82], [0.7, 0.88], [1, 0.88], [1, 1]], '#101c5c');
  roof([[0.5, 1], [0.5, 0.92], [0.64, 0.92], [0.64, 0.86], [0.8, 0.74], [1, 0.86], [1, 1]], '#0b1346');
  ctx.restore();
}

/** The human part of the kitchen along the back wall. night = the material of its fronts, detail: from 200 px per metre on the small things show */
export function worktop(ctx, S, { t = 0, fire = 0, light = null, sticky = {}, on = null } = {}) {
  const { wall, front, top, left, right } = HOME;
  const k = S.k(front);
  const fine = clamp((k - 150) / 200);
  const lamp = light ?? S.pt(4.5, 2.7, 1.5);
  const W1 = matter('#1a2566', '#5b6fc4', '#0a1038', '#c9a878');
  // tiles between worktop and window
  form(ctx, box(S, wall, left, right, top, 1.62), '#16246a', sh(...S.pt(right, 1.2, wall), ...S.pt(-5, 1.2, wall), '#2c4596', 0.6));
  if (fine > 0) {
    ctx.save();
    ctx.globalAlpha *= fine * 0.75;
    ctx.strokeStyle = '#0c1546';
    ctx.lineWidth = Math.max(1, 0.006 * k);
    ctx.beginPath();
    const [from, to] = [Math.max(left, S.x - 1300 / S.k(wall)), Math.min(right, S.x + 1300 / S.k(wall))];
    for (let X = Math.ceil(from / 0.16) * 0.16; X < to; X += 0.16) { ctx.moveTo(...S.pt(X, top, wall)); ctx.lineTo(...S.pt(X, 1.62, wall)); }
    for (let Y = top; Y < 1.63; Y += 0.16) { ctx.moveTo(...S.pt(from, Y, wall)); ctx.lineTo(...S.pt(to, Y, wall)); }
    ctx.stroke();
    ctx.restore();
  }
  // window with its frame and sill
  const pane = [-1.7, -0.1, 1.16, 2.42];
  const [x0, y0] = S.pt(pane[0], pane[3], wall);
  const [x1, y1] = S.pt(pane[1], pane[2], wall);
  nightView(ctx, x0, y0, x1 - x0, y1 - y0, { t, moon: [0.64, 0.42, 0.115] });
  const wood = matter('#31408e', '#8ea4ee', '#0e1546', '#dfe6ff');
  const frame = (a, b, c, d) => part(ctx, box(S, wall - 0.04, a, b, c, d), wood, S.pt(-0.6, 2.0, wall), { edge: 0.1 });
  frame(pane[0] - 0.07, pane[0], pane[2] - 0.04, pane[3] + 0.07);
  frame(pane[1], pane[1] + 0.07, pane[2] - 0.04, pane[3] + 0.07);
  frame(pane[0] - 0.07, pane[1] + 0.07, pane[3], pane[3] + 0.07);
  frame(-0.92, -0.88, pane[2], pane[3]);
  frame(pane[0], pane[1], 1.98, 2.01);
  part(ctx, box(S, wall - 0.16, pane[0] - 0.14, pane[1] + 0.14, pane[2] - 0.07, pane[2]), wood, S.pt(-0.6, 3, wall), { edge: 0.12 });
  // wall cupboards on both sides
  for (const [a, b] of [[-4.6, -3.55], [-3.5, -2.45], [0.42, 1.3], [1.34, 2.2]]) {
    part(ctx, box(S, wall - 0.34, a, b, 1.5, 2.42), W1, lamp, { edge: 0.03, wrap: 0.3 });
    form(ctx, box(S, wall - 0.34, a + 0.07, b - 0.07, 1.57, 2.35), null, orbIn(...S.pt((a + b) / 2, 1.96, wall - 0.34), 0.8 * k, '#0c1344', 0.5));
    part(ctx, box(S, wall - 0.36, b - 0.16, b - 0.13, 1.6, 1.8), GOLD, lamp);
  }
  // the worktop: its upper side, then the edge
  form(ctx, at(S, wall, [[left, top], [right, top]]).concat(at(S, front - 0.03, [[right, top], [left, top]])), '#4a5cae', sh(...S.pt(-0.6, top, wall), ...S.pt(-4, top, front), '#7f97ea', 0.55), sh(...S.pt(right, top, wall), ...S.pt(-0.4, top, front), '#e2a566', 0.8 * fire));
  part(ctx, box(S, front - 0.03, left, right, top - 0.05, top), matter('#5b6cc0', '#b9c8fb', '#1b2768', '#f3f7ff'), lamp, { edge: 0.12 });
  on?.(ctx, lamp);
  // fronts
  form(ctx, box(S, front, left, right, 0, top - 0.05), '#0a1038');
  const seen = (a, b) => S.X(b, front) > -200 && S.X(a, front) < 2120;
  const order = [...Array.from({ length: 23 }, (_, i) => i - 18).filter((i) => i), 0]; // the sticky one last: it stands open before the others
  for (const i of order) {
    const X = HOME.sticky + i * 0.72;
    if (X - 0.36 < left || X + 0.36 > right || !seen(X - 0.4, X + 0.4)) continue;
    part(ctx, box(S, front - 0.01, X - 0.345, X + 0.345, 0.1, 0.6), W1, lamp, { edge: 0.02, wrap: 0.3 });
    form(ctx, box(S, front - 0.01, X - 0.28, X + 0.28, 0.16, 0.54), null, orbIn(...S.pt(X, 0.35, front), 0.5 * k, '#0c1344', 0.55));
    const [dx, dy] = S.pt(X, 0.745, front - 0.02);
    drawer(ctx, dx, dy, 0.69 * k, { lamp, chip: i === 0, frame: false, ...(i === 0 ? sticky : {}) });
  }
  form(ctx, box(S, front + 0.05, left, right, 0, 0.1), '#060a26');
}

const BOARD = matter('#a5714a', '#ffd9a0', '#5a3552', '#fff0cf');
/** What stands ready on your worktop: cup, board with bread and knife. hit = seconds since something heavy landed beside it */
export function onTheWorktop(ctx, S, { t = 0, lamp, hit = -1, fire = 1 } = {}) {
  const { top } = HOME;
  const jump = hit > 0 && hit < 0.24 ? Math.sin((Math.PI * hit) / 0.24) : 0;
  const rattle = 0.06 * ring(hit, 9, 7);
  const k = S.k(4.62);
  if (k < 60) return;
  const light = { s: 0.4 + 0.6 * fire };
  // board, seen from its long side, with half a loaf and a knife
  const [bx, by] = S.pt(-0.02, top, 4.58);
  const up = 0.02 * k * jump;
  const shade = (points) => form(ctx, points, null, sh(bx + 0.5 * k, by, bx - 0.8 * k, by, '#0c1546', 0.85));
  shade([[bx - 0.62 * k, by + 0.03 * k], [bx + 0.3 * k, by + 0.03 * k], [bx + 0.3 * k, by - 0.05 * k], [bx - 0.5 * k, by - 0.05 * k]]);
  part(ctx, put(plank(-0.29 * k, -0.045 * k, 0.58 * k, 0.045 * k, 0.012 * k), [bx, by - up], 0.02 * rattle), BOARD, lamp, { edge: 0.12, ...light });
  const loaf = even([[-0.13, 0, 1], [-0.135, -0.06], [-0.09, -0.125], [0, -0.14], [0.09, -0.12], [0.125, -0.055], [0.12, 0, 1]], 60).map(([x, y]) => [bx + (x - 0.06) * k, by - 0.045 * k - 1.6 * up + y * k]);
  part(ctx, loaf, matter('#b9773c', '#ffd994', '#5f3240', '#fff3cf'), lamp, { edge: 0.06, wrap: 0.5, ...light });
  for (let i = 0; i < 3; i++) form(ctx, even([[-0.02, 0.012], [0.012, 0], [0.03, -0.012], [0.004, 0.006]], 16).map(([x, y]) => [bx + (x - 0.12 + 0.055 * i) * k, by - (0.156 - 0.008 * Math.abs(i - 1)) * k - 1.6 * up + y * k]), '#ffe9b4');
  part(ctx, put([[0.1, -0.052], [0.27, -0.056], [0.29, -0.05], [0.26, -0.046], [0.1, -0.046]].map(([x, y]) => [x * k, y * k]), [bx, by - 1.3 * up], 0.05 * rattle), matter('#a9b4e8', '#ffffff', '#3a4488', '#ffffff'), lamp);
  // your cup
  const [cx, cy] = S.pt(-0.56, top, 4.6);
  shade([[cx - 0.5 * k, cy + 0.012 * k], [cx, cy + 0.022 * k], [cx, cy - 0.03 * k], [cx - 0.46 * k, cy - 0.03 * k]]);
  curl(ctx, cx - 0.01 * k, cy - 0.15 * k, 0.5 * k, t, { strength: 0.75 * clamp((k - 160) / 300), colour: '#c9c4ff', wide: 0.13 });
  cup(ctx, cx, cy, 0.155 * k, { lamp, lift: 0.05 * k * jump, angle: rattle });
}

/** The bar of a drawer() once more, on top of the finger that hooks it. Same options as the drawer */
export function drawerBar(ctx, x, y, w, { out = 0, skew = 0, lamp } = {}) {
  const at = lampFor(lamp, x, y, w / 100);
  scaled(ctx, x, y, w / 100, (c) => {
    c.translate(0, 26 * out);
    c.rotate(skew);
    c.scale(1 + 0.32 * out, 1 + 0.32 * out);
    for (const sign of [-1, 1]) part(c, capsule([sign * 12.5, -3], [sign * 12.5, 0], 1.5, 1.5), GOLD, at);
    part(c, capsule([-16, -1.6], [16, -1.6], 2.3, 2.3), GOLD, at, { edge: 0.2 });
  });
}
/** Old crumbs and dust that fly out when something bangs. age = seconds since then, w = how far it reaches */
export function dust(ctx, x, y, w, age, { count = 34, seed = 5 } = {}) {
  if (age <= 0 || age > 1.6) return;
  const random = prng(seed);
  for (let i = 0; i < count; i++) {
    const [a, v, r] = [Math.PI * (1.05 + 0.9 * random()), (0.45 + 0.75 * random()) * w, 1.6 + 4.6 * random()];
    const spread = (1 - Math.exp(-3.4 * age)) / 1.2;
    form(ctx, circlePts(x + (random() - 0.5) * w * 0.9 + Math.cos(a) * v * spread, y + Math.sin(a) * v * spread + 0.5 * w * age * age, r, 10), rgba('#ffe2b0', clamp(2.2 - 1.5 * age) * clamp(age * 14) * 0.85));
  }
}
