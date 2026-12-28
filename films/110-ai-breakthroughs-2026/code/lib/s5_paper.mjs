// S.13: the paper of the couch from straight above. The letters slip in between its folds. On „quiet“ your hands lie still, and the folds settle one after the other until it is as smooth as snow. Then nothing moves.
import {
  art, clamp, flatLook, form, halo, lin, mix, osc, rgba, s2, sh, type,
} from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { couchPaper } from './clinic.mjs';
import { WHO } from './look.mjs';
import { gloom, heard, inside, still, way } from './s5_parts.mjs';

const K = 1120; // px per metre on the paper
const HIGH = 0.75;
/** Straight down: x to the right, z away from us is up. What stands higher lies a little further out */
const ABOVE = { pt: (x, y, z) => { const k = K * (1 + (y - HIGH) * 1.4); return [960 + x * k, 560 - (z - 0.5) * k]; } };
const HANDS = [[-0.42, 0.28], [0.42, 0.28]];
const LAMP = [-0.9, 0.5, 0.75]; // raking, from the upper left

const times = (s) => {
  const w = heard(s);
  const quiet = w('quiet', 'S.13');
  return { a: s.r('S.13'), found: w('found', 'S.13'), room: w('room', 'S.13'), quiet, still: quiet + 0.42, e: s.r('S.14') };
};

/** The six letters: where they land, how they lie, when they come */
const LETTERS = [['N', 690, 372, -0.5, 0.1], ['O', 1010, 610, 0.7, 0.24], ['R', 872, 262, 0.35, 0], ['M', 1236, 330, -0.25, 0.3], ['A', 742, 640, 0.95, 0.17], ['L', 1130, 480, -0.8, 0.05]];
function letters(ctx, t, m) {
  LETTERS.forEach(([letter, x, y, turn, late], i) => {
    const age = t - (m.a - 0.12 + late * 0.9);
    if (age <= 0) return;
    const down = Math.min(1, age / 0.42) ** 1.6; // it falls away from us
    const sink = s2(lin(m.found - 0.25 + late, m.found + 0.6 + late * 1.4, t));
    if (sink >= 1) return;
    const size = mix(400, 176, down);
    const slot = size * 0.42; // the fold it slips into lies under its feet
    ctx.save();
    ctx.translate(mix(960 + (i - 2.5) * 330, x, down), y - (1 - down) * 520); // they come one beside the other, as they stood in the word
    ctx.rotate(turn + (1 - down) * 1.4 * (i % 2 ? 1 : -1));
    if (sink > 0) form(ctx, [[-size * 0.44, slot], [0, slot - 5], [size * 0.44, slot + 2], [0, slot + 11]], rgba('#4e4a72', 0.85 * Math.min(1, sink * 5) * (1 - lin(0.85, 1, sink))));
    inside(ctx, [[-size, -size * 2], [size, -size * 2], [size, slot + 3], [-size, slot + 3]], (c) => {
      const fall = sink * size * 0.95;
      const lift = mix(34, 7, down) * (1 - sink);
      type(c, letter, lift, slot - 6 + fall + lift, { size, align: 'center', color: '#8d88a6', a: 0.6 * (1 - sink) });
      type(c, letter, 0, slot - 6 + fall, { size, align: 'center', color: '#26253a' });
    });
    ctx.restore();
  });
}

const options = (side, x, press) => ({
  look: WHO.you.look, pose: mixPose(POSE.flat, POSE.hover, press), side: side < 0 ? 'left' : 'right', yaw: 180, pitch: 4, roll: -side * 12, elbow: [x + side * 230, 1620], l: side < 0 ? 1 : 0.8, r: 0.12, shade: 0.7,
});
const shadowOf = (side) => art(`5 paper hand shadow ${side}`, 900, 1000, (c) => hand(c, 450, 420, 430, { ...options(side, 450, 0.12), elbow: [450 + side * 230, 1190], look: flatLook('#8983a6') }));
/** Your hands feel the paper, then they lie still. off = px they have been drawn back towards you */
function hands(ctx, t, m, off) {
  const calm = 1 - s2(lin(m.room, m.quiet + 0.1, t));
  for (const side of [-1, 1]) {
    const [x, y] = [960 + side * 474, 806 + off];
    const press = clamp(0.12 + 0.34 * calm * (0.5 + 0.5 * osc(t, 0.62, side * 1.1)));
    const dx = side * 5 * calm * osc(t, 1.24, side);
    ctx.save();
    ctx.globalAlpha *= 0.8;
    ctx.drawImage(shadowOf(side), x + dx - 450 + 26, y - 420 + 24);
    ctx.restore();
    hand(ctx, x + dx, y, 430, options(side, x, press));
  }
}

export function paperScene(ctx, t, s, { off = 0 } = {}) {
  const m = times(s);
  const quiet = lin(m.room - 0.1, m.still, t);
  const rustle = 0.34 * (1 - s2(lin(m.room - 0.2, m.quiet - 0.1, t)));
  couchPaper(ctx, ABOVE, { key: '5 above', x0: -0.98, x1: 0.98, z0: -0.06, z1: 1.08, y: HIGH, press: HANDS, folds: 24, reach: 0.62, cell: 0.052, crinkle: 1.25, calm: quiet, rustle, t, lamp: LAMP, bright: 1, overhang: 0.001 });
  ctx.save();
  ctx.globalCompositeOperation = 'multiply'; // the light rakes over it from the upper left
  form(ctx, [[-80, -80], [2000, -80], [2000, 1160], [-80, 1160]], '#d9d3e4', sh(2000, 1160, 420, 160, '#8984b8', 0.9));
  ctx.restore();
  halo(ctx, 260, 60, 1100, '#fff6df', 0.4, { grain: 0.3 });
  letters(ctx, t, m);
  if (off < 640) hands(ctx, t, m, off);
  gloom(ctx, 560, 340, { a: 0.9, near: 300, far: 1350, tone: '#332f72' });
}

// ── S.12 ⇒ S.13: we look down after the letters ──
export const afterTheLetters = way(0.3, 0.95, (ctx, u, { before, after }) => {
  const shift = 1130 * s2(u);
  ctx.drawImage(still(0, before), 0, -shift);
  const page = still(1, after);
  form(ctx, [[-80, 1080 - shift], [2000, 1080 - shift], [2000, 1140 - shift], [-80, 1140 - shift]], '#12373d', sh(0, 1140 - shift, 0, 1080 - shift, '#06161c', 0.8));
  ctx.drawImage(page, 0, 1130 - shift);
});
