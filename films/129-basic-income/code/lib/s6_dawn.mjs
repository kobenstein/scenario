// Sunrise at the end of the golden floor (6.01): you put the bill down and sit on the edge. The floor is full of patches and nails (6.02).
import { art, bk, form, halo, lin, mix, orb, P, personS, rgba, s2, sh, STRIDE } from '../../../../bausatz/index.mjs';
import { ballpoint, clipboard, floorEdge, placed, TONE, WHO } from './signs.mjs';
import { filmed, rect, settle, track } from './s4_parts.mjs';
import { air, DAWN, INK, petals } from './s6_parts.mjs';

const TOP = 700;
const THICK = 84;
const END = 1190;
const TALL = 450;
const SHEET = { x: 846, w: 190 };
const LIE = 0.2; // how much of the sheet we see when it lies there

const sun = () => art('129h sun', 900, 900, (c) => form(c, (q) => q.arc(450, 450, 400, 0, 7), '#ffd27e', orb(390, 360, 520, '#fff6cf', 1), sh(860, 880, 500, 520, '#f3a274', 0.85)), 1);
/** Hills behind hills in the first light */
const hillsArt = () => art('129h dawn hills', 3400, 900, (c) => {
  const ridge = (y, seed, amp) => [[-50, 900], [-50, y], ...Array.from({ length: 35 }, (_, i) => [i * 100, y + amp * (Math.sin(i * 0.55 + seed) + 0.5 * Math.sin(i * 1.3 + seed * 2))]), [3450, y], [3450, 900]];
  for (const [y, seed, amp, base, lit] of [[190, 1, 46, '#9a7cc0', '#ffc9a6'], [310, 4, 52, '#6d6bb8', '#f2b6b0'], [440, 7, 44, '#3f7f9c', '#a9dccb'], [590, 11, 34, '#2c5f83', '#6fb9b0']]) form(c, ridge(y, seed, amp), base, sh(0, y - amp - 30, 0, y + 170, lit, 0.75));
}, 0.6);
export const sheetArt = () => art('129h bill in the morning', 200, 260, (c) => clipboard(c, 100, 130, 180, { heads: [0, 0, 0], pen: false, shadow: 0, den: 1 }), 2);
const cam = track((s) => [
  [s.a - 0.7, 1010, 560, 1.04], [s.w('I noticed'), 1080, 560, 1.0, (u) => u], [s.w('exist'), 1190, 560, 1.03], [s.r('6.02') - 0.3, 1200, 565, 1.05, (u) => u],
  [s.r('6.02') + 0.4, 560, 670, 1.8], [s.b + 0.6, 530, 676, 1.94, (u) => u],
]);
export const dawnShot = filmed(cam, (ctx, t, s) => {
  ctx.drawImage(air('dawn sky', 3600, 1900, [[2240, 1080, 900, 1.7, 0.86]], { stops: DAWN, low: 0.05, seed: 1441, den: 0.9 }), -700, -480, 3600, 1900);
  const rise = lin(s.a - 0.7, s.b, t);
  const [sx, sy] = [1530, mix(690, 560, s2(rise))];
  halo(ctx, sx, sy, 900, '#ffc98a', 0.5);
  ctx.drawImage(sun(), sx - 380, sy - 380, 760, 760);
  ctx.drawImage(hillsArt(), -700 - 30 * rise, 560, 3400, 900);
  for (let i = 0; i < 4; i++) { const u = (t - s.a) * 26 + i * 610; form(ctx, (c) => c.ellipse(700 + (u % 1900), 700 + 60 * i, 420, 12 + 4 * i, 0, 0, 7), rgba('#ffe0cf', 0.22)); }
  floorEdge(ctx, -900, TOP, 900 + END, { thick: THICK, foot: 600, den: 1.5, beams: 34, light: [END, 700], pillars: [-560, -80, 420, 930].map((x, i) => ({ x, kind: ['gold', 'glass', 'checks', 'gold'][i], w: 104 })) });
  form(ctx, rect(END - 10, TOP, 12, THICK), '#ffe7a4'); // its end looks into the sun
  flaws(ctx, t, s);

  // you walk in with the bill, put it down, sit on the edge
  const [lay, sit] = [s.w('in there') - 0.05, s.w('wanted') - 0.15];
  const walked = mix(560, SHEET.x - 96, s2(lin(s.a - 0.7, lay, t)));
  const over = settle(sit - 0.55, sit + 0.75, t);
  const down = settle(lay - 0.1, lay + 0.35, t) * (1 - settle(lay + 0.5, lay + 0.95, t));
  const x = mix(walked, END - 26, over);
  const seated = settle(sit + 0.25, sit + 0.95, t);
  const y = TOP + 8 + 0.265 * TALL * seated;
  const amp = Math.max(Math.sin(Math.PI * lin(s.a - 0.75, lay + 0.02, t)) ** 0.5, 0.8 * Math.sin(Math.PI * lin(sit - 0.55, sit + 0.35, t)));
  const placedAt = lay + 0.32;
  const free = settle(placedAt - 0.02, placedAt + 0.16, t);
  form(ctx, (c) => c.ellipse(x - 60, TOP + 8, 90 * (1 - 0.3 * seated), 9, 0, 0, 7), rgba(INK, 0.35));
  // the bill and the pen on the boards
  if (free > 0) {
    ctx.save();
    ctx.translate(SHEET.x + 30 * (1 - free), TOP - 4 - 40 * (1 - free));
    ctx.transform(1, 0, -0.5 * free, mix(0.8, LIE, free), 0, 0);
    ctx.drawImage(sheetArt(), -SHEET.w / 2, -250, SHEET.w, 250);
    ctx.restore();
    const pen = lin(placedAt + 0.1, placedAt + 0.35, t);
    if (pen > 0) ballpoint(ctx, SHEET.x + 196 - 40 * (1 - s2(pen)), TOP - 7 - 90 * (1 - pen) ** 2, 130, 3.0 + 1.1 * (1 - pen));
  }
  const load = free <= 0 ? (c, lx, ly) => placed(c, lx, ly + 70, 1.45, 0.05, (q) => q.drawImage(sheetArt(), -100, -130, 200, 260)) : () => {};
  personS(ctx, x, y, TALL, {
    t, ...WHO.you, ph: (x - 560) / (STRIDE * TALL), amp, arms: free > 0 && down < 0.05 ? 'down' : 'carry', hold: free > 0 ? down : 1, low: down, bow: 0.92 * down + 0.05 * seated, load, sit: seated,
    nod: 0.15 - 0.4 * down + 0.2 * seated, turn: 1, l: 0.25, r: 1, front: 0.8, shade: 0.6, lean: 0.15 * seated,
  });
  petals(ctx, t, { count: 12, seed: 2, box: [0, 200, 2200, 800], speed: 60, size: 7, a: 0.7 });
}, () => [1250, 560, 1350, 0.44, '#241d58']);

/** Patches, nails, a board that does not lie straight */
function flaws(ctx, t, s) {
  const pop = bk(lin(s.w('perfect') - 0.1, s.w('perfect') + 0.24, t), 2.6);
  const loose = s.w("isn't") - 0.1;
  // tin over a crack
  placed(ctx, 640, TOP + 42, 1, -0.05, (c) => {
    form(c, rect(-62, -30, 130, 64), rgba(INK, 0.35));
    form(c, rect(-66, -34, 130, 64), '#a9b6d6', sh(-70, -40, 30, 20, '#f4f8ff', 0.85), sh(80, 40, 10, 0, '#56639a', 0.7));
    for (const [nx, ny] of [[-54, -23], [52, -22], [-53, 18], [53, 19]]) form(c, (q) => q.arc(nx, ny, 4.5, 0, 7), '#5b6796', orb(nx - 1, ny - 2, 4, '#ffffff', 0.8));
  });
  // two strips of tape
  for (const rot of [0.5, -0.45]) placed(ctx, 318, TOP + 40, 1, rot, (c) => form(c, rect(-60, -11, 120, 22), '#e9dcb8', sh(0, -14, 0, 6, '#fffbe8', 0.8)));
  // nails that nobody has hit home
  for (const [i, x] of [392, 470, 718, 764].entries()) placed(ctx, x, TOP + 1, 1, [0.25, -0.12, -0.3, 0.1][i], (c) => { const long = [24, 15, 20, 12][i]; form(c, rect(-2.5, -long, 5, long + 2), '#7f8bb8', sh(-3, 0, 2, 0, '#ffffff', 0.7)); form(c, (q) => q.ellipse(0, -long, 8, 3, 0, 0, 7), '#c3cce8'); });
  // the crooked one
  placed(ctx, 446, TOP + 2, 1, -0.02 - 0.1 * pop - 0.02 * Math.sin(Math.max(0, t - loose) * 9) * lin(loose, loose + 0.2, t) * (1 - pop), (c) => {
    form(c, rect(0, -13, 156, 17), rgba(INK, 0.25));
    form(c, rect(0, -18, 156, 18), TONE.plank[0], sh(0, -20, 0, -4, '#fff0b8', 0.9), sh(0, 4, 0, -6, '#7a4a22', 0.6));
    form(c, rect(28, -14, 90, 2), rgba('#7a4a22', 0.45));
  });
  if (pop > 0.4) for (let i = 0; i < 4; i++) { const u = lin(s.w('perfect') + 0.02, s.w('perfect') + 0.6, t); form(ctx, (c) => c.arc(520 + 34 * i, TOP - 24 - 60 * u * (1 + (i % 2)), 5 * (1 - u) + 1, 0, 7), rgba(P.g1, 0.7 * (1 - u))); }
}
