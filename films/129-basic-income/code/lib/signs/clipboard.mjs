// The second main picture: a clipboard from a car workshop. Oily fingers, carbon copy, ballpoint on a chain. Heads GOES OUT · COMES IN · WHO PAYS
import { blob, clamp, form, lin, orb, orbIn, P, rgba, scaled, sh, type, widthOf } from './kit.mjs';
import { chances, jagged, placed, stamp, TONE } from './base.mjs';

/** Size of the board and of the sheet on it, in its units */
export const CLIP = { w: 1000, h: 1300, sheet: [62, 120, 876, 1130], cols: [92, 386, 680], colW: 272, head: 330, first: 420, step: 74 };
const { sheet: [SX, SY, SW, SH] } = CLIP;

const print = (c, x, y, size, seed) => { // an oily fingerprint
  c.save();
  c.translate(x, y);
  c.rotate(seed);
  c.strokeStyle = rgba('#3a2a3e', 0.34);
  c.lineWidth = 3.4;
  for (let r = 1; r < 7; r++) {
    c.beginPath();
    c.ellipse(0, r * 1.6, size * r * 0.115, size * r * 0.16, 0, -2.7 + 0.2 * r, 2.4 - 0.12 * r);
    c.stroke();
  }
  c.restore();
  form(c, (q) => q.ellipse(x, y, size * 0.78, size, seed, 0, 7), null, orb(x, y, size * 1.1, '#5a4660', 0.4));
};
function boardArt(c) {
  const [base, lit, dark] = TONE.board;
  form(c, (q) => q.roundRect(10, 40, 980, 1250, 34), base, sh(0, 0, 420, 420, lit, 0.75), sh(1040, 1320, 520, 700, dark, 0.85));
  const flecks = chances(31, 240);
  c.fillStyle = rgba('#2a1626', 0.35);
  for (let i = 0; i < 120; i++) c.fillRect(20 + 950 * flecks[i], 60 + 1210 * flecks[i + 120], 9, 2.5);
}
/** The printed form with its carbon copies underneath */
function sheetArt(c) {
  const [paper, lit, dark] = TONE.paper;
  form(c, [[SX + 16, SY + 10], [SX + SW + 16, SY + 16], [SX + SW + 14, SY + SH + 18], [SX + 14, SY + SH + 16]], '#c9a9a2', sh(0, SY + SH + 30, 0, SY + SH - 40, '#7b5a72', 0.8)); // third copy, dusty rose
  form(c, [[SX + 8, SY + 4], [SX + SW + 9, SY + 6], [SX + SW + 8, SY + SH + 9], [SX + 6, SY + SH + 9]], '#3b4ea6', sh(0, SY + SH + 20, 0, SY + SH - 60, '#161c5c', 0.9)); // the carbon sheet
  form(c, [[SX, SY], [SX + SW, SY], [SX + SW, SY + SH - 54], [SX + SW - 62, SY + SH], [SX, SY + SH]], paper, sh(-60, 0, SX + 620, 620, lit, 0.95), sh(SX + SW + 90, SY + SH + 60, SX + 420, SY + 560, dark, 0.7));
  form(c, [[SX + SW, SY + SH - 54], [SX + SW - 62, SY + SH], [SX + SW - 56, SY + SH - 62]], '#fff3d2', sh(SX + SW, SY + SH, SX + SW - 60, SY + SH - 50, dark, 0.7));
  const ink = TONE.print;
  type(c, 'REPAIR BILL', SX + 34, SY + 122, { size: 78, color: ink });
  type(c, 'NO. 129', SX + SW - 34, SY + 118, { size: 34, font: 'sans', weight: 600, sp: 3, align: 'right', color: ink });
  c.fillStyle = rgba(ink, 0.85);
  c.fillRect(SX + 30, SY + 146, SW - 60, 5);
  c.fillRect(SX + 30, CLIP.head + 24, SW - 60, 3);
  c.fillStyle = rgba('#6b70b4', 0.5);
  for (let y = CLIP.first + 20; y < SY + SH - 70; y += CLIP.step) c.fillRect(SX + 30, y, SW - 60, 2);
  for (const x of CLIP.cols.slice(1)) c.fillRect(x - 12, SY + 160, 3, SH - 240);
  print(c, SX + 96, SY + SH - 118, 44, 0.4);
  print(c, SX + 168, SY + SH - 76, 40, 0.1);
  print(c, SX + SW - 70, SY + 250, 36, -0.7);
  form(c, (q) => blob(q, [[560, 1130], [640, 1100], [720, 1128], [700, 1180], [600, 1186]]), rgba('#5a4660', 0.14));
}
function clampArt(c) {
  const [base, lit, dark] = TONE.steel;
  form(c, [[300, 30], [700, 30], [720, 128], [280, 128]], base, sh(0, 20, 0, 82, lit, 0.95), sh(0, 140, 0, 78, dark, 0.9));
  form(c, (q) => q.roundRect(272, 118, 456, 30, 12), dark, sh(0, 114, 0, 140, base, 0.9));
  form(c, (q) => q.roundRect(420, 4, 160, 46, 20), base, sh(0, 0, 0, 34, lit, 0.95), sh(600, 60, 500, 30, dark, 0.7));
  form(c, (q) => q.arc(500, 27, 11, 0, 7), P.ink);
  for (const x of [322, 678]) form(c, (q) => q.arc(x, 80, 12, 0, 7), dark, orb(x - 4, 76, 10, lit, 1));
}

/** The ballpoint, lying on whatever you like: tip at x, y, long px, turned by rot (0 = points to the left) */
export function ballpoint(ctx, x, y, long = 300, rot = 0) {
  scaled(ctx, x, y, long / 300, (c) => {
    form(c, [[0, 0], [26, -7], [30, 0], [26, 7]], TONE.brass[0], sh(0, -8, 0, 4, TONE.brass[1], 0.9));
    form(c, (q) => q.roundRect(26, -10, 262, 20, 9), TONE.pen, sh(0, -13, 0, 3, '#a9bcff', 0.9), sh(0, 14, 0, -2, '#0f1a58', 0.85));
    form(c, (q) => q.roundRect(200, -14, 74, 7, 3), TONE.steel[1]);
    form(c, (q) => q.rect(282, -4, 16, 8), TONE.steel[0]);
  }, rot);
}
/** Little bead chain between two points, sagging by `sag` px */
export function beadChain(ctx, [x0, y0], [x1, y1], sag = 60, size = 5) {
  const length = Math.hypot(x1 - x0, y1 - y0) + sag;
  const count = Math.max(4, Math.round(length / (size * 2.3)));
  for (let i = 0; i <= count; i++) {
    const u = i / count;
    const [x, y] = [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + sag * 4 * u * (1 - u)];
    form(ctx, (q) => q.arc(x, y, size, 0, 7), TONE.steel[0], sh(x, y - size, x, y + size * 0.6, TONE.steel[1], 1));
  }
}

const HEADS = ['GOES OUT', 'COMES IN', 'WHO PAYS'];
/** From units of the clipboard to the screen: const [x, y] = clipPoint(at, 386, 420) with the same at = { x, y, w, rot } as clipboard() */
export function clipPoint({ x, y, w, rot = 0 }, ux, uy) {
  const k = w / CLIP.w;
  const [px, py] = [(ux - CLIP.w / 2) * k, (uy - CLIP.h / 2) * k];
  return [x + px * Math.cos(rot) - py * Math.sin(rot), y + px * Math.sin(rot) + py * Math.cos(rot)];
}
/**
 * The clipboard. x, y = its middle, w = width in px (its height is 1.3 w), rot = turned. Everything on it is measured in CLIP units (1000 × 1300), clipPoint() turns them into the screen.
 * heads = [0..1, 0..1, 0..1]: the three heads GOES OUT, COMES IN, WHO PAYS write themselves · headTexts = other heads
 * rows = [{ col: 0 | 1 | 2 (over which head it stands, or 'all' = over the whole width), at: line 0…10, text, sum: right-aligned figure, a 0..1 = written so far, strike 0..1 = crossed out, hand: true = blue ballpoint, else print, size, bold }]
 * bars = [out, in]: golden bars under the first two heads, 1 = down to the lower edge of the sheet, more hangs over it. Shows which side is longer without a figure
 * tapes = [{ x, y, w, rot, text }]: strips of adhesive tape over a hole · holes = [{ x, y, r }]: burnt through
 * pen: true = the ballpoint hangs on its chain at the side · shadow 0..1 · den = fixed density for zooms
 */
export function clipboard(ctx, x, y, w, { rot = 0, heads = [1, 1, 1], headTexts = HEADS, rows = [], bars = null, tapes = [], holes = [], pen = true, shadow = 1, t = 0, den = undefined } = {}) {
  scaled(ctx, x, y, w / CLIP.w, (c) => {
    c.translate(-CLIP.w / 2, -CLIP.h / 2);
    if (shadow) placed(c, 34, 44, 1, 0, () => form(c, (q) => q.roundRect(10, 40, 980, 1250, 34), rgba(P.ink, 0.5 * shadow)));
    stamp(c, 'clipboard board', CLIP.w, CLIP.h, boardArt, 0, 0, 1, den);
    stamp(c, 'clipboard sheet', CLIP.w, CLIP.h, sheetArt, 0, 0, 1, den);
    for (const { x: hx, y: hy, r } of holes) {
      form(c, jagRound(hx, hy, r, 5), TONE.board[2], orbIn(hx, hy, r * 1.3, '#150f34', 0.8));
      form(c, jagRound(hx, hy, r * 1.14, 5), null, orbIn(hx, hy, r * 1.2, '#7a4a30', 0.5));
    }
    if (bars) bars.forEach((long, i) => {
      if (long <= 0) return;
      const left = CLIP.cols[i] + 26;
      const reach = CLIP.head + 40 + long * (SY + SH - CLIP.head - 60);
      form(c, [[left, CLIP.head + 40], [left + 196, CLIP.head + 40], [left + 196, reach], [left, reach]], P.g3, sh(left - 10, 0, left + 120, 0, P.g1, 0.9), sh(left + 220, 0, left + 90, 0, P.g4, 0.8), (q) => {
        q.fillStyle = rgba(P.g5, 0.4);
        for (let line = CLIP.head + 78; line < reach; line += 38) q.fillRect(left, line, 196, 3);
      });
    });
    heads.forEach((share, i) => {
      if (share <= 0) return;
      c.save();
      c.beginPath();
      c.rect(CLIP.cols[i] - 8, SY + 160, 282 * share, 120);
      c.clip();
      type(c, headTexts[i], CLIP.cols[i], CLIP.head, { size: 58, color: '#2a2146' });
      c.restore();
    });
    for (const row of rows) writeRow(c, row);
    for (const { x: tx, y: ty, w: tw = 330, rot: turn = -0.12, text = '' } of tapes) {
      placed(c, tx, ty, 1, turn, (q) => {
        form(q, [...jagged([-tw / 2, -42], [-tw / 2, 42], 7, 3, 8), ...jagged([tw / 2, 42], [tw / 2, -42], 7, 4, 8)], '#dcc48c', sh(0, -50, 0, 10, '#fff2c8', 0.75), sh(0, 60, 0, 6, '#9a7850', 0.6));
        if (text) type(q, text, 0, 13, { size: Math.min(40, (38 * (tw - 40)) / widthOf(q, text, { size: 38, font: 'sans', weight: 700, sp: 2 })), font: 'sans', weight: 700, sp: 2, align: 'center', color: '#3a2a52' });
      });
    }
    stamp(c, 'clipboard clamp', CLIP.w, 180, clampArt, 0, 0, 1, den);
    if (pen) {
      const swing = 0.03 * Math.sin(t * 1.1);
      beadChain(c, [930, 70], [1036, 420], 70);
      ballpoint(c, 1018 + 60 * swing, 740, 320, -Math.PI / 2 + swing);
    }
  }, rot);
}
const jagRound = (x, y, r, seed) => {
  const random = chances(seed, 26);
  return random.map((v, i) => [x + Math.cos((i / 26) * 6.283) * r * (0.8 + 0.3 * v), y + Math.sin((i / 26) * 6.283) * r * (0.8 + 0.3 * v)]);
};
function writeRow(c, { col = 0, at = 0, text = '', sum = '', a = 1, strike = 0, hand = false, size = 44, bold = false, color = null }) {
  if (a <= 0) return;
  const all = col === 'all';
  const left = all ? CLIP.cols[0] : CLIP.cols[col];
  const width = all ? SW - 60 : CLIP.colW;
  const y = CLIP.first + at * CLIP.step + 4;
  const ink = color ?? (hand ? TONE.pen : '#2a2146');
  const style = { size, font: hand ? 'italic' : bold ? 'serif' : 'sans', weight: 600, color: ink };
  c.save();
  c.beginPath();
  c.rect(left - 12, y - size * 1.15, (width + 24) * clamp(a), size * 1.6);
  c.clip();
  if (text) type(c, text, left, y, style);
  if (sum) type(c, sum, left + width, y, { ...style, font: hand ? 'italic' : 'serif', size: size * 1.25, align: 'right' });
  c.restore();
  if (strike > 0) {
    c.strokeStyle = TONE.pen;
    c.lineWidth = 6;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(left - 6, y - size * 0.3);
    c.lineTo(left - 6 + (width + 6) * lin(0, 1, strike), y - size * 0.42);
    c.stroke();
  }
}
