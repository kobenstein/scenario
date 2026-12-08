// Film 90 · c01 HOOK (H.01–H.16 + C1, LEAD; the quality bar for c02–c10, docs/BRIEF-builders.md).
// S1 'H.01' THE LEITBILD: the polling station at the edge of town, the flat data center behind it, you on the path; AMERICA IS TURNING AGAINST AI
//    word by word; the door opens on "election day"                    carrier: PORTAL through the lit door →
// S2 'H.02' THE BOOTH: lamp, narrow shelf, the ballot, the pen on its chain        carrier: PORTAL into the ballot on the shelf →
// S3 'H.03' THE BALLOT full frame: the question written on the words · slides down: the town map (YOUR POWER GRID · YOUR WATER) · the map
//    shrinks back into the ballot                                       carrier: PULL (the full ballot shrinks into the ballot on the shelf) →
// S4 'H.06' THE BOOTH close: your hand lifts the pen, the chain swings       carrier: PULL (the booth becomes one of a row of booths) →
// S5 'H.07' THE HALL: five booths, an upright voter in each · the ballots rise into a grid of 55 · 52 turn gold (52 OF 55, BALLOTPEDIA) · the
//    gold cards pour into the urn · IS THIS THE MOMENT AMERICA STOPS AI?     carrier: the urn's slot line opens as a band (fn) →
// S6 'H.11' THE SENATE: the lectern in gold light, the senator steps up, name card, the small ballot card outgrown · C1 out of the name card,
//    folds back into the lectern                                        carrier: PULL (the Senate shrinks into the lectern icon at WED) →
// S7 'H.12' THE WEEK BAND MON · TUE · WED: a steel lever at WED, cyan levers at TUE and MON (3RD · 2ND · 1ST) · NOT POLITICIANS · the cyan
//    levers become the builders in front of the data center · three discs with name plates, a clamp closes on each: LIMITS ON THEIR OWN MACHINES
// Hand-over to c02 (1.01): everything but the discs has left; the last frame is exactly hookEnd(ctx, t) (out: cut, pixel match).
import * as K from '../lib/f90_kit.mjs';
import { clipPlate } from './clips.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, back, bump, big, caps, measure, GOLD, STEEL, CYAN, NIGHT, INK, BALLOT, BOOTH, SENATE } = K;

// ---------------------------------------------------------------- shared
// a line of serif words, each rising on its own spoken word: words = [[text, time, warm]]; align 'left' | 'center'
function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u); xx += ws[i]; });
}
const QUESTION = 'Shall a large AI data center be built at the edge of town?';
// the three labs of the hook's end picture (seam c01 → c02)
export const HOOK_END = { y: 430, r: 84, xs: [560, 960, 1360], plateY: 250, names: ['ANTHROPIC', 'OPENAI', 'MICROSOFT AI'] };
// clampOn(): a brake clamp on a disc: two pads close from the sides, a bridge over the top (u 0..1)
function clampOn(ctx, x, y, r, u, a = 1) {
  if (u <= 0 || a <= 0) return; const e = back(clamp(u)), d = lerp(r * 1.9, r * 1.08, e);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * a; ctx.lineCap = 'round';
  ctx.strokeStyle = rgba(STEEL.base, .75); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x - d, y - r * .55); ctx.quadraticCurveTo(x, y - r * 1.75, x + d, y - r * .55); ctx.stroke();
  for (const s of [-1, 1]) { ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(x + s * (d - r * 1.08), y, r * 1.08 + 4, s > 0 ? -.55 : Math.PI - .55, s > 0 ? .55 : Math.PI + .55); ctx.stroke(); }
  if (u > .9) K.halo(ctx, x, y - r, r * 1.2, .25 * bump(u, .95, .6), P.halo0, STEEL.core);
  ctx.restore();
}
function labDiscs(ctx, t, o = {}) {   // the discs, their plates and clamps; o { disc(i) 0..1, plate(i) 0..1, clamp(i) 0..1 }
  const E = HOOK_END;
  E.xs.forEach((x, i) => {
    const du = o.disc ? o.disc(i) : 1, yy = E.y + (1 - expoOut(du)) * 120 + K.drift(t, 3, i * 3);
    K.machine(ctx, x, yy, E.r * (.6 + .4 * expoOut(du)), t, { a: clamp(du * 2), think: .25 });
    K.labPlate(ctx, E.names[i], x, E.plateY, o.plate ? o.plate(i) : 1);
    clampOn(ctx, x, yy, E.r, o.clamp ? o.clamp(i) : 1, clamp(du * 2));
  });
}
const endGround = (ctx, t) => K.ground(ctx, t, { glow: [960, 420, 1000, .45] });
export function hookEnd(ctx, t) { endGround(ctx, t); labDiscs(ctx, t); }

export default async function c01(Tm, R) {
  // ================================================================ S1 the leitbild
  const S1 = { id: 'H.01', out: { k: 'portal', lead: .55, dur: 1.6, win: (t) => S1.door || [1150, 640, 60, 90], radius: 4 },
    draw(ctx, t, s) {
      const tE = s.w('election'), z = 1 + .1 * sineIO(span(t, -.5, tE + .6)) + .25 * quartIO(span(t, tE - .2, tE + .5));
      const r = K.town(ctx, t, { cam: { z, fx: 1175, fy: 760, x: K.drift(t, 6, 1) }, door: lerp(.35, 1, sineIO(span(t, tE - .9, tE))), you: { x: lerp(780, 880, span(t, 0, 6)), walk: t * 4.2, h: 70 } });
      S1.door = r.door;
      const out = 1 - span(t, tE - .7, tE - .2);
      sayLine(ctx, t, [['America', s.w('America')], ['is', s.w('is')], ['turning', s.w('turning'), .9], ['against', s.w('against')], ['AI', s.w('artificial')]], W / 2, 262, 104, { align: 'center', out });
    } };
  // ================================================================ S2 the booth
  const S2 = { id: 'H.02', out: { k: 'portal', lead: .45, dur: 1.2, win: [360, 393, 1200, 675], fadeFrom: .4, fadeTo: .75 },   // B's full ballot (992 px) sits exactly on the shelf's ballot (620 px)
    draw(ctx, t, s) {
      const a = s.a, z = 1 + .06 * sineIO(span(t, a - .5, s.b + .5));
      const lamp = .55 + .45 * span(t, a - .3, a + .25) - .25 * bump(t, a - .05, .18);   // a short flicker as the lamp comes on
      const r = K.booth(ctx, t, { cam: { z, fx: 960, fy: 640 }, lamp, ballot: (c, w, h) => K.ballotFace(c, t, w, h, { text: QUESTION, u: .0 }), pen: { lift: 0, swing: .5 } });
      S2.ballot = r.ballot;
    } };
  // ================================================================ S3 the ballot, the map
  const BS = 1.6, BC = [960, 446];   // the full ballot: scale and centre
  function townMap(ctx, t, x, y, w, h, uMap, uGrid, uWater, tG) {
    if (uMap <= 0) return; const e = expoOut(uMap), rr = K.prng(11);
    ctx.save(); ctx.globalAlpha *= clamp(uMap * 2); ctx.translate(x + w / 2, y + h / 2 + (1 - e) * 40); ctx.scale(lerp(.9, 1, e), lerp(.9, 1, e)); ctx.translate(-w / 2, -h / 2);
    ctx.fillStyle = rgba(NIGHT.b, .92); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 10); ctx.fill(); ctx.strokeStyle = rgba(STEEL.shade, .6); ctx.lineWidth = 1.5; ctx.stroke();
    ctx.strokeStyle = rgba(STEEL.shade, .35); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(30, h * .55); ctx.lineTo(w - 30, h * .55); ctx.moveTo(w * .42, 20); ctx.lineTo(w * .42, h - 20); ctx.stroke();   // two roads
    const dim = 1 - .35 * span(t, tG + .1, tG + .5) * uGrid;   // the house lights dim a notch when the grid line arrives
    for (let i = 0; i < 46; i++) { const hx = 50 + rr() * (w * .62), hy = 40 + rr() * (h - 90); if (Math.abs(hy - h * .55) < 22 || Math.abs(hx - w * .42) < 20) continue;
      ctx.fillStyle = rgba(GOLD.lit, (.55 + .35 * rr()) * dim); ctx.fillRect(hx, hy, 14, 14); }
    const bx = w - 190, by = h * .2, bw = 150, bh = h * .58;   // the data center block at the edge
    ctx.fillStyle = mixHex(NIGHT.d, CYAN.deep, .5); ctx.fillRect(bx, by, bw, bh); for (let k = 0; k < 6; k++) { ctx.fillStyle = rgba(CYAN.body, .55); ctx.fillRect(bx + 16, by + 18 + k * bh / 6.4, bw - 32, 5); }
    caps(ctx, 'DATA CENTER', bx + bw / 2, by + bh + 30, uMap, { size: 15, align: 'center', col: CYAN.body });
    const sub = [70, h - 60]; ctx.fillStyle = STEEL.base; ctx.fillRect(sub[0] - 14, sub[1] - 14, 28, 28);   // the substation
    const pts = [sub, [w * .42, h - 60], [w * .42, h * .55], [bx, h * .55]], seg = (u) => { let L = 0; const ls = []; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); ls.push(l); L += l; } let d = L * u; ctx.beginPath(); ctx.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) { const k = Math.min(1, d / ls[i - 1]); ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)); d -= ls[i - 1]; if (d <= 0) break; } ctx.stroke(); };
    if (uGrid > 0) { ctx.strokeStyle = GOLD.core; ctx.lineWidth = 5; ctx.setLineDash([]); seg(sineIO(uGrid)); caps(ctx, 'YOUR POWER GRID', 40, h - 92, span(uGrid, .4, 1), { size: 20, col: GOLD.lit }); }
    const res = [w * .2, 70];   // the reservoir
    ctx.fillStyle = rgba(STEEL.lit, .5 * clamp(uMap * 2)); ctx.beginPath(); ctx.ellipse(res[0], res[1], 46, 24, 0, 0, 7); ctx.fill();
    if (uWater > 0) { const k = sineIO(uWater); ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 4; ctx.setLineDash([12, 9]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.moveTo(res[0] + 40, res[1] + 10); ctx.lineTo(lerp(res[0] + 40, bx, k), lerp(res[1] + 10, by + 30, k)); ctx.stroke(); ctx.setLineDash([]);
      caps(ctx, 'YOUR WATER', res[0] + 70, res[1] - 18, span(uWater, .4, 1), { size: 20, col: STEEL.lit }); }
    ctx.restore();
  }
  const S3 = { id: 'H.03', out: { k: 'pull', lead: .35, dur: 1.0, win: [360, 393, 1200, 675] },   // A's full ballot (992 px at 1.6) lands on the shelf's ballot (620 px)
    draw(ctx, t, s) {
      const a = s.a, t4 = s.r('H.04'), t5 = s.r('H.05'), t6 = s.r('H.06'), tG = s.w('grid'), tWa = s.w('water');
      K.ground(ctx, t, { glow: [960, 420, 1100, .5] });
      const g = (ph) => s.T.G(ph, 0, a - .2), qT = [g('whether'), g('a giant'), g('giant'), g('A.I. data'), g('data'), g('center'), g('may'), g('built'), g('on the edge'), g('the edge'), g('edge'), g('of town'), g('town')];
      const words = QUESTION.split(' ').map((w, i) => [w, qT[i]]);
      const down = sineIO(span(t, t4 - .25, t4 + .45)) * (1 - sineIO(span(t, t6 - 1.2, t6 - .3)));
      const sc = lerp(BS, 1.0, down), cy = lerp(BC[1], 700, down), push = 1 + .025 * sineIO(span(t, a, t4));
      ctx.save(); ctx.translate(BC[0], cy); ctx.scale(sc * push, sc * push); ctx.translate(-BALLOT.w / 2, -BALLOT.h / 2);
      K.paperCard(ctx, 0, 0, BALLOT.w, BALLOT.h, t, (c, w, h) => K.ballotFace(c, t, w, h, { words }), { u: 1 });
      // "edge of town" glows gold just before the map grows out of it
      ctx.restore();
      const mapU = span(t, t4 - .2, t4 + .35) * (1 - span(t, t6 - 1.0, t6 - .45)), shrink = sineIO(span(t, t6 - 1.2, t6 - .45));
      ctx.save(); ctx.translate(960, lerp(290, 620, shrink)); ctx.scale(1 - .8 * shrink, 1 - .8 * shrink); ctx.translate(-960, -290);
      townMap(ctx, t, 510, 90, 900, 400, mapU, span(t, tG - .45, tG + .25), span(t, tWa - .35, tWa + .3), tG);
      ctx.restore();
    } };
  // ================================================================ S4 the booth close: the pen
  const S4 = { id: 'H.06', out: { k: 'pull', lead: .3, dur: 1.15, win: [720, 369, 480, 270] },   // A's booth (1200 px wide, shelf y 700) lands in the middle booth (300 px, shelf y 544)
    draw(ctx, t, s) {
      const tP = s.w('pick'), z = 1.04 + .05 * sineIO(span(t, s.a - .4, s.b + .5));
      K.booth(ctx, t, { cam: { z, fx: 960, fy: 640 }, lamp: 1, ballot: (c, w, h) => K.ballotFace(c, t, w, h, { text: QUESTION, u: 1 }),
        pen: { lift: sineIO(span(t, tP - .15, tP + .9)), at: [.13, .78], swing: 1 - .7 * span(t, tP + .9, tP + 2) } });
    } };
  // ================================================================ S5 the hall of booths → 55 → 52 → the urn
  const BX = [240, 600, 960, 1320, 1680], BT = 300, BB = 660, BW = 300, PALE = [7, 29, 46];
  const GRID = (i) => [540 + (i % 11) * 84, 150 + Math.floor(i / 11) * 82];
  const URN = { x: 1157, y: 853, w: 260 };
  function hall(ctx, t, dy, a, youA = 1) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(0, dy);
    ctx.fillStyle = rgba(NIGHT.a, .9); ctx.fillRect(-100, BB, W + 200, 400);
    BX.forEach((x, i) => {
      const L = x - BW / 2; K.halo(ctx, x, BT + 40, 150, .22, P.halo0, GOLD.lit);
      ctx.fillStyle = NIGHT.c; ctx.fillRect(L + 18, BT, BW - 36, BB - BT); ctx.fillStyle = NIGHT.b; ctx.fillRect(L, BT - 6, 22, BB - BT + 6); ctx.fillRect(L + BW - 22, BT - 6, 22, BB - BT + 6);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.lit, .1 + .02 * Math.sin(t * .9 + i)); ctx.beginPath(); ctx.moveTo(x - 20, BT + 14); ctx.lineTo(x + 20, BT + 14); ctx.lineTo(x + 110, BB - 110); ctx.lineTo(x - 110, BB - 110); ctx.closePath(); ctx.fill(); ctx.restore();
      ctx.fillStyle = NIGHT.edge; ctx.fillRect(x - 26, BT + 6, 52, 10);
      if (i === 2) { if (youA > 0) { ctx.save(); ctx.globalAlpha *= youA; K.you(ctx, x - 10, BB, 230, { look: .05 }); ctx.restore(); } }
      else K.person(ctx, x + (i % 2 ? 12 : -12), BB, 220 + (i * 17) % 22, { pose: 'stand', dir: i % 2 ? -1 : 1, long: i % 2 === 0, look: .08 + .04 * Math.sin(t * .7 + i), light: 1 });
      ctx.fillStyle = mixHex(NIGHT.edge, GOLD.shade, .3); ctx.fillRect(L + 22, BB - 116, BW - 44, 12);   // the shelf in front of the voter
      ctx.fillStyle = rgba(GOLD.lit, .35); ctx.fillRect(L + 22, BB - 117, BW - 44, 2);
    });
    ctx.restore();
  }
  const S5 = { id: 'H.07', out: { k: 'fn', lead: .5, dur: 1.0, fn: (ctx, u, dA, dB) => {
      const e = quartIO(u), y = 640, hh = (H + 200) * e;   // the urn's slot line opens into a band: inside it the Senate
      dA(ctx); ctx.save(); ctx.beginPath(); ctx.rect(0, y - hh * .62, W, hh); ctx.clip(); dB(ctx); ctx.restore();
      if (e < .98) { ctx.save(); ctx.fillStyle = rgba(GOLD.core, .9 * (1 - e)); ctx.fillRect(0, y - hh * .62 - 2, W, 3); ctx.fillRect(0, y + hh * .38 - 1, W, 3); ctx.restore(); }
    } },
    draw(ctx, t, s) {
      const a = s.a, t8 = s.r('H.08'), t9 = s.r('H.09'), t10 = s.r('H.10');
      const tV = s.w('vote after'), tN = s.w('nine'), tB = s.w('brake'), tVo = s.w('voters');
      K.ground(ctx, t, { glow: [960, lerp(470, 330, span(t, t8 - .3, t8 + 1.2)), 1100, .5] });
      const z = lerp(1.12, 1, sineIO(span(t, a - .4, a + 1.6))), up = sineIO(span(t, t8 - .1, t8 + 1.3));
      ctx.save(); ctx.translate(960, 500); ctx.scale(z, z); ctx.translate(-960, -500);
      hall(ctx, t, up * 300, 1 - .55 * up - .45 * span(t, t10 - .4, t10 + .3), span(t, a + .55, a + 1.1));
      ctx.restore();
      // the 55 cards: rise from the booths' shelves into the grid
      const pour = (i) => { const k = PALE.includes(i) ? 99 : i; return span(t, t10 + .05 + (k % 52) * .028, t10 + .6 + (k % 52) * .028); };
      for (let i = 0; i < 55; i++) {
        const b = i % 5, k = Math.floor(i / 5), t0 = t8 + .15 + b * .06 + k * .07, u = expoOut(span(t, t0, t0 + .9)); if (u <= 0) continue;
        const from = [BX[b] + ((k % 3) - 1) * 40, BB - 120 + up * 300], to = GRID(i);
        const [gx, gy] = GRID(i), d = Math.hypot(gx - 960, gy - 310) / 520, tf = tN + .05 + d * .85;
        const flip = PALE.includes(i) ? 0 : sineIO(span(t, tf, tf + .35)), p = pour(i);
        const sx = lerp(from[0], to[0], u), sy = lerp(from[1], to[1], u) - Math.sin(Math.PI * u) * 120;
        const slot = [URN.x + 23, URN.y - URN.w * .82], q = sineIO(p);
        const x = lerp(sx, slot[0], q), y = lerp(sy, slot[1], q) - Math.sin(Math.PI * q) * 160;
        const fade = PALE.includes(i) ? 1 - span(t, t10, t10 + .6) : 1 - span(p, .85, 1);
        K.card55(ctx, x, y, 46 * (1 - .45 * q), t, { flip, rot: (1 - u) * .3 + q * .4, a: fade });
      }
      // counter: 55, then 52 OF 55
      const c1 = span(t, tV - .1, tV + 1) * (1 - span(t, t9 - .2, t9 + .15)), c2 = span(t, tN - .15, tN + .3) * (1 - span(t, t10 - .3, t10 + .2));
      if (c1 > 0) { big(ctx, String(Math.round(55 * sineIO(span(t, tV - .1, tV + 1.2)))), 150, 360, 150, c1, { warm: .9 }); caps(ctx, 'LOCAL VOTES', 156, 410, c1, { size: 22 }); }
      if (c2 > 0) { big(ctx, [[String(Math.round(52 * sineIO(span(t, tN, tN + 1.6)))), .9], [' of 55', 0]], 150, 360, 130, c2); caps(ctx, 'VOTERS HIT THE BRAKE', 156, 410, span(t, tB - .1, tB + .4) * c2, { size: 22 }); }
      K.source(ctx, 'SOURCE: BALLOTPEDIA, DEC 3', span(t, tVo - .1, tVo + .4) * (1 - span(t, t10 - .3, t10 + .1)));
      // the urn and the question
      const uu = span(t, t10 - .5, t10 + .2);
      K.urn(ctx, URN.x, URN.y + (1 - expoOut(uu)) * 120, URN.w, t, { a: clamp(uu * 2), slot: .4 * uu + .6 * span(t, t10 + .3, t10 + 1.6) });
      const q = (ph) => s.T.G(ph, 0, t10 - .2);
      sayLine(ctx, t, [['Is', q('is this')], ['this', q('this the')], ['the', q('the moment')], ['moment', q('moment')]], 150, 330, 92);
      sayLine(ctx, t, [['America', q('America stops')], ['stops', q('stops'), .9], ['AI?', q('stops') + .5]], 150, 440, 92);
    } };
  // ================================================================ S6 the Senate + C1
  const NAME = [130, 330, 620, 150];
  const S6 = { id: 'H.11', out: { k: 'pull', lead: .3, dur: 1.15, win: [1190, 569, 160, 90] },   // centred on the lectern icon at WED
    draw(ctx, t, s) {
      const a = s.a, tB = s.w('Bernie'), tF = s.w('further'), c = s.T.clip('C1');
      const z = 1 + .07 * sineIO(span(t, a - .5, c.start)) + .03 * sineIO(span(t, c.end, s.b + .5));
      const sp = sineIO(span(t, a + .4, tB + .2));
      const r = K.senate(ctx, t, { cam: { z, fx: SENATE.lx, fy: 560, x: K.drift(t, 4, 2) }, speaker: sp });
      // the small ballot card beside the lectern, outgrown ("further than any ballot")
      const cu = span(t, a + .2, a + .9) * (1 - span(t, tF + .2, tF + 1.1)), [lx0, ly, lx1] = r.lectern;
      K.card55(ctx, lx1 + 60, ly + 40 + span(t, tF + .1, tF + 1.1) * 60, 54 * (1 - .5 * span(t, tF + .1, tF + 1)), t, { flip: 1, mark: false, a: cu });
      if (t > tF - .2) K.halo(ctx, (lx0 + lx1) / 2, ly - 140, 520, .25 * bump(t, tF + .2, 1.2), P.halo0, GOLD.core);
      const m = span(t, c.start - .6, c.start) * (1 - span(t, c.end, c.end + .6));
      const nu = span(t, tB - .1, tB + .5) * (1 - span(t, c.start - .7, c.start - .4));
      K.nameCard(ctx, 'Bernie Sanders', 'U.S. SENATOR (I-VERMONT) · DEC 2, 2026', 160, 420, nu);
      if (m > 0) clipPlate(ctx, t, s.T, 'C1', t < c.end ? NAME : [lx0, ly - 120, lx1 - lx0, 130], m);
    } };
  // ================================================================ S7 the week band → the builders → the three labs
  const DX = [560, 960, 1360], BY = 640;
  function lectern(ctx, x, y, s, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = mixHex(STEEL.shade, GOLD.shade, .35); ctx.beginPath(); ctx.moveTo(x - s * .5, y - s); ctx.lineTo(x + s * .5, y - s); ctx.lineTo(x + s * .4, y); ctx.lineTo(x - s * .4, y); ctx.closePath(); ctx.fill(); ctx.fillStyle = rgba(GOLD.lit, .7); ctx.fillRect(x - s * .55, y - s - 4, s * 1.1, 5); ctx.restore(); }
  const S7 = { id: 'H.12', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, tBr = s.w('brake'), tSec = s.w('second'), tNot = s.w('not even'), tPol = s.w('politicians'), tOth = s.w('others');
      const tPe = s.w('people'), tBu = s.w('build'), tHe = s.w('heads'), tLa = s.w('labs'), tLi = s.w('limits'), tMa = s.w('machines');
      const tEnd = s.r('1.01') - .35, leave = span(t, tEnd - 1.5, tEnd - .55);   // everything but the discs leaves before the seam
      endGround(ctx, t);
      // the data center block rises behind the band (H.15)
      const dcU = span(t, tPe - .4, tPe + .6) * (1 - leave);
      if (dcU > 0) { ctx.save(); ctx.globalAlpha *= dcU; K.dataCenter(ctx, 300, BY - 4 + (1 - expoOut(dcU)) * 40, 1320, 120, t, { glow: 1, vents: 1 }); ctx.restore(); }
      // the band
      const bandA = span(t, a - .3, a + .5) * (1 - leave), bw = sineIO(span(t, a - .3, a + .7));
      if (bandA > 0) {
        ctx.save(); ctx.globalAlpha *= bandA; ctx.fillStyle = rgba(GOLD.lit, .5); ctx.fillRect(960 - 640 * bw, BY, 1280 * bw, 3);
        DX.forEach((x, d) => { ctx.fillStyle = rgba(GOLD.lit, .7); ctx.fillRect(x - 1, BY - 8, 3, 18); caps(ctx, K.DAYS[d][0], x, BY + 50, span(t, a + d * .1, a + .5 + d * .1), { size: 26, align: 'center', col: d === 2 ? STEEL.lit : P.cream }); caps(ctx, K.DAYS[d][1], x, BY + 80, span(t, a + .1 + d * .1, a + .6 + d * .1), { size: 17, align: 'center', col: INK.sub }); });
        ctx.restore();
      }
      // levers: WED (steel, with the lectern: the senator), then TUE and MON (cyan: the builders)
      const morph = span(t, tPe - .3, tPe + .5);
      const LCY = { core: CYAN.core, lit: CYAN.core, base: CYAN.body, shade: CYAN.deep }, lv = [[0, s.w('second'), LCY], [1, tNot, LCY], [2, a + .1, STEEL]];
      lv.forEach(([d, t0, col]) => {
        const u = expoOut(span(t, t0 - .1, t0 + .5)), keep = d === 2 ? 1 - .7 * morph : 1 - morph; if (u <= 0) return;
        const pull = d === 2 ? back(span(t, tBr - .15, tBr + .45)) : back(span(t, t0 + .4, t0 + 1));
        ctx.save(); ctx.globalAlpha *= keep * (1 - leave); K.lever(ctx, DX[d], BY - (1 - u) * 40, 130 * u, t, { pull, col }); ctx.restore();
        const rk = span(t, tSec - .05 + (2 - d) * .14, tSec + .35 + (2 - d) * .14);
        caps(ctx, ['1ST', '2ND', '3RD'][d], DX[d], BY - 190, rk * keep * (1 - leave), { size: 22, align: 'center', col: d === 2 ? STEEL.lit : CYAN.body });
      });
      lectern(ctx, DX[2] - 90, BY - 2, 52, span(t, a - .2, a + .4) * (1 - .7 * morph) * (1 - leave));
      // NOT POLITICIANS → THE PEOPLE WHO BUILD AI
      const np = span(t, tPol - .5, tPol) * (1 - span(t, tPe - .5, tPe - .1));
      if (np > 0) big(ctx, [['Not ', 0], ['politicians', .9]], W / 2 - measure('Not politicians', 92) / 2, 300, 92, np);
      sayLine(ctx, t, [['The', tPe - .2], ['people', tPe], ['who', s.w('who')], ['build', tBu, .9], ['AI', tBu + .3]], W / 2, 300, 92, { align: 'center', out: 1 - span(t, tHe - .5, tHe - .1) });
      // the builders: the MON lever becomes two figures, the TUE lever one (cyan backlight from the block)
      const fig = [[DX[0] - 44, 0], [DX[0] + 44, .1], [DX[1], .2]];
      fig.forEach(([x, dl], i) => { const u = span(t, tPe - .2 + dl, tPe + .5 + dl) * (1 - span(t, tHe + .4, tHe + 1.4)); if (u <= 0) return;
        ctx.save(); ctx.globalAlpha *= u; K.halo(ctx, x, BY - 90, 120, .3, P.halo0, CYAN.body); K.person(ctx, x, BY, 170 * (.7 + .3 * expoOut(u)), { pose: 'stand', dir: i === 1 ? -1 : 1, long: i === 2, look: .1, light: 1 }); ctx.restore(); });
      // H.16: the three discs rise out of the block, their name plates, the clamps
      labDiscs(ctx, t, { disc: (i) => span(t, tHe - .1 + i * .15, tHe + .7 + i * .15), plate: (i) => span(t, tLa - .5 + i * .18, tLa + i * .18), clamp: (i) => span(t, tLi - .05 + i * .14, tLi + .5 + i * .14) });
      const lm = span(t, tLi - .15, tLi + .4) * (1 - span(t, tEnd - 1.4, tEnd - .7));
      if (lm > 0) big(ctx, [['Limits on their ', 0], ['own', .9], [' machines', 0]], W / 2 - measure('Limits on their own machines', 72) / 2, 790, 72, lm);
      void tOth; void tMa;
    } };
  return [S1, S2, S3, S4, S5, S6, S7];
}
