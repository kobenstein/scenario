// S.10: your own folder, YOU on its yellow tab. The line runs over it and nothing lights up. You breathe out, and your breath stands in the night air.
import {
  H, halo, lin, mix, osc, personS, s2, scaled, stage, W,
} from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { field, folder, GRID, heaven, TOP } from './files.mjs';
import { dressed } from './hook_archive.mjs';
import { line, lit } from './line.mjs';
import { cursorScene } from './s5_cursor.mjs';
import { arm, gloom, heard, way } from './s5_parts.mjs';

const EYE = { x: 0.3, h: 1.34, d: 2.3, yh: 372, f: 1350 };
const FOLDER = { x: 700, y: 1290, w: 1010 };
const TAB = [FOLDER.x, 408, 400, 150]; // middle x, top, width, height on the screen
const YOU = { x: 1640, y: 1880, h: 1720 };
/** Where your breath leaves you */
export const MOUTH = [1524, 344];

const times = (s) => {
  const w = heard(s);
  return { a: s.r('S.10'), own: w('own', 'S.10'), scan: w('scan', 'S.10'), nothing: w('nothing', 'S.10'), e: s.r('S.11') };
};

/** One breath out as a cloud of cold air. u 0..1 = how far it has grown */
export function cloud(ctx, u, a = 1) {
  if (u <= 0 || a <= 0) return;
  const grow = u ** 0.6;
  const [x, y] = [MOUTH[0] - 330 * grow, MOUTH[1] + 10 - 60 * grow];
  for (const [dx, dy, r] of [[0, 0, 150], [-120, -34, 118], [118, 26, 104], [-40, 64, 110], [60, -70, 96], [-190, 34, 76], [210, 30, 56]]) {
    halo(ctx, x + dx * grow * 1.15, y + dy * grow * 1.1, r * mix(0.25, 1.25, grow), '#dfe6ff', a * 0.5 * Math.min(1, u * 5), { grain: 0.7, op: 'source-over' });
  }
}

/** sky 0..1 = how far its own sky is there, and the dark away from the lamp with it */
export function yoursScene(ctx, t, s, { breath = 1, sky = 1 } = {}) {
  const m = times(s);
  const push = s2(lin(m.a - 0.5, m.e + 0.5, t));
  const S = stage({ ...EYE, d: EYE.d - 0.12 * push });
  const run = s2(lin(m.scan - 0.35, m.nothing + 0.1, t)); // the line comes from the horizon to us
  const z = mix(16, -0.6, run ** 0.6);
  ctx.save();
  ctx.globalAlpha *= sky;
  heaven(ctx, S.yh, 'late', 360);
  ctx.restore();
  halo(ctx, 250, S.yh + 6, 900, '#8b93c9', 0.55 * sky, { flat: 0.3, grain: 0.35 }); // the first grey
  const on = s2(lin(0, 0.08, run)) * (1 - lin(0.5, 0.62, run));
  field(ctx, S, t, { mood: 'late', lamp: 360, shade: 0.55, lines: on > 0 ? [{ z, on, w: 4, alive: 1 }] : [], each: (_, row) => (S.Y(TOP, row * GRID.away) > 830 ? { text: '' } : null) }); // no word down where the subtitles are

  // yours, right in front of the lens
  const down = lin(0.5, 1, run);
  const y = mix(TAB[1] - 60, H + 80, down ** 1.2);
  const near = s2(lin(0.5, 0.56, run)) * (1 - s2(lin(0.93, 1, run)));
  halo(ctx, FOLDER.x, 900, 900, '#03051a', 0.75, { op: 'source-over', grain: 0.2, flat: 0.7 });
  folder(ctx, FOLDER.x, FOLDER.y, FOLDER.w, { mood: 'night', eye: 1.1, text: 'YOU', tab: '#f0b02c', open: 0.05 + 0.012 * osc(t, 2.7) });
  if (near > 0) {
    lit(ctx, [-140, y + 14], [W + 140, y - 10], { reach: 330, strength: near, behind: 0.6 });
    line(ctx, [[-140, y + 14], [W + 140, y - 10]], { t, w: 9, a: near, glow: 1.6 });
  }
  you(ctx, t, m);
  if (breath > 0) cloud(ctx, 0.55 * s2(lin(m.nothing + 0.12, m.e + 0.4, t)) + 0.25 * lin(m.nothing + 0.12, m.e + 0.8, t), breath);
  gloom(ctx, 640, 420, { a: 0.42 * sky,near: 480, far: 1500, tone: '#2b2a5c' });
}
/** You beside it, one hand on the edge of the folder. You hold your breath until the line has gone */
function you(ctx, t, m) {
  const { look, hair } = dressed('you', 0.25, '');
  const inhale = s2(lin(m.own - 0.2, m.scan + 0.2, t)) * (1 - s2(lin(m.nothing + 0.05, m.nothing + 1.1, t)));
  const shift = 10 * inhale;
  // the arm comes from behind your body, bent at the elbow, and the hand lies over the upper edge of the folder
  const at = [1122, 574 - 0.5 * shift];
  halo(ctx, at[0] + 10, at[1] + 60, 170, '#1a1d55', 0.6, { op: 'source-over', grain: 0.2, flat: 0.6 });
  hand(ctx, ...at, 270, { look, side: 'left', pose: mixPose(POSE.rest, POSE.fold, 0.35 + 0.25 * inhale), yaw: 180, pitch: -18, roll: -72, elbow: [1610, 860], l: 0.75, r: 0.15, top: 0.7, shade: 0.85 });
  scaled(ctx, YOU.x, YOU.y, YOU.h / 1000, (c) => {
    c.scale(-1, 1);
    c.save();
    c.translate(0, -0.9 * shift);
    personS(c, 0, 0, 1000, { look, hair, t, arms: 'none', nod: 0.16 + 0.05 * (1 - inhale), l: 0.12, r: 0.8, shade: 0.9 });
    c.restore();
    arm(c, look, [-10, -762 - 0.6 * shift], [40, -470], { bend: 1, rim: 1, lit: 0.4, turn: 1.4 });
  });
}

// ── S.09 ⇒ S.10: the camera sinks out of the star into the field ──
export const downToTheField = way(0.45, 1.15, (ctx, u, { t, s, next }) => {
  const sunk = s2(u);
  ctx.save();
  ctx.translate(0, -760 * sunk);
  cursorScene(ctx, t, s, { sink: 560 * sunk }); // the hill with the town is far away, it goes down behind the rows
  ctx.restore();
  ctx.save();
  ctx.translate(0, 950 * (1 - sunk)); // so far down that not even your head is in the picture at first
  yoursScene(ctx, t, next, { sky: s2(lin(0.58, 0.94, u)) });
  ctx.restore();
});
