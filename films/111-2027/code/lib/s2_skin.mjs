// 2.02 · A skin doctor's lamp, and the lamp is the machine. Somebody sits with their back to us, one shoulder bare. In the light, behind the glass, the dark spot turns into letters.
import {
  blob, circlePts, clamp, dress, form, H, halo, limb, lin, mix, mixHex, orb, P, rgba, s2, scaled, sh, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { headF } from '../../../../bausatz/person-parts.mjs';
import { turbine } from './machine.mjs';
import { smooth, timesOf } from './passage.mjs';
import { letterAt } from './s2_tape.mjs';

/** Somebody who is examined: a lavender gown, dark hair in a bun. The same person lights up in the crowd (2.03) */
export const PATIENT = dress(['#a79be2', '#f1ecff', '#4a3f98'], 'tan', { hair: '#24163a', jaw: 0.92 });
/** Middle of the nape, the spot on the shoulder and the resting place of the glass over it, on the screen */
const NAPE = [1300, 430];
export const SPOT = [1042, 634];
const GLASS = 196;

/** When what happens in 2.02 */
export function skinPlan(s) {
  const row = s.id === '2.02' ? s : timesOf(s, '2.02', '2.03');
  const read = row.w('reads') + 0.06;
  return { a: row.a, glass: read - 0.62, over: read, letter: (i) => read + 0.16 + i * 0.205, end: row.b };
}

function room(ctx, t) {
  form(ctx, (c) => c.rect(-80, -80, W + 160, H + 160), '#5a4fa8', sh(W + 60, H, 560, 200, '#1a1350', 0.96), sh(-60, H + 60, 260, 480, '#1a1350', 0.85));
  form(ctx, (c) => c.roundRect(-110, -90, 610, 760, 18), '#cfc6f4', sh(500, 700, 60, 120, '#7d70c6', 0.9), sh(-110, -90, 300, 420, '#fff6ea', 0.85)); // a frosted window, milky light behind it
  for (const x of [84, 290]) form(ctx, (c) => c.rect(x, -90, 15, 760), '#6b60b6', sh(x + 15, 0, x, 0, '#41378c', 0.8));
  form(ctx, (c) => c.rect(-110, 300, 610, 14), '#6b60b6', sh(0, 314, 0, 300, '#41378c', 0.8));
  form(ctx, (c) => c.rect(-110, 668, 650, 26), '#8478cc', sh(0, 694, 0, 672, '#352b7e', 0.9));
  for (let i = 0; i < 7; i++) { // the curtain on its rail, in shadow
    const x = 1610 + i * 62 + 5 * Math.sin(t * 0.5 + i);
    form(ctx, (c) => blob(c, [[x, -80, 1], [x + 74, -80, 1], [x + 66 + 8 * Math.sin(i), 520], [x + 82, H + 80, 1], [x - 10, H + 80, 1], [x + 4, 500]], { k: 0.4 }), '#2a2070', sh(x + 78, 0, x + 24, 0, '#0f0a3a', 0.95), sh(x - 6, 0, x + 26, 0, '#5b4fae', 0.7));
  }
}

const mirrored = (half) => [...half, ...half.toReversed().map(([x, y, ...rest]) => [-x, y, ...rest])];
const BACK = mirrored([[62, -205, 1], [64, -110], [112, -34], [246, 26], [372, 88], [456, 190], [492, 340], [506, 540], [512, 800, 1]]);
/** Their back with one bare shoulder, origin in the nape, px. warm 0..1 = the light of the ampoule that is still on it */
function person(ctx, t) {
  const [skin, bright, deep] = PATIENT.skin;
  const [cloth, lit, dark] = PATIENT.coat;
  const breath = Math.sin(t * 1.7);
  ctx.save();
  ctx.translate(NAPE[0], NAPE[1] + 3 * breath);
  form(ctx, (c) => blob(c, BACK), skin,
    sh(470, 260, 60, 60, deep, 0.95), sh(0, 820, 0, 330, deep, 0.7),
    orb(-290, 176, 330, bright, 0.95),
    (c) => form(c, (q) => blob(q, [[-10, -60], [12, -60], [18, 220], [8, 560], [-14, 560], [-16, 200]]), null, sh(22, 0, -16, 0, deep, 0.75)), // the spine
    (c) => form(c, (q) => blob(q, [[-96, 96], [-60, 260], [-120, 400], [-150, 300], [-140, 170]]), null, sh(-60, 260, -150, 250, deep, 0.7)), // the edge of the shoulder blade
    (c) => form(c, (q) => blob(q, [[-392, 300], [-362, 430], [-372, 640], [-392, 640], [-398, 420]]), null, sh(-355, 0, -400, 0, deep, 0.85)), // where the arm lies against it
    sh(-520, 260, -440, 240, '#dff6ff', 0.5));
  form(ctx, (c) => c.ellipse(SPOT[0] - NAPE[0], SPOT[1] - NAPE[1], 22, 19, 0.4, 0, 7), '#46193f', sh(-240, 226, -258, 200, '#7d3a4c', 0.8)); // the spot
  // the gown has slid from the left shoulder
  const hem = [[84, -62], [70, 70], [-16, 236], [-176, 356], [-352, 410], [-524, 398]];
  const gown = (c) => blob(c, [[84, -62, 1], ...hem.slice(1, -1), [-530, 396, 1], [-548, 560], [-560, 830, 1], [560, 830, 1], [536, 540], [514, 330], [470, 176], [380, 74], [246, 8], [132, -44]], { k: 0.42 });
  form(ctx, (c) => blob(c, [[84, -46, 1], ...hem.slice(1, -1).map(([x, y]) => [x - 12, y + 26]), [-524, 420, 1], [-500, 520, 1], [60, 400], [160, 40]]), rgba('#3a1a38', 0.55)); // its shadow on the skin
  form(ctx, gown, cloth, sh(560, 420, 40, 160, dark, 0.98), sh(0, 830, 0, 420, dark, 0.85), sh(-560, 420, -260, 560, lit, 0.95),
    ...[[[60, 120], [120, 320], [90, 560], [150, 820]], [[-80, 320], [10, 480], [-20, 660], [40, 830]], [[-300, 420], [-220, 560], [-250, 700], [-190, 830]], [[330, 90], [300, 300], [350, 520], [330, 830]]].map((line, i) => (c) => form(c, limb(line, [4, 20, 24, 10]), null, sh(line[1][0] + 30, 0, line[1][0] - 24, 0, dark, 0.8 - 0.1 * i))),
    (c) => form(c, limb(hem, [16, 17, 18, 18, 17, 16]), mixHex(cloth, lit, 0.5), sh(-540, 420, -60, 250, lit, 0.9)));
  for (const [x, y, long, lean] of [[112, 20, 148, 0.1], [136, 26, 116, -0.22]]) form(ctx, limb([[x, y], [x + 10 + 26 * lean, y + long * 0.5], [x + 60 * lean + 3 * breath, y + long]], [6, 7, 5]), lit, sh(x + 14, 0, x - 6, 0, dark, 0.8)); // the ribbons that tie it
  form(ctx, circlePts(122, 18, 13, 20), lit, sh(134, 30, 112, 8, dark, 0.8));
  scaled(ctx, 4 + 3 * Math.sin(t * 0.6), -262 + 2 * breath, 2.75, (c) => headF(c, PATIENT, 'bun', 0.08 * Math.sin(t * 0.5) - 0.25, -0.35, { l: 1, r: 0.15, back: 1 }), 0.02);
  ctx.restore();
}

/** What is written in the spot, seen through the glass: r = radius of the glass, there(i) 0..1 = how much of letter i has been read, scan 0..1 = the line of light on its way */
export function spotUnderGlass(ctx, x, y, r, t, there, scan) {
  const [, bright, deep] = PATIENT.skin;
  form(ctx, circlePts(x, y, r, 72), '#f3c397', orb(x - 0.2 * r, y - 0.3 * r, 1.15 * r, '#fff1da', 0.9), sh(x + r, y + r, x + 0.2 * r, y + 0.1 * r, deep, 0.5), (c) => {
    const edge = Array.from({ length: 22 }, (_, i) => {
      const angle = (i / 22) * 2 * Math.PI;
      const far = r * (0.735 + 0.045 * Math.sin(3 * angle + 1) + 0.03 * Math.sin(5 * angle) + 0.018 * Math.sin(t * 1.4 + 7 * angle));
      return [x + 1.08 * far * Math.cos(angle), y + 0.93 * far * Math.sin(angle)];
    });
    form(c, (q) => blob(q, edge.map(([px, py]) => [x + (px - x) * 1.07, y + (py - y) * 1.07])), rgba('#a5523f', 0.65));
    form(c, (q) => blob(q, edge), '#3d1540', orb(x - 0.2 * r, y - 0.25 * r, 0.75 * r, '#6d2f58', 0.8), sh(x, y + r, x, y + 0.2 * r, '#1d0a2b', 0.85));
    for (let i = 0; i < 8; i++) {
      const a = there(i);
      const [lx, ly] = [x + (((i % 4) - 1.5) * r) / 2.72, y + (i < 4 ? -0.07 : 0.4) * r];
      if (a > 0) type(c, letterAt(i), lx, ly, { size: 0.4 * r, font: 'sans', weight: 800, color: mixHex(P.c0, P.c1, clamp(1.4 - 1.4 * a)), align: 'center', a: clamp(a * 1.5) });
      else form(c, circlePts(lx, ly - 0.13 * r, 0.03 * r, 12), rgba('#a86a80', 0.6)); // before it is read there is only a grain
    }
    if (scan > 0 && scan < 1) {
      const line = x + mix(-1, 1, scan) * r;
      form(c, (q) => q.rect(line - 0.5 * r, y - r, 0.5 * r, 2 * r), null, sh(line, 0, line - 0.5 * r, 0, P.c1, 0.55));
      form(c, (q) => q.rect(line - 3, y - r, 6, 2 * r), P.c0);
    }
  });
}

/** The glass with its bright rim and its handle to the lamp. (x, y) = its middle, inside(ctx) draws what is seen through it */
function glass(ctx, x, y, r, [fromX, fromY], inside) {
  form(ctx, limb([[fromX, fromY], [mix(fromX, x, 0.55), mix(fromY, y, 0.42) - 40], [x - 0.72 * r, y - 0.74 * r]], [20, 17, 15]), '#1d6f8d', sh(fromX, fromY + 60, fromX + 40, fromY - 30, P.c5, 0.85), sh(fromX + 30, fromY - 60, fromX, fromY, P.c1, 0.6));
  form(ctx, circlePts(x + 16, y + 26, r + 20, 72), rgba('#3a1a38', 0.5)); // its shadow on the skin
  inside(ctx);
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r + 20, 0, 7);
  ctx.arc(x, y, r - 3, 0, 7, true);
  ctx.closePath();
  ctx.restore();
  form(ctx, (c) => { c.arc(x, y, r + 20, 0, 7); c.closePath(); c.moveTo(x + r - 2, y); c.arc(x, y, r - 2, 7, 0, true); c.closePath(); }, '#1f9cc0', sh(x + r, y + r, x - 0.2 * r, y - 0.3 * r, P.c5, 0.9), sh(x - r, y - r, x + 0.1 * r, y, P.c0, 0.95));
  form(ctx, limb(Array.from({ length: 12 }, (_, i) => { const a = 3.55 + i * 0.075; return [x + 0.86 * r * Math.cos(a), y + 0.86 * r * Math.sin(a)]; }), Array.from({ length: 12 }, (_, i) => 0.5 + 9 * Math.sin((i / 11) * Math.PI))), rgba('#ffffff', 0.85));
}

/** The room of 2.02 without what the camera does: used by the picture itself and by the way out of it. hidden 0..1 = letters that have already left the spot */
export function skinRoom(ctx, t, p, { gone = 0 } = {}) {
  room(ctx, t);
  const [lampX, lampY] = [566 + 6 * Math.sin(t * 0.8), 286 + 5 * Math.sin(t * 0.63)];
  person(ctx, t);
  // the light between lamp and shoulder
  const [gx, gy] = [mix(420, SPOT[0], smooth(p.glass, p.over + 0.08, t)) + 3 * Math.sin(t * 1.1), mix(470, SPOT[1], smooth(p.glass, p.over + 0.08, t)) + 3 * Math.sin(t * 0.9)];
  halo(ctx, SPOT[0], SPOT[1], 520, P.c1, 0.5, { grain: 0.45 });
  form(ctx, [[lampX - 40, lampY - 170], [lampX + 150, lampY + 190], [SPOT[0] - 120, SPOT[1] + 250], [SPOT[0] + 170, SPOT[1] - 210]], null, sh(lampX, lampY, SPOT[0] - 60, SPOT[1] - 60, '#c9f3ff', 0.5));
  form(ctx, limb([[-90, 30], [150, 92], [330, 60]], [34, 31, 28]), '#1b1552', sh(100, 150, 100, 70, '#0c0833', 0.9), sh(100, 20, 100, 66, P.c2, 0.7));
  form(ctx, limb([[330, 60], [430, 150], [lampX - 60, lampY - 30]], [27, 24, 22]), '#1b1552', sh(400, 210, 430, 130, '#0c0833', 0.9), sh(470, 70, 430, 130, P.c2, 0.7));
  form(ctx, circlePts(330, 60, 44, 40), '#2b2476', sh(370, 100, 310, 40, '#0c0833', 0.9), sh(290, 20, 330, 60, P.c1, 0.7));
  turbine(ctx, lampX, lampY, 262, { turn: 1.2 * t, blur: 0.55, squash: 0.72, lean: 0.56, deep: 46, lit: 1, glow: 1 });
  const read = (i) => xo(lin(p.letter(i), p.letter(i) + 0.22, t));
  const passed = lin(p.letter(0) - 0.12, p.letter(7) + 0.12, t);
  glass(ctx, gx, gy, GLASS, [lampX + 120, lampY + 116], (c) => spotUnderGlass(c, gx, gy, GLASS, t, (i) => read(i) * (1 - clamp(gone * 8 - i)), (passed * 2) % 1.0001));
  // dark things in front of us
  form(ctx, (c) => { c.roundRect(-90, 948, 560, 34, 14); c.rect(70, 976, 26, 200); c.rect(330, 976, 26, 200); }, '#120c3d', sh(0, 944, 0, 960, P.c2, 0.6));
  form(ctx, (c) => { c.roundRect(60, 822, 92, 130, 16); c.roundRect(86, 796, 40, 30, 6); c.roundRect(190, 866, 74, 86, 12); c.roundRect(300, 846, 60, 106, 12); c.roundRect(312, 822, 36, 28, 5); }, '#1a1250', sh(150, 0, 60, 0, '#0c0833', 0.6), sh(0, 780, 0, 870, P.c3, 0.55));
}

/** 2.02 */
export function skinPicture(ctx, t, s) {
  const p = skinPlan(s);
  const near = 1 + 0.075 * s2(lin(p.a - 0.6, p.end + 0.6, t));
  ctx.save();
  ctx.translate(SPOT[0], SPOT[1]);
  ctx.scale(near, near);
  ctx.translate(-SPOT[0], -SPOT[1]);
  skinRoom(ctx, t, p);
  ctx.restore();
}
