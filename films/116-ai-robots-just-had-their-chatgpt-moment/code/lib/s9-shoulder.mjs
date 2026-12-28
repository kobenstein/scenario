// The worker of 9.05, large and from behind: back, shoulder and arm are one piece of cloth, so the shoulder goes up with the arm and drops when it gives out.
import { canvas, clamp, form, freeze, limb, memo, mix, personF, prng, s2, scaled, sh, spline, trace } from '../../../../bausatz/index.mjs';
import { armsOf } from './s6.mjs';
import { elbow, handS, oval, towards } from './signs.mjs';

// All measures in units of the body (1000 = its height, feet at 0, y down)
const [UPPER, FORE] = [190, 188];
const JOINT = [104, -752]; // the shoulder joint with the arm down
const HEM = -300; // below the frame
const RIM = 46; // width of the light along an edge

const TILE = 256;
const LEVELS = 10;
/** One colour as grain in LEVELS steps, from a few dots to nearly full. Every step holds the dots of the one before it */
const grains = (colour) => memo(`s9 grain ${colour}`, () => Array.from({ length: LEVELS }, (_, level) => {
  const [picture, c] = canvas(TILE, TILE);
  const random = prng(9055);
  c.fillStyle = colour;
  for (let y = 0; y < TILE; y += 2) for (let x = 0; x < TILE; x += 2) if ((random() + random()) / 2 < 0.14 + (0.66 * (level + 1)) / LEVELS) c.fillRect(x, y, 2, 2);
  return freeze(picture);
}));
/** Light or shadow along an edge: solid on the edge, gone in grain at its width. edge = [[x, y, nx, ny, width], …] with the normal pointing inwards. size = px of one unit: the grain keeps its own size however large the body is */
function ribbon(ctx, edge, colour, alpha, size) {
  if (edge.length < 2 || alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.scale(1 / size, 1 / size);
  grains(colour).forEach((grain, level) => {
    const share = 1 - level / LEVELS;
    ctx.fillStyle = ctx.createPattern(grain, 'repeat');
    ctx.beginPath();
    trace(ctx, [...edge.map(([x, y, nx, ny]) => [(x - 3 * nx) * size, (y - 3 * ny) * size]), ...edge.map(([x, y, nx, ny, w]) => [(x + nx * w * share) * size, (y + ny * w * share) * size]).toReversed()]);
    ctx.fill();
  });
  ctx.restore();
}
const inside = (outline, [x, y]) => {
  let within = false;
  for (let i = 0, k = outline.length - 1; i < outline.length; k = i++) {
    const [[ax, ay], [bx, by]] = [outline[i], outline[k]];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) within = !within;
  }
  return within;
};
/** The outline turned the way of the clock, so that several of them fill one form without holes */
const clockwise = (outline) => (outline.reduce((sum, [x, y], i) => sum + x * outline[(i + 1) % outline.length][1] - outline[(i + 1) % outline.length][0] * y, 0) > 0 ? outline : outline.toReversed());
/** Each point with the normal into the body, for an outline that runs clockwise */
const withNormals = (outline) => outline.map(([x, y], i) => {
  const [before, after] = [outline.at(i - 2), outline[(i + 2) % outline.length]];
  const [dx, dy] = [after[0] - before[0], after[1] - before[1]];
  const long = Math.hypot(dx, dy) || 1;
  return [x, y, -dy / long, dx / long];
});

/** The joint of the shoulder: it goes up with the arm. angle = where the arm points in radians, sink 0..1 = it has given out */
export const jointAt = (angle, sink) => {
  const lift = clamp((1.1 - angle) / 1.9);
  return [JOINT[0] - 10 * lift + 4 * sink, JOINT[1] - 24 * lift + 50 * sink];
};

/**
 * The worker, feet at x, y, h px high. person = one of the cast · angle, reach = where the hand is, seen from the joint: radians and units · sink 0..1 = the shoulder has given out
 * lamp = [x, y] in the picture · pose = of the hand · hold(ctx, wrist, way) draws what the hand holds, below the hand. Returns the wrist in the picture
 */
export function worker(ctx, [x, y, h], person, { t, angle, reach, sink = 0, lamp, pose = 'rest', hold = null }) {
  const size = h / 1000;
  const { look } = person;
  const [coat, coatLit, coatDark] = look.coat;
  const sway = 14 * sink;
  const breath = -1.6 * Math.sin(t * 1.85); // as personF breathes
  const joint = jointAt(angle, sink);
  const wrist = towards(joint, angle, reach);
  const bend = elbow(joint, wrist, UPPER, FORE, -1);
  const way = Math.atan2(wrist[1] - bend[1], wrist[0] - bend[0]);
  const cuff = towards(wrist, way, -6);
  const at = ([px, py]) => [x + (px + sway) * size, y + (py + breath) * size];
  const light = [(lamp[0] - x) / size - sway, (lamp[1] - y) / size - breath];

  // head and neck
  ctx.save();
  ctx.beginPath();
  ctx.rect(x - 400 * size, y - 1300 * size, 800 * size, 460 * size);
  ctx.clip();
  personF(ctx, x, y, h, { ...person, t, back: 1, arms: 'none', turn: 0.34 - 0.2 * sink, nod: -0.55 * sink, lean: sway, l: 0.25, r: 1, shade: 0.75 });
  ctx.restore();

  const sleeve = clockwise(limb(spline([joint, bend, cuff], 30), [58, 47, 34], 80));
  // from the neck the cloth runs straight onto the round of the shoulder and touches it without a dent
  const neck = [62, -840];
  const [dx, dy] = [joint[0] - neck[0], joint[1] - neck[1]];
  const fall = Math.atan2(dy, dx) - Math.asin(Math.min(1, 59 / Math.hypot(dx, dy)));
  const touch = [joint[0] + 59 * Math.sin(fall), joint[1] - 59 * Math.cos(fall)];
  const back = clockwise([
    ...spline([[-190, HEM], [-188, -430], [-182, -560], [-172, -680], [-152, -762], [-112, -808], [-64, -838], [-28, -864]], 48),
    [28, -864],
    ...Array.from({ length: 9 }, (_, i) => [mix(neck[0], touch[0], i / 8), mix(neck[1], touch[1], i / 8)]),
    ...spline([[112, -680], [106, -600], [107, -500], [122, HEM]], 120), // close together: the light along it follows the arm without steps
  ]);
  // where a raised arm leaves the body the cloth spans the armpit
  const under = towards(joint, Math.atan2(bend[1] - joint[1], bend[0] - joint[0]), 96);
  const open = s2(clamp((1.05 - angle) / 0.9));
  const span = clockwise([[joint[0] - 40, joint[1]], under, ...spline([[under[0] + 4, under[1] + 44], [mix(116, 146, open), joint[1] + 74], [mix(108, 118, open), joint[1] + 74 + 72 * open], [104, joint[1] + 230]], 40), [60, joint[1] + 150]]);
  const pieces = [back, sleeve, span];
  /** The parts of a piece's edge that look at the lamp and are the edge of the whole figure */
  const lit = (piece) => {
    const runs = [[]];
    for (const [px, py, nx, ny] of withNormals(piece)) {
      const [lx, ly] = [light[0] - px, light[1] - py];
      const facing = -(nx * lx + ny * ly) / Math.hypot(lx, ly);
      const hidden = pieces.some((other) => other !== piece && inside(other, [px + 1.5 * nx, py + 1.5 * ny]) && inside(other, [px - 9 * nx, py - 9 * ny]));
      if (facing > 0.02 && !hidden && py < HEM - 20) runs.at(-1).push([px, py, nx, ny, RIM * clamp(facing) ** 0.8]);
      else if (runs.at(-1).length) runs.push([]);
    }
    if (piece !== back) return runs;
    return runs.map((run) => { // down the side it begins narrow, where the arm or the cloth of the armpit leaves it
      const top = Math.min(...run.map(([, py]) => py));
      return top < joint[1] + 30 ? run : run.map(([px, py, nx, ny, w]) => [px, py, nx, ny, w * s2(clamp((py - top) / 80))]);
    });
  };

  scaled(ctx, x + sway * size, y + breath * size, size, (c) => {
    // back and sleeve twice: the span may cross itself, and there it would cut a hole into them
    form(c, (q) => [...pieces, back, sleeve].forEach((piece) => trace(q, piece)), coat, (q) => {
      sh(-190, -560, -40, -540, coatDark, 0.75)(q); // the side away from the lamp
      sh(20, HEM, 0, -640, coatDark, 0.6)(q);
      for (const piece of pieces) for (const run of lit(piece)) ribbon(q, run, coatLit, 0.92, size);
      // the fold between arm and back begins below the shoulder and gets deeper
      const fold = withNormals(sleeve).filter(([px, py, nx]) => nx > 0 && inside(back, [px, py]) && Math.hypot(px - joint[0], py - joint[1]) > 62 && py > joint[1] + 20);
      const deep = (py) => s2(clamp((py - joint[1] - 30) / 170));
      for (const [side, wide] of [[1, 34], [-1, 16]]) ribbon(q, fold.map(([px, py, nx, ny]) => [px, py, side * nx, side * ny, wide * deep(py)]), coatDark, 0.85 * s2(clamp(1 - 1.6 * open)), size);
      // the arm on the far side, the seam down the back
      q.strokeStyle = coatDark;
      q.lineCap = 'round';
      q.lineWidth = 5;
      for (const line of [[[-118, -684], [-126, -560], [-128, HEM]], [[-4, -640], [-2, -500], [0, HEM]]]) {
        q.beginPath();
        trace(q, spline(line, 20), false);
        q.stroke();
      }
    });
    // the hood on his back
    const half = [[-866, 42], [-842, 78], [-802, 88], [-756, 76], [-712, 50], [-684, 24], [-672, 0]];
    const hood = spline([...half.map(([py, wide]) => [-wide, py]), ...half.slice(0, -1).toReversed().map(([py, wide]) => [wide, py])], 60);
    form(c, hood.map(([px, py]) => [px - 7, py + 13]), null, sh(0, -660, 0, -860, coatDark, 0.7));
    form(c, hood, coat, sh(0, -676, 0, -806, coatDark, 0.8), sh(-92, -780, -40, -770, coatDark, 0.5), sh(96, -780, 58, -776, coatLit, 0.55));
  });

  const spot = at(wrist);
  hold?.(ctx, spot, way);
  form(ctx, oval(at(cuff), 8 * size, 33 * size, way), coatDark);
  handS(ctx, ...spot, 0.46 * size, { who: armsOf(person), pose, angle: way, flip: false, lamp, arm: 0 });
  return spot;
}
