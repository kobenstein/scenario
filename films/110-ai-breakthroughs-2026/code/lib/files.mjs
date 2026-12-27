// The files: everything that was once looked at and put away, in folders of cardboard, row behind row up to the horizon, like a ploughed field.
//   field(ctx, S, t, { mood, each, lines, things })     the field for any camera S = stage({ x, h, d, yh }). h 1.1 is just above the tabs, 2 and more shows a landscape
//                                                       It paints everything below the horizon. Row 0 stands at z = 0, column 0 at x = 0, the furrows run away from us
//   folder(ctx, x, y, w, { text, open, gold, inside })  one folder alone, its foot at (x, y), w px wide: closed to open, with contents, light and a tab that can flip over
//   folderAt(ctx, S, column, row, { … })                one folder of the field alone: it moves while the rest of the field is a still picture made with art()
//   heaven(ctx, yh, mood, lamp)                         the sky above it, horizon at y = yh, brightest at x = lamp · nightfall(ctx, S) the darkness over it
//   placeOf(column, row, hills)                         where that folder stands: { x, y, z } in metres, top of its tab at y + TOP. S.pt(x, y + TOP, z) is its place on screen
// Options of a single folder, for folder() and as the answer of each(column, row):
//   text    word on the tab · after, flip 0..1  the tab flips over and shows this word · tab  colour of the tab, '#f0b02c' for YOU · side  metres the tab sits off the middle
//   open    0..1  the front falls towards us: .06 = a finger wide, .7 = we look inside, 1 = it lies flat
//   gold    0..1  light out of it · beam  0..1  a shaft of light stands over it
//   inside  (ctx, place) => …  draws between back and front, place(x, up, away) in metres → [px, py], place.k = px per metre there
import { art, clamp, form, H, halo, lin, memo, mix, mixHex, plate, prng, rgba, s2, scaled, sh, trace, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { GOLD, LINE } from './look.mjs';
import { line } from './line.mjs';

/** Metres: from folder to folder, from row to row, width, height of front and back, depth, the tab */
export const GRID = { across: 1.08, away: 0.42, wide: 0.92, front: 0.56, back: 0.7, deep: 0.1, tab: [0.36, 0.145] };
/** Upper edge of a tab, metres above the ground */
export const TOP = GRID.back + GRID.tab[1] - 0.012;

/** night = a light behind the horizon · late = the same night, darker, for gold that has to shine · day = grey sky (Kyra) · dawn = first light · line = lit by the cyan line */
export const MOOD = {
  late: { sky: ['#02041a', '#070d3c', '#132066', '#4d66ba'], ground: '#03051a', haze: '#1b2a6c', front: '#202861', deep: '#070a2b', back: '#141a4b', inner: '#2d3672', paper: ['#3d447b', '#50578a', '#666e9f'], rim: '#7484cc', tab: '#7a7db2', ink: '#0a0e30', dark: '#020310' },
  night: { sky: ['#050822', '#0c1650', '#233a96', '#93a6ec'], ground: '#050922', haze: '#33479f', front: '#3a4391', deep: '#0d1342', back: '#262f77', inner: '#4d58a6', paper: ['#7f87bd', '#a6acd6', '#c6caea'], rim: '#c9d3ff', tab: '#dddcee', ink: '#141b4c', dark: '#040720' },
  day: { sky: ['#8e95a6', '#a9afbb', '#c3c6cc', '#dcdcda'], ground: '#4a4a58', haze: '#b4b6c0', front: '#a08f82', deep: '#5d525d', back: '#8a7b76', inner: '#c4b5a3', paper: ['#d8d1c6', '#eae4d8', '#f8f4ea'], rim: '#fbf5e8', tab: '#f6f1e4', ink: '#35303c', dark: '#3a3847' },
  dawn: { sky: ['#1c2a72', '#4f4a98', '#c07a92', '#ffd08c'], ground: '#1f1a48', haze: '#d99a8d', front: '#7b5a8c', deep: '#2f2560', back: '#614a85', inner: '#b98390', paper: ['#dcb0a4', '#f3cfae', '#ffe9c8'], rim: '#ffe0ab', tab: '#fff0d8', ink: '#38255a', dark: '#17103c' },
  line: { front: '#0f7f9f', deep: '#0a3a5c', back: '#0b6383', inner: '#2fb4d2', paper: ['#8fe2f6', '#c9f5ff', '#f0fdff'], rim: '#f4feff', tab: '#e2fbff', ink: '#062c44' },
};

// ── the land ──
/** Height of the ground in metres: flat where we stand, hills further out */
const land = (x, z, hills) => hills * s2(lin(3, 18, z)) * z * (0.03 * Math.sin(x * 0.2 + z * 0.05 + 1.1) + 0.024 * Math.sin(z * 0.29 + x * 0.07) + 0.014 * Math.sin(z * 0.11 + 2));
export const placeOf = (column, row, hills = 1) => {
  const [x, z] = [column * GRID.across, row * GRID.away];
  return { x, y: land(x, z, hills), z };
};
const TAB_AT = [-0.24, 0.02, 0.27];
const sideOf = (column, row) => TAB_AT[(((row * 2 + column) % 3) + 3) % 3];

const SKY = 1500;
export const heaven = (ctx, yh, mood = 'night', lamp = 1180) => {
  const [top, high, low, edge] = MOOD[mood].sky;
  const narrow = { night: 620, late: 560, dawn: 900, day: 4000 }[mood];
  const sky = art(`files sky ${mood} ${lamp}`, W + 160, SKY, (c) => {
    c.drawImage(plate(W + 160, SKY, (x, y) => (y / SKY) ** 2.1 * mix(0.62, 1, Math.exp(-(((x - 80 - lamp) / narrow) ** 2))), [[0, top], [0.4, high], [0.78, low], [1, edge]], { grain: 0.12 }), 0, 0);
    if (mood === 'day') return;
    const random = prng(23);
    for (let i = 0; i < 70; i++) {
      const [x, y] = [random() * (W + 160), 1300 * random() ** 0.8];
      form(c, [[x, y - 2], [x + 2, y], [x, y + 2], [x - 2, y]], rgba('#dfe6ff', mix(0.15, 0.7, random()) * (1 - y / SKY)));
    }
  });
  if (yh < H) {
    ctx.fillStyle = low;
    ctx.fillRect(-80, yh - 2, W + 160, 4);
  }
  ctx.drawImage(sky, -80, yh - SKY);
};

// ── cardboard: every part in millimetres, origin at the middle of its foot ──
const panel = (wide, high, dip) => (c) => {
  const [half, round] = [wide / 2, 20];
  c.moveTo(-half, 0);
  c.lineTo(-half, -high + round);
  c.quadraticCurveTo(-half, -high, -half + round, -high);
  if (dip) {
    c.lineTo(-190, -high);
    c.bezierCurveTo(-130, -high, -130, -high + dip, -70, -high + dip);
    c.lineTo(70, -high + dip);
    c.bezierCurveTo(130, -high + dip, 130, -high, 190, -high);
  }
  c.lineTo(half - round, -high);
  c.quadraticCurveTo(half, -high, half, -high + round);
  c.lineTo(half, 0);
  c.closePath();
};
const [WIDE, FRONT, BACK] = [GRID.wide * 1000, GRID.front * 1000, GRID.back * 1000];
const backPart = (M) => (c) => form(c, panel(WIDE, BACK), M.back, sh(0, -FRONT + 60, 0, -BACK + 20, M.deep, 0.75), sh(0, -BACK - 6, 0, -BACK + 34, M.rim, 0.85));
const papers = (M) => (c) => {
  [[-9, 655, 0], [12, 640, 1], [-3, 622, 2]].forEach(([x, high, tone]) => {
    c.save();
    c.translate(x, 0);
    c.rotate((tone - 1) * 0.006);
    form(c, [[-425, 0], [-425, -high], [425, -high], [425, 0]], M.paper[tone], sh(0, -FRONT + 6, 0, -high + 10, M.deep, 0.55));
    c.restore();
  });
};
const frontPart = (M) => (c) => form(c, panel(WIDE, FRONT, 34), M.front, sh(0, 40, 0, -FRONT * 0.9, M.deep, 0.92), sh(-WIDE / 2, -200, -WIDE / 2 + 260, -300, M.inner, 0.35), sh(0, -FRONT - 4, 0, -FRONT + 30, M.rim, 0.75),
  (q) => {
    for (const y of [-34, -52]) {
      q.fillStyle = rgba(M.deep, 0.5);
      q.fillRect(-WIDE / 2, y, WIDE, 4);
    }
  });
const tabPart = (M, text, colour) => (c) => {
  const [half, high] = [GRID.tab[0] * 500, GRID.tab[1] * 1000];
  form(c, (q) => {
    q.moveTo(-half - 10, 0);
    q.bezierCurveTo(-half, -20, -half + 6, -high, -half + 34, -high);
    q.lineTo(half - 34, -high);
    q.bezierCurveTo(half - 6, -high, half, -20, half + 10, 0);
    q.closePath();
  }, colour, sh(0, 6, 0, -high * 0.5, mixHex(colour, M.deep, 0.55), 0.7), sh(0, -high - 3, 0, -high + 18, '#ffffff', 0.55));
  if (!text) return;
  const style = { font: 'sans', weight: 700, sp: 0.02 };
  const size = Math.min(80, (80 * (2 * half - 44)) / widthOf(c, text, { ...style, size: 80 }));
  type(c, text, 0, -high * 0.46 + size * 0.35, { ...style, size, align: 'center', color: M.ink });
};

/** Width and height of the cached picture of a part */
const BOXES = { whole: [1000, 880], back: [1000, 760], front: [1000, 600], papers: [900, 700], tab: [420, 170] };
/** A part as a cached picture in the size it is needed, or drawn live very close up. tall squeezes it, below `cut` (px on screen) nothing of it can be seen */
function part(ctx, key, [px, py], k, draw, box, { tall = 1, cut = Infinity } = {}) {
  const [wide, high] = BOXES[box];
  if (k > 1120) {
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(1, tall);
    scaled(ctx, 0, 0, k / 1000, draw);
    ctx.restore();
    return;
  }
  const density = k > 540 ? 1.12 : k > 270 ? 0.54 : 0.27;
  const picture = art(`file ${key} ${density}`, wide * density, high * density, (c) => scaled(c, (wide * density) / 2, (high - 8) * density, density, draw));
  const [scale, top] = [k / 1000, py - ((high - 8) * k * tall) / 1000];
  const seen = Math.min(high, (cut - top) / (scale * tall));
  if (seen <= 1) return;
  ctx.drawImage(picture, 0, 0, picture.width, seen * density, px - (wide * scale) / 2, top, wide * scale, seen * scale * tall);
}

/** One folder. at(x, up, away) in metres → px, k(away) = px per metre */
function put(ctx, at, k, mood, { text = 'NORMAL', after = 'UNKNOWN', flip = 0, tab, open = 0, gold = 0, beam = 0, inside = null, side = 0.02, light = 0, cut }) {
  const near = k(0);
  const deep = near < 420 ? near : k(GRID.deep);
  const word = flip < 0.5 ? text : after;
  const turning = flip > 0 && flip < 1;
  const inLight = (draw) => { // once as it is, and once more in the light of the line
    draw(mood);
    if (light <= 0.02) return;
    ctx.save();
    ctx.globalAlpha *= light;
    draw('line');
    ctx.restore();
  };
  const label = (name) => part(ctx, `tab ${name} ${word} ${tab}`, at(side, GRID.back - 0.012, near < 420 ? 0 : GRID.deep), deep, tabPart(MOOD[name], word, tab || MOOD[name].tab), 'tab', { tall: Math.max(0.05, Math.abs(Math.cos(Math.PI * flip))) });
  if (!open && !inside && !gold && near < 420) {
    inLight((name) => {
      part(ctx, `whole ${name} ${turning ? '' : `${word} ${tab} ${side}`}`, at(0, 0), near, (c) => {
        const L = MOOD[name];
        backPart(L)(c);
        if (!turning) scaled(c, side * 1000, -BACK + 12, 1, tabPart(L, word, tab || L.tab));
        papers(L)(c);
        frontPart(L)(c);
      }, 'whole', { cut });
      if (turning) label(name);
    });
    return;
  }
  inLight((name) => {
    part(ctx, `back ${name}`, at(0, 0, GRID.deep), deep, backPart(MOOD[name]), 'back', { cut });
    part(ctx, `papers ${name}`, at(0, 0, GRID.deep * 0.6), k(GRID.deep * 0.6), papers(MOOD[name]), 'papers', { cut });
  });
  if (gold > 0) glowBehind(ctx, at, deep, gold, open, cut);
  if (inside || !gold) inLight(label);
  if (inside) {
    const place = (x, up, away = 0) => at(x, up, GRID.deep * 0.5 + away);
    place.k = k(GRID.deep * 0.5);
    inside(ctx, place);
  }
  inLight((name) => {
    if (open < 0.06) part(ctx, `front ${name}`, at(0, 0), near, frontPart(MOOD[name]), 'front', { cut });
    if (open < 0.004) return;
    ctx.save(); // the notch for the finger closes while the front begins to fall
    ctx.globalAlpha *= s2(lin(0.004, 0.06, open));
    flap(ctx, at, MOOD[name], open, gold);
    ctx.restore();
  });
  if (gold > 0) glowBefore(ctx, at, near, gold, beam, open);
  if (gold > 0 && !inside) inLight(label);
}

/** The front while it falls towards us: first its outer side gets flatter and darker, then we look at its inner side */
function flap(ctx, at, M, open, gold) {
  const angle = open * 1.5;
  const [half, high] = [GRID.wide / 2, GRID.front];
  const [up, away] = [high * Math.cos(angle), -high * Math.sin(angle)];
  const quad = [at(-half, 0), at(-half, up, away), at(half, up, away), at(half, 0)];
  const [foot, top] = [quad[0][1], quad[1][1]];
  const toward = (share) => mix(foot, top, share);
  if (top < foot) form(ctx, quad, mixHex(M.front, M.deep, 0.5 * Math.sin(angle)), sh(0, foot + 10, 0, toward(0.9), M.deep, 0.92), sh(0, top - 1, 0, toward(0.93), M.rim, 0.75));
  else form(ctx, quad, M.inner, sh(0, foot, 0, toward(0.7), M.deep, 0.75), sh(0, foot, 0, toward(1.1), GOLD.base, 0.9 * gold), sh(0, top + 1, 0, toward(0.93), M.rim, 0.8));
}

/** The back of a folder full of light. low = millimetres from which on we see it, the front hides the rest */
const glowPart = (low) => (c) => form(c, panel(WIDE - 8, BACK - 16), null, sh(0, -low, 0, -mix(low, BACK, 1.7), GOLD.deep), sh(0, -low, 0, -mix(low, BACK, 1.2), GOLD.base), sh(0, -low, 0, -mix(low, BACK, 0.7), GOLD.core, 0.95));
/** Light out of the folder: on its back and on the papers … */
function glowBehind(ctx, at, k, gold, open, cut) {
  const foot = at(0, 0, GRID.deep);
  const edge = at(0, GRID.front * Math.cos(open * 1.5), -GRID.front * Math.sin(open * 1.5))[1];
  const low = clamp(Math.floor((10 * (foot[1] - edge)) / k) / 10, 0, 0.6) * 1000;
  ctx.save();
  ctx.globalAlpha *= Math.min(1, gold);
  part(ctx, `glow ${low}`, foot, k, glowPart(low), 'back', { cut });
  ctx.restore();
  halo(ctx, ...at(0, GRID.front, GRID.deep), k * 0.6, GOLD.base, 0.5 * gold, { flat: 0.6, grain: 0 });
}
/** … and in the air before and above it */
function glowBefore(ctx, at, k, gold, beam, open) {
  const [x, y] = at(0, GRID.front * Math.cos(open * 1.5));
  halo(ctx, x, y, k * mix(0.46, 0.8, clamp(open * 1.4)), GOLD.light, 0.55 * gold, { flat: 0.24, grain: 0 });
  halo(ctx, x, y, k * 1.15, GOLD.base, 0.42 * gold, { flat: 0.6, grain: 0 });
  shaft(ctx, x, y, k, gold * beam);
}
/** The shaft of light that stands over an open folder, k = px per metre there */
function shaft(ctx, x, y, k, strength) {
  if (strength <= 0) return;
  const picture = art('file beam', 600, 700, (c) => c.drawImage(plate(600, 700, (px, py) => {
    const up = 1 - py / 700;
    const across = Math.abs(px - 300) / mix(222, 296, up);
    return clamp(1.3 * (1 - across ** 7)) * (1 - up) ** 1.9;
  }, [[0, GOLD.deep, 0], [0.16, GOLD.deep, 0.2], [0.5, GOLD.base, 0.6], [1, GOLD.light, 0.97]], { grain: 0.28 }), 0, 0));
  ctx.save();
  ctx.globalAlpha *= strength;
  ctx.drawImage(picture, x - 0.6 * k, y - 1.36 * k, 1.2 * k, 1.4 * k);
  ctx.restore();
}

/** One folder alone. w = its width in px, eye = how far above its foot the camera looks, in widths. mood and the options from the top of this file */
export function folder(ctx, x, y, w, { mood = 'night', eye = 1.05, ...options } = {}) {
  const [scale, far] = [w / GRID.wide, 3.4];
  const k = (away) => (scale * far) / (far + away);
  const horizon = y - eye * GRID.wide * scale;
  put(ctx, (px, up, away = 0) => [x + px * k(away), horizon + (eye * GRID.wide - up) * k(away)], k, mood, options);
}
/** One folder of the field alone, as the camera S sees it: it moves while the rest of the field is a still picture */
export function folderAt(ctx, S, column, row, { mood = 'night', hills = 1, ...options } = {}) {
  const { x, y, z } = placeOf(column, row, hills);
  put(ctx, (px, up, away = 0) => S.pt(x + px, y + up, z + away), (away) => S.k(z + away), mood, { side: sideOf(column, row), ...options });
}

// ── the whole field ──
const TONES = 5;
const colours = (mood) => memo(`file colours ${mood}`, () => { // [haze step][tone of the slope] → { front, rim, tab }
  const M = MOOD[mood];
  return Array.from({ length: 17 }, (_, far) => Array.from({ length: TONES }, (__, tone) => {
    const u = far / 16;
    const slope = tone / (TONES - 1);
    const front = mixHex(mixHex(M.deep, M.front, 0.12 + 0.62 * slope), M.haze, u * 0.8);
    return { front, rim: mixHex(front, mixHex(M.rim, M.haze, u * 0.45), 0.25 + 0.6 * slope), tab: mixHex(mixHex(M.front, M.tab, 0.45 + 0.5 * slope), M.haze, u * 0.62) };
  }));
});
/** Darkness that comes in from the sides and from the front, open towards the lamp on the horizon. Its horizon lies at y = 200, there it begins without an edge */
const dusk = (mood, lamp) => art(`files dusk ${mood} ${lamp}`, W + 160, 1400, (c) => c.drawImage(plate(W + 160, 1400, (x, y) => {
  const down = lin(200, 1150, y);
  const beside = Math.abs(x - 80 - mix(lamp, W / 2, down)) / mix(1250, 1500, down);
  return clamp(0.72 * beside ** 1.5 + 0.62 * down ** 1.8 - 0.06) * s2(lin(200, 380, y));
}, [[0, MOOD[mood].dark, 0], [1, MOOD[mood].dark, 0.92]], { grain: 0.3 }), 0, 0));

/**
 * S       camera, stage({ x, h, d, yh, f }) · t = time, for the lines
 * mood    night, late, day or dawn · lamp = x of the light on the horizon, as in heaven() · shade 0..1 how dark it gets away from it
 * hills   0..1 · reach = metres to the last row · from = first row, may be negative
 * each    (column, row) => options of that folder or null · rise = (column, row) => 0..1 how far that folder has come out of the ground
 * lines   [{ z, on = 1, w = 4, from = 0, to = 1, alive = 1 }] cyan lines across the field at depth z, they light the rows they pass over
 * things  [{ z, draw(ctx, S) }] people and other things that stand between the rows
 * bare    only the folders without the ground, on an empty canvas of its own: rows that lie in front of something, as a still picture made with art()
 */
export function field(ctx, S, t, { mood = 'night', lamp = 1180, shade = mood === 'day' ? 0.4 : 1, hills = 1, reach = 74, each = () => null, rise = null, lines = [], things = [], from = Math.ceil((0.5 - S.d) / GRID.away), bare = false } = {}) {
  const sunk = (column, row) => (rise ? (1 - rise(column, row)) * (TOP + 0.03) : 0); // metres
  const M = MOOD[mood];
  const shades = colours(mood);
  if (!bare) {
    const plain = ctx.createLinearGradient(0, S.yh, 0, S.yh + 260);
    plain.addColorStop(0, shades[16][2].front);
    plain.addColorStop(1, M.ground);
    ctx.fillStyle = plain;
    ctx.fillRect(-80, S.yh - 1, W + 160, H - S.yh + 80);
  }
  const brightness = (z) => lines.reduce((most, one) => Math.max(most, (one.on ?? 1) * Math.exp(-(((z - one.z) / (0.34 + 0.055 * Math.max(0, one.z))) ** 2))), 0);
  const waiting = [...lines.map((one) => ({ z: one.z, draw: (c) => across(c, S, t, one, hills) })), ...things].sort((a, b) => b.z - a.z);
  const middle = S.X(S.x);
  for (let row = Math.floor(reach / GRID.away); row >= from; row--) {
    const z = row * GRID.away;
    while (waiting.length && waiting[0].z >= z) waiting.shift().draw(ctx, S);
    const k = S.k(z);
    const [first, last] = [Math.floor((S.x - (middle + 70) / k) / GRID.across), Math.ceil((S.x + (W - middle + 70) / k) / GRID.across)];
    const light = brightness(z);
    if (k < 112) {
      // far away the rows stand closer than a pixel, so only every second and then every fourth is drawn. The others fade in as we come nearer
      const seen = row % 4 === 0 ? 1 : row % 2 === 0 ? lin(44, 36, z + S.d) : lin(23, 18, z + S.d);
      if (seen <= 0) continue;
      ctx.save();
      ctx.globalAlpha *= seen;
      farRow(ctx, S, row, z, k, first, last, { light, hills, each, sunk, shades, mood });
      ctx.restore();
      continue;
    }
    const near = lin(112, 128, k); // the simple row fades out over the finished one
    for (let column = first; column <= last; column++) {
      const { x, y } = placeOf(column, row, hills);
      const low = sunk(column, row);
      if (low >= TOP || S.Y(y + TOP - low, z) > H + 60) continue;
      const at = (px, up, away = 0) => S.pt(x + px, y + up - low, z + away);
      const cut = row > from ? S.Y(placeOf(column, row - 1, hills).y + GRID.back * 0.86 - sunk(column, row - 1), z - GRID.away) : Infinity;
      ctx.save();
      if (low > 0) { // what is still in the ground is not seen
        ctx.beginPath();
        ctx.rect(-80, -80, W + 160, S.Y(y, z) + 80);
        ctx.clip();
      }
      const own = each(column, row);
      put(ctx, at, (away) => S.k(z + away), mood, { side: sideOf(column, row), light, cut, ...own, ...(own?.gold && { gold: own.gold * near }) });
      ctx.restore();
    }
    if (near === 1) continue;
    ctx.save();
    ctx.globalAlpha *= 1 - near;
    farRow(ctx, S, row, z, k, first, last, { light, hills, each, sunk, shades, mood });
    ctx.restore();
  }
  for (const thing of waiting) thing.draw(ctx, S);
  if (bare) ctx.globalCompositeOperation = 'source-atop';
  nightfall(ctx, S, { mood, lamp, shade });
  ctx.globalCompositeOperation = 'source-over';
}
/** The darkness over the field, already in field(). With shade: 0 there, it can lie over everything at the end instead */
export function nightfall(ctx, S, { mood = 'night', lamp = 1180, shade = 1 } = {}) {
  if (shade <= 0) return;
  ctx.save();
  ctx.globalAlpha *= shade;
  ctx.beginPath();
  ctx.rect(-80, S.yh, W + 160, H - S.yh + 80);
  ctx.clip();
  ctx.drawImage(dusk(mood, lamp), -80, S.yh - 200, W + 160, Math.max(1400, H - S.yh + 280));
  ctx.restore();
}

/** A row further away: all folders of one shade in one path */
function farRow(ctx, S, row, z, k, first, last, { light, hills, each, sunk, shades, mood }) {
  const haze = Math.round(16 * lin(12, 74, z) ** 0.8);
  const step = Math.round(light * 12) / 12;
  const fronts = Array.from({ length: TONES }, () => []);
  const special = [];
  const [wide, tabWide, tabHigh] = [GRID.wide * k, GRID.tab[0] * k, GRID.tab[1] * k];
  for (let column = first; column <= last; column++) {
    const low = sunk(column, row);
    if (low >= TOP) continue;
    const { x, y: ground } = placeOf(column, row, hills);
    const y = ground - low;
    const own = each(column, row);
    const side = own?.side ?? sideOf(column, row);
    if (own && (own.gold || own.tab)) special.push({ x, y, own, side });
    const slope = 0.5 + 0.9 * (land(x + 0.6, z, hills) - land(x - 0.6, z, hills)) - 1.5 * (land(x, z + 0.4, hills) - land(x, z - 0.4, hills));
    fronts[Math.min(TONES - 1, Math.floor(clamp(slope) * TONES))].push([S.X(x - GRID.wide / 2, z), S.Y(y + GRID.back, z), S.X(x + side, z)]);
  }
  fronts.forEach((list, tone) => {
    if (!list.length) return;
    const shade = shades[haze][tone];
    const lit = (colour, to) => (step ? mixHex(colour, to, step) : colour);
    const rects = (colour, path) => {
      ctx.fillStyle = colour;
      ctx.beginPath();
      for (const item of list) path(...item);
      ctx.fill();
    };
    rects(lit(shade.tab, MOOD.line.tab), (x, top, tab) => ctx.rect(tab - tabWide / 2, top - tabHigh, tabWide, tabHigh * 1.2));
    rects(lit(shade.front, MOOD.line.front), (x, top) => ctx.rect(x, top, wide, k * 0.55));
    rects(lit(shade.rim, MOOD.line.rim), (x, top) => ctx.rect(x, top, wide, Math.max(1, k * 0.028)));
    if (k < 48) return;
    rects(mixHex(shade.front, MOOD[mood].deep, 0.6), (x, top) => ctx.rect(x, top + (GRID.back - GRID.front) * k, wide, Math.max(1, k * 0.02)));
    rects(rgba(MOOD[mood].ink, 0.62), (x, top, tab) => ctx.rect(tab - tabWide * 0.34, top - tabHigh * 0.62, tabWide * 0.68, tabHigh * 0.3));
  });
  for (const { x, y, own, side } of special) {
    const [px, top] = [S.X(x, z), S.Y(y + GRID.back, z)];
    if (own.tab) form(ctx, [[S.X(x + side, z) - tabWide / 2, top], [S.X(x + side, z) - tabWide / 2, top - tabHigh], [S.X(x + side, z) + tabWide / 2, top - tabHigh], [S.X(x + side, z) + tabWide / 2, top]], own.tab);
    if (!own.gold) continue;
    form(ctx, [[px - wide / 2, top + k * 0.02], [px + wide / 2, top + k * 0.02], [px + wide / 2, top + k * 0.14], [px - wide / 2, top + k * 0.14]], rgba(GOLD.light, own.gold));
    const reach = Math.max(9, k * 0.8);
    halo(ctx, px, top, reach * 1.7, GOLD.base, 0.8 * own.gold, { grain: 0 });
    halo(ctx, px, top + k * 0.05, reach * 0.7, GOLD.core, 0.95 * own.gold, { grain: 0 });
    shaft(ctx, px, top + k * 0.1, Math.max(28, k * 1.1), own.gold * (own.beam ?? 0));
  }
}

/** A cyan line over the tabs from the left edge to the right, following the land */
function across(ctx, S, t, { z, on = 1, w = 4, from = 0, to = 1, alive = 1 }, hills) {
  if (on <= 0.01) return;
  const k = S.k(z);
  const points = Array.from({ length: 49 }, (_, i) => {
    const px = mix(-60, W + 60, i / 48);
    const x = S.x + (px - S.X(S.x, z)) / k;
    return [px, S.Y(land(x, z, hills) + TOP + 0.05, z)];
  });
  if (k > 70) {
    line(ctx, points, { t, w: w * clamp(k / 320, 0.45, 1), a: on, from, to, alive });
    return;
  }
  ctx.save();
  ctx.lineJoin = 'round';
  for (const [size, tone, a] of [[Math.max(16, k * 0.5), LINE.base, 0.16], [Math.max(6, k * 0.2), LINE.base, 0.34], [Math.max(2.2, k * 0.04), LINE.core, 1]]) {
    ctx.lineWidth = size;
    ctx.strokeStyle = rgba(tone, a * on);
    ctx.beginPath();
    trace(ctx, points, false);
    ctx.stroke();
  }
  ctx.restore();
}
