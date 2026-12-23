// Film 113 · package P3 (station 2b "Every opening closes faster" 2.80–2.128 + station 3a "Two speeds, six dollars" 3.01–3.43).
// Anchored on the words of the real VO (own word lookup per sentence row). Scenes (one draw function each; boundaries inside a scene are
// invisible cuts, boundaries between scenes use a carrier from the shot before, docs/MOTION.md § 6):
//   A  P3.01–P3.02  the week row: a gold TUE every few weeks, you walk along looking · one tile darkens   ← C1 pulls into the TUE tile
//   B  P3.03        the sea chart: an opening, others stream in, then faster                     ← iris out of the gold drop of the tile
//   C  P3.04–P3.07  the desk: a disc writes a paragraph → JASPER's box, ad, 70,000, $1.5 bn, ChatGPT  ← portal into a boat's wake
//   D  P3.08        the sea chart: Jasper's pool fills, a big ship docks over it                 ← pull: the box sinks into its pool
//   E  P3.09        the field: the first family, a lifetime, generations                          ← stripes: water → field rows
//   F  P3.10/P3.13  the head-start stack (generations · 2 years · 1 year · 12 weeks)            ← the generations bar rises into the stack
//   G  P3.11–P3.12  OpenClaw: a programmer gives a tool away, stars, 12 weeks, the OpenAI ring   ← portal into the empty slot (pull back out)
//   H  P3.14        LEITBILD ANCHOR 3 (the Kernsatz): the path opens, fills, faster, faster       ← quad morph: the 12-week bar → the gold path
//   I  P3.15        the pharmacy, the office window, HOW LONG?                                    ← portal into the pier lamp  · MID-ROLL 3 cut
//   J  P3.16        the town in snow: only your window gold, the model flips every window cyan
//   K  P3.17        spring, the café table, a colleague mentions it                              ← portal into a far window
//   L  P3.18        the labs race; the shoebox product is pulled into a lab's disc               ← iris out of the bubble's disc
//   M  P3.19        summer: the software window, DONE; the town's gold pool closes               ← portal into the lab's disc
//   N  P3.20        the pier at dusk, you with your phone                                         ← pull into your phone
//   O  P3.21–P3.22  the sea chart: full pools make the news, the head start spent, the whole sea  ← portal into the phone screen
//   P  P3.23        channel call 1: the ratio bar over your street lights warm                    ← the water drains, the bar stays
//   Q  P3.24        the office window: how films are made, the pinned comment                     ← portal into the office window
//   R  P3.25        the FIRST flag on a pool that floods · +1 year · the ? box                     ← iris out of the gold pin
//   S  P3.26        split: speed against the bakery                                              ← vertical slit through the ? box
//   T  P3.27        Jasper's ad and her cake reply, the same disc writes both                     ← pan: a streak carries the ad card
//   U  P3.28        the bakery at night, typing by hand, the streaks rush past                    ← portal into the cake card
//   V  P3.29–P3.31  the lawyers' Tuesday: towers fall, −$800 bn, LEGORA rises, ONE FELL · ONE FLEW ← portal into a TUE tile in the streaks
//   W  P3.32–P3.33  the law firm from above: Legora's people down the hall; the plug-in can't copy them ← portal into the gold bar
//   X  P3.34–P3.36  two speeds · the glass pane · GONE IN MONTHS / BARELY BEGUN                  ← slit along the hall (two lines)
//   Y  P3.37–P3.40  WOW: SOFTWARE $1 fills the frame → six gold blocks, $6 · THE STORY · results · you ← slide on the axis line
//   Z  P3.41        somebody else's company: the result passes to the manager                    ← pan down: desks under the bars
//   ZZ P3.42        the six blocks stand in the washing water · WHY DOES THAT PART HOLD?          ← pan up  · MID-ROLL 4 cut
import { createCanvas } from '@napi-rs/canvas';
import * as K from '../lib/f113_kit.mjs';
import * as Z from '../lib/f113_p3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, rise, prng, halo, dust, lin, rad, GOLD, CYAN, STEEL, AMBER, INK, PAPER, BOX, STREET, OFFICE, LEIT } = K;
const { lab, word, scrim, dim, path, look } = Z;
const TAU = Math.PI * 2;
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9$]/g, '');

export default async function p3(T) {
  const r = (id) => T.row(id).start, e = (id) => T.row(id).end;
  const byLine = {}; for (const x of T.words) (byLine[x.line] || (byLine[x.line] = [])).push(x);
  // w(id, 'word', n): start of the nth word of row id that starts with 'word' (first word of a phrase); fallback: a share of the row
  const w = (id, ph, n = 0) => { const q = String(ph).split(/\s+/).map(norm), ws = byLine[id] || []; let hit = 0;
    for (let i = 0; i + q.length <= ws.length; i++) if (q.every((p, j) => norm(ws[i + j].w).startsWith(p))) { if (hit++ === n) return ws[i].s; }
    console.warn(`[p3] word not found: ${id} "${ph}"`); return r(id) + .4 * (e(id) - r(id)); };
  const MR3 = T.MR(3), MR4 = T.MR(4);
  const S = (t, a, d = .45) => span(t, a, a + d);
  const shots = [];
  const add = (name, id, draw, out, o = {}) => { const s = { id, name, draw, out: out || K.out.cut(), ...o }; shots.push(s); return s; };

  // ================================================================ A · P3.01–P3.02 the week row
  const aA = r('2.80') - .8, tEvery = w('2.80', 'every'), tFew = w('2.80', 'few'), tLooking = w('2.80', 'looking'), tAnyone = w('2.80', 'anyone');
  const tEasy = w('2.81', 'easy'), tAnd = r('2.82'), tIs = w('2.82', 'is');
  const LITW = [0, 3, 5, 8, 10, -3, 13];   // the weeks that get a gold Tuesday
  const litAt = (wk) => (wk === 0 ? aA - 1 : wk === 3 ? tEvery : wk === 5 ? tFew : wk === 8 ? tFew + .45 : wk === 10 ? tAnyone : wk === -3 ? tEvery + .3 : tLooking);
  const HOLDW = 5;
  const camA = (t) => { const tx = Z.weekX(HOLDW, 1) + 76;
    return path(t, [[aA, { px: 960, py: 495, z: 1 }], [tEvery + .2, { px: 1240, py: 560, z: .86 }], [tLooking + .3, { px: 1640, py: 580, z: .74 }], [r('2.81') + .1, { px: tx, py: 520, z: 1.25 }], [tIs + 1.2, { px: tx, py: 540, z: 1.45 }]], { creep: .003, cx: 0 }); };
  // keep the start exact: at aA the tile [884, 452, 152, 86] sits where the clip pulled in (camera without breath for the first .3 s)
  const camA0 = (t) => { const c = camA(t), k = smooth(span(t, aA, aA + .8)); return { ...c, x: lerp(0, c.x, k), y: lerp(-45, c.y - 45 * (1 - k), k), z: lerp(1, c.z, k), fx: lerp(960, c.fx, k), fy: lerp(540, c.fy, k) }; };
  const dropOf = (t) => { const k = expoIn(span(t, tIs + .15, tIs + .75)), c = camA0(t), [x, y] = K.camPt(c, Z.weekX(HOLDW, 1) + 76, Z.WEEKROW.y + 86); return [x, lerp(y, 700, k), k]; };
  function sceneA(ctx, t) {
    K.night(ctx, t, { glow: [960, 520, 1100, .3], stars: 40, seed: 31 });
    const c = camA0(t); ctx.save(); K.applyCam(ctx, c);
    // the ground line under the row and the walker (you) who looks up at the gold tiles
    ctx.fillStyle = rgba('#8fa2d8', .25); ctx.fillRect(-2000, 760, 6000, 2);
    Z.weekRow(ctx, t, { lit: (wk) => (LITW.includes(wk) ? S(t, litAt(wk) - .05, .5) : 0), steel: (wk) => (wk === HOLDW ? S(t, tIs - .05, .5) : 0) });
    const wx = lerp(-260, 2600, span(t, aA, tLooking + 1.2) * .82 + .18 * span(t, tLooking + 1.2, tIs + 2)), stop = span(t, tLooking - .2, tLooking + .4) * (1 - span(t, r('2.81') - .2, r('2.81') + .3));
    K.you(ctx, wx, 760, 210, { t, pose: stop > .5 ? 'look' : 'walk', walk: t * 5.2, view: 'side', dir: 1, look: .5 * stop });
    ctx.restore();
    lab(ctx, 'A NEW TUESDAY', 140, 220, S(t, r('2.80') - .05) * (1 - S(t, r('2.81') - .4, .4)), { size: 44, col: GOLD.lit });
    lab(ctx, 'EVERY FEW WEEKS', 140, 280, S(t, tFew - .05) * (1 - S(t, r('2.81') - .4, .4)), { size: 44 });
    lab(ctx, 'FOR ANYONE LOOKING', 140, 340, S(t, tLooking - .1) * (1 - S(t, r('2.81') - .4, .4)), { size: 44 });
    word(ctx, 'too easy?', 960, 260, 110, S(t, tEasy - .1, .5) * (1 - S(t, tIs + .3, .4)), { col: P.cream });
    // "And it is.": the tile darkens to steel, its gold runs off as one drop (the drop becomes the opening of the next shot)
    const [dx, dy, dk] = dropOf(t); if (dk > 0) { halo(ctx, dx, dy, 60, .8, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.ellipse(dx, dy, 12, 12 + 10 * Math.sin(Math.PI * dk), 0, 0, TAU); ctx.fill(); }
  }
  add('P3.01', '2.80', sceneA, null, { pre: .8 });
  add('P3.02', '2.81', sceneA, K.out.iris([960, 700, 34], { lead: .35, dur: 1.1, pushA: .3 }));

  // ================================================================ B · P3.03 the sea chart: an opening, others find it, the speed
  const aB = r('2.83') - .3, tOpen = w('2.83', 'open'), tOthers = w('2.84', 'Others'), tAlways = w('2.85', 'always'), tSpeed = w('2.86', 'speed'), tNewIs = w('2.86', 'new');
  const PB1 = { x: 960, y: 640, r: 190 }, PB2 = { x: 1460, y: 380, r: 150 };
  const camB = (t) => path(t, [[aB, { px: 960, py: 640, z: 1.55 }], [tSpeed - .4, { px: 1060, py: 580, z: 1.3 }], [r('2.87'), { px: 1300, py: 460, z: 1.45 }]], { cx: 0 });
  function sceneB(ctx, t) {
    const c = camB(t), f1 = span(t, tOthers - .1, tAlways + .9), o2 = S(t, tNewIs - .2, .6), f2 = span(t, tSpeed + .05, tSpeed + .75);
    K.seaChart(ctx, t, { cam: c, pools: [{ ...PB1, open: S(t, aB - .1, .9), fill: f1, n: 18, bs: 1.4 }, { ...PB2, open: o2, fill: f2, n: 22, speed: 3, bs: 1.3 }] });
    // speed lines along the fast stream (harbor mouth → pool 2)
    const sk = Math.sin(Math.PI * span(t, tSpeed - .05, tSpeed + 1.1)); if (sk > 0) { ctx.save(); K.applyCam(ctx, c); ctx.globalCompositeOperation = 'lighter'; const [mx, my] = K.SEA_CHART.mouth, rr = prng(4);
      for (let i = 0; i < 16; i++) { const q = (t * 2.2 + rr()) % 1, x = lerp(mx, PB2.x, q), y = lerp(my, PB2.y, q) + (rr() - .5) * 90, L = 90; const ang = Math.atan2(PB2.y - my, PB2.x - mx);
        ctx.strokeStyle = rgba(WATERCORE, .5 * sk); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.cos(ang) * L, y - Math.sin(ang) * L); ctx.stroke(); } ctx.restore(); }
    const [px, py] = K.camPt(c, PB1.x, PB1.y + 190);
    lab(ctx, 'AN OPENING', px, py, S(t, tOpen - .2) * (1 - S(t, tSpeed - .3, .4)), { align: 'center', col: GOLD.lit, size: 44 });
    lab(ctx, 'OTHERS FIND IT', px, py + 60, S(t, tOthers - .05) * (1 - S(t, tSpeed - .3, .4)), { align: 'center', size: 42 });
    scrim(ctx, 400, 220, 700, 200, S(t, tAlways - .1));
    word(ctx, 'always true', 420, 250, 96, S(t, tAlways - .1, .5) * (1 - S(t, r('2.87') - .5, .4)), { col: P.cream });
    const [qx, qy] = K.camPt(c, PB2.x, PB2.y - 150); lab(ctx, 'THE SPEED IS NEW', qx, qy, S(t, tSpeed - .1), { align: 'center', col: CYAN.body, size: 46 });
  }
  const WATERCORE = K.WATER.core;
  // P3.03 → P3.04 (round 2: no portal): the camera tilts down off the chart; the fast boat's wake runs on as a cream line and lands as the
  // first written line of the sheet on the desk (Träger: wake → text line)
  const wakeOver = (ctx, e0, t) => { const k = sineIO(e0), [ax, ay] = K.camPt(camB(t), PB2.x - 40, PB2.y + 30), [bx0, by0] = K.camPt(camC(t), 725, 587), [bx1] = K.camPt(camC(t), 1195, 587);
    const sx = lerp(ax, (bx0 + bx1) / 2, k), sy = lerp(ay - H * e0, by0 + H * (1 - e0), k), L = lerp(90, bx1 - bx0, k); ctx.save(); ctx.globalCompositeOperation = 'lighter'; halo(ctx, sx + L / 2, sy, 60, .6 * Math.sin(Math.PI * e0), K.WATER.lit, K.WATER.core); ctx.restore();
    ctx.fillStyle = rgba(mixHex(K.WATER.core, PAPER.ink, k), .9); ctx.fillRect(sx - L / 2, sy - 4, L, 8); };
  // round 3 (no panel): the water drains off the chart, the desk lies behind it; the fast gold boat rides the sinking water down and lands as
  // the drop of light at the start of the first line on the sheet (Träger: boat → light drop → pen point)
  const boatDrop = (ctx, e0, t) => { const k = sineIO(e0), [ax, ay] = K.camPt(camB(t), PB2.x, PB2.y), [bx, by] = K.camPt(camC(t), 725, 587), x = lerp(ax, bx, k), y = lerp(ay, by, k) - 140 * Math.sin(Math.PI * k), m = span(e0, .55, 1);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; halo(ctx, x, y, lerp(90, 60, m), .8, GOLD.base, GOLD.core); ctx.restore();
    if (m < 1) { ctx.save(); ctx.globalAlpha *= 1 - m; K.chartBoat(ctx, x, y, 2.6, Math.atan2(by - ay, bx - ax), { col: GOLD.base, wake: .6 }); ctx.restore(); }
    if (m > 0) { ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.ellipse(x, y, 12 * m, 12 * m + 8 * Math.sin(Math.PI * m), 0, 0, TAU); ctx.fill(); } };
  add('P3.03', '2.83', sceneB, Z.drain({ lead: .55, dur: 1.2, over: boatDrop }), { pre: .3 });

  // ================================================================ C · P3.04–P3.07 the desk → JASPER (one draw, the camera tilts up off the desk)
  const aC = r('2.87') - .25, tTue = w('2.87', 'Tuesday'), tWrite = w('2.87', 'write'), tDecent = w('2.87', 'decent'), tPara = w('2.87', 'paragraph');
  const tJasper = w('2.88', 'Jasper'), tWrapped = w('2.88', 'wrapped'), tProduct = w('2.88', 'product'), tSell = w('2.89', 'sell'), tAd = w('2.89', 'ad');
  const tSeventy = w('2.90', 'Seventy'), tCust = w('2.90', 'customers'), tValued = w('2.91', 'valued'), tBillion = w('2.91', 'billion');
  const tChat = w('2.92', 'ChatGPT'), tAnyone2 = w('2.92', 'anyone'), tThem = w('2.92', 'themselves'), tCut = w('2.93', 'cut'), tGo = w('2.93', 'go');
  const DX = 960, DY = 400;   // the disc (the model) stays here through the whole scene
  const camC = (t) => path(t, [[aC, { px: 960, py: 600, z: 1.3 }], [tPara, { px: 960, py: 560, z: 1.2 }], [tJasper + .6, { px: 960, py: 430, z: 1.45 }], [r('2.90') - .3, { px: 1000, py: 450, z: 1.2 }], [tChat - .2, { px: 1060, py: 500, z: 1.12 }], [tCut - .15, { px: 1010, py: 515, z: .86 }], [e('2.93') + 1, { px: 1000, py: 525, z: .85 }]], { cx: 0 });   // round 4: z .85–.86 × creep ≈ .96 on screen: ring + six cards inside x ≤ 1800
  const boxX = (t) => lerp(DX, 640, sineIO(span(t, tSeventy - .4, tSeventy + .6)));
  function sceneC(ctx, t) {
    K.night(ctx, t, { glow: [960, 420, 1000, .32], stars: 30, seed: 41 });
    const c = camC(t); ctx.save(); K.applyCam(ctx, c);
    // the desk (falls away as the camera tilts up when the box wraps the model)
    const off = 760 * sineIO(span(t, tJasper - .5, tWrapped + .3)), bx = boxX(t);
    if (off < 760) { ctx.save(); ctx.translate(0, off);
      ctx.fillStyle = lin(ctx, 0, 760, 0, 1100, [[0, mixHex('#26306c', AMBER.shade, .35)], [.05, '#1a2358'], [1, '#0a1036']]); ctx.fillRect(-200, 760, 2400, 600); ctx.fillStyle = rgba(AMBER.lit, .35); ctx.fillRect(-200, 760, 2400, 3);
      // the lamp (hero light), its pool on the desk
      ctx.strokeStyle = '#2a3576'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(380, 760); ctx.lineTo(430, 520); ctx.lineTo(560, 470); ctx.stroke();
      ctx.fillStyle = '#2f3b80'; ctx.beginPath(); ctx.moveTo(530, 450); ctx.lineTo(620, 480); ctx.lineTo(590, 520); ctx.closePath(); ctx.fill(); halo(ctx, 600, 510, 120, .7, AMBER.base, AMBER.core);
      ctx.save(); ctx.translate(820, 770); ctx.scale(1, .2); ctx.fillStyle = rad(ctx, 0, 0, 520, [[0, rgba(AMBER.lit, .3)], [1, rgba(AMBER.lit, 0)]]); ctx.fillRect(-520, -520, 1040, 1040); ctx.restore();
      // the sheet lying on the desk (tilted toward you), lines written one by one; a cyan beam from the disc to the pen point
      const pen = Z.sheet(ctx, 960, 655, 560, 190, span(t, tWrite - .2, tPara + .6), { lines: 6, rot: -.02 });
      if (pen && t < tPara + .6) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .65); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(DX, DY + 60 - off); ctx.lineTo(pen[0], pen[1]); ctx.stroke(); halo(ctx, pen[0], pen[1], 30, .9, CYAN.deep, CYAN.core); ctx.restore(); }
      K.tueTile(ctx, 1380, 700, 120, S(t, tTue - .1, .6));
      ctx.restore(); }
    // JASPER: the product box wraps the model
    const wr = S(t, tJasper - .1, .8), cut = S(t, tCut - .1, .8);
    Z.productBox(ctx, bx, DY + 10, 360, 380, t, { wrap: wr, name: 'JASPER', cut });
    K.disc(ctx, lerp(DX, bx, 1), DY + 40 * wr, 84, t, { arrive: S(t, aC - .3, .7), think: t < tPara + .6 ? .8 : .4, bright: .6 * (1 - cut) });
    // in: YOUR PRODUCT → out: YOUR AD
    const inK = sineIO(span(t, tSell - .5, tSell + .3)), outK = S(t, tAd - .15, .6), cardsOff = S(t, tSeventy - .5, .5);
    if (inK > 0 && cardsOff < 1) { ctx.save(); ctx.globalAlpha *= 1 - cardsOff; const ix = lerp(500, bx - 120, sineIO(span(t, tSell + .4, tAd))); ctx.fillStyle = PAPER.body; ctx.beginPath(); ctx.roundRect(ix - 70, DY - 50, 140, 110, 12); ctx.fill(); K.tradeIcon(ctx, 'cake', ix, DY + 4, 1.4, PAPER.ink);
      lab(ctx, 'YOUR PRODUCT', ix, DY + 120, inK * (1 - S(t, lerp(tSell + .4, tAd, .2), .3)), { align: 'center', size: 40 }); ctx.restore(); }
    if (outK > 0 && cardsOff < 1) { ctx.save(); ctx.globalAlpha *= 1 - cardsOff; Z.adCard(ctx, lerp(bx + 60, 1500, expoOut(outK)), DY - 10, 1, outK); lab(ctx, 'YOUR AD', 1500, DY + 190, outK, { align: 'center', size: 44, col: GOLD.lit }); ctx.restore(); }
    // 70,000 CUSTOMERS: the ad card multiplies into a field of customer dots (right)
    const cu = span(t, tSeventy - .2, tCust + .9), chatOff = S(t, tChat - .3, .6); if (cu > 0) { const rr = prng(70); ctx.save(); ctx.globalAlpha *= 1 - .75 * chatOff;
      for (let i = 0; i < 700; i++) { const tx = 1040 + (i % 35) * 22 + (rr() - .5) * 6, ty = 150 + Math.floor(i / 35) * 22 + (rr() - .5) * 6, k = sineIO(span(cu, (i / 700) * .7, (i / 700) * .7 + .3)); if (k <= 0) continue;
        ctx.fillStyle = rgba(mixHex('#8fa2e6', GOLD.lit, .25), .85); ctx.beginPath(); ctx.arc(lerp(1500, tx, k), lerp(DY, ty, k), 4, 0, TAU); ctx.fill(); } ctx.restore(); }
    // the valuation bar (gold, vertical, beside the box); cut down when ChatGPT arrives
    const vu = S(t, tValued - .1, 1.2), vh = 520 * expoOut(vu), lost = sineIO(span(t, tCut - .05, tCut + .6)), vx = bx + 220;
    if (vu > 0) { const keep = vh * (1 - .55 * lost); ctx.fillStyle = lin(ctx, 0, 800 - vh, 0, 800, [[0, mixHex(GOLD.lit, STEEL.shade, lost)], [1, mixHex(GOLD.shade, STEEL.deep, lost)]]); ctx.beginPath(); ctx.roundRect(vx, 800 - keep, 70, keep, 8); ctx.fill();
      if (lost > 0) { ctx.save(); ctx.globalAlpha *= 1 - span(t, tCut + .3, tCut + 1.2); ctx.translate(vx + 35 + 60 * lost, 800 - keep - (vh - keep) / 2 + 300 * expoIn(span(t, tCut + .1, tCut + 1.1))); ctx.rotate(.6 * lost); ctx.fillStyle = STEEL.shade; ctx.fillRect(-35, -(vh - keep) / 2, 70, vh - keep); ctx.restore(); K.strike(ctx, vx - 20, 800 - keep - 4, 110, S(t, tCut, .4), { lw: 6, tilt: 0 }); }
      else halo(ctx, vx + 35, 800 - vh, 90, .5 * vu, GOLD.base, GOLD.core); }
    // ChatGPT: a big cyan ring lands (heavy), ad cards spawn from it for anyone
    const ru = S(t, tChat - .15, .7), land = expoIn(clamp(ru * 1.3)), RX = 1480, RY = 360;
    if (ru > 0) { Z.bigRing(ctx, RX, lerp(-200, RY, land), 180, t, { a: clamp(ru * 3) }); if (ru > .75) dust(ctx, 51, 18, RX, RY + 150, 200, 30, t, .7 * (1 - S(t, tChat + .6, .8)), CYAN.body);
      const sp = span(t, tAnyone2 - .2, tThem + .6); for (let i = 0; i < 6; i++) { const k = expoOut(span(sp, i * .1, i * .1 + .45)); if (k <= 0) continue; const tx = 1130 + i * 130, ty = 760; Z.adCard(ctx, lerp(RX, tx, k), lerp(RY, ty - 120, k), .42, k); K.folk(ctx, tx, 880, 150, { t, seed: i, a: k }); } }
    // Jasper lets people go: small figures walk out of the box to the left
    const lg = span(t, tGo - .6, tGo + 2.2); for (let i = 0; i < 4; i++) { const k = span(lg, i * .12, i * .12 + .6); if (k <= 0) continue; K.folk(ctx, lerp(bx - 60, bx - 380 - i * 40, sineIO(k)), 880, 130, { t, seed: 2 + i, pose: 'walk', walk: t * 5 + i, view: 'side', dir: -1, a: 1 - span(k, .7, 1) }); }
    ctx.restore();
    // type (screen space)
    word(ctx, '2021', 260, 230, 120, S(t, tTue - .1, .6) * (1 - S(t, tJasper - .4, .4)));
    lab(ctx, 'A DECENT PARAGRAPH', 140, 300, S(t, tDecent - .1) * (1 - S(t, tJasper - .4, .4)), { size: 44 });
    const [nx, ny] = K.camPt(c, 1660, 230); word(ctx, '70,000', nx - 140, ny - 40, 130, S(t, tSeventy - .05, .6) * (1 - S(t, tChat - .4, .4)), { col: P.cream });
    lab(ctx, 'CUSTOMERS', nx - 140, ny + 20, S(t, tCust - .05) * (1 - S(t, tChat - .4, .4)), { align: 'center', size: 44 });
    const [vx2, vy2] = K.camPt(c, boxX(t) + 255, 800 - 540); word(ctx, '$1.5 billion', vx2 + 60, vy2 - 30, 92, S(t, tBillion - .1, .6) * (1 - S(t, tCut - .1, .5)), { align: 'left' });
    lab(ctx, 'VALUED AT', vx2 + 60, vy2 + 20, S(t, tValued) * (1 - S(t, tCut - .1, .5)), { size: 40 });
    const [rx2, ry2] = K.camPt(c, RX, RY - 210); lab(ctx, 'CHATGPT · NOV 2022', rx2, ry2, S(t, tChat + .1), { align: 'center', col: CYAN.body, size: 44 });
    lab(ctx, 'ANYONE', rx2, K.camPt(c, RX, RY + 214)[1], S(t, tAnyone2), { align: 'center', size: 40 });   // round 4: tied to the camera (it sat on the cards once the camera pulled back)
    lab(ctx, 'FORECAST CUT', 140, 800, S(t, tCut) , { size: 42, col: STEEL.lit });
  }
  const winJ = (t) => { const c = camC(t), [x, y] = K.camPt(c, boxX(t), DY + 10); return [x - 150 * c.z, y - 160 * c.z, 300 * c.z, 320 * c.z]; };
  add('P3.04', '2.87', sceneC, null, { pre: .25 });
  add('P3.05', '2.88', sceneC); add('P3.06', '2.90', sceneC);
  // P3.07 → P3.08: the box shrinks into its pool on the sea chart (pull)
  const PD = { x: 900, y: 600, r: 200 };
  // round 2 (no pull): the water rises over the desk scene; the box sinks with it and lands as Jasper's pool on the chart
  const boxSink = (ctx, e0, t, yW) => { const k = sineIO(e0), [bx, by] = K.camPt(camC(t), boxX(t), DY + 10), [px, py] = K.camPt(camD(t), PD.x, PD.y), x = lerp(bx, px, k), y = lerp(by, py, k), s = lerp(1, .55, k);
    ctx.save(); ctx.globalAlpha *= 1 - span(e0, .7, 1); ctx.strokeStyle = rgba(mixHex(STEEL.shade, GOLD.lit, k), .9); ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(x - 180 * s, y - 190 * s, 360 * s, 380 * s, 26 * s); ctx.stroke(); ctx.restore(); };
  add('P3.07', '2.92', sceneC, Z.flood({ lead: .55, dur: 1.2, over: boxSink }));

  // ================================================================ D · P3.08 Jasper's pool fills; a big ship docks over it
  const aD = r('2.94') - .25, tCloses = w('2.94', 'closes'), tHead = w('2.95', 'head'), tOver = w('2.95', 'over'), tAny3 = w('2.96', 'anyone'), tBigger = w('2.96', 'bigger'), tOwns = w('2.96', 'owns');
  const camD = (t) => path(t, [[aD, { px: 900, py: 580, z: 1.45 }], [e('2.96') + 1, { px: 980, py: 560, z: 1.3 }]], { cx: 0 });
  function sceneD(ctx, t) {
    const c = camD(t), fill = span(t, tCloses - .5, tOver + .6) * .7 + .3 * span(t, tAny3 - .2, tAny3 + .9);
    K.seaChart(ctx, t, { cam: c, pools: [{ ...PD, open: 1, fill, n: 30, speed: 1.4, bs: 1.4 }, { x: 1500, y: 300, r: 100, dark: true }, { x: 1650, y: 760, r: 110, dark: true }] });
    // the bigger one: a huge steel ship docks over the pool
    const sh = sineIO(span(t, tBigger - .4, tOwns + .5)); if (sh > 0) { ctx.save(); K.applyCam(ctx, c); K.chartBoat(ctx, lerp(2300, PD.x + 30, sh), lerp(420, PD.y - 10, sh), 9, Math.PI + lerp(-.35, 0, sh), { wake: 1 - sh * .7, col: STEEL.shade }); ctx.restore(); }
    const [px, py] = K.camPt(c, PD.x, PD.y - 230); lab(ctx, 'JASPER', px, py, S(t, aD + .1), { align: 'center', col: GOLD.lit, size: 46 });
    lab(ctx, 'HEAD START', 140, 220, S(t, tHead - .1), { size: 46, col: GOLD.lit }); K.strike(ctx, 136, 204, K.capsW('HEAD START', 46, .16), S(t, tOver - .05, .5), { lw: 8 });
    lab(ctx, 'ANYONE CAN DO IT', 140, 740, S(t, tAny3 - .05), { size: 44 });
    lab(ctx, 'SOMEONE BIGGER OWNS IT', 140, 802, S(t, tBigger - .05), { size: 44, col: STEEL.lit });
  }
  add('P3.08', '2.94', sceneD, Z.stripes(9, { y0: 560, lead: .55, dur: 1.2 }), { pre: .25 });

  // ================================================================ E · P3.09 the field: the first family, a lifetime, generations
  const aE = r('2.97') - .2, tFirst = w('2.97', 'first'), tLife = w('2.97', 'lifetime'), tFam = w('2.98', 'family'), tGood = w('2.98', 'good'), tFarmed = w('2.98', 'farmed'), tGen = w('2.98', 'generations');
  const camE = (t) => path(t, [[aE, { px: 960, py: 600, z: 1.12 }], [e('2.98') + 1, { px: 1060, py: 600, z: 1.0 }]], { cx: 0 });
  const genAt = [tFarmed - .2, tFarmed + .55, tGen + .1];
  const BARY = 1000;
  function sceneE(ctx, t, noBar) {
    const c = camE(t); ctx.save(); K.applyCam(ctx, c); Z.field(ctx, t, { gold: S(t, tFirst, 1) });
    // the first flag in the field
    const fl = S(t, tFirst - .1, .6); if (fl > 0) { const fx = 980, fy = 760; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx, fy - 110 * back(fl)); ctx.stroke(); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.moveTo(fx, fy - 110 * back(fl)); ctx.lineTo(fx + 60 * fl + 4 * Math.sin(t * 3), fy - 92 * back(fl)); ctx.lineTo(fx, fy - 74 * back(fl)); ctx.closePath(); ctx.fill(); halo(ctx, fx + 20, fy - 92, 70, .5 * fl, GOLD.base, GOLD.lit); }
    // the family at the edge of the field: generations pass (each family walks into the field, the next steps up to the same edge)
    for (let g = 0; g < 4; g++) { const tin = g === 0 ? aE - 1 : genAt[g - 1], tout = g < 3 ? genAt[g] : 1e9, kin = sineIO(span(t, tin, tin + .7)), kout = sineIO(span(t, tout, tout + .9)); if (kin <= 0 || kout >= 1) continue;
      const bx = 1360 - 200 * kout, sc = 1 - .45 * kout, by = 900 - 120 * kout, al = kin * (1 - kout);
      K.folk(ctx, bx - 70 * sc, by, 290 * sc, { t, kind: 'coat', a: al, view: 'back', seed: g });
      K.folk(ctx, bx + 30 * sc, by, 270 * sc, { t, kind: 'apron', a: al, view: 'back', seed: g + 1 });
      K.folk(ctx, bx + 110 * sc, by, lerp(150, 200, span(t, tin, tin + 1.4)) * sc, { t, kind: 'cap', a: al, view: 'back', seed: g + 2 }); }
    ctx.restore();
    if (!noBar) { const bu = span(t, tLife - .2, tLife + .8) * .35 + .65 * sineIO(span(t, tFarmed - .2, tGen + .7)); if (bu > 0) Z.stackBarAt(ctx, 330, BARY, lerp(330, 1700, bu), 46, { fade: bu > .65 }); }
    lab(ctx, 'FIRST', 940, 600, S(t, tFirst), { size: 44, col: GOLD.lit, align: 'center' });
    lab(ctx, 'A LIFETIME', 330, BARY - 22, S(t, tLife - .05) * (1 - S(t, tGen - .3, .3)), { size: 42, col: GOLD.lit });
    lab(ctx, 'GENERATIONS', 330, BARY - 22, S(t, tGen - .05) * (noBar ? 0 : 1), { size: 42, col: GOLD.lit });
  }
  // ================================================================ F · P3.10 / P3.13 the head-start stack
  const aF = r('2.99') - .55, tJas2 = w('2.99', 'Jasper'), tTwo = w('2.99', 'two'), tGiant = w('2.99', 'giant'), tPod = w('2.100', 'podcast'), tOne = w('2.100', 'one');
  const tCount = w('2.105', 'count'), tWeeks = w('2.105', 'weeks');
  const WK = Z.STACK.wk, BW = [1700 - 330, 104 * WK, 52 * WK, 12 * WK];
  const camF = (t) => { if (t < r('2.101')) return path(t, [[aF, { px: 980, py: 500, z: 1.2 }], [tOne + .2, { px: 940, py: 540, z: 1.22 }], [r('2.101'), { px: 700, py: 690, z: 1.4 }]], { cx: 0 });
    return path(t, [[r('2.105') - .8, { px: 800, py: 560, z: 1.25 }], [r('2.105') + .6, { px: 900, py: 540, z: 1.2 }]], { cx: 0 }); };
  function sceneF(ctx, t) {
    K.night(ctx, t, { glow: [900, 520, 1000, .3], stars: 30, seed: 52 });
    const c = camF(t), late = t > r('2.104'); ctx.save(); K.applyCam(ctx, c);
    if (t >= TRANS_F || t > r('2.101')) Z.stackBar(ctx, 0, BW[0], 1, { fade: true });
    Z.stackBar(ctx, 1, BW[1], S(t, tTwo - .2, .9));
    Z.stackBar(ctx, 2, BW[2], S(t, tOne - .2, .8));
    // the empty slot waits (dashed), or holds the 12 weeks once OpenClaw is told
    const y3 = Z.STACK.y0 + 3 * Z.STACK.dy; if (!late) { const k = S(t, tOne + .3, .6); ctx.save(); ctx.globalAlpha *= k * (.6 + .4 * Math.sin(t * 3)); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.roundRect(Z.STACK.x, y3, 300, Z.STACK.h, 23); ctx.stroke(); ctx.restore(); }
    else if (t >= TR13) Z.stackBar(ctx, 3, BW[3], 1);
    // the giant moves in at the end of Jasper's bar
    const gk = S(t, tGiant - .1, .6); if (gk > 0) K.disc(ctx, Z.STACK.x + BW[1] + 50, Z.STACK.y0 + Z.STACK.dy + 23, 34, t, { arrive: gk, think: .5 });
    // "count the weeks": the shortest bar flares
    const ck = S(t, tWeeks - .1, .5); if (ck > 0) halo(ctx, Z.STACK.x + BW[3] / 2, y3 + 23, 160, .7 * ck, GOLD.base, GOLD.core);
    ctx.restore();
    const L = (i) => K.camPt(c, Z.STACK.x, Z.STACK.y0 + i * Z.STACK.dy - 16), V = (i, w0) => K.camPt(c, Z.STACK.x + w0 + 90, Z.STACK.y0 + i * Z.STACK.dy + 40);
    lab(ctx, 'HEAD STARTS', 140, 150, S(t, aF + .3) * (t < r('2.104') ? 1 - S(t, r('2.101') - 1, .3) : 1), { size: 46, col: P.cream });
    lab(ctx, 'FIRST ON GOOD LAND · GENERATIONS', ...L(0).slice(0, 2), t > r('2.101') ? 1 : S(t, TRANS_F - .3, .5), { size: 40, col: GOLD.lit });
    lab(ctx, 'JASPER', ...L(1).slice(0, 2), S(t, tJas2 - .1), { size: 40 });
    K.countLine(ctx, '≈ 2 YEARS', '104 WEEKS', ...V(1, BW[1]).slice(0, 2), 52, S(t, tCount - .05, .5), { align: 'left', serif: true });
    lab(ctx, 'THE PODCAST TEAM', ...L(2).slice(0, 2), S(t, tPod - .1), { size: 40 });
    if (t > tOne - .2) K.countLine(ctx, '≈ 1 YEAR', '52 WEEKS', ...V(2, BW[2]).slice(0, 2), 52, S(t, tCount + .1, .5), { align: 'left', serif: true });
    if (late) { const lk = S(t, TR13 - .2, .5); lab(ctx, 'OPENCLAW', ...L(3).slice(0, 2), lk, { size: 40, col: CYAN.body }); const [x, y] = V(3, BW[3]); K.big(ctx, [['12 WEEKS', .8]], x, y, 52, lk, { col: GOLD.lit }); }
  }
  const slotWin = (t) => { const c = camF(t); return Z.win169(c, Z.STACK.x + 150, Z.STACK.y0 + 3 * Z.STACK.dy + 23, 300); };
  // the field's bar rises into row 0 of the stack: the camera tilts up, the bar carries over (screen-space overlay)
  // round 2: the field sinks away (no empty in-between frame); the LIFETIME / GENERATIONS bar rises and becomes row 0 of HEAD STARTS
  const TRANS_F = aF + .65;
  const toStack = Z.lift({ lead: .5, dur: 1.15, over: (ctx, e0, t) => { const k = sineIO(e0), c = camF(t), [x0, y0, z] = K.camPt(c, Z.STACK.x, Z.STACK.y0), [x1] = K.camPt(c, Z.STACK.x + BW[0], Z.STACK.y0);
    Z.stackBarAt(ctx, lerp(330, x0, k), lerp(BARY, y0, k), lerp(1700, x1, k), lerp(46, 46 * z, k), { fade: true });
    lab(ctx, 'GENERATIONS', lerp(330, x0, k), lerp(BARY, y0, k) - 22, 1 - span(e0, .6, 1), { size: 42, col: GOLD.lit }); } });
  add('P3.09', '2.97', (ctx, t) => sceneE(ctx, t, t > aF - .5), toStack, { pre: .2 });
  // round 3 (no rectangle): the gold ball at the end of the PODCAST bar flies onto the OpenClaw laptop screen; the scene spreads out of it
  const lapPt = (t) => { const q = lapQ(t); return [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2]; };
  const ballFly = (ctx, u, t) => { const k = sineIO(span(u, 0, .42)), c = camF(t), [ax, ay] = K.camPt(c, Z.STACK.x + BW[2] + 26, Z.STACK.y0 + 2 * Z.STACK.dy + 23), [bx, by] = lapPt(t), x = lerp(ax, bx, k), y = lerp(ay, by, k) - 160 * Math.sin(Math.PI * k), a = 1 - span(u, .45, .7);
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'lighter'; halo(ctx, x, y, 90, .8, GOLD.base, GOLD.core); ctx.restore(); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(x, y, 20, 0, TAU); ctx.fill(); ctx.restore(); };
  add('P3.10', '2.99', (ctx, t) => sceneF(ctx, t), Z.spread(lapPt, { lead: .5, dur: 1.3, col: CYAN.body, start: .4, over: ballFly }), { pre: .55 });

  // ================================================================ G · P3.11–P3.12 OpenClaw
  const aG = r('2.101') - .1, tClaw = w('2.101', 'OpenClaw'), tProg = w('2.101', 'programmer'), tAway = w('2.101', 'away'), tFree = w('2.101', 'free');
  const tNearly = w('2.102', 'Nearly'), tHund = w('2.102', 'hundred'), tFav = w('2.102', 'favorite'), tTwelve = w('2.103', 'twelve'), tRel = w('2.103', 'release'), tJoined = w('2.103', 'joined'), tOAI = w('2.103', 'OpenAI');
  const tHired = w('2.104', 'Hired'), tBeaten = w('2.104', 'beaten');
  // round 2: one wide stage at z ≈ 1; the 12-week strip is the floor the programmer walks along (release at the desk → OpenAI's ring),
  // centred at y ≈ 740, 12 WEEKS ≥ 60 px; HIRED ✓ / BEATEN ≥ 90 px side by side in the middle of the top band
  const GG = 720, RG = [1250, 560, 170], PILE = [1660, GG], STRIP = [600, RG[0]];
  const camG = (t) => path(t, [[aG, { px: 660, py: 560, z: 1.6 }], [tNearly, { px: 960, py: 575, z: 1.0 }], [e('2.104') + .6, { px: 1000, py: 570, z: 1.03 }]], { cx: 0, creep: .002 });
  const walkG = (t) => sineIO(span(t, tJoined - .9, tOAI + .45));
  function sceneG(ctx, t) {
    K.night(ctx, t, { glow: [900, 520, 1000, .3], stars: 30, seed: 61 });
    const c = camG(t); ctx.save(); K.applyCam(ctx, c);
    ctx.fillStyle = lin(ctx, 0, GG, 0, GG + 500, [[0, '#1a2358'], [1, '#0a1036']]); ctx.fillRect(-600, GG, 3200, 600); ctx.fillStyle = rgba('#8fa2d8', .3); ctx.fillRect(-600, GG, 3200, 2);
    // the desk and laptop
    ctx.fillStyle = '#26306c'; ctx.fillRect(420, 600, 420, 16); ctx.fillRect(440, 616, 12, 104); ctx.fillRect(808, 616, 12, 104);
    Z.laptop(ctx, 640, 600, .9, .8 + .2 * Math.sin(t * 2));
    // the 12-week strip on the floor: release (at the desk) → joined (at the ring); 12 ticks light one by one
    const sk = S(t, tTwelve - .15, 1.1); if (sk > 0) { const x1 = lerp(STRIP[0], STRIP[1], sineIO(sk)); ctx.fillStyle = rgba(INK.sub, .18); ctx.beginPath(); ctx.roundRect(STRIP[0], GG + 10, STRIP[1] - STRIP[0], 26, 13); ctx.fill();
      Z.stackBarAt(ctx, STRIP[0], GG + 10, x1, 26, {}); for (let i = 0; i <= 12; i++) { const x = lerp(STRIP[0], STRIP[1], i / 12); if (x > x1 + 1) break; ctx.fillStyle = rgba('#2a1c08', .55); ctx.fillRect(x - 1.5, GG + 14, 3, 18); } }
    // the programmer: stands up from the laptop, walks the strip into the ring (walk cycle)
    const wk = walkG(t), px = lerp(560, RG[0], wk), inRing = span(t, tOAI + .3, tHired);
    K.folk(ctx, px, GG, 260, { t, kind: 'hoodie', pose: wk > 0 && wk < 1 ? 'walk' : 'stand', walk: t * 5.5, view: wk > 0 ? 'side' : 'back', dir: 1, a: 1 - .25 * inRing });
    // the tool given away: a cyan tile flies off the screen to the world, a FREE tag
    const gv = sineIO(span(t, tAway - .3, tFree + .5)); if (gv > 0) { const x = lerp(640, 1060, gv), y = lerp(530, 250, gv) - 120 * Math.sin(Math.PI * gv), fa = 1 - S(t, tTwelve - .3, .5); ctx.save(); ctx.globalAlpha *= fa; ctx.fillStyle = CYAN.body; ctx.beginPath(); ctx.roundRect(x - 34, y - 34, 68, 68, 14); ctx.fill(); halo(ctx, x, y, 80, .6, CYAN.deep, CYAN.core); ctx.fillStyle = '#0a1036'; ctx.beginPath(); ctx.arc(x, y, 14, 0, TAU); ctx.fill();
      K.tag(ctx, 'FREE', x, y + 74, S(t, tFree - .1, .5), { size: 34, col: GOLD.shade }); ctx.restore(); }
    // stars rain into a pile (≈ 200,000 programmers marked it as a favorite)
    ctx.save(); ctx.globalAlpha *= 1 - .45 * S(t, tJoined - .4, .6); Z.starPile(ctx, t, PILE[0], PILE[1], 440, 220, span(t, tNearly - .1, tFav + .4)); ctx.restore();
    // the OpenAI ring (the figure walks into it)
    const rk = S(t, tJoined - .3, .8); if (rk > 0) Z.bigRing(ctx, RG[0], RG[1], RG[2] * expoOut(rk), t, { a: clamp(rk * 2) });
    ctx.restore();
    const P2 = (x, y) => K.camPt(c, x, y).slice(0, 2), top = 1 - S(t, tTwelve - .4, .4);
    lab(ctx, 'OPENCLAW', 140, 220, S(t, tClaw - .1) * top, { size: 48, col: CYAN.body });
    lab(ctx, 'ONE PROGRAMMER', 140, 280, S(t, tProg - .1) * top, { size: 42 });
    const [hx, hy] = P2(PILE[0], 470); word(ctx, '200,000', hx, hy, 110, S(t, tHund - .1, .6) * (1 - S(t, tJoined - .5, .4)), { col: GOLD.lit });
    lab(ctx, 'PROGRAMMERS ★', hx, hy + 60, S(t, tHund + .2) * (1 - S(t, tJoined - .5, .4)), { size: 42, align: 'center' });
    const [sx, sy] = P2((STRIP[0] + STRIP[1]) / 2, GG + 100); K.big(ctx, [['12 WEEKS', .8]], sx, Math.min(812, sy), 66, S(t, tTwelve, .5), { align: 'center', col: GOLD.lit });
    const [ox, oy] = P2(RG[0], RG[1] - RG[2] - 40); lab(ctx, 'OPENAI', ox, oy, S(t, tOAI - .1), { size: 46, col: CYAN.body, align: 'center' });
    // Hired, not beaten: two words side by side in the middle of the top band
    scrim(ctx, 960, 190, 1100, 200, S(t, tHired - .3, .5));
    word(ctx, 'hired', 700, 215, 100, S(t, tHired - .08, .45), { col: GOLD.lit });
    K.Q.tick(ctx, 860, 180, 70, S(t, tHired + .1, .4));
    word(ctx, 'beaten', 1210, 215, 100, S(t, tBeaten - .1, .45), { col: STEEL.lit });
    K.strike(ctx, 1060, 182, 300, S(t, tBeaten + .25, .45), { lw: 9 });
  }
  const lapQ = (t) => { const c = camG(t), [x0, y0] = K.camPt(c, 550, 474), [x1, y1] = K.camPt(c, 730, 591); return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; };
  const slotQ = (t) => { const c = camF(t), y3 = Z.STACK.y0 + 3 * Z.STACK.dy, [x0, y0] = K.camPt(c, Z.STACK.x, y3), [x1, y1] = K.camPt(c, Z.STACK.x + 300, y3 + Z.STACK.h); return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; };
  add('P3.11', '2.101', sceneG, null, { pre: .1 });
  // round 2 (no pull): the camera tilts up from the floor; the 12-week strip rises with it and drops into the empty slot of the stack
  const TR13 = r('2.105') - .5 - .45 + 1.2;
  const stripUp = (ctx, u, t) => { const e0 = clamp(u / .5), k = sineIO(e0); if (u > .62) return; const cg = camG(t), cf = camF(t), y3 = Z.STACK.y0 + 3 * Z.STACK.dy, [a0, ay] = K.camPt(cg, STRIP[0], GG + 10), [a1] = K.camPt(cg, STRIP[1], GG + 10), [b0, by, bz] = K.camPt(cf, Z.STACK.x, y3), [b1] = K.camPt(cf, Z.STACK.x + BW[3], y3);
    Z.stackBarAt(ctx, lerp(a0, b0, k), lerp(ay, by, k) - 120 * Math.sin(Math.PI * k), lerp(a1, b1, k), lerp(26 * cg.z, 46 * bz, k), {}); };
  // round 3 (no panel): the strip lifts off the floor, flies up into the empty slot; the head-start stack opens out of that bar, up and down
  const slotY = (t) => K.camPt(camF(t), Z.STACK.x, Z.STACK.y0 + 3 * Z.STACK.dy + 23)[1];
  add('P3.12', '2.103', sceneG, Z.riseBand(slotY, { lead: .55, dur: 1.3, from: .42, over: stripUp }));
  // P3.13 the stack complete (shares sceneF); the 12-week bar becomes the gold path on the plate
  const camH = (t) => ({ z: lerp(1.08, 1.0, sineIO(span(t, r('2.106') - .6, r('2.108')))), fx: LEIT.disc[0], fy: 640, y: -10 * sineIO(span(t, r('2.106') - .6, r('2.108'))) });
  const barQ = (t) => { const c = camF(t), y3 = Z.STACK.y0 + 3 * Z.STACK.dy, [x0, y0] = K.camPt(c, Z.STACK.x, y3), [x1, y1] = K.camPt(c, Z.STACK.x + BW[3], y3 + Z.STACK.h); return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; };
  const pathQ = (t) => { const c = camH(t), p = LEIT.path.map(([x, y]) => K.leitScr(c, x, y)); return [[p[0][0], p[0][1]], [p[1][0], p[1][1]], [p[2][0], p[2][1]], [p[3][0], p[3][1]]]; };
  add('P3.13', '2.105', (ctx, t) => sceneF(ctx, t), Z.quadMorph(barQ, pathQ, { lead: .45, dur: 1.25 }), { pre: .5 });

  // ================================================================ H · P3.14 LEITBILD ANCHOR 3: the Kernsatz
  const tModel = w('2.106', 'model'), tBrings = w('2.106', 'brings'), tOpening = w('2.106', 'opening'), tEv2 = r('2.107'), tOpening2 = w('2.107', 'opening'), tCloses2 = w('2.107', 'closes'), tFaster = w('2.107', 'faster');
  function sceneH(ctx, t) {
    const c = camH(t), p1 = S(t, tOpening - .15, .7);
    const boats = [{ u: span(t, tOpening + .25, tEv2 + .15), out: span(t, tOpening2 - .1, tOpening2 + .45), seed: 0 },
      { u: span(t, tCloses2 - .1, tCloses2 + .55), out: span(t, tFaster - .1, tFaster + .3), seed: 1, speed: 2.2 },
      { u: span(t, tFaster + .2, tFaster + .45), seed: 2, speed: 4 }];
    const pulse = Math.max(Math.sin(Math.PI * S(t, tOpening - .15, .8)), Math.sin(Math.PI * S(t, tOpening2 - .15, .6)), Math.sin(Math.PI * S(t, tFaster - .1, .4)));
    K.leitbild(ctx, t, { cam: c, open: p1, boats, breath: 1 + 1.4 * pulse, glint: .7, wake: .6, dim: .15 });
    K.skyTitle(ctx, t, [
      { words: [['Every', r('2.106'), 0], ['new', tModel - .12, 0], ['model', tModel, 0], ['brings', tBrings, 0], ['an', tOpening - .1, 0], ['opening.', tOpening, .9]], y: 205, size: 78 },
      { words: [['Every', tEv2, 0], ['opening', tOpening2, .9], ['closes', tCloses2, 0], ['faster.', tFaster, .9]], y: 305, size: 78 }]);
  }
  const lampWin = (t) => { const [x, y] = K.leitScr(camH(t), LEIT.lamps[1][0], LEIT.lamps[1][1]); return [x - 80, y - 45, 160, 90]; };
  add('P3.14', '2.106', sceneH, K.out.portal(lampWin, { lead: .45, dur: 1.1, fadeFrom: .05, fadeTo: .45 }), { pre: .3 });

  // ================================================================ I · P3.15 the pharmacy: HOW LONG? (MID-ROLL 3 after)
  const aI = r('2.108') - .3, tSame = w('2.108', 'same'), tPharm = w('2.108', 'pharmacy'), tHow = w('2.109', 'How'), tLong = w('2.109', 'long');
  const OW = STREET.win.office, OWC = [OW[0] + OW[2] / 2, OW[1] + OW[3] / 2];
  const camI = (t) => path(t, [[aI, { px: 1440, py: 520, z: 1.55 }], [MR3, { px: OWC[0], py: OWC[1] + 60, z: 2.0 }]], { cx: 0, creep: .004 });
  function sceneI(ctx, t) {
    const c = camI(t); K.street(ctx, t, { cam: c, win: { office: { light: .9, goldEdge: S(t, tSame - .1, .6), tue: 0 }, pharmacy: { light: .5 }, bakery: { light: .8 } } });
    // under the window: a short gold bar starts to shrink (how long?)
    const bu = S(t, tPharm - .1, .5), shrink = span(t, tHow - .1, MR3 + 2), [bx, by] = K.camPt(c, OW[0], OW[1] + OW[3] + 26), bw = OW[2] * c.z * (1 - .55 * shrink);
    if (bu > 0) { ctx.save(); ctx.globalAlpha *= bu; ctx.fillStyle = lin(ctx, bx, 0, bx + bw, 0, [[0, GOLD.shade], [1, GOLD.lit]]); ctx.beginPath(); ctx.roundRect(bx, by, bw * expoOut(bu), 22, 11); ctx.fill(); halo(ctx, bx + bw, by + 11, 60, .6, GOLD.base, GOLD.core); ctx.restore(); }
    lab(ctx, 'ABOVE THE PHARMACY', 140, 220, S(t, tPharm - .1), { size: 44 });
    word(ctx, 'how long?', 520, 790, 120, S(t, tHow - .05, .5), { col: GOLD.lit });
  }
  add('P3.15', '2.108', sceneI, K.out.cut(), { pre: .3 });

  // ================================================================ J · P3.16 the town in snow (from MR3: the same window from above)
  const aJ = MR3, tWinter = w('2.110', 'winter'), tOnly = w('2.110', 'only'), tKnows = w('2.110', 'knows'), tModel2 = w('2.111', 'model'), tShoe = w('2.111', 'shoebox'), tEvery2 = w('2.111', 'everyone');
  // round 2: an own town (rows of houses, pitched roofs, snow on the ridges, two planes of falling snow). Start tight on your window
  // (≥ 120 px, gold, warm halo); on "only bookkeeper in town" the camera pulls back over the roofs; on "gets through everyone's" the disc
  // (≥ 60 px) hops visibly from roof to roof and each window flips cyan in the frame the disc lands on its house (Gate 5)
  const ST = Z.SNOWTOWN, YW = ST.wins[ST.you], YH = ST.houses[YW[2]];
  const lastI = K.camPt(camI(MR3 - .001), OWC[0], OWC[1]);
  const camJ = (t) => { const k = quartIO(span(t, tOnly - .35, tOnly + 1.6)), z = Math.exp(lerp(Math.log(4.6), Math.log(.98), k)), px = lerp(YW[0], 960, k), py = lerp(YW[1], 560, k), dx = lerp(lastI[0] - 960, 0, k), dy = lerp(lastI[1] - 540, 0, k);
    return look(px + 30 * span(t, tOnly + 1.6, e('2.111') + 1), py, z * (1 + .006 * (t - aJ)), dx + 4 * Math.sin(t * .23), dy + 3 * Math.sin(t * .31)); };
  // the hop route: houses by distance from yours (nearest first); the disc lands on each roof ridge in turn, the rest flip in a wave after
  const hOrder = ST.houses.map((h, i) => [i, Math.hypot(h.x - YH.x, (h.gy - YH.gy) * 1.6)]).sort((p, q) => p[1] - q[1]).map((x) => x[0]);
  const HOPS = 11, hop0 = tModel2 + .35, hop1 = e('2.111') + .2, hopDur = (hop1 - hop0) / HOPS;
  const hRank = {}; hOrder.forEach((h, k) => { hRank[h] = k; });
  const houseFlip = (hi) => { const k = hRank[hi]; if (k === 0) return 1e9; if (k <= HOPS) return hop0 + k * hopDur; return hop1 + (k - HOPS) / (hOrder.length - HOPS) * 1.2; };
  const ridge = (hi) => { const h = ST.houses[hi]; return [h.x, h.gy - h.h - h.roof - 6]; };
  function discPos(t) { const u = (t - hop0) / hopDur; if (u < 0) { const [x, y] = YW; return [x, y - 40, 0]; } const k = Math.min(HOPS, Math.floor(u)), f = clamp(u - k), A = k === 0 ? [YW[0], YW[1] - 40] : ridge(hOrder[k]), B = ridge(hOrder[Math.min(HOPS, k + 1)]);
    if (k >= HOPS) return [...B, 1]; const e0 = sineIO(f); return [lerp(A[0], B[0], e0), lerp(A[1], B[1], e0) - 120 * Math.sin(Math.PI * f), k + f]; }
  function sceneJ(ctx, t) {
    const c = camJ(t); ctx.save(); K.applyCam(ctx, c);
    Z.snowTown(ctx, t, { lit: (i, x, y) => { const hi = ST.wins[i][2]; if (i === ST.you) return ['gold', 1]; const f = houseFlip(hi); return t > f ? ['cyan', S(t, f, .25)] : null; } });
    halo(ctx, YW[0], YW[1], 150, .55, GOLD.base, GOLD.lit);   // your window stays the warm point of the town
    const dk = S(t, tModel2 - .3, .5) * (1 - S(t, hop1 + .9, .5)); if (dk > 0) { const [x, y] = discPos(t); K.disc(ctx, x, y, 34 / Math.max(.98, c.z) * 1.05, t, { think: .6, a: dk }); }
    ctx.restore();
    Z.snow2(ctx, t, 1);
    const [yx, yy] = K.camPt(c, YW[0], YW[1] + 70);
    scrim(ctx, 330, 205, 520, 110, S(t, tWinter - .1)); lab(ctx, 'FIRST WINTER', 140, 220, S(t, tWinter - .1), { size: 48, col: P.cream });
    { const ok = S(t, tOnly + .5) * (1 - S(t, tModel2 - .2, .4)); scrim(ctx, Math.max(300, Math.min(1620, yx)), Math.min(800, yy + 20) - 14, 560, 120, ok); }
    lab(ctx, 'ONLY YOU KNOW', Math.max(300, Math.min(1620, yx)), Math.min(800, yy + 20), S(t, tOnly + .5) * (1 - S(t, tModel2 - .2, .4)), { size: 44, col: GOLD.lit, align: 'center' });
    scrim(ctx, 960, 784, 640, 130, S(t, tEvery2 - .1));
    lab(ctx, 'EVERY OFFICE', 960, 800, S(t, tEvery2 - .1), { size: 52, col: CYAN.body, align: 'center' });
  }
  // round 2 (no portal): the snow flakes turn into blossom petals; spring opens inside them (P3.16 → P3.17)
  add('P3.16', '2.110', sceneJ, Z.petals({ lead: .55, dur: 1.3 }), { pre: (R) => R['2.110'] - MR3 });

  // ================================================================ K · P3.17 spring: the café table
  const aK = r('2.112') - .25, tSpring = w('2.112', 'spring'), tColl = w('2.112', 'colleague'), tMent = w('2.112', 'mentions'), tCoffee = w('2.112', 'coffee'), tNothing = w('2.112', 'nothing');
  const BUB = [720, 300];
  const camK = (t) => path(t, [[aK, { px: 960, py: 560, z: 1.12 }], [e('2.112') + 1, { px: 880, py: 520, z: 1.04 }]], { cx: 0 });
  function sceneK(ctx, t) {
    const c = camK(t); ctx.save(); K.applyCam(ctx, c); Z.cafe(ctx, t);
    const sh = Math.sin(Math.PI * S(t, tNothing - .1, .8));
    K.folk(ctx, 760, 870, 380, { t, kind: 'coat', view: 'side', dir: 1, armR: sh > 0 ? [.9 + .7 * sh, 1.6] : undefined, look: .05 });
    K.you(ctx, 1170, 870, 380, { t, view: 'side', dir: -1, look: .1 });
    // the bubble with the disc: said in passing
    const bu = S(t, tMent - .1, .5); if (bu > 0) { ctx.save(); ctx.globalAlpha *= bu; const [x, y] = BUB, k = back(bu); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = rgba(P.cream, .92); ctx.beginPath(); ctx.ellipse(0, 0, 110, 80, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(10, 70); ctx.lineTo(50, 150); ctx.lineTo(50, 60); ctx.fill(); ctx.restore(); K.disc(ctx, x, y, 42, t, { think: .6, a: bu * (t < r('2.113') - .3 - .5 ? 1 : 0) }); }
    ctx.restore();
    lab(ctx, 'SPRING', 140, 220, S(t, tSpring - .1), { size: 46, col: P.cream });
    lab(ctx, 'A COLLEAGUE', 140, 280, S(t, tColl - .1), { size: 42 });
    lab(ctx, 'AS IF IT WERE NOTHING', 140, 800, S(t, tNothing - .2), { size: 42, col: INK.sub });
  }
  // round 2 (no iris): the disc leaves the bubble and flies up to the labs; the camera follows it (Gate 4)
  // round 3 (no panel): the disc leaves the bubble, flies up to where the middle lab's disc will stand; the labs spread out of it in cyan
  const discUp = (ctx, u, t) => { const e0 = clamp(u / .5), k = sineIO(e0), [ax, ay] = K.camPt(camK(t), ...BUB), [bx, by, bz] = K.camPt(camL(t), ...LD), x = lerp(ax, bx, k), y = lerp(ay, by, k) - 120 * Math.sin(Math.PI * k), a = 1 - span(u, .55, .85);
    if (a > 0) K.disc(ctx, x, y, lerp(42, 60 * bz, k), t, { think: .6, bright: .5 * Math.sin(Math.PI * k), a }); };
  const labPt = (t) => K.camPt(camL(t), ...LD).slice(0, 2);
  add('P3.17', '2.112', sceneK, Z.spread(labPt, { lead: .5, dur: 1.35, col: CYAN.body, start: .42, seed: 33, over: discUp }), { pre: .25 });

  // ================================================================ L · P3.18 the labs race; whatever sells goes into their own products
  const aL = r('2.113') - .3, tLabs = w('2.113', 'labs'), tRacing = w('2.113', 'racing'), tSells = w('2.114', 'sells'), tBuild = w('2.114', 'build'), tOwn = w('2.114', 'own');
  const LD = [960, K.LABS.gy - K.LABS.hs[2] - 70];
  const camL = (t) => path(t, [[aL, { px: 720, py: 330, z: 1.6 }], [tLabs + .4, { px: 960, py: 520, z: 1.0 }], [e('2.114') + .5, { px: 960, py: 430, z: 1.18 }]], { cx: 0 });
  function sceneL(ctx, t) {
    K.night(ctx, t, { glow: [960, 360, 1000, .35], stars: 40, seed: 71 });
    const c = camL(t); ctx.save(); K.applyCam(ctx, c);
    const pk = span(t, tBuild - .3, tOwn + .4);
    K.labs(ctx, t, { fire: S(t, tRacing - .3, .5) * (1 - .6 * pk), hold: [null, null, (cx, x, y) => { if (pk > .7) halo(cx, x, y, 140, (pk - .7) * 2, CYAN.deep, CYAN.core); }, null, null] });
    // the product that sells: a card with the shoebox; pulled up into the middle lab's disc
    const ck = S(t, tSells - .15, .6); if (ck > 0 && pk < 1) { const e0 = expoIn(pk), x = lerp(960, LD[0], e0), y = lerp(740, LD[1], e0), s = lerp(1, .1, e0); ctx.save(); ctx.globalAlpha *= ck; ctx.translate(x, y); ctx.scale(s, s);
      ctx.fillStyle = '#e9eefb'; ctx.beginPath(); ctx.roundRect(-170, -90, 340, 180, 18); ctx.fill(); K.shoebox(ctx, -60, 60, .4, t, {}); ctx.strokeStyle = CYAN.deep; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(10, -10); ctx.lineTo(140, -10); ctx.moveTo(10, 20); ctx.lineTo(110, 20); ctx.stroke(); K.Q.tick(ctx, 120, -50, 30, 1); ctx.restore(); }
    ctx.restore();
    lab(ctx, 'THE LABS', 140, 220, S(t, tLabs - .1), { size: 46, col: CYAN.body });
    lab(ctx, 'RACING', 140, 280, S(t, tRacing - .1), { size: 42 });
    lab(ctx, 'WHATEVER SELLS', 960, 800, S(t, tSells) * (1 - S(t, tOwn, .4)), { size: 42, align: 'center', col: GOLD.lit });
  }
  // round 2 (no portal): the lab's disc drops out of the sky and lands as the DONE button of the bookkeeping software (camera follows down)
  const btnScr = (t) => { const c = camM(t), cc = { ...c, z: 1 + (c.z - 1) * .5 }; return K.camPt(cc, 960, 200 + 600 - 110 + 37); };
  const discDown = (ctx, u, t) => { const e0 = clamp(u / .55), k = sineIO(e0), [ax, ay] = K.camPt(camL(t), ...LD), [bx, by] = btnScr(t), x = lerp(ax, bx, k), y = lerp(ay, by, k) - 60 * Math.sin(Math.PI * k), m = span(e0, .6, 1); if (u > .8) return; ctx.save(); ctx.globalAlpha *= 1 - span(u, .6, .8);
    if (m < 1) K.disc(ctx, x, y, lerp(60, 37, k), t, { think: .5, a: 1 - m });
    if (m > 0) { ctx.save(); ctx.globalAlpha *= m; ctx.fillStyle = CYAN.deep; ctx.beginPath(); ctx.roundRect(x - lerp(37, 130, m), y - 37, lerp(74, 260, m), 74, 37); ctx.fill(); ctx.restore(); } ctx.restore(); };
  // round 3 (no panel): the disc drops and lands as the DONE button; the software interface flips in tile by tile around it
  add('P3.18', '2.113', sceneL, Z.tiles(btnScr, { lead: .5, dur: 1.35, start: .45, over: discDown }), { pre: .3 });

  // ================================================================ M · P3.19 summer: the software simply does it
  const aM = r('2.115') - .3, tSummer = w('2.115', 'summer'), tSimply = w('2.115', 'simply'), tDoes = w('2.115', 'does');
  const camM = (t) => path(t, [[aM, { px: 960, py: 560, z: 1.1 }], [e('2.115') + 1, { px: 960, py: 540, z: 1.0 }]], { cx: 0 });
  function sceneM(ctx, t) {
    const c = camM(t); K.town(ctx, t, { cam: c, summer: 1, pool: 1 - S(t, tSimply - .1, 1.2), lit: (i) => (i === K.TOWN.you ? ['gold', 1] : ['cyan', 1]) });
    ctx.save(); ctx.fillStyle = rgba('#f3d9b0', .08); ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); K.applyCam(ctx, { ...c, z: 1 + (c.z - 1) * .5 }); Z.softWin(ctx, 580, 200, 760, 600, t, { rows: span(t, aM + .3, tSimply), btn: t < aM + .69 ? 0 : 1, press: S(t, tDoes - .1, .35) }); ctx.restore();
    lab(ctx, 'BY SUMMER', 140, 220, S(t, tSummer - .1), { size: 46, col: GOLD.lit });
  }
  // ================================================================ N+O · P3.20–P3.22 (round 2: no sea chart) the pier at dusk; the camera flies into
  // your phone: a big time line QUIET MORNING → CROWD → NEWS on its screen; the story reaches your phone, the head start drains; then the
  // pull back over the pier: behind you the crowded harbor with its headlines, ahead the open water with openings nobody writes about yet
  const aN = r('2.116') - .35, tFeeling = w('2.116', 'feeling'), tLate = w('2.116', 'late'), tSense = w('2.116', 'sense');
  const aO = r('2.117') - .3, tHear = w('2.117', 'hear'), tFull = w('2.117', 'full'), tNews = w('2.118', 'news'), tCrowd = w('2.118', 'crowd'), tQuiet = w('2.118', 'quiet'), tMorning = w('2.118', 'morning');
  const tReach = w('2.119', 'reaches'), tPhone = w('2.119', 'phone'), tSpent = w('2.119', 'spent'), tNever = w('2.120', 'never'), tBoom = w('2.120', 'boom'), tMissed = w('2.121', 'missed'), tMade = w('2.121', 'made');
  const YOUN = [1000, 880, 360], CROWDX = 900;
  const phoneAt = (() => { const cv = createCanvas(10, 10), hands = K.you(cv.getContext('2d'), YOUN[0], YOUN[1], YOUN[2], { t: 0, pose: 'phone', view: 'back' }); return hands ? hands.R : [1060, 620]; })();
  const camN = (t) => path(t, [[aN, { px: 960, py: 600, z: 1.0 }], [e('2.116') + .1, { px: phoneAt[0], py: phoneAt[1] - 20, z: 1.6 }], [r('2.120') - .4, { px: phoneAt[0], py: phoneAt[1] - 20, z: 1.75 }], [r('2.120') + .7, { px: 960, py: 640, z: .93 }], [e('2.121') + 1, { px: 940, py: 630, z: .97 }]], { cx: 0, creep: .002 });
  const bigU = (t) => quartIO(span(t, e('2.116') - .25, r('2.117') + .35)) * (1 - quartIO(span(t, r('2.120') - .45, r('2.120') + .45)));
  const ratioRect = [620, 85, 680, 280];   // round 4: 85 % and lower (top edge ≥ 60 px, still above the houses and the FOR EVERY ONE OF US line)
  // the phone screen in landscape units (820 × 400)
  function newsScreen(c, t) {
    c.fillStyle = '#0e1640'; c.fillRect(0, 0, 820, 400);
    const L = (txt, x, y, u, col, sz = 19, al = 'center') => K.label(c, txt, x, y, u, { size: sz, col, align: al });
    // round 3: the time line is labelled from the start (≥ 44 px on screen); a gold tip runs QUIET MORNING → CROWD → NEWS while the sentence
    // runs; the opening at NEWS (twice the size) fills with the crowd's boats once the tip arrives; FULL (≥ 60 px) on "full"
    const tl = S(t, aO - .2, .7), TY = 300, tf = 1 - S(t, tPhone - .7, .4); c.save(); c.globalAlpha *= tf; c.strokeStyle = rgba(INK.sub, .75 * tl); c.lineWidth = 4; c.beginPath(); c.moveTo(60, TY); c.lineTo(lerp(60, 770, sineIO(tl)), TY); c.stroke();
    const tick = (x, u, col) => { if (u <= 0) return; c.fillStyle = rgba(col, u); c.fillRect(x - 3, TY - 16, 6, 32); };
    const qk = S(t, tQuiet - .1, .5), ck = S(t, tCrowd - .1, .5), nk = S(t, tFull - .1, .5);
    const tip = sineIO(span(t, tHear - .2, tFull)), tipX = lerp(110, 680, tip);
    tick(110, Math.max(.8 * tl, qk), GOLD.lit); tick(400, Math.max(.8 * tl, ck), STEEL.lit); tick(680, Math.max(.8 * tl, nk), P.cream);
    L('QUIET MORNING', 150, TY + 52, Math.max(.85 * tl, qk), GOLD.lit, 22); L('CROWD', 400, TY + 52, Math.max(.85 * tl, ck), STEEL.lit, 22); L('NEWS', 680, TY + 52, Math.max(.85 * tl, nk), P.cream, 22);
    if (tl > 0 && t < tReach) { c.save(); c.globalAlpha *= tl * (1 - S(t, tReach - .5, .4)); halo(c, tipX, TY, 40, .8, GOLD.base, GOLD.core); c.fillStyle = GOLD.lit; c.beginPath(); c.arc(tipX, TY, 10, 0, TAU); c.fill(); c.restore(); }
    c.restore();
    // the opening at NEWS: a big pool that fills with the crowd's boats when the tip reaches it; only when it is full does the headline rise
    const fill = span(t, lerp(tHear, tFull, .55), tFull + .25), PX = 680, PY = 160, PR0 = 120; c.save(); c.translate(PX, PY); c.scale(1, .5); c.fillStyle = rgba(GOLD.shade, .5); c.beginPath(); c.arc(0, 0, PR0, 0, TAU); c.fill(); c.strokeStyle = rgba(GOLD.lit, .85); c.lineWidth = 5; c.stroke(); c.restore();
    const rq = prng(7); for (let i = 0; i < 40; i++) { const k = span(fill, i / 40 * .8, i / 40 * .8 + .2), ang = rq() * TAU, rr = Math.sqrt(rq()) * (PR0 - 14); if (k <= 0) continue; const x = PX + Math.cos(ang) * rr, y = PY + Math.sin(ang) * rr * .5; c.fillStyle = mixHex(STEEL.lit, '#1a2560', .2); c.beginPath(); c.ellipse(lerp(420, x, sineIO(k)), lerp(190, y, sineIO(k)), 10, 5.5, 0, 0, TAU); c.fill(); }
    if (nk > 0) { c.save(); c.globalAlpha *= nk * (1 - S(t, tReach - .3, .4)); K.T(c, 'FULL', PX, PY + 108, { size: 32, weight: 700, col: P.cream, align: 'center', spacing: .2 }); c.restore(); }
    // the crowd in the middle (dots gather on CROWD)
    const rc = prng(9); for (let i = 0; i < 16; i++) { const k = Math.max(S(t, tCrowd - .2 + i * .03, .5), .45 * S(t, aO + .3 + i * .05, .6)); if (k <= 0) continue; c.fillStyle = rgba(STEEL.lit, .85 * k); c.beginPath(); c.arc(420 + (rc() - .5) * 120, 170 + (rc() - .5) * 50 - 30 * (1 - k), 6, 0, TAU); c.fill(); }
    // the quiet morning: one gold point, an empty (dashed) headline frame over it: no news
    if (qk > 0) { halo(c, 100, 170, 60, .7 * qk, GOLD.base, GOLD.core); c.fillStyle = GOLD.lit; c.beginPath(); c.arc(100, 170, 11 * expoOut(qk), 0, TAU); c.fill(); c.save(); c.globalAlpha *= S(t, tMorning, .5); c.setLineDash([8, 7]); c.strokeStyle = rgba(INK.sub, .8); c.lineWidth = 2.5; c.strokeRect(40, 40, 120, 50); c.restore(); L('NO NEWS', 100, 122, S(t, tMorning + .1, .5), INK.sub, 20); }
    // the headline: rises out of the full pool, then (the story reaches your phone) slides up into a banner across the top of the screen
    const hk = S(t, tFull + .05, .5), up = quartIO(span(t, tReach - .2, tPhone + .3)); if (hk > 0) { c.save(); c.globalAlpha *= clamp(hk * 3); const x = lerp(680, 410, up), y = lerp(62, 36, up), w0 = lerp(150, 700, up), h0 = lerp(44, 52, up);
      c.fillStyle = rgba('#03051a', .4); c.fillRect(x - w0 / 2 + 4, y - h0 / 2 + 5, w0, h0); c.fillStyle = PAPER.lit; c.fillRect(x - w0 / 2, y - h0 / 2 + (1 - expoOut(hk)) * 30, w0, h0); c.fillStyle = PAPER.ink; c.fillRect(x - w0 / 2 + 10, y - 12, w0 * .55, 11); c.fillStyle = rgba(PAPER.ink2, .7); c.fillRect(x - w0 / 2 + 10, y + 6, w0 * .4, 7); c.fillStyle = STEEL.shade; c.fillRect(x + w0 / 2 - 44, y - 14, 30, 28); c.restore(); }
    // the head start: a gold bar at the foot of the screen that drains to empty on "spent"
    const hb = S(t, tPhone - .4, .5); if (hb > 0) { const left = 1 - sineIO(span(t, tSpent - .3, tSpent + .6)); c.save(); c.globalAlpha *= hb; c.fillStyle = rgba(INK.sub, .22); c.beginPath(); c.roundRect(240, 336, 520, 34, 17); c.fill();
      c.fillStyle = lin(c, 240, 0, 760, 0, [[0, GOLD.shade], [1, GOLD.lit]]); c.beginPath(); c.roundRect(240, 336, Math.max(34, 520 * left), 34, 17); c.fill(); c.restore();
      L('HEAD START', 60, 362, hb, GOLD.lit, 19, 'left'); }
  }
  function sceneN(ctx, t) {
    const c = camN(t), pb = sineIO(span(t, tNever - .2, tBoom + .6)); ctx.save(); K.applyCam(ctx, c); Z.pier(ctx, t, { crowdX: CROWDX, open: pb });
    // the crowd's headlines over the full harbor behind you (they made the news)
    for (let i = 0; i < 5; i++) { const k = span(t, tBoom - .3 + i * .12, tBoom + .3 + i * .12); if (k > 0) Z.headline(ctx, 140 + i * 170, 560 - (i % 2) * 40, 130, k); }
    K.you(ctx, YOUN[0], YOUN[1], YOUN[2], { t, pose: 'phone', view: 'back', glow: .9 }); ctx.restore();
    lab(ctx, 'FEELING LATE', 140, 220, S(t, tLate - .1) * (1 - S(t, e('2.116') - .3, .3)), { size: 48, col: P.cream });
    lab(ctx, 'NOW IT MAKES SENSE', 140, 282, S(t, tSense - .1) * (1 - S(t, e('2.116') - .3, .3)), { size: 44, col: GOLD.lit });
    // the phone grows out of your hand to fill the frame (landscape), and goes back into it on "You never missed the boom"
    const g = bigU(t); if (g > .001) { const [hx, hy, hz2] = K.camPt(c, phoneAt[0], phoneAt[1] - 6), h0 = Math.exp(lerp(Math.log(40 * hz2), Math.log(1700), g));
      K.phoneUI(ctx, t, { x: lerp(hx, 960, g), y: lerp(hy, 545, g), h: h0, rot: lerp(0, -Math.PI / 2, sineIO(g)), hand: g > .6, glow: .5 * g, screenFn: (cx) => { cx.save(); cx.translate(400, 0); cx.rotate(Math.PI / 2); newsScreen(cx, t); cx.restore(); } }); }
    // the whole picture: behind you the ones in the news, ahead the openings nobody writes about
    const wk = S(t, tBoom - .1, .6) * (1 - S(t, e('2.121') + .1, .4)); if (wk > 0) scrim(ctx, 960, 300, 1500, 240, wk);
    word(ctx, 'you never missed the boom', 960, 300, 86, S(t, tBoom - .15, .6) * (1 - S(t, e('2.121') + .1, .4)), { col: GOLD.lit });
    lab(ctx, 'ONLY THE ONES IN THE NEWS', 960, 380, S(t, tMade - .3) * (1 - S(t, e('2.121') + .1, .4)), { size: 46, align: 'center' });
    // the ratio bar rises out of the water (the carrier into the street)
    const rb = S(t, e('2.121') - .2, 1.0); if (rb > 0) K.ratioBar(ctx, ...ratioRect, t, { u: rb, outline: .4 });
  }
  // round 2 (no pull): summer → dusk; the camera swings right to the pier, the cyan DONE button flies on and becomes your phone's screen
  const phoneWinN = (t) => { const [x, y, z] = K.camPt(camN(t), phoneAt[0], phoneAt[1] - 6); return [x - 14 * z, y - 18 * z, 28 * z, 16 * z]; };
  const btnToPhone = (ctx, e0, t) => { const k = sineIO(e0), [ax, ay] = btnScr(t), [px, py, pw, ph] = phoneWinN(t), x = lerp(ax - W * e0, px + pw / 2 + W * (1 - e0), k), y = lerp(ay, py + ph / 2, k), w0 = lerp(260, pw, k), h0 = lerp(74, ph, k);
    halo(ctx, x, y, lerp(160, 40, k), .5, CYAN.deep, CYAN.body); ctx.fillStyle = CYAN.deep; ctx.beginPath(); ctx.roundRect(x - w0 / 2, y - h0 / 2, w0, h0, h0 / 2); ctx.fill(); };
  // round 3 (no panel): the camera flies into the glowing DONE button; dusk at the pier lies inside it
  const btnWin = (t) => { const [x, y] = btnScr(t); return [x - 130, y - 37, 260, 74]; };
  const pill = (t) => { const [x, y] = btnScr(t), out = []; for (let i = 0; i <= 12; i++) { const a = -Math.PI / 2 + Math.PI * i / 12; out.push([x + 93 + 37 * Math.cos(a), y + 37 * Math.sin(a)]); } for (let i = 0; i <= 12; i++) { const a = Math.PI / 2 + Math.PI * i / 12; out.push([x - 93 + 37 * Math.cos(a), y + 37 * Math.sin(a)]); } return out; };
  add('P3.19', '2.115', sceneM, Z.shapeGrow(pill, btnScr, (t) => phoneWinN(t).slice(0, 2), { lead: .5, dur: 1.25, smax: 32, col: CYAN.body }), { pre: .3 });
  add('P3.20', '2.116', sceneN, K.out.cut(), { pre: .35 });
  add('P3.21', '2.117', sceneN, K.out.cut());
  // drain: the water level sinks, the street lies behind; the ratio bar stays (drawn by both)
  const drain = K.out.fn((ctx, u, dA, dB, t) => { const e0 = quartIO(clamp(u)); dB(ctx); ctx.save(); const y = H * e0; ctx.beginPath(); ctx.rect(-20, y, W + 40, H + 40); ctx.clip(); ctx.translate(0, y * .35); dA(ctx); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, y - 20, 0, y + 20, [[0, rgba(K.WATER.core, 0)], [.5, rgba(K.WATER.core, .4 * Math.sin(Math.PI * u))], [1, rgba(K.WATER.core, 0)]]); ctx.fillRect(0, y - 20, W, 40); ctx.restore();
    K.ratioBar(ctx, ...ratioRect, t, { u: 1, outline: .4 }); }, { lead: .5, dur: 1.1 });
  add('P3.22', '2.120', sceneN, drain);

  // ================================================================ P · P3.23 channel call 1 on your street
  const aP = r('2.122') - .5, tHope = w('2.122', 'hope'), tWorks = w('2.122', 'works'), tEveryOne = w('2.122', 'every'), tBaker = w('2.123', 'baker'), tYou = w('2.123', 'you'), tLabs2 = w('2.123', 'labs');
  const tShare = w('2.124', 'share'), tSub = w('2.125', 'subscribe');
  const camP = (t) => path(t, [[aP, { px: 960, py: 600, z: 1.0 }], [tSub + .8, { px: 1100, py: 560, z: 1.06 }]], { cx: 0, creep: .003 });
  function sceneP(ctx, t) {
    const c = camP(t), wm = S(t, tEveryOne - .1, 1.2);
    K.street(ctx, t, { cam: { ...c, y: c.y + 80 }, warm: wm, lamps: .7 + .3 * S(t, tShare - .1, .6), win: { bakery: { light: .8 + .2 * wm, goldEdge: S(t, tBaker - .1, .6) }, office: { light: .9, goldEdge: S(t, tYou - .1, .6) }, pharmacy: { light: .55 + .3 * wm }, van: { light: .5 + .4 * wm } },
      people: [{ x: 960 - 120, kind: 'apron', u: 0, h: 1 }] });
    const yk = S(t, tYou - .2, .6); if (yk > 0) { ctx.save(); K.applyCam(ctx, { ...c, y: c.y + 80 }); K.you(ctx, 1180 + 60 * (1 - yk), STREET.gy + 2, 150, { t, a: yk, view: 'side', dir: -1, look: .4 }); ctx.restore(); }
    K.ratioBar(ctx, ...ratioRect, t, { u: 1, warm: wm, outline: .4 + .6 * wm, cyanGlow: 1 });
    const [bx, by] = K.camPt({ ...c, y: c.y + 80 }, STREET.bakery[0], STREET.gy + 64), [yx, yy] = K.camPt({ ...c, y: c.y + 80 }, 1180, STREET.gy + 64);
    lab(ctx, 'FOR EVERY ONE OF US', 960, 425, S(t, tEveryOne - .05), { size: 46, align: 'center', col: GOLD.lit });
    lab(ctx, 'THE BAKER', bx, by, S(t, tBaker - .1), { size: 42, align: 'center', col: AMBER.lit });
    lab(ctx, 'YOU', yx, yy, S(t, tYou - .05), { size: 42, align: 'center', col: GOLD.lit });
    lab(ctx, 'NOT JUST THE LABS', 1560, by + 60, S(t, tLabs2 - .1), { size: 40, align: 'center', col: CYAN.body });
    // SUBSCRIBE: a gold pill under the bar
    const sk = S(t, tSub - .15, .5); if (sk > 0) { const k = back(sk), x = 960, y = 520; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); halo(ctx, 0, 0, 260, .5 * sk, GOLD.base, GOLD.lit); ctx.fillStyle = lin(ctx, 0, -40, 0, 40, [[0, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(-210, -42, 420, 84, 42); ctx.fill(); K.T(ctx, 'SUBSCRIBE', 0, 16, { size: 44, weight: 700, col: '#2a1c08', align: 'center', spacing: .18 }); ctx.restore(); }
  }
  const offWin = (cam) => (t) => { const c = cam(t), cc = { ...c, y: c.y + 80 }; return Z.win169(cc, OWC[0], OWC[1], OW[2] * 1.05); };
  add('P3.23', '2.122', sceneP, K.out.portal(offWin(camP), { lead: .45, dur: 1.1, fadeFrom: .05, fadeTo: .45 }), { pre: .5 });

  // ================================================================ Q · P3.24 the office window: how films are made, the pinned comment
  const aQ = r('2.126') - .3, tLearn = w('2.126', 'learn'), tMadeF = w('2.126', 'made'), tShareK = w('2.127', 'share'), tWait = w('2.128', 'waitlist'), tPinned = w('2.128', 'pinned');
  const camQ = (t) => path(t, [[aQ, { px: OWC[0] + 140, py: OWC[1] + 20, z: 3.3 }], [e('2.128') + 1, { px: OWC[0] + 170, py: OWC[1] + 10, z: 3.5 }]], { cx: 0 });
  const PIN = [1400, 420];
  function sceneQ(ctx, t) {
    const c = camQ(t); K.street(ctx, t, { cam: c, win: { office: { light: .55 } } });
    const [wx, wy, ww, wh] = Z.rectScr(c, OW[0], OW[1], OW[2], OW[3]);
    // inside the window: a small screen with a play triangle (how films like this are made)
    const sk = S(t, tLearn - .2, .6); if (sk > 0) { ctx.save(); ctx.globalAlpha *= sk; const sw = ww * .7, sh = sw * 9 / 16, sx = wx + (ww - sw) / 2, sy = wy + (wh - sh) / 2 + 20 * (1 - expoOut(sk)); ctx.fillStyle = '#05070f'; ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 12); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 12); ctx.clip(); K.leitbild(ctx, t, { cam: { z: 1 }, after: null, glint: .6 }); ctx.restore();   // (a frame of this film on the screen)
      ctx.restore(); ctx.save(); ctx.globalAlpha *= sk; ctx.fillStyle = rgba('#05070f', .35); ctx.fillRect(sx, sy, sw, sh); const pk = .5 + .5 * Math.sin(t * 2.4); ctx.fillStyle = rgba(P.cream, .85 + .15 * pk); ctx.beginPath(); ctx.moveTo(sx + sw / 2 - 26, sy + sh / 2 - 34); ctx.lineTo(sx + sw / 2 - 26, sy + sh / 2 + 34); ctx.lineTo(sx + sw / 2 + 34, sy + sh / 2); ctx.closePath(); ctx.fill(); ctx.restore(); }
    // the pinned comment card slides in
    const ck = S(t, tWait - .3, .6); if (ck > 0) { ctx.save(); const x = lerp(2100, 1180, expoOut(ck)), y = 340; ctx.fillStyle = rgba('#03051a', .45); ctx.beginPath(); ctx.roundRect(x + 12, y + 14, 560, 250, 22); ctx.fill(); ctx.fillStyle = '#e9eefb'; ctx.beginPath(); ctx.roundRect(x, y, 560, 250, 22); ctx.fill();
      ctx.fillStyle = '#2a3576'; ctx.beginPath(); ctx.arc(x + 60, y + 70, 30, 0, TAU); ctx.fill(); ctx.fillStyle = rgba('#55719f', .6); ctx.fillRect(x + 110, y + 150, 380, 14); ctx.fillRect(x + 110, y + 180, 300, 14);
      K.T(ctx, 'WAITLIST', x + 110, y + 82, { size: 44, weight: 700, col: '#1b2a66', spacing: .16 }); K.T(ctx, 'PINNED COMMENT', x + 110, y + 232, { size: 26, weight: 600, col: '#55719f', spacing: .16 });
      const pin = [x + 520, y + 40]; halo(ctx, pin[0], pin[1], 50, .7 * S(t, tPinned - .1, .5), GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(pin[0], pin[1], 18, 0, TAU); ctx.fill(); ctx.strokeStyle = GOLD.shade; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(pin[0], pin[1] + 16); ctx.lineTo(pin[0] - 10, pin[1] + 50); ctx.stroke(); ctx.restore(); }
    lab(ctx, 'HOW FILMS LIKE THIS ARE MADE', 140, 740, S(t, tMadeF - .2) * (1 - S(t, tWait - .4, .4)), { size: 42 });
    lab(ctx, 'COMING SOON', 140, 800, S(t, tShareK - .1) * (1 - S(t, tWait - .4, .4)), { size: 42, col: GOLD.lit });
  }
  const pinPt = (t) => { const ck = S(t, tWait - .3, .6), x = lerp(2100, 1180, expoOut(ck)); return [x + 520, 340 + 40]; };
  // round 2 (no iris): the camera swings up and left; the gold pin flies on and plants itself as the FIRST flag on its pool
  const pinToFlag = (ctx, e0, t) => { const k = sineIO(e0), [ax, ay] = pinPt(t), [bx, by] = flagAt(camR(t)), x = lerp(ax - W * .5 * e0, bx + W * .5 * (1 - e0), k), y = lerp(ay + H * .6 * e0, by - H * .6 * (1 - e0), k) - 90 * Math.sin(Math.PI * k), m = span(e0, .55, 1);
    halo(ctx, x, y, 70, .7, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(x, y, lerp(18, 8, m), 0, TAU); ctx.fill();
    if (m > 0) { ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, y + 40 * m); ctx.lineTo(x, y - 60 * m); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y - 60 * m); ctx.lineTo(x + 60 * m, y - 42 * m); ctx.lineTo(x, y - 24 * m); ctx.closePath(); ctx.fill(); } };
  // round 3 (no panel): the gold pin of the WAITLIST card grows a pole and a pennant (the card folds into a flag); the FIRST pool of P3.25 opens
  // inside the pennant, which grows about the pole while the pole glides to the FIRST flag of the next shot
  const pinFlag = (ctx, u, t) => { const m = sineIO(span(u, 0, .35)), [x, y] = pinPt(t); if (u > .5) return; ctx.save(); ctx.globalAlpha *= 1 - span(u, .35, .5); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y + 20); ctx.lineTo(x, y - 90 * m); ctx.stroke(); halo(ctx, x, y - 60 * m, 80, .6, GOLD.base, GOLD.core); ctx.restore(); };
  const pennant = (t) => { const [x, y] = pinPt(t); return [[x, y - 90], [x + 90, y - 63], [x, y - 36]]; };
  add('P3.24', '2.126', sceneQ, Z.shapeGrow(pennant, (t) => { const [x, y] = pinPt(t); return [x + 30, y - 63]; }, (t) => { const [x, y] = flagAt(camR(t)); return [x + 30, y - 50]; }, { lead: .5, dur: 1.3, smax: 45, over: pinFlag }), { pre: .3 });

  // ================================================================ R · P3.25 FIRST alone can't be the plan · +1 year · the ? box
  const aR = r('3.01') - .3, tFirst2 = w('3.01', 'first'), tAlone = w('3.01', 'alone'), tPlan = w('3.01', 'plan'), tYear = w('3.02', 'year'), tEverybody = w('3.02', 'everybody'), tTool = w('3.02', 'tool'), tWhat = w('3.03', 'What'), tThen = w('3.03', 'then');
  const FL = [1700, 380];   // the flag at the pin's last screen position (camera starts there)
  const PR = { x: 1300, y: 520, r: 220 };
  const camR = (t) => { const k = quartIO(span(t, tYear - .5, tYear + 1.0)); return path(t, [[aR, { px: PR.x, py: PR.y - 60, z: 1.5 }], [tPlan + .3, { px: PR.x - 80, py: PR.y, z: 1.3 }], [tYear + 1.0, { px: 960, py: 1080 + 540, z: 1.0 }], [e('3.03') + 1, { px: 960, py: 1080 + 520, z: 1.05 }]], { cx: 0, ease: quartIO }); };
  const flagAt = (c) => K.camPt(c, PR.x, PR.y - 30);
  function sceneR(ctx, t) {
    K.night(ctx, t, { glow: [960, 540, 1000, .3], stars: 30, seed: 81 });
    const c = camR(t);
    ctx.save(); ctx.beginPath(); const [, sy] = K.camPt(c, 0, 1080); ctx.rect(-W, -H, 3 * W, sy + H); ctx.clip(); K.seaChart(ctx, t, { cam: c, harbor: .9, pools: [{ ...PR, open: 1, fill: span(t, tAlone - .1, tPlan + .8), n: 30, speed: 1.4, bs: 1.5 }] }); ctx.restore();
    ctx.save(); K.applyCam(ctx, c);
    // the FIRST flag on its boat in the pool: alone, then swallowed by the flood
    const fx = PR.x, fy = PR.y - 30, grey = S(t, tPlan - .2, .8); K.chartBoat(ctx, fx, fy + 30, 2.2, -.3, { col: mixHex(GOLD.base, STEEL.shade, grey), wake: .4 });
    ctx.strokeStyle = mixHex(GOLD.lit, STEEL.shade, grey); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(fx, fy + 30); ctx.lineTo(fx, fy - 70); ctx.stroke(); ctx.fillStyle = mixHex(GOLD.lit, STEEL.shade, grey); ctx.beginPath(); ctx.moveTo(fx, fy - 70); ctx.lineTo(fx + 70 + 5 * Math.sin(t * 3), fy - 50); ctx.lineTo(fx, fy - 30); ctx.closePath(); ctx.fill(); if (grey < 1) halo(ctx, fx + 30, fy - 50, 90, .6 * (1 - grey), GOLD.base, GOLD.core);
    // the room one screen below: the five, every one with the cyan tool; the ? box lands over them
    const fy2 = 1080 + 860; ctx.fillStyle = lin(ctx, 0, 1080, 0, 2160, [[0, '#0b1238'], [.75, '#121b50'], [1, '#080d2c']]); ctx.fillRect(-W, 1080, 3 * W, 1080);
    ctx.fillStyle = rgba('#8fa2d8', .3); ctx.fillRect(-W, fy2, 3 * W, 2); K.floorPool(ctx, 960, fy2, 700, .8);
    const xs = [520, 740, 960, 1180, 1400], kinds = ['coat', 'bag', null, 'apron', 'hoodie'];
    xs.forEach((x, i) => { const g = S(t, tEverybody - .2 + i * .08, .4); if (i === 2) K.you(ctx, x, fy2, 300, { t, pose: 'phone', glow: g, view: 'back' }); else K.folk(ctx, x, fy2, 290, { t, kind: kinds[i], pose: 'phone', glow: g, screen: 'cyan', view: 'back' });
      if (g > 0) K.disc(ctx, x, fy2 - 400, 30, t, { arrive: g, think: .4 }); });
    const bx = S(t, tWhat - .15, .7); if (bx > 0) { const kb = back(bx), s = 150 * kb, by = 1080 + 230 - (1 - expoOut(bx)) * 160; halo(ctx, 960, by, s * 1.6, .55 * clamp(bx * 2), GOLD.base, GOLD.lit);
      ctx.save(); ctx.globalAlpha *= clamp(bx * 3); ctx.fillStyle = lin(ctx, 0, by - s / 2, 0, by + s / 2, [[0, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(960 - s / 2, by - s / 2, s, s, 16); ctx.fill(); K.T(ctx, '?', 960, by + s * .26, { size: s * .7, serif: true, col: '#2a1c08', align: 'center' }); ctx.restore(); }
    ctx.restore();
    const [lx, ly] = flagAt(c); lab(ctx, 'FIRST', lx + 40, ly - 110, S(t, tFirst2 - .1) * (1 - S(t, tYear - .3, .3)), { size: 46, col: GOLD.lit, align: 'center' });
    lab(ctx, 'ALONE ISN\'T A PLAN', 140, 800, S(t, tPlan - .2) * (1 - S(t, tYear - .3, .3)), { size: 44 });
    lab(ctx, '+1 YEAR', 140, 220, S(t, tYear), { size: 52, col: GOLD.lit }); lab(ctx, 'EVERYBODY HAS THE TOOL', 140, 284, S(t, tTool - .1), { size: 42, col: CYAN.body });
    lab(ctx, 'WHAT DO YOU HAVE THEN?', 960, 800, S(t, tThen - .2), { size: 46, align: 'center', col: P.cream });
  }
  // round 2 (no wipe): a cream line falls out of the bottom edge of the ? box; the split frame of P3.26 opens out of that line
  const boxEdge = (t) => { const c = camR(t); return K.camPt(c, 960, 1080 + 230 + 75).slice(0, 2); };
  // round 3 (no wipe, no split screen): a beam of light falls out of the ? box; the bakery lies in its cone, which widens to the full frame
  add('P3.25', '3.01', sceneR, Z.beam(boxEdge, { lead: .45, dur: 1.25, toX: 640 }), { pre: .3 });

  // ================================================================ S · P3.26 split: all that speed against the baker
  const aS = r('3.04') - .5, tFit = w('3.04', 'fit'), tHold = w('3.05', 'Hold'), tSpeed3 = w('3.05', 'speed'), tBaker3 = w('3.05', 'baker');
  const camS = (t) => path(t, [[aS, { px: 520, py: 610, z: 1.7 }], [e('3.05') + 1, { px: 520, py: 600, z: 1.85 }]], { cx: 0 });
  // round 3 (no split screen): one street at night; the bakery's window is the warm light in the beam; above the roofs all that speed rushes
  // past as cyan streaks, the bakery stays still under it
  const camS2 = (t) => path(t, [[aS, { px: 760, py: 600, z: 1.35 }], [e('3.05') + 1, { px: 700, py: 610, z: 1.45 }]], { cx: 0 });
  function sceneS(ctx, t) {
    const c = camS2(t), sp = S(t, tSpeed3 - .3, .6);
    K.street(ctx, t, { cam: c, win: { bakery: { light: .95, goldEdge: S(t, tBaker3 - .15, .6) }, office: { light: .5 }, pharmacy: { light: .4 } } });
    Z.streaks(ctx, t, [0, 0, W, 330], { n: 90, speed: 1500 + 900 * S(t, tHold, .8), a: .6 + .4 * sp });
    const [bx, by] = K.camPt(c, STREET.win.bakery[0] + STREET.win.bakery[2] / 2, STREET.win.bakery[1] + STREET.win.bakery[3] / 2);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; halo(ctx, bx, by, 260, .35 + .25 * S(t, tBaker3 - .2, .6), AMBER.base, AMBER.core); ctx.restore();
    lab(ctx, 'ALL THAT SPEED', 960, 380, sp, { size: 50, align: 'center', col: CYAN.body });
    const [lx, ly] = K.camPt(c, STREET.bakery[0], STREET.gy + 70); lab(ctx, 'THE BAKER', lx, Math.min(ly, 930), S(t, tBaker3 - .15), { size: 48, align: 'center', col: AMBER.lit });
    lab(ctx, 'SOMETHING DOESN\'T FIT', 960, 200, S(t, tFit - .2) * (1 - S(t, tHold - .2, .4)), { size: 46, align: 'center' });
  }
  const cardOver = (ctx, e0, t) => { const k = sineIO(e0); Z.adCard(ctx, lerp(300, 700, k), lerp(540, 520, k), lerp(.8, 1.5, k), 1); };
  add('P3.26', '3.04', sceneS, Z.pan(W, 0, { lead: .6, dur: 1.2, over: cardOver }), { pre: .5 });

  // ================================================================ T · P3.27 the same disc writes both, years ago
  const aT = r('3.06') - .6, tModel3 = w('3.06', 'model'), tJads = w('3.06', 'Jasper'), tCake = w('3.06', 'cake'), tYears = w('3.06', 'years');
  const camT = (t) => path(t, [[aT, { px: 960, py: 540, z: 1.0 }], [e('3.06') + 1, { px: 1060, py: 560, z: 1.14 }]], { cx: 0 });
  function sceneT(ctx, t) {
    K.night(ctx, t, { glow: [960, 400, 1000, .32], stars: 30, seed: 91 });
    const c = camT(t); ctx.save(); K.applyCam(ctx, c);
    K.disc(ctx, 960, 260, 70, t, { arrive: S(t, tModel3 - .3, .6), think: .7, bright: .5 });
    const b1 = S(t, tJads - .2, .6), b2 = S(t, tCake - .2, .6);
    for (const [x, k] of [[700, b1], [1220, b2]]) if (k > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .6 * k); ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 40; ctx.beginPath(); ctx.moveTo(960, 320); ctx.lineTo(lerp(960, x, k), lerp(320, 430, k)); ctx.stroke(); ctx.restore(); }
    Z.adCard(ctx, 680, 545, 1.6, 1);
    Z.adCard(ctx, 1240, 545, 1.6, b2, { cake: true, col: mixHex(AMBER.lit, PAPER.body, .4), btn: AMBER.base });
    ctx.restore();
    const [ax, ay] = K.camPt(c, 700, 800), [bx, by] = K.camPt(c, 1220, 800);
    lab(ctx, 'JASPER\'S AD', ax, ay, S(t, tJads - .1), { size: 42, align: 'center' }); lab(ctx, 'HER CAKE REPLY', bx, by, S(t, tCake - .1), { size: 42, align: 'center', col: AMBER.lit });
    word(ctx, '2022', 240, 240, 120, S(t, tModel3 - .2, .6)); lab(ctx, 'COULD HAVE', 1490, 330, S(t, tYears - .2), { size: 44, col: GOLD.lit }); lab(ctx, 'YEARS AGO', 1490, 392, S(t, tYears - .05), { size: 44, col: GOLD.lit });
  }
  const cakeWin = (t) => { const c = camT(t); return Z.win169(c, 1220, 520, 260); };
  // round 2 (no portal): her cake reply turns over like a card; on its back lies the bakery at night
  add('P3.27', '3.06', sceneT, Z.flip((t) => { const w0 = cakeWin(t); return w0[0] + w0[2] / 2; }, { lead: .5, dur: 1.0 }), { pre: .6 });

  // ================================================================ U · P3.28 the bakery at night: by hand; the streaks rush past
  const aU = r('3.07') - .3, tHand = w('3.07', 'hand'), tMonths = w('3.08', 'months'), tNobody = w('3.08', 'nobody'), tHer = w('3.08', 'her');
  const camU = (t) => path(t, [[aU, { px: 1100, py: 520, z: 1.25 }], [r('3.08'), { px: 900, py: 480, z: 1.05 }], [e('3.08') + .6, { px: 520, py: 420, z: 1.3 }]], { cx: 0 });
  const BW0 = K.BAKERY.win, TILEU = [440, 380];
  function sceneU(ctx, t) {
    const c = camU(t); ctx.save(); K.applyCam(ctx, c); K.bakery(ctx, t, { lamp: .7, phoneGlow: .5 + .3 * Math.sin(t * 6) * Math.sin(t * 2.3), moon: .35 });
    Z.streaks(ctx, t, BW0, { n: 30, speed: 1600, a: S(t, r('3.08') - .6, .8), seed: 9 });
    // a TUE tile with a law-office icon rides in on a streak and stops in the window
    const tk = sineIO(span(t, tHer - .6, tHer + .5)); if (tk > 0) { K.tueTile(ctx, lerp(BW0[0] - 160, TILEU[0], tk), TILEU[1], 110, 1, { icon: lawIcon }); }
    ctx.restore();
    const [hx, hy] = K.camPt(c, 1180, 860); lab(ctx, 'BY HAND', hx, Math.min(800, hy), S(t, tHand - .1), { size: 44, align: 'center', col: AMBER.lit });
    lab(ctx, 'MONTHS', ...K.camPt(c, BW0[0] + 40, BW0[1] + BW0[3] - 40).slice(0, 2), S(t, tMonths - .1), { size: 48, col: CYAN.body });
    lab(ctx, 'NOBODY CAME', 140, 800, S(t, tNobody - .1), { size: 44 });
  }
  function lawIcon(ctx, x, y, s) { ctx.fillStyle = '#2a1c08'; ctx.beginPath(); ctx.moveTo(x - s, y - s * .2); ctx.lineTo(x, y - s * .8); ctx.lineTo(x + s, y - s * .2); ctx.closePath(); ctx.fill(); for (let i = -1; i <= 1; i++) ctx.fillRect(x + i * s * .6 - s * .1, y - s * .15, s * .2, s * .7); ctx.fillRect(x - s, y + s * .55, s * 2, s * .18); }
  const tileWin = (t) => { const c = camU(t); return Z.win169(c, TILEU[0], TILEU[1], 180); };
  add('P3.28', '3.07', sceneU, K.out.portal(tileWin, { lead: .45, dur: 1.1, fadeFrom: .05, fadeTo: .45 }), { pre: .3 });

  // ================================================================ V · P3.29–P3.31 the lawyers' Tuesday, the crash, Legora, ONE FELL · ONE FLEW
  const aV = r('3.09') - .35, tLawT = w('3.09', 'lawyers'), tTR = w('3.10', 'Thomson'), tFifth = w('3.10', 'fifth'), tOnlyOne = w('3.10', 'only'), tHit = w('3.10', 'hit');
  const tWeek = w('3.11', 'week'), tStocks = w('3.11', 'stocks'), tEight = w('3.11', 'eight'), tLegora = w('3.12', 'Legora'), tHundred = w('3.12', 'hundred'), tYearL = w('3.12', 'year');
  const tEighteen = w('3.13', 'eighteen'), tFirms = w('3.14', 'law'), tFell = w('3.15', 'fell'), tFlew = w('3.16', 'flew'), tDiff = w('3.17', 'different');
  // round 2: (3.10) Thomson Reuters alone in the middle, ≥ 600 px; its top fifth is outlined gold, slips and falls, a −1/5 bracket; (on "not the only
  // one") towers drive in from both sides and lose their tops in a wave (80 ms apart); (3.11) pull back to the long wall, −$800 BILLION;
  // (3.12–3.14) Legora rises; (3.15–3.17) the camera pulls out of the row, the two columns come forward symmetrically: ONE FELL · ONE FLEW · ?
  const GY = 860, TRW = 260, TRB = 118, LGX = 1150, LGW = 100;
  const SIDE = [[-340, 5], [340, 4], [-600, 6], [600, 5], [-860, 4], [860, 6]];            // the towers that drive in on "not the only one"
  const WALL = [[-1120, 5], [1120, 4], [-1380, 6], [1380, 5], [-1640, 4], [1640, 6], [-1900, 5], [1900, 4], [-2160, 6], [2160, 5]];   // the long wall (that week)
  const k15 = (t) => sineIO(span(t, r('3.15') - .65, r('3.15') + .15));
  const camV = (t) => path(t, [[aV, { px: 960, py: 430, z: 1.25 }], [tTR - .25, { px: 960, py: 545, z: 1.0 }], [tOnlyOne, { px: 960, py: 545, z: .95 }], [tWeek + .4, { px: 960, py: 500, z: .52 }], [tLegora + .3, { px: 1040, py: 520, z: .72 }],
    [r('3.15') - .65, { px: 1030, py: 520, z: .74 }], [r('3.15') + .3, { px: 960, py: 470, z: .6 }], [e('3.17') + .6, { px: 960, py: 470, z: .58 }]], { cx: 0, creep: .002 });
  const tileXY = (t) => { const k = sineIO(span(t, tTR - .5, tTR + .4)); return [lerp(960, 330, k), lerp(420, 250, k), lerp(170, 120, k)]; };
  function sceneV(ctx, t) {
    K.night(ctx, t, { glow: [960, 420, 1100, .3], stars: 30, seed: 101 });
    const c = camV(t), d15 = k15(t), back = 1 - .7 * d15; ctx.save(); K.applyCam(ctx, c);
    ctx.fillStyle = lin(ctx, 0, GY, 0, GY + 700, [[0, '#141d55'], [1, '#070b26']]); ctx.fillRect(-3200, GY, 7400, 1200); ctx.fillStyle = rgba('#8fa2d8', .3); ctx.fillRect(-3200, GY, 7400, 2);
    ctx.save(); ctx.globalAlpha *= back;
    // the lawyers' Tuesday (the tile carried in)
    // round 2: the tile arrives inside a dim week row (the weeks before and after); the row thins out as Thomson Reuters rises
    const rowA = S(t, aV - .2, .5) * (1 - S(t, tTR - .6, .5)); if (rowA > 0) for (let i = -4; i <= 4; i++) { if (!i) continue; ctx.save(); ctx.globalAlpha *= rowA * (1 - .17 * Math.abs(i)); K.tueTile(ctx, 960 + i * 210 + 6 * Math.sin(t * .7 + i), 420 + 18 * (1 - S(t, aV + .05 * Math.abs(i), .7)), 140, 0, { dim: true }); ctx.restore(); }
    const [tx, ty, ts] = tileXY(t); K.tueTile(ctx, tx, ty, ts, 1, { icon: lawIcon }); const lk = Math.sin(Math.PI * S(t, tLawT - .1, .8)); if (lk > 0) halo(ctx, tx, ty, 180, .6 * lk, GOLD.base, GOLD.core);
    // Thomson Reuters: top fifth outlined gold, then it slips and falls
    const trIn = S(t, tTR - .45, .8), gold = S(t, tFifth - .3, .3) * (1 - S(t, tFifth + .5, .4)), fall = span(t, tFifth + .05, tFifth + 1.4);
    if (d15 < 1) { ctx.save(); ctx.globalAlpha *= 1 - d15; K.valueTower(ctx, 960, GY, TRW, TRB, 5, t, { u: trIn, fall: { i: 4, u: fall }, col: STEEL.shade }); ctx.restore(); }
    if (gold > 0) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, gold); ctx.lineWidth = 6; ctx.shadowColor = GOLD.lit; ctx.shadowBlur = 16; const y4 = GY - 5 * (TRB + 4); ctx.strokeRect(960 - TRW / 2 - 4, y4 - 4, TRW + 8, TRB + 8); ctx.restore(); }
    // the others drive in from both sides and lose their tops in a wave
    SIDE.forEach(([dx, n], i) => { const k = sineIO(span(t, tOnlyOne - .25 + .06 * i, tOnlyOne + .55 + .06 * i)), x = 960 + dx + Math.sign(dx) * 1500 * (1 - k), f0 = tHit - .1 + .08 * i; if (k <= 0) return;
      K.valueTower(ctx, x, GY, 180, 84, n, t, { fall: { i: n - 1, u: span(t, f0, f0 + 1.2) }, col: STEEL.base }); });
    // that week: the long wall falls block by block, outward
    WALL.forEach(([dx, n], i) => { const k = S(t, tWeek - .5 + .04 * i, .6), f0 = tStocks - .1 + .09 * i; if (k <= 0) return; K.valueTower(ctx, 960 + dx, GY, 180, 84, n, t, { u: k, fall: { i: n - 1, u: span(t, f0, f0 + 1.2) }, col: STEEL.base }); });
    // Legora: one gold bar rises amid the fallen blocks
    const lg = S(t, tLegora - .2, 1.4), lh = 760 * expoOut(lg); if (lg > 0 && d15 < 1) { ctx.save(); ctx.globalAlpha *= 1 - d15; ctx.fillStyle = lin(ctx, 0, GY - lh, 0, GY, [[0, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(LGX - LGW / 2, GY - lh, LGW, lh, 10); ctx.fill(); halo(ctx, LGX, GY - lh, 180, .6 * lg, GOLD.base, GOLD.core); ctx.restore(); }
    const mk = S(t, tEighteen - .1, .8); if (mk > 0) Z.stackBarAt(ctx, LGX - 260, GY + 40, LGX - 260 + 520 * sineIO(mk), 40, {});
    const ln = S(t, tFirms - .2, .7); if (ln > 0) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .85); ctx.lineWidth = 6; ctx.setLineDash([18, 12]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.moveTo(LGX, GY - lh); const k = sineIO(ln); ctx.quadraticCurveTo(lerp(LGX, 700, k), lerp(GY - lh, -200, k), lerp(LGX, 330, k), lerp(GY - lh, 180, k)); ctx.stroke(); ctx.restore(); }
    ctx.restore(); ctx.restore();
    const P2 = (x, y) => K.camPt(c, x, y).slice(0, 2), wkOut = 1 - S(t, tWeek - .4, .4);
    { const [tx0, ty0] = tileXY(t); lab(ctx, 'THE LAWYERS\' TUESDAY', ...P2(tx0, ty0 - 130), S(t, tLawT - .2) * (1 - S(t, tTR - .3, .4)) , { size: 44, align: 'center', col: GOLD.lit }); }
    // −1/5: a bracket beside the gold-edged fifth, the number ≥ 80 px
    const bk = S(t, tFifth - .15, .5) * wkOut; if (bk > 0) { const [bx, by0] = P2(960 + TRW / 2 + 40, GY - 5 * (TRB + 4)), [, by1] = P2(960, GY - 4 * (TRB + 4) - 4); ctx.save(); ctx.globalAlpha *= bk; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(bx, by0); ctx.lineTo(bx + 24, by0); ctx.lineTo(bx + 24, by1); ctx.lineTo(bx, by1); ctx.stroke(); ctx.restore();
      K.big(ctx, [['−1/5', .2]], bx + 54, (by0 + by1) / 2 + 30, 96, bk, { col: P.cream }); lab(ctx, 'ALMOST A FIFTH', bx + 58, (by0 + by1) / 2 + 84, bk, { size: 40, col: STEEL.lit }); }
    lab(ctx, 'THOMSON REUTERS', ...P2(960, GY + 70).map((v, i) => (i ? Math.min(800, v) : v)), S(t, tTR - .1) * wkOut, { size: 44, align: 'center' });
    lab(ctx, 'NOT THE ONLY ONE', 960, 200, S(t, tOnlyOne - .1) * wkOut, { size: 46, align: 'center', col: STEEL.lit });
    const crashOut = 1 - S(t, r('3.12') - .45, .4);   // the crash numbers belong to ITPRO (3.10–3.11) and are gone before 3.12
    scrim(ctx, 960, 200, 1200, 260, S(t, tEight - .3, .5) * crashOut);
    word(ctx, '−$800 billion', 960, 210, 124, S(t, tEight - .1, .6) * crashOut, { col: STEEL.lit });
    lab(ctx, 'SOFTWARE STOCKS · THAT WEEK', 960, 282, S(t, tWeek) * crashOut, { size: 44, align: 'center' });
    const lgo = 1 - S(t, r('3.15') - .6, .4), [gx, gy] = P2(LGX, GY - 760);
    lab(ctx, 'LEGORA', gx + 90, gy + 40, S(t, tLegora) * lgo, { size: 50, col: GOLD.lit });
    word(ctx, '$100M a year', gx + 90, gy + 120, 84, S(t, tHundred - .1, .6) * lgo, { col: GOLD.lit, align: 'left' });
    lab(ctx, '18 MONTHS', gx + 90, gy + 190, S(t, tEighteen) * lgo, { size: 44, col: GOLD.lit });
    lab(ctx, 'LAW FIRMS TOO', ...P2(330, 360), S(t, tFirms) * lgo, { size: 44, align: 'center', col: GOLD.lit });
    // the diptych (screen space): the two columns come forward from where they stood; one fell, one flew, a ? between them
    if (d15 > 0) { const [trx] = P2(960, GY), [lgx2] = P2(LGX, GY), [, gyS] = P2(960, GY), base = lerp(gyS, 820, d15), X1 = lerp(trx, 640, d15), X2 = lerp(lgx2, 1280, d15), bw = lerp(TRW * c.z, 240, d15), bh = lerp(TRB * c.z, 112, d15);
      scrim(ctx, 960, 520, 1700, 900, .6 * d15);
      ctx.save(); ctx.globalAlpha *= d15; ctx.fillStyle = rgba('#8fa2d8', .35); ctx.fillRect(360, base, 1200, 3); ctx.restore();
      K.valueTower(ctx, X1, base, bw, bh, 5, t, { fall: { i: 4, u: span(t, tFell - .08, tFell + 1.3) }, col: STEEL.shade });
      const fly = expoOut(S(t, tFlew - .1, .7)), gh = 5 * (bh + 4) * (1 + .15 * fly), gwid = lerp(LGW * c.z, bw, d15);
      ctx.fillStyle = lin(ctx, 0, base - gh, 0, base, [[0, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(X2 - gwid / 2, base - gh, gwid, gh, 10); ctx.fill(); halo(ctx, X2, base - gh, 170 + 120 * Math.sin(Math.PI * fly), .55 + .4 * Math.sin(Math.PI * fly), GOLD.base, GOLD.core);
      if (fly > 0 && fly < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.core, .8 * Math.sin(Math.PI * fly)); ctx.fillRect(X2 - gwid / 2 - 40 + (gwid + 80) * fly, base - gh, 6, gh); ctx.restore(); }
      word(ctx, 'one fell', 640, 150, 100, S(t, tFell - .12, .45), { col: STEEL.lit });
      word(ctx, 'one flew', 1280, 150, 100, S(t, tFlew - .12, .45), { col: GOLD.lit });
      word(ctx, '?', 960, 600, 190, S(t, tDiff - .2, .5), { col: P.cream }); }
  }
  add('P3.29', '3.09', sceneV, null, { pre: .35 }); add('P3.30', '3.12', sceneV);
  // round 2 (no portal): the gold column's face morphs into the floor plan of the law firm
  const colQ = (t) => { const fly = expoOut(S(t, tFlew - .1, .7)), gh = 5 * 116 * (1 + .15 * fly); return [[1160, 820 - gh], [1400, 820 - gh], [1400, 820], [1160, 820]]; };
  const planQ = (t) => { const c = camW(t), [x0, y0] = K.camPt(c, Z.PLAN.x, Z.PLAN.y), [x1, y1] = K.camPt(c, Z.PLAN.x + Z.PLAN.w, Z.PLAN.y + Z.PLAN.h); return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; };
  add('P3.31', '3.15', sceneV, Z.quadMorph(colQ, planQ, { lead: .45, dur: 1.25 }));

  // ================================================================ W · P3.32–P3.33 Legora's people down the hall; a plug-in can't copy a person
  const aW = r('3.18') - .3, tComes = w('3.18', 'comes'), tPeople = w('3.18', 'people'), tInside = w('3.19', 'inside'), tHall = w('3.19', 'hall'), tLawyers = w('3.19', 'lawyers');
  const tPlug = w('3.20', 'plug'), tCopy = w('3.20', 'copy'), tOvernight = w('3.20', 'overnight'), tCant = w('3.21', 'can'), tPerson = w('3.21', 'person'), tTrusts = w('3.21', 'trusts'), tSitting = w('3.21', 'sitting');
  const { PLAN: PL, ROOMS } = Z, rc = (i) => [ROOMS[i][0] + ROOMS[i][2] / 2, ROOMS[i][1] + ROOMS[i][3] / 2];
  const LEG = [3, 5], LAWY = [0, 2, 4, 6, 8];   // bottom rooms 1, 2 (index 3, 5) hold Legora's people; top rooms the lawyers
  const camW = (t) => path(t, [[aW, { px: 960, py: 520, z: .95 }], [tHall, { px: 900, py: 560, z: 1.05 }], [tPlug, { px: 1000, py: 540, z: 1.0 }], [tPerson, { px: 820, py: 600, z: 1.25 }], [e('3.21') + 1, { px: 800, py: 600, z: 1.3 }]], { cx: 0 });
  const FEAT = [rc(7)[0] + 60, rc(7)[1]], PLG = [1820, PL.hallY + PL.hallH / 2];
  function sceneW(ctx, t) {
    K.night(ctx, t, { glow: [960, 520, 1100, .3] });
    const c = camW(t), night = S(t, tOvernight - .2, .8) * (1 - S(t, tCant - .2, .6)); ctx.save(); K.applyCam(ctx, c);
    const light = ROOMS.map((_, i) => (LEG.includes(i) ? S(t, tInside - .2, .7) : LAWY.includes(i) ? .35 + .3 * S(t, tLawyers - .2, .6) : .1));
    Z.floorPlan(ctx, t, { light, roomCol: ROOMS.map((_, i) => (LEG.includes(i) ? AMBER.lit : STEEL.lit)) });
    LAWY.forEach((i, k) => Z.topPerson(ctx, rc(i)[0] + 20 * Math.sin(t * .4 + k), rc(i)[1] + 30, 1.2, STEEL.lit, { a: S(t, aW + .2 + k * .08, .5) }));
    // Legora's people walk in from the hall's left end into their rooms
    LEG.forEach((i, k) => { const wk = sineIO(span(t, tComes - .3 + k * .25, tPeople + .6 + k * .25)), [rx, ry] = rc(i), hy = PL.hallY + PL.hallH / 2, x0 = PL.x - 80;
      const x = wk < .6 ? lerp(x0, rx, wk / .6) : rx, y = wk < .6 ? hy : lerp(hy, ry + 30, (wk - .6) / .4); Z.topPerson(ctx, x, y, 1.25, AMBER.lit, { a: S(t, tComes - .3, .3), glow: S(t, tTrusts - .1, .6) * (k === 0 ? 1 : .4) }); });
    // the feature tile in a room (cyan), the plug-in in the hall copies it overnight; the copy snaps out
    ctx.fillStyle = CYAN.body; ctx.beginPath(); ctx.roundRect(FEAT[0] - 26, FEAT[1] - 26, 52, 52, 10); ctx.fill();
    const pk = sineIO(S(t, tPlug - .3, .8)), px = lerp(2200, PLG[0] - 120, pk), py = PLG[1];
    if (pk > 0) { ctx.fillStyle = CYAN.body; ctx.beginPath(); ctx.roundRect(px - 50, py - 34, 100, 68, 14); ctx.fill(); ctx.fillRect(px - 76, py - 18, 30, 12); ctx.fillRect(px - 76, py + 6, 30, 12); halo(ctx, px, py, 120, .5, CYAN.deep, CYAN.core); }
    const cp = S(t, tCopy - .1, .7); if (cp > 0) { const k = expoOut(cp), x = lerp(FEAT[0], px - 10, k), y = lerp(FEAT[1], py - 90, k); ctx.save(); ctx.globalAlpha *= .9; ctx.fillStyle = CYAN.core; ctx.beginPath(); ctx.roundRect(x - 26, y - 26, 52, 52, 10); ctx.fill(); ctx.restore(); if (cp > .9) K.Q.tick(ctx, x + 40, y - 30, 26, S(t, tCopy + .5, .3)); }
    // it tries to copy a person: the copy flickers and dissolves
    const tp = span(t, tCant - .1, tTrusts + .3); if (tp > 0) { const [rx, ry] = rc(LEG[0]), fl = tp < .7 ? (Math.sin(t * 40) > 0 ? .9 : .25) : 1 - span(tp, .7, 1); const x = lerp(rx + 70, px - 20, sineIO(span(tp, 0, .5))), y = lerp(ry + 30, py - 100, sineIO(span(tp, 0, .5)));
      ctx.save(); ctx.globalAlpha *= fl * (1 - span(tp, .85, 1)); Z.topPerson(ctx, x + (Math.sin(t * 31) * 6) * span(tp, .4, 1), y, 1.25, CYAN.body); ctx.restore();
      if (tp > .75) dust(ctx, 61, 14, x, y, 60, 30, t, .8 * (1 - span(tp, .85, 1)), CYAN.body); }
    if (night > 0) { ctx.fillStyle = rgba('#03051a', .4 * night); ctx.fillRect(PL.x, PL.y, PL.w, PL.h); }
    ctx.restore();
    const P2 = (x, y) => K.camPt(c, x, y).slice(0, 2);
    lab(ctx, 'LEGORA\'S PEOPLE', ...P2(rc(LEG[0])[0] + 140, PL.y + PL.h + 70), S(t, tPeople - .1), { size: 44, col: AMBER.lit, align: 'center' });
    lab(ctx, 'THE LAWYERS', ...P2(rc(2)[0] + 140, PL.y - 30), S(t, tLawyers - .1), { size: 44, col: STEEL.lit, align: 'center' });
    lab(ctx, 'DOWN THE HALL', ...P2(PL.x + 40, PL.hallY + PL.hallH / 2 + 16), S(t, tHall - .05) * (1 - S(t, tPlug - .3, .4)), { size: 40, col: P.cream });
    lab(ctx, 'A PLUG-IN', ...P2(PLG[0] - 120, PLG[1] + 90), S(t, tPlug), { size: 42, col: CYAN.body, align: 'center' });
    lab(ctx, 'OVERNIGHT', 140, 220, S(t, tOvernight - .1) * (1 - S(t, tCant - .3, .4)), { size: 46, col: CYAN.body });
    word(ctx, 'trusted', ...P2(rc(LEG[0])[0], rc(LEG[0])[1] - 70), 100, S(t, tTrusts - .1, .5), { col: AMBER.lit });
  }
  add('P3.32', '3.18', sceneW, null, { pre: .3 });
  // the two figures split into two lines: the frame opens along the hall, a cyan and an amber line run out along the cut
  // round 2: the two lines start where the two figures are (the plug-in: cyan · Legora's person: amber) and run to the start of the time axis
  // round 3: the two figures themselves glide to the left end of the two lines (plug-in → cyan row, Legora's person → amber row), each pulling
  // its line out behind it; in P3.34 the lines start out of them
  const lineOver = (ctx, e0, t) => { const k = sineIO(e0), cw = camW(t), cx = camX(t), pk = sineIO(S(t, tPlug - .3, .8)), [plx, ply] = K.camPt(cw, lerp(2200, PLG[0] - 120, pk), PLG[1]), [lpx, lpy] = K.camPt(cw, rc(LEG[0])[0], rc(LEG[0])[1] + 30);
    const [cx0, cy0] = K.camPt(cx, ORX, YC), [ax0, ay0] = K.camPt(cx, ORX, YA), px = lerp(plx, cx0, k), py = lerp(ply, cy0, k) - 80 * Math.sin(Math.PI * k), qx = lerp(lpx, ax0, k), qy = lerp(lpy, ay0, k) + 60 * Math.sin(Math.PI * k);
    ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 8; ctx.shadowBlur = 16;
    ctx.strokeStyle = CYAN.body; ctx.shadowColor = CYAN.body; ctx.beginPath(); ctx.moveTo(plx, ply); ctx.quadraticCurveTo((plx + px) / 2, Math.min(ply, py) - 60 * (1 - k), px, py); ctx.stroke();
    ctx.strokeStyle = AMBER.lit; ctx.shadowColor = AMBER.lit; ctx.beginPath(); ctx.moveTo(lpx, lpy); ctx.quadraticCurveTo((lpx + qx) / 2, Math.max(lpy, qy) + 60 * (1 - k), qx, qy); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.globalAlpha *= 1 - span(e0, .85, 1); plugIcon(ctx, px, py, .8); Z.topPerson(ctx, qx, qy, 1.25, AMBER.lit, { glow: .8 }); ctx.restore(); };
  add('P3.33', '3.20', sceneW, Z.slit(540, { lead: .55, dur: 1.15, over: lineOver, col: AMBER.core }));

  // ================================================================ X · P3.34–P3.36 two speeds · the glass pane · gone in months / barely begun
  const aX = r('3.22') - .55, tTwoS = w('3.22', 'two'), tWeeksX = w('3.23', 'weeks'), tSpreads = w('3.23', 'spreads'), tLetIn = w('3.24', 'let'), tTrust = w('3.24', 'trust');
  const tFast1 = w('3.25', 'fast'), tKnow = w('3.25', 'know'), tBakerX = w('3.25', 'baker'), tTrustX = w('3.26', 'trust'), tFastX = w('3.26', 'fast');
  const tBoth = w('3.27', 'both'), tGone = w('3.28', 'Gone'), tBarely = w('3.28', 'barely'), tLasts = w('3.29', 'lasts'), tMonthsX = w('3.29', 'months'), tWaiting = w('3.30', 'waiting'), tYearsX = w('3.30', 'years');
  // round 3: everything inside the safe area (labels and line starts x ≥ 140 on screen at every camera); the two lines start out of the two
  // figures of P3.21 (the plug-in: cyan · Legora's person: amber), which stand at the left end of their lines; the axis is there from the
  // first frame; on "two" cyan shoots to x ≈ 1500 in 0.5 s while amber barely moves, the camera drifts 80 px with the cyan tip. Copies of the
  // feature tile spread behind the cyan line (3.23), little shops light up one by one as amber reaches them (3.24). In 3.27–3.28 the bakery
  // stands at the end of the amber bar, the plug-in at the end of the short cyan bar, a gold bracket holds both (both true), the old cyan
  // length is left as a dashed ghost (gone); a slow dolly z 1.0 → 1.08.
  const YC = 420, YA = 620, X0 = 300, ORX = 236, AXY = YA + 160, PANE = 1180;
  const camX = (t) => path(t, [[aX, { px: 700, py: 560, z: 1.3 }], [r('3.22') + .35, { px: 905, py: 555, z: 1.04 }], [tTwoS - .1, { px: 925, py: 552, z: 1.03 }], [tTwoS + .6, { px: 1040, py: 535, z: 1.02 }], [r('3.24'), { px: 990, py: 540, z: 1.0 }], [r('3.25') - .3, { px: 960, py: 540, z: 1.0 }], [r('3.27') - .4, { px: 960, py: 540, z: 1.0 }], [e('3.30') + 1, { px: 975, py: 545, z: 1.08 }]], { cx: 0, creep: 0 });
  function glowLine(ctx, x0, x1, y, col, lw, wob, t) { if (x1 <= x0 + 1) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.beginPath(); const N = 50; for (let i = 0; i <= N; i++) { const x = lerp(x0, x1, i / N), yy = y + wob * Math.sin(i * .7 + t * 2); i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.stroke(); ctx.restore(); }
  function plugIcon(ctx, x, y, s = 1, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; halo(ctx, x, y, 110 * s, .5, CYAN.deep, CYAN.core); ctx.fillStyle = CYAN.body; ctx.beginPath(); ctx.roundRect(x - 50 * s, y - 34 * s, 100 * s, 68 * s, 14 * s); ctx.fill(); ctx.fillRect(x - 76 * s, y - 18 * s, 30 * s, 12 * s); ctx.fillRect(x - 76 * s, y + 6 * s, 30 * s, 12 * s); ctx.restore(); }
  function miniBakery(ctx, t, x, gy, s, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, gy); ctx.scale(s, s); ctx.translate(-520, -780); ctx.beginPath(); ctx.rect(300, 300, 450, 480); ctx.clip(); K.street(ctx, t, { win: { bakery: { light: .95 } } }); ctx.restore(); }
  function shop(ctx, x, y, lit, t) { ctx.fillStyle = mixHex('#1f2a62', AMBER.shade, .35 * lit); ctx.beginPath(); ctx.moveTo(x - 46, y); ctx.lineTo(x - 46, y - 56); ctx.lineTo(x, y - 86); ctx.lineTo(x + 46, y - 56); ctx.lineTo(x + 46, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = mixHex('#0b1238', AMBER.lit, lit); ctx.fillRect(x - 14, y - 40, 28, 40); if (lit > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; halo(ctx, x, y - 24, 60, .5 * lit, AMBER.base, AMBER.core); ctx.restore(); } }
  const ak0 = (t) => Math.max(.03 * S(t, aX, .6) + .12 * sineIO(span(t, r('3.22'), tTwoS + .8)), .05 * sineIO(S(t, tTwoS, .8)) + span(t, tLetIn - .3, tTrust + 1.5) * .3 + .1 * span(t, tTrust + 1.5, r('3.27')));
  const tBoomX = w('3.22', 'boom');
  function sceneX(ctx, t) {
    K.night(ctx, t, { glow: [960, 520, 1100, .3], stars: 30, seed: 111 });
    const c = camX(t); ctx.save(); K.applyCam(ctx, c);
    const pane = S(t, r('3.25') - .5, .9) * (1 - S(t, r('3.27') - .4, .8)), ph3 = sineIO(span(t, r('3.27') - .3, tGone + .3)), np = 1 - pane;
    // the time axis: WEEKS · MONTHS · YEARS (≥ 40 px), there from the first frame
    const ax = S(t, aX - .1, .5) * (1 - S(t, r('3.27') - .4, .5)); ctx.strokeStyle = rgba(INK.sub, .5 * ax); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(200, AXY); ctx.lineTo(1760, AXY); ctx.stroke();
    [['WEEKS', 520], ['MONTHS', 1050], ['YEARS', 1620]].forEach(([s0, x], i) => { const k = ax * (i === 2 ? np : 1); if (k <= 0) return; ctx.fillStyle = rgba(INK.sub, .8 * k); ctx.fillRect(x - 2, AXY - 14, 4, 28); K.label(ctx, s0, x, AXY + 58, k, { size: 40, col: P.cream, align: 'center' }); });
    // the cyan line: out of the plug-in, shoots across on "two" (stopped by the pane, later shrinks to a short bar: gone in months)
    const fk = Math.max(.06 * S(t, aX, .6) + .2 * sineIO(span(t, r('3.22'), tTwoS)), .85 * expoOut(span(t, tTwoS - .05, tTwoS + .5)) + .15 * sineIO(S(t, tSpreads - .3, .9))), cEnd = lerp(X0, 1720, fk), stopX = PANE - 30, cx1 = pane > 0 ? lerp(cEnd, Math.min(cEnd, stopX), sineIO(pane)) : cEnd, cBar = lerp(cx1, X0 + 300, ph3);
    // the old length stays behind as a dashed ghost when it shrinks (gone)
    if (ph3 > 0) { ctx.save(); ctx.globalAlpha *= ph3 * (1 - .5 * S(t, tLasts - .3, .6)); ctx.setLineDash([16, 14]); ctx.strokeStyle = rgba(CYAN.body, .5); ctx.lineWidth = 3; ctx.strokeRect(cBar + 10, YC - 24, Math.max(0, 1500 - cBar - 10), 48); ctx.restore(); }
    // round 4: before "two" the two lanes are already drawn out to YEARS (dashed, faint): the race track waits, the right half is not empty
    const ln = S(t, aX + .2, .6) * (1 - S(t, tTwoS + .3, .6)); if (ln > 0) { ctx.save(); ctx.setLineDash([14, 16]); ctx.lineDashOffset = -t * 30; ctx.lineWidth = 3; for (const [y, col, x1] of [[YC, CYAN.body, cEnd], [YA, AMBER.lit, lerp(X0, 1720, ak0(t))]]) { ctx.strokeStyle = rgba(col, .38 * ln); ctx.beginPath(); ctx.moveTo(x1 + 30, y); ctx.lineTo(1720, y); ctx.stroke(); ctx.fillStyle = rgba(col, .6 * ln); ctx.fillRect(1718, y - 22, 4, 44); } ctx.restore(); }
    glowLine(ctx, X0, cBar, YC, CYAN.body, lerp(14, 48, ph3), 0, t);
    if (fk > .1 && fk < .99 && pane < .5) for (let i = 0; i < 7; i++) { ctx.fillStyle = rgba(CYAN.core, .55 - i * .07); ctx.fillRect(cEnd - 40 - i * 34, YC - 3, 22, 6); }
    // copies of the feature spread behind the cyan line (what a model can do spreads in weeks)
    const cpA = S(t, tWeeksX - .6, .4) * np * (1 - ph3); if (cpA > 0) for (let i = 0; i < 9; i++) { const x = X0 + 160 + i * 140, k = S(t, tWeeksX - .5 + i * .12, .35) * (cEnd > x ? 1 : 0); if (k <= 0) continue; const y = YC + 70 + 18 * Math.sin(i * 1.7) - 20 * (1 - expoOut(k)); ctx.save(); ctx.globalAlpha *= cpA * k; ctx.fillStyle = CYAN.body; ctx.beginPath(); ctx.roundRect(x - 22, y - 22, 44, 44, 9); ctx.fill(); ctx.fillStyle = '#0a1036'; ctx.beginPath(); ctx.arc(x, y, 8, 0, TAU); ctx.fill(); ctx.restore(); }
    // the amber line creeps at the pace of trust (and keeps creeping); later it becomes the long bar: barely begun
    const ak = ak0(t), aEnd = lerp(X0, 1720, ak), aBar = lerp(aEnd, 1540, sineIO(span(t, tBarely - .2, tYearsX + .6)));
    // the shops along the amber line light up only as it reaches them
    const shA = S(t, tLetIn - .6, .5) * np * (1 - ph3); if (shA > 0) { ctx.save(); ctx.globalAlpha *= shA; for (let i = 0; i < 7; i++) { const x = X0 + 130 + i * 200; shop(ctx, x, YA + 120, aEnd > x - 30 ? S(t, tLetIn + .4 + i * .8, .5) : 0, t); } ctx.restore(); }
    glowLine(ctx, X0, aBar, YA, AMBER.lit, lerp(14, 48, ph3), 4 * (1 - ph3), t);
    // the two figures the lines come out of (from P3.21): the plug-in and Legora's person
    const fg = 1 - S(t, r('3.25') - .5, .5) + S(t, r('3.27') - .3, .5) * 0; plugIcon(ctx, ORX, YC, .8, fg); Z.topPerson(ctx, ORX, YA, 1.25, AMBER.lit, { a: fg, glow: .8 });
    // 3.27–3.28: the plug-in rides the end of the short cyan bar, the bakery stands at the end of the long amber bar, a bracket holds both
    const endA = S(t, r('3.27') - .3, .6), bg = sineIO(S(t, tLasts - .4, .9)); if (endA > 0) { plugIcon(ctx, cBar + 70, YC, .8, endA);
      const bxk = lerp(Math.min(aBar + 125, 1650), 1600, bg), byk = lerp(YA + 70, YA + 24, bg), bs = lerp(.3, .5, bg);   // round 4: ≈ 225 × 240 px, the bar runs into its door
      if (bg > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; halo(ctx, bxk, byk - 110, 260, .45 * bg * endA, AMBER.base, AMBER.core); ctx.restore(); }
      miniBakery(ctx, t, bxk, byk, bs, endA); Z.calStack(ctx, 1330, 700, 240, 170, t, S(t, tWaiting - .35, .6) * endA, tWaiting); }
    const br = S(t, tBoth - .2, .6) * (1 - S(t, tLasts - .4, .4)); if (br > 0) { const bx = 1795, y0 = YC - 40, y1 = YA + 40, hk = expoOut(br); ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, br); ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx - 30, y0); ctx.lineTo(bx, y0); ctx.lineTo(bx, lerp(y0, (y0 + y1) / 2, hk)); ctx.moveTo(bx, lerp(y1, (y0 + y1) / 2, hk)); ctx.lineTo(bx, y1); ctx.lineTo(bx - 30, y1); ctx.moveTo(bx, (y0 + y1) / 2); ctx.lineTo(bx + 22, (y0 + y1) / 2); ctx.stroke(); ctx.restore(); }
    // the glass pane: fast cyan figures on one side, the bakery on the other; no line crosses
    if (pane > 0) { ctx.save(); ctx.globalAlpha *= pane; const top = lerp(980, 180, expoOut(pane)); ctx.fillStyle = lin(ctx, PANE - 20, 0, PANE + 20, 0, [[0, rgba('#c9e6ff', .05)], [.5, rgba('#e8fbff', .22)], [1, rgba('#c9e6ff', .05)]]); ctx.fillRect(PANE - 20, top, 40, 980 - top);
      ctx.strokeStyle = rgba('#e8fbff', .6); ctx.lineWidth = 2; ctx.strokeRect(PANE - 20, top, 40, 980 - top);
      for (let i = 0; i < 4; i++) { const ph = (t * .9 + i * .27) % 1, x = lerp(500, PANE - 60, Math.sin(Math.PI * ph)), y = YC + 160 + i * 34; K.folk(ctx, x, y + 120, 110, { t, seed: i, pose: 'walk', walk: t * 8 + i, view: 'side', dir: ph < .5 ? 1 : -1, glow: .8, screen: 'cyan', a: S(t, tFast1 - .3, .5) }); }
      miniBakery(ctx, t, 1520, 960, .62, S(t, tBakerX - .3, .6));
      const tk = sineIO(S(t, tTrustX - .2, 1.0)); glowLine(ctx, lerp(1450, PANE + 60, tk), 1450, YA + 120, AMBER.lit, 6, 3, t); ctx.restore(); }
    ctx.restore();
    const P2 = (x, y) => K.camPt(c, x, y).slice(0, 2), t1 = 1 - S(t, r('3.25') - .5, .4), t3 = S(t, r('3.27') - .2, .4);
    { const fl = S(t, aX + .3, .5) * (1 - S(t, tWeeksX - .4, .4)); lab(ctx, 'A PLUG-IN', ...P2(ORX - 40, YC + 70), fl, { size: 40, col: CYAN.body }); lab(ctx, 'A PERSON THEY TRUST', ...P2(ORX - 40, YA + 74), fl, { size: 40, col: AMBER.lit }); }
    word(ctx, 'this boom', 960, 190, 110, S(t, tBoomX - .15, .5) * (1 - S(t, tTwoS - .2, .25)), { col: GOLD.lit });   // round 4: the sentence's subject first
    word(ctx, 'two speeds', 960, 190, 124, S(t, tTwoS - .1, .5) * t1, { col: P.cream });
    lab(ctx, 'WHAT A MODEL CAN DO · WEEKS', ...P2(X0, YC - 44), S(t, tTwoS + .2) * t1, { size: 42, col: CYAN.body });
    lab(ctx, 'WHAT PEOPLE LET IN · AS FAST AS TRUST', ...P2(X0, YA - 44), S(t, tLetIn - .2) * t1, { size: 42, col: AMBER.lit });
    lab(ctx, 'THE FAST ONES', ...P2(760, 300), S(t, tFast1 - .2) * (1 - t3), { size: 44, col: CYAN.body, align: 'center' });
    lab(ctx, 'THE BAKER', ...P2(1520, 300), S(t, tBakerX - .2) * (1 - t3), { size: 44, col: AMBER.lit, align: 'center' });
    lab(ctx, 'NO TRUST', ...P2(1520, 380), S(t, tTrustX - .1) * (1 - t3), { size: 40, col: P.cream, align: 'center' });
    word(ctx, 'both true', 960, 200, 110, S(t, tBoth - .2, .6) * (1 - S(t, tLasts - .4, .4)), { col: P.cream });
    lab(ctx, 'GONE IN MONTHS', ...P2(X0, YC - 50), S(t, tGone - .1), { size: 46, col: CYAN.body });
    lab(ctx, 'BARELY BEGUN', ...P2(X0, YA - 50), S(t, tBarely - .1), { size: 46, col: AMBER.lit });
    lab(ctx, 'A HEAD START · MONTHS', ...P2(X0, YC + 84), S(t, tMonthsX - .2), { size: 40, col: P.cream });
    lab(ctx, 'THE BAKER WAITING · YEARS', ...P2(X0, YA + 100), S(t, tWaiting - .1), { size: 40, col: P.cream });
  }
  add('P3.34', '3.22', sceneX, null, { pre: .55 }); add('P3.35', '3.25', sceneX);
  // P3.36 → P3.37: the long amber bar stands up: it slides down and becomes the ground the $1 block sits on (slide on the axis line)
  // round 2 (no wiper): the picture of P3.37 grows out of the long amber line (BARELY BEGUN), up and down
  add('P3.36', '3.27', sceneX, Z.riseBand((t) => K.camPt(camX(t), 960, YA)[1], { lead: .5, dur: 1.0 }));

  // ================================================================ Y · P3.37–P3.40 WOW: $1 software against $6 services; THE STORY; results; you
  const aY = r('3.31') - .55, tPeopleY = w('3.31', 'People'), tMoney = w('3.31', 'money'), tDollar = w('3.32', 'dollar'), tSoftware = w('3.32', 'software'), tSix = w('3.32', 'six'), tServices = w('3.32', 'services');
  const tJob = w('3.33', 'job'), tPeople33 = w('3.33', 'people'), tYoung = w('3.34', 'young'), tTook = w('3.34', 'took'), tFight = w('3.35', 'fighting'), tOneD = w('3.35', 'one');
  const tTurn = w('3.36', 'turn'), tYourself = w('3.36', 'yourself'), tTrade = w('3.37', 'trade'), tResult = w('3.37', 'result'), tRoof = w('3.38', 'roof'), tBooks = w('3.39', 'books'), tStanding = w('3.40', 'standing'), tAlong = w('3.40', 'along');
  const D = Z.DOLLAR, X1L = D.x1 - D.bw / 2, X6L = D.x6 - D.bw / 2, blockY = (i) => D.gy - (i + 1) * D.bh - i * 6;
  // round 2 (bigger blocks: the six reach y ≈ 140 at z 1, ≥ 75 % of the frame). SOFTWARE $1 is written on the cyan block from the first frame;
  // the pull-back is hard (z 3.2 → 0.86, then settles at 1.0); the six gold blocks land one by one on "six" (90 ms apart, heavy, dust, a
  // small jolt); $6 ≥ 160 px; you (≥ 50 px) at their foot, your shadow on the lowest block. On "turn that toward yourself" the camera
  // orbits 90° around the stack; on "roof" the lowest block unfolds into a big cream card (rain runs off, the room stays dry), on "books"
  // a second card with a ledger, the tick drawn on "add up".
  const D2 = Z.D2, BY2 = Z.blockY2, landAt = (i) => tSix + .09 * i, tAddUp = w('3.39', 'add');
  const BIGC = [D2.x1, D2.gy - D2.bh / 2];
  const jolt = (t) => { let y = 0; for (let i = 0; i < 6; i++) { const d = t - (landAt(i) + .3); if (d > 0 && d < .5) y += 7 * Math.exp(-d * 9) * Math.cos(d * 40); } return y; };
  const orbitA = (t) => sineIO(span(t, tTurn - .3, tTurn + 1.2)) * Math.PI / 2;
  const camY = (t) => { const u = quartIO(span(t, tSix - .35, tSix + .85)), settle = sineIO(span(t, tSix + .85, tSix + 1.7));
    let z = Math.exp(lerp(Math.log(3.2 * (1 + .015 * (t - aY))), Math.log(.86), u)) + (1 - .86) * settle, px = lerp(BIGC[0], 900, u), py = lerp(BIGC[1], 560, u);
    const near = sineIO(span(t, tTurn - .3, tTurn + 1.2)); px = lerp(px, 910, near); py = lerp(py, 600, near); z = lerp(z, 1.15, near);   // round 3: closer, the left third holds your trade
    const you2 = sineIO(span(t, tStanding - .6, tAlong + .3)); px = lerp(px, 1020, you2); py = lerp(py, 690, you2); z = lerp(z, 1.35, you2);
    return look(px + 5 * Math.sin(t * .23) * u, py + 3 * Math.sin(t * .31) * u - jolt(t), z * (1 + .004 * Math.sin(t * .4))); };
  // the result cards (screen space, left of the stack)
  const CARDS = [{ kind: 'roof', x: 130, y: 200, i: 0, at: () => tRoof }, { kind: 'books', x: 130, y: 430, i: 1, at: () => tBooks }];   // round 4: 70 px lower (title off the top edge)
  function sceneY(ctx, t) {
    K.night(ctx, t, { glow: [960, 480, 1100, .3], stars: 40, seed: 121 });
    const c = camY(t), ang = orbitA(t), oc = Math.cos(ang), cardsOff = S(t, tStanding - .5, .5); ctx.save(); K.applyCam(ctx, c);
    ctx.fillStyle = lin(ctx, 0, D2.gy, 0, D2.gy + 500, [[0, mixHex('#1d2a66', AMBER.shade, .3)], [1, '#070b26']]); ctx.fillRect(-1600, D2.gy, 5200, 900); ctx.fillStyle = rgba(AMBER.lit, .45); ctx.fillRect(-1600, D2.gy, 5200, 3);
    // $1 software (cyan): it swings behind the stack in the orbit
    const x1 = D2.x6 + (D2.x1 - D2.x6) * oc, a1 = 1 - span(ang, .9, 1.4);
    Z.box3(ctx, x1, D2.gy - D2.bh, D2.bw, D2.bh, ang, CYAN.body, { a: a1 }); halo(ctx, x1, D2.gy - D2.bh / 2, 260, .35 * a1, CYAN.deep, CYAN.body);
    // $6 services: six gold blocks land one by one (heavy: fall, squash, dust)
    for (let i = 0; i < 6; i++) { const k = span(t, landAt(i) - .32, landAt(i)); if (k <= 0) continue; const sq = 1 - .14 * Math.sin(Math.PI * span(t, landAt(i), landAt(i) + .18)), y = BY2(i) - (1 - expoIn(k)) * 900;
      ctx.save(); ctx.translate(D2.x6, y + D2.bh); ctx.scale(1 + (1 - sq) * .6, sq); ctx.translate(-D2.x6, -(y + D2.bh)); Z.box3(ctx, D2.x6, y, D2.bw, D2.bh, ang, GOLD.lit, { a: clamp(k * 4) }); ctx.restore();
      const land = span(t, landAt(i), landAt(i) + .7); if (land > 0 && land < 1) dust(ctx, 70 + i, 14, D2.x6, y + D2.bh, D2.bw * .8, 26, t, .8 * (1 - land), GOLD.lit); }
    const hl = (i, u) => { if (u <= 0) return; ctx.save(); ctx.strokeStyle = rgba(GOLD.core, .9 * u); ctx.lineWidth = 6; const w0 = D2.bw * (oc + .55 * Math.sin(ang)); ctx.beginPath(); ctx.roundRect(D2.x6 - w0 / 2 - 8, BY2(i) - 8, w0 + 16, D2.bh + 16, 12); ctx.stroke(); ctx.restore(); };
    hl(0, S(t, tRoof - .3, .4) * (1 - cardsOff)); hl(1, S(t, tBooks - .3, .4) * (1 - cardsOff));
    // the four hoodies crowd on top of the one-dollar block
    const hk = span(t, tFight - .5, tOneD + .3) * (1 - S(t, tTurn - .2, .6)); for (let i = 0; i < 4; i++) { const k = sineIO(span(hk, i * .12, i * .12 + .5)); if (k <= 0) continue; const x = D2.x1 - D2.bw / 2 + 50 + i * 66 + 6 * Math.sin(t * 7 + i * 2), y = D2.gy - D2.bh; K.folk(ctx, lerp(x - 300, x, k), y, 140, { t, kind: 'hoodie', a: k, view: i % 2 ? 'side' : undefined, dir: i % 2 ? 1 : -1, armR: [1.2 + .6 * Math.sin(t * 6 + i), 1.6] }); }
    // round 3: your trade as a workbench (≥ 200 px on screen) beside you, rising out of the floor on "trade": a toolbox, a hammer, a saw, a lamp
    const wb = S(t, tTrade - .35, .7) * (1 - .0 * t); if (wb > 0) { const wx = 600, gy = D2.gy, k = expoOut(wb); ctx.save(); ctx.globalAlpha *= clamp(wb * 2); ctx.translate(wx, gy); ctx.scale(1.4, 1.4 * k); ctx.translate(-wx, -gy);
      halo(ctx, wx, gy - 170, 220, .45, AMBER.base, AMBER.core);
      ctx.fillStyle = '#5a3a1c'; ctx.fillRect(wx - 130, gy - 110, 260, 20); ctx.fillStyle = '#3a2410'; ctx.fillRect(wx - 118, gy - 90, 16, 90); ctx.fillRect(wx + 102, gy - 90, 16, 90); ctx.fillRect(wx - 118, gy - 40, 236, 10);
      ctx.fillStyle = lin(ctx, 0, gy - 170, 0, gy - 110, [[0, AMBER.lit], [1, AMBER.shade]]); ctx.beginPath(); ctx.roundRect(wx - 110, gy - 168, 120, 58, 8); ctx.fill(); ctx.strokeStyle = AMBER.shade; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(wx - 80, gy - 168); ctx.lineTo(wx - 80, gy - 186); ctx.lineTo(wx - 20, gy - 186); ctx.lineTo(wx - 20, gy - 168); ctx.stroke();
      ctx.save(); ctx.translate(wx + 60, gy - 112); ctx.rotate(-.5); ctx.fillStyle = '#8a6a44'; ctx.fillRect(-5, -80, 10, 80); ctx.fillStyle = STEEL.lit; ctx.fillRect(-22, -92, 44, 18); ctx.restore();
      ctx.save(); ctx.translate(wx + 112, gy - 110); ctx.rotate(.25); ctx.fillStyle = STEEL.lit; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -96); ctx.lineTo(26, -10); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#8a6a44'; ctx.fillRect(-8, -110, 16, 22); ctx.restore();
      ctx.strokeStyle = '#2a3576'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(wx - 125, gy - 110); ctx.lineTo(wx - 150, gy - 230); ctx.lineTo(wx - 100, gy - 260); ctx.stroke(); halo(ctx, wx - 96, gy - 250, 70, .8, AMBER.base, AMBER.core);
      ctx.restore(); }
    // on "standing in": you walk to the lowest block and stand in it; the block lights up gold
    const stI = sineIO(span(t, tStanding - .5, tStanding + .45)), b0 = S(t, tStanding + .2, .6);
    if (b0 > 0) { const w0 = D2.bw * (oc + .55 * Math.sin(ang)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.core, .45 * b0); ctx.beginPath(); ctx.roundRect(D2.x6 - w0 / 2, BY2(0), w0, D2.bh, 10); ctx.fill(); halo(ctx, D2.x6, BY2(0) + D2.bh / 2, 300, .6 * b0, GOLD.base, GOLD.core); ctx.restore(); }
    // you: at the foot of the six; your shadow falls on the lowest block (the light is the $1 behind you)
    const yk = S(t, tPeople33 - .3, .7), yx = lerp(D2.x6 - D2.bw / 2 - 90, D2.x6 - 10, stI); if (yk > 0) { const g = Math.max(S(t, tStanding - .3, .8), .7 * S(t, tYourself - .2, .7)); if (g > 0) halo(ctx, yx, D2.gy - 60, 180, .55 * g, GOLD.base, GOLD.lit);
      ctx.save(); ctx.globalAlpha *= .45 * yk * (1 - span(ang, 0, .6)); ctx.fillStyle = '#3a2508'; ctx.beginPath(); ctx.moveTo(D2.x6 - D2.bw / 2, D2.gy); ctx.lineTo(D2.x6 - D2.bw / 2 + 70, D2.gy - 128); ctx.lineTo(D2.x6 - D2.bw / 2 + 96, D2.gy - 120); ctx.lineTo(D2.x6 - D2.bw / 2 + 40, D2.gy); ctx.closePath(); ctx.fill(); ctx.restore();
      K.you(ctx, yx, D2.gy, 130, stI > 0 && stI < 1 ? { t, a: yk, pose: 'walk', walk: t * 5, view: 'side', dir: 1 } : { t, a: yk, look: .5 + .3 * g }); }
    ctx.restore();
    // type
    const P2 = (x, y) => K.camPt(c, x, y), onBlock = 1 - S(t, tSix - .1, .4);
    { const [x, y, z] = P2(...BIGC); if (onBlock > 0) { K.T(ctx, 'SOFTWARE', x, y - 34 * z, { size: 24 * z, weight: 700, col: rgba('#06303c', onBlock), align: 'center', spacing: .2 }); K.big(ctx, [['$1', 0]], x, y + 40 * z, 80 * z, onBlock, { align: 'center', col: '#06303c', glow: false }); } }
    lab(ctx, 'WHERE THE MONEY IS', 960, 140, S(t, tMoney - .25) * (1 - S(t, tSix - .4, .4)), { size: 48, align: 'center', col: P.cream });
    const after = S(t, tServices - .3, .5) * (1 - S(t, tTurn - .3, .4));
    { const [x, y] = P2(D2.x1, D2.gy - D2.bh - 30); lab(ctx, 'SOFTWARE', x, y - 96, after, { size: 44, align: 'center', col: CYAN.body }); K.big(ctx, [['$1', .3]], x, y, 96, after, { align: 'center', col: CYAN.body }); }
    { const [x, y] = P2(D2.x6 + D2.bw / 2 + 40, BY2(4)); lab(ctx, 'SERVICES', x, y - 40, S(t, tServices - .2) * (1 - S(t, tTurn - .3, .4)), { size: 46, col: GOLD.lit }); K.big(ctx, [['$6', .9]], x, y + 150, 170, S(t, tSix + .7, .6) * (1 - S(t, tTurn - .3, .4)), { col: GOLD.lit }); }
    const jk = S(t, tJob - .4) * (1 - S(t, tYoung - .4, .4)); scrim(ctx, 420, 330, 760, 220, jk);
    lab(ctx, 'ON PEOPLE WHO', 140, 310, jk, { size: 52, col: P.cream }); lab(ctx, 'GET A JOB DONE', 140, 376, S(t, tJob - .2) * (1 - S(t, tYoung - .4, .4)), { size: 52, col: GOLD.lit });
    // round 3: THE STORY as one big card (≥ 640 px wide, three lines ≥ 40 px): A FEW YOUNG PROGRAMMERS · TOOK ALL OF IT (struck on "fighting")
    // · → fighting over $1 (written on "one dollar"); an arrow from the card points down at the small cyan block the hoodies crowd onto
    const sk = sineIO(span(t, r('3.34') - .6, tYoung)) * (1 - sineIO(span(t, tTurn - .4, tTurn + .4)));
    if (sk > 0) { const cx0 = 110 - 860 * (1 - sk), cy0 = 160, cw = 800, chh = 340; ctx.save(); ctx.translate(cx0 + cw / 2, cy0 + chh / 2); ctx.rotate(-.015 + .004 * Math.sin(t * .4)); ctx.translate(-cx0 - cw / 2, -cy0 - chh / 2);
      ctx.fillStyle = rgba('#03051a', .45); ctx.beginPath(); ctx.roundRect(cx0 + 12, cy0 + 16, cw, chh, 18); ctx.fill(); ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(cx0, cy0, cw, chh, 18); ctx.fill();
      K.T(ctx, 'THE STORY', cx0 + 44, cy0 + 62, { size: 30, weight: 700, col: PAPER.ink2, spacing: .24 });
      K.T(ctx, 'A FEW YOUNG PROGRAMMERS', cx0 + 44, cy0 + 136, { size: 40, weight: 700, col: PAPER.ink, spacing: .04 });
      K.T(ctx, 'TOOK ALL OF IT', cx0 + 44, cy0 + 206, { size: 46, weight: 700, col: PAPER.ink, spacing: .06 }); K.strike(ctx, cx0 + 44, cy0 + 190, K.capsW('TOOK ALL OF IT', 46, .06), S(t, tFight - .2, .5), { lw: 8, col: '#b8432c' });
      const rw = span(t, tOneD - .3, tOneD + .5); if (rw > 0) { ctx.save(); ctx.beginPath(); ctx.rect(cx0 + 30, cy0 + 230, (cw - 40) * rw, 90); ctx.clip(); K.T(ctx, '→ fighting over $1', cx0 + 44, cy0 + 292, { size: 56, serif: true, col: '#8a5a12' }); ctx.restore(); }
      ctx.restore();
      const ak = S(t, tOneD - .1, .5) * sk; if (ak > 0) { const [tx, ty] = P2(D2.x1, D2.gy - D2.bh - 150), sx = cx0 + 420, sy = cy0 + chh + 10, ex = lerp(sx, tx, expoOut(ak)), ey = lerp(sy, ty, expoOut(ak)); ctx.save(); ctx.strokeStyle = rgba(CYAN.body, .95); ctx.fillStyle = CYAN.body; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + 40, (sy + ey) / 2, ex, ey); ctx.stroke(); const an = Math.atan2(ey - (sy + ey) / 2, ex - sx - 40); ctx.translate(ex, ey); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-14, -12); ctx.lineTo(-14, 12); ctx.closePath(); ctx.fill(); ctx.restore(); } }
    { const [x, y] = P2(600, D2.gy - 420); lab(ctx, 'YOUR TRADE', x, Math.min(y, 800), S(t, tTrade - .15) * (1 - S(t, tRoof - .4, .4)), { size: 46, align: 'center', col: AMBER.lit }); }
    lab(ctx, 'YOU SELL THE RESULT', 560, 160, S(t, tResult - .3) * (1 - cardsOff), { size: 48, align: 'center', col: GOLD.lit });
    // the cards unfold out of the two lowest blocks
    for (const cd of CARDS) { const k = expoOut(S(t, cd.at() - .25, .6)) * (1 - cardsOff); if (k <= 0) continue; const [bx, by, bz] = P2(D2.x6, BY2(cd.i)), w0 = D2.bw * bz * (oc + .55 * Math.sin(ang)), x = lerp(bx - w0 / 2, cd.x, k), y = lerp(by, cd.y, k), w1 = lerp(w0, 330, k), h1 = lerp(D2.bh * bz, 210, k);
      if (k < .5) { ctx.save(); ctx.globalAlpha *= 1 - cardsOff; ctx.fillStyle = mixHex(GOLD.lit, PAPER.lit, k * 2); ctx.beginPath(); ctx.roundRect(x, y, w1, h1, 14); ctx.fill(); ctx.restore(); }
      else Z.resultCard(ctx, cd.kind, x, y, w1, h1, 1, t, { a: (1 - cardsOff), tick: S(t, tAddUp - .05, .5) });
      const lk = S(t, cd.at() + .1, .5) * (1 - cardsOff); word(ctx, cd.kind === 'roof' ? 'the roof that' : 'the books that', 500, cd.y + 90, 64, lk, { col: P.cream, align: 'left' }); word(ctx, cd.kind === 'roof' ? 'doesn\'t leak' : 'add up', 500, cd.y + 162, 64, lk, { col: GOLD.lit, align: 'left' }); }
    lab(ctx, 'ALL ALONG', 960, 180, S(t, tAlong - .2), { size: 56, align: 'center', col: GOLD.lit });
  }
  add('P3.37', '3.31', sceneY, null, { pre: .55 }); add('P3.38', '3.34', sceneY); add('P3.39', '3.36', sceneY);
  add('P3.40', '3.40', sceneY, Z.pan(0, H, { lead: .55, dur: 1.25 }));

  // ================================================================ Z · P3.41 somebody else's company: the result passes on
  const aZ = r('3.41') - .55, tCompany = w('3.41', 'company'), tPaid = w('3.41', 'paid'), tSameT = w('3.41', 'same'), tResult2 = w('3.42', 'result'), tRely = w('3.42', 'rely');
  const camZ = (t) => path(t, [[aZ, { px: 960, py: 560, z: 1.0 }], [e('3.42') + .5, { px: 1120, py: 600, z: 1.12 }]], { cx: 0 });
  const BOSS = [1640, 930, 380];
  function sceneZ(ctx, t) {
    const c = camZ(t); ctx.save(); K.applyCam(ctx, c); const geo = K.openOffice(ctx, t, { you: 1, lit: [], tue: 0 }) || {};
    K.folk(ctx, BOSS[0], BOSS[1], BOSS[2], { t, kind: 'suit', view: 'side', dir: -1, armR: S(t, tRely - .3, .5) > 0 ? [1.1, 1.5] : undefined });
    const you0 = geo.you || [790, 870], pk = sineIO(span(t, tPaid - .2, tSameT + .6)), x = lerp(you0[0] + 40, BOSS[0] - 90, pk), y = lerp(you0[1] - 220, 620, pk) - 120 * Math.sin(Math.PI * pk);
    const ck = S(t, tCompany - .2, .5); if (ck > 0) { ctx.save(); ctx.globalAlpha *= ck; halo(ctx, x, y, 110, .6, GOLD.base, GOLD.core); ctx.fillStyle = lin(ctx, 0, y - 50, 0, y + 50, [[0, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(x - 70, y - 50, 140, 100, 14); ctx.fill(); K.Q.tick(ctx, x, y - 6, 44, S(t, tRely - .2, .4) || 1); ctx.restore(); }
    ctx.restore();
    const [rx, ry] = K.camPt(c, x, y + 100); lab(ctx, 'RESULT', rx, ry, S(t, tResult2 - .3) * ck, { size: 44, align: 'center', col: GOLD.lit });
    lab(ctx, 'SOMEBODY ELSE\'S COMPANY', 140, 220, S(t, tCompany - .1), { size: 44 });
    lab(ctx, 'PAID FOR THE SAME THING', 140, 280, S(t, tPaid - .1), { size: 42, col: GOLD.lit });
    lab(ctx, 'SOMEBODY CAN RELY ON IT', 960, 800, S(t, tRely - .2), { size: 44, align: 'center' });
  }
  // round 3 (no panel): the washing water rises over the office; under its surface the six blocks stand in it (P3.42)
  add('P3.41', '3.41', sceneZ, Z.flood({ lead: .55, dur: 1.2 }), { pre: .55 });

  // ================================================================ ZZ · P3.42 the six blocks hold while the water washes everything else away (MID-ROLL 4)
  const aZZ = r('3.43') - .5, tHoldW = w('3.43', 'hold'), tLittle = w('3.43', 'little');
  // the tower stands with its top edge at y ≈ 300 on screen (the MR4 rhyme: the roof ridge of P4.01)
  const camZZ = (t) => { const c = look(1000, 580, 1.0, 0, 0); const k = span(t, aZZ, MR4); return { ...c, z: 1 + .025 * k, x: c.x + 6 * Math.sin(t * .23), y: c.y - 1500 * (1 - 1) + 3 * Math.sin(t * .31) }; };
  function sceneZZ(ctx, t) {
    K.night(ctx, t, { glow: [1000, 360, 1000, .34], stars: 40, seed: 131 });
    const c = camZZ(t), wl = lerp(1000, 760, sineIO(span(t, aZZ, tHoldW + .6))); ctx.save(); K.applyCam(ctx, c);
    for (let i = 0; i < 6; i++) Z.block(ctx, X6L, blockY(i), D.bw, D.bh, GOLD.lit);
    halo(ctx, D.x6, blockY(5), 260, .4, GOLD.base, GOLD.lit);
    // cyan shapes around them (app tiles, small discs, plug-ins) are washed away by the water
    const rr = prng(5); for (let i = 0; i < 16; i++) { const x0 = 200 + rr() * 1600, y0 = 380 + rr() * 520, kind = i % 3, start = aZZ + rr() * 1.6, wsh = span(t, start, start + 2.4); if (Math.abs(x0 - D.x6) < 200) continue;
      const x = x0 + 600 * expoIn(wsh) + 20 * Math.sin(t + i), y = Math.max(y0, wl - 20) + 80 * wsh + 6 * Math.sin(t * 2 + i); ctx.save(); ctx.globalAlpha *= 1 - span(wsh, .55, 1); ctx.translate(x, y); ctx.rotate(wsh * 1.5 * (rr() - .5));
      if (kind === 0) K.disc(ctx, 0, 0, 22, t, { think: .3 }); else { ctx.fillStyle = CYAN.body; ctx.beginPath(); ctx.roundRect(-26, -26, 52, 52, 10); ctx.fill(); if (kind === 2) { ctx.fillRect(-42, -10, 18, 8); ctx.fillRect(-42, 4, 18, 8); } } ctx.restore(); }
    // the water (sea-chart colours, side view): waves wash across the frame and around the blocks
    ctx.fillStyle = lin(ctx, 0, wl, 0, H + 200, [[0, rgba(K.WATER.lit, .85)], [.3, K.WATER.base], [1, K.WATER.deep]]); ctx.beginPath(); ctx.moveTo(-400, H + 300);
    for (let x = -400; x <= 2400; x += 20) ctx.lineTo(x, wl + 14 * Math.sin(x * .012 - t * 3) + 8 * Math.sin(x * .031 + t * 2)); ctx.lineTo(2400, H + 300); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(K.WATER.core, .5); ctx.lineWidth = 3; ctx.beginPath(); for (let x = -400; x <= 2400; x += 20) { const y = wl + 14 * Math.sin(x * .012 - t * 3) + 8 * Math.sin(x * .031 + t * 2); x === -400 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
    ctx.restore();
    scrim(ctx, 520, 470, 800, 260, S(t, tHoldW - .4, .5));
    lab(ctx, 'WHY DOES THAT', 140, 450, S(t, tHoldW - .3), { size: 52, col: P.cream });
    lab(ctx, 'PART HOLD?', 140, 520, S(t, tHoldW), { size: 52, col: GOLD.lit });
  }
  add('P3.42', '3.43', sceneZZ, K.out.cut(), { pre: .5 });
  return shots;
}
