// They had told me: back through the carbon copies (7.16, 7.17), Claude's sentence (7.18), Gemini's shorter one (7.19, 7.20).
import { art, form, halo, lin, mix, mixHex, P, q4, rgba, s2, sh, spoken, words, xo } from '../../../../bausatz/index.mjs';
import { chances, placed } from './signs.mjs';
import { filmed, longShadow, rect, track } from './s4_parts.mjs';
import { smallPrint } from './s5b_parts.mjs';
import { ai, DUSK, ground, nameOf, settle, under } from './s7_parts.mjs';

// ── 7.16, 7.17 · page after page, bluer and bluer ──
const PAGE = { x: 420, y: 60, w: 1080, h: 1120 };
const tones = ['#b9b8c8', '#99a4cc', '#788cce', '#5068ba', '#33499f'];
const inks = ['#2a2146', '#3a3f7a', '#e6ecff', '#e6ecff', '#e6ecff'];
const pageArt = (n) => art(`129i carbon page ${n}`, PAGE.w, PAGE.h, (c) => {
  form(c, rect(0, 0, PAGE.w, PAGE.h), tones[n], sh(-60, -80, 620, 560, mixHex(tones[n], '#ffffff', 0.7), 0.8), sh(PAGE.w + 60, PAGE.h + 80, 460, 520, mixHex(tones[n], DUSK.ink, 0.6), 0.75));
  form(c, rect(70, 90, 470, 34), rgba(inks[n], 0.55));
  form(c, rect(70, 140, 300, 14), rgba(inks[n], 0.35));
  form(c, rect(70, 184, PAGE.w - 140, 5), rgba(inks[n], 0.5));
  smallPrint(c, 70, 240, PAGE.w - 140, n === 4 ? 17 : 21, { step: 40, thick: 9, color: inks[n], a: 0.34, seed: 40 + n });
  for (const x of [70 + 350, 70 + 640]) form(c, rect(x, 184, 3, 880), rgba(inks[n], 0.22));
}, 1);
const deskArt = () => ground('desk of copies', 2300, 1400, [[900, 420, 980, 1.2, 0.46]], { seed: 740 });
const LINE = [PAGE.x + 70, PAGE.y + 960, PAGE.w - 140, 74];
export const pagesShot = filmed(track((s) => [[s.a - 0.6, 960, 590, 0.9], [s.w('told') + 0.4, 960, 600, 1, (u) => u], [s.w('early') + 0.1, 1070, 872, 1.24], [s.b + 0.7, 1090, 900, 1.3, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(deskArt(), -190, -110);
  form(ctx, [[PAGE.x + 30, PAGE.y + 40], [PAGE.x + PAGE.w + 50, PAGE.y + 36], [PAGE.x + PAGE.w + 60, PAGE.y + PAGE.h + 40], [PAGE.x + 24, PAGE.y + PAGE.h + 44]], rgba(DUSK.ink, 0.55));
  const first = s.a - 0.15;
  const [every, takes] = [0.42, 0.74];
  for (let n = 4; n >= 0; n--) {
    const u = n === 4 ? 0 : lin(first + n * every, first + n * every + takes, t);
    if (u >= 1) continue;
    const above = n === 4 ? 1 : 0;
    const high = Math.cos((q4(u) * Math.PI) / 2);
    ctx.save();
    ctx.translate(PAGE.x + (above ? 0 : 0), PAGE.y);
    ctx.transform(1, 0, 0.05 * Math.sin(Math.PI * u), high, 0, 0);
    ctx.drawImage(pageArt(n), 0, 0);
    if (u > 0) form(ctx, rect(0, 0, PAGE.w, PAGE.h), rgba(DUSK.ink, 0.12 * u));
    ctx.restore();
    if (u > 0) { // its lower edge bends and catches the light
      const y = PAGE.y + PAGE.h * high;
      const bend = 70 * Math.sin(Math.PI * u);
      form(ctx, (c) => { c.moveTo(PAGE.x, y - bend * 0.5); c.quadraticCurveTo(PAGE.x + PAGE.w / 2, y + bend, PAGE.x + PAGE.w, y - bend * 0.5); c.quadraticCurveTo(PAGE.x + PAGE.w / 2, y - bend, PAGE.x, y - bend * 0.5); c.closePath(); }, mixHex(tones[n], '#ffffff', 0.15));
    }
  }
  // the clamp that holds them
  form(ctx, (c) => c.roundRect(PAGE.x + 250, PAGE.y - 60, PAGE.w - 500, 96, 20), '#7f8fc4', sh(0, PAGE.y - 70, 0, PAGE.y + 10, '#ffffff', 0.8), sh(0, PAGE.y + 60, 0, PAGE.y, '#2b3576', 0.6));
  // the line at the very bottom of the first page
  const glow = xo(lin(s.r('7.17') - 0.1, s.w('early') + 0.1, t));
  const [lx, ly, lw, lh] = LINE;
  form(ctx, rect(lx, ly + 28, lw, 14), rgba('#e6ecff', 0.34));
  if (glow > 0) {
    halo(ctx, 960, ly + 36, 760 * glow, P.g1, 0.55, { flat: 0.3 });
    form(ctx, rect(lx - 10, ly, (lw + 20) * glow, lh), P.g1, sh(lx, 0, lx + lw, 0, P.g0, 0.7));
    for (let i = 0; i < 9; i++) { const x = lx + 24 + i * 100; const w = [84, 60, 90, 72, 88, 54, 86, 70, 62][i]; if (x + w < lx + lw * glow) form(ctx, rect(x, ly + 30, w, 15), '#3a3560'); }
  }
  const come = xo(lin(s.r('7.17') - 0.15, s.r('7.17') + 0.35, t));
  if (come > 0) { const x = mix(2050, 1606, come); longShadow(ctx, x, 1110, 380, 0.5, 0.12, DUSK.ink, 0.5); ai(ctx, 'claude', x, 1112, 400, { t, flip: true, arms: 'hold', raise: 0.2, talk: lin(s.w('said') - 0.1, s.w('said'), t) * (1 - lin(s.w('early') + 0.4, s.w('early') + 0.6, t)), ph: x / 260, amp: 1 - come, turn: -0.4, l: 1, r: 0.2 }); }
}, (t, s) => [960, mix(480, 640, lin(s.r('7.17'), s.b, t)), 1250, 0.55]);
export const lineOutline = pagesShot.on(rect(...LINE));

// ── 7.18 · Claude's sentence on carbon paper ──
const carbonArt = () => art('129i carbon', 2300, 1300, (c) => {
  c.drawImage(ground('carbon paper', 2300, 1300, [[1650, 260, 900, 1.2, 0.62], [500, 1000, 500, 1.5, 0.12]], { seed: 742, stops: [[0, '#080d2c'], [0.4, '#16226a'], [0.75, '#2e46a8'], [1, '#8ea4ee']] }), 0, 0);
  const v = chances(745, 60); // the creases of a sheet that was in many hands
  for (let i = 0; i < 9; i++) { const [x, y] = [v[i] * 2300, v[i + 10] * 1300]; const a = v[i + 20] * 3.1; const long = 260 + 500 * v[i + 30]; const [dx, dy] = [Math.cos(a) * long, Math.sin(a) * long]; form(c, [[x - dx, y - dy], [x + dx, y + dy], [x + dx * 0.4 - dy * 0.12, y + dy * 0.4 + dx * 0.12]], null, sh(x, y, x - dy * 0.16, y + dx * 0.16, '#a9bcff', 0.08)); form(c, [[x - dx, y - dy], [x + dx, y + dy], [x + dy * 0.1, y - dx * 0.1]], null, sh(x, y, x + dy * 0.14, y - dx * 0.14, '#060a24', 0.13)); }
}, 1);
/** A banker's lamp with its green shade, y = the lower edge of the shade */
const bankerLamp = (ctx, x, y, w) => placed(ctx, x, y, w / 600, 0, (c) => {
  form(c, [[-250, 0], [250, 0], [620, 900], [-900, 900]], null, sh(0, 0, -100, 800, 'rgba(255,240,190,1)', 0.35));
  halo(c, 0, 10, 520, '#fff0be', 0.6, { flat: 0.4 });
  form(c, (q) => q.roundRect(-14, -330, 28, 230, 10), P.g2, sh(-16, 0, 12, 0, P.g0, 0.9));
  form(c, (q) => { q.moveTo(-300, 0); q.quadraticCurveTo(-296, -150, -130, -166); q.lineTo(130, -166); q.quadraticCurveTo(296, -150, 300, 0); q.closePath(); }, '#1f7a5a', sh(-200, -200, 60, 0, '#c4ffd8', 0.85), sh(320, 20, 60, -60, '#0a2c30', 0.7));
  form(c, rect(-300, -4, 600, 16), '#fff6d8');
});
export const sentenceShot = filmed(track((s) => [[s.a - 0.6, 960, 560, 1.14], [s.w('politics') + 0.3, 960, 540, 1.02], [s.w('must pass') - 0.6, 965, 540, 1.02, (u) => u], [s.b + 0.8, 935, 545, 1.06, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(carbonArt(), -190, -110);
  bankerLamp(ctx, 1590 + 9 * Math.sin(t * 1.1), 132, 560);
  const must = s.w('must pass') ;
  const up = settle(must - 0.75, must - 0.15, t);
  // the risk first, then it closes up to one line above the quotation
  const head = mix(130, 92, up);
  const wide = words(ctx, t, spoken(s.T, 'the biggest', 'risk', s.a - 0.3), 154, mix(236, 206, up), { size: head, color: '#cfdcff' });
  words(ctx, t, spoken(s.T, 'politics', undefined, s.a, { 0: 'POLITICS' }), mix(150, 154 + wide + 34, s2(lin(0, 0.7, up))), mix(510, 206, s2(lin(0.45, 1, up))), { size: mix(330, 92, s2(lin(0, 0.75, up))), color: P.g1 });
  const LINES = [['must pass', 'before', ['“MUST', 'PASS', 'BEFORE'], 390], ['most people', 'why', ['MOST', 'PEOPLE', 'SEE', 'WHY'], 556], ['they need', 'them', ['THEY', 'NEED', 'THEM.”'], 722]];
  for (const [from, to, said, y] of LINES) {
    const list = spoken(s.T, from, to, must - 0.4, said);
    ctx.save();
    ctx.globalAlpha *= 0.3;
    words(ctx, t - 0.12, list, 164, y + 16, { size: 158, color: '#8fa6ff' }); // the copy underneath
    ctx.restore();
    words(ctx, t, list, 150, y, { size: 158, color: P.g0 });
  }
  const it = xo(lin(must - 0.2, must + 0.3, t));
  if (it > 0) nameOf(ctx, 'claude', 154, 832, { size: 58, a: it, color: '#ffd9b0', align: 'left' });
  const come = xo(lin(s.a - 0.1, s.a + 0.5, t));
  const beat = 0.5 + 0.5 * Math.sin(t * 5);
  longShadow(ctx, 1670, 1060, 600, -0.5, 0.05, '#060a24', 0.5);
  ai(ctx, 'claude', 1670, mix(1500, 1062, come), 620, { t, arms: 'hold', flip: true, raise: 0.35 + 0.22 * beat * lin(must, must + 0.3, t), talk: 1 - lin(s.b - 0.3, s.b, t), turn: -0.5 + 0.12 * Math.sin(t * 2.3), nod: 0.1 * Math.sin(t * 4), l: 0.8, r: 0.5 });
}, () => [900, 480, 1500, 0.4]);

// ── 7.19, 7.20 · Gemini cuts it down ──
const STRIP = { x: 390, w: 1080, cut: 770 };
const greenDesk = () => ground('desk of gemini', 2300, 1300, [[1050, 480, 860, 1.2, 0.6]], { seed: 747, stops: [[0, '#07131f'], [0.4, '#123a3a'], [0.75, '#2f7a62'], [1, '#c2e2ac']] });
const stripArt = (upper) => art(`129i strip ${upper}`, STRIP.w, 760, (c) => {
  form(c, rect(0, 0, STRIP.w, 760), '#ece4cf', sh(-60, -60, 520, 460, '#ffffff', upper ? 0.85 : 0.5), sh(STRIP.w + 60, 820, 420, 360, '#8f9bc4', 0.7));
  if (!upper) smallPrint(c, 90, 46, STRIP.w - 180, 17, { step: 42, thick: 10, color: '#2a3a8a', a: 0.4, seed: 9 });
}, 1);
const longText = () => art('129i long text', STRIP.w, 760, (c) => smallPrint(c, 90, 38, STRIP.w - 180, 17, { step: 42, thick: 10, color: '#2a3a8a', a: 0.4, seed: 14 }), 1);
const blade = (c, side, open) => { c.save(); c.rotate(side * open); form(c, (q) => { q.moveTo(-20, side * 6); q.lineTo(-640, side * -4); q.lineTo(-600, side * 34); q.lineTo(-20, side * 46); q.closePath(); }, '#a9b8e0', sh(0, side * -10, 0, side * 40, '#ffffff', 0.8)); c.lineWidth = 34; c.strokeStyle = '#2f6fd8'; c.beginPath(); c.ellipse(170, side * -84, 116, 66, side * 0.45, 0, 7); c.stroke(); form(c, [[-30, side * -20], [90, side * -58], [84, side * -22], [-20, side * 24]], '#2f6fd8'); c.restore(); };
const QUOTE = { x: 470, size: 164, ys: [296, 460, 624] };
export const shortShot = filmed(track((s) => [[s.a - 0.6, 960, 560, 1.08], [s.r('7.20') - 0.1, 970, 545, 1.0, (u) => u], [s.w('shock') + 0.2, 950, 520, 1.04, (u) => u], [s.b + 0.8, 940, 510, 1.1, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(greenDesk(), -190, -110);
  const cut = lin(s.w('puts') - 0.1, s.w('shorter') + 0.15, t);
  const falls = Math.max(0, t - s.w('shorter') - 0.12);
  const away = settle(s.w('shorter') + 0.25, s.w('shorter') + 0.8, t);
  const sx = mix(STRIP.x + STRIP.w + 640, STRIP.x + 620, cut) + 1250 * away; // the pivot of the scissors
  const slit = Math.min(STRIP.w, Math.max(0, STRIP.x + STRIP.w - (sx - 560))); // so far it is cut, from the right
  if (falls <= 0) {
    form(ctx, rect(STRIP.x + 22, -120, STRIP.w, 1400), rgba('#04101c', 0.42));
    ctx.save(); // the free end hangs a little lower the further the cut has come
    ctx.translate(STRIP.x, STRIP.cut);
    ctx.rotate(0.022 * (slit / STRIP.w));
    ctx.drawImage(stripArt(false), 0, 0);
    ctx.restore();
    form(ctx, [[STRIP.x + STRIP.w - slit, STRIP.cut], [STRIP.x + STRIP.w, STRIP.cut - 1], [STRIP.x + STRIP.w, STRIP.cut + 24 * (slit / STRIP.w)]], rgba('#04101c', 0.6));
  } else { // the lower part falls away
    ctx.save();
    ctx.translate(STRIP.x + STRIP.w / 2, STRIP.cut + 12 + 1500 * falls ** 2);
    ctx.rotate(0.022 - 0.5 * falls);
    form(ctx, rect(-STRIP.w / 2 + 24, 24, STRIP.w, 760), rgba('#04101c', 0.4));
    ctx.drawImage(stripArt(false), -STRIP.w / 2, 0);
    ctx.restore();
    form(ctx, rect(STRIP.x + 22, -120, STRIP.w, STRIP.cut + 146), rgba('#04101c', 0.42));
  }
  ctx.drawImage(stripArt(true), STRIP.x, STRIP.cut - 760);
  if (away < 1) { // on their way back the scissors take the long text along
    const from = away > 0 ? Math.max(STRIP.x, Math.min(STRIP.x + STRIP.w, sx - 620)) : STRIP.x;
    ctx.save();
    ctx.beginPath();
    ctx.rect(from, 0, STRIP.x + STRIP.w - from, STRIP.cut);
    ctx.clip();
    ctx.drawImage(longText(), STRIP.x, STRIP.cut - 760);
    ctx.restore();
  }
  const [q1, q2, q3] = QUOTE.ys;
  const ink = { size: QUOTE.size, color: '#22307e' };
  words(ctx, t, spoken(s.T, 'Very', 'unlikely', s.r('7.20') - 0.4, { 0: '“VERY', 1: 'UNLIKELY' }), QUOTE.x - 40, q1, ink);
  if (!shortShot.gone) words(ctx, t, spoken(s.T, 'before', undefined, s.r('7.20'), { 0: 'BEFORE' }), QUOTE.x + 28, q2, ink);
  words(ctx, t, spoken(s.T, 'a shock', undefined, s.r('7.20'), { 0: 'A', 1: 'SHOCK.”' }), QUOTE.x + 28, q3, ink);
  const it = xo(lin(s.w('unlikely'), s.w('unlikely') + 0.4, t));
  if (it > 0) nameOf(ctx, 'gemini', QUOTE.x + 34, 738, { size: 50, a: it, color: '#2f62c8', align: 'left' });
  // the scissors, larger than Gemini
  const snip = 0.05 + 0.2 * Math.abs(Math.sin(cut * Math.PI * 3.5));
  if (away < 1) placed(ctx, sx, STRIP.cut + 4, 0.92, 0, (c) => { blade(c, 1, snip); blade(c, -1, snip); form(c, (q) => q.arc(-10, 0, 15, 0, 7), P.g1); });
  under(ctx, 1650, 1060, 190, 0.5);
  ai(ctx, 'gemini', 1650, 1066, 620, { t, flip: true, arms: 'hold', raise: 0.3 + 0.35 * settle(s.r('7.20') - 0.3, s.r('7.20'), t), talk: lin(s.r('7.20') - 0.1, s.r('7.20'), t) * (1 - lin(s.b - 0.2, s.b, t)), turn: -0.45, nod: 0.12 * Math.sin(t * 3.4), l: 0.9, r: 0.4 });
  // Claude, who needed four times as many words, looks over the edge
  const peek = xo(lin(s.r('7.20') - 0.3, s.r('7.20') + 0.3, t));
  if (peek > 0) ai(ctx, 'claude', mix(-140, 185, peek), 1070, 600, { t: t + 2, turn: 0.5, tilt: 0.12 * peek + 0.05 * Math.sin(t * 2), arms: 'pocket', l: 0.3, r: 1 });
}, () => [920, 460, 1400, 0.42]);
/** The word BEFORE on Gemini's slip: middle of its capitals */
const WORD_W = 164 * 2.81;
export const slipWord = shortShot.on(rect(QUOTE.x + 28, QUOTE.ys[1] - 0.72 * 164, WORD_W, 0.72 * 164));
