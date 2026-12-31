// Film #120, station Hook: what only this station draws, and two places that come back at the end of the film.
//
// FOR OTHER STATIONS
//   leitbild(ctx, t, { pitch, camY, perle: { x, y, r, rand } | null, licht, marks, leute, figur, tuer, sterne, wolken })
//       The door post, high as a house, seen from the floor, with you tiny at its foot. A real camera: pitch (radians up) may be animated, so the look goes up the post.
//       leute(ctx, K) draws whatever belongs to the post after it. K.p(X, Y, Z) → [x, y, px per metre] · K.am(share, height) = a place on the front of the post, share −.5 … .5 of its width,
//       height in metres · LEIT.marken = heights of the pencil marks · LEIT.fuss = where you stand
//   strasse(ctx, t, { wellen: [a, b, c], china, steht, leute, K, himmel, nur })
//       Your street, seen from your threshold. wellen 0..1 each: puddles gone and fence straight · trees bear fruit and all windows are lit · left and right exactly alike.
//       china: true = everything is porcelain (for a gloss that runs through the street, clip the china one over the normal one, as shot H.06 does). steht: second of the film from
//       which fountain, washing and ball stand still. leute: false = empty street. K: a kamera(), default GASSE. himmel(ctx, K): your own sky. nur: only for the cache inside.
//       markise(ctx, t, { u }) = your awning at the upper edge, drawn after the street.
//   strassenBild(key, options)  the same street, still, as a finished picture 1920×1080: strassenBild('china', { china: true }). For a pearl or a small thing.
//   spiegelbild(t, { arm })     what the pearl on the door mat shows (perfect street, small you). perle(ctx, …, { innen: spiegelbild(t, { arm }) })
//   tuerrahmen(ctx, k)          the open front door seen from the hall; k = how close we are
//   dieleAbends(ctx, t, …)      the hall in the evening
//   du(ctx, x, y, h, options)  you with one shoe on and the other in your hand
import {
  art, at, blob, circlePts, clamp, dress, even, flatLook, form, H, halo, limb, lin, memo, mix, mixHex, orb, orbIn, osc, P, personF, plate, prng, q4, rgba, s2, scaled, sh, soft, spline, type, W, widthOf, xo, personS,
} from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE, makeThing, space, turnedBody } from '../../../../bausatz/hands.mjs';
import { seeHand } from '../../../../bausatz/hands-parts.mjs';
import { wrap } from '../../../../bausatz/hands-shape.mjs';
import { legShape, handShape, headF, SHOE_SIDE } from '../../../../bausatz/person-parts.mjs';
import { coatBody, coatCut, collar, halves, HIP, hoodBehind, neckline } from '../../../../bausatz/coat.mjs';
import { seenFrom } from '../../../../bausatz/slices.mjs';
import { anlage, flur, FLUR, HOLZ, holz, lichtkreis, MUSTER, kindF, kindS, perle, pfosten, schuh, strich, WHO } from './f120_teile.mjs';

export const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
/** Steps of 1/16, for colours that change with time */
export const stufe = (u, n = 16) => Math.round(clamp(u) * n) / n;
/** A camera in a world of metres that may look up or down. X right, Y up, Z away from us. p(X, Y, Z) → [x, y, px per metre] */
export function kamera({ x = 0, y = 1.6, z = 0, pitch = 0, f = 1000, cx = W / 2, cy = H / 2 } = {}) {
  const [cos, sin] = [Math.cos(pitch), Math.sin(pitch)];
  const p = (X, Y, Z) => {
    const [dx, dy, dz] = [X - x, Y - y, Z - z];
    const k = f / Math.max(0.05, cos * dz + sin * dy);
    return [cx + dx * k, cy - (cos * dy - sin * dz) * k, k];
  };
  return { p, horizon: cy + f * Math.tan(pitch), x, y, z, pitch, f, xy: (...at3) => p(...at3).slice(0, 2) };
}

// ── you, one shoe on ──
/** You from the front or from behind: the shoe hangs in the right hand, the left foot is in a sock. shoe: false = empty hand. Everything else like personF */
export function du(ctx, x, y, h, { t = 0, shoe = true, socke = true, swing = 0, who = WHO.you, flach = null, ...options } = {}) {
  const look = flach ? flatLook(flach) : who.look;
  const thing = shoe ? (c) => {
    c.save();
    c.translate(4, 18);
    c.rotate(0.12 + swing);
    schuh(c, 34, 128, 186, { rot: 1.15, colours: flach ? [flach, flach, flach] : undefined, laces: !flach, swing: swing * 2 - 1.15, l: options.l ?? 1, r: options.r ?? 1 });
    c.restore();
  } : options.thing ?? null;
  personF(ctx, x, y, h, { t, ...who, arms: shoe ? 'hold' : 'down', raise: 0.05, ...options, look, thing });
  if (socke) scaled(ctx, x, y, h / 1000, (c) => sockeVorn(c, options.back ? 45 : -45, flach, options.l ?? 1));
}
const sockeVorn = (c, x, flach, l) => {
  form(c, limb([[x, -78], [x, -36]], [30, 31]), flach ?? '#efe3c8', !flach && sh(x - 34, 0, x - 4, 0, '#ffffff', 0.7 * l));
  form(c, (q) => blob(q, [[x - 36, -26], [x, -48], [x + 36, -26], [x + 36, 12], [x, 20], [x - 36, 12]]), flach ?? '#efe3c8', !flach && sh(x - 38, 0, x - 6, 0, '#ffffff', 0.7 * l), !flach && sh(0, 26, 0, -20, '#8f7f9c', 0.6));
};

// ── the post, high as a house ──
export const LEIT = {
  z: 7.6, b: 5.4, x: 3.1, tief: 3.0, // metres: distance, width, middle, depth
  marken: [2.9, 4.7, 6.35, 7.9, 9.35], // heights of the marks
  daten: ['', 'MAY 1', 'APR 30', 'MAY 2', 'MAY 3'], // the same four as on the near post, MAKRO.daten
  fuss: [-0.75, 0, 6.6],
};
const nachthimmel = () => memo('hook sky', () => plate(W + 200, H + 500, (x, y) => {
  const away = Math.hypot(x - 760, (y - 560) * 1.1) / 900;
  return clamp(0.08 + 0.82 * Math.exp(-(away ** 1.25)) - 0.1 * (y / 1500));
}, [[0, '#060820'], [0.35, '#0b1244'], [0.62, '#1b2d80'], [0.84, '#4a72c8'], [1, '#a9cdf2']], { grain: 0.3, seed: 3 }));
const sterne = () => art('hook stars', W + 200, H + 500, (c) => {
  const r = prng(77);
  for (let i = 0; i < 230; i += 1) {
    const [x, y, s] = [r() * (W + 200), r() * (H + 380), 0.8 + r() ** 5 * 3.4];
    form(c, circlePts(x, y, s, 14), rgba(i % 5 ? '#dfe8ff' : '#ffe9b8', 0.35 + 0.6 * r()));
  }
});
/** A bank of cloud with a flat foot and a lit back, w px long */
const wolke = (key, w, seed, licht = '#dff2ff') => art(`hook cloud ${key}`, w + 40, w * 0.24, (c) => {
  const r = prng(seed);
  const foot = w * 0.2;
  const puffs = Array.from({ length: 9 }, (_, i) => { const u = (i + 0.5) / 9; return [20 + w * (0.06 + 0.88 * u), w * (0.02 + 0.055 * Math.sin(u * Math.PI) * (0.6 + 0.7 * r()))]; });
  const path = (q) => { q.rect(-9, -9, 0, 0); for (const [px, pr] of puffs) { q.moveTo(px + pr * 1.6, foot - pr); q.ellipse(px, foot - pr, pr * 1.6, pr, 0, 0, 7); } q.moveTo(20 + w * 0.02, foot); q.roundRect(20 + w * 0.02, foot - w * 0.03, w * 0.96, w * 0.03, w * 0.015); };
  form(c, path, '#3a4f9e', sh(0, w * 0.05, 0, w * 0.17, licht, 0.85), sh(0, foot + 6, 0, foot - w * 0.06, '#18236a', 0.85));
});

export function leitbild(ctx, t, {
  pitch = 0.476, camY = 0.3, camX = 0, f = 600, perle: mond = { x: 716, y: 372, r: 336, rand: 1 }, licht = 1, marks = LEIT.marken.length, figur = true, leute = null, tuer = 1, wolken = 1, schatten = 1, innen = null,
} = {}) {
  const K = kamera({ y: camY, x: camX, pitch, f });
  const { z, b, x: px, tief } = LEIT;
  const [l, r] = [px - b / 2, px + b / 2];
  const lift = (pitch - 0.476) * f; // the sky goes down when we look up
  ctx.drawImage(nachthimmel(), -100, -420 + lift * 0.9);
  ctx.drawImage(sterne(), -100, -420 + lift * 0.9);
  if (mond) {
    halo(ctx, mond.x, mond.y, mond.r * 3.1, '#7fb6f0', 0.42);
    perle(ctx, mond.x, mond.y, mond.r, { rand: mond.rand ?? 1, licht: [-0.36, -0.46], innen, glow: 1.2 });
  }
  if (wolken) {
    ctx.drawImage(wolke('a', 900, 5), -190 + t * 5, 520 + lift * 0.9, 900, 208);
    ctx.drawImage(wolke('c', 520, 8), 236 + t * 7, 96 + lift * 0.9, 400, 92);
  }
  const am = (share, height) => K.p(px + share * b, height, z);
  // the floor, boards towards us, wet with the light of the pearl
  const ground = Math.min(H + 60, K.horizon);
  if (ground < H + 40) {
    form(ctx, box(-60, ground, W + 120, H + 60 - ground), '#0d1346', sh(0, ground - 4, 0, ground + 120, '#3a5ab8', 0.75), sh(0, H + 40, 0, ground + 60, '#05071c', 0.8));
    const near = 0.75;
    for (let i = -14; i < 15; i += 1) {
      const X = i * 0.62;
      const [a, c, d, e] = [K.xy(X, 0, near), K.xy(X + 0.6, 0, near), K.xy(X + 0.6, 0, 60), K.xy(X, 0, 60)];
      const tone = [0.0, 0.5, 0.22, 0.7, 0.35][(i + 20) % 5];
      form(ctx, [a, c, d, e], mixHex('#1a2260', '#3a2a5c', tone), sh(0, ground, 0, ground + 95, mixHex('#6f97e0', '#a6c6f4', tone), 0.8), sh(0, H + 30, 0, ground + 70, '#070a26', 0.75));
    }
    if (mond) halo(ctx, mond.x + 60, ground + 40, 620, '#a9d8f4', 0.5 * licht, { flat: 0.17 });
  }
  if (tuer) { // the leaf of the door, a dark green wall in the night
    const Z = z + 1.1;
    const D = (X, Y) => K.xy(X, Y, Z);
    form(ctx, [D(r - 0.4, 0.25), D(60, 0.25), D(60, 60), D(r - 0.4, 60)], '#0c2433', sh(1290, 0, 1720, 0, '#1f5548', 0.55), sh(0, 60, 0, 520, '#07122a', 0.85));
    form(ctx, [D(r + 1.5, 3.1), D(60, 3.1), D(60, 60), D(r + 1.5, 60)], '#0a1c2c', sh(1500, 0, 1760, 0, '#173f3e', 0.5), sh(0, 60, 0, 460, '#060f24', 0.85));
    form(ctx, [D(r + 1.5, 3.1), D(60, 3.1), D(60, 3.45), D(r + 1.8, 3.45)], '#2c6a58');
    form(ctx, [D(r + 1.5, 3.1), D(r + 1.8, 3.45), D(r + 1.8, 60), D(r + 1.5, 60)], '#1d4a48');
    form(ctx, [D(r - 0.4, 0), D(60, 0), D(60, 0.25), D(r - 0.4, 0.25)], '#04060f');
  }
  // the post itself: its left side looks to the pearl, its front gets the light at a low angle
  const [ls, rs] = [K.xy(l, 0, z), K.xy(r, 0, z)];
  const top = 90;
  const F = (X, Y, Z) => K.xy(X, Y, Z);
  if (schatten && ground < H) form(ctx, [ls, rs, F(r + 5.5, 0, 1.6), F(l + 3.3, 0, 1.6)], null, (c) => { c.fillStyle = rgba('#04061c', 0.62); c.fillRect(0, 0, W, H); });
  form(ctx, [F(l, 0, z + tief), F(l, 0, z), F(l, top, z), F(l, top, z + tief)], '#5a6bb0', sh(F(l, 0, z + tief)[0] - 10, 0, F(l, 3, z)[0] + 60, 0, '#d9f1ff', 0.85), sh(0, ground + 10, 0, ground - 300, '#1a2060', 0.6 * (1.4 - licht)));
  const wood = holz('post nah', 900, 2700, { tone: 'lampe' });
  const perMetre = 900 / b;
  for (let y = -12; y < Math.min(H + 12, Math.max(ls[1], 0)); y += 3) { // row by row: which height of the post do we see there?
    const ray = Math.atan((H / 2 - y) / f) + pitch;
    const height = camY + Math.tan(Math.min(1.553, ray)) * (z - 0);
    if (height < 0 || y > ls[1] - 2) continue;
    const [sx, , k] = K.p(l, height, z);
    const v = (height * perMetre + 300) % 5400;
    const row = v < 2700 ? 2699 - v : v - 2700;
    ctx.drawImage(wood, 0, clamp(row, 0, 2690), 900, Math.min(9, Math.max(1.5, (3 * perMetre) / k)), sx, y, b * k, 3.6);
  }
  const front = [F(l, 0, z), F(r, 0, z), F(r, top, z), F(l, top, z)];
  const [cx1, cy1] = [am(0, 5)[0], am(0, 5)[1]];
  const dark = mix(ground + 60, ground - 760, 1 - licht);
  form(ctx, front, null,
    sh(rs[0] + 20, cy1, ls[0] + 60, cy1 - 60, '#1a0f3a', 0.94), sh(rs[0] + 10, cy1 + 20, cx1 + 60, cy1, '#0c0a2c', 0.8),
    sh(ls[0] - 30, ls[1], ls[0] + 170, ls[1] - 40, '#fff3cc', 0.62), sh(ls[0] - 40, ls[1], ls[0] + 60, ls[1], '#eafaff', 0.5),
    sh(0, dark + 260, 0, dark - 240, '#0b0c34', 0.92), sh(0, -40, 0, 300, '#0d1140', 0.55));
  const corner = [F(l, 0, z), F(l, top, z)];
  form(ctx, [corner[0], corner[1], [corner[1][0] + 1.5, corner[1][1]], [corner[0][0] + 7, corner[0][1]]], rgba('#f4fdff', 0.75));
  // the marks, long as beams
  for (let i = 0; i < marks; i += 1) {
    const [mx, my, k] = am(-0.42, LEIT.marken[i]);
    const u = Math.min(1, marks - i);
    const long = b * (0.68 + 0.05 * ((i * 7) % 3)) * k;
    strich(ctx, mx, my, long, { u, thick: 0.125 * k, seed: i + 3, color: '#150f2e', tilt: -0.008 });
    if (LEIT.daten[i]) type(ctx, LEIT.daten[i], mx + long * 0.99, my - 0.2 * k, { size: 0.74 * k, font: 'italic', align: 'right', color: '#150f2e', a: u });
  }
  if (figur) {
    const [fx, fy, k] = K.p(...LEIT.fuss);
    const h = 1.75 * k;
    ctx.save();
    ctx.globalAlpha *= 0.75;
    form(ctx, (q) => blob(q, [[fx - 0.13 * h, fy - 3], [fx + 0.13 * h, fy - 3], [fx + 0.62 * h, fy + 0.62 * h], [fx + 0.5 * h, fy + 0.95 * h], [fx + 0.3 * h, fy + 0.8 * h]]), '#050822');
    ctx.restore();
    halo(ctx, fx, fy - h * 0.55, h * 1.1, '#ffd58a', 0.18);
    du(ctx, fx, fy, h, { t, back: 1, l: 1, r: 0.25, nod: 0.9, turn: 0.2, swing: osc(t, 0.12, 2, 1.6) });
  }
  leute?.(ctx, { ...K, am, ground });
  if (wolken) {
    ctx.save();
    ctx.globalAlpha *= 0.92;
    ctx.drawImage(wolke('b', 700, 9, '#eefaff'), 920 + t * 9, -60 + lift, 760, 178);
    ctx.restore();
  }
}

// ── H.02 · the valley without a fault: we draw the right half, the left one is its mirror image ──
const HALB = 1080; // px of a half, 120 of them beyond the edge
const spiegeln = (ctx, picture, y, x = 0) => {
  for (const flip of [1, -1]) {
    ctx.save();
    ctx.translate(W / 2, 0);
    ctx.scale(flip, 1);
    ctx.drawImage(picture, x - 0.5, y, HALB, picture.height * (HALB / picture.width));
    ctx.restore();
  }
};
const ball = (c, x, y, r, [base, lit, dark]) => {
  form(c, limb([[x, y + r * 0.8], [x, y + r * 1.62]], [r * 0.075, r * 0.085]), '#8f9fd0');
  form(c, circlePts(x, y, r, 90), base, orb(x, y + r * 1.05, r * 1.15, dark, 0.8, 1.2), orb(x, y - r * 0.5, r * 0.95, lit, 0.95, 1.3));
  form(c, (q) => q.ellipse(x, y - r * 0.56, r * 0.2, r * 0.1, 0, 0, 7), rgba('#ffffff', 0.9));
};
const TAL = {
  aqua: ['#9fdbe2', '#f2ffff', '#5f9fc4'], rosa: ['#efc9d8', '#fffafc', '#b58fc0'], perl: ['#cfd6f2', '#ffffff', '#8f9bd2'],
};
const talHimmel = () => memo('hook tal sky', () => plate(W + 200, 760, (x, y) => clamp(0.12 + 0.86 * (y / 720) - 0.16 * Math.exp(-(((x - 1060) / 620) ** 2))),
  [[0, '#7f9fe4'], [0.35, '#a9c4f3'], [0.65, '#dfe0f8'], [0.85, '#fbe9ee'], [1, '#fffaf0']], { grain: 0.2, seed: 21 }));
const huegel = (k) => art(`hook tal hill ${k}`, HALB, 820, (c) => {
  const [y, base, lit, dark] = [[330, '#b9c9ef', '#f6f7ff', '#8fa3dc'], [420, '#a9dbe3', '#f0feff', '#74aed0'], [560, '#d9d2f2', '#fffaff', '#a196d6']][k];
  const top = [[[0, 58], [200, 0], [470, -74], [760, -10], [1080, -96]], [[0, 88], [150, 40], [420, -30], [760, 26], [1080, -46]], [[0, 190], [190, 118], [470, 26], [800, 10], [1080, -44]]][k];
  form(c, (q) => { q.moveTo(0, 820); q.lineTo(0, y + top[0][1]); blob(q, top.map(([x, dy]) => [x, y + dy]), { close: false, move: false }); q.lineTo(1080, 820); q.closePath(); }, base,
    sh(0, y - 90, 0, y + 110, lit, 0.9), sh(0, 820, 0, y + 150, dark, 0.7));
  const line = (x) => { const p = spline(top.map(([a, dy]) => [a, y + dy]), 20); const q = p.find(([a]) => a >= x) ?? p.at(-1); return q[1]; };
  const rows = [[[250, 20, 'aqua'], [330, 24, 'perl'], [420, 27, 'aqua'], [510, 27, 'perl'], [600, 24, 'aqua'], [685, 21, 'perl'], [900, 22, 'aqua'], [980, 26, 'perl']],
    [[170, 34, 'rosa'], [270, 42, 'perl'], [385, 48, 'rosa'], [500, 48, 'perl'], [615, 42, 'rosa'], [760, 38, 'perl'], [880, 44, 'rosa'], [1000, 50, 'perl']],
    [[330, 74, 'aqua'], [500, 92, 'rosa'], [690, 104, 'aqua'], [890, 112, 'rosa'], [1070, 112, 'aqua']]][k];
  for (const [x, r, tone] of rows) ball(c, x, line(x) - r * 1.36, r, TAL[tone]);
});
/** A cloud like a printed word: round at both ends, lit from inside */
const wort = (ctx, x, y, w, h) => form(ctx, (q) => q.roundRect(x - w / 2, y - h / 2, w, h, h / 2), '#f3f2ff', sh(0, y - h, 0, y + h * 0.1, '#ffffff', 0.9), sh(0, y + h * 0.62, 0, y - h * 0.1, '#c3c4f0', 0.75));
export const LUECKE = { x: 960, y: 262, w: 372, h: 104 };
/** offen 0..1 = the one word in the middle that is missing, strichA = brightness of the cursor */
export function tal(ctx, t, { offen = 1, share = 0.5 } = {}) {
  ctx.drawImage(talHimmel(), -100, -100);
  const push = 1 + 0.12 * share;
  const from = (depth, draw) => { const k = 1 + (push - 1) * depth; scaled(ctx, W / 2 * (1 - k), 470 * (1 - k), k, draw); };
  const reihen = [[56, 44, [230, 150, 270]], [140, 50, [190, 300, 170, 240]], [LUECKE.y, 62, [0, 250, 150, 300]], [386, 46, [320, 190, 260, 120]], [462, 30, [140, 210, 110, 170, 150]]];
  from(0.4, (c) => {
    halo(c, 960, 330, 760, '#ffffff', 0.55, { grain: 0 });
    reihen.forEach(([y, h, words], row) => {
      const gap = 40 - row * 3;
      let x = row === 2 ? LUECKE.w / 2 + gap : words[0] / 2 + gap;
      if (row !== 2) wort(c, 960, y, words[0], h);
      words.slice(1).forEach((w) => { for (const side of [-1, 1]) wort(c, 960 + side * (x + w / 2), y, w, h); x += w + gap; });
    });
    // the gap: a hole in the perfect sky, as wide as one word
    const { x, y, w, h } = LUECKE;
    const o = s2(offen);
    if (o < 1) { c.save(); c.globalAlpha *= 1; wort(c, x, y, w * (1 - o * 0.0), 62); c.restore(); }
    if (o > 0) {
      const [hw, hh] = [w * mix(0.2, 1, o), mix(10, h, o)];
      form(c, (q) => q.roundRect(x - hw / 2 - 5, y - hh / 2 - 5, hw + 10, hh + 10, hh / 2 + 5), '#ffffff');
      form(c, (q) => q.roundRect(x - hw / 2, y - hh / 2, hw, hh, hh / 2), '#142a7a', sh(0, y - hh / 2 - 4, 0, y + hh * 0.2, '#0a1246', 0.9), sh(0, y + hh / 2 + 6, 0, y, '#3f7be0', 0.6));
    }
  });
  from(0.6, (c) => spiegeln(c, huegel(0), 170));
  from(0.8, (c) => spiegeln(c, huegel(1), 205));
  from(1.1, (c) => {
    spiegeln(c, huegel(2), 250);
    // the way: straight through the middle
    form(c, [[946, 742], [974, 742], [1250, 1100], [670, 1100]], '#fff6ea', sh(0, 1100, 0, 800, '#e8d3ea', 0.8));
    for (let i = 0; i < 5; i += 1) for (const side of [-1, 1]) { const k = 1.7 ** i; ball(c, 960 + side * (24 + 21 * k), 738 + 17 * k - 9 * k, 7 * k, TAL[i % 2 ? 'rosa' : 'aqua']); }
  });
}
export const cursor = (ctx, x, y, h, a, { rot = 0, farbe = '#ffffff', w = 0.13 } = {}) => {
  if (a <= 0) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha *= a;
  halo(ctx, 0, 0, h * 1.1, farbe === '#ffffff' ? P.c1 : farbe, 0.6, { grain: 0 });
  form(ctx, (q) => q.roundRect(-h * w / 2, -h / 2, h * w, h, h * w * 0.3), farbe);
  ctx.restore();
};

// ── H.03 · you take off your shoes: on one leg, bent over, the other knee up ──
/** x, y = the foot you stand on, h = height. aus 0..1 = how far the shoe has come off, auf 0..1 = you straighten up and listen */
export function schuhAus(ctx, x, y, h, { t = 0, aus = 0, auf = 0, l = 1, r = 0.4, look = WHO.you.look, wackel = 1 } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const seen = seenFrom(Math.PI / 2);
    const light = { l, r };
    const lean = 0.02 * Math.sin(t * 2.6) * wackel;
    c.rotate(lean);
    const bow = mix(0.62, 0.26, auf) + 0.02 * Math.sin(t * 1.9);
    const [coat, coatLit, coatDark] = look.coat;
    const [base, edge, shadow] = look.legs;
    const hip = [-6, -486];
    // the leg you stand on
    legShape(c, { ...look, legs: [mixHex(base, shadow, 0.5), edge, shadow] }, [[hip[0], hip[1] + 20], [18, -262], [-8, -46]], [66, 47, 31], { l: l * 0.5, dark: [0, -400, 0, -190] });
    c.save();
    c.translate(-8, -4);
    form(c, (q) => blob(q, SHOE_SIDE), look.shoe, sh(-40, -20, 0, -20, coatLit, l * 0.5));
    c.restore();
    // torso data: the shoulder after the bow
    const turn = (px, py) => { const [dx, dy] = [px, py - HIP]; return [dx * Math.cos(bow) - dy * Math.sin(bow), HIP + dx * Math.sin(bow) + dy * Math.cos(bow)]; };
    const knee = [mix(236, 226, auf), mix(-556, -520, auf)];
    const ankle = [mix(222, 206, auf), mix(-334, -296, auf)];
    const off = aus * mix(1, 1.5, auf);
    const heel = [ankle[0] - 6 + off * 60, ankle[1] + 44 + off * 40 - off * auf * 36];
    const arm = (far) => {
      const [sx, sy] = turn(far ? 12 : -10, -764);
      const hand = far ? [heel[0] + 66, heel[1] - 26] : [heel[0] - 26, heel[1] - 26];
      const mid = [(sx + hand[0]) / 2 + (far ? -14 : -62), (sy + hand[1]) / 2 + 6];
      return { bones: [[sx, sy], mid, hand], hand };
    };
    const farArm = arm(true);
    form(c, limb(farArm.bones, [42, 38, 30]), coatDark);
    handShape(c, { ...look, skin: [mixHex(look.skin[0], look.skin[2], 0.5), look.skin[0], look.skin[2]] }, ...farArm.hand, 1.4, 1);
    // the lifted leg
    legShape(c, look, [[hip[0] + 4, hip[1] + 10], knee, ankle], [68, 50, 31], { dark: [-40, -470, 120, -500] });
    form(c, limb([[hip[0] + 4, hip[1] + 10], knee, ankle], [68, 50, 31]), null, sh(knee[0] - 60, knee[1] - 74, knee[0] - 20, knee[1] + 14, edge, 0.95), sh(knee[0] + 60, 0, knee[0] + 6, 0, edge, 0.7));
    c.save(); // the sock
    c.translate(ankle[0], ankle[1] + 42);
    c.rotate(0.5);
    form(c, (q) => blob(q, SHOE_SIDE.map(([a, b, e]) => [a * 0.92, b * 0.92, e])), '#efe3c8', sh(-40, -20, 10, -20, '#ffffff', 0.7), sh(0, 14, 0, -16, '#9a87a0', 0.6));
    form(c, limb([[-2, -84], [-2, -36]], [32, 31]), '#efe3c8', sh(-36, 0, -6, 0, '#ffffff', 0.7 * l));
    c.restore();
    c.save(); // the shoe on its way
    c.translate(heel[0], heel[1]);
    c.rotate(0.5 + 0.35 * off);
    schuh(c, 26, 2, 156, { l, r: 0.4, laces: true, swing: 0.3 * Math.sin(t * 3) - 0.4 });
    c.restore();
    // body
    const [skirt, torso] = halves(coatCut(0));
    coatBody(c, look, seen, skirt, { t, pull: [-6, 26], l, r, shade: 0.5 });
    c.save();
    c.translate(0, HIP);
    c.rotate(bow);
    c.translate(0, -HIP);
    hoodBehind(c, look, seen, light);
    coatBody(c, look, seen, torso, { t, l, r, shade: 0.5, hem: false });
    neckline(c, look, seen);
    c.save();
    c.translate(mix(8, 4, auf), -922);
    c.rotate(mix(-0.1, -bow, auf));
    headF(c, look, 'short', 1, mix(-0.5, 0.35, auf), { l, r, hood: 0, back: 0 });
    c.restore();
    collar(c, look, seen, light);
    c.restore();
    const near = arm(false);
    const sleeve = limb(near.bones, [50, 45, 31]);
    const left = Math.min(...sleeve.map(([px]) => px));
    form(c, sleeve, coat, sh(left + 160, -600, left + 60, -620, coatDark, 0.5), sh(left - 6, 0, left + 40, 0, coatLit, l));
    handShape(c, look, ...near.hand, 1.2, -1);
  });
}
/** Things of the family on the hooks, and your hat on the last one */
export function garderobe(ctx, t) {
  const [a, b, d] = FLUR.hooks;
  const mantel = (x, y, h, [base, lit, dark], sway) => {
    const p = (dx, dy) => [x + dx + sway * (dy / h), y + dy];
    form(ctx, (q) => blob(q, [p(0, 14), p(34, 34), p(56, 66), p(62, h * 0.6), p(74, h), p(20, h + 8), p(-34, h + 4), p(-62, h - 4), p(-52, h * 0.55), p(-46, 66), p(-28, 32)]), base, sh(x + 82, 0, x + 14, 0, lit, 0.7), sh(x - 70, 0, x - 8, 0, dark, 0.8));
    form(ctx, [p(-2, 40), p(4, 40), p(10, h), p(2, h)], rgba(dark, 0.8));
  };
  mantel(a[0] + 22, a[1] + 14, 330, WHO.father.look.coat, osc(t, 5, 1));
  mantel(b[0] + 22, b[1] + 14, 196, WHO.daughter.look.coat, osc(t, 5, 2));
  hut(ctx, d[0] + 24, d[1] + 24, 1);
}
export const HUT = { x: 498, y: 366 }; // the edge of light under its brim
export function hut(ctx, x, y, k, { rand = 1 } = {}) {
  scaled(ctx, x, y, k, (c) => {
    form(c, (q) => blob(q, [[-46, 34], [-40, -6], [-20, -22], [0, -15], [22, -23], [42, -5], [48, 34], [0, 44]]), '#33285c', sh(60, 0, 0, 0, '#f0b46a', 0.75), sh(-56, 0, -14, 0, '#120d30', 0.8));
    form(c, (q) => blob(q, [[-47, 18], [0, 27], [48, 18], [49, 34], [0, 43], [-48, 34]]), '#d79f38', sh(-56, 0, 0, 0, '#5a3318', 0.8));
    form(c, (q) => q.ellipse(0, 36, 86, 13, 0.03, 0, 7), '#2a2050', sh(96, 0, 10, 0, '#d98f4e', 0.8));
    form(c, (q) => q.roundRect(-58, 42, 116, 5.4, 2.7), mixHex('#3a2a50', '#ffe6ae', rand));
  });
}
/** The hall with its people things, camera already applied */
export function dieleAbends(ctx, t, { muster, kreis = 0, on = 1 } = {}) {
  flur(ctx, t, { wann: 'nacht', muster, on, marks: 5 });
  garderobe(ctx, t);
  if (kreis > 0) lichtkreis(ctx, 838, 884, 150 * mix(0.6, 1, s2(kreis)), { flat: 0.2, a: kreis });
}
/** Banister in front of the lens */
export const gelaender = () => soft('hook banister', 700, 1200, (c) => {
  for (let i = 0; i < 4; i += 1) form(c, limb([[150 + i * 150, 330 - i * 96], [150 + i * 150, 560 - i * 60], [150 + i * 150, 1200]], [24, 34, 26]), '#0d0a26', sh(110 + i * 150, 0, 150 + i * 150, 0, '#8a4f34', 0.8));
  form(c, limb([[-10, 420], [180, 316], [720, -40]], [40, 40, 40]), '#120d2e', sh(0, 250, 40, 360, '#b06a3e', 0.6));
}, 14);

// ── H.04, H.05 · black earth, tracks, wheat ──
const KORN = ['#e2a63c', '#fff0b4', '#7c4a1c'];
/** An ear of wheat with its stalk. foot, then tip: a curve through points; dick = thickness of the ear in px */
export function aehre(ctx, points, dick, { lit = 1, colours = KORN, korn = 9 } = {}) {
  const [base, light, dark] = colours;
  const line = spline(points, 14);
  form(ctx, limb(line, line.map((_, i) => dick * mix(0.2, 0.1, i / line.length))), mixHex(base, dark, 0.35), sh(line[0][0] - dick * 0.3, 0, line[0][0] + dick * 0.1, 0, light, 0.5 * lit));
  const n = line.length - 1;
  const at2 = (u) => { const k = Math.min(n - 1e-6, u * n); const i = Math.floor(k); return [mix(line[i][0], line[i + 1][0], k - i), mix(line[i][1], line[i + 1][1], k - i), Math.atan2(line[i + 1][1] - line[i][1], line[i + 1][0] - line[i][0])]; };
  const total = line.reduce((sum, q, i) => (i ? sum + Math.hypot(q[0] - line[i - 1][0], q[1] - line[i - 1][1]) : 0), 0);
  const ear = Math.min(0.5, (dick * 0.62 * korn) / total); // share of the stalk that carries grain
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i <= korn; i += 1) {
    const [x, y, turn] = at2(1 - ear + (ear * i) / korn);
    for (const side of i === korn ? [0] : [-1, 1]) {
      const a = turn + side * 0.5;
      const [gx, gy] = [x + Math.cos(turn + side * 1.5) * dick * 0.3 * Math.abs(side), y + Math.sin(turn + side * 1.5) * dick * 0.3 * Math.abs(side)];
      ctx.strokeStyle = rgba(light, 0.55);
      ctx.lineWidth = Math.max(0.6, dick * 0.035);
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx + Math.cos(turn + side * 0.26) * dick * 2.1, gy + Math.sin(turn + side * 0.26) * dick * 2.1);
      ctx.stroke();
      form(ctx, (q) => q.ellipse(gx + Math.cos(a) * dick * 0.34, gy + Math.sin(a) * dick * 0.34, dick * 0.5, dick * 0.25, a, 0, 7), side > 0 ? mixHex(base, dark, 0.18) : base,
        dick > 9 && sh(gx + Math.cos(a) * dick, gy + Math.sin(a) * dick - dick * 0.3, gx, gy + dick * 0.1, light, 0.85 * lit), dick > 16 && sh(gx - Math.cos(a) * dick * 0.3, gy + dick * 0.4, gx + dick * 0.1, gy, dark, 0.6));
    }
  }
  ctx.restore();
}
/** A tuft for one imprint of the track: 260 × 420 units, foot at the bottom */
const bueschel = (v) => art(`hook tuft ${v}`, 260, 440, (c) => {
  const r = prng(300 + v);
  for (let i = 0; i < 9; i += 1) {
    const x = 50 + i * 20 + (r() - 0.5) * 16;
    const tip = 70 + r() * 90;
    const sway = (r() - 0.5) * 70;
    aehre(c, [[x, 440], [x + sway * 0.2, 280], [x + sway, tip]], 15 + r() * 4, { korn: 7 });
  }
}, 0.8);
const ackerHimmel = () => memo('hook field sky', () => plate(W + 200, 700, (x, y) => clamp(0.05 + 0.95 * (y / 470) ** 1.7 * (0.55 + 0.45 * Math.exp(-(((x - 1320) / 700) ** 2)))),
  [[0, '#0b1040'], [0.28, '#2b2566'], [0.52, '#7d3f6a'], [0.74, '#e07f4e'], [0.9, '#ffc873'], [1, '#fff0c0']], { grain: 0.28, seed: 31 }));
export const ACKER = kamera({ y: 1.75, pitch: -0.17, f: 1050, cx: 1000 });
const bogen = (z) => 0.0062 * Math.max(0, z - 5) ** 1.72; // the way of the tank bends to the right
const SPUR = [-1.32, 1.32];
/** The places of the seed holes, one for every hole of the intercom: [x, y, radius] on screen */
export const saat = (K = ACKER) => Array.from({ length: 127 }, (_, i) => {
  const [row, col] = [Math.floor(i / 9), i % 9];
  const [x, y, k] = K.p(-3.5 + col * 0.88 + (row % 2) * 0.3, 0, 2.35 + row * 0.62 + row * row * 0.045);
  return [x, y, 0.07 * k];
});
function panzer(ctx, x, y, k, { senk = 0, t = 0 } = {}) { // from behind, metres
  scaled(ctx, x, y, k / 100, (c) => { // units: cm
    c.scale(1, -1);
    c.translate(0, 0);
    c.scale(1, -1);
    const S = (pts, col, ...st) => form(c, pts, col, ...st);
    const sun = '#ffc27a';
    for (const side of [-1, 1]) {
      S(box(side * 132 - 34, -106, 68, 106), '#17132c', sh(side * 132 + 40, 0, side * 132 - 10, 0, sun, 0.5));
      for (let i = 0; i < 7; i += 1) S(box(side * 132 - 34, -100 + i * 15 + ((t * 60) % 15), 68, 6), '#3a3050', sh(side * 132 + 40, 0, side * 132 - 20, 0, sun, 0.5));
    }
    S([[-150, -108], [-128, -150], [128, -150], [150, -108], [104, -52], [-104, -52]], '#2f3a4a', sh(160, 0, 30, 0, sun, 0.6), sh(0, -40, 0, -110, '#12142c', 0.8));
    S(box(-70, -118, 52, 34), '#141a30'); S(box(18, -118, 52, 34), '#141a30');
    c.save(); // the barrel, pointing to the left and down at the end
    c.translate(-60, -186);
    c.rotate(-senk * 0.42 + 0.02);
    S([[0, -9], [-250, -7], [-250, 9], [0, 11]], '#27303f', sh(0, -14, 0, 4, sun, 0.55));
    S(box(-272, -12, 30, 26), '#1b2233', sh(0, -14, 0, 6, sun, 0.5));
    c.restore();
    form(c, (q) => blob(q, [[-96, -150], [-84, -204], [-30, -226], [44, -224], [90, -200], [100, -150]]), '#37445a', sh(110, 0, 0, 0, sun, 0.75), sh(0, -140, 0, -200, '#171b34', 0.7));
    form(c, (q) => q.ellipse(28, -226, 34, 12, 0, 0, 7), '#222c40', sh(70, 0, 10, 0, sun, 0.7));
  });
}
/** weg 0..1 = how far the tank has gone, wachs(z) 0..1 = how high the wheat stands there */
export function acker(ctx, t, { weg = 1, wachs = () => 0, senk = 0, loecher = 1, K = ACKER, oben = 0 } = {}) {
  ctx.drawImage(ackerHimmel(), -100, K.horizon - 470 - oben);
  const hz = K.horizon - oben;
  halo(ctx, 1330, hz - 10, 520, '#ffd58a', 0.55, { flat: 0.6 });
  const G = (X, Z, Y = 0) => { const [a, b] = K.p(X, Y, Z); return [a, b - oben]; };
  form(ctx, box(-60, hz, W + 120, H - hz + 100), '#17112c', sh(0, hz - 4, 0, hz + 130, '#b05a44', 0.8), sh(0, H + 60, 0, hz + 220, '#0a0820', 0.85));
  // ploughed ridges, their backs wet
  for (let i = -26; i <= 26; i += 1) {
    if (Math.abs(i) < 1) continue;
    const X = i * 0.88 + 0.44;
    const ridge = [];
    const back = [];
    for (const z of [1.5, 2.4, 4, 7, 12, 22, 44, 90]) { ridge.push(G(X - 0.2 + bogen(z) * 0.4, z)); back.unshift(G(X + 0.16 + bogen(z) * 0.4, z)); }
    form(ctx, [...ridge, ...back], '#241a3e', sh(0, hz, 0, hz + 170, '#ffb469', 0.7), sh(ridge[2][0] + 90, 0, ridge[2][0] - 10, 0, '#6d4166', 0.35));
  }
  if (loecher) for (const [x, y, r] of saat(K)) form(ctx, (q) => q.ellipse(x, y - oben, r, r * 0.42, 0, 0, 7), '#05040f', r > 9 && sh(x, y - oben + r * 0.6, x, y - oben, '#7a4a58', 0.6));
  // the tracks as far as the tank has come
  const Z = mix(5.4, 44, weg);
  for (const lane of SPUR) {
    const [left, right] = [[], []];
    for (const z of [1.2, 2, 3, 4.5, 6.5, 9, 13, 18, 25, 33, 44].filter((v) => v < Z).concat(Z)) { left.push(G(lane - 0.36 + bogen(z), z)); right.unshift(G(lane + 0.36 + bogen(z), z)); }
    form(ctx, [...left, ...right], '#0a0719', sh(0, hz, 0, hz + 120, '#7a3c44', 0.7));
    for (let z = 1.35; z < Z; z += 0.3 + z * 0.012) { // the imprint of every link, filled with water: it shows the sky
      const [a, b, c, d] = [G(lane - 0.33 + bogen(z), z), G(lane + 0.33 + bogen(z), z), G(lane + 0.33 + bogen(z), z + 0.17), G(lane - 0.33 + bogen(z), z + 0.17)];
      form(ctx, [a, b, c, d], mixHex('#4d3a78', '#ffc47c', clamp((z - 2) / 22)), z < 9 && sh(a[0] - 6, 0, mix(a[0], b[0], 0.7), 0, '#120c28', 0.75), z < 7 && sh(0, c[1] - 3, 0, mix(c[1], a[1], 0.6), '#ffcf9a', 0.75));
    }
  }
  const tank = K.p(bogen(Z), 0, Z);
  const stand = () => panzer(ctx, tank[0], tank[1] - oben, tank[2], { senk, t: weg < 1 ? t : 0 });
  const rows = [];
  for (let z = 1.62; z < 44; z += 0.36 + z * 0.03) rows.push(z);
  rows.reverse();
  let done = false;
  for (const z of rows) {
    if (!done && z < Z) { stand(); done = true; }
    const g = wachs(z);
    if (g <= 0.01) continue;
    SPUR.forEach((lane, j) => {
      const [x, y, k] = K.p(lane + bogen(z), 0, z);
      const sway = 0.035 * Math.sin(t * 1.7 + z * 0.8 + j);
      ctx.save();
      ctx.translate(x, y - oben + 4);
      ctx.transform(1, 0, -sway, 1, 0, 0);
      ctx.drawImage(bueschel(Math.floor(z * 7 + j) % 4), -0.42 * k, -1.32 * k * g, 0.84 * k, 1.34 * k * g);
      ctx.restore();
    });
  }
  if (!done) stand();
}
/** The big ears in front: they stand (dach 0) or lean together to a roof (dach 1). hoch 0..1 = how far they have grown, auf 0..1 = the roof swings open again */
export function halme(ctx, t, { hoch = 1, dach = 0, auf = 0, still = false } = {}) {
  if (hoch <= 0) return;
  if (!still) { // each side sways as a whole; once the roof is closed it is a finished picture
    const fertig = hoch >= 1 && dach >= 1 && auf <= 0;
    for (const side of [-1, 1]) {
      const a = 0.005 * Math.sin(t * 1.4 + side);
      ctx.save();
      ctx.translate(960 + side * 800, 1130); ctx.rotate(a); ctx.translate(-960 - side * 800, -1130);
      if (fertig) ctx.drawImage(art(`hook roof of wheat ${side}`, W + 200, H + 120, (c) => { c.translate(100, 60); halme(c, 0, { hoch, dach, still: side }); }), -100, -60, W + 200, H + 120);
      else halme(ctx, t, { hoch, dach, auf, still: side });
      ctx.restore();
    }
    return;
  }
  const r = prng(55);
  for (let i = 0; i < 20; i += 1) {
    const depth = i / 19;
    const [a, b, c] = [r(), r(), r()];
    for (const side of [still]) {
      const foot = [960 + side * (980 - depth * 170 - a * 180), 1130];
      const sway = 10 * (1 - s2(dach)) * Math.sin(t * 1.4 + i * 0.9 + side);
      const up = [[foot[0] - side * 20, 760], [foot[0] - side * 40 + sway * 0.5, 480 + b * 90], [foot[0] - side * 60 + sway, 210 + c * 210]];
      const reach = 90 + depth * 430 + b * 60;
      const roof = [[foot[0] - side * 10, 640 + 40 * b], [foot[0] - side * (150 + 70 * depth), 250 + 80 * a - depth * 70], [960 + side * (600 - reach * 1.08) + sway * 0.6, 150 + 170 * c + (1 - depth) * 60]];
      const open = [[foot[0] + side * 60, 560], [foot[0] - side * 60, 40], [foot[0] - side * 40, -420]];
      const pts = [foot, ...up.map((p, k) => [0, 1].map((axis) => mix(mix(p[axis], roof[k][axis], s2(clamp(dach * 1.35 - depth * 0.35))), open[k][axis], s2(clamp(auf * 1.3 - (1 - depth) * 0.3)))))];
      const grown = pts.map(([x, y]) => [mix(foot[0], x, mix(0.7, 1, hoch)), mix(1130, y, hoch)]);
      const shade = 0.42 * (1 - depth);
      aehre(ctx, grown, 30 + 10 * a, { colours: KORN.map((colour) => mixHex(colour, '#3a1d3a', shade)), lit: 1, korn: 11 });
    }
  }
}
/** Everyone you love, asleep in a row under one blanket. y = upper edge of the pillow */
export function schlafende(ctx, t, y) {
  const breath = (i) => 3 * Math.sin(t * 1.5 + i * 0.9);
  halo(ctx, 960, y + 110, 760, '#ffd08a', 0.42, { flat: 0.55 });
  form(ctx, (q) => blob(q, [[372, y + 96], [420, y + 6], [700, y - 14], [1220, y - 14], [1500, y + 6], [1548, y + 96], [1500, y + 210], [420, y + 210]]), '#e6d3c4', sh(0, y - 20, 0, y + 90, '#fff3d6', 0.9), sh(0, y + 200, 0, y + 90, '#7d5a86', 0.8));
  const row = [[500, WHO.old, 0.34, 1.0], [668, WHO.father, -0.2, 1.06], [812, { ...WHO.daughter }, 0.24, 0.84], [944, WHO.boy, -0.34, 0.76], [1082, WHO.woman1926, 0.16, 1.0], [1244, WHO.engineer, -0.26, 1.05], [1406, WHO.rival, 0.3, 0.98]];
  row.forEach(([x, who, tilt, k], i) => scaled(ctx, x, y + 70 + breath(i) * 0.4, 0.92 * k, (c) => headF(c, who.look, who.hair, tilt * 1.4, 0.5, { l: 0.7, r: 0.7, hood: 0, back: 0 }), tilt));
  const hump = [[330, y + 420]];
  row.forEach(([x, , , k], i) => { hump.push([x - 70, y + 152 - 6 * k], [x, y + 118 - 26 * k + breath(i)]); });
  hump.push([1520, y + 160], [1640, y + 420]);
  form(ctx, (q) => { blob(q, hump, { close: false }); q.lineTo(1700, 1200); q.lineTo(220, 1200); q.closePath(); }, '#7b3f6e',
    sh(0, y + 96, 0, y + 250, '#ffc88a', 0.85), sh(0, y + 520, 0, y + 260, '#2a1746', 0.9));
  row.slice(0, -1).forEach(([x], i) => { const m = (x + row[i + 1][0]) / 2; form(ctx, limb([[m, y + 168], [m + (m - 960) * 0.1, y + 300], [m + (m - 960) * 0.28, y + 520]], [5, 12, 16]), '#54295a'); });
  form(ctx, (q) => { blob(q, hump.map(([x, yy]) => [x, yy + 4]), { close: false }); blob(q, hump.toReversed().map(([x, yy]) => [x, yy + 40]), { close: false, move: false }); q.closePath(); }, '#f0dcc0', sh(0, y + 100, 0, y + 170, '#fffaf0', 0.9));
  // the cat has found the best place
  scaled(ctx, 878, y + 268 + breath(3), 1.15, (c) => {
    const [fell, hell, tief] = ['#5a4a86', '#ffd9a0', '#1e1740'];
    form(c, (q) => blob(q, [[-104, 30], [-96, -26], [-50, -62], [20, -60], [72, -30], [84, 16], [60, 40], [-60, 44]]), fell, sh(0, -70, 0, 0, hell, 0.85), sh(0, 60, 0, 10, tief, 0.8));
    form(c, limb([[-96, 14], [-70, 44], [0, 52], [44, 40]], [15, 15, 14, 9]), '#6d5b9c', sh(0, 28, 0, 48, hell, 0.45));
    for (const e of [-1, 1]) form(c, [[74 + e * 30 - 13, -30], [74 + e * 34, -78], [74 + e * 14 + 12, -44]], fell, sh(0, -84, 0, -30, hell, 0.9));
    form(c, (q) => q.ellipse(74, -14, 44, 36, 0, 0, 7), fell, sh(0, -58, 0, -8, hell, 0.85), sh(0, 30, 0, 4, tief, 0.6));
    for (const e of [-1, 1]) form(c, limb([[74 + e * 26, -10], [74 + e * 17, -4], [74 + e * 8, -10]], [2.4, 2.8, 2.4]), tief);
    form(c, [[70, 1], [78, 1], [74, 7]], tief);
  });
}

// ── H.06 to H.10 · your street ──
export const GASSE = kamera({ y: 1.72, f: 1050, cy: 470 });
const REIHE = [[6.2, 11.6], [13.4, 18.6], [20.6, 26.4], [28.6, 36], [38.5, 50]]; // where the houses stand, in metres down the street
const HAUS = { // [wall, lit wall, dark wall, roof, lit roof, height, height of the gable, how crooked]
  l: [['#8c5a6e', '#ffc58a', '#3a2350', '#3c2a5a', '#c98a6a', 5.0, 2.9, 0.03], ['#4d6a94', '#ffd9a0', '#1f2d5e', '#5a3448', '#d98f60', 7.3, 2.2, -0.02], ['#c08a4e', '#ffe2a6', '#5c3a44', '#2f3560', '#a58fb0', 4.7, 3.3, 0.02], ['#6b5a94', '#ffd0a0', '#2d2560', '#4a3048', '#d08c60', 7.0, 2.4, 0], ['#a8664e', '#ffd49a', '#4c2a4a', '#3a3160', '#b08aa0', 5.4, 2.8, 0]],
  r: [['#b98a4c', '#ffe0a0', '#54364a', '#46305a', '#c98f70', 6.9, 2.2, -0.025], ['#7a4f6e', '#ffc790', '#33224e', '#2f3a66', '#a89ac0', 4.8, 3.1, 0.03], ['#4a7480', '#ffe0a8', '#1c3658', '#57384c', '#d99a6a', 6.6, 2.7, 0], ['#a8705a', '#ffd6a0', '#4a2c4c', '#3a3264', '#b494a8', 4.9, 3.0, 0.02], ['#5c6aa0', '#ffd6a4', '#28306a', '#50324a', '#d2946a', 6.4, 2.3, 0]],
};
const EBEN = ['#e4bf9c', '#fff2da', '#a983a8', '#a9b6e6', '#eef2ff', 6.0, 2.8, 0]; // what every house looks like when it is perfect
const PORZ = { wall: ['#e3e9f8', '#ffffff', '#a9b9e6'], roof: ['#3f63bd', '#a9c6ff', '#1f357f'], blau: '#2f55b4', still: true };
const mischen = (a, b, u) => a.map((v, i) => (typeof v === 'number' ? mix(v, b[i], u) : mixHex(v, b[i], stufe(u))));
const morgen = (rein) => memo(`hook street sky ${rein}`, () => plate(W + 200, 760, (x, y) => clamp(0.04 + 0.9 * (y / 590) ** 1.35 + 0.24 * Math.exp(-(((x - 1060) / 420) ** 2) - (((y - 560) / 300) ** 2))),
  rein === 2 ? [[0, '#23479f'], [0.28, '#3f6ccb'], [0.52, '#86aef0'], [0.74, '#cfe0ff'], [0.9, '#ffffff'], [1, '#ffffff']] : rein ? [[0, '#6f86d8'], [0.3, '#a5bdf2'], [0.6, '#e9e2fa'], [0.85, '#fff3ea'], [1, '#ffffff']] : [[0, '#1c2670'], [0.3, '#4a4396'], [0.55, '#b3678c'], [0.78, '#f5a266'], [0.92, '#ffd892'], [1, '#fff6cf']], { grain: 0.24, seed: 41 }));

/**
 * Everything in your street except you and the awning. wellen = [first, second, third] 0..1 each, china = drawn as porcelain.
 * steht = second of the film from which on nothing moves any more
 */
export function strasse(ctx, t, { wellen = [1, 1, 1], china = false, steht = Infinity, leute = true, K = GASSE, himmel = null, nur = '' } = {}) {
  if (!nur && !himmel && K === GASSE && [1, 2].every((i) => wellen[i] <= 0 || wellen[i] >= 1)) { // ground and houses stand still between the waves
    const [a, b] = [1, 2].map((i) => (wellen[i] >= 1 ? 1 : 0));
    ctx.drawImage(art(`hook street ground ${a}${b}${china ? 'c' : ''}`, W, H, (c) => strasse(c, 0, { wellen: [1, a, b], china, steht: 0, nur: 'haus' })), 0, 0, W, H);
    strasse(ctx, t, { wellen, china, steht, leute, nur: 'rest' });
    return;
  }
  const T0 = Math.min(t, steht);
  /** The wave runs from us to the far end: how far is it with a thing z metres away? */
  const da = (i, z) => s2(clamp((wellen[i] * 1.5 - (z - 3) / 48 * 0.9) / 0.5));
  const xy = K.xy;
  const rein = china ? 1 : stufe(wellen[2], 12);
  if (nur !== 'rest') {
  if (rein < 1) ctx.drawImage(morgen(0), -100, K.horizon - 590);
  if (rein > 0) { ctx.save(); ctx.globalAlpha *= rein; ctx.drawImage(morgen(china ? 2 : 1), -100, K.horizon - 590); ctx.restore(); }
  himmel?.(ctx, K);
  halo(ctx, 960, K.horizon - 10, 430, china ? '#ffffff' : '#fff0c0', 0.8);
  form(ctx, circlePts(960, K.horizon - 26, 58, 60), china ? '#ffffff' : '#fffbe2');
  // hills at the end of the street
  form(ctx, (q) => { q.moveTo(-60, K.horizon + 8); blob(q, [[-60, K.horizon - 40], [500, K.horizon - 34], [800, K.horizon - 16], [960, K.horizon - 6], [1120, K.horizon - 16], [1420, K.horizon - 34], [1980, K.horizon - 40]], { close: false, move: false }); q.lineTo(1980, K.horizon + 8); }, china ? '#c9d5f4' : '#7b5a94', sh(0, K.horizon - 50, 0, K.horizon, china ? '#ffffff' : '#ffc890', 0.7));
  // ground
  const boden = china ? ['#dfe6f7', '#ffffff', '#9fb0de'] : ['#4a3a6c', '#ffcf8e', '#1b1644'];
  form(ctx, box(-60, K.horizon, W + 120, H - K.horizon + 60), boden[0], sh(0, K.horizon - 4, 0, K.horizon + 250, boden[1], 0.85), sh(0, H + 80, 0, K.horizon + 260, boden[2], 0.8));
  const streifen = (x0, x1, col, ...st) => form(ctx, [xy(x0, 0, 1.6), xy(x1, 0, 1.6), xy(x1, 0, 90), xy(x0, 0, 90)], col, ...st);
  streifen(-3.3, 3.3, china ? '#eef2fd' : '#5a4478', sh(0, K.horizon - 4, 0, K.horizon + 330, china ? '#ffffff' : '#ffdca0', 0.9), sh(0, H + 60, 0, K.horizon + 300, china ? '#aebde8' : '#251b50', 0.75));
  for (const side of [-1, 1]) {
    streifen(side * 3.3, side * 3.5, china ? '#5f83d2' : '#f0c08e', sh(0, H, 0, K.horizon + 200, china ? '#2f55b4' : '#6d4a80', 0.8));
    streifen(side * 3.5, side * 6.3, china ? '#d3dcf4' : '#6f5486', sh(0, K.horizon - 4, 0, K.horizon + 300, china ? '#ffffff' : '#ffd08e', 0.8), sh(0, H + 60, 0, K.horizon + 280, china ? '#93a7dc' : '#2c1f58', 0.8));
    for (let z = 2; z < 40; z += 1.1 + z * 0.09) form(ctx, [xy(side * 3.5, 0, z), xy(side * 6.3, 0, z), xy(side * 6.3, 0, z + 0.05), xy(side * 3.5, 0, z + 0.05)], china ? '#8ea6de' : '#3e2b66');
  }
  }
  const wet = china || nur === 'haus' ? 0 : 1;
  for (const [X, z, w, i] of [[-1.5, 5.6, 1.15, 1], [1.7, 8.2, 1.3, 2], [-0.3, 12.5, 1.5, 3], [1.4, 17, 1.2, 4], [-1.9, 21, 1.4, 5]]) { // puddles
    const k = wet * (1 - da(0, z));
    if (k < 0.02) continue;
    const [x, y, px] = K.p(X, 0, z);
    form(ctx, (q) => blob(q, [[-1, 0.1], [-0.5, -0.8], [0.3, -0.5], [0.95, -0.2], [0.7, 0.7], [-0.1, 0.5], [-0.6, 0.95]].map(([a, b]) => [x + a * w * 0.62 * px * k, y + b * w * 0.62 * px * k * 0.24 * (6 / z + 0.35)])), '#2a3f94', sh(0, y - 0.16 * px, 0, y + 0.1 * px, '#ffd9a0', 0.95));
  }
  const things = [];
  const add = (z, draw) => things.push([z, draw]);
  const haus = (xy, side, list, z1, z2, i) => {
    const u = china ? 1 : da(2, z1);
    const lights = china ? 1 : da(1, z1);
    const [wall, lit, dark, roof, roofLit, high, gable, crooked] = mischen(list[i], EBEN, u);
    const f = side * 6.3;
    const back = side * 12.5;
    const lean = crooked * high * (1 - u);
    const q = (X, Y, z) => xy(X + (Y / high) * lean, Y, z);
    const c = china ? PORZ : null;
    const [wx1, wx2] = [q(f, 0, z1)[0], q(f, 0, z2)[0]];
    // roof, gable towards us, front
    form(ctx, [q(f - side * 0.35, high - 0.1, z1 - 0.3), q(f - side * 0.35, high - 0.1, z2), q((f + back) / 2, high + gable, z2), q((f + back) / 2, high + gable, z1 - 0.3)], c ? c.roof[0] : roof, sh(wx2, 0, mix(wx2, wx1, 0.9), 0, c ? c.roof[1] : roofLit, 0.75), sh(q((f + back) / 2, high + gable, z1)[0], 0, wx1 - side * 0, 0, c ? c.roof[2] : '#1a1440', 0.4));
    if (z1 < 30) for (let k = 1; k < 5; k += 1) { const s1 = k / 5; const A = (z) => q(mix(f - side * 0.35, (f + back) / 2, s1), mix(high - 0.1, high + gable, s1), z); const [a, b] = [A(z1 - 0.3), A(z2)]; form(ctx, [a, b, [b[0], b[1] + 1.2], [a[0], a[1] + 2.6]], rgba(c ? '#ffffff' : '#120d38', c ? 0.45 : 0.4)); }
    form(ctx, [q(f, 0, z1), q(back, 0, z1), q(back, high, z1), q((f + back) / 2, high + gable, z1), q(f, high, z1)], c ? '#cfdaf5' : mixHex(wall, dark, 0.55), sh(wx1 + side * 10, 0, wx1 + side * 260, 0, c ? '#ffffff' : lit, c ? 0.85 : 0.4), sh(0, q(f, 0, z1)[1] + 40, 0, q(f, high * 0.45, z1)[1], c ? '#8ea6de' : '#140f38', 0.7));
    form(ctx, [q(f, 0, z1), q(f, 0, z2), q(f, high, z2), q(f, high, z1)], c ? c.wall[0] : wall, sh(wx2, 0, mix(wx2, wx1, 0.95), 0, c ? c.wall[1] : lit, 0.95), sh(wx1 + side * 6, 0, mix(wx1, wx2, 0.6), 0, c ? c.wall[2] : dark, 0.75));
    if (c) { // blue lines painted on the china
      for (const [y0, y1] of [[0.0, 0.22], [2.75, 2.9], [high - 0.32, high - 0.12]]) form(ctx, [q(f, y0, z1), q(f, y0, z2), q(f, y1, z2), q(f, y1, z1)], c.blau);
    }
    const pane = (za, zb, ya, yb, on) => {
      const g = [q(f, ya, za), q(f, ya, zb), q(f, yb, zb), q(f, yb, za)];
      if (on > 0.4 && !c) halo(ctx, (g[0][0] + g[1][0]) / 2, (g[0][1] + g[3][1]) / 2, 1.5 * K.p(f, 1, za)[2] * 0.9, '#ffcf80', 0.4 * on);
      form(ctx, g, c ? '#4169c4' : mixHex('#241c50', '#ffe08e', stufe(on)), c ? sh(g[1][0], g[3][1], mix(g[1][0], g[0][0], 0.8), g[0][1], '#dbe7ff', 0.8) : sh(0, g[3][1] - 2, 0, g[0][1], mixHex('#4a3f86', '#fff6cc', stufe(on)), 0.8));
      const m = (za + zb) / 2;
      form(ctx, [q(f, ya, m - 0.04), q(f, ya, m + 0.04), q(f, yb, m + 0.04), q(f, yb, m - 0.04)], c ? '#eef3ff' : mixHex(wall, dark, 0.4));
    };
    const L = z2 - z1;
    [0.14, 0.44, 0.74].forEach((w0, w) => {
      const early = [0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0][(i * 3 + w + (side > 0 ? 5 : 0)) % 14] * 0.85;
      if (high > 4) pane(z1 + L * w0, z1 + L * (w0 + 0.15), mix(3.35, 3.35, u), 4.65, Math.max(early, lights));
      if (w !== 1) pane(z1 + L * w0, z1 + L * (w0 + 0.15), 0.95, 2.35, Math.max(early * 0.6, lights));
      if (high > 6.6 && u < 0.5) pane(z1 + L * w0, z1 + L * (w0 + 0.13), 5.3, 6.3, lights * (1 - 2 * u));
    });
    form(ctx, [q(f, 0, z1 + L * 0.43), q(f, 0, z1 + L * 0.6), q(f, 2.3, z1 + L * 0.6), q(f, 2.3, z1 + L * 0.43)], c ? '#2f55b4' : mixHex(dark, '#1c1440', 0.4), sh(wx2, 0, wx1, 0, c ? '#a9c6ff' : lit, 0.35));
    if (c) for (const [u1, u2] of [[0.3, 0.37], [0.395, 0.41]]) { const [a, b] = [z1 + L * u1, z1 + L * u2]; form(ctx, [q(f, 0.3, a), q(f, 0.3, b), q(f, high - 0.4, b + L * 0.05), q(f, high - 0.4, a + L * 0.05)], rgba('#ffffff', 0.85)); }
  };
  if (china && nur !== 'rest') { // glazed: the street shows the houses upside down
    ctx.save();
    ctx.globalAlpha *= 0.3;
    for (const [side, list] of [[-1, HAUS.l], [1, HAUS.r]]) for (let i = REIHE.length - 1; i >= 0; i -= 1) haus((X, Y, z) => K.xy(X, -Y, z), side, list, ...REIHE[i], i);
    ctx.restore();
  }
  // houses
  if (nur !== 'rest') for (const [side, list] of [[-1, HAUS.l], [1, HAUS.r]]) REIHE.forEach(([z1, z2], i) => add(z2 + 60, () => haus(xy, side, list, z1, z2, i)));
  if (nur === 'haus') { things.sort((a, b) => b[0] - a[0]).forEach(([, draw]) => draw()); return; }
  // trees
  for (const side of [-1, 1]) [12.4, 19.6, 27.5, 37].forEach((z, i) => add(z, () => {
    const u = china ? 1 : da(2, z);
    const reif = china ? 1 : da(1, z);
    const r0 = [1.35, 0.95, 1.6, 1.1][(i + (side > 0 ? 1 : 0)) % 4];
    const rad = mix(r0, 1.35, u);
    const X = side * mix(4.5 + 0.3 * ((i * 7 + side) % 3 - 1), 4.6, u);
    const sway = china ? 0 : 0.05 * Math.sin(T0 * 1.3 + i * 2 + side);
    const [x, y, k] = K.p(X, 0, z);
    const cy = y - (1.75 + rad) * k;
    ctx.save();
    ctx.globalAlpha *= 0.55;
    form(ctx, (q) => blob(q, [[x - 0.1 * k, y - 3], [x + 0.1 * k, y - 3], [x + (x - 960) * 0.35 + rad * k * 0.8, y + 0.62 * k], [x + (x - 960) * 0.4, y + 0.78 * k], [x + (x - 960) * 0.35 - rad * k * 0.8, y + 0.62 * k]]), china ? '#8ea6de' : '#1d1548');
    ctx.restore();
    form(ctx, limb([[x, y], [x - 0.03 * k, y - 1.2 * k], [x + sway * k, cy + rad * 0.4 * k]], [0.12 * k, 0.09 * k, 0.07 * k]), china ? '#dbe4f8' : '#3a2348', sh(x + (x > 960 ? -0.2 : 0.2) * k, 0, x, 0, china ? '#ffffff' : '#ffb878', 0.7));
    const bumps = Array.from({ length: 11 }, (_, n) => { const a = (n / 11) * 2 * Math.PI; const wob = 1 + (1 - u) * (0.2 * Math.sin(n * 2.3 + i * 3 + side) + 0.07 * Math.sin(n * 5.1)); return [x + sway * k + Math.cos(a) * rad * wob * k, cy + Math.sin(a) * rad * wob * k * mix(0.9, 1, u)]; });
    const away = x > 960 ? -1 : 1;
    form(ctx, (q) => blob(q, bumps), china ? '#eaf0ff' : mixHex(mixHex('#3f5a52', '#5b8a5a', 0.4), '#7dbf9a', u), orb(x - away * rad * 0.8 * k, cy + rad * 0.9 * k, rad * 1.4 * k, china ? '#8ea6de' : '#1b2450', 0.85), orb(x + away * rad * 0.55 * k, cy - rad * 0.4 * k, rad * 1.05 * k, china ? '#ffffff' : '#ffe2a0', 0.85));
    const fr = prng(70 + i);
    for (let n = 0; n < 13; n += 1) { // fruit
      const [a, d] = [fr() * 6.28, Math.sqrt(fr()) * 0.8];
      const g = clamp(reif * 1.6 - n / 21);
      if (g <= 0) continue;
      const [fx, fy, fs] = [x + sway * k + Math.cos(a) * rad * d * k * -side, cy + Math.sin(a) * rad * d * k, 0.15 * k * bk1(g)];
      form(ctx, circlePts(fx, fy, fs, 22), china ? '#3f63bd' : '#ffb13c', k > 30 && orb(fx + away * fs * 0.4, fy - fs * 0.4, fs * 0.9, china ? '#dfe9ff' : '#fff0b0', 0.95));
    }
    if (china) form(ctx, (q) => q.ellipse(x + away * rad * 0.42 * k, cy - rad * 0.5 * k, rad * 0.2 * k, rad * 0.1 * k, away * 0.5, 0, 7), '#ffffff');
  }));
  // the fence: one post near us stands crooked
  for (const side of [-1, 1]) for (let i = 0; i < 9; i += 1) { const z = 5.2 + i * 0.56; add(z, () => {
    const krumm = side > 0 && i === 1 && !china ? 1 - bk1(da(0, 4)) : 0;
    const [x, y, k] = K.p(side * 4.05, 0, z);
    scaled(ctx, x, y, k / 100, (c) => {
      c.rotate(0.62 * krumm);
      form(c, [[-9, 0], [-9, -96], [0, -112], [9, -96], [9, 0]], china ? '#f4f7ff' : '#e6cdb8', sh(side * 12, 0, side * -4, 0, china ? '#8ea6de' : '#5d3f78', 0.8), sh(-side * 12, 0, -side * 2, 0, '#fff6e0', 0.6));
    });
    if (i < 8 && !(krumm > 0.4)) { const [a, b, d, e] = [K.xy(side * 4.05, 0.72, z), K.xy(side * 4.05, 0.72, z + 0.56), K.xy(side * 4.05, 0.6, z + 0.56), K.xy(side * 4.05, 0.6, z)]; form(ctx, [a, b, d, e], china ? '#c9d6f6' : '#b8957f'); }
  }); }
  // washing across the street
  add(15, () => {
    const Z = 15;
    const at3 = (X) => K.p(X, 4.75 - 0.5 * (1 - (X / 6.2) ** 2), Z);
    const line = Array.from({ length: 21 }, (_, i) => at3(-6.2 + i * 0.62).slice(0, 2));
    form(ctx, limb(line, line.map(() => 1.5)), china ? '#5f83d2' : '#2a1c48');
    [[-4.2, 0], [-2.9, 1], [-1.6, 2], [1.6, 2], [2.9, 1], [4.2, 0]].forEach(([X, kind], i) => {
      const [x, y, k] = at3(X);
      const wind = china ? 0.24 : 0.16 + 0.14 * Math.sin(T0 * 3.1 + X) + 0.05 * Math.sin(T0 * 7 + X * 3);
      const [w, h] = [[0.95, 1.25], [0.62, 0.8], [0.8, 1.0]][kind].map((v) => v * k);
      const s1 = (px, py) => [x + px * w + wind * h * (py ** 1.4), y + py * h];
      const tint = china ? '#eef3ff' : mixHex(['#e9dcc8', '#8fb6d6', '#d9a24e', '#c98fb0', '#f0e2c0', '#7d9ed0'][i], ['#f4ecff', '#cfe0ff', '#fff2dc'][kind], stufe(wellen[2]));
      const path = kind === 0 ? [s1(-0.5, 0), s1(0.5, 0), s1(0.52, 0.5), s1(0.5, 1), s1(-0.5, 1), s1(-0.46, 0.5)] : [s1(-0.5, 0.02), s1(-0.2, 0), s1(0, 0.08), s1(0.2, 0), s1(0.5, 0.02), s1(0.66, 0.34), s1(0.4, 0.4), s1(0.4, 1), s1(-0.4, 1), s1(-0.4, 0.4), s1(-0.66, 0.34)];
      form(ctx, path, tint, sh(x - w * 0.7, 0, x + w * 0.3, 0, '#ffffff', 0.6), sh(0, y + h * 1.1, 0, y + h * 0.3, china ? '#8ea6de' : '#54387c', 0.6));
      if (china && kind === 0) form(ctx, [s1(-0.5, 0.82), s1(0.5, 0.82), s1(0.5, 0.9), s1(-0.5, 0.9)], '#3f63bd');
    });
  });
  // the fountain
  add(24, () => {
    const [x, y, k] = K.p(0, 0, 24);
    const [base, lit, dark] = china ? PORZ.wall : ['#8f86b4', '#ffe2b0', '#3f3470'];
    form(ctx, (q) => q.ellipse(x, y - 0.1 * k, 1.75 * k, 0.24 * k, 0, 0, 7), dark);
    form(ctx, [[x - 1.6 * k, y - 0.62 * k], [x + 1.6 * k, y - 0.62 * k], [x + 1.4 * k, y], [x - 1.4 * k, y]], base, sh(x - 1.8 * k, 0, x - 0.4 * k, 0, lit, 0.6), sh(x + 1.8 * k, 0, x + 0.3 * k, 0, dark, 0.7));
    form(ctx, (q) => q.ellipse(x, y - 0.62 * k, 1.62 * k, 0.2 * k, 0, 0, 7), china ? '#a9c6ff' : '#cfe4ff', sh(0, y - 0.9 * k, 0, y - 0.5 * k, '#ffffff', 0.7));
    form(ctx, limb([[x, y - 0.6 * k], [x, y - 1.35 * k]], [0.17 * k, 0.1 * k]), base, sh(x - 0.2 * k, 0, x, 0, lit, 0.7));
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = -4; i <= 4; i += 1) { // jets: pearls of water that rise and fall
      for (let n = 0; n < 9; n += 1) {
        const v = (((T0 * 0.9 + n / 9 + i * 0.13) % 1) + 1) % 1;
        const [jx, jy] = [x + i * 0.36 * k * v, y - (1.35 + 5.4 * v * (1 - v) * 1.05 - 0.75 * v) * k];
        form(ctx, (q) => q.ellipse(jx, jy, 0.055 * k * (1.3 - 0.5 * v), 0.11 * k, i * 0.12 * (v * 2 - 1), 0, 7), china ? '#ffffff' : '#f2fbff');
      }
      ctx.strokeStyle = china ? 'rgba(255,255,255,.95)' : 'rgba(214,236,255,.75)';
      ctx.lineWidth = 0.055 * k;
      ctx.beginPath();
      for (let v = 0; v <= 1.001; v += 0.1) ctx.lineTo(x + i * 0.36 * k * v, y - (1.35 + 5.4 * v * (1 - v) * 1.05 - 0.75 * v) * k);
      ctx.stroke();
    }
    ctx.restore();
  });
  if (leute) add(9.6, () => { // two children and a ball in the air
    const look = (who) => (china ? { ...who, look: { coat: ['#e3e9f8', '#ffffff', '#8ea6de'], legs: ['#4a70c8', '#dbe7ff', '#2c4aa0'], shoe: '#3f63bd', hair: '#3f63bd', skin: ['#f2f5ff', '#ffffff', '#a9b9e6'] } } : who);
    const [ax, ay, k] = K.p(-1.5, 0, 9.6);
    const [bx] = K.p(1.5, 0, 9.6);
    for (const X of [ax, bx]) form(ctx, (q) => blob(q, [[X - 10, ay - 4], [X + 10, ay - 4], [X + (X - 960) * 0.4 + 30, ay + 0.6 * k], [X + (X - 960) * 0.4 - 30, ay + 0.62 * k]]), rgba(china ? '#8ea6de' : '#1d1548', 0.6));
    kindF(ctx, ax, ay, 1.22 * k, { t: T0, who: look(WHO.girl), arms: 'up', l: 0.3, r: 0.9, turn: 0.6, toes: 0.4, bib: true });
    kindF(ctx, bx, ay, 1.16 * k, { t: T0, who: look(WHO.boy), arms: 'up', l: 0.9, r: 0.3, turn: -0.6, toes: 0.5 });
    const phase = china ? BALL_HALT : steht === Infinity ? (T0 * 0.62) % 2 : ((T0 - steht) * 0.62 + BALL_HALT + 40) % 2;
    const v = phase < 1 ? phase : 2 - phase;
    const [px, py] = [mix(ax + 22, bx - 22, v), ay - (1.45 + 3.4 * v * (1 - v)) * k];
    form(ctx, circlePts(px, py, 0.16 * k, 30), china ? '#3f63bd' : '#f4e3c0', orb(px, py - 0.08 * k, 0.17 * k, '#ffffff', 0.9), sh(0, py + 0.2 * k, 0, py - 0.02 * k, china ? '#1f357f' : '#a86a80', 0.7));
  });
  things.sort((a, b) => b[0] - a[0]).forEach(([, draw]) => draw());
}
const BALL_HALT = 0.82; // a hand's breadth in front of the boy's hands
const bk1 = (u) => { const v = clamp(u) - 1; return 1 + 2.5 * v ** 3 + 1.5 * v ** 2; };
/** A street that stands still, as a finished picture: strassenBild('china', { china: true }) */
export const strassenBild = (key, options = {}) => art(`hook street ${key}`, W, H, (c) => strasse(c, options.steht ?? 0, { steht: options.steht ?? 0, ...options }));
/** Your awning at the upper edge. u 0..1 = how far it is out */
export function markise(ctx, t, { u = 1 } = {}) {
  if (u <= 0) return;
  const deep = 118 * u;
  const n = 14;
  const w = (W + 160) / n;
  form(ctx, box(-80, -90, W + 160, 90 + deep * 0.62), '#3a2050');
  for (let i = 0; i < n; i += 1) {
    const x = -80 + i * w;
    const sway = 5 * Math.sin(t * 1.9 + i * 0.7);
    const y = deep * 0.62;
    form(ctx, (q) => { q.moveTo(x + w * 0.0, -90); q.lineTo(x + w + 0.8, -90); q.lineTo(x + w + 0.8, y); q.quadraticCurveTo(x + w * 0.96 + sway, y + deep * 0.5 + sway * 0.4, x + w / 2 + sway, y + deep * 0.5 + sway * 0.4); q.quadraticCurveTo(x + w * 0.04 + sway, y + deep * 0.5, x, y); q.closePath(); },
      i % 2 ? '#d99a36' : '#efe0c0', sh(0, -90, 0, y - 10, i % 2 ? '#5a2f38' : '#6d5480', 0.85), sh(0, y + deep * 0.55, 0, y + 4, i % 2 ? '#ffe39a' : '#fffaf0', 0.75));
  }
  form(ctx, box(-80, deep * 0.62 - 4, W + 160, 5), rgba('#3a2050', 0.5));
}
/** A speech bubble with a tail to the mouth */
export function blase(ctx, x, y, w, h, mund, { u = 1 } = {}) {
  if (u <= 0) return;
  scaled(ctx, mund[0], mund[1], u, (c) => {
    c.translate(-mund[0], -mund[1]);
    const path = (dx, dy) => (q) => { q.roundRect(x - w / 2 + dx, y - h / 2 + dy, w, h, h * 0.42); q.moveTo(x - w * 0.26 + dx, y + h * 0.42 + dy); q.quadraticCurveTo(x - w * 0.3 + dx, y + h * 0.7 + dy, mund[0] + dx, mund[1] + dy); q.quadraticCurveTo(x - w * 0.1 + dx, y + h * 0.75 + dy, x - w * 0.02 + dx, y + h * 0.42 + dy); };
    form(c, path(12, 16), rgba('#1a1448', 0.4));
    form(c, path(0, 0), P.cream, sh(0, y - h * 0.6, 0, y + h * 0.1, '#ffffff', 0.7), sh(0, y + h * 0.9, 0, y + h * 0.1, '#d3b9c6', 0.6));
  });
}

// ── H.11 to H.13 · the voice, high as a house ──
export const RUND = { x: 1060, y: 440, r: 620 }; // its fifth ring of holes has a radius of 428 px: that circle stays when we look at the floor
const wandNacht = () => memo('hook wall night', () => plate(W + 200, H + 200, (x, y) => { const d = Math.hypot(x - 1160, y - 540) / 900; return clamp(0.08 + 0.66 * Math.exp(-(d ** 2)) + (Math.floor(x / 190) % 2 ? 0.03 : 0)); }, [[0, '#070a24'], [0.35, '#151a4e'], [0.7, '#3a3a86'], [1, '#6f86c8']], { grain: 0.3, seed: 51 }));
export function stimmeGross(ctx, t, { muster, x = RUND.x, y = RUND.y, r = RUND.r, wand = true } = {}) {
  if (wand) ctx.drawImage(wandNacht(), -100, -100);
  form(ctx, circlePts(x - r * 0.1, y + r * 0.09, r * 1.04), rgba('#04061c', 0.6));
  anlage(ctx, x, y, r, { muster, l: 0.7, right: 0.9, glow: 0.8 });
  for (const a of [0.78, 2.36, 3.93, 5.5]) { // screws
    const [sx, sy] = [x + Math.cos(a) * r * 0.963, y + Math.sin(a) * r * 0.963];
    form(ctx, circlePts(sx, sy, r * 0.021, 24), '#a8753f', orb(sx - r * 0.007, sy - r * 0.007, r * 0.02, '#ffe2a6', 0.9));
    form(ctx, limb([[sx - r * 0.013, sy - r * 0.006], [sx + r * 0.013, sy + r * 0.006]], [r * 0.003, r * 0.003]), '#3a2030');
  }
}
/** The ledge below the big voice, on which you stand: a worn plank in cold light, its front in the dark. (0,0) of the picture = (-120, 962) of the film */
export const simsNacht = () => art('hook ledge', W + 240, 260, (c) => {
  form(c, [[0, 14], [W + 240, 2], [W + 240, 96], [0, 104]], '#4a3058', sh(1700, 0, 500, 60, '#b3a0d6', 0.5), sh(0, 112, 0, 52, '#120d34', 0.75));
  const r = prng(44);
  for (let i = 0; i < 9; i += 1) { // the grain runs along the plank
    const [y, x1] = [20 + i * 9 + r() * 4, r() * 1500];
    form(c, limb([[x1, y], [x1 + 200 + r() * 300, y + 4 * (r() - 0.5)], [x1 + 460 + r() * 420, y]], [0.6, 1.8 + r(), 0.6]), rgba('#1c1238', 0.6));
  }
  for (const [x, lean] of [[610, -16], [1490, 12]]) form(c, [[x, 8], [x + 4, 8], [x + 4 + lean, 100], [x + lean, 100]], '#1c1238'); // three planks
  form(c, [[0, 104], [W + 240, 96], [W + 240, 260], [0, 260]], '#100d30', sh(0, 100, 0, 150, '#3c3a7a', 0.75), sh(1700, 0, 700, 0, '#24407c', 0.4));
  form(c, [[0, 101], [W + 240, 93], [W + 240, 97], [0, 105]], '#a9c9f0', sh(200, 0, 1200, 0, '#4a3058', 0.95));
});
/** Patterns of the search. u 0..1 = how much of it is drawn */
const drall = ([, , ring, turn]) => { for (let n = 0; n < 3; n += 1) if (Math.abs(ring - 0.6 - 2.4 * (turn + n)) <= 0.5) return (turn + n) / 2.3; return 9; };
export const SUCHE = {
  welle: (front) => ([x, y]) => { const d = Math.hypot(x + 0.66, y - 0.5); return Math.exp(-(((d - front) / 0.13) ** 2)); },
  spirale: (u) => (h) => clamp((u * 1.05 - drall(h)) * 12),
  quadrat: (u) => (h) => MUSTER.quadrat(h) * clamp((u * 1.1 - ((Math.atan2(h[1], h[0]) / 6.283 + 1.12) % 1)) * 12),
  frage: (u) => (h) => MUSTER.frage(h) * clamp((u * 1.1 - (h[1] + 0.65) / 1) * 12),
  kreis: (u) => (h) => MUSTER.kreis(h) * clamp((u * 1.12 - h[3]) * 14),
};

// ── H.14, H.15 · the hall from straight above ──
const DIELE = 148;
/** Board i of the floor, 0..10, and slab 11: threshold, cut post and wall, night outside */
export const dieleOben = (i) => art(`hook board ${i}`, DIELE, H + 40, (c) => {
  c.save();
  c.scale(i % 2 ? -1 : 1, 1);
  c.drawImage(holz('board', 300, 2100, { tone: 'nacht' }), 0, (i * 397) % 900, 300, 1120, i % 2 ? -DIELE : 0, 0, DIELE, H + 40);
  c.restore();
  form(c, box(0, 0, DIELE, H + 40), rgba('#1a1650', [0.5, 0.42, 0.56, 0.46][i % 4]), sh(0, 0, 26, 0, '#cfc6f0', 0.35), sh(DIELE, 0, DIELE - 14, 0, '#070620', 0.8));
  form(c, box(DIELE - 4, 0, 4, H + 40), '#070620');
  for (const y of [90 + (i * 233) % 300, 700 + (i * 151) % 260]) for (const x of [30, DIELE - 34]) form(c, circlePts(x, y, 4.5, 14), '#120d30', orb(x - 1, y - 2, 4, '#b7a7d8', 0.7));
  if (i % 3 === 1) form(c, box(0, 380 + i * 60, DIELE, 4), '#070620');
});
export const kanteOben = () => art('hook edge from above', 400, H + 40, (c) => {
  form(c, box(120, 0, 400, H + 40), '#0c1446', sh(420, 0, 180, 0, '#2c4aa0', 0.6)); // stones outside
  const r = prng(8);
  for (let y = 0; y < 9; y += 1) for (let x = 0; x < 3; x += 1) form(c, (q) => q.roundRect(176 + x * 86 + (y % 2) * 40, y * 126 + 8, 78, 112, 20), mixHex('#16205c', '#2f4694', r()), sh(170 + x * 86, y * 126, 240 + x * 86, y * 126 + 90, '#8fb0f0', 0.35));
  form(c, box(0, 0, 166, H + 40), '#5a3a4a', sh(0, 0, 130, 0, '#d9a878', 0.5), sh(170, 0, 90, 0, '#170f34', 0.8)); // threshold, worn in the middle
  form(c, (q) => q.ellipse(84, 560, 62, 260, 0, 0, 7), null, orb(84, 560, 240, '#f0c698', 0.5));
  for (const [y, h] of [[-20, 170], [950, 200]]) { // the posts, cut: rings of the years, none of them round
    form(c, (q) => q.roundRect(-14, y + 10, 190, h, 6), rgba('#050820', 0.6));
    form(c, (q) => q.roundRect(-22, y, 188, h, 6), '#d9a05c', sh(-20, 0, 90, 0, '#ffe6b0', 0.7), sh(180, y + h, 60, y + h * 0.3, '#7c4526', 0.7), (k) => {
      k.strokeStyle = rgba('#7c4526', 0.75);
      for (let n = 1; n < 15; n += 1) { k.lineWidth = 2 + (n * 7 % 3) * 1.2; k.beginPath(); for (let a = 0; a <= 40; a += 1) { const w = (a / 40) * 6.2832; const rr = n * 12 * (1 + 0.1 * Math.sin(w * 2 + n * 0.16) + 0.05 * Math.sin(w * 5 + 1)); k.lineTo(60 + Math.cos(w) * rr, y + h * 0.45 + Math.sin(w) * rr * 0.9); } k.stroke(); }
    });
  }
});
/** You from straight above, looking to the right. k = px per unit, a man is 480 units wide at the shoulders */
export function duOben(ctx, x, y, k, { t = 0, kopf = 0, schwung = 0 } = {}) {
  const [coat, lit, dark] = WHO.you.look.coat;
  scaled(ctx, x, y, k, (c) => {
    c.save();
    c.globalAlpha *= 0.55;
    form(c, (q) => blob(q, [[-150, -230], [40, -250], [90, 0], [40, 260], [-150, 240], [-230, 0]].map(([a, b]) => [a - 34, b + 40])), '#050720');
    c.restore();
    c.save(); // feet: a sock, a shoe
    c.rotate(Math.PI / 2);
    form(c, (q) => blob(q, [[62, -20], [58, -150], [96, -196], [134, -150], [128, -20]]), '#5a341f', sh(50, 0, 100, 0, '#f0b56c', 0.7), sh(0, -20, 0, -110, '#24101a', 0.7));
    form(c, (q) => blob(q, [[-128, -20], [-132, -140], [-96, -180], [-62, -140], [-64, -20]]), '#efe3c8', sh(-140, 0, -90, 0, '#ffffff', 0.8), sh(0, -10, 0, -110, '#7b6a92', 0.8));
    c.restore();
    c.save(); // the shoe in his hand
    c.translate(118, 232);
    c.rotate(0.5 + schwung);
    schuh(c, 60, 30, 230, { laces: true, swing: 0.9 + schwung });
    c.restore();
    form(c, limb([[-6, 200], [70, 236], [128, 214]], [62, 52, 34]), coat, sh(-30, 150, 10, 230, lit, 0.7), sh(120, 280, 60, 220, dark, 0.8));
    form(c, circlePts(142, 208, 31, 40), WHO.you.look.skin[0], orb(134, 196, 30, WHO.you.look.skin[1], 0.8));
    form(c, limb([[-6, -200], [36, -236], [84, -226]], [62, 50, 34]), coat, sh(20, -290, 20, -220, lit, 0.9));
    form(c, circlePts(98, -222, 30, 40), WHO.you.look.skin[0], orb(92, -234, 30, WHO.you.look.skin[1], 0.8));
    form(c, (q) => blob(q, [[-92, -190], [-20, -238], [52, -196], [78, -90], [84, 0], [78, 90], [52, 196], [-20, 238], [-92, 190], [-120, 0]]), coat, sh(0, -250, 0, -60, lit, 0.95), sh(0, 260, 0, 60, dark, 0.8), sh(-140, 0, -30, 0, dark, 0.5));
    form(c, (q) => blob(q, [[-126, -92], [-40, -118], [26, -78], [26, 78], [-40, 118], [-126, 92], [-160, 0]]), mixHex(coat, dark, 0.25), sh(0, -130, 0, -20, lit, 0.9), sh(0, 140, 0, 20, dark, 0.7));
    c.translate(4, 0);
    c.rotate(kopf);
    form(c, (q) => q.ellipse(70, 0, 20, 17, 0, 0, 7), WHO.you.look.skin[0], orb(70, -6, 18, WHO.you.look.skin[1], 0.8));
    for (const e of [-1, 1]) form(c, (q) => q.ellipse(4, e * 78, 18, 12, 0, 0, 7), WHO.you.look.skin[0]);
    form(c, (q) => q.ellipse(-4, 0, 84, 76, 0, 0, 7), WHO.you.look.hair, orb(-20, -34, 74, '#5a6fb0', 0.75));
    form(c, (q) => { for (let i = 0; i < 5; i += 1) { const a = i * 0.5 - 1; q.moveTo(-20, 0); q.lineTo(-20 + Math.cos(a) * 70, Math.sin(a) * 62); q.lineTo(-20 + Math.cos(a + 0.05) * 70, Math.sin(a + 0.05) * 62); } }, rgba('#8fa3e0', 0.35));
  });
}
/** A ball of dust, the only thing that shows that the circle turns */
export const flocke = (ctx, x, y, s, rot) => scaled(ctx, x, y, s, (c) => {
  form(c, (q) => q.ellipse(3, 6, 26, 15, 0, 0, 7), rgba('#050720', 0.5));
  const r = prng(6);
  c.strokeStyle = '#d9cfe8';
  c.lineCap = 'round';
  for (let i = 0; i < 22; i += 1) {
    const [a, b, d] = [r() * 6.28, r() * 6.28, 8 + r() * 12];
    c.lineWidth = 1.6 + r() * 2;
    c.beginPath();
    c.moveTo(Math.cos(a) * d, Math.sin(a) * d * 0.7);
    c.quadraticCurveTo(Math.cos(a + 1.4) * d * 1.5, Math.sin(a + 1.4) * d, Math.cos(b) * d * 1.35, Math.sin(b) * d * 0.95);
    c.stroke();
  }
}, rot);

// ── H.16 · the shoe in your hand ──
export const bodenWeich = () => soft('hook floor soft', W + 400, H + 200, (c) => {
  c.translate(200, 100);
  const K = kamera({ y: 1.5, pitch: -0.5, f: 1000 });
  form(c, box(-300, -200, 2600, 1500), '#120f38');
  for (let i = -22; i < 24; i += 1) {
    const X = i * 0.24;
    form(c, [K.xy(X, 0, 0.4), K.xy(X + 0.225, 0, 0.4), K.xy(X + 0.225, 0, 14), K.xy(X, 0, 14)], mixHex('#3a2a62', '#6d4a66', ((i * 7 + 70) % 5) / 5), sh(0, 1100, 0, 300, '#120d34', 0.6));
  }
  form(c, box(-300, -200, 2600, 330), '#1a1748', sh(0, -100, 0, 140, '#4a3a7c', 0.6));
  form(c, box(-300, 118, 2600, 26), '#0b0a2a');
  halo(c, 1500, 100, 700, '#f0a050', 0.5);
}, 16);
/** The picture of hand and shoe: x, y, w, h = where it lies in the film. sohle = middle of the sole in the film, rot = how far the toe hangs down, lang = length in px */
/** The ring of light on the floor, out of focus: 1500 × 760, its middle at (750, 380) */
export const kreisWeich = () => soft('hook ring soft', 1500, 760, (c) => {
  halo(c, 750, 380, 620, '#8fe6ff', 0.4, { flat: 0.42, grain: 0 });
  lichtkreis(c, 750, 380, 560, { flat: 0.36, wide: 0.11 });
}, 15);
export const SCHUHBILD = { x: 0, y: -260, w: 1500, h: 1340, rot: 0.3, sohle: [868, 706], lang: 870 };
/** A place on the near shoe (thousandths of its length, toe to the right, sole at 0) → film */
export const amSchuh = (a, b) => { const { sohle: [x, y], rot, lang } = SCHUHBILD; const k = lang / 1000; return [x + (a * Math.cos(rot) - b * Math.sin(rot)) * k, y + (a * Math.sin(rot) + b * Math.cos(rot)) * k]; };
const OESEN = [[-116, -404], [-62, -352], [0, -300], [66, -254], [136, -216]]; // eyelets, from the ankle to the toe
const naht = (c, pts, col, wide, dash) => { c.save(); c.strokeStyle = col; c.lineWidth = wide; c.lineCap = 'round'; if (dash) c.setLineDash(dash); c.beginPath(); spline(pts, 14).forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.restore(); };
/** Your shoe from very near, in thousandths of its length. teil 'innen': tongue and the dark opening, 'aussen': everything in front of the fingers. The lamp stands at the upper right, the ring on the floor shines from below */
function schuhNah(c, teil) {
  const [leder, licht, tief, kalt] = ['#6d3a24', '#ffcf8c', '#24101f', '#8fdcf6'];
  if (teil === 'innen') {
    form(c, (q) => blob(q, [[-150, -400], [-150, -500, 1], [-96, -556], [-30, -528], [34, -446], [96, -372], [170, -292], [228, -226], [150, -210], [0, -290]]), '#8a4e30', sh(120, -500, -30, -350, licht, 0.9), sh(-170, 0, -90, 0, tief, 0.7));
    naht(c, [[-126, -492], [-88, -532], [-36, -506], [18, -434], [76, -364]], rgba('#ffe6b8', 0.7), 4, [11, 9]);
    form(c, (q) => blob(q, [[-446, -486], [-300, -520], [-150, -486], [-120, -430], [-280, -404], [-430, -430]]), '#1a0c1c', sh(-250, -530, -250, -455, '#a86a44', 0.8), sh(-120, 0, -260, 0, '#c98a5c', 0.45));
    return;
  }
  // sole: heel, waist, front, and the welt with its stitches
  form(c, (q) => blob(q, [[-470, -10, 1], [-478, 34], [-466, 78, 1], [-196, 74, 1], [-182, 36, 1], [-60, 26], [120, 40], [330, 42], [452, 18], [508, -44], [494, -70, 1], [300, -14], [0, -8]]), '#1d1026', sh(520, -60, 330, 30, '#ffb26a', 0.75), sh(0, 96, 0, 20, kalt, 0.62));
  form(c, [[-474, 10], [-190, 12], [-189, 20], [-476, 18]], rgba('#0a0614', 0.8));
  form(c, (q) => blob(q, [[-474, -20, 1], [-476, 4, 1], [0, 8], [320, 4], [462, -28], [508, -66, 1], [494, -84, 1], [440, -44], [300, -18], [0, -14]]), '#a8693c', sh(520, -80, 300, 0, '#ffe2ae', 0.85), sh(-480, 0, -120, 0, '#4a2430', 0.7));
  naht(c, [[-462, -8], [-200, -5], [60, -3], [310, -8], [440, -38], [492, -72]], '#ffe9c4', 5, [13, 10]);
  // the upper
  const oben = (q) => blob(q, [[-466, -16, 1], [-484, -120], [-474, -262], [-452, -388], [-446, -486, 1], [-410, -492], [-330, -452], [-226, -424], [-134, -440, 1], [-60, -378], [40, -296], [140, -236], [250, -206], [362, -186], [450, -146], [494, -88, 1], [440, -44], [300, -18], [0, -14]]);
  form(c, oben, leder, sh(0, 10, 0, -190, tief, 0.85), sh(-500, 0, -250, 0, tief, 0.7), sh(330, -420, 90, -150, licht, 0.95), orb(330, -210, 190, '#ffe2ae', 0.75), sh(0, 30, 0, -90, kalt, 0.3));
  // panels: heel cap, quarter, toe cap. Each has an edge that catches light and a row of stitches
  form(c, (q) => { q.moveTo(-466, -16); blob(q, [[-466, -16], [-484, -120], [-474, -262], [-452, -388], [-446, -486]], { close: false, move: false }); blob(q, [[-446, -486], [-380, -470], [-344, -300], [-312, -150], [-236, -14]], { close: false, move: false }); q.closePath(); }, '#4c2620', sh(-250, -300, -420, -200, '#d98f56', 0.55), sh(-500, 0, -400, 0, '#130818', 0.7), sh(0, 20, 0, -120, kalt, 0.28));
  naht(c, [[-374, -470], [-338, -300], [-306, -150], [-230, -14]], '#2a1220', 6);
  for (const d of [-14, -28]) naht(c, [[-374 + d, -462], [-338 + d, -300], [-306 + d, -150], [-230 + d, -20]], rgba('#ffd9a0', 0.85), 4, [13, 10]);
  naht(c, [[168, -228], [150, -150], [92, -72], [20, -14]], '#2a1220', 6);
  for (const d of [-14, -27]) naht(c, [[168 + d, -230], [150 + d, -152], [92 + d, -76], [20 + d, -20]], rgba('#ffd9a0', 0.9), 4, [13, 10]);
  form(c, (q) => { q.moveTo(330, -190); blob(q, [[330, -190], [358, -120], [340, -24]], { close: false, move: false }); blob(q, [[340, -24], [440, -44], [494, -88], [450, -146], [390, -176], [330, -190]], { close: false, move: false }); q.closePath(); }, '#7d4329', sh(500, -190, 380, -70, '#ffe2ae', 0.95), sh(330, 0, 380, 0, tief, 0.6), sh(0, 0, 0, -80, tief, 0.5));
  naht(c, [[330, -190], [358, -120], [340, -24]], '#2a1220', 6);
  for (const d of [-13, -25]) naht(c, [[330 + d, -188], [358 + d, -120], [340 + d, -28]], rgba('#ffe2ae', 0.95), 4, [12, 9]);
  for (const [pts, a] of [[[[-232, -356], [-160, -318], [-104, -322]], 0.75], [[[-246, -300], [-170, -262], [-92, -272]], 0.6], [[[214, -176], [232, -132], [222, -84]], 0.7], [[[252, -178], [274, -138], [268, -96]], 0.55]]) { naht(c, pts, rgba('#2a1220', a), 5); naht(c, pts.map(([x, y]) => [x + 3, y + 7]), rgba('#e09a5c', a * 0.6), 3.5); } // where the foot bends, the leather has folds
  // the facing with its eyelets
  form(c, (q) => { q.moveTo(-134, -440); blob(q, [[-134, -440], [-60, -378], [40, -296], [140, -236], [196, -218]], { close: false, move: false }); blob(q, [[196, -218], [150, -178], [88, -186], [0, -244], [-92, -324], [-176, -424], [-134, -440]], { close: false, move: false }); q.closePath(); }, '#8a4e30', sh(180, -420, 0, -220, '#ffe2ae', 0.95), sh(-190, -300, -60, -340, tief, 0.55));
  naht(c, [[-164, -416], [-84, -322], [4, -246], [90, -192], [148, -186]], rgba('#ffe2ae', 0.8), 4, [12, 9]);
  // the collar, a soft roll
  form(c, limb(spline([[-440, -480], [-404, -484], [-330, -446], [-226, -418], [-140, -432]], 10), spline([[-440, -480], [-404, -484], [-330, -446], [-226, -418], [-140, -432]], 10).map(() => 13)), '#b06c42', sh(-140, -500, -300, -400, '#ffe2ae', 0.8));
  for (const [x, y] of OESEN) { form(c, circlePts(x, y, 17, 30), '#d9a24e', orb(x + 6, y - 8, 14, '#fff3cf', 0.95)); form(c, circlePts(x, y, 9, 24), '#150a18'); }
  // the lace across the tongue, one bar for every eyelet, as on every old boot
  for (const [i, [x, y]] of OESEN.entries()) {
    const [ex, ey] = [x + 76 - i * 4, y - 74 + i * 7];
    form(c, limb([[x + 4, y + 9], [(x + ex) / 2 + 4, (y + ey) / 2 - 2], [ex + 4, ey + 9]], [13, 14, 12]), rgba('#1a0c1c', 0.6));
    form(c, limb([[x, y], [(x + ex) / 2, (y + ey) / 2 - 12], [ex, ey]], [12, 14, 11]), '#f3e6c6', sh(x - 10, y + 20, x + 60, y - 50, '#a88a66', 0.55), sh(0, y - 80, 0, y - 20, '#ffffff', 0.6));
  }
}
/** Hand and shoe once and for all, swinging is done by the scene. Origin of the picture: SCHUHBILD */
export const handSchuh = () => art('hook hand and shoe', SCHUHBILD.w, SCHUHBILD.h, (c) => {
  c.translate(-SCHUHBILD.x, -SCHUHBILD.y);
  const { sohle: [x, y], rot, lang } = SCHUHBILD;
  const o = HALT;
  const nah = (teil) => scaled(c, x, y, lang / 1000, (k) => schuhNah(k, teil), rot);
  nah('innen');
  hand(c, ...o.at, o.size, { ...o, only: 'behind' });
  nah('aussen');
  c.save(); // only the thumb is on our side of the leather
  c.beginPath();
  limb(o.daumen, [70, 62, 52]).forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b)));
  c.clip();
  hand(c, ...o.at, o.size, { ...o, only: 'before' });
  c.restore();
});
const HALT = { at: [450, 246], size: 590, look: WHO.you.look, pose: POSE.pinch, yaw: 70, roll: 120, pitch: 0, l: 0.35, r: 0.95, top: 0.6, under: 0.2, sleeve: 30, elbow: [-300, -260], daumen: [[430, 268], [540, 236], [646, 200]] };

// ── H.17 to H.19 · the door post from very near ──
export const MAKRO = { x: 960, w: 1180, y0: 1500, marken: [772, 622, 470, 306], daten: ['MAY 1, 2023', 'APR 30, 2024', 'MAY 2, 2025', 'MAY 3, 2026'] };
const makroHinten = () => soft('hook behind post', W + 200, H + 200, (c) => {
  form(c, box(0, 0, W + 200, H + 200), '#1a1440', sh(-100, 500, 700, 560, '#e08a4a', 0.9));
  halo(c, 130, 420, 460, '#ffcf80', 1);
  form(c, box(1640, 0, 600, H + 200), '#123a3c', sh(1640, 0, 1900, 0, '#3f7a64', 0.7));
}, 26);
export function makro(ctx, { y = 0, zoom = 1, x = MAKRO.x, scharf = 1, marks = 3, hinten = true, malen = null } = {}) {
  if (hinten) ctx.drawImage(makroHinten(), -100 + (x - MAKRO.x) * 0.3, -100, W + 200, H + 200);
  const w = MAKRO.w * zoom;
  const k = w / 900;
  pfosten(ctx, x, -40, H + 40, w, { size: 'nah', side: 0.1, from: MAKRO.y0 - 40 / k - y / k });
  ctx.save();
  ctx.translate(x, H / 2 + y * zoom);
  ctx.scale(zoom, zoom);
  ctx.translate(0, -H / 2);
  const l = -MAKRO.w / 2;
  // what a hundred years did to it: notches, a run of resin, a nail
  for (const [nx, ny, nw, nh] of [[l, 902, 60, 34], [l, 566, 44, 26], [l, 60, 70, 40], [l, -420, 52, 30]]) form(ctx, [[nx - 4, ny - nh], [nx + nw, ny + 4], [nx - 4, ny + nh]], '#4a2418', sh(nx, ny + nh, nx + nw * 0.6, ny, '#ffe0a0', 0.9));
  for (const [hx, hy, long] of [[l + 1096, -60, 250], [l + 900, -560, 260]]) {
    form(ctx, limb([[hx + 8, hy], [hx + 14, hy + long * 0.6], [hx + 10, hy + long]], [13, 9, 19]), rgba('#2a1018', 0.5));
    form(ctx, limb([[hx, hy], [hx + 5, hy + long * 0.6], [hx, hy + long]], [13, 9, 19]), '#d9822a', sh(hx - 16, 0, hx + 6, 0, '#ffe9a8', 0.95));
    form(ctx, (q) => q.ellipse(hx - 6, hy + long - 4, 5, 9, 0, 0, 7), '#fff6d8');
  }
  for (let i = 0; i < marks; i += 1) marke(ctx, i, 1);
  malen?.(ctx);
  ctx.restore();
  if (scharf < 1) {
    ctx.save();
    ctx.globalAlpha *= 1 - scharf;
    ctx.drawImage(makroWeich(), x - 750 * zoom, H / 2 - 2200 * zoom, 1500 * zoom, 4400 * zoom);
    ctx.restore();
  }
}
const makroWeich = () => soft('hook post soft', 1500, 4400, (c) => {
  c.translate(750, 2200 - H / 2);
  pfosten(c, 0, -1700, 2760, MAKRO.w, { size: 'nah', side: 0.1, from: MAKRO.y0 - 40 / (MAKRO.w / 900) - 1660 / (MAKRO.w / 900) + 2700 });
  for (let i = 0; i < 3; i += 1) marke(c, i, 1);
}, 22, 5);
/** Pencil mark i on the near post. u 0..1 = how far it is drawn, datum 0..1 = how much of its date is there */
export const marke = (ctx, i, u, datum = u) => {
  const y = MAKRO.marken[i];
  strich(ctx, -430, y, 800, { u, thick: 15, seed: i + 21, tilt: -0.012 });
  if (datum > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-440, y - 100, 480 * datum, 120); ctx.clip(); type(ctx, MAKRO.daten[i], -424, y - 24, { size: 66, font: 'italic', color: '#2a2138' }); ctx.restore(); }
};
// four haircuts of the same child, from the side: [how far the hair goes down the back, bun, pony tail, depth of the fringe]
const FRISUR = [[178, 0, 0, 96], [430, 0, 0, 118], [150, 1, 0, 62], [150, 0, 1, 104]];
/** The child of lamplight: one shape of light on the wood, from the side, its hand flat on its head to see how tall it is. top = height of the line that the hand touches, frisur 0..3 */
export function lichtkind(ctx, x, top, { frisur = 0, a = 1, t = 0 } = {}) {
  if (a <= 0) return;
  const i = Math.min(2, Math.floor(frisur));
  const [lang, dutt, zopf, pony] = FRISUR[i].map((v, n) => mix(v, FRISUR[i + 1][n], s2(frisur - i)));
  const y = top + 24;
  const p = (list) => list.map(([px, py, ...ecke]) => [x + px, y + py, ...ecke]);
  const atmet = 2.5 * Math.sin(t * 1.9);
  ctx.save();
  ctx.globalAlpha *= a;
  halo(ctx, x - 10, y + 250, 560, '#ffb84a', 0.85);
  // body and head are one shape: it is not a figure in front of the post, it is light on it, and further down it gets weak
  const leib = (q) => blob(q, p([[0, 0], [-62, 12], [-104, 54], [-117, 102], [-110, 128], [-122, 146], [-139, 162], [-116, 175], [-121, 186], [-108, 193], [-116, 204], [-102, 216], [-104, 236], [-84, 252], [-42, 252], [-38, 296], [-74 - atmet, 338], [-104 - atmet, 430], [-128, 620], [-160, 1240, 1], [170, 1240, 1], [140, 620], [122, 430], [98, 344], [60, 300], [66, 246], [108, 190], [122, 120], [104, 52], [60, 10]]));
  ctx.save();
  ctx.beginPath();
  leib(ctx);
  const fade = ctx.createLinearGradient(0, y + 330, 0, y + 780);
  fade.addColorStop(0, '#ffd984');
  fade.addColorStop(1, rgba('#ffc460', 0.12));
  ctx.fillStyle = fade;
  ctx.fill();
  ctx.clip();
  form(ctx, box(x - 300, y - 40, 600, 1300), null, sh(x - 170, 0, x - 10, 0, '#fffbe2', 0.95 * lin(1300, 700, y)), sh(0, y + 900, 0, y + 330, '#c9792f', 0.28));
  ctx.restore();
  const haar = '#eda63f';
  const glanz = [sh(x - 130, y - 20, x + 40, y + 60, '#ffe39a', 0.85), sh(x + 190, 0, x + 80, 0, '#c06f2a', 0.5)];
  if (zopf > 0.02) form(ctx, limb(p([[104, 60], [104 + 84 * zopf, 34 + 20 * zopf], [104 + 142 * zopf, 60 + 110 * zopf], [104 + 128 * zopf + 5 * Math.sin(t * 2.3), 70 + 240 * zopf], [104 + 150 * zopf + 9 * Math.sin(t * 2.3), 70 + 310 * zopf]]), [18 + 10 * zopf, 38 * zopf + 6, 46 * zopf + 4, 34 * zopf + 3, 4]), haar, ...glanz);
  if (dutt > 0.02) form(ctx, circlePts(x + 100 + 50 * dutt, y + 60 - 14 * dutt, 14 + 42 * dutt, 50), haar, ...glanz);
  form(ctx, (q) => blob(q, p([[-110, pony, 1], [-122, 62], [-74, 4], [0, -11], [70, 2], [122, 48], [140, 122], [136 + 6 * lin(180, 430, lang), Math.max(170, lang * 0.7)], [126, lang, 1], [52, lang + 8, 1], [34, Math.min(lang - 6, 214)], [10, 160], [-24, 112], [-66, 100 + 0.2 * (pony - 60)]])), haar, ...glanz);
  form(ctx, (q) => q.ellipse(x + 34, y + 152, 17, 25, 0.1, 0, 7), '#ffe7a6', sh(x + 60, 0, x + 26, 0, '#d98f3a', 0.7));
  // the arm: from the shoulder over the elbow to the hand on the crown
  const arm = p([[92, 366], [148, 326], [156, 240], [112, 100], [62, 12]]);
  form(ctx, limb(arm.slice(1).map(([ax, ay]) => [ax + 6, ay + 8]), [30, 27, 23, 19]), rgba('#a85c20', 0.5));
  form(ctx, limb(arm, [36, 31, 28, 23, 18]), '#ffd684', sh(x + 60, 0, x + 140, 0, '#fff3c4', 0.7), sh(x + 196, 0, x + 130, 0, '#c9792f', 0.6));
  form(ctx, limb(p([[24, 368], [78, 356], [134, 334]]), [62, 58, 43]), '#f2b552', sh(x - 50, 0, x + 60, 0, '#ffe39a', 0.8), sh(x + 190, 0, x + 110, 0, '#b86a26', 0.6)); // the sleeve
  form(ctx, limb(p([[68, 2], [20, -12], [-52, -13], [-80, -11]]), [17, 13, 11, 7]), '#ffe7a6', sh(0, y - 28, 0, y - 6, '#fffbe2', 0.9));
  ctx.restore();
}
/** Mother of pearl running down over the wood like thick lacquer, front = height of its lower edge. It glides as one, only its three runs hang a little further down */
const TROPFEN = [[-392, 158, 42], [-70, 104, 34], [262, 226, 47]]; // x, how far the run hangs down, half its width
export function lack(ctx, front, { t = 0 } = {}) {
  const l = -MAKRO.w / 2;
  if (front < -1700) return;
  // the lower edge from left to right: nearly straight between the runs, each run a round drop on a neck
  const tropfen = (x) => TROPFEN.reduce((sum, [tx, tief, breit]) => { const d = Math.abs(x - tx) / breit; return sum + (d < 1 ? tief - breit * (1 - Math.sqrt(1 - d * d)) : (tief - breit) * Math.exp(-(d - 1) * 3.4)); }, 0);
  const fein = [];
  for (let x = l; x <= -l + 0.1; x += 2) fein.push([x, front + tropfen(x) - 14 * Math.cos((x - l) / 190)]);
  const weg = fein.reduce((all, [x, y], i) => [...all, i ? all[i - 1] + Math.hypot(x - fein[i - 1][0], y - fein[i - 1][1]) : 0], []);
  const rand = []; // the same edge in steps of equal length, otherwise the necks get corners
  for (let s = 0, i = 0; s < weg.at(-1); s += 6) {
    while (weg[i + 1] < s) i++;
    const u = (s - weg[i]) / (weg[i + 1] - weg[i]);
    rand.push([mix(fein[i][0], fein[i + 1][0], u), mix(fein[i][1], fein[i + 1][1], u)]);
  }
  const flaeche = (dy, dx = 0) => (q) => { q.moveTo(l + dx, front - 2600); for (const [x, y] of rand) q.lineTo(x + dx, y + dy); q.lineTo(-l + dx, front - 2600); q.closePath(); };
  form(ctx, flaeche(30, 10), rgba('#1d0c18', 0.34));
  form(ctx, flaeche(14, 5), rgba('#1d0c18', 0.42));
  form(ctx, flaeche(0), '#c9cfe9', // mother of pearl: broad clouds of colour that lie across, no folds
    orb(l + 260, front - 330, 460, '#ffffff', 0.9), orb(-l - 160, front - 760, 520, '#bdeef6', 0.85), orb(l + 200, front - 1050, 480, '#f6d3e3', 0.85), orb(120, front - 130, 340, '#f3dcea', 0.7), sh(-l + 10, 0, -l - 420, 0, '#6f7cb8', 0.7));
  // the edge is thick: dark right below it, a bright bead of light in it
  const wulst = (von, bis, col) => { // a band inside the edge, from `von` to `bis` px away from it
    const innen = (weit) => rand.map(([x, y], i) => {
      const [a, b] = [rand[Math.max(0, i - 2)], rand[Math.min(rand.length - 1, i + 2)]];
      const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      return [x + ((b[1] - a[1]) / n) * weit, y - ((b[0] - a[0]) / n) * weit];
    });
    form(ctx, [...innen(von), ...innen(bis).reverse()], col);
  };
  wulst(0, 13, '#8f9bcf');
  wulst(13, 20, '#ffffff');
  for (const [tx, tief, breit] of TROPFEN) form(ctx, (q) => q.ellipse(tx + breit * 0.24, front + tief - breit * 1.35, breit * 0.13, breit * 0.44, 0.1, 0, 7), rgba('#ffffff', 0.95));
  // the window of the door in it: two panes that lean with the gloss
  for (const [x, w, a] of [[l + 118, 104, 0.92], [l + 240, 38, 0.7]]) form(ctx, [[x + 120, front - 1180], [x + 120 + w, front - 1180], [x + w, front - 260], [x, front - 260]], rgba('#ffffff', a), sh(0, front - 200, 0, front - 620, '#dfe6f8', 0.8));
}
/** The pencil: x axis = its length, tip at +x */
export const bleistift = makeThing({ long: 1000, hold: [150, 0] }, (c, { tilt = 0, turn = 0, light, shade }) => {
  const view = space({ tilt, turn });
  const o = { light, shade };
  turnedBody(c, view, [[-500, 34], [-430, 37], [-350, 36]], { ...o, colours: ['#e08aa0', '#ffd9df', '#8f4a70'], end: ['#e08aa0', '#ffd9df', '#8f4a70'] });
  turnedBody(c, view, [[-350, 37], [-290, 37]], { ...o, colours: ['#a9a4c4', '#ffffff', '#4a4672'] });
  turnedBody(c, view, [[-290, 36], [370, 36]], { ...o, colours: ['#2f6f9c', '#bfeaff', '#123058'] });
  turnedBody(c, view, [[370, 36], [470, 10]], { ...o, colours: ['#e6bd84', '#fff0cf', '#8f5a34'] });
  turnedBody(c, view, [[468, 11], [500, 2]], { ...o, colours: ['#2a2138', '#8a84a8', '#120d24'] });
});
/** The same post far behind, out of focus */
export const pfostenWeich = () => soft('hook post far soft', 760, H + 120, (c) => {
  form(c, box(330, 0, 460, H + 120), '#123a3c', sh(330, 0, 700, 0, '#2f6a5c', 0.6));
  pfosten(c, 230, -20, H + 140, 300, { side: 0.16 });
  [658, 620, 582].forEach((y, i) => strich(c, 121, y, 203, { thick: 7, seed: i + 21 })); // where the near post has them when the focus gets there
}, 9);

// ── H.20 · the questionnaire, a land; from above it is the same question on every sheet, each in its own language ──
const BLATT = { w: 26, h: 34, dx: 30, dz: 38 }; // metres
const KASTEN = [-9, -3, 3, 9].flatMap((X) => [-11, -5.5, 0, 5.5].map((Z) => [X, Z]));
export const KREUZ = [-3, -5.5]; // the box in which the pencil makes its cross
const FRAGEN = ['HOW LONG?', '¿CUÁNTO TIEMPO?', 'WIE LANGE?', 'BERAPA LAMA?', 'COMBIEN DE TEMPS ?', 'HUR LÄNGE?', 'GAANO KATAGAL?', 'JAK DLOUHO?', 'QUANTO TEMPO?', 'KUINKA KAUAN?', 'BAO LÂU?', 'NE KADAR SÜRE?', 'CÂT TIMP?', 'HOE LANG?', 'MENNYI IDEIG?', 'KOLIKO DUGO?', 'KWA MUDA GANI?', 'HVE LENGI?', 'HVOR LENGE?'];
const PAPIER = ['#f6ead2', '#f2dcbc', '#fbf3e2', '#e6e2f0', '#f4d8c4', '#e4eadb'];
const rest = (v, n) => ((v % n) + n) % n;
const sprache = (i, j) => rest(i * 4 + j * 9, FRAGEN.length); // the same language never lies side by side
const papier = (i, j) => (i || j ? PAPIER[rest(i * 5 + j * 2, 6)] : PAPIER[0]);
/** One line of type that lies flat on a sheet: X = its middle, Z = its foot, in metres. hoeher: how much taller than wide its letters are, by itself a long question gets taller ones, like type on a road */
const liegt = (ctx, K, text, X, Z, wide, color, hoeher = null) => {
  const em = Math.min(6, wide / (widthOf(ctx, text, { size: 100 }) / 100)); // metres
  const streck = hoeher ?? clamp(5.6 / em, 1, 1.75);
  const [[x0, y0, k], [x1, y1], [x2, y2]] = [K.p(X, 0, Z), K.p(X + 1, 0, Z), K.p(X, 0, Z + em * streck)];
  const gross = lin(21, 30, Math.hypot(x0 - x2, y0 - y2)); // a heading too small to read is not there yet
  if (gross <= 0 || k <= 0 || y0 < -20 || y2 > H + 20) return;
  const halb = (widthOf(ctx, text, { size: 100 }) * em) / 200;
  const ecken = [Z, Z + em * streck].flatMap((z) => [-halb, halb].map((x) => K.p(X + x, 0, z)));
  const frei = lin(0, 36, Math.min(...ecken.map(([x]) => Math.min(x, W - x)))); // no heading is cut off by the edge of the picture
  if (frei <= 0) return;
  ctx.save();
  ctx.globalAlpha *= frei * gross;
  ctx.transform(((x1 - x0) * em) / 100, ((y1 - y0) * em) / 100, (x0 - x2) / 100, (y0 - y2) / 100, x0, y0);
  type(ctx, text, 0, 0, { size: 100, align: 'center', color });
  ctx.restore();
};
const GRAU = { look: dress(['#7d86a8', '#fff0d2', '#39406a'], 'light', { hair: '#e9e6f2' }), hair: 'short', short: 1 }; // grey hair, a grey coat: yellow is only you
const LEUTE = { ...WHO, grau: GRAU };
const NAMEN = ['grau', 'daughter', 'father', 'woman1926', 'engineer', 'rival', 'captain'];
const mensch = (i) => art(`hook person ${i}`, 220, 440, (c) => {
  const who = LEUTE[NAMEN[i % 7]];
  personF(c, 110, 420, 390, { ...who, short: i % 3 === 0 ? 1 : who.short ?? 0, turn: [0.4, -0.5, 0, 0.7, -0.2, 0.2, -0.6][i % 7], nod: 0.7, arms: ['down', 'pocket', 'down', 'hold', 'pocket', 'down', 'down'][i % 7], l: 1, r: 0.35 });
});
const menschBild = (i, k) => { // the farther away, the smaller the picture, otherwise the crowd glitters
  if (k > 60) return mensch(i);
  const w = k > 26 ? 55 : 22;
  return art(`hook person ${w} ${i}`, w, 2 * w, (c) => { c.imageSmoothingQuality = 'high'; c.drawImage(w === 55 ? mensch(i) : menschBild(i, 40), 0, 0, w, 2 * w); });
};
const meer = () => memo('hook sheet sea', () => plate(W + 200, H + 200, (x, y) => clamp(0.15 + 0.7 * Math.exp(-((Math.hypot(x - 700, y - 380) / 900) ** 2))), [[0, '#0a1140'], [0.4, '#16287c'], [0.75, '#2f55b4'], [1, '#6d9be0']], { grain: 0.26, seed: 61 }));
/** hoch 0..1: from a few metres above the paper up to where some forty sheets lie side by side */
const FERN = 88;
export const landKamera = (hoch) => {
  const y = 6.4 * (FERN / 6.4) ** hoch;
  const pitch = mix(-0.5, -0.82, s2(clamp(hoch * 1.3)));
  const share = (y - 6.4) / (FERN - 6.4);
  return kamera({ x: mix(-1.2, 4, share), y, z: mix(-3.4, 11, share) - y / Math.tan(-pitch), pitch, f: 1050, cy: mix(560, 500, hoch) });
};
/** kreuz 0..1 = how much of the cross is drawn · ohne: no people · klein 0..1: the people on the sheet with the cross sink into their boxes · nur: only these people, for a sheet that has already taken off */
export function land(ctx, t, { hoch = 0, kreuz = 0, ohne = false, klein = 0, nur = false } = {}) {
  const K = landKamera(hoch);
  if (!nur) ctx.drawImage(meer(), -100, -100);
  const horizon = K.pitch > -1.2 ? K.horizon : -1e4;
  const zn = K.z + (1.3 - Math.sin(-K.pitch) * K.y) / Math.max(0.02, Math.cos(K.pitch));
  const at3 = (X, Z) => K.xy(X, 0, Math.max(zn, Z));
  const quad = (X, Z, w, h) => [at3(X - w, Z - h), at3(X + w, Z - h), at3(X + w, Z + h), at3(X - w, Z + h)];
  const ahead = (Z) => Math.cos(K.pitch) * (Z - K.z) + Math.sin(K.pitch) * -K.y > 1.5;
  const near = [];
  for (let j = 12; j > -4; j -= 1) for (let i = -9; i < 10; i += 1) {
    const [X, Z] = [i * BLATT.dx, j * BLATT.dz];
    if (nur && (i || j)) continue;
    if (!ahead(Z + BLATT.h / 2) || (hoch < 0.15 && Z - K.z > 420)) continue;
    const [x, y, k] = K.p(X, 0, Math.max(zn + 0.1, Z));
    const r = 26 * k;
    if (ahead(Z - BLATT.h / 2) && (x < -r || x > W + r || y < -r * 1.4 || y > H + r * 1.4)) continue;
    near.push([X, Z, k, i, j]);
  }
  if (!nur) for (const [X, Z, , i, j] of near) {
    const g = quad(X, Z, BLATT.w / 2, BLATT.h / 2);
    form(ctx, g.map(([x, y]) => [x + 10, y + 14]), rgba('#060a2c', 0.55));
    form(ctx, g, papier(i, j), sh(g[0][0], g[0][1], g[2][0], g[2][1], '#fffaf0', 0.5), horizon > -100 && sh(0, horizon, 0, horizon + 260, '#b9a3d6', 0.8));
  }
  const stand = [];
  const druck = [[], [], []];
  for (const [X, Z, k, i, j] of near) {
    if (k > 3) for (const [n, zz] of [-13.8, -8.3, -2.8, 2.7, 8.2].entries()) { // printed lines, the questions
      for (const [x1, x2] of [[-10.6, -4.6 + ((n * 3 + i + 300) % 4)], [1.2, 6 + ((n + j + 300) % 5)]]) druck[0].push([at3(X + x1, Z + zz), at3(X + x2, Z + zz), at3(X + x2, Z + zz + 0.42), at3(X + x1, Z + zz + 0.42)]);
    }
    KASTEN.forEach(([bx, bz], n) => {
      const g = quad(X + bx, Z + bz, 1.45, 1.45);
      if (!ahead(Z + bz - 2) || g[2][1] > H || Math.max(g[1][0], g[2][0]) < 0 || Math.min(g[0][0], g[3][0]) > W || g[0][1] < 0) return;
      druck[1].push(g);
      druck[2].push(quad(X + bx, Z + bz, 1.28, 1.28));
      const own = i === 0 && j === 0 && bx === KREUZ[0] && bz === KREUZ[1];
      const who = (i * 31 + j * 17 + n * 5 + 90000) % 9;
      if (!own && who < 7) stand.push([X + bx, Z + bz, who, i || j ? 1 : 1 - klein]);
    });
  }
  if (!nur) {
    const alle = (list) => (q) => { for (const g of list) { q.moveTo(...g[0]); for (const p of g.slice(1)) q.lineTo(...p); q.closePath(); } };
    ['#a7a3c4', '#4a5296', '#fffaf0'].forEach((col, n) => { if (druck[n].length) form(ctx, alle(druck[n]), col, n === 2 && sh(1900, 1100, 900, 300, '#dccfe6', 0.6)); });
    if (kreuz > 0) kreuzchen(ctx, K, ...KREUZ, kreuz);
    for (const [X, Z, , i, j] of near) if (ahead(Z + 6)) liegt(ctx, K, FRAGEN[sprache(i, j)], X, Z + 10.4, 23, '#3d3a78');
  }
  if (!ohne) {
    const up = Math.cos(K.pitch);
    const da = stand.sort((a, b) => b[1] - a[1]).map(([X, Z, who, g]) => [...K.p(X, 0, Z), who, g]).filter(([x, y, k, , g]) => g > 0.02 && k >= 2.4 && y < H + 200 && x > -k && x < W + k);
    form(ctx, (q) => { for (const [x, y, k, , g] of da) { q.moveTo(x - 0.2 * k, y); q.lineTo(x + 0.2 * k, y); q.lineTo(x + (0.2 + 1.1 * g) * k, y + 0.42 * k * g); q.lineTo(x + (0.75 * g + 0.2) * k, y + 0.55 * k * g); q.closePath(); } }, rgba('#2a2560', 0.45));
    ctx.save();
    ctx.imageSmoothingQuality = 'high';
    for (const [x, y, k, who, g] of da) { const h = 1.95 * k * Math.max(0.25, up) * g; ctx.drawImage(menschBild(who, k), x - 0.51 * k, y - h * 1.06, 1.02 * k, h * 1.12); }
    ctx.restore();
  }
}
const kreuzchen = (ctx, K, X, Z, u) => {
  for (const [n, a, b] of [[0, [-1, 1.05], [0.95, -0.95]], [1, [1.15, 1.2], [-0.9, -1]]]) {
    const v = clamp(u * 2 - n);
    if (v <= 0) continue;
    const pts = [0, 0.5, 1].map((w) => K.p(X + mix(a[0], b[0], w * v), 0, Z + mix(a[1], b[1], w * v) + 0.12 * Math.sin(w * 3)));
    form(ctx, limb(pts.map((p) => p.slice(0, 2)), pts.map((p) => 0.12 * p[2])), '#2a2138');
  }
};

// ── H.21 · an old hand holds a pill up against the lamp ──
export const PILLE = { x: 574, y: 566, w: 284, h: 120 };
const ALTHAND = { at: [1176, 556], size: 1370, look: dress('yellow', 'tan'), pose: mixPose(POSE.pinch, POSE.relaxed, 0.3), yaw: 130, roll: -40, l: 1, r: 0, top: 0.35, under: 0.1, sleeve: 20, elbow: [2150, 1560] };
/** A place on the hand, in thousandths of its size round the palm */
const anHand = ([a, b]) => [ALTHAND.at[0] + a * 1.37, ALTHAND.at[1] + b * 1.37];
export const LETZTE_FALTE = [[78, 352], [140, 288], [206, 214], [290, 136]].map(anHand); // the crease round the wrist: it is the one that stays
const lampenlicht = () => memo('hook pill light', () => plate(W + 200, H + 200, (x, y) => { const d = Math.hypot(x - 690, (y - 640) * 1.12); return clamp(0.05 + 0.62 * Math.exp(-((d / 640) ** 2)) + 0.4 * Math.exp(-((d / 250) ** 4))); },
  [[0, '#0e0f3c'], [0.25, '#2a2166'], [0.48, '#7a3f7c'], [0.7, '#e08a56'], [0.88, '#ffd48a'], [1, '#fff3cf']], { grain: 0.3, seed: 71 }));
/** art 'jung' | 'alt' | 'licht': the same hand at twenty, at eighty, and all of light */
const handAmLicht = (art2) => art(`hook hand ${art2}`, W + 200, H + 200, (c) => {
  c.translate(100, 100);
  const o = ALTHAND;
  hand(c, ...o.at, o.size, art2 === 'licht' ? { ...o, look: flatLook('#fff0c0') } : o);
  if (art2 !== 'alt') return;
  c.globalCompositeOperation = 'source-atop'; // everything from here on lies in the skin
  c.beginPath();
  [[-100, -100], [2110, -100], [2200, 156], [1632, 734], [1332, 1040], [1190, 1180], [-100, 1180]].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); // and not in the sleeve
  c.clip();
  const falte = (pts, deep, a = 1) => { const q = spline(pts.map(anHand), 10); const w = q.map((_, i) => deep * Math.sin(Math.PI * Math.min(1, (i + 0.6) / q.length)) + 0.3); form(c, limb(q.map(([x, y]) => [x + 2, y + deep * 1.1]), w), rgba('#ffdcae', 0.55 * a)); form(c, limb(q, w), rgba('#6a3a30', 0.85 * a)); };
  const r = prng(80);
  form(c, [[-420, -420], [330, -420], [330, 420], [-420, 420]].map(anHand), rgba('#8a5a48', 0.16));
  const knoechel = [[-220, -110], [-174, -170], [-112, -178], [-46, -156]];
  for (const [kx, ky] of knoechel) { // tendons from the knuckles to the wrist, with the hollows between them
    const [zx, zy] = [150 + (kx + 220) * 0.5, 190 - (kx + 220) * 0.42];
    const q = spline([[kx + 26, ky + 26], [mix(kx, zx, 0.45), mix(ky, zy, 0.42)], [zx, zy]].map(anHand), 12);
    form(c, limb(q.map(([x, y]) => [x + 13, y + 15]), q.map((_, i) => 15 * (1 - i / q.length) + 5)), rgba('#7a4436', 0.34));
    form(c, limb(q, q.map((_, i) => 10 * Math.sin(Math.PI * Math.min(1, 0.12 + i / q.length)) + 2)), rgba('#ffd9ac', 0.2));
  }
  for (const [pts, w] of [[[[-150, -92], [-60, -30], [-20, 60], [70, 118], [150, 236]], 8], [[[-60, -30], [30, -20], [96, 40], [176, 80]], 6.5], [[[-190, 40], [-90, 70], [-10, 142], [90, 230]], 7], [[[-20, 60], [-40, 130], [30, 214]], 5]]) { const q = spline(pts.map(anHand), 14); form(c, limb(q.map(([x, y]) => [x + 3, y + 6]), q.map(() => w * 0.8)), rgba('#5c3440', 0.3)); form(c, limb(q, q.map((_, i) => w * (1 - 0.5 * i / q.length))), rgba('#7d6a8c', 0.42)); } // veins
  for (const [kx, ky] of knoechel) for (let i = -2; i < 3; i += 1) falte([[kx - 30 + i * 13, ky + 26 + Math.abs(i) * 5], [kx + i * 15, ky + 4], [kx + 24 + i * 12, ky - 30 + Math.abs(i) * 6]], 3.4 - 0.5 * Math.abs(i), 0.9);
  for (const [cx, cy, dx, dy, n, wide] of [[-392, -170, 9, 22, 5, 30], [-420, -76, 3, 18, 4, 26], [-268, 58, 17, 9, 6, 32], [-330, 26, 13, 6, 3, 26], [-350, -232, 10, 16, 4, 24]]) for (let i = 0; i < n; i += 1) { const [x, y, u] = [cx + (i - n / 2) * dx, cy + (i - n / 2) * dy, wide * (0.75 + 0.5 * r())]; const [ax, ay] = [dy, -dx].map((v) => (v / Math.hypot(dx, dy)) * u); falte([[x - ax, y - ay], [x + dx * 0.35, y + dy * 0.35], [x + ax, y + ay]], 2.6 + r() * 1.8); } // the joints of the fingers
  for (let i = 0; i < 46; i += 1) { // fine lines across the back of the hand, all of them bent round the wrist
    const [u, v] = [r(), (r() - 0.5) * 1.5];
    const [x, y] = [-190 + 380 * u + v * 118, -40 + 260 * u - v * 118];
    const long = 34 + 60 * r();
    falte([[x - long * 0.6, y + long * 0.72], [x + 9, y + 7], [x + long * 0.7, y - long * 0.6]], 1.1 + 1.7 * r() ** 2, 0.6);
  }
  for (const [d, deep] of [[-92, 2.6], [-58, 3.6], [-30, 4.2], [24, 3]]) falte([[78, 352], [140, 288], [206, 214], [290, 136]].map(([x, y]) => [x + d * 0.78, y + d * 0.68]), deep); // round the wrist
  for (let i = 0; i < 17; i += 1) { const [x, y, s] = [-170 + 330 * r(), -110 + 300 * r(), 7 + 17 * r() ** 2]; form(c, (q) => q.ellipse(...anHand([x, y]), s * 1.5, s * 1.1, r() * 3, 0, 7), rgba('#7a4030', 0.42)); } // age spots
}, 0.8);
const haut = (ctx, weit, art2 = '', von = 0) => { // the hand, young inside the circle, old outside. art2 'licht': only the ring from `von` to `weit`, all of light
  for (const [bild, r0, r1] of art2 ? [[art2, von, weit]] : [['alt', weit, 3000], ['jung', 0, weit]]) {
    if (r1 <= r0) continue;
    ctx.save();
    ctx.beginPath();
    ctx.arc(PILLE.x, PILLE.y, r1, 0, 7);
    ctx.closePath();
    if (r0 > 0) { ctx.moveTo(PILLE.x + r0, PILLE.y); ctx.arc(PILLE.x, PILLE.y, r0, 0, -7, true); ctx.closePath(); }
    ctx.clip('evenodd');
    ctx.drawImage(handAmLicht(bild), -100, -100, W + 200, H + 200);
    ctx.restore();
  }
};
const WEIT = 820; // how far the pill works
/** The thumb once more, in front of the pill. zu 0..1 = how far it has closed over it */
const daumen = (ctx, weit, zu = 1) => {
  if (zu <= 0) return;
  const weg = [[-250, 74], [-330, 34], [-378, 24]].map(anHand);
  ctx.save();
  ctx.beginPath();
  limb([weg[0], [mix(weg[0][0], weg[1][0], zu), mix(weg[0][1], weg[1][1], zu)], [mix(weg[0][0], weg[2][0], zu), mix(weg[0][1], weg[2][1], zu)]], [70, 60, 52]).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.clip();
  haut(ctx, weit);
  ctx.restore();
};
export const palmZoom = (share) => 1 + 0.09 * share;
/** Only the thumb, over a pill that is still on its way */
export const daumenVorn = (ctx, share, zu) => { const z = palmZoom(share); ctx.save(); ctx.translate(PILLE.x * (1 - z), PILLE.y * (1 - z)); ctx.scale(z, z); daumen(ctx, 0, zu); ctx.restore(); };
/** glatt 0..1 = how far the creases have closed, from the pill outwards. They stop at the last one, the one round the wrist */
export function palme(ctx, t, { glatt = 0, pille = 1, share = 0 } = {}) {
  const z = palmZoom(share);
  const zittern = 2.6 * (1 - s2(clamp(glatt * 1.6))) * Math.sin(t * 41) * lin(0.27, 0.33, share); // an old hand is never quite still, a young one is
  ctx.save();
  ctx.translate(PILLE.x * (1 - z), PILLE.y * (1 - z));
  ctx.scale(z, z);
  ctx.drawImage(lampenlicht(), -100, -100, W + 200, H + 200);
  ctx.translate(zittern * 0.4, zittern);
  const weit = WEIT * glatt;
  haut(ctx, weit);
  const falte = spline(LETZTE_FALTE, 10);
  form(ctx, limb(falte, falte.map((_, i, all) => 0.5 + 6 * Math.sin((Math.PI * (i + 0.5)) / all.length))), '#5a2c28');
  if (glatt > 0 && glatt < 1) for (const [breit, a] of [[80, 0.22], [40, 0.3], [14, 0.6]]) { ctx.save(); ctx.globalAlpha *= a * Math.min(1, glatt * 6) * (1 - s2(lin(0.75, 1, glatt))); haut(ctx, weit, 'licht', Math.max(0, weit - breit)); ctx.restore(); }
  if (pille) { pilleBild(ctx, PILLE.x, PILLE.y, PILLE.w, PILLE.h); daumen(ctx, weit); }
  ctx.restore();
}
export const pilleBild = (ctx, x, y, w, h, { rund = 1, a = 1 } = {}) => {
  halo(ctx, x, y, w * 0.95, '#fff3cf', 0.55 * a, { flat: 0.8 });
  const box2 = (dx, dy) => (q) => q.roundRect(x - w / 2 + dx, y - h / 2 + dy, w, h, (h / 2) * rund);
  form(ctx, box2(14, 26), rgba('#3a1a30', 0.5));
  form(ctx, box2(0, 0), '#fff4e2', (c) => { c.fillStyle = '#f0a93c'; c.fillRect(x, y - h, w, h * 2); }, sh(0, y - h * 0.55, 0, y - h * 0.05, '#ffffff', 0.85), sh(0, y + h * 0.6, 0, y, '#a8606a', 0.7), (c) => { c.fillStyle = rgba('#8a4a40', 0.5); c.fillRect(x - w * 0.006, y - h, w * 0.012, h * 2); });
  form(ctx, (q) => q.roundRect(x - w * 0.36, y - h * 0.34, w * 0.6, h * 0.1, h * 0.05), rgba('#ffffff', 0.9));
};

// ── H.22 to H.24 · how long would you like to live: a line that starts at your feet ──
const abend = () => memo('hook evening', () => plate(W + 200, 900, (x, y) => clamp(0.06 + 0.9 * (y / 700) ** 1.5 * (0.6 + 0.4 * Math.exp(-(((x - 1350) / 760) ** 2)))),
  [[0, '#0f1550'], [0.28, '#3d3286'], [0.52, '#9a4f86'], [0.74, '#f08a5e'], [0.9, '#ffcf82'], [1, '#fff2c8']], { grain: 0.26, seed: 81 }));
export const abendHimmel = (ctx, horizon) => { ctx.drawImage(abend(), -100, horizon - 700, W + 200, 900); halo(ctx, 1350, horizon - 20, 420, '#fff0c0', 0.8, { flat: 0.8 }); };
const JAHR = 0.16; // metres for a year
const zahlZ = (n) => (n <= 200 ? n * JAHR : { 1000: 62, 10000: 122 }[n]);
export const HUEGEL = { X: 41, Z: 88, r: 20, h: 21.4 };
/** The picture of the line. K = camera. leer: without the ground, for the way into the next picture · wander 0..1 people come, zahlen: how many of the far numbers are there 0..3 */
export function strahl(ctx, t, K, { zahlen = 3, wander = 0, sitz = 0, titel = 1, linie = 1, himmel = true, huegel = true, ich = null, glanz = 1 } = {}) {
  const near = K.z + 1.3;
  const xy = (X, Y, Z) => K.xy(X, Y, Math.max(near, Z));
  if (himmel) abendHimmel(ctx, K.horizon);
  if (huegel) { // a hill, nothing more
    const [x, y, k] = K.p(HUEGEL.X, 0, HUEGEL.Z);
    form(ctx, (q) => blob(q, [[x - HUEGEL.r * k, y + 40], [x - HUEGEL.r * 0.86 * k, y - HUEGEL.h * 0.5 * k], [x - HUEGEL.r * 0.4 * k, y - HUEGEL.h * 0.92 * k], [x, y - HUEGEL.h * k], [x + HUEGEL.r * 0.45 * k, y - HUEGEL.h * 0.86 * k], [x + HUEGEL.r * 0.9 * k, y - HUEGEL.h * 0.42 * k], [x + HUEGEL.r * k, y + 40]]), '#4f5a3e', sh(x + HUEGEL.r * k, y - HUEGEL.h * k, x - HUEGEL.r * 0.4 * k, y, '#ffcf82', 0.75), sh(x - HUEGEL.r * k, 0, x - HUEGEL.r * 0.1 * k, 0, '#241f4a', 0.8));
  }
  // land far away, then roofs, the table, the paper
  form(ctx, box(-60, K.horizon - 1, W + 120, H), '#5d4a86', sh(0, K.horizon - 2, 0, K.horizon + 60, '#ffbf86', 0.8), sh(0, H, 0, K.horizon + 90, '#1c1548', 0.8));
  const random = prng(33);
  const roofs = [];
  for (let z = 40; z < 112; z += 7.6) for (let X = -46; X < 50; X += 9) roofs.push([X + (random() - 0.5) * 3.4, z + random() * 3, 5 + random() * 2.4, random(), Math.floor(random() * 4)]);
  roofs.sort((a, b) => b[1] - a[1]);
  for (const [X, Z, w, tall, tone] of roofs) {
    if (Z - K.z < 3) continue;
    const base = -7 + tall * 2.4;
    const [wall, roof] = [['#8a5a78', '#c9705a'], ['#6a62a0', '#8a4a68'], ['#a9785e', '#5a4a8c'], ['#5f7a94', '#b8604e']][tone];
    const G = (x, y, z) => xy(X + x, base + y, Z + z);
    const [wh, gh] = [2.6, 1.9];
    const sx = xy(X, 0, Z)[0];
    if (sx < -260 || sx > W + 260) continue;
    if (Z - K.z < 66) { ctx.save(); ctx.globalAlpha *= 1 - lin(56, 66, Z - K.z); form(ctx, [G(-w / 2, -3, 0), G(w / 2, -3, 0), G(w / 2, wh, 0), G(0, wh + gh, 0), G(-w / 2, wh, 0)], wall, sh(G(w / 2, 0, 0)[0] + 4, 0, G(-w * 0.3, 0, 0)[0], 0, '#ffd59a', 0.7)); ctx.restore(); } // walls come out of the distance
    form(ctx, [G(-w / 2 - 0.3, wh - 0.1, -0.2), G(0, wh + gh, -0.2), G(0, wh + gh, 5), G(-w / 2 - 0.3, wh - 0.1, 5)], roof, sh(0, G(0, wh + gh, 5)[1], 0, G(0, wh - 1, 0)[1], '#ffb98a', 0.35));
    form(ctx, [G(w / 2 + 0.3, wh - 0.1, -0.2), G(0, wh + gh, -0.2), G(0, wh + gh, 5), G(w / 2 + 0.3, wh - 0.1, 5)], roof, sh(G(w / 2, 0, 5)[0] + 8, 0, G(0, 0, 0)[0], 0, '#ffe0a0', 0.8));
    if (tone % 2 && !(X > 1 && X < 19 && Z > 48 && Z < 82)) { const [a, b, c2] = [G(-0.5, 0.6, 0), G(0.5, 0.6, 0), G(0.5, 1.9, 0)]; form(ctx, [a, b, c2, [a[0], c2[1]]], '#ffe39a'); }
  }
  const tisch = [xy(-26, 0, -9), xy(26, 0, -9), xy(26, 0, 35.5), xy(-26, 0, 35.5)];
  form(ctx, [xy(-26, 0, 35.5), xy(26, 0, 35.5), xy(26, -0.9, 35.5), xy(-26, -0.9, 35.5)], '#4a2a3a');
  form(ctx, tisch, '#a8693f', sh(0, tisch[2][1], 0, tisch[2][1] + 240, '#ffcf8a', 0.75), sh(0, H + 40, 0, tisch[2][1] + 300, '#4a2436', 0.8));
  for (let X = -24; X < 26; X += 2.6) form(ctx, [xy(X, 0, -9), xy(X + 0.06, 0, -9), xy(X + 0.06, 0, 35.5), xy(X, 0, 35.5)], '#5a3040');
  const blatt = [xy(-13, 0, -9), xy(15, 0, -9), xy(15, 0, 27.5), xy(-13, 0, 27.5)];
  form(ctx, blatt.map(([x, y]) => [x + 6, y + 8]), rgba('#2a1230', 0.5));
  form(ctx, blatt, '#f1dfc6', sh(0, blatt[2][1] - 4, 0, blatt[2][1] + 260, '#fff4dc', 0.8), sh(0, H + 60, 0, blatt[2][1] + 300, '#b48fae', 0.7));
  // the line itself runs on through the air above the roofs
  const end = mix(1, 620, linie ** 3);
  const wide = 0.17;
  const line = [];
  const rightSide = [];
  for (const z of [0, 1, 2, 4, 7, 12, 20, 34, 60, 110, 220, 620]) { const Z = Math.min(z, end); if (Z < near && z !== 0) continue; line.push(xy(-wide, 0, Z)); rightSide.unshift(xy(wide, 0, Z)); }
  if (end > 36) form(ctx, [...line, ...rightSide].map(([x, y]) => [x + 3, y + 5]), rgba('#2a1650', 0.4));
  if (glanz > 0) halo(ctx, 960 + (0 - K.x) * 8, K.horizon + 10, 240, '#fff0b8', 0.8 * glanz * linie * (1 - 0.55 * clamp(zahlen)));
  form(ctx, [...line, ...rightSide], '#e08a24', sh(0, K.horizon - 6, 0, K.horizon + 260, '#fff0b0', 0.95));
  for (let n = 0; n <= 200; n += 5) { // ticks
    const Z = n * JAHR;
    if (Z < near || Z > end) continue;
    const w = n % 20 === 0 ? 0.72 : 0.4;
    form(ctx, [xy(-w, 0, Z - 0.03), xy(w, 0, Z - 0.03), xy(w, 0, Z + 0.03), xy(-w, 0, Z + 0.03)], '#a8571c');
  }
  const stand = [];
  const zahl = (text, X, Z, high, color, a = 1) => stand.push([Z, () => {
    if (Z < near + 0.6 || a <= 0) return;
    const [x, y, k] = K.p(X, 0, Z);
    const size = high * k * 1.42;
    if (size < 13) return;
    const tief = 1 - lin(872, 892, y); // nothing readable where the subtitles are
    if (tief > 0) type(ctx, text, x, y, { size, align: 'center', color, a: a * tief });
  }]);
  for (const n of [20, 40, 60, 80]) zahl(`${n}`, -1.35, zahlZ(n), 0.44 + n * 0.0016, '#6a4a8c');
  zahl('120', -2.05, zahlZ(120), 1.2, '#d9731e');
  if (zahlen > 0) { const [x, y, k] = K.p(9.2, 0, zahlZ(1000)); halo(ctx, x, y - 2 * k, 11 * k, '#231552', 0.9 * lin(0, 0.5, zahlen), { flat: 0.42, op: 'source-over', grain: 0 }); } // the roofs step back behind the number
  zahl('1,000', 9.2, zahlZ(1000), 4.2, '#fff4d8', lin(0.0, 0.5, zahlen));
  zahl('10,000', -15.5, zahlZ(10000), 6.6, '#fff4d8', lin(1, 1.5, zahlen));
  if (zahlen > 2) { // the lying eight stands on the horizon like a sun
    const a = lin(2, 2.5, zahlen);
    const [cx, cy, r] = [960 - K.x * 6 - 30, K.horizon - 118, 74];
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.lineCap = 'round';
    for (const [col, lw] of [[rgba('#ffd98a', 0.35), 60], ['#fff4d8', 24]]) {
      ctx.strokeStyle = col;
      ctx.lineWidth = lw;
      ctx.beginPath();
      for (let i = 0; i <= 80; i += 1) { const v = (i / 80) * 6.2832; const m = 1 + Math.sin(v) ** 2; ctx.lineTo(cx + (r * 1.9 * Math.cos(v)) / m, cy + (r * 2.1 * Math.sin(v) * Math.cos(v)) / m); }
      ctx.closePath();
      ctx.stroke();
    }
    ctx.restore();
  }
  if (titel > 0) { // printed on the paper like letters on a road: stretched away from us, so that they stand upright from where we are
    ctx.save();
    ctx.globalAlpha *= titel;
    for (const [text, Z] of [['YEARS I WOULD', 2.3], ['LIKE TO LIVE', 0.5]]) if (Z > near) liegt(ctx, K, text, 3.05, Z, 3.9, '#3d3a78', 2.1);
    ctx.restore();
  }
  // people: they come along the line, sit down at 120 and unpack
  const who = ['daughter', 'father', 'woman1926', 'engineer', 'rival', 'grau', 'captain', 'boy'];
  const plaetze = [[1.05, 19.3], [1.75, 21.2], [2.75, 21.5], [5.6, 20.6], [4.25, 19.1], [3.75, 21.3], [6.6, 21.6], [0.75, 21.6]];
  if (wander > 0) {
    for (const [X, Z, w, d, col] of [[2.7, 20.2, 1.75, 0.75, '#5fa3c4'], [2.7, 20.2, 1.55, 0.6, '#e9e2f6']]) { const u = lin(0.45, 0.7, wander); if (u <= 0) continue; form(ctx, [xy(X - w * u, 0, Z - d), xy(X + w * u, 0, Z - d), xy(X + w * u, 0, Z + d), xy(X - w * u, 0, Z + d)], col, sh(xy(X + w, 0, Z)[0], 0, xy(X - w * 0.4, 0, Z)[0], 0, '#ffe6b4', 0.7)); }
    who.forEach((name, i) => {
      const go = clamp(wander * 1.7 - i * 0.075);
      const [X1, Z1] = plaetze[i];
      const u = s2(go);
      const [X, Z] = [mix(0.5 + (i % 3) * 0.55, X1, u), mix(3.5 + i * 0.3, Z1, u)];
      const down = s2(lin(0.86, 1, go)) * (i % 4 === 3 ? 0 : 1) * sitz;
      stand.push([Z, () => {
        const [x, y, k] = K.p(X, 0, Z);
        if (Z < near + 0.5) return;
        const h = 1.72 * k;
        ctx.save();
        ctx.globalAlpha *= 0.4;
        form(ctx, [[x - 0.2 * k, y], [x + 0.2 * k, y], [x - 0.5 * k, y + 0.34 * k], [x - 0.95 * k, y + 0.28 * k]], '#3a1a4a');
        ctx.restore();
        const walk = Math.min(1, lin(0, 0.08, go) * (1 - lin(0.86, 0.96, go)));
        const front = down > 0.05 && Z1 > 20.4;
        ctx.save();
        if (down > 0) { ctx.beginPath(); ctx.rect(x - h, y - 2 * h, 2 * h, 2 * h + 0.03 * h); ctx.clip(); } // whoever sits, sits on the ground
        (name === 'boy' ? kindF : personF)(ctx, x, y + down * 0.4 * h, name === 'boy' ? h * 0.72 : h, name === 'boy' ? { t, who: WHO.boy, back: 1 } : { t, ...LEUTE[name], back: front ? 0 : 1, ph: (Z / 1.05) + i * 0.3, amp: walk, arms: i % 2 && go < 0.95 ? 'hold' : 'down', raise: 0.1, thing: i % 2 && go < 0.95 ? korb : null, l: 0.3, r: 1, turn: down * [0.6, -0.5, 0.4][i % 3] });
        ctx.restore();
        if (down > 0.3) for (const e of [-1, 1]) { // legs on the blanket
          const [bein, licht] = LEUTE[name].look.legs;
          const v = front ? 1 : -0.25;
          form(ctx, limb([[x + e * 0.07 * h, y - 0.03 * h], [x + e * 0.15 * h, y + 0.0 * h * v], [x + e * 0.11 * h, y + 0.1 * h * v * down]], [0.05 * h, 0.045 * h, 0.035 * h]), front ? bein : mixHex(bein, '#1a1440', 0.3), sh(x + 0.24 * h, 0, x, 0, licht, 0.7));
          if (front) form(ctx, (q) => q.ellipse(x + e * 0.115 * h, y + 0.12 * h * down, 0.036 * h, 0.04 * h, 0, 0, 7), LEUTE[name].look.shoe);
        }
      }]);
      });
    const auf = lin(0.72, 0.9, wander);
    if (auf > 0) stand.push([20.1, () => { const [x, y, k] = K.p(2.7, 0, 20.1); picknick(ctx, x, y, k / 100 * auf); }]);
  }
  if (ich) stand.push([ich.z, () => { const [x, y, k] = K.p(ich.x, 0, ich.z); if (y - 1.8 * k < H) { form(ctx, [[x - 0.16 * k, y], [x + 0.16 * k, y], [x - 0.35 * k, y + 0.6 * k], [x - 0.8 * k, y + 0.55 * k]], rgba('#3a1a4a', 0.45)); du(ctx, x, y, 1.75 * k, { t, back: 1, l: 0.25, r: 1, turn: 0.35, nod: 0.5 }); } }]);
  stand.sort((a, b) => b[0] - a[0]).forEach(([, draw]) => draw());
}
const korb = (c) => { form(c, [[-20, 40], [110, 40], [96, 130], [-6, 130]], '#b9783e', sh(120, 0, 20, 0, '#ffe0a0', 0.8)); c.strokeStyle = '#8a5a30'; c.lineWidth = 9; c.beginPath(); c.arc(45, 44, 48, Math.PI, 0); c.stroke(); };
const picknick = (ctx, x, y, k) => scaled(ctx, x, y, k, (c) => {
  form(c, [[-60, -42], [30, -42], [22, 0], [-52, 0]], '#b9783e', sh(40, 0, -30, 0, '#ffe0a0', 0.8));
  form(c, limb([[56, 0], [56, -52]], [13, 9]), '#3f8a6a', sh(72, 0, 50, 0, '#e8ffd0', 0.7));
  form(c, (q) => q.ellipse(104, -12, 34, 20, 0, 0, 7), '#e0a04a', sh(0, -34, 0, -4, '#fff0c0', 0.8));
});

// ── H.25 · a tortoise, big as a hill ──
const HORN = [ // scutes: costal ones below, the ones of the spine above, the last one carries the writing
  [[-430, -180], [-250, -170], [-228, -330], [-318, -430], [-440, -300]],
  [[-330, -442], [-232, -344], [-60, -380], [-90, -520], [-240, -508]],
  [[-238, -170], [-40, -168], [-52, -360], [-218, -330]],
  [[-76, -524], [-46, -380], [130, -384], [170, -500], [40, -534]],
  [[260, -170], [436, -190], [428, -290], [330, -400], [236, -340]],
  [[184, -494], [146, -384], [240, -356], [324, -414], [262, -462]],
  [[-26, -168], [248, -170], [226, -346], [130, -370], [-38, -366]],
];
export const LETZTE = [106, -262];
export function schildkroete(ctx, x, y, k, { t = 0, kopf = 1, hals = 0, licht = 0, schrift = 0, beine = 1, kauen = 0, moos = 1 } = {}) {
  scaled(ctx, x, y, k, (c) => {
    const [haut, hautL, hautD] = ['#7f7a62', '#ffdca0', '#2f2a4c'];
    const breath = 5 * Math.sin(t * 1.2);
    const leg = (px, far, bend) => {
      if (!beine) return;
      form(c, limb([[px, -150], [px + bend, -80], [px + bend * 0.6, -18]], [78, 62, 66]), far ? mixHex(haut, hautD, 0.55) : haut, sh(px + 90, 0, px - 20, 0, hautL, far ? 0.25 : 0.7), sh(0, -190, 0, -70, hautD, 0.8));
      if (!far) for (let i = 0; i < 4; i += 1) form(c, (q) => q.ellipse(px + bend * 0.6 - 48 + i * 34, -4, 14, 12, 0, 0, 7), '#d9c79a', sh(px + 60, 0, px - 40, 0, '#fff3d0', 0.6));
      if (!far) for (let i = 0; i < 9; i += 1) form(c, (q) => q.ellipse(px + bend * 0.7 - 36 + (i % 3) * 34, -92 + Math.floor(i / 3) * 26, 15, 10, 0.1, 0, 7), mixHex(haut, hautD, 0.3), sh(0, -110 + Math.floor(i / 3) * 26, 0, -86 + Math.floor(i / 3) * 26, hautL, 0.5));
    };
    leg(-250, true, 20);
    leg(330, true, -20);
    // neck: a long arm made of folds
    const reach = mix(0.12, 1, hals);
    const head = [mix(600, 800, reach) - 240 * (1 - kopf), mix(-250, -250, reach) - 150 * Math.sin(Math.PI * clamp(hals * 1.05)) + 6 * Math.sin(t * 1.6)];
    const neck = spline([[380, -210], [mix(480, 560, reach), mix(-190, -300, reach)], [mix(545, 720, reach) - 150 * (1 - kopf), mix(-215, -350, reach) - 60 * Math.sin(Math.PI * clamp(hals * 1.05))], head], 16);
    form(c, limb(neck, neck.map((_, i) => mix(96, 54, i / neck.length))), haut, sh(0, -600, 0, -300, hautL, 0.8), sh(0, -90, 0, -250, hautD, 0.8));
    for (let i = 4; i < neck.length - 5; i += 3) { const [nx, ny] = neck[i]; const [mx, my] = neck[i + 1]; const a = Math.atan2(my - ny, mx - nx) + Math.PI / 2; const w = mix(80, 40, i / neck.length); form(c, limb([[nx - Math.cos(a) * w, ny - Math.sin(a) * w], [nx + 12, ny], [nx + Math.cos(a) * w, ny + Math.sin(a) * w]], [1, 5, 1]), rgba(hautD, 0.55)); }
    c.save();
    c.translate(...head);
    c.rotate(mix(0.1, 0.12, reach) - 0.3 * Math.sin(Math.PI * clamp(hals * 1.05)));
    const mund = 10 + 20 * hals * (0.6 + 0.4 * Math.sin(t * 7) * kauen);
    form(c, (q) => blob(q, [[20, 20], [80, 26 + mund * 0.4], [132, 26 + mund], [96, 50 + mund], [10, 62]]), mixHex(haut, hautD, 0.25), sh(0, 90, 0, 30, hautD, 0.6));
    form(c, (q) => blob(q, [[-70, 40], [-60, -46], [10, -78], [92, -60], [150, -20], [156, 16], [128, 28], [60, 30], [10, 50]]), haut, sh(0, -90, 0, 10, hautL, 0.9), sh(170, 0, 90, 0, hautL, 0.5));
    form(c, limb([[52, -26], [68, -36], [86, -28]], [5, 6, 5]), hautD); // a contented eye
    form(c, limb([[54, -6], [70, -2], [84, -8]], [2.4, 3, 2.4]), rgba(hautD, 0.6));
    form(c, (q) => q.ellipse(138, -8, 5, 4, 0, 0, 7), hautD);
    c.restore();
    leg(-330, false, -16);
    leg(400, false, 24);
    // the shell
    c.save();
    c.translate(0, breath * 0.6);
    const shell = [[-520, -120], [-500, -250], [-400, -410], [-230, -526], [20, -566], [250, -500], [410, -370], [500, -230], [520, -120], [300, -92], [-300, -92]];
    form(c, (q) => blob(q, shell), '#3b3040', sh(560, -560, 40, -260, '#d98f4e', 0.7), sh(-560, 0, -120, 0, '#17143a', 0.8));
    HORN.forEach((plate2, i) => {
      const on = clamp(licht - i);
      const mid = plate2.reduce(([a, b], [px, py]) => [a + px / plate2.length, b + py / plate2.length], [0, 0]);
      for (let ring = 0; ring < 5; ring += 1) {
        const f = 0.94 - ring * 0.17;
        const pts = plate2.map(([px, py]) => [mix(mid[0], px, f), mix(mid[1], py, f)]);
        const base = mixHex(['#5a4636', '#75593d', '#5f4a38', '#8a6a45', '#a58256'][ring], ['#c98434', '#f0b04a', '#d8943c', '#ffcf6c', '#fff0b8'][ring], stufe(on * (i === 6 ? 1 : 1 - 0.35 * clamp(licht - i - 1.4))));
        form(c, (q) => blob(q, pts, { k: 0.18 }), i === 6 && ring > 2 ? null : base, ring === 0 && sh(mid[0] + 150, mid[1] - 130, mid[0] - 60, mid[1] + 30, '#ffd592', 0.55), ring === 0 && sh(mid[0] - 150, mid[1] + 120, mid[0] + 20, mid[1], '#241a3c', 0.6));
      }
      if (on > 0) halo(c, mid[0], mid[1], 210, '#ffd070', 0.5 * on * (i === 6 ? 1 : 1 - clamp(licht - i - 1)));
    });
    const rim = spline([[-524, -150], [-300, -138], [0, -132], [300, -138], [524, -152]], 30);
    for (let i = 0; i < 11; i += 1) { const a = -510 + i * 93; form(c, (q) => blob(q, [[a + 3, -150], [a + 90, -150], [a + 96, -92 + 8 * Math.sin(i)], [a - 2, -92 + 8 * Math.sin(i)]], { k: 0.2 }), '#6d523c', sh(a + 110, -170, a + 10, -110, '#ffcf8a', 0.3 + i * 0.05), sh(0, -80, 0, -130, '#1c1638', 0.6)); }
    if (moos) for (const [mx, my, mr] of [[-300, -486, 46], [-232, -524, 34], [-370, -430, 28], [60, -566, 30]]) { form(c, (q) => blob(q, [[mx - mr, my + 8], [mx - mr * 0.4, my - mr * 0.5], [mx + mr * 0.6, my - mr * 0.45], [mx + mr, my + 10]]), '#5f7a45', sh(0, my - mr * 0.6, 0, my + 8, '#ffe59a', 0.8)); }
    if (schrift > 0) {
      type(c, 'PROBABLY', LETZTE[0], LETZTE[1] - 42, { size: 38, font: 'sans', weight: 700, sp: 2, align: 'center', color: '#4a2418', a: schrift });
      type(c, '190+', LETZTE[0], LETZTE[1] + 60, { size: 122, align: 'center', color: '#4a2418', a: schrift });
    }
    void rim;
    c.restore();
  });
}
/** The island in the evening. u: how far sea and land have come up · himmel, meer, land: which parts of it */
export function insel(ctx, t, { u = 1, himmel = true, meer: see = true, land: boden = true } = {}) {
  const hz = 560;
  if (himmel) abendHimmel(ctx, hz);
  const low = (1 - u) * 620;
  if (see) form(ctx, box(-60, hz, W + 120, H), '#3a4a9a', sh(0, hz - 4, 0, hz + 150, '#ffb27a', 0.85), sh(0, H, 0, hz + 170, '#101a56', 0.8));
  const r = prng(12);
  for (let i = 0; i < 46; i += 1) { const v = r() ** 1.6; const [x, y] = [1350 + (r() - 0.5) * (260 + 900 * v), hz + 6 + v * 230]; const w = (16 + 90 * v) * (0.7 + 0.3 * Math.sin(t * 2.2 + i)); if (see) form(ctx, (q) => q.ellipse(x, y, w, 1.4 + 3 * v, 0, 0, 7), rgba('#ffeab4', 0.75)); }
  if (!boden) return;
  const ufer = (dy) => (q) => blob(q, [[-400, 1010], [-240, 880], [-60, 800], [200, 742], [620, 770], [1100, 806], [1560, 792], [1760, 826], [1980, 900], [2180, 1000], [2250, 1090], [2050, 1190], [1400, 1236], [600, 1240], [-160, 1190], [-390, 1100]].map(([x, y]) => [x, y + low + dy]));
  form(ctx, ufer(22), '#e2b98a', sh(0, 1230 + low, 0, 1000 + low, '#7a4a5a', 0.6));
  form(ctx, ufer(0), '#55703f', sh(0, 730 + low, 0, 900 + low, '#ffd98a', 0.8), sh(0, 1100 + low, 0, 900 + low, '#1c2148', 0.85));
  for (let i = 0; i < 60; i += 1) { const [x, y] = [r() * W, 850 + r() * 220 + low]; form(ctx, [[x - 7, y], [x - 2 + 4 * Math.sin(t * 1.6 + i), y - 26 - r() * 20], [x + 2, y - 4], [x + 9 + 4 * Math.sin(t * 1.6 + i), y - 20], [x + 8, y]], i % 3 ? '#6f8a4a' : '#3a5044'); }
}
/** The same sea, turned to honey: from x = von it has run `weit` px to both sides, its surface stands at height oben */
export const goldmeer = (ctx, t, { von, weit, oben }) => {
  if (weit <= 0) return;
  const rand = (seite) => Array.from({ length: 11 }, (_, n) => [von + seite * (weit + Math.min(1, weit / 420) * (70 * Math.sin(n * 0.9 + 1) + 22 * Math.sin(n * 2.6 + t * 5) + n * 16)), oben - 1 + n * 52]);
  const [links, rechts] = [rand(-1), rand(1)];
  form(ctx, [...links, ...rechts.toReversed()], '#ef9f26', sh(0, oben - 6, 0, oben + 130, '#ffe98f', 0.95), sh(0, oben + 520, 0, oben + 170, '#a83e22', 0.6));
  if (von - weit > -100) form(ctx, limb(spline(links, 5), spline(links, 5).map(() => 6 * Math.min(1, weit / 200))), '#ffe98f'); // the front of the wave
  const r = prng(12);
  for (let i = 0; i < 46; i += 1) { const v = r() ** 1.6; const [x, y] = [1350 + (r() - 0.5) * (260 + 900 * v), oben + 6 + v * 230]; const w = (16 + 90 * v) * (0.7 + 0.3 * Math.sin(t * 2.2 + i)); if (Math.abs(x - von) < weit - w) form(ctx, (q) => q.ellipse(x, y, w, 1.4 + 3 * v, 0, 0, 7), rgba('#fffbe0', 0.85)); }
};
/** A banana, w px long, u 0..1 = peeled */
export const BANANE = [[-1, -0.1], [-0.55, 0.3], [0.1, 0.42], [0.7, 0.2], [1, -0.28], [0.86, -0.36], [0.5, -0.06], [0.05, 0.06], [-0.5, -0.06], [-0.88, -0.3]];
export const banane = (ctx, x, y, s, rot = 0) => scaled(ctx, x, y, s / 100, (c) => {
  form(c, (q) => blob(q, BANANE.map(([a, b]) => [a * 100, b * 100])), '#f2b632', sh(0, -40, 0, 20, '#fff0a8', 0.9), sh(0, 60, 0, 20, '#a85a24', 0.6));
  form(c, [[96, -30], [112, -52], [104, -56], [84, -34]], '#6d4a24');
}, rot);
/** A little house with a lamp on, to see how big the beast is */
export const haeuschen = (ctx, x, y, s) => scaled(ctx, x, y, s / 100, (c) => {
  form(c, [[-46, 0], [46, 0], [46, -46], [0, -84], [-46, -46]], '#cfc0dc', sh(60, 0, -10, 0, '#ffe6b0', 0.9));
  form(c, [[-54, -42], [0, -92], [54, -42], [46, -38], [0, -78], [-46, -38]], '#8a4a4e', sh(60, 0, 0, 0, '#ffb98a', 0.7));
  form(c, box(-12, -34, 24, 34), '#4a2a4a');
  form(c, box(18, -36, 16, 16), '#ffe08e');
});

// ── H.26 to H.28 · ten glasses ──
export const GLAS = { x: (i) => 177 + i * 174, w: 148, eng: 19, boden: 26, oben: 196, unten: 792, saft: 318, voll: 6 }; // the juice of nine stops at 318, one fills up
/** Half the width of a glass at height y: it gets narrower towards its foot */
export const glasHalb = (y) => GLAS.w / 2 - GLAS.eng * clamp((y - GLAS.oben) / (GLAS.unten - GLAS.oben));
const TEXT = [' C', 'OM', 'PL', 'ET', 'E ', 'HA', 'PP', 'IN', 'ES', 'S '];
const wandGold = () => memo('hook juice wall', () => plate(W + 200, H + 200, (x, y) => clamp(0.12 + 0.7 * Math.exp(-(((y - 560) / 420) ** 2) - (((x - 1160) / 1100) ** 2))), [[0, '#140f3e'], [0.35, '#35286e'], [0.65, '#8a4a7c'], [0.88, '#d9825e'], [1, '#ffbe74']], { grain: 0.28, seed: 91 }));
/** The wall behind the shelf, it is farther away than the glasses */
export const wandHinten = (ctx) => ctx.drawImage(wandGold(), -100, -100);
export const saftSpiegel = (stand, i) => mix(GLAS.unten - GLAS.boden, i === GLAS.voll ? GLAS.oben + 6 : GLAS.saft, stand);
/** The space inside glass i between two heights, as a path */
export const imGlas = (i, y0, y1, dx = 7) => (q) => { const x = GLAS.x(i); const [a, b] = [glasHalb(y0) - dx, glasHalb(y1) - dx]; const r = Math.max(0, Math.min(16, (y1 - y0) / 2)); q.moveTo(x - a, y0); q.lineTo(x - b, y1 - r); q.quadraticCurveTo(x - b, y1, x - b + r, y1); q.lineTo(x + b - r, y1); q.quadraticCurveTo(x + b, y1, x + b, y1 - r); q.lineTo(x + a, y0); q.closePath(); };
/** Juice in glass i up to height y */
export const saft = (ctx, i, y, t, wave = 0) => {
  const { unten, boden } = GLAS;
  const [x, h] = [GLAS.x(i), glasHalb(y) - 7];
  ctx.save();
  ctx.beginPath();
  imGlas(i, GLAS.oben - 8, unten - boden + 8)(ctx);
  ctx.clip();
  form(ctx, [[x - h - 9, y + wave], [x + h + 9, y - wave], [x + h + 9, unten + 20], [x - h - 9, unten + 20]], '#ef9f26', sh(x - h - 6, 0, x - h * 0.1, 0, '#ffe98f', 0.95), sh(x + h + 10, 0, x + h * 0.2, 0, '#b0501c', 0.8), sh(0, unten + 40, 0, unten - 260, '#a83e22', 0.5));
  form(ctx, (q) => q.ellipse(x, y, h + 1, 9, 0, 0, 7), '#ffe28a');
  const r = prng(i + 50);
  for (let n = 0; n < 7; n += 1) { const by = unten - 30 - ((t * (30 + 40 * r()) + r() * 500) % 470); const bx = x + (r() - 0.5) * (GLAS.w - 56); if (by > y + 12) form(ctx, circlePts(bx, by, 2.5 + r() * 3.5, 14), rgba('#fff4b8', 0.75)); }
  ctx.restore();
};
/** stand(i) 0..1 = how high the juice is · dreh(i) 0..1 = the glass has turned its back to us · leer 0..1 = the empty rest lights up and joins into one strip, `streifen` paints into it */
export function glaeser(ctx, t, { stand = () => 1, dreh = () => 0, leer = 0, streifen = null, schild = 0, wand = true } = {}) {
  const { x: X, w, oben, unten, boden, voll } = GLAS;
  if (wand) wandHinten(ctx);
  form(ctx, box(-460, unten, W + 920, 92), '#5a2f3e', sh(0, unten - 6, 0, unten + 40, '#ffc98a', 0.8), sh(0, unten + 110, 0, unten + 40, '#1c1038', 0.8)); // the shelf
  form(ctx, box(-460, unten + 92, W + 920, 700), '#1a1244', sh(0, unten + 90, 0, unten + 190, '#0a0826', 0.9));
  if (schild > 0) type(ctx, 'FEWER THAN 1 IN 10', X(voll), oben - 54, { size: 62, align: 'center', color: '#fff0c8', sp: 1, a: schild });
  if (leer > 0 && streifen) { // the light joins behind the glasses
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i < 10; i += 1) { if (i === voll) continue; const grow = s2(clamp(leer * 2 - 0.9)); const k = clamp(leer * 2.4 - Math.abs(i - 3) * 0.14); if (k <= 0) continue; const [a, b] = [X(i) - (w / 2 - 7) * k - grow * (i ? 24 : 160), X(i) + (w / 2 - 7) * k + grow * (i < 9 ? 24 : 160)]; ctx.rect(a, oben + 8, b - a, GLAS.saft - oben - 8); }
    ctx.clip();
    streifen(ctx);
    ctx.restore();
  }
  for (let i = 0; i < 10; i += 1) {
    const x = X(i);
    const u = stand(i);
    const y = saftSpiegel(u, i);
    const [ho, hu] = [w / 2, glasHalb(unten)];
    form(ctx, [[x - hu + 6, unten - 2], [x + hu - 4, unten - 2], [x + hu + 74, unten + 44], [x - hu + 60, unten + 44]], rgba('#1a0f30', 0.5)); // the light comes from the left, like everywhere in this film
    if (leer < 0.35) form(ctx, imGlas(i, oben, unten - boden), rgba('#c9d6ff', 0.15 * (1 - lin(0, 0.35, leer))), sh(x - ho, 0, x - ho * 0.4, 0, '#ffffff', 0.35 * (1 - lin(0, 0.35, leer))));
    if (u > 0) saft(ctx, i, y, t, (1 - u) * 7 * Math.sin(t * 9 + i) * (u > 0.02 ? 1 : 0));
    // the glass: a thick foot that collects the light, two walls, a rim
    form(ctx, (q) => { const b = glasHalb(unten - boden) - 2; q.moveTo(x - b, unten - boden + 4); q.lineTo(x - hu + 3, unten - 14); q.quadraticCurveTo(x - hu + 5, unten - 1, x - hu + 18, unten - 1); q.lineTo(x + hu - 18, unten - 1); q.quadraticCurveTo(x + hu - 5, unten - 1, x + hu - 3, unten - 14); q.lineTo(x + b, unten - boden + 4); q.quadraticCurveTo(x, unten - boden + 14, x - b, unten - boden + 4); q.closePath(); }, '#8f8fd0', sh(x - hu, 0, x + hu * 0.2, 0, '#ffffff', 0.85), sh(x + hu, 0, x + hu * 0.3, 0, '#4a3f86', 0.7), orb(x + 8, unten - 14, 34, '#ffd98a', 0.75));
    const wandung = (seite, dick, col) => form(ctx, [[x + seite * (ho - dick), oben], [x + seite * ho, oben], [x + seite * hu, unten - 16], [x + seite * (hu - dick), unten - 16]], col, sh(0, oben - 40, 0, oben + 220, '#ffffff', 0.7));
    wandung(-1, 6, rgba('#e9f0ff', 0.85));
    wandung(1, 5, rgba('#b9bdf0', 0.8));
    ctx.save();
    ctx.strokeStyle = rgba('#f4f7ff', 0.9);
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.ellipse(x, oben, ho - 2, 9, 0, 0, 7);
    ctx.stroke();
    ctx.restore();
    if (i === voll && u > 0.97) { halo(ctx, x, oben, 180, '#ffe28a', 0.6 * lin(0.97, 1, u)); form(ctx, (q) => q.ellipse(x, oben + 1, ho - 4, 12, 0, 0, 7), '#ffe98f', sh(0, oben - 14, 0, oben + 6, '#ffffff', 0.7)); }
    // the label turns with the glass
    const d = dreh(i);
    const turn = d * Math.PI;
    for (const back of [0, 1]) {
      const a = turn - back * Math.PI;
      const c = Math.cos(a);
      if (c <= 0.02) continue;
      const cx = x + Math.sin(a) * 58;
      const [h0, h1] = [58, 53].map((h) => h * c);
      form(ctx, [[cx - h0, 446], [cx + h0, 446], [cx + h1, 642], [cx - h1, 642]], '#fff3dc', sh(x - 60, 0, x + 20, 0, '#ffffff', 0.7), sh(x + 74, 0, x + 14, 0, '#c99a86', 0.7));
      ctx.save();
      ctx.translate(cx, 0);
      ctx.scale(c, 1);
      if (!back) [...TEXT[i]].forEach((char, n) => { if (char !== ' ') type(ctx, char, (n ? 27 : -27), 578, { size: 104, align: 'center', color: '#3a2468' }); });
      else {
        type(ctx, 'WHY', 0, 500, { size: 46, align: 'center', color: '#3a2468' });
        for (const ly of [540, 574, 608]) for (let n = 0; n < 9; n += 1) form(ctx, box(-42 + n * 10, ly, 5, 2.4), '#a98fae');
      }
      ctx.restore();
    }
    form(ctx, [[x - ho + 18, oben + 26], [x - ho + 27, oben + 26], [x - hu + 27, unten - 74], [x - hu + 20, unten - 74]], rgba('#ffffff', 0.6)); // the reflex runs over glass and paper
  }
}
/** A morning sky with small clouds, the thing that has room in the gap */
export const morgenStreifen = () => art('hook strip sky', W, 520, (c) => {
  c.drawImage(plate(W, 520, (x, y) => clamp(0.25 + 0.75 * (y / 420) + 0.2 * Math.exp(-(((x - 1000) / 500) ** 2))), [[0, '#6fa3ea'], [0.4, '#a9d3ff'], [0.75, '#fff0cf'], [1, '#ffffff']], { grain: 0.2, seed: 95 }), 0, 0);
  const r = prng(4);
  for (let i = 0; i < 9; i += 1) { const [x, y, w] = [r() * W, 40 + r() * 120, 90 + r() * 150]; form(c, (q) => { for (let n = 0; n < 5; n += 1) { const rr = w * (0.1 + 0.08 * Math.sin((n + 0.5) / 5 * Math.PI)); q.moveTo(x + n * w * 0.2 + rr, y - rr); q.ellipse(x + n * w * 0.2, y - rr, rr * 1.5, rr, 0, 0, 7); } }, '#ffffff', sh(0, y + 4, 0, y - w * 0.12, '#bcd0f6', 0.7)); }
});

// ── H.29 · the pearl on the mat ──
export const TOR = { l: 452, r: 1468, schwelle: 868 };
const TUER = () => art('hook open door', 2400, 1500, (c) => { // (0,0) of the film lies at (240, 200)
  c.translate(240, 200);
  const { l, r, schwelle } = TOR;
  const wall = (x, w) => form(c, box(x, -200, w, 1500), '#1c1546', sh(x < 900 ? l + 40 : r - 40, 0, x < 900 ? l - 420 : r + 420, 0, '#7a6cc0', 0.5), sh(0, 1100, 0, 500, '#0a0826', 0.6));
  wall(-240, l - 60 + 240);
  wall(r + 60, 2160 - r);
  form(c, box(-240, 730, l - 70 + 240, 30), '#2a2058', sh(l, 0, l - 300, 0, '#8f9ae0', 0.6));
  form(c, box(r + 60, 730, 700, 30), '#2a2058', sh(r, 0, r + 300, 0, '#8f9ae0', 0.6));
  pfosten(c, l - 34, -200, schwelle, 76, { tone: 'nacht', side: 0, l: 0.3, r: 1 });
  form(c, box(l + 4, -200, 16, schwelle + 200), '#d9e8ff');
  for (const [i, y] of [[2, 640], [3, 560], [4, 492], [5, 434]]) strich(c, l - 64, y, 50, { thick: 4, seed: i });
  pfosten(c, r + 34, -200, schwelle, 76, { tone: 'nacht', side: 0, l: 1 });
  // the door stands open to the inside, we see its edge and its narrow face
  form(c, [[r + 72, -200], [r + 250, -260], [r + 250, 1090], [r + 72, schwelle]], '#1f4a40', sh(r + 60, 0, r + 210, 0, '#9fd0c0', 0.7), sh(r + 270, 0, r + 150, 0, '#081c26', 0.7));
  form(c, circlePts(r + 222, 560, 17), '#b9823a', orb(r + 214, 552, 16, '#fff0c0', 0.9));
  // floor inside
  form(c, [[l - 72, schwelle], [r + 72, schwelle], [2400, 1300], [-480, 1300]], '#2a1c44', sh(0, schwelle - 6, 0, schwelle + 200, '#b9d0ff', 0.85));
  for (let i = -9; i < 10; i += 1) form(c, [[960 + i * 118, schwelle], [963 + i * 118, schwelle], [963 + i * 222, 1300], [957 + i * 222, 1300]], '#140e30');
  form(c, [[-240, schwelle], [l - 72, schwelle], [-480, 1300], [-900, 1300]], '#17103a');
  form(c, [[r + 72, schwelle], [2160, schwelle], [2900, 1300], [2400, 1300]], '#17103a');
  form(c, box(l - 72, schwelle - 12, r - l + 144, 22), HOLZ[0], sh(0, schwelle - 14, 0, schwelle + 4, '#fff6dc', 0.9), sh(0, schwelle + 16, 0, schwelle, '#4a2a3a', 0.8));
});
/** Everything around the pearl. k = how far the camera has gone through the door: 1 = we stand in the hall, larger = the frame leaves the picture */
export const tuerrahmen = (ctx, k = 1) => ctx.drawImage(TUER(), 960 + (-240 - 960) * k, 470 + (-200 - 470) * k, 2400 * k, 1500 * k);
/** What the pearl on the mat shows: your street without a fault, and you in it, looking at yourself. arm 0..1 = the one in there holds out his hand. a = strength */
export const spiegelbild = (t, { arm = 0, a = 1 } = {}) => (c, x, y, r) => {
  if (a <= 0) return;
  c.save();
  c.globalAlpha *= a;
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  c.clip();
  const pic = strassenBild('perle', { wellen: [1, 1, 1], leute: false, steht: 5 });
  const R = r * 1.02;
  const n = 46;
  for (let i = 0; i < n; i += 1) { // bent like a mirror ball: the edge is squeezed
    const [u0, u1] = [-1 + (2 * i) / n, -1 + (2 * (i + 1)) / n];
    const g = (u) => 0.5 + 0.5 * (Math.asin(clamp(u, -1, 1)) / (Math.PI / 2)) * 0.94;
    c.drawImage(pic, 0, g(u0) * H, W, (g(u1) - g(u0)) * H, x - R * 1.32, y + u0 * R, R * 2.64, ((u1 - u0) * R) + 0.8);
  }
  const [px, py, h] = [x + r * 0.16, y + r * 0.8, r * 0.92];
  c.save();
  c.globalAlpha *= 0.4;
  form(c, (q) => q.ellipse(px, py, h * 0.24, h * 0.035, 0, 0, 7), '#2a2560');
  c.restore();
  personF(c, px, py, h, { t, ...WHO.you, arms: 'none', l: 0.8, r: 0.6, turn: -0.35, nod: 0.1 });
  // his arm comes towards us
  scaled(c, px, py, h / 1000, (k) => {
    const [coat, lit, dark] = WHO.you.look.coat;
    form(k, limb([[122, -760], [150, -600], [138, -470]], [48, 42, 30]), coat, sh(190, 0, 130, 0, lit, 0.7));
    handShape(k, WHO.you.look, 138, -448, 0.1, 1, 1.05);
    const hand2 = [mix(-138, -290, arm), mix(-448, -640, arm)];
    form(k, limb([[-122, -760], [mix(-150, -230, arm), mix(-600, -650, arm)], hand2], [48, mix(42, 52, arm), mix(30, 46, arm)]), coat, sh(-330, 0, -160, 0, lit, 0.9), sh(0, -520, 0, -640, dark, 0.5 * arm));
    handShape(k, WHO.you.look, hand2[0] - 14 * arm, hand2[1] + mix(22, -6, arm), mix(-0.1, 1.2, arm), -1, mix(1.05, 1.8, arm));
  });
  c.restore();
};
export const sterneTor = () => art('hook stars door', W, H, (c) => { const r = prng(23); for (let i = 0; i < 90; i += 1) { const [x, y, q] = [440 + r() * 1040, r() * 780, 0.9 + r() ** 4 * 2.6]; form(c, circlePts(x, y, q, 12), rgba('#dfe8ff', 0.35 + 0.5 * r())); } });
/** A thick band of ears, the roof of wheat seen edge on */
export const aehrenband = () => art('hook band of ears', W + 120, 420, (c) => {
  const r = prng(64);
  form(c, box(0, 150, W + 120, 120), '#5a3318');
  for (let row = 0; row < 3; row += 1) for (let i = 0; i < 24; i += 1) {
    const x = i * 88 + r() * 40 - 40;
    const up = (i + row) % 2 ? 1 : -1;
    aehre(c, [[x - 150, 210 + (r() - 0.5) * 60], [x, 210 + (r() - 0.5) * 40], [x + 120 + r() * 60, 210 + up * (60 + r() * 100)]], 24 + row * 5, { korn: 8 });
  }
});
export const makroHintenBild = (ctx, x) => ctx.drawImage(makroHinten(), -100 + (x - MAKRO.x) * 0.3, -100, W + 200, H + 200);
/** The same outline, started at the point that lies best for a morph */
export const naechster = (pts, ziel) => {
  let best = [Infinity, ziel];
  for (const list of [ziel, ziel.toReversed()]) for (let k = 0; k < list.length; k += 5) { const turned = [...list.slice(k), ...list.slice(0, k)]; const sum = pts.reduce((a, [x, y], i) => a + (x - turned[i][0]) ** 2 + (y - turned[i][1]) ** 2, 0); if (sum < best[0]) best = [sum, turned]; }
  return best[1];
};
/** The print of the sheet with the cross, 40 px to a metre: the same boxes, lines and heading as in the land */
const bogenBild = () => art('hook sheet close', BLATT.w * 40, BLATT.h * 40, (c) => {
  const flach = { p: (X, _, Z) => [(X + BLATT.w / 2) * 40, (BLATT.h / 2 - Z) * 40, 40] };
  const feld = (X, Z, w, h, col) => { const [x, y] = flach.p(X, 0, Z); form(c, box(x, y, w * 40, h * 40), col); };
  for (const [n, zz] of [-13.8, -8.3, -2.8, 2.7, 8.2].entries()) for (const [x1, x2] of [[-10.6, -4.6 + ((n * 3 + 300) % 4)], [1.2, 6 + ((n + 300) % 5)]]) feld(x1, zz + 0.42, x2 - x1, 0.42, '#a7a3c4');
  for (const [X, Z] of KASTEN) { feld(X - 1.45, Z + 1.45, 2.9, 2.9, '#4a5296'); feld(X - 1.28, Z + 1.28, 2.56, 2.56, '#fffaf0'); }
  kreuzchen(c, flach, ...KREUZ, 1);
  c.save(); c.beginPath(); c.rect(0, 0, 9999, 9999); liegt(c, flach, FRAGEN[0], 0, 10.4, 23, '#3d3a78'); c.restore();
});
/** The sheet with the cross takes off: e 0 = it lies in the land as K sees it, 1 = it stands upright before us as the rectangle [middle x, middle y, w, h] */
export function bogenFliegt(ctx, K, e, [vx, vy, vw, vh]) {
  const pic = bogenBild();
  const g0 = vw / (K.xy(13, 0, 0)[0] - K.xy(-13, 0, 0)[0]);
  const g = (g0 ** e - 1) / (g0 - 1); // it comes nearer at a steady pace
  const N = 90;
  const rows = Array.from({ length: N + 1 }, (_, n) => { const v = n / N; const Z = BLATT.h * (0.5 - v); const [l, y] = K.xy(-BLATT.w / 2, 0, Z); return [mix(l, vx - vw / 2, g), mix(K.xy(BLATT.w / 2, 0, Z)[0], vx + vw / 2, g), mix(y, vy - vh / 2 + vh * v, g)]; });
  const rand = (dx, dy) => [...rows.map(([l, , y]) => [l + dx, y + dy]), ...rows.toReversed().map(([, r, y]) => [r + dx, y + dy])];
  form(ctx, rand(10 + 50 * e, 14 + 90 * e), rgba('#060a2c', 0.55));
  form(ctx, rand(0, 0), PAPIER[0], sh(rows[N][0], rows[N][2], rows[0][1], rows[0][2], '#fffaf0', 0.5));
  for (let n = 0; n < N; n += 1) {
    const [[l0, r0, y0], [l1, r1, y1]] = [rows[n], rows[n + 1]];
    if (y1 < -4 || y0 > H + 4) continue;
    ctx.drawImage(pic, 0, (n / N) * pic.height, pic.width, pic.height / N, (l0 + l1) / 2, y0, (r0 + r1 - l0 - l1) / 2, y1 - y0 + 0.8);
  }
}
/** Between a sheet of paper and a pill */
export const blattPille = (ctx, x, y, w, h, { rund, druck, v }) => {
  if (v > 0.6) halo(ctx, x, y, w * 0.95, '#fff3cf', 0.55 * lin(0.6, 1, v), { flat: 0.8 });
  const r = (Math.min(w, h) / 2) * rund;
  form(ctx, (q) => q.roundRect(x - w / 2 + Math.min(40, w * 0.0493), y - h / 2 + Math.min(70, h * 0.2167), w, h, r), rgba('#3a1a30', 0.5));
  form(ctx, (q) => q.roundRect(x - w / 2, y - h / 2, w, h, r), mixHex(PAPIER[0], '#fff4e2', v), v < 1 && sh(x - w / 2, y + h / 2, x + w / 2, y - h / 2, '#fffaf0', 0.5 * (1 - v)), (c) => {
    if (druck > 0) { c.save(); c.globalAlpha *= druck; c.drawImage(bogenBild(), x - w / 2, y - h / 2, w, h); c.restore(); }
    if (v > 0) { const e = s2(v); c.fillStyle = '#f0a93c'; c.fillRect(mix(x + w / 2, x, e), y - h, w, h * 2); }
  }, v > 0.3 && sh(0, y - h * 0.55, 0, y - h * 0.05, '#ffffff', 0.85 * lin(0.3, 1, v)), v > 0.3 && sh(0, y + h * 0.6, 0, y, '#a8606a', 0.7 * lin(0.3, 1, v)), v > 0.6 && ((c) => { c.fillStyle = rgba('#8a4a40', 0.5 * lin(0.6, 1, v)); c.fillRect(x - w * 0.006, y - h, w * 0.012, h * 2); }));
  if (v > 0.5) form(ctx, (q) => q.roundRect(x - w * 0.36, y - h * 0.34, w * 0.6, h * 0.1, h * 0.05), rgba('#ffffff', 0.9 * lin(0.5, 1, v)));
};

// ── H.29 · the hand of the machine ──
/** Its bones are the ones of the bausatz hands, so it has four fingers and a thumb that bend where a hand bends. A left hand, palm up, fingers to the left, its thumb towards us */
const GREIFT = { thumb: [44, 40, -20, 34, 30], index: [6, 34, 40, 30], middle: [1, 38, 42, 32], ring: [-3, 42, 42, 32], little: [-8, 46, 40, 30], cup: 0.6, lean: 1, wrist: [0, 0] };
const REICHT = { thumb: [54, 44, -24, 20, 12], index: [10, 10, 18, 16], middle: [3, 11, 20, 18], ring: [-5, 14, 21, 18], little: [-14, 18, 22, 18], cup: 0.4, lean: 1, wrist: [0, 0] };
const KUGEL = { r: 232, at: [8, -86, 62 + 232] }; // the pearl, in units of the hand: it touches the middle of the palm
const STAHL = { base: '#22388a', lit: '#6f9cf0', rand: '#e2f5ff', dark: '#080c33', kern: '#050822' };
/**
 * x, y = middle of the palm, size = wrist to tip of the middle finger in px. auf 0..1: closed round the pearl → open, it offers · arm: where its forearm comes from, [x, y] in the picture, it goes dark there
 * licht 0..1: light of the joints · kugel(ctx, x, y, r): draws the pearl between the parts behind it and those before it · weg 0..1: the hand sinks away and leaves the pearl where it is · nurOrt: draws nothing. Returns the pearl's place { x, y, r }
 */
export function maschinenhand(ctx, x, y, size, { auf = 1, yaw = 47, pitch = 0, roll = -88, arm = null, licht = 1, kugel = null, schein = 1, weg = 0, nurOrt = false } = {}) {
  const k = size / 1000;
  const seen = seeHand(mixPose(GREIFT, REICHT, auf), { side: 'left', yaw, pitch, roll, lens: 4.2, elbow: arm && [(arm[0] - x) / k, (arm[1] - y) / k] });
  const { ball, bones } = seen;
  const [px, py, pz, pr] = ball(KUGEL.at, KUGEL.r);
  const ort = { x: x + px * k, y: y + py * k, r: pr * k };
  if (nurOrt) return ort;
  // the shadow of the pearl on the palm, as a round thing lying in the palm
  const [m, e1, e2] = [[0, 0], [1, 0], [0, 1]].map(([a, b]) => ball([KUGEL.at[0] + 62 + a * 190, KUGEL.at[1] + 26 + b * 200, 66]));
  const schatten = (c) => { c.save(); c.transform((e1[0] - m[0]) / 450, (e1[1] - m[1]) / 450, (e2[0] - m[0]) / 450, (e2[1] - m[1]) / 450, m[0], m[1]); orb(0, 0, 504, '#03061f', 0.95, 0.75)(c); c.restore(); };
  /** A shell: dark away from the pearl, blue in the middle, a cold edge where the pearl looks at it */
  const schale = (c, path, mx, my, r, { fern = false, kante = 1 } = {}) => {
    const [dx, dy] = [px - mx, py - pr * 0.35 - my];
    const far = Math.hypot(dx, dy) || 1;
    const [nx, ny] = [dx / far, dy / far];
    const near = clamp(1.35 - far / (pr * 3.4)) * schein;
    form(c, path, STAHL.base,
      sh(mx - nx * r * 1.05, my - ny * r * 1.05, mx + nx * r * 0.35, my + ny * r * 0.35, STAHL.dark, fern && r === 150 ? 0.72 : 0.92),
      sh(mx + nx * r * 1.08, my + ny * r * 1.08, mx - nx * r * 0.15, my - ny * r * 0.15, STAHL.lit, stufe(0.35 + 0.6 * near)),
      sh(mx + nx * r * 1.04, my + ny * r * 1.04, mx + nx * r * 0.62, my + ny * r * 0.62, STAHL.rand, stufe(0.9 * near * kante)),
      sh(0, my + r * 1.1, 0, my + r * 0.62, '#4c5fd0', 0.4), fern && schatten);
  };
  /** The light in a joint: a cyan band round the bone, of which we see the half that looks at us */
  const band = (c, [bx, by, , r], [wx, wy, wz], breit = 1) => {
    const bauch = 0.15 * Math.tanh(6 * wz) + 0.42 * wz; // passes through a straight line when the bone turns from towards us to away from us
    const flach = Math.abs(bauch);
    halo(c, bx, by, r * 1.9, P.c2, 0.3 * licht, { grain: 0 });
    c.save();
    c.translate(bx, by);
    c.rotate(Math.atan2(wy, wx) + (bauch > 0 ? Math.PI : 0));
    for (const [colour, w] of [[mixHex('#0a2a58', P.c2, stufe(licht)), 0.27], [mixHex('#123a66', P.c1, stufe(licht)), 0.17], [mixHex('#1c4a78', P.c0, stufe(licht)), 0.06]]) {
      c.strokeStyle = colour;
      c.lineWidth = r * w * breit;
      c.beginPath();
      c.ellipse(0, 0, r * flach, r * 0.86, 0, -Math.PI / 2, Math.PI / 2);
      c.stroke();
    }
    c.restore();
  };
  const between2 = (a, b, u) => a.map((v, i) => mix(v, b[i], u));
  const knochen = (c, p, fern) => {
    const lang = Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]);
    const luft = p.name === 'thumb' && p.i === 0 ? 0 : clamp((0.62 * p.a[3]) / (lang + 1), 0, 0.34);
    form(c, wrap([...p.a.slice(0, 3), p.a[3] * 0.8], [...p.b.slice(0, 3), p.b[3] * 0.8]), STAHL.kern);
    if (luft) band(c, between2(p.a, p.b, luft * 0.1), p.way);
    const [von, bis] = [between2(p.a, p.b, luft ? luft + 0.3 * p.a[3] / (lang + 1) : 0), p.i === 2 ? p.b : between2(p.a, p.b, 1 - 0.55 * p.b[3] / (lang + 1))];
    const mitte = between2(von, bis, 0.5);
    schale(c, wrap(von, bis), mitte[0], mitte[1], mitte[3] * 1.02, { fern });
  };
  const handteller = (c) => {
    const F = ['index', 'middle', 'ring', 'little'];
    // the forearm first, the palm lies over it
    const w = bones.wrist;
    const lang = arm ? bones.reach : 1500;
    const am = (d, r) => ball(w.map((v, i) => v + bones.arm[i] * d), r);
    const [a0, a1, a2] = [am(196, 108), am(lang * 0.6, 146), am(lang, 168)];
    form(c, wrap(ball([0, 235, 6], 88), am(210, 92)), STAHL.kern);
    band(c, am(58, 96), [...seen.facing(bones.arm).slice(0, 2), -0.4], 0.9);
    const r = a1[3];
    const way = Math.hypot(a2[0] - a0[0], a2[1] - a0[1]) || 1;
    const [ux, uy] = [(a2[0] - a0[0]) / way, (a2[1] - a0[1]) / way];
    const [ox, oy] = uy * uy > 0.999 ? [1, 0] : [uy, -ux].map((v) => v * (-ux < 0 ? 1 : -1)); // the upper side of the arm
    form(c, wrap(a0, a2), '#04061c', sh(a0[0] + ux * way * 0.35, a0[1] + uy * way * 0.35, a0[0] + ux * way * 0.9, a0[1] + uy * way * 0.9, STAHL.base, 1),
      sh(a1[0] - ox * r, a1[1] - oy * r, a1[0] + ox * r * 0.3, a1[1] + oy * r * 0.3, STAHL.dark, 0.92),
      sh(a1[0] + ox * r * 1.1, a1[1] + oy * r * 1.1, a1[0] + ox * r * 0.1, a1[1] + oy * r * 0.1, STAHL.lit, 0.7),
      sh(a0[0] - ux * a0[3], a0[1] - uy * a0[3], a0[0] - ux * a0[3] * 0.4, a0[1] - uy * a0[3] * 0.4, STAHL.rand, stufe(0.7 * schein)),
      sh(a2[0] - ux * r * 0.1, a2[1] - uy * r * 0.1, a0[0] + ux * r * 0.55, a0[1] + uy * r * 0.55, '#04061c', 1, 1.6));
    orb(a2[0] + ux * r * 0.15, a2[1] + uy * r * 0.15, r * 1.42, '#04061c', 1 - clamp(weg * 9), 0.6)(c); // its root is lost in the dark
    const rand = [...F.map((name, i) => ball(bones[name].points[0], [62, 62, 59, 54][i])), ball([-70, 214, 4], 84), ball([66, 214, 4], 86)];
    const [mx, my] = [0, 1].map((i) => rand.reduce((sum, b) => sum + b[i], 0) / rand.length);
    schale(c, wrap(...rand), mx, my, 150, { fern: true, kante: 0.7 });
  };
  const alle = seen.order();
  const vorn = (p) => p.name === 'thumb' || (p.name !== 'palm' && p.i === 2 && (p.a[2] + p.b[2]) / 2 > pz && Math.hypot(p.b[0] - px, p.b[1] - py) < pr);
  const nah = 1 + 1.1 * weg; // the hand passes below the lens: it grows away from the pearl and sinks
  const [ax, ay] = [ort.x + (x - ort.x) * nah + 120 * weg, ort.y + (y - ort.y) * nah + 420 * weg];
  scaled(ctx, ax, ay, k * nah, (c) => { alle.filter((p) => !vorn(p)).forEach((p) => (p.name === 'palm' ? handteller(c) : knochen(c, p, true))); });
  kugel?.(ctx, ort.x, ort.y, ort.r);
  scaled(ctx, ax, ay, k * nah, (c) => { alle.filter(vorn).forEach((p) => knochen(c, p, false)); });
  return ort;
}
/** Your street without a fault, bent into the ball, with nobody in it */
export const strasseInPerle = (c, x, y, r) => c.drawImage(perlenBild(), x - r * 1.0125, y - r * 1.0125, r * 2.025, r * 2.025);
const perlenBild = () => art('hook street in the pearl', 810, 810, (c) => {
  const pic = strassenBild('perle', { wellen: [1, 1, 1], leute: false, steht: 5 });
  const [x, y, r, R] = [405, 405, 404, 408];
  const g = (u) => 0.5 + 0.5 * (Math.asin(clamp(u, -1, 1)) / (Math.PI / 2)) * 0.94;
  c.beginPath(); c.arc(x, y, r, 0, 7); c.clip();
  for (let i = 0; i < 60; i += 1) { const [u0, u1] = [-1 + (2 * i) / 60, -1 + (2 * (i + 1)) / 60]; c.drawImage(pic, 0, g(u0) * H, W, (g(u1) - g(u0)) * H, x - R * 1.32, y + u0 * R, R * 2.64, (u1 - u0) * R + 0.8); }
});
/** You from the side, facing right, one shoe on, the other in your right hand. halt 0..1: the left arm comes up and shows its palm: wait */
export function duZoegerst(ctx, x, y, h, { t = 0, halt = 0, swing = 0, l = 0, r = 1, ...options } = {}) {
  const { look } = WHO.you;
  const [coat, lit, dark] = look.coat;
  const [skin, skinLit, skinDark] = look.skin;
  const lean = options.lean ?? 0;
  const koerper = (c, draw) => { c.save(); c.translate(-40 * lean, 0); c.rotate(0.1 * lean); draw(c); c.restore(); };
  scaled(ctx, x, y, h / 1000, (c) => koerper(c, () => { // the far arm
    const [elbow, wrist] = [[mix(18, 132, halt), mix(-612, -672, halt)], [mix(44, 238, halt), mix(-486, -806, halt)]];
    const a = mix(2.9, 0.16, halt); // where the fingers point: down, then up
    c.save();
    c.translate(wrist[0], wrist[1]); c.rotate(a);
    for (const [dx, len, w] of [[-13, 74, 7.5], [-3, 84, 8], [8, 82, 8], [18, 70, 7.5]]) form(c, limb([[dx * 0.7, -34], [dx * 1.15, -34 - len * 0.5], [dx * 1.35, -30 - len]], [w + 2, w + 1, w - 0.5]), skin, sh(40, 0, 2, 0, skinLit, 0.9 * r), sh(-30, 0, 4, 0, skinDark, 0.5));
    form(c, limb([[14, -24], [36, -46], [44, -68]], [11, 9, 7]), skin, sh(52, 0, 22, 0, skinLit, 0.9 * r));
    form(c, (q) => blob(q, [[-17, 4], [-22, -30], [-18, -58], [4, -64], [24, -56], [24, -28], [15, 4]]), skin, sh(34, 0, -6, 0, skinLit, 0.9 * r), sh(-34, 0, -8, 0, skinDark, 0.6));
    c.restore();
    const sleeve = limb([[10, -764], elbow, wrist], [44, 42, 32]);
    form(c, sleeve, mixHex(coat, dark, 0.3), sh(0, -640, 60, -740, dark, 0.7), sh(wrist[0] + 40, wrist[1] - 6, wrist[0] - 70, wrist[1] + 60, lit, 0.95 * r * halt));
  }));
  personS(ctx, x, y, h, { t, ...WHO.you, arms: 'none', l, r, ...options });
  scaled(ctx, x, y, h / 1000, (c) => {
const { ph = 0, amp = 0 } = options; // the near foot, where personS puts it, but in a sock
    const phase = ((ph % 1) + 1) % 1;
    const [stepX, stepY, stepTurn] = phase < 0.6 ? ((u) => [mix(180, -180, u), u < 0.12 ? (1 - u / 0.12) * 8 : u > 0.72 ? 58 * ((u - 0.72) / 0.28) ** 1.6 : 0, u < 0.16 ? -0.34 * (1 - u / 0.16) : u > 0.7 ? 0.85 * ((u - 0.7) / 0.3) ** 1.3 : 0])(phase / 0.6) : ((u) => [mix(-180, 180, s2(u)), mix(58, 8, u) + 44 * Math.sin(Math.PI * u) * (1 - u * 0.4), mix(0.85, -0.34, Math.min(1, u * 1.25))])((phase - 0.6) / 0.4);
    const kipp = stepTurn * amp;
    c.save();
    c.translate(mix(-40, stepX, amp) - 6 + 34 * Math.sin(kipp), -stepY * amp - 4 - Math.max(0, kipp) * 12);
    c.rotate(kipp);
    form(c, (q) => blob(q, [[-36, -70, 1], [-2, -74], [26, -66, 1], [34, -40], [64, -25], [88, -10], [90, 4], [76, 9], [-32, 9], [-43, -8], [-40, -34]]), '#efe3c8', sh(70, -60, 10, -20, '#ffffff', 0.7), sh(-60, 0, -14, 0, '#8f7f9c', 0.6), sh(0, 16, 0, -10, '#8f7f9c', 0.5));
    c.restore();
    koerper(c, () => {
      const [elbow, wrist] = [[-26, -622], [84, -536]];
      c.save(); c.translate(wrist[0] + 26, wrist[1] + 8); c.rotate(swing);
      schuh(c, 4, 118, 214, { rot: 0.95, swing: swing * 2 - 0.95, l: 0.3, r: 1 });
      c.restore();
      handShape(c, look, wrist[0] + 20, wrist[1] + 14, 0.7, 1);
      form(c, limb([[-16, -762], elbow, wrist], [50, 46, 33]), coat, sh(-90, 0, -20, 0, dark, 0.8), sh(40, 0, -14, 0, lit, 0.55 * r));
    });
  });
}
/** The ledge at night: the board on which ten glasses stood, now in the light of the pearl. (0,0) of the picture = (-120, 792) */
export const brettNacht = () => art('hook ledge of the hand', W + 240, 420, (c) => {
  form(c, box(0, 0, W + 240, 94), '#35306c', sh(0, -4, 0, 60, '#7d8ed8', 0.75), sh(0, 100, 0, 40, '#15123e', 0.7));
  const r = prng(29);
  for (let i = 0; i < 16; i += 1) { const [yy, x1, len] = [8 + r() * 78, r() * 2000, 200 + r() * 420]; form(c, limb([[x1, yy], [x1 + len / 2, yy + 3 * (r() - 0.5)], [x1 + len, yy]], [0.5, 1.4 + r() * 1.3, 0.5]), rgba('#17123f', 0.55)); }
  form(c, box(0, 92, W + 240, 330), '#0d0f34', sh(0, 88, 0, 150, '#39408c', 0.8));
  form(c, box(0, 90, W + 240, 4), '#a9c9f0', sh(0, 0, 700, 0, '#35306c', 0.9), sh(W + 240, 0, 1500, 0, '#35306c', 0.8));
});
/** A strip of light that bends into a closed ring. e 0 = straight, from x0 to x1 at height y, d thick · 1 = the ring. pic: what is seen in it as long as it is a strip */
export function streifenRing(ctx, e, { x0, x1, y, d, ring: { x, y: ry, r, d: rd }, pic, a = 1, farbe = P.c1 }) {
  const lang = mix(x1 - x0, 2 * Math.PI * r, e);
  const winkel = 2 * Math.PI * e;
  const dick = mix(d, rd, s2(clamp(e * 1.25)));
  const [mx, my] = [mix((x0 + x1) / 2, x, e), mix(y, ry - r, e)];
  const punkt = (s) => { const w = s * winkel; if (Math.abs(winkel) < 1e-4) return [mx + s * lang, my, 0]; const R = lang / winkel; return [mx + R * Math.sin(w), my + R * (1 - Math.cos(w)), w]; };
  const N = 120;
  const kante = (seite) => Array.from({ length: N + 1 }, (_, i) => { const [px, py, w] = punkt(i / N - 0.5); return [px + Math.sin(w) * seite * dick / 2, py - Math.cos(w) * seite * dick / 2]; });
  const umriss = [...kante(1), ...kante(-1).reverse()];
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, umriss, mixHex('#fff0cf', farbe, stufe(clamp(e * 1.6))));
  const bild = 1 - s2(lin(0.12, 0.6, e));
  if (pic && bild > 0) {
    ctx.save();
    ctx.globalAlpha *= bild;
    for (let i = 0; i < N; i += 1) { const [px, py, w] = punkt((i + 0.5) / N - 0.5); ctx.save(); ctx.translate(px, py); ctx.rotate(w); ctx.drawImage(pic.bild, pic.x + (i / N) * pic.w, pic.y, pic.w / N, pic.h, -lang / N / 2 - 0.4, -dick / 2, lang / N + 0.8, dick); ctx.restore(); }
    ctx.restore();
  }
  if (e > 0.3) form(ctx, [...kante(0.4), ...kante(-0.4).reverse()], rgba('#ecfcff', 0.9 * s2(lin(0.3, 0.8, e))));
  ctx.restore();
  return { mitte: [mx, my] };
}
/** The place out of which it comes: the round voice on the wall. auf 0..1 = its middle is open, an 0..1 = the closed circle of light */
export const PFORTE = { x: 1505, y: 400, r: 520, ring: 520 * 0.69, loch: 520 * 0.47 };
export function pforte(ctx, t, { auf = 1, an = 1 } = {}) {
  const steht = (auf >= 1 && an >= 1) || (auf <= 0 && an <= 0) || (auf <= 0 && an >= 1); // these three are pictures
  if (steht) ctx.drawImage(art(`hook gate ${auf >= 1} ${an >= 1}`, W, H, (c) => pforteMalen(c, 0, auf, an)), 0, 0, W, H); else pforteMalen(ctx, t, auf, an);
}
function pforteMalen(ctx, t, auf, an) {
  const { x, y, r, loch } = PFORTE;
  const weit = auf * loch;
  ctx.drawImage(wandNacht(), -100, -100);
  form(ctx, box(-60, -60, W + 120, H + 120), null, sh(-60, 0, 1250, 120, '#060923', 0.82), sh(0, -60, 0, 330, '#060923', 0.5)); // the night stands on the left, so the hand shines
  stimmeGross(ctx, t, { x, y, r, wand: false, muster: ([, , ring]) => (ring === 5 ? an : 0) });
  if (weit < 1) return;
  form(ctx, circlePts(x, y, weit * 1.045), '#8a6243', sh(x + weit, y - weit, x - weit * 0.4, y + weit * 0.3, '#ffd9a0', 0.8), sh(x - weit, y + weit, x, y, '#1a1030', 0.8));
  form(ctx, circlePts(x, y, weit), '#0c1546', sh(x - weit, y + weit * 0.6, x + weit * 0.5, y - weit * 0.3, '#2f62b8', 0.75));
  for (const [k, colour] of [[0.88, '#0a103a'], [0.77, '#070b2a'], [0.67, '#04061c']]) form(ctx, circlePts(x + weit * (1 - k) * 0.55, y - weit * (1 - k) * 0.1, weit * k), colour, k > 0.7 && sh(x - weit * k, y + weit * k, x, y, '#24508f', 0.5 * k));
  ctx.save();
  ctx.lineWidth = 5; ctx.strokeStyle = P.c1; ctx.globalAlpha *= 0.9 * clamp(auf * 4);
  ctx.beginPath(); ctx.arc(x, y, weit, 0, 7); ctx.stroke();
  ctx.restore();
}
/** A soft dark spot on the floor */
export const bodenSchatten = (ctx, x, y, rx, ry, a = 0.8) => { ctx.save(); ctx.translate(x, y); ctx.scale(rx / 200, ry / 200); orb(0, 0, 200, '#070925', a, 0.8)(ctx); ctx.restore(); };
