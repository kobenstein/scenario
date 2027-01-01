// The giant as one thing: where he stands, what he does, how he is drawn. In the light, as a flat silhouette, as a blueprint or made of glass.
import { form, halo, lin, mix, mixHex, orb, P, rgba, s2, scaled, sh, trace, unit } from '../../../../bausatz/index.mjs';
import { PERSON, SOFTWARE } from './look.mjs';
import { doorOn } from './robot_door.mjs';
import { handPoints } from './robot_hand.mjs';
import { chestField, dots, HELMET, partsOf, TORSO } from './robot_parts.mjs';
import { SHOULDER, skeleton, WAIST } from './robot_rig.mjs';
import { edge, floorShade, LEFT, RIGHT, side } from './robot_skin.mjs';
import { mix3, outlineOf, rowAt, skinOf, stack } from './robot_solid.mjs';

/**
 * The giant: giant(ctx, x, y, h, options), (x, y) = the spot on the floor where he stands or stood, h = his height standing.
 *
 * Turning: yaw in degrees, 0 = he faces us, 90 = to the right, 180 = away, −90 = to the left · turn, nod, tilt −1..1 = his head alone: to the right, up, to the side
 * Body: bow = forward in radians (1.4 = touches his feet) · lean = to the side in radians · crouch, sit, fours 0..1 · seat = height of the seat in units (chair of a person 83, kerb 25)
 *   tip = falls over forwards as a whole, radians, 1.5 = lies on his face · wide 0..1 = legs apart · sway = weight to the side, units
 * Walk: ph = distance / (GIANT_STRIDE * h), amp 0..1 = how much he walks. Then his feet stay where they touch the floor.
 * Arms: left, right = the arm at that side of the picture while he faces us, one of ARM or your own, see ARM. null = they hang, lie on his thighs or carry him.
 * Face: eyes 0..1 = two warm points, only when a person is inside · think 0..1 = three cyan dots · both 0 = dark
 * Chest: chest = options of chestDoor(), or fn(ctx) that draws on the flat field in the middle of his chest, origin there, in his units
 * Light: l, r = light from the left and right, shade 0..1: .55 = day, 1 = his front lies in the shadow, light against us · light = its colour · shell = another SHELL
 * mode = 'solid' · 'flat' with tint · 'blueprint' (or 'plan') with power 0..1 = his joints light up from the feet to the head, heart 0..1 = a warm light in the chest, paper = colour behind the lines
 *   'glass' with level 0..1 = how high the cyan stands in him, inside(ctx) = drawn in him, in his units
 * only = ['head', 'torso', 'legs', 'left', 'right'] draws just these
 * close = true: for a look from near by. Every pad of his fingers gets its own light and shadow, arms and hands throw their shadow on his legs too, the cup of a shoulder goes up with a raised arm
 * throat 0..1 = how much one sees of his dark neck in the collar and of its shadow, 1 as ever. When he comes down on us from above with his head back, the rest of it is a crescent that looks like a grin: then 0
 * ground 0..1 = the short dark at his soles. It falls away from the light: to the side by l and r, towards us from shade .5 on. cast = [x, z] turns it by hand, in units.
 * Lens: eye = height of our eyes in his units (430 = in front of his belly, 1500 = we look down at him), far = our distance (smaller = more perspective) · t moves him a little
 */
export function giant(ctx, x, y, h, options = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const pose = skeleton(options);
    if (options.ground) contact(c, pose, options.ground, options);
    const { chest } = options;
    const onChest = typeof chest === 'object' && chest ? (q, { at, tone }) => doorOn(q, (u, v, out = 0) => at(DOOR * u, DOOR * v, DOOR * out), { tone, ...chest }) : chest && ((q, { matrix }) => {
      q.save();
      q.transform(...matrix);
      chest(q);
      q.restore();
    });
    const parts = partsOf(pose, { ...options, chest: onChest });
    ({ solid, flat, plan, blueprint: plan, glass })[options.mode ?? 'solid'](c, parts, pose, options);
  });
}
const DOOR = 0.92; // his chest door is 92 units wide

const solid = (c, parts) => {
  for (const { paint } of parts) paint(c);
};

/** One flat colour, against a window or as his shadow */
function flat(c, parts, { see, head }, { tint = P.navy, eyes = 0, think = 0, t = 0 }) {
  for (const { lines } of parts) for (const line of lines) form(c, line, tint);
  dots(c, see, head, { eyes, think, t });
}

/** Blueprint: thin lines, the parts in front hide those behind. His joints are marked, power lights them from below. */
function plan(c, parts, pose, { power = 0, heart = 0, paper = P.ultra, eyes = 0, think = 0, t = 0 }) {
  const { see, torso, head } = pose;
  const hair = 1.7 / Math.max(0.7, unit());
  const ink = '#bfe0ff';
  c.save();
  c.lineJoin = 'round';
  const stroke = (line, alpha, width, dash = []) => {
    c.strokeStyle = rgba(ink, alpha);
    c.lineWidth = width;
    c.setLineDash(dash);
    c.beginPath();
    trace(c, line);
    c.stroke();
  };
  for (const { lines, kind, glass: visor } of parts) {
    for (const line of lines) {
      form(c, line, kind === 'joint' ? mixHex(paper, P.night, 0.35) : paper);
      if (kind !== 'joint') form(c, line, rgba(ink, 0.05));
      stroke(line, kind === 'joint' ? 0.55 : 0.95, kind === 'joint' ? hair : 1.5 * hair);
    }
    if (kind === 'body') for (const y of [-306, -160, -60]) stroke(outlineOf(see, stack(torso, [rowAt(TORSO, y)])), 0.3, 0.8 * hair, [6, 5]);
    if (kind === 'head') {
      stroke(outlineOf(see, stack(head, [rowAt(HELMET, 66)])), 0.3, 0.8 * hair, [6, 5]);
      if (visor) form(c, visor, mixHex(paper, P.night, 0.6));
      if (visor) stroke(visor, 0.95, 1.5 * hair);
      dots(c, see, head, { eyes, think, t });
    }
  }
  c.setLineDash([]);
  if (heart > 0) {
    const [x, y] = see(torso.at(0, -176, 130));
    halo(c, x, y, 120, PERSON.base, 0.8 * heart);
    form(c, (q) => q.arc(x, y, 13, 0, 7), rgba(P.g0, heart), orb(3, 5, 16, PERSON.base, 0.7 * heart));
  }
  for (const { x, y, on } of jointsOf(pose, power)) {
    if (on > 0) halo(c, x, y, 58, SOFTWARE.base, 0.95 * on);
    form(c, (q) => q.arc(x, y, 15, 0, 7), mixHex(paper, SOFTWARE.base, 0.85 * on));
    c.strokeStyle = on > 0 ? mixHex(ink, SOFTWARE.lit, on) : ink;
    c.lineWidth = 1.5 * hair;
    c.beginPath();
    c.arc(x, y, 15, 0, 7);
    for (const [dx, dy] of [[1, 0], [0, 1]]) for (const way of [-1, 1]) {
      c.moveTo(x + way * dx * 10, y + way * dy * 10);
      c.lineTo(x + way * dx * 23, y + way * dy * 23);
    }
    c.stroke();
    form(c, (q) => q.arc(x, y, 4 + 2.5 * on, 0, 7), on > 0 ? mixHex(ink, SOFTWARE.lit, on) : ink);
  }
  c.restore();
}

/** Clear glass: we look into him. The cyan stands in him like water. */
function glass(c, parts, pose, { level = 0, inside = null, l = 1, r = 0.4, light = '#eaf6ff', eyes = 0, think = 0, t = 0 }) {
  const lines = parts.flatMap((part) => part.lines);
  const whole = (q) => lines.forEach((line) => trace(q, line));
  form(c, whole, rgba('#a9c8f5', 0.17), (q) => {
    if (level > 0) {
      const top = -930 * level;
      const wave = (x) => top + (5 * Math.sin(x / 46 + 2.1 * t) + 3 * Math.sin(x / 21 - 3.3 * t)) * lin(0, 0.05, level) * lin(1, 0.96, level);
      const surface = Array.from({ length: 41 }, (_, i) => [-420 + 21 * i, wave(-420 + 21 * i)]);
      form(q, [...surface, [420, 60], [-420, 60]], rgba(SOFTWARE.base, 0.62), sh(0, 40, 0, mix(40, top, 0.8), SOFTWARE.dark, 0.75), sh(0, top, 0, top + 70, SOFTWARE.lit, 0.55));
      q.strokeStyle = rgba(P.c0, 0.9);
      q.lineWidth = 3;
      q.beginPath();
      trace(q, surface, false);
      q.stroke();
    }
    inside?.(q);
  });
  c.save();
  for (const { lines: own, kind, glass: visor } of parts) {
    for (const line of own) {
      if (kind === 'joint') form(c, line, rgba('#123a86', 0.28));
      c.strokeStyle = rgba('#cfe4ff', kind === 'joint' ? 0.25 : 0.5);
      c.lineWidth = 1.4;
      c.beginPath();
      trace(c, line);
      c.stroke();
      if (kind === 'joint') continue;
      const deep = kind === 'body' ? 46 : 20;
      form(c, line, null, side(line, LEFT, deep, light, 0.5 * l).grain, side(line, RIGHT, deep, light, 0.5 * r).grain);
      edge(c, line, LEFT, kind === 'body' ? 7 : 4, light, 0.95 * l);
      edge(c, line, RIGHT, kind === 'body' ? 7 : 4, light, 0.95 * r);
    }
    if (kind === 'head') {
      if (visor) form(c, visor, rgba('#0b1030', 0.72));
      dots(c, pose.see, pose.head, { eyes, think, t });
    }
  }
  c.restore();
}

/** The short shadow at whatever carries him: his soles, his toes, his knees. It falls away from the light, like the long one of castShadow. */
function contact(c, { see, legs }, alpha, options) {
  const spots = legs.flatMap(({ foot, knee }) => {
    const [heel, toes] = [foot.at(0, 0, -44), foot.at(0, 0, 100)];
    return [
      { from: mix3(heel, toes, lin(-10, -90, heel[1]) * 0.8), to: toes, radius: 50, share: lin(-90, -10, toes[1]) },
      { from: knee, to: knee, radius: 48, share: lin(-130, -70, knee[1]) },
    ];
  });
  floorShade(c, see, spots, alpha, options);
}

const jointsOf = ({ see, torso, pelvis, legs, arms }, power = 0) => {
  const spots = [
    ...legs.map(({ ankle }) => ankle), ...legs.map(({ knee }) => knee), ...legs.map(({ hip }) => hip), pelvis.at(0, -50, 100),
    ...arms.map(({ wrist }) => wrist), ...arms.map(({ elbow }) => elbow), ...arms.map(({ shoulder }) => shoulder), torso.at(0, -362, 40),
  ];
  return spots.map((spot, i) => {
    const [x, y] = see(spot);
    return { x, y, on: s2(lin(i, i + 1.6, power * (spots.length + 0.6))) };
  });
};

/**
 * Where his parts lie in the picture, for the same arguments as giant(). Every point is [x, y], scale = pixels per unit there.
 * hands.left, hands.right = { grip, palm, tips: [thumb … little finger], wrist, elbow, shoulder, angle: which way the fingers point, scale }
 * shoulders.left, .right = top of the shoulder, a small figure sits there · knees, feet = { heel, toe, ankle } · head = { x, y, r }, eyes = [left, right]
 * chest = { x, y, scale, seen 0..1, spot(x, y, out) } = middle of the chest door, spot() in units of it · back = { x, y, seen } · waist · joints = all of them from the feet to the head, { x, y }
 */
export function giantAt(x, y, h, options = {}) {
  const pose = skeleton(options);
  const { see, torso, head, legs, arms, pelvis } = pose;
  const k = h / 1000;
  const put = ([px, py]) => [x + k * px, y + k * py];
  const at = (point) => put(see(point));
  const names = ['left', 'right'];
  const both = (list, make) => Object.fromEntries(names.map((name, i) => [name, make(list[i], i)]));
  const field = chestField(see, torso);
  const skin = skinOf(see, head, HELMET);
  const [middle, crown] = [see(head.origin), see(head.at(0, -92, 0))];
  const behind = skinOf(see, torso, TORSO);
  return {
    hands: both(arms, (arm) => {
      const { grip, palm, tips } = handPoints(arm);
      const [from, to] = [at(arm.wrist), at(grip)];
      return { grip: to, palm: at(palm), tips: tips.map(at), wrist: from, elbow: at(arm.elbow), shoulder: at(arm.shoulder), angle: Math.atan2(to[1] - from[1], to[0] - from[0]), scale: k * see(grip)[2] };
    }),
    shoulders: both([-1, 1], (one) => at(torso.at(one * (SHOULDER[0] - 8), SHOULDER[1] - WAIST - 62, 0))),
    knees: both(legs, ({ knee }) => at(knee)),
    feet: both(legs, ({ foot, ankle }) => ({ heel: at(foot.at(0, 0, -80)), toe: at(foot.at(0, 0, 136)), ankle: at(ankle) })),
    head: { x: x + k * middle[0], y: y + k * middle[1], r: k * Math.hypot(crown[0] - middle[0], crown[1] - middle[1]) },
    eyes: [-24, 24].map((degrees) => put(skin.on(0, degrees, 2))),
    chest: { x: put(field.at(0, 0))[0], y: put(field.at(0, 0))[1], scale: k * DOOR, seen: field.seen, spot: (u, v, out = 0) => put(field.at(DOOR * u, DOOR * v, DOOR * out)) },
    back: { x: put(behind.on(180, 0, -200))[0], y: put(behind.on(180, 0, -200))[1], seen: s2(lin(88, 60, Math.abs(behind.beside(180)))) },
    waist: at(pelvis.at(0, -50, 0)),
    joints: jointsOf(pose).map((joint) => ({ x: x + k * joint.x, y: y + k * joint.y })),
  };
}
