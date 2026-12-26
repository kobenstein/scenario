// 2.02 · A round light lies on bare skin, and in it a dark spot turns into letters. Then we go back and see whose shoulder that is: one single person under a skin doctor's lamp, and the lamp is the machine.
import {
  blob, circlePts, clamp, dress, form, glide, H, halo, limb, lin, mix, mixHex, orb, orbIn, P, rgba, scaled, sh, type, unit, W, xo,
} from '../../../../bausatz/index.mjs';
import { headF } from '../../../../bausatz/person-parts.mjs';
import { turbine } from './machine.mjs';
import { smooth, through, timesOf } from './passage.mjs';
import { ampouleInPlane } from './s2_take.mjs';
import { letterAt } from './s2_tape.mjs';

const TURN = 2 * Math.PI;
/** Somebody who is examined: a lavender gown, dark hair in a bun. The same person lights up in the crowd (2.03) */
export const PATIENT = dress(['#a79be2', '#f1ecff', '#4a3f98'], 'tan', { hair: '#24163a', jaw: 0.92 });
/** Middle of the nape, size of the person, and the spot on the shoulder, on the screen when we have gone back */
const NAPE = [1286, 590];
const LIFE = 0.83;
const ON_BACK = [-262, 196]; // the spot, seen from the nape
export const SPOT = [NAPE[0] + LIFE * ON_BACK[0], NAPE[1] + LIFE * ON_BACK[1]];
/** The first look, close to the skin: where the spot lies then, and how much larger everything is */
const CLOSE = { x: 960, y: 548, near: 4.3 };
const LIGHT = [128, 222]; // radius of the round light, first and when we have gone back: the lamp opens
const TUMOR = 60; // measure for the size of the spot
const DARK = '#1c0f45'; // skin and cloth outside of the light

/** When what happens in 2.02: letter(i) = letter i is read, one row with "reads" and one with "tumor", back = we go back from the skin, leave = the letters go away as a tape */
export function skinPlan(s) {
  const row = timesOf(s, '2.02', '2.03');
  const rows = [row.w('reads') + 0.12, row.w('tumor') + 0.24];
  return { a: row.a, letter: (i) => rows[Math.floor(i / 4)] + 0.085 * (i % 4), back: [row.w('one') - 0.12, row.w('person') + 0.22], leave: row.w('person') + 0.25, end: row.b };
}

function room(ctx, t) {
  form(ctx, (c) => c.rect(-80, -80, W + 260, H + 160), '#5a4fa8', sh(W + 60, H, 560, 200, '#1a1350', 0.96), sh(-60, H + 60, 260, 480, '#1a1350', 0.85));
  form(ctx, (c) => c.roundRect(-110, -90, 610, 760, 18), '#cfc6f4', sh(500, 700, 60, 120, '#7d70c6', 0.9), sh(-110, -90, 300, 420, '#fff6ea', 0.85)); // a frosted window, milky light behind it
  for (const x of [84, 290]) form(ctx, (c) => c.rect(x, -90, 15, 760), '#6b60b6', sh(x + 15, 0, x, 0, '#41378c', 0.8));
  form(ctx, (c) => c.rect(-110, 300, 610, 14), '#6b60b6', sh(0, 314, 0, 300, '#41378c', 0.8));
  form(ctx, (c) => c.rect(-110, 668, 650, 26), '#8478cc', sh(0, 694, 0, 672, '#352b7e', 0.9));
  for (let i = 0; i < 9; i++) { // the curtain on its rail, in shadow, darker to the right
    const x = 1610 + i * 62 + 5 * Math.sin(t * 0.5 + i);
    const far = clamp((i - 2) / 5);
    form(ctx, (c) => blob(c, [[x, -80, 1], [x + 74, -80, 1], [x + 66 + 8 * Math.sin(i), 520], [x + 82, H + 80, 1], [x - 10, H + 80, 1], [x + 4, 500]], { k: 0.4 }), mixHex('#2a2070', '#0b0c36', far), sh(x + 78, 0, x + 24, 0, '#0b0c36', 0.95), sh(x - 6, 0, x + 26, 0, '#5b4fae', 0.7 * (1 - far)));
  }
}

const mirrored = (half) => [...half, ...half.toReversed().map(([x, y, ...rest]) => [-x, y, ...rest])];
const BACK = mirrored([[62, -205, 1], [64, -110], [112, -34], [246, 26], [372, 88], [456, 190], [492, 340], [506, 540], [512, 900, 1]]);
/** A small bow, (x, y) = its knot, k = its size */
function bow(c, x, y, k, t, [cloth, lit, dark]) {
  const swing = 3 * Math.sin(t * 1.7);
  form(c, limb([[x, y], [x - 16 * k, y + 52 * k], [x - 30 * k + swing, y + 128 * k]], [7 * k, 9 * k, 10 * k]), mixHex(cloth, lit, 0.45), sh(x + 6 * k, 0, x - 30 * k, 0, dark, 0.5));
  form(c, limb([[x, y], [x + 20 * k, y + 46 * k], [x + 26 * k + swing, y + 106 * k]], [7 * k, 9 * k, 10 * k]), mixHex(cloth, lit, 0.35), sh(x + 40 * k, 0, x, 0, dark, 0.7));
  for (const side of [-1, 1]) {
    const loop = [[x, y - 4 * k, 1], [x + side * 40 * k, y - 34 * k], [x + side * 74 * k, y - 22 * k], [x + side * 70 * k, y + 14 * k], [x + side * 34 * k, y + 18 * k]];
    form(c, (q) => blob(q, loop, { k: 0.5 }), mixHex(cloth, lit, 0.55), sh(x, y + 22 * k, x + side * 50 * k, y - 26 * k, dark, 0.75), sh(x + side * 80 * k, y - 30 * k, x + side * 30 * k, y, lit, 0.6));
    form(c, limb([[x + side * 22 * k, y - 8 * k], [x + side * 56 * k, y - 8 * k]], [1.5 * k, 5 * k]), rgba(dark, 0.55));
  }
  form(c, (q) => q.ellipse(x, y, 13 * k, 15 * k, 0, 0, 7), mixHex(cloth, lit, 0.7), sh(x + 12 * k, y + 12 * k, x - 4 * k, y - 4 * k, dark, 0.8));
}

/** They breathe, and the spot moves with them: px down */
const breathing = (t) => 3 * Math.sin(t * 1.7);
/** The round light on whatever it falls on, as the last step of form(), measured from the nape: outside of it lies the dark, inside turn the pale shadows of the blades. r = its radius on the screen, dark 0..1 */
const roundLight = (t, r, dark) => (c) => {
  const [x, y] = ON_BACK;
  const wide = r / LIFE;
  form(c, (q) => q.arc(x, y, wide, 0, TURN), null, orb(x, y, 1.02 * wide, '#ffe9cf', 0.5), (q) => {
    for (let i = 0; i < 9; i++) {
      const at = (share, more) => { const angle = 1.2 * t + (i / 9) * TURN + more + 0.5 * (1 - share); return [x + share * wide * Math.cos(angle), y + share * wide * Math.sin(angle)]; };
      form(q, [at(0.5, 0.05), at(0.75, 0), at(1.05, 0), at(1.05, 0.3), at(0.75, 0.22)], rgba('#7a4a78', 0.11));
    }
  }, orbIn(x, y, wide, DARK, dark, 14));
  const hole = wide - (0.6 * dark ** 3) / unit(); // two half clear edges in one line would show as a bright hairline
  form(c, (q) => { q.rect(-1200, -900, 2400, 2400); q.moveTo(x + hole, y); q.arc(x, y, hole, 0, TURN, true); q.closePath(); }, rgba(DARK, dark));
};

/** Their back with one bare shoulder. Everything in here is measured from the nape. light = roundLight(…) */
function person(ctx, t, light) {
  const [skin, bright, deep] = PATIENT.skin;
  const [cloth, lit, dark] = PATIENT.coat;
  const breath = Math.sin(t * 1.7);
  scaled(ctx, NAPE[0], NAPE[1] + breathing(t), LIFE, (q) => {
    form(q, (c) => blob(c, BACK), skin,
      sh(470, 260, 60, 60, deep, 0.95), sh(0, 820, 0, 330, deep, 0.7),
      orb(-290, 176, 330, bright, 0.95),
      (c) => form(c, (o) => blob(o, [[-10, -60], [12, -60], [18, 220], [8, 560], [-14, 560], [-16, 200]]), null, sh(22, 0, -16, 0, deep, 0.7)), // the spine
      (c) => form(c, (o) => blob(o, [[-96, 96], [-60, 260], [-120, 400], [-150, 300], [-140, 170]]), null, sh(-60, 260, -150, 250, deep, 0.65)), // the edge of the shoulder blade
      (c) => form(c, (o) => blob(o, [[-392, 300], [-362, 430], [-372, 640], [-392, 640], [-398, 420]]), null, sh(-355, 0, -400, 0, deep, 0.8)), // where the arm lies against it
      sh(-520, 260, -440, 240, '#dff6ff', 0.5), light);
    // the gown has slid from the left shoulder
    const hem = [[92, -52], [74, 74], [-12, 240], [-172, 358], [-350, 414], [-512, 400]];
    const gown = (c) => blob(c, [[92, -52, 1], ...hem.slice(1, -1), [-512, 400], [-532, 452], [-536, 600], [-552, 760], [-556, 930, 1], [560, 930, 1], [544, 560], [518, 330], [474, 176], [384, 74], [250, 8], [142, -40]], { k: 0.42 });
    form(q, (c) => blob(c, [[84, -36, 1], ...hem.slice(1, -1).map(([x, y]) => [x - 14, y - 26]), [-504, 372, 1], [-500, 520, 1], [60, 400], [160, 40]]), rgba('#5a2a3a', 0.5)); // its shadow on the skin
    form(q, gown, cloth, sh(560, 420, 40, 160, dark, 0.98), sh(0, 900, 0, 420, dark, 0.8), sh(-560, 420, -240, 560, lit, 0.95),
      ...[[[96, 60], [150, 330], [110, 620], [170, 940]], [[-60, 330], [30, 500], [-6, 700], [40, 940]], [[-250, 410], [-190, 580], [-240, 760], [-200, 940]], [[-420, 430], [-390, 600], [-420, 800], [-400, 940]], [[330, 100], [300, 330], [360, 600], [330, 940]]]
        .map((line, i) => (c) => form(c, limb(line, [5, 26, 34, 40]), null, sh(line[1][0] + 44, 0, line[1][0] - 30, 0, dark, 0.75 - 0.08 * i))),
      (c) => form(c, limb(hem, [15, 17, 18, 18, 18, 18]), mixHex(cloth, lit, 0.55), sh(-540, 420, -60, 250, lit, 0.9), sh(120, 0, 40, 0, dark, 0.4)), light);
    bow(q, 150, 30, 0.86, t, PATIENT.coat);
    const plain = { ...PATIENT, skin: [skin, bright, mixHex(skin, deep, 0.42)] }; // the neck goes over into the back without an edge
    scaled(q, 4 + 3 * Math.sin(t * 0.6), -258 + 2 * breath, 2.62, (c) => headF(c, plain, 'bun', 0.08 * Math.sin(t * 0.5) - 0.25, -0.35, { l: 1, r: 0.15, back: 1 }), 0.02);
  });
}

/** Where letter i stands in its row, sideways from the middle of the spot, in measures of the spot */
const beside = (i) => ((i % 4) - 1.5) / 2.5;
/** The spot on the skin and what can be read in it. r = measure for its size, there(i) 0..1 = how much of letter i has been read */
function tumor(ctx, x, y, r, t, there) {
  const edge = (grow) => Array.from({ length: 22 }, (_, i) => {
    const angle = (i / 22) * TURN;
    const far = grow * r * (0.86 + 0.045 * Math.sin(3 * angle + 1) + 0.03 * Math.sin(5 * angle) + 0.01 * Math.sin(t * 1.4 + 7 * angle));
    return [x + 1.12 * far * Math.cos(angle), y + 0.9 * far * Math.sin(angle)];
  });
  form(ctx, (q) => blob(q, edge(1.24)), null, orb(x, y, 1.3 * r, '#c4695a', 0.9, 0.7)); // the skin around it is red
  form(ctx, (q) => blob(q, edge(1.05)), '#8a3a48');
  form(ctx, (q) => blob(q, edge(1)), '#3d1540', orb(x - 0.2 * r, y - 0.25 * r, 0.8 * r, '#6d2f58', 0.8), sh(x, y + r, x, y + 0.2 * r, '#1d0a2b', 0.85));
  for (let i = 0; i < 8; i++) {
    const a = there(i);
    const [lx, ly] = [x + beside(i) * r, y + (i < 4 ? -0.08 : 0.4) * r];
    if (a > 0) type(ctx, letterAt(i), lx, ly, { size: 0.43 * r, font: 'sans', weight: 800, color: mixHex(P.c0, P.c1, clamp(1.4 - 1.4 * a)), align: 'center', a: clamp(a * 1.5) });
    if (a < 1) form(ctx, circlePts(lx, ly - 0.13 * r, 0.03 * r, 12), rgba('#c98a9a', 0.6 * (1 - a))); // before it is read there is only a grain
  }
}
/** A line of light runs over the round light and reads what lies in it: fast to the spot, slowly over its letters, and fast away. It goes once for each row, and each letter is there as soon as the line has passed it */
function reading(ctx, x, y, r, t, p) {
  for (const row of [0, 4]) {
    const [first, last] = [p.letter(row), p.letter(row + 3)];
    if (t <= first - 0.17 || t >= last + 0.17) continue;
    const at = glide(t, [[first - 0.17, -1.02 * r], [first, beside(0) * TUMOR], [last, beside(3) * TUMOR], [last + 0.17, 1.02 * r]]);
    const line = x + at;
    form(ctx, (q) => q.arc(x, y, r, 0, TURN), null, (q) => {
      form(q, (o) => o.rect(line - 0.5 * r, y - r, 0.5 * r, 2 * r), null, sh(line, 0, line - 0.45 * r, 0, P.c1, 0.6 * (1 - smooth(0.45, 1, at / r))));
      form(q, (o) => o.rect(line - 0.011 * r, y - r, 0.022 * r, 2 * r), P.c0);
    });
  }
}

/** Where we are: { x, y } = the place of the spot on the screen, r = how much larger everything is than when we have gone back, back 0..1 */
function view(t, p) {
  const back = smooth(...p.back, t);
  const nearer = CLOSE.near * (1 + 0.06 * lin(p.a - 0.4, p.back[0] + 0.3, t));
  return { x: mix(CLOSE.x, SPOT[0], back), y: mix(CLOSE.y, SPOT[1], back), r: Math.exp(mix(Math.log(nearer), 0, back)), back };
}

/** 2.02 */
export function skinPicture(ctx, t, s) {
  const p = skinPlan(s);
  const now = view(t, p);
  const { back } = now;
  through(ctx, { x: SPOT[0], y: SPOT[1], r: 1 }, now, (c) => {
    const [x, y] = [SPOT[0], SPOT[1] + breathing(t)];
    const r = mix(...LIGHT, back);
    room(c, t);
    if (back < 1) form(c, (q) => q.rect(-80, -80, W + 260, H + 160), rgba(DARK, 0.66 * (1 - back)));
    person(c, t, roundLight(t, r, mix(0.78, 0.42, back)));
    const [lampX, lampY] = [548 + 6 * Math.sin(t * 0.8), 306 + 5 * Math.sin(t * 0.63)];
    const [ax, ay] = [(x - lampX) / Math.hypot(x - lampX, y - lampY), (y - lampY) / Math.hypot(x - lampX, y - lampY)];
    form(c, [[lampX + 200 * ay, lampY - 200 * ax], [x + r * ay, y - r * ax], [x - r * ay, y + r * ax], [lampX - 200 * ay, lampY + 200 * ax]], null, sh(lampX, lampY, x - 0.72 * r * ax, y - 0.72 * r * ay, '#c9f3ff', 0.55 * back)); // its light in the air
    const read = (i) => xo(lin(p.letter(i) - 0.01, p.letter(i) + 0.12, t));
    const left = (i) => clamp((p.leave + 0.02 + 0.045 * (7 - i) - t) / 0.09); // later they leave as a tape, the last one first
    tumor(c, x, y, TUMOR, t, (i) => read(i) * left(i));
    reading(c, x, y, r, t, p);
    if (back <= 0) return;
    form(c, limb([[-90, 30], [150, 92], [330, 60]], [34, 31, 28]), '#1b1552', sh(100, 150, 100, 70, '#0c0833', 0.9), sh(100, 20, 100, 66, P.c2, 0.7));
    form(c, limb([[330, 60], [430, 150], [lampX - 60, lampY - 30]], [27, 24, 22]), '#1b1552', sh(400, 210, 430, 130, '#0c0833', 0.9), sh(470, 70, 430, 130, P.c2, 0.7));
    form(c, circlePts(330, 60, 44, 40), '#2b2476', sh(370, 100, 310, 40, '#0c0833', 0.9), sh(290, 20, 330, 60, P.c1, 0.7));
    turbine(c, lampX, lampY, 262, { turn: 1.2 * t, blur: 0.55, squash: 0.72, lean: 0.56, deep: 46, lit: 1, glow: 1 });
    // dark things in front of us
    form(c, (q) => { q.roundRect(-90, 948, 560, 34, 14); q.rect(70, 976, 26, 200); q.rect(330, 976, 26, 200); }, '#120c3d', sh(0, 944, 0, 960, P.c2, 0.6));
    form(c, (q) => { q.roundRect(60, 822, 92, 130, 16); q.roundRect(86, 796, 40, 30, 6); q.roundRect(190, 866, 74, 86, 12); q.roundRect(300, 846, 60, 106, 12); q.roundRect(312, 822, 36, 28, 5); }, '#1a1250', sh(150, 0, 60, 0, '#0c0833', 0.6), sh(0, 780, 0, 870, P.c3, 0.55));
  });
}

/** 2.01 → 2.02: the golden glow of the ampoule grows into a round light, and the round light lies on bare skin */
export const glowIsALamp = {
  k: 'fn',
  lead: 0.32,
  dur: 1.02,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const from = ampouleInPlane(t, s);
    const now = view(t, skinPlan(s));
    const opened = smooth(0.42, 1, u);
    const grown = smooth(0, 0.5, u);
    const [x, y] = [mix(from.x, now.x, grown), mix(from.y, now.y, grown)];
    const light = mix(0.12 * from.h, now.r * LIGHT[0], grown); // the golden light ends exactly where the round light of the lamp ends
    const r = mix(light, 1300, opened ** 1.7);
    const warm = 1 - smooth(0.42, 0.86, u);
    before(ctx);
    if (grown > 0) form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), rgba('#0b0c36', 0.62 * smooth(0.3, 0.6, u))); // round the lamp it gets dark
    halo(ctx, x, y, light * 1.7, '#ff9f45', 0.8 * warm * grown, { grain: 0.3 });
    if (u > 0.3) {
      ctx.save();
      ctx.globalAlpha *= smooth(0.3, 0.42, u); // it is covered by the light when it comes
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 7);
      ctx.clip();
      after(ctx);
      ctx.restore();
    }
    if (warm > 0) form(ctx, circlePts(x, y, light * 1.14, 72), null, orb(x, y, light * 1.14, '#f0b05e', Math.min(1, 1.3 * warm) * smooth(0.01, 0.2, u), 0.22), orb(x, y, light * 0.95, '#ffe9b4', 0.95 * warm * smooth(0.01, 0.2, u), 0.9));
    return undefined;
  },
};
