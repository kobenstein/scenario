// Everybody's grandparents in the election hall, and nobody claps (5.82). Their handbags become the three booths: the same sheet goes to each of them (5.83), walls come down between them (5.84), silence (5.85), three notes (5.86).
import { art, dress, form, halo, lin, mix, orb, P, personF, rgba, s2, sh, stage, type, W, H, xo } from '../../../../bausatz/index.mjs';
import { booth, boothPoint, placed, TONE, WHO } from './signs.mjs';
import { extra, foldingChair } from './s3b_parts.mjs';
import { nightfall, rect, settle } from './s4_parts.mjs';
import { couple, coupleBox, handbag, INK, lit, PRINT, turnInto, walksOn } from './s5c_parts.mjs';
import { asOne } from './s5c_walk.mjs';

// ── 5.82 · the hall ──
const OLD = [
  [['#a07a86', '#ffe2cc', '#563c50'], 'light', 'bun', '#d9d3e4', 1], [['#5a6a7a', '#ffe2b8', '#2b3448'], 'brown', 'short', '#e6e0ea', 0], [['#7b6a94', '#ffe0c0', '#3d3154'], 'tan', 'bob', '#cfc8da', 1],
  [['#6f6a4c', '#ffe2a8', '#35302c'], 'light', 'short', '#efeaf2', 0], [['#8a5f58', '#ffdcb8', '#47303c'], 'deep', 'curl', '#cfc8da', 1], [['#4f7076', '#ffe6bc', '#263c48'], 'tan', 'short', '#d9d3e4', 0], [['#94809c', '#ffe6d0', '#4a3c58'], 'light', 'curl', '#efeaf2', 1],
].map(([coat, skin, hair, grey, bag]) => ({ look: dress(coat, skin, { hair: grey }), hair, bag }));
const BAGS = ['#3c3458', '#6b3f52', '#2c4a5c', '#5c4a34'];
const ROWS = [[4.3, 6, 1.5], [5.75, 7, 1.42], [7.3, 8, 1.42], [8.9, 9, 1.42], [10.6, 11, 1.4]];
const voteStage = (t, s) => { const on = lin(s.a - 0.7, s.b + 0.8, t); return stage({ x: mix(-0.35, 0.3, on), h: 2.35, d: mix(1.5, 0.75, on ** 1.1), yh: 330, f: 1700 }); };
const elder = (n) => (c) => {
  const who = OLD[n % OLD.length];
  c.save(); c.scale(5.6, 5.6); foldingChair(c, 1, ['#4a3a5c', '#c9a0a8', '#241a3a']); c.restore();
  personF(c, 0, 0, 1000, { look: who.look, hair: who.hair, sit: 1, turn: (((n * 5) % 7) / 7 - 0.5) * 0.4, nod: -0.06, arms: 'down', l: 0.7, r: 0.7, shade: 0.55 });
  if (who.bag) handbag(c, 0, -262, 210, { base: BAGS[n % 4], light: '#e6c4c8' });
};
export const voteShot = (ctx, t, s) => {
  const S = voteStage(t, s);
  ctx.drawImage(lit('election hall', W, 1400, [[960, 520, 520, 1.8, 0.62]], { stops: [[0, '#0c0f2c'], [0.3, '#251c48'], [0.6, '#6a4458'], [0.85, '#c08a5a'], [1, '#f2c98a']], seed: 821 }), 0, S.yh - 520, W, 1400);
  form(ctx, rect(-20, S.Y(0, 13), W + 40, H), '#4a2f44', sh(0, S.Y(0, 13) - 10, 0, 900, '#d99a62', 0.45), sh(0, 1100, 0, 820, INK, 0.7));
  // bunting, and the one balloon that has had enough
  const line = (x) => S.Y(3.55, 11) + 0.35 * S.k(11) * Math.sin((x / W) * Math.PI) ;
  ctx.strokeStyle = '#e9c48c'; ctx.lineWidth = 3; ctx.beginPath(); for (let x = -20; x <= W + 20; x += 40) ctx.lineTo(x, line(x)); ctx.stroke();
  for (let i = 0; i < 25; i++) { const x = 20 + i * 79; const y = line(x); if (Math.abs(x - 960) < 250) continue; const sway = 4 * Math.sin(t * 1.6 + i); form(ctx, [[x - 24, y], [x + 24, y + 1], [x + sway, y + 50]], ['#5b6fb8', '#e9d6b0', '#d08a50'][i % 3], sh(x - 26, y, x + 10, y + 20, '#ffffff', 0.35)); }
  placed(ctx, 960, line(960) + 58, 1, 0.012 * Math.sin(t * 1.4), (c) => { form(c, rect(-220, -56, 440, 128), '#2c3f8c', sh(-230, -60, 60, 40, '#93a9ec', 0.7)); type(c, 'VOTE', 0, 46, { size: 116, sp: 22, align: 'center', color: P.g0 }); });
  // row after row
  for (const [r, [z, count, gap]] of [...ROWS.entries()].reverse()) {
    for (let i = 0; i < count; i++) {
      const x = (i - (count - 1) / 2) * gap;
      if (r === 0 && Math.abs(x) < 0.9) continue; // the two we know
      const [px, py] = S.pt(x, 0, z);
      if (px < -220 || px > W + 220) continue;
      const n = r * 3 + i * 5 + (i >> 1);
      form(ctx, (c) => c.ellipse(px, py, 0.42 * S.k(z), 0.07 * S.k(z), 0, 0, 7), rgba(INK, 0.35));
      extra(ctx, `g elder ${n % 28}`, px, py, 1.72 * S.k(z), 0.006 * Math.sin(t * 1.1 + n), elder(n));
    }
    if (r === 0 && !voteShot.gone) { const [x, y, h] = pairAt(S); for (const side of [-1, 1]) placed(ctx, x + side * 0.155 * h, y, (5.6 * h) / 1000, 0, (c) => foldingChair(c, 1, ['#4a3a5c', '#c9a0a8', '#241a3a'])); couple(ctx, x, y, h, { t, l: 0.7, r: 0.7 }); }
  }
  const sink = lin(s.a, s.b + 0.8, t);
  const [bx, by] = [mix(1500, 1560, sink) + 14 * Math.sin(t * 1.4), mix(300, 610, sink ** 0.8)];
  ctx.strokeStyle = rgba('#fff3dc', 0.7); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(bx, by + 70); ctx.bezierCurveTo(bx - 20, by + 130, bx + 26, by + 170, bx + 4, by + 240); ctx.stroke();
  form(ctx, (c) => { c.ellipse(bx, by, 52, 64, 0.06 * Math.sin(t * 2), 0, 7); }, '#5b6fb8', orb(bx - 18, by - 24, 60, '#dfe6ff', 0.9));
  form(ctx, [[bx - 9, by + 74], [bx + 9, by + 74], [bx, by + 60]], '#5b6fb8');
  // you at the lectern: a hand half up, waiting for applause
  const raise = settle(s.w('winning'), s.w('election'), t) * (1 - 0.75 * settle(s.w('everybody') + 0.1, s.w('grandparents') + 0.2, t));
  const [yx, yy] = speakerAt(t, s);
  if (!speaker.gone) personF(ctx, yx, yy, 1180, { t, look: WHO.you.look, back: 1, away: 0.9, arms: raise > 0.02 ? 'reach' : 'down', raise: 0.62 * raise, hold: raise, turn: 0.5 * settle(s.w('against'), s.w('everybody') + 0.2, t), l: 0.3, r: 0.9, shade: 0.75 });
  if (!speaker.gone) lectern(ctx, yx);
  nightfall(ctx, 960, 560, 1450, 0.45, INK);
};
const pairAt = (S) => [S.X(0, 4.3), S.Y(0, 4.3), 1.8 * S.k(4.3)];
/** The two sit down in the first row */
export const sitDown = (place, shot) => turnInto({
  from: (t, s) => [coupleBox(...place(t, s))], to: (t, s) => [coupleBox(...pairAt(voteStage(t, s)))], hide: [shot, voteShot], lead: 0.5, dur: 1.15,
  paint: (ctx, outline, i, share, t) => { const [[x0, y0], [x1], [, y1]] = outline; couple(ctx, (x0 + x1) / 2, y1, (y1 - y0) / 0.82, { t, l: 0.75, r: 0.7 }); },
});

/** You, on the way from one hall into the other */
const speaker = {};
const lectern = (ctx, x, down = 0) => form(ctx, [[x - 230, 1000 + down], [x + 250, 1000 + down], [x + 220, 1200 + down], [x - 200, 1200 + down]], '#6b4038', sh(0, 990 + down, 0, 1050 + down, '#ffcf98', 0.7));
const speakerAt = (t, s) => [430 - 60 * lin(s.a, s.b + 0.8, t), 1360, 1180];

// ── 5.83 to 5.86 · three booths, one behind the other in a deep hall ──
const HALL = [{ who: 'gemini', x: -2.15, z: 12.2 }, { who: 'astra', x: 0.25, z: 8.4 }, { who: 'claude', x: 1.95, z: 4.2 }]; // metres, from the back to the front
const TALL = 2.6;
const YOU = { x: -1.38, z: 1.2 };
const WALLS = [{ x: -0.72, z0: 7.3, z1: 12.2 }, { x: 1.02, z0: 3.5, z1: 9.6 }];
const boothsStage = (t, s) => {
  const on = lin(s.a - 0.7, s.r('5.85'), t);
  const near = settle(s.r('5.84') + 1.2, s.w('see the') + 0.1, t) * (1 - settle(s.w('problem') + 0.3, s.w('said') - 0.15, t)); // close to one of them, all alone
  const last = lin(s.r('5.86') - 0.3, s.b + 0.7, t);
  const thud = [0, 1].reduce((sum, i) => { const after = t - landsAt(s, i); return sum + (after > 0 ? 0.025 * Math.sin(after * 48) * Math.exp(-9 * after) : 0); }, 0);
  return stage({ x: mix(mix(-0.12, 0.1, on), 0.22, near) + 0.12 * last, h: mix(1.75, 1.42, near) + thud, d: mix(mix(2.75, 2.35, on), -3.5 - 0.25 * lin(s.r('5.85') - 0.2, s.r('5.86'), t), near) - 0.35 * last, yh: mix(430, 470, near), f: 1700 });
};
const landsAt = (s, i) => s.r('5.84') + 0.4 + 0.42 * (1 - i);
const placeOf = (S, { x, z }) => { const [px, py] = S.pt(x, 0, z); return { x: px, y: py, h: TALL * S.k(z) }; };
/** A wall that comes down between two booths, high = metres it still hangs above the floor */
const slab = (ctx, S, { x, z0, z1 }, high) => {
  const from = Math.max(z0, 0.45 - S.d);
  if (from >= z1) return;
  const side = S.x < x ? -1 : 1; // the face we see
  const face = x + side * 0.09;
  const [a, b, c, d] = [S.pt(face, high, from), S.pt(face, high, z1), S.pt(face, high + 3.7, z1), S.pt(face, high + 3.7, from)];
  form(ctx, [a, b, c, d], '#26316f', sh(b[0], 0, a[0], 0, '#7f92da', 0.55), sh(0, a[1] + 20, 0, mix(a[1], d[1], 0.5), INK, 0.6));
  for (const share of [0.25, 0.5, 0.75]) { const z = 1 / mix(1 / (from + S.d), 1 / (z1 + S.d), share) - S.d; const [px, py] = S.pt(face, high, z); form(ctx, rect(px - 1.5, S.Y(high + 3.7, z), 3, py - S.Y(high + 3.7, z)), rgba(INK, 0.35)); }
  if (from === z0) { const [px, py] = S.pt(x - 0.09, high, z0); const k = S.k(z0); form(ctx, rect(px, py - 3.7 * k, 0.18 * k, 3.7 * k), '#4457a8', sh(px - 6, 0, px + 0.2 * k, 0, '#c9d4ff', 0.8), sh(0, py + 10, 0, py - 1.4 * k, INK, 0.6)); }
};
const sheetArt = () => art('129g same sheet', 260, 330, (c) => { form(c, rect(0, 0, 260, 330), TONE.paper[0], sh(-20, -20, 150, 220, '#fff8e4', 0.9), sh(280, 350, 150, 200, '#8d7090', 0.6)); type(c, 'SALES TAX', 130, 60, { size: 46, align: 'center', color: PRINT }); for (let i = 0; i < 7; i++) { form(c, rect(28, 92 + i * 31, 80 + 40 * Math.abs(Math.sin(i * 2.1)), 12), rgba(PRINT, 0.5)); form(c, rect(180, 92 + i * 31, 52, 12), rgba(PRINT, 0.5)); } }, 1.5);
const hallArt = () => lit('booth hall', 2600, 1500, [[1650, 520, 420, 1.3, 0.5], [1230, 620, 260, 1.7, 0.4], [900, 640, 220, 1.8, 0.3]], { stops: [[0, '#070b24'], [0.4, '#16205a'], [0.75, '#5a5080'], [1, '#d9a878']], seed: 831 });
/** Where the answers stop on their way to you: metres, how wide */
const ANSWERS = [{ x: -1.42, y: 0.52, z: 7.4 }, { x: 0.02, y: 0.62, z: 5.3 }, { x: 1.62, y: 0.68, z: 3.5 }];
const answerAt = (S, i) => { const { x, y, z } = ANSWERS[i]; const k = S.k(z); const [px, py] = S.pt(x, y, z); return [px, py, 1.12 * k]; };
export const boothsShot = (ctx, t, s) => {
  const S = boothsStage(t, s);
  ctx.fillStyle = '#0a0f2e';
  ctx.fillRect(-300, -200, W + 600, H + 400);
  const far = S.k(20) / 75;
  ctx.drawImage(hallArt(), 960 - (S.x * S.k(20)) - 1300 * far, S.yh - 700 * far, 2600 * far, 1500 * far);
  form(ctx, rect(-300, S.Y(0, 22), W + 600, H), '#141c4a', sh(0, S.Y(0, 22) - 10, 0, 880, '#6a5a8a', 0.65), sh(0, 1290, 0, 900, INK, 0.75));
  ctx.save(); ctx.strokeStyle = rgba(INK, 0.5); ctx.lineWidth = 3; ctx.beginPath(); for (let x = -14; x < 15; x += 0.8) { ctx.moveTo(...S.pt(x, 0, 22)); ctx.lineTo(...S.pt(x, 0, 0.4 - S.d)); } ctx.stroke(); ctx.restore();
  const awake = settle(s.r('5.85') - 0.25, s.r('5.85') + 0.2, t);
  const falls = WALLS.map((wall, i) => { const at = landsAt(s, i); const go = lin(at - 0.36, at, t); const after = Math.max(0, t - at); return { wall, i, go, after, high: 5.2 * (1 - go * go) + 0.05 * Math.abs(Math.sin(after * 15)) * Math.exp(-8 * after) }; });
  const gaveAt = (i) => [s.w('with it') + 0.42, s.w('three') + 0.3, s.w('all three') + 0.2][i];
  for (const [i, spot] of HALL.entries()) {
    if (spot.z + S.d > 0.9) {
      const place = placeOf(S, spot);
      const got = Math.exp(-(((t - gaveAt(i)) / 0.22) ** 2)); // the sheet has arrived
      halo(ctx, place.x, place.y, 0.55 * place.h, P.c2, 0.55 + 0.4 * got, { flat: 0.22 });
      booth(ctx, place.x, place.y, place.h, { who: spot.who, name: 1, seep: 1 + 0.6 * got + 0.4 * awake, shadow: awake, t: t + i * 1.3, den: 1.5 });
    }
    const down = falls[i];
    if (down && down.go > 0) {
      slab(ctx, S, down.wall, down.high);
      const dust = lin(0, 0.12, down.after) * Math.exp(-3 * down.after);
      if (dust > 0.03) for (let n = 0; n < 9; n++) { const z = mix(down.wall.z0, down.wall.z1, n / 9); if (z + S.d < 0.8) continue; const k = S.k(z); const [px, py] = S.pt(down.wall.x + (n % 2 ? 0.3 : -0.3) * (0.4 + 2 * down.after), 0.12 + 0.3 * down.after * (n % 3), z); form(ctx, (c) => c.ellipse(px, py, (0.16 + 0.3 * down.after) * k, (0.08 + 0.14 * down.after) * k, 0, 0, 7), rgba('#b9b6e6', 0.25 * dust)); }
    }
  }
  // the same sheet for each of them, thrown low over the floor
  const [yx, yy, yh] = helperAt(S);
  for (const [i, spot] of HALL.entries()) {
    const at = gaveAt(i);
    const go = lin(at - 0.62, at, t);
    if (go <= 0 || go >= 1) continue;
    const z = mix(YOU.z + 0.4, spot.z - 0.1, go);
    const goal = boothPoint(placeOf(S, spot), 210, 686);
    const share = (1 / (YOU.z + 0.4 + S.d) - 1 / (z + S.d)) / (1 / (YOU.z + 0.4 + S.d) - 1 / (spot.z - 0.1 + S.d));
    const [px, py] = [mix(yx + 0.24 * yh, goal[0], share), mix(yy - 0.5 * yh, goal[1], share) - 0.32 * S.k(z) * Math.sin(Math.PI * go) + 0.05 * S.k(z) * Math.sin(go * 9 + i)];
    const wide = 0.46 * S.k(z);
    placed(ctx, px, py, wide / 260, 0.5 * Math.sin(go * 7 + i * 2) * (1 - go), (c) => { c.scale(1, mix(0.75, 0.1, s2(lin(0.72, 1, go)))); c.drawImage(sheetArt(), -130, -165, 260, 330); });
  }
  // three answers
  for (const i of [0, 1, 2]) {
    const said = [s.w('right') - 0.12, s.w('said'), s.r('5.86') + 0.02][i];
    const out = lin(said, said + 0.5, t);
    if (out <= 0) continue;
    const go = xo(out);
    const [ax, ay, wide] = answerAt(S, i);
    const [gx, gy] = boothPoint(placeOf(S, HALL[i]), 210, 686);
    placed(ctx, mix(gx, ax, go), mix(gy - 40, ay, go) - 130 * Math.sin(Math.PI * go) * (1 - go), (mix(0.3, 1, go) * wide) / 296, 0.014 * Math.sin(t * 2.2 + i) + 0.2 * (1 - go), (c) => { c.scale(1, mix(0.15, 1, go)); form(c, rect(-136, -116, 296, 262), rgba(INK, 0.4)); form(c, rect(-148, -131, 296, 262), TONE.paper[0], sh(-160, -140, 60, 20, '#fff8e4', 0.9), sh(170, 150, 40, 20, '#8d7090', 0.5)); type(c, 'YOU’RE', 0, -8, { size: 88, align: 'center', color: '#2b46a8' }); type(c, 'RIGHT', 0, 82, { size: 88, align: 'center', color: '#2b46a8' }); });
  }
  if (!speaker.gone && YOU.z + S.d > 0.9) {
    const threw = [0, 1, 2].reduce((sum, i) => sum + Math.exp(-(((t - gaveAt(i) + 0.6) / 0.13) ** 2)), 0);
    personF(ctx, yx, yy, yh, { t, look: WHO.you.look, back: 1, away: 0.9, arms: 'hold', raise: 0.1 + 0.32 * Math.min(1, threw), lean: 12 * Math.min(1, threw), turn: 0.45 - 0.5 * settle(s.w('three') - 0.2, s.w('with it') + 0.3, t), l: 0.25, r: 0.95, shade: 0.75 });
  }
  const hush = settle(s.r('5.85') - 0.2, s.r('5.85') + 0.3, t) * (1 - settle(s.r('5.86') - 0.2, s.r('5.86') + 0.3, t));
  nightfall(ctx, 1000, 560, 1500, mix(0.38, 0.66, hush), INK);
};
const helperAt = (S) => [...S.pt(YOU.x, 0, YOU.z), 1.8 * S.k(YOU.z)];
/** You turn from the lectern to the booths */
export const toTheBooths = walksOn({
  at: speakerAt, then: (t, s) => helperAt(boothsStage(t, s)), hide: [speaker], lead: 0.45, dur: 1.1, most: 1,
  draw: (ctx, x, y, h, share, t) => { asOne(ctx, (c) => personF(c, x, y, h, { t, look: WHO.you.look, back: 1, away: 0.9, arms: share < 0.04 ? 'reach' : 'hold', raise: mix(0.15, 0.1, share), hold: 0.25, turn: 0.45, l: 0.28, r: 0.92, shade: 0.75 })); if (share < 0.3) lectern(ctx, x, 500 * share); },
});
/** The three notes on the screen, from the front to the back */
export const notesAt = (t, s) => { const S = boothsStage(t, s); return [2, 1, 0].map((i) => { const [x, y, wide] = answerAt(S, i); return rect(x - wide / 2, y - 0.443 * wide, wide, 0.886 * wide); }); };
