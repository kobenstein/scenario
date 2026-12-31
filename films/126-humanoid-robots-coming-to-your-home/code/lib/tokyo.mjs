// The small pale robot from Tokyo: a round head with two oval openings for eyes, a body like a bean, two flippers. As large as a parrot on a shoulder.
// Its eyes are lit only while somebody is inside. No real device looks like this one.
// 4.51 to 4.69, and its eyes come back in 5.37.
//
//   little(ctx, x, y, h, { yaw: 30, eyes: 1, wave: 1, t })     the whole robot. x, y = middle of its underside, h = height
//   littleAt(x, y, h, { yaw: 30 })                              where its eyes, its chest and its flippers are
//   twoEyes(ctx, 960, 460, 680, { glow: 1, inside })            only the two eyes, very large
import { blob, clamp, form, halo, lin, mix, mixHex, orb, P, rgba, s2, scaled, sh } from '../../../../bausatz/index.mjs';
import { page } from './home_stage.mjs';
import { nameTag } from './s1a_parts.mjs';

/** Its shell, the dark behind its eyes, and the light in them */
export const LITTLE = { base: '#dcd6ea', lit: '#fffaf0', dark: '#7d76b4', seam: '#8f88bd', hole: '#171238', deep: '#0a0722' };
const RAD = Math.PI / 180;
const HEAD = { y: -655, r: 302 };
/** An eye sits so many degrees beside the middle of the face, and so high. Its size is in shares of the distance between the two. */
const EYE = { aside: 27, up: 3, rx: 0.265, ry: 0.37 };
const APART = 2 * HEAD.r * Math.sin(EYE.aside * RAD);
const SHOULDER = { y: -352, out: 150 };
const FLIPPER = 276;

/** All that depends on how it stands, in its own units: 1000 = its height, origin under its feet */
function posture({ yaw = 0, turn = 0, nod = 0, tilt = 0, wave = 0, sway = 0, t = 0, arms = [0, 0] } = {}) {
  const face = yaw + 52 * turn;
  const up = EYE.up + 24 * nod;
  const lean = sway * 0.07;
  const neck = [0, -372];
  const roll = 0.3 * tilt;
  /** A spot on the skull, seen from `a` degrees beside the face and `e` degrees above its middle → { x, y, depth } before the head is tilted */
  const onHead = (a, e) => { const [b, c] = [(face + a) * RAD, (e + up) * RAD]; return { x: HEAD.r * Math.sin(b) * Math.cos(c), y: HEAD.y - HEAD.r * Math.sin(c), depth: Math.cos(b) * Math.cos(c) }; };
  const turned = ([x, y]) => { const [dx, dy] = [x - neck[0], y - neck[1]]; const [co, si] = [Math.cos(roll + lean), Math.sin(roll + lean)]; return [neck[0] + dx * co - dy * si + 420 * lean, neck[1] + dx * si + dy * co]; };
  const eyes = [-1, 1].map((side) => { // near the edge of the head it gets narrow, and it stays inside
    const at = onHead(side * EYE.aside, 0);
    const wide = clamp(at.depth / Math.cos(EYE.aside * RAD), 0, 1.12);
    const room = HEAD.r - 1.16 * EYE.rx * APART * wide;
    return { ...at, x: clamp(at.x, -room, room), wide };
  });
  const flippers = [-1, 1].map((side, i) => {
    const a = (yaw + side * 90) * RAD;
    const lift = side > 0 ? Math.max(wave, arms[1]) : arms[0];
    const beat = side > 0 ? 0.26 * wave * Math.sin(7.4 * t) : 0;
    const outward = Math.sin(a);
    const angle = mix(0.36, 2.12, s2(lift)) + beat; // from hanging to up beside its head
    return { from: [SHOULDER.out * outward + 372 * lean, SHOULDER.y], to: [SHOULDER.out * outward + 372 * lean + FLIPPER * Math.sin(angle) * (Math.abs(outward) < 0.25 ? 0.25 : outward), SHOULDER.y + FLIPPER * Math.cos(angle)], depth: Math.cos(a), i };
  });
  return { face, up, lean, roll, neck, turned, eyes, flippers, chest: { x: 172 * Math.sin(yaw * RAD) + 220 * lean, y: -205, wide: Math.max(0, Math.cos(yaw * RAD)) } };
}

/**
 * Where things are on it, in px: littleAt(x, y, h, the same options as little())
 * → { eyes: [[x, y], [x, y]], eyeSize: [rx, ry], chest: { x, y, scale }, head: { x, y, r }, hands: [[x, y], [x, y]] }. scale = px per unit
 */
export function littleAt(x, y, h, options = {}) {
  const k = h / 1000;
  const p = posture(options);
  const px = ([u, v]) => [x + u * k, y + v * k];
  const [hx, hy] = px(p.turned([0, HEAD.y]));
  return {
    eyes: p.eyes.map((eye) => px(p.turned([eye.x, eye.y]))),
    eyeSize: [EYE.rx * APART * k, EYE.ry * APART * k],
    chest: { x: x + p.chest.x * k, y: y + p.chest.y * k, scale: k },
    head: { x: hx, y: hy, r: HEAD.r * k },
    hands: p.flippers.map(({ to }) => px(to)),
  };
}
/** The height at which the eyes of little() stand `w` px apart: from a close picture of its eyes back to the whole robot */
export const heightForEyes = (w) => (1000 * w) / APART;

const share = (u) => s2(clamp(u));
const EGG = [[0, -1], [0.62, -0.79], [0.97, -0.24], [0.94, 0.34], [0.58, 0.85], [0, 1], [-0.58, 0.85], [-0.94, 0.34], [-0.97, -0.24], [-0.62, -0.79]];
const eyeShape = (x, y, rx, ry) => (c) => blob(c, EGG.map(([u, v]) => [x + u * rx, y + v * ry]), { k: 0.56 });

/** One eye, a hole in the shell: the rim that catches light, the dark behind it, what is in it, and the lamp */
function eye(ctx, x, y, rx, ry, { glow = 0, look = LITTLE, inside = null, rim = 1 }) {
  form(ctx, eyeShape(x, y, rx * 1.13, ry * 1.1), look.seam, sh(x + rx, y + ry * 1.2, x - rx * 0.2, y - ry * 0.2, look.lit, 0.95 * rim), sh(x - rx * 1.1, y - ry * 1.2, x + rx * 0.1, y, look.dark, 0.9));
  form(ctx, eyeShape(x, y, rx, ry), look.hole, sh(x - rx * 0.6, y - ry * 1.1, x + rx * 0.3, y + ry * 0.5, look.deep, 1), sh(x + rx * 0.9, y + ry * 1.15, x + rx * 0.2, y + ry * 0.35, '#3d3478', 0.75 * (1 - glow)));
  if (inside) form(ctx, eyeShape(x, y, rx, ry), null, inside);
  if (glow > 0) {
    const g = clamp(glow);
    form(ctx, eyeShape(x, y, rx, ry), rgba(P.amber, g), orb(x, y + ry * 0.12, ry * 1.25, '#ffd98a', g, 0.9), orb(x, y + ry * 0.06, ry * 0.86, P.g0, g, 0.8));
  } else {
    form(ctx, (c) => c.ellipse(x - rx * 0.36, y - ry * 0.46, rx * 0.17, ry * 0.2, 0.5, 0, 7), rgba('#c9c2f2', inside ? 0.16 : 0.42));
  }
}

/**
 * Only its two eyes, as large as you like. x, y = the middle between them, w = distance of their middles (4.57: 680 → they stand at x 620 and 1300).
 * glow 0..1 or [left, right] · inside(ctx, i) paints what is seen in eye i, in px of the picture, clipped to the opening · look = colours like LITTLE
 */
export function twoEyes(ctx, x, y, w, { glow = 0, inside = null, look = LITTLE, rim = 1, halos = 1 } = {}) {
  const [rx, ry] = [EYE.rx * w, EYE.ry * w];
  [-1, 1].forEach((side, i) => {
    const g = Array.isArray(glow) ? glow[i] : glow;
    eye(ctx, x + (side * w) / 2, y, rx, ry, { glow: g, look, rim, inside: inside && ((c) => inside(c, i)) });
    if (g > 0) halo(ctx, x + (side * w) / 2, y, ry * 2.6, P.amber, 0.75 * g * halos, { grain: 0.3 });
  });
}

/**
 * little(ctx, x, y, h, options): the robot, sitting on (x, y), h px high.
 *
 * Turn   yaw in degrees: 0 faces us, 90 to the right, 180 from behind · turn −1..1 only its head, nod −1..1 (1 = up), tilt −1..1 lays its head on its side
 * Eyes   0..1, dark to awake, or [left, right]
 * Arms   wave 0..1 = its right flipper (on our right) goes up and greets, with t it beats · arms [left, right] 0..1 = how high each one is, without greeting
 * Body   sway −1..1 leans to the side
 * Sign   a name on its chest: 'CHIFUYU', '' = an empty tag, or { name, w = its width in thousandths of h, lift, flat … } as in nameTag()
 * Light  l, r 0..1 on the left and right edge, shade 0..1, look = colours like LITTLE, lamp 0..1 = how far the light of its own eyes falls on it
 * flat   a colour: only its silhouette, for shadows · only: ['head', 'body', 'left', 'right']
 */
export function little(ctx, x, y, h, options = {}) {
  const { eyes = 0, sign = null, l = 0.9, r = 0.35, shade = 0.55, flat = null, only = null, look = LITTLE, lamp = 1 } = options;
  const p = posture(options);
  const has = (part) => !only || only.includes(part);
  const colour = flat ? { base: flat, lit: flat, dark: flat, seam: flat, hole: flat, deep: flat } : look;
  const lit = (...steps) => (flat ? [] : steps);
  const bright = [eyes].flat();
  const fromLeft = share(0.5 + 2.5 * (l - r)); // 1 = the light comes from the left, 0 = from the right, and it goes over from one to the other
  const inShade = (at, a) => [[1, fromLeft], [-1, 1 - fromLeft]].filter(([, part]) => part > 0.01).map(([s, part]) => sh(...at(s), colour.dark, a * part)); // the side away from it
  scaled(ctx, x, y, h / 1000, (c) => {
    const flipper = ({ from, to, i, depth }) => {
      if (!has(i ? 'right' : 'left')) return;
      const bend = [mix(from[0], to[0], 0.55), mix(from[1], to[1], 0.55)];
      const length = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
      const [nx, ny] = [-(to[1] - from[1]) / length, (to[0] - from[0]) / length];
      const up = share(1.5 * (nx * (1 - 2 * fromLeft) - 0.6 * ny) + 0.5); // how much its side s = 1 looks at the light, which comes from the left or the right, and from above
      const paddle = [[-0.1, 0], [0, -34], [0.32, -52], [0.64, -60], [0.92, -44], [1.08, 0], [0.92, 44], [0.64, 60], [0.32, 52], [0, 34]].map(([u, out]) => [mix(from[0], to[0], u) + nx * out, mix(from[1], to[1], u) + ny * out]);
      const sides = [[1, up], [-1, 1 - up]].filter(([, a]) => a > 0.01);
      form(c, (q) => blob(q, paddle), mixHex(colour.base, colour.dark, flat ? 0 : depth < -0.15 ? 0.45 : 0.08), ...lit(
        ...sides.map(([s, a]) => sh(bend[0] - s * nx * 60, bend[1] - s * ny * 60, bend[0] + s * nx * 36, bend[1] + s * ny * 36, colour.dark, a * (0.4 + 0.5 * shade))),
        ...sides.map(([s, a]) => sh(bend[0] + s * nx * 74, bend[1] + s * ny * 74, bend[0], bend[1], colour.lit, a * Math.max(l, r)))));
    };
    const [far, near] = [...p.flippers].sort((a, b) => a.depth - b.depth);
    const behind = [far, near].filter((f) => f.depth < 0.02);
    const before = [far, near].filter((f) => f.depth >= 0.02);
    behind.forEach(flipper);
    if (has('body')) {
      const w = p.lean * 1;
      const shape = [[372 * w - 118, -400], [372 * w, -424], [372 * w + 118, -400], [300 * w + 176, -300], [120 * w + 208, -150], [196, -34], [140, 0, 1], [-140, 0, 1], [-196, -34], [120 * w - 208, -150], [300 * w - 176, -300]];
      form(c, (q) => blob(q, shape), colour.base, ...lit(sh(0, 40, 0, -170, colour.dark, 0.35 + 0.5 * shade), ...inShade((s) => [250 * s, 0, -10 * s, -60], 0.35 + 0.6 * shade),
        sh(-226, -200, -70, -190, colour.lit, l), sh(226, -200, 84, -190, colour.lit, r), sh(0, -430, 0, -330, colour.dark, 0.75)));
    }
    before.forEach((f) => (Math.abs(f.depth) < 0.9 ? flipper(f) : null));
    if (sign !== null && !flat && p.chest.wide > 0.1 && has('body')) {
      const tag = typeof sign === 'string' ? { name: sign } : sign;
      c.save();
      c.translate(p.chest.x, p.chest.y - 8);
      c.scale(p.chest.wide, 1);
      nameTag(c, 0, 0, tag.w ?? 272, { l: 0.9, r: 0.3, flat: 1, ...tag });
      c.restore();
    }
    if (has('head')) {
      c.save();
      c.translate(420 * p.lean + p.neck[0], p.neck[1]);
      c.rotate(p.roll + p.lean);
      c.translate(-p.neck[0], -p.neck[1]);
      const R = HEAD.r;
      const knob = (side) => { const a = (p.face + side * 90) * RAD; return { x: (R + 4) * Math.sin(a), depth: Math.cos(a), wide: 0.34 + 0.66 * Math.abs(Math.cos(a)) }; };
      const drawKnob = ({ x: kx, wide, depth }) => { if (depth < -0.62) return; form(c, (q) => q.ellipse(kx, HEAD.y + 14, 66 * wide, 66, 0, 0, 7), mixHex(colour.base, colour.dark, flat ? 0 : 0.3), ...lit(sh(kx - 70 * wide, HEAD.y - 50, kx + 20, HEAD.y + 20, colour.lit, l), sh(kx + 60 * wide, HEAD.y + 70, kx, HEAD.y + 10, colour.dark, 0.8))); };
      const knobs = [-1, 1].map(knob);
      knobs.filter((q) => q.depth <= 0.05).forEach(drawKnob);
      const skull = [[0, -1.0], [0.56, -0.86], [0.93, -0.42], [1.0, 0.06], [0.86, 0.56], [0.48, 0.88], [0, 0.96], [-0.48, 0.88], [-0.86, 0.56], [-1.0, 0.06], [-0.93, -0.42], [-0.56, -0.86]].map(([u, v]) => [R * u, HEAD.y + R * v]);
      form(c, (q) => blob(q, skull), colour.base, ...lit(sh(0, HEAD.y + 1.05 * R, 0, HEAD.y + 0.3 * R, colour.dark, 0.3 + 0.5 * shade), ...inShade((s) => [1.05 * R * s, HEAD.y + 0.3 * R, 0.12 * R * s, HEAD.y], 0.3 + 0.62 * shade),
        sh(-1.1 * R, HEAD.y - 0.5 * R, -0.2 * R, HEAD.y - 0.1 * R, colour.lit, l), sh(1.1 * R, HEAD.y - 0.5 * R, 0.4 * R, HEAD.y - 0.2 * R, colour.lit, r)), (q) => {
        if (flat) return; // the seam of its cap runs round the skull above the eyes
        q.strokeStyle = rgba(colour.seam, 0.8);
        q.lineWidth = 7;
        q.beginPath();
        for (let i = 0; i <= 24; i++) { const a = (-90 + (i / 24) * 180) * RAD; const e = (39 + p.up) * RAD; const px = R * Math.sin(a) * Math.cos(e * 0.92); const py = HEAD.y - R * Math.sin(e) + 0.2 * R * Math.cos(a) * Math.sin(p.up * RAD + 0.12); if (i) q.lineTo(px, py); else q.moveTo(px, py); }
        q.stroke();
      });
      knobs.filter((q) => q.depth > 0.05).forEach(drawKnob);
      if (!flat) p.eyes.forEach((at, i) => {
        if (at.wide > 0.02) eye(c, at.x, at.y, EYE.rx * APART * at.wide, EYE.ry * APART, { glow: bright[i] ?? bright[0], look, rim: Math.max(l, r) });
      });
      c.restore();
      if (!flat) p.eyes.forEach((at, i) => {
        const g = bright[i] ?? bright[0];
        if (g <= 0 || at.wide <= 0) return;
        const [ex, ey] = p.turned([at.x, at.y]);
        halo(c, ex, ey, 300, P.amber, 0.6 * g * lamp * s2(lin(0, 0.6, at.wide)), { grain: 0.3 });
      });
    }
    before.forEach((f) => (Math.abs(f.depth) >= 0.9 ? flipper(f) : null));
  });
}

/** Its silhouette as a figure for castShadow() and floorShadow(): 1000 units high, feet at 0 */
export const littleShadow = (colour, options = {}) => (ctx) => little(ctx, 0, 0, 1000, { ...options, flat: colour });
/** The robot on a page of its own, so that it can fade or lie behind an edge as one piece */
export function littleOnPage(ctx, x, y, h, options, alpha = 1) {
  if (alpha <= 0) return;
  const [picture, c] = page('s4b little', ctx.canvas.width, ctx.canvas.height);
  c.setTransform(ctx.getTransform());
  little(c, x, y, h, options);
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.resetTransform();
  ctx.drawImage(picture, 0, 0);
  ctx.restore();
}
