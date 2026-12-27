// H.03 · very close to the wreath on the machine. The man behind it comes out, as large as we are, and ties his advice to the bow.
import {
  art, at, blob, canvas, circlePts, clamp, dress, form, H, halo, limb, lin, memo, mix, mixHex, orb, osc, P, personF, plate, rgba, s2, scaled, sh, spring, type, W,
} from '../../../../bausatz/index.mjs';
import { aim, hand, handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { hull } from '../../../../bausatz/hands-shape.mjs';
import { frontAt } from './front.mjs';
import { spin, turbine } from './machine.mjs';
import { farMachine, FOOT, glows, mirrored, SLOWING, YEAR, year, yearCamera } from './hook_year.mjs';
import { smooth, through, timesOf, zoomBetween } from './passage.mjs';
import { CAST } from './people.mjs';
import { hoop, ringLight, sector, yearRing, yearsInside } from './ring.mjs';
import { bow, giftTag, KNOT, snow, wreath, wreathPicture } from './winter.mjs';

const TURN = 2 * Math.PI;

// ── the machine. Units: 500 = the radius of the wreath that hangs round its turbine ──
const LIP = 600; // the edge of the housing
export const TURBINE = 414; // the blades end under the needles
const DEEP = 620; // so far the housing goes back

/** Where the camera stands: slowly round the machine and closer */
export function frontView(t, s) {
  const share = lin(s.a - 0.7, s.b + 0.6, t);
  return { x: mix(880, 838, share), y: mix(318, 334, share), r: mix(742, 806, s2(share)), yaw: mix(0.92, 0.68, share) };
}

/** How the turbine runs: it wakes up on “machines” and slows down again when it has become the grille of a car */
export function running(t, T) {
  const wake = T.G('these machines') + 0.1;
  const awake = s2(lin(wake, wake + 0.7, t)) * (1 - s2(lin(wake + 1, wake + 2.4, t)));
  return { turn: 0.25 * t + spin(t, wake, 11, 0.9) - spin(t, wake + 1, 9.5, 1.4), blur: mix(0.12, 0.85, awake), lit: mix(0.62, 1, awake), awake };
}

const HALF = 625; // the pictures of the front show everything from −HALF to HALF
/** The steel round the wreath: a flat ring with rivets, and a raised edge */
const lipPicture = () => art('front of the machine', 2 * HALF, 2 * HALF, (c) => {
  c.translate(HALF, HALF);
  form(c, hoop(0, 0, LIP, 320), '#0c3f59', orb(0, 0, 590, P.c3, 0.9, 0.7), sh(470, 440, 200, 180, P.c5, 0.75));
  form(c, hoop(0, 0, 566, 556), P.c5);
  form(c, hoop(0, 0, LIP, 566), '#0f546f', sh(400, 420, 60, 40, P.c5, 0.9), sh(-360, -480, 40, 20, P.c2, 0.6));
  form(c, hoop(0, 0, LIP, 594), P.c2, sh(420, 420, -40, -60, P.c4, 0.9), sh(-300, -520, 60, -40, P.c0, 0.9));
  for (let i = 0; i < 28; i++) {
    const angle = ((i + 0.5) / 28) * TURN;
    const [x, y] = [528 * Math.cos(angle), 528 * Math.sin(angle)];
    form(c, circlePts(x + 2.5, y + 3.5, 10.5, 24), 'rgba(3,16,30,.6)');
    form(c, circlePts(x, y, 9.5, 24), '#1a6f8c', sh(x + 9 * Math.cos(angle), y + 9 * Math.sin(angle), x - 6 * Math.cos(angle), y - 6 * Math.sin(angle), P.c5, 0.85), orb(x - 4 * Math.cos(angle) - 2, y - 4 * Math.sin(angle) - 3, 8, P.c0, 0.8));
  }
}, 1.7);
const frontPicture = () => art('front with its wreath', 2 * HALF, 2 * HALF, (c) => {
  c.drawImage(lipPicture(), 0, 0, 2 * HALF, 2 * HALF);
  c.drawImage(wreathPicture(), HALF - 540, HALF - 540, 1080, 1080);
}, 1.9);

/** The housing goes back from its front. Where we stand right before it, it is hidden. grown = how much of its size is already there */
function housing(ctx, to, grown = 1) {
  const ringAt = (back) => Array.from({ length: 72 }, (_, i) => to(grown * LIP * Math.cos((i / 72) * TURN), grown * LIP * Math.sin((i / 72) * TURN), back).slice(0, 2));
  const [near, far] = [ringAt(0), ringAt(DEEP)];
  const xs = far.map(([x]) => x);
  const [left, right] = [Math.min(...xs), Math.min(...near.map(([x]) => x)) + 240];
  form(ctx, hull([...near, ...far]), '#0a3148', sh(left, 0, mix(left, right, 0.9), 0, '#061b34', 0.95), sh(0, -160, 0, 260, '#1c6a8c', 0.5));
  for (const [back, wide] of [[130, 10], [390, 10]]) {
    const [one, two] = [ringAt(back), ringAt(back + wide)];
    form(ctx, (c) => {
      for (const [ring, way] of [[one, 1], [two, -1]]) {
        (way > 0 ? ring : ring.toReversed()).forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
        c.closePath();
      }
    }, rgba('#041a30', 0.75));
  }
}

/** The running turbine, painted flat and then laid onto the front */
function turbineInside(ctx, to, now, { half = 352, k = 1.7 } = {}) {
  const size = Math.round(2 * half * k);
  const [picture, c] = memo('turbine in the wreath', () => canvas(size, size));
  c.save();
  c.clearRect(0, 0, size, size);
  scaled(c, size / 2, size / 2, k, (q) => turbine(q, 0, 0, TURBINE, { ...now, glow: 0 }));
  c.restore();
  to.lay(ctx, picture, half);
}

/** Everything that belongs to the machine, without the bow */
function machineFront(ctx, to, now) {
  housing(ctx, to);
  turbineInside(ctx, to, now);
  to.lay(ctx, frontPicture(), HALF);
}

// ── the air: night, and to the right the light that comes out of the machine ──
const air = () => memo('air at the wreath', () => plate(W + 200, H + 200, (x, y) => {
  const [dx, dy] = [(x - 100 - 1560) / 760, (y - 100 - 470) / 640];
  return 0.12 + 0.12 * (y / H) + 0.7 * Math.exp(-((dx * dx + dy * dy) ** 0.85));
}, [[0, P.ink], [0.22, P.night], [0.5, '#22318f'], [0.78, '#4f5ccb'], [1, '#8f97f2']], { grain: 0.3, seed: 41 }));

// ── the man behind the machine ──
const CLARK = dress(CAST.clark.coat, ['#c98f69', '#d8fbff', '#6a4650'], { hair: CAST.clark.hair });
const KNIT = dress(['#1b2560', '#8fb8ff', '#0c1138'], CLARK.skin); // his cap and what looks out of his sleeves
const SCARF = ['#c9d4f6', '#ffffff', '#6c78b8'];

/** What he does, and when. All moments hang on the voice. */
function moments(s) {
  const out = s.w('from one');
  const tied = s.w('these machines') + 0.02;
  return { out, tied, away: tied + 0.34 };
}
/** come 0 = behind the machine … 1 = beside it · reach 0..1 = with the tag at the bow · alone 0..1 = his second hand has let go of the ribbon · free 0..1 = both hands are off again */
function clarkAt(t, s) {
  const { out, tied, away } = moments(s);
  return {
    come: s2(lin(out - 0.4, out + 0.62, t)), reach: s2(lin(out + 0.5, tied - 0.22, t)), alone: s2(lin(out + 0.4, out + 0.86, t)),
    pull: Math.sin(Math.PI * lin(tied - 0.16, tied + 0.14, t)), free: s2(lin(away - 0.06, away + 0.34, t)), tied,
  };
}

/** A knitted cap in units of the head, for a head that looks to the left */
function cap(c) {
  form(c, (q) => blob(q, [[-59, -30], [-60, -66], [-38, -102], [2, -116], [42, -102], [63, -62], [64, -16]]), KNIT.coat[0], sh(70, -40, 0, -70, KNIT.coat[2], 0.8), sh(-66, -80, -26, -70, KNIT.coat[1], 0.85));
  for (const x of [-34, -12, 11, 34, 52]) form(c, limb([[x * 0.35, -114], [x * 0.95, -84], [x * 1.12, -38]], [1, 1.7, 1.7]), rgba(KNIT.coat[2], 0.6));
  form(c, (q) => blob(q, [[-66, -46], [-60, -54], [2, -44], [62, -32], [72, -22], [69, 6], [62, 11], [4, -8], [-58, -20], [-67, -28]]), '#2a3888', sh(74, 0, 10, -20, KNIT.coat[2], 0.8), sh(-70, -44, -34, -34, KNIT.coat[1], 0.95));
}
/** The scarf round his neck and its end on his chest. Units of the body, origin at his feet */
function scarf(c, t) {
  const [base, lit, dark] = SCARF;
  const wave = (late) => Math.sin(t * 2.1 - late);
  const middle = [[34, -790], [40 + 2 * wave(0.4), -724], [36 + 5 * wave(1.1), -650], [40 + 9 * wave(1.9), -580]];
  const side = (way) => middle.map(([x, y], i) => [x + way * [24, 28, 29, 27][i], y]);
  const [left, right] = [side(-1), side(1)];
  const across = (share, wide, more = 0) => { // a stripe across the hanging end
    const at = (line, down) => [mix(line[2][0], line[3][0], down), mix(line[2][1], line[3][1], down)];
    return [at(left, share), at(right, share), at(right, share + wide), at(left, share + wide)].map(([x, y]) => [x, y + more]);
  };
  for (let i = 0; i < 8; i++) { // the fringe
    const [x, y] = [mix(left[3][0] + 4, right[3][0] - 4, i / 7), mix(left[3][1], right[3][1], i / 7)];
    form(c, limb([[x, y - 4], [x + 2 * wave(2.2 + i * 0.2), y + 14], [x + 5 * wave(2.5 + i * 0.2), y + 28]], [2.6, 2.4, 1.4]), mixHex(base, dark, i / 9));
  }
  form(c, (q) => blob(q, [[...left[0], 1], left[1], left[2], [...left[3], 1], [...right[3], 1], right[2], right[1], [...right[0], 1]]), base, sh(82, -650, 34, -650, dark, 0.85), sh(4, -650, 34, -650, lit, 0.6));
  for (const share of [0.12, 0.34, 0.74]) form(c, across(share, 0.12), rgba('#3b57b8', 0.85));
  form(c, (q) => blob(q, [[-90, -806], [-74, -842], [-30, -856], [38, -852], [86, -830], [100, -798], [88, -768], [32, -750], [-42, -754], [-86, -776]]), base,
    sh(108, -780, 20, -800, dark, 0.85), sh(0, -742, 0, -792, dark, 0.7), sh(-98, -810, -40, -804, lit, 0.95));
  form(c, limb([[-76, -808], [-10, -786], [64, -798]], [2, 4.5, 2]), rgba(dark, 0.7));
  form(c, limb([[-60, -832], [-6, -816], [58, -826]], [1, 3, 1]), rgba(dark, 0.5));
}

const toLight = [-0.86, -0.51]; // the machine lights him from the left, a little from above
/** One half of a sleeve: lit along the side that looks at the machine, dark along the other */
function sleeveHalf(c, from, to, thick, thin) {
  const [coat, lit, dark] = CLARK.coat;
  const long = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
  const across = [-(to[1] - from[1]) / long, (to[0] - from[0]) / long];
  const way = Math.sign(across[0] * toLight[0] + across[1] * toLight[1]) || 1;
  const middle = [mix(from[0], to[0], 0.5), mix(from[1], to[1], 0.5)];
  const at = (share) => [middle[0] + across[0] * way * thick * share, middle[1] + across[1] * way * thick * share];
  form(c, limb([from, to], [thick, thin]), coat, sh(...at(-1), ...at(0.25), dark, 0.9), sh(...at(1.06), ...at(0.3), lit, 0.9));
}
/** His arm: from the shoulder over the elbow to the hand. What he has between his fingers lies exactly at `grip` */
function arm(c, shoulder, elbow, grip, k, { side, yaw, pose, t }) {
  const size = 158 * k;
  const way = Math.atan2(elbow[1] - grip[1], elbow[0] - grip[0]);
  const held = { pose, side, yaw, roll: (way / Math.PI) * 180 - 90 };
  const palm = aim(grip, 'grip', size, held);
  const { wrist } = handAt(...palm, size, held);
  const cuff = [mix(wrist[0], elbow[0], 0.2), mix(wrist[1], elbow[1], 0.2)];
  sleeveHalf(c, shoulder, elbow, 66 * k, 58 * k);
  hand(c, ...palm, size, { ...held, look: { ...KNIT, skin: CLARK.skin }, elbow, t, sleeve: 18, l: 1, r: 0.1, shade: 0.8 });
  sleeveHalf(c, elbow, cuff, 58 * k, 46 * k);
}

/** Where he is on the screen: his feet, his height, how far he leans, and where a place of his body lies */
function clarkFrame(t, s, to) {
  const { come, reach, free } = clarkAt(t, s);
  const [edgeX, edgeY, near] = to(LIP, 0);
  const k = near / 1.18; // 1 = as large as he was drawn
  const h = 1250 * k;
  const lean = mix(mix(0.4, 0.03, come), -0.07, reach) + 0.05 * free; // his head comes first, later he bends towards the bow
  const [x, y] = [edgeX + mix(-640, 250, come) * k - 40 * reach * k + 22 * free * k, edgeY + 1120 * k]; // the feet, far below the picture
  const pivot = 420 * k;
  const on = (bx, by) => {
    const [px, py] = [(bx * h) / 1000, (by * h) / 1000 + pivot];
    return [x + px * Math.cos(lean) - py * Math.sin(lean), y - pivot + px * Math.sin(lean) + py * Math.cos(lean)];
  };
  return { x, y, h, k, lean, pivot, on };
}
function clarkBody(ctx, t, s, frame) {
  const { x, y, h, lean, pivot } = frame;
  const { reach, free } = clarkAt(t, s);
  scaled(ctx, x, y - pivot, h / 1000, (c) => {
    c.translate(0, (pivot * 1000) / h);
    personF(c, 0, 0, 1000, { t, turn: -0.86, nod: mix(-0.1, -0.5, reach) + 0.4 * free, arms: 'none', look: CLARK, l: 1, r: 0.15, shade: 0.75 });
    scarf(c, t);
    c.save();
    c.translate(-0.86 * 6, -922);
    cap(c);
    c.restore();
  }, lean);
}

/** The place where he holds the ribbon, and how the tag hangs from it */
function gripAt(t, s, to, frame) {
  const { come, reach } = clarkAt(t, s);
  const [knotX, knotY, near] = to(...KNOT);
  const chest = frame.on(mix(-120, -14, come), -726); // he carries the tag close to himself until he is out
  return { x: mix(chest[0], knotX, reach), y: mix(chest[1], knotY + 10 * near, reach) - 30 * Math.sin(Math.PI * reach) * near };
}
const TAG = 268; // units of the front
/** The ribbon of the tag is a loop. In his fingers it is narrow, at the bow so wide that it goes round the knot. ends = its two upper corners, held = where he has it between his fingers */
function loopAt(t, s, to, frame) {
  const { reach, pull } = clarkAt(t, s);
  const near = to(...KNOT)[2];
  const { x, y } = gripAt(t, s, to, frame);
  const opens = s2(lin(0.45, 1, reach));
  const [wide, top] = [mix(7, 34, opens) * near, y - 6 * near];
  const right = [x + wide + 10 * near * pull, top + 13 * near * pull]; // he pulls it tight
  return { x, y, near, opens, ends: [[x - wide, top], right], held: [mix(x - wide, right[0], opens), right[1]] };
}
function tagHangs(ctx, t, s, to, frame) {
  const { tied, come, reach } = clarkAt(t, s);
  if (come < 0.36) return; // still behind the machine
  const { x, y, near, opens, ends } = loopAt(t, s, to, frame);
  const before = gripAt(t - 0.13, s, to, clarkFrame(t - 0.13, s, to));
  const since = Math.max(0, t - tied);
  const swing = clamp((x - before.x) / 330, -0.24, 0.24) + 0.13 * Math.exp(-2 * since) * Math.sin(5.6 * since) + osc(t, 0.012, 1, 2.2);
  const long = mix(42, 58, reach) * near; // he holds it short while he carries it
  const hole = [x - long * Math.sin(swing), y + long * Math.cos(swing)];
  const thick = 2.4 * near;
  for (const end of ends) form(ctx, limb([end, [(mix(x, end[0], 0.59) + hole[0]) / 2, (y + hole[1]) / 2 - 4 * near], [hole[0], hole[1] + 6 * near]], [thick, thick, thick]), P.g2);
  if (opens < 0.98) form(ctx, limb([ends[0], [x, ends[0][1] - 5 * near], ends[1]], [thick, thick * (1 - opens), thick]), P.g2); // its upper end, until it is behind the knot
  giftTag(ctx, ...hole, TAG * near, swing, (q) => {
    type(q, 'GET SOME', 0, 104, { size: 62, align: 'center', color: '#1b1c4e' });
    type(q, 'SLEEP', 0, 162, { size: 62, align: 'center', color: '#1b1c4e' });
  });
}
/** Both hands bring the tag, one of them hangs it onto the bow. Afterwards they lie on each other before him */
function clarkArms(ctx, t, s, to, frame) {
  const { reach, alone, free } = clarkAt(t, s);
  const { k, on } = frame;
  const { held, near } = loopAt(t, s, to, frame);
  // off 0..1 = this hand has let go · rests = where it goes then · bent = the elbow beside his body · out 0..1 = the elbow has followed the hand to the bow
  for (const { side, holds, off, rests, bent, out, yaw } of [
    { side: 1, holds: [held[0] + 9 * near, held[1] + 3 * near], off: alone, rests: on(6, -572), bent: on(158, -588), out: 0, yaw: 160 },
    { side: -1, holds: held, off: free, rests: on(-22, -548), bent: on(-168, -592), out: reach * (1 - free), yaw: 96 },
  ]) {
    const shoulder = on(side * 98, -752);
    const grip = [mix(holds[0], rests[0], off), mix(holds[1], rests[1], off)];
    const stretched = [mix(shoulder[0], grip[0], 0.46), mix(shoulder[1], grip[1], 0.46) + 104 * k];
    arm(ctx, shoulder, [mix(bent[0], stretched[0], out), mix(bent[1], stretched[1], out)], grip, k, { side: side > 0 ? 'left' : 'right', yaw, pose: mixPose(POSE.pinch, POSE.relaxed, off), t: t + 3 * side });
  }
}

// ── you, close in front of us ──
const COLD = ['#e39c25', '#f2ffe6', '#7d4014']; // the raincoat in the light of the machine
function youWatch(ctx, t, { x, y, h, come = 1, turn = 0.35 }) {
  const look = come < 1 ? { ...CAST.you, coat: CAST.you.coat.map((colour, i) => mixHex(colour, COLD[i], come)) } : { ...CAST.you, coat: COLD };
  personF(ctx, x, y, h, { t, back: 1, look, l: mix(1, 0.15, come), r: 1, nod: mix(0.5, 0.25, come), turn, away: mix(1, 0.86, come), shade: 0.8 });
}
const YOU = { x: 292, y: 2030, h: 1500 };

/** The picture. out = how many times larger than at rest the machine is, for the way into it: what stands before it leaves the frame faster */
export function atTheWreath(ctx, t, s, { view = frontView(t, s), haze = 1 } = {}) {
  const seen = frontView(t, s);
  const ratio = view.r / seen.r;
  const closer = (power, draw) => (ratio === 1 ? draw(ctx) : through(ctx, seen, { ...view, r: seen.r * ratio ** power }, draw));
  const to = frontAt(view);
  const rest = frontAt(seen);
  const now = running(t, s.T);
  const frame = clarkFrame(t, s, rest);
  const { come, reach } = clarkAt(t, s);
  const inFront = reach > 0;
  ctx.drawImage(air(), -100, -100);
  if (come > 0) {
    closer(1.15, (c) => {
      clarkBody(c, t, s, frame);
      if (!inFront) {
        clarkArms(c, t, s, rest, frame);
        tagHangs(c, t, s, rest, frame);
      }
    });
  }
  machineFront(ctx, to, now);
  const [hubX, hubY, near] = to(0, 0);
  halo(ctx, hubX, hubY, 640 * near, P.c1, haze * mix(0.24, 0.62, now.awake));
  const opened = spring(t - s.w('Christmas') + 0.04, 1.6, 5.5);
  if (opened > 0) bow(ctx, ...to(...KNOT).slice(0, 2), 118 * to(...KNOT)[2] * opened * (1 + 0.07 * clarkAt(t, s).pull), { sway: osc(t, 0.5, 0, 1.6) });
  if (inFront) {
    closer(1.15, (c) => {
      clarkArms(c, t, s, rest, frame);
    });
    tagHangs(ctx, t, s, to, frame);
  }
  snow(ctx, t, { wind: -30, gust: -spin(t, s.w('machines'), 190, 0.6), near: false, a: 0.8 });
  closer(1.9, (c) => youWatch(c, t, { ...YOU, turn: 0.2 + 0.25 * s2(lin(9.8, 10.5, t)) }));
  snow(ctx, t * 1.25, { seed: 4, count: 46, wind: -50 });
}

// ── the way here ──
const FLAT = 1.5; // px per unit of the canvas on which the front is painted while it changes
/**
 * What becomes of the ring, painted flat: the machine comes through its middle and covers the ten years, needles grow over the gold from January to December.
 * machine = { x, y, r } in units of the front, green = how far round the year the needles are, body = how much of the steel has come out from behind
 */
function changing(t, s, { machine, green, body }) {
  const [picture, c] = memo('ring that becomes a machine', () => canvas(2 * HALF * FLAT, 2 * HALF * FLAT));
  c.save();
  c.clearRect(0, 0, picture.width, picture.height);
  scaled(c, HALF * FLAT, HALF * FLAT, FLAT, (q) => {
    if (body > 0) { // not where it would show between the years
      const size = mix(0.8, 1, body);
      q.save();
      q.beginPath();
      q.rect(-HALF, -HALF, 2 * HALF, 2 * HALF);
      q.arc(0, 0, 430, 0, TURN, true);
      q.clip();
      q.drawImage(lipPicture(), -HALF * size, -HALF * size, 2 * HALF * size, 2 * HALF * size);
      q.restore();
    }
    const inFront = machine.r > 262; // up to here it fits into the hole
    if (!inFront) turbine(q, machine.x, machine.y, machine.r, { ...machine, glow: 0 });
    yearsInside(q, 10, (i) => glows(i, t, s));
    if (green < 1) {
      q.save();
      sector(q, green, 1);
      yearRing(q, 0, 0, 500, { glow: 0 });
      q.restore();
    }
    if (inFront) turbine(q, machine.x, machine.y, machine.r, { ...machine, glow: 0 });
    if (green > 0) wreath(q, 0, 0, 500, { to: green, withBow: 0 });
  });
  c.restore();
  return picture;
}

/** We walk up to the ring and look up at it. Needles grow round the year, and the machine that stood at the horizon comes through its middle. */
export const ringToWreath = {
  k: 'fn', lead: 0.55, dur: SLOWING,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u > 0.985) return after(ctx);
    const next = timesOf(s, 'H.03', 'H.04');
    const { x: left, y: up, z } = yearCamera(t, s); // where the camera of the ring picture stands right now
    const inYear = (x, y, depth = 1) => {
      const zoom = 1 + (z - 1) * (0.35 + 0.65 * depth);
      return [W / 2 + zoom * (x - W / 2 - left * depth), H / 2 + zoom * (y - H / 2 - up * depth), zoom];
    };
    const [ringX, ringY, ringZoom] = inYear(YEAR.x, YEAR.y);
    const ring = { x: ringX, y: ringY, r: YEAR.r * ringZoom };
    const end = frontView(t, next);
    const now = zoomBetween(ring, end, s2(u));
    const view = { ...now, yaw: end.yaw * smooth(0.12, 1, u) };
    const to = frontAt(view);
    // the plain sinks below us
    const far = { x: mix(ring.x, now.x, 0.7), y: mix(ring.y, now.y, 0.7) + 640 * smooth(0.02, 0.9, u), r: ring.r * (now.r / ring.r) ** 0.6 };
    through(ctx, ring, far, (c) => year(c, t, s, { withRing: false, withYou: false, withMachine: false, mirror: 1 - s2(lin(0, 0.24, u)), gone: s2(lin(0, 0.34, u)) }));
    const night = smooth(0.2, 0.86, u);
    if (night > 0) {
      ctx.save();
      ctx.globalAlpha *= night;
      ctx.drawImage(air(), -100, -100);
      ctx.restore();
    }
    const [green, body, nearer] = [s2(lin(0.1, 0.72, u)), s2(lin(0.3, 0.84, u)), s2(lin(0, 0.94, u))];
    // the machine: from its place at the horizon into the middle of the ring
    const machine = farMachine(t, s);
    const unit = 500 / view.r;
    const [farX, farY, farZoom] = inYear(machine.x, machine.y, 0.5);
    const rest = running(t, s.T);
    const size = unit * Math.exp(mix(Math.log(machine.r * farZoom), Math.log((TURBINE * view.r) / 500), nearer));
    const off = (1 - nearer) * unit;
    const inRing = { x: (farX - ring.x) * off, y: (farY - ring.y) * off, r: size, turn: machine.turn, blur: mix(0.4, rest.blur, nearer), lit: mix(machine.lit, rest.lit, nearer) };
    ctx.save();
    ctx.translate(view.x, view.y);
    ctx.scale(Math.cos(view.yaw), 1);
    ringLight(ctx, 0, 0, view.r, 0.86 * (1 - green));
    ctx.restore();
    if (body > 0) {
      ctx.save(); // only what looks out from behind the front
      ctx.beginPath();
      ctx.rect(-200, -200, W + 400, H + 400);
      Array.from({ length: 72 }, (_, i) => to(430 * Math.cos((i / 72) * TURN), -430 * Math.sin((i / 72) * TURN))).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.clip('evenodd');
      housing(ctx, to, mix(0.8, 1, body));
      ctx.restore();
    }
    const [hubX, hubY, near] = to(inRing.x, inRing.y);
    const glare = 1 - s2(lin(0, 0.6, u)); // the light it had in the distance
    halo(ctx, hubX, hubY, 150 * farZoom, P.c2, 0.85 * glare);
    halo(ctx, hubX, hubY, 1.75 * machine.r * farZoom, P.c2, 0.66 * glare);
    to.lay(ctx, changing(t, s, { machine: inRing, green, body }), HALF);
    halo(ctx, hubX, hubY, 640 * near, P.c1, 0.24 * nearer);
    snow(ctx, t, { wind: -30, near: false, a: 0.8 * s2(lin(0, 0.5, u)) });
    const come = s2(u);
    const foot = [...inYear(FOOT.x, FOOT.y).slice(0, 2), FOOT.h * z];
    const h = Math.exp(mix(Math.log(foot[2]), Math.log(YOU.h), come));
    const share = (h - foot[2]) / (YOU.h - foot[2]);
    const [x, y] = [mix(foot[0], YOU.x, share), mix(foot[1], YOU.y, share)];
    mirrored(ctx, t, x, y, h, 1 - lin(0, 0.22, u));
    youWatch(ctx, t, { x, y, h, come, turn: 0.2 * come });
    snow(ctx, t * 1.25, { seed: 4, count: 46, wind: -50, a: 0.9 * s2(lin(0, 0.4, u)) });
  },
};
