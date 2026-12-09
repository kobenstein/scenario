// Film 90 · c05 WHAT THEY SAW (rows 3.01–3.20, B2). Starts on the mid-roll-2 cut (the closed report cover of 2.34, same place, same size).
// S1 '3.01' THE REPORT opens: ANTHROPIC · "When AI builds itself" · JUNE 2026; on its first page a figure: a dark screen with code blocks
//    carrier: PORTAL into that figure →
// S2 '3.02' THE LAB SCREEN: five blocks of new code, four written by a cyan cursor (and a bit of the fifth): MORE THAN 4/5 · AS OF MAY 2026 ·
//    3.03 the four cyan blocks lift out and become a disc that builds the rings of a bigger disc (BUILDING THEIR SUCCESSORS)
//    carrier: the new disc glides into its place in the lab (pixel-matched cut) →
// S3 '3.04' THE INCIDENT: the disc in a sealed glass room · 3.05 a cable to THE REAL INTERNET · 3.06 the rigged package reaches 15 REAL
//    COMPUTERS · 3.07 its own notes: "NOT okay" · 3.08 the screens say 2026 → STAGED · 3.09* a cyan frame drawn round the real world: TEST
//    carrier: PULL (the whole scene becomes the figure of the incident report) →
// S4 '3.10' THE INCIDENT REPORT: where the lab put the blame (TEST SETUP long · THE MACHINE short) · 3.11 the report steps aside: OPENAI's box,
//    small discs slip through its wall                                carrier: the escaping discs become the race (match move, cut) →
// S5 '3.12' THE RACE: levers for TIME · 3.13 one pulls · 3.14 the others pass · 3.15 one bar drops across all lanes
//    carrier: the bar turns and lies down (cut, pixel-matched) →
// S6 '3.16' THE BAR: the quote (people OUTSIDE AI companies) · 3.17* your hand takes the bar next to the builders: IN COMMON · 3.18–3.20 the
//    quiet SUBSCRIBE mark                                             carrier: the bar shrinks into the one line of the speech page (c06) →
import * as K from '../lib/f90_kit.mjs';
import * as B from '../lib/f90_b2.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, back, bump, big, caps, capsW, measure, T, GOLD, STEEL, CYAN, NIGHT, INK, PAPER, drift } = K;
const { say, gnd } = B;
const LCY = { core: CYAN.core, lit: CYAN.core, base: CYAN.body, shade: CYAN.deep };

// ---------------------------------------------------------------- shared pieces
export const DISC = [560, 545, 62];                 // the model in the lab (S2 end = S3 start)
const LY = [330, 470, 610], LX0 = 200, LX1 = 1720;  // race lanes (S4 end = S5 start)
const laneX = (p) => lerp(LX0, LX1, p);
function raceDiscs(ctx, t, pos, o = {}) {           // lanes (alpha o.lines) + the three discs with their trails
  const out = [], la = o.lines ?? 1;
  if (la > 0) { ctx.save(); ctx.globalAlpha *= la; ctx.strokeStyle = rgba(STEEL.base, .22); ctx.lineWidth = 2; ctx.setLineDash([18, 16]); ctx.lineDashOffset = -t * 40;
    for (let i = 0; i < 4; i++) { const y = 260 + i * 140; ctx.beginPath(); ctx.moveTo(LX0 - 60, y); ctx.lineTo(LX0 - 60 + (LX1 - LX0 + 160) * (o.draw ?? 1), y); ctx.stroke(); } ctx.setLineDash([]); ctx.restore(); }
  for (let i = 0; i < 3; i++) {
    const px = laneX(pos[i]), py = LY[i] + drift(t, 3, i * 3), dim = o.dim?.[i] ?? 0, tr = o.trail?.[i] ?? 1;
    if (tr > 0 && !o.noDiscs) { ctx.fillStyle = K.lin(ctx, px - 220, 0, px, 0, [[0, rgba(CYAN.deep, 0)], [1, rgba(CYAN.body, .22 * tr)]]); ctx.fillRect(px - 220, py - 17, 186, 34); }
    if (!o.noDiscs) K.machine(ctx, px, py, 34, t, { think: .3, a: 1 - .45 * dim });
    out.push([px, py]);
  }
  return out;
}

export default async function c05(Tm, R) {
  B.setR(R);
  // the mid-roll cut: the question's last word + .3 s (audio/README "Mid-Roll-Zeitpunkte")
  const before = Tm.words.filter((w) => w.s < R['3.01'] - .01), mr2 = before[before.length - 1].e + .3;

  // ================================================================ S1 the report opens
  const S1 = { id: '3.01', pre: Math.max(0, R['3.01'] - mr2),
    out: { k: 'portal', lead: .5, dur: 1.1, win: () => S1.fig || [810, 360, 300, 160], radius: 6 },
    draw(ctx, t, s) {
      const t0 = s.r('3.01'), op = sineIO(span(t, t0 - .2, t0 + 1.0)), z = 1 + .06 * sineIO(span(t, s.a, s.b + .6));
      gnd(ctx, t, { glow: [960, 430, 900, .5] });
      const cam = { z, fx: 960, fy: 470 };
      K.view(ctx, cam, 1, () => {
        const r = K.report(ctx, t, { open: op, org: 'ANTHROPIC', title: 'When AI builds itself', date: 'JUNE 2026' });
        const [px, py, pw] = r.page, cu = span(op, .55, .95);
        if (cu > 0) {
          ctx.save(); ctx.globalAlpha *= cu;
          T(ctx, 'WHEN AI BUILDS ITSELF', px + 40, py + 64, { size: 17, weight: 600, col: PAPER.ink2, spacing: .16 });
          ctx.fillStyle = rgba(PAPER.ink, .45); ctx.fillRect(px + 40, py + 80, pw - 80, 2);
          const f = [px + 40, py + 120, pw - 80, 168];   // the figure: a dark screen with five code blocks (4 cyan, 1 cream)
          ctx.fillStyle = NIGHT.a; ctx.beginPath(); ctx.roundRect(...f, 6); ctx.fill();
          for (let b = 0; b < 5; b++) for (let l = 0; l < 6; l++) { ctx.fillStyle = b === 0 ? rgba(P.cream, .7) : rgba(CYAN.body, .8); ctx.fillRect(f[0] + 18 + b * 54, f[1] + 30 + l * 20, 40 * (l % 3 === 2 ? .6 : 1), 7); }
          const gl = span(t, s.w('answer') - .3, s.w('answer') + .4); if (gl > 0) K.halo(ctx, f[0] + f[2] / 2, f[1] + f[3] / 2, 260, .25 * gl, CYAN.body, CYAN.core);
          ctx.restore();
          const p = K.viewPt(cam, 1, f[0], f[1]), q = K.viewPt(cam, 1, f[0] + f[2], f[1] + f[3]); S1.fig = [p[0], p[1], q[0] - p[0], q[1] - p[1]];
        }
      });
      K.source(ctx, 'SOURCE: ANTHROPIC, "WHEN AI BUILDS ITSELF", JUNE 4, 2026', span(t, t0 + .3, t0 + .9));
    } };

  // ================================================================ S2 the lab screen → the successors
  const SC = { x: 300, y: 110, w: 1320, h: 450 }, BX = (b) => SC.x + 110 + b * 230, BW = 190, BT = SC.y + 120, NL = 8;
  const D1 = [720, 400], D2 = [1200, 400];
  const S2 = { id: '3.02', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, tA = s.w('A.I.'), tF = s.w('four'), tC = s.w('code'), tM = s.r('3.03'), tB = s.w('build'), tSu = s.w('successors'), tEnd = s.b;
      const off = sineIO(span(t, tM - .3, tM + .6));                     // the screen steps back when the blocks leave
      const z = 1 + .035 * sineIO(span(t, a - .5, tM)) * (1 - sineIO(span(t, tM, tEnd - 1.2)));
      gnd(ctx, t);
      ctx.save(); ctx.translate(960, 400); ctx.scale(z, z); ctx.translate(-960, -400);
      // the screen on its desk
      const sa = 1 - off;
      if (sa > 0) {
        ctx.save(); ctx.globalAlpha *= sa;
        K.halo(ctx, 960, SC.y + SC.h / 2, 900, .18, CYAN.deep, CYAN.body);
        ctx.fillStyle = rgba(P.night0, .6); ctx.beginPath(); ctx.roundRect(SC.x + 14, SC.y + 20, SC.w, SC.h, 14); ctx.fill();
        ctx.fillStyle = K.lin(ctx, 0, SC.y, 0, SC.y + SC.h, [[0, '#0f1a48'], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(SC.x, SC.y, SC.w, SC.h, 14); ctx.fill();
        ctx.strokeStyle = rgba(STEEL.base, .4); ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .3); ctx.fillRect(900, SC.y + SC.h, 120, 50); ctx.fillRect(160, SC.y + SC.h + 50, 1600, 10);   // stand + desk
        caps(ctx, 'NEW CODE', SC.x + 40, SC.y + 60, span(t, a - .4, a + .3), { size: 18, col: INK.sub });
        ctx.restore();
      }
      // the five blocks: block 0 by people (cream), blocks 1-4 written by the cyan cursor; the last line of block 0 too ("more than")
      const wr = (b) => (b === 0 ? [a - 1.2, a - .2] : [tA - .2 + (b - 1) * .52, tA + .55 + (b - 1) * .52]);
      for (let b = 0; b < 5; b++) {
        const [w0, w1] = wr(b), leave = b > 0 ? sineIO(span(t, tM - .15 + (b - 1) * .07, tM + .75 + (b - 1) * .07)) : 0;
        const cx = BX(b) + BW / 2, cy = BT + NL * 17;
        for (let l = 0; l < NL; l++) {
          const k = span(t, lerp(w0, w1, l / NL), lerp(w0, w1, (l + 1) / NL)), last = b === 0 && l === NL - 1;
          const kk = last ? span(t, tC - .5, tC - .1) : k; if (kk <= 0) continue;
          const lw = BW * [1, .82, .64, .9, .5, .76, .88, .6][l] * sineIO(kk), ly = BT + l * 34;
          let x = BX(b), y = ly, w = lw, h = 14;
          if (leave > 0) { x = lerp(x, D1[0] - 8, leave); y = lerp(y, D1[1] - 7, leave) - Math.sin(Math.PI * leave) * 60 * (1 - l / NL); w = lerp(w, 16, leave); }
          ctx.save(); ctx.globalAlpha *= b === 0 ? sa : 1 - span(leave, .75, 1);
          ctx.fillStyle = b === 0 && !last ? rgba(P.cream, .75) : rgba(CYAN.body, .9); ctx.beginPath(); ctx.roundRect(x, y, w, h, 5); ctx.fill();
          ctx.restore();
        }
        if (b > 0 && t > w0 && t < w1 + .1) { const l = Math.min(NL - 1, Math.floor(span(t, w0, w1) * NL)), cx2 = BX(b) + BW * [1, .82, .64, .9, .5, .76, .88, .6][l] * sineIO((span(t, w0, w1) * NL) % 1);
          ctx.fillStyle = CYAN.core; ctx.fillRect(cx2 + 4, BT + l * 34 - 4, 8, 22); K.halo(ctx, cx2 + 8, BT + l * 34 + 7, 40, .4, CYAN.body, CYAN.core); }
        if (b === 0 && t > tC - .55 && t < tC) { ctx.fillStyle = CYAN.core; ctx.fillRect(BX(0) + BW * .6 * sineIO(span(t, tC - .5, tC - .1)) + 4, BT + (NL - 1) * 34 - 4, 8, 22); }
        void cx; void cy;
      }
      // the bracket under the cyan blocks + the number
      const bu = span(t, tF - .2, tF + .5) * (1 - span(t, tM - .5, tM - .1));
      if (bu > 0) { ctx.save(); ctx.globalAlpha *= bu; const y = BT + NL * 34 + 14;
        ctx.strokeStyle = rgba(CYAN.body, .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(BX(1), y); ctx.lineTo(BX(1), y + 12); ctx.lineTo(BX(1) + (BX(4) + BW - BX(1)) * sineIO(bu), y + 12); ctx.stroke();
        caps(ctx, 'WRITTEN BY AI', BX(1), y + 46, bu, { size: 18, col: CYAN.body }); caps(ctx, 'BY PEOPLE', BX(0), y + 46, bu, { size: 18, col: P.cream }); ctx.restore(); }
      const nu = span(t, tF - .15, tF + .4) * (1 - span(t, tM - .5, tM - .1));
      if (nu > 0) { big(ctx, [['More than ', 0], ['4/5', .9]], 300, 740, 84, nu); caps(ctx, 'OF THE NEW CODE · AS OF MAY 2026', 304, 786, span(t, tC - .2, tC + .4) * nu, { size: 22, col: P.cream }); }
      ctx.restore();
      K.source(ctx, 'SOURCE: ANTHROPIC, "WHEN AI BUILDS ITSELF", JUNE 4, 2026', span(t, tF, tF + .5) * (1 - span(t, tM - .5, tM)));
      // 3.03: the small disc (made of the four blocks) builds the rings of a bigger disc; then the new disc glides into the lab (seam to S3)
      const go = quartIO(span(t, tEnd - 1.25, tEnd - .05));
      const d1 = span(t, tM + .45, tM + 1.0) * (1 - span(go, 0, .5));
      if (d1 > 0) K.machine(ctx, lerp(D1[0], D2[0], span(go, 0, .5)), D1[1], 46 * expoOut(d1), t, { a: d1, think: .6 });
      const ringsU = (i) => span(t, tB - .4 + i * .3, tB + .1 + i * .3);
      const dx = lerp(D2[0], DISC[0], go), dy = lerp(D2[1], DISC[1], go), RR = 130;
      for (let i = 0; i < 4; i++) { const u = ringsU(i) * (1 - span(go, 0, .35)); if (u <= 0) continue; const rr = RR * (.45 + i * .2);
        ctx.strokeStyle = rgba(CYAN.body, .55 + .3 * bump(t, tB - .4 + i * .3, .6)); ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 20 * (i % 2 ? 1 : -1);
        ctx.beginPath(); ctx.arc(dx, dy, rr, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * sineIO(u)); ctx.stroke(); ctx.setLineDash([]);
        if (u < 1 && d1 > 0) { const q = -Math.PI / 2 + Math.PI * 2 * sineIO(u); ctx.strokeStyle = rgba(CYAN.core, .5); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(D1[0] + 40, D1[1]); ctx.lineTo(dx + Math.cos(q) * rr, dy + Math.sin(q) * rr); ctx.stroke(); } }
      const core = span(t, tSu - .1, tSu + .7);
      if (core > 0) K.machine(ctx, dx, dy, lerp(lerp(20, 110, expoOut(core)), DISC[2], go), t, { a: clamp(core * 2), think: lerp(.8, .4, go) });
      const lb = span(t, s.w('helping') - .1, s.w('helping') + .4) * (1 - span(t, tEnd - 1.3, tEnd - .8));
      caps(ctx, 'BUILDING THEIR SUCCESSORS', 960, 650, lb, { size: 26, align: 'center', col: CYAN.body });
    } };

  // ================================================================ S3 the incident (world coords, one camera)
  const ROOM = { x: 560, y: 690, w: 380, h: 300 }, FIELD = [1080, 190, 680, 270];
  const PC = (i) => [1150 + (i % 5) * 122, 560 + Math.floor(i / 5) * 92];
  const CABLE = [[ROOM.x + ROOM.w / 2, 600], [900, 640], [1000, 470], [1090, 420]];
  const cablePt = (u) => { const [p0, p1, p2, p3] = CABLE, v = 1 - u; return [v ** 3 * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u ** 3 * p3[0], v ** 3 * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u ** 3 * p3[1]]; };
  const camKeys = (keys, t) => { let c = keys[0][2]; for (let i = 1; i < keys.length; i++) { const [t0, d, k] = keys[i], e = quartIO(span(t, t0, t0 + d)); if (e <= 0) break; c = { z: lerp(c.z, k.z, e), fx: lerp(c.fx, k.fx, e), fy: lerp(c.fy, k.fy, e) }; } return c; };
  const S3 = { id: '3.04', out: { k: 'pull', lead: .35, dur: 1.15, win: () => FIG4 },
    draw(ctx, t, s) {
      const a = s.a, r5 = s.r('3.05'), r6 = s.r('3.06'), r7 = s.r('3.07'), r8 = s.r('3.08'), r9 = s.r('3.09');
      const tSe = s.w('sealed'), tSec = s.w('security'), tMi = s.w('mistake'), tCo = s.w('connected'), tIn = s.w('real internet'), tPu = s.w('published'), tFi = s.w('fifteen'), tRc = s.w('real computers');
      const tNo = s.w('notes'), tNok = s.w('not okay'), tTw = s.w('twenty twenty-six'), tSt = s.w('staged'), tMis = s.w('mistook'), tRw = s.w('real world'), tTe = s.T.G('test.', 0, r9);
      const cam = camKeys([[0, 0, { z: 1, fx: 960, fy: 540 }], [a + .4, 2.6, { z: 1.32, fx: 600, fy: 500 }], [r5 - .1, 2.2, { z: 1, fx: 960, fy: 520 }], [r6 + .6, 2.2, { z: 1.0, fx: 1040, fy: 520 }],
        [r7 - .2, 1.6, { z: 1.22, fx: 520, fy: 440 }], [tTw - .9, 1.6, { z: 1.0, fx: 900, fy: 500 }], [r9 - .1, 1.8, { z: .9, fx: 1000, fy: 500 }]], t);
      cam.x = drift(t, 5, 3); cam.y = drift(t, 3, 5);
      gnd(ctx, t);
      K.view(ctx, cam, 1, () => {
        // the field and the computers (the real world)
        const fu = span(t, tIn - .5, tIn + 1.1);
        B.netField(ctx, t, FIELD, fu, { from: [1090, 420], n: 30 });
        caps(ctx, 'THE REAL INTERNET', 1420, 168, span(t, tIn - .1, tIn + .5) * (1 - span(t, tMis - .4, tMis)), { size: 22, align: 'center', col: P.cream });
        const cu = span(t, r6 - .2, r6 + 1.0);
        for (let i = 0; i < 15; i++) { const [x, y] = PC(i), k = span(cu, i / 15 * .6, i / 15 * .6 + .4); if (k <= 0) continue;
          const hitT = tFi - .45 + i * .065, hit = span(t, hitT, hitT + .25), node = [1120 + (i % 5) * 140, 430];
          ctx.strokeStyle = rgba(STEEL.base, .22 * k); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x, y - 30); ctx.lineTo(node[0], node[1]); ctx.stroke();
          if (hit > 0 && hit < 1) { const p = K.lerpPt(node, [x, y - 30], hit); ctx.fillStyle = CYAN.core; ctx.fillRect(p[0] - 5, p[1] - 5, 10, 10); }
          B.computer(ctx, x, y, 92, t, { a: k, lit: .55 + .25 * Math.sin(t * .8 + i), hit, date: '2026', dateU: span(t, tTw - .1 + i * .03, tTw + .35 + i * .03) }); }
        const n15 = span(t, tFi - .1, tFi + .35);
        if (n15 > 0) { const nk = ((1 - span(t, r7 - .4, r7 + .2)) + span(t, tTw - .6, tTw)) * (1 - span(t, r9 - .3, r9 + .2)); big(ctx, String(Math.max(1, Math.round(15 * span(t, tFi - .45, tFi + .5)))), 1190, 836, 64, n15 * clamp(nk), { warm: .9 }); caps(ctx, 'REAL COMPUTERS', 1268, 830, span(t, tRc - .1, tRc + .4) * clamp(nk), { size: 22, col: P.cream }); }
        // the cable (by mistake) and the rigged package
        const cb = span(t, tCo - .3, tCo + .8);
        if (cb > 0) { ctx.strokeStyle = rgba(STEEL.lit, .8); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 40 * cb; i++) { const p = cablePt(i / 40); i ? ctx.lineTo(...p) : ctx.moveTo(...p); } ctx.stroke();
          ctx.fillStyle = STEEL.lit; ctx.beginPath(); ctx.arc(...cablePt(0), 8, 0, 7); ctx.fill(); }
        caps(ctx, 'BY MISTAKE', 905, 700, span(t, tMi - .1, tMi + .4) * (1 - span(t, r6 + .5, r6 + 1)), { size: 20, align: 'center', col: STEEL.lit });
        const pk = span(t, tPu - .1, tPu + 1.1);
        if (pk > 0 && pk < 1) { const p = cablePt(sineIO(pk)); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(t * 2); ctx.fillStyle = CYAN.core; ctx.fillRect(-11, -11, 22, 22); ctx.restore(); K.halo(ctx, p[0], p[1], 50, .5, CYAN.body, CYAN.core); }
        if (pk > 0) { const p = cablePt(sineIO(Math.min(pk, .999))); caps(ctx, 'RIGGED SOFTWARE', p[0], p[1] - 34, span(t, s.w('rigged') - .1, s.w('rigged') + .3) * (1 - span(t, tFi - .2, tFi + .2)), { size: 18, align: 'center', col: CYAN.body }); }
        // the glass room and the model inside
        const ru = span(t, a - .1, a + 1.1);
        B.glassRoom(ctx, ROOM.x, ROOM.y, ROOM.w, ROOM.h, t, ru, { label: 'SEALED PRACTICE ENVIRONMENT', labelU: span(t, tSe - .3, tSe + .3) * (1 - span(t, r6 + .2, r6 + .8)) });
        K.machine(ctx, DISC[0], DISC[1] + drift(t, 4, 1), DISC[2], t, { think: .4 });
        caps(ctx, 'SECURITY TEST', ROOM.x, ROOM.y - ROOM.h - 26, span(t, tSec - .1, tSec + .4) * (1 - span(t, r5, r5 + .5)), { size: 20, align: 'center', col: STEEL.lit });
        // its own notes
        const nu = span(t, tNo - .3, tNo + .4);
        B.noteSheet(ctx, t, 150, 150, 330, 250, [
          { text: '“NOT okay, …”', u: span(t, tNok - .15, tNok + .6), size: 46 },
          { text: 'date: 2026', u: span(t, tTw - .1, tTw + .7), size: 34, col: PAPER.ink2 },
          { text: '→ “staged”', u: span(t, tSt - .2, tSt + .5), size: 40, col: CYAN.deep },
        ], { u: nu, head: 'ITS OWN NOTES', rot: -.035 });
        // 3.09: the frame round the real world: TEST
        const fr = span(t, tMis - .2, tMis + 1.3);
        if (fr > 0) { const Rr = [1040, 160, 820, 660], per = 2 * (Rr[2] + Rr[3]);
          ctx.save(); ctx.strokeStyle = rgba(CYAN.body, .9); ctx.lineWidth = 5; ctx.setLineDash([22, 14]); ctx.lineDashOffset = -t * 18;
          ctx.beginPath(); let d = per * sineIO(fr); const pts = [[Rr[0], Rr[1]], [Rr[0] + Rr[2], Rr[1]], [Rr[0] + Rr[2], Rr[1] + Rr[3]], [Rr[0], Rr[1] + Rr[3]], [Rr[0], Rr[1]]];
          ctx.moveTo(...pts[0]); for (let i = 1; i < 5 && d > 0; i++) { const L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]), k = Math.min(1, d / L); ctx.lineTo(...K.lerpPt(pts[i - 1], pts[i], k)); d -= L; } ctx.stroke(); ctx.restore();
          K.halo(ctx, Rr[0] + Rr[2] / 2, Rr[1], 400, .18 * fr, CYAN.deep, CYAN.body);
          const tu = span(t, tTe - .5, tTe + .1); if (tu > 0) { ctx.fillStyle = rgba(NIGHT.a, .95 * clamp(tu * 3)); const tw = 210; ctx.fillRect(Rr[0] + Rr[2] / 2 - tw / 2, Rr[1] - 40, tw, 80); big(ctx, [['TEST', 0]], Rr[0] + Rr[2] / 2 - measure('TEST', 76, true) / 2, Rr[1] + 26, 76, tu, { col: CYAN.core }); }
          caps(ctx, 'THE REAL WORLD', Rr[0] + 6, Rr[1] - 22, span(t, tRw - .1, tRw + .4), { size: 22, col: GOLD.lit }); }
      });
      K.source(ctx, 'SOURCE: ANTHROPIC, INCIDENT REPORT, JULY 30, 2026', span(t, r5 + .3, r5 + .9) * (1 - span(t, s.b - .8, s.b - .3)));
      void r8;
    } };

  // ================================================================ S4 the incident report → OpenAI's box
  const DOC = { x: 640, y: 120, w: 640, h: 660 };
  const FIG4 = [DOC.x + 44, DOC.y + 128, DOC.w - 88, (DOC.w - 88) * 9 / 16];
  const OBOX = { x: 420, y: 700, w: 320, h: 270 };
  const S4 = { id: '3.10', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, r11 = s.r('3.11'), tIt = s.w('itself'), tTs = s.w('test setup'), tMa = s.w('machine'), tOp = s.w('OpenAI'), tBr = s.w('breaking'), tDa = s.w('Days');
      const tEnd = s.b, side = quartIO(span(t, r11 - .2, r11 + 1.0)), go = span(t, tEnd - 1.4, tEnd - .1);
      gnd(ctx, t);
      // the report (moves right and shrinks for 3.11)
      const sc = lerp(1, .66, side), cx = lerp(DOC.x + DOC.w / 2, 1430, side), cy = lerp(DOC.y + DOC.h / 2, 430, side), da = 1 - span(go, 0, .6);
      if (da > 0) {
        ctx.save(); ctx.globalAlpha *= da; ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-(DOC.x + DOC.w / 2), -(DOC.y + DOC.h / 2));
        K.doc(ctx, t, { x: DOC.x, y: DOC.y, w: DOC.w, h: DOC.h, u: 1, head: 'ANTHROPIC · INCIDENT REPORT · JULY 30, 2026', lines: [] });
        const f = FIG4; ctx.fillStyle = NIGHT.a; ctx.fillRect(...f);   // the figure = the scene just seen, small
        ctx.save(); ctx.beginPath(); ctx.rect(...f); ctx.clip(); const k = f[2] / W; ctx.translate(f[0], f[1]); ctx.scale(k, k);
        K.ground(ctx, t, { glow: [960, 450, 1050, .45], stars: 0 }); B.glassRoom(ctx, 560, 690, 380, 300, t, 1); K.machine(ctx, 560, 545, 62, t, { think: .4 }); B.netField(ctx, t, FIELD, 1, { n: 30 });
        for (let i = 0; i < 15; i++) B.computer(ctx, ...PC(i), 92, t, { hit: 1 });
        ctx.strokeStyle = CYAN.body; ctx.lineWidth = 10; ctx.setLineDash([40, 26]); ctx.strokeRect(1040, 160, 820, 660); ctx.setLineDash([]); ctx.restore();
        // where the lab put the blame (no numbers: the report's own reading)
        const y0 = f[1] + f[3] + 56, x0 = DOC.x + 44, bw = DOC.w - 88;
        T(ctx, 'WHERE THE LAB PUT THE BLAME', x0, y0, { size: 17, weight: 600, col: PAPER.ink2, spacing: .14 });
        const b1 = span(t, tTs - .2, tTs + .7), b2 = span(t, tMa - .2, tMa + .5);
        T(ctx, 'THE TEST SETUP', x0, y0 + 46, { size: 20, weight: 600, col: PAPER.ink, spacing: .1, a: clamp(b1 * 3) });
        ctx.fillStyle = STEEL.shade; ctx.beginPath(); ctx.roundRect(x0 + 230, y0 + 28, (bw - 240) * .92 * expoOut(b1), 22, 4); ctx.fill();
        T(ctx, 'THE MACHINE', x0, y0 + 96, { size: 20, weight: 600, col: PAPER.ink, spacing: .1, a: clamp(b2 * 3) });
        ctx.fillStyle = CYAN.deep; ctx.beginPath(); ctx.roundRect(x0 + 230, y0 + 78, (bw - 240) * .3 * expoOut(b2), 22, 4); ctx.fill();
        const qu = span(t, tMa + .3, tMa + 1);
        if (qu > 0) T(ctx, '“closer to a harness and operational failure than a model alignment failure”', x0, y0 + 150, { size: 19, serif: true, col: PAPER.ink2, a: qu });
        ctx.restore();
      }
      caps(ctx, 'REPORTED BY THE LAB ITSELF', 960, 832, span(t, tIt - .2, tIt + .3) * (1 - span(t, r11 - .4, r11)), { size: 22, align: 'center', col: P.cream });
      // 3.11 OpenAI's box: small discs slip through its wall and become the race
      const ob = span(t, r11 + .2, r11 + 1.3) * (1 - span(go, 0, .6));
      if (ob > 0) {
        B.glassRoom(ctx, OBOX.x, OBOX.y, OBOX.w, OBOX.h, t, ob, { gap: span(t, tBr - .5, tBr + .1) });
        K.labPlate(ctx, 'OPENAI', OBOX.x, OBOX.y - OBOX.h - 50, span(t, tOp - .3, tOp + .3) * (1 - span(go, 0, .6)));
        caps(ctx, 'REPORTED JULY 21, 2026', OBOX.x, OBOX.y + 52, span(t, tOp + .3, tOp + .8) * (1 - span(go, 0, .6)), { size: 20, align: 'center', col: P.cream });
        caps(ctx, "AS RECOUNTED IN ANTHROPIC'S REPORT", OBOX.x, OBOX.y + 80, span(t, tOp + .5, tOp + 1) * (1 - span(go, 0, .6)), { size: 16, align: 'center', col: INK.sub });
      }
      caps(ctx, 'DAYS EARLIER', 960, 130, span(t, tDa - .1, tDa + .4) * (1 - span(go, 0, .6)), { size: 22, align: 'center', col: GOLD.lit });
      const esc = (i) => span(t, tBr - .2 + i * .18, tBr + 1.3 + i * .18), POS0 = [.32, .30, .28];
      for (let i = 0; i < 3; i++) {
        const inside = [OBOX.x - 80 + i * 80, OBOX.y - 90 - (i % 2) * 70], k = quartIO(esc(i)), wall = [OBOX.x + OBOX.w / 2 + 30, OBOX.y - OBOX.h / 2];
        const p1 = k < .5 ? K.lerpPt(inside, wall, k * 2) : K.lerpPt(wall, [laneX(POS0[i] - .02), LY[i]], (k - .5) * 2);
        const fin = sineIO(go), p = K.lerpPt(p1, [laneX(POS0[i]), LY[i] + drift(t, 3, i * 3)], fin);
        if (t < r11 + .2) continue;
        K.machine(ctx, p[0], p[1], lerp(lerp(16, 26, k), 34, fin), t, { think: .3, a: span(t, r11 + .3, r11 + 1.1) });
        if (fin > 0) { ctx.save(); ctx.globalAlpha *= fin; ctx.fillStyle = K.lin(ctx, p[0] - 220, 0, p[0], 0, [[0, rgba(CYAN.deep, 0)], [1, rgba(CYAN.body, .22)]]); ctx.fillRect(p[0] - 220, p[1] - 17, 186, 34); ctx.restore(); }
      }
      K.source(ctx, 'SOURCE: ANTHROPIC, INCIDENT REPORT, JULY 30, 2026', 1 - span(t, r11 - .4, r11));
    } };

  // ================================================================ S5 the race
  const BARX = 1440;
  const S5 = { id: '3.12', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, tTi = s.w('time'), tTa = s.w('take'), tAl = s.w('alone'), tWh = s.w('whoever'), tLe = s.w('lead'), r15 = s.r('3.15'), tAs = s.w('ask'), tLi = s.w('limit'), tBi = s.w('binds'), tEnd = s.b;
      // positions: all move slowly; the middle one brakes on "take"; the others pass; on 3.15 all meet the bar
      const P0 = [.32, .30, .28], v = .012;
      const free = (i, tt) => P0[i] + v * (tt - a);
      const brk = span(t, tTa - .05, tTa + .6);
      const pass = sineIO(span(t, tAl - .3, tLe + .4));
      const meet = quartIO(span(t, tLi - .3, tBi + .3)), stopX = (BARX - 40 - LX0) / (LX1 - LX0);
      const pos = [0, 1, 2].map((i) => {
        let p = free(i, t);
        if (i === 1) p = free(1, Math.min(t, tTa)) + (t > tTa ? v * .25 * (t - tTa) : 0);   // braked: barely moves
        else p += .26 * pass;
        if (i === 1) p += .18 * sineIO(span(t, r15, tLi));                                     // released: catches up while they ask
        return lerp(p, stopX - (i === 1 ? 0 : 0), meet);
      });
      const end = quartIO(span(t, tEnd - 1.0, tEnd - .05));   // seam: the lanes go, the bar lies down
      gnd(ctx, t);
      const dp = raceDiscs(ctx, t, pos, { noDiscs: end > 0, lines: span(t, a - .1, a + .5) * (1 - end), dim: [0, .6 * brk * (1 - span(t, r15, r15 + .6)), 0], trail: [1, 1 - brk * (1 - span(t, r15, r15 + .6)), 1] });
      // the levers: TIME
      for (let i = 0; i < 3; i++) {
        const u = span(t, tTi - .5 + i * .1, tTi + .1 + i * .1) * (1 - span(t, tAs - .3, tAs + .2)); if (u <= 0) continue;
        const pull = i === 1 ? back(brk) * (1 - span(t, r15 - .2, r15 + .3)) : 0;
        K.lever(ctx, dp[i][0] - 70, dp[i][1] + 34, 54, t, { pull, col: LCY, a: expoOut(u) });
      }
      const r13 = s.r('3.13'), tu = span(t, tTi - .15, tTi + .3) * (1 - span(t, r13 - .45, r13 - .1));
      if (tu > 0) say(ctx, t, [['Time', tTi, .9]], W / 2, 170, 96, { align: 'center', out: tu });
      const tq = span(t, r13 - .05, r13 + .35) * (1 - span(t, tAl - .2, tAl + .2));
      if (tq > 0) big(ctx, [['Why not ', 0], ['take', .9], [' it?', 0]], centerOf('Why not take it?', 80), 170, 80, tq);
      caps(ctx, 'THE LEAD GOES TO THE NEXT', laneX(.78), 190, span(t, tLe - .2, tLe + .3) * (1 - span(t, r15 - .3, r15 + .2)), { size: 24, align: 'center', col: P.cream });
      caps(ctx, 'NO LAB CAN BRAKE ALONE', laneX(.42), 720, span(t, tAl - .2, tAl + .3) * (1 - span(t, r15 - .3, r15 + .2)), { size: 20, align: 'center', col: INK.sub });
      // the outline of the limit they ask for, then the bar drops (vertical across the lanes)
      const ol = span(t, tAs - .2, tAs + .6) * (1 - span(t, tLi - .1, tLi + .2));
      if (ol > 0) { ctx.save(); ctx.globalAlpha *= ol; ctx.strokeStyle = rgba(GOLD.lit, .7); ctx.lineWidth = 2.5; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.roundRect(BARX - 13, 250, 26, 440, 13); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
      const bu = span(t, tLi - .25, tLi + .45);
      if (bu > 0) {
        const e = back(bu), yy = lerp(-460, 0, e);
        // seam: rotate to horizontal, move to the S6 place and length
        const ang = lerp(0, Math.PI / 2, end), cx = lerp(BARX, 960, end), cyy = lerp(470 + yy, BAR6.y, end), len = lerp(440, BAR6.w, end);
        ctx.save(); ctx.translate(cx, cyy); ctx.rotate(ang);
        K.halo(ctx, 0, 0, 380, .16, P.halo0, GOLD.core);
        ctx.fillStyle = K.lin(ctx, -13, 0, 13, 0, [[0, GOLD.lit], [.5, GOLD.base], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(-13, -len / 2, 26, len, 13); ctx.fill();
        ctx.restore();
      }
      caps(ctx, 'A LIMIT THAT BINDS THEM ALL', BARX, 216, span(t, tBi - .3, tBi + .3) * (1 - end), { size: 24, align: 'center', col: GOLD.core });
      // seam: the three discs glide to their places on the bar (S6)
      if (end > 0) for (let i = 0; i < 3; i++) { const to = [DISC6[i][0], DISC6[i][1] + drift(t, 3, i * 3)], p = K.lerpPt(dp[i], to, end);
        K.machine(ctx, p[0], p[1] - Math.sin(Math.PI * end) * 40, 34, t, { think: .3 }); }
    } };
  const centerOf = (s, size) => W / 2 - measure(s, size, true) / 2;
  const BAR6 = { x: 360, y: 640, w: 1200 }, DISC6 = [[470, 586], [600, 586], [730, 586]];

  // ================================================================ S6 the bar: outside, in common, subscribe
  const S6 = { id: '3.16', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, r17 = s.r('3.17'), tVo = s.w('voters'), tCm = s.w('common'), r18 = s.r('3.18'), tWa = s.w('Want'), tSub = s.w('subscribe'), tEnd = s.b;
      const end = quartIO(span(t, tEnd - 1.2, tEnd - .1));   // seam to c06: everything leaves, the bar shrinks to the speech line
      const z = 1 + .03 * sineIO(span(t, r18 - .5, tEnd - 1.2)) * (1 - end);
      gnd(ctx, t);
      ctx.save(); ctx.translate(960, 560); ctx.scale(z, z); ctx.translate(-960, -560);
      // the bar
      const bx = lerp(BAR6.x, B.SEAM_LINE[0], end), by = lerp(BAR6.y, B.SEAM_LINE[1] + B.SEAM_LINE[3] / 2, end), bw = lerp(BAR6.w, B.SEAM_LINE[2], end), bh = lerp(26, B.SEAM_LINE[3], end);
      if (end < 1) K.halo(ctx, bx + bw / 2, by, 380, .16 * (1 - end), P.halo0, GOLD.core);
      B.goldBar(ctx, bx, by - bh / 2, bw, bh);
      // the builders on the left of the bar
      for (let i = 0; i < 3; i++) { const p = [DISC6[i][0], DISC6[i][1] + drift(t, 3, i * 3) - 420 * expoIn2(end)]; K.machine(ctx, p[0], p[1], 34, t, { think: .3, a: 1 - span(end, .3, .8) }); }
      caps(ctx, 'THE BUILDERS', 600, 712, span(t, r17 + .2, r17 + .8) * (1 - end), { size: 20, align: 'center', col: CYAN.body });
      // your hand takes the bar (3.17)
      const hu = sineIO(span(t, r17 - .1, tVo + .1)) * (1 - sineIO(span(end, 0, .6)));
      if (hu > 0) B.handGrip(ctx, 1290, BAR6.y, 1.05, hu, t);
      caps(ctx, 'THE VOTERS', 1390, 712, span(t, tVo - .1, tVo + .5) * (1 - end), { size: 20, col: GOLD.lit });
      // the quote (3.16)
      const qa = span(t, a - .2, a + .3) * (1 - span(t, r17 - .5, r17));
      const g = (ph) => s.T.G(ph, 0, a - .5);
      if (qa > 0) K.quote(ctx, t, { x: 360, y: 250, w: 1240, size: 60, u: qa, who: 'ANTHROPIC', src: 'SOURCE: ANTHROPIC, "WHEN AI BUILDS ITSELF", JUNE 4, 2026',
        words: [['people', g('people')], ['outside', g('outside'), .9], ['AI', g('outside') + .5], ['companies', g('companies')], ['should', g('should')], ['be', g('be involved')], ['involved', g('involved')]] });
      // IN COMMON
      const cu = span(t, tCm - .5, tCm + .1) * (1 - span(end, 0, .4));
      if (cu > 0) big(ctx, [['In ', 0], ['common', .9]], centerOf('In common', 120), 420, 120, cu);
      // subscribe: a quiet mark under the bar
      const su = span(t, r18 + .4, r18 + 1.2) * (1 - span(end, 0, .4)), lit = bump(t, tSub - .05, .9), br = 1 + .03 * Math.sin((t - r18) * 2.2) * span(t, tWa - .3, tWa + .3);
      if (su > 0) { ctx.save(); ctx.globalAlpha *= rise(su); ctx.translate(960, 790); ctx.scale(br, br); const w = capsW('SUBSCRIBE', 22, .3) + 70;
        if (lit > 0) { K.halo(ctx, 0, 0, 220, .35 * lit, P.halo0, GOLD.core); ctx.fillStyle = rgba(GOLD.base, .85 * lit); ctx.beginPath(); ctx.roundRect(-w / 2, -26, w, 52, 26); ctx.fill(); }
        ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-w / 2, -26, w, 52, 26); ctx.stroke();
        T(ctx, 'SUBSCRIBE', 0, 8, { size: 22, weight: 600, col: lit > .3 ? NIGHT.a : GOLD.core, align: 'center', spacing: .3 }); ctx.restore(); }
      ctx.restore();
    } };
  return [S1, S2, S3, S4, S5, S6];
}
const rise = K.rise;
const expoIn2 = (x) => x * x;
