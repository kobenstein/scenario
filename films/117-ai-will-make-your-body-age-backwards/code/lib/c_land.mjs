// Station C, the end: a tablet on a black table that is the night over a sleeping body, gold through its rivers to eleven lakes, and from above two hoops on the loops of one stream.
import { art, blob, circlePts, clamp, form, halo, lin, memo, mix, P, prng, q4, s2, spline, W, H } from '../../../../bausatz/index.mjs';
import { chandelier } from './chandelier.mjs';
import { body, fade, hoop, rim, you } from './signs.mjs';
import { box, faded, ground, near } from './c_kit.mjs';
import { molecule, RENTO, tablet } from './c_props.mjs';

const open = (points) => (c) => blob(c, points, { close: false });
const smooth = (points) => (c) => blob(c, points);

// ── the sleeping body as a range of mountains ──
const FLOOR = 838;
const RANGE = [[-200, 842], [40, 832], [96, 770], [112, 668], [168, 574], [250, 540], [326, 572], [366, 650], [404, 706], [462, 674], [520, 580], [596, 480], [720, 404], [850, 424], [960, 520], [1080, 556], [1210, 520], [1330, 420], [1440, 320], [1530, 356], [1586, 500], [1640, 650], [1700, 676], [1742, 610], [1776, 520], [1820, 516], [1846, 610], [1862, 760], [1930, 830], [2140, 842]];
const HEART = [716, 560];
/** Rivers: each a line from the heart outwards, [points, where it starts 0..1, how wide] */
const RIVERS = memo('c rivers', () => [
  [[HEART, [610, 610], [500, 716], [400, 750], [300, 700], [238, 632]], 0, 13], [[HEART, [820, 620], [960, 660], [1100, 650], [1240, 640], [1360, 560], [1452, 440]], 0, 14],
  [[[1452, 440], [1520, 520], [1570, 660], [1690, 740], [1796, 690]], 0.5, 9], [[[960, 660], [1010, 740], [1120, 770], [1250, 760], [1380, 740], [1500, 770]], 0.26, 9],
  [[[610, 610], [640, 700], [720, 760], [830, 770], [930, 800]], 0.12, 8], [[HEART, [690, 480], [740, 440], [820, 470]], 0.02, 7], [[[400, 750], [320, 780], [230, 780], [150, 740]], 0.42, 7],
  [[[1240, 640], [1290, 700], [1400, 680]], 0.46, 6], [[[1100, 650], [1130, 600], [1210, 580]], 0.38, 6],
].map(([points, start, width]) => ({ line: spline(points, 70), start, width })));
/** Eleven lakes: [x, y, half width, when the gold is there 0..1] */
const LAKES = [[238, 632, 48, 0.62], [716, 560, 40, 0.02], [812, 474, 34, 0.2], [640, 704, 40, 0.24], [930, 800, 48, 0.5], [1010, 738, 44, 0.44], [1206, 582, 34, 0.56], [1240, 762, 50, 0.62], [1402, 680, 40, 0.68], [1452, 452, 30, 0.6], [1796, 690, 30, 0.86]];
export const TABLE_PILL = [960, 470, 210];
/** lines 0..1 = the cyan drawing around the tablet · sink 0..1 = it goes down · dawn 0..1 = the range comes out of the dark · flow 0..1 = the gold · lakes 0..1 */
export function tableAndRange(c, t, { lines, sink, dawn, flow, lit = 1 }) {
  ground(c, 'black table', (x, y) => 0.04 + 0.5 * near(x, y, 960, 520, 520, 0.6, 1.5), [[0, '#02050f'], [0.5, '#0a1c34'], [1, '#2c5468']]);
  if (dawn < 1) { // dust in the light over the table
    const random = prng(71);
    const alpha = c.globalAlpha;
    for (let i = 0; i < 70; i++) {
      const [home, high, r, phase] = [random(), random(), 1.6 + random() * 3.4, random() * 7];
      const [x, y] = [960 + 900 * (home - 0.5) + 46 * Math.sin(t * 0.5 + phase), 140 + ((high * 680 - t * (16 + 22 * home)) % 680 + 680) % 680];
      c.globalAlpha = alpha * (1 - dawn) * lit * 0.85 * near(x, y, 960, 460, 330, 0.8, 1.6) * Math.sin((Math.PI * (y - 140)) / 680);
      form(c, circlePts(x, y, r, 8), '#fff0c8');
    }
    c.globalAlpha = alpha;
  }
  if (dawn > 0) {
    ground(c, 'range night', (x, y) => 0.1 + 0.5 * near(x, y, 900, 640, 900, 0.5, 1.5), [[0, '#030918'], [0.4, '#0c2646'], [0.8, '#1f5a78'], [1, '#4f96a0']], { alpha: dawn });
    const random = prng(33);
    for (let i = 0; i < 90; i++) { const [x, y, r] = [random() * W, random() * 480, 0.9 + random() * 2]; c.globalAlpha = dawn * (0.3 + 0.5 * Math.abs(Math.sin(t * 0.8 + i))); form(c, circlePts(x, y, r, 8), '#dcecec'); }
    c.globalAlpha = 1;
    faded(c, dawn, (q) => q.drawImage(art('c range', W + 400, 760, (p) => {
      p.translate(200, -280);
      body(p, smooth([...RANGE, [2140, 1000, 1], [-200, 1000, 1]]), '#0b1d4c', fade(700, 300, 760, 800, '#1c4a80', 0.65), fade(0, FLOOR + 30, 0, 640, '#050d2a', 0.75), rim(open(RANGE), P.ultra, 44, 0.8, { open: true }), rim(open(RANGE), '#9cc4ee', 7, 0.9, { open: true }));
      p.lineCap = 'round';
      for (const [points, a] of [[[[470, 700], [560, 730], [600, 790]], 0.5], [[[980, 560], [1010, 640], [960, 760]], 0.5], [[[1590, 520], [1560, 640], [1600, 780]], 0.5], [[[850, 440], [900, 560], [880, 680]], 0.35], [[[1230, 540], [1300, 600], [1320, 740]], 0.35]]) { p.strokeStyle = '#050d2a'; p.globalAlpha = a; p.lineWidth = 20; p.beginPath(); blob(p, points, { close: false }); p.stroke(); } // folds
    }), -200, 280, W + 400, 760));
    if (flow > 0) rivers(c, t, flow);
    // the shore in front, with you on it
    faded(c, dawn, (q) => {
      q.drawImage(art('c range shore', W + 240, 300, (p) => {
        form(p, box(0, 30, W + 240, 80), '#0a2444', fade(0, 110, 0, 30, '#2f6e8c', 0.7));
        const line = [[0, 96], [380, 70], [820, 108], [1300, 84], [1800, 112], [2160, 80]];
        body(p, smooth([...line, [2160, 300, 1], [0, 300, 1]]), '#030a1c', rim(open(line), '#7fb4c4', 6, 0.7, { open: true }));
      }), -120, 830, W + 240, 300);
    });
    if (flow > 0) LAKES.forEach(([x, , w, when]) => { const u = s2(clamp((flow - when) * 6)); if (u > 0) form(c, (q) => q.ellipse(x, 884, w * 1.1, 4, 0, 0, 7), `rgba(255,208,120,${0.5 * u})`); });
    if (dawn > 0.05) faded(c, s2(dawn * 1.6 - 0.4), (q) => you(q, 1660, 976, 176, { t, age: 60, yaw: -1.7, stoop: 0.12, look: 0.1, nod: 0.4, l: 1, r: 0.2, top: 0.9 }));
  }
  const [x0, y0, r0] = TABLE_PILL;
  const e = s2(sink);
  const [x, y, r] = [mix(x0, HEART[0], e), mix(y0, HEART[1], e ** 1.4), Math.exp(mix(Math.log(r0), Math.log(20), e))];
  const there = 1 - s2(lin(0.88, 1, sink));
  if (there <= 0) return;
  faded(c, there, (q) => {
    if (sink < 0.4) form(q, (p) => p.ellipse(x + 30, y + r * 0.62, r * 1.24, r * 0.44, 0, 0, 7), `rgba(0,2,10,${0.6 * (1 - sink * 2.5)})`);
    halo(q, x, y, r * (2.6 + 0.35 * Math.sin(t * 1.9)), P.g0, 0.5 * lit, { grain: 0.35 });
    tablet(q, x, y, r, { tilt: 0.6, notch: 1, turn: -0.06, lit, shade: '#5d6a8c' });
  });
  if (lines > 0) plan(c, t, x, y, r, lines * (1 - s2(lin(0.1, 0.5, sink))), lines);
}
/** The drawing in cyan after which it is built */
function plan(c, t, x, y, r, alpha, drawn) {
  c.save();
  c.globalAlpha *= alpha;
  c.strokeStyle = P.c1;
  c.lineCap = 'round';
  const arc = (rx, ry, dy, width, from, share) => { c.lineWidth = width; c.beginPath(); c.ellipse(x, y + dy, rx, ry, 0, from, from + 2 * Math.PI * q4(share)); c.stroke(); };
  arc(r * 1.16, r * 0.7, -r * 0.14, 4, -1, drawn);
  arc(r * 1.16, r * 0.7, r * 0.22, 2.4, 2, drawn);
  arc(r * 1.62, r * 0.98, 0, 2, 0.6, drawn);
  const straight = (x1, y1, x2, y2, width = 2.4) => { const u = q4(drawn); c.lineWidth = width; c.beginPath(); c.moveTo(mix((x1 + x2) / 2, x1, u), mix((y1 + y2) / 2, y1, u)); c.lineTo(mix((x1 + x2) / 2, x2, u), mix((y1 + y2) / 2, y2, u)); c.stroke(); };
  straight(x - r * 2.1, y - r * 0.14, x + r * 2.1, y - r * 0.14);
  straight(x, y - r * 1.5, x, y + r * 1.4);
  for (const s of [-1, 1]) {
    straight(x + s * r * 1.16, y - r * 1.2, x + s * r * 1.16, y + r * 1.1, 2);
    straight(x + s * r * 1.62, y - r * 0.3, x + s * r * 1.62, y + r * 0.3, 4);
  }
  straight(x - r * 1.16, y + r * 1.02, x + r * 1.16, y + r * 1.02, 3);
  for (let i = 0; i < 9; i++) straight(x - r * 1.16 + i * r * 0.29, y + r * 0.97, x - r * 1.16 + i * r * 0.29, y + r * 1.07, 2.4);
  c.restore();
  for (const [dx, dy] of [[-1.16, -0.14], [1.16, -0.14], [0, -0.84], [0, 0.56]]) { halo(c, x + dx * r, y + dy * r, 34, P.c0, 0.9 * alpha * s2(drawn * 2 - 0.8), { grain: 0.2 }); }
}
function rivers(c, t, flow) {
  halo(c, ...HEART, 260, P.g2, 0.5 * clamp(flow * 5), { grain: 0.35 });
  c.save();
  c.lineCap = 'round';
  c.lineJoin = 'round';
  for (const { line, start, width } of RIVERS) {
    const share = clamp((flow - start * 0.9) / 0.42);
    if (share <= 0) continue;
    const count = Math.max(2, Math.round(share * line.length));
    for (const [w, colour, alpha] of [[width * 2.6, '#c9792e', 0.28], [width, P.g3, 1], [width * 0.42, P.g0, 0.95]]) {
      c.strokeStyle = colour;
      c.globalAlpha = alpha;
      c.lineWidth = w;
      c.beginPath();
      line.slice(0, count).forEach(([x, y]) => c.lineTo(x, y));
      c.stroke();
    }
    c.globalAlpha = 1;
    for (let k = 0; k < 3; k++) { const at = Math.floor(((t * 0.35 + k / 3 + start) % 1) * (count - 1)); form(c, circlePts(...line[at], width * 0.42, 12), '#fffbe6'); }
  }
  c.restore();
  LAKES.forEach(([x, y, w, when], i) => {
    const u = q4(clamp((flow - when) * 6));
    if (u <= 0) return;
    halo(c, x, y, w * 3, P.g1, 0.75 * u, { flat: 0.6, grain: 0.3 });
    const lake = (q) => blob(q, Array.from({ length: 9 }, (_, k) => { const a = (k / 9) * 6.283; const r = 1 + 0.07 * Math.sin(k * 2.4 + i); return [x + Math.cos(a) * w * r * u, y + Math.sin(a) * w * 0.42 * r * u]; }));
    body(c, lake, P.g1, fade(x + w, y + w * 0.4, x - w * 0.2, y, '#d98a30', 0.75), rim(lake, '#fffbe6', 4, 0.9));
  });
}

// ── the stream as a figure of eight, from above ──
const [CX, CY, A] = [960, 520, 640];
const EIGHT = memo('c eight', () => Array.from({ length: 241 }, (_, i) => { const a = Math.PI / 2 + (i / 240) * 2 * Math.PI; const k = 1 / (1 + Math.sin(a) ** 2); return [CX + A * 1.16 * Math.cos(a) * k, CY + A * 1.42 * Math.sin(a) * Math.cos(a) * k]; }));
const LOOPS = [[500, 520], [1420, 520]];
const eightAt = (u) => EIGHT[Math.round((((u % 1) + 1) % 1) * 240)];
/** read 0..1 = the first hoop at work · design 0..1 = how much of the molecule is drawn · back 0..1 = light on its way from the second to the first · again 0..1 = it reads once more · round 0..1 = once all around · higher 0..1 one flame */
export function eight(c, t, { read, design, back, again, round, higher, turn = 0, stream = true }) {
  ground(c, 'eight ground', (x, y) => 0.1 + 0.42 * Math.max(near(x, y, ...LOOPS[0], 420, 0.8, 1.6), near(x, y, ...LOOPS[1], 420, 0.8, 1.6)), [[0, '#030a1a'], [0.35, '#0a2440'], [0.8, '#1f5870'], [1, '#4f9698']]);
  c.drawImage(art('c eight lines', W + 240, H + 240, (q) => { // the land from above, as lines of height
    q.translate(120, 120);
    const random = prng(19);
    q.lineWidth = 2.4;
    for (const [x, y, count, size] of [[120, 90, 7, 62], [1800, 120, 8, 58], [960, 1010, 9, 52], [960, 60, 6, 46], [170, 980, 7, 60], [1770, 960, 7, 62]]) for (let k = 1; k <= count; k++) {
      q.strokeStyle = k % 3 ? '#1c4a66' : '#2f6e84';
      q.globalAlpha = 0.6;
      const wave = random() * 6;
      q.beginPath();
      blob(q, Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 6.283; const r = k * size * (1 + 0.13 * Math.sin(a * 3 + x) + 0.03 * Math.sin(wave + i)); return [x + Math.cos(a) * r * 1.25, y + Math.sin(a) * r * 0.85]; }));
      q.stroke();
    }
  }), -120, -120, W + 240, H + 240);
  c.save();
  c.lineCap = 'round';
  c.lineJoin = 'round';
  const course = (from, to, layers) => {
    const [a, b] = [Math.round(from * 240), Math.round(to * 240)];
    if (b - a < 1) return;
    for (const [w, colour, alpha] of layers) { c.strokeStyle = colour; c.globalAlpha = alpha; c.lineWidth = w; c.beginPath(); for (let i = a; i <= b; i++) c.lineTo(...EIGHT[((i % 240) + 240) % 240]); c.stroke(); }
  };
  if (stream) course(0, 1, [[78, '#040d20', 0.7], [58, '#7a4a24', 1], [46, '#c98a34', 1], [20, P.g2, 0.8]]);
  c.lineCap = 'butt'; // the crossing: one arm of the stream over the other
  if (stream) course(0.955, 1.045, [[84, '#040d20', 0.55], [58, '#7a4a24', 1], [46, '#c98a34', 1], [20, P.g2, 0.8]]);
  for (let i = 0; i < 34; i++) { const [x, y] = eightAt(i / 34 + t * 0.03); c.globalAlpha = 0.8; form(c, circlePts(x, y, 4 + (i % 3) * 1.6, 12), P.g0); }
  c.globalAlpha = 1;
  c.restore();
  // the light that carries the word from one to the other
  const runs = [[back, 0.75, 1.25], [round, 0.25, 1.25]];
  for (const [u, from, to] of runs) {
    if (u <= 0 || u >= 1) continue;
    const head = mix(from, to, u);
    for (let k = 10; k >= 0; k--) { const [x, y] = eightAt(head - k * 0.011); halo(c, x, y, 118 - k * 7, '#fff4cc', 0.62 * (1 - k / 11) * Math.min(1, u * 8, (1 - u) * 8), { grain: 0.15 }); }
    form(c, circlePts(...eightAt(head), 19, 24), '#fffdf0');
  }
  LOOPS.forEach(([x, y], i) => {
    form(c, circlePts(x, y, 150, 80), 'rgba(4,14,32,.45)');
    halo(c, x, y, 260, i ? P.c2 : P.g2, 0.32 + 0.3 * (i ? design : Math.max(read * 0.5, again)), { grain: 0.35 });
  });
  const [l, r] = LOOPS;
  const busy = Math.max(read, again);
  hoop(c, l[0], l[1] + mix(-34, 30, 0.5 + 0.5 * Math.sin(t * 3.2)) * busy, 206, { tilt: 0.34, part: 'back', t, thick: 0.016, lit: 0.55 + 0.45 * busy });
  chandelier(c, l[0], l[1] - 6, 150, { t, view: 0.2, hang: 0, turn: turn + t * 0.1, ages: (k) => (k === 3 ? mix(64, 30, higher) : [58, 62, 55, 60, 57, 63, 52, 59, 61, 56, 60][k]), lit: 1 });
  hoop(c, l[0], l[1] + mix(-34, 30, 0.5 + 0.5 * Math.sin(t * 3.2)) * busy, 206, { tilt: 0.34, part: 'front', t, thick: 0.016, lit: 0.55 + 0.45 * busy, scan: 0.7 * busy, scanDepth: 0.3 });
  hoop(c, r[0], r[1] - 40, 206, { tilt: 0.34, part: 'back', t, thick: 0.016, lit: 0.45 + 0.55 * Math.min(1, design * 4) });
  if (design > 0) molecule(c, RENTO, r[0] - 8, r[1] + 8, 1.42, { drawn: design, gold: s2(lin(0.86, 1, design)), glow: 0.6 });
  hoop(c, r[0], r[1] - 40, 206, { tilt: 0.34, part: 'front', t, thick: 0.016, lit: 0.45 + 0.55 * Math.min(1, design * 4), scan: 0.5 * (design > 0 && design < 1 ? 1 : 0.25), scanDepth: 0.4 });
}
/** The river through the body as one line of 241 points, from the head to the feet, for the way into the figure of eight */
export const BODYLINE = memo('c body line', () => { const [head, trunk, legs] = [0, 1, 2].map((i) => RIVERS[i].line); const all = [...head.toReversed(), ...trunk, ...legs]; return Array.from({ length: 241 }, (_, i) => { const at = (i / 240) * (all.length - 1); const k = Math.min(all.length - 2, Math.floor(at)); return [0, 1].map((a) => mix(all[k][a], all[k + 1][a], at - k)); }); });
export const EIGHTLINE = EIGHT;
