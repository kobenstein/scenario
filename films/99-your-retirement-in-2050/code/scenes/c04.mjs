// Film 99 · c04 "THE PUZZLE" (2.08–2.24, B1). One shot, one camera travelling right along four stations; the puzzle board lives above them
// and comes down whenever a piece leaves it or goes back in (the pieces read as ONE puzzle, not a list):
// '2.08' SOUNDS LIKE A FANTASY? over an empty board of three dashed slots (2.08); the board rises, the world appears below it as dots and gold
//    lights come on where pieces already work (2.09); the world dims, the board comes back and its slots glow in turn (2.10).
//    PIECE 1 grows out of the first slot (chapter card: PIECE 1 OF 3 · A pension for everyone) and becomes the header; New Zealand: its outline,
//    a letterbox, the envelope rises out of it: AT 65 · IF YOU LIVED THERE LONG ENOUGH (2.11); INCOME? ASSETS? crossed out (2.12); the camera
//    travels on to Mexico: every figure over 65 gets the envelope (2.13), the constitution sheet (2.14); on to two people, one beside the
//    machine that took their job, one caring for a parent: both get the envelope (2.15). The board comes down, piece 1 drops into its slot:
//    WHO PAYS FOR IT WHEN PAYCHECKS SHRINK? (2.16). PIECE 2 grows out of the second slot (chapter card: PIECE 2 OF 3 · A fixed share); on to
//    Bolivia: the gas flame (2.17), its gold slice, coins from the slice into the pension envelope (2.18), 9 OF 10 · ≈ 1 % (2.19), the flame
//    shrinks: −35 % (2.20), a tag 2026 RAISE ? (2.21), the foreign loan under the envelope (2.22), piece 2 drops into its slot (2.23); the
//    flame glides to the centre and dies, its slice with it, until only the hollow wedge is left (2.24).
//    carrier: the hollow wedge at K.SEAM_WEDGE on the default ground (c05's first frame is the identical picture; a 1 s blend of the two) →
import * as K from '../lib/f99_kit.mjs';
import { sayLine, camApply, camPt, camKeys, glyphGrid, board, BOARD_TABS, mailbox, formBox, burner, goldSliceSimple, hangTag } from '../lib/f99_b1.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, big, caps, drift, GOLD, CYAN, STEEL, INK, PAPER, NIGHT, AMBER, T, halo } = K;

// the four stations along the camera's way (world x of their centres; the camera centres each in turn)
const XNZ = 960, XMX = 2560, XPR = 4160, XBO = 5760;
const SW = K.SEAM_WEDGE;
const BUR = [XBO - 60, 540, 165];                                  // Bolivia's burner (world), it glides to SEAM_WEDGE in 2.24
const ENVB = [XBO + 540, 450, 240];                                // the pension envelope on Bolivia's outline (world)
const HEAD = [172, 258, 100];                                     // the chapter header: the piece top left (screen)
const CARD = [960, 392, 240];                                     // the chapter card: the piece big in the centre (screen)
// a keyed track of number arrays: keys [[t, vals, d = 1, ease = quartIO]] — each key glides in from its time over d
const track = (keys) => (t) => { let v = keys[0][1].slice(); for (let i = 1; i < keys.length; i++) { const [tk, vk, d = 1, ez = quartIO] = keys[i]; const e = ez(span(t, tk, tk + d)); if (e <= 0) break; v = v.map((x, j) => lerp(x, vk[j], e)); } return v; };
const bump = (t, a, b, c, d) => span(t, a, b) * (1 - span(t, c, d));
// the dashed hollow wedge (identical to c05's first frame when at SEAM_WEDGE with a = 1)
function hollow(ctx, x, y, r, a) { if (a <= 0) return; ctx.save(); ctx.setLineDash([8, 7]); ctx.strokeStyle = rgba(GOLD.lit, .55 * a); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, SW.a0, SW.a1); ctx.closePath(); ctx.stroke(); ctx.restore(); }

export default async function c04(Tm, R) {
  const r = (id) => R[id], w = (ph, after) => Tm.G(ph, 0, after - .3);
  const t208 = r('2.08'), t209 = r('2.09'), t210 = r('2.10'), t211 = r('2.11'), t212 = r('2.12'), t213 = r('2.13'), t214 = r('2.14'), t215 = r('2.15'), t216 = r('2.16');
  const t217 = r('2.17'), t218 = r('2.18'), t219 = r('2.19'), t220 = r('2.20'), t221 = r('2.21'), t222 = r('2.22'), t223 = r('2.23'), t224 = r('2.24');
  const tFan = w('fantasy', t208);
  const tPcs = w('pieces already', t209), tWork = w('already work', t209), tSome = w('somewhere', t209), tEarth = w('Earth', t209);
  const tTrick = w('trick', t210), tFit = w('fitting', t210), tPcs10 = w('pieces together', t210), tTog = w('together', t210);
  const tNZ = w('New Zealand', t211), tEvr = w('everyone who', t211), tLong = w('long enough', t211), tPen11 = w('pension at', t211), tSix5 = w('sixty-five', t211);
  const tQs = w('questions', t212), tInc = w('income', t212), tAss = w('assets', t212);
  const tMex = w('Mexico', t213), tPays13 = w('pays a', t213), tEvr13 = w('everyone over', t213), tSix13 = w('sixty-five', t213);
  const tCon = w('constitution', t214);
  const tMach = w('machine took', t215), tJob = w('your job', t215), tCare = w('caring', t215), tPar = w('parents', t215);
  const tWho = w('who pays', t216), tFor16 = w('for it', t216), tWhen = w('when paychecks', t216), tPay16 = w('paychecks shrink', t216), tShr = w('shrink', t216);
  const tBol = w('Bolivia found', t217), tAns = w('one answer', t217);
  const tGas = w('gas money', t218), tPen18 = w('pension for', t218), tSixty = w('sixty', t218);
  const tReach = w('reached', t219), tNine = w('nine', t219), tBolv = w('Bolivians', t219), tPct = w('one percent', t219);
  const tGasIs = w('gas is', t220), tRun = w('running', t220);
  const tRaise = w('raise', t221);
  const tFor = w('foreign', t222), tLoans = w('loans', t222);
  const tWorks = w('works', t223);
  const tShare = w('share of', t224), tRuns = w('runs out', t224), tWith = w('with it', t224);
  const tEnd = r('2.25') - .4;                                     // the blend into c05 starts here: from now on c04 = c05's frame 0

  // the camera: the hub (board + world) and New Zealand share the first station; then it travels right, station by station
  const cam = camKeys([
    { t: 0, z: 1, cx: XNZ, cy: 540 },
    { t: tPcs - .2, z: .97, cx: XNZ, cy: 556, d: 2.4 },
    { t: tTrick, z: 1, cx: XNZ, cy: 540, d: 2.0 },
    { t: tNZ + .4, z: 1.035, cx: XNZ + 24, cy: 536, d: 5.5 },        // New Zealand: a slow push
    { t: tMex - .1, z: 1, cx: XMX, cy: 540, d: 2.1 },               // → Mexico
    { t: tEvr13, z: 1.03, cx: XMX - 16, cy: 536, d: 4.5 },
    { t: t215 + 1.0, z: 1, cx: XPR, cy: 540, d: 2.0 },              // → the two people
    { t: tWho - .2, z: .965, cx: XPR, cy: 556, d: 2.0 },            // the board comes down: a little room above
    { t: tBol - .1, z: 1, cx: XBO, cy: 540, d: 2.1 },               // → Bolivia
    { t: tReach, z: 1.03, cx: XBO + 18, cy: 536, d: 5 },
    { t: tWorks, z: 1.0, cx: XBO, cy: 540, d: 2.2 },
  ], 1.6);

  // the board (screen): [x, y, s, a] — down, up for the world, back, away, down for piece 1, away, down for piece 2, away
  const boardAt = track([[0, [960, 600, 230, 1]],
    [tPcs - .7, [960, 205, 100, 1], 1.2], [tTrick - .4, [960, 470, 200, 1], 1.3], [tNZ + .1, [960, -170, 150, 0], 1.3],
    [tWho - 1.0, [960, 262, 150, 1], 1.0], [tBol + .3, [960, -170, 150, 0], 1.3],
    [tWorks - 1.7, [960, 215, 120, 1], 1.0], [tShare - .4, [960, 40, 100, 0], 1.2]]);
  const slotOf = (b, i) => [b[0] + (i - 1) * b[2], b[1], b[2]];
  // the two pieces (screen): [x, y, s] — grows out of its slot → the chapter card → the header → back into its slot
  const land1 = tWho + .1, land2 = tWorks;
  const p1At = track([[0, [760, 470, 200]], [tNZ - .1, CARD, .8], [tNZ + 1.3, HEAD, .8], [land1 - .8, [810, 262, 150], .8]]);
  const p2At = track([[0, [960, 262, 150]], [tBol - .2, CARD, .8], [tAns + .5, HEAD, .8], [land2 - .9, [960, 215, 120], .9]]);

  const S = { id: '2.08', out: { k: 'fn', lead: .4, dur: 1.0, fn: (ctx, u, dA, dB) => { dA(ctx); ctx.save(); ctx.globalAlpha = K.sineIO(u); dB(ctx); ctx.restore(); } },
    draw(ctx, t, s) {
      K.ground(ctx, t, K.seamGround(t, r('2.25')));   // the pool sinks in the pause after 'runs out with it.' (= c05's start)
      const c = cam(t), b = boardAt(t);
      // ---------------------------------------------------------------- 2.08–2.10 (screen): the question, the world of the pieces
      K.question(ctx, 'Sounds like a fantasy?', 960, 330, 88, span(t, t208 - .25, tFan + .3) * (1 - span(t, tPcs - 1.0, tPcs - .45)), { warm: 'fantasy' });
      const mapA = bump(t, tPcs - .9, tPcs + .1, tNZ - .5, tNZ + .5) * (1 - .75 * span(t, tTrick - .2, tTrick + .7));
      if (mapA > 0) { const pl = (tw) => span(t, tw - .15, tw + .5);
        K.worldDots(ctx, t, { x: 310, y: 330, w: 1300, u: span(t, tPcs - 1.0, tPcs + 1.0), a: mapA, hi: t < tSome ? 'NZ' : 'BOLIVIA',
          places: { NZ: pl(tWork), MEXICO: pl(tWork + .3), BOLIVIA: pl(tWork + .6), CANADA: pl(tSome), NORWAY: pl(tSome + .35) } });
        caps(ctx, 'MOST OF THE PIECES ALREADY WORK', 960, 312, span(t, tWork - .1, tWork + .4) * (1 - span(t, tTrick - .4, tTrick)), { size: 26, col: GOLD.lit, align: 'center', spacing: .26 }); }

      // ---------------------------------------------------------------- the stations (world, under the camera)
      ctx.save(); camApply(ctx, c);
      const near = (X) => Math.abs((X - c.cx) * c.z) < 1900, stA = (X) => 1 - span(Math.abs(X - c.cx) * c.z, 1150, 1550);
      // NEW ZEALAND (2.11–2.12)
      if (near(XNZ) && t > tNZ - 1) { ctx.save(); ctx.globalAlpha *= stA(XNZ);
        K.outline(ctx, 'NZ', XNZ + 250, 230, 380, 520, t, { u: span(t, tEvr - .3, tEvr + 1.0), label: 'NEW ZEALAND' });
        const env = span(t, tPen11 - .3, tPen11 + .6);
        if (env > 0) halo(ctx, XNZ - 40, 500, 150, .45 * env, GOLD.lit, GOLD.core);
        mailbox(ctx, XNZ - 40, 660, 230, t, { u: span(t, tLong - .6, tLong + .4), env });
        caps(ctx, 'IF YOU LIVED THERE LONG ENOUGH', XNZ - 846, 566, span(t, tLong - .1, tLong + .4), { size: 26, col: P.cream, spacing: .2 });
        big(ctx, [['At 65', .85]], XNZ - 850, 506, 112, span(t, tSix5 - .15, tSix5 + .35));
        formBox(ctx, XNZ - 850, 626, 330, 'INCOME?', t, { u: span(t, tQs - .2, tQs + .5), cross: span(t, tInc - .05, tInc + .35) });
        formBox(ctx, XNZ - 850, 716, 330, 'ASSETS?', t, { u: span(t, tQs, tQs + .7), cross: span(t, tAss - .05, tAss + .35) });
        ctx.restore();
      }
      // MEXICO (2.13–2.14): every figure over 65 gets the envelope; the constitution sheet
      if (near(XMX) && t > tMex - 2) { ctx.save(); ctx.globalAlpha *= stA(XMX);
        K.outline(ctx, 'MEXICO', XMX + 20, 226, 740, 400, t, { u: span(t, tMex - .4, tMex + .9) });
        caps(ctx, 'MEXICO', XMX + 390, 206, span(t, tMex - .1, tMex + .5), { size: 24, col: P.cream, align: 'center', spacing: .25 });
        for (let i = 0; i < 8; i++) { const x = XMX + 74 + i * 92, fu = span(t, tPays13 - .1 + i * .06, tPays13 + .5 + i * .06), te = tEvr13 - .05 + i * .1, lu = span(t, te, te + .55), lit = span(t, te + .35, te + .7);
          K.figGlyph(ctx, x, 800 + (1 - expoOut(fu)) * 14, 96, mixHex(mixHex(P.cream, INK.sub, .35), GOLD.lit, lit), { elder: true, a: clamp(fu * 2) });
          if (lu > 0) { const ey = lerp(560, 676, expoOut(lu)); if (lit > 0) halo(ctx, x + 4, ey, 46, .4 * lit, GOLD.lit, GOLD.core); K.envelope(ctx, x + 4, ey, 58, t, { a: clamp(lu * 3), rot: (i % 2 ? .05 : -.05) * (1 - lu) }); } }
        caps(ctx, 'EVERYONE', XMX - 846, 418, span(t, tEvr13 - .1, tEvr13 + .4), { size: 28, col: GOLD.lit, spacing: .3 });
        big(ctx, [['65+', .9]], XMX - 852, 536, 124, span(t, tSix13 - .15, tSix13 + .35));
        K.doc(ctx, t, { x: XMX - 850, y: 588, w: 470, h: 214, u: span(t, tCon - .55, tCon + .35), head: 'CONSTITUTION OF MEXICO · ARTICLE 4', title: 'Pension for everyone 65+', titleSize: 30, lines: ['Since Dec 2024'], size: 24, seed: 4, rot: -.012 });
        ctx.restore();
      }
      // TWO PEOPLE (2.15): one beside the machine that took their job, one caring for a parent — both get the envelope
      if (near(XPR) && t > t215 - 1) {
        const dim = 1 - .8 * span(t, tWho - .6, tWho + .1), capA = 1 - span(t, tWho - .7, tWho - .2), ph = t;
        ctx.save(); ctx.globalAlpha *= dim * stA(XPR);
        // left: the bench where the work now goes to the machine
        ctx.fillStyle = mixHex(NIGHT.a, STEEL.deep, .55); ctx.fillRect(XPR - 330, 690, 300, 14); for (const lx of [XPR - 318, XPR - 52]) ctx.fillRect(lx, 704, 10, 96);
        K.crate(ctx, XPR - 316, 646, 96, 44, t, { goods: false }); K.crate(ctx, XPR - 210, 652, 80, 38, t, { goods: false });
        K.helper(ctx, XPR - 120, 800, 210, t, { carry: 'crate', dir: -1 });
        K.person(ctx, XPR - 500, 800, 250, { dir: 1, light: 1, back: .2, rim: mixHex(GOLD.lit, P.blue0, .3), look: drift(ph, .04, 2) });
        // right: you with your parent (a person, not the yellow you of 2050): arm in arm
        K.person(ctx, XPR + 250, 800, 250, { dir: 1, light: 1, back: .2, rim: mixHex(GOLD.lit, P.blue0, .3), armR: [.55, .95], look: .08 + drift(ph, .04, 4) });
        K.person(ctx, XPR + 380, 800, 222, { dir: -1, light: 1, back: .25, hair: '#d9d5e8', bun: true, lean: .06, cane: 'L', caneCol: mixHex(P.night0, GOLD.shade, .35), rim: mixHex(GOLD.lit, P.blue0, .4) });
        caps(ctx, 'A MACHINE TOOK YOUR JOB', XPR - 300, 486, span(t, tMach - .1, tMach + .4) * capA, { size: 24, col: P.cream, align: 'center', spacing: .2 });
        caps(ctx, 'YEARS CARING FOR YOUR PARENTS', XPR + 318, 486, span(t, tCare - .2, tCare + .3) * capA, { size: 24, col: P.cream, align: 'center', spacing: .2 });
        // both envelopes come down together on "parents"
        [[XPR - 448, tPar - .2], [XPR + 302, tPar + .05]].forEach(([x, te]) => { const lu = span(t, te, te + .7); if (lu <= 0) return; const ey = lerp(400, 664, expoOut(lu));
          halo(ctx, x, ey, 90, .5 * span(lu, .5, 1), GOLD.lit, GOLD.core); K.envelope(ctx, x, ey, 96, t, { a: clamp(lu * 3), rot: -.06 * (1 - lu) }); });
        ctx.restore();
      }
      // BOLIVIA (2.17–2.23): the outline, the pension envelope, coins, 9 of 10, the loan
      const fadeB = 1 - span(t, tShare - .4, tShare + .5);
      if (near(XBO) && t > tBol - 1.5 && fadeB > 0) {
        ctx.save(); ctx.globalAlpha *= fadeB;
        K.outline(ctx, 'BOLIVIA', XBO + 330, 220, 420, 440, t, { u: span(t, tBol - .2, tBol + 1.0) });
        caps(ctx, 'BOLIVIA', XBO + 540, 712, span(t, tBol + .1, tBol + .7), { size: 24, col: P.cream, align: 'center', spacing: .25 });
        // the loan contract slides in under the envelope (2.22)
        K.doc(ctx, t, { x: XBO + 380, y: 452, w: 330, h: 210, u: span(t, tFor - .5, tFor + .3), head: 'LOAN CONTRACT', lines: ['', '', ''], size: 20, seed: 9, rot: .03 });
        const eu = span(t, tPen18 - .4, tPen18 + .4);
        if (eu > 0) { halo(ctx, ENVB[0], ENVB[1], 200, .35 * eu * (1 - .5 * span(t, tRun - .2, tRun + .8)), GOLD.lit, GOLD.core);
          K.envelope(ctx, ENVB[0], ENVB[1] + (1 - expoOut(eu)) * 40, ENVB[2], t, { a: clamp(eu * 3), label: 'RENTA DIGNIDAD' }); }
        hangTag(ctx, ENVB[0] + 64, ENVB[1] + ENVB[2] * .31, '2026 RAISE ?', t, { u: span(t, tRaise - .5, tRaise + .3), size: 24 });
        // 10 older Bolivians, 9 lit (2.19)
        glyphGrid(ctx, t, { x: XBO + 352, y: 806, n: 10, cols: 10, s: 62, gap: 40, u: span(t, tReach - .4, tReach + .4), k: 9 * span(t, tNine - .1, tNine + 1.0), col: GOLD.lit, elder: true, a: 1 - span(t, tRun - .3, tRun + .3) });
        // the captions (left column)
        const c18 = 1 - span(t, tGasIs - .35, tGasIs + .05), c19 = 1 - span(t, tGasIs - .25, tGasIs + .15);
        caps(ctx, 'A FIXED SHARE OF GAS MONEY', XBO - 846, 420, span(t, tGas - .1, tGas + .4) * c18, { size: 26, col: GOLD.lit, spacing: .2 });
        caps(ctx, '→ A PENSION FOR EVERYONE 60+', XBO - 846, 462, span(t, tSixty - .25, tSixty + .25) * c18, { size: 26, col: P.cream, spacing: .2 });
        caps(ctx, 'RENTA DIGNIDAD · LAW 3791 · 2007', XBO - 846, 508, span(t, tSixty + .2, tSixty + .7) * c18, { size: 20, col: INK.sub, spacing: .2 });
        ctx.save(); ctx.globalAlpha *= c19;
        big(ctx, [['9 of 10', .9]], XBO - 850, 650, 104, span(t, tNine - .12, tNine + .4));
        caps(ctx, 'OLDER BOLIVIANS', XBO - 846, 698, span(t, tBolv - .2, tBolv + .3), { size: 26, col: P.cream, spacing: .2 });
        caps(ctx, '≈ 1 % OF THE ECONOMY', XBO - 846, 752, span(t, tPct - .12, tPct + .38), { size: 26, col: GOLD.lit, spacing: .2 });
        ctx.restore();
        const c20 = span(t, tGasIs - .1, tGasIs + .4);
        caps(ctx, 'GAS EXPORT REVENUE', XBO - 846, 420, c20, { size: 26, col: STEEL.lit, spacing: .2 });
        big(ctx, [['−35 %', 0]], XBO - 852, 532, 104, span(t, tRun - .1, tRun + .4), { col: STEEL.lit });
        caps(ctx, 'JAN–SEP 2025', XBO - 846, 580, span(t, tRun + .1, tRun + .6), { size: 22, col: STEEL.lit, spacing: .2 });
        caps(ctx, 'PAID WITH A FOREIGN LOAN', XBO - 846, 668, span(t, tFor - .15, tFor + .35), { size: 26, col: STEEL.lit, spacing: .2 });
        caps(ctx, 'SENATE APPROVED 17 SEP 2026', XBO - 846, 708, span(t, tLoans - .1, tLoans + .4), { size: 22, col: INK.sub, spacing: .2 });
        ctx.restore();
      }
      ctx.restore();

      // ---------------------------------------------------------------- Bolivia's burner (screen: it glides to SEAM_WEDGE in 2.24)
      const bu = span(t, tAns + .35, tAns + 1.25);
      if (bu > 0) {
        const g = sineIO(span(t, tShare - .25, tEnd)), [bx0, by0] = camPt(c, BUR[0], BUR[1]), bx = lerp(bx0, SW.x, g), by = lerp(by0, SW.y, g), br = lerp(BUR[2] * c.z, SW.r, g);
        const flame = lerp(1, .36, sineIO(span(t, tRun - .25, tRun + .9))) * (1 - sineIO(span(t, tRuns - .35, tWith)));
        const disc = 1 - span(t, tRuns, tWith + .25), su = span(t, tGas - .2, tGas + .6), shr = 1 - sineIO(span(t, tRuns - .1, tWith + .1)), ho = span(t, tRuns - .3, tRuns + .6);
        burner(ctx, bx, by, br, t, { u: bu, flame, a: disc, label: '' });
        caps(ctx, 'GAS MONEY', bx, by + br + 64, span(t, tGas - .2, tGas + .4) * (1 - span(t, tShare - .4, tShare + .2)), { size: 24, col: AMBER.base, align: 'center', spacing: .28 });
        if (su > 0 && shr > 0) goldSliceSimple(ctx, bx, by, br * shr, SW.a0, lerp(SW.a0, SW.a1, sineIO(su)), t, { glow: .5 * shr });
        hollow(ctx, bx, by, br, ho);
        // the last ember of the gas money: a warm glow in the wedge that dies exactly when c05 takes over (its frame 0 has none)
        const emb = .3 * span(t, tRuns, tRuns + .6) * (1 - span(t, tWith - .3, tEnd)); if (emb > 0) { const mm = (SW.a0 + SW.a1) / 2; halo(ctx, bx + Math.cos(mm) * br * .5, by + Math.sin(mm) * br * .5, br * 1.1, emb, GOLD.lit, GOLD.core); }
        // coins from the slice into the envelope (2.18–2.20): one every .35 s until the gas runs low
        const [ex, ey] = camPt(c, ENVB[0], ENVB[1]), m = (SW.a0 + SW.a1) / 2, sx = bx + Math.cos(m) * br * .55, sy = by + Math.sin(m) * br * .55;
        for (let i = 0; i < 40; i++) { const tc = tGas + .25 + i * .35; if (tc > tRun + .5) break; const cu = span(t, tc, tc + .95); if (cu <= 0 || cu >= 1) continue;
          const e = sineIO(cu), x = lerp(sx, ex, e), y = lerp(sy, ey - 10, e) - Math.sin(e * Math.PI) * 150; K.coin(ctx, x, y, 13, { tilt: Math.sin(t * 6 + i), a: clamp((1 - cu) * 6) * clamp(cu * 6) * fadeB }); }
      }

      // ---------------------------------------------------------------- 2.16 the question (screen)
      const qa = 1 - span(t, tBol - .6, tBol - .15);
      if (t > tWho - .3 && qa > 0) { ctx.save(); ctx.globalAlpha *= qa;
        sayLine(ctx, t, [['Who', tWho], ['pays', tWho + .3, .95], ['for it', tFor16], ['when', tWhen], ['paychecks', tPay16], ['shrink?', tShr]], 960, 520, 70, { align: 'center' }); ctx.restore(); }

      // ---------------------------------------------------------------- the board and the pieces (screen)
      const in1 = t >= land1, in2 = t >= land2;
      const hot = [Math.max(bump(t, tFit - .15, tFit + .2, tFit + .6, tFit + 1.4), bump(t, tNZ - .7, tNZ - .4, tNZ - .2, tNZ + .3), in1 ? bump(t, land1 - .05, land1 + .1, land1 + .3, land1 + 1.2) : 0),
        Math.max(bump(t, tPcs10 - .15, tPcs10 + .2, tPcs10 + .6, tPcs10 + 1.4), bump(t, tShr - .1, tShr + .4, tBol - .5, tBol), in2 ? bump(t, land2 - .05, land2 + .1, land2 + .3, land2 + 1.2) : 0),
        bump(t, tTog - .15, tTog + .2, tTog + .6, tTog + 1.4)];
      if (b[3] > 0) {
        const cs = board(ctx, b[0], b[1], b[2], t, { u: span(t, t208 - .75, t208 + .6), hot, a: b[3] });
        // pieces sitting in their slots move with the board
        if (in1) K.piece(ctx, ...cs[0], b[2], t, { tabs: BOARD_TABS[0], hot: hot[0], a: b[3] });
        if (in2) K.piece(ctx, ...cs[1], b[2], t, { tabs: BOARD_TABS[1], hot: hot[1], a: b[3] });
        // the gold tick of 2.23 + A FIXED SHARE WORKS
        const tk = span(t, land2 + .05, land2 + .4);
        if (tk > 0) { const [x, y] = cs[1], s0 = b[2]; ctx.save(); ctx.globalAlpha *= b[3]; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
          const pts = [[x - s0 * .2, y + s0 * .02], [x - s0 * .05, y + s0 * .17], [x + s0 * .24, y - s0 * .18]], L1 = Math.hypot(s0 * .15, s0 * .15), L2 = Math.hypot(s0 * .29, s0 * .35);
          ctx.setLineDash([(L1 + L2) * sineIO(tk), 9999]); ctx.beginPath(); ctx.moveTo(...pts[0]); ctx.lineTo(...pts[1]); ctx.lineTo(...pts[2]); ctx.stroke(); ctx.restore(); }
        caps(ctx, 'A FIXED SHARE WORKS', b[0], b[1] + b[2] * .5 + 52, span(t, land2 - .1, land2 + .4) * b[3], { size: 26, col: GOLD.lit, align: 'center', spacing: .26 });
      }
      // the flying pieces: out of their slot → the chapter card → the header → back into the slot
      const chapter = (n, title, p, tIn, tCard, tHead, tLand) => {
        if (t < tIn || t >= tLand) return;
        const [x, y, sz] = p(t), cardOn = span(t, tCard - .1, tCard + .5) * (1 - span(t, tHead - .3, tHead + .1)), headOn = span(t, tHead + .6, tHead + 1.05) * (1 - span(t, tLand - 1.1, tLand - .7));
        if (cardOn > .02) halo(ctx, x, y, sz * 1.1, .35 * cardOn, GOLD.lit, GOLD.core);
        K.piece(ctx, x, y, sz, t, { tabs: BOARD_TABS[n - 1], u: span(t, tIn, tIn + .5), hot: .3 + .5 * cardOn });
        caps(ctx, `PIECE ${n} OF 3`, CARD[0], 586, cardOn, { size: 28, col: GOLD.lit, align: 'center', spacing: .32 });
        big(ctx, [[title, .5]], CARD[0], 682, 80, cardOn, { align: 'center' });
        caps(ctx, `PIECE ${n} OF 3`, HEAD[0] + 78, 234, headOn, { size: 22, col: GOLD.lit, spacing: .3 });
        big(ctx, [[title, .5]], HEAD[0] + 76, 296, 50, headOn);
      };
      chapter(1, 'A pension for everyone', p1At, tNZ - .65, tNZ + .2, tNZ + 1.3, land1);
      chapter(2, 'A fixed share', p2At, tBol - .75, tBol + .1, tAns + .5, land2);

      // ---------------------------------------------------------------- 2.24 RUNS OUT WITH IT (screen) + the sources
      caps(ctx, 'RUNS OUT WITH IT', 960, 826, span(t, tRuns - .1, tRuns + .4) * (1 - span(t, tWith + .2, tWith + .65)), { size: 30, col: STEEL.lit, align: 'center', spacing: .32 });
      K.source(ctx, 'WORK AND INCOME NZ', bump(t, tEvr, tEvr + .5, tMex - .8, tMex - .3));
      K.source(ctx, 'DOF, 2 DEC 2024', bump(t, tCon - .2, tCon + .3, t215 + .7, t215 + 1.1));
      K.source(ctx, 'HELPAGE INTERNATIONAL · UN', bump(t, tNine, tNine + .5, tGasIs - .4, tGasIs));
      K.source(ctx, 'CORREO DEL SUR', bump(t, tRun, tRun + .5, tFor - .4, tFor));
    } };
  return [S];
}
