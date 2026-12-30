// S.43 to S.47: the suitcase that reminds you at night, the chair without hands, the heavy can, the full bags and the fist around their handle.
import { circlePts, form, halo, mix, P, scaled } from '../../../../bausatz/index.mjs';
import { blot, faded, lay, lineOf, motes, paged, scenery, smooth, suitcase, upTo } from './g_kit.mjs';
import { body, fade, you } from './signs.mjs';

// ── S.43 ──
export const NIGHTCASE = [1130, 968, 560]; // the suitcase in the hallway: middle of its lower edge and height
/** Your suitcase filling the picture: the shape of suitcase() with more to see. The same units and arguments */
export function bigCase(ctx, x, y, h, { rot = 0, lit = 1, side = 1, handle = 0 } = {}) {
  suitcase(ctx, x, y, h, { rot, lit, side, handle });
  scaled(ctx, x, y, h / 100, (c) => {
    for (const px of [-26, 26]) for (const py of [-90, -12]) form(c, circlePts(px * 1.12, py, 1.7, 16), '#c98a34', fade(px + 2, py - 2, px - 1, py + 1, P.g1, 0.9));
    lineOf(c, [[-35, -52], [35, -52]], [[1.6, '#121c58'], [0.6, '#d9a066', 0.9]]);
    form(c, (q) => q.roundRect(-7, -57, 14, 10, 2), '#c98a34', fade(8, -58, -4, -48, P.g1, 0.9));
    form(c, circlePts(0, -51, 1.6, 14), '#3a2468');
  }, rot);
}
const GRIPAT = 1.2; // height of the pulled-out handle, in heights of the suitcase
/** The hallway at night. tip = radians the suitcase leans towards your leg, pull = { reach, up } 0..1 = your hand is at its handle, it is off the ground, look 0..1 = you look down at it */
export function hallway(ctx, t, { tip, look, nudge, pull = { reach: 0, up: 0 }, bare = false }) {
  scenery(ctx, 'hallway', (c) => {
    lay(c, 1500, 420, 900, [[0, '#1c1c62'], [0.35, '#43368c'], [0.65, '#9a5f96'], [0.85, '#e8996c'], [1, '#ffd890']], { base: 0.12, seed: 211 });
    // a door ajar at the far end with light behind it
    form(c, [[1330, 130], [1690, 130], [1690, 872], [1330, 872]], '#4a3786', fade(1520, 480, 1330, 200, '#f0a070', 0.7));
    form(c, [[1366, 166], [1654, 166], [1654, 872], [1366, 872]], '#ffd27a', fade(1510, 860, 1500, 160, '#fff3c8', 0.8));
    const door = [[1366, 166], [1480, 190], [1480, 940], [1366, 872]];
    body(c, door, '#5a4392', fade(1480, 0, 1390, 0, '#ffc78c', 0.8));
    form(c, circlePts(1456, 560, 11, 24), '#c98a34', fade(1466, 550, 1450, 566, P.g1, 0.9));
    // pictures on the wall, a coat rack
    for (const [x, y, w, h] of [[180, 180, 190, 240], [430, 230, 130, 160], [900, 150, 230, 170]]) {
      form(c, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], '#8a5a6c', fade(x + w, 0, x, 0, '#ffcf8c', 0.7));
      form(c, [[x + 16, y + 16], [x + w - 16, y + 16], [x + w - 16, y + h - 16], [x + 16, y + h - 16]], '#3d3a90', fade(x + w, y, x, y + h, '#c08ab0', 0.7));
    }
    // floor boards that run to the door, a carpet of light
    form(c, [[-140, 872], [2060, 872], [2060, 1210], [-140, 1210]], '#33307c', fade(1500, 872, 700, 1100, '#b06a86', 0.8));
    form(c, [[1480, 872], [1654, 872], [1560, 1210], [520, 1210]], '#f0a468', fade(1500, 872, 980, 1210, '#ffe2a0', 0.85));
    for (let i = 0; i < 9; i++) { const x = 1500 + (i - 4.4) * 120; lineOf(c, [[1500 + (x - 1500) * 0.9, 872], [1500 + (x - 1500) * 3.2 - 300, 1210]], [[4, '#282468', 0.55]]); }
    lineOf(c, [[-140, 872], [1330, 872]], [[16, '#4a3786'], [4, '#e09a7a', 0.7]]);
    lineOf(c, [[1690, 872], [2060, 872]], [[16, '#4a3786'], [4, '#e09a7a', 0.7]]);
  });
  halo(ctx, 1520, 480, 560, '#ffcf80', 0.32 + 0.03 * Math.sin(t * 3), { grain: 0.35 });
  const [cx, cy, h] = NIGHTCASE;
  blot(ctx, 636, 1046, 420, 44, '#15144c', 0.8);
  you(ctx, 716 - 9 * nudge, 1040, 940, { t, yaw: 0.86, age: 60, stoop: 0.26 + 0.14 * look, look: 0.1, nod: 0.1 - 1.05 * look, lean: -22 * pull.up, arms: { l: 'down', r: ['down', [(cx - 40 - 716) / 0.94, -60, (1040 - cy + h * GRIPAT + 64 * pull.up) / 0.94], pull.reach] }, l: 0.1, r: 1, top: 0.35, shade: 0.75, dark: 0.2 });
  blot(ctx, cx - 150, cy - 4, 380, 40, '#15144c', 0.75);
  if (bare) return;
  // it rests on its left wheel while it leans
  const half = h * 0.24;
  ctx.save();
  ctx.translate(cx - half, cy - 64 * pull.up);
  ctx.rotate(-tip);
  bigCase(ctx, half, 0, h, { lit: 0.8, side: 1, handle: 0.55 });
  ctx.restore();
  // little marks where it bumps
  if (nudge > 0.03) for (const a of [-0.9, -0.35, 0.2]) { const [x, y] = [cx - half - h * 0.17, cy - h * 0.86]; lineOf(ctx, [[x - 26 * Math.cos(a), y + 26 * Math.sin(a)], [x - (26 + 46 * nudge) * Math.cos(a), y + (26 + 46 * nudge) * Math.sin(a)]], [[8, '#ffe0a0']]); }
}

// ── S.44, S.45 ──
const FLOOR = 968;
export const SEAT = { x: 640, y: FLOOR - 236, w: 250, foot: 838 }; // the seat of the chair: left end, height, width; where your shoes stand
const TALL = 860;
/** The wooden chair, seen from the side */
function chair(c, { flat = null } = {}) {
  const { x, y, w } = SEAT;
  const wood = (path, ...steps) => (flat ? form(c, path, flat) : body(c, path, '#a8623c', ...steps));
  const lit = (a, b) => fade(a, 0, b, 0, '#ffd99a', 0.85);
  wood([[x + 8, y + 10], [x + 32, y + 10], [x + 18, FLOOR], [x - 4, FLOOR]], lit(x - 6, x + 26));
  wood([[x + w - 34, y + 10], [x + w - 12, y + 10], [x + w + 2, FLOOR], [x + w - 20, FLOOR]], lit(x + w - 36, x + w - 8));
  wood([[x + 14, y + 124], [x + w - 16, y + 124], [x + w - 14, y + 138], [x + 12, y + 138]], fade(0, y + 120, 0, y + 140, '#ffd99a', 0.6));
  wood([[x + 4, y + 8], [x + 28, y + 8], [x - 14, y - 330], [x - 40, y - 326]], lit(x - 44, x + 16));
  wood((q) => q.roundRect(x - 8, y - 6, w + 4, 26, 9), fade(0, y - 8, 0, y + 14, '#ffe4b0', 0.9));
}
/** How you sit or rise above planted shoes: sit 0..1, bend 0..1 = the upper body comes forward, can 0..1 = it is held up. → where you are, the arms and the grip of the can */
function posture({ sit, bend, can }) {
  const lean = 150 * bend;
  const x = SEAT.foot - (mix(-20, 176, sit) * TALL) / 1000;
  const at = (f, s, u) => [f + lean * 0.86 + 0.1 * bend * (u - 500), s, u - 214 * sit - 40 * bend];
  const crossed = { l: at(100, 6, 676), r: at(98, 44, 748) };
  const held = { l: at(142, 40, 700), r: at(142, -40, 700) };
  const arms = Object.fromEntries(['l', 'r'].map((key) => [key, crossed[key].map((value, i) => mix(value, held[key][i], can))]));
  const [f, , u] = at(178, 0, 684);
  const grip = [x + (f * TALL) / 1000, FLOOR - 4 - (u * TALL) / 1000];
  return { x, lean, arms, can: [mix(1080, grip[0], can), mix(FLOOR - 190, grip[1], can) - 60 * Math.sin(Math.PI * can)] };
}
/** Where the grip of the can is in the picture */
export const canAt = (state) => posture(state).can;
/** You above the chair with planted shoes, arms crossed or around the can */
function sitter(c, t, state, flat = null) {
  const { sit, bend } = state;
  const { x, lean, arms } = posture(state);
  you(c, x, FLOOR - 4, TALL, { t: flat ? 0 : t, yaw: 1, age: 60, sit, stoop: 0.16 + 0.34 * bend, lean, nod: 0.15 + 0.35 * bend, arms, l: 1, r: 0.12, top: 0.6, shade: 0.6, flat });
}
/** A big can of water, heavy, (x, y) = the grip on its top, h = height of its belly */
export function wateringCan(c, x, y, h, rot = 0, flat = null) {
  scaled(c, x, y, h / 100, (q) => {
    const part = (path, ...steps) => (flat ? form(q, path, flat) : body(q, path, '#4f8a96', ...steps));
    const lit = fade(-46, 0, 0, 0, '#d8f4e8', 0.8);
    part(smooth([[36, 84], [100, 26], [108, 34], [40, 106]]), fade(60, 30, 80, 80, '#d8f4e8', 0.6));
    part([[96, 14], [120, 30], [106, 46], [90, 34]], lit);
    lineOf(q, [[-34, 34], [-30, 4], [0, -6], [30, 4], [34, 34]], [[10, flat ?? '#2f5a74'], [4, flat ?? '#a8dcd0']], { curved: true });
    part((p) => p.roundRect(-46, 28, 92, 100, 14), lit, fade(50, 130, -4, 70, '#23406a', 0.85));
    for (const v of [50, 108]) lineOf(q, [[-45, v], [45, v]], [[5, flat ?? '#2f5a74']]);
  }, rot);
}
/** The room with the chair. marks 0..2 = strokes of chalk · sit, bend, can as in posture(), bare = without the can */
export function chairRoom(ctx, t, { marks, bare = false, ...state }) {
  scenery(ctx, 'chair room', (c) => {
    lay(c, 260, 330, 1240, [[0, '#6a5ab0'], [0.35, '#a87fc0'], [0.62, '#efae98'], [0.85, '#ffd9a0'], [1, '#fff4d0']], { base: 0.16, seed: 212, flat: 0.9 });
    form(c, [[-140, FLOOR - 82], [2060, FLOOR - 82], [2060, 1210], [-140, 1210]], '#a8709c', fade(200, FLOOR - 80, 900, 1150, '#ffe0ac', 0.8), fade(2060, 1000, 1200, 960, '#4a3a8c', 0.7));
    lineOf(c, [[-140, FLOOR - 84], [2060, FLOOR - 84]], [[20, '#8a5f9c'], [5, '#ffe0b4', 0.8]]);
    // window at the left edge, its light on the wall
    form(c, [[-140, 90], [150, 60], [150, 700], [-140, 740]], '#fff3cc', fade(150, 400, -60, 400, '#ffe2a0', 0.4));
    for (const line of [[[156, 40], [156, 716]], [[-140, 380], [150, 372]], [[10, 60], [10, 730]]]) lineOf(c, line, [[20, '#7a5a9c'], [6, '#ffe2b0', 0.8]], { cap: 'butt' });
    // plant
    for (let i = 0; i < 9; i++) { const a = -2.5 + i * 0.24; const long = 190 + 40 * Math.sin(i * 2.3); body(c, smooth([[330, 760], [330 + long * 0.55 * Math.cos(a) - 24 * Math.sin(a), 760 + long * 0.6 * Math.sin(a)], [330 + long * Math.cos(a), 760 + long * Math.sin(a) + 14], [330 + long * 0.55 * Math.cos(a) + 24 * Math.sin(a), 760 + long * 0.6 * Math.sin(a) + 14]]), '#4f8a7c', fade(200, 560, 380, 760, '#e8f0b0', 0.7)); }
    body(c, [[272, 746], [388, 746], [370, 906], [290, 906]], '#c9772f', fade(268, 0, 350, 0, '#ffe2a8', 0.85));
  }, [620, 420, 1200, 0.26, 0.7]);
  // your shadow on the wall is taller than you and does everything with you
  const shade = '#4a2c7c';
  const all = (c, put) => { c.save(); c.translate(470, -96); c.transform(1.12, 0, -0.05, 1.06, 0, 0); put(c); c.restore(); };
  faded(ctx, 0.55, (page) => paged(page, (c) => all(c, (q) => { chair(q, { flat: shade }); sitter(q, t, state, shade); if (state.can > 0.02) wateringCan(q, ...canAt(state), 150, 0, shade); })));
  // two strokes of chalk on a slate
  form(ctx, (c) => c.roundRect(226, 150, 250, 210, 10), '#c98a5c', fade(226, 150, 400, 300, '#ffe4b0', 0.85));
  form(ctx, (c) => c.roundRect(244, 168, 214, 174, 6), '#3a3478', fade(244, 168, 420, 330, '#6a5ab0', 0.7));
  for (const [i, x] of [312, 390].entries()) if (marks > i) lineOf(ctx, upTo([[x, 200], [x - 4, 250], [x - 10, 312]], marks - i), [[17, '#fff6e0'], [6, '#d8c8e8', 0.6]]);
  blot(ctx, 860, FLOOR + 6, 330, 30, '#4a2f78', 0.6);
  chair(ctx);
  sitter(ctx, t, state);
  if (!bare && state.can < 0.5) blot(ctx, 1110, FLOOR + 2, 130 * (1 - 2 * state.can), 16, '#4a2f78', 0.6);
  if (!bare) wateringCan(ctx, ...canAt(state), 150, 0.03 * Math.sin(t * 9) * state.can);
  motes(ctx, t, { x: 180, y: 180, w: 1200, h: 700 }, 30, '#fff8e0');
}
