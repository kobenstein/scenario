// 2.35 · One of the sheets lands on a lectern. A man in a dark suit stands at it, seen from behind, and in front of him a full hall against the light: Marty Makary, who was running the FDA in April 2026.
// The lamp of the lectern throws a cone of light on the sheet, and the cone opens to the real pictures of that day.
// Real space in metres: the lens stands on the stage at [0, 1.66, 0] and looks into the hall, z away from us, the floor of the stage is y = 0.
import { art, blob, canvas, clamp, dress, form, H, halo, limb, lin, memo, mix, mixHex, plate, prng, rgba, scaled, sh, trace, type, W, words } from '../../../../bausatz/index.mjs';
import { mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { headF } from '../../../../bausatz/person-parts.mjs';
import { eye } from './eye.mjs';
import { smooth, through, timesOf } from './passage.mjs';
import { between, pageInTheAir, pageOn, pageOutline } from './s2_page.mjs';
import { fullArm } from './s3_teile.mjs';

const TURN = 2 * Math.PI;
export function podiumPlan(s) {
  const row = timesOf(s, '2.35', '2.36');
  return { a: row.a, b: row.b, marty: row.w('Marty'), makary: row.w('Makary'), said: row.w('said'), running: row.w('running'), fda: row.w('FDA'), himself: row.w('himself') };
}

/** The lens slides slowly to the right, so the hall moves behind the man */
const lens = (t, q) => eye({ at: [mix(-0.13, 0.1, lin(q.a - 0.5, q.b + 0.5, t)), 1.66, 0], f: 1500, cx: 960, cy: 330 });
const LAMP = [1.75, 5.25, 24]; // the light at the far end of the hall

// ── the hall ──
const [LW, LH] = [150, 280];
/** Somebody in the audience from the front, against the light: a dark shape with a bright edge on hair and shoulders. n = who, far 0..3 = how much haze lies in front of them */
const listener = (n, far) => art(`listener ${n} ${far}`, LW, LH, (c) => {
  const random = prng(2350 + 71 * n);
  const [wide, tilt, hair] = [50 + 9 * random(), 0.12 * (random() - 0.5), ['short', 'bob', 'bun', 'curl', 'short', 'long', 'bald'][n % 7]];
  const dark = mixHex(['#171645', '#1d184f', '#141b49', '#251a55'][n % 4], '#6f5bb0', [0, 0.16, 0.34, 0.52][far]);
  const edge = mixHex('#ffd9a8', '#c79ac8', [0, 0.1, 0.25, 0.45][far]);
  const shape = (grow) => (q) => {
    // the shoulders slope, the upper arms stand off a little and the elbows lie on the rests of the seat
    blob(q, [[75 - 0.9 * wide, 288, 1], [75 - wide - 8 - grow, 214], [75 - wide - 3 - grow, 150], [75 - 0.84 * wide, 117 - grow], [75 - 0.42 * wide, 103 - grow], [75 - 11, 95 - grow], [75 + 11, 95 - grow], [75 + 0.42 * wide, 103 - grow], [75 + 0.84 * wide, 117 - grow], [75 + wide + 3 + grow, 150], [75 + wide + 8 + grow, 214], [75 + 0.9 * wide, 288, 1]], { k: 0.44 });
    q.rect(64, 74, 22, 30);
    q.moveTo(75 + 23 + grow, 58);
    q.ellipse(75, 58, 21 + grow, 27 + grow, tilt, 0, TURN);
    if (hair === 'bob' || hair === 'long') blob(q, [[75, 27 - grow], [101 + grow, 44], [103 + grow, hair === 'long' ? 104 : 80], [84, 86], [66, 86], [47 - grow, hair === 'long' ? 104 : 80], [49 - grow, 44]], { k: 0.5 });
    if (hair === 'bun') { q.moveTo(87 + grow, 22); q.arc(75, 22, 12 + grow, 0, TURN); }
    if (hair === 'curl') for (let i = 0; i < 9; i++) { const a = Math.PI + (i / 8) * Math.PI; q.moveTo(75 + 25 * Math.cos(a) + 12 + grow, 46 + 22 * Math.sin(a)); q.arc(75 + 25 * Math.cos(a), 46 + 22 * Math.sin(a), 12 + grow, 0, TURN); }
  };
  form(c, shape(0), edge, sh(0, 236, 0, 128, dark, 1)); // the light comes from above and behind: hair and shoulders shine, the elbows do not
  c.translate(0.6, 3.6);
  form(c, shape(-0.9), dark, sh(75, 100, 75, 250, '#0b0b2e', far ? 0.25 : 0.7), sh(75, 30, 75, 78, mixHex(edge, dark, 0.45), 0.5),
    (q) => form(q, limb([[75 - 0.62 * wide, 150], [75 - 0.66 * wide, 210], [75 - 0.5 * wide, 262]], [1, 3, 2], 10), null, sh(0, 260, 0, 150, mixHex(edge, dark, 0.6), 0.35)),
    (q) => form(q, limb([[75 + 0.62 * wide, 150], [75 + 0.66 * wide, 210], [75 + 0.5 * wide, 262]], [1, 3, 2], 10), null, sh(0, 260, 0, 150, mixHex(edge, dark, 0.6), 0.35)));
}, 2);
const ROWS = () => memo('rows of the hall', () => {
  const random = prng(2351);
  const rows = [];
  for (let row = 14; row >= 0; row--) {
    const [z, floor] = [6 + 1.15 * row, -1.02 + 0.3 * row];
    const list = [];
    for (let x = -0.62 * z - 0.8 + 0.3 * (row % 2); x < 0.66 * z + 1; x += 0.6) if (random() > 0.035) list.push({ x: x + 0.09 * (random() - 0.5), n: Math.floor(random() * 28), size: 0.94 + 0.13 * random(), phase: random() * 7 });
    rows.push({ row, z, floor, list });
  }
  return rows;
});
function hall(ctx, see, t, light) {
  ctx.drawImage(memo('air of the hall', () => plate(W + 160, 900, (x, y) => clamp(1.04 - Math.hypot((x - 1140) / 1500, (y - 150) / 640) ** 0.72), [[0, '#0c0c33'], [0.3, '#1e1a5a'], [0.52, '#4a3590'], [0.72, '#9a63ab'], [0.88, '#f0ab8a'], [1, '#ffe9c4']], { grain: 0.26, seed: 2352 })), -80, -60);
  const [lx, ly] = see(LAMP);
  // the balcony rail and the wall with the lamp
  for (const [y0, y1, z, tone] of [[4.1, 4.42, 23.6, '#2a2064'], [6.1, 7.4, 23.6, '#120f3c']]) {
    const [, top] = see([0, y1, z]);
    const [, low] = see([0, y0, z]);
    form(ctx, (c) => c.rect(-60, top, W + 120, low - top), tone, sh(lx, ly, lx + 900, ly, '#8a5aa8', 0.7), sh(lx, ly, lx - 900, ly, '#8a5aa8', 0.7));
  }
  for (const { row, z, floor, list } of ROWS()) {
    const far = Math.min(3, Math.floor(row / 3.6));
    // each of them sits in front of the back of the own seat: we see it only in the gaps and where a seat is empty
    const [, seat, k] = see([0, floor + 0.9, z + 0.2]);
    const [, ground] = see([0, floor - 0.4, z]);
    form(ctx, (c) => { for (let x = -0.62 * z - 0.8 + 0.3 * (row % 2); x < 0.66 * z + 1; x += 0.6) { const [sx] = see([x, 0, z + 0.2]); c.roundRect(sx - 0.255 * k, seat, 0.51 * k, ground - seat, 0.05 * k); } }, mixHex('#0e0d35', '#5a4a9c', [0, 0.14, 0.3, 0.46][far]), sh(0, seat - 0.01 * k, 0, seat + 0.05 * k, mixHex('#8d6cb4', '#5a4a9c', 0.2 + 0.2 * far), 0.6));
    for (const { x, n, size, phase } of list) {
      const [sx, sy, near] = see([x, floor + 0.05, z]);
      const wide = 0.73 * size * near;
      if (sx < -wide || sx > W + wide) continue;
      const nod = 0.012 * near * Math.sin(0.7 * t + phase);
      ctx.drawImage(listener(n, far), sx - wide / 2 + 0.6 * nod, sy - (wide * LH) / LW + 0.4 * nod, wide, (wide * LH) / LW);
    }
  }
  halo(ctx, lx, ly, 700, '#e8905a', 0.42 * light, { grain: 0.2 });
}
/** The light from the far end: soft rays over all the heads towards us, and dust in them */
function rays(ctx, see, t, light) {
  const [lx, ly] = see(LAMP);
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const [angle, wide, a] of [[2.62, 0.13, 0.5], [2.2, 0.17, 0.75], [1.72, 0.15, 0.6], [1.28, 0.16, 0.7], [0.82, 0.14, 0.55], [0.42, 0.1, 0.4]]) {
    const own = angle + 0.02 * Math.sin(0.23 * t + 5 * angle);
    for (let i = 0; i < 6; i++) {
      const half = wide * (1 - 0.15 * i);
      const g = ctx.createLinearGradient(lx, ly, lx + 1250 * Math.cos(own), ly + 1250 * Math.sin(own));
      g.addColorStop(0, rgba('#ffd9a0', 0.075 * a * light));
      g.addColorStop(0.4, rgba('#c98ab8', 0.04 * a * light));
      g.addColorStop(1, rgba('#7a5ac0', 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      trace(ctx, [[lx, ly], [lx + 1400 * Math.cos(own - half), ly + 1400 * Math.sin(own - half)], [lx + 1400 * Math.cos(own + half), ly + 1400 * Math.sin(own + half)]]);
      ctx.fill();
    }
  }
  const dust = memo('dust in the hall', () => { const random = prng(2353); return Array.from({ length: 90 }, () => [random() * W, 120 + random() * 760, 1 + 2 * random(), random() * 7, 8 + 14 * random()]); });
  for (const [x, y, r, phase, drift] of dust) {
    const near = 1 - clamp(Math.hypot(x - lx, (y - ly) * 1.1) / 950);
    ctx.fillStyle = rgba('#ffe6c0', 0.5 * near * light * (0.6 + 0.4 * Math.sin(1.1 * t + phase)));
    ctx.beginPath();
    ctx.arc(x + drift * Math.sin(0.4 * t + phase), y + 0.6 * drift * Math.cos(0.33 * t + phase), r, 0, TURN);
    ctx.fill();
  }
  ctx.restore();
  halo(ctx, lx, ly, 250, '#ffc47a', 0.85 * light, { grain: 0.15 });
  halo(ctx, lx, ly, 96, '#fff6dd', 1 * light, { grain: 0 });
  form(ctx, (c) => c.ellipse(lx, ly, 30, 30, 0, 0, TURN), rgba('#fffaf0', light));
}

// ── the lectern ──
const TOP = { left: -0.52, right: 0.3, near: [1.0, 1.98], far: [1.31, 2.42] }; // [y, z] of its two edges
const onTop = (see, u, v, up = 0) => see([mix(TOP.left, TOP.right, u), mix(TOP.far[0], TOP.near[0], v) + up, mix(TOP.far[1], TOP.near[1], v)]);
/** Where the sheet lies on the lectern */
export const sheetOnTop = (see) => (u, v) => onTop(see, 0.17 + 0.42 * u, 0.09 + 0.8 * v, 0.006).slice(0, 2);
const NECK = [[-0.4, 1.3, 2.4], [-0.43, 1.46, 2.44], [-0.37, 1.6, 2.4], [-0.24, 1.64, 2.3], [-0.17, 1.6, 2.24]];
function lectern(ctx, see, t, lamp, sheet) {
  const at = (u, v, up = 0) => onTop(see, u, v, up).slice(0, 2);
  const corner = (x, y, z) => see([x, y, z]).slice(0, 2);
  const [l, r] = [TOP.left, TOP.right];
  const [near, far] = [TOP.near, TOP.far];
  // the side towards him: dark wood, open, a shelf with a glass of water
  const [bx, by] = corner(l + 0.03, near[0] - 0.02, near[1] + 0.03);
  const [ex] = corner(r - 0.03, near[0] - 0.02, near[1] + 0.03);
  form(ctx, (c) => c.rect(bx, by, ex - bx, H + 80 - by), '#2c2560', sh(bx, 0, bx + 0.5 * (ex - bx), 0, '#6a58ac', 0.7), sh(ex, 0, bx + 0.45 * (ex - bx), 0, '#151238', 0.9));
  form(ctx, (c) => c.roundRect(bx + 34, by + 58, ex - bx - 68, H + 60 - by, 8), '#0f0d30', sh(0, by + 50, 0, by + 170, '#050519', 0.9), sh(bx + 34, 0, bx + 190, 0, '#2c2560', 0.6));
  form(ctx, (c) => c.rect(bx + 34, by + 208, ex - bx - 68, 16), '#3f3580', sh(ex, 0, bx, 0, '#1a1646', 0.7));
  // the slanting top
  form(ctx, [at(-0.02, -0.03), at(1.02, -0.03), at(1.03, 1.03), at(-0.03, 1.03)], '#3a3076', sh(...at(1, 1), ...at(0.4, 0.4), '#1c184a', 0.9), sh(...at(0, 0), ...at(0.5, 0.6), '#7a66bd', 0.75));
  form(ctx, [at(-0.03, 1.03), at(1.03, 1.03), at(1.03, 1.03, -0.045), at(-0.03, 1.03, -0.045)], '#5a4b9c', sh(...at(1, 1), ...at(0.3, 1), '#241e58', 0.9));
  const [cx, cy, k] = onTop(see, 0.38, 0.5);
  halo(ctx, cx, cy, 0.5 * k, '#e58f45', 0.62 * lamp, { flat: 0.52, grain: 0.3 });
  halo(ctx, cx, cy, 0.3 * k, '#ffc873', 0.6 * lamp, { flat: 0.55, grain: 0.2 });
  sheet?.();
  form(ctx, [at(0.02, 0.98), at(0.98, 0.98), at(0.98, 1.0, 0.028), at(0.02, 1.0, 0.028)], '#7a68bb', sh(...at(1, 1), ...at(0.3, 1), '#3a3078', 0.9)); // the ledge that keeps the paper
  // two microphones and the lamp on their thin necks
  const neck = (points, wide, tone, lit) => form(ctx, limb(points.map((p) => see(p).slice(0, 2)), wide, 40), tone, sh(see(points[0])[0] - 8, 0, see(points[0])[0] + 6, 0, lit, 0.7));
  for (const [x, lean] of [[0.02, 0.1], [0.12, 0.16]]) {
    const points = [[x, far[0] - 0.02, far[1]], [x + 0.3 * lean, far[0] + 0.14, far[1] - 0.02], [x + 1.1 * lean, far[0] + 0.3, far[1] - 0.16]];
    neck(points, [5, 4, 4], '#17153f', '#a98bd0');
    const [mx, my] = see(points[2]);
    ctx.save();
    ctx.translate(mx, my);
    ctx.rotate(0.5);
    form(ctx, (c) => c.roundRect(-12, -30, 24, 44, 12), '#14123a', sh(-13, -20, 2, -8, '#ffcf9c', 0.85));
    ctx.restore();
  }
  neck(NECK, [7, 6, 6, 6, 6], '#1a1744', '#b99ad6');
  const [hx, hy, hk] = see(NECK.at(-1));
  const spot = see([-0.19, 1.16, 2.22]);
  const far0 = onTop(see, 0.1, 0.12);
  const far1 = onTop(see, 0.68, 0.94);
  // the cone of light, one soft hull in the other
  for (let i = 0; i < 6; i++) {
    const w = 1 - 0.13 * i;
    const g = ctx.createLinearGradient(hx, hy, spot[0], spot[1] + 60);
    g.addColorStop(0, rgba('#ffe2a4', 0.17 * lamp));
    g.addColorStop(1, rgba('#ffc06a', 0.03 * lamp));
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = g;
    ctx.beginPath();
    trace(ctx, [[hx - 18 * w, hy], [hx + 22 * w, hy + 6], [mix(cx, far1[0], w), mix(cy, far1[1], w)], [mix(cx, far0[0], w), mix(cy, far1[1], w)]]);
    ctx.fill();
    ctx.restore();
  }
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(0.62);
  const s = hk * 0.075;
  form(ctx, (c) => blob(c, [[-0.8 * s, -0.35 * s], [0.1 * s, -0.75 * s], [1.05 * s, -0.42 * s], [1.3 * s, 0.6 * s, 1], [-1.05 * s, 0.6 * s, 1]], { k: 0.4 }), '#2b2464', sh(-s, -s, 0.5 * s, 0.3 * s, '#cbb0e6', 0.8));
  form(ctx, (c) => c.ellipse(0.12 * s, 0.6 * s, 1.17 * s, 0.24 * s, 0, 0, TURN), mixHex('#4a3b86', '#fff2cc', Math.round(lamp * 12) / 12));
  ctx.restore();
  halo(ctx, hx + 8, hy + 14, 90, '#ffd28a', 0.7 * lamp, { grain: 0.1 });
}

// ── the man ──
const SUIT = dress(['#232a63', '#ffcf9c', '#0d1036'], 'tan', { hair: '#1b1833' });
const mirrored = (half) => [...half, ...half.toReversed().map(([x, y, ...rest]) => [-x, y, ...rest])];
/** Marty Makary from behind, in units of the body (1000 = his height, feet at 0). hold 0..1 = how far his left hand has come down on the edge of the sheet */
function speaker(ctx, see, t, q) {
  const [x, y, k] = see([0.4, 0, 1.74]);
  const hold = smooth(q.said - 0.06, q.said + 0.4, t); // the sheet has to lie still first
  const look = { ...SUIT };
  const [coat, lit, dark] = look.coat;
  const talk = Math.sin(1.9 * t) * 0.5 + 0.5 * Math.sin(3.3 * t + 1);
  scaled(ctx, x, y, (1.77 * k) / 1000, (c) => {
    const breath = 2.2 * Math.sin(1.3 * t);
    const arm = (side, palm, how, elbow) => fullArm(c, look, [side * 112, -764 - breath], palm, { t, l: side < 0 ? 0.9 : 0.4, r: 0.15, top: 0.5, ...how }, { bend: side, elbow, wide: [52, 47, 34], sun: [side < 0 ? -0.75 : 0.6, -0.65], shine: side < 0 ? 0.95 : 0.5, shade: 0.7, size: 122 });
    arm(1, [64, -604], { pose: POSE.rest, side: 'right', yaw: 180, pitch: 0, roll: -64 }, [196, -588]); // the other hand rests on the lectern in front of him, the jacket hides it
    // the left one comes round from there and with “said this” it lies down flat on the edge of the sheet
    const [turn, long] = [mix(-0.14, -2.654, hold), mix(104, 115, hold)];
    const elbow = [mix(-158, -190, hold), -588];
    arm(-1, [elbow[0] + long * Math.cos(turn), elbow[1] + long * Math.sin(turn) + 1.5 * talk * hold], { pose: mixPose(POSE.relaxed, POSE.flat, hold), side: 'left', yaw: 176, pitch: mix(10, -20, hold), roll: mix(76, -74, hold) }, elbow);
    // the jacket: broad shoulders, a seam, soft folds
    const back = mirrored([[0, -868], [46, -858], [96, -832], [150, -792], [164, -742], [146, -668], [128, -590], [132, -500], [146, -400], [150, -300, 1]]);
    form(c, (p) => blob(p, back, { k: 0.42 }), coat,
      sh(0, -300, 0, -640, dark, 0.7), sh(150, -560, 10, -600, dark, 0.8),
      sh(-168, -700, -118, -690, lit, 0.95), sh(170, -720, 138, -712, lit, 0.4), sh(-60, -880, -40, -822, lit, 0.55), sh(60, -880, 40, -826, lit, 0.3),
      (p) => form(p, limb([[-118, -712], [-78, -640], [-52, -560]], [2, 13, 4]), null, sh(-84, -600, -70, -664, dark, 0.7)),
      (p) => form(p, limb([[118, -712], [78, -640], [52, -560]], [2, 13, 4]), null, sh(84, -600, 70, -664, dark, 0.7)),
      (p) => form(p, limb([[-96, -560], [-20, -540], [40, -566]], [2, 9, 2]), null, sh(0, -520, 0, -560, dark, 0.7)));
    form(c, limb([[0, -842], [1.5, -700], [0, -420]], [1.8, 2, 1.8]), rgba(dark, 0.75));
    for (const side of [-1, 1]) form(c, limb([[side * 148, -776], [side * 134, -716], [side * 128, -650]], [1.6, 2, 1.2]), rgba(dark, 0.7)); // where the sleeve is sewn in
    // neck, head, the strip of the shirt, the collar
    c.save();
    c.translate(-3 + 2 * talk, -926 - breath);
    c.rotate(0.02 * talk);
    headF(c, look, 'short', -0.12 + 0.05 * talk, 0.18 + 0.2 * smooth(q.himself - 0.2, q.himself + 0.4, t), { l: 1, r: 0.45, back: 1 });
    c.restore();
    form(c, (p) => blob(p, mirrored([[0, -876], [32, -873], [52, -858], [50, -842], [0, -834]]), { k: 0.4 }), '#dcd4f0', sh(56, 0, -10, 0, '#6d62ab', 0.9), sh(-56, 0, -30, 0, '#ffe6c4', 0.9));
    form(c, (p) => blob(p, mirrored([[0, -860], [34, -857], [58, -842], [92, -812], [62, -798], [0, -794]]), { k: 0.4 }), mixHex(coat, '#5a63b0', 0.22), sh(98, -826, 10, -832, dark, 0.8), sh(-98, -826, -50, -830, lit, 0.9), sh(0, -872, 0, -852, lit, 0.45));
  });
}

/** 2.35. sheet 0 = without the sheet on the lectern, or a function that draws another one there (the passage brings it), word 0..1 = what is written, light 0..1 = the lamps of the hall */
export function podiumPicture(ctx, t, s, { sheet = 1, word = 1, light = 1 } = {}) {
  const q = podiumPlan(s);
  const see = lens(t, q);
  const closer = 1 + 0.045 * lin(q.a, q.b, t) + 0.16 * smooth(q.himself - 0.3, q.b + 0.3, t); // slowly closer to the sheet
  const point = sheetOnTop(see);
  const middle = point(0.5, 0.5);
  through(ctx, { x: middle[0], y: middle[1], r: 100 }, { x: middle[0], y: middle[1], r: 100 * closer }, (c) => {
    hall(c, see, t, light);
    rays(c, see, t, light);
    // the edge of the stage
    const [, edge] = see([0, 0, 4.7]);
    form(c, (z) => z.rect(-80, edge, W + 160, H + 200 - edge), '#161240', sh(0, edge - 4, 0, edge + 90, '#8a5aa0', 0.55 * light), sh(0, H + 60, 0, edge + 60, '#070720', 0.9));
    const lamp = light;
    lectern(c, see, t, lamp, typeof sheet === 'function' ? () => sheet(c) : sheet > 0 ? () => {
      const outline = pageOutline(point);
      c.fillStyle = rgba('#120d36', 0.5);
      c.beginPath();
      trace(c, outline.map(([x, y]) => [x + 9, y + 9]));
      c.fill();
      pageOn(c, point, { light: (v) => -0.1 + 0.1 * Math.cos(3 * v) });
      halo(c, ...middle, 210, '#ffe3a0', 0.55 * lamp, { flat: 0.7, grain: 0.15 });
    } : null);
    speaker(c, see, t, q);
  });
  halo(ctx, 330, 210, 760, '#0a0a2e', 0.78, { flat: 0.42, op: 'source-over', grain: 0.12 });
  halo(ctx, 1920, 1080, 760, '#07071f', 0.6, { op: 'source-over', grain: 0.1 });
  if (word > 0) {
    ctx.save();
    ctx.globalAlpha *= word * (1 - smooth(q.b - 0.62, q.b - 0.3, t));
    words(ctx, t, [{ w: 'MARTY', t: q.marty + 0.42 }, { w: 'MAKARY', t: q.makary + 0.3 }], 104, 226, { size: 128, lead: 0 });
    type(ctx, 'RUNNING THE FDA, APRIL 2026', 108, 296, { size: 42, font: 'sans', weight: 700, sp: 2.4, color: '#ffd9a4', a: smooth(q.running - 0.05, q.running + 0.25, t) });
    ctx.restore();
  }
}

/** 2.34 → 2.35: one of the sheets comes towards us, turns over, and when it has passed us it lands on a lectern in a dark hall, and the lights go on */
export const sheetLandsHere = {
  k: 'fn',
  lead: 0.56,
  dur: 1.42,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const q = podiumPlan(s);
    const dark = smooth(0.06, 0.4, u);
    const come = clamp(u / 0.46);
    const fly = pageInTheAir({
      x: mix(1190, 960, smooth(0, 1, come)) + 60 * Math.sin(5 * u), y: mix(-160, 560, 1 - (1 - come) ** 1.7),
      wide: mix(120, 700, come ** 1.5) * mix(1, 0.62, smooth(0.5, 0.86, u)), spin: mix(-0.9, 0.16, smooth(0, 1, come)) - 0.2 * smooth(0.5, 0.9, u),
      tilt: mix(1.15, -0.1, smooth(0, 0.92, come)) + 0.75 * smooth(0.5, 0.85, u), roll: 0.5 * Math.sin(5.4 * come) * (1 - come), bend: 0.9 * Math.cos(4.2 * u),
    });
    const lying = sheetOnTop(lens(t, q)); // the picture grows about its middle, and the page is drawn in that picture
    const [mx, my] = lying(0.5, 0.5);
    const land = smooth(0.52, 0.94, u) ** 1.2;
    const point = between(fly, lying, land);
    /** The page on its way, with its shadow on the lectern below it */
    const page = (c) => {
      const drop = mix(120, 9, land);
      const flat = smooth(0.84, 1, u); // once it lies there its shadow is as narrow as in the picture
      if (u > 0.5) {
        for (let i = 0; i < 6; i++) {
          c.fillStyle = rgba('#070720', 0.09 * (1 - flat));
          c.beginPath();
          trace(c, pageOutline(point).map(([x, y]) => [mx + (x - mx) * (1 - 0.03 * i) + 0.4 * drop, my + (y - my) * (1 - 0.03 * i) + drop]));
          c.fill();
        }
        c.fillStyle = rgba('#120d36', 0.5 * flat);
        c.beginPath();
        trace(c, pageOutline(point).map(([x, y]) => [x + 9, y + 9]));
        c.fill();
      }
      pageOn(c, point, { light: (v) => mix(0.5 * Math.sin(5 * v + 6 * u) - 0.22, -0.1 + 0.1 * Math.cos(3 * v), land) });
      halo(c, mx, my, 210, '#ffe3a0', 0.55 * smooth(0.6, 0.95, u), { flat: 0.7, grain: 0.15 });
    };
    const lies = u > 0.8; // from now on it belongs to the lectern, and he stands before it
    if (u < 0.42) {
      before(ctx);
      form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), rgba('#0a0a2c', dark));
    } else {
      podiumPicture(ctx, t, s, { sheet: lies ? page : 0, light: smooth(0.5, 0.9, u) });
      form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), rgba('#0a0a2c', 1 - smooth(0.42, 0.74, u)));
    }
    if (lies) return;
    ctx.save();
    ctx.globalAlpha *= smooth(0, 0.05, u);
    page(ctx);
    ctx.restore();
  },
};

const HIM = [690, 430]; // where he stands at the beginning of the real film, px
/** 2.35 → the real pictures: the light on the sheet grows to a disc of nothing but light. Out of its brightness the real film comes up, with the man himself in the middle, from the front, and the disc opens over the hall */
export const coneOpens = {
  k: 'fn',
  lead: 0.62,
  dur: 1.07, // ends between two frames of the real film
  fn(ctx, u, before, clip, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return clip(ctx);
    const q = podiumPlan(s);
    const see = lens(t, q);
    const [x, y] = sheetOnTop(see)(0.5, 0.5);
    const near = smooth(0, 0.9, u);
    const size = 1 + 1.3 * near ** 2;
    const [nx, ny] = [mix(x, 960, near), mix(y, 540, near)];
    if (u < 0.92) through(ctx, { x, y, r: 100 }, { x: nx, y: ny, r: 100 * size }, before);
    const open = smooth(0, 0.98, u);
    const [rx, ry] = [mix(60, 1500, open ** 1.5), mix(42, 1080, open ** 1.42)];
    halo(ctx, nx, ny, 1.75 * rx, '#ffc470', 0.95 * smooth(0, 0.2, u) * (1 - smooth(0.6, 0.92, u)), { flat: ry / rx, grain: 0.25 }); // it shines on the hall, never on the film
    const [picture, c] = memo('the film in the cone', () => canvas(W, H));
    c.reset();
    if (u > 0.26) { // the film always fills the disc, so none of its edges can be seen
      const share = 1 - smooth(0.36, 0.92, u);
      const [px, py] = [mix(HIM[0], nx, share), mix(HIM[1], ny, share)];
      const fill = Math.max(0.36, (px - Math.max(0, nx - rx)) / HIM[0], (Math.min(W, nx + rx) - px) / (W - HIM[0]), (py - Math.max(0, ny - ry)) / HIM[1], (Math.min(H, ny + ry) - py) / (H - HIM[1]));
      through(c, { x: HIM[0], y: HIM[1], r: 100 }, { x: px, y: py, r: 100 * fill }, clip);
    }
    c.fillStyle = rgba('#fff0cc', 1 - smooth(0.28, 0.62, u));
    c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'destination-in';
    c.translate(nx, ny);
    c.scale(1, ry / rx);
    const edge = c.createRadialGradient(0, 0, 0, 0, 0, rx);
    const firm = mix(0.3, 0.93, smooth(0, 0.42, u)); // up to here it is all there: at first it is only a glow on the paper, then a disc
    for (const [at, a] of [[0, 1], [firm, 1], [mix(firm, 1, 0.5), 0.5], [1, 0]]) edge.addColorStop(at, `rgba(0,0,0,${a})`);
    c.fillStyle = edge;
    c.fillRect(-4000, -4000, 8000, 8000);
    ctx.save();
    ctx.globalAlpha *= smooth(0, 0.16, u);
    ctx.drawImage(picture, 0, 0);
    ctx.restore();
    return undefined;
  },
};
