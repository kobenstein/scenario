// What hands hold for a moment: knife, match, matchbox, phone, microphone, keys, mahjong tile, lever, chain, banknote, controller, suitcase, sponge, plate, mango. Same options as in things.mjs, and .held({ … }) for a hand.
import { circlePts, clamp, form, halo, mix, mixHex, orb, P, rrPts, trace } from '../../../../bausatz/index.mjs';
import { fall } from '../../../../bausatz/hands-light.mjs';
import { board, makeThing, onFace, plateLight, ring, space, turnedBody } from '../../../../bausatz/hands-solid.mjs';
import { closed, hull } from '../../../../bausatz/hands-shape.mjs';

const STEEL = ['#b9bfdc', '#fbfcff', '#5c6396'];
const DARK = ['#27316f', '#7d92e6', '#0e1440'];
const WOOD = ['#8a4f33', '#e0a570', '#46231c'];
const WHITE = ['#e9e3ea', '#fffdf4', '#7a78b8'];
const PAPER = [P.cream, '#fffdf2', '#a08bb0'];

/** A big knife: x runs from the handle to the point, turn 0 = we see its flat side with the edge below, turn 90 = we look down on its back */
export const knife = makeThing({ long: 1500, hold: [-250, 0], middle: [230, 0] }, (c, { tilt, turn, light, shade, flat }) => {
  const view = space({ tilt, turn });
  const put = (points, z = 0) => points.map(([x, y]) => view.at(x, y, z));
  const spine = [[0, -56], [380, -56], [700, -44], [860, -14], [978, 52]];
  const edge = [[900, 98], [760, 128], [560, 142], [40, 142], [22, 60]];
  const blade = [...put(spine, 5), ...put(edge, 0)];
  const back = [...put(spine, 5), ...put([...spine].reverse(), -5)];
  form(c, (q) => {
    trace(q, blade);
    trace(q, hull(back));
  }, flat ?? STEEL[0], ...(flat ? [] : plateLight(blade, light, STEEL, shade, { deep: 0.45 })));
  if (!flat) {
    form(c, [...put([[40, 142], [560, 142], [760, 128], [900, 98], [978, 52]]), ...put([[890, 82], [750, 106], [560, 118], [40, 118]])], STEEL[1]);
    form(c, back, mixHex(STEEL[0], STEEL[2], 0.5));
  }
  const outline = turnedBody(c, view, [[-560, 34], [-552, 48], [-520, 58], [-420, 55], [-240, 48], [-90, 54], [0, 57], [26, 50]], { colours: WOOD, end: WOOD, light, shade, flatColour: flat });
  if (!flat) for (const x of [-430, -270, -110]) {
    const side = view.way([0, 0, 1])[2] >= 0 ? 1 : -1;
    form(c, circlePts(0, 0, 15, 16).map(([px, py]) => view.at(x + px, py, side * 50)), P.g2);
  }
  return outline;
});

/** A match. lit 0..1 = the flame, burnt 0..1 = how much of the stick is black, t moves the flame. It burns upwards, however the match is held; up = degrees it leans */
export const match = makeThing({ long: 300, hold: [-88, 0] }, (c, { tilt, turn, angle = 0, light, shade, flat, lit = 0, burnt = 0, t = 0, up = 0 }) => {
  const view = space({ tilt, turn: turn + 20 });
  const stick = (from, to, colours) => board(c, { ...view, at: (x, y, z) => view.at(x + (from + to) / 2, y, z) }, [to - from, 19, 19], { colours, edge: [mixHex(colours[0], colours[2], 0.6), colours[0], colours[2]], light, shade, flatColour: flat });
  const outline = stick(-150, 112, ['#e8c48e', '#fff0cc', '#8a6048']);
  if (burnt > 0) stick(mix(100, -110, burnt), 114, ['#2a2440', '#5a4c78', '#120f26']);
  const [x, y] = view.at(126);
  const head = [view.at(104, 0, 0), x, y].flat();
  form(c, hull([...circlePts(x, y, 20, 24), ...circlePts(head[0], head[1], 14, 16)]), flat ?? (lit > 0 || burnt > 0 ? '#3a2434' : '#c9702c'), ...(flat || burnt > 0 ? [] : [fall(x + 20 * light.side[0], y + 20 * light.side[1], x - 10 * light.side[0], y - 10 * light.side[1], '#ffc98a', 0.9)]));
  if (lit > 0) flame(c, x, y, 120 * lit, { t, up: up - angle });
  return outline;
});
/** A small flame with its glow. x, y = its foot, h = its height, up = how far `up` is turned here, in degrees */
export function flame(c, x, y, h, { t = 0, up = 0, glow = 1 } = {}) {
  const lean = 0.16 * Math.sin(t * 7.3) + 0.07 * Math.sin(t * 17.1);
  const drop = (k, tip) => closed([[0, 0.12 * k], [0.24 * k, -0.05], [0.29 * k, -0.28 * k], [0.13 * k + lean * 0.4, -0.66 * tip], [lean, -tip], [-0.12 * k + lean * 0.4, -0.62 * tip], [-0.28 * k, -0.28 * k], [-0.22 * k, -0.05]], 48).map(([px, py]) => [px * h, py * h]);
  c.save();
  c.translate(x, y);
  c.rotate((up * Math.PI) / 180);
  if (glow > 0) halo(c, 0, -0.35 * h, 3.4 * h, P.g2, 0.75 * glow);
  form(c, drop(1, 1.06), P.amber);
  form(c, drop(0.74, 0.8), P.g1);
  form(c, drop(0.42, 0.46), P.g0);
  form(c, circlePts(0, 0, 0.09 * h, 16), '#7fb4ff');
  c.restore();
}

/** screen(q): paints on the glass, 350 × 746 units round its middle, top up. Its top is +x. tint = the light of the screen, null = off */
export const phone = makeThing({ long: 790, upright: true }, (c, { tilt, turn, light, shade, flat, screen = null, tint = '#eef0ff' }) => {
  const view = space({ tilt, turn });
  const glass = rrPts(-373, -175, 746, 350, 40);
  const outline = board(c, view, [790, 382, 42], {
    corner: 58, colours: DARK, back: DARK, edge: [DARK[2], DARK[1], P.ink], light, shade, flatColour: flat,
    behind: (q) => {
      form(q, rrPts(210, -165, 150, 150, 40), DARK[2]);
      for (const [x, y] of [[250, -125], [250, -56], [320, -90]]) form(q, circlePts(x, y, 24, 24), '#0a0f33', orb(x - 6, y - 8, 14, '#6f86dd', 0.8));
    },
    face: (q) => {
      form(q, glass, tint ?? '#0c1238', tint ? null : fall(-300, 200, 200, -200, '#27316f', 0.8, 900));
      if (!screen) return;
      q.save();
      q.beginPath();
      trace(q, glass);
      q.clip();
      q.rotate(Math.PI / 2);
      screen(q);
      q.restore();
    },
  });
  return outline;
});

/** The foam on its head without corners, as rings of turnedBody() */
const ROUND = Array.from({ length: 26 }, (_, i) => {
  const angle = ((147 - 5.6 * i) * Math.PI) / 180;
  return [405 + 201 * Math.cos(angle), 180 * Math.sin(angle)];
});
/** A reporter's microphone, its head at +x. foam = its colours · round = true: the foam without corners, for a picture that it fills */
export const microphone = makeThing({ long: 1240, hold: [-250, 0], middle: [0, 0] }, (c, { tilt, turn, light, shade, flat, foam = ['#39408c', '#8fa3f5', '#151a4a'], round = false }) => {
  const view = space({ tilt, turn });
  const more = { light, shade, flatColour: flat };
  const handle = () => turnedBody(c, view, [[-620, 42], [-612, 54], [-590, 62], [-300, 72], [100, 88], [190, 96]], { colours: DARK, end: DARK, ...more });
  const collar = () => turnedBody(c, view, [[176, 96], [186, 108], [238, 114], [250, 104]], { colours: STEEL, end: STEEL, ...more });
  const head = () => turnedBody(c, view, round ? ROUND : [[244, 98], [270, 138], [320, 168], [400, 180], [480, 168], [550, 128], [592, 74], [606, 28]], { colours: foam, end: null, ...more });
  if (tilt < 0) {
    head();
    collar();
    return handle();
  }
  const outline = handle();
  collar();
  head();
  return outline;
});

/** A bunch of keys on a ring with a leather tag, the ring on top. sway = degrees the keys swing, best 6 * Math.sin(t * 3) */
export const keys = makeThing({ long: 760, hold: [330, 0], upright: true }, (c, { light, shade, flat, sway = 0 }) => {
  const swing = (points, degrees) => {
    const [cos, sin] = [Math.cos((degrees * Math.PI) / 180), Math.sin((degrees * Math.PI) / 180)];
    return points.map(([x, y]) => [130 + (x - 130) * cos - y * sin, (x - 130) * sin + y * cos]);
  };
  const donut = (x, y, r, inner, put = (points) => points) => (q) => {
    trace(q, put(circlePts(x, y, r, 40)));
    trace(q, put(circlePts(x, y, inner, 40)).reverse());
  };
  const paint = (path, outline, colours) => form(c, path, flat ?? colours[0], ...(flat ? [] : plateLight(outline, light, colours, shade, { deep: 0.5 })));
  const tag = swing(rrPts(-330, -78, 440, 156, 50), 24 + 0.6 * sway);
  paint(tag, tag, ['#8a4f33', '#e0a570', '#46231c']);
  if (!flat) form(c, swing(circlePts(76, 0, 18, 20), 24 + 0.6 * sway), '#2a1430');
  const teeth = [[-330, 26], [-366, 0], [-330, -26], [-290, -26], [-276, -62], [-250, -62], [-238, -40], [-212, -40], [-198, -70], [-172, -70], [-160, -26], [-60, -26], [-60, 26]];
  for (const [degrees, colours, much] of [[-26, [P.g2, P.g0, P.g4], 1.25], [0, STEEL, 0.85]]) {
    const put = (points) => swing(points, degrees + much * sway);
    const [blade, bow] = [put(teeth), put(circlePts(20, 0, 112, 40))];
    paint(blade, blade, colours);
    paint(donut(20, 0, 112, 34, put), bow, colours);
  }
  const loop = circlePts(230, 0, 136, 48);
  paint(donut(230, 0, 136, 112), loop, STEEL);
  return loop;
});

/** Matches in their box, seen a little from above. open 0..1: how far the tray is out · sticks = how many lie in it · face(q): paints on the lid, 760 × 420 units round its middle */
export const matchbox = makeThing({ long: 820 }, (c, { tilt, turn, light, shade, flat, open = 0, sticks = 9, face = null }) => {
  const view = space({ tilt, turn: turn - 38 });
  const more = { light, shade, flatColour: flat };
  const LID = ['#2f55c8', '#9db8ff', '#17246e'];
  const slid = open * 560;
  const along = (by) => ({ ...view, at: (x, y, z) => view.at(x + by, y, z) });
  if (open > 0.01) {
    const tray = along(slid);
    board(c, tray, [780, 440, 150], { corner: 6, colours: ['#e9dcc0', '#fffaf0', '#8d7f9c'], edge: ['#d9c7a4', '#fff3d6', '#7d6a8c'], ...more });
    if (!flat) {
      const hole = [[-364, -196], [364, -196], [364, 196], [-364, 196]].map(([x, y]) => tray.at(x, y, 75));
      form(c, hole, '#4a3450', ...plateLight(hole, light, ['', '#7a5a62', '#241736'], shade));
      c.save();
      c.beginPath();
      trace(c, hole);
      c.clip();
      for (let i = 0; i < sticks; i++) {
        const y = -160 + (320 * i) / Math.max(1, sticks - 1);
        const lean = 9 * Math.sin(i * 5.1);
        const stick = [[-340, y - 13 + lean], [300, y - 13 - lean], [300, y + 13 - lean], [-340, y + 13 + lean]].map(([px, py]) => tray.at(px, py, 40));
        form(c, stick, '#e8c48e', ...plateLight(stick, light, ['', '#fff0cc', '#8a6048'], shade, { deep: 0.8 }));
        form(c, hull(circlePts(312, y - lean, 24, 20).concat(circlePts(286, y - lean, 20, 16)).map(([px, py]) => tray.at(px, py, 44))), '#c9702c');
      }
      c.restore();
    }
  }
  const outline = board(c, view, [820, 480, 190], { corner: 4, colours: LID, edge: ['#7a4a38', '#c98a64', '#3a1f2a'], ...more, face: (q) => {
    form(q, rrPts(-380, -210, 760, 420, 20), P.cream);
    form(q, rrPts(-356, -186, 712, 372, 12), LID[0]);
    if (face) face(q);
    else form(q, blobStar(0, 0, 150), P.g2, orb(0, 0, 110, P.g0, 0.9));
  } });
  if (!flat && view.way([0, 1, 0])[2] > 0.05) { // the rough side
    const strip = [[-380, -62], [380, -62], [380, 62], [-380, 62]].map(([x, z]) => view.at(x, 241, z));
    form(c, strip, '#4a2a34', ...plateLight(strip, light, ['', '#a8705c', '#2a1426'], shade));
  }
  return outline;
});
const blobStar = (x, y, r) => Array.from({ length: 24 }, (_, i) => {
  const [angle, long] = [(i / 24) * 2 * Math.PI, i % 2 ? 0.62 * r : r];
  return [x + long * Math.cos(angle), y + long * Math.sin(angle)];
});

/** A mahjong tile, ivory with a teal back. face(q): paints on it, 250 × 330 units round its middle, top up; without it: circles. Its top is +x */
export const tile = makeThing({ long: 380, upright: true }, (c, { tilt, turn, light, shade, flat, face = null, dots = 4 }) => {
  const view = space({ tilt, turn });
  const more = { corner: 34, light, shade, flatColour: flat };
  const back = board(c, { ...view, at: (x, y, z) => view.at(x, y, z - 62) }, [380, 290, 76], { colours: ['#1f8a84', '#8fe6d6', '#0b3f4a'], edge: ['#1f8a84', '#8fe6d6', '#0b3f4a'], ...more });
  const ivory = (q) => board(q, { ...view, at: (x, y, z) => view.at(x, y, z + 38) }, [380, 290, 124], { colours: ['#efe3c6', '#fffbec', '#9a86a8'], edge: ['#d9c6a2', '#fff6dc', '#84709a'], ...more, face: (p) => {
    p.save();
    p.rotate(Math.PI / 2);
    if (face) face(p);
    else {
      const rows = dots > 3 ? 2 : 1;
      for (let i = 0; i < dots; i++) {
        const [x, y] = rows === 2 ? [i % 2 ? 58 : -58, (Math.floor(i / 2) - (Math.ceil(dots / 2) - 1) / 2) * 112] : [0, (i - (dots - 1) / 2) * 112];
        form(p, circlePts(x, y, 46, 32), i % 3 ? '#1f6f8f' : P.g3);
        form(p, circlePts(x, y, 30, 28), '#efe3c6');
        form(p, circlePts(x, y, 16, 20), i % 3 ? '#1f6f8f' : P.g3);
      }
    }
    p.restore();
  } });
  const front = view.way([0, 0, 1])[2] >= 0 ? ivory(c) : null;
  if (!front) { // from behind the teal half lies in front
    ivory(c);
    board(c, { ...view, at: (x, y, z) => view.at(x, y, z - 62) }, [380, 290, 76], { colours: ['#1f8a84', '#8fe6d6', '#0b3f4a'], edge: ['#1f8a84', '#8fe6d6', '#0b3f4a'], ...more });
  }
  return hull([...back, ...(front ?? back)]);
});

/** A lever with a handle across: the hand grips the handle, its rod runs to the foot. foot = [x, y] of its lower end, seen from the middle of the handle, in units of the hand */
export const lever = makeThing({ long: 620 }, (c, { tilt, turn, angle = 0, light, shade, flat, foot = [0, 1500] }) => {
  const view = space({ tilt, turn });
  const more = { light, shade, flatColour: flat };
  const [cos, sin] = [Math.cos((angle * Math.PI) / 180), Math.sin((angle * Math.PI) / 180)];
  const [fx, fy] = [foot[0] * cos + foot[1] * sin, foot[1] * cos - foot[0] * sin]; // the rod keeps its direction in the picture, however the hand turns
  const n = Math.hypot(fx, fy) || 1;
  const [ox, oy] = [(-fy / n) * 34, (fx / n) * 34];
  const rod = [[ox, oy], [fx + ox, fy + oy], [fx - ox, fy - oy], [-ox, -oy]];
  form(c, rod, flat ?? STEEL[0], ...(flat ? [] : plateLight(rod, light, STEEL, shade)));
  return turnedBody(c, view, [[-310, 40], [-300, 54], [-270, 60], [0, 56], [270, 60], [300, 54], [310, 40]], { colours: ['#d79f38', P.g0, P.g4], end: ['#d79f38', P.g0, P.g4], ...more });
});

const linkShape = (long, wide) => rrPts(-long / 2, -wide / 2, long, wide, wide / 2);
/** Links of a door chain along a line of points in the picture, size = length of one link */
export function chain(c, points, size, { l = 0.2, r = 1, colours = [P.g2, P.g0, P.g4], flat = null, shade = 0.75 } = {}) {
  const lengths = points.map((p, i) => (i ? Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]) : 0));
  const total = lengths.reduce((a, b) => a + b, 0);
  const step = size * 0.74;
  const at = (s) => {
    let left = s;
    for (let i = 1; i < points.length; i++) {
      if (left <= lengths[i] || i === points.length - 1) {
        const u = left / (lengths[i] || 1);
        return [mix(points[i - 1][0], points[i][0], u), mix(points[i - 1][1], points[i][1], u), Math.atan2(points[i][1] - points[i - 1][1], points[i][0] - points[i - 1][0])];
      }
      left -= lengths[i];
    }
    return [...points[0], 0];
  };
  const count = Math.max(1, Math.round(total / step));
  for (const pass of [1, 0]) { // every other link stands on its edge, and the lying ones go over them
    for (let i = pass; i < count; i += 2) {
      const [x, y, way] = at((i + 0.5) * step);
      const wide = pass ? 0.2 : 0.56;
      const place = (list) => list.map(([px, py]) => [x + px * Math.cos(way) - py * Math.sin(way), y + px * Math.sin(way) + py * Math.cos(way)]);
      const outer = place(linkShape(size, size * wide));
      const inner = place(linkShape(size * 0.68, size * 0.24)).reverse();
      const light = r >= l ? 1 : -1;
      form(c, (q) => {
        trace(q, outer);
        if (!pass) trace(q, inner);
      }, flat ?? colours[0], ...(flat ? [] : [
        fall(x - light * 0.5 * size, y + 0.4 * size, x + 0.05 * light * size, y - 0.05 * size, colours[2], shade, size),
        fall(x + light * 0.5 * size, y - 0.4 * size, x + 0.1 * light * size, y, colours[1], Math.max(l, r), size),
      ]));
    }
  }
}
/** The chain straight through a grip */
chain.held = ({ size = 150, long = 1700, ...options } = {}) => (c) => {
  chain(c, [[-long / 2, 0], [long / 2, 0]], size, options);
  return [[-long / 2, -40], [long / 2, -40], [long / 2, 40], [-long / 2, 40]];
};

/** A sheet of paper or a banknote: x along it. face(q), behind(q) paint on it, long × wide units round its middle */
export const note = makeThing({ long: 800, hold: [300, 0] }, (c, { tilt, turn, light, shade, flat, size = [800, 370], colours = ['#dfe6cf', '#fffef0', '#8d95b4'], face = null, behind = face, corner = 14 }) => {
  const view = space({ tilt, turn });
  return board(c, view, [...size, 3], { corner, colours, edge: colours, light, shade, flatColour: flat, face, behind });
});

/** Game controller, seen from the front at turn 0. sticks = [[x, y], [x, y]] −1..1, no maker's signs */
export const controller = makeThing({ long: 860, hold: [330, 40] }, (c, { tilt, turn, light, shade, flat, sticks = [[0, 0], [0, 0]] }) => {
  const view = space({ tilt, turn });
  const half = [[0, -150], [150, -156], [270, -168], [372, -120], [430, 20], [436, 190], [380, 262], [306, 214], [232, 92], [110, 66], [0, 64]];
  const line = closed([...half, ...half.slice(1, -1).reverse().map(([x, y]) => [-x, y])], 120);
  const face = line.map(([x, y]) => view.at(x, y, 60 + 40 * clamp((y - 60) / 200)));
  const rear = line.map(([x, y]) => view.at(x * 0.97, y * 0.97, -70));
  const outline = hull([...face, ...rear]);
  if (flat) {
    form(c, (q) => { trace(q, face); trace(q, rear); }, flat);
    return outline;
  }
  form(c, (q) => {
    for (let i = 0; i < face.length; i += 2) trace(q, hull([face[i], rear[i], face[(i + 2) % face.length], rear[(i + 2) % face.length]]));
  }, DARK[2], ...plateLight(outline, light, DARK, shade, { litTo: 0.4 }));
  form(c, face, WHITE[0], ...plateLight(face, light, WHITE, shade));
  const disc = (x, y, r, z = 62, n = 28) => circlePts(x, y, r, n).map(([px, py]) => view.at(px, py, z));
  for (const [i, [sx, sy]] of sticks.entries()) {
    const x = i ? 118 : -118;
    form(c, disc(x, 14, 62), WHITE[2]);
    form(c, hull([...disc(x, 14, 30), ...disc(x + 26 * sx, 14 + 26 * sy, 50, 128)]), DARK[2]);
    const cap = disc(x + 26 * sx, 14 + 26 * sy, 50, 130);
    form(c, cap, DARK[0], ...plateLight(cap, light, DARK, shade));
  }
  for (const [x, y] of [[262, -118], [262, -34], [220, -76], [304, -76]]) form(c, disc(x, y, 21), DARK[0]);
  form(c, (q) => {
    trace(q, [[-286, -128], [-238, -128], [-238, -24], [-286, -24]].map(([x, y]) => view.at(x, y, 63)));
    trace(q, [[-314, -100], [-210, -100], [-210, -52], [-314, -52]].map(([x, y]) => view.at(x, y, 63)));
  }, DARK[0]);
  return outline;
});

/** A small suitcase below its handle: the hand grips it at the handle, x along it */
export const suitcase = makeThing({ long: 2300, hold: [0, 0], middle: [0, 640] }, (c, { tilt, turn, light, shade, flat, colours = ['#7b4a32', '#f0b878', '#3a1d1a'] }) => {
  const view = space({ tilt, turn: 0 });
  const more = { light, shade, flatColour: flat };
  const arch = closed([[-330, 190], [-318, 40], [-240, 0], [240, 0], [318, 40], [330, 190], [270, 190], [262, 74], [220, 52], [-220, 52], [-262, 74], [-270, 190]], 96).map(([x, y]) => view.at(x, y, 0));
  const body = board(c, { ...view, at: (x, y, z) => view.at(x, y + 860, z) }, [2200, 1340, 560], { corner: 120, colours, edge: colours, ...more });
  if (!flat) for (const x of [-760, 760]) {
    const strap = [[x - 60, 190], [x + 60, 190], [x + 60, 1530], [x - 60, 1530]].map(([px, py]) => view.at(px, py, 282));
    form(c, strap, colours[2], ...plateLight(body, light, [colours[2], colours[0], P.ink], shade));
    form(c, rrPts(x - 78, 380, 156, 120, 20).map(([px, py]) => view.at(px, py, 286)), P.g2, fall(x - 80, 500, x + 40, 380, P.g4, 0.9));
  }
  form(c, arch, flat ?? colours[2], ...(flat ? [] : plateLight(arch, light, [colours[2], colours[1], '#1d0c12'], shade)));
  return hull([[-330, -30], [330, -30], [330, 60], [-330, 60]].map(([x, y]) => view.at(x, y)));
});

const PORES = Array.from({ length: 34 }, (_, i) => [((i * 0.7549) % 1) * 510 - 255, ((i * 0.5698) % 1) * 320 - 160, 5 + ((i * 7) % 5) * 2.2]);
/** A sponge: soft and yellow at turn 0, its green scrubbing side behind (turn 180) */
export const sponge = makeThing({ long: 580 }, (c, { tilt, turn, light, shade, flat }) => {
  const view = space({ tilt, turn });
  const slab = (z, thick, colours, face) => () => board(c, { ...view, at: (x, y, deep) => view.at(x, y, deep + z) }, [580, 390, thick], { corner: 34, colours, light, shade, flatColour: flat, face });
  const soft = slab(28, 130, ['#f2c14a', '#fff0a8', '#a8692c'], (q) => form(q, (r) => PORES.forEach(([x, y, size]) => trace(r, circlePts(x, y, size, 14))), '#cf9136'));
  const rough = slab(-66, 58, ['#2a7f82', '#8fe0cf', '#114650']);
  const layers = view.way([0, 0, 1])[2] >= 0 ? [rough, soft] : [soft, rough];
  return hull(layers.flatMap((draw) => draw()));
});

/** A plate: its axis is x, so tilt 90 shows us its face */
export const plateDish = makeThing({ long: 1300 }, (c, { tilt, light, shade, flat }) => {
  const view = space({ tilt });
  const outline = turnedBody(c, view, [[-46, 330], [-34, 360], [10, 560], [40, 650], [48, 646]], { colours: WHITE, end: WHITE, light, shade, flatColour: flat });
  if (!flat && tilt > 4) {
    const inside = ring(view, 26, 440, 64);
    form(c, inside, mixHex(WHITE[0], WHITE[2], 0.25), ...plateLight(inside, light, [WHITE[0], WHITE[2], WHITE[1]], 0.6 * shade, { deep: 0.3, litTo: 0.5 }));
    form(c, (q) => { trace(q, ring(view, 44, 610, 64)); trace(q, ring(view, 42, 584, 64).reverse()); }, '#4f7be0');
  }
  return outline;
});

const FRECKLES = Array.from({ length: 30 }, (_, i) => [((i * 0.7549) % 1) * 560 - 280, ((i * 0.5698) % 1) * 330 - 165, 3.2 + ((i * 7) % 4) * 1.1]);
/**
 * A mango. cut 0..1: how much of its cheek is sliced off from the +x end, the slices fall over
 * ripe = true: slimmer, with a red cheek, light freckles, a stem at the −x end and a leaf on it, so nobody takes it for a pumpkin · leaf: false leaves the leaf out
 */
export const mango = makeThing({ long: 640 }, (c, { light, shade, flat, cut = 0, ripe = false, leaf = true }) => {
  const SKIN = ripe ? ['#f0a53a', '#ffe08a', '#a8463a'] : ['#e8923a', '#ffd97a', '#a2502c'];
  const whole = closed(ripe
    ? [[-306, -26], [-296, -108], [-196, -178], [-20, -196], [170, -160], [296, -64], [322, 24], [262, 104], [96, 158], [-110, 170], [-262, 118], [-312, 44]]
    : [[-320, 20], [-270, -120], [-120, -196], [70, -206], [240, -140], [318, -10], [280, 116], [120, 186], [-90, 192], [-250, 136]], 90);
  const at = mix(330, -40, cut);
  if (ripe && !flat) {
    if (leaf) {
      form(c, closed([[-326, 0], [-372, -92], [-352, -214], [-262, -330], [-232, -206], [-262, -88]], 60), '#2f7d5a', ...plateLight([[-372, -330], [-232, -330], [-232, 0], [-372, 0]], light, ['#2f7d5a', '#a8d078', '#174a4a'], shade));
      form(c, [[-322, -14], [-306, -110], [-268, -300], [-262, -300], [-296, -110], [-312, -10]], '#cfe08a');
    }
    form(c, closed([[-296, -14], [-338, -20], [-344, 6], [-298, 22]], 24), '#6b4a34');
  }
  c.save();
  if (cut > 0) {
    c.beginPath();
    c.rect(-400, -300, at + 400, 600);
    c.clip();
  }
  form(c, whole, flat ?? SKIN[0], ...(flat ? [] : ripe
    ? [...plateLight(whole, light, SKIN, shade), orb(-150, -150, 330, '#cf3f45', 0.95, 0.9), orb(-290, 60, 170, '#6f9a4a', 0.75, 1.2), (q) => { q.fillStyle = 'rgba(255, 240, 180, .55)'; q.beginPath(); for (const [x, y, r] of FRECKLES) { q.moveTo(x + r, y); q.arc(x, y, r, 0, 7); } q.fill(); }]
    : [...plateLight(whole, light, SKIN, shade), orb(-210, 60, 190, '#6f9a4a', 0.55, 1.2)]));
  c.restore();
  const high = (ripe ? 176 : 200) * Math.sqrt(Math.max(0, 1 - (at / 322) ** 2));
  const middle = ripe ? -14 : 0;
  if (cut > 0) form(c, closed([[at, middle - high], [at + 0.2 * high, middle], [at, middle + high], [at - 0.2 * high, middle]], 48), flat ?? '#ffc23c', !flat && orb(at, middle, high * 0.7, '#fff0a0', 0.9));
  return whole;
});
