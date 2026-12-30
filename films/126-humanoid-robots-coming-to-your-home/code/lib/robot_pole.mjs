// The robot on trial: a thin pole on wheels, almost a coat stand. A soft gripper on an arm that goes up, down and out, a small screen, a hook for a hat, a tag that says ON TRIAL.
import { form, halo, mix, mixHex, P, rgba, s2, scaled, sh, spline, trace, type } from '../../../../bausatz/index.mjs';
import { SHELL, SOFTWARE } from './look.mjs';
import { doorOn } from './robot_door.mjs';
import { floorShade, rubber, shell, tones } from './robot_skin.mjs';
import { add, lens, mix3, outlineOf, place, RAD, stack, tube } from './robot_solid.mjs';

/** Units: 1000 = floor to the top of the screen. It looks towards z, there the arm goes out. */
const PAINT = { dark: '#5b5f9c', base: '#c3c5e2', lit: '#f4f3ff', joint: '#232a5c', visor: '#0b1030' };
const MAST = [0, -8];
const RAIL = { low: -170, high: -800 }; // how far the arm travels
const WHEEL = 40;
const BASE = [[-74, 26, 0, 26], [-70, 58, 0, 58], [-60, 78, 0, 78], [-42, 88, 0, 88], [-24, 88, 0, 88], [-14, 80, 0, 80]];
const SCREEN = { wide: 168, high: 116 };

/** Everything in space for one set of options, see pole() */
function bonesOf({ yaw = 40, lift = 0.5, out = 0.3, droop = 0, look = 0, nod = 0, lean = 0, eye = 560, far = 3600, pitch = 0 }) {
  const see = lens({ eye, far, pitch });
  const body = place().in([0, 0, 0], { yaw: yaw * RAD }).in([0, -WHEEL, 0], { bow: lean }).in([0, WHEEL, 0]);
  const height = mix(RAIL.low, RAIL.high, lift);
  const wrist = body.at(0, height, mix(96, 470, out));
  const hand = body.in([0, height, mix(96, 470, out)], { bow: -1.35 * droop });
  const screen = body.in([0, -942, 14], { yaw: look * RAD, bow: -0.3 * nod });
  return { see, body, height, wrist, hand, screen };
}

/**
 * pole(ctx, x, y, h, options), (x, y) = the floor under its base, h = floor to the top of the screen, a little lower than a person.
 * yaw in degrees, 0 = the arm points at us, 90 = to the right · lift 0..1 = height of the arm · out 0..1 = how far it reaches · lean = tips when it brakes, radians, forwards
 * grip −1..1: 1 = closed, 0 = open like scissors, −1 = both fingers flat out · twist 0..1 = the fingers open up and down (0) or sideways (1) · droop 0..1 = the gripper hangs its head
 * holds(ctx) = a thing between the fingers, origin there, y down, in its units
 * screen(ctx, { w, h }) draws on its little screen, origin in the middle · shine 0..1 = how bright the screen is · look = degrees the screen turns, seen from its body, nod −1..1 = up
 * light 0..1 = the small lamp on the mast, lamp = its colour (cyan: software) · tag = text on the tag, null = none, spin = radians it has turned · hat(ctx) = hangs on the hook, origin at its tip, y down
 * door = null, or options of chestDoor(): the tiny door in the mast. Without `inside` a folded note lies behind it, note 0..1 = it slides out · roll = pixels it has rolled, turns the wheels
 * l, r, shade, light colour as in giant() (tone = { l, r, shade, light }) · tint = one flat colour, for a silhouette · ground 0..1 = the short shadow at its wheels, away from the light
 * only = ['base', 'mast', 'arm', 'gripper', 'screen', 'door', 'tag', 'hook'] draws just these, for a close-up take a large h · eye, far, pitch = the lens, see giant(): from below { eye: 40, far: 1100, pitch: 0.5 }
 */
export function pole(ctx, x, y, h, options = {}) {
  const { grip = 0, twist = 0, holds, screen: draw, shine = 0.7, light = 0, lamp = SOFTWARE.base, tag = 'ON TRIAL', spin = 0, hat, door = null, note = 0, roll = 0, tint = null, ground = 0, only } = options;
  const tone = tones({ shell: PAINT, light: PAINT.lit, l: 1, r: 0.3, shade: 0.5, ...options.tone });
  scaled(ctx, x, y, h / 1000, (c) => {
    const bones = bonesOf(options);
    const { see, body, height, wrist, hand, screen } = bones;
    const along = (a, b) => {
      const [p, q] = [see(a), see(b)];
      return [q[0] - p[0], q[1] - p[1]];
    };
    const parts = [];
    const part = (group, near, lines, paint) => parts.push({ group, near, lines: lines.flat(2).length ? lines : [], paint });
    const rod = (group, near, a, b, radii, soft, more = {}) => {
      const line = outlineOf(see, tube(a, b, radii, soft));
      part(group, near, [line], (q) => shell(q, line, tone, { along: along(a, b), girth: radii[0][1], ...more }));
    };
    const block = (group, near, where, rows, more = {}) => {
      const line = outlineOf(see, stack(where, rows));
      part(group, near, [line], (q) => shell(q, line, tone, { girth: 24, ...more }));
    };

    // base and wheels
    block('base', 0, body, BASE, { girth: 60, colour: mixHex(PAINT.base, PAINT.dark, 0.35) });
    for (const one of [-1, 1]) wheel(part, see, body, one, roll / (h / 1000), tone);
    // mast with its rail
    const [mx, mz] = MAST;
    rod('mast', 1, body.at(mx, -70, mz), body.at(mx, -905, mz), [[0, 11], [835, 10]], [0, 0]);
    const rail = [RAIL.low + 40, RAIL.high - 40].map((at) => see(body.at(mx, at, mz + 11)));
    if (body.axes[2][2] > 0.1) part('mast', 1.1, [], (q) => line(q, rail, 2.4, rgba(tone.joint, 0.55)));
    // arm: a carriage on the mast, three tubes that slide out of each other
    const [reach, away] = [mix(96, 470, options.out ?? 0.3), body.axes[2][2]];
    const front = away >= 0 ? 1 : -1; // is the arm on our side of the mast?
    block('arm', 1 + 0.5 * front, body.in([0, height, 0]), [[-34, 20, -4, 25, 3], [-31, 23, -4, 28, 3.4], [31, 23, -4, 28, 3.4], [34, 20, -4, 25, 3]], { colour: mixHex(PAINT.base, PAINT.dark, 0.5) });
    const joint = (z) => body.at(0, height, z);
    const third = (reach - 40) / 3;
    rod('arm', 1 + 0.6 * front, joint(18), joint(40 + third), [[0, 15], [22 + third, 15]], [0, 2]);
    rod('arm', 1 + 0.7 * front, joint(30 + third), joint(40 + 2 * third), [[0, 11.5], [10 + third, 11.5]], [0, 2]);
    rod('arm', 1 + 0.8 * front, joint(30 + 2 * third), wrist, [[0, 8.5], [10 + third, 8.5]], [0, 0]);
    gripper(part, bones, 1 + 0.9 * front, { grip, twist, holds, tone, front });
    // the screen on its short neck
    rod('screen', 1.5, body.at(mx, -896, mz), screen.at(0, 40, -8), [[0, 8], [60, 8]], [0, 0], { colour: PAINT.dark });
    screenOf(part, see, screen, { draw, shine, tone });
    hook(part, see, body, hat, tone);
    if (door) housing(part, see, body, door, note, tone);
    const lit = see(body.at(0, -852, 6));
    part('mast', 2.2, [], (q) => {
      form(q, (e) => e.arc(lit[0], lit[1], 9, 0, 7), mixHex(mixHex(PAINT.dark, P.night, 0.3), mixHex(lamp, P.g0, 0.5), light));
      if (light > 0) halo(q, lit[0], lit[1], 70, lamp, 0.95 * light);
    });
    if (tag) label(part, see, body, tag, spin, tone);

    const shown = parts.filter(({ group }) => !only || only.includes(group)).sort((a, b) => a.near - b.near);
    if (tint) {
      for (const { lines } of shown) for (const one of lines) form(c, one, tint);
      return;
    }
    if (ground > 0) floorShade(c, see, [{ from: body.origin, to: body.origin, radius: 88, share: 1 }, ...[-1, 1].map((one) => ({ from: body.at(one * 95, 0, -16), to: body.at(one * 95, 0, 16), radius: 12, share: 1 }))], ground, { l: 1, r: 0.3, shade: 0.5, ...options.tone });
    for (const { paint } of shown) paint(c);
  });
}

function line(c, points, width, colour) {
  c.save();
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.lineWidth = width;
  c.strokeStyle = colour;
  c.beginPath();
  trace(c, points, false);
  c.stroke();
  c.restore();
}

/** A rubber wheel at each side of the base, with four holes like a button. No spokes: three in a ring are the star of a car maker. */
function wheel(part, see, body, one, rolled, tone) {
  const [inner, outer] = [body.at(one * 84, -WHEEL, 0), body.at(one * 106, -WHEEL, 0)];
  const tyre = outlineOf(see, tube(inner, outer, [[0, WHEEL], [22, WHEEL]], [6, 6]));
  const outwards = body.way(one, 0, 0);
  const seen = see.faces(outer, outwards);
  const disc = (radius) => outlineOf(see, tube(add(outer, outwards, -1), outer, [[0, radius], [1, radius]]));
  part('base', one * body.axes[0][2] * 10, [tyre], (c) => {
    rubber(c, tyre, tone);
    if (seen < 0.05) return;
    shell(c, disc(26), tone, { girth: 24 });
    for (let i = 0; i < 4; i++) {
      const angle = rolled / WHEEL + (i * Math.PI) / 2;
      const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
      form(c, Array.from({ length: 14 }, (_, j) => {
        const turn = (j / 14) * 2 * Math.PI;
        return see(body.at(one * 106, -WHEEL - 12 * cos + 4.6 * Math.cos(turn), 12 * sin + 4.6 * Math.sin(turn))).slice(0, 2);
      }), tone.joint);
    }
  });
}

/** Two soft fingers, each with a joint and a pad. They bend round what they hold. */
function gripper(part, { see, hand }, near, { grip, twist, holds, tone, front }) {
  const [across, upright] = [Math.sin(twist * 90 * RAD), -Math.cos(twist * 90 * RAD)];
  const palm = outlineOf(see, [[hand.at(0, 0, 2), 17], ...[-13, 13].map((one) => [hand.at(one * across, one * upright, 14), 11])]);
  const spread = grip >= 0 ? mix(34, 8, grip) : mix(34, 86, -grip); // degrees from the arm
  const curl = grip >= 0 ? mix(18, 2, grip) : mix(18, 0, -grip);
  part('gripper', near, [palm], (c) => rubber(c, palm, tone));
  for (const one of [-1, 1]) {
    const way = (degrees) => hand.way(one * Math.sin(degrees * RAD) * across, one * Math.sin(degrees * RAD) * upright, Math.cos(degrees * RAD));
    const root = hand.at(one * 13 * across, one * 13 * upright, 14);
    const middle = add(root, way(spread + curl), 44);
    const tip = add(middle, way(spread - 1.4 * curl), 46);
    const lower = outlineOf(see, [[root, 10], [middle, 9]]);
    const pad = outlineOf(see, [[middle, 9.5], [mix3(middle, tip, 0.75), 13], [tip, 12]]);
    const closer = 0.02 * Math.sign(one * across * hand.axes[0][2] || one);
    part('gripper', near + front * 0.03 + closer, [lower], (c) => rubber(c, lower, tone));
    part('gripper', near + front * 0.04 + closer, [pad], (c) => shell(c, pad, tone, { girth: 13, colour: '#f3d9a4' }));
  }
  if (!holds) return;
  const [x, y, size] = see(hand.at(0, 0, 84));
  part('gripper', near + front * 0.03, [], (c) => {
    c.save();
    c.translate(x, y);
    c.scale(size, size);
    holds(c);
    c.restore();
  });
}

function screenOf(part, see, where, { draw, shine, tone }) {
  const { wide, high } = SCREEN;
  const faces = see.faces(where.origin, where.way(0, 0, 1));
  const slab = (grow, z0, z1) => outlineOf(see, [z0, z1].map((z) => [where.at(0, 0, z), where.way(wide / 2 + grow, 0, 0), where.way(0, high / 2 + grow, 0), 7]));
  const frame = slab(0, -7, 7);
  part('screen', 1.6, [frame], (c) => {
    shell(c, frame, tone, { girth: 60, colour: mixHex(PAINT.dark, P.night, 0.25) });
    if (faces < 0.03) return;
    const glass = slab(-9, 7, 7.2);
    const [o, a, b] = [[0, 0], [1, 0], [0, 1]].map(([u, v]) => see(where.at(u, v, 7.5)));
    const [w, h] = [wide - 18, high - 18];
    form(c, glass, mixHex(SHELL.visor, '#2c4fb0', 0.6 * shine), (q) => {
      q.save();
      q.transform(a[0] - o[0], a[1] - o[1], b[0] - o[0], b[1] - o[1], o[0], o[1]);
      if (draw) draw(q, { w, h });
      else form(q, (e) => e.roundRect(-26, -3, 52, 6, 3), rgba(SOFTWARE.lit, shine)); // one calm line, no face
      q.restore();
    }, !draw && sh(...see(where.at(-wide / 2, -high / 2, 7)).slice(0, 2), ...see(where.at(0, 10, 7)).slice(0, 2), '#9fc0ff', 0.35 * shine));
    if (shine > 0) halo(c, o[0], o[1], 150, '#6f9bff', 0.28 * shine * faces, { flat: 0.8 });
  });
}

/** The hook behind the mast, bent like that of a coat hanger: [away from the mast, height] */
const HOOK = [[0, -838], [26, -843], [50, -846], [66, -860], [70, -880], [58, -896], [42, -894]];
const HANGER = [0.45, -0.89]; // the way it points, seen from above
const onHook = (body, [away, y]) => body.at(away * HANGER[0], y, MAST[1] + away * HANGER[1]);
function hook(part, see, body, hat, tone) {
  const points = HOOK.map((spot) => see(onHook(body, spot)));
  const wire = spline(points.map(([x, y]) => [x, y]));
  const near = body.way(HANGER[0], 0, HANGER[1])[2] > 0 ? 1.9 : 0.9;
  part('hook', near, [], (c) => {
    line(c, wire, 9, mixHex(tone.joint, tone.base, 0.35));
    line(c, wire.map(([x, y]) => [x - 1.4, y - 1.8]), 3, rgba(tone.light, 0.8));
  });
  if (!hat) return;
  const [x, y, size] = points[4];
  part('hook', near + 0.05, [], (c) => {
    c.save();
    c.translate(x, y);
    c.scale(size, size);
    hat(c);
    c.restore();
  });
}

/** A little case on the mast with a tiny front door in it */
const CASE = { y: -430, wide: 34, high: 58, deep: 22 };
function housing(part, see, body, door, note, tone) {
  const { y, wide, high, deep } = CASE;
  const box = outlineOf(see, stack(body, [[y - high, wide - 3, 2, deep - 3, 5], [y - high + 3, wide, 2, deep, 5], [y + high - 3, wide, 2, deep, 5], [y + high, wide - 3, 2, deep - 3, 5]]));
  const at = (u, v, out = 0) => see(body.at(0.5 * u, y + 0.5 * v, deep + 2.5 + 0.5 * out));
  part('door', 1.2, [box], (c) => {
    shell(c, box, tone, { girth: 30 });
    if (see.faces(body.at(0, y, deep), body.axes[2]) > 0.04) doorOn(c, at, { tone, inside: (q, { h }) => folded(q, h, note), ...door });
  });
}
/** No person, no light, only a folded note */
function folded(c, h, share) {
  c.save();
  c.translate(mix(0, 30, s2(share)), -4 + mix(0, 26, s2(share)));
  c.rotate(-0.12 + 0.2 * share);
  c.scale(1 + 0.25 * share, 1 + 0.25 * share);
  form(c, [[-26, -0.3 * h], [24, -0.34 * h], [27, 0], [-24, 0]], P.cream, sh(28, 0, -10, -20, P.mist, 0.8));
  form(c, [[-26, -0.3 * h], [24, -0.34 * h], [2, -0.16 * h]], mixHex(P.cream, P.mist, 0.35));
  c.restore();
}

/** The tag on its string turns round itself. Edge on it is only a line. */
function label(part, see, body, text, spin, tone) {
  const [x, y, size] = see(body.at(0, -700, 14));
  const turned = Math.cos(spin);
  const wide = Math.max(0.03, Math.abs(turned));
  const [W, H] = [178, 82];
  part('tag', 2, [[[x - (W / 2) * wide, y + 60], [x + (W / 2) * wide, y + 60], [x + (W / 2) * wide, y + 60 + H], [x - (W / 2) * wide, y + 60 + H]]], (c) => {
    c.save();
    c.translate(x, y);
    c.scale(size, size);
    line(c, [[-10, -4], [0, 4], [0, 74]], 2.6, rgba(P.cream, 0.9));
    c.translate(0, 60);
    c.scale(wide, 1);
    const paper = (e) => {
      e.moveTo(-W / 2 + 20, 0);
      e.lineTo(W / 2 - 20, 0);
      e.lineTo(W / 2, 20);
      e.lineTo(W / 2, H);
      e.lineTo(-W / 2, H);
      e.lineTo(-W / 2, 20);
      e.closePath();
    };
    form(c, (e) => {
      e.save();
      e.translate(5, 8);
      paper(e);
      e.restore();
    }, rgba(P.ink, 0.35));
    form(c, paper, mixHex(P.g1, P.g4, 0.45 * (1 - wide)), sh(W / 2, H, -W * 0.1, 0, P.g3, 0.7), sh(-W / 2, 0, 0, H * 0.4, P.g0, 0.8));
    form(c, (e) => e.arc(0, 15, 6, 0, 7), mixHex(tone.joint, P.g4, 0.4));
    type(c, text, 0, 61, { size: Math.min(34, (1.52 * (W - 24)) / text.length), font: 'sans', weight: 700, sp: 1.2, align: 'center', color: P.navy });
    c.restore();
  });
}

/** Where its parts lie in the picture, every point [x, y]: grip, wrist, hook (tip, a hat hangs there), door, lamp, tag, screen (+ scale), wheels = [left, right] on the floor, scale = pixels per unit */
export function poleAt(x, y, h, options = {}) {
  const { see, body, hand, wrist, screen } = bonesOf(options);
  const k = h / 1000;
  const at = (point) => {
    const [px, py] = see(point);
    return [x + k * px, y + k * py];
  };
  return {
    grip: at(hand.at(0, 0, 84)), wrist: at(wrist), hook: at(onHook(body, HOOK[4])), door: at(body.at(0, CASE.y, CASE.deep)), lamp: at(body.at(0, -852, 6)), tag: at(body.at(0, -600, 14)),
    screen: at(screen.origin), wheels: [-1, 1].map((one) => at(body.at(one * 95, 0, 0))), scale: k,
  };
}
