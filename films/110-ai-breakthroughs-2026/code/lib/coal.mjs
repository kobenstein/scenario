// The burned scroll: a crooked black log of charcoal, dull and crumbly, with a piece of the roll showing at its right end. It is a real body, so it can roll and turn.
//   lump(ctx, x, y, w, { roll, open })                 the log, its middle at (x, y), w px long. open 0 = from the side … 1 = its end faces us and all windings lie bare
//   lump(ctx, x, y, w, { light: -2.5, colour, power }) where the light comes from (radians on screen, 0 = right, −π/2 = above), its colour and strength
//   lump(ctx, x, y, w, { letters: 1 })                 the tiny golden Greek letters between the windings of the end, 0..1
//   lumpFoot(w, { roll, open })                        how far below its middle it touches the ground · lumpPts(x, y, w, { roll, open }) its outline, for morphs and shadows
//   crumbs(ctx, x, y, reach, { count })                bits of charcoal on the ground
//   windings(ctx, place, { turns, letters, … })        rolled up papyrus in any shape: place(round 0..1, share 1 = rim … 0 = middle) → [x, y]. For a big end face, a section, a mill wheel
//   greek(ctx, 'Ω', x, y, h, { colour })               one letter drawn with a reed pen, h px high, its middle at (x, y). Both typefaces of the kit have no Greek
import { circlePts, clamp, form, halo, lin, memo, mix, mixHex, orb, prng, rgba, s2, sh, trace, unit } from '../../../../bausatz/index.mjs';
import { GOLD } from './look.mjs';

const BLACK = { hollow: '#070509', deep: '#0e0b11', base: '#1c171e', dust: '#3a323d' };
const TAU = 2 * Math.PI;

// ── the body: ridges that run along a crushed cylinder. Thousandths of its length ──
const RIDGES = 13;
const STEPS = 34; // along the log
const RADIUS = 206;
const waves = (random, count, size) => {
  const parts = Array.from({ length: count }, (_, k) => [size / (1 + 0.55 * k), 0.8 + 1.35 * k + random(), random() * TAU]);
  return (s) => parts.reduce((sum, [amount, speed, shift]) => sum + amount * Math.sin(speed * TAU * s + shift), 0);
};
const ridges = () => memo('coal ridges', () => {
  const random = prng(79);
  return Array.from({ length: RIDGES }, (_, j) => ({
    angle: ((j + 0.7 * (random() - 0.5)) / RIDGES) * TAU, bump: waves(random, 5, 9), drift: waves(random, 3, 0.04), lip: waves(random, 5, 4.5), out: 1 + 0.09 * (random() - 0.5), stump: random(),
  }));
});
/** Thickness along the log: a broken stump on the left, a bulge, a waist, the cut end on the right */
const thickness = (s) => Math.min(1, 0.4 + 0.66 * (s / 0.12) ** 0.6) * (0.95 + 0.07 * Math.sin(s * 5.6 + 0.4) - 0.04 * s2(lin(0.86, 1, s)));
/** The roll was crushed: how far out its skin lies at an angle */
const crushed = (angle) => 1 + 0.13 * Math.cos(2 * (angle - 0.4)) - 0.05 * Math.cos(3 * angle + 1) + 0.025 * Math.sin(5 * angle);
const skin = (angle, s) => RADIUS * crushed(angle) * thickness(s);

/** A camera round the log: s along it 0..1, angle round it (0 = top, growing towards us), r from its axis → [x, y] */
function view({ roll = 0, open = 0 }) {
  const yaw = mix(0.3, 1.5, clamp(open));
  const length = mix(1, 0.3, s2(open)); // end on, its far end would only be in the way
  const along = 1000 * length * Math.cos(yaw);
  const place = (s, angle, r) => {
    const bend = 26 * Math.sin(s * 4.1 + 0.5) + 9 * Math.sin(s * 9);
    const near = r * Math.sin(angle + roll) + bend * Math.sin(roll + 0.6);
    return [(s - 0.5) * along - near * Math.sin(yaw), -r * Math.cos(angle + roll) - bend * Math.cos(roll + 0.6)];
  };
  /** The way the skin faces: right, down, towards us */
  const normal = (angle) => [-Math.sin(angle + roll) * Math.sin(yaw), -Math.cos(angle + roll), Math.sin(angle + roll) * Math.cos(yaw)];
  const line = (ridge) => Array.from({ length: STEPS + 1 }, (_, i) => {
    const s = i / STEPS;
    const angle = ridge.angle + ridge.drift(s);
    const broken = 1 - 0.5 * ridge.stump * clamp(1 - s / 0.09) ** 2;
    return place(s, angle, (skin(angle, s) * ridge.out + ridge.bump(s) * thickness(s)) * broken);
  });
  /** The end face: round 0..1, share 1 = skin … 0 = axis */
  const face = (round, share) => {
    const angle = round * TAU;
    return place(1, angle, share * (skin(angle, 1) + 6 * Math.sin(3 * angle + 9 * share)));
  };
  return { place, normal, line, face };
}

/** Everything that can be part of the outline: the cross sections and the rim of the end */
const sections = (options) => {
  const { line, face } = view(options);
  const lines = ridges().map(line);
  return [...Array.from({ length: STEPS + 1 }, (_, i) => lines.map((points) => points[i])), Array.from({ length: 48 }, (_, i) => face(i / 48, 1))];
};
/** Convex outline round all points, clockwise */
export function lumpPts(x, y, w, options = {}) {
  const points = sections(options).flat().sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const half = (list) => list.reduce((chain, point) => {
    while (chain.length > 1) {
      const [a, b] = chain.slice(-2);
      if ((b[0] - a[0]) * (point[1] - a[1]) - (b[1] - a[1]) * (point[0] - a[0]) > 0) break;
      chain.pop();
    }
    return [...chain, point];
  }, []);
  return [...half(points).slice(0, -1), ...half(points.toReversed()).slice(0, -1)].map(([px, py]) => [x + (px * w) / 1000, y + (py * w) / 1000]);
}
export const lumpFoot = (w, options = {}) => (Math.max(...sections(options).flat().map(([, y]) => y)) * w) / 1000;

/**
 * x, y    middle of the log · w = its length in px, seen from the side
 * roll    radians it has turned about its own axis · rot = lean on the screen
 * open    0 from the side, a narrow end face … 1 the end faces us
 * light   angle the light comes from · colour of the light · power 0..1
 * back    colour of a faint second light from below, null = none
 * ash     0..1 grey dust on everything that points up
 * letters 0..1 golden letters between the windings of the end
 * turns   windings of the end face
 * ragged  0..1 how far the light runs down the skin in ragged tongues. 1 = the lamp stands before it, .3 = behind it
 */
export function lump(ctx, x, y, w, { roll = 0, rot = 0, open = 0, light = -2.5, colour = '#ffc88a', power = 0.85, back = '#4b5a96', ash = 0.3, letters = 0, turns = 8, ragged = 1 } = {}) {
  const eye = view({ roll, open });
  const size = w / 1000;
  const lamp = { x: Math.cos(light - rot), y: Math.sin(light - rot), colour, power, back, ash, ragged };
  const strips = ridges().map((ridge) => ({ ridge, line: eye.line(ridge).map(([px, py]) => [px * size, py * size]) }));
  ctx.save();
  ctx.translate(x, y);
  if (rot) ctx.rotate(rot);
  form(ctx, (c) => {
    for (let i = 0; i <= STEPS; i++) trace(c, strips.map(({ line }) => line[i]));
    for (let j = 0; j < RIDGES; j++) trace(c, [...strips[j].line, ...strips[(j + 1) % RIDGES].line.toReversed()]);
  }, BLACK.deep);
  // the strips of skin between the ridges, lowest first, so that every sheet lies over the one below it
  const seen = strips.map((upper, j) => ({ upper, lower: strips[(j + 1) % RIDGES], normal: eye.normal(upper.ridge.angle + Math.PI / RIDGES) }))
    .filter(({ normal }) => normal[2] > -0.12)
    .sort((one, other) => other.normal[1] - one.normal[1]);
  for (const { upper, lower, normal } of seen) strip(ctx, upper, lower, normal, size, lamp);
  flakes(ctx, eye, size, lamp);
  end(ctx, eye, size, lamp, { open, letters, turns });
  ctx.restore();
}

/** One strip of skin from a ridge to the next: dull black, light on the edge that faces the lamp, dark where the next sheet begins */
function strip(ctx, { ridge, line: top }, { line: low }, [nx, ny, nz], size, lamp) {
  const middle = STEPS >> 1;
  const [a, b] = [top[middle], low[middle]];
  const wide = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const [ax, ay] = [(b[0] - a[0]) / wide, (b[1] - a[1]) / wide];
  const lit = lamp.power * clamp(0.16 + 0.84 * (nx * lamp.x + ny * lamp.y) + 0.34 * nz);
  /** From the ridge down to a share of the strip */
  const down = (share, colour, alpha, hardness) => sh(a[0], a[1], a[0] + ax * wide * share, a[1] + ay * wide * share, colour, alpha, hardness);
  const over = low.map(([x, y]) => [x + ax * 4 * size, y + ay * 4 * size]);
  form(ctx, [...top, ...over.toReversed()], mixHex(BLACK.base, BLACK.dust, Math.round(5 * lit) / 5),
    sh(b[0], b[1], b[0] - ax * wide * 0.55, b[1] - ay * wide * 0.55, BLACK.hollow, 0.95),
    lamp.back && sh(b[0], b[1], b[0] - ax * wide * 0.6, b[1] - ay * wide * 0.6, lamp.back, 0.62 * clamp(ny - 0.25)),
    down(1.1, '#8d8492', lamp.ash * 0.5 * clamp(0.2 - ny)),
    (c) => {
      // where the skin bulges towards the lamp, its light reaches further down the strip, with a ragged end
      const side = Math.sign(lamp.x) || 1;
      const FINE = 5;
      const lens = Array.from({ length: STEPS * FINE + 1 }, (_, i) => {
        const k = Math.min(STEPS - 1, Math.floor(i / FINE));
        const [x, y] = [0, 1].map((axis) => mix(top[k][axis], top[k + 1][axis], i / FINE - k));
        const s = i / (STEPS * FINE);
        const rise = s2((ridge.bump(s) - ridge.bump(s + 0.045 * side)) / 11);
        const deep = wide * 0.92 * rise * lamp.ragged * (1 + 0.2 * Math.sin(i * 1.9 + ridge.angle * 9) * Math.sin(i * 0.67));
        return [x + ax * deep, y + ay * deep];
      });
      form(c, [...top, ...lens.toReversed()], null, down(1, lamp.colour, 0.75 * lamp.power * clamp(0.25 + lit), 1.7));
      // the lip of the sheet: a fine lit edge, wide on every bump, gone in every hollow
      const lip = top.map(([x, y], i) => {
        const deep = size * Math.max(0, 5 + ridge.lip(i / STEPS) * 1.5);
        return [x + ax * deep, y + ay * deep];
      });
      form(c, [...top, ...lip.toReversed()], null, down((22 * size) / wide, lamp.colour, clamp(1.15 * lit), 3));
    });
}

/** Loose scales on the skin, each a splinter along the grain with a shadow behind it and a lit edge in front */
const SPLINTER = [[-1, 0.1], [-0.45, -0.9], [0.3, -0.75], [1, -0.05], [0.45, 0.8], [-0.4, 0.65]];
const scales = () => memo('coal scales', () => {
  const random = prng(1750);
  return Array.from({ length: 58 }, () => {
    const [s, angle, long, wide] = [mix(0.05, 0.95, random()), random() * TAU, mix(0.018, 0.075, random() ** 1.6), mix(0.018, 0.06, random())];
    return { s, angle, lift: mix(0.995, 1.02, random()), points: SPLINTER.map(([px, py]) => [px * long * mix(0.7, 1.15, random()), py * wide * mix(0.5, 1.2, random())]) };
  });
});
function flakes(ctx, eye, size, lamp) {
  for (const { s, angle, lift, points } of scales()) {
    const [nx, ny, nz] = eye.normal(angle);
    if (nz < 0.14) continue;
    const place = (dx, dy) => points.map(([ds, da]) => {
      const [px, py] = eye.place(clamp(s + ds, 0.01, 1), angle + da, skin(angle + da, clamp(s + ds, 0.01, 1)) * lift);
      return [px * size + dx, py * size + dy];
    });
    const lit = lamp.power * clamp(0.3 + 0.7 * (nx * lamp.x + ny * lamp.y) + 0.3 * nz);
    form(ctx, place(-lamp.x * 5 * size, -lamp.y * 5 * size + 2 * size), rgba(BLACK.hollow, 0.8));
    form(ctx, place(lamp.x * 2 * size, lamp.y * 2 * size), rgba(lamp.colour, 0.6 * lit));
    form(ctx, place(0, 0), mixHex(BLACK.base, BLACK.dust, Math.round(4 * lit) / 4));
  }
}

/** The end of the roll: a crumbled rim, a sheet that has come loose, and the windings */
function end(ctx, eye, size, lamp, { open, letters, turns }) {
  const place = (round, share) => eye.face(round, share).map((value) => value * size);
  const [mx, my] = place(0, 0);
  const reach = RADIUS * size;
  const rim = Array.from({ length: 120 }, (_, i) => place(i / 120, 1.03 + 0.018 * Math.sin(i * 1.9) * Math.sin(i * 0.37) + 0.012 * Math.sin(i * 0.71)));
  form(ctx, rim, BLACK.dust,
    sh(mx - lamp.x * reach, my - lamp.y * reach, mx + lamp.x * reach * 0.5, my + lamp.y * reach * 0.5, BLACK.deep, 0.95),
    sh(mx + lamp.x * reach * 1.1, my + lamp.y * reach * 1.1, mx + lamp.x * reach * 0.35, my + lamp.y * reach * 0.35, lamp.colour, lamp.power));
  windings(ctx, place, {
    turns, width: (0.46 * reach) / turns, light: [lamp.x, lamp.y], colour: lamp.colour, power: lamp.power * mix(0.75, 1, open), letters, letterSize: (0.56 * reach) / turns,
  });
}

// ── rolled up papyrus ──
/** The spiral as points with their share of the radius, from the rim to the middle */
const spiral = (place, turns, core, perTurn) => Array.from({ length: Math.round(turns * perTurn) + 1 }, (_, i) => {
  const wound = i / perTurn;
  const share = mix(0.955, core, wound / turns) + 0.011 * Math.sin(wound * 9.1) * Math.sin(wound * 2.3);
  return [...place(wound % 1, share), share];
});

/**
 * place   (round 0..1 from the top, share 1 = rim … 0 = middle) → [x, y]
 * turns   how often it is wound · core = share where the innermost turn ends
 * width   px, thickness of the sheet
 * light   [x, y] direction the light comes from, colour, power 0..1: sheets catch it on the side that faces it
 * letters 0..1 golden letters in the gaps, letterSize px, lettersFrom and lettersTo = which part of the roll has them (0 = rim)
 * read    0..1 how far they have come alight, from the rim inwards
 * hollow  colour between the sheets, null = leave what is there · sheet = colour of the papyrus
 * perTurn points on one turn: more than 84 when the roll is larger than about 1000 px
 */
export function windings(ctx, place, { turns = 8, core = 0.05, width = 8, light = [-0.8, -0.6], colour = '#ffc88a', power = 0.8, letters = 0, letterSize = width * 1.2, lettersFrom = 0.04, lettersTo = 0.93, read = 1, hollow = BLACK.hollow, sheet = BLACK.base, perTurn = 84 } = {}) {
  const points = spiral(place, turns, core, perTurn);
  const stroke = (list, wide, tone) => {
    ctx.lineWidth = Math.max(0.7 / unit(), wide);
    ctx.strokeStyle = tone;
    ctx.beginPath();
    trace(ctx, list, false);
    ctx.stroke();
  };
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (hollow) form(ctx, Array.from({ length: 90 }, (_, i) => place(i / 90, 0.965)), hollow);
  stroke(points, width, sheet);
  // the edge of the sheet that faces the lamp, in pieces of equal brightness
  const [lx, ly] = light;
  const hand = clockwise(place) ? 1 : -1;
  const shade = points.map((_, i) => {
    const [before, after] = [points[Math.max(0, i - 2)], points[Math.min(points.length - 1, i + 2)]];
    const length = Math.hypot(after[0] - before[0], after[1] - before[1]) || 1;
    const facing = (hand * ((after[1] - before[1]) * lx - (after[0] - before[0]) * ly)) / length;
    return Math.round(6 * (0.3 + 0.7 * clamp(facing)) * (0.8 + 0.2 * Math.sin(i * 0.41) * Math.sin(i * 0.13))) / 6;
  });
  for (let i = 0; i < points.length - 1;) {
    let last = i + 1;
    while (last < points.length - 1 && shade[last] === shade[i]) last++;
    ctx.save();
    ctx.globalAlpha *= power * shade[i];
    stroke(points.slice(i, last + 1).map(([x, y]) => [x + lx * width * 0.32, y + ly * width * 0.32]), width * 0.34, colour);
    ctx.restore();
    i = last;
  }
  ctx.restore();
  if (letters > 0) writing(ctx, place, points, { turns, letters, letterSize, lettersFrom, lettersTo, read, perTurn });
}

/** Do the turns of a place function run clockwise on the screen? */
const clockwise = (place) => {
  const [start, later, middle] = [place(0, 1), place(0.25, 1), place(0, 0)];
  return (start[0] - middle[0]) * (later[1] - middle[1]) > (start[1] - middle[1]) * (later[0] - middle[0]);
};

const TEXT = [...'ΑΝΘΡΩΠΟΙΚΑΙΤΑΤΗΣΗΔΟΝΗΣΦΥΣΕΙΛΟΓΟΝΕΧΕΙ'];
/** The letters stand in the gap below every sheet, their heads towards the rim. Where the sheets lie too close, there is no letter */
function writing(ctx, place, points, { turns, letters, letterSize, lettersFrom, lettersTo, read, perTurn }) {
  const text = clockwise(place) ? TEXT : TEXT.toReversed();
  let next = letterSize;
  let count = 0;
  for (let i = 1; i < points.length - 1; i++) {
    next -= Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
    const wound = i / (points.length - 1);
    if (next > 0 || wound < lettersFrom || wound > lettersTo) continue;
    const [x, y] = place((i / perTurn) % 1, points[i][2] - 0.5 / turns);
    const [before, after] = [points[i - 1], points[i + 1]];
    const turn = Math.atan2(after[1] - before[1], after[0] - before[0]);
    const out = Math.sin(turn) * (points[i][0] - x) - Math.cos(turn) * (points[i][1] - y); // px from the middle of the gap to the sheet
    if (Math.abs(out) < letterSize * 0.56) continue;
    next = letterSize * 1.5;
    const letter = text[count++ % text.length];
    const on = letters * s2(lin(wound - 0.05, wound + 0.02, read * 1.06));
    if (on <= 0.01) continue;
    greek(ctx, letter, x, y, letterSize, { a: on, turn: out > 0 ? turn : turn + Math.PI });
  }
}

// ── letters ──
const round = (cx, cy, rx, ry, from = 0, to = TAU, count = 14) => Array.from({ length: count + 1 }, (_, i) => {
  const angle = mix(from, to, i / count);
  return [cx + rx * Math.cos(angle), cy + ry * Math.sin(angle)];
});
/** Strokes in a box 1 high, y down, x 0..1. The hand of a scribe: round E and S, open Ω. */
const LETTERS = {
  Α: [[[0.02, 1], [0.48, 0]], [[0.4, 0.05], [0.98, 1]], [[0.2, 0.66], [0.78, 0.62]]],
  Β: [[[0.12, 0], [0.12, 1]], [[0.12, 0.03], [0.62, 0.1], [0.62, 0.38], [0.14, 0.47], [0.74, 0.58], [0.7, 0.9], [0.12, 0.98]]],
  Γ: [[[0.15, 1], [0.15, 0.02], [0.86, 0.02]]],
  Δ: [[[0.48, 0], [0.02, 1], [0.98, 0.98], [0.44, 0.02]]],
  Ε: [round(0.58, 0.5, 0.5, 0.5, -0.9, -5.4), [[0.12, 0.5], [0.8, 0.48]]],
  Ζ: [[[0.08, 0.04], [0.88, 0.04], [0.08, 0.96], [0.94, 0.96]]],
  Η: [[[0.1, 0], [0.12, 1]], [[0.88, 0], [0.88, 1]], [[0.12, 0.48], [0.88, 0.46]]],
  Θ: [round(0.5, 0.5, 0.46, 0.5), [[0.1, 0.5], [0.9, 0.5]]],
  Ι: [[[0.5, 0], [0.5, 1]]],
  Κ: [[[0.14, 0], [0.14, 1]], [[0.86, 0.02], [0.18, 0.52], [0.9, 1]]],
  Λ: [[[0.04, 1], [0.5, 0]], [[0.4, 0.06], [0.98, 1]]],
  Μ: [[[0.02, 1], [0.2, 0.02], [0.5, 0.68], [0.8, 0.02], [0.98, 1]]],
  Ν: [[[0.12, 1], [0.12, 0.02], [0.88, 0.98], [0.88, 0]]],
  Ξ: [[[0.1, 0.03], [0.9, 0.03]], [[0.22, 0.5], [0.78, 0.5]], [[0.08, 0.97], [0.92, 0.97]]],
  Ο: [round(0.5, 0.54, 0.4, 0.42)],
  Π: [[[0, 0.03], [1, 0.03]], [[0.2, 0.03], [0.17, 1]], [[0.8, 0.03], [0.84, 1]]],
  Ρ: [[[0.16, 1], [0.16, 0]], [[0.16, 0.04], [0.74, 0.1], [0.74, 0.42], [0.16, 0.52]]],
  Σ: [round(0.6, 0.5, 0.52, 0.5, -0.8, -5.5)],
  Τ: [[[0.02, 0.03], [0.98, 0.03]], [[0.5, 0.03], [0.5, 1]]],
  Υ: [[[0.06, 0], [0.5, 0.52], [0.94, 0]], [[0.5, 0.5], [0.5, 1]]],
  Φ: [round(0.5, 0.5, 0.46, 0.28), [[0.5, -0.1], [0.5, 1.1]]],
  Χ: [[[0.06, 0], [0.94, 1]], [[0.92, 0], [0.08, 1]]],
  Ψ: [[[0.04, 0.05], [0.2, 0.56], [0.5, 0.64], [0.8, 0.56], [0.96, 0.05]], [[0.5, 0], [0.5, 1]]],
  Ω: [[[0.3, 0.06], [0.04, 0.4], [0.12, 0.88], [0.4, 0.92], [0.5, 0.5], [0.6, 0.92], [0.88, 0.88], [0.96, 0.4], [0.7, 0.06]]],
};
export const ALPHABET = Object.keys(LETTERS);

/** weight = stroke in heights · turn = radians · glow 0..1 golden shine round it, only worth it above 30 px */
export function greek(ctx, letter, x, y, h, { colour = GOLD.base, core = GOLD.light, weight = 0.15, a = 1, turn = 0, glow = 0 } = {}) {
  if (glow > 0) halo(ctx, x, y, h * 1.1, GOLD.base, 0.5 * glow * a, { grain: 0.2 });
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.translate(x, y);
  if (turn) ctx.rotate(turn);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const [wide, tone] of [[weight, colour], [weight * 0.45, core]]) {
    ctx.lineWidth = wide * h;
    ctx.strokeStyle = tone;
    ctx.beginPath();
    for (const points of LETTERS[letter]) trace(ctx, points.map(([px, py]) => [(px - 0.5) * h * 0.78, (py - 0.5) * h]), false);
    ctx.stroke();
  }
  ctx.restore();
}

/** Bits of charcoal on the ground between x − reach and x + reach. a = 0..1 how many have fallen, size = px of the largest, colour = the light on them */
export function crumbs(ctx, x, y, reach, { count = 26, a = 1, size = 7, colour = '#ffc88a', seed = 3 } = {}) {
  const random = prng(seed);
  for (let i = 0; i < count; i++) {
    const [across, down, big, turn] = [random() * 2 - 1, random(), random(), random() * 3];
    if (i / count > a) break;
    const r = size * mix(0.3, 1, big ** 2);
    const at = [x + reach * across * (0.35 + 0.65 * Math.abs(across)), y + down * reach * 0.06];
    form(ctx, circlePts(...at, r, 6, turn).map(([px, py], k) => [px, at[1] + (py - at[1]) * (0.55 + 0.1 * (k % 2))]), BLACK.base, orb(at[0] - r * 0.4, at[1] - r * 0.4, r, colour, 0.5));
  }
}
