// The big book inside a cell: open pages in space, fine lines of writing, a cone of light that decides what is read, leaves that turn and a golden reading ribbon.
import { blob, clamp, form, limb, memo, mix, mixHex, P, prng, s2, scaled } from '../../../../../bausatz/index.mjs';
import { body, fade, rim } from './grain.mjs';

const NIGHT_PAGE = '#18205a';
const INK_DARK = '#5b68b4';
const PAGE = '#f3deab';
const INK = '#8a5316';
/** The words of a line as [from, to] in shares of the page width, the same for every frame */
const wordsOf = (lines, seed) => memo(`book words ${lines} ${seed}`, () => {
  const random = prng(700 + seed);
  return Array.from({ length: lines }, (_, i) => {
    const words = [];
    const end = i % 6 === 5 ? 0.45 + random() * 0.3 : 0.9;
    for (let u = i % 6 === 0 ? 0.2 : 0.13; u < end - 0.03;) {
      const long = 0.05 + random() * 0.1;
      words.push([u, Math.min(end, u + long)]);
      u += long + 0.022;
    }
    return words;
  });
});

/**
 * book(ctx, x, y, w, options): the open book, (x, y) = the middle of its gutter, w = px across both pages. Returns at(u, v, z): a place on the page, u −1..1 from the left to the right edge, v −.5 (far) … .5 (near), z = height above it in page widths.
 *
 * tilt    0 = seen from right above … 1 = very flat · open 1 … 0 = the right half folds over to the left until the book is closed
 * lit     0..1 = both pages lie in the light · lamp = { u, v, r, power } instead: only an ellipse of radius r (page widths) is lit, power 0..1 = how strong the lamp is · beam 0..1 = the cone of light above it, beamHeight in page widths, beamTop = [u, z] where it comes from
 * gold    0..1 = all lines glow by themselves · wave = place −1.3 … 1.3 of a shine that runs over the lines from left to right (null = none)
 * read(u, v) → 0..1 = own function for glowing lines, instead of gold and wave
 * flip    0..1 = one leaf turns from right to left (null = none), or a list of several
 * ribbon  0..1 = how far the reading ribbon lies in the gutter, null = none. Below 1 its free end floats, from 0 down to −1 it still hangs high above the book
 * cover(ctx) draws on the outside of the half that folds over (open below .5): origin in its middle, unit = one page width, it is 1.05 wide and 1.42 high. at.board = the transform of that side on the page
 * lines   per page · dim 0..1 = how dark the pages are without light · seed = other writing
 */
export function book(ctx, x, y, w, { t = 0, tilt = 0.62, open = 1, lit = 0, lamp = null, beam = 0, beamHeight = 1.4, beamTop = [0, 0], gold = 0, wave = null, read = null, flip = null, ribbon = null, cover: onCover = null, lines = 15, dim = 0, seed = 1 } = {}) {
  const unit = w / 2;
  const pitch = mix(Math.PI / 2, 0.24, clamp(tilt));
  const [flatness, rise] = [Math.sin(pitch), Math.cos(pitch)];
  const DEPTH = 1.34;
  const project = (px, v, z) => {
    const near = 1 + 0.42 * v * rise;
    return [px * near, (v * DEPTH * flatness) * (1 + 0.2 * v * rise) - z * rise * near];
  };
  /** Height of the paper at a distance a from the gutter */
  const hump = (a) => 0.15 * Math.sin(Math.PI * clamp(a) ** 0.52) + 0.035;
  /** Place on a page. turn = how far its half is folded over, 0 = lies on the right … 1 = lies on the left */
  const onPage = (u, v, z = 0) => project(u, v, hump(Math.abs(u)) + z);
  const onLeaf = (a, v, turn, bend = 0) => {
    const angle = Math.PI * turn - bend * Math.sin(Math.PI * turn) * (a - 0.3) * 1.5;
    return project(Math.cos(angle) * a, v, Math.sin(angle) * a * 0.92 + mix(hump(a), hump(a), 0.5) * Math.abs(Math.cos(angle)) + 0.01);
  };
  const glow = read ?? ((u) => clamp(gold + (wave === null ? 0 : clamp(1 - Math.abs(u - wave) / 0.28) ** 1.2)));
  const fold = 1 - clamp(open);
  let boardAt;

  scaled(ctx, x, y, unit, (c) => {
    c.lineCap = 'round';
    c.lineJoin = 'round';
    const steps = 12;
    const sheet = (place) => {
      const across = Array.from({ length: steps + 1 }, (_, i) => i / steps);
      return [...across.map((a) => place(a, -0.5)), ...across.toReversed().map((a) => place(a, 0.5))];
    };
    /** Writing of one page. place(a, v) with a = distance from the gutter */
    const write = (place, side, tint, bright) => {
      const words = wordsOf(lines, seed + (side > 0 ? 1 : 0));
      const thin = 0.0085;
      words.forEach((line, i) => {
        const v = -0.41 + (0.84 * (i + 0.5)) / lines;
        for (const [from, to] of line) {
          const [a0, a1] = side > 0 ? [from, to] : [1.03 - to, 1.03 - from];
          const middle = (a0 + a1) / 2;
          const on = bright ? bright(side * middle, v) : 0;
          if (tint === null && on < 0.02) continue;
          const [p, q, r] = [place(a0, v), place(middle, v), place(a1, v)];
          c.save();
          c.strokeStyle = tint ?? mixHex(P.g3, P.g1, Math.round(on * 6) / 6);
          c.globalAlpha *= tint ? 0.95 : Math.min(1, on * 1.6);
          c.lineWidth = tint ? thin : thin * (1 + 0.4 * on);
          c.beginPath();
          c.moveTo(...p);
          c.quadraticCurveTo(2 * q[0] - (p[0] + r[0]) / 2, 2 * q[1] - (p[1] + r[1]) / 2, ...r);
          c.stroke();
          if (!tint && on > 0.55) { // a glow around the bright ones
            c.globalAlpha *= 0.42 * (on - 0.4);
            c.strokeStyle = P.g3;
            c.lineWidth = thin * 3.4;
            c.stroke();
          }
          c.restore();
        }
      });
    };
    const night = mixHex(NIGHT_PAGE, P.night, clamp(dim));
    const page = (place, side, { light = lit, shade = 1, words = true } = {}) => {
      const outline = sheet(place);
      const [gx0, gy0] = place(0, -0.5);
      const [ex] = place(1, 0);
      const [, gy1] = place(0, 0.5);
      const step = Math.round(clamp(light) * 12) / 12;
      body(c, outline, mixHex(night, PAGE, step),
        fade(gx0, 0, mix(gx0, ex, 0.3), 0, mixHex(P.ink, '#7a5130', step), 0.85 * shade), // the gutter
        fade(ex, 0, mix(ex, gx0, 0.35), 0, mixHex(P.ultra, '#fff6d8', step), 0.75),
        fade(0, gy0 - 0.05, 0, mix(gy0, gy1, 0.5), mixHex(P.night, '#a9794a', step), 0.5));
      if (words) {
        write(place, side, mixHex(INK_DARK, INK, step), null);
        if (light < 0.9) write(place, side, null, glow);
      }
      if (lamp && light < 0.98 && lamp.r > 0) { // the pool of light, with the writing in it
        const pool = Array.from({ length: 40 }, (_, i) => {
          const a = (i / 40) * 2 * Math.PI;
          const u = lamp.u + Math.cos(a) * lamp.r;
          return project(u, clamp(lamp.v + (Math.sin(a) * lamp.r) / DEPTH, -0.7, 0.7), hump(Math.abs(u)));
        });
        c.save();
        c.beginPath();
        for (const [px, py] of outline) c.lineTo(px, py);
        c.clip();
        const power = clamp(lamp.power ?? 1);
        c.globalAlpha *= power;
        rim(pool, PAGE, Math.min(0.12, lamp.r * 0.35), 0.95, { fall: 1.1 })(c);
        c.beginPath();
        for (const [px, py] of pool) c.lineTo(px, py);
        c.clip();
        c.fillStyle = PAGE;
        c.fill();
        fade(gx0, 0, mix(gx0, ex, 0.16), 0, '#8a5a30', 0.7 * shade)(c);
        if (words) write(place, side, INK, null);
        c.restore();
      }
    };

    // ── the two halves: boards, gilt paper blocks, pages ──
    const thick = 0.1;
    const angle = Math.PI * fold;
    /** Place in the right half, which folds over as one block: a = distance from the gutter, out = how far below its page, towards the board */
    const inRight = (a, v, out = 0) => project(Math.cos(angle) * a + Math.sin(angle) * out, v, Math.sin(angle) * a * 0.92 - Math.cos(angle) * out + hump(a) * Math.max(0, Math.cos(angle)) + 0.1 * s2(fold));
    const inLeft = (a, v, out = 0) => (out ? project(-a, v, -out) : onPage(-a, v));
    const board = (place) => {
      const outline = [place(0, -0.53, thick), place(1.05, -0.53, thick), place(1.05, 0.53, thick), place(0, 0.53, thick)];
      const outside = place === inRight && fold >= 0.5;
      body(c, outline, outside ? '#141d5c' : '#0c1240', ...(outside ? [fade(outline[1][0], 0, outline[0][0], 0, P.ultra, 0.7)] : []), rim(outline, P.g3, outside ? 0.022 : 0.016, 0.95));
    };
    const block = (place) => { // the near side of the paper
      const inner = place === inRight ? -0.07 * s2(fold) : 0;
      const top = Array.from({ length: steps + 1 }, (_, i) => place(i / steps, 0.5, inner));
      const low = Array.from({ length: steps + 1 }, (_, i) => place((i / steps) * 1.005, 0.5, thick * 0.8));
      const mid = place(0.5, 0.5);
      body(c, [...top, ...low.toReversed()], P.g4, fade(0, mid[1] - 0.05, 0, mid[1] + 0.2 * rise + 0.02, P.g2, 0.9), (q) => {
        q.strokeStyle = P.g5;
        q.lineWidth = 0.0045;
        q.globalAlpha *= 0.75;
        for (let k = 1; k < 7; k++) {
          q.beginPath();
          top.forEach(([px, py], i) => q.lineTo(mix(px, low[i][0], k / 7), mix(py, low[i][1], k / 7)));
          q.stroke();
        }
      });
    };
    const [inner, outer, far, close] = [inRight(0, 0, thick), inRight(1.05, 0, thick), inRight(0.525, -0.53, thick), inRight(0.525, 0.53, thick)];
    boardAt = [(inner[0] - outer[0]) / 1.05, (inner[1] - outer[1]) / 1.05, (close[0] - far[0]) / 1.42, (close[1] - far[1]) / 1.42, (close[0] + far[0]) / 2, (close[1] + far[1]) / 2];
    board(inLeft);
    if (fold < 0.5) board(inRight);
    if (rise > 0.12) {
      block(inLeft);
      if (fold < 0.5) block(inRight);
    }
    page(inLeft, -1);
    if (fold < 0.5) page(inRight, 1);

    const tucked = 0.08 * s2(fold * 2); // the closing half takes the ribbon in
    if (ribbon !== null) drawRibbon(c, (u, v, z) => onPage(u - tucked, v, z), clamp(ribbon, -1, 1), t);
    for (const turn of flip === null ? [] : [flip].flat()) {
      const go = clamp(turn);
      if (go <= 0.004 || go >= 0.996) continue;
      const leaf = (a, v) => onLeaf(a, v, go, 1);
      page(leaf, go < 0.5 ? 1 : -1, { light: Math.max(lit, lamp ? 0.35 : 0), shade: 0.5 });
      const outline = sheet(leaf);
      rim(outline, P.g2, 0.007, 0.8)(c);
    }
    if (fold >= 0.5) { // the closing half shows its outside
      if (rise > 0.12) block(inRight);
      board(inRight);
      if (onCover) {
        c.save();
        c.transform(...boardAt);
        onCover(c);
        c.restore();
      }
    }

    if (beam > 0 && lamp) { // the cone of light
      const top = project(beamTop[0], -0.05, beamHeight + beamTop[1]);
      const [cx, cy] = onPage(lamp.u, lamp.v);
      const [ex] = onPage(clamp(lamp.u + lamp.r, -1.2, 1.2), lamp.v);
      const [lx] = onPage(clamp(lamp.u - lamp.r, -1.2, 1.2), lamp.v);
      const cone = [[top[0] - 0.02, top[1]], [top[0] + 0.02, top[1]], [ex, cy], [cx, cy + (ex - lx) * 0.5 * flatness], [lx, cy]];
      c.save();
      c.globalCompositeOperation = 'screen';
      form(c, (q) => { q.moveTo(...cone[0]); q.lineTo(...cone[1]); q.lineTo(...cone[2]); q.quadraticCurveTo(...cone[3], ...cone[4]); q.closePath(); }, null, fade(0, top[1], 0, cy + 0.12, '#f0a848', 0.55 * beam, 1.2), fade(lx, 0, mix(lx, ex, 0.5), 0, '#d98a3c', 0.18 * beam, 1.2));
      c.restore();
    }
  });
  const at = (u, v, z = 0) => {
    const [px, py] = onPage(u, v, z);
    return [x + px * unit, y + py * unit];
  };
  at.board = [...boardAt.slice(0, 4).map((value) => value * unit), x + boardAt[4] * unit, y + boardAt[5] * unit];
  return at;
}

/** The reading ribbon: a strip of silk from the far edge along the gutter and over the near one. ribbon as for book(): behind the place where it touches the page it still rises and waves */
function drawRibbon(c, place, ribbon, t) {
  const LONG = 1.2; // its length in page heights
  const COUNT = 44;
  const HALF = 0.021;
  const laid = clamp(ribbon) * LONG;
  const above = 1.6 * Math.max(0, -ribbon);
  let [u, v, z] = [0.012, -0.55, 0.012 + above];
  const points = Array.from({ length: COUNT + 1 }, (_, i) => {
    const along = (i / COUNT) * LONG;
    const free = along - laid;
    if (i > 0) {
      const step = LONG / COUNT;
      const wave = Math.sin(free * 13 - t * 7);
      const rise = free <= 0 ? 0 : (1.15 * s2(free / 0.16) - 0.5 * s2((free - 0.3) / 0.5) + 0.5 * wave * s2(free / 0.3)) * (1 - 0.35 * clamp(-ribbon));
      v += Math.cos(rise) * step;
      z += Math.sin(rise) * step * 1.1;
      u += free > 0 ? step * (0.5 * s2(free / 0.4) + 0.35 * Math.sin(free * 9 - t * 5)) * clamp(free * 6) : 0;
      if (free <= 0) u = 0.012 + 0.006 * Math.sin(along * 9);
    }
    const over = v > 0.5 && z < 0.1 ? v - 0.5 : 0; // hangs down over the near edge
    return { u, v: Math.min(v, 0.5 + (z < 0.1 ? 0 : 9)), z: z - over * 0.9, twist: free > 0 ? 1.1 * Math.sin(free * 6.5 - t * 4.5) * s2(free / 0.35) : 0 };
  });
  const edge = (side) => points.map(({ u: pu, v: pv, z: pz, twist }) => place(pu + side * HALF * Math.cos(twist), pv, pz + side * HALF * Math.sin(twist)));
  const [left, right] = [edge(-1), edge(1)];
  for (let i = COUNT - 1; i >= 0; i--) { // from the near end to the far one: what still floats lies above what is laid down
    const { twist } = points[i];
    const last = i === COUNT - 1;
    const middle = [(left[i + 1][0] + right[i + 1][0]) / 2, (left[i + 1][1] + right[i + 1][1]) / 2];
    const notch = last ? [[mix(middle[0], (left[i][0] + right[i][0]) / 2, 1), mix(middle[1], (left[i][1] + right[i][1]) / 2, 1)]] : [];
    c.beginPath();
    for (const [px, py] of [left[i], left[i + 1], ...notch, right[i + 1], right[i]]) c.lineTo(px, py);
    c.closePath();
    c.fillStyle = mixHex(P.g4, P.g1, clamp(0.62 + 0.38 * Math.cos(twist * 1.5 + 0.5) - 0.3 * Math.abs(Math.sin(twist))));
    c.fill();
    c.strokeStyle = c.fillStyle;
    c.lineWidth = 0.002;
    c.stroke();
  }
  rim((q) => { left.forEach((point, i) => (i ? q.lineTo(...point) : q.moveTo(...point))); }, P.g0, 0.007, 0.9, { open: true, fall: 1 })(c);
  rim((q) => { right.forEach((point, i) => (i ? q.lineTo(...point) : q.moveTo(...point))); }, P.g5, 0.008, 0.6, { open: true, fall: 1 })(c);
}
/**
 * ribbon(ctx, points, width, options): the golden reading ribbon alone, along points on the page. lit 0..1 · cut = swallow tail at its end
 */
export function ribbon(ctx, points, width, { lit = 1, cut = true } = {}) {
  const line = limb(points, points.map(() => width / 2), 40);
  const colour = mixHex('#5a4a78', P.g2, Math.round(clamp(lit) * 10) / 10);
  body(ctx, (c) => blob(c, line, { k: 0.3 }), colour, rim((c) => blob(c, line, { k: 0.3 }), mixHex('#23285c', P.g4, lit), width * 0.3, 0.85), rim((c) => blob(c, points.map(([px, py]) => [px - width * 0.2, py]), { close: false }), P.g0, width * 0.2, 0.9 * lit, { open: true, fall: 1 }));
  if (!cut) return;
  const [ax, ay] = points.at(-2);
  const [bx, by] = points.at(-1);
  const way = Math.atan2(by - ay, bx - ax);
  scaled(ctx, bx, by, width, (c) => form(c, [[-0.1, -0.5], [0.95, -0.5], [0.5, 0], [0.95, 0.5], [-0.1, 0.5]], colour, fade(0, 0.5, 0, -0.1, mixHex('#23285c', P.g4, lit), 0.8)), way);
}
