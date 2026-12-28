// Row 2.52: the first rooster rolls out into a carpet of newspaper. Everybody has come with flowers, the long car stops, its door opens, and nobody gets out.
// Seen from above over the heads of the crowd. Metres, X right, Y up, Z towards us. The carpet runs along Z to the car at the back.
import {
  art, circlePts, form, H, halo, limb, lin, memo, mix, osc, personF, prng, q4, s2, sh, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { crowd } from './look.mjs';
import { BREAST, columns, PAPER, windowRoom } from './s2b_horns.mjs';
import { arm, box, camera, gloom, heard, inside, mid, motes, onQuad, page, placed, put, shaft, way } from './s2b_parts.mjs';

const times = (s) => {
  const a = heard(s, '2.52');
  return { start: s.r('2.52') - 0.45, human: a('human-level'), artificial: a('artificial'), arrived: a('arrived'), e: s.r('2.53') };
};
const [HALF, NEAR, FAR] = [1.5, 1.7, -7.3];
const CAR = -8.9;
const view = (t, m) => { const u = lin(m.start, m.e + 0.8, t); return camera({ eye: [mix(-0.35, 0.25, u), mix(4.35, 4.1, u), mix(5.1, 4.5, u)], at: [0, 0, -3.9], f: 1500, cx: 960, cy: 590 }); };

/** The front page as a carpet, 900 × 2700: tall letters like on a road, because we see it at a slant */
export const carpetPage = () => art('2b carpet page', 900, 2700, (c) => {
  form(c, box(0, 0, 900, 2700), PAPER.base);
  columns(c, 40, 40, 820, 210, { seed: 21, count: 4, step: 34, thick: 12 });
  ['HUMAN-', 'LEVEL AI', 'IS HERE'].forEach((word, i) => { c.save(); c.translate(450, 680 + i * 590); c.scale(1, 2.35); type(c, word, 0, 0, { size: [222, 206, 232][i], align: 'center', color: PAPER.ink }); c.restore(); }); // the last line ends above the subtitles
  columns(c, 40, 1970, 820, 680, { seed: 22, count: 4, step: 34, thick: 12 });
  for (const y of [800, 1375]) form(c, box(0, y, 900, 5), 'rgba(80,96,150,0.35)');
}, 1);
const carpetQuad = (cam, from = NEAR) => [[-HALF, FAR], [HALF, FAR], [HALF, from], [-HALF, from]].map(([x, z]) => cam.put([x, 0.01, z]).slice(0, 2));

// ── the long car, nobody's model: one dark body, five windows, a door in the middle of the carpet ──
function limousine(ctx, cam, x, t, open, glow) {
  const z = CAR + 0.95;
  const at = (u, v, w = z) => [x + u, v, w];
  const f = (points, colour, ...steps) => cam.face(ctx, points, colour, ...steps);
  f([at(-3.6, 0.005, CAR - 1.3), at(3.6, 0.005, CAR - 1.3), at(3.7, 0.005, z + 0.35), at(-3.7, 0.005, z + 0.35)], 'rgba(8,6,26,0.7)');
  f([at(-2.1, 1.42), at(1.7, 1.42), at(1.7, 1.42, CAR - 0.8), at(-2.1, 1.42, CAR - 0.8)], '#4d4386', cam.sh(at(0, 1.42, CAR - 0.8), at(0, 1.42), '#c9b8f4', 0.6));
  f([at(1.6, 1.42), at(2.35, 0.95), at(2.35, 0.95, CAR - 0.8), at(1.6, 1.42, CAR - 0.8)], '#191338');
  f([at(2.3, 0.95), at(3.5, 0.82), at(3.5, 0.82, CAR - 0.8), at(2.3, 0.95, CAR - 0.8)], '#4d4386', cam.sh(at(3, 0.9, CAR - 0.8), at(3, 0.9), '#c9b8f4', 0.6));
  f([at(-3.5, 0.3), at(-3.55, 0.9), at(-2.7, 1.0), at(-2.1, 1.42), at(1.6, 1.42), at(2.35, 0.95), at(3.5, 0.82), at(3.56, 0.5), at(3.4, 0.3)], '#5a4e98', cam.sh(at(0, 1.02), at(0, 0.62), '#d9ccff', 0.8), cam.sh(at(0, 0.25), at(0, 0.6), '#1a1240', 0.9));
  for (const [a, b] of [[-2.05, -1.25], [-1.17, -0.52], [0.55, 1.05], [1.13, 1.75]]) f([at(a + 0.06, 1.34, z + 0.01), at(b, 1.34, z + 0.01), at(b + (b > 1.7 ? 0.36 : 0), 0.98, z + 0.01), at(a - (a < -2 ? 0.38 : 0), 0.98, z + 0.01)], '#120d30', cam.sh(at(a, 1.34), at(b, 0.95), '#8f86d6', 0.6), cam.sh(at(0, 0.9), at(0, 1.2), '#ffcf92', 0.35 * glow));
  // the opening and its warm, empty bench
  if (open > 0.01) {
    f([at(-0.46, 0.34, z + 0.012), at(-0.46, 1.34, z + 0.012), at(0.5, 1.34, z + 0.012), at(0.5, 0.34, z + 0.012)], '#7a3f34', cam.sh(at(0, 1.4), at(0, 0.4), '#ffe3ae', 0.95));
    f([at(-0.36, 0.72, z + 0.014), at(0.4, 0.72, z + 0.014), at(0.4, 0.5, z + 0.014), at(-0.36, 0.5, z + 0.014)], '#a5584a', cam.sh(at(0, 0.74), at(0, 0.5), '#ffe9c0', 0.8));
    f([at(-0.36, 1.14, z + 0.013), at(0.4, 1.14, z + 0.013), at(0.4, 0.74, z + 0.013), at(-0.36, 0.74, z + 0.013)], '#93483f', cam.sh(at(0, 1.2), at(0, 0.7), '#ffdca4', 0.7));
  }
  const a = open * 1.25;
  const p = (share, v) => [x + 0.5 - 0.96 * share * Math.cos(a), v, z + 0.02 + 0.96 * share * Math.sin(a)];
  f([p(0, 0.32), p(1, 0.32), p(1, 1.38), p(0, 1.38)], '#352c68', cam.sh(p(1, 1.2), p(0, 0.6), open > 0.1 ? '#ffd9a0' : '#a796dc', 0.7));
  f([p(0.08, 0.98), p(0.92, 0.98), p(0.92, 1.32), p(0.08, 1.32)], '#120d30', cam.sh(p(1, 1.3), p(0, 1), '#cbb8f0', 0.6));
  for (const u of [-2.6, 2.55]) {
    const ring = (r) => Array.from({ length: 24 }, (_, i) => at(u + r * Math.cos(i / 24 * 6.2832), 0.34 + r * Math.sin(i / 24 * 6.2832), z + 0.02));
    f(ring(0.36), '#0b0820'); f(ring(0.2), '#8d84bc', cam.sh(at(u, 0.6), at(u, 0.3), '#ece6ff', 0.7));
  }
  const [lx, ly, lk] = cam.put(at(3.52, 0.66));
  halo(ctx, lx, ly, 1.5 * lk, '#ffe2a8', 0.75, { grain: 0.2 });
  form(ctx, (q) => q.ellipse(lx, ly, 0.13 * lk, 0.09 * lk, 0, 0, 6.29), '#fff6dd');
}

// ── the crowd ──
const BLOOMS = [['#f4d3e6', '#b0578c'], ['#e9ecff', '#7f86d2'], ['#d8f1e6', '#4f9a8c'], ['#f7e1cf', '#b9715e']];
function bouquet(c, i) {
  const [light, deep] = BLOOMS[i % BLOOMS.length];
  for (let n = 0; n < 7; n++) { const a = -2.7 + n * 0.38; form(c, limb([[0, 70], [70 * Math.cos(a), 10 + 50 * Math.sin(a)], [132 * Math.cos(a), -30 + 112 * Math.sin(a)]], [6, 17, 3], 14), '#2f6f62', sh(-90, -120, 20, 0, '#a8dcc0', 0.6)); }
  form(c, [[-13, 96], [13, 96], [44, 4], [-44, 4]], '#e8e2f2', sh(50, 0, -20, 40, '#7a6aa8', 0.7));
  const heads = [[-88, -44], [88, -50], [-34, -36], [36, -38], [-62, -98], [64, -102], [0, -84], [-22, -146], [30, -150]];
  heads.forEach(([x, y], n) => {
    for (let p = 0; p < 6; p++) { const a = p * 1.047 + n; form(c, circlePts(x + 17 * Math.cos(a), y + 17 * Math.sin(a), 13, 10), n % 2 ? light : deep, sh(x - 24, y - 26, x + 10, y + 6, '#ffffff', 0.55)); }
    form(c, circlePts(x, y, 9, 10), n % 2 ? deep : light);
  });
}
/** One of the crowd from behind with both arms up and flowers in one hand. Painted once, then only moved */
const fan = (i) => art(`2b fan ${i}`, 620, 1400, (c) => {
  c.translate(310, 1360);
  const one = crowd(i);
  const side = i % 2 ? 1 : -1;
  personF(c, 0, 0, 1000, { ...one, t: i, back: 1, away: 0.8, arms: 'none', l: side < 0 ? 0.7 : 0.2, r: side < 0 ? 0.2 : 0.7, shade: 0.9, nod: 0.3 });
  arm(c, one.look, [98 * side, -768], [170 * side, -1080], { bend: -side, rim: side, lit: 0.7 });
  arm(c, one.look, [-98 * side, -768], [-150 * side, -1000], { bend: side, rim: side, lit: 0.6 });
  c.save(); c.translate(172 * side, -1150); c.rotate(0.16 * side); bouquet(c, i); c.restore();
}, 0.9);
/** Somebody right in front of us, only head and shoulders in the picture */
const watcher = (i) => art(`2b watcher ${i}`, 620, 1160, (c) => { c.translate(310, 1120); personF(c, 0, 0, 1000, { ...crowd(i), t: i, back: 1, away: 0.85, arms: 'down', l: 0.5, r: 0.5, shade: 1, nod: 0.35 }); }, 1.7);
const PLACES = memo('2b fans', () => {
  const random = prng(252);
  const list = [];
  for (let row = 0; row < 8; row++) for (const side of [-1, 1]) for (let n = 0; n < 3; n++) if (row || n) list.push({ x: side * (2.02 + n * 0.86 + 0.24 * (random() - 0.5) + (row < 2 ? 0.9 : 0)), z: -6.2 + row * 1.02 + 0.4 * (random() - 0.5) + n * 0.12, who: Math.floor(random() * 10), beat: random() * 6.28 });
  return list.sort((a, b) => a.z - b.z);
});
/** Five people take a picture: [second after the start of the row, place in the list]. Never more than three in one second */
const FLASHES = [[0.72, 9], [1.16, 22], [1.62, 15], [2.12, 31], [2.62, 6]];

export function premiere(ctx, t, s, { carpet = 1 } = {}) {
  const m = times(s);
  const cam = view(t, m);
  const { face } = cam;
  const drives = xo(lin(m.human - 0.95, m.artificial - 0.1, t));
  const open = q4(lin(m.arrived - 0.55, m.arrived + 0.05, t));
  const joy = 1 - s2(lin(m.arrived + 0.05, m.arrived + 0.5, t));
  form(ctx, box(-80, -80, W + 160, H + 160), '#1d1546');
  face(ctx, [[-22, 0, -40], [22, 0, -40], [22, 0, 5], [-22, 0, 5]], '#2f2560', cam.sh([0, 0, -11], [0, 0, 0], '#8f79c8', 0.6), cam.sh([0, 0, 3], [0, 0, -4], '#120c30', 0.8));
  // houses across the street and two search lights in the haze
  const [, horizon] = cam.put([0, 0, -15]);
  for (let i = -5; i < 6; i++) { const [x, y, k] = cam.put([i * 3.1, 0, -15]); const tall = (3.2 + 1.1 * Math.sin(i * 2.7)) * k; form(ctx, box(x - 1.5 * k, y - tall, 2.95 * k, tall), '#251c52', sh(0, y, 0, y - tall, '#584690', 0.55)); for (let w = 0; w < 6; w++) if ((w * 7 + i * 5 + 40) % 3) form(ctx, box(x - 1.15 * k + (w % 3) * 0.85 * k, y - tall + (0.5 + Math.floor(w / 3) * 1.2) * k, 0.4 * k, 0.62 * k), '#a98fd6'); }
  for (const [x, lean] of [[-5.2, 0.24 * Math.sin(t * 0.9) + 0.3], [5.4, 0.24 * Math.sin(t * 0.8 + 2) - 0.32]]) {
    const [bx, by] = cam.put([x, 0.4, -12.6]);
    const tip = [bx + 900 * Math.sin(lean), by - 900 * Math.cos(lean)];
    shaft(ctx, [[bx - 8, by], [bx + 8, by], [tip[0] + 150, tip[1]], [tip[0] - 150, tip[1]]], [bx, by], tip, '#cdb7ff', 0.5);
  }
  form(ctx, box(-80, horizon - 6, W + 160, 60), null, sh(0, horizon + 50, 0, horizon - 10, '#7862b4', 0.4));
  // the carpet, and everybody's shadow on it: the light stands behind the car
  if (carpet) inside(ctx, carpetQuad(cam), (c) => onQuad(c, carpetPage(), carpetQuad(cam), { nu: 9, nv: 30, over: 1.2 }));
  face(ctx, [[-HALF, 0.012, FAR], [HALF, 0.012, FAR], [HALF, 0.012, NEAR], [-HALF, 0.012, NEAR]], 'rgba(48,34,104,0.34)', cam.sh([0, 0, 1.4], [0, 0, -4.5], '#251a58', 0.7));
  limousine(ctx, cam, mix(-13, 0, drives), t, open, 0.4 + 0.6 * open);
  if (open > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    face(ctx, [[-0.45, 0.014, CAR + 1], [0.5, 0.014, CAR + 1], [1.5, 0.014, -4.4], [-1.5, 0.014, -4.4]], null, cam.sh([0, 0, CAR + 1], [0, 0, -4.6], '#ffbd7a', 0.85 * open));
    ctx.restore();
    const [gx, gy, gk] = cam.put([0, 0.9, CAR + 1]);
    halo(ctx, gx, gy, 1.9 * gk, '#ffcf92', 0.6 * open, { grain: 0.25 });
  }
  const people = PLACES;
  people.forEach((p, i) => {
    const [x, y, k, depth] = cam.put([p.x, 0, p.z]);
    if (depth < 1.5) return;
    const [hx, hy] = cam.put([p.x, 1.7, p.z]);
    if (hx < -260 || hx > W + 260 || hy > H + 200) return;
    // seen from above a body is shorter than it is tall
    const tall = (y - hy) / 0.95;
    const hop = joy * Math.max(0, Math.sin(t * 7.5 + p.beat)) * 0.09 * k;
    const fallen = s2(lin(m.arrived + 0.15, m.arrived + 0.6, t));
    face(ctx, [[p.x - 0.24, 0.016, p.z], [p.x + 0.24, 0.016, p.z], [p.x + 0.3 - p.x * 0.1, 0.016, p.z + 1.3], [p.x - 0.3 - p.x * 0.1, 0.016, p.z + 1.3]], 'rgba(14,9,40,0.5)');
    const flash = FLASHES.find(([, who]) => who === i);
    const since = flash ? t - (s.r('2.52') + flash[0]) : -1;
    ctx.save();
    ctx.translate(x, y - hop);
    ctx.transform(tall / 1000 * 1.12, 0, 0.0, (tall / 1000) * (1 - 0.05 * fallen), 0, 0);
    ctx.drawImage(fan(p.who), -310, -1360, 620, 1400);
    ctx.restore();
    if (since >= 0 && since < 0.32) { const a = (1 - since / 0.32) ** 1.5; halo(ctx, hx, hy - 0.3 * k, 1.5 * k, '#f3ecff', 0.8 * a, { grain: 0.1 }); form(ctx, circlePts(hx, hy - 0.3 * k, 0.07 * k, 16), '#ffffff'); }
  });
  // two of them right in front of us, cut off by the edge
  for (const [x, y, k, who, beat] of [[230, 2190, 1.56, 4, 0], [1716, 2260, 1.62, 7, 2.2]]) {
    const hop = joy * Math.max(0, Math.sin(t * 7.5 + beat)) * 26;
    put(ctx, x + 6 * osc(t, 1, beat, 2), y - hop, k, (c) => c.drawImage(watcher(who), -310, -1120, 620, 1160), 0.03 * Math.sin(t * 3 + beat));
  }
  motes(ctx, t, { seed: 252, count: 26, from: [300, 60, 1300, 520], fly: [30, 190], life: 3.6, size: [3, 8], colour: '#f0cfe4', a: 0.75 * (0.35 + 0.65 * joy) });
  gloom(ctx, 960, 330, { near: 480, far: 1300, a: 0.55, tone: '#372a70' });
}

/** What comes out from behind a tall sheet to both sides, spread 0..1: a band between two straight edges, at first hidden by the sheet */
export const behindSheet = ([[ax], [bx], [cx], [dx]], spread) => {
  const [left, right] = [Math.max(ax, dx) + 12, Math.min(bx, cx) - 12];
  return [[mix(left, -90, spread), -90], [mix(right, W + 90, spread), -90], [mix(right, W + 90, spread), H + 90], [mix(left, -90, spread), H + 90]];
};
/** The breast of the first rooster unfolds, tall as a front page. From behind it the evening opens to both sides, and the page falls away from us and lies there as a carpet */
export const breastToCarpet = way(0.45, 1.25, (ctx, u, { t, s, next }) => {
  const m = times(next);
  const opens = q4(lin(0, 0.43, u));
  const falls = q4(lin(0.36, 1, u));
  const spread = s2(lin(0.3, 0.72, u));
  const sheet = [[470, -170], [1450, -170], [1450, 2770], [470, 2770]];
  if (spread < 1) placed(ctx, (c) => windowRoom(c, t, s), 1 + 0.35 * opens, [1500, 760], [mix(1500, 1200, opens), 760]);
  const lies = carpetQuad(view(t, m));
  const quad = sheet.map((p, i) => mid(mid(BREAST[i], p, opens), lies[i], falls));
  if (spread >= 1) premiere(ctx, t, next, { carpet: 0 });
  else if (spread > 0) inside(ctx, behindSheet(sheet, spread), (c) => premiere(c, t, next, { carpet: 0 }));
  inside(ctx, quad, (c) => onQuad(c, carpetPage(), quad, { nu: 9, nv: 30, over: 1.2 }));
  if (falls > 0) form(ctx, quad, `rgba(48,34,104,${(Math.round(falls * 34) / 100).toFixed(2)})`);
  const flat = lin(0.93, 1, u);
  if (flat > 0) { ctx.save(); ctx.globalAlpha *= flat; ctx.drawImage(page(1, (c) => premiere(c, t, next)), 0, 0); ctx.restore(); }
});
/** The four corners of the carpet on the screen, for the way to the measuring rod */
export const carpetNow = (t, s) => carpetQuad(view(t, times(s)));
