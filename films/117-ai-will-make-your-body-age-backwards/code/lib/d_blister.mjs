// Station D, 4.25 and 4.26: the page as the foil of a pill pack with a golden tablet that says SUBSCRIBE, and the same picture without its grain, its shadows, its colours and its lines.
import { art, bk, circlePts, clamp, form, H, halo, LOOK, lin, mix, mixHex, morph, resample, rgba, s2, trace, type, W, widthOf } from '../../../../bausatz/index.mjs';
import { hand, handPath, POSE } from '../../../../bausatz/hands.mjs';
import { body, fade, rim } from './signs.mjs';
import { chance, faded, lineOf } from './d_kit.mjs';

const PENCIL = '#4a4474';
const PAPER = '#f2e6cc';
/** Outline of a tablet, 160 points from the middle of its top edge on */
const caplet = (x, y, w, h, count = 160) => {
  const r = h / 2;
  const half = (side) => Array.from({ length: 41 }, (_, i) => { const a = -Math.PI / 2 + (i / 40) * Math.PI; return [x + side * (w / 2 - r + r * Math.cos(a)), y + side * r * Math.sin(a)]; });
  return resample([[x, y - r], ...half(1), ...half(-1), [x, y - r]], count);
};
const TABLET = { x: 960, y: 480, w: 1300, h: 470 };
const WORD = { text: 'SUBSCRIBE', size: 178, weight: 800, sp: 8 };
const HAND = [1742, 868, 640, { pose: POSE.relaxed, yaw: 165, roll: -78, look: LOOK.yellow, l: 1, r: 0.1, top: 0.6, shade: 0.7 }];

/** One shape in one of the four stages of a picture: 'full' with grain, 'smooth' without, 'flat' only colours, 'line' only pencil */
function shape(c, mode, points, [tone, lit, dark], { wide = 3, edge = null, soft = 1 } = {}) {
  const [xs, ys] = [points.map(([x]) => x), points.map(([, y]) => y)];
  const box = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  if (mode === 'line') return lineOf(c, [...points, points[0]], [[wide, PENCIL, 0.9]]);
  if (mode === 'full') return body(c, points, tone, fade(box[0], box[1], mix(box[0], box[2], 0.55), mix(box[1], box[3], 0.55), lit, 0.9 * soft), fade(box[2], box[3], mix(box[0], box[2], 0.4), mix(box[1], box[3], 0.4), dark, 0.85 * soft), edge && rim(points, edge, 12, 0.9));
  c.save();
  c.beginPath();
  trace(c, points);
  c.fillStyle = tone;
  if (mode === 'smooth') {
    const ramp = c.createLinearGradient(...box);
    [lit, tone, dark].forEach((colour, i) => ramp.addColorStop(i / 2, colour));
    c.fillStyle = ramp;
  }
  c.fill();
  return c.restore();
}

/** The foil without its tablet: embossed ribs, two more pockets above and below, the lines to tear along */
function foil(c, mode) {
  shape(c, mode, [[-140, -140], [W + 140, -140], [W + 140, H + 140], [-140, H + 140]], ['#b3a9dc', '#f3ecff', '#6b5cab'], { wide: 0.01 });
  if (mode === 'full' || mode === 'smooth') {
    for (let i = -14; i < 62; i++) lineOf(c, [[i * 44, -140], [i * 44 - 700, H + 140]], [[3, '#ffffff', 0.2]]);
    for (let i = -14; i < 62; i++) lineOf(c, [[i * 44 + 5, -140], [i * 44 - 695, H + 140]], [[3, '#3f2f86', 0.16]]);
  }
  for (const y of [-128, 1130]) {
    shape(c, mode, caplet(TABLET.x, y, TABLET.w + 60, TABLET.h + 40), ['#a59ad3', '#ffffff', '#5a4b9c'], { edge: mode === 'full' ? '#ece4ff' : null });
    shape(c, mode, caplet(TABLET.x, y, TABLET.w - 70, TABLET.h - 80), ['#c3b9ea', '#fffaff', '#7d6ebb'], { soft: 0.8 });
  }
  for (const y of [146, 846]) for (let x = 14; x < W; x += 52) lineOf(c, [[x, y], [x + 26, y]], [[5, mode === 'line' ? PENCIL : '#4a3c8a', 0.75], [2, '#ffffff', mode === 'line' ? 0 : 0.5]]);
}
/** The word in the tablet: pressed into it, lit on its lower edges */
function word(c, mode, x, y, k = 1, ink = '#8a3a10') {
  const style = { size: WORD.size * k, font: 'sans', weight: WORD.weight, sp: WORD.sp * k, align: 'center' };
  const base = y + WORD.size * 0.365 * k;
  if (mode === 'line') {
    c.save();
    Object.assign(c, { font: `${WORD.weight} ${style.size}px "Inter"`, letterSpacing: `${style.sp}px`, lineWidth: 3, strokeStyle: PENCIL });
    c.strokeText(WORD.text, x - (widthOf(c, WORD.text, style) - style.sp) / 2, base);
    c.restore();
    return;
  }
  if (mode === 'full') type(c, WORD.text, x + 4, base + 6, { ...style, color: '#fff6cf' });
  type(c, WORD.text, x, base, { ...style, color: ink });
  if (mode === 'full') type(c, WORD.text, x + 2, base + 3, { ...style, color: mixHex(ink, '#c0641c', 0.55) });
}
/** The golden tablet with its thick edge */
function tablet(c, mode, x, y, k = 1) {
  const [w, h] = [TABLET.w * k, TABLET.h * k];
  const rimLine = mode === 'full' ? '#fff3c0' : null;
  if (mode !== 'line') shape(c, mode, caplet(x, y + 24 * k, w, h), ['#a8571c', '#c9782a', '#6b2c22']);
  shape(c, mode, caplet(x, y, w, h), ['#f2a93a', '#ffe9a4', '#c0641c'], { edge: rimLine, wide: 4 });
  shape(c, mode, caplet(x, y, w - 74 * k, h - 74 * k), ['#ffc558', '#fff3c4', '#e8963a'], { soft: 0.9 });
  word(c, mode, x, y, k);
}
const RAGGED = 30;
/** The torn foil around the hole, open 0 closed … 1 folded back */
function petals(c, mode, open, reach = 1) {
  const ring = caplet(TABLET.x, TABLET.y, TABLET.w + 26, TABLET.h + 26, RAGGED);
  const sizes = chance(77, RAGGED * 2);
  ring.forEach((from, i) => {
    const to = ring[(i + 1) % RAGGED];
    const [mx, my] = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2];
    const long = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
    const out = [(to[1] - from[1]) / long, -(to[0] - from[0]) / long];
    const high = (62 + 74 * sizes[i]) * mix(-1, 1, open) * reach;
    const slide = (sizes[i + RAGGED] - 0.5) * 60;
    const tip = [mx + out[0] * high + ((to[0] - from[0]) / long) * slide, my + out[1] * high + ((to[1] - from[1]) / long) * slide];
    if (mode !== 'line' && open > 0.5) form(c, [from, to, [tip[0] + 10, tip[1] + 22]], 'rgba(50,34,110,.4)');
    shape(c, mode, [from, to, tip], open > 0.5 ? ['#e4def6', '#ffffff', '#8c7fc4'] : ['#cdb88f', '#fff0c0', '#8a6a5a']);
  });
}
const pictures = (mode, name, draw) => art(`d foil ${mode} ${name}`, W + 240, H + 240, (c) => { c.translate(120, 120); draw(c); });
const lay = (c, picture) => c.drawImage(picture, -120, -120);
const tabletArt = (mode) => art(`d tablet ${mode}`, 1420, 640, (c) => tablet(c, mode, 710, 310), 1.06);
const handArt = (mode) => pictures(mode, 'hand', (c) => {
  const [x, y, size, options] = HAND;
  if (mode === 'line') { c.beginPath(); handPath(x, y, size, options)(c); c.lineWidth = 7; c.strokeStyle = PENCIL; c.stroke(); form(c, handPath(x, y, size, options), PAPER); return; }
  if (mode === 'full') { c.save(); c.globalAlpha = 0.45; form(c, handPath(x - 26, y + 34, size, options), '#3a2a78'); c.restore(); }
  hand(c, x, y, size, mode === 'full' ? options : { ...options, l: 0, r: 0, top: 0, shade: mode === 'smooth' ? 0.4 : 0 });
});

/** The gold on its way from the sun (outline of a circle) to the tablet still behind its foil. to 0..1 */
export function sunToTablet(ctx, [x, y, r], to) {
  const outline = morph(circlePts(x, y, r), caplet(TABLET.x, TABLET.y, TABLET.w, TABLET.h), to);
  const [cx, cy, w, h] = [mix(x, TABLET.x, to), mix(y, TABLET.y, to), mix(r, TABLET.w / 2, to), mix(r, TABLET.h / 2, to)];
  body(ctx, outline, mixHex('#ffd876', '#dcae62', to), fade(cx - w * 0.8, cy + h * 0.9, cx + w * 0.2, cy - h * 0.1, '#f39a4a', 0.85), fade(cx + w * mix(0.7, -0.7, to), cy - h * 0.8, cx, cy + h * 0.1, '#fffbe0', 0.9), rim(outline, '#fff6cc', 24, 0.9));
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(w / (TABLET.w / 2), h / (TABLET.h / 2));
  ctx.translate(-TABLET.x, -TABLET.y);
  faded(ctx, s2(lin(0.6, 0.95, to)), closedFoil);
  ctx.restore();
}
/** Foil over the tablet, the word already shows through */
const closedFoil = (ctx) => ctx.drawImage(art('d closed foil', 1420, 640, (c) => {
  c.translate(710 - TABLET.x, 310 - TABLET.y);
  shape(c, 'full', caplet(TABLET.x, TABLET.y, TABLET.w, TABLET.h), ['#dcb878', '#fff6dc', '#a8804e'], { edge: '#fffbe8' });
  word(c, 'full', TABLET.x, TABLET.y, 0.94, '#8a5a34');
}), TABLET.x - 710, TABLET.y - 310);
export const foilPage = (ctx) => lay(ctx, pictures('full', 'page', (c) => foil(c, 'full')));
export const holdingHand = (ctx, away = 0) => { ctx.save(); ctx.translate(560 * away, 260 * away); lay(ctx, handArt('full')); ctx.restore(); };

/** The pack while the tablet is pressed out. age = seconds since the foil gave way, below 0 it bulges · press 0..1 */
export function blister(ctx, t, { age, press = 0 }) {
  const open = s2(lin(0, 0.16, age));
  const out = age < 0 ? 0 : bk(lin(0, 0.34, age), 1.9);
  foilPage(ctx);
  const hole = caplet(TABLET.x, TABLET.y, TABLET.w + 26, TABLET.h + 26);
  if (age >= 0) form(ctx, hole, '#2c1d5c');
  const k = 1 + 0.018 * press + 0.05 * out + 0.004 * Math.sin(t * 2.4) * lin(0.3, 0.8, age);
  if (age < 0) {
    ctx.save();
    ctx.translate(TABLET.x, TABLET.y);
    ctx.scale(k, k);
    ctx.translate(-TABLET.x, -TABLET.y);
    closedFoil(ctx);
    ctx.restore();
  } else {
    petals(ctx, 'full', open);
    const [w, h] = [1420 * k, 640 * k];
    faded(ctx, 0.5 * out, (c) => form(c, caplet(TABLET.x + 16, TABLET.y + 54, TABLET.w * k, TABLET.h * k), '#33216e'));
    ctx.drawImage(tabletArt('full'), TABLET.x - w / 2, TABLET.y - 10 * out - (310 / 640) * h, w, h);
    faded(ctx, 1 - s2(lin(0, 0.14, age)), closedFoil);
    halo(ctx, TABLET.x - 300, TABLET.y - 130, 520, '#fff2b8', 0.5 * s2(lin(0, 0.12, age)) * (1 - lin(0.12, 0.6, age)), { grain: 0.4 });
    glint(ctx, lin(0.4, 1.3, age));
    crumbs(ctx, age);
  }
  holdingHand(ctx, 0.02 * Math.sin(t * 1.3) - 0.03 * press);
}
/** A streak of light that runs once over the gold */
function glint(ctx, u) {
  if (u <= 0 || u >= 1) return;
  ctx.save();
  ctx.beginPath();
  trace(ctx, caplet(TABLET.x, TABLET.y - 10, TABLET.w, TABLET.h));
  ctx.clip();
  const x = mix(100, 1900, u);
  ctx.globalAlpha *= 0.55;
  form(ctx, [[x, 200], [x + 150, 200], [x - 60, 760], [x - 210, 760]], null, fade(x + 90, 480, x - 110, 480, '#fffdf0', 0.8));
  ctx.restore();
}
/** Bits of foil that fly off when it tears */
function crumbs(ctx, age) {
  if (age > 1.2) return;
  const seeds = chance(91, 160);
  for (let i = 0; i < 40; i++) {
    const a = seeds[i * 4] * 2 * Math.PI;
    const far = (120 + 520 * seeds[i * 4 + 1]) * (1 - Math.exp(-3.4 * age));
    const [x, y] = [TABLET.x + Math.cos(a) * (560 + far), TABLET.y + Math.sin(a) * (220 + far * 0.8) + 620 * age * age];
    const [size, spin] = [6 + 13 * seeds[i * 4 + 2], a + age * (8 * seeds[i * 4 + 3] - 4)];
    faded(ctx, 1 - lin(0.8, 1.2, age), (c) => form(c, [0, 2.2, 4].map((turn) => [x + size * Math.cos(spin + turn), y + size * Math.sin(spin + turn)]), i % 3 ? '#fbf6ff' : '#ffdf8e'));
  }
}

/** The finished pack at rest in one of its stages */
const stageArt = (mode) => pictures(mode, 'whole', (c) => {
  if (mode === 'line') { c.fillStyle = PAPER; c.fillRect(-120, -120, W + 240, H + 240); }
  foil(c, mode);
  if (mode !== 'line') form(c, caplet(TABLET.x, TABLET.y, TABLET.w + 26, TABLET.h + 26), mode === 'full' ? '#2c1d5c' : '#4a3a86');
  petals(c, mode, 1);
  c.drawImage(tabletArt(mode), TABLET.x - 710 * 1.05, TABLET.y - 10 - 310 * 1.05, 1420 * 1.05, 640 * 1.05);
  c.drawImage(handArt(mode), -120, -120);
});
const EDGES = [['smooth', '#fff8dc'], ['flat', '#ffe0a0'], ['line', '#8d80c8'], ['blank', '#4a4474']];
/**
 * The picture takes itself off, on a sheet of W × H: every stage runs over it from the left. at = [x of the edge of each stage on the page, …] for no grain, no shadows, no colours, no lines.
 * whole(ctx) paints the finished picture
 */
export function undressing(ctx, at, whole) {
  const lean = 240;
  const cut = (x) => [[-200, -10], [x + lean / 2, -10], [x - lean / 2, H + 10], [-200, H + 10]];
  if (at[0] < W + lean / 2) whole(ctx);
  EDGES.forEach(([mode, tone], i) => {
    const x = at[i];
    if (x <= -lean / 2 || (at[i + 1] ?? -1e4) >= W + lean / 2) return;
    ctx.save();
    ctx.beginPath();
    trace(ctx, cut(x));
    ctx.clip();
    if (mode === 'blank') { ctx.fillStyle = PAPER; ctx.fillRect(0, 0, W, H); } else lay(ctx, stageArt(mode));
    ctx.restore();
    if (x < W + lean / 2) lineOf(ctx, [[x + lean / 2, 0], [x - lean / 2, H]], [[26, tone, 0.35], [7, tone, 0.95]]);
  });
  falling(ctx, at[0], ['#7a6cb8', '#fff3c4', '#f2a93a'], 0);
  falling(ctx, at[2], ['#ffc558', '#b3a9dc', '#f7c02e', '#c0641c'], 1);
}
/** What the edge at x shakes off: grains and drops of colour that fall down the sheet */
function falling(ctx, x, tones, kind) {
  const seeds = chance(140 + kind, 660);
  for (let i = 0; i < 220; i++) {
    const own = seeds[i * 3] * (W + 200) - 100;
    const since = (x - own) / 1500; // about the seconds since the edge went by
    if (since <= 0 || since > 0.75) continue;
    const y = seeds[i * 3 + 1] * H * 0.9 + 1500 * since * since;
    const size = (kind ? 5 : 2.4) + 4 * seeds[i * 3 + 2];
    form(ctx, (c) => c.ellipse(own + 20 * since, y, size * 0.8, size * (1 + since), 0, 0, 7), rgba(tones[i % tones.length], clamp(1.3 - since * 1.7)));
  }
}
