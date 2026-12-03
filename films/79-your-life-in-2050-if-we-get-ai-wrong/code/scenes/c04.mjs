// Film 79 v2 · c04 WAY 2 · BIOWEAPON + SUBSCRIBE 1 (V.01–S.03, BUILDER B1). Plan (docs/shots.md rows, anchors = row ids + fenced words):
// Shot 1 'V.01' EXPL (V.01–V.05) on the night ground: the seal ring of c03 becomes the chapter cylinder (iris), CHAPTER SPIN WAY 2 · BIOWEAPON,
//   the cylinder returns to the HUD · ONE PERSON (pale, alone) draws an arrow, the machine ring follows it exactly (DOES AS IT'S TOLD) ·
//   the ring parks beside the person (A VERY GOOD TUTOR) · the person sinks, the ring rides a row of 100 expert virologists and stops above 94
//   (94 %, SECUREBIO / CAIS, A KNOWLEDGE TEST, NOT LAB WORK) · the chart shrinks to the top, the exact system-card wording rises ·
//   a wall switch flips: HIGH-RISK SAFEGUARDS · ON.  carrier: IRIS through the switch light → Shot 2.
// Shot 2 'V.06' SCENE (V.06–V.11): WAY 2 STREET 2050 `overgrown` (cold grey morning, every window dark): wide · low over the grass in the
//   cracks · WOW V.08 the swing (close, nobody on it) → the camera pulls back and up over the whole empty street (scale) · a germ glyph
//   over the swing, EVERYONE? · the glyph splits into two dot groups (DISPUTED) · the groups become the two ends of the way-2 path along
//   the road: A WAY IT COULD START (ticked) · A SURE ENDING (struck).  carrier: PORTAL through a dark window of the house across → Shot 3.
// Shot 3 'V.12' EXPL (V.12–V.14): the FILTER mesh, requests bounce off it (REFUSES TO COACH) · the mesh clones into four lab dials, each set
//   differently (EACH LAB SETS ITS OWN) · the dials morph into the four ways, WAY 1 + WAY 2 get dashed amber barriers (DESIGNED).
//   carrier: IRIS through the WAY 2 barrier → Shot 4.
// Shot 4 'V.15' MIX: the overgrown street, the dashed barriers over the road, MANDATORY? + an empty box.  carrier: SWEEP (a tree) → Shot 5.
// Shot 5 'S.01' MIX (S.01–S.03) ANCHOR: your street (hook framing) and its people come back one by one (pale outline → present), they walk;
//   SUBSCRIBE under the street.  carrier into c05: IN_C05 (the HUD cylinder grows into the chapter spin WAY 3, scenes/c05.mjs).
// Wow: V.08. Hard accents: the chapter spin (V.01), the switch flip (V.05), the strike (V.11).
import * as K from '../lib/f79_kit.mjs';
import * as B from '../lib/f79v2_b1.mjs';
import { street50, look, resident, peopleSpots } from '../lib/f79_street50.mjs';
import { IN_C05 } from './c05.mjs';
import * as Wy from '../lib/f79_ways.mjs';
const { Y, X } = B;
const { W, H, P, rgba, mixHex, clamp, lerp, span, cam3, aim, camK, project, CARM, AMBER, expoOut, expoIn, quartIO, sineIO } = K;
const { RISK, YOU, REST, INK, PALE } = B;
const HUDCYL = [116, 142, 20];

export default function c04(T, R) {
  const r = (id) => R[id];
  const G = (ph, row, n = 0) => T.G(ph, n, R[row] - .2);

  // ================================================================ SHOT 1 · WAY 2 explainer (V.01–V.05)
  const CY = { x: 560, y: 440, r: 220 };   // the chapter card's cylinder (as ways 1, 3, 4)
  const WC = Wy.cards(T, R)[1];
  const spinT = G('machine', 'V.01') - .1;
  const idle = (t) => .2 * (t - r('V.01'));
  const spinC = r('V.01') + .05;   // the chapter spin starts on the row (with the HUD cylinder); the cylinder still leaves at spinT + 1.55
  const cylRot = (t) => { if (t < spinC - .22) return { a: idle(t), v: .2 }; const s = Y.spin(t, spinC, { from: idle(spinC - .22), turns: 1.5, dur: 1.6, ant: .22 }); return s; };
  const PER = { x: 620, y: 780, h: 300 };   // the one person (feet)
  const ARROW = [[700, 560], [820, 430], [1040, 360], [1260, 390], [1400, 470]];
  const TUT = [960, 520];                   // the ring beside the person (the tutor)
  const ST = { x0: 360, dx: 12, y: 560, n: 100, at: 94 };   // the row of 100 virologists
  const xm = ST.x0 + ST.at * ST.dx - ST.dx / 2;              // the AI model's mark: between 94 and 95
  const SW = { x: 1290, y: 520, s: 1.25 };  // the switch
  const QUOTE = 'we do not have definitive evidence that this model could meaningfully help a novice to create severe biological harm';
  const V01 = {
    id: 'V.01',
    draw(ctx, t, s) {
      const g = (ph, row, n = 0) => s.T.G(ph, n, s.r(row) - .2);
      const a = s.a, v2 = s.r('V.02'), v3 = s.r('V.03'), v4 = s.r('V.04'), v5 = s.r('V.05');
      const kz = 1 + .03 * sineIO(span(t, a, s.b));
      K.zoomed({ k: kz, e: 960 - 960 * kz, f: 520 - 520 * kz }, () => {
        K.dusk(ctx, t, { glow: [W * .5, H * .45] });
        Wy.cardText(ctx, t, 1, WC.txt, WC.txtOut);   // the chapter card WAY 2 OF 4 · Bioweapon (lib/f79_ways.mjs)
        K.scr(ctx, (c) => {
          // --- the chapter cylinder: spins (WAY 2), then glides on an arc into the HUD corner
          const dep = quartIO(span(t, spinT + 1.55, spinT + 2.55));
          if (dep < 1) { const ro = cylRot(t), x = lerp(CY.x, HUDCYL[0], dep), y = lerp(CY.y, HUDCYL[1], dep) - Math.sin(Math.PI * dep) * 90, rr = Math.exp(lerp(Math.log(CY.r), Math.log(HUDCYL[2]), dep));
            Y.cylinder(c, t, x, y, rr, { rot: ro.a, spd: ro.v, loaded: 0, glow: .8 + .4 * K.bump(t, spinC + .3, .9) }); }

          // --- the one person (pale, faceless) rises from the ground line; sinks at V.03
          const pIn = span(t, spinT + 1.45, spinT + 2.2), pOut = span(t, v3 - .25, v3 + .45);
          if (pIn > 0 && pOut < 1) { c.save(); c.beginPath(); c.rect(0, 0, W, PER.y + 4); c.clip();
            const dy = (1 - K.rise(pIn)) * PER.h * 1.1 + expoIn(pOut) * PER.h * 1.15;
            K.figureRaw(c, PER.x, PER.y + dy, PER.h * (1 + .006 * Math.sin(t * 1.3)), { look: .18 + .1 * Math.sin(t * .5) }, B.PALEFIG, false); c.restore();
            c.fillStyle = rgba(PALE, .35 * clamp(pIn * 2) * (1 - pOut)); c.fillRect(PER.x - 160, PER.y + 4, 320, 2); }
          // the person's arrow (amber: the human's will), drawn out of the hand; retracts at V.02
          const arU = expoOut(span(t, spinT + 1.65, spinT + 2.3)), arOut = quartIO(span(t, v2 + .2, v2 + .9));
          if (arU > 0 && arOut < 1) { c.save(); c.strokeStyle = rgba(YOU, .85); c.lineWidth = 4; c.lineCap = 'round'; c.setLineDash([2, 12]);
            const pts = arOut > 0 ? sub(ARROW, arOut, 1) : ARROW; K.strokeIn(c, pts, arOut > 0 ? 1 : arU); c.setLineDash([]); c.restore();
            if (arU > .98 && arOut <= 0) { const p = ARROW[ARROW.length - 1]; c.fillStyle = YOU; c.save(); c.translate(p[0], p[1]); c.rotate(Math.atan2(p[1] - ARROW[3][1], p[0] - ARROW[3][0])); c.beginPath(); c.moveTo(10, 0); c.lineTo(-12, -10); c.lineTo(-12, 10); c.fill(); c.restore(); } }
          // the ring (the machine) leaves the cylinder's place, follows the arrow exactly, parks beside the person (tutor), then rides the row
          const fol = span(t, spinT + 1.85, spinT + 2.85), toTut = quartIO(span(t, g('very', 'V.02') - .5, g('good', 'V.02') + .2));
          const toRow = quartIO(span(t, v3 - .1, v3 + .9)), ride = quartIO(span(t, g('outscored', 'V.03') - .1, g('percent', 'V.03') + .1));
          let rp, ra = span(t, spinT + 1.4, spinT + 1.9);
          if (fol > 0) rp = ptAlong(ARROW, sineIO(fol)); else rp = [lerp(CY.x, ARROW[0][0], expoOut(span(t, spinT + 1.45, spinT + 1.85))), lerp(CY.y, ARROW[0][1], expoOut(span(t, spinT + 1.45, spinT + 1.85)))];
          const arcMix = (p, q, u, h) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u) - Math.sin(Math.PI * u) * h];
          if (toTut > 0) rp = arcMix(ARROW[ARROW.length - 1], TUT, toTut, 60);
          if (toRow > 0) rp = arcMix(TUT, [ST.x0 - 50, ST.y - 70], toRow, 80);
          if (ride > 0) rp = [lerp(ST.x0 - 50, xm, ride), ST.y - 70 - 8 * Math.sin(Math.PI * ride)];
          const chart = chartM(t, s);   // V.04: the whole chart shrinks to the top
          const ringR = 34 * lerp(1, .55, chart.u);
          const RP = [chart.e + rp[0] * chart.k, chart.f + rp[1] * chart.k];
          const rOut = quartIO(span(t, v5 - .4, v5 + .3));
          if (ra > 0 && rOut < 1) { if (fol > 0 && fol < 1) for (let k = 1; k <= 5; k++) { const q = ptAlong(ARROW, sineIO(clamp(fol - k * .035))); K.carmGlow(c, q[0], q[1], 26 - k * 3, .12); }
            K.ring(c, t, RP[0], RP[1], ringR * (1 - rOut) * expoOut(ra), 1); }
          B.T(c, "DOES AS IT'S TOLD", 1400, 560, 28, span(t, g('told', 'V.01') - .1, g('told', 'V.01') + .4), span(t, v2 + .3, v2 + .8), { align: 'center', spacing: .14 });
          // V.02 labels
          const pl = span(t, v3 - .3, v3 + .1);
          B.T(c, 'ONE PERSON', PER.x, 830, 30, span(t, g('one', 'V.02') - .2, g('one', 'V.02') + .3), pl, { align: 'center', spacing: .16 });
          B.T(c, 'WITH A GRUDGE', PER.x, 866, 22, span(t, g('grudge', 'V.02') - .2, g('grudge', 'V.02') + .3), pl, { align: 'center', col: INK.sub, spacing: .16 });
          const tu = span(t, g('tutor', 'V.02') - .35, g('tutor', 'V.02') + .2);
          if (tu > 0 && pl < 1) { c.save(); c.strokeStyle = rgba(PALE, .5 * (1 - pl)); c.lineWidth = 2; c.setLineDash([6, 8]); K.strokeIn(c, [[TUT[0] - 40, TUT[1] - 8], [PER.x + 70, PER.y - PER.h * .78]], expoOut(tu)); c.setLineDash([]); c.restore(); }
          B.T(c, 'A VERY GOOD TUTOR', TUT[0] + 60, TUT[1] + 90, 30, tu, pl, { spacing: .14 });

          // --- V.03 the row of 100 expert virologists (context ink), the AI model's mark (crimson ring) rides over 94 of them
          c.save(); c.translate(chart.e, chart.f); c.scale(chart.k, chart.k);
          const hd = span(t, g('test', 'V.03') - .2, g('test', 'V.03') + .3), chOut = span(t, v5 - .45, v5 + .2);
          B.T(c, 'VIROLOGY CAPABILITIES TEST', ST.x0, 300, 26, hd, span(t, v4 - .4, v4), { col: INK.sub, spacing: .2 });
          B.T(c, 'Practical virus-lab know-how', ST.x0, 380, 64, span(t, g('practical', 'V.03') - .2, g('practical', 'V.03') + .4), chOut, { serif: true });
          const passed = ride * ST.at;
          for (let i = 0; i < ST.n; i++) { const q = span(t, v3 + .5 + i * .009, v3 + .85 + i * .009); if (q <= 0 || chOut >= 1) continue;
            const x = ST.x0 + i * ST.dx, dip = clamp(passed - i) > 0 ? .18 * clamp(passed - i) : 0, h = 64 * expoOut(q) * (1 - dip) * (1 - expoIn(chOut));
            const near = Math.exp(-Math.pow((x - (ST.x0 - 50 + (xm - ST.x0 + 50) * ride)) / 30, 2)) * (ride > 0 && ride < 1 ? 1 : 0);
            c.fillStyle = mixHex(REST, '#a8b0dc', near * .6); c.beginPath(); c.roundRect(x - 3, ST.y - h, 6, h, 3); c.fill(); }
          B.T(c, '100 EXPERT VIROLOGISTS, LOWEST TO HIGHEST SCORE', ST.x0, ST.y + 46, 22, span(t, v3 + 1.4, v3 + 1.9), span(t, v4 - .4, v4), { col: INK.sub, spacing: .14 });
          B.T(c, 'AN AI MODEL', ST.x0 - 50, ST.y - 130, 24, span(t, g('model', 'V.03') - .35, g('model', 'V.03') + .15), span(t, g('outscored', 'V.03') - .2, g('outscored', 'V.03') + .2), { align: 'center', spacing: .16 });
          if (ride > .3 && chOut < 1) { c.strokeStyle = rgba(RISK, .7 * clamp((ride - .3) * 3)); c.lineWidth = 2; c.setLineDash([4, 6]); c.beginPath(); c.moveTo(xm, ST.y - 40); c.lineTo(xm, ST.y + 8); c.stroke(); c.setLineDash([]); }
          B.bigNum(c, '94 %', xm, ST.y - 140, 130, span(t, g('ninety', 'V.03') - .1, g('ninety', 'V.03') + .6) * (1 - chOut), { align: 'center' });
          B.T(c, 'BETTER THAN 94 OF 100 VIROLOGISTS', ST.x0, 700, 32, span(t, g('percent', 'V.03') - .1, g('percent', 'V.03') + .4), span(t, v4 - .4, v4), { spacing: .1 });
          B.T(c, 'A KNOWLEDGE TEST, NOT LAB WORK', ST.x0, 760, 24, span(t, g('compared', 'V.03') - .2, g('compared', 'V.03') + .3), span(t, v4 - .4, v4), { col: '#d6dcf6', spacing: .16 });
          c.restore();
          // sources (rise in, sink out)
          src(c, 'SECUREBIO / CAIS · VIROLOGY CAPABILITIES TEST (VCT) · APRIL 2025 · PREPRINT', span(t, v3 + .8, v3 + 1.3), span(t, v4 - .3, v4 + .1));
          src(c, 'OPENAI · CHATGPT AGENT SYSTEM CARD · 17 JULY 2025', span(t, v4 + .3, v4 + .8), span(t, s.b - .9, s.b - .4));
        });
        // --- V.04 the exact wording (rises line by line), V.05 it moves up-left as the switch comes in
        const qu = span(t, v4 + .05, v4 + 1.6), qm = quartIO(span(t, v5 - .35, v5 + .6));
        if (qu > 0) { const qk = lerp(1, .6, qm); K.zoomed({ k: qk, e: lerp(0, 150 - 300 * qk, qm), f: lerp(0, 300 - 430 * qk, qm) }, () => {
          X.quote(ctx, t, { x: 300, y: 430, w: 1320, size: 56, text: QUOTE, u: qu, who: null }); }); }
        // --- V.05 the switch: slides in from the right edge, anticipates, flips, the amber light comes on
        K.scr(ctx, (c) => {
          const sIn = expoOut(span(t, v5 - .55, v5 + .35)); if (sIn <= 0) return;
          const flipT = g('switched', 'V.05') + .05, on = span(t, flipT, flipT + .22) - .06 * Math.sin(Math.PI * span(t, flipT - .25, flipT));
          const x = lerp(W + 200, SW.x, sIn);
          B.switchFlat(c, x, SW.y, SW.s, on, t);
          B.T(c, 'HIGH-RISK SAFEGUARDS', SW.x, SW.y + 250, 30, span(t, g('high', 'V.05') - .2, g('high', 'V.05') + .3), 0, { align: 'center', spacing: .14 });
          B.stamp(c, 'ON', SW.x + 190, SW.y - 170, span(t, g('anyway', 'V.05') - .15, g('anyway', 'V.05') + .3), { col: YOU, size: 44, rot: -.1 });
        });
      });
    },
    out: { k: 'iris', c: (t) => { const kz = 1 + .03 * sineIO(span(t, R['V.01'], R['V.06'])); const lx = SW.x, ly = SW.y - 104 * SW.s; return [960 + (lx - 960) * kz, 520 + (ly - 520) * kz, 34]; }, lead: .6, dur: 1.4, pushA: .7, rim: '#ffe2a0' },
  };
  // the chart's own transform: identity until V.04, then it shrinks to the top (k .5 about the row)
  function chartM(t, s) { const u = quartIO(span(t, s.r('V.04') - .3, s.r('V.04') + .6)), k = lerp(1, .5, u); return { u, k, e: lerp(0, 960 - 960 * k, u), f: lerp(0, 230 - ST.y * k, u) }; }

  // ================================================================ SHOT 2 · WAY 2 STREET (overgrown) · wow V.08
  const OV = { hour: 8.2, dark: .32 };
  const SWING = [1511, 800];
  const WINP = [1740.8, 430.4, 112, 88];   // the house across: upper-left window (card 2600)
  const camO = (t) => camK(t, [
    [r('V.06') - .8, cam3({ z: -300, y: -150, x: 150 })],
    [r('V.07') - .3, cam3({ z: -130, y: -115, x: 110 })],
    [r('V.07') + 1.0, cam3({ z: 600, y: 200, x: 60 })],
    [r('V.08') - .15, cam3({ z: 690, y: 215, x: 90 })],
    [r('V.08') + 1.15, aim(2600, SWING[0], 830, 2.3, 1100, 540)],
    [r('V.09') - .1, aim(2600, SWING[0], 822, 2.4, 1090, 540)],
    [r('V.09') + 1.7, cam3({ z: -1000, y: -560, x: 0 })],
    [r('V.11') + 1.6, cam3({ z: -900, y: -545, x: 40 })],
    [r('V.12') + .8, cam3({ z: -800, y: -525, x: 80 })],
  ], .8);
  const PATH = [[2600, 960, 1090], [2600, 960, 800], [4200, 960, 690], [7000, 960, 620]];
  const winRect = (t) => { const c = camO(t), p = project(c, 2600, WINP[0], WINP[1]), q = project(c, 2600, WINP[0] + WINP[2], WINP[1] + WINP[3]); return p && q ? [p[0], p[1], q[0] - p[0], q[1] - p[1]] : [1700, 700, 80, 60]; };
  const V06 = {
    id: 'V.06',
    draw(ctx, t, s) {
      const g = (ph, row, n = 0) => s.T.G(ph, n, s.r(row) - .2);
      const cam = camO(t), v9 = s.r('V.09'), v10 = s.r('V.10'), v11 = s.r('V.11');
      // the one light of this street: a pale shaft through the morning haze onto the empty swing (after the grade, card 2600)
      const li = .55 + .45 * sineIO(span(t, s.r('V.08') - .6, s.r('V.08') + .8)) - .3 * sineIO(span(t, v10, v11 + 1));
      B.street2050(ctx, t, cam, 'overgrown', { ...OV, post: (c) => K.card(c, cam, 2600, () => { c.save(); c.globalCompositeOperation = 'lighter';
        const br = li * (.92 + .08 * Math.sin(t * .7)), sx = SWING[0], sy = 916;
        c.fillStyle = K.lin(c, sx - 300, 300, sx, sy, [[0, rgba('#c8d4ff', 0)], [.65, rgba('#c8d4ff', .018 * br)], [1, rgba('#dfe6ff', .03 * br)]]);
        for (let k = 1; k <= 6; k++) { const wk = k / 6; c.beginPath(); c.moveTo(sx - 335 - 85 * wk, 200); c.lineTo(sx - 335 + 85 * wk, 200); c.lineTo(sx + 130 * wk, sy + 40); c.lineTo(sx - 130 * wk, sy + 40); c.closePath(); c.fill(); }
        c.fillStyle = K.rad(c, sx, sy - 40, 190, [[0, rgba('#dfe6ff', .1 * br)], [1, rgba('#dfe6ff', 0)]]); c.fillRect(sx - 200, sy - 240, 400, 400);
        c.fillStyle = K.rad(c, sx, sy + 150, 220, [[0, rgba('#dfe6ff', .16 * br)], [1, rgba('#dfe6ff', 0)]]); c.save(); c.translate(sx, sy + 150); c.scale(1, .22); c.beginPath(); c.arc(0, 0, 220, 0, 7); c.restore(); c.fill();
        c.restore(); }) });
      K.scr(ctx, (c) => {
        const sw = project(cam, 2600, SWING[0], SWING[1] - 230) || [1500, 300, .5];
        // V.09 the germ glyph over the swing · V.10 it splits into two dot groups · V.11 the groups become the ends of the path
        const gi = span(t, g('germ', 'V.09') - .35, g('germ', 'V.09') + .35), split = quartIO(span(t, g('dispute', 'V.10') - .35, g('dispute', 'V.10') + .6));
        const pts = PATH.map(([Z, u, v]) => project(cam, Z, u, v) || [960, 600, 1]).map((p) => [p[0], p[1]]);
        const toPath = quartIO(span(t, v11 - .1, v11 + .9));
        const gx = sw[0], gy = Math.min(sw[1], 330) - 20 + 6 * Math.sin(t * 1.1);
        if (gi > 0 && split <= 0) germ(c, gx, gy, 46 * expoOut(gi), t, 1);
        if (split > 0) { for (const side of [-1, 1]) { const end = side < 0 ? pts[0] : pts[pts.length - 1];
          const cx0 = gx + side * 300 * split, cy0 = gy + 40 * split, cx = lerp(cx0, end[0], toPath), cy = lerp(cy0, end[1] - (side < 0 ? 40 : 10), toPath);
          for (let k = 0; k < 9; k++) { const an = k * 2.399 + side, rr = (k === 0 ? 0 : 10 + 6 * Math.sqrt(k)) * (1 - split * .15) * lerp(1, .4, toPath);
            c.fillStyle = rgba(RISK, .9); c.beginPath(); c.arc(cx + Math.cos(an + t * .3 * side) * rr, cy + Math.sin(an + t * .3 * side) * rr, lerp(5.5, 4, toPath), 0, 7); c.fill(); } } }
        if (gi > 0 && split < 1) germ(c, gx, gy, 46 * (1 - split), t, 1 - split);
        const ev = span(t, g('everyone', 'V.09') - .35, g('everyone', 'V.09') + .25);
        B.T(c, 'Everyone?', 960, 300, 110, ev, span(t, v10 - .2, v10 + .25), { serif: true, align: 'center' });
        B.T(c, 'DISPUTED', 960, 250, 40, span(t, g('dispute', 'V.10') - .1, g('dispute', 'V.10') + .35), span(t, v11 + .1, v11 + .5), { align: 'center', spacing: .3 });
        // V.11 the way-2 path along the road (crimson, dashed) from near to far
        const pu = span(t, v11 + .3, v11 + 1.6);
        if (pu > 0) { c.save(); c.strokeStyle = rgba(RISK, .9); c.lineWidth = 5; c.lineCap = 'round'; c.setLineDash([16, 14]); K.strokeIn(c, pts, expoOut(pu)); c.setLineDash([]); c.restore(); }
        const st = span(t, g('start', 'V.11') - .3, g('start', 'V.11') + .2), en = span(t, g('sure', 'V.11') - .3, g('sure', 'V.11') + .2);
        const n0 = pts[0], nf = pts[pts.length - 1];
        const lx0 = Math.min(n0[0] + 60, 1300), ly0 = Math.min(n0[1] - 60, 800);
        B.T(c, 'A WAY IT COULD START', lx0, ly0, 30, st, 0, { spacing: .12 });
        B.tick(c, lx0 - 34, ly0 - 12, 1.3, span(t, g('start', 'V.11'), g('start', 'V.11') + .4));
        B.T(c, 'A SURE ENDING', nf[0] + 50, nf[1] - 60, 30, en, 0, { spacing: .12 });
        const sw2 = K.measure('A SURE ENDING', 30, false, 600) * 1.17;
        B.strike(c, [[nf[0] + 40, nf[1] - 70], [nf[0] + 60 + sw2, nf[1] - 70]], span(t, g('ending', 'V.11') - .05, g('ending', 'V.11') + .3), 6);
      });
    },
    out: { k: 'fn', lead: .8, dur: 2.4, fn: (ctx, u, dA, dB, t) => K.portal(ctx, invQ(sineIO(u)), winRect(t), dA, dB) },   // portal on a sine ease (a gentler peak than quart: no lurch)
  };

  // ================================================================ SHOT 3 · FILTERS, DIALS, THE FOUR WAYS (EXPL)
  const MESH = { x: 900, y: 300, w: 120, h: 400 };
  const DX = [420, 780, 1140, 1500], DY = 470, DR = 110, DV = [.9, .3, .62, .15];
  const V12 = {
    id: 'V.12',
    draw(ctx, t, s) {
      const g = (ph, row, n = 0) => s.T.G(ph, n, s.r(row) - .2);
      const a = s.a, v13 = s.r('V.13'), v14 = s.r('V.14');
      const kz = 1 + .03 * sineIO(span(t, a, s.b));
      K.zoomed({ k: kz, e: 960 - 960 * kz, f: 540 - 540 * kz }, () => {
        K.dusk(ctx, t, { glow: [W * .5, H * .45] });
        K.scr(ctx, (c) => {
          const split = quartIO(span(t, v13 - .15, v13 + .85));
          // the FILTER mesh draws in (V.12), then collapses into the four dials (V.13)
          const mIn = span(t, a + .2, a + 1.3), mk = 1 - split;
          if (mIn > 0 && mk > .01) { c.save(); c.translate(MESH.x + MESH.w / 2, MESH.y + MESH.h / 2); c.scale(mk, mk); c.translate(-(MESH.x + MESH.w / 2), -(MESH.y + MESH.h / 2));
            c.strokeStyle = rgba(PALE, .55); c.lineWidth = 2;
            for (let i = 0; i <= 6; i++) { const x = MESH.x + i * MESH.w / 6; K.strokeIn(c, [[x, MESH.y], [x, MESH.y + MESH.h]], expoOut(span(mIn, i * .06, .5 + i * .06))); }
            for (let j = 0; j <= 20; j++) { const y = MESH.y + j * MESH.h / 20; K.strokeIn(c, [[MESH.x, y], [MESH.x + MESH.w, y]], expoOut(span(mIn, .2 + j * .02, .6 + j * .02))); }
            c.restore(); }
          // the germ the requests aim at (behind the mesh)
          const gu = span(t, g('coach', 'V.12') - .4, g('coach', 'V.12') + .2) * (1 - split);
          if (gu > 0) germ(c, 1400, 500, 52 * expoOut(gu), t, 1);
          B.T(c, 'A GERM', 1400, 620, 24, span(t, g('germ', 'V.12') - .25, g('germ', 'V.12') + .2), span(t, v13 - .2, v13 + .2), { align: 'center', col: INK.sub, spacing: .18 });
          // requests (pale arrows) fly at the mesh, flash amber on contact, bounce back
          const shots = [g('filters', 'V.12') - .3, g('refuse', 'V.12') - .2, g('coach', 'V.12') - .1, g('toward', 'V.12') - .2, g('germ', 'V.12') - .15];
          const ys = [390, 500, 610, 450, 560];
          shots.forEach((t0, i) => { const u = t - t0; if (u < 0 || u > 1.6 || split > .3) return; const y = ys[i];
            const hit = .5, x = u < hit ? lerp(330, MESH.x - 18, expoIn(u / hit) * .4 + (u / hit) * .6) : lerp(MESH.x - 18, 420, expoOut((u - hit) / 1.1)), rot = u < hit ? 0 : Math.PI + .25 * Math.sin((u - hit) * 3);
            const al = u < 1.2 ? 1 : 1 - (u - 1.2) / .4;
            c.save(); c.globalAlpha = clamp(al) * clamp(u * 6); c.translate(x, y + (u > hit ? (u - hit) * 30 * (i % 2 ? 1 : -1) : 0)); c.rotate(rot); c.strokeStyle = PALE; c.fillStyle = PALE; c.lineWidth = 4; c.lineCap = 'round';
            c.beginPath(); c.moveTo(-70, 0); c.lineTo(0, 0); c.stroke(); c.beginPath(); c.moveTo(12, 0); c.lineTo(-8, -10); c.lineTo(-8, 10); c.fill(); c.restore();
            const fl = K.bump(t, t0 + hit, .5); if (fl > 0) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = K.rad(c, MESH.x, y, 120, [[0, rgba(AMBER.core, .5 * fl)], [1, rgba(AMBER.body, 0)]]); c.fillRect(MESH.x - 120, y - 120, 240, 240); c.restore(); } });
          B.T(c, 'REQUESTS', 330, 320, 22, span(t, g('filters', 'V.12') - .4, g('filters', 'V.12')), span(t, v13 - .2, v13 + .2), { col: INK.sub, spacing: .2 });
          B.T(c, 'Filters', 960, 220, 72, span(t, g('filters', 'V.12') - .2, g('filters', 'V.12') + .4), span(t, v13 - .1, v13 + .3), { serif: true, align: 'center' });
          B.T(c, 'REFUSE TO COACH', 960, 790, 32, span(t, g('refuse', 'V.12') - .15, g('refuse', 'V.12') + .35), span(t, v13 - .1, v13 + .3), { align: 'center', spacing: .16 });
          // V.13 four lab dials grow out of the mesh; V.14 they morph into the four ways
          const morph = quartIO(span(t, v14 - .15, v14 + .85));
          if (split > 0) DX.forEach((x0, i) => {
            const fx = MESH.x + MESH.w / 2, fy = MESH.y + MESH.h / 2, e = span(split, i * .08, .7 + i * .08), q = quartIO(e);
            const x = lerp(fx, x0, q), y = lerp(fy, DY, q) - Math.sin(Math.PI * q) * 40;
            const set = quartIO(span(t, g('strict', 'V.13') - .45 + i * .12, g('strict', 'V.13') + .45 + i * .12)), v = lerp(.5, DV[i], set);
            // the card the dial becomes
            const cw = lerp(DR * 2, 300, morph), ch = lerp(DR * 2, 230, morph), cr = lerp(DR, 14, morph);
            if (morph > 0) { c.fillStyle = lin2(c, y - ch / 2, y + ch / 2); c.beginPath(); c.roundRect(x - cw / 2, y - ch / 2, cw, ch, cr); c.fill(); c.strokeStyle = rgba(PALE, .4); c.lineWidth = 2; c.stroke(); }
            if (morph < 1) { c.save(); c.translate(x, y); const dk = q * (1 - morph); c.scale(dk, dk); B.dial(c, 0, 0, DR, v, t); c.restore(); }
            B.T(c, `LAB ${'ABCD'[i]}`, x, DY + 160, 24, span(t, g('lab', 'V.13') - .3 + i * .06, g('lab', 'V.13') + .2 + i * .06), span(t, v14 - .3, v14), { align: 'center', col: INK.sub, spacing: .2 });
            // the way inside the card
            const [wn, nm] = X.WAYS[i], dim = i < 2 ? 1 : .5;
            Wy.icon(c, t, i, x, y - 76, 46, { a: span(morph, .5 + i * .06, .9 + i * .06) * dim });
            B.T(c, wn, x, y - 30, 24, span(morph, .5 + i * .06, .9 + i * .06), 0, { align: 'center', col: rgba(Wy.WAY[i].col, dim), spacing: .22 });
            B.T(c, nm, x, y + 16, 26, span(morph, .55 + i * .06, .95 + i * .06), 0, { align: 'center', col: rgba(P.cream, dim), spacing: .08 });
            // WAY 1 + WAY 2: a dashed amber barrier across the card
            if (i < 2) { const bu = expoOut(span(t, g(i === 0 ? 'first' : 'ways', 'V.14') - .3, g(i === 0 ? 'first' : 'ways', 'V.14') + .25)); if (bu > 0) {
              c.save(); c.strokeStyle = YOU; c.lineWidth = 4; c.setLineDash([12, 9]); c.beginPath(); c.roundRect(x - 120, y + 52, 240 * bu, 26, 6); c.stroke(); c.setLineDash([]);
              c.fillStyle = rgba(YOU, .85); if (bu > .95) { c.fillRect(x - 110, y + 78, 8, 22); c.fillRect(x + 102, y + 78, 8, 22); } c.restore(); } }
          });
          B.T(c, 'EACH LAB SETS ITS OWN', 960, 780, 32, span(t, g('decides', 'V.13') - .2, g('decides', 'V.13') + .3), span(t, v14 - .3, v14 + .1), { align: 'center', spacing: .14 });
          B.T(c, 'HOW STRICT', 960, 230, 26, span(t, g('strict', 'V.13') - .3, g('strict', 'V.13') + .2), span(t, v14 - .3, v14 + .1), { align: 'center', col: INK.sub, spacing: .24 });
          // V.14 DESIGNED: a bracket under ways 1 + 2
          const de = span(t, g('designed', 'V.14') - .35, g('designed', 'V.14') + .15);
          if (de > 0) { c.save(); c.strokeStyle = YOU; c.lineWidth = 3; K.strokeIn(c, [[DX[0] - 140, 640], [DX[0] - 140, 662], [DX[1] + 140, 662], [DX[1] + 140, 640]], expoOut(de)); c.restore(); }
          B.T(c, 'DESIGNED', (DX[0] + DX[1]) / 2, 720, 36, de, 0, { align: 'center', spacing: .24 });
          B.T(c, 'THE PROTECTION', (DX[0] + DX[1]) / 2, 290, 24, span(t, g('protection', 'V.14') - .3, g('protection', 'V.14') + .2), 0, { align: 'center', col: INK.sub, spacing: .24 });
        });
      });
    },
    out: { k: 'iris', c: (t) => { const kz = 1 + .03 * sineIO(span(t, R['V.12'], R['V.15'])); return [960 + (DX[1] - 960) * kz, 540 + (DY + 65 - 540) * kz, 40]; }, lead: .45, dur: 1.2, pushA: .5, rim: '#ffe2a0' },
  };

  // ================================================================ SHOT 4 · the street: dashed barriers, MANDATORY?
  const camV = (t) => camK(t, [[r('V.15') - 1, cam3({ z: -240, y: -130, x: 120 })], [r('S.01') + 1, cam3({ z: -100, y: -100, x: 90 })]], .8);
  const BARS = [{ Z: 4200, y: 760, x0: 560, x1: 1360 }, { Z: 2600, y: 1010, x0: 380, x1: 1540 }];
  const V15 = {
    id: 'V.15',
    draw(ctx, t, s) {
      const g = (ph, row, n = 0) => s.T.G(ph, n, s.r(row) - .2);
      const cam = camV(t);
      B.street2050(ctx, t, cam, 'overgrown', { ...OV,
        post: (c) => { BARS.forEach((b, i) => K.card(c, cam, b.Z, () => { const bu = expoOut(span(t, s.a - .4 + i * .15, s.a + .3 + i * .15)), x1 = lerp(b.x0, b.x1, bu);
          c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = K.rad(c, (b.x0 + b.x1) / 2, b.y - 40, 600, [[0, rgba(AMBER.body, .1)], [1, rgba(AMBER.body, 0)]]); c.fillRect(b.x0 - 200, b.y - 340, b.x1 - b.x0 + 400, 600); c.restore();
          c.strokeStyle = YOU; c.lineWidth = 5; c.setLineDash([16, 12]); c.beginPath(); c.roundRect(b.x0, b.y - 60, x1 - b.x0, 24, 6); c.stroke(); c.setLineDash([]);
          c.fillStyle = rgba(YOU, .85); if (bu > .9) { c.fillRect(b.x0 + 16, b.y - 36, 10, 36); c.fillRect(b.x1 - 26, b.y - 36, 10, 36); } })); } });
      K.scr(ctx, (c) => {
        const m = span(t, g('mandatory', 'V.15') - .45, g('mandatory', 'V.15') + .1);
        B.T(c, 'Mandatory?', 900, 300, 96, m, 0, { serif: true, align: 'center' });
        B.boxMark(c, 1190, 270, 1.4, span(t, g('mandatory', 'V.15') - .1, g('mandatory', 'V.15') + .35), P.cream, 0);
      });
    },
    out: { k: 'sweep', dir: -1, lead: .5, dur: 1.1, col: '#0b1030' },
  };

  // ================================================================ SHOT 5 · ANCHOR: your street keeps its people · SUBSCRIBE
  const camS = (t) => camK(t, [[r('S.01') - 1, cam3({ z: -1340, y: -430, x: 20 })], [r('K.01') + 1, cam3({ z: -1150, y: -400, x: 0 })]], .8);
  const NEAR = peopleSpots.map((p, i) => [i, ...p]).filter((p) => p[1] === 2600);
  const back = (t, i) => 1 - span(t, r('S.01') + .5 + i * .42, r('S.01') + 1.7 + i * .42);   // fade value: 1 = gone, 0 = present
  const S01 = {
    id: 'S.01',
    draw(ctx, t, s) {
      const g = (ph, row, n = 0) => s.T.G(ph, n, s.r(row) - .2);
      const cam = camS(t), ret = sineIO(span(t, s.a + .3, g('people', 'S.01') + .2));
      const L = look('empty', 7.4);
      street50(ctx, t, cam, L, { v: 'empty', people: 12, fade: (i) => (NEAR.some((p) => p[0] === i) ? 1 : back(t, i)),
        grade: { desat: lerp(.62, .3, ret), cold: lerp(.42, .14, ret), tint: '#6f80d0' },
        near: (c, tt) => { NEAR.forEach(([i, Z, x, y, h, d]) => { const wx = x + d * 20 * Math.max(0, t - s.a); resident(c, tt, i, wx, y, h, back(t, i), { walk: K.walkPh(t, .5) + i, dir: d }); }); } });
      K.scr(ctx, (c) => {
        const su = span(t, g('subscribe', 'S.03') - .35, g('subscribe', 'S.03') + .15); if (su <= 0) return;
        const e = expoOut(su), w = 330, h = 70, x = 960 - w / 2, y = 790 - h / 2 + (1 - e) * 30;
        c.save(); c.globalAlpha = clamp(su * 2.5); c.fillStyle = rgba('#05071c', .55); c.beginPath(); c.roundRect(x, y, w, h, h / 2); c.fill();
        c.strokeStyle = P.cream; c.lineWidth = 2.5; c.stroke(); c.restore();
        B.T(c, 'SUBSCRIBE', 960, 801, 30, su, 0, { align: 'center', spacing: .24, weight: 700 });
      });
    },
    out: IN_C05,
  };

  return [V01, V06, V12, V15, S01];
}

// ---------------------------------------------------------------- helpers
function invQ(y) { y = clamp(y); return y < .5 ? Math.pow(y / 8, .25) : 1 - Math.pow(2 * (1 - y), .25) / 2; }   // inverse of quartIO
function sub(pts, u0, u1) { const out = []; const n = 24; for (let i = 0; i <= n; i++) out.push(ptAlong(pts, lerp(u0, u1, i / n))); return out; }
function ptAlong(pts, u) { let Lt = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); Lt += d; }
  let rem = Lt * clamp(u); for (let i = 1; i < pts.length; i++) { if (rem <= seg[i - 1]) { const f = seg[i - 1] ? rem / seg[i - 1] : 0; return [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]; } rem -= seg[i - 1]; } return pts[pts.length - 1]; }
function src(c, s, uIn, uOut) { B.T(c, s, 110, 858, 22, uIn, uOut, { col: INK.sub, spacing: .14 }); }
function lin2(c, y0, y1) { return K.lin(c, 0, y0, 0, y1, [[0, '#1c2560'], [1, '#111845']]); }
// a germ as a flat glyph: a crimson ring with knobbed spikes, turning slowly (no close-up, no biology)
function germ(c, x, y, r, t, a = 1) {
  if (r <= 1 || a <= 0) return; c.save(); c.globalAlpha *= a; K.carmGlow(c, x, y, r * 2.4, .22); c.translate(x, y); c.rotate(t * .25);
  c.strokeStyle = RISK; c.fillStyle = RISK; c.lineWidth = Math.max(2, r * .09); c.lineCap = 'round';
  for (let k = 0; k < 10; k++) { const an = k * Math.PI / 5; c.beginPath(); c.moveTo(Math.cos(an) * r, Math.sin(an) * r); c.lineTo(Math.cos(an) * r * 1.38, Math.sin(an) * r * 1.38); c.stroke(); c.beginPath(); c.arc(Math.cos(an) * r * 1.45, Math.sin(an) * r * 1.45, r * .1, 0, 7); c.fill(); }
  c.fillStyle = rgba('#0b1238', .85); c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke();
  c.lineWidth = Math.max(1.5, r * .05); c.beginPath(); c.arc(0, 0, r * .55, 0, 7); c.stroke(); c.restore();
}
