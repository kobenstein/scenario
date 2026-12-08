// Film 90 · c09 (B3) · 5.13-E.06 + C6: Washington reads results → Hawley → the pause ≈ Sanders → VOTES move both handles → the president's
// post → the beam of light (a hearing; yours) → your letter beside the lobby stack → the 55 cards: NO, 0 · 0 → WHO DECIDES? → OpenAI's
// proposal → Sam Altman → C6.
// ONE shot, '5.13' (starts with the same ladderScene() as c08's last shot: pixel-identical cut), every sentence its own picture, each
// built out of an element of the one before:
//   the gold results bar → the rule of Hawley's name card → splits into the two bars of the PAUSE sign → the pause sign shrinks onto the
//   left document (≈ the March bill) → the ≈ sinks into the pivot of the two-handle lever (both parties), ballots pull both handles: VOTES →
//   the pivot becomes the avatar of the president's post → the post rides to one end of a thin beam of light (A HEARING), your ballot to the
//   other (YOURS) → your ballot becomes a letter, flies to your representative's desk beside the lobby stack → the stack and your letter
//   become the 55 cards (52 gold) → NO → BANNED AI 0 · LAWS THAT PAUSED IT 0 → WHO DECIDES? → the question moves beside OpenAI's proposal →
//   Altman's name card opens into C6 (scenes/clips.mjs); at the clip's end the plate stays full (c10 folds it into his post: cut).
import * as K from '../lib/f90_kit.mjs';
import { clipPlate } from './clips.mjs';
import { ladderScene, card2, ruleRect, HAWLEY_CARD, sayLine } from '../lib/f90_b3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, back, bump, big, caps, capsW, measure, GOLD, STEEL, CYAN, NIGHT, INK, PAPER } = K;

export const GLOW9 = [700, 470, 1100, .42];
export const ALT_NAME = [270, 455, 700, 150];   // the rect of Altman's name card (the clip plate opens out of it)
const PALE = [7, 29, 46];
const GRID = (i) => [950 + (i % 11) * 76, 170 + Math.floor(i / 11) * 96];
const STACK = (i) => [1360 + Math.sin(i * 2.3) * 7, 640 - i * 13];   // the lobby letters on the desk (bottom up)
const BEAM = { x: 960, y: 610, L: 520 };
function envelope(ctx, x, y, w, rot, col, a = 1, lines = 0) {
  if (a <= 0) return; const h = w * .62; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 3); ctx.fill();
  ctx.strokeStyle = rgba(PAPER.ink, .35); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(0, h * .1); ctx.lineTo(w / 2, -h / 2); ctx.stroke();
  if (lines > 0) { ctx.fillStyle = rgba(GOLD.shade, .8); ctx.fillRect(-w * .1, h * .18, w * .38 * lines, 2.5); }
  ctx.restore();
}
function pauseBars(ctx, x, y, h, a, gap = 44) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; K.halo(ctx, x, y, h * 1.1, .35, P.halo0, GOLD.core);
  for (const d of [-1, 1]) { ctx.fillStyle = K.lin(ctx, 0, y - h / 2, 0, y + h / 2, [[0, GOLD.core], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(x + d * gap / 2 - h * .11, y - h / 2, h * .22, h, h * .05); ctx.fill(); }
  ctx.restore();
}

export default async function c09(Tm, R) {
  const S1 = { id: '5.13', out: { k: 'cut' },
    draw(ctx, t, s) {
      const g = (ph, n = 0) => s.T.G(ph, n, R['5.13'] - .3);
      const r14 = R['5.14'], r15 = R['5.15'], r16 = R['5.16'], r17 = R['5.17'], r18 = R['5.18'], r19 = R['5.19'], r20 = R['5.20'], r21 = R['5.21'];
      const e1 = R['E.01'], e2 = R['E.02'], e3 = R['E.03'], e4 = R['E.04'], e5 = R['E.05'], e6 = R['E.06'], c6 = s.T.clip('C6');
      if (t < r14 + 1.2) ladderScene(ctx, t, s.T, s.R); else K.ground(ctx, t, { glow: GLOW9 });
      if (t >= c6.start - .02) { clipPlate(ctx, t, s.T, 'C6', ALT_NAME, 1); return; }   // during the clip nothing else moves
      const C = HAWLEY_CARD, RR = ruleRect(C.x, C.y);
      // ================= 5.14 Hawley: the week after the election, the card, Missouri
      const o15 = span(t, r15 - .2, r15 + .45);
      const tl = span(t, g('week') - .2, g('week') + .6) * (1 - o15);
      if (tl > 0) { ctx.save(); ctx.globalAlpha *= tl; const x0 = C.x, x1 = C.x + 520, y = 330, k = sineIO(span(t, g('week'), g('election') + .5));
        ctx.fillStyle = rgba(STEEL.base, .5); ctx.fillRect(x0, y - 1, (x1 - x0) * k, 2);
        ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(x0, y, 8, 0, 7); ctx.fill(); caps(ctx, 'ELECTION · NOV 3', x0 - 8, y - 26, 1, { size: 18, col: GOLD.lit });
        if (k > .95) { ctx.fillStyle = STEEL.lit; ctx.beginPath(); ctx.arc(x1, y, 7, 0, 7); ctx.fill(); } caps(ctx, 'A WEEK LATER', x1 - 60, y - 26, span(t, g('election'), g('election') + .5), { size: 18, col: P.cream });
        ctx.restore(); }
      const bar = (t > r14 - .2 && t < r15 + .9);   // the gold rule (drawn by ladderScene until r14 + 1.2, here after)
      const ruleA = t >= r14 + 1.2 && t < r15 ? 1 : 0;
      if (ruleA) { K.halo(ctx, RR[0] + 2, RR[1] + RR[3] / 2, 90, .22, P.halo0, GOLD.core); ctx.fillStyle = K.lin(ctx, 0, RR[1], 0, RR[1] + RR[3], [[0, GOLD.core], [1, GOLD.base]]); ctx.fillRect(...RR); }
      const ru = span(t, g('Republican') - .1, g('Republican') + .4) * (1 - span(t, g('Josh') - .3, g('Josh')));
      card2(ctx, null, 'A REPUBLICAN SENATOR', C.x, C.y, ru, { rule: false, roleU: ru, sub: 24 });
      const nu = span(t, g('Josh') - .1, g('Josh') + .45) * (1 - o15);
      card2(ctx, 'Josh Hawley', 'U.S. SENATOR · REPUBLICAN, MISSOURI · NOV 2026', C.x, C.y, nu, { rule: false });
      const mo = span(t, g('Missouri') - .3, g('Missouri') + 1) * (1 - o15);
      if (mo > 0) K.locator(ctx, t, 'MISSOURI', { x: 1530, y: 520, s: 300, u: mo });
      K.source(ctx, 'SOURCE: THE HILL', span(t, g('Josh') - .1, g('Josh') + .4) * (1 - span(t, r16 + .5, r16 + 1)), { x: C.x });
      void bar;
      // ================= 5.15 the pause: the rule splits into two bars over the data center; power prices held flat
      const PS = { x: 980, y: 470, h: 120 }, o16 = span(t, r16 - .15, r16 + .7);
      const sp = quartIO(span(t, r15 - .05, r15 + .8));
      if (t >= r15 - .05 && t < r16 + .8) {
        if (sp < 1) { // the morph: one rule → two bars
          for (const d of [-1, 1]) { const tx = PS.x + d * 22 - PS.h * .11, w = lerp(RR[2], PS.h * .22, sp), hh = lerp(RR[3], PS.h, sp);
            ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.roundRect(lerp(RR[0], tx, sp), lerp(RR[1], PS.y - PS.h / 2, sp), w, hh, 3); ctx.fill(); }
        } else {
          const k = quartIO(o16), x = lerp(PS.x, 360, k), y = lerp(PS.y, 570, k), h = lerp(PS.h, 64, k);
          if (k < 1) pauseBars(ctx, x, y, h, 1, lerp(44, 24, k));
        }
      }
      const dcU = span(t, r15 + .1, r15 + .9) * (1 - o16);
      if (dcU > 0) { ctx.save(); ctx.globalAlpha *= dcU; ctx.fillStyle = rgba(NIGHT.a, .9); ctx.fillRect(0, 720, W, 3); K.dataCenter(ctx, 700, 722 + (1 - expoOut(dcU)) * 30, 560, 100, t, { glow: .7, vents: 1 }); ctx.restore();
        caps(ctx, 'A NATIONWIDE PAUSE ON DATA CENTERS', 980, 360, span(t, g('nationwide') - .1, g('nationwide') + .4) * (1 - o16), { size: 22, align: 'center', col: P.cream }); }
      // the power price line (one series, one hue, direct label): rising, then held flat from now
      const pu = span(t, g('power prices') - .5, g('power prices') + .4) * (1 - o16);
      if (pu > 0) { ctx.save(); ctx.globalAlpha *= pu; const x0 = 1380, x1 = 1800, y0 = 640, y1 = 420, xm = 1600;
        ctx.fillStyle = rgba(STEEL.shade, .5); ctx.fillRect(x0, y0, x1 - x0, 2); caps(ctx, 'POWER PRICES', x0, y1 - 20, 1, { size: 18, col: INK.sub });
        const pts = [[x0, 600], [x0 + 70, 590], [x0 + 130, 560], [x0 + 180, 545], [xm, 500]], k = sineIO(span(t, g('power prices') - .3, g('power prices') + .6));
        ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => { const xx = lerp(x0, x, k); const yy = lerp(600, y, k); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }); ctx.stroke();
        const f = span(t, g('protected') - .3, g('protected') + .5); if (f > 0) { ctx.strokeStyle = GOLD.lit; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(xm, 500); ctx.lineTo(lerp(xm, x1, sineIO(f)), 500); ctx.stroke(); ctx.setLineDash([]);
          caps(ctx, 'HELD FLAT', xm + 20, 480, f, { size: 18, col: GOLD.lit }); }
        ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(xm, 500, 6 * k, 0, 7); ctx.fill(); caps(ctx, 'UNTIL POWER PRICES ARE PROTECTED', x0, 690, span(t, g('until') - .1, g('until') + .4), { size: 17, col: INK.sub });
        ctx.restore(); }
      // ================= 5.16 Hawley ≈ Sanders: two documents, the pause icon on both
      const o17 = span(t, r17 - .1, r17 + .7), dk = quartIO(o17);
      const DL = { x: 290, y: 230, w: 580, h: 410 }, DR = { x: 1050, y: 230, w: 580, h: 410 };
      const lu = span(t, r16 - .3, r16 + .45), rU = span(t, g('Bernie') - .3, g('Bernie') + .4);
      const docAt = (D, u, head, title, side, icon) => { if (u <= 0 || dk >= 1) return; const gx = 960 + side * 200, gy = 470;
        ctx.save(); const cx = lerp(D.x + D.w / 2, gx, dk), cy = lerp(D.y + D.h / 2, gy, dk), sc = lerp(1, .12, dk); ctx.globalAlpha *= 1 - span(dk, .6, 1);
        ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-(D.x + D.w / 2), -(D.y + D.h / 2));
        K.doc(ctx, t, { ...D, u, head, title, titleSize: 46, lines: [null, null], seed: side > 0 ? 8 : 9 });
        if (icon > 0) pauseBars(ctx, D.x + 70, D.y + D.h - 70, 64, clamp(icon), 24);
        ctx.restore(); };
      if (t > r16 - .4) { docAt(DL, lu, 'SEN. HAWLEY · NOV 2026', 'A pause on data centers', -1, t >= r16 + .8 ? 1 : 0); docAt(DR, rU, 'SANDERS / OCASIO-CORTEZ BILL · MARCH 2026', 'A moratorium on data centers', 1, clamp(rU * 2)); }
      // the ≈ between them sinks into the lever's pivot
      const ap = span(t, g('pause Bernie') - .2, g('pause Bernie') + .3) * (1 - span(t, r17 + .3, r17 + .8));
      if (ap > 0) { const y = lerp(470, 640, quartIO(span(t, r17 - .1, r17 + .6))); K.T(ctx, '≈', 960, y + 30, { size: 110, serif: true, col: GOLD.core, align: 'center', a: ap }); }
      // ================= 5.17 VOTES: the two-handle lever, ballots pull both handles (wow)
      const LV = { x: 960, y: 640 }, lvU = span(t, r17 + .1, r17 + .8), o18 = span(t, r18 - .2, r18 + .55);
      const pull = back(span(t, g('both parties') - .2, g('parties') + .5));
      if (lvU > 0 && o18 < 1) {
        const sL = 250 * expoOut(lvU) * (1 - quartIO(o18));
        const res = K.lever(ctx, LV.x, LV.y, Math.max(1, sL), t, { two: true, pull, pull2: pull, col: GOLD, a: clamp(lvU * 3) });
        // the grips: dir +1 = res.grip; the mirrored one by symmetry
        const ang = -Math.PI / 2 + lerp(-.55, .62, pull), gR = [LV.x + Math.cos(ang) * sL, LV.y + Math.sin(ang) * sL], gL = [2 * LV.x - gR[0], gR[1]];
        [gL, gR].forEach((gp, side) => { for (let i = 0; i < 6; i++) { const k = span(t, g('moves') - .1 + i * .1 + side * .05, g('moves') + .35 + i * .1 + side * .05); if (k <= 0) continue;
          K.card55(ctx, gp[0] + (side ? 1 : -1) * (34 + (i % 2) * 6), gp[1] - 30 - i * 16 + (1 - expoOut(k)) * -120, 40, t, { flip: 1, mark: false, rot: (side ? .2 : -.2) + i * .03, a: clamp(k * 3) * (1 - o18) }); } });
        ctx.save(); ctx.globalAlpha *= (1 - o18) * span(t, g('both') - .2, g('both') + .3);
        caps(ctx, 'REPUBLICANS', gL[0] - 40, 760, 1, { size: 22, align: 'center', col: P.cream, spacing: .2 }); caps(ctx, 'DEMOCRATS', gR[0] + 40, 760, 1, { size: 22, align: 'center', col: P.cream, spacing: .2 });
        ctx.restore();
        big(ctx, [['Votes.', .9]], 960 - measure('Votes.', 130, true) / 2, 260, 130, span(t, g('votes.') - .12, g('votes.') + .35) * (1 - o18));
      }
      // ================= 5.18 the president's post (its avatar grows out of the lever's pivot)
      const PO = { x: 430, y: 250, w: 1060 }, poU = span(t, r18 + .05, r18 + .7), o19 = span(t, r19 - .1, r19 + .9), pk = quartIO(o19);
      if (t > r18 - .25 && t < r18 + .4) { const k = quartIO(span(t, r18 - .25, r18 + .4)); K.halo(ctx, lerp(LV.x, PO.x + 68, k), lerp(LV.y, PO.y + 64, k), 50, .5, P.halo0, GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(lerp(LV.x, PO.x + 68, k), lerp(LV.y, PO.y + 64, k), lerp(22, 30, k) * (1 - span(k, .8, 1) * .0), 0, 7); ctx.fill(); }
      const beamTilt = .13 * back(span(t, g('hearing') - .5, g('hearing') + .1)) * (1 - back(span(t, g('yours') - .1, g('yours') + .55)));
      const bAng = -beamTilt, endL = [BEAM.x - Math.cos(bAng) * BEAM.L, BEAM.y - Math.sin(bAng) * BEAM.L], endR = [BEAM.x + Math.cos(bAng) * BEAM.L, BEAM.y + Math.sin(bAng) * BEAM.L];
      const o21 = span(t, r21 - .1, r21 + .6);
      if (poU > 0 && o21 < 1) {
        const words = [['China', g('China')], ['could', g('could')], ['not', g('not be')], ['be', g('be happier')], ['happier', g('happier')], ['with', g('with the')], ['this', g('the anti')], ['anti', g('anti')], ['Data', g('data center movement')], ['Center', g('center movement')], ['movement.', g('movement')]];
        const sc = lerp(1, .26, pk), cx = lerp(PO.x + PO.w / 2, endL[0], pk), cy = lerp(PO.y + 170, endL[1] - 58, pk);
        ctx.save(); ctx.globalAlpha *= 1 - o21; ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-(PO.x + PO.w / 2), -(PO.y + 170));
        K.post(ctx, t, { ...PO, u: poU, name: 'Donald J. Trump', handle: '@realDonaldTrump · Truth Social', date: 'Aug 31, 2026', words, size: 50, via: 'VIA AL JAZEERA, BLOOMBERG LAW' });
        ctx.restore();
      }
      // ================= 5.19 / 5.20 the beam of light: A HEARING · YOURS
      const bm = span(t, r19 - .2, r19 + .6) * (1 - o21);
      if (bm > 0) {
        ctx.save(); ctx.globalAlpha *= bm; const w = sineIO(bm);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.core, .9); ctx.lineWidth = 4; ctx.shadowColor = rgba(GOLD.lit, .9); ctx.shadowBlur = 16;
        ctx.beginPath(); ctx.moveTo(lerp(BEAM.x, endL[0], w), lerp(BEAM.y, endL[1], w)); ctx.lineTo(lerp(BEAM.x, endR[0], w), lerp(BEAM.y, endR[1], w)); ctx.stroke(); ctx.restore();
        ctx.fillStyle = STEEL.lit; ctx.beginPath(); ctx.moveTo(BEAM.x, BEAM.y + 4); ctx.lineTo(BEAM.x - 16, BEAM.y + 34); ctx.lineTo(BEAM.x + 16, BEAM.y + 34); ctx.closePath(); ctx.fill();
        caps(ctx, 'A HEARING', endL[0], endL[1] - 200, span(t, g('hearing') - .1, g('hearing') + .4), { size: 22, align: 'center', col: P.cream, spacing: .24 });
        caps(ctx, 'YOURS', endR[0], endR[1] - 140, span(t, g('yours') - .1, g('yours') + .4), { size: 22, align: 'center', col: GOLD.lit, spacing: .24 });
        ctx.restore();
      }
      // your ballot: falls onto the right end (5.20), then becomes the letter on your table (5.21)
      const yb = span(t, g('So does') - .2, g('yours') + .1), TB = { x: 640, y: 600 }, lt = quartIO(span(t, r21 - .1, r21 + .8));
      const fly = span(t, g('representative') - .1, g('representative') + .9), FLY = quartIO(fly), DESK = { x: 1220, x1: 1720, y: 668 }, LAND = [1560, 640];
      if (yb > 0 && t < e1 + .1) {
        const onBeam = [endR[0], endR[1] - 52 + (1 - expoOut(yb)) * -260];
        let x = lerp(onBeam[0], TB.x, lt), y = lerp(onBeam[1], TB.y, lt) - Math.sin(Math.PI * lt) * 120;
        x = lerp(x, LAND[0], FLY); y = lerp(y, LAND[1], FLY) - Math.sin(Math.PI * FLY) * 260;
        const env = span(lt, .5, 1);
        if (env < 1) K.card55(ctx, x, y, 64 * (1 - .3 * env), t, { flip: 1, a: clamp(yb * 3) * (1 - env), rot: bAng });
        if (t < e1 - .1) envelope(ctx, x, y, lerp(70, 84, env), lerp(0, -.08, FLY) + K.drift(t, .01, 3), PAPER.lit, env, span(t, g('letter') - .1, g('letter') + .6));
      }
      // ================= 5.21 you at your table · the desk of your representative · the lobby stack
      const o1 = span(t, e1 - .3, e1 + .5);
      if (lt > 0 && o1 < 1) {
        ctx.save(); ctx.globalAlpha *= clamp(lt * 2) * (1 - o1);
        K.halo(ctx, 560, 560, 260, .25, P.halo0, GOLD.core);
        K.you(ctx, 520, 820, 290, { armR: [.95, 1.7], look: .05 });
        ctx.fillStyle = K.lin(ctx, 0, 624, 0, 820, [[0, mixHex(NIGHT.edge, GOLD.shade, .3)], [1, NIGHT.a]]); ctx.fillRect(570, 624, 150, 10); ctx.fillRect(636, 630, 14, 190);
        // the representative's desk (steel) and the stack
        ctx.fillStyle = K.lin(ctx, 0, DESK.y, 0, 820, [[0, STEEL.shade], [1, NIGHT.a]]); ctx.fillRect(DESK.x, DESK.y, DESK.x1 - DESK.x, 150); ctx.fillStyle = STEEL.lit; ctx.fillRect(DESK.x - 6, DESK.y - 5, DESK.x1 - DESK.x + 12, 6);
        K.T(ctx, 'YOUR REPRESENTATIVE', (DESK.x + DESK.x1) / 2, DESK.y + 60, { size: 18, weight: 600, col: STEEL.lit, align: 'center', spacing: .2 });
        ctx.restore();
      }
      const stU = span(t, r21 + .2, r21 + 1.2);
      if (stU > 0) {
        // the lobby letters: stacked tall; at E.01 they (and yours) fly into the grid and turn into the 55 cards
        const m = span(t, e1 - .35, e1 + 1.0);
        for (let i = 0; i < 55; i++) {
          const si = i % 24, [sx, sy] = STACK(si), k = span(stU, si / 30, si / 30 + .25); if (k <= 0) continue;
          const isY = i === 54, from = isY ? LAND : [sx + (i >= 24 ? 4 : 0), sy - (i >= 24 ? 4 : 0)], q = quartIO(span(m, (i % 11) * .02 + Math.floor(i / 11) * .04, (i % 11) * .02 + Math.floor(i / 11) * .04 + .55));
          if (i >= 24 && i !== 54 && q <= 0) continue;
          const [gx, gy] = GRID(i), x = lerp(from[0], gx, q), y = lerp(from[1], gy, q) - Math.sin(Math.PI * q) * 80;
          if (q < .5) { if (!isY || FLY >= 1) envelope(ctx, x, y + (1 - expoOut(k)) * -40, isY ? 84 : 78, K.drift(t, .01, i) + (isY ? -.08 : 0), isY ? PAPER.lit : (si % 2 ? '#b9c4de' : '#a3afcc'), clamp(k * 3) * (isY ? 1 : 1) * (1 - span(q, .3, .5)), isY ? 1 : 0); }
          if (q > .3) { const gold = !PALE.includes(i), tf = e1 + 1.2 + (i % 11) * .03 + Math.floor(i / 11) * .05, flip = gold ? sineIO(span(t, tf, tf + .35)) : 0;
            K.card55(ctx, x, y, 46, t, { flip, mark: true, rot: (1 - q) * .3, a: span(q, .3, .5) * (1 - span(t, e4 - .1, e4 + .6)) }); }
        }
        caps(ctx, 'LOBBYISTS', STACK(23)[0], STACK(23)[1] - 40, span(t, g('lobbyists') - .1, g('lobbyists') + .4) * (1 - span(t, e1 - .4, e1)), { size: 20, align: 'center', col: STEEL.lit, spacing: .22 });
      }
      caps(ctx, 'PROTECTS YOU FROM', 960, 190, span(t, g('protects you') - .1, g('protects you') + .4) * (1 - o1), { size: 22, align: 'center', col: GOLD.lit, spacing: .24 });
      caps(ctx, 'A CONGRESS THAT HEARS ONLY LOBBYISTS', 960, 230, span(t, g('Congress') - .1, g('Congress') + .4) * (1 - o1), { size: 24, align: 'center', col: P.cream, spacing: .18 });
      // ================= E.01-E.03 the question, NO, the zeros
      const q = (ph) => s.T.G(ph, 0, e1 - .2), qOut = span(t, e2 - .5, e2 - .12);
      sayLine(ctx, t, [['Is', q('is this')], ['this', q('this the')], ['the', q('the moment')], ['moment', q('moment')]], 130, 360, 88, { out: 1 - qOut });
      sayLine(ctx, t, [['America', q('America stops')], ['stops', q('stops'), .9], ['AI?', q('stops') + .45]], 130, 466, 88, { out: 1 - qOut });
      const o4 = span(t, e4 - .2, e4 + .4);
      big(ctx, [['No.', .9]], 130, 520, 240, span(t, e2 - .1, e2 + .28) * (1 - o4));
      [['BANNED AI', g('banned')], ['LAWS THAT PAUSED IT', g('paused')]].forEach(([lb, tw], i) => { const u = span(t, tw - .15, tw + .35) * (1 - o4), x = 970 + i * 400;
        big(ctx, '0', x, 740, 130, u); caps(ctx, lb, x + 4, 790, u, { size: 20, col: INK.sub }); });
      // ================= E.04 WHO DECIDES? → E.05 beside OpenAI's proposal
      const o5 = span(t, e5 - .1, e5 + .9), wk = quartIO(o5), o6 = span(t, e6 - .15, e6 + .5);
      caps(ctx, 'THE OPEN QUESTION', 960, 380, span(t, g('open question') - .1, g('open question') + .4) * (1 - span(t, e5 - .3, e5)), { size: 22, align: 'center', col: INK.sub, spacing: .3 });
      const wu = span(t, g('who decides') - .1, g('who decides') + .35) * (1 - o6);
      if (wu > 0) { const sz = lerp(150, 70, wk), txt = 'Who decides?', w = measure(txt, sz, true), x = lerp(960 - w / 2, 1180, wk), y = lerp(520, 300, wk);
        big(ctx, [['Who ', 0], ['decides?', .9]], x, y, sz, wu); }
      const du = span(t, e5 - .05, e5 + .7) * (1 - o6);
      if (du > 0) { K.doc(ctx, t, { x: 300, y: 200, w: 760, h: 520, u: du, head: "OPENAI'S PROPOSAL · NOV 2026", title: 'A rising limit', titleSize: 52, lines: ['No numbers', 'No role for the state'], size: 40, marks: [{ line: 0, u: span(t, e5 + .5, e5 + 1.1) }, { line: 1, u: span(t, e5 + .8, e5 + 1.4) }], seed: 61 });
        caps(ctx, 'LEFT TO: THE COMPANIES', 1184, 360, span(t, g('companies') - .15, g('companies') + .35), { size: 24, col: CYAN.body, spacing: .2 });
        K.source(ctx, 'SOURCE: TECHCRUNCH, NOV 30', du, { x: 300 }); }
      // ================= E.06 Sam Altman → C6
      const nu6 = span(t, e6 + .1, e6 + .7), m = span(t, c6.start - .6, c6.start);
      card2(ctx, 'Sam Altman', 'CEO, OPENAI · UN SECURITY COUNCIL, SEPT 23, 2026', ALT_NAME[0] + 30, ALT_NAME[1] + 70, nu6 * (1 - span(m, 0, .3)));
      if (m > 0) clipPlate(ctx, t, s.T, 'C6', ALT_NAME, m);
    } };
  return [S1];
}
