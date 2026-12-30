// How the rooms are built. Every surface (wall, floor, ceiling) is painted once for the camera at rest, with its light worked out point by point.
// When the camera moves, the same painting is laid back onto the same surface, so grout, boards and light stay where they are and nothing slides.
import { canvas, clamp, form, freeze, H, memo, mix, plate, prng, stage, trace, W, withUnit } from '../../../../bausatz/index.mjs';
import { lightOf } from './home_light.mjs';

export const PAD = 220; // px painted beyond every edge of the frame: room for camera moves
const NEAR = 0.35; // metres in front of the lens where surfaces end
const [WIDE, HIGH] = [W + 2 * PAD, H + 2 * PAD];

/** A camera of the kit that also remembers cx. `move` is added to the view: { x: .3 } = 30 cm to the right, { d: -1 } = one metre closer. */
export function camera(view, move = {}) {
  const c = { x: 0, h: 1.5, d: 16, yh: 620, f: 1700, cx: W / 2, ...view };
  for (const [name, value] of Object.entries(move)) c[name] = (c[name] ?? 0) + value;
  return { ...stage(c), cx: c.cx };
}

// ── surfaces ──
// A surface is { side: 'back' | 'floor' | 'ceiling' | 'left' | 'right', at, u: [from, to], v: [from, to] } in metres.
// back: u = x, v = y, at = Z · floor and ceiling: u = x, v = Z, at = height · left and right: u = Z, v = y, at = x
const flat = (side) => side === 'floor' || side === 'ceiling';
const upright = (side) => side === 'left' || side === 'right';
const spot = ({ side, at }, u, v) => (flat(side) ? [u, at, v] : upright(side) ? [at, v, u] : [u, v, at]);
/** Screen point of (u, v) on a surface. What lies behind the lens is pulled in front of it, so floors may run through under the camera. */
export function onto(S, plane, u, v) {
  const [x, y, Z] = spot(plane, u, v);
  return S.pt(x, y, Math.max(Z, NEAR - S.d));
}
/** Rectangle from (u0, v0) to (u1, v1) on a surface as four screen points */
export const patch = (S, plane, u0, v0, u1, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]].map(([u, v]) => onto(S, plane, u, v));
const corners = (S, plane) => patch(S, plane, plane.u[0], plane.v[0], plane.u[1], plane.v[1]);
/** Which world point of a surface lies behind the screen point (px, py) */
function behind(S, { side, at }, px, py) {
  if (side === 'back') {
    const k = S.k(at);
    return [S.x + (px - S.cx) / k, S.h - (py - S.yh) / k, at];
  }
  const k = Math.max(1, flat(side) ? (py - S.yh) / (S.h - at) : (px - S.cx) / (at - S.x));
  const Z = S.f / k - S.d;
  return flat(side) ? [S.x + (px - S.cx) / k, at, Z] : [at, S.h - (py - S.yh) / k, Z];
}

// ── light ──
/**
 * The light that an opening (window, door) throws on a point: sum over n × n spots of it, weaker with the square of the distance and with the slant.
 * opening = { x: [from, to], y: [from, to], Z } in a back wall, it shines towards us. Returns (point, normal) → amount.
 */
export function throughOpening({ x, y, Z }, n = 4) {
  const spots = Array.from({ length: n * n }, (_, i) => [mix(...x, ((i % n) + 0.5) / n), mix(...y, (Math.floor(i / n) + 0.5) / n), Z]);
  const share = ((x[1] - x[0]) * (y[1] - y[0])) / (Math.PI * n * n);
  return (point, normal) => spots.reduce((sum, s) => {
    const way = s.map((value, i) => value - point[i]);
    const squared = way[0] ** 2 + way[1] ** 2 + way[2] ** 2 + 0.05;
    const falls = way[0] * normal[0] + way[1] * normal[1] + way[2] * normal[2];
    return falls > 0 && way[2] > 0 ? sum + (falls * way[2] * share) / squared ** 2 : sum;
  }, 0);
}
export const NORMAL = { back: [0, 0, -1], floor: [0, 1, 0], ceiling: [0, -1, 0], left: [1, 0, 0], right: [-1, 0, 0] };
/** Amount of light → 0..1, bright spots never burn out */
export const tone = (amount, gain = 1) => 1 - Math.exp(-amount * gain);
/** Metres from (x, y) to a rectangle on the same wall: for the shine around an opening */
export const besides = ({ x, y }, px, py) => Math.hypot(Math.max(x[0] - px, 0, px - x[1]), Math.max(y[0] - py, 0, py - y[1]));

// ── painting a surface ──
/** Fills a surface: value([x, y, Z]) → 0..1, coloured by stops like plate() of the kit */
export function paintSurface(ctx, S, plane, value, stops, options = {}) {
  const outline = corners(S, plane);
  const [left, right] = [Math.max(-PAD, Math.min(...outline.map(([x]) => x)) - 2), Math.min(W + PAD, Math.max(...outline.map(([x]) => x)) + 2)];
  const [top, bottom] = [Math.max(-PAD, Math.min(...outline.map(([, y]) => y)) - 2), Math.min(H + PAD, Math.max(...outline.map(([, y]) => y)) + 2)];
  if (right - left < 1 || bottom - top < 1) return;
  const picture = plate(right - left, bottom - top, (x, y) => value(behind(S, plane, left + x, top + y)), stops, options);
  form(ctx, outline, null, (c) => c.drawImage(picture, left, top));
}

/** All joints of a grid (tiles, boards) as one path: thin quads that get narrower with distance. du, dv = size of a cell, gap = width of a joint in metres. */
export function joints(ctx, S, plane, { du, dv, gap = 0.012, shift = 0 }) {
  const [[uA, uB], [vA, vB]] = [plane.u, plane.v];
  ctx.beginPath();
  if (du) for (let u = Math.ceil(uA / du) * du; u <= uB; u += du) trace(ctx, patch(S, plane, u - gap / 2 + shift, vA, u + gap / 2 + shift, vB));
  if (dv) for (let v = Math.ceil(vA / dv) * dv; v <= vB; v += dv) trace(ctx, patch(S, plane, uA, v - gap / 2 + shift, uB, v + gap / 2 + shift));
}

/** Calls each(outline, column, row, chance, chance) for every tile of a surface */
export function tiles(S, plane, { du, dv, seed = 7 }, each) {
  for (let j = Math.floor(plane.v[0] / dv); j * dv < plane.v[1]; j++) {
    for (let i = Math.floor(plane.u[0] / du); i * du < plane.u[1]; i++) {
      const random = prng(seed + 7919 * (i + 400) + 104729 * (j + 400));
      random();
      each(patch(S, plane, Math.max(plane.u[0], i * du), Math.max(plane.v[0], j * dv), Math.min(plane.u[1], (i + 1) * du), Math.min(plane.v[1], (j + 1) * dv)), i, j, random(), random());
    }
  }
}

/** A drawing on a surface that only shows where light falls: draw(ctx), masked in grain by value([x, y, Z]) 0..1 */
export function inLight(ctx, S, plane, value, draw, options = { grain: 0.5 }) {
  const [picture, c] = page('in light', WIDE, HIGH);
  c.translate(PAD, PAD);
  form(c, corners(S, plane), null, draw);
  const [mask, m] = page('in light, mask', WIDE, HIGH);
  m.translate(PAD, PAD);
  paintSurface(m, S, plane, value, [[0, '#ffffff', 0], [1, '#ffffff', 1]], options);
  c.globalCompositeOperation = 'destination-in';
  c.drawImage(mask, -PAD, -PAD);
  ctx.drawImage(picture, -PAD, -PAD);
}

/** Dark joints with a lit edge beside them */
export function grid(ctx, S, plane, cell, { dark = '#050926', depth = 0.55, lit, light }) {
  joints(ctx, S, plane, cell);
  ctx.save();
  ctx.globalAlpha = depth;
  ctx.fillStyle = dark;
  ctx.fill();
  ctx.restore();
  inLight(ctx, S, plane, light, (c) => {
    joints(c, S, plane, { ...cell, gap: cell.gap * 0.6, shift: cell.gap * 0.8 });
    c.fillStyle = lit;
    c.fill();
  });
}

// ── the finished painting and the camera ──
const pages = new Map();
/** A helper canvas that is used again in every frame, empty and at least this big: [canvas, ctx]. A new one per frame would fill the memory. */
export function page(name, width = W, height = H) {
  const old = pages.get(name);
  if (!old || old[0].width < width || old[0].height < height) pages.set(name, canvas(Math.max(width, old?.[0].width ?? 0), Math.max(height, old?.[0].height ?? 0)));
  else old[1].reset();
  return pages.get(name);
}

const KEEP = 14; // big paintings that stay in memory, the oldest one goes first
const kept = new Map();
export function painting(key, S, draw) {
  let picture = kept.get(key);
  kept.delete(key);
  if (!picture) {
    picture = withUnit(1, () => {
      const [made, ctx] = canvas(WIDE, HIGH);
      ctx.translate(PAD, PAD);
      draw(ctx, S);
      return freeze(made);
    });
    if (kept.size >= KEEP) kept.delete(kept.keys().next().value);
  }
  kept.set(key, picture);
  return picture;
}

/** A picture without a room around it, painted once per light: draw(c, L). `to` = { x, y, zoom } moves it around the centre of the frame. */
export function flatPicture(ctx, key, light, draw, { x = 0, y = 0, zoom = 1 } = {}) {
  for (const [lamp, colours, alpha] of lightOf(light).layers) {
    const picture = painting(`${key} ${lamp}`, null, (c) => draw(c, colours));
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.translate(W / 2 + x, H / 2 + y);
    ctx.scale(zoom, zoom);
    ctx.drawImage(picture, -W / 2 - PAD, -H / 2 - PAD);
    ctx.restore();
  }
}

const STRIP = 3; // screen px per strip, on surfaces that run away from us
const same = (S, S0) => ['x', 'h', 'd', 'yh', 'f', 'cx'].every((name) => Math.abs(S[name] - S0[name]) < 1e-6);
/** Lays a painting onto its surfaces, seen by the camera S. S0 = the camera it was painted with. */
function lay(ctx, picture, planes, S, S0) {
  if (same(S, S0)) {
    ctx.drawImage(picture, -PAD, -PAD);
    return;
  }
  for (const plane of planes) {
    form(ctx, corners(S, plane), null, (c) => {
      if (plane.side === 'back') {
        const zoom = S.k(plane.at) / S0.k(plane.at);
        const [left, top] = S.pt(S0.x + (-PAD - S0.cx) / S0.k(plane.at), S0.h - (-PAD - S0.yh) / S0.k(plane.at), plane.at);
        c.drawImage(picture, left, top, WIDE * zoom, HIGH * zoom);
        return;
      }
      const lying = flat(plane.side); // strips run across: rows on the floor, columns on a side wall
      const ends = corners(S, plane).map((point) => point[lying ? 1 : 0]);
      const [from, to] = [Math.max(-20, Math.min(...ends)), Math.min((lying ? H : W) + 20, Math.max(...ends))];
      const [near, away] = lying ? [S0.yh, S0.h - plane.at] : [S0.cx, plane.at - S0.x];
      for (let at = from; at < to; at += STRIP) {
        const until = Math.min(to, at + STRIP + 1); // one px over the next strip, against seams
        const [a, b] = [at, until].map((value) => S0.k(behind(S, plane, lying ? S.cx : value, lying ? value : S.yh)[2]));
        const [start, end] = [near + away * Math.min(a, b), near + away * Math.max(a, b)].sort((p, q) => p - q);
        const Z = S0.f / a - S0.d;
        const zoom = S0.f / ((a + b) / 2) / (S.f / S.k(S0.f / ((a + b) / 2) - S0.d)); // px on screen per px of the painting
        const thick = Math.max(0.5, end - start);
        if (lying) c.drawImage(picture, S0.cx + (S.x + (-40 - S.cx) / S.k(Z) - S0.x) * a + PAD, start + PAD, (W + 80) / zoom, thick, -40, at, W + 80, until - at);
        else c.drawImage(picture, start + PAD, S0.yh + (S0.h - S.h + (-40 - S.yh) / S.k(Z)) * a + PAD, thick, (H + 80) / zoom, at, -40, until - at, H + 80);
      }
    });
  }
}

// ── things that stand in the room, and their image in a wet floor ──
const FADE = 1024;
const fading = () => memo('home fading', () => plate(FADE, FADE, (x, y) => (1 - y / FADE) ** 1.4, [[0, '#ffffff', 0], [1, '#ffffff', 1]], { grain: 0.7, seed: 12 }));

/** What a wet floor shows of a thing that stands on the line y = ground: the same draw(ctx), upside down, gone after `reach` px. [x0, x1] = how wide it is. */
export function mirrorImage(ctx, [x0, x1], ground, reach, draw, alpha = 0.5) {
  const [width, height] = [Math.ceil(x1 - x0), Math.ceil(Math.min(reach, H + PAD - ground))];
  if (width < 2 || height < 2 || alpha <= 0) return;
  const [picture, c] = page('mirror', width, height);
  c.setTransform(1, 0, 0, -1, -x0, ground);
  draw(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalCompositeOperation = 'destination-in';
  c.drawImage(fading(), 0, 0, FADE, FADE, 0, 0, width, reach);
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.drawImage(picture, 0, 0, width, height, x0, ground, width, height);
  ctx.restore();
}

/**
 * The long shadow of a figure on the floor. lamp = [x, height, Z] in metres, behind the figure. who = { x, y, h, k } from figure(), draw(ctx) = the figure as it stands there.
 * Every row of the figure lands on its own line of the floor, so arms, coat and head are all in it. Clip it to the light it falls into.
 * under(ctx) paints the same floor without that light: the shadow shows it.
 */
export function floorShadow(ctx, S, lamp, who, draw, { under, colour = '#050926', alpha = 0.92 } = {}) {
  if (alpha <= 0) return;
  const Z0 = S.f / who.k - S.d;
  const tall = who.h * 1.3;
  const side = who.h * 0.75;
  const fine = Math.min(1, 700 / tall); // a shadow needs no detail
  const [width, height] = [Math.ceil(2 * side * fine), Math.ceil(tall * fine)];
  const [picture, c] = page('shadow figure', width, height);
  c.scale(fine, fine);
  c.translate(side - who.x, tall - who.y);
  draw(c);
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalCompositeOperation = 'source-in';
  c.fillStyle = colour;
  c.fillRect(0, 0, width, height);
  const cut = freeze(picture);
  const grazes = (Y) => { // how high above the floor the light grazes the figure that ends on the screen line Y
    const Z = S.f / Math.max(1e-3, (Y - S.yh) / S.h) - S.d;
    const share = (Z0 - Z) / (lamp[2] - Z);
    return [share, lamp[1] * share * who.k, S.k(Z)];
  };
  const [left, right] = [S.x + (who.x - side - S.cx) / who.k, S.x + (who.x + side - S.cx) / who.k];
  const [mask, m] = page('shadow', W / 2, H / 2);
  m.scale(0.5, 0.5);
  for (let Y = 2 * Math.round(S.Y(0, Z0) / 2); Y < H; Y += 2) {
    const [share, from, k] = grazes(Y);
    const [, to] = grazes(Y + 2);
    if (from >= tall) break;
    const [x0, x1] = [left, right].map((x) => S.cx + (lamp[0] + (x - lamp[0]) / (1 - share) - S.x) * k);
    m.drawImage(cut, 0, Math.max(0, (tall - to) * fine), width, Math.max(0.5, (to - from) * fine), x0, Y, x1 - x0, 2);
  }
  let shadow = mask;
  if (under) {
    const [sheet, s] = page('shadow floor', W / 2, H / 2);
    s.scale(0.5, 0.5);
    under(s);
    s.globalCompositeOperation = 'destination-in';
    s.drawImage(mask, 0, 0, W, H);
    shadow = sheet;
  }
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.drawImage(shadow, 0, 0, W, H);
  ctx.restore();
}

/** A thing painted once at rest: box = { x: [from, to], y: [from, to], Z } in metres, draw(ctx, S0) in px of the camera at rest */
function standing(key, S0, { x, y, Z }, draw) {
  if (Z + S0.d < NEAR || S0.X(x[1], Z) < -PAD || S0.X(x[0], Z) > W + PAD) return () => {}; // out of the picture
  const k0 = S0.k(Z);
  const [width, height] = [Math.ceil((x[1] - x[0]) * k0), Math.ceil((y[1] - y[0]) * k0)];
  const picture = () => memo(`home ${key}`, () => withUnit(1, () => {
    const [made, c] = canvas(width, height);
    c.translate(-S0.X(x[0], Z), -S0.Y(y[1], Z));
    draw(c, S0);
    return freeze(made);
  }));
  const reflection = () => memo(`home mirrored ${key}`, () => {
    const [made, c] = canvas(width, height);
    c.setTransform(1, 0, 0, -1, 0, height);
    c.drawImage(picture(), 0, 0);
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalCompositeOperation = 'destination-in';
    c.drawImage(fading(), 0, 0, FADE, FADE, 0, 0, width, height);
    return freeze(made);
  });
  return (ctx, S, alpha, mirrored) => {
    const k = S.k(Z) / k0;
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.drawImage(mirrored ? reflection() : picture(), S.X(x[0], Z), S.Y(mirrored ? -y[0] : y[1], Z), width * k, height * k);
    ctx.restore();
  };
}

/**
 * One place, one view, one light. views = { name: camera }, view = a name or a camera of your own, cam = the move added to it.
 * paint(ctx, what, planes, draw) lays a painting, draw(ctx, S, L) paints it once per light. thing(what, box, draw) → { draw(ctx), mirror(ctx) }.
 */
export function openRoom(name, views, { view, cam, light }) {
  const rest = typeof view === 'string' ? views[view] : view;
  if (!rest) throw new Error(`${name} has no view '${view}'. Known: ${Object.keys(views)}`);
  const key = `${name} ${typeof view === 'string' ? view : JSON.stringify(view)}`;
  const [S0, S] = [camera(rest), camera(rest, cam)];
  const { L, layers } = lightOf(light);
  return {
    S, S0, L,
    paint(ctx, what, planes, draw) {
      for (const [lamp, colours, alpha] of layers) {
        const picture = painting(`${key} ${what} ${lamp}`, S0, (c, s) => draw(c, s, colours));
        if (alpha === 1) lay(ctx, picture, planes, S, S0);
        else {
          const [sheet, c] = page('light');
          lay(c, picture, planes, S, S0);
          ctx.save();
          ctx.globalAlpha *= alpha;
          ctx.drawImage(sheet, 0, 0);
          ctx.restore();
        }
      }
    },
    thing(what, box, draw) {
      const made = layers.map(([lamp, colours, alpha]) => [standing(`${key} ${what} ${lamp}`, S0, box, draw(colours)), alpha]);
      return {
        draw: (ctx) => made.forEach(([put, alpha]) => put(ctx, S, alpha, false)),
        mirror: (ctx, strength = 0.45) => made.forEach(([put, alpha]) => put(ctx, S, alpha * strength, true)),
      };
    },
    /** Where a figure of `height` metres stands: { x, y, h } in px, as the figures of the kit want it, k = px per metre there */
    figure: (X, Z, height, y = 0) => ({ x: S.X(X, Z), y: S.Y(y, Z), h: height * S.k(Z), k: S.k(Z) }),
    /** Any spot in the room: { x, y } in px, k = px per metre there */
    point: (X, y, Z) => ({ x: S.X(X, Z), y: S.Y(y, Z), k: S.k(Z) }),
  };
}

/** The faces of a box that we can see. paint = { top, bottom, left, right, front }: colour or [colour, ...steps] for form(), a step may be fn(points) → step. */
export function block(ctx, S, { x, y, Z }, paint) {
  if (Z[0] + S.d < NEAR) return;
  const at = (i, j, l) => S.pt(x[i], y[j], Z[l]);
  const face = (name, points) => {
    if (!paint[name]) return;
    const [colour, ...steps] = [paint[name]].flat();
    form(ctx, points, colour, ...steps.map((step) => step(points)));
  };
  if (S.h > y[1]) face('top', [at(0, 1, 0), at(1, 1, 0), at(1, 1, 1), at(0, 1, 1)]);
  if (S.h < y[0]) face('bottom', [at(0, 0, 0), at(1, 0, 0), at(1, 0, 1), at(0, 0, 1)]);
  if (S.x < x[0]) face('left', [at(0, 1, 0), at(0, 1, 1), at(0, 0, 1), at(0, 0, 0)]);
  if (S.x > x[1]) face('right', [at(1, 1, 0), at(1, 1, 1), at(1, 0, 1), at(1, 0, 0)]);
  face('front', [at(0, 1, 0), at(1, 1, 0), at(1, 0, 0), at(0, 0, 0)]);
}

export const smooth = (from, to, x) => { const u = clamp((x - from) / (to - from)); return u * u * (3 - 2 * u); };
/** Rectangle by its corners, as a path for form() */
export const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
