// Row 1.08: an attic in Berkeley at night. Gašper Beguš sits at his desk in huge headphones, and their cable runs out of the window, down the hill and into the sea.
import {
  art, at, blob, circlePts, clamp, form, H, halo, limb, lin, mix, osc, personS, prng, q4, resample, rgba, s2, scaled, sh, soft, spline, trace, type, W, widthOf, xo,
} from '../../../../bausatz/index.mjs';
import { flatLook } from '../../../../bausatz/person-parts.mjs';
import { CLICKS, clicksSince } from './s1a_deep.mjs';
import { ALL, box, contact, oneSheet } from './s1a_parts.mjs';
import { line, lit } from './line.mjs';
import { LINE, WHO } from './look.mjs';

const EYE = [1010, 540]; // everything in the room runs towards this point
const GABLE = [[1010, 130], [1380, 560], [1380, 800], [640, 800], [640, 560]];
const from = ([x, y], f) => [mix(EYE[0], x, f), mix(EYE[1], y, f)];
const [RIDGE, EAVE_R, FLOOR_R, FLOOR_L, EAVE_L] = GABLE;
const SLOPE_L = [RIDGE, from(RIDGE, 9), from(EAVE_L, 9), EAVE_L];
const SLOPE_R = [RIDGE, from(RIDGE, 9), from(EAVE_R, 9), EAVE_R];
const KNEE_L = [EAVE_L, from(EAVE_L, 9), from(FLOOR_L, 9), FLOOR_L];
const KNEE_R = [EAVE_R, from(EAVE_R, 9), from(FLOOR_R, 9), FLOOR_R];
const FLOOR = [FLOOR_L, FLOOR_R, from(FLOOR_R, 9), from(FLOOR_L, 9)];
const PANE = [850, 330, 320, 272]; // the window
const LAMP = [1690, 560];
const HE = { x: 1335, y: 1012, h: 930 };

/** Night over the bay, as it stands in the window */
function outside(ctx, t) {
  const [x, y, w, h] = PANE;
  form(ctx, box(x, y, w, h), '#22306f', sh(0, y + 170, 0, y - 20, '#0e1440', 0.9), sh(x + 60, y + 150, x + 220, y + 40, '#6f7fc4', 0.55));
  halo(ctx, x + 226, y + 52, 90, '#dfe6ff', 0.6);
  form(ctx, circlePts(x + 226, y + 52, 17, 30), '#f3f0dc', sh(x + 246, y + 66, x + 226, y + 50, '#9aa3cc', 0.7));
  form(ctx, box(x, y + 142, w, 60), '#1b3f7c', sh(0, y + 200, 0, y + 150, '#0d2150', 0.8)); // the sea
  for (let i = 0; i < 9; i++) form(ctx, limb([[x + 226 - 34 - 5 * i + osc(t, 4, i), y + 147 + i * 6], [x + 226, y + 146 + i * 6], [x + 226 + 32 + 5 * i + osc(t, 4, i + 3), y + 147 + i * 6]], [0.5, 1.6, 0.5], 10), rgba('#dfe9ff', 0.6));
  form(ctx, (c) => blob(c, [[x - 10, y + 128], [x + 60, y + 138], [x + 130, y + 172], [x + 230, y + 204], [x + w + 10, y + 214], [x + w + 10, y + h], [x - 10, y + h]]), '#1a2a3e', sh(x + 260, y + 130, x + 90, y + 240, '#54749a', 0.5));
  const random = prng(33);
  for (let i = 0; i < 26; i++) { const u = random(); const px = x + 20 + u * 290; form(ctx, box(px, y + 170 + 32 * u + random() * 62, 4, 5), random() > 0.4 ? '#ffd28a' : '#ffb06a'); }
}
/** The room without anybody in it, the window left open as a hole */
const room = () => art('1a attic', W + 120, H + 120, (c) => {
  c.translate(60, 60);
  const wood = (outline, base, light, dark) => form(c, outline, base, sh(LAMP[0], LAMP[1], LAMP[0] - 1700, LAMP[1] - 260, dark, 0.05), sh(LAMP[0] + 100, LAMP[1], LAMP[0] - 900, LAMP[1] - 140, light, 0.75), sh(-60, 900, 700, 400, dark, 0.6));
  wood(SLOPE_L, '#7d8246', '#e6c56e', '#2b3420');
  wood(SLOPE_R, '#8a7a3c', '#f6c868', '#3a3a1e');
  wood(KNEE_L, '#4f5a35', '#a99a55', '#1c2618');
  wood(KNEE_R, '#6d6032', '#f0bc62', '#2e2f1a');
  // rafters from the ridge down to the eaves, each with its own shadow on the boards
  for (const f of [1.13, 1.42, 1.86, 2.55]) {
    for (const [eave, side] of [[EAVE_L, -1], [EAVE_R, 1]]) {
      const [a, b, a2, b2] = [from(RIDGE, f), from(eave, f), from(RIDGE, f * 1.045), from(eave, f * 1.045)];
      form(c, [a2, b2, [b2[0] - 34 * f, b2[1] + 4], [a2[0] - 22 * f, a2[1]]], 'rgba(26,30,14,0.4)');
      form(c, [a, b, b2, a2], side < 0 ? '#5a5c2e' : '#5c4c22', sh(a[0] + 30, 0, a[0] - 200, 0, '#e9c070', 0.5));
    }
  }
  form(c, FLOOR, '#5b4426', sh(LAMP[0], 900, 500, 1000, '#eaa552', 0.7), sh(-60, H, 700, 850, '#1f1a16', 0.75));
  for (let i = -9; i <= 9; i++) { // boards that run to the window
    const x = 1010 + i * 82;
    form(c, [from([x - 1, 800], 1), from([x + 1, 800], 1), from([x + 1.6, 800], 3.4), from([x - 1.6, 800], 3.4)], 'rgba(26,16,12,0.6)');
  }
  // the gable wall with the window
  const [x, y, w, h] = PANE;
  form(c, GABLE, '#59633a', sh(1500, 600, 820, 420, '#dcb860', 0.75), sh(560, 800, 900, 420, '#232d1c', 0.7));
  c.clearRect(x, y, w, h);
}, 1);
const frame = (ctx) => {
  const [x, y, w, h] = PANE;
  for (const bar of [box(x - 14, y - 14, w + 28, 16), box(x - 14, y, 15, h), box(x + w - 1, y, 15, h), box(x + w / 2 - 5, y, 10, h), box(x, y + h * 0.42, w, 8)]) form(ctx, bar, '#6b5a2e', sh(x + w + 160, y, x - 60, y + 60, '#f3cf86', 0.7));
  form(ctx, box(x - 30, y + h - 2, w + 60, 20), '#8a7440', sh(x + w + 90, y, x, y, '#ffdf9c', 0.7));
};

/** The headphones, in the units of his body while he sits and faces right */
function phones(c, flat = null) {
  const [cx, cy] = [14, -704];
  const colour = flat ?? '#262b3d';
  const steps = flat ? [] : [sh(-100, -760, 20, -700, '#ffd99a', 0.8)];
  form(c, limb([[cx - 12, cy + 10], [cx - 20, cy - 70], [cx - 2, cy - 124], [cx + 26, cy - 116], [cx + 34, cy - 60]], [11, 13, 15, 12, 8], 40), colour, ...steps);
  form(c, (q) => blob(q, [[cx - 54, cy - 42], [cx - 2, cy - 62], [cx + 44, cy - 36], [cx + 50, cy + 26], [cx + 2, cy + 58], [cx - 50, cy + 34]]), colour, ...steps);
  if (!flat) {
    form(c, (q) => blob(q, [[cx - 32, cy - 26], [cx, cy - 38], [cx + 28, cy - 20], [cx + 30, cy + 16], [cx, cy + 34], [cx - 30, cy + 18]]), '#48506a', sh(cx - 50, cy - 40, cx + 10, cy, '#ffdf9f', 0.7));
  }
}
const seated = (c, look, hair, t, options) => {
  personS(c, 0, 0, 1000, { look, hair, t, sit: 1, arms: 'desk', nod: -0.2 + 0.34 * Math.sin(t * 5.8), dip: bob(t), ...options });
};
const bob = (t) => 11 * Math.sin(t * 5.8 - 0.6); // he listens with his whole body, in the beat of the clicks

/** The cable from his ear over the desk, the floor and the sill, down to the water */
export const CABLE = resample(spline([[1312, 392], [1262, 520], [1238, 690], [1196, 880], [1090, 960], [950, 930], [890, 800], [902, 640], [914, 598], [936, 560], [982, 530], [1040, 512], [1092, 500], [1118, 486]], 24), 160);
const thick = (i) => mix(8, 1.6, clamp((i / 159 - 0.35) / 0.42)) ;
const CABLE_RADII = Array.from({ length: 160 }, (_, i) => thick(i));
function cable(ctx) {
  form(ctx, limb(CABLE.slice(34, 74).map(([x, y]) => [x - 16, y + 9]), [9, 9], 40), 'rgba(20,16,14,0.5)');
  form(ctx, limb(CABLE, CABLE_RADII, 160), '#1f2434', sh(1500, 700, 900, 700, '#ffd08a', 0.65));
}

const desk = (c) => {
  form(c, [[960, 652], [1290, 652], [1330, 690], [930, 690]], '#8a6433', sh(1500, 650, 1000, 670, '#ffd48c', 0.8));
  form(c, box(930, 690, 400, 22), '#5e4022', sh(1420, 700, 1000, 700, '#e8a85c', 0.7));
  for (const x of [950, 1290]) form(c, [[x, 712], [x + 26, 712], [x + 20, 1010], [x + 6, 1010]], '#4b331e', sh(x + 40, 0, x + 8, 0, '#d99a52', 0.7));
};
const lamp = (ctx, t) => {
  const [x, y] = LAMP;
  halo(ctx, x, y, 900, '#ffbf62', 0.5, { grain: 0.3 });
  form(ctx, box(x - 90, y + 170, 190, 20), '#6b4a28', sh(x, y + 150, x, y + 200, '#ffd890', 0.9));
  for (const dx of [-76, 66]) form(ctx, [[x + dx, y + 190], [x + dx + 20, y + 190], [x + dx + 14, 1060], [x + dx + 4, 1060]], '#3d2a1a', sh(x, 0, x + dx * 1.4, 0, '#e09c50', 0.5));
  form(ctx, limb([[x, y + 170], [x, y + 70]], [9, 7], 10), '#8a6a3a');
  form(ctx, (c) => blob(c, [[x - 44, y - 78, 1], [x + 44, y - 78, 1], [x + 104, y + 78, 1], [x - 104, y + 78, 1]], { k: 0.1 }), '#ffcf7c', sh(x, y + 90, x, y - 60, '#fff3cf', 0.9), sh(x - 120, y, x - 40, y, '#d98f3e', 0.4));
  halo(ctx, x, y + 60, 260 + 4 * Math.sin(t * 9), '#fff0c8', 0.5);
};
const near = () => soft('1a attic near', 760, 420, (c) => { // books and the back of a chair, right in front of the lens
  const books = [[0, 330, 470, 70, '#3b2f1c'], [30, 262, 400, 66, '#2c3a26'], [-10, 206, 420, 54, '#4a321c'], [44, 146, 330, 58, '#232c2c']];
  for (const [x, y, w, h, colour] of books) form(c, (q) => q.roundRect(x, y, w, h, 8), colour, sh(520, y, 160, y + 20, '#d8a457', 0.6));
}, 7);

/** when = { start, name, begus, linguist, berkeley, software, listen } */
export function attic(ctx, t, when, { withCable = true } = {}) {
  ctx.save();
  const push = 1.015 + 0.035 * s2(lin(when.start, when.start + 6, t));
  ctx.translate(960, 560);
  ctx.scale(push, push);
  ctx.translate(-960, -560);
  outside(ctx, t);
  ctx.drawImage(room(), -60, -60);
  frame(ctx);
  // his shadow, twice as large as he is, across the slope and the low wall
  ctx.save();
  ctx.beginPath();
  trace(ctx, SLOPE_L);
  trace(ctx, KNEE_L);
  ctx.clip();
  const flat = flatLook('#1a2412');
  oneSheet(ctx, 0.46, (page) => scaled(page, 470 + osc(t, 4), 1500, 1.72, (c) => { seated(c, flat, WHO.begus.hair, t, {}); c.translate(0, bob(t)); phones(c, '#1a2412'); }, 0, true));
  ctx.restore();
  // chalk on the boards, in the direction in which the room runs
  const style = { size: 104, sp: 3 };
  const wide = widthOf(ctx, 'GAŠPER BEGUŠ', style);
  const first = widthOf(ctx, 'GAŠPER ', style);
  const chalk = (text, x, y, shear, scale, share, options) => {
    if (share <= 0) return;
    ctx.save();
    ctx.transform(scale, shear * scale, 0, scale, x, y);
    ctx.beginPath();
    ctx.rect(-10, -130, 10 + share * (widthOf(ctx, text, options) + 30), 180);
    ctx.clip();
    type(ctx, text, 0, 0, { color: '#f8f0d8', ...options });
    ctx.restore();
  };
  const scale = 640 / wide;
  const left = 118; // the camera moves in, so more than the margin of 54
  chalk('GAŠPER', left, 382, 0.17, scale, s2(lin(when.name - 0.1, when.name + 0.42, t)), style);
  chalk('BEGUŠ', left + first * scale, 382 + first * scale * 0.17, 0.17, scale, s2(lin(when.begus - 0.08, when.begus + 0.4, t)), style);
  chalk('LINGUIST,', left + 4, 456, 0.1, 1, s2(lin(when.linguist - 0.08, when.linguist + 0.4, t)), { size: 37, font: 'sans', weight: 600, sp: 3 });
  const half = widthOf(ctx, 'LINGUIST, ', { size: 37, font: 'sans', weight: 600, sp: 3 });
  chalk('BERKELEY', left + 4 + half, 456 + half * 0.1, 0.1, 1, s2(lin(when.berkeley - 0.08, when.berkeley + 0.4, t)), { size: 37, font: 'sans', weight: 600, sp: 3 });

  lamp(ctx, t);
  contact(ctx, 1180, 1012, 420, '#120e0a', 0.6, 0.12);
  // the stool he sits on
  form(ctx, box(1300, 762, 190, 22), '#6d4a28', sh(1560, 760, 1300, 770, '#ffce80', 0.8));
  for (const x of [1316, 1450]) form(ctx, [[x, 784], [x + 20, 784], [x + 16, 1012], [x + 4, 1012]], '#4b331e', sh(x + 34, 0, x + 6, 0, '#e2a050', 0.7));
  const heard = lin(when.software + 0.55, when.software + 0.8, t);
  if (withCable) cable(ctx);
  scaled(ctx, HE.x, HE.y, HE.h / 1000, (c) => { seated(c, WHO.begus.look, WHO.begus.hair, t, { l: 1, r: 0.25, shade: 0.6 }); c.translate(0, bob(t)); phones(c); }, 0, true);
  desk(ctx);
  // the laptop: its lid towards us, the light falls on him
  form(ctx, [[1012, 648], [1150, 648], [1160, 656], [1004, 656]], '#2a3040', sh(1300, 640, 1000, 650, '#ffd796', 0.6));
  form(ctx, [[1004, 648], [972, 540], [980, 538], [1014, 648]], '#39415a', sh(1200, 560, 960, 560, '#ffd796', 0.8));
  const beat = Math.max(0, Math.sin(t * 5.8 - 0.6)) ** 2; // every click he hears flashes on the screen and lights the room, faintly until the software understands it
  const on = mix(0.4, 1, heard) * lin(when.start, when.start + 0.5, t);
  halo(ctx, 1040, 590, 190, LINE.base, (0.45 + 0.3 * beat) * on);
  halo(ctx, 1080, 560, 900, LINE.base, 0.3 * beat * on, { grain: 0 });
  // the line comes up out of the sea along the cable and goes on over the wall, as a wave
  const run = 1 - q4(lin(when.software - 0.15, when.software + 0.62, t));
  if (t > when.software - 0.15) {
    line(ctx, CABLE.toReversed(), { t, w: 4.5, from: clamp((1 - run) - 0.55) * lin(1, 0.75, run) * 1, to: 1 - run, a: 1 - lin(when.listen + 0.2, when.listen + 0.7, t) });
    const over = q4(lin(when.software + 0.5, when.listen + 0.15, t));
    if (over > 0) {
      const wave = Array.from({ length: 121 }, (_, i) => {
        const u = i / 120;
        const x = 1300 - 1330 * u;
        const [grows, beat] = [Math.sin(Math.PI * Math.min(1, u * 1.15)), Math.sin(u * 95 - t * 9) * (0.35 + 0.65 * Math.abs(Math.sin(u * 13)))];
        return [x, 400 + 190 * s2(u / 0.46) + 20 * u + 44 * grows * beat];
      });
      lit(ctx, [820, 585], [mix(820, -60, over), 605], { reach: 130, strength: 0.4 * over });
      line(ctx, wave, { t, w: 5, to: over });
    }
  }
  ctx.drawImage(near(), -70 + osc(t, 5), 742, 760, 420);
  ctx.restore();
}

/** 1.07 ⇒ 1.08: the clicks draw themselves out, one behind the other, and are the cable. The sea sinks away below, the room comes down from above */
export function clicksToCable(ctx, u, { before, after, t }, when, clicked, bare) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const v = q4(u);
  const edge = 1140 * v; // where the surface of the sea is
  form(ctx, ALL, '#0e1440');
  ctx.save();
  ctx.translate(0, edge);
  bare(ctx);
  ctx.restore();
  const shore = Array.from({ length: 41 }, (_, i) => [W + 60 - i * 51, edge + 20 * Math.sin(i * 0.7 + t * 4) + 10 * Math.sin(i * 1.7 - t * 6)]);
  ctx.save();
  ctx.beginPath();
  trace(ctx, [[-60, -80], [W + 60, -80], ...shore]);
  ctx.clip();
  ctx.save();
  ctx.translate(0, -420 * (1 - v));
  attic(ctx, t, when, { withCable: false });
  ctx.restore();
  ctx.restore();
  form(ctx, limb(shore, [5, 11, 5], 60), rgba('#dff6ff', 0.85 * (1 - v)));
  // the strokes
  const flying = clicksSince(clicked, t).map(({ born }) => CLICKS.x + CLICKS.pace * (t - born)).filter((x) => x < 1800).toSorted((a, b) => a - b).slice(0, 6);
  const count = flying.length;
  flying.forEach((x, i) => {
    const goal = CABLE.slice(Math.floor((159 * i) / count), Math.floor((159 * (i + 1)) / count) + 1);
    const w = s2(lin(0.05 + 0.05 * i, 0.8 + 0.03 * i, u));
    const pts = goal.map(([gx, gy], m) => { const k = m / (goal.length - 1) - 0.5; return [mix(x, gx, w), mix(CLICKS.y + k * 100, gy, w) + 0]; });
    const first = Math.floor((159 * i) / count);
    halo(ctx, x, CLICKS.y, 110, '#8fe0ff', 0.4 * (1 - w));
    form(ctx, limb(pts, goal.map((_, m) => mix(3.5, CABLE_RADII[Math.min(159, first + m)], w)), 40), rgba('#f2fdff', 1));
    if (w > 0.5) { ctx.save(); ctx.globalAlpha *= s2(lin(0.5, 1, w)); form(ctx, limb(pts, goal.map((_, m) => CABLE_RADII[Math.min(159, first + m)]), 40), '#1f2434', sh(1500, 700, 900, 700, '#ffd08a', 0.65)); ctx.restore(); }
  });
}
