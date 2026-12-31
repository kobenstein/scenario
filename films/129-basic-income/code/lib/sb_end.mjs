// S.76 to S.78: the board has turned over. On its underside are the pencil lines of this film: they become form, the form gets light, and a note with a brass pin says where to go.
import { art, canvas, form, halo, lin, mix, P, prng, rgba, sh, soft, stage } from '../../../../bausatz/index.mjs';
import { pinNote, placed } from './signs.mjs';
import { boardArt, F, kite, land, sitting } from './sb_land.mjs';
import { filmed, glow, ground, inside, motes, rect, settle, stroke, track } from './sb_parts.mjs';

const BOARD = { x: 960, y: 520, w: 2240, h: 524 * 1.6 };
const benchArt = () => art('129k bench', 2600, 1500, (c) => c.drawImage(ground('k bench', 2600, 1500, [[1700, 500, 700, 1.4, 0.45]], { stops: [[0, '#1c1a40'], [0.4, '#4a3f6e'], [0.7, '#8a607c'], [0.9, '#d99a78'], [1, '#ffd9a0']], low: 0.16, seed: 1431 }), 0, 0));
// The picture on the board is one of this film, the one that was there a moment ago: you on the box, the cheque as a kite, the land. It is painted once with the real parts, and the pencil lines and the flat colours are taken from it, so all three lie exactly on each other
const PIC = { w: 1200, h: 640 };
const ZOOM = 0.625; // 1920 px of the film on 1200 px of the board
const VIEW = { yh: 560, you: [640, 930, 640], kite: [935, 150, 430] };
const scenery = (c) => {
  land(c, 3, stage({ x: 0.4, h: 2.6, d: 8.6, yh: VIEW.yh, f: F }), { out: () => 0 });
  c.save(); c.translate(VIEW.you[0], VIEW.you[1]); sitting(c, 0, 0, VIEW.you[2], 0, { steam: 0 }); c.restore();
};
const flying = (c, t) => {
  const tie = kite(c, ...VIEW.kite, t, { tail: 0.42 });
  const [x, y, h] = VIEW.you;
  const grip = [x + 0.19 * h, y - 0.515 * h];
  stroke(c, [grip, [mix(grip[0], tie[0], 0.5) + 40, mix(grip[1], tie[1], 0.5) + 60 + 8 * Math.sin(t * 1.9)], tie], '#fff0c4', 5, { smooth: 50 });
};
const litArt = () => art('129k board picture lit', PIC.w, PIC.h, (c) => { c.scale(ZOOM, ZOOM); scenery(c); }, 1.25);
/** The same picture without its grain, as numbers: [r, g, b] per pixel, PIC.w × PIC.h */
const numbers = () => {
  const [, c] = canvas(PIC.w, PIC.h);
  c.drawImage(soft('129k board picture soft', PIC.w, PIC.h, (q) => { q.scale(ZOOM, ZOOM); scenery(q); flying(q, 0); }, 2.2, 1), 0, 0, PIC.w, PIC.h);
  return c.getImageData(0, 0, PIC.w, PIC.h);
};
let two = null;
/** Its flat colours (a dozen of them, no light) and its pencil lines */
const layers = () => {
  if (two) return two;
  const { w, h } = PIC;
  const { data } = numbers();
  // a dozen colours, found by going to and fro between pixels and means
  let tones = Array.from({ length: 13 }, (_, i) => { const p = 4 * (Math.floor(((i * 0.618) % 1) * w) + w * Math.floor(((i + 0.5) / 13) * h)); return [data[p], data[p + 1], data[p + 2]]; });
  const nearest = (p) => { let [best, far] = [0, Infinity]; tones.forEach(([r, g, b], i) => { const d = (data[p] - r) ** 2 + (data[p + 1] - g) ** 2 + (data[p + 2] - b) ** 2; if (d < far) [best, far] = [i, d]; }); return best; };
  for (let round = 0; round < 8; round++) {
    const sums = tones.map(() => [0, 0, 0, 0]);
    for (let p = 0; p < data.length; p += 4 * 37) { const sum = sums[nearest(p)]; sum[0] += data[p]; sum[1] += data[p + 1]; sum[2] += data[p + 2]; sum[3]++; }
    tones = tones.map((tone, i) => (sums[i][3] ? sums[i].slice(0, 3).map((v) => v / sums[i][3]) : tone));
  }
  const [flat, f] = canvas(w, h);
  const [lines, l] = canvas(w, h);
  const [flatData, lineData] = [f.createImageData(w, h), l.createImageData(w, h)];
  const v = prng(1441);
  const grey = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const p = i * 4;
    const tone = tones[nearest(p)];
    for (let q = 0; q < 3; q++) flatData.data[p + q] = tone[q];
    flatData.data[p + 3] = 255;
    grey[i] = 0.5 * data[p] + 0.6 * data[p + 1] + 0.4 * data[p + 2];
  }
  for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) {
    const i = y * w + x;
    const across = grey[i + 2] - grey[i - 2] + 0.5 * (grey[i + 2 - w] - grey[i - 2 - w] + grey[i + 2 + w] - grey[i - 2 + w]);
    const down = grey[i + 2 * w] - grey[i - 2 * w] + 0.5 * (grey[i + 2 * w - 1] - grey[i - 2 * w - 1] + grey[i + 2 * w + 1] - grey[i - 2 * w + 1]);
    const strong = lin(34, 105, Math.hypot(across, down));
    const p = i * 4;
    [lineData.data[p], lineData.data[p + 1], lineData.data[p + 2]] = [47, 42, 72];
    lineData.data[p + 3] = 235 * strong * (0.72 + 0.28 * v()); // lead on wood
  }
  f.putImageData(flatData, 0, 0); l.putImageData(lineData, 0, 0);
  two = { flat, lines };
  return two;
};
/** What a hand has gone over so far: it works from left to right, up and down. share 0..1 → the outline of that area, and where the hand is */
const ROWS = 7;
const swept = (share) => {
  const front = -140 + (PIC.w + 280) * share;
  const edge = Array.from({ length: 33 }, (_, i) => [front + 46 * Math.sin(i * 0.9 + 1) + 34 * Math.sin(i * 2.3), (i / 32) * PIC.h]);
  const turn = (share * ROWS) % 2;
  const y = PIC.h * (0.08 + 0.84 * (turn < 1 ? turn : 2 - turn));
  const near = edge[Math.round((y / PIC.h) * 32)];
  return { area: [[-160, 0], ...edge, [-160, PIC.h]], hand: [Math.max(20, Math.min(PIC.w - 20, near[0])), y] };
};
const AT = { x: 330, y: 176 };
const NOTE = { x: 1376, y: 250, w: 620 };
export const makingShot = filmed(track((s) => [
  [s.a - 0.6, 960, 520, 0.96], [s.w('films') + 0.1, 900, 500, 1.18, (u) => u], [s.w('knowledge') + 0.2, 985, 490, 1.3, (u) => u], [s.w('waitlist') + 0.1, 1080, 480, 1.04], [s.b + 0.6, 1140, 455, 1.18, (u) => u],
]), (ctx, t, s) => {
  ctx.drawImage(benchArt(), -340, -210);
  const { x, y, w, h } = BOARD;
  form(ctx, rect(x - w / 2 - 30, y - h / 2 + 44, w, h), rgba('#120e2a', 0.5));
  if (!makingShot.gone) ctx.drawImage(boardArt(true), x - w / 2, y - h / 2, w, h);
  // pencil, then flat colour, then light: each goes over the one before, from left to right
  const sketch = lin(s.a + 0.5, s.w('this are') + 0.45, t);
  const flat = lin(s.w('this are') + 0.35, s.w('my knowledge') + 0.05, t);
  const light = lin(s.w('my knowledge') + 0.05, s.w('soon') + 0.4, t);
  placed(ctx, AT.x, AT.y, 1, -0.008, (c) => {
    const frame = rect(0, 0, PIC.w, PIC.h);
    form(c, rect(12, 16, PIC.w, PIC.h), rgba('#2a1438', 0.4 * lin(0, 0.3, flat)));
    form(c, frame, rgba('#e6c9a0', 0.5 * lin(0, 0.15, sketch)), sh(1200, 0, 300, 500, '#ffe6bc', 0.5 * lin(0, 0.15, sketch)));
    const { flat: tones, lines } = layers();
    const over = (share, draw) => { if (share <= 0) return; inside(c, frame, (q) => (share < 1 ? inside(q, swept(share).area, draw) : draw(q))); };
    if (light < 1) { over(sketch, (q) => q.drawImage(lines, 0, 0)); over(flat, (q) => { q.drawImage(tones, 0, 0); q.save(); q.globalAlpha *= 0.55; q.drawImage(lines, 0, 0); q.restore(); }); }
    over(light, (q) => {
      const alive = Math.max(0, t - s.w('my knowledge'));
      q.drawImage(litArt(), 0, 0, PIC.w, PIC.h);
      glow(q, 820, 340, 420, '#ffe6a8', 0.4 + 0.08 * Math.sin(t * 2));
      q.save(); q.scale(ZOOM, ZOOM); flying(q, alive); q.restore();
      motes(q, t, { x: 0, y: 60, w: PIC.w, h: 560, count: 18, seed: 48, a: 0.8 });
    });
    const leaves = settle(s.w('are made') + 0.15, s.w('are made') + 0.65, t);
    if (light > 0 && light < 1) { const { hand: [hx] } = swept(light); inside(c, frame, (q) => glow(q, hx, 320, 260, '#ffe6a0', 0.75 * Math.sin(Math.PI * light), { flat: 1.6 })); }
    if (leaves < 1) { const [px, py] = swept(sketch).hand; placed(c, px + 900 * leaves, py + 500 * leaves, 1, -0.86 + 0.05 * Math.sin(t * 9), (q) => pencilArt(q)); }
  });
  // the note
  const pin = s.w('waitlist') - 0.06;
  const go = lin(pin - 0.22, pin, t);
  if (go > 0 && !makingShot.note) {
    const z = mix(1.5, 1, go ** 2);
    const shake = t > pin ? 0.05 * Math.sin((t - pin) * 24) * Math.exp(-7 * (t - pin)) : 0.12 * (1 - go);
    ctx.save(); ctx.globalAlpha *= Math.min(1, go * 2); placed(ctx, NOTE.x + 160 * (1 - go), NOTE.y - 120 * (1 - go), z, shake, (c) => pinNote(c, 0, 0, NOTE.w, { t: t * 0.6 })); ctx.restore();
    const hit = t - pin; if (hit > 0) glow(ctx, NOTE.x, NOTE.y, 260, '#ffe6a0', 0.8 * Math.exp(-6 * hit));
    const said = settle(s.w('pinned') - 0.08, s.w('pinned') + 0.2, t) * (1 - settle(s.w('comment') + 0.5, s.w('comment') + 0.9, t));
    if (said > 0) halo(ctx, NOTE.x, NOTE.y - 4, 150, P.g0, 0.7 * said);
  }
  motes(ctx, t, { x: 100, y: 60, w: 1800, h: 900, count: 26, seed: 47, a: 0.55 });
}, () => [1000, 500, 1420, 0.46, '#1a1638']);
/** A pencil, its tip at 0/0, it points down */
const pencilArt = (c) => { form(c, [[0, 0], [-13, -40], [13, -40]], '#e3c594', sh(16, 0, -6, 0, '#fff0cc', 0.8)); form(c, [[0, 0], [-4, -13], [4, -13]], '#1a1428'); form(c, rect(-13, -330, 26, 292), '#2f8f96', sh(18, 0, -6, 0, '#c9fff0', 0.85), sh(-16, 0, -4, 0, '#0f3f58', 0.7)); form(c, rect(-13, -352, 26, 24), '#c9983c', sh(16, 0, -8, 0, '#fff0b0', 0.9)); form(c, (q) => q.roundRect(-13, -384, 26, 34, 8), '#d98a94'); };
export const boardBox = makingShot.on(rect(BOARD.x - BOARD.w / 2, BOARD.y - BOARD.h / 2, BOARD.w, BOARD.h));
export const noteBox = makingShot.on(rect(NOTE.x - NOTE.w / 2, NOTE.y - 0.115 * NOTE.w, NOTE.w, 0.7 * NOTE.w));
/** The note stays in the picture while everything round it moves on. to = where it hangs in the next one */
export const noteOnItsWay = (to) => (ctx, u, share, t, s) => {
  const [a, b] = [noteBox(t, s), to()];
  const [w0, w1] = [a[1][0] - a[0][0], b[1][0] - b[0][0]];
  const w = mix(w0, w1, share);
  pinNote(ctx, mix((a[0][0] + a[1][0]) / 2, (b[0][0] + b[1][0]) / 2, share), mix(a[0][1] + 0.115 * w0, b[0][1] + 0.115 * w1, share), w, { t: t * 0.6 });
};
