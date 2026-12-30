// Station C, 4.18 and 4.19: a tablet under a lamp, and behind the edge of the table a body that lies on its back like a range of mountains, with gold on its way to eleven organs.
import { art, blob, circlePts, clamp, form, halo, limb, lin, memo, mix, P, prng, q4, s2, spline, STRIDE, W } from '../../../../bausatz/index.mjs';
import { organ } from './chandelier.mjs';
import { body, fade, rim, you } from './signs.mjs';
import { faded, ground, near } from './c_kit.mjs';
import { tablet } from './c_props.mjs';

const open = (points) => (c) => blob(c, points, { close: false });
const smooth = (points) => (c) => blob(c, points);

// ── the body: head on the left, face to the sky, hands on the belly, feet up ──
const PROFILE = [
  [120, 830], [100, 752], [104, 672], [134, 600], [186, 552], [236, 530], [264, 522], [280, 527], [296, 508], [314, 480], [330, 468], [343, 474], [349, 492], [350, 510], [361, 502], [371, 504], [377, 514], [386, 508], [395, 512], [402, 527],
  [416, 520], [434, 526], [447, 552], [462, 606], [494, 634], [536, 616], [596, 540], [684, 478], [780, 474], [868, 504], [940, 534], [1040, 548], [1130, 566], [1220, 540], [1320, 498], [1424, 486], [1494, 502], [1564, 556], [1616, 594], [1654, 596],
  [1686, 556], [1710, 494], [1728, 436], [1748, 408], [1774, 404], [1794, 424], [1800, 470], [1800, 530], [1806, 610], [1824, 690], [1836, 760], [1836, 830],
];
const FAR_FOOT = [[1716, 640], [1756, 520], [1778, 440], [1802, 414], [1828, 424], [1838, 470], [1840, 570], [1864, 700], [1870, 840, 1], [1700, 840, 1]];
/** The near arm in one outline: the round shoulder below the neck, the elbow on the ground, the forearm up to the belly */
const ARM = [[540, 742], [516, 690], [524, 632], [566, 592], [624, 590], [676, 624], [738, 668], [806, 686], [852, 668], [886, 618], [930, 548], [988, 520], [1016, 552], [974, 628], [934, 712], [888, 776], [810, 802], [706, 794], [606, 776]];
const PALM = [[930, 556], [952, 510], [996, 486], [1048, 484], [1082, 498], [1086, 528], [1060, 552], [1004, 566], [956, 580]];
/** Four fingers side by side over the belly, the far one first */
const FINGERS = [[[1040, 497], [1096, 488], [1146, 508]], [[1036, 512], [1100, 504], [1162, 528]], [[1030, 528], [1092, 523], [1152, 548]], [[1018, 545], [1072, 543], [1122, 564]]];
export const MOUTH = [374, 522];
const HEART = [706, 610];
/** Rivers: each a line, where it starts 0..1, how wide. The first three make one stream from the head to the feet */
const RIVERS = memo('c rivers', () => [
  [[HEART, [600, 652], [500, 690], [420, 660], [330, 640], [236, 640]], 0.12, 13], [[HEART, [820, 650], [940, 660], [1060, 640], [1180, 640], [1300, 620]], 0.12, 14], [[[1300, 620], [1440, 610], [1560, 650], [1680, 690], [1752, 590]], 0.44, 10],
  [[[372, 526], [404, 590], [450, 664], [560, 676], HEART], 0, 10], [[HEART, [780, 580], [860, 588], [920, 600]], 0.16, 7], [[[600, 652], [600, 610], [590, 590]], 0.2, 7],
  [[[820, 650], [900, 730], [1010, 742], [1120, 728]], 0.26, 8], [[[1060, 640], [1110, 700], [1230, 720], [1380, 710]], 0.36, 8], [[HEART, [720, 680], [760, 730]], 0.16, 7],
].map(([points, start, width]) => ({ line: spline(points, 70), start, width })));
/** Eleven organs in the body: [name, x, y, size, when the gold is there 0..1] */
const LAKES = [['brain', 232, 634, 128, 0.42], ['heart', 706, 604, 104, 0.12], ['lung', 590, 584, 92, 0.26], ['immune', 768, 738, 82, 0.28], ['liver', 884, 594, 98, 0.32], ['pancreas', 942, 670, 78, 0.38], ['kidney', 1010, 742, 78, 0.42], ['gut', 1128, 634, 100, 0.46], ['fat', 1126, 734, 74, 0.5], ['artery', 1320, 612, 88, 0.54], ['muscle', 1400, 700, 104, 0.6]];

/**
 * lamp 0..1 = the light over the table · rock = how far the tablet still rocks, −1 … 1 · walk 0..1 = you come up to it · down 0..1 = the camera sinks to the edge of the table, behind it the body
 * line 0..1 = its outline in gold · plan 0..1 = the cyan drawing around the tablet · sink 0..1 = the tablet goes to the mouth · flow 0..1 = the gold inside · stream 0 = without the line from head to feet
 */
export const TABLE_PILL = [900, 700, 250];
const WALL = 0.34 * 0.8; // height of its side at the tilt it lies in
export const GROOVE = [TABLE_PILL[0], TABLE_PILL[1] - WALL * TABLE_PILL[2]];
export function sleeper(c, t, { lamp, rock = 0, walk, down, line, plan: drawn, sink, flow, stream = 1 }) {
  ground(c, 'sleeper night', (x, y) => 0.12 + 0.62 * near(x, y, 940, 700, 900, 0.62, 1.7) + 0.2 * near(x, y, 1500, 640, 460), [[0, '#07163a'], [0.3, '#123a68'], [0.62, '#2f7f9a'], [0.86, '#8fc4b4'], [1, '#f0d9a0']]);
  const random = prng(33);
  const alpha = c.globalAlpha;
  for (let i = 0; i < 90; i++) { const [x, y, r] = [random() * W, random() * 430, 0.9 + random() * 2.2]; c.globalAlpha = alpha * (0.3 + 0.55 * Math.abs(Math.sin(t * 0.8 + i))); form(c, circlePts(x, y - 60 * (1 - down), r, 8), '#eaf6f0'); }
  c.globalAlpha = alpha;
  const rise = 420 * (1 - s2(down));
  c.save();
  c.translate(0, rise);
  if (down > 0) lying(c, t, line, flow, stream);
  c.restore();
  table(c, t, { lamp, down, rock, sink });
  you(c, mix(2060, 1600, walk), 1000, 230, { t, age: 60, yaw: mix(-1, -1.55, s2(lin(0.8, 1, walk))), ph: (460 * walk) / (STRIDE * 230), amp: walk > 0 && walk < 1 ? Math.min(1, 6 * walk, 6 * (1 - walk)) : 0, stoop: 0.16, look: 0.1, nod: 0.5, l: 1, r: 0.25, top: 0.9 });
  thePill(c, t, { lamp, rock, down, drawn, sink });
}
const crease = (p, points, width, a) => { p.save(); p.lineCap = 'round'; p.strokeStyle = '#070f3a'; p.globalAlpha = a; p.lineWidth = width; p.beginPath(); blob(p, points, { close: false }); p.stroke(); p.restore(); };
function lying(c, t, line, flow, stream) {
  // hills of mist behind, so that it lies in a land
  c.drawImage(art('c sleeper hills', W + 400, 420, (p) => {
    p.translate(200, -520);
    const far = [[-200, 720], [80, 650], [360, 700], [640, 640], [980, 690], [1280, 640], [1560, 700], [1840, 650], [2120, 700]];
    body(p, smooth([...far, [2120, 940, 1], [-200, 940, 1]]), '#3f7f98', fade(0, 620, 0, 800, '#7fb8b4', 0.7), rim(open(far), '#e4efd0', 6, 0.6, { open: true }));
  }), -200, 520, W + 400, 420);
  c.drawImage(art('c sleeper', W + 400, 760, (p) => {
    p.translate(200, -280);
    const dark = '#0c1c54';
    body(p, smooth(FAR_FOOT), '#0a1746', rim(open(FAR_FOOT.slice(0, 8)), '#6f9ae0', 8, 0.7, { open: true }));
    const whole = [...PROFILE, [2120, 836], [2120, 1040, 1], [-200, 1040, 1], [-200, 836]];
    body(p, smooth(whole), '#12276c', fade(900, 470, 900, 860, '#2c58b0', 0.7), fade(0, 860, 0, 700, '#081340', 0.8), rim(open(PROFILE), P.ultra, 60, 0.85, { open: true }), rim(open(PROFILE), '#c4e0ff', 9, 0.95, { open: true }));
    // hair, ear and the line of the jaw
    const hair = [[112, 700], [112, 668], [140, 606], [190, 562], [236, 543], [250, 566], [232, 606], [204, 640], [206, 700], [190, 780], [124, 800]];
    body(p, smooth(hair), '#0a1444', fade(130, 560, 200, 700, '#3b62b8', 0.6), rim(open(hair.slice(4, 10)), '#7fa4ea', 6, 0.7, { open: true }));
    // the chin and the jaw stand out against the neck, which lies in their shade
    p.save();
    p.beginPath();
    smooth(whole)(p);
    p.clip();
    form(p, smooth([[440, 548], [424, 588], [386, 626], [336, 656], [300, 690], [312, 762], [420, 790], [505, 750], [520, 690], [496, 640], [462, 606]]), null, fade(360, 610, 500, 720, '#0a1546', 0.8));
    crease(p, [[440, 552], [424, 590], [386, 627], [334, 657], [302, 688]], 5, 0.5);
    halo(p, 930, 440, 620, '#7fc0f0', 0.5, { grain: 0.5, op: 'source-over' }); // the light of the tablet over it lies on chest, belly and thigh
    p.restore();
    crease(p, [[262, 560], [276, 569], [292, 563]], 6, 0.85); // the closed lid
    crease(p, [[377, 516], [366, 526], [352, 529]], 5, 0.8); // mouth
    crease(p, [[338, 508], [328, 514], [320, 508]], 4, 0.6); // nostril
    const ear = [[262, 640], [284, 632], [298, 652], [292, 684], [274, 694], [264, 668]];
    body(p, smooth(ear), '#1c3a8a', rim(smooth(ear), '#8fb2f0', 5, 0.7));
    crease(p, [[1130, 566], [1210, 640], [1330, 690], [1500, 706], [1660, 730]], 14, 0.5); // between the legs
    crease(p, [[1494, 540], [1478, 580], [1490, 616]], 9, 0.4); // knee
    // the arm lies along the body, its hand on the belly
    form(p, smooth(ARM.map(([x, y]) => [x + 8, y + 22])), 'rgba(5,10,44,.55)');
    body(p, smooth(ARM), '#1b3684', fade(640, 560, 700, 790, '#4a7ad2', 0.75), fade(930, 520, 900, 760, '#4a7ad2', 0.5), fade(760, 840, 770, 700, dark, 0.8), rim(open(ARM.slice(1, 12)), '#9cc4fa', 9, 0.9, { open: true }));
    crease(p, [[860, 690], [838, 712], [806, 716]], 7, 0.45); // the bend of the elbow
  }), -200, 280, W + 400, 760);
  if (line > 0) contour(c, line, 1 - 0.55 * s2(flow * 2));
  c.drawImage(art('c sleeper hand', 300, 200, (p) => { // over the golden line
    p.translate(-900, -440);
    const shade = (q, dy) => { smooth(PALM.map(([x, y]) => [x + 2, y + dy]))(q); };
    form(p, (q) => shade(q, 14), 'rgba(5,10,44,.5)');
    FINGERS.forEach((line, i) => {
      const finger = limb(line, [17, 16, 14, 11]);
      form(p, finger.map(([x, y]) => [x + 2, y + 9]), 'rgba(5,10,44,.45)');
      body(p, finger, '#2a4fa8', fade(line[2][0], line[2][1] - 16, line[2][0] - 10, line[2][1] + 12, '#7ea8ee', 0.8), rim(finger, '#c2dcff', 4, 0.75));
    });
    body(p, smooth(PALM), '#2a4fa8', fade(1000, 470, 1010, 580, '#7ea8ee', 0.8), rim(open(PALM.slice(1, 5)), '#d4e8ff', 7, 0.9, { open: true }));
    crease(p, [[936, 566], [972, 572], [1008, 562]], 5, 0.5); // wrist
  }), 900, 440, 300, 200);
  if (flow > 0) rivers(c, t, flow, stream);
  // a wood at its foot, as small as you
  c.drawImage(art('c sleeper wood', W + 400, 160, (p) => {
    const chance = prng(12);
    for (let i = 0; i < 190; i++) { const [x, high] = [chance() * (W + 400), 34 + chance() * 46]; const foot = 146 + chance() * 10; form(p, [[x, foot - high], [x + high * 0.26, foot], [x - high * 0.26, foot]], ['#0a1c4a', '#0d2658', '#113064'][i % 3], fade(x - high * 0.3, 0, x, 0, '#5f94b4', 0.6)); }
  }), -200, 706, W + 400, 160);
  // mist over it
  const drift = 60 * Math.sin(t * 0.35);
  c.drawImage(art('c sleeper mist', 2600, 260, (p) => { for (let i = 0; i < 16; i++) halo(p, 120 + i * 158, 150 + 26 * Math.sin(i * 2.1), 230, i % 2 ? '#a9d4cc' : '#7fb4c4', 0.42, { op: 'source-over', flat: 0.34, grain: 0.4 }); }, 0.7), -340 + drift, 690, 2600, 260);
}
const EDGE = memo('c sleeper edge', () => spline(PROFILE, 420));
/** The outline drawn in gold from the crown to the toes */
function contour(c, share, alpha) {
  const points = EDGE.slice(0, Math.max(2, Math.round(share * EDGE.length)));
  c.save();
  c.lineCap = 'round';
  c.lineJoin = 'round';
  for (const [width, colour, a] of [[26, '#e09a3e', 0.26], [8, P.g2, 1], [3, '#fffbe6', 0.95]]) {
    c.save();
    c.strokeStyle = colour;
    c.globalAlpha *= a * alpha;
    c.lineWidth = width;
    c.beginPath();
    points.forEach(([x, y]) => c.lineTo(x, y));
    c.stroke();
    c.restore();
  }
  c.restore();
  if (share < 1) halo(c, ...points.at(-1), 110, P.g0, 0.95 * Math.min(1, share * 9), { grain: 0.2 });
}
function rivers(c, t, flow, stream) {
  halo(c, ...HEART, 300, P.g2, 0.32 * clamp((flow - 0.1) * 5), { grain: 0.35 });
  c.save();
  c.lineCap = 'round';
  c.lineJoin = 'round';
  const alpha = c.globalAlpha;
  for (const { line, start, width } of RIVERS.slice(stream ? 0 : 3)) {
    const share = clamp((flow - start) / 0.34);
    if (share <= 0) continue;
    const count = Math.max(2, Math.round(share * line.length));
    for (const [w, colour, a] of [[width * 2.6, '#c9792e', 0.3], [width, P.g3, 1], [width * 0.42, P.g0, 0.95]]) {
      c.strokeStyle = colour;
      c.globalAlpha = alpha * a;
      c.lineWidth = w;
      c.beginPath();
      line.slice(0, count).forEach(([x, y]) => c.lineTo(x, y));
      c.stroke();
    }
    c.globalAlpha = alpha;
    for (let k = 0; k < 3; k++) { const at = Math.floor(((t * 0.45 + k / 3 + start) % 1) * (count - 1)); form(c, circlePts(...line[at], width * 0.5, 12), '#fffbe6'); }
  }
  c.restore();
  LAKES.forEach(([id, x, y, size, when]) => {
    const u = q4(clamp((flow - when) * 5));
    if (u <= 0) return;
    halo(c, x, y, size * 1.25, P.g1, 0.55 * u, { grain: 0.3 });
    organ(c, id, x, y, 1.15 * size * u, { warm: 1, own: 0.8 });
  });
}
/** The table: we look down on it, then its edge is the shore in front of the body */
function table(c, t, { lamp, down, rock, sink }) {
  const e = s2(down);
  const edge = mix(560, 906, e);
  const top = [[-140, edge + 16], [420, edge + 4], [960, edge], [1500, edge + 4], [2060, edge + 16]];
  form(c, (q) => { blob(q, [...top, [2060, 1220, 1], [-140, 1220, 1]]); }, '#0f3a5c', fade(900, edge - 10, 900, edge + 330, '#4f9fa8', 0.7 - 0.25 * e), fade(-140, 900, 420, 800, '#0a2146', 0.7), fade(2060, 1100, 1500, 900, '#0a2146', 0.6));
  const line = (q) => blob(q, top, { close: false });
  c.save();
  c.strokeStyle = '#d4eed8';
  c.globalAlpha *= 0.8;
  c.lineWidth = 5;
  c.beginPath();
  line(c);
  c.stroke();
  c.restore();
  if (e >= 1) return;
  const [x, y, r] = TABLE_PILL;
  const here = 1 - s2(lin(0, 0.6, down));
  halo(c, x + 40, y + 60, 980 * mix(0.45, 1, lamp), '#fff0c0', 0.75 * lamp * here, { flat: 0.34, grain: 0.35 });
  const [sx, sy] = [x + 260 + 40 * rock, y + 56];
  if (here > 0) faded(c, here * (0.35 + 0.65 * lamp), (q) => form(q, (p) => { p.ellipse(x + 20, y + 6, r * 1.06, r * 0.66, 0, Math.PI * 0.5, Math.PI * 1.5); p.lineTo(sx + 240, sy - r * 0.42); p.ellipse(sx + 240, sy, r * 0.9, r * 0.44, 0, -Math.PI / 2, Math.PI / 2); p.closePath(); }, null, fade(x + 160, y, x + 800, y + 120, '#0a2448', 0.9)));
}
/** The tablet on the table, then in the air, then on its way to the mouth */
function thePill(c, t, { lamp, rock, down, drawn, sink }) {
  const e = s2(down);
  const s = s2(sink);
  const [x0, y0, r0] = TABLE_PILL;
  const [hx, hy, hr] = [mix(x0, 960, e), mix(y0, 270, e) + 8 * Math.sin(t * 1.7) * e, Math.exp(mix(Math.log(r0), Math.log(168), e))];
  const [x, y, r] = [mix(hx, MOUTH[0], s), mix(hy, MOUTH[1], s ** 1.7) - 120 * Math.sin(Math.PI * s) * (1 - s), Math.exp(mix(Math.log(hr), Math.log(15), s))];
  const there = 1 - s2(lin(0.9, 1, sink));
  if (lamp > 0 && down < 1) { // the beam from above
    c.save();
    c.globalCompositeOperation = 'screen';
    c.globalAlpha *= (1 - e) * lamp;
    form(c, [[x0 - 90, -80], [x0 + 60, -80], [x0 + mix(300, 640, lamp), y0 + 200], [x0 - mix(260, 520, lamp), y0 + 200]], null, fade(x0, -60, x0, y0 + 220, '#7fa89a', 0.5));
    c.restore();
  }
  if (there <= 0) return;
  faded(c, there, (q) => {
    halo(q, x, y, r * (2.3 + 0.2 * Math.sin(t * 1.9)), P.g0, 0.6 * mix(0.5 + 0.5 * lamp, 1, e), { grain: 0.35 });
    q.save();
    q.translate(x, y);
    q.rotate(0.16 * rock + 0.12 * Math.sin(t * 1.3) * e);
    tablet(q, 0, 0, r, { tilt: clamp(mix(0.6 + 0.1 * rock, 0.74 + 0.14 * Math.sin(t * 1.5), e), 0.2, 1), notch: 1, turn: -0.06, lit: mix(0.6, 1, Math.max(lamp, e)), shade: '#6a7796' });
    q.restore();
  });
  if (drawn > 0) plan(c, t, x, y, r, 1 - s2(lin(0.05, 0.35, sink)), drawn);
}
/** The drawing in cyan after which it is built */
function plan(c, t, x, y, r, alpha, drawn) {
  if (alpha <= 0) return;
  c.save();
  c.globalAlpha *= alpha;
  c.strokeStyle = P.c1;
  c.lineCap = 'round';
  const u = q4(drawn);
  const arc = (rx, ry, dy, width, from) => { c.lineWidth = width; c.beginPath(); c.ellipse(x, y + dy, rx, ry, 0, from, from + 2 * Math.PI * u); c.stroke(); };
  arc(r * 1.16, r * 0.86, -r * 0.1, 5, -1);
  arc(r * 1.7, r * 0.5, 0, 3, 0.6 + t * 0.5);
  arc(r * 1.42, r * 1.24, 0, 2.4, 2 - t * 0.4);
  const straight = (x1, y1, x2, y2, width = 2.6) => { c.lineWidth = width; c.beginPath(); c.moveTo(mix((x1 + x2) / 2, x1, u), mix((y1 + y2) / 2, y1, u)); c.lineTo(mix((x1 + x2) / 2, x2, u), mix((y1 + y2) / 2, y2, u)); c.stroke(); };
  straight(x - r * 2.3, y - r * 0.1, x + r * 2.3, y - r * 0.1);
  straight(x, y - r * 1.4, x, y + r * 1.4);
  for (const s of [-1, 1]) { straight(x + s * r * 1.16, y - r * 1.2, x + s * r * 1.16, y + r * 1.1, 2.4); straight(x + s * r * 2, y - r * 0.36, x + s * r * 2, y + r * 0.16, 5); }
  for (let i = -8; i <= 8; i++) straight(x + i * r * 0.145, y + r * 1.02, x + i * r * 0.145, y + r * (i % 4 ? 1.1 : 1.18), 2.4);
  c.restore();
  for (const [dx, dy] of [[-1.16, -0.1], [1.16, -0.1], [0, -0.96], [0, 0.76]]) halo(c, x + dx * r, y + dy * r, 40, P.c0, 0.9 * alpha * s2(drawn * 2 - 0.8), { grain: 0.2 });
}
/** The stream through the body as one line of 241 points, from the head to the feet, for the way into the figure of eight */
export const BODYLINE = memo('c body line', () => { const [head, trunk, legs] = [0, 1, 2].map((i) => RIVERS[i].line); const all = [...head.toReversed(), ...trunk, ...legs]; return Array.from({ length: 241 }, (_, i) => { const at = (i / 240) * (all.length - 1); const k = Math.min(all.length - 2, Math.floor(at)); return [0, 1].map((a) => mix(all[k][a], all[k + 1][a], at - k)); }); });
