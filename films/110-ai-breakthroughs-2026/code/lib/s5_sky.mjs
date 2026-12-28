// E.04 to E.06 and the end picture: the morning sky is a sheet of paper on a desk. A broad brush paints its last gold, it is handed over to you, you write the note, and then the balloon leaves.
// One place, one camera. World = px of the end picture: the sheet reaches further up than that picture, there the note hangs.
import {
  art, form, H, halo, limb, lin, memo, mix, osc, prng, rgba, s2, scaled, sh, stage, type, W, widthOf, xo,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { B, balloon, crew } from './balloon.mjs';
import { field, folderAt, placeOf, TOP } from './files.mjs';
import { GOLD, WHO } from './look.mjs';
import { dawnSky, DEEP, HORIZON } from './s5_balloon.mjs';
import { gloom, heard, inside, still, way } from './s5_parts.mjs';

const times = (s) => {
  const w = heard(s);
  return {
    a: s.r('E.04'), b: s.r('E.05'), take: w('knowledge', 'E.05') + 0.12, soon: w('soon', 'E.05'), c: s.r('E.06'), list: w('waitlist', 'E.06'), pinned: w('pinned', 'E.06'), comment: w('comment', 'E.06'), go: w('comment', 'E.06') + 1.35,
  };
};
const SHEET = { x0: -60, x1: 1980, y0: -600, y1: 1140 };

// ── what is painted on the sheet: the end picture and the sky above it ──
const K = 41;
const S = stage({ x: 0.3, h: 3.4, d: 4.6, yh: HORIZON, f: 1150 });
/** The thirty folders with a light in them: [column, row], picked so that they are spread over the whole field */
const LAMPS = () => memo('5 thirty lamps', () => {
  const random = prng(4);
  const list = [];
  for (let tries = 0; list.length < 30 && tries < 6000; tries++) {
    const row = Math.floor(2 + 56 * random() ** 1.7);
    const column = Math.floor((random() - 0.5) * (6 + row * 0.9));
    const { x, y, z } = placeOf(column, row);
    const [px, py] = S.pt(x, y + TOP * 0.8, z);
    if (px < 40 || px > W - 40 || py > H - 40) continue;
    if (list.every((one) => Math.hypot(one.px - px, (one.py - py) * 2.4) > 128)) list.push({ column, row, px, py, k: S.k(z) });
  }
  return list;
});
const land = () => art('5 end field', W + 160, H + 120 - HORIZON, (c) => {
  c.translate(80, 40 - HORIZON);
  field(c, S, 0, { mood: 'dawn', lamp: 960, shade: 0.7 });
  c.save();
  c.globalCompositeOperation = 'multiply'; // the sun is not up yet: down here it is still dusk
  form(c, [[-80, HORIZON - 2], [W + 80, HORIZON - 2], [W + 80, H + 80], [-80, H + 80]], '#ffffff', sh(0, HORIZON + 130, 0, HORIZON - 60, '#7d68ae', 1));
  c.restore();
  for (const { column, row, px, py, k } of LAMPS().toSorted((a, b) => b.row - a.row)) {
    const r = Math.max(17, k * 0.75);
    // the same gold as in the open folders of S.01. It covers the violet of the dusk first: light that is only added to violet turns pink
    halo(c, px, py + 0.16 * k, r * 2.7, '#a8641c', 0.72, { flat: 0.42, grain: 0.3, op: 'source-over' });
    folderAt(c, S, column, row, { mood: 'late', gold: 1, open: 0.55 });
    halo(c, px, py + 0.22 * k, r * 1.35, '#cc8420', 0.5, { grain: 0.2, op: 'source-over' }); // the light papers in it as well
    halo(c, px, py, r * 0.32, GOLD.light, 0.9, { grain: 0 });
  }
}, 1);
/** Long clouds of gold, high above the end picture */
const clouds = () => art('5 gold clouds', 2120, 640, (c) => {
  const at = SHEET.y0 - 20;
  form(c, [[0, 0], [2120, 0], [2120, 640], [0, 640]], null, sh(0, 60, 0, 470, '#d98f86', 0.95), sh(0, 0, 0, 380, '#f4bd72', 1));
  for (const [x, y, wide, thick, tone] of [[420, -90, 560, 40, 0.2], [1660, -150, 520, 46, 0.35], [980, -245, 760, 58, 0.6], [330, -345, 520, 52, 0.75], [1620, -390, 640, 64, 0.85], [860, -500, 820, 66, 1], [1900, -545, 420, 44, 1], [120, -560, 380, 42, 1]]) {
    for (const [dy, share, colour, a] of [[thick * 0.5, 1, '#c98fae', 0.75], [0, 0.94, '#f3b27c', 1], [-thick * 0.32, 0.72, '#ffdf90', 1]]) {
      const line = Array.from({ length: 16 }, (_, i) => [x + 100 + (i / 15 - 0.5) * 2 * wide * share, y - at + dy + 10 * Math.sin(i * 0.8 + x)]);
      form(c, limb(line, line.map((_, i) => 1 + thick * share * (0.72 + 0.28 * Math.sin(i * 1.9 + y)) * Math.sin((Math.PI * i) / 15) ** 0.9)), rgba(colour, a * mix(0.6, 1, tone)), sh(0, y - at + dy + thick, 0, y - at + dy - thick * 0.2, '#a8769f', 0.4));
    }
  }
}, 1);

const riders = [[-1.55, WHO.withStick, { tall: 1.6 }], [-0.86, WHO.you], [-0.1, WHO.doctor], [0.55, WHO.samuel, { tall: 1.8 }], [1.2, WHO.chemist, { tall: 1.62 }], [1.75, WHO.lang]];
/** Where the balloon is: middle of the underside of its basket */
export function flight(t, go) {
  const free = Math.max(0, t - go);
  const up = 26 * s2(lin(0, 1.4, free)) + 9.4 * Math.max(0, free - 0.5) - 0.12 * Math.max(0, free - 4) ** 1.6;
  return [960 + osc(t, 6, 0, 1.4) * s2(lin(0, 3, free)), 806 - up + osc(t, 3, 1, 3)];
}
/** From this far away the balloon wears a larger cloth over the front of its basket, or its words could not be read */
function cloth(c) {
  const [top, foot, side] = [-B.basket[1] + 0.12, 0.02, B.basket[0] / 2 + 0.16];
  form(c, (q) => {
    q.moveTo(-side, top);
    q.quadraticCurveTo(0, top + 0.05, side, top);
    q.lineTo(side - 0.06, foot);
    q.quadraticCurveTo(0, foot + 0.07, -side + 0.06, foot);
    q.closePath();
  }, '#f1e5c8', sh(0, foot + 0.12, 0, top + 0.2, '#b08a72', 0.5), sh(side, 0, 0, 0, '#8a4a58', 0.3), sh(0, top - 0.05, 0, top + 0.24, '#fffbe8', 0.6));
  const words = 'FOR EVERYBODY';
  scaled(c, 0, 0, 0.01, (q) => {
    const fit = 402 / widthOf(q, words, { size: 100, sp: 3 });
    type(q, words, 1.5 * fit, (foot + top) * 50 + 34 * fit + 3, { size: 100 * fit, sp: 3 * fit, align: 'center', color: '#2a1c4c' });
  });
}
/** The finished painting without what moves in it, as large as the sheet */
const painting = () => art('5 painting', SHEET.x1 - SHEET.x0, SHEET.y1 - SHEET.y0, (c) => {
  c.translate(-SHEET.x0, -SHEET.y0);
  c.fillStyle = DEEP;
  c.fillRect(SHEET.x0, SHEET.y0, SHEET.x1 - SHEET.x0, 540);
  c.drawImage(dawnSky(), -100, -100);
  c.drawImage(clouds(), -100, SHEET.y0 - 20);
  halo(c, 960, HORIZON + 10, 820, '#ffe3a0', 0.85, { flat: 0.34, grain: 0.25 });
  c.drawImage(land(), -80, HORIZON - 40);
}, 1);
/** What lives on it: thirty lights, the rope, the balloon */
function alive(ctx, t, m) {
  for (const { px, py, k } of LAMPS()) halo(ctx, px, py, Math.max(32, k * 1.3), '#b56a14', 0.24 + osc(t, 0.14, px, 3), { grain: 0.1 }); // they only breathe
  const [x, y] = flight(t, m.go);
  const free = t - m.go;
  // the rope: tight, then its end jumps off the ground and hangs down
  const foot = [1066, 902];
  const from = [x + 0.62 * K, y - 2];
  if (free < 0) form(ctx, limb([from, foot], [2.2, 3.4]), '#7a5560', sh(0, y, 0, foot[1], '#e8b984', 0.7));
  else {
    const fall = xo(lin(0, 1.1, free));
    const swing = Math.exp(-free * 0.7) * Math.sin(free * 4.4);
    const long = mix(146, 104, s2(lin(0.6, 5, free)));
    const end = [mix(foot[0], from[0] + 8 + 46 * swing, fall), mix(foot[1], from[1] + long, fall)];
    const line = Array.from({ length: 12 }, (_, i) => { const u = i / 11; return [mix(from[0], end[0], u) + 26 * Math.sin(Math.PI * u) * swing, mix(from[1], end[1], u)]; });
    form(ctx, limb(line, line.map(() => 2.2)), '#7a5560', sh(0, from[1], 0, end[1], '#e8b984', 0.7));
  }
  form(ctx, limb([[foot[0], foot[1] - 14], [foot[0] + 3, foot[1] + 22]], [6, 7]), '#3a2650', sh(foot[0] - 8, 0, foot[0] + 4, 0, '#ffcf94', 0.7));
  const flame = 0.5 + 0.35 * s2(lin(-0.4, 0.4, free)) * (1 - s2(lin(1.8, 3.4, free))) + osc(t, 0.05, 0, 14);
  balloon(ctx, x, y, K, { t, sway: osc(t, 0.018, 2, 1.8), l: 0.75, r: 0.5, sun: '#ffe3a0', deep: '#8a4a58', flame, glow: 0.35, full: 1, people: (c) => crew(c, t, riders, { l: 0.8, r: 0.5 }), inFront: cloth });
}

// ── the sheet, and how much of it is painted ──
const STROKES = [{ y: -238, from: 1990, to: -70 }, { y: -452, from: -70, to: 1990 }];
const strokeAt = (t, m) => [s2(lin(m.a + 0.12, m.a + 1.02, t)), s2(lin(m.a + 1.2, m.b - 0.36, t))];
const RAGGED = () => memo('5 ragged', () => { const random = prng(12); return Array.from({ length: 300 }, () => random()); });
const [L, R] = [SHEET.x0 + 22, SHEET.x1 - 22];
const edge = (at, i, k = 9) => at + k * (RAGGED()[i % 300] - 0.5);
/** What has been painted from the beginning: everything below the last strip */
function oldPath(q) {
  const rough = RAGGED();
  const { y1 } = SHEET;
  q.moveTo(L, -176);
  for (let i = 0; i <= 60; i++) q.lineTo(mix(L, R, i / 60), -172 + 26 * (rough[i] - 0.5) + 10 * Math.sin(i * 0.7));
  for (let i = 0; i <= 40; i++) q.lineTo(edge(R, i + 70), mix(-118, y1 - 22, i / 40));
  for (let i = 40; i >= 0; i--) q.lineTo(edge(L, i + 120), mix(-118, y1 - 22, i / 40));
  q.closePath();
}
/** What the two strokes u = [0..1, 0..1] have reached */
function strokePath(q, both) {
  const rough = RAGGED();
  both.forEach((u, j) => {
    if (u <= 0) return;
    const { y, from, to } = STROKES[j];
    const rows = 22;
    const high = 262 / rows;
    for (let i = 0; i < rows; i++) {
      const r = rough[150 + j * 40 + i];
      const start = Math.min(R, Math.max(L, from + Math.sign(to - from) * (16 + 60 * r)));
      const head = mix(from, to, u) - Math.sign(to - from) * 90 * rough[230 + i] * (1 - s2(lin(0.9, 1, u)));
      const end = Math.min(edge(R, i + 90, 14), Math.max(edge(L, i + 140, 14), head));
      const top = y - 131 + i * high + 5 * (r - 0.5);
      if ((end - start) * Math.sign(to - from) <= 0) continue;
      q.rect(Math.min(start, end), top, Math.abs(end - start), high + 4); // always the same way round, or two strokes would cancel each other
    }
  });
}
/** The paper with the pencil lines that have been there before the paint */
const paper = () => art('5 sky paper', 2040, 560, (c) => {
  form(c, [[0, 0], [2040, 0], [2040, 560], [0, 560]], '#f3ead9', sh(2040, 560, 700, 100, '#c9bccb', 0.6), sh(0, 0, 900, 300, '#fffaf0', 0.8));
  c.strokeStyle = rgba('#7c7390', 0.5);
  c.lineWidth = 3;
  for (const [x, y, wide] of [[480, 510, 560], [1720, 450, 420], [1040, 355, 700], [390, 255, 480], [1680, 210, 520], [920, 100, 700]]) {
    for (const off of [0, 5]) {
      c.beginPath();
      for (let i = 0; i <= 24; i++) { const u = i / 24; const [px, py] = [x + (u - 0.5) * 2 * wide, y + off - 46 * Math.sin(Math.PI * u) - 12 * Math.abs(Math.sin(u * 17 + x))]; if (i) c.lineTo(px, py); else c.moveTo(px, py); }
      c.stroke();
    }
  }
}, 1);

/** The sheet, white at its top. done = with both strokes */
const sheet = (done) => art(`5 sheet ${done}`, SHEET.x1 - SHEET.x0, SHEET.y1 - SHEET.y0, (c) => {
  form(c, [[0, 0], [2040, 0], [2040, 1740], [0, 1740]], '#ece0d3');
  c.drawImage(paper(), 0, 0);
  c.translate(-SHEET.x0, -SHEET.y0);
  inside(c, (q) => { oldPath(q); if (done) strokePath(q, [1, 1]); }, (q) => q.drawImage(painting(), SHEET.x0, SHEET.y0));
}, 1);
function drawSheet(c, t, m) {
  const both = strokeAt(t, m);
  const done = both[1] >= 1;
  c.drawImage(sheet(done), SHEET.x0, SHEET.y0);
  if (!done && both[0] > 0) inside(c, (q) => strokePath(q, both), (q) => q.drawImage(painting(), 0, 0, 2040, 600, SHEET.x0, SHEET.y0, 2040, 600));
}

const DESK = { x: -1150, y: -1100, w: 4300, h: 2700, d: 0.5 };
const desk = () => art('5 sky desk', DESK.w * DESK.d, DESK.h * DESK.d, (c) => {
  c.scale(DESK.d, DESK.d);
  c.translate(-DESK.x, -DESK.y);
  const [x0, x1, y0, y1] = [DESK.x, DESK.x + DESK.w, DESK.y, DESK.y + DESK.h];
  form(c, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], '#5a3a44', sh(x1, y1, 500, -100, '#1f1636', 0.9), sh(-500, -900, 700, 500, '#c98a5c', 0.75));
  const random = prng(8);
  for (let i = 0; i < 6; i++) { // boards
    const y = y0 + i * 470 + 130;
    form(c, [[x0, y], [x1, y - 40], [x1, y - 26], [x0, y + 14]], '#25182f');
    for (let k = 0; k < 9; k++) { const gy = y + 40 + 44 * k + 20 * random(); form(c, limb([[x0, gy], [mix(x0, x1, 0.3 + 0.4 * random()), gy - 20 - 30 * random()], [x1, gy - 40]], [2, 5 + 5 * random(), 2]), rgba('#2a1a30', 0.4)); }
  }
  // the shadow of the sheet, the lamp stands at the upper left
  form(c, [[SHEET.x0 + 20, SHEET.y1], [SHEET.x1, SHEET.y1], [SHEET.x1, SHEET.y0 + 20], [SHEET.x1 + 62, SHEET.y0 + 70], [SHEET.x1 + 62, SHEET.y1 + 58], [SHEET.x0 + 80, SHEET.y1 + 58]], '#150e28');
  // a glass of water and a saucer with gold
  const [gx, gy] = [-430, 120];
  form(c, [[gx - 60, gy + 90], [gx + 130, gy - 60], [gx + 420, gy + 170], [gx + 200, gy + 330]], rgba('#150e28', 0.7), sh(gx + 380, gy + 260, gx + 40, gy + 40, '#5a3a44', 0.8));
  form(c, (q) => q.ellipse(gx, gy, 190, 180, 0, 0, 7), '#6d6f9a', sh(gx - 190, gy - 180, gx + 60, gy + 60, '#e9ecff', 0.8));
  form(c, (q) => q.ellipse(gx + 6, gy + 8, 158, 149, 0, 0, 7), '#b98a4c', sh(gx + 140, gy + 130, gx - 60, gy - 60, '#5b3a4c', 0.8), sh(gx - 150, gy - 130, gx, gy, '#f6d58c', 0.6));
  const [px, py] = [2420, 560];
  form(c, (q) => q.ellipse(px + 44, py + 52, 330, 312, 0, 0, 7), '#150e28');
  form(c, (q) => q.ellipse(px, py, 330, 312, 0, 0, 7), '#ded3d6', sh(px + 300, py + 280, px - 100, py - 80, '#7c6a8c', 0.85), sh(px - 300, py - 300, px - 60, py, '#ffffff', 0.9));
  form(c, (q) => q.ellipse(px + 8, py + 10, 236, 220, 0, 0, 7), '#eeb43a', sh(px + 200, py + 190, px - 60, py - 60, '#9a5c1c', 0.8), sh(px - 200, py - 180, px - 20, py, '#fff0b0', 0.8));
}, 1);
/** Two strips of tape hold the upper corners */
function tape(ctx) {
  for (const [x, y, turn] of [[SHEET.x0 + 34, SHEET.y0 + 26, -0.72], [SHEET.x1 - 34, SHEET.y0 + 26, 0.72]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(turn);
    form(ctx, [[-130, -34], [130, -34], [126, 0], [130, 34], [-130, 34], [-126, 0]], rgba('#e9d3a4', 0.92), sh(0, 36, 0, -20, '#a98a7c', 0.6));
    ctx.restore();
  }
}

// ── the broad brush, tip at the origin, its handle runs along x ──
function brush(c, colour) {
  const hair = RAGGED();
  const tip = Array.from({ length: 25 }, (_, i) => [-14 * hair[i] + (i % 24 === 0 ? 14 : 0) + 10 * Math.abs(i / 12 - 1), -124 + (i / 24) * 248]);
  form(c, [...tip, [190, 118], [190, -118]], '#7a4c34', sh(0, 130, 0, -60, '#321d30', 0.8), sh(0, -130, 0, -40, '#e8b27a', 0.6));
  form(c, [...tip, [104 + 18, 120], [86, 60], [118, 10], [84, -50], [110, -119]], colour, sh(0, 130, 0, -70, '#a8641c', 0.8), sh(0, -130, 0, -30, '#fff2b8', 0.8));
  for (let i = 1; i < 12; i++) form(c, limb([[4, -124 + i * 20.6], [180, -118 + i * 19.6]], [1.2, 2.4]), rgba('#4a2734', 0.45));
  form(c, [[184, -126], [262, -122], [262, 122], [184, 126]], '#8c86a8', sh(0, 130, 0, -40, '#332c54', 0.85), sh(0, -130, 0, -70, '#ffffff', 0.9));
  for (const x of [200, 244]) form(c, [[x, -125], [x + 7, -125], [x + 7, 125], [x, 125]], rgba('#332c54', 0.6));
  form(c, (q) => {
    q.moveTo(260, -116);
    q.bezierCurveTo(350, -108, 360, -34, 470, -30);
    q.bezierCurveTo(620, -26, 760, -44, 900, -36);
    q.quadraticCurveTo(946, -30, 946, 0);
    q.quadraticCurveTo(946, 30, 900, 36);
    q.bezierCurveTo(760, 44, 620, 26, 470, 30);
    q.bezierCurveTo(360, 34, 350, 108, 260, 116);
    q.closePath();
  }, '#2f6d74', sh(0, 60, 0, -14, '#0f2c3c', 0.9), sh(0, -70, 0, -12, '#a9e6d6', 0.85));
  form(c, (q) => q.ellipse(904, 0, 15, 13, 0, 0, 7), '#122536');
}
const GRIP = { painter: 400, you: 660 };

const LINES = [{ word: 'WAITLIST', y: -388, size: 214, sp: 10 }, { word: 'PINNED COMMENT', y: -186, size: 128, sp: 5 }];
const NOTE = { x: 960, y: -314, w: 1240, h: 500 };
const lineWide = (ctx, one) => widthOf(ctx, one.word, one);
/** Where the tip of the brush is, which way it points (radians), how high it is over the paper 0..1, and who holds it */
function brushAt(ctx, t, m) {
  const [one, two] = strokeAt(t, m);
  const strokeTwo = m.a + 1.02;
  const give = s2(lin(m.b - 0.3, m.take - 0.12, t));
  const at = (x, y, point, high) => ({ x, y, point, high });
  const first = at(mix(STROKES[0].from, STROKES[0].to, one), STROKES[0].y, 2.86, 0);
  const second = at(mix(STROKES[1].from, STROKES[1].to, two), STROKES[1].y, 2.86, 0);
  const lift = lin(strokeTwo, m.a + 1.2, t);
  let now = t < strokeTwo ? first : { ...second, y: mix(STROKES[0].y, STROKES[1].y, s2(lift)), high: 0.6 * Math.sin(Math.PI * lift) };
  const held = at(1560, -330, 3.86, 1);
  now = blend(now, held, give);
  if (t < m.soon) return now;
  // your turn: over the note, line by line
  const spans = LINES.map((line) => { const wide = lineWide(ctx, line); return [NOTE.x - wide / 2 - 60, NOTE.x + wide / 2 + 70]; });
  const wave = (from, to, i) => { const u = lin(from, to, t); return [mix(...spans[i], u), LINES[i].y + (i ? 26 : 44) * Math.sin(u * Math.PI * (i ? 15 : 9))]; };
  const [w1, w2] = writing(m);
  const start = at(spans[0][0], LINES[0].y, 3.86, 0.5);
  if (t < w1[0]) return blend(held, start, s2(lin(m.soon + 0.2, w1[0], t)));
  if (t < w1[1]) { const [x, y] = wave(...w1, 0); return at(x, y, 3.86, 0); }
  if (t < w2[0]) { const u = s2(lin(w1[1], w2[0], t)); return at(mix(spans[0][1], spans[1][0], u), mix(LINES[0].y, LINES[1].y, u), 3.86, 0.7 * Math.sin(Math.PI * u)); }
  if (t < w2[1]) { const [x, y] = wave(...w2, 1); return at(x, y, 3.86, 0); }
  const off = lin(w2[1], w2[1] + 0.75, t) ** 1.7;
  return at(spans[1][1] + 900 * off, LINES[1].y + 1250 * off, 3.86 + 0.2 * off, Math.min(1, off * 4));
}
const writing = (m) => [[m.list + 0.02, m.list + 0.6], [m.pinned - 0.06, m.comment + 0.24]];
const blend = (a, b, u) => Object.fromEntries(Object.keys(a).map((key) => [key, mix(a[key], b[key], u)]));

/** A hand on the brush: its grip lies at `along` on the handle, turned so that its fingers close round it. arm = where the arm comes from, radians */
function grasp(at, along, who, { side, pose, yaw, size, arm, off = [0, 0], t }) {
  const dir = [Math.cos(at.point), Math.sin(at.point)];
  const scale = 1 + 0.08 * at.high;
  const goal = [at.x - dir[0] * along * scale + off[0], at.y - dir[1] * along * scale + off[1]];
  const base = { look: who.look, side, pose, yaw, pitch: 0, roll: 0, l: 0.9, r: 0.15, top: 0.6, shade: 0.85 };
  const roll = ((at.point - handAt(0, 0, size, base).grip.angle) * 180) / Math.PI;
  const { grip } = handAt(0, 0, size, { ...base, roll });
  const [x, y] = [goal[0] - grip.x, goal[1] - grip.y];
  return (ctx, only) => hand(ctx, x, y, size, { ...base, roll, elbow: [x + 1700 * Math.cos(arm), y + 1700 * Math.sin(arm)], t, only });
}

// ── the note ──
function note(ctx, t, m) {
  const come = lin(m.soon + 0.12, m.soon + 0.6, t);
  if (come <= 0) return;
  const { x, y, w, h } = NOTE;
  const land1 = xo(come);
  const pin = lin(m.go - 0.92, m.go - 0.8, t);
  ctx.save();
  ctx.translate(x - 1500 * (1 - land1), y + 60 * (1 - land1));
  ctx.rotate(-0.22 * (1 - land1) - 0.012 + 0.004 * Math.sin(lin(0, 0.6, t - m.go + 0.8) * 9) * (1 - lin(0, 0.6, t - m.go + 0.8)));
  const up = 1 - land1;
  form(ctx, [[-w / 2 + 14, h / 2 - 4], [w / 2 - 2, -h / 2 + 24], [w / 2 + 34 + 60 * up, -h / 2 + 46 + 60 * up], [w / 2 + 30 + 60 * up, h / 2 + 38 + 60 * up], [-w / 2 + 44 + 60 * up, h / 2 + 34 + 60 * up]], rgba('#2b2050', 0.5));
  form(ctx, [[-w / 2, -h / 2], [w / 2, -h / 2 + 3], [w / 2 - 3, h / 2 - 40], [w / 2 - 46, h / 2], [-w / 2 + 2, h / 2 - 2]], '#f8efdc', sh(w / 2, h / 2, -100, -40, '#cdbccb', 0.7), sh(-w / 2, -h / 2, 40, 60, '#ffffff', 0.8));
  form(ctx, [[w / 2 - 3, h / 2 - 40], [w / 2 - 46, h / 2], [w / 2 - 52, h / 2 - 46]], '#d8c6c8', sh(w / 2 - 52, h / 2 - 46, w / 2 - 10, h / 2 - 10, '#fffdf4', 0.8));
  const spans = writing(m);
  LINES.forEach((line, i) => {
    const u = lin(...spans[i], t);
    if (u <= 0) return;
    const wide = lineWide(ctx, line);
    const cut = mix(-wide / 2 - 60, wide / 2 + 70, u);
    const base = line.y - y + line.size * 0.35;
    inside(ctx, u >= 1 ? [[-w, -h], [w, -h], [w, h], [-w, h]] : [[-w, -h], ...Array.from({ length: 24 }, (_, k) => [cut + 26 * (RAGGED()[k + 40] - 0.5), -h + (k / 23) * 2 * h]), [-w, h]], (c) => {
      type(c, line.word, -wide / 2 + 3, base + 4, { size: line.size, sp: line.sp, color: '#7a3e10' });
      type(c, line.word, -wide / 2, base, { size: line.size, sp: line.sp, color: '#b8690f' });
    });
  });
  if (pin > 0) needle(ctx, 0, -h / 2 + 44, 1);
  ctx.restore();
}
/** A pin with a round blue head. in 0..1 how far it is pushed in */
function needle(ctx, x, y, into) {
  const out = 74 * (1 - into);
  form(ctx, limb([[x + 8, y + 10], [x + 62, y + 56]], [9, 3]), rgba('#2b2050', 0.5));
  form(ctx, limb([[x, y], [x + 16 + out * 0.4, y - 22 - out]], [3, 4]), '#c9c6dc');
  form(ctx, (q) => q.ellipse(x + 24 + out * 0.4, y - 32 - out, 27, 26, 0, 0, 7), '#3e5fc4', sh(x + 50, y - 6 - out, x + 14, y - 44 - out, '#16204e', 0.85), sh(x - 2, y - 58 - out, x + 24, y - 30 - out, '#dfe8ff', 0.9));
}
/** The painter's hand brings the pin while you take your brush away */
function pinning(ctx, t, m) {
  const come = xo(lin(m.go - 1.42, m.go - 1.0, t));
  const leave = lin(m.go - 0.72, m.go - 0.2, t) ** 1.6;
  if (come <= 0 || leave >= 1) return;
  const press = s2(lin(m.go - 0.98, m.go - 0.84, t));
  const [x, y] = [NOTE.x, NOTE.y - NOTE.h / 2 + 44];
  const away = (1 - come) + leave;
  const [dx, dy] = [900 * away, -760 * away];
  const into = Math.max(press, leave > 0 ? 1 : 0);
  const head = [x + 24 + 30 * (1 - into) + dx, y - 34 - 74 * (1 - into) + dy];
  const options = { look: WHO.painter.look, side: 'left', pose: mixPose(POSE.pinch, POSE.relaxed, 0.75 * lin(0, 0.2, leave)), yaw: 150, pitch: 8, roll: -122, l: 0.9, r: 0.2, top: 0.5, shade: 0.85 };
  const at = handAt(0, 0, 430, options);
  const tips = [mix(at.thumb[0], at.index[0], 0.5), mix(at.thumb[1], at.index[1], 0.5)];
  const [hx, hy] = [head[0] - tips[0], head[1] - tips[1]];
  if (t < m.go - 0.8) needle(ctx, x + dx, y + dy, into);
  hand(ctx, hx, hy, 430, { ...options, elbow: [hx + 1500, hy - 900] });
}

// ── the camera ──
const VIEWS = { inside: [960, 464, 5.33, 0], table: [990, 252, 0.59, -0.03], edge: [1500, -120, 0.86, 0.02], note: [960, -232, 1.12, -0.012], end: [960, 540, 1, 0] };
const between = (a, b, u) => [mix(a[0], b[0], u), mix(a[1], b[1], u), Math.exp(mix(Math.log(a[2]), Math.log(b[2]), u)), mix(a[3], b[3], u)];
function view(t, m) {
  if (t < m.a + 1.3) return VIEWS.table;
  let now = between(VIEWS.table, VIEWS.edge, s2(lin(m.b - 0.42, m.take - 0.05, t)));
  if (t > m.soon) now = between(now, VIEWS.note, s2(lin(m.soon + 0.1, m.list - 0.1, t)));
  if (t > m.go - 0.3) now = between(now, VIEWS.end, s2(lin(m.go - 0.1, m.go + 1.5, t)));
  return now;
}
function under(ctx, [x, y, zoom, roll], draw) {
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(zoom, zoom);
  ctx.rotate(roll);
  ctx.translate(-x, -y);
  draw(ctx);
  ctx.restore();
}

export function skyScene(ctx, t, s, { cam = null } = {}) {
  const m = times(s);
  const seen = cam ?? view(t, m);
  const atEnd = t >= m.go + 1.5;
  under(ctx, seen, (c) => {
    if (atEnd) c.drawImage(painting(), SHEET.x0, SHEET.y0);
    else {
      c.drawImage(desk(), DESK.x, DESK.y, DESK.w, DESK.h);
      drawSheet(c, t, m);
      tape(c);
    }
    alive(c, t, m);
    if (t < m.go + 1.5) note(c, t, m);
    if (t > writing(m)[1][1] + 0.75) { pinning(c, t, m); return; }
    pinning(c, t, m);
    const at = brushAt(c, t, m);
    const mine = lin(m.take - 0.55, m.take, t);
    const gone = lin(m.take + 0.12, m.take + 0.75, t);
    const hands = [];
    if (gone < 1) {
      const turn = s2(lin(m.b - 0.3, m.take - 0.12, t));
      const slip = gone ** 1.5;
      hands.push(grasp(at, mix(GRIP.painter, 330, turn), WHO.painter, { side: 'left', pose: mixPose(mixPose(POSE.knife, POSE.grip, turn), POSE.open, s2(lin(0, 0.3, gone))), yaw: 160, size: 400, arm: mix(-0.72, -0.5, turn), off: [1100 * slip, -760 * slip], t }));
    }
    if (mine > 0) {
      const near = xo(mine);
      hands.push(grasp(at, GRIP.you, WHO.you, { side: 'right', pose: mixPose(POSE.reach, POSE.knife, s2(lin(0.62, 1, mine))), yaw: 160, size: 400, arm: 1.12, off: [620 * (1 - near), 900 * (1 - near)], t }));
    }
    const drop = 20 + 70 * at.high;
    const place = (q, dx, dy, k) => { q.translate(at.x + dx, at.y + dy); q.rotate(at.point + Math.PI); q.scale(k, k); };
    c.save();
    place(c, drop, drop * 1.1, 1);
    form(c, [[10, -112], [260, -112], [470, -30], [930, -34], [930, 34], [470, 30], [260, 112], [10, 112]], rgba('#241a48', 0.42));
    c.restore();
    for (const one of hands) one(c, 'behind');
    c.save();
    place(c, 0, 0, 1 + 0.08 * at.high);
    brush(c, '#f0b33a');
    c.restore();
    for (const one of hands) one(c, 'before');
  });
  if (!atEnd) gloom(ctx, 700, 380, { a: 0.42 * (1 - s2(lin(m.go - 0.1, m.go + 1.3, t))), near: 560, far: 1400, tone: '#241844' });
}

// ── E.03 ⇒ E.04: back out of the balloon, further and further, until its sky is a sheet of paper ──
export const outOfIt = way(0.12, 1.3, (ctx, u, { before, t, next }) => {
  const cam = between(VIEWS.inside, VIEWS.table, s2(u));
  skyScene(ctx, t, next, { cam });
  const left = 1 - s2(lin(0.2, 0.62, u));
  if (left <= 0) return;
  const [x, y, zoom] = VIEWS.inside;
  const close = s2(lin(0, 0.3, u));
  const r = mix(244, 124, close); // px on the sheet, at last only the gold itself is left of it
  const gold = still(1, (page) => under(page, cam, (c) => inside(c, (q) => q.ellipse(x, y - (218 / zoom) * close, r, r * 0.93, 0, 0, 7), (q) => { // drawn, not a page: the gold goes on above its upper edge
    q.translate(x, y);
    q.scale(1 / zoom, 1 / zoom);
    q.translate(-960, -540);
    before(q);
  })));
  ctx.save();
  ctx.globalAlpha *= left;
  ctx.drawImage(gold, 0, 0);
  ctx.restore();
}, [true, true]);
