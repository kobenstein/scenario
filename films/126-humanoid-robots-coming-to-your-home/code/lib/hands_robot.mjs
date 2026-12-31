// The hand of the giant on the same bones as the human one: matte padded shells, dark rubber where he bends, no claws.
import { blob, form, mix, mixHex } from '../../../../bausatz/index.mjs';
import { add, between, cross, dot, FINGERS, unitOf } from '../../../../bausatz/hands-bones.mjs';
import { fall, flat, rise } from '../../../../bausatz/hands-light.mjs';
import { barLight, drawThing, layersOf, paintTip, shadowOnto, tipLight } from '../../../../bausatz/hands-human.mjs';
import { armRing, girthOf } from '../../../../bausatz/hands-parts.mjs';
import { hull, meeting, wrap } from '../../../../bausatz/hands-shape.mjs';
import { plateLight } from '../../../../bausatz/hands-solid.mjs';
import { SHELL } from './look.mjs';

/** How much thicker than skin a shell is */
const PADDING = 1.15;
/** Plates of the palm and of the back of the hand: balls [x, y, z, radius] in hand space. f = moves with this finger */
const UPPER = [[136, -170, 24, 48], [46, -190, 22, 50], [-52, -162, 24, 48], [-134, -108, 32, 44], [-124, -58, 32, 40], [124, -92, 24, 40]];
const EDGE = [[-124, 52, 30, 46], [-98, 206, 22, 62], [-52, 214, 26, 50], [-56, 40, 34, 40]];
const BACK = [[140, -176, -34, 46], [48, -196, -38, 48], [-54, -168, -34, 46], [-140, -118, -24, 42], [70, 214, -24, 62], [-70, 212, -24, 58]];

const smoothEdge = 0.42; // share of a shell's radius that rounds its ends

/** The outline of a barrel with rounded ends between two places of a bone, or up to the round tip */
function barrel(part, from, to, radius, end, tip) {
  const { way } = part;
  const [dx, dy] = flat(way);
  const steps = 14;
  const face = (u, r) => {
    const [x, y, , size] = part.inside(u, r);
    const corner = size * smoothEdge;
    const inner = size - corner;
    return Array.from({ length: steps }, (_, i) => {
      const angle = (i / steps) * 2 * Math.PI;
      const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
      return [x - dy * inner * cos + dx * inner * way[2] * sin, y + dx * inner * cos + dy * inner * way[2] * sin, 0, corner];
    });
  };
  const middle = part.inside((from + to) / 2, mix(radius, end, 0.4) * 1.03);
  return wrap(...face(from, radius), middle, ...(tip ? [tip] : face(to, end)));
}

/** How near to a change of order the mixing starts: tilt of the palm, distance of thumb and palm */
const [EDGEWAYS, PASSING] = [0.22, 16];

export function robot(c, seen, { light, shade, shell = SHELL, things = [], arm = true, only = null, tips = null, flatColour = null }) {
  const { bones, ball, facing, front } = seen;
  const skin = [shell.base, shell.lit, shell.dark];
  const rubber = [shell.joint, mixHex(shell.joint, shell.lit, 0.42), mixHex(shell.joint, '#0a0d2c', 0.6)];
  const paint = (outline, colours, ...steps) => form(c, outline, flatColour ?? colours[0], ...(flatColour ? [] : steps));
  const { cup } = bones;
  /** The outer side of the palm closes with the fingers */
  const place = ([x, y, z, r]) => ball([x + (x < 0 ? 24 * cup : 0), y + (x < 0 ? 16 * cup : 0), z + (x < 0 && z > -40 ? (46 * cup * -x) / 140 : 0)], r);

  /** Wrist and forearm */
  const forearm = () => {
    const way = facing(bones.arm);
    const far = Math.max(bones.reach, 420);
    const cuff = 74;
    const drawWrist = () => {
      const outline = hull([[-62, 58, 52], [-44, 80, 73], [-14, 92, 84], [cuff + 40, 92, 84]].flatMap(([down, wide, deep]) => armRing(seen, down, wide, deep)));
      paint(outline, rubber, ...barLight(ball(bones.wrist, 92), ball(add(bones.wrist, bones.arm, 100), 92), way, light, rubber, shade, 0.9));
      for (const down of [18, 46]) { // two soft folds in the rubber
        const fold = armRing(seen, down, 91, 83);
        const lower = armRing(seen, down + 9, 91, 83);
        const near = fold.map((p, i) => [p, lower[i]]).filter(([p]) => p[2] >= ball(add(bones.wrist, bones.arm, down))[2] - 1);
        if (near.length > 3 && !flatColour) {
          near.sort(([p], [q]) => (p[0] - q[0]) * -flat(way)[1] + (p[1] - q[1]) * flat(way)[0]);
          c.save();
          c.globalAlpha *= 0.55;
          form(c, [...near.map(([p]) => p), ...near.map(([, q]) => q).reverse()], rubber[1]);
          c.restore();
        }
      }
    };
    const drawShell = () => {
      const rows = [[cuff, 98, 90], [cuff + 7, 114, 105], [cuff + 20, 128, 118], [cuff + 42, 139, 129], [cuff + 150, 160, 148], [cuff + 300, 174, 162], [far, 190, 178]];
      const outline = hull(rows.flatMap(([down, wide, deep]) => armRing(seen, down, wide, deep, 0, 36)));
      const [a, b] = [ball(add(bones.wrist, bones.arm, cuff + 60), 138), ball(add(bones.wrist, bones.arm, cuff + 420), 176)];
      const [dx, dy] = flat(way);
      paint(outline, skin, ...barLight(a, b, way, light, skin, shade, 1, { reach: 3000 }),
        fall(a[0] - dx * 100, a[1] - dy * 100, a[0] + dx * 60, a[1] + dy * 60, shell.dark, 0.5 * shade * (1 - Math.abs(way[2])), 400));
      if (way[2] < -0.05) paint(armRing(seen, cuff + 4, 108, 100), rubber); // we look into its end
    };
    if (way[2] < -1e-6) { // not < 0: an arm that lies exactly across has ±1e-17 there, and the wrist would jump in front of the shell and back
      drawShell();
      drawWrist();
    } else {
      drawWrist();
      drawShell();
    }
  };

  const drawn = [];
  const plates = () => {
    const plate = (balls) => hull(balls.map(place).flatMap((b) => wrap(b)));
    const rubberCore = () => {
      const core = wrap(...[[100, -170, 0, 62], [-108, -122, 6, 56], [66, 222, 0, 74], [-66, 222, 0, 72]].map(place));
      paint(core, rubber, ...plateLight(core, light, rubber, shade, { most: 130 }));
      for (const name of FINGERS) { // and rubber round each knuckle
        const radius = girthOf(name)[0] * 1.02;
        const [a, b] = [ball(bones[name].points[0], radius), ball(between(bones[name].points[0], bones[name].points[1], 0.26), radius * 0.86)];
        const outline = wrap(a, b);
        paint(outline, rubber, ...barLight(a, b, facing(bones[name].along[0]), light, rubber, shade));
        drawn.push({ part: { name, i: -1, way: facing(bones[name].along[0]), a, b }, outline });
      }
    };
    const thumb = seen.parts.find((p) => p.name === 'thumb' && p.i === 0);
    /** The layers from behind. turned = their order once the hand has turned over its edge */
    const order = (turned) => {
      const z = (p) => (turned ? facing(p)[2] - 2 * p[2] * facing([0, 0, 1])[2] : facing(p)[2]);
      return [{ z: z([0, 20, 0]), draw: rubberCore }, { z: z([0, 20, -34]), balls: BACK }, { z: z([-20, 30, 30]), balls: EDGE }, { z: z([0, -30, 28]), balls: UPPER }, { z: z(between(thumb.from, thumb.to, 0.5)), thumb }].sort((p, q) => p.z - q.z);
    };
    const drawAll = (layers) => {
      for (const layer of layers) {
        if (layer.draw) layer.draw();
        else if (layer.thumb) {
          const outline = wrap(ball(add(thumb.from, [0, 0, 8]), 84), thumb.inside(0.42, 84, 18), thumb.inside(0.86, 64, 4));
          shadowOn(outline, drawn.filter((d) => d.plate));
          paint(outline, skin, ...barLight(ball(thumb.from, 84), ball(thumb.to, 70), thumb.light, light, skin, shade));
          drawn.push({ part: thumb, outline, plate: true });
        } else {
          const outline = plate(layer.balls);
          paint(outline, skin, ...plateLight(outline, light, skin, shade, { most: 130 }));
          drawn.push({ part: { name: 'palm' }, outline, plate: true });
        }
      }
    };
    // Where layers change their order, seen on edge or as the thumb passes the palm, both orders are mixed, so nothing jumps
    const now = order(false);
    const at = now.findIndex((layer) => layer.thumb);
    const [near, next] = [at - 1, at + 1].filter((i) => now[i]).map((i) => [Math.abs(now[i].z - now[at].z) / PASSING, i]).sort((p, q) => p[0] - q[0])[0];
    const edge = Math.abs(facing([0, 0, 1])[2]) / EDGEWAYS;
    const sure = rise(0, 1, Math.min(edge, near));
    if (sure < 1 && !flatColour) {
      const other = edge < near ? order(true) : now.map((layer, i) => (i === at ? now[next] : i === next ? now[at] : layer));
      drawAll(other);
      drawn.length = 0;
      c.save();
      c.globalAlpha *= 0.5 + 0.5 * sure;
      drawAll(now);
      c.restore();
    } else drawAll(now);
  };
  /** A thin dark line of shade round a plate that lies on others */
  const shadowOn = (outline, onto) => {
    if (flatColour) return;
    const middle = outline.reduce(([x, y], p) => [x + p[0] / outline.length, y + p[1] / outline.length], [0, 0]);
    const wider = outline.map(([x, y]) => {
      const [dx, dy] = flat([x - middle[0], y - middle[1]]);
      return [x + dx * 11, y + dy * 11];
    });
    c.save();
    c.beginPath();
    for (const { outline: path } of onto) {
      path.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.closePath();
    }
    c.clip();
    form(c, wider, rubber[0]);
    c.restore();
  };

  const jointed = new Set();
  /** The rubber between two shells. It lies under both of them, whichever comes first, so a finger that turns over shows no jump */
  const joint = (part, radii) => {
    const { name, i } = part;
    if (jointed.has(name + i)) return;
    jointed.add(name + i);
    const r = radii[2 * i];
    const [a, b] = [part.inside(i ? 0 : 0.14, r * (i ? 0.84 : 0.86)), part.inside(i ? 0.2 : 0.3, r * 0.82)];
    paint(wrap(a, b), rubber, ...barLight(a, b, part.light, light, rubber, shade));
  };
  const bone = (part) => {
    const { name, i } = part;
    const radii = girthOf(name).map((r) => r * PADDING);
    const thumb = name === 'thumb';
    const [ra, rm, rb] = [radii[2 * i], radii[2 * i + 1] ?? radii[2 * i], i === 2 ? radii[5] : radii[2 * i + 2]];
    if (!flatColour) {
      const [onto, not] = [[], []];
      for (const other of drawn) {
        const own = other.part.name === name;
        if (own && Math.abs((other.part.i ?? 9) - i) < 2 && dot(other.part.way, part.way) > -0.2) not.push(other.outline);
        else if (other.part.name === 'palm' || (other.plate && !own)) {
          if (i > (thumb ? 1 : 0) && part.lift * front > 40) onto.push(other);
        } else if (other.part.thing || meeting([part.a, part.b], [other.part.a, other.part.b]).gap < 40) onto.push(other);
      }
      shadowOnto(c, part, light, [shell.base, shell.lit, shell.joint], 0.75 * shade, onto, not, i ? 0 : 0.45);
    }
    joint(part, radii);
    if (i < 2) joint(seen.parts.find((next) => next.name === name && next.i === i + 1), radii);
    const from = i ? 0.13 : 0.28;
    const outline = i < 2 ? barrel(part, from, 0.9, mix(ra, rm, i ? 0.5 : 0.8), mix(rm, rb, 0.4)) : barrel(part, 0.16, 1, ra, rb, part.inside(1.02, rb * 0.98));
    const [a, b] = [part.inside(from, ra), part.b];
    const [dx, dy] = flat(part.way);
    const lying = 1 - Math.abs(part.way[2]);
    paint(outline, skin, ...barLight(part.a, part.b.map((v, k) => (k === 3 ? v * PADDING : v)), part.light, light, skin, shade), i === 2 && tipLight([b[0], b[1], b[2], b[3] * PADDING], part.way, light, skin, shade),
      fall(a[0] - dx * 14, a[1] - dy * 14, a[0] + dx * 46, a[1] + dy * 46, shell.dark, 0.45 * shade * lying, 140));
    if (i === 2) grip(part, radii);
    paintTip(c, part, outline, tips);
    drawn.push({ part, outline });
  };
  /** The soft pad under a fingertip */
  const grip = ({ name, pad, way, skin: onSkin }, radii) => {
    const alpha = rise(0.1, 0.6, facing(pad)[2]) * rise(-0.8, -0.4, way[2]);
    if (alpha <= 0 || flatColour) return;
    const at = (u, round) => onSkin(u, round, 0.94 * (u < 1 ? mix(radii[4], radii[5], u) : Math.sqrt(Math.max(1, radii[5] ** 2 - ((u - 1) * (name === 'thumb' ? 104 : 74)) ** 2))));
    const shape = [[0.4, 0], [0.47, 30], [0.75, 48], [1.05, 44], [1.27, 26], [1.33, 0], [1.27, -26], [1.05, -44], [0.75, -48], [0.47, -30]].map(([u, round]) => at(u, round));
    const [root, tip] = [at(0.3, 0), at(1.2, 0)];
    c.save();
    c.globalAlpha *= alpha;
    form(c, (q) => blob(q, shape), mixHex(shell.base, shell.lit, 0.4), fall(root[0], root[1], tip[0], tip[1], shell.dark, 0.5 * shade, 90));
    c.restore();
  };

  for (const part of layersOf(seen, things, only)) {
    if (part.name === 'palm') {
      if (arm) forearm();
      plates();
    } else if (part.thing) {
      drawThing(c, part, drawn, light, flatColour ? null : [shell.base, shell.lit, shell.joint], 0.8 * shade);
      jointed.clear(); // what comes now lies in front of it, with its joints
    } else if (part.name !== 'thumb' || part.i > 0) {
      const away = part.i === 0 && front < 0 && part.way[2] < -0.6; // it bends down behind its knuckle
      if (away === !!part.hidden) bone(part);
    }
  }
}
