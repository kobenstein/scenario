// 4.01 and 4.02 · Lost in the evening garden. It starts with one straight line, the upper edges of all hedges at the height of the lens, as straight as the empty line on the sign before the break.
// Then we rise, and the line unfolds into curves that make no sense. We sink in behind you, you stand at a dead end, and over the edge somebody very politely hands you a bouquet.
import { art, at, blob, clamp, form, glide, H, limb, lin, mix, personF, prng, rgba, s2, scaled, sh, spring, W } from '../../../../bausatz/index.mjs';
import { POSE, mixPose } from '../../../../bausatz/hands.mjs';
import { joint } from '../../../../bausatz/person-parts.mjs';
import { eye } from './eye.mjs';
import { CAST } from './people.mjs';
import { CLARK, scarf } from './s1_teile.mjs';
import { fullArm, gripAround } from './s3_teile.mjs';
import { bouquet, filmInTheBlossom, inHeart } from './s4_bouquet.mjs';
import { EVENING, garden, HIGH } from './s4_garden.mjs';

const YOU = 1.75; // metres
const END = 7.45; // the wall you cannot get past
const CLARK_AT = { x: -0.74, foot: 1.86, z: 7.95, high: 2.4 }; // he stands on something behind the hedge, we never see what
const FLOWERS = 0.0019; // metres per unit of the bouquet

export function lostPlan(s) {
  const politely = s.w('politely');
  const jack = s.r('4.02');
  return { from: s.T.MR(3), insult: s.w('insult'), jack, politely, clip: s.r('4.03'), grip: jack - 0.9, rise: jack - 0.66, lift: jack - 0.36, over: jack + 0.16, low: jack + 0.76, free: politely - 0.44, caught: politely - 0.05, hat: politely + 0.02 };
}

/** The camera only ever looks straight ahead and shifts its picture. The last part of the way is easier to say as: the far wall is `s` px per metre large and its upper edge lies at `top`. */
const atWall = (x, h, away, s, top) => [x, h, END - away, top + (HIGH - h) * s, Math.log(s * away)];
export function lostCamera(t, p) {
  const [x, h, z, cy, f] = glide(t, [
    [p.from - 0.5, [-0.2, 3.4, -12.95, 757, Math.log(1500)]],
    [p.from, [-0.08, 3.425, -12.8, 757, Math.log(1500)]],
    [p.from + 1.15, [0.35, 5.35, -12.5, 470, Math.log(1400)]],
    [p.from + 2.0, [0.25, 5.1, -8.4, 470, Math.log(1260)]],
    [p.from + 2.85, [0.05, 2.75, -5.7, 560, Math.log(1150)]],
    [p.from + 3.75, atWall(0, 1.62, 12.3, 92, 520)],
    [p.jack - 1.05, atWall(-0.05, 1.55, 11.4, 105, 506)],
    [p.jack + 0.1, atWall(-0.2, 1.6, 6.4, 296, 424)],
    [p.politely + 0.1, atWall(-0.1, 1.62, 6.1, 326, 352)], // lower, so that we see your arms
    [p.politely + 0.4, atWall(-0.09, 1.62, 6, 344, 340)],
    [p.clip - 0.28, atWall(0.2, 1.7, 4.6, 660, 378)],
    [p.clip + 0.7, atWall(0.21, 1.7, 4.4, 730, 380)],
  ]);
  return eye({ at: [x, h, z], cy, f: Math.exp(f), near: 0.05 });
}

// ── you ──
const walk = (t, p) => glide(t, [[p.from - 0.4, -0.2], [p.from + 3.1, 5.3], [p.from + 3.75, 5.95]]);
/** How you hold your head at the dead end: [turn, nod] */
const lookRound = (t, p) => glide(t, [[p.from + 3.7, [0, 0]], [p.from + 4.05, [-0.85, 0.1]], [p.from + 4.3, [-0.85, 0.1]], [p.from + 4.7, [0.8, 0.25]], [p.grip - 0.05, [0.7, 0.35]], [p.grip + 0.35, [-0.35, 0.9]], [p.free, [0.12, 0.9]]]);
function you(ctx, see, t, p) {
  const z = walk(t, p);
  const speed = (walk(t + 0.04, p) - walk(t - 0.04, p)) / 0.08;
  const [x, y, k] = see([0.14 * s2(lin(p.jack, p.free, t)), 0, z]);
  const [turn, nod] = lookRound(t, p);
  const up = s2(lin(p.low - 0.45, p.free - 0.05, t));
  const tall = YOU * k * (1 + 0.05 * up); // on tiptoe
  const size = tall / 1000;
  const reach = up > 0.01;
  if (reach) { // both arms go up with bent elbows, the hands open towards the flowers. Then they close round the stems, one above the other, and the arms give way under the weight
    const flower = flowersAt(t, p);
    const [bx, by, bk] = see(flower.at);
    const unit = FLOWERS * bk;
    const held = s2(lin(p.caught - 0.13, p.caught + 0.05, t));
    for (const side of [-1, 1]) { // the left hand holds the ends of the stems, the right one above it
      const down = side > 0 ? 82 : 178;
      const stem = [bx - Math.sin(flower.turn) * unit * down, by + unit * down * Math.cos(flower.turn)];
      const wait = [x + size * (20 + side * (150 + 5 * Math.sin(2.6 * t + side))), y - size * (1048 + 12 * Math.sin(3 * t + side))];
      const [lowX, lowY] = [mix(mix(134, 238, up), 0, up) * side, mix(-466, -690, up)]; // on their way up the hands swing out to the sides
      const swing = [x + size * lowX, y + size * lowY];
      const goal = [mix(mix(swing[0], wait[0], up), stem[0], held), mix(mix(swing[1], wait[1], up), stem[1], held)];
      const palm = [(goal[0] - x) / size, (goal[1] - y) / size];
      const shoulder = [side * 92, -748];
      const bent = joint(shoulder, [palm[0] + side * 4, palm[1] + 50], 178, 146, -side); // a raised arm has its elbow outside
      const hangs = [side * mix(138, 236, up), mix(-606, -700, up)];
      const elbow = bent.map((value, i) => mix(hangs[i], value, s2(lin(0.45, 0.9, up))));
      const name = side < 0 ? 'left' : 'right';
      const round = gripAround(name, -Math.PI / 2 - side * 0.6, Math.PI / 2 + flower.turn, { pose: POSE.mic, pitch: -20, name: 'mic' });
      const how = { ...round, pose: mixPose(POSE.reach, POSE.mic, held), roll: mix(side * 10, round.roll, held), yaw: mix(180, round.yaw, held), t };
      scaled(ctx, x, y, size, (c) => fullArm(c, CAST.you, shoulder, palm, how, { elbow, sun: [-0.8, -0.5], shine: 0.9, rim: 0.15, shade: 0.7, size: 126 }));
    }
  }
  if (y - 1.1 * tall < H) personF(ctx, x, y, tall, {
    t, ph: (z + 0.2) / (0.6 * YOU), amp: clamp(speed / 1.1), back: 1, look: CAST.you, arms: reach ? 'none' : 'down', turn, nod, away: 1 - 0.55 * Math.abs(turn), l: 1, r: 0.25, shade: 0.7,
  });
}

// ── what comes over the edge ──
/** Where the bouquet is bound together: at = its place in the world, turn = how it leans, front = it has come over the hedge */
export function flowersAt(t, p) {
  const [x, y, z, turn] = glide(t, [[p.lift, [0.46, 2.75, 7.85, 0.7]], [p.over - 0.06, [0.3, 3.92, 7.75, 0.5]], [p.over + 0.12, [0.28, 3.86, 7.4, 0.47]], [p.low, [0.15, 3.03, 7.15, 0.4]], [p.free, [0.15, 3.01, 7.1, 0.42]]]);
  const drop = Math.min(0.64, 4.905 * Math.max(0, t - p.free) ** 2);
  const yours = s2(lin(p.caught + 0.2, p.caught + 1.05, t));
  const settle = t > p.caught ? -0.13 * (1 - spring(t - p.caught, 1.6, 6)) * lin(0, 0.05, t - p.caught) : 0;
  return { at: [x + 0.03 * yours, y - drop + settle - 0.2 * yours, z - 0.45 * s2(lin(p.free, p.caught + 0.5, t))], turn: turn - 0.32 * yours + 0.012 * Math.sin(1.9 * t), front: t >= p.over }; // then you draw it down to you
}
const drawFlowers = (ctx, see, t, p) => {
  const { at: place, turn } = flowersAt(t, p);
  const [x, y, k] = see(place);
  bouquet(ctx, x, y, FLOWERS * k, { t, turn });
};
/** The large blossom on the screen, for the real film that opens in it */
export const blossomAt = (t, p) => {
  const { at: place, turn } = flowersAt(t, p);
  const [x, y, k] = lostCamera(t, p)(place);
  return inHeart(x, y, FLOWERS * k, turn);
};

/** His knitted cap from the front, in units of the head */
export function capInFront(c, turn) {
  const [base, lit, dark] = ['#1b2560', '#8fb8ff', '#0c1138'];
  const m = 8 * turn;
  form(c, (q) => blob(q, [[-61, -34], [-61, -68], [-39, -103], [m * 0.4, -117], [39, -103], [61, -68], [61, -34]]), base, sh(-68, -80, -20, -62, lit, 0.9), sh(66, -40, 6, -66, dark, 0.85));
  for (const x of [-44, -22, 0, 22, 44]) form(c, limb([[x * 0.35 + m * 0.4, -115], [x * 0.95 + m * 0.7, -84], [x * 1.12 + m, -40]], [1, 1.7, 1.7]), rgba(dark, 0.6));
  form(c, (q) => blob(q, [[-67, -48], [-59, -58], [m, -51], [59, -58], [67, -48], [66, -24], [57, -16], [m, -9], [-57, -16], [-66, -24]]), '#2a3888', sh(0, -4, 0, -34, dark, 0.6), sh(-72, -40, -26, -34, lit, 0.95), sh(74, -30, 26, -36, dark, 0.7));
}
/** Head and shoulders of Jack Clark, he looks down to you */
function clarkPose(t, p) {
  const up = Math.min(1.06, at(t, p.rise, 0.52, (u) => 1 + 1.9 * (u - 1) ** 3 + 0.9 * (u - 1) ** 2));
  const bow = s2(lin(p.hat, p.hat + 0.26, t)) * (1 - s2(lin(p.hat + 0.7, p.hat + 1, t)));
  const reach = s2(lin(p.over, p.low, t)) * (1 - s2(lin(p.free + 0.02, p.free + 0.3, t)));
  return { up, bow, reach, turn: glide(t, [[p.rise, 0], [p.lift + 0.2, 0.7], [p.over + 0.1, 0.55], [p.low, 0.45], [p.hat, 0.35]]), nod: mix(0.1, -0.5, s2(lin(p.over, p.low, t))) - 0.4 * bow, foot: CLARK_AT.foot - 1 * (1 - up) - 0.13 * reach - 0.09 * bow };
}
const bodyOf = (see, pose) => { const [x, y, k] = see([CLARK_AT.x + 0.05 * pose.reach, pose.foot, CLARK_AT.z]); return { x, y, size: (CLARK_AT.high * k) / 1000 }; };
const doffed = (t, p) => s2(lin(p.hat + 0.04, p.hat + 0.3, t)) * (1 - s2(lin(p.hat + 0.72, p.hat + 1, t)));
function clark(ctx, see, t, p) {
  const pose = clarkPose(t, p);
  if (pose.up <= 0) return;
  const { x, y, size } = bodyOf(see, pose);
  const doff = doffed(t, p);
  personF(ctx, x, y, 1000 * size, { t, look: CLARK, arms: 'none', turn: pose.turn, nod: pose.nod, lean: 18 * pose.reach, l: 1, r: 0.12, shade: 0.75 });
  scaled(ctx, x, y, size, (c) => {
    c.translate(18 * pose.reach, 0);
    scarf(c, t, { way: 0, l: 1, r: 0.2 });
    c.translate(pose.turn * 6 - 4 * doff, -922 - 1.6 * Math.sin(1.85 * t) - 52 * doff - 6 * pose.nod);
    c.rotate(-0.2 * doff);
    capInFront(c, pose.turn);
  });
}
/** His left arm (on our right) with the bouquet, later at his cap. flowers() draws the bouquet between the parts of the hand, null = it is no longer his */
function givingArm(ctx, see, t, p, flowers) {
  const pose = clarkPose(t, p);
  const { x, y, size } = bodyOf(see, pose);
  const { at: place, turn } = flowersAt(Math.min(t, p.free), p);
  const [bx, by, bk] = see(place);
  const unit = FLOWERS * bk;
  const fist = [(bx - Math.sin(turn) * 66 * unit - x) / size, (by + 66 * unit * Math.cos(turn) - y) / size];
  const go = s2(lin(p.free + 0.05, p.hat + 0.05, t));
  const doff = doffed(t, p);
  const brim = [18 * pose.reach + pose.turn * 6 + 58 - 6 * doff, -922 - 62 - 54 * doff - 6 * pose.nod];
  const palm = [mix(fist[0], brim[0], go) + 60 * Math.sin(Math.PI * go), mix(fist[1], brim[1], go)];
  const shoulder = [96 + 18 * pose.reach, -768];
  const way = Math.atan2(palm[1] - shoulder[1], palm[0] - shoulder[0] - 60);
  const grip = gripAround('left', way, Math.PI / 2 + turn, { pitch: -40 });
  const hatHand = { yaw: 160, pitch: 10, roll: -70 };
  const how = { side: 'left', pose: mixPose(mixPose(POSE.grip, POSE.spread, at(t, p.free - 0.03, 0.12)), POSE.pinch3, go), yaw: mix(grip.yaw, hatHand.yaw, go), pitch: mix(grip.pitch, hatHand.pitch, go), roll: mix(grip.roll, hatHand.roll, go), t };
  const arm = { bend: -1, sun: [-0.85, -0.45], shine: 0.95, rim: 0.1, shade: 0.75 };
  scaled(ctx, x, y, size, (c) => fullArm(c, CLARK, shoulder, palm, flowers ? { ...how, only: 'behind' } : how, arm));
  if (!flowers) return;
  flowers();
  scaled(ctx, x, y, size, (c) => fullArm(c, CLARK, shoulder, palm, how, { ...arm, part: 'front' }));
}
/** His right hand holds on to the upper edge of the hedge */
function holdingOn(ctx, see, t, p) {
  const on = at(t, p.grip, 0.2);
  if (on <= 0) return;
  const pose = clarkPose(t, p);
  const { x, y, size } = bodyOf(see, { ...pose, foot: Math.max(pose.foot, CLARK_AT.foot - 0.5) });
  const [hx, hy] = see([-1.2, HIGH - 0.05, END + 0.02]);
  if (hx < -150 * size && x - 96 * size < -120 * size) return; // it has left the picture
  const palm = [(hx - x) / size, (hy - y) / size + 60 * (1 - on)];
  const shoulder = [-96 + 18 * pose.reach, (see([0, Math.min(pose.foot + 0.768 * CLARK_AT.high, 3.72), CLARK_AT.z])[1] - y) / size];
  scaled(ctx, x, y, size, (c) => fullArm(c, CLARK, shoulder, palm, { side: 'right', pose: mixPose(POSE.reach, POSE.rest, on), yaw: 172, pitch: 28, roll: 180, t }, { bend: 1, sun: [-0.85, -0.45], shine: 1, rim: 0.1, shade: 0.7 }));
}
/** Leaves that come loose where he holds on and where the bouquet brushes the edge */
function looseLeaves(ctx, see, t, p) {
  const random = prng(4040);
  for (let i = 0; i < 16; i++) {
    const [aside, up, late, big, spin] = [random() - 0.5, random(), random(), random(), random() * 6];
    const first = i < 7;
    const go = t - (first ? p.grip + 0.05 : p.over + 0.1) - 0.25 * late;
    if (go <= 0 || go > 2) continue;
    const spread = ((i * 0.618) % 1) - 0.5; // evenly along the edge
    const start = first ? [-1.2 + 0.6 * spread, HIGH - 0.02] : [0.45 + 1.5 * spread, HIGH + 0.02];
    const [x, y, k] = see([start[0] + 0.7 * aside * go + 0.05 * Math.sin(5 * go + spin), start[1] + 1.1 * up * go - 1.9 * go * go * (0.35 + 0.5 * big), END - 0.12 - 0.35 * go]);
    if (y > 1200) continue;
    const long = (0.045 + 0.03 * big) * k;
    scaled(ctx, x, y, 1, (c) => {
      c.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(4 * go + spin)));
      form(c, (q) => { q.moveTo(-long, 0); q.quadraticCurveTo(0, -long * 0.62, long, 0); q.quadraticCurveTo(0, long * 0.62, -long, 0); }, EVENING.dim[2 + (i % 2)], sh(-long, -long * 0.4, long * 0.4, long * 0.2, EVENING.light[3], 0.9));
    }, spin + 3 * go);
  }
}
/** The shadow of the flowers on the leaves, the sun stands low on the left */
const shadowSpot = () => art('shadow of the bouquet on the hedge', 700, 700, (c) => {
  const random = prng(4041);
  form(c, (q) => { for (let i = 0; i < 60; i++) { const [a, r] = [i * 2.4, 250 * Math.sqrt((i + 0.5) / 60)]; q.moveTo(350 + r * Math.cos(a) + 50, 320 + 0.85 * r * Math.sin(a)); q.arc(350 + r * Math.cos(a), 320 + 0.85 * r * Math.sin(a), 38 + 24 * random(), 0, 7); } }, '#0d0f3c');
});
function shadows(ctx, see, t, p) {
  const { at: place, front, turn } = flowersAt(t, p);
  if (!front) return;
  const near = END - place[2]; // how far it is from the wall
  const [x, y, k] = see([place[0] + 0.3 + 0.78 * Math.sin(turn) + 0.9 * near, place[1] + 0.62 - 0.35 * near, END]);
  const [, edge] = see([0, HIGH, END]);
  const size = (1.32 * k) / 700;
  ctx.save();
  ctx.beginPath();
  ctx.rect(-60, edge + 3, W + 120, 1400);
  ctx.clip();
  ctx.globalAlpha *= 0.5 * lin(p.over, p.over + 0.3, t);
  ctx.drawImage(shadowSpot(), x - 350 * size, y - 340 * size, 700 * size, 700 * size);
  ctx.restore();
}

const PLANS = [{ from: [-66, 15], to: [66, 57], k: 14 }, { from: [-56, -14], to: [52, 16], k: 26 }, { from: [-9, -10.5], to: [9, 10.5], k: 84 }, { from: [-5.2, -10.2], to: [5.2, -6.2], k: 190 }];
export function lost(ctx, t, s) {
  const p = lostPlan(s);
  const see = lostCamera(t, p);
  const hands = t > p.lift;
  const { front } = flowersAt(t, p);
  const yours = t > p.free + 0.12;
  const all = [
    [CLARK_AT.z, () => { if (t > p.rise - 0.1) clark(ctx, see, t, p); if (hands && !front) givingArm(ctx, see, t, p, () => drawFlowers(ctx, see, t, p)); }],
    [END - 0.02, () => { if (t > p.grip) { shadows(ctx, see, t, p); holdingOn(ctx, see, t, p); } }],
    [END - 0.2, () => { if (hands && front) { givingArm(ctx, see, t, p, t < p.free ? () => drawFlowers(ctx, see, t, p) : null); if (t >= p.free && !yours) drawFlowers(ctx, see, t, p); } looseLeaves(ctx, see, t, p); }],
    [Math.min(6.6, walk(t, p) + 0.02), () => { if (yours) drawFlowers(ctx, see, t, p); you(ctx, see, t, p); }],
  ];
  garden(ctx, see, t, { moods: [[EVENING, 1]], rim: 0.9, plans: PLANS, among: all.filter(([z]) => z > see.at[2] + 0.35), sky: { zoom: clamp(see.f / 1300, 1, 2.3), clouds: [120, 60] } });
}

/** The large blossom opens and lets us see him, the real one */
export const blossomOpens = {
  k: 'fn', lead: 0.45, dur: 0.96,
  fn(ctx, u, before, clip, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return clip(ctx);
    return filmInTheBlossom(ctx, blossomAt(t, lostPlan(s)), s2(u), before, clip, { shown: lin(0, 0.14, u), face: [1126, 260] });
  },
};
