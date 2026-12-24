// Film 118 · station 2 · own drawings (only for scenes/s2.mjs). Everything is a pure function of t, drawn with Canvas 2D over the shared kit and the kit of the film.
// Cameras are MAPPINGS (C.p), never ctx.scale, so grain and lines stay sharp from close by.
import { canvas, freeze, H, memo, rgb, W } from '../../../../bausatz/index.mjs';
import * as K from './f118_kit.mjs';
const { P, E, seg, go, lerp, clamp, sway, breath, flick, prng, fill, clipTo, line, wire, poly, blob, circ, ell, rrect, solid, form, curve, curveOpen, limb, xf, speck, speckR, glow, halo, grad, gradR, rgba, mixc, type, textW, plate, pat, ik, drop } = K;
export const TAU = Math.PI * 2, RAD = Math.PI / 180;

// =====================================================================================================================
// SPACE AND LIGHT: a camera, floors under a lamp that moves, long shadows
// =====================================================================================================================
/**
 * A camera that looks at the point (x, y, z) from D away, phi° above the horizontal, yaw° round it. X right, Y up, Z away from us; F = focal length in px.
 * p(X, Y, Z) → [screen x, screen y, px per unit, distance] · face(corners in space) → outline on the screen, cut off cleanly in front of the lens ·
 * sees(point, normal) = that side is turned to us · at = where the camera stands
 */
export function eye({ x = 0, y = 0, z = 0, D, phi = 0, yaw = 0, F = 1500, cx = 960, cy = 540, near }) {
  const [s, c, sw, cw] = [Math.sin(phi * RAD), Math.cos(phi * RAD), Math.sin(yaw * RAD), Math.cos(yaw * RAD)];
  const closest = near ?? D * 0.03;
  const seen = (X, Y, Z) => {
    const [dx, dy, dz] = [X - x, Y - y, Z - z];
    const along = dx * sw + dz * cw;
    return [dx * cw - dz * sw, dy * c + along * s, D + along * c - dy * s];
  };
  const onto = ([right, up, away]) => {
    const k = F / Math.max(closest, away);
    return [cx + right * k, cy - up * k, k, away];
  };
  const at = [x - D * c * sw, y + D * s, z - D * c * cw];
  return {
    q: { x, y, z, D, phi, yaw, F, cx, cy }, s, c, sw, cw, at, closest,
    p: (X, Y, Z) => onto(seen(X, Y, Z)),
    sees: (point, normal) => normal[0] * (at[0] - point[0]) + normal[1] * (at[1] - point[1]) + normal[2] * (at[2] - point[2]) > 0,
    face(corners) {
      const points = corners.map((corner) => seen(...corner));
      const kept = [];
      points.forEach((one, i) => {
        const next = points[(i + 1) % points.length];
        if (one[2] >= closest) kept.push(one);
        if ((one[2] >= closest) !== (next[2] >= closest)) {
          const u = (closest - one[2]) / (next[2] - one[2]);
          kept.push(one.map((value, axis) => lerp(value, next[axis], u)));
        }
      });
      return kept.map(onto);
    },
  };
}
/** Between two cameras. Distances run in octaves, so a long way does not rush at its end */
export function eyeMix(a, b, u) {
  const usual = { x: 0, y: 0, z: 0, phi: 0, yaw: 0, F: 1500, cx: 960, cy: 540 };
  const mixed = { D: Math.exp(lerp(Math.log(a.D), Math.log(b.D), u)) };
  for (const key of Object.keys(usual)) mixed[key] = lerp(a[key] ?? usual[key], b[key] ?? usual[key], u);
  return mixed;
}
/** One camera way without a stop: moves = [[start, duration, camera, ease = soft], …]. A move that starts before the last one has ended takes over in full flight */
export const eyeWay = (t, first, moves) => moves.reduce((now, [t0, d, to, ease = E.sio]) => (t > t0 ? eyeMix(now, to, ease(seg(t, t0, t0 + d))) : now), first);

// ---------- a plane under lamps that move. It is painted anew for every picture, in dots of 2 × 2 px like the grain of the kit ----------
const DOT = 2;
const [DW, DH] = [W / DOT, H / DOT];
/** One canvas per layer: a picture is drawn later than it is ordered, so a canvas must not be painted twice for one frame */
const DOTS = [0, 1, 2].map(() => {
  const [picture, own] = canvas(DW, DH);
  const image = own.createImageData(DW, DH);
  return { picture, own, image, dots: new Uint32Array(image.data.buffer) };
});
const DOTNOISE = (() => {
  const random = prng(5113);
  return Float32Array.from({ length: 512 * 512 }, () => clamp((random() + random() - 1) * 0.95 + 0.5) - 0.5);
})();
const TONES = 1024;
/** Colours from stops [[brightness 0…1, '#hex', alpha = 1], …] as a table of packed pixels */
const tones = (stops) => memo(`s2 tones ${JSON.stringify(stops)}`, () => Uint32Array.from({ length: TONES }, (_, i) => {
  const v = i / (TONES - 1);
  let k = 1;
  while (k < stops.length - 1 && v > stops[k][0]) k++;
  const [[v0, from, a0 = 1], [v1, to, a1 = 1]] = [stops[k - 1], stops[k]];
  const u = clamp((v - v0) / (v1 - v0 || 1));
  const [one, two] = [from, to].map((hex) => parseInt(hex.slice(1), 16));
  const channel = (shift) => Math.round(lerp((one >> shift) & 255, (two >> shift) & 255, u));
  return ((Math.round(lerp(a0, a1, u) * 255) << 24) | (channel(0) << 16) | (channel(8) << 8) | channel(16)) >>> 0;
}));
/** How bright it is at the distance r from a lamp, r in reaches: 1 below the lamp, .37 at one reach */
const FALL = Float32Array.from({ length: 1025 }, (_, i) => Math.exp(-((i / 256) ** 1.45)));

/**
 * Light on the plane Y = y of the camera C. lamps = [{ at: [x, y, z], reach, power = 1, wall = false }, …] (wall: the whole plane z shines), stops as in the plate of the shared kit, with alpha.
 * grain 0…1 how far the tones break up into dots · all = brightness everywhere · clip = shape on the screen · layer 0…2: every floor of one picture needs its own
 */
export function litFloor(ctx, C, lamps, stops, { y = 0, grain = 0.3, all = 0, clip = null, a = 1, layer = 0 } = {}) {
  if (a <= 0) return;
  const table = tones(stops);
  const { picture, own, image, dots } = DOTS[layer];
  const { q, s, c, sw, cw } = C;
  const drop = y - q.y;
  const m0 = q.D - drop * s;
  dots.fill(0);
  const on = lamps.filter(({ power = 1 }) => power > 0.004);
  for (let row = 0; row < DH; row++) {
    const m = (q.cy - (row + 0.5) * DOT) / q.F;
    const bottom = s - m * c;
    if (Math.abs(bottom) < 1e-6) continue;
    const along = (m * m0 - drop * c) / bottom;
    const away = m0 + along * c;
    if (away <= C.closest) continue;
    const step = (DOT / q.F) * away;
    const right = ((0.5 * DOT - q.cx) / q.F) * away;
    let X = q.x + right * cw + along * sw;
    let Z = q.z - right * sw + along * cw;
    const [stepX, stepZ] = [step * cw, -step * sw];
    const noiseRow = (row & 511) * 512;
    const start = row * DW;
    for (let column = 0; column < DW; column++) {
      let v = all;
      for (let i = 0; i < on.length; i++) {
        const lamp = on[i];
        const [lx, , lz] = lamp.at;
        const far = lamp.wall ? Math.abs(Z - lz) / lamp.reach : Math.sqrt((X - lx) * (X - lx) + (Z - lz) * (Z - lz)) / lamp.reach;
        if (far < 4) v += (lamp.power ?? 1) * FALL[(far * 256) | 0];
      }
      if (v > 0.002) {
        const rough = v < 1 ? 5 * v * (1 - v) + 0.1 : 0.1;
        v += DOTNOISE[noiseRow + (column & 511)] * grain * (rough > 1 ? 1 : rough);
        dots[start + column] = table[v <= 0 ? 0 : v >= 1 ? TONES - 1 : (v * (TONES - 1)) | 0];
      }
      X += stepX;
      Z += stepZ;
    }
  }
  own.putImageData(image, 0, 0);
  ctx.save();
  if (clip) {
    ctx.beginPath();
    clip(ctx);
    ctx.clip();
  }
  ctx.globalAlpha *= a;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(picture, 0, 0, W, H);
  ctx.restore();
}

// ---------- bodies under these lamps ----------
/** How much of a lamp arrives at the point (x, y, z) of a surface that faces (nx, ny, nz): 0 … about 1 */
export function arrives({ at, reach, power = 1 }, x, y, z, nx, ny, nz) {
  const [dx, dy, dz] = [at[0] - x, at[1] - y, at[2] - z];
  const far = Math.hypot(dx, dy, dz) || 1e-6;
  const faces = (nx * dx + ny * dy + nz * dz) / far;
  return faces <= 0 ? 0 : power * Math.min(1, 0.25 + faces) * FALL[Math.min(1024, (far / (reach * 1.25)) * 256) | 0];
}
/** What things are made of in the dark */
export const STUFF = { blue: '#141f5e', deep: '#0e1748', lilac: '#27206a', pale: '#1d2a6e', wood: '#1c1436' };
/** What a lamp makes of them: half lit, in weak light, in full light */
export const LAMPCOL = {
  warm: ['#8c5a78', '#d98d58', '#ffe9b4'], cyan: ['#2583ae', '#3fb6da', '#dcf8ff'], star: ['#6d80cf', '#a9b8f2', '#fffbf0'], moon: ['#6679c4', '#97abea', '#eef2ff'],
};
/** Light round a source, cheap even when it is large. K.glow is for small ones */
export function shine(ctx, x, y, r, col, a = 1, { core = 0, flat = 1 } = {}) {
  if (a <= 0 || r <= 1) return;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha *= Math.min(1, a);
  ctx.translate(x, y);
  ctx.scale(1, flat);
  ctx.fillStyle = gradR(ctx, 0, 0, r, [core, rgba(col, 1)], [core + (1 - core) * 0.18, rgba(col, 0.62)], [core + (1 - core) * 0.42, rgba(col, 0.25)], [core + (1 - core) * 0.7, rgba(col, 0.07)], [1, rgba(col, 0)]);
  ctx.fillRect(-r, -r, 2 * r, 2 * r);
  ctx.restore();
}
/**
 * A picture in narrow strips, every strip with its own place: sheets in space, signs that turn, cloth. way(v) → { a, b } = both ends of the cut at v 0…1;
 * vertical: the strips stand upright, a = upper end. shade(v) < 0 darker, > 0 lighter
 */
export function bent(ctx, picture, way, n = 20, { vertical = false, shade = null, dark = '#0b0f33', light = '#fffbe6' } = {}) {
  const [w, h] = [picture.width, picture.height];
  const long = vertical ? w : h;
  let now = way(0);
  for (let i = 0; i < n; i++) {
    const next = way((i + 1) / n);
    const size = long / n;
    const [one, two] = vertical ? [next.a, now.b] : [now.b, next.a];
    ctx.save();
    if (vertical) ctx.transform((one[0] - now.a[0]) / size, (one[1] - now.a[1]) / size, (two[0] - now.a[0]) / h, (two[1] - now.a[1]) / h, now.a[0], now.a[1]);
    else ctx.transform((one[0] - now.a[0]) / w, (one[1] - now.a[1]) / w, (two[0] - now.a[0]) / size, (two[1] - now.a[1]) / size, now.a[0], now.a[1]);
    const over = i < n - 1 ? 0.7 / Math.max(0.2, Math.hypot(next.a[0] - now.a[0], next.a[1] - now.a[1]) / size) : 0;
    const from = i * size;
    const part = Math.min(size + over, long - from);
    if (vertical) ctx.drawImage(picture, from, 0, part, h, 0, 0, part, h);
    else ctx.drawImage(picture, 0, from, w, part, 0, 0, w, part);
    const s = shade ? shade((i + 0.5) / n) : 0;
    if (s) {
      ctx.globalAlpha *= Math.min(0.95, Math.abs(s));
      ctx.fillStyle = s < 0 ? dark : light;
      if (vertical) ctx.fillRect(0, 0, size, h);
      else ctx.fillRect(0, 0, w, size);
    }
    ctx.restore();
    now = next;
  }
}
/** A round patch of grain, dense in the middle, painted once per colour: light on walls, dust round a source. Sharp enough for r from 200 to 1600 px */
export function dust(ctx, x, y, r, col, a = 1, { flat = 1, op = 'source-over' } = {}) {
  if (a <= 0) return;
  const picture = memo(`s2 dust ${col}`, () => {
    const [pic, own] = canvas(1400, 1400);
    speckR(own, 700, 700, 40, 690, col, 1, { soft: 0.42, grain: 0.62, top: 0.9 });
    return freeze(pic);
  });
  ctx.save();
  ctx.globalAlpha *= Math.min(1, a);
  ctx.globalCompositeOperation = op;
  ctx.drawImage(picture, x - r, y - r * flat, 2 * r, 2 * r * flat);
  ctx.restore();
}
/** A word on any flat thing in space. at(x, y) → place on the screen; (x, y) = left end of the base line, size and track in the units of the thing */
export function wordOn(ctx, at, text, x, y, size, o = {}) {
  const PX = 100;
  const long = (textW(text, { size: PX, ...o, col: undefined }) * size) / PX;
  const x0 = o.align === 'center' ? x - long / 2 : o.align === 'right' ? x - long : x;
  const [a, b, up] = [at(x0, y), at(x0 + long, y), at(x0 + long / 2, y + size)];
  const foot = at(x0 + long / 2, y);
  const [across, high] = [(long * PX) / size, PX];
  ctx.save();
  ctx.transform((b[0] - a[0]) / across, (b[1] - a[1]) / across, (foot[0] - up[0]) / high, (foot[1] - up[1]) / high, a[0], a[1]);
  type(ctx, text, 0, 0, { ...o, size: PX, align: 'left' });
  ctx.restore();
  return long;
}
const OUTSIDE = 40;
/** One flat side in the light of all lamps: night colour, then grain from the brightest corner towards the darkest one */
export function litSide(ctx, C, corners, normal, lamps, stuff, { ambient = 0, a = 1 } = {}) {
  const outline = C.face(corners);
  if (outline.length < 3) return null;
  const [xs, ys] = [outline.map((p) => p[0]), outline.map((p) => p[1])];
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  if (right < -OUTSIDE || left > W + OUTSIDE || bottom < -OUTSIDE || top > H + OUTSIDE) return null;
  const shape = poly(outline);
  const dark = STUFF[stuff] ?? stuff;
  const parts = lamps.map((lamp) => {
    const light = corners.map((p) => arrives(lamp, ...p, ...normal));
    return { lamp, light, most: Math.max(...light), least: Math.min(...light), middle: light.reduce((one, two) => one + two, 0) / light.length };
  });
  const middle = clamp(parts.reduce((sum, part) => sum + part.middle, ambient));
  const main = parts.reduce((one, two) => (two.middle > one.middle ? two : one), parts[0]);
  const [half] = LAMPCOL[main?.lamp.col ?? 'warm'];
  fill(ctx, shape, mixc(dark, half, Math.min(0.8, middle * 1.7)));
  if (Math.max(right - left, bottom - top) > 6) {
    for (const { lamp, light, most, least } of parts) {
      if (most < 0.035) continue;
      const [, weak, full] = LAMPCOL[lamp.col ?? 'warm'];
      const bright = C.p(...corners[light.indexOf(most)]);
      const dim = C.p(...corners[light.indexOf(least)]);
      const reach = Math.min(3.2, most / Math.max(0.02, most - least));
      clipTo(ctx, shape, () => speck(ctx, bright[0], bright[1], bright[0] + (dim[0] - bright[0]) * reach, bright[1] + (dim[1] - bright[1]) * reach, mixc(weak, full, clamp(most * 1.5 - 0.35)), a * Math.min(1, most * 1.7)));
    }
  }
  return { outline, light: middle, parts };
}
/** A block from (x0, y0, z0) to (x1, y1, z1) with the sides that are turned to us. Returns the front side on the screen */
export function litBox(ctx, C, [x0, x1, y0, y1, z0, z1], lamps, stuff, o = {}) {
  const sides = [
    [[[x0, y0, z1], [x0, y0, z0], [x0, y1, z0], [x0, y1, z1]], [-1, 0, 0]],
    [[[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], [1, 0, 0]],
    [[[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1]],
    [[[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0]],
    [[[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0]],
  ];
  for (const [corners, normal] of sides) {
    if (!C.sees(corners[0], normal)) continue;
    const side = litSide(ctx, C, corners, normal, lamps, stuff, o);
    if (!side) continue;
    // the edge towards us catches a thin line of light
    if (normal[1] === 1 || normal[2] === -1) {
      const edge = [C.p(x0, y1, z0), C.p(x1, y1, z0)];
      const k = edge[0][2];
      if (k > 14 && edge[0][3] > C.closest && edge[1][3] > C.closest) line(ctx, edge, side.light > 0.1 ? '#ffeec4' : '#6f86d6', Math.max(0.8, 0.014 * k), { a: 0.25 + 0.6 * Math.min(1, side.light * 1.4), cap: 'butt' });
    }
  }
}
/** The shadow that a block throws on the floor at height y, away from the lamp: outline on the screen. A lamp lower than the block throws it to the horizon */
export function boxShade(C, [x0, x1, , y1, z0, z1], { at: [lx, ly, lz] }, y = 0, grow = 0) {
  const base = [[x0 - grow, z0 - grow], [x1 + grow, z0 - grow], [x1 + grow, z1 + grow], [x0 - grow, z1 + grow]];
  const far = base.map(([x, z]) => {
    const [dx, dz] = [x - lx, z - lz];
    const stretch = ly > y1 + 0.02 ? Math.min(60, (y1 - y) / (ly - y1)) : 60;
    return [x + dx * stretch, z + dz * stretch];
  });
  return C.face(hull([...base, ...far]).map(([x, z]) => [x, y, z]));
}

// ---------- the machine, large ----------
const DISC = 480;
const discBody = (on) => memo(`s2 disc ${on}`, () => {
  const [pic, own] = canvas(2 * DISC + 8, 2 * DISC + 8);
  const middle = DISC + 4;
  clipTo(own, circ(middle, middle, DISC + 1), () => K.machine(own, middle, middle, DISC, 0, { on, phase: 0.15, glowA: 0 }));
  return freeze(pic);
});
const discDust = () => memo('s2 disc dust', () => {
  const size = Math.round(DISC * 1.9);
  const [pic, own] = canvas(2 * size, 2 * size);
  own.beginPath();
  own.arc(size, size, DISC * 1.8, 0, TAU);
  own.arc(size, size, DISC, 0, TAU, true);
  own.clip();
  speckR(own, size, size, DISC, DISC * 1.78, '#4cc3ea', 1, { soft: 0, grain: 0.9, top: 0.5 });
  return freeze(pic);
});
/** The machine at any size, in the look of K.machine: its body is painted once, only the rings move. on = lit, think 0…1 = the rings run inwards, burst 0…1 */
export function bigMachine(ctx, x, y, r, t, { on = 1, think = 0.3, shines = 1, burst = 0, a = 1 } = {}) {
  if (a <= 0 || x + r * 3 < 0 || x - r * 3 > W) return;
  const R = r * (1 + 0.012 * Math.sin(t * 1.9));
  ctx.save();
  ctx.globalAlpha *= a;
  shine(ctx, x, y, R * 2.9, '#1b86b4', (0.25 + 0.55 * on) * shines, { core: 0.25 });
  const dust = DISC * 1.9 * (R / DISC);
  ctx.save();
  ctx.globalAlpha *= 0.12 + 0.3 * on;
  ctx.drawImage(discDust(), x - dust, y - dust, 2 * dust, 2 * dust);
  ctx.restore();
  const phase = t * 0.55;
  for (let i = 0; i < 3; i++) {
    const u = (phase + i / 3) % 1;
    const far = lerp(R * (1.2 + i * 0.2), lerp(R * 1.78, R, E.sio(u)), think);
    wire(ctx, circ(x, y, far), P.cyan, Math.max(1.4, R * lerp(0.012, 0.022, think)), lerp(0.4 - i * 0.1, Math.sin(Math.PI * u) * 0.9, think) * (0.35 + 0.65 * on));
  }
  if (burst > 0 && burst < 1) for (let i = 0; i < 3; i++) {
    const u = clamp(burst * 1.35 - i * 0.12);
    if (u > 0 && u < 1) wire(ctx, circ(x, y, R * (1 + E.outC(u) * (0.55 + i * 0.2))), P.cyanW, R * 0.05 * (1 - u), 1 - u);
  }
  const box = (DISC + 4) * (R / DISC);
  if (on < 0.98) ctx.drawImage(discBody(0), x - box, y - box, 2 * box, 2 * box);
  if (on > 0.02) {
    ctx.save();
    ctx.globalAlpha *= Math.min(1, on);
    ctx.drawImage(discBody(1), x - box, y - box, 2 * box, 2 * box);
    ctx.restore();
  }
  for (let i = 0; i < 3; i++) {
    const u = (phase + i / 3) % 1;
    wire(ctx, circ(x, y, R * (1 - E.sio(u) * 0.94)), '#ffffff', Math.max(1.2, R * 0.016), 0.5 * Math.sin(Math.PI * u) * think);
  }
  ctx.restore();
}

// =====================================================================================================================
// THE GAME (2.01 – 2.05, 2.23, 2.24): a field of twenty by ten pale tiles. One block glows, and it is the only lamp there is.
// World in tiles: x −10 … 10, z −5 … 5, the blocks of the lane lie at z −3 … −2
// =====================================================================================================================
export const GAME = { x: 10, z: 5, lane: -2.5 };
/** [column, row, height, stuff, order of rising] */
export const FIELDSTONES = [
  ...[2.2, 1.2, 3.4, 1.8, 2.6, 4.4, 1.6, 3, 2.2, 1.4, 3.6, 2, 2.8, 1.2, 4.8, 2.4, 3.2, 1.6, 2.6, 3.8].map((h, i) => [i - 10, 4, h, ['deep', 'blue', 'blue', 'lilac', 'deep'][i % 5], 4 + ((i * 7) % 5)]),
  [-10, 3, 1, 'blue', 4], [-8, 3, 1.6, 'lilac', 3], [-6, 3, 0.8, 'deep', 3], [-5, 3, 1.4, 'blue', 2], [-3, 3, 0.6, 'lilac', 2], [-1, 3, 1, 'blue', 1], [1, 3, 0.7, 'deep', 2], [2, 3, 1.6, 'blue', 3], [4, 3, 1, 'lilac', 3], [6, 3, 2.2, 'deep', 4], [7, 3, 1.2, 'blue', 4], [9, 3, 2, 'deep', 5],
  [-9, 2, 0.6, 'blue', 3], [3, 2, 0.6, 'deep', 2], [5, 2, 1.2, 'blue', 3], [8, 2, 1.4, 'lilac', 4],
  [-10, 0, 2.8, 'deep', 5], [-10, -2, 1.2, 'blue', 4], [-9, -4, 2.3, 'blue', 5], [-7, -5, 0.9, 'lilac', 4],
  [2, -3, 0.8, 'blue', 1], [3, -3, 0.8, 'deep', 2], [4, -3, 1.6, 'blue', 2], [5, -3, 1.6, 'lilac', 3], [6, -3, 2.4, 'blue', 4], [8, -4, 1.3, 'deep', 4], [9, 0, 1.5, 'blue', 5],
];
const NIGHTFLOOR = '#101a50';
/** What the warm light makes of the pale tiles: from dusk violet over amber to cream */
export const WARMFLOOR = [[0, '#2a2358', 0], [0.12, '#3a2a5c', 0.55], [0.34, '#8a5650', 0.96], [0.58, '#dda257', 1], [0.8, '#f9d98f', 1], [1, '#fff8dc', 1]];
export const COOLFLOOR = [[0, '#12306c', 0], [0.12, '#14407c', 0.55], [0.4, '#1f86ac', 0.96], [0.7, '#7fd9f2', 1], [1, '#eafcff', 1]];
const MOONFLOOR = [[0, '#8f9ed6', 1], [0.5, '#c3cdf0', 1], [1, '#eef1fb', 1]];

/** The joints between the tiles as thin wedges, so that they keep their perspective. grown(kind, n) 0…1 how far a joint has run */
export function joints(ctx, C, { x0 = -GAME.x, x1 = GAME.x, z0 = -GAME.z, z1 = GAME.z, w = 0.016, col = '#0a1038', a = 0.6, grown = null, clip = null } = {}) {
  ctx.save();
  if (clip) {
    ctx.beginPath();
    clip(ctx);
    ctx.clip();
  }
  ctx.globalAlpha *= a;
  ctx.fillStyle = col;
  ctx.beginPath();
  const strip = (a0, b0, a1, b1) => {
    const outline = C.face([[a0, 0, b0], [a1, 0, b0], [a1, 0, b1], [a0, 0, b1]]);
    if (outline.length > 2) poly(outline)(ctx);
  };
  for (let x = Math.ceil(x0); x <= x1; x++) {
    const u = grown ? grown('x', x) : 1;
    if (u > 0) strip(x - w, lerp(z1, z0, u), x + w, z1);
  }
  for (let z = Math.ceil(z0); z <= z1; z++) {
    const u = grown ? grown('z', z) : 1;
    if (u > 0) strip(lerp(0, x0, u), z - w, lerp(0, x1, u), z + w);
  }
  ctx.fill();
  ctx.restore();
}
/** The glowing block itself: cream with an amber heart, and light round it. (x, y, z) = middle of its foot, tip = how far it leans in the air */
export function glowBlock(ctx, C, { x, y, z, size = 0.74, tip = 0, on = 1, turn = 0, grow = 1 }) {
  const w = size / 2;
  const at = (a, b, c) => {
    const [ca, sa] = [Math.cos(tip), Math.sin(tip)];
    const [ct, st] = [Math.cos(turn), Math.sin(turn)];
    const [px, py] = [a * ca + (b - w) * sa, (b - w) * ca - a * sa + w];
    return [x + px * ct - c * st, y + py, z + px * st + c * ct];
  };
  const corner = (a, b, c) => at(a * w, b * size * grow, c * w);
  const middle = C.p(x, y + w, z);
  const k = middle[2] * size;
  if (on > 0) {
    shine(ctx, middle[0], middle[1], k * 4.6, '#f0a23c', 0.55 * on);
    shine(ctx, middle[0], middle[1], k * 1.7, '#ffe2a0', 0.7 * on);
  }
  const sides = [
    [[[-1, 0, 1], [-1, 0, -1], [-1, 1, -1], [-1, 1, 1]], ['#c99a5e', '#fbe6b4']], [[[1, 0, -1], [1, 0, 1], [1, 1, 1], [1, 1, -1]], ['#c99a5e', '#fbe6b4']],
    [[[-1, 0, 1], [1, 0, 1], [1, 0, -1], [-1, 0, -1]], ['#a97a4a', '#e8c98e']], [[[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]], ['#eeddb0', '#fffef4']], [[[-1, 0, -1], [1, 0, -1], [1, 1, -1], [-1, 1, -1]], ['#e6d3a2', '#fff9e2']],
  ];
  for (const [corners, [off, lit]] of sides) {
    const p = corners.map((c) => C.p(...corner(...c)));
    let turned = 0;
    p.forEach((one, i) => {
      const next = p[(i + 1) % 4];
      turned += one[0] * next[1] - next[0] * one[1];
    });
    if (turned >= 0) continue; // the corners run the other way round: we look at the back of this side
    fill(ctx, poly(p), mixc(off, lit, on));
  }
  const front = [[-1, 0, -1], [1, 0, -1], [1, 1, -1], [-1, 1, -1]].map((c) => C.p(...corner(...c)));
  const heart = [(front[0][0] + front[2][0]) / 2, (front[0][1] + front[2][1]) / 2];
  const r = k * 0.23;
  if (r > 2 && grow > 0.8) {
    solid(ctx, circ(heart[0], heart[1], r), { fill: mixc('#b9762f', '#f6a92f', on), light: [-0.6, -0.8], lit: '#fff0b4', litW: r * 0.8, shade: '#b5651f', shadeW: r * 0.7 });
    line(ctx, [front[3], front[2]], '#fffef4', Math.max(1, k * 0.03), { a: 0.9 });
  }
}

/** The stones on their way to the slot: 0.8 – 0.8 – 1.6 – 1.6 – 2.4, the slot is the sixth place */
export const SLOT = { x: 6.5, y: 2.4 };

/**
 * The field in the light of its one block, painted from the back to the front.
 * o: { lamp, cube: { x, y, z, tip, on, grow }, up: (stone) → 0…1 how far it has risen, moon 0…1 white light everywhere, grown (joints), board 0…1 = only the 20 × 10 tiles, lying on something,
 *   things: [{ z, draw(), shade: [x0, x1, y0, y1, z0, z1] }], onFloor: () => drawn on the tiles, over the shadows, cold: lamp in cyan }
 */
export function playField(ctx, C, { lamp, cube = null, up = () => 1, moon = 0, grown = null, board = 0, things = [], onFloor = null, cold = null, wide = 14 }) {
  const lamps = cold ? [lamp, cold] : [lamp];
  const tiles = C.face([[-GAME.x, 0, -GAME.z], [GAME.x, 0, -GAME.z], [GAME.x, 0, GAME.z], [-GAME.x, 0, GAME.z]]);
  const all = C.face([[-90, 0, -60], [90, 0, -60], [90, 0, 120], [-90, 0, 120]]);
  const night = (outline, a) => {
    ctx.save();
    ctx.globalAlpha *= a;
    fill(ctx, poly(outline), grad(ctx, 0, Math.min(...outline.map((p) => p[1])), 0, 1080, '#16246a', [0.35, NIGHTFLOOR], [1, '#0a1240']));
    ctx.restore();
  };
  // while the camera leaves, the endless floor goes out and only the board stays
  const model = board > 0.5;
  const ground = poly(model ? tiles : all);
  if (board < 1) night(all, 1 - board);
  if (board > 0) night(tiles, 1);
  if (moon > 0) litFloor(ctx, C, [{ at: [C.at[0], 0, C.at[2] + 9], reach: 16, power: 0.55 }], MOONFLOOR, { all: 0.36, grain: 0.34, a: moon, layer: 1, clip: ground });
  if (cold) litFloor(ctx, C, [cold], COOLFLOOR, { grain: 0.42, layer: 2, clip: poly(tiles) });
  litFloor(ctx, C, [lamp], WARMFLOOR, { grain: 0.42, clip: ground });
  joints(ctx, C, { x0: model ? -GAME.x : -wide, x1: model ? GAME.x : wide, z0: model ? -GAME.z : Math.floor(C.at[2]), z1: model ? GAME.z : 34, grown, clip: ground, col: mixc('#0a1038', '#6f80c4', moon), a: 0.62 });

  const bodies = [];
  for (const stone of FIELDSTONES) {
    const u = up(stone);
    if (u <= 0.01) continue;
    const [column, row, height, stuff] = stone;
    bodies.push({ z: row, x: column + 0.5, shade: [column, column + 1, 0, height * u, row, row + 1], draw: () => litBox(ctx, C, [column + 0.02, column + 0.98, 0, height * u, row + 0.02, row + 0.98], lamps, stuff, { ambient: moon * 0.5 }) });
  }
  for (const thing of things) bodies.push({ x: -99, ...thing });

  // all shadows as one shape, otherwise they would add up where they cross
  ctx.save();
  ctx.beginPath();
  ground(ctx);
  ctx.clip();
  const main = cold && cold.power > 0.4 ? cold : lamp;
  ctx.beginPath();
  for (const { shade } of bodies) {
    if (!shade) continue;
    const outline = boxShade(C, shade, main);
    if (outline.length > 2) poly(outline)(ctx);
  }
  ctx.fillStyle = mixc('#0b1242', '#8898d8', moon);
  ctx.globalAlpha *= 0.9 * Math.min(1, main.power * 1.6 + moon);
  ctx.fill('nonzero');
  ctx.restore();
  onFloor?.();

  if (cube && (cube.grow ?? 1) > 0.02) bodies.push({ z: cube.z - 0.45, x: Math.abs(C.sw) > 0.3 ? cube.x : -99, top: true, draw: () => glowBlock(ctx, C, cube) });
  // looking along the rows: from far to near. Seen from the side, the depth counts along the line of sight
  const deep = (body) => (body.x === -99 ? 0 : body.x) * C.sw + (body.z + 0.5) * C.cw;
  // seen from above, what lies on the stones comes last
  const above = C.q.phi > 40 ? bodies.filter((body) => body.top) : [];
  for (const body of above) bodies.splice(bodies.indexOf(body), 1);
  bodies.sort(Math.abs(C.sw) > 0.3 ? (one, two) => deep(two) - deep(one) : (one, two) => two.z - one.z || Math.abs(two.x - C.at[0]) - Math.abs(one.x - C.at[0])).concat(above).forEach((body) => body.draw());
}
/** The large round button of 2.23, a lamp itself: (x, z) = its middle on the tiles, r = radius of the lid, down 0…1 = pressed, hot 0…1 = it flares up */
export function lampButton(ctx, C, { x, z, h = 0.34, r = 0.62, down = 0, hot = 0 }) {
  const lamp = { at: [x, h + 1.1, z], reach: 1.6, power: 1.2, col: 'warm' };
  const w = r * 1.42;
  litBox(ctx, C, [x - w, x + w, 0, h, z - w, z + w], [lamp], 'wood', { ambient: 0.1 });
  const ring = (y, radius) => Array.from({ length: 56 }, (_, i) => C.p(x + Math.cos((i / 56) * TAU) * radius, y, z + Math.sin((i / 56) * TAU) * radius));
  const top = h + lerp(0.3, 0.05, down);
  fill(ctx, poly(ring(h + 0.01, r * 1.18)), '#2a1430');
  wire(ctx, poly(ring(h + 0.012, r * 1.18)), '#ffce7a', Math.max(1, 0.03 * C.p(x, h, z)[2]), 0.8);
  fill(ctx, poly(hull([...ring(h, r), ...ring(top, r)].map(([a, b]) => [a, b]))), '#e2932f');
  fill(ctx, poly(ring(top, r)), mixc('#fff3c8', '#fffef6', hot));
  wire(ctx, poly(ring(top, r * 0.82)), '#ffd98a', Math.max(1, 0.022 * C.p(x, top, z)[2]), 0.7 * (1 - hot));
  const [a, b, k] = C.p(x, top, z);
  return { at: [a, b], r: r * k, top };
}
/** A tower of game blocks that comes out of the floor: the joints ride up with it. [x, z] = middle, w = width, high = how far it stands out, block = height of one block */
export function blockTower(ctx, C, { x, z, w, high, block, stuff = 'blue' }, lamps, o = {}) {
  if (high <= 0.02) return;
  const [x0, x1, z0, z1] = [x - w / 2, x + w / 2, z - w / 2, z + w / 2];
  litBox(ctx, C, [x0, x1, 0, high, z0, z1], lamps, stuff, { ambient: 0.1, ...o });
  const k = C.p(x, high / 2, z)[2];
  for (let y = high - block; y > 0; y -= block) {
    for (const [one, two, normal] of [[[x0, y, z0], [x1, y, z0], [0, 0, -1]], [[x0, y, z1], [x0, y, z0], [-1, 0, 0]], [[x1, y, z0], [x1, y, z1], [1, 0, 0]]]) {
      if (!C.sees(one, normal)) continue;
      const ends = C.face([one, two, two]);
      if (ends.length < 2) continue;
      line(ctx, [ends[0], ends[1]], '#050a2c', Math.max(1.4, 0.055 * block * k), { cap: 'butt' });
      const light = C.face([[one[0], y - 0.05 * block, one[2]], [two[0], y - 0.05 * block, two[2]], [two[0], y - 0.05 * block, two[2]]]);
      if (light.length >= 2) line(ctx, [light[0], light[1]], '#8fb4f2', Math.max(0.8, 0.02 * block * k), { a: 0.55, cap: 'butt' });
    }
  }
}

/** A round button on a short column. down 0…1 = pressed */
export function pressButton(ctx, C, { x, z, h = 0.62, r = 0.2, down = 0, col = 'gold' }, lamps, glowing = 0) {
  litBox(ctx, C, [x - 0.27, x + 0.27, 0, h, z - 0.27, z + 0.27], lamps, 'pale');
  const ring = (y, radius) => Array.from({ length: 28 }, (_, i) => C.p(x + Math.cos((i / 28) * TAU) * radius, y, z + Math.sin((i / 28) * TAU) * radius));
  const top = h + lerp(0.15, 0.04, down);
  const light = Math.min(1, lamps.reduce((sum, lamp) => sum + arrives(lamp, x, top, z, 0, 0.6, -0.8), 0.25));
  const [dark, side, lit] = col === 'gold' ? ['#5c3a1e', '#c07f2c', '#ffd46a'] : ['#51548e', '#b5a5b4', '#fff3cf'];
  fill(ctx, poly(ring(h + 0.01, r * 1.25)), '#0a1038');
  fill(ctx, poly(hull([...ring(h, r), ...ring(top, r)].map(([a, b]) => [a, b]))), mixc(dark, side, light));
  const lid = poly(ring(top, r));
  fill(ctx, lid, mixc(side, lit, Math.max(light, glowing)));
  const [a, b, k] = C.p(x, top, z);
  if (glowing > 0) shine(ctx, a, b, k * 0.9, '#ffc65a', 0.8 * glowing);
}

/** A board on a post that turns round the post. words = [front, back]; turn 0 = the front looks at us */
export function turnBoard(ctx, C, { x, z, y, w, h, turn, words }, lamp) {
  const [cs, sn] = [Math.cos(turn), Math.sin(turn)];
  const thick = 0.07;
  const at = (u, v, side) => [x + cs * u * (w / 2) + sn * thick * side, y + v * (h / 2), z + sn * u * (w / 2) - cs * thick * side];
  litBox(ctx, C, [x - 0.07, x + 0.07, 0, y - h / 2 + 0.05, z - 0.07, z + 0.07], [lamp], 'wood');
  const front = C.sees(at(0, 0, 1), [sn, 0, -cs]) ? 1 : -1;
  const normal = [sn * front, 0, -cs * front];
  const left = front; // seen from behind, left and right are the other way round
  // the narrow side of the board
  for (const u of [-1, 1]) {
    if (C.sees(at(u, 0, 0), [cs * u, 0, sn * u])) fill(ctx, poly(C.face([at(u, 1, 1), at(u, 1, -1), at(u, -1, -1), at(u, -1, 1)])), '#6b4a3a');
  }
  const name = words[front > 0 ? 0 : 1];
  const picture = memo(`2.02 board ${name}`, () => {
    const [pic, own] = canvas(1200, Math.round((1200 * h) / w));
    const tall = pic.height;
    own.fillStyle = grad(own, 0, 0, 1200, tall, '#fff6d8', [0.6, '#f3e2b4'], [1, '#dcc08a']);
    own.fillRect(0, 0, 1200, tall);
    own.strokeStyle = '#b98f52';
    own.lineWidth = 26;
    own.strokeRect(13, 13, 1174, tall - 26);
    const size = name.length > 8 ? 188 : 330;
    type(own, name, 600, size === 188 ? 262 : 322, { size, col: '#10153f', align: 'center' });
    own.fillStyle = '#10153f';
    own.fillRect(90, 372, 1020, 10);
    for (const [px, py] of [[120, 452], [1080, 452], [120, tall - 90], [1080, tall - 90]]) {
      fill(own, circ(px + 6, py + 9, 17), rgba('#7a5a3a', 0.45));
      solid(own, circ(px, py, 17), { fill: '#e39a35', light: [-0.6, -0.8], lit: '#fff0b8', litW: 13 });
    }
    return freeze(pic);
  });
  bent(ctx, picture, (v) => {
    const u = (v * 2 - 1) * left;
    return { a: C.p(...at(u, 1, front)), b: C.p(...at(u, -1, front)) };
  }, 28, { vertical: true });
  // the lamp: what it does not reach sinks into the blue of the night
  const corners = [at(-1, 1, front), at(1, 1, front), at(1, -1, front), at(-1, -1, front)];
  const face = poly(C.face(corners));
  const light = corners.map((p) => Math.min(1, arrives(lamp, ...p, ...normal) * 1.9));
  const [most, least] = [Math.max(...light), Math.min(...light)];
  const [bright, dim] = [C.p(...corners[light.indexOf(most)]), C.p(...corners[light.indexOf(least)])];
  clipTo(ctx, face, () => {
    fill(ctx, face, rgba('#1a1c58', 0.9 * (1 - most)));
    speck(ctx, dim[0], dim[1], lerp(dim[0], bright[0], 0.95), lerp(dim[1], bright[1], 0.95), '#2a2562', clamp(0.75 * (most - least) + 0.15), { soft: 0.3, grain: 0.6 });
  });
}

// =====================================================================================================================
// THE ARENA (2.06 – 2.09, 2.25), in metres: a board as big as a house at z = 0, a stand on the right with its rows running away from us.
// The stand can go flat: then its rows are garden beds
// =====================================================================================================================
export const ARENA = { ground: -13, stand: 13, tread: 0.92, riser: 0.44, rows: 13 };
/** What a warm lamp makes of a dark surface, v 0…1: blue, dusk violet, amber, cream */
export const warmTone = (v, dark = '#141f5e') => {
  const stops = [[0, dark], [0.16, '#4a3568'], [0.4, '#a86d58'], [0.68, '#e9b266'], [1, '#fff0c4']];
  let k = 1;
  while (k < stops.length - 1 && v > stops[k][0]) k++;
  const [[v0, a], [v1, b]] = [stops[k - 1], stops[k]];
  return mixc(a, b, Math.round(clamp((v - v0) / (v1 - v0)) * 24) / 24);
};

const rowAtX = (i) => ARENA.stand + i * ARENA.tread;
/** Height of the floor of row i. flat 0…1 = the steps go down to one level */
export const rowFloor = (i, flat = 0) => ARENA.ground + Math.max(0, i) * ARENA.riser * (1 - flat);
const BED = { at: 0.4, high: 0.2 };
export const ridgeTop = (i) => [rowAtX(i) + BED.at, ARENA.ground + BED.high];

/** The ground in front of the board, in its light */
export function arenaGround(ctx, C, lamps, { col = ['#101a52', '#0a1140'], a = 1 } = {}) {
  const far = C.face([[-90, ARENA.ground, -60], [90, ARENA.ground, -60], [90, ARENA.ground, 120], [-90, ARENA.ground, 120]]);
  if (far.length < 3) return;
  fill(ctx, poly(far), grad(ctx, 0, Math.min(...far.map((p) => p[1])), 0, H, col[0], col[1]));
  litFloor(ctx, C, lamps, WARMFLOOR, { y: ARENA.ground, grain: 0.42, a });
}

/** What the cyan lamp makes of earth, v 0…1 */
export const coldTone = (v, dark = '#101a52') => {
  const stops = [[0, dark], [0.2, '#15407c'], [0.5, '#2389ae'], [0.8, '#7fd8f0'], [1, '#e2faff']];
  let k = 1;
  while (k < stops.length - 1 && v > stops[k][0]) k++;
  const [[v0, a], [v1, b]] = [stops[k - 1], stops[k]];
  return mixc(a, b, Math.round(clamp((v - v0) / (v1 - v0)) * 24) / 24);
};

/**
 * The stand on the right (side 1) or left (−1): steps and empty seats, painted from the outside towards the eye.
 * flat 0…1 the steps sink to one level · ridge 0…1 every row rises to the ridge of a garden bed · seats 0…1 how far they stand up · lamp = the board, or cold: the machine
 * z0, z1 = from where to where the rows run · first = number of the first row (negative ones lie on the ground in front of the stand) · between(i) → drawn right after row i
 */
export function sideStand(ctx, C, lamp, { side = 1, flat = 0, ridge = 0, seats = 1, z0 = -24, z1 = 12, first = 0, rows = ARENA.rows, between = null, dark = '#121b56', cold = 0 } = {}) {
  // looking along the rows, they end at the eye; looking across them, nothing is cut off
  const near = C.cw > 0.75 ? Math.max(z0, C.at[2] + 0.25) : z0;
  const eyeRow = clamp((side * C.at[0] - ARENA.stand) / ARENA.tread, first - 1, rows);
  const order = Array.from({ length: rows - first }, (_, n) => first + n).sort((a, b) => Math.abs(b + 0.5 - eyeRow) - Math.abs(a + 0.5 - eyeRow));
  const tone = (v) => (cold > 0 ? mixc(warmTone(v, dark), coldTone(v, dark), cold) : warmTone(v, dark));
  const light = (x, y, z, nx, ny) => Math.min(1, arrives(lamp, x * side, y, z, nx * side, ny, 0) * 1.5);
  // one long strip that runs into the depth: [x, y] left edge, [x, y] right edge of its cross-section
  const strip = (one, two) => {
    const [wx, wy] = [two[0] - one[0], two[1] - one[1]];
    const long = Math.hypot(wx, wy);
    if (long < 0.01) return;
    const [nx, ny] = [-wy / long, wx / long];
    const corners = [[one[0] * side, one[1], near], [one[0] * side, one[1], z1], [two[0] * side, two[1], z1], [two[0] * side, two[1], near]];
    if (!C.sees(corners[0], [nx * side, ny, 0])) return;
    const outline = C.face(corners);
    if (outline.length < 3) return;
    const shape = poly(outline);
    const [x, y] = [(one[0] + two[0]) / 2, (one[1] + two[1]) / 2];
    const [v0, v1] = [light(x, y, near + 1.5, nx, ny), light(x, y, Math.max(near + 1.6, lamp.at[2]), nx, ny)];
    fill(ctx, shape, tone(v0));
    const [from, to] = [C.p(x * side, y, Math.min(z1, Math.max(near + 2, lamp.at[2]))), C.p(x * side, y, near + 1)];
    if (v1 > 0.04 && Math.hypot(from[0] - to[0], from[1] - to[1]) > 8) clipTo(ctx, shape, () => speck(ctx, from[0], from[1], to[0], to[1], tone(Math.min(1, v1 * 1.12)), 0.95, { soft: 0.25, grain: 0.6 }));
  };
  for (const i of order) {
    const [x0, x1] = [rowAtX(i), rowAtX(i + 1)];
    const [y, below] = [rowFloor(i, flat), rowFloor(i - 1, flat)];
    const top = [x0 + BED.at * ridge, y + BED.high * ridge];
    strip([x0, i > first ? below : y], top);
    strip(top, [x1, y]);
    if (seats > 0.02 && i >= 0) seatRow(ctx, C, i, { side, y, near, z1, up: seats, light, tone });
    between?.(i);
  }
}
const SEAT = { pitch: 0.58, wide: 0.5, from: 0.4, to: 0.93 };
/** One row of folded seats from far to near: the lit front where we look at it, the dark back with a thin bright edge where we look from behind */
function seatRow(ctx, C, i, { side, y, near, z1, up, light, tone }) {
  const x = rowAtX(i) + 0.5;
  const front = side * C.at[0] < x;
  const [low, high] = [y + SEAT.from * up, y + SEAT.to * up];
  const first = Math.ceil(near / SEAT.pitch);
  for (let n = Math.floor(z1 / SEAT.pitch); n >= first; n--) {
    const [za, zb] = [n * SEAT.pitch, n * SEAT.pitch + SEAT.wide];
    const [p] = [C.p(x * side, high, za)];
    if (p[0] < -300 || p[0] > W + 300 || p[3] < C.closest) continue;
    const v = light(x, high, za, -0.96, 0.28);
    const lean = 0.1;
    const back = C.face([[x * side, low, za], [x * side, low, zb], [(x + lean) * side, high, zb], [(x + lean) * side, high, za]]);
    if (back.length < 3) continue;
    const k = p[2];
    // the narrow side towards us
    const edge = C.face([[x * side, low, za], [(x + 0.07) * side, low, za], [(x + lean + 0.07) * side, high, za], [(x + lean) * side, high, za]]);
    if (front) {
      fill(ctx, poly(back), tone(v * 1.05));
      if (k > 70) {
        const pan = C.face([[(x - 0.07) * side, low - 0.02, za + 0.04], [(x - 0.07) * side, low - 0.02, zb - 0.04], [(x - 0.03) * side, high - 0.12, zb - 0.04], [(x - 0.03) * side, high - 0.12, za + 0.04]]);
        fill(ctx, poly(pan), tone(v * 0.8));
      }
      fill(ctx, poly(edge), tone(v * 0.3));
    } else {
      fill(ctx, poly(back), mixc('#0c1448', '#241f5c', v));
      fill(ctx, poly(edge), tone(v * 0.45));
    }
    if (k > 26) line(ctx, [C.p((x + lean) * side, high, za), C.p((x + lean) * side, high, zb)], tone(Math.min(1, v * 1.5 + 0.12)), Math.max(1, 0.035 * k), { a: 0.95 });
  }
}

// ---------- the garden (2.09, 2.25): beds, flowers from the printer, a fence of golden wire, one plant that nobody has ever seen ----------
/** The same flower again and again, painted once in three sizes. Its foot is the middle of the lower edge */
const flowerPicture = (wanted) => {
  const px = wanted > 260 ? 420 : wanted > 110 ? 200 : 84;
  return memo(`2.09 flower ${px}`, () => {
    const [pic, own] = canvas(px, px);
    own.scale(px / 420, px / 420);
    limbLine(own, [[210, 416], [206, 330], [212, 240], [210, 150]], 13, '#1f7f9c');
    for (const [side, y] of [[-1, 330], [1, 290]]) {
      const leaf = blob([[210, y], [210 + side * 46, y - 40], [210 + side * 104, y - 52], [210 + side * 70, y - 4]]);
      solid(own, leaf, { fill: '#1d6f92', light: [-0.8, -0.5], lit: '#7fdcf4', litW: 26, shade: '#0d3a63', shadeW: 24 });
    }
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU - Math.PI / 2;
      const petal = blob(xf([[14, 0], [52, -27], [92, -20], [104, 0], [92, 20], [52, 27]], { x: 210, y: 128, r: a, s: 1 }));
      solid(own, petal, { fill: '#8fdcf0', light: [-0.8, -0.5], lit: '#f2fdff', litW: 30, shade: '#2a86ae', shadeW: 24 });
    }
    solid(own, circ(210, 128, 27), { fill: '#0f4a74', light: [-0.8, -0.5], lit: '#58c3e4', litW: 16, shade: '#07264a', shadeW: 14 });
    return freeze(pic);
  });
};
const limbLine = (ctx, points, w, col) => line(ctx, curveOpen(points, 8), col, w);
/** grown(i, n) 0…1.1 = how far the flower in bed i, place n has come out. Beds first…last, one place every 0.9 m */
export function flowers(ctx, C, first, last, grown, { z0 = -22, z1 = 14, tall = 0.95 } = {}) {
  const near = C.cw > 0.75 ? Math.max(z0, C.at[2] + 0.7) : z0;
  for (let n = Math.floor(z1 / 0.9); n >= near / 0.9; n--) for (let i = first; i <= last; i++) {
    const u = grown(i, n);
    if (u <= 0.02) continue;
    const [x, y] = ridgeTop(i);
    const [a, b, k] = C.p(x, y, n * 0.9);
    const high = tall * k * u;
    if (high < 3 || a < -high || a > W + high || b - high > H) continue;
    ctx.drawImage(flowerPicture(high), a - high / 2, b - high * 0.99, high, high);
  }
}

/** Rows of the golden wire: as many as the net on the wall of 2.10 has, because one becomes the other */
export const WIRE = { rows: 11, high: 1.5, foot: 0.08, seen: 1.84 };   // seen = how far away the eye is when the fence turns into the net
/** Golden wire between posts along the line x, from z0 (near) to z1. net 0…1 how far it is unrolled from the far end · sag 0…1 it still hangs loose at the near end */
export function wireFence(ctx, C, { x, y = ARENA.ground, z0, z1, net = 1, tone = '#f0b445', sag = 0, w = 0.0085, fall = 0, a = 1 }) {
  const step = WIRE.high / WIRE.rows;
  const from = lerp(z1, z0, net);
  // fall = how far it has gone over, 0 upright … 90 flat on our side
  const [lies, stands] = [Math.sin((fall * Math.PI) / 180), Math.cos((fall * Math.PI) / 180)];
  const at = (z, v) => {
    const up = WIRE.foot + WIRE.high * v * (1 - sag * 0.45 * Math.exp(-Math.abs(z - z0) * 1.1));
    const wave = fall > 1 ? 0.05 * Math.sin(z * 5.1 + v * 7) * lies : 0;
    return C.p(x + up * lies, y + 0.02 + up * stands + wave, z);
  };
  // depth of a place on the fence, so that nothing behind the lens is drawn
  const ahead = (z) => C.p(x, y + 0.8, z)[3];
  let cut = from;
  while (cut < z1 && ahead(cut) < C.closest + 0.12) cut += 0.05;
  if (cut >= z1) return;
  const strokes = new Map();
  const add = (p, q, k) => {
    if (Math.max(p[0], q[0]) < -20 || Math.min(p[0], q[0]) > W + 20) return;
    const width = Math.max(0.6, Math.round(w * k * 2) / 2);
    if (!strokes.has(width)) strokes.set(width, []);
    strokes.get(width).push(p, q);
  };
  const stops = [];
  for (let z = cut; z < z1; z += Math.max(step, ahead(z) * 0.07)) stops.push(z);
  stops.push(z1);
  for (let i = 0; i <= WIRE.rows; i++) for (let n = 1; n < stops.length; n++) {
    const [p, q] = [at(stops[n - 1], i / WIRE.rows), at(stops[n], i / WIRE.rows)];
    add(p, q, Math.min(p[2], q[2]));
  }
  // far away the upright wires stand too close to count: there only every second, fourth … one is drawn
  for (let n = Math.ceil(cut / step); n * step <= z1; n++) {
    const k = C.p(x, y, n * step)[2];
    const every = k > 90 ? 1 : k > 45 ? 2 : k > 22 ? 4 : 8;
    if (n % every) continue;
    const parts = sag > 0.02 || fall > 1 ? 6 : 1;
    const line_ = Array.from({ length: parts + 1 }, (_, i) => at(n * step, i / parts));
    for (let i = 1; i < line_.length; i++) add(line_[i - 1], line_[i], k);
  }
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.lineCap = 'round';
  for (const [width, ends] of strokes) {
    ctx.beginPath();
    for (let i = 0; i < ends.length; i += 2) {
      ctx.moveTo(ends[i][0], ends[i][1]);
      ctx.lineTo(ends[i + 1][0], ends[i + 1][1]);
    }
    ctx.strokeStyle = tone;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  ctx.restore();
}
/** One post, wood in the light from the left. lift = how far it is still above its place */
export function post(ctx, C, { x, z, y = ARENA.ground, high = 1.75, lift = 0, lit = 1, col = ['#5a3a34', '#ffd98e', '#2a1c40'] }) {
  const [foot, head] = [C.p(x, y + lift, z), C.p(x, y + lift + high, z)];
  const k = foot[2];
  if (foot[3] <= C.closest || foot[0] < -200 || foot[0] > W + 200) return null;
  const w = 0.06 * k;
  const shape = rrect(head[0] - w, head[1], 2 * w, foot[1] - head[1], w * 0.5);
  solid(ctx, shape, { fill: col[0], light: [-1, -0.2], lit: col[1], litW: w * 1.4 * lit, shade: col[2], shadeW: w * 1.2 });
  return { foot, head, k };
}
/** What the plant is made of: in your light and in the light of the machine */
const PLANT = {
  amber: { leaf: '#d68f3a', lit: '#fff0b8', shade: '#6a2f50', stem: '#a9643a', tooth: '#f0b84e', outer: '#e2902a', outerLit: '#ffe39a', outerShade: '#8f4a33', inner: '#ffd36a', innerLit: '#fffbe2', innerShade: '#d9822a', glow: '#ffb347', earth: '#6a3c44', earthLit: '#f3b774', cast: '#7a3f4e' },
  cyan: { leaf: '#1f86a8', lit: '#cdf7ff', shade: '#102a66', stem: '#1b6f96', tooth: '#7fdcf2', outer: '#2fa3c8', outerLit: '#d9f9ff', outerShade: '#123f7c', inner: '#aeeeff', innerLit: '#ffffff', innerShade: '#3aa7cf', glow: '#4fd2f5', earth: '#123a72', earthLit: '#8fe0f4', cast: '#070b30' },
};
/**
 * The plant that nobody has ever seen: a crooked stem on a mound of earth, three leaves that do not belong together (a fan, a comb, a snail), and a blossom of two squares with a lamp in it.
 * h = its height in px, u 0…1 how far it has grown, heart 0…1: the lamp is still in the blossom
 */
export function strangePlant(ctx, x, y, h, t, { u = 1, on = 1, dir = 1, tone = 'amber', heart = 1 } = {}) {
  if (u <= 0.02) return null;
  const m = PLANT[tone];
  const k = (h / 100) * u;
  const sways = 1.2 * sway(t, 7, 0.7);
  const P2 = (points) => points.map(([a, b]) => [x + dir * (a + sways * (Math.max(0, b) / 100) ** 2) * k, y - b * k]);
  const stem = P2([[0, -1], [5, 13], [-4, 29], [4, 46], [11, 58], [4, 70], [-3, 80]]);
  const [bx, by] = stem[6];
  if (on > 0) shine(ctx, bx, by, 70 * k, m.glow, 0.75 * on);
  const light = [bx, by, 'p'];
  // where it stands: a mound of earth in the light of the blossom, and its shadow
  const mound = blob([[x - 15 * k, y + 3 * k], [x - 8 * k, y - 3.4 * k], [x + 1 * k, y - 5.4 * k], [x + 9 * k, y - 3 * k], [x + 16 * k, y + 3 * k], [x, y + 5.6 * k]]);
  fill(ctx, ell(x + 3 * k * dir, y + 4.4 * k, 25 * k, 4.6 * k), rgba(m.cast, 0.62));
  solid(ctx, mound, { fill: m.earth, light: [0, -1], lit: m.earthLit, litW: 5 * k, shade: '#0d1246', shadeW: 5 * k });
  const BODY = { fill: m.leaf, lit: m.lit, shade: m.shade, light };
  // the snail winds off behind the stem
  const snail = [];
  for (let i = 0; i <= 44; i++) {
    const a = (i / 44) * 2.3 * TAU;
    const r = 12.5 * (1 - i / 50);
    snail.push([-19 - r * Math.cos(a), 63 + r * Math.sin(a)]);
  }
  const roll = curveOpen(P2([[3, 66], [-2, 71], ...snail.slice(6)]), 2);
  line(ctx, roll, m.shade, 5.2 * k);
  line(ctx, roll, m.leaf, 3.8 * k);
  line(ctx, roll.map(([a, b]) => [a + 0.7 * k * dir, b - 0.7 * k]), m.lit, 1.2 * k, { a: 0.85 });
  // the comb
  const back = curveOpen(P2([[4, 44], [19, 38], [35, 41], [50, 52]]), 10);
  for (let i = 1; i < 8; i++) {
    const p = back[Math.min(back.length - 1, Math.round((i / 7.4) * (back.length - 1)))];
    const long = (19 - i * 1.7) * k;
    line(ctx, [p, [p[0] + dir * 2.2 * k, p[1] + long]], m.shade, 4 * k);
    line(ctx, [p, [p[0] + dir * 2.2 * k, p[1] + long]], m.tooth, 2.7 * k);
  }
  line(ctx, back, m.shade, 5.4 * k);
  line(ctx, back, m.leaf, 4 * k);
  line(ctx, back.map(([a, b]) => [a, b - 1 * k]), m.lit, 1.3 * k, { a: 0.85 });
  solid(ctx, limb(stem, [4.6, 4.1, 3.7, 3.3, 3, 2.7, 2.4].map((v) => v * k), { capB: 0.5 }), { ...BODY, fill: m.stem, litW: 4 * k, shadeW: 3.4 * k });
  // the fan, with its ribs
  const fan = P2([[-3, 27], [-22, 18], [-46, 24], [-60, 40], [-53, 47], [-50, 41], [-42, 55], [-37, 47], [-28, 61], [-25, 50], [-13, 60], [-12, 45]]);
  solid(ctx, blob(fan, 0.45), { ...BODY, litW: 7 * k, shadeW: 9 * k });
  for (const [a, b] of [[-50, 36], [-40, 46], [-27, 52], [-16, 50]]) line(ctx, P2([[-4, 28], [a * 0.55, 28 + (b - 28) * 0.6], [a, b]]), m.shade, 1.1 * k, { a: 0.6 });
  // the blossom: two squares turned against each other round the glowing heart
  const square = (r, turn) => poly([0, 1, 2, 3].map((i) => [bx + r * k * Math.cos(turn + (i * Math.PI) / 2), by + r * k * Math.sin(turn + (i * Math.PI) / 2)]));
  const spin = 0.12 * sway(t, 3, 0.6);
  solid(ctx, square(21, 0.15 + spin), { fill: m.outer, light, lit: m.outerLit, litW: 9 * k, shade: m.outerShade, shadeW: 6 * k });
  solid(ctx, square(16.5, 0.92 - spin), { fill: m.inner, light, lit: m.innerLit, litW: 8 * k, shade: m.innerShade, shadeW: 5 * k });
  fill(ctx, circ(bx, by, 6.6 * k), mixc(m.shade, '#fffdf0', heart));
  return { blossom: [bx, by], k };
}

/** A sign with the name of a month on a post of the fence: it hangs to the left of its post and looks at us. lit 0…1 */
export function monthSign(ctx, C, { x, z, y = ARENA.ground, w = 0.86, h = 0.3, high = 1.66, name, lit = 0, swing = 0 }) {
  const at = (u, v) => C.p(x + 0.05 - w * (1 - u), y + high - h * (1 - v) + swing * (1 - u) * 0.3, z - 0.07);
  const corners = [at(0, 1), at(1, 1), at(1, 0), at(0, 0)];
  if (corners.some((p) => p[3] <= C.closest)) return;
  const k = corners[0][2];
  const board = poly(corners);
  if (lit > 0) shine(ctx, (corners[0][0] + corners[1][0]) / 2, (corners[0][1] + corners[2][1]) / 2, 0.75 * k, '#ffc04e', 0.55 * lit, { flat: 0.6 });
  solid(ctx, board, { fill: mixc('#b9823f', '#f6d58a', lit), light: [0.7, -0.6], lit: mixc('#f3cf8a', '#fffbe6', lit), litW: 0.2 * k, shade: mixc('#5c3244', '#c98a42', lit), shadeW: 0.14 * k });
  wire(ctx, board, '#fff0c4', Math.max(0.8, 0.008 * k), 0.4 + 0.5 * lit);
  if (k > 34) wordOn(ctx, (a, b) => at(a / w, b / h), name, w / 2, 0.075, 0.205, { col: '#141845', align: 'center' });
}

const BULB = 64;
/** One light bulb, painted once in three sizes: 'off', 'gold' or 'half' (the left half glows cyan) */
const bulbPicture = (kind, wanted) => {
  const px = wanted > 210 ? 320 : wanted > 110 ? 180 : 100;
  return memo(`2.06 bulb ${kind} ${px}`, () => {
    const size = BULB * 5;
    const [pic, own] = canvas(px, px);
    own.scale(px / size, px / size);
    const m = size / 2;
    const glass = circ(m, m, BULB * 0.78);
    if (kind === 'gold') {
      speckR(own, m, m, BULB * 0.7, BULB * 2.4, '#f0a23c', 0.85, { soft: 0.35, grain: 0.6, top: 0.8 });
      fill(own, circ(m, m, BULB * 1.05), rgba('#ffd06a', 0.5));
      solid(own, glass, { fill: '#ffe9a8', light: [-0.4, -0.8], lit: '#fffef4', litW: BULB * 0.9, shade: '#f3a93a', shadeW: BULB * 0.5 });
      fill(own, circ(m - BULB * 0.1, m - BULB * 0.12, BULB * 0.38), '#fffef6');
      return freeze(pic);
    }
    fill(own, circ(m, m, BULB * 0.92), '#070b2c');
    solid(own, glass, { fill: '#1c2a6e', light: [-0.5, -0.8], lit: '#5f78cc', litW: BULB * 0.3, shade: '#0c1240', shadeW: BULB * 0.7 });
    fill(own, ell(m - BULB * 0.28, m - BULB * 0.34, BULB * 0.15, BULB * 0.1), rgba('#9fb4f2', 0.6));
    if (kind === 'half') {
      own.save();
      own.beginPath();
      own.rect(0, 0, m, size);
      own.clip();
      speckR(own, m, m, BULB * 0.7, BULB * 2.3, '#2fa8d8', 0.9, { soft: 0.35, grain: 0.6, top: 0.8 });
      solid(own, glass, { fill: '#b8f0ff', light: [-0.4, -0.8], lit: '#ffffff', litW: BULB, shade: '#49c0e8', shadeW: BULB * 0.4 });
      own.restore();
      line(own, [[m, m - BULB * 0.78], [m, m + BULB * 0.78]], '#e6fbff', 5);
    }
    return freeze(pic);
  });
};
/** The open sockets of twenty by ten bulbs. at(x, y) → place on the screen of a point of the field; open 0…1 = how far the round holes have opened in the square tiles */
export function sockets(ctx, at, open, lamps = null) {
  if (open <= 0) return;
  for (let column = -10; column < 10; column++) for (let row = -5; row < 5; row++) {
    const u = clamp(open * 1.8 - 0.8 * (Math.hypot(column + 0.5, (row + 0.5) * 1.6) / 13));
    if (u <= 0) continue;
    const [x, y, k] = at(column + 0.5, row + 0.5);
    if (x < -80 || x > W + 80 || y < -80 || y > H + 80) continue;
    const r = 0.42 * k * E.back(u);
    const box = (BULB * 2.5 * r) / (BULB * 0.92);
    const kind = lamps?.(column, row) ?? ['off', 0];
    if (kind[1] < 0.99 || kind[0] === 'half') ctx.drawImage(bulbPicture('off', 2 * box), x - box, y - box, 2 * box, 2 * box);
    if (kind[1] > 0.01) {
      const big = box * (1 + 0.25 * Math.max(0, kind[1] - 1));
      ctx.save();
      ctx.globalAlpha *= Math.min(1, kind[1]);
      ctx.drawImage(bulbPicture(kind[0], 2 * box), x - big, y - big, 2 * big, 2 * big);
      ctx.restore();
    }
  }
}

/**
 * The scoreboard, its face in the plane z = 0. field = colour of the panels, build 0…1 = frame, head and legs grow round the field,
 * hundred, half 0…1 = how far the two results are lit · on(column, row) → [kind, 0…1]
 */
export function bulbBoard(ctx, C, { build = 1, open = 1, on = null, hundred = 0, half = 0, spill = 0 } = {}) {
  const b = E.sio(build);
  const at = (x, y) => C.p(x, y, 0);
  if (b > 0) {
    const foot = lerp(-5, ARENA.ground, b);
    for (const x of [-7.4, 7.4]) {
      for (const [x0, x1] of [[-0.75, -0.45], [0.45, 0.75]]) fill(ctx, poly(C.face([[x + x0, -5, 0.2], [x + x1, -5, 0.2], [x + x1, foot, 0.2], [x + x0, foot, 0.2]])), mixc('#141d58', '#8a6a5e', spill * 0.6));
      for (let y = ARENA.ground; y < -5; y += 1.6) {
        if (y < foot) continue;
        const [p, q] = [C.p(x - 0.6, y, 0.2), C.p(x + 0.6, y + 1.6, 0.2)];
        line(ctx, [p, q], mixc('#1d2a70', '#a37e62', spill * 0.6), 0.13 * p[2]);
      }
    }
    const outer = C.face([[-10 - 1.1 * b, 5 + 4.1 * b, 0], [10 + 1.1 * b, 5 + 4.1 * b, 0], [10 + 1.1 * b, -5 - 1.1 * b, 0], [-10 - 1.1 * b, -5 - 1.1 * b, 0]]);
    const shape = poly(outer);
    fill(ctx, shape, '#0c1448');
    clipTo(ctx, shape, () => {
      const [x, y, k] = at(-5, 1);
      dust(ctx, x, y, 14 * k, '#8a5a5c', 0.8 * spill);
    });
    wire(ctx, shape, mixc('#3a50a8', '#d9a566', spill * 0.7), Math.max(2, 0.16 * at(0, 0)[2]), b);
  }
  const face = poly(C.face([[-10, 5, 0], [10, 5, 0], [10, -5, 0], [-10, -5, 0]]));
  fill(ctx, face, NIGHTFLOOR);
  if (spill > 0) clipTo(ctx, face, () => {
    const [x, y, k] = at(-5, 0);
    dust(ctx, x, y, 12 * k, '#a06a56', spill);
  });
  for (let n = -10; n <= 10; n++) line(ctx, [at(n, -5), at(n, 5)], '#0a1038', (n === 0 ? lerp(0.032, 0.34, b) : 0.032) * at(n, 0)[2], { a: 0.62, cap: 'butt' });
  for (let n = -5; n <= 5; n++) line(ctx, [at(-10, n), at(10, n)], '#0a1038', 0.032 * at(0, n)[2], { a: 0.62, cap: 'butt' });
  sockets(ctx, at, open, on);
  if (b > 0.3) {
    ctx.save();
    ctx.globalAlpha *= seg(b, 0.3, 0.8);
    const [dark, cream] = ['#2c3c86', '#f3e4b8'];
    wordOn(ctx, at, 'YOU', -10.2, 6.05, 2.3, { col: cream });
    wordOn(ctx, at, 'BEST MACHINE', 0.5, 6.1, 1.18, { col: '#cfeefa' });
    wordOn(ctx, at, '100', -0.5, 5.95, 2.9, { col: mixc(dark, '#ffd35e', clamp(hundred)), align: 'right' });
    wordOn(ctx, at, '0.5', 10.4, 5.95, 2.9, { col: mixc(dark, '#a8efff', clamp(half)), align: 'right' });
    if (hundred > 0) {
      const [x, y, k] = at(-2.6, 7);
      shine(ctx, x, y, 5 * k, '#f0a23c', 0.35 * hundred);
    }
    ctx.restore();
  }
}

// =====================================================================================================================
// THE STRING (2.14, 2.22 and the stations 3 and 6): the zeros as beads on one straight line that leads to a star
// =====================================================================================================================
/** Heights of the first zeros of the zeta function. They are the places of the beads, so the rhythm on the string is the real one */
export const RIEMANN_ZEROS = [14.13, 21.02, 25.01, 30.42, 32.94, 37.59, 40.92, 43.33, 48.01, 49.77, 52.97, 56.45, 59.35, 60.83, 65.11, 67.08, 69.55, 72.07, 75.7, 77.14, 79.34, 82.91, 84.74, 87.43, 88.81, 92.49, 94.65, 95.87, 98.83, 101.32, 103.73, 105.45, 107.17, 111.03, 111.87, 114.32, 116.23, 118.79, 121.37, 122.95];
/**
 * A place on the string. S = { from: [x, y], to: [x, y] = the star, size = radius of a bead at `from` in px, depth = after how much height it is only half as large }
 * height = height of a zero (14.13 lies at `from`, smaller values lie nearer to the lens) → [x, y, scale 1…0]
 */
export function onRiemannString(S, height) {
  const way = (height - RIEMANN_ZEROS[0]) / (S.depth ?? 26);
  const v = way / (1 + way);
  return [lerp(S.from[0], S.to[0], v), lerp(S.from[1], S.to[1], v), 1 - v];
}
const beadPicture = (lit) => memo(`2.14 bead ${lit}`, () => {
  const [pic, own] = canvas(360, 360);
  if (lit) {
    own.fillStyle = gradR(own, 180, 180, 176, [0, rgba('#ffe9b0', 0.9)], [0.3, rgba('#ffc45c', 0.55)], [0.62, rgba('#f09a38', 0.16)], [1, rgba('#f09a38', 0)]);
    own.fillRect(0, 0, 360, 360);
    solid(own, circ(180, 180, 60), { fill: '#ffe2a0', light: [-0.6, -0.8], lit: '#fffef4', litW: 46, shade: '#ee9f3a', shadeW: 34 });
    fill(own, circ(180, 180, 19), '#c9722a');
  } else {
    solid(own, circ(180, 180, 60), { fill: '#24398c', light: [-0.6, -0.8], lit: '#9db8ff', litW: 40, shade: '#0d1748', shadeW: 44 });
    wire(own, circ(180, 180, 59), '#7f9bef', 3, 0.8);
    fill(own, circ(180, 180, 19), '#0c1546');
    fill(own, ell(160, 152, 13, 8), '#dfe8ff');
  }
  return freeze(pic);
});
/** One bead, r = its radius. lit 0…1 from dark glass to light */
export function riemannBead(ctx, x, y, r, lit = 1) {
  if (r < 0.4) return;
  const box = (180 / 60) * r;
  if (lit < 1) ctx.drawImage(beadPicture(0), x - box, y - box, 2 * box, 2 * box);
  if (lit > 0) {
    ctx.save();
    ctx.globalAlpha *= Math.min(1, lit);
    ctx.drawImage(beadPicture(1), x - box, y - box, 2 * box, 2 * box);
    ctx.restore();
  }
}
/**
 * The string of beads up to the star. S as in onRiemannString.
 * drawn 0…1 = how far it already hangs down from the star · lit(i) → 0…1 for bead i · glow 0…1 = light in the string itself, up to the height `upTo` ·
 * tail = how far it goes on below the first bead (in heights) · skip(i) = this bead is not on the string yet
 */
export function riemannString(ctx, S, t, { drawn = 1, lit = () => 1, glow: g = 1, upTo = 1e9, tail = 0, beads = RIEMANN_ZEROS.length, skip = () => false, width = 0.16 } = {}) {
  if (drawn <= 0) return;
  const [nx, ny] = (([dx, dy]) => [-dy / Math.hypot(dx, dy), dx / Math.hypot(dx, dy)])([S.to[0] - S.from[0], S.to[1] - S.from[1]]);
  const low = onRiemannString(S, RIEMANN_ZEROS[0] - tail);
  const near = [lerp(S.to[0], low[0], drawn), lerp(S.to[1], low[1], drawn), low[2] * drawn];
  const w = S.size * width;
  // a long wedge: thick at the lens, nothing at the star
  const wedge = (a, b, wide) => poly([[a[0] + nx * a[2] * wide, a[1] + ny * a[2] * wide], [b[0] + nx * b[2] * wide, b[1] + ny * b[2] * wide], [b[0] - nx * b[2] * wide, b[1] - ny * b[2] * wide], [a[0] - nx * a[2] * wide, a[1] - ny * a[2] * wide]]);
  const star = [S.to[0], S.to[1], 0.02];
  fill(ctx, wedge(near, star, w), mixc('#7f97e6', '#ffd98a', clamp(g * (upTo > 1e8 ? 1 : 0))));
  if (g > 0 && upTo > RIEMANN_ZEROS[0] - tail) {
    const head = upTo > 1e8 ? star : onRiemannString(S, upTo);
    ctx.save();
    ctx.globalAlpha *= g;
    for (const [wide, a] of [[9, 0.05], [6, 0.08], [3.6, 0.13], [2.1, 0.2]]) fill(ctx, wedge(near, head, w * wide), rgba('#ffa83a', a));
    fill(ctx, wedge(near, head, w * 1.25), '#ffe3a2');
    fill(ctx, wedge(near, head, w * 0.55), '#fffbe8');
    // light that keeps running up the string
    for (let n = 0; n < 3; n++) {
      const u = (t * 0.55 + n / 3) % 1;
      const [x, y, k] = onRiemannString(S, RIEMANN_ZEROS[0] - tail * 0.5 + (u / (1.02 - u)) * 30);
      if (upTo > 1e8) fill(ctx, circ(x, y, Math.max(1, w * 2.1 * k)), rgba('#fffdf0', 0.9 * Math.sin(Math.PI * u)));
    }
    ctx.restore();
  }
  for (let i = beads - 1; i >= 0; i--) {
    if (skip(i)) continue;
    const [x, y, k] = onRiemannString(S, RIEMANN_ZEROS[i]);
    const there = drawn >= 1 ? 1 : clamp((drawn - (1 - k / low[2])) * 8);
    if (there > 0) riemannBead(ctx, x, y, S.size * k * there * (1 + 0.04 * lit(i) * sway(t, i * 1.3, 1.7)), lit(i));
  }
}
/**
 * The Riemann star at the end of the string: a small body with four long and four short rays. r = its radius,
 * on 0…1 = lit, flare 0…1 = the moment it lights up (rays shoot out, a ring runs away). The light it throws belongs to the scene
 */
export function riemannStar(ctx, x, y, r, t, { on = 1, flare = 0, a = 1 } = {}) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  const big = 1 + 1.5 * flare;
  shine(ctx, x, y, r * 34 * big, '#5f7fe6', 0.55 * on);
  shine(ctx, x, y, r * 15 * big, '#ffc865', 0.85 * on);
  shine(ctx, x, y, r * 6 * big, '#fff3cc', 0.6 + 0.4 * on, { core: 0.1 });
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const turn = 0.05 * sway(t, 2, 0.6);
  for (let i = 0; i < 8; i++) {
    const g = (i * Math.PI) / 4 + turn;
    const long = r * (i % 2 ? 6 : i % 4 ? 13 : 17) * (0.25 + 0.75 * on) * big * (1 + 0.07 * sway(t, i * 2, 3));
    const wide = r * (i % 2 ? 0.26 : 0.42);
    const [c, s] = [Math.cos(g), Math.sin(g)];
    fill(ctx, poly([[x + c * long, y + s * long], [x - s * wide, y + c * wide], [x + s * wide, y - c * wide]]), gradR(ctx, x, y, long, [0, rgba('#fff8e0', 0.95)], [0.4, rgba('#ffe9b4', 0.5)], [1, rgba('#ffd98a', 0)]));
  }
  ctx.restore();
  if (flare > 0 && flare < 1) wire(ctx, circ(x, y, r * (4 + 30 * E.outC(1 - flare))), '#fff3cc', r * 0.7 * flare, 0.8 * flare);
  fill(ctx, circ(x, y, r * (0.8 + 0.2 * on)), '#fffef6');
  ctx.restore();
}

// =====================================================================================================================
// THE TOWER OF BOOKS (2.15 – 2.18): a round library in metres. The candle of 1859 burns on its ground, the dashed line goes up through it
// =====================================================================================================================
export const TOWER = { r: 5, inner: 4.3, floor: 3, rows: 6, row: 0.42, parts: 48 };
/** The dashed line leaves the desk here and goes straight up */
export const ROPE = { x: 0.247, z: 0.309, desk: 0.75 };
const BOOKS = ['#1b2460', '#251f5e', '#172b68', '#2d2158', '#1e3474'];
const bookTones = BOOKS.map((base) => {
  const stops = [[0, base], [0.13, '#41306c'], [0.34, '#8d5460'], [0.62, '#d5954f'], [0.85, '#f6c878'], [1, '#ffeebf']];
  return Array.from({ length: 33 }, (_, n) => {
    const v = n / 32;
    let k = 1;
    while (k < stops.length - 1 && v > stops[k][0]) k++;
    return mixc(stops[k - 1][1], stops[k][1], clamp((v - stops[k - 1][0]) / (stops[k][0] - stops[k - 1][0])));
  });
});
const towerTone = (v, base = 0) => bookTones[base][Math.round(clamp(v) * 32)];
const RING = Array.from({ length: TOWER.parts + 1 }, (_, i) => [Math.sin((i / TOWER.parts) * TAU), Math.cos((i / TOWER.parts) * TAU)]);
/** Outlines of the same colour are collected and painted in one go */
function pile() {
  const heap = new Map();
  return {
    add(col, points) {
      if (points.length < 3) return;
      if (!heap.has(col)) heap.set(col, []);
      heap.get(col).push(points);
    },
    paint(ctx) {
      for (const [col, all] of heap) {
        ctx.beginPath();
        for (const points of all) poly(points)(ctx);
        ctx.fillStyle = col;
        ctx.fill();
      }
      heap.clear();
    },
  };
}
/**
 * Shelves, galleries and ground of the tower, from far to near. light(y) → 0…1 = how much of the candle arrives at the wall at this height ·
 * under(y) = the same for everything that looks down · floors = from which to which floor there are shelves
 */
export function tower(ctx, C, { light, under = light, floors = [0, 10], ground = 1 } = {}) {
  const heap = pile();
  const eyeY = C.at[1];
  const inside = (points) => points.some((p) => p[0] > -30 && p[0] < W + 30) && points.some((p) => p[1] > -30 && p[1] < H + 30);
  const quad = (a, b, c, d) => {
    const points = [C.p(...a), C.p(...b), C.p(...c), C.p(...d)];
    if (points.every((p) => p[3] > C.closest)) return points;
    return points.some((p) => p[3] > C.closest) ? C.face([a, b, c, d]) : [];
  };
  const wallPart = (floor) => {
    const base = floor * TOWER.floor;
    for (let j = 0; j < TOWER.parts; j++) {
      const [[s0, c0], [s1, c1]] = [RING[j], RING[j + 1]];
      const whole = quad([s0 * TOWER.r, base, c0 * TOWER.r], [s1 * TOWER.r, base, c1 * TOWER.r], [s1 * TOWER.r, base + TOWER.floor, c1 * TOWER.r], [s0 * TOWER.r, base + TOWER.floor, c0 * TOWER.r]);
      if (whole.length < 3 || !inside(whole)) continue;
      heap.add(towerTone(light(base + 1.5) * 0.3, 0), whole);
      const wide = Math.hypot(whole[0][0] - whole[1][0], whole[0][1] - whole[1][1]);
      const many = wide > 52 ? 8 : wide > 20 ? 3 : 1;
      for (let row = 0; row < TOWER.rows; row++) {
        const y0 = base + 0.2 + row * TOWER.row;
        const v = light(y0 + 0.2);
        for (let n = 0; n < many; n++) {
          const [k1, k2] = [h2(j * 8 + n, floor * 7 + row, 5), h2(j * 8 + n, floor * 7 + row, 6)];
          if (many === 8 && k2 > 0.93) continue;
          const [u0, u1] = [(n + 0.04) / many, (n + 0.96) / many];
          const at = (u, y) => [lerp(s0, s1, u) * TOWER.r, y, lerp(c0, c1, u) * TOWER.r];
          const high = TOWER.row * (0.68 + 0.2 * k1);
          const points = quad(at(u0, y0), at(u1, y0), at(u1, y0 + high), at(u0, y0 + high));
          if (points.length < 3) continue;
          heap.add(towerTone(v * (0.62 + 0.55 * k2), Math.floor(k1 * 4.99)), points);
        }
      }
    }
    heap.paint(ctx);
  };
  const gallery = (floor) => {
    const y = floor * TOWER.floor;
    const [low, high] = [y - 0.16, y + 0.04];
    const below = eyeY > high;
    const [sheet, edge] = [[], []];
    for (let j = 0; j < TOWER.parts; j++) {
      const [[s0, c0], [s1, c1]] = [RING[j], RING[j + 1]];
      const level = below ? high : low;
      if (eyeY > high || eyeY < low) sheet.push(quad([s0 * TOWER.inner, level, c0 * TOWER.inner], [s1 * TOWER.inner, level, c1 * TOWER.inner], [s1 * TOWER.r, level, c1 * TOWER.r], [s0 * TOWER.r, level, c0 * TOWER.r]));
      edge.push(quad([s0 * TOWER.inner, low, c0 * TOWER.inner], [s1 * TOWER.inner, low, c1 * TOWER.inner], [s1 * TOWER.inner, high, c1 * TOWER.inner], [s0 * TOWER.inner, high, c0 * TOWER.inner]));
    }
    const seen = (all) => all.filter((points) => points.length > 2 && inside(points));
    for (const points of seen(sheet)) heap.add(below ? towerTone(light(y) * 0.12, 1) : towerTone(under(y) * 0.95, 1), points);
    heap.paint(ctx);
    for (const points of seen(edge)) heap.add(towerTone(under(y) * 1.25 + 0.03, 1), points);
    heap.paint(ctx);
    // the rail: a thin ring and its bars
    const rail = [];
    const bars = [];
    for (let j = 0; j < TOWER.parts; j++) {
      const [[s0, c0], [s1, c1]] = [RING[j], RING[j + 1]];
      const [a, b, foot] = [C.p(s0 * TOWER.inner, y + 0.9, c0 * TOWER.inner), C.p(s1 * TOWER.inner, y + 0.9, c1 * TOWER.inner), C.p(s0 * TOWER.inner, high, c0 * TOWER.inner)];
      if (a[3] < C.closest * 2 || b[3] < C.closest * 2 || foot[3] < C.closest * 2 || !inside([a, b, foot])) continue;
      rail.push([a, b]);
      if (a[2] > 30) bars.push([a, foot]);
    }
    const k = rail.length ? rail.reduce((sum, [a]) => sum + a[2], 0) / rail.length : 0;
    for (const [list, thick] of [[bars, 0.018], [rail, 0.05]]) {
      if (!list.length) continue;
      ctx.beginPath();
      for (const [a, b] of list) {
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
      }
      ctx.strokeStyle = towerTone(under(y) * 0.9 + 0.05, 1);
      ctx.lineWidth = Math.max(0.8, thick * k);
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  };
  if (ground > 0 && eyeY > 0) {
    const points = C.face(RING.slice(0, -1).map(([s, c]) => [s * TOWER.r, 0, c * TOWER.r]));
    if (points.length > 2) fill(ctx, poly(points), towerTone(light(0) * 0.22, 3));
  }
  const own = Math.floor(eyeY / TOWER.floor);
  for (let floor = floors[0]; floor < Math.min(own, floors[1]); floor++) {
    if (floor > 0) gallery(floor);
    wallPart(floor);
  }
  if (own > 0 && own <= floors[1]) gallery(own);
  for (let floor = floors[1] - 1; floor > own; floor--) {
    wallPart(floor);
    gallery(floor);
  }
  if (own >= floors[0] && own < floors[1]) wallPart(own);
}
/** The dashed line in space, from height y0 to y1. It is a line of light: amber, brighter near the lens */
export function dashedRope(ctx, C, y0, y1, { a = 1 } = {}) {
  const [dash, gap] = [0.3, 0.17];
  const near = [];
  const from = Math.floor(y0 / (dash + gap)) * (dash + gap);
  for (let y = from; y < y1; y += dash + gap) {
    const ends = [[Math.max(y0, y), 1], [Math.min(y1, y + dash), 1]].map(([v]) => C.p(ROPE.x, v, ROPE.z));
    if (Math.min(y1, y + dash) <= Math.max(y0, y) || ends.some((p) => p[3] < C.closest * 2)) continue;
    const [p, q] = ends;
    if (Math.max(p[0], q[0]) < -200 || Math.min(p[0], q[0]) > W + 200 || Math.max(p[1], q[1]) < -200 || Math.min(p[1], q[1]) > H + 200) continue;
    near.push([p, q]);
  }
  const strip = (p, q, r) => {
    const long = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    const [nx, ny] = [-(q[1] - p[1]) / long, (q[0] - p[0]) / long];
    const [a1, b1] = [Math.max(0.7, r * p[2]), Math.max(0.7, r * q[2])];
    return [[p[0] + nx * a1, p[1] + ny * a1], [q[0] + nx * b1, q[1] + ny * b1], [q[0] - nx * b1, q[1] - ny * b1], [p[0] - nx * a1, p[1] - ny * a1]];
  };
  ctx.save();
  ctx.globalAlpha *= a;
  for (const [r, col] of [[0.075, rgba('#ff9a2e', 0.14)], [0.045, rgba('#ffab3e', 0.24)], [0.021, '#ffcf7c'], [0.01, '#fff4d2']]) {
    ctx.beginPath();
    for (const [p, q] of near) poly(strip(p, q, r))(ctx);
    ctx.fillStyle = col;
    ctx.fill();
  }
  ctx.restore();
}

/** Clothes and hair of the people on the line */
export const CLIMBERS = {
  steel: { fill: '#2f4a94', lit: '#ffbe78', shade: '#121b52' }, mauve: { fill: '#6a4a8e', lit: '#ffc890', shade: '#2a1c50' }, sand: { fill: '#8d6a56', lit: '#ffdc9c', shade: '#3a2648' },
  wine: { fill: '#7a3c5e', lit: '#ffb87e', shade: '#2f1640' }, moss: { fill: '#3d6a72', lit: '#ffd592', shade: '#16304c' },
};
const TROUSERS = { fill: '#1f2558', lit: '#d08e62', shade: '#0b0f34' };
const SHOE = { fill: '#2b1f3e', lit: '#f0a566', shade: '#0d0a22' };
const CLIMBSKIN = { fill: '#a9705c', lit: '#ffd9a4', shade: '#4e2f4a' };
const CLIMBHAIR = { fill: '#1c1636', lit: '#d18a58', shade: '#070618' };
/**
 * Somebody who hangs on the dashed line, built of round limbs in space, so he can be seen from above, from the side and from below.
 * y = height of the hips, turn = on which side of the line (radians), pull 0…1 = the upper hand reaches for more, slip 0…1 = legs swing loose, from = place of the light on the screen
 */
export function climber3(ctx, C, { y, turn = 0, pull = 0, slip = 0, sway: s = 0, coat = 'steel', hair = 'short', from = [960, 1400] }) {
  const [ct, st] = [Math.cos(turn), Math.sin(turn)];
  const P3 = (out, side, up) => C.p(ROPE.x + out * ct - side * st, y + up, ROPE.z + out * st + side * ct);
  const J = {
    handA: P3(0.02, 0.03, 0.86 + 0.24 * pull), handB: P3(0.03, -0.03, 0.72 - 0.05 * pull),
    elbowA: P3(0.27 - 0.1 * pull, 0.28 - 0.08 * pull, 0.62 + 0.18 * pull), elbowB: P3(0.3, -0.3, 0.46),
    armA: P3(0.27, 0.2, 0.47), armB: P3(0.27, -0.2, 0.45), neck: P3(0.24, 0, 0.55),
    hipA: P3(0.27 + 0.05 * slip, 0.1, 0), hipB: P3(0.27 + 0.05 * slip, -0.1, 0),
    kneeA: P3(0.2 + 0.24 * slip, 0.2 + 0.05 * s, -0.32 - 0.1 * slip), kneeB: P3(0.17 + 0.3 * slip, -0.2 + 0.08 * s, -0.26 - 0.16 * slip),
    footA: P3(0.03 + 0.34 * slip, 0.06 + 0.12 * s, -0.68 - 0.14 * slip), footB: P3(0.03 + 0.42 * slip, -0.06 + 0.16 * s, -0.6 - 0.2 * slip),
    skull: P3(0.2, 0, 0.72), hairs: P3(0.245, 0, 0.752), knot: P3(0.36, 0, 0.79),
  };
  const all = Object.values(J);
  if (all.some((p) => p[3] < C.closest * 1.6)) return;
  if (all.every((p) => p[0] < -60) || all.every((p) => p[0] > W + 60) || all.every((p) => p[1] < -60) || all.every((p) => p[1] > H + 60)) return;
  const k = J.neck[2];
  const m = CLIMBERS[coat];
  const parts = [];
  const add = (joints, radii, stuff, edge = 0.03) => parts.push({ away: joints.reduce((sum, p) => sum + p[3], 0) / joints.length, draw: () => {
    const shape = joints.length > 1 ? limb(joints.map((p) => [p[0], p[1]]), joints.map((p, i) => radii[i] * p[2]), { capA: 1, capB: 1 }) : circ(joints[0][0], joints[0][1], radii[0] * joints[0][2]);
    if (k < 40) fill(ctx, shape, mixc(stuff.fill, stuff.lit, 0.25));
    else solid(ctx, shape, { fill: stuff.fill, light: [from[0], from[1], 'p'], lit: stuff.lit, litW: edge * 2.6 * k, shade: stuff.shade, shadeW: edge * 2.2 * k, rim: '#ffd694', rimW: Math.max(1, 0.008 * k), rimA: 0.9 });
  } });
  add([J.footA], [0.062], SHOE);
  add([J.footB], [0.062], SHOE);
  add([J.kneeA, J.footA], [0.062, 0.045], TROUSERS);
  add([J.kneeB, J.footB], [0.062, 0.045], TROUSERS);
  add([J.hipA, J.kneeA], [0.092, 0.066], TROUSERS);
  add([J.hipB, J.kneeB], [0.092, 0.066], TROUSERS);
  // the trunk: a sheet between shoulders and hips, round at its corners
  parts.push({ away: (J.neck[3] + J.hipA[3]) / 2, draw: () => {
    const around = [[J.armA, 0.075], [J.armB, 0.075], [J.hipA, 0.1], [J.hipB, 0.1], [J.neck, 0.08]].flatMap(([p, r]) => circlePoints(p[0], p[1], r * p[2], 14));
    const shape = poly(hull(around));
    if (k < 40) fill(ctx, shape, mixc(m.fill, m.lit, 0.2));
    else solid(ctx, shape, { fill: m.fill, light: [from[0], from[1], 'p'], lit: m.lit, litW: 0.12 * k, shade: m.shade, shadeW: 0.16 * k, rim: '#ffd694', rimW: Math.max(1, 0.008 * k), rimA: 0.9 });
  } });
  add([J.armA, J.elbowA, J.handA], [0.066, 0.055, 0.042], m);
  add([J.armB, J.elbowB, J.handB], [0.066, 0.055, 0.042], m);
  add([J.handA], [0.052], CLIMBSKIN, 0.02);
  add([J.handB], [0.052], CLIMBSKIN, 0.02);
  add([J.skull], [0.105], CLIMBSKIN);
  add([J.hairs], [0.122], CLIMBHAIR);
  if (hair === 'bun') add([J.knot], [0.06], CLIMBHAIR);
  parts.sort((one, two) => two.away - one.away).forEach((part) => part.draw());
}
const circlePoints = (x, y, r, n) => Array.from({ length: n }, (_, i) => [x + r * Math.cos((i / n) * TAU), y + r * Math.sin((i / n) * TAU)]);

// ---------- the prize at the end of the line: a sheet of paper as wide as a man is tall ----------
export const PRIZE = { w: 1.9, h: 0.86, y: 24, px: 1000 };
const prizePicture = (back) => memo(`2.17 prize ${back}`, () => {
  const [w, h] = [PRIZE.w * PRIZE.px, PRIZE.h * PRIZE.px];
  const [pic, own] = canvas(w, h);
  own.fillStyle = grad(own, 0, 0, w, h, '#f7ebc8', [0.6, '#efdcae'], [1, '#e2c68d']);
  own.fillRect(0, 0, w, h);
  K.fibreFill(own, rrect(0, 0, w, h), 0.8);
  if (!back) {
    wire(own, rrect(44, 44, w - 88, h - 88, 14), '#a7743a', 9, 0.9);
    wire(own, rrect(66, 66, w - 132, h - 132, 9), '#a7743a', 3.5, 0.75);
    type(own, 'CLAY PRIZE', 140, 226, { size: 118, font: 'sans', weight: 600, track: 0.12, col: '#6b4326' });
    type(own, '$1,000,000', w / 2, 640, { size: 420, col: '#4a2c1c', align: 'center' });
  }
  return freeze(pic);
});
/**
 * The sheet in space. turn 0…1 = half a turn on its thread, the back is empty · light(v) = brightness from the lower edge (0) to the upper one (1) · lean = tilt in its own plane ·
 * over(ctx, at) paints on it, at(u, v) = place on the sheet, u and v 0…1 from the upper left corner
 */
export function prizeSheet(ctx, C, { x = ROPE.x, y = PRIZE.y, z = ROPE.z, turn = 0, lean = 0, thread = 0.52, shade = null, over = null, lit = 0 }) {
  const angle = Math.PI * turn;
  const [ca, sa] = [Math.cos(angle), Math.sin(angle)];
  const back = ca < 0;
  const [cl, sl] = [Math.cos(lean), Math.sin(lean)];
  const nail = [x, y + PRIZE.h / 2 + thread, z];
  const put = (a, b) => {
    // hanging from the nail: first lean in the plane, then turn round the thread
    const [px, py] = [a * cl - (b - PRIZE.h / 2 - thread) * -sl, a * -sl + (b - PRIZE.h / 2 - thread) * cl];
    return C.p(nail[0] + px * ca, nail[1] + py, nail[2] - px * sa);
  };
  const at = (u, v) => put((back ? -1 : 1) * (u - 0.5) * PRIZE.w, (0.5 - v) * PRIZE.h);
  const outline = [at(0, 0), at(1, 0), at(1, 1), at(0, 1)];
  const k = outline[0][2];
  const top = C.p(...nail);
  for (const side of [-0.32, 0.32]) line(ctx, [top, put(side * PRIZE.w, PRIZE.h / 2)], '#d9a45c', Math.max(1.5, 0.006 * k));
  solid(ctx, circ(top[0], top[1], 0.018 * k), { fill: '#ffce78', lit: '#fff6d8', litW: 0.012 * k, light: [-0.5, -0.8] });
  const shape = poly(outline);
  drop(ctx, shape, 0.02 * k, 0.035 * k, '#050820', 0.5);
  const flatOn = Math.abs(ca);
  fill(ctx, shape, flatOn > 0.03 ? '#ead5a4' : '#b99a66');
  clipTo(ctx, shape, () => {
    if (flatOn > 0.999) bent(ctx, prizePicture(back), (v) => ({ a: at(0, v), b: at(1, v) }), 60);
    else if (flatOn > 0.03) bent(ctx, prizePicture(back), (u) => ({ a: at(u, 0), b: at(u, 1) }), 120, { vertical: true });
    if (flatOn < 0.98) {
      ctx.save();
      ctx.globalAlpha *= 0.5 * (1 - flatOn);
      ctx.fillStyle = '#5a3f4e';
      ctx.fillRect(-200, -200, W + 400, H + 400);
      ctx.restore();
    }
    shade?.(at, k);
    over?.(at, k);
  });
  wire(ctx, shape, '#fffbe6', Math.max(1.2, 0.003 * k), 0.7);
  return { at, outline, k, back, nail: top };
}

// =====================================================================================================================
// THE WALL OF LINES IN SPACE (2.19 – 2.21): the same wall as codeWall, but one can walk along it. It stands in the plane z = 0, the ground is y = 0
// =====================================================================================================================
/** unit = parts of codeWall in one metre, foot = where the ground lies in them, middle = what stands at x = 0. You are 1.75 m tall in both */
export const LINES = { unit: 958.5, foot: 295 / 0.062, middle: 900, column: 2000 / 958.5, row: 100 / 958.5, top: 30 };
const LINETONES = [['#d3f6ff', '#fff6cf'], ['#6fd2f5', '#ffcf6e'], ['#3f9fd8', '#e8a03c']];
/** What stands in the wall at the place (x, y): column and row */
export const placeInWall = (x, y) => ({ c: Math.floor((x * LINES.unit + LINES.middle) / 2000), i: Math.floor((LINES.foot - y * LINES.unit) / 100) });
/** The words of one line as outlines in space, moved up by lift and towards us by out */
export const wordsAt = (C, c, i, { lift = 0, out = 0, thick = 1 } = {}) => (LINE(c, i) ?? []).map(([x, long]) => {
  const X = (v) => (c * 2000 + v - LINES.middle) / LINES.unit;
  const middle = (LINES.foot - i * 100 - 50) / LINES.unit + lift;
  const half = (17 / LINES.unit) * thick;
  return [C.p(X(x), middle - half, -out), C.p(X(x + long), middle - half, -out), C.p(X(x + long), middle + half, -out), C.p(X(x), middle + half, -out)];
});
/** gold(x) 0…1 = how far the lines at this place are checked · room(x, y) 0…1 = how far they step back for type · skip(c, i) · a = strength */
export function linesInSpace(ctx, C, { gold = () => 0, room = null, a = 1, from = -40, to = 260, skip = null, high = LINES.top } = {}) {
  if (a <= 0) return;
  const heap = new Map();
  const { unit, foot, middle } = LINES;
  const [c0, c1] = [Math.floor((from * unit + middle) / 2000), Math.ceil((to * unit + middle) / 2000)];
  for (let c = c0; c <= c1; c++) {
    const X = (x) => (c * 2000 + x - middle) / unit;
    const level = Math.min(high, Math.max(0, C.at[1]));
    const ends = [C.p(X(0), level, 0), C.p(X(2000), level, 0)];
    if (ends[0][3] < C.closest && ends[1][3] < C.closest) continue;
    if (ends[0][3] > C.closest && ends[1][3] > C.closest && Math.abs(C.q.phi) < 30 && (ends.every((p) => p[0] < -260) || ends.every((p) => p[0] > W + 260))) continue;
    const pitch = Math.max(ends[0][3] > C.closest ? ends[0][2] : 0, ends[1][3] > C.closest ? ends[1][2] : 0) * LINES.row;
    const every = pitch > 3 ? 1 : pitch > 1.5 ? 2 : pitch > 0.75 ? 4 : pitch > 0.36 ? 8 : 16;
    const g = Math.round(clamp(gold(X(900))) * 8);
    const lowest = Math.floor(foot / 100) - 1;
    for (let i = lowest - (lowest % every); (foot - i * 100) / unit < high; i -= every) {
      const y1 = (foot - i * 100 - 33) / unit;
      const y0 = y1 - (34 * every ** 0.86) / unit;
      const [low, far] = [C.p(X(0), y0, 0), C.p(X(2000), y0, 0)];
      if (low[3] > C.closest && far[3] > C.closest && ((low[1] < -20 && far[1] < -20) || (low[1] > H + 20 && far[1] > H + 20))) continue;
      if (skip?.(c, i)) continue;
      const words = LINE(c, i);
      if (!words) continue;
      for (const [x, long, k] of words) {
        const step = room ? Math.round(clamp(room(X(x + long / 2), y0)) * 4) : 0;
        if (step >= 4) continue;
        const p = [C.p(X(x), y0, 0), C.p(X(x + long), y0, 0), C.p(X(x + long), y1, 0), C.p(X(x), y1, 0)];
        if (p.some((one) => one[3] < C.closest) || Math.max(p[0][0], p[1][0]) < -30 || Math.min(p[0][0], p[1][0]) > W + 30) continue;
        const key = (((k < 0.3 ? 0 : k < 0.72 ? 1 : 2) * 16 + g) * 8) + step;
        if (!heap.has(key)) heap.set(key, []);
        heap.get(key).push(p);
      }
    }
  }
  ctx.save();
  const strength = ctx.globalAlpha * a;
  for (const [key, all] of heap) {
    const [kind, g, step] = [key >> 7, ((key >> 3) & 15) / 8, (key & 7) / 4];
    ctx.globalAlpha = strength * [0.95, 0.85, 0.72][kind] * (1 - step);
    ctx.fillStyle = mixc(LINETONES[kind][0], LINETONES[kind][1], g);
    ctx.beginPath();
    for (const p of all) bar(ctx, p);
    ctx.fill();
  }
  ctx.restore();
}
/** A word of light: a bar with round ends if it is large enough, p = lower left, lower right, upper right, upper left */
export function bar(ctx, p) {
  const [r0, r1] = [(p[0][1] - p[3][1]) / 2, (p[1][1] - p[2][1]) / 2];
  if (Math.max(r0, r1) < 2.2) {
    ctx.moveTo(p[0][0], p[0][1]);
    for (let i = 1; i < 4; i++) ctx.lineTo(p[i][0], p[i][1]);
    ctx.closePath();
    return;
  }
  const [m0, m1] = [(p[0][1] + p[3][1]) / 2, (p[1][1] + p[2][1]) / 2];
  const side = p[1][0] > p[0][0] ? 1 : -1;
  const thin = Math.min(1, Math.abs(p[1][0] - p[0][0]) / (r0 + r1 + 0.01));   // seen from the side the round ends are flat
  ctx.moveTo(p[0][0] + side * r0 * thin, p[0][1]);
  ctx.lineTo(p[1][0] - side * r1 * thin, p[1][1]);
  ctx.quadraticCurveTo(p[1][0], p[1][1], p[1][0], m1);
  ctx.quadraticCurveTo(p[1][0], p[2][1], p[1][0] - side * r1 * thin, p[2][1]);
  ctx.lineTo(p[3][0] + side * r0 * thin, p[3][1]);
  ctx.quadraticCurveTo(p[0][0], p[3][1], p[0][0], m0);
  ctx.quadraticCurveTo(p[0][0], p[0][1], p[0][0] + side * r0 * thin, p[0][1]);
  ctx.closePath();
}

/**
 * Day and night on the ground: bright and dark bands across the way along the wall. at = dawn of day 0, day / night = their length in metres,
 * shown(n) 0…1 = how far day n has rolled out from the foot of the wall, wide = how far the bands reach
 */
export function dayBands(ctx, C, { at = 0, day = 1, night = 1, first = -8, last = 260, shown = () => 1, nights = shown, wide = 60, haze = '#6a4c86', a = 1 } = {}) {
  if (a <= 0) return;
  const step = day + night;
  ctx.save();
  ctx.globalAlpha *= a;
  const near = [];
  const band = (x0, x1, u) => C.face([[x0, 0, 0], [x1, 0, 0], [x1, 0, -wide * u], [x0, 0, -wide * u]]);
  const tall = (points) => Math.max(...points.map((p) => p[1])) - Math.min(...points.map((p) => p[1]));
  for (let n = last; n >= first; n--) {
    const [u, v] = [shown(n), nights(n)];
    if (u <= 0 && v <= 0) continue;
    const x = at + n * step;
    const both = band(x, x + step, Math.max(u, v));
    if (both.length < 3 || both.every((p) => p[1] > H + 10) || both.every((p) => p[0] < -10) || both.every((p) => p[0] > W + 10)) continue;
    const far = Math.max(0.1, C.p(x, 0, -2)[3]);
    const air = seg(far, 24, 190);
    const [gold, blue] = [mixc('#f4b64c', haze, air * 0.85), mixc('#1a2878', haze, air * 0.7)];
    const size = tall(both);
    if (size < 1.6) {
      fill(ctx, poly(both), mixc(gold, blue, 0.45));
      continue;
    }
    const dark = v > 0 && night > 0.05 ? band(x + day - 0.01, x + step, v) : [];
    if (dark.length > 2) fill(ctx, poly(dark), blue);
    const sunny = band(x, x + day, u);
    if (u > 0 && sunny.length > 2) {
      fill(ctx, poly(sunny), gold);
      if (far < 26) near.push(sunny);
    }
  }
  if (near.length) {
    ctx.save();
    ctx.beginPath();
    for (const points of near) poly(points)(ctx);
    ctx.clip();
    // the day is brightest at the foot of the wall and gets warmer away from it
    const [one, two] = [C.p(C.at[0] + 9, 0, -0.5), C.p(C.at[0] + 9, 0, -16)];
    const [p, q] = C.at[1] > 0 && one[3] > C.closest && two[3] > C.closest ? [one, two] : [[960, 560], [960, 1080]];
    speck(ctx, p[0], p[1], q[0], q[1], '#fff3c8', 0.95, { soft: 0.3, grain: 0.65 });
    speck(ctx, q[0] + (q[0] - p[0]) * 0.3, q[1] + (q[1] - p[1]) * 0.3, p[0], p[1], '#c8743c', 0.5, { soft: 0.2, grain: 0.7 });
    ctx.restore();
  }
  ctx.restore();
}
/** Sun and crescent lie as inlays in the bands, stars beside the crescent: which is day and which is night */
export function bandSigns(ctx, C, { at = 0, day = 1, night = 1, first = 0, last = 14, z = -2.6, r = 0.42, shown = () => 1, nights = shown } = {}) {
  const arc = (x, radius, from, to, n = 24) => Array.from({ length: n + 1 }, (_, i) => {
    const g = lerp(from, to, i / n);
    return [x + radius * Math.cos(g), 0, z + radius * Math.sin(g)];
  });
  for (let n = last; n >= first; n--) {
    const x = at + n * (day + night);
    const k = C.p(x, 0, z)[2];
    if (k < 9) continue;
    const sun = shown(n) > 0.9 ? C.face(arc(x + day / 2, r, 0, TAU)) : [];
    if (sun.length > 2) {
      fill(ctx, poly(sun), '#fffbe2');
      if (k > 40) for (let i = 0; i < 12; i++) {
        const g = (i / 12) * TAU;
        const [a, b] = [1.28, 1.62].map((m) => C.p(x + day / 2 + r * m * Math.cos(g), 0, z + r * m * Math.sin(g)));
        if (a[3] > C.closest && b[3] > C.closest) line(ctx, [a, b], '#fffbe2', Math.max(1, r * 0.1 * k * 0.6), { a: 0.9 });
      }
    }
    if (nights(n) < 0.9 || night < 2 * r) continue;
    const middle = x + day + night / 2;
    const crescent = C.face([...arc(middle, r, Math.PI * 0.35, Math.PI * 1.65), ...arc(middle + r * 0.42, r * 0.8, Math.PI * 1.6, Math.PI * 0.4)]);
    if (crescent.length > 2) fill(ctx, poly(crescent), '#dfe7ff');
  }
}
/** The light that the days throw up on the foot of the wall: soft and round close by, plain further away */
export function dayOnWall(ctx, C, { at = 0, day = 1, night = 1, first = -4, last = 40, shown = () => 1, high = 4, a = 1 } = {}) {
  const wall = C.face([[C.at[0] - 60, 0, 0], [C.at[0] + 900, 0, 0], [C.at[0] + 900, LINES.top, 0], [C.at[0] - 60, LINES.top, 0]]);
  if (wall.length < 3) return;
  clipTo(ctx, poly(wall), () => {
    for (let n = last; n >= first; n--) {
      const u = shown(n) * a;
      if (u <= 0) continue;
      const x = at + (n + 0) * (day + night) + day / 2;
      const [low, side, up] = [C.p(x, 0, 0), C.p(x + 0.5, 0, 0), C.p(x, 1, 0)];
      if (low[3] < C.closest * 2 || low[1] - up[1] < 4 || low[0] < -1400 || low[0] > W + 1400) continue;
      ctx.save();
      ctx.transform((side[0] - low[0]) * day * 1.5, (side[1] - low[1]) * day * 1.5, (up[0] - low[0]) * high, (up[1] - low[1]) * high, low[0], low[1]);
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = gradR(ctx, 0, 0, 1, [0, rgba('#ffb24a', 0.85 * u)], [0.3, rgba('#f08a3a', 0.5 * u)], [0.62, rgba('#a8408a', 0.24 * u)], [1, rgba('#5a2a9a', 0)]);
      ctx.fillRect(-1, 0, 2, 1);
      ctx.restore();
    }
  });
}

// =====================================================================================================================
// THE SLEEPING TOWN (2.22): in metres, the square lies in front of it, its streets all run towards the place of the new star. x is counted from the middle of the square
// =====================================================================================================================
/** front = where the first row stands · star = place the streets run to · ridge = the roof you stand on */
export const TOWN = { front: 92, star: [-52, 700], you: { x: 17.5, high: 17.4 } };
const LANES = [-50, -4.2, 33.5, 72];                            // streets through the first row, by their middle
const laneAt = (lane, z) => lane + ((TOWN.star[0] - lane) * (z - TOWN.front)) / (TOWN.star[1] - TOWN.front);
const TOWNROWS = (() => {
  const r = prng(2222);
  const rows = [];
  for (let n = 0; n < 13; n++) {
    const z = TOWN.front + n * 17 + (n > 5 ? (n - 5) * 9 : 0);
    const half = 0.98 * z + 14;
    const lanes = LANES.map((lane) => laneAt(lane, z));
    const houses = [];
    const edges = [-half - 20, ...lanes, half + 20];
    for (let e = 0; e < edges.length - 1; e++) {
      const wide = n === 0 ? 3.4 : 2.6;
      let x = edges[e] + (e ? wide : 0);
      const end = edges[e + 1] - (e < edges.length - 2 ? wide : 0);
      while (end - x > 6) {
        let w = 9.4 + 4.6 * r();
        if (end - x - w < 8) w = end - x > 17 ? (end - x) / 2 : end - x;
        const kind = r() < 0.62 ? 'gable' : r() < 0.55 ? 'eaves' : 'steps';
        houses.push({ x0: x, x1: x + w - 0.25, z: z + 1.4 * r(), d: 11 + 2 * r(), wall: 8.4 + 4.2 * r(), roof: kind === 'eaves' ? 5.4 + 1.6 * r() : 5.6 + 2.8 * r(), kind, cols: w > 12 ? 4 : 3, floors: 2 + (r() > 0.45 ? 1 : 0), chimney: [0.2 + 0.6 * r(), 1.8 + 1.3 * r()], tone: r(), row: n });
        x += w;
      }
    }
    rows.push(houses);
  }
  // the houses beside the street in the middle of the picture are chosen, not thrown
  const first = rows[0].filter((h) => h.x1 < -1 || h.x0 > 30.5);
  first.push(
    { x0: -0.8, x1: 10.2, z: 92, d: 12, wall: 11.2, roof: 8.2, kind: 'gable', cols: 3, floors: 3, chimney: [0.74, 2.6], tone: 0.3, row: 0 },
    { x0: 10.4, x1: 30.1, z: 92.4, d: 13, wall: 10.2, roof: 7.2, kind: 'eaves', cols: 6, floors: 2, chimney: [0.83, 2.9], tone: 0.6, row: 0, dormers: 3 },
  );
  rows[0] = first.sort((a, b) => a.x0 - b.x0);
  rows[1].push({ x0: -31, x1: -22.6, z: 107, d: 8.4, wall: 27, roof: 20, kind: 'tower', cols: 1, floors: 3, tone: 0.2, row: 1 });
  return rows;
})();
/** The outline of a house in space: front and back */
const houseBody = (h) => {
  const { x0, x1, z, d, wall, roof, kind } = h;
  const top = wall + roof;
  const middle = (x0 + x1) / 2;
  if (kind === 'eaves') return [[x0, 0, z], [x1, 0, z], [x1, wall, z], [x0, wall, z], [x0, top, z + d / 2], [x1, top, z + d / 2], [x0, wall, z + d], [x1, wall, z + d], [x0, 0, z + d], [x1, 0, z + d]];
  if (kind === 'tower') return [[x0, 0, z], [x1, 0, z], [x1, wall, z], [x0, wall, z], [middle, top, z + d / 2], [x0, wall, z + d], [x1, wall, z + d], [x0, 0, z + d], [x1, 0, z + d]];
  return [[x0, 0, z], [x1, 0, z], [x1, wall, z], [x0, wall, z], [middle, top, z], [middle, top, z + d], [x0, wall, z + d], [x1, wall, z + d], [x0, 0, z + d], [x1, 0, z + d]];
};
/** Where the shadow of a point falls on the ground when the light stands at S */
const shadeOf = ([x, y, z], [sx, sy, sz]) => {
  const stretch = y <= 0 ? 0 : sy > y + 0.3 ? Math.min(40, y / (sy - y)) : 40;
  return [x + (x - sx) * stretch, 0, z + (z - sz) * stretch];
};
const boxPoints = (x0, x1, y0, y1, z0, z1) => [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
const chimneyOf = (h) => {
  if (!h.chimney) return null;
  const [u, high] = h.chimney;
  const x = lerp(h.x0, h.x1, u);
  const ridge = h.kind === 'eaves' ? h.wall + h.roof : h.wall + h.roof * (1 - Math.abs(2 * u - 1));
  const z = h.kind === 'eaves' ? h.z + h.d / 2 : h.z + 3.4;
  return [x - 0.65, x + 0.65, ridge - 1.4, ridge + high, z - 0.5, z + 0.5];
};
/** Long shadows of the first rows on the square, as one shape. S = place of the light */
export function townShadows(ctx, C, S, col, a = 1, { you = 1 } = {}) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.beginPath();
  const cast = (points) => {
    const ground = hull(points.map((p) => shadeOf(p, S)).map(([x, , z]) => [x, z])).map(([x, z]) => [x, 0, z]);
    const shape = C.face(ground);
    if (shape.length < 3) return;
    shape.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
  };
  for (const h of TOWNROWS[0]) {
    cast(houseBody(h));
    const c = chimneyOf(h);
    if (c) cast(boxPoints(...c));
  }
  for (const h of TOWNROWS[1]) if (h.kind === 'tower') cast(houseBody(h));
  if (you > 0) {
    const { x, high } = TOWN.you;
    const z = TOWN.front + 6.9;
    const flat = (points) => cast(points.map(([u, v]) => [x + u * you, high + v * you, z]));
    flat([[-0.62, 0], [0.62, 0], [0.4, 1.45], [-0.4, 1.45]]);
    flat(Array.from({ length: 12 }, (_, i) => [0.27 * Math.cos((i / 12) * TAU), 1.72 + 0.31 * Math.sin((i / 12) * TAU)]));
  }
  ctx.fillStyle = col;
  ctx.fill('nonzero');
  ctx.restore();
}
const roofTone = (v) => (v < 0.35 ? mixc('#241f62', '#8a4f86', v / 0.35) : v < 0.68 ? mixc('#8a4f86', '#eea766', (v - 0.35) / 0.33) : mixc('#eea766', '#fff1cd', (v - 0.68) / 0.32));
/**
 * The town. S = place of the star, on(row) 0…1 = how much of its light a row has, bounce 0…1 = light that comes back from the square.
 * No window ever lights up. between(row) draws after that row
 */
export function town(ctx, C, S, { on = () => 1, bounce = 1, between = null } = {}) {
  for (let n = TOWNROWS.length - 1; n >= 0; n--) {
    const light = on(n);
    const air = seg(n, 1, 12) ** 0.8;
    for (const h of TOWNROWS[n]) house(ctx, C, h, S, light, air, bounce * light * (n === 0 ? 1 : 0.35));
    between?.(n);
  }
}
function house(ctx, C, h, S, light, air, bounce) {
  const { x0, x1, z, d, wall, roof, kind, tone } = h;
  const top = wall + roof;
  const middle = (x0 + x1) / 2;
  const base = C.p(middle, 0, z);
  if (base[3] < C.closest * 2) return;
  const k = base[2];
  const [left, right] = [C.p(x0, wall, z)[0], C.p(x1, wall, z)[0]];
  if (right < -60 || left > W + 60) return;
  const haze = mixc('#1a2166', '#9a6a94', light);
  const tint = (col) => mixc(col, haze, air * (0.35 + 0.4 * light));
  const front = tint(mixc(mixc('#0e1444', '#141a52', tone), mixc('#23246a', '#2b2468', tone), light));
  const lit = (nx, ny, nz) => {
    const [dx, dy, dz] = [S[0] - middle, S[1] * 1.4 + 60 - top, S[2] - z];
    const far = Math.hypot(dx, dy, dz);
    return clamp((nx * dx * 1.9 + ny * dy + nz * dz * 0.35) / far) * light;
  };
  const face = (points, col) => {
    const shape = C.face(points);
    if (shape.length < 3) return null;
    fill(ctx, poly(shape), col);
    return shape;
  };
  const edge = (a, b, w, col, strength = 1) => {
    const [p, q] = [C.p(...a), C.p(...b)];
    if (p[3] < C.closest || q[3] < C.closest) return;
    line(ctx, [p, q], col, Math.max(0.7, w * p[2]), { a: strength, cap: 'butt' });
  };
  const rimCol = tint('#fff3cf');
  const camX = C.at[0];
  const sideTone = tint(mixc(mixc('#0c1140', '#10164a', tone), '#1d1c5c', light));
  const lean = Math.hypot(roof, (x1 - x0) / 2);
  const box = chimneyOf(h);
  const chimney = () => {
    if (!box || k < 2.2) return;
    const [a0, a1, b0, b1, c0, c1] = box;
    face([[a0, b1, c0], [a1, b1, c0], [a1, b1, c1], [a0, b1, c1]], roofTone(0.9 * light));
    if (camX < a0) face([[a0, b0, c0], [a0, b1, c0], [a0, b1, c1], [a0, b0, c1]], roofTone(0.4 * light * (S[0] < a0 ? 1.6 : 0.6)));
    if (camX > a1) face([[a1, b0, c0], [a1, b1, c0], [a1, b1, c1], [a1, b0, c1]], roofTone(0.4 * light * (S[0] > a1 ? 1.6 : 0.6)));
    face([[a0, b0, c0], [a1, b0, c0], [a1, b1, c0], [a0, b1, c0]], front);
    if (light > 0.05) edge([a0, b1, c0], [a1, b1, c0], 0.12, rimCol, light);
  };
  if (kind === 'eaves') {
    if (camX < x0) face([[x0, 0, z], [x0, wall, z], [x0, top, z + d / 2], [x0, wall, z + d], [x0, 0, z + d]], sideTone);
    if (camX > x1) face([[x1, 0, z], [x1, wall, z], [x1, top, z + d / 2], [x1, wall, z + d], [x1, 0, z + d]], sideTone);
    chimney();
    const slope = face([[x0 - 0.3, wall - 0.3, z - 0.5], [x1 + 0.3, wall - 0.3, z - 0.5], [x1 + 0.1, top, z + d / 2], [x0 - 0.1, top, z + d / 2]], tint(mixc('#151b58', '#3a2d78', light)));
    if (slope && k > 9) tiles(ctx, C, h, light, slope);
    if (light > 0.05) {
      edge([x0 - 0.1, top, z + d / 2], [x1 + 0.1, top, z + d / 2], 0.26, rimCol, light);
      const [p, q] = [C.p(middle, top, z + d / 2), C.p(middle, wall, z)];
      if (slope && k > 5) clipTo(ctx, poly(slope), () => speck(ctx, p[0], p[1], p[0] + (q[0] - p[0]) * 0.55, p[1] + (q[1] - p[1]) * 0.55, tint('#e9a070'), 0.75 * light));
    }
  } else if (kind === 'tower') {
    if (camX < x0) face([[x0, 0, z], [x0, wall, z], [x0, wall, z + d], [x0, 0, z + d]], sideTone);
    if (camX > x1) face([[x1, 0, z], [x1, wall, z], [x1, wall, z + d], [x1, 0, z + d]], sideTone);
    const tip = [middle, top, z + d / 2];
    if (camX < x0 + 1) face([[x0 - 0.5, wall, z - 0.5], tip, [x0 - 0.5, wall, z + d + 0.5]], roofTone(lit(-0.8, 0.4, 0.2)));
    if (camX > x1 - 1) face([[x1 + 0.5, wall, z - 0.5], tip, [x1 + 0.5, wall, z + d + 0.5]], roofTone(lit(0.8, 0.4, 0.2)));
    face([[x0 - 0.5, wall, z - 0.5], [x1 + 0.5, wall, z - 0.5], tip], tint(mixc('#12184e', '#2c2670', light)));
    if (light > 0.05) {
      edge([x0 - 0.5, wall, z - 0.5], tip, 0.2, rimCol, light * 0.8);
      edge([x1 + 0.5, wall, z - 0.5], tip, 0.3, rimCol, light);
      const p = C.p(...tip);
      const u = p[2];
      line(ctx, [[p[0], p[1]], [p[0], p[1] - 3.2 * u]], rimCol, Math.max(1, 0.14 * u), { a: 0.4 + 0.6 * light });
      fill(ctx, circ(p[0], p[1] - 0.7 * u, Math.max(1.2, 0.42 * u)), rimCol);
      fill(ctx, poly([[p[0] - 1.3 * u, p[1] - 2.9 * u], [p[0] - 0.7 * u, p[1] - 2.5 * u], [p[0] + 0.9 * u, p[1] - 2.6 * u], [p[0] + 1.6 * u, p[1] - 2.1 * u], [p[0] + 0.9 * u, p[1] - 1.8 * u], [p[0] - 0.7 * u, p[1] - 1.9 * u], [p[0] - 1.3 * u, p[1] - 1.5 * u]]), rimCol);
    }
  } else {
    if (camX < x0) face([[x0, 0, z], [x0, wall, z], [x0, wall, z + d], [x0, 0, z + d]], sideTone);
    if (camX > x1) face([[x1, 0, z], [x1, wall, z], [x1, wall, z + d], [x1, 0, z + d]], sideTone);
    const [nx, ny] = [roof / lean, (x1 - x0) / 2 / lean];
    const [one, two] = [lit(-nx, ny, 0), lit(nx, ny, 0)];
    face([[x0 - 0.4, wall - 0.4, z - 0.4], [middle, top, z - 0.4], [middle, top, z + d], [x0 - 0.4, wall - 0.4, z + d]], tint(roofTone(0.12 * light + one * 1.35)));
    face([[x1 + 0.4, wall - 0.4, z - 0.4], [middle, top, z - 0.4], [middle, top, z + d], [x1 + 0.4, wall - 0.4, z + d]], tint(roofTone(0.12 * light + two * 1.35)));
    chimney();
  }
  // the front looks at us: it lies in the shadow, only the bright square shines up on it
  let shape;
  if (kind === 'eaves' || kind === 'tower') shape = [[x0, 0, z], [x1, 0, z], [x1, wall, z], [x0, wall, z]];
  else if (kind === 'steps') {
    const n = 4;
    const up = Array.from({ length: n }, (_, i) => {
      const [u, y] = [((i + 1) / n) * ((x1 - x0) / 2 - 0.7), wall + ((i + 1) / n) * (roof + 0.7)];
      return [[x1 - ((i) / n) * ((x1 - x0) / 2 - 0.7), y, z], [x1 - u, y, z]];
    }).flat();
    shape = [[x0, 0, z], [x1, 0, z], ...up, ...up.map(([x, y, zz]) => [x0 + x1 - x, y, zz]).reverse()];
  } else shape = [[x0, 0, z], [x1, 0, z], [x1, wall, z], [middle, top, z], [x0, wall, z]];
  const screen = C.face(shape);
  if (screen.length < 3) return;
  const [low, high] = [C.p(middle, 0, z)[1], C.p(middle, top, z)[1]];
  fill(ctx, poly(screen), bounce > 0.03 ? grad(ctx, 0, low, 0, high, mixc(front, '#a8606e', 0.62 * bounce), [0.4, mixc(front, '#5a3c7c', 0.5 * bounce)], [1, front]) : front);
  if (light > 0.05 && kind !== 'eaves' && kind !== 'tower') {
    // the edge of the roof is a line of light
    const outline = kind === 'steps' ? shape.slice(2, -0 || undefined).map((p) => C.p(...p)) : [[x1 + 0.4, wall - 0.4, z - 0.4], [middle, top, z - 0.4], [x0 - 0.4, wall - 0.4, z - 0.4]].map((p) => C.p(...p));
    line(ctx, outline, rimCol, Math.max(0.8, 0.24 * k), { a: light, cap: 'butt' });
  }
  if (k > 3.4 && h.row < 5) windows(ctx, C, h, front, light, bounce);
}
/** Rows of tiles on the roof that faces us */
function tiles(ctx, C, h, light, slope) {
  const { x0, x1, z, d, wall, roof, dormers } = h;
  const at = (x, v) => C.p(x, lerp(wall - 0.3, wall + roof, v), lerp(z - 0.5, z + d / 2, v));
  clipTo(ctx, poly(slope), () => {
    for (let i = 1; i < 11; i++) line(ctx, [at(x0 - 0.4, i / 11), at(x1 + 0.4, i / 11)], mixc('#1c2266', '#5a4390', light), Math.max(0.7, 0.05 * at(x0, 0)[2]), { a: 0.55 });
  });
  for (let i = 0; i < (dormers ?? 0); i++) {
    const x = lerp(x0, x1, (i + 0.5) / dormers);
    const y = wall + roof * 0.22;
    const zz = z + 0.9;
    const p = (dx, dy) => C.p(x + dx, y + dy, zz);
    fill(ctx, poly([p(-1.25, 0), p(1.25, 0), p(1.25, 1.5), p(0, 2.7), p(-1.25, 1.5)]), mixc('#141a56', '#2a2468', light));
    line(ctx, [p(1.45, 1.35), p(0, 2.75), p(-1.45, 1.35)], mixc('#2a3280', '#ffe2ae', light), Math.max(1, 0.17 * p(0, 0)[2]), { a: 0.35 + 0.65 * light, cap: 'butt' });
    pane(ctx, [p(-0.62, 0.25), p(0.62, 0.25), p(0.62, 1.45), p(-0.62, 1.45)], light);
  }
}
/** A window behind which everybody sleeps: dark glass, a pale frame, a cross */
function pane(ctx, q, light, bounce = 0) {
  fill(ctx, poly(q), mixc('#070b30', '#0b0d38', light));
  const wide = Math.abs(q[1][0] - q[0][0]);
  if (wide < 5) return;
  const w = Math.max(0.8, wide * 0.09);
  const col = mixc('#2b3580', '#8d6fa6', light);
  line(ctx, q, col, w, { close: true, a: 0.9 });
  const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (wide > 9) {
    line(ctx, [m(q[0], q[1]), m(q[3], q[2])], col, w * 0.7, { a: 0.9 });
    const u = 0.58;
    line(ctx, [[lerp(q[0][0], q[3][0], u), lerp(q[0][1], q[3][1], u)], [lerp(q[1][0], q[2][0], u), lerp(q[1][1], q[2][1], u)]], col, w * 0.7, { a: 0.9 });
  }
  if (wide > 14) line(ctx, [[q[0][0] - w * 1.6, q[0][1] + w], [q[1][0] + w * 1.6, q[1][1] + w]], mixc(col, '#ffc890', 0.5 * bounce), w * 1.7, { cap: 'butt' });
}
function windows(ctx, C, h, front, light, bounce) {
  const { x0, x1, z, wall, roof, kind, cols, floors } = h;
  const wide = x1 - x0;
  const win = kind === 'tower' ? [1.5, 3.4] : [1.3, 1.9];
  const put = (x, y) => {
    const q = [C.p(x - win[0] / 2, y, z), C.p(x + win[0] / 2, y, z), C.p(x + win[0] / 2, y + win[1], z), C.p(x - win[0] / 2, y + win[1], z)];
    if (q.some((p) => p[3] < C.closest)) return;
    pane(ctx, q, light, bounce);
  };
  const step = kind === 'tower' ? 8 : (wall - 2.2) / floors;
  for (let f = 0; f < floors; f++) for (let c = 0; c < cols; c++) {
    if (kind !== 'tower' && f === 0 && c === Math.floor(cols / 2)) {
      const x = x0 + (wide * (c + 0.5)) / cols;
      const q = [C.p(x - 0.85, 0, z), C.p(x + 0.85, 0, z), C.p(x + 0.85, 2.7, z), C.p(x - 0.85, 2.7, z)];
      if (!q.some((p) => p[3] < C.closest)) fill(ctx, poly(q), mixc('#080c34', '#160f3c', light));
      continue;
    }
    put(x0 + (wide * (c + 0.5)) / cols, (kind === 'tower' ? 3 : 1.35) + f * step);
  }
  if (kind === 'gable' || kind === 'steps') put((x0 + x1) / 2, wall + roof * 0.16);
}

// =====================================================================================================================
// YOUR HANDWRITING: the same capitals of single strokes as on your paper in stations 1 and 3 (unit = cap height, y down, base line y = 1)
// =====================================================================================================================
const straight = (...p) => ({ p });
const round = (...p) => ({ p, c: 1 });
const HAND = {
  A: [0.66, straight([0.02, 1.01], [0.34, -0.02], [0.65, 1.02]), straight([0.14, 0.67], [0.55, 0.63])], B: [0.58, straight([0.08, 0], [0.06, 1]), round([0.05, 0.03], [0.36, 0.02], [0.5, 0.2], [0.38, 0.42], [0.08, 0.47]), round([0.08, 0.47], [0.42, 0.5], [0.57, 0.73], [0.42, 0.97], [0.04, 1])],
  C: [0.62, round([0.6, 0.17], [0.42, 0.01], [0.16, 0.1], [0.03, 0.48], [0.14, 0.87], [0.4, 1.01], [0.62, 0.86])], D: [0.64, straight([0.08, 0], [0.07, 1]), round([0.03, 0.03], [0.38, 0.05], [0.62, 0.3], [0.6, 0.68], [0.36, 0.95], [0.04, 1])],
  E: [0.52, straight([0.06, 0], [0.05, 1]), straight([0.05, 0.02], [0.5, -0.01]), straight([0.06, 0.48], [0.42, 0.46]), straight([0.04, 1], [0.53, 0.98])], F: [0.5, straight([0.07, 0], [0.05, 1.03]), straight([0.05, 0.02], [0.5, -0.01]), straight([0.06, 0.49], [0.4, 0.47])],
  G: [0.68, round([0.62, 0.18], [0.44, 0.01], [0.16, 0.1], [0.03, 0.48], [0.14, 0.88], [0.42, 1.01], [0.63, 0.85], [0.64, 0.58]), straight([0.38, 0.57], [0.69, 0.56])], H: [0.62, straight([0.07, 0], [0.05, 1.02]), straight([0.56, -0.02], [0.55, 1]), straight([0.06, 0.5], [0.56, 0.47])],
  I: [0.18, straight([0.1, 0], [0.08, 1])], K: [0.58, straight([0.07, 0], [0.05, 1.02]), straight([0.54, 0], [0.07, 0.55]), straight([0.2, 0.44], [0.58, 1.02])], L: [0.48, straight([0.07, 0], [0.05, 0.99], [0.48, 0.97])],
  M: [0.8, straight([0.03, 1.02], [0.12, 0], [0.4, 0.72], [0.68, -0.01], [0.77, 1.01])], N: [0.64, straight([0.05, 1.02], [0.07, 0], [0.56, 1], [0.58, -0.02])], O: [0.68, round([0.34, 0], [0.08, 0.2], [0.04, 0.6], [0.2, 0.96], [0.46, 0.96], [0.65, 0.6], [0.58, 0.18], [0.3, 0.01])],
  P: [0.54, straight([0.07, 0], [0.05, 1.03]), round([0.05, 0.03], [0.37, 0.02], [0.53, 0.2], [0.42, 0.46], [0.07, 0.54])], R: [0.58, straight([0.07, 0], [0.05, 1.02]), round([0.05, 0.03], [0.36, 0.02], [0.52, 0.19], [0.4, 0.44], [0.07, 0.51]), straight([0.26, 0.5], [0.58, 1.02])],
  S: [0.52, round([0.49, 0.14], [0.34, 0], [0.12, 0.08], [0.07, 0.28], [0.28, 0.47], [0.47, 0.66], [0.44, 0.9], [0.22, 1.02], [0.01, 0.88])], T: [0.58, straight([0, 0.02], [0.58, -0.01]), straight([0.3, 0.01], [0.28, 1.02])], U: [0.62, round([0.06, -0.01], [0.05, 0.6], [0.16, 0.95], [0.42, 0.97], [0.56, 0.62], [0.57, -0.02])],
  W: [0.86, straight([0, 0], [0.2, 1], [0.43, 0.28], [0.64, 1], [0.86, -0.02])], Y: [0.58, straight([0, 0], [0.29, 0.5]), straight([0.58, -0.02], [0.24, 1.03])],
};
const written = (text) => memo(`s2 hand ${text}`, () => {
  const random = prng(text.length * 131 + text.charCodeAt(0) * 7 + 5);
  const strokes = [];
  let x = 0;
  for (const letter of text) {
    if (letter === ' ') {
      x += 0.5;
      continue;
    }
    const [wide, ...parts] = HAND[letter];
    const [lifts, k, leans] = [(random() - 0.5) * 0.07, 1 + (random() - 0.5) * 0.07, (random() - 0.5) * 0.05];
    for (const { p, c } of parts) {
      const points = p.map(([a, b]) => {
        const [px, py] = [a * k, (b - 1) * k];
        return [x + px - py * 0.09 - py * leans + (random() - 0.5) * 0.018, 1 + py + px * leans + lifts + (random() - 0.5) * 0.018];
      });
      strokes.push(c ? curveOpen(points, 6) : points);
    }
    x += wide * k + 0.19;
  }
  return { strokes, wide: x - 0.19 };
});
export const handWide = (text, cap) => written(text).wide * cap;
/** (x, y) = left end of the base line, cap = height of the capitals. Works on any flat thing: at(x, y) → place on the screen */
export function handOn(ctx, at, text, x, y, cap, { col = P.ink, w = 0.115, k = 1, a = 1 } = {}) {
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.strokeStyle = col;
  ctx.lineWidth = Math.max(0.8, w * cap * k);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (const stroke of written(text).strokes) stroke.forEach(([px, py], i) => {
    const p = at(x + px * cap, y + (py - 1) * cap);
    if (i) ctx.lineTo(p[0], p[1]);
    else ctx.moveTo(p[0], p[1]);
  });
  ctx.stroke();
  ctx.restore();
}

// =====================================================================================================================
// ONE SHEET WITH TWO SIDES (2.26 – 2.38). One unit = one pixel of the key picture. The sheet stands in the plane z = 0, X = px − 955, Y = 918 − py.
// z < 0 is your side: the golden page with your list. z > 0 is his: a slate as high as a house
// =====================================================================================================================
export const LIST9 = ['SMALL TALK', 'MENTAL MATH', 'TRANSLATE', 'A NEW GAME', 'WRITE A LETTER', 'COMFORT A CHILD', 'PLAN A TRIP', 'FOLD A TOWEL', ''];
const HAD9 = [0, 1, 2, 4, 6];
/** Row i of your list on the page of the key picture, in its pixels: y = middle line, box = side of the box, bx = its middle, x = where the words begin, cap */
export const row9 = (i) => {
  const y = 345 + 51.5 * i + 0.61 * i * i;
  const box = 39 + i;
  const left = K.LB.edge.l(y) + 32;
  return { y, box, bx: left + box / 2, x: left + box + 20, cap: 27 + 0.75 * i };
};
const CHECK9 = [[-0.36, 0.04], [-0.12, 0.31], [0.46, -0.44]];
/** A check in ink on any flat thing: a stroke that starts thin, turns heavy and runs out. u 0…1 written so far */
export function checkOn(ctx, at, x, y, size, u, { col = P.ink, lit = null, w = 0.15, glow: g = 0, glowCol = '#4fd2f5', k = 1 } = {}) {
  if (u <= 0) return;
  const long = [0, 0.36, 1.31];
  const reach = clamp(u) * long[2];
  const spine = [];
  for (let i = 0; i <= 24; i++) {
    const v = (i / 24) * reach;
    const [n, f] = v < long[1] ? [0, v / long[1]] : [1, (v - long[1]) / (long[2] - long[1])];
    spine.push([lerp(CHECK9[n][0], CHECK9[n + 1][0], f), lerp(CHECK9[n][1], CHECK9[n + 1][1], f), w * (v < long[1] ? lerp(0.45, 1, f) : lerp(1, 0.4, f))]);
  }
  const side = (way) => spine.map(([a, b, r], i) => {
    const [p, q] = [spine[Math.max(0, i - 1)], spine[Math.min(24, i + 1)]];
    const d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    return at(x + (a - ((q[1] - p[1]) / d) * r * 0.5 * way) * size, y + (b + ((q[0] - p[0]) / d) * r * 0.5 * way) * size);
  });
  const outline = [...side(1), ...side(-1).reverse()].map((p) => [p[0], p[1]]);
  if (g > 0) {
    const m = at(x, y);
    shine(ctx, m[0], m[1], 1.9 * size * k, glowCol, 0.9 * g);
    line(ctx, spine.map(([a, b]) => at(x + a * size, y + b * size)), glowCol, 0.3 * size * k, { a: 0.5 * g });
  }
  fill(ctx, poly(outline), col);
  if (lit) line(ctx, side(1).map((p) => [p[0], p[1]]), lit, Math.max(1, 0.03 * size * k), { a: 0.9 });
}
/** Your nine rows on the page. at(px, py) → place on the screen, k = px per unit there. on: { 3: { u, … } } = more checks, u 0…1 written so far · a(i) = how strong row i is */
export function rows9(ctx, at, k = 1, { on = {}, a = null } = {}) {
  const wobble = prng(77);
  LIST9.forEach((words, i) => {
    const { y, box, bx, x, cap } = row9(i);
    const r = box / 2;
    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([p, q]) => [bx + p * r + (wobble() - 0.5) * 2.2, y + q * r + (wobble() - 0.5) * 2.2]);
    const here = at(bx, y);
    if (here[3] !== undefined && here[3] < 4) return;
    if (here[1] > H + 90 || here[1] < -90) return;
    const near = here[2] ?? k;
    ctx.save();
    if (a) ctx.globalAlpha *= a(i);
    line(ctx, corners.map(([p, q]) => at(p, q)), P.ink, Math.max(1.2, 0.088 * box * near), { close: true });
    if (words) handOn(ctx, at, words, x, y + cap / 2, cap, { k: near });
    if (HAD9.includes(i)) checkOn(ctx, at, bx, y, box, 1, { k: near });
    if (on[i]) checkOn(ctx, at, bx, y, box, on[i].u, { k: near, ...on[i] });
    ctx.restore();
  });
  // the ninth row breaks off before it is a word
  const { y, x, cap } = row9(8);
  const torn = curveOpen([[0, 0.1], [0.08, -0.55], [0.15, 0.45], [0.24, -0.35], [0.31, 0.4], [0.42, -0.18], [0.5, 0.3], [0.62, 0.02], [0.74, 0.2], [1, 0.12]].map(([p, q]) => at(x + p * 78, y + q * 0.46 * cap)), 5);
  const near = at(x, y)[2] ?? k;
  if (torn.every((p) => p[1] < H + 60)) torn.forEach((p, i) => {
    if (!i) return;
    const v = i / (torn.length - 1);
    line(ctx, [torn[i - 1], p], P.ink, 0.12 * cap * near * (v < 0.55 ? 1 : lerp(1, 0.12, (v - 0.55) / 0.45)));
  });
}
export const SHEET = { page: [[-239, 626], [183, 626], [255, 552], [320, 0], [-322, 0]], px: 4, x: 612, y: 284, w: 684, h: 640 };
/** The golden paper alone, cut out. The ink is drawn live, so it stays sharp in every view */
export const sheetPicture = () => memo('2.26 sheet', () => {
  const { x, y, w, h, px } = SHEET;
  const [pic, own] = canvas(w * px, h * px);
  own.save();
  own.scale(px, px);
  own.translate(-x, -y);
  own.beginPath();
  poly(K.LB.page)(own);
  own.clip();
  K.leitbild(own, 0, { du: false, dust: 0, starA: 0, ink: 0 });
  own.restore();
  // the paper of the kit is painted for the whole picture; from close by it needs its own fibres
  own.translate(-x * px, -y * px);
  clipTo(own, poly(K.LB.page.map(([a, b]) => [a * px, b * px])), () => {
    speck(own, 0, 918 * px, 0, 690 * px, '#ee9f42', 0.4, { soft: 0.2, grain: 0.8 });
    speck(own, 0, 292 * px, 0, 560 * px, '#fff8dc', 0.55, { soft: 0.3, grain: 0.7 });
    own.globalAlpha *= 0.2;
    own.fillStyle = pat('#d99a4a', 3);
    own.fillRect(x * px, y * px, w * px, h * px);
  });
  return freeze(pic);
});
export const GOLDCHECK = { col: '#e08a1e', lit: '#ffd98a', dark: '#8a4a14', w: 0.2 };
const EAR = [[183, 626], [255, 552], [180, 549]];
/** The page in space with your list on it. on = more checks (rows9), dim 0…1 = its light goes, ink(ctx, at) = more on the paper */
export function sheetInSpace(ctx, C, { on = {}, dim = 0, rows = true, ink = null } = {}) {
  if (!C.sees([0, 300, 0], [0, 0, -1])) return;
  const { page, x, y, w, h } = SHEET;
  const outline = C.face(page.map(([a, b]) => [a, b, 0]));
  if (outline.length < 3) return;
  const at = (px, py) => C.p(px - 955, 918 - py, 0);
  const goesRound = Math.abs(C.sw) > 0.06;
  clipTo(ctx, poly(outline), () => {
    fill(ctx, poly(outline), '#fbe3a0');
    if (goesRound) bent(ctx, sheetPicture(), (v) => ({ a: at(x + w * v, y), b: at(x + w * v, y + h) }), 120, { vertical: true });
    else bent(ctx, sheetPicture(), (v) => ({ a: at(x, y + h * v), b: at(x + w, y + h * v) }), Math.abs(C.q.phi) > 2 ? 110 : 2);
    if (rows > 0) {
      ctx.save();
      ctx.globalAlpha *= Number(rows);
      rows9(ctx, at, 1, { on });
      ctx.restore();
    }
    if (ink) ink(ctx, at);
    // the corner that is folded over
    const ear = C.face(EAR.map(([a, b]) => [a, b, 0]));
    if (ear.length > 2) {
      const [a, b] = [ear[0], ear[2]];
      fill(ctx, poly([ear[0], ear[1], [ear[2][0] - 0.3 * (ear[1][0] - ear[0][0]), ear[2][1] + 0.12 * (ear[1][1] - ear[0][1])]]), rgba('#8a4a24', 0.3));
      fill(ctx, poly(ear), grad(ctx, a[0], a[1], ear[1][0], ear[1][1], '#fff3c0', [1, '#e6a648']));
      line(ctx, [a, b, ear[1]], '#c98a3e', Math.max(1, 1.1 * a[2]), { a: 0.7 });
    }
    if (dim > 0) {
      ctx.globalAlpha *= dim;
      ctx.fillStyle = '#5a2f4a';
      ctx.fillRect(-10, -10, W + 20, H + 20);
    }
  });
  // its edges catch the light
  const edge = (from, to, lit, wide) => {
    const [a, b] = [C.p(...from), C.p(...to)];
    if (a[3] > C.closest && b[3] > C.closest) line(ctx, [a, b], lit, Math.max(1.4, wide * Math.min(a[2], b[2])), { a: 0.95 });
  };
  edge([-239, 626, 0], [183, 626, 0], '#fffbe6', 2.4);
  edge([-322, 0, 0], [-239, 626, 0], '#fff3c4', 1.8);
  edge([255, 552, 0], [320, 0, 0], '#ffe09a', 1.8);
}
/** What the page throws on the ground before it: a wide pool of gold and rays that run out over the floor. strong 0…1 */
export function goldFloor(ctx, C, { strong = 1, layer = 0, clip = null, t = 0 } = {}) {
  const lamps = [-300, -170, -50, 70, 190, 310].map((x) => ({ at: [x, 0, -14], reach: 215, power: 0.3 * strong }));
  litFloor(ctx, C, [...lamps, { at: [0, 0, -40], reach: 620, power: 0.26 * strong }], GOLDTONES, { grain: 0.3, layer, clip });
  ctx.save();
  if (clip) {
    ctx.beginPath();
    clip(ctx);
    ctx.clip();
  }
  ctx.globalCompositeOperation = 'screen';
  for (const [i, [a, b]] of [[-0.98, -0.86], [-0.74, -0.55], [-0.42, -0.31], [-0.13, 0.02], [0.18, 0.27], [0.4, 0.62], [0.76, 0.84], [0.93, 1.1]].entries()) {
    const long = 900 + 260 * Math.sin(i * 2.1);
    const ray = C.face([[a * 320, 0, -2], [b * 320, 0, -2], [b * 320 + b * long * 0.62, 0, -long], [a * 320 + a * long * 0.62, 0, -long]]);
    if (ray.length < 3) continue;
    const [from, to] = [C.p((a + b) * 160, 0, -2), C.p((a + b) * 160 * (1 + long * 0.0019), 0, -long * 0.8)];
    if (from[3] <= C.closest) continue;
    fill(ctx, poly(ray), grad(ctx, from[0], from[1], to[3] > C.closest ? to[0] : from[0], to[3] > C.closest ? to[1] : from[1] + 900, rgba('#e8a04a', (0.3 + 0.05 * Math.sin(t * 1.3 + i)) * strong), [0.4, rgba('#b8604a', 0.16 * strong)], [1, rgba('#7a3f58', 0)]));
  }
  ctx.restore();
}
const GOLDTONES = [[0, '#0b1040'], [0.1, '#17184f'], [0.24, '#4a3064'], [0.42, '#a45a4c'], [0.62, '#e59a48'], [0.82, '#f8cd78'], [1, '#fff0c0']];
/** You, seen from above or from anywhere: a yellow coat round a cone, a hood, two boots. (x, z) = between the boots, h = height. For small figures only */
export function youFrom(ctx, C, { x, z, h = 146, light = [0.1, -1], shadow = 0.5 }) {
  const ring = (y, r, n = 18) => Array.from({ length: n }, (_, i) => C.p(x + r * h * Math.cos((i / n) * TAU), y * h, z + r * h * 0.72 * Math.sin((i / n) * TAU)));
  const ball = (y, r) => {
    const p = C.p(x, y * h, z);
    return circlePoints(p[0], p[1], r * h * p[2], 18);
  };
  const m = { fill: '#e8a52a' };
  const k = C.p(x, 0.5 * h, z)[2] * h;
  const lit = { light, lit: '#ffe58c', litW: 0.09 * k, shade: '#9a4f2c', shadeW: 0.13 * k, rim: '#fffbe0', rimW: Math.max(1, 0.014 * k) };
  // the page is behind you, so your shadow comes towards us
  if (shadow > 0) {
    const long = shadow * h;
    const cast = C.face([[x - 0.06 * h, 0, z + 2], [x + 0.06 * h, 0, z + 2], [x + 0.17 * h, 0, z - 0.3 * long], [x + 0.15 * h, 0, z - 0.72 * long], [x + 0.08 * h, 0, z - 0.78 * long], [x + 0.08 * h, 0, z - long], [x - 0.08 * h, 0, z - long], [x - 0.08 * h, 0, z - 0.78 * long], [x - 0.15 * h, 0, z - 0.72 * long], [x - 0.17 * h, 0, z - 0.3 * long]]);
    if (cast.length > 2) fill(ctx, poly(cast), rgba('#2a1c4a', 0.72));
  }
  for (const side of [-1, 1]) {
    const [foot, knee] = [C.p(x + side * 0.055 * h, 0.03 * h, z), C.p(x + side * 0.06 * h, 0.36 * h, z)];
    line(ctx, [foot, knee], '#1c2766', 0.075 * k);
    fill(ctx, circ(foot[0], foot[1], 0.046 * k), '#0d1238');
  }
  const [shoulders, hem] = [ring(0.8, 0.115), ring(0.3, 0.17)];
  solid(ctx, poly(hull([...shoulders, ...hem].map((p) => [p[0], p[1]]))), { fill: m.fill, ...lit });
  solid(ctx, poly(hull([...ball(0.84, 0.085), ...ball(0.94, 0.066)])), { fill: m.fill, ...lit });
}

// ---------- his side: a slate as high as a house, 68 questions in four columns. u = to the right on the slate (−X), v = height ----------
export const SLATE = { w: 348, top: 646, bot: 14, face: 8, rows: 17, n: 68, pitch: 35, v0: 609, wide: 165, u0: -334, cap: 12, box: 14.5, asks: 67, ticks: 89, word: 101 };
/** Where question i stands: c = column, r = row from above, u = its left end, v = its middle line. From u on: a sketch (58 wide), its question mark, a box, room for the word SOLVED */
export const fieldAt = (i) => {
  const [c, r] = [Math.floor(i / SLATE.rows), i % SLATE.rows];
  return { c, r, u: SLATE.u0 + c * SLATE.wide, v: SLATE.v0 - r * SLATE.pitch };
};
export const EXAMPLE = 30;                                     // the one that gets its mark in 2.31, within reach of his hand
export const HISOWN = 48;                                      // the one that was personal
/** The 25 that machines answered between August and December, from the foot of the slate upwards */
export const ANSWERED = (() => {
  const random = prng(2531);
  const picked = [EXAMPLE, HISOWN];
  for (let turn = 0; picked.length < 25 && turn < 9000; turn++) {
    const i = (turn % 4) * SLATE.rows + Math.floor(random() * SLATE.rows);
    const crowded = picked.some((j) => Math.floor(j / SLATE.rows) === Math.floor(i / SLATE.rows) && Math.abs(j - i) === 1);
    if (!picked.includes(i) && Math.abs(i - HISOWN) > 1 && Math.abs(i - EXAMPLE) > 1 && (!crowded || random() < 0.1)) picked.push(i);
  }
  const height = (i) => i % SLATE.rows + 1.6 * ((i * 0.618) % 1);
  return [EXAMPLE, ...picked.filter((i) => i !== EXAMPLE).sort((one, two) => height(two) - height(one))];
})();
/** Old traces of the sponge, fixed to the slate: one tile of 512 × 512 */
const TRACES = (() => {
  const random = prng(811);
  const strokes = Array.from({ length: 26 }, () => ({ x: random() * 512, y: random() * 512, dx: Math.cos(random() * 0.7 - 0.2), dy: Math.sin(random() * 0.9 - 0.45), w: 26 + 60 * random(), l: 90 + 190 * random(), a: (random() - 0.42) * 0.17 }));
  const tile = new Float32Array(512 * 512);
  for (const s of strokes) for (let y = 0; y < 512; y += 1) for (let x = 0; x < 512; x += 1) {
    const dx = ((x - s.x + 768) % 512) - 256;
    const dy = ((y - s.y + 768) % 512) - 256;
    const [far, across] = [Math.abs(dx * s.dx + dy * s.dy) / s.l, Math.abs(dy * s.dx - dx * s.dy) / s.w];
    if (far < 1 && across < 1) tile[y * 512 + x] += s.a * (1 - far ** 4) * (1 - across ** 3);
  }
  return tile;
})();
export const SLATETONES = [[0, '#0a1530'], [0.1, '#0e2238'], [0.28, '#17403f'], [0.52, '#2b6350'], [0.76, '#5f8656'], [1, '#b9ae68']];
export const COLDSLATE = [[0, '#0a1530'], [0.1, '#0d2440'], [0.3, '#145066'], [0.55, '#1f8bab'], [0.8, '#74d3ec'], [1, '#e2fbff']];
/** Light on the upright plane z = depth: the slate. Same dots as litFloor. lamps: at, reach, power */
export function litWall(ctx, C, depth, lamps, stops, { grain = 0.3, all = 0, clip = null, a = 1, layer = 0, traces = 1 } = {}) {
  if (a <= 0) return;
  const table = tones(stops);
  const { picture, own, image, dots } = DOTS[layer];
  const { q, s, c, sw, cw, at } = C;
  dots.fill(0);
  const on = lamps.filter(({ power = 1 }) => power > 0.004);
  const deep = depth - at[2];
  const stepX = DOT / q.F;
  for (let row = 0; row < DH; row++) {
    const up = (q.cy - (row + 0.5) * DOT) / q.F;
    const noiseRow = (row & 511) * 512;
    const start = row * DW;
    const [bx, by, bz] = [sw * c + up * sw * s, -s + up * c, cw * c + up * cw * s];
    for (let column = 0; column < DW; column++) {
      const right = ((column + 0.5) * DOT - q.cx) * (stepX / DOT);
      const dz = bz - right * sw;
      const far = deep / dz;
      if (!(far > C.closest)) continue;
      const X = at[0] + far * (bx + right * cw);
      const Y = at[1] + far * by;
      if (Y < -4 || Y > 700 || X < -420 || X > 420) continue;
      let v = all;
      for (let i = 0; i < on.length; i++) {
        const lamp = on[i];
        const [lx, ly, lz] = lamp.at;
        const r = Math.sqrt((X - lx) * (X - lx) + (Y - ly) * (Y - ly) + (lz - depth) * (lz - depth) * 0.3) / lamp.reach;
        if (r < 4) v += (lamp.power ?? 1) * FALL[(r * 256) | 0];
      }
      v *= 1 + traces * 2.2 * TRACES[((((Y * 0.8) | 0) + 1024) & 511) * 512 + ((((X * 0.8) | 0) + 1024) & 511)];
      const rough = v < 1 ? 5 * v * (1 - v) + 0.1 : 0.1;
      v += DOTNOISE[noiseRow + (column & 511)] * grain * (rough > 1 ? 1 : rough);
      dots[start + column] = table[v <= 0 ? 0 : v >= 1 ? TONES - 1 : (v * (TONES - 1)) | 0];
    }
  }
  own.putImageData(image, 0, 0);
  ctx.save();
  if (clip) {
    ctx.beginPath();
    clip(ctx);
    ctx.clip();
  }
  ctx.globalAlpha *= a;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(picture, 0, 0, W, H);
  ctx.restore();
}
const FRAMEW = 10;
/** The slate and its wooden frame in the light of the lamps. cold 0…1: the light is that of the machine */
export function slateWall(ctx, C, lamps, { stops = SLATETONES, layer = 1, all = 0.02, over = null } = {}) {
  const { w, top, bot, face: z } = SLATE;
  if (!C.sees([0, 300, z], [0, 0, 1])) return;
  const outline = C.face([[-w, top, z], [w, top, z], [w, bot, z], [-w, bot, z]]);
  if (outline.length > 2) litWall(ctx, C, z, lamps, stops, { layer, all, clip: poly(outline) });
  if (over) over();
  const rail = (x0, x1, y0, y1) => {
    const corners = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => [x, y, z + 5]);
    const shape = C.face(corners);
    if (shape.length < 3) return;
    const long = x1 - x0 > y1 - y0;
    // the light runs along the wood, so it is painted in pieces
    const n = 9;
    for (let i = 0; i < n; i++) {
      const [a, b] = [i / n, (i + 1) / n + 0.004];
      const part = C.face((long ? [[lerp(x0, x1, a), y0], [lerp(x0, x1, b), y0], [lerp(x0, x1, b), y1], [lerp(x0, x1, a), y1]] : [[x0, lerp(y0, y1, a)], [x1, lerp(y0, y1, a)], [x1, lerp(y0, y1, b)], [x0, lerp(y0, y1, b)]]).map(([x, y]) => [x, y, z + 5]));
      if (part.length < 3) continue;
      const [mx, my] = long ? [lerp(x0, x1, (a + b) / 2), y0] : [x0, lerp(y0, y1, (a + b) / 2)];
      const light = clamp(lamps.reduce((sum, lamp) => sum + arrives(lamp, mx, my, z, 0, 0, 1) * 1.15, 0.05));
      const cold = lamps.length && lamps.reduce((one, two) => (arrives(two, mx, my, z, 0, 0, 1) > arrives(one, mx, my, z, 0, 0, 1) ? two : one)).col === 'cyan';
      fill(ctx, poly(part), mixc('#2a1b3c', cold ? '#7fc4d8' : '#dd9a58', light));
    }
    const lip = long ? [C.p(x0, y1, z + 5), C.p(x1, y1, z + 5)] : [C.p(x0, y0, z + 5), C.p(x0, y1, z + 5)];
    if (lip[0][3] > C.closest && lip[1][3] > C.closest) line(ctx, lip, '#ffd9a0', Math.max(1, 0.9 * Math.min(lip[0][2], lip[1][2])), { a: 0.45 });
  };
  rail(-w - FRAMEW, w + FRAMEW, top, top + FRAMEW);
  rail(-w - FRAMEW, w + FRAMEW, bot - FRAMEW, bot);
  rail(-w - FRAMEW, -w, bot - FRAMEW, top + FRAMEW);
  rail(w, w + FRAMEW, bot - FRAMEW, top + FRAMEW);
}
/**
 * What is written on the slate. Every value is a function of the number of the question:
 * ask 0…1 = its question mark glows amber · mark 0…1 = check and SOLVED written so far · cold 0…1 = the light of the machine lies on it · show 0…1 = how strong it stands there
 */
export function chalkFields(ctx, C, t, { ask = () => 0, mark = () => 0, cold = () => 0, show = () => 1, wiped = () => 0, tone = null, only = null, glows = 1 } = {}) {
  const z = SLATE.face;
  const strokes = new Map();
  const add = (col, a, width, lines) => {
    if (a < 0.02) return;
    const w = Math.max(0.8, width < 5 ? Math.round(width * 2) / 2 : Math.round(width));
    const key = `${col}|${a.toFixed(1)}|${w}`;
    if (!strokes.has(key)) strokes.set(key, { col, a, w, lines: [] });
    strokes.get(key).lines.push(...lines);
  };
  const late = [];
  for (let i = 0; i < SLATE.n; i++) {
    if (only && !only.includes(i)) continue;
    const { u, v } = fieldAt(i);
    const at = (x, y) => C.p(-(u + x), v + y, z);
    const [one, two] = [at(-4, 0), at(150, 0)];
    if (one[3] < C.closest * 1.2 && two[3] < C.closest * 1.2) continue;
    const near = at(clamp(-u - (C.at[0] ?? 0), 0, 130), 0);
    if (Math.max(one[0], two[0]) < -60 || Math.min(one[0], two[0]) > W + 60 || Math.min(one[1], two[1]) - 22 * near[2] > H + 20 || Math.max(one[1], two[1]) + 22 * near[2] < -20) continue;
    const far = (points) => points.every((p) => p[3] > C.closest);
    const kAt = (x) => at(x, 0)[2];
    const [warm, chill, there] = [ask(i), cold(i), show(i)];
    if (there <= 0.01) continue;
    const base = tone?.(i) ?? mixc('#cfdccb', '#dff8ff', chill);
    const k = kAt(29);
    if (k < 0.3) continue;
    const thick = 1.15 * k * (1 + 0.3 * chill);
    const sketch = SKETCH[i];
    add(base, there * 0.82, thick, sketch.L.map((lines) => lines.map(([x, y]) => at(x, y))).filter(far));
    if (k > 0.9 && sketch.D.length) add(base, there * 0.82, thick * 2.9, sketch.D.map((lines) => lines.map(([x, y]) => at(x, y))).filter(far));
    // the box
    const B = SLATE.box / 2;
    const box = [[-B, B * 0.96], [B * 1.02, B], [B * 0.97, -B], [-B * 1.03, -B * 0.98], [-B, B * 0.96]].map(([x, y]) => at(SLATE.ticks + x, y));
    if (far(box)) add(base, there * 0.84, 1.15 * kAt(SLATE.ticks), [box]);
    // the question mark
    const ka = kAt(SLATE.asks);
    const cap = SLATE.cap * (1.2 + 0.16 * warm);
    const sign = QMARK.map((lines) => lines.map(([x, y]) => at(SLATE.asks + x * cap, (0.5 - y) * cap)));
    if (sign.every(far)) {
      const middle = at(SLATE.asks + 3.6, 0);
      if (warm > 0.02 && glows) shine(ctx, middle[0], middle[1], 34 * ka * (0.6 + 0.4 * warm), '#ff9f35', 0.75 * warm);
      const colour = tone?.(i) ?? (warm > 0 ? mixc('#f3f7e6', '#ffd98a', warm) : mixc('#f3f7e6', '#ffffff', chill));
      if (warm > 0.02) late.push(() => chalk(ctx, sign, 1.15 * ka * (1.35 + 0.55 * warm), mixc('#ffd27a', '#fff3cc', warm), 1));
      else add(colour, there, 1.15 * ka * 1.35, sign);
    }
    // check and word
    const m = mark(i);
    if (m > 0 && wiped(i) < 1) {
      const [tick, word] = [seg(m, 0, 0.4), seg(m, 0.36, 1)];
      const kw = kAt(SLATE.word + 20);
      const col = mixc('#a9d6d8', '#d2f8ff', chill);
      const fade = there * (1 - wiped(i));
      add(col, fade, 1.75 * kAt(SLATE.ticks), partList([TICK.map(([x, y]) => at(SLATE.ticks + x * SLATE.box * 1.15, -y * SLATE.box * 1.15))], tick).filter(far));
      add(col, fade, 1.5 * kw, partList(SOLVEDW.S.map((lines) => lines.map(([x, y]) => at(SLATE.word + x * SLATE.cap, (0.5 - y) * SLATE.cap))), word).filter(far));
    }
  }
  for (const { col, a, w, lines } of strokes.values()) chalk(ctx, lines, w, col, a);
  late.forEach((draw) => draw());
}
/** The machine has rubbed over a question with the flat side of a blue piece of chalk: ragged ends, the grain of the slate shows through. Four pictures, painted once */
const rubbed = (n) => memo(`2.33 rub ${n}`, () => {
  const [w, h] = [420, 84];
  const [pic, own] = canvas(w, h);
  const image = own.createImageData(w, h);
  const r = prng(233 + n);
  const passes = Array.from({ length: 4 }, (_, i) => ({ y: 13 + i * 19 + 4 * (r() - 0.5), from: 4 + 26 * r(), to: w - 4 - 30 * r(), half: 11 + 3 * r(), press: 0.62 + 0.38 * r(), lean: 5 * (r() - 0.5) }));
  const colours = ['#1c86b0', '#2ea9d2', '#7fdcf4'].map(rgb);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let on = 0;
      for (const pass of passes) {
        const off = Math.abs(y - pass.y - (pass.lean * x) / w - 1.6 * Math.sin(x / 31 + pass.y)) / pass.half;
        const ends = Math.min(1, Math.max(0, (x - pass.from) / 16), Math.max(0, (pass.to - x) / 16));
        on = Math.max(on, pass.press * Math.min(1, Math.max(0, (1 - off) * 3)) * ends);
      }
      if (on <= 0) continue;
      const [dice, tone] = [r(), r()];
      if (dice > 0.16 + 0.8 * on) continue;
      const c = colours[tone < 0.4 * on ? (tone < 0.13 * on ? 2 : 1) : 0];
      const at = (y * w + x) * 4;
      image.data[at] = c[0];
      image.data[at + 1] = c[1];
      image.data[at + 2] = c[2];
      image.data[at + 3] = Math.min(255, 235 * on + 20);
    }
  }
  own.putImageData(image, 0, 0);
  return freeze(pic);
});
/** Light of the machine that lies on a question once it is answered: a cool patch behind the chalk */
export function coldPatches(ctx, C, cold) {
  for (let i = 0; i < SLATE.n; i++) {
    const on = cold(i);
    if (on <= 0.01) continue;
    const { u, v } = fieldAt(i);
    const at = (x, y) => C.p(-(u + x), v + y, SLATE.face);
    const [x0, x1, high] = [-9, 154, 14.5];
    const m = at(72, 0);
    if (at(x0, 0)[3] < C.closest * 1.3 || at(x1, 0)[3] < C.closest * 1.3) continue;
    if (Math.max(at(x0, 0)[0], at(x1, 0)[0]) < -60 || Math.min(at(x0, 0)[0], at(x1, 0)[0]) > W + 60 || m[1] < -120 || m[1] > H + 120) continue;
    shine(ctx, m[0], m[1], 120 * m[2], '#2fb6e4', 0.42 * on, { flat: 0.5 });
    ctx.save();
    ctx.globalAlpha *= 0.9 * on;
    bent(ctx, rubbed(i % 4), (f) => { const x = lerp(x0, x1, f); return { a: at(x, high), b: at(x, -high) }; }, 5, { vertical: true });
    ctx.restore();
  }
}
const speckIn = (ctx, shape, points, col, a) => clipTo(ctx, shape, () => speck(ctx, points[0][0], points[0][1], points[2][0], points[2][1], col, a));
/** Chalk dust that breaks off a stroke and falls. from = [[time, x, y], …] on the screen, k = px per unit of the writing */
export function fallingDust(ctx, t, from, k, { n = 10, col = '#e6fbff', a = 0.9, long = 1.5 } = {}) {
  const levels = Array.from({ length: 5 }, () => []);
  from.forEach(([t0, x, y], j) => {
    if (t < t0 || t > t0 + long + 0.2) return;
    const r = prng(77 + j * 13);
    for (let i = 0; i < n; i++) {
      const [born, speed, side, drift, size] = [t0 + 0.16 * r(), r(), r() - 0.5, r() - 0.5, r()];
      const age = t - born;
      if (age <= 0 || age > long) continue;
      const strength = a * Math.min(1, age * 14) * (1 - age / long) ** 1.1 * (0.45 + 0.55 * size);
      const fall = (1.4 * age + 5.2 * age * age) * (0.35 + 0.65 * speed);
      levels[Math.min(4, Math.floor(strength * 5))].push([x + k * (1.5 * side + 1.1 * drift * Math.sqrt(age)), y + k * fall, k * (0.045 + 0.085 * size * size)]);
    }
  });
  levels.forEach((dots, i) => {
    if (!dots.length) return;
    ctx.beginPath();
    for (const [x, y, size] of dots) { ctx.moveTo(x + size, y); ctx.arc(x, y, size, 0, TAU); }
    ctx.fillStyle = rgba(col, (i + 0.6) / 5);
    ctx.fill();
  });
}
// ---------- the table with the blue lamp: the only light on his side ----------
export const DESK = { u0: 46, u1: 192, high: 57, z0: 34, z1: 84, lamp: 174 };
export const LAMPAT = [-(DESK.lamp - 18), DESK.high + 40, 58];
/** His lamp as a light for floors and walls. on 0…1 */
export const lampLight = (on = 1, reach = 250) => ({ at: LAMPAT, reach, power: 1.15 * on, col: 'warm' });
export function deskOf(ctx, C, t, { on = 1, wide = 1 } = {}) {
  const { u0, u1, high, z0, z1 } = DESK;
  const lamp = { at: [LAMPAT[0], high + 46, LAMPAT[2]], reach: 95, power: 1.1 * on, col: 'warm' };
  for (const [x, z] of [[-u1 + 6, z0 + 3], [-u0 - 12, z0 + 3], [-u1 + 6, z1 - 9], [-u0 - 12, z1 - 9]].sort((one, two) => (C.sw < 0 ? one[0] - two[0] : two[0] - one[0]) || one[1] - two[1])) litBox(ctx, C, [x, x + 6, 0, high - 9, z, z + 6], [{ ...lamp, at: [LAMPAT[0], 20, 140], power: 0.35 * on }], 'wood', { ambient: 0.05 });
  litBox(ctx, C, [-u1 + 4, -u0 - 4, high - 12, high - 5, z0 + 3, z1 - 3], [{ ...lamp, at: [LAMPAT[0], high - 10, 170], power: 0.6 * on }], 'wood', { ambient: 0.08 });
  litBox(ctx, C, [-u1, -u0, high - 5, high, z0, z1], [{ ...lamp, power: 0.35 * on }, { ...lamp, at: [LAMPAT[0], high - 2, 170], power: 0.7 * on }], '#3a2236', { ambient: 0.04 + 0.08 * on });
  // the wood of the top is orange in the light of the lamp and brightest right under it
  if (C.at[1] > high + 1 && on > 0.02) {
    const top = C.face([[-u1, high, z0], [-u0, high, z0], [-u0, high, z1], [-u1, high, z1]]);
    const m = C.p(LAMPAT[0] + 4, high, LAMPAT[2]);
    if (top.length > 2) clipTo(ctx, poly(top), () => { fill(ctx, poly(top), rgba('#c8793f', 0.5 * Math.min(1, on))); shine(ctx, m[0], m[1], 88 * m[2], '#ffc470', 0.95 * Math.min(1, on), { flat: 0.55 }); });
  }
  const [x, y, k, far] = C.p(-DESK.lamp, high, LAMPAT[2]);
  if (far > C.closest) deskLamp(ctx, x, y, 0.385 * k * wide, on);
}
/** The blue lamp of station 3's morning: (x, y) = its foot, its shade hangs to the left. s = 1 → 134 px high */
export function deskLamp(ctx, x, y, s, on) {
  const joints = [[0, -6], [16, -62], [-30, -112]].map(([a, b]) => [x + a * s, y + b * s]);
  const head = [x - 44 * s, y - 104 * s];
  const brass = { fill: '#c08a4e', light: [-0.7, -0.6], lit: '#fff0c4', litW: 5 * s, shade: '#5d3634', shadeW: 6 * s };
  if (on > 0.01) {
    const cone = poly([[head[0] - 32 * s, head[1] + 14 * s], [head[0] + 20 * s, head[1] + 24 * s], [x + 46 * s, y], [x - 214 * s, y]]);
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha *= 0.62 * on;
    fill(ctx, cone, grad(ctx, 0, head[1], 0, y, '#ffcf70', '#a8641f'));
    ctx.restore();
    shine(ctx, head[0] - 8 * s, head[1] + 20 * s, 300 * s, '#ffab3a', 0.85 * on);
    shine(ctx, head[0] - 8 * s, head[1] + 20 * s, 90 * s, '#fff0c0', 0.9 * on);
  }
  line(ctx, joints, '#4f3038', 7.5 * s);
  line(ctx, joints, '#d9a262', 4.4 * s);
  solid(ctx, ell(x, y - 3 * s, 30 * s, 7 * s), brass);
  solid(ctx, circ(joints[1][0], joints[1][1], 6 * s), brass);
  line(ctx, [[head[0] - 6 * s, head[1] + 14 * s], [x - 52 * s, y - 58 * s]], '#f6d79a', 1.8 * s);
  fill(ctx, circ(x - 52 * s, y - 58 * s, 3.4 * s), '#fff0c4');
  if (on > 0.01) fill(ctx, ell(head[0] - 7 * s, head[1] + 17 * s, 23 * s, 10 * s, 0.2), mixc('#7a5340', '#fffdf0', on));
  const shade = blob(xf([[-34, 14, 1], [-26, -8], [-8, -22], [10, -22], [26, -6], [32, 14, 1], [0, 19]], { x: head[0] - 4 * s, y: head[1], s, r: 0.2 }), 0.9);
  solid(ctx, shade, { fill: '#3f56b4', light: [-0.7, -0.7], lit: '#a9baf4', litW: 9 * s, shade: '#1f2968', shadeW: 13 * s, rim: '#ffe9bd', rimW: 1.6 * s });
}
/** Boards on the floor of his side, in the light of the lamps. from = the edge of the sheet */
export const PLANKS = [[0, '#0c0f38'], [0.12, '#1d1848'], [0.28, '#4b2d58'], [0.48, '#94584f'], [0.68, '#d9954f'], [0.86, '#f7cd7c'], [1, '#fff0c0']];
export function planksOf(ctx, C, lamps, { layer = 2, from = SLATE.face, stops = PLANKS } = {}) {
  const area = C.face([[-2600, 0, from], [2600, 0, from], [2600, 0, 3000], [-2600, 0, 3000]]);
  if (area.length < 3) return;
  litFloor(ctx, C, lamps, stops, { grain: 0.3, layer, clip: poly(area), all: 0.02 });
  clipTo(ctx, poly(area), () => {
    for (let i = -30; i <= 30; i++) {
      const x = i * 44 + 9;
      const board = C.face([[x, 0, from], [x, 0, from + 1], [x, 0, 1500], [x + 0.01, 0, 1500]]);
      if (board.length < 3) continue;
      const [a, b] = [board[0], board[board.length - 2]];
      line(ctx, [a, b], '#070a28', Math.max(1, Math.min(3.4, 1.1 * a[2])), { a: 0.6 });
    }
    for (let i = 0; i < 46; i++) {
      const [x, z] = [(((i * 7) % 60) - 30) * 44 + 9, from + 40 + ((i * 271) % 900)];
      const joint = C.face([[x, 0, z], [x + 44, 0, z], [x + 44, 0, z + 0.5], [x, 0, z + 0.5]]);
      if (joint.length > 2) line(ctx, [joint[0], joint[1]], '#070a28', Math.max(1, Math.min(3, joint[0][2])), { a: 0.5 });
    }
  });
}
/** A long flat shadow of somebody who stands at (x, z), thrown by the lamp at (lx, lz): it widens and runs out of the picture. long in units */
export function castOf(ctx, C, x, z, h, [lx, , lz], long, { col = '#080b2c', a = 0.8, head = false } = {}) {
  const far = Math.hypot(x - lx, z - lz) || 1;
  const [dx, dz] = [(x - lx) / far, (z - lz) / far];
  const wide = (d) => 0.085 * h * (1 + d / (far * 1.2));
  const at = (d, side) => [x + dx * d - dz * side, 0.2, z + dz * d + dx * side];
  const ends = head ? [[0.72, 1.12], [0.78, 0.55], [0.82, 0.5], [0.86, 0.72], [0.95, 0.66], [1, 0.3]] : [[1, 1]];
  const one = [[0, 0.6], [0.12, 0.9], [0.3, 1.1], ...ends].map(([v, w]) => at(v * long, wide(v * long) * w));
  const two = [[0, 0.6], [0.12, 0.9], [0.3, 1.1], ...ends].map(([v, w]) => at(v * long, -wide(v * long) * w));
  const shape = C.face([...one, ...two.reverse()]);
  if (shape.length > 2) fill(ctx, poly(shape), rgba(col, a));
}

// ---------- the ladder that leans on the right end of the slate ----------
export const LADDER = { u: 334, w: 20, top: 640, foot: 74, head: 14, steps: 25 };
/** A place on the ladder: side −1 … 1, v = height. Towards us the foot, against the frame the head */
export const onLadderAt = (C, side, v, out = 0) => C.p(-(LADDER.u + side * LADDER.w * lerp(1.12, 0.92, v / LADDER.top)), v, lerp(LADDER.foot, LADDER.head, v / LADDER.top) + out);
export function leaningLadder(ctx, C, lamps = [], { cold = 0, from = 0 } = {}) {
  const lit = (v) => clamp(lamps.reduce((sum, lamp) => sum + arrives(lamp, -LADDER.u, v, 50, 0.3, 0, 1), 0.1));
  const [a, b] = [onLadderAt(C, 0, 0), onLadderAt(C, 0, LADDER.top)];
  if (a[3] < C.closest && b[3] < C.closest) return;
  const pole = (side) => {
    for (let i = 0; i < 12; i++) {
      const [v0, v1] = [(i / 12) * LADDER.top, ((i + 1.03) / 12) * LADDER.top];
      const [p, q] = [onLadderAt(C, side, v0), onLadderAt(C, side, v1)];
      if (p[3] < C.closest || q[3] < C.closest) continue;
      const k = (p[2] + q[2]) / 2;
      line(ctx, [p, q], mixc('#2a1a38', '#b9753f', lit(v0)), 4.2 * k, { cap: 'butt' });
      line(ctx, [[p[0] - 1.1 * k, p[1]], [q[0] - 1.1 * k, q[1]]], mixc('#4a3a6a', '#ffdca0', lit(v0)), 1.1 * k, { a: 0.8, cap: 'butt' });
    }
  };
  for (let i = 1; i < LADDER.steps; i++) {
    const v = (i * LADDER.top) / LADDER.steps;
    if (v < from) continue;
    const [p, q] = [onLadderAt(C, -1, v), onLadderAt(C, 1, v)];
    if (p[3] < C.closest || q[3] < C.closest || p[1] < -40 || p[1] > H + 40) continue;
    const k = (p[2] + q[2]) / 2;
    const col = cold > 0 && i > 1 ? '#7fe0f7' : '#e0a868';
    line(ctx, [p, q], mixc('#23163a', cold > 0 && i > 1 ? '#2c86a6' : '#96603a', Math.max(lit(v), cold)), 3.1 * k, { cap: 'butt' });
    line(ctx, [[p[0], p[1] - 0.8 * k], [q[0], q[1] - 0.8 * k]], col, 1.1 * k, { a: 0.25 + 0.7 * Math.max(lit(v), cold), cap: 'butt' });
  }
  pole(-1);
  pole(1);
}

// ================================================= OLD PARTS (to be thinned out) =================================================
// a table of chance: rn(i) 0…1, always the same
const RND = (() => { const r = prng(9907); return Array.from({ length: 1009 }, () => r()); })(), rn = (i) => RND[((i % 1009) + 1009) % 1009];

// ---------- flat camera as a mapping, and paths over time ----------
export const cam = ([cx, cy, z = 1]) => ({ z, cx, cy, p: (x, y) => [(x - cx) * z + 960, (y - cy) * z + 540], X: (x) => (x - cx) * z + 960, Y: (y) => (y - cy) * z + 540, m: (pts) => pts.map((q) => [(q[0] - cx) * z + 960, (q[1] - cy) * z + 540, ...q.slice(2)]) });
export const camPath = (t, first, moves) => { let c = first; for (const [t0, d, to, e] of moves) { if (t <= t0) break; c = K.camMix(c, to, (e || E.sio)(seg(t, t0, t0 + d))); } return c; };
// numbers or points along moves: [[t0, dur, target, ease?], …]
export const along = (t, first, moves) => { let c = first; for (const [t0, d, to, e] of moves) { if (t <= t0) break; const u = (e || E.sio)(seg(t, t0, t0 + d)); c = Array.isArray(c) ? c.map((v, i) => lerp(v, to[i] ?? v, u)) : lerp(c, to, u); } return c; };

// ---------- orbit camera in space: X right, Y up, Z away from us. q = { x, y, z (point we look at), D (distance), phi (90 = from straight above, 0 = level), yaw, F, cx, cy } ----------
export function cam3(q) {
  const F = q.F ?? 1500, a = q.phi * RAD, s = Math.sin(a), c = Math.cos(a), w = (q.yaw ?? 0) * RAD, sw = Math.sin(w), cw = Math.cos(w), cx = q.cx ?? 960, cy = q.cy ?? 540;
  const p = (X, Y, Z) => { const dx = X - q.x, dy = Y - q.y, dz = Z - q.z, rx = dx * cw - dz * sw, rz = dx * sw + dz * cw, d = Math.max(40, q.D + rz * c - dy * s), k = F / d; return [cx + rx * k, cy - (dy * c + rz * s) * k, k, d]; };
  return { q, p, s, c, sw, cw };
}
export const mix3 = (a, b, u) => { const o = {}; for (const k of ['x', 'y', 'z', 'phi', 'yaw', 'cx', 'cy', 'F']) { const f = { yaw: 0, cx: 960, cy: 540, F: 1500 }[k]; o[k] = lerp(a[k] ?? f, b[k] ?? f, u); } o.D = Math.exp(lerp(Math.log(a.D), Math.log(b.D), u)); return o; };
export const path3 = (t, first, moves) => { let c = first; for (const [t0, d, to, e] of moves) { if (t <= t0) break; c = mix3(c, to, (e || E.sio)(seg(t, t0, t0 + d))); } return c; };
const area = (p) => { let A = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; A += a[0] * b[1] - b[0] * a[1]; } return A / 2; };
export const hull = (pts) => { const P = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), L = [], U = []; for (const p of P) { while (L.length > 1 && cr(L[L.length - 2], L[L.length - 1], p) <= 0) L.pop(); L.push(p); } for (const p of P.reverse()) { while (U.length > 1 && cr(U[U.length - 2], U[U.length - 1], p) <= 0) U.pop(); U.push(p); } L.pop(); U.pop(); return L.concat(U); };

// ---------- a block with top, front and side; m = { top, front, side, edge, grain }; returns the projected corners ----------
export const BLOCK = {
  blue: { top: '#6d8ce0', front: '#2e449c', side: '#1d2c74', edge: '#a9c0ff', dark: '#0d1444' }, deep: { top: '#4560b4', front: '#22347e', side: '#16225c', edge: '#7f9be6', dark: '#0a103a' },
  lilac: { top: '#9b8fd6', front: '#5a4c98', side: '#3c3272', edge: '#cfc6f6', dark: '#1d1748' }, cream: { top: '#fffbe2', front: '#e9d6a2', side: '#b6a078', edge: '#ffffff', dark: '#8a7452' },
  cyan: { top: '#d3f8ff', front: '#46bfe4', side: '#2483b4', edge: '#ffffff', dark: '#125a8c' },
};
export function box(ctx, C, x0, x1, z0, z1, y0, y1, m, o = {}) {
  const A = (x, y, z) => C.p(x, y, z), t = [A(x0, y1, z1), A(x1, y1, z1), A(x1, y1, z0), A(x0, y1, z0)], b = [A(x0, y0, z1), A(x1, y0, z1), A(x1, y0, z0), A(x0, y0, z0)], k = t[3][2];
  const face = (q, col, sh, lv) => { const s = poly(q), ya = Math.min(q[0][1], q[1][1]), yb = Math.max(q[2][1], q[3][1]); fill(ctx, s, yb - ya > 6 && sh ? grad(ctx, 0, ya, 0, yb, col, [.35, col], [1, mixc(col, m.dark, .55)]) : col); if (lv > 0 && k > .35) { ctx.save(); ctx.globalAlpha *= .4; fill(ctx, s, pat(m.dark, lv)); ctx.restore(); } };
  const L = [b[0], b[3], t[3], t[0]], R = [b[2], b[1], t[1], t[2]], F = [t[3], t[2], b[2], b[3]];
  if (area(L) < 0) face([t[0], t[3], b[3], b[0]], m.lside || mixc(m.front, m.top, .34), 1, 3); if (area(R) < 0) face([t[2], t[1], b[1], b[2]], m.side, 1, 5);
  face(F, m.front, 1, 4); if (area(t) > 0) { fill(ctx, poly(t), m.top); if (k > .35) { ctx.save(); ctx.globalAlpha *= .3; fill(ctx, poly(t), pat(m.edge, 3)); ctx.restore(); } }
  if (k > .3) { const w = Math.max(.8, 1.5 * k * (o.ew ?? 1)); line(ctx, [t[3], t[2]], m.edge, w, { a: .75 }); line(ctx, [t[0], t[3]], m.edge, w * .8, { a: .5 }); if (o.on) o.on(F, t); }
  return { t, b, F, k };
}
// the shadow a block throws on the floor: L = [dx, dz] per unit of height
export const boxShadow = (C, x0, x1, z0, z1, h, L) => { const c = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], g = hull([...c, ...c.map(([x, z]) => [x + h * L[0], z + h * L[1]])]); return poly(g.map(([x, z]) => C.p(x, 0, z))); };

// =====================================================================================================================
// THE GAME: a board of 18 × 10 tiles with blocks on it. World units: S = one tile. The page of 1.41 lies exactly on it when seen from above at D = F
// =====================================================================================================================
export const S = 96.7, GW = 9 * S, GD = 5 * S;
const TR = (() => { const r = prng(118201), o = []; for (let j = 4; j >= -5; j--) for (let i = -9; i < 9; i++) o.push({ i, j, k: r(), d: Math.abs(i + .5) + .38 * Math.abs(j + .5) + r() * 1.1, g: r() }); return o; })();
const TINT = ['#1d2f7c', '#21368a', '#1a2a70', '#263c94'], TTOP = '#4e6cc9', CREAMT = ['#fdf5d6', '#faf0cb', '#fff9e0', '#f7ebc2'];
export const BLOCKS = [   // [i, j, height, material, order of rising]
  [-9, 3, 1.6, 'deep', 3], [-8, 4, 2.4, 'blue', 5], [-7, 3, .8, 'lilac', 2], [-6, 4, 1.5, 'deep', 4], [-5, 4, 3, 'blue', 7], [-4, 4, 1.9, 'deep', 5], [-3, 3, .6, 'lilac', 1], [-2, 4, 2.2, 'blue', 6], [-1, 3, 1.2, 'deep', 3], [0, 4, 2.8, 'lilac', 7], [1, 4, 1.6, 'blue', 4], [2, 3, .8, 'deep', 2], [3, 4, 2, 'blue', 5], [4, 4, 3.2, 'deep', 8], [5, 3, 1.4, 'lilac', 4], [6, 4, 2.6, 'blue', 6], [7, 4, 3.6, 'deep', 9], [8, 3, 1.8, 'blue', 5],
  [3, 0, 1, 'blue', 2], [4, 0, 1, 'deep', 3], [5, 0, 2, 'blue', 4], [6, 0, 2, 'deep', 5], [7, 0, 3.2, 'lilac', 6], [8, 1, 1.1, 'deep', 3], [-9, 0, 3.5, 'blue', 6], [-8, 2, 1.1, 'deep', 2], [8, -3, .5, 'blue', 1],
];
// st = { flip(i, j, d, r) 0…1 (1 = turned to blue), rise(order, i) 0…1, L: shadow direction, glow: [X, Z, r, a], items: [{ z, draw(C) }], night 0…1 }
export function gameBoard(ctx, t, C, st = {}) {
  const c = [[-GW, GD], [GW, GD], [GW, -GD], [-GW, -GD]].map(([x, z]) => C.p(x, 0, z)), th = .55 * S, low = [[GW, -GD], [-GW, -GD]].map(([x, z]) => C.p(x, -th, z)), k0 = c[3][2], big = k0 > .5, top = poly(c);
  // the slab has a front edge as soon as we do not look from straight above
  if (low[0][1] > c[2][1] + .5) { const f = poly([c[3], c[2], low[0], low[1]]); fill(ctx, f, grad(ctx, 0, c[2][1], 0, low[0][1], '#22347f', '#0c1340')); if (big) { ctx.save(); ctx.globalAlpha *= .4; fill(ctx, f, pat('#070b28', 5)); ctx.restore(); } line(ctx, [c[3], c[2]], '#7f9be6', Math.max(1, 2 * k0), { a: .8 }); const sL = [c[0], c[3], low[1], C.p(-GW, -th, GD)], sR = [c[2], c[1], C.p(GW, -th, GD), low[0]]; if (area(sL) < 0 ? false : area([c[3], c[0], C.p(-GW, -th, GD), low[1]]) > 0) fill(ctx, poly(sL), '#152058'); if (area(sR) > 0) fill(ctx, poly(sR), '#111b4c'); }
  fill(ctx, top, st.recess || '#0b1238');
  // tiles: one path per tint, turning tiles one by one
  const flat = [[], [], [], []], cr = [[], [], [], []], turning = []; for (const q of TR) { const u = st.flip ? st.flip(q) : 1; if (u >= 1) flat[(q.k * 4) | 0].push(q); else if (u <= 0) cr[(q.k * 4) | 0].push(q); else turning.push([q, u]); }
  const g = st.gap ?? .018, quadT = (q) => [[q.i + g, q.j + 1 - g], [q.i + 1 - g, q.j + 1 - g], [q.i + 1 - g, q.j + g], [q.i + g, q.j + g]].map(([x, z]) => C.p(x * S, 0, z * S)), batch = (list, col) => { if (!list.length) return; ctx.beginPath(); for (const q of list) poly(quadT(q))(ctx); ctx.fillStyle = col; ctx.fill(); };
  const dk = st.night ?? 0; flat.forEach((l, i) => batch(l, mixc(TINT[i], '#0d1546', dk))); cr.forEach((l, i) => batch(l, mixc(CREAMT[i], '#fbf2d2', st.plain ?? 0)));
  // near tiles get a lit upper edge
  if (big && flat.some((l) => l.length)) { ctx.save(); ctx.globalAlpha *= .5 * (1 - .5 * dk); ctx.strokeStyle = TTOP; ctx.lineWidth = Math.max(.8, 1.1 * k0); ctx.beginPath(); for (const l of flat) for (const q of l) { const p = quadT(q); if (p[0][2] < .7) continue; ctx.moveTo(p[3][0], p[3][1]); ctx.lineTo(p[0][0], p[0][1]); ctx.lineTo(p[1][0], p[1][1]); } ctx.stroke(); ctx.restore(); }
  for (const [q, u] of turning) { const a = Math.PI * u, cy = Math.cos(a) * .5, sy = Math.sin(a) * .5, X0 = (q.i + g) * S, X1 = (q.i + 1 - g) * S, Zm = (q.j + .5) * S, f = 1 - 2 * g, pts = [C.p(X0, sy * S * f, Zm + cy * S * f), C.p(X1, sy * S * f, Zm + cy * S * f), C.p(X1, -sy * S * f, Zm - cy * S * f), C.p(X0, -sy * S * f, Zm - cy * S * f)]; const front = u < .5, col = front ? mixc(CREAMT[(q.k * 4) | 0], '#b99f74', Math.sin(a) * .8) : mixc(TINT[(q.k * 4) | 0], '#7fa0ff', Math.sin(a) * .55); fill(ctx, poly(pts), col); line(ctx, [pts[0], pts[1]], front ? '#fffef0' : '#a9c0ff', 1.6, { a: .8 }); }
  if (big) { const o = C.p(0, 0, 0); clipTo(ctx, top, () => { ctx.save(); ctx.globalAlpha *= .34; ctx.translate(Math.round(o[0]) % 256, Math.round(o[1]) % 256); ctx.fillStyle = pat('#080e36', 4); ctx.globalAlpha *= flat.reduce((a, l) => a + l.length, 0) / 180; ctx.fillRect(-900, -900, 3800, 3000); ctx.restore(); }); }
  if (st.under) clipTo(ctx, top, () => st.under(C));
  // shadows of all blocks as one shape
  const rs = st.rise || (() => 1), L = st.L || [.9, -.35], B = BLOCKS.map(([i, j, h, m, o]) => ({ i, j, h: h * Math.max(0, rs(o, i, j)), m })).filter((b) => b.h > .01), extra = st.shadows || [];
  ctx.save(); ctx.beginPath(); top(ctx); ctx.clip(); ctx.beginPath(); for (const b of B) boxShadow(C, b.i * S, (b.i + 1) * S, b.j * S, (b.j + 1) * S, b.h * S, L)(ctx); for (const e of extra) boxShadow(C, ...e, L)(ctx); ctx.globalAlpha *= .55; ctx.fillStyle = '#080d33'; ctx.fill(); ctx.restore();
  // blocks and things, far to near, outside to inside
  const cxw = C.q.x / S, list = [...B.map((b) => ({ z: b.j + .5, x: Math.abs(b.i + .5 - cxw), draw: () => box(ctx, C, (b.i + .02) * S, (b.i + .98) * S, (b.j + .02) * S, (b.j + .98) * S, 0, b.h * S, BLOCK[b.m]) })), ...(st.items || []).map((e) => ({ x: -1, ...e }))].sort((a, b) => b.z - a.z || b.x - a.x);
  for (const e of list) e.draw(C); return { top, c };
}
// a panel that turns on its post: q = { x, z, y (middle), w, h, a (angle in turns) }, on(ctx, w, h, side) paints in units of 100 = 1 tile
export function turnSign(ctx, C, q, on) {
  const a = q.a * Math.PI, ca = Math.cos(a), sa = Math.sin(a), hw = q.w / 2, P3 = (u, y, d = 0) => C.p((q.x + u * ca + d * sa) * S, y * S, (q.z + u * sa - d * ca) * S), k = C.p(q.x * S, q.y * S, q.z * S)[2];
  // post
  const p0 = C.p(q.x * S, 0, q.z * S), p1 = C.p(q.x * S, (q.y + q.h / 2 + .16) * S, q.z * S), pw = .085 * S * k; solid(ctx, poly([[p0[0] - pw, p0[1]], [p0[0] + pw, p0[1]], [p1[0] + pw, p1[1]], [p1[0] - pw, p1[1]]]), { fill: '#6b4a3a', light: [-1, -.2], lit: '#c69a66', litW: pw * .9, shade: '#2f1d2c', shadeW: pw * 1.2 }); fill(ctx, ell(p0[0], p0[1], pw * 2.2, pw * .7), rgba('#080d33', .5)); solid(ctx, circ(p1[0], p1[1], pw * 1.5), { fill: '#e2a13f', light: [-.6, -.8], lit: '#ffe19a', litW: pw, shade: '#8c5224', shadeW: pw });
  const y0 = q.y - q.h / 2, y1 = q.y + q.h / 2, back = area([P3(-hw, y1), P3(hw, y1), P3(hw, y0), P3(-hw, y0)]) < 0, s = back ? -1 : 1, f = [P3(-hw * s, y1), P3(hw * s, y1), P3(hw * s, y0), P3(-hw * s, y0)], th = .1, edge = [P3(hw * s, y1), P3(hw * s, y1, th * s), P3(hw * s, y0, th * s), P3(hw * s, y0)], edge2 = [P3(-hw * s, y1), P3(-hw * s, y1, th * s), P3(-hw * s, y0, th * s), P3(-hw * s, y0)];
  for (const e of [edge, edge2]) fill(ctx, poly(e), '#4a2e2c'); const wpx = Math.hypot(f[1][0] - f[0][0], f[1][1] - f[0][1]); if (wpx < 3) return;
  ctx.save(); const W = q.w * 100, H = q.h * 100; ctx.transform((f[1][0] - f[0][0]) / W, (f[1][1] - f[0][1]) / W, (f[3][0] - f[0][0]) / H, (f[3][1] - f[0][1]) / H, f[0][0], f[0][1]);
  fill(ctx, rrect(0, 0, W, H, 7), '#6b4632'); fill(ctx, rrect(3, 3, W - 6, H - 6, 5), '#8f6041'); const dk = 1 - Math.abs(ca); fill(ctx, rrect(9, 9, W - 18, H - 18, 3), grad(ctx, 0, 0, W, H, mixc('#fffbe2', '#8d7a5c', dk * .8), [.5, mixc('#fbf0cf', '#7f6c50', dk * .8)], [1, mixc('#e8d3a2', '#5f4e3e', dk * .8)])); clipTo(ctx, rrect(9, 9, W - 18, H - 18, 3), () => { speck(ctx, W, H, W * .4, H * .4, '#c9a978', .5); on(ctx, W, H, back ? 1 : 0); }); ctx.restore();
}
// a button on a pedestal. down 0…1, kind 'dome' | 'key'
export function pedestal(ctx, C, x, z, down, o = {}) {
  const w = .22, h = 1; box(ctx, C, (x - w) * S, (x + w) * S, (z - w) * S, (z + w) * S, 0, h * S, BLOCK.deep); box(ctx, C, (x - w - .05) * S, (x + w + .05) * S, (z - w - .05) * S, (z + w + .05) * S, h * S, (h + .07) * S, BLOCK.blue);
  const [px, py, k] = C.p(x * S, (h + .07) * S, z * S), r = .2 * S * k, ry = r * Math.max(.16, C.s), hh = (.24 - .15 * down) * S * k, col = o.col || { fill: '#f1a52f', lit: '#ffe39a', shade: '#9c5a22' };
  fill(ctx, ell(px, py, r * 1.16, ry * 1.16), '#0a103a'); if (o.dome === false) return [px, py - hh, k]; const sh = o.kind === 'key' ? rrect(px - r * .95, py - hh, r * 1.9, hh + ry * .6, r * .28) : (c, dx = 0, dy = 0) => { c.moveTo(px - r + dx, py + dy); c.bezierCurveTo(px - r + dx, py - hh * 1.32 + dy, px + r + dx, py - hh * 1.32 + dy, px + r + dx, py + dy); c.ellipse(px + dx, py + dy, r, ry, 0, 0, Math.PI); c.closePath(); };
  solid(ctx, sh, { fill: col.fill, light: [-.6, -.8], lit: col.lit, litW: r * .5, litA: 1, shade: col.shade, shadeW: r * .7 }); if (o.kind === 'key') line(ctx, [[px - r * .7, py - hh + r * .16], [px + r * .7, py - hh + r * .16]], '#ffffff', Math.max(1, r * .06), { a: .6 });
  if (down > 0) glow(ctx, px, py - hh * .5, r * 4, '#ffb84a', .5 * down); return [px, py - hh, k];
}
// the outline of that dome with radius r: m = 0 a ball, 1 the button; low = height of the lower half (parts of r)
export const domeAt = (x, y, r, m, low) => { const n = 56, p = []; for (let i = 0; i <= n; i++) { const s = i / n, X = -1 + 2 * (3 * s * s - 2 * s * s * s); p.push([x + r * X, y - r * lerp(Math.sqrt(Math.max(0, 1 - X * X)), 4.752 * s * (1 - s), m)]); } for (let i = 1; i < n; i++) { const a = Math.PI * i / n; p.push([x + r * Math.cos(a), y + r * low * Math.sin(a)]); } return poly(p); };
// quick presses: 0…1 down at every time of the list
export const pumps = (t, list) => { let v = 0; for (const a of list) v = Math.max(v, E.outC(seg(t, a, a + .09)) * (1 - E.sio(seg(t, a + .12, a + .3)))); return v; };

// =====================================================================================================================
// "you" on a chair from behind, hands go up and fold behind the head (2.08). (x, y) = middle of the chair back, k = height / 100. up 0…1 arms, look = head tips back
// =====================================================================================================================
export function loungeBack(ctx, x, y, k, t, o = {}) {
  const up = o.up ?? 0, L = o.light || [0, -1], C = K.COAT, soft = { soft: .85, grain: .3 }, br = breath(t * .8) * .7, sw = .5 * sway(t, 1, .7) * (o.sway ?? 1), dn = 2.4 * E.sio(up), M = (p) => p.map(([a, b, c]) => { const q = [x + a * k, y + b * k]; if (c) q.push(1); return q; }), sk = K.SKIN.you;
  const S1 = (sh, m, w = 1, e = {}) => solid(ctx, sh, { fill: m.fill, light: L, lit: m.lit, litW: 7 * k * w, litA: .8, shade: m.shade, shadeW: 9 * k * w, shadeA: .9, ...soft, ...e });
  const yS = -21.5 + dn - br, hx = sw * 1.2, hy = -39 + dn * 1.5 - br * 1.1;   // shoulders, head
  // trunk
  S1(blob(M([[-9, yS - 1, 1], [-13.4, yS + 4.6], [-17.4, yS + 20], [-18.6, 22, 1], [18.6, 22, 1], [17.4, yS + 20], [13.4, yS + 4.6], [9, yS - 1, 1]]), .9), C, 1.2, { inside: () => { const m = hx * .4; ctx.save(); ctx.globalAlpha *= .5; fill(ctx, poly(M([[-30, -40], [m, -40], [m * 1.2, 24], [-30, 24]])), grad(ctx, x + m * k, 0, x - 18 * k, 0, C.shade, rgba(C.shade, .1))); ctx.restore(); line(ctx, M([[m, yS + 2], [m * 1.2, 22]]), C.dark, .5 * k, { a: .5 }); } });
  const arm = (s) => { const sh = [s * 11.6, yS + 4.4], el0 = [s * 19.6, yS + 21], wr0 = [s * 14.6, yS + 37], el1 = [s * 27.4, hy + 1.6 + sway(t, 2 + s, .8) * 1.1], wr1 = [s * 10.2 + hx, hy + 6.6], u = E.sio(up), ang = (a, b, v) => lerp(a, b, v), a0 = Math.atan2(el0[1] - sh[1], (el0[0] - sh[0]) * s), a1 = Math.atan2(el1[1] - sh[1], (el1[0] - sh[0]) * s), l0 = Math.hypot(el0[0] - sh[0], el0[1] - sh[1]), l1 = Math.hypot(el1[0] - sh[0], el1[1] - sh[1]), aa = ang(a0, a1, E.sio(clamp(u * 1.25))), l = lerp(l0, l1, u), el = [sh[0] + Math.cos(aa) * l * s, sh[1] + Math.sin(aa) * l], b0 = Math.atan2(wr0[1] - el0[1], (wr0[0] - el0[0]) * s), b1 = Math.atan2(wr1[1] - el1[1], (wr1[0] - el1[0]) * s), bb = ang(b0, b1 < b0 - Math.PI ? b1 + TAU : b1 > 0 && b0 > 0 ? b1 : b1 + (b1 < -1.8 ? 0 : 0), u), m0 = Math.hypot(wr0[0] - el0[0], wr0[1] - el0[1]), m1 = Math.hypot(wr1[0] - el1[0], wr1[1] - el1[1]), m = lerp(m0, m1, u); return { sh, el, wr: [el[0] + Math.cos(bb) * m * s, el[1] + Math.sin(bb) * m] }; };
  const A = [-1, 1].map(arm), sleeve = (a, s, part) => { const f = part ? limb(M([a.el, [lerp(a.el[0], a.wr[0], .52), lerp(a.el[1], a.wr[1], .52)], a.wr]), [5.7 * k, 5.3 * k, 4.6 * k], { capB: .2 }) : limb(M([a.sh, [lerp(a.sh[0], a.el[0], .5), lerp(a.sh[1], a.el[1], .5) + .8], a.el]), [6 * k, 6 * k, 5.7 * k]); S1(f, C, .8, { light: [L[0] + s * .3, L[1]] }); if (part) { const d = Math.hypot(a.wr[0] - a.el[0], a.wr[1] - a.el[1]), ux = (a.wr[0] - a.el[0]) / d, uy = (a.wr[1] - a.el[1]) / d; line(ctx, M([[a.wr[0] - ux * 2.4 - uy * 4.5, a.wr[1] - uy * 2.4 + ux * 4.5], [a.wr[0] - ux * 2.4 + uy * 4.5, a.wr[1] - uy * 2.4 - ux * 4.5]]), C.seam, .5 * k, { a: .7 }); } };
  const u = up, raised = A[0].wr[1] < yS + 8;
  A.forEach((a, i) => sleeve(a, i ? 1 : -1, 0)); if (!raised) A.forEach((a, i) => { const s = i ? 1 : -1; hand2(a, s); sleeve(a, s, 1); });
  // hood and head
  const hair = { fill: '#0f1540', lit: '#2b3c86', shade: '#05081e' }; solid(ctx, blob(M(Array.from({ length: 12 }, (_, i) => { const a = i / 12 * TAU - Math.PI / 2, low = Math.max(0, Math.sin(a)); return [hx + Math.cos(a) * (7.75 - low * .9), hy + Math.sin(a) * (7.9 + low * .3)]; })), 1.05), { fill: hair.fill, light: [L[0], -.7], lit: hair.lit, litW: 5 * k, litA: .7, shade: hair.shade, shadeW: 7 * k, ...soft, rim: '#ffe9a6', rimW: .5 * k, rimA: .7 * (o.rimA ?? 1) });
  S1(blob(M([[hx - 9.6, yS - 6], [hx - 4, yS - 8.4], [hx + 4, yS - 8.4], [hx + 9.6, yS - 6], [hx * .6 + 11.6, yS - 1.4], [hx * .4 + 8.2, yS + 3], [hx * .3 + 2.4, yS + 5.6], [hx * .3 - 2.4, yS + 5.6], [hx * .4 - 8.2, yS + 3], [hx * .6 - 11.6, yS - 1.4]]), .95), C, .7);
  function hand2(a, s) { const d = Math.atan2(a.wr[1] - a.el[1], a.wr[0] - a.el[0]), p = (q) => xf(q, { x: x + a.wr[0] * k, y: y + a.wr[1] * k, s: k, r: d }); const sd = s * (Math.cos(d) * s < 0 ? 1 : -1);
    solid(ctx, blob(p([[-1, -3.4], [3.4, -4], [7, -3.2], [9.6, -1], [9.4, 1.4], [6.6, 3.4], [2, 3.8], [-1, 3.2]]), 1), { fill: sk.fill, light: L, lit: sk.lit, litW: 3 * k, shade: sk.shade, shadeW: 3.4 * k, ...soft }); for (const v of [-1.6, .1, 1.8]) line(ctx, p([[4.6, v], [9 - Math.abs(v) * .5, v * .9]]), sk.shade, .45 * k, { a: .6 }); }
  if (raised) A.forEach((a, i) => { const s = i ? 1 : -1; hand2(a, s); }); if (raised) A.forEach((a, i) => sleeve(a, i ? 1 : -1, 1));
  if (o.chair !== false) K.chair(ctx, x, y, 1.2 * k * 100 / 560 * (o.cs ?? 1), { m: { fill: '#1a2662', lit: '#5a78d0', shade: '#080c2a', rim: '#8fa9f2' }, light: [0, -1] });
  return { head: [x + hx * k, y + hy * k] };
}

// ---------- a picture seen through a SHAPE both shots share; the shape grows over the whole picture. outline(g) → shape in B's coordinates, g = 1 … max ----------
export function through(ctx, u, QA, QB, dA, dB, outline, o = {}) {
  const [o0, o1] = o.open || [.2, .85], v = seg(u, o0, o1), g = Math.exp(Math.log(o.max ?? 14) * (E.in(v) * .55 + .45 * v));
  K.match(ctx, u, QA, QB, dA, (c) => { c.save(); if (u < o1) { c.beginPath(); outline(g)(c); c.clip(); } dB(c); c.restore(); }, { clip: false, ease: o.ease || E.ioC, open: [2, 3], fade: o.fade ?? .16 });
}

// =====================================================================================================================
// THE SCOREBOARD (2.06 – 2.08). Drawn with a flat camera C, all in lines and shapes, so it stays sharp when the camera flies into one lamp
// =====================================================================================================================
export const SB = { x0: 150, y0: 92, w: 1620, h: 700, r: 15.5, p: 42, lampX: [500, 1312], lampY: 250 };
export const lampAt = (side, c, r) => [SB.lampX[side] + c * SB.p, SB.lampY + r * SB.p];
const LAMPS = (() => { const g = prng(77), o = []; for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) o.push({ r, c, k: g(), d: (9 - r) * .72 + c * .28 + g() * .8 }); return o; })();
// st = { you: lamps lit (time offset function i → 0…1), half: 0…1 light in the upper half of the one lamp, nudge }
export function scoreboard(ctx, t, C, st = {}) {
  const z = C.z, R = (x, y, w, h, r) => rrect(C.X(x), C.Y(y), w * z, h * z, r * z), px = (v) => Math.max(.7, v * z);
  for (const x of [470, 1450]) solid(ctx, rrect(C.X(x - 26), C.Y(SB.y0 + SB.h - 10), 52 * z, 1500 * z, 2), { fill: '#17235e', light: [-1, 0], lit: '#4766ba', litW: 14 * z, shade: '#080c2a', shadeW: 24 * z });
  // body with frame, light rail on top
  const body = R(SB.x0, SB.y0, SB.w, SB.h, 26); solid(ctx, body, { fill: '#16215a', light: [-.3, -1], lit: '#5673c9', litW: 16 * z, shade: '#080c2b', shadeW: 60 * z }); wire(ctx, R(SB.x0 + 12, SB.y0 + 12, SB.w - 24, SB.h - 24, 18), '#3b57ad', px(2.4), .8);
  for (const [i, x] of [[0, 180], [1, 966]]) { const p = R(x, 128, 774, 590, 14); fill(ctx, p, grad(ctx, 0, C.Y(128), 0, C.Y(718), '#0a1038', '#0c1444')); wire(ctx, p, '#2b3f8f', px(2), .9); const L = i ? st.half ?? 0 : st.lit ?? 0; if (L > 0) clipTo(ctx, p, () => glow(ctx, C.X(i ? SB.lampX[1] : 700), C.Y(i ? SB.lampY : 440), (i ? 300 : 620) * z, i ? '#1b86b4' : '#d98a2a', (i ? .55 : .34) * L)); }
  for (let i = 0; i < 9; i++) fill(ctx, circ(C.X(SB.x0 + 60 + i * (SB.w - 120) / 8), C.Y(SB.y0 + SB.h - 34), 4.5 * z), '#4a66bb');
  // sockets and lamps
  for (const s of [0, 1]) { ctx.beginPath(); for (const q of LAMPS) { const [x, y] = lampAt(s, q.c, q.r); circ(C.X(x), C.Y(y), SB.r * z)(ctx); } ctx.fillStyle = '#060a26'; ctx.fill(); ctx.strokeStyle = '#33479b'; ctx.lineWidth = px(1.8); ctx.stroke(); }
  if (st.you) { const spr = plate('sbLamp', 128, 128, (c) => { c.fillStyle = gradR(c, 64, 64, 62, [0, rgba('#ffcf70', .95)], [.26, rgba('#ff9f2e', .5)], [.6, rgba('#d4761f', .16)], [1, rgba('#d4761f', 0)]); c.beginPath(); c.arc(64, 64, 62, 0, 7); c.fill(); }), on = []; for (const q of LAMPS) { const u = st.you(q.d, q.k); if (u <= 0) continue; on.push([q, u]); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g0 = ctx.globalAlpha; for (const [q, u] of on) { const [x, y] = lampAt(0, q.c, q.r), r = 40 * z, X = C.X(x), Y = C.Y(y); if (X < -r || X > 1920 + r) continue; ctx.globalAlpha = g0 * .62 * u; ctx.drawImage(spr, X - r, Y - r, 2 * r, 2 * r); } ctx.restore();
    for (const [q, u] of on) { const [x, y] = lampAt(0, q.c, q.r), X = C.X(x), Y = C.Y(y), r = SB.r * .86 * z * lerp(.6, 1, u); ctx.save(); ctx.globalAlpha *= u * (.92 + .08 * Math.sin(t * (3 + q.k * 5) + q.k * 9)); fill(ctx, circ(X, Y, r), '#ffc85c'); fill(ctx, circ(X - r * .12, Y - r * .16, r * .6), '#fff3c4'); ctx.restore(); } }
  const h = st.half ?? 0; if (h > 0) { const [x, y] = lampAt(1, 0, 0), X = C.X(x), Y = C.Y(y), r = SB.r * .9 * z; ctx.save(); ctx.globalAlpha *= h; ctx.save(); ctx.beginPath(); ctx.rect(X - r * 5, Y - r * 5, r * 10, r * 5); ctx.clip(); glow(ctx, X, Y, r * 4.6, '#2aa5d4', .9); ctx.restore(); clipTo(ctx, (c) => c.rect(X - r * 1.2, Y - r * 1.2, r * 2.4, r * 1.2), () => { fill(ctx, circ(X, Y, r), '#8fe6ff'); fill(ctx, circ(X, Y - r * .1, r * .68), '#eafcff'); }); line(ctx, [[X - r, Y], [X + r, Y]], '#d8f7ff', px(1.4)); ctx.restore(); }
}
// rows of empty seats, from behind, dark; y = floor line of the row, s = scale
export function seats(ctx, y, s, dx, col, lit, a = 1) { ctx.save(); ctx.globalAlpha *= a; const w = 92 * s; ctx.beginPath(); for (let x = -w * 3 + ((dx % w) + w) % w; x < 1920 + w * 3; x += w) ctx.roundRect(x + 6 * s, y - 74 * s, w - 12 * s, 78 * s, [20 * s, 20 * s, 4 * s, 4 * s]); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = lit; ctx.lineWidth = 2.2 * s; ctx.globalAlpha *= .55; ctx.beginPath(); for (let x = -w * 3 + ((dx % w) + w) % w; x < 1920 + w * 3; x += w) { ctx.moveTo(x + 8 * s, y - 40 * s); ctx.arcTo(x + 8 * s, y - 72 * s, x + 40 * s, y - 72 * s, 18 * s); ctx.lineTo(x + w - 28 * s, y - 72 * s); } ctx.stroke(); ctx.restore(); }

// ---------- a small lantern, held by its ring: (x, y) = the ring ----------
export function lantern(ctx, x, y, s, t, o = {}) {
  const on = o.on ?? 1, a = (o.swing ?? 1) * .09 * sway(t, o.ph ?? 0, 1.7), M = (p) => xf(p, { x, y, s, r: a }), f = .9 + .1 * flick(t, o.ph ?? 0), c = M([[0, 34]])[0]; if (on > 0) { glow(ctx, c[0], c[1], (o.gr ?? 190) * s, o.col || '#e8932f', (o.ga ?? .5) * on * f); }
  const top = M([[-9, 15], [9, 15], [12, 19], [-12, 19]]), body = M([[-10, 19], [10, 19], [12, 48], [-12, 48]]), base = M([[-13, 48], [13, 48], [13, 53], [-13, 53]]); wire(ctx, circ(...M([[0, 7]])[0], 7 * s), '#b98a4a', 2.2 * s); fill(ctx, poly(body), on > 0 ? grad(ctx, ...body[0], ...body[3], '#ffe7a8', [.55, '#ffc75a'], [1, '#e08c2c']) : '#141d52'); if (on > 0) fill(ctx, ell(c[0], c[1] + 2 * s, 4.4 * s, 8.4 * s * f, a), '#fffbe2');
  for (const q of [-4.4, 4.4]) line(ctx, M([[q, 19], [q * 1.2, 48]]), '#3a2734', 1.6 * s); fill(ctx, poly(top), '#4a3140'); fill(ctx, poly(base), '#4a3140'); line(ctx, [top[0], top[1]], '#c79a5e', 1.4 * s, { a: .8 }); return c;
}

// =====================================================================================================================
// THE BEACH (2.09 and 2.25). Ground plane y = 0; the line lies at Z = 0, the sea beyond Z ≈ 1400. F = 900, seen from a dune
// =====================================================================================================================
export const BQ = { x: 0, y: 0, z: 0, D: 900, F: 900, phi: 23.4, yaw: 0, cx: 960, cy: 592 };
const BPAT = [['b', 0, 78], ['b', 104, 150], ['o', 196], ['b', 226, 330], ['w', 356, 452], ['b', 480, 520], ['b', 546, 668], ['o', 706], ['o', 744], ['b', 774, 838], ['w', 864, 930], ['b', 956, 1090]], BROWS = [1130, 900, 694, 508, 342, 192];
const RIPPLE = (() => { const r = prng(411), o = []; for (let z = 1330; z > -470; z -= 34 + r() * 52) o.push({ z, a: r() * 6, b: r() * 6, k: .5 + r() * .5, x0: -1900 + r() * 1500, w: 900 + r() * 2200 }); return o; })();
const LET = { O: [[[.36, 0], [.14, .1], [.02, .36], [.02, .66], [.16, .92], [.37, 1], [.58, .9], [.7, .64], [.7, .35], [.57, .09], [.36, 0]]], U: [[[.03, 0], [.03, .34], [.04, .66], [.15, .92], [.33, 1], [.51, .92], [.62, .66], [.63, .34], [.63, 0]]], R: [[[.05, 1], [.05, 0]], [[.05, .02], [.32, .01], [.52, .1], [.57, .27], [.5, .44], [.32, .52], [.05, .53]], [[.3, .53], [.62, 1]]], S: [[[.52, .15], [.42, .04], [.27, 0], [.12, .06], [.05, .2], [.1, .36], [.28, .47], [.45, .58], [.53, .75], [.46, .92], [.28, 1], [.11, .96], [0, .83]]] };
const LETP = (() => { const o = []; let x = 0; for (const ch of 'OURS') { for (const s of LET[ch]) { const c = s.length > 2 ? curveOpen(s, 7) : [s[0], [(s[0][0] + s[1][0]) / 2, (s[0][1] + s[1][1]) / 2], s[1]]; o.push(c.map(([a, b]) => [x + a, b])); } x += { O: .72, U: .66, R: .62, S: .53 }[ch] + .27; } return { S: o, w: x - .27 }; })();
// st = { rows: 0…6 printed so far, disc: { x, y, r, on, think }, lineX: how far the line is drawn, glow: 0…1 light in the line, ours 0…1, notch: 0…9, sea: Z of the water's edge, washed: Z up to which the sand is smooth again, warm: [X, Z, a], figure(C) }
// the edge of the water at even steps over the picture
const across = (e) => { let j = 0; return Array.from({ length: 49 }, (_, i) => { const x = -240 + i * 50; while (j < e.length - 2 && e[j + 1][0] < x) j++; const a = e[j], b = e[j + 1]; return [x, lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0] || 1))]; }); };
export const NX = (i) => -700 + i * 132;   // place of the month marks on the line
export function beach(ctx, t, C, st = {}) {
  const hz = C.p(0, 0, 90000)[1], X0 = -1920, W3 = 5760, edge = st.sea ?? 1400, G = (x, z) => C.p(x, 0, z), D = st.disc, washed = st.washed ?? 1e6;
  ctx.fillStyle = grad(ctx, 0, hz - 420, 0, hz, '#070a26', [.6, '#0d1d58'], [1, '#1d4490']); ctx.fillRect(X0, -1080, W3, hz + 1080); K.stars(ctx, t, { a: .75, hide: (x, y) => y > hz - 14 });
  if (D) { glow(ctx, D.x, D.y, D.r * 3.4, '#1b86b4', .55 * D.on); ctx.save(); ctx.beginPath(); ctx.rect(X0, -1080, W3, hz + 1080); ctx.clip(); K.machine(ctx, D.x, D.y, D.r, t, { on: D.on, think: D.think ?? 0 }); ctx.restore(); }
  // sea with the light of the disc on it
  const sh = G(0, 1400)[1]; ctx.fillStyle = grad(ctx, 0, hz, 0, sh + 40, '#0b2664', [.5, '#123a82'], [1, '#1d57a4']); ctx.fillRect(X0, hz, W3, 1400); line(ctx, [[X0, hz], [X0 + W3, hz]], '#6fa6e6', 1.6, { a: .5 });
  if (D) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { const u = (i + ((t * .22) % 1)) / 26, y = lerp(hz + 3, sh + 6, u ** 1.35), w = D.r * (.34 + 1.15 * u) * (.62 + .38 * Math.sin(i * 2.3 + t * 1.7)); line(ctx, [[D.x - w + 16 * Math.sin(i + t), y], [D.x + w + 16 * Math.sin(i * 1.7 + t), y]], '#54c7ee', 2 + 3.4 * u, { a: .34 * D.on * Math.sin(Math.PI * Math.min(1, u * 1.1 + .06)) }); } ctx.restore(); }
  // sand
  const y1 = G(0, 0)[1], bot = 1500, rim = (z, amp = 30, ph = 0) => Array.from({ length: 41 }, (_, i) => { const x = lerp(-3600, 3600, i / 40); return G(x, z + amp * Math.sin(x * .0021 + ph) + amp * .5 * Math.sin(x * .0057 + ph * 2.1)); });
  const shore = rim(1400, 34, .6), sand = poly([...shore, [3840, bot], [-1920, bot]]); fill(ctx, sand, grad(ctx, 0, sh, 0, 1080, '#34468f', [.2, '#4b509a'], [.33, '#6d649f'], [.52, '#a88c93'], [.8, '#b99a8c'], [1, '#86708a']));
  clipTo(ctx, sand, () => {
    ctx.save(); ctx.globalAlpha *= .34; const o = G(0, 0); ctx.translate(Math.round(o[0]) % 256, Math.round(o[1]) % 256); ctx.fillStyle = pat('#2a2a68', 4); ctx.fillRect(-2300, sh - 700, 6400, 2400); ctx.restore();
    if (st.warm) { const g = G(st.warm[0], st.warm[1]), a = st.warm[2]; ctx.save(); ctx.globalAlpha *= a; speckR(ctx, g[0], g[1] + 120, 0, 900, '#ffd08a', .62, { sy: .36, soft: .75, grain: .5 }); ctx.restore(); }
    if (D) { ctx.save(); ctx.globalAlpha *= .5 * D.on; speckR(ctx, D.x, sh, 0, 1000, '#4a8fe0', .55, { sy: .2, soft: .8, grain: .4 }); ctx.restore(); }
    for (const r of RIPPLE) { const p = Array.from({ length: 24 }, (_, i) => { const x = r.x0 + r.w * i / 23; return G(x, r.z + 13 * Math.sin(x * .006 + r.a) + 7 * Math.sin(x * .017 + r.b)); }), k = p[0][2]; line(ctx, p, '#2b2a66', 3.4 * k, { a: .13 * r.k }); line(ctx, p.map(([x, y]) => [x, y + 3.2 * k]), '#ffe9c4', 1.8 * k, { a: .12 * r.k }); }
    // printed rows: always the same signs
    const n = st.rows ?? 0; if (n > 0) for (let i = 0; i < 6; i++) { const u = clamp(n - i); if (u <= 0 || BROWS[i] > washed) continue; const rev = i % 2, z = BROWS[i], x0 = -545 * 1.62, sc = 1.62; for (const q of BPAT) { const a = x0 + q[1] * sc, b = x0 + (q[2] ?? q[1] + 24) * sc, at = (a - x0) / (1090 * sc), full = rev ? 1 - at : at; if (u < full) continue; const v = clamp((u - full) * 9), hh = 17; const mark = (dy, col, al, lw) => { ctx.save(); ctx.globalAlpha *= al * v; if (q[0] === 'b') fill(ctx, poly([G(a, z + hh), G(b, z + hh), G(b, z - hh), G(a, z - hh)].map((p) => [p[0], p[1] + dy * p[2]])), col); else if (q[0] === 'o') { const c = G(a, z); ctx.beginPath(); ell(c[0], c[1] + dy * c[2], 17 * c[2], 17 * c[2] * .42)(ctx); ctx.strokeStyle = col; ctx.lineWidth = lw * c[2]; ctx.stroke(); } else { const p = Array.from({ length: 17 }, (_, j) => { const x = lerp(a, b, j / 16), g = G(x, z + 15 * Math.sin(j / 16 * Math.PI * 5)); return [g[0], g[1] + dy * g[2]]; }); line(ctx, p, col, lw * G(a, z)[2]); } ctx.restore(); }; mark(3.4, '#d9dcff', .5, 11); mark(0, '#232863', .82, 11); } }
    // the line we draw, the light in it, its notches
    if (st.lineX != null && washed > 0) { const xe = st.lineX, pts = []; for (let x = -3300; x <= xe; x += 40) pts.push(G(x, 5 * Math.sin(x * .009) + 3 * Math.sin(x * .031))); if (pts.length > 1) { const e = G(xe, 0); pts.push(e); const k = 1.02; line(ctx, pts.map(([x, y]) => [x, y + 8 * k]), '#ffe6bd', 9 * k, { a: .7 }); line(ctx, pts, '#46305c', 17 * k, { a: .95 }); if (st.glow > 0) { line(ctx, pts, '#e0912f', 34 * k, { a: .22 * st.glow }); line(ctx, pts, '#ffcf7a', 9 * k, { a: .95 * st.glow }); } } }
    const nt = st.notch ?? -1; if (washed > 0 && nt > -1) for (let i = 0; i < 10; i++) { const u = E.back(clamp(nt - i + 1), 1.4); if (u <= 0) continue; const x = NX(i), big = i % 9 ? 64 : 88, a = G(x, 20), b = G(x, 20 + big * u); line(ctx, [[a[0] + 3, a[1] + 5], [b[0] + 3, b[1] + 5]], '#ffe6bd', 13, { a: .55 }); line(ctx, [a, b], '#46305c', 15); line(ctx, [a, b], '#ffcf7a', 5.5, { a: .9 }); }
    const ou = st.ours ?? 0; if (ou > 0) { const cap = st.ourCap ?? 162, xo = (st.ourX ?? 0) - LETP.w * cap / 2, zo = st.ourZ ?? -155, N = LETP.S.length; for (const pass of [0, 1, 2]) LETP.S.forEach((s, i) => { const u = clamp(ou * (N + 1.2) - i * 1.02, 0, 1), m = Math.max(1, Math.round(u * (s.length - 1))); if (u <= 0) return; const p = s.slice(0, m + 1).map(([a, b]) => G(xo + a * cap, zo - b * cap * 1.12)); const STEP = 9; for (let j = 0; j < p.length - 1; j += STEP) { const cut = p.slice(j, j + STEP + 1).filter((_, h) => zo - s[j + h][1] * cap * 1.12 <= washed); if (cut.length < 2) continue; const k = cut[cut.length >> 1][2]; if (pass === 0) line(ctx, cut.map(([x, y]) => [x + k, y + 4.6 * k]), '#ffe6bd', 18 * k); else if (pass === 1) line(ctx, cut, '#6b4a62', 18 * k); else line(ctx, cut.map(([x, y]) => [x - k, y - 2.4 * k]), '#46305c', 12.5 * k); } }); }
  });
  // water: a sheet with a foam edge, over everything on the sand
  const wv = st.noWater ? () => {} : (z, amp, ph, a, lead) => { const e = rim(z, amp, ph), far = [[3840, hz + 2], [-1920, hz + 2]], sheet = poly([...e, ...far]), k = G(0, z)[2]; ctx.save(); ctx.globalAlpha *= a; fill(ctx, sheet, grad(ctx, 0, hz, 0, e[20][1], '#0b2664', [.35, '#123a82'], [.8, '#2a6bbb'], [1, '#6fb2e4'])); clipTo(ctx, sheet, () => { if (D && !st.noGlint) glow(ctx, D.x, sh, 900, '#2aa5d4', .3 * D.on, { sy: .3 }); for (let i = 1; i < 5; i++) { const q = rim(z + (60 + i * i * 34) / Math.max(.6, k), amp * .8, ph + i * .8 + t * .2); line(ctx, q, '#a9d8f6', 2.4 * k, { a: .32 - i * .05 }); } }); foam(ctx, across(e), k * (.72 + .3 * (st.surge ?? 0)), t); ctx.restore(); };
  if (edge < 1399 || st.wet !== false) wv(Math.min(1400, edge) + 26 * Math.sin(t * .9), st.amp ?? 34, .6 + t * .12, 1);
  if (st.figure) st.figure(C);
}

// =====================================================================================================================
// THE NET (2.10, 2.12): the hills of amber lines on the wall of the interview, at the same place as in the clip
// =====================================================================================================================
const RIDGE = curveOpen([[-320, 780], [-200, 772], [0, 742], [100, 778], [230, 704], [360, 646], [520, 638], [660, 655], [880, 610], [1100, 520], [1330, 432], [1520, 408], [1740, 368], [1920, 354], [2240, 348]], 10);
export const ridgeY = (x) => { let i = 0; while (i < RIDGE.length - 2 && RIDGE[i + 1][0] < x) i++; const a = RIDGE[i], b = RIDGE[i + 1]; return lerp(a[1], b[1], clamp((x - a[0]) / (b[0] - a[0] || 1))); };
export const NET = { n: 11, m: 41 };
export const netAt = (i, j) => { const v = i / NET.n, x0 = -260 + j * 60, y0 = ridgeY(x0), x = x0 + (x0 - 960) * .22 * v + 26 * Math.sin(i * .8 + j * .37) * v + 12 * Math.sin(j * 1.9 + i), y = y0 + (1210 - y0) * v ** 1.08 + 30 * Math.sin(x0 * .0062 + i * .75) * Math.sin(Math.PI * Math.min(1, v * 1.4)) + 9 * Math.sin(j * 1.3 + i * 2.1); return [x, y]; };
// at(i, j) may be replaced by any other field of points of the same size (the quilt of 2.12)
export function net(ctx, at, o = {}) { const { n, m } = NET, u = o.u ?? 1, pts = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => at(i, j))); ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.strokeStyle = o.col || '#d9a437'; ctx.lineWidth = o.w ?? 4.6; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= n; i++) { const c = (o.rows ?? 1) * (n + 1); if (i > c) break; pts[i].forEach((p, j) => (j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); } for (let j = 0; j <= m; j++) { const q = clamp((o.cols ?? 1) * 1.6 - .6 * j / m), k = q * n; if (k <= 0) continue; ctx.moveTo(...pts[0][j]); for (let i = 1; i <= Math.ceil(k); i++) { const f = Math.min(1, k - i + 1), a = pts[i - 1][j], b = pts[i][j]; ctx.lineTo(lerp(a[0], b[0], f), lerp(a[1], b[1], f)); } } ctx.stroke(); ctx.restore(); return pts; }

// =====================================================================================================================
// A MAN FROM BEHIND, large (2.10, 2.29 …): cropped hair with a neckline, ears, neck, shirt collar, shoulders. (0, −96) = middle of the head, same scale as K.bustBack (head 116 high, shoulders 278 wide)
// o: { tilt, turn −1…1 (looks a little to one side), lights: [[dx, dy, col, k], …], m: cloth, hair, skin, raise: 0…1 left shoulder goes up with a lifted arm }
// =====================================================================================================================
export function manBack(ctx, x, y, s, t, o = {}) {
  const m = o.m || { fill: '#1c2560', lit: '#3f58b0', shade: '#070b2a', line: '#0a1034' }, sk = o.skin || K.SKIN.night, hm = o.hair || { fill: '#0b1034', lit: '#2c3f90', shade: '#04061a', line: '#2a3a80' }, LG = o.lights || [[-.95, .1, '#ffc46a', .95], [.6, -.8, '#93a9ee', .7]], b = breath(t, o.ph ?? 0) * 2.2, tl = (o.tilt ?? 0) + .012 * sway(t, 3 + (o.ph ?? 0)), tn = (o.turn ?? 0) * 7, up = (o.raise ?? 0) * 9;
  const R0 = o.r ?? 0, M = (p, r = 0, oy = 0) => xf(p.map((q) => [q[0], q[1] + oy]), { x, y, s, r: r + R0 }).map((q, i) => [q[0], q[1], p[i][2] ?? 1, p[i][3] ?? 0]), rims = (pts, w, k0 = 1) => { for (const [dx, dy, c, k] of LG) form(ctx, pts, { fill: null, light: [dx, dy], lit: c, litW: w * 5.5 * s, litA: .4 * k * k0, rim: c, rimW: Math.max(1.2, w * s), rimA: .95 * k * k0, grain: .55, soft: .35 }); };
  const hy = -b * 1.15, main = LG[0];
  // neck: a lit column with two soft folds
  const nk = curve(M([[-25, -64], [-27, -34], [-29, -14], [-42, 8], [42, 8], [29, -14], [27, -34], [25, -64]], tl * .6, -b), .8, 6); form(ctx, nk, { fill: sk.fill, light: [main[0], main[1]], lit: sk.lit, litW: 20 * s, litA: .8, shade: sk.shade, shadeW: 26 * s, inside: () => { for (const q of [[[-17, -20], [0, -16], [15, -19]], [[-13, -33], [0, -30], [12, -32]]]) line(ctx, curveOpen(M(q, tl * .6, -b).map((a) => [a[0], a[1]]), 6), sk.shade, 1.6 * s, { a: .5 }); } }); rims(nk, 1.6, .9);
  // shoulders and back
  const HM = o.hem ?? 480, bd = curve(M(o.arms === false ? [[-24, -22, .4], [-40, 2, 1], [-66, 15], [-101, 30 - up], [-119, 62 - up * .8], [-112, 140], [-107, 215], [-116, HM, 1, 1], [-40, HM + 7], [40, HM + 7], [116, HM, 1, 1], [107, 215], [112, 140], [119, 62], [101, 30], [66, 15], [40, 2, 1], [24, -22, .4]] : [[-24, -22, .4], [-40, 2, 1], [-64, 16], [-103, 33 - up], [-128, 70 - up * .8], [-139, 150], [-150, 480, 1, 1], [150, 480, 1, 1], [139, 150], [128, 70], [103, 33], [64, 16], [40, 2, 1], [24, -22, .4]], 0, -b), .95, 8);
  form(ctx, bd, { fill: m.fill, light: [0, -1], lit: m.lit, litW: 44 * s, litA: .55, shade: m.shade, shadeW: 62 * s, inside: () => { const L = (p, w, a) => line(ctx, curveOpen(M(p, 0, -b).map((q) => [q[0], q[1]]), 7), m.line, w * s, { a }); L([[0, 34], [1, 160], [0, HM]], 1.8, .55); L([[-124, 74], [-60, 60], [0, 57], [60, 60], [124, 74]], 1.8, .5); if (o.arms === false) { L([[-104, 218], [-50, 226], [0, 228], [50, 226], [104, 218]], 1.6, .4); L([[-1, HM - 74], [-3, HM - 30], [-9, HM + 8]], 2.6, .8); } else for (const k of [-1, 1]) { L([[k * 100, 52], [k * 108, 140], [k * 113, 290], [k * 117, 480]], 2.2, .65); L([[k * 96, 150], [k * 74, 176], [k * 40, 188]], 1.5, .32); } } }); rims(bd, 2.4);
  // ears lie behind the hair edge
  for (const k of [-1, 1]) { const w = k * (o.turn ?? 0), er = curve(M([[k * 47 + tn * .4, -101], [k * (57 - w * 3) + tn * .4, -104], [k * (61 - w * 4) + tn * .4, -92], [k * (57 - w * 3) + tn * .4, -76], [k * 48 + tn * .4, -70]], tl, hy), 1, 5); form(ctx, er, { fill: sk.fill, light: [k, -.4], lit: sk.lit, litW: 7 * s, shade: sk.shade, shadeW: 9 * s, inside: () => line(ctx, curveOpen(M([[k * 54 + tn * .4, -99], [k * 57 + tn * .4, -90], [k * 53 + tn * .4, -80]], tl, hy).map((q) => [q[0], q[1]]), 5), sk.shade, 1.8 * s, { a: .6 }) }); rims(er, 1.4); }
  // head with cropped hair: widest above the ears, a straight neckline
  const hp = curve(M([[0, -157], [29, -151], [47, -131], [54, -103], [51, -80], [43, -63], [31, -52, 1], [13, -47], [0, -49], [-13, -47], [-31, -52, 1], [-43, -63], [-51, -80], [-54, -103], [-47, -131], [-29, -151]].map(([a, c, w]) => [a + tn * clamp((-c - 40) / 90), c, w ?? 1]), tl, hy), 1, 7);
  form(ctx, hp, { fill: hm.fill, light: [main[0] * .6, -1], lit: hm.lit, litW: 34 * s, litA: .8, shade: hm.shade, shadeW: 40 * s, inside: () => { const cw = [tn * .9 + 4, -128]; for (let i = 0; i < 34; i++) { const a = i / 34 * TAU + .2, r0 = 5 + (i % 3) * 5, r1 = 30 + (i * 7 % 5) * 6, q = [0, .5, 1].map((v) => { const r = lerp(r0, r1, v), g = a + v * .5; return [cw[0] + Math.cos(g) * r * .82, cw[1] + Math.sin(g) * r * (Math.sin(g) > 0 ? 1.75 : .72)]; }); line(ctx, curveOpen(M(q, tl, hy).map((e) => [e[0], e[1]]), 6), hm.line, 1.5 * s, { a: .32 + .22 * (i % 3) }); } } }); rims(hp, 2.2);
  // collar: a stand-up band that folds over
  const cl = curve(M([[-44, 9], [-38, -7], [-24, -15], [0, -17], [24, -15], [38, -7], [44, 9], [24, 15], [0, 18], [-24, 15]], 0, -b), .95, 6); form(ctx, cl, { fill: mixc(m.fill, m.lit, .3), light: [0, -1], lit: m.lit, litW: 10 * s, shade: m.shade, shadeW: 16 * s, inside: () => line(ctx, curveOpen(M([[-40, 2], [-22, 8], [0, 10], [22, 8], [40, 2]], 0, -b).map((q) => [q[0], q[1]]), 7), m.line, 1.6 * s, { a: .6 }) }); rims(cl, 1.5);
  return { head: M([[0, -96]], tl, hy)[0].slice(0, 2), y: y - b * s };
}

// HIM AT WORK (2.37, 2.38): the same man on a ladder, whole figure from behind. (x, y) = collar, height from crown to sole = 797 s. Units of s as in manBack
// o: { lean (radians, < 0 to the left), hand: [X, Y] where the left hand presses the sponge (screen), sp: size of the sponge (px per unit of his board) or 0, grip: [X, Y] right hand on the rail (screen), feet: [[X, Y], [X, Y]] (screen), wet 0…1, head: tilt, turn, m, skin, lights }
export const MANH = 797;
export function sponge(ctx, x, y, k, a = 0, t = 0, press = 0, wet = 1) {
  const w = 13.4 * k, h = 8.8 * k * (1 - .1 * press), M = (p) => xf(p, { x, y, s: 1, r: a }), sh = blob(M([[-w, -h * .72], [-w * .5, -h], [w * .5, -h * .97], [w, -h * .7], [w * 1.03, h * .2], [w * .94, h * .82], [w * .3, h], [-w * .55, h * .98], [-w, h * .74], [-w * 1.03, -h * .1]]), .8);
  drop(ctx, sh, 1.2 * k, 1.8 * k, '#060a28', .5); solid(ctx, sh, { fill: '#c99a62', light: [.5, .75], lit: '#ffdf9e', litW: 6 * k, shade: '#7a5136', shadeW: 8 * k }); clipTo(ctx, sh, () => { for (let i = 0; i < 30; i++) { const q = M([[w * (rn(i * 3 + 11) * 2 - 1) * .92, h * (rn(i * 3 + 12) * 2 - 1) * .88]])[0], r = (.28 + .8 * rn(i * 3 + 13) ** 2) * k; fill(ctx, ell(q[0], q[1], r, r * .8), i % 3 ? '#9a6c44' : '#74492f'); } }); wire(ctx, sh, '#ffe8b8', Math.max(1, .28 * k), .5);
}
export function onLadder(ctx, x, y, s, t, o = {}) {
  const m = o.m || TWEED, sk = o.skin || K.SKIN.dusk, r = o.lean ?? 0, LG = o.lights || [[.7, .55, '#ffb866', .9], [-.5, -.8, '#8fa6ee', .5]], b = breath(t) * 2.2, T = (a, c) => xf([[a, c - b]], { x, y, s, r })[0], lg = [LG[0][0], LG[0][1]], legM = o.leg || { fill: '#2a3270', lit: '#6f83cc', shade: '#0e133c', dark: '#0a0e2e' };
  const S = (sh, mm, w = 1) => { const [d0, d1] = LG; solid(ctx, sh, { fill: mm.fill, light: lg, lit: mm.lit, litW: 24 * s * w, litA: .7, shade: mm.shade, shadeW: 34 * s * w, shadeA: .9, rim: d0[2], rimW: Math.max(1, 2 * s), rimA: .9 * d0[3] }); if (d1) clipTo(ctx, sh, () => { ctx.globalAlpha *= .8 * d1[3]; ctx.beginPath(); ctx.rect(-6000, -6000, 14000, 14000); const v = Math.max(1, 1.8 * s) / Math.hypot(d1[0], d1[1]); sh(ctx, -d1[0] * v, -d1[1] * v); ctx.fillStyle = d1[2]; ctx.fill('evenodd'); }); };
  // legs: hips under the jacket, feet on their rungs
  const feet = o.feet || [T(-44, 640), T(44, 640)]; [[-1, feet[0]], [1, feet[1]]].forEach(([k, f]) => { const h = T(k * 46, 296), a = [f[0], f[1] - 30 * s], q = ik(h[0], h[1], a[0], a[1], 172 * s, 168 * s, k > 0 ? -1 : 1), kn = [lerp((h[0] + a[0]) / 2 + k * 9 * s, q.j[0], .2), q.j[1]]; S(limb([h, kn, a], [55 * s, 43 * s, 34 * s], { capB: .3, n: 16 }), legM, .9); S(blob([[f[0] - 34 * s, f[1] - 4 * s, 1], [f[0] - 32 * s, f[1] - 34 * s], [f[0], f[1] - 44 * s], [f[0] + 32 * s, f[1] - 34 * s], [f[0] + 34 * s, f[1] - 4 * s, 1], [f[0], f[1] + 1 * s]], .8), { fill: '#0d1238', lit: '#6a7bc0', shade: '#04061a' }, .6); });
  // an arm: shoulder → elbow → wrist, hand at the end
  const armOf = (k, H, bend, L1 = 142, L2 = 124) => { const sh = T(k * 96, 52), q = ik(sh[0], sh[1], H[0], H[1], L1 * s, L2 * s, bend); return { sh, el: q.j, wr: q.e }; };
  const sleeve9 = (A, rr = [37, 32, 25]) => { S(limb([A.sh, A.el, A.wr], rr.map((v) => v * s), { capB: .3, n: 18 }), m); const dx = A.wr[0] - A.el[0], dy = A.wr[1] - A.el[1], d = Math.hypot(dx, dy) || 1, n = [-dy / d, dx / d]; line(ctx, [[A.wr[0] + n[0] * 23 * s - dx / d * 9 * s, A.wr[1] + n[1] * 23 * s - dy / d * 9 * s], [A.wr[0] - n[0] * 23 * s - dx / d * 9 * s, A.wr[1] - n[1] * 23 * s - dy / d * 9 * s]], m.seam, 3 * s, { a: .6 }); };
  const hs = .36 * s, HA = (A, fl, e) => { const a = Math.atan2(A.wr[1] - A.el[1], A.wr[0] - A.el[0]); return { a, p: [A.wr[0] + Math.cos(a) * e * s, A.wr[1] + Math.sin(a) * e * s] }; };
  if (o.grip) { const A = armOf(1, o.grip, 1), G = HA(A, 1, 34); K.hand(ctx, 'open', G.p[0], G.p[1], hs, t, { m: sk, light: lg, r: G.a + Math.PI / 2, curl: .86, spread: 0, sleeve: false, rim: '#ffcf8a' }); sleeve9(A); }
  if (o.hand) { const A = armOf(-1, o.hand, o.bend ?? 1), G = HA(A, -1, 48), L9 = Math.hypot(o.hand[0] - A.sh[0], o.hand[1] - A.sh[1]); if (o.sp) sponge(ctx, G.p[0] + Math.cos(G.a) * 14 * s, G.p[1] + Math.sin(G.a) * 14 * s, o.sp, (G.a + Math.PI) * .3, t, o.press ?? 0); K.hand(ctx, 'open', G.p[0], G.p[1], hs, t, { flip: -1, m: sk, light: lg, r: G.a + Math.PI / 2, curl: .3, spread: .25, sleeve: false, rim: '#ffcf8a' }); sleeve9(A); void L9; }
  const mb = manBack(ctx, x, y, s, t, { m: { ...m, line: m.seam }, skin: sk, hair: o.hair || { fill: '#1a1a3e', lit: '#6b5a78', shade: '#0a0b26', line: '#4a4468' }, lights: LG, tilt: o.head ?? 0, turn: o.turn ?? 0, raise: o.raise ?? 0, r, arms: false, hem: 332 });
  if (o.lamp) { const S9 = [[-78, 24], [-44, 70], [22, 158], [84, 232], [112, 262]].map(([a, c]) => T(a, c)), q = curveOpen(S9, 7), hk = T(118, 268), L9 = o.lamp; line(ctx, q, '#251a30', 11 * s); line(ctx, q.map(([a, c]) => [a - 1.5 * s, c - 2.4 * s]), '#a9744e', 3.4 * s, { a: .9 }); line(ctx, [q[q.length - 1], hk], '#251a30', 8 * s); lantern(ctx, hk[0] + 3 * L9 * Math.sin(L9 * 0 + (o.sw ?? 0)), hk[1] + 1 * L9, L9, t, { ga: .8, gr: 330, swing: 1.2 }); }
  return mb;
}

// =====================================================================================================================
// THE QUILT (2.12, 2.13): the net of the interview becomes the seams of a blanket over a sleeping body. Bed coordinates = picture coordinates
// =====================================================================================================================
const BODY = curveOpen([[-700, 676], [-400, 670], [40, 660], [170, 632], [262, 606], [360, 634], [520, 612], [650, 566], [770, 556], [900, 508], [1040, 538], [1150, 492], [1236, 466], [1310, 500], [1366, 560]], 10);
const bodyY = (x) => { let i = 0; while (i < BODY.length - 2 && BODY[i + 1][0] < x) i++; const a = BODY[i], b = BODY[i + 1]; return lerp(a[1], b[1], clamp((x - a[0]) / (b[0] - a[0] || 1))); };
export const quiltAt = (i, j, br = 0) => { const v = i / NET.n, u = j / NET.m, x0 = lerp(-560, 1352, u ** .96), up = br * 17 * Math.exp(-(((x0 - 1140) / 300) ** 2)), y0 = bodyY(x0) - up, y1 = 938 + 10 * Math.sin(x0 * .011), f = Math.sin(x0 * .017 + v * 3.2) * 9 + Math.sin(x0 * .0075 - v * 2.1) * 13; return [x0 - 46 * v * (1 - u * .4) + 15 * Math.sin(v * 5 + x0 * .006) + 7 * Math.sin(i * 1.7 + j * .9), y0 + (y1 - y0) * (v ** .94) + f * Math.sin(Math.PI * v) - up * .3 * (1 - v)]; };
const PATCH = (() => { const r = prng(2126), c = ['#26408f', '#2f4ea6', '#1f327c', '#4660bd', '#6961b0', '#8b7cc4', '#d8c494', '#c08a4e'], w = [24, 20, 22, 12, 9, 5, 5, 3], S0 = w.reduce((a, b) => a + b); return Array.from({ length: 12 * 42 }, () => { let q = r() * S0, k = 0; while ((q -= w[k]) > 0) k++; return k; }).map((k) => ({ k, c: c[k] })); })();
// pts = the field of points as they are now, a = how much of the cloth is there
export function quilt(ctx, pts, a, k, o = {}) {
  if (a <= 0) return; const { n, m } = NET, by = {}; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const q = PATCH[i * 42 + j]; (by[q.c] = by[q.c] || []).push([pts[i][j], pts[i][j + 1], pts[i + 1][j + 1], pts[i + 1][j]]); }
  const edge = [...pts[0], ...Array.from({ length: n }, (_, i) => pts[i + 1][m]), ...pts[n].slice(0, m).reverse(), ...Array.from({ length: n - 1 }, (_, i) => pts[n - 1 - i][0])], sh = poly(edge);
  ctx.save(); ctx.globalAlpha *= a; for (const c of Object.keys(by)) { ctx.beginPath(); for (const q of by[c]) poly(q)(ctx); ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 1; ctx.stroke(); }
  clipTo(ctx, sh, () => { ctx.save(); ctx.globalAlpha *= .36; ctx.fillStyle = pat('#0b1238', 5); ctx.fillRect(-100, -100, 2140, 1300); ctx.restore(); });
  form(ctx, edge, { fill: null, light: [-.35, -1], lit: '#c9d8ff', litW: 78 * k, litA: .5 * (o.moon ?? 1) + .16, shade: '#080c2e', shadeW: 280 * k, shadeA: .95, soft: .7 });
  // folds: a dark side and a lit side
  for (const [f0, w] of [[[[22, 0], [20.4, 3], [18, 6], [16.4, 11]], 1], [[[27.4, 0], [27, 3], [25.2, 6], [24.8, 11]], .8], [[[14, 1], [12.6, 5], [12.2, 11]], .8], [[[33.5, 1], [32.6, 4], [32.8, 8]], .7], [[[8, 0], [6.4, 4], [5.6, 11]], .7]]) { const p = curveOpen(f0.map(([j, i]) => { const J = Math.floor(j), f = j - J, A = pts[Math.min(n, i)][J], B = pts[Math.min(n, i)][Math.min(m, J + 1)]; return [lerp(A[0], B[0], f), lerp(A[1], B[1], f)]; }), 8); line(ctx, p, '#080c30', 26 * k * w, { a: .26 }); line(ctx, p, '#080c30', 9 * k * w, { a: .34 }); line(ctx, p.map(([x, y]) => [x - 13 * k * w, y]), '#aebff5', 5 * k * w, { a: .3 }); }
  ctx.restore(); return { sh, edge };
}
// the moon: p = phase 0…1 (0 new, .5 full). Right side lit while it grows
export function moon(ctx, x, y, r, p, o = {}) {
  const f = ((p % 1) + 1) % 1, k = (1 - Math.cos(TAU * f)) / 2, wax = f < .5, e = Math.cos(TAU * f) * r, s = wax ? 1 : -1, dark = o.dark ?? 1; if (k > .02) glow(ctx, x, y, r * 4.4, '#7f9fe8', .5 * k + .1); if (dark > 0) { ctx.save(); ctx.globalAlpha *= dark; fill(ctx, circ(x, y, r), '#1b2d7c'); clipTo(ctx, circ(x, y, r), () => speck(ctx, x - r, y, x + r * .6, y, '#3654b0', .5)); ctx.restore(); }
  const lit = (c, dx = 0, dy = 0) => { const n = 26; for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + Math.PI * i / n; c[i ? 'lineTo' : 'moveTo'](x + dx + s * Math.cos(a) * r, y + dy + Math.sin(a) * r); } for (let i = n; i >= 0; i--) { const a = -Math.PI / 2 + Math.PI * i / n; c.lineTo(x + dx + s * Math.cos(a) * e, y + dy + Math.sin(a) * r); } c.closePath(); };
  if (k > .004) { fill(ctx, lit, '#f6efd6'); clipTo(ctx, lit, () => { speck(ctx, x + s * r, y - r * .3, x - s * r * .4, y + r * .3, '#fffef6', .8); for (const [a, b, c] of [[-.3, -.32, .2], [.28, -.1, .26], [-.1, .34, .24], [.42, .42, .13], [-.52, .14, .12], [.1, -.62, .13]]) { fill(ctx, ell(x + a * r, y + b * r, c * r, c * r * .9), rgba('#c9b98e', .42)); } }); }
  return k;
}
// centre line and widths of the crescent as a stroke with n points, from the upper tip to the lower one
export const moonStroke = (x, y, r, p, n = 61) => { const k = (1 - Math.cos(TAU * p)) / 2, e = Math.cos(TAU * p); return Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + Math.PI * i / (n - 1), c = Math.cos(a); return [x + c * r * (1 + e) / 2, y + Math.sin(a) * r, Math.max(.6, c * r * k * 1.02)]; }); };
// a stroke with its own width at every point: [[x, y, half width], …]
export function ribbon(ctx, p, col) { const n = p.length, L = [], R = []; for (let i = 0; i < n; i++) { const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d; L.push([p[i][0] + nx * p[i][2], p[i][1] + ny * p[i][2]]); R.push([p[i][0] - nx * p[i][2], p[i][1] - ny * p[i][2]]); } ctx.beginPath(); poly([...L, ...R.reverse()])(ctx); ctx.fillStyle = col; ctx.fill(); ctx.beginPath(); circ(p[0][0], p[0][1], p[0][2])(ctx); circ(p[n - 1][0], p[n - 1][1], p[n - 1][2])(ctx); ctx.fill(); }
export const resample = (p, n) => { const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const T = L[L.length - 1], o = []; let j = 0; for (let i = 0; i < n; i++) { const d = T * i / (n - 1); while (j < L.length - 2 && L[j + 1] < d) j++; const f = clamp((d - L[j]) / (L[j + 1] - L[j] || 1)); o.push([lerp(p[j][0], p[j + 1][0], f), lerp(p[j][1], p[j + 1][1], f)]); } return { p: o, len: T }; };
// a head with dark hair on a pillow, seen from behind, and a yellow sleeve over the blanket. br = breath 0…1
export function sleeper(ctx, C, t, br, o = {}) {
  const z = C.z, M = (p) => C.m(p), sk = K.SKIN.you, L = [-.7, -.7], hy = -5 * br;
  // pillow with a dent
  solid(ctx, blob(M([[1290, 628, 1], [1306, 560], [1372, 520], [1470, 540], [1590, 512], [1700, 526], [1742, 590], [1726, 654], [1560, 676], [1390, 672]]), 1), { fill: '#a9b6e4', light: L, lit: '#eef3ff', litW: 40 * z, shade: '#4a5aa4', shadeW: 70 * z, inside: () => { for (const q of [[[1480, 640], [1560, 622], [1640, 636]], [[1660, 560], [1690, 590], [1700, 630]]]) line(ctx, curveOpen(M(q), 8), '#5a6ab4', 4 * z, { a: .6 }); } });
  ctx.save(); ctx.globalAlpha *= .5; fill(ctx, blob(M([[1352, 600], [1420, 560], [1560, 560], [1610, 612], [1560, 648], [1400, 650]]), 1), '#46569f'); ctx.restore();
  // neck, ear, hair: lying on the side, we look at the back of the head
  solid(ctx, blob(M([[1300, 520 + hy], [1392, 498 + hy], [1420, 566 + hy], [1390, 606], [1306, 598]]), .9), { fill: sk.fill, light: L, lit: sk.lit, litW: 20 * z, shade: sk.shade, shadeW: 34 * z });
  // the upper ear shows over the edge of the hair
  solid(ctx, blob(M([[1476, 462 + hy], [1480, 432 + hy], [1498, 421 + hy], [1514, 430 + hy], [1512, 462 + hy]]), 1), { fill: sk.fill, light: L, lit: sk.lit, litW: 9 * z, shade: sk.shade, shadeW: 12 * z, rim: '#b9ccff', rimW: 2.4 * z, rimA: .6 });
  const hd = blob(M([[1386, 512 + hy], [1424, 458 + hy], [1492, 436 + hy], [1558, 456 + hy], [1592, 512 + hy], [1580, 574 + hy], [1530, 612 + hy], [1456, 616 + hy], [1402, 578 + hy]]), 1); solid(ctx, hd, { fill: '#10163f', light: L, lit: '#33468f', litW: 40 * z, shade: '#04061a', shadeW: 60 * z, rim: '#b9ccff', rimW: 3 * z, rimA: .7, inside: () => { for (let i = 0; i < 9; i++) { const a = -.9 + i * .23; line(ctx, curveOpen(M([[1580, 520 + hy + i * 5], [1510 + Math.cos(a) * -20, 520 + hy + Math.sin(a) * 40], [1412, 522 + hy + Math.sin(a) * 74]]), 8), '#26346f', 3.4 * z, { a: .55 }); } } });
}
export function sleeperArm(ctx, C, t, br) {
  const z = C.z, M = (p) => C.m(p), y = -15 * br, S1 = K.COAT, L = [-.6, -.8], sk = K.SKIN.you;
  // fold of the sheet over the edge of the blanket
  solid(ctx, blob(M([[1262, 470 + y, 1], [1318, 480 + y], [1372, 540 + y * .5], [1392, 640], [1386, 760], [1350, 772], [1340, 650], [1322, 560 + y * .5]]), .9), { fill: '#c3cdf0', light: L, lit: '#f7faff', litW: 18 * z, shade: '#5a6ab4', shadeW: 26 * z });
  // arm over the blanket: upper arm, forearm, a slack hand
  const sh = [1300, 520 + y], el = [1196, 640 + y * .7], wr = [1052, 604 + y * .8];
  const hd = blob(M([[1066, 584 + y * .8], [1040, 578 + y * .8], [1006, 590 + y * .8], [978, 612 + y * .8], [972, 630 + y * .8], [992, 640 + y * .8], [1026, 640 + y * .8], [1062, 632 + y * .8]]), 1); ctx.save(); ctx.globalAlpha *= .45; fill(ctx, blob(M([[1290, 600], [1200, 690 + y * .7], [1040, 662 + y * .8], [984, 662 + y * .8], [1050, 610], [1180, 600]]), 1), '#080c30'); ctx.restore();
  solid(ctx, hd, { fill: sk.fill, light: L, lit: sk.lit, litW: 16 * z, shade: sk.shade, shadeW: 18 * z }); for (const q of [[[1010, 612], [984, 622]], [[1016, 624], [992, 632]]]) line(ctx, M(q.map(([a, b]) => [a, b + y * .8])), sk.shade, 3 * z, { a: .7 });
  const u = limb(M([sh, [1256, 590 + y * .8], el]), [40 * z, 41 * z, 37 * z]), f = limb(M([el, [1126, 632 + y * .75], wr]), [38 * z, 35 * z, 29 * z], { capB: .25 }); for (const s of [u, f]) solid(ctx, s, { fill: S1.fill, light: L, lit: S1.lit, litW: 26 * z, shade: S1.shade, shadeW: 34 * z }); line(ctx, M([[1068, 578 + y * .8], [1060, 632 + y * .8]]), S1.seam, 3.4 * z, { a: .8 }); line(ctx, curveOpen(M([[1210, 606 + y * .7], [1190, 628 + y * .7], [1170, 634 + y * .7]]), 6), S1.dark, 3.4 * z, { a: .6 });
}

// =====================================================================================================================
// THE HUNCH OF 1859 (2.15 – 2.17): quill, a flat sheet in space, the man at his desk, the climbers on the dashed line, the cheque at its end
// =====================================================================================================================
// draws flat things (text, small shapes) lying on the plane y = 0 of C round the point (X, Z): fn(ctx) in world units, x to the right, y towards us
export function flat(ctx, C, X, Z, fn, h = 10) { const o = C.p(X, 0, Z), a = C.p(X + h, 0, Z), b = C.p(X, 0, Z - h); ctx.save(); ctx.transform((a[0] - o[0]) / h, (a[1] - o[1]) / h, (b[0] - o[0]) / h, (b[1] - o[1]) / h, o[0], o[1]); fn(ctx); ctx.restore(); }
// quill: (x, y) = tip, a = lean (0 = upright, + = to the right), L = length, v = 0…1 feather opened, col = colour of the shaft while it is still a line of light
export function quill(ctx, x, y, a, L, v, o = {}) {
  const sa = Math.sin(a), ca = Math.cos(a), k = L / 760, bow = (o.bow ?? .05) * L * v, P2 = (d, w = 0) => { const u = d / L, b = bow * u * u, e = w - b; return [x + d * sa + e * ca, y - d * ca + e * sa]; }, sh = [], n = 24; for (let i = 0; i <= n; i++) { const u = i / n; sh.push([...P2(lerp(14 * k, L, u)), lerp(o.w0 ?? 7, 1.6, u * v) * (o.w0 ? 1 : k)]); }
  if (v > 0) { const f = (s) => { const e = []; for (let i = 0; i <= 30; i++) { const u = i / 30, d = lerp(.27, 1.02, u) * L, w = (s < 0 ? 62 : 42) * k * Math.sin(Math.PI * Math.min(1, .06 + u * 1.02) ** (s < 0 ? .62 : .7)) * (i % 7 === 3 ? .74 : i % 7 === 4 ? .9 : 1) * E.sio(v); e.push(P2(d + (s < 0 ? 26 : 20) * k * Math.sin(Math.PI * u), s * w)); } return [P2(.27 * L), ...e, P2(1.0 * L)]; };
    for (const s of [1, -1]) { const e = f(s), sp = blob(e, .9); solid(ctx, sp, { fill: o.fill || '#efe6cd', light: o.light || [-.6, -.8], lit: '#fffdf0', litW: 22 * k, shade: '#a58a64', shadeW: 34 * k, soft: .8, grain: .4, inside: () => { ctx.save(); ctx.globalAlpha *= .4; for (let i = 0; i < 26; i++) { const d = lerp(.28, .98, i / 25) * L; line(ctx, [P2(d), P2(d + 44 * k, s * 60 * k)], '#8d7350', 1.4 * k); } ctx.restore(); } }); } }
  ribbon(ctx, sh, mixc(o.col || '#ffc85c', '#fff6de', v)); if (v > 0) line(ctx, sh.map(([a1, b1, w]) => [a1 + w * .5 * ca, b1 + w * .5 * sa]), '#a5815a', 1.6 * k, { a: .7 * v });
  // nib
  const nb = clamp(o.nib ?? v); if (nb > 0) { const N = [P2(0), P2(40 * k, 6.4 * k), P2(66 * k, 6.6 * k), P2(66 * k, -6.6 * k), P2(34 * k, -5.4 * k)]; ctx.save(); ctx.globalAlpha *= nb; fill(ctx, poly(N), '#33263a'); line(ctx, [P2(3 * k, .4 * k), P2(40 * k, .6 * k)], '#d9b98a', 1.3 * k, { a: .8 }); ctx.restore(); }
  return P2;
}
// a right hand that holds a quill, seen from behind the writer: fingers on the right side of the shaft, the thumb on its left. Origin = where they meet on the shaft, WH units along it from the tip
export const WH = 72;
export function writeHand(ctx, x, y, s, t, o = {}) {
  const m = o.m || K.SKIN.dusk, L = o.light || [.7, -.45], M = (p) => xf(p.map((q) => [q[0], q[1]]), { x, y, s, r: o.r ?? 0 }).map((q, i) => [q[0], q[1], p[i][2] ?? 1, p[i][3] ?? 0]), D = (J, R, q = {}) => K.digit(ctx, M(J).map((p) => [p[0], p[1]]), R.map((v) => v * s), { m, light: L, rimA: .8, ...q });
  D([[62, 60], [68, 37], [58, 25], [46, 29]], [8.6, 8, 7, 5.6], { from: .24, to: .56 }); D([[52, 54], [56, 22], [43, 10], [30, 15]], [9.6, 8.8, 7.6, 6], { from: .24, to: .56 }); D([[40, 52], [40, 13], [27, 0], [14, 9]], [10.4, 9.2, 8, 6.4], { from: .24, to: .56 }); D([[24, 56], [24, 14], [18, -7], [8, -5]], [11, 9.4, 7.8, 6], { crease: [2], from: .28, to: .58 });
  K.palm(ctx, M([[-15, 66, 1], [-4, 44, 0], [14, 34, 0], [30, 31, 0], [46, 33, 0], [60, 42, 0], [70, 60, 1], [66, 86, 1], [52, 106, .3], [16, 108, .3], [-6, 92, 1]]), { m, light: L, w: 20 * s, rimA: .8, inside: () => { for (const [a, b, c] of [[[24, 42], [25, 66], [29, 98]], [[40, 40], [39, 66], [36, 98]], [[53, 45], [50, 68], [43, 98]]]) line(ctx, curveOpen(M([a, b, c]).map((p) => [p[0], p[1]])), m.shade, 2.6 * s, { a: .16 }); } });
  if (o.item) o.item(ctx); D([[18, 86], [-10, 62], [-17, 34], [-8, 8]], [15, 11.6, 9.6, 7.2], { crease: [2], from: .26, to: .56, melt: .34 });
  return M([[33, 101]])[0];
}
// the man of 1859 from behind: longer hair over a high white collar, dark coat. Same units as manBack
export function man1859(ctx, x, y, s, t, o = {}) {
  const b = breath(t, 1) * 2.2, tl = (o.tilt ?? 0) + .012 * sway(t, 4), LG = o.lights || [[.9, -.15, '#ffc46a', 1], [-.7, -.7, '#7f98e4', .55]], R0 = o.r ?? 0, M = (p, r = 0, oy = 0) => xf(p.map((q) => [q[0], q[1] + oy]), { x, y, s, r: r + R0 }).map((q, i) => [q[0], q[1], p[i][2] ?? 1, p[i][3] ?? 0]), rims = (pts, w) => { for (const [dx, dy, c, k] of LG) form(ctx, pts, { fill: null, light: [dx, dy], lit: c, litW: w * 6 * s, litA: .45 * k, rim: c, rimW: Math.max(1.2, w * s), rimA: .95 * k, grain: .55, soft: .35 }); };
  const bd = curve(M([[-22, -20, .4], [-44, 4, 1], [-66, 20], [-104, 40], [-128, 82], [-142, 170], [-150, 480, 1, 1], [150, 480, 1, 1], [146, 190], [136, 96], [108, 42], [66, 20], [44, 4, 1], [22, -20, .4]], 0, -b), .95, 8), m = { fill: '#191f52', lit: '#3a4c9c', shade: '#060922', line: '#080b2a' };
  form(ctx, bd, { fill: m.fill, light: [0, -1], lit: m.lit, litW: 40 * s, litA: .5, shade: m.shade, shadeW: 60 * s, inside: () => { const L = (p, w, a) => line(ctx, curveOpen(M(p, 0, -b).map((q) => [q[0], q[1]]), 7), m.line, w * s, { a }); L([[0, 34], [1, 160], [0, 480]], 2, .7); for (const k of [-1, 1]) { L([[k * 98, 50], [k * 108, 150], [k * 112, 480]], 2.4, .7); L([[k * 14, 150], [k * 30, 300], [k * 36, 480]], 1.8, .4); } } }); rims(bd, 2.6);
  // collar of the coat, over it the white one
  const wc = curve(M([[-31, -4], [-29, -32], [0, -37], [29, -32], [31, -4], [0, 4]], 0, -b), .9, 6); form(ctx, wc, { fill: '#cfd3e6', light: [LG[0][0], -.4], lit: '#fff6dc', litW: 14 * s, shade: '#6d79ae', shadeW: 26 * s }); const cl = curve(M([[-52, 18], [-44, -10], [-26, -16], [0, -18], [26, -16], [44, -10], [52, 18], [26, 26], [0, 30], [-26, 26]], 0, -b), .95, 6); form(ctx, cl, { fill: '#222a68', light: [0, -1], lit: '#4d62b6', litW: 12 * s, shade: '#0a0f34', shadeW: 18 * s }); rims(cl, 1.8);
  // hair to the collar: waves, a parting on the crown, curled ends
  const hy = -b * 1.15, hp = curve(M([[4, -158], [32, -151], [50, -130], [57, -104], [56, -82], [61, -62], [60, -42], [49, -33], [38, -40], [27, -27], [13, -35], [0, -25], [-14, -35], [-27, -26], [-39, -39], [-50, -32], [-60, -43], [-60, -64], [-55, -84], [-56, -106], [-48, -132], [-28, -152]], tl, hy), 1, 6);
  form(ctx, hp, { fill: '#17122f', light: [LG[0][0] * .5, -1], lit: '#5a4676', litW: 34 * s, litA: .8, shade: '#05041a', shadeW: 34 * s, inside: () => { for (let i = 0; i < 24; i++) { const u = (i - 11.5) / 11.5, q = Array.from({ length: 7 }, (_, j) => { const v = j / 6, w = Math.sin(Math.min(1, v * 1.25) * Math.PI / 2); return [6 * (1 - v) + u * lerp(5, 58, w) + 3.4 * Math.sin(v * 9 + i * .7) * v, lerp(-148 + Math.abs(u) * 6, -32, v ** (1 + .25 * Math.abs(u)))]; }); line(ctx, curveOpen(M(q, tl, hy).map((e) => [e[0], e[1]]), 6), i % 4 ? '#4b3c6e' : '#8a6a86', (1.2 + (i % 3) * .5) * s, { a: .3 + .18 * (i % 3) }); } } }); rims(hp, 2.3);
  return { head: M([[0, -96]], tl, hy)[0].slice(0, 2) };
}
// candle on a plate, (x, y) = foot
export function candle(ctx, x, y, s, t, on = 1, hal = 1) { const f = flick(t, 3), h = 128 * s, w = 17 * s; if (hal > 0) glow(ctx, x, y - h - 26 * s, 620 * s, '#e8932f', .5 * on * hal * (.9 + .1 * f)); fill(ctx, ell(x, y + 4 * s, 62 * s, 14 * s), '#2a2350'); solid(ctx, ell(x, y, 58 * s, 12 * s), { fill: '#8a6236', light: [0, -1], lit: '#ffcf7a', litW: 9 * s, shade: '#3c2838', shadeW: 10 * s }); solid(ctx, rrect(x - w, y - h, 2 * w, h, 4 * s), { fill: '#f1dcae', light: [0, -1], lit: '#fffbe6', litW: 40 * s, shade: '#a37a4e', shadeW: 30 * s }); solid(ctx, blob([[x - w, y - h], [x - w * .4, y - h + 12 * s], [x + w * .2, y - h + 34 * s], [x + w * .5, y - h + 10 * s], [x + w, y - h], [x, y - h - 5 * s]], 1), { fill: '#fff6d8' }); line(ctx, [[x, y - h], [x + 1, y - h - 13 * s]], '#3a2734', 2.6 * s); if (on > 0) { const a = .07 * sway(t, 2, 3); const F = (k, dy, c) => fill(ctx, blob(xf([[0, -46], [9, -22], [10, -6], [0, 4], [-10, -6], [-8, -22]], { x, y: y - h - (10 - dy) * s, s: s * k * (.92 + .1 * f), r: a }), 1), c); F(1.25, 0, '#ffb43c'); F(.8, 0, '#fff3c4'); } }
// a climber on the line: (x, y) = the point of the line his feet are at, dir = 1 stands left of it. pull 0…1 one move, slip 0…1
export function climber(ctx, x, y, H, t, o = {}) {
  const d = o.dir ?? 1, p = o.pull ?? 0, sl = o.slip ?? 0, r = o.reach ?? 0, q = 16.5, pose = () => ({ hip: [-4.5 - 2 * sl, -40 + 3 * sl], sh: [-1.5 - 2.4 * sl, -68 + 3.4 * sl], neck: [-.4 - 2.4 * sl, -72 + 3.4 * sl], head: [1.6 - 2.2 * sl, -84.4 + 3.6 * sl], kN: [13.4, -38 - 7 * p], aN: [q - 3.4, -15 - 8 * p], rN: -.5, kF: [14.6, -30 + 5 * p], aF: [q - 2.6, -6], rF: -.5, eN: [9, -70], wN: [q, -88], eF: [11, -64], wF: [q, -76], hemF: [10, -30], hemB: [-14, -23], back: [-12.6, -52], belly: [7, -46] });
  const hN = r > 0 ? [lerp(q + 1, q - 6, r), lerp(-95 - 9 * p, -121, r)] : [q + 1, -95 - 9 * p + 2 * sl], X = x - d * q * H / 100;
  if (o.lamp !== false) { const L = [X - d * 7 * H / 100, y - 36 * H / 100]; glow(ctx, L[0], L[1], H * 1.25, '#e8932f', .34); }
  const R = K.person(ctx, X, y, H, t, { pose, dir: d, wear: o.wear || 'steel', skin: K.SKIN.dusk, hair: o.hair || 'short', pack: o.pack, light: [-d * .5, .5], rim: '#ffcf8a', rimA: 1, look: o.look ?? .7, hand: hN, handF: [q + 1, -80 + 5 * p + 2 * sl], bend: 1 });
  if (o.lamp !== false) lantern(ctx, X - d * 8.4 * H / 100, y - 45 * H / 100, H / 250, t, { ph: o.ph ?? 0, gr: 130, ga: .6, swing: 1.6 + 3 * sl });
  if (o.hat === 'top') { const h = R.head, k = H / 100; solid(ctx, blob(xf([[-9, -4.4, 1], [9, -4.4, 1], [9, -6.6, 1], [5.8, -6.8, 1], [6.2, -18, 1], [-6.2, -18, 1], [-5.8, -6.8, 1], [-9, -6.6, 1]], { x: h[0], y: h[1], s: k, r: -.16 * d }), .2), { fill: '#10153c', light: [-.5 * d, .4], lit: '#54609e', litW: 3 * k }); } return R;
}
// cheque: W × H, u = turned (0 front … 1 back), returns the projected corners. The front is paper with a border, the back is bare paper
export function cheque(ctx, x, y, W, H, u, r, on, o = {}) {
  const a = Math.PI * u, c = Math.cos(a), s = Math.sin(a), cr = Math.cos(r), sr = Math.sin(r), F = 2600, Pp = (X, Y) => { const k = F / (F + X * s * .9), px = X * c * k, py = Y * k; return [x + px * cr - py * sr, y + px * sr + py * cr]; }, back = c < 0, q = [Pp(-W / 2, -H / 2), Pp(W / 2, -H / 2), Pp(W / 2, H / 2), Pp(-W / 2, H / 2)], z = o.z ?? 1;
  const sh = poly(back ? [q[1], q[0], q[3], q[2]] : q); K.drop(ctx, sh, 14 * z, 22 * z, '#050820', .5); fill(ctx, sh, mixc(back ? '#efe2c0' : '#f7ecc9', '#7d6a4e', s * .55)); if (Math.abs(c) > .04) { ctx.save(); ctx.beginPath(); sh(ctx); ctx.clip(); const m = [(q[1][0] - q[0][0]) / W, (q[1][1] - q[0][1]) / W, (q[3][0] - q[0][0]) / H, (q[3][1] - q[0][1]) / H, q[0][0], q[0][1]]; ctx.transform(...m); if (back) { ctx.translate(W, 0); ctx.scale(-1, 1); } on(ctx, W, H, back); ctx.restore(); } wire(ctx, sh, '#fffbe6', 1.6 * z, .6); return q;
}

// =====================================================================================================================
// THE WALL OF CODE (2.18 – 2.21): bars of light without a single letter
// World: one line = 100 high, one column = 2000 wide. z = zoom, (fx, fy) = the world point in the middle of the screen (sx, sy)
// =====================================================================================================================
const h2 = (a, b, c = 0) => { let x = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ Math.imul(c | 0, 1274126177); x = Math.imul(x ^ (x >>> 13), 1274126177); return ((x ^ (x >>> 16)) >>> 0) / 4294967296; };
// a line: indentation, words, some lines stay empty
const LINE = (c, i) => { const bl = Math.floor(i / 9), k = h2(c, i, 1), first = ((i % 9) + 9) % 9 === 0, last = ((i % 9) + 9) % 9 === 8; if (last && h2(c, bl, 4) < .8) return null; const ind = first ? 0 : 1 + Math.floor(h2(c, Math.floor(i / 3), 2) * 2.6) + (k > .8 ? 1 : 0), x0 = 120 + ind * 92, len = first ? 620 + 640 * k : 260 + 1150 * k * (1 - ind * .1), n = 1 + Math.floor(h2(c, i, 3) * 3.4), w = []; let x = x0; for (let j = 0; j < n; j++) { const l = len / n * (.6 + .7 * h2(c, i, 10 + j)); w.push([x, l, h2(c, i, 20 + j)]); x += l + 46; } return w; };
export const lineOf = LINE;
export function codeWall(ctx, t, q) {
  const z = q.z, fx = q.fx ?? 900, fy = q.fy ?? 0, sx = q.sx ?? 960, sy = q.sy ?? 540, X = (x) => (x - fx) * z + sx, Y = (y) => (y - fy) * z + sy, g0 = ctx.globalAlpha, A = q.a ?? 1, y1w = q.floor ?? 1e12, only = q.cols;
  const cx0 = Math.floor((-60 - sx) / z / 2000 + fx / 2000), cx1 = Math.ceil((1980 - sx) / z / 2000 + fx / 2000), T0 = fy + (-60 - sy) / z, T1 = Math.min(y1w, fy + (1140 - sy) / z), cols = [q.c0 || '#bdf0ff', q.c1 || '#6fd2f5', q.c2 || '#3f9fd8'], P = [[], [], []];
  // q.on(c, i): how much of a line is written, q.fade(y): how strong it is at this height
  for (let c = cx0; c <= cx1; c++) { if (only && (c < only[0] || c > only[1])) continue; for (let i = Math.floor(T0 / 100); i <= Math.ceil(T1 / 100); i++) { if (q.skip && q.skip(c, i)) continue; const w = LINE(c, i); if (!w || (i + 1) * 100 > y1w) continue; const on = q.on ? q.on(c, i) : 1; if (on <= 0) continue; const e = w[w.length - 1], lim = on >= 1 ? 1e9 : w[0][0] + (e[0] + e[1] - w[0][0]) * on; for (const [x, l, k] of w) { if (x >= lim) break; P[k < .3 ? 0 : k < .72 ? 1 : 2].push([X(c * 2000 + x), Y(i * 100 + 33), Math.min(l, lim - x) * z, 34 * z]); } } }
  const r = 17 * z, add = (x, y, w, h) => { if (r > 1.2) ctx.roundRect(x, y, w, h, Math.min(r, w / 2)); else ctx.rect(x, y, w, h); };
  P.forEach((l, k) => { if (!l.length) return; const al = g0 * A * [.95, .8, .7][k]; ctx.fillStyle = cols[k]; if (q.fade) { for (const [x, y, w, h] of l) { const a = q.fade(y + h / 2); if (a <= 0) continue; ctx.globalAlpha = al * a; ctx.beginPath(); add(x, y, w, h); ctx.fill(); } return; } ctx.globalAlpha = al; ctx.beginPath(); for (const [x, y, w, h] of l) if (x < 1980 && x + w > -60) add(x, y, w, h); ctx.fill(); });
  ctx.globalAlpha = g0; return { X, Y };
}
// one line at a free place: used where a line flies, is read or gets its check. (x, y) = left middle, k = scale (1 = 34 high)
export function codeLine(ctx, c, i, x, y, k, o = {}) { let j = i; let w = LINE(c, j); while (!w) w = LINE(c, ++j); const a = o.a ?? 1, x0 = w[0][0]; ctx.save(); ctx.globalAlpha *= a; let e = x; for (const [px, l, s] of w) { const X = x + (px - x0) * k; ctx.fillStyle = o.col || (s < .3 ? '#d5f6ff' : s < .72 ? '#8fe0fa' : '#5fb8e4'); ctx.beginPath(); ctx.roundRect(X, y - 17 * k, l * k, 34 * k, 17 * k); ctx.fill(); e = X + l * k; } ctx.restore(); return e; }

// =====================================================================================================================
// THE WHEEL OF DAYS (2.20): half day, half night, it turns; round it a ring of twelve months
// =====================================================================================================================
export function dayWheel(ctx, x, y, r, t, ang, u, o = {}) {
  const a = o.a ?? 1, fast = .22 * (o.fast ?? 0); ctx.save(); ctx.globalAlpha *= a; const day = .5 + .5 * Math.cos(ang); glow(ctx, x, y, r * 2.1, mixc('#3f63c8', '#e9a441', day), .3);
  clipTo(ctx, circ(x, y, r), () => { const c = Math.cos(ang), s = Math.sin(ang), G = ctx.createLinearGradient(x + s * r, y - c * r, x - s * r, y + c * r); const mixd = (p, q) => mixc(p, mixc(p, q, .5), fast); G.addColorStop(0, mixd('#ffd98a', '#1b2a72')); G.addColorStop(.34, mixd('#f0a94e', '#1b2a72')); G.addColorStop(.5, mixc('#c96f4a', '#8a5a78', fast)); G.addColorStop(.62, mixd('#3a3f8f', '#f0a94e')); G.addColorStop(1, mixd('#0c1548', '#ffd98a')); ctx.fillStyle = G; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    const R = r * .62, sx = x + s * R, sy = y - c * R, mx = x - s * R, my = y + c * R; glow(ctx, sx, sy, r * .62, '#fff0b8', .8 * (1 - .3 * fast)); fill(ctx, circ(sx, sy, r * .15), '#fffbe0'); ctx.save(); ctx.globalAlpha *= 1 - .4 * fast; for (let i = 0; i < 22; i++) { const g = ang + Math.PI + (h2(i, 3) - .5) * 2.3, q = r * (.35 + .6 * h2(i, 5)); fill(ctx, circ(x + Math.sin(g) * q, y - Math.cos(g) * q, 1.4 + 2.2 * h2(i, 9)), '#dfe8ff'); } ctx.restore(); moon(ctx, mx, my, r * .13, .36, { dark: 0 }); speck(ctx, x + r, y + r, x - r * .3, y - r * .3, '#0a0f34', .28); });
  wire(ctx, circ(x, y, r), '#fff0c8', 3, .5); ctx.restore();
  // ring of months
  const R1 = r * 1.115, R2 = r * 1.25, gap = .028; ctx.save(); ctx.globalAlpha *= a; for (let i = 0; i < 12; i++) { const g0 = i / 12 * TAU - Math.PI / 2 + gap, g1 = (i + 1) / 12 * TAU - Math.PI / 2 - gap, seg0 = (p, q) => (c) => { c.arc(x, y, R2, p, q); c.arc(x, y, R1, q, p, true); c.closePath(); }; ctx.beginPath(); seg0(g0, g1)(ctx); ctx.fillStyle = '#1a2766'; ctx.fill(); ctx.strokeStyle = '#4a66bb'; ctx.lineWidth = 1.6; ctx.stroke(); const f = clamp(u * 12 - i); if (f > 0) { ctx.beginPath(); seg0(g0, lerp(g0, g1, f))(ctx); ctx.fillStyle = '#f2ab35'; ctx.fill(); ctx.save(); ctx.globalAlpha *= .55; ctx.beginPath(); ctx.arc(x, y, R2 - 4, g0, lerp(g0, g1, f)); ctx.strokeStyle = '#ffe6a6'; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); } }
  if (u > 0) { const g = u * TAU - Math.PI / 2, m = (R1 + R2) / 2; glow(ctx, x + Math.cos(g) * m, y + Math.sin(g) * m, 90, '#ffc65a', .8); } ctx.restore(); return { R1, R2 };
}

// =====================================================================================================================
// THE NEW STAR (2.22): a dark city on the round earth. s = scale (1 = roofs in front of us … .015 = the curve of the earth); the ground is a circle with radius RW · s
// =====================================================================================================================
const RW = 90000, CITY = (() => { const r = prng(2218), o = []; for (let L = 0; L < 3; L++) for (let i = -760; i <= 760; i++) { const x = i * 128 + r() * 40, dist = Math.abs(x) / 9000, near = Math.exp(-dist * dist), town = Math.max(0, Math.sin(x * .00021 + 1.1) * Math.sin(x * .00063 + 2.4) - .35) * 1.2, k = near + town * .5; if (r() > .25 + .75 * Math.min(1, k * 1.6)) { r(); r(); r(); continue; } const tall = r(); o.push({ L, x, w: 84 + r() * 84, h: (90 + 250 * tall * tall + 60 * r()) * Math.max(.12, Math.min(1, k * 1.2)) * [.92, .76, .6][L], g: r(), roof: r() < .45 ? 1 : 0, ant: r() < .16 }); } return o; })();
// coasts on the round earth: [angle, depth under the horizon]
const LANDS = [[[-.5, 70], [-.42, 38], [-.34, 58], [-.3, 40], [-.2, 44], [-.12, 88], [-.17, 128], [-.12, 176], [-.2, 214], [-.26, 180], [-.3, 236], [-.38, 300], [-.43, 230], [-.4, 176], [-.5, 150]], [[-.02, 60], [.06, 32], [.16, 40], [.24, 78], [.2, 118], [.26, 164], [.2, 226], [.14, 300], [.08, 372], [.03, 300], [.05, 226], [-.03, 176], [-.06, 112]], [[.34, 60], [.42, 44], [.56, 70], [.6, 150], [.52, 220], [.46, 170], [.4, 196], [.36, 130]], [[-.12, 330], [-.06, 306], [.0, 344], [-.03, 420], [-.1, 430]], [[.29, 280], [.36, 262], [.4, 310], [.34, 350]]];
// q = { s, y: height of the horizon line at x = 960, star: [x, y], wave: how far the light has run over the roofs (world units), lit 0…1, spin }
export function earthCity(ctx, t, q) {
  const s = q.s, R = RW * s, cy = q.y + R, LC = [['#101b56', '#0c1545'], ['#0c1545', '#091036'], ['#080e30', '#060a24']], on = (x, up = 0) => { const a = (x * s) / R, rr = R + up; return [960 + Math.sin(a) * rr, cy - Math.cos(a) * rr, a]; }, lod = clamp((s - .018) / .05);
  // air over the ground: a thin blue line of light, thicker the further away we are
  const far = clamp((.5 - s) / .45), earth = circ(960, cy, R); if (far > 0) { const AW = 190 * (q.air ?? 1), g = ctx.createRadialGradient(960, cy, R - 4, 960, cy, R + AW); g.addColorStop(0, rgba('#8fc6ff', .75)); g.addColorStop(.07, rgba('#5f9fff', .42)); g.addColorStop(.3, rgba('#3f73e0', .17)); g.addColorStop(.62, rgba('#2f57c0', .06)); g.addColorStop(1, rgba('#2f57c0', 0)); ctx.save(); ctx.globalAlpha *= far; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(960, cy, R + AW, 0, TAU); ctx.arc(960, cy, R - 4, 0, TAU, true); ctx.fill(); ctx.restore(); }
  const row = (L) => { const [c0, c1] = LC[L], oy = [-26, 0, 34][L] * s, l0 = ctx.globalAlpha; const vis = [], xm = Math.min(1100 / s, R * 1.45 / s); for (const b of CITY) if (b.L === L && b.x + b.w > -xm && b.x < xm) vis.push(b); if (lod > 0) { ctx.globalAlpha = l0 * lod; ctx.beginPath(); for (const b of vis) { const a = on(b.x, -oy - 40 * s), c = on(b.x + b.w, -oy - 40 * s), d = on(b.x + b.w, b.h * s - oy), e = on(b.x, b.h * s - oy); ctx.moveTo(a[0], a[1]); ctx.lineTo(e[0], e[1]); if (b.roof) { const m = on(b.x + b.w / 2, (b.h + 34) * s - oy); ctx.lineTo(m[0], m[1]); } ctx.lineTo(d[0], d[1]); ctx.lineTo(c[0], c[1]); ctx.closePath(); if (b.ant && s > .2) { const m = on(b.x + b.w * .3, (b.h + 78) * s - oy), n = on(b.x + b.w * .3 + 4, b.h * s - oy); ctx.rect(m[0] - 1.4 * s, m[1], 2.8 * s, n[1] - m[1]); } } ctx.fillStyle = c0; ctx.fill();
      // windows: all dark
      if (s > .22) { ctx.globalAlpha = l0 * lod * clamp((s - .22) / .3) * .5; ctx.beginPath(); for (const b of vis) { const n = Math.max(2, Math.floor(b.w / 30)), m = Math.floor(b.h / 44); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const p = on(b.x + 12 + i * (b.w - 20) / n, (b.h - 26 - j * 42) * s - oy); ctx.rect(p[0], p[1], 11 * s, 17 * s); } } ctx.fillStyle = mixc(c1, '#050820', .6); ctx.fill(); }
      // the light of the star runs over the roofs
      ctx.globalAlpha = l0; if (q.wave > 0) for (let pass = 0; pass < 2; pass++) { ctx.beginPath(); for (const b of vis) { const d = Math.abs(b.x + b.w / 2 - (q.sx ?? 0)) + [420, 120, 0][L] * 0, u = clamp((q.wave - d) / 420); if (u <= 0) continue; if (pass && u > .9) continue; const e = on(b.x, b.h * s - oy), f = on(b.x + b.w, b.h * s - oy); ctx.moveTo(e[0], e[1]); if (b.roof) { const m = on(b.x + b.w / 2, (b.h + 34) * s - oy); ctx.lineTo(m[0], m[1]); } ctx.lineTo(f[0], f[1]); } ctx.globalAlpha = l0 * lod * (pass ? .95 : .5) * [.55, .8, 1][L]; ctx.strokeStyle = pass ? '#fffbe6' : '#ffd98a'; ctx.lineWidth = Math.max(.9, (pass ? 5.4 : 3.2) * Math.min(1, s * 1.3)); ctx.lineJoin = 'round'; ctx.stroke(); } }
    ctx.globalAlpha = l0; };
  row(0); fill(ctx, earth, grad(ctx, 0, q.y, 0, q.y + 700, mixc('#0c1545', '#16307a', far), [.5, mixc('#080e30', '#0d1c56', far)], [1, '#060a24']));
  if (far > 0) clipTo(ctx, earth, () => { ctx.save(); ctx.globalAlpha *= far * .8; const qz = Math.min(1, R / 1500), P0 = (g, d) => [960 + Math.sin(g) * (R - d * qz), cy - Math.cos(g) * (R - d * qz)]; ctx.beginPath(); for (const L of LANDS) curve(L.map(([g, d, w, c]) => [...P0(g + (q.spin ?? 0) * .07, d), w ?? 1, c ?? 0]), 1, 6).forEach((e, i) => (i ? ctx.lineTo(e[0], e[1]) : ctx.moveTo(e[0], e[1]))); ctx.fillStyle = '#1a3a84'; ctx.fill(); ctx.strokeStyle = '#3a62b8'; ctx.lineWidth = 2; ctx.globalAlpha *= .5; ctx.stroke(); ctx.restore(); ctx.save(); ctx.globalAlpha *= far; ctx.fillStyle = pat('#050820', 5); ctx.globalAlpha *= .4; ctx.fillRect(-100, q.y - 10, 2140, 1200); ctx.restore(); if (q.lit > 0) { glow(ctx, 960, q.y + 40, 900, '#ffd98a', .3 * q.lit * far, { sy: .34 }); const P1 = Array.from({ length: 41 }, (_, i) => { const a = lerp(-.62, .62, i / 40); return [960 + Math.sin(a) * (R - 2), cy - Math.cos(a) * (R - 2)]; }); line(ctx, P1, grad(ctx, P1[0][0], 0, P1[40][0], 0, [0, rgba('#ffe9b8', 0)], [.5, '#fff3cc'], [1, rgba('#ffe9b8', 0)]), 5, { a: .6 * q.lit * far }); } });
  row(1); if (q.mid) q.mid(on); row(2); return { on, R, cy };
}
// the star: warm white, a hard core, four slow rays. u = 0 a point … 1 burning
export function star(ctx, x, y, r, t, u, o = {}) { const f = 1 + .05 * sway(t, 1, 2.6), a = o.a ?? 1; ctx.save(); ctx.globalAlpha *= a; glow(ctx, x, y, r * 26 * u * f, '#6f8fe8', .3 * u); glow(ctx, x, y, r * 11 * u * f, '#ffe2a0', .75 * u); glow(ctx, x, y, r * 4.4, '#fffbe6', .5 + .5 * u); if (u > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { const g = i * Math.PI / 2 + .04 * sway(t, 2), L = r * (i % 2 ? 13 : 17) * u * (1 + .06 * sway(t, i * 2, 3)), w = r * .3; const P0 = [[Math.cos(g) * L, Math.sin(g) * L], [Math.cos(g + 1.57) * w, Math.sin(g + 1.57) * w], [Math.cos(g - 1.57) * w, Math.sin(g - 1.57) * w]].map(([p, q]) => [x + p, y + q]); fill(ctx, poly(P0), gradR(ctx, x, y, L, [0, 'rgba(255,248,224,.9)'], [1, 'rgba(255,220,150,0)'])); } ctx.restore(); } fill(ctx, circ(x, y, r), '#fffdf2'); ctx.restore(); }

// =====================================================================================================================
// THE KEY PICTURE IN PARTS (2.27, 2.28): the night without the page, and the page alone, so that the page can stand up and turn
// =====================================================================================================================
export const LBP = { x: 616, y: 276, w: 680, h: 656 };
// the sky and the floor behind the page: the picture of the kit, the page taken out (colours of both sides carried across, grain kept)
export const lbClean = (ctx, dx = 0, dy = 0) => { const top = dy - 140; if (top > 0) { ctx.fillStyle = '#070a26'; ctx.fillRect(-1920, -1080, 5760, 1082 + top); } ctx.drawImage(plate('s2lbclean', 2400, 1360, (x, w, h) => {
  x.save(); x.translate(240, 140); K.leitbild(x, 0, { du: false, dust: 0, starA: 0, ink: 0 }); x.restore(); const im = x.getImageData(0, 0, w, h), d = im.data, L0 = 240 + 440, R0 = 240 + 1460, y0 = 140 + 200, y1 = 140 + 917, src = new Uint8ClampedArray(d);
  const av = (x0, x1, y) => { const c = [0, 0, 0]; let n = 0; for (let j = -14; j <= 14; j += 2) { const yy = y + j > y1 - 2 ? 2 * (y1 - 2) - y - j : y + j; for (let i = x0; i < x1; i += 5) { const p = (yy * w + i) * 4; c[0] += src[p]; c[1] += src[p + 1]; c[2] += src[p + 2]; n++; } } return c.map((v) => v / n); };
  for (let y = y0; y < y1; y++) { const a = av(L0 - 90, L0, y), b = av(R0, R0 + 90, y), tv = E.sio(seg(y, y0, y0 + 90)); for (let i = L0 - 60; i < R0 + 60; i++) { const u = clamp((i - L0) / (R0 - L0)), e = Math.min(1, seg(i, L0 - 60, L0), 1 - seg(i, R0, R0 + 60)) * tv, p = (y * w + i) * 4, n = (K.noiseAt(i * .9, y * .9) - .5) * 9; for (let c = 0; c < 3; c++) d[p + c] = lerp(src[p + c], lerp(a[c], b[c], E.sio(u)) + n, e); } }
  x.putImageData(im, 0, 0); }), -240 + dx, top); if (top > 0) { ctx.fillStyle = grad(ctx, 0, top, 0, top + 240, '#070a26', [.3, rgba('#070a26', .72)], [1, rgba('#070a26', 0)]); ctx.fillRect(-1920, top, 5760, 240); } };
// the page alone with heading and rows, cut out; o.blank: without ink
const asImage = freeze;
export const lbPage = (blank = false) => asImage(plate('s2lbpage' + (blank ? 'b' : ''), 2040, 1968, (x) => { x.scale(3, 3); x.translate(-LBP.x, -LBP.y); x.beginPath(); poly(K.LB.page)(x); x.clip(); K.leitbild(x, 0, { du: false, dust: 0, starA: 0, ink: blank ? 0 : 1 }); }));

// a foam edge across the whole picture (screen space): y = height of the edge, k = size; returns the edge
export function foamEdge(t, y, amp = 34) { return Array.from({ length: 49 }, (_, i) => { const x = -240 + i * 50; return [x, y + amp * Math.sin(x * .0052 + 1.1 + t * .7) + amp * .45 * Math.sin(x * .0127 + 2.3 - t)]; }); }
export function foam(ctx, e, k, t, o = {}) { line(ctx, e.map(([x, y]) => [x, y + 7 * k]), '#141c55', 20 * k, { a: .3 }); line(ctx, e.map(([x, y]) => [x, y - 30 * k]), '#bfe6fb', 5 * k, { a: .5 }); line(ctx, e.map(([x, y]) => [x, y - 66 * k]), '#a9d8f6', 3 * k, { a: .3 }); line(ctx, e, '#f4fbff', 17 * k, { a: .97 }); for (let i = 0; i < 130; i++) { const u = ((i * .618) % 1) * (e.length - 1), j = Math.min(e.length - 2, u | 0), f = u - j, x = lerp(e[j][0], e[j + 1][0], f), y = lerp(e[j][1], e[j + 1][1], f), r = (5 + 15 * ((i * .377) % 1) ** 2) * k; fill(ctx, circ(x + 8 * k * sway(t, i, 2), y - r * (.4 + 2 * ((i * .73) % 1)), r), i % 3 ? '#eef8ff' : '#cdeafb'); } }

// =====================================================================================================================
// HIS LIST (2.28 – 2.38): a slate as high as a house, in the light of one lantern. Every field holds a chalk SKETCH (points, nets, circles, lines), a question mark and a box:
// four columns of 17 are the 68 open ones, the fifth, beside the ladder, holds older ones that carry their mark already. No formulas: nothing here claims to be a real question.
// Board units: u −340 … 340 to the right, v = height over the ground
// =====================================================================================================================
export const QMARK = [curveOpen([[.03, .26], [.1, .06], [.28, 0], [.47, .09], [.5, .28], [.37, .47], [.27, .6], [.26, .75]], 7), [[.255, .965], [.265, .975]]];
export const BRD = { w: 348, top: 646, bot: 14, T: 16, rows: 17, cols: 5, N: 83, OPEN: 68, pitch: 35, v0: 609, cw: 118, cap: 12, box: 14.5 };
// where field i stands: u of its beginning, v of its middle line
export const rowAt = (i) => { const c = (i / BRD.rows) | 0, r = i % BRD.rows; return { c, r, u: -340 + c * BRD.cw, v: BRD.v0 - r * BRD.pitch }; };
export const QU = 67, BU = 89, SU = 100;   // a field: the sketch (0 … 58), its question mark, a box, room for the word SOLVED (distances from the start of the row)
export const PERSONAL = 48;   // his own question: a row of strokes at equal distances. Does it always go on like that, as long as you like? (Q8)
export const FIRST = 68;      // the one that gets its mark in 2.31, at the top of the column beside the ladder. All after it have their mark from the start
export const STEPS = { n: 8, x0: 3, d: 7.4, h: 8.6 };   // the strokes of his question
const SKETCH = (() => {
  const r = prng(6811), R = (a, b) => a + (b - a) * r(), arc = (cx, cy, q, a0 = 0, a1 = TAU, n = 20) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + q * Math.cos(a), cy + q * Math.sin(a)]; }), ring = (cx, cy, q, n, a0) => Array.from({ length: n }, (_, i) => [cx + q * Math.cos(a0 + i * TAU / n), cy + q * Math.sin(a0 + i * TAU / n)]), closed = (p) => [...p, p[0]], mid = (a, b, u = .5) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
  const kinds = [
    () => { const p = [[3, R(-9, -3)], [R(11, 16), R(6, 11)], [R(19, 25), R(-11, -6)], [R(29, 34), R(3, 9)], [R(38, 44), R(-10, -4)], [R(47, 51), R(6, 11)], [56, R(-7, 0)]]; return { L: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [3, 4], [2, 4], [3, 5], [4, 5], [5, 6], [4, 6]].filter((_, i) => r() < .84 || i % 3 === 0).map(([a, b]) => [p[a], p[b]]), D: p }; },
    () => { const a = [R(5, 9), -10], b = [R(48, 54), R(-11, -8)], c = [R(18, 40), 11.5], m = mid(a, b, R(.36, .64)); return { L: [closed([a, b, c]), [c, m]], D: [a, b, c, m] }; },
    () => { const q = R(9.4, 11.4), d = R(12, 14.6), h = Math.sqrt(q * q - d * d / 4), x = 15; return { L: [arc(x, 0, q), arc(x + d, 0, q), arc(x + 2 * d, 0, q)], D: [[x + d / 2, h], [x + d / 2, -h], [x + 1.5 * d, h], [x + 1.5 * d, -h]] }; },
    () => { const n = 5 + ((r() * 3) | 0), p = ring(15, 0, 11.8, n, R(0, 6)), q = ring(44, 0, 11.8, n, R(0, 6)); return { L: [closed(p), closed(q), ...q.map((e, i) => [e, q[(i + 2) % n]]).slice(0, n)], D: p }; },
    () => { const D = [], w = [[0, ((r() * 3) | 0)]]; for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) D.push([4 + i * 7.2, -9.5 + j * 9.5]); while (w[w.length - 1][0] < 7) { const [a, b] = w[w.length - 1], v = r(); w.push(v < .5 || (w.length > 1 && w[w.length - 2][0] === a) ? [a + 1, b] : [a, b < 1 ? b + 1 : b > 1 ? b - 1 : b + (r() < .5 ? 1 : -1)]); } return { L: [w.map(([a, b]) => [4 + a * 7.2, -9.5 + b * 9.5])], D }; },
    () => { const p = ring(29, 0, 12, 7, R(0, 1)), L = [arc(29, 0, 12)]; for (let i = 0; i < 7; i++) if (r() < .8) L.push([p[i], p[(i + 3) % 7]]); return { L: [...L, arc(6, -7, 3.4, 0, TAU, 12), arc(52, 7, 3.4, 0, TAU, 12)], D: p }; },
    () => { const a = R(.1, .5), s = (cx, q, a0) => closed(ring(cx, 0, q, 4, a0)); return { L: [s(14, 12.4, .785), s(14, 8.9, a), s(14, 5.6, .785), s(43, 12.4, .785), s(43, 8.8, 0), s(43, 6, .785)], D: [[14, 0], [43, 0]] }; },
    () => { const n = 7, u = [], d = []; for (let i = 0; i <= n; i++) (i % 2 ? u : d).push([4 + i * 7.3 + R(-1.6, 1.6), i % 2 ? 9.5 : -9.5]); const z = []; for (let i = 0; i < 4; i++) { z.push(d[i]); z.push(u[i]); } return { L: [[[0, 9.5], [58, 9.5]], [[0, -9.5], [58, -9.5]], z], D: [...u, ...d] }; },
    () => { const L = [], D = [[3, 0]], go = (x, y, h, n) => { if (n > 3) return; for (const s of [1, -1]) { const q = [x + 17.4, y + s * h]; L.push([[x, y], q]); D.push(q); go(q[0], q[1], h * .5, n + 1); } }; go(3, 0, 6.6, 1); return { L, D }; },
    () => { const p = [3]; while (p.length < 7) p.push(p[p.length - 1] + R(5, 12)); const f = 53 / (p[6] - 3), x = p.map((v) => 3 + (v - 3) * f); return { L: [[[0, -7], [58, -7]], ...x.slice(1).map((b, i) => Array.from({ length: 11 }, (_, j) => { const a = x[i], u = j / 10; return [lerp(a, b, u), -7 + (b - a) * 1.7 * 4 * u * (1 - u) * .5]; }))], D: x.map((v) => [v, -7]) }; },
    () => { const s = r() < .5 ? 1 : -1; return { L: [Array.from({ length: 60 }, (_, i) => { const a = i / 59 * TAU * 2.6, q = 1 + 11 * i / 59; return [15 + q * Math.cos(a), s * q * Math.sin(a)]; }), [[15, 0], [56, R(6, 10)]], [[15, 0], [56, R(-10, -6)]]], D: [[15, 0]] }; },
    () => { const L = [[[0, -11], [58, -11]]], D = []; let x = 3; while (x < 56) { const h = R(4, 22); L.push([[x, -11], [x, -11 + h]]); D.push([x, -11 + h]); x += 5.9; } return { L, D }; },
    () => { const p = [[4, -10], [24, 10], [30, -11]], q = [[22, -3], [52, 11], [55, -9]]; const j = (e) => [e[0] + R(-2, 2), e[1] + R(-1.5, 1.5)]; return { L: [closed(p.map(j)), closed(q.map(j))], D: [] }; },
    () => { const q = R(10.6, 11.8); return { L: [arc(15, 0, q), arc(15, 0, q * .5), [[15 - q, 0], [15 + q, 0]], arc(44, 0, q), closed(ring(44, 0, q, 3, 1.57))], D: [[15, 0], [44, 0]] }; },
  ];
  const o = []; let last = [-1, -1, -1, -1]; for (let i = 0; i < BRD.N; i++) {
    if (i === PERSONAL) { o.push({ L: Array.from({ length: STEPS.n }, (_, j) => [[STEPS.x0 + j * STEPS.d, -STEPS.h], [STEPS.x0 + j * STEPS.d, STEPS.h]]), D: [] }); continue; }
    let k; do k = (r() * kinds.length) | 0; while (last.includes(k) || (i >= BRD.rows && o[i - BRD.rows].k === k)); last = [k, ...last.slice(0, 3)]; const e = kinds[k](), wo = () => R(-.32, .32); o.push({ k, L: e.L.map((p) => p.map(([x, y]) => [x + wo(), y + wo()])), D: e.D.map(([x, y]) => [[x, y], [x + .02, y]]) });
  } return o; })();
// which 25 of the 68 the machines answer between August and December, and in which order (evenly over the board, his own one of them)
export const DONE = (() => { const r = prng(2531), o = [], ok = (i) => !o.some((j) => ((j / 17) | 0) === ((i / 17) | 0) && Math.abs(j - i) === 1); let c = 0, guard = 0; while (o.length < 24 && guard++ < 9000) { const i = c * 17 + ((r() * 17) | 0); if (o.includes(i) || i === PERSONAL || Math.abs(i - PERSONAL) === 1 || (!ok(i) && r() < .86) || (o.length && Math.abs((o[o.length - 1] % 17) - (i % 17)) < 4)) continue; o.push(i); c = (c + 1 + ((r() * 2) | 0)) % 4; } o.splice(13, 0, PERSONAL); return o; })();
export const DONEAT = (() => { const m = new Map(); DONE.forEach((i, n) => m.set(i, n)); return m; })();
const CHALK = '#eef2ff';
// strokes in chalk: a soft line and the grain of the slate over it. list = [pts, …] in screen px
export function chalk(ctx, list, w, col = CHALK, a = 1) { if (a <= 0 || !list.length) return; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); for (const p of list) p.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); const g0 = ctx.globalAlpha; ctx.lineWidth = Math.max(1, w); if (w < 5) { ctx.globalAlpha = g0 * a * .86; ctx.strokeStyle = col; ctx.stroke(); } else { ctx.globalAlpha = g0 * a * .56; ctx.strokeStyle = col; ctx.stroke(); ctx.lineWidth = w * .82; ctx.globalAlpha = g0 * a; ctx.strokeStyle = pat(col, 9); ctx.stroke(); ctx.lineWidth = w * 1.22; ctx.globalAlpha = g0 * a * .8; ctx.strokeStyle = pat(col, 3); ctx.stroke(); } ctx.restore(); }
const part = (p, u) => { if (u >= 1) return p; const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const at = u * L[L.length - 1], o = [p[0]]; for (let i = 1; i < p.length; i++) { if (L[i] <= at) o.push(p[i]); else { const f = (at - L[i - 1]) / (L[i] - L[i - 1] || 1); o.push([lerp(p[i - 1][0], p[i][0], f), lerp(p[i - 1][1], p[i][1], f)]); break; } } return o; };
export const partList = (list, u) => { if (u >= 1) return list; if (u <= 0) return []; const n = list.length, m = u * n, o = []; for (let i = 0; i < n && i < m; i++) o.push(part(list[i], Math.min(1, m - i))); return o; };
// SOLVED in chalk capitals, unit = cap height
const CAPS = { S: [.56, [[.52, .15], [.4, .03], [.24, 0], [.07, .1], [.06, .3], [.2, .44], [.4, .55], [.53, .72], [.46, .92], [.26, 1], [.04, .9]]], O: [.7, [[.36, 0], [.12, .12], [.02, .4], [.04, .72], [.18, .95], [.38, 1], [.58, .88], [.68, .6], [.65, .28], [.52, .06], [.36, 0]]], L: [.48, [[.04, 0], [.05, 1]], [[.05, 1], [.5, .97]]], V: [.62, [[.02, 0], [.32, 1]], [[.32, 1], [.62, 0]]], E: [.5, [[.05, 0], [.05, 1]], [[.05, .02], [.5, 0]], [[.05, .5], [.42, .48]], [[.05, 1], [.52, .97]]], D: [.64, [[.05, 0], [.05, 1]], [[.05, .01], [.38, .06], [.62, .3], [.63, .66], [.42, .92], [.05, 1]]] };
export const SOLVEDW = (() => { const o = []; let x = 0, n = 0; for (const ch of 'SOLVED') { const g = CAPS[ch], y0 = [0, .02, -.02, .01, -.01, .02][n++]; for (const st of g.slice(1)) { const p = st.map(([a, b]) => [x + a + (1 - b) * .05, b + y0]); o.push(st.length > 4 ? curveOpen(p, 6) : p); } x += g[0] + .16; } return { S: o, w: x - .16 }; })();
export const TICK = [[-.34, .02], [-.12, .3], [.44, -.42]];
// the fields themselves. P(u, v) → [x, y] on the screen, k = px per unit. st: { mark(i) 0…1 how far the mark of field i is written (default: the older ones), wiped(i) 0…1,
// col(i), lit(i) 0…1 the question mark glows amber, cyan(i) 0…1 the light of the machine lies on the field, dim 0…1, solo 0…1 only the question marks, only: [i, …], old: strength of the older marks }
export const CH = { sk: '#dbe6d3', dim: '#5f8375', q: '#f3f7e6', mark: '#8fe6ff', old: '#a5cfcf' };
export function questions(ctx, t, P, k, st = {}) {
  const w = Math.max(1, 1.15 * k), cap = BRD.cap, vis = []; for (let i = 0; i < BRD.N; i++) { if (st.only && !st.only.includes(i)) continue; const q = rowAt(i), a = P(q.u - 12, q.v + 20), b = P(q.u + 158, q.v - 20); if (Math.max(a[0], b[0]) < -40 || Math.min(a[0], b[0]) > 1960 || Math.min(a[1], b[1]) > 1120 || Math.max(a[1], b[1]) < -40) continue; vis.push([i, q]); }
  const to = (q, x0, c, lift = .5) => ([x, y]) => P(q.u + x0 + x * c, q.v + (lift - y) * c), sk = (q) => ([x, y]) => P(q.u + x, q.v + y), groups = new Map(), add = (col, a, ww, list) => { const key = col + '|' + a.toFixed(2) + '|' + ww.toFixed(1); if (!groups.has(key)) groups.set(key, { col, a, ww, l: [] }); groups.get(key).l.push(...list); };
  const dim = st.dim ?? 0, so = 1 - (st.solo ?? 0), cy = st.cyan ? new Map(vis.map(([i]) => [i, st.cyan(i)])) : null;
  if (cy) for (const [i, q] of vis) { const c = cy.get(i); if (c <= .01) continue; const fr = (e, h) => { const a = P(q.u - 6 - e, q.v + h + e), b = P(q.u + BU + 11 + e, q.v - h - e); return rrect(a[0], a[1], b[0] - a[0], b[1] - a[1], (5 + e) * k); }, m = P(q.u + 47, q.v); ctx.save(); ctx.globalAlpha *= c; glow(ctx, m[0], m[1], 92 * k, '#2fb6e4', .5, { sy: .42 }); fill(ctx, fr(3.2, 14), rgba('#2fb0dc', .28)); fill(ctx, fr(1.2, 14), rgba('#35b9e6', .42)); fill(ctx, fr(-1.4, 14), '#2a9cc6'); wire(ctx, fr(0, 14), '#c9f5ff', Math.max(1, .7 * k), .9); ctx.restore(); }
  for (const [i, q] of vis) { const m = st.mark ? st.mark(i) : i > FIRST ? 1 : 0, wi = st.wiped ? st.wiped(i) : 0, own = st.col ? st.col(i) : null, c = cy ? cy.get(i) : 0, d = own ? 0 : dim * (1 - c), a = 1 - .74 * d, base = mixc(CH.sk, CH.dim, d), cc = own || (c > 0 ? mixc(base, '#f4fdff', c) : base), S = SKETCH[i], th = 1 + .35 * c;
    const B = BRD.box / 2, bx = [[-B, B * .96], [B * 1.02, B], [B * .97, -B], [-B * 1.03, -B * .98], [-B, B * .96]].map(([x, y]) => P(q.u + BU + x, q.v + y)), nb = st.nobox ? st.nobox(i) : 0; if (nb < 1 && so > .01) add(cc, .84 * a * (1 - nb) * so, w * th, [bx]);
    if (so > .01) { const as = (own || c > .3 ? 1 : .8) * a * so * (i === PERSONAL ? st.own ?? 1 : 1); if (as > .01) { add(cc, as, w * th, S.L.map((p) => p.map(sk(q)))); if (S.D.length) add(cc, as, w * 2.9 * th, S.D.map((p) => p.map(sk(q)))); } }
    const li = st.lit ? st.lit(i) : 0, qc = li > 0 ? mixc(CH.q, '#ffd27a', li) : own || (c > 0 ? '#ffffff' : mixc(CH.q, CH.dim, d * .7)); if (li > .02) { const g = P(q.u + QU + 3.6, q.v); glow(ctx, g[0], g[1], 25 * k * (1 + .4 * li), '#ffb84a', .5 * li); } add(qc, a * (own ? 1 : so), w * (1.3 + .5 * li) * th, QMARK.map((p) => p.map(to(q, QU, cap * (1.18 + .16 * li)))));
    if (m > 0) { const old = i > FIRST, mc = st.mcol ? st.mcol(i) : old ? CH.old : CH.mark, ma = old ? st.old ?? .8 : 1, u1 = seg(m, 0, .4), u2 = seg(m, .36, 1); if (wi < 1 && so > .01) { const fa = (1 - wi) * a * so * ma; add(mc, fa, w * 1.5, partList([TICK.map(([x, y]) => P(q.u + BU + x * BRD.box * 1.15, q.v - y * BRD.box * 1.15))], u1)); add(mc, fa, w * 1.3, partList(SOLVEDW.S.map((p) => p.map(to(q, SU, cap))), u2)); } } }
  for (const g of groups.values()) chalk(ctx, g.l, g.ww, g.col, g.a);
}
// the slate: face with old traces of the sponge, frame of wood. P as above
export function slate(ctx, P, k, o = {}) {
  const c = [P(-BRD.w, BRD.top), P(BRD.w, BRD.top), P(BRD.w, BRD.bot), P(-BRD.w, BRD.bot)], sh = poly(c), x0 = Math.min(...c.map((p) => p[0])), x1 = Math.max(...c.map((p) => p[0])), y0 = Math.min(...c.map((p) => p[1])), y1 = Math.max(...c.map((p) => p[1]));
  fill(ctx, sh, grad(ctx, x0, y0, x0 + (x1 - x0) * .4, y1, '#2d5449', [.5, '#24463e'], [1, '#1b3631'])); clipTo(ctx, sh, () => { const r = prng(71); for (let i = 0; i < 9; i++) { const u = -300 + r() * 600, v = 60 + r() * 540, p = P(u, v), R = (70 + 90 * r()) * k; if (p[0] < -R || p[0] > 1920 + R || p[1] < -R || p[1] > 1080 + R) { r(); continue; } ctx.save(); ctx.globalAlpha *= .1 + .1 * r(); ctx.fillStyle = gradR(ctx, p[0], p[1], R, [0, '#cfe3cf'], [.6, rgba('#a9c8b2', .5)], [1, rgba('#a9c8b2', 0)]); ctx.fillRect(p[0] - R, p[1] - R, 2 * R, 2 * R); ctx.restore(); }
    ctx.save(); ctx.globalAlpha *= .3; ctx.fillStyle = pat('#0d2420', 4); ctx.fillRect(Math.max(-60, x0), Math.max(-60, y0), Math.min(2040, x1 - x0), Math.min(1200, y1 - y0)); ctx.restore(); });
  if (o.frame !== false) { const f = 9, q = (a, b) => [P(a[0], a[1]), P(b[0], b[1])], rail = (a, b, dx, dy) => { const p = [P(a[0], a[1]), P(b[0], b[1]), P(b[0] + dx, b[1] + dy), P(a[0] + dx, a[1] + dy)]; fill(ctx, poly(p), '#7a4e33'); line(ctx, [p[0], p[1]], '#c98f58', Math.max(1, 1.4 * k), { a: .8 }); line(ctx, [p[2], p[3]], '#3e2524', Math.max(1, 1.2 * k), { a: .9 }); }; const W = BRD.w, T = BRD.top, B = BRD.bot; rail([-W - f, T + f], [W + f, T + f], 0, -f); rail([-W - f, B], [W + f, B], 0, -f); rail([-W - f, T + f], [-W - f, B - f], f, 0); rail([W, T + f], [W, B - f], f, 0); }
}
// a ladder that leans on it: foot (u, z), head (u, v). P3(u, v, z)
// Thomas Bloom wears brown tweed: warm against the slate, never yellow. (an own outfit beside those of the kit)
export const TAN = { fill: '#bd8770', lit: '#f6cda2', shade: '#6f4358', dark: '#3d2640', line: '#573449' };   // his skin in lantern light
export const TWEED = { fill: '#6b5058', lit: '#cf9f80', shade: '#34264a', dark: '#241a38', seam: '#2c2040' };
// two lighter outfits: people at night have to stand out from the blue behind them
const LEGS = { fill: '#262d62', lit: '#4c5fa8', shade: '#0e133c', dark: '#0a0e2e' };
K.WEAR.steel = { m: { fill: '#5b74b8', lit: '#b7cbf5', shade: '#26356f', dark: '#1a2554', seam: '#22306a' }, hem: 41, leg: LEGS };
K.WEAR.steelLong = { ...K.WEAR.steel, hem: 25 };
K.WEAR.mauve = { m: { fill: '#7d639c', lit: '#d0b2dc', shade: '#3a2c60', dark: '#281f4a', seam: '#352857' }, hem: 21, leg: LEGS };
K.WEAR.sand = { m: { fill: '#8a7280', lit: '#e2bd9c', shade: '#443352', dark: '#2e2440', seam: '#3b2c48' }, hem: 30, leg: LEGS };
K.WEAR.tweed = { m: TWEED, hem: 41, leg: { fill: '#262d62', lit: '#4c5fa8', shade: '#0e133c', dark: '#0a0e2e' } };
export const LAD = { u: 317, w: 21, top: 634, z0: 74, z1: 13 };
export function ladder(ctx, P3, k, o = {}) { const u = o.u ?? LAD.u, w = LAD.w, at = (s, v) => P3(u + s * w * lerp(1.12, .92, v / LAD.top), v, lerp(LAD.z0, LAD.z1, v / LAD.top)), n = 25; for (const [c, dw, a] of [['#080d2c', 3, .35]]) for (const s of [-1, 1]) line(ctx, [at(s, 0), at(s, LAD.top)].map(([x, y]) => [x + 7 * k, y + 3 * k]), c, dw * 1.7 * k, { a }); for (let i = 1; i < n; i++) { const v = i * LAD.top / n, a = at(-1, v), b = at(1, v); line(ctx, [a, b], '#5a3627', 3.3 * k); line(ctx, [[a[0], a[1] - .9 * k], [b[0], b[1] - .9 * k]], '#d9a468', 1.2 * k, { a: .85 }); } for (const s of [-1, 1]) { line(ctx, [at(s, 0), at(s, LAD.top)], '#7a4e33', 4.4 * k); line(ctx, [at(s, 0), at(s, LAD.top)].map(([x, y]) => [x - 1.1 * k, y]), '#e0ad72', 1.3 * k, { a: .85 }); } }
// the page of the key picture on the front of the same panel, turned in space: C = cam3 with yaw
export function pagePanel(ctx, C, sh = 0) { const X9 = (x, y) => C.p(x, y, -BRD.T / 2), pg = [[-239, 626], [183, 626], [255, 552], [320, 0], [-322, 0]].map(([x, y]) => X9(x, y)), wd = Math.abs(pg[4][0] - pg[3][0]); if (wd < 70) { fill(ctx, poly(pg), grad(ctx, pg[4][0], 0, pg[3][0], 0, '#ffe9a6', '#f0b04a')); return; }
  const im = lbPage(), X0 = LBP.x - 955, f = (v) => { const X = X0 + LBP.w * v; return { a: C.p(X, 918 - LBP.y, -BRD.T / 2), b: C.p(X, 918 - LBP.y - LBP.h, -BRD.T / 2), sh }; }; bent(ctx, im, f, C.p(0, 0, 0)[2] > 1.25 ? 240 : 96, { vertical: true, ov: .8 }); }

// dust of chalk: em = [[t0, x, y, n], …] in screen px at the moment it breaks off, falls and drifts
export function chalkDust(ctx, t, em, k = 1, col = '#dfe8ff') { let n = 0; for (const [t0, x, y, m] of em) { const T = t - t0; if (T < 0 || T > 1.5) { n += m; continue; } for (let i = 0; i < m; i++, n++) { const a = rn(n * 3), b = rn(n * 3 + 1), c = rn(n * 3 + 2), d = rn(n * 5 + 401), T1 = T * (.7 + .6 * d), px = x + (a - .5) * 70 * k + (b - .5) * 46 * k * T1, py = y + (c - .5) * 34 * k + (40 + 190 * b) * k * T1 * T1 + 20 * k * T1 * (d - .3), r = (.9 + 2.7 * d ** 3) * k ** .6; ctx.save(); ctx.globalAlpha *= .85 * (1 - T / 1.5) * (.25 + .75 * a); fill(ctx, circ(px, py, r), col); ctx.restore(); } } }
// a stick of chalk between the fingers: tip at (x, y), a = direction of its axis
export const chalkStick = (ctx, x, y, s, a = -52 * Math.PI / 180, col = '#e9f1ff') => { const M = (p) => xf(p, { x, y, s, r: a }); solid(ctx, poly(M([[1, -5], [8, -10], [150, -11], [153, 0], [150, 11], [8, 10], [1, 6]])), { fill: col, light: [-.5, -.85], lit: '#ffffff', litW: 8 * s, shade: '#8fa0d8', shadeW: 11 * s }); };

// =====================================================================================================================
// THE GAP (2.35, 2.36): two cliffs at night, the question on the other side, a ladder laid across it. Units as on his board (a man = 150), Z = away from us, near edge at Z = 0, far edge at Z = GL
// =====================================================================================================================
export const GL = 1100, GP = 634 / 25, SIGN = 330;   // width of the gap, distance of two rungs, height of the sign
const edgeOf = (seed, amp) => { const r = prng(seed), side = () => { const xs = []; let x = 0, d = 17; while (x < 2700) { xs.push(x); x += d * (.45 + 1.5 * r() ** 1.6); if (x > 260) d *= 1.1; } return xs; }, a = side().slice(1).map((v) => -v).reverse().concat(side()); return a.map((v) => [v, amp * ((r() - .5) * 1.1 + .6 * Math.sin(v * .021 + seed) + .4 * Math.sin(v * .0061 + 2))]); };
const NEARE = edgeOf(41, 9).map(([x, z]) => [x, z - 12]), FARE = edgeOf(77, 26), ROCK = (() => { const r = prng(355); return FARE.map(() => [r(), r(), r(), r()]); })(), STONES = (() => { const r = prng(912); return Array.from({ length: 26 }, () => [(r() - .5) * 900, -34 - 190 * r() ** 1.4, 1.6 + 5 * r() ** 2, r()]); })();
const PEAKS = [[1, 71, 520], [.62, 29, 340]].map(([h, sd, st]) => { const r = prng(sd), o = []; for (let x = -7000; x < 7000; x += st * (.7 + .7 * r())) { const y = h * (190 + 430 * r() + 130 * Math.sin(x * .0011 + sd)); o.push([x, y], [x + st * (.16 + .12 * r()), y * (.72 + .1 * r())], [x + st * (.34 + .1 * r()), y * (.42 + .16 * r())]); } return o; });
// day 0…1: 0 = night, 1 = the last light of an evening (a memory: the first step was years before)
const dayC = (D) => (n, d) => (D <= 0 ? n : D >= 1 ? d : mixc(n, d, D));
export const gapSky = (ctx, hy, a = 1, D = 0) => { const c = dayC(D); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = grad(ctx, 0, hy - 760, 0, hy + 40, c('#070b2a', '#3d3566'), [.55, c('#0d1748', '#6a4a78')], [.78, c('#152669', '#9c6488')], [.9, c('#19307c', '#d68a82')], [.965, c('#1c3485', '#f3b184')], [1, c('#1d3688', '#ffd997')]); ctx.fillRect(-1920, -1080, 5760, 3240); ctx.restore(); };
export const DEEP = '#0b1340';
// st: { hy (height of the horizon on the screen), starA, warm 0…1 light of the sign, lamp: [X, Z] his lantern, thud 0…1, col of the sign, near: false }
export function gapFar(ctx, t, C, st = {}) {
  const hy = st.hy, col = st.col || '#ffc25a', wm = st.warm ?? 1, D = st.day ?? 0, dc = dayC(D), deep = dc(DEEP, '#33264c'); gapSky(ctx, hy, 1, D); if (D > 0 && hy > -200) { ctx.save(); ctx.globalAlpha *= D; glow(ctx, 1560, hy - 6, 760, '#ffd48a', .75, { sy: .5 }); ctx.restore(); } if ((st.starA ?? 1) > 0) K.stars(ctx, t, { a: st.starA ?? 1, hide: (x, y) => y > hy - 8 });
  if (hy > -200) PEAKS.forEach((L, j) => { const z = GL + 5200 - j * 900, p = L.map(([x, y]) => C.p(x, Math.max(24, y), z)); fill(ctx, poly([...p, [4600, hy + 60], [-2700, hy + 60]]), grad(ctx, 0, hy - 100, 0, hy + 6, dc(['#1a2f78', '#13225c'][j], ['#a87089', '#80567c'][j]), dc(['#1e3987', '#182a6c'][j], ['#e2a088', '#b87a80'][j]))); });
  // the plateau on the other side
  const top = FARE.map(([x, z]) => C.p(x, 0, GL + z)), hz = [C.p(5200, 0, GL + 5200), C.p(-5200, 0, GL + 5200)]; const yT = Math.min(...top.slice(20, -20).map((p) => p[1]));
  fill(ctx, poly([...top, [4600, hz[0][1]], [-2700, hz[1][1]]]), grad(ctx, 0, hy, 0, yT + 40, dc('#1b2f78', '#e0a07c'), [.5, dc('#1a2a70', '#b9786f')], [1, dc('#22358a', '#d79a74')])); clipTo(ctx, poly([...top, [4600, hz[0][1]], [-2700, hz[1][1]]]), () => { ctx.save(); ctx.globalAlpha *= .35; ctx.fillStyle = pat(D > .5 ? '#5a3350' : '#0b1240', 5); ctx.fillRect(-60, hy - 20, 2040, 900); ctx.restore(); const c = C.p(0, 0, GL + 74); glow(ctx, c[0], c[1], 520 * c[2], col, .62 * wm, { sy: .3 }); });
  // the wall of rock below it, going down into the mist
  fill(ctx, poly([...top, [4600, 3200], [-2700, 3200]]), deep); const H = 980, bot = FARE.map(([x, z], i) => C.p(x + 26 * (ROCK[i][0] - .5), -H, GL + z + 30 * ROCK[i][1])); for (let i = 0; i + 1 < top.length; i++) { const a = top[i], b = top[i + 1], c = bot[i + 1], d = bot[i]; if (Math.max(a[0], b[0], c[0], d[0]) < -30 || Math.min(a[0], b[0], c[0], d[0]) > 1950 || Math.min(a[1], b[1]) > 1110) continue; const sl = (FARE[i + 1][1] - FARE[i][1]) / (FARE[i + 1][0] - FARE[i][0]), lit = clamp(.42 + sl * .55 + .22 * (ROCK[i][2] - .5)), base = mixc(dc('#172465', '#573a5c'), dc('#3a55b0', '#cf8d68'), lit), y0 = Math.min(a[1], b[1]), y1 = Math.max(c[1], d[1]);
    fill(ctx, poly([[a[0] - .6, a[1]], [b[0] + .6, b[1]], [c[0] + .6, c[1]], [d[0] - .6, d[1]]]), grad(ctx, 0, y0, 0, y1, mixc(base, dc('#6f8fe6', '#ffd9a0'), .3 * lit), [.05, base], [.34, mixc(base, dc('#101a52', '#4a3258'), .6)], [.62, deep], [1, deep])); }
  ctx.save(); ctx.beginPath(); poly([...top, ...bot.slice().reverse()])(ctx); ctx.clip(); ctx.globalAlpha *= .3; ctx.fillStyle = pat(D > .5 ? '#331f3c' : '#0a1038', 6); ctx.fillRect(-60, yT - 10, 2040, 1300); ctx.restore();
  // ledges and cracks
  for (let j = 0; j < 4; j++) { const Y = -60 - j * 95; for (let i = 3; i + 2 < top.length; i += 2) { const q = ROCK[(i * 3 + j * 7) % ROCK.length]; if (q[0] < .52) continue; const a = C.p(FARE[i][0], Y - 30 * q[1], GL + FARE[i][1] - 4), b = C.p(FARE[i + 1][0] + 14 * q[2], Y - 30 * q[1] - 8 * (q[3] - .5), GL + FARE[i + 1][1] - 4); if (b[0] < -20 || a[0] > 1940 || a[1] > 1100) continue; line(ctx, [a, b], dc('#7e9bee', '#ffd0a0'), 2.6 * a[2], { a: .34 * (1 - j / 4.6) }); line(ctx, [[a[0], a[1] + 5 * a[2]], [b[0], b[1] + 5 * a[2]]], dc('#080d30', '#2c1a36'), 5 * a[2], { a: .32 * (1 - j / 5) }); } }
  // the light of the sign on the edge
  for (let i = 0; i + 1 < top.length; i++) { const m = Math.abs((FARE[i][0] + FARE[i + 1][0]) / 2), a = Math.max(.16, .95 * Math.exp(-((m / 330) ** 2)) * wm); if (top[i + 1][0] < -20 || top[i][0] > 1940) continue; line(ctx, [top[i], top[i + 1]], a > .2 ? mixc(dc('#8fa8f0', '#ffe2b0'), col, clamp(a * 1.4)) : dc('#7f9aea', '#ffdcae'), 4.4 * top[i][2], { a: clamp(a + .12) }); }
}
// mist far down, for the look straight into the gap
export const gapMist = (ctx, t, C, a = 1, D = 0) => { const dc = dayC(D); for (let i = 0; i < 9; i++) { const X = -900 + i * 230 + 60 * sway(t, i * 1.7, .5), Z9 = GL * (.18 + .66 * ((i * .618) % 1)), c = C.p(X, -520 - 130 * ((i * .377) % 1), Z9), R = 330 * c[2]; if (c[1] - R > 1100 || c[1] + R < -20 || c[0] + R < -20 || c[0] - R > 1940) continue; ctx.save(); ctx.globalAlpha *= a * .16; ctx.fillStyle = gradR(ctx, c[0], c[1], R, [0, dc('#5f7fe0', '#d98f9a')], [.5, rgba(dc('#4a69cf', '#b9758f'), .5)], [1, rgba(dc('#3b58ba', '#8a5a80'), 0)]); ctx.fillRect(c[0] - R, c[1] - R, 2 * R, 2 * R); ctx.restore(); } };
export function gapNear(ctx, t, C, st = {}) {
  const e = NEARE.map(([x, z]) => C.p(x, 0, z)), low = NEARE.map(([x, z]) => C.p(x, -16, z + 3)); if (Math.min(...e.slice(30, -30).map((p) => p[1])) > 1120) return;
  const D = st.day ?? 0, dc = dayC(D); fill(ctx, poly([...e, ...low.slice().reverse()]), dc('#0a0f38', '#3a2440')); const g = poly([...e, [2600, 1400], [-700, 1400]]), y0 = Math.min(...e.slice(24, -24).map((p) => p[1])); fill(ctx, g, grad(ctx, 0, y0, 0, 1120, dc('#22347f', '#d2946e'), [.4, dc('#182661', '#94606a')], [1, dc('#0f1846', '#4c3454')]));
  clipTo(ctx, g, () => { ctx.save(); ctx.globalAlpha *= .42; ctx.fillStyle = pat(D > .5 ? '#4a2c44' : '#0a1038', 6); ctx.fillRect(-60, y0 - 20, 2040, 1300); ctx.restore(); const s = C.p(0, 0, 0); glow(ctx, s[0], s[1], 300 * s[2], st.col || '#ffb84a', .2 * (st.warm ?? 1), { sy: .3 }); if (st.lamp) { const l = C.p(st.lamp[0], 0, st.lamp[1]); glow(ctx, l[0], l[1], 210 * l[2], '#e08f2c', .72 * (1 - .8 * D), { sy: .36 }); }
    for (const [X, Z9, r, k] of STONES) { const p = C.p(X, 0, Z9); if (p[3] < 60 || p[0] < -80 || p[0] > 2000 || p[1] > 1140) continue; const w = r * p[2]; ctx.save(); ctx.globalAlpha *= .5; fill(ctx, ell(p[0] + w * .3, p[1] + w * .1, w * 1.5, w * .4), '#070b2c'); ctx.restore(); solid(ctx, blob([[p[0] - w, p[1]], [p[0] - w * .7, p[1] - w * (.5 + .3 * k)], [p[0] + w * .1, p[1] - w * (.8 + .2 * k)], [p[0] + w, p[1] - w * .2], [p[0] + w * .8, p[1] + w * .1]], .8), { fill: dc('#24357c', '#9a6668'), light: [lerp(-.5, .7, D), -.8], lit: dc('#8ea6ea', '#ffdcae'), litW: w * .5, shade: dc('#0d1445', '#4a3050'), shadeW: w * .6 }); }
    for (let i = 0; i < 9; i++) { const a = NEARE[(i * 7 + 24) % NEARE.length], d = 12 + 30 * ROCK[i][1], p = [C.p(a[0], 0, a[1]), C.p(a[0] + 9 * (ROCK[i][0] - .5), 0, a[1] - d * .5), C.p(a[0] + 22 * (ROCK[i][2] - .5), 0, a[1] - d)]; if (p[2][3] < 60) continue; line(ctx, p, '#0b1140', 1.5 * p[0][2], { a: .6 }); } });
  for (let i = 0; i + 1 < e.length; i++) { if (e[i + 1][0] < -20 || e[i][0] > 1940 || e[i][3] < 50) continue; const m = Math.abs(NEARE[i][0] - 0), a = .3 + .65 * Math.exp(-((m / 190) ** 2)) * (st.warm ?? 1); line(ctx, [e[i], e[i + 1]], mixc(dc('#9fb4f4', '#ffe6bc'), st.col || '#ffc25a', clamp((a - .3) * 1.5)), 1.5 * e[i][2], { a }); }
}
// the sign on the far side: the question mark of his list, as high as two men. left 0…1 how much of it is there; chk 0…1 the check that takes its place
export function gapSign(ctx, t, C, o = {}) {
  const H = o.h ?? SIGN, c = C.p(0, H / 2, GL + 60), k = c[2] * H, col = o.col || '#ffd27a', L = o.left ?? 1, lt = o.light ?? 1; glow(ctx, c[0], c[1], 2.19 * k * (1 + .03 * sway(t, 2, 2)), o.gcol || '#ffb84a', .5 * lt);
  if (L > 0) chalk(ctx, partList(QMARK.map((p) => p.map(([x, y]) => [c[0] + (x - .26) * k, c[1] + (y - .5) * k])), L), .143 * k, col, 1); return c;
}
// the ladder across the gap: rung i at Z = i · GP. n = how many rungs there are (may be a fraction: the last one grows), on(i) 0…1 lit by the machine, warm(i) amber
export const railW = (z) => LAD.w * lerp(1.12, .92, clamp(z / LAD.top));
export function gapLadder(ctx, C, n, o = {}) {
  const P3 = o.P3 || ((u, z) => C.p(u, (o.y ?? 0) + 2.4, z)), z0 = o.z0 ?? -16, z1 = (Math.max(0, n - 1) + .55) * GP * 1, w = (z) => railW(z), N = 26, far = o.z1 ?? z1, cut = Math.max(z0, o.cut ?? -1e9); if (far <= cut) return;
  for (const s of [-1, 1]) { const zs = Array.from({ length: N + 1 }, (_, i) => cut + (far - cut) * (i / N) ** 2.2); const L = zs.map((z) => P3(s * w(z) - 2.2, z)), R = zs.map((z) => P3(s * w(z) + 2.2, z)); fill(ctx, poly([...L, ...R.slice().reverse()]), o.railCol || '#7a4e33'); const M = zs.map((z) => P3(s * w(z) - 1.2, z)), M2 = zs.map((z) => P3(s * w(z) - .1, z)); fill(ctx, poly([...M, ...M2.slice().reverse()]), o.railLit || '#e0ad72'); }
  for (let i = Math.ceil(n) - 1; i >= 0; i--) { const z = i * GP; if (z < cut - 2) continue; const u = clamp(n - i), a = P3(-w(z), z), b = P3(w(z), z); if (Math.max(a[1], b[1]) < -40 || Math.min(a[1], b[1]) > 1130 || a[3] < 45) continue; const k = a[2], on = o.on ? o.on(i) : 0, wm = o.warm ? o.warm(i) : 0, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], A = [lerp(m[0], a[0], u), lerp(m[1], a[1], u)], B = [lerp(m[0], b[0], u), lerp(m[1], b[1], u)];
    if (on > .02 || wm > .02) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const c9 = on > wm ? '#1b8fc4' : '#e08a24', g9 = Math.max(on, wm); for (const [w9, a9] of k > 2.5 ? [[6, .2], [9, .13], [13, .09], [18, .06], [24, .035]] : [[8, .22], [14, .1]]) line(ctx, [A, B], c9, w9 * k, { a: a9 * g9 }); ctx.restore(); }
    line(ctx, [A, B], mixc(mixc('#5a3627', '#37b6e0', on), '#c9791f', wm), 3.5 * k); line(ctx, [[A[0], A[1] - .95 * k], [B[0], B[1] - .95 * k]], mixc(mixc('#d9a468', '#d8f8ff', on), '#ffe6a0', wm), 1.3 * k, { a: .95 }); }
}

// =====================================================================================================================
// THE SPONGE ON THE SLATE (2.37, 2.38): a wet trace hides what it has passed. paths = [[[u, v], …], …] in units of the board, w = width of the sponge
// =====================================================================================================================
export function wet(ctx, P, k, paths, a = 1, o = {}) {
  if (a <= 0 || !paths.length) return; const L = paths.map((p) => p.map(([u, v]) => P(u, v))), w = o.w ?? 17.6, go9 = (w9, col, al, dy = 0) => { ctx.save(); ctx.globalAlpha *= al * a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = w9 * k; ctx.strokeStyle = col; ctx.beginPath(); for (const p of L) { p.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1] + dy * k) : ctx.moveTo(q[0], q[1] + dy * k))); if (p.length === 1) ctx.lineTo(p[0][0] + .1, p[0][1] + dy * k); } ctx.stroke(); ctx.restore(); }, c = o.col || '#16312b';
  if (k > 2.6) { go9(w + 2.2, pat(c, 3), 1); go9(w + 1.2, pat(c, 6), 1); go9(w + .5, pat(c, 9), 1); go9(w, c, 1); go9(w * .94, pat('#0f2520', 3), .7); } else go9(w, c, 1);
}
// a wiped field: uneven sides, a lower edge that follows the sponge, the strokes still in it. cols = [[u, v of the lower edge], …] from left to right
export function wiped(ctx, P, k, cols, top, a = 1, seed = 0) {
  const n = 26, u0 = cols[0][0], u1 = cols[cols.length - 1][0], low = Math.min(...cols.map((c) => c[1])); if (low > top - 2) return;
  const side = (u, j, v1) => Array.from({ length: n + 1 }, (_, i) => { const v = lerp(top, v1, i / n); return P(u + 4.2 * Math.sin(v * .043 + seed * 2.1 + j * 1.7) + 2.4 * Math.sin(v * .117 + seed + j * 3.1), v); }), wob = (u, v, j) => P(u + 4.2 * Math.sin(v * .043 + seed * 2.1 + j * 1.7), v), L = side(u0, 0, cols[0][1]), R = side(u1, 1, cols[cols.length - 1][1]), B = curveOpen(cols.map(([u, v], i) => wob(u, v, i / (cols.length - 1))), 3), sh = poly([...L, ...B, ...R.reverse()]);
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; for (const [w9, f] of k > 2.6 ? [[3.6, 3], [2.2, 6], [1, 9]] : [[6, 3], [3, 6]]) { ctx.beginPath(); sh(ctx); ctx.closePath(); ctx.strokeStyle = pat('#16312b', f); ctx.lineWidth = w9 * k; ctx.stroke(); } fill(ctx, sh, '#16312b');
  clipTo(ctx, sh, () => { const near = clamp((k - 2.6) / 2.4); for (let i = 0; i < 74; i++) { const v = top - 6 - i * BRD.pitch / 3, r = rn(i * 3 + seed * 7), f9 = i % 3 === 1 ? 1 : near; if (v < low - 8 || f9 <= 0) continue; const q = Array.from({ length: 13 }, (_, j) => { const f = j / 12; return P(lerp(u0 - 6, u1 + 6, f), v + 5 * Math.sin(Math.PI * f) + (r - .5) * 9 * (f - .5) + 1.1 * Math.sin(f * 9 + i)); }); line(ctx, q, i % 2 ? '#3a675a' : '#0e231e', (.7 + 1.9 * r) * k, { a: (.2 + .26 * rn(i + 40)) * f9 }); } }); ctx.restore();
}
// a drop that runs down the slate: from v0 on, len units long, u9 = 0…1 how far, th = thickness
export function runDrop(ctx, P, k, u, v0, len, u9, o = {}) { if (u9 <= 0) return; const n = 14, q = Array.from({ length: n + 1 }, (_, i) => { const f = i / n * u9; return P(u + (o.w ?? .9) * Math.sin(f * 11 + (o.ph ?? 0)) * f, v0 - len * f); }), c = o.col || '#a9dcff', th = (o.th ?? .9) * k; line(ctx, q, '#0c211c', th * 2.2, { a: .5 * (o.a ?? 1) }); line(ctx, q, c, Math.max(.8, th * (o.wl ?? .6)), { a: (o.la ?? .42) * (o.a ?? 1) }); const e = q[n]; ctx.save(); ctx.globalAlpha *= o.a ?? 1; fill(ctx, ell(e[0], e[1] - th * .4, th * 1.05, th * 1.5), c); fill(ctx, circ(e[0] - th * .3, e[1] - th * .8, th * .36), '#ffffff'); ctx.restore(); }
