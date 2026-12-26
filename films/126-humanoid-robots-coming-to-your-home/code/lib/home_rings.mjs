// The bell in the wall, from a button of 20 px to a dome as high as the picture, and the golden rings that run from it
import { clamp, form, freeze, memo, mix, mixHex, orb, P, plate, rgba, scaled, sh, soft, W, H } from '../../../../bausatz/index.mjs';

const BANDS = [0.05, 0.13, 0.24, 0.39, 0.57, 0.8]; // density of the grain from the inside of a ring to its edge
const grainOf = (colour, density) => memo(`home ring ${colour} ${density}`, () => freeze(plate(256, 256, () => density, [[0, colour, 0], [1, colour, 1]], { grain: 1, seed: 5 })));

/** One ring of light: crisp outer edge, dissolving inwards in grain. width in px, squash < 1 for a ring on a slanted surface */
export function lightRing(ctx, x, y, r, { width = 90, colour = P.g2, edge = P.g1, alpha = 1, squash = 1 } = {}) {
  if (r <= 0 || alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y);
  const ring = (radius, line, style) => {
    if (radius <= 0) return;
    ctx.beginPath();
    ctx.ellipse(0, 0, radius, radius * squash, 0, 0, Math.PI * 2);
    ctx.lineWidth = line;
    ctx.strokeStyle = style;
    ctx.stroke();
  };
  BANDS.forEach((density, i) => { // same dots, more and more of them: the bands lie in each other without a seam
    const band = (Math.min(width, r) * (BANDS.length - i)) / BANDS.length;
    ring(r - band / 2, band, ctx.createPattern(grainOf(colour, density), 'repeat'));
  });
  ring(r, Math.max(1.5, width * 0.035), edge);
  ctx.restore();
}

/**
 * Golden rings run over the wall after the bell was pressed. since = seconds since the press, k = px per metre of the wall.
 * count rings, one every `every` seconds, speed in metres per second, reach = metres until they are gone, start = radius in metres
 */
export function rings(ctx, x, y, since, { k = 137, count = 4, every = 0.42, speed = 3.4, reach = 6, start = 0.15, width = 0.55, colour, edge, squash } = {}) {
  for (let i = count - 1; i >= 0; i--) {
    const age = since - i * every;
    if (age <= 0) continue;
    const r = start + reach * (1 - (1 - clamp((age * speed) / reach / 2.2)) ** 2.2);
    const left = clamp((reach + start - r) / (reach * 0.6)) ** 1.4; // its strength is spread over a longer and longer line
    lightRing(ctx, x, y, r * k, { width: width * k * (0.35 + 0.65 * clamp(r / 1.6)), alpha: left * (1 - 0.14 * i), colour, edge, squash });
  }
}

/** What the brass dome mirrors: evening sky, a dark ground, the bright window of a house. Unit circle, y down. */
const world = (c, [sky, glow, ground, line]) => {
  form(c, (q) => q.rect(-1.1, -1.1, 2.2, 2.2), sky, sh(0, 0.3, 0, -0.55, glow));
  form(c, (q) => { q.moveTo(-1.2, 0.36); q.quadraticCurveTo(0, 0.02, 1.2, 0.36); q.lineTo(1.2, 1.2); q.lineTo(-1.2, 1.2); q.closePath(); }, ground, sh(0, 0.14, 0, 0.5, line));
};

/**
 * Your doorbell: wide brass ring, dark gap, domed button.
 * bell(ctx, x, y, r, { press 0..1, light: angle the light comes from in radians (-.9 = top right), brass [dark, base, lit], glow 0..1 = lit from behind, mirror(c) = own reflection, unit circle })
 * r = radius of the ring in px. From 60 px on the dome mirrors its surroundings.
 */
export function bell(ctx, x, y, r, { press = 0, light = -0.9, brass = [P.g4, P.g3, P.g1], glow = 0, mirror = null, shadow = '#05071c' } = {}) {
  const [dark, base, lit] = brass;
  const deep = mixHex(dark, P.g5, 0.6);
  const [lx, ly] = [Math.cos(light), Math.sin(light)];
  const across = (size, from, to, colour, alpha = 1) => sh(lx * size * from, ly * size * from, lx * size * to, ly * size * to, colour, alpha);
  scaled(ctx, x, y, r, (c) => {
    form(c, (q) => q.arc(-lx * 0.1, -ly * 0.1 + 0.03, 1.03, 0, 7), rgba(shadow, 0.6));
    if (glow) form(c, (q) => q.arc(0, 0, 1.6, 0, 7), null, orb(0, 0, 1.6, P.g2, glow));
    // ring: a broad flat band with a bevel on both sides
    form(c, (q) => q.arc(0, 0, 1, 0, 7), base, across(1, 1.05, -0.35, lit), across(1, -1.05, -0.1, dark));
    if (r > 60) {
      form(c, (q) => q.arc(0, 0, 0.95, 0, 7), dark, across(0.95, -1, 0.5, lit));
      form(c, (q) => q.arc(0, 0, 0.925, 0, 7), base, across(0.93, 1, -0.1, mixHex(base, lit, 0.7)), across(0.93, -1, 0.1, mixHex(dark, base, 0.25)));
      form(c, (q) => q.arc(0, 0, 0.715, 0, 7), dark, across(0.7, -1, 0.6, lit));
    }
    form(c, (q) => q.arc(0, 0, 0.69, 0, 7), deep, across(0.7, 1.1, 0.4, '#1a1230'));
    // button
    const s = 0.62 - 0.035 * press;
    form(c, (q) => q.arc(-lx * 0.035 * (1 - press), -ly * 0.035 * (1 - press), s, 0, 7), '#1a1230');
    form(c, (q) => q.arc(0, 0, s, 0, 7), mixHex(base, lit, 0.25 + 0.3 * press), ...(r > 60 ? [] : [across(s, -1, 0.3, dark), orb(lx * s * 0.45, ly * s * 0.45, s * 0.7, P.g0)]));
    if (r <= 60) return;
    form(c, (q) => q.arc(0, 0, s, 0, 7), null, (q) => scaled(q, 0, 0, s, (m) => (mirror ? mirror(m) : world(m, [mixHex(base, lit, 0.2), lit, dark, mixHex(dark, base, 0.7)]))));
    form(c, (q) => q.arc(0, 0, s, 0, 7), null, across(s, -1.02, -0.35, deep), across(s, 1.02, 0.72, P.g0, 0.7));
    form(c, (q) => q.ellipse(lx * s * 0.5, ly * s * 0.5, s * 0.2, s * 0.13, light + Math.PI / 2, 0, 7), P.g0);
    form(c, (q) => q.arc(lx * s * 0.72 - ly * 0.16, ly * s * 0.72 + lx * 0.16, s * 0.035, 0, 7), P.g0);
  });
}

/** The peephole as a round window. through(c) draws what stands outside, in a unit circle, y down. r = radius of the glass in px, tip = 0..1 how much the glass bends the edge */
export function peephole(ctx, x, y, r, { through = null, brass = [P.g4, P.g3, P.g1], light = -0.9, glass = ['#24317e', '#8a5a3c', P.g2] } = {}) {
  const [dark, base, lit] = brass;
  const [lx, ly] = [Math.cos(light), Math.sin(light)];
  const across = (size, from, to, colour, alpha = 1) => sh(lx * size * from, ly * size * from, lx * size * to, ly * size * to, colour, alpha);
  scaled(ctx, x, y, r, (c) => {
    form(c, (q) => q.arc(-lx * 0.1, -ly * 0.1 + 0.04, 1.32, 0, 7), rgba('#05071c', 0.6));
    form(c, (q) => q.arc(0, 0, 1.3, 0, 7), base, across(1.3, 1.05, -0.3, lit), across(1.3, -1.05, -0.1, dark));
    form(c, (q) => q.arc(0, 0, 1.24, 0, 7), dark, across(1.24, -1, 0.4, lit));
    form(c, (q) => q.arc(0, 0, 1.205, 0, 7), base, across(1.2, 1, 0, mixHex(base, lit, 0.7)), across(1.2, -1, 0.1, mixHex(dark, base, 0.2)));
    form(c, (q) => q.arc(0, 0, 1.03, 0, 7), P.ink, across(1.04, -1.02, -0.6, base));
    form(c, (q) => q.arc(0, 0, 0.97, 0, 7), glass[0], sh(0, 0.95, 0, -0.1, glass[1]), orb(0.1, 0.42, 0.85, glass[2]), (q) => through?.(q));
    // the glass: dark towards its edge, one bent highlight
    form(c, (q) => { q.arc(0, 0, 0.98, 0, 7); }, null, (q) => { q.drawImage(rimOfGlass(), -0.98, -0.98, 1.96, 1.96); });
    form(c, (q) => { q.arc(0, 0, 0.86, light - 0.42, light + 0.42); q.arc(lx * 0.05, ly * 0.05, 0.76, light + 0.38, light - 0.38, true); q.closePath(); }, rgba(P.g0, 0.5));
  });
}
const rimOfGlass = () => memo('home glass rim', () => freeze(plate(900, 900, (x, y) => clamp((Math.hypot(x / 450 - 1, y / 450 - 1) - 0.62) / 0.38) ** 1.7, [[0, '#04061a', 0], [1, '#04061a', 0.95]], { grain: 0.5, step: 2 })));
