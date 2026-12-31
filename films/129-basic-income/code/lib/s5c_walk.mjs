// Three very clever machines walk past the bench (5.104). Then you take a torch yourself and go along the edge of the golden floor (5.105), miss some too (5.106), and ask who (5.107). The last board flips up: the workshop of this film (5.108 to 5.110), and its pin is the head of the wrecking ball.
import { art, canvas, dress, form, halo, lin, mix, orb, P, personF, personS, q4, rgba, s2, sh, STRIDE, type, W, H, xo } from '../../../../bausatz/index.mjs';
import { aiFigure, chances, clod, figureOf, floorEdge, pinNote, placed, TONE, WHO } from './signs.mjs';
import { above, lettered } from './s2_parts.mjs';
import { skewed } from './s3b_parts.mjs';
import { filmed, nightfall, rect, settle, track } from './s4_parts.mjs';
import { cone, couple, dashed, gardenBench, INK, lit, stars, torch, turnInto, upright } from './s5c_parts.mjs';

// ── 5.104 · right past them ──
const GROUND = 850;
const BENCH = 2050;
const PASS = [['gemini', 0], ['astra', -330], ['claude', -660]];
const BEAMS = ['#bcd4ff', '#fff6dc', '#ffcf9c'];
const frontAt = (t, s) => mix(420, 3560, lin(s.a - 0.7, s.w('retired') + 0.35, t));
export const passShot = filmed(track((s) => [[s.a - 0.7, 760, 560, 1.12], [s.w('three very') + 0.1, 1050, 560, 1.05, (u) => u], [s.w('walked') + 0.1, 1780, 560, 1.0], [s.w('past') + 0.2, 2030, 560, 1.02, (u) => u], [s.w('retired') + 0.2, 2060, 540, 1.18], [s.b + 0.7, 2060, 530, 1.28, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(lit('walk past', 4200, 1700, [[900, 640, 460, 2, 0.3], [BENCH, 600, 470, 1.5, 0.52]], { stops: [[0, INK], [0.35, '#101b4c'], [0.7, '#3f3f74'], [1, '#c8925e']], seed: 1041, left: -400, den: 0.5 }), -400, -300, 4200, 1700);
  stars(ctx, t, { x: -300, y: -150, w: 3900, h: 640, count: 110, seed: 1042 });
  for (const [x, y, w, kind, seed] of [[500, 300, 240, 'town', 6], [1500, 230, 200, 'houses', 3], [2650, 290, 260, 'doctor', 8]]) clod(ctx, x, y + 8 * Math.sin(t + seed), w, { kind, seed, haze: 0.6, den: 1 });
  floorEdge(ctx, -400, GROUND, 4200, { thick: 62, foot: 600, den: 1, light: [BENCH, 700], pillars: Array.from({ length: 8 }, (_, i) => ({ x: -100 + i * 560, kind: ['glass', 'gold', 'checks'][i % 3], w: 96 })) });
  const front = frontAt(t, s);
  // the two follow every light with their heads
  const nearest = PASS.map(([, back]) => front + back + 330).reduce((best, x) => (Math.abs(x - BENCH) < Math.abs(best - BENCH) ? x : best));
  const eyes = 0.8 * Math.tanh((nearest - BENCH) / 260);
  const droop = settle(s.w('retired') + 0.2, s.w('retired people') + 0.3, t);
  gardenBench(ctx, BENCH, GROUND + 6, 600, { den: 1.5, sitters: (c) => couple(c, BENCH, GROUND + 20, 600, { t, l: 0.8, r: 0.6, her: { turn: eyes, nod: -0.05 - 0.3 * droop }, him: { turn: eyes, nod: -0.05 - 0.3 * droop } }) });
  if (passShot.gone) return;
  const three = PASS.map(([who, back], i) => ({ who, i, x: front + back, h: 690 + 14 * (i % 2) }));
  for (const { i, x, h } of three) {
    const spot = [x + 470 + 40 * Math.sin(t * 2.3 + i * 2), GROUND + 26];
    const beam = settle(s.a + 0.62 + 0.12 * i, s.a + 0.95 + 0.12 * i, t);
    cone(ctx, [x + 0.17 * h, GROUND + 34 - 0.52 * h], spot, 120, { a: 0.6 * beam, flat: 0.4, colour: BEAMS[i] });
    halo(ctx, spot[0], spot[1], 210, BEAMS[i], 0.75 * beam, { flat: 0.2 });
  }
  for (const { who, i, x, h } of three) {
    form(ctx, (c) => c.ellipse(x, GROUND + 34, 110, 13, 0, 0, 7), rgba(INK, 0.45));
    walker(ctx, x, GROUND + 34, h, i, who, t, x);
  }
}, (t, s) => [960, 540, 1400, mix(0.42, 0.7, settle(s.w('retired'), s.b, t)), INK]);

const walker = (ctx, x, y, h, i, who, t, gone, how = {}) => aiFigure(ctx, x, y, h, { who: figureOf(who), t: t + i, arms: 'hold', raise: 0.06, ph: gone / (STRIDE * 690) + i * 0.3, amp: 0.95, turn: 0.85, nod: -0.2, lean: 12, thing: torch, glow: 0.7, ...how });
/** Fades a figure as a whole, not its parts one through the other */
export const asOne = (ctx, draw) => {
  if (ctx.globalAlpha >= 0.999) return draw(ctx);
  const [picture, c] = canvas(ctx.canvas.width, ctx.canvas.height);
  c.setTransform(ctx.getTransform());
  draw(c);
  ctx.save(); ctx.resetTransform(); ctx.drawImage(picture, 0, 0); ctx.restore();
};
/** The three walk out of the vote with their lights on */
export const walkOff = (voters, shot) => (next, s) => turnInto({
  from: (t, own) => voters(t, own).map(([x, y, h]) => upright(x, y, 0.3 * h, h)), hide: [shot, passShot], lead: 0.5, dur: 1.15,
  to: (t, own) => PASS.toReversed().map(([, back], n) => { const x = frontAt(t, own) + back; const h = 690 + 14 * (n % 2); return passShot.on(upright(x, GROUND + 34, 0.3 * h, h))(t, own); }),
  paint: (ctx, outline, n, share, t) => { const [[x0, y0], [x1], [, y1]] = outline; const i = 2 - n; asOne(ctx, (c) => walker(c, (x0 + x1) / 2, y1, y1 - y0, i, PASS[i][0], t, frontAt(t, next.s) + PASS[i][1], { t: t + mix(n, i, share), amp: 0.95 * share, turn: mix([0.5, 0.35, -0.55][n], 0.85, share), nod: mix(n ? 0 : 0.3, -0.2, share), tilt: 0.06 * Math.sin(t * 2 + n * 2) * (1 - share), glow: mix(0.6, 0.7, share), lean: 12 * share, hold: 0.15, arms: share < 0.1 ? 'carry' : 'hold', raise: mix(-0.36, 0.06, settle(0.1, 0.5, share)), thing: (q, now) => { const out = settle(0.12, 0.4, share); if (out > 0) { q.scale(out, out); torch(q, now); } } })); },
})(next, s);

// ── 5.105 to 5.107 · along the edge ──
const walkX = (t, s) => mix(-6.4, 5.2, lin(s.a - 0.7, s.w('subscribe') + 0.35, t));
const LAST = 7.1;
const SIGN = { x: LAST + 0.1, y: -1.35, w: 3.3, d: 0.98 };
const TICK = { x: LAST + 0.1, y: -0.1 };
const edgeCam = (t, s) => {
  const x = walkX(t, s);
  const miss = settle(s.r('5.106') - 0.35, s.r('5.106') + 0.4, t) * (1 - settle(s.r('5.107') - 0.25, s.r('5.107') + 0.45, t));
  const last = settle(s.r('5.107') - 0.25, s.w('subscribe') + 0.15, t);
  const on = lin(s.a - 0.7, s.b + 0.7, t);
  return above({ tilt: mix(mix(0.62, 0.72, on), 0.98, last), rot: mix(mix(0.16, 0.04, on), -0.02, last), k: mix(mix(mix(226, 206, on), 186, miss), 330, last), at: [mix(x + 0.9 - 2.4 * miss, LAST - 0.12, last), mix(-0.4, -0.75, last)], px: [960, mix(590, 540, last)] });
};
const plankArt = () => art('129g edge planks', 2600, 1040, (c) => { // 26 × 10.4 m, one unit = 1 cm
  const v = chances(1051, 200);
  for (let i = 0; i < 42; i++) { let y = -200 * v[i]; for (let n = 0; y < 1040; n++) { const long = 300; form(c, rect(i * 62, y, 62, long), ['#c98f34', '#d79f3c', '#b9802e', '#e2b04c'][Math.floor(4 * v[(i * 7 + n * 13) % 200])]); form(c, rect(i * 62, y + long - 3, 62, 3), rgba('#4a2636', 0.6)); y += long; } form(c, rect(i * 62, 0, 3, 1040), rgba('#4a2636', 0.6)); }
}, 1.5);
const MISSED = [-1.0, 1.5]; // where nobody looked
const FOUND = [ // who stood in the dark until the light came
  { x: -3.5, y: -0.6, h: 1.7, look: dress(['#4f7f7c', '#ffe6bc', '#22404a'], 'deep', { hair: '#1b1230' }), hair: 'bun' },
  { x: 0.2, y: -1.15, h: 1.18, look: dress(['#b06a4a', '#ffe2b0', '#58303a'], 'tan', { hair: '#3a2230' }), hair: 'curl' },
  { x: 0.76, y: -1.05, h: 1.68, look: dress(['#94809c', '#ffe6d0', '#4a3c58'], 'tan', { hair: '#241a3a' }), hair: 'bob' },
  { x: 3.7, y: -0.55, h: 1.78, look: dress(['#6f6a4c', '#ffe2a8', '#35302c'], 'light', { hair: '#cfc8da' }), hair: 'short' },
];
/** They stand up out of the dark as the light reaches them, and wave */
const foundOnes = (ctx, S, t, x) => FOUND.forEach(({ x: at, y, h, look, hair }, i) => {
  const lit = settle(at - 2.5, at - 1.5, x);
  if (lit <= 0) return;
  const [px, py] = S.p(at, y, 0);
  const tall = h * S.k;
  const wave = settle(at - 1.7, at - 1, x) * (1 - settle(at + 0.6, at + 1.4, x));
  form(ctx, (c) => c.ellipse(px, py + 2, 0.17 * tall, 0.045 * tall, 0, 0, 7), rgba(INK, 0.4 * lit));
  ctx.save(); ctx.globalAlpha *= lit;
  asOne(ctx, (c) => personF(c, px, py, tall, { t: t + i, look, hair, arms: wave > 0.02 ? 'reach' : 'down', raise: wave * (0.75 + 0.16 * Math.sin(t * 9 + i)), turn: 0.7 * Math.tanh(x - at), nod: 0.06, l: 0.5, r: 0.8, shade: 0.7 }));
  ctx.restore();
});
export const edgeShot = (ctx, t, s) => {
  const S = edgeCam(t, s);
  ctx.drawImage(lit('below the edge', W, 1200, [[960, 1000, 420, 2.2, 0.32]], { stops: [[0, INK], [0.5, '#122055'], [1, '#5a6cb0']], seed: 1052 }), 0, 0, W, 1200);
  stars(ctx, t, { x: -(S.p(0, 0)[0] * -0.2) % 300 - 200, y: 500, w: W + 600, h: 620, count: 80, seed: 1053 });
  for (const [x, y, kind, seed] of [[-4.5, 4.6, 'houses', 3], [1.2, 4.2, 'shop', 5], [6.4, 5.4, 'town', 6]]) { const [px, py] = S.p(x, y, -2); clod(ctx, px, py, 1.5 * S.k, { kind, seed, haze: 0.35, den: 1 }); }
  form(ctx, [S.p(-13, 0.95, 0), S.p(13, 0.95, 0), S.p(13, 0.95, -0.24), S.p(-13, 0.95, -0.24)], '#8a5422', sh(0, S.p(0, 0.95, 0)[1] - 6, 0, S.p(0, 0.95, -0.24)[1], '#e9b060', 0.6));
  S.floor(ctx, 0, (c) => { c.save(); c.translate(-13, -9.45); c.scale(0.01, 0.01); c.drawImage(plankArt(), 0, 0, 2600, 1040); c.restore(); });
  const x = walkX(t, s);
  const calling = settle(s.r('5.107') - 0.25, s.w('subscribe') - 0.05, t);
  const sweep = [x + 1.75 + 0.35 * Math.sin((t - s.a) * 2.4), 0.1 + 0.55 * Math.sin((t - s.a) * 2.4 + 1.2)];
  const [lx, ly] = S.p(mix(sweep[0], SIGN.x, calling), mix(sweep[1], -0.95, calling), 0);
  foundOnes(ctx, S, t, x);
  const before = nightAt(S, lx, ly, calling);
  signBoard(ctx, S, t, s);
  before(ctx);
  // two who are missing here: nobody but the dashed line knows
  const shown = settle(s.r('5.106') - 0.1, s.w('miss people') + 0.1, t);
  for (const [i, mx] of MISSED.entries()) {
    const [px, py] = S.p(mx, -0.75 - 0.5 * i, 0);
    const h = 1.7 * S.k;
    const a = shown * (1 - calling);
    if (a <= 0) continue;
    halo(ctx, px, py - 0.4 * h, 0.8 * h, '#9fb6ff', 0.55 * a);
    dashed(ctx, (c) => c.ellipse(px, py - 0.875 * h, 0.075 * h, 0.09 * h, 0, 0, 7), { a, t, width: 7, color: '#fff3dc', dash: [18, 15] });
    dashed(ctx, (c) => { c.moveTo(px - 0.06 * h, py - 0.76 * h); c.bezierCurveTo(px - 0.17 * h, py - 0.74 * h, px - 0.17 * h, py - 0.5 * h, px - 0.17 * h, py - 0.27 * h); c.lineTo(px - 0.09 * h, py - 0.26 * h); c.lineTo(px - 0.08 * h, py); c.lineTo(px + 0.08 * h, py); c.lineTo(px + 0.09 * h, py - 0.26 * h); c.lineTo(px + 0.17 * h, py - 0.27 * h); c.bezierCurveTo(px + 0.17 * h, py - 0.5 * h, px + 0.17 * h, py - 0.74 * h, px + 0.06 * h, py - 0.76 * h); }, { a, t, width: 7, color: '#fff3dc', dash: [18, 15] });
    form(ctx, (c) => c.ellipse(px, py + 4, 0.16 * h, 0.04 * h, 0, 0, 7), rgba(INK, 0.4 * a));
  }
  // you
  const h = 1.8 * S.k;
  const [px, py] = S.p(x - 0.3 * calling, 0.35 + 0.1 * calling, 0);
  const going = 1 - lin(s.w('subscribe') + 0.1, s.w('subscribe') + 0.35, t);
  form(ctx, (c) => c.ellipse(px, py, 0.17 * h, 0.05 * h, 0, 0, 7), rgba(INK, 0.45));
  const [hx, hy] = [px + 0.205 * h, py - 0.678 * h]; // the torch lies in the hand of the 'pull' pose
  if (calling < 1) cone(ctx, [hx + 0.055 * h, hy + 0.01 * h], [lx, ly], 0.62 * S.k, { a: 0.6, flat: 0.6 });
  halo(ctx, lx, ly, mix(1.1, 1.7, calling) * S.k, P.g0, 0.5, { flat: 0.6 });
  personS(ctx, px, py, h, { t, look: WHO.you.look, ph: x / (STRIDE * 1.8), amp: 0.95 * going, arms: 'pull', nod: -0.3 + 0.2 * calling, turn: mix(0.9, 0.55, settle(s.w('and tell'), s.w('me who'), t)) - 1.3 * settle(s.r('5.106') - 0.1, s.w('miss people'), t) * (1 - calling), l: 0.5, r: 0.9, shade: 0.6 });
  placed(ctx, hx, hy, h / 1000, 1.75, torch);
};
const nightAt = (S, lx, ly, calling) => (ctx) => { nightfall(ctx, mix(lx - 0.7 * S.k, 960, calling), mix(ly - 0.35 * S.k, 540, calling), mix(1050, 1500, calling), mix(0.8, 0.5, calling), INK); };
function signBoard(ctx, S, t, s) {
  const said = [s.w('subscribe') - 0.1, s.w('me who') - 0.1];
  const [l, u] = [SIGN.x - SIGN.w / 2, SIGN.y - SIGN.d / 2];
  S.floor(ctx, 0.003, (c) => {
    const box = (x0, y0, w, d, tone) => { form(c, rect(x0 + 0.03, y0 + 0.05, w, d), rgba(INK, 0.4)); form(c, rect(x0, y0, w, d), tone, sh(x0 - 0.1, y0 - 0.1, x0 + w * 0.6, y0 + d, '#fff0b8', 0.7)); };
    box(l, u, SIGN.w, SIGN.d, '#e9b84c');
    for (const dy of [0.3, 0.66]) form(c, rect(l, u + dy, SIGN.w, 0.012), rgba('#7a4a22', 0.35));
    const up = settle(said[0], said[0] + 0.3, t);
    if (up > 0) lettered(c, SIGN.x, SIGN.y + 0.24, (q) => type(q, 'SUBSCRIBE', 0, 0, { size: 74, align: 'center', color: '#4a2412', a: up }));
    const who = settle(said[1], said[1] + 0.3, t);
    if (who > 0) lettered(c, TICK.x, TICK.y + 0.17, (q) => { q.globalAlpha *= who; Object.assign(q, { strokeStyle: '#4a2412', lineWidth: 3.4 }); q.strokeRect(-158, -34, 38, 38); type(q, 'WHO’S MISSING?', -104, 0, { size: 45, color: '#4a2412' }); });
  });
}
/** The board SUBSCRIBE on the screen */
const lastBoard = (t, s) => { const S = edgeCam(t, s); const [l, u] = [SIGN.x - SIGN.w / 2, SIGN.y - SIGN.d / 2]; return [[S.p(l, u), S.p(l + SIGN.w, u), S.p(l + SIGN.w, u + SIGN.d), S.p(l, u + SIGN.d)]]; };

// ── 5.108 to 5.110 · under the board ──
const HOME = { x: 960, y: 500, w: 1180, h: 448 };
const STAGES = [['SKETCH', 560], ['SHAPE', 960], ['LIGHT', 1360]];
const GRAIN = [120, 226, 330].map((y) => Array.from({ length: 25 }, (_, i) => { const u = i / 24; const v = 1 - u; return [20 * v ** 3 + 1200 * v * v * u + 2400 * v * u * u + 1160 * u ** 3, y * (v ** 3 + u ** 3) + 3 * v * v * u * (y - 24) + 3 * v * u * u * (y + 26) - 6 * u ** 3]; }));
const OUTLINE = [[6, 10], [1174, 4], [1170, 440], [10, 444], [6, 10]];
const KNOT = Array.from({ length: 21 }, (_, i) => [820 + 78 * Math.cos((i / 20) * 2 * Math.PI), 224 + 34 * Math.sin((i / 20) * 2 * Math.PI)]);
const LINES = [OUTLINE, ...GRAIN, KNOT]; // what the pencil draws, one after the other
const LENGTHS = LINES.map((line) => line.slice(1).reduce((sum, p, i) => sum + Math.hypot(p[0] - line[i][0], p[1] - line[i][1]), 0));
/** Draws the first share of all lines and returns where the pencil is now */
const drawLines = (ctx, share) => {
  let left = share * LENGTHS.reduce((x, y) => x + y);
  let tip = OUTLINE[0];
  ctx.beginPath();
  for (const line of LINES) {
    if (left <= 0) break;
    ctx.moveTo(...line[0]);
    for (let i = 1; i < line.length && left > 0; i++) {
      const long = Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]);
      const part = Math.min(1, left / long);
      tip = [mix(line[i - 1][0], line[i][0], part), mix(line[i - 1][1], line[i][1], part)];
      ctx.lineTo(...tip);
      left -= long;
    }
  }
  ctx.stroke();
  return tip;
};
const boardArt = (lamp) => art(`129g workshop ${lamp ? 'lit' : 'flat'}`, HOME.w, HOME.h, (c) => {
  form(c, OUTLINE, '#c98f34', ...(lamp ? [sh(-80, -80, 620, 330, P.g0, 0.95), sh(1260, 520, 760, 230, '#6b3a22', 0.85)] : []));
  Object.assign(c, { strokeStyle: rgba('#7a4a22', 0.55), lineWidth: 5 });
  for (const line of GRAIN) { c.beginPath(); line.forEach((p) => c.lineTo(...p)); c.stroke(); }
  form(c, KNOT, lamp ? '#a8702c' : '#b47c2c', ...(lamp ? [orb(800, 212, 80, '#7a4622', 0.8)] : []));
}, 1.5);
const BANDS = 3; // strokes of the brush, one below the other
const bandEnd = (share, n) => { const u = s2(lin(n / BANDS, (n + 1) / BANDS, share)); return n % 2 ? 1 - u : u; };
/** Draws the part of the board that has its colour */
const painted = (ctx, share, draw) => {
  for (let n = 0; n < BANDS; n++) {
    if (share <= n / BANDS) break;
    const [y0, y1] = [(n * HOME.h) / BANDS - (n ? 14 : 4), ((n + 1) * HOME.h) / BANDS + 4];
    const back = n % 2;
    const x = mix(back ? -30 : 0, HOME.w + (back ? 0 : 30), bandEnd(share, n)); // it runs out past the edge
    ctx.save(); ctx.beginPath();
    ctx.moveTo(back ? HOME.w : 0, y0);
    for (let i = 0; i <= 14; i++) ctx.lineTo(x + (back ? 1 : -1) * 26 * (0.5 + 0.5 * Math.sin(i * 2.6 + n)), mix(y0, y1, i / 14)); // the hairs of the brush
    ctx.lineTo(back ? HOME.w : 0, y1);
    ctx.closePath(); ctx.clip(); draw(ctx); ctx.restore();
  }
};
const pencil = (c) => { form(c, rect(0, -11, 210, 20), '#2b46a8', sh(0, -13, 0, 4, '#b9c8ff', 0.8)); form(c, [[210, -11], [246, -1], [210, 9]], '#e9cfa4'); form(c, [[234, -4], [246, -1], [234, 3]], INK); };
const brush = (c) => { form(c, rect(0, -8, 190, 15), '#a8713f', sh(0, -10, 0, 4, '#ffd9a0', 0.8)); form(c, rect(-34, -14, 40, 27), TONE.steel[0], sh(0, -16, 0, 6, '#ffffff', 0.8)); form(c, [[-34, -14], [-34, 13], [-84, 8], [-104, 0], [-84, -8]], '#d79f3c', sh(0, -14, 0, 8, P.g0, 0.8)); };
/** A tool on its way between the bench and its work: rest = [x, y, turn], work = [x, y, turn, size] of its tip */
const tool = (ctx, draw, tip, rest, work, up) => {
  const [turn, size] = [mix(rest[2], work[2], up), mix(1, work[3], up)];
  const at = [work[0] - size * tip * Math.cos(turn), work[1] - size * tip * Math.sin(turn)];
  placed(ctx, mix(rest[0], at[0], up), mix(rest[1], at[1], up), size, turn, draw);
};
const lampStand = (ctx, t, on) => {
  halo(ctx, 1652, 742, 240, P.g1, (0.7 + 0.08 * Math.sin(t * 3)) * on);
  Object.assign(ctx, { strokeStyle: '#33489c', lineWidth: 13, lineCap: 'round', lineJoin: 'round' });
  ctx.beginPath(); ctx.moveTo(1800, 822); ctx.lineTo(1834, 716); ctx.lineTo(1716, 664); ctx.stroke();
  form(ctx, (c) => c.ellipse(1800, 826, 62, 14, 0, 0, 7), '#33489c', sh(0, 812, 0, 836, '#a9b8f0', 0.8));
  form(ctx, [[1740, 640], [1706, 700], [1614, 716], [1690, 618]], '#4a63c0', sh(1610, 620, 1720, 690, '#c9d4ff', 0.8));
};
const PIN = { x: 960, y: 330, r: 34 };
const noteCam = (t, s) => { const out = lin(s.a - 0.7, s.a + 0.9, t); const still = s2(lin(s.w('made'), s.r('5.109') + 0.6, t)); return { z: mix(1.16, 1, s2(out)) + 0.03 * lin(s.a, s.w('made'), t) * (1 - still) + 0.16 * lin(s.r('5.109') + 0.3, s.b + 0.7, t), x: PIN.x, y: PIN.y }; };
export const workshopShot = (ctx, t, s) => {
  const { z, x: cx, y: cy } = noteCam(t, s);
  ctx.save(); ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy);
  ctx.drawImage(lit('workshop', 2300, 1400, [[960, 520, 560, 1.7, 0.6]], { stops: [[0, '#0a0e2a'], [0.35, '#1a2154'], [0.7, '#574a78'], [1, '#d9a56e']], seed: 1081, left: -190 }), -190, -160, 2300, 1400);
  // the floor above, and the board that has flipped up
  const swing = xo(lin(s.a - 0.2, s.a + 0.9, t));
  form(ctx, rect(-190, -160, 2300, 190), '#c98f34', sh(0, -160, 0, 40, '#7a4a22', 0.8));
  for (let i = 0; i < 38; i++) form(ctx, rect(-190 + i * 62, -160, 3, 190), rgba('#4a2636', 0.6));
  form(ctx, rect(-190, 30, 2300, 16), '#5a3426');
  form(ctx, rect(520, -160, 880, 206), '#0c1236', sh(0, -160, 0, 46, '#5b6bb0', 0.35));
  form(ctx, [[520, 30], [1400, 30], [1400 + 40 * swing, 30 - 190 * swing], [520 - 40 * swing, 30 - 190 * swing]], '#e9b84c', sh(0, -160, 0, 40, '#fff0b8', 0.7));
  ctx.save(); ctx.globalCompositeOperation = 'screen'; form(ctx, [[530, 40], [1390, 40], [1720, 900], [200, 900]], null, sh(0, 30, 0, 920, '#c08a4a', 0.38)); ctx.restore();
  // the workbench: the pencil draws a board, the brush gives it its colour, the lamp its light
  form(ctx, rect(-190, 800, 2300, 60), '#7a4a34', sh(0, 794, 0, 830, '#ffcf98', 0.8));
  form(ctx, rect(-190, 860, 2300, 420), '#241a3a', sh(0, 850, 0, 1100, '#5a3a44', 0.6));
  const starts = [s.a, s.w('like this') - 0.08, s.r('5.109') - 0.35];
  const drawn = lin(starts[0], starts[1] + 0.05, t);
  const colour = lin(starts[1], starts[1] + 0.95, t);
  const light = lin(starts[2] + 0.1, starts[2] + 0.95, t);
  lampStand(ctx, t, settle(starts[2], starts[2] + 0.15, t));
  const left = [HOME.x - HOME.w / 2, HOME.y - HOME.h / 2];
  ctx.save(); ctx.translate(...left);
  form(ctx, rect(14, 18, HOME.w, HOME.h), rgba(INK, 0.35 * colour));
  let tip = OUTLINE[0];
  if (colour < 1) { ctx.save(); ctx.globalAlpha *= 1 - lin(0.75, 1, colour); Object.assign(ctx, { strokeStyle: '#dfe6ff', lineWidth: 6, lineCap: 'round', lineJoin: 'round' }); tip = drawLines(ctx, drawn); ctx.restore(); }
  if (colour > 0 && light < 1) painted(ctx, colour, (c) => c.drawImage(boardArt(false), 0, 0, HOME.w, HOME.h));
  if (light >= 1) ctx.drawImage(boardArt(true), 0, 0, HOME.w, HOME.h);
  else for (let ring = 0; ring < 6; ring++) { // the light of the lamp spreads with a soft edge
    const r = 1750 * s2(light) - 60 * ring;
    if (r <= 0) break;
    ctx.save(); ctx.globalAlpha *= 0.45; ctx.beginPath(); ctx.arc(1652 - left[0], 742 - left[1], r, 0, 7); ctx.clip(); ctx.drawImage(boardArt(true), 0, 0, HOME.w, HOME.h); ctx.restore();
  }
  ctx.restore();
  tool(ctx, pencil, 246, [300, 828, 0.03], [left[0] + tip[0], left[1] + tip[1], 2.25, 1.8], 1 - settle(starts[1] - 0.02, starts[1] + 0.45, t));
  const band = Math.min(BANDS - 1, Math.floor(colour * BANDS));
  tool(ctx, brush, -100, [860, 830, -0.02], [left[0] + HOME.w * bandEnd(colour, band), left[1] + (HOME.h * Math.min(BANDS, colour * BANDS + 0.5)) / BANDS - 10, -0.95, 4.4], settle(starts[1] - 0.4, starts[1] + 0.02, t) * (1 - settle(starts[1] + 0.92, starts[1] + 1.4, t)));
  const named = 1 - settle(s.w('waitlist') - 0.6, s.w('waitlist') - 0.25, t);
  for (const [i, [name, x]] of STAGES.entries()) {
    const now = i < 2 ? 1 - 0.45 * settle(starts[i + 1], starts[i + 1] + 0.25, t) : 1;
    type(ctx, name, x, 778, { size: 60, align: 'center', color: '#fff3dc', a: settle(starts[i] + (i ? 0 : 0.25), starts[i] + (i ? 0.3 : 0.55), t) * now * named });
  }
  // the note, and the pin that will be something else
  const pin = lin(s.w('waitlist') - 0.22, s.w('waitlist') + 0.12, t);
  if (pin > 0 && !workshopShot.gone) placed(ctx, PIN.x, PIN.y - 500 * (1 - pin) ** 2, 1, 0.16 * (1 - pin), (c) => pinNote(c, 0, 0, 400, { t: Math.max(0, t - s.w('waitlist')) }));
  ctx.restore();
  nightfall(ctx, 960, 480, 1450, 0.45, INK);
};
/** The board lifts, and the camera slips under it */
export const underTheBoard = (next, s) => ({
  k: 'fn', lead: 0.45, dur: 1.1,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const [[a, b, c, d]] = lastBoard(t, s);
    const lift = s2(lin(0, 0.7, u));
    const go = q4(lin(0.12, 1, u));
    const middle = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2];
    const size = Math.exp(go * Math.log(9));
    const at = (point) => [mix(middle[0], W / 2, go) + (point[0] - middle[0]) * size, mix(middle[1], H / 2, go) + (point[1] - middle[1]) * size];
    ctx.save(); ctx.translate(mix(middle[0], W / 2, go), mix(middle[1], H / 2, go)); ctx.scale(size, size); ctx.translate(-middle[0], -middle[1]); before(ctx); ctx.restore();
    const hole = [a, b, c, d].map(at);
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.14, u); // its picture takes over from the one that lies there
    ctx.save(); ctx.beginPath(); hole.forEach((point) => ctx.lineTo(...point)); ctx.closePath(); ctx.clip(); after(ctx); ctx.restore();
    // it swings up on its far edge
    const high = (d[1] - a[1]) * size;
    const tip = (point, dir) => [point[0] + dir * 0.12 * high * Math.sin(lift * 2.4), hole[0][1] + high * Math.cos(lift * 2.4) - (lift > 0 ? 0.35 * high * Math.sin(lift * 2.4) : 0)];
    const [l, r] = [tip(hole[3], -1), tip(hole[2], 1)];
    form(ctx, [hole[0], hole[1], r, l], lift < 0.65 ? '#e9b84c' : '#a8702c', sh(0, Math.min(l[1], hole[0][1]) - 10, 0, Math.max(l[1], hole[0][1]) + 10, '#fff0b8', 0.5));
    if (lift < 0.6) skewed(ctx, hole[0], hole[1], l, 100 * SIGN.w, 100 * SIGN.d, (c) => type(c, 'SUBSCRIBE', 50 * SIGN.w, 73, { size: 74, align: 'center', color: '#4a2412' }));
    ctx.restore();
    return undefined;
  },
});

// ── on to 5.111 · the head of the pin is the wrecking ball ──
const BALL = 210;
/** The ball, its middle at x, y */
const ball = (ctx, x, y, r, share) => {
  const rope = s2(lin(0.1, 0.5, share));
  if (rope > 0) { form(ctx, rect(x - 0.06 * r, y - r - 1600 * rope, 0.12 * r, 1600 * rope), '#3a3f66', sh(x - 0.08 * r, 0, x + 0.03 * r, 0, '#aab6e6', 0.8)); form(ctx, rect(x - 0.17 * r, y - r - 0.16 * r * rope, 0.34 * r, 0.24 * r), TONE.brass[2], sh(x - 0.2 * r, 0, x + 0.08 * r, 0, TONE.brass[1], 0.7)); }
  form(ctx, (c) => c.arc(x, y, r, 0, 7), TONE.brass[0], sh(x + 0.9 * r, y + r, x - 0.1 * r, y - 0.1 * r, TONE.brass[2], 0.9), orb(x - 0.32 * r, y - 0.35 * r, 0.78 * r, TONE.brass[1], 1));
};
/** at(t, nextS) → [x, y, r] of the ball in the next picture, if it does not stand where the table of seams says */
export const pinToBall = ({ at = null, hide = [] } = {}) => (next) => ({
  k: 'fn', lead: 0.5, dur: 1.15,
  fn(ctx, u, before, after, t) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const go = q4(lin(0, 0.9, u));
    const [bx, by, br] = at ? at(t, next.s) : [PIN.x, PIN.y, BALL];
    const r = Math.exp(mix(Math.log(PIN.r * 1.05), Math.log(br), go));
    const [x, y] = [mix(PIN.x, bx, go), mix(PIN.y, by, go)];
    const size = r / (PIN.r * 1.05);
    ctx.save(); ctx.translate(x, y); ctx.scale(size, size); ctx.translate(-PIN.x, -PIN.y); before(ctx); ctx.restore();
    const open = q4(lin(0.52, 0.98, u)); // the next picture comes from behind the ball, once that is as large as its own
    if (open > 0) { const R = mix(r * 0.7, 2300, open); ctx.save(); ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.clip(); hide.forEach((shot) => { shot.gone = true; }); after(ctx); hide.forEach((shot) => { shot.gone = false; }); ctx.restore(); if (R < 2200) { ctx.save(); ctx.strokeStyle = rgba(INK, 0.5 * (1 - open)); ctx.lineWidth = 30; ctx.beginPath(); ctx.arc(x, y, R + 12, 0, 7); ctx.stroke(); ctx.restore(); } }
    ctx.save(); ctx.globalAlpha *= 1 - lin(0.86, 1, u); ball(ctx, x, y, r, go); ctx.restore();
    return undefined;
  },
});
