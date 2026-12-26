// The medicine: one ampoule, upright, seen from the side. The same one that sits in the plane at 0:46 (cabin.mjs): glass, golden fluid, a violet cap, a paper label MADE FOR ONE PERSON.
// It stands at any size and any angle. The second drawing, ampouleToBe(), is a medicine that does not exist yet: a dashed outline that fills with light.
import { circlePts, clamp, form, halo, mix, mixHex, orb, P, rgba, scaled, sh, trace, type } from '../../../../bausatz/index.mjs';

/** Its own measures: 1.13 high. Every y counts from the middle that `x, y` stands for; downwards is positive */
export const AMPOULE = { high: 1.13, foot: 0.565, top: -0.565, side: 0.25, neck: 0.115, cap: [-0.565, -0.405], label: [-0.105, 0.255] };
const DOWN = -0.195; // the drawing in cabin.mjs has its zero a little lower than the middle

/** Path of the glass in its own measures, `more` = wider on every side */
const glass = (more = 0) => (c) => {
  const [neck, side, foot, r] = [AMPOULE.neck + more, AMPOULE.side + more, 0.37 + more, 0.07];
  const at = (y) => y - DOWN;
  c.moveTo(-neck, at(-0.64));
  c.lineTo(-neck, at(-0.56));
  c.bezierCurveTo(-neck, at(-0.47), -side, at(-0.49), -side, at(-0.33));
  c.lineTo(-side, at(foot - r));
  c.quadraticCurveTo(-side, at(foot), -side + r, at(foot));
  c.lineTo(side - r, at(foot));
  c.quadraticCurveTo(side, at(foot), side, at(foot - r));
  c.lineTo(side, at(-0.33));
  c.bezierCurveTo(side, at(-0.49), neck, at(-0.47), neck, at(-0.56));
  c.lineTo(neck, at(-0.64));
  c.closePath();
};
/** Path of glass and cap together, for its shadow on a wall or for looking through it */
const whole = (more = 0) => (c) => {
  const [side, top, foot, r] = [0.155 + more, AMPOULE.top - more, AMPOULE.cap[1] + 0.03, 0.035 + more];
  glass(more)(c);
  c.moveTo(-side, foot); // the same way round as the glass, so that the two become one shape
  c.lineTo(side, foot);
  c.lineTo(side, top + r);
  c.quadraticCurveTo(side, top, side - r, top);
  c.lineTo(-side + r, top);
  c.quadraticCurveTo(-side, top, -side, top + r);
  c.closePath();
};

/** Its outline as one path on the screen, for a shadow, a clip or a cut-out. x, y = its middle · h = height in px · turn = radians · more = px wider on every side */
export function ampouleShape(ctx, x, y, h, { turn = 0, more = 0 } = {}) {
  const k = h / AMPOULE.high;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(turn);
  ctx.scale(k, k);
  whole(more / k)(ctx);
  ctx.restore();
}
/** Where a place on it lies on the screen: [right, down] in its own measures, for example [0, AMPOULE.foot] */
export function onAmpoule([right, down], x, y, h, turn = 0) {
  const k = h / AMPOULE.high;
  return [x + k * (right * Math.cos(turn) - down * Math.sin(turn)), y + k * (right * Math.sin(turn) + down * Math.cos(turn))];
}

/** Where the surface of the fluid is: up = "up" of the world in the measures of the glass, height = how far the surface lies from the middle in that direction */
function levelOf(turn, full) {
  const reach = mix(0.59, 0.24, Math.abs(Math.sin(turn)) ** 0.7); // from its middle to the end the fluid would reach if it were full
  return { up: [-Math.sin(turn), -Math.cos(turn)], height: mix(-reach, mix(0.205, 0.17, Math.abs(Math.sin(turn))), full) };
}

/** The fluid: its surface stays level however the glass is turned. full 0..1 */
function fluid(c, t, turn, full, glow) {
  if (full <= 0) return;
  const { up, height } = levelOf(turn, full);
  const along = [-up[1], up[0]];
  const at = (s, rise) => [0, 0.0].map((_, i) => up[i] * (height + rise) + along[i] * s);
  const wave = (s) => 0.012 * Math.sin(t * 2.1 + s * 5) + 0.05 * s * Math.sin(t * 1.3);
  const surface = Array.from({ length: 15 }, (_, i) => { const s = -0.7 + i * 0.1; return at(s, wave(s)); });
  const body = [...surface, at(0.7, -1.6), at(-0.7, -1.6)];
  form(c, (q) => trace(q, body), mixHex('#9a7a5a', P.g2, glow),
    orb(0, 0.12, 0.5, P.g0, 0.95 * glow),
    sh(0.26, 0, 0.1, 0, P.g3, 0.85), sh(-0.26, 0, -0.16, 0, P.g3, 0.5), sh(0, 0.575, 0, 0.35, P.amber, 0.75));
  const [a, b] = [surface.map(([px, py]) => [px, py]), surface.map(([px, py]) => [px - up[0] * 0.016, py - up[1] * 0.016]).reverse()];
  form(c, [...a, ...b], rgba('#fffdf0', 0.55 + 0.4 * glow)); // the bright line where it meets the air
  for (let i = 0; i < 9; i++) {
    const rise = (((t * (0.16 + 0.03 * (i % 4)) + i * 0.37) % 1) + 1) % 1;
    const s = 0.19 * Math.sin(i * 2.4 + t * 0.8);
    const deep = mix(-0.34 - 0.2 * full, height - 0.03, rise);
    if (deep > height - 0.02) continue;
    form(c, circlePts(up[0] * deep + along[0] * s, up[1] * deep + along[1] * s, (0.008 + 0.005 * (i % 3)) * Math.sin(rise * Math.PI) + 0.0008, 16), rgba('#ffffff', 0.85));
  }
}

/** The paper label. spin = how far the glass is turned around its own axis (radians) · words = [made for, one, person], each 0..1. A word that would be smaller than 26 px on the screen is a bar · laid 0..1 = how much of the paper already lies on the glass, from the left */
function label(c, words, spin, glow, laid) {
  const cos = Math.cos(spin);
  if (cos <= 0.05 || laid <= 0) return;
  const left = spin > 0 ? -0.245 * cos : -0.245;
  const right = mix(left, spin < 0 ? 0.245 * cos : 0.245, laid);
  const [top, foot] = AMPOULE.label;
  const bend = 0.012; // the paper goes round the glass
  const paper = (q) => {
    q.moveTo(left, top);
    q.quadraticCurveTo((left + right) / 2, top + bend, right, top);
    q.lineTo(right, foot);
    q.quadraticCurveTo((left + right) / 2, foot + bend, left, foot);
    q.closePath();
  };
  form(c, paper, mixHex('#b9b0a8', P.cream, 0.35 + 0.65 * glow), sh(0.25, 0, 0.1, 0, '#d8b98a', 0.8), sh(-0.25, 0, -0.17, 0, '#e6cfa6', 0.6));
  c.save();
  c.beginPath();
  paper(c);
  c.clip();
  c.translate(0.24 * Math.sin(spin), 0);
  c.scale(cos, 1);
  scaled(c, 0, -DOWN, 0.001, (q) => {
    const { c: across, d: down } = q.getTransform();
    const px = Math.hypot(across, down); // of the screen, for one of the 1000 parts
    const line = (text, y, size, there, font, weight, [wide, high]) => {
      if (there <= 0) return;
      const read = clamp((size * px - 26) / 3);
      if (read > 0) type(q, text, 0, y, { size: size * mix(0.92, 1, there), font, weight, sp: font === 'sans' ? 0.03 : 0, color: '#1a1f66', align: 'center', a: there * read });
      if (read < 1) form(q, (z) => z.roundRect(-wide / 2, y - 0.36 * size - high / 2, wide, high, 0.4 * high), rgba('#1a1f66', 0.86 * there * (1 - read)));
    };
    line('MADE FOR', -222, 64, words[0], 'sans', 700, [270, 26]);
    line('one', -86, 190, words[1], 'serif', 400, [190, 70]);
    line('PERSON', 18, 76, words[2], 'sans', 800, [230, 28]);
  });
  c.restore();
}

/** Colours of the cap: [lit by the medicine, not lit, shade on the right, shade on the left, ridges, lower edge] */
const VIOLET = ['#c9cffb', '#7078c4', '#5a62c4', '#8a92e8', '#4a52b4', '#7a82da'];
/** The cap of the medicine of another company */
export const ROSE = ['#f3cfc4', '#b88a98', '#a86a7e', '#dca79f', '#8a4f6c', '#c98f94'];

/** The cap with its ridges */
function cap(c, dim, tones) {
  const [top, foot] = AMPOULE.cap;
  form(c, (q) => q.roundRect(-0.155, top, 0.31, foot - top, 0.035), mixHex(tones[0], tones[1], dim),
    sh(0.16, 0, -0.04, 0, tones[2], 0.9), sh(-0.16, 0, -0.1, 0, tones[3], 0.7));
  for (let i = -4; i <= 4; i++) { // ridges, closer together towards the sides
    const x = 0.15 * Math.sin((i / 5) * (Math.PI / 2));
    form(c, (q) => q.rect(x - 0.0022, top + 0.03, 0.0044, foot - top - 0.055), rgba(tones[4], 0.4));
  }
  form(c, (q) => q.rect(-0.155, foot - 0.04, 0.31, 0.016), tones[5]);
}

/**
 * The ampoule. x, y = its middle on the screen · h = height in px, cap included · t = film time (the fluid moves, bubbles rise)
 * turn = how far it leans (radians, the fluid stays level) · spin = turned around its own axis (0 = the label looks at us)
 * glow 0..1 = how much it shines, shine = how much of that reaches the air around it · full 0..1 = how much is in it
 * clear 0..1 = how far one looks through the glass where nothing is in it: 1 for an empty one before something dark (0 = the glass itself is full of light)
 * label = false leaves the paper off, a function(c) draws another one in the measures of the glass · laid 0..1 = how much of the paper already lies on the glass, from the left · words = [made for, one, person], each 0..1 = what already stands on it
 * cap = the colours of the cap, see ROSE
 */
export function ampoule(ctx, x, y, h, t, { turn = 0, spin = 0, glow = 1, shine = 1, full = 1, clear = 0, label: paper = true, laid = 1, words = [1, 1, 1], cap: tones = VIOLET } = {}) {
  const k = h / AMPOULE.high;
  const breath = 0.9 + 0.1 * Math.sin(t * 2.6);
  if (glow * shine > 0) {
    halo(ctx, x, y, 2.6 * k, '#e8805a', 0.3 * glow * shine * breath, { grain: 0.3 });
    halo(ctx, x, y, 1.3 * k, '#ffb350', 0.62 * glow * shine * breath, { grain: 0 });
  }
  scaled(ctx, x, y, k, (c) => {
    c.save();
    if (clear > 0) { // of the wall only the bright edge, so that what stands behind the glass shows through it
      c.beginPath();
      glass()(c);
      glass(-0.013)(c);
      c.clip('evenodd');
    }
    form(c, glass(), mixHex('#a7a4dc', '#fffdf2', glow), sh(0.26, 0, 0.2, 0, mixHex('#4a4790', '#ffd98a', glow), 0.8)); // the wall of the glass, a bright edge all around
    c.restore();
    const { up, height } = levelOf(turn, full);
    form(c, glass(-0.013), rgba(mixHex('#4d477c', '#fff0c4', glow), 1 - 0.78 * clear), sh(0.26, 0, 0.12, 0, mixHex('#2c2a66', '#e2b46a', glow), 0.7), sh(-0.26, 0, -0.17, 0, mixHex('#8a86d0', '#ffffff', glow), 0.6 * (1 - 0.5 * clear)),
      clear > 0 && sh(up[0] * height, up[1] * height, up[0] * (height + 0.62), up[1] * (height + 0.62), P.amber, 0.7 * clear * Math.min(1, 2 * glow), 1.5), // the light of the fluid goes up in the empty glass
      (q) => fluid(q, t, turn, full, glow));
    form(c, (q) => q.roundRect(0.2, -0.12, 0.013, 0.6, 0.006), rgba('#fff4d0', 0.35 + 0.3 * glow)); // light that comes through on the far side
    if (typeof paper === 'function') paper(c);
    else if (paper) label(c, words, spin, glow, laid);
    form(c, (q) => q.roundRect(-0.21, -0.145, 0.028, 0.66, 0.014), rgba('#ffffff', 0.9)); // gleam on the glass
    form(c, (q) => q.ellipse(-0.105, -0.262, 0.05, 0.013, -0.62, 0, 7), rgba('#ffffff', 0.85)); // and on its shoulder
    cap(c, 0.55 * (1 - glow), tones);
  }, turn);
}

/** Its outline as points in its own measures, from the middle of the cap clockwise: for a shape that turns into it. more = wider on every side */
export function ampoulePoints(more = 0) {
  const bow = Array.from({ length: 9 }, (_, i) => { const u = (i + 1) / 10; const v = 1 - u; return [v ** 3 * 0.115 + 3 * v * v * u * 0.115 + 3 * v * u * u * 0.25 + u ** 3 * 0.25, v ** 3 * -0.365 + 3 * v * v * u * -0.275 + 3 * v * u * u * -0.295 + u ** 3 * -0.135]; });
  const right = [[0, -0.565 - more], [0.12 + more, -0.565 - more], [0.155 + more, -0.53 - more], [0.155 + more, -0.375 + more], [0.115 + more, -0.375 + more], ...[[0.115, -0.365], ...bow, [0.25, -0.135], [0.25, 0.495]].map(([x, y]) => [x + more, y]), [0.23 + more, 0.545 + more], [0.18 + more, 0.565 + more], [0, 0.565 + more]];
  return [...right, ...right.slice(1, -1).reverse().map(([x, y]) => [-x, y])];
}

/** Points along the outline of the glass, the cap and the label, in dashes of the same length: [[x0, y0, x1, y1], …] in its own measures */
const DASHES = (() => {
  const side = AMPOULE.side;
  const curve = (from, a, b, to) => Array.from({ length: 12 }, (_, i) => { const u = (i + 1) / 12; const v = 1 - u; return [0, 1].map((n) => v ** 3 * from[n] + 3 * v * v * u * a[n] + 3 * v * u * u * b[n] + u ** 3 * to[n]); });
  const at = (y) => y - DOWN;
  const right = [[0, at(0.37)], [side - 0.07, at(0.37)], ...curve([side - 0.07, at(0.37)], [side - 0.02, at(0.37)], [side, at(0.35)], [side, at(0.3)]), [side, at(-0.33)],
    ...curve([side, at(-0.33)], [side, at(-0.49)], [0.115, at(-0.47)], [0.115, at(-0.56)]), [0.115, AMPOULE.cap[1]], [0.155, AMPOULE.cap[1]], [0.155, AMPOULE.top], [0, AMPOULE.top]];
  const left = right.map(([px, py]) => [-px, py]).reverse();
  const paths = [[...right, ...left.slice(1)]];
  const [top, foot] = AMPOULE.label;
  paths.push([[-side + 0.05, top], [side - 0.05, top]], [[-side + 0.05, foot], [side - 0.05, foot]]);
  const dashes = [];
  for (const path of paths) {
    const steps = path.slice(1).map((point, i) => Math.hypot(point[0] - path[i][0], point[1] - path[i][1]));
    const long = steps.reduce((sum, step) => sum + step, 0);
    const count = Math.round(long / 0.075);
    const place = (s) => {
      let rest = s;
      for (let i = 0; i < steps.length; i++) {
        if (rest <= steps[i] || i === steps.length - 1) return [0, 1].map((n) => mix(path[i][n], path[i + 1][n], clamp(rest / (steps[i] || 1))));
        rest -= steps[i];
      }
      return path.at(-1);
    };
    for (let i = 0; i < count; i++) {
      const [from, until] = [(i + 0.2) * (long / count), (i + 0.8) * (long / count)];
      dashes.push([place(from), place((from + until) / 2), place(until)]);
    }
  }
  return dashes;
})();

/**
 * A medicine that does not exist yet: the same ampoule as an empty dashed outline. x, y, h, turn as above
 * drawn 0..1 = how much of the outline is there, it grows from the foot to the cap · light 0..1 = light that rises in it from the foot; at 1 it is as bright as the real one
 * tone = colour of the empty outline · a = everything together
 */
export function ampouleToBe(ctx, x, y, h, t, { turn = 0, drawn = 1, light = 0, tone = '#c9cffb', a = 1 } = {}) {
  if (a <= 0 || drawn <= 0) return;
  const k = h / AMPOULE.high;
  const level = mix(AMPOULE.foot + 0.03, AMPOULE.top - 0.05, light);
  const breath = 0.92 + 0.08 * Math.sin(t * 2.2);
  ctx.save();
  ctx.globalAlpha *= a;
  if (light > 0) {
    const [mx, my] = onAmpoule([0, mix(AMPOULE.foot, 0, light)], x, y, h, turn);
    halo(ctx, mx, my, mix(0.7, 2.6, light) * k, '#e8805a', 0.38 * Math.min(1, 3 * light) * breath, { grain: 0.3 });
    halo(ctx, mx, my, mix(0.4, 1.3, light) * k, '#ffb350', 0.6 * Math.min(1, 3 * light) * breath, { grain: 0 });
  }
  scaled(ctx, x, y, k, (c) => {
    if (light > 0) {
      c.save();
      c.beginPath();
      whole(-0.012)(c);
      c.clip();
      const swell = (px) => level + 0.012 * Math.sin(t * 2.3 + px * 9) + 0.008 * Math.sin(t * 1.4 - px * 14);
      const top = Array.from({ length: 13 }, (_, i) => [-0.3 + i * 0.05, swell(-0.3 + i * 0.05)]);
      form(c, [...top, [0.3, 0.7], [-0.3, 0.7]], P.g2, orb(0, mix(0.4, 0.1, light), 0.55, P.g0, 0.95), sh(0.26, 0, 0.08, 0, P.g3, 0.7), sh(-0.26, 0, -0.14, 0, P.g3, 0.45), sh(0, 0.575, 0, 0.3, P.amber, 0.7));
      form(c, [...top, ...top.map(([px, py]) => [px, py + 0.022]).reverse()], '#ffffff');
      c.restore();
    }
    for (const dash of DASHES) {
      const height = (AMPOULE.foot - dash[1][1]) / AMPOULE.high;
      const there = clamp((drawn * 1.15 - height) / 0.15);
      if (there <= 0) continue;
      const lit = clamp((dash[1][1] - level) / 0.06 + 0.5);
      c.beginPath();
      c.moveTo(...dash[0]);
      c.quadraticCurveTo(...dash[1], ...dash[2]);
      c.lineCap = 'round';
      c.lineWidth = 0.013;
      c.strokeStyle = rgba(mixHex(tone, '#fff6d8', Math.round(lit * 8) / 8), there);
      c.stroke();
    }
  }, turn);
  ctx.restore();
}
