// Part 1a, 1.01 to 1.34: the tag on his chest, the stage, the other bath, the van, the laundromat and the people of paper.
import {
  art, at, bk, blob, castShadow, circlePts, clamp, dress, even, flatLook, form, freeze, glide, H, halo, layer, limb, lin, memo, mix, mixHex, morph, orb, orbIn, osc, P, personF, personS, personT, plate, prng, q4, rgba, ring, rrPts, s2, scaled, sh, soft, spline, spoken, spring, stage, trace, type, vignette, W, widthOf, withUnit, words, xo,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, mixPose, POSE as ROBOT } from './hands.mjs';
import { phone } from './hands_props.mjs';
import * as home from './home.mjs';
const { house } = home;
import { ARM, giant, giantAt } from './robot.mjs';
import { pilot, pilotAt, thread, threadAt } from './robot.mjs';
import { chestDoor } from './robot_door.mjs';
import { brush, brushHead, goggles, sock, socks, bucket } from './things.mjs';
import { DOOR, PERSON, SHELL, SOCK, WHO } from './look.mjs';
import { page } from './home_stage.mjs';

/** A picture that is painted once: name, size, density are in the key */
export const still = (name, draw, w = W, h = H, density = 1) => art(`s1a ${name} ${w}x${h}@${density}`, w, h, (c) => withUnit(density, () => draw(c)), density);
export const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
export const inside = (ctx, path, draw) => {
  ctx.save();
  ctx.beginPath();
  if (typeof path === 'function') path(ctx); else trace(ctx, path);
  ctx.clip();
  draw(ctx);
  ctx.restore();
};
export const step16 = (u) => Math.round(clamp(u) * 16) / 16;

// ── things that other parts use as well ──
/**
 * The name tag: white, HELLO, MY NAME IS, under it the name. (x, y) = its middle, w = its width, it is TAG_RATIO * w high.
 * name = '' leaves the white field empty · curl 0..1 = all four corners roll up · tilt = radians · flat −1..1 = how much of its width is left when it tumbles, below 0 we see its back
 * lift = px it hangs away from what it sticks on, its shadow shows it · l, r = light from the left and right
 */
export const TAG_RATIO = 9 / 16;
export function nameTag(ctx, x, y, w, { name = 'TURING', curl = 0, tilt = 0, flat = 1, lift = 0, l = 1, r = 0.3 } = {}) {
  const [hw, hh] = [50, 50 * TAG_RATIO];
  const turn = 5 + 7.5 * curl; // how far the fold is from the corner
  const corner = (sx, sy, share) => {
    const c = turn * share * curl;
    return { a: [sx * (hw - 1.35 * c), sy * hh], b: [sx * hw, sy * (hh - c)], c, sx, sy };
  };
  const corners = [corner(-1, -1, 1), corner(1, -1, 0.8), corner(1, 1, 1.05), corner(-1, 1, 0.75)];
  const [tl, tr, br, bl] = corners;
  const paper = curl > 0.01 ? [tl.a, tr.a, tr.b, br.b, br.a, bl.a, bl.b, tl.b] : (c) => c.roundRect(-hw, -hh, 2 * hw, 2 * hh, 2.6);
  const placed = (dx, dy, draw) => scaled(ctx, x + dx, y + dy, w / 100, (c) => { c.scale(1, Math.max(0.04, Math.abs(flat))); draw(c); }, tilt);
  placed(0.012 * w + 0.5 * lift, 0.02 * w + lift, (c) => form(c, paper, rgba('#0a1040', 0.5)));
  placed(0, 0, (c) => {
    if (flat < 0) return void form(c, paper, '#cfd3ea', sh(-hw, -hh, 10, hh, '#ffffff', 0.7), sh(hw, hh, 0, 0, '#8089c4', 0.7));
    form(c, paper, P.cream, sh(-hw, -hh, 0, 10, '#ffffff', 0.5 * l), sh(hw, hh, 5, 0, '#c4c9e6', 0.75), (q) => {
      form(q, rect(-hw, -hh, hw, -hh + 17.5), '#2450b8', sh(-hw, 0, 6, 0, '#4f7be0', 0.8 * l), sh(hw, 0, 10, 0, '#16308a', 0.8));
      type(q, 'HELLO, MY NAME IS', 0, -hh + 11.6, { size: 7.4, font: 'sans', weight: 700, sp: 0.75, align: 'center', color: P.cream });
      const size = Math.min(29, 84 / Math.max(1, 0.64 * name.length));
      if (name) type(q, name, 0, 10.4 + 0.33 * size, { size, align: 'center', color: P.g5 });
    });
    for (const { a, b, c: deep, sx, sy } of corners) { // the corner that has rolled over
      if (deep < 0.3) continue;
      const tip = [a[0] - sx * 0.15 * deep, b[1] - sy * 0.12 * deep];
      const mid = [(a[0] + b[0]) / 2 - sx * 0.6 * deep, (a[1] + b[1]) / 2 - sy * 0.75 * deep];
      form(c, (q) => { q.moveTo(...a); q.quadraticCurveTo(...tip, ...mid); q.quadraticCurveTo(...tip, ...b); q.closePath(); }, '#aab2dc', sh(...mid, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, '#ffffff', 0.9));
    }
  });
}

// ── 1.01 to 1.03: the thumbnail ──
const LEDGE = 905; // the dark edge in front of him, you stand on it
export const CHEST = { x: 960, y: 640, w: 130 };
const NIGHTSHELL = { dark: '#1a2f9c', base: '#4268dc', lit: '#dfe8ff', joint: '#0e1754', visor: '#080c2a' };
const BUST = { far: 1000, eye: 620, l: 0.8, r: 0.72, shade: 0.6, light: '#d9e4ff', shell: NIGHTSHELL };
const HANG = { at: [420, -400, 60], fingers: [0.3, 1, 0], elbow: [1, -0.3, -0.2], hand: 'rest' };
const RAISED = { at: [306, -716, 210], fingers: [0.1, -1, 0.1], palm: [0, 0.05, 1], elbow: [1, 0.55, -0.1], hand: 'open' };
const [BODY, HEAD] = [2350, 1640];
const [LOW, SHRUG] = [84, 104]; // the body sits lower than his door asks for, the arms lower still: that leaves the sky to the words
const bodyAt = () => memo('s1a bust chest', () => giantAt(0, 0, 1000, BUST));

const starSky = () => still('stars', (c) => {
  c.drawImage(memo('s1a night sky', () => plate(W, H, (x, y) => clamp(0.02 + 0.72 * (y / H) ** 1.5 + 0.16 * Math.exp(-(((x - 960) / 620) ** 2) - ((y - 400) / 420) ** 2)), [[0, '#070d3c'], [0.5, '#13257c'], [1, '#2c4fb8']], { grain: 0.12, seed: 4 })), 0, 0);
  const random = prng(126);
  for (let i = 0; i < 120; i++) {
    const [x, y, size] = [random() * W, random() ** 1.3 * 860, 0.8 + 2.2 * random() ** 4];
    if (size > 2) halo(c, x, y, 9 * size, '#bfd0ff', 0.5, { grain: 0 });
    form(c, (q) => q.arc(x, y, size, 0, 7), rgba('#e8edff', 0.45 + 0.5 * random()));
  }
});

/** The word behind his shoulder: tall and heavy, as on the thumbnail. up 0..1 = it has risen out from behind him */
function bigWord(ctx, text, x, y, wide, color, up) {
  if (up <= 0) return;
  const style = { size: 100, font: 'sans', weight: 900 };
  const bold = 5; // units that every stem is made wider
  const [sx, sy] = [wide / (widthOf(ctx, text, style) + bold), 2.95];
  halo(ctx, x + wide / 2, y - 100, 0.62 * wide, color, 0.16 * up, { flat: 0.6, grain: 0 });
  ctx.save();
  ctx.translate(x, y + 420 * (1 - up));
  ctx.scale(sx, sy);
  for (let i = 0; i <= bold; i++) type(ctx, text, i, 0, { ...style, color });
  ctx.restore();
}

/** Somebody with headphones in the little door, dark against the gold. raise 0..1 = his hand, wave = it swings */
function doorman(q, { w, h }, t, { raise = 0, wave = 0 }) {
  form(q, rect(-w / 2, -h, w / 2, 0), '#ffe7a6', orb(0, -0.55 * h, 0.72 * h, '#fffbe6', 1), sh(-w / 2, 0, -w * 0.2, 0, '#f0b54a', 0.7), sh(w / 2, 0, w * 0.2, 0, '#f0b54a', 0.7));
  form(q, [[-w / 2, -h], [w / 2, -h], [w * 0.3, -0.86 * h], [-w * 0.3, -0.86 * h]], '#f4c25c', sh(0, -h, 0, -0.84 * h, '#d8922e', 0.7));
  const dark = '#1b1a44';
  const tall = 138;
  const look = memo('s1a doorman', () => flatLook(dark));
  personF(q, 0, -4, tall, { t, look, hair: 'short', short: 1, arms: raise > 0.02 ? 'reach' : 'down', raise: 0.9 * raise + 0.1 * wave, lean: 6 * wave, l: 0, r: 0, shade: 0 });
  const top = -4 - 0.905 * tall;
  q.strokeStyle = dark;
  q.lineWidth = 2.6;
  q.beginPath();
  q.arc(0, top, 0.098 * tall, Math.PI * 1.02, Math.PI * 1.98);
  q.stroke();
  for (const one of [-1, 1]) form(q, (e) => e.ellipse(one * 0.094 * tall, top + 2, 3.6, 6.4, 0, 0, 7), dark);
}

/** The ladder out of the door: a folding one, down 0..1 = so much of it has unfolded */
function ladder(ctx, down) {
  if (down <= 0) return;
  const [top, foot, w0, w1] = [752, 985, 27, 40];
  const joints = 3; // it unfolds in three pieces
  const reach = down * joints;
  const y = (u) => mix(top, foot, u ** 1.12);
  const half = (u) => mix(w0, w1, u);
  const end = Math.min(1, Math.ceil(reach) / joints);
  const shown = [];
  for (let i = 0; i < joints; i++) {
    const share = s2(clamp(reach - i));
    if (share > 0) shown.push([i / joints, (i + share) / joints, share]);
  }
  const wood = (light) => mixHex('#b8721f', '#ffe9ae', light);
  for (const [a, b, share] of shown) {
    const kick = 26 * Math.sin(Math.PI * share);
    const side = (one) => [[960 + one * half(a), y(a)], [960 + one * (half(b) + kick), y(b)], [960 + one * (half(b) + kick - 6.5), y(b)], [960 + one * (half(a) - 5), y(a)]];
    for (let k = 0; k < 3; k++) {
      const u = mix(a, b, (k + 0.62) / 3);
      const hw = half(u) + kick * (u - a) * joints - 4;
      form(ctx, rect(960 - hw, y(u) - 2.6, 960 + hw, y(u) + 2.8), wood(0.8), sh(0, y(u) + 3, 0, y(u) - 1, '#8a5522', 0.8));
    }
    for (const one of [-1, 1]) form(ctx, side(one), wood(0.95), sh(960 + one * (half(b) + kick), 0, 960 + one * (half(a) - 5), 0, '#a8661f', 0.75));
  }
}

/**
 * 1.01 to 1.03. open 0..1 the little door · seam 0..1 it shows in his shell · light 0..1 the wedge of gold · down 0..1 the ladder · hand 0..1 the man, his 0..1 the giant
 * words [HUMAN, INSIDE] 0..1 · you(c) paints you · tag(c) paints the tag · wave −1..1
 */
export function humanInside(ctx, t, { open = 0, seam = 0, light = 0, down = 0, hand = 0, his = 0, wave = 0, text = [0, 0], you, tag, cam = { x: 0, y: 0, z: 1 } }) {
  const breath = osc(t, 3, 0.4);
  const shot = (depth, draw) => layer(ctx, cam, depth, draw);
  shot(0.25, (c) => c.drawImage(starSky(), -40, -24, W + 80, H + 48));
  shot(0.5, (c) => {
    bigWord(c, 'HUMAN', 62, 352, 660, P.cream, text[0]);
    bigWord(c, 'INSIDE', 1206, 352, 640, P.g3, text[1]);
  });
  shot(1, (c) => {
    const spot = bodyAt();
    const bx = 960;
    const base = 640 + LOW - (spot.chest.y * BODY) / 1000;
    const body = (key, only, more = {}) => c.drawImage(still(`bust ${key}`, (q) => giant(q, bx, base + (key === 'torso' ? 0 : SHRUG), BODY, { ...BUST, left: HANG, right: HANG, only, ...more })), 0, breath);
    const arm = { ...BUST, right: { mix: [HANG, RAISED, his] }, left: HANG };
    body('torso', ['torso']);
    body('left', ['left']);
    if (his <= 0) body('right', ['right']); else giant(c, bx, base + SHRUG + breath, BODY, { ...arm, right: { mix: [HANG, { ...RAISED, at: [306 + 16 * wave, -716, 210] }, his] }, only: ['right'] });
    const [hx, hy] = [960 - (spot.head.x * HEAD) / 1000, 222 - (spot.head.y * HEAD) / 1000];
    const nod = 1.5 * breath + 7 * light;
    form(c, (q) => q.ellipse(960, 388 + breath, 190, 26, 0, 0, 7), rgba('#101a5a', 0.75));
    c.drawImage(still('bust head', (q) => giant(q, hx, hy, HEAD, { ...BUST, only: ['head'], eyes: 1 })), osc(t, 3, 2), nod);
    if (light > 0) { // the gold falls down over his chest
      const wide = mix(0.4, 1, light);
      const [y0, y1] = [752 + breath, LEDGE + 4];
      const cone = (reach) => [[960 - 62, y0], [960 + 62, y0], [960 + reach, y1], [960 - reach, y1]];
      for (const [reach, colour, alpha] of [[430, '#f2b95a', 0.5], [330, '#ffd98a', 0.6], [190, '#fff0bd', 0.5]]) form(c, cone(reach * wide), null, sh(960, y0 - 40, 960, y0 + 330, colour, alpha * light, 1.4));
      halo(c, 960, 640, 330, P.g2, 0.42 * light, { grain: 0.4 });
    }
    chestDoor(c, CHEST.x, CHEST.y + breath, CHEST.w, { seam, open, light: Math.max(0.0, light), inside: (q, box) => doorman(q, box, t, { raise: hand, wave }), tone: undefined });
  });
  tag?.(ctx);
  shot(1.12, (c) => {
    c.drawImage(still('ledge', (q) => {
      form(q, rect(-60, LEDGE, W + 60, H + 60), '#0d1650', sh(0, LEDGE, 0, LEDGE + 130, '#2b49ab', 0.75), sh(0, H, 0, LEDGE + 70, '#070b30', 0.9));
      form(q, rect(-60, LEDGE, W + 60, LEDGE + 5), '#4f74d6');
    }, W, H), 0, 0);
    if (light > 0) inside(c, rect(-80, LEDGE, W + 80, H + 80), () => {
      const fan = (r0, r1) => [[960 - r0, LEDGE], [960 + r0, LEDGE], [960 + r1, H + 60], [960 - r1, H + 60]];
      form(c, fan(400, 1050), null, sh(960, LEDGE - 20, 960, H + 90, '#f2b95a', 0.75 * light, 1.5));
      form(c, fan(250, 560), null, sh(960, LEDGE - 20, 960, H + 40, '#ffe5a3', 0.85 * light, 1.5));
      form(c, [[948, 992], [972, 992], [1050, H + 60], [870, H + 60]], rgba('#0a1040', 0.82 * light)); // your shadow comes towards us
    });
    ladder(c, down);
    you?.(c);
  });
}

// ── 1.03: the brochure ──
/** Its cover, 540 × 1080: what everybody pictures. type false = too small to be read */
export const brochureCover = () => still('brochure cover', (c) => {
  form(c, rect(0, 0, 540, 1080), '#1a3796', orb(270, 640, 430, '#4d78ea', 0.8), sh(0, 1080, 0, 700, '#0d1c5c', 0.9));
  form(c, [[190, 0], [330, 0], [500, 900], [40, 900]], null, sh(270, 0, 270, 980, '#ffe3a0', 0.6));
  form(c, (q) => q.ellipse(270, 900, 220, 46, 0, 0, 7), '#ffe3a0', sh(480, 0, 260, 0, '#d99a45', 0.7));
  dishwasher(c, 270, 900, 330, { yaw: 0.35 });
  type(c, 'HOME', 270, 190, { size: 150, align: 'center' });
  type(c, 'ROBOT', 270, 330, { size: 150, align: 'center', color: P.g2 });
}, 540, 1080);

/** You turn away from the ladder and read. turned 0 = your back … 1 = you face us and hold the brochure */
export function reader(ctx, x, y, h, t, { turned = 0, ...light }) {
  const more = { t, ...WHO.you, ...light };
  if (turned < 0.4) return personT(ctx, x, y, h, { ...more, u: 1 - turned / 0.4, back: 1, side: 1 });
  if (turned < 0.72) return personT(ctx, x, y, h, { ...more, u: (turned - 0.4) / 0.32, side: 1 });
  personF(ctx, x, y, h, {
    ...more, arms: 'carry', hold: s2(lin(0.72, 1, turned)), nod: -0.6 * lin(0.8, 1, turned), loadW: 190,
    load: (c, lx, ly) => c.drawImage(brochureCover(), lx - 95, ly - 150, 190, 270),
  });
}
/** Where the brochure is, for the way into it: [x, y, w, h] in px */
export const brochureAt = (x, y, h) => { const k = h / 1000; return [x - 95 * k, y - 844 * k, 190 * k, 270 * k]; };

/** One picture on its own canvas, to be folded, bent or cut. name = which of them, a new one per frame would fill the memory */
export function onPage(name, draw) {
  const [sheet, c] = page(`s1a ${name}`);
  c.save();
  draw(c);
  c.restore();
  return sheet;
}

// ── 1.04, 1.05: the show ──
/**
 * A dishwasher on the floor point (x, y), h px high. yaw = radians it is turned · screen(c) paints on its display, 150 × 56 units · foam 0..1 = foam swells out of its seal ·
 * front(c) paints on its door, origin in the middle of the door, 520 × 560 units · warm 0..1 = light of a warm room
 */
export function dishwasher(ctx, x, y, h, { yaw = 0, screen = null, front = null, l = 1, r = 0.2, colours = ['#8590cf', '#dfe4f7', '#ffffff'], panel = '#b9c2ea' } = {}) {
  const [half, tall, tilt] = [300, 820, 0.16];
  const [cos, sin] = [Math.cos(yaw), Math.sin(yaw)];
  const see = (X, Y, Z) => [X * cos + Z * sin, -Y - (Z * cos - X * sin) * tilt];
  const [shade, body, lit] = colours;
  scaled(ctx, x, y, h / tall, (c) => {
    const quad = (...points) => points.map((p) => see(...p));
    const flank = sin > 0 ? half : -half; // the side that we see beside its front
    if (Math.abs(sin) > 0.02) {
      const line = quad([flank, 0, -half], [flank, tall, -half], [flank, tall, half], [flank, 0, half]);
      form(c, line, mixHex(body, shade, sin > 0 ? 0.75 : 0.35), sh(...see(flank, 0, 0), ...see(flank, tall * 0.8, 0), mixHex(shade, '#16246e', 0.4), 0.7));
    }
    form(c, quad([-half, tall, -half], [half, tall, -half], [half, tall, half], [-half, tall, half]), lit);
    const [o, a, b] = [see(-half, tall, -half), see(-half + 1, tall, -half), see(-half, tall - 1, -half)];
    c.save();
    c.transform(a[0] - o[0], a[1] - o[1], b[0] - o[0], b[1] - o[1], o[0], o[1]);
    form(c, rect(0, 0, 600, tall), body, sh(0, 0, 200, 60, lit, 0.9 * l), sh(600, tall, 260, 300, shade, 0.85 * (1 - 0.6 * r)));
    form(c, rect(24, 748, 576, 820), '#27337f', sh(0, 748, 0, 790, '#101a55', 0.9));
    form(c, rect(0, 0, 600, 118), panel, sh(0, 0, 0, 90, lit, 0.7), sh(600, 60, 300, 60, shade, 0.6));
    form(c, (q) => q.roundRect(400, 32, 158, 58, 8), '#0d1750', sh(400, 32, 470, 70, '#2a45a8', 0.7));
    if (screen) inside(c, (q) => q.roundRect(400, 32, 158, 58, 8), (q) => { q.translate(479, 61); screen(q); });
    for (let i = 0; i < 3; i++) form(c, (q) => q.arc(64 + i * 52, 61, 15, 0, 7), i ? '#eef1fd' : '#2450b8', sh(52 + i * 52, 46, 68 + i * 52, 68, '#ffffff', 0.7), sh(80 + i * 52, 78, 60 + i * 52, 60, shade, 0.7));
    form(c, rect(0, 118, 600, 124), mixHex(shade, '#16246e', 0.6));
    form(c, (q) => q.roundRect(34, 146, 532, 580, 16), null, sh(34, 146, 260, 330, lit, 0.75 * l), sh(566, 726, 330, 440, shade, 0.7));
    form(c, (q) => q.roundRect(110, 172, 380, 30, 15), '#a7b1e2', sh(0, 170, 0, 190, '#ffffff', 0.9), sh(0, 206, 0, 190, '#4c59a8', 0.8));
    if (front) { c.translate(300, 460); front(c); }
    c.restore();
  });
}

/**
 * The product sign, as on every new machine: enamel, three words, one bar each. (x, y) = its middle, w = its width, it is .62 w high.
 * grown = [0..1, 0..1, 0..1] = the bars · words 0..1 each stand with them · colours = the three bars · peel 0..1 = the lower right corner comes off the wall, for 5.50
 */
export const SIGN_RATIO = 0.62;
export const SIGN_WORDS = ['WASHES', 'FOLDS', 'SCRUBS'];
const SIGN_COLOURS = ['#2450b8', '#7a5cc8', '#f2a63a'];
/** The three bars in units of the sign (100 wide, origin in its middle): [x, y, w, h] */
const signBar = (i, u = 1) => [-2, -20.5 + i * 16.4, 44 * u, 8.6];
export function productSign(ctx, x, y, w, { grown = [1, 1, 1], colours = SIGN_COLOURS, peel = 0 } = {}) {
  scaled(ctx, x, y, w / 100, (c) => {
    const cut = 34 * peel;
    const plateOf = (q) => { q.moveTo(-48, -31); q.lineTo(48, -31); q.quadraticCurveTo(50, -31, 50, -29); q.lineTo(50, 31 - cut); q.lineTo(50 - 1.2 * cut, 31); q.lineTo(-48, 31); q.quadraticCurveTo(-50, 31, -50, 29); q.lineTo(-50, -29); q.quadraticCurveTo(-50, -31, -48, -31); q.closePath(); };
    c.save(); c.translate(0.9, 1.5); form(c, plateOf, rgba('#16246e', 0.45)); c.restore();
    form(c, plateOf, P.cream, sh(-50, -31, -10, 0, '#ffffff', 0.7), sh(50, 31, 10, 0, '#c3c9e8', 0.75), (q) => {
      q.strokeStyle = '#2450b8';
      q.lineWidth = 0.9;
      q.beginPath();
      q.roundRect(-47.4, -28.4, 94.8, 56.8, 1.6);
      q.stroke();
      SIGN_WORDS.forEach((word, i) => {
        const [bx, by, bw, bh] = signBar(i);
        type(q, word, -42.5, by + 7.3, { size: 8.4, font: 'sans', weight: 700, sp: 0.3, color: '#16246e' });
        form(q, (e) => e.roundRect(bx, by, bw, bh, 1.4), '#d5daf0');
        if (grown[i] > 0.01) form(q, (e) => e.roundRect(bx, by, Math.max(2.8, bw * grown[i]), bh, 1.4), colours[i], sh(0, by, 0, by + 5, '#ffffff', 0.35));
      });
    });
    if (peel > 0.01) form(c, [[50, 31 - cut], [50 - 1.2 * cut, 31], [50 - 1.05 * cut, 31 - 1.1 * cut]], '#b9c2ea', sh(50 - 1.05 * cut, 31 - 1.1 * cut, 50 - 0.5 * cut, 31 - 0.5 * cut, '#ffffff', 0.8));
  });
}
/** Its bars in px, for the way into the scale of 1.06 */
export const signBars = (x, y, w) => [0, 1, 2].map((i) => { const k = w / 100; const [a, b, c, d] = signBar(i); return [x + a * k, y + b * k, c * k, d * k, SIGN_COLOURS[i]]; });

const folds = (c, x0, x1, y0, y1, n, [dark, mid, lit], seed = 1) => {
  form(c, rect(x0, y0, x1, y1), mid);
  const w = (x1 - x0) / n;
  for (let i = 0; i < n; i++) {
    const x = x0 + i * w;
    form(c, rect(x, y0, x + w + 1, y1), null, sh(x + w, 0, x + 0.35 * w, 0, dark, 0.95), sh(x, 0, x + (0.3 + 0.1 * Math.sin(i * seed)) * w, 0, lit, 0.7));
  }
};
/** A polishing cloth under a hand, wrung a little by the turn a */
function cloth(c, x, y, size, a) {
  const points = [[-1.05, -0.5], [-0.3, -0.72], [0.55, -0.6], [1.1, -0.15], [0.95, 0.5], [0.3, 0.78], [-0.45, 0.62], [-1, 0.35]].map(([px, py], i) => [x + size * (px + 0.08 * Math.sin(2 * a + i * 2)), y + size * (py + 0.07 * Math.cos(2 * a + i * 1.7))]);
  form(c, even(points.map(([px, py]) => [px + 7, py + 9]), 60), rgba('#16246e', 0.4));
  form(c, even(points, 60), '#3b66e0', sh(x - size, y - size, x, y, '#9db8ff', 0.9), sh(x + size, y + size, x, y, '#1a348f', 0.8));
}
const SHOW = { x: 1310, y: 828, h: 560 }; // the machine on its turntable
const backdrop = () => still('show backdrop', (c) => {
  folds(c, -80, W + 80, -40, 760, 19, ['#101f73', '#2243b4', '#4a72e6'], 2);
  form(c, rect(-80, -40, W + 80, 760), null, sh(0, -40, 0, 420, '#0a1450', 0.8), orb(SHOW.x, 560, 620, '#6f95ff', 0.55));
  // the floor of the stage, boards run away to the right
  form(c, rect(-80, 700, W + 80, 1160), '#2a49a8', orb(SHOW.x, 850, 760, '#86a4f2', 0.8), sh(-80, 0, 700, 0, '#0f1d66', 0.9), sh(0, 1160, 0, 930, '#0b1650', 0.9));
  c.save();
  c.strokeStyle = rgba('#0d1a5e', 0.55);
  c.lineWidth = 3;
  for (let i = -14; i < 26; i++) { c.beginPath(); c.moveTo(1500 + (i * 190 - 1500) * 0.42, 700); c.lineTo(i * 190 - 420, 1160); c.stroke(); }
  c.restore();
  form(c, rect(-80, 696, W + 80, 706), '#7d9bf0', sh(-80, 0, 900, 0, '#1b3796', 1));
});
const wing = () => still('show wing', (c) => {
  folds(c, 0, 430, 0, H + 80, 5, ['#060c34', '#101f6b', '#2b49b4'], 3);
  form(c, rect(400, 0, 436, H + 80), '#8fb0ff', sh(400, 0, 430, 0, '#2b49b4', 1));
}, 440, H + 80);

/**
 * 1.04, 1.05: a show for a better dishwasher, seen from the wings. on = seconds since the lamp went on · polish = turns of its hand · sign = grown bars or null · stick 0..1 = the sign sits on the door
 * near 0..1 = the camera goes to the sign · you(c)
 */
export function theShow(ctx, t, { lampOn = 1, yaw = 0.3, polish = 0, sign = [0, 0, 0], stick = 0, near = 0, letters = 1 }) {
  const cam = showCam(near, t);
  layer(ctx, cam, 0.82, (c) => {
    c.drawImage(backdrop(), 0, 0);
    // letters of lamps on ropes
    scaled(c, 700, 330, 1, (q) => {
      q.transform(1, -0.055, 0, 1, 0, 0);
      const sway = osc(t, 5, 1.2);
      q.translate(sway, 0);
      for (const x of [-270, 270]) form(q, rect(x - 2, -420, x + 2, -128), '#0a1450');
      halo(q, 0, -20, 520, '#ffd27a', 0.42 * letters, { flat: 0.7 });
      for (const [text, y] of [['HOME', 0], ['ROBOT', 175]]) {
        type(q, text, 7, y + 8, { size: 215, align: 'center', color: '#0a1450' });
        type(q, text, 0, y, { size: 215, align: 'center', color: mixHex('#7f8fd8', '#ffe9b4', step16(letters)) });
      }
    });
  });
  layer(ctx, cam, 1, (c) => {
    const { x, y, h } = SHOW;
    if (lampOn > 0) form(c, [[930, -80], [1010, -80], [x + 440, y + 6], [x - 440, y + 6]], null, sh(970, -80, x, y + 330, '#fff0c4', 0.62 * lampOn, 1.5));
    // the turntable
    for (const [dy, colour] of [[34, '#0c1858'], [0, '#5d7fe6']]) form(c, (q) => q.ellipse(x, y + dy, 450, 104, 0, 0, 7), colour, ...(dy ? [sh(x - 450, 0, x, 0, '#3a5cc8', 0.9)] : [orb(x - 60, y - 10, 440, '#ffedc0', 0.95 * lampOn)]));
    c.save();
    c.strokeStyle = rgba('#2443ad', 0.6);
    c.lineWidth = 4;
    for (let i = 0; i < 12; i++) { const a = yaw + (i * Math.PI) / 6; c.beginPath(); c.moveTo(x + 390 * Math.cos(a), y + 90 * Math.sin(a)); c.lineTo(x + 440 * Math.cos(a), y + 101 * Math.sin(a)); c.stroke(); }
    c.restore();
    form(c, (q) => q.ellipse(x + 90, y + 12, 300, 52, 0.06, 0, 7), rgba('#122063', 0.75));
    dishwasher(c, x, y, h, {
      yaw, l: 1, r: 0.35, screen: (q) => { for (let i = 0; i < 4; i++) form(q, (e) => e.arc(-45 + i * 30, 0, 7, 0, 7), Math.floor(t * 3) % 4 === i ? P.c1 : '#31509f'); },
      front: stick > 0 ? (q) => productSign(q, 0, 20 - 60 * (1 - stick), 500 * mix(1.12, 1, stick), { grown: sign }) : null,
    });
    // its two padded arms, the same as his
    const him = { yaw: -yaw * 57, l: 1, r: 0.4, shade: 0.45, light: '#fff0c8', far: 2600 };
    const a = polish * 2 * Math.PI;
    const rub = { at: [96 + 74 * Math.sin(a), -560 - 34 * Math.cos(2 * a), 352], fingers: [-0.5, 0.85, 0.05], palm: [0, 0, -1], elbow: [1, -0.25, 0.3], hand: 'flat' };
    const pat = { at: [250, -640 + 10 * Math.sin(a), 270], fingers: [-0.35, -0.3, 1], palm: [-0.3, -1, 0], elbow: [1, 0.35, 0.1], hand: 'open' };
    const [k, ground] = [830, y + 178];
    const { palm } = giantAt(x, ground, k, { ...him, left: pat, right: rub }).hands.right;
    cloth(c, palm[0], palm[1] + 14, 78, a);
    giant(c, x, ground, k, { ...him, left: pat, right: rub, only: ['left', 'right'] });
  });
  layer(ctx, cam, 1.12, (c) => {
    form(c, [[500, 1010], [590, 1010], [520, 1130], [330, 1130]], rgba('#0a1450', 0.55));
    personF(c, 548, 1030, 330, { t, ...WHO.you, back: 1, turn: 0.35, arms: 'carry', hold: 1, l: 0.25, r: 1, shade: 0.45 });
  });
  layer(ctx, cam, 1.25, (c) => {
    c.drawImage(wing(), -120 + osc(t, 4, 3), -40);
  });
  return cam;
}
export const showCam = (near, t) => ({ x: mix(0, 380, near) + osc(t, 3, 5), y: mix(0, 70, near), z: mix(1, 1.75, near) });
/** The three bars on the sign as they stand in the picture right now, as outlines of four points */
export function barsOnScreen(near, yaw, t) {
  const cam = showCam(near, t);
  const k = SHOW.h / 820;
  const [cos, sin] = [Math.cos(yaw), Math.sin(yaw)];
  const see = (u, v) => [
    W / 2 + cam.z * (SHOW.x + k * (u * cos - 300 * sin) - W / 2 - cam.x),
    H / 2 + cam.z * (SHOW.y + k * (-360 + 300 * cos * 0.16 + u * sin * 0.16 + v) - H / 2 - cam.y),
  ];
  return signBars(0, 20, 500).map(([x, y, w, h]) => [see(x, y), see(x + w, y), see(x + w, y + h), see(x, y + h)]);
}

// ── 1.06: the picture of warmth ──
const HEAT = [[0, '#0b1660'], [0.16, '#17309c'], [0.32, '#2c5be0'], [0.48, '#6f58d2'], [0.6, '#b27fd0'], [0.74, '#f2a63a'], [0.88, '#ffd98a'], [1, '#fff6d8']];
export const heat = (u) => {
  const v = clamp(u);
  const i = Math.max(1, HEAT.findIndex(([edge]) => edge >= v));
  return mixHex(HEAT[i - 1][1], HEAT[i][1], lin(HEAT[i - 1][0], HEAT[i][0], v));
};
/** Warmth that spreads from a spot, in the bands of a heat camera. value(share of the radius 0..1) → 0..1 */
function warmth(c, x, y, r, value, bands = 15) {
  const g = c.createRadialGradient(x, y, 0, x, y, Math.max(1, r));
  for (let i = 0; i < bands; i++) {
    const colour = heat(value((i + 0.5) / bands));
    g.addColorStop(i / bands, colour);
    g.addColorStop((i + 0.72) / bands, colour);
  }
  return g;
}
/** draw(c) as one flat shape, filled with paint(c) */
function heated(ctx, name, draw, paint) {
  ctx.drawImage(onPage(name, (c) => {
    draw(c);
    c.globalCompositeOperation = 'source-atop';
    paint(c);
    c.globalCompositeOperation = 'source-over';
  }), 0, 0);
}
export const SCALE = { x: 500, y: 70, w: 920, h: 34 };
const heatRoom = () => still('heat room', (c) => {
  c.drawImage(memo('s1a heat wall', () => plate(W, H, (x, y) => clamp(0.32 + 0.3 * Math.exp(-(((x - 1250) / 560) ** 2) - ((y - 560) / 420) ** 2) + 0.1 * Math.sin(x / 260) * Math.cos(y / 190)), [[0, '#080f48'], [0.5, '#122680'], [1, '#2347b4']], { grain: 0.2, seed: 8 })), 0, 0);
  form(c, rect(0, 862, W, H), '#0b1660', sh(0, 862, 0, 990, '#2447b4', 0.7));
  c.strokeStyle = rgba('#8fb0ff', 0.75);
  c.lineWidth = 5;
  for (const [x, y, sx, sy] of [[54, 54, 1, 1], [W - 54, 54, -1, 1], [54, H - 54, 1, -1], [W - 54, H - 54, -1, -1]]) { c.beginPath(); c.moveTo(x + 70 * sx, y); c.lineTo(x, y); c.lineTo(x, y + 70 * sy); c.stroke(); }
});
/** machine 0..1 = the dishwasher runs hot · felt 0..1 = the warmth has gone from the chest into the fingertips · pan px · scale = with the scale on top */
export function heatPicture(ctx, t, { machine = 1, felt = 0, pan = 0, zoom = 1, scale = 1, place = 0 }) {
  const cam = { x: pan, y: 0, z: zoom };
  layer(ctx, { ...cam, x: pan * 0.4 }, 0.6, (c) => c.drawImage(heatRoom(), -60, -34, W + 120, H + 68));
  const cold = (r) => 0.33 - 0.1 * r;
  const figure = (c, name, x, h, share, turn) => {
    const [cx, cy] = [x, 866 - 0.66 * h];
    if (share > 0) halo(c, cx, cy, 0.75 * h * share, '#ffb84a', 0.5 * share, { grain: 0.5 });
    const reach = h * 0.98 * share;
    heated(c, name, (q) => personF(q, x, 866, h, { t, look: flatLook('#ffffff'), hair: 'bob', arms: 'down', turn, lean: osc(t, 4, x), nod: 0.35 * share, l: 0, r: 0, shade: 0 }), (q) => {
      q.fillStyle = warmth(q, x, cy, 0.7 * h, cold);
      q.fillRect(x - h, 866 - 1.2 * h, 2 * h, 1.3 * h);
      if (share > 0) {
        const beat = 0.03 * Math.sin(t * 5);
        q.fillStyle = warmth(q, cx, cy, reach, (r) => mix(1 + beat, 0.36, r ** 1.7 * (1.25 - 0.12 * share)) );
        q.beginPath(); q.arc(cx, cy, reach, 0, 7); q.fill();
      }
    });
  };
  const at = (draw) => layer(ctx, cam, 1, draw);
  at((c) => { // left: only the machine gets warm
    const [x, h] = [420, 470];
    if (machine > 0) halo(c, x, 640, 420 * machine, '#ffae3c', 0.4 * machine, { grain: 0.5 });
    heated(c, 'heat machine', (q) => form(q, (e) => e.roundRect(x - 0.37 * h, 866 - h, 0.74 * h, h, 10), '#fff'), (q) => {
      const beat = 0.04 * Math.sin(t * 2.4);
      q.fillStyle = warmth(q, x, 662, mix(120, 400, machine), (r) => mix(0.35, mix(0.98 + beat, 0.34, r ** 1.3), machine));
      q.fillRect(x - h, 300, 2 * h, 700);
      q.strokeStyle = rgba('#fff9e6', 0.9 * machine);
      q.lineWidth = 7;
      for (const y of [610, 760]) {
        q.beginPath(); q.moveTo(x - 130, y + 34); q.lineTo(x + 130, y + 34); q.stroke();
        for (let i = 0; i < 6; i++) { q.beginPath(); q.ellipse(x - 105 + i * 42, y - 8 + 2 * Math.sin(t * 9 + i), 13, 36, 0.16, 0, 7); q.stroke(); }
      }
      q.fillStyle = heat(0.24); q.fillRect(x - h, 866 - h, 2 * h, 54);
    });
  });
  at((c) => figure(c, 'heat you', 742, 560, 0, -0.5));
  at((c) => { // right: somebody is in there
    const [x, h] = [1590, 730];
    const pose = { yaw: -34, turn: -0.2, nod: -0.4, bow: 0.12, t, left: { at: [120, -560, 330], fingers: [-0.3, -0.1, 1], palm: [-0.2, -1, 0.1], elbow: [0.8, 1, -0.4], hand: 'open' } };
    const him = giantAt(x, 872, h, pose);
    const on = s2(place);
    halo(c, him.chest.x, him.chest.y, 330, '#ffb84a', 0.5 * on, { grain: 0.5 });
    heated(c, 'heat giant', (q) => giant(q, x, 872, h, { ...pose, mode: 'flat', tint: '#ffffff' }), (q) => {
      q.fillStyle = warmth(q, him.chest.x, him.chest.y, 560, (r) => mix(0.3, mix(0.97 + 0.03 * Math.sin(t * 5), 0.27, clamp(r * 1.7) ** 0.8), on));
      q.fillRect(900, 0, 1200, H);
      for (const one of ['left', 'right']) { const [px, py] = him.hands[one].palm; const g = q.createRadialGradient(px, py, 0, px, py, 105); g.addColorStop(0, rgba(heat(0.86), on)); g.addColorStop(0.55, rgba(heat(0.68), 0.9 * on)); g.addColorStop(1, rgba(heat(0.45), 0)); q.fillStyle = g; q.fillRect(px - 105, py - 105, 210, 210); }
    });
    for (const [ex, ey] of him.eyes) { halo(c, ex, ey, 60, '#ffd98a', 0.9 * on); form(c, (q) => q.arc(ex, ey, 11, 0, 7), mixHex(heat(0.3), '#fff6d8', step16(on))); }
  });
  at((c) => figure(c, 'heat customer', 1180, 560, felt, 0.5));
  if (scale > 0) heatScale(ctx, scale);
}
export function heatScale(ctx, a = 1) {
  const { x, y, w, h } = SCALE;
  const g = ctx.createLinearGradient(x, 0, x + w, 0);
  for (let i = 0; i <= 12; i++) g.addColorStop(i / 12, heat(0.2 + 0.8 * (i / 12)));
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, (c) => c.roundRect(x, y, w, h, 8), g);
  type(ctx, 'COLD', x - 26, y + 28, { size: 32, font: 'sans', weight: 700, sp: 2, align: 'right', color: '#9db8ff' });
  type(ctx, 'WARM', x + w + 26, y + 28, { size: 32, font: 'sans', weight: 700, sp: 2, color: P.g1 });
  ctx.restore();
}
/** Where the three bars become parts of the scale, as outlines of four points */
export const scaleParts = () => [0, 1, 2].map((i) => { const { x, y, w, h } = SCALE; const [a, b] = [x + (i * w) / 3, x + ((i + 1) * w) / 3]; return rect(a, y, b, y + h); });

// ── 1.07 to 1.14: the other bath, petrol tiles, light from a window in the roof ──
export const SEA = { dark: '#06303f', deep: '#0b4a5c', base: '#16788c', lit: '#4fc0c8', pale: '#a9dfe0', joint: '#083a49', white: '#eef7f6', shade: '#5fa3b4' };
/** A wall of glazed tiles, flat. size = px of one tile, light(x, y) 0..1 */
export function tileWall(c, x0, y0, x1, y1, size, light, { seed = 5, tones = [SEA.deep, SEA.base, SEA.lit], joint = SEA.joint, gap = 0.035, cut = 0 } = {}) {
  form(c, rect(x0, y0, x1, y1), joint);
  const random = prng(seed);
  for (let y = y0; y < y1; y += size) for (let x = x0 - cut; x < x1; x += size) {
    const g = clamp(light(x + size / 2, y + size / 2) + 0.12 * (random() - 0.5));
    const tone = g < 0.5 ? mixHex(tones[0], tones[1], g * 2) : mixHex(tones[1], tones[2], g * 2 - 1);
    const [a, b, d] = [x + gap * size, y + gap * size, size * (1 - 2 * gap)];
    form(c, (q) => q.roundRect(a, b, d, d, 0.05 * size), tone, sh(a, b, a + 0.5 * d, b + 0.6 * d, mixHex(tone, '#ffffff', 0.35), 0.35 + 0.4 * g), sh(a + d, b + d, a + 0.55 * d, b + 0.5 * d, mixHex(tone, SEA.dark, 0.6), 0.5));
  }
}
/** Tiles on a floor in perspective: S = stage(), one unit = one metre */
export function tileFloor(c, S, { x0, x1, z0, z1, size = 0.3, light, tones = [SEA.deep, SEA.base, SEA.lit], joint = SEA.joint, seed = 9 }) {
  const quad = (a, b, m, n) => [S.pt(a, 0, m), S.pt(b, 0, m), S.pt(b, 0, n), S.pt(a, 0, n)];
  form(c, quad(x0, x1, z0, z1), joint);
  const random = prng(seed);
  for (let z = z1 - size; z >= z0 - 1e-6; z -= size) for (let x = x0; x < x1; x += size) {
    const g = clamp(light(x + size / 2, z + size / 2) + 0.12 * (random() - 0.5));
    const tone = g < 0.5 ? mixHex(tones[0], tones[1], g * 2) : mixHex(tones[1], tones[2], g * 2 - 1);
    const m = 0.03 * size;
    const line = quad(x + m, x + size - m, z + m, z + size - m);
    form(c, line, tone, sh(line[3][0], line[3][1], line[1][0], line[1][1], mixHex(tone, '#ffffff', 0.4), 0.3 + 0.4 * g));
  }
}
/** The strip the brush cleans, u 0..1 from the front of the bowl to the back, in units of the toilet */
const STRIP = spline([[404, -500], [340, -430], [210, -384], [60, -372], [-90, -392], [-220, -420]], 100);
export const stripAt = (u) => { const i = clamp(u) * 99; const k = Math.floor(i); const [a, b] = [STRIP[k], STRIP[Math.min(100, k + 1)]]; return [mix(a[0], b[0], i - k), mix(a[1], b[1], i - k)]; };
/** The toilet from the side, its bowl to the right. (x, y) = the floor under it, k = px per unit, 1000 units = up to the lid. clean 0..1 = the strip that shines already, spot [x, y] = the round patch of sun, in units */
export function toilet(ctx, x, y, k, { clean = 0, spot = null, flip = false } = {}) {
  scaled(ctx, x, y, k, (c) => {
    const [white, shade, deep] = [SEA.white, '#8cc3cd', '#2f7f92'];
    form(c, (q) => q.roundRect(-430, -1010, 230, 450, 26), '#c3e0e2', sh(-430, -1000, -260, -800, white, 0.95), sh(-200, -560, -330, -760, deep, 0.7));
    form(c, (q) => q.roundRect(-450, -1046, 272, 52, 18), white, sh(-180, 0, -330, 0, shade, 0.8));
    form(c, (q) => q.roundRect(-330, -1072, 46, 28, 8), '#8fb6c4', sh(-330, 0, -300, 0, '#ffffff', 0.9));
    form(c, (q) => blob(q, [[-196, -590], [-190, -1010], [-160, -1086], [-128, -1000], [-136, -590]]), '#d5ebec', sh(-196, 0, -140, 0, white, 0.9), sh(-120, 0, -150, 0, shade, 0.9));
    const bowl = (q) => { q.moveTo(-330, -585); q.lineTo(430, -585); q.bezierCurveTo(452, -430, 330, -300, 190, -250); q.bezierCurveTo(118, -222, 124, -120, 172, 0); q.lineTo(-250, 0); q.bezierCurveTo(-196, -150, -330, -300, -330, -585); q.closePath(); };
    form(c, bowl, '#9fcdd4', sh(-460, -300, 60, -200, '#d9efee', 0.75), sh(260, 0, 30, -260, deep, 0.75), sh(440, -300, 210, -420, '#5fa3b4', 0.85), (q) => {
      // the dull film, and the one strip in it that shines
      if (clean > 0) {
        const line = Array.from({ length: 41 }, (_, i) => stripAt((clean * i) / 40));
        q.save();
        q.lineCap = 'round';
        for (const [w, colour] of [[78, rgba('#ffffff', 0.35)], [62, '#fbfffb']]) { q.strokeStyle = colour; q.lineWidth = w; q.beginPath(); trace(q, line, false); q.stroke(); }
        q.restore();
      }
      if (spot) sunSpot(q, spot[0], spot[1], 96);
    });
    form(c, (q) => q.roundRect(-340, -636, 792, 62, 31), white, sh(0, -570, 0, -606, shade, 0.95), sh(452, 0, 330, 0, '#8cc3cd', 0.7));
    if (spot) inside(c, (q) => q.roundRect(-340, -636, 792, 62, 31), (q) => sunSpot(q, spot[0], spot[1], 96));
    form(c, rect(-336, -578, 436, -570), rgba(deep, 0.6));
  }, 0, flip);
}
/** The round patch of sun from the window in the roof */
export function sunSpot(c, x, y, r, squash = 1) {
  form(c, (q) => q.ellipse(x, y, r, r * squash, 0, 0, 7), '#ffe9a8', orb(x, y, r * 1.05, '#fffdf0', 1));
}

/** Dust that floats in a shaft of light, n specks in the box */
export function motes(ctx, t, [x0, y0, x1, y1], n = 26, colour = '#fff6d8', seed = 3) {
  const random = prng(seed);
  for (let i = 0; i < n; i++) {
    const [px, py, speed, size, phase] = [random(), random(), 0.012 + 0.02 * random(), 1.4 + 2.6 * random() ** 3, 6.3 * random()];
    const y = (py + t * speed) % 1;
    form(ctx, (c) => c.arc(mix(x0, x1, px) + 16 * Math.sin(t * 0.6 + phase), mix(y0, y1, y), size, 0, 7), rgba(colour, 0.7 * Math.sin(Math.PI * y)));
  }
}
const BATHFLOOR = () => memo('s1a bath floor stage', () => stage({ x: 0, h: 0.55, d: 3.4, yh: 860, f: 1500, cx: 960 }));
const seaRoom = () => still('sea room', (c) => {
  const S = BATHFLOOR();
  const beam = (x, y) => Math.exp(-(((x - 560 - (y - 200) * 0.05) / 420) ** 2)) * (0.55 + 0.35 * (1 - y / 900));
  tileWall(c, -120, -44, W + 120, 940, 122, (x, y) => 0.3 + 0.62 * beam(x, y) + 0.12 * (1 - Math.abs(x - 1300) / 900));
  form(c, rect(-120, 928, W + 120, H + 60), SEA.dark);
  tileFloor(c, S, { x0: -6, x1: 6, z0: -2.4, z1: 6.6, size: 0.6, light: (x, z) => 0.25 + 0.65 * Math.exp(-(((x + 0.9) / 1.3) ** 2) - ((z + 0.2) / 2.4) ** 2) });
  form(c, rect(-120, 916, W + 120, 936), '#d8efec', sh(0, 940, 0, 920, SEA.shade, 0.9));
  // the window in the roof
  form(c, [[520, -60], [1010, -60], [940, 46], [560, 46]], '#e9fff5', sh(520, 0, 700, 0, '#fff3c4', 0.9));
  form(c, [[752, -60], [772, -60], [764, 46], [746, 46]], SEA.deep);
  form(c, [[560, 46], [940, 46], [952, 62], [548, 62]], '#cfeee9');
});
/**
 * 1.07, 1.08: the toilet in front of us like a monument, behind it he bends and scrubs. clean, spot as in toilet() · rub = seconds of his work · letters 0..1 = A LATER VISIT stands on the tiles
 */
export const LOO = { x: 520, y: 1012, k: 0.98 };
export function laterVisit(ctx, t, { clean = 0, spot = null, rub = 0, letters = 0, cam = { x: 0, y: 0, z: 1 }, arm = true }) {
  layer(ctx, cam, 0.85, (c) => {
    c.drawImage(seaRoom(), 0, 0);
    if (letters > 0) for (const [line, y, from] of [['A LATER', 196, 0], ['VISIT', 318, 0.35]]) {
      const u = xo(lin(from, from + 0.65, letters));
      inside(c, rect(1380, y - 120, 1990, y + 22), (q) => type(q, line, 1436, y + 130 * (1 - u), { size: 122, color: P.cream }));
    }
    form(c, [[560, 50], [940, 50], [1060, 960], [150, 960]], null, sh(660, 40, 560, 1010, '#fff3c8', 0.5, 1.6));
  });
  motes(ctx, t, [240, 60, 900, 900], 34);
  layer(ctx, cam, 1, (c) => {
    const [bx, by] = stripAt(clean);
    const stroke = 26 * Math.sin(rub * 9.4);
    const [hx, hy] = [LOO.x + LOO.k * bx + 0.6 * stroke, LOO.y + LOO.k * by - 0.35 * stroke];
    const [gx, gy, h] = [1236, 962, 1190];
    const grip = [hx + 255, hy + 118];
    const him = {
      yaw: -62, bow: 0.86 + 0.012 * Math.sin(rub * 9.4), crouch: 0.3, nod: 0.25, turn: 0.18, eyes: 1, l: 1, r: 0.25, shade: 0.5, light: '#fff3cf', t,
      right: { on: [(grip[0] - gx) / (h / 1000), (grip[1] - gy) / (h / 1000), 330], fingers: [-0.2, 0.9, 0.2], palm: [-0.2, 0, -1], elbow: [0.9, 0.5, 0.6], hand: 'fist', holds: (q) => brush(q, 0, -92, 318, { roll: -90, l: 1, r: 0.5 }) },
      left: { to: [-250, -330, 260], fingers: [0.2, 0.7, 0.6], palm: [0.2, 0.9, 0], hand: 'rest' },
    };
    form(c, (q) => q.ellipse(gx + 130, gy + 8, 330, 26, 0, 0, 7), rgba(SEA.dark, 0.7));
    giant(c, gx, gy, h, { ...him, only: ['head', 'torso', 'legs', 'left'] });
    form(c, (q) => q.ellipse(LOO.x + 40, LOO.y + 2, 330, 24, 0, 0, 7), rgba(SEA.dark, 0.8));
    toilet(c, LOO.x, LOO.y, LOO.k, { clean, spot });
    if (arm) giant(c, gx, gy, h, { ...him, only: ['right'] });
  });
}

const D = Math.PI / 180;
/** Lengths on the brush for a hand of size 1: from the grip to the middle of its head, to the end of the bare handle, size of the head alone */
const [TO_HEAD, TO_END, HEAD_SIZE] = [1.55, 1.315, 0.5475];
/** Where hand() has to stand and how it has to be rolled, so that the brush in it points along `angle` (radians) and the middle of its head lies at `tip` (end: true = the end of the bare handle) */
function brushHand([x, y], angle, size, { yaw = 180, end = false }) {
  const base = { kind: 'robot', pose: ROBOT.grip, yaw, roll: 0 };
  const roll = (angle - handAt(0, 0, size, base).grip.angle) / D;
  const { grip } = handAt(0, 0, size, { ...base, roll });
  const long = (end ? TO_END : TO_HEAD) * size * Math.cos(grip.tilt * D);
  return { roll, x: x - long * Math.cos(angle) - grip.x, y: y - long * Math.sin(angle) - grip.y };
}
/** His hand with the brush. loose 0..1 = the head sits crooked, off = the head is gone, bare = it is the end of the handle that lies at `tip` */
export function armBrush(ctx, tip, angle, size, { yaw = 180, loose = 0, off = false, bare = off, elbow = [900, -520], open = 0, only, ...light } = {}) {
  const at = brushHand(tip, angle, size, { yaw, end: bare });
  if (open > 0) { // it still stands there by itself, the hand comes and closes round it
    const back = 0.831 * size;
    brush(ctx, tip[0] - back * Math.cos(angle), tip[1] - back * Math.sin(angle), 2.24 * size, { roll: angle / D, tilt: 8.7, shade: 0.6, l: 1, r: 0.35, ...light });
    hand(ctx, at.x + 0.75 * size * open, at.y - 0.3 * size * open, size, { kind: 'robot', pose: mixPose(ROBOT.grip, ROBOT.reach, s2(lin(0.05, 0.7, open))), yaw, roll: at.roll, elbow: [at.x + elbow[0], at.y + elbow[1]], shade: 0.6, l: 1, r: 0.35, ...light });
    return at;
  }
  hand(ctx, at.x, at.y, size, { kind: 'robot', pose: ROBOT.grip, yaw, roll: at.roll, elbow: [at.x + elbow[0], at.y + elbow[1]], shade: 0.6, l: 1, r: 0.35, ...light, holds: brush.held({ loose, off }), only });
  return at;
}
/** The head of the brush alone, as large as in a hand of `size`. angle = where its top points */
export const looseHead = (ctx, x, y, size, angle, more = {}) => brushHead(ctx, x, y, HEAD_SIZE * size, { roll: angle / D, l: 1, r: 0.35, shade: 0.65, ...more });

/** Foam: n bubbles in a heap round (x, y), r px wide. It stands on what is below. grown 0..1 */
export function foam(c, x, y, r, { n = 26, grown = 1, seed = 2, t = 0, flat: low = 0.6, colours = ['#8fc6d0', '#dff1f2', '#ffffff'] } = {}) {
  if (grown <= 0) return;
  const random = prng(seed);
  const list = Array.from({ length: n }, () => { const a = random() * 6.283; const d = random() ** 0.6; return [d * Math.cos(a), low * d * Math.sin(a), (0.16 + 0.24 * random()) * (1.15 - 0.6 * d), random()]; }).filter(([, , , k]) => k < grown * 1.02);
  for (const pass of [0, 1]) for (const [u, v, s, k] of list) {
    const size = r * s * s2(clamp((grown - k) * 6 + 0.2)) * (1 + 0.05 * Math.sin(t * 3 + 9 * k));
    const [px, py] = [x + u * r, y + v * r];
    if (!pass) form(c, (q) => q.arc(px + 0.06 * r, py + 0.08 * r, size, 0, 7), colours[0]);
    else form(c, (q) => q.arc(px, py, size, 0, 7), colours[1], sh(px - size, py - size, px + 0.3 * size, py + 0.4 * size, colours[2], 0.95));
  }
}
/** One stroke of foam on the tiles, like a tally: (x, y) = its upper end, u 0..1 = drawn so far. It runs a little */
export function tally(c, x, y, h, u, { t = 0, seed = 1, lean = 0.05 } = {}) {
  if (u <= 0) return;
  const random = prng(seed * 31);
  const n = 15;
  for (const pass of [0, 1]) {
    const again = prng(seed * 31);
    for (let i = 0; i < n * u; i++) {
      const [dx, s] = [again() - 0.5, 0.075 + 0.045 * again()];
      const [px, py, r] = [x + h * (lean * (i / n) + 0.045 * dx), y + (h * i) / n, h * s];
      if (!pass) form(c, (q) => q.arc(px + 0.02 * h, py + 0.025 * h, r, 0, 7), rgba('#04323f', 0.55));
      else form(c, (q) => q.arc(px, py, r, 0, 7), '#dff1f2', sh(px - r, py - r, px + 0.4 * r, py + 0.4 * r, '#ffffff', 0.95));
    }
  }
  void random;
  if (u >= 1) { const run = h * 0.05 * (1 + 0.6 * Math.sin(t * 0.5 + seed)); form(c, limb([[x + h * lean, y + h * 0.95], [x + h * lean, y + h * 1.02 + run]], [0.018 * h, 0.03 * h], 20), '#eefaf8'); }
}

// ── 1.09, 1.10: very near ──
export const NEAR = { tip: [628, 560], angle: 2.68, size: 400, floor: [1010, 868] };
const nearRoom = () => still('near room', (c) => {
  tileWall(c, -160, -190, W + 160, 850, 260, (x, y) => 0.34 + 0.6 * Math.exp(-(((x - 700) / 760) ** 2) - ((y - 160) / 620) ** 2), { seed: 11 });
  form(c, rect(-160, 800, W + 160, 830), '#d8efec', sh(0, 834, 0, 806, SEA.shade, 0.9));
  form(c, rect(-160, 830, W + 160, H + 80), SEA.joint);
  const S = stage({ x: 0, h: 0.5, d: 1.7, yh: 620, f: 1500, cx: 960 });
  tileFloor(c, S, { x0: -3, x1: 3, z0: -0.85, z1: 1.85, size: 0.3, seed: 4, light: (x, z) => 0.3 + 0.6 * Math.exp(-(((x + 0.1) / 0.9) ** 2) - ((z - 0.2) / 1.2) ** 2) });
});
const nearBowl = () => still('near bowl', (c) => {
  const body = (q) => { q.moveTo(-80, 210); q.lineTo(560, 210); q.bezierCurveTo(612, 420, 560, 610, 408, 716); q.bezierCurveTo(300, 790, 330, 930, 372, 1064); q.lineTo(-80, 1064); q.closePath(); };
  form(c, (q) => q.ellipse(220, 1068, 330, 26, 0, 0, 7), rgba(SEA.dark, 0.7));
  form(c, body, '#a9d3d9', sh(-80, 300, 380, 500, '#e6f5f3', 0.85), sh(620, 700, 330, 560, '#3f93a6', 0.8), sh(200, 1100, 240, 760, '#2f7f92', 0.7));
  form(c, (q) => q.roundRect(-120, 118, 716, 100, 50), SEA.white, sh(0, 222, 0, 160, SEA.shade, 0.95), sh(600, 0, 430, 0, '#8cc3cd', 0.7));
}, 720, H);
/**
 * 1.09, 1.10. tip, angle = where the brush is · off = without head · loose · head = { x, y, angle, squash } the head on its own or null · heap 0..1 foam on the bowl · strokes = [0..1, …] tally on the wall · open 0..1 = the hand has not closed yet
 */
export function nearScrub(ctx, t, { tip = NEAR.tip, angle = NEAR.angle, off = false, loose = 0, head = null, heap = 0, strokes = [], open = 0, cam = { x: 0, y: 0, z: 1 }, aside = 0, bare = false }) {
  layer(ctx, cam, 0.8, (c) => {
    c.drawImage(nearRoom(), 0, 0);
    strokes.forEach((u, i) => tally(c, 1500 + i * 96, 420, 250, u, { t, seed: i + 1 }));
  });
  motes(ctx, t, [300, 0, 1500, 800], 22, '#f2fff6', 6);
  layer(ctx, cam, 1, (c) => {
    c.drawImage(nearBowl(), 0, 0);
    foam(c, 556, 590, 120, { n: 34, grown: heap, t, flat: 1.15, seed: 5 });
    const drip = (t * 0.35) % 1;
    if (heap > 0.4) form(c, limb([[520, 690 + 150 * drip ** 2], [512, 716 + 170 * drip ** 2]], [7, 13 * (1 - 0.4 * drip)], 20), '#f2fbfa');
    const free = () => {
      form(c, (q) => q.ellipse(head.x + 10, NEAR.floor[1] + 74, 116 * head.near, 15 * head.near, 0, 0, 7), rgba(SEA.dark, 0.6 * head.near));
      looseHead(c, head.x, head.y, NEAR.size, head.angle);
    };
    if (head) free();
    armBrush(c, tip, angle, NEAR.size, { off, bare, loose, open, elbow: [900, -470], light: '#f2ffe8' });
  });
}

// ── 1.11, 1.12: out of the bowl, up to him ──
export const HOLE = { x: 960, y: 430, r: 372 };
const bowlWall = () => still('bowl from inside', (c) => {
  const { x, y, r } = HOLE;
  c.drawImage(memo('s1a bowl shade', () => plate(W, H, (px, py) => { const d = Math.hypot(px - x, (py - y) * 1.05) / r; return clamp(1.02 - 0.42 * (d - 1) - 0.1 * Math.cos(Math.atan2(py - y, px - x) - 2.4)); }, [[0, '#0b4a5c'], [0.35, '#3f97a8'], [0.7, '#a5d7dc'], [1, '#f3fbf8']], { grain: 0.35, seed: 12 })), 0, 0);
  c.globalCompositeOperation = 'destination-out';
  form(c, (q) => q.arc(x, y, r, 0, 7), '#000');
});
const ceiling = () => still('ceiling', (c) => {
  tileWall(c, 480, -80, 1440, 900, 118, (x, y) => 0.55 + 0.4 * Math.exp(-(((x - 780) / 260) ** 2) - ((y - 230) / 240) ** 2), { seed: 21, tones: ['#0b4a5c', '#1f8b9d', '#7fd6d4'] });
  form(c, [[640, 60], [900, 40], [910, 300], [650, 320]], '#fff7d6', sh(640, 60, 760, 200, '#ffffff', 0.9));
  form(c, [[768, 44], [780, 44], [788, 316], [776, 316]], SEA.deep);
});
/** tip, angle, off, loose as in nearScrub · head = { x, y, size, angle } or null · him = how far he leans in 0..1 · strokes as before */
export function fromTheBowl(ctx, t, { tip, angle, yaw = 118, off = false, bare = false, loose = 0, head = null, strokes = [], him = 1, cam = { x: 0, y: 0, z: 1 }, size = 430 }) {
  const { x, y, r } = HOLE;
  layer(ctx, cam, 0.9, (c) => {
    inside(c, (q) => q.arc(x, y, r + 4, 0, 7), (q) => {
      q.drawImage(ceiling(), 0, 0);
      const h = 1750;
      const opts = { yaw: 14, turn: -0.1, nod: 0.12 + 0.05 * Math.sin(t * 1.3), tilt: 0.1, eyes: 1, l: 1, r: 0.3, shade: 0.85, light: '#fff3cf', far: 1500, eye: 500, t };
      giant(q, 905, 1985 + 260 * (1 - him), h, { ...opts, only: ['torso', 'head'] });
      orbIn(x, y, r * 1.08, '#0b4a5c', 0.7)(q);
    });
  });
  layer(ctx, cam, 1, (c) => {
    c.drawImage(bowlWall(), 0, 0);
    c.save();
    c.lineWidth = 34;
    c.strokeStyle = '#fbfffb';
    c.beginPath(); c.arc(x, y, r + 14, 0, 7); c.stroke();
    c.lineWidth = 7;
    c.strokeStyle = rgba('#5fa3b4', 0.8);
    c.beginPath(); c.arc(x, y, r + 34, 0, 7); c.stroke();
    c.restore();
    // light from the water under us plays on the wall
    c.save();
    c.globalCompositeOperation = 'screen';
    for (let i = 0; i < 7; i++) {
      const [a, d] = [i * 0.93 + 0.12 * Math.sin(t * 0.7 + i), r * (1.32 + 0.16 * (i % 3)) + 12 * Math.sin(t * 1.1 + 2 * i)];
      c.strokeStyle = rgba('#e9fff6', 0.22 + 0.12 * Math.sin(t * 1.7 + i));
      c.lineWidth = 9;
      c.beginPath();
      for (let k = 0; k <= 16; k++) { const b = a + (k / 16) * 0.62; const e = d + 14 * Math.sin(k * 0.9 + t * 1.6 + i); c.lineTo(x + e * Math.cos(b), y + e * Math.sin(b) * 0.98); }
      c.stroke();
    }
    c.restore();
    strokes.forEach((u, i) => tally(c, 372 + i * 78, 250, 190, u, { t, seed: i + 1 }));
    if (head && !head.front) looseHead(c, head.x, head.y, head.size, head.angle, { tilt: head.tilt ?? 20 });
    if (tip) armBrush(c, tip, angle, size, { yaw, off, bare, loose, elbow: [560, -900], light: '#fff3cf', shade: 0.75 });
    if (head?.front) looseHead(c, head.x, head.y, head.size, head.angle, { tilt: head.tilt ?? 60 });
  });
}

// ── 1.13, 1.14: the lens lies on the tiles ──
const LOW_STAGE = () => memo('s1a flat stage', () => stage({ x: 0, h: 0.16, d: 1.2, yh: 668, f: 1150, cx: 960 }));
const flatRoom = () => still('flat room', (c) => {
  const S = LOW_STAGE();
  const far = S.pt(0, 0, 5.4)[1];
  tileWall(c, -100, far - 7 * 96 - 60, W + 100, far, 96, (x, y) => 0.3 + 0.6 * Math.exp(-(((x - 640) / 420) ** 2) - ((y - 200) / 500) ** 2), { seed: 15 });
  form(c, rect(-100, far - 16, W + 100, far + 2), '#d8efec', sh(0, far, 0, far - 12, SEA.shade, 0.9));
  tileFloor(c, S, { x0: -6.3, x1: 6.3, z0: -0.9, z1: 5.4, size: 0.3, seed: 3, light: (x, z) => 0.22 + 0.72 * Math.exp(-(((x + 0.35) / 0.75) ** 2) - ((z - 1.6) / 2.2) ** 2) });
  // what stands far behind: the toilet and the washbasin on its column
  form(c, [[470, -20], [820, -20], [1000, far + 60], [330, far + 60]], null, sh(640, -40, 640, far + 60, '#fff3c8', 0.4));
  const basin = (q) => { q.moveTo(1500, 250); q.lineTo(1830, 250); q.bezierCurveTo(1826, 330, 1740, 356, 1704, 362); q.lineTo(1690, far + 34); q.lineTo(1632, far + 34); q.lineTo(1622, 362); q.bezierCurveTo(1580, 356, 1506, 330, 1500, 250); q.closePath(); };
  form(c, (q) => q.ellipse(1664, far + 34, 110, 10, 0, 0, 7), rgba(SEA.dark, 0.6));
  form(c, basin, '#b9dcdf', sh(1490, 300, 1640, 330, SEA.white, 0.95), sh(1840, 400, 1690, 360, '#2f7f92', 0.8));
  form(c, (q) => q.roundRect(1484, 226, 362, 34, 17), SEA.white, sh(0, 262, 0, 240, SEA.shade, 0.9));
  toilet(c, 330, far + 44, 0.36);
});
/** The way of the head over the floor, u 0..1: [x px, y px, size, angle] */
export function rolling(u) {
  const S = LOW_STAGE();
  const z = mix(4.3, -0.3, u);
  const X = mix(-0.9, 0.47, u) + 0.1 * Math.sin(Math.PI * u);
  const k = S.k(z);
  const r = 0.104;
  const [x, y] = S.pt(X, r, z);
  return { x, y, size: (k * 2 * r) / (HEAD_SIZE * 0.78), ground: S.pt(X, 0, z)[1], turn: mix(9.6, 0, u) };
}
/** roll 0..1 = how far the head has come · him = options of giant() for the one behind, x and h px · poke = null or { tip, angle, off, loose, size } the big hand · strokes on the wall */
export function onTheTiles(ctx, t, { roll = 1, wob = 0, him, poke = null, strokes = [], cam = { x: 0, y: 0, z: 1 } }) {
  const far = LOW_STAGE().pt(0, 0, 5.4)[1];
  layer(ctx, cam, 0.8, (c) => {
    c.drawImage(flatRoom(), 0, 0);
    strokes.forEach((u, i) => tally(c, 1130 + i * 66, 190, 170, u, { t, seed: i + 1 }));
    motes(c, t, [420, 40, 960, far], 22, '#fff6d8', 9);
  });
  layer(ctx, cam, 1, (c) => {
    if (roll !== null) {
      const at = rolling(roll);
      form(c, (q) => q.ellipse(at.x + 0.06 * at.size, at.ground + 0.012 * at.size, 0.3 * at.size, 0.03 * at.size, 0, 0, 7), rgba(SEA.dark, 0.7));
    }
    const { x, y, h, near = 0, ...pose } = him;
    if (near < 0.6) form(c, (q) => q.ellipse(x + 40, y + 4, 0.24 * h, 0.016 * h, 0, 0, 7), rgba(SEA.dark, 0.65 * (1 - near / 0.6)));
    if (poke) armBrush(c, poke.tip, poke.angle, poke.size, { off: poke.off, bare: poke.off, loose: poke.loose, yaw: 180, elbow: poke.elbow, light: '#fff3cf', l: 1, r: 0.3 });
    giant(c, x, y, h, { t, l: 1, r: 0.35, shade: 0.55, light: '#fff3cf', eyes: 1, ...pose });
    if (roll !== null) {
      const at = rolling(roll);
      looseHead(c, at.x, at.y, at.size, at.turn + wob + REST);
    }
  });
}
export const REST = 0.6; // radians: the head lies with its socket up to the left

// ── 1.15, 1.16: the wet stone ──
const ARC = { x: 960, y: 1560, from: Math.PI * 1.215, to: Math.PI * 1.83, far: 1150, near: 830, half: 185 };
/** Where the cloth is on its two sweeps: u 0..1 the far one from left to right, 1..2 the near one back */
export function sweepAt(u) {
  const second = u > 1;
  const share = second ? 2 - u : u;
  const turn = s2(lin(0.96, 1.04, u));
  const [a, r] = [mix(ARC.from, ARC.to, clamp(share)), mix(ARC.far, ARC.near, turn)];
  return { x: ARC.x + r * Math.cos(a), y: ARC.y + r * Math.sin(a), a, r };
}
const wetPath = (u) => (q) => {
  const band = (r, a0, a1) => { q.moveTo(ARC.x + (r + ARC.half) * Math.cos(a0), ARC.y + (r + ARC.half) * Math.sin(a0)); q.arc(ARC.x, ARC.y, r + ARC.half, a0, a1); q.arc(ARC.x, ARC.y, r - ARC.half, a1, a0, true); q.closePath(); };
  if (u > 0) band(ARC.far, ARC.from - 0.25, mix(ARC.from, ARC.to, clamp(u)));
  if (u > 1) band(ARC.near, mix(ARC.to, ARC.from, clamp(u - 1)), ARC.to + 0.05);
};
const EDGE_Y = 168;
const dryStone = () => still('dry stone', (c) => {
  form(c, rect(0, 0, W, EDGE_Y), '#2a1f5e', orb(1390, EDGE_Y, 620, '#f0a352', 0.95), sh(0, 0, 700, 0, '#0c1450', 0.9));
  form(c, rect(1286, 0, 1520, EDGE_Y), '#ffd68a', sh(1286, 0, 1400, 0, '#fff0c0', 0.9));
  c.drawImage(memo('s1a stone', () => plate(W, H, (x, y) => clamp(0.2 + 0.55 * Math.exp(-(((x - 1330) / 720) ** 2) - ((y - 240) / 420) ** 2) + 0.12 * Math.sin(x / 130 + y / 70) * Math.sin(y / 47 - x / 210)), [[0, '#0f1650'], [0.45, '#28318a'], [0.75, '#5c4f9e'], [1, '#c98f78']], { grain: 0.55, seed: 31 })), 0, EDGE_Y, W, H, 0, EDGE_Y, W, H);
  const random = prng(44);
  for (let i = 0; i < 900; i++) { const [x, y] = [random() * W, EDGE_Y + 10 + random() * 900]; form(c, (q) => q.ellipse(x, y, 1.5 + 3 * random(), 1 + 1.8 * random(), 0, 0, 7), rgba(random() < 0.5 ? '#0a0f3e' : '#9fa8e6', 0.5)); }
  form(c, rect(0, EDGE_Y, W, EDGE_Y + 9), '#ffcf8f', sh(0, 0, 1000, 0, '#3f4aa8', 0.95), sh(W, 0, 1500, 0, '#6b5aa8', 0.8));
});
/** The same stone under water: it shines, and it shows the door upside down with somebody who leans in it */
function wetStone(c, t) {
  form(c, rect(0, EDGE_Y, W, H), '#3a55c4', sh(0, EDGE_Y, 0, 900, '#f2b46a', 0.55), orb(1400, 330, 620, '#ffc877', 0.8), sh(0, H, 0, 700, '#1b2f94', 0.75));
  const image = still('door in the wet', (q) => {
    form(q, rect(0, 0, 300, 440), '#ffdf9a', sh(0, 0, 160, 0, '#fff6d8', 0.9), sh(0, 440, 0, 250, '#f0a352', 0.8));
    form(q, rect(-6, 0, 12, 440), '#7a4a6a'); form(q, rect(288, 0, 306, 440), '#7a4a6a');
    q.save(); q.translate(0, 4); q.scale(1, -1);
    personS(q, 214, 0, 385, { t: 0, look: flatLook('#2b1f57'), hair: 'bob', arms: 'carry', hold: 0.75, lean: 0.62, turn: 0.5, flip: true, l: 0, r: 0, shade: 0 });
    q.restore();
  }, 300, 440);
  for (let y = 0; y < 440; y += 8) { // still water, not quite
    const wave = (1.2 + y / 90) * Math.sin(y / 34 - t * 1.9) + (y / 160) * Math.sin(y / 15 + t * 2.4);
    c.drawImage(image, 0, y, 300, 8.6, 1252 + wave, EDGE_Y + 8 + y, 300, 8.6);
  }
  for (let i = 0; i < 5; i++) { const y = 300 + i * 130; form(c, limb([[200 + 90 * i, y + 6 * Math.sin(t + i)], [520 + 100 * i, y - 14], [820 + 90 * i, y + 5 * Math.cos(t * 1.2 + i)]], [0.5, 4, 0.5], 40), rgba('#fff3d2', 0.4)); }
}
/** His cloth. clench 1 = squeezed in the fist, 0 = flat under the hand. (x, y) = the hand, a = turn */
function wipingCloth(c, x, y, size, clench, a, t, front) {
  const shades = ['#d9e2f7', '#ffffff', '#6a7fd0'];
  if (clench > 0.02 && !front) { // squeezed out of the fist above and below, in folds that run together in it
    const g = clench ** 0.5;
    const hem = (list) => list.map(([u, v], i) => [x + size * (u * g + 0.006 * Math.sin(t * 8 + 2 * i)), y + size * (v * g + 0.006 * Math.cos(t * 9 + i))]);
    const upper = [[-0.13, 0], [-0.2, -0.2], [-0.33, -0.34], [-0.21, -0.42], [-0.12, -0.36], [-0.04, -0.47], [0.05, -0.37], [0.16, -0.41], [0.14, -0.26], [0.12, 0]];
    const lower = [[-0.16, 0], [-0.24, 0.24], [-0.4, 0.5], [-0.33, 0.66], [-0.2, 0.6], [-0.11, 0.74], [0.02, 0.63], [0.12, 0.72], [0.26, 0.58], [0.24, 0.36], [0.17, 0.18], [0.15, 0]];
    for (const [list, one] of [[upper, -1], [lower, 1]]) {
      const line = hem(list);
      const far = y + one * size * 0.7 * g;
      form(c, (q) => blob(q, line, { k: 0.42 }), shades[0], sh(x - 0.42 * size, far, x - 0.02 * size, y + one * 0.3 * size, shades[1], 0.8), sh(x, y, x, y + one * 0.42 * size, shades[2], 0.95), (q) => {
        list.slice(2, -2).forEach(([u, v], i) => { if (i % 2) form(q, limb([[x + 0.25 * u * size, y + 0.1 * v * size], [x + 0.62 * u * g * size + 6, y + 0.55 * v * g * size], [x + u * g * size, y + v * g * size]], [2, 0.022 * size, 0.012 * size], 24), rgba(shades[2], 0.75)); });
      });
    }
  }
  if (clench < 0.98 && !front) {
    const f = 1 - clench;
    scaled(c, x, y, size / 100, (q) => {
      const points = [[-62, -30], [-30, -46], [12, -40], [52, -48], [68, -12], [60, 34], [22, 44], [-22, 38], [-60, 46], [-72, 8]].map(([u, v], i) => [u * f * (1 + 0.03 * Math.sin(t * 5 + i)), v * f * (1 + 0.05 * Math.sin(t * 6 + 2 * i)) + 10]);
      form(q, points.length && even(points.map(([u, v]) => [u + 3, v + 6]), 80), rgba('#0b1250', 0.5));
      form(q, even(points, 80), shades[0], sh(-70, -50, 0, 0, shades[1], 0.8), sh(70, 50, 6, 6, shades[2], 0.9), (e) => { for (const [u0, v0, u1, v1] of [[-60, 20, 40, 30], [-50, -20, 50, -30], [-20, 40, 60, 8]]) form(e, limb([[u0 * f, v0 * f + 10], [(u0 + u1) / 2 * f, ((v0 + v1) / 2 + 5) * f + 10], [u1 * f, v1 * f + 10]], [0.4, 2.6, 0.4], 24), rgba(shades[2], 0.6)); });
    }, a);
  }
}
/** 1.15, 1.16. clench 0..1.05, gush = seconds since the water shot out · u 0..2 = the sweep, see sweepAt() · quote(c) = what stands in the wet · hand = [x, y, roll] or null: it follows the sweep */
export function wetSlab(ctx, t, { clench = 1, gush = -1, u = 0, wet = u, place = null, quote, cam, small }) {
  layer(ctx, cam, 1, (c) => {
    c.drawImage(dryStone(), 0, 0);
    if (wet > 0) {
      inside(c, wetPath(wet), (q) => { wetStone(q, t); quote?.(q); });
      c.save(); // the water has a skin with a bright edge
      c.lineWidth = 5; c.strokeStyle = rgba('#fff0cc', 0.75); c.beginPath(); wetPath(wet)(c);
      c.beginPath(); inside(c, rect(0, EDGE_Y + 9, W, H), (q) => { q.strokeStyle = rgba('#fff0cc', 0.6); q.lineWidth = 4; q.beginPath(); q.arc(ARC.x, ARC.y, ARC.far + ARC.half, ARC.from - 0.05, mix(ARC.from, ARC.to, clamp(wet))); q.stroke(); });
      c.restore();
    }
    small?.(c);
    const at = place ?? sweepAt(u);
    const [x, y] = [at.x, at.y];
    const size = 430;
    c.save();
    c.globalAlpha *= clamp(1.6 * clench);
    if (gush > -0.5) form(c, (q) => q.ellipse(x - 30, y + 330, 60 + 330 * xo(lin(0, 1.4, gush)), 12 + 50 * xo(lin(0, 1.4, gush)), 0, 0, 7), gush > 0 ? '#5f7ce0' : rgba('#0b1250', 0.5), sh(x - 300, 0, x + 60, 0, '#ffd79a', 0.6));
    c.restore();
    const turn = place ? place.turn ?? 0 : (at.a - Math.PI * 1.5) * 0.8;
    wipingCloth(c, x, y, size, clench, turn, t, false);
    if (gush > 0) water(c, x, y, size, gush);
    const bite = clamp(clench);
    hand(c, x, y, size, {
      kind: 'robot', pose: mixPose(ROBOT.pat ?? ROBOT.flat, ROBOT.fist, bite), yaw: mix(168, 112, bite), roll: mix(-52 + turn * 40, -78, bite), pitch: mix(24, 0, bite), elbow: [x + 2700, y - mix(1170, 1490, bite)],
      l: 0.55, r: 0.6, top: 1, under: 0.2, shade: 0.7, light: '#ffd79a',
    });
  });
}
/** Water that shoots out between the fingers, v = seconds since then */
function water(c, x, y, size, v) {
  const random = prng(77);
  for (let i = 0; i < 84; i++) {
    const [born, side, push, r] = [0.5 * random() ** 2, random(), 0.5 + 0.7 * random(), 7 + 15 * random() ** 2];
    const w = v - born;
    if (w < 0 || w > 1.1) continue;
    const angle = mix(-2.9, -0.2, side) + (side > 0.5 ? 0.5 : -0.35);
    const [vx, vy] = [Math.cos(angle) * 760 * push, Math.sin(angle) * 380 * push + 60];
    const [x0, y0] = [x - 0.12 * size + 0.24 * size * side, y + 0.05 * size * (random() - 0.5)];
    const at_ = (s) => [x0 + vx * s, y0 + vy * s + 1300 * s * s];
    const [px, py] = at_(w);
    if (py > y + 340) continue;
    const [bx, by] = at_(Math.max(0, w - 0.045));
    form(c, limb([[bx, by], [px, py]], [0.35 * r, r], 16), '#cfe0ff', sh(px - r, py - r, px + 0.4 * r, py, '#ffffff', 0.9));
  }
}

// ── 1.17 to 1.19: nobody hugs a machine like that ──
const BLUEWALL = ['#1a349e', '#2f5bd6', '#8fb0ff'];
const hugRoom = (warmed) => still(`hug room ${warmed}`, (c) => {
  const lamp = (x, y) => Math.exp(-(((x - 1330) / 620) ** 2) - ((y - 460) / 430) ** 2);
  tileWall(c, -60, -40, W + 60, 872, 114, (x, y) => (warmed ? 0.25 + 0.75 * lamp(x, y) : 0.34 + 0.32 * Math.exp(-(((x - 500) / 620) ** 2) - ((y - 330) / 460) ** 2)), { seed: 41, tones: warmed ? ['#5a3f8a', '#d08a3e', '#ffdc94'] : BLUEWALL, joint: warmed ? '#3a2a6e' : '#112272' });
  form(c, rect(-60, 860, W + 60, 880), warmed ? '#ffe6b0' : '#c9d8ff');
  form(c, rect(-60, 880, W + 60, H + 40), warmed ? '#6a4a8a' : '#1b338f', sh(0, 880, 0, 1010, warmed ? '#e0a050' : '#4a72e6', 0.8));
}, W, H);
/** The slope of tiles: they come out of the wall one after the other, u 0..1 */
export const SLOPE = [[900, 880], [1010, 868], [1720, 470], [1990, 330]];
export const slopeAt = (x) => (x < 1010 ? mix(880, 868, lin(900, 1010, x)) : 868 - ((x - 1010) / 710) * 398);
function slope(c, u, warmed) {
  if (u <= 0) return;
  const size = 82;
  const angle = Math.atan2(-398, 710);
  const colours = warmed ? ['#c98440', '#fff0c4', '#8a4f6a'] : ['#6f95f2', '#e6eeff', '#2443ad'];
  const edge = mix(1000, 2000, u);
  form(c, [[1000, 880], [edge, slopeAt(edge)], [edge, 880]], mixHex(colours[2], colours[0], 0.35), sh(1200, 880, 1500, 500, colours[2], 0.9));
  for (let i = 0; i < 15; i++) {
    const v = clamp(u * 16 - i);
    if (v <= 0) break;
    const x = 1010 + i * size * Math.cos(angle);
    scaled(c, x, slopeAt(x) + 26 * (1 - xo(v)), 1, (q) => form(q, (e) => e.roundRect(2, 0, size - 4, 30, 5), colours[0], sh(0, 0, 0, 22, colours[1], 0.95), sh(0, 32, 0, 14, colours[2], 0.6)), angle);
  }
}
/**
 * 1.17 to 1.19. hug 0..1 · let 0..1 = you have let go and turn to it · beep 0..1 · ooze 0..1 = foam out of the seal · strokes = tally · rise 0..1 = the strokes become somebody who pushes · way 0..1 = how far up · warm 0..1 = the light goes on
 */
export function hugAndHill(ctx, t, { let: gone = 0, beep = 0, ooze = 0, strokes = [], slopes = 0, rise = 0, way = 0, warm: warmed = 0, cam }) {
  layer(ctx, cam, 0.9, (c) => {
    c.drawImage(hugRoom(false), 0, 0);
    if (warmed > 0) inside(c, (q) => q.arc(1330, 560, 1500 * warmed, 0, 7), (q) => q.drawImage(hugRoom(true), 0, 0));
  });
  layer(ctx, cam, 1, (c) => {
    // the machine and you
    const [mx, my, mh] = [560, 902, 480];
    form(c, (q) => q.ellipse(mx + 70, my + 2, 270, 22, 0, 0, 7), rgba('#0b1650', 0.6));
    dishwasher(c, mx, my, mh, { yaw: 0.16, l: 1, r: warmed, screen: (q) => type(q, 'END', 0, 15, { size: 45, font: 'sans', weight: 700, sp: 3, align: 'center', color: mixHex('#2f63b8', P.c1, step16(0.35 + 0.65 * beep)) }) });
    const crawl = lin(0.25, 1, ooze);
    foam(c, mx - 28, my - 338, 60 + 120 * lin(0, 0.5, ooze), { n: 34, grown: lin(0, 0.5, ooze), t, flat: 0.17, seed: 7, colours: ['#7f97e0', '#dfe7ff', '#ffffff'] });
    if (crawl > 0) {
      foam(c, mx + 40, my - 210, 90, { n: 24, grown: lin(0, 0.4, crawl), t, flat: 1.7, seed: 8, colours: ['#7f97e0', '#dfe7ff', '#ffffff'] });
      for (let i = 0; i < 7; i++) foam(c, mx + 70 + i * 74, my - 4 - 8 * (i % 2), 62, { n: 15, grown: lin(0.3 + i * 0.09, 0.5 + i * 0.09, crawl) * (1 - 0.0 * warmed), t, flat: 0.42, seed: 10 + i, colours: ['#7f97e0', '#dfe7ff', '#ffffff'] });
    }
    const [px, py, ph] = [mix(306, 236, gone), 912, 640];
    form(c, (q) => q.ellipse(px + 30, py, 120, 14, 0, 0, 7), rgba('#0b1650', 0.6));
    const me = { t, ...WHO.you, l: 0.6, r: mix(0.5, 1, warmed), shade: 0.55 };
    if (gone < 0.5) personS(c, px, py, ph, { ...me, arms: 'open', act: mix(0.42, 0.1, gone * 2), bow: 0.44 * (1 - gone * 2), nod: -0.3 * (1 - gone * 2), sit: 0 });
    else personS(c, px, py, ph, { ...me, arms: 'down', bow: 0, nod: 0.25 * lin(0.5, 1, gone) });
    // foam on the wall, then the one who tries
    slope(c, slopes, false);
    if (warmed > 0) inside(c, (q) => q.arc(1330, 560, 1500 * warmed, 0, 7), (q) => slope(q, slopes, true));
    strokes.forEach((u, i) => { if (rise < 0.98) scaled(c, 1160 + i * 90, 640, 1, (q) => { q.scale(1, 1 - rise); tally(q, 0, -210, 210, u, { t, seed: i + 1 }); }); });
    if (rise > 0) {
      const x = mix(1210, 1420, way);
      const h = 300 * xo(rise);
      const r = 176 * xo(rise);
      const angle = Math.atan2(-398, 710);
      const bx = x + 0.34 * h + r * 0.86;
      const [cx, cy] = [bx, slopeAt(bx) - r * 0.93];
      const amber = step16(warmed);
      if (warmed > 0) halo(c, x + 20, slopeAt(x) - 0.55 * h, 560 * warmed, P.amber, 0.75 * warmed, { grain: 0.4 });
      looseHead(c, cx, cy, (2 * r) / 0.4, way * 5.2 + 0.6, warmed > 0 ? { l: 1, r: 0.2 } : {});
      personS(c, x - 6, slopeAt(x) + 4, h, { t, look: flatLook(mixHex('#eef4ff', '#ffc65c', amber)), hair: 'short', short: 1, arms: 'open', act: 0.62, bow: 0.62, nod: -0.2, ph: (way * 210) / (0.6 * 300), amp: 0.8, l: 0, r: 0, shade: 0 });
      void cy; void angle;
      if (warmed > 0) halo(c, x + 34, slopeAt(x) - 0.6 * h, 120, '#fff3cf', 0.9 * warmed, { grain: 0 });
    }
  });
}

// ── 1.20: the wet floor from above ──
const CELL = 176; // px of a floor tile
const planFloor = () => still('plan floor', (c) => {
  const shine = (x, y) => 0.75 * Math.exp(-(((x - 1780) / 620) ** 2) - ((y - 330) / 380) ** 2) + 0.4 * Math.exp(-(((x - 620) / 520) ** 2) - ((y - 560) / 420) ** 2);
  tileWall(c, -80, -70, W + 100, H + 100, CELL, (x, y) => 0.24 + 0.7 * shine(x, y), { seed: 61, gap: 0.022 });
  // the door stands open, its light lies on the wet tiles
  form(c, [[W + 40, 180], [W + 40, 520], [1080, 700], [1080, 60]], null, sh(W + 40, 0, 1090, 0, '#ffd98a', 0.85, 1.6));
  for (let i = 0; i < 26; i++) { const random = prng(300 + i); const [x, y, w] = [random() * W, random() * H, 60 + 170 * random()]; form(c, (q) => q.ellipse(x, y, w, w * 0.34, -0.5, 0, 7), rgba('#c9f4f0', 0.1), sh(x - w, y - w * 0.3, x, y, '#eafffb', 0.35)); }
  // the toilet from above
  scaled(c, 236, 392, 1, (q) => {
    form(q, (e) => e.ellipse(26, 26, 168, 208, 0, 0, 7), rgba(SEA.dark, 0.55));
    form(q, (e) => e.roundRect(-170, -330, 340, 150, 34), SEA.white, sh(170, 0, 20, 0, SEA.shade, 0.6), sh(0, -180, 0, -240, SEA.shade, 0.8));
    form(q, (e) => e.ellipse(0, 0, 160, 214, 0, 0, 7), SEA.white, sh(160, 160, 10, 10, SEA.shade, 0.7));
    form(q, (e) => e.ellipse(0, 14, 108, 154, 0, 0, 7), '#6fb4c2', orbIn(0, 20, 160, '#2f7f92', 0.8), sh(-110, -120, 0, 20, '#cfeeee', 0.8));
  });
});
/** One print of a ringed sock: round toe, round heel, rings. Dry and pale on the wet floor */
function sockPrint(c, x, y, size, angle, u) {
  if (u <= 0) return;
  scaled(c, x, y, size / 100, (q) => {
    const sole = (e) => { e.moveTo(-50, 0); e.bezierCurveTo(-52, -24, -30, -27, -10, -21); e.bezierCurveTo(12, -17, 20, -29, 36, -25); e.bezierCurveTo(56, -18, 56, 18, 36, 25); e.bezierCurveTo(20, 29, 12, 17, -10, 21); e.bezierCurveTo(-30, 27, -52, 24, -50, 0); e.closePath(); };
    q.globalAlpha *= lin(0, 0.95, u);
    q.save(); q.translate(1.6, 2.6); form(q, sole, rgba(SEA.dark, 0.5)); q.restore();
    form(q, sole, '#0d5265', (e) => { for (let i = 0; i < 7; i++) form(e, rect(-46 + i * 15, -40, -39 + i * 15, 40), '#d9f2ee'); }, sh(-50, -30, 10, 10, '#ffffff', 0.2));
  }, angle);
}
/** His way over the floor: round the toilet and to the door, u 0..1 → [x, y] */
const WALK = [[470, 880], [360, 720], [470, 560], [500, 330], [640, 200], [820, 300], [900, 520], [1080, 610], [1290, 540], [1480, 420], [1700, 350], [2000, 340]];
const WAY = () => memo('s1a way', () => spline(WALK, 260));
export const PRINTS = 24;
/** Each print as { x, y, angle, i } */
export const prints = () => memo('s1a prints', () => Array.from({ length: PRINTS }, (_, i) => {
  const line = WAY();
  const k = Math.round(((i + 0.4) / PRINTS) * (line.length - 6));
  const [a, b] = [line[k], line[Math.min(line.length - 1, k + 5)]];
  const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const side = i % 2 ? 1 : -1;
  return { x: a[0] - 48 * side * Math.sin(angle), y: a[1] + 48 * side * Math.cos(angle), angle, i };
}));
/** steps 0..PRINTS = how many are there · line(c) = the writing on the tiles · string 0..1 = how far the thread reaches to the door */
export function footprints(ctx, t, { steps = PRINTS, line, string = 1, cam }) {
  layer(ctx, cam, 1, (c) => {
    c.drawImage(planFloor(), 0, 0);
    for (const { x, y, angle, i } of prints()) sockPrint(c, x, y, 118, angle, clamp(steps - i) );
    line?.(c);
    // the thread hangs a hand above the floor, its shadow tells
    const [from, to] = [[-40, 470], [1990, 180]];
    const more = { t, slack: 0.11, sway: 12 };
    c.save();
    c.strokeStyle = rgba('#04222e', 0.5); c.lineWidth = 7; c.lineCap = 'round'; c.beginPath();
    for (let i = 0; i <= 60 * string; i++) { const p = threadAt(from, to, i / 60, more); c.lineTo(p.x + 26, p.y + 62); }
    c.stroke(); c.restore();
    thread(c, from, to, { ...more, width: 6, grown: string, pulse: string < 1 ? null : [(t * 0.42) % 1, (t * 0.42 + 0.5) % 1] });
  });
}

// ── 1.21: an old bathhouse ──
const MOSAIC = 11.2;
const TEXT = [['SOMEBODY SCRUBBED', 206], ['THAT TOILET WITHOUT', 346], ['SETTING FOOT', 486], ['IN THE HOME', 626]];
/** Which small tiles are letters: rows of [column, row, line, share of the line] */
const letterCells = () => memo('s1a letter cells', () => {
  const [cols, rows] = [Math.ceil(W / MOSAIC), Math.ceil(700 / MOSAIC)];
  const S = 6;
  const [sheet, c] = page('s1a letters', cols * S, rows * S);
  c.save(); c.scale(S / MOSAIC, S / MOSAIC);
  TEXT.forEach(([text, y]) => type(c, text, 118, y, { size: 138, font: 'sans', weight: 800, sp: 5, color: '#fff' }));
  c.restore();
  const { data, width } = c.getImageData(0, 0, sheet.width, sheet.height);
  const cells = [];
  for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
    let sum = 0;
    for (let a = 1; a < S; a += 2) for (let b = 1; b < S; b += 2) sum += data[((row * S + a) * width + col * S + b) * 4 + 3];
    if (sum / 9 > 118) cells.push([col, row]);
  }
  return cells;
});
const mosaicCell = (c, col, row, colours, lift = 0) => {
  const [x, y, d] = [col * MOSAIC + 0.8, row * MOSAIC + 0.8 - lift, MOSAIC - 1.6];
  form(c, rect(x, y, x + d, y + d), colours[0]);
  form(c, [[x, y], [x + d, y], [x, y + d]], rgba(colours[1], 0.5));
};
const gasLight = (x, y) => Math.exp(-(((x - 330) / 520) ** 2) - ((y - 170) / 420) ** 2) + Math.exp(-(((x - 1560) / 520) ** 2) - ((y - 170) / 420) ** 2);
const bathWall = (written) => still(`bath wall ${written}`, (c) => {
  form(c, rect(0, 0, W, H), '#3c62b0');
  const random = prng(71);
  const letters = new Set(written ? letterCells().map(([a, b]) => a + b * 1000) : []);
  for (let row = 0; row < Math.ceil(H / MOSAIC); row++) for (let col = 0; col < Math.ceil(W / MOSAIC); col++) {
    const g = clamp(0.32 + 0.6 * gasLight(col * MOSAIC, row * MOSAIC) + 0.16 * (random() - 0.5));
    const border = row === 4 || row === 5 || row === 60 || row === 61 || (row === 63 && col % 2);
    const light = mixHex('#6f97dc', '#fff0c8', g);
    if (border || letters.has(col + row * 1000)) mosaicCell(c, col, row, [mixHex('#0c1a5e', '#2a4bb8', 0.5 * g + 0.25 * random()), '#5f86ea']);
    else mosaicCell(c, col, row, [light, mixHex(light, '#ffffff', 0.6)]);
  }
  // floor
  form(c, rect(0, 800, W, H), '#213c92', sh(0, 800, 0, 930, '#8fb0ee', 0.8), sh(0, H, 0, 930, '#0f1f63', 0.9));
  form(c, rect(0, 790, W, 806), '#f3e6c4', sh(0, 810, 0, 794, '#7f8fd0', 0.9));
});
/** A bath on lion's feet, cropped by the edge of the picture. (x, y) = floor under its middle */
function clawTub(c, x, y, k, flip = false) {
  scaled(c, x, y, k, (q) => {
    form(q, (e) => e.ellipse(20, 6, 420, 26, 0, 0, 7), rgba('#0a1450', 0.55));
    for (const one of [-1, 1]) form(q, (e) => blob(e, [[one * 230, -110], [one * 300, -90], [one * 292, -40], [one * 330, -6], [one * 262, 0], [one * 246, -46]]), '#c98f3a', sh(one * 230 - 60, -100, one * 260, -30, '#ffe3a0', 0.9));
    form(q, (e) => { e.moveTo(-400, -350); e.bezierCurveTo(-392, -180, -330, -78, -200, -72); e.lineTo(220, -72); e.bezierCurveTo(350, -80, 398, -190, 420, -350); e.closePath(); }, '#dfe8fb', sh(-420, -300, -60, -180, '#ffffff', 0.9), sh(430, -150, 60, -220, '#5f7ccc', 0.85), sh(0, -60, 0, -200, '#7f97dc', 0.7));
    form(q, (e) => e.roundRect(-438, -384, 888, 44, 22), '#ffffff', sh(0, -336, 0, -364, '#7f97dc', 0.8));
  }, 0, flip);
}
/** Somebody in a ringed bathing suit, from behind. point = [x, y] in px where the right hand reads along, or null · shrug 0..1 */
function bather(c, x, y, h, { t, point = null, shrug = 0, stripe = '#22409c', hair = '#2a1d3e', skin = ['#d99a72', '#ffd2a0', '#8a4f5a'] }) {
  scaled(c, x, y, h / 1000, (q) => {
    const up = 26 * shrug;
    const sway = 5 * Math.sin(t * 1.1 + x);
    const part = (line) => form(q, line, skin[0], sh(-190, -500, -10, -480, skin[1], 0.8), sh(190, -400, 30, -420, skin[2], 0.7));
    form(q, (e) => e.ellipse(30, 2, 190, 20, 0, 0, 7), rgba('#0a1450', 0.5));
    for (const one of [-1, 1]) part(limb([[one * 62, -400], [one * 66, -200], [one * 64, -34], [one * 78, -14]], [62, 46, 30, 34], 40));
    const arm = (one) => {
      const s = [one * 128 + sway, -742 - up];
      if (one < 0 && point) { const hand_ = [(point[0] - x) / (h / 1000), (point[1] - y) / (h / 1000)]; const e = [mix(s[0], hand_[0], 0.5) - 10, mix(s[1], hand_[1], 0.45) + 50]; part(limb([s, e, hand_], [44, 34, 24], 40)); part(limb([hand_, [hand_[0] + 6, hand_[1] - 44]], [13, 9], 16)); return; }
      const e = [one * mix(178, 232, shrug) + sway, mix(-560, -600, shrug)];
      const w = [one * mix(170, 300, shrug) + sway, mix(-400, -690, shrug)];
      part(limb([s, e, w], [44, 34, 25], 40));
      part((k) => k.ellipse(w[0] + one * 10 * shrug, w[1] + mix(24, -14, shrug), 30, 34, 0, 0, 7));
    };
    if (!point) arm(-1);
    arm(1);
    const suit = (e) => { e.moveTo(-92, -800 - up); e.quadraticCurveTo(-168, -780 - up, -166, -700); e.bezierCurveTo(-124, -600, -126, -500, -142, -400); e.lineTo(-138, -286); e.lineTo(-14, -286); e.lineTo(0, -372); e.lineTo(14, -286); e.lineTo(138, -286); e.lineTo(142, -400); e.bezierCurveTo(126, -500, 124, -600, 166, -700); e.quadraticCurveTo(168, -780 - up, 92, -800 - up); e.quadraticCurveTo(0, -752 - up, -92, -800 - up); e.closePath(); };
    q.save(); q.translate(sway, 0);
    form(q, suit, '#f3ecda', (e) => { for (let i = 0; i < 12; i++) form(e, (k) => { const yy = -800 + i * 46; k.moveTo(-200, yy); k.quadraticCurveTo(0, yy + 14, 200, yy); k.lineTo(200, yy + 22); k.quadraticCurveTo(0, yy + 36, -200, yy + 22); k.closePath(); }, stripe); }, sh(-180, -600, -60, -580, '#fff6d8', 0.45), sh(180, -500, 40, -520, '#1b2a78', 0.55));
    part(limb([[0, -800 - up], [2, -868 - 0.5 * up]], [44, 40], 16));
    form(q, (e) => e.ellipse(2 + 6 * shrug, -930 - 0.4 * up, 78, 92, 0.05, 0, 7), hair, sh(-90, -960, -10, -930, '#8a6a7a', 0.7));
    q.restore();
    if (point) arm(-1);
  });
}
const steam = () => soft('s1a steam', 900, 420, (c) => { const random = prng(9); for (let i = 0; i < 26; i++) { const [x, y, r] = [250 + 400 * random(), 165 + 90 * random(), 34 + 42 * random()]; form(c, (q) => q.ellipse(x, y, r * 1.6, r, 0, 0, 7), rgba('#ffffff', 0.32)); } }, 14, 3);
/** reading = [x, y] of the finger · shrug 0..1 · turned 0..1 = how many letters are laid: 1 all */
export function bathhouse(ctx, t, { reading, shrug = 0, cam }) {
  layer(ctx, cam, 0.9, (c) => {
    c.drawImage(bathWall(true), 0, 0);
    for (const x of [330, 1560]) { // gaslight on the wall
      const on = 0.88 + 0.08 * Math.sin(t * 11 + x) * Math.sin(t * 4.3) ;
      halo(c, x, 44, 300, '#ffd27a', 0.55 * on, { grain: 0.3 });
      form(c, limb([[x, -40], [x - 20, -10], [x, 22]], [5, 5, 5], 20), '#9a6428');
      form(c, (q) => blob(q, [[x - 32, 10], [x + 32, 10], [x + 24, 66], [x - 24, 66]]), '#ffe9b0', orb(x, 44, 36, '#fffdf0', 1));
    }
  });
  const drift = (c, x, y, w, a, speed) => { c.save(); c.globalAlpha *= a; c.drawImage(steam(), x + 60 * Math.sin(t * speed + x), y + 16 * Math.sin(t * speed * 1.7 + y), w, w * 0.46); c.restore(); };
  drift(ctx, 420, 600, 1300, 0.4, 0.35);
  layer(ctx, cam, 1, (c) => {
    bather(c, 1420, 948, 420, { t, point: reading, stripe: '#2a4bb8' });
    bather(c, 1680, 962, 440, { t, shrug, stripe: '#0f6a7c', hair: '#6a4a3a', skin: ['#b8765a', '#f0b88a', '#6a3a4e'] });
  });
  layer(ctx, cam, 1.25, (c) => clawTub(c, 330, 1060, 1.02));
  drift(ctx, -190, 590, 1000, 0.95, 0.3);
  drift(ctx, 780, 860, 1500, 0.3, 0.26);
}

// ── 1.22: they are more than one ──
/** The five who share the work: x, y of the feet, size, pose, where their thread leaves the picture */
const CREW = [
  { x: 960, y: 760, h: 380, yaw: 12, pose: 'steer', to: [1180, -60] },
  { x: 610, y: 700, h: 360, yaw: 40, pose: 'sit', sit: 1, to: [560, -60], from: 1 },
  { x: 1330, y: 690, h: 362, yaw: -34, pose: 'stand', to: [1620, -60], from: 1.15 },
  { x: 740, y: 905, h: 400, yaw: 150, pose: 'hush', to: [180, -60], from: 1.4 },
  { x: 1240, y: 915, h: 402, yaw: -20, pose: 'sit', sit: 1, to: [1960, 260], from: 1.55 },
];
/** The point in a hand of the pilot where the thread starts */
const gripOf = (p, side) => { const one = p.hands[side]; return Array.isArray(one) ? one : one.grip ?? one.palm ?? [one.x, one.y]; };
/** wide 0..1 = how far the cone of light has opened · shown(i) 0..1 = the thread of that one */
export function coneOfLight(ctx, t, { wide = 0, near = 0, grown = 1, cam }) {
  form(ctx, rect(0, 0, W, H), '#060a2c');
  layer(ctx, cam, 1, (c) => {
    const [rx, ry] = [mix(230, 760, wide), mix(118, 330, wide)];
    const [cx, cy] = [960, mix(764, 800, wide)];
    form(c, [[930, -80], [990, -80], [cx + rx, cy], [cx - rx, cy]], null, sh(960, -80, 960, cy + 120, '#4a68d8', 0.6, 1.4));
    form(c, (q) => q.ellipse(cx, cy, rx, ry, 0, 0, 7), '#2a48b0', orb(cx, cy - 10, rx * 1.02, '#6f95ff', 0.95), orb(cx, cy - 20, rx * 0.55, '#ffe6b0', 0.55));
    CREW.forEach((one, i) => {
      const seen = i ? s2(lin((one.from ?? 0) - 0.95, (one.from ?? 0) - 0.55, wide * 1.2)) : 1;
      if (seen <= 0) return;
      const { x, y, h, yaw, pose, sit = 0, to } = one;
      c.save(); c.globalAlpha *= lin(0, 0.45, seen); // the light finds them
      form(c, [[x - 40, y], [x + 40, y], [x + (x - 960) * 0.5 + 60, y + 70 + (y - 760) * 0.3], [x + (x - 960) * 0.5 - 60, y + 70 + (y - 760) * 0.3]], rgba('#0a1244', 0.7 * seen));
      if (sit) stool(c, x, y, h);
      const o = { pose, yaw, sit, t, glow: 0.35 + 0.65 * seen, glasses: 1 };
      pilot(c, x, y, h, o);
      const p = pilotAt(x, y, h, o);
      const grip = gripOf(p, 'right');
      thread(c, grip, to, { t: t + i, slack: 0.06, sway: 12, width: 4.6, grown: i ? seen : grown, pulse: seen < 1 ? null : (t * 0.5 + i * 0.21) % 1 });
      c.restore();
    });
  });
}
/** A swivel stool, the seat at the height of somebody of size h who sits */
export function stool(c, x, y, h, colours = ['#22348f', '#6f8ff0', '#0d1650']) {
  const seat = y - 0.262 * h;
  form(c, limb([[x, seat], [x, y - 0.02 * h]], [0.02 * h, 0.018 * h], 16), colours[1], sh(x + 0.03 * h, 0, x - 0.01 * h, 0, colours[2], 0.8));
  for (const one of [-1, -0.35, 0.35, 1]) form(c, limb([[x, y - 0.04 * h], [x + one * 0.15 * h, y + (1 - Math.abs(one)) * 0.05 * h]], [0.018 * h, 0.014 * h], 16), colours[0]);
  form(c, (q) => q.ellipse(x, seat + 0.012 * h, 0.15 * h, 0.045 * h, 0, 0, 7), colours[2]);
  form(c, (q) => q.ellipse(x, seat, 0.15 * h, 0.042 * h, 0, 0, 7), colours[0], sh(x - 0.15 * h, 0, x, 0, colours[1], 0.9));
}

// ── 1.23: two at the controls, two in the house ──
const hillNight = () => still('hill at night', (c) => {
  c.drawImage(starSky(), 0, 0);
  halo(c, 960, 600, 620, '#ffcf7a', 0.35, { flat: 0.5, grain: 0.3 });
  form(c, (q) => { q.moveTo(-40, 760); q.bezierCurveTo(360, 690, 640, 560, 960, 548); q.bezierCurveTo(1290, 556, 1560, 690, W + 40, 740); q.lineTo(W + 40, H + 40); q.lineTo(-40, H + 40); q.closePath(); }, '#142a86', sh(960, 540, 960, 800, '#3f66d8', 0.75), orb(960, 560, 330, '#e8b566', 0.6), sh(0, H, 0, 820, '#0a1450', 0.9));
  form(c, (q) => { q.moveTo(930, 562); q.bezierCurveTo(900, 660, 1080, 760, 940, 1100); q.lineTo(1150, 1100); q.bezierCurveTo(1190, 800, 960, 670, 985, 562); q.closePath(); }, rgba('#6f8ff0', 0.55), sh(0, 555, 0, 800, '#ffd98a', 0.6));
});
export const VISITORS = [{ x: 812, y: 574, h: 178, yaw: 22 }, { x: 1106, y: 574, h: 178, yaw: -22 }];
export function twoAndTwo(ctx, t, { letters = [1, 1], slide = 1, cam, lit = 1 }) {
  layer(ctx, cam, 0.5, (c) => {
    c.drawImage(hillNight(), 0, 0);
    house(c, 960, 556, 170, { light: 'night', open: 1, glow: 'gold', window: 1 });
    VISITORS.forEach(({ x, y, h, yaw }, i) => {
      const work_ = Math.sin(t * 2.2 + i * 1.7);
      const o = { yaw, t: t + i, eyes: lit, l: i ? 1 : 0.4, r: i ? 0.4 : 1, shade: 0.6, light: '#ffe0a0', nod: 0.1 * work_, [i ? 'left' : 'right']: { mix: [null, ARM.wave, 0.5 + 0.5 * Math.sin(t * 1.4 + 2 * i)] } };
      form(c, (q) => q.ellipse(x, y + 1, 0.2 * h, 0.02 * h, 0, 0, 7), rgba('#0a1450', 0.6));
      giant(c, x, y, h, o);
      bucket(c, x + (i ? -1 : 1) * 0.36 * h, y - 0.09 * h, 0.2 * h, { handle: 10, foam: 1, l: 0.6, r: 0.8 });
    });
  });
  layer(ctx, cam, 0.5, (c) => {
    [['2 ROBOTS', 262, letters[0]], ['2 PEOPLE STEERING', 850, letters[1]]].forEach(([text, x, u]) => { if (u > 0) inside(c, rect(0, 60, W, 246), (q) => type(q, text, x, 226 + 170 * (1 - xo(u)), { size: 124, color: x < 800 ? P.cream : P.g2 })); });
  });
  layer(ctx, cam, 1.1, (c) => {
    [[430, 1], [1490, -1]].forEach(([x, one], i) => {
      const px = x - one * 700 * (1 - slide);
      const [py, h] = [1420, 1080];
      const o = { pose: 'steer', sit: 1, yaw: 180 + one * 16, t: t + 2 * i, glow: 0.75, turn: 0.08 * Math.sin(t * 1.1 + i) };
      const p = pilotAt(px, py, h, o);
      const him = VISITORS[i];
      const g = gripOf(p, i ? 'left' : 'right');
      const goal = [W / 2 + (him.x - W / 2) * 0.93, H / 2 + (him.y - 0.62 * him.h - H / 2) * 0.93];
      stool(c, px, py, h);
      thread(c, g, goal, { t: t + i, slack: 0.05, sway: 10, width: 5.5, pulse: (t * 0.6 + 0.4 * i) % 1 });
      pilot(c, px, py, h, o);
    });
  });
}

// ── 1.24 to 1.27: the van ──
const VAN = { x0: 120, x1: 1800, top: 296, sill: 792, wheels: [[430, 806], [1500, 806]], r: 118 };
export const REARWHEEL = VAN.wheels[0];
const vanStreet = () => still('van street', (c) => {
  form(c, rect(0, 0, W, H), '#16298a', sh(0, 0, 0, 620, '#0a1250', 0.9), orb(960, 760, 900, '#3f66d8', 0.8));
  const random = prng(12);
  for (let i = 0; i < 60; i++) form(c, (q) => q.arc(random() * W, random() * 260, 0.8 + 1.8 * random(), 0, 7), rgba('#dfe8ff', 0.7));
  for (let i = 0; i < 12; i++) { const [x, w, h] = [-60 + i * 172, 150 + 60 * random(), 190 + 190 * random()]; form(c, [[x, 800], [x, 800 - h], [x + w / 2, 800 - h - 70], [x + w, 800 - h], [x + w, 800]], '#1b3399', sh(x, 0, x + w, 0, '#2f55cc', 0.5)); }
  form(c, rect(0, 770, W, H), '#1d3796', sh(0, 770, 0, 900, '#4a72e6', 0.7));
  form(c, rect(0, 928, W, 944), '#8fb0ff', sh(0, 0, 900, 0, '#4a68c8', 0.8));
  form(c, rect(0, 944, W, H + 40), '#263f9f', sh(0, H, 0, 950, '#0f1c66', 0.9));
}, W, H + 40);
const vanBody = (q) => { const { x0, x1, top, sill } = VAN; q.moveTo(x0 + 26, top); q.lineTo(1370, top); q.bezierCurveTo(1470, top + 6, 1530, 430, 1590, 520); q.bezierCurveTo(1690, 540, 1782, 566, x1 - 6, 640); q.quadraticCurveTo(x1 + 4, 700, x1, sill); q.lineTo(x0, sill); q.lineTo(x0, top + 26); q.quadraticCurveTo(x0, top, x0 + 26, top); q.closePath(); };
const vanShell = () => still('van', (c) => {
  form(c, (q) => q.ellipse(960, 922, 880, 22, 0, 0, 7), rgba('#0a1250', 0.6));
  form(c, vanBody, '#dfe6fb', sh(0, VAN.top - 10, 0, 520, '#ffffff', 0.85), sh(0, VAN.sill + 10, 0, 560, '#6f86d6', 0.85), sh(VAN.x0 - 10, 0, 420, 0, '#8ea2e2', 0.6), (q) => {
    form(q, rect(100, 640, 1830, 668), '#2450b8');
    form(q, rect(100, 676, 1830, 684), '#7fa0f5');
  });
  form(c, rect(VAN.x0 - 14, VAN.sill - 14, VAN.x1 + 12, VAN.sill + 16), '#26398f', sh(0, VAN.sill - 14, 0, VAN.sill + 6, '#6f86d6', 0.7));
  for (const [x, y] of VAN.wheels) form(c, (q) => q.arc(x, y, VAN.r + 26, Math.PI, 0), '#0e1a58');
  // windows
  form(c, (q) => { q.moveTo(1288, 352); q.lineTo(1376, 352); q.bezierCurveTo(1440, 372, 1490, 452, 1528, 520); q.lineTo(1288, 520); q.closePath(); }, '#12205f', sh(1288, 352, 1420, 470, '#4a6fdc', 0.7));
  form(c, (q) => q.roundRect(188, 352, 392, 220, 18), '#12205f', sh(188, 352, 400, 500, '#4a6fdc', 0.6));
  form(c, rect(692, 330, 1130, 770), '#cfd8f6', sh(692, 330, 900, 560, '#ffffff', 0.6));
  c.strokeStyle = '#7f94da'; c.lineWidth = 4; c.strokeRect(692, 330, 438, 440);
  form(c, (q) => q.roundRect(1072, 560, 40, 14, 7), '#4a5fb8');
  form(c, (q) => q.roundRect(1246, 560, 40, 14, 7), '#4a5fb8');
  form(c, (q) => q.ellipse(1772, 632, 22, 34, 0.25, 0, 7), '#fff6d8');
  form(c, rect(120, 520, 134, 610), '#8a5fd0');
});
function wheel(c, x, y, r, turn, drum, t) {
  form(c, (q) => q.arc(x, y, r, 0, 7), '#0b1244', orbIn(x, y, r, '#2f468f', 0.55));
  form(c, (q) => q.arc(x, y, 0.72 * r, 0, 7), '#b9c6ee', sh(x - r, y - r, x, y, '#ffffff', 0.9), sh(x + r, y + r, x, y, '#5f75c4', 0.8));
  if (drum < 1) for (let i = 0; i < 6; i++) { const a = turn + (i * Math.PI) / 3; form(c, (q) => q.arc(x + 0.45 * r * Math.cos(a), y + 0.45 * r * Math.sin(a), 0.11 * r, 0, 7), '#24367f'); }
  if (drum > 0) washDrum(c, x, y, 0.62 * r * xo(drum), t);
  else form(c, (q) => q.arc(x, y, 0.13 * r, 0, 7), '#5f75c4');
}
const sockSprite = (kind, n = 0) => art(`s1a sock ${kind} ${n}`, 260, 260, (c) => withUnit(2, () => { if (kind === 'pair') socks(c, 130, 130, 190, { roll: n * 40, l: 1, r: 0.5, shade: 0.6, top: 0.6 }); else sock(c, 130, 130, 190, { roll: n * 60, foot: 60, fat: 0.6, sway: n * 8, l: 1, r: 0.5, shade: 0.6, top: 0.5 }); }), 2);
/** A washing drum behind its round glass: ringed socks go round in it. (x, y) = its middle, r = radius of the glass */
export function washDrum(c, x, y, r, t, { n = 7, speed = 2.1, glow = 1 } = {}) {
  if (r < 2) return;
  inside(c, (q) => q.arc(x, y, r, 0, 7), (q) => {
    form(q, rect(x - r, y - r, x + r, y + r), '#ffd98a', orb(x - 0.15 * r, y - 0.25 * r, 1.0 * r, '#fff6d8', 0.95 * glow), orbIn(x, y, 1.05 * r, '#c98a3e', 0.7));
    for (let i = 0; i < 22; i++) { const [a, d] = [t * speed + i * 2.4, r * Math.sqrt((i + 0.5) / 22) * 0.95]; form(q, (e) => e.arc(x + d * Math.cos(a), y + d * Math.sin(a), 0.022 * r, 0, 7), rgba('#b87a34', 0.5)); }
    for (let i = 0; i < n; i++) { // up along the wall, then they fall
      const v = (t * speed * 0.22 + i / n) % 1;
      const a = v < 0.62 ? mix(1.9, -1.9, v / 0.62) : null;
      const [sx, sy] = a !== null ? [0.62 * Math.cos(a), 0.62 * Math.sin(a)] : ((w) => [mix(-0.2, -0.24, w), mix(-0.586, 0.586, w * w)])((v - 0.62) / 0.38);
      const size = r * (0.66 + 0.1 * (i % 3));
      q.save(); q.translate(x + r * sx, y + r * sy); q.rotate(t * speed * 1.4 + i * 1.9); q.drawImage(sockSprite('one', i % 3), -size / 2, -size / 2, size, size); q.restore();
    }
    form(q, (e) => { e.moveTo(x - r, y + 0.42 * r + 0.05 * r * Math.sin(t * 3)); for (let k = 0; k <= 12; k++) e.lineTo(x - r + (k / 6) * r, y + 0.46 * r + 0.05 * r * Math.sin(t * 4 + k * 0.9)); e.lineTo(x + r, y + r); e.lineTo(x - r, y + r); e.closePath(); }, rgba('#8fb0ff', 0.42), sh(0, y + 0.4 * r, 0, y + 0.6 * r, '#ffffff', 0.45));
    form(q, (e) => { e.arc(x, y, 0.9 * r, 3.6, 4.5); e.arc(x, y, 0.78 * r, 4.5, 3.6, true); e.closePath(); }, rgba('#ffffff', 0.6));
  });
  c.save(); c.strokeStyle = '#eef2ff'; c.lineWidth = 0.13 * r; c.beginPath(); c.arc(x, y, 1.05 * r, 0, 7); c.stroke();
  c.strokeStyle = rgba('#5f75c4', 0.9); c.lineWidth = 0.03 * r; c.beginPath(); c.arc(x, y, 1.12 * r, 0, 7); c.stroke(); c.restore();
}
/**
 * 1.24 to 1.27. gone px = how far the van still is to the left · dip = it brakes · driver, door, helper, texts 0..1 · bubbles = seconds since the first · drum 0..1 the rear wheel is a drum · names = [0..1 × 4]
 */
export function theVan(ctx, t, { gone = 0, dip = 0, driver = 0, door = 0, helper = 0, texts = 0, bubbles = -1, drum = 0, names = [0, 0, 0, 0], cam }) {
  layer(ctx, cam, 0.7, (c) => c.drawImage(vanStreet(), 0, -10));
  layer(ctx, cam, 1, (c) => {
    // your mat on the pavement
    form(c, [[680, 962], [1060, 962], [1090, 1022], [650, 1022]], '#e6dcc4', (q) => { for (let i = 0; i < 9; i++) form(q, [[680 + i * 44, 962], [700 + i * 44, 962], [674 + i * 50, 1022], [651 + i * 50, 1022]], '#2f55c4'); });
    c.save();
    c.translate(-gone, 0);
    form(c, [[1790, 612], [1790, 654], [2700, 900], [2700, 480]], null, sh(1780, 0, 2500, 0, '#ffe9b0', 0.8, 1.6));
    c.save();
    c.translate(960, 800); c.rotate(0.012 * dip); c.translate(-960, -800);
    c.drawImage(vanShell(), 0, 0);
    halo(c, 1776, 632, 150, '#ffe9b0', 0.95, { grain: 0.3 });
    label(c, 'DRIVER', 1296, 606, names[0]);
    label(c, 'TEXTS', 196, 632, names[2]);
    label(c, 'LAUNDRY', 134, 738, names[3], 22);
    if (driver > 0) {
      const path = (q) => { q.moveTo(1288, 352); q.lineTo(1376, 352); q.bezierCurveTo(1440, 372, 1490, 452, 1528, 520); q.lineTo(1288, 520); q.closePath(); };
      inside(c, path, (q) => { q.globalAlpha *= lin(0, 0.4, driver); form(q, rect(1280, 340, 1540, 530), mixHex('#12205f', '#ffc86a', step16(driver)), orb(1330, 380, 200, '#fff0c0', 0.9 * driver)); personS(q, 1372, 806, 430, { t, look: DARKBLUE, arms: 'desk', hair: 'short', l: 0.8 * driver, r: 0.4, shade: 0.7, nod: 0.12 * Math.sin(t * 2.6) }); form(q, limb([[1470, 536], [1492, 470]], [7, 7], 12), '#141d58'); });
      halo(c, 1400, 440, 260, '#ffc86a', 0.35 * driver);
    }
    // the sliding door, warm behind it
    if (door > 0) {
      inside(c, rect(694, 332, 1128, 768), (q) => {
        form(q, rect(692, 330, 1130, 770), '#ffcf7a', orb(910, 440, 330, '#fff3cf', 0.95), sh(0, 770, 0, 600, '#c98a3e', 0.7));
        for (const y of [470, 600]) { form(q, rect(692, y, 1130, y + 12), '#a8662c'); for (let i = 0; i < 5; i++) form(q, (e) => e.roundRect(712 + i * 84, y - 66 + 10 * (i % 2), 66, 66 - 10 * (i % 2), 6), ['#2f55c4', '#5f86ea', '#7a5cc8'][(i + (y > 500 ? 1 : 0)) % 3], sh(712 + i * 84, y - 60, 750 + i * 84, y, '#cfe0ff', 0.6)); }
        if (helper <= 0) roller(q, t, 0); // the helper waits behind it
        const x = 692 - 400 * door;
        form(q, rect(x, 330, x + 438, 770), '#cfd8f6', sh(x + 438, 0, x + 300, 0, '#ffe3a0', 0.7), sh(x, 0, x + 200, 0, '#ffffff', 0.5));
      });
      halo(c, 910, 640, 480, '#ffcf7a', 0.4 * door, { flat: 0.7 });
    }
    // the rear window
    if (texts > 0) inside(c, (q) => q.roundRect(188, 352, 392, 220, 18), (q) => {
      q.globalAlpha *= lin(0, 0.3, texts);
      form(q, rect(180, 340, 590, 580), mixHex('#12205f', '#4f7dea', step16(texts)), orb(400, 470, 260, '#dfeaff', 0.8 * texts));
      const press = Math.max(0, Math.sin(t * 11)) * (Math.sin(t * 2.3) > -0.55 ? 1 : 0);
      hand(q, 408, 540 + 190 * (1 - xo(texts)), 250, { look: TEXTER, pose: mixPose(ROBOT.phone, ROBOT.relaxed, 0.12 * press), yaw: 8, roll: 8, elbow: [430, 1100], l: 0.9, r: 0.5, shade: 0.7, holds: phone.held({ screen: (e) => { form(e, rect(-175, -373, 175, 373), '#eef4ff'); for (let i = 0; i < 5; i++) form(e, (k) => k.roundRect(i % 2 ? -20 : -150, -320 + i * 100, 170, 64, 30), i % 2 ? '#2f63e0' : '#c3cff0'); } }) });
    });
    // wheels
    const turn = -gone / VAN.r;
    wheel(c, ...VAN.wheels[1], VAN.r, turn, 0, t);
    wheel(c, ...VAN.wheels[0], VAN.r, turn, drum, t);
    c.restore();
    // three bubbles
    for (let i = 0; i < 3; i++) {
      const v = bubbles - i * 0.2;
      if (v <= 0) continue;
      const u = xo(v / 0.7);
      const [bx, by, w] = [250 + i * 130, 330 - 78 * i - 14 * Math.min(2, v) + 60 * (1 - u), [190, 230, 170][i]];
      scaled(c, bx, by, mix(0.3, 1, bk(clamp(v / 0.3), 1.6)), (q) => {
        const line = (e) => { e.roundRect(-40, -84, w, 76, 34); e.moveTo(-14, -20); e.lineTo(-30, 14); e.lineTo(22, -10); };
        form(q, line, i % 2 ? '#2f63e0' : P.cream, sh(-40, -84, 60, -20, i % 2 ? '#8fb0ff' : '#ffffff', 0.8));
        for (let k = 0; k < 3; k++) form(q, (e) => e.arc(-40 + w / 2 - 26 + k * 26, -46 - 5 * Math.max(0, Math.sin(t * 6 - k)), 8, 0, 7), i % 2 ? '#dfe8ff' : '#2450b8');
      });
    }
    c.restore();
    // the helper rolls the box onto your mat
    if (helper > 0) roller(c, t, helper);
  });
}
/** The helper with the box: helper 0 = stands in the door of the van … 1 = the box stands on your mat */
function roller(c, t, helper) {
  const u = s2(helper);
  const [x, y] = [mix(905, 1010, u), mix(762, 990, u)];
  const h = mix(330, 440, u);
  form(c, (q) => q.ellipse(x - 20, y + 2, 0.5 * h, 0.03 * h, 0, 0, 7), rgba('#0a1250', 0.55));
  personS(c, x, y, h, { t, look: HELPER, hair: 'bun', flip: true, arms: 'pull', ph: (u * 200) / (0.6 * 440), amp: Math.sin(Math.PI * clamp(helper)) , l: 0.9, r: 0.8, shade: 0.55 });
  rollBox(c, x - 0.47 * h, y + 0.012 * h, 0.52 * h, u * 5);
}
/** A word on the paint of the van, comes up from behind its own baseline */
function label(c, text, x, y, u, size = 62, color = '#16246e') {
  if (u > 0) inside(c, rect(x - 10, y - size, x + 700, y + 0.16 * size), (q) => type(q, text, x, y + 1.1 * size * (1 - xo(u)), { size, font: 'sans', weight: 800, sp: 0.03 * size, color }));
}
/** A crate on two wheels with a handle. (x, y) = floor under its middle, w = its width */
function rollBox(c, x, y, w, turn) {
  form(c, limb([[x + 0.42 * w, y - 0.7 * w], [x + 0.6 * w, y - 1.18 * w], [x + 0.74 * w, y - 1.2 * w]], [0.022 * w, 0.022 * w, 0.022 * w], 20), '#9db0ff');
  form(c, (q) => q.roundRect(x - 0.5 * w, y - 0.86 * w, w, 0.76 * w, 0.05 * w), '#2f63e0', sh(x - 0.5 * w, y - 0.86 * w, x + 0.2 * w, y - 0.4 * w, '#9db8ff', 0.8), sh(x + 0.5 * w, y, x, y - 0.3 * w, '#16308a', 0.8));
  form(c, (q) => q.roundRect(x - 0.53 * w, y - 0.92 * w, 1.06 * w, 0.13 * w, 0.04 * w), '#4f7dea', sh(0, y - 0.92 * w, 0, y - 0.8 * w, '#cfe0ff', 0.7));
  for (const one of [-1, 1]) { const [cx, cy, r] = [x + one * 0.34 * w, y - 0.09 * w, 0.09 * w]; form(c, (q) => q.arc(cx, cy, r, 0, 7), '#0b1244'); form(c, (q) => q.arc(cx + 0.4 * r * Math.cos(turn), cy + 0.4 * r * Math.sin(turn), 0.22 * r, 0, 7), '#9db0ff'); }
  type(c, 'HELPER', x, y - 0.6 * w, { size: 0.2 * w, font: 'sans', weight: 800, sp: 0.01 * w, align: 'center', color: P.cream });
}
/** The crew: dark coats of their own, nobody wears yellow */
const DARKBLUE = dress('slate', 'light', { hair: '#2a1d3e' });
const HELPER = dress(['#0f6a7c', '#bfeef0', '#063542'], 'brown', { hair: '#17132e' });
const TEXTER = dress(['#4d3a86', '#d9c8ff', '#231a4c'], 'light', { hair: '#6a4a3a' });

// ── 1.28, 1.29: the laundromat at night ──
export const PORT = { x: 1240, y: 452, r: 252 };
const laundry = () => still('laundromat', (c) => {
  const { x, y } = PORT;
  const near_ = (px, py) => Math.exp(-(((px - x) / 560) ** 2) - ((py - y) / 460) ** 2);
  form(c, rect(0, 0, W, H), '#0f1c66');
  // machines, one beside the other
  for (let i = -2; i < 3; i++) {
    const x0 = x + i * 770 - 368;
    form(c, (q) => q.roundRect(x0, -80, 736, 930, 26), '#2744ac', orb(x, y, 760, '#7f95e6', 0.85), sh(x0 + 736, 0, x0 + 560, 0, '#101f70', 0.8), sh(x0, 0, x0 + 90, 0, i > 0 ? '#c9a878' : '#1b3292', 0.6));
    if (i && i !== -1) { form(c, (q) => q.arc(x0 + 368, y, 268, 0, 7), '#7f95d8', orb(x, y, 1100, '#e0c090', 0.5)); form(c, (q) => q.arc(x0 + 368, y, 226, 0, 7), '#0b1450', sh(x0 + 368 + (i > 0 ? -230 : 230), y, x0 + 368 + (i > 0 ? -90 : 90), y, '#5a6fd0', 0.6)); }
  }
  form(c, rect(0, 842, W, 860), '#0a1250');
  form(c, rect(0, 860, W, H), '#16298a');
  const S = stage({ x: 0, h: 0.3, d: 2.6, yh: 770, f: 1500, cx: x });
  tileFloor(c, S, { x0: -4.2, x1: 3, z0: -1.3, z1: 4.2, size: 0.42, seed: 23, tones: ['#101f70', '#2c4cc0', '#b8a0a8'], joint: '#0a1250', light: (px, pz) => 0.16 + 0.85 * Math.exp(-((px / 0.62) ** 2) - ((pz - 0.6) / 2.4) ** 2) });
});
/** Where pair i of the 25 sits round the glass */
export const wreathAt = (i) => { const a = -Math.PI / 2 + (i / 25) * 2 * Math.PI; return { x: PORT.x + 392 * Math.cos(a), y: PORT.y + 392 * Math.sin(a) * 0.985, a }; };
/** land 0..1 = his feet come down · leave 0..1 = they go · pairs 0..25 · letters(c) */
export function laundromat(ctx, t, { land = 1, leave = 0, pairs = 0, letters, cam }) {
  const { x, y, r } = PORT;
  layer(ctx, cam, 0.9, (c) => {
    c.drawImage(laundry(), 0, 0);
    halo(c, x, y, 620, '#ffcf7a', 0.62 + 0.05 * Math.sin(t * 6.3), { grain: 0.3 });
    washDrum(c, x, y, r, t, { n: 9 });
    letters?.(c);
    halo(c, x, 960, 520, '#ffcf7a', 0.5, { flat: 0.2 });
  });
  layer(ctx, cam, 0.95, (c) => {
    for (let i = 0; i < 25; i++) {
      const u = clamp(pairs - i);
      if (u <= 0) continue;
      const to = wreathAt(i);
      const v = xo(u);
      const from = [i % 2 ? W + 160 : x - 1500, 940];
      const [px, py] = [mix(from[0], to.x, v), mix(from[1], to.y, v) - 120 * Math.sin(Math.PI * v)];
      const size = 104;
      c.save(); c.translate(px, py); c.rotate(to.a + Math.PI / 2 + (1 - v) * (i % 2 ? 7 : -7)); c.drawImage(sockSprite('pair', 0), -size * 0.68, -size * 0.68, size * 1.36, size * 1.36); c.restore();
    }
  });
  if (leave < 1) layer(ctx, cam, 1.1, (c) => {
    // two socks as tall as houses, they come down without a sound
    const lift = -1150 * (1 - xo(land)) - 1300 * s2(leave);
    const [gx, floorY] = [x - 690 - 200 * s2(leave), 1010];
    const near_ = clamp(1 + lift / 500);
    if (near_ > 0) form(c, (q) => q.ellipse(gx - 40, floorY + 6, 440 * near_, 30 * near_, 0, 0, 7), rgba('#070d3c', 0.75 * near_));
    giant(c, gx, floorY + lift, 2350, { only: ['legs'], eye: 60, far: 1500, yaw: 150, wide: 0.42, l: 0.45, r: 1, shade: 0.6, light: '#fff0cc', t });
  });
}

// ── 1.30, 1.31: seen from inside the drum ──
const [COLS, ROWS] = [8, 5];
const HATCH = (col, row) => ({ x: 190 + col * 220, y: 252 + row * 170, r: 62 });
const fortyMachines = () => still('forty machines', (c) => {
  form(c, rect(0, 0, W, H + 60), '#101f70', orb(960, 260, 980, '#4a68d8', 0.75), sh(0, H, 0, 800, '#0a1250', 0.8));
  form(c, rect(60, 34, W - 60, 154), '#0a1250', sh(60, 34, 400, 120, '#2744ac', 0.6));
  for (let row = 0; row < ROWS; row++) for (let col = 0; col < COLS; col++) {
    const { x, y, r } = HATCH(col, row);
    const g = Math.exp(-(((x - 960) / 760) ** 2) - ((y - 330) / 460) ** 2);
    form(c, (q) => q.roundRect(x - 106, y - 81, 212, 162, 8), mixHex('#2443ad', '#6f8ff0', 0.75 * g), sh(x - 106, y - 81, x + 20, y, mixHex('#7f9cf5', '#ffffff', 0.35 * g), 0.7), sh(x + 106, y + 81, x + 10, y, '#14247e', 0.75));
    form(c, (q) => q.arc(x, y + 6, r + 9, 0, 7), '#c3cff4', sh(x + r, y + r, x - 10, y - 10, '#5f75c4', 0.9));
    form(c, (q) => q.arc(x, y + 6, r, 0, 7), '#0a1146', sh(x - r, y - r, x, y, '#2f468f', 0.7));
    form(c, (q) => q.arc(x + 88, y - 66, 5, 0, 7), '#0a1146');
  }
  form(c, rect(0, 1024, W, H + 60), '#1b339a', sh(0, 1024, 0, 1080, '#5f86ea', 0.7));
}, W, H + 60);
const drumRim = () => still('drum rim', (c) => {
  form(c, rect(0, 0, W, H), '#6a4a5e', orb(960, 540, 1150, '#ffcf7a', 0.9), orbIn(960, 540, 1160, '#33205c', 0.9));
  for (let ring_ = 0; ring_ < 5; ring_++) for (let i = 0; i < 46; i++) { const a = (i + (ring_ % 2) / 2) * (6.2832 / 46); const d = 640 + ring_ * 96; form(c, (q) => q.ellipse(960 + d * Math.cos(a), 540 + d * Math.sin(a), 12 + 2 * ring_, 9 + 2 * ring_, a, 0, 7), '#2a1a4e'); }
  c.lineWidth = 40; c.strokeStyle = '#f6efff'; c.beginPath(); c.arc(960, 540, 566, 0, 7); c.stroke();
  c.lineWidth = 10; c.strokeStyle = '#7f8fd0'; c.beginPath(); c.arc(960, 540, 590, 0, 7); c.stroke();
  c.globalCompositeOperation = 'destination-out';
  form(c, (q) => q.arc(960, 540, 548, 0, 7), '#000');
});
/** All socks of the avalanche, each a pure function of the time since the hatches sprang open */
const AVALANCHE = () => memo('s1a avalanche', () => {
  const random = prng(1000);
  return Array.from({ length: 330 }, (_, i) => {
    const from = HATCH(Math.floor(random() * COLS), Math.floor(random() * ROWS));
    return { from, born: 0.02 + 1.35 * random() ** 1.1, drift: (random() - 0.5) * 760, spin: (random() - 0.5) * 9, size: 74 + 40 * random(), lane: random(), kind: i % 4 === 0 ? 'one' : 'pair', n: i % 3 };
  }).sort((a, b) => a.lane - b.lane);
});
/** out 1 = we look through the round glass … 0 = right behind it · letters(c) = on the board over the machines · burst = seconds since the hatches sprang open, below 0 they are shut */
export function fortyHatches(ctx, t, { rim = 1, letters, burst = -1, cam }) {
  layer(ctx, cam, 0.8, (c) => {
    c.drawImage(fortyMachines(), 0, 0);
    letters?.(c);
    for (let row = 0; row < ROWS; row++) for (let col = 0; col < COLS; col++) {
      const { x, y, r } = HATCH(col, row);
      const v = burst - 0.03 * ((col * 5 + row * 3) % 8);
      const open = v > 0 ? spring(v, 2.2, 6) : 0;
      if (open > 0.01) {
        form(c, (q) => q.arc(x, y + 6, r, 0, 7), '#ffcf7a', orb(x, y, r, '#fff3cf', 0.95));
        for (const [k, dx, dy] of [[0, -22, 16], [1, 24, 20], [2, 2, -14]]) c.drawImage(sockSprite('pair', k), x + dx - 40, y + dy - 34, 80, 80);
        halo(c, x, y, 110, '#ffcf7a', 0.35 * clamp(open));
      }
      const w = r * Math.cos(open * 1.9);
      form(c, (q) => q.ellipse(x - r + w, y + 6, Math.max(3, Math.abs(w)), r + 3, 0, 0, 7), open > 0.82 ? '#dfe6fb' : rgba('#8fb0ff', 0.3), sh(x - r, y - r, x, y, '#ffffff', 0.6));
      if (v < 0) form(c, (q) => { q.arc(x, y + 6, 0.8 * r, 3.5 + 0.12 * Math.sin(t * 0.9 + col), 4.3 + 0.12 * Math.sin(t * 0.9 + col)); q.arc(x, y + 6, 0.68 * r, 4.3, 3.5, true); q.closePath(); }, rgba('#cfdcff', 0.4));
    }
  });
  if (burst > 0) layer(ctx, cam, 1, (c) => {
    for (const { from, born, drift, spin, size, lane, kind, n } of AVALANCHE()) {
      const v = burst - born;
      if (v <= 0) continue;
      const floor_ = mix(930, 1120, lane);
      const fallen = Math.sqrt((2 * Math.max(10, floor_ - from.y)) / 2300);
      const near_ = mix(0.75, 2.3, lane);
      const grow = mix(0.7, near_, s2(lin(0, fallen + 0.7, v)));
      const roll_ = Math.max(0, v - fallen);
      const x = from.x + drift * lin(0, 1.4, v) + (from.x - 960) * 0.5 * roll_ * lane;
      const y = v < fallen ? from.y + 0.5 * 2300 * v * v : floor_ - Math.abs(Math.sin(roll_ * 6)) * 90 * Math.exp(-3.2 * roll_) + 60 * roll_ * lane;
      const s = size * grow;
      c.save(); c.translate(x, y - 0.3 * s); c.rotate(spin * v + n); c.drawImage(sockSprite(kind, n), -0.68 * s, -0.68 * s, 1.36 * s, 1.36 * s); c.restore();
    }
    heap(c, t, s2(lin(0.45, 1.75, burst)));
  });
  if (rim > 0) scaled(ctx, 960, 540, mix(2.05, 1, rim), (c) => c.drawImage(drumRim(), -960, -540, W, H));
}
/** The heap of socks that rises in front, u 0..1 = up to the middle of the picture */
export function heap(c, t, u, seed = 5) {
  if (u <= 0) return;
  const random = prng(seed);
  const top_ = (x) => 1290 - 800 * u + 120 * Math.sin((x / 124) * 0.55 + seed) * u;
  form(c, (q) => { q.moveTo(-60, H + 40); for (let x = -60; x <= W + 60; x += 60) q.lineTo(x, top_(x) + 70); q.lineTo(W + 60, H + 40); q.closePath(); }, '#3459bf');
  const rows = Math.ceil((H + 160 - 1290 + 800 * u + 120) / 118);
  for (let row = 0; row < Math.min(rows, 13); row++) for (let i = 0; i < 17; i++) {
    const [dx, dy, a, k] = [random() * 70, random() * 40, random() * 6.3, random()];
    const top = 1290 - 800 * u + row * 118 + 120 * Math.sin(i * 0.55 + seed) * u;
    const s = 176 + 34 * k;
    c.save(); c.translate(-40 + i * 124 + dx, top + dy + 5 * Math.sin(t * 5 + i + row) * (1 - u)); c.rotate(a + 0.8 * (1 - u) * (k - 0.5) * 6); c.drawImage(sockSprite(k < 0.3 ? 'one' : 'pair', i % 3), -0.68 * s, -0.68 * s, 1.36 * s, 1.36 * s); c.restore();
  }
}

// ── 1.33, 1.34: the people of paper ──
/** What each of them carries. The order from the left, he stands between the third and the fourth. */
export const CREW_OF_PAPER = ['wheel', 'box', 'goggles', 'goggles', 'phone', 'sock'];
const PAPER = { width: 0.5, ratio: 1 };
/** One of them, 1000 units high, feet at y = 0, 500 wide, cut out of folded paper: the left half lies in the light, the right half in the shadow of the fold. open 0..1 */
function paperPerson(c, thing, tone) {
  const cut = (one) => (q) => { // half a figure, one = side
    q.moveTo(0, -1000); q.bezierCurveTo(one * 84, -1000, one * 100, -912, one * 80, -856); q.bezierCurveTo(one * 66, -820, one * 38, -806, one * 34, -776);
    q.bezierCurveTo(one * 110, -768, one * 156, -748, one * 178, -700); q.lineTo(one * 262, -520); q.lineTo(one * 262, -424); q.lineTo(one * 218, -438); q.lineTo(one * 138, -590);
    q.lineTo(one * 124, -430); q.lineTo(one * 132, -20); q.lineTo(one * 150, 0); q.lineTo(one * 34, 0); q.lineTo(one * 24, -350); q.lineTo(0, -372); q.closePath();
  };
  form(c, cut(-1), tone[0], sh(-260, -900, -20, -500, tone[1], 0.8));
  form(c, cut(1), tone[2], sh(0, -700, 200, -600, tone[0], 0.55));
  const ink = '#2443ad';
  const print = (path, ...steps) => form(c, path, ink, ...steps);
  if (thing === 'wheel') { c.strokeStyle = ink; c.lineWidth = 26; c.beginPath(); c.arc(0, -520, 104, 0, 7); c.stroke(); print((q) => q.arc(0, -520, 28, 0, 7)); for (const a of [0.5, 2.64, 4.71]) print(limb([[0, -520], [100 * Math.cos(a), -520 + 100 * Math.sin(a)]], [13, 13], 8)); }
  if (thing === 'box') { print((q) => q.roundRect(-118, -560, 236, 190, 14)); form(c, rect(-118, -500, 118, -486), tone[1]); print((q) => { q.arc(-70, -346, 24, 0, 7); q.moveTo(94, -346); q.arc(70, -346, 24, 0, 7); }); }
  if (thing === 'phone') { print((q) => q.roundRect(-62, -640, 124, 226, 22)); form(c, (q) => q.roundRect(-44, -616, 88, 160, 8), tone[1]); for (let i = 0; i < 3; i++) print((q) => q.roundRect(i % 2 ? -14 : -34, -600 + i * 50, 50, 28, 12)); }
  if (thing === 'sock') { const line = (q) => { q.moveTo(-50, -660); q.lineTo(38, -660); q.lineTo(42, -500); q.bezierCurveTo(60, -470, 130, -470, 136, -430); q.bezierCurveTo(140, -390, 60, -384, 10, -392); q.bezierCurveTo(-60, -400, -50, -470, -50, -660); q.closePath(); }; form(c, line, ink, (q) => { for (const y of [-640, -586, -532]) form(q, rect(-60, y, 60, y + 26), tone[1]); form(q, [[46, -490], [74, -490], [54, -370], [26, -370]], tone[1]); form(q, [[100, -490], [126, -480], [112, -370], [84, -370]], tone[1]); }); }
  if (thing === 'goggles') { print((q) => q.roundRect(-104, -930, 208, 74, 30)); form(c, (q) => { q.ellipse(-46, -893, 34, 22, 0, 0, 7); q.ellipse(46, -893, 34, 22, 0, 0, 7); }, '#dff3ff'); }
}
const paperSprite = (i) => still(`paper ${CREW_OF_PAPER[i]} ${i}`, (c) => {
  c.translate(280, 1010);
  paperPerson(c, CREW_OF_PAPER[i], [['#e3e8fb', '#ffffff', '#b4c0ee'], ['#d6f0ee', '#ffffff', '#9fd0d4'], ['#efe6d2', '#fffdf4', '#cdbfae'], ['#efe6d2', '#fffdf4', '#cdbfae'], ['#ded6f6', '#ffffff', '#b3a6e0'], ['#dbe8ff', '#ffffff', '#a6bdf0']][i]);
}, 560, 1020);
/**
 * A garland of paper people, three to the left and three to the right of a gap for him.
 * x = middle of the gap, y = the line they stand on, h = their height, step = px from one to the next, gap = px from the middle to the first
 * open 0..1 = 0 all folded behind him … 1 = unfolded, or fn(k) with k = 0..2 from the inside to the outside · wind 0..1 with t · shadow = colour under them or null
 */
export function garland(ctx, x, y, h, t, { step = 0.46 * h, gap = 0.62 * h, open = 1, wind = 0.5, shadow = '#0b1650' } = {}) {
  const share = typeof open === 'function' ? open : () => open;
  for (const side of [-1, 1]) {
    let edge = x + side * (gap - step / 2) * clamp(share(0) * 1.2);
    for (let k = 0; k < 3; k++) {
      const u = clamp(share(k));
      if (u <= 0.01) break;
      const wide = step * Math.sin((u * Math.PI) / 2); // folded together it is narrow
      const mid = edge + (side * wide) / 2;
      const i = side < 0 ? 2 - k : 3 + k;
      const bend = wind * (0.05 * Math.sin(t * 1.9 - k * 0.8 + side) + 0.02 * Math.sin(t * 4.3 + i));
      const drop = 26 * (1 - xo(u));
      if (shadow) form(ctx, [[mid - 0.4 * wide, y], [mid + 0.4 * wide, y], [mid + 0.4 * wide + 0.16 * h, y + 0.15 * h], [mid - 0.4 * wide + 0.16 * h, y + 0.15 * h]], rgba(shadow, 0.32 * u));
      ctx.save();
      ctx.translate(mid, y - drop);
      ctx.transform(1, 0, bend, 1, 0, 0);
      ctx.scale((wide / step) * (1 + 0.03 * wind * Math.sin(t * 2.4 + i)), 1);
      ctx.drawImage(paperSprite(i), -0.28 * h * (step / (0.5 * h)) , -1.01 * h, 0.56 * h * (step / (0.5 * h)), 1.02 * h);
      if (u < 0.98) { ctx.globalAlpha *= 0.4 * (1 - u); }
      ctx.restore();
      edge += side * wide;
    }
  }
}
/** 1.34: before your house by day. The row stands on the path between the hedges */
const garden = () => still('garden', (c) => {
  form(c, rect(0, 0, W, H), '#7fa4f0', sh(0, 0, 0, 420, '#3f6ce0', 0.95), sh(0, 640, 0, 380, '#fff0cc', 0.9));
  for (const [x, y, w] of [[330, 160, 260], [1500, 120, 330], [980, 70, 180]]) form(c, (q) => { q.ellipse(x, y, w, 0.16 * w, 0, 0, 7); q.ellipse(x - 0.3 * w, y - 0.1 * w, 0.42 * w, 0.17 * w, 0, 0, 7); q.ellipse(x + 0.25 * w, y - 0.12 * w, 0.36 * w, 0.18 * w, 0, 0, 7); }, '#c9dbff', sh(x, y - 0.3 * w, x, y + 0.1 * w, '#ffffff', 0.9));
  const random = prng(18);
  for (let i = 0; i < 9; i++) { const [x, w, h] = [-80 + i * 236, 220 + 70 * random(), 120 + 120 * random()]; form(c, [[x, 610], [x, 610 - h], [x + w / 2, 520 - h], [x + w, 610 - h], [x + w, 610]], '#6f8fe2', sh(x, 0, x + w, 0, '#a9c0ff', 0.7)); form(c, rect(x + 0.4 * w, 620 - 0.8 * h, x + 0.55 * w, 620 - 0.5 * h), '#4a6ad0'); }
  for (const [x0, x1] of [[-40, 760], [1160, W + 40]]) form(c, (q) => { const n = 9; q.moveTo(x0, 720); for (let i = 0; i <= n; i++) q.quadraticCurveTo(mix(x0, x1, (i - 0.5) / n), 470 + 26 * Math.sin(i * 2.3), mix(x0, x1, i / n), 510 + 18 * Math.sin(i * 1.7)); q.lineTo(x1, 720); q.closePath(); }, '#1f6a78', sh(0, 470, 0, 600, '#7fd0c0', 0.8), sh(0, 730, 0, 620, '#0b3a56', 0.8));
  form(c, rect(-40, 690, W + 40, H + 40), '#3f9a94', sh(0, 690, 0, 860, '#a9e0c0', 0.8), sh(0, H, 0, 900, '#1a5f74', 0.8));
  form(c, [[-40, 742], [W + 40, 742], [W + 40, 838], [-40, 838]], '#e9e2d6', sh(0, 742, 0, 800, '#fffaf0', 0.8), sh(0, 840, 0, 815, '#a9b4dc', 0.7));
  form(c, [[850, 838], [1070, 838], [1330, H + 40], [590, H + 40]], '#e9e2d6', sh(0, H + 40, 0, 860, '#a9b4dc', 0.75));
});
export const ROW = { y: 780, h: 510, step: 246, gap: 254, him: 640 };
const OPENING = { x: 888, y: 640 }; // the middle of the opening
/** Your hall with a hole where the door stands open, his long shadow lies on the boards */
const hallAround = () => still('hall around', (c) => {
  const D = home.hall({ view: 'hall', light: 'day', open: 1, chain: 0, glow: 'moon', jacket: null });
  D.back(c, 0);
  halo(c, 888, 560, 1050, '#8fb0ff', 0.5, { grain: 0.5 });
  D.shadow(c, { ...D.at.giant, x: 888, y: 868, h: 690 }, (q) => giant(q, 888, 868, 690, COOL));
  c.globalCompositeOperation = 'destination-out';
  form(c, rect(707, 154, 1064, 866), '#000');
});
/** Socks that stay on the boards after the wave */
const LEFT_OVER = [[520, 1000, 150, 0.4, 0], [1180, 966, 140, 2.7, 1], [1330, 1030, 170, -0.5, 2], [300, 1040, 160, 2.2, 1], [690, 1050, 130, 3.4, 2]];
/**
 * 1.32 to 1.34. out 0 = he stands in your open door … 1 = the wall is gone and he stands in front of the house · open = see garland() · wind 0..1 · step 0..1 = you step aside · greets 0..1 = he bows his head to you
 */
export function onThePath(ctx, t, { wind = 1, open = 1, out = 1, step = 1, greets = 0, cam }) {
  const u = q4(out);
  const to = (a, b) => mix(a, b, u);
  if (u < 1) form(ctx, rect(0, 0, W, H), '#4a74e4');
  layer(ctx, cam, 0.7, (c) => scaled(c, 960, to(620, 540), to(0.92, 1), (q) => q.drawImage(garden(), -960, -540, W, H)));
  layer(ctx, cam, 1, (c) => {
    const z = Math.exp(mix(0, Math.log(5.6), u));
    const [x, y] = [to(OPENING.x, 960), to(868, ROW.y)];
    const wall = () => scaled(c, x, to(OPENING.y, 520), z, (q) => {
      q.translate(-OPENING.x, -OPENING.y);
      q.drawImage(hallAround(), 0, 0, W, H);
      for (const [sx, sy, size, a, n] of LEFT_OVER) { q.save(); q.translate(sx, sy); q.rotate(a); q.drawImage(sockSprite('one', n), -size / 2, -size / 2, size, size); q.restore(); }
    });
    if (u < 1) wall();
    garland(c, x, y, to(560, ROW.h), t, { step: to(300, ROW.step), gap: to(300, ROW.gap), wind, open, shadow: '#1a3f74' });
    if (u > 0) form(c, [[880, 784], [1040, 784], [1150, 862], [960, 862]], rgba('#1a3f74', 0.32 * u));
    giant(c, x, y + 4, to(690, ROW.him), { ...COOL, nod: COOL.nod + 0.3 * greets, yaw: -14 * greets, l: to(0.8, COOL.l), r: to(0.8, COOL.r), shade: to(0.55, COOL.shade), t, eyes: 0 });
  });
  layer(ctx, cam, 1.1, (c) => {
    const [x, y, h] = [to(mix(560, 500, step), 774), to(1006, 1014), to(400, 330)];
    form(c, [[x - 32, y - 2], [x + 32, y - 2], [x + 116, y + 76], [x + 26, y + 76]], rgba('#1a3f74', 0.4));
    personF(c, x, y, h, { t, ...WHO.you, back: 1, turn: 0.25, arms: 'down', l: to(0.4, 1), r: to(0.9, 0.5), shade: to(0.5, 0.35) });
  });
}
/** He in cool daylight: no eyes, no gold, his arms hang */
export const COOL = { yaw: 0, l: 1, r: 0.45, shade: 0.35, light: '#f3f7ff', nod: -0.05 };

// ── from one picture to the next ──
/** Where a point of a layer stands on the screen: the counterpart of layer() */
export const onScreen = ([x, y, r = 0], cam, depth = 1) => {
  const zoom = 1 + ((cam.z ?? 1) - 1) * (0.35 + 0.65 * depth);
  return [W / 2 + (x - W / 2 - (cam.x || 0) * depth) * zoom, H / 2 + (y - H / 2 - (cam.y || 0) * depth) * zoom, r * zoom];
};
/** A whole picture, zoomed so that the circle `own` lands on the circle `now`, never past its own edges. → what is covered */
function pinned(ctx, draw, own, now, free) {
  const z = free ? now[2] / own[2] : Math.max(1, now[2] / own[2]);
  const hold = (p, q, size) => (z >= 1 ? clamp(q - p * z, size - size * z, 0) : q - p * z);
  const [x, y] = [hold(own[0], now[0], W), hold(own[1], now[1], H)];
  scaled(ctx, x, y, z, draw);
  return [x, y, x + W * z, y + H * z];
}
/**
 * We go through a round thing: the circle `from` of the old picture and the circle `to` of the new one are one circle, [x, y, r] on the screen.
 * The new picture opens inside it and grows past its edge. flat 0..1 = the circle lies down while it opens · edge = colour of its rim
 */
export function through(ctx, u, before, after, { from, to, flat = 0, edge = '#fff0cc', fill = 0.34 }) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const v = s2(lin(0, 0.72, u));
  const now = [mix(from[0], to[0], v), mix(from[1], to[1], v), Math.exp(mix(Math.log(from[2]), Math.log(to[2]), v))];
  pinned(ctx, before, from, now, false);
  const inner = now[2] * s2(lin(0, fill, u));
  const far = Math.hypot(Math.max(to[0], W - to[0]), Math.max(to[1], H - to[1])) + 60;
  const grown = u < 0.5 ? inner : mix(now[2], far, c3(lin(0.5, 1, u)));
  const ry = grown * (1 - flat * Math.sin(Math.PI * lin(0.15, 1, u)));
  const path = (q) => q.ellipse(now[0], now[1], Math.max(1, grown), Math.max(1, ry), 0, 0, 7);
  inside(ctx, path, (q) => { q.fillStyle = '#0a1250'; q.fillRect(0, 0, W, H); pinned(q, after, to, now, now[2] < to[2]); });
  if (edge) { ctx.save(); ctx.strokeStyle = edge; ctx.lineWidth = Math.max(3, 0.022 * grown) * (1 - lin(0.75, 1, u)) + 0.01; ctx.beginPath(); path(ctx); ctx.stroke(); ctx.restore(); }
}
const c3 = (x) => x * x * (3 - 2 * x);
/** The picture turns over in tiles, a wave from the point [x, y]. size = px of a tile that divides the picture */
export function tilesTurn(ctx, u, before, after, { from = [0, 0], size = 120, joint = '#0b4a7c', wave = 0.34 }) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const [old, fresh] = [onPage('tiles old', before), onPage('tiles new', after)];
  ctx.fillStyle = joint; ctx.fillRect(0, 0, W, H);
  const far = Math.hypot(Math.max(from[0], W - from[0]), Math.max(from[1], H - from[1]));
  for (let y = 0; y < H; y += size) for (let x = 0; x < W; x += size) {
    const [cx, cy] = [x + size / 2, y + size / 2];
    const v = s2(lin(0, wave, u - (1 - wave) * (Math.hypot(cx - from[0], cy - from[1]) / far)));
    const wide = Math.abs(Math.cos(v * Math.PI));
    if (wide < 0.02) continue;
    const gap = 5 * Math.sin(Math.PI * v);
    ctx.drawImage(v < 0.5 ? old : fresh, x, y, size, size, cx - (size / 2 - gap) * wide, y + gap, (size - 2 * gap) * wide, size - 2 * gap);
    if (v > 0 && v < 1) { ctx.fillStyle = v < 0.5 ? rgba('#0a1250', 0.5 * (1 - wide)) : rgba('#ffffff', 0.35 * (1 - wide)); ctx.fillRect(cx - (size / 2 - gap) * wide, y + gap, (size - 2 * gap) * wide, size - 2 * gap); }
  }
}
/** The camera tips over an edge: the old picture folds away upwards, the new one, which joined it below, comes up to us */
export function tipOver(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const [old, fresh] = [onPage('tip old', before), onPage('tip new', after)];
  const a = (s2(u) * Math.PI) / 2;
  const hinge = H * (1 - Math.sin(a)); // the edge between the two on the screen
  const face = (picture, y0, y1, w0, w1, dark) => {
    const n = 90;
    for (let i = 0; i < n; i++) {
      const [p, q] = [i / n, (i + 1) / n];
      const w = mix(w0, w1, (p + q) / 2);
      ctx.drawImage(picture, 0, p * H, W, H / n, W / 2 - (W * w) / 2, mix(y0, y1, p) - 0.4, W * w, (y1 - y0) / n + 0.8);
    }
    ctx.fillStyle = rgba('#070d3c', dark); ctx.fillRect(0, y0, W, y1 - y0);
  };
  const near = 0.16 * Math.sin(2 * a); // the edge comes towards us
  if (hinge > 1) face(old, hinge - H * Math.cos(a) < 0 ? 0 : hinge - H * Math.cos(a), hinge, 1, 1 + near, 0.55 * Math.sin(a));
  face(fresh, hinge, H, 1 + near, 1, 0.45 * Math.cos(a));
  ctx.fillStyle = rgba('#eafffb', 0.8 * Math.sin(2 * a)); ctx.fillRect(0, hinge - 2, W, 4);
}
/** A joint of the wall glows and the wall opens along it, x = where */
export function splitAt(ctx, u, before, after, x, glow = '#ffe0a0') {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const old = onPage('split old', before);
  const line = s2(lin(0, 0.32, u));
  const open = q4(lin(0.24, 1, u));
  after(ctx);
  const wide = open * (Math.max(x, W - x) + 40);
  ctx.drawImage(old, 0, 0, x, H, -wide, 0, x, H);
  ctx.drawImage(old, x, 0, W - x, H, x + wide, 0, W - x, H);
  const shine = 1 - lin(0.75, 1, u);
  for (const one of [x - wide, x + wide]) { ctx.fillStyle = glow; ctx.globalAlpha = shine; ctx.fillRect(one - 4, H * (1 - line), 8, H * line); ctx.globalAlpha = 1; }
}
/** Water runs over the old picture from the left and leaves the new one, its front is a tongue with a bright edge */
export function washOver(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  before(ctx);
  const front = (y) => mix(-420, W + 160, s2(u)) + 210 * Math.sin((y / H) * Math.PI) + 46 * Math.sin(y * 0.012 + 5 * u) + 18 * Math.sin(y * 0.031 - 7 * u);
  const path = (back) => (q) => { q.moveTo(-60, -20); for (let y = -20; y <= H + 20; y += 20) q.lineTo(front(y) - back, y); q.lineTo(-60, H + 20); q.closePath(); };
  form(ctx, path(-46), rgba('#5f7ce0', 0.55));
  form(ctx, path(-10), '#fff0cc');
  inside(ctx, path(0), after);
}
