// The golden floor: from above, at eye level, and from its edge with the pillars that carry it.
import { blob, clamp, form, halo, lin, mix, mixHex, P, pixels, rgba, sh, trace } from './kit.mjs';
import { chances, jagged, placed, stamp, TONE } from './base.mjs';

// ── from above ──
const BOARD = { w: 640, h: 92 };
const VARIANTS = 7;
/** One board from above, lit from the upper left */
const boardArt = (variant) => (c) => {
  const random = chances(variant + 3, 14);
  const base = mixHex('#c98e30', '#e6b44c', random[0]);
  form(c, [[0, 0], [BOARD.w, 0], [BOARD.w, BOARD.h], [0, BOARD.h]], base, sh(0, -8, 0, 34, TONE.plank[1], 0.75), sh(0, BOARD.h + 10, 0, BOARD.h - 34, TONE.plank[2], 0.7), sh(BOARD.w + 30, 0, BOARD.w - 220 * random[1], 20, '#a56c25', 0.4), (q) => {
    q.strokeStyle = rgba('#7d4a1c', 0.36);
    q.lineWidth = 2.4;
    for (let i = 0; i < 5; i++) {
      const y = 14 + i * 16 + 5 * random[2 + i];
      q.beginPath();
      blob(q, [[-10, y], [150, y + 9 * (random[i + 5] - 0.5)], [330, y + 12 * (random[i + 7] - 0.5)], [500, y + 6 * (random[i] - 0.5)], [650, y + 3]], { close: false });
      q.stroke();
    }
    if (random[9] > 0.45) for (let r = 3; r > 0; r--) {
      q.beginPath();
      q.ellipse(120 + 380 * random[10], 46, 8 * r + 6, 3.4 * r + 2, 0, 0, 7);
      q.stroke();
    }
  });
  c.fillStyle = rgba(P.ink, 0.6);
  for (const x of [16, BOARD.w - 16]) for (const y of [22, BOARD.h - 22]) {
    c.beginPath();
    c.arc(x, y, 4, 0, 7);
    c.fill();
  }
  c.fillStyle = '#5a3413';
  c.fillRect(0, BOARD.h - 5, BOARD.w, 5);
  c.fillRect(BOARD.w - 4, 0, 4, BOARD.h);
};

/**
 * The golden floor straight from above. x, y = its upper left corner, w × h px, plank = height of one board in px (a board is 7 times as long).
 * gone(row, i) → 0..1 = how far this board is missing (1 = nothing but night, on the way it shrinks into the dark) · slide(row) → px that a row is still to the right of its place
 * hole = { x, y, r, u 0..1, seed } (px on the screen): torn open, splinters round it · light = [x, y, radius] px: the pool of light on it, shade 0..1 = how dark it is outside · edge: true = shows its lower side with the thickness of the boards
 * den = fixed density for zooms. Letters on it: draw them afterwards in P.cream or in '#5a3413', they lie flat.
 */
export function floorTop(ctx, x, y, w, h, { plank = 92, gone = null, slide = null, hole = null, light = null, shade = 0.55, edge = false, seed = 1, den = undefined } = {}) {
  const size = plank / BOARD.h;
  const long = BOARD.w * size;
  const rows = Math.ceil(h / plank);
  const offsets = chances(seed, 97);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h + (edge ? plank * 0.4 : 0));
  ctx.clip();
  if (hole) {
    ctx.beginPath();
    ctx.rect(x - 9, y - 9, w + 18, h + 99);
    trace(ctx, holeOutline(hole));
    ctx.clip('evenodd');
  }
  for (let row = 0; row < rows; row++) {
    const start = x - long * offsets[row % 97] + (slide?.(row) ?? 0);
    const first = Math.floor((x - start) / long);
    for (let i = Math.min(0, first); start + i * long < x + w; i++) {
      const away = gone?.(row, i) ?? 0;
      if (away >= 1) continue;
      const variant = Math.floor(offsets[(row * 13 + (i + 40) * 7) % 97] * VARIANTS);
      const px = start + i * long;
      const py = y + row * plank;
      const draw = (c) => stamp(c, `board ${variant}`, BOARD.w, BOARD.h, boardArt(variant), 0, 0, size, den);
      if (away > 0) placed(ctx, px + long / 2, py + plank / 2, 1 - 0.75 * away, away * 0.5, (c) => {
        c.globalAlpha *= 1 - away ** 3;
        c.translate(-long / 2, -plank / 2);
        draw(c);
      });
      else placed(ctx, px, py, 1, 0, draw);
    }
  }
  if (edge) form(ctx, [[x, y + rows * plank], [x + w, y + rows * plank], [x + w, y + (rows + 0.4) * plank], [x, y + (rows + 0.4) * plank]], '#6b3f18', sh(0, y + (rows + 0.45) * plank, 0, y + rows * plank, '#2a1836', 0.9));
  ctx.restore();
  if (hole && hole.u > 0) holeRim(ctx, hole, plank);
  if (light) {
    const [lx, ly, radius] = light;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.globalCompositeOperation = 'multiply';
    const dusk = ctx.createRadialGradient(lx, ly, radius * 0.25, lx, ly, radius);
    dusk.addColorStop(0, 'rgba(255,255,255,1)');
    dusk.addColorStop(1, mixHex('#ffffff', '#1c1a55', shade));
    ctx.fillStyle = dusk;
    ctx.fillRect(x, y, w, h);
    ctx.restore();
    halo(ctx, lx, ly, radius * 0.8, P.g1, 0.35);
  }
}
/** The torn outline of a hole, splintered along the boards */
const holeOutline = ({ x, y, r, u = 1, seed = 3 }) => {
  const random = chances(seed, 40);
  return Array.from({ length: 40 }, (_, i) => {
    const angle = (i / 40) * 2 * Math.PI;
    const reach = r * u * (0.74 + 0.3 * random[i] + (i % 2 ? 0.14 : 0));
    return [x + Math.cos(angle) * reach * 1.45, y + Math.sin(angle) * reach * 0.86];
  });
};
function holeRim(ctx, hole, plank) {
  const outline = holeOutline(hole);
  form(ctx, outline, null, sh(hole.x, hole.y - hole.r * 0.9 * hole.u, hole.x, hole.y - hole.r * 0.9 * hole.u + plank * 0.5, '#5a3413', 0.95));
  ctx.save();
  ctx.strokeStyle = P.g1;
  ctx.lineWidth = Math.max(1.5, plank * 0.035);
  ctx.beginPath();
  trace(ctx, outline);
  ctx.stroke();
  ctx.restore();
}

// ── at eye level ──
const veil = () => pixels('129 floor grain', 960, 540, (x, y, noise) => (noise > 0.13 ? [94, 48, 30, 0.5] : noise < -0.2 ? [255, 240, 190, 0.28] : null));
/**
 * The golden floor at eye level, on a stage of the kit: S = stage({ x, h, d, yh }). The boards run away from us to the vanishing point (S.f, S.yh), so it also works for a camera that moves.
 * x0, x1, z0, z1 = how far it reaches in metres · plank, long = size of a board in metres · light = [X, Z, radius] metres: where the light lies on it
 * gone(i, k) → 0..1 = board i from the middle, k-th in its row, is missing (its hole is open to the night) · slide(i) → metres that a row is still away from its place, towards the back
 * tones = [far from the light, in between, in the light] · edge metres = thickness that shows at the near end, 0 = none · fog = colour it fades into in the distance, null = none
 */
export function floorEye(ctx, S, { x0 = -30, x1 = 30, z0 = -20, z1 = 60, plank = 0.55, long = 3.6, light = [0, 0, 9], gone = null, slide = null, tones = ['#5b3a35', '#c98a32', '#fbdc84'], edge = 0, seed = 1, fog = '#1b1f5c' } = {}) {
  const near = 0.32 - S.d;
  const random = chances(seed, 199);
  const pick = (i, k) => random[(((i * 31 + k * 17) % 199) + 199) % 199];
  const first = Math.ceil(x0 / plank);
  const last = Math.floor(x1 / plank);
  const [lx, lz, reach] = light;
  const seams = [];
  for (let i = first; i < last; i++) {
    const away = slide?.(i) ?? 0;
    if (away === Infinity) continue;
    const offset = pick(i, 5) * long;
    for (let k = -1; z0 + k * long + offset < z1; k++) {
      const a = Math.max(z0, z0 + k * long + offset) + away;
      const b = Math.min(z1, z0 + (k + 1) * long + offset) + away;
      const front = Math.max(a, near);
      if (b <= front) continue;
      if (S.Y(0, front) - S.Y(0, b) < 0.4) continue;
      const left = i * plank;
      const missing = gone?.(i, k) ?? 0;
      if (missing >= 1) continue;
      const inset = missing * plank * 0.5;
      const fall = -missing * 2.5;
      const quad = [S.pt(left + inset, fall, b), S.pt(left + plank - inset, fall, b), S.pt(left + plank - inset, fall, front), S.pt(left + inset, fall, front)];
      if (quad[1][0] < -40 && quad[2][0] < -40) continue;
      if (quad[0][0] > 1960 && quad[3][0] > 1960) continue;
      const middle = clamp(lz, front, Math.min(b, front + 8));
      const near01 = Math.exp(-((Math.hypot(left + plank / 2 - lx, (middle - lz) * 0.7) / reach) ** 1.5));
      const level = clamp(near01 + (pick(i, k) - 0.5) * 0.24);
      let colour = level < 0.5 ? mixHex(tones[0], tones[1], level * 2) : mixHex(tones[1], tones[2], level * 2 - 1);
      if (fog) colour = mixHex(colour, fog, 0.75 * lin(18, Math.max(46, z1 + S.d), front + S.d) ** 1.2);
      ctx.fillStyle = colour;
      ctx.beginPath();
      trace(ctx, quad);
      ctx.fill();
      if (edge && a > near && k <= 0) form(ctx, [quad[3], quad[2], S.pt(left + plank, -edge, front), S.pt(left, -edge, front)], mixHex(colour, '#3b2038', 0.62));
      seams.push([quad[1], quad[2], S.k(front)], [quad[3], quad[2], S.k(front) * 0.8]);
    }
  }
  ctx.save();
  for (const [from, to, k] of seams) {
    ctx.strokeStyle = rgba('#4a2636', clamp(0.18 + k / 420, 0, 0.75));
    ctx.lineWidth = clamp(0.008 * k, 0.5, 4);
    ctx.beginPath();
    ctx.moveTo(...from);
    ctx.lineTo(...to);
    ctx.stroke();
  }
  // grain, only on the boards
  ctx.beginPath();
  const zFront = Math.max(z0, near);
  trace(ctx, [S.pt(x0, 0, z1), S.pt(x1, 0, z1), S.pt(x1, 0, zFront), S.pt(x0, 0, zFront)]);
  ctx.clip();
  if (!gone && !slide) {
    ctx.globalAlpha *= 0.55;
    ctx.drawImage(veil(), 0, 0, 1920, 1080);
  }
  ctx.restore();
}

// ── from the edge ──
const PILLAR = { w: 160, h: 900 };
const pillarArt = {
  /** Rolled up paychecks, one standing on the other */
  checks(c) {
    const [paper, lit, dark] = TONE.paper;
    for (let i = 0; i < 6; i++) {
      const y = i * 150;
      form(c, [[14, y + 8], [146, y + 8], [146, y + 150], [14, y + 150]], paper, sh(8, 0, 74, 0, lit, 0.95), sh(156, 0, 62, 0, dark, 0.95), sh(0, y + 4, 0, y + 40, dark, 0.45), (q) => {
        q.fillStyle = rgba('#2a2458', 0.5);
        for (let row = 0; row < 3; row++) q.fillRect(30, y + 52 + row * 24, 70 - row * 14, 7);
        q.strokeStyle = rgba('#8a5422', 0.7);
        q.lineWidth = 5;
        q.beginPath();
        q.moveTo(118 - (i % 3) * 14, y + 8);
        q.lineTo(112 - (i % 3) * 14, y + 150);
        q.stroke();
      });
      form(c, (q) => q.ellipse(80, y + 10, 66, 9, 0, 0, 7), '#fff6dc', sh(150, y, 60, y, dark, 0.7));
    }
  },
  /** Ribbed shower door glass in a golden frame */
  glass(c) {
    form(c, [[14, 0], [146, 0], [146, 900], [14, 900]], '#3f8f92', sh(8, 0, 90, 0, '#c9fff0', 0.9), sh(156, 0, 70, 0, '#0f3f58', 0.9));
    for (let i = 0; i < 8; i++) form(c, [[24 + i * 15, 0], [29 + i * 15, 0], [29 + i * 15, 900], [24 + i * 15, 900]], rgba(i < 4 ? '#e6fff6' : '#8fd8cf', 0.6));
    for (const y of [0, 292, 592, 878]) form(c, [[8, y], [152, y], [152, y + 22], [8, y + 22]], P.g3, sh(8, 0, 80, 0, P.g0, 0.9), sh(156, 0, 70, 0, P.g5, 0.9));
  },
  gold(c) {
    form(c, [[14, 0], [146, 0], [146, 900], [14, 900]], P.g3, sh(8, 0, 84, 0, P.g0, 0.95), sh(156, 0, 62, 0, P.g5, 0.95));
    for (let y = 0; y < 900; y += 60) form(c, [[14, y], [146, y], [146, y + 5], [14, y + 5]], rgba(P.g5, 0.55));
  },
};
export const PILLAR_KINDS = Object.keys(pillarArt);
/**
 * One pillar. x = its middle, y = its foot, w × h px. kind: 'checks' = rolled up paychecks | 'glass' = shower door glass in gold | 'gold'
 * grow 0..1 = grows up from its foot · broken 0..1 = snapped in the middle, the upper half tips over and falls · haze 0..1 = far away
 */
export function pillar(ctx, x, y, w, h, { kind = 'checks', grow = 1, broken = 0, haze = 0, den = undefined } = {}) {
  if (grow <= 0) return;
  const size = w / PILLAR.w;
  const high = h * grow;
  const part = (c, from, to) => { // from, to = px above the foot
    for (let at = 0; at < to; at += PILLAR.h * size) {
      c.save();
      c.beginPath();
      c.rect(-w, -to, 2 * w, to - from);
      c.clip();
      stamp(c, `pillar ${kind} ${haze}`, PILLAR.w, PILLAR.h, (q) => {
        pillarArt[kind](q);
        if (haze) {
          q.globalCompositeOperation = 'source-atop';
          q.fillStyle = rgba('#1a2064', haze);
          q.fillRect(0, 0, PILLAR.w, PILLAR.h);
          q.globalCompositeOperation = 'source-over';
        }
      }, -w / 2, -at - PILLAR.h * size, size, den);
      c.restore();
    }
  };
  placed(ctx, x, y, 1, 0, (c) => {
    if (!broken) return part(c, 0, high);
    part(c, 0, high * 0.42);
    const fall = clamp(broken) ** 1.8;
    c.save();
    c.globalAlpha *= 1 - lin(0.85, 1, broken);
    c.translate(w * 0.2 * fall, -high * 0.42 + fall * high * 0.9);
    c.rotate(0.9 * fall);
    c.translate(0, high * 0.42);
    part(c, high * 0.42, high);
    c.restore();
    return null;
  });
}

/**
 * The golden floor from its edge, a little from below: a thick slab across the picture, on pillars. x, y = its upper left corner, w = length, thick = height of the edge in px.
 * pillars = [{ x, kind, w, grow, broken, haze }] px (their feet stand `foot` px below the slab, also where it sags) · sag px = how far the middle hangs down · paper 0..1 = the edge shows that it is made of sheets of paper
 * hole = { from, to, u } px: broken open between two places, the ends hang down · light [x, radius] = where its upper side shines · beams: boards seen from below, depth in px (0 = none)
 * top(x) of the result = y of its upper side at x, to stand on: const F = floorEdge(ctx, …); personS(ctx, 700, F.top(700), …)
 */
export function floorEdge(ctx, x, y, w, { thick = 54, pillars = [], foot = 520, sag = 0, paper = 0, hole = null, light = null, beams = 70, den = undefined } = {}) {
  const top = (px) => {
    const u = clamp((px - x) / w);
    let lower = sag * Math.sin(Math.PI * u) ** 2;
    if (hole && hole.u > 0) {
      const { from, to } = hole;
      const beside = px < (from + to) / 2 ? lin(from - 260, from, px) : lin(to + 260, to, px);
      lower += hole.u * 90 * beside ** 2;
    }
    return y + lower;
  };
  for (const item of pillars) {
    const under = top(item.x) + thick;
    pillar(ctx, item.x, y + thick + foot, item.w ?? 70, y + thick + foot - under, { den, ...item });
  }
  const stretch = (from, to, seed) => {
    const count = Math.max(2, Math.ceil((to - from) / 36));
    const upper = Array.from({ length: count + 1 }, (_, i) => mix(from, to, i / count)).map((px) => [px, top(px)]);
    const lower = upper.map(([px, py]) => [px, py + thick]);
    const torn = (points, dir) => (dir ? jagged(points[0], points[1], 12, seed, 6) : points);
    const right = torn([upper.at(-1), lower.at(-1)], hole);
    const left = torn([lower[0], upper[0]], hole);
    if (beams) form(ctx, [...lower, ...lower.toReversed().map(([px, py]) => [px, py + beams])], '#3a2140', sh(0, y + thick - 6, 0, y + thick + beams, '#130f38', 0.95), (c) => {
      c.strokeStyle = rgba('#7b4a3c', 0.6);
      c.lineWidth = 4;
      for (let px = Math.ceil(from / 74) * 74; px < to; px += 74) {
        c.beginPath();
        c.moveTo(px, top(px) + thick);
        c.lineTo(960 + (px - 960) * 0.93, top(px) + thick + beams);
        c.stroke();
      }
    });
    form(ctx, [...upper, ...right, ...lower.toReversed(), ...left], TONE.plank[0], sh(0, y - 8, 0, y + thick * 0.7 + sag * 0.4, TONE.plank[1], 0.9), sh(0, y + thick + sag + 12, 0, y + thick * 0.4 + sag * 0.6, TONE.plank[2], 0.85), (c) => {
      c.strokeStyle = rgba('#5a3413', 0.7 * (1 - paper));
      c.lineWidth = 3;
      for (let px = Math.ceil(from / 74) * 74; px < to; px += 74) { // the ends of the boards
        c.beginPath();
        c.moveTo(px, top(px));
        c.lineTo(px, top(px) + thick);
        c.stroke();
      }
      if (paper > 0) { // sheets instead of wood
        form(c, [...upper, ...lower.toReversed()], rgba(TONE.paper[0], paper));
        const sheets = Math.max(4, Math.round(thick / 9));
        for (let i = 1; i < sheets; i++) {
          c.strokeStyle = rgba(i % 3 ? '#a88a72' : '#6a5480', 0.75 * paper);
          c.lineWidth = Math.max(1.2, thick * 0.014);
          c.beginPath();
          upper.forEach(([px, py], n) => c.lineTo(px, py + (i / sheets) * thick + 1.6 * Math.sin(n * 1.7 + i * 2.1)));
          c.stroke();
        }
      }
    });
    ctx.save();
    ctx.strokeStyle = P.g0;
    ctx.lineWidth = 4;
    ctx.beginPath();
    upper.forEach(([px, py]) => ctx.lineTo(px, py + 1));
    ctx.stroke();
    ctx.restore();
  };
  if (hole && hole.u > 0) {
    const middle = (hole.from + hole.to) / 2;
    stretch(x, mix(middle, hole.from, hole.u), 4);
    stretch(mix(middle, hole.to, hole.u), x + w, 9);
  } else stretch(x, x + w, 1);
  if (light) halo(ctx, light[0], top(light[0]), light[1], P.amber, 0.6, { flat: 0.3 });
  return { top };
}
