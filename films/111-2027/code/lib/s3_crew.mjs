// 3.10–3.12 · Inside the ring: somebody of the crew takes his helmet off, and what he wants to explain is in it. The real picture comes out of the helmet and goes back into it.
import {
  art, blob, circlePts, clamp, form, H, halo, kf, lin, limb, mix, mixHex, orb, P, personF, personS, personT, rgba, s2, scaled, sh, spline, STRIDE, trace, W,
} from '../../../../bausatz/index.mjs';
import { collar } from '../../../../bausatz/coat.mjs';
import { handAt, mixPose, POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { breath } from '../../../../bausatz/person-parts.mjs';
import { seenFrom } from '../../../../bausatz/slices.mjs';
import { through, timesOf } from './passage.mjs';
import { boltFromAbove, half, LAST_BOLT, RING, tickAngle } from './s3_bolts.mjs';
import { clipped, CREW, CREW_BROWN, fullArm, GLOVED, helmet, longShadow } from './s3_teile.mjs';

const TURN = 2 * Math.PI;

// ── a safety helmet that can be turned any way ──
const DOME = 118; // height of the shell, 100 = half its width
/**
 * A white safety helmet with a lamp, (x, y) = the middle of its rim, R = half the width of the shell in px.
 * phi = tilt: −0.2 worn and seen from slightly above · 0 exactly from the side of the rim · 1.57 we look straight into it · up to 2.1 it hangs like a bowl
 * yaw = turned to the side (π = from behind) · tilt = rolled in the picture · lamp 0..1 its light · glow 0..1 = light inside it · l, r = lit edges · part 'all' | 'back' = only what lies behind a head that is in it
 */
export function safetyHelmet(ctx, x, y, R, { phi = -0.2, yaw = 0, tilt = 0, lamp = 0, glow = 0, l = 0.5, r = 1 } = {}) {
  const [cp, sp, cy, sy] = [Math.cos(phi), Math.sin(phi), Math.cos(yaw), Math.sin(yaw)];
  /** From the helmet (right, up, front) to the picture (x, y, towards us) */
  const to = ([px, up, front]) => {
    const [x1, z1] = [px * cy + front * sy, front * cy - px * sy];
    return [x1, -(up * cp + z1 * sp), z1 * cp - up * sp];
  };
  const high = Math.hypot(DOME * cp, 100 * sp);
  const arc = (wide, tall, from, till, count = 40) => Array.from({ length: count + 1 }, (_, i) => {
    const a = mix(from, till, i / count);
    return [wide * Math.cos(a), tall * Math.sin(a)];
  });
  const rim = Math.abs(sp) * 100;
  const shell = cp >= 0 ? [...arc(100, high, Math.PI, TURN), ...arc(100, rim, 0, Math.PI)] : [...arc(100, high, 0, Math.PI), ...arc(100, rim, Math.PI, TURN)];
  const brim = (grow, up) => Array.from({ length: 64 }, (_, i) => {
    const a = (i / 64) * TURN;
    const wide = 116 + grow + 30 * Math.max(0, Math.cos(a)) ** 2.4;
    return to([wide * Math.sin(a), up, wide * Math.cos(a)]);
  });
  const opening = (wide) => Array.from({ length: 64 }, (_, i) => to([wide * Math.sin((i / 64) * TURN), 0, wide * Math.cos((i / 64) * TURN)]));
  scaled(ctx, x, y, R / 100, (c) => {
    const drawShell = () => {
      form(c, (q) => trace(q, shell), '#c9d2f7', sh(0, 40, 0, -high, '#7381cf', 0.55), sh(-112, 0, -40, 0, '#ffffff', l), sh(116, -20, 40, 10, '#fff4d6', r), sh(100, 0, 74, 0, '#ffd27a', 0.7 * r));
      for (const side of [-0.42, 0, 0.42]) { // three ridges run from the front over the top
        const wide = Math.sqrt(1 - side * side);
        const line = [];
        for (let i = 0; i <= 30; i++) {
          const b = mix(0.1, Math.PI - 0.1, i / 30);
          const p = [side * 100, DOME * Math.sin(b) * wide, 100 * Math.cos(b) * wide];
          const normal = to([side, Math.sin(b) * wide, Math.cos(b) * wide])[2];
          if (normal > 0.03) line.push(to(p));
          else if (line.length > 2) break;
        }
        if (line.length > 3) form(c, limb(line, line.map((_, i) => 5.5 * Math.min(1, i / 4 + 0.4, (line.length - 1 - i) / 4 + 0.4))), rgba('#7f8cd6', 0.6), sh(line[0][0] + 8, 0, line[0][0] - 3, 0, '#ffffff', 0.7 * r));
      }
    };
    // the lamp sits on the front of the shell
    const B = 0.62;
    const [nx, ny, nz] = to([0, Math.sin(B), Math.cos(B)]);
    const [ux, uy] = to([0, Math.cos(B), -Math.sin(B)]);
    const [rx, ry] = to([1, 0, 0]);
    const drawLamp = () => {
      const [px, py] = to([0, DOME * Math.sin(B), 100 * Math.cos(B)]);
      const face = (out, draw) => {
        c.save();
        c.transform(rx || 1e-3, ry, ux, uy || 1e-3, px + nx * out, py + ny * out);
        draw(c);
        c.restore();
      };
      face(2, (q) => form(q, (p) => p.roundRect(-40, -30, 80, 60, 14), '#1a2060'));
      face(12, (q) => form(q, (p) => p.roundRect(-34, -27, 68, 54, 14), '#2a336f', sh(38, 0, 8, 0, '#8f9ae0', 0.7)));
      if (nz > 0) face(18, (q) => {
        form(q, circlePts(0, 0, 25, 40), '#141a4a');
        form(q, circlePts(0, 0, 21, 40), mixHex('#8f7a5a', '#fff1c4', Math.round(lamp * 12) / 12), orb(-3, 4, 20, '#ffffff', 0.35 + 0.65 * lamp));
      });
    };
    const drawBrim = () => {
      const [, dy] = to([0, -9, 0]);
      const turned = (list) => list.map(([px, py]) => [px, py + dy]);
      form(c, turned(brim(0, 0)), '#6f7dca', sh(130, 0, 60, 0, '#ffd89a', 0.7 * r));
      form(c, brim(0, 0), '#e6ebff', sh(0, 60, 0, -10, '#a9b4ea', 0.6), sh(-140, 0, -84, 0, '#ffffff', l), sh(146, 0, 78, 0, '#fff0c8', r));
    };
    if (nz <= 0) drawLamp();
    if (sp <= 0) { // we see it from above: the rim is behind the shell
      drawBrim();
      drawShell();
      if (nz > 0) drawLamp();
      return;
    }
    drawShell();
    if (nz > 0) drawLamp();
    drawBrim();
    // and into it
    const inside = opening(101);
    form(c, inside, '#8d98d8', sh(0, 90 * sp, 0, -40 * sp, '#4a56a8', 0.8));
    clipped(c, opening(95), (q) => {
      form(q, (p) => p.rect(-130, -130, 260, 260), '#141a55', sh(-90, -90, 60, 60, '#0b0f3a', 0.9), sh(120, 60, 10, -10, '#4b58b2', 0.75));
      for (let i = 0; i < 6; i++) { // the webbing that lies on the head
        const a = ((i + 0.5) / 6) * TURN;
        const strap = Array.from({ length: 9 }, (_, k) => {
          const g = (k / 8) * (Math.PI / 2);
          const wide = k ? 97 * Math.cos(g) : 122;
          return to([wide * Math.sin(a), DOME * 0.74 * Math.sin(g), wide * Math.cos(a)]);
        });
        form(q, limb(strap, [9, 8.5, 8, 8, 8, 8, 8, 8, 8]), '#5b69bf', sh(100, 60, -40, -30, '#b9c4f8', 0.7 * r));
      }
      const [mx, my] = to([0, DOME * 0.74, 0]);
      form(q, circlePts(mx, my, 20, 30), '#6b79cc', sh(mx + 20, 0, mx - 14, 0, '#c9d2ff', 0.8));
      if (glow > 0) {
        q.globalAlpha *= glow;
        form(q, (p) => p.rect(-130, -130, 260, 260), '#dff4ff', orb(mx * 0.5, my * 0.4, 130, '#ffffff', 1), sh(0, 130, 0, 30, '#8fc9f2', 0.6));
      }
    });
  }, tilt);
}

// ── inside the ring ──
/** A tunnel of steel that bends away to the right. Metres: radius of its ribs, height of our eyes over the boards, of its middle over our eyes */
const BORE = { radius: 3.4, f: 1700, eye: 1.5, middle: 1.06, horizon: 434, x: 742 };
/** How far in front of us the ribs of the tunnel stand, metres */
export const RIBS = [3.85, 5.1, 6.9, 9.4, 13, 18.5, 27, 41, 50];
const bend = (z) => 15.4 * (z / 41) ** 2;
/**
 * Where a point of the tunnel is on the screen: aside, up from our eyes, depth
 * back = metres that the camera has gone back, or { back, rise = metres it has gone up, x, horizon = the point of the screen where the tunnel would end if it were straight }
 */
export const inTheBore = (aside, up, z, back = 0) => {
  const view = typeof back === 'number' ? { back } : back;
  const k = BORE.f / (z + view.back);
  return [(view.x ?? BORE.x) + (aside + bend(Math.max(0, z))) * k, (view.horizon ?? BORE.horizon) - (up - (view.rise ?? 0)) * k, k];
};
/** The front end of the tunnel lies one metre in front of our first place in it: { x, y, r } on the screen */
export const mouthAt = (view) => {
  const [x, y, k] = inTheBore(0, BORE.middle, 1, view);
  return { x, y, r: BORE.radius * k };
};
const TONES = [
  ['#171c5e', '#4a3f94', '#0c1044'], ['#1d2168', '#6a4c98', '#0e124a'], ['#2a2a7a', '#8f5f98', '#12154f'], ['#3b3388', '#bd7a86', '#181a58'],
  ['#5a4290', '#e39c6c', '#241f64'], ['#8d5c8f', '#f6bd70', '#3b2a72'], ['#cf8b72', '#ffdf9e', '#6b4680'], ['#d08a70', '#b9707a', '#ffe3a0'], ['#fff0c4', '#fffdf2', '#fffdf2'],
];
/** The tunnel from rib `first` on, camera `back` metres behind its place in 3.10. ports: the round windows in the wall */
export function bore(ctx, { back = 0, first = 0, ports = true, light = 1 } = {}) {
  const ring = RIBS.map((z) => {
    const [x, y, k] = inTheBore(0, BORE.middle, z, back);
    return { x, y, r: BORE.radius * k };
  });
  const onWall = (i, share, angle, grow = 0.95) => { // a point of the wall between rib i and the next one
    const [a, b] = [ring[i], ring[Math.min(i + 1, ring.length - 1)]];
    const r = mix(a.r * 0.93, b.r * grow, share);
    return [mix(a.x, b.x, share) + r * Math.cos(angle), mix(a.y, b.y, share) + r * Math.sin(angle)];
  };
  const far = RIBS.length - 2; // behind this one the tunnel turns away: what follows is only seen through it
  const round = (x, y, r, [hx, hy, hole] = []) => (c) => { // a disc without the part that the next one hides anyway: that saves most of the time
    c.arc(x, y, r, 0, TURN);
    if (hole > 1) {
      c.moveTo(hx + hole, hy);
      c.arc(hx, hy, hole, TURN, 0, true);
    }
  };
  ctx.save();
  for (let i = first; i < RIBS.length; i++) {
    const { x, y, r } = ring[i];
    if (r > 5200) continue;
    if (i > far) {
      ctx.beginPath();
      ctx.arc(ring[far].x, ring[far].y, 0.92 * ring[far].r, 0, 7);
      ctx.clip();
    }
    const [base, lit, dark] = TONES[i];
    const next = ring[Math.min(i + 1, RIBS.length - 1)];
    const [ax, ay] = [(next.x - x) * 0.1, (next.y - y) * 0.1];
    if (i < RIBS.length - 1) {
      form(ctx, round(x, y, r, [x + ax * 0.5, y + ay * 0.5, 0.92 * r]), mixHex(dark, base, 0.42), sh(x + r, y + r * 0.3, x + r * 0.2, y, dark, 0.9), sh(x - 1.05 * r, y - r * 0.2, x - 0.75 * r, y, mixHex(base, lit, 0.4), 0.7));
      if (r > 130) { // the bolts of the rib
        const count = 36;
        form(ctx, (c) => {
          for (let k = 0; k < count; k++) {
            const a = ((k + 0.5) / count) * TURN;
            const [px, py] = [x + 0.965 * r * Math.cos(a), y + 0.965 * r * Math.sin(a)];
            c.moveTo(px + 0.011 * r, py);
            c.arc(px, py, 0.011 * r, 0, 7);
          }
        }, mixHex(base, lit, 0.35), sh(x + r, 0, x - r * 0.4, 0, dark, 0.9));
      }
      // the inner edge of the rib catches the light, most of all on the left, where the tunnel bends away
      form(ctx, round(x + ax * 0.5, y + ay * 0.5, 0.935 * r, [x + ax, y + ay, 0.9 * r]), lit, sh(x + r, y, x - 0.45 * r, y, dark, 0.95), sh(x, y + r * 1.1, x, y + 0.2 * r, dark, 0.5));
    }
    const rr = i < RIBS.length - 1 ? 0.915 * r : r;
    const inThere = Math.hypot(next.x - x - ax, next.y - y - ay) + next.r < rr;
    form(ctx, round(x + ax, y + ay, rr, inThere ? [next.x, next.y, 0.985 * next.r] : []), base, sh(x + rr, y + 0.2 * rr, x + 0.1 * rr, y, dark, 0.95), sh(x - 1.02 * rr, y - 0.1 * rr, x - 0.42 * rr, y, lit, 0.85), sh(x, y - rr, x, y - 0.5 * rr, dark, 0.55));
    if (ports && i < 5 && r > 200) {
      for (const [from, till] of [[-2.62, -2.16], [-1.62, -1.12], [-0.62, -0.2], [2.72, 3.06]]) {
        const quad = (g, h) => [[0.24 + g, from + h], [0.24 + g, till - h], [0.72 - g, till - h], [0.72 - g, from + h]].map(([share, angle]) => onWall(i, share, angle));
        const soft = (points) => (q) => blob(q, points, { k: 0.34 });
        form(ctx, soft(quad(-0.05, -0.05)), mixHex(base, lit, 0.3), sh(x + r, 0, x - r * 0.3, 0, dark, 0.8));
        form(ctx, soft(quad(0.02, 0.015)), '#5f79da', sh(x - r, y - r, x + r * 0.2, y, '#b9cbff', 0.85), sh(x + r, y + 0.4 * r, x + 0.2 * r, y - 0.2 * r, '#2b3a94', 0.9));
      }
    }
  }
  ctx.restore();
  const lamp = ring[far];
  if (light > 0) { // the lamp itself hangs behind the bend: we only see what it does to the wall
    halo(ctx, lamp.x + 0.55 * lamp.r, lamp.y, 5.2 * lamp.r, P.g1, 0.62 * light, { flat: 0.92, grain: 0.3 });
    halo(ctx, lamp.x + 0.5 * lamp.r, lamp.y, 1.25 * lamp.r, '#fff8e0', 0.9 * light);
  }
  // working lamps hang on a cable under the roof
  const hook = (z) => inTheBore(-0.5, BORE.middle + BORE.radius * 0.86, z, back);
  for (let i = Math.max(first, 1); i < far - 1; i++) {
    const [from, till] = [hook(RIBS[i]), hook(RIBS[i + 1])];
    const cable = Array.from({ length: 13 }, (_, k) => {
      const v = k / 12;
      const [x, y, scale] = hook(1 / mix(1 / RIBS[i], 1 / RIBS[i + 1], v));
      return [x, y + 0.5 * scale * Math.sin(Math.PI * v)];
    });
    form(ctx, limb(cable, cable.map((_, k) => 0.018 * mix(from[2], till[2], k / 12))), '#0e1248');
  }
  for (let i = far - 1; i >= Math.max(first, 1); i--) {
    const [x, y, k] = hook(RIBS[i]);
    if (y < -60 || k > 420) continue;
    form(ctx, (c) => c.roundRect(x - 0.05 * k, y - 0.02 * k, 0.1 * k, 0.16 * k, 0.02 * k), '#1a1f66');
    form(ctx, (c) => c.arc(x, y + 0.24 * k, 0.12 * k, 0, 7), '#fff3cc', orb(x, y + 0.24 * k, 0.1 * k, '#ffffff', 1));
    halo(ctx, x, y + 0.24 * k, 0.95 * k, P.g1, 0.62 * light, { grain: 0.25 });
  }
}
/** The boards he stands on */
export function boards(ctx, back = 0) {
  const depth = [1.05, 2.9, 3.85, 5.1, 6.9, 9.4, 13, 18.5, 27];
  const edge = (side, extra = 0) => depth.map((z) => inTheBore(side, -BORE.eye - extra, z, back));
  const flat = (list) => list.map(([x, y]) => [x, y]);
  form(ctx, flat([...edge(-1.5, 0.3), ...edge(1.5).reverse()]), '#0d1046');
  form(ctx, flat([...edge(-1.5), ...edge(1.5).reverse()]), '#54408a', sh(0, 1180, 0, 640, '#1c1b5e', 0.95), sh(1300, 540, 860, 800, '#ffcf86', 0.95));
  form(ctx, flat([...edge(-1.5), ...edge(-1.5, 0.16).reverse()]), '#2a2168', sh(0, 560, 0, 820, '#ffcf86', 0.75));
  for (let z = 3.2; z < 22; z += mix(0.34, 1.1, lin(3, 22, z))) { // the gaps between the planks
    const [a, b] = [z, z + 0.05].map((depthOf) => [inTheBore(-1.5, -BORE.eye, depthOf, back), inTheBore(1.5, -BORE.eye, depthOf, back)]);
    form(ctx, flat([a[0], a[1], b[1], b[0]]), rgba('#17164f', 0.8));
  }
}
const place = () => art('crew bore', W + 240, H + 240, (c) => {
  c.translate(120, 120);
  form(c, (q) => q.rect(-120, -120, W + 240, H + 240), '#0c1044');
  bore(c);
  boards(c);
  colleague(c);
}, 1);
/** Somebody else goes on working, further in */
export function colleague(c, back = 0) {
  const [x, y, k] = inTheBore(1.02, -BORE.eye, 11.4, back);
  const h = 1.74 * k;
  longShadow(c, [x, y], [x - 1.9 * h * 0.62, y + 0.5 * h], h, (q, look) => personS(q, 0, 0, 1000, { arms: 'none', look }), { colour: '#1a1a58', a: 0.75 });
  personS(c, x, y, h, { look: CREW_BROWN, arms: 'carry', act: 0.6, flip: false, lean: 0.06, nod: 0.1, l: 0.15, r: 1, shade: 0.8 });
  helmet(c, x + 0.01 * h, y - 0.934 * h, 0.067 * h, { turn: 0.8, l: 0.2, r: 1 });
}
/** Hoses hang into the picture, close to the lens and dark. Only their left side catches the lamp */
const hoses = () => art('crew hoses', 800, H + 240, (c) => {
  for (const [points, wide, tone, lit] of [
    [[[800, 40], [640, 430], [668, 840], [810, 1010]], 36, '#0a0d3c', '#6d4a8c'],
    [[[610, -60], [500, 270], [584, 650], [810, 800]], 42, '#0e1248', '#8f5c8e'],
    [[[380, -60], [420, 170], [600, 330], [820, 380]], 28, '#0c1044', '#6d4a8c'],
  ]) {
    form(c, limb(points, [wide, wide]), tone);
    form(c, limb(points.map(([x, y]) => [x - 0.55 * wide, y + 0.12 * wide]), [0.3 * wide, 0.34 * wide, 0.3 * wide]), null, sh(300, 300, 900, 900, lit, 0.85));
    for (let k = 1; k < 16; k++) { // ribbed
      const [x, y] = spline(points, 16)[k];
      form(c, circlePts(x, y, wide * 1.06, 24), null, sh(x + wide, y, x - 0.2 * wide, y, '#060930', 0.35));
    }
  }
}, 1);

const HOSES = [W - 700, -120];

// ── who explains ──
const HIM = { x: 742, foot: 1868, h: 1650 };
const ON = { x: HIM.x, y: HIM.foot - 0.93 * HIM.h, R: 118, phi: -0.2 };
const BOWL = { x: HIM.x + 2, y: 742, R: 168, phi: 1.94 };

/** When what happens in 3.10 */
export function crewPlan(s) {
  const off = s.w('tried') + 0.24;
  return { start: s.r('3.10'), off, down: off + 0.34, held: off + 1.02, glow: [off + 1.15, s.b - 0.42] };
}
/** When what happens in 3.12: his helmet goes on, he shrugs, his arms sink and he turns round to go back to work */
export function shrugPlan(s) {
  const shrug = s.w('someone');
  return { start: s.a, up: shrug - 0.53, on: shrug - 0.04, shrug, sink: shrug + 0.84, turn: shrug + 1.18, dark: [s.a + 0.46, s.a + 0.74] };
}
/** The way of the helmet from his head (0) to the front of his chest (1) */
function helmetAt(u, t) {
  const lift = s2(lin(0, 0.36, u));
  const down = s2(lin(0.26, 1, u));
  const round = s2(lin(0.2, 0.94, u));
  return {
    x: mix(ON.x, BOWL.x, down) + 10 * Math.sin(Math.PI * u), y: mix(ON.y - 165 * lift, BOWL.y, down), R: mix(ON.R, BOWL.R, s2(lin(0.05, 0.9, u))),
    phi: mix(ON.phi, BOWL.phi, round), tilt: 0.05 * Math.sin(Math.PI * u) + 0.012 * Math.sin(t * 1.3) * down, u,
  };
}
/** The same angle, written so that the way to it from `last` is the short one */
const nearTo = (last, angle) => angle + 360 * Math.round((last - angle) / 360);
/**
 * One of his arms in the units of his body, side −1 | 1 = left or right in the picture. Three things it can do, and all ways between them:
 * hold the helmet from the side, open 0..1 = go out with the palm up, rest 0..1 = hang down like personF({ arms: 'down' }) · high 0..1 = the shoulder is pulled up
 */
function armOf(side, cap, { open = 0, rest = 0, high = 0, glow = 0 }) {
  const name = side > 0 ? 'left' : 'right';
  const rim = [cap.x + side * 1.12 * cap.R * Math.cos(cap.tilt), cap.y + side * 1.12 * cap.R * Math.sin(cap.tilt) + mix(6, 10, cap.u)];
  const holds = { palm: [((rim[0] - HIM.x) * 1000) / HIM.h, ((rim[1] - HIM.foot) * 1000) / HIM.h], elbow: [side * kf(cap.u, [[0, 206, s2], [0.34, 176, s2], [1, 206, s2]]), kf(cap.u, [[0, -772, s2], [0.34, -846, s2], [1, -634, s2]])], yaw: -side * mix(16, 20, cap.u), pitch: 0, roll: side * mix(-14, -30, cap.u) };
  const out = turnTo([side * 0.9, -0.24, 0.36], [side * 0.06, -0.8, 0.6], name);
  const asks = { palm: [side * 292, -706 - 26 * high], elbow: [side * 160, -606 - 22 * high], yaw: nearTo(holds.yaw, out.yaw), pitch: out.pitch, roll: nearTo(holds.roll, out.roll) };
  const hangs = { palm: [side * 134, -440], elbow: [side * 138, -606], yaw: nearTo(asks.yaw, -side * 100), pitch: 0, roll: nearTo(asks.roll, side * 180) };
  const value = (pick) => mix(mix(pick(holds), pick(asks), open), pick(hangs), rest);
  return {
    side, shoulder: [side * mix(98, 94, high), -768 - 40 * high], elbow: [value((p) => p.elbow[0]), value((p) => p.elbow[1])], palm: [value((p) => p.palm[0]), value((p) => p.palm[1])],
    how: { side: name, plain: true, girth: 1.06, l: 0.35, r: 1, under: 0.25 * glow, shade: 0.75, pose: mixPose(mixPose(POSE.pat, POSE.open, open), POSE.relaxed, rest), yaw: value((p) => p.yaw), pitch: value((p) => p.pitch), roll: value((p) => p.roll) },
  };
}
/**
 * He, from the hips up. cap = where his helmet is, see helmetAt() · open, rest, high = what his arms do, see armOf() · glow 0..1 = the light in the helmet, it also lights his face
 * lamp 0..1 · nod, turn = his head
 */
function explainer(ctx, t, { cap, open = 0, rest = 0, high = 0, glow = 0, lamp = 1, nod = 0, turn = 0 }) {
  const { x, foot, h } = HIM;
  const size = mix(114, 126, cap.u);
  const cloth = { size, sun: [0.86, -0.4], shine: 0.95, rim: 0.4, shade: 0.8, wide: [48, 43, 31] };
  const arms = [-1, 1].map((side) => armOf(side, cap, { open, rest, high, glow }));
  personF(ctx, x, foot, h, { t, look: CREW, hair: 'short', arms: 'none', nod, turn, l: 0.35, r: 1, shade: 0.62 });
  if (glow > 0) { // the light out of the helmet reaches his chest and, from below, his chin
    halo(ctx, cap.x, cap.y, 2.7 * cap.R, '#bfe6ff', 0.6 * glow, { grain: 0.3 });
    clipped(ctx, (c) => c.ellipse(x, foot - 0.915 * h, 0.051 * h, 0.066 * h, 0, 0, 7), (c) => halo(c, x, foot - 0.8 * h, 0.115 * h, '#d9f2ff', 0.62 * glow, { grain: 0.12 }));
  }
  scaled(ctx, x, foot, h / 1000, (c) => {
    const lit = Math.abs(1 - 2 * rest); // hanging sleeves are lit like those of the figure that turns round afterwards. On the way there the light leaves the inner edge of the left one before it comes to the outer edge
    for (const { side, shoulder, palm, how, elbow } of arms) {
      const light = side < 0 ? { sun: [0.86 * (1 - 2 * rest), -0.4 * lit], shine: mix(0.95, 0.35, rest) * s2(lit), shade: 0.8 * s2(lit) } : {};
      fullArm(c, GLOVED, shoulder, palm, how, { ...cloth, ...light, rim: 0.4 * (1 - rest), elbow });
    }
    c.translate(0, -breath(t));
    collar(c, CREW, seenFrom(0), { l: 0.35, r: 1 });
  });
  safetyHelmet(ctx, cap.x, cap.y, cap.R, { phi: cap.phi, tilt: cap.tilt, lamp, glow, l: 0.45, r: 1 });
  if (open > 0 || rest > 0) return;
  scaled(ctx, x, foot, h / 1000, (c) => {
    for (const { shoulder, palm, how, elbow } of arms) { // the fingers are behind the rim, the thumb lies on it
      const { thumb, wrist } = handAt(...palm, size, { ...how, elbow });
      const root = [mix(thumb[0], wrist[0], 0.62), mix(thumb[1], wrist[1], 0.62)];
      clipped(c, limb([[thumb[0], thumb[1]], root], [0.085 * size, 0.13 * size]), (q) => fullArm(q, GLOVED, shoulder, palm, how, { ...cloth, elbow, part: 'hand' }));
    }
  });
}
/** GLOVED for a cut through the coat: nothing dark lies under it that could show as a line along the cut */
const GLOVED_CUT = { ...GLOVED, legs: CREW.coat, shoe: CREW.coat[0] };
/** He turns round and goes back to work. round 0 = he looks at us … 1 = we see his back, ph = steps. The helmet and the gloves stay with him */
export function leaving(ctx, t, { round, ph = 0, amp = 0 }) {
  const { x, foot, h } = HIM;
  const light = { l: 0.35, r: 1, shade: 0.62 };
  const figure = (c, look) => {
    if (round >= 1) personF(c, x, foot, h, { t, look, hair: 'short', back: 1, ph, amp, ...light });
    else personT(c, x, foot, h, { t, look, hair: 'short', side: 1, back: round > 0.5 ? 1 : 0, u: Math.abs(1 - 2 * round), ...light });
  };
  figure(ctx, CREW);
  clipped(ctx, (c) => c.rect(x - 0.3 * h, foot - 0.52 * h, 0.6 * h, 0.182 * h), (c) => figure(c, GLOVED_CUT));
  const aside = Math.sin(Math.PI * s2(round));
  safetyHelmet(ctx, x + 0.012 * h * aside, ON.y - 0.004 * h * aside, ON.R, { phi: ON.phi, yaw: Math.PI * s2(round), lamp: 1, l: 0.45, r: 1 });
}
/** The lamp on the helmet while he wears it, on the screen: { x, y, r } */
export const LAMP = { x: ON.x, y: ON.y - 83, r: 24 };

function flare(ctx, x, y, r, a) {
  if (a <= 0) return;
  halo(ctx, x, y, 15 * r, P.g1, 0.55 * a, { flat: 0.95 });
  halo(ctx, x, y, 4.6 * r, '#fffbe8', 0.95 * a);
  halo(ctx, x, y, 26 * r, P.g1, 0.3 * a, { flat: 0.045, grain: 0.1 });
}

/** 3.10 */
export function crew(ctx, t, s) {
  const plan = crewPlan(s);
  ctx.drawImage(place(), -120, -120);
  const cap = helmetAt(clamp((t - plan.off) / (plan.held - plan.off)), t);
  const glow = s2(lin(...plan.glow, t));
  const lamp = 1 - s2(lin(plan.off + 0.1, plan.off + 0.45, t));
  explainer(ctx, t, { cap, glow, lamp: Math.max(lamp, 0), nod: mix(0.05, -0.55, s2(lin(plan.down + 0.2, plan.held + 0.2, t))), turn: 0.12 * Math.sin((t - plan.start) * 1.1) });
  ctx.drawImage(hoses(), HOSES[0], HOSES[1]);
  if (cap.u < 0.5) flare(ctx, LAMP.x + cap.x - ON.x, LAMP.y + cap.y - ON.y, LAMP.r, lamp);
}
/** What he does in 3.12: the light in his helmet goes out and it goes on his head, its lamp shines, and he shrugs with both arms and shakes his head, because he cannot explain it better */
const shrugAt = (t, plan) => ({
  cap: helmetAt(1 - lin(plan.up, plan.on, t), t),
  open: s2(lin(plan.shrug, plan.shrug + 0.27, t)), rest: s2(lin(plan.sink, plan.sink + 0.36, t)),
  high: kf(t, [[plan.shrug + 0.04, 0], [plan.shrug + 0.26, 1, s2], [plan.sink - 0.12, 0.86, s2], [plan.sink + 0.22, 0, s2]]),
  glow: 1 - s2(lin(...plan.dark, t)), lamp: s2(lin(plan.on - 0.05, plan.on + 0.15, t)),
  nod: kf(t, [[plan.up, 0.1], [plan.on, 0, s2], [plan.shrug + 0.26, -0.2, s2], [plan.sink, -0.2, s2], [plan.sink + 0.3, 0, s2]]),
  turn: kf(t, [[plan.shrug + 0.08, 0], [plan.shrug + 0.28, -0.3, s2], [plan.shrug + 0.54, 0.34, s2], [plan.shrug + 0.78, -0.2, s2], [plan.sink + 0.24, 0, s2]]),
});
/** 3.12 */
export function shrugging(ctx, t, s) {
  const plan = shrugPlan(s);
  ctx.drawImage(place(), -120, -120);
  explainer(ctx, t, shrugAt(t, plan));
  ctx.drawImage(hoses(), HOSES[0], HOSES[1]);
  flare(ctx, LAMP.x, LAMP.y, LAMP.r, s2(lin(plan.on, plan.on + 0.3, t)));
}

/** 3.12 from further away, as far as the front end of the tunnel. view = see inTheBore() */
export function stepBack(ctx, t, s, view) {
  const plan = shrugPlan(s);
  const mouth = mouthAt(view);
  form(ctx, (c) => c.arc(mouth.x, mouth.y, mouth.r, 0, 7), '#10144c', sh(mouth.x - mouth.r, mouth.y - 0.3 * mouth.r, mouth.x - 0.5 * mouth.r, mouth.y, '#5b4a9c', 0.9), sh(mouth.x + mouth.r, mouth.y + 0.5 * mouth.r, mouth.x + 0.3 * mouth.r, mouth.y, '#0a0d38', 0.8));
  bore(ctx, { back: view });
  boards(ctx, view);
  colleague(ctx, view);
  const ph = Math.max(0, t - plan.turn - 0.46) * 1.1;
  const near = BORE.f * 1.8 / HIM.h;
  const z = near + STRIDE * 1.8 * ph; // he really walks away from us
  const [x, foot, k] = inTheBore(-bend(near), -((HIM.foot - BORE.horizon) * near) / BORE.f, z, view);
  through(ctx, { x: HIM.x, y: HIM.foot, r: BORE.f / near }, { x, y: foot, r: k }, (c) => {
    const round = lin(plan.turn, plan.turn + 0.46, t);
    if (round > 0) leaving(c, t, { round, ph, amp: s2(lin(plan.turn + 0.46, plan.turn + 0.68, t)) });
    else explainer(c, t, shrugAt(t, plan));
    flare(c, LAMP.x, LAMP.y, LAMP.r, s2(lin(plan.on, plan.on + 0.3, t)) * (1 - s2(lin(0, 0.42, round))));
  });
  const gone = 1100 * s2(lin(0, 1.1, view.back)); // the hoses hang where the camera has been: they swing out of its way
  if (gone < 1000) ctx.drawImage(hoses(), HOSES[0] + gone, HOSES[1]);
}

// ── 3.09 → 3.10 · the last golden bolt is the lamp on a helmet ──
export const boltIsALamp = {
  k: 'fn', lead: 0, dur: 0.94, // HALF has stood for a second and a half
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const bolt = { x: RING.x + 0.832 * RING.r * Math.cos(tickAngle(LAST_BOLT)), y: RING.y + 0.832 * RING.r * Math.sin(tickAngle(LAST_BOLT)), r: 48 };
    const meet = { x: 900, y: 372, r: 132 }; // here the bolt is as large as it gets, and its cap is the lens of the lamp
    const near = s2(lin(0, 0.4, u));
    const now = { x: mix(bolt.x, meet.x, near), y: mix(bolt.y, meet.y, near), r: Math.exp(mix(Math.log(bolt.r), Math.log(meet.r), near)) };
    const open = lin(0.34, 0.74, u);
    if (open < 1) {
      through(ctx, bolt, now, (c) => half(c, t, s));
      form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), rgba('#0a0d3a', 0.78 * s2(lin(0.06, 0.36, u))));
      ctx.save();
      ctx.globalAlpha *= lin(0.01, 0.1, u); // above the veil it goes on shining, at first exactly as large as in the ring
      boltFromAbove(ctx, now.x, now.y, now.r * mix(1.13, 1, near), 'gold');
      ctx.restore();
    }
    const away = s2(lin(0.34, 1, u));
    const lens = 0.72 * meet.r;
    const lamp = { x: mix(meet.x, LAMP.x, away), y: mix(meet.y, LAMP.y, away), r: Math.exp(mix(Math.log(lens), Math.log(LAMP.r), away)) };
    if (open > 0) {
      const wide = lens * 0.7 + 1700 * open ** 2.2;
      const next = timesOf(s, '3.10', '3.11');
      clipped(ctx, (c) => c.arc(lamp.x, lamp.y, wide, 0, 7), (c) => through(c, LAMP, lamp, (q) => crew(q, t, next)));
      if (open < 1) for (const [ahead, much] of [[150, 0.12], [70, 0.2], [16, 0.9]]) form(ctx, (c) => { // a bright edge, and its light runs ahead of it
        c.arc(lamp.x, lamp.y, wide + ahead * (1 - open), 0, TURN);
        c.arc(lamp.x, lamp.y, Math.max(1, wide - 10 * (1 - open)), TURN, 0, true);
      }, rgba('#fff3cf', much * (1 - open)));
    }
    const flash = s2(lin(0.12, 0.36, u)) * (1 - s2(lin(0.42, 0.95, u)));
    const at1 = open > 0 ? lamp : { x: now.x, y: now.y, r: 0.72 * now.r };
    halo(ctx, at1.x, at1.y, 5.2 * at1.r, '#fff6d8', 0.95 * flash, { grain: 0.3 });
    halo(ctx, at1.x, at1.y, 1100, P.g1, 0.5 * flash, { grain: 0.3 });
    return undefined;
  },
};

/**
 * The real picture in the opening of the helmet. near 0 = it is as large as the opening … 1 = it fills the screen, and `outside` came along as if the camera had dived in
 * shown 0..1 = the picture, edge 0..1 = the bright rim around it
 */
function filmInTheHelmet(ctx, near, outside, clip, { shown, edge }) {
  const grow = (from, to) => Math.exp(mix(Math.log(from), Math.log(to), near));
  const [wide, tall] = [0.95 * BOWL.R, 0.95 * BOWL.R * Math.sin(BOWL.phi)];
  const [x, y] = [mix(BOWL.x, W / 2, near), mix(BOWL.y, H / 2, near)];
  through(ctx, { x: BOWL.x, y: BOWL.y, r: wide }, { x, y, r: grow(wide, 1010) }, outside);
  const [a, b] = [grow(wide, W / 2 + 2), grow(tall, H / 2 + 2)];
  const power = 2 / mix(2, 0.06, near); // from an ellipse to a rectangle
  const outline = (more) => Array.from({ length: 121 }, (_, i) => {
    const angle = (i / 120) * TURN;
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    return [x + (a + more) * Math.sign(cos) * Math.abs(cos) ** (1 / power), y + (b + more) * Math.sign(sin) * Math.abs(sin) ** (1 / power)];
  });
  ctx.save();
  ctx.globalAlpha *= shown;
  clipped(ctx, outline(0), (c) => {
    const size = grow(Math.max(wide / (W / 2), tall / (H / 2)) * 1.02, 1);
    c.translate(x, y);
    c.scale(size, size);
    c.translate(-W / 2, -H / 2);
    clip(c);
  });
  ctx.restore();
  if (edge > 0) form(ctx, (c) => {
    trace(c, outline(7));
    trace(c, outline(-4).reverse());
  }, rgba('#f2fbff', 0.8 * edge * shown));
}

// ── 3.10 → 3.11 · we dive into the helmet, and the real picture is in it ──
export const helmetOpens = {
  k: 'fn', lead: 0.45, dur: 0.96, // ends between two frames of the real film, not on one
  fn(ctx, u, before, clip) {
    if (u === 0) return before(ctx);
    if (u >= 1) return clip(ctx);
    return filmInTheHelmet(ctx, s2(u), before, clip, { shown: lin(0, 0.16, u), edge: 1 - lin(0.45, 0.95, u) });
  },
};

// ── 3.11 → 3.12 · we come out of the helmet again, and the picture goes out together with the light in it ──
export const helmetCloses = {
  k: 'fn', lead: 0.12, dur: 0.84, // over before he lifts the helmet
  fn(ctx, u, clip, after) {
    if (u === 0) return clip(ctx);
    if (u >= 1) return after(ctx);
    return filmInTheHelmet(ctx, 1 - s2(u), after, clip, { shown: 1 - lin(0.72, 1, u), edge: lin(0.05, 0.55, u) });
  },
};
