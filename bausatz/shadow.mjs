// The long shadow that a light throws over the floor. It ties a person to the ground and shows where the light stands.
import { sh } from './light.mjs';
import { blob, form } from './shapes.mjs';

/** Outline of a standing person in body heights, y up. [x, y, 1] = hard corner */
const STANDING = [
  [-0.165, 0.285, 1], [-0.135, 0.43], [-0.142, 0.57], [-0.132, 0.72], [-0.112, 0.795], [-0.08, 0.815], [-0.036, 0.832], [-0.024, 0.85], [-0.05, 0.885], [-0.056, 0.935], [-0.04, 0.98], [0, 1],
  [0.04, 0.98], [0.056, 0.935], [0.05, 0.885], [0.024, 0.85], [0.036, 0.832], [0.08, 0.815], [0.112, 0.795], [0.132, 0.72], [0.142, 0.57], [0.135, 0.43], [0.165, 0.285, 1], [0, 0.27],
];
const LAYERS = [{ grow: 1.22, growTip: 1.13, alpha: 0.34 }, { grow: 1, growTip: 1, alpha: 0.74 }]; // soft edge, then the core

/**
 * castShadow(ctx, S, X, Z, options): shadow of someone who stands at floor point (X, Z) of the stage S. Draw it before the person.
 * h = body height in metres, light = [x, y, z] of the lamp in metres, step = phase of the walk (radians, moves the feet), squeeze 0..1 thins it to a line, a = alpha, col = colour
 * outline = other silhouette than a standing person, in body heights
 * tip = [x, y] on screen where the shadow of the head ends. Then the figure keeps its proportions: true perspective blows the head up, and from a low camera nobody reads it as a person.
 * fig = with tip: fn(ctx) draws the figure itself, 1000 units high, feet at 0, in flatLook(dark). So the shadow walks, turns and carries what its owner does.
 */
export function castShadow(ctx, S, X, Z, { h = 1.75, light = [0, 3.75, 5.2], a = 1, step = 0, squeeze = 0, col = '#141233', tip = null, fig = null, outline = STANDING } = {}) {
  if (a <= 0) return;
  const foot = S.fl(X, Z);
  const height = h * S.k(Z);
  if (tip && fig) {
    shearedFigure(ctx, S, X, Z, { foot, tip, light, width: height * (1 - squeeze), a, fig });
    return;
  }
  const place = tip ? alongAxis(foot, tip, height * (1 - squeeze)) : inPerspective(S, X, Z, h, light, 1 - squeeze);
  const feet = 0.01 * Math.cos(step);
  ctx.save();
  ctx.globalAlpha *= a;
  for (const { grow, growTip, alpha } of LAYERS) {
    const k = tip ? growTip : grow;
    ctx.save();
    ctx.globalAlpha *= alpha;
    for (const side of [-1, 1]) {
      form(ctx, [place(side * 0.1, 0.3, k), place(side * 0.018, 0.3, k), place(side * 0.02, 0.012 - side * feet, k), place(side * 0.088, 0.012 - side * feet, k)], col);
    }
    form(ctx, (c) => blob(c, outline.map(([x, y, corner]) => [...place(x, y, k), corner])), null, (c) => {
      c.fillStyle = col;
      c.globalAlpha *= tip ? 0.92 : 0.8;
      c.fillRect(-2000, -2000, 6000, 6000);
    }, sh(...foot, ...place(0, 0.82), col, 0.8));
    ctx.restore();
  }
  ctx.restore();
}

/** Body point (x, y in body heights) → screen, thrown by the lamp onto the floor */
function inPerspective(S, X, Z, h, [lampX, lampY, lampZ], thin) {
  const nearest = 0.5 - S.d - 6;
  return (x, y, k = 1) => {
    const reach = lampY / (lampY - y * h);
    const landZ = Math.max(lampZ + reach * (Z - lampZ), nearest);
    const share = (landZ - lampZ) / (Z - lampZ);
    return S.fl(lampX + share * (X + x * h * k * thin - lampX), landZ);
  };
}

/** Body point → screen, laid along the line from the foot to the tip, a little wider towards the head */
function alongAxis([footX, footY], [tipX, tipY], width) {
  const dx = tipX - footX;
  const dy = tipY - footY;
  const length = Math.hypot(dx, dy) || 1;
  return (x, y, k = 1) => {
    const across = x * k * width * (1 + 0.5 * y);
    return [footX + dx * y + (dy / length) * across, footY + dy * y - (dx / length) * across];
  };
}

/** The drawn figure itself, sheared flat onto the floor: its width lies across the light, its height points to the tip */
function shearedFigure(ctx, S, X, Z, { foot, tip, light: [lampX, , lampZ], width, a, fig }) {
  const PROBE = 0.2; // metres, to measure the direction across the light on screen
  const distance = Math.hypot(X - lampX, Z - lampZ) || 1;
  const direction = Z - lampZ < 0 ? 1 : -1;
  const beside = S.fl(X - ((Z - lampZ) / distance) * direction * PROBE, Z + ((X - lampX) / distance) * direction * PROBE);
  const perUnit = width / (PROBE * S.k(Z)) / 1000;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.transform((beside[0] - foot[0]) * perUnit, (beside[1] - foot[1]) * perUnit, -(tip[0] - foot[0]) / 1000, -(tip[1] - foot[1]) / 1000, foot[0], foot[1]);
  fig(ctx);
  ctx.restore();
}
