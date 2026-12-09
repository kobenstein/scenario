// Film 90 · c10 (B3) · E.07-E.20 + END: society is you → the kernsatz over the leitbild → subscribe 2 · waitlist → the empty booth → end.
// S1 'E.07' (starts at the end of C6: the full clip plate of c09, pixel-identical cut) the plate folds into Altman's post of Nov 30, SOCIETY
//    marked · E.08 the word SOCIETY lifts out of the post, under it a committee table of silhouettes, which folds away to its top line
//    carrier: the table's top line IS the booth's shelf (same place, same width): the booth opens out of it (fn band) →
// S2 'E.09' ANCHOR the booth: your hand picks up the pen        carrier: PULL (the booth shrinks into the lit door of the polling station) →
// S3 'E.10' THE LEITBILD a little further back than in the hook: AMERICA ISN'T TURNING AGAINST AI / IT'S TURNING AGAINST NOT BEING ASKED
//    (ASKED gold) · E.12 the door opens wide, people walk toward it · E.13-15 a quiet SUBSCRIBE mark · E.16-18 WAITLIST · PINNED COMMENT +
//    an arrow down                                                    carrier: PORTAL through the lit door →
// S4 'E.19' the booth, empty: the shelf, the pen on its chain swinging, the ballot · E.20 the ballot's question is wiped and rewritten,
//    WHO DECIDES? rises larger than the far data center (seen through the gap above the booth) · END ~15 s: the camera settles back, the
//    booth in the middle third, lamp, pen, data center line; left and right thirds free for the end cards. Nothing new after E.20.
import * as K from '../lib/f90_kit.mjs';
import { clipPlate } from './clips.mjs';
import { sayLine } from '../lib/f90_b3.mjs';
import { GLOW9, ALT_NAME } from './c09.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, back, bump, big, caps, capsW, measure, GOLD, STEEL, CYAN, NIGHT, INK, PAPER, BOOTH, BALLOT } = K;

const QUESTION = 'Shall a large AI data center be built at the edge of town?';
const PO = { x: 380, y: 250, w: 1160, size: 48 };
const ALT_POST = '… soon society will have to decide how much smarter than people we are comfortable with AI becoming …';
const SHELF = { y: 717, x0: 326, x1: 1594 };   // the booth's shelf line at cam z 1.04 (fx 960, fy 640): the committee table's top sits here
const camTown = (t, a) => ({ z: .9 + .04 * sineIO(span(t, a - 1, a + 24)), x: K.drift(t, 6, 4), y: 10, fx: 1175, fy: 760 });
function doorRect(c, door) {
  const dw = 46 + door * 10, dX = 1175 - dw / 2, dY = 830 - 84, p = K.viewPt(c, 1, dX, dY), q = K.viewPt(c, 1, dX + dw, 830);
  return [p[0], p[1], q[0] - p[0], q[1] - p[1]];
}
const grow = (r, k) => { const cx = r[0] + r[2] / 2, cy = r[1] + r[3] / 2; return [cx - r[2] * k / 2, cy - r[3] * k / 2, r[2] * k, r[3] * k]; };
const door16 = (r) => { const w = r[3] * 16 / 9, cx = r[0] + r[2] / 2; return [cx - w / 2, r[1], w, r[3]]; };

export default async function c10(Tm, R) {
  const c6 = Tm.clip('C6');
  // ================================================================ S1 the post · society is not a committee
  const S1 = { id: 'E.07', pre: R['E.07'] - c6.end, out: { k: 'fn', lead: .12, dur: 1.0, fn: (ctx, u, dA, dB) => {
      const e = quartIO(u), hh = (H + 260) * e, y = SHELF.y;
      dA(ctx); ctx.save(); ctx.beginPath(); ctx.rect(0, y - hh * .66, W, hh); ctx.clip(); dB(ctx); ctx.restore();
      if (e < .98) { ctx.save(); ctx.fillStyle = rgba(GOLD.core, .9 * (1 - e)); ctx.fillRect(0, y - hh * .66 - 2, W, 3); ctx.fillRect(0, y + hh * .34 - 1, W, 3); ctx.restore(); }
    } },
    draw(ctx, t, s) {
      const a = s.a, e8 = s.r('E.08'), e9 = s.r('E.09'), tSo = s.w('society'), tCo = s.w('committee');
      K.ground(ctx, t, { glow: GLOW9 });
      // the post (rises under the folding plate)
      const pu = span(t, a + .3, a + .9), pOut = span(t, e8 - .1, e8 + .7);
      let pr = null;
      if (pu > 0 && pOut < 1) { ctx.save(); ctx.globalAlpha *= 1 - pOut; ctx.translate(0, expoIn(pOut) * 140);
        pr = K.post(ctx, t, { ...PO, u: pu, name: 'Sam Altman', handle: '@sama · X', date: 'Nov 30, 2026', text: ALT_POST, size: PO.size, mark: [2, 2], markU: span(t, tSo - .1, tSo + .4), via: 'REBUILT · EXACT WORDING' });
        ctx.restore(); }
      // the clip plate folds into the post
      const m = 1 - span(t, a, a + .75);
      if (m > 0) clipPlate(ctx, t, s.T, 'C6', [PO.x, PO.y, PO.w, 380], m);
      // E.08 SOCIETY lifts out of the post
      const lu = span(t, e8 - .15, e8 + .7), sOut = span(t, e9 - .5, e9 - .05);
      if (lu > 0) { const k = quartIO(lu), sz = lerp(PO.size, 150, k), w = measure('Society', sz, true);
        const x0 = PO.x + 38 + measure('… soon ', PO.size, true), y0 = PO.y + 152, x = lerp(x0, 960 - w / 2, k), y = lerp(y0, 300, k);
        big(ctx, [['Society', .9]], x, y, sz, 1 - sOut); }
      // the committee: a long table, seven upright silhouettes; on "committee" it is named, then it folds away to its top line
      const cu = span(t, e8 + .2, e8 + 1.0), fold = sineIO(span(t, tCo + .45, e9 - .1));
      if (cu > 0) {
        ctx.save(); ctx.globalAlpha *= clamp(cu * 2);
        const rise = (1 - expoOut(cu)) * 60;
        ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, SHELF.y + 2); ctx.clip();
        for (let i = 0; i < 7; i++) { const x = 470 + i * 163, hgt = 230 + (i * 37) % 30; K.person(ctx, x, SHELF.y + 70 + rise + fold * 320, hgt, { pose: 'stand', dir: i % 2 ? -1 : 1, long: i % 3 === 0, look: .06 + .03 * Math.sin(t * .7 + i), light: 1 }); }
        ctx.restore();
        const fh = 110 * (1 - fold);
        ctx.fillStyle = K.lin(ctx, 0, SHELF.y, 0, SHELF.y + 110, [[0, NIGHT.d], [1, NIGHT.a]]); ctx.fillRect(SHELF.x0, SHELF.y + rise, SHELF.x1 - SHELF.x0, fh);
        ctx.fillStyle = rgba(GOLD.lit, .55 + .35 * fold); ctx.fillRect(SHELF.x0, SHELF.y - 2 + rise, SHELF.x1 - SHELF.x0, 4);
        if (fh > 30) caps(ctx, 'A COMMITTEE', 960, SHELF.y + 64 + rise - fold * 40, span(t, tCo - .1, tCo + .4) * (1 - fold * 2), { size: 22, align: 'center', col: STEEL.lit, spacing: .3 });
        ctx.restore();
      }
    } };
  // ================================================================ S2 the booth: the pen
  const S2 = { id: 'E.09', out: { k: 'pull', lead: 1.3, dur: 1.35, win: (t) => door16(doorRect(camTown(t, R['E.10']), .55)), fadeFrom: .5, fadeTo: .92 },
    draw(ctx, t, s) {
      const tP = s.w('picks'), z = 1.04 + .04 * sineIO(span(t, s.a - .3, s.b + .5));
      K.booth(ctx, t, { cam: { z, fx: 960, fy: 640 }, lamp: 1, ballot: (c, w, h) => K.ballotFace(c, t, w, h, { text: QUESTION, u: 1 }),
        pen: { lift: sineIO(span(t, tP - .25, tP + .45)), at: [.13, .78], swing: 1 - .7 * span(t, tP + .45, tP + 1.6) } });
    } };
  // ================================================================ S3 the leitbild: the kernsatz, subscribe, waitlist
  const S3 = { id: 'E.10', out: { k: 'portal', lead: 1.0, dur: 2.5, win: (t, h) => grow(doorRect(camTown(t, h.a), S3.door(t)), 2.6), radius: 10, fadeFrom: .35, fadeTo: .7 },
    door: (t) => lerp(.55, 1, sineIO(span(t, R['E.12'], R['E.12'] + 1.4))),
    draw(ctx, t, s) {
      const a = s.a, e12 = s.r('E.12'), e13 = s.r('E.13'), e16 = s.r('E.16'), e19 = s.r('E.19'), c = camTown(t, a);
      K.town(ctx, t, { cam: c, door: S3.door(t), figures: span(t, e12 + .2, e12 + 2.5), you: { x: 990, y: 868, h: 52, look: .3 + .1 * Math.sin(t * .4) } });
      // the kernsatz (E.10 + E.11)
      const kOut = span(t, e13 - .6, e13 - .05), w = (ph) => s.w(ph);
      sayLine(ctx, t, [['America', w('America')], ["isn't", w("isn't"), .9], ['turning', w('turning')], ['against', w('against')], ['AI.', w('A.I.')]], 960, 230, 90, { align: 'center', out: 1 - kOut });
      sayLine(ctx, t, [["It's", w("It's")], ['turning', w("It's turning") + .21], ['against', w('against not')], ['not', w('not being')], ['being', w('being')], ['asked.', w('asked'), .95]], 960, 340, 90, { align: 'center', out: 1 - kOut });
      // subscribe 2: a quiet mark that breathes and lights once on "subscribe"
      const su = span(t, w('channel') - .2, w('channel') + .5) * (1 - span(t, e16 - .6, e16 - .1)), lit = bump(t, w('subscribe') - .15, 1.1);
      if (su > 0) { ctx.save(); ctx.globalAlpha *= K.rise(su); const bw = 380, bh = 86, x = 960 - bw / 2, y = 250, br = .5 + .5 * Math.sin(t * 1.2);
        K.halo(ctx, 960, y + bh / 2, 260, .12 + .06 * br + .4 * lit, P.halo0, GOLD.core);
        ctx.fillStyle = rgba(GOLD.lit, .1 + .8 * lit); ctx.beginPath(); ctx.roundRect(x, y, bw, bh, bh / 2); ctx.fill();
        ctx.strokeStyle = rgba(GOLD.lit, .55 + .2 * br); ctx.lineWidth = 2.5; ctx.stroke();
        K.T(ctx, 'SUBSCRIBE', 960, y + bh / 2 + 11, { size: 30, weight: 600, col: mixHex(P.cream, NIGHT.a, lit * .9), align: 'center', spacing: .3 });
        ctx.restore(); }
      // the course: WAITLIST · PINNED COMMENT, an arrow down
      const wl = span(t, w('learn') - .2, w('learn') + .4) * (1 - span(t, e19 - .7, e19 - .2));
      if (wl > 0) { ctx.save(); ctx.globalAlpha *= wl; caps(ctx, 'WAITLIST · PINNED COMMENT', 960, 300, 1, { size: 34, align: 'center', col: P.cream, spacing: .26 });
        const rl = expoOut(span(t, w('learn'), w('learn') + .8)), rw = capsW('WAITLIST · PINNED COMMENT', 34, .26); ctx.fillStyle = rgba(GOLD.lit, .8); ctx.fillRect(960 - rw / 2 * rl, 324, rw * rl, 2);
        const ar = sineIO(span(t, w('pinned') - .2, w('pinned') + .7));
        if (ar > 0) { const x = 820, y0 = 350, y1 = lerp(y0, 640, ar) + 6 * Math.sin(t * 2) * ar; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.moveTo(x - 16, y1 - 18); ctx.lineTo(x, y1); ctx.lineTo(x + 16, y1 - 18); ctx.stroke(); }
        ctx.restore(); }
    } };
  // ================================================================ S4 the empty booth · the end picture
  const S4 = { id: 'E.19', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, e20 = s.r('E.20'), tQ = s.w('question'), tB = s.w('bigger'), tEnd = s.r('END');
      const z = lerp(1.0, .9, sineIO(span(t, a - .5, e20))) - .22 * sineIO(span(t, e20 - .2, tEnd + 3)) - .02 * sineIO(span(t, tEnd + 3, s.b));
      const cam = { z, fx: 960, fy: 600, x: K.drift(t, 4, 9), y: K.drift(t, 3, 5) };
      const wipe = span(t, tQ - .1, tQ + .5);
      K.booth(ctx, t, { cam, lamp: 1 + .05 * Math.sin(t * .5), ballot: (c, w, h) => K.ballotFace(c, t, w, h, { text: QUESTION, u: 1, wipe, rewrite: [['Who', tB - .45, 0], ['decides?', tB, 1]] }), pen: { lift: 0, swing: .55 } });
      // the far data center, seen through the gap above the booth's back panel
      const top = K.viewPt(cam, 1, 960, 160)[1], dcA = span(t, e20 - .3, e20 + 2.5);
      if (dcA > 0) { const k = z / .68, dw = 600 * k, dh = 34 * k; ctx.save(); ctx.globalAlpha *= dcA * .85; K.dataCenter(ctx, 960 - dw / 2, top - 16, dw, dh, t, { glow: .6, vents: 1, fans: false }); ctx.restore(); }
      // WHO DECIDES? rises out of the ballot and grows larger than the data center
      const qu = span(t, tB - .3, tB + 1.6);
      if (qu > 0) { const b = K.viewPt(cam, 1, BOOTH.bx + BALLOT.w / 2, BOOTH.by + 260), k = quartIO(qu), sz = lerp(30, 128, k), txt = 'Who decides?', w = measure(txt, sz, true);
        const y = lerp(b[1], 520, k); big(ctx, [['Who ', 0], ['decides?', .9]], 960 - w / 2, y, sz, span(qu, 0, .3), { }); }
    } };
  return [S1, S2, S3, S4];
}
