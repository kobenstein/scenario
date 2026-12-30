// 4.08 to 4.13: the disc lies down and is a roundabout, it fits into four different bodies, what one of them learns the others can do, a flip book with one head, and the roundabout that nobody catches any more.
import { art, at, bk, clamp, even, form, halo, limb, lin, memo, mix, osc, P, personF, personS, plate, prng, q4, s2, scaled, sh, spline, type, W } from '../../../../bausatz/index.mjs';
import { capsule, casing, CAST, elbow, handS, joint, matter, mindDisc, oval, part, plank, put, robotF, robotS, robotT, SHELL, skillet, towards } from './signs.mjs';
import { calm } from './s1.mjs';
import { carton, flight, ghostDisc, leanIn, platter, pool, stars, WOOD } from './s4.mjs';
import { MIND, post, soffit, world } from './s4-factory.mjs';

/** What stands on the floor is drawn in its own units: the origin is its foot, `size` px per unit */
const standing = (ctx, x, y, size, lamp, draw) => scaled(ctx, x, y, size, (c) => draw(c, [(lamp[0] - x) / size, (lamp[1] - y) / size]));
const TURN = 2 * Math.PI;

// ── the playground at night, seen from above at a slant ──
const HUB = { x: 960, y: 600, r: 520, flat: 0.42, thick: 50 };
const MOONLAMP = [300, -900];
const STEEL = matter('#6f7fcb', '#e6ecff', '#27316f', '#ffffff');
const sand = () => memo('playground sand', () => plate(W + 400, 1500, (x, y) => 0.1 + 0.8 * Math.exp(-((Math.hypot((x - 1050) / 1200, (y - 700) / 600)) ** 1.8)), [[0, '#0a0a2e'], [0.35, '#2b2560'], [0.7, '#6a5a96'], [1, '#b79fb4']], { grain: 0.42 }));
/** Sand is never smooth: small dents with a lit edge */
const dents = () => memo('sand dents', () => {
  const random = prng(818);
  return Array.from({ length: 170 }, () => [random() * 2200 - 140, 250 + 950 * random() ** 0.8, 9 + 15 * random(), random()]);
});
const ground = (ctx, { above = false } = {}) => ctx.drawImage(yard(above), -200, -200);
const yard = (above) => art(`playground floor ${above ? 'from above' : 'at a slant'}`, W + 400, 1500, (c) => {
  c.translate(200, 200);
  dented(c, above);
});
function dented(ctx, above) {
  ctx.drawImage(sand(), -200, above ? -160 : 0);
  for (const [x, y, r, tone] of dents()) {
    const [size, high] = [r * (above ? 1 : mix(0.5, 1.2, lin(250, 1000, y))), above ? 0.8 : 0.36];
    form(ctx, oval([x, y], size, size * high, 0, 14), tone > 0.5 ? 'rgba(20,16,60,.34)' : 'rgba(30,24,80,.22)');
    form(ctx, oval([x + size * 0.3, y + size * high * 0.55], size * 0.8, size * high * 0.5, 0, 14), 'rgba(214,190,214,.2)');
  }
}
/** How a robot looks that goes in the direction `way` on the ground: 0 = to the right, quarter turn = towards us */
function facing(ctx, x, y, h, way, { bow = 0, push = 1, joy = 0, ph = 0, amp = 0, lamp = MOONLAMP, who = SHELL.moon, squash = 1 }) {
  const [across, near] = [Math.cos(way), Math.sin(way)];
  const more = { who, lamp, ph, amp, mind: 1, eye: 1, light: { edge: 0.09 } };
  const reach = (side) => (joy ? { to: [side * 210, -980 - 40 * joy], pose: 'reach' } : { to: [side * mix(150, 74, push), mix(-420, -610, push)], pose: 'closed' });
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, squash);
  if (Math.abs(across) > 0.6) {
    const hands = joy ? { near: { to: [-150, -1020], pose: 'reach' }, far: { to: [170, -1000], pose: 'reach' } } : { near: { to: [mix(90, 262, push), -600], pose: 'closed' }, far: { to: [mix(40, 240, push), -640], pose: 'closed' } };
    ctx.scale(mix(0.86, 1, lin(0.6, 0.9, Math.abs(across))), 1);
    robotS(ctx, 0, 0, h, { ...more, ...hands, bow, flip: across < 0, lamp: [lamp[0] - x, lamp[1] - y] });
  } else robotF(ctx, 0, 0, h, { ...more, back: near < 0, turn: across, left: reach(-1), right: reach(1), nod: 40 * bow, lamp: [lamp[0] - x, lamp[1] - y] });
  ctx.restore();
}
/** Swing and slide far behind, black against the sky */
function skyline(ctx, t) {
  form(ctx, plank(-120, -120, W + 240, 330), '#060a2a', sh(0, -40, 0, 260, '#1b2a78', 0.8));
  stars(ctx, t, { below: 170 });
  form(ctx, plank(-120, 176, W + 240, 40), '#0a1040');
  for (let x = -100; x < W + 100; x += 46) form(ctx, [[x, 132], [x + 13, 120], [x + 26, 132], [x + 26, 210], [x, 210]], '#0c1247');
  const dark = '#050924';
  for (const [a, b, r] of [[[196, 268], [262, 28], 8], [[330, 268], [262, 28], 8], [[262, 32], [610, 32], 9], [[542, 268], [610, 28], 8], [[676, 268], [610, 28], 8]]) form(ctx, capsule(a, b, r), dark);
  [0, 1].forEach((i) => {
    const swing = 0.22 * Math.sin(t * 1.9 + i * 1.4);
    const [x, y] = [372 + i * 132 + Math.sin(swing) * 170, 32 + Math.cos(swing) * 170];
    for (const side of [-1, 1]) form(ctx, capsule([372 + i * 132 + side * 20, 32], [x + side * 24, y], 2), dark);
    form(ctx, plank(x - 32, y, 64, 9, 3), dark);
  });
  form(ctx, limb(spline([[1398, 252], [1460, 236], [1560, 150], [1640, 66]], 20), [10, 11, 11, 11], 40), dark);
  for (const [a, b] of [[[1640, 40], [1640, 262]], [[1712, 40], [1712, 262]]]) form(ctx, capsule(a, b, 7), dark);
  for (let y = 80; y < 250; y += 34) form(ctx, plank(1640, y, 72, 8), dark);
}
/** One of the bars to hold on to, at `angle` on the disc */
function hoop(ctx, { x, y, r, flat }, angle, grown) {
  const spot = (share, up) => [x + Math.cos(angle) * r * share, y + Math.sin(angle) * r * share * flat - up * grown * Math.sqrt(1 - flat * flat) * 1.1];
  part(ctx, limb(spline([spot(0.6, 0), spot(0.62, 90), spot(0.7, 126), spot(0.84, 126), spot(0.93, 88), spot(0.94, 0)], 24), [9, 9], 40), STEEL, MOONLAMP, { edge: 0.2 });
}
const STAMP = { h: 400, w: 440, box: 530, foot: 480, sides: 16 };
/** What facing() needs for the two kinds of robots on the fast roundabout. steps = pictures of one movement, share = how far out he stands */
const MOVES = {
  push: { steps: 3, share: 1.24, turned: Math.PI / 2, look: (step) => ({ bow: 0.48, ph: step / 3, amp: 1 }) },
  ride: { steps: 3, share: 0.46, turned: 0, look: (step) => ({ joy: step / 2 || 0.01 }) },
};
/**
 * A robot on the fast roundabout as a kept picture: nine of them at once are too much for one frame, and they are too quick for anybody to see the steps.
 * around = his angle on the disc · u 0..1 = where he is in his movement · squash = how flat he is because we look at him from higher up
 */
function stamp(ctx, move, x, y, h, around, u, squash) {
  const { steps, share, turned, look } = MOVES[move];
  const side = ((Math.round((around / TURN) * STAMP.sides) % STAMP.sides) + STAMP.sides) % STAMP.sides;
  const step = Math.min(steps - 1, Math.floor(u * steps));
  const picture = art(`fast roundabout ${move} ${side} ${step}`, STAMP.w, STAMP.box, (c) => {
    const angle = (side / STAMP.sides) * TURN;
    const [fx, fy] = [FAST.x + Math.cos(angle) * FAST.r * share, FAST.y + Math.sin(angle) * FAST.r * share * FAST.flat];
    c.translate(STAMP.w / 2, STAMP.foot);
    facing(c, 0, 0, STAMP.h, angle + turned, { ...look(step), lamp: [MOONLAMP[0] - fx, MOONLAMP[1] - fy] });
  });
  const size = h / STAMP.h;
  ctx.drawImage(picture, x - (STAMP.w / 2) * size, y - STAMP.foot * size * squash, STAMP.w * size, STAMP.box * size * squash);
}
/**
 * The roundabout with everything on it. angle = how far it has turned · pushers = [{ slot: angle on the ring, far: 1 = at the ring … 3 = still far away }] · riders = [{ slot, from: [x, y] of the carton, u: 0..1 of the jump }]
 * plate = where the disc itself is while it comes or goes: { x, y, r, flat, thick, turn, glow } · quick = everybody on it is a kept picture
 */
function roundabout(ctx, t, { hub = HUB, angle, pushers, riders, plate: aloft = null, track = 1, grown = 1, h = 390, speed = 0.3, rings = 4, quick = false }) {
  const { x, y, r, flat, thick } = hub;
  const tall = Math.sqrt(1 - flat * flat) / Math.sqrt(1 - HUB.flat ** 2);
  // the track they have trodden into the sand, and the shadow under the disc
  for (const [share, colour, a] of [[1.42, '#e6cfe0', 0.3], [1.35, '#2a2058', 0.5], [1.12, '#0d0a38', 0.75]]) form(ctx, oval([x, y + thick], r * share, r * share * flat, 0, 90), null, (c) => { c.globalAlpha *= a * track; c.fillStyle = colour; c.fill(); });
  const things = [];
  pushers.forEach(({ slot, far = 1 }) => {
    const around = slot + angle;
    const reach = r * 1.24 * far;
    const [px, py] = [x + Math.cos(around) * reach, y + thick * 0.8 + Math.sin(around) * reach * flat];
    if (px < -260 || px > W + 260 || py > 1500) return;
    const size = h * mix(0.8, 1.06, (Math.sin(around) + 1) / 2);
    const ph = angle * 1.24 * r / (0.56 * h) + slot;
    things.push({ y: py, draw() {
      pool(ctx, px + size * 0.12, py + 4, size * 0.2, size * 0.06, 0.6);
      if (quick && far < 1.3) stamp(ctx, 'push', px, py, size, around, ph % 1, tall);
      else facing(ctx, px, py, size, around + Math.PI / 2, { bow: 0.2 + 0.28 * lin(1.6, 1, far), push: lin(1.5, 1, far), ph, amp: 1, squash: tall });
    } });
  });
  for (let i = 0; i < 6 && grown > 0.02; i++) {
    const around = angle + (i / 6) * TURN;
    things.push({ y: y + Math.sin(around) * r * flat * 0.78, draw: () => hoop(ctx, hub, around, grown) });
  }
  riders.forEach(({ slot, from, u, h: own = h * 0.96 }) => {
    if (u <= 0) return;
    const around = slot + angle;
    const goal = [x + Math.cos(around) * r * 0.46, y + Math.sin(around) * r * 0.46 * flat];
    const joy = 0.5 + 0.5 * Math.sin(t * 9 + slot * 3);
    const [px, py] = [mix(from[0], goal[0], u), mix(from[1], goal[1], u) - 4 * mix(90, 230, lin(300, 800, from[1])) * u * (1 - u)];
    const flying = u < 0.85; // then he already looks where he will stand
    const way = flying ? (goal[0] > from[0] ? 0 : Math.PI) : around;
    things.push({ y: flying ? Math.max(goal[1], from[1] * (1 - u)) + 30 : goal[1], draw: () => (quick ? stamp(ctx, 'ride', px, py, own, way, joy, tall) : facing(ctx, px, py, own, way, { joy, squash: tall })) });
  });
  things.sort((a, b) => a.y - b.y);
  const middle = y - r * flat * 0.62; // what lies behind the disc comes first
  things.filter((thing) => thing.y < middle).forEach((thing) => thing.draw());
  const own = aloft ?? { x, y, r, flat, thick, turn: angle };
  ctx.save();
  ctx.globalAlpha *= own.alpha ?? 1;
  platter(ctx, own.x, own.y, own.r, { flat: own.flat, thick: own.thick, on: 1, turn: own.turn, rings, glow: own.glow ?? 1, lamp: MOONLAMP });
  ctx.restore();
  if (speed > 0.5) for (let i = 0; i < 9; i++) { // it is fast enough to draw streaks
    const start = angle * 1.6 + i * 0.7;
    const share = 0.5 + ((i * 0.37) % 0.5);
    const arc = Array.from({ length: 18 }, (_, k) => [x + Math.cos(start - k * 0.05) * r * share, y + Math.sin(start - k * 0.05) * r * share * flat]);
    form(ctx, limb(arc, [4, 0.5], 24), `rgba(224,250,255,${(1.2 * (Math.min(1, speed) - 0.5)).toFixed(3)})`);
  }
  things.filter((thing) => thing.y >= middle).forEach((thing) => thing.draw());
}
const CARTONS = [[150, 876, 226], [1784, 870, 220], [1740, 400, 140], [186, 410, 146]];
/** 4.08: better → faster → more robots */
const SPIN = (t, from) => { const u = Math.max(0, t - from); return 0.75 * u + 0.62 * u * u; }; // radians, faster and faster
const joiners = (s) => ({ push: [s.a - 3, s.a - 3, s.w('better') - 0.2, s.w('sells') - 0.25, s.w('more') - 0.1, s.w('robots') + 0.1], ride: [s.w('brain') - 0.1, s.w('sells') + 0.05, s.w('more') + 0.02, s.w('robots') + 0.05] });
/** loose 0..1 = the pushers are still far away and nobody has jumped on yet · between(): what is drawn between the yard and the roundabout */
function playground(ctx, t, s, { plate: aloft = null, track = 1, grown = 1, loose = 0, between = null } = {}) {
  const { push, ride } = joiners(s);
  ground(ctx);
  skyline(ctx, t);
  halo(ctx, HUB.x, HUB.y, 1050, P.c2, 0.32, { flat: 0.5, grain: 0.6 });
  const jump = (i) => lin(ride[i], ride[i] + 0.62, t) * (1 - loose);
  CARTONS.forEach(([x, y, w], i) => {
    pool(ctx, x + w * 0.2, y + 4, w * 0.75, w * 0.13, 0.6);
    carton(ctx, x, y, w, { shut: 0, half: 'back', lamp: MOONLAMP });
    const u = jump(i);
    if (u <= 0) { // he waits inside
      ctx.save();
      ctx.beginPath();
      ctx.rect(x - w, y - 4 * w, 2 * w, 3.25 * w);
      ctx.clip();
      robotF(ctx, x, y + w * mix(0.8, 0.62, at(t, ride[i] - 0.5, 0.3, s2)), w * 1.62, { who: SHELL.moon, lamp: MOONLAMP, turn: x < 960 ? 0.8 : -0.8, eye: 1, mind: 1 });
      ctx.restore();
    }
    carton(ctx, x, y, w, { shut: 0, half: 'front', lamp: MOONLAMP });
  });
  between?.();
  roundabout(ctx, t, {
    plate: aloft, track, grown, angle: SPIN(t, s.a - 0.6),
    pushers: push.map((start, i) => ({ slot: [0.9, 4.04, 5.4, 2.3, 3.2, 0.1][i], far: 1 + 2.4 * (1 - s2(lin(start, start + 0.75, t)) * (1 - loose)) })).filter(({ far }) => far < 3.3),
    riders: ride.map((start, i) => ({ slot: [1.5, 3.1, 4.7, 0.2][i], from: [CARTONS[i][0], CARTONS[i][1] - CARTONS[i][2] * 0.5], u: jump(i) })),
  });
}
/** The four rooms open like stage doors, the disc grows and lies down on the sand */
const discToRoundabout = (next) => ({
  k: 'fn', lead: 0.42, dur: 1.3,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const v = q4(lin(0.02, 0.92, u));
    const aloft = { x: mix(MIND.x, HUB.x, v), y: mix(MIND.y, HUB.y, v), r: Math.exp(mix(Math.log(MIND.r), Math.log(HUB.r), v)), flat: mix(1, HUB.flat, s2(lin(0.1, 0.95, v))), thick: HUB.thick * v, turn: mix(t * 0.3, SPIN(t, next.s.a - 0.6), v) };
    const doors = () => {
      const apart = 1000 * s2(lin(0.04, 0.7, u));
      for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.translate(i < 2 ? -apart : apart, 0);
        world(ctx, i, t, s);
        ctx.restore();
      }
      for (const i of [1, 2, 3]) { // every post goes with its rooms
        ctx.save();
        ctx.translate(i < 3 ? -apart : apart, 0);
        post(ctx, i);
        ctx.restore();
      }
      ctx.save();
      ctx.translate(0, -420 * s2(lin(0, 0.42, u)));
      soffit(ctx, t, s, { mind: false, posts: false });
      ctx.restore();
    };
    playground(ctx, t, next.s, { plate: aloft, track: lin(0.6, 1, v), grown: lin(0.9, 1, v), loose: 1 - s2(lin(0.45, 1, u)), between: doors });
    return undefined;
  },
});

// ── 4.09, 4.10: one brain, four bodies ──
const FLOOR = 872;
const LAB = [260, -700];
const BODY = SHELL.hall;
const labWall = () => memo('lab wall', () => plate(W + 200, 1280, (x, y) => 1 - Math.hypot((x - 560) / 1500, (y - 330) / 880) ** 1.1, [[0, '#080a2c'], [0.35, '#171b58'], [0.7, '#38358a'], [1, '#6a5fb4']], { grain: 0.26 }));
/** An empty mount or the disc in it */
function mount(c, [x, y], r, on, lamp) {
  part(c, oval([x, y], r * 1.13), BODY.joint, lamp, { edge: 0.06 });
  if (on > 0) mindDisc(c, x, y, r, { on, lamp });
  else form(c, oval([x, y], r * 0.8), '#060820');
}
/** An arm on a pedestal. tip = where its gripper is, in units round its foot; open 0..1 = the two fingers */
function armBot(ctx, x, y, size, { on, tip = [150, -250], open = 0.3, turn = 0, lamp = LAB }) {
  standing(ctx, x, y, size, lamp, (c, light) => {
    const shoulder = [0, -316];
    const bow = elbow(shoulder, tip, 210, 200, 1);
    part(c, [[-86, 0], [86, 0], [58, -46], [-58, -46]], BODY.joint, light);
    part(c, plank(-48, -240, 96, 198, 10), BODY.shell, light, { edge: 0.06 });
    part(c, plank(-56, -140, 112, 20, 6), BODY.joint, light);
    part(c, plank(-66, -262, 132, 34, 12), BODY.joint, light);
    part(c, capsule(shoulder, bow, 34, 26), BODY.joint, light);
    part(c, casing(shoulder, bow, 0.12, 0.86, 48, 36), BODY.shell, light, { edge: 0.08 });
    part(c, capsule(bow, tip, 24, 18), BODY.joint, light);
    part(c, casing(bow, tip, 0.14, 0.9, 38, 26), BODY.shell, light, { edge: 0.08 });
    joint(c, bow, 40, BODY, light, {});
    gripper(c, tip, Math.PI / 2 + turn, open, light);
    mount(c, shoulder, 60, on, light);
  });
}
function gripper(ctx, [x, y], angle, open, light, size = 1) {
  const spot = (points) => put(points, [x, y], angle, size);
  part(ctx, spot(plank(-6, -40, 26, 80, 8)), BODY.joint, light);
  for (const side of [-1, 1]) {
    const away = side * mix(20, 38, open);
    part(ctx, spot([[14, away - 9], [64, away - 9 - side * 4], [72, away - side * 6], [64, away + 9], [14, away + 9]]), BODY.shell, light, { edge: 0.12 });
  }
}
/** Four legs. paw 0..1 = the near front leg reaches forward and down onto something at `to` */
function dogBot(ctx, x, y, size, { on, paw = 0, to = [250, -90], nod = 0, t = 0, lamp = LAB }) {
  standing(ctx, x, y, size, lamp, (c, light) => {
    const back = { shell: matter('#77739a', '#c9b39e', '#332f66', '#e8d2bb'), joint: BODY.joint };
    const down = 4 * Math.sin(t * 2.1);
    const legs = (who, dx) => [[-150, -40, 1], [142, 34, -1]].forEach(([hx, ahead, bend], i) => {
      const hip = [hx + dx, -262 + down];
      const raised = i === 1 && who === BODY ? paw : 0;
      const foot = [mix(hx + dx + ahead * 0.2, to[0], raised), mix(-16, to[1], raised)];
      const knee = elbow(hip, foot, 132, 138, bend * (raised > 0.3 ? -1 : 1));
      part(c, capsule(knee, foot, 17, 13), who.joint, light);
      part(c, casing(knee, foot, 0.1, 0.9, 25, 16), who.shell, light, { edge: 0.1 });
      part(c, capsule(hip, knee, 40, 25), who.shell, light, { edge: 0.08 });
      part(c, oval(knee, 22), who.joint, light);
      part(c, oval(foot, 21, 17), who.joint, light);
    });
    legs(back, 44);
    part(c, even([[-214, -330], [-190, -374], [-60, -388], [120, -384], [204, -364], [222, -318], [196, -262], [60, -240], [-120, -240], [-204, -268]], 80), BODY.shell, light, { edge: 0.06, wrap: 0.4 });
    part(c, plank(-208, -300, 424, 12, 4), BODY.joint, light);
    const head = [250, -372 + down];
    part(c, capsule([196, -330], head, 26, 24), BODY.joint, light);
    part(c, put(even([[-58, -40], [20, -48], [74, -26], [86, 6], [64, 34], [-40, 40], [-66, 8]], 60), head, nod), BODY.shell, light, { edge: 0.08 });
    part(c, put(even([[34, -36, 1], [76, -22], [86, 6], [64, 32, 1], [40, 28]], 40), head, nod), BODY.joint, light);
    const eye = put([[66, 2]], head, nod)[0];
    halo(c, ...eye, 70, P.g2, 0.6, { grain: 0.2 });
    form(c, oval(eye, 9, 12), P.g1);
    legs(BODY, 0);
    mount(c, [-34, -316], 60, on, light);
  });
}
/** A trolley with one clamp. clampAt = where the clamp is */
function cartBot(ctx, x, y, size, { on, clampAt = [-150, -250], open = 0.4, t = 0, lamp = LAB }) {
  standing(ctx, x, y, size, lamp, (c, light) => {
    part(c, plank(20, -350, 84, 280, 12), BODY.shell, light, { edge: 0.06 });
    part(c, capsule([62, -350], [62, -424], 12), BODY.joint, light);
    part(c, plank(-14, -470, 144, 62, 24), BODY.shell, light, { edge: 0.08 });
    part(c, plank(-20, -460, 60, 42, 16), BODY.joint, light);
    halo(c, 8 + 3 * Math.sin(t), -439, 60, P.g2, 0.6, { grain: 0.2 });
    form(c, oval([8 + 3 * Math.sin(t), -439], 11), P.g1);
    const shoulder = [36, -216];
    const bow = elbow(shoulder, clampAt, 130, 130, 1);
    part(c, capsule(shoulder, bow, 22, 18), BODY.joint, light);
    part(c, casing(shoulder, bow, 0.1, 0.88, 30, 24), BODY.shell, light, { edge: 0.1 });
    part(c, capsule(bow, clampAt, 18, 14), BODY.joint, light);
    part(c, oval(bow, 24), BODY.joint, light);
    gripper(c, clampAt, Math.PI / 2, open, light, 0.9);
    part(c, plank(-190, -92, 330, 58, 14), BODY.shell, light, { edge: 0.05 });
    part(c, plank(-190, -58, 330, 12, 4), BODY.joint, light);
    for (const wx of [-130, 84]) {
      part(c, oval([wx, -32], 36), BODY.joint, light);
      part(c, oval([wx, -32], 18), BODY.shell, light);
    }
    mount(c, [62, -270], 60, on, light);
  });
}
const LID = matter('#d99b3a', '#ffe9a0', '#7c4530', '#fff8dc');
const JAMS = [matter('#7a3f86', '#e59ac0', '#2c1a56', '#ffe0f0'), matter('#c98a3a', '#ffe19a', '#5e3346', '#fff6d0'), matter('#3f8c86', '#bff0dc', '#143a5e', '#ffffff'), matter('#8a4f9e', '#f0b6d8', '#33205e', '#ffe6f6')];
/** A jar with a screw lid. x, y = its foot, w = width in px. off 0..1 = the lid flies, turn = the ribs of the lid move */
function jar(ctx, x, y, w, { jam = 0, off = 0, turn = 0, angle = 0, lamp = LAB, side = 1 } = {}) {
  scaled(ctx, x, y, w / 100, (c) => {
    const light = [(lamp[0] - x) / (w / 100), (lamp[1] - y) / (w / 100)];
    const glass = even([[-46, 0, 1], [-50, -20], [-50, -84], [-38, -104, 1], [38, -104, 1], [50, -84], [50, -20], [46, 0, 1]], 70, 0.4);
    form(c, glass, 'rgba(190,205,255,.34)');
    part(c, even([[-42, -6, 1], [-45, -20], [-45, -74, 1], [45, -74, 1], [45, -20], [42, -6, 1]], 60, 0.4), JAMS[jam], light, { edge: 0.08 });
    part(c, plank(-26, -58, 52, 34, 4), matter('#e9dfd6', '#ffffff', '#9a8fc0'), light);
    form(c, plank(-42, -92, 7, 78, 3), 'rgba(255,255,255,.62)');
    c.save();
    c.translate(side * 96 * off, -104 - 190 * off + 150 * off * off);
    c.rotate(side * 2.6 * off);
    part(c, plank(-44, -24, 88, 26, 5), LID, light, { edge: 0.08 });
    for (let i = 0; i < 9; i++) {
      const across = Math.sin(((i + (((turn * 9) / TURN) % 1)) / 9 - 0.5) * Math.PI);
      form(c, plank(across * 42 - 1.4, -21, 2.8, 20), '#8a5528');
    }
    c.restore();
  }, angle);
}
const SIZE = { arm: 1.1, dog: 0.9, cart: 1.06 };
const BODIES = { arm: 452, dog: 848, man: 1290, cart: 1702 };
const MAN = { y: FLOOR + 6, h: 790 };
/** The mounts in the picture: in the hand, then arm, dog, humanoid, trolley */
const MOUNTS = [
  [296, 334, 64], [BODIES.arm, FLOOR - 316 * SIZE.arm, 60 * SIZE.arm], [BODIES.dog - 34 * SIZE.dog, FLOOR - 316 * SIZE.dog, 60 * SIZE.dog],
  [BODIES.man + 0.0183 * MAN.h, MAN.y - 0.9043 * MAN.h, 0.039 * MAN.h], [BODIES.cart + 62 * SIZE.cart, FLOOR - 270 * SIZE.cart, 60 * SIZE.cart],
];
const landings = (s) => [0, s.w('one') - 0.02, s.w('brain') + 0.1, s.w('many') + 0.1, s.w('bodies') + 0.12];
const HOP = 0.46;
/** What every body can do with its jar: 0 = it tries, 1 = the lid is off */
function lab(ctx, t, s, { travelling = true } = {}) {
  const land = landings(s);
  const [learn, all] = [s.w('learns', 0), s.w('every', 0)];
  const pops = [learn + 0.3, s.w('running') + 0.1, s.w('that brain') + 0.1, s.w('use') - 0.08];
  // the camera goes to the arm while it learns, then back to all four
  const close = s2(lin(s.r('4.10') - 0.4, s.r('4.10') + 0.4, t)) * (1 - s2(lin(all - 0.1, all + 0.62, t)));
  const zoom = mix(1, 1.95, close);
  scaled(ctx, mix(0, 900 - 590 * 1.95, close), mix(0, 560 - 610 * 1.95, close), zoom, (c) => {
    c.drawImage(labWall(), -100, -100);
    // the big words are painted on the wall, above the two low bodies
    const wall = (text, x, y, start, px) => type(c, text, x, y, { size: px, color: '#efe4da', a: at(t, start - 0.08, 0.35, s2) * (1 - s2(lin(0, 0.4, close))) });
    wall('ONE', 664, 226, s.w('one'), 178);
    wall('BRAIN', 664, 380, s.w('brain'), 178);
    wall('MANY', 1524, 142, s.w('many'), 118);
    wall('BODIES', 1524, 240, s.w('bodies'), 118);
    // the platform
    form(c, plank(-120, FLOOR - 34, W + 240, 60), '#2a2f7c', sh(200, FLOOR, 1500, FLOOR + 20, '#8d92e0', 0.7), sh(0, FLOOR + 34, 0, FLOOR + 6, '#141850', 0.6));
    part(c, plank(-120, FLOOR + 26, W + 240, 330), WOOD.dark, LAB, { edge: 0.02, wrap: 0.3, deep: 160 });
    form(c, plank(-120, FLOOR + 25, W + 240, 6), '#a9b2f0');
    for (const [x, wide] of [[BODIES.arm, 140], [BODIES.dog, 230], [BODIES.man, 130], [BODIES.cart, 220], [176, 100]]) pool(c, x + wide * 0.55, FLOOR + 6, wide * 1.3, 16, 0.62, '#070a2c');
    /** The light of a mount: full when the disc arrives, calmer when it has moved on, full again for all of them */
    const state = (i) => {
      if (t < land[i]) return 0;
      const next = land[i + 1] ?? 1e9;
      return clamp(mix(1, 0.62, s2(lin(next - HOP, next, t))) + 0.38 * at(t, s.w('bodies') + 0.15, 0.3, s2));
    };
    const knows = (i) => c3(lin(pops[i], pops[i] + 0.5, t));
    const effort = (i, from) => lin(from, pops[i], t) * (t < pops[i] ? 1 : 0);
    // he holds it out to them
    personF(c, 168, FLOOR + 6, 640, { ...CAST.levine, t, arms: 'hold', raise: 0.62 + 0.03 * Math.sin(t * 1.4), turn: 0.7, nod: 0.2, l: 0.4, r: 1 });
    const named = 1 - s2(lin(0, 0.25, close)); // his name goes when the look moves on to the arm
    if (named > 0) {
      c.save();
      c.globalAlpha *= named;
      for (const leg of [92, 296]) part(c, plank(leg, 846, 10, 40), WOOD.warm, LAB);
      part(c, plank(58, 796, 282, 56, 6), matter('#c99a46', '#ffe9a0', '#6e4630', '#fff8dc'), LAB, { edge: 0.04 });
      type(c, 'SERGEY LEVINE', 199, 834, { size: 30, font: 'sans', weight: 700, sp: 1.8, align: 'center', color: '#1b1a3a' });
      c.restore();
    }
    // the arm: it slips, it shakes, then the lid comes off
    const strain = effort(0, s.r('4.10') + 0.2);
    const shake = 5 * Math.sin(t * 41) * strain;
    const twist = strain ? 1.6 * Math.floor(strain * 3.2) + 1.6 * bk((strain * 3.2) % 1, 2) : 5;
    const jarAt = BODIES.arm + 178 * SIZE.arm;
    part(c, plank(jarAt - 62, FLOOR - 96, 124, 100, 6), WOOD.warm, LAB, { edge: 0.05 });
    jar(c, jarAt + shake * 0.5, FLOOR - 96, 104, { jam: 0, off: knows(0), turn: twist, angle: 0.012 * shake });
    const above = 1 - at(t, s.r('4.10') - 0.2, 0.4, s2);
    armBot(c, BODIES.arm, FLOOR + 4, SIZE.arm, { on: state(1), tip: [178 + shake - 60 * knows(0), -250 - 70 * above - 60 * knows(0)], open: mix(0.75, 1, knows(0)), turn: strain ? 0.16 * Math.sin(twist * 2) : 0.5 * knows(0) });
    // the dog: one paw on a jar that stands in front of it
    const pawing = at(t, pops[1] - 0.6, 0.35, s2);
    jar(c, BODIES.dog + 262 * SIZE.dog, FLOOR - 2, 84, { jam: 1, off: knows(1), turn: 6 * effort(1, pops[1] - 0.4) });
    dogBot(c, BODIES.dog, FLOOR + 4, SIZE.dog, { on: state(2), paw: pawing, to: [262 + 14 * Math.sin(t * 16) * effort(1, pops[1] - 0.4), -138 - 60 * knows(1) * (1 - lin(pops[1] + 0.3, pops[1] + 0.8, t))], nod: 0.24 * pawing, t });
    // the humanoid: both hands
    const holds = at(t, pops[2] - 0.7, 0.4, s2);
    const wring = 10 * Math.sin(t * 14) * effort(2, pops[2] - 0.4);
    robotF(c, BODIES.man, MAN.y, MAN.h, {
      who: BODY, lamp: LAB, turn: -1, eye: 1, disc: state(3) > 0, mind: state(3), nod: 0, light: { edge: 0.07 },
      left: { to: [mix(-150, -62, holds), mix(-400, -512, holds)], pose: holds > 0.5 ? 'cup' : 'rest', angle: holds > 0.5 ? 0.2 : Math.PI / 2 },
      right: { to: [mix(150, 40 + wring, holds) + 60 * knows(2), mix(-400, -640, holds) - 14 * knows(2)], pose: holds > 0.5 ? 'closed' : 'rest' },
      dressed(q) { if (holds > 0.05) jar(q, 8, mix(-430, -500, holds), 108, { jam: 2, off: 0.9 * knows(2), turn: wring, lamp: [-900, -1200] }); },
    });
    // the trolley: a clamp
    const sinks = at(t, pops[3] - 0.6, 0.35, s2);
    jar(c, BODIES.cart - 124 * SIZE.cart, FLOOR + 4 - 92 * SIZE.cart, 90, { jam: 3, off: knows(3), turn: 5 * effort(3, pops[3] - 0.4), side: -1 });
    cartBot(c, BODIES.cart, FLOOR + 4, SIZE.cart, { on: state(4), clampAt: [-124 + 6 * Math.sin(t * 19) * effort(3, pops[3] - 0.4), mix(-330, -262, sinks) - 60 * knows(3)], open: mix(0.8, 1, knows(3)), t });
    // the light of what has been learned: from the first disc to all others
    const from = MOUNTS[1];
    [2, 3, 4].forEach((i) => {
      const u = lin(all + 0.05 + 0.12 * i, all + 0.7 + 0.12 * i, t);
      if (u <= 0 || u >= 1) return;
      const to = MOUNTS[i];
      const arc = Array.from({ length: 40 }, (_, k) => [mix(from[0], to[0], k / 39), mix(from[1], to[1], k / 39) - 4 * (60 + 40 * i) * (k / 39) * (1 - k / 39)]);
      const [head, tail] = [Math.ceil(39 * s2(lin(0, 0.75, u))), Math.floor(38 * s2(lin(0.3, 1, u)))];
      if (head - tail > 1) part(c, limb(arc.slice(tail, head + 1), [3, 15], 40), matter(P.c2, P.c0, P.c3, '#ffffff'), [960, -400], { edge: 0.3 });
    });
    if (travelling) theDisc(c, t, s);
  });
}
const c3 = (x) => 1 - (1 - clamp(x)) ** 3;
/** The one disc on its way from mount to mount */
function theDisc(ctx, t, s) {
  const land = landings(s);
  for (let i = 1; i < land.length; i++) {
    if (t >= land[i]) continue;
    const u = s2(lin(land[i] - HOP, land[i], t));
    const [a, b] = [MOUNTS[i - 1], MOUNTS[i]];
    if (i > 1 && u <= 0) return;
    const lift = (110 + 0.12 * Math.abs(b[0] - a[0])) * 4 * u * (1 - u);
    mindDisc(ctx, mix(a[0], b[0], u), mix(a[1], b[1], u) - lift, mix(a[2], b[2], u), { on: 1, turn: 2.6 * u + (i === 1 ? t * 0.5 : 0), squeeze: 1 - 0.55 * Math.sin(Math.PI * u), lamp: LAB });
    return;
  }
}
/** The disc rises out of the roundabout and the look follows it up to the hand of the man who wants it everywhere */
const discToHand = (next) => ({
  k: 'fn', lead: 0.5, dur: 1.35,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const v = q4(lin(0.06, 1, u));
    const [x, y, r] = MOUNTS[0];
    const lifted = s2(lin(0, 0.9, u));
    const aloft = { x: mix(HUB.x, x, s2(v)), y: mix(HUB.y, y, v) - 60 * Math.sin(Math.PI * lifted), r: Math.exp(mix(Math.log(HUB.r), Math.log(r), s2(lin(0.02, 0.95, u)))), flat: mix(HUB.flat, 1, s2(lin(0.05, 0.8, u))), thick: HUB.thick * (1 - lifted), turn: SPIN(t, s.a - 0.6), glow: 1 - lin(0.75, 1, u) };
    ctx.save();
    ctx.translate(0, -1180 * (1 - v));
    lab(ctx, t, next.s, { travelling: false });
    ctx.restore();
    ctx.save();
    ctx.translate(0, 1180 * v); // the riders jump back to their cartons, the pushers let go and step away
    playground(ctx, t, s, { plate: { ...aloft, y: aloft.y - 1180 * v }, grown: 1 - s2(lin(0, 0.2, u)), loose: s2(lin(0, 0.45, u)) });
    ctx.restore();
    ghostDisc(ctx, lin(0.75, 1, u), [aloft.x, aloft.y, aloft.r], { turn: t * 0.5, lamp: LAB });
    return undefined;
  },
});

// ── 4.11: the flip book ──
const BOOK = { left: 236, mid: 960, right: 1700, rows: [66, 338, 604, 872] };
const PAPER = matter('#e9ddcb', '#fffaf0', '#a99cc6', '#ffffff');
const DESK = [500, -700];
const EAR = [1330, 196, 92];
const bookWall = () => memo('book table', () => plate(W + 200, 1280, (x, y) => 0.95 - Math.hypot((x - 700) / 1500, (y - 420) / 900) ** 1.2, [[0, '#0a0b30'], [0.4, '#251f5e'], [0.75, '#54408c'], [1, '#8a6aa6']], { grain: 0.26 }));
/** The bodies of the middle strip. Their hands end at x ± 150 on its lower edge, so every task fits */
const TORSOS = [
  function dog(c) {
    for (const [x, far] of [[-250, 1], [250, 1], [-190, 0], [190, 0]]) part(c, capsule([x * 0.9, 130], [x, 276], far ? 26 : 34, far ? 20 : 26), far ? SHELL.hall.joint : SHELL.day.shell, [-600, -900], { edge: 0.1 });
    part(c, even([[-290, 90], [-250, 34], [0, 20], [250, 34], [290, 90], [262, 168], [0, 186], [-262, 168]], 90), SHELL.day.shell, [-600, -900], { edge: 0.05, wrap: 0.4 });
    part(c, plank(-270, 100, 540, 16, 6), SHELL.day.joint, [-600, -900]);
    part(c, capsule([0, -10], [0, 34], 46), SHELL.day.joint, [-600, -900]);
  },
  function man(c) {
    part(c, capsule([0, -10], [0, 40], 40), SHELL.day.joint, [-600, -900]);
    part(c, even([[-150, 40], [0, 22], [150, 40], [166, 110], [120, 280, 1], [-120, 280, 1], [-166, 110]], 80), SHELL.day.shell, [-600, -900], { edge: 0.05, wrap: 0.4 });
    for (const side of [-1, 1]) {
      part(c, capsule([side * 190, 84], [side * 232, 190], 44, 34), SHELL.day.shell, [-600, -900], { edge: 0.08 });
      part(c, capsule([side * 232, 190], [side * 158, 270], 34, 25), SHELL.day.shell, [-600, -900], { edge: 0.08 });
      part(c, oval([side * 232, 190], 33), SHELL.day.joint, [-600, -900]);
      part(c, oval([side * 178, 78], 56), SHELL.day.joint, [-600, -900]);
      part(c, oval([side * 178, 78], 40), SHELL.day.shell, [-600, -900], { edge: 0.1 });
    }
  },
  function arm(c) {
    part(c, plank(-62, -6, 124, 78, 14), SHELL.day.joint, [-600, -900]);
    for (const side of [-1, 1]) {
      part(c, capsule([0, 70], [side * 214, 118], 44, 36), SHELL.day.shell, [-600, -900], { edge: 0.08 });
      part(c, capsule([side * 214, 118], [side * 150, 276], 34, 28), SHELL.day.shell, [-600, -900], { edge: 0.08 });
      part(c, oval([side * 214, 118], 46), SHELL.day.joint, [-600, -900]);
      part(c, oval([side * 214, 118], 30), SHELL.day.shell, [-600, -900]);
    }
    part(c, oval([0, 74], 58), SHELL.day.joint, [-600, -900]);
    part(c, oval([0, 74], 40), SHELL.day.shell, [-600, -900]);
  },
];
/** The tasks of the lower strip, the hands reach in at its upper edge */
const TASKS = [
  function bricks(c) { // they hang on two ropes, so any body can carry them
    const brick = matter('#c4764c', '#ffc890', '#63304a', '#ffe9c4');
    for (const side of [-1, 1]) {
      part(c, capsule([side * 150, -10], [side * 262, 196], 8), matter('#d9b678', '#fff0c8', '#7a5a5a', '#ffffff'), [-600, -900]);
      part(c, oval([side * 150, 8], 30, 26), SHELL.day.joint, [-600, -900]);
    }
    for (const [x, y] of [[-170, 142], [-2, 142], [166, 142], [-86, 86], [82, 86], [-2, 30]]) part(c, plank(x - 80, y, 160, 53, 5), brick, [-600, -900], { edge: 0.06 });
    part(c, plank(-300, 197, 600, 22, 6), matter('#a3603f', '#ffd9a0', '#4a2a4c', '#fff3d0'), [-600, -900], { edge: 0.06 });
  },
  function ironing(c) {
    part(c, even([[-330, 150], [-250, 124], [300, 124, 1], [300, 176, 1], [-250, 176]], 60), matter('#5f8fae', '#d8f0f4', '#27406e', '#ffffff'), [-600, -900], { edge: 0.06 });
    for (const side of [-1, 1]) part(c, capsule([side * 130, 176], [-side * 150, 262], 10), SHELL.day.joint, [-600, -900]);
    part(c, even([[-190, 126, 1], [-160, 96], [40, 90], [250, 112], [262, 126, 1]], 50), matter('#e6b05a', '#fff0c0', '#8a5a4a', '#ffffff'), [-600, -900]);
    part(c, even([[-250, 100, 1], [-196, 44], [-90, 38, 1], [-78, 100, 1]], 50), SHELL.day.joint, [-600, -900], { edge: 0.08 });
    part(c, limb(spline([[-190, 44], [-176, 8], [-116, 8], [-100, 42]], 12), [11, 11], 24), matter('#c98a3a', '#ffe19a', '#5e3346'), [-600, -900]);
    handS(c, -146, -26, 0.7, { who: SHELL.day, pose: 'closed', angle: Math.PI / 2, arm: 0, lamp: [-600, -900] });
    part(c, oval([152, 26], 34, 30), SHELL.day.joint, [-600, -900]);
  },
  function frying(c) {
    form(c, plank(-330, 206, 660, 60, 6), '#4b3d80', sh(-300, 206, 300, 240, '#8d7fc8', 0.7));
    skillet(c, 60, 204, 300, { lamp: [-600, -900] });
    part(c, even([[-60, 118], [0, 100], [80, 106], [150, 96], [190, 120], [120, 138], [-10, 138]], 60), matter('#efe6da', '#ffffff', '#a99cc6', '#ffffff'), [-600, -900]);
    part(c, oval([62, 104], 34, 20), matter('#eaa12e', '#ffe9a0', '#b3562e', '#fffbe2'), [-600, -900], { edge: 0.1 });
    part(c, capsule([-150, 20], [-150, 118], 15), SHELL.day.joint, [-600, -900]);
    handS(c, -150, -20, 0.72, { who: SHELL.day, pose: 'closed', angle: Math.PI / 2, arm: 0, lamp: [-600, -900] });
    part(c, oval([152, 16], 34, 30), SHELL.day.joint, [-600, -900]);
  },
];
const flips = (s) => ({
  body: [s.w('chasing') - 0.1, s.w('same') - 0.05, s.w('prize') + 0.12, s.w('robot') - 0.12, s.w('any', 1) - 0.1],
  task: [s.w('chasing') + 0.25, s.w('same') + 0.35, s.w('prize') + 0.5, s.w('robot') + 0.3, s.w('task') - 0.12],
});
const FLIP = 0.34;
/** A picture of the flip book as it shows through the paper, 740 × 290 with its origin in the middle of the upper edge */
const faint = (key, draw) => art(`through the paper ${key}`, 740, 290, (c) => {
  c.translate(370, 0);
  draw(c);
});
/** As soon as the last page lies, the camera leans in on the one brain */
const book = (ctx, t, s, options) => leanIn(ctx, EAR, t, s.w('task') + 0.1, 0.015, (c) => pages(c, t, s, options));
function pages(ctx, t, s, { mind = true } = {}) {
  ctx.drawImage(bookWall(), -100, -100);
  const { left, mid, right, rows } = BOOK;
  const { body, task } = flips(s);
  form(ctx, [[left + 10, 900], [right + 30, 900], [right + 150, 1010], [left + 120, 1010]], null, sh(0, 880, 0, 1010, '#0a0b30', 0.8));
  form(ctx, plank(left - 20, rows[0] - 20, right - left + 40, rows[3] - rows[0] + 40, 18), '#1c1a52', sh(left, 100, left + 700, 400, '#5f56a8', 0.7));
  for (let i = 4; i >= 1; i--) for (const [x, dir] of [[mid, 1], [mid, -1]]) form(ctx, plank(dir > 0 ? x : left - i * 4, rows[0] - 2 + i, right - mid + (dir > 0 ? i * 4 : -16 + i * 4), rows[3] - rows[0], 5), i % 2 ? '#b8accb' : '#d9cfdb');
  const middle = (mid + right) / 2;
  /** One strip of the right page with its picture, or the back of a strip on the left */
  const strip = (row, draw) => {
    const [top, bottom] = [rows[row], rows[row + 1] - 6];
    part(ctx, plank(mid, top, right - mid, bottom - top, 5), PAPER, DESK, { edge: 0, wrap: 0.6, dark: 0.3 });
    ctx.save();
    ctx.beginPath();
    ctx.rect(mid, top, right - mid, bottom - top);
    ctx.clip();
    ctx.translate(middle, top);
    draw?.(ctx);
    ctx.restore();
  };
  /** through = the picture on its front, it shows through the paper mirrored and pale until words are printed there */
  const backOf = (row, text, a = 1, through = null) => {
    const [top, bottom] = [rows[row], rows[row + 1] - 6];
    part(ctx, plank(left, top, mid - left, bottom - top, 5), PAPER, DESK, { edge: 0, wrap: 0.7, dark: 0.3 });
    if (through) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(left, top, mid - left, bottom - top);
      ctx.clip();
      ctx.globalAlpha *= 0.3 * (text ? 1 - a : 1);
      ctx.translate((left + mid) / 2, top);
      ctx.scale(-1, 1);
      ctx.drawImage(through, -370, 0, 740, 290);
      ctx.restore();
    }
    if (text) type(ctx, text, (left + mid) / 2 + 20, (top + bottom) / 2 + 50, { size: 146, align: 'center', color: '#1b1f55', a });
  };
  // head
  strip(0, (c) => {
    part(c, capsule([0, 210], [0, 290], 46), SHELL.day.joint, [-600, -900]);
    if (mind) mindDisc(c, EAR[0] - middle, EAR[1] - rows[0], EAR[2], { on: 1, turn: t * 0.5, lamp: [-600, -900] });
  });
  backOf(0, 'ONE BRAIN', at(t, s.w('one brain') - 0.1, 0.35, s2), faint('disc', (c) => {
    mindDisc(c, 0, 130, EAR[2], { on: 0.4, lamp: [-600, -900] });
    part(c, capsule([0, 226], [0, 290], 46), SHELL.day.joint, [-600, -900]);
  }));
  // body and task: they turn as wild as they like, the head stays
  [[1, body, TORSOS, 'ANY ROBOT', 3], [2, task, TASKS, 'ANY TASK', 4]].forEach(([row, starts, pictures, words, wordsFrom]) => {
    const done = starts.filter((start) => t >= start + FLIP).length;
    const running = starts.findIndex((start) => t >= start && t < start + FLIP);
    const shown = running >= 0 ? running + 1 : done;
    strip(row, pictures[shown % 3]);
    const shine = (i) => faint(`${words} ${(i + 3) % 3}`, pictures[(i + 3) % 3]);
    backOf(row, done > wordsFrom ? words : '', 1, shine(done - 1));
    if (running < 0) return;
    const angle = Math.PI * s2(lin(starts[running], starts[running] + FLIP, t));
    const wide = Math.cos(angle);
    const lift = 46 * Math.sin(angle);
    ctx.save();
    ctx.translate(mid, 0);
    ctx.transform(Math.abs(wide) < 0.03 ? 0.03 * Math.sign(wide || 1) : wide, (-lift / (right - mid)) * 1, 0, 1, 0, 0);
    if (wide > 0) {
      ctx.translate(-mid, 0);
      strip(row, pictures[running % 3]);
    } else {
      ctx.scale(-1, 1);
      ctx.translate(-mid, 0);
      backOf(row, running >= wordsFrom ? words : '', 1, shine(running));
    }
    ctx.restore();
    ctx.save();
    ctx.globalAlpha *= 0.4 * Math.sin(angle);
    form(ctx, plank(wide > 0 ? mid : left, rows[row], right - mid, rows[row + 1] - rows[row]), null, sh(mid, 0, mid + (wide > 0 ? 1 : -1) * 700, 0, '#1b1f55', 0.8));
    ctx.restore();
  });
  // the spine with its rings
  form(ctx, plank(mid - 26, rows[0], 52, rows[3] - rows[0] - 6), null, sh(mid + 40, 0, mid - 4, 0, '#7d72b2', 0.6), sh(mid - 40, 0, mid + 4, 0, '#7d72b2', 0.6));
  for (let y = rows[0] + 26; y < rows[3] - 20; y += 44) part(ctx, limb(spline([[mid - 24, y + 5], [mid - 14, y - 9], [mid + 14, y - 9], [mid + 24, y + 5]], 12), [5, 5], 24), STEEL, DESK, { edge: 0.2 });
  // the man who turns the pages
  const turning = [...body, ...task].reduce((most, start) => Math.max(most, Math.sin(Math.PI * lin(start - 0.1, start + FLIP + 0.1, t))), 0);
  pool(ctx, 204, 902, 150, 18, 0.6);
  personS(ctx, 156, 900, 520, { ...CAST.pathak, t, arms: 'open', act: 0.35 + 0.55 * turning, turn: 0.6, nod: 0.3, l: 0.5, r: 1 });
  part(ctx, plank(78, 832, 290, 52, 6), matter('#c99a46', '#ffe9a0', '#6e4630', '#fff8dc'), DESK, { edge: 0.04 });
  type(ctx, 'DEEPAK PATHAK', 223, 868, { size: 28, font: 'sans', weight: 700, sp: 1.6, align: 'center', color: '#1b1a3a' });
}
/** The disc of the humanoid stays, the book closes round it. It is so quick that the grain may grow with the flight: new grain for every size took four seconds a frame */
const discToBook = () => calm({
  k: 'fn', lead: 0.5, dur: 1.25,
  fn(ctx, u, before, after, t) {
    flight(ctx, u, before, after, {
      a: MOUNTS[3], b: EAR, m: [1080, 420, 250],
      edge: (r) => plank(-r * 1.02, -r * 1.02, r * 2.04, r * 2.04, r * 0.4),
      // both pictures have a disc of their own, this one leads from one to the other
      carrier: (c, [x, y, r], v) => ghostDisc(c, lin(0, 0.12, v) * (1 - lin(0.88, 1, v)), [x, y, r], { turn: t * 0.5, lamp: [x - 700, y - 700] }),
    });
  },
}, 1);

// ── 4.12, 4.13: too fast to catch, and everybody tries ──
const FAST = { x: 800, y: 500, r: 560, flat: 0.44, thick: 54 };
const WHIRL = (t) => t * 3.3; // radians
const CROWD = { push: [0.3, 1.45, 2.6, 3.75, 4.9], ride: [0.9, 2.4, 3.9, 5.4] };
/** The one who comes too late: he runs, reaches out, touches nothing and dives into the sand */
function latecomer(ctx, t, s) {
  const [reach, miss] = [s.w('may') - 0.1, s.w('hard') + 0.02];
  const run = lin(s.a, miss, t);
  const flying = lin(miss, miss + 0.5, t);
  const land = miss + 0.5;
  const x = mix(2160, 1500, run) - 210 * flying - 70 * c3(lin(land, land + 0.7, t));
  const y = 868 - 120 * 4 * flying * (1 - flying) * 0.7;
  const [fall, grab] = [s2(flying), s2(lin(reach, miss, t))];
  if (t > land) for (let i = 0; i < 46; i++) { // the sand he throws up
    const random = prng(700 + i);
    const [aim, power, size] = [-0.25 - 2.6 * random(), 300 + 620 * random(), 3 + 9 * random()];
    const u = (t - land) / (0.5 + 0.35 * random());
    if (u >= 1) continue;
    form(ctx, oval([x - 150 + Math.cos(aim) * power * u * 0.6, 872 + Math.sin(aim) * power * u * 0.8 + 700 * u * u * 0.6], size * (1 - 0.4 * u), size * (1 - 0.4 * u), 0, 12), i % 3 ? '#d6bcc6' : '#fff0e2');
  }
  pool(ctx, x - 20, 884, mix(120, 300, fall), 22, 0.6);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-1.42 * fall);
  ctx.translate(0, 70 * fall);
  robotS(ctx, 0, 0, 620, {
    who: SHELL.moon, lamp: MOONLAMP, flip: true, bow: 0.24, eye: mix(1, 0.3 + 0.7 * Math.abs(Math.sin(t * 6)), fall), mind: 0.4, ph: run * 3.1, amp: 1 - fall, nod: -0.3 * fall, light: { edge: 0.06 },
    // in the end the hands lie in the sand ahead of the head
    near: { to: [mix(mix(200, 330, grab), 150, fall), mix(mix(-560, -820, grab), -1130, fall)], pose: 'reach' }, far: { to: [mix(mix(120, 300, grab), 60, fall), mix(mix(-600, -760, grab), -1150, fall)], pose: 'reach' },
  });
  ctx.restore();
}
/** plate, track, grown, between as in playground(). loose 1 → 0 = the pushers run up and the riders jump on · off 0..1 = the riders jump off to all sides */
function race(ctx, t, s, { hub = FAST, late = true, plate: aloft = null, track = 1, grown = 1, loose = 0, off = 0, between = null } = {}) {
  const [risen, gone] = [lin(0.62, 0.92, hub.flat), lin(FAST.flat, 0.62, hub.flat)]; // on the way up the dents turn round and the skyline leaves over the upper edge
  if (risen < 1) ground(ctx);
  if (risen > 0) {
    ctx.save();
    ctx.globalAlpha *= risen;
    ground(ctx, { above: true });
    ctx.restore();
  }
  if (gone < 1) {
    ctx.save();
    ctx.translate(-120 + osc(t, 6, 2), -40 - 300 * gone);
    ctx.scale(1.12, 1.12);
    skyline(ctx, t);
    ctx.restore();
  }
  halo(ctx, hub.x, hub.y, 1200, P.c2, 0.4, { flat: 0.6, grain: 0.6 });
  between?.();
  roundabout(ctx, t, {
    hub, plate: aloft, track, grown, angle: WHIRL(t), speed: 1 - loose, h: 400, quick: true,
    pushers: loose < 0.95 ? CROWD.push.map((slot) => ({ slot, far: 1 + 2.4 * loose })) : [],
    riders: CROWD.ride.map((slot, i) => ({ slot, u: 1 - clamp(1.25 * Math.max(loose, off) - 0.05 * i), from: [hub.x + 1500 * Math.cos(slot + WHIRL(t)), 200] })),
  });
  if (late) latecomer(ctx, t, s);
}
const bookToRace = (next) => ({
  k: 'fn', lead: 0.45, dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const v = q4(lin(0, 0.8, u));
    const open = s2(lin(0.06, 0.62, u));
    const share = s2(lin(0.1, 0.8, u));
    // the disc of the book is the only one there is: it grows, lies down on the sand, and only then they all come
    race(ctx, t, next.s, {
      plate: { x: mix(EAR[0], FAST.x, v), y: mix(EAR[1], FAST.y, v), r: Math.exp(mix(Math.log(EAR[2]), Math.log(FAST.r), share)), flat: mix(1, FAST.flat, share), thick: FAST.thick * share, turn: WHIRL(t), glow: lin(0, 0.3, u), alpha: lin(0, 0.1, u) },
      track: lin(0.5, 0.9, u), grown: lin(0.78, 1, u), loose: 1 - s2(lin(0.5, 1, u)), late: u > 0.7,
      between() { // the book falls towards us and over the lower edge
        if (open < 1) scaled(ctx, 960 - 960 * mix(1, 1.35, open), 1480 * open ** 1.4 - 120 * open, mix(1, 1.35, open), (c) => book(c, t, s, { mind: u < 0.12 }));
      },
    });
    return undefined;
  },
});

const PIT = [960, 480, 250];
/** The other roundabouts: x, y, r, direction, colour of the disc */
const RIVALS = [[236, 170, 200, -1], [1690, 150, 210, 1], [210, 800, 200, 1], [1730, 800, 214, -1], [960, 1130, 190, -1], [960, -150, 170, -1]];
const RIVAL_LOOK = ['#d99b3a', '#8f7fe0', '#3fa08c', '#c9c4e6', '#e08a4c', '#6f9ae6', '#b06ab0'].map((colour) => matter(colour, '#fff3d6', '#232058', '#ffffff'));
/** seen = how far round the middle we can look while the picture opens: what lies beyond is left out */
function fromAbove(ctx, t, s, { seen = Infinity } = {}) {
  ground(ctx, { above: true });
  halo(ctx, PIT[0], PIT[1], 900, P.c2, 0.35, { grain: 0.6 });
  const start = s.w('nobody');
  RIVALS.forEach(([x, y, r, dir], i) => {
    if (Math.hypot(x - PIT[0], y - PIT[1]) - 1.8 * r > seen) return;
    const began = start - 0.35 + 0.16 * i;
    const angle = dir * (1.1 * Math.max(0, t - began) ** 1.7 + i);
    sprayRings(ctx, t, [x, y, r], dir, 0.75 * lin(began, began + 0.8, t), i);
    turntable(ctx, [x, y, r], angle, dir, RIVAL_LOOK[i], 4, 350 + 14 * (i % 3), t, began);
  });
  sprayRings(ctx, t, PIT, 1, 1, 9);
  platter(ctx, ...PIT, { on: 1, turn: WHIRL(t), rings: 4, lamp: MOONLAMP });
  for (let i = 0; i < 6; i++) spoke(ctx, PIT, WHIRL(t) + (i / 6) * TURN, STEEL);
  crowdT(ctx, PIT, WHIRL(t), 1, 6, 420, 1);
}
/** Rings of sand that fly off a turning disc: ridges that widen and fade */
function sprayRings(ctx, t, [x, y, r], dir, a, seed) {
  if (a <= 0) return;
  const random = prng(60 + seed);
  for (let k = 0; k < 16; k++) { // sickles of sand, thrown off along the turn
    const [phase, around, wide] = [random(), random() * TURN, 0.5 + 0.7 * random()];
    const u = (t * 0.9 + phase) % 1;
    const start = around + dir * (1.1 * u + t * 0.5);
    const long = r * (1.36 + 0.62 * u);
    const thick = r * 0.055 * Math.sin(Math.PI * u) * a;
    /** Its outer or its inner edge: thick in the middle, thin at both ends */
    const edge = (side) => Array.from({ length: 23 }, (_, i) => {
      const [turn, far] = [start + (dir * wide * i) / 22, long + (30 * i) / 22 + side * thick * (0.12 + 0.88 * Math.sin((Math.PI * i) / 22))];
      return [x + Math.cos(turn) * far, y + Math.sin(turn) * far];
    });
    const sickle = [...edge(1), ...edge(-1).reverse()];
    form(ctx, sickle.map(([px, py]) => [px + 7, py + 7]), 'rgba(24,18,66,.42)');
    form(ctx, sickle, k % 2 ? '#c9aebd' : '#e6d3d6');
  }
  for (let i = 0; i < 46; i++) {
    const [phase, around, far, size] = [random(), random() * TURN, 0.4 + 0.6 * random(), 3 + 6 * random()];
    const u = (t * 1.3 + phase) % 1;
    const turn = around + dir * (0.8 * u + t * 0.4);
    form(ctx, oval([x + Math.cos(turn) * r * (1.3 + far * u), y + Math.sin(turn) * r * (1.3 + far * u)], size * (1 - u) * Math.min(1, a * 1.4), undefined, 0, 10), i % 3 ? '#d6bcc6' : '#fff0e2');
  }
}
function spoke(ctx, [x, y, r], angle, light) {
  part(ctx, capsule(towards([x, y], angle, r * 0.6), towards([x, y], angle, r * 0.95), r * 0.034), light, MOONLAMP, { edge: 0.2 });
}
/** What does not turn with the disc: its shadow, its rim and its light */
const rivalDisc = ([x, y, r], light) => art(`rival disc ${x} ${y}`, r * 2.8, r * 2.8, (c) => {
  c.translate(r * 1.4 - x, r * 1.4 - y);
  pool(c, x + 14, y + 20, r * 1.14, r * 1.14, 0.6);
  part(c, oval([x, y], r * 1.06), SHELL.moon.joint, MOONLAMP, { edge: 0.05 });
  part(c, oval([x, y], r), light, MOONLAMP, { edge: 0.04, wrap: 0.5 });
  part(c, oval([x, y], r * 0.5), SHELL.moon.joint, MOONLAMP, { edge: 0.05 });
});
function turntable(ctx, [x, y, r], angle, dir, light, crew, h, t, began) {
  ctx.drawImage(rivalDisc([x, y, r], light), x - r * 1.4, y - r * 1.4, r * 2.8, r * 2.8);
  for (let i = 0; i < 3; i++) form(ctx, put(plank(-8, -r * 0.98, 16, r * 0.42, 6), [x, y], angle + (i / 3) * TURN), light.dark);
  for (let i = 0; i < 6; i++) spoke(ctx, [x, y, r], angle + (i / 6) * TURN, STEEL);
  crowdT(ctx, [x, y, r], angle, dir, crew, h, lin(began - 0.5, began + 0.3, t));
}
const TOP = { h: 420, box: 480, steps: 4, lamps: 8 };
/** Somebody who pushes, seen from above: kept as a picture for every step of his walk and every side the moon can come from, because thirty of them turn at once. He looks to the right */
const pusherT = (dir, step, side) => art(`pusher from above ${dir} ${step} ${side}`, TOP.box / 2, TOP.box / 2, (c) => {
  const from = (side / TOP.lamps) * TURN;
  c.scale(0.5, 0.5);
  robotT(c, TOP.box / 2, TOP.box / 2, TOP.h, { who: SHELL.hall, lamp: [TOP.box / 2 + 1500 * Math.cos(from), TOP.box / 2 + 1500 * Math.sin(from)], ph: step / TOP.steps, amp: 1, mind: 1, left: { to: [196, dir > 0 ? -70 : -96], pose: 'grab' }, right: { to: [196, dir > 0 ? 96 : 70], pose: 'grab' } });
}, 2);
/** Robots from above who push in the direction dir. come 0..1 = they run to their places */
function crowdT(ctx, [x, y, r], angle, dir, count, h, come) {
  if (come <= 0) return;
  for (let i = 0; i < count; i++) {
    const around = angle + (i / count) * TURN;
    const spot = towards([x, y], around, r * mix(2.4, 1.2, s2(come)));
    if (spot[0] < -130 || spot[0] > W + 130 || spot[1] < -130 || spot[1] > 1210) continue;
    pool(ctx, spot[0] + 16, spot[1] + 22, h * 0.16, h * 0.14, 0.55);
    const way = around + (dir * Math.PI) / 2;
    const step = Math.floor((((Math.abs(angle) * r * 1.2) / (0.56 * h) + i * 0.3) % 1) * TOP.steps);
    const side = Math.round(((Math.atan2(MOONLAMP[1] - spot[1], MOONLAMP[0] - spot[0]) - way) / TURN) * TOP.lamps);
    ctx.save();
    ctx.translate(...spot);
    ctx.rotate(way);
    ctx.scale(h / TOP.h, h / TOP.h);
    ctx.drawImage(pusherT(dir, step, ((side % TOP.lamps) + TOP.lamps) % TOP.lamps), -TOP.box / 2, -TOP.box / 2, TOP.box, TOP.box);
    ctx.restore();
  }
}
/** The camera climbs until it looks straight down on the disc */
const upAbove = (next) => ({
  k: 'fn', lead: 0.6, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const v = s2(u);
    const hub = { x: mix(FAST.x, PIT[0], v), y: mix(FAST.y, PIT[1], v), r: mix(FAST.r, PIT[2], v), flat: mix(FAST.flat, 1, s2(lin(0, 0.8, u))), thick: FAST.thick * (1 - v) };
    const open = s2(lin(0.42, 0.74, u));
    if (open < 1) race(ctx, t, s, { hub: { ...hub, flat: Math.min(hub.flat, 0.97) }, late: u < 0.2, off: lin(0.02, 0.46, u) }); // nobody may stand in the middle when it opens there
    if (u < 0.55) { // the late one stays behind in the sand
      ctx.save();
      ctx.translate(500 * v, 700 * v);
      if (u >= 0.2) latecomer(ctx, t, s);
      ctx.restore();
    }
    if (open > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(hub.x, hub.y, 60 + 1300 * open, 0, 7);
      ctx.clip();
      scaled(ctx, hub.x - (PIT[0] * hub.r) / PIT[2], hub.y - (PIT[1] * hub.r) / PIT[2], hub.r / PIT[2], (c) => fromAbove(c, t, next.s, { seen: ((60 + 1300 * open) * PIT[2]) / hub.r }));
      ctx.restore();
    }
    return undefined;
  },
});

export { fromAbove, PIT };
export default (T, onwards) => [
  { id: '4.08', draw: playground, out: discToHand },
  { id: '4.09', draw: lab, out: discToBook },
  { id: '4.11', draw: book, out: bookToRace },
  { id: '4.12', draw: race, out: upAbove },
  { id: '4.13', draw: fromAbove, out: onwards },
];
export { discToRoundabout };
