// Draws docs/zeichen.jpg, the sheet of all signs and states: node lib/signs/bogen.mjs (in the folder of film.mjs)
import fs from 'node:fs';
import * as S from '../signs.mjs';
import { canvas, form, orbitStage, P, personF, personS, sh, stage, type } from './kit.mjs';

const [CW, CH] = [640, 430];
/** [caption, draw(c) in a cell of 640 × 380, ground] */
const NIGHT = '#0f1748';
const CELLS = [
  ['paycheck({ x, y, w, t })', (c) => S.paycheck({ x: 320, y: 110, w: 600, wave: 5, t: 1 }).draw(c)],
  ["paycheck({ torn: true, payTo: '' })", (c) => S.paycheck({ x: 320, y: 120, w: 560, rot: -0.12, torn: true, wave: 8, t: 2 }).draw(c)],
  ['hangingLand(ctx, C, items, { t })  cuts', (c) => {
    const C = S.paycheck({ x: 320, y: 14, w: 600, wave: 4, t: 1 });
    S.hangingLand(c, C, [{ kind: 'town', x: 330, y: 250, w: 130, us: [0.4, 0.7], haze: 0.6, seed: 6 }, { kind: 'home', x: 150, y: 300, w: 170, us: [0.06, 0.4], seed: 2 }, { kind: 'car', x: 480, y: 290, w: 190, us: [0.6, 0.95], cuts: { 0: 0 }, seed: 3 }], { t: 2, thick: 2 });
    C.draw(c);
  }],
  ...S.CLOD_KINDS.map((kind, i) => [`clod  kind '${kind}'`, (c) => S.clod(c, 320, 266, 300, { kind, seed: i + 1 })]),
  ["clod  haze .6", (c) => S.clod(c, 320, 266, 300, { kind: 'houses', haze: 0.6 })],
  ['floorTop', (c) => S.floorTop(c, 0, 0, 640, 380, { plank: 54 })],
  ['floorTop  hole, light, edge', (c) => S.floorTop(c, 0, 0, 640, 330, { plank: 40, hole: { x: 330, y: 170, r: 90, u: 1 }, light: [200, 100, 460], edge: true })],
  ['floorTop  gone (two boards)', (c) => S.floorTop(c, 0, 0, 640, 380, { plank: 54, gone: (row, i) => (row === 3 && i === 1 ? 1 : row === 4 && i === 1 ? 0.45 : 0) })],
  ['floorEye  eye level', (c) => { c.scale(1 / 3, 1 / 3); const V = stage({ h: 1.5, d: 8, yh: 420 }); S.floorEye(c, V, { light: [0, 4, 9] }); personF(c, ...V.pt(0, 0, 0), 1.75 * V.k(0), { back: 1 }); }],
  ['floorEye  gone(i, k), steep camera', (c) => { c.scale(1 / 3, 1 / 3); const V = orbitStage({ at: [0, 0], px: [960, 640], k: 180, tilt: 0.55 }); S.floorEye(c, V, { x0: -4, x1: 4, z0: -3, z1: 4, light: [0, 1, 6], gone: (i, k) => (i === 1 && k === 1 ? 1 : 0), edge: 0.2 }); }],
  ['floorEdge  pillars: checks', (c) => { c.scale(1 / 3, 1 / 3); const F = S.floorEdge(c, -20, 420, 1960, { pillars: [160, 480, 800, 1120, 1440, 1760].flatMap((x) => [{ x: x + 70, haze: 0.6, w: 60 }, { x, w: 96 }]), light: [960, 700] }); personS(c, 960, F.top(960), 330, {}); }],
  ['floorEdge  sag, hole, broken', (c) => { c.scale(1 / 3, 1 / 3); S.floorEdge(c, -20, 420, 1960, { sag: 60, hole: { from: 760, to: 1180, u: 1 }, pillars: [160, 480, 800, 1120, 1440, 1760].map((x, i) => ({ x, w: 96, broken: i % 2 ? 0.5 : 0 })) }); }],
  ['floorEdge  paper: 1, thick 220', (c) => { c.scale(1 / 3, 1 / 3); S.floorEdge(c, -20, 320, 1960, { thick: 220, paper: 1, pillars: [420, 1400].map((x) => ({ x, w: 260 })) }); }],
  ["pillar  'checks' 'glass' 'gold'", (c) => ['checks', 'glass', 'gold'].forEach((kind, i) => S.pillar(c, 170 + i * 150, 370, 90, 340, { kind }))],
  ['clipboard  empty', (c) => S.clipboard(c, 320, 390, 560, { rot: -0.03 })],
  ['clipboard  rows, bars, tapes', (c) => S.clipboard(c, 320, 210, 290, { rows: [{ col: 0, at: 0, text: 'PRINT', sum: '$1' }, { col: 1, at: 1, text: 'by hand', hand: true }, { col: 2, at: 1, text: 'STRUCK', strike: 1 }], tapes: [{ x: 500, y: 900, w: 420, text: 'THE GRANDPARENTS' }] })],
  ['clipboard  bars: [1.1, .7]', (c) => S.clipboard(c, 320, 210, 290, { bars: [1.1, 0.7], heads: [1, 1, 0] })],
  ['writingHand · ballpoint, beadChain', (c) => { S.writingHand(c, 60, 170, 240, {}); S.beadChain(c, [430, 20], [520, 90], 30); S.ballpoint(c, 520, 250, 150, -Math.PI / 2); }],
  ['aiFigure  claude · chatgpt (= Astra) · gemini', (c) => { const poses = [{ arms: 'reach', raise: 0.7, talk: 0.7, t: 1 }, { arms: 'down' }, { arms: 'hold', raise: 0.4, flip: true, turn: 0.4 }]; S.AIS.forEach((who, i) => S.aiFigure(c, 120 + i * 200, 366, 345, { who, ...poses[i] })); }],
  ['aiLogo  turn −.7 · 0 · .7, on: 0', (c) => S.AIS.forEach((who, i) => { S.aiLogo(c, 120 + i * 200, 110, 150, { who, turn: 0.7 * (i - 1) }); S.aiLogo(c, 120 + i * 200, 290, 110, { who, on: 0 }); })],
  ['machine  no name · on: .5 · 0 · squash .6', (c) => [{}, { on: 0.5 }, { on: 0 }, { squash: 0.6 }].forEach((how, i) => S.machine(c, 95 + i * 150, 190, 64, how))],
  ['booth  shadow: 1 · open .5 · open 1, name', (c) => S.MACHINES.forEach((who, i) => S.booth(c, 115 + i * 205, 372, 360, { who, open: i / 2, shadow: i ? 0 : 1, name: 1 }))],
  ['booth  gate: 1, step 0 · .5 · 1, pose', (c) => S.MACHINES.forEach((who, i) => S.booth(c, 115 + i * 205, 340, 330, { who, open: 1, gate: 1, step: i / 2, seep: 0, name: 1, pose: i === 2 ? { arms: 'hold', raise: 0.7, flip: true } : {} }))],
  ['booth  day: 1, on: 0', (c) => S.MACHINES.forEach((who, i) => S.booth(c, 115 + i * 205, 372, 360, { who, open: i / 2, name: 1, day: 1, on: i === 0 ? 0 : 1 })), '#cdb6c9'],
  ['envelope · open, glow · face, label', (c) => { S.envelope(c, 120, 200, 200, {}); S.envelope(c, 330, 230, 200, { open: true, glow: 0.8 }); S.envelope(c, 535, 200, 200, { face: true, label: 'JAN' }); }],
  ['pinNote', (c) => S.pinNote(c, 320, 110, 330, {})],
  ['pot · cut, level', (c) => { S.pot(c, 170, 330, 280, { glow: 0.6 }); S.pot(c, 480, 330, 280, { cut: true, level: 0.7 }); }],
  ['mug  steam', (c) => { S.mug(c, 240, 320, 200, { steam: 1, t: 1 }); S.mug(c, 460, 320, 90, { flip: true }); }],
  ["glassDoor  lamp 'no' · 'yes', open", (c) => { S.glassDoor(c, 145, 330, 280, {}); S.glassDoor(c, 465, 330, 280, { lamp: 'yes', open: 0.7 }); }],
  ['showerDoor  behind, squash, drop', (c) => { S.showerDoor(c, 130, 190, 180, { behind: (q) => personF(q, 210, 760, 640, {}) }); S.showerDoor(c, 340, 190, 180, { squash: 0.5 }); S.showerDoor(c, 530, 180, 160, { drop: 0.6, tint: 'day' }); }],
  ["sofa  'teal', blanket", (c) => { S.sofa(c, 320, 330, 600, { blanket: true }); }],
  ["sofa  'cream', foil", (c) => { S.sofa(c, 320, 330, 600, { tone: 'cream', foil: true }); }],
  ["train  'loco' 'wagon' 'gold', rail", (c) => { S.rail(c, 0, 640, 270); S.train(c, 510, 270, 200, { lights: 1, t: 2 }); S.train(c, 310, 270, 180, { kind: 'wagon' }); S.train(c, 120, 270, 180, { kind: 'gold' }); }],
  ['capitol, checkBelt', (c) => { c.scale(1 / 3, 1 / 3); S.capitol(c, 470, 610, 640); S.checkBelt(c, { run: 0.05, label: ['LABEL', 'ON ITS SIDE'] }); }],
  ['WHO.…  the coats', (c) => Object.values(S.WHO).forEach(({ look, hair }, i) => personF(c, 32 + i * 52, 340, 270, { look, hair, back: i === 8 ? 1 : 0 }))],
  ['crowd(i)', (c) => Array.from({ length: 11 }, (_, i) => personF(c, 40 + i * 56, 340, 270, { ...S.crowd(i) }))],
];
const COLS = 5;
const rows = Math.ceil(CELLS.length / COLS);
const [sheet, ctx] = canvas(COLS * CW, rows * CH);
ctx.fillStyle = '#0a0f33';
ctx.fillRect(0, 0, COLS * CW, rows * CH);
CELLS.forEach(([caption, draw, ground = NIGHT], i) => {
  const [x, y] = [(i % COLS) * CW, Math.floor(i / COLS) * CH];
  ctx.save();
  ctx.beginPath();
  ctx.rect(x + 4, y + 4, CW - 8, CH - 50);
  ctx.clip();
  form(ctx, [[x, y], [x + CW, y], [x + CW, y + CH], [x, y + CH]], ground, sh(x, y + CH, x, y + 120, '#1f2f86', 0.35));
  ctx.translate(x, y);
  draw(ctx);
  ctx.restore();
  type(ctx, caption, x + 16, y + CH - 16, { size: 25, font: 'sans', weight: 600, color: P.g2 });
});
const [small, out] = canvas((COLS * CW) / 1.6, (rows * CH) / 1.6);
out.drawImage(sheet, 0, 0, small.width, small.height);
fs.writeFileSync(new URL('../../docs/zeichen.jpg', import.meta.url), await small.encode('jpeg', 82));
