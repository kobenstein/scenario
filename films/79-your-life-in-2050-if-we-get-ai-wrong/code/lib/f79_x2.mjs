// Film 79 v2 · explainer pieces on the night ground (K.dusk). Graphics carry understanding (REGELN §13.3); every number has a source line.
// Chart colours (dataviz, validated 2.12. on surface #0b1238): RISK crimson #e0284f · YOU / the empty chambers amber #ffb35c · context neutral
// #6a74a8 (not a series: always direct-labelled) · text cream #f3efe2 / sub #a9b2d8 (text never wears a series colour). Thin marks, 4 px rounded ends,
// direct labels, recessive axes. Instrument Serif for numbers, Inter 600 caps for labels ≥ 22 px.
//   plan(ctx,t,o)       your street from above as a plan (the stake): x,y,s, u (draw-in 0..1), lit (0..12 resident lights), clock (0..1 the amber dot), q (0..1 '?')
//   table(ctx,t,o)      the table from above: felt, the players' end (3 dark seats), 12 residents' seats, you (amber), asked (0..1 consent box), stake (label)
//   scale100(ctx,t,o)   0–100 % axis with marks [{v, lab, hot, ring, soft:[a,b]}], u (draw-in), y, x0, x1
//   board(ctx,t,o)      the p(doom) board: name · number · exact wording · source/date per row (BOARD), u, hi (row index highlighted)
//   fourWays(ctx,t,o)   one bullet in the centre, four paths to WAY 1–4, u (draw-in), hi (way 0..3 highlighted), block [4] (barriers 0..1), dashed [4]
//   ladder(ctx,t,o)     "each needs less to go wrong": four steps down, u
//   waffle(ctx,t,o)     100 people dots (77 % poll): n, hot, split (first part of hot), labels, u
//   residents(ctx,t,o)  a row of the street's residents (people decrease / return): x, y, w, n, lit(i) 0..1, you (index amber)
//   quote(ctx,t,o)      exact wording card: text, who (source line), x, y, w, u, size
//   nameCard(ctx,t,o)   NAME · ROLE · YEAR (for a person on screen; clips use scenes/clips.mjs)
//   src(ctx,t,s,u)      the small source line (bottom left, above the subtitle band)
import * as K from './f79_kit.mjs';
import * as Y from './f79_cyl.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, rad, lin, expoOut, quartIO, sineIO, glowText, CARM, AMBER } = K;
export const RISK = '#e0284f', YOU = '#ffb35c', REST = '#6a74a8', SURF = '#0b1238', INK = { text: P.cream, sub: '#a9b2d8', faint: rgba('#a9b2d8', .5) };
const T = (c, s, x, y, o = {}) => glowText(c, s, x, y, { size: 24, weight: 600, col: INK.text, glow: false, spacing: .12, ...o });
export function src(ctx, t, s, u = 1) { if (u <= 0) return; K.scr(ctx, (c) => { c.globalAlpha = u; T(c, s.toUpperCase(), 110, 858, { size: 22, col: INK.sub, spacing: .14 }); }); }
// ---------------------------------------------------------------- the street as a plan (from above)
export const PLAN = { w: 760, h: 1000, houses: [[-1, 0], [-1, 1], [-1, 2], [-1, 3], [-1, 4], [-1, 5], [1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [1, 5]] };
export function plan(ctx, t, o = {}) {
  const { x = W / 2, y = H / 2, s = 1, u = 1 } = o, e = expoOut(u);
  K.scr(ctx, (c) => {
    c.translate(x, y); c.scale(s, s);
    c.strokeStyle = rgba('#b8c4f0', .5 * e); c.lineWidth = 2.5 / Math.max(.4, s);
    const rh = PLAN.h * e; c.beginPath(); c.moveTo(-70, -rh / 2); c.lineTo(-70, rh / 2); c.moveTo(70, -rh / 2); c.lineTo(70, rh / 2); c.stroke();   // the road
    c.setLineDash([16, 18]); c.strokeStyle = rgba('#b8c4f0', .25 * e); c.beginPath(); c.moveTo(0, -rh / 2); c.lineTo(0, rh / 2); c.stroke(); c.setLineDash([]);
    PLAN.houses.forEach(([side, k], i) => {
      const a = span(u, .15 + i * .04, .45 + i * .04); if (a <= 0) return;
      const hx = side * 190, hy = -PLAN.h / 2 + 90 + k * 165;
      c.globalAlpha = a; c.fillStyle = lin(c, hx - 80, hy - 60, hx + 80, hy + 60, [[0, '#26306a'], [1, '#161d4c']]); c.beginPath(); c.roundRect(hx - 80, hy - 58, 160, 116, 6); c.fill();
      c.strokeStyle = rgba('#b8c4f0', .35); c.lineWidth = 2; c.stroke();
      const on = clamp((o.lit ?? 12) - i);   // resident light in the house (amber), goes out one by one as lit counts down
      if (on > 0) { c.fillStyle = rad(c, hx, hy, 46, [[0, rgba(AMBER.core, .9 * on)], [.4, rgba(AMBER.body, .45 * on)], [1, rgba(AMBER.body, 0)]]); c.fillRect(hx - 46, hy - 46, 92, 92); c.fillStyle = rgba(YOU, on); c.beginPath(); c.arc(hx, hy, 7, 0, 7); c.fill(); }
      c.globalAlpha = 1;
    });
    if (o.clock) { const cl = o.clock; c.fillStyle = rad(c, 0, 0, 40, [[0, rgba(AMBER.core, .8 * cl)], [1, rgba(AMBER.body, 0)]]); c.fillRect(-40, -40, 80, 80); c.fillStyle = rgba('#e3b25c', cl); c.beginPath(); c.arc(0, 0, 12, 0, 7); c.fill(); }
    if (o.q) glowText(c, '?', 300, -260, { size: 220, serif: true, col: P.cream, a: o.q });
  });
}
// ---------------------------------------------------------------- the table from above
export function table(ctx, t, o = {}) {
  const { x = W / 2, y = H / 2, s = 1 } = o, fe = expoOut(o.felt ?? 1), rx = 620 * fe, ry = 300 * fe;
  K.scr(ctx, (c) => {
    c.translate(x, y); c.scale(s, s);
    c.fillStyle = rgba('#02030f', .5); c.beginPath(); c.ellipse(20, 30, rx + 30, ry + 30, 0, 0, 7); c.fill();
    c.fillStyle = rad(c, -rx * .3, -ry * .4, rx * 1.3, [[0, '#1e2a6a'], [.6, '#141c50'], [1, '#0c1238']]); c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, 7); c.fill();
    c.strokeStyle = rgba(P.cream, .5 * fe); c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, rx - 14, ry - 14, 0, 0, 7); c.stroke();
    if (o.stake) T(c, o.stake, 0, ry - 44, { size: 24, align: 'center', col: INK.sub, a: clamp(o.stakeU ?? 1), spacing: .2 });
    const seat = (sx, sy, col, a, kind) => { if (a <= 0) return; c.globalAlpha = a; c.fillStyle = rgba('#02030f', .4); c.beginPath(); c.ellipse(sx + 4, sy + 6, 34, 28, 0, 0, 7); c.fill();
      c.fillStyle = col; c.beginPath(); c.ellipse(sx, sy, 32, 26, 0, 0, 7); c.fill(); c.fillStyle = mixHex(col, '#ffffff', .18); c.beginPath(); c.arc(sx, sy - 4, 13, 0, 7); c.fill(); c.globalAlpha = 1; };   // shoulders + head from above
    if (o.players) for (let k = 0; k < 3; k++) seat(-rx - 40, (k - 1) * 90, '#0a0d24', span(o.players, k * .15, .5 + k * .15), 'player');
    if (o.seats) for (let i = 0; i < 12; i++) { const side = i < 6 ? -1 : 1, k = i % 6, sx = lerp(-rx * .62, rx * .78, k / 5), sy = side * (ry + 34) * (1 - .12 * Math.pow((k - 2.5) / 2.5, 2));
      const on = o.lit ? clamp(o.lit(i)) : 1, isYou = o.you != null && i === (o.youAt ?? 8);
      seat(sx, sy, isYou ? mixHex('#c79a2a', YOU, o.you) : mixHex('#4a5488', '#2a3060', 1 - on), span(o.seats, i * .03, .4 + i * .03) * (isYou ? 1 : lerp(.45, 1, on))); }
    if (o.asked != null) { const a = clamp(o.askedU ?? 1); c.globalAlpha = a; c.strokeStyle = o.asked > 0 ? YOU : rgba(RISK, .9); c.lineWidth = 3; c.strokeRect(rx * .52, -ry - 150, 44, 44);
      if (o.asked > 0) { c.strokeStyle = YOU; c.lineWidth = 5; K.strokeIn(c, [[rx * .52 + 9, -ry - 128], [rx * .52 + 20, -ry - 116], [rx * .52 + 38, -ry - 142]], o.asked); }
      T(c, o.askedLab ?? 'ASKED?', rx * .52 + 62, -ry - 118, { size: 24, col: INK.text }); c.globalAlpha = 1; }
  });
}
// ---------------------------------------------------------------- the 0–100 % scale
export function scale100(ctx, t, o = {}) {
  const { x0 = 260, x1 = 1660, y = 600, u = 1 } = o, X = (v) => lerp(x0, x1, v / 100), e = expoOut(u);
  K.scr(ctx, (c) => {
    c.strokeStyle = rgba(INK.sub, .55); c.lineWidth = 2; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y); c.lineTo(lerp(x0, x1, e), y); c.stroke();
    for (const v of [0, 25, 50, 75, 100]) { const a = span(u, v / 140, v / 140 + .3); if (a <= 0) continue; c.fillStyle = rgba(INK.sub, .6 * a); c.fillRect(X(v) - 1, y - 8, 2, 16); T(c, v + ' %', X(v), y + 46, { size: 22, align: 'center', col: INK.sub, a }); }
    let lastUp = null, lastV = -99; const used = { '1': [], '-1': [] };
    (o.marks || []).forEach((m0, i) => { let m = m0;
      const a = clamp(m.u ?? 1) * span(u, .4, .8); if (a <= 0) return;
      const mx = X(m.v), col = m.hot ? RISK : m.you ? YOU : P.cream;
      const up = m.below != null ? (m.below ? 1 : -1) : (lastUp != null && Math.abs(m.v - lastV) < 9 ? -lastUp : -1); lastUp = up; lastV = m.v;   // close marks alternate above / below
      const near = used[up].filter((v) => Math.abs(v - m.v) < 12).length; used[up].push(m.v); m = { ...m, lift: (m.lift ?? 0) + near * 48 };
      if (m.soft) { c.globalAlpha = a * .5; c.fillStyle = lin(c, X(m.soft[0]), 0, X(m.soft[1]), 0, [[0, rgba(col, 0)], [.2, rgba(col, .45)], [.8, rgba(col, .45)], [1, rgba(col, 0)]]); c.beginPath(); c.roundRect(X(m.soft[0]), y - 14, X(m.soft[1]) - X(m.soft[0]), 28, 14); c.fill(); c.globalAlpha = 1; }
      c.globalAlpha = a;
      if (m.ring) { c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.arc(mx, y, 13, 0, 7); c.stroke(); }
      else { c.fillStyle = col; c.beginPath(); c.arc(mx, y, 9, 0, 7); c.fill(); }
      c.strokeStyle = rgba(col, .6); c.lineWidth = 2; c.beginPath(); c.moveTo(mx, y + up * 18); c.lineTo(mx, y + up * (70 + (m.lift ?? 0))); c.stroke();
      if (m.lab) T(c, m.lab, mx, y + up * (86 + (m.lift ?? 0)) + (up > 0 ? 18 : 0), { size: m.size ?? 26, align: m.align ?? 'center', col: P.cream });
      c.globalAlpha = 1;
    });
  });
}
// ---------------------------------------------------------------- the p(doom) board (exact wording; research §2, ⚑ = verify at the iMac)
export const BOARD = [
  { name: 'GEOFFREY HINTON', role: 'NOBEL LAUREATE', num: '10–20 %', what: '"10 to 20% chance they\'ll wipe us out"', src: 'DIARY OF A CEO · 2025', v: [10, 20] },
  { name: 'ELON MUSK', role: 'xAI', num: '~20 %', what: '"only a 20% chance of annihilation"', src: 'JOE ROGAN EXPERIENCE · 2025', v: [20, 20] },
  { name: 'PAUL CHRISTIANO', role: 'AI SAFETY RESEARCHER', num: '20 %', what: '"most humans die within 10 years of building powerful AI"', src: 'MY VIEWS ON DOOM · 2023', v: [20, 20] },
  { name: 'YOSHUA BENGIO', role: 'TURING AWARD', num: '20 %', what: 'p(doom)', src: 'ABC · 2023', v: [20, 20] },
  { name: 'AI RESEARCHERS', role: '1,580 SURVEYED', num: '18 %', what: 'average · median 10 % · "extinction or similarly permanent and severe disempowerment"', src: 'AI IMPACTS · ESPAI 2024', v: [18, 18], hot: true },
];
export function board(ctx, t, o = {}) {
  const u = o.u ?? 1, rows = o.rows || BOARD, x = o.x ?? 200, y0 = o.y ?? 170, lh = o.lh ?? 136;
  K.scr(ctx, (c) => {
    rows.forEach((r, i) => {
      const a = span(u, i * .12, i * .12 + .35); if (a <= 0) return; const y = y0 + i * lh, hi = o.hi === i, dim = o.hi != null && !hi ? .45 : 1;
      c.save(); c.globalAlpha = a * dim; c.translate((1 - expoOut(a)) * -40, 0);
      T(c, r.name, x, y, { size: 30, col: P.cream, spacing: .1 }); T(c, r.role, x, y + 32, { size: 22, col: INK.sub });
      glowText(c, r.num, x + 600, y + 20, { size: 64, serif: true, col: r.hot ? '#ff6b86' : P.cream, glow: false });
      c.font = '500 24px Inter'; const ws = r.what.split(' '), ln = []; let cur = ''; for (const wd of ws) { const nx = cur ? cur + ' ' + wd : wd; if (c.measureText(nx).width > 700 && cur) { ln.push(cur); cur = wd; } else cur = nx; } if (cur) ln.push(cur);
      ln.forEach((l, k) => T(c, l, x + 820, y + k * 30, { size: 24, col: P.cream, spacing: .02, weight: 500 })); T(c, r.src, x + 820, y + ln.length * 30 + 4, { size: 22, col: INK.sub });
      c.fillStyle = rgba(INK.sub, .18); c.fillRect(x, y + lh - 50, 1520, 1.5);
      c.restore();
    });
  });
}
// ---------------------------------------------------------------- one bullet, four ways it could hit
export const WAYS = [['WAY 1', 'LOSS OF CONTROL'], ['WAY 2', 'BIOWEAPON'], ['WAY 3', 'RACE AND WAR'], ['WAY 4', 'THE SLOW SLIDE']];
export function fourWays(ctx, t, o = {}) {
  const u = o.u ?? 1, cx = o.x ?? 520, cy = o.y ?? 540;
  K.scr(ctx, (c) => {
    Y.bulletSide(c, cx, cy, .9 * expoOut(span(u, 0, .3)), { a: span(u, 0, .2) });
    WAYS.forEach(([w, n], i) => {
      const a = span(u, .2 + i * .12, .5 + i * .12); if (a <= 0) return; const ty = lerp(220, 860, i / 3), tx = 1180, hi = o.hi == null || o.hi === i, dim = hi ? 1 : .35;
      c.globalAlpha = dim; c.strokeStyle = rgba(hi && o.hi != null ? RISK : '#b8c4f0', .7); c.lineWidth = 3; c.lineCap = 'round'; if (o.dashed?.[i]) c.setLineDash([10, 12]);
      K.strokeIn(c, [[cx + 100, cy], [cx + 260, cy], [tx - 160, ty], [tx - 30, ty]], expoOut(a)); c.setLineDash([]);
      T(c, w, tx, ty - 6, { size: 24, col: INK.sub, a }); T(c, n, tx, ty + 30, { size: 34, col: P.cream, a, spacing: .08 });
      const b = o.block?.[i] ?? 0; if (b > 0) { const bx = tx - 100, e = expoOut(b); c.strokeStyle = o.dashed?.[i] ? rgba(YOU, .9) : YOU; c.lineWidth = 6; if (o.dashed?.[i]) c.setLineDash([8, 8]); c.beginPath(); c.moveTo(bx, ty - 34 * e); c.lineTo(bx, ty + 34 * e); c.stroke(); c.setLineDash([]); }
      c.globalAlpha = 1;
    });
  });
}
// ---------------------------------------------------------------- each needs less to go wrong (four steps down)
export const STEPS = ['A MACHINE WITH A GOAL OF ITS OWN', 'ONE PERSON WITH A GRUDGE', 'ONE GLITCH, READ AS AN ATTACK', 'NOTHING AT ALL'];
export function ladder(ctx, t, o = {}) {
  const u = o.u ?? 1; K.scr(ctx, (c) => {
    T(c, 'WHAT HAS TO GO WRONG', 260, 190, { size: 24, col: INK.sub, a: span(u, 0, .2), spacing: .22 });
    STEPS.forEach((s, i) => { const a = span(u, .1 + i * .15, .4 + i * .15); if (a <= 0) return; const y = 280 + i * 150, w = lerp(760, 60, i / 3) * expoOut(a);
      c.fillStyle = i === 3 ? rgba(RISK, .9) : rgba(REST, .9); c.beginPath(); c.roundRect(260, y, Math.max(8, w), 40, 4); c.fill();
      T(c, `WAY ${i + 1}`, 260, y - 16, { size: 22, col: INK.sub, a }); T(c, s, 260 + Math.max(8, w) + 28, y + 30, { size: 28, col: P.cream, a }); });
  });
}
// ---------------------------------------------------------------- 100 people (waffle 10 × 10): hot share (split into two parts), the rest neutral
export function waffle(ctx, t, o = {}) {
  const { x = 560, y = 220, n = 100, hot = 77, split = hot, u = 1, cell = 52 } = o;
  K.scr(ctx, (c) => {
    for (let i = 0; i < n; i++) { const a = span(u, i * .006, i * .006 + .25); if (a <= 0) continue; const gx = x + (i % 10) * cell, gy = y + Math.floor(i / 10) * cell;
      const col = i < split ? YOU : i < hot ? mixHex(YOU, '#ffffff', .35) : REST; c.globalAlpha = a; c.fillStyle = col; c.beginPath(); c.arc(gx, gy - 8, 9, 0, 7); c.fill(); c.beginPath(); c.roundRect(gx - 13, gy + 3, 26, 18, 8); c.fill(); }
    c.globalAlpha = 1;
    (o.labels || []).forEach((s, i) => T(c, s, x + cell * 10 + 40, y + 30 + i * 60, { size: 30, col: P.cream, a: span(u, .5 + i * .1, .8 + i * .1) }));
  });
}
// ---------------------------------------------------------------- the residents of your street in a row (lit = present, 0 = pale outline)
export function residents(ctx, t, o = {}) {
  const { x = W / 2, y = 820, w = 1200, n = 12, h = 150 } = o;
  K.scr(ctx, (c) => { for (let i = 0; i < n; i++) { const fx = x - w / 2 + w * (i + .5) / n, on = clamp(o.lit ? o.lit(i) : 1);
    if (i === o.you) { K.you(c, t, fx, y, h * 1.05, { look: .1 * Math.sin(t * .5 + i) }); continue; }
    if (on > .02) { c.save(); c.globalAlpha = on; K.folk(c, t, i, fx, y, h); c.restore(); }
    if (on < .98) { c.save(); c.globalAlpha = (1 - on) * .55; K.figureRaw(c, fx, y, h, { look: .1 * Math.sin(t * .4 + i) }, { base: '#2a3270', lit: '#3a4488', shade: '#1a2058', deep: '#10163e', hem: .44 }, false); c.restore(); } } });
}
// ---------------------------------------------------------------- exact wording card (night tone; the words rise line by line)
export function quote(ctx, t, o = {}) {
  const u = o.u ?? 1; if (u <= 0) return; const { x = 300, y = 300, w = 1320, size = 56 } = o;
  K.scr(ctx, (c) => {
    c.font = `${size}px "Instrument Serif"`; const words = o.text.split(' '), lines = []; let cur = '';
    for (const wd of words) { const nx = cur ? cur + ' ' + wd : wd; if (c.measureText(nx).width > w && cur) { lines.push(cur); cur = wd; } else cur = nx; } if (cur) lines.push(cur);
    glowText(c, '“', x - size * .55, y + size * .1, { size: size * 1.6, serif: true, col: o.mark ?? '#ff6b86', a: span(u, 0, .3), glow: false });
    lines.forEach((ln, i) => K.maskLine(c, [[ln + (i === lines.length - 1 ? '”' : ''), 0]], x, y + i * size * 1.22, size, K.rise(span(u, .05 + i * .08, .5 + i * .08)), { glow: false }));
    if (o.who) T(c, o.who, x, y + lines.length * size * 1.22 + 34, { size: 22, col: INK.sub, a: span(u, .5, .9), spacing: .14 });
  });
}
export function nameCard(ctx, t, o = {}) {
  const u = o.u ?? 1; if (u <= 0) return; const { x = 160, y = 760 } = o;
  K.scr(ctx, (c) => { K.maskLine(c, [[o.name, 0]], x, y, 64, K.rise(u), { glow: false }); T(c, [o.role, o.year].filter(Boolean).join(' · ').toUpperCase(), x, y + 46, { size: 24, col: INK.sub, a: span(u, .3, .9), spacing: .14 }); });
}
