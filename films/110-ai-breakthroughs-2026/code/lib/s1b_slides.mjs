// Rows 1.40 and 1.41. First your living room at one slide a second: a projector clicks for three years while the plant reaches the ceiling and the cats become five.
// Then all slides at once, as a church window up to the roof. The line runs up it once, and behind it more than eight hundred panes are gold. A few dozen come down to you, their name fields empty.
import {
  art, blob, circlePts, form, freeze, canvas, halo, kf, limb, lin, memo, mix, mixHex, orb, personF, prng, q4, rgba, s2, scaled, sh, spline, type, H, W, xo, bk,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { line } from './line.mjs';
import { AMBER, GOLD, WHO } from './look.mjs';
import { CARD, hubble, hubbleTimes, skyPiece, SKIES, slide } from './s1b_hubble.mjs';
import { ALL, between, box, camera, contact, grow, inside, laid, lamp, motes, placed, shaft, shadowOn, still, way } from './s1b_kit.mjs';

const RUST = { base: '#7c4a34', lit: '#e8a765', deep: '#33192a' };

// ── 1.40, the living room ──
export const SCREEN = { x: 742, y: 66, size: 580 };
const FIRST = 3; // the piece of sky on the screen when the picture begins
const COLS = 14;
/** Which piece of sky hangs in pane i, j of the window and of the divided screen */
const kindOf = (i, j) => (((i * 7 + j * 13 + ((i * j) % 5) * 3) % SKIES) + SKIES) % SKIES;

const roomAt = () => art('1b slide room', W + 120, H + 60, (c) => {
  c.translate(60, 30);
  form(c, ALL, '#6e3d2f', orb(1030, 360, 1050, '#c97f4c', 0.8), sh(-100, 200, 560, 420, '#2c1628', 0.95), sh(2000, 200, 1500, 420, '#381a28', 0.8));
  for (let x = -40; x < W + 60; x += 74) { form(c, box(x, -40, 30, 790), 'rgba(238,176,110,0.10)'); for (let y = 10; y < 740; y += 92) form(c, (q) => blob(q, [[x + 52, y - 15, 1], [x + 61, y], [x + 52, y + 15, 1], [x + 43, y]]), 'rgba(238,176,110,0.2)'); }
  form(c, box(-60, 736, W + 120, 34), '#8d5638', sh(0, 772, 0, 738, '#33192a', 0.8));
  // boards towards the screen
  form(c, box(-60, 768, W + 120, 360), '#5e3528', orb(1030, 780, 860, '#c98450', 0.7), sh(0, 1100, 0, 800, '#241124', 0.8));
  for (let i = -14; i <= 14; i++) form(c, [[1030 + i * 96, 768], [1030 + i * 96 + 3, 768], [1030 + i * 236 + 9, 1110], [1030 + i * 236, 1110]], '#331a22');
  // the screen: a sheet on a roller, with its shadow
  const { x, y, size } = SCREEN;
  form(c, box(x + 24, y + 6, size + 26, size + 44), 'rgba(36,17,36,0.6)');
  form(c, box(x - 16, y - 22, size + 32, size + 52), '#e9dcc6', sh(x, y + size + 40, x, y + size, '#9a7d78', 0.7));
  form(c, limb([[x - 40, y - 26], [x + size + 40, y - 26]], [13, 13], 6), '#4a2a2c', sh(0, y - 44, 0, y - 24, '#ffcf96', 0.6));
  form(c, limb([[x - 26, y + size + 32], [x + size + 26, y + size + 32]], [9, 9], 6), '#4a2a2c', sh(0, y + size + 20, 0, y + size + 36, '#ffcf96', 0.6));
}, 1);
/** What is thrown on the screen: slide n and the next one pushing it aside. split 0..1 = the picture has fallen into the panes of the window */
function onScreen(c, t, when, split = 0) {
  const { x, y, size } = SCREEN;
  inside(c, box(x, y, size, size), (q) => {
    if (split < 1) {
      const n = Math.max(0, Math.floor(t - when.first));
      const run = t < when.first ? 0 : s2(lin(0, 0.16, t - when.first - n));
      const kind = (i) => (FIRST + i * 3) % SKIES;
      q.fillStyle = '#0c0f30';
      q.fillRect(x, y, size, size);
      if (t >= when.first) { q.drawImage(skyPiece(kind(n + 1), true), x + size * (1 - run), y, size, size); if (run < 1) q.drawImage(skyPiece(kind(n), true), x - size * run, y, size, size); } else q.drawImage(skyPiece(kind(0), true), x, y, size, size);
    }
    if (split > 0) {
      const cell = size / COLS;
      for (let j = 0; j < COLS; j++) for (let i = 0; i < COLS; i++) {
        const near = Math.hypot(i - 6.5, j - 6.5) / 9.2;
        const on = s2(lin(near * 0.6, near * 0.6 + 0.4, split));
        if (on > 0) pane(q, x + (i + 0.5) * cell, y + (j + 0.5) * cell, cell * on, i, j);
      }
    }
  });
}
const pane = (q, x, y, cell, i, j) => { q.fillStyle = '#0a0d26'; q.fillRect(x - cell / 2 - 0.5, y - cell / 2 - 0.5, cell + 1, cell + 1); q.drawImage(skyPiece(kindOf(i, j)), x - cell * 0.44, y - cell * 0.44, cell * 0.88, cell * 0.88); };

function plant(ctx, up, t) {
  const [x, y] = [1590, 792];
  contact(ctx, x + 40, y + 6, 130, '#1b0c1a', 0.6);
  const high = mix(120, 860, up);
  const stem = spline([[x, y - 100], [x - 24 * up, y - 100 - high * 0.35], [x + 30 * up, y - 100 - high * 0.7], [x - 60 * up, y - 100 - high]].map(([px, py]) => [px + 3 * Math.sin(t * 1.1 + py * 0.01), py]), 30);
  const count = Math.round(mix(5, 26, up));
  const leaf = (c, [px, py], angle, long, near) => {
    c.save(); c.translate(px, py); c.rotate(angle);
    form(c, (q) => blob(q, [[0, 0, 1], [long * 0.4, -long * 0.26], [long, 0, 1], [long * 0.4, long * 0.24]]), near ? '#4e6b34' : '#33492d', sh(0, long * 0.3, 0, -long * 0.2, '#1d2b20', 0.7), sh(long * 0.2, -long * 0.3, long * 0.3, long * 0.1, '#e5d886', near ? 0.9 : 0.4));
    form(c, limb([[0, 0], [long * 0.9, 0]], [1.8, 0.8], 6), '#25361f');
    c.restore();
  };
  // its shadow stands on the wall to the right
  ctx.save(); ctx.globalAlpha *= 0.42; ctx.translate(150, 26);
  form(ctx, limb(stem, [9, 7, 5], 40), '#1d0d1c');
  for (let i = 0; i < count; i++) { const p = stem[Math.min(30, Math.round((30 * (i + 1)) / count))]; const s = i % 2 ? 1 : -1; const a = s > 0 ? -0.5 : Math.PI + 0.5; form(ctx, limb([p, [p[0] + 110 * Math.cos(a), p[1] + 70 * Math.sin(a)]], [4, 24, 3], 12), '#1d0d1c'); }
  ctx.restore();
  form(ctx, limb(stem, [9, 7, 5], 40), '#5d6b36', sh(x - 20, 0, x + 10, 0, '#d8c878', 0.6));
  for (let i = 0; i < count; i++) {
    const p = stem[Math.min(30, Math.round((30 * (i + 1)) / count))];
    const s = i % 2 ? 1 : -1;
    const long = mix(70, 150, Math.sin((i / count) * 3) * 0.7 + 0.3) * (i === count - 1 ? 0.7 : 1);
    leaf(ctx, p, (s > 0 ? -0.55 : Math.PI + 0.55) + 0.12 * Math.sin(i * 1.9) + 0.03 * Math.sin(t * 1.6 + i), long, i % 3);
  }
  form(ctx, [[x - 74, y - 112], [x + 74, y - 112], [x + 54, y + 8], [x - 54, y + 8]], '#a8634a', sh(x - 90, 0, x - 10, 0, '#ffcf96', 0.85), sh(x + 90, 0, x + 6, 0, '#33192a', 0.8));
  form(ctx, box(x - 84, y - 128, 168, 26), '#b8705a', sh(x - 90, 0, x - 10, 0, '#ffd9a6', 0.8), sh(x + 90, 0, x + 6, 0, '#33192a', 0.7));
}
/** A cat that watches the screen, from behind; feet at 0, 0 */
function cat(ctx, x, y, s, i, t, up) {
  if (up <= 0) return;
  const [base, lit] = [['#2b2030', '#e8a765'], ['#b9a294', '#fff0d2'], ['#5d4350', '#f0b67a'], ['#8a5a3c', '#ffd39a'], ['#e0d5cb', '#fffaf0']][i];
  contact(ctx, x + 10, y, 90 * s, '#1b0c1a', 0.6 * up);
  scaled(ctx, x, y + (1 - bk(up)) * 70, s, (c) => {
    c.globalAlpha *= Math.min(1, up * 4);
    const tail = 16 * Math.sin(t * 2 + i * 1.7);
    form(c, limb([[30, -16], [96, -10], [124, -50 + tail], [104, -84 + tail]], [11, 11, 10, 8], 24), base, sh(80, -100, 100, -20, lit, 0.5));
    form(c, (q) => blob(q, [[-52, 0, 1], [-62, -50], [-34, -124], [0, -140], [34, -124], [62, -50], [52, 0, 1]]), base, sh(0, -160, 0, -80, lit, 0.7), sh(-80, 0, -10, -40, '#1b0c1a', 0.6));
    const look = 5 * Math.sin(t * 0.8 + i * 2);
    form(c, (q) => blob(q, [[-44 + look, -150], [-42 + look, -206, 1], [-20 + look, -188], [20 + look, -188], [42 + look, -206, 1], [44 + look, -150], [0 + look, -120]]), base, sh(0, -215, 0, -160, lit, 0.9));
  });
}
const cups = (ctx, up, t) => {
  const [x, y] = [1120, 846];
  const count = 1 + Math.floor(up * 8.99);
  contact(ctx, x + 24, y + 80, 150, '#1b0c1a', 0.6);
  form(ctx, limb([[x, y], [x, y + 90]], [9, 9], 6), '#4a2a2c');
  form(ctx, (q) => q.ellipse(x, y, 118, 22, 0, 0, 6.29), '#8d5638', sh(x, y - 30, x, y + 10, '#ffcf96', 0.7), sh(x + 130, y, x + 20, y, '#33192a', 0.7));
  for (let i = 0; i < count; i++) {
    const [row, place] = i < 4 ? [0, i] : i < 7 ? [1, i - 4] : [2, i - 7];
    const land = i === count - 1 ? s2(lin(0, 0.6, (up * 8.99) % 1)) : 1;
    const [cx, cy] = [x - 66 + place * 44 + row * 22 + 2 * Math.sin(t * 5 + i) * (row === 2 ? 1 : 0), y - 4 - row * 44 - 40 * (1 - land)];
    form(ctx, [[cx - 20, cy - 42], [cx + 20, cy - 42], [cx + 15, cy], [cx - 15, cy]], ['#e6d6bd', '#4f7470', '#b46a50', '#d9b56a'][i % 4], sh(cx - 26, 0, cx, 0, '#fff4dc', 0.6), sh(cx + 26, 0, cx + 2, 0, '#33192a', 0.7));
    form(ctx, (q) => q.ellipse(cx, cy - 42, 20, 5, 0, 0, 6.29), '#40202a');
    form(ctx, limb([[cx + 18, cy - 34], [cx + 31, cy - 24], [cx + 17, cy - 12]], [4, 4, 4], 14), '#c9ae96');
  }
};
export const roomTimes = (s) => ({ start: s.a, end: s.b, first: s.w('at one picture') + 0.5, words: s.w('at one picture'), take: s.w('that would take'), years: [s.w('over three') - 0.15, s.w('three', 0), s.w('years') + 0.02] });

export function livingRoom(ctx, t, when, { split = 0 } = {}) {
  const gone = s2(lin(when.take - 0.1, when.years[2] + 0.5, t)); // how much of the three years is over
  const push = lin(when.start, when.end, t);
  scaled(ctx, 1030, 356, 1 + 0.035 * push, (c) => {
    c.translate(-1030, -356);
    c.drawImage(roomAt(), -60, -30, W + 120, H + 60);
    onScreen(c, t, when, split);
    const { x, y, size } = SCREEN;
    // what the projection says, in the dark foot of the picture
    if (split <= 0) {
      const say = (text, from, to, big) => {
        const a = s2(lin(from, from + 0.18, t)) * (1 - s2(lin(to - 0.12, to, t)));
        if (a <= 0) return;
        c.save(); c.globalAlpha *= a;
        form(c, box(x, y + size - (big ? 176 : 112), size, big ? 176 : 112), null, sh(0, y + size, 0, y + size - (big ? 190 : 124), '#060818', 0.9, 1.2));
        type(c, text, x + size / 2, y + size - (big ? 40 : 32), big ? { size: 128, align: 'center', color: '#fff6e2' } : { size: 40, font: 'sans', weight: 700, align: 'center', color: '#fff6e2', sp: 1.5 });
        c.restore();
      };
      say('ONE PICTURE A SECOND', when.words - 0.05, when.years[0], false);
      say('1 YEAR', when.years[0], when.years[1], true);
      say('2 YEARS', when.years[1], when.years[2], true);
      say('3 YEARS', when.years[2], when.end + 9, true);
    }
    // the light comes off the screen into the room
    const flick = t < when.first ? 1 : 0.86 + 0.14 * s2(lin(0, 0.3, (t - when.first) % 1));
    halo(c, x + size / 2, y + size / 2, 900, '#b9c0ff', 0.26 * flick);
    halo(c, x + size / 2, 830, 640, '#aab4ff', 0.42 * flick, { flat: 0.2 });
    plant(c, mix(0, 1, gone), t);
    for (const [i, cx, cy, s] of [[0, 1330, 850, 1], [2, 1424, 822, 0.8], [3, 1236, 812, 0.74], [4, 1480, 880, 1.06]].sort((a, b) => a[2] - b[2])) cat(c, cx, cy, s, i, t, i ? lin(0.2 * i - 0.1, 0.2 * i + 0.04, gone) : 1);
    cups(c, gone, t);
  });
  // the beam of the projector, from the table behind us
  const from = [250, 838];
  shaft(ctx, [[from[0], from[1] - 14], [SCREEN.x, SCREEN.y], [SCREEN.x + SCREEN.size, SCREEN.y], [SCREEN.x + SCREEN.size, SCREEN.y + SCREEN.size], [from[0], from[1] + 20]], from, [1120, 240], '#ffe3b4', 0.55);
  inside(ctx, [[from[0], from[1] - 14], [SCREEN.x, SCREEN.y], [SCREEN.x + 160, SCREEN.y + SCREEN.size], [from[0], from[1] + 20]], (c) => motes(c, t, { seed: 4, count: 60, from: [260, 180, 700, 640], fly: [40, -26], life: 5, size: [1.4, 3.4], a: 0.8 }));
  // the armchair and you, from behind
  const breath = 3 * Math.sin(t * 1.7);
  const nod = s2(lin(0.5, 0.95, gone));
  scaled(ctx, 560, 1330 + breath, 1.0, (c) => personF(c, 26 * nod, 0, 1010, { ...WHO.you, back: 1, arms: 'none', t, l: 0.25, r: 0.9, lean: 0, turn: 0.2 * nod, nod: -0.35 * nod }));
  cat(ctx, 744, 708, 0.74, 1, t, lin(0.1, 0.24, gone));
  form(ctx, (q) => blob(q, [[236, 1130, 1], [250, 830], [330, 706], [560, 676], [790, 706], [874, 830], [890, 1130, 1]]), '#8a4a35', sh(920, 700, 640, 860, '#ffbf7e', 0.75), sh(200, 1000, 560, 860, '#2c1426', 0.9));
  for (const [bx, by] of [[420, 800], [560, 780], [700, 800], [350, 910], [490, 890], [630, 890], [770, 910]]) { form(ctx, circlePts(bx, by, 10, 20), '#5d2d2a', sh(bx + 12, by - 12, bx - 4, by, '#ffbf7e', 0.8)); for (const a of [0.5, 2.2, 4]) form(ctx, limb([[bx + 12 * Math.cos(a), by + 12 * Math.sin(a)], [bx + 48 * Math.cos(a), by + 48 * Math.sin(a)]], [3.5, 0.8], 6), 'rgba(52,22,34,0.6)'); }
  form(ctx, limb([[880, 1100], [878, 900], [930, 858]], [54, 58, 60], 30), '#96543c', sh(980, 800, 900, 900, '#ffcf96', 0.85), sh(820, 1100, 880, 950, '#2c1426', 0.8));
  hand(ctx, 948, 806 + breath * 0.5, 176, { look: WHO.you.look, pose: POSE.rest, yaw: 172, pitch: -28, roll: 62, elbow: [800, 860], l: 0.4, r: 1, t });
  // the projector on its table in front of us
  form(ctx, box(-60, 930, 420, 200), '#40202a', sh(0, 926, 0, 990, '#e8a765', 0.7));
  form(ctx, (q) => q.roundRect(34, 770, 206, 160, 16), '#59646b', sh(250, 760, 130, 850, '#ffe3b4', 0.8), sh(20, 940, 110, 860, '#1c1a2c', 0.9));
  form(ctx, box(226, 806, 40, 64), '#2c3140', sh(272, 800, 240, 830, '#ffe3b4', 0.9));
  const step = t < when.first ? 0 : Math.floor(t - when.first) + s2(lin(0, 0.16, (t - when.first) % 1));
  form(ctx, (q) => q.ellipse(136, 770, 116, 38, 0, 0, 6.29), '#2c3140', sh(140, 726, 136, 780, '#ffe3b4', 0.6));
  for (let i = 0; i < 22; i++) { const a = ((i + step) / 22) * 6.283; const [px, py] = [136 + 100 * Math.cos(a), 766 + 30 * Math.sin(a)]; if (Math.sin(a) > -0.9) form(ctx, box(px - 4, py - 26, 8, 28), i % 5 ? CARD.base : '#a86a5a', sh(px + 6, 0, px - 4, 0, '#fff', 0.5)); }
  halo(ctx, 262, 836, 130, '#fff0cf', 0.9 * (t < when.first ? 1 : 0.8 + 0.2 * s2(lin(0, 0.2, (t - when.first) % 1))));
  lamp(ctx, 1030, 380, { a: 0.42, tone: '#4a2c50', near: 420, far: 1300 });
}
/** 1.39 ⇒ 1.40: one slide falls to us, its picture fills the frame and is the picture on your screen */
export const intoTheSlide = way(0.62, 1.3, (ctx, u, { t, s, next }) => {
  const { x, y, size } = SCREEN;
  const [cx, cy] = [x + size / 2, y + size / 2];
  const full = (W / size) * 1.04;
  if (u < 0.52) {
    const v = u / 0.52;
    hubble(ctx, t, hubbleTimes(s));
    const wide = grow(300, (W * 1.04 * 200) / 124, s2(v)); // the frame round the picture is 200 / 124 of it
    const at = [mix(1500, W / 2, s2(v)), mix(-260, H / 2, 1 - (1 - v) ** 2)];
    slide(ctx, at[0], at[1], wide, FIRST, { turn: 0.7 * (1 - s2(v)), big: true });
  } else {
    const v = q4((u - 0.52) / 0.48);
    const [z, mx, my] = [grow(full, 1, v), mix(W / 2, cx, v), mix(H / 2, cy, v)];
    placed(ctx, (c) => livingRoom(c, t, roomTimes(next)), z, [cx, cy], [mx, my]);
    // the deep blue of the slide gives way to the paler light of the projection
    const deep = 1 - s2(lin(0.52, 0.72, u));
    if (deep > 0) { ctx.save(); ctx.globalAlpha *= deep; inside(ctx, box(mx - (size * z) / 2, my - (size * z) / 2, size * z, size * z), (c) => slide(c, mx, my, (size * z * 200) / 124, FIRST, { big: true })); ctx.restore(); }
  }
});

// ── 1.41, the window ──
const PANE = 0.142; // metres
const [NX, NY] = [52, 92];
const WIN = { x0: -(NX * PANE) / 2 + 1.0, y0: 0.9 }; // its lower left corner
const [WIDE, TALL] = [NX * PANE, NY * PANE];
/** Is pane i, j (from the upper left) inside the pointed arch? */
const inArch = (i, j) => {
  const x = Math.abs((i + 0.5) / NX - 0.5) * 2;
  const y = (j + 0.5) / NY;
  if (y > 0.36) return true;
  return (x + 1) ** 2 / 4 + ((0.36 - y) / 0.36) ** 2 * 0.75 < 1;
};
const FOUND = memo('1b gold panes', () => {
  const all = [];
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) if (inArch(i, j)) all.push([i, j]);
  const random = prng(8128);
  for (let k = all.length - 1; k > 0; k--) { const m = Math.floor(random() * (k + 1)); [all[k], all[m]] = [all[m], all[k]]; }
  return all.slice(0, 824);
});
const GLASS = 34;
const windowArt = () => art('1b window', NX * GLASS, NY * GLASS, (c) => {
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) if (inArch(i, j)) pane(c, (i + 0.5) * GLASS, (j + 0.5) * GLASS, GLASS, i, j);
}, 1);
const goldArt = () => art('1b window gold', NX * GLASS, NY * GLASS, (c) => {
  for (const [i, j] of FOUND) {
    const [x, y] = [i * GLASS, j * GLASS];
    halo(c, x + GLASS / 2, y + GLASS / 2, GLASS * 0.95, GOLD.base, 0.6, { grain: 0.2 });
    form(c, box(x + 2, y + 2, GLASS - 4, GLASS - 4), GOLD.base, sh(x, y, x + GLASS, y + GLASS, GOLD.core, 0.9));
    form(c, circlePts(x + 20 + 5 * Math.sin(i * 3), y + 20 + 4 * Math.cos(j * 5), 6 + ((i + j) % 3), 12), GOLD.deep);
    form(c, circlePts(x + 11, y + 28, 2, 8), GOLD.deep);
  }
}, 1);
const smaller = (key, picture) => memo(`1b small ${key}`, () => { const [p, c] = canvas(NX * 8, NY * 8); c.imageSmoothingQuality = 'high'; c.drawImage(picture(), 0, 0, NX * 8, NY * 8); return freeze(p); });

const FAR = { eye: [-0.9, 1.25, 13.4], at: [0.35, 6.0, 0], f: 930, cy: 455 };
const UPON = { eye: [WIN.x0 + 26 * PANE, WIN.y0 + TALL - 42 * PANE, 1.1], at: [WIN.x0 + 26 * PANE, WIN.y0 + TALL - 42 * PANE, 0], f: 1080 };
const [START_I, START_J] = [26 - COLS / 2, 42 - COLS / 2];
export const windowTimes = (s) => ({ start: s.a, end: s.b, found: s.w('the software found'), many: s.w('eight hundred'), described: s.w('ever described'), dozens: s.w('few dozen') - 0.25, fit: s.w('fit nothing'), name: s.w('name for') });
const lineAt = (t, when) => lin(when.found - 0.1, when.many + 0.5, t);

const stoneWall = (cam, key) => art(`1b church ${key}`, W + 100, H + 100, (c) => {
  c.translate(50, 50);
  const wall = [[-16, 0, 0], [16, 0, 0], [16, 20, 0], [-16, 20, 0]];
  form(c, ALL, '#0d1338');
  cam.face(c, wall, '#1a2560', cam.sh([WIN.x0 + WIDE / 2, 9, 0], [WIN.x0 + WIDE / 2 + 9, 8, 0], '#4d66c0', 0.6), cam.sh([-9, 9, 0], [-1, 8, 0], '#0a0e2e', 0.8));
  for (let r = 0; r < 30; r++) for (let i = -16; i < 18; i++) { const [x, y] = [i * 0.95 + (r % 2) * 0.47, r * 0.62]; cam.face(c, [[x, y, 0.01], [x + 0.9, y, 0.01], [x + 0.9, y + 0.03, 0.01], [x, y + 0.03, 0.01]], 'rgba(8,11,40,0.5)'); }
  // stone frame round the arch
  const arch = (grow2) => { const pts = []; const [w, h] = [WIDE / 2 + grow2, TALL * 0.36 + grow2]; const mx = WIN.x0 + WIDE / 2; const base = WIN.y0 + TALL * 0.64; for (let i = 0; i <= 20; i++) { const u = i / 20; const y = u; const x = 2 * Math.sqrt(Math.max(0, 1 - 0.75 * y * y)) - 1; pts.push([mx + x * w, base + y * h, 0.02]); } const left = pts.map(([x, y, z]) => [2 * mx - x, y, z]).reverse(); return [[mx + w, WIN.y0 - grow2, 0.02], ...pts, ...left, [mx - w, WIN.y0 - grow2, 0.02]]; };
  cam.face(c, arch(0.62), '#2c3c86', cam.sh([5.6, 6, 0], [3.4, 6, 0], '#0f1746', 0.7), cam.sh([-3.6, 8, 0], [-1, 8, 0], '#7f97e6', 0.7));
  cam.face(c, arch(0.3), '#172056');
  cam.face(c, arch(0.12), '#080b28');
  // floor of flagstones
  cam.face(c, [[-16, 0, 0], [16, 0, 0], [16, 0, 13], [-16, 0, 13]], '#1d2a68', cam.sh([1, 0, 1], [1, 0, 12], '#5f78cc', 0.5), cam.sh([-9, 0, 6], [-1, 0, 5], '#0a0e2e', 0.8));
  for (let i = -14; i < 15; i++) cam.face(c, [[i * 1.1, 0, 0], [i * 1.1 + 0.035, 0, 0], [i * 1.1 + 0.035, 0, 13], [i * 1.1, 0, 13]], '#0f1646');
  for (let i = 0; i < 12; i++) cam.face(c, [[-16, 0, i * 1.1], [16, 0, i * 1.1], [16, 0, i * 1.1 + 0.04], [-16, 0, i * 1.1 + 0.04]], '#0f1646');
}, 1);
function pillar(ctx, cam, X, Z, r, side) {
  const shape = [[X - r, 0], [X - r, 18], [X + r, 18], [X + r, 0]].map(([x, y]) => [x, y, Z]);
  const lit = side > 0 ? [X - r * 1.1, X + r * 0.2] : [X + r * 1.1, X - r * 0.2];
  cam.face(ctx, shape, '#111a4a', cam.sh([lit[0], 4, Z], [lit[1], 4, Z], '#7f97e6', 0.8), cam.sh([X + side * r, 4, Z], [X - side * r * 0.1, 4, Z], '#060924', 0.9));
  for (const d of [-0.45, 0.1, 0.55]) cam.face(ctx, [[X + d * r, 0, Z + 0.01], [X + d * r + 0.05, 0, Z + 0.01], [X + d * r + 0.05, 18, Z + 0.01], [X + d * r, 18, Z + 0.01]], 'rgba(5,8,34,0.6)');
  cam.face(ctx, [[X - r * 1.3, 0, Z], [X + r * 1.3, 0, Z], [X + r * 1.2, 0.55, Z], [X - r * 1.2, 0.55, Z]], '#1a2560', cam.sh([lit[0], 0.4, Z], [lit[1], 0.4, Z], '#7f97e6', 0.8));
}

// ── the three that nobody has a name for ──
const strange = (kind) => art(`1b strange ${kind}`, 300, 300, (c) => {
  form(c, box(0, 0, 300, 300), ['#1c1446', '#0d1a4c', '#121440'][kind], orb(150, 150, 190, ['#6a3f98', '#2f5fae', '#4a4f9c'][kind], 0.6));
  const random = prng(700 + kind);
  for (let i = 0; i < 40; i++) form(c, circlePts(300 * random(), 300 * random(), 0.6 + 1.6 * random() ** 3, 10), '#dfe5ff');
  c.translate(150, 150);
  if (kind === 0) { // a galaxy that trails blue threads like a jellyfish
    c.rotate(0.5);
    for (let i = 0; i < 9; i++) { const x = -52 + i * 13; form(c, limb([[x, 6], [x + 9 * Math.sin(i * 2), 50], [x - 7 * Math.sin(i * 1.3), 96 + 24 * Math.sin(i * 2.7)]], [5, 4, 1], 26), i % 2 ? '#7fb8ff' : '#b8d8ff'); form(c, circlePts(x + 6 * Math.sin(i * 2.4), 40 + 9 * i % 60, 5, 14), '#e4f2ff'); }
    halo(c, 0, -16, 100, '#ffd0ec', 0.6);
    form(c, (q) => blob(q, [[-74, 6], [-60, -40], [0, -66], [60, -40], [74, 6], [0, 18]]), '#e79ac0', orb(0, -26, 56, '#fff0dc', 1), sh(0, 30, 0, -20, '#7a3f8e', 0.7));
  } else if (kind === 1) { // a ring with nothing between it and its heart
    c.rotate(-0.35); c.scale(1, 0.82);
    form(c, (q) => { q.arc(0, 0, 104, 0, 6.29); q.arc(0, 0, 74, 6.29, 0, true); }, '#6fa6f2', sh(-110, -110, 40, 40, '#e8f4ff', 0.8), sh(120, 110, 10, 10, '#3a3f9e', 0.6));
    for (let i = 0; i < 26; i++) { const a = i * 0.2417; form(c, circlePts(89 * Math.cos(a) + 5 * Math.sin(i * 3), 89 * Math.sin(a), 5 + 4 * Math.sin(i * 2.1) ** 2, 14), i % 3 ? '#cfe6ff' : '#ffd0e4'); }
    halo(c, 0, 0, 60, '#ffd9a0', 0.9); form(c, circlePts(0, 0, 21, 30), '#ffe9c2');
  } else { // dust seen from the edge, like a bun
    c.rotate(0.22);
    halo(c, 0, 0, 140, '#ffb48c', 0.5);
    form(c, (q) => blob(q, [[-104, -12], [-60, -56], [0, -70], [60, -56], [104, -12], [0, -18]]), '#f2b48a', sh(0, -76, 0, -20, '#fff0d8', 0.9));
    form(c, (q) => blob(q, [[-104, 14], [0, 20], [104, 14], [60, 52], [0, 62], [-60, 52]]), '#d98a78', sh(0, 70, 0, 20, '#ffe0c0', 0.8));
    form(c, limb([[-118, 2], [0, 0], [118, 2]], [7, 14, 7], 20), '#2a1230');
  }
}, 2);
/** A gold slide with an empty name field */
function nameless(ctx, x, y, size, kind, turn, picture = strange) {
  ctx.save(); ctx.translate(x + size * 0.06, y + size * 0.1); ctx.rotate(turn); form(ctx, (c) => c.roundRect(-size / 2, -size * 0.55, size, size * 1.1, size * 0.04), 'rgba(4,6,28,0.45)'); ctx.restore();
  scaled(ctx, x, y, size / 200, (c) => {
    form(c, (q) => q.roundRect(-100, -106, 200, 218, 9), '#e9c665', sh(-110, -110, 50, 50, GOLD.core, 0.85), sh(120, 130, 10, 10, GOLD.deep, 0.7));
    form(c, box(-83, -90, 166, 146), '#2a1a22');
    c.save(); c.beginPath(); c.rect(-80, -87, 160, 140); c.clip(); c.drawImage(picture(kind), -80, -97, 160, 160); c.restore();
    form(c, (q) => q.roundRect(-80, 66, 160, 34, 4), '#fff8e4', sh(-90, 60, 20, 80, '#ffffff', 0.8), sh(90, 104, 30, 80, '#cdb27a', 0.5));
    c.setLineDash([7, 6]); c.lineWidth = 1.8; c.strokeStyle = '#a5874a'; c.strokeRect(-74, 72, 148, 22); c.setLineDash([]);
  }, turn);
}
const FLOAT = Array.from({ length: 33 }, (_, i) => ({ pane: FOUND[i * 5], x: 150 + 1660 * ((i * 0.618) % 1), y: 84 + 560 * ((i * 0.7549 + 0.13) % 1), size: 46 + 54 * ((i * 0.377) % 1), at: 0.5 * ((i * 0.291) % 1), turn: 0.6 * (((i * 0.531) % 1) - 0.5), kind: i % SKIES, wave: 6 * ((i * 0.217) % 1) }));

export function greatWindow(ctx, t, when, { pose = null, crisp = 0, person = 1 } = {}) {
  const drift = lin(when.start, when.end, t);
  const view = pose ?? between(FAR, { ...FAR, eye: [-0.9, 1.35, 12.7] }, drift);
  const cam = camera(view);
  if (pose) { form(ctx, ALL, '#0a0f30'); stoneLive(ctx, cam); } else {
    const [ax, ay] = cam.put([1, 6, 0]);
    const rest = camera(FAR);
    const [bx, by] = rest.put([1, 6, 0]);
    const k = cam.put([1, 6, 0])[2] / rest.put([1, 6, 0])[2];
    ctx.save(); ctx.translate(ax, ay); ctx.scale(k, k); ctx.translate(-bx, -by); ctx.drawImage(stoneWall(rest, 'far'), -50, -50, W + 100, H + 100); ctx.restore();
  }
  const [from, across, down] = [[WIN.x0, WIN.y0 + TALL, 0.03], [WIDE, 0, 0], [0, -TALL, 0]];
  const up = lineAt(t, when);
  const [mx, my] = cam.put([WIN.x0 + WIDE / 2, 7.5, 0]);
  halo(ctx, mx, my, 900, '#5f78e0', 0.45);
  laid(ctx, cam, windowArt(), from, across, down, { nu: 3, nv: 12 });
  if (crisp > 0) {
    for (let j = 0; j < COLS; j++) for (let i = 0; i < COLS; i++) {
      const [X, Y] = [WIN.x0 + (START_I + i) * PANE, WIN.y0 + TALL - (START_J + j) * PANE];
      const [a, b, d] = [cam.put([X, Y, 0.03]), cam.put([X + PANE, Y, 0.03]), cam.put([X, Y - PANE, 0.03])];
      ctx.save(); ctx.globalAlpha *= crisp; ctx.transform((b[0] - a[0]) / 100, (b[1] - a[1]) / 100, (d[0] - a[0]) / 100, (d[1] - a[1]) / 100, a[0], a[1]);
      pane(ctx, 50, 50, 100, i, j); ctx.restore();
    }
  }
  // the light of the window on the flagstones, a tall slanting picture of it
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= 0.34;
  laid(ctx, cam, smaller('glass', windowArt), [WIN.x0 - 1.1, 0.01, 10.4], [WIDE * 1.15, 0, 0], [1.0, 0, -9.8], { nu: 3, nv: 8 });
  ctx.restore();
  if (up > 0) {
    const row = 1 - up;
    laid(ctx, cam, goldArt(), from, across, down, { nu: 3, nv: 12, from: [0, row], to: [1, 1] });
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha *= 0.62 * up;
    laid(ctx, cam, smaller('gold', goldArt), [WIN.x0 - 1.1, 0.01, 10.4], [WIDE * 1.15, 0, 0], [1.0, 0, -9.8], { nu: 3, nv: 8 });
    ctx.restore();
    halo(ctx, mx, my + 60, 860, GOLD.base, 0.22 * up);
    if (up < 1) {
      const Y = WIN.y0 + TALL * up;
      const [a, b] = [cam.put([WIN.x0 - 0.15, Y, 0.06]), cam.put([WIN.x0 + WIDE + 0.15, Y, 0.06])];
      line(ctx, [a.slice(0, 2), b.slice(0, 2)], { t, w: 6, a: Math.min(1, up * 12, (1 - up) * 12) });
    }
  }
  pillar(ctx, cam, -4.6, 5.6, 0.62, -1);
  pillar(ctx, cam, 6.3, 5.6, 0.62, 1);
  // you, very small in front of it, your shadow comes towards us
  if (person > 0) {
    const [X, Z] = [-0.5, 5.4];
    shadowOn(ctx, cam, [X, 0.01, Z], 1.74, [-0.12, 1.75], (c) => personF(c, 0, 0, 1000, { ...WHO.you, look: { ...WHO.you.look, coat: ['#070a2a', '#070a2a', '#070a2a'], skin: ['#070a2a', '#070a2a', '#070a2a'], legs: ['#070a2a', '#070a2a', '#070a2a'], hair: '#070a2a', shoe: '#070a2a' }, back: 1, arms: 'down', l: 0, r: 0, shade: 0 }), 0.75);
    const [x, y, k] = cam.put([X, 0, Z]);
    personF(ctx, x, y, 1.74 * k, { ...WHO.you, back: 1, arms: 'down', t, l: 0.8, r: 0.9, nod: 0.6 });
  }
  pillar(ctx, cam, -5.5, 10.2, 0.8, -1);
  // the number, on the dark stone to the left
  const out = 1 - s2(lin(when.dozens - 0.1, when.dozens + 0.35, t));
  const n = xo(lin(when.many + 0.05, when.many + 0.55, t));
  if (n > 0 && out > 0) {
    ctx.save(); ctx.globalAlpha *= out * Math.min(1, n * 1.5);
    halo(ctx, 330, 330, 420, '#070a28', 0.8, { op: 'source-over', flat: 0.7 });
    type(ctx, '800+', 78, 372 + 34 * (1 - n), { size: 220, color: GOLD.light });
    const d = s2(lin(when.described - 0.4, when.described - 0.05, t));
    ctx.globalAlpha *= d;
    type(ctx, 'NEVER DESCRIBED', 88, 448 + 12 * (1 - d), { size: 50, font: 'sans', weight: 700, color: '#fff6e2', sp: 1 });
    ctx.restore();
  }
  // a few dozen come down to us
  if (t > when.dozens) {
    const calm = s2(lin(when.dozens, when.fit + 0.3, t));
    lamp(ctx, 960, 420, { a: 0.72 * calm, tone: '#2a2a66', near: 120, far: 900 });
    const fly = (it, u) => { const [px, py, k] = cam.put([WIN.x0 + (it.pane[0] + 0.5) * PANE, WIN.y0 + TALL - (it.pane[1] + 0.5) * PANE, 0.1]); return [px, py, PANE * k * 1, u]; };
    for (const it of FLOAT) {
      const u = s2(lin(when.dozens + it.at, when.dozens + it.at + 0.9, t));
      if (u <= 0) continue;
      const [px, py, small] = fly(it, u);
      nameless(ctx, mix(px, it.x, u) + 8 * Math.sin(t * 0.9 + it.wave), mix(py, it.y, u) + 10 * Math.sin(t * 1.1 + it.wave), grow(small, it.size, u), it.kind, it.turn * u + 0.05 * Math.sin(t + it.wave), skyPiece);
    }
    const BIG = [[330, 420, 400, -0.07, 0], [850, 372, 440, 0.03, 1], [1350, 430, 400, 0.08, 2]];
    BIG.forEach(([x, y, size, turn, kind], i) => {
      const u = q4(lin(when.dozens + 0.1 + 0.14 * i, when.dozens + 1.15 + 0.14 * i, t));
      if (u <= 0) return;
      const [px, py, small] = fly({ pane: FOUND[300 + i * 9] }, u);
      nameless(ctx, mix(px, x, u) + 5 * Math.sin(t * 0.8 + i * 2), mix(py, y, u) + 7 * Math.sin(t * 1.0 + i), grow(small, size, u), kind, turn * u);
    });
    // your pen above the empty field: it comes close, and does not know what to write
    const h = s2(lin(when.fit - 0.1, when.fit + 0.75, t));
    if (h > 0) {
      const think = kf(t, [[when.fit + 0.7, 0], [when.name, 1, s2], [when.end + 0.5, 0.2, s2]]);
      const [x, y] = [mix(1960, 1566, h) + 10 * think, mix(1130, 742, h) - 22 * think + 4 * Math.sin(t * 2.3)];
      pencilHand(ctx, x, y, t);
    }
  }
}
/** Your hand with a pen, its tip up to the left */
function pencilHand(ctx, x, y, t) {
  const options = { look: WHO.you.look, pose: POSE.fine, yaw: 118, pitch: 4, roll: -58, elbow: [x + 620, y + 360], l: 0.9, r: 0.3, t };
  const { index, thumb } = handAt(x, y, 430, options);
  const [px, py] = [(index[0] + thumb[0]) / 2, (index[1] + thumb[1]) / 2];
  hand(ctx, x, y, 430, { ...options, only: 'behind' });
  ctx.save(); ctx.translate(px, py); ctx.rotate(0.52);
  form(ctx, limb([[-96, 0], [230, 0]], [9.5, 9.5], 6), '#2c3a86', sh(0, -13, 0, 4, '#c4d2ff', 0.8), sh(0, 13, 0, 0, '#0c1032', 0.7));
  form(ctx, [[-96, -9], [-138, 0], [-96, 9]], '#f0e4c6', sh(0, 10, 0, 0, '#8d7452', 0.7)); form(ctx, [[-126, -3], [-140, 0], [-126, 3]], '#141a40');
  ctx.restore();
  hand(ctx, x, y, 430, { ...options, only: 'before' });
}
/** The church while the camera flies: the same stones, painted live and without joints */
function stoneLive(ctx, cam) {
  cam.face(ctx, [[-16, 0, 0], [16, 0, 0], [16, 20, 0], [-16, 20, 0]], '#1a2560');
  cam.face(ctx, [[-16, 0, 0], [16, 0, 0], [16, 0, 13], [-16, 0, 13]], '#1d2a68', cam.sh([1, 0, 1], [1, 0, 12], '#5f78cc', 0.5));
  for (let i = -14; i < 15; i++) cam.face(ctx, [[i * 1.1, 0, 0], [i * 1.1 + 0.035, 0, 0], [i * 1.1 + 0.035, 0, 13], [i * 1.1, 0, 13]], '#0f1646');
  for (let i = 0; i < 12; i++) cam.face(ctx, [[-16, 0, i * 1.1], [16, 0, i * 1.1], [16, 0, i * 1.1 + 0.04], [-16, 0, i * 1.1 + 0.04]], '#0f1646');
  const mx = WIN.x0 + WIDE / 2;
  const [w, h, base] = [WIDE / 2 + 0.5, TALL * 0.36 + 0.5, WIN.y0 + TALL * 0.64];
  const side = Array.from({ length: 21 }, (_, i) => { const y = i / 20; return [mx + (2 * Math.sqrt(1 - 0.75 * y * y) - 1) * w, base + y * h, 0.02]; });
  cam.face(ctx, [[mx + w, WIN.y0 - 0.5, 0.02], ...side, ...side.map(([x, y, z]) => [2 * mx - x, y, z]).reverse(), [mx - w, WIN.y0 - 0.5, 0.02]], '#0c1136');
}
/** 1.40 ⇒ 1.41: the picture on the screen falls into panes, we go through it and stand in front of a window of thousands */
export const intoThePanes = way(0.5, 1.45, (ctx, u, { t, s, next }) => {
  const { x, y, size } = SCREEN;
  const [cx, cy] = [x + size / 2, y + size / 2];
  // the screen is COLS panes wide; at the change over the same panes fill the frame
  const full = camera(UPON).put([UPON.at[0] + PANE, UPON.at[1], 0])[0] - W / 2; // px per pane
  const k = full / (size / COLS);
  if (u < 0.42) {
    const v = u / 0.42;
    placed(ctx, (c) => livingRoom(c, t, roomTimes(s), { split: lin(0, 0.7, v) }), grow(1.035, k, v * v), [cx, cy], [mix(cx, W / 2, v * v), mix(cy, H / 2, v * v)]);
  } else {
    const v = (u - 0.42) / 0.58;
    const w = 1 - (1 - v) ** 2.6;
    const when = windowTimes(next);
    greatWindow(ctx, t, when, { pose: between(UPON, FAR, w), crisp: 1 - lin(0.3, 0.6, v), person: v > 0.3 ? 1 : 0 });
  }
});
