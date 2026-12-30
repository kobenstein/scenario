// The sofa, so long and so high that he can sit on it and your feet do not reach the floor. The room around it, the view under it, and the kerb where it ends up.
import { blob, clamp, form, halo, limb, mix, mixHex, orb, P, plate, prng, rgba, scaled, sh, W } from '../../../../bausatz/index.mjs';
import { besides, box, grid, inLight, NORMAL, openRoom, PAD, paintSurface, patch, smooth, throughOpening, tone } from './home_stage.mjs';
import { drape } from './home_bath.mjs';
import { house } from './home_house.mjs';
import { lightOf, material, SKY } from './home_light.mjs';
import { tree } from './home_yard.mjs';

/** Metres. seat = height of the cushions, back, arm = upper edges, inner = where you can sit, legs = x of the three front legs and their height */
export const SOFA = { wide: 6.3, inner: 2.42, seat: 0.94, back: 1.62, arm: 1.32, deep: 1.7, legs: [-2.72, 0, 2.72], leg: 0.42, own: '#7d4a92' };
const PIPE = '#d9c8ea';

const bar = (x0, y0, x1, y1, r) => (q) => q.roundRect(x0, y0, x1 - x0, y1 - y0, r);
/** A cushion: round corners r, its upper edge arches by rise */
const cushion = (x0, y0, x1, y1, r, rise = 0.03) => (q) => { q.moveTo(x0, y1 - r); q.lineTo(x0, y0 + r); q.quadraticCurveTo(x0, y0, x0 + r, y0); q.quadraticCurveTo((x0 + x1) / 2, y0 - 2 * rise, x1 - r, y0); q.quadraticCurveTo(x1, y0, x1, y0 + r); q.lineTo(x1, y1 - r); q.quadraticCurveTo(x1, y1, x1 - r, y1); q.lineTo(x0 + r, y1); q.quadraticCurveTo(x0, y1, x0, y1 - r); };
/** One leg: turned wood, slightly splayed, with a brass foot. (x, 0) = the floor under it, one unit = one metre */
export function sofaLeg(ctx, x, h, lean, [shade, body, lit], brass, side = 1) {
  const [x0, x1] = [x, x + lean];
  form(ctx, [[x0 - 0.085, -h - 0.02], [x0 + 0.085, -h - 0.02], [x1 + 0.042, 0], [x1 - 0.042, 0]], body, sh(x0 + side * 0.09, 0, x0 - side * 0.02, 0, lit), sh(x0 - side * 0.09, 0, x0 + side * 0.01, 0, shade), sh(0, -h, 0, -h * 0.72, shade, 0.9));
  const u = 0.24;
  form(ctx, [[mix(x1, x0, u) - 0.054, -h * u], [mix(x1, x0, u) + 0.054, -h * u], [x1 + 0.043, 0], [x1 - 0.043, 0]], brass[1], sh(x1 + side * 0.05, 0, x1 - side * 0.02, 0, brass[2]), sh(x1 - side * 0.05, 0, x1, 0, brass[0]));
}

/**
 * The sofa itself: sofa(ctx, x, y, k, { from, L, l, r, top, worn, rise })
 * (x, y) = the floor under the middle of its front (or of its back, seen from behind), k = px per metre · from: 'front' | 'back'
 * L = colours of a light · l, r = colour of the light on its left and right side or null, top = colour that falls on it from above · worn 0..1 = patches · rise = how much of the seat we see from above, metres
 */
export function sofa(ctx, x, y, k, { from = 'front', L = lightOf('evening').L, l = null, r = null, top = L.cool, worn = 0, rise = 0.1 } = {}) {
  const [dark, body, lit] = material(SOFA.own, L);
  const deep = mixHex(dark, L.shadow, 0.45);
  const wood = [mixHex('#3a2036', L.shadow, 0.6), mixHex('#8a5636', L.air, L.dim * 0.55), mixHex('#c58a4c', L.key, 0.3)];
  const [wide, inner] = [SOFA.wide / 2, SOFA.inner];
  const pipe = mixHex(PIPE, L.air, 0.45);
  const soft = (path, colour, { x0, x1, y0, y1 }, strength = 1) => form(ctx2, path, colour,
    sh(0, y1 + 0.02, 0, mix(y1, y0, 0.55), deep, 0.95), top && sh(0, y0 - 0.02, 0, mix(y0, y1, 0.42), top, 0.6 * strength), l && sh(x0 - 0.02, 0, x0 + 0.5, 0, l, 0.85 * strength), r && sh(x1 + 0.02, 0, x1 - 0.5, 0, r, 0.85 * strength));
  let ctx2 = ctx;
  scaled(ctx, x, y, k, (c) => {
    ctx2 = c;
    for (const leg of SOFA.legs) sofaLeg(c, leg, SOFA.leg, 0.05 * Math.sign(leg), wood, L.brass, l && !r ? -1 : 1);
    if (from === 'back') {
      for (const s of [-1, 1]) { const [a, b] = s < 0 ? [-wide, -wide + 0.9] : [wide - 0.9, wide]; soft(bar(a, -SOFA.arm, b, -SOFA.leg, 0.2), mixHex(body, dark, 0.4), { x0: a, x1: b, y0: -SOFA.arm, y1: -SOFA.leg }); }
      const edge = { x0: -inner - 0.28, x1: inner + 0.28, y0: -SOFA.back, y1: -SOFA.leg - 0.04 };
      soft((q) => blob(q, [[edge.x0, -0.46, 1], [edge.x0 - 0.04, -1.1], [edge.x0 + 0.03, -1.5], [edge.x0 + 0.24, -1.61], [-1.2, -1.64], [0, -1.62], [1.2, -1.64], [edge.x1 - 0.24, -1.61], [edge.x1 - 0.03, -1.5], [edge.x1 + 0.04, -1.1], [edge.x1, -0.46, 1]]), body, edge);
      for (const s of [-0.9, 0.9]) form(c, (q) => blob(q, limb([[s, -1.6], [s * 1.01, -1.05], [s, -0.48]], [0.006, 0.012, 0.007], 14)), deep); // seams
      for (const s of [-0.9, 0.9]) for (const v of [-1.18]) form(c, (q) => q.arc(s, v, 0.05, 0, 7), dark, sh(s, v - 0.06, s, v + 0.02, lit));
      form(c, (q) => blob(q, limb([[edge.x0 + 0.06, -1.47], [edge.x0 + 0.26, -1.575], [-1.2, -1.603], [0, -1.583], [1.2, -1.603], [edge.x1 - 0.26, -1.575], [edge.x1 - 0.06, -1.47]], Array(7).fill(0.012), 60), { k: 0.5 }), top ? mixHex(pipe, top, 0.6) : pipe);
      return;
    }
    // back with two long cushions
    soft((q) => blob(q, [[-inner - 0.25, -0.6, 1], [-inner - 0.28, -1.36], [-inner - 0.02, -1.6], [0, -1.62], [inner + 0.02, -1.6], [inner + 0.28, -1.36], [inner + 0.25, -0.6, 1]]), mixHex(body, dark, 0.35), { x0: -inner - 0.28, x1: inner + 0.28, y0: -1.62, y1: -0.7 });
    for (const s of [-1, 1]) {
      const [a, b] = s < 0 ? [-inner - 0.02, -0.015] : [0.015, inner + 0.02];
      soft(cushion(a, -1.52, b, -0.84, 0.16), body, { x0: a, x1: b, y0: -1.56, y1: -0.8 }, 0.8);
      for (let i = 1; i < 6; i++) { // stitched channels
        const x = mix(a, b, i / 6);
        form(c, (q) => blob(q, limb([[x, -1.5], [x, -1.2], [x, -0.9]], [0.004, 0.011, 0.005], 14)), deep);
        form(c, (q) => blob(q, limb([[x + 0.018, -1.46], [x + 0.018, -1.2], [x + 0.018, -0.98]], [0.002, 0.007, 0.002], 14)), top ? mixHex(body, top, 0.4) : lit);
      }
    }
    // seat: its upper side, then the front of the two cushions
    form(c, [[-inner + 0.08, -SOFA.seat - rise], [inner - 0.08, -SOFA.seat - rise], [inner + 0.02, -SOFA.seat + 0.05], [-inner - 0.02, -SOFA.seat + 0.05]], mixHex(body, top ?? lit, 0.25), sh(0, -SOFA.seat - rise, 0, -SOFA.seat, deep, 0.85));
    form(c, bar(-inner - 0.3, -0.7, inner + 0.3, -SOFA.leg, 0.03), dark, sh(0, -SOFA.leg, 0, -0.6, deep), l && sh(-wide, 0, -wide + 1.6, 0, l, 0.5), r && sh(wide, 0, wide - 1.6, 0, r, 0.5));
    for (const s of [-1, 1]) {
      const [a, b] = s < 0 ? [-inner - 0.02, -0.012] : [0.012, inner + 0.02];
      soft(cushion(a, -SOFA.seat + 0.012, b, -0.61, 0.11, 0.012), body, { x0: a, x1: b, y0: -SOFA.seat, y1: -0.6 }, 1);
      form(c, (q) => blob(q, limb([[a + 0.06, -0.9], [mix(a, b, 0.5), -0.925], [b - 0.06, -0.9]], [0.008, 0.011, 0.008], 30)), top ? mixHex(pipe, top, 0.35) : pipe);
    }
    // arms: rolled, wide enough for a cat
    for (const s of [-1, 1]) {
      const [a, b] = s < 0 ? [-wide, -inner + 0.02] : [inner - 0.02, wide];
      const m = mix(a, b, 0.5);
      soft((q) => blob(q, [[a + 0.13, -SOFA.leg, 1], [a + 0.11, -0.86], [a, -1.02], [a + 0.06, -1.25], [m, -SOFA.arm], [b - 0.06, -1.25], [b, -1.02], [b - 0.11, -0.86], [b - 0.13, -SOFA.leg, 1]]), body, { x0: a, x1: b, y0: -SOFA.arm, y1: -SOFA.leg });
      form(c, (q) => { q.arc(m, -1.045, 0.2, 0, 7); q.arc(m, -1.045, 0.183, 0, 7, true); }, mixHex(pipe, dark, 0.35));
      form(c, (q) => q.arc(m, -1.045, 0.183, 0, 7), mixHex(body, dark, 0.45), sh(m, -1.24, m, -1.0, top ?? lit, 0.45));
      form(c, (q) => q.arc(m, -1.045, 0.035, 0, 7), L.brass[1], sh(m - 0.03, -1.08, m + 0.01, -1.04, L.brass[2]));
    }
    if (worn > 0) {
      c.globalAlpha *= worn;
      const patchwork = (px, py, w, h, turn, colour) => scaled(c, px, py, 1, (q) => {
        form(q, bar(-w / 2, -h / 2, w / 2, h / 2, 0.02), mixHex(colour, L.air, 0.4), sh(0, h / 2, 0, -h * 0.2, mixHex(colour, L.shadow, 0.6), 0.8));
        for (let i = 0; i < 6; i++) for (const e of [-1, 1]) form(q, box(mix(-w / 2, w / 2, (i + 0.35) / 6), e * h * 0.5 - 0.025, mix(-w / 2, w / 2, (i + 0.35) / 6) + 0.012, e * h * 0.5 + 0.025), pipe);
      }, turn);
      patchwork(1.62, -0.76, 0.46, 0.2, 0.05, '#3f63c9');
      patchwork(-2.78, -0.78, 0.34, 0.3, -0.12, '#8d7fa0');
    }
  });
}

/** The shadow of whoever sits on it, seen from the front, thrown on back and cushions. (x, y) and k as in sofa(), [right, down] = how far it falls, metres. draw(ctx) = the sitting figure once more, flat */
export function sofaShadow(ctx, x, y, k, [right, down], draw, alpha = 0.5) {
  const { inner, seat, back, leg } = SOFA;
  form(ctx, (q) => q.roundRect(x - (inner + 0.2) * k, y - (back - 0.02) * k, 2 * (inner + 0.2) * k, (back - leg) * k, 0.2 * k), null, (c) => {
    c.globalAlpha *= alpha;
    for (const [from, to, share] of [[-300, y - seat * k, 1], [y - seat * k, 2000, 0.45]]) { // on the back, then on the front of the cushions, which is closer to him
      c.save();
      c.beginPath();
      c.rect(-300, from, 2600, to - from);
      c.clip();
      c.translate(right * share * k, down * k);
      draw(c);
      c.restore();
    }
  });
}

/** A standing lamp, 3.7 m high, so it lights a giant's book. (x, y) = its foot, k = px per metre · on 0..1, tilt in radians */
export function floorLamp(ctx, x, y, k, { L = lightOf('evening').L, on = 0, tilt = 0, side = 1 } = {}) {
  scaled(ctx, x, y, k, (c) => {
    form(c, (q) => q.ellipse(0, -0.03, 0.42, 0.07, 0, 0, 7), L.brass[0], sh(side * 0.42, 0, -side * 0.1, 0, L.brass[1]));
    form(c, bar(-0.035, -3.1, 0.035, -0.05, 0.02), L.brass[1], sh(side * 0.04, 0, 0, 0, L.brass[2]), sh(-side * 0.04, 0, 0, 0, L.brass[0]));
    if (on > 0) halo(c, 0, -3.05, 3.2, P.g3, 0.55 * on);
    const cloth = material('#c9b7a0', L);
    form(c, [[-0.4, -3.72], [0.4, -3.72], [0.74, -2.72], [-0.74, -2.72]], mixHex(cloth[1], P.g1, on), sh(-side * 0.76, 0, side * 0.1, 0, mixHex(cloth[0], P.g3, on)), !on && sh(side * 0.78, 0, side * 0.2, 0, cloth[2]), on > 0 && orb(0, -2.95, 0.85, '#fffbe6', 0.9 * on));
    form(c, box(-0.75, -2.76, 0.75, -2.7), mixHex(cloth[0], P.g4, on));
    form(c, (q) => blob(q, limb([[0.4, -2.72], [0.41, -2.5], [0.4, -2.36]], [0.006, 0.006, 0.016], 10)), L.brass[2]);
  }, tilt);
}

// ── the living room ──
const ROOM = { x: [-8.6, 8.2], back: 5.2, near: -12, ceiling: 6.3 };
const WINDOW = { x: [-7.2, -4.3], y: [1.1, 5.4], Z: ROOM.back };
const SCREEN = { x: [-3.5, 3.5], y: [1.55, 5.3], Z: ROOM.back - 0.06 };
const STANDING = { x: 4.35, Z: 1.2 };
const VIEWS = {
  front: { x: -0.35, h: 1.7, d: 9.6, yh: 566, f: 1700 },
  back: { x: 0, h: 2.05, d: 8.4, yh: 566, f: 1700 },
  under: { x: 1.36, h: 0.17, d: 2.7, yh: 590, f: 1700 },
};
const WALL = { side: 'back', at: ROOM.back, u: ROOM.x, v: [0, ROOM.ceiling] };
const FLOOR = { side: 'floor', at: 0, u: ROOM.x, v: [ROOM.near, ROOM.back] };
const TOP = { side: 'ceiling', at: ROOM.ceiling, u: ROOM.x, v: [ROOM.near, ROOM.back] };
const LEFT = { side: 'left', at: ROOM.x[0], u: [ROOM.near, ROOM.back], v: [0, ROOM.ceiling] };
const RIGHT = { side: 'right', at: ROOM.x[1], u: [ROOM.near, ROOM.back], v: [0, ROOM.ceiling] };
const PLANES = [WALL, TOP, LEFT, RIGHT, FLOOR];
const RUG = { x: [-4.1, 4.1], Z: [-2.7, 3.1] };

/** Moon or sun through the window: four panes thrown over floor and rug, towards us and to the right */
const thrown = (slant) => ([x, , Z]) => {
  const way = ROOM.back - Z;
  const [u, v] = [(x - slant * way - WINDOW.x[0]) / (WINDOW.x[1] - WINDOW.x[0]), (way * 0.86 - 0.7) / 5.4];
  const soft = 0.012 + 0.006 * way;
  if (u < -0.1 || u > 1.1 || v < -0.1 || v > 1.1) return 0;
  const inside = smooth(-soft, soft, u) * smooth(-soft, soft, 1 - u) * smooth(-soft, soft, v) * smooth(-soft, soft, 1 - v);
  return inside * smooth(0.012, 0.03 + soft, Math.abs(u - 0.5)) * smooth(0.012, 0.03 + soft, Math.abs(v - 0.5));
};

/** source: 'window' = its own light · 'lamp' = the standing lamp burns · 'screen' = the television, tint = its colour */
const paintLounge = (source, view) => (ctx, S, L) => {
  const deep = L.wall[0][1];
  const pane = throughOpening(WINDOW, 4);
  const film = throughOpening(SCREEN, 5);
  const bulb = [STANDING.x, 2.95, STANDING.Z];
  const lamp = (p, n) => { const way = bulb.map((value, i) => value - p[i]); const d = Math.hypot(...way) + 0.3; return Math.max(0.06, (way[0] * n[0] + way[1] * n[1] + way[2] * n[2]) / d) / d ** 1.5; };
  const base = 0.12 + 0.1 * L.sun;
  const value = (plane) => (p) => {
    const n = NORMAL[plane.side];
    if (source === 'lamp') return 0.13 + 0.8 * tone(lamp(p, n), 3.2);
    if (source === 'screen') return 0.05 + 0.8 * tone(film(p, n), 1.9) + (plane === WALL ? 0.34 * Math.exp(-besides(SCREEN, p[0], p[1]) / 0.9) : 0);
    return base + 0.7 * tone(pane(p, n), 3) + (plane === WALL ? 0.32 * Math.exp(-besides(WINDOW, p[0], p[1]) / 1.5) : 0);
  };
  const warm = [[0, deep], [0.16, mixHex(deep, '#2a1c4a', 0.4)], [0.36, '#3a2a60'], [0.56, '#7a4d58'], [0.78, '#cf8f4c'], [1, P.g1]];
  const cold = [[0, '#050822'], [0.2, '#0b1444'], [0.45, '#1c3580'], [0.75, '#5a80d8'], [1, '#dfe8ff']];
  const stops = source === 'lamp' ? warm : source === 'screen' ? cold : L.wall;
  const edge = source === 'lamp' ? P.g1 : source === 'screen' ? '#b8ccff' : L.cool;
  for (const [i, plane] of PLANES.entries()) paintSurface(ctx, S, plane, value(plane), plane === FLOOR && source === 'window' ? L.floor : stops, { grain: 0.32, seed: 111 + i });
  for (const plane of [WALL, LEFT, RIGHT]) { // boards up to his knee, with a rail
    form(ctx, patch(S, plane, plane.u[0], 0, plane.u[1], 1.0), rgba(deep, 0.3));
    form(ctx, patch(S, plane, plane.u[0], 0.9, plane.u[1], 1.0), rgba(deep, 0.4));
    inLight(ctx, S, plane, (p) => 0.1 + 1.1 * value(plane)(p), (c) => { form(c, patch(S, plane, plane.u[0], 0.98, plane.u[1], 1.0), edge); form(c, patch(S, plane, plane.u[0], 0.2, plane.u[1], 0.22), edge); });
  }
  const floor = value(FLOOR);
  grid(ctx, S, FLOOR, { du: 0.32, gap: 0.016 }, { dark: deep, lit: edge, light: (p) => 0.05 + 0.6 * floor(p) });
  // rug: deep blue with two pale lines round its edge
  const rug = (grow, colour, alpha = 1) => form(ctx, patch(S, FLOOR, RUG.x[0] + grow, Math.max(RUG.Z[0] + grow, 0.3 - S.d), RUG.x[1] - grow, RUG.Z[1] - grow), rgba(colour, alpha));
  rug(-0.05, deep, 0.7);
  const woven = { ...FLOOR, u: RUG.x, v: RUG.Z };
  paintSurface(ctx, S, woven, (p) => 0.16 + 0.85 * floor(p), [[0, mixHex(deep, '#241a54', 0.6)], [0.4, mixHex(stops[2][1], '#3b2f6e', 0.7)], [0.7, mixHex(stops.at(-2)[1], '#6a4f9e', 0.6)], [1, edge]], { grain: 0.6, seed: 118 });
  inLight(ctx, S, woven, (p) => 0.2 + floor(p), (c) => {
    for (const grow of [0.28, 0.42]) for (const s of [-1, 1]) {
      const [x, Z] = [s < 0 ? RUG.x[0] + grow : RUG.x[1] - grow, s < 0 ? RUG.Z[0] + grow : RUG.Z[1] - grow];
      form(c, patch(S, FLOOR, x - 0.025, RUG.Z[0] + grow, x + 0.025, RUG.Z[1] - grow), edge);
      form(c, patch(S, FLOOR, RUG.x[0] + grow, Z - 0.025, RUG.x[1] - grow, Z + 0.025), edge);
    }
  });
  if (source === 'window') {
    paintSurface(ctx, S, FLOOR, (p) => thrown(view === 'under' ? 1.2 : 0.62)(p) * (0.95 - 0.045 * (ROOM.back - p[2])), [[0, L.pane[1][1], 0], [0.12, L.pane[1][1], 0.2], [0.6, L.pane[2][1], 0.6], [1, L.pane[3][1], 0.85]], { grain: 0.7, step: 2, seed: 119 });
  }
  if (view === 'back') return; // the television hangs there
  // the window: deep blue bars, sky behind it
  const wall = (x0, y0, x1, y1) => patch(S, WALL, x0, y0, x1, y1);
  const [x0, x1] = WINDOW.x;
  const [y0, y1] = WINDOW.y;
  form(ctx, wall(x0 - 0.2, y0 - 0.2, x1 + 0.2, y1 + 0.2), mixHex(L.casing[1], L.wall[1][1], 0.35), sh(...S.pt(x0 - 0.2, y1, ROOM.back), ...S.pt(x1, y0, ROOM.back), mixHex(L.casing[1], L.casing[2], 0.35), 0.6));
  paintSurface(ctx, S, { ...WALL, u: WINDOW.x, v: WINDOW.y }, ([x, y]) => 0.95 - 0.35 * Math.hypot((x - mix(x0, x1, 0.4)) / 2.2, (y - 4.2) / 3.4), L.pane, { grain: 0.4, seed: 120 });
  for (const u of [0.5]) form(ctx, wall(mix(x0, x1, u) - 0.035, y0, mix(x0, x1, u) + 0.035, y1), L.bar);
  for (const v of [0.5]) form(ctx, wall(x0, mix(y0, y1, v) - 0.03, x1, mix(y0, y1, v) + 0.03), L.bar);
  form(ctx, wall(x0 - 0.35, y0 - 0.32, x1 + 0.35, y0 - 0.2), mixHex(L.casing[1], L.casing[2], 0.3));
};
/** Two pictures that hang over the sofa: hills, and a round fruit. Nothing on them that asks for attention. */
const pictures = (ctx, S, L, warm) => {
  for (const [x, y, w, h, kind] of [[2.35, 4.35, 1.5, 1.1, 0], [4.35, 4.75, 0.9, 1.2, 1]]) {
    const [a, b] = [S.pt(x - w / 2, y + h / 2, ROOM.back), S.pt(x + w / 2, y - h / 2, ROOM.back)];
    const k = S.k(ROOM.back);
    const light = mixHex(L.cool, P.g2, warm);
    form(ctx, box(a[0] + 0.05 * k, a[1] + 0.07 * k, b[0] + 0.08 * k, b[1] + 0.1 * k), rgba(L.wall[0][1], 0.55));
    form(ctx, box(...a, ...b), L.brass[0], sh(b[0], 0, a[0], 0, mixHex(L.brass[1], light, 0.3), 0.7));
    form(ctx, box(a[0] + 0.07 * k, a[1] + 0.07 * k, b[0] - 0.07 * k, b[1] - 0.07 * k), mixHex(L.wall[2][1], L.white[1], 0.4), (c) => {
      if (kind) form(c, (q) => q.arc((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.1 * k, 0.24 * k, 0, 7), mixHex(L.wall[1][1], '#6a4f9e', 0.5), sh(b[0], 0, (a[0] + b[0]) / 2, 0, light, 0.5));
      else for (const [lift, colour] of [[0.62, mixHex(L.wall[2][1], L.cool, 0.35)], [0.8, L.wall[1][1]]]) form(c, (q) => blob(q, [[a[0], mix(a[1], b[1], lift), 1], [mix(a[0], b[0], 0.35), mix(a[1], b[1], lift - 0.2)], [mix(a[0], b[0], 0.7), mix(a[1], b[1], lift)], [b[0], mix(a[1], b[1], lift - 0.12), 1], [b[0], b[1], 1], [a[0], b[1], 1]]), colour);
    });
  }
};

/**
 * lounge({ view, cam, light, lamp, tv, screen, curtain }): the room with your sofa
 * view: 'front' we face the sofa, room for him behind it · 'back' we stand behind it and look over it at the television · 'under' lens on the rug, the gap under the sofa between two of its legs
 * light: 'evening' (default), 'night' or any other · lamp 0..1 the standing lamp · tv 0..1 (view 'back'), may flicker · screen(ctx) paints the film, in a unit square 16 × 9 with its origin in the upper left corner
 * → { S, L, at, back(ctx, t), shadow(ctx, draw), front(ctx, t) }
 *   'front': back → who stands behind the sofa → front → shadow → who sits on it · 'back': back → who sits → front (the sofa hides the rest) · 'under': back → what comes out → front
 *   at.seat(x) { x, y, k } on the edge of the cushions, x −2.4 … 2.4 metres · at.you { x, y, h } sitting, for personF(…, { sit: 1 }), your feet hang in the air · at.giant { x, y, h } sitting for giant(…, { sit: 1 }) · at.behind { x, y, h } standing behind the sofa
 *   at.screen { x0, y0, x1, y1 } · at.lamp { x, y, k } · at.gap { x0, y0, x1, y1 } under the sofa · at.floor(x, Z) { x, y, k }
 */
export function lounge({ view = 'front', cam = {}, light = view === 'under' ? 'night' : 'evening', lamp = 0, tv = 1, screen = null, curtain = 0.3 } = {}) {
  const room = openRoom('lounge', VIEWS, { view, cam, light });
  const { S, L, point, figure } = room;
  const k = S.k(0);
  const seatY = SOFA.seat;
  const lay = (ctx, what, draw, alpha) => { if (alpha <= 0) return; ctx.save(); ctx.globalAlpha *= alpha; room.paint(ctx, what, PLANES, draw); ctx.restore(); };
  const sits = (X, height, share) => { const p = point(X, seatY, 0); const h = height * p.k; return { x: p.x, y: p.y + share * h, h, k: p.k }; };
  const behind = view === 'back';
  const colours = { l: behind ? null : mixHex(L.cool, L.key, 0.35), r: lamp > 0 && !behind ? mixHex(L.cool, P.g1, clamp(lamp)) : null, top: behind ? mixHex(L.wall[1][1], '#cfdcff', clamp(tv)) : mixHex(L.cool, P.g1, 0.8 * lamp) };
  const cloth = lamp > 0 ? { ...L, air: mixHex(L.air, '#5a3a58', 0.6 * lamp), dim: L.dim * (1 - 0.35 * lamp) } : behind ? { ...L, dim: 0.9, air: L.shadow } : L;
  const shade = (ctx, x0, x1, z0, z1, alpha = 0.7) => form(ctx, patch(S, FLOOR, x0, Math.max(z0, 0.4 - S.d), x1, z1), rgba(L.wall[0][1], alpha));
  return {
    S, L,
    at: {
      seat: (X) => point(X, seatY, 0), you: sits(behind ? 1.55 : -1.15, 1.75, 0.265), giant: sits(behind ? -0.95 : 0.7, 5.25, 0.175), behind: figure(1.05, 2.9, 5.25),
      screen: { x0: S.X(SCREEN.x[0], SCREEN.Z), y0: S.Y(SCREEN.y[1], SCREEN.Z), x1: S.X(SCREEN.x[1], SCREEN.Z), y1: S.Y(SCREEN.y[0], SCREEN.Z) },
      lamp: point(STANDING.x, 2.95, STANDING.Z), window: { x0: S.X(WINDOW.x[0], WINDOW.Z), y0: S.Y(WINDOW.y[1], WINDOW.Z), x1: S.X(WINDOW.x[1], WINDOW.Z), y1: S.Y(WINDOW.y[0], WINDOW.Z) },
      gap: { x0: S.X(SOFA.legs[1] + 0.09, 0), y0: S.Y(SOFA.leg, 0), x1: S.X(SOFA.legs[2] - 0.09, 0), y1: S.Y(0, 0) }, floor: (X, Z) => point(X, 0, Z),
    },
    back(ctx, t = 0) {
      lay(ctx, `room ${behind ? 'dark' : 'window'}`, paintLounge('window', view), 1);
      if (behind) {
        lay(ctx, 'room by television', paintLounge('screen', view), tv);
        const { x0, y0, x1, y1 } = this.at.screen;
        form(ctx, box(x0 - 0.09 * k, y0 - 0.09 * k, x1 + 0.09 * k, y1 + 0.09 * k), P.ink);
        form(ctx, box(x0, y0, x1, y1), mixHex(P.night, '#cfdcff', tv), tv > 0 && orb(mix(x0, x1, 0.5), mix(y0, y1, 0.42), (x1 - x0) * 0.62, '#ffffff', 0.75 * tv), (c) => {
          if (!screen) return;
          c.save();
          c.translate(x0, y0);
          c.scale((x1 - x0) / 16, (y1 - y0) / 9);
          screen(c);
          c.restore();
        });
        halo(ctx, (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) * 0.95, '#9db8ff', 0.4 * tv);
        return;
      }
      lay(ctx, 'room by lamp', paintLounge('lamp', view), lamp);
      if (view === 'under') return this.under(ctx);
      pictures(ctx, S, L, lamp);
      const [wx0, wx1, top, foot] = [S.X(WINDOW.x[0] - 0.7, ROOM.back - 0.1), S.X(WINDOW.x[1] + 0.7, ROOM.back - 0.1), S.Y(5.85, ROOM.back), S.Y(0.12, ROOM.back)];
      const width = (wx1 - wx0) * curtain;
      const curtains = material('#4f63b8', { ...L, dim: L.dim * 0.8 });
      form(ctx, box(wx0 - 20, top - 9, wx1 + 20, top), L.brass[0], sh(0, top - 9, 0, top - 2, L.brass[1]));
      drape(ctx, wx0, wx0 + width, top, foot, { folds: 5, t, sway: 4, cloth: curtains, from: 'left' });
      drape(ctx, wx1 - width, wx1, top, foot, { folds: 5, t, sway: 4, cloth: curtains });
    },
    /** The shadow of whoever sits there (view 'front'): call it between front() and the figure, draw(ctx) = the same figure once more, flat */
    shadow(ctx, draw, alpha = 0.5) { if (view === 'front') sofaShadow(ctx, S.X(0, 0), S.Y(0, 0), k, [mix(0.3, -0.42, lamp), 0.12], draw, alpha); },
    /** What you see under it: the far legs, the skirting board, dark */
    under(ctx) {
      const deep = mixHex(L.wall[0][1], P.ink, 0.6);
      const [x0, x1] = [-SOFA.wide / 2, SOFA.wide / 2];
      form(ctx, [S.pt(x0, 0, 0.02), S.pt(x1, 0, 0.02), S.pt(x1, 0, SOFA.deep + 0.1), S.pt(x0, 0, SOFA.deep + 0.1)], deep, sh(0, S.Y(0, 0), 0, S.Y(0, 0.5), mixHex(L.wall[1][1], '#3b2f6e', 0.4), 0.7)); // its shadow on the rug
      form(ctx, [S.pt(x0, SOFA.leg, 0), S.pt(x1, SOFA.leg, 0), S.pt(x1, SOFA.leg, SOFA.deep), S.pt(x0, SOFA.leg, SOFA.deep)], P.ink);
      const wood = [P.ink, mixHex('#3a2036', L.shadow, 0.6), mixHex(L.cool, L.shadow, 0.5)];
      for (const x of [-2.72, 0, 2.72]) S.on(ctx, x, SOFA.deep - 0.15, (c) => sofaLeg(c, 0, SOFA.leg, 0, wood, [L.brass[0], L.brass[0], L.brass[1]], -1));
    },
    front(ctx) {
      if (view === 'under') {
        const { x: [a, b] } = { x: [-SOFA.wide / 2, SOFA.wide / 2] };
        room.thing('sofa from below', { x: [Math.max(a, -0.6), Math.min(b, 3.3)], y: [-0.03, 1.4], Z: 0 }, (colour) => (c, s) => sofa(c, s.X(0, 0), s.Y(0, 0), s.k(0), { L: colour, l: mixHex(colour.cool, colour.key, 0.6), top: null, rise: 0 })).draw(ctx);
        for (const x of [0, 2.72]) form(ctx, [S.pt(x - 0.05, 0, 0), S.pt(x + 0.09, 0, 0), S.pt(x + 0.52, 0, -0.75), S.pt(x + 0.34, 0, -0.75)], rgba(L.wall[0][1], 0.6), sh(...S.pt(x, 0, 0), ...S.pt(x + 0.4, 0, -0.8), L.wall[0][1], 0.8)); // the shadow of its legs comes towards us
        return;
      }
      const [x0, x1] = [-SOFA.wide / 2, SOFA.wide / 2];
      if (behind) {
        form(ctx, [S.pt(x0, 0, 0.1), S.pt(x1, 0, 0.1), S.pt(x1 + 1.5, 0, -4), S.pt(x0 - 1.5, 0, -4)], rgba('#03051a', 0.6), sh(0, S.Y(0, 0), 0, S.Y(0, -3.5), '#03051a', 0.85));
        sofa(ctx, S.X(0, 0), S.Y(0, 0), k, { from: 'back', L: cloth, ...colours });
        return;
      }
      shade(ctx, x0 + 0.05, x1 - 0.05, -0.12, SOFA.deep, 0.8);
      form(ctx, [S.pt(x0 + 0.1, 0, 0), S.pt(x1 - 0.1, 0, 0), S.pt(mix(x1 + 0.9, x1 - 0.9, lamp), 0, -1.3), S.pt(mix(x0 + 1.0, x0 - 0.9, lamp), 0, -1.3)], null, sh(0, S.Y(0, 0.1), 0, S.Y(0, -1.3), L.wall[0][1], 0.85));
      floorLamp(ctx, S.X(STANDING.x, STANDING.Z), S.Y(0, STANDING.Z), S.k(STANDING.Z), { L, on: lamp, side: -1 });
      sofa(ctx, S.X(0, 0), S.Y(0, 0), k, { L: cloth, ...colours, rise: (S.Y(seatY, 0) - S.Y(seatY, 1.1)) / k });
    },
  };
}

// ── the kerb: bulky waste in the grey of the morning ──
const KERB = { kerb: { x: -0.6, h: 1.45, d: 11.6, yh: 640, f: 1700 } };
const BACKDROP = { side: 'back', at: 160, u: [-300, 300], v: [-1, 120] };
const STREET = { side: 'floor', at: 0, u: [-60, 60], v: [-20, 160] };
const EDGE = -1.7; // Z of the kerbstone
const paintMorning = (light) => (ctx, S, L) => {
  const [top, high, low, edge, hill] = SKY[light];
  const y = S.yh;
  ctx.drawImage(plate(W + 2 * PAD, y + PAD + 30, (px, py) => 0.62 * clamp((py - 60) / (y + PAD)) ** 1.4 + 0.42 * Math.exp(-(((px - PAD - 330) / 560) ** 2) - ((y + PAD - py) / 330) ** 2), [[0, top], [0.36, high], [0.68, low], [1, edge]], { grain: 0.22, seed: 131 }), -PAD, -PAD);
  form(ctx, (q) => blob(q, [[-PAD, y + 40, 1], [-PAD, y - 60, 1], [120, y - 92], [520, y - 50], [980, y - 84], [1500, y - 120], [W + PAD, y - 70, 1], [W + PAD, y + 40, 1]]), mixHex(hill, low, 0.4), sh(0, y - 120, 0, y + 20, mixHex(hill, edge, 0.45), 0.6));
};
const paintKerb = (ctx, S, L) => {
  const night = L.facade[0][1];
  const low = ([x, , Z]) => 0.2 + 0.3 * Math.exp(-(((x + 9) / 9) ** 2)) + 0.2 * smooth(-2, 26, Z);
  const plane = (v, stops, value, seed) => paintSurface(ctx, S, { ...STREET, v }, value, stops, { grain: 0.24, seed });
  const grass = [[0, night], [0.3, mixHex(L.wall[2][1], '#0c2c44', 0.5)], [0.6, mixHex(L.wall[3][1], '#1c5a68', 0.5)], [1, mixHex(L.key, '#1c5a68', 0.25)]];
  plane([2.9, 160], grass, low, 132);
  plane([EDGE, 2.9], L.porch, (p) => 0.06 + 0.95 * low(p), 133); // pavement in big slabs
  grid(ctx, S, { ...STREET, v: [EDGE, 2.9] }, { du: 1.55, dv: 1.55, gap: 0.03 }, { dark: night, depth: 0.55, lit: L.key, light: (p) => 0.7 * low(p) });
  plane([-20, EDGE - 0.02], L.wall, (p) => 0.16 + 0.5 * low(p), 134); // road
  form(ctx, [S.pt(-60, 0, EDGE), S.pt(60, 0, EDGE), S.pt(60, -0.16, EDGE), S.pt(-60, -0.16, EDGE)], mixHex(L.porch[1][1], night, 0.4), sh(S.X(-7, EDGE), 0, S.X(2, EDGE), 0, L.porch[2][1], 0.8));
  form(ctx, [S.pt(-60, 0, EDGE + 0.26), S.pt(60, 0, EDGE + 0.26), S.pt(60, 0, EDGE), S.pt(-60, 0, EDGE)], mixHex(L.porch[2][1], L.porch[3][1], 0.4), sh(S.X(-8, EDGE), 0, S.X(4, EDGE), 0, mixHex(L.porch[4]?.[1] ?? L.key, L.key, 0.4), 0.8), sh(S.X(8, EDGE), 0, S.X(2, EDGE), 0, L.porch[1][1], 0.8));
};

/**
 * kerb({ cam, light, lamp, worn, home }): the old sofa and the standing lamp on the pavement, low light from the left, your house far behind with its door shut. Sky for type: x 760 … 1860, y 60 … 300 (beside his head).
 * light: 'dawn' (default) or any other · worn 0..1 patches · home false = without the house
 * → { S, L, at, back(ctx), shadow(ctx, draw), front(ctx) }: back → shadow → he sits down → front. at.giant { x, y, h } for giant(…, { sit: 1 }) · at.seat(x) · at.you beside the sofa · at.lamp · at.floor(x, Z)
 */
export function kerb({ cam = {}, light = 'dawn', worn = 1, home = true, lamp = 0 } = {}) {
  const room = openRoom('kerb', KERB, { view: 'kerb', cam, light });
  const { S, L, point, figure } = room;
  const names = (Array.isArray(light) ? light : [light]).filter((name) => typeof name === 'string');
  const byLight = new Map(names.map((name) => [lightOf(name).L, name]));
  const k = S.k(0);
  const p = point(-1.2, SOFA.seat, 0);
  const h = 5.25 * p.k;
  const lit = mixHex(L.key, L.pane[2][1], 0.3);
  return {
    S, L,
    at: { giant: { x: p.x, y: p.y + 0.175 * h, h, k: p.k }, seat: (X) => point(X, SOFA.seat, 0), you: figure(4.6, -0.9, 1.75), lamp: point(-4.35, 3, 0.7), floor: (X, Z) => point(X, 0, Z) },
    back(ctx, t = 0) {
      room.paint(ctx, 'morning', [BACKDROP], (c, s, colours) => paintMorning(byLight.get(colours) ?? names[0])(c, s, colours));
      room.paint(ctx, 'pavement', [STREET], paintKerb);
      if (home) {
        const far = point(12.4, 0, 40);
        house(ctx, far.x, far.y + 3, 18.4 * far.k * 0.8, { from: 'corner', light, window: 0, lamp: 0 });
        const tones = [mixHex(L.facade[0][1], '#0a2030', 0.4), mixHex(L.facade[1][1], '#17485a', 0.45), mixHex(L.cool, L.key, 0.7)];
        for (const [X, Z, size, kind, seed] of [[19.5, 42, 9, 'round', 3], [7.2, 44, 6, 'tall', 5], [-22, 46, 8, 'tall', 6], [-19, 47, 6, 'tall', 8]]) { const f = point(X, 0, Z); tree(ctx, f.x, f.y, size * f.k, tones, { kind, seed, side: -1 }); }
      }
      // the long shadow of sofa and lamp, away from the low sun
      const night = L.facade[0][1];
      const ground = (X, Z) => S.pt(X, 0, Z);
      form(ctx, [ground(-3.0, 0), ground(-3.0, 1.6), ground(3.0, 1.6), ground(6.4, 0.4), ground(6.6, -0.7), ground(3.0, -0.12)], rgba(night, 0.62));
      floorLamp(ctx, S.X(-4.35, 0.7), S.Y(0, 0.7), S.k(0.7), { L, on: lamp, tilt: -0.05, side: -1 });
      sofa(ctx, S.X(0, 0), S.Y(0, 0), k, { L, l: lit, top: mixHex(L.cool, L.key, 0.35), worn, rise: (S.Y(SOFA.seat, 0) - S.Y(SOFA.seat, 1.1)) / k });
    },
    /** His shadow on the sofa and over the pavement: call it between back() and him, draw(ctx) = the same figure once more, flat */
    shadow(ctx, draw, alpha = 0.5) {
      sofaShadow(ctx, S.X(0, 0), S.Y(0, 0), k, [0.5, 0.1], draw, alpha);
      const night = L.facade[0][1];
      for (const s of [-0.47, 0.5]) { // his boots
        const [x, y] = [p.x + s * p.k, p.y];
        form(ctx, [[x - 0.2 * p.k, y + 0.172 * h], [x + 0.25 * p.k, y + 0.155 * h], [x + 2.3 * p.k, y + 0.163 * h], [x + 2.2 * p.k, y + 0.178 * h], [x + 0.2 * p.k, y + 0.178 * h]], null, sh(x, 0, x + 2.5 * p.k, 0, night, 0.95));
      }
    },
    /** A few blades that grow out of the kerb */
    front(ctx, t = 0) {
      const random = prng(8);
      random();
      const tone = mixHex(L.facade[0][1], '#1c5a68', 0.4);
      for (let i = 0; i < 26; i++) {
        const X = [-5.6, -5.2, 3.9, 4.4][i % 4] + 0.34 * (random() - 0.5);
        const [x, y] = S.pt(X, 0, EDGE + 0.01);
        const [tall, bend] = [(0.12 + 0.24 * random()) * k, (random() - 0.5) * 0.8 + 0.06 * Math.sin(t * 1.3 + X)];
        form(ctx, (q) => blob(q, limb([[x, y + 4], [x + bend * tall * 0.4, y - tall * 0.6], [x + bend * tall, y - tall]], [2.6, 2, 0.6], 8)), i % 3 ? tone : mixHex(tone, L.key, 0.5));
      }
    },
  };
}
