// The sums: every AI rolls out its bill over the floor of the hall (5.60), somebody else goes over every line again (5.61), and then both columns are equally long (5.62, 5.63).
import { art, form, halo, lin, mix, mixHex, orb, P, personS, rgba, s2, sh, stage, type, W, H, widthOf, words, xo } from '../../../../bausatz/index.mjs';
import { aiFigure, chances, crowd, figureOf, lay, machine, placed, TONE, WHO } from './signs.mjs';
import { filmed, rect, settle, track } from './s4_parts.mjs';
import { INK, lit, pencilHand, PRINT, turnInto } from './s5c_parts.mjs';

// ── 5.60, 5.61 · three bills across the hall ──
const LANES = [{ who: 'claude', name: 'CLAUDE', x: -3.05, late: 0 }, { who: 'astra', name: 'ASTRA', x: 0, late: 0.22 }, { who: 'gemini', name: 'GEMINI', x: 3.05, late: 0.1 }];
const LANE = { w: 2.7, z: -5.6, d: 27, rows: 24, head: 3.3 }; // metres
const PX = 150; // px per metre of the paper
const rowZ = (row) => LANE.z + LANE.head + 0.55 + row * 0.95;
const paperArt = (name, seed) => art(`129g lane ${name}`, LANE.w * PX, LANE.d * PX, (c) => {
  const [w, h] = [LANE.w * PX, LANE.d * PX];
  form(c, rect(0, 0, w, h), '#e0d2b2', sh(-30, 0, w * 0.6, 0, '#fff7e0', 0.9), sh(w + 30, 0, w * 0.6, 0, '#9a8794', 0.6));
  const v = chances(seed, 90);
  const y = (z) => h - (z - LANE.z) * PX;
  type(c, name, w / 2, y(LANE.z + 0.2), { size: 62, font: 'sans', weight: 700, sp: 8, align: 'center', color: PRINT });
  form(c, rect(20, y(LANE.z + LANE.head) - 4, w - 40, 7), PRINT);
  type(c, 'IN', 100, y(rowZ(0) - 0.42), { size: 60, align: 'center', color: PRINT });
  type(c, 'OUT', w - 110, y(rowZ(0) - 0.42), { size: 60, align: 'center', color: PRINT });
  for (let row = 0; row < LANE.rows; row++) { // a step for every line
    const base = y(rowZ(row));
    form(c, rect(20, base + 14, w - 40, 4), rgba('#6b70b4', 0.55));
    const [a, b] = [80 + 70 * v[row], 80 + 70 * v[row + 30]];
    form(c, rect(30, base - 44, a, 40), P.g3, sh(0, base - 50, 0, base - 10, P.g0, 0.9));
    form(c, rect(w - 30 - b, base - 44, b, 40), '#6a78b8', sh(0, base - 50, 0, base - 10, '#d6e0ff', 0.85));
    form(c, rect(w / 2 - 2, base - 74, 4, 90), rgba(PRINT, 0.3));
  }
}, 1);
const hallArt = () => lit('hall of the sums', 2200, 1300, [[1100, 330, 520, 2.4, 0.5]], { seed: 601 });
const sumsStage = (t, s) => {
  const far = lin(s.a - 0.1, s.r('5.61') - 0.3, t);
  const down = settle(s.w('dollar out') + 0.1, s.w('pay gone') + 0.1, t);
  return stage({ x: mix(mix(-2.4, 0.5, far), 0.0, down), h: mix(mix(2.7, 4.3, s2(far)), 3.5, down), d: mix(mix(10.4, 12.6, far), 13.7, down) - 0.35 * lin(s.w('every sum'), s.b + 0.6, t), yh: mix(mix(330, 215, s2(far)), 175, down), f: 1700 });
};
const rolledTo = (lane, t, s) => LANE.z + 1.4 + (LANE.d - 1.5) * lin(s.a - 0.5 + lane.late, s.b - 0.5 + lane.late, t) ** 1.12;
/** Two rows of iron posts with lamps, back to the far wall */
const hallPosts = (ctx, S, t) => {
  for (const z of [40, 31, 24, 18]) for (const side of [-1, 1]) {
    const k = S.k(z);
    const [x, foot] = S.pt(side * 7.4, 0, z);
    const top = Math.min(-20, S.Y(9, z));
    form(ctx, rect(x - 0.2 * k, top, 0.4 * k, foot - top), mixHex('#1a2358', '#2c3a80', (40 - z) / 22), sh(x - side * 0.24 * k, 0, x + side * 0.1 * k, 0, '#c99a72', 0.55));
    form(ctx, rect(x - 0.34 * k, foot - 0.3 * k, 0.68 * k, 0.3 * k), '#161d4c');
    const [lx, ly] = [x - side * 1.5 * k, S.Y(4.6, z) + 0.05 * k * Math.sin(t * 1.3 + z)];
    form(ctx, rect(Math.min(x, lx), ly - 0.36 * k, Math.abs(x - lx), 0.09 * k), '#1a2358');
    halo(ctx, lx, ly, 2.2 * k, P.g1, 0.5);
    form(ctx, [[lx - 0.12 * k, ly - 0.36 * k], [lx + 0.12 * k, ly - 0.36 * k], [lx + 0.42 * k, ly], [lx - 0.42 * k, ly]], '#33457f', sh(lx - 0.4 * k, ly - 0.3 * k, lx + 0.2 * k, ly, '#e9b783', 0.7));
    form(ctx, (c) => c.ellipse(lx, ly, 0.36 * k, 0.07 * k, 0, 0, 7), P.g0);
  }
};
export function sumsShot(ctx, t, s) {
  const S = sumsStage(t, s);
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, W, H);
  ctx.drawImage(hallArt(), -140, S.yh - 560, 2200, 1300);
  hallPosts(ctx, S, t);
  // the boards of the hall
  form(ctx, rect(-20, S.yh, W + 40, H - S.yh + 20), '#141c48', sh(0, S.yh - 30, 0, S.yh + 330, '#5b4a6c', 0.65), sh(0, H + 40, 0, H - 380, INK, 0.7));
  ctx.save();
  ctx.strokeStyle = rgba(INK, 0.45);
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let x = -26; x < 27; x += 0.9) { ctx.moveTo(...S.pt(x, 0, 60)); ctx.lineTo(...S.pt(x, 0, 0.35 - S.d)); }
  ctx.stroke();
  ctx.restore();
  for (const [i, lane] of LANES.entries()) {
    const end = rolledTo(lane, t, s);
    const share = (end - LANE.z) / LANE.d;
    form(ctx, [S.pt(lane.x - LANE.w / 2 + 0.16, 0, 0.5 - S.d), S.pt(lane.x + LANE.w / 2 + 0.34, 0, 0.5 - S.d), S.pt(lane.x + LANE.w / 2 + 0.34, 0, end), S.pt(lane.x - LANE.w / 2 + 0.16, 0, end)], rgba(INK, 0.5));
    lay(ctx, S, paperArt(lane.name, 610 + i), { x: lane.x, z: LANE.z, w: LANE.w, d: LANE.d, to: share, step: 1.5 });
    // the sentence of the test at the head of every bill
    for (const [text, up, phrase] of [['HALF OF ALL', 1.98, ['half of', 'of all', 'all pay']], ['PAY GONE', 0.92, ['pay gone', 'gone']]]) {
      const said = settle(s.w(phrase[0]) - 0.15 + 0.06 * i, s.w(phrase.at(-1)) + 0.25 + 0.06 * i, t);
      if (said > 0) lay(ctx, S, headArt(text), { x: lane.x, z: LANE.z + up, w: LANE.w * 0.94, d: 1.1, step: 1.5, from: 1 - said });
    }
  }
  // light runs along the column that is being said
  for (const [phrase, side] of [['dollar in', -1], ['dollar out', 1]]) {
    const at = lin(s.w(phrase) - 0.1, s.w(phrase) + 1.1, t);
    if (at <= 0 || at >= 1) continue;
    for (const lane of LANES) { const z = mix(rowZ(0), Math.min(rolledTo(lane, t, s), 16), at); halo(ctx, ...S.pt(lane.x + side * 0.95, 0, z), 1.5 * S.k(z), side < 0 ? P.g2 : '#9fb6ff', 0.75 * Math.sin(Math.PI * at), { flat: 0.5 }); }
  }
  // the rolls, and who pushes them
  for (const [i, lane] of LANES.entries()) {
    const end = rolledTo(lane, t, s);
    const k = S.k(end);
    const r = mix(0.52, 0.16, (end - LANE.z) / LANE.d);
    const [x, y] = S.pt(lane.x, 0, end);
    const [w, high] = [LANE.w * k, 2 * r * k];
    form(ctx, rect(x - w / 2, y - high, w, high), '#d6c6a4', sh(0, y - high - 4, 0, y - high * 0.35, '#fff7e0', 0.95), sh(0, y + 4, 0, y - high * 0.45, '#6c5a7a', 0.9));
    for (const side of [-1, 1]) form(ctx, (q) => q.ellipse(x + side * w / 2, y - high / 2, high * 0.16, high / 2, 0, 0, 7), '#b7a48f', orb(x + side * w / 2, y - high / 2, high * 0.5, '#fff1d2', 0.6));
    const z = end - 0.75;
    const tall = 2.05 * S.k(z);
    const [fx, fy] = S.pt(lane.x, 0, z);
    form(ctx, (q) => q.ellipse(fx + 0.1 * tall, fy, 0.2 * tall, 0.045 * tall, 0, 0, 7), rgba(INK, 0.4));
    const steps = (end - LANE.z) / 1.05;
    aiFigure(ctx, fx, fy, tall, { who: figureOf(lane.who), t: t + i, back: 1, ph: steps, amp: 0.9, arms: 'down', turn: 0.25 * Math.sin(t * 1.3 + i * 2), nod: -0.2, tilt: 0.05 * Math.sin(steps * 6.28), glow: 0.7 });
  }
  // somebody else, with another pencil
  const come = settle(s.r('5.61') - 0.35, s.r('5.61') + 0.35, t);
  const run = lin(s.w('every sum') - 0.1, s.b + 0.7, t) * 7.4;
  const lane = LANES[1];
  for (let row = 0; row < 8; row++) {
    const share = lin(0.3, 0.72, run - row);
    if (share <= 0) continue;
    const [x, y] = S.pt(lane.x + 0.12, 0, rowZ(row) + 0.04);
    const size = 0.52 * S.k(rowZ(row));
    ctx.save();
    Object.assign(ctx, { strokeStyle: '#1f7a68', lineWidth: 0.075 * S.k(rowZ(row)), lineCap: 'round', lineJoin: 'round' });
    ctx.beginPath();
    ctx.moveTo(x, y - size * 0.24);
    ctx.lineTo(x + size * 0.3 * Math.min(1, share * 3), y - size * (0.24 - 0.22 * Math.min(1, share * 3)));
    if (share > 0.33) ctx.lineTo(x + size * mix(0.3, 0.92, (share - 0.33) * 1.5), y - size * mix(0.02, 0.6, (share - 0.33) * 1.5));
    ctx.stroke();
    ctx.restore();
  }
  if (come > 0) {
    const row = Math.min(7, Math.floor(run));
    const part = Math.min(1, run - row);
    const z = rowZ(row) + 0.04 + 0.95 * settle(0.75, 1, part);
    const [x, y] = S.pt(lane.x + 0.12, 0, z);
    const mark = 0.52 * S.k(z);
    const draw = lin(0.3, 0.72, part) * (1 - settle(0.75, 1, part));
    const lift = Math.max(1 - come, part < 0.3 || part > 0.72 ? 1 : 0.1);
    pencilHand(ctx, x + mark * 0.92 * draw + 900 * (1 - come), y - mark * (0.24 - 0.22 * Math.min(1, draw * 3) + 0.6 * lin(0.33, 1, draw)) + 620 * (1 - come), 500, { look: crowd(8).look, lift: 0.6 * lift, l: 0.85, r: 0.2 });
  }
}
const headArt = (text) => art(`129g lane head ${text}`, 420, 170, (c) => { const size = Math.min(150, (404 / widthOf(c, text, { size: 100 })) * 100); type(c, text, 210, 126, { size, align: 'center', color: '#a8501f' }); }, 1.5);
/** The three sheets on the screen */
const laneQuads = (t, s) => { const S = sumsStage(t, s); return LANES.map(({ x }) => { const [z0, z1] = [LANE.z, LANE.z + LANE.d]; return [S.pt(x - LANE.w / 2, 0, z1), S.pt(x + LANE.w / 2, 0, z1), S.pt(x + LANE.w / 2, 0, z0), S.pt(x - LANE.w / 2, 0, z0)].map(([px, py]) => [px, Math.min(H + 60, py)]); }); };

// ── 5.62, 5.63 · it is enough ──
const BELT = { y: 300, thick: 44, end: 1230 };
const OUT = { x: 700, w: 300 };
const IN = { x: 1150, w: 300 };
const FOOT = 1010;
const FULL = 470; // where the stack of envelopes ends
const plantArt = () => lit('plant', 2700, 1500, [[1650, 520, 620, 1.2, 0.72], [700, 460, 420, 1.8, 0.34]], { seed: 602 });
const levelAt = (t, s) => mix(FOOT - 60, FULL, s2(lin(s.w('owners pay') - 0.1, s.w('enough') + 0.05, t)) ** 0.9);
export const enoughShot = filmed(track((s) => [[s.a - 0.7, 720, 480, 0.86], [s.a + 0.5, 700, 470, 0.92, (u) => u], [s.w('owners pay') + 0.1, 1080, 500, 0.98], [s.w('enough') + 0.1, 960, 505, 1.05], [s.b + 0.7, 945, 490, 1.09, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(plantArt(), -400, -240, 2700, 1500);
  for (let i = 0; i < 9; i++) form(ctx, rect(-300 + i * 330, -300, 34, 1700), rgba(INK, 0.35)); // the posts of the hall
  form(ctx, rect(-400, FOOT, 2700, 400), '#10173f', sh(1200, FOOT - 20, 1200, FOOT + 160, '#8a6256', 0.7));
  // the belt: the machines finish one parcel after the other
  const run = t * 170;
  for (let i = 0; i < 9; i++) {
    const x = ((i * 210 + run) % 1890) - 520;
    if (x > BELT.end - 40) continue;
    const drop = 1 - Math.min(1, Math.abs(((x + 520) % 330) - 165) / 165);
    form(ctx, rect(x, BELT.y - 96, 128, 96), '#8f5a40', sh(x - 6, BELT.y - 110, x + 80, BELT.y - 30, '#f0b987', 0.85), sh(x + 140, BELT.y + 10, x + 60, BELT.y - 40, '#3a2038', 0.6));
    form(ctx, rect(x + 52, BELT.y - 96, 22, 96), rgba('#ffdf9c', 0.35 + 0.3 * drop));
  }
  form(ctx, rect(-520, BELT.y, BELT.end + 520, BELT.thick), '#28376e', sh(0, BELT.y - 4, 0, BELT.y + 26, '#8ba3e0', 0.8), sh(0, BELT.y + 60, 0, BELT.y + 24, INK, 0.8));
  for (let i = 0; i < 22; i++) { const x = -500 + i * 80; form(ctx, (q) => q.arc(x, BELT.y + 22, 13, 0, 7), '#0e1536'); const a = run / 13; form(ctx, [[x, BELT.y + 22], [x + 11 * Math.cos(a), BELT.y + 22 + 11 * Math.sin(a)], [x + 11 * Math.cos(a + 0.7), BELT.y + 22 + 11 * Math.sin(a + 0.7)]], '#7f97d8'); }
  for (let i = 0; i < 4; i++) { // each presses down once per parcel
    const x = -230 + i * 330;
    const beat = Math.abs(Math.sin(t * 2.6 + i * 1.1)) ** 3;
    form(ctx, rect(x - 13, -300, 26, 330 + 60 * beat), '#33457f', sh(x - 16, 0, x + 4, 0, '#8ba3e0', 0.7));
    machine(ctx, x, 80 + 60 * beat, 76, { t: t + i, glow: 0.8, den: 1 });
  }
  // what goes out: a stack of envelopes
  for (let i = 0; i < 9; i++) { const y = FOOT - 30 - i * ((FOOT - FULL) / 9); const v = Math.sin(i * 2.4); form(ctx, rect(OUT.x - OUT.w / 2 + 6 * v, y - 30, OUT.w, 58), TONE.paper[0], sh(OUT.x - 160, 0, OUT.x + 30, 0, TONE.paper[1], 0.9), sh(OUT.x + 170, 0, OUT.x + 40, 0, TONE.paper[2], 0.7), sh(0, y + 34, 0, y + 6, '#7a6072', 0.6)); form(ctx, rect(OUT.x - 24 + 6 * v, y - 30, 48, 58), P.g3, sh(0, y - 34, 0, y + 10, P.g1, 0.8)); }
  // what comes in: gold rising in a glass
  const level = levelAt(t, s);
  const [gl, gr] = [IN.x - IN.w / 2, IN.x + IN.w / 2];
  const wave = (x) => 5 * Math.sin(x * 0.04 + t * 5) * (1 - 0.7 * settle(s.w('enough'), s.w('enough') + 0.5, t));
  form(ctx, rect(gl, 400, IN.w, FOOT - 400), rgba('#7fb8d8', 0.16));
  form(ctx, (q) => { q.moveTo(gl, FOOT); for (let x = gl; x <= gr; x += 20) q.lineTo(x, level + wave(x)); q.lineTo(gr, FOOT); q.closePath(); }, P.g3, sh(0, level - 10, 0, level + 130, P.g0, 0.95), sh(gr + 20, 0, IN.x + 20, 0, P.g4, 0.6));
  halo(ctx, IN.x, level, 330, P.amber, 0.5);
  // the owners tip it in
  const pay = lin(s.w('owners pay') - 0.25, s.w('owners pay') + 0.1, t) * (1 - lin(s.w('enough') + 0.02, s.w('enough') + 0.3, t));
  if (pay > 0) { const wide = 62 * pay; const x = IN.x + 40; form(ctx, (q) => { q.moveTo(1290, 210); q.bezierCurveTo(1240, 190, x + wide / 2, 240, x + wide / 2, 420); q.lineTo(x + wide / 2 + 3 * Math.sin(t * 11), level + 14); q.lineTo(x - wide / 2 + 3 * Math.sin(t * 9), level + 14); q.lineTo(x - wide / 2, 420); q.bezierCurveTo(x - wide / 2, 230, 1240, 150, 1290, 170); q.closePath(); }, P.g2, sh(x - 40, 0, x + 40, 0, P.g0, 0.9)); for (let i = 0; i < 12; i++) form(ctx, (q) => q.arc(x + 70 * Math.sin(i * 2.3 + t), level - 26 * Math.abs(Math.sin(t * 7 + i * 1.7)) * pay, 5, 0, 7), P.g1); }
  form(ctx, rect(gl + 16, 404, 26, FOOT - 410), rgba('#ffffff', 0.28));
  for (const [x, dir] of [[gl, 1], [gr, -1]]) form(ctx, rect(x - (dir > 0 ? 10 : 0), 392, 10, FOOT - 392), '#bfe4ee', sh(x - 12, 0, x + 8, 0, '#ffffff', 0.8));
  form(ctx, rect(1330, BELT.y, 900, 60), '#33305f', sh(0, BELT.y - 4, 0, BELT.y + 30, '#e8b27c', 0.8), sh(0, BELT.y + 66, 0, BELT.y + 30, INK, 0.8));
  for (const [i, x] of [1400, 1590, 1760, 1930].entries()) {
    const step = settle(s.w('and their') - 0.4 + 0.08 * i, s.w('owners pay') + 0.1 + 0.06 * i, t);
    const at = x + 300 * (1 - step);
    const who = i === 0 ? WHO.you : crowd(i * 4 + 1);
    personS(ctx, at, BELT.y + 3, [262, 250, 270, 244][i], { t: t + i, look: who.look, hair: who.hair, flip: true, ph: (300 * step) / 200, amp: step < 1 ? 0.9 : 0, arms: 'carry', load: bagOf(i === 0 ? 0.95 * settle(s.w('owners pay') - 0.35, s.w('owners pay') + 0.05, t) : 0), loadH: 150, l: 0.4, r: 1, shade: 0.6 });
  }
  for (const [x, wide, when] of [[OUT.x, 268, s.a - 0.3], [IN.x, 268, s.w('pay in') - 0.2]]) { // what they are called, on a slip of paper
    const on = xo(lin(when, when + 0.35, t));
    if (on > 0) { form(ctx, rect(x - (wide / 2) * on + 6, 748, wide * on, 84), rgba(INK, 0.35)); form(ctx, rect(x - (wide / 2) * on, 738, wide * on, 84), TONE.paper[0], sh(x - wide / 2, 730, x + 60, 800, TONE.paper[1], 0.9)); }
  }
  const label = (text, x, y, color, list) => words(ctx, t, text.map((w, i) => ({ w, t: list[i] })), x, y, { size: 58, align: 'center', color });
  label(['GOES', 'OUT'], OUT.x, 800, PRINT, [s.a - 0.2, s.a - 0.1]);
  label(['COMES', 'IN'], IN.x, 800, PRINT, [s.w('pay in') - 0.1, s.w('in') + 0.02]);
  // both end at the same line
  const even = xo(lin(s.w('enough') - 0.04, s.w('enough') + 0.5, t));
  if (even > 0) { const [l, r] = [mix(925, 470, even), mix(925, 1380, even)]; halo(ctx, 925, FULL, 700 * even, P.g1, 0.45 * even, { flat: 0.25 }); form(ctx, rect(l, FULL - 5, r - l, 10), P.g0); for (const [x, dir] of [[l, -1], [r, 1]]) form(ctx, [[x, FULL - 5], [x + dir * 34, FULL - 24], [x + dir * 34, FULL + 24], [x, FULL + 5]], P.g0); }
}, (t, s) => [960, 480, 1400, 0.36]);
const bagOf = (tip) => (c, x, y, w, h) => placed(c, x, y + h * 0.5, 1, -1.5 * tip, (q) => { form(q, (p) => { p.moveTo(-72, -40); p.bezierCurveTo(-110, 40, -96, 96, 0, 98); p.bezierCurveTo(96, 96, 110, 40, 72, -40); p.closePath(); }, '#8a6a4c', sh(-110, -60, 20, 40, '#f4cf98', 0.8), sh(120, 110, 30, 30, '#3a2438', 0.7)); form(q, (p) => p.ellipse(0, -44, 70, 22, 0, 0, 7), P.g2, orb(-10, -50, 50, P.g0, 0.9)); });
const columnBoxes = (t, s) => [rect(OUT.x - OUT.w / 2, FULL, OUT.w, FOOT - FULL), rect(IN.x - IN.w / 2, 392, IN.w, FOOT - 392), rect(-520, BELT.y, BELT.end + 520, BELT.thick)].map((outline) => enoughShot.on(outline)(t, s));
/** The lines of a sheet, gold on the left and blue on the right, on its way between two outlines of four corners */
const entries = (ctx, [a, b, c, d], alpha) => {
  const spot = (u, v) => [0, 1].map((axis) => mix(mix(a[axis], b[axis], u), mix(d[axis], c[axis], u), v));
  ctx.save();
  ctx.globalAlpha *= alpha;
  for (let i = 0; i < 9; i++) for (const [from, to, colour] of [[0.1, 0.45, P.g3], [0.56, 0.9, '#5a72c4']]) { const v = 0.06 + i * 0.1; form(ctx, [spot(from, v), spot(to, v), spot(to, v + 0.028), spot(from, v + 0.028)], colour); }
  ctx.restore();
};
/** Two of the sheets stand up: they are the columns. The third stays where it is */
export const lanesStandUp = turnInto({
  from: (t, s) => laneQuads(t, s).slice(0, 2), to: (t, s) => columnBoxes(t, s).slice(0, 2), lead: 0.5, dur: 1.15, fade: [0.12, 0.7], most: 1,
  paint: (ctx, outline, i, share) => { const xs = outline.map(([x]) => x); form(ctx, outline, ['#e6d8b8', '#d9c9a4'][i], sh(Math.min(...xs) - 20, 0, mix(Math.min(...xs), Math.max(...xs), 0.6), 0, i === 1 ? P.g1 : '#fff7e0', 0.8), sh(Math.max(...xs) + 20, 0, mix(Math.min(...xs), Math.max(...xs), 0.5), 0, '#8d7a94', 0.5 + 0.2 * share)); if (outline.length === 4) entries(ctx, outline, 1 - share); },
});
/** Both columns on the screen, for the way on */
export const bothColumns = (t, s) => [rect(OUT.x - OUT.w / 2, FULL, OUT.w, FOOT - FULL), rect(IN.x - IN.w / 2, FULL, IN.w, FOOT - FULL)].map((outline) => enoughShot.on(outline)(t, s));
