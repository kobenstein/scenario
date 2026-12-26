// Film 118 · station 2 · own drawings: the rooms, things and people of scenes/s2.mjs. Everything is a pure function of t, drawn with Canvas 2D over the shared kit and the kit of the film.
// Cameras are MAPPINGS (C.p), never ctx.scale, so grain and lines stay sharp from close by. Every room has ONE set of lamps that lights floor, walls and bodies alike.
// Station 6 also uses (names and calls have to stay): slate, questions, chalk, QMARK, BRD, ladder, LAD, TWEED, TAN · slateWall, chalkFields, litWall, eye, eyeMix, eyeWay · the string of 2.14 ·
// man1859, quill, candle · checkOn, handOn, LIST9, sheetPicture, sheetInSpace, goldFloor, youFrom
import { canvas, freeze, H, memo, rgb, sh, soft, W } from '../../../../bausatz/index.mjs';
import * as K from './f118_kit.mjs';
import { LECT, lectBenches, readingLamp } from './f118_s3.mjs';
const { P, E, seg, go, lerp, clamp, sway, breath, flick, prng, fill, clipTo, line, wire, poly, blob, circ, ell, rrect, solid, form, curve, curveOpen, limb, xf, speck, speckR, glow, grad, gradR, rgba, mixc, type, textW, plate, pat, ik, drop } = K;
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

// ---------- flat camera as a mapping, and paths over time ----------
export const cam = ([cx, cy, z = 1]) => ({ z, cx, cy, p: (x, y) => [(x - cx) * z + 960, (y - cy) * z + 540], X: (x) => (x - cx) * z + 960, Y: (y) => (y - cy) * z + 540, m: (pts) => pts.map((q) => [(q[0] - cx) * z + 960, (q[1] - cy) * z + 540, ...q.slice(2)]) });
// numbers or points along moves: [[t0, dur, target, ease?], …]
export const along = (t, first, moves) => { let c = first; for (const [t0, d, to, e] of moves) { if (t <= t0) break; const u = (e || E.sio)(seg(t, t0, t0 + d)); c = Array.isArray(c) ? c.map((v, i) => lerp(v, to[i] ?? v, u)) : lerp(c, to, u); } return c; };
/** The outline round a heap of points */
export const hull = (pts) => { const P = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), L = [], U = []; for (const p of P) { while (L.length > 1 && cr(L[L.length - 2], L[L.length - 1], p) <= 0) L.pop(); L.push(p); } for (const p of P.reverse()) { while (U.length > 1 && cr(U[U.length - 2], U[U.length - 1], p) <= 0) U.pop(); U.push(p); } L.pop(); U.pop(); return L.concat(U); };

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

/** The columns of dots that the corners cover on the line y of the screen: [first, first free one again] */
function covered(corners, y) {
  let [from, to] = [Infinity, -Infinity];
  corners.forEach(([x0, y0], i) => {
    const [x1, y1] = corners[(i + 1) % corners.length];
    if (y0 > y === y1 > y) return;
    const x = x0 + ((y - y0) / (y1 - y0)) * (x1 - x0);
    from = Math.min(from, x);
    to = Math.max(to, x);
  });
  const [first, last] = [Math.max(0, Math.ceil(from / DOT) + 2), Math.min(DW, Math.floor(to / DOT) - 2)];
  return last > first ? [first, last] : [-1, -1];
}
/** The columns of dots from the leftmost to the rightmost place that the outline has on the line y of the screen */
function between(outline, y) {
  let [from, to] = [Infinity, -Infinity];
  for (let i = 0; i < outline.length; i++) {
    const [[x0, y0], [x1, y1]] = [outline[i], outline[(i + 1) % outline.length]];
    if (y0 > y + DOT && y1 > y + DOT) continue;
    if (y0 < y - DOT && y1 < y - DOT) continue;
    const u = Math.abs(y1 - y0) < 1e-6 ? 0 : clamp((y - y0) / (y1 - y0));
    const x = x0 + u * (x1 - x0);
    from = Math.min(from, x);
    to = Math.max(to, x);
  }
  return from > to ? [0, 0] : [Math.max(0, Math.floor(from / DOT) - 3), Math.min(DW, Math.ceil(to / DOT) + 3)];
}
/**
 * Light on the plane Y = y of the camera C. lamps = [{ at: [x, y, z], reach, power = 1, wall = false }, …] (wall: the whole plane z shines), stops as in the plate of the shared kit, with alpha.
 * grain 0…1 how far the tones break up into dots · all = brightness everywhere · clip = shape on the screen · layer 0…2: every floor of one picture needs its own
 * hole = corners on the screen of something that stands in front of it anyway: nothing is worked out there · box = an outline on the screen: only what lies between its sides is worked out
 */
export function litFloor(ctx, C, lamps, stops, { y = 0, grain = 0.3, all = 0, clip = null, a = 1, layer = 0, hole = null, box = null } = {}) {
  if (a <= 0) return;
  const table = tones(stops);
  const { picture, own, image, dots } = DOTS[layer];
  const { q, s, c, sw, cw } = C;
  const drop = y - q.y;
  const m0 = q.D - drop * s;
  dots.fill(0);
  const on = plain(lamps);
  const bright = (X, Z) => {
    let v = all;
    for (let i = 0; i < on.length; i++) {
      const lamp = on[i];
      const far = (lamp.wall ? Math.abs(Z - lamp.z) : Math.sqrt((X - lamp.x) * (X - lamp.x) + (Z - lamp.z) * (Z - lamp.z))) * lamp.per;
      if (far < 4) v += lamp.power * FALL[(far * 256) | 0];
    }
    return v;
  };
  for (let row = 0; row < DH; row++) {
    const [left, end] = box ? between(box, (row + 0.5) * DOT) : [0, DW];
    if (end <= left) continue;
    const m = (q.cy - (row + 0.5) * DOT) / q.F;
    const bottom = s - m * c;
    if (Math.abs(bottom) < 1e-6) continue;
    const along = (m * m0 - drop * c) / bottom;
    const away = m0 + along * c;
    if (away <= C.closest) continue;
    const step = (DOT / q.F) * away;
    const right = (((left + 0.5) * DOT - q.cx) / q.F) * away;
    const [X0, Z0] = [q.x + right * cw + along * sw, q.z - right * sw + along * cw];
    const [stepX, stepZ] = [step * cw, -step * sw];
    const noiseRow = (row & 511) * 512;
    const start = row * DW;
    const [off, again] = hole ? covered(hole, (row + 0.5) * DOT) : [-1, -1];
    const parts = off < 0 || again <= left || off >= end ? [left, end] : [left, off, again, end];
    // the light is worked out at every fourth dot and runs straight between them, far off, where a step is wide, at every dot
    const wide = step * WIDE < on.least * 0.16 ? WIDE : 1;
    for (let p = 0; p < parts.length; p += 2) {
      let [X, Z] = [X0 + stepX * (parts[p] - left), Z0 + stepZ * (parts[p] - left)];
      let here = bright(X, Z);
      for (let first = parts[p]; first < parts[p + 1]; first += wide) {
        X += stepX * wide;
        Z += stepZ * wide;
        const next = bright(X, Z);
        const grows = (next - here) / wide;
        const last = Math.min(first + wide, parts[p + 1]);
        for (let column = first; column < last; column++) {
          let v = here + grows * (column - first);
          if (v <= 0.002) continue;
          const rough = v < 1 ? 5 * v * (1 - v) + 0.1 : 0.1;
          v += DOTNOISE[noiseRow + (column & 511)] * grain * (rough > 1 ? 1 : rough);
          dots[start + column] = table[v <= 0 ? 0 : v >= 1 ? TONES - 1 : (v * (TONES - 1)) | 0];
        }
        here = next;
      }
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
const WIDE = 4;
/** The lamps that burn, as plain numbers · least = the smallest reach among them */
function plain(lamps) {
  const on = lamps.filter(({ power = 1 }) => power > 0.004).map(({ at: [x, y, z], reach, power = 1, wall = false }) => ({ x, y, z, per: 1 / reach, power, wall }));
  on.least = Math.min(1e6, ...lamps.map(({ reach }) => reach));
  return on;
}

// ---------- bodies under these lamps ----------
/** How much of a lamp arrives at the point (x, y, z) of a surface that faces (nx, ny, nz): 0 … about 1 */
export function arrives({ at, reach, power = 1 }, x, y, z, nx, ny, nz) {
  const [dx, dy, dz] = [at[0] - x, at[1] - y, at[2] - z];
  const far = Math.hypot(dx, dy, dz) || 1e-6;
  const faces = (nx * dx + ny * dy + nz * dz) / far;
  // a lamp that comes up over the edge of a surface lights it little by little, not at one blow
  const rises = Math.min(1, faces / 0.16);
  return faces <= 0 ? 0 : power * Math.min(1, 0.25 * rises * (2 - rises) + faces) * FALL[Math.min(1024, (far / (reach * 1.25)) * 256) | 0];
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
const FADES = [48, 96, 192, 384, 768, 1400];
const FADEHIGH = 512;
const fadePicture = (col, long) => memo(`s2 fade ${col} ${long}`, () => {
  const [pic, own] = canvas(long, FADEHIGH);
  sh(0, 0, long, 0, col)(own);
  return freeze(pic);
});
/** Straight fade in grain inside the current clip: dense at (x0, y0) and behind it, gone at (x1, y1). Like K.speck, but made of pictures and not of patterns: on large areas about eight times as fast */
export function fade(ctx, x0, y0, x1, y1, col, a = 1, across = 1100) {
  if (a <= 0.01) return;
  const long = Math.hypot(x1 - x0, y1 - y0) || 1;
  const wide = FADES.find((one) => one >= long * 0.8) ?? 1400;
  const picture = fadePicture(col, wide);
  ctx.save();
  ctx.globalAlpha *= Math.min(1, a);
  ctx.translate(x0, y0);
  ctx.rotate(Math.atan2(y1 - y0, x1 - x0));
  ctx.fillStyle = col;
  ctx.fillRect(-3000, -3000, 3000.4, 6000);
  ctx.imageSmoothingEnabled = false;
  for (let y = -Math.ceil(across / FADEHIGH) * FADEHIGH; y < across; y += FADEHIGH) ctx.drawImage(picture, 0, 0, wide, FADEHIGH, 0, y, long, FADEHIGH);
  ctx.restore();
}
/** Everything outside this shape. What the shape will cover anyway need not be painted: grain is the most expensive thing there is */
export function outside(ctx, shape, paint) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(-600, -600, W + 1200, H + 1200);
  shape(ctx);
  ctx.clip('evenodd');
  paint();
  ctx.restore();
}
/** The shadow of a flat thing that is painted right after it: only what sticks out from under it */
export const dropOut = (ctx, shape, ...how) => outside(ctx, shape, () => drop(ctx, shape, ...how));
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
  // under two lamps the half light is a mixture in which the stronger one counts by far the most: the side changes its colour, but never in one frame
  const { half } = parts.reduce((sum, part) => {
    const weight = part.middle ** 4 + 1e-9;
    const [own] = LAMPCOL[part.lamp.col ?? 'warm'];
    return { all: sum.all + weight, half: sum.all ? mixc(sum.half, own, weight / (sum.all + weight)) : own };
  }, { all: 0, half: LAMPCOL.warm[0] });
  fill(ctx, shape, mixc(dark, half, Math.min(0.8, middle * 1.7)));
  if (Math.max(right - left, bottom - top) > 6) {
    for (const { lamp, light, most, least } of parts) {
      if (most < 0.035) continue;
      const [, weak, full] = LAMPCOL[lamp.col ?? 'warm'];
      const bright = C.p(...corners[light.indexOf(most)]);
      const dim = C.p(...corners[light.indexOf(least)]);
      const reach = Math.min(3.2, most / Math.max(0.02, most - least));
      const colour = mixc(weak, full, Math.round(clamp(most * 1.5 - 0.35) * 12) / 12);
      clipTo(ctx, shape, () => fade(ctx, bright[0], bright[1], bright[0] + (dim[0] - bright[0]) * reach, bright[1] + (dim[1] - bright[1]) * reach, colour, a * Math.min(1, most * 1.7), 3 * Math.max(right - left, bottom - top)));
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
export function glowBlock(ctx, C, { x, y, z, size = 0.74, tip = 0, on = 1, turn = 0, grow = 1, burns = 0 }) {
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
    [[[-1, 0, 1], [-1, 0, -1], [-1, 1, -1], [-1, 1, 1]], ['#c99a5e', '#fbe6b4', '#ffeaa2']], [[[1, 0, -1], [1, 0, 1], [1, 1, 1], [1, 1, -1]], ['#c99a5e', '#fbe6b4', '#ffeaa2']],
    [[[-1, 0, 1], [1, 0, 1], [1, 0, -1], [-1, 0, -1]], ['#a97a4a', '#e8c98e', '#e8a23c']], [[[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]], ['#eeddb0', '#fffef4', '#fffdf2']], [[[-1, 0, -1], [1, 0, -1], [1, 1, -1], [-1, 1, -1]], ['#e6d3a2', '#fff9e2', '#fff3c4']],
  ];
  for (const [corners, [off, lit, hot]] of sides) {
    const p = corners.map((c) => C.p(...corner(...c)));
    let turned = 0;
    p.forEach((one, i) => {
      const next = p[(i + 1) % 4];
      turned += one[0] * next[1] - next[0] * one[1];
    });
    if (turned >= 0) continue; // the corners run the other way round: we look at the back of this side
    fill(ctx, poly(p), burns > 0 ? mixc(mixc(off, lit, on), hot, burns) : mixc(off, lit, on));
    // burns 0…1: it is where it belongs and is a lamp itself now, white-hot above, amber at the foot
    if (burns > 0 && k > 40 && corners[0][1] !== corners[2][1]) {
      const [low, high] = [midway(p[0], p[1]), midway(p[2], p[3])];
      clipTo(ctx, poly(p), () => fade(ctx, low[0], low[1], lerp(low[0], high[0], 0.92), lerp(low[1], high[1], 0.92), '#ff9d2e', 0.66 * burns, 2 * k));
      line(ctx, p, '#fffbe2', 0.022 * k, { close: true, a: 0.8 * burns, join: 'round' });
    }
  }
  const front = [[-1, 0, -1], [1, 0, -1], [1, 1, -1], [-1, 1, -1]].map((c) => C.p(...corner(...c)));
  // flat on its front: seen from the side it gets as narrow as the front itself
  const heart = poly(Array.from({ length: 30 }, (_, i) => C.p(...at(0.46 * w * Math.cos((i / 30) * TAU), size * grow * 0.5 + 0.46 * w * Math.sin((i / 30) * TAU), -w)).slice(0, 2)));
  const r = k * 0.23;
  if (r > 2 && grow > 0.8) {
    solid(ctx, heart, { fill: mixc('#b9762f', '#f6a92f', on), light: [-0.6, -0.8], lit: '#fff0b4', litW: r * 0.8, shade: '#b5651f', shadeW: r * 0.7 });
    line(ctx, [front[3], front[2]], '#fffef4', Math.max(1, k * 0.03), { a: 0.9 });
  }
}

/** The stones on their way to the slot: 0.8 – 0.8 – 1.6 – 1.6 – 2.4, the slot is the sixth place */
export const SLOT = { x: 6.5, y: 2.4 };

/**
 * The field in the light of its one block, painted from the back to the front.
 * o: { lamp, cube: { x, y, z, tip, on, grow, behind: () => drawn before the block, on the stones }, up: (stone) → 0…1 how far it has risen, moon 0…1 white light everywhere, grown (joints), board 0…1 = only the 20 × 10 tiles, lying on something,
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
  // while the camera leaves, the endless floor goes out little by little and only the board stays: [outline, only the board?, how much of it]
  const model = board > 0;
  const ground = poly(model ? tiles : all);
  if (board < 1) night(all, 1 - board);
  if (board > 0) night(tiles, 1);
  if (moon > 0) litFloor(ctx, C, [{ at: [C.at[0], 0, C.at[2] + 9], reach: 16, power: 0.55 }], MOONFLOOR, { all: 0.36, grain: 0.34, a: moon, layer: 1, clip: ground });
  const bodies = [];
  for (const stone of FIELDSTONES) {
    const u = up(stone);
    if (u <= 0.01) continue;
    const [column, row, height, stuff] = stone;
    bodies.push({ z: row, x: column + 0.5, shade: [column, column + 1, 0, height * u, row, row + 1], draw: () => litBox(ctx, C, [column + 0.02, column + 0.98, 0, height * u, row + 0.02, row + 0.98], lamps, stuff, { ambient: moon * 0.5 }) });
  }
  for (const thing of things) bodies.push({ x: -99, ...thing });

  const shadows = (one, col, a, on = ground) => {
    if (a <= 0.01) return;
    ctx.save();
    ctx.beginPath();
    on(ctx);
    ctx.clip();
    ctx.beginPath();
    for (const { shade } of bodies) {
      if (!shade) continue;
      const outline = boxShade(C, shade, one);
      if (outline.length > 2) poly(outline)(ctx);
    }
    ctx.fillStyle = col;
    ctx.globalAlpha *= a;
    ctx.fill('nonzero');
    ctx.restore();
  };
  // the cold light and its shadows first: into them falls the warm light of the block
  if (cold) {
    litFloor(ctx, C, [cold], COOLFLOOR, { grain: 0.42, layer: 2, clip: poly(tiles) });
    shadows(cold, '#0b1242', 0.9 * Math.min(1, cold.power * 1.2));
  }
  // warm light, joints, and all shadows of one lamp as one shape, otherwise they would add up where they cross
  const lit = (on, small) => {
    litFloor(ctx, C, [lamp], WARMFLOOR, { grain: 0.42, clip: on });
    joints(ctx, C, { x0: small ? -GAME.x : -wide, x1: small ? GAME.x : wide, z0: small ? -GAME.z : Math.floor(C.at[2]), z1: small ? GAME.z : 34, grown, clip: on, col: mixc('#0a1038', '#6f80c4', moon), a: 0.62 });
    shadows(lamp, mixc('#0b1242', '#8898d8', moon), 0.9 * Math.min(1, lamp.power * 1.6 + moon), on);
  };
  if (board > 0 && board < 1) outside(ctx, poly(tiles), () => {
    ctx.globalAlpha *= 1 - board;
    lit(poly(all), false);
  });
  lit(ground, model);
  onFloor?.();

  if (cube && (cube.grow ?? 1) > 0.02) bodies.push({ z: cube.z - 0.45, x: Math.abs(C.sw) > 0.3 ? cube.x : -99, top: true, draw: () => {
    cube.behind?.();
    ctx.save();
    ctx.globalAlpha *= cube.a ?? 1;
    glowBlock(ctx, C, cube);
    ctx.restore();
  } });
  // looking along the rows: from far to near. Seen from the side, the depth counts along the line of sight
  const deep = (body) => (body.x === -99 ? 0 : body.x) * C.sw + (body.deep ?? body.z + 0.5) * C.cw;
  // seen from above, what lies on the stones comes last
  const above = C.q.phi > 40 ? bodies.filter((body) => body.top) : [];
  for (const body of above) bodies.splice(bodies.indexOf(body), 1);
  bodies.sort(Math.abs(C.sw) > 0.3 ? (one, two) => deep(two) - deep(one) : (one, two) => two.z - one.z || Math.abs(two.x - C.at[0]) - Math.abs(one.x - C.at[0]));
  // the block stands on the lane, not behind it: it comes after the last stone of its row
  const block = bodies.findIndex((body) => body.top);
  if (block >= 0) {
    const [one] = bodies.splice(block, 1);
    const lane = bodies.reduce((last, body, i) => (body.z === GAME.lane - 0.5 ? i : last), -1);
    bodies.splice(Math.max(block, lane + 1), 0, one);
  }
  bodies.concat(above).forEach((body) => body.draw());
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
  const corners = [at(-1, 1, front), at(1, 1, front), at(1, -1, front), at(-1, -1, front)];
  const face = poly(C.face(corners));
  // narrow strips inside the exact outline, the colour of the frame below them: no teeth along the slanting edges
  clipTo(ctx, face, () => {
    fill(ctx, face, '#b98f52');
    bent(ctx, picture, (v) => {
      const u = (v * 2 - 1) * left;
      return { a: C.p(...at(u, 1, front)), b: C.p(...at(u, -1, front)) };
    }, 110, { vertical: true });
  });
  // the lamp: what it does not reach sinks into the blue of the night
  const light = corners.map((p) => Math.min(1, arrives(lamp, ...p, ...normal) * 1.9));
  const most = Math.max(...light);
  clipTo(ctx, face, () => {
    fill(ctx, face, rgba('#1a1c58', 0.9 * (1 - most)));
    // every corner has its own shade, always the same grain, only more or less of it: when the lamp wanders the dark wanders with it and nothing jumps
    corners.forEach((corner, i) => {
      const dark = clamp(0.9 * (most - light[i]) + 0.04);
      if (dark < 0.02) return;
      const [from, to] = [C.p(...corner), C.p(...corners[(i + 2) % 4])];
      ctx.save();
      ctx.globalAlpha *= dark;
      speck(ctx, from[0], from[1], lerp(from[0], to[0], 0.85), lerp(from[1], to[1], 0.85), '#2a2562', 0.72, { soft: 0.3, grain: 0.6 });
      ctx.restore();
    });
  });
}

// =====================================================================================================================
// THE ARENA (2.06 – 2.09, 2.25), in metres: a board as big as a house at z = 0, a stand on the right with its rows running away from us.
// The stand can go flat: then its rows are garden beds
// =====================================================================================================================
export const ARENA = { ground: -13, stand: 13, tread: 0.92, riser: 0.44, rows: 13 };
const [WARMAT, COLDAT] = [[0, 0.16, 0.4, 0.68, 1], [0, 0.2, 0.5, 0.8, 1]];   // the stops of warmTone and coldTone
/** What a warm lamp makes of a dark surface, v 0…1: blue, dusk violet, amber, cream */
export const warmTone = (v, dark = '#141f5e') => {
  const stops = [dark, '#4a3568', '#a86d58', '#e9b266', '#fff0c4'].map((colour, i) => [WARMAT[i], colour]);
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
  const stops = [dark, '#15407c', '#2389ae', '#7fd8f0', '#e2faff'].map((colour, i) => [COLDAT[i], colour]);
  let k = 1;
  while (k < stops.length - 1 && v > stops[k][0]) k++;
  const [[v0, a], [v1, b]] = [stops[k - 1], stops[k]];
  return mixc(a, b, Math.round(clamp((v - v0) / (v1 - v0)) * 24) / 24);
};

/**
 * The stand on the right (side 1) or left (−1): steps and empty seats, painted from the outside towards the eye.
 * flat 0…1 the steps sink to one level · ridge 0…1 every row rises to the ridge of a garden bed · seats 0…1 how far they stand up · lamp = the board, or cold: the machine
 * z0, z1 = from where to where the rows run · first = number of the first row (negative ones lie on the ground in front of the stand) · between(i) → drawn right after row i · dim(i) 0…1 = less light on that row
 * plain: smooth light instead of grain, for the moment in which every colour changes (each new colour of grain costs a picture)
 */
export function sideStand(ctx, C, lamp, { side = 1, flat = 0, ridge = 0, seats = 1, z0 = -24, z1 = 12, first = 0, rows = ARENA.rows, between = null, dark = '#121b56', cold = 0, dim = null, plain = false } = {}) {
  // looking along the rows, they end at the eye; looking across them, nothing is cut off
  const near = C.cw > 0.75 ? Math.max(z0, C.at[2] + 0.25) : z0;
  const eyeRow = clamp((side * C.at[0] - ARENA.stand) / ARENA.tread, first - 1, rows);
  const order = Array.from({ length: rows - first }, (_, n) => first + n).sort((a, b) => Math.abs(b + 0.5 - eyeRow) - Math.abs(a + 0.5 - eyeRow));
  const tone = (v) => (cold > 0 ? mixc(warmTone(v, dark), coldTone(v, dark), cold) : warmTone(v, dark));
  let shaded = 1;
  const light = (x, y, z, nx, ny) => shaded * Math.min(1, arrives(lamp, x * side, y, z, nx * side, ny, 0) * 1.5);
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
    if (v1 <= 0.04 || Math.hypot(from[0] - to[0], from[1] - to[1]) <= 8) return;
    if (plain) fill(ctx, shape, grad(ctx, from[0], from[1], to[0], to[1], tone(Math.min(1, v1 * 1.12)), tone(v0)));
    else clipTo(ctx, shape, () => {
      // every new colour of grain costs a picture (100 ms). Each shade lies between two stops of the table: the lower one in full, over it the upper one by its share
      const v = Math.min(1, v1 * 1.12);
      const grain = (colour, a) => {
        ctx.save();
        ctx.globalAlpha *= a;
        speck(ctx, from[0], from[1], to[0], to[1], colour, 0.95, { soft: 0.25, grain: 0.6 });
        ctx.restore();
      };
      if (cold > 0 && cold < 1) return grain(tone(v), 1);
      const at = cold > 0 ? COLDAT : WARMAT;
      const k = Math.max(1, at.findIndex((stop) => stop >= v));
      const share = (v - at[k - 1]) / (at[k] - at[k - 1]);
      if (share < 0.99) grain(tone(at[k - 1]), 1);
      if (share > 0.01) grain(tone(at[k]), share);
    });
  };
  for (const i of order) {
    shaded = dim ? dim(i) : 1;
    const [x0, x1] = [rowAtX(i), rowAtX(i + 1)];
    const [y, below] = [rowFloor(i, flat), rowFloor(i - 1, flat)];
    const top = [x0 + BED.at * ridge, y + BED.high * ridge];
    strip([x0, i > first ? below : y], top);
    strip(top, [x1, y]);
    if (seats > 0.02 && i >= 0) seatRow(ctx, C, i, { side, y, near, z1, up: seats, light, tone });
    between?.(i);
  }
}
/**
 * The beds of a garden as light and shadow on a floor that is lit already: every row is a low roof, the slope that looks away from the lamp is darker, the other one lighter.
 * from, to = first and last row, ridge 0…1 how high they are, shadow and light = colours, a = strength
 */
export function bedLines(ctx, C, lamp, { from = 0, to = 12, ridge = 1, z0 = -24, z1 = 30, shadow = '#0b1850', light = '#e2fbff', a = 1 } = {}) {
  const near = Math.max(z0, C.at[2] + 0.3);
  const eyeRow = (C.at[0] - ARENA.stand) / ARENA.tread;
  const order = Array.from({ length: to - from + 1 }, (_, n) => from + n).sort((p, q) => Math.abs(q + 0.5 - eyeRow) - Math.abs(p + 0.5 - eyeRow));
  const high = ARENA.ground + BED.high * ridge;
  for (const i of order) {
    const [x0, top, x1] = [rowAtX(i), rowAtX(i) + BED.at, rowAtX(i + 1)];
    for (const [xa, ya, xb, yb] of [[x0, ARENA.ground, top, high], [top, high, x1, ARENA.ground]]) {
      const long = Math.hypot(xb - xa, yb - ya);
      const [nx, ny] = [-(yb - ya) / long, (xb - xa) / long];
      if (!C.sees([xa, ya, near], [nx, ny, 0])) continue;
      const outline = C.face([[xa, ya, near], [xa, ya, z1], [xb, yb, z1], [xb, yb, near]]);
      if (outline.length < 3) continue;
      const at = [(xa + xb) / 2, (ya + yb) / 2, Math.max(near + 3, Math.min(lamp.at[2] - 3, near + 9))];
      const [flat, tilted] = [arrives(lamp, ...at, 0, 1, 0), arrives(lamp, ...at, nx, ny, 0)];
      const more = tilted / Math.max(0.02, flat);
      const shape = poly(outline);
      if (more < 1) fill(ctx, shape, rgba(shadow, Math.min(0.8, (1 - more) * 2.1 + 0.12) * a));
      else fill(ctx, shape, rgba(light, Math.min(0.5, (more - 1) * 0.9) * a));
    }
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

// ---------- you with your feet up, from in front and from below (2.08). A small skeleton in metres, so whatever is nearer to the lens gets larger by itself ----------
const YOU = { coat: { fill: '#f3ac2b', lit: '#ffe08a', shade: '#a85f22', dark: '#6f3a2c', seam: '#9a5a20' }, leg: { fill: '#1d2358', lit: '#c98a5a', shade: '#090c2c' }, boot: { fill: '#141640', lit: '#e8a65e', shade: '#05071f' }, skin: { fill: '#e7a25a', lit: '#ffe6b8', shade: '#a75a30' }, hair: { fill: '#10143e', lit: '#7a5a78', shade: '#05081e' } };
/** A limb whose ends and elbows stay round however large it is: [x, y] points and radii in px */
const roundLimb = (joints, radii, { capA = 1, capB = 1, n = 28 } = {}) => {
  const bone = limb(joints, radii, { n }).spine;
  const last = bone.length - 1;
  const across = (i) => { const [a, b] = [bone[Math.max(0, i - 1)], bone[Math.min(last, i + 1)]]; const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; };
  const beside = (side) => K.unloop(bone.map(([x, y, r], i) => { const [nx, ny] = across(i); return [x + side * nx * r, y + side * ny * r]; }));
  const cap = (i, way, flat) => {
    const [[nx, ny], [x, y, r]] = [across(i), bone[i]];
    return Array.from({ length: 19 }, (_, j) => { const a = (Math.PI * (j + 1)) / 20; const [c, s] = [Math.cos(a) * way, Math.sin(a) * flat * way]; return [x + (nx * c + ny * s) * r, y + (ny * c - nx * s) * r]; });
  };
  return poly([...beside(1), ...cap(last, 1, capB), ...beside(-1).reverse(), ...cap(0, -1, capA)]);
};
/** The outline of a sole in metres, heel at (0, 0), toes up */
const SOLE = [[0, -0.002], [0.026, 0.006], [0.036, 0.04], [0.034, 0.09], [0.029, 0.135], [0.035, 0.185], [0.046, 0.225], [0.047, 0.262], [0.036, 0.292], [0.012, 0.306], [-0.018, 0.3], [-0.038, 0.276], [-0.044, 0.238], [-0.04, 0.19], [-0.031, 0.14], [-0.034, 0.09], [-0.036, 0.04], [-0.026, 0.006]];
/**
 * place = where your seat stands: [x, y of the floor, z], you look towards −x. lean 0…1 = from sitting upright to lying back with the hands behind the head, wiggle −1…1 = the feet,
 * part 'body' = all but the shins, 'feet' = shins and boots, which lie on the seat in front
 */
export function relaxed(ctx, C, [bx, by, bz], t, { lean = 1, wiggle = 0, part = 'body', light = [-0.85, -0.5], look = 0.4 } = {}) {
  const at = ([f, u, s]) => C.p(bx - f, by + u, bz + s);
  const mix2 = (a, b, u = lean) => a.map((v, i) => lerp(v, b[i], u));
  const calm = 0.006 * sway(t, 2, 1.1);
  const bones = (points, radii, capB = 0.6) => {
    const p = points.map(at);
    return roundLimb(p.map(([x, y]) => [x, y]), radii.map((r, i) => r * p[i][2]), { capB });
  };
  const k = at([0, 0.8, 0])[2];
  const dress = (shape, m, w, o = {}) => solid(ctx, shape, { fill: m.fill, light, lit: m.lit, litW: w * k, litA: 0.9, shade: m.shade, shadeW: w * 1.5 * k, shadeA: 0.9, ...o });
  const knee = (s) => [0.42, 0.6 + 0.02 * lean, s * 0.115];
  const ankle = (s) => [0.86, 0.585, s * 0.082 + 0.012 * wiggle];
  if (part === 'feet') {
    for (const s of [1, -1]) {
      dress(bones([mix2(knee(s), ankle(s), 0.2), mix2(knee(s), ankle(s), 0.65), ankle(s)], [0.066, 0.058, 0.052]), YOU.leg, 0.035);
      const turn = s * -0.2 + 0.1 * wiggle;
      const heel = ankle(s);
      const place = ([a, b], back = 0, grow = 1) => {
        const [u, v] = [(a * Math.cos(turn) - b * Math.sin(turn)) * grow, (b * Math.cos(turn) + a * Math.sin(turn)) * grow];
        return at([heel[0] + 0.09 + 0.24 * v - back, heel[1] - 0.075 + v, heel[2] - u * s]);
      };
      const front = SOLE.map((p) => place(p)).map(([x, y]) => [x, y]);
      const behind = SOLE.map((p) => place(p, 0.075, 1.03)).map(([x, y]) => [x, y]);
      const shaft = [[-0.045, 0.02], [0.045, 0.02], [0.045, 0.13], [-0.045, 0.13]].map((p) => place(p, 0.16)).map(([x, y]) => [x, y]);
      dress(blob(hull([...behind, ...shaft]), 0.7), YOU.boot, 0.03);
      dress(blob(hull([...front, ...behind]), 0.6), { fill: '#1b1c4a', lit: '#f0b06a', shade: '#070822' }, 0.016);
      // the sole looks at us: rubber with its bars, the light comes flat from the side
      const face = blob(front, 0.8);
      const big = place([0, 0.15])[2];
      solid(ctx, face, { fill: '#37304f', light, lit: '#ffd08a', litW: 0.05 * big, litA: 0.95, shade: '#0f1030', shadeW: 0.075 * big, shadeA: 0.95 });
      clipTo(ctx, face, () => {
        for (const v of [0.018, 0.045, 0.072, 0.175, 0.2, 0.225, 0.25, 0.275]) {
          const [p, q] = [place([-0.034, v]), place([0.034, v + 0.004])];
          line(ctx, [p, q], '#14143a', 0.0095 * big, { cap: 'round' });
          line(ctx, [[p[0], p[1] + 0.0062 * big], [q[0], q[1] + 0.0062 * big]], '#c78f62', 0.0022 * big, { a: 0.7 });
        }
      });
      wire(ctx, face, '#ffdc9a', Math.max(1.5, 0.0045 * big), 0.85);
    }
    return;
  }
  const sh = mix2([0.02, 1.0, 0], [-0.26, 0.93, 0]);
  sh[1] += calm;
  const head = mix2([0.05, 1.29, 0], [-0.3, 1.2, 0]);
  head[1] += calm * 1.3;
  const arm = (s) => {
    const shoulder = [sh[0], sh[1] - 0.02, s * 0.2];
    const arc = Math.sin(Math.PI * clamp(lean));
    const elbow = mix2([0.08, 0.74, s * 0.29], [-0.27, 1.2, s * 0.43]);
    const hand = mix2([0.34, 0.66, s * 0.1], [-0.4, 1.19, s * 0.06]);
    elbow[2] += s * 0.06 * arc;
    hand[1] += 0.1 * arc;
    hand[2] += s * 0.14 * arc;
    hand[0] += 0.1 * arc;
    const [w, e] = [at(hand), at(elbow)];
    const a = Math.atan2(w[1] - e[1], w[0] - e[0]);
    dress(blob(xf([[-2, -2.6], [2.6, -3], [6, -1.8], [7, 0.4], [5.4, 2.4], [1.2, 3], [-2, 2.4]], { x: w[0], y: w[1], s: w[2] * 0.0165, r: a }), 1), YOU.skin, 0.02);
    dress(bones([shoulder, elbow, mix2(elbow, hand, 0.9)], [0.088, 0.08, 0.066]), YOU.coat, 0.05, { rim: '#fff3c4', rimW: 2.4, rimA: 0.7 });
    // folds in the bend of the elbow
    const f = at(mix2(shoulder, elbow, 0.86));
    for (const d of [-0.3, 0.1]) line(ctx, [[f[0] - 0.035 * f[2], f[1] + d * 0.06 * f[2]], [f[0] + 0.02 * f[2], f[1] + (d + 0.35) * 0.06 * f[2]]], YOU.coat.seam, 0.007 * f[2], { a: 0.6 });
  };
  arm(1);
  const under = [[0.44, 0.47, -0.62], [0.44, 0.47, 0.5], [0.44, 0, 0.5], [0.44, 0, -0.62]].map(at).map(([x, y]) => [x, y]);
  // thighs, then the coat over them
  for (const s of [1, -1]) dress(bones([[0.05, 0.5, s * 0.1], knee(s), mix2(knee(s), ankle(s), 0.45)], [0.1, 0.078, 0.062]), YOU.leg, 0.045);
  const round = ([f, u, s], r) => { const [x, y, q] = at([f, u, s]); return Array.from({ length: 14 }, (_, i) => [x + r * q * Math.cos((i / 14) * TAU), y + r * q * Math.sin((i / 14) * TAU)]); };
  const body = poly(hull([1, -1].flatMap((s) => [...round([sh[0], sh[1] - 0.01, s * 0.15], 0.085), ...round([lerp(-0.02, -0.06, lean), 0.62, s * 0.15], 0.1), ...round([0.04, 0.5, s * 0.14], 0.13), ...round([0.31, 0.62, s * 0.115], 0.1)])));
  dress(body, YOU.coat, 0.085, { shadeW: 0.2 * k, rim: '#fff3c4', rimW: 2.4, rimA: 0.7, inside: () => {
    const seam = [[sh[0] + 0.07, sh[1] + 0.03, 0], [0.09 - 0.14 * lean, 0.8, 0], [0.13, 0.66, 0], [0.42, 0.69, 0]].map(at).map(([x, y]) => [x, y]);
    const [a, b] = [at([0.1, 0.55, 0.1]), at([0.02, 0.85, 0])];
    fade(ctx, a[0], a[1], b[0], b[1], '#b9702a', 0.6);
    line(ctx, curveOpen(seam, 8), YOU.coat.seam, 0.009 * k, { a: 0.8 });
    for (const v of [0.25, 0.5]) { const p = curveOpen(seam, 8); const [x, y] = p[Math.round(v * (p.length - 1))]; fill(ctx, circ(x - 0.028 * k, y, 0.011 * k), '#7a3f22'); }
    for (const s of [1, -1]) { const q = at([0.2, 0.66, s * 0.1]); line(ctx, [[q[0] - 0.05 * k, q[1] + 0.02 * k], [q[0] + 0.03 * k, q[1] - 0.02 * k]], YOU.coat.seam, 0.007 * k, { a: 0.55 }); }
  } });
  arm(-1);
  // the seat you sit on: only its front edge shows between two backs, below it is dark
  fill(ctx, poly(under), '#17133f');
  line(ctx, under.slice(0, 2), '#c8864a', 0.02 * k, { cap: 'butt', a: 0.9 });
  // the head looks over to the board: only its outline, hair and hood
  const [hx, hy, hk] = at(head);
  const [nx, ny] = at([lerp(sh[0] + 0.01, sh[0] + 0.02, lean), sh[1] + 0.07, 0]);
  const unit = hk * 0.0175;
  const tilt = 0.18 + 0.3 * look;
  const HM = (points) => xf(points, { x: hx, y: hy, s: unit, r: tilt, flip: -1 });
  dress(blob([[nx - 0.13 * k, ny + 0.03 * k], [nx - 0.12 * k, ny - 0.05 * k], [nx + 0.02 * k, ny - 0.1 * k], [nx + 0.15 * k, ny - 0.06 * k], [nx + 0.15 * k, ny + 0.04 * k], [nx, ny + 0.08 * k]], 0.95), YOU.coat, 0.03);
  dress(limb([[nx, ny - 0.01 * k], [hx + 0.6 * unit, hy + 4 * unit]], [0.052 * k, 0.05 * k]), YOU.skin, 0.02, { shadeA: 1 });
  dress(blob(HM([[-1, -7.4], [4.8, -6.4], [7, -2.6], [7.3, -0.2], [8.7, 1.7], [7.5, 2.7], [7.1, 5], [5, 7.3], [1, 7.4], [-2, 4]]), 0.9), YOU.skin, 0.035);
  dress(blob(HM([[5.8, -6.4], [1.6, -8.5], [-4.6, -7.4], [-8, -2.6], [-7.6, 2.6], [-5.2, 6.2], [-2, 7], [-0.8, 3.4], [0.8, 0.4], [3.6, -2.8]]), 0.95), YOU.hair, 0.03);
  dress(blob([[nx - 0.125 * k, ny + 0.06 * k], [nx - 0.1 * k, ny - 0.005 * k], [nx + 0.03 * k, ny + 0.035 * k], [nx + 0.14 * k, ny - 0.02 * k], [nx + 0.15 * k, ny + 0.05 * k], [nx + 0.02 * k, ny + 0.1 * k]], 0.95), YOU.coat, 0.022);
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
  while (cut < z1 && ahead(cut) < C.closest * 1.35) cut += 0.015;
  if (cut >= z1) return;
  const strokes = new Map();
  const add = (p, q, k) => {
    if (Math.max(p[0], q[0]) < -20 || Math.min(p[0], q[0]) > W + 20) return;
    const width = clamp(Math.round(w * k * 2) / 2, 0.6, 16);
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
  // its light comes from its own middle: bright round the heart, dark at the tips. (solid would have no direction there)
  for (const [r, turn, col, lit, shade] of [[21, 0.15 + spin, m.outer, m.outerLit, m.outerShade], [16.5, 0.92 - spin, m.inner, m.innerLit, m.innerShade]]) {
    const shape = square(r, turn);
    fill(ctx, shape, col);
    clipTo(ctx, shape, () => {
      speckR(ctx, bx, by, r * 1.02 * k, r * 0.6 * k, shade, 0.95, { soft: 0.3, grain: 0.8 });
      speckR(ctx, bx, by, r * 0.34 * k, r * 0.84 * k, lit, 0.95, { soft: 0.3, grain: 0.8 });
    });
  }
  fill(ctx, circ(bx, by, 6.6 * k), mixc(m.shade, '#fffdf0', heart));
  return { blossom: [bx, by], k, heart: 6.6 * k };
}

/** A sign with the name of a month on a post of the fence: it hangs to the left of its post and looks at us. lit 0…1, open 0…1 = how far it has swung out from behind its post */
export function monthSign(ctx, C, { x, z, y = ARENA.ground, w = 0.86, h = 0.3, high = 1.66, name, lit = 0, swing = 0, open = 1 }) {
  if (open <= 0.02) return;
  const at = (u, v) => C.p(x + 0.05 - w * open * (1 - u), y + high - h * (1 - v) + swing * (1 - u) * 0.3, z - 0.07);
  const corners = [at(0, 1), at(1, 1), at(1, 0), at(0, 0)];
  if (corners.some((p) => p[3] <= C.closest)) return;
  const k = corners[0][2];
  const board = poly(corners);
  if (lit > 0) shine(ctx, (corners[0][0] + corners[1][0]) / 2, (corners[0][1] + corners[2][1]) / 2, 0.75 * k, '#ffc04e', 0.55 * lit, { flat: 0.6 });
  solid(ctx, board, { fill: mixc('#b9823f', '#f6d58a', lit), light: [0.7, -0.6], lit: mixc('#f3cf8a', '#fffbe6', lit), litW: 0.2 * k, shade: mixc('#5c3244', '#c98a42', lit), shadeW: 0.14 * k });
  wire(ctx, board, '#fff0c4', Math.max(0.8, 0.008 * k), 0.4 + 0.5 * lit);
  if (k > 34) wordOn(ctx, (a, b) => at(a / w, b / h), name, w / 2, 0.075, 0.205, { col: '#141845', align: 'center' });
}

// ---------- the rows in front of the board, seen from the seats (2.06): arcs round the board. Its light comes down to us row by row ----------
export const BOWL = { rows: 28, z: -3.2, tread: 0.95, eye: [0, -1, -32.9], high: 3.35, fall: 0.082, seat: 0.56, back: 0.86, middle: 4.5, me: [20, -6] };
const bowlFloor = (z) => BOWL.eye[1] - (BOWL.high + BOWL.fall * (z - BOWL.eye[2]));
/** A place in the bowl: row 0 is the one below the board, n = seats from the middle, up = metres above the floor of the row */
export const bowlAt = (row, n, up = 0, back = 0) => {
  const r = BOWL.middle - BOWL.z + BOWL.tread * row + back;
  const a = (n * BOWL.seat) / r;
  return [r * Math.sin(a), bowlFloor(BOWL.z - BOWL.tread * row) + up, BOWL.middle - r * Math.cos(a)];
};
/** All rows from the board to the lens. lit(row) 0…1 = how much light has arrived there, flash(row) 0…1 = the front of the light is just there, between(row) → drawn before the seats of that row */
export function bowl(ctx, C, { lit = () => 1, flash = () => 0, between = null, from = 0, to = BOWL.rows } = {}) {
  for (let row = from; row < to; row++) {
    const middle = C.p(...bowlAt(row, 0, BOWL.back));
    const k = middle[2];
    if (middle[3] < 1.2) continue;
    const v = Math.round(clamp(lit(row)) * 24) / 24;
    const f = clamp(flash(row));
    const r = BOWL.middle - BOWL.z + BOWL.tread * row;
    const many = Math.min(Math.floor((1.12 * r) / BOWL.seat), Math.ceil(1150 / (k * BOWL.seat)) + 3);
    // the floor between this row and the one before it: what shines through between the seats
    const strip = [];
    for (let n = -many; n <= many; n += Math.max(1, many / 10)) strip.push(C.p(...bowlAt(row, n, BOWL.back * 0.8)));
    const low = [...strip].reverse().map(([x, y]) => [x, y + BOWL.back * 1.15 * k]);
    fill(ctx, poly([...strip, ...low]), mixc(mixc('#0a1038', '#8f5a56', v), '#ffd98a', 0.75 * f));
    between?.(row);
    // the hundred golden bulbs hang on the left: towards the sides the rows get less of them
    const chunk = Math.max(2, Math.ceil((2 * many) / 9));
    for (let start = -many; start < many; start += chunk) {
      const [side] = bowlAt(row, start + chunk / 2);
      const u = Math.round(v * lerp(0.3, 1, Math.exp(-(((side + 3) / 10.5) ** 2))) * 24) / 24;
      ctx.beginPath();
      let any = false;
      for (let n = start; n < Math.min(many, start + chunk); n++) {
        const [a, b, c, d] = [C.p(...bowlAt(row, n + 0.06, -0.4)), C.p(...bowlAt(row, n + 0.06, BOWL.back)), C.p(...bowlAt(row, n + 0.94, BOWL.back)), C.p(...bowlAt(row, n + 0.94, -0.4))];
        if (c[0] < -20 || b[0] > W + 20) continue;
        any = true;
        const e = 0.13 * k;
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1] + e);
        ctx.quadraticCurveTo(b[0], b[1], b[0] + e, b[1] + (c[1] - b[1]) * 0.25);
        ctx.lineTo(c[0] - e, c[1] - (c[1] - b[1]) * 0.25);
        ctx.quadraticCurveTo(c[0], c[1], c[0], c[1] + e);
        ctx.lineTo(d[0], d[1]);
      }
      if (!any) continue;
      ctx.fillStyle = mixc(mixc('#0b1140', '#261b49', u), '#5a3850', 0.5 * f);
      ctx.fill();
      // the light goes over the upper edge of every back
      ctx.strokeStyle = mixc(mixc('#22306e', '#f6b04c', u), '#fff3cc', f * lerp(0.4, 1, u));
      ctx.lineWidth = Math.max(1, (0.016 + 0.026 * u + 0.03 * f) * k);
      ctx.lineJoin = 'round';
      ctx.stroke();
    }
  }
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
 * you, hundred 0…1 = how far the letters are lit · on(column, row) → [kind, 0…1]
 */
export function bulbBoard(ctx, C, { build = 1, open = 1, on = null, you = 0, hundred = 0, spill = 0 } = {}) {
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
  const edges = C.face([[-10, 5, 0], [10, 5, 0], [10, -5, 0], [-10, -5, 0]]);
  const face = poly(edges);
  // while it still lies on the table it has the floor of playField
  fill(ctx, face, b < 1 ? grad(ctx, 0, Math.min(...edges.map((p) => p[1])), 0, 1080, mixc('#16246a', NIGHTFLOOR, b), [0.35, NIGHTFLOOR], [1, mixc('#0a1240', NIGHTFLOOR, b)]) : NIGHTFLOOR);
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
    // what is not said yet cannot be read: the letters are only there when they are lit
    const lamps = (text, x, size, col, u, o = {}) => {
      if (u <= 0.01) return;
      ctx.save();
      ctx.globalAlpha *= clamp(u);
      wordOn(ctx, at, text, x, 6.0, size, { col, ...o });
      ctx.restore();
    };
    lamps('YOU', -10.2, 2.3, '#f3e4b8', you);
    lamps('100', -0.5, 2.9, '#ffd35e', hundred, { align: 'right' });
    if (hundred > 0) {
      const [x, y, k] = at(-2.6, 7);
      shine(ctx, x, y, 5 * k, '#f0a23c', 0.35 * hundred);
    }
    ctx.restore();
  }
}

// ---------- the bulbs from close by (2.07): as large as footballs, all dead but one, and that one burns on one side only ----------
const GLASS = 230;                                              // radius of the glass on the painted pictures, in px
/** Half width and half height of the painted pictures: with the ring of the socket, the glass alone, the left half of the glass */
const GLASSBOX = { dead: [290, 290], half: [236, 236], cyan: [236, 236], gold: [236, 236] };
/** The coil hangs between its posts like a garland, from the left end −1 to the right end 1 */
const coil = (from, to) => Array.from({ length: 121 }, (_, i) => {
  const v = lerp(from, to, i / 120);
  return [84 * v + 9 * Math.sin(v * 48), -22 + 44 * (1 - v * v) - 11 * Math.cos(v * 48)];
});
const glassPicture = (kind) => memo(`2.07 glass ${kind}`, () => {
  const [wide, high] = GLASSBOX[kind];
  const [pic, own] = canvas((kind === 'cyan' || kind === 'gold' ? 1 : 2) * wide, 2 * high);
  own.translate(wide, high);
  const glass = circ(0, 0, GLASS);
  if (kind === 'dead') {
    fill(own, circ(9, 14, GLASS * 1.19), '#050820');
    solid(own, circ(0, 0, GLASS * 1.13), { fill: '#141b4c', light: [-0.6, -0.75], lit: '#34448e', litW: 12, shade: '#070a26', shadeW: 34 });
    fill(own, circ(0, 0, GLASS * 1.03), '#040619');
    fill(own, glass, gradR(own, -20, -30, GLASS * 1.1, [0, '#0b0f34'], [0.62, '#0c1240'], [0.9, '#18225c'], [1, '#27347c']));
    clipTo(own, glass, () => {
      speckR(own, 30, 40, GLASS * 0.35, GLASS * 0.98, '#060922', 0.75, { soft: 0.4, grain: 0.6 });
      // the wire inside is cold: two posts that spread out of the foot, and the coil between them
      for (const side of [-1, 1]) line(own, curveOpen([[side * 15, 214], [side * 20, 130], [side * 50, 40], [side * 84, -22]], 8), '#2a3676', 7);
      fill(own, blob([[-34, 236], [-24, 176], [0, 158], [24, 176], [34, 236]], 0.8), '#1a2562');
      line(own, coil(-1, 1), '#3a4a98', 5);
      // the sky in the glass: a soft bow above, a thin one below
      const bow = blob([[-150, -74], [-96, -140], [-20, -168], [-28, -146], [-88, -112], [-128, -62]]);
      fill(own, bow, rgba('#8ea6f0', 0.5));
      fill(own, ell(-122, -28, 13, 9, -1.1), rgba('#8ea6f0', 0.4));
    });
    return freeze(pic);
  }
  if (kind === 'half') {
    own.save();
    own.beginPath();
    own.rect(-wide, -high, wide + 4, 2 * high);
    own.clip();
    fill(own, glass, gradR(own, 0, 10, GLASS, [0, '#ffffff'], [0.3, '#e9fcff'], [0.7, '#8fe6fb'], [1, '#3fc0ea']));
    clipTo(own, glass, () => {
      speckR(own, 0, 20, GLASS * 1.02, GLASS * 0.42, '#2fa9dc', 0.75, { soft: 0.3, grain: 0.7 });
      fill(own, blob([[-150, -74], [-96, -140], [-20, -168], [-28, -146], [-88, -112], [-128, -62]]), rgba('#ffffff', 0.8));
    });
    own.restore();
    // its light runs out into the dead half in grain
    clipTo(own, glass, () => {
      own.beginPath();
      own.rect(0, -GLASS, GLASS, 2 * GLASS);
      own.clip();
      speck(own, 2, 0, 88, 0, '#5fd3f4', 0.95, { soft: 0.2, grain: 0.8 });
    });
    line(own, curveOpen([[-15, 214], [-20, 130], [-50, 40], [-84, -22]], 8), '#4fc4e8', 7);
    line(own, coil(-1, 0), '#8fe9ff', 17, { a: 0.7 });
    line(own, coil(-1, 0), '#ffffff', 8);
    return freeze(pic);
  }
  // a thin crescent on the left edge, turned towards the light when it is drawn
  const col = kind === 'cyan' ? ['#1f86b8', '#bff4ff'] : ['#8a5636', '#ffd48a'];
  clipTo(own, glass, () => {
    const crescentOf = (d) => join2(circ(0, 0, GLASS + 2), circ(d, 0, GLASS + 4));
    own.save();
    own.globalAlpha = 0.9;
    own.beginPath();
    crescentOf(92)(own);
    own.clip('evenodd');
    speck(own, -GLASS, 0, -GLASS * 0.42, 0, col[0], 1, { soft: 0.3, grain: 0.7 });
    own.restore();
    own.beginPath();
    crescentOf(17)(own);
    own.fillStyle = col[1];
    own.save();
    own.clip('evenodd');
    own.fillRect(-GLASS - 4, -GLASS, GLASS * 0.75, 2 * GLASS);
    own.restore();
  });
  return freeze(pic);
});
const join2 = (...shapes) => (ctx) => shapes.forEach((shape) => shape(ctx));
/**
 * The right half of the board from close by, field column by column. half 0…1 = how far the one bulb (2, 3) burns, warm 0…1 = what still comes over from the hundred golden ones on the left,
 * after() → drawn when all bulbs but this one are there, inside(ctx, x, y, r) → drawn last into its glass
 */
export function bigBulbs(ctx, C, { half = 0, warm = 1, a = 1, inside = null, after = null } = {}) {
  ctx.save();
  ctx.globalAlpha *= a;
  const at = (x, y, z = 0) => C.p(x, y, z);
  const panel = C.face([[-10, 5, 0], [10.9, 5, 0], [10.9, -5, 0], [-10, -5, 0]]);
  const face = poly(panel);
  fill(ctx, face, '#0b1140');
  const [hx, hy, hk] = at(2.5, 3.5);
  clipTo(ctx, face, () => {
    const [wx, wy, wk] = at(-0.9, 2.2);
    if (warm > 0) shine(ctx, wx, wy, 3.1 * wk, '#7a4a3e', 0.8 * warm);
    if (half > 0) {
      // only its left half gives light, so the light on the metal is half a disc as well
      const cut = C.face([[2.5, 9, 0], [2.5, -9, 0], [-9, -9, 0], [-9, 9, 0]]);
      clipTo(ctx, poly(cut), () => {
        shine(ctx, hx, hy, 2.6 * hk, '#1f7fb4', 0.95 * half);
        dust(ctx, hx, hy, 1.7 * hk, '#4cc0e6', 0.85 * half);
      });
    }
  });
  for (let n = 0; n <= 10; n++) {
    const ends = C.face([[n, 5, 0], [n, -5, 0], [n, -5, 0]]);
    if (ends.length > 1) line(ctx, [ends[0], ends[1]], '#050824', 0.03 * at(n, 3)[2], { a: 0.8, cap: 'butt' });
    const over = C.face([[-10, n - 5, 0], [10.9, n - 5, 0], [10.9, n - 5, 0]]);
    if (over.length > 1) line(ctx, [over[0], over[1]], '#050824', 0.03 * at(3, n - 5)[2], { a: 0.8, cap: 'butt' });
  }
  const all = [];
  for (let column = 0; column < 10; column++) for (let row = -5; row < 5; row++) {
    const [x, y, k, far] = at(column + 0.5, row + 0.5, -0.3);
    const r = 0.42 * k;
    if (far < C.closest + 0.2 || x + 1.7 * r < 0 || x - 1.7 * r > W || y + 1.7 * r < 0 || y - 1.7 * r > H) continue;
    all.push({ column, row, x, y, k, far, r, one: column === 2 && row === 3 });
  }
  all.sort((p, q) => q.far - p.far);
  const [lx, ly] = at(2.5, 3.5, -0.3);
  let glass = null;
  for (const { column, row, x, y, r, far, one } of all) {
    const put = (kind, alpha, turn = 0) => {
      if (alpha <= 0.03) return;
      const picture = glassPicture(kind);
      ctx.save();
      ctx.globalAlpha *= Math.min(1, alpha);
      ctx.translate(x, y);
      if (turn) ctx.rotate(turn);
      ctx.scale(r / GLASS, r / GLASS);
      ctx.drawImage(picture, -GLASSBOX[kind][0], -GLASSBOX[kind][1]);
      ctx.restore();
    };
    put('dead', 1);
    if (one) {
      if (half > 0) {
        shine(ctx, x - 0.35 * r, y, 3.6 * r, '#1f8fc4', 0.75 * half);
        put('half', half);
      }
      glass = [x, y, r];
      continue;
    }
    const near = Math.hypot(column - 2, row - 3);
    const side = column < 2 ? 1 : column === 2 ? 0.55 : 0.16; // the dead half of the one bulb gives nothing to the right
    put('cyan', (half * side * 1.25) / (0.5 + 0.5 * near), Math.atan2(ly - y, lx - x) + Math.PI);
    put('gold', (warm * 0.8) / (0.7 + 0.55 * column), 0.12 * (row - 1));
    // in the depth everything goes back into the night
    const haze = Math.max(clamp((far - 3) / 9), column > 2 ? 0.3 + 0.13 * (column - 3) : 0);
    if (haze > 0) fill(ctx, circ(x, y, r * 1.16), rgba('#0b1140', Math.min(0.86, haze)));
  }
  after?.();
  if (glass) inside?.(ctx, ...glass);
  ctx.restore();
}

// =====================================================================================================================
// THE MAN BEFORE THE NET (2.10): the hills of amber lines on the wall of the interview, at the same place as in the clip, and a man from behind
// =====================================================================================================================
const RIDGE = curveOpen([[-320, 780], [-200, 772], [0, 742], [100, 778], [230, 704], [360, 646], [520, 638], [660, 655], [880, 610], [1100, 520], [1330, 432], [1520, 408], [1740, 368], [1920, 354], [2240, 348]], 10);
export const ridgeY = (x) => { let i = 0; while (i < RIDGE.length - 2 && RIDGE[i + 1][0] < x) i++; const a = RIDGE[i], b = RIDGE[i + 1]; return lerp(a[1], b[1], clamp((x - a[0]) / (b[0] - a[0] || 1))); };
export const NET = { n: 11, m: 41 };
export const netAt = (i, j) => { const v = i / NET.n, x0 = -260 + j * 60, y0 = ridgeY(x0), x = x0 + (x0 - 960) * .22 * v + 26 * Math.sin(i * .8 + j * .37) * v + 12 * Math.sin(j * 1.9 + i), y = y0 + (1210 - y0) * v ** 1.08 + 30 * Math.sin(x0 * .0062 + i * .75) * Math.sin(Math.PI * Math.min(1, v * 1.4)) + 9 * Math.sin(j * 1.3 + i * 2.1); return [x, y]; };
// at(i, j) may be replaced by any other field of points of the same size (the quilt of 2.12)
export function net(ctx, at, o = {}) { const { n, m } = NET, pts = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => at(i, j))); ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.strokeStyle = o.col || '#d9a437'; ctx.lineWidth = o.w ?? 4.6; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= n; i++) { const c = (o.rows ?? 1) * (n + 1); if (i > c) break; pts[i].forEach((p, j) => (j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); } for (let j = 0; j <= m; j++) { const q = clamp((o.cols ?? 1) * 1.6 - .6 * j / m), k = q * n; if (k <= 0) continue; ctx.moveTo(...pts[0][j]); for (let i = 1; i <= Math.ceil(k); i++) { const f = Math.min(1, k - i + 1), a = pts[i - 1][j], b = pts[i][j]; ctx.lineTo(lerp(a[0], b[0], f), lerp(a[1], b[1], f)); } } ctx.stroke(); ctx.restore(); return pts; }

/**
 * A man from behind, large (2.10, 2.33, 2.34): cropped hair with a neckline, ears, neck, shirt collar, shoulders. (0, −96) = middle of the head, same scale as K.bustBack (head 116 high, shoulders 278 wide)
 * o: { tilt, turn −1…1 (looks a little to one side), lights: [[dx, dy, col, k], …], m: cloth, hair, skin, raise: 0…1 left shoulder goes up with a lifted arm }
 */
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

// =====================================================================================================================
// THE BEDROOM (2.12, 2.13), in metres. The bed stands along the wall with the window, your head is at x > 0, we look from there towards your feet.
// The net of the interview sinks on you and is a blanket; the moon throws its window over wall, floor and bed
// =====================================================================================================================
export const ROOM12 = { foot: -1.42, head: 1.22, near: 0, far: 1.25, top: 0.52, wall: 1.6, side: -2.3, you: 0.62 };
const PANE = { x0: -1.5, x1: 0.62, y0: 1.12, y1: 2.42, columns: 3, rows: 2, bar: 0.045 };
/** Heights of the sleeping body under the blanket, from the feet to the shoulders: on your back, on your side */
const ONBACK = [[-1.42, 0], [-1.12, 0.02], [-0.92, 0.21], [-0.78, 0.14], [-0.45, 0.13], [-0.05, 0.18], [0.2, 0.22], [0.42, 0.21], [0.62, 0.1]];
const ONSIDE = [[-1.42, 0], [-1.08, 0.02], [-0.85, 0.11], [-0.52, 0.16], [-0.3, 0.19], [-0.04, 0.26], [0.18, 0.21], [0.42, 0.33], [0.64, 0.2]];
const along1 = (points, x) => {
  let k = 1;
  while (k < points.length - 1 && x > points[k][0]) k++;
  const [[x0, y0], [x1, y1]] = [points[k - 1], points[k]];
  return lerp(y0, y1, E.sio(clamp((x - x0) / (x1 - x0))));
};
const bodyHeight = (x, z, turned) => {
  const wide = lerp(0.46, 0.44, turned);
  const off = Math.abs(z - ROOM12.you) / wide;
  return off >= 1 ? 0 : lerp(along1(ONBACK, x), along1(ONSIDE, x), turned) * (0.5 + 0.5 * Math.cos(Math.PI * off)) ** lerp(0.8, 0.62, turned);
};
const CLOTH = { to: 0.4, up: 0.585, hang: 0.42, thick: 0.035 }; // up = how far it reaches once you have pulled it over your shoulder
/** Where the knot (i, j) of the net lies when it is the blanket: i from the wall over you and down on our side, j from your feet to your shoulders */
export function blanketAt(i, j, { turned = 0, breath: b = 0 } = {}) {
  const x = lerp(ROOM12.foot, lerp(CLOTH.to, CLOTH.up, E.sio(seg(turned, 0.5, 1))), j / NET.m);
  const flat = ROOM12.far - ROOM12.near;
  const way = (i / NET.n) * (flat + CLOTH.hang);
  const crease = 0.012 * Math.sin(x * 11 + i * 1.7) + 0.01 * Math.sin(x * 5.3 - i * 2.3);
  if (way < flat) return [x + 0.02 * Math.sin(i * 1.7 + j * 0.9), ROOM12.top + CLOTH.thick + bodyHeight(x, ROOM12.far - way, turned) * (1 + 0.07 * b) + crease, ROOM12.far - way];
  const hang = way - flat;
  const fold = 0.5 + 0.5 * Math.sin(x * 17 + 0.6 * Math.sin(x * 5));
  return [x + 0.05 * hang * Math.sin(x * 9), ROOM12.top + CLOTH.thick - hang, ROOM12.near - 0.06 * Math.min(1, hang / 0.12) - 0.16 * hang * fold];
}
/** The net in the air above the bed: full of wind, high in the middle. air 1…0 = how much wind is still under it */
const sailAt = (i, j, t, air = 1) => {
  const [u, v] = [j / NET.m, i / NET.n];
  const belly = (Math.sin(Math.PI * clamp(u, 0.02, 0.98)) * Math.sin(Math.PI * clamp(v, 0.04, 0.96))) ** 0.6;
  return [lerp(-1.85, 0.72, u), lerp(0.62, 1.0, air) + 0.72 * belly * (0.3 + 0.7 * air) + 0.05 * Math.sin(u * 9 - t * 7) + 0.04 * Math.sin(v * 7 + t * 5), lerp(1.45, -0.6, v)];
};
/** When the knot (i, j) lands, 0 … 1: the hem first, over your chest last */
const landsLate = (i, j) => { const [u, v] = [j / NET.m, i / NET.n]; return clamp(Math.min(1.25 * u, 4.2 * (1 - u), 3 * v, 1.65 * (1 - v)) + 0.03) ** 0.8; };
const PATCHES = (() => {
  const random = prng(2126);
  const colours = ['#2a4798', '#3557b4', '#22377f', '#4c68c8', '#6961b0', '#8b7cc4', '#e0c88e', '#c98a48'];
  const weights = [24, 20, 22, 12, 9, 5, 5, 3];
  const all = weights.reduce((sum, w) => sum + w);
  return Array.from({ length: NET.n * Math.ceil(NET.m / 3) }, () => {
    let left = random() * all;
    let k = 0;
    while ((left -= weights[k]) > 0) k++;
    return colours[k];
  });
})();
/**
 * The net on its way from the wall of the interview to the bed. sails 0…1 = from the wall into the air, sinks 0…1 = down on you.
 * Wherever it has landed, cloth grows between its wires. → { knots: [i][j] = [x, y] on the screen, places: [i][j] = [X, Y, Z] or null as long as it is in the air, cloth(i, j) 0…1 }
 */
export function sinkingNet(C, t, { sails = 1, sinks = 1, turned = 0, breath: b = 0 } = {}) {
  const landed = (i, j) => seg(sinks, 0.62 * landsLate(i, j), 0.38 + 0.62 * landsLate(i, j));
  const knots = [];
  const places = [];
  for (let i = 0; i <= NET.n; i++) {
    knots.push([]);
    places.push([]);
    for (let j = 0; j <= NET.m; j++) {
      const down = E.ioC(landed(i, j));
      const rest = blanketAt(i, j, { turned, breath: b });
      const place = down >= 1 ? rest : sailAt(i, j, t, 1 - sinks).map((value, axis) => lerp(value, rest[axis], down));
      const [x, y] = C.p(...place);
      if (sails >= 1) knots[i].push([x, y]);
      else {
        // it comes off the wall at its upper right corner first
        const off = E.ioC(clamp(sails * 1.7 - 0.7 * (0.6 * (1 - j / NET.m) + 0.4 * (i / NET.n))));
        const [a, c] = netAt(i, j);
        knots[i].push([lerp(a, x, off), lerp(c, y, off) - 90 * Math.sin(Math.PI * off)]);
      }
      places[i].push(place);
    }
  }
  return { knots, places, cloth: (i, j) => E.outC(seg(landed(i + 0.5, j + 0.5), 0.8, 1.0)) };
}
/** The light of the moon: across = how far it drifts to the right for every metre it comes towards us, drop = how far it falls */
export const moonRay = (month) => ({ across: lerp(-1.62, 1.12, month), drop: 0.86 + 0.26 * Math.sin(Math.PI * month) });
const shadeOf = (a, b, c, ray) => {
  const [p, q] = [[b[0] - a[0], b[1] - a[1], b[2] - a[2]], [c[0] - a[0], c[1] - a[1], c[2] - a[2]]];
  let n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]];
  const long = Math.hypot(...n) || 1;
  if (n[1] < 0) n = n.map((v) => -v);
  const l = Math.hypot(ray.across, ray.drop, 1);
  return clamp((n[0] * -ray.across + n[1] * ray.drop + n[2]) / (long * l));
};
/** The panes of the window as rectangles in the wall: [x0, y0, x1, y1] */
const PANES = (() => {
  const [w, h] = [(PANE.x1 - PANE.x0) / PANE.columns, (PANE.y1 - PANE.y0) / PANE.rows];
  return Array.from({ length: PANE.columns * PANE.rows }, (_, n) => {
    const [c, r] = [n % PANE.columns, Math.floor(n / PANE.columns)];
    return [PANE.x0 + c * w + PANE.bar / 2, PANE.y0 + r * h + PANE.bar / 2, PANE.x0 + (c + 1) * w - PANE.bar / 2, PANE.y0 + (r + 1) * h - PANE.bar / 2];
  });
})();
/** Cuts a polygon with corners [a, b, …] at the rectangle [a0, b0, a1, b1] of its first two values; the others go along */
const cutTo = (points, [a0, b0, a1, b1]) => {
  let now = points;
  for (const [axis, limit, sign] of [[0, a0, 1], [0, a1, -1], [1, b0, 1], [1, b1, -1]]) {
    const next = [];
    now.forEach((p, k) => {
      const q = now[(k + 1) % now.length];
      const [dp, dq] = [(p[axis] - limit) * sign, (q[axis] - limit) * sign];
      if (dp >= 0) next.push(p);
      if ((dp >= 0) !== (dq >= 0)) next.push(p.map((value, n) => lerp(value, q[n], dp / (dp - dq))));
    });
    now = next;
    if (now.length < 3) return [];
  }
  return now;
};
/**
 * The net with its golden wires, and cloth between them wherever it has landed. full 0…1 = how bright the moon is, wire = [colour, width, strength].
 * Painted from your feet to your shoulders and from the wall to us, so that you hide what lies behind you
 */
export function blanket(ctx, { knots, places, cloth }, { ray, full = 0, wire: [gold, width, strength] }) {
  const wide = Math.ceil(NET.m / 3);
  const face = (list, colour) => {
    ctx.beginPath();
    poly(list)(ctx);
    ctx.fillStyle = ctx.strokeStyle = colour;
    ctx.fill();
    ctx.stroke();
  };
  const wires = (...points) => line(ctx, points, gold, width, { a: strength });
  ctx.save();
  ctx.lineWidth = 0.8;
  ctx.lineJoin = 'round';
  for (let j = 0; j < NET.m; j++) for (let i = 0; i < NET.n; i++) {
    const grown = cloth(i, j);
    const at = [[i, j], [i, j + 1], [i + 1, j + 1], [i + 1, j]];
    const meshes = at.map(([a, c]) => knots[a][c]);
    const [one, two, three, four] = meshes;
    if (grown > 0.02) patchOf(i, j, at, meshes, grown);
    wires(four, one, two);
    if (i === NET.n - 1) wires(four, three);
    if (j === NET.m - 1) wires(two, three);
  }
  ctx.restore();
  function patchOf(i, j, at, meshes, grown) {
    let corners = meshes;
    if (grown < 1) {
      const middle = [0, 1].map((axis) => corners.reduce((sum, p) => sum + p[axis], 0) / 4);
      corners = corners.map((p) => [lerp(middle[0], p[0], grown), lerp(middle[1], p[1], grown)]);
    }
    const v = Math.round(12 * shadeOf(...[at[0], at[1], at[3]].map(([a, c]) => places[a][c]), ray)) / 12;
    const patch = PATCHES[i * wide + Math.floor((j + (i % 2)) / 3) % wide]; // one patch is as large as three meshes
    const colour = mixc(mixc('#0c1240', patch, 0.42 + 0.2 * full), patch, v);
    face(corners, colour);
    if (grown < 1) return;
    // the part of it that lies in the light of a pane
    const seen = at.map(([a, c]) => { const [X, Y, Z] = places[a][c]; const s = ROOM12.wall - Z; return [X - ray.across * s, Y + ray.drop * s, ...knots[a][c]]; });
    const bright = mixc(colour, '#c3d4ff', (0.24 + 0.62 * full) * (0.62 + 0.38 * v));
    for (const pane of PANES) { const cut = cutTo(seen, pane); if (cut.length) face(cut.map(([, , x, y]) => [x, y]), bright); }
  }
}
/** A few polygons as one shape */
class Path {
  list = [];
  add(points) { this.list.push(points); }
  draw = (ctx) => this.list.forEach((points) => poly(points)(ctx));
}
const NIGHTS = 29;
/** Where the light of the window, or of one pane of it, lies on the floor and on the wall at your feet; what lies in the shadow of the bed is left out */
const litPlaces = ([x0, y0, x1, y1], ray) => {
  const crosses = (x0 + x1) / 2 + ray.across * ROOM12.wall;
  const low = crosses > ROOM12.foot && crosses < ROOM12.head ? Math.max(y0, ROOM12.top + 0.05 + ray.drop * ROOM12.wall) : y0;
  if (low >= y1) return [];
  return [[[x0, y1], [x1, y1]], [[x1, y1], [x1, low]], [[x1, low], [x0, low]], [[x0, low], [x0, y1]]].flatMap(([a, b]) => Array.from({ length: 8 }, (_, k) => {
    const [wx, wy] = [lerp(a[0], b[0], k / 8), lerp(a[1], b[1], k / 8)];
    const side = ray.across < 0 ? (ROOM12.side - wx) / ray.across : Infinity;
    const s = Math.min(side, wy / ray.drop);
    return [wx + ray.across * s, wy - ray.drop * s, ROOM12.wall - s];
  }));
};
const onScreen = (C, places) => places.map((place) => C.p(...place)).filter((p) => p[3] > 0.3);
const nightPlaces = () => memo('2.13 nights', () => Array.from({ length: NIGHTS }, (_, n) => litPlaces([PANE.x0, PANE.y0, PANE.x1, PANE.y1], moonRay((n + 0.5) / NIGHTS))));
/** Every night that has gone by leaves a breath of its window light on wall and floor, one over the other, as if the month were a single photograph. month 0…1, a = strength */
export function pastNights(ctx, C, month, a = 1) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const over = ctx.globalAlpha;
  nightPlaces().forEach((places, n) => {
    const past = (month - (n + 0.5) / NIGHTS) * NIGHTS;
    const points = past > 0 ? onScreen(C, places) : [];
    if (points.length < 3) return;
    const full = (1 - Math.cos((TAU * (n + 0.5)) / NIGHTS)) / 2;
    ctx.globalAlpha = over * a * (0.35 + 0.65 * full) * (0.05 + 0.16 * Math.exp(-past / 1.6)) * clamp(past);
    fill(ctx, poly(points), '#8fa4f0');
  });
  ctx.restore();
}
/** The light of the window on the floor and on the wall at your feet */
export function moonFloor(ctx, C, ray, full) {
  const shape = new Path();
  for (const pane of PANES) {
    const points = onScreen(C, litPlaces(pane, ray));
    if (points.length > 2) shape.add(points);
  }
  if (!shape.list.length) return shape;
  const all = shape.list.flat();
  const [x0, x1] = [Math.min(...all.map((p) => p[0])), Math.max(...all.map((p) => p[0]))];
  moonshine(ctx, shape.draw, [x1, Math.min(...all.map((p) => p[1]))], [x0, Math.max(...all.map((p) => p[1]))], full);
  return shape;
}
/** Fills a shape with moonlight, brighter towards `near` */
export function moonshine(ctx, shape, near, far, full, a = 1) {
  ctx.save();
  ctx.beginPath();
  shape(ctx);
  ctx.clip('nonzero');
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha *= a * (0.3 + 0.7 * full);
  ctx.fillStyle = grad(ctx, near[0], near[1], far[0], far[1], '#8da6ee', '#4560b8');
  ctx.fillRect(-200, -200, W + 400, H + 400);
  fade(ctx, near[0], near[1], far[0], far[1], '#dfe8ff', 0.5);
  ctx.restore();
}
/** The room: wall with the window, wall at your feet, floor. dark 0…1 = how much of it shows (at first there is only the wall behind the net) */
export function bedroom(ctx, C, t, { shows = 1, full = 0, inside }) {
  const [z, side] = [ROOM12.wall, ROOM12.side];
  const wall = C.face([[side, 0, z], [side, 4.4, z], [3.4, 4.4, z], [3.4, 0, z]]);
  const left = C.face([[side, 0, z], [side, 4.4, z], [side, 4.4, -3.4], [side, 0, -3.4]]);
  const floor = C.face([[side, 0, z], [3.4, 0, z], [3.4, 0, -3.4], [side, 0, -3.4]]);
  ctx.save();
  ctx.globalAlpha *= shows;
  if (wall.length > 2) fill(ctx, poly(wall), grad(ctx, 0, C.p(0, 3.2, z)[1], 0, C.p(0, 0, z)[1], '#1f2458', [0.5, '#262b66'], [1, '#161a44']));
  const [wx, wy, wk] = C.p((PANE.x0 + PANE.x1) / 2, (PANE.y0 + PANE.y1) / 2, z);
  shine(ctx, wx, wy, 2.1 * wk, '#4b66c8', 0.24 + 0.42 * full);
  if (left.length > 2) {
    const [far, near] = [C.p(side, 1.5, z), C.p(side, 1.5, -1)];
    fill(ctx, poly(left), grad(ctx, far[0], 0, near[0], 0, '#262b68', '#10143c'));
  }
  if (floor.length > 2) {
    fill(ctx, poly(floor), grad(ctx, 0, C.p(0, 0, z)[1], 0, H, '#1a1c4c', '#0c0e30'));
    for (let row = 1.3; row > -2.4; row -= 0.3) {
      const board = C.face([[side, 0, row], [3.4, 0, row], [3.4, 0, row]]);
      if (board.length > 1) line(ctx, [board[0], board[1]], '#080a28', Math.max(1, 0.012 * board[0][2]), { a: 0.6, cap: 'butt' });
    }
  }
  for (const [a, b] of [[[side, 0, z], [side, 4.4, z]], [[side, 0, z], [3.4, 0, z]], [[side, 0, z], [side, 0, -1.6]]]) {
    const [p, q] = [C.p(...a), C.p(...b)];
    if (Math.min(p[3], q[3]) > 0.2) line(ctx, [p, q], '#0a0d34', 4, { a: 0.55, cap: 'butt' });
  }
  // the opening in the wall is 14 cm deep, its left side and its sill look at us
  const hole = C.face([[PANE.x0, PANE.y0, z], [PANE.x0, PANE.y1, z], [PANE.x1, PANE.y1, z], [PANE.x1, PANE.y0, z]]);
  const back = z + 0.14;
  const glass = C.face([[PANE.x0, PANE.y0, back], [PANE.x0, PANE.y1, back], [PANE.x1, PANE.y1, back], [PANE.x1, PANE.y0, back]]);
  if (hole.length > 2) {
    clipTo(ctx, poly(hole), () => {
      fill(ctx, poly(hole), mixc('#2c3a86', '#9db4f2', 0.3 + 0.7 * full));
      clipTo(ctx, poly(glass), () => inside(ctx));
      for (let n = 1; n < PANE.columns; n++) crossBar(ctx, C, [lerp(PANE.x0, PANE.x1, n / PANE.columns), PANE.y0], [lerp(PANE.x0, PANE.x1, n / PANE.columns), PANE.y1], back);
      crossBar(ctx, C, [PANE.x0, (PANE.y0 + PANE.y1) / 2], [PANE.x1, (PANE.y0 + PANE.y1) / 2], back);
    });
    wire(ctx, poly(hole), '#3c4c9c', Math.max(3, 0.05 * wk));
    wire(ctx, poly(hole), '#8ea5ec', Math.max(1, 0.01 * wk), 0.4 + 0.5 * full);
  }
  ctx.restore();
}
const crossBar = (ctx, C, a, b, z) => {
  const [p, q] = [C.p(...a, z), C.p(...b, z)];
  line(ctx, [p, q], '#1c2460', PANE.bar * p[2], { cap: 'butt' });
  line(ctx, [[p[0] - 0.012 * p[2], p[1]], [q[0] - 0.012 * q[2], q[1]]], '#7f98e6', 0.008 * p[2], { a: 0.7, cap: 'butt' });
};
/** The place of the moon in the window after this part of the month: up from the right, down on the left → [x, y, r] on the screen */
export const moonInWindow = (C, month) => {
  const [x, y, k] = C.p(lerp(PANE.x1 - 0.34, PANE.x0 + 0.36, month), lerp(PANE.y0, PANE.y1, 0.34 + 0.2 * Math.sin(Math.PI * month)), ROOM12.wall + 0.14);
  return [x, y, 0.15 * k];
};
/** A moon of a night that is over: they lie on each other like coins. fresh 0…1 = how short ago, a = strength */
export function oldMoon(ctx, x, y, r, phase, fresh, a) {
  const waxes = phase < 0.5 ? 1 : -1;
  const e = Math.cos(TAU * phase);
  const n = 24;
  const angle = (i) => -Math.PI / 2 + (Math.PI * i) / n;
  const rim = Array.from({ length: n + 1 }, (_, i) => [x + waxes * Math.cos(angle(i)) * r, y + Math.sin(angle(i)) * r]);
  const inner = Array.from({ length: n + 1 }, (_, i) => [x + waxes * Math.cos(angle(n - i)) * r * e, y + Math.sin(angle(n - i)) * r]);
  ctx.save();
  ctx.globalAlpha *= a;
  fill(ctx, circ(x, y, r * 1.09), '#0d174f');
  fill(ctx, poly([...rim, ...inner]), mixc('#3d4f9c', '#8f9ccb', fresh));
  ctx.restore();
}
/** Bed without blanket: frame, mattress, board at your head, pillow */
export function bedstead(ctx, C, { full = 0, part = 'bed' } = {}) {
  const { foot, head, near, far, top } = ROOM12;
  const face = (corners) => poly(C.face(corners));
  if (part === 'bed') {
    fill(ctx, face([[foot - 0.1, 0, near - 0.12], [head + 0.05, 0, near - 0.12], [head + 0.05, 0, far], [foot - 0.1, 0, far]]), '#070925');
    fill(ctx, face([[foot, top, near], [head, top, near], [head, top, far], [foot, top, far]]), mixc('#46549f', '#93a6e6', full));
    fill(ctx, face([[foot, top, near], [head, top, near], [head, 0.3, near], [foot, 0.3, near]]), mixc('#2c3778', '#4f62b4', full));
    fill(ctx, face([[foot, 0.32, near], [head, 0.32, near], [head, 0.14, near], [foot, 0.14, near]]), '#141a4c');
    return;
  }
  // the board at your head: we look over it, so it is dark and only its upper edge has light
  const board = C.face([[head, 0.1, near - 0.03], [head, 0.98, near - 0.03], [head, 0.98, far], [head, 0.1, far]]);
  if (board.length > 2) solid(ctx, poly(board), { fill: '#10154a', light: [-0.6, -0.9], lit: '#4c64bc', litW: 46, shade: '#070a28', shadeW: 120 });
  const post = C.face([[head - 0.04, 0, near - 0.05], [head - 0.04, 1.06, near - 0.05], [head + 0.05, 1.06, near - 0.05], [head + 0.05, 0, near - 0.05]]);
  if (post.length > 2) solid(ctx, poly(post), { fill: '#151b56', light: [-0.8, -0.5], lit: '#6f8ae0', litW: 22, shade: '#070a28', shadeW: 30 });
}
export function pillow(ctx, C, full) {
  if (gone(C, [[0.84, 0.6, 0.62]], 0.5)) return;
  const ring = (y, a, b) => Array.from({ length: 18 }, (_, i) => C.p(0.84 + a * Math.cos((i / 18) * TAU), y, ROOM12.you + b * Math.sin((i / 18) * TAU)).slice(0, 2));
  const shape = blob(hull([...ring(ROOM12.top + 0.03, 0.27, 0.4), ...ring(ROOM12.top + 0.15, 0.2, 0.32)]), 0.8);
  solid(ctx, shape, { fill: mixc('#6f80c6', '#b7c5f4', full), light: [-0.75, -0.6], lit: mixc('#a9b9ec', '#f4f7ff', full), litW: 60, shade: '#39478f', shadeW: 90 });
}
/** All these points of the room, with r metres round them, are out of the picture */
const gone = (C, points, r) => points.every((p) => { const [x, y, k, away] = C.p(...p); return away < 0.3 || x + r * k < 0 || x - r * k > W || y + r * k < 0 || y - r * k > H; });
/** You asleep. turned 0 = on your back, one arm hangs out of the bed · 1 = on your side with your back to us. part: 'body' lies under the net, 'head' and 'arm' stay outside */
export function asleep(ctx, C, t, { turned = 0, breath: b = 0, part, full = 0 }) {
  if (gone(C, part === 'head' ? [[0.76, 0.8, 0.62]] : [[0.42, 0.7, 0.62], [-0.84, 0.6, 0.62], [0.45, 0.6, -0.02]], 0.3)) return;
  const at = ([x, y, z]) => C.p(x, y, z);
  const bone = (points, radii, m, w = 0.05, o = {}) => {
    const p = points.map(at);
    const k = p[0][2];
    solid(ctx, roundLimb(p.map(([x, y]) => [x, y]), radii.map((r, i) => r * p[i][2]), o), { fill: m.fill, light: [-0.7, -0.75], lit: m.lit, litW: w * k, litA: 0.9, shade: m.shade, shadeW: w * 1.5 * k, shadeA: 0.9, rim: '#cfe0ff', rimW: 2, rimA: 0.35 + 0.5 * full });
  };
  const y = ROOM12.top + 0.1;
  if (part === 'body') {
    for (const s of [1, -1]) bone([[-0.02, y + 0.02, ROOM12.you + 0.1 * s], [-0.46, y + 0.03, ROOM12.you + 0.12 * s], [-0.84, y, ROOM12.you + 0.1 * s]], [0.095, 0.075, 0.055], YOU.leg);
    const body = hull([[0.42, 0.17, 0.12], [0.2, 0.17, 0.12], [-0.06, 0.15, 0.12]].flatMap(([x, wide, r]) => [0.45, -1].flatMap((s) => { const [a, c, k] = at([x, y + 0.03, ROOM12.you + wide * s * lerp(1, 0.5, turned)]); return Array.from({ length: 12 }, (_, i) => [a + r * k * Math.cos((i / 12) * TAU), c + r * k * 0.8 * Math.sin((i / 12) * TAU)]); })));
    solid(ctx, poly(body), { fill: YOU.coat.fill, light: [-0.7, -0.75], lit: YOU.coat.lit, litW: 40, shade: YOU.coat.shade, shadeW: 60 });
    // on your side: the shoulder on top and the back. The blanket lies over them, only the way to the nape comes out of it
    if (turned > 0.3) {
      const top = [[0.34, 0.05, 0.13], [0.45, 0.13, 0.115], [0.58, 0.08, 0.1]].flatMap(([x, up, q]) => { const [a, c, kk] = at([x, y + up * turned, ROOM12.you - 0.02]); return Array.from({ length: 14 }, (_, i) => [a + q * kk * Math.cos((i / 14) * TAU), c + q * kk * 0.92 * Math.sin((i / 14) * TAU)]); });
      const kk = at([0.45, y, ROOM12.you])[2];
      solid(ctx, blob(hull(top), 0.5), { fill: YOU.coat.fill, light: [-0.7, -0.75], lit: YOU.coat.lit, litW: 0.06 * kk, shade: YOU.coat.shade, shadeW: 0.1 * kk, rim: '#cfe0ff', rimW: 2, rimA: 0.3 + 0.5 * full });
    }
    return;
  }
  if (part === 'arm') {
    // it hangs out of the bed; when you turn over it is lifted across you
    const arc = Math.sin(Math.PI * turned);
    const swing = 0.012 * sway(t, 3, 0.8) * (1 - turned);
    // on the far side it sinks down in front of your chest, until your back hides it
    const sinks = E.sio(seg(turned, 0.55, 0.99));
    const into = (from, to) => from.map((v, i) => lerp(v, to[i], sinks));
    const shoulder = into([0.47, y + lerp(0.07, 0.24, turned) + 0.01 * b, lerp(ROOM12.you - 0.19, ROOM12.you - 0.04, turned)], [0.46, y + 0.1, ROOM12.you]);
    const elbow = into([lerp(0.43, 0.3, turned), y + lerp(-0.02, 0.2, turned) + 0.16 * arc, lerp(-0.01, ROOM12.you + 0.1, turned)], [0.42, y + 0.08, ROOM12.you + 0.03]);
    const hand = into([lerp(0.47, 0.42, turned) + swing, lerp(0.44, y + 0.1, turned) + 0.3 * arc, lerp(-0.075, ROOM12.you + 0.3, turned)], [0.47, y + 0.07, ROOM12.you + 0.05]);
    if (sinks >= 1) return;
    const [hx, hy, hk] = at(hand);
    const [ex, ey, ek] = at(elbow);
    const [sx, sy] = at(shoulder);
    {
      // the hand hangs loose: the thumb behind, four fingers a little bent
      const a = Math.atan2(hy - ey, hx - ex);
      const own = (points) => xf(points, { x: hx, y: hy, s: hk * 0.0132, r: a });
      const skin = (shape, w = 1) => solid(ctx, shape, { fill: YOU.skin.fill, light: [-0.7, -0.75], lit: YOU.skin.lit, litW: 0.013 * w * hk, shade: YOU.skin.shade, shadeW: 0.018 * w * hk });
      const finger = (points, r) => skin(roundLimb(own(points), points.map((_, i) => r * hk * 0.0132 * (1 - 0.13 * i))), 0.7);
      finger([[1.2, 1.5], [4.2, 3.7], [6.9, 4.1]], 1.0);
      finger([[5.0, 1.75], [7.7, 2.2], [9.5, 1.5]], 0.86);
      finger([[5.4, 0.55], [8.7, 0.9], [10.8, 0.15]], 0.92);
      skin(blob(own([[-2, -1.9], [1.6, -2.5], [4.7, -2.5], [6.3, -1.4], [6.4, 1.1], [4.6, 2.3], [1.4, 2.2], [-2, 1.9]]), 0.9), 1.5);
      finger([[5.3, -0.6], [8.9, -0.5], [11.1, -1.1]], 0.95);
      finger([[4.8, -1.75], [8.0, -2.0], [9.8, -2.3]], 0.88);
    }
    bone([shoulder, elbow, elbow.map((v, i) => lerp(v, hand[i], 0.86))], [0.076, 0.061, 0.047], YOU.coat, 0.04, { capB: 0.35 });
    // the cuff, and the folds in the bend of the arm
    bone([elbow.map((v, i) => lerp(v, hand[i], 0.82)), elbow.map((v, i) => lerp(v, hand[i], 0.95))], [0.053, 0.056], YOU.coat, 0.03, { capA: 0.3, capB: 0.35 });
    {
      const [toS, toH] = [Math.atan2(sy - ey, sx - ex), Math.atan2(hy - ey, hx - ex)];
      const [mx, my] = [Math.cos(toS) + Math.cos(toH), Math.sin(toS) + Math.sin(toH)];
      const bend = clamp(Math.hypot(mx, my));
      const inner = Math.atan2(my, mx);
      const r = 0.061 * ek;
      const [c, s] = [Math.cos(inner), Math.sin(inner)];
      // out of the crease they run into the sleeve, side by side, and get thinner
      const spot = (along, deep) => [ex + c * r * (0.98 - deep) - s * r * along, ey + s * r * (0.98 - deep) + c * r * along];
      for (const [a0, a1, long] of [[-0.4, -1.0, 0.62], [-0.05, -0.12, 0.95], [0.32, 0.9, 0.6]]) fill(ctx, poly([spot(a0 - 0.055, -0.02), spot(lerp(a0, a1, 0.55) - 0.05, long * 0.6), spot(a1, long), spot(lerp(a0, a1, 0.45) + 0.05, long * 0.5), spot(a0 + 0.055, -0.02)]), rgba('#c8791d', 0.9 * bend));
    }
    return;
  }
  // the head: a ball with a hairline. It rolls from looking up to looking at the wall
  const centre = [0.76, y + 0.13 + 0.03 * turned, ROOM12.you + 0.05 * turned];
  const roll = 1.5 * turned; // at the end we see nothing but hair and the ear on top
  const r = 0.115;
  const face = [-0.1, Math.cos(roll), Math.sin(roll)];
  const ear = [0, Math.sin(roll) - 0.09 * turned, -Math.cos(roll) - 0.33 * turned];
  const spot = (d, far = 1) => at(centre.map((v, i) => v + d[i] * r * far));
  const [cx, cy, k] = at(centre);
  const light = [-0.7, -0.75];
  const cloth = { fill: YOU.coat.fill, light, lit: YOU.coat.lit, litW: 0.04 * k, shade: YOU.coat.shade, shadeW: 0.06 * k };
  // the hood behind the neck
  // (on your side it is rolled up in your nape, towards us)
  const hood = hull([[[0.5, 0.06, 0.13], [0.57, 0.2, 0.04]], [[0.62, 0.05, 0.11], [0.65, 0.19, 0.03]], [[0.5, -0.02, 0.15], [0.58, 0.08, 0.06]], [[0.5, 0.06, -0.13], [0.57, 0.12, -0.1]], [[0.62, 0.05, -0.11], [0.65, 0.11, -0.1]], [[0.5, -0.02, -0.15], [0.59, 0, -0.11]]].flatMap(([a, b]) => { const [x, up, z] = a.map((v, i) => lerp(v, b[i], turned)), [p, c, kk] = at([x, y + up, ROOM12.you + z]); return Array.from({ length: 8 }, (_, i) => [p + 0.05 * kk * Math.cos((i / 8) * TAU), c + 0.045 * kk * Math.sin((i / 8) * TAU)]); }));
  solid(ctx, blob(hood, 0.8), cloth);
  const skin = { fill: YOU.skin.fill, light, lit: YOU.skin.lit, litW: 0.045 * k, shade: YOU.skin.shade, shadeW: 0.06 * k };
  const nose = spot(face, 0.99);
  if (turned < 0.6) fill(ctx, ell(nose[0] - 0.01 * k, nose[1], 0.021 * k, 0.017 * k, -0.4), mixc(YOU.skin.fill, YOU.skin.lit, 0.6));
  solid(ctx, circ(cx, cy, r * k), skin);
  const toUs = C.at.map((v, i) => v - centre[i]);
  const far = Math.hypot(...toUs);
  const hair = [];
  for (let i = 0; i < 14; i++) for (let n = 0; n < 28; n++) {
    const [up, turn] = [Math.PI * ((i + 0.5) / 14), TAU * (n / 28)];
    const d = [Math.cos(up), Math.sin(up) * Math.cos(turn), Math.sin(up) * Math.sin(turn)];
    if (d.reduce((sum, v, a) => sum + v * toUs[a], 0) / far < -0.05) continue;
    const front = d.reduce((sum, v, a) => sum + v * face[a], 0);
    if (d[0] * 0.9 - front * 0.75 > lerp(0.1, -0.3, turned)) hair.push(spot(d, 1.07).slice(0, 2));
  }
  if (hair.length > 3) solid(ctx, blob(hull(hair), 0.5), { fill: YOU.hair.fill, light, lit: '#5d6bb0', litW: 0.03 * k, shade: YOU.hair.shade, shadeW: 0.05 * k, rim: '#cfe0ff', rimW: 2, rimA: 0.35 + 0.5 * full });
  if (ear.reduce((sum, v, a) => sum + v * toUs[a], 0) / far > -0.1) {
    const [ex, ey] = spot(ear, 0.98);
    solid(ctx, ell(ex, ey, 0.024 * k, 0.034 * k, 0.5), { ...skin, litW: 0.012 * k, shadeW: 0.016 * k });
  }
}
/** Your boots in front of the bed. Their shadow goes round with the moon like the hand of a clock */
export function bootsAtBed(ctx, C, ray, lit, full) {
  const at = (p) => C.p(...p);
  for (const [x, z, turn] of [[-1.02, -0.36, 0.25], [-0.82, -0.42, 0.05]]) {
    if (gone(C, [[x, 0.1, z]], 0.4)) continue;
    const foot = Array.from({ length: 10 }, (_, i) => [x + 0.055 * Math.cos((i / 10) * TAU), 0, z + 0.055 * Math.sin((i / 10) * TAU)]);
    const high = 0.27 / ray.drop;
    const shade = hull([...foot.map(at), ...foot.map(([a, , c]) => at([a + ray.across * high, 0, c - high]))].map(([a, c]) => [a, c]));
    fill(ctx, poly(shade), rgba('#060824', 0.35 + 0.5 * lit));
    const [bx, by, k] = at([x, 0, z]);
    const boot = blob(xf([[-5, 0], [-5.6, -9], [-5, -26], [5, -26], [5, -11], [9, -7.5], [17, -5.4], [18.4, -1], [17, 0.6]], { x: bx, y: by, s: k * 0.0105, r: turn * 0.2, flip: -1 }), 0.6);
    solid(ctx, boot, { fill: '#171b52', light: [-0.4, -0.9], lit: mixc('#4d63b8', '#dfe8ff', lit * full), litW: 0.03 * k, shade: '#070922', shadeW: 0.05 * k, rim: '#cfe0ff', rimW: 1.6, rimA: 0.3 + 0.6 * lit });
  }
}

// the moon: p = phase 0…1 (0 new, .5 full). Right side lit while it grows
export function moon(ctx, x, y, r, p, o = {}) {
  const f = ((p % 1) + 1) % 1, k = (1 - Math.cos(TAU * f)) / 2, wax = f < .5, e = Math.cos(TAU * f) * r, s = wax ? 1 : -1, dark = o.dark ?? 1; if (k > .02) glow(ctx, x, y, r * 4.4, '#7f9fe8', .5 * k + .1); if (dark > 0) { ctx.save(); ctx.globalAlpha *= dark; fill(ctx, circ(x, y, r), '#1b2d7c'); clipTo(ctx, circ(x, y, r), () => speck(ctx, x - r, y, x + r * .6, y, '#3654b0', .5)); ctx.restore(); }
  const lit = (c, dx = 0, dy = 0) => { const n = 90; for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + Math.PI * i / n; c[i ? 'lineTo' : 'moveTo'](x + dx + s * Math.cos(a) * r, y + dy + Math.sin(a) * r); } for (let i = n; i >= 0; i--) { const a = -Math.PI / 2 + Math.PI * i / n; c.lineTo(x + dx + s * Math.cos(a) * e, y + dy + Math.sin(a) * r); } c.closePath(); };
  if (k > .004) { fill(ctx, lit, '#f6efd6'); clipTo(ctx, lit, () => { speck(ctx, x + s * r, y - r * .3, x - s * r * .4, y + r * .3, '#fffef6', .8); for (const [a, b, c] of [[-.3, -.32, .2], [.28, -.1, .26], [-.1, .34, .24], [.42, .42, .13], [-.52, .14, .12], [.1, -.62, .13]]) { fill(ctx, ell(x + a * r, y + b * r, c * r, c * r * .9), rgba('#c9b98e', .42)); } }); }
  return k;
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
 * tail = how far it goes on below the first bead (in heights) · skip(i) = this bead is not on the string yet ·
 * soft = for a string close to the lens: a halo without steps, and the light begins at the height `low` and runs from there in both directions
 */
export function riemannString(ctx, S, t, { drawn = 1, lit = () => 1, glow: g = 1, upTo = 1e9, tail = 0, beads = RIEMANN_ZEROS.length, skip = () => false, width = 0.16, soft: gentle = false, low: lowest = null } = {}) {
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
    const first = lowest === null ? near : onRiemannString(S, Math.max(lowest, RIEMANN_ZEROS[0] - tail));
    if (gentle) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const open = lowest !== null && lowest > RIEMANN_ZEROS[0] - tail;   // while it runs down, the halo ends in a point and not in an edge
      for (let i = 0; i < 14; i++) fill(ctx, wedge(open ? onRiemannString(S, Math.min(RIEMANN_ZEROS[0], lowest + 0.16 * i)) : first, head, w * (1.4 + 11 * ((i + 1) / 14) ** 1.7)), rgba('#ff9c34', 0.062 * (1 - 0.72 * (i / 14))));
      // where the light has got to, it glows round
      for (const [p, there] of [[first, lowest === null || lowest <= RIEMANN_ZEROS[0] - tail], [head, upTo > 1e8]]) if (!there) shine(ctx, p[0], p[1], Math.max(8, w * 15 * p[2]), '#ffb450', 0.9);
      ctx.restore();
    } else for (const [wide, a] of [[9, 0.05], [6, 0.08], [3.6, 0.13], [2.1, 0.2]]) fill(ctx, wedge(first, head, w * wide), rgba('#ffa83a', a));
    fill(ctx, wedge(first, head, w * 1.25), '#ffe3a2');
    fill(ctx, wedge(first, head, w * 0.55), '#fffbe8');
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
/** A small body with many fine, calm rays. No cross, no ring, no lens */
const STARRAYS = 24;
/** Grain in the air round the star: thick at its body, and it ends without an edge */
const starDust = () => memo('2.14 star dust', () => {
  const [picture, own] = canvas(1200, 1200);
  speckR(own, 600, 600, 60, 592, '#ffe3a4', 1, { soft: 0.42, grain: 0.62, top: 0.9 });
  own.globalCompositeOperation = 'destination-in';
  own.fillStyle = gradR(own, 600, 600, 600, [0, 'rgba(0,0,0,1)'], [0.3, 'rgba(0,0,0,0.72)'], [0.62, 'rgba(0,0,0,0.24)'], [1, 'rgba(0,0,0,0)']);
  own.fillRect(0, 0, 1200, 1200);
  return freeze(picture);
});
/**
 * The Riemann star at the end of the string: a small glaring body, calm rays, a halo of grain. r = its radius,
 * on 0…1 = lit, flare 0…1 = the moment it lights up (rays and halo shoot out). The light it throws belongs to the scene
 */
export function riemannStar(ctx, x, y, r, t, { on = 1, flare = 0, a = 1 } = {}) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  const big = 1 + 1.5 * flare;
  shine(ctx, x, y, r * 34 * big, '#4a66cc', 0.42 * on);
  shine(ctx, x, y, r * 14 * big, '#e8c98c', 0.62 * on);
  if (on > 0.01) {
    const far = r * 13 * big;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha *= 0.62 * on;
    ctx.drawImage(starDust(), x - far, y - far, 2 * far, 2 * far);
    ctx.restore();
  }
  shine(ctx, x, y, r * 5.4 * big, '#fff6da', 0.65 + 0.35 * on, { core: 0.12 });
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const turn = 0.13 + 0.03 * sway(t, 2, 0.6);
  for (let i = 0; i < STARRAYS; i++) {
    const g = (i * TAU) / STARRAYS + turn;
    const long = r * (i % 4 ? (i % 2 ? 4.4 : 6.6) : 9) * (0.3 + 0.7 * on) * big * (1 + 0.06 * sway(t, i * 2, 2.2));
    const wide = r * (i % 4 ? 0.13 : 0.18);
    const [c, s] = [Math.cos(g), Math.sin(g)];
    fill(ctx, poly([[x + c * long, y + s * long], [x - s * wide, y + c * wide], [x + s * wide, y - c * wide]]), gradR(ctx, x, y, long, [0, rgba('#fffaea', 0.95)], [0.4, rgba('#ffefc2', 0.55)], [1, rgba('#ffe0a0', 0)]));
  }
  ctx.restore();
  fill(ctx, circ(x, y, r * (0.8 + 0.2 * on)), '#fffef6');
  ctx.restore();
}

// =====================================================================================================================
// THE HUNCH OF 1859 (2.15 and station 6): quill, hand, a flat sheet in space, the man at his desk from behind, his candle
// =====================================================================================================================
// a stroke with its own width at every point: [[x, y, half width], …]
export function ribbon(ctx, p, col) { const n = p.length, L = [], R = []; for (let i = 0; i < n; i++) { const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d; L.push([p[i][0] + nx * p[i][2], p[i][1] + ny * p[i][2]]); R.push([p[i][0] - nx * p[i][2], p[i][1] - ny * p[i][2]]); } ctx.beginPath(); poly([...L, ...R.reverse()])(ctx); ctx.fillStyle = col; ctx.fill(); ctx.beginPath(); circ(p[0][0], p[0][1], p[0][2])(ctx); circ(p[n - 1][0], p[n - 1][1], p[n - 1][2])(ctx); ctx.fill(); }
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
      const many = wide > 40 ? 8 : wide > 20 ? 3 : 1;           // at 40 no shelf of 2.16 changes its make while the camera is slow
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
    if (Math.min(y1, y + dash) <= Math.max(y0, y) || (y < y0 && y + dash - y0 < 0.05) || ends.some((p) => p[3] < C.closest * 2)) continue;   // no stub at its foot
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
 * y = height of the hips, turn = on which side of the line (radians), pull 0…1 = the upper hand reaches for more, slip 0…1 = legs swing loose, from = place of the light on the screen ·
 * against 0…1 = the light is no longer the candle below but the cold one behind him: dark, with a bright edge
 */
export function climber3(ctx, C, { y, turn = 0, pull = 0, slip = 0, sway: s = 0, coat = 'steel', hair = 'short', from = [960, 1400], against = 0 }) {
  const seen = (stuff) => (against > 0 ? { fill: mixc(stuff.fill, '#11174a', 0.82 * against), lit: mixc(stuff.lit, '#7fd4ff', against), shade: mixc(stuff.shade, '#070a28', against) } : stuff);
  const [edgeCol, edgeW] = [mixc('#ffd694', '#d6f6ff', against), lerp(1, 1.7, against)];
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
  const m = seen(CLIMBERS[coat]);
  const [skin, hairs, trousers, shoe] = [CLIMBSKIN, CLIMBHAIR, TROUSERS, SHOE].map(seen);
  const parts = [];
  const add = (joints, radii, stuff, edge = 0.03) => parts.push({ away: joints.reduce((sum, p) => sum + p[3], 0) / joints.length, draw: () => {
    const shape = joints.length > 1 ? limb(joints.map((p) => [p[0], p[1]]), joints.map((p, i) => radii[i] * p[2]), { capA: 1, capB: 1 }) : circ(joints[0][0], joints[0][1], radii[0] * joints[0][2]);
    if (k < 40) fill(ctx, shape, mixc(stuff.fill, stuff.lit, 0.25));
    else solid(ctx, shape, { fill: stuff.fill, light: [from[0], from[1], 'p'], lit: stuff.lit, litW: edge * lerp(2.6, 1.2, against) * k, shade: stuff.shade, shadeW: edge * 2.2 * k, rim: edgeCol, rimW: Math.max(1, 0.008 * edgeW * k), rimA: 0.9 });
  } });
  add([J.footA], [0.062], shoe);
  add([J.footB], [0.062], shoe);
  add([J.kneeA, J.footA], [0.062, 0.045], trousers);
  add([J.kneeB, J.footB], [0.062, 0.045], trousers);
  add([J.hipA, J.kneeA], [0.092, 0.066], trousers);
  add([J.hipB, J.kneeB], [0.092, 0.066], trousers);
  // the trunk: a sheet between shoulders and hips, round at its corners
  parts.push({ away: (J.neck[3] + J.hipA[3]) / 2, draw: () => {
    const around = [[J.armA, 0.075], [J.armB, 0.075], [J.hipA, 0.1], [J.hipB, 0.1], [J.neck, 0.08]].flatMap(([p, r]) => circlePoints(p[0], p[1], r * p[2], 14));
    const shape = poly(hull(around));
    if (k < 40) fill(ctx, shape, mixc(m.fill, m.lit, 0.2));
    else solid(ctx, shape, { fill: m.fill, light: [from[0], from[1], 'p'], lit: m.lit, litW: lerp(0.12, 0.05, against) * k, shade: m.shade, shadeW: 0.16 * k, rim: edgeCol, rimW: Math.max(1, 0.008 * edgeW * k), rimA: 0.9 });
  } });
  add([J.armA, J.elbowA, J.handA], [0.066, 0.055, 0.042], m);
  add([J.armB, J.elbowB, J.handB], [0.066, 0.055, 0.042], m);
  add([J.handA], [0.052], skin, 0.02);
  add([J.handB], [0.052], skin, 0.02);
  add([J.skull], [0.105], skin);
  add([J.hairs], [0.122], hairs);
  if (hair === 'bun') add([J.knot], [0.06], hairs);
  parts.sort((one, two) => two.away - one.away).forEach((part) => part.draw());
}
const circlePoints = (x, y, r, n) => Array.from({ length: n }, (_, i) => [x + r * Math.cos((i / n) * TAU), y + r * Math.sin((i / n) * TAU)]);

// ---------- the prize at the end of the line: a sheet of paper as wide as a man is tall ----------
export const PRIZE = { w: 1.9, h: 0.86, y: 24, px: 1000, cord: 0.52 };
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
/** Paper held against the light: clouds of pulp, dark fibres, and the print of the other side shimmers through, mirrored */
const seenThrough = () => memo('2.18 seen through', () => {
  const [w, h] = [PRIZE.w * 600, PRIZE.h * 600];
  const [pic, own] = canvas(w, h);
  const random = prng(2181);
  own.fillStyle = '#ffffff';
  own.fillRect(0, 0, w, h);
  for (let i = 0; i < 170; i++) {
    const [x, y, r] = [random() * w, random() * h, 18 + 60 * random()];
    own.fillStyle = gradR(own, x, y, r, [0, rgba('#a06a50', 0.13)], [1, rgba('#a06a50', 0)]);
    own.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  for (let i = 0; i < 520; i++) {
    const [x, y, a, long, bow] = [random() * w, random() * h, random() * TAU, 8 + 26 * random(), (random() - 0.5) * 1.2];
    const points = [0, 0.33, 0.66, 1].map((u) => [x + long * u * Math.cos(a + bow * u), y + long * u * Math.sin(a + bow * u)]);
    line(own, points, '#96604a', 0.7 + 0.8 * random(), { a: 0.1 + 0.22 * random() });
  }
  own.save();
  own.translate(w, 0);
  own.scale(-0.6, 0.6);
  own.globalAlpha = 0.2;
  wire(own, rrect(44, 44, w / 0.6 - 88, h / 0.6 - 88, 14), '#5a3030', 9);
  type(own, 'CLAY PRIZE', 140, 226, { size: 118, font: 'sans', weight: 600, track: 0.12, col: '#5a3030' });
  type(own, '$1,000,000', w / 1.2, 640, { size: 420, col: '#5a3030', align: 'center' });
  own.restore();
  return freeze(pic);
});
/** Middle of the sheet as long as it hangs on its nail, turned and leaning by this much */
export const hung = (lean = 0, turn = 0) => {
  const [long, angle] = [PRIZE.h / 2 + PRIZE.cord, Math.PI * turn];
  return [ROPE.x - long * Math.sin(lean) * Math.cos(angle), PRIZE.y + long - long * Math.cos(lean), ROPE.z + long * Math.sin(lean) * Math.sin(angle)];
};
/** Where the sheet is on the screen */
export function sheetFrame(C, { centre = hung(), turn = 0, lean = 0, tip = 0 }) {
  const angle = Math.PI * turn;
  const [ca, sa] = [Math.cos(angle), Math.sin(angle)];
  const back = ca < 0;
  const [cl, sl, ct, st] = [Math.cos(lean), Math.sin(lean), Math.cos(tip), Math.sin(tip)];
  const put = (a, b) => {
    const [px, py] = [a * cl + b * ct * sl, -a * sl + b * ct * cl];
    return C.p(centre[0] + px * ca, centre[1] + py, centre[2] - px * sa - b * st);
  };
  const at = (u, v) => put((back ? -1 : 1) * (u - 0.5) * PRIZE.w, (0.5 - v) * PRIZE.h);
  const outline = [at(0, 0), at(1, 0), at(1, 1), at(0, 1)];
  return { at, outline, k: outline[0][2], back, ca };
}
/**
 * The sheet in space, hanging on two cords. centre = its middle, turn 0…1 = half a turn on the cords (its back is empty), lean = tilt in its own plane, tip = its upper edge comes towards us ·
 * cords = [left, right], seconds since they snapped, 0 = they hold · against 0…1 = we see it against the light: through(ctx) paints what shines behind it ·
 * shade(at, k) paints on the lit paper, at(u, v) = place on the sheet, u and v 0…1 from the upper left corner
 */
export function prizeSheet(ctx, C, { cords = [0, 0], against = 0, shade = null, through = null, ...pose }) {
  const { at, outline, k, back, ca } = sheetFrame(C, pose);
  const nail = C.p(ROPE.x, PRIZE.y + PRIZE.h / 2 + PRIZE.cord, ROPE.z);
  const cordCol = mixc('#d9a45c', '#0d0a2a', against);
  const thick = Math.max(1.5, lerp(0.006, 0.011, against) * k);
  [0.18, 0.82].forEach((u, n) => {
    const corner = at(u, 0);
    const since = cords[n];
    if (since <= 0) { line(ctx, [nail, corner], cordCol, thick); return; }
    // the torn cord jumps back to its nail, the other end whips on the sheet
    const whip = (from, to, long, turnBy) => {
      const a0 = Math.atan2(to[1] - from[1], to[0] - from[0]);
      const points = Array.from({ length: 9 }, () => [from[0], from[1]]);
      for (let i = 1; i < 9; i++) {
        const a = a0 + turnBy * (i / 8) * Math.min(1, since * 9) + 0.5 * Math.sin(since * 38 - i * 0.9) * Math.exp(-since * 5) * (i / 8);
        points[i] = [points[i - 1][0] + (long / 8) * Math.cos(a), points[i - 1][1] + (long / 8) * Math.sin(a)];
      }
      line(ctx, points, cordCol, thick);
    };
    const long = Math.hypot(corner[0] - nail[0], corner[1] - nail[1]);
    whip(nail, corner, Math.min(0.42 * long, 0.3 * k), n ? 2.4 : -2.4);
    whip(corner, nail, Math.min(0.5 * long, 0.34 * k), n ? -1.8 : 1.8);
  });
  solid(ctx, circ(nail[0], nail[1], 0.018 * k), { fill: mixc('#ffce78', '#1a1440', against), lit: '#fff6d8', litW: 0.012 * k, light: [-0.5, -0.8] });
  const shape = poly(outline);
  if (against < 1) dropOut(ctx, shape, 0.02 * k, 0.035 * k, '#050820', 0.5 * (1 - against));
  const flatOn = Math.abs(ca);
  fill(ctx, shape, flatOn > 0.03 ? '#ead5a4' : '#b99a66');
  const laid = (picture, n) => (flatOn > 0.999 ? bent(ctx, picture, (v) => ({ a: at(0, v), b: at(1, v) }), 215) : bent(ctx, picture, (u) => ({ a: at(u, 0), b: at(u, 1) }), n, { vertical: true }));
  clipTo(ctx, shape, () => {
    if (against < 1) {
      if (flatOn > 0.03) laid(prizePicture(back), 160);
      if (flatOn < 0.98) {
        ctx.save();
        ctx.globalAlpha *= 0.5 * (1 - flatOn);
        ctx.fillStyle = '#5a3f4e';
        ctx.fillRect(-200, -200, W + 400, H + 400);
        ctx.restore();
      }
      shade?.(at, k);
    }
    if (against > 0) {
      ctx.save();
      ctx.globalAlpha *= against;
      ctx.fillStyle = '#3c2236';
      ctx.fillRect(-200, -200, W + 400, H + 400);
      through?.(ctx);
      ctx.globalCompositeOperation = 'multiply';
      if (flatOn > 0.03) laid(seenThrough(), 60);
      ctx.restore();
    }
  });
  wire(ctx, shape, '#fffbe6', Math.max(1.2, lerp(0.003, 0.006, against) * k), lerp(0.7, 0.95, against));
  return { at, outline, k, back, nail };
}

// =====================================================================================================================
// THE LIBRARY OPENS (2.18): the wall of books parts in the middle, behind it stands the light of the code
// =====================================================================================================================
const BOOKPAD = 60;
/** The wall of books as the camera C sees it that stands still from now on. candle(y) = its last light; without it the books are cold and dark */
const bookWall = (C, candle) => memo(`2.18 books ${candle ? 'warm' : 'cold'}`, () => {
  const [pic, own] = canvas(W + 2 * BOOKPAD, H + 2 * BOOKPAD);
  own.translate(BOOKPAD, BOOKPAD);
  own.fillStyle = '#0d1140';
  own.fillRect(-BOOKPAD, -BOOKPAD, W + 2 * BOOKPAD, H + 2 * BOOKPAD);
  const floor = Math.floor(C.at[1] / TOWER.floor);
  const light = candle ?? (() => 0.36);
  tower(own, C, { light, under: candle ? (y) => 1.5 * candle(y) : () => 0.3, floors: [floor, floor + 4] });
  if (!candle) {
    own.globalCompositeOperation = 'color';
    own.fillStyle = '#2456b8';
    own.fillRect(-BOOKPAD, -BOOKPAD, W + 2 * BOOKPAD, H + 2 * BOOKPAD);
    // only next to the gate there is light on their backs
    own.globalCompositeOperation = 'multiply';
    own.fillStyle = grad(own, -BOOKPAD, 0, W + BOOKPAD, 0, '#11143a', [0.22, '#1b2358'], [0.4, '#4c5fae'], [0.5, '#93abea'], [0.6, '#4c5fae'], [0.78, '#1b2358'], [1, '#11143a']);
    own.fillRect(-BOOKPAD, -BOOKPAD, W + 2 * BOOKPAD, H + 2 * BOOKPAD);
  }
  return freeze(pic);
});
/** Where the edges of the gate stand at the height y of the screen, when it is 2 s px wide in the middle of the picture: the wall leans away from us */
const gateEdge = (C, s) => {
  const [low, high] = [C.p(ROPE.x, C.at[1], TOWER.r), C.p(ROPE.x, C.at[1] + 5, TOWER.r)];
  const slope = (high[2] - low[2]) / (high[1] - low[1]);
  const middle = low[2] + slope * (540 - low[1]);
  return { a: (s * (middle - slope * 540)) / middle, b: (s * slope) / middle, x: low[0] };
};
/** The opening as a shape */
export const gateShape = (C, s) => {
  const { a, b, x } = gateEdge(C, s);
  const at = (side, y) => [x + side * (a + b * y), y];
  return poly([at(-1, -400), at(1, -400), at(1, H + 400), at(-1, H + 400)]);
};
/** The two halves of the wall of books. s = half the width of the gate in px · warm 0…1 = the candle still burns · glows 0…1 = light comes through */
export function bookGate(ctx, C, { s, candle, warm = 0, glows = 0 }) {
  const { a, b, x } = gateEdge(C, s);
  for (const side of [-1, 1]) {
    const edge = (y, k = 1) => [x + side * k * (a + b * y), y];
    const far = side < 0 ? -900 : W + 900;
    ctx.save();
    ctx.beginPath();
    poly([edge(-400), edge(H + 400), [far, H + 400], [far, -400]])(ctx);
    ctx.clip();
    ctx.save();
    ctx.transform(1, 0, side * b, 1, side * a, 0);
    if (warm < 1) ctx.drawImage(bookWall(C), -BOOKPAD, -BOOKPAD);
    if (warm > 0) { ctx.globalAlpha *= warm; ctx.drawImage(bookWall(C, candle), -BOOKPAD, -BOOKPAD); }
    ctx.restore();
    if (glows > 0 && s > 2) {
      const [x0] = edge(540);
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha *= glows;
      ctx.fillStyle = grad(ctx, x0, 0, x0 + side * 420, 0, rgba('#58c2f4', 0.6), [0.2, rgba('#2f86cc', 0.3)], [0.55, rgba('#2468b4', 0.1)], [1, rgba('#2060b0', 0)]);
      ctx.fillRect(Math.min(x0 - 80, x0 + side * 420), -300, 500, H + 600);
    }
    ctx.restore();
    if (s < 2) continue;
    // the side of the shelf: half a metre thick, the light runs along it
    const inner = 0.93;
    const [f, g] = [edge(540), edge(540, inner)];
    fill(ctx, poly([edge(-400), edge(H + 400), edge(H + 400, inner), edge(-400, inner)]), grad(ctx, f[0], 0, g[0], 0, mixc('#141c52', '#1f5a9c', glows), [0.6, mixc('#1a2464', '#4db4e6', glows)], [1, mixc('#22307c', '#dcf8ff', glows)]));
    line(ctx, [edge(-400), edge(H + 400)], '#0a0e34', 3, { cap: 'butt', a: 0.7 });
    ctx.beginPath();
    for (let n = 0; n < 24; n++) {
      const y = C.p(ROPE.x, Math.floor(C.at[1]) - 1 + n * TOWER.row, TOWER.r)[1];
      if (y < -40 || y > H + 40) continue;
      ctx.moveTo(...edge(y));
      ctx.lineTo(...edge(y - 0.02 * s * (540 - y) / 540, inner));
    }
    ctx.strokeStyle = rgba('#0f1c58', 0.6);
    ctx.lineWidth = 7;
    ctx.stroke();
  }
}
/** Beams towards us out of a light with things before it: the picture is drawn over itself, each time twice as far. light(own) paints what shines, stands(own) what is in its way */
const HAZE = Array.from({ length: 6 }, () => canvas(DW / 2, DH / 2));
export function beams(ctx, light, stands, { x = 960, y = 470, a = 0.6, step = 0.022 } = {}) {
  if (a <= 0.01) return;
  const [, first] = HAZE[0];
  first.reset();
  first.save();
  first.scale(0.25, 0.25);
  light(first);
  first.globalCompositeOperation = 'destination-out';
  stands(first);
  first.restore();
  for (let i = 1; i < HAZE.length; i++) {
    const [last] = HAZE[i - 1];
    const [, own] = HAZE[i];
    const k = (1 + step) ** (2 ** (i - 1));
    own.reset();
    own.globalCompositeOperation = 'lighter';
    own.globalAlpha = 0.54;
    own.drawImage(last, 0, 0);
    own.globalAlpha = 0.46;
    own.drawImage(last, (x / 4) * (1 - k), (y / 4) * (1 - k), (DW / 2) * k, (DH / 2) * k);
  }
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha *= Math.min(1, a);
  ctx.drawImage(HAZE.at(-1)[0], 0, 0, W, H);
  ctx.restore();
}
/** Something that shines through paper: soft, and warm from the fibres */
const [THROUGHPIC, THROUGHCTX] = canvas(DW / 2, DH / 2);
export function throughPaper(ctx, light, a = 1) {
  THROUGHCTX.reset();
  THROUGHCTX.save();
  THROUGHCTX.scale(0.25, 0.25);
  light(THROUGHCTX);
  THROUGHCTX.restore();
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha *= a;
  ctx.drawImage(THROUGHPIC, 0, 0, W, H);
  ctx.restore();
}

// =====================================================================================================================
// THE WALL OF CODE, FLAT (2.18): bars of light without a single letter, as they are seen through the gate and through the paper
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
/** gold(x) 0…1 = how far the lines at this place are checked · room(x, y) 0…1 = how far they step back for type · skip(c, i) · a = strength · tones = [colour, colour when checked] of the three kinds of words */
export function linesInSpace(ctx, C, { gold = () => 0, room = null, a = 1, from = -40, to = 260, skip = null, high = LINES.top, tones = LINETONES } = {}) {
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
    ctx.fillStyle = mixc(tones[kind][0], tones[kind][1], g);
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
 * A number that stands in the wall as large as a house: inside its strokes every row of the wall is filled with words of its own.
 * → words = [[letter, from, to, row, dice], …] with from and to in metres from its left end, wide = its length, ends = where each letter ends
 */
export const inLines = (text, high) => memo(`2.19 ${text} ${high}`, () => {
  const STEP = 8;                                               // one row in pixels
  const rows = Math.round(high / LINES.row);
  const random = prng(1719);
  const [, probe] = canvas(8, 8);
  probe.font = '100px "Instrument Serif"';
  const size = (rows * STEP * 100) / probe.measureText('7').actualBoundingBoxAscent;
  const metre = STEP / LINES.row;
  const [words, ends] = [[], []];
  let left = 0;
  [...text].forEach((letter, n) => {
    const wide = textW(letter, { size });
    const [w, h] = [Math.ceil(wide + 0.2 * size), Math.ceil(1.25 * rows) * STEP];
    const [, own] = canvas(w, h);
    type(own, letter, 0.1 * size, rows * STEP, { size, col: '#ffffff' });
    const { data } = own.getImageData(0, 0, w, h);
    for (let row = -Math.floor(0.24 * rows); row < rows; row++) {
      const y = (rows - row) * STEP - STEP / 2;
      let from = -1;
      for (let i = 0; i <= w; i++) {
        const on = i < w && data[(y * w + i) * 4 + 3] > 127;
        if (on && from < 0) from = i;
        if (on || from < 0) continue;
        const [start, long] = [left + (from - 0.1 * size) / metre, (i - from) / metre];
        for (let at = 0; at < long - 0.02;) {
          let word = 0.24 + 0.52 * random();
          if (long - at - word < 0.26) word = long - at;
          words.push([n, start + at, start + at + word - (at + word < long - 0.01 ? 0.055 : 0), row, random()]);
          at += word;
        }
        from = -1;
      }
    }
    left += wide / metre;
    ends.push(left);
  });
  return { words, wide: left, ends, rows };
});
/** Draws it. (x, row) = its left lower corner: metres along the wall, row of the wall · lit(letter, height 0…1, dice) → [0…1 how far each word is written, 0…1 how far it has gone again] · bright(x) 0…1 = a gleam that runs over it · halo 0…1 = the light round its strokes */
export function numberInWall(ctx, C, text, high, { x = 0, row: foot = -3, lit, bright = () => 0, thick = 0.68, halo = 1 }) {
  const { words, rows } = inLines(text, high);
  const heap = [[], [], [], []];
  const round = [];
  const half = (LINES.row * thick) / 2;
  for (const [n, from, to, row, dice] of words) {
    const [on, gone] = lit(n, row / rows, dice);
    if (on <= 0 || gone >= 1) continue;
    const y = (LINES.foot - (foot - row) * 100 - 50) / LINES.unit;
    const [x0, x1] = [x + lerp(from, to, gone), x + lerp(from, to, on)];
    const p = [C.p(x0, y - half, 0), C.p(x1, y - half, 0), C.p(x1, y + half, 0), C.p(x0, y + half, 0)];
    if (p.some((one) => one[3] < C.closest) || p[1][0] < -30 || p[0][0] > W + 30 || Math.max(p[0][1], p[1][1]) < -30 || Math.min(p[2][1], p[3][1]) > H + 30) continue;
    heap[Math.min(3, Math.floor(dice * 2.4 + 2.2 * bright(x + from)))].push(p);
    if (halo > 0 && p[0][3] > 2) round.push([[0.46, 3.9 * LINES.row], [0.25, 2.1 * LINES.row], [0.08, 0.85 * LINES.row]].map(([far, more]) => {
      // eight corners are round enough for light
      const [q, r] = [far * 0.45, more * 0.45];
      return [[x0 - far, y - r], [x0 - q, y - more], [x1 + q, y - more], [x1 + far, y - r], [x1 + far, y + r], [x1 + q, y + more], [x0 - q, y + more], [x0 - far, y + r]].map(([a, b]) => C.p(a, b, 0));
    }));
  }
  if (halo > 0) for (const [i, a] of [[0, 0.1], [1, 0.15], [2, 0.32]]) {
    ctx.save();
    ctx.globalAlpha *= a * halo;
    ctx.fillStyle = ['#a84c1c', '#b8581c', '#d8741e'][i];
    ctx.beginPath();
    for (const both of round) poly(both[i])(ctx);
    ctx.fill();
    ctx.restore();
  }
  heap.forEach((all, i) => {
    if (!all.length) return;
    ctx.fillStyle = ['#ffb84a', '#ffd070', '#ffe6a4', '#fffbe2'][i];
    ctx.beginPath();
    for (const p of all) bar(ctx, p);
    ctx.fill();
  });
}

/**
 * The sheet after its fall: it lies on the ground, one end curls up in front of the light of the wall. [x, z] = its middle, turn = which way it points, in degrees.
 * The light comes from the wall behind it: what faces it is bright, what stands in its way glows through
 */
export function fallenSheet(ctx, C, [x, z], turn, t, { long = PRIZE.w * 0.86, wide = PRIZE.h * 0.86, a = 1 } = {}) {
  const [c, s] = [Math.cos(turn * RAD), Math.sin(turn * RAD)];
  const [N, flat] = [64, long * 0.46];
  const R = 0.4 * (1 + 0.05 * sway(t, 1.6, 0.9));                 // the draught at the foot of the wall moves it a little
  const up = [0, 0.5, 0.866];
  const strip = (u) => {
    const d = u * long;
    if (d <= flat) return [d, 0.012 + 0.05 * ((flat - d) / flat) ** 3, -0.16 * ((flat - d) / flat) ** 2];
    const bent = (d - flat) / R;
    return [flat + R * Math.sin(bent), 0.012 + R * (1 - Math.cos(bent)), bent];
  };
  const place = (u, v) => {
    const [forward, y] = strip(u);
    const [lx, lz] = [forward - long / 2, (v - 0.5) * wide];
    return [x + lx * c + lz * s, y, z - lx * s + lz * c];
  };
  const seen = [[0, 0], [1, 0], [0, 1], [1, 1], [0.5, 0], [0.5, 1]].map(([u, v]) => C.p(...place(u, v)));
  if (a <= 0 || seen.some((p) => p[3] < C.closest * 1.5) || seen.every((p) => p[0] < -40) || seen.every((p) => p[0] > W + 40) || seen.every((p) => p[1] > H + 60)) return;
  ctx.save();
  ctx.globalAlpha *= a;
  const us = Array.from({ length: N + 1 }, (_, i) => i / N);
  const shade = us.flatMap((u) => [0, 1].map((v) => { const [px, py, pz] = place(u, v); return C.p(px, 0, pz - (up[2] * py) / up[1]); }));
  fill(ctx, poly(hull(shade.map((p) => [p[0], p[1] + 3]))), rgba('#070a2c', 0.78));
  const strips = us.slice(0, -1).map((u, i) => {
    const [m, n] = [(u + us[i + 1]) / 2, strip((u + us[i + 1]) / 2)[2]];
    const normal = [-Math.sin(n) * c, Math.cos(n), Math.sin(n) * s];
    const falls = normal[0] * up[0] + normal[1] * up[1] + normal[2] * up[2];
    const top = C.sees(place(m, 0.5), normal);
    const v = top === falls > 0 ? 0.16 + 0.84 * Math.abs(falls) : 0.02 + 0.72 * Math.abs(falls) ** 1.5;   // lit by the wall, or only shining through
    return { corners: [place(u, 0), place(us[i + 1], 0), place(us[i + 1], 1), place(u, 1)].map((q) => C.p(...q)), v, far: C.p(...place(m, 0.5))[3] };
  }).sort((one, two) => two.far - one.far);
  const tone = (v) => (v < 0.3 ? mixc('#1a1648', '#6a3346', v / 0.3) : v < 0.66 ? mixc('#6a3346', '#d98a48', (v - 0.3) / 0.36) : mixc('#d98a48', '#ffeec0', (v - 0.66) / 0.34));
  for (const { corners, v } of strips) {
    const col = tone(v);
    fill(ctx, poly(corners), col);
    line(ctx, [corners[1], corners[2]], col, 1.2, { cap: 'butt' });
  }
  // its print shines through, like before
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  bent(ctx, seenThrough(), (u) => ({ a: C.p(...place(u, 0)), b: C.p(...place(u, 1)) }), 48, { vertical: true });
  ctx.restore();
  const edge = (points, col, w, alpha) => line(ctx, points.map((q) => C.p(...q)), col, w, { a: alpha });
  edge(us.map((u) => place(u, 1)), '#ffe6b0', 2.6, 0.9);
  edge([place(1, 0), place(1, 0.5), place(1, 1)], '#ffeec6', 3, 0.95);
  edge(us.map((u) => place(u, 0)), '#c98a68', 2, 0.6);
  // one of its cords still hangs on it
  const [px, , pz] = place(0.03, 0.94);
  edge(curveOpen([[px, pz], [px - 0.16, pz - 0.05], [px - 0.3, pz + 0.12], [px - 0.18, pz + 0.24], [px - 0.42, pz + 0.3]], 8).map(([u, v]) => [u, 0.012, v]), '#090b30', 3.2, 0.95);
  ctx.restore();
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
  // the edge runs evenly over the PICTURE: the first metres before the wall take as long as the hundreds behind the lens
  const reach = (u) => 1.2 * ((1 + wide / 1.2) ** u - 1);
  const band = (x0, x1, u) => C.face([[x0, 0, 0], [x1, 0, 0], [x1, 0, -reach(u)], [x0, 0, -reach(u)]]);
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
      if (far < 26) near.push([sunny, 1 - E.sio(seg(far, 9, 26))]);
    }
  }
  // the day is brightest at the foot of the wall and gets warmer away from it. Far off nothing is left of the grain
  const [p, q] = [[960, 560], [960, 1080]];
  for (const [points, close] of near) {
    if (close < 0.02) continue;
    clipTo(ctx, poly(points), () => {
      ctx.globalAlpha *= close;
      speck(ctx, p[0], p[1], q[0], q[1], '#fff3c8', 0.95, { soft: 0.3, grain: 0.65 });
      speck(ctx, q[0] + (q[0] - p[0]) * 0.3, q[1] + (q[1] - p[1]) * 0.3, p[0], p[1], '#c8743c', 0.5, { soft: 0.2, grain: 0.7 });
    });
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
    const [rises, sets] = [shown(n), nights(n)].map((v) => E.outC(seg(v, 0.38, 0.62)));
    const sun = rises > 0 ? C.face(arc(x + day / 2, r * rises, 0, TAU)) : [];
    if (sun.length > 2) {
      fill(ctx, poly(sun), '#fffbe2');
      if (k > 40) for (let i = 0; i < 12; i++) {
        const g = (i / 12) * TAU;
        const [a, b] = [1.28, lerp(1.28, 1.62, rises)].map((m) => C.p(x + day / 2 + r * rises * m * Math.cos(g), 0, z + r * rises * m * Math.sin(g)));
        if (a[3] > C.closest && b[3] > C.closest) line(ctx, [a, b], '#fffbe2', Math.max(1, r * 0.1 * k * 0.6), { a: 0.9 });
      }
    }
    if (sets <= 0 || night < 2 * r) continue;
    const middle = x + day + night / 2;
    const crescent = C.face([...arc(middle, r * sets, Math.PI * 0.35, Math.PI * 1.65), ...arc(middle + r * 0.42 * sets, r * 0.8 * sets, Math.PI * 1.6, Math.PI * 0.4)]);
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

/** One day as a band of light on the wall, painted once: strongest at the ground, its edges go out in grain. The band itself is the middle eight tenths */
const BEAM = { w: 900, h: 1500 };
const beamPicture = (tint) => memo(`2.21 beam ${tint}`, () => {
  const { w, h } = BEAM;
  const [pic, own] = canvas(w, h);
  own.fillStyle = grad(own, 0, h, 0, 0, tint, [0.2, mixc(tint, '#e0703c', 0.3)], [0.5, rgba(mixc(tint, '#a8406a', 0.62), 0.72)], [0.8, rgba('#6a2f7a', 0.3)], [1, rgba('#4a2a7a', 0)]);
  own.fillRect(0, 0, w, h);
  speck(own, w / 2, h, w / 2, h * 0.42, '#ffedb4', 0.8, { soft: 0.3, grain: 0.7 });
  const [edge, side] = canvas(w * 0.14, h);
  speck(side, 0, 0, w * 0.13, 0, '#000000', 1, { soft: 0.5, grain: 0.5 });
  side.fillStyle = grad(side, 0, 0, w * 0.1, 0, rgba('#000000', 1), [0.3, rgba('#000000', 0.6)], [1, rgba('#000000', 0)]);
  side.fillRect(0, 0, w, h);
  own.globalCompositeOperation = 'destination-out';
  own.drawImage(edge, 0, 0);
  own.translate(w, 0);
  own.scale(-1, 1);
  own.drawImage(edge, 0, 0);
  return freeze(pic);
});
/** x0 … x1 = where it lies on the wall, tint 0 = noon, 1 = low sun, a = strength */
export function dayBeam(ctx, C, { x0, x1, high = 7.5, a = 1, low = 0 }) {
  if (a <= 0) return;
  const wide = (x1 - x0) * 0.1;
  const [p, q, up] = [C.p(x0 - wide, 0, 0), C.p(x1 + wide, 0, 0), C.p(x0 - wide, high, 0)];
  if ([p, q, up].some((one) => one[3] < C.closest) || q[0] < -50 || p[0] > W + 50) return;
  ctx.save();
  ctx.transform((q[0] - p[0]) / BEAM.w, (q[1] - p[1]) / BEAM.w, (up[0] - p[0]) / -BEAM.h, (up[1] - p[1]) / -BEAM.h, up[0], up[1]);
  ctx.globalCompositeOperation = 'screen';
  for (const [tint, strength] of [['#ffc05a', 1 - low], ['#ff8a52', low]]) {
    if (strength <= 0.01) continue;
    ctx.save();
    ctx.globalAlpha *= a * strength;
    ctx.drawImage(beamPicture(tint), 0, 0);
    ctx.restore();
  }
  ctx.restore();
}
/** Half as wide as somebody in a coat stands on the ground, up to his knees: [half width, height] in parts of his height */
const LEGLINE = [[0.07, 0], [0.085, 0.06], [0.088, 0.24], [0.16, 0.27], [0.155, 0.4]];
const legWide = (h) => { let i = 1; while (i < LEGLINE.length - 1 && h > LEGLINE[i][1]) i++; const [[w0, h0], [w1, h1]] = [LEGLINE[i - 1], LEGLINE[i]]; return lerp(w0, w1, clamp((h - h0) / (h1 - h0))); };
/**
 * The shadow somebody throws over the ground and up on the wall z = 0. across = how far the light drifts to the side per metre, down = how far it falls ·
 * draw(ctx, x, y, high) paints the person himself: on the wall one sees who it is · n = which of the people (0 … 2)
 */
export function wallShadow(ctx, C, n, { x, z, tall, across = 0.3, down = 0.4, col = '#4a2050', a = 0.6 }, draw) {
  if (a <= 0) return;
  // over the ground: his feet and the hem of his coat, drawn long
  const high = Math.min(1, (-z * down) / tall);
  const steps = Array.from({ length: 9 }, (_, i) => (i / 8) * high);
  const side = (dir) => steps.map((h) => { const s = (h * tall) / down; return C.p(x + dir * legWide(h) * tall + across * s, 0, z + s); });
  const ground = [...side(1), ...side(-1).reverse()];
  if (ground.some((p) => p[3] < C.closest)) return;
  // up on the wall: he himself, cut off where the ground begins
  const X = x - across * z;
  const [px, py, k] = C.p(X, down * z, 0);
  const wall = C.face([[X - 1.6, 0, 0], [X + 1.6, 0, 0], [X + 1.6, 2.6, 0], [X - 1.6, 2.6, 0]]);
  ctx.save();
  ctx.globalAlpha *= a;
  fill(ctx, poly(ground), col);
  const size = tall * k;
  if (wall.length > 2) clipTo(ctx, poly(wall), () => shaded(ctx, n + 3, [px - 0.7 * size, py - 1.16 * size, 1.4 * size, 1.2 * size], 1, (own) => draw(own, px, py, size), col));
  ctx.restore();
}
/** Like inNight, but for up to four people in one picture, and sharp up to 900 px: draw(ctx), then darkened by dark 0…1 */
const SHADEDPX = 900;
export function shaded(ctx, n, [x, y, w, h], dark, draw, col = '#0b0d34') {
  if (dark <= 0.01) { draw(ctx); return; }
  const [picture, own] = memo(`s2 shaded ${n}`, () => canvas(SHADEDPX, SHADEDPX));
  const k = Math.min(1.5, (SHADEDPX - 8) / Math.max(w, h));
  own.reset();
  own.save();
  own.scale(k, k);
  own.translate(-x, -y);
  draw(own);
  own.restore();
  own.globalCompositeOperation = 'source-atop';
  own.globalAlpha = dark;
  own.fillStyle = col;
  own.fillRect(0, 0, SHADEDPX, SHADEDPX);
  ctx.drawImage(picture, 0, 0, w * k, h * k, x, y, w, h);
}

// =====================================================================================================================
// THE SLEEPING TOWN (2.22): roofs up to the horizon and one star behind them, so every shadow falls towards us.
// In metres: X right, Z away from us, y = 0 is the street. The star never moves, so all shadows on all roofs are worked out once
// =====================================================================================================================
export const TOWN = {
  star: [-20, 118, 640],
  casts: [-20, 110, 640],                                       // the shadows are thrown from a little lower than the star is seen: they reach further
  hall: { x0: -9.5, x1: 5.6, z0: 9, z1: 43, y: 18.8 },          // the flat roof you stand on: the stage for the long shadows
  you: { x: -5.6, y: 18.8, z: 28, h: 2.35 },
};
/** Streets that run towards the star: where they pass at your height, half width, where they come out from behind the houses. The first one ends at your feet */
const STREETS = [[TOWN.you.x - 13, 4.6, 60], [-46, 1.6], [31, 1.6], [-104, 1.6]];
const streetAt = (street, z) => street + ((TOWN.star[0] - street) * (z - TOWN.you.z)) / (TOWN.star[2] - TOWN.you.z);
const TOWNNEAR = 150;                                           // up to here every roof carries its own shadows, behind it a whole row is painted at once

// ---------- points and edges of a body: what throws a shadow ----------
const ring4 = (n) => Array.from({ length: n }, (_, i) => [i, (i + 1) % n]);
const prism = (a, b) => ({ points: [...a, ...b], edges: [...ring4(a.length), ...ring4(a.length).map(([i, j]) => [i + a.length, j + a.length]), ...a.map((_, i) => [i, i + a.length])] });
function houseBody({ x0, x1, z0, z1, wall, roof, kind }) {
  const [m, top, mz] = [(x0 + x1) / 2, wall + roof, (z0 + z1) / 2];
  const ends = (outline) => prism(outline.map(([x, y]) => [x, y, z0]), outline.map(([x, y]) => [x, y, z1]));
  if (kind === 'eaves') return prism(...[x0, x1].map((x) => [[x, 0, z0], [x, wall, z0], [x, top, mz], [x, wall, z1], [x, 0, z1]]));
  if (kind === 'flat') return ends([[x0, 0], [x1, 0], [x1, wall], [x0, wall]]);
  if (kind === 'spire') {
    const { points, edges } = ends([[x0, 0], [x1, 0], [x1, wall], [x0, wall]]);
    return { points: [...points, [m, top, mz]], edges: [...edges, [2, 8], [3, 8], [6, 8], [7, 8]] };
  }
  return ends([[x0, 0], [x1, 0], [x1, wall], [m, top], [x0, wall]]);
}
const roofAt = ({ x0, x1, z0, z1, wall, roof, kind }, x, z) => {
  const off = kind === 'eaves' ? (2 * (z - z0)) / (z1 - z0) - 1 : (2 * (x - x0)) / (x1 - x0) - 1;
  return kind === 'flat' ? wall : wall + roof * (1 - Math.abs(off));
};
function chimneyBody([x, z, w, high], y) {
  const [x0, x1, z0, z1, y0, y1] = [x - w / 2, x + w / 2, z - w * 0.38, z + w * 0.38, y - 1.4, y + high];
  const outline = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  return { box: { x0, x1, y0, y1, z0, z1 }, ...prism(outline.map(([a, b]) => [a, b, z0]), outline.map(([a, b]) => [a, b, z1])) };
}
/** Convex outline round points in a plane */
const hullOf = (points) => {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list) => {
    const out = [];
    for (const q of list) {
      while (out.length > 1 && (out.at(-1)[0] - out.at(-2)[0]) * (q[1] - out.at(-2)[1]) - (out.at(-1)[1] - out.at(-2)[1]) * (q[0] - out.at(-2)[0]) <= 0) out.pop();
      out.push(q);
    }
    out.pop();
    return out;
  };
  return [...half(p), ...half(p.reverse())];
};
/** What two convex outlines have in common, both turning to the left */
const common = (shape, frame) => frame.reduce((left, a, i) => {
  const b = frame[(i + 1) % frame.length];
  const side = (p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
  return left.flatMap((p, n) => {
    const q = left[(n + 1) % left.length];
    const [one, two] = [side(p), side(q)];
    const u = one / (one - two);
    return [...(one >= 0 ? [p] : []), ...((one >= 0) !== (two >= 0) ? [[lerp(p[0], q[0], u), lerp(p[1], q[1], u)]] : [])];
  });
}, shape);
const crossed = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const less = (a, b) => a.map((v, i) => v - b[i]);
const times = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unitOf = (a) => { const long = Math.hypot(...a) || 1; return a.map((v) => v / long); };
/** A roof surface with its own axes u, v, the side n that looks up, and how much of the star it catches */
function surface(corners) {
  const o = corners[0];
  const u = unitOf(less(corners[1], o));
  let n = unitOf(crossed(u, less(corners[2], o)));
  if (n[1] < 0) n = n.map((v) => -v);
  const v = crossed(n, u);
  const flat = (p) => [times(less(p, o), u), times(less(p, o), v)];
  const space = ([a, b]) => o.map((value, i) => value + a * u[i] + b * v[i]);
  const middle = corners.reduce((sum, p) => sum.map((value, i) => value + p[i] / corners.length), [0, 0, 0]);
  const way = unitOf(less(TOWN.casts, middle));
  const light = clamp((n[0] * way[0] * 2.6 + n[1] * way[1] * 1.15 + n[2] * way[2]) * 2.9);
  return { corners, o, n, space, light, frame: hullOf(corners.map(flat)), flat, above: (p) => times(less(p, o), n) };
}
/** The shadow that a body throws on a surface, cut to that surface */
function shadowOn(body, plane) {
  const S = TOWN.casts;
  const heights = body.points.map(plane.above);
  const lamp = plane.above(S);
  const thrown = [];
  const cast = (p) => {
    const far = lamp / (lamp - Math.min(plane.above(p), lamp * 0.98));
    thrown.push(plane.flat(p.map((value, i) => S[i] + (value - S[i]) * far)));
  };
  body.points.forEach((p, i) => { if (heights[i] >= 0) cast(p); });
  for (const [i, j] of body.edges) if ((heights[i] >= 0) !== (heights[j] >= 0)) cast(body.points[i].map((value, axis) => lerp(value, body.points[j][axis], heights[i] / (heights[i] - heights[j]))));
  if (thrown.length < 3) return null;
  const left = common(hullOf(thrown), plane.frame);
  return left.length > 2 ? left.map(plane.space) : null;
}

// ---------- the houses. kind: gable = the ridge runs away from us · eaves = it runs across · steps = a gable with steps · flat · spire ----------
let TOWNROWS = null;
/** All houses in rows, from the horizon to our feet. chimneys: [x, z, width, height] */
function townRows() {
  if (TOWNROWS) return TOWNROWS;
  const r = prng(2226);
  const near = [];
  const far = [];
  const put = (list, h) => { list.push({ chimneys: [], tone: r(), ...h }); };
  // chosen: what stands round you
  const { x0, x1, z0, z1, y } = TOWN.hall;
  for (const h of [
    { x0: -27, x1: -10.6, z0: 14.5, z1: 33, wall: 14.6, roof: 11, kind: 'gable', cols: 4, chimneys: [[-16.4, 29.4, 1.4, 3.6]] },
    { x0: 6.8, x1: 19.5, z0: 24.5, z1: 41, wall: 15.4, roof: 9, kind: 'gable', cols: 3, chimneys: [[9.6, 33, 1.3, 3.2]] },
    { x0, x1, z0, z1, wall: y, roof: 0, kind: 'flat', chimneys: [[2.9, 31, 1.35, 3.4]] },
    { x0: -34, x1: -22.6, z0: 38, z1: 52, wall: 14, roof: 8.4, kind: 'gable', chimneys: [[-26, 46, 1.2, 3]] },
    { x0: -22, x1: -11.6, z0: 40, z1: 55, wall: 15.2, roof: 7.6, kind: 'steps', chimneys: [[-19.6, 48, 1.1, 2.8]] },
    { x0: -1.2, x1: 7.6, z0: 49, z1: 64, wall: 14.2, roof: 8.2, kind: 'gable', chimneys: [[1, 57, 1.1, 2.8]] },
    { x0: 8.2, x1: 24, z0: 47, z1: 58, wall: 14.4, roof: 7, kind: 'eaves', chimneys: [[13, 52, 1.2, 2.6], [21, 52, 1.2, 2.6]] },
    { x0: 24.6, x1: 36, z0: 46, z1: 60, wall: 14, roof: 8, kind: 'gable' },
    { x0: 22.5, x1: 35, z0: 29, z1: 44, wall: 13.6, roof: 8.6, kind: 'gable', chimneys: [[25.4, 37, 1.2, 2.8]] },
    { x0: -47, x1: -35, z0: 40, z1: 54, wall: 13, roof: 8.6, kind: 'gable' },
  ]) put(near, h);
  // thrown: row after row to the horizon, the far ones wider, so that they stay a pattern of roofs and do not become dust
  let z = 68;
  while (z < 1150) {
    const grow = Math.max(1, z / 330);
    const row = [];
    let x = -1.52 * z - 30 + 9 * r();
    while (x < 0.98 * z + 30) {
      const wide = (8.4 + 5.6 * r()) * grow;
      const street = z < 520 && STREETS.some(([at, half]) => Math.abs(x + wide / 2 - streetAt(at, z + 6)) < wide / 2 + half);
      if (!street) {
        const k = r();
        const h = { x0: x, x1: x + wide - 0.3, z0: z + 2.4 * r(), wall: 9.4 + 4.6 * r(), roof: (0.58 + 0.24 * r()) * Math.min(12, wide), kind: k < 0.6 ? 'gable' : k < 0.86 ? 'eaves' : 'steps' };
        h.z1 = h.z0 + 11 + 4 * r();
        if (r() < 0.8) h.chimneys = [[lerp(h.x0, h.x1, 0.22 + 0.16 * r()), lerp(h.z0, h.z1, 0.3 + 0.4 * r()), 1.1 * grow ** 0.6, 2.2 + 1.4 * r()]];
        put(z < TOWNNEAR ? near : row, h);
      }
      x += wide;
    }
    if (row.length) far.push({ z, houses: row });
    z += Math.max(16.5, z * 0.075);
  }
  // towers: the only things that reach over the horizon
  for (const [x, zz, wide, wall, roof] of [[-62, 118, 7, 27, 21], [58, 210, 9, 31, 27], [-150, 330, 12, 33, 30], [150, 420, 13, 36, 33], [-30, 520, 12, 30, 26]]) {
    const h = { x0: x - wide / 2, x1: x + wide / 2, z0: zz, z1: zz + wide, wall, roof, kind: 'spire' };
    if (zz < TOWNNEAR) put(near, h);
    else { far.push({ z: zz, houses: [] }); put(far.at(-1).houses, h); }
  }
  const all = [...near, ...far.flatMap(({ houses }) => houses)];
  for (const h of all) h.pots = h.chimneys.map((c) => chimneyBody(c, roofAt(h, c[0], c[1])));
  for (const h of near) h.body = houseBody(h);
  for (const h of near) {
    const [m, top] = [(h.x0 + h.x1) / 2, h.wall + h.roof];
    const slopes = h.kind === 'flat' ? [[[h.x0, top, h.z0], [h.x1, top, h.z0], [h.x1, top, h.z1], [h.x0, top, h.z1]]]
      : h.kind === 'gable' || h.kind === 'steps' ? [[h.x0 - 0.35, -1], [h.x1 + 0.35, 1]].map(([edge]) => [[edge, h.wall - 0.35, h.z0 - 0.4], [edge, h.wall - 0.35, h.z1], [m, top, h.z1], [m, top, h.z0 - 0.4]]) : [];
    const others = near.filter((q) => q !== h && q.z0 > h.z0 - 2 && q.z0 - h.z1 < 62 && q.x0 < h.x1 + 14 && q.x1 > h.x0 - 14 && q.wall + q.roof > h.wall);
    const bodies = [...others.map(({ body }) => body), ...others.flatMap(({ pots }) => pots), ...h.pots];
    h.slopes = slopes.map((corners) => {
      const plane = surface(corners);
      return { ...plane, shadows: bodies.map((body) => shadowOn(body, plane)).filter(Boolean) };
    });
  }
  TOWNROWS = { near: near.sort((a, b) => b.z0 - a.z0), far: far.sort((a, b) => b.z - a.z) };
  return TOWNROWS;
}

// ---------- colours: night, and what the star makes of it: cold gold ----------
const STARGOLD = [[0, '#080b2a'], [0.14, '#151a45'], [0.28, '#3b3c5c'], [0.44, '#8f7f63'], [0.6, '#d6b66e'], [0.78, '#f7e4a8'], [1, '#fffbea']];
const starGold = (v) => {
  let k = 1;
  while (k < STARGOLD.length - 1 && v > STARGOLD[k][0]) k++;
  const [[v0, from], [v1, to]] = [STARGOLD[k - 1], STARGOLD[k]];
  return mixc(from, to, clamp((v - v0) / (v1 - v0)));
};
/** To the sides the light gets weaker: the brightest roofs lie below the star */
const aside = (x, z) => 1 - 0.42 * clamp((Math.abs(x / Math.max(z, 1) - TOWN.star[0] / TOWN.star[2]) - 0.35) / 0.8);
const stepsOf = ({ x0, x1, z0, wall, roof }) => {
  const [n, half, middle] = [4, (x1 - x0) / 2 - 0.7, x0 + x1];
  const up = Array.from({ length: n }, (_, i) => [[x1 - (i / n) * half, wall + ((i + 1) / n) * (roof + 0.6)], [x1 - ((i + 1) / n) * half, wall + ((i + 1) / n) * (roof + 0.6)]]).flat();
  return [[x1, wall], ...up, ...up.map(([x, y]) => [middle - x, y]).reverse(), [x0, wall]].map(([x, y]) => [x, y, z0]);
};
const cutFront = (corners, z) => corners.flatMap((a, i) => {
  const b = corners[(i + 1) % corners.length];
  const u = (z - a[2]) / (b[2] - a[2]);
  return [...(a[2] >= z ? [a] : []), ...((a[2] >= z) !== (b[2] >= z) ? [a.map((v, j) => lerp(v, b[j], u))] : [])];
});

/**
 * The writing in the light: the same lines of code as on the wall (2.19). They lie across a roof and run on towards us with the light.
 * place(u, z) → a corner in space or on the screen, u = 0 … 1 from the left edge of the roof to its right one · wide = metres across · column = which part of the code
 * front = how far the writing has come (everything further away is written), run = metres it has run · add(corners) takes one word
 */
function writingOn(place, { wide, z0, z1, column, pitch = 1.2, thick = 0.42 }, { front, run }, add) {
  const unit = wide / 1560;
  const last = Math.floor((z1 + run) / pitch);
  for (let n = Math.ceil((Math.max(z0, front) - thick / 2 + run) / pitch); n <= last; n++) {
    const z = n * pitch - run;
    const words = LINE(column, -n);
    if (!words) continue;
    const written = 120 + 1500 * clamp((z - front) / (3 + 0.2 * z));   // every line is written from left to right as the light brings it
    const [a, b] = [Math.max(z0, z - thick / 2), Math.min(z1, z + thick / 2)];
    if (b <= a) continue;
    for (const [x, long] of words) {
      const [from, to] = [x * unit / wide, Math.min(x + long, written, 1500) * unit / wide];
      if (to > from) add([place(from, a), place(to, a), place(to, b), place(from, b)]);
    }
  }
}

/**
 * The town. front = how near the light has come, in metres before the lens: everything further away stands in it (0 = all, 2000 = still night) ·
 * spark = [x, y, z, strength]: the golden line that flies over the roofs and lights the ridges below it ·
 * writing = { front, run }: up to where there is writing in the light, and how many metres it has run on
 */
export function town(ctx, C, { front = 0, t = 0, spark = null, writing = null } = {}) {
  const { near, far } = townRows();
  const at = ([x, y, z]) => C.p(x, y, z);
  const { closest } = C;
  const lits = (z) => clamp((z + 8 - front) / 6 + 0.5);
  const crest = (z) => (front > 7 && front < 1200 ? Math.exp(-(((z - front) / (5 + 0.22 * front)) ** 2)) : 0);   // where the light arrives it is brightest
  const wrote = (z) => (writing ? clamp((z - writing.front) / (4 + 0.2 * z)) : 0);
  const seen = (p) => p.some((q) => q[1] < H + 60) && p.some((q) => q[1] > -60) && p.some((q) => q[0] > -60) && p.some((q) => q[0] < W + 60);   // when the lens runs into the star, the roofs leave the picture
  /** Many outlines in one go */
  const path = () => {
    const shapes = [];
    return {
      add: (corners) => { const p = C.face(corners); if (p.length > 2 && seen(p)) shapes.push(p); },
      put: (p) => { shapes.push(p); },
      fill: (col, a = 1) => {
        if (!shapes.length || a <= 0) return;
        ctx.save();
        ctx.globalAlpha *= a;
        ctx.fillStyle = col;
        ctx.beginPath();
        for (const p of shapes) { p.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); }
        ctx.fill();
        ctx.restore();
      },
    };
  };
  const strokes = () => {
    const lines = [];
    return {
      add: (points) => { const p = points.map(at); if (p.every((q) => q[3] > closest) && seen(p)) lines.push(p); },
      stroke: (col, w, a = 1) => {
        if (!lines.length || a <= 0) return;
        ctx.save();
        ctx.globalAlpha *= a;
        ctx.strokeStyle = col;
        ctx.lineWidth = w;
        ctx.lineJoin = 'miter';
        ctx.beginPath();
        for (const p of lines) p.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
        ctx.stroke();
        ctx.restore();
      },
    };
  };
  // asleep: a blue night in which one can make out every roof. As soon as the star lights a roof, everything round it turns darker
  const night = (z) => {
    const [light, air] = [lits(z), clamp((z - 60) / 900) ** 0.7];
    return {
      light, air,
      wall: mixc(mixc('#060929', '#10174f', clamp(air * 1.6)), mixc(mixc('#04061c', '#0a0e33', clamp(air * 1.6)), '#3a2f52', air * 0.55), light),
      slope: mixc(mixc('#0f1852', '#192468', clamp(air * 2)), mixc(mixc('#080b28', '#0f1446', clamp(air * 2)), '#5b4560', air * 0.5), light),
      cast: mixc(mixc('#080b28', '#0f1446', clamp(air * 2)), '#5b4560', air * 0.5 * light),
      rim: mixc('#5a72cc', '#fff3cc', light),
      edge: lerp(0.6, 1 - 0.35 * air, light),
    };
  };
  const sparkOn = (h) => (spark ? spark[3] * Math.exp(-((Math.hypot((h.x0 + h.x1) / 2 - spark[0], h.z0 - spark[2]) / (24 + 0.1 * h.z0)) ** 2)) : 0);

  // ---------- the ground between the houses is black. Only a street that runs towards the star shines ----------
  for (const [street, half, first = 110] of STREETS) {
    const from = Math.max(first, front);
    if (from >= 900) continue;
    const s = C.face([[streetAt(street, from) - half, 0, from], [streetAt(street, from) + half, 0, from], [streetAt(street, 900) + half * 1.5, 0, 900], [streetAt(street, 900) - half * 1.5, 0, 900]]);
    if (s.length > 2) fill(ctx, poly(s), grad(ctx, 0, C.p(0, 0, 900)[1], 0, C.p(0, 0, 130)[1], '#fff3c8', '#f0d592'));
  }

  // ---------- behind 150 m: one row is a few big paths ----------
  for (const { z, houses } of far) {
    const { light, air, wall, slope, rim, edge } = night(z);
    const k = C.p(0, 12, z)[2];
    const [walls, dark, pots, tops, rims] = [path(), path(), path(), path(), strokes()];
    const bright = Array.from({ length: 5 }, path);
    const gold = [];
    const [page, glows, words] = [wrote(z), crest(z), path()];
    for (const h of houses) {
      const { x0, x1, z0, z1, wall: eaves, roof, kind } = h;
      const [m, top, mz, foot] = [(x0 + x1) / 2, eaves + roof, (z0 + z1) / 2, eaves - 9];   // further down the next row hides it
      const [left, right] = [C.p(x0, eaves, z0), C.p(x1, eaves, z0)];
      if (right[3] < closest || right[0] < -60 || left[0] > W + 60) continue;
      if (kind === 'gable' || kind === 'steps') {
        const toStar = m > TOWN.star[0] * 0.5 ? -1 : 1;          // this side of the roof looks at the star
        for (const side of [-1, 1]) {
          const x = side < 0 ? x0 : x1;
          if ((C.at[0] - m) * side <= -(C.at[1] - top) * 1.4) continue;
          const plane = [[x, eaves, z0], [m, top, z0], [m, top, z1], [x, eaves, z1]];
          if (side === toStar && light > 0) {
            bright[Math.min(4, Math.floor(5 * clamp((0.34 + 0.62 * h.tone) * aside(m, z))))].add(plane);
            if (page > 0 && z < 470) {
              const [a, b, c, d] = (side < 0 ? plane : [plane[1], plane[0], plane[3], plane[2]]).map(at);
              const on = (u, zz) => { const v = (zz - z0) / (z1 - z0); return [0, 1].map((i) => lerp(lerp(a[i], b[i], u), lerp(d[i], c[i], u), v)); };
              const pitch = Math.max(1.5, z / 78);
              writingOn(on, { wide: Math.hypot(m - x, roof), z0, z1, column: Math.round(7 * m + z), pitch, thick: 0.42 * pitch }, writing, words.put);
            }
          } else dark.add(plane);
        }
        rims.add(kind === 'steps' ? stepsOf(h) : [[x0, eaves, z0], [m, top, z0], [x1, eaves, z0]]);
        walls.add(kind === 'steps' ? [[x0, foot, z0], [x1, foot, z0], ...stepsOf(h)] : [[x0, foot, z0], [x1, foot, z0], [x1, eaves, z0], [m, top, z0], [x0, eaves, z0]]);
      } else if (kind === 'eaves') {
        dark.add([[x0, eaves, z0], [x1, eaves, z0], [x1, top, mz], [x0, top, mz]]);
        rims.add([[x0, top, mz], [x1, top, mz]]);
        walls.add([[x0, foot, z0], [x1, foot, z0], [x1, eaves, z0], [x0, eaves, z0]]);
      } else {
        walls.add([[x0, 0, z0], [x1, 0, z0], [x1, eaves, z0], [x1 + 0.5, eaves, z0], [m, top, mz], [x0 - 0.5, eaves, z0], [x0, eaves, z0]]);
        rims.add([[x0 - 0.5, eaves, z0], [m, top, mz], [x1 + 0.5, eaves, z0]]);
        rims.add([[m, top, mz], [m, top + 3.4, mz]]);
      }
      if (k > 2.2) for (const { box } of h.pots) {
        pots.add([[box.x0, box.y0, box.z0], [box.x1, box.y0, box.z0], [box.x1, box.y1, box.z0], [box.x0, box.y1, box.z0]]);
        tops.add([[box.x0, box.y1, box.z0], [box.x1, box.y1, box.z0], [box.x1, box.y1, box.z1], [box.x0, box.y1, box.z1]]);
        rims.add([[box.x0, box.y1, box.z0], [box.x1, box.y1, box.z0]]);
      }
      const warm = sparkOn(h);
      if (warm > 0.04) gold.push([kind === 'eaves' ? [[x0, top, mz], [x1, top, mz]] : [[x0, eaves, z0], [m, top, z0], [x1, eaves, z0]], warm]);
    }
    dark.fill(slope);
    bright.forEach((one, i) => { if (light < 1) one.fill(slope); one.fill(mixc(starGold((0.42 + 0.13 * i) * (1 - (z < 470 ? 0.4 : 0.2) * page) + 0.3 * glows), '#c39a86', air * 0.45), light); });
    words.fill('#fff3c6', 0.95 * light * (1 - 0.35 * air));
    tops.fill(mixc('#12184a', '#ffeebc', light));
    pots.fill(wall);
    walls.fill(wall);
    rims.stroke(rim, Math.max(0.7, 0.2 * k), edge);
    for (const [points, warm] of gold) line(ctx, points.map(at), '#ffc860', Math.max(1, 0.24 * k), { a: Math.min(1, warm) });
  }

  // ---------- from 150 m on every house for itself ----------
  for (const h of near) {
    const { x0, x1, z0, z1, wall: eaves, roof, kind } = h;
    if (z1 < C.at[2] + closest) continue;
    const [m, top, mz] = [(x0 + x1) / 2, eaves + roof, (z0 + z1) / 2];
    const zz = Math.max(z0, C.at[2] + 1);
    const [left, right, k] = [C.p(x0, eaves, zz)[0], C.p(x1, eaves, zz)[0], C.p(m, eaves, zz)[2]];
    if (right < -420 || left > W + 420) continue;
    const { light, air, wall, slope, cast: shade, rim, edge } = night(z0);
    const face = (corners, col) => { const p = C.face(corners); if (p.length < 3 || !seen(p)) return []; fill(ctx, poly(p), col); return p; };
    const lane = (points, col, w, a = 1) => { const p = points.map(at); if (a > 0 && p.every((q) => q[3] > closest) && seen(p)) line(ctx, p, col, w, { a, cap: 'butt' }); };
    if (kind !== 'flat') {
      const turned = mixc(wall, '#1a1a4a', 0.2 + 0.15 * light);
      if (C.at[0] < x0) face([[x0, 0, z0], [x0, eaves, z0], [x0, eaves, z1], [x0, 0, z1]], turned);
      if (C.at[0] > x1) face([[x1, 0, z0], [x1, eaves, z0], [x1, eaves, z1], [x1, 0, z1]], turned);
    }
    // ---------- its roof ----------
    if (kind === 'eaves') face([[x0 - 0.3, eaves - 0.3, z0 - 0.4], [x1 + 0.3, eaves - 0.3, z0 - 0.4], [x1, top, mz], [x0, top, mz]], slope);
    for (const plane of h.slopes) {
      if (plane.above(C.at) <= 0) continue;
      const { corners } = plane;
      const whole = face(corners, slope);
      if (whole.length > 2 && light < 1) {
        // asleep: the ridge catches a little of the sky, so that every roof has a form
        const [a, b] = kind === 'flat' ? [C.p(m, eaves, z1), C.p(m, eaves, Math.max(z0, C.at[2] + 6))] : [at(corners[2]), at(corners[1])];
        fill(ctx, poly(whole), grad(ctx, a[0], a[1], b[0], b[1], rgba('#3247a4', 0.6 * (1 - light)), [0.5, rgba('#22328a', 0.32 * (1 - light))], [1, rgba('#141f64', 0)]));
      }
      if (kind === 'flat' && light < 1) lane([[x0, eaves, Math.max(z0, C.at[2] + 1.5)], [x0, eaves, z1], [x1, eaves, z1], [x1, eaves, Math.max(z0, C.at[2] + 1.5)]], mixc('#222b62', '#fff3cc', light), 0.06 * k, 0.6);
      if (front >= z1 || whole.length < 3) continue;
      const open = C.face(front > z0 ? cutFront(corners, front) : corners);
      if (open.length < 3) continue;
      const flat = kind === 'flat';
      const page = wrote((z0 + z1) / 2);
      const full = plane.light * aside(m, z0 + 40);
      const v = full * (1 - 0.46 * page) + 0.25 * crest((z0 + z1) / 2);
      const words = path();
      if (flat) flatRoof(ctx, C, h, open, front, writing);
      else {
        const [a, b] = [at(corners[2]), at(corners[1])];
        fill(ctx, poly(open), grad(ctx, a[0], a[1], b[0], b[1], starGold(clamp(v * 1.2)), [0.4, starGold(v * 0.7)], [1, starGold(v * 0.34)]));
        if (k > 17) clipTo(ctx, poly(open), () => speck(ctx, a[0], a[1], b[0], b[1], starGold(Math.round(16 * clamp(v * 1.5 + 0.12)) / 16), 0.75));
        // rows of tiles
        if (k > 12) {
          const n = Math.round(Math.hypot(x1 - x0, 2 * roof) / 1.8);
          const rows = strokes();
          for (let i = 1; i < n; i++) rows.add([0, 1].map((end) => corners[end].map((value, axis) => lerp(value, corners[3 - end][axis], i / n))));
          rows.stroke('#23204c', Math.max(0.8, 0.055 * k), 0.32 * (1 - page));
        }
        // the writing: every line runs from the left edge of the roof to its right one, the text goes on from roof to roof
        if (page > 0) {
          const [left, right] = corners[0][0] < corners[3][0] ? [corners[0], corners[3]] : [corners[3], corners[0]];
          const place = (u, z) => [lerp(left[0], right[0], u), lerp(left[1], right[1], u), z];
          writingOn(place, { wide: Math.hypot(right[0] - left[0], right[1] - left[1]), z0: Math.max(z0, C.at[2] + closest + 0.5), z1, column: Math.round(7 * m + z0) }, writing, words.add);
          words.fill(starGold(clamp(full * 1.5 + 0.3)), 0.96);
        }
      }
      const cast = path();
      for (const one of plane.shadows) cast.add(front > z0 ? cutFront(one, front) : one);
      cast.fill(shade);
      if (flat) clipTo(ctx, poly(open), () => yourShadow(ctx, C, shade, t));
    }
    // ---------- chimneys ----------
    for (const { box } of h.pots) {
      const { y0, y1 } = box;
      const [a0, a1, c0, c1] = [box.x0, box.x1, box.z0, box.z1];
      const own = lits(c0 - 8);
      if (C.at[1] > y1) face([[a0, y1, c0], [a1, y1, c0], [a1, y1, c1], [a0, y1, c1]], mixc('#12184a', '#ffeebc', own));
      if (C.at[0] < a0) face([[a0, y0, c0], [a0, y1, c0], [a0, y1, c1], [a0, y0, c1]], mixc(wall, '#c4965c', 0.7 * own));
      if (C.at[0] > a1) face([[a1, y0, c0], [a1, y1, c0], [a1, y1, c1], [a1, y0, c1]], mixc(wall, '#c4965c', 0.5 * own));
      face([[a0, y0, c0], [a1, y0, c0], [a1, y1, c0], [a0, y1, c0]], wall);
      lane([[a0, y0 + 1, c0], [a0, y1, c0], [a1, y1, c0], [a1, y0 + 1.4, c0]], mixc('#222b62', '#fff3cc', own), Math.max(0.8, 0.085 * k), 0.3 + 0.7 * own);
    }
    // ---------- its front looks at us and lies in the dark ----------
    const outline = kind === 'steps' ? stepsOf(h) : kind === 'spire' ? [[x1, eaves, z0], [x1 + 0.5, eaves, z0], [m, top, mz], [x0 - 0.5, eaves, z0], [x0, eaves, z0]]
      : kind === 'gable' ? [[x1, eaves, z0], [m, top, z0], [x0, eaves, z0]] : [[x1, eaves, z0], [x0, eaves, z0]];
    if (z0 > C.at[2] + 0.5) face([[x0, 0, z0], [x1, 0, z0], ...outline], wall);
    if (k > 8) townPanes(ctx, C, h, k, light);
    const w = Math.max(0.7, 0.13 * k);
    const eave = [[x0 - 0.35, eaves - 0.35, z0 - 0.4], [m, top, z0 - 0.4], [x1 + 0.35, eaves - 0.35, z0 - 0.4]];
    const ridge = kind === 'eaves' ? [[[x0, top, mz], [x1, top, mz]]] : kind === 'steps' ? [outline] : kind === 'spire' ? [[[x0 - 0.5, eaves, z0], [m, top, mz], [x1 + 0.5, eaves, z0]], [[m, top, mz], [m, top + 3.4, mz]]] : kind === 'gable' ? [eave, [[m, top, z0], [m, top, z1]]] : [];
    for (const one of ridge) lane(one, rim, w, edge);
    const warm = sparkOn(h);
    if (warm > 0.04) for (const one of ridge) lane(one, '#ffc860', w * 1.2, Math.min(1, warm));
  }
}
/** Windows behind which everybody sleeps: black glass, a frame one can just make out. The star stands behind the houses, so nothing of it falls on them */
function townPanes(ctx, C, h, k, light) {
  const { x0, x1, z0, wall, roof, kind } = h;
  if (kind === 'flat' || kind === 'spire') return;
  const wide = x1 - x0;
  const cols = h.cols ?? Math.max(2, Math.round(wide / 3.6));
  const [frame, glass, sill] = [mixc('#0e1238', '#2c2f68', light), mixc('#02030f', '#060720', light), mixc('#12173f', '#3a3c78', light)];
  const t = Math.max(0.8, 0.09 * k);
  const one = (x, y, w, high) => {
    const q = [[x - w / 2, y], [x + w / 2, y], [x + w / 2, y + high], [x - w / 2, y + high]].map(([a, b]) => C.p(a, b, z0 - 0.05));
    if (q.some((p) => p[3] < C.closest) || q.every((p) => p[0] < -40 || p[0] > W + 40 || p[1] > H + 40)) return;
    fill(ctx, poly(q), glass);
    const between = (a, b, u = 0.5) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
    line(ctx, q, frame, t, { close: true, cap: 'butt' });
    if (k > 16) {
      line(ctx, [between(q[0], q[1]), between(q[3], q[2])], frame, t * 0.7, { cap: 'butt' });
      line(ctx, [between(q[0], q[3], 0.62), between(q[1], q[2], 0.62)], frame, t * 0.7, { cap: 'butt' });
    }
    if (k > 11) line(ctx, [[q[0][0] - t * 1.4, q[0][1] + t], [q[1][0] + t * 1.4, q[1][1] + t]], sill, t * 1.7, { cap: 'butt' });
  };
  for (let floor = 0; floor < (k > 14 ? 4 : 1); floor++) for (let c = 0; c < cols; c++) one(x0 + (wide * (c + 0.5)) / cols, wall - 2.9 - floor * 3.6, 1.25, 2);
  if (kind === 'eaves') return;
  const attic = wide > 12 ? [-1.6, 1.6] : [0];
  for (const off of attic) one((x0 + x1) / 2 + off, wall + roof * 0.2, 1.2, 1.9);
  if (roof > 8) one((x0 + x1) / 2, wall + roof * 0.55, 0.9, 1.3);
}
/** The roof you stand on: sheets of tin that carry the light from the far edge down to our feet, later a page of the writing */
function flatRoof(ctx, C, { x0, x1, z0, z1, wall }, open, front, writing) {
  const foot = (z) => lerp(TOWN.you.x, TOWN.star[0], (z - TOWN.you.z) / (TOWN.star[2] - TOWN.you.z));
  const [a, b] = [C.p(foot(z1), wall, z1), C.p(foot(12), wall, 12)];
  clipTo(ctx, poly(open), () => {
    ctx.fillStyle = grad(ctx, a[0], a[1], b[0], b[1], '#fffae2', [0.34, '#f7e3aa'], [0.72, '#d3b57e'], [1, '#93826f']);
    ctx.fillRect(-300, a[1] - 60, W + 600, H - a[1] + 400);
    speck(ctx, a[0], a[1], lerp(a[0], b[0], 0.7), lerp(a[1], b[1], 0.7), '#fffbe6', 0.7);
    speck(ctx, b[0], b[1], a[0], a[1], '#3f3b5c', 0.66);
  });
  const [seams, shine] = [[], []];
  for (let x = x0 + 1.25; x < x1; x += 1.26) {
    const [p, q] = [C.p(x, wall, Math.max(z0 + 0.1, C.at[2] + 2, front)), C.p(x, wall, z1)];
    seams.push([p, q]);
    shine.push([[p[0] + 2.6, p[1]], q]);
  }
  for (const s of seams) line(ctx, s, '#6e5548', 2.4, { a: 0.5 });
  for (const s of shine) line(ctx, s, '#fff8dc', 1.4, { a: 0.5 });
  if (!writing || writing.front > z1) return;
  // the light gathers in the lines of the writing, between them the roof turns darker
  const [far, close] = [C.p(0, wall, Math.min(z1, writing.front + 9))[1], C.p(0, wall, Math.max(z0, C.at[2] + 2, writing.front))[1]];
  clipTo(ctx, poly(open), () => {
    ctx.fillStyle = writing.front > z0 ? grad(ctx, 0, far, 0, close, rgba('#35272f', 0.65), rgba('#35272f', 0)) : rgba('#35272f', 0.65);
    ctx.fillRect(-300, a[1] - 60, W + 600, H - a[1] + 400);
  });
  ctx.fillStyle = grad(ctx, a[0], a[1], b[0], b[1], '#fffdf0', [0.5, '#fff0c0'], [1, '#e9c98c']);
  ctx.beginPath();
  writingOn((u, z) => C.p(lerp(x0 + 0.5, x1 - 0.3, u), wall, z), { wide: x1 - x0, z0: Math.max(z0, C.at[2] + 2), z1, column: 0 }, writing, (p) => bar(ctx, p));
  ctx.fill();
}
/** Somebody who stands in the dark gets a coat of night over everything he wears. box = [x, y, w, h] on the screen, dark 0…1 */
const [NIGHTPIC, NIGHTCTX] = canvas(520, 520);
export function inNight(ctx, [x, y, w, h], dark, draw, col = '#070a28') {
  if (dark <= 0.01) { draw(ctx); return; }
  const k = Math.min(1.6, 512 / Math.max(w, h));
  NIGHTCTX.reset();
  NIGHTCTX.save();
  NIGHTCTX.scale(k, k);
  NIGHTCTX.translate(-x, -y);
  draw(NIGHTCTX);
  NIGHTCTX.restore();
  NIGHTCTX.globalCompositeOperation = 'source-atop';
  NIGHTCTX.globalAlpha = dark;
  NIGHTCTX.fillStyle = col;
  NIGHTCTX.fillRect(0, 0, 520, 520);
  ctx.drawImage(NIGHTPIC, x, y, 520 / k, 520 / k);
}
/** Your shadow on it: the longest of all. The hem of the coat moves a little in the night wind */
function yourShadow(ctx, C, col, t) {
  const { x, y, z, h } = TOWN.you;
  const S = TOWN.casts;
  const wind = 0.012 * sway(t, 1.3, 0.4);
  const cast = (points) => {
    const p = C.face(points.map(([u, v]) => {
      const top = [x + u * h, y + v * h, z];
      const far = (S[1] - y) / (S[1] - top[1]);
      return [S[0] + (top[0] - S[0]) * far, y, S[2] + (top[2] - S[2]) * far];
    }));
    if (p.length > 2) fill(ctx, poly(p), col);
  };
  cast([[-0.115, -0.01], [-0.02, -0.01], [-0.012, 0.4], [-0.12, 0.4]]);
  cast([[0.02, -0.01], [0.115, -0.01], [0.12, 0.4], [0.012, 0.4]]);
  cast([[-0.205 + wind, 0.25], [0.205 + wind, 0.25], [0.18, 0.5], [0.165, 0.7], [0.15, 0.768], [0.105, 0.792], [0.04, 0.8], [-0.04, 0.8], [-0.105, 0.792], [-0.15, 0.768], [-0.165, 0.7], [-0.18, 0.5]]);
  cast([[-0.045, 0.78], [0.045, 0.78], [0.045, 0.85], [-0.045, 0.85]]);
  cast(Array.from({ length: 24 }, (_, i) => [0.1 * Math.cos((i / 24) * TAU), 0.885 + 0.064 * Math.sin((i / 24) * TAU)]));   // rounder than it would be, so that one sees a head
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
/** Your nine rows on the page. at(px, py) → place on the screen, k = px per unit there. on: { 3: { u, … } } = more checks, u 0…1 written so far · a(i) = how strong row i is · shift(i) = how far it is pressed down */
export function rows9(ctx, at, k = 1, { on = {}, a = null, shift = null } = {}) {
  const wobble = prng(77);
  LIST9.forEach((words, i) => {
    const { box, bx, x, cap } = row9(i);
    const y = row9(i).y + (shift ? shift(i) : 0);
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
export function sheetInSpace(ctx, C, { on = {}, dim = 0, rows = true, ink = null, shift = null } = {}) {
  if (!C.sees([0, 300, 0], [0, 0, -1])) return;
  const { page, x, y, w, h } = SHEET;
  const outline = C.face(page.map(([a, b]) => [a, b, 0]));
  if (outline.length < 3) return;
  const at = (px, py) => C.p(px - 955, 918 - py, 0);
  const goesRound = Math.abs(C.sw) > 0.002;                      // two bands are enough only for a sheet that stands square to the lens: turned, a gap would open between them
  clipTo(ctx, poly(outline), () => {
    fill(ctx, poly(outline), '#fbe3a0');
    if (goesRound) bent(ctx, sheetPicture(), (v) => ({ a: at(x + w * v, y), b: at(x + w * v, y + h) }), 120, { vertical: true });
    else bent(ctx, sheetPicture(), (v) => ({ a: at(x, y + h * v), b: at(x + w, y + h * v) }), Math.abs(C.q.phi) > 0.05 ? 110 : 2);
    if (rows > 0) {
      ctx.save();
      ctx.globalAlpha *= Number(rows);
      rows9(ctx, at, 1, { on, shift });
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
/** The way back from the screen: the place in space that is seen at (x, y), away units in front of the lens */
export const placeAt = (C, x, y, away) => {
  const k = C.q.F / away;
  const [right, up] = [(x - C.q.cx) / k, (C.q.cy - y) / k];
  return [C.at[0] + right * C.cw + up * C.s * C.sw + away * C.c * C.sw, C.at[1] + up * C.c - away * C.s, C.at[2] - right * C.sw + up * C.s * C.cw + away * C.c * C.cw];
};
/**
 * The glowing block free in space, turned in any way: at = its middle, tilt = how far its front looks up, spin = how far it rolls to the side
 * deep 0…1 = its sides fall into shade, for the time in which it lies on bright paper · cast 0…1 = its shadow on the sheet (z = 0): the higher it leaps, the further away
 */
export function freeBlock(ctx, C, { at: [X, Y, Z], size, tilt = 0, spin = 0, squash = 1, on = 1, deep = 0, cast = 0, thick = 1 }) {
  const w = size / 2;
  const [ct, st, cs, ss] = [Math.cos(tilt), Math.sin(tilt), Math.cos(spin), Math.sin(spin)];
  const turn = (a, b, c) => {
    const [p, q] = [a * cs - b * ss, (a * ss + b * cs) * squash];
    return [p, q * ct + c * st, c * ct - q * st];
  };
  // thick: 0 = only its front is there … 1 = a whole block
  const place = (a, b, c) => { const [p, q, r] = turn(a * w, b * w, (c > 0 ? lerp(-1, c, thick) : c) * w); return C.p(X + p, Y + q, Z + r); };
  const middle = C.p(X, Y, Z);
  if (middle[3] < C.closest) return;
  const k = middle[2] * size;
  const close = seg(k, 110, 200);
  if (cast > 0) {
    const falls = [];
    for (const a of [-w, w]) for (const b of [-w, w]) for (const c of [-w, w]) {
      const [p, q, r] = turn(a, b, c);
      const off = Math.max(0, -(Z + r));
      falls.push(C.p(X + p + 0.62 * off, Y + q - 0.5 * off, 0));
    }
    fill(ctx, poly(hull(falls.map(([x, y]) => [x, y]))), rgba('#7d4a2c', cast));
  }
  shine(ctx, middle[0], middle[1], k * 3.4, '#f0a23c', 0.5 * on);
  shine(ctx, middle[0], middle[1], k * 1.5, '#ffe2a0', 0.6 * on);
  const sides = [
    [[1, 0, 0], [[1, -1, -1], [1, -1, 1], [1, 1, 1], [1, 1, -1]]], [[-1, 0, 0], [[-1, -1, 1], [-1, -1, -1], [-1, 1, -1], [-1, 1, 1]]],
    [[0, -1, 0], [[-1, -1, 1], [1, -1, 1], [1, -1, -1], [-1, -1, -1]]], [[0, 1, 0], [[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]]],
    [[0, 0, 1], [[1, -1, 1], [-1, -1, 1], [-1, 1, 1], [1, 1, 1]]], [[0, 0, -1], [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1]]],
  ];
  for (const [normal, corners] of sides) {
    const n = turn(...normal);
    // what looks up or to us is bright, whichever side it is
    const bright = clamp(0.52 + 0.42 * n[1] - 0.36 * n[2] - 0.12 * n[0]);
    const glowing = mixc('#e2b46c', '#fffdf0', normal[2] === -1 ? Math.max(lerp(0.88, 0.62, close), bright) : bright);
    const col = deep > 0 ? mixc(glowing, mixc('#bd7a3c', '#fffdf0', clamp(0.22 + 0.78 * n[1] - 0.3 * n[2] - 0.06 * n[0])), deep) : glowing;
    const face = turn(...normal.map((v) => v * w));
    if (n[0] * (C.at[0] - X - face[0]) + n[1] * (C.at[1] - Y - face[1]) + n[2] * (C.at[2] - Z - face[2]) <= 0) continue;
    const outline = corners.map((c) => place(...c));
    fill(ctx, poly(outline), col);
    line(ctx, outline, col, Math.max(1, 0.05 * k), { close: true, join: 'round' });
    // close to the lens every face has its own fall of light, in grain: dark below, bright above
    if (close > 0) {
      const [low, high] = [midway(outline[0], outline[1]), midway(outline[2], outline[3])];
      clipTo(ctx, poly(outline), () => fade(ctx, low[0], low[1], lerp(low[0], high[0], 0.86), lerp(low[1], high[1], 0.86), '#b9713a', (0.95 - 0.62 * bright) * close, 2 * k));
    }
    if (normal[2] !== -1) continue;
    // the heart lies flat on the front
    const heart = poly(Array.from({ length: 28 }, (_, i) => place(0.46 * Math.cos((i / 28) * TAU), 0.46 * Math.sin((i / 28) * TAU), -1)));
    solid(ctx, heart, { fill: '#f6a92f', light: [-0.6, -0.8], lit: '#fff0b4', litW: k * 0.16, shade: '#b5651f', shadeW: k * 0.14 });
  }
}
/** The upper edge of the sheet as the top of a wall: thick, lit where the page begins, dark at the back */
export function sheetTop(ctx, C, { thick = 15, a = 1 } = {}) {
  if (a <= 0 || C.at[1] < 632) return;
  const top = C.face([[-239, 626, 0], [183, 626, 0], [183, 626, thick], [-239, 626, thick]]);
  if (top.length < 3) return;
  const [front, back] = [C.p(-20, 626, 0), C.p(-20, 626, thick)];
  ctx.save();
  ctx.globalAlpha *= a;
  fill(ctx, poly(top), grad(ctx, 0, front[1], 0, back[1] - 0.01, '#fff3c8', [0.12, '#eab25e'], [0.45, '#8a4f42'], [1, '#33204a']));
  clipTo(ctx, poly(top), () => speck(ctx, 0, front[1], 0, back[1], '#ffd98a', 0.5, { soft: 0.2, grain: 0.9 }));
  ctx.restore();
}
/** Gold that breaks out of the page at (x, y) and falls down the front of the sheet to the ground. since = seconds */
export function crumbs(ctx, C, x, y, since, { many = 34, seed = 5, col = ['#ffd98a', '#f0a23c', '#fff3c8'] } = {}) {
  if (since <= 0 || since > 1.6) return;
  const random = prng(seed);
  for (let i = 0; i < many; i++) {
    const [angle, speed, out, size, shade] = [TAU * random(), 60 + 190 * random(), 14 + 60 * random(), 2.2 + 3.6 * random() ** 2, Math.floor(3 * random())];
    const Y = y + Math.sin(angle) * speed * since - 430 * since * since;
    if (Y < 0) continue;
    const p = C.p(x + Math.cos(angle) * speed * since * 0.8, Y, -6 - out * since);
    if (p[3] < C.closest) continue;
    const r = size * p[2] * 0.5;
    const turn = since * (4 + 6 * shade) + i;
    fill(ctx, poly([0, 1, 2, 3].map((corner) => [p[0] + r * Math.cos(turn + (corner * TAU) / 4), p[1] + r * Math.sin(turn + (corner * TAU) / 4)])), col[shade]);
  }
}
/** What the page throws on the ground before it: a wide pool of gold and rays that run out over the floor. strong 0…1, more = other lamps on the same floor */
export function goldFloor(ctx, C, { strong = 1, layer = 0, clip = null, box = null, t = 0, more = [] } = {}) {
  const lamps = [-300, -170, -50, 70, 190, 310].map((x) => ({ at: [x, 0, -14], reach: 215, power: 0.3 * strong }));
  litFloor(ctx, C, [...lamps, { at: [0, 0, -40], reach: 620, power: 0.26 * strong }, ...more], GOLDTONES, { grain: 0.3, layer, clip, box });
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

// the sky and the floor behind the page: the picture of the kit, the page taken out (colours of both sides carried across, grain kept)
export const lbClean = (ctx, dx = 0, dy = 0) => { const top = dy - 140; if (top > 0) { ctx.fillStyle = '#070a26'; ctx.fillRect(-1920, -1080, 5760, 1082 + top); } ctx.drawImage(plate('s2lbclean', 2400, 1360, (x, w, h) => {
  x.save(); x.translate(240, 140); K.leitbild(x, 0, { du: false, dust: 0, starA: 0, ink: 0 }); x.restore(); const im = x.getImageData(0, 0, w, h), d = im.data, L0 = 240 + 440, R0 = 240 + 1460, y0 = 140 + 200, y1 = 140 + 917, src = new Uint8ClampedArray(d);
  const av = (x0, x1, y) => { const c = [0, 0, 0]; let n = 0; for (let j = -14; j <= 14; j += 2) { const yy = y + j > y1 - 2 ? 2 * (y1 - 2) - y - j : y + j; for (let i = x0; i < x1; i += 5) { const p = (yy * w + i) * 4; c[0] += src[p]; c[1] += src[p + 1]; c[2] += src[p + 2]; n++; } } return c.map((v) => v / n); };
  for (let y = y0; y < y1; y++) { const a = av(L0 - 90, L0, y), b = av(R0, R0 + 90, y), tv = E.sio(seg(y, y0, y0 + 90)); for (let i = L0 - 60; i < R0 + 60; i++) { const u = clamp((i - L0) / (R0 - L0)), e = Math.min(1, seg(i, L0 - 60, L0), 1 - seg(i, R0, R0 + 60)) * tv, p = (y * w + i) * 4, n = (K.noiseAt(i * .9, y * .9) - .5) * 9; for (let c = 0; c < 3; c++) d[p + c] = lerp(src[p + c], lerp(a[c], b[c], E.sio(u)) + n, e); } }
  x.putImageData(im, 0, 0); }), -240 + dx, top); if (top > 0) { ctx.fillStyle = grad(ctx, 0, top, 0, top + 240, '#070a26', [.3, rgba('#070a26', .72)], [1, rgba('#070a26', 0)]); ctx.fillRect(-1920, top, 5760, 240); } };

/** The halo round the page, laid over lbClean: the same part of the picture as the kit paints it, the page itself only as light. It hugs the sheet as the lens sees it and ends at the horizon. a = 0 … 1 */
export const lbHalo = (ctx, C, horizon, a) => {
  if (a <= 0) return;
  const [x0, y0, w, h] = [380, 200, 1140, 717];                  // what lbClean has changed, not a pixel more
  const box = (points) => [0, 1].flatMap((axis) => { const all = points.map((point) => point[axis]); return [Math.min(...all), Math.max(...all)]; });
  const [l, r, top, base] = box(SHEET.page.map(([u, v]) => C.p(u, v, 0)));
  const [l0, r0, top0, base0] = box(K.LB.page);
  ctx.save();
  ctx.beginPath();
  ctx.rect(-200, -200, W + 400, horizon + 200);
  ctx.clip();
  ctx.globalAlpha *= a;
  ctx.translate(l, top);
  ctx.scale((r - l) / (r0 - l0), (base - top) / (base0 - top0));
  ctx.translate(-l0, -top0);
  ctx.drawImage(plate('s2lbhalo', w, h, (x) => {
    x.translate(-x0, -y0);
    K.leitbild(x, 0, { du: false, dust: 0, starA: 0, ink: 0 });
    const light = grad(x, 0, 292, 0, 917, '#4c3e3c', '#80695f');
    fill(x, poly(K.LB.page), light);
    wire(x, poly(K.LB.page), light, 7);                          // the bright edge of the painted page too
  }), x0, y0);
  ctx.restore();
};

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
  if (o.frame !== false) { const f = 9, rail = (a, b, dx, dy) => { const p = [P(a[0], a[1]), P(b[0], b[1]), P(b[0] + dx, b[1] + dy), P(a[0] + dx, a[1] + dy)]; fill(ctx, poly(p), '#7a4e33'); line(ctx, [p[0], p[1]], '#c98f58', Math.max(1, 1.4 * k), { a: .8 }); line(ctx, [p[2], p[3]], '#3e2524', Math.max(1, 1.2 * k), { a: .9 }); }; const W = BRD.w, T = BRD.top, B = BRD.bot; rail([-W - f, T + f], [W + f, T + f], 0, -f); rail([-W - f, B], [W + f, B], 0, -f); rail([-W - f, T + f], [-W - f, B - f], f, 0); rail([W, T + f], [W, B - f], f, 0); }
}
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
// a ladder that leans on it: foot (u, z), head (u, v). P3(u, v, z)
export const LAD = { u: 317, w: 21, top: 634, z0: 74, z1: 13 };
export function ladder(ctx, P3, k, o = {}) { const u = o.u ?? LAD.u, w = LAD.w, at = (s, v) => P3(u + s * w * lerp(1.12, .92, v / LAD.top), v, lerp(LAD.z0, LAD.z1, v / LAD.top)), n = 25; for (const [c, dw, a] of [['#080d2c', 3, .35]]) for (const s of [-1, 1]) line(ctx, [at(s, 0), at(s, LAD.top)].map(([x, y]) => [x + 7 * k, y + 3 * k]), c, dw * 1.7 * k, { a }); for (let i = 1; i < n; i++) { const v = i * LAD.top / n, a = at(-1, v), b = at(1, v); line(ctx, [a, b], '#5a3627', 3.3 * k); line(ctx, [[a[0], a[1] - .9 * k], [b[0], b[1] - .9 * k]], '#d9a468', 1.2 * k, { a: .85 }); } for (const s of [-1, 1]) { line(ctx, [at(s, 0), at(s, LAD.top)], '#7a4e33', 4.4 * k); line(ctx, [at(s, 0), at(s, LAD.top)].map(([x, y]) => [x - 1.1 * k, y]), '#e0ad72', 1.3 * k, { a: .85 }); } }

// a stick of chalk between the fingers: tip at (x, y), a = direction of its axis
export const chalkStick = (ctx, x, y, s, a = -52 * Math.PI / 180, col = '#e9f1ff') => { const M = (p) => xf(p, { x, y, s, r: a }); solid(ctx, poly(M([[1, -5], [8, -10], [150, -11], [153, 0], [150, 11], [8, 10], [1, 6]])), { fill: col, light: [-.5, -.85], lit: '#ffffff', litW: 8 * s, shade: '#8fa0d8', shadeW: 11 * s }); };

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
/** Light on the upright plane z = depth: the slate. Same dots as litFloor. lamps: at, reach, power · also = { lamps, stops }: a second light of another colour, laid over the first one in the same go · box = an outline on the screen: only what lies between its sides is worked out */
export function litWall(ctx, C, depth, lamps, stops, { grain = 0.3, all = 0, clip = null, a = 1, layer = 0, traces = 1, also = null, box = null } = {}) {
  if (a <= 0) return;
  const table = tones(stops);
  const { picture, own, image, dots } = DOTS[layer];
  const { q, s, c, sw, cw, at } = C;
  dots.fill(0);
  const [on, others] = [plain(lamps), plain(also?.lamps ?? [])];
  const second = others.length ? tones(also.stops) : null;
  const deep = depth - at[2];
  const bright = (from, some, X, Y) => {
    let v = from;
    for (let i = 0; i < some.length; i++) {
      const lamp = some[i];
      const r = Math.sqrt((X - lamp.x) * (X - lamp.x) + (Y - lamp.y) * (Y - lamp.y) + (lamp.z - depth) * (lamp.z - depth) * 0.3) * lamp.per;
      if (r < 4) v += lamp.power * FALL[(r * 256) | 0];
    }
    return v;
  };
  // where the ray through a dot meets the wall: Infinity = behind us
  const farOf = (column, bz) => {
    const far = deep / (bz - (((column + 0.5) * DOT - q.cx) / q.F) * sw);
    return far > C.closest ? far : Infinity;
  };
  const xOf = (column, far, bx) => at[0] + far * (bx + (((column + 0.5) * DOT - q.cx) / q.F) * cw);
  for (let row = 0; row < DH; row++) {
    const [left, end] = box ? between(box, (row + 0.5) * DOT) : [0, DW];
    if (end <= left) continue;
    const up = (q.cy - (row + 0.5) * DOT) / q.F;
    const noiseRow = (row & 511) * 512;
    const start = row * DW;
    const [bx, by, bz] = [sw * c + up * sw * s, -s + up * c, cw * c + up * cw * s];
    // worked out at every fourth dot, straight between them; where the wall goes past us, at every dot
    let far = farOf(left, bz);
    let X0 = far < Infinity ? xOf(left, far, bx) : 0;
    let Y0 = far < Infinity ? at[1] + far * by : 0;
    let v0 = far < Infinity ? bright(all, on, X0, Y0) : 0;
    let u0 = far < Infinity && second ? bright(0, others, X0, Y0) : 0;
    for (let first = left; first < end; ) {
      const wide = far < Infinity && farOf(first + WIDE, bz) < Infinity ? WIDE : 1;
      const next = farOf(first + wide, bz);
      const seen = next < Infinity;
      const X1 = seen ? xOf(first + wide, next, bx) : 0;
      const Y1 = seen ? at[1] + next * by : 0;
      const v1 = seen ? bright(all, on, X1, Y1) : 0;
      const u1 = seen && second ? bright(0, others, X1, Y1) : 0;
      if (far < Infinity) {
        const last = Math.min(first + wide, end);
        for (let column = first; column < last; column++) {
          const along = (column - first) / wide;
          const X = X0 + (X1 - X0) * along;
          const Y = Y0 + (Y1 - Y0) * along;
          if (Y < -4 || Y > 700 || X < -420 || X > 420) continue;
          const trace = 1 + traces * 2.2 * TRACES[((((Y * 0.8) | 0) + 1024) & 511) * 512 + ((((X * 0.8) | 0) + 1024) & 511)];
          const noise = DOTNOISE[noiseRow + (column & 511)] * grain;
          let v = (v0 + (v1 - v0) * along) * trace;
          const rough = v < 1 ? 5 * v * (1 - v) + 0.1 : 0.1;
          v += noise * (rough > 1 ? 1 : rough);
          const below = table[v <= 0 ? 0 : v >= 1 ? TONES - 1 : (v * (TONES - 1)) | 0];
          if (!second) {
            dots[start + column] = below;
            continue;
          }
          let u = (u0 + (u1 - u0) * along) * trace;
          const coarse = u < 1 ? 5 * u * (1 - u) + 0.1 : 0.1;
          u += noise * (coarse > 1 ? 1 : coarse);
          const above = second[u <= 0 ? 0 : u >= 1 ? TONES - 1 : (u * (TONES - 1)) | 0];
          const over = above >>> 24;
          const under = 255 - over;
          const redBlue = (((above & 0xff00ff) * over + (below & 0xff00ff) * under) >>> 8) & 0xff00ff;
          const green = ((((above >>> 8) & 0xff) * over + ((below >>> 8) & 0xff) * under) >>> 8) & 0xff;
          dots[start + column] = ((below & 0xff000000) | redBlue | (green << 8)) >>> 0;
        }
      }
      first += wide;
      far = next;
      X0 = X1;
      Y0 = Y1;
      v0 = v1;
      u0 = u1;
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
export function slateWall(ctx, C, lamps, { stops = SLATETONES, layer = 1, all = 0.02, over = null, also = null } = {}) {
  const { w, top, bot, face: z } = SLATE;
  if (!C.sees([0, 300, z], [0, 0, 1])) return;
  const outline = C.face([[-w, top, z], [w, top, z], [w, bot, z], [-w, bot, z]]);
  if (outline.length > 2) litWall(ctx, C, z, lamps, stops, { layer, all, clip: poly(outline), box: outline, also });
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
      const [tick, word] = [seg(m, 0, 0.4), seg(m, 0.4, 1)];
      const kw = kAt(SLATE.word + 20);
      const col = mixc('#a9d6d8', '#d2f8ff', chill);
      const fade = there * (1 - wiped(i));
      add(col, fade, 1.75 * kAt(SLATE.ticks), partList([TICK.map(([x, y]) => at(SLATE.ticks + x * SLATE.box * 1.15, -y * SLATE.box * 1.15))].filter(far), tick));
      add(col, fade, 1.5 * kw, partList(SOLVEDW.S.map((lines) => lines.map(([x, y]) => at(SLATE.word + x * SLATE.cap, (0.5 - y) * SLATE.cap))).filter(far), word));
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
/** Chalk dust that breaks off a stroke and falls. from = [[time, x, y], …] on the screen, k = px per unit of the writing */
export function fallingDust(ctx, t, from, k, { n = 10, col = '#e6fbff', a = 0.9, long = 1.5 } = {}) {
  const levels = Array.from({ length: 5 }, () => []);
  from.forEach(([t0, x, y], j) => {
    if (t < t0 || t > t0 + long + 0.2) return;
    const r = prng(77 + j * 13);
    for (let i = 0; i < n; i++) {
      const [born, speed, side, drift, size, high] = [t0 + 0.16 * r(), r(), r() - 0.5, r() - 0.5, r(), r() - 0.5];
      const age = t - born;
      if (age <= 0 || age > long) continue;
      const strength = a * Math.min(1, age * 14) * (1 - age / long) ** 1.1 * (0.45 + 0.55 * size);
      const fall = (1.4 * age + 5.2 * age * age) * (0.35 + 0.65 * speed);
      levels[Math.min(4, Math.floor(strength * 5))].push([x + k * (1.5 * side + 1.1 * drift * Math.sqrt(age)), y + k * (2.2 * high + fall), k * (0.045 + 0.085 * size * size)]);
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
// ---------- 2.32: the word from so close that the chalk has a thickness ----------
/** The light of his lamp comes flat along the slate, from the right and a little from below: [to the right, up] towards the lamp */
const RAKE = [0.955, -0.296];
/** The piece of the slate that is painted as a relief: x from the beginning of a field, y from its middle line, px = dots per unit */
const RELIEF = { x: 78, y: -12.5, w: 80, h: 25, px: 30 };
/** The strokes of box, check and word, with their widths, in units of the slate from the beginning of a field */
const reliefLines = () => memo('2.32 strokes', () => {
  const B = SLATE.box / 2;
  return [
    { w: 1.35, lines: [[[-B, B * 0.96], [B * 1.02, B], [B * 0.97, -B], [-B * 1.03, -B * 0.98], [-B, B * 0.96]].map(([a, b]) => [SLATE.ticks + a, b])] },
    { w: 1.9, lines: [TICK.map(([a, b]) => [SLATE.ticks + a * SLATE.box * 1.15, -b * SLATE.box * 1.15])] },
    { w: 1.75, lines: SOLVEDW.S.map((points) => points.map(([a, b]) => [SLATE.word + a * SLATE.cap, (0.5 - b) * SLATE.cap])) },
  ];
});
/** Box, check and SOLVED as ridges of chalk: shadow, body with the pits of the slate in it, a bright side towards the lamp and a dark one, crumbs */
const reliefPicture = () => memo('2.32 relief', () => {
  const { x, y, w, h, px } = RELIEF;
  const [pic, own] = canvas(w * px, h * px);
  const [layer, body] = canvas(w * px, h * px);
  const random = prng(3218);
  const at = ([a, b], along = 0) => [(a + RAKE[0] * along - x) * px, (y + h - b - RAKE[1] * along) * px];
  const stroke = (ctx, lines, wide, col, a, along = 0) => {
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = wide * px;
    ctx.strokeStyle = col;
    ctx.beginPath();
    for (const points of lines) points.forEach((p, i) => { const [u, v] = at(p, along); if (i) ctx.lineTo(u, v); else ctx.moveTo(u, v); });
    ctx.stroke();
    ctx.restore();
  };
  for (const { w: wide, lines } of reliefLines()) for (let i = 9; i > 0; i--) stroke(own, lines, wide * (0.98 - 0.03 * i), '#040a1e', 0.17, -0.3 * i);
  for (const { w: wide, lines } of reliefLines()) chalk(body, lines.map((points) => points.map((p) => at(p))), wide * px, '#e3d2a8', 1);
  body.globalCompositeOperation = 'source-atop';
  for (const { w: wide, lines } of reliefLines()) {
    for (const [off, k, a] of [[-0.44, 0.86, 0.2], [-0.52, 0.66, 0.34], [-0.6, 0.44, 0.5]]) stroke(body, lines, wide * k, '#3d2c50', a, off * wide);
    for (const [off, k, a] of [[0.2, 0.7, 0.45], [0.33, 0.46, 0.8], [0.43, 0.26, 1]]) stroke(body, lines, wide * k, '#fffdf4', a, off * wide);
  }
  // the grain of the slate has torn pits into the chalk
  for (let i = 0; i < 5200; i++) {
    const [a, b, r] = [random() * w * px, random() * h * px, (0.025 + 0.075 * random() ** 2) * px];
    body.fillStyle = random() < 0.5 ? 'rgba(58,40,66,.42)' : 'rgba(255,252,236,.6)';
    body.beginPath();
    body.ellipse(a, b, r * 1.7, r, -0.3, 0, TAU);
    body.fill();
  }
  body.fillStyle = grad(body, 0, 0, w * px, 0, rgba('#141a48', 0.5), [0.28, rgba('#1a1c48', 0.26)], [0.5, rgba('#3a2a4a', 0.06)], [0.7, rgba('#ffce74', 0.14)], [1, rgba('#ffc45c', 0.4)]);
  body.fillRect(0, 0, w * px, h * px);
  own.drawImage(layer, 0, 0);
  // crumbs beside the strokes, each with its own small shadow
  for (const { w: wide, lines } of reliefLines()) {
    for (const points of lines) {
      for (let i = 1; i < points.length; i++) {
        const [[ax, ay], [bx, by]] = [points[i - 1], points[i]];
        const long = Math.hypot(bx - ax, by - ay);
        for (let n = long * 0.95; n > random(); n--) {
          const [f, side, r] = [random(), (random() < 0.5 ? -1 : 1) * wide * (0.55 + 0.75 * random() ** 2), 0.04 + 0.12 * random() ** 3];
          const p = [lerp(ax, bx, f) - ((by - ay) / long) * side, lerp(ay, by, f) + ((bx - ax) / long) * side];
          const [[sx, sy], [mx, my]] = [at(p, -r * 3.6), at(p)];
          own.strokeStyle = 'rgba(4,10,30,.42)';
          own.lineWidth = r * 1.7 * px;
          own.lineCap = 'round';
          own.beginPath();
          own.moveTo(sx, sy);
          own.lineTo(mx, my);
          own.stroke();
          own.fillStyle = random() < 0.6 ? '#fff0c8' : '#d9b98c';
          own.beginPath();
          own.arc(mx, my, r * px, 0, TAU);
          own.fill();
        }
      }
    }
  }
  return freeze(pic);
});
/** The skin of the slate in the same flat light: every bump has a bright side and throws a shadow */
const RAKED = { u: -104, v: 108, w: 226, h: 92, px: 12 };
const rakedPicture = () => memo('2.32 raked', () => {
  const { w, h, px } = RAKED;
  const [pic, own] = canvas(w * px, h * px);
  const random = prng(1832);
  const kinds = [[9000, 0.06, 'rgba(3,12,26,.3)', 'rgba(255,232,170,.2)'], [3600, 0.095, 'rgba(3,12,26,.32)', 'rgba(255,238,184,.3)'], [420, 0.17, 'rgba(3,10,24,.36)', 'rgba(255,244,204,.42)']];
  for (const [n, size, dark, lit] of kinds) {
    const places = Array.from({ length: n * 3 }, () => [random() * w * px, random() * h * px, size * (0.7 + 0.6 * random()) * px]);
    own.lineCap = 'round';
    own.strokeStyle = dark;
    own.fillStyle = lit;
    own.lineWidth = size * 1.7 * px;
    // in small batches: one path of ten thousand forms takes minutes
    for (let from = 0; from < places.length; from += 60) {
      const some = places.slice(from, from + 60);
      own.beginPath();
      for (const [a, b, r] of some) { own.moveTo(a, b); own.lineTo(a - RAKE[0] * r * 3.6, b + RAKE[1] * r * 3.6); }
      own.stroke();
      own.beginPath();
      for (const [a, b, r] of some) { own.moveTo(a + r * 1.5, b); own.ellipse(a + r * 0.5, b, r, r * 0.8, 0, 0, TAU); }
      own.fill();
    }
  }
  // long scratches of the sponge
  for (let i = 0; i < 46; i++) {
    const [a, b, long, lean] = [random() * w * px, random() * h * px, (14 + 40 * random()) * px, 0.35 * (random() - 0.5)];
    own.strokeStyle = `rgba(214,226,190,${0.04 + 0.08 * random()})`;
    own.lineWidth = (0.15 + 0.6 * random() ** 2) * px;
    own.beginPath();
    own.moveTo(a, b);
    own.quadraticCurveTo(a + long / 2, b + lean * long * 0.3, a + long, b + lean * long);
    own.stroke();
  }
  // it runs out softly on the side of the lamp
  own.globalCompositeOperation = 'destination-in';
  own.fillStyle = grad(own, 0, 0, w * px, 0, '#000000', [0.62, '#000000'], [1, rgba('#000000', 0)]);
  own.fillRect(0, 0, w * px, h * px);
  return freeze(pic);
});
/** The questions of the next two columns: far behind the word, so out of focus */
const BEHIND = { u: -8, v: 84, w: 360, h: 140, px: 5 };
const behindPicture = () => memo('2.32 behind', () => {
  const { w, h, px, u, v } = BEHIND;
  return soft('2.32 behind soft', w * px, h * px, (own) => {
    const at = (x, y) => [(x - u) * px, (v + h - y) * px];
    for (let i = 2 * SLATE.rows; i < SLATE.n; i++) {
      const f = fieldAt(i);
      if (f.v < v - 14 || f.v > v + h + 14) continue;
      const B = SLATE.box / 2;
      const cap = SLATE.cap * 1.2;
      const lines = [...SKETCH[i].L, [[-B, B], [B, B], [B, -B], [-B, -B], [-B, B]].map(([x, y]) => [SLATE.ticks + x, y]), ...QMARK.map((points) => points.map(([x, y]) => [SLATE.asks + x * cap, (0.5 - y) * cap]))].map((points) => points.map(([x, y]) => at(f.u + x, f.v + y)));
      own.save();
      own.translate(-2.2 * px, -0.6 * px);
      chalk(own, lines, 1.3 * px, '#0a1a2c', 0.5);
      own.restore();
      chalk(own, lines, 1.35 * px, '#e6d8ae', 0.9);
    }
  }, 5, 1);
});
const midway = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
/** Lays the flat light over question i: first the skin of the slate, then what is written, word 0…1 = how far SOLVED has come */
export function rakedField(ctx, C, i, { a = 1, word = 1 } = {}) {
  if (a <= 0.01) return;
  const [z, { u, v }] = [SLATE.face, fieldAt(i)];
  const at = (x, y) => C.p(-(u + x), v + y, z);
  /** A picture that lies on the slate, drawn in upright strips of whole pixels, so no seam shows */
  const strips = (picture, x0, y0, w, h) => {
    const place = (f) => at(x0 + w * f, y0 + h / 2);
    // along the slate the distance grows evenly: from two places in front of the lens follows which column stands at a given x
    const [one, two] = [place(1), place(0.7)];
    if (one[3] < C.closest || two[3] < C.closest) return;
    const [cx, away] = [C.q.cx, (two[3] - one[3]) / -0.3];
    const across = ((two[0] - cx) * two[3] - (one[0] - cx) * one[3]) / -0.3;
    const [away0, across0] = [one[3] - away, (one[0] - cx) * one[3] - across];
    const column = (x) => (across0 - (x - cx) * away0) / ((x - cx) * away - across);
    const front = away > 0 ? Math.max(0, (C.closest * 1.5 - away0) / away) : 0;
    const [from, to] = [Math.max(0, Math.floor(place(Math.max(front, 0))[0])), Math.min(W, Math.ceil(one[0]))];
    const [pw, ph, step] = [picture.width, picture.height, 8];
    for (let x = from; x < to; x += step) {
      const [f0, f1] = [clamp(column(x)), clamp(column(Math.min(to, x + step)))];
      if (f1 - f0 < 1e-7) continue;
      const [a0, a1, b0, b1] = [at(x0 + w * f0, y0 + h), at(x0 + w * f1, y0 + h), at(x0 + w * f0, y0), at(x0 + w * f1, y0)];
      const wide = (f1 - f0) * pw;
      const [top, low] = [midway(a0, a1), midway(b0, b1)];
      const [dx, dy] = [(low[0] - top[0]) / ph, (low[1] - top[1]) / ph];
      const [right, lean] = [(a1[0] - a0[0]) / wide, (a1[1] + b1[1] - a0[1] - b0[1]) / 2 / wide];
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, -10, step, H + 20);
      ctx.clip();
      ctx.transform(right, lean, dx, dy, a0[0], (a0[1] + b0[1]) / 2 - (dy * ph) / 2);
      // a little more than the strip on both sides: the clip cuts it to whole pixels
      const spare = 3 / Math.max(0.05, right);
      const [s0, s1] = [Math.max(0, f0 * pw - spare), Math.min(pw, f1 * pw + spare)];
      ctx.drawImage(picture, s0, 0, s1 - s0, ph, s0 - f0 * pw, 0, s1 - s0, ph);
      ctx.restore();
    }
  };
  ctx.save();
  ctx.globalAlpha *= a;
  strips(rakedPicture(), RAKED.u - u, RAKED.v - v, RAKED.w, RAKED.h);
  strips(behindPicture(), BEHIND.u - u, BEHIND.v - v, BEHIND.w, BEHIND.h);
  const { x, y, w, h } = RELIEF;
  if (word < 1) {
    const tip = at(SLATE.word + SOLVEDW.w * SLATE.cap * word - 0.4, 0);
    ctx.beginPath();
    ctx.rect(-10, -10, (tip[3] > C.closest ? Math.round(tip[0]) : 0) + 10, H + 20);
    ctx.clip();
  }
  strips(reliefPicture(), x, y, w, h);
  ctx.restore();
}
/** The slate in this light: night on the left, gold where the lamp stands */
export const RAKETONES = [[0, '#070d22'], [0.14, '#0b1a34'], [0.34, '#103e48'], [0.56, '#256a58'], [0.78, '#9aa85a'], [1, '#ffdf85']];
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
  if (area.length < 3 || area.every(([, y]) => y > H + 2)) return;
  litFloor(ctx, C, lamps, stops, { grain: 0.3, layer, clip: poly(area), box: area, all: 0.02 });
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

// =====================================================================================================================
// THE LECTURE HALL AT NIGHT (2.36 – 2.38): the room in which station 3 begins the next morning, in its measures (metres).
// One light, the reading lamp on the table. The cameras in here look straight at the wall (phi = yaw = 0)
// =====================================================================================================================
export const HALL = { ...LECT, lamp: [0.62, LECT.floor + 1.11, 8.05], table: { x0: -1.5, x1: 0.98, z0: 7.82, z1: 8.45, y: LECT.floor + 0.78 } };
/** How bright the lamp is at a distance, by the square of the distance in metres: a bright heart and a long faint reach */
const LAMPSTEP = 96;
const LAMPFALL = Float32Array.from({ length: 200 * LAMPSTEP }, (_, i) => {
  const r = Math.sqrt((i + 0.5) / LAMPSTEP);
  return 0.66 * Math.exp(-((r / 2.15) ** 1.5)) + 0.3 * Math.exp(-((r / 5.4) ** 1.6));
});
const lampBy = (square) => LAMPFALL[Math.min(LAMPFALL.length - 1, (square * LAMPSTEP) | 0)];
/** Light of the lamp on the far wall at (X, Y), 0…1 */
export const lampOn = (X, Y) => lampBy((X - HALL.lamp[0]) ** 2 + (Y - HALL.lamp[1]) ** 2 + (HALL.wall - HALL.lamp[2]) ** 2 * 0.3);
const HALLTONES = {
  slate: [[0, '#081230'], [0.1, '#0c2036'], [0.24, '#143a44'], [0.42, '#27584f'], [0.62, '#648553'], [0.82, '#c3b867'], [1, '#ffe7a4']],
  wall: [[0, '#0b0828'], [0.12, '#170f38'], [0.3, '#38214f'], [0.52, '#7a4358'], [0.76, '#d08a5a'], [1, '#ffdc9c']],
  floor: [[0, '#0a0826'], [0.12, '#140e36'], [0.3, '#2f1c4c'], [0.55, '#734056'], [0.8, '#c98756'], [1, '#ffd894']],
};
/** Where the water has run: soft patches over 16 × 8 metres of floor, 512 × 256 values 0…1 */
const wetPatches = () => memo('2.38 patches', () => {
  const random = prng(2381);
  const layers = [[5, 0.5], [11, 0.3], [27, 0.2]].map(([n, share]) => ({ n, share, dots: Float32Array.from({ length: (n + 1) * (n + 1) }, () => random()) }));
  const tile = new Float32Array(512 * 256);
  for (let j = 0; j < 256; j++) for (let i = 0; i < 512; i++) {
    let sum = 0;
    for (const { n, share, dots } of layers) {
      const [u, v] = [(i / 512) * n, (j / 256) * n];
      const [a, b] = [Math.floor(u), Math.floor(v)];
      const [f, g] = [E.sio(u - a), E.sio(v - b)];
      const at = (p, q) => dots[q * (n + 1) + p];
      sum += share * lerp(lerp(at(a, b), at(a + 1, b), f), lerp(at(a, b + 1), at(a + 1, b + 1), f), g);
    }
    tile[j * 512 + i] = sum;
  }
  return tile;
});
const [HALLPIC, HALLCTX] = canvas(DW, DH);
const HALLDOTS = HALLCTX.createImageData(DW, DH);
const HALLPIXELS = new Uint32Array(HALLDOTS.data.buffer);
/** Two sheets of half size: what stands in the way of the lamp, and what shines in the wet floor. Drawn in the coordinates of the picture */
const [, SHADECTX] = canvas(DW, DH);
const [, MIRRORCTX] = canvas(DW, DH);
const [, FLOATCTX] = canvas(DW, DH);
const onSheet = (ctx, draw) => {
  ctx.reset();
  ctx.scale(1 / DOT, 1 / DOT);
  draw(ctx);
  return ctx.getImageData(0, 0, DW, DH).data;
};
const STREAK = [0, 4, -4, 8, -8, 12];
const mixPixel = (one, two, u) => {
  const m = Math.round(u * 256);
  const n = 256 - m;
  return (0xff000000 | ((((one & 0xff00ff) * n + (two & 0xff00ff) * m) >>> 8) & 0xff00ff) | ((((one & 0xff00) * n + (two & 0xff00) * m) >>> 8) & 0xff00)) >>> 0;
};
/**
 * Slate, wall and floor in the light of the lamp, dot by dot, with the shadow of the table and of everything that is drawn by shade(ctx).
 * on 0…1 = the lamp · wet 0…1 = how far the water has come: the floor carries the lit slate and what mirror(ctx) draws as broken streaks · ring = { x, z, r, a } where a drop has landed ·
 * floats(ctx) = what lies on the water, drawn where it is seen
 */
export function hallLight(ctx, C, t, { on = 1, night = 0.05, shade = null, mirror = null, wet = 0, ring = null, floats = null } = {}) {
  const { q, at } = C;
  const { floor, wall, slate, ledge, table, lamp: [lx, ly, lz] } = HALL;
  const [slateTone, wallTone, floorTone] = [tones(HALLTONES.slate), tones(HALLTONES.wall), tones(HALLTONES.floor)];
  const dark = shade ? onSheet(SHADECTX, shade) : null;
  const deep = wall - at[2];
  const foot = Math.min(DH, Math.max(0, Math.ceil((q.cy + ((at[1] - floor) * q.F) / deep) / DOT)));
  const rowsWall = Math.min(DH, foot);
  const stepX = (DOT * deep) / q.F;
  const firstX = at[0] + ((0.5 * DOT - q.cx) * deep) / q.F;
  const off = 0.3 * (wall - lz) ** 2;
  const soft = (v) => (v <= 0 ? 0 : v >= 1 ? 1 : v * v * (3 - 2 * v));
  for (let row = 0; row < rowsWall; row++) {
    const Y = at[1] + ((q.cy - (row + 0.5) * DOT) * deep) / q.F;
    const dy = (Y - ly) * (Y - ly) + off;
    // the table top keeps the lamp from the foot of the wall
    const s = Y < table.y ? (ly - table.y) / (ly - Y) : 2;
    const under = s < 1 ? soft((table.z1 - (lz + (wall - lz) * s)) / 0.09 + 0.5) : 0;
    const noiseRow = (row & 511) * 512;
    const traceRow = (((Y * 67) | 0) + 1024 & 511) * 512;
    for (let column = 0, X = firstX, i = row * DW; column < DW; column++, X += stepX, i++) {
      let v = lampBy((X - lx) * (X - lx) + dy);
      if (under > 0) {
        const across = lx + (X - lx) * s;
        v *= 1 - 0.86 * under * soft((across - table.x0) / 0.05 + 0.5) * soft((table.x1 - across) / 0.05 + 0.5);
      }
      if (dark) v *= 1 - (dark[i * 4 + 3] / 255) * 0.88;
      v = v * on + night;
      const board = X < slate && Y > ledge;
      if (board) v *= 1 + 1.7 * TRACES[traceRow + ((((X * 67) | 0) + 1024) & 511)];
      const rough = v < 1 ? 5 * v * (1 - v) + 0.1 : 0.1;
      v += DOTNOISE[noiseRow + (column & 511)] * 0.17 * (rough > 1 ? 1 : rough);
      HALLPIXELS[i] = (board ? slateTone : wallTone)[v <= 0 ? 0 : v >= 1 ? TONES - 1 : (v * (TONES - 1)) | 0];
    }
  }
  const lights = mirror && wet > 0 && foot < DH ? onSheet(MIRRORCTX, mirror) : null;
  const swims = lights && floats ? onSheet(FLOATCTX, floats) : null;
  const patches = wetPatches();
  const s = (ly - table.y) / (ly - floor);
  for (let row = foot; row < DH; row++) {
    const far = ((at[1] - floor) * q.F) / ((row + 0.5) * DOT - q.cy);
    const Z = at[2] + far;
    const step = (DOT * far) / q.F;
    const first = at[0] + ((0.5 * DOT - q.cx) * far) / q.F;
    const back = (Z - lz) * (Z - lz) + 0.3 * (ly - floor) * (ly - floor);
    const through = lz + (Z - lz) * s;
    const under = soft((through - table.z0) / 0.05 + 0.5) * soft((table.z1 - through) / 0.05 + 0.5);
    const noiseRow = (row & 511) * 512;
    const patchRow = Math.max(0, Math.min(255, ((wall - Z) * 32) | 0)) * 512;
    // the mirrored picture is squeezed: a wet floor shows the light of things, not their shapes
    const up = foot - 2 - (row - foot) * 2.3;
    const wave = 1 + 4.5 * soft((wall - Z) / 4);
    const ripple = 172 * Math.log(far);
    for (let column = 0, X = first, i = row * DW; column < DW; column++, X += step, i++) {
      let v = lampBy((X - lx) * (X - lx) + back);
      if (under > 0) {
        const across = lx + (X - lx) * s;
        v *= 1 - 0.82 * under * soft((across - table.x0) / 0.04 + 0.5) * soft((table.x1 - across) / 0.04 + 0.5);
      }
      v = 0.78 * v * on + night;
      const dot = DOTNOISE[noiseRow + (column & 511)];
      const rough = v < 1 ? 5 * v * (1 - v) + 0.1 : 0.1;
      const vv = v + dot * 0.17 * (rough > 1 ? 1 : rough);
      let pixel = floorTone[vv <= 0 ? 0 : vv >= 1 ? TONES - 1 : (vv * (TONES - 1)) | 0];
      if (lights) {
        const patch = patches[patchRow + (Math.max(0, Math.min(511, ((X + 8) * 32) | 0)))];
        const spread = Math.sqrt(((X - 2) / 6.4) ** 2 + ((wall - Z) / 5) ** 2);
        const water = soft((wet * 1.4 - spread + 1.2 * (patch - 0.5)) / 0.5);
        const shine = 0.1 + 0.9 * water;
        let push = wave * (Math.sin(ripple + 2 * Math.sin(X * 1.7 + 0.5 * t) + t * 1.3) + 0.7 * Math.sin(ripple * 0.43 - X * 2.3 - t * 0.9));
        let crest = 0;
        if (ring) {
          const away = Math.sqrt((X - ring.x) * (X - ring.x) + 1.6 * (Z - ring.z) * (Z - ring.z)) - ring.r;
          const hit = Math.exp(-((away / (0.05 + 0.12 * ring.r)) ** 2)) * ring.a;
          push += 10 * hit * Math.sin(away * 30);
          crest = 0.5 * hit;
        }
        const x = column + (push | 0);
        const y = up | 0;
        if (y > 16 && x > 0 && x < DW - 1) {
          // every light is a streak: long towards us, broken across by the ripples
          const gap = 0.5 + 0.5 * Math.sin(ripple * 0.71 + X * 3.1 + 2.2 * Math.sin(X * 4.7) + t * 0.8);
          const broken = gap < 0.3 ? 0.12 : gap < 0.55 ? 0.12 + ((gap - 0.3) / 0.25) * 0.88 : 1;
          pixel = mixPixel(pixel, mixPixel(HALLPIXELS[y * DW + x], 0xff301a0c, 0.42), shine * 0.8 * (0.7 + 0.3 * broken));
          const k = (y * DW + x) * 4;
          let [glint, from] = [0, -1];
          for (const lift of STREAK) {
            const j = k + lift * DW * 4;
            const again = lights[j + 3];
            if (again > glint) [glint, from] = [again, j];
          }
          if (from >= 0) {
            const bright = Math.min(1, (glint / 255) * broken * shine * (1 + 0.9 * dot));
            if (bright > 0.03) pixel = mixPixel(pixel, (0xff000000 | (lights[from + 2] << 16) | (lights[from + 1] << 8) | lights[from]) >>> 0, bright);
          }
        }
        if (crest > 0.01) pixel = mixPixel(pixel, 0xffd8f0ff, Math.min(0.85, crest * (0.3 + 0.7 * water) * (1 + dot)));
        if (swims) {
          const j = (row * DW + Math.max(0, Math.min(DW - 1, column + Math.round(0.24 * push)))) * 4;
          if (swims[j + 3] > 2) {
            // grain where the light fades out, a clean stroke in the middle
            const a = swims[j + 3] / 255;
            const bright = Math.min(1, a * (0.97 + 0.95 * dot * Math.min(1, 3.4 * (1 - a) + 0.2)));
            if (bright > 0.01) pixel = mixPixel(pixel, (0xff000000 | (swims[j + 2] << 16) | (swims[j + 1] << 8) | swims[j]) >>> 0, bright);
          }
        }
      }
      HALLPIXELS[i] = pixel;
    }
  }
  HALLCTX.putImageData(HALLDOTS, 0, 0);
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(HALLPIC, 0, 0, W, H);
  ctx.restore();
}
// ---------- what is written on it: the drawings of 3.01, every one with a question mark and an empty box ----------
const HALLSIGNS = (() => {
  const make = (draw) => {
    const [lines, dots] = [[], []];
    draw((points) => lines.push(points), (x, y, r) => dots.push([[x - r * 0.4, y], [x + r * 0.4, y]]));
    return { lines, dots };
  };
  const ring = (x, r, n = 28) => Array.from({ length: n + 1 }, (_, i) => [x + r * Math.cos((i * TAU) / n), r * Math.sin((i * TAU) / n)]);
  const five = (x, r, a) => Array.from({ length: 5 }, (_, i) => [x + r * Math.sin(a + (i * TAU) / 5), -r * Math.cos(a + (i * TAU) / 5)]);
  return [
    (l, d) => { for (const y of [-26, -9, 9, 26]) for (let i = 0; i < 9; i++) d(-60 + i * 15, y, 3); for (const x of [-60, -30, 15, 45]) l([[x, -26], [x + 15, -26]]); l([[-45, -9], [-15, -9]]); },
    (l, d) => { l([[-68, 28], [68, 28]]); [10, 26, 16, 30, 44, 22, 52, 34, 40].forEach((h, i) => { l([[-60 + i * 15, 28], [-60 + i * 15, 28 - h]]); d(-60 + i * 15, 28 - h, 4); }); },
    (l, d) => { l([[-58, 24], [2, -28], [58, 22], [-58, 24]]); l([[2, -28], [2, 23]]); for (const p of [[-58, 24], [2, -28], [58, 22], [2, 23]]) d(...p, 4.5); },
    (l) => { l([[-68, -28], [68, -26]]); l([[-70, 28], [66, 28]]); l([[-56, 28], [-42, -27], [-28, 28], [-12, -27], [2, 28], [18, -27], [32, 28], [48, -27], [60, 27]]); },
    (l, d) => { const [a, b] = [five(-36, 29, 0.1), five(38, 29, 0)]; l([...a, a[0]]); l([...b, b[0]]); l([b[0], b[2], b[4], b[1], b[3], b[0]]); [...a, ...b].forEach((q) => d(...q, 4)); },
    (l, d) => { l(ring(-34, 28)); l(ring(-34, 13)); d(-34, 0, 4); l(ring(34, 28)); l([[34, -28], [58, 14], [10, 14], [34, -28]]); d(34, 2, 4); },
    (l) => { for (let i = 0; i < 9; i++) l([[-64 + i * 16, -28], [-63 + i * 16, 28]]); },
    (l, d) => { l(Array.from({ length: 60 }, (_, i) => { const [a, r] = [i * 0.32, 4 + i * 0.42]; return [-30 + r * Math.cos(a), r * Math.sin(a)]; })); for (const y of [-24, -4, 16]) l([[-26, 0], [66, y]]); d(-30, 0, 4); },
    (l, d) => { for (const y of [-27, -13, 0, 13, 27]) { l([[-62, 0], [62, y]]); for (const u of [0.45, 0.72, 1]) d(-62 + 124 * u, y * u, 3.4); } },
    (l, d) => { l([[-64, 27], [-44, -24], [42, -26], [64, 26], [-64, 27]]); l([[-44, -24], [-18, 27], [6, -25], [30, 26], [42, -26]]); for (const p of [[-64, 27], [-44, -24], [42, -26], [64, 26], [-18, 27], [6, -25], [30, 26]]) d(...p, 4); },
  ].map(make);
})();
/** Which drawing stands where. Row 0 is the first one of 3.01, row −1 hangs above it, out of sight in the morning */
const HALLROWS = [[6, 9, 5, 0, 1], [1, 4, 7, 8, 9], [8, 3, 6, 5, 3], [1, 3, 6, 5, 3], [2, 4, 3, 1, 9], [0, 5, 9, 2, 6], [6, 7, 2, 0], [4, 9, 0, 3]];
/** Middle of the field in column c, row r: metres on the slate. The unit of the drawings is u = 1 / 155.6 m, the question mark stands at +102, the box at +150 */
export const hallField = (c, r) => [-6.03 + 1.85 * c, 3.32 - 0.552 * r];
const UNIT = 1 / 155.6;
export const TICKBOX = 150 * UNIT;
const TICKSIDE = 19 * UNIT;
/** The questions in chalk. rows = the first row that is needed, plain = thin even lines, for the mirror in the wet floor · only the question marks: marks = true */
export function hallQuestions(ctx, C, { from = -1, plain = false, on = 1 } = {}) {
  const strokes = new Map();
  const add = (light, w, lines) => {
    const key = `${Math.round(light * 10)}|${Math.round(w * 2)}`;
    if (!strokes.has(key)) strokes.set(key, { light, w, lines: [] });
    strokes.get(key).lines.push(...lines);
  };
  HALLROWS.forEach((signs, j) => signs.forEach((sign, c) => {
    const r = j - 1;
    if (r < from) return;
    const [X, Y] = hallField(c, r);
    const [x, y, k] = C.p(X, Y, HALL.wall);
    const u = k * UNIT;
    if (x + 175 * u < -20 || x - 75 * u > W + 20 || y + 40 * u < -20 || y - 40 * u > H + 20) return;
    const light = lampOn(X + 0.3, Y) * on;
    const at = ([a, b]) => [x + a * u, y + b * u];
    const { lines, dots } = HALLSIGNS[sign];
    if (!plain) {
      add(light, 2.8 * u, lines.map((points) => points.map(at)));
      if (dots.length) add(light, 7.4 * u, dots.map((points) => points.map(at)));
    } else add(0.1, 2.4 * u, lines.map((points) => points.map(at)));
    add(light + 0.12, 5.4 * u, QMARK.map((points) => points.map(([a, b]) => at([91 + a * 43, -21 + b * 43]))));
    const b = 19;
    add(light, 2.8 * u, [[[150 - b, -b], [150 + b, -b - 1], [149 + b, b], [150 - b, b - 1], [150 - b, -b]].map(at)]);
  }));
  for (const { light, w, lines } of strokes.values()) {
    const col = mixc('#5f8f9a', '#fff7dc', clamp(light * 1.25));
    if (plain) for (const points of lines) line(ctx, points, col, Math.max(2, w * (light > 0.11 ? 2 : 1.4)), { a: light > 0.11 ? 1 : 0.4 });
    else chalk(ctx, lines, w, col, 0.6 + 0.4 * clamp(light * 1.6));
  }
}
/** Check and SOLVED in the blue chalk of the machine, in the last column. fields = the rows that carry one */
const [MARKPIC, MARKCTX] = canvas(W, H);
export const MARKX = { box: hallField(4, 0)[0] + TICKBOX, word: hallField(4, 0)[0] + TICKBOX + 0.2, cap: 0.205 };
export function hallMarks(ctx, C, rows, erase, on = 1, cold = 0) {
  MARKCTX.reset();
  for (const r of rows) {
    const Y = hallField(4, r)[1];
    const [x, y, k] = C.p(MARKX.box, Y, HALL.wall);
    if (y < -0.2 * k || y > H + 0.2 * k) continue;
    const light = clamp(lampOn(MARKX.box + 0.5, Y) * 1.5 * on + cold);   // cold = the light of the ladder that still glows
    const col = mixc('#6fbfe0', '#dcfaff', light);
    const side = 2 * TICKSIDE * k;
    chalk(MARKCTX, [TICK.map(([a, b]) => [x + a * side * 1.15, y + b * side * 1.15])], 0.045 * k, col, 0.75 + 0.25 * light);
    const left = C.p(MARKX.word, Y, HALL.wall)[0];
    const cap = MARKX.cap * k;
    chalk(MARKCTX, SOLVEDW.S.map((points) => points.map(([a, b]) => [left + a * cap, y + (b - 0.5) * cap])), 0.036 * k, col, 0.75 + 0.25 * light);
  }
  if (erase) {
    MARKCTX.globalCompositeOperation = 'destination-out';
    erase(MARKCTX);
  }
  ctx.drawImage(MARKPIC, 0, 0);
}
// ---------- the furniture ----------
const lampTint = (dark, lit, light) => mixc(dark, lit, clamp(light));
/** Frame of the slate, the ledge with chalk and sponge, the panels below it, the skirting */
export function hallFrame(ctx, C, { on = 1, sponge: lies = false } = {}) {
  const { wall, slate, ledge, floor, x0, x1, top } = HALL;
  const bar = (X0, X1, Y0, Y1, dark, lit) => {
    const long = X1 - X0 > Y1 - Y0;
    const [p, q] = [C.p(X0, Y1, wall - 0.03), C.p(X1, Y0, wall - 0.03)];
    if (q[0] < -10 || p[0] > W + 10 || q[1] < -10 || p[1] > H + 10) return;
    const g = long ? ctx.createLinearGradient(p[0], 0, q[0], 0) : ctx.createLinearGradient(0, p[1], 0, q[1]);
    for (let i = 0; i <= 24; i++) g.addColorStop(i / 24, lampTint(dark, lit, lampOn(long ? lerp(X0, X1, i / 24) : X0, long ? Y0 : lerp(Y1, Y0, i / 24)) * on * 1.1));
    ctx.fillStyle = g;
    ctx.fillRect(p[0], p[1], q[0] - p[0], q[1] - p[1]);
  };
  const seam = (X) => { const [a, b] = [C.p(X, ledge - 0.12, wall), C.p(X, floor, wall)]; if (a[0] > -10 && a[0] < W + 10 && a[1] < H) line(ctx, [a, b], '#0a0624', Math.max(1.2, 0.016 * a[2]), { a: 0.55 }); };
  for (let X = x0; X < x1; X += 0.92) seam(X);
  const [k0, k1] = [C.p(x0, floor + 0.13, wall), C.p(x1, floor + 0.13, wall)];
  if (k0[1] < H) line(ctx, [k0, k1], '#4a3470', Math.max(1.2, 0.014 * k0[2]), { a: 0.6 });
  for (const X of [-5.05, -0.3]) { const [a, b] = [C.p(X, top, wall), C.p(X, ledge, wall)]; if (a[0] > -10 && a[0] < W + 10) line(ctx, [a, b], '#071226', Math.max(1.4, 0.024 * a[2]), { a: 0.7 }); }
  bar(slate, slate + 0.11, ledge, top, '#2a1840', '#e8a468');
  bar(x0, slate + 0.11, ledge - 0.115, ledge, '#2a1840', '#f0b070');
  // the upper lip of the ledge catches the light, what lies on it as well
  const lip = (X0, X1, w, col, y = 0) => { for (let X = X0; X < X1; X += 0.5) { const [a, b] = [C.p(X, ledge + y, wall - 0.05), C.p(Math.min(X1, X + 0.52), ledge + y, wall - 0.05)]; if (b[0] < -10 || a[0] > W + 10 || a[1] > H) continue; line(ctx, [a, b], col, Math.max(1.2, w * a[2]), { a: clamp(0.1 + 1.1 * lampOn(X, ledge) * on), cap: 'butt' }); } };
  lip(x0, slate, 0.016, '#ffe6b0');
  for (const [X, l] of [[-4.6, 0.2], [-1.2, 0.14], [0.2, 0.24], [1.9, 0.12]]) { const [a, b] = [C.p(X, ledge + 0.02, wall - 0.05), C.p(X + l, ledge + 0.02, wall - 0.05)]; if (a[1] < H) line(ctx, [a, b], lampTint('#6f7fa8', '#fffbe8', lampOn(X, ledge) * on), Math.max(2, 0.042 * a[2])); }
  if (lies) { const [x, y, k] = C.p(2.79, ledge + 0.07, wall - 0.05); sponge(ctx, x, y, k * 0.0127, 0, 0); }
}
/** The light a glowing rung gives off, soft to all sides. wide = how far it reaches in px */
function rungGlow(ctx, a, b, col, wide, power) {
  const n = 9;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) line(ctx, [a, b], col, wide * (0.2 + 0.8 * ((i + 1) / n) ** 1.4), { a: 0.075 * (1 - 0.6 * (i / n)) * power });
  ctx.restore();
}
/** The ladder on the wall, 17 rungs. to(j, side) → a point on it: j = rung (may be a fraction), side −1 left, 1 right. shape = another place for it on the way from the canyon */
export const HALLRUNGS = { n: 17, y0: HALL.floor + (0.55 * 6.85) / 17, step: 6.85 / 17, z: 8.93 };
export const rungY = (j) => HALLRUNGS.y0 + HALLRUNGS.step * j;
const railX = (Y, side) => { const v = (Y - HALL.floor) / 6.85; return lerp(3.62, 3.7, v) + ((side + 1) / 2) * lerp(0.8, 0.72, v); };
export const onHallLadder = (C, j, side) => C.p(railX(rungY(j), side), rungY(j), HALLRUNGS.z);
export function hallLadder(ctx, C, { on = 1, to = (j, side) => onHallLadder(C, j, side), glowing = 0, flat = null } = {}) {
  const [low, high] = [-0.55, HALLRUNGS.n - 0.5];
  const light = (j) => clamp(lampOn(4, rungY(j)) * on * 1.5 + 0.1);
  for (let j = 0; j < HALLRUNGS.n; j++) {
    const [a, b] = [to(j, -1), to(j, 1)];
    if (Math.max(a[1], b[1]) < -30 || Math.min(a[1], b[1]) > H + 30) continue;
    const k = a[2];
    if (flat) { line(ctx, [a, b], flat, 0.066 * k); continue; }
    if (glowing > 0.02) rungGlow(ctx, a, b, '#1b8fc4', k * 0.36, glowing);
    line(ctx, [a, b], mixc(lampTint('#2c1a3c', '#7a4636', light(j)), '#37b6e0', glowing), 0.062 * k);
    // the light comes from below on the left
    line(ctx, [[a[0], a[1] + 0.017 * k], [b[0], b[1] + 0.017 * k]], mixc(lampTint('#5a4468', '#ffc684', light(j)), '#d8f8ff', glowing), 0.02 * k, { a: 0.95 });
  }
  for (const side of [-1, 1]) {
    const steps = 12;
    for (let i = 0; i < steps; i++) {
      const [ja, jb] = [lerp(low, high, i / steps), lerp(low, high, (i + 1) / steps)];
      const [a, b] = [to(ja, side), to(jb, side)];
      if (Math.max(a[1], b[1]) < -30 || Math.min(a[1], b[1]) > H + 30) continue;
      const k = a[2];
      if (flat) { line(ctx, [a, b], flat, 0.088 * k); continue; }
      const lit = light((ja + jb) / 2);
      b[1] -= 0.6;
      const bridge = clamp(glowing / 0.74);                      // it still looks like the bridge over the gap
      line(ctx, [a, b], mixc(lampTint('#34203f', '#9a5c3c', lit), '#7a4e33', bridge), 0.088 * k, { cap: 'butt' });
      line(ctx, [[a[0] - 0.026 * k, a[1]], [b[0] - 0.026 * k, b[1]]], mixc(lampTint('#5a4468', '#ffd69a', lit), '#e0ad72', bridge), 0.026 * k, { cap: 'butt' });
    }
  }
}
/** The table with the lamp. It stands before its own light: a dark shape with a bright top */
export function hallTable(ctx, C, { on = 1 } = {}) {
  const { x0, x1, z0, z1, y } = HALL.table;
  const { floor, lamp } = HALL;
  if (C.p(x1, y, z0)[0] < -40 || C.p(x0, y + 0.6, z0)[1] > H + 40) return;
  const quad = (points, colour) => { const face = C.face(points); if (face.length > 2) fill(ctx, poly(face), colour); };
  for (const [a, b] of [[x0 + 0.08, x0 + 0.16], [x1 - 0.12, x1 - 0.04]]) {
    quad([[a, floor, z1 - 0.05], [b, floor, z1 - 0.05], [b, y, z1 - 0.05], [a, y, z1 - 0.05]], '#0d0722');
    quad([[a, floor, z0 + 0.06], [b, floor, z0 + 0.06], [b, y, z0 + 0.06], [a, y, z0 + 0.06]], '#1c1030');
  }
  quad([[x0 + 0.08, y - 0.24, z0 + 0.1], [x1 - 0.04, y - 0.24, z0 + 0.1], [x1 - 0.04, y, z0 + 0.1], [x0 + 0.08, y, z0 + 0.1]], '#1c1030');
  const topFace = [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
  if (C.at[1] > y) {
    const [m, l, r] = [C.p(lamp[0], y, lamp[2]), C.p(x0, y, lamp[2]), C.p(x1, y, lamp[2])];
    const g = ctx.createLinearGradient(l[0], 0, r[0], 0);
    const u = (m[0] - l[0]) / (r[0] - l[0]);
    for (const [p, v] of [[0, 0.12], [u * 0.45, 0.35], [u * 0.8, 0.85], [u, 1], [1, 0.75]]) g.addColorStop(p, lampTint('#2a1838', '#ffd48c', v * on));
    fill(ctx, poly(C.face(topFace)), g);
  }
  quad([[x0, y - 0.05, z0], [x1, y - 0.05, z0], [x1, y, z0], [x0, y, z0]], '#2a1838');
  const [a, m, b] = [C.p(x0, y, z0), C.p(lamp[0], y, z0), C.p(x1, y, z0)];
  const g = ctx.createLinearGradient(a[0], 0, b[0], 0);
  for (const [p, v] of [[0, 0.15], [0.5, 0.45], [(m[0] - a[0]) / (b[0] - a[0]), 1], [1, 0.8]]) g.addColorStop(p, rgba('#ffe2a4', v * on));
  line(ctx, [a, b], g, Math.max(1.6, 0.018 * a[2]));
  const foot = C.p(lamp[0], y, lamp[2]);
  ctx.save();
  ctx.translate(foot[0], foot[1]);
  readingLamp(ctx, foot[2], on);
  ctx.restore();
}
/**
 * Checks of the machine that he has washed off: they lie flat on the water and lose their form. list = [{ x, z = where, size in m, turn, u 0…1 = how far it has dissolved, a }].
 * Drawn into the sheet `floats` of hallLight, which gives them grain and ripples
 */
export function lostChecks(ctx, C, t, list) {
  const { floor } = HALL;
  for (const { x, z, size, turn = 0, u = 0, a = 1, seed = 0 } of list) {
    if (a <= 0.01) continue;
    const [mx, my, k, far] = C.p(x, floor, z);
    if (far < 0.5 || my > H + 200) continue;
    const [c, s] = [Math.cos(turn), Math.sin(turn)];
    // the plane of the floor: v runs away from us and is stretched, so that one still reads a check from low above the water
    const at = (p, q) => {
      const wave = (0.012 + 0.2 * u) * Math.sin(5.2 * q * size + 1.3 * t + 2.1 * seed) + 0.09 * u * Math.sin(13 * q * size - 2 * t + seed);
      const [X, V] = [(p * c - q * s) * size * (1 + 0.35 * u) + wave, -(p * s + q * c) * size * 1.75];
      return C.p(x + X, floor, z + V);
    };
    ctx.save();
    ctx.globalAlpha *= a;
    shine(ctx, mx, my, size * k * lerp(1, 1.5, u), '#1f9ed2', 0.62 * (1 - 0.55 * u), { flat: 0.42 });
    const [p0, p1, p2] = TICK.map(([p, q]) => [p, q]);
    const strip = (wide) => {
      ctx.beginPath();
      for (const [from, to] of [[p0, p1], [p1, p2]]) {
        const d = Math.hypot(to[0] - from[0], to[1] - from[1]);
        const [ex, ey] = [(to[0] - from[0]) / d, (to[1] - from[1]) / d];
        const [n, half] = [12, wide / 2];
        const edge = (side) => Array.from({ length: n + 1 }, (_, i) => { const f = lerp(-half * 0.8, d + half * 0.8, i / n); return at(from[0] + ex * f - ey * half * side, from[1] + ey * f + ex * half * side); });
        [...edge(1), ...edge(-1).reverse()].forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
        ctx.closePath();
      }
    };
    for (const [wide, col, alpha] of [[0.33, '#2aa9dc', 0.2], [0.26, '#2fb2e2', 0.34], [0.195, '#57cef0', 0.7 * (1 - 0.6 * u)], [0.145, '#8ae4fa', 0.8 * (1 - 0.7 * u)], [0.085, '#d6f8ff', 0.85 * (1 - u) ** 1.6]]) {
      if (alpha <= 0.02) continue;
      ctx.save();
      ctx.globalAlpha *= alpha;
      ctx.fillStyle = col;
      strip(wide * (1 + 0.5 * u));
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }
}
/** The two rows of benches before the lens: the plates of station 3 in the dark, with an edge of lamplight that runs over their tops */
const nightBench = (i) => memo(`2.38 bench ${i}`, () => {
  const { plate: make, px } = lectBenches[i];
  const day = make();
  const [pic, own] = canvas(day.width, day.height);
  own.drawImage(day, 0, 0);
  const [w, bend] = [pic.width, 0.16 * px];
  const lampX = w / 2 + HALL.lamp[0] * px;
  own.globalCompositeOperation = 'source-atop';
  own.fillStyle = gradR(own, lampX, 40, 2.6 * px, [0, 'rgba(7,5,28,.5)'], [0.5, 'rgba(7,5,28,.66)'], [1, 'rgba(7,5,28,.78)']);
  own.fillRect(0, 0, pic.width, pic.height);
  // the lamp shines over the edge of the row
  own.save();
  own.translate(lampX, 40 + bend);
  own.scale(1, 0.2);
  own.fillStyle = gradR(own, 0, 0, 1.9 * px, [0, `rgba(255,150,104,${i ? 0.2 : 0.34})`], [0.45, `rgba(214,96,110,${i ? 0.1 : 0.17})`], [1, 'rgba(150,60,120,0)']);
  own.fillRect(-w, -4 * px, 2 * w, 12 * px);
  own.restore();
  own.globalCompositeOperation = 'source-over';
  const g = own.createLinearGradient(0, 0, w, 0);
  for (const [p, a] of [[0, 0.02], [0.3, 0.16], [0.56, 0.85], [0.7, 0.4], [1, 0.05]]) g.addColorStop(p, `rgba(255,190,116,${a * (i ? 0.62 : 1)})`);
  line(own, Array.from({ length: 41 }, (_, j) => [(w * j) / 40, 40 + bend * (1 - (j / 20 - 1) ** 2)]), g, 0.012 * px);
  return freeze(pic);
});
export function hallBenches(ctx, C) {
  lectBenches.forEach((bench, i) => {
    const [x, y, k, far] = C.p(0, bench.Y, bench.Z);
    if (far < 0.4 || y > H + 60) return;
    const pic = nightBench(i);
    const s = k / bench.px;
    ctx.drawImage(pic, x - (pic.width / 2) * s, y - 40 * s, pic.width * s, pic.height * s);
    // below its plate the row goes on into the dark
    const low = y - 40 * s + pic.height * s;
    if (low < H) { ctx.fillStyle = '#05041a'; ctx.fillRect(-60, low - 1, W + 120, H - low + 60); }
  });
}
/** One of the lamps of the hall, switched off, close to the lens: a dark dome that catches a little light on its rim. (x, y, z) = the middle of its rim */
export function hallPendant(ctx, C, x, y, z, on = 1) {
  const [px, py, k, far] = C.p(x, y, z);
  if (far < 0.25 || px < -0.4 * k || px > W + 0.4 * k || py < -0.08 * k || py > H + 0.6 * k) return;
  const pic = soft('2.37 pendant', 620, 560, (c) => {
    line(c, [[310, -20], [310, 250]], '#04031a', 13);
    fill(c, rrect(280, 210, 60, 70, 12), '#07051f');
    const dome = poly([[60, 490], ...Array.from({ length: 21 }, (_, i) => [310 - 250 * Math.cos((i / 20) * Math.PI), 490 - 230 * Math.sin((i / 20) * Math.PI) ** 0.8]), [560, 490]]);
    fill(c, dome, grad(c, 60, 0, 560, 0, '#1a1238', [0.4, '#0b0826'], [1, '#050418']));
    fill(c, ell(310, 490, 250, 34), '#120b2c');
    c.lineWidth = 7;
    c.strokeStyle = grad(c, 60, 0, 560, 0, '#ffbe78', [0.45, 'rgba(210,130,90,.55)'], [1, 'rgba(120,70,90,.15)']);
    c.beginPath();
    c.ellipse(310, 490, 250, 34, 0, 0, Math.PI);
    c.stroke();
  }, 5, 2);
  const s = k / 1000;
  ctx.save();
  ctx.globalAlpha *= 0.35 + 0.65 * on;
  ctx.drawImage(pic, px - 310 * s, py - 490 * s, 620 * s, 560 * s);
  ctx.restore();
}
/** His height from crown to sole, in the units of manBack */
export const MANH = 797;
/** The holes of the sponge: a table of chance, 0…1, always the same */
const HOLES = (() => { const random = prng(9907); return Array.from({ length: 1009 }, () => random()); })();
const rn = (i) => HOLES[((i % 1009) + 1009) % 1009];
export function sponge(ctx, x, y, k, a = 0, t = 0, press = 0) {
  const w = 13.4 * k, h = 8.8 * k * (1 - .1 * press), M = (p) => xf(p, { x, y, s: 1, r: a }), sh = blob(M([[-w, -h * .72], [-w * .5, -h], [w * .5, -h * .97], [w, -h * .7], [w * 1.03, h * .2], [w * .94, h * .82], [w * .3, h], [-w * .55, h * .98], [-w, h * .74], [-w * 1.03, -h * .1]]), .8);
  drop(ctx, sh, 1.2 * k, 1.8 * k, '#060a28', .5); solid(ctx, sh, { fill: '#c99a62', light: [.5, .75], lit: '#ffdf9e', litW: 6 * k, shade: '#7a5136', shadeW: 8 * k }); clipTo(ctx, sh, () => { for (let i = 0; i < 30; i++) { const q = M([[w * (rn(i * 3 + 11) * 2 - 1) * .92, h * (rn(i * 3 + 12) * 2 - 1) * .88]])[0], r = (.28 + .8 * rn(i * 3 + 13) ** 2) * k; fill(ctx, ell(q[0], q[1], r, r * .8), i % 3 ? '#9a6c44' : '#74492f'); } }); wire(ctx, sh, '#ffe8b8', Math.max(1, .28 * k), .5);
}

// ---------- the man on the ladder, whole figure from behind: 797 units from crown to sole, (0, 0) = his collar ----------
/**
 * o = { collar: [x, y], s: px per unit, lean (radians, < 0 to the left), hips: how far the hips hang beside the collar line, hand: [x, y] of the sponge, grip: [x, y] where the right hand holds on,
 * feet: [[x, y], [x, y]], press 0…1, head, turn (−1 looks left), lights, flat: one colour for everything = his shadow }
 */
export function wiper(ctx, t, o) {
  const { collar: [x, y], s, lean = 0, flat = null } = o;
  const m = { ...TWEED, lit: '#ecb684' };
  const legs = { fill: '#222a62', lit: '#a693b4', shade: '#090d2e' };
  const lights = o.lights ?? [[-0.75, 0.6, '#ffb866', 0.95], [0.5, -0.8, '#5f7fd0', 0.35]];
  const [main, edge] = lights;
  const body = (a, c) => xf([[a, c - 2.2 * breath(t)]], { x, y, s, r: lean })[0];
  const part = (shape, stuff, w = 1) => {
    if (flat) { fill(ctx, shape, flat); return; }
    solid(ctx, shape, { fill: stuff.fill, light: [main[0], main[1]], lit: stuff.lit, litW: 26 * s * w, litA: 0.75, shade: stuff.shade, shadeW: 36 * s * w, shadeA: 0.9, rim: main[2], rimW: Math.max(1, 2.2 * s), rimA: 0.95 * main[3] });
    if (!edge) return;
    clipTo(ctx, shape, () => {
      ctx.globalAlpha *= 0.8 * edge[3];
      ctx.beginPath();
      ctx.rect(-6000, -6000, 14000, 14000);
      const v = Math.max(1, 1.8 * s) / Math.hypot(edge[0], edge[1]);
      shape(ctx, -edge[0] * v, -edge[1] * v);
      ctx.fillStyle = edge[2];
      ctx.fill('evenodd');
    });
  };
  // legs: hips under the jacket, each foot where it stands or swings
  o.feet.forEach((foot, i) => {
    const side = i ? 1 : -1;
    const hip = body(side * 46, 296);
    const ankle = [foot[0], foot[1] - 30 * s];
    const bend = ik(hip[0], hip[1], ankle[0], ankle[1], 176 * s, 172 * s, side > 0 ? -1 : 1);
    const knee = [lerp((hip[0] + ankle[0]) / 2 + side * 9 * s, bend.j[0], 0.3), bend.j[1]];
    part(limb([hip, knee, ankle], [55 * s, 43 * s, 34 * s], { capB: 0.3, n: 16 }), legs, 0.9);
    const wide = flat ? 1.5 : 1;                                 // his shadow needs shoes one can see
    part(blob([[foot[0] - 34 * s * wide, foot[1] - 4 * s, 1], [foot[0] - 32 * s * wide, foot[1] - 34 * s], [foot[0], foot[1] - 44 * s], [foot[0] + 32 * s * wide, foot[1] - 34 * s], [foot[0] + 34 * s * wide, foot[1] - 4 * s, 1], [foot[0], foot[1] + s]], 0.8), { fill: '#0d1238', lit: '#6a7bc0', shade: '#04061a' }, 0.6);
  });
  const arm = (side, to, bend) => {
    const shoulder = body(side * 96, 52);
    const far = Math.hypot(to[0] - shoulder[0], to[1] - shoulder[1]) / s;
    // a stretched arm: the shoulder blade goes along. A shadow is as long as it has to be
    const long = flat ? Math.max(1, far / 258) : clamp((far - 230) / 60) * 0.1 + 1;
    const q = ik(shoulder[0], shoulder[1], to[0], to[1], 142 * s * long, 124 * s * long, bend);
    const turn = Math.atan2(q.e[1] - q.j[1], q.e[0] - q.j[0]);
    return { shoulder, elbow: q.j, wrist: q.e, turn };
  };
  const sleeve = ({ shoulder, elbow, wrist }) => {
    part(limb([shoulder, elbow, wrist], [37 * s, 32 * s, 25 * s], { capB: 0.3, n: 18 }), m);
    if (flat) return;
    const [dx, dy] = [wrist[0] - elbow[0], wrist[1] - elbow[1]];
    const d = Math.hypot(dx, dy) || 1;
    const [nx, ny] = [(-dy / d) * 23 * s, (dx / d) * 23 * s];
    const cuff = [wrist[0] - (dx / d) * 9 * s, wrist[1] - (dy / d) * 9 * s];
    line(ctx, [[cuff[0] + nx, cuff[1] + ny], [cuff[0] - nx, cuff[1] - ny]], m.seam, 3 * s, { a: 0.6 });
  };
  const skin = (shape, w = 12) => solid(ctx, shape, { fill: TAN.fill, light: [main[0], main[1]], lit: TAN.lit, litW: w * s, shade: TAN.shade, shadeW: 1.4 * w * s, rim: '#ffcf8a', rimW: Math.max(1, 1.8 * s), rimA: 0.8 });
  /** The hand flat on the sponge: x runs along the forearm, four fingers spread over the pores, the thumb above */
  const palm = ({ wrist, turn }) => {
    const at = (points) => xf(points, { x: wrist[0], y: wrist[1], s, r: turn });
    if (flat) { const p = at([[44, 0]])[0]; fill(ctx, ell(p[0], p[1], 34 * s, 30 * s), flat); return; }
    for (const [y0, y1, x1] of [[-17, -27, 92], [-6, -9, 101], [6, 8, 99], [16, 23, 88]]) {
      const [p, q] = at([[46, y0], [x1, y1]]);
      line(ctx, [p, q], TAN.shade, 14.5 * s);
      line(ctx, [p, q], TAN.fill, 11.5 * s);
    }
    skin(blob(at([[-6, -17], [26, -25], [54, -25], [64, -6], [62, 14], [50, 24], [20, 22], [-6, 17]]), 0.9));
    skin(limb(at([[16, -14], [34, -36], [54, -46]]), [11 * s, 9 * s, 7 * s], { n: 8 }), 6);
  };
  /** A fist round a rung, seen from the back of the hand: the knuckles lie on the wood */
  const fist = ([x0, y0], turn) => {
    const at = (points) => xf(points, { x: x0, y: y0, s, r: turn });
    if (flat) { fill(ctx, ell(x0, y0 + 6 * s, 26 * s, 28 * s), flat); return; }
    skin(blob(at([[-23, -14], [-12, -20], [2, -21], [15, -18], [24, -10], [25, 10], [17, 34], [-14, 36], [-25, 12]]), 0.9));
    for (const x of [-11, 1, 12]) line(ctx, at([[x, -19], [x * 0.92, -2]]), TAN.dark, Math.max(0.8, 2.2 * s), { a: 0.6 });
  };
  const right = arm(1, [o.grip[0], o.grip[1] + 30 * s], o.gripBend ?? 1);
  if (o.gripBehind) sleeve(right);
  fist(o.grip, clamp(right.turn + Math.PI / 2, -0.7, 0.7));
  // the sponge lies where it has to be, the wrist one hand before it
  let left = arm(-1, o.hand, o.bend ?? 1);
  for (let i = 0; i < 3; i++) left = arm(-1, [o.hand[0] - Math.cos(left.turn) * 62 * s, o.hand[1] - Math.sin(left.turn) * 62 * s], o.bend ?? 1);
  {
    const p = [left.wrist[0] + Math.cos(left.turn) * 62 * s, left.wrist[1] + Math.sin(left.turn) * 62 * s];
    if (flat) fill(ctx, ell(p[0], p[1], 60 * s, 46 * s), flat);
    else sponge(ctx, p[0], p[1], 5.9 * s, (left.turn + Math.PI) * 0.3, t, o.press ?? 0);
  }
  palm(left);
  sleeve(left);
  // back, neck, collar, ears, head: cropped hair with a straight neckline
  const back = (points) => points.map(([a, c, corner = 0]) => [...body(a, c), corner]);
  const jacket = blob(back([[-24, -22], [-40, 2], [-66, 15], [-103, 31], [-121, 63], [-113, 140], [-108, 215], [-116, 332, 1], [-40, 338], [40, 338], [116, 332, 1], [108, 215], [113, 140], [121, 63], [103, 31], [66, 15], [40, 2], [24, -22]]), 0.9);
  const tilt = lean + (o.head ?? 0) * 1.4;
  const turned = (o.turn ?? 0) * 7;
  const neck = body(0, -40);
  const bow = o.bow ?? 0;                                         // he lets his head sink: from behind it gets shorter and lower
  const skull = (points) => xf(points.map(([a, c]) => [a + turned * clamp((-c - 40) / 90), (c + 40) * (1 - 0.13 * bow) + 13 * bow]), { x: neck[0], y: neck[1], s, r: tilt }).map(([a, c], i) => [a, c, points[i][2] ?? 0]);
  const hair = blob(skull([[0, -157], [29, -151], [47, -131], [54, -103], [51, -80], [43, -63], [31, -52, 1], [0, -48], [-31, -52, 1], [-43, -63], [-51, -80], [-54, -103], [-47, -131], [-29, -151]]), 0.95);
  if (flat) {
    fill(ctx, jacket, flat);
    fill(ctx, hair, flat);
    line(ctx, [neck, body(0, 10)], flat, 56 * s);
    return;
  }
  part(blob([...back([[-27, -14], [-42, 8]]), ...back([[42, 8], [27, -14]]), ...skull([[25, -64], [-25, -64]])], 0.6), TAN, 0.7);
  part(jacket, m, 1.9);
  const seam = (points, w, a) => line(ctx, curveOpen(points.map(([p, q]) => body(p, q)), 6), m.seam, w * s, { a });
  seam([[0, 34], [1, 160], [0, 300]], 1.9, 0.55);
  seam([[-112, 76], [-60, 61], [0, 58], [60, 61], [112, 76]], 1.9, 0.5);
  seam([[-104, 218], [-50, 226], [0, 228], [50, 226], [104, 218]], 1.7, 0.4);
  seam([[-1, 258], [-3, 300], [-9, 338]], 2.6, 0.8);
  part(blob(back([[-44, 9], [-38, -7], [-24, -15], [0, -17], [24, -15], [38, -7], [44, 9], [24, 15], [0, 18], [-24, 15]]), 0.95), { fill: mixc(m.fill, m.lit, 0.3), lit: m.lit, shade: m.shade }, 0.5);
  for (const side of [-1, 1]) {
    const w = side * (o.turn ?? 0);
    skin(blob(skull([[side * 47, -101], [side * (57 - w * 3), -104], [side * (61 - w * 4), -92], [side * (57 - w * 3), -76], [side * 48, -70]]), 1), 7);
  }
  part(hair, { fill: '#1a1a3e', lit: '#7a6078', shade: '#0a0b26' }, 1.1);
  const strand = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU;
    strand.push([12, 26, 40].map((r, j) => skull([[4 + Math.cos(a + j * 0.25) * r * 0.82, -126 + Math.sin(a + j * 0.25) * r * (Math.sin(a) > 0 ? 1.6 : 0.6)]])[0]));
  }
  ctx.beginPath();
  for (const points of strand) points.forEach(([p, q], i) => (i ? ctx.lineTo(p, q) : ctx.moveTo(p, q)));
  ctx.lineWidth = Math.max(0.7, 1.5 * s);
  ctx.strokeStyle = rgba('#5a4f78', 0.5);
  ctx.stroke();
}

// =====================================================================================================================
// THE ABYSS (2.35, 2.36): two cliffs at night, the question on the far one, a ladder that grows across. Units as on his slate (a man = 150):
// X along the canyon, Y up, Z across it. The near edge lies at Z = 0, the far one at Z = GL, the ladder at X = 0. The question is the only lamp, until the machine comes
// =====================================================================================================================
export const GL = 1100, GP = 634 / 25, SIGN = 330;             // width of the canyon, distance of two rungs, height of the question
export const DEEP = '#0b1340';                                 // straight down there is only this dark
export const ASKAT = [0, 12 + SIGN / 2, GL + 64];              // the middle of the question
/** The terraces of the rock: [height, how far each stands out into the canyon] */
const TERRACES = [[0, 0], [-24, 13], [-190, 50], [-440, 120], [-820, 220], [-1500, 360]];
/** Both shores with all their terraces: the same stations along X on every terrace, close together near the ladder, wide apart far away */
const SHORES = [0, 1].map((far) => {
  const random = prng(far ? 771 : 417);
  const along = (sign, end) => {
    const xs = [];
    let [x, step] = [sign * 8, 17];
    while (Math.abs(x) < end) {
      xs.push(x);
      x += sign * step * (0.45 + 1.1 * random());
      step *= 1.075;
    }
    return xs;
  };
  const xs = [-12500, ...along(-1, 11800).reverse(), ...along(1, 3200)];
  const bay = (x, level) => {
    const away = Math.min(1, (Math.abs(x) / 520) ** 1.4);
    const wide = far ? 165 * Math.sin(x / 760 + 0.9) + 70 * Math.sin(x / 243 + 2.2) + 420 * Math.sin(x / 2900 + 0.4) : 120 * Math.sin(x / 610 + 2.1) + 46 * Math.sin(x / 205 + 0.5) + 380 * Math.sin(x / 3100 + 2.2);
    return away * wide * (1 + 0.12 * level);
  };
  return TERRACES.map(([y, out], level) => xs.map((x) => {
    const rough = (level > 1 ? 17 : far ? 13 : 6) + 26 * Math.min(1, Math.abs(x) / 700);
    // our side is a spur of rock: right of the ladder the edge falls back towards us
    const spur = far ? 0 : -7 * Math.exp(-((x / 60) ** 2)) - (x > 20 ? 900 * (1 - Math.exp(-(((x - 20) / 330) ** 1.15))) : 0);
    const into = out + (far || x < 20 ? bay(x, level) : 0) + rough * (random() - 0.5) * 1.5 + spur;
    // far away the canyon closes: both edges meet in the middle
    const z = lerp(far ? GL - into : into, GL / 2, clamp((-x - 6000) / 6500) ** 1.6);
    return { x: x + (level > 1 ? 7 * (random() - 0.5) : 0) + (!far && x > 20 ? 0.8 * out : 0), y, z, dice: random(), slope: (0.08 + 0.1 * random()) * (far ? -1 : 1) };
  }));
});
const NIGHTROCK = ['#1e2a72', '#0e1549'];
const rockTint = (dark, warm, cold) => {
  let col = dark;
  if (warm > 0.01) col = mixc(col, warm < 0.45 ? mixc('#4a2a58', '#a55a50', warm / 0.45) : mixc('#a55a50', '#ffd596', (warm - 0.45) / 0.55), Math.min(1, warm * 2.4));
  if (cold > 0.01) col = mixc(col, cold < 0.45 ? mixc('#1b4b92', '#2f9fcb', cold / 0.45) : mixc('#2f9fcb', '#d6f7ff', (cold - 0.45) / 0.55), Math.min(1, cold * 2.4));
  return col;
};
/** How much of a lamp lies on a piece of rock. under = a wall below an edge: a lamp that stands on the plateau behind it does not reach it */
const rockLight = (lamps, x, y, z, nx, ny, nz, under = false) => {
  let [warm, cold] = [0, 0];
  for (const lamp of lamps) {
    if (under && lamp.at[2] > z - 4) continue;
    const v = arrives(lamp, x, y, z, nx, ny, nz);
    if (lamp.col === 'cyan') cold += v; else warm += v;
  }
  return [Math.min(1, warm), Math.min(1, cold)];
};
/**
 * One wall of the canyon with its terraces, painted from far to near. far = 1: the wall under the question, 0: our side (only visible once the camera hangs over the canyon).
 * lamps as in arrives (col 'cyan' = the machine) · haze = colour of the depth
 */
export function rockWall(ctx, C, far, lamps, { haze = '#1c2a74', dim = 1 } = {}) {
  const shore = SHORES[far];
  const n = shore[0].length;
  const tops = shore.map((row) => row.map(({ x, y, z }) => C.p(x, y, z)));
  const feet = shore.slice(0, -1).map((row, level) => row.map(({ x, z, slope }) => { const deep = TERRACES[level + 1][0]; return C.p(x, deep, z + slope * (TERRACES[level][0] - deep)); }));
  // far things first: the stations run along X, the camera stands somewhere beside them
  const order = Array.from({ length: n - 1 }, (_, i) => i).sort((a, b) => Math.abs(shore[0][b].x - C.at[0]) - Math.abs(shore[0][a].x - C.at[0]));
  const seen = (points) => {
    if (points.some((p) => p[3] <= C.closest * 1.5)) return false;
    const [xs, ys] = [points.map((p) => p[0]), points.map((p) => p[1])];
    return Math.max(...xs) > -20 && Math.min(...xs) < W + 20 && Math.max(...ys) > -20 && Math.min(...ys) < H + 20;
  };
  const turn = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  /** Neighbours overlap by half a pixel, so no seam shows between them */
  const wider = (points) => {
    const [mx, my] = [0, 1].map((axis) => points.reduce((sum, p) => sum + p[axis], 0) / points.length);
    return points.map(([x, y]) => [x + 0.7 * Math.sign(x - mx), y + 0.5 * Math.sign(y - my)]);
  };
  const edges = [];
  const cracks = [];
  for (const i of order) {
    for (let level = 0; level < feet.length; level++) {
      const [one, two] = [shore[level][i], shore[level][i + 1]];
      const [y0, y1] = [TERRACES[level][0], TERRACES[level + 1][0]];
      const depth = clamp(-y0 / 700);
      const away = 1 - Math.exp(-Math.max(0, tops[level][i][3] - 900) / 4200);
      const base = mixc(mixc(NIGHTROCK[0], NIGHTROCK[1], clamp(depth * 1.2 + 0.4 * (one.dice - 0.5))), haze, 0.55 * away * (1 - 0.6 * depth));
      const long = Math.hypot(two.x - one.x, two.z - one.z) || 1;
      const [nx, nz] = far ? [(two.z - one.z) / long, -(two.x - one.x) / long] : [-(two.z - one.z) / long, (two.x - one.x) / long];
      const [mx, mz] = [(one.x + two.x) / 2, (one.z + two.z) / 2];
      // the wall
      const wall = [tops[level][i], tops[level][i + 1], feet[level][i + 1], feet[level][i]];
      const front = far ? turn(wall[0], wall[1], wall[2]) > 0 : turn(wall[0], wall[1], wall[2]) < 0;
      if (front && seen(wall)) {
        const [w0, c0] = rockLight(lamps, mx, y0 - 8, mz, nx, 0.12, nz, far === 1);
        const [w1, c1] = rockLight(lamps, mx, y1, mz, nx, 0.12, nz, far === 1);
        const [top, low] = [Math.min(wall[0][1], wall[1][1]), Math.max(wall[2][1], wall[3][1])];
        const rough = 0.78 + 0.44 * two.dice;
        const turned = clamp(0.5 + 0.9 * (far ? nx : -nx) + 0.35 * (one.dice - 0.5));
        const stone = mixc(mixc(base, '#0a0f3c', 0.5), mixc(base, '#3c4ea6', 0.42 * (1 - depth)), turned);
        fill(ctx, poly(wider(wall)), grad(ctx, 0, top, 0, low + 0.01, rockTint(mixc(stone, '#5a6cc8', 0.22 * (1 - depth)), w0 * rough, c0 * rough * dim), [0.14, rockTint(stone, w0 * 0.8 * rough, c0 * 0.86 * rough * dim)], [0.75, rockTint(mixc(stone, DEEP, 0.72), lerp(w0, w1, 0.7) * 0.6 * rough, lerp(c0, c1, 0.7) * 0.66 * rough * dim)], [1, rockTint(mixc(stone, DEEP, 0.86), w1 * 0.55 * rough, c1 * 0.6 * rough * dim)]));
      }
      // layers and cracks in the stone, as long as one is close enough to see them
      if (front && y0 - y1 > 60 && wall[0][2] > 0.45 && seen(wall)) {
        for (const [v, on] of [[0.13, 1], [0.31, one.dice > 0.3], [0.55, two.dice > 0.45]]) if (on) cracks.push([0, 1 - depth, [lerp(wall[0][0], wall[3][0], v), lerp(wall[0][1], wall[3][1], v + 0.02 * one.dice)], [lerp(wall[1][0], wall[2][0], v), lerp(wall[1][1], wall[2][1], v + 0.02 * two.dice)]]);
        if (one.dice > 0.4) cracks.push([1, 1 - depth, wall[0], [lerp(wall[0][0], wall[3][0], 0.75 * two.dice), lerp(wall[0][1], wall[3][1], 0.75 * two.dice)]]);
      }
      // the terrace at its foot
      const ledge = [feet[level][i], feet[level][i + 1], tops[level + 1][i + 1], tops[level + 1][i]];
      if (level + 1 < shore.length && C.at[1] > y1 && seen(ledge)) {
        const [w, c] = rockLight(lamps, mx, y1, mz, 0, 1, 0);
        fill(ctx, poly(wider(ledge)), rockTint(mixc(mixc('#2a3a8c', '#111b56', clamp(-y1 / 1000)), haze, 0.5 * away), w * 0.9, c * dim));
        edges.push([tops[level + 1][i], tops[level + 1][i + 1], w, c, clamp(-y1 / 1300), away]);
      }
    }
  }
  for (const upright of [0, 1]) for (const strong of [0, 1]) {
    ctx.beginPath();
    for (const [kind, v, a, b] of cracks) if (kind === upright && (v > 0.6 ? 1 : 0) === strong) { ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
    ctx.strokeStyle = rgba(upright ? '#070a2c' : '#8fa2ee', (upright ? 0.5 : 0.16) * (strong ? 1 : 0.5));
    ctx.lineWidth = upright ? 2.2 : 1.4;
    ctx.stroke();
  }
  // the edge of every terrace catches the light
  const strokes = new Map();
  for (const [a, b, w, c, depth, away] of edges) {
    const k = Math.min(a[2], b[2]);
    const key = `${Math.round(w * 5)}|${Math.round(c * 5)}|${Math.round(depth * 4)}|${Math.max(1, Math.min(4, Math.round(1.6 * k)))}|${Math.round(away * 3)}`;
    if (!strokes.has(key)) strokes.set(key, { w, c, depth, away, k, lines: [] });
    strokes.get(key).lines.push([a, b]);
  }
  for (const { w, c, depth, away, k, lines } of strokes.values()) {
    ctx.save();
    ctx.globalAlpha *= (0.34 + 0.6 * Math.max(w, c)) * (1 - 0.7 * depth) * (1 - 0.6 * away);
    ctx.strokeStyle = rockTint('#7d92e4', w, c);
    ctx.lineWidth = Math.max(0.9, Math.min(4, 1.6 * k));
    ctx.beginPath();
    for (const [a, b] of lines) { ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
    ctx.stroke();
    ctx.restore();
  }
}
/** The outline of a plateau on the screen. far = 1: the one of the question */
export const plateau = (C, far) => C.face([...SHORES[far][0].map(({ x, y, z }) => [x, y, z]), [far ? 30000 : 3200, 0, far ? 60000 : -60000], [-60000, 0, far ? 60000 : -60000], [-60000, 0, GL / 2]]);
/** The upper edge as a line of light: how strong the question (warm) and the machine (cold) lie on it */
export function rimLine(ctx, C, far, lamps, wide = 2.6) {
  const row = SHORES[far][0];
  const points = row.map(({ x, y, z }) => C.p(x, y, z));
  for (let i = 0; i + 1 < points.length; i++) {
    const [a, b] = [points[i], points[i + 1]];
    if (a[3] < C.closest * 1.5 || b[3] < C.closest * 1.5 || Math.max(a[0], b[0]) < -20 || Math.min(a[0], b[0]) > W + 20 || Math.min(a[1], b[1]) > H + 20) continue;
    const [w, c] = rockLight(lamps, row[i].x, 0, row[i].z, 0, 0.6, far ? 0.4 : 0.8);
    line(ctx, [a, b], rockTint('#7288de', Math.min(1, w * 1.5), Math.min(1, c * 1.4)), Math.max(1, wide * Math.min(a[2], b[2])), { a: 0.3 + 0.65 * Math.min(1, 1.6 * Math.max(w, c)), cap: 'butt' });
  }
}
export const ROCKTONES = [[0, '#0d1446'], [0.1, '#1b1c56'], [0.26, '#47305e'], [0.48, '#96584f'], [0.72, '#dd9c58'], [0.9, '#ffd98e'], [1, '#fff0c0']];
export const COLDROCK = [[0, '#0d1446'], [0.1, '#142462'], [0.28, '#1e5590'], [0.52, '#2f93c0'], [0.78, '#8bdcf2'], [1, '#e2fbff']];
/** The machine's light over it, transparent where it does not reach */
export const COLDFALL = [[0, '#2aa0cc', 0], [0.1, '#2aa0cc', 0.12], [0.35, '#35b4dc', 0.42], [0.7, '#7fdcf2', 0.74], [1, '#e2fbff', 0.92]];

// ---------- stones and what they throw on the ground ----------
const STONES35 = (() => {
  const random = prng(935);
  const near = Array.from({ length: 60 }, () => ({ x: -620 + 760 * random(), z: -16 - 460 * random() ** 1.3, r: 3 + 11 * random() ** 3, dice: random() }));
  const far = Array.from({ length: 84 }, () => {
    const [angle, away] = [(-100 + 200 * random()) * RAD, 95 + 1050 * random() ** 1.25];
    return { x: away * Math.sin(angle), z: ASKAT[2] + away * Math.cos(angle) * (Math.abs(angle) > 1.4 ? 0.4 : 1), r: 4 + 17 * random() ** 2.4, dice: random() };
  });
  const free = ({ x, z, r }) => !(Math.abs(x) < 44 + r && z > -230 && z < 20) && !(x > -92 && x < 0 && z > -210 && z < 0);
  return [near.filter(free), far.filter(({ x, z }) => z > GL + 16 && !(Math.abs(x) < 70 && z < GL + 120))];
})();
/** The shadow of something thin on the ground, away from the question: base = [x, z], half its width, its height */
function longShade(C, x, z, half, high, [lx, ly, lz], end = 1500) {
  const far = Math.hypot(x - lx, z - lz) || 1;
  const [dx, dz] = [(x - lx) / far, (z - lz) / far];
  const long = Math.min(end, (far * high) / Math.max(4, ly - high));
  const wide = half * (1 + long / far);
  return C.face([[x - dz * half, 0, z + dx * half], [x + dz * half, 0, z - dx * half], [x + dx * long + dz * wide, 0, z + dz * long - dx * wide], [x + dx * long - dz * wide, 0, z + dz * long + dx * wide]]);
}
export function strewn(ctx, C, far, lamp, { col = '#0b1040', a = 0.8, cold = 0 } = {}) {
  const [lx, , lz] = lamp;
  const list = [...STONES35[far]].sort((one, two) => C.p(two.x, 0, two.z)[3] - C.p(one.x, 0, one.z)[3]);
  const shades = [];
  const bodies = [];
  for (const { x, z, r, dice } of list) {
    const p = C.p(x, 0, z);
    if (p[3] < C.closest * 4 || p[1] < -30) continue;
    const shade = longShade(C, x, z, r * 0.9, r * 1.25, [lx, 120, lz], 900);
    if (shade.length > 2) shades.push(shade);
    if (p[0] > -60 && p[0] < W + 60 && p[1] < H + 60 && r * p[2] > 1.2) bodies.push({ p, w: r * p[2], dice, x, z });
  }
  if (shades.length) {
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.fillStyle = col;
    ctx.beginPath();
    for (const shade of shades) { shade.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); }
    ctx.fill();
    ctx.restore();
  }
  for (const { p, w, dice, x, z } of bodies) {
    const to = C.p(x + (lx - x) * 0.05, 0, z + (lz - z) * 0.05);
    const side = Math.sign(to[0] - p[0]) || 1;
    const outline = [[p[0] - w, p[1] + w * 0.1], [p[0] - w * 0.8, p[1] - w * (0.5 + 0.4 * dice)], [p[0] - w * 0.1, p[1] - w * (1 + 0.3 * dice)], [p[0] + w * 0.75, p[1] - w * (0.75 - 0.3 * dice)], [p[0] + w, p[1] + w * 0.05], [p[0], p[1] + w * 0.28]];
    const lit = cold > 0.5 ? '#9fe8fb' : '#ffcf88';
    if (w < 11) {
      fill(ctx, poly(outline), '#1b2058');
      line(ctx, side > 0 ? [outline[2], outline[3], outline[4]] : [outline[2], outline[1], outline[0]], lit, Math.max(1.2, w * 0.22), { a: 0.85 });
      continue;
    }
    const shape = blob(outline, 0.7);
    solid(ctx, shape, { fill: '#1b2058', light: [0.75 * side, -0.6], lit, litW: w * 0.55, litA: 0.9, shade: '#0a0f3a', shadeW: w * 0.9, rim: lit, rimW: Math.max(1, w * 0.07), rimA: 0.9 });
  }
}

// ---------- the question itself ----------
/** The question as a lamp: middle (x, y), height h on the screen. left 0…1 = how much of it is still there. The same strokes as on his slate */
export function burningAsk(ctx, x, y, h, t, { left = 1, on = 1, haze = 1 } = {}) {
  const live = 1 + 0.025 * sway(t, 2, 2.2);
  if (haze > 0) {
    shine(ctx, x, y, 3.1 * h * live, '#a8502c', 0.5 * on * haze);
    shine(ctx, x, y, 1.55 * h * live, '#ff9f35', 0.62 * on * haze);
  }
  if (left <= 0) return;
  const lines = partList(QMARK.map((points) => points.map(([u, v]) => [x + (u - 0.26) * h, y + (v - 0.5) * h])), left);
  const w = 0.142 * h;
  chalk(ctx, lines, w * 1.05, '#ffc25e', 0.9 * on);
  chalk(ctx, lines, w * 0.74, '#fff3cc', on);
}

// ---------- the ladder: rung i lies at Z = i · GP, the first ones lie on the ground on our side ----------
export const railW = (z) => LAD.w * lerp(1.12, 0.92, clamp(z / LAD.top));
/**
 * from … to = its ends in Z · lit(i) → [0…1 amber, 0…1 cyan] light on rung i · at(side −1…1, z) → point on the screen, if it is on its way to the next picture
 * hall 0…1 = how far it already looks like hallLadder(): its rung i is rung i + 1 there, and 65 of its units are a metre
 */
export function abyssLadder(ctx, C, from, to, { shift = 0, lift = 0, lit = () => [0, 0], place = null, warm = 1, hall = 0 } = {}) {
  if (to <= from) return;
  const at = place ?? ((side, z) => C.p(side * railW(Math.max(0, z)), 2.4 + lift, z + shift));
  const near = C.closest * 2;
  const n = Math.max(4, Math.min(40, Math.ceil((to - from) / 26)));
  const zs = Array.from({ length: n + 1 }, (_, i) => lerp(from, to, i / n));
  const rungs = [];
  for (let i = Math.ceil((from + 3) / GP); i * GP < to; i++) rungs.push(i);
  const bars = rungs.map((i) => ({ i, a: at(-1, i * GP), b: at(1, i * GP), on: lit(i), u: clamp((to - i * GP) / (0.5 * GP)) }))
    .filter(({ a, b }) => a[3] > near && b[3] > near && Math.max(a[0], b[0]) > -40 && Math.min(a[0], b[0]) < W + 40 && Math.max(a[1], b[1]) > -40 && Math.min(a[1], b[1]) < H + 40)
    .map((bar) => { const m = [(bar.a[0] + bar.b[0]) / 2, (bar.a[1] + bar.b[1]) / 2]; return { ...bar, a: [lerp(m[0], bar.a[0], bar.u), lerp(m[1], bar.a[1], bar.u), bar.a[2]], b: [lerp(m[0], bar.b[0], bar.u), lerp(m[1], bar.b[1], bar.u), bar.b[2]] }; });
  // light that the rungs give off
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const { a, b, on: [gold, cyan] } of bars) {
    const v = Math.max(gold, cyan);
    if (v < 0.03) continue;
    const k = Math.max(a[2], b[2]);
    if (k > 2.5) rungGlow(ctx, a, b, cyan > gold ? '#1b8fc4' : '#e08a24', 23.4 * k, v);
    else for (const [w, alpha] of [[7, 0.34], [14, 0.2], [26, 0.1]]) line(ctx, [a, b], cyan > gold ? '#1b8fc4' : '#e08a24', w * k, { a: alpha * v });
  }
  ctx.restore();
  /** A rail in one piece: a strip that gets narrower with the distance. off, wide in units */
  const strip = (side, [ox, oy], wide, col, a = 1) => {
    const seen = zs.map((z) => at(side, z)).filter((p) => p[3] > near);
    if (seen.length < 2) return;
    const [one, two] = [[], []];
    seen.forEach((p, m) => {
      const [q, r] = [seen[Math.max(0, m - 1)], seen[Math.min(seen.length - 1, m + 1)]];
      const d = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1;
      const [nx, ny] = [-(r[1] - q[1]) / d, (r[0] - q[0]) / d];
      const half = Math.max(0.7, (wide / 2) * p[2]);
      one.push([p[0] + nx * half + ox * p[2], p[1] + ny * half + oy * p[2]]);
      two.push([p[0] - nx * half + ox * p[2], p[1] - ny * half + oy * p[2]]);
    });
    fill(ctx, poly([...one, ...two.reverse()]), a < 1 ? rgba(col, a) : col);
  };
  const rail = (side) => {
    strip(side, [0, 0], lerp(5, 5.72, hall), mixc(mixc('#1d1438', '#6f452f', warm), '#7a4e33', hall));
    strip(side, [-1.69 * hall, -1.4 * (1 - hall)], 1.7, mixc(mixc('#6f86d6', '#ffcf8c', warm), '#e0ad72', hall), lerp(0.95, 1, hall));
  };
  rail(-1);
  for (const { i, a, b, on: [gold, cyan] } of bars) {
    const k = Math.max(a[2], b[2]);
    let [wood, shine] = [mixc(mixc(mixc('#1d1438', '#6b4230', warm), '#c9791f', gold), '#37b6e0', cyan), mixc(mixc(mixc('#6f86d6', '#e9ae6c', warm), '#fff0c0', gold), '#dcf9ff', cyan)];
    if (hall > 0) {
      const light = clamp(lampOn(4, rungY(i + 1)) * 1.5 + 0.1);
      [wood, shine] = [mixc(wood, mixc(lampTint('#2c1a3c', '#7a4636', light), '#37b6e0', cyan), hall), mixc(shine, mixc(lampTint('#5a4468', '#ffc684', light), '#d8f8ff', cyan), hall)];
    }
    const dy = lerp(-1.1, 1.105, hall) * k;
    line(ctx, [a, b], wood, Math.max(1.3, lerp(4.2, 4.03, hall) * k));
    line(ctx, [[a[0], a[1] + dy], [b[0], b[1] + dy]], shine, Math.max(0.9, lerp(1.6, 1.3, hall) * k), { a: 0.95 });
  }
  rail(1);
  if (hall > 0) {                                              // at the board both rails lie on the rungs
    ctx.save();
    ctx.globalAlpha *= hall;
    rail(-1);
    ctx.restore();
  }
}

// ---------- the two men on their knees ----------
const DUSK = {
  tweed: { fill: '#3f2b45', lit: '#e09a5c', shade: '#1b1233', dark: '#120c28', seam: '#170f2c' },
  steel: { fill: '#26316e', lit: '#c99a86', shade: '#0f1540', dark: '#0a0e30', seam: '#0c1138' },
  legs: { fill: '#191e4c', lit: '#9a7478', shade: '#0a0e30', dark: '#080b28' },
  skin: { fill: '#7d4d55', lit: '#ffcf96', shade: '#35203f' },
  hair: { fill: '#14143a', lit: '#8f6660', shade: '#080922' },
  shoe: { fill: '#0b0f34', lit: '#7d6070', shade: '#05071f' },
};
/** Points of the kneeling man, his height standing = 100, facing right, the knee that rests on the ground below his hip */
function kneelsAt({ lean, reach, look, breathe }) {
  const hip = [-5, -27];
  const a = lean * RAD;
  const back = (along, off) => [hip[0] + along * Math.sin(a) + off * Math.cos(a), hip[1] - along * Math.cos(a) + off * Math.sin(a)];   // off > 0: towards his chest
  const shoulder = back(29 + breathe, 1);
  const neck = back(35 + breathe, 1.6);
  const nod = (lean * 0.55 - look * 34) * RAD;
  const head = [neck[0] + 8.6 * Math.sin(nod + 0.12), neck[1] - 8.6 * Math.cos(nod + 0.12)];
  return { hip, back, shoulder, neck, head, nod, reach };
}
/**
 * A man on one knee, facing right (dir −1: left), in the light of the question: h = his height if he stood.
 * lean = how far he bends forward in degrees · hand, hand2 = where his hands are, in hundredths of h from his foot point · look 0…1 = he lifts his head · glare = the bright edge towards the question · cold = [dx, dy, a]: the light of the machine
 */
export function kneeler(ctx, x, y, h, t, { wear = 'tweed', dir = 1, lean = 44, hand = [36, -14], hand2 = [40, -16], look = 0, ph = 0, light = [0.86, -0.4], glare = 1, cold = null, flat = null } = {}) {
  const k = h / 100;
  const m = DUSK[wear];
  const J = kneelsAt({ lean, look, breathe: 0.5 * breath(t, ph) });
  const V = (p) => [x + p[0] * k * dir, y + p[1] * k, ...(p[2] ? [p[2]] : [])];
  const L = [light[0] * dir, light[1]];
  const part = (shape, c, w = 1, more = {}) => {
    if (flat) return fill(ctx, shape, flat);
    solid(ctx, shape, { fill: c.fill, light: L, lit: c.lit, litW: 5.6 * k * w, litA: 0.82, shade: c.shade, shadeW: 8 * k * w, shadeA: 0.9, ...more });
    for (const [dx, dy, a, col, wide] of [[L[0], L[1], 0.9 * glare, '#ffd793', 0.62], ...(cold && cold[2] > 0.02 ? [[...cold, '#9feeff', 0.95]] : [])]) clipTo(ctx, shape, () => {
      const far = (wide * k) / (Math.hypot(dx, dy) || 1);
      ctx.globalAlpha *= a;
      ctx.beginPath();
      ctx.rect(-6000, -6000, 14000, 14000);
      shape(ctx, -dx * far, -dy * far);
      ctx.fillStyle = col;
      ctx.fill('evenodd');
    });
  };
  const arm = (to, far) => {
    const from = [J.shoulder[0] + (far ? 1.6 : -0.6), J.shoulder[1] + (far ? 0.6 : 2.2)];
    const q = ik(from[0], from[1], to[0], to[1], 17.4, 17, 1);
    const [dx, dy] = [q.e[0] - q.j[0], q.e[1] - q.j[1]];
    const d = Math.hypot(dx, dy) || 1;
    const [ux, uy] = [dx / d, dy / d];
    const palm = (a, b) => V([q.e[0] + ux * a - uy * b, q.e[1] + uy * a + ux * b]);
    part(blob([palm(-1.5, -2.5), palm(2.6, -2.9), palm(5.4, -2.2), palm(7, -0.2), palm(5.6, 2.1), palm(1.6, 2.9), palm(-1.5, 2.4)], 1), far ? { ...DUSK.skin, fill: '#5f3a49' } : DUSK.skin, 0.5);
    const c = far ? { ...m, fill: mixc(m.fill, m.shade, 0.5) } : m;
    part(limb([V(from), V(q.j), V([q.e[0] - ux * 0.8, q.e[1] - uy * 0.8])], [5.6 * k, 4.7 * k, 3.9 * k], { capB: 0.25 }), c, 0.85);
    if (!flat) line(ctx, [palm(-2.4, -3.4), palm(-2.4, 3.4)], m.seam, 0.7 * k, { a: 0.7 });
  };
  arm(hand2, true);
  // the leg in front: its foot stands, its knee points to the canyon
  part(limb([V([-2, -26]), V([18.5, -26.5]), V([19.5, -5])], [6.4 * k, 5.4 * k, 3.9 * k], { capB: 0.4 }), { ...DUSK.legs, fill: '#141842' }, 0.8);
  part(blob([[15.4, -5.6], [15.6, -8.4], [22, -8], [26, -4.2], [31.4, -2.6], [32, 0, 1], [15, 0, 1]].map(V), 0.8), DUSK.shoe, 0.5);
  // the leg he kneels on: the shin lies on the ground, the toes are bent
  part(limb([V([2.6, -4.7]), V([-12, -4.9]), V([-22, -5.4])], [4.9 * k, 4.6 * k, 3.6 * k], { capB: 0.4 }), DUSK.legs, 0.7);
  part(blob([[-20.6, -8.4], [-25, -9.4], [-29.4, -5.4], [-29.8, 0, 1], [-26, 0, 1], [-22.4, -2.4]].map(V), 0.8), DUSK.shoe, 0.5);
  part(limb([V([-5, -25]), V([2.4, -6])], [7.4 * k, 5.6 * k], { capB: 0.5 }), DUSK.legs, 0.9);
  // the jacket
  const { back } = J;
  const coat = [back(37, -3.4), back(31, -8.2), back(20, -10.6), back(9, -10.2), [-15.6, -25], [-16.8, -15.6, 1], [-5, -13.6], [6.6, -17.4, 1], back(5, 8.6), back(17, 9.4), back(27, 7.4), back(35, 4.6)];
  part(blob(coat.map(V), 0.95), m, 1.3, {
    inside: flat ? undefined : () => {
      const [p, q] = [V(back(33, -6)), V(back(8, 6))];
      speck(ctx, p[0], p[1], q[0], q[1], m.shade, 0.35);
      line(ctx, [back(34, -5), back(20, -5.6), back(6, -5), [-11, -14]].map(V), m.seam, 0.55 * k, { a: 0.7 });
      line(ctx, curveOpen([back(26, 6), back(16, 2.5), back(7, 3.5)].map(V), 6), m.seam, 0.5 * k, { a: 0.4 });
      line(ctx, curveOpen([back(12, 7), back(7, 1), [-9, -21]].map(V), 6), m.seam, 0.5 * k, { a: 0.45 });
    },
  });
  // neck, head, hair, ear, collar. No face: he looks away from us
  part(limb([V([J.neck[0] - 0.6, J.neck[1] + 2.4]), V([J.head[0] - 0.6, J.head[1] + 3])], [3.7 * k, 3.4 * k]), DUSK.skin, 0.5);
  const H9 = (points) => points.map(([u, v, w]) => { const [c, s] = [Math.cos(J.nod), Math.sin(J.nod)]; return V([J.head[0] + u * c - v * s, J.head[1] + u * s + v * c, w]); });
  part(blob(H9([[-1, -7.2], [4.4, -6.4], [6.7, -2.8], [7.1, -0.2], [8.3, 1.8], [7.1, 2.7], [6.8, 5], [4.4, 7.3], [0.6, 7.2], [-2.4, 4]]), 0.9), DUSK.skin, 0.7);
  part(blob(H9(wear === 'steel'
    ? [[5.8, -6.6], [2.6, -9.6], [-2.8, -10], [-7.8, -7.2], [-9.4, -1.6], [-8.2, 4], [-4.6, 6.6], [-1.2, 4.4], [0.6, 1], [3.6, -2.6]]
    : [[5.6, -6], [1.8, -8.6], [-4.4, -7.7], [-8, -2.8], [-7.6, 2.8], [-5, 6.4], [-2, 6.8], [-0.9, 3.2], [0.6, 0.4], [3.4, -2.6]]), 0.95), DUSK.hair, 0.8);
  if (!flat && k > 1.6) part(blob(H9([[-1.6, -0.6], [0.6, -1.4], [1.4, 0.4], [0.2, 2.6], [-1.4, 2.2]]), 1), DUSK.skin, 0.3);
  part(blob([back(33.4, -5.4), back(37.4, -3.6), back(37.6, 1), back(36, 5.4), back(33.2, 5.2), back(32.2, 0)].map(V), 0.9), { ...m, fill: mixc(m.fill, m.lit, 0.16) }, 0.5);
  arm(hand, false);
}
/** His shadow on the ground, away from the question: the outline itself, thrown flat. foot = [x, z] in space, high = his height */
export function kneelShade(ctx, C, [x, z], high, lean, { col = '#0a0e3a', a = 0.86, lamp = ASKAT } = {}) {
  const J = kneelsAt({ lean, look: 0, breathe: 0 });
  const { back } = J;
  const [cx, cy] = J.head;
  const outline = [[-30, 0], [-29, -9], [-17, -13], [-16, -25], back(9, -10), back(20, -10.6), back(31, -8), [cx - 8, cy + 2], [cx - 6, cy - 7], [cx + 2, cy - 9], [cx + 8, cy - 4], [cx + 6, cy + 7], back(33, 6), [30, -25], [40, -13], [39, -8], [25, -24], [23, -6], [32, 0]];
  const s = high / 100;
  const onGround = outline.map(([u, v]) => {
    const [px, py, pz] = [x + u * s * C.cw * 0.6, -v * s, z - u * s * C.sw * 0.6 + u * s * 0.5];
    const f = py / Math.max(6, lamp[1] - py);
    return [px + (px - lamp[0]) * f, 0, pz + (pz - lamp[2]) * f];
  });
  const shape = C.face(onGround);
  if (shape.length > 2) fill(ctx, poly(shape), rgba(col, a));
}

// ---------- air ----------
const PUFFS = [[-3400, -500, 560, 900], [-2100, -620, 560, 760], [-1100, -640, 600, 700], [-420, -640, 480, 620], [150, -640, 500, 580], [560, -740, 760, 640], [-150, -900, 620, 700]];
const puff = (col) => memo(`2.35 puff ${col}`, () => {
  const [pic, own] = canvas(720, 360);
  const random = prng(77);
  for (let i = 0; i < 14; i++) {
    const [x, y, r] = [360 + 210 * (random() - 0.5) * 1.6, 180 + 70 * (random() - 0.5), 55 + 45 * random()];
    own.save();
    own.translate(x, y);
    own.scale(1.7, 0.95);
    own.fillStyle = gradR(own, 0, 0, r, [0, rgba(col, 0.2)], [0.35, rgba(col, 0.13)], [0.7, rgba(col, 0.04)], [1, rgba(col, 0)]);
    own.fillRect(-r, -r, 2 * r, 2 * r);
    own.restore();
  }
  return freeze(pic);
});
/** Mist far down in the canyon. warm, cold = how much of the light of the question and of the machine (at [x, y, z]) lies on it */
export function abyssMist(ctx, C, t, { warm = 1, cold = null, a = 1 } = {}) {
  const flat = lerp(0.42, 1, Math.max(0, C.s));
  PUFFS.map(([x, y, z, r], i) => ({ x: x + 70 * sway(t, i * 1.7, 0.4), y, z, r, i })).sort((one, two) => C.p(two.x, two.y, two.z)[3] - C.p(one.x, one.y, one.z)[3]).forEach(({ x, y, z, r }) => {
    const p = C.p(x, y, z);
    if (p[3] < C.closest * 6) return;
    const [rx, ry] = [r * 1.5 * p[2], r * 0.75 * p[2] * flat];
    if (p[0] + rx < 0 || p[0] - rx > W || p[1] + ry < 0 || p[1] - ry > H || rx > 3600) return;
    const put = (col, alpha) => {
      if (alpha < 0.03) return;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha *= Math.min(1, alpha);
      ctx.drawImage(puff(col), p[0] - rx, p[1] - ry, 2 * rx, 2 * ry);
      ctx.restore();
    };
    // in eight steps from the blue of the night to the amber of the question: every step is one picture
    const gold = Math.round(8 * warm * Math.exp(-(((x - 60) / 900) ** 2))) / 8;
    put(mixc('#2c3f9c', '#7a5668', gold), 0.46 * a);
    if (cold) put('#2fa0cc', 0.62 * a * cold.power * Math.exp(-(((x - cold.at[0]) / 700) ** 2) - ((z - cold.at[2]) / 420) ** 2));
  });
}
/** The night over the far plateau, with the glow of the question on the haze and two rows of flat mountains */
export function abyssSky(ctx, C, t, { warm = 1, cold = 0, a = 1 } = {}) {
  const hy = C.q.cy - C.q.F * (C.s / Math.max(0.05, C.c));
  if (hy < -400) return;
  ctx.save();
  ctx.globalAlpha *= a;
  const low = mixc(mixc('#1b2566', '#5a3358', 0.75 * warm), '#1f5a94', 0.6 * cold);
  ctx.fillStyle = grad(ctx, 0, hy - 620, 0, hy + 20, '#0a1038', [0.45, '#111a54'], [0.8, mixc('#1a2668', low, 0.4)], [1, low]);
  ctx.fillRect(-60, -60, W + 120, hy + 90);
  K.stars(ctx, t, { a: 0.75 * a, hide: (x, y) => y > hy - 40 || Math.hypot(x - C.p(...ASKAT)[0], (y - C.p(...ASKAT)[1]) * 1.3) < 460 * warm });
  const s = C.p(0, 0, 6000);
  if (warm > 0.02) shine(ctx, s[0], hy, 1500, '#e0803a', 0.62 * warm, { flat: 0.3 });
  if (cold > 0.02) shine(ctx, s[0], hy, 1500, '#2f9fd0', 0.5 * cold, { flat: 0.3 });
  [[10500, 63, 520], [7600, 29, 330]].forEach(([far, seed, high], row) => {
    if (C.at[1] > high) return;   // from up here they lie below the horizon
    const random = prng(seed);
    const points = [];
    for (let angle = -150; angle < 90;) {
      const [w, h, gap] = [4 + 9 * random(), high * (0.35 + 0.65 * random()), 1 + 5 * random()];
      const at = (deg, y) => C.p(far * Math.sin(deg * RAD), y, far * Math.cos(deg * RAD));
      points.push(at(angle, 0), at(angle + 0.5, h * 0.72), at(angle + 1, h), at(angle + w - 1.2, h * 0.96), at(angle + w - 0.4, h * 0.6), at(angle + w, 0));
      angle += w + gap;
    }
    const kept = points.filter((p) => p[3] > 200);
    if (kept.length < 3) return;
    const [first, last] = [kept[0], kept[kept.length - 1]];
    fill(ctx, poly([[first[0], hy + 30], ...kept, [last[0], hy + 30]]), grad(ctx, 0, hy - 90, 0, hy + 10, mixc(row ? '#141b56' : '#1d2768', '#3a2350', 0.5 * warm), mixc(mixc(row ? '#1a2464' : '#28357e', '#8a4e58', 0.62 * warm), '#2a78ac', 0.4 * cold)));
  });
  ctx.restore();
}
/** Dust in the light, rising slowly out of the canyon */
const MOTES35 = (() => { const random = prng(3511); return Array.from({ length: 90 }, () => [-420 + 760 * random(), 340 * random(), -190 + 760 * random(), random(), random() * TAU]); })();
export function abyssDust(ctx, C, t, { warm = 1, cold = 0 } = {}) {
  const levels = Array.from({ length: 5 }, () => []);
  for (const [x, y, z, size, phase] of MOTES35) {
    const p = C.p(x + 14 * Math.sin(t * 0.6 + phase), ((y + t * (9 + 14 * size)) % 340) - 30, z + 10 * Math.sin(t * 0.43 + phase * 2));
    if (p[3] < 60 || p[0] < -10 || p[0] > W + 10 || p[1] < -10 || p[1] > H + 10) continue;
    const v = (0.35 + 0.65 * Math.max(0, Math.sin(t * (1.1 + size) + phase))) * clamp(1.5 - p[3] / 900, 0.25, 1);
    levels[Math.min(4, Math.floor(v * 5))].push([p[0], p[1], Math.min(4.5, (0.35 + 0.75 * size ** 2) * p[2])]);
  }
  levels.forEach((dots, i) => {
    if (dots.length) fill(ctx, (c) => { for (const [x, y, r] of dots) { c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU); } }, rgba(mixc('#ffdca0', '#c8f4ff', cold), ((i + 0.6) / 5) * Math.max(warm, cold)));
  });
}
/** What breaks off when the first rung lies: stones over the edge and a cloud of dust */
export function edgeFalls(ctx, C, since) {
  if (since < 0 || since > 1.6) return;
  const random = prng(2783);
  for (let i = 0; i < 26; i++) {
    const [side, out, up, size, late] = [random() - 0.5, random(), random(), random(), 0.12 * random()];
    const s = since - late;
    if (s < 0) continue;
    const [x, y, z] = [(side < 0 ? -1 : 1) * 24 + 40 * side, 4 + 95 * up * s - 400 * s * s, 2 + (50 + 200 * out) * s];
    if (y < -700) continue;
    const p = C.p(x, y, z);
    const r = (0.8 + 2.4 * size ** 2) * p[2];
    fill(ctx, poly([[p[0] - r, p[1]], [p[0] - r * 0.2, p[1] - r * 0.9], [p[0] + r, p[1] - r * 0.2], [p[0] + r * 0.3, p[1] + r * 0.8]]), i % 3 ? '#c98a5e' : '#4a3158');
  }
  const u = seg(since, 0, 1.3);
  if (u < 1) for (let i = 0; i < 9; i++) {
    const p = C.p((i % 2 ? 1 : -1) * (24 + 5 * i * u), 3 + 9 * E.outC(u) * ((i * 0.618) % 1), 2 + (i - 3) * 5 * E.outC(u));
    shine(ctx, p[0], p[1], (9 + 20 * E.outC(u)) * p[2], '#e8a469', 0.34 * (1 - u) ** 1.4, { flat: 0.55 });
  }
}
