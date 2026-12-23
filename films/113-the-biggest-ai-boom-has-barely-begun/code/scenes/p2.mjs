// Film 113 · package P2 (station 2a "Fast business: the opening", rows 2.01–2.79, into the clip slot C1). Anchored on words of the real VO.
// Scenes (one draw function each; boundaries inside a scene are invisible cuts, boundaries between scenes use a carrier from the shot before):
//   A  P2.01        the model row on a time axis + a strip of sea (openings)               ← MID-ROLL 1 hard cut (the axis line at y 540)
//   B  P2.02        the street: the stairwell cutaway up to the office door                 ← slit: the axis splits along the pharmacy cornice
//   C  P2.03–P2.08  THE OFFICE: lamp, nameplate, client folders, the shoebox, the week       ← portal through the door window
//   D  P2.09–P2.10  the app pane over the model, the disc rises into THE LABS               ← portal into the laptop screen
//   E  P2.11–P2.13  the office: hand the week over, the test box, the test loop             ← pull: the labs shrink into the laptop screen
//   F  P2.14–P2.16  ON SOFTWARE JOBS bar, ten tries, astonishing / useless, the bakery book   ← portal into the result bar
//   G  P2.17–P2.20  the office late → dawn, the new model gets through, the ledger checks    ← pull: the book closes on the desk
//   H  P2.21        the quiet street at dawn, the week strip: MON ✗ · TUE ✓                  ← pull: the ledger shrinks into the office window
//   I  P2.22–P2.23  the office: the chill, four days cyan, flip to FREE                       ← portal into the office window (the strip carries over)
//   J  P2.24–P2.25  the town from above: your window, the opening, the definition card        ← portal into the office window
//   K  P2.26        the street at night: dim TUE over the pharmacy, the law tower's gold TUE  ← pull: the town shrinks into the office window
//   L  P2.27–P2.29  EARLY 2026 · the value tower falls · the plug-ins · Tuesdays keep coming  ← MID-ROLL 2 hard cut (gold TUE tile → date tile)
//   M  P2.30        release ticks: once a month → every 11 days                               ← pan up: the lit TUE tiles become ticks
//   N  P2.31–P2.32  your trade: the job box ×2, years vs one season → the shelf of shoeboxes  ← pan right: the last tick grows into the job box
//   O  P2.33        the dark aisle, nobody looking                                            ← portal into the dark between the shelves
//   P  P2.34–P2.35  THE STORY: ONE MOMENT struck · the newest model meets a real shoebox      ← slide: the story card comes in
//   Q  P2.36–P2.37  your phone: ChatGPT, a job in plain words · SAM ALTMAN · +1 customer      ← iris out of the spark
//   → C1 portal into the phone screen (scenes/clips113.mjs owns the clip shot)
import * as K from '../lib/f113_kit.mjs';
import * as Z from '../lib/f113_p2.mjs';
import fs from 'node:fs';
import { loadImage } from '@napi-rs/canvas';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, rise, prng, halo, dust, GOLD, CYAN, STEEL, AMBER, INK, PAPER, BOX, OFFICE, STREET } = K;
const { lab, word, scrim, dim } = Z;
const TAU = Math.PI * 2;

export default async function p2(T) {
  const r = (id) => T.row(id).start, e = (id) => T.row(id).end;
  const w = (id, ph, n = 0) => T.G(ph, n, r(id) - .01);
  const MR1 = T.MR(1), MR2 = T.MR(2), C1 = T.clip('C1');
  // R2: the first frame of the real Altman clip (the video that waits in the chat at 2.79 IS the clip: the portal grows it full frame)
  let C1F = null; try { const f = (process.env.F113CLIPS || '/tmp/claude-0/f113/clipframes/').replace(/\/?$/, '/') + 'C1/f00001.jpg'; if (C1 && fs.existsSync(f)) C1F = await loadImage(fs.readFileSync(f)); } catch {}
  const S = (t, a, d = .45) => span(t, a, a + d);   // a rise over d seconds from a
  const shots = [];
  const add = (name, id, draw, out, o = {}) => { const s = { id, name, draw, out: out || K.out.cut(), ...o }; shots.push(s); return s; };

  // ================================================================ A · P2.01 the model row + the sea strip (MR1: the line at y 540 stays)
  const tW = w('2.01', 'every few weeks'), tJ1 = w('2.02', 'jump'), tHS = w('2.02', 'head start'), tJ2 = w('2.03', 'jump'), tAway = w('2.03', 'away');
  const DX = (i) => lerp(210, 1710, i / 7), DR = (i) => lerp(15, 40, i / 7);
  const DT = (i) => (i < 6 ? lerp(MR1 + .35, tW + .35, i / 5) : i === 6 ? tJ1 - .12 : tJ2 - .12);
  const PO1 = { x: 1150, y: 870, r: 150 }, PO2 = { x: 1585, y: 800, r: 125 };
  function sceneA(ctx, t) {
    K.night(ctx, t, { glow: [960, 420, 1100, .32], stars: 30, seed: 21 });
    const c = Z.look(960, 540, 1 + .004 * (t - MR1)); ctx.save(); K.applyCam(ctx, c);
    // the sea strip rises from the bottom edge (openings live down here)
    const sk = sineIO(span(t, MR1 + .5, MR1 + 1.9)), top = lerp(1090, 650, sk);
    if (sk > 0) {
      const fill1 = span(t, tJ2 + .25, tAway + 1.1);
      K.seaChart(ctx, t, { crop: [-40, top, 2000, 600], pools: [{ ...PO1, open: S(t, tJ1 + .15, .9), fill: fill1, n: 18 }, { ...PO2, open: S(t, tJ2 + .15, .9) }] });
      ctx.fillStyle = rgba('#8fa2d8', .35 * sk); ctx.fillRect(-40, top, 2000, 2);
      // the boat that got there first: harbor mouth → pool 1, a gold flag (greys when the opening closes)
      const bk = sineIO(span(t, tJ1 + .3, tHS + .5)), grey = span(t, tAway - .3, tAway + .5);
      if (bk > 0) { const [mx, my] = K.SEA_CHART.mouth, x = lerp(mx, PO1.x - 20, bk), y = lerp(my, PO1.y + 6, bk) - 50 * Math.sin(Math.PI * bk), ang = Math.atan2(PO1.y - my, PO1.x - mx) * (1 - bk * .7);
        ctx.save(); ctx.globalAlpha *= smooth(span(bk, 0, .15)); K.chartBoat(ctx, x, y, 1.7, ang, { wake: 1 - bk * .6, col: mixHex(STEEL.lit, STEEL.shade, grey) });
        const fc = mixHex(GOLD.lit, STEEL.shade, grey); ctx.strokeStyle = fc; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 46); ctx.stroke(); ctx.fillStyle = fc; ctx.beginPath(); ctx.moveTo(x, y - 46); ctx.lineTo(x + 30, y - 38); ctx.lineTo(x, y - 30); ctx.closePath(); ctx.fill();
        if (grey < 1) halo(ctx, x + 10, y - 38, 40, .6 * (1 - grey), GOLD.base, GOLD.core); ctx.restore(); }
    }
    // the axis (present from frame 0: the MR1 rhyme), ticks, discs arriving L → R, each a little bigger and brighter
    ctx.strokeStyle = rgba(INK.sub, .6); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(60, 540); ctx.lineTo(1860, 540); ctx.stroke();
    for (let i = 0; i < 8; i++) { const x = DX(i), ta = DT(i), ar = span(t, ta - .05, ta + .55); ctx.fillStyle = rgba(INK.sub, .7 * smooth(span(t, ta - .4, ta))); ctx.fillRect(x - 1.5, 532, 3, 16);
      if (ar <= 0) continue; const rr = DR(i); K.disc(ctx, x, 540 - rr - 14, rr, t, { arrive: ar, bright: i / 7, think: i >= 6 ? .5 : 0 });
      if (i >= 6) { const sw = span(t, ta + .05, ta + 1.0); if (sw > 0 && sw < 1) { ctx.strokeStyle = rgba(CYAN.body, .7 * (1 - sw)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, 540 - rr - 14, rr * (1.2 + 3 * expoOut(sw)), 0, TAU); ctx.stroke(); } } }
    // the jump hands the opening down: a dashed cyan beam from the jumping disc into its pool
    for (const [i, pl, ta] of [[6, PO1, tJ1], [7, PO2, tJ2]]) { const bu = span(t, ta + .05, ta + .5), fade = 1 - span(t, ta + 1.4, ta + 2.2); if (bu <= 0 || fade <= 0) continue;
      const x0 = DX(i), y0 = 540, x1 = pl.x, y1 = pl.y - 40; ctx.save(); ctx.globalAlpha *= fade; ctx.strokeStyle = rgba(CYAN.body, .7); ctx.lineWidth = 3; ctx.setLineDash([10, 10]); ctx.lineDashOffset = -t * 40; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, sineIO(bu)), lerp(y0, y1, sineIO(bu))); ctx.stroke(); ctx.restore(); }
    ctx.restore();
    // type (screen space): A NEW MODEL · EVERY FEW WEEKS · HEAD START (gold, struck in steel when the next jump takes it away)
    lab(ctx, 'A NEW MODEL', 210, 300, S(t, MR1 + .6, .5), { size: 40, col: CYAN.body });
    lab(ctx, 'EVERY FEW WEEKS', 210, 356, S(t, tW - .05), { size: 40 });
    const hk = S(t, tHS - .05); if (hk > 0) { const [x, y] = K.camPt(c, PO1.x, PO1.y - 120); lab(ctx, 'HEAD START', x, y, hk, { size: 40, col: mixHex(GOLD.lit, STEEL.lit, span(t, tAway - .1, tAway + .4)), align: 'center' });
      K.strike(ctx, x - K.capsW('HEAD START', 40) / 2 - 6, y - 14, K.capsW('HEAD START', 40) + 12, S(t, tAway - .05, .5), { lw: 7 }); }
  }
  add('P2.01', '2.01', sceneA, Z.slit(540, { lead: .55, dur: 1.1 }), { pre: (R) => R['2.01'] - MR1 });

  // ================================================================ B · P2.02 the street: up the stairwell to the office door
  const tWalk = w('2.04', 'walk'), tStairs = w('2.04', 'stairs'), tOff = w('2.04', 'office'), tPharm = w('2.04', 'pharmacy');
  const aB = r('2.04') - .25;
  const camB = (t) => Z.path(t, [[aB - .6, { px: 1420, py: 575, z: 1.9 }], [tWalk, { px: 1400, py: 560, z: 1.95 }], [tPharm + .2, { px: 1318, py: 452, z: 3.0 }], [r('2.05') + .4, { px: 1312, py: 430, z: 3.4 }]]);
  function sceneB(ctx, t) {
    const c = camB(t); K.street(ctx, t, { cam: c, win: { office: { light: .85 }, pharmacy: { light: .55 }, bakery: { light: .8 } } });
    ctx.save(); K.applyCam(ctx, c); Z.cornice(ctx, 1);
    Z.stairwell(ctx, t, span(t, tWalk - .1, tPharm + .35), { a: smooth(span(t, aB - .6, aB + .1)) });
    ctx.restore();
    lab(ctx, 'THE PHARMACY', ...K.camPt(c, 1420, 760).slice(0, 2), S(t, tPharm - .1) * (1 - S(t, tPharm + .9, .4)), { size: 36, align: 'center' });
  }
  const doorWin = (t) => { const c = camB(t), [x, y, ww, hh] = Z.STAIR.doorWin; return Z.win169(c, x + ww / 2, y + hh / 2, 30); };
  add('P2.02', '2.04', sceneB, K.out.portal(doorWin, { lead: .55, dur: 1.15, ease: sineIO, fadeFrom: .05, fadeTo: .45 }), { pre: .25 });

  // ================================================================ C/E/G/I · THE OFFICE (one room, many moments)
  // --- word times
  const tSit = w('2.05', 'Sit'), tToday0 = w('2.06', 'Today'), tYours = w('2.06', 'yours');
  const tBooks = w('2.07', 'books'), tSmallB = w('2.07', 'small'), tStreet = w('2.07', 'street');
  const tWinter = w('2.08', 'winter'), tJobW = w('2.08', 'job'), tClient = w('2.09', 'One'), tYear = w('2.09', 'year');
  const tBox = w('2.10', 'shoebox'), tRec = w('2.10', 'receipts'), tStat = w('2.10', 'statements'), tInv = w('2.10', 'invoice'), tSorted = w('2.10', 'sorted'), tMatched = w('2.10', 'matched');
  const tMessy = w('2.11', 'messy'), tEat = w('2.11', 'eat'), tMost = w('2.11', 'most');
  const tCould = r('2.12'), tAI1 = w('2.12', 'artificial'), tThatJob = w('2.12', 'that job'), tDep = w('2.13', 'depends'), tModelQ = w('2.13', 'model');
  const tLove = w('2.20', 'love'), tHand = w('2.20', 'hand'), tOver = w('2.20', 'over'), tKeep = w('2.21', 'keep'), tTest = w('2.21', 'test');
  const tOld = w('2.22', 'old'), tFiled = w('2.22', 'filed'), tLong = w('2.22', 'long'), tNames = w('2.23', 'names'), tTaken = w('2.23', 'taken');
  const tWhen = r('2.24'), tNewM = w('2.24', 'new model'), tShoe2 = w('2.24', 'shoebox');
  const tYourself = w('2.31', 'yourself'), tReal = w('2.32', 'real'), tTodayM = w('2.32', 'today');
  const tMorning = w('2.33', 'morning'), tHasnt = w('2.33', 'hasnt');
  const tNew2 = w('2.34', 'new'), tGive2 = w('2.35', 'give'), tGets = w('2.36', 'gets'), tThrough2 = w('2.36', 'through');
  const tCheck = w('2.37', 'check'), tYearsL = w('2.37', 'years'), tEveryN = w('2.38', 'Every'), tRightN = w('2.38', 'right'), tTry = w('2.39', 'try'), tAgainL = w('2.40', 'again');
  const tChillW = w('2.43', 'chill'), tFeel = w('2.43', 'feeling'), tMachine = w('2.44', 'machine'), tMostW = w('2.44', 'most'), tLook = w('2.45', 'Look'), tAgain2 = w('2.45', 'again'), tFree = w('2.46', 'free');
  const tFewW = w('2.47', 'few weeks'), tOnly = w('2.47', 'only'), tKnows = w('2.47', 'knows');
  // --- the camera of the room (design point at the centre, zoom); keys in film time across all office moments
  const OK = [[r('2.05') - .7, { px: 960, py: 540, z: 1.0 }], [e('2.06'), { px: 975, py: 560, z: 1.05 }], [r('2.07') + .4, { px: 960, py: 520, z: 1.0 }], [tWinter - .2, { px: 990, py: 500, z: 1.0 }], [tWinter + .9, { px: 1180, py: 430, z: 1.12 }], [tClient - .4, { px: 900, py: 450, z: 1.1 }],
    [tClient + .7, { px: 820, py: 470, z: 1.1 }], [tBox - .2, { px: 800, py: 490, z: 1.08 }], [tBox + .9, { px: 760, py: 540, z: 1.0 }], [tMessy - .3, { px: 760, py: 540, z: 1.0 }], [tMessy + .7, { px: 960, py: 470, z: .98 }],
    [tCould, { px: 960, py: 480, z: .98 }], [tCould + 1.1, { px: 1000, py: 590, z: 1.1 }], [r('2.14') + .6, { px: 1080, py: 620, z: 1.22 }],
    [r('2.20') - .7, { px: 960, py: 540, z: 1.0 }], [tKeep, { px: 900, py: 520, z: 1.0 }], [tTest + .2, { px: 640, py: 470, z: 1.1 }], [r('2.22') + .1, { px: 650, py: 520, z: 1.1 }], [tFiled + .3, { px: 700, py: 690, z: 1.7 }],
    [tTaken + .4, { px: 715, py: 685, z: 1.76 }], [tWhen + .5, { px: 1000, py: 660, z: 1.75 }], [r('2.25') + .2, { px: 1015, py: 650, z: 1.85 }],
    [r('2.31') - .5, { px: 960, py: 560, z: 1.04 }], [tTodayM + .4, { px: 960, py: 540, z: 1.0 }], [tMorning, { px: 1000, py: 520, z: 1.02 }], [tHasnt + .6, { px: 1120, py: 480, z: 1.1 }],
    [r('2.34') - .2, { px: 1110, py: 490, z: 1.1 }], [r('2.34') + .7, { px: 1010, py: 660, z: 1.75 }], [r('2.37'), { px: 1010, py: 655, z: 1.8 }], [r('2.41'), { px: 1010, py: 650, z: 1.9 }],
    [r('2.43') - .7, { px: 960, py: 560, z: 1.06 }], [tLook, { px: 960, py: 540, z: 1.02 }], [r('2.47') + .3, { px: 1150, py: 450, z: 1.18 }]];
  const camO = (t) => Z.path(t, OK);
  // --- the moments (all 0..1 functions of t)
  const lampOf = (t) => { if (t < tSit - .05) return .1; const f = t < tSit + .03 ? .7 : t < tSit + .09 ? .15 : .35 + .65 * span(t, tSit + .09, tSit + .4); return f * (1 - .7 * span(t, tMorning - .2, tMorning + 1.6)); };
  const dawnOf = (t) => span(t, tMorning - .3, tMorning + 1.9);
  const snowOf = (t) => S(t, tWinter - .3, 1.2) * (1 - span(t, tMorning, tMorning + 1.5));
  const sitOf = (t) => sineIO(span(t, tSit + .05, tSit + .75)) * (1 - sineIO(span(t, tKeep - .1, tKeep + .5))) + sineIO(span(t, tFiled, tFiled + .7)) * (t > tOld ? 1 : 0);
  const youX = (t) => { const go = sineIO(span(t, tKeep, tTest + .1)), back2 = sineIO(span(t, tOld - .2, tFiled + .3)); return lerp(lerp(920, 470, go), 920, back2); };
  const chillOf = (t) => S(t, tFeel - .25, .9) * (1 - S(t, tLook - .1, .9));
  // the box on the desk (after P2.08) and the test box (from the top shelf, P2.11 → the desk)
  const BOXD = [690, 780, .6];
  const testBox = (t) => { const k1 = span(t, tTest + .05, tTest + .65), k2 = sineIO(span(t, r('2.22') - .2, tOld + .5)), hx = youX(t) + 40;
    let x = 430, y = 224, s = .42; if (k1 > 0) { const d = expoIn(span(k1, 0, .7)); x = lerp(430, hx, sineIO(k1)); y = lerp(224, 560, d) - 40 * Math.sin(Math.PI * k1); s = lerp(.42, .55, k1); }
    if (k2 > 0) { x = lerp(x, 700, k2); y = lerp(y, 782, k2) - 60 * Math.sin(Math.PI * k2); s = lerp(s, .9, k2); } return [x, y, s]; };
  // the laptop screen (design coords inside OFFICE.screen)
  function screenFn(c, x, y, w0, h0, t) {
    const cx = x + w0 / 2, cy = y + h0 / 2;
    // P2.08: the model the question depends on
    const m1 = S(t, tModelQ - .15, .6) * (1 - span(t, r('2.14') + .9, r('2.14') + 1.2)); if (m1 > 0 && t < r('2.20') - 1) K.disc(c, cx, cy, 38, t, { arrive: m1, think: .6 });
    // P2.11: the labs' newest disc lands in your laptop (the pull ends here); it waits
    if (t > r('2.20') - 1 && t < tWhen - .2) K.disc(c, cx, cy, 42, t, { bright: .8, think: .4 });
    // P2.13: the test loop (three releases): a disc arrives, the box slides in, a result comes back
    if (t >= tWhen - .2 && t < r('2.25') + 1) for (let k = 0; k < 3; k++) { const c0 = tNewM - .35 + k * 1.02, life = span(t, c0, c0 + .2) * (1 - span(t, c0 + 1.0, c0 + 1.12) * (k < 2 ? 1 : 0)); if (life <= 0) continue;
      c.save(); c.globalAlpha *= life; K.disc(c, x + 62, cy - 8, 24 + 6 * k, t, { arrive: span(t, c0, c0 + .35), bright: k / 2, think: .5 });
      const bi = sineIO(span(t, c0 + .3, c0 + .62)); if (bi > 0) K.shoebox(c, lerp(x - 60, x + 160, bi), cy + 34, .24, t, { year: '' });
      if (k === 2) { const pu = span(t, c0 + .62, c0 + .95); c.fillStyle = rgba(INK.sub, .25); c.beginPath(); c.roundRect(x + 16, y + h0 - 30, w0 - 32, 14, 7); c.fill(); c.fillStyle = CYAN.body; c.beginPath(); c.roundRect(x + 16, y + h0 - 30, (w0 - 32) * .5 * sineIO(pu), 14, 7); c.fill(); }
      c.restore(); }
    // P2.19: a new, brighter model; the old box slides in; the progress line runs to the end (gold): it gets through
    if (t >= r('2.34') - .5 && t < r('2.41')) { const ar = S(t, tNew2 - .1, .5); K.disc(c, x + 66, cy - 10, 34, t, { arrive: ar, bright: 1, think: .8 }); if (ar > 0 && ar < .6) halo(c, x + 66, cy - 10, 120, .8 * (1 - ar / .6), CYAN.body, CYAN.core);
      const bi = sineIO(span(t, tGive2 - .1, tGive2 + .45)); if (bi > 0) K.shoebox(c, lerp(x - 60, x + 170, bi), cy + 36, .26, t, {});
      const pu = span(t, tGets - .5, tThrough2 + .15); c.fillStyle = rgba(INK.sub, .25); c.beginPath(); c.roundRect(x + 16, y + h0 - 30, w0 - 32, 14, 7); c.fill(); if (pu > 0) { c.fillStyle = mixHex(CYAN.body, GOLD.lit, span(pu, .8, 1)); c.beginPath(); c.roundRect(x + 16, y + h0 - 30, (w0 - 32) * sineIO(pu), 14, 7); c.fill(); } }
    // P2.22: the cold light of the screen
    const ch = chillOf(t); if (ch > 0) { c.fillStyle = rgba(CYAN.core, .45 * ch); c.fillRect(x, y, w0, h0); }
  }
  // the week strip state (screen space) for the office moments P2.07–P2.11 and P2.22–P2.23
  function weekC(ctx, t) {
    const k0 = S(t, tMessy - .5, .6); if (k0 <= 0 || t > r('2.22') + .5) return;
    const sm = sineIO(span(t, tCould - .5, tCould + .6)), toC = sineIO(span(t, tLove - .3, tLove + .5)) * (1 - sineIO(span(t, tKeep - .3, tKeep + .5)));
    const hv = Math.sin(Math.PI * span(t, tHand - .2, tOver + .7)) * .55, out = sineIO(span(t, tKeep + .2, tTest)), leave = expoIn(span(t, tTest + .2, r('2.22') + .2));
    let x = lerp(560, 110, sm), y = lerp(150, 110, sm), ww = lerp(800, 400, sm);
    x = lerp(x, 560, toC); y = lerp(y, 150, toC); ww = lerp(ww, 800, toC);
    if (hv > 0) { const [lx, ly] = K.camPt(camO(t), 1135, 600); x = lerp(x, lx - 110, hv); y = lerp(y, ly - 60, hv); ww = lerp(ww, 220, hv); }
    x = lerp(x, 110, out); y = lerp(y, 110, out); ww = lerp(ww, 400, out); y -= 400 * leave;
    const days = [0, 1, 2, 3, 4].map((i) => ({ fill: i < 4 ? 'box' : null, u: S(t, tEat - .1 + i * .12, .45) }));
    Z.week(ctx, x, y, ww, t, { u: k0, days, a: 1 - leave });
  }
  // the spill: receipts, statements, invoices fly out of the box onto arcs, sort into three columns, gold lines match them (P2.06)
  const COLX = [420, 760, 1100], ROW0 = 330, ROWH = 64;
  const slipAt = (i, sp, so) => { const rr = prng(62 + i * 7), kind = i % 3, row = Math.floor(i / 3), k = expoOut(span(sp, i * .035, i * .035 + .55)), q = sineIO(span(so, row * .06, row * .06 + .7));
    const fx = 760 + (rr() - .5) * 100, fy = 690, sx = 760 + (rr() - .5) * 900, sy = 520 - rr() * 260, tx = COLX[kind], ty = ROW0 + row * ROWH;
    return { x: lerp(lerp(fx, sx, k), tx, q), y: lerp(lerp(fy, sy, k) - Math.sin(Math.PI * k) * 80 * (1 - q), ty, q), rot: (1 - q) * (rr() - .5) * 1.2, k, kind }; };
  function slip(ctx, x, y, w0, h0, kind, rot, redact = 0, a = 1) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = kind === 0 ? PAPER.lit : kind === 1 ? '#dfe6f6' : PAPER.body;
    if (kind === 0) { ctx.beginPath(); ctx.moveTo(-w0 / 2, -h0 / 2); for (let i = 0; i <= 8; i++) ctx.lineTo(-w0 / 2 + i * w0 / 8, -h0 / 2 + (i % 2 ? 4 : 0)); ctx.lineTo(w0 / 2, h0 / 2); ctx.lineTo(-w0 / 2, h0 / 2); ctx.closePath(); ctx.fill(); } else ctx.fillRect(-w0 / 2, -h0 / 2, w0, h0);
    ctx.fillStyle = rgba(PAPER.ink2, .7); ctx.fillRect(-w0 / 2 + 10, -h0 / 2 + 10, w0 * .45, 6); ctx.fillRect(-w0 / 2 + 10, -h0 / 2 + 24, w0 * .3, 5); ctx.fillRect(w0 / 2 - 36, h0 / 2 - 15, 26, 6);
    if (kind === 1) { ctx.fillStyle = rgba(CYAN.deep, .6); ctx.fillRect(-w0 / 2, -h0 / 2, 6, h0); }
    if (redact > 0) { ctx.fillStyle = rgba('#0a0f2a', redact); ctx.fillRect(-w0 / 2 + 8, -h0 / 2 + 6, w0 * .52 * sineIO(redact), 13); }
    ctx.restore();
  }
  function spill(ctx, t, c) {
    const sp = span(t, tRec - .15, tInv + .55), so = span(t, tSorted - .15, tSorted + .9), mt = span(t, tMatched - .1, tMatched + 1.2), fly = span(t, tMessy - .35, tEat + .25);
    if (sp <= 0) return; const [wx, wy] = [560, 150], tw = (800 - 80) / 5;
    for (let i = 0; i < 15; i++) { const q = slipAt(i, sp, so); if (q.k <= 0) continue; let { x, y, rot } = q, s = 1, a = 1;
      const fk = sineIO(span(fly, i * .025, i * .025 + .6)); if (fk > 0) { const d = Math.min(3, Math.floor(i / 4)), inv = K.camPt(c, 0, 0); // fly up into the week tile d (screen → design under c)
        const tx = (wx + d * (tw + 20) + tw / 2 - inv[0]) / c.z, ty = (wy + 70 - inv[1]) / c.z; x = lerp(x, tx, fk); y = lerp(y, ty, fk) - 80 * Math.sin(Math.PI * fk); s = lerp(1, .35, fk); a = 1 - span(fk, .8, 1); rot *= 1 - fk; }
      slip(ctx, x, y, 132 * s, 54 * s, q.kind, rot, 0, a); }
    const la = span(so, .55, 1) * (1 - span(fly, 0, .25)); ['RECEIPTS', 'STATEMENTS', 'INVOICES'].forEach((nm, i) => lab(ctx, nm, COLX[i], ROW0 - 62, span(la, i * .15, i * .15 + .6), { size: 34, align: 'center' }));
    if (mt > 0 && fly < .3) for (let i = 0; i < 5; i++) { const k = span(mt, i * .12, i * .12 + .4), y0 = ROW0 + i * ROWH; if (k <= 0) continue; ctx.save(); ctx.globalAlpha *= 1 - span(fly, 0, .3); ctx.strokeStyle = rgba(GOLD.lit, .95); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(COLX[0] + 68, y0); ctx.lineTo(lerp(COLX[0] + 68, COLX[1] - 68, k), y0); ctx.stroke(); if (k >= 1) K.Q.tick(ctx, COLX[1] + 84, y0, 28, span(mt, i * .12 + .4, i * .12 + .55)); ctx.restore(); }
  }
  // the ledger pages of P2.20 (screen space)
  function ledgers(ctx, t, c) {
    const out = span(t, r('2.37') - .6, tCheck + .1); if (out <= 0 || t > r('2.41') + .8) return;
    const sc = OFFICE.screen, [ax, ay] = K.camPt(c, sc[0], sc[1]), A = [ax, ay, sc[2] * c.z, sc[3] * c.z], B = [620, 160, 680, 560], k = sineIO(out), tr = sineIO(span(t, tTry - .2, tTry + .6));
    dim(ctx, .7 * k * (1 - span(t, r('2.41') - .2, r('2.41') + .6)));
    const R1 = [lerp(A[0], B[0], k), lerp(A[1], B[1], k), lerp(A[2], B[2], k), lerp(A[3], B[3], k)], P1 = [lerp(R1[0], 140, tr), lerp(R1[1], 230, tr), lerp(R1[2], 440, tr), lerp(R1[3], 363, tr)];
    K.ledgerPage(ctx, P1[0], P1[1], P1[2], P1[3], t, { rows: 10, head: 'LEDGER · 2019', pencil: span(t, tCheck, tYearsL + .4), ticks: span(t, tEveryN - .15, tRightN + .55), a: 1 - .35 * tr, seed: 3 });
    lab(ctx, 'EVERY NUMBER RIGHT', 960, 800, S(t, tRightN - .1) * (1 - S(t, tTry - .3, .4)), { size: 40, col: GOLD.lit, align: 'center' });
    const p2u = span(t, tTry - .05, tTry + .6); if (p2u > 0) { K.ledgerPage(ctx, 800, 160, 680, 560, t, { rows: 10, head: 'LEDGER · 2018', u: p2u, ticks: span(t, tAgainL - .45, tAgainL + .35), pencil: span(t, tTry + .4, tAgainL - .3), seed: 7 });
      lab(ctx, 'RIGHT AGAIN', 1140, 800, S(t, tAgainL - .05), { size: 40, col: GOLD.lit, align: 'center' }); }
  }
  function officeDraw(ctx, t, o = {}) {
    const c = camO(t), lamp = lampOf(t), dawn = dawnOf(t), sit = sitOf(t), dimSpill = .62 * span(t, tBox - .3, tBox + .6) * (1 - span(t, tCould - .5, tCould + .5));
    ctx.save(); K.applyCam(ctx, c);
    const scr = t < tAI1 - .02 ? .15 : t < tAI1 + .04 ? .6 : t < tAI1 + .1 ? .2 : .25 + .75 * span(t, tAI1 + .1, tAI1 + .5);
    K.office(ctx, t, { lamp, screen: scr, screenFn: (cc, x, y, w0, h0) => screenFn(cc, x, y, w0, h0, t), you: false, dawn: .45 * dawn, folders: 1, plate: 'BOOKKEEPING', plateU: S(t, tYours - .1, .5) });
    Z.windowStreet(ctx, t, { snow: snowOf(t), win: { office: { light: .9 }, bakery: { light: .8 }, van: { light: .5 } }, tint: .1 * dawn, tintCol: '#3b2f6e' });
    Z.winSnow(ctx, t, snowOf(t));
    // R2: the morning is only a warm gold streak along the bottom of the window (the room keeps the night palette)
    if (dawn > 0) { const [wx, wy, ww, wh] = OFFICE.win; ctx.save(); ctx.beginPath(); ctx.rect(wx + 8, wy + 8, ww - 16, wh - 16); ctx.clip(); ctx.fillStyle = K.lin(ctx, 0, wy + wh * .62, 0, wy + wh, [[0, rgba(GOLD.lit, 0)], [.7, rgba(GOLD.lit, .38 * dawn)], [1, rgba(GOLD.core, .6 * dawn)]]); ctx.fillRect(wx, wy + wh * .62, ww, wh * .38); ctx.restore();
      ctx.fillStyle = rgba(GOLD.lit, .5 * dawn); ctx.fillRect(wx - 30, wy + wh + 8, ww + 60, 3); }
    // R3 · 2.43: the frost only grows on "chill"; a cold wave runs out of the screen over you and the wall, the room cools for a moment
    Z.frost(ctx, t, S(t, tChillW - .1, .9) * (1 - S(t, tLook - .1, .9)));
    { const wv = span(t, tChillW - .1, tChillW + .5), sc = OFFICE.screen, cool = S(t, tChillW - .1, .5) * (1 - S(t, tLook - .3, .9));
      if (wv > 0 && wv < 1) { const R = 60 + 1500 * expoOut(wv); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, sc[0] + sc[2] / 2, sc[1] + sc[3] / 2, R, [[0, rgba(CYAN.body, 0)], [.78, rgba(CYAN.body, .12 * (1 - wv))], [.92, rgba(CYAN.core, .35 * (1 - wv))], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(-W, -H, 3 * W, 3 * H); ctx.restore(); }
      if (cool > 0) { ctx.fillStyle = rgba('#5fb8e0', .1 * cool); ctx.fillRect(-W, -H, 3 * W, 3 * H); } }
    // the client folders' trade marks and the amber lines from the street into them (P2.04)
    const FI = [[8, 'cake', 'bakery', [520, 630]], [9, 'van', 'van', [1045, 673]], [10, 'book', 'office', [1420, 450]]];
    FI.forEach(([fi, ic, , sp], k) => { const [fx, fy, fw, fh] = Z.folderRect(fi), lu = S(t, tBooks + .05 + .28 * k, .8), outK = fi === 8 ? span(t, tClient - .55, tClient + .1) : 0;
      if (outK > 0) { ctx.fillStyle = '#0c1340'; ctx.fillRect(fx - 2, fy - 2, fw + 4, fh + 4); }
      if (lu > 0) { ctx.save(); ctx.globalAlpha *= (1 - outK) * (1 - S(t, tCould, 1)); K.callLine(ctx, t, Z.wsPt(...sp), [fx + fw / 2, fy + 20], lu, { arc: 90 }); ctx.restore(); }
      const il = span(lu, .9, 1); if (il > 0 && outK < 1) { ctx.save(); ctx.globalAlpha *= 1 - outK; halo(ctx, fx + fw / 2, fy + fh * .55, 40, .5 * il, AMBER.base, AMBER.core); K.tradeIcon(ctx, ic, fx + fw / 2, fy + fh * .55, 11, mixHex('#c9cfe6', AMBER.lit, il)); ctx.restore(); } });
    // you: sitting at the desk (lowered behind it), standing to hand the week over, walking to the shelf, reaching up
    const yx = youX(t), walking = span(t, tKeep, tTest + .1) * (1 - span(t, tTest, tTest + .1)) + span(t, tOld - .2, tFiled + .3) * (1 - span(t, tFiled + .2, tFiled + .3));
    const reach = S(t, tTest - .3, .4) * (1 - S(t, tTest + .7, .4)), handK = S(t, tHand - .3, .4) * (1 - S(t, tOver + .4, .5)), lean = -.105 * chillOf(t);
    const yo = { t, view: 'back', look: .1 + .3 * reach, lean };
    if (walking > .05 && walking < .95) Object.assign(yo, { pose: 'walk', walk: t * 7, view: 'side', dir: yx < 700 && t < tTest + .5 ? -1 : 1 });
    else if (reach > 0) Object.assign(yo, { pose: 'reach' });
    else if (handK > 0) Object.assign(yo, { pose: 'hand' }); else Object.assign(yo, { pose: 'desk' });
    if (t > tTest + .3 && t < tOld) Object.assign(yo, { pose: 'carry', box: () => {} });
    Z.chair(ctx, 920, 760 - 0 * sit, .95);
    K.you(ctx, yx, OFFICE.you[1] + 70 * sit, OFFICE.you[2], yo);
    Z.deskFront(ctx, lamp);
    // the client folder slides out and fans its year (P2.05), then folds into the shoebox (P2.06)
    { const [fx, fy, fw, fh] = Z.folderRect(8), po = sineIO(span(t, tClient - .55, tClient + .35)), fold = sineIO(span(t, tBox - .7, tBox - .1)), gone = span(t, tBox - .2, tBox + .15);
      if (po > 0 && gone < 1) { const x = lerp(fx + fw / 2, lerp(760, 760, fold), po), y = lerp(fy + fh / 2, lerp(440, 700, fold), po), s = lerp(.33, lerp(1.3, .7, fold), po);
        Z.folder(ctx, x, y, s, t, { icon: 'cake', fan: S(t, tYear - .15, .9) * (1 - fold), a: 1 - gone, rot: .02 * Math.sin(t * .8) }); } }
    // the shoebox: grows out of the folded folder on "shoebox", opens; later closes and sits on the desk (P2.08 → P2.13, P2.19)
    const bg = span(t, tBox - .3, tBox + .35); if (bg > 0 && t < r('2.43')) { const mv = sineIO(span(t, tCould - .4, tCould + .6)), x = lerp(760, BOXD[0], mv), y = lerp(800, BOXD[1], mv), s = lerp(.9, BOXD[2], mv) * expoOut(bg);
      const op = S(t, tBox + .1, .5) * (1 - S(t, tCould - .4, .5)); K.shoebox(ctx, x, y, s, t, { open: op, trade: 'cake' }); }
    // the test box (top shelf, 2019) → your hands → the desk; dust in the lamp light; open, the names blacked out (P2.11–P2.13, P2.19)
    if (t > r('2.20') - 1 && t < r('2.43')) { const [bx, by, bs] = testBox(t), op = S(t, tNames - .35, .5) * (1 - S(t, tWhen - .3, .5));
      K.shoebox(ctx, bx, by, bs, t, { year: '2019', open: op, dust: S(t, tLong - .3, .6) * (1 - S(t, tNames + 1, .8)) });
      const lift = S(t, tNames - .1, .6) * (1 - S(t, tWhen - .4, .5)); if (lift > 0) for (let i = 0; i < 3; i++) { const k = expoOut(span(lift, i * .12, i * .12 + .6)); slip(ctx, bx - 90 + i * 90, by - 140 - 70 * k + 14 * Math.sin(t * 1.2 + i), 132, 54, 0, (i - 1) * .12, S(t, tTaken - .1 + i * .12, .5), k); } }
    // the ledger and pencil on the desk (late night, P2.17), the cup at dawn (P2.18)
    const bk = span(t, r('2.31') - .9, r('2.31') - .3) * (1 - span(t, r('2.34'), r('2.34') + .5)); if (bk > 0) { ctx.save(); ctx.globalAlpha *= bk; ctx.fillStyle = PAPER.body; ctx.beginPath(); ctx.moveTo(800, 742); ctx.lineTo(1000, 742); ctx.lineTo(1020, 760); ctx.lineTo(780, 760); ctx.closePath(); ctx.fill(); ctx.fillStyle = rgba(PAPER.ink2, .5); for (let i = 0; i < 4; i++) ctx.fillRect(810 + i * 46, 748, 34, 3);
      const px = 860 + 80 * ((t * .7) % 1) + 6 * Math.sin(t * 11); ctx.fillStyle = GOLD.base; ctx.save(); ctx.translate(px, 744); ctx.rotate(-.9); ctx.fillRect(0, -3, 46, 6); ctx.restore(); ctx.restore(); }
    Z.cup(ctx, 1420, 778, t, S(t, tMorning + .2, .8));
    // the model row above the room (P2.17: where the real models stand today)
    const mr = S(t, tReal - .5, .9) * (1 - S(t, tMorning - .3, .8)); if (mr > 0) { ctx.save(); ctx.globalAlpha *= mr; ctx.translate(0, -60 * S(t, tMorning - .3, .8)); scrim(ctx, 960, 330, 1600, 340, 1);
      const pos = K.modelRow(ctx, t, { x0: 330, x1: 1590, y: 380, n: 8, u: span(t, tReal - .5, tReal + .7), r0: 14, r1: 34 }); const tu = S(t, tTodayM - .1, .5);
      if (tu > 0 && pos[7]) { const [x, yy, rr] = pos[7]; ctx.strokeStyle = rgba(GOLD.lit, .9 * tu); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, yy - rr - 14); ctx.lineTo(x, yy - rr - 14 - 50 * tu); ctx.stroke(); lab(ctx, 'TODAY', x, yy - rr - 84, tu, { size: 40, col: GOLD.lit, align: 'center' }); }
      ctx.restore(); }
    // the spill / sort / match (dim room behind it)
    if (dimSpill > 0) dim(ctx, dimSpill);
    spill(ctx, t, c);
    // P2.08: the question between the box and the laptop
    const qk = S(t, tThatJob - .2, .5) * (1 - S(t, r('2.14') - .4, .5)); if (qk > 0) { ctx.save(); ctx.globalAlpha *= qk; ctx.strokeStyle = rgba(GOLD.lit, .55); ctx.lineWidth = 3; ctx.setLineDash([10, 10]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.moveTo(BOXD[0] + 60, 700); ctx.quadraticCurveTo(900, 430, 1080, 560); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
      word(ctx, '?', 880, 500, 150, qk, { col: GOLD.lit }); }
    ctx.restore();
    // ---- screen-space layers
    const wv = span(t, tFeel - .25, tFeel + .25); if (wv > 0 && wv < 1) { const [lx, ly] = K.camPt(c, 1135, 632), rr = 60 + 1500 * expoOut(wv); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, lx, ly, rr, [[0, rgba(CYAN.body, 0)], [.82, rgba(CYAN.body, .12 * (1 - wv))], [.94, rgba(CYAN.core, .35 * (1 - wv))], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(-W, -H, 3 * W, 3 * H); ctx.restore(); }
    const chill = chillOf(t); if (chill > 0) { const [lx, ly] = K.camPt(c, 1135, 632); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, lx, ly, 1300, [[0, rgba(CYAN.body, .32 * chill)], [.5, rgba(CYAN.deep, .18 * chill)], [1, rgba(CYAN.deep, 0)]]); ctx.fillRect(-W, -H, 3 * W, 3 * H); ctx.restore(); }
    if (!o.noWeek) weekC(ctx, t);
    // labels, each on its word (screen positions of design points)
    const L = (s, x, y, u, oo) => { if (u <= 0) return; const [sx, sy] = K.camPt(c, x, y); lab(ctx, s, sx, sy, u, oo); };
    L('CLIENTS · YOUR STREET', 440, 560, S(t, tStreet - .1) * (1 - S(t, tWinter - .2, .4)), { align: 'center' });
    L('EVERY WINTER', 1440, 650, S(t, tWinter - .05) * (1 - S(t, tClient - .2, .4)), { align: 'center' });
    L("ONE CLIENT · ONE YEAR", 760, 650, S(t, tYear - .05) * (1 - S(t, tBox - .5, .4)), { align: 'center', col: GOLD.lit });
    lab(ctx, 'A MESSY CLIENT', 960, 360, S(t, tMessy - .05) * (1 - S(t, tCould - .4, .4)), { size: 40, align: 'center' });
    lab(ctx, 'MOST OF YOUR WEEK', 960, 416, S(t, tMost - .05) * (1 - S(t, tCould - .4, .4)), { size: 40, align: 'center', col: mixHex(BOX.lit, P.cream, .4) });
    L('DEPENDS ON THE MODEL', 1135, 505, S(t, tDep - .1) * (1 - S(t, r('2.14') - .5, .4)), { align: 'center', col: CYAN.body });
    L('A TEST', 430, 120, S(t, tTest - .05) * (1 - S(t, tOld, .4)), { align: 'center', col: GOLD.lit, size: 42 });
    L('NAMES REMOVED', 700, 560, S(t, tTaken - .1) * (1 - S(t, tWhen - .3, .4)), { align: 'center', size: 26 });
    if (t > tWhen - .3 && t < r('2.25') + 1) for (let k = 0; k < 2; k++) { const c0 = tNewM - .35 + k * 1.02; const [sx, sy] = K.camPt(c, 1060 + k * 70, 800); Z.chip(ctx, sx, sy, 'x', S(t, c0 + .66, .3)); }
    L('EVERY NEW MODEL', 1135, 520, S(t, tNewM - .1) * (1 - S(t, r('2.25') - .3, .3)), { align: 'center', col: CYAN.body, size: 24 });
    L('IT GETS THROUGH', 1135, 520, S(t, tGets - .05) * (1 - S(t, r('2.37') - .3, .4)), { align: 'center', col: GOLD.lit, size: 24 });
    lab(ctx, 'DONE BY A MACHINE', 960, 330, S(t, tMachine - .05) * (1 - S(t, tLook - .2, .4)), { size: 40, align: 'center', col: CYAN.body });
    if (t > tFree - .3) word(ctx, 'free', 960, 360, 110, S(t, tFree - .05, .5));
    ledgers(ctx, t, c);
  }
  // the week strip of P2.21 → P2.23 (screen space; carries across the portal from the street into the office)
  const tNobody = w('2.41', 'Nobody'), tAnn = w('2.41', 'announces'), tChanged = w('2.41', 'changed'), tMonday = w('2.42', 'Monday'), tTuesday = w('2.42', 'Tuesday');
  function weekI(ctx, t) {
    const k0 = S(t, tMonday - 1.3, .9); if (k0 <= 0 || t > r('2.47') + .3) return;
    const up = sineIO(span(t, r('2.43') + .1, r('2.43') + 1.1)), x = lerp(460, 560, up), y = lerp(250, 110, up), ww = lerp(1000, 800, up);
    const cy = (i) => S(t, tMachine - .1 + [0, 0, .1, .2, .3][i], .5), fl = (i) => S(t, tAgain2 - .05 + [0, 0, .08, .16, .24][i], .55);
    const days = [0, 1, 2, 3, 4].map((i) => i === 1 ? {} : { fill: 'cyan', u: cy(i), to: 'gold', flip: fl(i), mark: i === 0 ? 'x' : null, mu: S(t, tMonday - .05, .5) * (1 - S(t, tFeel - .1, .6)) });
    const R = Z.week(ctx, x, y, ww, t, { u: k0, days, h: lerp(170, 136, up) });
    if (R[1]) { const [rx, ry, rw, rh] = R[1], tu = S(t, tTuesday - .05, .6); K.tueTile(ctx, rx + rw / 2, ry + rh / 2, rw, tu, { h: rh }); if (tu > 0) K.Q.tick(ctx, rx + rw * .8, ry + rh * .2, rw * .2, S(t, tTuesday + .25, .4)); }
    const la = 1 - up; if (la > 0 && R[0]) { const [mx, my, mw, mh] = R[0]; lab(ctx, 'NOT YET', mx + mw / 2, my + mh + 50, S(t, tMonday + .1) * la, { align: 'center', col: STEEL.lit }); const [tx, , tw2] = R[1]; lab(ctx, 'NOW', tx + tw2 / 2, my + mh + 50, S(t, tTuesday + .15) * la, { align: 'center', col: GOLD.lit }); }
  }
  const officeI = (ctx, t) => { officeDraw(ctx, t, { noWeek: true }); weekI(ctx, t); };

  // ================================================================ D · P2.09–P2.10 the app over the model; the disc rises into THE LABS
  const tUnder = w('2.14', 'Under'), tApp1 = w('2.14', 'app'), tOne = w('2.14', 'one'), tModel2 = w('2.15', 'model'), tThink = w('2.15', 'thinking');
  const tApp2 = w('2.16', 'app'), tScreen = w('2.16', 'screen'), tTalk = w('2.16', 'talk'), tThrough = w('2.16', 'through');
  const tHandful = w('2.17', 'handful'), tComp = w('2.17', 'companies'), tLabs = w('2.18', 'labs'), tSwap = w('2.19', 'swapping'), tBetter = w('2.19', 'better');
  function sceneD(ctx, t) {
    const c = Z.look(960, 520, 1 + .006 * (t - r('2.14')));
    K.night(ctx, t, { glow: [960, 420, 1000, .34], stars: 40, seed: 31 });
    ctx.save(); K.applyCam(ctx, c);
    const lk = sineIO(span(t, tUnder - .15, tUnder + .85)), back2 = sineIO(span(t, tThrough - .5, tThrough + .35)), drop = expoIn(span(t, r('2.17') - .3, r('2.17') + .7));
    const rise2 = sineIO(span(t, r('2.17') - .45, tComp + .3)), lu = span(t, tHandful - .4, tComp + 1.1);
    // the labs (behind everything; the middle slot waits for our disc)
    if (lu > 0) Z.labs2(ctx, t, { u: lu, skip: 2, swaps: [{ i: 1, u: span(t, tSwap - .2, tSwap + .9) }, { i: 3, u: span(t, tSwap + .3, tSwap + 1.4) }, { i: 0, u: span(t, tSwap + .8, tSwap + 1.9) }, { i: 4, u: span(t, tSwap + 1.3, tSwap + 2.4) }] });
    // the model (disc) under the pane; it rises into the middle lab's slot
    const dx = 960, dy = lerp(500, K.LABS.gy - K.LABS.hs[2] - 70, rise2), dr = lerp(120, 34, rise2);
    K.disc(ctx, dx, dy, dr, t, { think: .2 + .8 * S(t, tThink - .2, .5) * (1 - rise2) + .3 * rise2, bright: .6 });
    // the dashed "through" line: your words go from the app's field down to the model
    const thr = S(t, tTalk - .1, .5) * (1 - back2); if (thr > 0) { ctx.save(); ctx.globalAlpha *= thr; ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 3; ctx.setLineDash([9, 9]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.moveTo(960, 470 - 230 * .82 + 180); ctx.lineTo(960, 500 - 120); ctx.stroke(); ctx.restore(); }
    // the app pane: lifts off the model, comes back over it, then drops away
    const py = lerp(lerp(500, 200, lk), 500, back2) + 900 * drop, ps = lerp(lerp(1, .78, lk), .9, back2), prot = lerp(lerp(0, -.04, lk), 0, back2);
    if (drop < 1) Z.appPane(ctx, 960, py, 720 * ps, 460 * ps, t, { rot: prot, talk: S(t, tTalk - .1, .4) * (1 - S(t, tThrough + .3, .4)), a: 1 - span(drop, .8, 1) });
    ctx.restore();
    // type
    const pr = 960 + 720 * .78 / 2 + 36; lab(ctx, 'APP', pr, 210, S(t, tApp1 - .1) * (1 - back2), { size: 44, col: P.cream });
    lab(ctx, 'THE SCREEN', pr, 262, S(t, tScreen - .1) * (1 - back2), { size: 34, col: INK.sub });
    lab(ctx, 'MODEL', 960, 700, S(t, tModel2 - .1) * (1 - S(t, r('2.17') - .5, .4)), { size: 44, align: 'center', col: CYAN.body });
    lab(ctx, 'THE THINKING', 960, 752, S(t, tThink - .1) * (1 - S(t, r('2.17') - .5, .4)), { size: 34, align: 'center' });
    lab(ctx, 'A HANDFUL OF COMPANIES', 960, 830, S(t, Math.max(tComp - .3, r('2.17') + .75)) * (1 - S(t, tLabs - .75, .35)), { size: 40, align: 'center' });
    word(ctx, 'the labs', 960, 860, 100, S(t, tLabs - .3, .5), { col: P.cream });
  }
  // ================================================================ F · P2.14–P2.16 the software bar, ten tries, the bakery's book
  const tSoft = w('2.25', 'software'), tFinish = w('2.25', 'finish'), tProf = w('2.25', 'professional'), tFull = w('2.25', 'full week'), tAlone = w('2.26', 'Alone');
  const tAbout = w('2.27', 'About'), tSecond = w('2.27', 'second'), tAston = w('2.28', 'astonishing'), tUseless = w('2.29', 'useless'), tClientB = w('2.30', 'books'), tRightB = w('2.30', 'right'), tSecondB = w('2.30', 'second');
  const BAR = [300, 450, 1320, 96], MARKS = [1, 0, 1, 1, 0, 0, 1, 0, 1, 0];
  function sceneF(ctx, t) {
    K.night(ctx, t, { glow: [960, 480, 1100, .32], stars: 24, seed: 41 });
    // R2: a push onto the ticks on "astonishing", back out on "useless"
    const pu = sineIO(span(t, tAston - .25, tAston + .7)) * (1 - sineIO(span(t, tUseless - .15, tUseless + .75)));
    const c = Z.look(960, lerp(540, 430, pu), (1 + .005 * (t - r('2.25'))) * (1 + .3 * pu)); ctx.save(); K.applyCam(ctx, c);
    const [bx, by, bw, bh] = BAR, split = sineIO(span(t, tAbout - .35, tAbout + .45)), up = sineIO(span(t, tClientB - .6, tClientB + .4)), aston = Math.sin(Math.PI * span(t, tAston - .15, tAston + 1.3)), useless = S(t, tUseless - .1, .7);
    // the bar: a professional's full week (MON–FRI), filled cyan by the model; your hand rests on it and lifts off on "Alone"
    if (split < 1) { ctx.save(); ctx.globalAlpha *= 1 - split; ctx.translate(0, by + bh / 2); ctx.scale(1, 1 - .9 * split); ctx.translate(0, -(by + bh / 2));
      ctx.fillStyle = rgba(INK.sub, .14); ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 18); ctx.fill();
      const fu = .72 * sineIO(span(t, tFinish - .2, tFull + .5)) + .28 * sineIO(span(t, tAlone + .05, tAlone + 1.2)); if (fu > 0) { halo(ctx, bx + bw * fu, by + bh / 2, 140, .5, CYAN.deep, CYAN.body); ctx.fillStyle = K.lin(ctx, bx, 0, bx + bw, 0, [[0, CYAN.deep], [1, CYAN.body]]); ctx.beginPath(); ctx.roundRect(bx, by, Math.max(bh, bw * fu), bh, 18); ctx.fill(); }
      for (let i = 1; i < 5; i++) { ctx.fillStyle = rgba(P.night0, .6); ctx.fillRect(bx + bw * i / 5 - 2, by, 4, bh); }
      K.DAYS.forEach((d, i) => K.T(ctx, d, bx + bw * (i + .5) / 5, by + bh + 52, { size: 30, weight: 600, col: INK.sub, align: 'center', spacing: .14, a: S(t, tProf - .2, .6) }));
      ctx.restore();
      Z.hand(ctx, bx + 40, by + bh / 2 + 4, 1.0, S(t, tAlone - .05, 1.0), S(t, r('2.25') + .1, .6) * (1 - split)); }
    // ten tries (ten small shoeboxes on the bar's line), five ticks, five strikes; flare (astonishing) → dim (useless) → up out of the way
    if (split > 0) { const ry = lerp(by + bh, 372, up), sc = lerp(.42, .26, up);
      for (let i = 0; i < 10; i++) { const k = expoOut(span(split, i * .05, i * .05 + .5)); if (k <= 0) continue; const x = lerp(bx + 66, bx + bw - 66, i / 9), xx = lerp(960 + (x - 960) * .58, x, 1 - up) ;
        ctx.save(); ctx.globalAlpha *= k * (1 - .55 * useless); K.shoebox(ctx, xx, ry + 30 * (1 - k), sc, t, {}); ctx.restore();
        const mu = S(t, tSecond - .35 + i * .07, .35), my = ry - 120 * sc / .42 - 40; if (MARKS[i]) { if (aston > 0) halo(ctx, xx, my, 70, .7 * aston, GOLD.base, GOLD.core); ctx.save(); ctx.globalAlpha *= 1 - .6 * useless; K.Q.tick(ctx, xx, my, 44, mu); ctx.restore(); }
        else { const cx2 = S(t, tUseless - .05 + i * .06, .4), col = mixHex(STEEL.lit, P.cream, cx2); K.strike(ctx, xx - 22, my - 16 * cx2, 44, mu, { lw: 7, tilt: .7, col }); K.strike(ctx, xx - 22, my + 16, 44, cx2, { lw: 7, tilt: -.7, col }); } }
      if (aston > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, 960, ry - 60, 900, [[0, rgba(GOLD.lit, .3 * aston)], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(-W, -H, 3 * W, 3 * H); ctx.restore(); } }
    // the bakery's book: every second row struck (a client's books can't be right every second time)
    const bu = span(t, tClientB - .45, tClientB + .5); if (bu > 0) K.ledgerPage(ctx, 560, 380, 800, 400, t, { rows: 8, head: 'BAKERY · BOOKS', u: bu, marks: [0, 2, 4, 6], markU: S(t, tSecondB - .3, .7), ticks: 0, seed: 5 });
    if (bu > 0) for (let i = 0; i < 4; i++) K.Q.tick(ctx, 560 + 800 - 46, 380 + (1 - expoOut(bu)) * 120 + 100 + (2 * i + 1) * (400 - 110) / 8 + 2, 26, S(t, tSecondB - .2 + i * .08, .4));
    ctx.restore();
    lab(ctx, 'ON SOFTWARE JOBS', BAR[0], 380, S(t, tSoft - .1) * (1 - split), { size: 40, col: CYAN.body });
    lab(ctx, "A PROFESSIONAL'S FULL WEEK", BAR[0], 680, S(t, tProf - .1) * (1 - split), { size: 34 });
    word(ctx, 'alone', 1380, 400, 84, S(t, tAlone - .05, .5) * (1 - split), { col: CYAN.body });
    lab(ctx, 'ABOUT EVERY SECOND TIME', 960, 720, S(t, tSecond - .2) * (1 - up) * (1 - S(t, tAston - .45, .35)), { size: 40, align: 'center' });   // R3: gone before the push lifts the box row onto it
    lab(ctx, 'MUST BE RIGHT · EVERY TIME', 960, 830, S(t, tRightB - .1), { size: 38, align: 'center', col: GOLD.lit });
  }
  // ================================================================ H · P2.21 the quiet street at dawn; the week strip MON ✗ · TUE ✓
  // R2: the camera starts ON the empty headline board (≥ 30 % of the frame) and rises to the office window above the pharmacy
  const camH = (t) => Z.path(t, [[r('2.41') - .7, { px: 255, py: 610, z: 3.0 }], [tChanged + .1, { px: 262, py: 606, z: 3.15 }], [tMonday - .5, { px: 1420, py: 452, z: 1.75 }], [r('2.43') + .4, { px: 1420, py: 450, z: 1.9 }]]);
  const BOARD = [150, 520, 210, 140];
  function streetH(ctx, t) {
    const c = camH(t); K.street(ctx, t, { cam: c, win: { office: { light: .95 }, bakery: { light: .3 }, pharmacy: { light: .2 }, van: { light: .2 } }, lamps: .5 });
    ctx.save(); K.applyCam(ctx, c);
    // dawn only as a low warm streak behind the roofs (normal blend: no milky veil)
    ctx.fillStyle = K.lin(ctx, 0, STREET.gy - 420, 0, STREET.gy - 120, [[0, rgba(GOLD.lit, 0)], [1, rgba(GOLD.base, .16)]]); ctx.fillRect(-W, STREET.gy - 420, 3 * W, 300);
    // the empty headline board: nothing announced (a blank headline, struck through)
    const [bx, by, bw, bh] = BOARD, hb = S(t, r('2.41') - .9, .6); ctx.save(); ctx.globalAlpha *= hb;
    ctx.fillStyle = '#0d1440'; ctx.fillRect(bx + 24, by + bh, 8, STREET.gy - by - bh); ctx.fillRect(bx + bw - 32, by + bh, 8, STREET.gy - by - bh);
    ctx.fillStyle = K.lin(ctx, 0, by, 0, by + bh, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(bx, by, bw, bh); ctx.strokeStyle = rgba(PAPER.edge, .9); ctx.lineWidth = 3; ctx.strokeRect(bx, by, bw, bh);
    K.T(ctx, 'THE DAILY', bx + bw / 2, by + 24, { size: 13, weight: 600, col: PAPER.ink2, align: 'center', spacing: .3 }); ctx.fillStyle = rgba(PAPER.ink2, .5); ctx.fillRect(bx + 14, by + 32, bw - 28, 2);
    ctx.strokeStyle = rgba(PAPER.ink2, .55); ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.strokeRect(bx + 18, by + 46, bw - 36, 44); ctx.setLineDash([]);
    for (let i = 0; i < 3; i++) { ctx.fillStyle = rgba(PAPER.ink2, .22); ctx.fillRect(bx + 18, by + 102 + i * 11, (bw - 36) * (i % 2 ? .7 : .95), 4); }
    K.strike(ctx, bx + 12, by + 68, bw - 24, S(t, tAnn - .1, .6), { lw: 5, tilt: .08, col: STEEL.shade });
    ctx.restore();
    ctx.restore();
    const [hx, hy] = K.camPt(c, bx + bw / 2, by + bh + 60), fo = 1 - S(t, tChanged + .3, .5);
    lab(ctx, 'NOBODY ANNOUNCES IT', clamp(hx, 300, 1620), Math.min(hy, 960), S(t, tNobody - .1) * fo, { size: 48, align: 'center' });
    dim(ctx, .5 * S(t, tMonday - 1.3, .9));
  }
  const streetHW = (ctx, t) => { streetH(ctx, t); weekI(ctx, t); };
  // ================================================================ J · P2.24–P2.25 the town from above; the opening; the definition card
  const tOpening = w('2.48', 'opening'), tCouldnt = w('2.49', 'couldnt'), tNowD = w('2.49', 'now'), tAnyone = w('2.49', 'anyone'), tNoticed = w('2.49', 'noticed');
  const YW = K.TOWN.wins[K.TOWN.you];
  const camJ = (t) => Z.path(t, [[r('2.47') - .6, { px: YW[0], py: YW[1], z: 2.6 }], [tFewW + .6, { px: 960, py: 560, z: 1.08 }], [tOpening, { px: 960, py: 560, z: 1.0 }], [e('2.49') + 1, { px: 1000, py: 560, z: .96 }]]);
  function sceneJ(ctx, t) {
    const c = camJ(t), you = S(t, tOnly - .2, .5), pool = span(t, tOpening - .3, tOpening + 1.4);
    K.town(ctx, t, { cam: c, pool, lit: (i) => (i === K.TOWN.you ? ['gold', .35 + .65 * you] : null) });
    const [sx, sy] = K.camPt(c, YW[0], YW[1]);
    lab(ctx, 'FOR A FEW WEEKS', sx, sy + 100, S(t, tFewW - .1) * (1 - S(t, tOpening - .75, .35)), { size: 40, align: 'center' });
    lab(ctx, 'ONLY YOU KNOW', sx, sy + 154, S(t, tKnows - .25) * (1 - S(t, tOpening - .75, .35)), { size: 40, align: 'center', col: GOLD.lit });
    word(ctx, 'an opening', sx, sy - 120, 104, S(t, tOpening - .05, .5));
    const cu = S(t, tCouldnt - .7, .6); if (cu > 0) { dim(ctx, .35 * cu); Z.defCard(ctx, 1040, 300, 800, [
      { a: "COULDN'T BE DONE", b: 'LAST WEEK', mark: 'x', u: S(t, tCouldnt - .1, .6) },
      { a: 'CAN BE DONE', b: 'NOW', mark: 'tick', col: GOLD.lit, bcol: GOLD.lit, u: S(t, tNowD - .3, .6) },
      { a: 'NOBODY HAS NOTICED', b: 'YET', mark: 'eye', u: S(t, tAnyone - .1, .7) }], t, { u: cu }); }
  }
  // ================================================================ K · P2.26 the street at night: dim TUE over the pharmacy → the law tower's TUE turns gold
  const tAbove = w('2.50', 'Above'), tTueS = w('2.50', 'Tuesday'), tStill = w('2.50', 'still'), tLawyers = w('2.51', 'lawyers'), tAlready = w('2.51', 'already');
  const camK = (t) => Z.path(t, [[r('2.50') - .7, { px: 1420, py: 470, z: 1.75 }], [tStill + .5, { px: 1420, py: 430, z: 1.8 }], [tLawyers - .3, { px: 1440, py: 420, z: 1.6 }], [tAlready + .2, { px: 2004, py: 224, z: 1.25 }], [MR2 + .5, { px: 2010, py: 226, z: 1.26 }]]);
  function sceneK(ctx, t) {
    const c = camK(t); K.street(ctx, t, { cam: c, win: { office: { light: .9 } } });
    ctx.save(); K.applyCam(ctx, c); Z.lawTower(ctx, t, { tue: S(t, tAlready - .05, .7) });
    const tk = S(t, tTueS - .3, .5); if (tk > 0) { ctx.save(); ctx.globalAlpha *= tk; K.tueTile(ctx, 1420, 340, 60, 0, { dim: true }); ctx.restore(); }
    ctx.restore();
    const [ox, oy] = K.camPt(c, 1420, 300); lab(ctx, 'STILL TO COME', ox, oy - 20, S(t, tStill - .1) * (1 - S(t, tLawyers - .4, .4)), { size: 36, align: 'center' });
    const [lx, ly] = K.camPt(c, LAWX, 210); lab(ctx, 'LAWYERS', lx, ly, S(t, tLawyers - .1), { size: 40, align: 'center', col: GOLD.lit });
  }
  const LAWX = Z.LAW.tile[0];
  // ================================================================ L · P2.27–P2.29 EARLY 2026 · the tower falls · the plug-ins · Tuesdays keep coming
  const tEarly = w('2.52', 'Early'), tSingle = w('2.53', 'single'), tThomson = w('2.53', 'Thomson'), tGiant = w('2.53', 'giant'), tLost = w('2.53', 'lost'), tFifth = w('2.53', 'fifth'), tValue = w('2.53', 'value');
  const tTrigger = w('2.54', 'trigger'), tPlug = w('2.54', 'plugins'), tAdd = w('2.55', 'Addons'), tAnth = w('2.56', 'Anthropic'), tAdded = w('2.56', 'added'), tAssist = w('2.56', 'assistant'), tLegal = w('2.57', 'legal');
  const tTuesdays = w('2.58', 'Tuesdays'), tKeepC = w('2.58', 'coming');
  const DISC = [1650, 500, 105], PANE = [400, 300], TOWER = [760, 700, 260, 92];
  const camL = (t) => Z.path(t, [[MR2, { px: 960, py: 540, z: 1.0 }], [tTrigger - .7, { px: 965, py: 540, z: 1.0 }], [tTrigger + .6, { px: 1330, py: 520, z: 1.0 }], [r('2.58') - .5, { px: 1340, py: 520, z: 1.02 }], [tTuesdays + .5, { px: 1180, py: 830, z: .86 }], [r('2.59') + .8, { px: 1180, py: 830, z: .88 }]]);
  const PLUGX = [-135, -45, 45, 135], PLUGY = DISC[1] - 150 - 40;   // R2: the four add-ons click into the top edge of the assistant's window (no disc here)
  const WEEKS = [0, 1, 2, 3, 4, 5].map((k) => [260 + k * 330, 1000, 280]);
  const tueRect = (k) => { const [x, y, ww] = WEEKS[k], g = ww * .025, tw = (ww - g * 4) / 5; return [x + tw + g, y, tw, tw * .9]; };
  function sceneL(ctx, t) {
    K.night(ctx, t, { glow: [960, 460, 1100, .3], stars: 30, seed: 51 });
    // R2: the law tower of the shot before (same camera as its last frame) stays until the tile is half grown, sinking back into the dark
    const gr = expoOut(span(t, MR2 + .12, MR2 + .85)), hd = sineIO(span(t, tSingle - .7, tSingle + .2)), cK = camK(MR2), [tx0, ty0, zK] = K.camPt(cK, Z.LAW.tile[0], Z.LAW.tile[1]);
    const tw = 1 - span(gr, .15, .55); if (tw > 0) { ctx.save(); ctx.globalAlpha *= tw; ctx.translate(960, 540); ctx.scale(1 + .06 * gr, 1 + .06 * gr); ctx.translate(-960, -540); K.applyCam(ctx, cK); ctx.beginPath(); ctx.rect(-W, Z.LAW.top - 2, 4 * W, 2 * H); ctx.clip(); Z.lawTower(ctx, t, { tue: 1 }); ctx.restore(); }   // the tower without its tile: the tile IS the date tile
    const c = camL(t); ctx.save(); K.applyCam(ctx, c);
    // the date tile: frame 0 = the law tower's gold TUE tile (same place, same size), its face turns to EARLY 2026, then it becomes the header
    const tx = lerp(lerp(tx0, 960, gr), 300, hd), ty = lerp(lerp(ty0, 470, gr), 170, hd), ts = lerp(lerp(120 * zK, 420, gr), 120, hd) * (1 + .02 * Math.sin(t * .9));
    Z.dateTile(ctx, tx, ty, ts, ['EARLY', '2026'], 1, { mix: span(t, MR2 + .2, MR2 + .7) });
    // the value tower: five blocks, one cracks and falls (almost a fifth, in a single day)
    const [vx, vy, vw, vbh] = TOWER; K.valueTower(ctx, vx, vy, vw, vbh, 5, t, { u: span(t, tSingle - .4, tThomson + .5), fall: { i: 4, u: span(t, tLost - .55, tLost + 1.6) }, col: STEEL.shade });
    // the trigger: a dashed line from the disc's add-ons to the gap the falling block left
    const tg = S(t, tTrigger - .2, .7); if (tg > 0) { const gx = vx + vw / 2 + 10, gy = vy - 5 * (vbh + 4) + vbh / 2; ctx.save(); ctx.globalAlpha *= tg * (1 - S(t, r('2.58') - .4, .5)); ctx.strokeStyle = rgba(CYAN.body, .7); ctx.lineWidth = 3; ctx.setLineDash([10, 10]); ctx.lineDashOffset = -t * 40; ctx.beginPath(); ctx.moveTo(DISC[0] - PANE[0] / 2 - 20, DISC[1]); ctx.quadraticCurveTo(1200, 240, lerp(DISC[0] - PANE[0] / 2 - 20, gx, sineIO(tg)), lerp(DISC[1], gy, sineIO(tg))); ctx.stroke(); ctx.restore(); }
    // the disc (the lab's assistant) and the four add-ons that fly in and click into its ring; the LEGAL one lights gold
    const da = S(t, tTrigger - .9, .8); if (da > 0) { const lit = S(t, tAdded, .5), hold = 1 - S(t, r('2.58') - .3, .6); ctx.save(); ctx.globalAlpha *= hold; halo(ctx, DISC[0], DISC[1], 300, .35 * da * (.6 + .4 * lit), CYAN.deep, CYAN.body);
      Z.appPane(ctx, DISC[0], DISC[1] + 40 * (1 - expoOut(da)), PANE[0], PANE[1], t, { a: da, rot: -.015 + .006 * Math.sin(t * .7), talk: lit * (.5 + .5 * Math.sin(t * 2.3)) }); ctx.restore(); }
    for (let i = 0; i < 4; i++) { const fly = sineIO(span(t, tPlug - .25 + .14 * i, tPlug + .6 + .14 * i)), click = expoOut(span(t, tAdded - .15 + .1 * i, tAdded + .3 + .1 * i)), legal = i === 1 ? S(t, tLegal - .05, .5) : 0;
      const toL = i === 1 ? sineIO(span(t, r('2.58') - .3, tTuesdays + .1)) : 0; if (fly <= 0) continue;
      const a0 = Math.PI / 2, px = lerp(2150 + 80 * i, DISC[0] + PLUGX[i], fly), py = lerp(-120 - 60 * i, PLUGY - 90 * (1 - click), fly) - 60 * Math.sin(Math.PI * fly);
      const [qx, qy, qw, qh] = tueRect(0), fx = lerp(px, qx + qw / 2, toL), fy = lerp(py, qy + qh / 2, toL) - 120 * Math.sin(Math.PI * toL);
      Z.plug(ctx, fx, fy, lerp(1, .7, toL), lerp(a0 + Math.PI, 0, Math.max(click * 0, toL)) * (fly < 1 ? 1 : 1), { lit: legal, a: 1 - (i === 1 ? 0 : S(t, r('2.58') - .2, .5)) * 1 }); }
    // Tuesdays keep coming: a row of weeks below; the TUE tiles light one after another
    const wk = S(t, r('2.58') - .4, .7); if (wk > 0) WEEKS.forEach(([x, y, ww], k) => { ctx.save(); ctx.globalAlpha *= wk; Z.week(ctx, x, y, ww, t, { u: span(wk, k * .05, 1), days: [] }); const [rx, ry, rw, rh] = tueRect(k); K.tueTile(ctx, rx + rw / 2, ry + rh / 2, rw, S(t, tTuesdays + .15 + .22 * k, .5), { h: rh }); ctx.restore(); });
    ctx.restore();
    // type
    const P2 = (x, y) => K.camPt(c, x, y);
    { const [x, y] = P2(vx, vy + 70); lab(ctx, 'THOMSON REUTERS', x, y, S(t, tThomson - .1), { size: 38, align: 'center' }); const [x2, y2] = P2(vx, vy + 116); lab(ctx, 'SOFTWARE FOR LAW FIRMS', x2, y2, S(t, tGiant - .05), { size: 26, align: 'center' }); }
    { const [x, y] = P2(1240, 330); K.tag(ctx, 'ONE DAY', x, y, S(t, tSingle - .05, .5), { size: 30, col: STEEL.shade }); }
    { const [x, y] = P2(1240, 470); word(ctx, 'almost a fifth', x, y, 84, S(t, tFifth - .1, .5), { col: STEEL.lit }); const [x2, y2] = P2(1240, 530); lab(ctx, 'OF ITS VALUE', x2, y2, S(t, tValue - .1), { size: 34, align: 'center' }); }
    { const [x, y] = P2(DISC[0], PLUGY - 90); lab(ctx, 'ADD-ONS', x, y - 80, S(t, tAdd - .1) * (1 - S(t, tLegal - .6, .35)), { size: 40, align: 'center', col: CYAN.body }); }
    { const [x, y] = P2(DISC[0], DISC[1] + PANE[1] / 2 + 70); lab(ctx, 'ANTHROPIC', x, y, S(t, tAnth - .1) * (1 - S(t, r('2.58') - .4, .4)), { size: 40, align: 'center' }); const [x2, y2] = P2(DISC[0], DISC[1] + PANE[1] / 2 + 122); lab(ctx, 'ASSISTANT', x2, y2, S(t, tAssist - .1) * (1 - S(t, r('2.58') - .4, .4)), { size: 36, align: 'center', col: CYAN.body }); }
    { const [x, y] = P2(DISC[0] + PLUGX[1], PLUGY - 90); lab(ctx, 'LEGAL', x, y, S(t, tLegal - .05) * (1 - S(t, r('2.58') - .4, .4)), { size: 44, align: 'center', col: GOLD.lit }); }
  }
  // ================================================================ M · P2.30 release ticks: once a month → every 11 days
  const tLeading = w('2.59', 'leading'), tOnce = w('2.59', 'once'), tMonth = w('2.59', 'month'), tGap = w('2.60', 'gap'), tShrank = w('2.60', 'shrank'), tEleven = w('2.60', 'eleven');
  const AX = [300, 1500], Y1 = 430, Y2 = 700, N2 = 33;
  const tick1 = (i) => [lerp(AX[0], AX[1], (i + .5) / 12), Y1];
  function sceneM(ctx, t) {
    K.night(ctx, t, { glow: [960, 520, 1100, .3], stars: 24, seed: 61 }); const c = Z.look(960, 560, 1 + .006 * (t - r('2.59'))); ctx.save(); K.applyCam(ctx, c);
    for (const [y, u] of [[Y1, S(t, r('2.59') - .5, .8)], [Y2, S(t, tGap - .3, .8)]]) { if (u <= 0) continue; ctx.strokeStyle = rgba(INK.sub, .55); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(AX[0] - 30, y); ctx.lineTo(lerp(AX[0] - 30, AX[1] + 30, sineIO(u)), y); ctx.stroke(); }
    'JFMAMJJASOND'.split('').forEach((m, i) => { const [x] = tick1(i); K.T(ctx, m, x, Y1 + 40, { size: 24, weight: 600, col: INK.sub, align: 'center', a: S(t, r('2.59') - .2 + i * .03, .4) }); K.T(ctx, m, x, Y2 + 40, { size: 24, weight: 600, col: INK.sub, align: 'center', a: S(t, tGap - .2 + i * .03, .4) }); });
    const arr = r('2.59') + .25;
    for (let i = 0; i < 12; i++) { const [x] = tick1(i), k = i < 6 ? S(t, arr, .3) : S(t, lerp(tOnce - .2, tMonth + .2, (i - 6) / 5), .4); if (k <= 0) continue; const h = 62 * expoOut(k); ctx.fillStyle = CYAN.body; ctx.fillRect(x - 3, Y1 - h, 6, h); halo(ctx, x, Y1 - h, 18, .5 * k, CYAN.deep, CYAN.body); }
    for (let i = 0; i < N2; i++) { const x = lerp(AX[0], AX[1], (i + .5) / N2), k = S(t, lerp(tShrank - .2, tEleven + .3, i / (N2 - 1)), .35); if (k <= 0) continue; const h = 62 * expoOut(k); ctx.fillStyle = CYAN.body; ctx.fillRect(x - 3, Y2 - h, 6, h); halo(ctx, x, Y2 - h, 18, .5 * k, CYAN.deep, CYAN.body); }
    ctx.restore();
    const P2 = (x, y) => K.camPt(c, x, y);
    { const [x, y] = P2(AX[0] - 30, 260); lab(ctx, 'NEW LEADING MODELS · U.S. LABS', x, y, S(t, tLeading - .1), { size: 34 }); }
    { const [x, y] = P2(AX[1] + 70, Y1 - 6); K.big(ctx, [['1 a month', 0]], x, y, 64, S(t, tMonth - .1, .5), { col: P.cream }); const [x2, y2] = P2(AX[0] - 30, Y1 - 92); lab(ctx, 'NOT LONG AGO', x2, y2, S(t, r('2.59') - .1), { size: 30, col: INK.sub }); }
    { const [x, y] = P2(AX[1] + 70, Y2 - 6); K.big(ctx, [['11 days', 1]], x, y, 84, S(t, tEleven - .05, .5), { col: GOLD.lit }); const [x2, y2] = P2(AX[0] - 30, Y2 - 92); lab(ctx, 'THEN', x2, y2, S(t, tGap - .1), { size: 30, col: GOLD.lit }); }
  }
  // ================================================================ N · P2.31–P2.32 your trade: a job ×2, years vs one season → every trade has its shoebox
  const tTrade = w('2.61', 'trade'), tBefore = w('2.61', 'before'), tTwice = w('2.61', 'twice'), tBig = w('2.61', 'big'), tYearsP = w('2.62', 'Years'), tModelsS = w('2.63', 'models'), tSeason = w('2.63', 'season');
  const tEveryT = w('2.64', 'Every'), tHasBox = w('2.64', 'shoebox'), tRoofer = w('2.65', 'roofer'), tQuote = w('2.65', 'quote'), tDentist = w('2.66', 'dentist'), tBilling = w('2.66', 'billing'), tEach = w('2.67', 'each'), tTueC = w('2.67', 'Tuesday'), tComing = w('2.67', 'coming');
  const Y_YR = 680, Y_SE = 820, YR = 400;   // the bars: one year = 400 px
  function sceneN(ctx, t) {
    // R2: a push 1.0 → 1.1 onto the growing job box during 2.61, then a slow drift
    const pz = sineIO(span(t, r('2.61'), tBig + .6));
    K.night(ctx, t, { glow: [lerp(960, 760, pz), 480, 1100, .3], stars: 20, seed: 71 }); const c = Z.look(lerp(960, 900, pz), lerp(540, 560, pz), (1 + .1 * pz) * (1 + .004 * (t - r('2.61')))); ctx.save(); K.applyCam(ctx, c);
    const gone = expoIn(span(t, tEveryT - .7, tEveryT + .1)), shelf = span(t, tEveryT - .4, tHasBox + .6);
    // the bars (the axis is there from the first word; YOU grows with the voice from "before"; slide down out of the frame when the shelf comes)
    ctx.save(); ctx.translate(0, 600 * gone); ctx.globalAlpha *= 1 - span(gone, .6, 1);
    const ax = S(t, r('2.61') - .3, .7), yu = .78 * sineIO(span(t, tBefore - .1, tBig + .3)) + .22 * sineIO(span(t, tYearsP - .2, tYearsP + .9));
    const su = .3 * sineIO(span(t, tModelsS - .1, tSeason - .25)) + .7 * expoOut(span(t, tSeason - .2, tSeason + .3));
    ctx.fillStyle = rgba(INK.sub, .45 * ax); ctx.fillRect(296, Y_YR - 70, 3, Y_SE - Y_YR + 120);
    for (let k = 1; k <= 3; k++) { const x = 300 + k * YR; ctx.fillStyle = rgba(INK.sub, .35 * ax); ctx.fillRect(x - 1, Y_YR - 60, 2, Y_SE - Y_YR + 110); K.T(ctx, k === 1 ? '1 YEAR' : `${k} YEARS`, x + 10, Y_YR - 30, { size: 30, weight: 600, col: INK.sub, align: 'left', spacing: .12, a: S(t, r('2.61') - .2 + .12 * k, .5) }); }
    K.barH(ctx, 300, Y_YR, 3 * YR, 56, yu, { col: AMBER.base, track: true, a: S(t, tBefore - .5, .4) });
    K.barH(ctx, 300, Y_SE, YR / 4, 56, su, { col: CYAN.body, track: false, a: S(t, tModelsS - .3, .4) });
    // the model's ×2 box: a cyan box with ×2 springs up where the short bar snaps in
    const xb = back(clamp(span(t, tSeason + .1, tSeason + .55))); if (xb > 0) { const bx = 300 + YR / 4 + 76, byy = Y_SE + 28; ctx.save(); ctx.translate(bx, byy); ctx.scale(xb, xb); halo(ctx, 0, 0, 110, .55, CYAN.deep, CYAN.body);
      ctx.fillStyle = K.lin(ctx, 0, -46, 0, 46, [[0, CYAN.core], [1, CYAN.deep]]); ctx.beginPath(); ctx.roundRect(-52, -40, 104, 80, 10); ctx.fill(); ctx.fillStyle = rgba(CYAN.deep, .8); ctx.fillRect(-52, -40, 104, 16);
      K.T(ctx, '×2', 0, 22, { size: 44, serif: true, col: '#04223a', align: 'center' }); ctx.restore(); }
    ctx.restore();
    // the job box ×2: a box of your trade (with your stamp beside it), then one twice as big grows out of it
    const b1 = S(t, r('2.61') - .4, .6), b2 = expoOut(span(t, tTwice - .1, tBig + .4)), mv = sineIO(span(t, tEveryT - .6, tEveryT + .4)), BX = [520, 450];
    if (b1 > 0 && mv < 1) { ctx.save(); ctx.globalAlpha *= b1 * (1 - mv); halo(ctx, BX[0], BX[1] - 40, 260, .35 * b1, AMBER.shade, AMBER.base); K.shoebox(ctx, BX[0], BX[1], .95 * expoOut(b1), t, { trade: 'book' });
      // your stamp (the tool of your trade) lands beside the box on "trade"
      const st = S(t, tTrade - .1, .5), sy = BX[1] - 20 - 90 * (1 - expoOut(st)); if (st > 0) { ctx.save(); ctx.globalAlpha *= clamp(st * 2); ctx.translate(BX[0] + 170, sy); ctx.rotate(-.12);
        ctx.fillStyle = mixHex(AMBER.shade, '#2a1c08', .3); ctx.beginPath(); ctx.roundRect(-34, -20, 68, 26, 6); ctx.fill(); ctx.fillStyle = AMBER.base; ctx.beginPath(); ctx.roundRect(-12, -78, 24, 60, 8); ctx.fill(); ctx.beginPath(); ctx.arc(0, -84, 20, 0, TAU); ctx.fill();
        ctx.fillStyle = rgba(AMBER.lit, .8); ctx.fillRect(-30, 6, 60, 6); ctx.restore(); ctx.restore(); }
      ctx.restore(); }
    // the shelf and its boxes (the big job box flies into the last slot of the top row: it is the bookkeeper's)
    if (shelf > 0) Z.shelfBoards(ctx, smooth(span(shelf, 0, .3)));
    if (b2 > 0) { const x = lerp(lerp(BX[0], 1160, b2), Z.SHELF.xs[4], mv), y = lerp(lerp(BX[1], 470, b2), Z.SHELF.rows[0], mv), s = lerp(lerp(.95, 1.7, b2), .55, mv); K.shoebox(ctx, x, y, s, t, { trade: 'book' }); }
    const OPEN = { '0,0': [tRoofer, tQuote, 'QUOTE'], '0,2': [tDentist, tBilling, 'BILLING'] };
    Z.SHELF.rows.forEach((ry, j) => Z.SHELF.xs.forEach((x, i) => { if (j === 0 && i === 4) return; const st = (j * 5 + i) * .05, k = sineIO(span(shelf, st, st + .5)); if (k <= 0) return; const fromX = x < 960 ? -300 : 2220, bx = lerp(fromX, x, k);
      const op = OPEN[`${j},${i}`], ou = op ? S(t, op[0] - .2, .5) * (1 - S(t, tEach - .5, .5)) : 0; K.shoebox(ctx, bx, ry, .55, t, { trade: Z.SHELF.trades[j][i], open: ou });
      if (op) { const pu = S(t, op[1] - .35, .6) * (1 - S(t, tEach - .5, .5)); if (pu > 0) { ctx.save(); ctx.globalAlpha *= clamp(pu * 2); const py = ry - 90 - 110 * expoOut(pu); ctx.fillStyle = K.lin(ctx, 0, py - 90, 0, py + 90, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(bx - 75, py - 95, 150, 190);
        K.T(ctx, op[2], bx, py - 52, { size: 26, weight: 600, col: PAPER.ink, align: 'center', spacing: .12 }); for (let q = 0; q < 5; q++) { ctx.fillStyle = rgba(PAPER.ink2, .55); ctx.fillRect(bx - 55, py - 26 + q * 22, 70 + (q % 2) * 20, 6); ctx.fillRect(bx + 30, py - 26 + q * 22, 24, 6); } ctx.restore(); } }
      const tu = S(t, tTueC - .3 + (j * 5 + i) * .05, .4); if (tu > 0) { ctx.save(); ctx.globalAlpha *= tu * (.75 + .25 * Math.sin(t * 2.2 + i + j * 2) * S(t, tComing, .5)); K.tueTile(ctx, bx, ry - 140, 64, 0, { dim: true }); ctx.restore(); } }));
    if (mv >= 1) { const tu = S(t, tTueC - .1, .4); if (tu > 0) { ctx.save(); ctx.globalAlpha *= tu; K.tueTile(ctx, Z.SHELF.xs[4], Z.SHELF.rows[0] - 140, 64, 0, { dim: true }); ctx.restore(); } }
    ctx.restore();
    const P2 = (x, y) => K.camPt(c, x, y), fo = 1 - S(t, tEveryT - .7, .4);
    { const [x, y] = P2(360, 250); lab(ctx, 'YOUR TRADE', x, y, S(t, tTrade - .1) * fo, { size: 44, col: AMBER.lit }); }
    { const [x, y] = P2(840, 300); word(ctx, '×2', x, y, 96, S(t, tTwice - .05, .5) * fo); }
    { const [x, y] = P2(300, Y_YR - 22); lab(ctx, 'YOU', x, y, S(t, tBefore - .3) * fo, { size: 36, col: AMBER.lit }); const [x2, y2] = P2(300 + 3 * YR + 40, Y_YR + 48); K.big(ctx, [['years', .6]], x2, y2, 72, S(t, tYearsP, .5) * fo, { col: AMBER.lit }); }
    { const [x, y] = P2(300, Y_SE - 22); lab(ctx, 'THE MODELS', x, y, S(t, tModelsS - .2) * fo, { size: 36, col: CYAN.body }); const [x2, y2] = P2(300 + YR / 4 + 150, Y_SE + 52); K.big(ctx, [['one season', 0]], x2, y2, 80, S(t, tSeason - .05, .5) * fo, { col: CYAN.body }); }
    { const [x, y] = P2(960, 150); lab(ctx, 'EVERY TRADE · ITS SHOEBOX', x, Math.max(y, 112), S(t, tHasBox - .2) * (1 - S(t, tEach - .5, .4)), { size: 44, align: 'center' }); const [x2, y2] = P2(960, 150); lab(ctx, 'A TUESDAY IS COMING', x2, Math.max(y2, 112),   /* R3: cap top ≥ 70 px from the frame edge (TV overscan) */ S(t, tTueC - .1), { size: 44, align: 'center', col: GOLD.lit }); }
  }
  // ================================================================ O · P2.33 the dark aisle: nobody is looking
  const tNobodyL = w('2.68', 'nobody');
  function sceneO(ctx, t) { const z = 1 + .03 * (t - r('2.68')); ctx.save(); ctx.translate(960, 500); ctx.scale(z, z); ctx.translate(-960, -500); Z.aisle(ctx, t); ctx.restore(); lab(ctx, 'NOBODY LOOKING', 960, 800, S(t, tNobodyL - .1), { size: 40, align: 'center' }); }
  // ================================================================ P · P2.34–P2.35 THE STORY: ONE MOMENT struck · who sees it first
  const tOneM = w('2.69', 'one moment'), tNever = w('2.70', 'never'), tNewOne = w('2.71', 'new one'), tEveryM = w('2.71', 'every model');
  const tWho = w('2.72', 'Who'), tNewest = w('2.73', 'newest'), tThatWeek = w('2.73', 'that week'), tRealJob = w('2.73', 'real job'), tOwnDesk = w('2.73', 'own desk'), tDesk = w('2.73', 'desk');
  const SPARK = [970, 540];
  function sceneP(ctx, t) {
    K.night(ctx, t, { glow: [960, 460, 1100, .32], stars: 26, seed: 81 }); const c = Z.look(960, 540, (1 + .004 * (t - r('2.69'))) * (1 + .1 * sineIO(span(t, tNewest - .25, tDesk + .3)))); ctx.save(); K.applyCam(ctx, c);
    const lift = expoIn(span(t, tWho - .7, tWho + .2)), sy = 390 - 1100 * lift;
    if (lift < 1) { const G = K.storyGeo({ x: 960, y: sy, s: .8 }), [mx, my, mw] = G.word('moment'), hk = S(t, tOneM - .1, .5) * (1 - S(t, tNever + .2, .6));
      if (hk > 0) halo(ctx, mx + mw / 2, my - 16, mw * .8, .5 * hk, GOLD.base, GOLD.lit);
      K.story(ctx, t, { x: 960, y: sy, s: .8, strike: { sf: 1, moment: S(t, tNever - .05, .5) }, replace: { sf: 1, moment: span(t, tNewOne - .1, tNewOne + 1.1) }, icons: [1, 1, 1, 1, 1, 0] }); }
    // the model row under the card: a small gold moment under every disc; the newest disc rises to meet a real shoebox
    const ru = span(t, tNewOne - .5, tNewOne + .5), gold = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => S(t, tEveryM - .1 + i * .09, .4)), sink = sineIO(span(t, tWho - .5, tWho + .5));
    // R3: no disc here: a row of TUE tiles (the tile language of 2.42/2.58) grows in from the left, and they light gold one after another on "every model"
    if (ru > 0) { ctx.save(); ctx.globalAlpha *= 1 - sink; ctx.translate(0, 260 * sink); const ay = 880;
      ctx.strokeStyle = rgba(INK.sub, .45); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(290, ay); ctx.lineTo(lerp(290, 1630, sineIO(span(ru, 0, .4))), ay); ctx.stroke();
      for (let i = 0; i < 8; i++) { const x = lerp(370, 1550, i / 7), k = expoOut(span(ru, .1 + i * .07, .1 + i * .07 + .45)); if (k <= 0) continue; ctx.save(); ctx.globalAlpha *= clamp(k * 2);
        K.tueTile(ctx, x, ay - 54 - 20 * (1 - k) + 3 * Math.sin(t * 1.7 + i), 76, gold[i], { dim: gold[i] <= 0 }); ctx.restore(); } ctx.restore(); }
    // R2 · 2.72: three people at three desks, only one laptop glows cyan (who sees it first?); on "newest" that glow rises as the newest model
    const dk = S(t, tWho - .05, .7), dOut = sineIO(span(t, tNewest - .2, tNewest + .5)), glow = S(t, tWho + .25, .5);
    const lp = Z.threeDesks(ctx, t, { u: dk, a: (1 - dOut) * clamp(dk * 3), lit: 2, glow, y: 780 + 120 * dOut })[2];
    const nk = sineIO(span(t, tNewest - .25, tNewest + .7)), meet = sineIO(span(t, tDesk - .35, tDesk + .45));
    // R3 · 2.73: no disc: the third person's lit laptop screen rises and grows (the camera pushes in on it); inside it the real shoebox
    // lands on "real job" and the ledger checks run on "own desk" (the motifs of 2.35–2.38), the spark comes out of that screen
    const c0line = (x, y, ww, hh, a) => { if (ww <= 0) return; ctx.fillStyle = rgba(CYAN.body, .55 * a); ctx.beginPath(); ctx.roundRect(x, y, ww, hh, hh / 2); ctx.fill(); };
    if (nk > 0) { const pw = lerp(64, 560, nk), ph = lerp(40, 340, nk), px = lerp(lp[0], SPARK[0], nk), py = lerp(lp[1] - 20, SPARK[1], nk) - 70 * Math.sin(Math.PI * nk);
      ctx.save(); halo(ctx, px, py, pw * .75, .35 + .2 * meet, CYAN.deep, CYAN.body);
      ctx.fillStyle = K.lin(ctx, 0, py - ph / 2, 0, py + ph / 2, [[0, '#123a6a'], [1, '#0a1a44']]); ctx.beginPath(); ctx.roundRect(px - pw / 2, py - ph / 2, pw, ph, lerp(6, 18, nk)); ctx.fill();
      ctx.strokeStyle = rgba(CYAN.body, .8); ctx.lineWidth = lerp(2, 4, nk); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(px - pw / 2, py - ph / 2, pw, ph, lerp(6, 18, nk)); ctx.clip(); const s2 = pw / 560;
      { const gl = span(t, tNewest + .1, tRealJob - .2), ln = S(t, tNewest + .15, .5) * (1 - S(t, tRealJob - .45, .4)); if (ln > 0) for (let j = 0; j < 4; j++) { const k = span(gl, j * .18, j * .18 + .4); c0line(px - 220 * s2, py - 100 * s2 + j * 52 * s2, (j % 2 ? 300 : 420) * s2 * sineIO(k), 14 * s2, ln); }
        if (gl > 0 && gl < 1) { const gx = px - pw / 2 + (pw + 200) * gl - 100; ctx.fillStyle = K.lin(ctx, gx - 80, 0, gx + 80, 0, [[0, rgba(CYAN.core, 0)], [.5, rgba(CYAN.core, .16)], [1, rgba(CYAN.core, 0)]]); ctx.fillRect(gx - 80, py - ph / 2, 160, ph); } }
      const bk = sineIO(span(t, tRealJob - .45, tRealJob + .35)); if (bk > 0) K.shoebox(ctx, lerp(px + 520, px - 130 * s2, bk), py + 95 * s2 - 40 * Math.sin(Math.PI * bk), .72 * s2, t, { trade: 'cake', open: S(t, tOwnDesk - .3, .5) });
      const lu = S(t, tOwnDesk - .35, .6); if (lu > 0) K.ledgerPage(ctx, px + 20 * s2, py - 140 * s2, 230 * s2, 270 * s2, t, { rows: 6, head: 'BOOKS', u: lu, ticks: span(t, tOwnDesk - .1, tDesk + .7), pencil: 0, seed: 11 });
      ctx.restore(); }
    const sp = S(t, tDesk + .2, .7); if (sp > 0) { const k = Math.sin(Math.PI * clamp(sp * .8 + .2)) ; halo(ctx, SPARK[0], SPARK[1], 160 * expoOut(sp), .9 * Math.max(.5, k), GOLD.base, GOLD.core);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.core, .8 * k); ctx.lineWidth = 3; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + .3, r0 = 20 + 40 * sp, r1 = r0 + 60 * expoOut(sp); ctx.beginPath(); ctx.moveTo(SPARK[0] + Math.cos(a) * r0, SPARK[1] + Math.sin(a) * r0); ctx.lineTo(SPARK[0] + Math.cos(a) * r1, SPARK[1] + Math.sin(a) * r1); ctx.stroke(); } ctx.restore(); }
    ctx.restore();
    lab(ctx, 'WHO SEES IT FIRST?', 960, lerp(400, 190, sineIO(span(t, tNewest - .3, tNewest + .5))), S(t, tWho - .1), { size: 64, align: 'center', col: P.cream });
    const fo = 1 - S(t, tDesk - .4, .4);
    lab(ctx, 'THE NEWEST MODEL', 400, 540, S(t, tNewest + .35) * fo, { size: 36, align: 'center', col: CYAN.body }); lab(ctx, 'THIS WEEK', 400, 594, S(t, tThatWeek - .1) * fo, { size: 36, align: 'center', col: CYAN.body });
    lab(ctx, 'A REAL JOB', 1530, 540, S(t, tRealJob - .1) * fo, { size: 36, align: 'center' }); lab(ctx, 'YOUR DESK', 1530, 594, S(t, tOwnDesk - .1) * fo, { size: 36, align: 'center', col: GOLD.lit });
  }
  // ================================================================ Q · P2.36–P2.37 your phone: open an app, a job in plain words · SAM ALTMAN · +1 customer
  const tNeverU = w('2.74', 'never'), tSmall = w('2.74', 'small'), tOpenA = w('2.75', 'Open'), tChat = w('2.75', 'ChatGPT'), tGiveJ = w('2.76', 'Give'), tJobO = w('2.76', 'job'), tPlain = w('2.76', 'plain'), tAsk = w('2.76', 'ask'), tColl = w('2.76', 'colleague');
  const tSam = w('2.77', 'Sam'), tOpenAI = w('2.77', 'OpenAI'), tBehind = w('2.77', 'behind'), tBeginner = w('2.78', 'beginner'), tCustomer = w('2.78', 'customer'), tYearsI = w('2.79', 'Years'), tListen = w('2.79', 'listen'), tTiming = w('2.79', 'timing');
  const phoneQ = (t) => { const side = sineIO(span(t, r('2.77') - .6, tSam + .3)), back2 = sineIO(span(t, tYearsI - .2, tTiming + .1));
    return { x: lerp(lerp(960, 600, side), 960, back2), y: lerp(lerp(520, 540, side), lerp(540, 760, back2), back2), h: lerp(lerp(780, 660, side), 1300, back2), rot: lerp(lerp(.035, -.03, side), 0, back2) }; };
  const TILE = [228, 300, 92], VID = [20, 140, 360, 202.5];   // VID: the 16:9 video in the chat (phone screen coords)   // the app tile on the home screen (screen coords 400 × 820): x, y, size
  function phoneScreen(c, w0, h0, t) {
    c.fillStyle = K.lin(c, 0, 0, 0, h0, [[0, '#121a4c'], [1, '#0a1036']]); c.fillRect(0, 0, w0, h0);
    // home: a grid of dim app tiles, one with the model's disc (the step is small: one tap)
    for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) { const x = 50 + i * 120, y = 110 + j * 130; if (x + 46 === TILE[0] + 0 && y === TILE[1]) continue; c.fillStyle = rgba('#3a4680', .55); c.beginPath(); c.roundRect(x, y, 92, 92, 22); c.fill(); }
    const tap = S(t, tSmall - .1, .5), [tx, ty, ts] = TILE; c.fillStyle = mixHex('#1b2a6a', CYAN.deep, .6 + .4 * tap); c.beginPath(); c.roundRect(tx - ts / 2, ty, ts, ts, 22); c.fill(); K.disc(c, tx, ty + ts / 2, 24, t, { think: .4 });
    if (tap > 0 && tap < 1) { c.strokeStyle = rgba(GOLD.lit, .8 * (1 - tap)); c.lineWidth = 4; c.beginPath(); c.arc(tx, ty + ts / 2, 30 + 60 * tap, 0, TAU); c.stroke(); }
    // the app opens out of its tile
    const op = sineIO(span(t, tOpenA - .1, tOpenA + .55)); if (op <= 0) return;
    const rx = lerp(tx - ts / 2, 0, op), ry = lerp(ty, 0, op), rw = lerp(ts, w0, op), rh = lerp(ts, h0, op);
    c.save(); c.beginPath(); c.roundRect(rx, ry, rw, rh, lerp(22, 0, op)); c.clip(); c.fillStyle = '#0e1640'; c.fillRect(0, 0, w0, h0);
    // R3 · 2.75: the screen lights up from the tap point, an input field with a blinking cursor waits for your job
    { const lg = span(t, tOpenA - .1, tOpenA + .9); if (lg > 0 && lg < 1) { c.fillStyle = K.rad(c, tx, ty + ts / 2, 80 + 700 * expoOut(lg), [[0, rgba(CYAN.body, .32 * (1 - lg))], [1, rgba(CYAN.body, 0)]]); c.fillRect(0, 0, w0, h0); }
      const fu = S(t, tChat - .05, .45); if (fu > 0) { c.save(); c.globalAlpha *= fu; c.fillStyle = '#1a2668'; c.beginPath(); c.roundRect(24, h0 - 76, w0 - 100, 52, 26); c.fill(); c.strokeStyle = rgba(CYAN.body, .5); c.lineWidth = 2; c.stroke();
        if (t < tPlain - .2 && Math.floor((t - tChat) * 2.2) % 2 === 0) { c.fillStyle = P.cream; c.fillRect(48, h0 - 64, 3, 28); } c.restore(); } }
    c.fillStyle = '#16205a'; c.fillRect(0, 0, w0, 110); K.T(c, 'CHATGPT', w0 / 2, 72, { size: 30, weight: 600, col: P.cream, align: 'center', spacing: .1, a: S(t, tChat - .15, .4) });
    // the job: a photo of receipts, then your message in plain words (lines grow), then SEND lights
    const ph = S(t, tJobO - .1, .5); if (ph > 0) { c.save(); c.globalAlpha *= clamp(ph * 2); const py = 470 + (1 - expoOut(ph)) * 40; c.fillStyle = PAPER.body; c.beginPath(); c.roundRect(150, py, 220, 130, 12); c.fill(); for (let i = 0; i < 3; i++) { c.save(); c.translate(200 + i * 58, py + 64); c.rotate((i - 1) * .18); c.fillStyle = PAPER.lit; c.fillRect(-26, -40, 52, 80); c.fillStyle = rgba(PAPER.ink2, .6); for (let q = 0; q < 4; q++) c.fillRect(-18, -28 + q * 16, 26 + (q % 2) * 8, 5); c.restore(); } c.restore(); }
    const tl = span(t, tPlain - .2, tColl + .3); if (tl > 0) { c.save(); c.fillStyle = mixHex('#2a3a7a', GOLD.shade, .35); c.beginPath(); c.roundRect(60, 620, 310, 120, 18); c.fill(); for (let j = 0; j < 4; j++) { const k = span(tl, j * .22, j * .22 + .3); if (k <= 0) continue; c.fillStyle = rgba(P.cream, .6); c.fillRect(82, 646 + j * 22, 260 * (j % 2 ? .7 : 1) * k, 8); } c.restore(); }
    const sd = S(t, tColl + .1, .4); c.fillStyle = mixHex('#2a3a7a', GOLD.lit, sd); c.beginPath(); c.arc(w0 - 50, h0 - 40, 24, 0, TAU); c.fill();
    // 2.79: a video waits in the chat (the next voice lives in here)
    const vu = S(t, tYearsI - .1, .5); if (vu > 0) { const vy = VID[1] + (1 - expoOut(vu)) * 30; c.save(); c.globalAlpha *= vu; c.fillStyle = '#05070f'; c.beginPath(); c.roundRect(VID[0], vy, VID[2], VID[3], 10); c.fill();
      c.save(); c.beginPath(); c.roundRect(VID[0], vy, VID[2], VID[3], 10); c.clip(); if (C1F) { const sc2 = Math.max(VID[2] / C1F.width, VID[3] / C1F.height); c.drawImage(C1F, VID[0] + VID[2] / 2 - C1F.width * sc2 / 2, vy + VID[3] / 2 - C1F.height * sc2 / 2, C1F.width * sc2, C1F.height * sc2); } c.restore();
      // about TIMING: a clock face in the corner of the video, its hand sweeps on "timing", and the video's time line under it
      const tm = span(t, tTiming - .3, tTiming + .9), pl = S(t, tListen - .1, .5) * (1 - span(t, tTiming + .2, tTiming + .6)); c.fillStyle = rgba('#05070f', .55 * pl); c.beginPath(); c.arc(VID[0] + VID[2] / 2, vy + VID[3] / 2, 30, 0, TAU); c.fill(); c.fillStyle = rgba(P.cream, .9 * pl); c.beginPath(); c.moveTo(VID[0] + VID[2] / 2 - 9, vy + VID[3] / 2 - 15); c.lineTo(VID[0] + VID[2] / 2 - 9, vy + VID[3] / 2 + 15); c.lineTo(VID[0] + VID[2] / 2 + 16, vy + VID[3] / 2); c.closePath(); c.fill();
      // R3: the clock moved out of the video (it was ~25 px): see sceneQ, a big clock beside the video window
      c.fillStyle = rgba(P.cream, .3); c.fillRect(VID[0] + 12, vy + VID[3] - 12, VID[2] - 24, 4); c.fillStyle = GOLD.lit; c.fillRect(VID[0] + 12, vy + VID[3] - 12, (VID[2] - 24) * (.08 + .1 * tm), 4);
      c.restore(); }
    c.restore();
  }
  function sceneQ(ctx, t) {
    K.night(ctx, t, { glow: [960, 440, 1000, .34], stars: 30, seed: 91 });
    const q = phoneQ(t); K.phoneUI(ctx, t, { ...q, glow: .7, screenFn: (c, w0, h0) => phoneScreen(c, w0, h0, t) });
    const fo = 1 - S(t, r('2.77') - .6, .4);
    lab(ctx, 'ONE TAP', 520, 520, S(t, tSmall - .1) * (1 - S(t, tOpenA + .7, .4)), { size: 40, align: 'center', col: GOLD.lit });
    lab(ctx, 'A JOB YOU PUT OFF', 1420, 470, S(t, tJobO - .1) * fo, { size: 34, align: 'center' }); lab(ctx, 'IN PLAIN WORDS', 1420, 530, S(t, tPlain - .1) * fo, { size: 34, align: 'center', col: GOLD.lit });
    // the name card (from the app header: a dashed line), the crowd of customers and the one beginner who joins
    const nc = S(t, tSam - .15, .5) * (1 - S(t, tYearsI - .2, .6)), sl = expoIn(span(t, tYearsI - .2, tListen + .2));
    if (nc > 0) { ctx.save(); ctx.globalAlpha *= nc; ctx.translate(500 * sl, 0);
      const hk = S(t, tBehind - .1, .6); if (hk > 0) { const k = q.h / 860, hx = q.x + 120 * k, hy = q.y - 410 * k + 50 * k; ctx.strokeStyle = rgba(GOLD.lit, .6); ctx.lineWidth = 2.5; ctx.setLineDash([9, 9]); ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(lerp(hx, 1000, sineIO(hk)), lerp(hy, 330, sineIO(hk))); ctx.stroke(); ctx.setLineDash([]); }
      ctx.fillStyle = rgba(GOLD.lit, .9); ctx.fillRect(1000, 340, 6, 200 * expoOut(nc));
      K.big(ctx, [['Sam Altman', 0]], 1030, 430, 96, nc, { col: P.cream });
      lab(ctx, 'CEO · OPENAI', 1034, 490, S(t, tOpenAI - .1), { size: 38, col: GOLD.lit });
      lab(ctx, 'THE COMPANY BEHIND CHATGPT', 1034, 540, S(t, tBehind - .1), { size: 26 });
      Z.crowd(ctx, 1040, 640, 14, 4, t, { u: S(t, w('2.78', 'Every') - .2, .9), join: S(t, tBeginner - .1, .9) });
      K.tag(ctx, '+1 CUSTOMER', 1640, 610, S(t, tCustomer - .1, .5), { size: 30, col: GOLD.shade });
      ctx.restore(); }
    // R3 · 2.79 "timing": a clock (≥ 70 px) beside the video window, its hand runs and sweeps a full turn on "timing"; it grows with the
    // phone as it is pulled up and fades out before the video goes full frame (the portal into C1)
    const ck = S(t, tListen - .15, .5) * (1 - S(t, (C1 ? C1.start : e('2.79') + .5) - 1.1, .3));
    if (ck > 0) { const [vx, vy, vw, vh] = phoneWin(t), k = q.h / 860, R = 40 * k, cx = vx + vw + R + 28 * k, cy = vy + vh / 2 - 10 * k, tm = span(t, tTiming - .3, tTiming + .9);
      ctx.save(); ctx.globalAlpha *= ck; ctx.translate(cx, cy); ctx.scale(.85 + .15 * expoOut(ck), .85 + .15 * expoOut(ck));
      halo(ctx, 0, 0, R * 1.8, .35 + .3 * Math.sin(Math.PI * tm), GOLD.base, GOLD.core);
      ctx.fillStyle = '#0b1238'; ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill(); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = Math.max(3, R * .08); ctx.stroke();
      for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.strokeStyle = rgba(P.cream, i % 3 ? .4 : .85); ctx.lineWidth = i % 3 ? 2 : 3.5; ctx.beginPath(); ctx.moveTo(Math.cos(a) * R * .72, Math.sin(a) * R * .72); ctx.lineTo(Math.cos(a) * R * .86, Math.sin(a) * R * .86); ctx.stroke(); }
      const ha = -Math.PI / 2 + TAU * expoOut(tm) + (t - tListen) * 1.2, hb = -Math.PI / 2 + .9 + (t - tListen) * .1; ctx.lineCap = 'round';
      ctx.strokeStyle = P.cream; ctx.lineWidth = Math.max(3, R * .09); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(hb) * R * .45, Math.sin(hb) * R * .45); ctx.stroke();
      ctx.strokeStyle = GOLD.lit; ctx.lineWidth = Math.max(2.5, R * .06); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ha) * R * .7, Math.sin(ha) * R * .7); ctx.stroke();
      ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(0, 0, R * .08, 0, TAU); ctx.fill(); ctx.restore();
      lab(ctx, 'TIMING', cx, cy + R + 52, ck * S(t, tTiming - .1, .4), { size: 36, align: 'center', col: GOLD.lit }); }
  }
  // R2: the portal into C1 opens from the 16:9 video in the chat (not the whole tall screen: no black upright frame, no hand inside)
  const phoneWin = (t) => { const q = phoneQ(t), k = q.h / 860, cx = q.x + K.drift(t, 3, 1), cy = q.y + K.drift(t, 4, 6); return [cx + (VID[0] - 200) * k, cy + (VID[1] - 410) * k, VID[2] * k, VID[3] * k]; };

  // ================================================================ the shots (one per MOTION row group) and their carriers
  const winLaptop = (t) => { const c = camO(t), [x, y, ww, hh] = OFFICE.screen, [ax, ay] = K.camPt(c, x, y); return [ax, ay, ww * c.z, hh * c.z]; };
  add('P2.03', '2.05', officeDraw, null, { pre: .3 });
  add('P2.04', '2.07', officeDraw); add('P2.05', '2.08', officeDraw); add('P2.06', '2.10', officeDraw); add('P2.07', '2.11', officeDraw);
  add('P2.08', '2.12', officeDraw, K.out.portal(winLaptop, { lead: .45, dur: 1.15, ease: sineIO, fadeFrom: .05, fadeTo: .45 }));
  add('P2.09', '2.14', sceneD); add('P2.10', '2.17', sceneD, K.out.pull(winLaptop, { lead: .5, dur: 1.15, ease: sineIO, fadeFrom: .5, fadeTo: .95, radius: 8 }));
  add('P2.11', '2.20', officeDraw, null, { pre: .1 }); add('P2.12', '2.22', officeDraw);
  const winBar = (t) => { const c = camO(t), sc = OFFICE.screen; return Z.win169(c, sc[0] + sc[2] * .3, sc[1] + sc[3] - 23, 70); };
  add('P2.13', '2.24', officeDraw, K.out.portal(winBar, { lead: .45, dur: 1.1, ease: sineIO, fadeFrom: .05, fadeTo: .45 }));
  add('P2.14', '2.25', sceneF, null, { pre: .1 }); add('P2.15', '2.27', sceneF);
  const winBook = (t) => { const c = camO(t), [x, y] = K.camPt(c, 790, 690); return [x, y, 250 * c.z, 250 * 9 / 16 * c.z]; };
  add('P2.16', '2.28', sceneF, K.out.pull(winBook, { lead: .5, dur: 1.1, ease: sineIO, fadeFrom: .5, fadeTo: .95, radius: 6 }));
  add('P2.17', '2.31', officeDraw, null, { pre: .15 }); add('P2.18', '2.33', officeDraw); add('P2.19', '2.34', officeDraw);
  const winStreetOffice = (cf) => (t) => { const c = cf(t), [x, y, ww, hh] = STREET.win.office; return Z.win169(c, x + ww / 2, y + hh / 2, ww * 1.05); };
  // R2: the ledger page shrinks into the blank headline board of the street (paper → paper; the board is where the camera starts)
  const winBoard = (t) => Z.win169(camH(t), BOARD[0] + BOARD[2] / 2, BOARD[1] + BOARD[3] / 2, BOARD[2] * .9);
  add('P2.20', '2.37', officeDraw, K.out.pull(winBoard, { lead: .5, dur: 1.15, ease: sineIO, fadeFrom: .5, fadeTo: .95 }));
  // P2.21 → P2.22: push into the office window; the week strip stays where it is (screen space) and carries over
  const intoOffice = K.out.fn((ctx, u, dA, dB, t) => { K.portal(ctx, u, winStreetOffice(camH)(t), (c) => streetH(c, t), (c) => officeDraw(c, t, { noWeek: true }), { ease: sineIO, fadeFrom: .05, fadeTo: .45 }); weekI(ctx, t); }, { lead: .45, dur: 1.1 });
  add('P2.21', '2.41', streetHW, intoOffice, { pre: .1 });
  add('P2.22', '2.43', officeI);
  const winOfficeWin = (t) => { const c = camO(t), [x, y, ww, hh] = OFFICE.win; return Z.win169(c, x + ww / 2, y + hh / 2, ww * .9); };
  add('P2.23', '2.45', officeI, K.out.portal(winOfficeWin, { lead: .45, dur: 1.15, ease: sineIO, fadeFrom: .05, fadeTo: .45 }));
  add('P2.24', '2.47', sceneJ, null, { pre: .1 });
  add('P2.25', '2.48', sceneJ, K.out.pull(winStreetOffice(camK), { lead: .55, dur: 1.15, ease: sineIO, fadeFrom: .5, fadeTo: .95 }));
  add('P2.26', '2.50', sceneK, K.out.cut(), { pre: .1 });
  add('P2.27', '2.52', sceneL, null, { pre: (R) => R['2.52'] - MR2 });
  add('P2.28', '2.54', sceneL);
  // P2.29 → P2.30: the camera tilts up; the six lit TUE tiles fly up and become the first six release ticks
  const tilesUp = Z.pan(0, -H, { lead: .55, dur: 1.3, over: (ctx, e, t) => { const c = camL(t); for (let k = 0; k < 6; k++) { const [rx, ry, rw, rh] = tueRect(k), [sx, sy, z] = K.camPt(c, rx + rw / 2, ry + rh / 2), a0 = [sx, sy + H * e], b0 = [tick1(k)[0], Y1 - 31 - H * (1 - e)];
    const ee = sineIO(e), x = lerp(a0[0], tick1(k)[0], ee), y = lerp(a0[1] - H * e * 0, Y1 - 31, ee), ww = lerp(rw * z, 6, ee), hh = lerp(rh * z, 62, ee); ctx.fillStyle = mixHex(GOLD.lit, CYAN.body, ee); ctx.beginPath(); ctx.roundRect(x - ww / 2, y - hh / 2, ww, hh, lerp(8, 3, ee)); ctx.fill(); } } });
  add('P2.29', '2.58', sceneL, tilesUp);
  add('P2.30', '2.59', sceneM, Z.pan(W, 0, { lead: .6, dur: 1.4, over: (ctx, e, t) => { const ee = sineIO(e), x = lerp(lerp(AX[0], AX[1], (N2 - .5) / N2) - W * e, 430, ee), y = lerp(Y2 - 31, 410, ee), ww = lerp(6, 100, ee), hh = lerp(62, 50, ee); ctx.fillStyle = mixHex(CYAN.body, BOX.base, ee); ctx.globalAlpha *= 1 - span(e, .85, 1); ctx.beginPath(); ctx.roundRect(x - ww / 2, y - hh / 2, ww, hh, 4); ctx.fill(); ctx.globalAlpha = 1; } }));
  add('P2.31', '2.61', sceneN);
  add('P2.32', '2.64', sceneN, K.out.portal(() => [800, 470, 320, 180], { lead: .45, dur: 1.15, ease: sineIO, fadeFrom: .05, fadeTo: .5 }));
  add('P2.33', '2.68', sceneO, K.out.slide({ lead: .4, dur: 1.0 }), { pre: .1 });
  add('P2.34', '2.69', sceneP); add('P2.35', '2.72', sceneP, K.out.iris(() => [SPARK[0], SPARK[1], 50], { lead: .3, dur: 1.15, pushA: .4 }));
  add('P2.36', '2.74', sceneQ, null, { pre: .1 });
  add('P2.37', '2.77', sceneQ, C1 ? K.out.portal(phoneWin, { lead: .85, dur: 1.3, ease: sineIO, fadeFrom: .1, fadeTo: .55, radius: 30 }) : K.out.cut());
  // carriers between scenes that are not on the shot above: P2.02 → office (portal above), P2.20 → street (pull above)
  return shots;
}
