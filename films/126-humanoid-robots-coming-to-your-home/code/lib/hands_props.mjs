// What hands hold for a moment: knife, match, phone, microphone, mug, chain, banknote, controller, suitcase, sponge, plate, mango. Same options as in things.mjs, and .held({ … }) for a hand.
import { circlePts, clamp, form, halo, mix, mixHex, orb, P, rrPts, trace } from '../../../../bausatz/index.mjs';
import { fall } from '../../../../bausatz/hands-light.mjs';
import { board, makeThing, onFace, plateLight, ring, space, turnedBody } from '../../../../bausatz/hands-solid.mjs';
import { closed, hull } from '../../../../bausatz/hands-shape.mjs';

const STEEL = ['#b9bfdc', '#fbfcff', '#5c6396'];
const DARK = ['#27316f', '#7d92e6', '#0e1440'];
const WOOD = ['#8a4f33', '#e0a570', '#46231c'];
const WHITE = ['#e9e3ea', '#fffdf4', '#7a78b8'];
const PAPER = [P.cream, '#fffdf2', '#a08bb0'];

/** Kitchen knife: x runs from the handle to the point, turn 0 = we see its flat side with the edge below, turn 90 = we look down on its back */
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

/** A reporter's microphone, its head at +x. foam = its colours */
export const microphone = makeThing({ long: 1240, hold: [-250, 0], middle: [0, 0] }, (c, { tilt, turn, light, shade, flat, foam = ['#39408c', '#8fa3f5', '#151a4a'] }) => {
  const view = space({ tilt, turn });
  const more = { light, shade, flatColour: flat };
  const handle = () => turnedBody(c, view, [[-620, 42], [-612, 54], [-590, 62], [-300, 72], [100, 88], [190, 96]], { colours: DARK, end: DARK, ...more });
  const collar = () => turnedBody(c, view, [[176, 96], [186, 108], [238, 114], [250, 104]], { colours: STEEL, end: STEEL, ...more });
  const head = () => turnedBody(c, view, [[244, 98], [270, 138], [320, 168], [400, 180], [480, 168], [550, 128], [592, 74], [606, 28]], { colours: foam, end: null, ...more });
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

/** Coffee mug, open at +x. ear = where its handle sits, degrees round it: 90 = on the right */
export const mug = makeThing({ long: 520, upright: true }, (c, { tilt, turn, light, shade, flat, coffee = 0.86, ear = 90, colours = ['#e2a93c', '#fff0b8', '#8f5a26'] }) => {
  const view = space({ tilt, turn });
  const angle = ((ear + turn) * Math.PI) / 180;
  const front = Math.cos(angle) * Math.cos((tilt * Math.PI) / 180) >= 0;
  const flatView = space({ tilt });
  const handle = () => {
    const line = closed([[150, 196], [152, 300], [96, 364], [-20, 372], [-112, 316], [-126, 190]], 48).slice(0, 41);
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    const rim = (grow, side) => line.map(([x, r]) => [x + (x - 10) * grow, 190 + (r - 190) * (1 + grow)]).map(([x, r]) => flatView.at(x, r * sin + side * 26 * cos, r * cos - side * 26 * sin));
    const [outer, inner] = [0.13, -0.24].map((grow) => [rim(grow, 1), rim(grow, -1)]);
    const strips = [outer, inner, [outer[0], inner[0]], [outer[1], inner[1]]]; // its broad outside and inside, its two narrow edges
    const band = strips.flatMap(([a, b]) => a.slice(1).map((p, i) => hull([a[i], p, b[i], b[i + 1]])));
    form(c, (q) => band.forEach((piece) => trace(q, piece)), flat ?? colours[0], ...(flat ? [] : plateLight(band.flat(), light, colours, shade)));
  };
  if (!front) handle();
  const outline = turnedBody(c, flatView, [[-250, 168], [-246, 180], [-228, 194], [-200, 200], [240, 206], [250, 204]], { colours, end: null, light, shade, flatColour: flat });
  if (!flat && tilt > 0) {
    form(c, ring(flatView, 250, 206), mixHex(colours[0], colours[1], 0.6));
    const inside = ring(flatView, 250, 188);
    form(c, inside, colours[2]);
    c.save();
    c.beginPath();
    trace(c, inside);
    c.clip();
    const pool = ring(flatView, mix(-230, 236, coffee), 188);
    form(c, pool, '#4a2418', ...plateLight(pool, light, ['', '#b9743c', '#1d0c12'], shade, { deep: 0.4 }));
    c.restore();
  }
  if (front) handle();
  return outline;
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

/** Kitchen sponge */
export const sponge = makeThing({ long: 580 }, (c, { tilt, turn, light, shade, flat }) => {
  const view = space({ tilt, turn });
  const outline = board(c, view, [580, 390, 170], { corner: 34, colours: ['#f2c14a', '#fff0a8', '#a8692c'], back: ['#2f8f86', '#8fe0cf', '#124a52'], edge: ['#dba238', '#ffe08a', '#8a5224'], light, shade, flatColour: flat, face: (q) => {
    [[-190, -90, 22], [-60, 60, 30], [90, -110, 18], [200, 40, 26], [-150, 110, 16], [30, -30, 14], [150, 130, 14], [-230, 20, 12]].forEach(([x, y, r]) => form(q, circlePts(x, y, r, 18), '#c98a30'));
  } });
  return outline;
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

/** A mango. cut 0..1: how much of its cheek is sliced off from the +x end, the slices fall over */
export const mango = makeThing({ long: 640 }, (c, { light, shade, flat, cut = 0 }) => {
  const SKIN = ['#e8923a', '#ffd97a', '#a2502c'];
  const whole = closed([[-320, 20], [-270, -120], [-120, -196], [70, -206], [240, -140], [318, -10], [280, 116], [120, 186], [-90, 192], [-250, 136]], 90);
  const at = mix(330, -40, cut);
  c.save();
  if (cut > 0) {
    c.beginPath();
    c.rect(-400, -300, at + 400, 600);
    c.clip();
  }
  form(c, whole, flat ?? SKIN[0], ...(flat ? [] : [...plateLight(whole, light, SKIN, shade), orb(-210, 60, 190, '#6f9a4a', 0.55, 1.2)]));
  c.restore();
  const high = 200 * Math.sqrt(Math.max(0, 1 - (at / 322) ** 2));
  if (cut > 0) form(c, closed([[at, -high], [at + 0.2 * high, 0], [at, high], [at - 0.2 * high, 0]], 48), flat ?? '#ffc23c', !flat && orb(at, 0, high * 0.7, '#fff0a0', 0.9));
  return whole;
});
