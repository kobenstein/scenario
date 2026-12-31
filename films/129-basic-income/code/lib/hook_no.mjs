// What could come back: three long excuses (H.21, H.22), a clear no (H.23), a note over a counter (H.26), and the film you do not want to make (H.27).
import { art, bk, form, H, halo, limb, lin, LOOK, mix, orb, orbitStage, osc, P, personF, personS, plate, q4, rgba, s2, sh, type, W, words, xo } from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { bench } from './hook_task.mjs';
import { alongWith, workLamp } from './s1_bill.mjs';
import { aiFigure, booth, chances, clipboard, lay, MACHINES, placed, stamp, TONE } from './signs.mjs';

const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

// ── H.21, H.22 · the gym from above ──
const TOP = orbitStage({ at: [0, 0], px: [960, 700], k: 150, tilt: 0.55 });
const LANES = [-3.62, 0, 3.62];
const BOOTH_Z = 2.9;
const ME = { x: 1290, y: 892, h: 325 };
const topArt = () => art('129 gym from above', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.14 + 0.4 * Math.exp(-((Math.hypot((x - 960) * 0.6, y - 300) / 420) ** 1.7)), [[0, '#070a28'], [0.3, '#111a58'], [0.65, '#1f4c86'], [1, '#3a9ab8']], { grain: 0.28, seed: 91 }), 0, 0);
  c.globalAlpha = 0.5;
  const at = (x, z) => TOP.pt(x, 0, z);
  const line = (points, wide) => { c.strokeStyle = '#8fb6dc'; c.lineWidth = wide; c.beginPath(); points.forEach((p) => c.lineTo(...p)); c.stroke(); };
  for (const x of [-6.2, 6.2]) line([at(x, -4), at(x, 9)], 8);
  line([at(-9, 4.6), at(9, 4.6)], 7);
  line(Array.from({ length: 61 }, (_, i) => at(2.4 * Math.cos(i / 9.55), -1.4 + 2.4 * Math.sin(i / 9.55))), 8);
}, 1);
const LINES = [['IT’S', 'COMPLICATED'], ['IT', 'DEPENDS'], ['ON THE', 'OTHER HAND']];
const PIECE = 620; // px of one repeat of the line, 260 px = 2.6 m wide
const ribbonArt = (i) => art(`129 ribbon ${i}`, 260, PIECE * 2, (c) => {
  form(c, rect(0, 0, 260, PIECE * 2), '#ead9b4', sh(-20, 0, 110, 0, '#fff8e4', 0.9), sh(280, 0, 170, 0, '#a88a72', 0.7));
  for (let n = 0; n < 2; n++) {
    const y = n * PIECE - 185;
    const [x, up] = i === 2 ? [146, 122] : [130, 0]; // the third one further back: at its front you stand
    type(c, LINES[i][0], x, y + 330 - up, { size: i === 2 ? 74 : 84, align: 'center', color: '#2a2146' });
    type(c, LINES[i][1], x, y + 404 - up, { size: [47, 66, 47][i], align: 'center', color: '#2a2146' });
    c.fillStyle = rgba('#2a2146', 0.26);
    const long = chances(i + n * 3 + 5, 16);
    for (let l = 0; l < (i === 2 ? 4 : 8); l++) c.fillRect(26, y + 50 + l * 25, 208 * (0.6 + 0.4 * long[l]), 6);
    for (let l = i === 2 ? -4 : 0; l < 5; l++) c.fillRect(26, y + 460 + l * 25, 208 * (0.6 + 0.4 * long[(l + 8) % 16]), 6);
  }
}, 2);
/** How far ribbon i has come out of its booth, in metres */
const out = (i, t, s) => 8.45 * s2(lin(0, 1.5, t - [s.w('long'), s.w('polite'), s.w('how')][i] + 0.35));
// The excuses: loose sheets that burst out of the booths
const EXCUSES = ['BUT', 'WELL,', 'HOWEVER'];
const SHEETS = 30; // per booth
/** When they throw, from the word on: five sheets with every swing of the arm */
const THROWS = [-0.5, -0.14, 0.18, 0.48, 0.76, 1.02];
/** One of them, 150 × 200: a word every seventh time, otherwise print */
const looseArt = (kind) => (c) => {
  form(c, rect(0, 0, 150, 200), '#ead9b4', sh(-20, -20, 90, 120, '#fff8e4', 0.95), sh(170, 220, 90, 110, '#a88a72', 0.6));
  c.fillStyle = rgba('#2a2146', 0.32);
  if (kind < 3) {
    type(c, EXCUSES[kind], 75, 116, { size: [66, 50, 31][kind], align: 'center', color: '#2a2146' });
    for (const y of [26, 42, 146, 162]) c.fillRect(16, y, 118 - (y % 5) * 9, 6);
  } else for (let l = 0; l < 9; l++) c.fillRect(16, 26 + l * 17, 118 - ((l * 37 + kind * 13) % 5) * 13, 6);
};
const loose = (c, kind) => stamp(c, `excuse ${kind}`, 150, 200, looseArt(kind), 0, 0, 1, 1);
/** A sheet that lies or flies: its middle in metres on the stage, turned by `turn`, tilted by `tilt` while it is in the air. size < 1 while it leaves the hand */
function sheetAt(ctx, kind, x, y, z, turn, tilt, size) {
  const [w, d] = [0.92 * size, 1.24 * size];
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  const at = (u, v) => TOP.pt(x + (u * cos - v * sin) * w, y - v * tilt * d, z + (u * sin + v * cos) * d);
  const [o, a, b] = [at(-0.5, 0.5), at(0.5, 0.5), at(-0.5, -0.5)];
  ctx.save();
  ctx.transform((a[0] - o[0]) / 150, (a[1] - o[1]) / 150, (b[0] - o[0]) / 200, (b[1] - o[1]) / 200, o[0], o[1]);
  loose(ctx, kind);
  ctx.restore();
}
const FLIGHTS = LANES.map((lane, i) => {
  const [side, far, turn, when] = [chances(i + 31, SHEETS), chances(i + 41, SHEETS), chances(i + 51, SHEETS), chances(i + 61, SHEETS)];
  return Array.from({ length: SHEETS }, (_, n) => {
    const reach = 0.7 + 4.3 * (0.35 * far[n] + 0.65 * (n / SHEETS));
    return { x: lane + (side[n] - 0.5) * (1.3 + 0.62 * reach), z: BOOTH_Z - reach, turn: (turn[n] - 0.5) * 1.5, late: THROWS[Math.floor(n / 5)] + 0.05 * i + 0.13 * when[n], kind: n % 7 === 4 ? (i + Math.floor(n / 7)) % 3 : 3 + (n % 3) };
  }).sort((a, b) => a.late - b.late); // the last to come lies on top
});
/** landed: the ones on the floor, behind the booths and the ribbons, otherwise those in the air in front of them */
function excuses(ctx, t, s, landed) {
  FLIGHTS.forEach((sheets, i) => sheets.forEach(({ x, z, turn, late, kind }) => {
    const u = lin(0, 0.55, t - s.w('excuses') - late);
    if (u <= 0 || (u >= 1) !== landed) return;
    const v = 1 - (1 - u) ** 1.7;
    const [px, pz] = [mix(LANES[i] + (i === 2 ? -0.42 : 0.42), x, v), mix(BOOTH_Z - 0.55, z, v)]; // from the hand that throws
    const y = 1.1 * (1 - u) ** 1.3 + 0.5 * Math.sin(Math.PI * u) * (1 - 0.4 * u); // low, so their heads stay in sight
    sheetAt(ctx, kind, px, Math.max(0, y), pz, turn + (1 - u) * 2.4 * (turn > 0 ? 1 : -1), 0.7 * Math.sin(Math.PI * u), 0.45 + 0.55 * s2(lin(0, 0.3, u)));
  }));
}
/** What the three do: the curtain flies open, they hurl their excuses out, then each of them politely explains its long answer. Options of booth() */
function thrower(i, t, s) {
  const late = t - s.w('excuses') - 0.05 * i;
  const wake = late - THROWS[0] + 0.34;
  const swing = THROWS.reduce((most, at) => Math.max(most, late < at ? s2(lin(at - 0.16, at, late)) : 1 - s2(lin(at + 0.02, at + 0.19, late))), 0);
  const says = [s.w('long'), s.w('polite'), s.w('how')][i];
  const calm = s2(lin(says - 0.45, says - 0.1, t));
  const talk = lin(says - 0.1, says + 0.2, t) * (1 - 0.45 * lin(says + 1.1, says + 1.6, t));
  const bow = lin(says - 0.2, says + 0.15, t) * (1 - s2(lin(says + 0.35, says + 0.75, t)));
  return {
    open: bk(lin(0, 0.3, wake), 1.1), gate: s2(lin(0.02, 0.3, wake)), step: s2(lin(0.16, 0.62, wake)), seep: 1 - lin(0, 0.2, wake),
    pose: {
      arms: 'hold', flip: i === 2, raise: mix(0.75 * swing, 0.3 + 0.24 * Math.sin(t * 4.2 + 2 * i) * talk, calm), lean: 26 * swing * (1 - calm), talk: 0.8 * talk, glow: 0.45,
      nod: mix(0.3 * swing, -0.85 * bow, calm), turn: mix(0.25, 0.3 * Math.sin(t * 1.9 + i), calm), tilt: (i === 2 ? -1 : 1) * (0.1 * swing * (1 - calm) - 0.07 * calm), l: 0.6, r: 1,
    },
  };
}
const LONG = 8.45;
export const ribbonEnds = () => LANES.map((x) => { const [z0, z1] = [BOOTH_Z - LONG, BOOTH_Z - 0.3]; return [TOP.pt(x - 1.3, 0, z1), TOP.pt(x + 1.3, 0, z1), TOP.pt(x + 1.3, 0, Math.max(z0, -4.6)), TOP.pt(x - 1.3, 0, Math.max(z0, -4.6))]; });
/** What the way into H.23 carries itself */
export const carried = { ribbons: false, you: false, board: false };
function ribbon(ctx, i, t, s) {
  const reach = out(i, t, s);
  if (reach <= 0.02) return;
  const z = BOOTH_Z - 0.25 - reach;
  // it always shows the same part of the text at the same place of the paper: the end of the paper is the lower edge
  const picture = ribbonArt(i);
  const d = 12.4;
  const wave = 0.2 * (1 - 0.35 * lin(3, 8, reach));
  const lift = (v) => { const m = v * d; const near = Math.max(0, 1 - m / 1.1); return wave * (0.5 + 0.5 * Math.sin(m * 2.5 + i * 2 - t * 0.7)) + 0.26 * near * near; };
  const shift = (v) => 0.12 * Math.sin(v * d * 0.85 + i * 2.1);
  // its shadow on the floor
  const quad = [TOP.pt(LANES[i] - 1.42, 0, z + 0.1), TOP.pt(LANES[i] + 1.62, 0, z + 0.1), TOP.pt(LANES[i] + 1.62, 0, BOOTH_Z), TOP.pt(LANES[i] - 1.42, 0, BOOTH_Z)];
  form(ctx, quad, rgba('#050822', 0.5));
  lay(ctx, TOP, picture, { x: LANES[i], z, w: 2.6, d, from: 0, to: reach / d, lift, shift, step: 1.5 });
  // the roll it comes from
  const k = TOP.k(z);
  const [x, y] = TOP.pt(LANES[i] + shift(0), 0, z);
  const r = (0.12 + 0.2 * lin(LONG, 1, reach)) * s2(lin(0, 0.9, reach)) * k; // it swells out of the slot
  if (y - r > H + 20) return;
  form(ctx, (q) => q.roundRect(x - 1.33 * k, y - 0.26 * k - r * 1.6, 2.66 * k, r * 2, r), '#ead9b4', sh(0, y - 0.3 * k - r * 1.7, 0, y - 0.2 * k - r * 0.5, '#fff8e4', 1), sh(0, y - 0.22 * k + r * 0.5, 0, y - 0.3 * k - r * 0.6, '#8a6a66', 0.85));
}
function you(ctx, t, nod = 0.2) {
  personF(ctx, ME.x, ME.y, ME.h, { t, back: 1, away: 0.9, turn: 0.25 * Math.sin(t * 0.8), nod, l: 0.8, r: 0.8, shade: 0.7 });
}
/** The outline of your bill on the floor of the gym, and the rect of the picture before in it */
const DROPPED = { x: 632, y: 842, w: 118, rot: -0.14 };
export const droppedOutline = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => [DROPPED.x + x * 59 * Math.cos(DROPPED.rot) - y * 76 * Math.sin(DROPPED.rot), DROPPED.y + x * 59 * Math.sin(DROPPED.rot) + y * 76 * Math.cos(DROPPED.rot)]);
/** H.20 → H.21: the bench is pulled away, and the clipboard alone falls away from us and lies on the floor of the gym. edge = its outline in the picture before, push = the camera of that picture */
export const boardFalls = (edge) => (ctx, u, before, after, t, s) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const outline = edge(t, s);
  const [[ax, ay], [bx, by]] = outline;
  const [[cx, cy], [dx, dy]] = droppedOutline;
  const [long, goal] = [Math.hypot(bx - ax, by - ay), Math.hypot(dx - cx, dy - cy)];
  const share = q4(u);
  const size = Math.exp(mix(0, Math.log(goal / long), share));
  const turn = (Math.atan2(dy - cy, dx - cx) - Math.atan2(by - ay, bx - ax)) * share;
  const middle = (points) => [0, 1].map((axis) => points.reduce((sum, point) => sum + point[axis], 0) / points.length);
  const [from, to] = [middle(outline), middle(droppedOutline)];
  const way = (1 - size) / (1 - goal / long); // it runs towards one point, like something that falls
  const [mx, my] = [mix(from[0], to[0], way), mix(from[1], to[1], way)];
  // the floor comes out of the dark, a little too close at first
  const near = 1 + 0.5 * (1 - share);
  carried.board = true;
  ctx.save();
  ctx.translate(to[0], to[1]);
  ctx.scale(near, near);
  ctx.translate(-to[0], -to[1]);
  after(ctx);
  ctx.restore();
  carried.board = false;
  const pulled = 2060 * q4(lin(0, 0.62, u));
  if (pulled < W) { // the bench is pulled away from under it, to the right, with your hand
    bench.board = false;
    ctx.save();
    ctx.beginPath();
    ctx.rect(pulled, 0, W, H);
    ctx.clip();
    ctx.translate(pulled, 0);
    before(ctx);
    ctx.restore();
    bench.board = true;
    form(ctx, rect(pulled - 60, -10, 60, H + 20), null, sh(pulled + 4, 0, pulled - 60, 0, '#050822', 0.7 * lin(0, 0.1, u)));
  }
  const landed = s2(lin(0.82, 0.95, u));
  placed(ctx, mx + mix(33, 5, share) + 50 * Math.sin(Math.PI * share), my + mix(43, 6, share) + 60 * Math.sin(Math.PI * share), size, turn, (c) => { c.translate(-from[0], -from[1]); form(c, outline, rgba('#050822', 0.5 * lin(0.1, 0.4, u) * (1 - landed))); });
  if (landed < 1) placed(ctx, mx, my, size, turn, (c) => {
    c.translate(-from[0], -from[1]);
    c.beginPath();
    outline.forEach(([x, y]) => c.lineTo(x, y));
    c.clip();
    before(c);
  });
  if (landed > 0) { ctx.save(); ctx.globalAlpha *= landed; dropped(ctx, t); ctx.restore(); }
  return undefined;
};
const dropped = (ctx, t) => clipboard(ctx, DROPPED.x, DROPPED.y, DROPPED.w, { rot: DROPPED.rot, heads: [0, 0, 0], den: 0.5, t, pen: false });
export function excusesShot(ctx, t, s) {
  ctx.drawImage(topArt(), 0, 0);
  const swell = s2(lin(s.w('excuses') - 0.4, s.w('excuses') + 0.2, t));
  const [k, y] = [TOP.k(BOOTH_Z), TOP.Y(0, BOOTH_Z)];
  excuses(ctx, t, s, true);
  if (!carried.ribbons) LANES.forEach((_, i) => out(i, t, s) > 1.2 && ribbon(ctx, i, t, s));
  LANES.forEach((x, i) => {
    const px = TOP.X(x, BOOTH_Z);
    halo(ctx, px, y + 20, 270, P.c2, 0.7, { flat: 0.5 });
    const h = 3.1 * k;
    booth(ctx, px + (1 - swell) * osc(t, 1, i), y, h, { who: MACHINES[i], name: 1, t: t + i, den: 0.5, ...thrower(i, t, s) });
    // its roof, because we look down on it
    form(ctx, [[px - 0.262 * h, y - 0.975 * h], [px + 0.262 * h, y - 0.975 * h], [px + 0.235 * h, y - 1.16 * h], [px - 0.235 * h, y - 1.16 * h]], '#1b2568', sh(0, y - 0.96 * h, 0, y - 1.1 * h, '#6d86dc', 0.6));
  });
  excuses(ctx, t, s, false);
  if (!carried.ribbons) LANES.forEach((_, i) => out(i, t, s) <= 1.2 && ribbon(ctx, i, t, s));
  if (!carried.board) dropped(ctx, t);
  if (carried.ribbons || carried.you) return;
  form(ctx, (q) => q.ellipse(ME.x + 6, ME.y + 2, 74, 26, 0, 0, 7), rgba('#050822', 0.6));
  you(ctx, t);
  heap(ctx, s2(lin(s.w('polite') + 0.4, s.w('polite') + 1.2, t)));
}
/** The paper that has piled up round your knees */
function heap(ctx, up) {
  if (up <= 0) return;
  HEAP.forEach(({ x, y, turn, kind }) => placed(ctx, ME.x + 22 + x, ME.y + y + 330 * (1 - up), 1, 0, (c) => {
    c.transform(1, 0, 0, 0.62, 0, 0);
    c.rotate(turn);
    form(c, rect(-68, -92, 150, 200), rgba('#1b1440', 0.4));
    c.translate(-75, -100);
    loose(c, kind);
  }));
}
const HEAP = (() => {
  const [a, b, c] = [71, 72, 73].map((seed) => chances(seed, 44));
  return Array.from({ length: 44 }, (_, n) => {
    const row = Math.floor(n / 11); // four rows, the front one last and lowest
    const u = ((n % 11) + 0.5 + 0.7 * (a[n] - 0.5)) / 11 - 0.5;
    return { x: u * (250 + 40 * row), y: -40 + row * 40 + 190 * u * u + 16 * b[n], turn: (c[n] - 0.5) * 2.2 + u, kind: n % 9 === 5 ? n % 3 : 3 + (n % 3) };
  });
})();

// ── H.23 · one word ──
const SHEET = { x: 330, y: -60, w: 1260, h: 936 };
const noArt = () => art('129 page of the no', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.1 + (y > 850 ? 0.5 * Math.exp(-((Math.hypot((x - 960) * 0.5, (y - 880) * 1.6) / 330) ** 2)) : 0.2 * Math.exp(-((Math.hypot(x - 960, y - 400) / 760) ** 4))), [[0, '#070a28'], [0.35, '#141c60'], [0.7, '#4a4a94'], [1, '#c9a98c']], { grain: 0.28, seed: 95 }), 0, 0);
}, 1);
const page = (ctx, a = 1) => {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  stamp(ctx, 'page of the no sheet', SHEET.w, SHEET.h, (c) => form(c, rect(0, 0, SHEET.w, SHEET.h), '#ecdcb8', sh(-40, 0, 560, 380, '#fffaea', 0.95), sh(SHEET.w + 60, SHEET.h + 60, 560, 380, '#7a5c86', 0.75)), SHEET.x, SHEET.y, 1, 1);
  ctx.restore();
};
export function noShot(ctx, t, s) {
  ctx.drawImage(noArt(), 0, 0);
  halo(ctx, 960, 380, 1100, P.amber, 0.22);
  if (!carried.ribbons) page(ctx);
  const said = s.w('no');
  words(ctx, t, [{ w: 'NO.', t: said }], 960, 420, { size: 104, align: 'center', color: '#2a2146' });
  form(ctx, [[ME.x - 34, ME.y], [ME.x + 34, ME.y], [ME.x + 74, 1100], [ME.x - 74, 1100]], rgba('#070a28', 0.55));
  if (!carried.you) you(ctx, t, 0.75);
}
/** H.22 → H.23: the three ribbons rise, close up and are one empty page. You stay where you are. */
export function ribbonsClose(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const show = s2(lin(0.1, 0.7, u));
  carried.ribbons = true;
  carried.you = true;
  before(ctx);
  ctx.save();
  ctx.globalAlpha *= show;
  after(ctx);
  ctx.restore();
  carried.ribbons = false;
  carried.you = false;
  const third = SHEET.w / 3;
  ribbonEnds().forEach((quad, i) => {
    const share = q4(lin(0.03 * i, 0.86 + 0.03 * i, u));
    const goal = rect(SHEET.x + i * third, SHEET.y, third + 1, SHEET.h);
    const now = quad.map(([x, y], n) => [mix(x, goal[n][0], share), mix(y, goal[n][1], share)]);
    const [left, right] = [Math.min(now[0][0], now[3][0]), Math.max(now[1][0], now[2][0])];
    form(ctx, now, '#ecdcb8', sh(left - 20, 0, mix(left, right, 0.45), 0, '#fffaea', 0.9 * (1 - share) + 0.3), sh(right + 10, 0, mix(left, right, 0.7), 0, '#a88a72', 0.7 * (1 - share)));
  });
  const print = 1 - lin(0.02, 0.24, u);
  if (print > 0) {
    ctx.save();
    ctx.globalAlpha *= print;
    carried.you = true;
    before(ctx);
    carried.you = false;
    ctx.restore();
  }
  page(ctx, s2(lin(0.8, 1, u)));
  you(ctx, t, mix(0.2, 0.75, s2(u)));
  heap(ctx, 1 - q4(lin(0, 0.5, u)));
}

// ── H.26 · the counter ──
const PANE = { x0: 250, x1: 1670, top: 150, bottom: 640, slats: 14 }; // the window of the counter, and the blind that can hang in it
const RAIL = { y: 634, h: 46 };
const counterArt = () => art('129 bank counter', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.14 + 0.5 * Math.exp(-((Math.hypot((x - 960) * 0.8, y - 330) / 430) ** 1.8)), [[0, '#070a28'], [0.35, '#101c5c'], [0.7, '#1c5a8c'], [1, '#48b4cc']], { grain: 0.28, seed: 101 }), 0, 0);
  const wood = ['#3a2f6c', '#c98a56', '#141546'];
  // the wall round the window, with a warm lamp on our side of it
  form(c, (q) => { q.rect(-10, -10, W + 20, 720); q.moveTo(PANE.x0, PANE.top); q.lineTo(PANE.x0, 720); q.lineTo(PANE.x1, 720); q.lineTo(PANE.x1, PANE.top); q.closePath(); }, wood[0], sh(-60, 720, 420, 300, wood[1], 0.55), sh(1960, 0, 1300, 420, wood[2], 0.9));
  form(c, (q) => { q.rect(PANE.x0 - 22, PANE.top - 22, PANE.x1 - PANE.x0 + 44, 640); q.moveTo(PANE.x0, PANE.top); q.lineTo(PANE.x0, 740); q.lineTo(PANE.x1, 740); q.lineTo(PANE.x1, PANE.top); q.closePath(); }, '#7a4a3c', sh(0, PANE.top - 26, 0, PANE.top, '#ffd9a0', 0.75), sh(PANE.x0 - 30, 0, PANE.x0, 0, '#ffd9a0', 0.6), sh(PANE.x1 + 26, 0, PANE.x1 - 4, 0, wood[2], 0.8));
  type(c, 'INFORMATION', 960, 108, { size: 54, font: 'sans', weight: 700, sp: 16, align: 'center', color: '#ffe3a8' });
  // the top of the counter, lit by a warm lamp on our side
  form(c, [[-10, 676], [W + 10, 676], [W + 10, H + 10], [-10, H + 10]], '#5a3a5c', sh(700, 1130, 800, 720, wood[1], 0.9), sh(960, 660, 960, 740, '#2f7a9c', 0.75), sh(1980, 900, 1300, 850, wood[2], 0.85));
  form(c, rect(560, 676, 800, 26), '#0b0f38'); // the tray under the glass
}, 1);
const railArt = (ctx) => {
  form(ctx, rect(PANE.x0, RAIL.y, PANE.x1 - PANE.x0, RAIL.h), TONE.brass[0], sh(0, RAIL.y - 6, 0, RAIL.y + 26, TONE.brass[1], 0.95), sh(0, RAIL.y + RAIL.h + 8, 0, RAIL.y + 22, TONE.brass[2], 0.95));
  form(ctx, (q) => q.roundRect(890, RAIL.y + 12, 140, 20, 10), TONE.brass[2], sh(0, RAIL.y + 8, 0, RAIL.y + 26, '#2a1834', 0.8));
};
const CLERKS = [{ who: 'claude', x: 560, h: 676, turn: 0.45 }, { who: 'chatgpt', x: 900, h: 686, turn: 0 }, { who: 'gemini', x: 1240, h: 676, turn: 0.45 }];
/** What the ways carry themselves: the slats from the threads, the rail into the camera */
export const held = { slats: null, rail: false, you: false, rises: 0 }; // slats = the function that draws them on the way, rises = how far below their place the things on our side still are
const SLAT = (PANE.x1 - PANE.x0) / PANE.slats;
/** One slat of the blind, cloth with a golden cord in it. wide = how much of its face we see */
const slat = (ctx, x, y0, y1, wide) => {
  if (y1 <= y0) return;
  form(ctx, rect(x - wide / 2, y0, wide, y1 - y0), '#8f7f9e', sh(x - wide * 0.7, 0, x + wide * 0.2, 0, '#ffe6b8', 0.9), sh(x + wide * 0.7, 0, x, 0, '#2c2560', 0.85));
  form(ctx, rect(x - 1.5, y0, 3, y1 - y0), TONE.thread);
};
/** Where slat i hangs: closed 1 = the blind covers the window, 0 = it is drawn to both sides and stands there edge on */
const slatAt = (i, closed) => {
  const half = PANE.slats / 2;
  const parked = i < half ? PANE.x0 + 10 + i * 12 : PANE.x1 - 10 - (PANE.slats - 1 - i) * 12;
  return [mix(parked, PANE.x0 + (i + 0.5) * SLAT, closed), mix(13, SLAT * 0.9, closed)];
};
const BELL = { x: 262, y: 800 };
/** The bell on the counter. You have rung it, it still trembles */
const bell = (ctx, tremble) => placed(ctx, BELL.x + 3 * tremble, BELL.y, 1, 0.03 * tremble, (c) => {
  form(c, (q) => q.ellipse(16, 30, 124, 24, 0, 0, 7), rgba('#1d1030', 0.55));
  form(c, (q) => q.roundRect(-104, 8, 208, 24, 12), TONE.steel[2], sh(-110, 0, 20, 0, TONE.steel[1], 0.6));
  form(c, (q) => { q.arc(0, 10, 88, Math.PI, 0); q.closePath(); }, TONE.brass[0], orb(-34, -40, 90, TONE.brass[1], 0.95), sh(96, 20, 20, -20, TONE.brass[2], 0.85));
  form(c, rect(-6, -94, 12, 20), TONE.brass[2]);
  form(c, (q) => q.ellipse(0, -96, 20, 11, 0, 0, 7), TONE.brass[1]);
});
export function counterShot(ctx, t, s) {
  ctx.drawImage(counterArt(), 0, 0);
  // the three who looked: the one in the middle passes the note, then all of them would rather not be seen
  const [sorry, checked] = [s.w('Sorry'), s.w('checked')];
  halo(ctx, 900, 380, 640, P.c2, 0.45, { flat: 0.6 });
  ctx.save();
  ctx.beginPath();
  ctx.rect(PANE.x0, PANE.top, PANE.x1 - PANE.x0, RAIL.y + 10 - PANE.top);
  ctx.clip();
  CLERKS.forEach(({ who, x, h, turn }, i) => {
    const away = s2(lin(checked - 0.1 + 0.07 * i, checked + 0.7 + 0.07 * i, t));
    const passes = i === 1 ? lin(sorry - 0.5, sorry - 0.1, t) * (1 - s2(lin(sorry + 0.15, sorry + 0.45, t))) : 0;
    const side = [1, 0, -1][i];
    aiFigure(ctx, x + osc(t, 3, i), 850 - 14 * passes + 235 * away, h, { who, t: t + i, flip: i === 2, arms: 'pocket', turn: turn * (1 - away) + 0.5 * Math.sin(t * 10 + i) * away * (1 - away), nod: 0.15 - 0.85 * Math.max(0.8 * away, 0.7 * passes), tilt: 0.1 * side * (1 - away) + 0.13 * (i - 1) * away, talk: i === 1 ? 0.8 * lin(sorry - 0.1, sorry + 0.1, t) * (1 - lin(checked + 0.2, checked + 0.5, t)) : 0, glow: 0.5 });
  });
  // the glass: two pale stripes that wander as you move your head
  ctx.globalCompositeOperation = 'screen';
  for (const [x, wide, a] of [[430, 150, 0.1], [640, 46, 0.13], [1390, 90, 0.08]]) { const dx = x + 26 * Math.sin(t * 0.9); form(ctx, [[dx + 240, PANE.top], [dx + 240 + wide, PANE.top], [dx - 60 + wide, 660], [dx - 60, 660]], rgba('#bfe8ff', a)); }
  ctx.restore();
  if (held.slats) held.slats(ctx); else for (let i = 0; i < PANE.slats; i++) { const [x, wide] = slatAt(i, 0); slat(ctx, x, PANE.top, PANE.bottom, wide); }
  ctx.save();
  ctx.translate(0, 760 * held.rises);
  const pushed = xo(lin(s.w('Sorry') - 0.42, s.w('Sorry') + 0.25, t));
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, RAIL.y + RAIL.h + 6, W, H);
  ctx.clip();
  placed(ctx, 900, mix(560, 818, pushed), 1, -0.025, (c) => {
    form(c, rect(-420, -92, 860, 226), rgba('#1d1030', 0.5));
    form(c, rect(-430, -108, 860, 226), '#ead9b4', sh(-460, -120, 120, 60, '#fff8e4', 0.95), sh(460, 130, 160, 20, '#a88a72', 0.7));
    words(c, t, [{ w: '“Sorry,', t: s.w('Sorry') }, { w: 'we', t: s.w('we checked') }, { w: 'checked”', t: s.w('checked') }], 0, 34, { size: 112, font: 'italic', align: 'center', color: '#2a2146' });
  });
  ctx.restore();
  if (!held.rail) railArt(ctx);
  bell(ctx, Math.sin(t * 52) * Math.exp(-3.4 * Math.max(0, t - s.a + 0.1)));
  if (!held.you) youAtCounter(ctx, t, checked);
  ctx.restore();
}
/** You, close to the glass. checked = when the last word is said */
const youAtCounter = (ctx, t, checked) => personF(ctx, 1690, 2010, 1560, { t, back: 1, away: 0.7, turn: -0.5, nod: 0.05 - 0.2 * s2(lin(checked, checked + 0.5, t)), l: 1, r: 0.05, shade: 0.8 });
/** H.25 → H.26: the threads fall past us, each one becomes the cord in a slat of a blind. The blind is drawn, and behind it is the counter. */
export function threadsToBlind(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const covers = u > 0.46; // the slats stand close, nothing of the sky is to be seen between them
  const closed = 1 - q4(lin(0.44, 1, u));
  const land = s2(lin(0.45, 0.62, u)); // from the full height of the picture to that of the window
  const spread = mix(W / (PANE.x1 - PANE.x0) * 1.04, 1, land);
  const slats = (c) => {
    for (let i = 0; i < PANE.slats; i++) {
      const fall = q4(lin(0.012 * ((i * 5) % 14), 0.24 + 0.012 * ((i * 5) % 14), u));
      const [x, wide] = slatAt(i, closed);
      const grown = s2(lin(0.24, 0.45, u));
      const [y0, y1] = [mix(-20, PANE.top, land), mix(H + 20, PANE.bottom, land)];
      slat(c, 960 + (x - 960) * spread, y0, mix(y0, y1, fall), Math.max(3, mix(3, wide * spread * mix(1, 1.14, 1 - land), grown)));
    }
  };
  if (covers) {
    held.slats = slats;
    held.rises = 1 - s2(lin(0.46, 0.74, u));
    after(ctx);
    held.slats = null;
    held.rises = 0;
  } else {
    before(ctx);
    slats(ctx);
  }
  return undefined;
}

// ── H.27 · you stop the camera ──
const LENS = { x: 1118, y: 452 };
const studioArt = () => art('129 studio', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.1 + 0.62 * Math.exp(-((Math.hypot((x - 1230) * 0.85, y - 330) / 560) ** 1.5)) * (y > 930 ? 0.7 : 1), [[0, '#0b0f38'], [0.25, '#241f5e'], [0.5, '#6a3f62'], [0.75, '#c67a3e'], [1, '#ffd98a']], { grain: 0.28, seed: 111 }), 0, 0);
  // the back wall of the studio: a cloth that rolls out over the floor
  form(c, [[-10, 930], [W + 10, 930], [W + 10, H + 10], [-10, H + 10]], rgba('#0b0f38', 0.35), sh(0, H, 0, 930, '#0b0f38', 0.7));
}, 1);
const HULL = ['#27336f', '#7f97e6', '#0d1238'];
const reelArt = (c) => {
  form(c, (q) => q.arc(170, 170, 166, 0, 7), HULL[0], orb(120, 110, 210, HULL[1], 0.55));
  form(c, (q) => { for (let i = 0; i < 5; i++) { const a = (i * 2 * Math.PI) / 5; const [x, y] = [170 + 92 * Math.cos(a), 170 + 92 * Math.sin(a)]; q.moveTo(x + 40, y); q.arc(x, y, 40, 0, 7); } }, HULL[2]);
  form(c, (q) => q.arc(170, 170, 24, 0, 7), TONE.brass[0], orb(162, 160, 26, TONE.brass[1], 0.9));
};
/** The film camera from the side, its lens towards the right */
const cameraArt = () => art('129 film camera', 1260, H, (c) => {
  const part = (outline, x0, y0, y1) => form(c, outline, HULL[0], sh(x0, y0 - 20, x0 + 40, y0 + (y1 - y0) * 0.45, HULL[1], 0.6), sh(0, y1 + 30, 0, y0 + (y1 - y0) * 0.35, HULL[2], 0.85));
  for (const [x0, x1, wide] of [[610, 330, 34], [640, 960, 34], [625, 640, 30]]) form(c, [[x0 - wide, 640], [x0 + wide, 640], [x1 + wide * 0.7, H + 10], [x1 - wide * 0.7, H + 10]], HULL[2], sh(x1 + 90, 900, x0 - 30, 860, '#5a4a92', 0.6)); // tripod
  part((q) => q.roundRect(520, 612, 210, 58, 16), 520, 612, 670);
  part((q) => q.roundRect(330, 306, 520, 310, 34), 330, 306, 616); // body
  part((q) => q.roundRect(236, 356, 110, 84, 18), 236, 356, 440); // eyepiece
  form(c, (q) => q.roundRect(384, 360, 300, 200, 20), HULL[2], sh(384, 560, 520, 470, '#3b4a94', 0.6));
  part(rect(850, 372, 116, 160), 850, 372, 532); // barrel
  form(c, rect(892, 366, 26, 172), TONE.brass[0], sh(0, 366, 0, 420, TONE.brass[1], 0.9), sh(0, 540, 0, 470, TONE.brass[2], 0.9));
  part([[966, 372], [1100, 300], [1100, 604], [966, 532]], 966, 300, 604); // hood of the lens
  form(c, rect(1096, 292, 22, 320), HULL[0], sh(1124, 0, 1100, 0, '#ffd98a', 0.95));
}, 1);
/** The slate that hangs from the tripod: what this film would be called */
const slateArt = (c) => {
  form(c, rect(0, 54, 470, 220), '#171c4c', sh(0, 40, 200, 180, '#4a5cae', 0.6));
  form(c, rect(0, 0, 470, 50), '#e9e2d2', sh(470, 60, 260, 10, '#a88a92', 0.6), (q) => { q.fillStyle = '#171c4c'; for (let i = 0; i < 5; i++) { q.beginPath(); for (const [x, y] of [[i * 104 - 10, 50], [i * 104 + 42, 50], [i * 104 + 72, 0], [i * 104 + 20, 0]]) q.lineTo(x, y); q.fill(); } });
  type(c, '“SORRY,', 235, 146, { size: 78, align: 'center', color: P.cream });
  type(c, 'WE CHECKED”', 235, 232, { size: 74, align: 'center', color: P.cream });
};
/** Where the lamp of the studio hangs: on the way into 1.01 it goes along and is the lamp over the desk */
export const SET_LAMP = { x: 1240, y: 92 };
export function lensShot(ctx, t, s) {
  const touch = s.w('film') + 0.05; // your hand lies on the lens
  const near = lin(s.a - 0.5, touch - 0.42, t);
  const x = mix(1790, 1452, near);
  const up = s2(lin(touch - 0.62, touch, t));
  const stop = lin(touch, touch + 0.5, t);
  const pushIn = 1 + 0.07 * lin(s.a + 0.5, s.b + 0.6, t);
  const shake = touch < t ? 5 * Math.exp(-(t - touch) * 7) * Math.sin((t - touch) * 34) : 0;
  ctx.save();
  ctx.translate(SET_LAMP.x * (1 - pushIn), SET_LAMP.y * (1 - pushIn));
  ctx.scale(pushIn, pushIn);
  ctx.drawImage(studioArt(), 0, 0);
  ctx.save();
  ctx.translate(shake - 8 * up * (1 - stop), 0);
  const turned = 2.6 * (Math.min(t, touch) + 0.25 * (1 - (1 - stop) ** 2)); // the reels run down when you cover the lens
  for (const [rx, ry, size] of [[452, 172, 1], [748, 190, 0.86]]) placed(ctx, rx, ry, size, turned, (c) => stamp(c, 'film reel', 340, 340, reelArt, -170, -170));
  ctx.drawImage(cameraArt(), 0, 0, 1260, H);
  const on = 1 - lin(touch, touch + 0.12, t);
  if (on > 0) halo(ctx, 786, 344, 90, P.amber, 0.8 * on);
  form(ctx, (q) => q.arc(786, 344, 13, 0, 7), on > 0 ? P.amber : '#4a3a5c');
  placed(ctx, 625, 652, 1, -0.03 + 0.012 * Math.sin(t * 1.6) + shake * 0.004, (c) => { form(c, rect(-3, -14, 6, 40), TONE.brass[2]); stamp(c, 'slate of the film', 470, 274, slateArt, -235, 14, 0.82); });
  ctx.restore();
  // you, with one hand on the lens
  halo(ctx, LENS.x + 60, LENS.y - 40, 330, P.g1, 0.5 * (1 - 0.45 * up));
  const stride = 1 - s2(lin(touch - 0.75, touch - 0.4, t));
  const bend = -0.35 * up;
  const step = 0.6 * 1270;
  personS(ctx, x, 1420, 1270, { t, flip: true, ph: (1452 - x) / step, amp: stride, arms: up > 0 ? 'none' : 'down', lean: bend, nod: -0.2 * up, l: 0.8, r: 0.5, shade: 0.75, front: 0.3 });
  if (up > 0) { // the arm that stops it: the palm flat on the glass
    const [coat, coatLit, coatDark] = LOOK.yellow.coat;
    const [sx, sy] = [x + 12, 516];
    const [hx, hy] = [mix(x - 50, LENS.x + 44, up), mix(960, LENS.y + 30, up) + 0.4 * shake];
    const [ex, ey] = [mix(sx - 10, sx - 96, up), mix(sy + 230, sy + 172, up)];
    form(ctx, limb([[sx, sy], [ex, ey]], [70, 62]), coat, sh(ex - 80, 0, ex + 30, 0, coatLit, 0.7), sh(sx + 80, sy + 90, sx - 20, sy + 40, coatDark, 0.55));
    hand(ctx, hx, hy, 330, { look: LOOK.yellow, pose: mixPose(POSE.relaxed, POSE.flat, up), side: 'left', yaw: -120, pitch: 2, roll: mix(-160, -4, up), elbow: [ex, ey], t, l: 0.9, r: 0.5, top: 0.7 });
  }
  ctx.restore();
  if (!alongWith.lamp) workLamp(ctx, SET_LAMP.x, SET_LAMP.y, t);
}
/** H.26 → H.27: the rail of the counter is hinged at its left end and swings up like a clapper. Under it lies the picture of the camera. */
export function clapper(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const swing = -1.4 * q4(lin(0.06, 1, u));
  const drop = q4(lin(0.02, 0.8, u));
  const [hx, hy] = [mix(PANE.x0, -60, q4(lin(0, 0.3, u))) - 300 * q4(lin(0.5, 1, u)), RAIL.y + RAIL.h / 2];
  held.rail = true;
  held.you = true;
  after(ctx);
  // the counter sinks, the window above the rail goes with it
  const far = 3200;
  ctx.save();
  ctx.beginPath();
  for (const [x, y] of [[-10, -10], [hx + far, -10], [hx + far * Math.cos(swing), hy + far * Math.sin(swing)], [hx, hy], [-10, hy]]) ctx.lineTo(x, y);
  ctx.clip();
  before(ctx);
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, hy + (H - hy + 10) * drop, W, H);
  ctx.clip();
  ctx.translate(0, (H - hy + 10) * drop);
  before(ctx);
  ctx.restore();
  held.rail = false;
  held.you = false;
  placed(ctx, hx, hy, 1, swing, (c) => {
    const long = mix(PANE.x1 - PANE.x0, 2300, q4(lin(0, 0.4, u)));
    const thick = mix(RAIL.h, 120, q4(lin(0, 0.5, u)));
    const outline = rect(0, -thick / 2, long, thick);
    form(c, outline, TONE.brass[0], sh(0, -thick * 0.62, 0, thick * 0.06, TONE.brass[1], 0.95), sh(0, thick * 0.65, 0, 0, TONE.brass[2], 0.95), (q) => {
      q.fillStyle = rgba(TONE.brass[2], 1 - lin(0, 0.2, u));
      q.beginPath();
      q.roundRect(890 - PANE.x0, 12 - RAIL.h / 2, 140, 20, 10);
      q.fill();
      q.globalAlpha *= s2(lin(0.08, 0.4, u));
      q.fillStyle = '#141546';
      for (let i = 0; i < 14; i++) { q.beginPath(); for (const [x, y] of [[i * 190, thick], [i * 190 + 95, thick], [i * 190 + 215, -thick], [i * 190 + 120, -thick]]) q.lineTo(x, y); q.fill(); }
    });
  });
  const gone = 1400 * q4(lin(0, 0.7, u)); // you leave the picture as a whole, downwards, in front of it
  if (gone < 1300) placed(ctx, 0, gone, 1, 0, (c) => youAtCounter(c, t, t - 1));
  return undefined;
}
