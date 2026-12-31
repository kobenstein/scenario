// The slab is a board of a warehouse rack now, and the rack is empty (5.116): only the sentence stands where the goods should be.
import { art, form, halo, lin, mix, personF, personS, personT, rgba, sh, type, widthOf, xo } from '../../../../bausatz/index.mjs';
import { WHO } from './signs.mjs';
import { filmed, gripArm, rect, settle, slab, track } from './s4_parts.mjs';
import { dashed, INK, lit } from './s5c_parts.mjs';
import { ai, nameOf } from './s7_parts.mjs';

const RACK = { x0: 250, x1: 1590, boards: [330, 585, 840], thick: 34 };
const STEEL = ['#3e5f8f', '#a9c4ea', '#16264c'];
const LINES = [[['“NO', 'TAX', 'RATE'], 'No tax', 'rate'], [['REPLACES', 'GOODS'], 'replaces', 'goods'], [['THAT', 'WERE', 'NEVER', 'MADE”'], 'that were', 'made']];
const SIZE = 150;
/** What is not there: [board, x, w, h] */
const BOXES = [[0, 1070, 190, 150], [0, 1290, 240, 176], [1, 1300, 110, 110], [1, 1430, 130, 172]];
const farArt = () => art('129h racks behind', 2400, 1300, (c) => { // more racks in the dark, further down the hall
  c.drawImage(lit('warehouse', 2400, 1300, [[1180, 460, 620, 1.5, 0.52]], { stops: [[0, INK], [0.35, '#122448'], [0.65, '#2c5570'], [0.86, '#6fa59c'], [1, '#d8e2b4']], seed: 1321 }), 0, 0, 2400, 1300);
  for (const [x, size] of [[180, 0.5], [760, 0.62], [1330, 0.62], [1900, 0.5]]) {
    for (let i = 0; i < 5; i++) form(c, rect(x, 210 + i * 190 * size + 160 * (1 - size), 460 * size, 12), '#1c3458', sh(0, 200, 0, 1000, '#5f86a8', 0.4));
    for (const dx of [0, 460 * size]) form(c, rect(x + dx - 6, 160, 12, 760), '#16294a', sh(x + dx - 8, 0, x + dx + 4, 0, '#7fa6c4', 0.5));
  }
  form(c, rect(0, 940, 2400, 360), '#14233f', sh(0, 930, 0, 1200, '#4d7a86', 0.55));
}, 0.75);
const board = (ctx, i, w0 = RACK.x0, w1 = RACK.x1) => slab(ctx, rect(w0, RACK.boards[i], w1 - w0, RACK.thick), '#c98f34', '#ffe29a', '#6b3a22');
export const shelfShot = filmed(track((s) => [[s.a - 0.7, 890, 585, 1.03], [s.w('replaces'), 905, 515, 0.95], [s.w('says') - 0.2, 912, 525, 0.945, (u) => u], [s.b + 0.6, 900, 535, 0.955]]), (ctx, t, s) => {
  ctx.drawImage(farArt(), -240, -110, 2400, 1300);
  halo(ctx, 900, 60, 520, '#ffe6b0', 0.4);
  for (const x of [RACK.x0 + 24, 1275, RACK.x1 - 24]) form(ctx, rect(x - 17, -80, 34, 1010), STEEL[0], sh(x - 24, 0, x + 6, 0, STEEL[1], 0.8), sh(x + 24, 0, x + 2, 0, STEEL[2], 0.8));
  LINES.forEach(([said, from, to], i) => {
    board(ctx, i);
    let x = RACK.x0 + 74;
    s.T.GW(from, to, s.a - 0.3).forEach(({ s: start }, n) => {
      const word = said[n];
      const size = i === 2 ? 124 : SIZE;
      const u = lin(start - 0.12, start + 0.26, t);
      if (u > 0) { // each word is put down like a crate
        const y = RACK.boards[i] - 8 - 46 * (1 - xo(u));
        form(ctx, (c) => c.ellipse(x + widthOf(ctx, word, { size }) / 2, RACK.boards[i] + 1, widthOf(ctx, word, { size }) * 0.5, 7, 0, 0, 7), rgba(INK, 0.4 * u));
        type(ctx, word, x + 7, y + 5, { size, color: '#1c2b4e', a: lin(0, 0.4, u) });
        type(ctx, word, x, y, { size, color: '#fff3dc', a: lin(0, 0.4, u) });
      }
      x += widthOf(ctx, word, { size }) + size * 0.25;
    });
  });
  BOXES.forEach(([row, x, w, h], i) => {
    const start = s.w('goods') + 0.12 * i;
    const a = settle(start, start + 0.35, t) * (1 - 0.35 * settle(s.w('never'), s.w('made'), t));
    if (a > 0) { dashed(ctx, rect(x, RACK.boards[row] - 6 - h, w, h), { a, t, width: 6, color: '#bfeee0' }); dashed(ctx, [[x, RACK.boards[row] - 6 - h * 0.72], [x + w, RACK.boards[row] - 6 - h * 0.72]], { a: a * 0.6, t, width: 5, color: '#bfeee0', close: false }); }
  });
  // Claude has looked, and there is nothing
  const [cx, cy, ch] = [1772, 916, 560];
  form(ctx, (c) => c.ellipse(cx, cy, 120, 18, 0, 0, 7), rgba(INK, 0.5));
  ai(ctx, 'claude', cx, cy, ch, { t, turn: -0.45 + 0.2 * Math.sin(t), talk: 1 - lin(s.we('made'), s.we('made') + 0.3, t), arms: 'reach', raise: 0.12 + 0.2 * settle(s.w('never') - 0.2, s.w('made'), t) + 0.03 * Math.sin(t * 3), flip: true, l: 1, r: 0.5 });
  nameOf(ctx, 'claude', cx, 330, { size: 34, a: settle(s.a - 0.1, s.a + 0.25, t), color: '#ffe7d0' });
  // you come in to look, turn round and can only shrug
  const [from, there] = [s.w('that were'), s.w('and') + 0.05];
  const go = lin(from, there, t);
  const [x, y, h] = [mix(-190, 88, go), 930, 620];
  const look = { t, ...WHO.you, l: 0.3, r: 1 };
  const round = lin(there, there + 0.3, t);
  form(ctx, (c) => c.ellipse(x, y, 110, 16, 0, 0, 7), rgba(INK, 0.5));
  if (round <= 0) personS(ctx, x, y, h, { ...look, turn: 1, ph: (x - 88) / (0.6 * h), amp: 1 - lin(0.9, 1, go) });
  else if (round < 1) personT(ctx, x, y, h, { ...look, u: round, side: 1 });
  else {
    const start = there + 0.3;
    const up = settle(start, start + 0.32, t) * (1 - 0.45 * settle(s.w('argue') + 0.3, s.w('argue') + 0.65, t));
    const k = h / 1000;
    personF(ctx, x, y - 6 * up, h, { ...look, arms: 'none', turn: 0.55 * settle(start, start + 0.4, t), nod: 0.2 * up });
    for (const side of [-1, 1]) {
      const at = (px, py) => [x + side * px * k, y - 6 * up + py * k];
      gripArm(ctx, [at(94, -764 - 34 * up), at(mix(138, 172, up), mix(-606, -622, up)), at(mix(134, 262, up), mix(-440, -716, up) + 6 * up * Math.sin(t * 5))], h, WHO.you.look, { l: 0.3, r: 0.8, way: side > 0 ? mix(Math.PI / 2, -0.25, up) : mix(Math.PI / 2, Math.PI + 0.25, up), thumb: -side });
    }
  }
}, () => [980, 470, 1500, 0.4, INK]);
export const topBoard = shelfShot.on(() => rect(RACK.x0, RACK.boards[1], RACK.x1 - RACK.x0, RACK.thick));
export const lowBoard = shelfShot.on(() => rect(RACK.x0, RACK.boards[2], RACK.x1 - RACK.x0, RACK.thick));
export const paintSlab = (ctx, outline) => slab(ctx, outline, '#c98f34', '#ffe29a', '#6b3a22');
