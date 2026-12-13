// Film 96 · c02 LINE 1 · WAGE (A.01–A.08, B1). docs/shots.md rows, docs/BRIEF-builders.md §6.
// S1 'A.01' (pre .35) starts on exactly seamA01: the frontal statement, WAGE written. On "good" the WAGE bar warms blue → gold (THE GOOD
//    VERSION); left: four work blocks FEWER HOURS, you helping a person WORK THAT NEEDS A PERSON.
//    carrier: PORTAL into the WAGE row →
// S2 'A.02' TODAY: your pay stub on the kitchen table under one lamp; FEDERAL INCOME TAX · SOCIAL SECURITY · MEDICARE light on their words
//    (A.02) · the three rows lift off and stack into the U.S. FEDERAL REVENUE block: ≈ 2/3 TAXES ON WORK, RAND 31 AUG 2026 (A.03) · WOW A.04:
//    worker silhouettes hold the block up, cyan discs replace them one by one, the block cracks, stamp HIGHLY VULNERABLE (RAND simulation).
//    carrier: IRIS out of the last cyan disc →
// S3 'A.05' a jobs line runs on calm and flat: NO BROAD A.I. EFFECT ON JOBS SO FAR (CRS, 18 NOV 2026) · it becomes a ruler, three new gold
//    lines are drawn above it: LINES THAT DON'T DEPEND ON WORK (A.06) · they stack toward ENOUGH TO LIVE WELL, a gap stays, ? (A.07)
//    carrier: PULL (the whole picture shrinks into the YOUR ACCOUNT row of the statement) →
// S4 'A.08' the statement: the second slot glows (lineTwo, lib/f96_b1.mjs; c03 S1 continues the same picture at B.01, no visible cut).
import * as K from '../lib/f96_kit.mjs';
import { seamA01 } from '../lib/f87_seams.mjs';
import { glowLine, cutPts, qbez, ptOn, enoughLine, ask, workers, lineTwo, push, pushK, pushC } from '../lib/f96_b1.mjs';
const { P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, bump, T, big, caps, GOLD, BLUE, CYAN, PAPER, INK, STMT } = K;
const G = K.stmtGeom(STMT), WARM = .6;
const rect = (r) => [r.x, r.y, r.w, r.h], GR = [STMT.x - G.h * 8 / 9, G.y, G.h * 16 / 9, G.h];

// S2 layout
const STUB = { x: 560, y: 450, w: 540 }, BLK = { x: 1040, y: 236, w: 760, h: 156 }, WK = { x0: 1110, y: 650, n: 7, gap: 96, h: 124 };
const wkDisc = (i) => [WK.x0 + i * WK.gap, WK.y - WK.h * .55];
function inkBar(ctx, r, f, a = 1) { if (!r || f <= 0) return; const w = r.w * .3 * f, h = r.h * .3; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rgba(PAPER.ink, .75); ctx.beginPath(); ctx.roundRect(r.x + r.w - 14 - w, r.y + r.h * .36, w, h, h / 2); ctx.fill(); ctx.restore(); }
function kitchen(ctx, t) {
  ctx.fillStyle = K.lin(ctx, 0, 0, 0, 1080, [[0, P.night0], [.62, '#0c1440'], [1, '#070a22']]); ctx.fillRect(-1920, -1080, 5760, 3240);
  // table top
  ctx.fillStyle = K.lin(ctx, 0, 640, 0, 1080, [[0, '#1a2353'], [1, '#0b1030']]); ctx.beginPath(); ctx.moveTo(-200, 1180); ctx.lineTo(80, 650); ctx.lineTo(1840, 650); ctx.lineTo(2120, 1180); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(P.halo0, .12); ctx.fillRect(80, 648, 1760, 3);
  // the lamp: a shade from above, its cone on the stub
  const fl = .92 + .04 * Math.sin(t * 1.3) + .02 * Math.sin(t * 3.7);
  K.lightCone(ctx, STUB.x, 760, 420, .85 * fl);
  ctx.fillStyle = '#10173f'; ctx.beginPath(); ctx.moveTo(STUB.x - 70, 120); ctx.lineTo(STUB.x + 70, 120); ctx.lineTo(STUB.x + 40, 72); ctx.lineTo(STUB.x - 40, 72); ctx.closePath(); ctx.fill();
  ctx.fillRect(STUB.x - 2, -40, 4, 112);
  K.halo(ctx, STUB.x, 124, 120, .6 * fl, P.halo0, P.core0);
}

export default async function c02(Tm, R) {
  // ================================================================ S1 THE GOOD VERSION
  const S1 = { id: 'A.01', pre: .35, out: { k: 'iris', lead: .6, dur: 1.6, c: [G.rows.wage.bx + G.rows.wage.bw * .34, G.rows.wage.by + G.rows.wage.bh / 2, 18] },
    draw(ctx, t, s) {
      const tG = s.w('good'), tWa = s.w('wage'), tF = s.w('fewer'), tWo = s.w('work that'), tPe = s.w('person');
      if (t < s.a + .02) { seamA01(ctx, t); return; }
      const L = K.linesAt('wage', { warm: .2 });
      L.wage.warm = lerp(.2, WARM, sineIO(span(t, tG - .2, tWa + .9)));
      L.wage.hi = .65 * span(t, tWa - .3, tWa + .4) * (1 - span(t, tPe + .2, tPe + 1));
      L.wage.edge = .7 * bump(t, tWa - .1, 1.6);
      K.stmtBack(ctx, t);
      K.stmtHome(ctx, t, { lines: L, enough: 1 });
      const out = 1 - span(t, s.b - .6, s.b - .1);
      big(ctx, [['The ', 0], ['good', .9], [' version', 0]], 150, 290, 84, span(t, tG - .2, tG + .35) * out);
      // four work blocks: a shorter week (wage colour, warm)
      const col = K.LINECOL.wage(WARM);
      for (let i = 0; i < 4; i++) {
        const u = expoOut(span(t, tF - .4 + i * .08, tF + .15 + i * .08)); if (u <= 0) continue;
        const x = 150 + i * 116, y = 372 + (1 - u) * 26;
        ctx.save(); ctx.globalAlpha *= u * out; ctx.fillStyle = K.lin(ctx, x, 0, x + 100, 0, [[0, col.deep], [1, col.base]]); ctx.beginPath(); ctx.roundRect(x, y, 100, 50, 9); ctx.fill();
        ctx.fillStyle = rgba(col.lit, .5); ctx.fillRect(x + 12, y + 12, 76, 5); ctx.restore();
      }
      caps(ctx, 'FEWER HOURS', 152, 466, span(t, tF - .05, tF + .45) * out, { size: 22, col: col.lit });
      // you helping a person (the work that needs a person)
      const fu = expoOut(span(t, tWo - .45, tWo + .4));
      if (fu > 0) {
        ctx.save(); ctx.globalAlpha *= fu * out;
        K.halo(ctx, 330, 650, 230, .32, P.halo0, P.core1);
        ctx.fillStyle = rgba('#0c1238', .8); ctx.beginPath(); ctx.ellipse(330, 742, 200, 14, 0, 0, 7); ctx.fill();
        K.person(ctx, 400, 740 + K.drift(t, .5, 3), 170, { dir: -1, long: true, look: .2 });
        K.du(ctx, 268, 740 + K.drift(t, .5, 7), 184, { pose: 'reach', dir: 1, look: .3, armR: [lerp(.6, 1.35, sineIO(span(t, tWo, tPe + .5))), lerp(1.2, 1.75, sineIO(span(t, tWo, tPe + .5)))] });
        ctx.restore();
      }
      caps(ctx, 'WORK THAT NEEDS A PERSON', 152, 810, span(t, tPe - .2, tPe + .35) * out, { size: 22, col: P.halo0 });
    } };

  // ================================================================ S2 TODAY: the pay stub, taxes on work, highly vulnerable
  const S2 = { id: 'A.02', out: { k: 'iris', lead: .55, dur: 1.5, c: (t, h) => pushC([...wkDisc(WK.n - 1), 22], pushK(t, h)) },
    draw(ctx, t, s) {
      const tSt = s.w('pay stub'), tIn = s.w('income'), tSo = s.w('Social'), tMe = s.w('Medicare'), tTx = s.w('Taxes on'), tTw = s.w('two-thirds'), tCo = s.w('collects');
      const tSim = s.w('simulations'), tHi = s.w('highly'), tRe = s.w('replaces'), tWk = s.w('workers');
      push(ctx, t, s);
      kitchen(ctx, t);
      // the stub
      const lift = (k) => span(t, tTx - .2 + k * .16, tTx + .9 + k * .16);   // row k leaves the stub
      const dim = 1 - .55 * span(t, tSim - .3, tSim + .6);
      const hi = [span(t, tIn - .1, tIn + .35), span(t, tSo - .1, tSo + .35), span(t, tMe - .1, tMe + .35)];
      const o = { ...STUB, rot: -.025, u: span(t, s.a - .3, s.a + .6), a: dim, head: 'PAY STUB · TODAY', sub: 'YOUR PAYCHECK',
        rows: [['GROSS PAY', ''], ['FEDERAL INCOME TAX', '', hi[0] * (1 - lift(0))], ['SOCIAL SECURITY', '', hi[1] * (1 - lift(1))], ['MEDICARE', '', hi[2] * (1 - lift(2))], ['NET PAY', '']] };
      const r = K.paper(ctx, t, o);
      ctx.save(); ctx.globalAlpha *= dim; inkBar(ctx, r.rows[0], 1); inkBar(ctx, r.rows[1], .42); inkBar(ctx, r.rows[2], .3); inkBar(ctx, r.rows[3], .14); inkBar(ctx, r.rows[4], .62); ctx.restore();
      // the revenue block (two thirds = taxes on work)
      const bu = span(t, tTx - .3, tTx + .4);
      const nRep = clamp((t - tSim - .5) / (tWk + .3 - tSim - .5)) * WK.n;   // how many workers have been replaced (fractional)
      const crack = clamp(nRep / WK.n), sag = .012 * expoOut(crack);
      if (bu > 0) {
        const { x, y, w, h } = BLK, w2 = w * 2 / 3;
        ctx.save(); ctx.globalAlpha *= bu;
        caps(ctx, 'U.S. FEDERAL REVENUE', x, y - 22, 1, { size: 20 });
        ctx.strokeStyle = rgba('#a9b2d8', .35); ctx.setLineDash([8, 8]); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.stroke(); ctx.setLineDash([]);
        ctx.translate(x, y + h); ctx.rotate(sag); ctx.translate(-x, -(y + h));
        // three bands, each lands from its stub row
        for (let k = 0; k < 3; k++) {
          const u = sineIO(lift(k)), sr = r.rows[k + 1] || { x: STUB.x - 240, y: STUB.y, w: 480, h: 30 };
          const bx = lerp(sr.x, x, u), by = lerp(sr.y, y + 6 + k * (h - 12) / 3, u), bw = lerp(sr.w, w2, u), bh = lerp(sr.h, (h - 12) / 3 - 4, u);
          if (u <= 0) continue;
          ctx.fillStyle = K.lin(ctx, bx, 0, bx + bw, 0, [[0, mixHex(BLUE.deep, BLUE.base, .5 + k * .15)], [1, mixHex(BLUE.base, BLUE.lit, .3 + k * .2)]]);
          ctx.globalAlpha = bu * (1 - .35 * crack);
          ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 6); ctx.fill(); ctx.globalAlpha = bu;
          if (u > .85) T(ctx, ['INCOME TAX', 'SOCIAL SECURITY', 'MEDICARE'][k], bx + 18, by + bh * .68, { size: 17, weight: 600, col: rgba(BLUE.core, .85), spacing: .14, a: span(u, .85, 1) * (1 - crack * .5) });
        }
        // the crack: a jagged line of cyan light through the block, longer with every worker replaced
        if (crack > 0) {
          const pts = [[x + w2 * .55, y - 4], [x + w2 * .5, y + h * .22], [x + w2 * .6, y + h * .4], [x + w2 * .47, y + h * .62], [x + w2 * .56, y + h * .8], [x + w2 * .5, y + h + 4]];
          const c = cutPts(pts, crack);
          ctx.save(); ctx.lineJoin = 'round'; ctx.strokeStyle = P.night0; ctx.lineWidth = 9; ctx.beginPath(); c.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke(); ctx.restore();
          glowLine(ctx, c, CYAN.body, 2.2, .8);
          const br = [[x + w2 * .6, y + h * .4], [x + w2 * .74, y + h * .3], [x + w2 * .8, y + h * .45]], bc = cutPts(br, span(crack, .45, .9));
          if (bc.length > 1) { ctx.save(); ctx.strokeStyle = P.night0; ctx.lineWidth = 6; ctx.beginPath(); bc.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke(); ctx.restore(); glowLine(ctx, bc, CYAN.body, 1.6, .7); }
        }
        ctx.restore();
        caps(ctx, 'TAXES ON WORK', x, y + h + 40, span(t, tTw - .1, tTw + .45), { size: 24, col: BLUE.lit });
        big(ctx, '≈ 2/3', x + 260, y + h + 46, 58, span(t, tTw - .1, tTw + .45));
        caps(ctx, 'OF WHAT THE U.S. GOVERNMENT COLLECTS', x, y + h + 80, span(t, tCo - .3, tCo + .3) * (1 - span(t, tSim - .4, tSim)), { size: 18 });
      }
      K.source(ctx, 'RAND · PRICE & WENGER, PE-A4392-3 · 31 AUG 2026', span(t, tTw, tTw + .6) * (1 - span(t, tSim - .3, tSim)));
      // WOW A.04: workers hold the block; cyan discs replace them one by one
      const wu = span(t, tSim - .3, tSim + .5);
      if (wu > 0) {
        const rep = []; for (let i = 0; i < WK.n; i++) rep.push(clamp(nRep - i));
        ctx.save(); ctx.globalAlpha *= expoOut(wu);
        ctx.fillStyle = rgba('#0b1030', .6); ctx.fillRect(WK.x0 - 70, WK.y, WK.gap * (WK.n - 1) + 140, 3);
        workers(ctx, t, WK.x0, WK.y, WK.n, WK.gap, WK.h, { replace: rep, pose: 'lift' });
        ctx.restore();
        K.stamp(ctx, 'HIGHLY VULNERABLE', BLK.x + BLK.w * .5, BLK.y + BLK.h * .5, span(t, tHi - .05, tHi + .4), { col: P.cream, size: 44, rot: -.07 });
        K.source(ctx, 'RAND SIMULATION · PRICE & SURESH, RR-A4980-1 · 25 AUG 2026', span(t, tSim, tSim + .6));
        caps(ctx, 'A.I. THAT REPLACES WORKERS', WK.x0 - 40, WK.y + 54, span(t, tRe - .1, tRe + .4), { size: 20, col: CYAN.body });
      }
    } };

  // ================================================================ S3 no broad effect yet · lines that don't depend on work · a gap
  const LN = (() => { const r = K.prng(9621), o = []; for (let i = 0; i <= 60; i++) o.push([160 + i * 19.5, 560 + (r() - .5) * 7 + 2 * Math.sin(i * .7)]); return o; })();
  const NEW = [[240, GOLD], [170, K.STEM], [300, GOLD]];
  const S3 = { id: 'A.05', out: { k: 'pull', lead: .65, dur: 1.5, win: GR, radius: 10 },
    draw(ctx, t, s) {
      const tNo = s.w('no broad'), tJo = s.w('jobs'), tBu = s.w('build'), tLi = s.w('lines'), tDe = s.w('depend'), tCd = s.w('Could'), tAd = s.w('add up'), tLf = s.w('life');
      push(ctx, t, s);
      K.ground(ctx, t, { glow: [760, 560, 900, .3], seed: 21 });
      K.dust(ctx, 921, 80, 960, 520, 820, 330, t, .55);
      // the jobs line, calm and flat, drawn in from the iris
      const lu = sineIO(span(t, s.a - .4, tJo + .2));
      const ruler = span(t, tBu - .3, tBu + .6);
      glowLine(ctx, cutPts(LN.map(([x, y]) => [x, lerp(y, 560, ruler)]), lu), mixHex(BLUE.lit, '#cfd8f5', ruler), 4, 1);
      if (lu < 1) { const p = ptOn(LN, lu); K.halo(ctx, p[0], p[1], 50, .6, BLUE.base, BLUE.core); }
      caps(ctx, 'JOBS', 160, 610, span(t, s.a, s.a + .6) * (1 - ruler), { size: 20, col: BLUE.lit });
      const noA = span(t, tNo - .1, tNo + .45) * (1 - span(t, tBu - .6, tBu - .1));
      caps(ctx, 'NO BROAD A.I. EFFECT ON JOBS SO FAR', 160, 470, noA, { size: 34, col: P.cream, spacing: .12 });
      K.source(ctx, 'CONGRESSIONAL RESEARCH SERVICE (CRS) · R49520 · 18 NOV 2026', span(t, tNo, tNo + .6) * (1 - span(t, tBu - .6, tBu - .1)));
      // the ruler: ticks
      for (let i = 0; i <= 20; i++) { const k = span(t, tBu - .3 + i * .03, tBu + .2 + i * .03); if (k <= 0) continue; const x = 160 + i * 58.5; ctx.fillStyle = rgba('#cfd8f5', .6 * k); ctx.fillRect(x - 1, 560 - (i % 5 ? 10 : 18) * expoOut(k), 2, (i % 5 ? 10 : 18) * expoOut(k)); }
      // three new lines above it, then they stack end to end toward ENOUGH TO LIVE WELL
      const st = quartIO(span(t, tAd - .5, tAd + .7)), EX = 1250;
      let x0 = 160;
      NEW.forEach(([w, col], i) => {
        const u = expoOut(span(t, tLi - .15 + i * .2, tLi + .7 + i * .2)); if (u <= 0) { x0 += w; return; }
        const yA = 490 - i * 62, yB = 470, xA = 160, xB = x0, x = lerp(xA, xB, st), y = lerp(yA, yB, st);
        ctx.save(); K.halo(ctx, x + w * u, y + 11, 50, .4 * u, col.base, col.lit);
        ctx.fillStyle = K.lin(ctx, x, 0, x + w, 0, [[0, mixHex(col.deep, col.base, .6)], [1, col.lit]]); ctx.beginPath(); ctx.roundRect(x, y, Math.max(22, w * u), 22, 11); ctx.fill(); ctx.restore();
        x0 += w;
      });
      caps(ctx, "LINES THAT DON'T DEPEND ON WORK", 160, 300, span(t, tDe - .3, tDe + .3) * (1 - span(t, tAd - .4, tAd)), { size: 24, col: GOLD.lit });
      enoughLine(ctx, EX, 380, 540, span(t, tCd - .3, tCd + .6));
      // the gap and its question
      const gu = span(t, tAd + .3, tAd + 1);
      if (gu > 0) { ctx.save(); ctx.globalAlpha *= gu * (.5 + .2 * Math.sin(t * 2)); ctx.strokeStyle = rgba(GOLD.lit, .7); ctx.setLineDash([8, 8]); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(870, 470, EX - 880, 22, 11); ctx.stroke(); ctx.restore(); }
      ask(ctx, t, (870 + EX) / 2, 440, 96, span(t, tLf - .2, tLf + .35));
    } };

  // ================================================================ S4 the next line already exists (c03 S1 continues this picture)
  const S4 = { id: 'A.08', out: { k: 'cut' }, draw(ctx, t, s) { lineTwo(ctx, t, s); } };
  return [S1, S2, S3, S4];
}
