// Part 5b, 5.30 to 5.61 and the end picture: who is in there, who is let in, and your own door.
import {
  art, bk, blob, canvas, clamp, dress, flatLook, form, H, halo, lin, memo, mix, mixHex, orb, P, plate, limb, personF, personS, prng, rgba, s2, scaled, sh, spline, stage, trace, type, unit, W, withUnit,
} from '../../../../bausatz/index.mjs';
import { giant, giantAt, mixPose, pilot, pilotAt, POSE as STAND, thread } from './robot.mjs';
import { partsOf } from './robot_parts.mjs';
import { skeleton } from './robot_rig.mjs';
import { bucket, goggles, sock } from './things.mjs';
import { FIVE, part, sprue, sprueAt } from './sprue.mjs';
import { little, twoEyes } from './tokyo.mjs';
import { phone } from './hands_props.mjs';
import { aim, hand, handAt, mixPose as mixHand, pat, POSE as HAND } from './hands.mjs';
import { FOLD, foldAndPat, patTowel } from './hands_fold.mjs';
import { SHELL, WHO } from './look.mjs';
import { worn } from './hands_together.mjs';
import * as home from './home.mjs';
import { CHAIN } from './home_hall.mjs';
import { LEAF } from './home_door.mjs';
import { breath, handShape, joint } from '../../../../bausatz/person-parts.mjs';
import { humanInside, productSign } from './s1a_parts.mjs';
import { bellOf, bellPlate, endlessWall, plateButton, styleAt } from './doorwall.mjs';
import { youInside } from './s3_parts.mjs';
import { counter, dust, FOLD_AT, goldenWindow, MOTHER } from './s2a_parts.mjs';
import { foldTogether, inTheDoor, theirShade } from './s5b_fold_parts.mjs';
import { asPicture, faded, framed, onItsPage, placed, pointBetween, veil, within } from './s2b_parts.mjs';

// ═════════════════════════ tools ═════════════════════════
/** A drawing that is painted once: still(name, draw(c), width, height, density) */
const still = (name, draw, w = W, h = H, density = 1) => art(`s5b ${name} ${w}x${h}@${density}`, w, h, (c) => withUnit(density, () => draw(c)), density);
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** A whole picture, figures and all, at part strength: painted first, then it fades as one, and nothing in it shines through anything else. A camera belongs into draw */
export const asOne = (ctx, alpha, draw) => { if (alpha > 0) asPicture(ctx, [0, 0, W, H], alpha, draw); };

// ═════════════════════════ 5.30 · nobody at the controls ═════════════════════════
/** x = where the thread hangs, y, h, yaw = how he stands, end = height of its end: there the chain of 5.29 arrives */
const LONE = { x: 1249, y: 1000, h: 880, yaw: 112, end: 540 };
const SEEN = { x: 3800, y: 1500 }; // the foot of the giant in the painted land
/** density 1.8 = only the piece round his foot, for the camera down there */
const LAND = { w: 5800, h: 1900, near: [SEEN.x - 900, SEEN.y - 700, 2000, 860] };
const landscape = (near = false) => still(near ? 'land at his foot' : 'land', (c) => {
  if (near) c.translate(-LAND.near[0], -LAND.near[1]);
  const [X, Y] = [SEEN.x, SEEN.y];
  const ridge = (points, foot, colour, crest, thick) => {
    const top = Math.min(...points.map((q) => q[1]));
    form(c, (q) => blob(q, [[-100, foot, 1], [-100, points[0][1], 1], ...points, [5900, points.at(-1)[1], 1], [5900, foot, 1]]), colour, sh(0, top - 10, 0, top + thick, crest, 0.75), sh(0, Y - 60, 0, Y - 420, '#5a3f9c', 0.55));
  };
  ridge([[300, Y - 420], [900, Y - 640], [1500, Y - 560], [2100, Y - 860], [2500, Y - 1030], [2900, Y - 940], [3500, Y - 620], [4200, Y - 760], [5700, Y - 560]], Y + 300, '#2b2a72', '#7f74cf', 420);
  ridge([[200, Y - 210], [800, Y - 330], [1500, Y - 230], [2200, Y - 420], [2900, Y - 300], [3600, Y - 380], [5700, Y - 220]], Y + 300, '#1d2061', '#5a5bb8', 260);
  const chance = prng(12);
  const roofs = Array.from({ length: 56 }, (_, i) => [90 + i * 104 + 50 * chance(), Y - 120 - 170 * chance() * (0.5 + 0.5 * Math.sin(i * 0.7)), 50 + 26 * chance(), chance()]);
  for (const [x, y, w, r] of roofs.sort((a, b) => a[1] - b[1])) {
    form(c, rect(x - w * 0.8, y - w * 0.7, x + w * 0.8, y + 220), '#161a55', sh(x - w, 0, x + w, 0, '#3b3f94', 0.5));
    form(c, [[x - w, y - w * 0.66], [x, y - w * 1.35], [x + w, y - w * 0.66]], '#0f1244', sh(x - w, 0, x + 0.3 * w, 0, '#5b5bb4', 0.6));
    if (r > 0.5) { form(c, rect(x - w * 0.3, y - w * 0.4, x + w * 0.02, y - w * 0.02), '#ffc873'); halo(c, x - w * 0.14, y - w * 0.2, w * 1.3, '#ffb45c', 0.4); }
  }
  form(c, (q) => blob(q, [[-100, Y + 260, 1], [-100, Y - 40, 1], [900, Y - 70], [2200, Y - 30], [3400, Y - 34], [5900, Y - 90, 1], [5900, 1900, 1], [-100, 1900, 1]]), '#171a56', sh(0, Y - 90, 0, Y + 70, '#454aa4', 0.8), sh(0, 1800, 0, Y + 60, '#070a2c', 0.8));
}, ...(near ? [LAND.near[2], LAND.near[3], 1.8] : [LAND.w, LAND.h, 0.65]));
const nightSky = () => still('night sky', (c) => {
  c.drawImage(plate(W, H, (x, y) => clamp(0.08 + 0.8 * (y / 1000) ** 1.35 + 0.16 * Math.exp(-(((x - 1249) / 620) ** 2) - ((y - 620) / 420) ** 2)), [[0, '#0c1038'], [0.35, '#24246e'], [0.7, '#4d3c98'], [1, '#9a6fc0']], { grain: 0.3, seed: 31 }), 0, 0);
  const chance = prng(8);
  for (let i = 0; i < 90; i++) form(c, (q) => q.arc(W * chance(), 620 * chance() ** 1.4, mix(0.9, 2.4, chance() ** 3), 0, 7), rgba('#e4e6ff', 0.25 + 0.65 * chance()));
});
/** Clouds over the painted land: [x from his foot, height over the ground, half the width, before him?]. They hang so high that they come down into the picture only while he grows through them */
const CLOUDS = [[-1950, 1640, 620, false], [1050, 2080, 560, false], [-760, 2420, 430, false], [460, 1270, 430, true], [-2900, 2250, 520, false]];
const cloud = (w) => still(`cloud ${w}`, (c) => {
  const puffs = [[-0.72, -0.1, 0.17], [-0.4, -0.2, 0.25], [0, -0.3, 0.33], [0.38, -0.2, 0.26], [0.7, -0.09, 0.16]];
  c.translate(1.05 * w, 0.7 * w);
  form(c, (q) => { q.roundRect(-0.96 * w, -0.17 * w, 1.92 * w, 0.18 * w, 0.09 * w); for (const [x, y, r] of puffs) { q.moveTo((x + r) * w, y * w); q.arc(x * w, y * w, r * w, 0, 7); } }, '#4a4298', sh(-0.9 * w, -0.66 * w, 0.1 * w, -0.05 * w, '#a79be0', 0.85), sh(0, 0.1 * w, 0, -0.26 * w, '#2b2a72', 0.8));
}, 2.1 * w, 0.8 * w, 0.9);
/** c in px of the painted land */
const clouds = (c, t, front) => { for (const [x, up, w, before] of CLOUDS) if (before === front) c.drawImage(cloud(w), SEEN.x + x - 1.05 * w + 14 * (t - 965), SEEN.y - up - 0.7 * w, 2.1 * w, 0.8 * w); };
/** What hung on the hands of somebody: goggles and two gloves, empty. at = the nail, size = width of the goggles, swing in radians, warm 0..1 = the light of your window falls on them */
const leftBehind = (ctx, at, size, swing, warm, light) => {
  const things = [(c) => worn(c, 0, 1.46 * size, 0.95 * size, { way: 'nail', sway: swing * 46, ...light }), (c) => goggles(c, 0, 0.95 * size, size, { big: true, strap: 'hung', ...light })];
  const hung = (draw) => (c) => { c.save(); c.translate(...at); c.rotate(swing); draw(c); c.restore(); };
  for (const thing of things) onItsPage(ctx, (c) => {
    hung(thing)(c);
    const x = at[0] - (Math.sin(swing) + 0.5) * size - Math.abs(swing) * 1.5 * size; // left of all of it: a light that begins inside would draw a line there
    c.globalCompositeOperation = 'source-atop';
    for (const [reach, share] of [[0.12 + 1.5 * Math.abs(swing), 0.75], [0.46 + 1.5 * Math.abs(swing), 0.4]]) sh(x, 0, x + reach * size, 0, '#ffdfa6', share * warm)(c);
    edgeLight(c, hung(thing), [0.026 * size, 0.009 * size], '#ffe9bd', Math.min(1, 1.3 * warm)); // the window finds every edge that turns to it, each finger too
  });
};
/** A bright rim on what the page holds: all of it that does not lie under the same drawing once more, moved [x, y] px away from the light */
const edgeLight = (c, draw, [x, y], colour, alpha) => {
  if (alpha <= 0) return;
  c.globalCompositeOperation = 'source-over';
  const rim = (q) => { q.save(); draw(q); q.restore(); q.globalCompositeOperation = 'source-in'; q.fillStyle = colour; q.fillRect(-W, -H, 3 * W, 3 * H); q.globalCompositeOperation = 'destination-out'; onItsPage(q, (z) => { z.translate(x, y); draw(z); }); };
  faded(c, alpha, (q) => asPicture(q, [0, 0, W, H], 1, rim));
};
/**
 * level 0..1 = the cyan stands so high in him · grown 0..1 = the land falls away under him: roof, hill, stars · dive 0..1 = the camera falls down to his sock (5.31), a true way through the same land
 * swing = radians · line 0..1 = the thread: at first it is still a chain, and somebody else draws it · things = what hangs on it
 */
export function nobodyThere(ctx, t, { level = 0, grown = 0, dive = 0, swing = 0, line = 1, things = true } = {}) {
  if (dive < 1) ctx.drawImage(nightSky(), 0, 0);
  const { h, foot, zoom } = lone(grown, dive);
  const overLand = (draw) => { if (grown > 0 && dive < 1) placed(ctx, foot, zoom, [SEEN.x, SEEN.y], draw); };
  const cyan = '#49d9ff';
  halo(ctx, foot[0], foot[1] - 0.5 * h, mix(500, 900, level), cyan, 0.4 * level, { grain: 0.4 });
  overLand((c) => clouds(c, t, false));
  placed(ctx, foot, zoom, [SEEN.x, SEEN.y], (c) => {
    c.drawImage(landscape(), 0, 0, LAND.w, LAND.h);
    faded(c, lin(0.6, 1, dive), (q) => q.drawImage(landscape(true), ...LAND.near));
    if (dive < 0.9) home.house(c, SEEN.x - 960, SEEN.y + 12, 940, { from: 'corner', light: 'night', window: 1, lamp: 1 });
  });
  halo(ctx, foot[0], foot[1] - 6, mix(320, 520, grown) * mix(1, 2, dive), cyan, 0.75 * level, { flat: 0.22, grain: 0.5 });
  if (dive >= 1) { ctx.drawImage(hugeLegs(), 0, -LEGS_UP, W, H + LEGS_UP); return; }
  const him = { ...HIM(t * (1 - dive), grown), ...(dive > 0 ? { only: ['legs'], eye: mix(430, 60, dive), far: Math.exp(mix(Math.log(3400), Math.log(1100), dive)) } : {}) };
  const whole = h < 3050; // so long something of him above the legs is in the picture
  if (whole) him.only = undefined;
  if (level < 1) giant(ctx, ...foot, h, him);
  if (level > 0) onItsPage(ctx, (c) => {
    giant(c, ...foot, h, { ...him, ...FULL, ground: level < 1 ? 0 : him.ground }); // his shadow never leaves
    const top = foot[1] - h * 1.02 * level;
    if (level >= 1) return;
    const wave = Array.from({ length: 41 }, (_, i) => [foot[0] - 420 + 21 * i, top + 7 * Math.sin(i * 0.9 + 6 * t) + 4 * Math.sin(i * 0.37 - 4 * t)]);
    c.save();
    c.globalCompositeOperation = 'destination-in';
    c.beginPath();
    trace(c, [...wave, [foot[0] + 420, H + 60], [foot[0] - 420, H + 60]]);
    c.fill();
    c.restore();
  });
  overLand((c) => clouds(c, t, true));
  if (dive > 0.25) faded(ctx, lin(0.25, 0.5, dive), (c) => placed(c, foot, h / SOCK_AT.h, [SOCK_AT.x, SOCK_AT.y], (q) => youKnock(q, t, []))); // tiny, but you are there before we are
  if (whole) nobodyThread(ctx, t, { level, grown, dive, swing, line, things });
}
/** He, full of software */
const FULL = { ground: 0, shell: { dark: '#0d5f9c', base: '#27b4e6', lit: '#c8f6ff', joint: '#0b3f7c', visor: '#0b1030' }, l: 1, r: 0.8, light: '#d8fbff' };
const SOCK_AT = { x: 900, y: 950, h: 3800 }; // where he stands when the camera is at his foot
const LEGS_UP = 260;
const hugeLegs = () => still('huge legs', (c) => giant(c, SOCK_AT.x, SOCK_AT.y + LEGS_UP, SOCK_AT.h, { ...HIM(0, 1), ...FULL, ground: 0.8, only: ['legs'], eye: 60, far: 1100 }), W, H + LEGS_UP, 1.6);
const HIM = (t, grown = 0) => ({ yaw: LONE.yaw, t, ground: 0.7, l: 1, r: 0.35, shade: 0.8, light: '#c9c4ff', turn: 0.1, nod: 0.12 * grown });
/** How large he is and where he stands: the socket in his back is always at LONE.x. zoom = px per unit of the painted land */
const lone = (grown, dive = 0) => {
  const { x, y } = memo('s5b socket', () => giantAt(0, 0, 1000, HIM(0)).back);
  const high = LONE.h * mix(1, 1.1, grown);
  const h = high * (SOCK_AT.h / high) ** dive;
  const go = (h - high) / (SOCK_AT.h - high); // the foot runs in a straight line while everything grows
  const from = [LONE.x - (x * high) / 1000, mix(LONE.y, 1016, grown)];
  const foot = [mix(from[0], SOCK_AT.x, go), mix(from[1], SOCK_AT.y, go)];
  return { h, foot, zoom: (mix(1, mix(0.35, 0.4, dive), grown) * h) / high, socket: [foot[0] + (x * h) / 1000, foot[1] + (y * h) / 1000] };
};
const nobodySocket = (grown) => lone(grown).socket;
const HUNG = { l: 0.9, top: 0.4, shade: 0.7 };
/** Where the lower end of the thread swings to, below the socket `top` in his back. Positive = to the left, like the things on it */
const threadEnd = (top, { swing = 0, grown = 0 }, small = mix(1, 0.6, grown)) => [top[0] - Math.sin(swing) * 210 * small, mix(LONE.end, top[1] + 383 * small, grown)];
/** The thread from the socket in his back, and what hangs on it. line 0..1, end = [x, y] if it is somewhere else than it would swing to */
function nobodyThread(ctx, t, { level = 0, grown = 0, dive = 0, swing = 0, line = 1, things = true, end = null }) {
  const { socket: top, h } = lone(grown, dive);
  const small = mix(1, 0.6, grown) * (h / lone(grown).h);
  const [x, low] = end ?? threadEnd(top, { swing, grown }, small);
  const y = low - 620 * lin(0.25, 0.8, dive) ** 2; // we fall past it: the thread takes it up and out of the picture
  faded(ctx, Number(line), (c) => {
    form(c, (q) => q.arc(...top, 9 * small, 0, 7), '#10143f', sh(top[0] - 9, top[1] - 9, top[0] + 4, top[1] + 4, '#8d92d6', 0.9));
    thread(c, top, [x, y], { glow: 0.25, slack: 0, width: 4.4 * small });
  });
  if (things) leftBehind(ctx, [x, y], 216 * small, swing * 1.25, 1 - 0.6 * grown, { ...HUNG, r: mix(0.4, 1, level) });
}
/** The things on the thread swing on for a while, seconds since they came down */
const pendulum = (since) => (since < 0 ? 0 : 0.2 * Math.exp(-0.16 * since) * Math.sin(2.35 * since) + 0.02 * Math.sin(0.9 * since));

/** The state of the picture at the second t. s = helpers of any shot: only rows and words are asked */
export function nobodyNow(t, s) {
  const word = (row, text) => s.T.G(text, undefined, s.r(row) - 0.3);
  const [start, only, smarter, know] = [s.r('5.30'), word('5.30', 'only'), word('5.30', 'smarter'), word('5.30', 'know')];
  return { swing: pendulum(t - start - 0.35), level: s2(lin(only, smarter + 0.5, t)), grown: s2(lin(only - 0.15, know + 0.12, t)) }; // he grows as long as the sentence goes on
}

// ═════════════════════════ 5.31 to 5.33 · his sock ═════════════════════════
// The glass of his shin, clockwise, and the middle of the turned-down cuff
const SHIN = [[884, 262], [890, 190], [906, 122], [932, 64], [968, 24], [1010, 4], [1100, -6], [1200, 6], [1290, 42], [1343, 88], [1368, 150], [1376, 192], [1366, 260], [1342, 344], [1300, 322], [1200, 290], [1100, 268], [1000, 256], [900, 256]];
const CUFF = { x: 1096, y: 322, w: 344, h: 66, turn: 0.155 };
const AMBER = { skin: ['#ffb14e', '#fff0c0', '#d9602a'], coat: ['#ffb14e', '#fff0c0', '#d9602a'] };
/** Who taught it: coat, light, shade, hair and its cut. All of them in amber, they are the people of 5.35 */
const TEACHERS = [['#f3a04a', '#ffe6ac', '#a3521f', '#5a2b15', 'short'], ['#ffc878', '#fff4d0', '#b8652a', '#7a3f1c', 'bun'], ['#dd7a3c', '#ffdc98', '#8a3f1e', '#43200f', 'bob'], ['#f6b85c', '#ffeab4', '#a65a26', '#8f4a1e', 'curl']];
/** One of them behind a table, whose edge is the lower edge of the picture: 130 × 150 */
const teacher = (n) => still(`teacher ${n}`, (c) => {
  const [coat, bright, dark, hair, cut] = TEACHERS[n];
  const look = dress([coat, bright, dark], ['#e8a05c', '#ffe2ae', '#9a4f2a'], { hair });
  personF(c, 65, 262, 250, { look, hair: cut, arms: 'none', turn: n % 2 ? 0.16 : -0.12, nod: -0.62, l: 1, r: 0.5, shade: 0.6 });
  for (const side of [-1, 1]) form(c, limb([[65 + side * 25, 71], [65 + side * 34, 96], [65 + side * 35, 118]], [11, 10, 9], 16), side < 0 ? coat : mixHex(coat, dark, 0.3), sh(65 + side * 46, 0, 65 + side * 30, 0, side < 0 ? bright : dark, 0.7));
}, 130, 150, 2);
/** Two hands of amber fold a small towel, one of the pictures of this movement: 200 × 110, the towel lies at (100, 84). sec as in foldAndPat() */
const foldingPair = (sec) => {
  const step = Math.round(clamp(sec, 0, 4.1) * 15);
  return still(`amber pair ${step}`, (c) => foldAndPat(c, 100, 84, 62, step / 15, { look: AMBER, l: 0.6, r: 0.4, shade: 0.7, size: 44, elbows: [[64, 44], [136, 44]], cloth: { colours: ['#fff0cf', '#ffffff', '#c98a5a'] } }), 200, 110, 2);
};
/** They stand at their tables, row behind row, into the depth of the cyan, and fold. a 0..1 = one row after the other comes up behind its tables, sec = seconds since then */
function thousandHands(ctx, a, sec) {
  if (a <= 0) return;
  const chance = prng(44);
  within(ctx, SHIN, (c) => {
    c.drawImage(still('inside his shin', (q) => q.drawImage(plate(520, 380, (x, y) => clamp(0.95 - Math.abs(y - 96) / 150 - 0.3 * Math.abs(x - 250) / 260), [[0, '#0a3a78'], [0.5, '#1583c4'], [1, '#8fecff']], { grain: 0.3, seed: 6 }), 0, 0), 520, 380, 2), 870, -20);
    for (let row = 5; row >= 0; row--) {
      const near = 1 / (1 + 0.34 * row);
      const y = 30 + 224 * near ** 1.2;
      const on = s2(lin(row * 0.1, row * 0.1 + 0.34, a));
      const step = 122 * near;
      const count = Math.ceil(300 / step);
      if (row < 5) form(c, SHIN, rgba('#2f9ed6', 0.13)); // the haze between the rows
      const places = [];
      for (let i = -count; i <= count; i++) {
        const [x, phase, who] = [1112 + (i + (row % 2) * 0.5) * step, 2.2 * chance(), Math.floor(4 * chance())];
        if (x > 800 && x < 1460) places.push([x, phase, who]);
      }
      halo(c, 1124, y - 40 * near, 330, '#ffb55a', 0.4 * on * near, { flat: 0.3, grain: 0.3 });
      if (on > 0) for (const [x, , who] of places) { // each comes up from behind the table
        const high = 150 * near * on;
        const face = teacher(who);
        c.drawImage(face, 0, 0, face.width, face.height * on, x - 65 * near, y - high, 130 * near, high);
      }
      form(c, rect(840, y - 1, 1420, y + 17 * near), '#8a4a34', sh(0, y - 6 * near, 0, y + 13 * near, '#ffd08a', 0.35 + 0.6 * on)); // the top of the table
      form(c, rect(840, y + 16 * near, 1420, y + 24 * near), '#3a2358');
      if (on > 0.7) for (const [x, phase] of places) {
        c.save();
        c.globalAlpha *= lin(0.7, 1, on);
        c.drawImage(foldingPair(phase + sec), x - 100 * near, y - 72 * near, 200 * near, 110 * near);
        c.restore();
      }
    }
    form(c, SHIN, null, sh(870, 0, 930, 0, '#d8fbff', 0.8), sh(1392, 100, 1330, 90, '#d8fbff', 0.5)); // the glass in front of them
  });
}
/** The name tape on the cuff, like at summer camp: it flutters in from the right and is sewn on stitch by stitch. laid, sewn, line 0..1 · stuck 0..1 = after the last stitch the needle goes into the wool and stays there */
function nameTape(ctx, laid, sewn, line, stuck) {
  if (laid <= 0) return;
  ctx.save();
  ctx.translate(CUFF.x, CUFF.y);
  ctx.rotate(CUFF.turn);
  const [w, h] = [CUFF.w, CUFF.h];
  const flap = (1 - laid) ** 2;
  ctx.translate(720 * flap, -330 * flap + 46 * Math.sin(laid * 7) * (1 - laid));
  ctx.rotate(0.9 * flap + 0.3 * Math.sin(laid * 9) * (1 - laid));
  form(ctx, rect(-w / 2 + 5, -h / 2 + 7 + 60 * flap, w / 2 + 5, h / 2 + 7 + 90 * flap), rgba('#2a2a6a', 0.5 * lin(0.6, 1, laid)));
  form(ctx, (c) => c.roundRect(-w / 2, -h / 2, w, h, 4), '#fff3da', sh(-w / 2, -h, 0, h / 2, '#ffffff', 0.7), sh(w / 2 + 10, h / 2, w / 4, -h / 2, '#b9a8cf', 0.6));
  type(ctx, 'PROPERTY OF', -w / 2 + 20, 10, { size: 29, font: 'sans', weight: 700, sp: 1, color: '#2e55c0' });
  form(ctx, rect(76, 12, 76 + 78 * line, 15), '#2e55c0');
  // the stitches go round, the needle leads
  const [a, b] = [w / 2 - 7, h / 2 - 7];
  const way = [[-a, -b], [a, -b], [a, b], [-a, b], [-a, -b]];
  const lengths = way.slice(1).map(([x, y], i) => Math.hypot(x - way[i][0], y - way[i][1]));
  const total = lengths.reduce((sum, one) => sum + one, 0);
  const spot = (far) => { let i = 0; while (i < 3 && far > lengths[i]) far -= lengths[i++]; const u = clamp(far / lengths[i]); return [mix(way[i][0], way[i + 1][0], u), mix(way[i][1], way[i + 1][1], u)]; };
  const done = total * lin(0, 0.95, sewn);
  ctx.lineCap = 'round';
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#d98a2b';
  ctx.beginPath();
  for (let far = 4; far < done - 4; far += 15) { ctx.moveTo(...spot(far)); ctx.lineTo(...spot(Math.min(done, far + 9))); }
  ctx.stroke();
  if (done > 0 && stuck < 0.95) { // in and out of the cloth
    const [x, y] = spot(done);
    const up = 16 + 12 * Math.abs(Math.sin(done / 15 * Math.PI));
    const eye = pointBetween([x + 58 + up * 0.6, y - up * 1.1], [x, y], stuck);
    const tip = pointBetween([x + 4 + up * 0.35, y - up * 0.42], [x, y], Math.min(1, 2 * stuck));
    const middle = pointBetween([x + 34 + up * 0.5, y - up * 0.8 - 2], pointBetween(eye, tip, 0.5), Math.min(1, 2 * stuck));
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 30 * (1 - stuck), y - up * (1 - stuck), ...eye);
    ctx.stroke();
    form(ctx, limb([eye, middle, tip], [2.8, 2.6, 0.6], 12), '#eef2ff');
  }
  ctx.restore();
}
const TOE = [1589, 811]; // the edge of the wool at the height of your knuckles
/** You in front of the toe. knocks = seconds of the film at which your knuckles touch */
function youKnock(ctx, t, knocks) {
  const [x, y, h] = [1664, 962, 214];
  const near = s2(Math.min(1, 1.3 * Math.max(0, ...knocks.map((at) => 1 - Math.abs(t - at) / 0.11)))); // for one picture at least the fist lies on the wool
  personS(ctx, x, y, h, { t, ...WHO.you, flip: true, arms: 'none', turn: 1, nod: 0.45, l: 1, r: 0.35, shade: 0.7 });
  const k = h / 1000;
  const shoulder = [x - 20 * k, y - 770 * k];
  const fist = pointBetween([x - 222 * k, y - 738 * k], [TOE[0] + 45 * k, TOE[1] + 4 * k], near);
  const elbow = pointBetween([x - 134 * k, y - 562 * k], [x - 184 * k, y - 600 * k], near);
  form(ctx, limb([shoulder, elbow, fist], [44 * k, 38 * k, 26 * k], 20), WHO.you.look.coat[0], sh(fist[0] - 20, fist[1] - 20, elbow[0] + 10, elbow[1] + 8, '#fff0b0', 0.6), sh(elbow[0], elbow[1] + 40 * k, elbow[0], elbow[1] - 20 * k, WHO.you.look.coat[2], 0.8));
  form(ctx, (c) => c.arc(fist[0] - 14 * k, fist[1] - 4 * k, 32 * k, 0, 7), WHO.you.look.skin[0]);
  for (const at of knocks) { // it rings through the wool
    const u = (t - at) / 0.7;
    if (u <= 0 || u >= 1) continue;
    const r = mix(12, 250, 1 - (1 - u) ** 2);
    within(ctx, (q) => blob(q, [[1060, 960, 1], [1060, 610], [1200, 610], [1360, 672], [1440, 709], [1520, 755], [1577, 802], [1609, 842], [1626, 882], [1635, 930], [1633, 960, 1]]), (c) => { c.strokeStyle = rgba('#fff6dc', 0.85 * (1 - u) ** 1.3); c.lineWidth = 9 * (1 - u) + 1.5; c.beginPath(); c.arc(...TOE, r, Math.PI * 0.6, Math.PI * 1.45); c.stroke(); });
  }
}
/** knocks = seconds · asked = [list of spoken words, t] · rise 0..1 = the camera goes up from the toe to his shin, down 0..1 = and back to the cuff · lit 0..1, sec = the hands in his shin · laid, sewn, line, stuck 0..1 = the tape */
export function atHisSock(ctx, t, { knocks, rise = 0, down = 0, lit = 0, sec = 0, laid = 0, sewn = 0, line = 0, stuck = 0, ask = null }) {
  const zoom = 1.95 ** rise;
  const go = (zoom - 1) / 0.95;
  ctx.drawImage(nightSky(), 0, 0);
  placed(ctx, [960, mix(540, 470, go)], zoom, [mix(960, mix(1124, 1100, down), go), mix(540, mix(150, 236, down), go)], (c) => {
    nobodyThere(c, t, { level: 1, grown: 1, dive: 1 });
    faded(c, lin(0, 0.3, lit), (q) => thousandHands(q, lit, sec));
    nameTape(c, laid, sewn, line, stuck);
    youKnock(c, t, knocks);
    ask?.(c);
  });
}

// ═════════════════════════ 5.34, 5.35 · his chest, and who is in there ═════════════════════════
/** Everybody who is in him: [x, y of the feet, height, pose], in his units */
const PEOPLE = [
  [-70, -34, 74, 'stand'], [66, -30, 72, 'lean'], [-84, -132, 84, 'stand'], [-44, -128, 78, 'point'], [54, -134, 82, 'steer'], [92, -128, 80, 'stand'],
  [-90, -262, 92, 'point'], [-48, -258, 88, 'steer'], [50, -262, 90, 'stand'], [92, -256, 86, 'wave'], [-62, -372, 90, 'stand'], [-8, -392, 78, 'lean'], [60, -374, 88, 'steer'],
  [-108, -474, 94, 'steer'], [-52, -470, 98, 'wave'], [6, -476, 94, 'stand'], [62, -470, 96, 'point'], [112, -476, 92, 'stand'],
  [-126, -588, 96, 'stand'], [-70, -584, 100, 'steer'], [-12, -590, 98, 'wave'], [48, -584, 100, 'steer'], [106, -590, 96, 'lean'], [142, -584, 92, 'stand'],
  [-118, -700, 92, 'point'], [-62, -696, 96, 'stand'], [-4, -702, 96, 'steer'], [56, -696, 94, 'wave'], [112, -702, 92, 'stand'],
  [-258, -592, 74, 'stand'], [258, -594, 74, 'lean'], [-282, -492, 80, 'steer'], [282, -490, 80, 'stand'], [-218, -696, 82, 'wave'], [218, -694, 82, 'point'],
  [-50, -838, 84, 'steer'], [2, -834, 90, 'wave'], [54, -838, 84, 'steer'],
];
/** What they wear in there: still amber, but one sees that it is cloth */
const CLOTHES = [
  { jumper: '#f3a04a', trousers: '#8a4522', shoe: '#5a2a16', shade: '#a3521f', lit: '#ffe6ac', hair: '#5a2b15' },
  { jumper: '#ffc878', trousers: '#9a5a2c', shoe: '#5a2a16', shade: '#b8652a', lit: '#fff0c4', hair: '#7a3f1c' },
  { jumper: '#dd7a3c', trousers: '#74381f', shoe: '#4e2413', shade: '#8a3f1e', lit: '#ffdc98', hair: '#43200f' },
  { jumper: '#f6b85c', trousers: '#7f4526', shoe: '#5a2a16', shade: '#a65a26', lit: '#ffeab4', hair: '#8f4a1e' },
];
const someone = (pose, warm) => still(`someone ${pose} ${warm}`, (c) => pilot(c, 130, 290, 270, { pose, glow: 0, hair: warm % 2 ? 'bun' : 'short', glasses: 0, yaw: pose === 'point' ? 24 : pose === 'steer' ? -18 : 0, wear: CLOTHES[warm] }), 260, 310, 1);
/** People of amber light in him. how(i, x, y) → 0..1 = so much of number i is there, up = they step up when they come */
function peopleInHim(c, t, how) {
  PEOPLE.forEach(([x, y, h, pose], i) => {
    const a = how(i, x, y);
    if (a <= 0) return;
    const k = h / 270;
    const lift = 2.2 * Math.sin(1.7 * t + 2.1 * i);
    c.save();
    c.globalAlpha *= Math.min(1, 1.4 * a);
    halo(c, x, y - 0.5 * h, 0.95 * h, '#ffb347', 0.6 * a, { grain: 0.3 });
    c.translate(x, y + 16 * (1 - s2(a)));
    if (i % 3 === 1) c.scale(-1, 1);
    c.rotate(0.02 * Math.sin(1.3 * t + i));
    c.drawImage(someone(pose, i % 4), -130 * k, -290 * k + lift, 260 * k, 310 * k);
    c.restore();
  });
}
const CLOSE = { h: 2900, y: 2290 }; // he in front of us, so near that his chest is the picture
const WHOLE = { h: 965, y: 1022 };
const PANE = { w: 268, h: 176, y: -668 }; // the glass in his chest, units
const BELLS = [['KEEP', -96], ['SELL', 0], ['DELETE', 96]].map(([word, x]) => ({ word, x, y: -538 }));
/** Between the two: near 0 = all of him, 1 = his chest. → where he stands, and a spot of him in the picture */
function beforeHim(near) {
  const h = WHOLE.h * (CLOSE.h / WHOLE.h) ** near;
  const go = (h - WHOLE.h) / (CLOSE.h - WHOLE.h);
  const y = mix(WHOLE.y, CLOSE.y, go);
  return { h, y, spot: (ux, uy) => [W / 2 + (ux * h) / 1000, y + (uy * h) / 1000] };
}
/** Your home behind the glass of his chest: small, on its hill. scan 0..1 = everything it sees, a line of cyan runs over it · sold = seconds since a board on a post falls down before it, it stands after 0.15 */
function homeInGlass(c, t, { scan = 0, sold = -1 }) {
  const { w, h, y } = PANE;
  const path = (q, grow = 0) => q.roundRect(-w / 2 - grow, y - h / 2 - grow, w + 2 * grow, h + 2 * grow, 16 + grow);
  form(c, (q) => path(q, 7), '#0b3a70', sh(0, y - h / 2 - 8, 0, y, '#0a2a5c', 0.8), sh(0, y + h / 2 + 10, 0, y + h / 2 - 14, '#d8fbff', 0.8));
  framed(c, (q) => path(q), (q) => {
    q.drawImage(still('sky in his chest', (e) => e.drawImage(plate(268, 176, (x, yy) => clamp(0.2 + 0.75 * (yy / 130) ** 1.4 + 0.12 * Math.sin(x / 60)), [[0, '#1b2a86'], [0.45, '#4f5fc8'], [0.8, '#c79ad0'], [1, '#ffd9a0']], { grain: 0.3, seed: 4 }), 0, 0), 268, 176, 6), -w / 2, y - h / 2);
    form(q, (e) => blob(e, [[-160, y + 100, 1], [-160, y + 34, 1], [-90, y + 24], [0, y + 40], [80, y + 26], [160, y + 40, 1], [160, y + 100, 1]]), '#3c3f9e', sh(0, y + 14, 0, y + 70, '#a58be0', 0.8));
    const stands = sold - 0.15;
    const shake = stands > 0 ? 1.4 * Math.exp(-5 * stands) * Math.sin(38 * stands) : 0;
    const lights = 1 - s2(lin(0, 0.28, stands)); // and with it they go out
    home.house(q, 4 + shake, y + 74, 132, { from: 'corner', light: 'evening', window: lights, lamp: lights });
    form(q, (e) => blob(e, [[-160, y + 100, 1], [-160, y + 74, 1], [-60, y + 70], [60, y + 74], [160, y + 66, 1], [160, y + 100, 1]]), '#24287a', sh(0, y + 60, 0, y + 92, '#6f6fd0', 0.8));
    if (scan > 0 && scan < 1) {
      const at = mix(-w / 2 - 10, w / 2 + 10, scan);
      form(q, rect(at - 40, y - 100, at, y + 100), null, sh(at, 0, at - 44, 0, '#6fe9ff', 0.75));
      form(q, rect(at - 1.4, y - 100, at + 1.4, y + 100), '#e6fdff');
    }
    if (sold >= 0) { // somebody rams the board into your ground
      const [x, foot] = [-71, y + 85];
      q.save();
      q.translate(x, foot - 150 * (stands < 0 ? 1 - (sold / 0.15) ** 2 : 0));
      q.rotate(-0.05 + 0.12 * (stands < 0 ? 1 : Math.exp(-7 * stands) * Math.cos(30 * stands)));
      form(q, rect(-3.4, -92, 3.4, 4), '#c08a5e', sh(-4, 0, 3, 0, '#ffe2b0', 0.75));
      form(q, (e) => e.roundRect(-46, -82, 98, 42, 3), rgba('#14175a', 0.55));
      form(q, (e) => e.roundRect(-49, -85, 98, 42, 3), '#fff3da', sh(-50, -86, 10, -50, '#ffffff', 0.8), sh(52, -40, 0, -66, '#d3a878', 0.6));
      type(q, 'SOLD', 0, -52.5, { size: 33, font: 'sans', weight: 800, align: 'center', sp: 0.8, color: '#24287a' });
      q.restore();
      form(q, (e) => e.ellipse(x, foot + 1, 15, 4.5, 0, 0, 7), '#24287a', sh(0, foot - 5, 0, foot + 3, '#6f6fd0', 0.9));
      const u = stands / 0.42;
      if (u > 0 && u < 1) for (const [side, high, size] of [[-34, 15, 2.6], [-20, 24, 1.9], [-9, 19, 1.5], [11, 26, 2.1], [23, 17, 1.6], [38, 12, 2.4]]) form(q, (e) => e.arc(x + side * u, foot - 4 * high * u * (1 - u), size * (1 - 0.6 * u), 0, 7), '#6f6fd0'); // bits of earth
    }
    form(q, rect(-w / 2, y - h / 2, w / 2, y + h / 2), null, sh(-w / 2, y - h, -w / 2 + 60, y - 30, '#d8fbff', 0.35));
  });
}
/** The glass with your home while his chest is the picture, there the camera comes out: [middle x, y, width] */
export const GLASS_FIELD = [W / 2, CLOSE.y + (PANE.y * CLOSE.h) / 1000, (PANE.w * CLOSE.h) / 1000];
/** The stranger's sleeve is dark, nobody we know */
const STRANGER = { skin: ['#5a4a94', '#a99ae0', '#2a2164'], coat: ['#2a2360', '#8f83d8', '#151038'] };
/**
 * 5.34 and 5.35, one picture. near as in beforeHim() · clear 0..1 = the cyan becomes clear like water · people(i, x, y) → 0..1 · pane 0..1 = the glass with your home and the bells are there
 * finger = [x, y] in his units, null = no hand · pressed = [0..1, …] how deep the three bells are · scan, sold as in homeInGlass()
 */
export function whoIsInHim(ctx, t, { near = 1, clear = 0, people = null, pane = 1, finger = null, pressed = [0, 0, 0], scan = 0, sold = -1 }) {
  const { h, y, spot } = beforeHim(near);
  const k = h / 1000;
  ctx.drawImage(nightSky(), 0, 0);
  placed(ctx, [960, mix(1022, 1180, near)], mix(0.42, 0.9, near), [SEEN.x - 700, SEEN.y], (c) => c.drawImage(landscape(), 0, 0, LAND.w, LAND.h));
  halo(ctx, 960, y - 0.55 * h, mix(820, 1300, near), clear > 0 ? '#8fe6ff' : '#49d9ff', 0.45, { grain: 0.4 });
  const pose = { t, ground: 0.8, ...(near > 0.98 ? { only: ['torso', 'head', 'left', 'right'] } : {}) };
  if (clear > 0) {
    halo(ctx, 960, y - 4, 520, '#ffc061', 0.5 * clear, { flat: 0.2, grain: 0.4 });
    onItsPage(ctx, (c) => giant(c, 960, y, h, { ...pose, mode: 'glass', level: 1, l: 1, r: 0.7, eyes: clear, inside: (q) => { if (people) peopleInHim(q, t, people); } }));
  }
  asOne(ctx, 1 - clear, (c) => giant(c, 960, y, h, { ...pose, ...FULL, ground: clear > 0 ? 0 : 0.8 }));
  asOne(ctx, pane, (c) => withUnit(k, () => placed(c, [960, y], k, [0, 0], (e) => {
    homeInGlass(e, t, { scan, sold });
    BELLS.forEach(({ word, x, y: at }, i) => {
      form(e, (z) => z.roundRect(x - 40, at - 30, 80, 82, 9), '#0c4a86', sh(0, at - 32, 0, at + 10, '#8fe0ff', 0.5), sh(0, at + 56, 0, at + 20, '#072a55', 0.8));
      home.bell(e, x, at, 21, { press: pressed[i], glow: pressed[i] });
      type(e, word, x, at + 43, { size: 17, font: 'sans', weight: 800, align: 'center', sp: 0.8, color: mixHex('#e6fbff', '#ffe08a', pressed[i]) });
    });
  })));
  if (finger) {
    const tip = spot(...finger);
    const size = 420;
    const elbow = [tip[0] + 560, tip[1] + 1000];
    const o = { look: STRANGER, side: 'right', pose: mixHand(HAND.point, HAND.press, 0.25), yaw: 180, roll: -26, pitch: 18, elbow, l: 0.9, r: 0.2, top: 0.8, shade: 0.75, t };
    const [x, yy] = aim(tip, 'index', size, o);
    hand(ctx, x, yy, size, o);
  }
}

// ═════════════════════════ 5.36, 5.37 · the fifth part ═════════════════════════
const KIT = { x: 1263, y: 590, w: 1140 }; // beside his little door, so that one sees the tag click onto it, with the same air to the tag and to the edge of the picture
const BUILT = { x: 540, h: 1960, door: 790 }; // he stands on the left and looks over the kit, the middle of his little door lies at (x, door)
const TAG = { x: BUILT.x, y: BUILT.door + 4, k: 0.74 };
const builtHim = (t) => ({ t, l: 1, r: 0.45, shade: 0.6, light: '#ffe2b0', chest: { seam: 1, light: 0.75 } });
/** Where he stands if he is h high and his little door is at [x, y] */
const standsAt = ([x, y], h) => { const { chest } = giantAt(0, 0, h, builtHim(0)); return [x - chest.x, y - chest.y]; };
/**
 * come 0..1 = the camera has gone over to his chest and the frame has slid in · snip 0..1 = the tag comes off its rods · fly 0..1 = it goes over to the door · away 0..1 = the frame drops out of the picture · since = seconds since it clicked in
 * eyes = [seconds since the left, the right one sat down], glow 0..1 · guest 0..1 = the small one from Tokyo has come up beside him, awake 0..1 = its eyes · door = where his little door is, h = how high he is
 */
export function fifthPart(ctx, t, { frame = 1, snip = 0, fly = 0, away = 0, since = -1, eyes = [-1, -1], glow = 0, guest = 0, awake = 1, near = 0, door = [BUILT.x, BUILT.door], h = BUILT.h }) {
  placed(ctx, [960, 540], 1 + 0.06 * near, [960, 540], (c) => {
    c.drawImage(still('workshop light', (q) => q.drawImage(plate(W + 160, H + 120, (x, y) => clamp(0.95 - Math.hypot((x - 420) / 1700, (y - 260) / 1150)), [[0, '#1a1c62'], [0.4, '#3a3a9c'], [0.72, '#8468b4'], [1, '#f0b49a']], { grain: 0.34, seed: 71 }), 0, 0), W + 160, H + 120), -80, -60);
    const [x, y] = standsAt(door, h);
    const nudge = since >= 0 ? 5 * Math.exp(-7 * since) * Math.sin(34 * since) : 0;
    onItsPage(c, (q) => giant(q, x + nudge, y, h, builtHim(t)));
    if (since >= 0 && since < 0.7) halo(c, TAG.x, TAG.y, 430 * since ** 0.5, '#ffe9b0', 0.8 * (1 - since / 0.7), { grain: 0.3 });
    const at = sprueAt(KIT.x, KIT.y, KIT.w, FIVE);
    const shift = [mix(1900, 0, frame) + 260 * away, 1150 * away * away];
    const turn = 0.05 * (1 - frame) + 0.16 * away;
    if (frame > 0 && away < 1) {
      c.save();
      c.translate(KIT.x + shift[0], KIT.y + shift[1]);
      c.rotate(turn);
      c.translate(-KIT.x, -KIT.y);
      sprue(c, KIT.x, KIT.y, KIT.w, { parts: FIVE, title: 'SOME ASSEMBLY REQUIRED', out: snip > 0 && snip < 1 ? ['answer'] : [], gone: snip >= 1 ? ['answer'] : [], shadow: [34, 44, '#0d0f40', 0.45] });
      if (snip > 0 && snip < 1) part(c, 'answer', ...at.cells.answer, at.k, 0.07 * Math.sin(26 * snip) * snip);
      c.restore();
    }
    if (snip >= 1) {
      const u = fly;
      const [ax, ay] = at.cells.answer;
      const k = mix(at.k, TAG.k, u) * (1 + 0.55 * Math.sin(Math.PI * u));
      part(c, 'answer', mix(ax, TAG.x, u) + nudge, mix(ay, TAG.y, u) - 210 * Math.sin(Math.PI * u), k, -0.5 * Math.sin(Math.PI * u) * (1 - u), { density: 2 });
    }
    if (eyes[0] >= 0) onItsPage(c, (q) => { // one after the other they come down from above and sit in his dark face
      const drop = eyes.map((sec) => 1 - (sec < 0 ? 0 : bk(lin(0, 0.36, sec), 1.1)));
      const face = giantAt(x, y, h, builtHim(t)).eyes;
      const [ex, ey, w] = [(face[0][0] + face[1][0]) / 2, (face[0][1] + face[1][1]) / 2, 1.1 * (face[1][0] - face[0][0])];
      if (eyes.every((sec) => sec >= 0.36)) twoEyes(q, ex + nudge, ey, w, { glow, halos: 0.6 });
      else [-1, 1].forEach((side, n) => {
        q.save();
        q.beginPath(); q.rect(side < 0 ? -400 : ex, -900, side < 0 ? 400 + ex : W, 2400);
        q.clip();
        twoEyes(q, ex + nudge, ey - 460 * drop[n], w, { glow, halos: 0.6 });
        q.restore();
      });
    });
    if (guest > 0) onItsPage(c, (q) => { // the one from Tokyo, as we know it from 4.66: he has its eyes now
      const up = bk(guest, 0.8);
      halo(q, 1574, 620 + 700 * (1 - up), 520, '#ffc067', 0.34 * awake * up, { grain: 0.4 });
      little(q, 1622, 1112 + 800 * (1 - up), 742, { t, yaw: -26, turn: -0.25 * s2(lin(0.6, 1, guest)), nod: 0.12, tilt: -0.12, eyes: awake, l: 0.95, r: 0.35, shade: 0.62, lamp: 0.5 });
    });
  });
}
/** 5.35 → 5.36, one way in on his chest: the glass closes over all of them, and there is his little door. frame 0..1 = the kit slides in at the end */
export function glassCloses(ctx, u, before, after, t, frame) {
  if (u <= 0 || u >= 1) return (u <= 0 ? before : after)(ctx);
  const zoom = (BUILT.h / WHOLE.h) ** s2(u);
  const go = (zoom - 1) / (BUILT.h / WHOLE.h - 1);
  const [x, y] = standsAt([0, 0], WHOLE.h);
  const from = [W / 2 - x, WHOLE.y - y]; // the spot of his chest where the door will be
  const door = [mix(from[0], BUILT.x, go), mix(from[1], BUILT.door, go)];
  const closed = lin(0.14, 0.56, u);
  if (closed < 1) placed(ctx, door, zoom, from, before);
  asOne(ctx, closed, (c) => fifthPart(c, t, { frame: closed < 1 ? 0 : frame, door, h: WHOLE.h * zoom }));
}
/** The field of the tag in the picture, there the camera goes in, once near = 1: [middle x, y, width] */
export const TAG_FIELD = [960 + (TAG.x - 960) * 1.06, 540 + (TAG.y + 20 * TAG.k - 540) * 1.06, 256 * TAG.k * 1.06];

/** A light field in one picture is a light field in the next: into the one, out of the other. from, to = [middle x, y, width] */
export function throughField(ctx, u, before, after, { from, to, turn = 0.46 }) {
  if (u <= 0 || u >= 1) return (u <= 0 ? before : after)(ctx);
  const go = (c, draw, [x, y, w], near) => {
    const zoom = Math.exp(Math.log((1.12 * W) / w) * near);
    const hold = (zoom - 1) / ((1.12 * W) / w - 1);
    placed(c, [mix(x, 960, hold), mix(y, 540, hold)], zoom, [x, y], draw);
  };
  if (u < turn + 0.05) go(ctx, before, from, Math.min(1, u / turn) ** 1.5);
  if (u > turn - 0.05) asOne(ctx, lin(turn - 0.05, turn + 0.05, u), (c) => go(c, after, to, (1 - Math.max(0, (u - turn) / (1 - turn))) ** 1.5));
}

const goldenLight = () => still('golden light', (c) => c.drawImage(plate(440, 760, (x, y) => clamp(1.08 - Math.hypot((x - 220) / 400, (y - 300) / 620)), [[0, '#a8662c'], [0.45, '#e2a748'], [0.8, '#ffd98a'], [1, '#fff4cc']], { grain: 0.36, seed: 19 }), 0, 0), 440, 760);
/**
 * A picture that is still smaller than the screen goes on beyond its own edges [x0, y0, x1, y1], ever fainter, so that nobody sees where it ends: to the sides and downwards mirrored, because the walls
 * reach further than their light, upwards with its own ceiling. Only on a page of its own
 */
function goesOn(c, [x0, y0, x1, y1], reach = 300) {
  if (x0 <= 0 && y0 <= 0 && x1 >= W && y1 >= H) return;
  const page = c.canvas;
  const mirror = (at, side) => {
    c.save();
    if (side) { c.translate(2 * at, 0); c.scale(-1, 1); } else { c.translate(0, 2 * at); c.scale(1, -1); }
    c.drawImage(page, 0, 0, page.width, page.height, 0, 0, W, H);
    c.restore();
  };
  const melt = (light, length) => {
    [[0, 0], [reach / length, 1], [1 - reach / length, 1], [1, 0]].forEach(([at, a]) => light.addColorStop(at, `rgba(0,0,0,${a})`));
    c.fillStyle = light;
    c.fillRect(-60, -60, W + 120, H + 120);
  };
  c.save();
  for (const [x, y, w, h] of [[-60, -60, x0 + 60, H + 120], [x1, -60, W + 60 - x1, H + 120], [-60, y1, W + 120, H + 60 - y1]]) if (w > 0 && h > 0) c.clearRect(x, y, w, h);
  c.globalCompositeOperation = 'destination-over';
  if (x0 > 0) mirror(x0, true);
  if (x1 < W) mirror(x1, true);
  if (y1 < H) mirror(y1, false);
  c.globalCompositeOperation = 'destination-in';
  melt(c.createLinearGradient(x0 - reach, 0, x1 + reach, 0), x1 - x0 + 2 * reach);
  melt(c.createLinearGradient(0, y0 - reach, 0, y1 + reach), y1 - y0 + 2 * reach);
  c.restore();
}
/**
 * One thing stays, everything else goes under in the dusk, and round the thing comes the next picture, all of it at once.
 * from, to = [middle x, y, half its width] of the thing in the two pictures · outline(share) = its shape on the way from the one to the other, half its width = 1 · dusk = colour
 * by = half its width on the way, if the camera goes closer in between and back again · ride, sink, rise = [from, to] of u in which the camera goes, the old one sinks, the new one comes · becomes = [from, to] of u in which the thing itself turns into the new one, if they do not look alike, glow = it does that in golden light, which grows from this place [x, y] in the thing
 * wide = the next picture is painted further than the screen, so its edges never come into sight
 */
function onlyThis(ctx, u, before, after, { from, to, by = null, outline, dusk, ride = [0, 0.52], sink = [0.06, 0.47], rise = [0.38, 0.95], becomes = null, glow = null, wide = false }) {
  if (u <= 0 || u >= 1) return (u <= 0 ? before : after)(ctx);
  const way = lin(...ride, u);
  const ease = s2(way);
  const between = (a, b, share) => a * (b / a) ** s2(share);
  const size = by ? (way < 0.5 ? between(from[2], by, 2 * way) : between(by, to[2], 2 * way - 1)) : between(from[2], to[2], way);
  const go = by || to[2] === from[2] ? ease : (size - from[2]) / (to[2] - from[2]);
  const [x, y] = [mix(from[0], to[0], go), mix(from[1], to[1], go)];
  const old = (c) => placed(c, [x, y], size / from[2], from, before);
  const next = (c) => placed(c, [x, y], size / to[2], to, after);
  old(ctx);
  veil(ctx, dusk, s2(lin(...sink, u)));
  const shape = (share) => outline(share).map(([ox, oy]) => [x + size * ox, y + size * oy]);
  framed(ctx, shape(0), old);
  const swell = glow ? lin(becomes[0] - 0.2, becomes[0] + 0.03, u) : 0;
  if (swell > 0) within(ctx, shape(ease), (c) => onItsPage(c, (q) => { // it grows out of the lamp, or whoever sits there would turn transparent
    q.drawImage(goldenLight(), x - 1.1 * size, y - 1.9 * size, 2.2 * size, 3.8 * size);
    const from = [x + glow[0] * size, y + glow[1] * size];
    halo(q, ...from, 1.9 * size, '#fff6d6', 1 - swell, { grain: 0.3 });
    const light = q.createRadialGradient(...from, 0, ...from, 3.6 * size * swell);
    [[0, 1], [0.76, 1], [1, 0]].forEach(([at, a]) => light.addColorStop(at, `rgba(0,0,0,${a})`));
    q.globalCompositeOperation = 'destination-in';
    q.fillStyle = light;
    q.fillRect(-60, -60, W + 120, H + 120);
  }));
  if (becomes) framed(ctx, shape(ease), (c) => asOne(c, s2(lin(...becomes, u)), next));
  const zoom = size / to[2];
  asOne(ctx, s2(lin(...rise, u)), (c) => { next(c); if (!wide) goesOn(c, [x - to[0] * zoom, y - to[1] * zoom, x + (W - to[0]) * zoom, y + (H - to[1]) * zoom]); });
}

// ═════════════════════════ 5.38, 5.39 · the crossing at noon ═════════════════════════
const HIGH = { x: 0.6, h: 9, d: 22, yh: -290, f: 2500 }; // we look down from a roof
const NOON = { road: '#8d8fd2', walk: '#ffdfa8', paint: '#fff8e6', shade: '#35348a' };
const crossingGround = () => still('crossing', (c) => {
  c.translate(60, 40);
  const S = stage(HIGH);
  const field = (x0, z0, x1, z1, colour, ...steps) => form(c, [S.pt(x0, 0, z1), S.pt(x1, 0, z1), S.pt(x1, 0, z0), S.pt(x0, 0, z0)], colour, ...steps);
  c.drawImage(plate(W + 120, H + 80, (x, y) => clamp(0.5 + 0.35 * (x / W) + 0.2 * (1 - y / H)), [[0, '#6a6cbc'], [0.5, '#9a96d8'], [1, '#cfc3ea']], { grain: 0.35, seed: 14 }), -60, -40);
  for (const [x0, x1] of [[-60, -5.2], [5.2, 60]]) for (const [z0, z1] of [[-14, -5.6], [4.6, 90]]) {
    field(x0, z0 - 0.2, x1, z1, '#6b5a9c');
    const inner = x0 < 0 ? [x0, x1 - 0.12] : [x0 + 0.12, x1];
    field(inner[0], z0, inner[1], z1 + 0.1, NOON.walk, sh(0, 0, W, 0, '#fff1cf', 0.7), sh(-100, H, 500, 300, '#e0a27c', 0.5));
    for (let x = Math.ceil(inner[0] / 1.7) * 1.7; x < inner[1]; x += 1.7) if (Math.abs(x) < 26) field(x, z0, x + 0.05, z1, rgba('#c98f74', 0.55));
    for (let z = z0; z < z1; z += 1.7) if (z < 50) field(Math.max(inner[0], -30), z, Math.min(inner[1], 30), z + 0.05, rgba('#c98f74', 0.55));
  }
  for (let i = 0; i < 8; i++) { // the four zebra crossings
    const v = -4.6 + i * 1.22;
    field(v, -5.2, v + 0.62, -3.7, NOON.paint);
    field(v, 2.8, v + 0.62, 4.2, NOON.paint);
  }
  for (let i = 0; i < 6; i++) { const z = -3.2 + i * 1; field(-5, z, -3.6, z + 0.5, NOON.paint); field(3.6, z, 5, z + 0.5, NOON.paint); }
  for (const z of [8, 11, 14, 17, 20, 23, 26, 29, 32, 35, 38, 41, 44, -8, -10.5]) field(-0.09, z, 0.09, z + 1.5, NOON.paint);
  for (const x of [-16, -13, -10, 7, 10, 13]) field(x, -0.62, x + 1.6, -0.48, NOON.paint);
}, W + 120, H + 80);
/** A car from above. x, z = its middle, along 'x' | 'z', face = 1 or -1: its nose points to larger or smaller x (z) · colours [base, lit, dark] · nod = it brakes, its nose dips */
function car(c, S, { x, z, along = 'x', face = 1, colours, nod = 0, long = 4.3 }) {
  const [base, lit, dark] = colours;
  const wide = 1.85;
  const at = (l, y, w) => { const dip = -0.09 * nod * (l / long) * 2; const [X, Z] = along === 'x' ? [x + face * l, z + w] : [x + w, z + face * l]; return S.pt(X, y + dip, Z); };
  const flat = (points, colour, ...steps) => { form(c, points, colour, ...steps); c.lineJoin = 'round'; c.lineWidth = 7; c.strokeStyle = colour; c.beginPath(); trace(c, points); c.stroke(); };
  const [a, b, w] = [-long / 2, long / 2, wide / 2];
  form(c, [at(a - 0.1, 0, -w), at(b, 0, -w), at(b, 0, w), at(a - 0.1, 0, w)].map(([px, py]) => [px + 26, py + 12]), rgba(NOON.shade, 0.6)); // noon: the shadow is short
  const box = (l0, l1, y0, y1, half, m0, m1, inset, colour, top) => { // m0, m1 = where the upper side begins and ends
    const [q, r] = [[l0, l1], [m0, m1]];
    const [near, far] = [-half, half];
    const side = along === 'x'
      ? [[at(q[0], y0, near), at(q[1], y0, near), at(r[1], y1, near + inset), at(r[0], y1, near + inset)]]
      : [[at(face > 0 ? q[0] : q[1], y0, near), at(face > 0 ? q[0] : q[1], y0, far), at(face > 0 ? r[0] : r[1], y1, far - inset), at(face > 0 ? r[0] : r[1], y1, near + inset)],
        [at(q[0], y0, x > S.x ? near : far), at(q[1], y0, x > S.x ? near : far), at(r[1], y1, x > S.x ? near + inset : far - inset), at(r[0], y1, x > S.x ? near + inset : far - inset)]].reverse();
    side.forEach((points, i) => flat(points, i === side.length - 1 ? colour : mixHex(colour, dark, 0.35), sh(0, points[0][1] + 8, 0, points[2][1], dark, 0.6)));
    const roof = [at(r[0], y1, near + inset), at(r[1], y1, near + inset), at(r[1], y1, far - inset), at(r[0], y1, far - inset)];
    flat(roof, top, sh(roof[0][0] - 10, 0, roof[2][0], 0, mixHex(top, '#ffffff', 0.55), 0.6));
    return side.at(-1);
  };
  const k = S.k(z - w);
  const nose = box(a, b, 0.3, 0.92, w, a + 0.08, b - 0.08, 0.06, base, lit);
  if (along === 'x') for (const l of [-1.35, 1.35]) { const [px, py] = at(l, 0.34, -w - 0.02); form(c, (q) => q.arc(px, py, 0.37 * k, 0, 7), '#1c1b4e'); form(c, (q) => q.arc(px, py, 0.19 * k, 0, 7), '#cfd2ee', sh(px - 14, py - 14, px + 6, py + 6, '#ffffff', 0.8)); }
  const glass = box(-1.45, 0.95, 0.94, 1.5, w - 0.1, -1.05, 0.35, 0.16, '#3a3f92', lit);
  const inner = glass.map(([px, py]) => [mix((glass[0][0] + glass[1][0]) / 2, px, 0.9), mix((glass[0][1] + glass[2][1]) / 2, py, 0.78)]);
  form(c, inner, '#23266e', sh(...inner[3], ...inner[1], '#a9c2ff', 0.8));
  if (along === 'z') { // its plate, and two lamps
    const [l, r] = [nose[0], nose[1]];
    const y = mix(nose[0][1], nose[2][1], 0.42);
    const mid = (l[0] + r[0]) / 2;
    form(c, (q) => q.roundRect(mid - 0.3 * k, y - 0.09 * k, 0.6 * k, 0.19 * k, 3), '#fff6de');
    for (let i = 0; i < 6; i++) form(c, rect(mid + (-0.24 + i * 0.085 + (i > 2 ? 0.02 : 0)) * k, y - 0.045 * k, mid + (-0.195 + i * 0.085 + (i > 2 ? 0.02 : 0)) * k, y + 0.05 * k), '#24287a');
    for (const one of [-1, 1]) form(c, (q) => q.ellipse(mid + one * 0.68 * k, y - 0.02 * k, 0.14 * k, 0.1 * k, 0, 0, 7), face < 0 ? '#fff6d8' : '#d9744a');
  } else {
    const [px, py] = at(b - 0.02, 0.62, -w + 0.12);
    form(c, (q) => q.ellipse(px, py, 0.08 * k, 0.12 * k, 0, 0, 7), '#fff6d8');
  }
}
const CARS = { teal: ['#2f8f9c', '#7fd0cf', '#17486a'], plum: ['#8a4f9c', '#c99ad8', '#43246a'], cream: ['#efe2cf', '#fffaf0', '#a48fb8'], blue: ['#3f63c9', '#8fb0ff', '#1f2f7c'], coral: ['#d9825a', '#ffc09a', '#7a3c50'], slate: ['#6a78b0', '#b3bfe8', '#2f3870'] };
/** The big lamp over the crossing, close to us. on 0..1, sway in radians */
function signalLamp(ctx, on, sway) {
  ctx.save();
  ctx.translate(1660, -30);
  form(ctx, rect(-500, 0, 400, 26), '#2a2a72', sh(0, -4, 0, 20, '#8d90dc', 0.8));
  ctx.rotate(sway);
  form(ctx, rect(-9, 20, 9, 80), '#2a2a72');
  form(ctx, (c) => c.roundRect(-74, 72, 148, 372, 30), '#23246a', sh(-80, 0, 10, 0, '#8d90dc', 0.75), sh(90, 460, -20, 200, '#0c0d3c', 0.7));
  for (let i = 0; i < 3; i++) {
    const y = 138 + i * 118;
    const lit = i === 2 ? on : 0;
    form(ctx, (c) => c.arc(0, y, 48, 0, 7), '#11124a');
    form(ctx, (c) => c.arc(0, y, 42, 0, 7), mixHex('#262a78', '#7ff0c8', lit), orb(-12, y - 14, 40, lit > 0 ? '#f0fff4' : '#4d55b8', mix(0.6, 1, lit)));
    if (lit > 0) halo(ctx, 0, y, 190, '#6ff0c0', 0.8 * lit, { grain: 0.4 });
    form(ctx, (c) => { c.arc(0, y - 2, 56, Math.PI * 1.02, Math.PI * 1.98); c.arc(0, y + 10, 52, Math.PI * 1.94, Math.PI * 1.06, true); c.closePath(); }, '#17184f');
  }
  ctx.restore();
}
/** How he is lit and seen at noon from that roof */
const AT_NOON = { yaw: 0, eye: 1250, far: 2700, l: 0.5, r: 1, shade: 0.5, light: '#fff3d0' };
/** At noon a shadow is short: whoever stands at (x, y) lies on the road once more, to the right like the shadows of the cars. draw(c) = the same figure in one flat colour */
const noonShadow = (ctx, x, y, draw) => faded(ctx, 0.58, (c) => { c.translate(x, y); c.transform(1, 0, -0.42, -0.23, 0, 0); c.translate(-x, -y); draw(c); });
/**
 * lane = [{ …car(), colour: a name of CARS }], sorted here by depth · him = { z, ph, amp, …giant() } · you = { x, z, ph, amp, up 0..1 } or null · lamp 0..1 · sign 0..1 = the writing on his chest
 * without = true: he and his things are painted by somebody else, leftOutside()
 */
export function crossing(ctx, t, { lane, him, you = null, lamp = 1, sway = 0, sign = 1, without = false }) {
  const S = stage(HIGH);
  ctx.drawImage(crossingGround(), -60, -40);
  const things = lane.map((one) => ({ z: one.z, draw: (c) => car(c, S, { ...one, colours: CARS[one.colour] }) }));
  const HE = { ...AT_NOON, t, ...him };
  if (!without) things.push({ z: him.z, draw: (c) => {
    const [x, y] = S.pt(him.x, 0, him.z);
    const h = 5.25 * S.k(him.z);
    const { hands: { left }, chest } = giantAt(x, y, h, HE);
    noonShadow(c, x, y - 0.02 * h, (q) => giant(q, x, y - 0.02 * h, h, { ...HE, mode: 'flat', tint: NOON.shade }));
    giant(c, x, y, h, HE);
    bucket(c, left.grip[0], left.grip[1] + 0.085 * h, 0.17 * h, { handle: 80, roll: 5 * Math.sin(3 * t) * (him.amp ?? 0), l: 0.5, r: 1 });
    placed(c, [chest.x, chest.y - 0.012 * h], (h / 1000) * 1.02, [0, 0], (q) => hisSign(q, sign));
  } });
  if (you) things.push({ z: you.z, draw: (c) => {
    const [x, y] = S.pt(you.x, 0, you.z);
    const h = 2.15 * S.k(you.z);
    const yours = (q, more) => (you.up > 0
      ? personF(q, x, y, h, { t, ...WHO.you, back: 1, arms: 'reach', raise: mix(0.2, 1, you.up), l: 0.5, r: 1, shade: 0.45, away: 0.8, ...more })
      : personS(q, x, y, h, { t, ...WHO.you, flip: true, ph: you.ph, amp: you.amp, l: 1, r: 0.5, shade: 0.45, ...more }));
    noonShadow(c, x, y - 4, (q) => yours(q, { look: flatLook(NOON.shade) }));
    yours(c);
  } });
  for (const { draw } of things.sort((a, b) => b.z - a.z)) draw(ctx);
  signalLamp(ctx, lamp, sway);
}
/** Where the sign hangs in the picture when he stands at x, z: [middle x, y, width] */
export const signAt = (x, z) => {
  const S = stage(HIGH);
  const h = 5.25 * S.k(z);
  const { chest } = giantAt(...S.pt(x, 0, z), h, { yaw: 0, eye: 1250, far: 2700 });
  return [chest.x, chest.y - 0.012 * h, 0.302 * h];
};
/** The sign on his chest, 296 × 152 units round its middle: a number plate */
function hisSign(c, a = 1) {
  form(c, (q) => q.roundRect(-144, -70, 296, 152, 14), rgba('#24245e', 0.5));
  form(c, (q) => q.roundRect(-148, -76, 296, 152, 14), '#fff3da', sh(-148, -76, 0, 24, '#ffffff', 0.8), sh(148, 95, 38, -24, '#c5b2d8', 0.6));
  type(c, 'STEERED', 0, -11, { size: 58, font: 'sans', weight: 800, sp: 1, align: 'center', color: '#24287a', a });
  type(c, 'BY SAM', 0, 54, { size: 58, font: 'sans', weight: 800, sp: 1, align: 'center', color: '#c96a1e', a });
}

// ═════════════════════════ 5.29 → 5.30 · the chain becomes the thread ═════════════════════════
/** The hall of 5.29 and where things are in it, in px: the ends of the chain, its hole, its scale and its brass, the rail with its slot, the gap from x0 to x1 and the hinge of the leaf */
const CHAINED = () => memo('s5b chained', () => {
  const { at, L } = home.hall({ view: 'gap', open: 0.3, chain: 1, light: 'cold', glow: 'moon' });
  const { width } = home.LEAF;
  const [far, near] = CHAIN.rail.map((from) => width - from);
  const strip = (u0, u1, v) => [[u0, v], [u1, v], [u1, -v], [u0, -v]].map(([u, up]) => at.onLeaf(u, CHAIN.v + up, 0.02));
  const [post, knob, hole] = [at.post, at.knob, at.lock].map(({ x, y }) => [x, y]);
  return {
    post, knob, hole, k: at.knob.k, brass: L.brass,
    rail: strip(far - 0.05, near + 0.06, 0.045), slot: strip(far, near, 0.011), middle: at.onLeaf(width, CHAIN.v)[1],
    x0: at.door.x0, x1: at.onLeaf(width, 0)[0], hinge: at.onLeaf(0, 0)[0],
  };
});
/** The same hall without its chain: a strip of what is right above lies over it, the plate and the rail are bare */
function bareHall(before) {
  const [page, c] = memo('s5b hall page', () => canvas(W, H));
  const { post, knob, hole, k, rail, slot, middle, brass: [dark, base, lit] } = CHAINED();
  c.reset();
  before(c);
  const [x0, x1] = [post[0], rail[1][0] + 2];
  const [y0, y1] = [x0, x1].map((x) => mix(post[1], knob[1], (x - post[0]) / (knob[0] - post[0])));
  within(c, [[x0, y0 - 10], [x1, y1 - 10], [x1, y1 + 10], [x0, y0 + 10]], (q) => q.drawImage(page, 0, 34, W, H));
  form(c, (q) => q.roundRect(post[0] - 0.05 * k, post[1] - 0.075 * k, 0.1 * k, 0.15 * k, 0.02 * k), base, sh(0, post[1] - 0.08 * k, 0, post[1], lit), sh(0, post[1] + 0.08 * k, 0, post[1] + 0.02 * k, dark));
  form(c, rail, base, sh(0, middle - 0.05 * k, 0, middle, lit), sh(0, middle + 0.05 * k, 0, middle + 0.01 * k, dark));
  form(c, slot, P.ink);
  form(c, (q) => q.arc(...hole, 0.024 * k, 0, 7), P.ink);
  return page;
}
/** The hall in two halves: the wall with the casing goes past us on the left, the leaf swings away on the right. open 0..1 */
function doorGivesWay(ctx, page, open) {
  const gap = CHAINED();
  const half = (x0, x1, at, scale, from) => {
    ctx.save();
    ctx.translate(at, 540);
    ctx.scale(...scale);
    ctx.translate(-from, -540);
    ctx.beginPath();
    ctx.rect(x0, -500, x1 - x0, H + 1000);
    ctx.clip();
    ctx.drawImage(page, 0, 0, W, H);
    if (x0 > 0) form(ctx, rect(gap.x1 - 9, -500, W + 40, H + 500), rgba('#070a2c', 0.6 * open));
    ctx.restore();
  };
  const near = 1 + 0.7 * open;
  half(-40, gap.x0, -gap.x0 * near * open * 1.04, [near, near], 0);
  const turned = Math.cos(1.6 * open);
  if (turned >= 0.02) half(gap.x1, W + 40, mix(gap.hinge, W + 160, open), [turned, 1 + 0.3 * open], gap.hinge);
}
/** Brass links from the end that was on the casing to the knob. thin 0..1 = they become as fine as the thread */
function looseChain(ctx, knob, end, { thin = 0, bend = 0 }) {
  const { k, brass } = CHAINED();
  const long = Math.hypot(end[0] - knob[0], end[1] - knob[1]) || 1;
  const [nx, ny] = [(end[1] - knob[1]) / long, (knob[0] - end[0]) / long];
  const line = [0, 0.2, 0.4, 0.6, 0.8, 1].map((u) => [mix(end[0], knob[0], u) + nx * bend * Math.sin(Math.PI * u), mix(end[1], knob[1], u) + ny * bend * Math.sin(Math.PI * u)]);
  home.chainLinks(ctx, line, mix(0.062 * k, 5, thin), brass);
  for (const [[x, y], r] of [[end, 0.024], [knob, 0.03]]) form(ctx, (c) => c.arc(x, y, r * k * mix(1, 0.3, thin), 0, 7), brass[1], sh(x - 7, y - 8, x + 3, y + 3, brass[2]), sh(x + 7, y + 10, x, y, brass[0]));
}
/** 5.29 → 5.30: the chain comes off the casing, swings over to the right and hangs. The door gives way, behind it is the night, and the chain is the thread in his back */
export function chainToThread(ctx, u, before, t, s) {
  if (u <= 0) { before(ctx); return; }
  const now = nobodyNow(t, s);
  const { post, knob: held, hole, x0, x1 } = CHAINED();
  const open = s2(lin(0.24, 0.8, u));
  const landed = s2(lin(0.7, 1, u));
  const thin = s2(lin(0.44, 0.86, u));
  const aside = s2(lin(0.03, 0.34, u)); // who stood before the door steps aside, behind the leaf, and there is only the night
  const thread = s2(lin(0.78, 0.98, u));
  const page = open < 1 && bareHall(before);
  nobodyThere(ctx, t, { ...now, line: 0, things: false });
  if (aside < 1) framed(ctx, rect(x0 - 2, 0, x1 + 2, H), (c) => {
    const [wide, far, step] = [x1 - x0 + 4, aside * (x1 - x0 + 90), 14 * Math.sin(Math.PI * aside)];
    c.drawImage(page, x0 - 2, 0, wide, H, x0 - 2 + far, -step, wide, H + step);
    const soft = c.createLinearGradient(x0 - 2 + far - 1, 0, x0 - 2 + far + 30 * lin(0, 0.2, aside), 0); // the rain he takes with him has no edge
    [0, 1].forEach((a) => soft.addColorStop(a, `rgba(0,0,0,${a})`));
    c.globalCompositeOperation = 'destination-in';
    c.fillStyle = soft;
    c.fillRect(-60, -60, W + 120, H + 120);
  });
  if (open < 1) doorGivesWay(ctx, page, open);
  // the end falls like a pendulum, runs past the plumb line and comes back
  const [far, taut] = [Math.hypot(held[0] - post[0], held[1] - post[1]), Math.atan2(held[1] - post[1], held[0] - post[0])];
  const fall = lin(0.05, 0.36, u);
  const angle = Math.PI / 2 + (Math.PI / 2 + taut) * (u < 0.36 ? Math.cos((Math.PI / 2) * fall ** 1.5) : -0.42 * Math.exp(-4.4 * (u - 0.36)) * Math.sin(15 * (u - 0.36))) * (1 - landed);
  const top = nobodySocket(now.grown);
  const up = s2(lin(0.5, 0.96, u));
  const slide = s2(lin(0.02, 0.24, u));
  const knob = [0, 1].map((i) => mix(mix(held[i], hole[i], slide), top[i], up));
  const long = mix(mix(far, 345, s2(lin(0.05, 0.36, u))) + 100 * s2(lin(0.38, 0.5, u)), LONE.end - top[1], up); // for a moment its end is below the picture, and brings up what hangs on it
  const rest = threadEnd(top, now);
  const end = [knob[0] + Math.cos(angle) * long, knob[1] + Math.sin(angle) * long].map((value, i) => mix(value, rest[i], landed));
  faded(ctx, 1 - thread, (c) => looseChain(c, knob, end, { thin, bend: 60 * Math.sin(Math.PI * lin(0.05, 0.42, u)) }));
  if (thread > 0) nobodyThread(ctx, t, { ...now, end, line: thread, things: false });
  if (u > 0.5) leftBehind(ctx, end, 216, 1.25 * (Math.PI / 2 - angle + now.swing * landed), 1, { ...HUNG, r: mix(0.4, 1, now.level) });
}

// ═════════════════════════ 5.40 · free ═════════════════════════
const KERB = () => memo('s5b kerb', () => home.kerb({ light: 'dawn' }));
const sat = (t, look) => ({ ...STAND.kerb, t, turn: 0.42 * look, nod: mix(0.16, -0.1, look), l: 0.2, r: 1, shade: 0.7, light: '#ffd9a4' });
/** The door of the house over there, once the camera is near: [middle x, y, half its width] */
const DOOR_THERE = [1402, 556, 33];
/** look 0..1 = he looks over to the house that did not want him · flap 0..1 = the wind takes the note on his knee · near 0..1 = the camera comes closer · only = 'behind' | 'before': what is behind or before him, without him and his things */
export function forFree(ctx, t, { look = 0, flap = 0, near = 0, dog = 0, only = null }) {
  const place = KERB();
  const { x, y, h } = place.at.giant;
  const him = sat(t, look);
  placed(ctx, [960, 600], 1 + 0.07 * near, [960, 600], (c) => {
    if (only !== 'before') {
      place.back(c, t);
      place.shadow(c, (q) => asPicture(q, [0, 0, W, H], 1, (z) => giant(z, x, y, h, { ...him, mode: 'flat' }))); // one shape, or arm and body would darken each other
    }
    if (!only) {
      onItsPage(c, (q) => giant(q, x, y, h, him));
      const { hands: { left, right } } = giantAt(x, y, h, him);
      const middle = [(left.grip[0] + right.grip[0]) / 2, (left.grip[1] + right.grip[1]) / 2];
      bucket(c, middle[0], middle[1] + 0.02 * h, 0.2 * h, { handle: 12, l: 0.2, r: 1 });
      freeNote(c, x + 0.215 * h, y - 0.235 * h, 0.17 * h, t, flap);
    }
    if (only === 'behind') return;
    if (dog > 0) home.dog(c, mix(2060, 1420, dog), 968, 118, { t, ph: 14 * dog, amp: dog < 1 ? 1 : 0, flip: true });
    place.front(c, t);
  });
}
/**
 * 5.39 → 5.40: he stays all the way, and the night goes by behind him. We come closer, he sits down where a sofa stands by now, his bucket goes onto his lap, and the sign falls off his chest: on its back it says FREE
 * noon(c) = the crossing without him · kerb(c, only) = forFree() without him · him = [x, z] where he stands at noon, walks = his { ph, amp } there · look, flap, near = as in forFree()
 */
export function leftOutside(ctx, u, before, after, t, { noon, kerb, him: [X, Z], walks, look, flap, near }) {
  if (u <= 0 || u >= 1) return (u <= 0 ? before : after)(ctx);
  const S = stage(HIGH);
  const [from, tall] = [S.pt(X, 0, Z), 5.25 * S.k(Z)];
  const seat = KERB().at.giant;
  const h = tall * (seat.h / tall) ** s2(lin(0, 0.58, u));
  const [x, y] = pointBetween(from, [seat.x, seat.y], (h - tall) / (seat.h - tall));
  placed(ctx, [x, y], h / tall, from, noon);
  veil(ctx, '#2b2a86', 0.42 * s2(lin(0.1, 0.5, u))); // the day ends, before the night is there
  const edge = mix(-460, W + 320, lin(0.3, 0.84, u)); // the night comes from the left with a soft slanting edge
  const night = (draw) => onItsPage(ctx, (c) => {
    draw(c);
    if (edge > W + 300) return;
    const soft = c.createLinearGradient(edge - 150, 480, edge + 150, 540);
    [1, 0].forEach((a, i) => soft.addColorStop(i, `rgba(0,0,0,${a})`));
    c.globalCompositeOperation = 'destination-in';
    c.fillStyle = soft;
    c.fillRect(-60, -60, W + 120, H + 120);
  });
  const sits = s2(lin(0.4, 0.88, u));
  const he = { ...mixPose({ ...AT_NOON, ...walks }, { yaw: 0, eye: 430, far: 3400, amp: 0, ...sat(t, look) }, sits), t, light: mixHex(AT_NOON.light, sat(t, 0).light, Math.round(16 * sits) / 16) };
  faded(ctx, 1 - lin(0.3, 0.5, u), (c) => noonShadow(c, x, y - 0.02 * h, (q) => giant(q, x, y - 0.02 * h, h, { ...he, mode: 'flat', tint: NOON.shade })));
  night((c) => kerb(c, 'behind'));
  placed(ctx, [960, 600], 1 + 0.07 * near, [960, 600], (c) => {
    onItsPage(c, (q) => giant(q, x, y, h, he));
    const { hands: { left, right }, chest } = giantAt(x, y, h, he);
    const lap = s2(lin(0.42, 0.86, u)); // from his hand onto his lap
    const [hangs, stands] = [[left.grip[0], left.grip[1] + 0.085 * h], [(left.grip[0] + right.grip[0]) / 2, (left.grip[1] + right.grip[1]) / 2 + 0.02 * h]];
    bucket(c, ...pointBetween(hangs, stands, lap), mix(0.17, 0.2, lap) * h, { handle: mix(80, 12, lap), roll: 5 * Math.sin(3 * t) * walks.amp * (1 - lap), l: mix(0.5, 0.2, lap), r: 1 });
    // the sign: it comes off, falls and turns over
    const falls = lin(0.36, 0.8, u);
    const wide = mix(0.302, 0.17, s2(falls)) * h;
    const over = Math.cos(Math.PI * s2(lin(0.12, 0.78, falls)));
    const [px, py] = [mix(chest.x, x + 0.215 * h, s2(falls)), mix(chest.y - 0.012 * h, y - 0.235 * h + 0.36 * 0.17 * h, falls ** 1.6)];
    placed(c, [px, py], 1, [px, py], (q) => {
      q.transform(1, 0, 0, Math.max(0.03, Math.abs(over)), 0, py * (1 - Math.max(0.03, Math.abs(over))));
      if (over > 0) placed(q, [px, py], wide / 296, [0, 0], (z) => hisSign(z, 1), 0.16 * Math.sin(Math.PI * falls));
      else freeNote(q, px, py - 0.36 * wide, wide, t, flap);
    });
  });
  night((c) => kerb(c, 'before'));
}
/** The note on his knee, held by one strip of tape at its upper edge */
function freeNote(ctx, x, y, w, t, flap) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.07);
  const wind = 0.05 * Math.sin(2.1 * t) + flap * (0.24 + 0.13 * Math.sin(17 * t));
  const h = 0.72 * w;
  ctx.transform(1, 0.1 * wind, -0.5 * wind, 1 - 0.55 * wind, 0, 0); // hangs from the tape
  form(ctx, rect(-w / 2 + 6, 6, w / 2 + 8, h + 9), rgba('#2a2a6a', 0.5));
  form(ctx, [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]], '#fff3da', sh(w / 2, 0, -w / 4, h, '#ffffff', 0.7), sh(0, h + 6, 0, h * 0.55, '#c9a9b8', 0.4 + wind));
  type(ctx, 'FREE', 0, 0.67 * h, { size: 0.36 * w, font: 'sans', weight: 800, sp: 1, align: 'center', color: '#24287a' });
  form(ctx, rect(-0.19 * w, -0.07 * w, 0.19 * w, 0.07 * w), rgba('#ffd98a', 0.9));
  ctx.restore();
}

// ═════════════════════════ 5.41 to 5.43 · your door, and who is out there ═════════════════════════
// Who passes out there, from far to near: height, height of the crown, px per second to the right, px from one to the next, where the first one is, how far they sink
const PASSING = [{ h: 1180, crown: 380, pace: 150, step: 560, off: 90, sinks: 460 }, { h: 1420, crown: 336, pace: -250, step: 790, off: 640, sinks: 640 }, { h: 1800, crown: 250, pace: 430, step: 1080, off: 300, sinks: 900 }];
const HEADS = [['bun', 1], ['short', 1.03], ['curl', 0.98], ['short', 0.95], ['bob', 0.99], ['short', 1]]; // hair, size
/** One after the other, and nobody stops. gone 0..1 = the land rises, and they walk on behind it */
function passersBy(ctx, i, walk, gone) {
  const { h, crown, pace, step, off, sinks } = PASSING[i];
  const along = off + pace * walk;
  const down = sinks * gone;
  onItsPage(ctx, (c) => {
    for (let n = Math.ceil((-320 - along) / step); n * step + along < W + 320; n++) {
      const [hair, size] = HEADS[(((5 * n + 2 * i) % 6) + 6) % 6];
      personS(c, n * step + along, crown + h + down, h * size, { ph: 0.85 * walk + 0.37 * n, amp: 0.7, flip: pace < 0, look: flatLook(RANGES[i].tone[0]), hair });
    }
    c.globalCompositeOperation = 'source-atop'; // the evening sky on their hair and shoulders
    sh(0, crown + down - 10, 0, crown + down + 0.22 * h, RANGES[i].tone[1], 0.55)(c);
  });
}
// Three ridges, from far to near: height of the foot of the range, points of its crest, height of the land while people still pass there
const RANGES = [
  { base: 640, crest: [[-100, 470], [160, 400], [420, 452], [700, 300], [930, 392], [1180, 452], [1420, 330], [1660, 258], [2020, 402]], tone: ['#a68cc9', '#ffd9ae', '#8f7cc0'], flat: 700, drift: 5 },
  { base: 800, crest: [[-100, 560], [240, 640], [560, 540], [860, 640], [1130, 688], [1400, 610], [1700, 520], [2020, 610]], tone: ['#6c5cae', '#d9a0b4', '#5a4ca0'], flat: 840, drift: 12 },
  { base: 1000, crest: [[-100, 720], [180, 660], [520, 780], [900, 850], [1260, 800], [1620, 842], [2020, 716]], tone: ['#3b378a', '#9a78b8', '#2a2874'], flat: 980, drift: 22 },
];
const crestOf = (i) => memo(`s5b crest ${i}`, () => { const line = RANGES[i].crest; return (x) => { let n = 1; while (n < line.length - 1 && line[n][0] < x) n++; const [a, b] = [line[n - 1], line[n]]; return mix(a[1], b[1], s2((x - a[0]) / (b[0] - a[0]))); }; });
/** Your mother's house, behind the last range */
const FAR_HOUSE = { x: 1110, y: 476, h: 128 };
const CHIMNEY = [14.5, -133.5]; // its mouth, from the foot of the house
/** She is at home: smoke. It is drawn before the house, so it comes up out of the pot: narrow and thick there, then wide and thin */
function fromChimney(ctx, t, x, y) {
  for (let n = 0; n < 22; n++) {
    const u = (0.16 * t + n / 22) % 1;
    halo(ctx, x - 66 * u ** 1.5 + 9 * Math.sin(5 * u + 0.8 * t) * u, y + 7 - 168 * u, 9 + 30 * u, '#7353a6', 0.72 * lin(0, 0.04, u) * (1 - u) ** 1.5, { op: 'source-over', grain: 0.35 });
  }
}
/**
 * What is outside. lie 0..1 = the land rises over the people who pass, and they are mountains · walk = seconds they have walked · home 0..1 = there is the small house with its light
 */
function beyond(ctx, t, { lie = 0, walk = 0, home: there = 1 }) {
  ctx.drawImage(still('evening behind the mountains', (c) => c.drawImage(plate(W, H, (x, y) => clamp(0.14 + 0.86 * Math.min(1, y / 520) ** 1.25 + 0.2 * Math.exp(-(((x - 1090) / 420) ** 2) - ((y - 430) / 170) ** 2)), [[0, '#3c3f9e'], [0.4, '#8b74c0'], [0.7, '#e8a59c'], [0.9, '#ffcf8e'], [1, '#fff0c4']], { grain: 0.32, seed: 52 }), 0, 0)), 0, 0);
  const past = t - 996; // everything stands in its place at that second, before and after it we drift along
  const at = FAR_HOUSE.x - RANGES[0].drift * past;
  halo(ctx, at, FAR_HOUSE.y - 40, 260, '#fff0c0', 0.5 * there, { grain: 0.3 });
  RANGES.forEach(({ base, tone, flat, drift }, i) => {
    if (i === 0 && there > 0) { // it stands on the far side, its foot behind the crest
      ctx.save();
      ctx.globalAlpha *= there;
      fromChimney(ctx, t, at + CHIMNEY[0], FAR_HOUSE.y + CHIMNEY[1]);
      home.house(ctx, at, FAR_HOUSE.y, FAR_HOUSE.h, { from: 'front', light: 'night', window: 1, lamp: 1 });
      ctx.restore();
      halo(ctx, at, FAR_HOUSE.y - 78, 58 + 5 * Math.sin(2 * t), '#ffd36a', 0.55 * there, { grain: 0.3 });
    }
    const crest = crestOf(i);
    const u = s2(clamp(1.24 * lie - 0.12 * i));
    if (u < 1) passersBy(ctx, i, walk, s2(clamp(1.5 * lie - 0.06 * i)));
    const line = Array.from({ length: 251 }, (_, n) => [n * 8 - 40, mix(flat, crest(n * 8 - 40 + drift * past), u)]);
    const top = Math.min(...line.map((p) => p[1]));
    const foot = i < 2 ? 1120 : 1900; // on the phone one sees more of the land before us
    form(ctx, [[-40, foot], ...line, [1960, foot]], tone[0], sh(0, top - 10, 0, top + 230, tone[1], 0.8 * u), sh(0, 1090, 0, base - 120, tone[2], 0.9));
    if (i < 2) mist(ctx, t, base - 40, 0.75 * u, i);
  });
}
/** A band of haze in a valley */
function mist(ctx, t, y, a, i) {
  if (a <= 0) return;
  const haze = still('haze', (c) => c.drawImage(plate(2400, 260, (x, yy) => clamp(0.72 * Math.exp(-(((yy - 140) / 62) ** 2)) * (0.65 + 0.35 * Math.sin(x / 210) * Math.sin(x / 87 + 1))), [[0, '#ffd9b4', 0], [1, '#fff0d8', 0.85]], { grain: 0.4, seed: 19 }), 0, 0), 2400, 260);
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.drawImage(haze, -300 + 60 * Math.sin(0.23 * t + 2 * i) - 14 * t % 200, y - 130);
  ctx.restore();
}
/** The morning finds every crack round the shut door: over the casing and the wall, and along the floor to us */
function earlyLight(ctx, { x0, y0, x1, y1 }, a, [warm, bright] = ['#ffc873', '#ffe6ae']) {
  for (const [x, side] of [[x0, -1], [x1, 1]]) {
    const beside = (reach) => [[x, y0 - 150], [x + side * reach, y0 - 150], [x + side * reach, y1 + 0.3 * reach], [x, y1]];
    form(ctx, beside(420), null, sh(x, 0, x + side * 420, 0, warm, 0.55 * a));
    form(ctx, beside(90), null, sh(x, 0, x + side * 90, 0, bright, 0.7 * a));
  }
  form(ctx, [[x0, y1], [x1, y1], [x1 + 190, H + 40], [x0 - 190, H + 40]], null, sh(0, y1 - 4, 0, H + 60, bright, 0.8 * a));
}
/** 5.40 → 5.41: the street goes under in the night, only the door over there stays, and it is yours */
export const doorOverThere = (ctx, u, before, after) => onlyThis(ctx, u, before, after, { from: DOOR_THERE, to: FRONT_DOOR, outline: () => rect(-1, -1.76, 1, 1.76), dusk: '#1a2673', ride: [0, 0.64], sink: [0.1, 0.48], becomes: [0.24, 0.5], rise: [0.4, 0.92] });
const SPY = [912, 647];
/** The wood of your door from a hand's breadth away: straight fibres from top to bottom, thin long pores, and the light of the hall over it */
const blueWood = () => still('blue wood', (q) => {
  const chance = prng(41);
  const bands = Array.from({ length: 30 }, () => [W * chance(), 8 + 60 * chance() ** 2, (chance() - 0.5) * 0.3]);
  const tone = Float32Array.from({ length: W + 1 }, (_, x) => bands.reduce((sum, [at, wide, much]) => sum + much * Math.exp(-(((x - at) / wide) ** 2)), 0) + 0.035 * Math.sin(x / 3.1) + 0.03 * Math.sin(x / 7.7 + 1));
  q.drawImage(plate(W, H, (x, y) => clamp(0.4 + 0.2 * Math.exp(-(((x - 960) / 800) ** 2)) + 0.42 * tone[Math.max(0, Math.min(W, Math.round(x + 5 * Math.sin(y / 420))))]), [[0, '#101a5c'], [0.5, '#2546b4'], [1, '#6f97ff']], { grain: 0.3, seed: 73 }), 0, 0);
  for (let i = 0; i < 230; i++) { // pores: dark, with a light side
    const [x, y, long] = [W * chance(), H * (1.3 * chance() - 0.25), 70 + 420 * chance() ** 2];
    const [wide, deep] = [1 + 1.7 * chance(), 0.2 + 0.4 * chance()];
    const line = (off) => (c) => blob(c, limb([[x + off, y], [x + off + 2 * Math.sin(i), y + long / 2], [x + off, y + long]], [0.2, wide / 2, 0.2], 10));
    form(q, line(1.6), rgba('#86a6ff', 0.5 * deep));
    form(q, line(0), rgba('#0d1550', deep));
  }
});
const INSIDE = (rim) => home.hall({ view: 'hall', light: ['dawn', 'day', 0.7], rim, chain: 1, jacket: { swing: 0 } });
/** What the round window shows once it is large: middle, radius */
const ROUND = { x: 960, y: 520, r: 452 };
/**
 * near 0..1 = the camera goes to the peephole, through 0..1 = and through it · hand 0..1 = your hand comes to rest on the wood · out = options of beyond()
 */
export function whoForDoor(ctx, t, { near = 0, through = 0, hand: touch = 1, rim = 1, out }) {
  const r = Math.exp(mix(Math.log(7.4), Math.log(ROUND.r), near)) * Math.exp(Math.log(3.4) * through);
  const zoom = r / 7.4;
  const go = (zoom - 1) / (ROUND.r / 7.4 - 1);
  const [x, y] = through > 0 ? [ROUND.x, mix(ROUND.y, 540, through)] : [mix(SPY[0], ROUND.x, go), mix(SPY[1], ROUND.y, go)];
  if (near < 1) placed(ctx, [x, y], zoom, SPY, (c) => {
    const place = INSIDE(rim);
    place.back(c, t);
    earlyLight(c, place.at.door, 1 + 0.08 * Math.sin(1.6 * t));
    const { x: yx, y: yy, h } = place.at.you;
    if (near < 0.75) personF(c, yx + 96, yy + 34, 0.98 * h, { t, ...WHO.you, back: 1, arms: 'reach', raise: 0.62 * touch, l: 0.4, r: 1, shade: 0.7, nod: 0.25 });
  });
  if (near > 0.6 && through < 1) faded(ctx, lin(0.6, 0.84, near), (c) => { // the wood goes along with the brass ring on it
    const [k, wide, tall] = [r / ROUND.r, W, H];
    c.translate(x, y); c.scale(k, k);
    const [across, up] = [Math.ceil((W / 2 / k - wide / 2) / wide), Math.ceil((H / 2 / k + Math.abs(y - H / 2) / k - tall / 2) / tall)].map((v) => Math.max(0, v));
    for (let i = -across; i <= across; i++) for (let j = -up; j <= up; j++) { c.save(); c.translate(i * wide, j * tall); c.scale(i % 2 ? -1 : 1, j % 2 ? -1 : 1); c.drawImage(blueWood(), -wide / 2 - 1, -tall / 2 - 1, wide + 2, tall + 2); c.restore(); }
  });
  const [k, my] = [Math.min(1, r / ROUND.r) / mix(1.12, 1, through), mix(560, 540, through)]; // the evening in the glass: how large, and which height of it is in the middle
  if (through < 1) home.peephole(ctx, x, y, r, { through: (c) => { c.save(); c.scale(k / r, k / r); c.translate(-960, -my); if (near > 0.3) beyond(c, t, out); c.restore(); } });
  asOne(ctx, lin(0.4, 0.95, through), (c) => framed(c, (q) => q.arc(x, y, 0.965 * r, 0, 7), (q) => { q.translate(x, y); q.scale(k, k); q.translate(-960, -my); beyond(q, t, out); })); // the glass goes away
}
/** Fills the frame with what is outside once we are through */
export const mountains = (ctx, t, walk) => beyond(ctx, t, { lie: 1, walk, home: 1 });

// ═════════════════════════ 5.44 · on the phone ═════════════════════════
/** Your phone: [x, y] of its middle, how large, and how it leans in your hand · grip = where hand() sits from its middle, size of that hand. Its glass is 350 x 746 units, from its middle */
const PHONE = { at: [948, 500], size: 1.1, tilt: 0.142, grip: [168, 211, 1150] };
const UNIT = PHONE.grip[2] / 1000; // px of a unit of the glass
/** So close that only the glass fills the frame, right of your fingers: how much larger, and the unit of the glass in the middle of the frame */
const INTO_GLASS = { first: [5.75, [44, -40]], last: [5.75, [44, 0]] };
const HER_PALM = [-46, 84, 264];
const HER_HEAD = -174;
const MEET = [8, -32]; // where her finger and your thumb touch the glass
/** Your thumb in the air over the phone, and on the glass */
const THUMB = { off: [52, 34, 24, 2, 0], on: HAND.phoneUp.thumb };
/** Your mother as the phone shows her, in units of the glass. hers 0..1 = her hand comes up and lies on the glass from inside */
function onTheGlass(c, t, { talk, hers }) {
  const [x, y] = [16, HER_HEAD + 2 * Math.sin(1.5 * t)];
  const [blue, blueLit, blueDark] = MOTHER.coat;
  form(c, (q) => blob(q, [[x - 40, y + 92], [x + 44, y + 92], [x + 120, y + 138], [x + 182, y + 210], [x + 230, 420, 1], [x - 250, 420, 1], [x - 190, y + 214], [x - 118, y + 138]]), blue, sh(x - 200, y + 120, x - 60, y + 220, blueLit, 0.55), sh(x + 210, 300, x + 40, 200, blueDark, 0.9), sh(0, 400, 0, 190, blueDark, 0.9));
  c.save();
  c.translate(x, y);
  c.rotate(0.05 + 0.025 * Math.sin(1.1 * t));
  const grey = (path) => form(c, path, MUM.hair, sh(-110, -80, -10, 0, '#fff6e0', 0.9), sh(120, 70, 20, 10, '#6d5f94', 0.8));
  grey((q) => q.ellipse(4, -122, 40, 34, 0, 0, 7)); // her bun
  grey((q) => blob(q, [[0, -106], [62, -88], [98, -30], [98, 30], [78, 60], [-78, 60], [-98, 30], [-98, -30], [-62, -88]]));
  form(c, limb([[0, 50], [1, 88]], [37, 40], 10), MUM.skin, sh(0, 60, 0, 96, MOTHER.skin[2], 0.85));
  form(c, (q) => blob(q, [[-50, 92], [0, 104], [52, 92], [60, 122], [0, 138], [-58, 122]]), blue, sh(-70, 80, 0, 110, blueLit, 0.7), sh(70, 130, 10, 112, blueDark, 0.7)); // the collar
  form(c, (q) => blob(q, [[0, -72], [54, -58], [75, -12], [70, 40], [38, 82], [0, 93], [-38, 82], [-70, 40], [-75, -12], [-54, -58]]), MUM.skin, sh(-96, -40, -14, 0, MOTHER.skin[1], 0.85), sh(100, 50, 24, 14, MOTHER.skin[2], 0.7));
  grey((q) => blob(q, [[-84, 2], [-84, -52], [-40, -98], [0, -104], [44, -98], [84, -52], [84, 2], [66, -30], [30, -60], [-14, -66], [-54, -40]])); // parted over her forehead
  for (const strand of [[[-70, -34], [-40, -74], [0, -88]], [[70, -34], [48, -70], [12, -88]], [[-22, -130], [6, -142], [30, -126]]]) { c.strokeStyle = rgba('#7d6fa6', 0.55); c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); spline(strand, 12).forEach((p) => c.lineTo(...p)); c.stroke(); }
  c.restore();
  mumsFace(c, x, y + 8, 100, { t, smile: 1, talk });
  if (hers <= 0) return;
  const [hx, hy, size] = HER_PALM;
  const there = hy + 330 * (1 - hers);
  hand(c, hx, there, size, { look: MOTHER, side: 'left', pose: mixHand(HAND.relaxed, HAND.spread, s2(lin(0.5, 1, hers))), yaw: 0, roll: 9, elbow: [hx - 60, there + 420], l: 0.45, r: 0.2, top: 0.4, shade: 0.55, t });
}
/**
 * A phone in your hand, and your mother on it. back 0..1 = the camera has gone back: picture(c) fills the frame at 0 and the glass at 1 · call 0..1 = out of the lit window in that picture comes she
 * talk, hers as for onTheGlass(), yours 0..1 = your thumb comes to her hand, met = seconds since they touch · ask = [0..1, 0..1] the two lines · leaves 0..1 = we go through the glass, she goes down out of it: what was behind her is kitchen(c, 'window') and fills the frame at 1
 */
export function onThePhone(ctx, t, { back = 1, call = 1, talk = 0, hers = 1, yours = 1, met = -1, ask = [1, 1], leaves = 0, picture = null, kitchen }) {
  const page = ctx.getTransform();
  const [[most, focus], [last, goal]] = [INTO_GLASS.first, INTO_GLASS.last];
  const zoom = most ** (1 - back) * last ** leaves;
  const upright = Math.max(1 - back, leaves);
  const go = 1 - (zoom - 1) / (most - 1);
  const k = PHONE.size * zoom;
  const middle = leaves > 0 ? pointBetween(PHONE.at, [960, 540], leaves) : pointBetween([960, 540], PHONE.at, go);
  const lean = PHONE.tilt * (1 - upright);
  const [aimed, share] = leaves > 0 ? [goal, (zoom - 1) / (last - 1)] : [focus, 1 - go];
  const at = middle.map((v, n) => v - UNIT * k * aimed[n] * share);
  if (back > 0) {
    ctx.drawImage(still('evening round the phone', (q) => {
      q.drawImage(plate(W, H, (x, y) => clamp(0.24 + 0.55 * Math.exp(-(((x - 930) / 640) ** 2) - ((y - 470) / 520) ** 2)), [[0, '#0f1146'], [0.5, '#332c80'], [1, '#7a5aa8']], { grain: 0.34, seed: 27 }), 0, 0);
      for (const [x, y, r, a] of [[250, 250, 120, 0.5], [470, 120, 70, 0.35], [1610, 210, 150, 0.45], [1430, 90, 60, 0.3], [170, 700, 80, 0.25]]) halo(q, x, y, r, '#ffb766', a, { grain: 0.35 }); // lights of the evening, far away
    }), 0, 0);
    halo(ctx, ...at, 760 * zoom ** 0.5, '#ffd18a', 0.34 * call, { grain: 0.35 });
  }
  const inGlass = (q) => {
    const units = q.getTransform();
    const ofPage = (draw) => { q.setTransform(page); withUnit(1 / unit(), draw); q.setTransform(units); };
    if (call < 1) {
      const shown = pointBetween([960, 540], [FAR_HOUSE.x - 30, FAR_HOUSE.y + 60], go);
      const half = [190 * UNIT * k, 385 * UNIT * k];
      const wide = Math.max(...[W, H].flatMap((end, n) => [(middle[n] - Math.max(0, at[n] - half[n] - 60 * go)) / shown[n], (Math.min(end, at[n] + half[n] + 60 * go) - middle[n]) / (end - shown[n])])); // it always covers the glass, or what of it is in the frame
      ofPage(() => withUnit(wide, () => placed(q, middle, wide, shown, picture)));
    }
    const comes = s2(call);
    const face = pointBetween([-6, -30], [16, HER_HEAD], comes);
    if (call > 0) within(q, (c) => c.arc(...face, 640 * comes ** 1.5 + 30 * lin(0, 0.1, call), 0, 7), (c) => {
      ofPage(() => {
        c.fillStyle = '#3d2454';
        c.fillRect(-60, -60, W + 120, H + 120);
        placed(c, middle, mix(0.98, 1, leaves), [mix(952, 960, leaves), mix(506, 540, leaves)], (z) => kitchen(z, 'window'));
      });
      halo(c, 16, HER_HEAD, 210, '#fff0c0', 0.5 * (1 - leaves), { grain: 0.3 });
      const size = mix(0.3, 1, comes);
      if (leaves < 0.62) placed(c, [face[0], face[1] + 700 * s2(lin(0, 0.62, leaves))], size, [16, HER_HEAD], (z) => onTheGlass(z, t, { talk, hers }));
    });
    q.setTransform(units);
    type(q, 'Mom', 16, -326, { size: 46, align: 'center', color: '#4a2438', a: s2(lin(0.7, 1, call)) * (1 - lin(0, 0.15, leaves)) });
    ['HOW ARE', 'YOU?'].forEach((line, i) => type(q, line, 0, 206 + 74 * i, { size: 70, align: 'center', color: '#fff0c4', a: ask[i] }));
    if (met > 0) {
      const u = met / 0.5;
      halo(q, ...MEET, 120, '#ffd98a', 0.32 * lin(0, 0.1, met) * (1 - lin(0, 0.3, leaves)), { grain: 0.35 });
      if (u < 1) home.lightRing(q, ...MEET, 34 + 74 * (1 - (1 - u) ** 2), { width: 26 * (1 - u) + 4, alpha: 0.8 * (1 - u) });
    }
    form(q, [[-175, -373], [-20, -373], [-175, 60]], null, sh(-175, -373, -60, -200, '#ffffff', 0.16 * (1 - leaves))); // the light of the room on the glass
  };
  const [gx, gy, size] = PHONE.grip;
  const near = 0.97 * s2(yours);
  const thumb = THUMB.off.map((v, i) => mix(v, THUMB.on[i], near));
  scaled(ctx, ...at, k, (c) => {
    hand(c, gx, gy, size, { side: 'right', look: WHO.you.look, pose: { ...HAND.phoneUp, thumb }, yaw: 0, roll: -42, elbow: [-240, 1240], holds: phone.held({ screen: inGlass }), l: 0.2, r: 0.9, top: 0.3, shade: 0.7 });
  }, lean - PHONE.tilt);
}
/**
 * 5.44 → 5.45: through the glass. Behind her was the window over your counter all the time; she goes down out of the phone, and from below comes the counter with all four hands on it
 * call(more) = onThePhone() as before() shows it, with more · kitchen(c, only) = besideYou() in pieces
 */
export function screenIsWindow(ctx, u, before, after, { call, kitchen }) {
  if (u <= 0 || u >= 1) return (u <= 0 ? before : after)(ctx);
  call({ leaves: s2(lin(0, 0.72, u)) });
  asOne(ctx, s2(lin(0.66, 0.8, u)), (c) => kitchen(c, 'window'));
  onItsPage(ctx, (c) => { c.translate(0, 700 * (1 - s2(lin(0.24, 0.94, u)))); kitchen(c, 'counter'); });
  faded(ctx, lin(0.6, 0.95, u), (c) => kitchen(c, 'dust'));
}

// ═════════════════════════ 5.45, 5.46 · she stands next to you ═════════════════════════
const HERS = { robot: 1 };
const YOURS = { x: 1505, y: 850, w: 462 };
/** Your towel is folded slower and gets crooked. sec as in foldAndPat() */
function yourFold(ctx, sec) {
  const { x, y, w } = YOURS;
  placed(ctx, [x, y], 1, [x, y], (c) => foldAndPat(c, x, y, w, sec, { look: WHO.you.look, elbows: [[x - 0.72 * w, y + 1.1 * w], [x + 0.98 * w, y + 0.62 * w]], l: 0.6, r: 0.5, size: 0.66 * w }), -0.075 - 0.05 * s2(lin(0.4, 1.8, sec)));
}
const PATTED = { x: 800, y: 716, w: 1480 }; // the towel of closeTowel(), 2.15
/** Her towel lies double before she begins: folded over it has the four layers of 2.15, as thick as there and with the stripes on the same side. So it is one towel all the way */
const LIES_DOUBLE = { plies: 2, thickness: 0.058, gap: 0.003, puff: 0.005, depth: [0.004, -0.134], stripes: [[0.525, 0.536], [0.546, 0.572], [0.582, 0.593]] };
const CLOSE_LIGHT = { l: 0.1, r: 1, top: 0.7, shade: 0.8 };
/** The light of 2.15 on the stone, the same numbers as there: for the way in, when the towel is not yet that large */
const closeLight = (ctx) => ctx.drawImage(still('close light', (c) => {
  c.translate(400, 420);
  c.drawImage(plate(2900, H + 640, (x, y) => 1.05 - Math.hypot((x - 1960) / 1500, (y - 480) / 900), [[0, '#241a52'], [0.3, '#54346a'], [0.55, '#a8603f'], [0.78, '#eeb04c'], [1, '#ffedb0']], { grain: 0.36, seed: 65 }), -400, -420);
  for (const x of [980, 1400, 1820, 2240]) form(c, (q) => q.rect(x, -420, 40, 960), null, sh(x + 40, 0, x + 6, 0, '#b8692e', 0.35));
  form(c, (q) => q.rect(-400, 610, 2900, 760), '#8f7ab8', sh(2500, 500, 700, 900, '#ffd890', 0.85), sh(-200, 1000, 900, 700, '#3a2a68', 0.85));
  form(c, (q) => q.rect(-400, 604, 2900, 8), '#ffe9b0');
}, 2900, H + 640), -400, -420);
/** counter() in two pieces, for when it comes up before the wall. The joints of the tiles stay on the wall, with the numbers from there */
const joints = (ctx) => {
  for (let x = 60; x < W; x += 150) if (x < 262 || x > 1586) form(ctx, (c) => c.rect(x, 0, 4, 640), rgba('#1c1244', 0.4));
  for (let y = 60; y < 640; y += 150) for (const [a, b] of [[0, 262], [1586, W]]) form(ctx, (c) => c.rect(a, y, b - a, 4), rgba('#1c1244', 0.4));
};
/** … and the stone with all that stands on it: tap, two brushes, cup */
const counterAlone = (ctx) => {
  form(ctx, rect(-40, 640, W + 40, H), '#000000');
  form(ctx, (c) => blob(c, limb([[196, 668], [192, 520], [226, 468], [292, 476], [300, 520]], [17, 15, 14, 14, 13], 12)), '#000000');
  for (const [x, lean] of [[1700, -0.16], [1722, 0.2]]) scaled(ctx, x, 640, 1, (c) => { form(c, (q) => q.roundRect(-7, -190, 14, 190, 7), '#000000'); form(c, (q) => q.roundRect(-11, -236, 22, 52, 6), '#000000'); }, lean);
  form(ctx, [[1656, 560], [1766, 560], [1756, 704], [1666, 704]], '#000000');
  ctx.globalCompositeOperation = 'source-in';
  counter(ctx);
  ctx.globalCompositeOperation = 'source-over';
};
/** Somebody is in there: amber in every joint of the giant. In eighths, or each step would paint its own grain */
const warmShell = (on) => ({ ...SHELL, joint: mixHex(SHELL.joint, '#f0a03a', Math.round(8 * clamp(on)) / 8) });
/** Her hand in the close picture: the numbers of patTowel() */
function herHand(sec) {
  const { x, y, w } = PATTED;
  const { high, dent } = pat(sec);
  return {
    x: x - 0.013 * w, y: y - 0.199 * w + 0.036 * w * Math.max(0, dent) - 0.122 * w * high, size: 0.61 * w,
    options: { kind: 'robot', side: 'right', pose: mixHand(HAND.pat, HAND.relaxed, 0.3 * high), yaw: 112, pitch: -4, roll: -92 + 9 * high, elbow: [x + 0.96 * w, y - 0.46 * w - 0.04 * w * high], ...CLOSE_LIGHT, under: 0 },
  };
}
const WAITS = { x: 2075, y: 1010, k: 1.84 }; // your hands beside her towel in the close picture
/** Her hand lets go: what of it was behind the cloth comes forward. front 0..1 · ctx is a page with nothing on it but the cloth */
function letsGo(ctx, front, x, y, size, options) {
  ctx.save();
  ctx.globalCompositeOperation = 'destination-over';
  onItsPage(ctx, (c) => hand(c, x, y, size, { ...options, only: 'behind' }));
  ctx.restore();
  hand(ctx, x, y, size, { ...options, only: 'before' });
  asOne(ctx, front, (c) => hand(c, x, y, size, options));
}
/**
 * Where the switch with FOLD on it sat in 2.15 there is a window in his arm now, and in it goes hers: the blue sleeve of 2.13. lit 0..1 = the light in there
 * x, y, size, options = his right hand as for hand(): hers has the same pose and the same way
 */
function herWindow(ctx, t, x, y, size, options, lit) {
  if (lit <= 0) return;
  const { wrist } = handAt(x, y, size, options);
  const [dx, dy] = [options.elbow[0] - wrist[0], options.elbow[1] - wrist[1]];
  const long = Math.hypot(dx, dy);
  const at = (far) => [wrist[0] + (dx / long) * far * size, wrist[1] + (dy / long) * far * size];
  const [mx, my] = at(0.43);
  if (mx > W + 0.4 * size) return;
  const turn = Math.atan2(dy, dx);
  const open = s2(lin(0, 0.7, lit)); // it opens like an eye: there at once, it would jump at the edge of the picture
  const frame = (more) => (c) => { const [wide, high] = [0.245 * size + more * open, (0.118 * size + more) * open]; c.roundRect(-wide, -high, 2 * wide, 2 * high, high); };
  onItsPage(ctx, (c) => {
    c.translate(mx, my);
    c.rotate(turn);
    form(c, frame(0.026 * size), '#232a5c', sh(0.3 * size, -0.2 * size, 0.06 * size, 0, '#7f86d0', 0.6));
    within(c, frame(0), (q) => {
      form(q, frame(4), mixHex('#3a2f6e', '#e2982f', Math.round(8 * lit) / 8), sh(0, 0.14 * size, 0, -0.1 * size, '#ffdf94', 0.9 * lit), sh(0, -0.13 * size, 0, -0.03 * size, '#8a4a2a', 0.6));
      halo(q, -0.03 * size, 0.02 * size, 0.3 * size, '#fff0b8', 0.7 * lit, { grain: 0.3 });
      q.save();
      q.rotate(-turn);
      q.translate(-mx, -my);
      const [hx, hy] = at(0.36);
      const palm = [x - wrist[0], y - wrist[1]];
      hand(q, hx + 0.52 * palm[0], hy + 0.52 * palm[1], 0.52 * size, { ...options, kind: 'human', shell: undefined, look: MOTHER, elbow: [hx + dx, hy + dy], l: 0.7, r: 0.8, top: 0.8, shade: 0.6 });
      q.restore();
    });
  });
}
/** The pile of 2.15 without the hand, only its shadow lies on it. The folds darken softly under each pat: all at once they would flash */
function finishedPile(ctx, sec) {
  const { x, y, w } = PATTED;
  const soft = [[0.2, 0.36, 0.56], [0.78, 0.94, 1.14]].reduce((sum, [from, most, over]) => sum + s2(lin(from, most, sec)) * (1 - s2(lin(most, over, sec))), 0);
  form(ctx, (q) => q.ellipse(x - 60, y + 0.226 * w, 0.62 * w, 0.055 * w, 0, 0, 7), null, orb(x - 60, y + 0.226 * w, 0.6 * w, '#2a1c54', 0.75));
  patTowel(ctx, x, y, w, sec, { ...HERS, ...CLOSE_LIGHT, alone: 'shadow', squeeze: 0.5 * soft });
}
/** The way of 2.14 → 2.15, the camera goes in on her hand: the same spot of it in the wide and in the close picture and how much larger it is there · the middle under the towel in both, and how wide it is in the wide one, measured in the close one */
const INTO = { from: [739, 557], to: [648, 250], zoom: 1.62, foot: [[699, 832], [805, 1058]], towel: 0.3585 };
/**
 * hers, yours = seconds of the two foldings · close = seconds since her hand starts to fall in the picture of 2.15 · inside 0..1 = she comes into the giant: amber in his joints, and her sleeve in the window of his arm
 * near 0..1 = the camera goes in on her hand: one hand and one towel all the way, only the kitchen goes out of focus. 1 = the picture of 2.15, but with her in it
 * only = 'window' | 'counter' | 'dust': the wall with the window, what stands and moves before it, or the dust in the light, as long as near is 0
 */
export function besideYou(ctx, t, { hers, yours, near = 0, close = -1, inside = 1, only = null }) {
  const shell = warmShell(inside);
  const mine = (c) => placed(c, [mix(YOURS.x, WAITS.x, near), mix(YOURS.y, WAITS.y, near)], mix(1, WAITS.k, near), [YOURS.x, YOURS.y], (q) => yourFold(q, yours));
  const folds = (c, more) => foldAndPat(c, ...FOLD_AT, hers, { ...HERS, more: { shell }, ...more, cloth: { ...LIES_DOUBLE, ...more?.cloth } });
  const flecks = (c, alpha) => faded(c, alpha, (q) => dust(q, t, { from: [250, 20, 1600, 700], count: 34, stir: [], at: [660, 640], alpha: 0.8 }));
  let his = null;
  const tell = (x, y, size, options) => { his = { x, y, size, options }; };
  if (near <= 0) {
    const free = s2(lin(FOLD.laid - 0.06, FOLD.over - 0.05, hers)) >= 0.02; // from then on foldAndPat() paints the hand before the cloth
    const front = lin(FOLD.laid - 0.01, FOLD.laid + 0.2, hers);
    if (only === 'dust') { flecks(ctx, 1); return; }
    if (only !== 'counter') goldenWindow(ctx, t);
    if (only === 'window') { joints(ctx); return; }
    if (only) ctx.drawImage(still('counter alone', counterAlone), 0, 0); else counter(ctx);
    if (free && front < 1) { // the shadow of her palm comes with it, bit by bit
      onItsPage(ctx, (c) => folds(c, { tell, second: false, shade: 0.8 * front, cloth: { shade: 0.7 }, freeHand: (x, y, size, options) => letsGo(c, front, x, y, size, { ...options, shade: 0.8 }) }));
      framed(ctx, rect(-60, 300, 230, H), (q) => folds(q, { freeHand: () => {} })); // her other hand: nothing of the cloth lies in this field
    } else folds(ctx, { tell });
    herWindow(ctx, t, his.x, his.y, his.size, his.options, inside);
    if (!only) flecks(ctx, 1);
    onItsPage(ctx, mine);
    return;
  }
  const at = pointBetween(INTO.from, INTO.to, near);
  const [wide, tight] = [INTO.zoom ** near, INTO.zoom ** (near - 1)];
  const moved = ([x, y], zoom, from) => [at[0] + (x - from[0]) * zoom, at[1] + (y - from[1]) * zoom];
  const light = s2(lin(0.28, 0.64, near)); // the light of the close picture
  const noHand = { tell, freeHand: () => {} };
  if (light < 1) withUnit(wide, () => placed(ctx, at, wide, INTO.from, (c) => {
    goldenWindow(c, t);
    const [stone, edge, down] = [780, 846, 330 * s2(lin(0, 0.42, near))]; // the front edge of the stone goes down out of the picture: a whole pile needs room
    for (const [y, h, to, high] of [[0, stone, 0, stone], [stone, edge - stone, stone, edge - stone + down], [edge, H - edge, edge + down, H - edge]]) c.drawImage(still('kitchen counter', counter), 0, y, W, h, 0, to, W, high);
  }));
  asOne(ctx, light, (c) => withUnit(tight, () => placed(c, at, tight, INTO.to, (q) => { closeLight(q); halo(q, 1560, 120, 900 + 12 * Math.sin(0.8 * t), '#ffd070', 0.35, { grain: 0.2 }); })));
  // One towel all the way: what she has just folded has the four layers of 2.15 and grows on its own. The light of the close picture goes over it from the right, and behind this soft edge it is the pile from close up, in the same place and size
  const foot = pointBetween(moved(INTO.foot[0], wide, INTO.from), moved(INTO.foot[1], tight, INTO.to), near);
  const k = (INTO.towel * wide) ** (1 - near) * tight ** near;
  const edge = mix(0.55, -0.95, lin(0.08, 0.36, near)); // in widths of the towel from its middle
  const upTo = (c, none, all) => { // of what is on this page only one side of the edge stays
    const soft = c.createLinearGradient(foot[0] + none * k * PATTED.w, 0, foot[0] + all * k * PATTED.w, 0);
    [0, 1].forEach((a) => soft.addColorStop(a, `rgba(0,0,0,${a})`));
    c.globalCompositeOperation = 'destination-in';
    c.fillStyle = soft;
    c.fillRect(-60, -60, W + 120, H + 120);
  };
  const pile = (c) => withUnit(k, () => placed(c, [foot[0] - 12 * (1 - near), foot[1]], k, INTO.foot[1], (q) => finishedPile(q, close))); // 12 px: there the stripes of both meet
  if (edge > -0.95) {
    onItsPage(ctx, (c) => { withUnit(k / INTO.towel, () => placed(c, foot, k / INTO.towel, INTO.foot[0], (q) => folds(q, noHand))); upTo(c, edge + 0.4, edge + 0.2); });
    if (edge < 0.55) onItsPage(ctx, (c) => { pile(c); upTo(c, edge, edge + 0.2); });
  } else pile(ctx);
  if (near < 0.5) flecks(ctx, 1 - 2 * near);
  faded(ctx, lin(0.5, 1, near), (c) => dust(c, t, { from: [-100, 0, 2400, 900], count: 74, stir: [close - 0.22, close - 0.8], at: [PATTED.x - 120, PATTED.y - 150] }));
  if (!his) folds(memo('s5b nowhere', () => canvas(1, 1))[1], noHand); // only where it would be
  const there = herHand(close); // one hand all the way
  const both = (p, q) => pointBetween(moved(p, wide, INTO.from), moved(q, tight, INTO.to), near);
  const one = [...both([his.x, his.y], [there.x, there.y]), mix(his.size * wide, there.size * tight, near), {
    kind: 'robot', side: 'right', shell, t: mix(hers, close, near), pose: mixHand(his.options.pose, there.options.pose, near), elbow: both(his.options.elbow, there.options.elbow), ...Object.fromEntries(['yaw', 'pitch', 'roll', 'l', 'r', 'top', 'under', 'shade'].map((key) => [key, mix(his.options[key] ?? 0, there.options[key], near)])),
  }];
  hand(ctx, ...one);
  herWindow(ctx, t, ...one, inside);
  onItsPage(ctx, mine);
}

// ═════════════════════════ 5.47 · up your stairs, and that shelf ═════════════════════════
const FLIGHT = { yv: 420, down: 1010, half: 1500, metre: 1364, near: 1.42, gap: 0.6, count: 11 };
/** A spot over the stairs: x −1..1 between the walls, up = metres over the steps, z = depth */
const onStairs = (x, up, z) => [960 + (x * FLIGHT.half) / z, FLIGHT.yv + (FLIGHT.down - up * FLIGHT.metre) / z];
const flightDown = () => still('stairs from above', (c) => {
  c.translate(60, 40);
  const { near, gap, count } = FLIGHT;
  const end = near + gap * count;
  const quad = (a, b, d, e, colour, ...steps) => form(c, [a, b, d, e], colour, ...steps);
  form(c, rect(-60, -40, W + 60, H + 40), '#2a2468');
  const [x0, floor] = onStairs(-1, 0, end);
  const x1 = 1920 - x0;
  // the hall down there and your door
  form(c, rect(x0 - 40, -40, x1 + 40, floor), '#4a3a92', sh(0, 0, 0, floor, '#8a62ac', 0.5));
  const [dx, dy, dw] = [960, floor - 6, 88];
  form(c, rect(dx - dw - 14, dy - 398, dx + dw + 14, dy), '#7d62b4', sh(dx + dw + 20, 0, dx, 0, '#ffcf96', 0.7));
  form(c, rect(dx - dw, dy - 384, dx + dw, dy - 326), '#ffd98a', sh(0, dy - 390, 0, dy - 320, '#fff2c4', 0.8));
  form(c, rect(dx - dw, dy - 314, dx + dw, dy), '#2546b4', sh(dx + dw, 0, dx - 40, 0, '#7f9dff', 0.7), sh(0, dy + 10, 0, dy - 160, '#131f66', 0.7));
  for (const y of [-292, -140]) form(c, rect(dx - dw + 24, dy + y, dx + dw - 24, dy + y + 118), '#1f3a9c', sh(dx + dw, 0, dx - dw, 0, '#4f73e0', 0.5));
  form(c, (q) => q.arc(dx - dw + 14, dy - 146, 5, 0, 7), P.g2);
  // the walls
  for (const side of [-1, 1]) {
    const [n, f] = [0.7, end];
    quad(onStairs(side, 0, n), onStairs(side, 4, n), onStairs(side, 4, f), onStairs(side, 0, f), side < 0 ? '#352c80' : '#5d4596', sh(960 + side * 900, 0, 960 + side * 200, 0, side < 0 ? '#1b1a5c' : '#c78a9c', 0.75));
    quad(onStairs(side, 0, n), onStairs(side, 0.34, n), onStairs(side, 0.34, f), onStairs(side, 0, f), side < 0 ? '#262468' : '#46377f', sh(960 + side * 900, 0, 960 + side * 260, 0, side < 0 ? '#14164c' : '#a3708f', 0.6));
  }
  [[1.7, 2.25, 1.35, 1.95], [2.75, 3.5, 1.3, 2.05], [4.2, 5.2, 1.4, 1.9]].forEach(([a, b, lo, hi], i) => { // the family, on the lit wall
    quad(onStairs(1, lo, a), onStairs(1, hi, a), onStairs(1, hi, b), onStairs(1, lo, b), P.g3, sh(onStairs(1, 0, a)[0], 0, onStairs(1, 0, b)[0], 0, P.g1, 0.8));
    const m = 0.07;
    const [p, q] = [mix(a, b, 0.12), mix(a, b, 0.88)];
    const inner = [onStairs(1, lo + m, p), onStairs(1, hi - m, p), onStairs(1, hi - m, q), onStairs(1, lo + m, q)];
    form(c, inner, '#efe0d4', sh(inner[0][0], 0, inner[2][0], 0, '#fff8e4', 0.8));
    within(c, inner, (e) => { for (const [u, tall] of [[0.3, 0.62], [0.62, 0.5]]) { const [x] = onStairs(1, 0, mix(p, q, u)); const w = Math.abs(inner[0][0] - inner[3][0]); const y = mix(inner[0][1], inner[3][1], u); const h = (inner[0][1] - inner[1][1]) * tall; form(e, (z) => { z.arc(x, y - h, 0.1 * w, 0, 7); }, ['#6a56a8', '#7a4e8c', '#4d5cae'][i]); form(e, (z) => z.ellipse(x, y, 0.19 * w, h * 0.86, 0, 0, 7), ['#6a56a8', '#7a4e8c', '#4d5cae'][i]); } });
  });
  // the steps from far to near, and on them a runner like a towel
  for (let i = count - 1; i >= 0; i--) {
    const [z0, z1] = [near + gap * (i - (i === 0 ? 0.9 : 0)), near + gap * (i + 1)];
    const band = (a, b, colour, ...steps) => quad(onStairs(a, 0, z1), onStairs(b, 0, z1), onStairs(b, 0, z0), onStairs(a, 0, z0), colour, ...steps);
    const [top, foot] = [onStairs(0, 0, z1)[1], onStairs(0, 0, z0)[1]];
    band(-1, 1, '#5b4390', sh(0, top - 2, 0, mix(top, foot, 0.55), '#c991a4', 0.75), sh(0, foot + 4, 0, mix(foot, top, 0.5), '#1d1a5a', 0.9));
    band(-0.55, 0.55, '#efe5d6', sh(0, top - 4, 0, mix(top, foot, 0.4), '#fffdf0', 0.9), sh(0, foot + 2, 0, mix(foot, top, 0.52), '#7d6bae', 0.95));
    for (const at of [-0.46, 0.46]) band(at - 0.035, at + 0.035, '#3f63c9', sh(0, foot + 2, 0, mix(foot, top, 0.5), '#1f2f7c', 0.8));
    const t0 = 9 / (z1 / 3); // the round edge of the step
    form(c, (q) => q.roundRect(...onStairs(-0.55, 0, z1), (1.1 * FLIGHT.half) / z1, t0, t0 / 2), '#fffaf0');
  }
}, W + 120, H + 80);
/** The banister on the left, and at its foot his walking stick */
function banister(ctx, stick) {
  const { near, gap, count } = FLIGHT;
  const end = near + gap * count;
  const rail = (z) => onStairs(-0.9, 0.95, z);
  for (let i = count; i >= 0; i--) { const z = near + gap * i; const [x, y] = rail(z); const [, foot] = onStairs(-0.9, 0, z); form(ctx, rect(x - 13 / z, y, x + 13 / z, foot), '#8d6cc0', sh(x + 14 / z, 0, x - 10 / z, 0, '#ffd3a4', 0.8)); }
  const [a, b] = [rail(0.8), rail(end)];
  form(ctx, [[a[0], a[1] - 60], [b[0], b[1] - 7], [b[0], b[1] + 6], [a[0], a[1] + 46]], '#4b2f78', sh(0, 200, 0, 300, '#e8a98c', 0.7));
  form(ctx, (c) => c.arc(b[0], b[1] - 8, 11, 0, 7), '#8a5aa0', orb(b[0] + 3, b[1] - 12, 11, '#ffd9a8', 0.8));
  const [sx, sy] = onStairs(-0.66, 0, end - 0.05);
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(-0.17 + stick);
  ctx.lineCap = 'round';
  for (const [w, colour] of [[11, '#3a2360'], [7, '#f0c48c']]) { ctx.lineWidth = w; ctx.strokeStyle = colour; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -146); ctx.arc(15, -146, 15, Math.PI, 2.15 * Math.PI); ctx.stroke(); }
  ctx.restore();
}
/** Your father at the controls: warm, small, glasses */
const father = (pose, t, more = {}) => (c, { h }) => pilot(c, 0, 0, 0.84 * h, { t, pose, glasses: 1, hair: 'short', glow: 0.3, wear: { ...CLOTHES[2], hair: '#a98a6c' }, ...more });
const inHisChest = (inside) => ({ open: 1, light: 1, inside });
const CLIMB = [6.9, 3.1]; // depth at the first and the last step
const AT_TOP = { x: 960, y: FLIGHT.yv + FLIGHT.down / CLIMB[1], h: 2240 / CLIMB[1] };
const AT_SHELF = { x: 470, y: 1330, h: 1320 };
const SHELF = { x0: 800, y0: 372, x1: 1790, y1: 470 };
const SHELF_TILT = Math.atan2(SHELF.y1 - SHELF.y0, SHELF.x1 - SHELF.x0);
const WALL = { left: 760, top: 60, w: W + 960, h: H + 580 }; // painted far beyond the frame, for the way there
const CASING = { x: -330, w: 64, away: 1393 }; // where the stairs end and your room begins, px of the last picture · away = so far to the right it is while he climbs
/** steps = how many he has come up */
const onHisWay = (t, steps) => {
  const lift = Math.sin(Math.PI * (steps % 1));
  return { t, eyes: 1, eye: 1300, far: 2100, amp: 0.55 * lift, ph: 0.5 * steps, sway: 16 * (Math.floor(steps) % 2 ? 1 : -1) * lift, nod: 0.12, l: 0.2, r: 0.9, light: '#ffd9ae', shade: 0.7, ground: 0.9 };
};
const measuring = (t, no) => ({ ...STAND.level, right: { on: [298, -640, 190], fingers: [0.1, 0.5, 0.7], palm: [-0.2, -0.5, 0.8], elbow: [0.45, 1, 0.1], hand: 'grip' }, t, soft: 1, eyes: 1, nod: 0.05, turn: 0.35 + 0.2 * no, tilt: 0.1, l: 0.9, r: 0.3, light: '#ffe2b4', shade: 0.6 });
/** from = its left end */
function shelfWall(ctx, from = -WALL.left) {
  const { left, top, w, h } = WALL;
  within(ctx, rect(from, -top, w - left, h - top), (q) => q.drawImage(still('shelf wall', (c) => {
    c.drawImage(plate(w, h, (x, y) => clamp(0.98 - Math.hypot((x - left - 430) / 1500, (y - top - 520) / 1050)), [[0, '#2a2468'], [0.4, '#5d4596'], [0.75, '#b3779c'], [1, '#ffcf96']], { grain: 0.34, seed: 38 }), 0, 0);
    c.translate(left, top);
    for (let x = 90 - 5 * 190; x < W + 200; x += 190) form(c, rect(x, -top, x + 46, H), rgba('#ffe6c0', 0.07));
    form(c, rect(-left, 930, W + 200, 948), '#8a62ac'); form(c, rect(-left, 948, W + 200, H + 520), '#3a2c78', sh(0, 940, 0, 1010, '#6b4c98', 0.7));
  }, w, h), -left, -top));
  form(ctx, rect(from, h - top - 4, w - left, h - top + 900), '#3a2c78'); // the floor goes on, for the way there
}
const SHELF_LONG = Math.hypot(SHELF.y1 - SHELF.y0, SHELF.x1 - SHELF.x0);
// how far along the board, how wide, how high, colour
const BOOKS = [[60, 46, 210, '#3f63c9'], [110, 38, 176, '#efe5d6'], [152, 54, 228, '#7a4e9c'], [210, 34, 190, '#d9825a'], [248, 50, 204, '#2c3f9c'], [302, 40, 166, '#c9b4e6']];
const bookLeans = (t, falls, i) => 0.05 + 0.015 * i + 0.02 * falls + 0.004 * Math.sin(2 * t + i);
/** What you put up. falls 0..1 = it all slides along the board · board = with the board and the books · off = [along, down, radians] the pot has come off */
function crookedShelf(ctx, t, falls, { board = true, off = [0, 0, 0] } = {}) {
  placed(ctx, [SHELF.x0, SHELF.y0], 1, [0, 0], (c) => {
    if (board) {
      form(c, [[20, 40], [SHELF_LONG + 30, 40], [SHELF_LONG + 70, 110], [60, 110]], rgba('#3a1f5c', 0.4)); // its shadow on the wall
      for (const x of [120, SHELF_LONG - 150]) form(c, [[x, 34], [x + 26, 34], [x + 26, 150], [x + 12, 150]], '#3b2a72', sh(x - 4, 0, x + 20, 0, '#f0b48c', 0.7));
      BOOKS.forEach(([x, w, h, colour], i) => placed(c, [x + 6 * i + 10 * falls, 0], 1, [0, 0], (q) => { form(q, rect(0, -h, w, 0), colour, sh(-6, 0, w * 0.6, 0, mixHex(colour, '#fff0cc', 0.6), 0.75), sh(0, 6, 0, -h * 0.5, '#1f1a5c', 0.5)); form(q, rect(0, -h + 26, w, -h + 34), rgba('#fff3da', 0.7)); }, bookLeans(t, falls, i)));
    }
    placed(c, [640 + 210 * falls + off[0], off[1]], 1, [0, 0], (q) => {
      form(q, [[-46, -86], [46, -86], [34, 0], [-34, 0]], '#d9825a', sh(-60, 0, 0, 0, '#ffd3a4', 0.8), sh(60, 0, 0, 0, '#7a3c50', 0.6));
      for (let i = 0; i < 7; i++) { const a = -1.2 + 0.4 * i + 0.05 * Math.sin(1.6 * t + i) - 0.18 * falls; form(q, limb([[0, -84], [66 * Math.sin(a) * 0.7, -150], [118 * Math.sin(a), -170 - 44 * Math.cos(a)]], [5, 15, 2], 10), ['#2f8f8c', '#3fa39a', '#256f7c'][i % 3], sh(-100, -200, 0, -90, '#a9e0c0', 0.6)); }
    }, off[2]);
    if (board) form(c, rect(0, 0, SHELF_LONG, 36), '#a9724e', sh(0, -2, 0, 18, '#ffdca4', 0.9), sh(SHELF_LONG + 60, 0, SHELF_LONG * 0.4, 0, '#4b2f78', 0.6));
  }, SHELF_TILT);
}
/** It lies against the lower edge of the shelf. slide 0..1 = the bubble runs to the left */
const spiritLevel = (ctx, t, slide) => placed(ctx, [SHELF.x0 + 24, SHELF.y0 + 76], 1, [0, 0], (c) => {
  form(c, rect(12, 14, 912, 124), rgba('#2a1a5c', 0.45));
  form(c, (q) => q.roundRect(0, 0, 900, 108, 12), '#2f5fd0', sh(0, -6, 0, 60, '#a9c2ff', 0.85), sh(0, 120, 0, 60, '#1b2a86', 0.7));
  form(c, rect(26, 18, 874, 28), rgba('#dfe8ff', 0.6));
  form(c, (q) => q.roundRect(270, 12, 360, 84, 42), '#141a56');
  form(c, (q) => q.roundRect(282, 22, 336, 64, 32), '#c8f2c8', sh(0, 16, 0, 60, '#f6ffe6', 0.9), sh(0, 92, 0, 50, '#5fae9c', 0.7));
  const bx = mix(450, 326, bk(slide, 1.4)) + 4 * Math.sin(4 * t) * (1 - slide);
  form(c, (q) => q.ellipse(bx, 48, 40, 20, 0, 0, 7), '#ffffff', orb(bx - 8, 42, 34, '#ffffff', 1), sh(bx, 72, bx, 50, '#8fd0b4', 0.8));
  for (const x of [404, 496]) form(c, rect(x - 2.5, 22, x + 2.5, 86), '#24287a');
}, SHELF_TILT);
/**
 * 5.47, one camera: he comes up your stairs, and at the top it goes round him into your room, to the shelf. climbed 0..1 = step by step · there 0..1 = the way to the shelf, he lifts his hand to the spirit level
 * slide 0..1 = the bubble runs to the left · no −1..1 = both shake their heads · falls 0..1 = what stands on the shelf slides
 */
export function yourFatherIsIn(ctx, t, { climbed = 0, there = 0, slide = 0, no = 0, falls = 0 }) {
  const steps = 6 * climbed;
  const z = mix(...CLIMB, (Math.floor(steps) + s2(lin(0.25, 0.95, steps % 1))) / 6);
  const lift = Math.sin(Math.PI * (steps % 1));
  const e = s2(there);
  const h = there > 0 ? AT_TOP.h * (AT_SHELF.h / AT_TOP.h) ** e : 2240 / z;
  const go = clamp((h - AT_TOP.h) / (AT_SHELF.h - AT_TOP.h));
  const [stairs, x, y] = there > 0 ? [h / AT_TOP.h, mix(AT_TOP.x, AT_SHELF.x, go), mix(AT_TOP.y, AT_SHELF.y, go)] : [1, onStairs(0, 0, z)[0], onStairs(0, 0, z)[1] - 0.03 * (2240 / z) * lift];
  const share = s2(lin(0.15, 1, there));
  const him = { ...mixPose(onHisWay(t, steps), measuring(t, no), share), chest: inHisChest(father(climbed < 1 ? 'climb' : { mix: ['stand', 'lean', share] }, t, { yaw: (14 + 16 * no) * share })) };
  const away = 1 - s2(lin(0, 0.92, there)); // stairs and room are one long wall behind him, and it goes by to the left
  if (away > 0) placed(ctx, [x - CASING.away * (1 - away), y], stairs, there > 0 ? [AT_TOP.x, AT_TOP.y] : [x, y], (c) => { c.drawImage(flightDown(), -60, -40); banister(c, 0.012 * Math.sin(2 * t) * lift); });
  const shelf = (draw) => placed(ctx, [x + CASING.away * away, y], h / AT_SHELF.h, [AT_SHELF.x, AT_SHELF.y], draw);
  if (there > 0) shelf((c) => {
    shelfWall(c, CASING.x);
    if (away > 0) form(c, rect(CASING.x - CASING.w, -WALL.top, CASING.x + 4, WALL.h - WALL.top + 900), '#7a5aa6', sh(CASING.x - CASING.w, 0, CASING.x, 0, '#ffd0a0', 0.8));
    crookedShelf(c, t, falls);
  });
  halo(ctx, x, y - 0.45 * h, 1.2 * h, '#ffb867', 0.55 * (1 - share), { grain: 0.4 });
  halo(ctx, x, y + 0.06 * h, 0.9 * h, '#ffc981', 0.7 * (1 - share), { flat: 0.34, grain: 0.4 });
  onItsPage(ctx, (q) => giant(q, x, y, h, him));
  const { chest } = giantAt(x, y, h, { ...him, chest: null });
  halo(ctx, chest.x, chest.y, 0.3 * h, '#ffd685', (0.4 + 0.06 * Math.sin(3 * t)) * (1 - share), { grain: 0.3 });
  if (there <= 0) return;
  shelf((c) => spiritLevel(c, t, slide));
  fistOver(ctx, x, y, h, him);
}
/** His fist lies over what he holds, and only the fist: his arm stays behind it */
const fistOver = (ctx, x, y, h, him) => onItsPage(ctx, (c) => scaled(c, x, y, h / 1000, (q) => {
  for (const { kind, paint } of partsOf(skeleton(him), { ...him, chest: null, only: ['right'] })) if (kind === 'hand') paint(q);
}));

// ═════════════════════════ 5.48 · on your birthday ═════════════════════════
const FAR_ROOM = [1727, 335, 12]; // the one bright window out there: [middle x, y, half its width]
const PANES = [[1412, 200, 1614, 420], [1626, 200, 1828, 420], [1412, 430, 1614, 628], [1626, 430, 1828, 628]];
const PARTY = { x: 850, y: 1010, h: 1090 };
/** The spot at the share u of the length of a line */
const alongLine = (line, u) => {
  const far = memo(`s5b length ${line.length} ${line[0]} ${line.at(-1)}`, () => line.reduce((sum, p, i) => [...sum, i ? sum[i - 1] + Math.hypot(p[0] - line[i - 1][0], p[1] - line[i - 1][1]) : 0], []));
  const go = u * far.at(-1);
  const i = Math.max(1, far.findIndex((d) => d >= go));
  const v = clamp((go - far[i - 1]) / (far[i] - far[i - 1] || 1));
  return [mix(line[i - 1][0], line[i][0], v), mix(line[i - 1][1], line[i][1], v)];
};
/** Where the string of pennants hangs, u 0..1 from left to right: over his shoulders like a scarf. moved = how far his left and his right shoulder are from where it was hung, [[x, y], [x, y]] */
function stringAt(u, sway, [left, right]) {
  const line = memo('s5b party string', () => spline([[-40, 168], [330, 322], [640, 389], [850, 435], [1060, 377], [1230, 256], [1370, 128], [1960, -60]], 16));
  const [x, y] = alongLine(line, u);
  const [a, b] = [s2(lin(200, 640, x)) * lin(1060, 640, x), lin(640, 1060, x) * s2(lin(1400, 1060, x))];
  return [x + a * left[0] + b * right[0], y + a * left[1] + b * right[1] + sway * Math.sin(9 * u)];
}
/** Bits of coloured paper sail down, few and slow */
function paperBits(ctx, t) {
  const chance = prng(77);
  for (let i = 0; i < 20; i++) {
    const [x, start, fall, spin, w] = [1370 * chance(), 780 * chance(), 52 + 40 * chance(), 1.6 + 2.2 * chance(), 12 + 8 * chance()];
    const y = 104 + ((start + fall * t) % 780);
    faded(ctx, Math.min(lin(104, 160, y), lin(884, 830, y)), (c) => placed(c, [x + 26 * Math.sin(0.9 * t + i), y], 1, [0, 0], (q) => form(q, rect(-w / 2, -0.8 * w * Math.abs(Math.cos(spin * t + i)) - 1, w / 2, 1), ['#fff3da', '#5d80e6', '#e58c5c', '#3fa3a8', '#a868b8'][i % 5]), 0.7 * Math.sin(1.1 * t + 2 * i)));
  }
}
const TOWN = { x: 854, y: 120, w: 1066, h: 680 }; // painted far beyond the window, for the way out there
/** The front of the hospital, seen from its bright window, in px of the painted town: its edges, the way from window to window, half a window */
const FRONT = { left: -139, right: 83, roof: -65, foot: 485, across: 43, down: 25, w: 12, h: 6 };
/** The night in the window. near = painted finer, for the way out there · hospital false = its place is empty */
const outThere = (near, hospital = true) => still(`night out there${near ? ', near' : ''}${hospital ? '' : ', no hospital'}`, (c) => {
  c.drawImage(plate(TOWN.w, TOWN.h, (x, y) => clamp(0.15 + 0.7 * (Math.max(0, y - 80) / 428) ** 1.6), [[0, '#101342'], [0.5, '#2f2f86'], [1, '#7a5cac']], { grain: 0.3, seed: 4 }), 0, 0);
  c.translate(-TOWN.x, -TOWN.y);
  const chance = prng(5);
  for (let i = 0; i < 70; i++) form(c, (z) => z.arc(TOWN.x + TOWN.w * chance(), TOWN.y + 280 * chance(), 0.8 + 1.3 * chance(), 0, 7), rgba('#ffffff', 0.7));
  for (let i = 0; i < 20; i++) { const [x, h] = [860 + 54 * i, 70 + 90 * chance()]; form(c, rect(x, 628 - h, x + 58, 820), '#1b1c5c', sh(x, 0, x + 60, 0, '#3f3f96', 0.6)); }
  if (!hospital) return;
  const { left, right, roof, foot, across, down, w, h } = FRONT;
  c.translate(FAR_ROOM[0], FAR_ROOM[1]);
  form(c, rect(left, roof, right, foot), HOSPITAL.wall, sh(left - 3, 0, 0, 0, HOSPITAL.light, 0.7));
  for (let r = -2; r < 18; r++) for (let k = -2; k < 2; k++) form(c, rect(across * k - w, down * r - h, across * k + w, down * r + h), HOSPITAL.window);
}, TOWN.w, TOWN.h, near ? 3 : 1);
const HOSPITAL = { wall: '#262a78', light: '#5a62b8', window: '#151848' };
const ROOF_SIGN = [-28, FRONT.roof]; // the middle of its foot, from the bright window
/** The lit H on the roof, so that you know what house that is. Origin = the middle of its foot, 1 = a px of the painted town */
function roofSign(c, fine = 1) {
  halo(c, 0, -34, 84, '#a9c8ff', 0.5, { grain: 0.3 * fine });
  for (const x of [-18, 14]) form(c, rect(x, -8, x + 4, 3), HOSPITAL.window);
  form(c, (q) => q.roundRect(-29, -65, 58, 58, 9), '#2f62d8', sh(-32, -70, 14, -22, '#7ea6ff', 0.8));
  for (const box of [[-18, -54, -8, -18], [8, -54, 18, -18], [-9, -41, 9, -31]]) form(c, rect(...box), '#ffffff');
}
const birthdayRoom = () => still('birthday room', (c) => {
  c.drawImage(plate(W, H, (x, y) => clamp(0.92 - Math.hypot((x - 760) / 1250, (y - 330) / 900)), [[0, '#221d62'], [0.4, '#54409a'], [0.72, '#b06f9c'], [1, '#ffc98c']], { grain: 0.34, seed: 48 }), 0, 0);
  form(c, rect(0, 0, W, 92), '#2a2468', sh(0, 100, 0, 40, '#c98a9c', 0.7)); // the ceiling, too low for him
  form(c, rect(0, 86, W, 98), '#ffd3a0');
  form(c, rect(0, 900, W, H), '#4a3786', sh(0, 896, 0, 1000, '#c98a94', 0.8), sh(1920, 0, 1200, 0, '#221d62', 0.6));
  form(c, rect(0, 884, W, 902), '#8a62ac');
  form(c, rect(1390, 178, 1850, 650), '#e9b98e', sh(1380, 0, 1500, 0, '#fff0c8', 0.8));
  for (const [x0, y0, x1, y1] of [[1614, 200, 1626, 628], [1412, 420, 1828, 430]]) form(c, rect(x0, y0, x1, y1), '#d9a585', sh(x0, y0, x0 + 12, y0 + 10, '#fff0c8', 0.7));
  form(c, rect(1370, 650, 1870, 676), '#ffd3a0');
  for (const [x0, y0, x1, y1] of PANES) c.clearRect(x0, y0, x1 - x0, y1 - y0);
});
/** The camera on its way to the bright window, near 0..1: how much larger things are out there, and where that window is in the picture */
const toFarRoom = (near) => {
  const [from, to] = [FAR_ROOM, NAME_SIGN];
  const zoom = (to[2] / from[2]) ** near;
  const go = (zoom - 1) / (to[2] / from[2] - 1);
  return { zoom, past: zoom ** 2, at: [mix(from[0], to[0], go), mix(from[1], to[1], go)] }; // past = how fast the room goes by, faster than what is out there
};
const FLAGS = ['#efe5d6', '#3f63c9', '#d9825a', '#2f8f9c', '#e08fb4'];
const STOOPED = { ...STAND.stoop, soft: 1, eyes: 1, crouch: 0.5, turn: -0.42, nod: 0.5, tilt: -0.06, l: 1, r: 0.3, light: '#ffe2b4', shade: 0.65, ground: 0.8 };
/** He dances as far as the ceiling lets him: from one leg to the other and back in one beat, his head comes a moment later */
const dancing = (t, beat) => { const go = 2 * Math.PI * beat; return { ...STOOPED, t, sway: 26 * Math.sin(go), lean: 0.05 * Math.sin(go), tilt: STOOPED.tilt + 0.3 * Math.sin(go - 0.6), crouch: STOOPED.crouch + 0.04 * Math.cos(2 * go) }; };
/** What he wears moves with him: [left shoulder, right shoulder] in px, roll of his head in radians */
const wearing = (him) => { const { shoulders: { left, right }, eyes: [a, b] } = giantAt(PARTY.x, PARTY.y, PARTY.h, him); return { shoulders: [left, right], roll: Math.atan2(b[1] - a[1], b[0] - a[0]) }; };
/** Where he is on the way from the shelf to the party, come 0..1 */
const underTheCeiling = (come) => { const go = s2(lin(0, 0.86, come)); return Object.fromEntries(['x', 'y', 'h'].map((key) => [key, mix(AT_SHELF[key], PARTY[key], go)])); };
/**
 * 5.48. blow 0..1 = your paper horn unrolls · beat = he dances, 1 = there and back · near 0..1 = the camera goes along his thread, out of the window and up to the hospital
 * up 0..1 = there we look up its front from the foot, and it is the board of 5.49
 * come 0..1 = the crooked shelf of 5.47 is the crooked garland: 0 = he still stands there with the spirit level, was = what thatShelf had there: { falls, slide, no }
 */
export function yourBirthday(ctx, t, { blow = 0, beat = 0, hat = 0, near = 0, up = 0, come = 1, was = {} }) {
  if (come < 1) shelfWall(ctx);
  asOne(ctx, come < 1 ? s2(lin(0.08, 0.6, come)) : 1, (c) => theRoom(c, t, near, underTheCeiling(come), up));
  const { at: [ax, ay], past } = toFarRoom(near);
  if (ax + (1300 - FAR_ROOM[0]) * past > 0) placed(ctx, [ax, ay], past, FAR_ROOM, (c) => theParty(c, t, { blow, beat, hat, come, was }));
}
/** What is behind him: the window, his thread out to the bright room, small lamps */
function theRoom(ctx, t, near, him, up) {
  const { zoom, past, at: [ax, ay] } = toFarRoom(near);
  const [fx, fy, half] = FAR_ROOM;
  const tips = s2(lin(0.2, 1, up)); // the front tips back
  const seen = (x, y) => [ax + (x - fx) * past, ay + (y - fy) * past];
  placed(ctx, [ax, ay], zoom, FAR_ROOM, (c) => { c.drawImage(outThere(near > 0, tips <= 0), TOWN.x, TOWN.y, TOWN.w, TOWN.h); form(c, rect(fx - half, fy - 6, fx + half, fy + 6), '#fff0b8'); if (up <= 0) placed(c, [fx + ROOF_SIGN[0], fy + ROOF_SIGN[1]], 1, [0, 0], (q) => roofSign(q, 1 / zoom)); });
  const onBoard = (draw) => placed(ctx, [ax, ay], zoom / TO_BOARD, NAME_SIGN, draw);
  if (up > 0) {
    faded(ctx, tips, (c) => c.drawImage(bellSky(), -BOARD.left, -BOARD.top));
    onBoard((c) => { // the roof goes away over our heads, and its sign with it
      faded(c, lin(0, 0.2, up), (q) => bellBoard(q, tips));
      if (tips < 0.6) faded(c, 1 - tips / 0.6, (q) => placed(q, [NAME_SIGN[0] + ROOF_SIGN[0] * TO_BOARD * (1 - tips), frontAt(tips).roof], TO_BOARD * (1 - 0.8 * tips), [0, 0], (z) => roofSign(z, 0)));
    });
  }
  const [left, top] = seen(PANES[1][0], PANES[1][1]);
  const [right, foot] = seen(PANES[1][2], PANES[1][3]);
  const inside = left > 0 || top > 0 || right < W || foot < H;
  const room = (c) => placed(c, [ax, ay], past, FAR_ROOM, (q) => {
    q.drawImage(birthdayRoom(), 0, 0);
    for (let i = 0; i < 9; i++) { const [x, y] = [70 + 150 * i, 128 + 26 * Math.sin((i * Math.PI) / 2) ** 2]; halo(q, x, y + 10, 76, '#ffd58a', 0.5 + 0.12 * Math.sin(2 * t + 1.7 * i), { grain: 0.3 }); form(q, (z) => z.arc(x, y + 10, 13, 0, 7), '#fff0c4', orb(x, y + 8, 13, '#ffffff', 0.8)); form(q, rect(x - 1, 92, x + 1, y), '#5a4696'); }
  });
  const dusk = 0.75 * s2(lin(0.1, 0.5, near)); // its light stays behind us, or the bright bars would flash past the night
  if (inside && dusk > 0) onItsPage(ctx, (c) => { room(c); c.globalCompositeOperation = 'source-atop'; veil(c, '#1b1a5c', dusk); });
  else if (inside) room(ctx);
  const glow = (86 + 5 * Math.sin(2.2 * t)) * zoom ** 0.7;
  if (up > 0) onBoard((c) => namedSign(c, { up: tips, glow: mix((glow * TO_BOARD) / zoom, 300, tips) }));
  else halo(ctx, ax, ay, glow, '#ffcf70', 0.9, { grain: 0.3 });
  const back = seen(him.x + 0.16 * him.h, him.y - 0.55 * him.h);
  const far = Math.min(1, 2600 / Math.hypot(back[0] - ax, back[1] - ay));
  const ends = [[mix(ax, back[0], far), mix(ay, back[1], far)], [ax - 0.7 * half * zoom, ay]];
  const sway = 6 * Math.sin(1.1 * t);
  const look = { slack: 0.16, glow: 0.9, width: 5 * zoom };
  if (up > 0) thread(ctx, ends[1], ends[0], { ...look, sway: -sway, grown: 1 - s2(lin(0.05, 0.55, up)) }); // it goes into the bright window
  else thread(ctx, ...ends, { ...look, sway, pulse: (0.45 * t) % 1 });
}
/**
 * A book on its way to a pennant, solid all the time: it tips over the string head first, its cover opens on the coloured page, and its two lower corners fold behind it.
 * tip 0..1 = the way · w = its width now · long = the height of the pennant · sag = how far the string bends under the middle of it
 */
function bookToPennant(ctx, at, turn, { book: [, , tall, cover], flag, tip, w, long, sag }) {
  const over = Math.PI * s2(lin(0, 0.62, tip));
  const opens = s2(lin(0.3, 0.72, tip));
  const folds = s2(lin(0.5, 1, tip));
  const high = mix(tall, long, folds);
  const [cos, sin] = [Math.cos(over), Math.sin(over)];
  /** x across from its left edge, v from the string to its free end */
  const spot = (x, v) => [w / 2 + (x - w / 2) * cos + v * sin, (x - w / 2) * sin - v * cos];
  const half = (w / 2) * (1 - folds);
  const middle = spot(w / 2, 0).map((v, i) => v + sag[i] * folds);
  const line = [spot(0, 0), middle, spot(w, 0), spot(w / 2 + half, high), spot(w / 2 - half, high)];
  const xs = line.map((p) => p[0]);
  const [x0, x1] = [Math.min(...xs), Math.max(...xs)];
  placed(ctx, at, 1, [0, 0], (c) => form(c, line, flag, sh(x0 - 10, 0, x0 + (x1 - x0) * 0.8, 0, mixHex(flag, '#fff6dc', 0.7), 0.7), (q) => {
    if (folds > 0 && folds < 1) for (const side of [-1, 1]) { // the corner that is turning away from the light
      const edge = (x) => w / 2 + side * x;
      form(q, [spot(edge(w / 2), 0), spot(edge(half), high), spot(edge(half * 0.35), high)], mixHex(flag, '#2a1f63', 0.42));
    }
    const page = w * (1 - opens);
    if (page < 1) return;
    form(q, [spot(w, 0), spot(w - page, 0), spot(w - page, high), spot(w, high)], cover, sh(x0 - 6, 0, x0 + w * 0.6, 0, mixHex(cover, '#fff0cc', 0.6), 0.75 * (1 - Math.sin(over) * 0.5)), sh(...spot(w / 2, -6), ...spot(w / 2, high * 0.5), '#1f1a5c', 0.5 * (1 - opens)));
    form(q, [spot(w, high - 26), spot(w - page, high - 26), spot(w - page, high - 34), spot(w, high - 34)], rgba('#fff3da', 0.7));
  }), turn);
}
/** The board sags and is the string, its books tip over it and hang down as pennants */
function garland(ctx, t, { blow, come, moved, falls = 1 }) {
  const sway = 6 * Math.sin(1.3 * t);
  const [cos, sin] = [Math.cos(SHELF_TILT), Math.sin(SHELF_TILT)];
  const onBoard = (along, up = 0) => [SHELF.x0 + along * cos + up * sin, SHELF.y0 + along * sin - up * cos];
  const line = Array.from({ length: 49 }, (_, i) => { const share = bk(lin(0.04 + 0.1 * Math.abs(i - 24) / 24, 0.92, come), 0.7); const [a, b] = [onBoard((i / 48) * SHELF_LONG, -18), stringAt(i / 48, sway, moved)]; return [mix(a[0], b[0], share), mix(a[1], b[1], share)]; });
  const thin = s2(lin(0.02, 0.5, come));
  ctx.strokeStyle = mixHex('#a9724e', '#fff3da', thin); ctx.lineWidth = mix(36, 4, thin); ctx.beginPath(); line.forEach((p) => ctx.lineTo(...p)); ctx.stroke();
  for (let n = 0; n < 15; n++) {
    const [a, b] = [line[3 * n + 1], line[3 * n + 3]];
    const pennant = { turn: Math.atan2(b[1] - a[1], b[0] - a[0]), w: Math.hypot(b[0] - a[0], b[1] - a[1]) };
    const between = [line[3 * n + 2][0] - a[0], line[3 * n + 2][1] - a[1]]; // its edge follows the string where that bends
    const [mx, my] = [between[0] * Math.cos(pennant.turn) + between[1] * Math.sin(pennant.turn), between[1] * Math.cos(pennant.turn) - between[0] * Math.sin(pennant.turn)];
    const book = come < 1 && BOOKS[n - 1];
    const tip = book ? s2(lin(0.08 + 0.05 * n, 0.55 + 0.05 * n, come)) : 1;
    const w = book ? mix(book[1], pennant.w, tip) : pennant.w;
    const high = book ? mix(-book[2], 0.98 * w, tip) : 0.98 * w * bk(lin(0.4 + 0.02 * n, 0.72 + 0.02 * n, come), 1.2);
    const lean = book ? bookLeans(t, falls, n - 1) : 0;
    const at = book ? onBoard(book[0] + 6 * (n - 1) + 10 * falls).map((v, i) => mix(v, a[i], tip)) : a;
    if (Math.abs(high) < 2) continue;
    if (book && tip < 1) { bookToPennant(ctx, at, mix(SHELF_TILT + lean, pennant.turn, tip), { book, flag: FLAGS[n % 5], tip, w, long: 0.98 * pennant.w, sag: [mx - pennant.w / 2, my] }); continue; }
    const colour = FLAGS[n % 5];
    const blown = (0.06 * Math.sin(2 * t + 3 * n + 1) + 0.3 * blow * Math.exp(-(((at[0] - 560) / 260) ** 2))) * tip;
    placed(ctx, at, 1, [0, 0], (c) => form(c, [[0, 0], [mix(w / 2, mx, tip), my * tip], [w, 0], [mix(w, w / 2, tip) + 70 * blown, high], [mix(0, w / 2, tip) + 70 * blown, high]], colour, sh(-10, 0, w * 0.8, 0, mixHex(colour, '#fff6dc', 0.7), 0.7)), mix(SHELF_TILT + lean, pennant.turn, tip));
  }
}
/** He, too tall for your room, with a hat and pennants; and you */
function theParty(ctx, t, { blow, beat, hat, come, was }) {
  const { x, y, h } = underTheCeiling(come);
  const there = s2(lin(0.02, 0.9, come));
  const dance = dancing(t, beat);
  const door = lin(0, 0.4, come); // the little door shuts, and is only a chest again
  const him = come < 1 ? { ...mixPose(measuring(t, was.no), dance, there), chest: door < 1 ? { ...inHisChest(father('lean', t, { yaw: 14 + 16 * was.no })), open: 1 - s2(lin(0, 0.7, door)), light: 1 - door, seam: 1 - lin(0.6, 1, door) } : null } : dance;
  const { head } = giantAt(x, y, h, { ...him, chest: null });
  const [rest, now] = [memo('s5b party at rest', () => wearing(STOOPED)), wearing(dance)];
  const moved = now.shoulders.map((shoulder, i) => shoulder.map((value, j) => there * (value - rest.shoulders[i][j])));
  const roll = now.roll - rest.roll;
  if (come < 1) asOne(ctx, 1 - lin(0.08, 0.18, come), (c) => crookedShelf(c, t, was.falls, { off: [0, 3000, 0] }));
  onItsPage(ctx, (q) => giant(q, x, y, h, him));
  const down = lin(0, 0.46, come);
  if (down < 1) { // he lets go of the spirit level, and the pot slides off the end
    placed(ctx, [SHELF.x0 + 24, SHELF.y0 + 76 + 1500 * down * down], 1, [SHELF.x0 + 24, SHELF.y0 + 76], (c) => spiritLevel(c, t, was.slide), 0.5 * down ** 1.4);
    if (down < 0.3) fistOver(ctx, x, y, h, him);
    crookedShelf(ctx, t, was.falls, { board: false, off: [420 * down, 1500 * down * down, 1.5 * down] });
  }
  const [hx, hy] = [-0.16 * head.r, -0.98 * head.r];
  const drop = 520 * (1 - bk(lin(0.62, 1, come), 0.8));
  placed(ctx, [head.x + hx * Math.cos(roll) - hy * Math.sin(roll), head.y + hx * Math.sin(roll) + hy * Math.cos(roll) - drop], 1, [0, 0], (c) => { // far too small
    form(c, [[-34, 8], [34, 8], [2, -92]], '#d9825a', sh(-40, 0, 6, 0, '#ffd9b0', 0.8), sh(40, 0, 10, 0, '#7a3c50', 0.6));
    for (const [a, b] of [[-20, 10], [-46, 22]]) form(c, [[-34 + (a + 46) * 0.25 + 4, b - 24], [30 - (a + 46) * 0.3, b - 38], [27 - (a + 46) * 0.3, b - 50], [-30 + (a + 46) * 0.25 + 4, b - 36]], '#fff3da');
    form(c, (q) => q.arc(2, -96, 11, 0, 7), '#fff3da', orb(-1, -99, 11, '#ffffff', 0.9));
  }, -0.2 + roll + 0.05 * Math.sin(2.3 * t) + 0.1 * hat);
  const string = (c) => garland(c, t, { blow, come, moved, falls: was.falls });
  if (come < 0.1) asOne(ctx, lin(0, 0.1, come), string); // for a moment it is still the shelf behind his hand
  else string(ctx);
  faded(ctx, lin(0.6, 1, come), (c) => paperBits(c, t));
  youBlow(ctx, t, blow, lin(0.3, 1, come));
}
/** You come in from the left, and the paper horn rolls out */
function youBlow(ctx, t, blow, come) {
  const go = 1 - (1 - come) ** 2;
  const you = { x: 330 - 560 * (1 - go), y: 1030, h: 470 };
  personS(ctx, you.x, you.y, you.h, { t, ...WHO.you, arms: 'down', ph: 1.5 * go, amp: 0.8 * (1 - lin(0.6, 1, come)), nod: -0.25, l: 0.3, r: 1, shade: 0.55 });
  const [mx, my] = [you.x + 0.075 * you.h, you.y - 0.862 * you.h];
  const long = mix(34, 205, blow);
  placed(ctx, [mx, my], 1, [0, 0], (c) => {
    form(c, [[-6, -5], [26, -8], [26, 8], [-6, 5]], P.g3);
    form(c, rect(24, -10, 24 + long, 10), '#efe5d6', sh(0, -12, 0, 4, '#ffffff', 0.8));
    for (let d = 10; d < long - 8; d += 26) form(c, [[24 + d, -10], [36 + d, -10], [30 + d, 10], [18 + d, 10]], '#d9825a');
    const r = mix(26, 11, blow); // the rest is still rolled up
    form(c, (q) => q.arc(24 + long, 10 - r, r, 0, 7), '#e0cfe0', sh(24 + long - r, 0, 24 + long + r, 0, '#ffffff', 0.7));
    c.strokeStyle = '#a4574c'; c.lineWidth = 2.4; c.beginPath(); for (let a = 0; a < 11; a += 0.4) c.lineTo(24 + long + r * (1 - a / 11) * Math.cos(a), 10 - r + r * (1 - a / 11) * Math.sin(a)); c.stroke();
  }, -0.34 + 0.02 * Math.sin(30 * t) * blow);
}

// ═════════════════════════ 5.49 · mostly strangers ═════════════════════════
/** Bell r, c of the board of a tower, seen from its foot: { x, y, k } */
const bellSpot = (r, c) => { const k = 1 / (1 + 0.36 * r); return { x: 960 + (c - 1.5) * 440 * k, y: 1010 - 760 * (1 - k) * 1.55, k }; };
const NAMED = [2, 2];
const signSpot = (r, c) => { const { x, y, k } = bellSpot(r, c); return [x + 66 * k, y, 122 * k]; };
/** The one sign with a name, and the empty one that becomes the product sign: [middle x, y, half its width] */
const NAME_SIGN = signSpot(...NAMED);
const EMPTY_SIGN = signSpot(1, 1);
const PUSHED = [[1, 0], [1, 3], [2, 1], [2, 3]]; // left, right, left, right, so that every hand is seen whole
const BOARD = { left: 700, top: 130, w: W + 800, h: H + 460 }; // it is painted beyond the frame, for the way in
const TO_BOARD = NAME_SIGN[2] / FAR_ROOM[2]; // px of 5.49 for one px of the painted town, when the camera has arrived there
/** The outline of the front while it tips back, up 0..1: its edges turn at the height of the bright window, the axis is x 960 all the time. → { roof, foot } = height in the picture, wide(y) = half its width there */
function frontAt(up) {
  const edge = (k) => [1130 * k, 1010 - 760 * (1 - k) * 1.55 + 130 * k];
  const [[x0, y0], [x1, y1]] = [edge(0.03), edge(1.25)];
  const lean = (x1 - x0) / (y1 - y0);
  const window = NAME_SIGN[1];
  const half = mix(((FRONT.right - FRONT.left) / 2) * TO_BOARD, x0 + (window - y0) * lean, up);
  return { roof: mix(window + FRONT.roof * TO_BOARD, y0, up), foot: mix(2400, y1, up), wide: (y) => half + (y - window) * lean * up };
}
/**
 * Sign r, c on the way: { x, y, half, k } = its middle, half its width, its scale. up 0 = a window, one floor below the other
 * What is above the roof grows out of the wall there, what is below the first floor goes past under us
 */
function signOnTheWay(r, c, up) {
  const floor = Math.max(r, -2);
  const { k } = bellSpot(floor, c);
  const [x, y, half] = signSpot(floor, c);
  if (up === 1) return { x, y, half, k };
  if (r > 4) {
    const [now, then, below] = [frontAt(up), frontAt(1), signOnTheWay(4, c, up).y];
    const high = mix(now.roof, below, (y - then.roof) / (signSpot(4, c)[1] - then.roof));
    const grown = s2(lin(0.2, 1, up));
    return { x: 960 + ((x - 960) * now.wide(high)) / then.wide(y), y: high, half: half * grown, k: k * grown };
  }
  const [low, large] = [mix(NAME_SIGN[1] + FRONT.down * (NAMED[0] - r) * TO_BOARD, y + 2700 * (floor - r), up), mix((FRONT.h * TO_BOARD) / 58, k, up)];
  const middle = (FRONT.left + FRONT.right) / 2;
  const share = mix((FRONT.across * (c - NAMED[1]) - middle) / (FRONT.right - middle), (x - 960) / (1130 * k), up); // of half the front, so that no window leaves the wall
  return { x: 960 + share * frontAt(up).wide(low + 130 * large * up), y: low, half: mix(FRONT.w * TO_BOARD, half, up), k: large };
}
/** Bells and empty signs up to the sky. up 0..1 = the front of the hospital tips back until we stand at its foot; the light goes from the bright window into all the others */
function bellBoard(ctx, up = 1) {
  const { roof, foot, wide } = frontAt(up);
  const warm = s2(lin(0, 0.8, up));
  const wall = mixHex(HOSPITAL.wall, '#8f6a52', warm);
  const lit = sh(mix(960 - wide(roof) - 18, 0, up), 0, mix(NAME_SIGN[0], W, up), 0, mixHex(HOSPITAL.light, '#e8bf86', warm), mix(0.7, 0.85, up));
  if (up < 1) { // the small house on the roof sinks behind its edge
    const [x, size] = [mix(NAME_SIGN[0], 960, up), TO_BOARD * (1 - up)];
    form(ctx, rect(x - 60 * size, roof - 16 * size, x + 4 * size, roof + 2), wall, lit);
  }
  form(ctx, [[960 - wide(foot), foot], [960 - wide(roof), roof], [960 + wide(roof), roof], [960 + wide(foot), foot]], wall, lit, sh(0, -300, 0, 640, '#3a2c78', 0.8 * warm));
  if (up > 0 && up < 1) halo(ctx, NAME_SIGN[0], NAME_SIGN[1], 300 + 900 * up, '#ffb867', 0.55 * Math.sin(Math.PI * up), { grain: 0.4 });
  for (let r = 13; r >= (up < 1 ? -9 : 0); r--) for (let c = 0; c < 4; c++) {
    const { x, y, half, k } = signOnTheWay(r, c, up);
    if (k < 0.02) continue;
    const late = 0.07 * Math.min(5, Math.hypot(r - NAMED[0], c - NAMED[1]));
    const on = s2(lin(0.05 + late, 0.5 + late, up));
    form(ctx, (q) => q.roundRect(x - half, y - 58 * k, 2 * half, 116 * k, 10 * k), mixHex(HOSPITAL.window, '#4b3568', on), sh(0, y + 60 * k, 0, y - 60 * k, '#ffd9a0', 0.5 * on));
    if (on <= 0) continue;
    form(ctx, (q) => q.roundRect(x - half + 7 * k, y - 50 * k, 2 * half - 14 * k, 100 * k, 6 * k), mixHex(HOSPITAL.window, '#d9cbd6', on), sh(x - half, 0, x + half, 0, '#fff6e4', 0.7 * on), sh(0, y + 60 * k, 0, y - 10 * k, '#8f7cb0', 0.6 * on));
    const grown = bk(lin(0.25 + late, 0.6 + late, up), 1.2);
    if (grown > 0) home.bell(ctx, x - 188 * k, y, 56 * k * grown, { shadow: '#2a1a4c' });
  }
}
const bellSky = () => still('sky over the bells', (c) => c.drawImage(plate(BOARD.w, BOARD.h, (x, y) => clamp(0.12 + 0.85 * (Math.max(0, y - BOARD.top) / H) ** 1.2), [[0, '#1a1a5c'], [0.4, '#4a3c98'], [0.75, '#a06fae'], [1, '#f0ab90']], { grain: 0.34, seed: 88 }), 0, 0), BOARD.w, BOARD.h);
/** The one sign with a name, lit. up 0..1 = it was the bright window */
function namedSign(ctx, { lit = 1, up = 1, glow = 300 } = {}) {
  const [x, y, half] = NAME_SIGN;
  const { k } = bellSpot(...NAMED);
  const [in7, high] = [7 * k * up, mix(FRONT.h * TO_BOARD, 50 * k, up)];
  halo(ctx, x, y, glow, '#ffcf70', mix(0.9, 0.85, up) * lit, { grain: 0.3 });
  form(ctx, (q) => q.roundRect(x - half + in7, y - high, 2 * (half - in7), 2 * high, 6 * k * up), mixHex(mixHex('#fff0b8', '#d9cbd6', up), '#ffe9ae', lit * up), orb(x, y, half, '#fffdf0', lit * up));
  type(ctx, 'SAM', x, y + 25 * k, { size: 72 * k, font: 'sans', weight: 700, align: 'center', color: '#3a1f5c', a: lit * s2(lin(0.45, 0.9, up)) });
}
/** 5.48 → 5.49: along his thread to the hospital. There its front tips back, its windows light up and are signs, and each gets a bell. party(near, up) = yourBirthday() */
export function windowsAreBells(ctx, u, before, after, party) {
  if (u <= 0 || u >= 1) return (u <= 0 ? before : after)(ctx);
  const near = s2(u);
  party(near, lin(0.42, 0.95, u));
  const { zoom, at } = toFarRoom(near);
  asOne(ctx, lin(0.94, 1, u), (c) => placed(c, at, zoom / TO_BOARD, NAME_SIGN, after));
}
/** press(i) 0..1 = the finger of stranger i on its bell · lit 0..1 = the sign with the name */
export function strangersRing(ctx, t, { press, since, lit = 1 }) {
  const { left, top, w, h } = BOARD;
  ctx.drawImage(still('tower of bells', (c) => { c.drawImage(bellSky(), 0, 0, w, h); c.translate(left, top); bellBoard(c); }, w, h), -left, -top);
  namedSign(ctx, { lit });
  PUSHED.forEach(([r, c], i) => {
    const spot = bellSpot(r, c);
    const [x, y] = [spot.x - 122 * spot.k, spot.y];
    const gone = since(i);
    if (gone > 0) home.bell(ctx, x, y, 56 * spot.k, { press: 1 - s2(lin(0.3, 0.6, gone)), glow: Math.exp(-1.4 * gone) * (1 - lin(1.6, 2.6, gone)), shadow: '#2a1a4c' }); // it springs back, its glow goes out slowly
    if (gone > 0 && gone < 0.9) home.lightRing(ctx, x, y, (60 + 330 * gone) * spot.k, { width: 60 * spot.k, alpha: lin(0, 0.1, gone) * (1 - gone / 0.9) });
  });
  PUSHED.forEach(([r, c], i) => {
    const push = press(i);
    if (push <= 0) return;
    const spot = bellSpot(r, c);
    const [x, y] = [spot.x - 122 * spot.k, spot.y];
    const size = 330 * spot.k;
    const side = c < 2 ? -1 : 1;
    const o = { look: STRANGER, side: side < 0 ? 'left' : 'right', pose: mixHand(HAND.point, HAND.press, 0.3), yaw: 180, roll: side < 0 ? 24 : -24, pitch: 18, elbow: [x + side * 420, H + 420], l: 0.5, r: 0.5, top: 0.6, shade: 0.8, t: t + i };
    const out = 1 - s2(push);
    const [hx, hy] = aim([x + side * 160 * out, y + 640 * out + 6], 'index', size, o);
    hand(ctx, hx, hy, size, o);
  });
}

// ═════════════════════════ 5.50, 5.51 · what was under the sign ═════════════════════════
const BARE = { x: 960, y: 540, h: 3050 };
/** What one sees through the crack: it gets bright in there with the light, not at once */
const roomInHim = (light) => (c, { w, h }) => {
  const tone = (colour) => mixHex('#0b1030', colour, light);
  form(c, rect(-w / 2, -h, w / 2, 0), tone('#ffe9ae'), sh(0, 0, 0, -0.7 * h, '#fff8de', 0.9 * light));
  form(c, [[-w / 2, -h], [w / 2, -h], [w / 2, -0.62 * h], [-w / 2, -0.84 * h]], tone('#ffd98a'));
  form(c, rect(-w / 2, -0.06 * h, w / 2, 0), tone('#f2c062'));
};
const bareHim = (t, open = 0, light = 0) => ({ t, l: 0.4, r: 1, shade: 0.6, light: '#ffe2b0', only: ['torso', 'head', 'left', 'right'], chest: { seam: 1, open, light, inside: roomInHim(light) } });
const ON_CHEST = () => memo('s5b sign on chest', () => { const at = giantAt(0, 0, BARE.h, { ...bareHim(0, 0, 0), only: undefined }).chest; return [BARE.x - at.x, BARE.y - at.y]; });
const PRODUCT = [BARE.x, BARE.y, 480];
/** His little door as it stands open a crack: [middle x, y, half its width] */
const DOOR_BARE = [BARE.x, BARE.y, 147];
const warmRoom = (ctx) => ctx.drawImage(still('warm room', (c) => c.drawImage(plate(W, H, (x, y) => clamp(0.98 - Math.hypot((x - 1800) / 1700, (y - 260) / 1200)), [[0, '#1f1c62'], [0.4, '#4a3c98'], [0.72, '#a8709c'], [1, '#ffcb90']], { grain: 0.34, seed: 95 }), 0, 0)), 0, 0);
/** 5.49 → 5.50: in on the one empty sign, the board stays behind, and it is he who wears it: he grows with the sign, so it never lies over his face. grip 0..1 as for underTheSign() */
export function wearsIt(ctx, u, before, after, t, grip) {
  if (u <= 0 || u >= 1) return (u <= 0 ? before : after)(ctx);
  const ease = s2(lin(0, 0.74, u));
  const size = EMPTY_SIGN[2] * (PRODUCT[2] / EMPTY_SIGN[2]) ** ease;
  const go = (size - EMPTY_SIGN[2]) / (PRODUCT[2] - EMPTY_SIGN[2]);
  const at = [mix(EMPTY_SIGN[0], PRODUCT[0], go), mix(EMPTY_SIGN[1], PRODUCT[1], go)];
  placed(ctx, at, size / EMPTY_SIGN[2], EMPTY_SIGN, before);
  const [x, y] = ON_CHEST();
  asOne(ctx, s2(lin(0.2, 0.56, u)), warmRoom);
  const out = s2(lin(0.1, 0.5, u)); // he grows out from behind the sign, solid all the way: faded in he would be a ghost in front of the bells
  const his = (size / PRODUCT[2]) * mix(0.1, 1, out);
  if (out > 0) placed(ctx, at, his, PRODUCT, (e) => onItsPage(e, (q) => giant(q, x, y, BARE.h, { ...bareHim(t), ...(his < 0.8 ? { only: undefined } : {}), chest: null }))); // the little door is still a secret
  const written = s2(lin(0.5, 0.95, u));
  const [w, h] = [mix(230 / 122, 2, s2(lin(0, 0.5, u))) * size, mix(100 / 122, 1.24, s2(lin(0.1, 0.6, u))) * size]; // at first it is the plate in its frame
  faded(ctx, lin(0, 0.15, u), (c) => placed(c, at, 1, [0, 0], () => form(c, (q) => q.roundRect(-w / 2, -h / 2, w, h, 0.02 * w), mixHex('#d9cbd6', '#fff3da', s2(lin(0.1, 0.6, u))), sh(-w / 2, -h / 2, 0, 0, '#ffffff', 0.7), sh(w / 2, h / 2, w / 8, 0, '#a99ac8', 0.6))));
  asOne(ctx, written, (c) => productSign(c, ...at, w, { peel: 0.02 }));
  yourGrip(ctx, t, { grip });
}
/** peel 0..1 = two fingers lift the corner · off 0..1 = the sign comes off · open 0..1 the door that was under it all the time, light 0..1 */
export function underTheSign(ctx, t, { grip = 1, peel = 0, off = 0, open = 0, light = 0 }) {
  warmRoom(ctx);
  const [x, y] = ON_CHEST();
  onItsPage(ctx, (q) => giant(q, x, y, BARE.h, bareHim(t, open, light)));
  if (open > 0) { // a slit of light falls over his chest
    const [slit, wide] = [BARE.x - 140, 300 * s2(open / 0.34)];
    faded(ctx, lin(0, 0.1, open), (c) => form(c, [[slit, BARE.y - 262], [slit, BARE.y + 262], [slit - 1.5 * wide, H + 20], [slit - 2.2 * wide, H + 20], [slit - 1.3 * wide, BARE.y - 262 - 0.23 * wide]], null, sh(slit, BARE.y, slit - 1.08 * wide - 1, BARE.y + 60, '#ffe2a0', 0.75)));
    halo(ctx, slit, BARE.y + 40, 460, '#ffd685', 0.5 * light * lin(0, 0.2, open), { grain: 0.35 });
  }
  const w = 2 * PRODUCT[2];
  const go = s2(off);
  const shift = [1750 * go ** 1.35, 520 * go * go - 60 * Math.sin(Math.PI * Math.min(1, 1.3 * go))];
  const turn = 0.42 * go;
  if (off < 1) placed(ctx, [BARE.x + shift[0] - w / 2, BARE.y + shift[1]], 1 + 0.12 * Math.sin(Math.PI * go), [-w / 2, 0], (c) => {
    c.transform(1, 0, -0.16 * Math.sin(Math.PI * go), 1, 0, 0);
    if (go > 0) form(c, rect(-w / 2 + 60 * go, -0.31 * w + 80 * go, w / 2 + 60 * go, 0.31 * w + 80 * go), rgba('#1a1246', 0.35 * (1 - go)));
    productSign(c, 0, 0, w, { peel: Math.max(peel, 0.02) });
  }, turn);
  if (off < 1) yourGrip(ctx, t, { grip, peel, shift, turn });
}
/** Your hand comes to the lower right corner of the sign, grip 0..1, and goes with it */
function yourGrip(ctx, t, { grip, peel = 0, shift = [0, 0], turn = 0 }) {
  if (grip <= 0) return;
  const w = 2 * PRODUCT[2];
  const cut = 0.34 * peel * w;
  const corner = [w / 2 - 0.72 * cut, 0.31 * w - 0.62 * cut];
  const spin = [Math.cos(turn), Math.sin(turn)];
  const from = [BARE.x + shift[0] - w / 2, BARE.y + shift[1]];
  const at = [from[0] + (corner[0] + w / 2) * spin[0] - corner[1] * spin[1], from[1] + (corner[0] + w / 2) * spin[1] + corner[1] * spin[0]];
  const o = { look: WHO.you.look, side: 'right', pose: HAND.pinch, yaw: 150, roll: -48, elbow: [at[0] + 620, at[1] + 760], l: 0.3, r: 1, shade: 0.7, t };
  const [hx, hy] = aim([at[0] + 700 * (1 - s2(grip)), at[1] + 620 * (1 - s2(grip))], 'index', 400, o);
  hand(ctx, hx, hy, 400, o);
}

// ═════════════════════════ 5.52, 5.53 · who's in there · it's me ═════════════════════════
const NIGHT_HALL = (o) => home.hall({ view: 'hall', light: memo('s5b hall light', () => ['night', 'evening', 0.75]), ...o });
const AT_DOOR = { x: 868, y: 912, h: 290 };
/** Your front door from inside, shut: [middle x, y, half its width] */
const FRONT_DOOR = [912, 510, 206];
/** How he stands in the frame, and how he goes down on his knees so that his little door is as high as your eyes. Then the camera is close to it: zoom, at = where its middle lies in the picture, from = where it lies in the whole hall */
const COMES = { bow: 0.2, nod: 0.3 };
const KNEELS = { crouch: 1, bow: 0.15, nod: 0.5 };
const HIS = { x: 896.1, y: 916.4, h: 872 }; // in the whole hall
const CLOSE_BY = { zoom: 3.6, at: [850, 634], from: [896.1, 584.7] }; // so close that his eyes are gone at the top: here only she counts
/** near 0 = the whole hall, 1 = over your shoulder before his little door */
const atTheDoor = (near) => {
  const { zoom: most, at, from } = CLOSE_BY;
  const zoom = most ** near;
  const hold = Math.min(1, (zoom - 1) / (most - 1));
  const [x, y] = pointBetween(from, at, hold);
  return { zoom, at: [x + 480 * Math.max(0, near - 1), y], from }; // closer than that we make room for you on the left
};
/** The hall is painted for three spots on that way, or its boards would get coarse: [near, from which zoom on it is seen, when it is all there] */
const PAINTED = [[0, 0, 0], [0.4, 1.4, 1.49], [0.7, 2.04, 2.16], [1, 2.95, 3.12]];
const hallView = (near) => memo(`s5b hall, seen from ${near}`, () => { const { zoom, at, from } = atTheDoor(near); return { x: 0.35, h: 1.55, d: 14.8, f: 2200 * zoom, cx: at[0] + (960 - from[0]) * zoom, yh: at[1] + (654 - from[1]) * zoom }; });
/** The hall with its door as the camera sees it on the way in. through(c) draws in px of the whole hall */
function hallOnTheWay(ctx, t, near, options, through) {
  const { zoom, at, from } = atTheDoor(near);
  const last = PAINTED.findLastIndex(([, starts]) => zoom > starts);
  const seen = (c, [spot]) => {
    const there = atTheDoor(spot);
    placed(c, at, zoom / there.zoom, there.at, (q) => NIGHT_HALL({ ...options, ...(spot ? { view: hallView(spot) } : {}) }).back(q, t, (z) => placed(z, there.at, there.zoom, from, through)));
  };
  const come = last ? lin(PAINTED[last][1], PAINTED[last][2], zoom) : 1;
  if (come < 1) seen(ctx, PAINTED[last - 1]);
  if (come < 1) asOne(ctx, come, (c) => seen(c, PAINTED[last])); else seen(ctx, PAINTED[last]);
}
/** Your mother: nobody has a face here, but you know the blue sleeve of 2.13, and how she pats a towel */
const MUM = { jumper: MOTHER.coat[0], trousers: '#33306f', shoe: '#201c4c', glove: MOTHER.skin[0], skin: MOTHER.skin[0], hair: '#c3bad4', shade: '#2f2a66', lit: MOTHER.coat[1] };
/** Her size in his little door: units of pilot() -> units of the doorway, 177 high */
const HER_TALL = (h) => 0.86 * h;
/** The middle line of her towel, from her right hand to its loose end, in units of pilot(). y = where it lies on her arm · gives 0..1 = she holds that end out to you, tug 0..1 = you both have it, and it is pulled straight */
const towelLine = (y, gives, tug) => spline([
  [128, y], [60, y], [mix(-10, -40, gives), y + (34 - 12 * tug) * gives], [mix(-80, -190, gives), y + 4 * gives], [mix(-128, -338, gives), y + (30 - 20 * tug) * gives],
], 48);
const TOWEL_Y = -549; // the middle of the towel on her arm
/** Her towel: folded on her arm, or with one end held out. dent = of the patting hand */
function herTowel(c, { gives = 0, tug = 0, dent = 0 }) {
  const line = towelLine(TOWEL_Y, gives, tug);
  const long = [0];
  for (let i = 1; i < line.length; i++) long.push(long[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  const all = long.at(-1);
  const half = (from) => 35 - 8 * gives * s2(lin(0.9, 0.35, from / all)); // from = units from the loose end. Out there it is only two layers
  const edge = (far, v) => { // v −1 = upper edge, 1 = lower edge
    const want = all - far;
    const i = Math.min(line.length - 2, Math.max(0, long.findLastIndex((done) => done <= want)));
    const [x, y] = pointBetween(line[i], line[i + 1], (want - long[i]) / (long[i + 1] - long[i]));
    return [x, y + v * half(far) + (v < 0 ? 9 * Math.max(0, dent) * Math.exp(-(((x + 20) / 60) ** 2)) : 0)];
  };
  const along = (from, to, v, n = 24) => Array.from({ length: n + 1 }, (_, i) => edge(mix(from, to, i / n), v));
  const band = (from, to, a, b) => [...along(from, to, a), ...along(to, from, b)];
  const [, top] = edge(all / 2, -1);
  form(c, [...along(0, all - 20, -1), edge(all - 4, -0.7), edge(all, 0), edge(all - 4, 0.7), ...along(all - 20, 0, 1)], '#efe5f0', sh(0, top, 0, top + 35, '#ffffff', 0.7), sh(0, top + 70, 0, top + 31, '#8f7cb8', 0.75));
  for (const [a, wide] of [[31, 8], [45, 23], [74, 8]]) for (const [v0, v1] of [[-0.94, -0.1], [0.14, 0.98]]) form(c, band(a, a + wide, v0, v1), '#3f63c9');
  form(c, band(0, 0.9 * all, -0.06, 0.08), '#5a4a94');
}
/** Her two hands come over the upper edge of the towel, as soon as she holds it out */
function herThumbs(c, gives, tug) {
  if (gives < 0.3) return;
  const line = towelLine(TOWEL_Y, gives, tug);
  const up = 12 * (1 - lin(0.3, 0.7, gives));
  for (const [want, turn] of [[-196, 0.1], [66, -0.12]]) {
    const [x, y] = line.find(([px]) => px <= want);
    scaled(c, x, y - 30 + up, 1, (q) => {
      for (const i of [3, 2, 1, 0]) form(q, limb([[-21 + 14 * i, -8], [-22 + 14.5 * i, 7], [-22 + 15 * i, 20 - 2.5 * Math.abs(i - 1.3)]], [8, 7.6, 6.4], 10), MUM.skin, sh(-34 + 14 * i, 0, -20 + 14 * i, 6, MOTHER.skin[1], 0.9), sh(0, 34, 0, 14, MOTHER.skin[2], 0.5));
    }, turn);
  }
}
/** Your mother's face, r = half the height of her head: eyes that smile, and a mouth. Small and far away it is two soft lines */
function mumsFace(c, x, y, r, { t = 0, smile = 1, talk = 0 }) {
  const ink = '#4a2438';
  scaled(c, x, y, r / 100, (q) => {
    const blink = Math.exp(-(((((t + 1.1) % 3.7) - 1.8) / 0.07) ** 2));
    q.lineCap = 'round';
    for (const s of [-1, 1]) {
      form(q, (z) => z.ellipse(46 * s, 22, 22, 15, 0, 0, 7), null, orb(46 * s, 22, 22, '#e0705c', 0.55));
      const shut = Math.max(blink, 0);
      if (shut < 0.5) form(q, (z) => z.ellipse(30 * s, -6, 6.5, 8.5, 0, 0, 7), ink);
      q.strokeStyle = ink;
      q.lineWidth = 5;
      q.beginPath();
      if (shut >= 0.5) { q.moveTo(30 * s - 12, -5); q.quadraticCurveTo(30 * s, 4, 30 * s + 12, -5); q.stroke(); }
      q.lineWidth = 3.4;
      q.strokeStyle = rgba(ink, 0.6);
      q.beginPath(); // the small folds of somebody who laughs a lot
      for (const [a, b] of [[-4, -10], [2, 1], [7, 11]]) { q.moveTo(46 * s, a); q.lineTo(56 * s, b); }
      q.stroke();
      q.lineWidth = 5;
      q.strokeStyle = MUM.hair;
      q.beginPath();
      q.moveTo(19 * s, -26);
      q.quadraticCurveTo(30 * s, -34, 43 * s, -25);
      q.stroke();
    }
    form(q, (z) => z.ellipse(0, 12, 7.5, 6, 0, 0, 7), MOTHER.skin[2], orb(-2, 9, 7, MOTHER.skin[0], 0.9));
    const wide = mix(17, 29, smile);
    form(q, (z) => { z.moveTo(-wide, 33 - 5 * smile); z.quadraticCurveTo(0, 36 + 16 * smile, wide, 33 - 5 * smile); z.quadraticCurveTo(0, 43 + (21 + 16 * talk) * smile, -wide, 33 - 5 * smile); z.closePath(); }, '#64203a', sh(0, 62, 0, 44, '#e48a80', 0.6));
  });
}
/** She stands in his little door with a folded towel on her arm. sec = seconds since her hand starts to fall, the two pats are those of 2.15 · gives, tug as for herTowel() · room = false: only she, without what is behind her */
const mother = (t, sec, { gives = 0, tug = 0, room = true } = {}) => (c, { w, h }) => {
  const { high, dent } = pat(sec);
  if (room) {
    form(c, rect(-w / 2, -h, w / 2, 0), '#e2a03f', sh(0, 0, 0, -h, '#ffe09a', 0.9), sh(0, -h, 0, -0.6 * h, '#b8702e', 0.55));
    halo(c, 0, -0.62 * h, 0.75 * w, '#fff0b8', 0.75 + 0.05 * Math.sin(2.1 * t), { grain: 0.3 });
    form(c, rect(-w / 2, -0.05 * h, w / 2, 0), '#c98436', sh(0, -0.05 * h, 0, 0, '#ffd98a', 0.7));
  }
  scaled(c, 0, -0.018 * h, HER_TALL(h) / 1000, (q) => {
    q.scale(1.1, 1); // she is no slim pilot
    const arm = (at, palm, elbow) => ({ at, fingers: [-1, 0, 0.3], palm, elbow, hand: 'flat' });
    const give = (a, b) => a.map((v, i) => mix(v, b[i], gives));
    const how = { t, glow: 0, hair: 'bun', glasses: 0, knit: 1, wear: MUM, pose: { nod: 0.14 + 0.1 * (1 - high) - 0.1 * gives + 0.16 * tug, tilt: 0.12 + 0.1 * gives, // her forearm and her open hand lie under the towel, in sight
      left: { ...arm(give([-30, -540, 150], [196, -566, 190]), [0, -1, 0.1], [1, 0.9, -0.3]), fingers: give([-1, 0, 0.3], [0.9, 0, 0.5]) }, right: arm(give([6, -650 - 104 * high, 172], [-4, -548, 168]), give([0, 1, 0.1], [0, -1, 0.1]), [1, 0.5, 0]) } };
    const { head } = pilotAt(0, 0, 1000, how);
    const grey = (path) => form(q, path, MUM.hair, sh(head.x - 90, head.y - 60, head.x + 30, head.y, '#fff6e0', 0.85), sh(head.x + 100, head.y + 60, head.x + 10, head.y, '#6d5f94', 0.8));
    grey((z) => z.ellipse(head.x + 6, head.y - 1.32 * head.r, 0.42 * head.r, 0.36 * head.r, 0, 0, 7)); // her bun
    grey((z) => z.ellipse(head.x, head.y - 0.14 * head.r, 0.94 * head.r, 0.98 * head.r, 0, 0, 7));
    pilot(q, 0, 0, 1000, how);
    form(q, (z) => blob(z, [[-84, -486, 1], [84, -486, 1], [112, -330], [134, -170, 1], [0, -158], [-134, -170, 1], [-112, -330]]), '#6a3f86', sh(-150, 0, -10, 0, '#ffcf8a', 0.75), sh(150, 0, 20, 0, '#2f2358', 0.85)); // a skirt
    herTowel(q, { gives, tug, dent });
    herThumbs(q, gives, tug);
    mumsFace(q, head.x + 4, head.y + 0.16 * head.r, head.r, { t, smile: 0.5 + 0.5 * gives });
  });
};
/** The bell in your hall: brass on a bent spring, it swings when somebody rings. since = a list of seconds since it was rung */
function hallBell(ctx, x, y, t, since, light = 0) {
  const rung = since.filter((sec) => sec >= 0);
  const swing = rung.reduce((sum, sec) => sum + 0.42 * Math.exp(-2.3 * sec) * Math.sin(21 * sec), 0.012 * Math.sin(1.1 * t));
  const [dark, base, lit] = [mixHex('#6b431c', '#8a5a26', light), mixHex('#c08a34', '#e2ab48', light), mixHex('#ffd98a', '#fff0c0', light)];
  ctx.save();
  ctx.translate(x, y);
  form(ctx, (c) => c.roundRect(-13, -120, 26, 74, 9), rgba('#070b2c', 0.5));
  form(ctx, (c) => c.roundRect(-17, -124, 26, 74, 9), base, sh(-20, 0, 4, 0, lit, 0.8), sh(14, 0, -4, 0, dark, 0.8));
  for (const cy of [-113, -61]) form(ctx, (c) => c.arc(-4, cy, 3.4, 0, 7), dark);
  const [px, py] = [70, -98]; // here it hangs
  ctx.lineCap = 'round';
  const spring = [[-4, -86], [14, -128], [52, -140], [px, py]];
  for (const [width, colour] of [[9, dark], [5, lit]]) { ctx.strokeStyle = colour; ctx.lineWidth = width; ctx.beginPath(); spline(spring, 24).forEach((p) => ctx.lineTo(...p)); ctx.stroke(); }
  ctx.translate(px, py);
  ctx.rotate(swing);
  form(ctx, (c) => c.arc(-1.6 * 60 * swing * 0.5, 84, 11, 0, 7), dark, orb(-4, 80, 9, lit, 0.8)); // its clapper comes a little later
  form(ctx, (c) => blob(c, [[-9, 0, 1], [9, 0, 1], [17, 10], [27, 38], [34, 62], [50, 78, 1], [-50, 78, 1], [-34, 62], [-27, 38], [-17, 10]]), base, sh(-46, 0, 8, 0, lit, 0.95), sh(52, 40, 4, 30, dark, 0.95));
  form(ctx, (c) => c.ellipse(0, 78, 50, 7, 0, 0, 7), dark, sh(-50, 0, 10, 0, lit, 0.7));
  ctx.restore();
}
const HALL_BELL = [1262, 262]; // on the wall beside your door
/** Where your mother stands in itsMe() when the camera is there: feet = [x, y], tall = px from there to her bun */
function sheStands(near) {
  const { foot, down } = hisDoorway();
  const { zoom, at, from } = atTheDoor(near);
  const seen = (up) => [0, 1].map((n) => at[n] + (foot[n] - up * (down[n] - foot[n]) - from[n]) * zoom);
  const [feet, top] = [seen(4.5), seen(160.5)];
  return { feet, tall: feet[1] - top[1] };
}
const onHisKnees = (c, t, { him = 1, eyes = 1, ajar = 1, pats = -1, gives, tug }) => giant(c, HIS.x, HIS.y, HIS.h, { ...mixPose(COMES, KNEELS, him), t, eyes, l: 0.75, r: 0.85, shade: 0.75, light: '#ffd98a', chest: { open: 0.92 * ajar, light: lin(0.02, 0.5, ajar), seam: 1, inside: mother(t, pats, { gives, tug }) } });
/** Only he with your mother in him, where itsMe() shows him: the same values as there */
export const heAlone = (c, t, state) => { const { zoom, at, from } = atTheDoor(state.near); withUnit(zoom, () => placed(c, at, zoom, from, (q) => { onHisKnees(q, t, state); towelOut(q, state); })); };
/** The opening of his little door in the hall, on his knees: its corners, and the middle of its threshold with the way one unit to the right and one down from there. Units and sizes of chestDoor(): 100 wide, 177 high */
const hisDoorway = () => memo('s5b his doorway', () => {
  const { spot } = giantAt(HIS.x, HIS.y, HIS.h, KNEELS).chest;
  return { corners: [[-50, -86.5], [50, -86.5], [50, 90.5], [-50, 90.5]].map((p) => spot(...p).slice(0, 2)), foot: spot(0, 90.5), right: spot(1, 90.5), down: spot(0, 91.5) };
});
/** In px of the whole hall -> units of his doorway, as mother() gets them */
const inHisDoorway = (q, draw) => { const { foot: [x, y], right, down } = hisDoorway(); q.save(); q.transform(right[0] - x, right[1] - y, down[0] - x, down[1] - y, x, y); draw(q, { w: 100, h: 177 }); q.restore(); };
/** Only your mother, exactly where heAlone() shows her in him */
export const sheAlone = (c, t, { near, pats, gives, tug }) => {
  const { zoom, at, from } = atTheDoor(near);
  withUnit(zoom, () => placed(c, at, zoom, from, (q) => inHisDoorway(q, mother(t, pats, { gives, tug, room: false }))));
};
/** The end of the towel that she holds out over his threshold: in front of him, so it is not cut off by his door */
const towelOut = (c, { gives = 0, tug = 0 }) => { if (gives > 0) inHisDoorway(c, (q, { h }) => scaled(q, 0, -0.018 * h, HER_TALL(h) / 1000, (z) => { z.scale(1.1, 1); herTowel(z, { gives, tug }); })); };
/** Where that end is, px of the whole hall */
function towelEnd({ gives, tug }) {
  const [x, y] = towelLine(TOWEL_Y, gives, tug).at(-1);
  const k = HER_TALL(177) / 1000;
  const { foot, right, down } = hisDoorway();
  return [0, 1].map((n) => foot[n] + 1.1 * k * x * (right[n] - foot[n]) + (k * y - 0.018 * 177) * (down[n] - foot[n]));
}
/** The left arm of personF() from behind: where it starts, how it hangs, and its two bones, the second one as far as the palm */
const LEFT_ARM = { shoulder: [-98, -768], hangs: { elbow: [-138, -606], angle: 1.547 }, upper: 167, fore: 166 };
/**
 * Your left arm while you open up, drawn like the arms of personF() and in its units. up 0..1 = from your side to the lock · at = what the hand takes hold of, fingers = how far before the palm it lies · l, shade as there
 */
function armAtLock(c, { coat: [coat, coatLit, coatDark], ...look }, { up, at, fingers, l, shade }) {
  const { shoulder, hangs, upper, fore } = LEFT_ARM;
  const longer = Math.max(1, (Math.hypot(at[0] - shoulder[0], at[1] - shoulder[1]) + 3) / (upper + fore + fingers));
  const bent = joint(shoulder, at, upper * longer, (fore + fingers) * longer);
  const there = (Math.atan2(at[1] - bent[1], at[0] - bent[0]) + 2 * Math.PI) % (2 * Math.PI);
  const [elbow, angle, long] = [pointBetween(hangs.elbow, bent, up), mix(hangs.angle, there, up), fore * mix(1, longer, up) * (1 - 1.1 * up * (1 - up))]; // it swings out to the side, and away from us to the door
  const along = (way) => [elbow[0] + way * Math.cos(angle), elbow[1] + way * Math.sin(angle)];
  const sleeve = limb([shoulder, elbow, along(long - 26)], [47, 45, 31 - 2 * up]);
  const outer = Math.min(...sleeve.map(([x]) => x));
  form(c, sleeve, coat, sh(-40, -640, -160, -640, coatDark, 0.9 * shade), sh(outer - 22, elbow[1], outer + 44, elbow[1] + 10, coatLit, l));
  handShape(c, look, ...along(long), angle, -1, 1, up);
}
/** Your right arm goes up to the towel, from behind, in units of personF(). It starts as personF() holds it with arms 'reach' and that raise · at = the end of the towel, takes 0..1 = how near your hand is to it */
function takesTheEnd(c, { at, takes, raise, shade }) {
  const { look } = WHO.you;
  const [coat, coatLit, coatDark] = look.coat;
  const shoulder = [96, -764];
  const up = s2(lin(0, 0.45, takes));
  const hand2 = pointBetween([mix(212, 178, raise), mix(-586, -1086, raise)], [at[0] - 14, at[1] + 6], takes);
  const elbow = pointBetween([mix(170, 158, raise), mix(-640, -900, raise)], joint(shoulder, hand2, 176, 168, -1), up);
  const way = Math.atan2(hand2[1] - elbow[1], hand2[0] - elbow[0]);
  const wrist = [hand2[0] - 34 * Math.cos(way), hand2[1] - 34 * Math.sin(way)];
  hand(c, ...hand2, 84, { look, side: 'right', pose: mixHand(HAND.reach, HAND.fold, s2(lin(0.7, 1, takes))), yaw: 196, roll: (way * 180) / Math.PI + 90, sleeve: false, elbow: [elbow[0], elbow[1]], l: 0.5, r: 1, shade: 0.6 });
  form(c, limb([shoulder, elbow, wrist], [47, mix(45, 42, up), mix(28, 24, up)]), coat, sh(40, -640, 160, -640, coatDark, 0.9 * shade * (1 - up)), sh(elbow[0] + 90, elbow[1] - 20, elbow[0] - 10, elbow[1], coatLit, 0.95), sh(elbow[0] - 90, elbow[1] + 30, elbow[0] - 10, elbow[1], coatDark, 0.8 * shade * up));
  form(c, limb([-19, 0, 19].map((v) => [wrist[0] + 13 * Math.cos(way) - v * Math.sin(way), wrist[1] + 13 * Math.sin(way) + v * Math.cos(way)]), [6.5, 8, 6.5], 12), coat, sh(wrist[0] + 30, wrist[1] - 10, wrist[0] - 14, wrist[1], coatLit, 0.95), sh(wrist[0] - 34, wrist[1] + 20, wrist[0] - 4, wrist[1], coatDark, 0.8 * shade)); // his cuff
}
/**
 * rings = seconds since somebody rang, a list · comes 0..1 = you walk past us to the door, touch 0..1 = and lay your hand and forehead on it · words 0..1 = three words glow on the wood
 * early 0..1 = light round the shut door as in 5.41: somebody is out there
 * chain, swing, handle, open as for hall() · lock = [up, lever, press], each 0..1: your left hand goes to the chain, from there to the lever, and presses it · step 0..1 = you go back from the door · him 0..1 = he goes down on his knees before you · eyes 0..1 = somebody is in there
 * ajar 0..1 = his little door goes open, pats = seconds of pat() · coat 0..1 = the light on you · near 0..1 = the camera goes to that door · voice = [0..1, 0..1]
 * gives, tug = as for herTowel(), takes 0..1 = your hand comes and has the end of it
 */
export function itsMe(ctx, t, { rings = [], comes = 1, touch = 1, words = [0, 0], early = 0, rim = 0.6, chain = 1, swing = 0, handle = 0, open = 0, lock: [up, lever, press] = [0, 0, 0], step = 0, him = 0, eyes = 0, ajar = 0, pats = -1, coat = 0, near = 0, voice = [0, 0], gives = 0, tug = 0, takes = 0 }) {
  const { zoom, at, from } = atTheDoor(near);
  const inHall = (draw) => withUnit(zoom, () => placed(ctx, at, zoom, from, draw));
  hallOnTheWay(ctx, t, near, { chain, swing, handle, open, rim: rim * (1 - Math.min(1, 5 * open)) }, (q) => withUnit(zoom, () => {
    halo(q, HIS.x, 560, 620, '#c8742c', 0.5 * open, { op: 'source-over', grain: 0 }); // the light behind him is deeper where he stands
    onItsPage(q, (z) => onHisKnees(z, t, { him, eyes, ajar, pats, gives, tug }));
  }));
  inHall((c) => {
    if (early > 0 && open < 0.3) earlyLight(c, NIGHT_HALL({}).at.door, early * (1 + 0.08 * Math.sin(1.6 * t)) * (1 - s2(lin(0, 0.3, open))), ['#ff9a36', '#ffbe55']); // in the night it is weaker, and deeper, or it would be grey on the blue
    if (open > 0) { // the whole house turns golden, not only the doorway and the light on the floor
      const { x0, x1, y1 } = NIGHT_HALL({}).at.door;
      const lit = [[x0, -400], [x1, -400], [x1, y1], [x1 + 0.52 * 400, y1 + 400], [x0 - 1.9 * 400, y1 + 400], [x0, y1]];
      const fine = 1 - lin(0, 0.3, near); // grain from the whole hall would be coarse up close
      halo(c, 905, 800, 1000, '#ffc56a', 0.24 * open * (1 - 0.85 * near), { grain: 0.4 * fine });
      within(c, (q) => { q.rect(-400, -400, W + 800, H + 800); q.moveTo(...lit.at(-1)); [...lit].reverse().forEach((point) => q.lineTo(...point)); q.closePath(); }, (q) => {
        halo(q, 905, 560, 1500, '#d8852f', 0.62 * open, { op: 'source-over', grain: 0.3 * fine });
        halo(q, 905, 640, 900, '#ffc05a', 0.36 * open, { grain: 0.4 * fine });
      });
    }
    const [bx, by] = HALL_BELL;
    const loud = rings.reduce((most, sec) => Math.max(most, sec < 0 ? 0 : lin(0, 0.06, sec) * Math.exp(-1.1 * sec)), 0);
    halo(c, bx + 70, by - 50, 260, '#ffc861', 0.75 * loud, { grain: 0.4 });
    for (const sec of rings) for (const late of [0, 0.2]) {
      const u = (sec - late) / 1.1;
      if (u > 0 && u < 1) home.lightRing(c, bx + 70, by - 50, 60 + 560 * (1 - (1 - u) ** 2), { width: 74 * (1 - u) + 12, alpha: 0.85 * lin(0, 0.12, u) * (1 - u) });
    }
    hallBell(c, bx, by, t, rings, Math.max(0.5 * loud, open));
    words.forEach((a, i) => { // like breath on glass
      if (a <= 0) return;
      const y = 292 + 98 * i;
      halo(c, 912, y - 26, 250, '#ffcf80', 0.34 * a * (0.9 + 0.1 * Math.sin(3 * t)), { flat: 0.42, grain: 0.5 });
      type(c, ['WHO’S', 'IN THERE?'][i], 912, y, { size: 92, align: 'center', color: '#ffe3a6', a });
    });
    const k = comes < 1 ? 1 / mix(0.25, 1, comes) : 1 + 0.2 * step; // how near you are to us
    const aside = s2(step);
    const [x, y, h] = [AT_DOOR.x - 347 * (k - 1) - 48 * aside, AT_DOOR.y + 347 * (k - 1) - 14 * aside, AT_DOOR.h * k];
    const hand = mix(mix(0.04, 0.56, touch), 0.05 + 0.2 * coat, s2(lin(0, 0.6, step))); // half up on the way, on the wood, and then it greets
    if (open > 0) form(c, [[x - 0.1 * h, y], [x + 0.1 * h, y], [x + 0.02 * h, y + 260], [x - 0.36 * h, y + 260]], rgba('#0d0c38', 0.55 * open), sh(0, y + 260, 0, y, rgba('#0d0c38', 0), 0.1));
    if (coat > 0) halo(c, x, y - 0.5 * h, 0.7 * h, '#ffdc80', 0.5 * coat, { grain: 0.3 });
    const light = { l: mix(0.25, 0.5, coat), r: 1, shade: mix(0.8, 0.45, coat) };
    const you = (q, arms) => personF(q, x, y, h, { t, ...WHO.you, back: 1, ph: 2.5 * comes, amp: 0.9 * lin(1, 0.88, comes), arms, raise: hand, nod: mix(-0.12, 0.42, touch * (1 - step)), turn: 0.18 * step, ...light, away: 0.9 });
    if (up > 0) { // your left hand takes the chain off and presses the lever
      const { knob, onLeaf } = NIGHT_HALL({ chain, open: Math.min(open, 0.05) }).at; // it lets go before the door is far
      const turn = 0.62 * press;
      const [px, py] = pointBetween([knob.x, knob.y], onLeaf(LEAF.width - 0.2 - 0.21 * Math.cos(turn), LEAF.handle - 0.21 * Math.sin(turn), 0.07), lever);
      you(c, 'none');
      scaled(c, x, y, h / 1000, (q) => { q.translate(0, -breath(t)); armAtLock(q, WHO.you.look, { ...light, up, at: [((px - x) * 1000) / h, ((py - y) * 1000) / h + breath(t)], fingers: mix(16, 4, lever) }); });
      framed(c, [[-78, -1200], [400, -1200], [400, 100], [0, 100], [0, -735], [-78, -735]].map(([a, b]) => [x + (a * h) / 1000, y + (b * h) / 1000]), (q) => you(q, 'reach')); // the other arm, and the hood over the shoulder
    } else if (gives > 0) {
      towelOut(c, { gives, tug });
      you(c, takes > 0 ? 'none' : 'reach');
      if (takes > 0) {
        framed(c, [[-400, -1200], [0, -1200], [0, 100], [-400, 100]].map(([a, b]) => [x + (a * h) / 1000, y + (b * h) / 1000]), (q) => you(q, 'reach')); // your left arm hangs as before
        const end = towelEnd({ gives, tug });
        scaled(c, x, y, h / 1000, (q) => takesTheEnd(q, { at: [((end[0] - x) * 1000) / h, ((end[1] - y) * 1000) / h], takes, raise: hand, shade: light.shade }));
      }
    } else if (comes > 0) you(c, 'reach');
    // the answer stands where the question stood, over the middle of a door, and in the same light
    const size = 58;
    [['“It’s', -1.58], ['me.”', -0.055]].forEach(([word, far], i) => type(c, word, CLOSE_BY.from[0] + far * size, CLOSE_BY.from[1] - 108 + 5 * (1 - voice[i]), { size, color: '#ffe7a8', a: voice[i] }));
  });
}

/** 5.51 → 5.52: he goes under in the night, only his little door stays, and it is your front door */
export const doorIsYours = (ctx, u, before, after) => onlyThis(ctx, u, before, after, { from: DOOR_BARE, to: FRONT_DOOR, outline: () => rect(-1, -1.76, 1, 1.76), dusk: '#17206a', ride: [0, 0.6], sink: [0.03, 0.42], becomes: [0.18, 0.48], rise: [0.14, 0.68] });

// ═════════════════════════ 5.55, 5.56 · everybody ═════════════════════════
const GUESTS = ['brenda', 'brian', 'georgena', 'sisterOne', 'henry', 'aya', 'granddaughter', 'engineer', 'chennai', 'sisterTwo'];
const guestAt = (i, j) => GUESTS[(((i * 7 + j * 3) % 10) + 10) % 10];
/** Somebody waits from behind before a door: painted once per person and size */
const waiting = (name, side) => still(`waits ${name} ${side}`, (c) => personF(c, 110, 268, 256, { ...WHO[name], back: 1, arms: 'down', nod: -0.1, turn: side * 0.3, l: side < 0 ? 1 : 0.4, r: side < 0 ? 0.4 : 1, shade: 0.6, away: 0.9 }), 220, 290, 1.4);
/** Where your door is on the wall while the camera goes back, far 0..1: height of a door in px */
const wallCam = (far) => ({ x: 0.0, y: mix(0, 0.12, far), size: Math.exp(mix(Math.log(700), Math.log(172), far)), px: [mix(960, 900, far), mix(560, 610, far)] });
/**
 * far 0..1, or cam = a camera of endlessWall() · gold 0..1 = the wall · bell(i, j), open(i, j) 0..1, rung(i, j) = seconds
 * went(i, j) 0..1 = who rang goes in: over the threshold, then to the right behind the frame · you 0..1 = you come out from behind your open door, and your hand goes up
 */
export function everybodysDoor(ctx, t, { far, cam = wallCam(far), gold = 0, bell, open, rung, went, you = 1 }) {
  const wall = (hour) => endlessWall({
    cam, hour, bell, open, rung,
    who: (c, i, j, spot) => {
      if (i === 0 && j === 0) { // the hand that greets inside is the same one from outside
        c.save(); c.translate(2 * (spot.x + 0.07 * spot.h), 0); c.scale(-1, 1); youInside(c, t, spot, 0, you, spot.x + 0.2 * spot.h); c.restore();
        return;
      }
      const came = bell(i, j);
      const go = went(i, j);
      if (came <= 0 || go >= 1) return;
      const [step, aside] = [s2(lin(0, 0.45, go)), lin(0.35, 1, go)];
      const tall = 0.47 * spot.h * (1 - 0.1 * step);
      const k = tall / 256;
      const { shape, wide } = styleAt(i, j);
      const jamb = spot.x + ((shape === 'double' ? 0.31 : 0.23) * wide) * spot.h;
      const x = mix(spot.x + 0.06 * spot.h * (1 - step), jamb + 0.11 * spot.h, aside);
      const y = spot.y + (0.075 * (1 - step) - 0.012 * Math.abs(Math.sin(9 * go))) * spot.h;
      const guest = (q) => q.drawImage(waiting(guestAt(i, j), (i + j) % 2 ? 1 : -1), x - 110 * k, y - 268 * k, 220 * k, 290 * k);
      c.save();
      c.globalAlpha *= Math.min(1, 1.6 * came);
      halo(c, x, y - 0.02 * spot.h, 0.2 * spot.h, '#0b0f3a', 0.6 * (1 - step), { flat: 0.25, grain: 0.3 });
      if (aside > 0) within(c, rect(jamb - spot.h, spot.y - spot.h, jamb, spot.y + 0.2 * spot.h), guest); else guest(c);
      c.restore();
    },
  });
  if (gold < 1) wall('dusk').draw(ctx, t);
  asOne(ctx, gold, (c) => wall('morning').draw(c, t)); // one whole wall over the other: in between endlessWall() keeps the dark boards until the last picture
}
/** In what order they come and the doors go open: a wave from your door outwards, 0..1 */
export const outwards = (i, j) => { const n = prng(Math.abs(i * 53 + j * 131) + 7)(); return clamp(Math.hypot(i * 1.12, j * 1.72) / 8.6 + 0.16 * (n - 0.5)); };
/** The camera on the wall when it is close to your door, before it goes back */
export const wallFrom = wallCam;
const YOU_ON_WALL = [0.068, 0.012, 0.4]; // where your feet are from the middle of your threshold, and how high you are, in heights of your door
/**
 * 5.54 → 5.55, one way back: the wall with all the doors closes round them, and your open door is one of many. Then his little door gets as large as yours and he is gone: she stands on your threshold, and goes in, to the right behind the frame, as all the others will in 5.56
 * wall(cam) draws the wall as that camera sees it, cam = where the camera is by then · he(c), she(c) = only he with her in him, only she, exactly as before() shows them · near = the camera of itsMe()
 * She goes to the place where you will stand, and gets as small as you are there
 */
export function oneOfManyDoors(ctx, u, before, after, { wall, cam, he, she, near }) {
  if (u <= 0 || u >= 1) return (u <= 0 ? before : after)(ctx);
  const back = s2(lin(0, 0.74, u));
  const { size, px, y: up } = cam;
  const middle = [px[0], px[1] - 1.72 * up * size]; // of your open door
  const wide = 0.2576 * size;
  const zoom = (1010 / wide) ** (1 - back); // at the start all of the picture lies in its opening
  const at = pointBetween([960, 700], middle, back);
  const opening = rect(at[0] - wide * zoom, at[1] - 0.5 * size * zoom, at[0] + wide * zoom, at[1] + 0.5 * size * zoom);
  wall(ctx, { ...cam, size: size * zoom, px: [at[0], at[1] + 1.72 * up * size * zoom] });
  const { feet, tall } = sheStands(near);
  const spot = pointBetween(feet, [middle[0] + YOU_ON_WALL[0] * size, middle[1] + (0.5 + YOU_ON_WALL[1]) * size], back);
  const small = ((YOU_ON_WALL[2] * size) / tall) ** back;
  const only = s2(lin(0.4, 0.54, u)); // behind him the light of the hall becomes the light in that door
  if (only < 1) {
    framed(ctx, opening, (c) => {
      asOne(c, 1 - only, (q) => placed(q, spot, small, feet, before));
      asOne(c, lin(0.36, 0.4, u), (q) => placed(q, spot, small, feet, he)); // he is all there before the hall goes, or your open door would shine through him
    });
    return;
  }
  const through = small * 2.6 ** s2(lin(0.55, 0.82, u));
  const { zoom: hall, at: there, from } = atTheDoor(near);
  const doorway = hisDoorway().corners.map((p) => p.map((v, n) => clamp(spot[n] + (there[n] + (v - from[n]) * hall - feet[n]) * through, opening[0][n], opening[2][n]))); // never larger than yours
  if (u < 0.82) framed(ctx, (c) => { trace(c, opening); trace(c, [...doorway].reverse()); }, (c) => placed(c, spot, through, feet, he)); // he, but we look through his door
  const light = 1 - lin(0.54, 0.62, u); // the light in there becomes the light of your house
  if (light > 0) framed(ctx, doorway, (c) => asOne(c, light, (q) => placed(q, spot, through, feet, he)));
  const goes = lin(0.72, 1, u);
  const aside = [spot[0] + 1.35 * wide * s2(goes), spot[1] - 0.012 * size * Math.abs(Math.sin(2 * Math.PI * goes))];
  framed(ctx, opening, (c) => placed(c, aside, small, feet, she));
}
/** Your bell on that wall: [x, y, half the width of the later plate] */
const bellOnWall = (far) => { const { x, y, h } = endlessWall({ cam: wallCam(far) }).at(0, 0); const [bx, by] = bellOf(0, 0); return [x + bx * h, y - by * h, 0.05 * h]; };

// ═════════════════════════ 5.57, 5.58 · two fingers ═════════════════════════
const PLATE = { x: 960, y: 470, w: 820, wall: 5600 }; // wall = how high your door is when the camera has arrived, then the plate hangs clear of its frame
/** The button in the picture: [middle x, y, half its width] */
const PLATE_AT = [PLATE.x, PLATE.y + 0.13 * PLATE.w, 0.2 * PLATE.w];
/** The camera of endlessWall() between the whole wall (0) and the bell by your door (1) */
export const bellCam = (near) => {
  const [bx, by] = bellOf(0, 0);
  const from = bellOnWall(1);
  return { x: bx / 1.12, y: (0.5 - by) / 1.72, size: Math.exp(mix(Math.log(wallCam(1).size), Math.log(PLATE.wall), near)), px: [0, 1].map((n) => mix(from[n], PLATE_AT[n], near)) };
};
/** The light comes out of your door on the left: it catches the inner edge of the frame, and the wall gets darker to the right */
function awayFromDoor(ctx, near) {
  const { size, px } = bellCam(near);
  const [inner, outer, shade] = [-0.1436, -0.0814, -0.0085].map((dx) => px[0] + dx * size); // the frame, and how far its shadow falls
  form(ctx, rect(-10, -10, W + 10, H + 10), null, sh(W + 260, 0, 700, 0, '#6b3f86', 0.8 * near), sh(W + 100, H + 200, 1100, 500, '#3a2a74', 0.45 * near));
  form(ctx, rect(inner, -10, outer, H + 10), null, sh(inner, 0, mix(inner, outer, 0.7), 0, '#ffe9b8', 0.75 * near), sh(outer + 10, 0, mix(outer, inner, 0.6), 0, '#16206e', 0.8 * near));
  form(ctx, rect(outer, -10, shade, H + 10), rgba('#7a3a80', 0.26 * near));
}
/** What it says on the plate by your door: cut into the brass, dark, with light on the lower edge of each letter. It glows as far as the light from the bell has come, reach = px */
function engraved(ctx, reach = 0) {
  const [x, y, style] = [PLATE.x, PLATE.y - 0.108 * PLATE.w, { size: 0.168 * PLATE.w, align: 'center' }];
  const glows = (c) => type(c, 'SUBSCRIBE', x, y, { ...style, color: '#fff6d8' });
  if (reach > 0.6 * PLATE.w) { glows(ctx); return; }
  type(ctx, 'SUBSCRIBE', x + 1, y + 3, { ...style, color: '#e0b264', a: 0.6 });
  type(ctx, 'SUBSCRIBE', x, y, { ...style, color: '#3a1f0e' });
  if (reach > 0) within(ctx, (c) => c.arc(...plateButton(PLATE.x, PLATE.y, PLATE.w), reach, 0, 7), glows);
}
/** On the way there, over the wall as bellCam(near) shows it: its plate, and the two fingers that come */
export function toTheBell(ctx, t, near, come) {
  awayFromDoor(ctx, near);
  const k = bellCam(near).size / bellCam(1).size;
  const [x, y] = bellCam(near).px;
  asOne(ctx, lin(0.08, 0.16, k), (c) => placed(c, [x, y], k, PLATE_AT, (q) => { bellPlate(q, PLATE.x, PLATE.y, PLATE.w, { text: null }); engraved(q); }));
  twoFingers(ctx, t, come, 0);
}
/** come [his, yours] 0..1 = the fingers are a finger's breadth before the bell · push 0..1 = both press · since = seconds since then · over(ctx) = what lies on the bell, under the fingers */
export function bothPress(ctx, t, { come = [1, 1], push = 0, since = -1, over = null }) {
  ctx.drawImage(still('wall by your door', (c) => {
    endlessWall({ cam: bellCam(1), hour: 1, open: 0.874 }).draw(c, 0); // a hair off an eighth, so it is painted at this size
    awayFromDoor(c, 1);
  }), 0, 0);
  const lit = since < 0 ? 0 : lin(0, 0.14, since);
  const { x, y, w } = PLATE;
  const [bx, by] = plateButton(x, y, w);
  const wave = (u) => 0.2 * w + 900 * (1 - (1 - u) ** 2);
  const rings = (much) => [0, 0.2, 0.4].forEach((late) => {
    const u = (since - late) / 1.1;
    if (u > 0 && u < 1) home.lightRing(ctx, bx, by, wave(u), { width: 120 * (1 - u) + 14, alpha: much * (1 - u) });
  });
  rings(0.9); // they run over the wall. On the plate only a glimmer is left of them, and none on the word
  bellPlate(ctx, x, y, w, { text: null, lit: 0.8 * lit, press: push });
  rings(0.22);
  engraved(ctx, since > 0 ? wave(Math.min(1, since / 1.1)) : 0);
  over?.(ctx);
  twoFingers(ctx, t, come, push);
}
/** The brass button between the two fingers: [middle x, y, radius of its dome] */
const DOME = [...plateButton(PLATE.x, PLATE.y, PLATE.w), 0.2 * PLATE.w * 0.62];
/**
 * 5.58 → 5.59: the dome is polished, and what you see in it is the next picture, small and whole. It grows with the dome until it fills everything, the brass ring round it goes out of the picture last
 * press(ctx, over) = bothPress() as it is by now, over as there
 */
export function outOfTheDome(ctx, u, press, before, after) {
  if (u <= 0 || u >= 1) return (u <= 0 ? before : after)(ctx);
  const [bx, by, small] = DOME;
  const r = small * (1130 / small) ** s2(u); // on the screen
  const zoom = r / small;
  const go = (zoom - 1) / (1130 / small - 1);
  const at = [mix(bx, 960, s2(lin(0, 0.8, u))), mix(by, 540, s2(lin(0, 0.8, u)))];
  const k = Math.min(1, r / 500); // how large the next picture is in it: never larger than it will be
  const screen = ctx.getTransform();
  withUnit(zoom, () => placed(ctx, at, zoom, [bx, by], (c) => press(c, (q) => withUnit(1 / zoom, () => { // in px of the screen, or its page would get coarse
    const clear = s2(lin(0.04, 0.32, u));
    const dome = (z) => z.arc(...at, r, 0, 7);
    q.save();
    q.setTransform(screen);
    within(q, dome, (z) => asOne(z, clear, (y) => placed(y, pointBetween(at, [960, 540], k), k, [960, 540], after)));
    const glass = 1 - s2(lin(0.12, 0.5, u)); // it is a dome and no hole: dark at its edge, one highlight
    if (glass > 0) {
      form(q, dome, null, sh(at[0] - r, at[1] + r, at[0] - 0.35 * r, at[1] + 0.35 * r, '#5a3416', 0.8 * glass * clear));
      form(q, (z) => z.ellipse(at[0] + 0.31 * r, at[1] - 0.39 * r, 0.2 * r, 0.13 * r, -0.9 + Math.PI / 2, 0, 7), rgba('#fff8dc', 0.9 * glass));
    }
    q.restore();
  }))));
}
/** His from the left, yours from the right */
function twoFingers(ctx, t, come, push) {
  if (come[0] + come[1] <= 0) return;
  const [bx, by] = plateButton(PLATE.x, PLATE.y, PLATE.w);
  const tremble = (n) => 3 * Math.sin(5.2 * t + n);
  const his = { kind: 'robot', side: 'left', pose: mixHand(HAND.press, HAND.point, 0.45), yaw: 104, roll: 84, l: 1, r: 0.3, shade: 0.6, t };
  const yours = { look: WHO.you.look, side: 'right', pose: mixHand(HAND.press, HAND.point, 0.45), yaw: 104, roll: -84, l: 0.8, r: 0.4, shade: 0.55, t: t + 2 };
  const [far0, far1] = come.map((u) => 1 - s2(u));
  const a = [bx - mix(66, 22, push) - 900 * far0 + tremble(0) * (1 - push), by + 10 + 120 * far0];
  const b = [bx + mix(62, 22, push) + 900 * far1 + tremble(2) * (1 - push), by - 4 + 120 * far1];
  for (const [tip, size, o, palm] of [[a, 720, { ...his, elbow: [a[0] - 1500, a[1] + 380] }, [-440, -15, 60, 33, '#4a5096']], [b, 440, { ...yours, elbow: [b[0] + 1100, b[1] + 420] }, [246, 7, 26, 13, WHO.you.look.skin[0]]]]) {
    form(ctx, (q) => q.ellipse(tip[0] + palm[0], tip[1] + palm[1], palm[2], palm[3], 0, 0, 7), palm[4]); // the palm behind the bent fingers, or the wall shines through
    const [hx, hy] = aim(tip, 'index', size, o);
    hand(ctx, hx, hy, size, o);
  }
}

// ═════════════════════════ 5.59 to 5.61 and the end · in his chest, and home ═════════════════════════
const GATE = { x: 960, top: 429, sill: 620, half: 83.5 }; // his little door in the picture of 1.02
const IN = 2.62; // how close the camera is
/** From the units of 1.02 into the frame */
const seenAt = (x, y, z = IN, mid = 560) => [960 + (x - 960) * z, mid + (y - 532) * z];
const gateAt = (near) => { const z = mix(1.9, IN, near); return [...seenAt(960, 524.5, z), GATE.half * z]; };
/** The picture on your sheet: this very giant, with the open door and you in it */
const onYourSheet = () => still('your sheet', (c) => {
  form(c, rect(0, 0, 1920, 1080), '#fff3da');
  c.save();
  c.globalAlpha *= 0.92;
  humanInside(c, 0, { open: 1, seam: 1, light: 1, down: 1, tag: (q) => atWork(q, 0, {}) });
  c.restore();
}, W, H, 0.6);
/** You at the tiny table: painted into the open little door, 1 = a unit of 1.02 */
function atWork(c, t, { stroke = 0, lit = 1, gone = 0 }) {
  const { x, top, sill, half } = GATE;
  within(c, rect(x - half, top, x + half, sill), (q) => {
    form(q, rect(x - half, top, x + half, sill), '#e9b050', sh(0, top, 0, sill, '#ffe9ae', 0.6));
    form(q, rect(x - 66, top + 26, x + 66, sill - 14), '#ffe6a6', orb(x - 20, top + 70, 110, '#fffbe6', lit));
    form(q, [[x - 66, sill - 14], [x + 66, sill - 14], [x + half, sill], [x - half, sill]], '#d9973f', sh(0, sill - 16, 0, sill, '#ffe0a0', 0.6));
    for (const [px, py, w, h] of [[x + 14, top + 40, 20, 26], [x + 39, top + 44, 16, 20]]) { form(q, rect(px, py, px + w, py + h), '#fffaf0', sh(px + w, py + h, px, py, '#e0b070', 0.5)); form(q, (z) => z.arc(px + w / 2, py + h / 2, w * 0.2, 0, 7), '#8f7cc0'); } // drawings on the wall
    // the lamp
    const [lx, ly] = [x - 35, top + 41];
    q.strokeStyle = '#5a3a5c'; q.lineWidth = 1.4; q.beginPath(); q.moveTo(lx, top); q.lineTo(lx, ly - 8); q.stroke();
    halo(q, lx, ly + 22, 62, '#fff3c0', 0.9 * lit, { grain: 0.2 });
    form(q, [[lx - 5, ly - 9], [lx + 5, ly - 9], [lx + 15, ly + 5], [lx - 15, ly + 5]], '#2f5fd0', sh(lx - 16, 0, lx + 6, 0, '#a9c2ff', 0.8));
    form(q, (z) => z.ellipse(lx, ly + 5, 14, 3, 0, 0, 7), '#fffbe6');
    // you, and the table with its slanted top
    const foot = sill - 5;
    form(q, rect(x + 24, foot - 34, x + 46, foot - 30), '#7a4e5c'); form(q, rect(x + 26, foot - 30, x + 29, foot), '#5a3a5c'); form(q, rect(x + 41, foot - 30, x + 44, foot), '#5a3a5c');
    personS(q, x + 34, foot, 132, { t, ...WHO.you, flip: true, sit: 1, arms: 'desk', act: stroke, nod: 0.45, l: 1, r: 0.3, shade: 0.45 });
    form(q, [[x - 56, foot - 52], [x + 10, foot - 62], [x + 10, foot - 58], [x - 56, foot - 48]], '#8a5a5c', sh(x - 56, 0, x, 0, '#ffe0a8', 0.8));
    for (const tx of [x - 48, x + 2]) form(q, rect(tx, foot - 54, tx + 4, foot), '#6b4458', sh(tx - 1, 0, tx + 4, 0, '#e9b080', 0.6));
    if (gone < 1) form(q, [[x - 46, foot - 56], [x - 6, foot - 62], [x - 4, foot - 60], [x - 45, foot - 54]], '#fffdf4');
  });
}
/** turned 0..1 = the sheet comes up from the table and turns to us · pinned 0..1 = the note at the edge of the door · in 0..1 = the camera is close · lit 0..1 = the lamp */
export function howItIsMade(ctx, t, { near = 1, turned = 0, pinned = 0, lit = 1, blink = 0 }) {
  const z = mix(1.9, IN, near);
  const at = (x, y) => seenAt(x, y, z);
  onItsPage(ctx, (c) => withUnit(z, () => placed(c, [960, 560], z, [960, 532], (q) => humanInside(q, t, { open: 1, seam: 1, light: 1, down: 1, blink, tag: (e) => atWork(e, t, { stroke: 0.5 + 0.5 * Math.sin(7 * t) * (1 - turned), lit, gone: turned }) }))));
  if (turned > 0) {
    const u = bk(turned, 0.7);
    const [x0, y0] = at(934, 560);
    const [x, y] = [mix(x0, 960, u) + 5 * u * Math.sin(1.3 * t), mix(y0, 584, u) + 6 * u * Math.sin(1.9 * t)];
    const w = mix(110, 960, u);
    const flat = mix(0.12, 1, s2(lin(0.15, 0.9, turned)));
    const h = (w * 9) / 16;
    placed(ctx, [x, y], 1, [0, 0], (c) => {
      c.scale(1, flat);
      form(c, rect(-w / 2 + 16, -h / 2 + 26, w / 2 + 16, h / 2 + 26), rgba('#0b1040', 0.5));
      form(c, rect(-w / 2 - 22, -h / 2 - 22, w / 2 + 22, h / 2 + 22), '#fff6e2', sh(-w / 2, -h / 2, 0, h / 2, '#ffffff', 0.7), sh(w / 2 + 40, h / 2 + 30, w / 4, 0, '#c9a9b0', 0.5));
      c.drawImage(onYourSheet(), -w / 2, -h / 2, w, h);
    }, -0.12 * (1 - u) - 0.025 + 0.007 * u * Math.sin(1.6 * t));
    const away = 1 - s2(lin(0.12, 0.72, turned));
    if (away < 1) for (const side of [-1, 1]) { // your hands come from below and hold it out to us
      const o = { look: WHO.you.look, side: side < 0 ? 'left' : 'right', pose: HAND.pinch, yaw: 150, roll: side * -62, elbow: [x + side * (900 + 160 * away), y + 760 + 620 * away], l: 0.8, r: 0.5, shade: 0.6, t: t + side };
      const tip = [x + side * (w / 2 + 6 + 90 * away), y + side * -0.0125 * w + 0.16 * h + 620 * away];
      const [hx, hy] = aim(tip, 'index', 298, o);
      form(ctx, (q) => q.ellipse(tip[0] - 6 - 5 * side, tip[1] - 21, 18, 8, 0.25 * side, 0, 7), WHO.you.look.skin[0]); // or the sheet flashes between thumb and finger
      hand(ctx, hx, hy, 298, o);
    }
  }
  if (pinned > 0) {
    const [x, y] = [1424, 432];
    const fall = bk(lin(0, 0.8, pinned), 0.9);
    placed(ctx, [x, y - 520 * (1 - fall)], 1, [0, 0], (c) => {
      form(c, rect(-196, 8, 224, 300), rgba('#0b1040', 0.45));
      form(c, [[-210, -14], [210, -14], [210, 270], [150, 290], [-210, 290]], '#fff3da', sh(-210, -20, 40, 200, '#ffffff', 0.7), sh(230, 320, 90, 120, '#c9a9b8', 0.6));
      form(c, [[210, 270], [150, 290], [158, 262]], '#e2cdb8');
      type(c, 'WAITLIST', 0, 128, { size: 92, align: 'center', color: '#24287a' });
      type(c, 'PINNED COMMENT', 0, 206, { size: 38, font: 'sans', weight: 800, sp: 1, align: 'center', color: '#c05a28' });
      form(c, (q) => q.arc(8, 26, 17, 0, 7), rgba('#3a2a5c', 0.4));
      form(c, (q) => q.arc(0, 14, 19, 0, 7), P.g3, orb(-6, 7, 18, '#fff6d0', 0.95));
    }, 0.045 + 0.09 * Math.sin(11 * pinned) * (1 - pinned) + 0.012 * pinned * Math.sin(2.3 * t));
  }
}
const HOME = () => memo('s5b home view', () => ({ x: -2.55, h: 1.55, d: 14.8, yh: 654, f: 2200 }));
/** Your open door in the last picture: [middle x, y, half its width] */
const HOME_DOOR = [1326.7, 502, 215];
/** 5.61 → the end: his chest goes under in the night, his little door stays, grows, and it is yours */
export const doorIsHome = (ctx, u, before, after, near) => onlyThis(ctx, u, before, after, { from: gateAt(near), to: HOME_DOOR, outline: (share) => rect(-1, -mix(1.144, 1.732, share), 1, mix(1.144, 1.732, share)), dusk: '#1b1a5a', ride: [0, 0.7], sink: [0.02, 0.46], becomes: [0.32, 0.56], glow: [-0.44, -0.72], rise: [0.34, 0.96], wide: true });
/** One of your rubber boots from the side, its heel at x, the sole at y, toe to the left: 100 long */
function rubberBoot(c, x, y) {
  c.save();
  c.translate(x, y);
  form(c, (q) => blob(q, [[-24, -112, 1], [24, -112, 1], [25, -60], [28, -26], [27, -8, 1], [-70, -8, 1], [-77, -24], [-62, -42], [-36, -50], [-26, -66]]), WHO.you.look.coat[0], sh(-80, 0, 0, 0, '#fff0b0', 0.95), sh(34, 0, -6, 0, '#a4552a', 0.9), sh(0, 0, 0, -34, '#a4552a', 0.45));
  form(c, (q) => q.ellipse(0, -112, 24, 6.5, 0, 0, 7), '#3a2350', sh(20, 0, -20, 0, '#8a4a34', 0.8));
  form(c, [[-24, -108], [24, -108], [24.4, -98], [-24.6, -98]], '#ffd36a', sh(30, 0, -10, 0, '#c4742e', 0.8));
  form(c, (q) => q.roundRect(-77, -11, 106, 11, 4), '#ffeccb', sh(36, 0, -30, 0, '#a67a86', 0.9));
  c.restore();
}
/** Your boots and his ringed socks on the porch, all of them turned to the light in the door. The floor lies at y = 236 */
const pairs = () => still('boots and socks', (c) => {
  const shadow = (x, y, w) => form(c, (q) => q.ellipse(x, y, w, 0.085 * w, 0, 0, 7), rgba('#2a1438', 0.62));
  for (const [x, y] of [[264, 224], [214, 236]]) {
    shadow(x + 13, y - 1, 78);
    c.save();
    c.translate(x, y - 96);
    c.scale(-1, 1);
    sock(c, 0, 0, 190, { foot: 90, fat: 0.9, l: 0.3, r: 1, shade: 0.7 });
    c.restore();
  }
  for (const [x, y] of [[126, 230], [92, 240]]) { shadow(x - 22, y - 1, 62); rubberBoot(c, x, y); }
}, 460, 260, 2);
/** The striped mat, wide awake in the light that falls out of the door */
function litMat(ctx, S) {
  const at = (x, Z) => S.pt(x, 0, Z);
  const [x0, x1, near, far] = [-1.35, 1.35, -3.1, 0.55];
  const field = (a, b, z0 = near, z1 = far) => [at(a, z1), at(b, z1), at(b, z0), at(a, z0)];
  const [top, foot] = [at(0, far)[1], at(0, near)[1]];
  form(ctx, field(x0 - 0.03, x1 + 0.05, near - 0.16, far), rgba('#2a1438', 0.6));
  form(ctx, field(x0, x1), '#e9b765', sh(0, top - 4, 0, foot + 30, '#fff3cc', 0.95));
  for (let i = 1; i < 13; i += 2) form(ctx, field(mix(x0, x1, i / 13), mix(x0, x1, (i + 1) / 13)), '#5a3f78', sh(0, top - 4, 0, foot, '#c98a62', 0.8));
}
/** The last picture: your door open, warm light on the mat, your shoes beside two ringed socks. Left the calm wall for what YouTube lays over it: x 90 to 700 two cards, and round (900, 640) the button, so there nothing moves. In the door the two of you fold a towel, sec = seconds since the first of the two pats at the end */
const FOLDERS = { foot: [1322, 846], k: 2.6 };
export function homeAtLast(ctx, t, sec) {
  const D = home.frontDoor({ view: HOME(), open: 0.92, inside: 1, glow: 'gold', lamp: 1, plant: false, light: 'evening' });
  placed(ctx, [0, 690], 1.045, [40, 690], (c) => {
    D.back(c, t);
    within(c, rect(-60, -60, 77.5, 876), (q) => { q.translate(-38, 0); D.back(q, t); }); // the house is painted from 9 m left of the door on: its wall goes on to the edge
    halo(c, 1317, 560, 620, '#ffd27a', 0.24, { grain: 0.4 });
    halo(c, 380, 430, 1050, '#5f62d8', 0.3, { grain: 0.3 }); // the calm wall is dusk, not a black hole
    litMat(c, D.S);
    inTheDoor(c, FOLDERS, (q) => { theirShade(q); foldTogether(q, t, sec, { lamp: [-24, -186] }); });
    c.drawImage(pairs(), 1555, 662, 460 * 0.95, 260 * 0.95);
    D.front(c, t);
    dust(c, t, { from: [1117, 180, 1497, 860], count: 26, stir: [], at: [1307, 600], alpha: 0.6 });
  });
}
