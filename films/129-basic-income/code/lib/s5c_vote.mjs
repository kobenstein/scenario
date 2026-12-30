// Everybody's grandparents in the election hall, and nobody claps (5.82). Their handbags become the three booths: the same sheet goes to each of them (5.83), walls come down between them (5.84), silence (5.85), three notes (5.86).
import { art, dress, form, halo, lin, mix, mixHex, orb, P, personF, rgba, s2, sh, stage, type, W, H, xo } from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { booth, BOOTH, boothPoint, placed, TONE, WHO } from './signs.mjs';
import { extra, foldingChair } from './s3b_parts.mjs';
import { filmed, nightfall, rect, settle, track } from './s4_parts.mjs';
import { couple, coupleBox, handbag, INK, lit, PRINT, turnInto } from './s5c_parts.mjs';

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
  const [yx, yy] = [430 - 60 * sink, 1360];
  personF(ctx, yx, yy, 1180, { t, look: WHO.you.look, back: 1, away: 0.9, arms: raise > 0.02 ? 'reach' : 'down', raise: 0.62 * raise, hold: raise, turn: 0.5 * settle(s.w('against'), s.w('everybody') + 0.2, t), l: 0.3, r: 0.9, shade: 0.75 });
  form(ctx, [[yx - 230, 1000], [yx + 250, 1000], [yx + 220, 1100], [yx - 200, 1100]], '#6b4038', sh(0, 990, 0, 1050, '#ffcf98', 0.7));
  nightfall(ctx, 960, 560, 1450, 0.45, INK);
};
const pairAt = (S) => [S.X(0, 4.3), S.Y(0, 4.3), 1.8 * S.k(4.3)];
/** The two sit down in the first row */
export const sitDown = (place, shot) => turnInto({
  from: (t, s) => [coupleBox(...place(t, s))], to: (t, s) => [coupleBox(...pairAt(voteStage(t, s)))], hide: [shot, voteShot], lead: 0.5, dur: 1.15,
  paint: (ctx, outline, i, share, t) => { const [[x0, y0], [x1], [, y1]] = outline; couple(ctx, (x0 + x1) / 2, y1, (y1 - y0) / 0.82, { t, l: 0.75, r: 0.7 }); },
});

// ── 5.83 to 5.86 · three booths ──
const NAMES = ['claude', 'astra', 'gemini'];
const PLACES = [330, 960, 1590].map((x) => ({ x, y: 905, h: 800 }));
const SLOT = PLACES.map((place) => boothPoint(place, 210, 686));
const PUSH = (s) => [s.w('all three') + 0.04, s.w('three') + 0.28, s.w('with it') + 0.39];
const sheetArt = () => art('129g same sheet', 260, 330, (c) => { form(c, rect(0, 0, 260, 330), TONE.paper[0], sh(-20, -20, 150, 220, '#fff8e4', 0.9), sh(280, 350, 150, 200, '#8d7090', 0.6)); type(c, 'SALES TAX', 130, 60, { size: 46, align: 'center', color: PRINT }); for (let i = 0; i < 7; i++) { form(c, rect(28, 92 + i * 31, 80 + 40 * Math.abs(Math.sin(i * 2.1)), 12), rgba(PRINT, 0.5)); form(c, rect(180, 92 + i * 31, 52, 12), rgba(PRINT, 0.5)); } }, 1.5);
export const boothsShot = filmed(track((s) => [[s.a - 0.7, 700, 600, 1.12], [s.w('three') + 0.1, 960, 590, 1.05, (u) => u], [s.r('5.84') + 0.2, 1080, 580, 1.0], [s.w('each other') + 0.3, 960, 540, 0.95], [s.r('5.86') - 0.35, 960, 545, 1.03, (u) => u], [s.w('said') + 0.1, 960, 735, 1.1], [s.b + 0.7, 960, 760, 1.18, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(lit('booth hall', 2600, 1500, [[660, 640, 460, 1.5, 0.42], [1300, 640, 460, 1.5, 0.42], [1920, 640, 460, 1.5, 0.42]], { stops: [[0, '#070b24'], [0.4, '#16205a'], [0.75, '#5a5080'], [1, '#d9a878']], seed: 831 }), -340, -200, 2600, 1500);
  form(ctx, rect(-340, 880, 2600, 420), '#141c4a', sh(0, 870, 0, 1040, '#6a5a8a', 0.6), sh(0, 1290, 0, 1080, INK, 0.7));
  const hush = settle(s.r('5.85') - 0.2, s.r('5.85') + 0.3, t);
  const read = settle(s.r('5.85') - 0.1, s.r('5.85') + 0.4, t) * (1 - settle(s.r('5.86') + 0.9, s.r('5.86') + 1.3, t) * 0.5);
  for (const [i, place] of PLACES.entries()) {
    if (boothsShot.gone) continue;
    halo(ctx, place.x, 900, 330, P.c2, 0.5, { flat: 0.2 });
    booth(ctx, place.x, place.y, place.h, { who: NAMES[i], name: 1, seep: 1 + 0.6 * hush, shadow: read, t: t + i * 1.3, den: 1 });
  }
  // walls between them
  for (const [i, x] of [645, 1275].entries()) {
    const at = s.r('5.84') + 0.05 + 0.42 * i;
    const fall = lin(at, at + 0.34, t);
    if (fall <= 0) continue;
    const after = Math.max(0, t - at - 0.34);
    const y = mix(-1250, 0, fall * fall) - 16 * Math.abs(Math.sin(after * 15)) * Math.exp(-7 * after);
    form(ctx, rect(x - 26 + 34, y - 60, 60, 1010), rgba(INK, 0.45));
    form(ctx, rect(x - 34, y - 80, 68, 1030), '#33407e', sh(x - 40, 0, x + 12, 0, '#a9b8f0', 0.8), sh(x + 40, 0, x + 6, 0, '#0c1238', 0.8));
    form(ctx, rect(x - 48, y + 926, 96, 26), '#1d2660', sh(0, y + 920, 0, y + 940, '#8ba0e8', 0.7));
    const dust = Math.exp(-3.2 * after) * (after > 0 ? 1 : 0);
    if (dust > 0.02) for (let k = 0; k < 8; k++) form(ctx, (c) => c.ellipse(x + (k - 3.5) * 34 * (1 + 2.4 * after), 950 - 30 * after * (k % 3), 30 + 40 * after, 13 + 16 * after, 0, 0, 7), rgba('#b9b6e6', 0.22 * dust));
  }
  passing(ctx, t, s);
  // three answers
  for (const [i, [x, y]] of SLOT.entries()) {
    const said = [s.r('5.86') + 0.02, s.w('said'), s.w('right') - 0.12][i];
    const out = xo(lin(said, said + 0.42, t));
    if (out <= 0) continue;
    ctx.save(); ctx.beginPath(); ctx.rect(x - 220, y + 2, 440, 420); ctx.clip();
    placed(ctx, x, y + mix(-250, 6, out), 1, 0.012 * Math.sin(t * 2.2 + i), (c) => { form(c, rect(-136, 12, 290, 236), rgba(INK, 0.4)); form(c, rect(-148, -30, 296, 262), TONE.paper[0], sh(-160, -40, 60, 120, '#fff8e4', 0.9), sh(170, 250, 40, 120, '#8d7090', 0.5)); type(c, 'YOU’RE', 0, 96, { size: 84, align: 'center', color: '#2b46a8' }); type(c, 'RIGHT', 0, 186, { size: 84, align: 'center', color: '#2b46a8' }); });
    ctx.restore();
  }
}, (t, s) => [960, 620, 1500, mix(0.35, 0.72, settle(s.r('5.85') - 0.2, s.r('5.85') + 0.3, t) * (1 - settle(s.r('5.86'), s.r('5.86') + 0.4, t)))]);
/** The same sheet, three times: your hand lies on it and pushes it in */
function passing(ctx, t, s) {
  const times = PUSH(s);
  const away = settle(times[2] + 0.2, times[2] + 0.7, t);
  if (away >= 1) return;
  const i = Math.max(0, times.findLastIndex((time, n) => n === 0 || t > times[n - 1] + 0.16));
  const [x, y] = SLOT[i];
  const go = s2(lin(times[i] - 0.15, times[i] + 0.16, t));
  const come = i ? s2(lin(times[i - 1] + 0.16, times[i] - 0.15, t)) : 1;
  const px = i ? mix(SLOT[i - 1][0], x, come) : mix(x + 60, x, go);
  const top = y + mix(mix(150, 90, come) + 50 * Math.sin(Math.PI * come) * (i ? 1 : 0), -258, go) + (i ? 0 : 420 * (1 - settle(s.a + 0.2, times[0] - 0.12, t)));
  if (go < 1) { ctx.save(); ctx.beginPath(); ctx.rect(-400, y - 2, 2800, 900); ctx.clip(); ctx.drawImage(sheetArt(), px - 105, top, 210, 266); ctx.restore(); }
  const palm = Math.max(y + 205, top + 300) + 800 * away;
  hand(ctx, px + 24, palm, 400, { look: WHO.you.look, side: 'right', pose: mixPose(POSE.flat, POSE.relaxed, 0.4), ...turnTo([-0.12, -0.8, 0.6], [0.05, 0.5, -0.86]), elbow: [px + 300, palm + 900], t, l: 0.6, r: 0.5, top: 0.9, shade: 0.6 });
}
/** Three handbags in the first two rows, on the screen */
const bagsAt = (t, s) => { const S = voteStage(t, s); return [[-2.25, 4.3], [-0.28, 4.3], [2.25, 4.3]].map(([x, z]) => { const k = S.k(z); const [px, py] = S.pt(x, 0, z); return rect(px - 0.18 * k, py - 0.73 * k, 0.36 * k, 0.24 * k); }); };
export const bagsToBooths = turnInto({
  from: bagsAt, hide: [boothsShot], lead: 0.5, dur: 1.15, fit: 'w', fade: [0.12, 0.85],
  to: (t, s) => PLACES.map(({ x, y, h }) => boothsShot.on(rect(x - (BOOTH.w * h) / BOOTH.h / 2, y - h, (BOOTH.w * h) / BOOTH.h, h))(t, s)),
  paint: (ctx, outline, i, share) => { const [[x0, y0], [x1], [, y1]] = outline; const w = x1 - x0; const arch = (1 - share) ** 2; ctx.strokeStyle = BAGS[0]; ctx.lineWidth = 0.07 * w; ctx.lineCap = 'round'; if (arch > 0.02) { ctx.save(); ctx.globalAlpha *= Math.min(1, arch * 4); ctx.beginPath(); ctx.ellipse((x0 + x1) / 2, y0, 0.27 * w, 0.42 * w * arch, 0, Math.PI, 2 * Math.PI); ctx.stroke(); ctx.restore(); } form(ctx, outline, mixHex('#3c3458', '#27337c', share), sh(x0 - 0.1 * w, y0, x0 + 0.5 * w, y0 + 0.4 * (y1 - y0), mixHex('#d9b9d0', '#6d86dc', share), 0.75), sh(x1 + 10, y1, x0 + 0.5 * w, y0 + 0.5 * (y1 - y0), INK, 0.6)); for (let k = 1; k < 9; k++) form(ctx, rect(x0 + (k * w) / 9 - 2, mix(y1, y0 + 0.12 * (y1 - y0), share), 4, (y1 - y0) * 0.7 * share), rgba(INK, 0.35 * share)); },
});
/** The three notes on the screen */
export const notesAt = (t, s) => SLOT.map(([x, y]) => boothsShot.on(rect(x - 148, y + 4, 296, 236))(t, s));
