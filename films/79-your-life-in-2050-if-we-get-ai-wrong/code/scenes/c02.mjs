// Film 79 v2 · c02 THE NUMBERS (R.08–F.05, B1). Plan (docs/shots.md rows, anchors = row ids + fenced words):
// Shot 1 'R.08' (R.08–R.09): starts as c01's last picture (drawTableCyl, identity transform at R.08 = pixel-identical), the table world glides
//   left/smaller (K.zoomed), 1 IN 6 / 16.7 % rolls in beside the cylinder + a six-chamber unit strip (one crimson); R.09 a pale stamp THIS FILM
//   lands on the number, is struck crimson and wiped off. carrier → PORTAL through the number "16.7 %".
// Shot 2 'R.10' (R.10–R.14): the p(doom) board as a dot plot (0–30 %, the 1 IN 6 band with the small cylinder as its head): names rise
//   ("Theirs."), each row fills (dot, number, exact wording, source); R.12 the labs' crimson build bar keeps growing (STILL BUILDING);
//   R.13 the band's cylinder grows to the centre while the board folds into it; R.14 THE TABLE grows out from under the cylinder (players' end,
//   12 residents' seats, you amber, ASKED? empty crimson box). carrier → PORTAL through the ASKED? box.
// Shot 3 'R.15' (R.15–R.24): SURVEY (ESPAI 2024 · 1,580 researchers as unit dots) → the 0–100 scale (AVERAGE 18 % crimson, MEDIAN 10 %,
//   1 IN 6 ring) → the exact question card + NO TIMEFRAME ASKED → the cylinder rolls in under NOT OURS → STUART RUSSELL → the textbook,
//   its cover grows into the C1 plate and folds back → WITHOUT OUR PERMISSION + the empty box → THE BET (two marks on one track, the gap)
//   → the crimson mark arcs into the table's centre and becomes the cylinder, the players' end lights, ? → a lens ring pushes in: THE ODDS.
//   carrier → IRIS through the cylinder face.
// Shot 4 'F.01' (F.01–F.05): one chamber crimson + the street plan, a dotted ? line · the cylinder covered (six ?, WHERE?) · the bullet slides
//   out and becomes ONE BULLET, FOUR WAYS · the four labels step down into the ladder WHAT HAS TO GO WRONG · CHAPTER SPIN, WAY 1 · LOSS OF
//   CONTROL; carrier → IRIS through the chamber at 12 o'clock into way 1's street (c03).
// No wow in c02 (the chunk's wow is L.01 in c03). Accents: the strike R.09, the spin F.05.
import * as K from '../lib/f79_kit.mjs';
import * as B from '../lib/f79v2_b1.mjs';
import { drawTableCyl, cylRot, CYL01 } from './c01.mjs';
import { CLIP_RECT, clipPlate } from './clips.mjs';
import * as Wy from '../lib/f79_ways.mjs';
const { Y, X } = B;
const { W, H, P, rgba, mixHex, clamp, lerp, span, CARM, AMBER, expoOut, expoIn, quartIO, sineIO } = K;
const { T: tx, RISK, YOU, REST, INK, PALE } = B;
const bump = K.bump;

// ---------------------------------------------------------------- shot 1 layout
const N1 = { x: 1010, y1: 470, y2: 660, s1: 150, s2: 124 };
const numRect = () => { const w = K.measure('16.7 %', N1.s2, true); return [N1.x - 14, N1.y2 - N1.s2 * .78, w + 28, N1.s2 * .98]; };
// ---------------------------------------------------------------- shot 2 board (a dot plot 0–30 %)
const BD = { name: 250, ax0: 700, ax1: 1100, num: 1150, wd: 1340, y0: 290, lh: 112 };
const AX = (v) => lerp(BD.ax0, BD.ax1, v / 30);
const BAND = { x: AX(100 / 6), top: 150 };
const ROWS = X.BOARD;
// the table (shot 2 end): s .9 at (960, 530); its ASKED? box (portal window into shot 3)
const TB = { x: 960, y: 530, s: .9 };
const ASKED = [TB.x + 620 * .52 * TB.s, TB.y + (-300 - 150) * TB.s, 44 * TB.s, 44 * TB.s];

export default function c02(T, R) {
  const rot = (t) => cylRot(t, R, T);
  // ================================================================ SHOT 1 · 1 IN 6 (continues c01's last picture)
  const S1 = {
    id: 'R.08',
    draw(ctx, t, s) {
      const g = (ph, row) => s.T.G(ph, 0, s.r(row) - .2);
      const t8 = s.a, t9 = s.r('R.09'), t10 = s.r('R.10');
      const u = quartIO(span(t, t8 + .12, t8 + 1.3)), kz = lerp(1, .7, u) * (1 + .02 * sineIO(span(t, t8 + 1.3, t10 + 1)));
      const cx = lerp(CYL01.x, 560, u), cy = lerp(CYL01.y, 520, u);
      K.zoomed({ k: kz, e: cx - CYL01.x * kz, f: cy - CYL01.y * kz }, () => drawTableCyl(ctx, t, T, R));
      // 1 IN 6 / 16.7 % rolls in beside the cylinder
      const n1 = span(t, t8 + .35, t8 + 1.3), n2 = span(t, g('six', 'R.08') - .05, g('six', 'R.08') + .9);
      B.bigNum(ctx, '1 IN 6', N1.x, N1.y1, N1.s1, n1);
      B.bigNum(ctx, '16.7 %', N1.x, N1.y2, N1.s2, n2);
      // unit strip: six chambers, one crimson (the same chamber as in the cylinder)
      K.scr(ctx, (c) => { for (let i = 0; i < 6; i++) { const a = span(t, t8 + .7 + i * .07, t8 + 1.1 + i * .07); if (a <= 0) continue; const x = N1.x + 22 + i * 62, y = 748, r = 18 * expoOut(a);
        if (i === 0) { K.carmGlow(c, x, y, 46, .3 * a); c.fillStyle = RISK; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
        else { c.strokeStyle = rgba(REST, .95); c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); } }
        B.T(c, 'ONE CHAMBER OF SIX', N1.x, 812, 22, span(t, t8 + 1.0, t8 + 1.5), 0, { col: INK.sub, spacing: .16 }); });
      // R.09: THIS FILM stamp lands on the number, struck crimson on "number", wiped off before "Theirs."
      if (t > t9 - .3) {
        const sU = span(t, g('film', 'R.09') - .12, g('film', 'R.09') + .25), stU = span(t, g('number', 'R.09') - .05, g('number', 'R.09') + .35), wU = span(t, g('number', 'R.09') + .35, t10 - .3);
        // the stamp + strike sink out of a mask (slow, no one-frame wipe)
        const dy = sineIO(wU) * 300;
        K.scr(ctx, (c) => { c.save(); c.beginPath(); c.rect(1000, 380, 520, 300); c.clip(); c.translate(0, dy);
          B.stamp(c, 'THIS FILM', 1260, 560, sU, { rot: -.12, size: 50 }); B.strike(c, [[1060, 640], [1470, 470]], stU, 8); c.restore(); });
      }
    },
    out: { k: 'portal', win: numRect(), lead: .3, dur: 1.05 },
  };

  // ================================================================ SHOT 2 · THEIR NUMBERS → the cylinder → THE TABLE
  const S2 = {
    id: 'R.10',
    draw(ctx, t, s) {
      const g = (ph, row) => s.T.G(ph, 0, s.r(row) - .2);
      const a = s.a, t11 = s.r('R.11'), t12 = s.r('R.12'), t13 = s.r('R.13'), t14 = s.r('R.14');
      // R.13: the board folds into the band's cylinder; the cylinder grows to the centre; R.14 it settles on the table
      const fold = quartIO(span(t, t13 - .1, t13 + .95)), toTab = quartIO(span(t, t14 - .1, t14 + 1.0));
      const head = [BAND.x, BAND.top], C13 = [960, 470];
      const cyl = { x: lerp(lerp(head[0], C13[0], fold), TB.x, toTab), y: lerp(lerp(head[1], C13[1], fold) - 90 * Math.sin(Math.PI * fold), TB.y, toTab), r: lerp(lerp(24, 230, fold), 82, toTab) };
      K.dusk(ctx, t, { glow: [cyl.x, cyl.y] });
      // ---- the board layer (shrinks into the cylinder on R.13)
      const comp = quartIO(span(t, t12 - .15, t12 + .8)), bk = lerp(1, .84, comp) * lerp(1, .02, fold);
      const by = lerp(0, -40, comp);
      const M = { k: bk, e: lerp(0, cyl.x - head[0] * bk, fold) + (1 - fold) * (head[0] - head[0] * bk), f: lerp(0, cyl.y - head[1] * bk, fold) + (1 - fold) * (head[1] - head[1] * bk + by) };
      if (fold < .98) K.zoomed(M, () => K.scr(ctx, (c) => {
        const out = span(t, t13 - .2, t13 + .3);
        // header + axis ticks
        B.T(c, 'THEIR ODDS OF THIS ENDING', BD.name, 196, 24, span(t, a + .1, a + .7), out, { col: INK.sub, spacing: .2 });
        for (const v of [0, 10, 20, 30]) B.T(c, v + ' %', AX(v), 236, 22, span(t, a + .3 + v * .01, a + .8 + v * .01), out, { col: INK.sub, align: 'center' });
        // the 1 IN 6 band (dashed, from its head down through every row)
        const bl = expoOut(span(t, a + .15, a + 1.0)), bot = BD.y0 + BD.lh * 4.6;
        c.save(); c.strokeStyle = rgba('#ff8aa0', .55 + .3 * bump(t, g('right', 'R.11'), 1.2)); c.lineWidth = 2.5; c.setLineDash([8, 9]); c.beginPath(); c.moveTo(BAND.x, BAND.top + 30); c.lineTo(BAND.x, lerp(BAND.top + 30, bot, bl)); c.stroke(); c.restore();
        K.carmGlow(c, BAND.x, (BAND.top + bot) / 2, 120 * bump(t, g('right', 'R.11'), 1.3), .12);
        B.T(c, '1 IN 6 · 16.7 %', BAND.x + 44, BAND.top + 10, 26, span(t, a - .3, a + .3), out, { col: P.cream, spacing: .06 });
        ROWS.forEach((r, i) => {
          const y = BD.y0 + i * BD.lh, nIn = span(t, a + .15 + i * .09, a + .75 + i * .09), rIn = span(t, t11 + .2 + i * .78, t11 + .95 + i * .78);
          c.fillStyle = rgba(INK.sub, .16 * expoOut(nIn)); c.fillRect(BD.name, y + 52, 1460 * expoOut(nIn), 1.5);
          B.T(c, r.name, BD.name, y, 28, nIn, out, { spacing: .08, col: r.hot ? P.cream : '#dfe3f6' });
          B.T(c, r.role, BD.name, y + 32, 22, span(nIn, .3, 1), out, { col: INK.sub, spacing: .12 });
          // axis + dot (range bar for 10–20)
          const al = expoOut(span(rIn, 0, .5)) * (1 - out);
          c.strokeStyle = rgba(INK.sub, .4 * al); c.lineWidth = 2; c.beginPath(); c.moveTo(BD.ax0, y - 8); c.lineTo(BD.ax1, y - 8); c.stroke();
          if (al > 0) { const m = expoOut(span(rIn, .1, .75)), col = r.hot ? RISK : P.cream;
            if (r.v[0] !== r.v[1]) { const x0 = AX(r.v[0] * m), x1 = AX(r.v[1] * m); c.fillStyle = rgba(P.cream, .85 * al); c.beginPath(); c.roundRect(x0, y - 15, Math.max(14, x1 - x0), 14, 7); c.fill(); }
            else { const x = AX(r.v[0] * m); if (r.hot) K.carmGlow(c, x, y - 8, 40, .3 * al); c.fillStyle = col; c.globalAlpha = al; c.beginPath(); c.arc(x, y - 8, r.hot ? 11 : 9, 0, 7); c.fill(); c.globalAlpha = 1; } }
          if (rIn > 0 && out < 1) B.bigNum(c, r.num, BD.num, y + 10, 52, span(rIn, .15, .8) * (1 - out));
          // exact wording (2 lines max) + source
          c.font = '500 22px Inter'; const ws = r.what.split(' '), ln = []; let cur = ''; for (const wd of ws) { const nx = cur ? cur + ' ' + wd : wd; if (c.measureText(nx).width > 470 && cur) { ln.push(cur); cur = wd; } else cur = nx; } if (cur) ln.push(cur);
          ln.slice(0, 3).forEach((l, k) => B.T(c, l, BD.wd, y - 14 + k * 27, 22, span(rIn, .3 + k * .1, .9 + k * .1), out, { weight: 500, col: P.cream }));
          B.T(c, r.src, BD.wd, y - 14 + Math.min(3, ln.length) * 27 + 2, 22, span(rIn, .55, 1), out, { col: INK.sub, spacing: .12 });
        });
        // R.12: the labs keep building (a crimson bar that never stops growing)
        const bu = span(t, g('keep', 'R.12') - .15, g('keep', 'R.12') + .5);
        if (bu > 0) { const yb = BD.y0 + BD.lh * 4.85, grow = expoOut(span(t, g('keep', 'R.12') - .1, g('keep', 'R.12') + 1.3)), x1 = BD.name + (1250 * grow + 22 * Math.max(0, t - g('keep', 'R.12') - 1.3)) * (1 - out);
          B.T(c, 'THE LABS', BD.name, yb - 18, 22, bu, out, { col: INK.sub, spacing: .2 });
          c.fillStyle = RISK; c.beginPath(); c.roundRect(BD.name, yb, Math.max(8, x1 - BD.name), 16, 4); c.fill(); K.carmGlow(c, x1, yb + 8, 60, .35 * (1 - out));
          B.T(c, 'STILL BUILDING', x1 + 26, yb + 16, 24, span(t, g('building', 'R.12') - .1, g('building', 'R.12') + .5), out, { spacing: .16 }); }
      }));
      // ---- the cylinder (head of the band → centre → the table)
      if (toTab > 0) X.table(ctx, t, { x: TB.x, y: TB.y, s: TB.s, felt: span(t, t14 - .2, t14 + .9), players: span(t, t14 + .2, t14 + 1.1), seats: span(t, t14 + .35, t14 + 1.3),
        you: span(t, g('you', 'R.14') - .1, g('you', 'R.14') + .4), asked: 0, askedU: span(t, g('asked', 'R.14') - .15, g('asked', 'R.14') + .35) });
      K.scr(ctx, (c) => {
        const r = cyl.r, ro = rot(t);
        c.fillStyle = K.rad(c, cyl.x - r * .5, cyl.y - r * .7, r * 3.6, [[0, rgba('#9fb0f0', .1 * fold)], [1, rgba('#9fb0f0', 0)]]); c.fillRect(cyl.x - r * 4, cyl.y - r * 4, r * 8, r * 8);
        Y.cylinder(c, t, cyl.x, cyl.y, r, { rot: ro.a, spd: ro.v, loaded: 0, tilt: .5 * toTab, glow: .7 + .4 * bump(t, g('bullet', 'R.13'), .8) });
        B.T(c, '1 IN 6', 960, 800, 30, span(t, g('One', 'R.13') + .1, g('One', 'R.13') + .6), span(t, t14 - .1, t14 + .35), { align: 'center', spacing: .2 });
      });
    },
    out: { k: 'fn', lead: .6, dur: 2.0, fn: (ctx, u, dA, dB) => K.portal(ctx, invQ(sineIO(u)), ASKED, dA, dB) },   // sine-eased portal (no lurch)
  };

  // ================================================================ SHOT 3 · SURVEY → RUSSELL → C1 → THE BET → THE ODDS
  const SC = { x0: 260, x1: 1660 };
  const BOOK = [1260, 300, 360, 470];
  const S3 = {
    id: 'R.15',
    draw(ctx, t, s) {
      const g = (ph, row) => s.T.G(ph, 0, s.r(row) - .2);
      const a = s.a, t16 = s.r('R.16'), t17 = s.r('R.17'), t18 = s.r('R.18'), t19 = s.r('R.19'), t20 = s.r('R.20'), t21 = s.r('R.21'), t22 = s.r('R.22'), t23 = s.r('R.23'), t24 = s.r('R.24');
      const c1 = s.T.clip('C1');
      // gentle push across the whole shot; the lens push at R.24
      const lens = quartIO(span(t, t24 + .05, t24 + 1.6));
      const TAB = { x: 960, y: 560, s: .85 }, CZ = [TAB.x, TAB.y];
      const kz = (1 + .025 * sineIO(span(t, a, t24))) * Math.exp(lerp(0, Math.log(2.6), lens));
      K.zoomed({ k: kz, e: CZ[0] - CZ[0] * kz + lerp(0, 0, lens), f: CZ[1] - CZ[1] * kz - 40 * lens }, () => {
        K.dusk(ctx, t, { glow: [W * .5, H * .45] });
        K.scr(ctx, (c) => {
          // ---------------- R.15 the survey: 1,580 researchers as unit dots, the scale draws in, AVERAGE 18 % on "eighteen"
          const sOut = span(t, t18 - .35, t18 + .25), up = quartIO(span(t, t17 - .1, t17 + .8));
          const hOut = Math.max(span(t, t17 - .1, t17 + .35), sOut);
          B.T(c, 'AI IMPACTS · ESPAI 2024', 260, 176, 24, span(t, a + .7, a + 1.2), hOut, { col: INK.sub, spacing: .2 });
          B.T(c, '1,580 AI researchers', 260, 262, 64, span(t, g('researchers', 'R.15') - .3, g('researchers', 'R.15') + .4), hOut, { serif: true });
          B.T(c, 'ASKED DEC 2024 · PUBLISHED SEPT 2026', 262, 306, 22, span(t, g('researchers', 'R.15'), g('researchers', 'R.15') + .6), hOut, { col: INK.sub, spacing: .14 });
          { const du = span(t, a + .9, g('average', 'R.15')), dOut = hOut; if (du > 0 && dOut < 1) for (let i = 0; i < 1580; i++) { const col = i % 79, row = Math.floor(i / 79), k = span(du, col / 79 * .7, col / 79 * .7 + .3); if (k <= 0) continue;
            c.fillStyle = rgba(REST, .95); const x = 880 + col * 10, y = 120 + row * 10 + (1 - expoOut(k)) * 16 + expoIn(dOut) * 30; c.globalAlpha = (1 - dOut); c.beginPath(); c.arc(x, y, 3.2, 0, 7); c.fill(); } c.globalAlpha = 1; }
          B.T(c, 'EACH DOT = ONE RESEARCHER', 880, 352, 22, span(t, a + 1.6, a + 2.1), hOut, { col: INK.sub, spacing: .16 });
          const sy = lerp(580, 250, up), su = span(t, g('average', 'R.15') - .9, g('average', 'R.15') + .3) * (1 - sOut);
          const marks = [{ v: 18, lab: 'AVERAGE 18 %', hot: true, u: span(t, g('eighteen', 'R.15') - .1, g('eighteen', 'R.15') + .45), below: false },
            { v: 10, lab: 'MEDIAN 10 %', u: span(t, t16 + .1, t16 + .6), below: true },
            { v: 100 / 6, lab: '1 IN 6', ring: true, u: span(t, g('one', 'R.16') - .15, g('one', 'R.16') + .35), below: false, lift: 50 }];
          if (su > 0) X.scale100(c, t, { x0: SC.x0, x1: SC.x1, y: sy, u: su, marks });
          // R.17 the exact question + NO TIMEFRAME ASKED
          const q = span(t, g('estimate', 'R.17') - .2, g('extinction', 'R.17') + 1.6) * (1 - sOut);
          if (q > 0) X.quote(c, t, { x: 300, y: 600, w: 1300, size: 56, text: 'extinction or similarly permanent and severe disempowerment', who: 'THE SURVEY QUESTION · AI IMPACTS · ESPAI 2024', u: q, mark: '#ff6b86' });
          { const nu = span(t, g('good', 'R.17') - .5, g('good', 'R.17') + .1); if (nu > 0 && sOut < 1) { B.T(c, 'NO TIMEFRAME ASKED', 300, 800, 30, nu, sOut, { spacing: .18 }); c.save(); c.globalAlpha = (1 - sOut) * clamp(nu * 2); c.strokeStyle = rgba(PALE, .7); c.lineWidth = 2.5; c.beginPath(); c.roundRect(280, 760, K.measure('NO TIMEFRAME ASKED', 30, false, 600) * 1.25 + 40, 56, 8); c.stroke(); c.restore(); } }
          X.src(c, t, 'AI IMPACTS · ESPAI 2024 · N = 1,580 · ASKED DEC 2024 · PUBLISHED SEPT 2026', span(t, g('average', 'R.15'), g('average', 'R.15') + .6) * (1 - sOut));
        });
        // ---------------- R.18 the cylinder rolls in under NOT OURS · R.19 STUART RUSSELL · R.20 the textbook
        const roll = quartIO(span(t, t18 - .15, t18 + 1.25)), side = quartIO(span(t, t19 - .05, t19 + .8)), bet = quartIO(span(t, t22 - .2, t22 + .7));
        const cR = lerp(200, 150, side), cx0 = lerp(2300, 960, roll), cX = lerp(cx0, 430, side), cY = lerp(lerp(500, 470, side), -260, bet);
        const ro = rot(t), rollRot = -(cx0 - 960) / cR;
        if (t > t18 - .2 && t < t22 + .8) K.scr(ctx, (c) => {
          c.fillStyle = K.rad(c, cX - cR * .4, cY - cR * .6, cR * 3, [[0, rgba('#9fb0f0', .1)], [1, rgba('#9fb0f0', 0)]]); c.fillRect(cX - cR * 3, cY - cR * 3, cR * 6, cR * 6);
          Y.cylinder(c, t, cX, cY, cR, { rot: ro.a + rollRot, spd: ro.v + (roll > 0 && roll < 1 ? 6 : 0), loaded: 0, glow: .8 });
          // NOT OURS: lands on "isn't", wiped off before Russell
          const sU = span(t, g("isn't", 'R.18') - .1, g("isn't", 'R.18') + .3), wU = span(t, t19 - .1, t19 + .55);
          if (sU > 0 && wU < 1) { c.save(); const wx = B.wipeClip(c, wU, 1); B.stamp(c, 'NOT OURS', 960, 300, sU, { rot: .07, size: 54 }); c.restore(); B.wipeBar(c, wx, wU); }
          // name card (R.19) and the textbook (R.20)
          const nOut = span(t, t21 - .3, t21 + .2);
          B.T(c, 'Stuart Russell', 700, 470, 84, span(t, g('Stuart', 'R.19') - .1, g('Stuart', 'R.19') + .5), nOut, { serif: true });
          B.T(c, 'UC BERKELEY · COMPUTER SCIENTIST', 704, 520, 24, span(t, g('Russell', 'R.19'), g('Russell', 'R.19') + .55), nOut, { col: INK.sub, spacing: .16 });
          const bk = expoOut(span(t, g('textbook', 'R.20') - .45, g('textbook', 'R.20') + .35)), bOut = expoIn(span(t, t21 - .35, t21 + .25));
          if (bk > 0 && bOut < 1) { const [bx, by0, bw, bh] = BOOK, by = by0 + (1 - bk) * 120 + bOut * 700;
            c.save(); c.globalAlpha = clamp(bk * 2);
            B.sheet(c, bx, by, bw, bh, { top: '#22306e', bot: '#121a48' }); c.fillStyle = rgba(PALE, .5); c.fillRect(bx + 18, by, 6, bh);
            K.glowText(c, 'ARTIFICIAL', bx + 48, by + 120, { size: 44, serif: true, col: P.cream, glow: false }); K.glowText(c, 'INTELLIGENCE', bx + 48, by + 166, { size: 44, serif: true, col: P.cream, glow: false });
            K.glowText(c, 'A MODERN APPROACH', bx + 50, by + 214, { size: 22, weight: 600, col: INK.sub, spacing: .14, glow: false });
            K.glowText(c, 'RUSSELL · NORVIG', bx + 50, by + bh - 50, { size: 22, weight: 600, col: P.cream, spacing: .16, glow: false });
            c.restore();
            B.T(c, 'CO-AUTHOR · THE STANDARD TEXTBOOK ON AI', 704, 590, 24, span(t, g('standard', 'R.20') - .1, g('standard', 'R.20') + .5), nOut, { spacing: .12 }); }
        });
        // ---------------- R.21 WITHOUT OUR PERMISSION + the empty box
        { const wIn = span(t, t21 - .1, t21 + .5), wOut = span(t, t22 - .45, t22 + .5);
          K.scr(ctx, (c) => { B.T(c, 'Without our permission', 1050, 520, 96, wIn, wOut, { serif: true, align: 'center' }); if (wIn > 0 && wOut < 1) { c.save(); c.globalAlpha = 1 - wOut; B.boxMark(c, 1590, 486, 1.3, span(t, g('permission', 'R.21'), g('permission', 'R.21') + .4)); c.restore();
            B.T(c, 'ASKED?', 1640, 498, 30, span(t, g('permission', 'R.21') + .1, g('permission', 'R.21') + .5), wOut, { spacing: .1 }); } }); }
        // ---------------- R.23 the table: the crimson mark lands in its centre and grows into the cylinder; the players' end lights, ?
        { const tu = span(t, t23 - .05, t23 + .9);
          if (tu > 0) {
            const lit = span(t, g('anyone', 'R.23') - .2, g('anyone', 'R.23') + .6);
            X.table(ctx, t, { x: TAB.x, y: TAB.y, s: TAB.s, felt: tu, players: span(t, t23 + .2, t23 + 1.0), seats: span(t, t23 + .35, t23 + 1.2), you: 1 });
            K.scr(ctx, (c) => {
              for (let k = 0; k < 3; k++) { const sx = TAB.x + (-620 - 40) * TAB.s, sy = TAB.y + (k - 1) * 90 * TAB.s; c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = K.rad(c, sx, sy, 90, [[0, rgba('#c8d2ff', .2 * lit * (.85 + .15 * Math.sin(t * 2 + k)))], [1, rgba('#c8d2ff', 0)]]); c.fillRect(sx - 90, sy - 90, 180, 180); c.restore(); }
              B.T(c, '?', TAB.x - 640 * TAB.s, TAB.y - 150, 150, span(t, g('play', 'R.23') - .25, g('play', 'R.23') + .3), span(t, t24 - .1, t24 + .4), { serif: true, align: 'center' });
              const gr = expoOut(span(t, t23 + .55, t23 + 1.35)), ro2 = rot(t);
              if (gr > 0) Y.cylinder(c, t, TAB.x, TAB.y, 80 * gr, { rot: ro2.a, spd: ro2.v, loaded: 0, tilt: lerp(.5, 0, lens), glow: .8 });
              // R.24 a lens ring contracts onto the cylinder: THE ODDS
              const lr = span(t, t24 - .1, t24 + .9); if (lr > 0) { const rr = lerp(420, 96, expoOut(lr)); c.strokeStyle = rgba(P.cream, .8 * Math.min(1, lr * 3)); c.lineWidth = 2.5 / Math.max(1, kz * .7); c.beginPath(); c.arc(TAB.x, TAB.y, rr, 0, 7); c.stroke();
              }
            });
          } }
        // ---------------- R.22 THE BET: one track, two marks; the machine runs ahead of "shown to be safe"
        { const bIn = span(t, t22 - .05, t22 + .5), bOut = span(t, t23 - .2, t23 + .35), y = 470;
          const run = expoOut(span(t, g('build', 'R.22') - .1, g('us', 'R.22') + .3)), safe = expoOut(span(t, g('shown', 'R.22') - .2, g('safe', 'R.22') + .5));
          const xm = lerp(260, 1380, run) + 10 * Math.sin(t * 1.3), xs = lerp(260, 620, safe) + 4 * Math.sin(t * .9);
          // the crimson mark leaves for the table on R.23 (arc), becomes the cylinder
          const fly = quartIO(span(t, t23 - .1, t23 + .9));
          K.scr(ctx, (c) => {
            if (bIn <= 0) return;
            B.T(c, 'THE BET', 260, 210, 26, bIn, bOut, { col: INK.sub, spacing: .24 });
            const ln = expoOut(bIn) * (1 - expoIn(bOut)); c.strokeStyle = rgba(INK.sub, .5); c.lineWidth = 2; c.beginPath(); c.moveTo(260, y); c.lineTo(lerp(260, 1660, ln), y); c.stroke();
            if (ln > .1) { c.fillStyle = rgba(INK.sub, .6); for (const x of [260, 1660]) c.fillRect(x - 1, y - 8, 2, 16); B.T(c, 'NOW', 260, y + 46, 22, bIn, bOut, { col: INK.sub, align: 'center' }); }
            // gap bracket
            const gp = span(t, g('safe', 'R.22') + .2, g('safe', 'R.22') + .8) * (1 - bOut);
            if (gp > 0) { c.save(); c.globalAlpha = gp; c.strokeStyle = rgba(P.cream, .75); c.lineWidth = 2; c.beginPath(); c.moveTo(xs + 24, y - 96); c.lineTo(xs + 24, y - 108); c.lineTo(lerp(xs + 24, xm - 24, expoOut(gp)), y - 108); c.lineTo(lerp(xs + 24, xm - 24, expoOut(gp)), y - 96); c.stroke(); c.restore();
              B.T(c, 'THE GAP', (xs + xm) / 2, y - 124, 26, gp, bOut, { align: 'center', spacing: .2 }); }
            if (safe > 0) { c.save(); c.globalAlpha = clamp(safe * 3) * (1 - bOut); c.fillStyle = YOU; c.beginPath(); c.arc(xs, y, 17, 0, 7); c.fill(); c.restore();
              B.T(c, 'SHOWN TO BE SAFE', xs, y + 96, 28, span(t, g('shown', 'R.22'), g('shown', 'R.22') + .5), bOut, { align: 'center', spacing: .1 }); }
            if (run > 0) { const mx = lerp(xm, TAB.x, fly), my = lerp(y, TAB.y, fly) - 260 * Math.sin(Math.PI * fly), mr = lerp(18, 0, fly);
              K.carmGlow(c, mx, my, 50, .35 * (1 - fly)); c.fillStyle = RISK; c.beginPath(); c.arc(mx, my, mr, 0, 7); c.fill();
              B.T(c, 'BUILD A MACHINE', xm, y + 70, 28, span(t, g('build', 'R.22'), g('build', 'R.22') + .5), bOut, { align: 'center', spacing: .1 });
              B.T(c, 'SMARTER THAN ALL OF US', xm, y + 106, 28, span(t, g('smarter', 'R.22'), g('smarter', 'R.22') + .5), bOut, { align: 'center', spacing: .1 }); }
          }); }
      });
      B.T(ctx, 'THE ODDS', 960, 820, 30, span(t, g('odds', 'R.24') - .25, g('odds', 'R.24') + .3), 0, { align: 'center', spacing: .24 });
      // ---------------- C1: the textbook cover grows into the plate and folds back (screen space, over the scene)
      if (c1 && t > c1.start - .5 && t < c1.end + .8) {
        const m = expoOut(span(t, c1.start - .45, c1.start + .55)) * (1 - quartIO(span(t, c1.end - .2, c1.end + .6)));
        if (m > .001) clipPlate(ctx, t, T, 'C1', BOOK, m);
      }
    },
    out: { k: 'iris', c: (t) => { const k = Math.exp(Math.log(2.6) * quartIO(clamp((t - (R['R.24'] + .05)) / 1.55))); return [960, 560 - 40 * quartIO(clamp((t - (R['R.24'] + .05)) / 1.55)), 18 * k]; }, lead: .45, dur: 1.2, pushA: .5, rim: '#ffd0da' },
  };

  // ================================================================ SHOT 4 · ONE IN SIX → WHERE? → FOUR WAYS → LADDER → CHAPTER SPIN
  const FW = { bx: 470, by: 500, tx: 1180, y0: 210, y1: 720 };
  const CH1 = { x: 560, y: 440, r: 220 };   // the chapter card's cylinder (as ways 2–4)
  const WC = Wy.cards(T, R)[0];             // way 1's card: the ladder icons fly into the tracker, the HUD takes it over at WC.hand
  const S4 = {
    id: 'F.01',
    draw(ctx, t, s) {
      const g = (ph, row) => s.T.G(ph, 0, s.r(row) - .2);
      const a = s.a, f2 = s.r('F.02'), f3 = s.r('F.03'), f4 = s.r('F.04'), f5 = s.r('F.05');
      const kz = 1 + .03 * sineIO(span(t, a, f5 + 3));
      K.zoomed({ k: kz, e: 960 - 960 * kz, f: 540 - 540 * kz }, () => {
        K.dusk(ctx, t, { glow: [W * .45, H * .45] });
        // cylinder path: left (F.01) → centre (F.02) → parked left small (F.03–F.04) → centre big (F.05 spin)
        const p2 = quartIO(span(t, f2 - .1, f2 + .8)), p3 = quartIO(span(t, f3 - .1, f3 + .7)), p5 = quartIO(span(t, f5 - .45, f5 + .35));
        const cx = lerp(lerp(lerp(560, 960, p2), 165, p3), CH1.x, p5), cy = lerp(lerp(lerp(500, 470, p2), FW.by, p3), CH1.y, p5), cr = lerp(lerp(lerp(210, 230, p2), 60, p3), CH1.r, p5);
        const ro = rot(t), spinT = g('turning', 'F.05') - .2, sp = Y.spin(t, spinT, { from: rot(spinT - .22).a, turns: 1.5, dur: 1.7, ant: .22 });
        const rr = t < spinT - .22 ? ro.a : sp.a, vv = t < spinT - .22 ? ro.v : sp.v;
        const hidden = t > f2 - .05;
        K.scr(ctx, (c) => {
          c.fillStyle = K.rad(c, cx - cr * .4, cy - cr * .6, cr * 3.4, [[0, rgba('#9fb0f0', .1)], [1, rgba('#9fb0f0', 0)]]); c.fillRect(cx - cr * 3.4, cy - cr * 3.4, cr * 6.8, cr * 6.8);
          const q2 = span(t, g('where', 'F.02') - .3, g('where', 'F.02') + .4) * (1 - span(t, f3 - .1, f3 + .3));
          Y.cylinder(c, t, cx, cy, cr, { rot: rr, spd: vv, loaded: 0, hidden, glow: .8 + .4 * bump(t, g('one', 'F.01'), .9), mark: q2 > 0 ? ['?', '?', '?', '?', '?', '?'] : null, markCol: Array(6).fill(rgba(P.cream, q2)) });
          // F.01: 1 IN 6 under, the plan small on the right, a dotted line with ? from the chamber to the plan
          const o1 = span(t, f2 - .2, f2 + .35);
          B.T(c, '1 IN 6', 560, 780, 30, span(t, a + .5, a + 1.0), o1, { align: 'center', spacing: .2 });
          const pl = span(t, a + .55, a + 1.5) * (1 - o1); if (pl > 0) X.plan(c, t, { x: 1420, y: 500, s: .42 * (.6 + .4 * expoOut(pl)), u: pl, lit: 0 });
          if (pl > 0) { const [hx, hy] = Y.chamberAt(cx, cy, cr, rr, 0), d = expoOut(span(t, g('leave', 'F.01') - .3, g('empty', 'F.01') + .2)) * (1 - o1);
            c.save(); c.strokeStyle = rgba('#ff8aa0', .8); c.lineWidth = 3; c.setLineDash([6, 12]); K.strokeIn(c, [[hx + 20, hy], [lerp(hx, 1260, .5), hy - 140], [1260, 470]], d); c.restore();
            B.T(c, '?', lerp(hx, 1260, .5), hy - 160, 90, span(t, g('empty', 'F.01') - .2, g('empty', 'F.01') + .3), o1, { serif: true, align: 'center' });
            B.T(c, 'A WHOLE STREET', 1420, 790, 24, span(t, g('street', 'F.01') - .2, g('street', 'F.01') + .3), o1, { align: 'center', col: INK.sub, spacing: .2 }); }
          B.T(c, 'WHERE?', 960, 800, 40, span(t, g('where', 'F.02') - .1, g('where', 'F.02') + .45), span(t, f3 - .2, f3 + .2), { align: 'center', spacing: .2 });
        });
        // F.03 ONE BULLET, FOUR WAYS (own layout above the subtitle band) → F.04 the ladder
        const w3 = span(t, f3 + .05, f3 + 2.2), lad = quartIO(span(t, f4 - .15, f4 + .9)), w5 = span(t, f5 - .5, f5 + .1);
        if (w3 > 0 && w5 < 1) K.scr(ctx, (c) => {
          const bx = lerp(cx + cr * .6, FW.bx, expoOut(span(w3, 0, .3))), bAway = quartIO(span(t, f4 - .1, f4 + .6));
          Y.bulletSide(c, lerp(bx, 165, bAway), FW.by, lerp(.9, .4, bAway) * expoOut(span(w3, 0, .25)), { a: 1 - bAway });
          B.T(c, 'ONE BULLET, FOUR WAYS', 260, 150, 26, span(t, f3 + .1, f3 + .6), span(t, f4 - .2, f4 + .2), { col: INK.sub, spacing: .22 });
          B.T(c, 'WHAT HAS TO GO WRONG', 340, 150, 26, span(t, f4 + .2, f4 + .7), w5, { col: INK.sub, spacing: .22 });
          X.WAYS.forEach(([wn, name], i) => {
            const ai = span(w3, .15 + i * .1, .45 + i * .1); if (ai <= 0) return;
            const ty0 = lerp(FW.y0, FW.y1, i / 3), ly = 250 + i * 140, bw = lerp(760, 70, i / 3) * expoOut(span(lad, .1 + i * .08, .7 + i * .08)) * (1 - expoIn(w5));
            // the line from the bullet to the way retracts as the ladder forms
            c.save(); c.strokeStyle = rgba('#b8c4f0', .6); c.lineWidth = 3; c.lineCap = 'round'; K.strokeIn(c, [[FW.bx + 100, FW.by], [FW.bx + 260, FW.by], [FW.tx - 200, ty0], [FW.tx - 104, ty0]], expoOut(ai) * (1 - bAway)); c.restore();
            const lx = lerp(FW.tx, 340 + Math.max(8, bw) + 28, lad), lyy = lerp(ty0, ly + 30, lad);
            B.T(c, wn, lerp(FW.tx, 340, lad), lerp(ty0 - 6, ly - 16, lad), 22, ai, w5, { col: Wy.WAY[i].col, spacing: .12 });
            // the way's signature icon: beside the label (F.03), left of its bar (F.04), then it flies into the tracker (F.05, drawn below)
            if (t < WC.tIn) Wy.icon(c, t, i, lerp(FW.tx - 58, 290, lad), lerp(ty0 + 8, ly + 20, lad), lerp(64, 54, lad), { a: expoOut(ai) });
            B.T(c, name, lx, lyy + lerp(30, 0, lad), lerp(34, 26, lad), ai, w5, { spacing: .08 });
            if (lad > 0 && bw > 1) { c.fillStyle = rgba(Wy.WAY[i].col, .9); c.beginPath(); c.roundRect(340, ly, Math.max(8, bw), 40, 4); c.fill(); }
            const st = X.STEPS[i]; B.T(c, st, 340 + Math.max(8, bw) + 28, ly + 72, 22, span(lad, .5 + i * .1, .9 + i * .1), w5, { col: INK.sub, spacing: .1 });
          });
        });
        // F.05 the chapter card WAY 1 OF 4 · Loss of control beside the cylinder
        Wy.cardText(ctx, t, 0, WC.txt, WC.txtOut);   // WAY 1 OF 4 · Loss of control (lib/f79_ways.mjs)
      });
      // F.05: the four ladder icons fly into the 4-slot tracker of the chapter card (screen space; the HUD draws it from WC.hand on, same pixels)
      const fu = span(t, WC.tIn, WC.hand);
      if (fu > 0 && t < WC.hand) K.scr(ctx, (c) => {
        const kz = 1 + .03 * sineIO(span(t, s.a, s.r('F.05') + 3)), e0 = 960 - 960 * kz, f0 = 540 - 540 * kz;
        for (let k = 0; k < 4; k++) { const q = quartIO(span(fu, k * .08, .76 + k * .08)), [x1, y1, s1] = Wy.slotXY(k, 1), ly = 250 + k * 140;
          const x = lerp(e0 + 290 * kz, x1, q), y = lerp(f0 + (ly + 20) * kz, y1, q) - Math.sin(Math.PI * q) * 50, sz = lerp(54 * kz / .74, s1, q);
          Wy.slot(c, t, k, x, y, sz, { box: q, cur: k === 0 ? q : 0 }); }
      });
    },
    out: { k: 'iris', c: (t) => topChamber(t), lead: .75, dur: 1.7, pushA: .8, rim: '#ffd0da' },
  };
  // the chamber at 12 o'clock after the chapter spin (screen coords incl. the shot's gentle zoom)
  function topChamber(t) {
    const s = { T, r: (id) => R[id] }, f5 = R['F.05'], spinT = T.G('turning', 0, f5 - .2) - .2, ro = rot(t), sp = Y.spin(t, spinT, { from: rot(spinT - .22).a, turns: 1.5, dur: 1.7, ant: .22 });
    const rr = t < spinT - .22 ? ro.a : sp.a; const i = ((Math.round(-sp.to / (Math.PI / 3)) % 6) + 6) % 6;
    const kz = 1 + .03 * sineIO(span(t, R['F.01'], f5 + 3)); const [hx, hy, hr] = Y.chamberAt(CH1.x, CH1.y, CH1.r, rr, i);
    void s; return [960 + (hx - 960) * kz, 540 + (hy - 540) * kz, hr * kz];
  }
  return [S1, S2, S3, S4];
}
function invQ(y) { y = clamp(y); return y < .5 ? Math.pow(y / 8, .25) : 1 - Math.pow(2 * (1 - y), .25) / 2; }   // inverse of quartIO
