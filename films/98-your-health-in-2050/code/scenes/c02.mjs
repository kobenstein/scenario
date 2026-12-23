// Film 98 · c02 · B1 (rows 1.13 – 1.26, MR 1 at its end). Every time comes from the words of audio/timing.json (s.w / s.r) or the
// mid-roll (Tm.MR(1)); no seconds are written here.
// S1 '1.13' THE CARD: clip C1 lands in a dark 16:9 card (C01_INTO) · MAYBE. · 1.14 the card turns over: WHO'S TALKING · ISOMORPHIC LABS ·
//    A COMPANY · 1.15 coins rain into one gold column: $5 BN FROM INVESTORS · 1.16 the column tips over into a track LAB → CLINICAL TRIALS →
//    APPROVAL, the card becomes the LAB sign, three capsules wait before the trials gate: STILL ON THEIR WAY   carrier: PORTAL into APPROVAL →
// S2 '1.17' THE TRACKER (rebuilt, no logo): MEDICINES DISCOVERED BY A.I. AND APPROVED, the counter drum rolls · 1.18 it lands on 0 (CHECKED
//    13 DEC 2026) · 1.19 the plate lifts away, the 0 flies into the round seal of ONE CANDIDATE: ZASOCITINIB · FDA DECISION DUE Q1 2027 ·
//    PSORIASIS; tag DISPUTED · 1.20 its label flips CURE? → TREATMENT, NOT A CURE      carrier: PULL (the card shrinks into a dot of a life line) →
// S3 '1.21' ONE LONG TRUCK: a life line with risks ahead: PREDICTING ILLNESS · 1.22 the dot clones into a grid of volunteers whose records
//    stream into a cyan model disc: 402,799 · UK BIOBANK · 1.23 out of the disc one person's line with a fan of risk bars: 1,000+ DISEASES ·
//    UP TO 20 YEARS · 1.24 stamp RESEARCH TOOL, tag RULES FOR PATIENTS · 1.25 the fan folds, capsules leave the line faster and faster ·
//    1.26 they jam in a bottleneck: WHAT WOULD STILL BE SLOW?                            HARD CUT (MR 1) on the round mouth (960, 470) r 90
import * as K from '../lib/f98_kit.mjs';
import * as B from '../lib/f98_b1.mjs';
import { C01_INTO } from './c01.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, big, caps, measure, drift, GOLD, CYAN, INK, STEEL, CAPS, PAPER, AMBER, NIGHT } = K;
const { ease, zoomAt, zpt, sayLine, arcPt } = B;

// ---------------------------------------------------------------- S1 parts
const CARD0 = [C01_INTO[0] + C01_INTO[2] / 2, C01_INTO[1] + C01_INTO[2] * 9 / 32, C01_INTO[2]];   // centre x, y, width (16:9)
// the card: front = the paused footage (dark, the speaker's name), back = cream paper. (x, y) centre, w width, f flip 0..1, o reveal values
function card(ctx, t, x, y, w, f, o = {}) {
  const h = w * 9 / 16, sx = Math.abs(Math.cos(Math.PI * clamp(f))), back = f >= .5; if (sx < .01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sx, 1);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(-w / 2 + 10, -h / 2 + 14, w, h, 10); ctx.fill();
  if (!back) {
    const k = w / 480;
    ctx.fillStyle = '#070a18'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 10); ctx.fill();
    ctx.fillStyle = K.rad(ctx, 0, 0, w * .6, [[0, rgba(NIGHT.d, .9)], [1, rgba(NIGHT.a, 0)]]); ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 10); ctx.stroke();
    K.T(ctx, 'Demis Hassabis', 0, -2 * k, { size: 44 * k, serif: true, col: P.cream, align: 'center' });
    K.T(ctx, 'CEO, ISOMORPHIC LABS', 0, 34 * k, { size: 15 * k, weight: 600, col: INK.sub, align: 'center', spacing: .18 });
    K.T(ctx, 'ORIGINAL FOOTAGE', -w / 2 + 18 * k, h / 2 - 18 * k, { size: 13 * k, weight: 600, col: GOLD.lit, spacing: .2 });
  } else {
    const k = w / 600, x0 = -w / 2 + 44 * k;
    ctx.fillStyle = K.lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [.65, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 10); ctx.fill();
    K.T(ctx, 'WHO\'S TALKING', x0, -h / 2 + 58 * k, { size: 22 * k, weight: 700, col: PAPER.ink2, spacing: .2, a: clamp(o.head ?? 1) });
    ctx.fillStyle = rgba(PAPER.ink, .35); ctx.fillRect(x0, -h / 2 + 76 * k, (w - 88 * k) * expoOut(clamp(o.head ?? 1)), 2);
    K.T(ctx, 'Isomorphic Labs', x0, -h / 2 + 160 * k, { size: 64 * k, serif: true, col: PAPER.ink, a: clamp(o.title ?? 1) });
    K.T(ctx, 'DESIGNS MEDICINES WITH A.I.', x0 + 2 * k, -h / 2 + 210 * k, { size: 22 * k, weight: 600, col: PAPER.ink, spacing: .14, a: clamp(o.title ?? 1) });
    if ((o.co ?? 0) > 0) K.stamp(ctx, 'A COMPANY', w / 2 - 150 * k, h / 2 - 52 * k, o.co, { col: PAPER.ink, size: 30 * k, rot: -.08 });
  }
  ctx.restore();
}
const CX = 1000, GY = 700, CR = 66, STEP = 15, NC = 24, XS = (i) => lerp(300, 1660, i / (NC - 1));
const AP = [1540, 468, 200, 112], LAB = [310, 534, 236], GATE = [945, 1195];
// ---------------------------------------------------------------- S2 parts (the tracker plate; S1 draws it small inside the APPROVAL screen)
const TP = { x: 300, y: 180, w: 1320, h: 560 }, WIN = [1252, 262, 290, 352];
function trackerFrame(ctx, t, o = {}) {
  K.ground(ctx, t, { glow: [960, 450, 1000, .45], stars: 30, seed: 44 });
  const lift = o.lift ?? 0; if (lift >= 1) return; ctx.save(); ctx.translate(0, -1000 * lift);
  B.panel(ctx, TP.x, TP.y, TP.w, TP.h, { rim: GOLD.base });
  ctx.fillStyle = GOLD.base; ctx.fillRect(TP.x + 2, TP.y + 2, TP.w - 4, 6);
  ctx.fillStyle = '#04061a'; ctx.beginPath(); ctx.roundRect(WIN[0], WIN[1], WIN[2], WIN[3], 14); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.lit, .55 + .4 * (o.flash ?? 0)); ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
}

export default async function c02(Tm, R) {
  // ================================================================ S1 the card → coins → the track
  const cam1 = (t, s) => 1 + .045 * span(t, s.a - .5, s.b + .5);
  const S1 = { id: '1.13', out: { k: 'portal', lead: .35, dur: 1.1, ease: sineIO, fadeTo: .3, win: (t, s) => { const z = cam1(t, s), p = zpt(z, 960, 540, AP[0], AP[1]); return [p[0], p[1], AP[2] * z, AP[3] * z]; } },
    draw(ctx, t, s) {
      const tM = s.w('Maybe'), tC = s.w('consider'), tWh = s.w('who\'s'), tTa = s.w('talking'), tR5 = s.r('1.15'), tBi = s.w('billions'), tIn = s.w('investors');
      const tT = s.r('1.16'), tSt = s.w('still'), tWy = s.w('their way'), tCl = s.w('the clinic');
      K.ground(ctx, t, { glow: [1000, 480, 1050, .42], stars: 40, seed: 41 });
      ctx.save(); zoomAt(ctx, cam1(t, s), 960, 540);
      // --- the card (C1 lands in it), its flip, its move aside, its shrink into the LAB sign
      const f = span(t, tC - .12, tC + .42), g1 = ease(t, tC - .12, tC + .6), g2 = ease(t, tR5 - .25, tR5 + .75), g3 = ease(t, tT + .1, tT + .9);
      const cx = lerp(lerp(lerp(CARD0[0], 960, g1), 500, g2), LAB[0], g3), cy = lerp(lerp(lerp(CARD0[1], 468, g1), 470, g2), LAB[1], g3), cw = lerp(lerp(lerp(CARD0[2], 680, g1), 520, g2), LAB[2], g3);
      // --- the track (1.16): rail, the trials gate, the approval screen
      const rail = span(t, tT + .55, tT + 1.35);
      if (rail > 0) {
        ctx.fillStyle = rgba(GOLD.lit, .9); ctx.fillRect(300, GY - 2, 1360 * expoOut(rail), 4);
        K.halo(ctx, 300 + 1360 * expoOut(rail), GY, 60, .5 * (1 - rail), rgba(GOLD.lit, 1), GOLD.core);
      }
      const gu = span(t, tSt - .2, tSt + .4);
      if (gu > 0) {   // the trials gate: two posts and a beam over the rail
        const e = expoOut(gu); ctx.save(); ctx.globalAlpha *= clamp(gu * 3);
        ctx.fillStyle = mixHex(STEEL.deep, NIGHT.d, .3); ctx.fillRect(GATE[0], GY - 150 * e, 12, 150 * e); ctx.fillRect(GATE[1] - 12, GY - 150 * e, 12, 150 * e);
        ctx.fillStyle = K.lin(ctx, 0, GY - 190, 0, GY - 146, [[0, NIGHT.d], [1, NIGHT.b]]); ctx.beginPath(); ctx.roundRect(GATE[0] - 14, GY - 150 * e - 44, GATE[1] - GATE[0] + 28, 46, 6); ctx.fill();
        ctx.strokeStyle = rgba(STEEL.lit, .6); ctx.lineWidth = 2; ctx.stroke();
        K.T(ctx, 'CLINICAL TRIALS', (GATE[0] + GATE[1]) / 2, GY - 150 * e - 13, { size: 20, weight: 700, col: STEEL.core, align: 'center', spacing: .14 });
        ctx.restore();
      }
      const au = span(t, tWy - .3, tWy + .35);
      if (au > 0) {   // the approval screen on its post: a small copy of the tracker plate (the portal pushes into it)
        const e = expoOut(au); ctx.save(); ctx.globalAlpha *= clamp(au * 3);
        ctx.fillStyle = mixHex(STEEL.deep, NIGHT.d, .3); ctx.fillRect(AP[0] + AP[2] / 2 - 6, AP[1] + AP[3], 12, (GY - AP[1] - AP[3]) * e);
        ctx.save(); ctx.translate(AP[0] + AP[2] / 2, AP[1] + AP[3] / 2); ctx.scale(e, e); ctx.translate(-AP[0] - AP[2] / 2, -AP[1] - AP[3] / 2);
        ctx.beginPath(); ctx.rect(AP[0], AP[1], AP[2], AP[3]); ctx.save(); ctx.clip(); ctx.translate(AP[0], AP[1]); ctx.scale(AP[2] / W, AP[3] / H); trackerFrame(ctx, t); ctx.restore();
        ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 3; ctx.strokeRect(AP[0], AP[1], AP[2], AP[3]); ctx.restore();
        caps(ctx, 'APPROVAL', AP[0] + AP[2] / 2, AP[1] - 18, au, { size: 22, col: GOLD.lit, align: 'center', spacing: .22 });
        ctx.restore();
      }
      caps(ctx, 'CLINIC', 1690, GY + 9, span(t, tCl - .1, tCl + .35), { size: 22, col: P.cream, spacing: .22 });
      // --- the coins: a trickle, then a rush on "billions"; the column tips over and the coins become the track's sleepers
      const tl = (i) => (i < 5 ? tR5 + .15 + i * .2 : tBi - .05 + (i - 5) * .052), lean = .32 * sineIO(span(t, tT - .1, tT + .45)) ** 2;
      for (let i = 0; i < NC; i++) {
        const tli = tl(i); if (t < tli - .45) continue;
        let x = CX, y = GY - i * STEP, r = CR, tilt = .3;
        if (t < tli) { const u = span(t, tli - .45, tli); y -= 640 * (1 - u * u); tilt = .3 + .55 * Math.abs(Math.sin(u * 6 + i)); }
        else y -= 9 * Math.sin(Math.PI * span(t, tli, tli + .16));
        // lean about the bottom-right corner, then fly to the sleeper
        const dx = x - (CX + CR), dy = y - GY, px = CX + CR + dx * Math.cos(lean) - dy * Math.sin(lean), py = GY + dx * Math.sin(lean) + dy * Math.cos(lean);
        const tf = tT + .38 + (NC - 1 - i) * .016, fl = span(t, tf, tf + .62);
        if (fl > 0) { const e = sineIO(fl), [qx, qy] = arcPt([px, py], [XS(i), GY + 14], 140 + i * 4, e); x = qx; y = qy; r = lerp(CR, 25, e); tilt = lerp(.3, .4, e) + .4 * Math.sin(Math.PI * fl); }
        else { x = px; y = py; }
        B.coin(ctx, x, y, r, { tilt, edge: Math.max(3, r * .17) });
      }
      // the capsules: out of the LAB, along the rail, they stop before the trials gate
      [770, 838, 906].forEach((xs, i) => { const u = span(t, tSt + .35 + i * .14, tSt + 1.6 + i * .14); if (u <= 0) return; const x = lerp(LAB[0] + 90, xs, expoOut(u)); K.capsule(ctx, x, GY - 22 + 2 * Math.sin(t * 2 + i), 58, 0, t, { glow: .45, a: clamp(u * 5) }); });
      // the card on top of everything it turns into
      card(ctx, t, cx, cy, cw, f, { head: span(t, tWh - .15, tWh + .25), title: span(t, tWh + .05, tWh + .45), co: span(t, tTa - .05, tTa + .4) });
      caps(ctx, 'LAB', LAB[0], LAB[1] - LAB[2] * 9 / 32 - 18, span(t, tT + .6, tT + 1.0), { size: 22, col: GOLD.lit, align: 'center', spacing: .3 });
      if (g3 > .02) { ctx.fillStyle = mixHex(STEEL.deep, NIGHT.d, .3); const yb = LAB[1] + LAB[2] * 9 / 32; ctx.fillRect(LAB[0] - 5, lerp(GY, yb, g3), 10, (GY - yb) * g3); }
      // $5 bn
      const nu = span(t, tBi - .1, tBi + .35) * (1 - span(t, tT - .15, tT + .2));
      K.bigNum(ctx, '$5 bn', 1130, 480, 150, nu);
      caps(ctx, 'FROM INVESTORS', 1136, 542, span(t, tIn - .1, tIn + .35) * (1 - span(t, tT - .15, tT + .15)), { size: 26, col: P.cream, spacing: .24 });
      ctx.restore();
      // type that is not part of the world
      big(ctx, 'Maybe.', 960, 800, 84, span(t, tM - .1, tM + .35) * (1 - span(t, tC - .25, tC + .05)), { align: 'center' });
      const o1 = 1 - span(t, s.r('1.17') - .5, s.r('1.17') - .22);   // gone before the push into APPROVAL starts
      sayLine(ctx, t, [['Still', tSt], ['on', s.w('on their')], ['their', tWy], ['way', s.w('way to')]], 960, 300, 76, { align: 'center', out: o1 });
      caps(ctx, 'TO THE CLINIC', 960, 364, span(t, tCl - .1, tCl + .35) * o1, { size: 26, col: GOLD.lit, align: 'center', spacing: .28 });
    } };

  // ================================================================ S2 the tracker → 0 → one candidate (a treatment)
  const SEAL = [430, 470, 78], CARD = { x: 300, y: 300, w: 980, h: 340 }, LBL = [1110, 590, 290, 72];
  const cam2 = (t, s) => 1 + .035 * span(t, s.a, s.b);
  const S2 = { id: '1.17', out: { k: 'pull', lead: .45, dur: 1.05, ease: sineIO, fadeFrom: .45, fadeTo: .95, win: [882 - 48, 540 - 27, 96, 54] },
    draw(ctx, t, s) {
      const tO = s.w('online tracker'), tCo = s.w('counts'), tMe = s.w('medicines'), tDi = s.w('discovered'), tAI = s.w('A.I.'), tAp = s.w('approved'), tAn = s.w('anywhere');
      const tSF = s.w('so far'), tZ = s.w('zero'), t19 = s.r('1.19'), tOC = s.w('one candidate'), tCa = s.w('candidate'), tWM = s.w('within months'), tSk = s.w('skin disease'), tNE = s.w('not everyone'), tIC = s.w('it counts'), tTr = s.w('treatment'), tNC = s.w('not a cure');
      const lift = expoIn(span(t, t19 - .2, t19 + .55)), flash = Math.max(0, 1 - Math.abs(t - tZ) / .35);
      ctx.save(); zoomAt(ctx, cam2(t, s), 960, 470);
      trackerFrame(ctx, t, { lift, flash });
      // the plate's words (they lift away with it)
      if (lift < 1) {
        ctx.save(); ctx.translate(0, -1000 * lift);
        const X0 = TP.x + 72;
        caps(ctx, 'ONLINE TRACKER', X0, 262, span(t, tO - .1, tO + .35), { size: 22, col: STEEL.lit, spacing: .26 });
        big(ctx, 'Medicines', X0, 372, 82, span(t, tMe - .1, tMe + .35));
        sayLine(ctx, t, [['discovered', tDi], ['by', s.w('by A.I.')], ['A.I.', tAI]], X0, 462, 82);
        sayLine(ctx, t, [['and', s.w('and approved')], ['approved', tAp, .95]], X0, 552, 82);
        caps(ctx, 'COUNTS: FDA, EMA OR AN EQUIVALENT REGULATOR', X0 + 2, 616, span(t, tAn - .1, tAn + .4), { size: 18, col: INK.sub, spacing: .12 });
        caps(ctx, 'STRICT: A.I. CHOSE TARGET AND MOLECULE', X0 + 2, 650, span(t, tAn + .1, tAn + .6), { size: 18, col: INK.sub, spacing: .12 });
        caps(ctx, 'SO FAR', WIN[0] + WIN[2] / 2, WIN[1] - 22, span(t, tSF - .1, tSF + .3), { size: 22, col: GOLD.lit, align: 'center', spacing: .3 });
        caps(ctx, 'CHECKED ' + B.TRACKER_DATE, WIN[0] + WIN[2] / 2, WIN[1] + WIN[3] + 40, span(t, tZ + .15, tZ + .55), { size: 18, col: INK.sub, align: 'center', spacing: .16 });
        ctx.restore();
      }
      // the counter drum: spins from "counts", slows down and lands on 0 exactly on "zero"
      const u = span(t, tCo, tZ), q = 7 + 33 * (1 - (1 - u) ** 2), speed = u < 1 ? 66 * (1 - u) / Math.max(.5, tZ - tCo) : 0;
      const wx = WIN[0] + WIN[2] / 2, wy = WIN[1] + WIN[3] / 2, DH = 300;
      const fly = span(t, t19 - .25, t19 + .55), fe = sineIO(fly);
      if (fly <= 0 && t > tCo - .4) {
        ctx.save(); ctx.translate(0, -1000 * lift); ctx.beginPath(); ctx.roundRect(WIN[0] + 4, WIN[1] + 4, WIN[2] - 8, WIN[3] - 8, 12); ctx.clip();
        const ap = clamp((t - tCo + .4) * 3), d0 = Math.floor(q), fr = q - d0, bump = 1 + .1 * Math.max(0, 1 - Math.abs(t - tZ - .05) / .25);
        for (const [dd, oy] of [[d0, -fr * DH], [d0 + 1, (1 - fr) * DH]]) {
          const blur = clamp(speed / 14);
          for (const [k, al] of blur > .05 ? [[-.22, .25 * blur], [0, 1 - .45 * blur], [.22, .25 * blur]] : [[0, 1]]) {
            ctx.save(); ctx.translate(wx, wy + oy + k * DH); ctx.scale(bump, bump);
            K.T(ctx, String(((dd % 10) + 10) % 10), 0, 96, { size: 280, serif: true, col: mixHex(P.cream, GOLD.core, flash), align: 'center', a: ap * al });
            ctx.restore();
          }
        }
        ctx.restore();
        if (flash > 0) { ctx.save(); ctx.strokeStyle = rgba(STEEL.lit, .7 * flash); ctx.lineWidth = 3; const rr = 200 + 160 * (1 - flash); ctx.beginPath(); ctx.arc(wx, wy - 1000 * lift, rr, 0, 7); ctx.stroke(); ctx.restore(); }
      }
      // 1.19 the 0 flies into the seal of the candidate card; the card unfolds out of the seal
      if (fly > 0) {
        const [x, y] = B.arcPt([wx, wy], [SEAL[0], SEAL[1]], 220, fe), k = lerp(1, .5, fe);
        if (fly < 1) { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-.5 * Math.sin(Math.PI * fly)); K.T(ctx, '0', 0, 96, { size: 280, serif: true, col: mixHex(P.cream, GOLD.lit, fe), align: 'center', a: 1 - span(fly, .8, 1) }); ctx.restore(); }
      }
      const un = expoOut(span(t, t19 + .45, t19 + 1.15));
      if (un > 0) {
        const rx = lerp(SEAL[0] - SEAL[2], CARD.x, un), ry = lerp(SEAL[1] - SEAL[2], CARD.y, un), rw = lerp(SEAL[2] * 2, CARD.w, un), rh = lerp(SEAL[2] * 2, CARD.h, un);
        ctx.save(); ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 8); ctx.clip();
        B.paper(ctx, CARD.x, CARD.y, CARD.w, CARD.h, { r: 8 });
        const X1 = CARD.x + 260;
        K.T(ctx, 'ONE CANDIDATE', X1, CARD.y + 74, { size: 20, weight: 700, col: PAPER.ink2, spacing: .22, a: span(t, tOC - .1, tOC + .3) });
        ctx.fillStyle = rgba(PAPER.ink, .3); ctx.fillRect(X1, CARD.y + 92, 640 * expoOut(span(t, tOC, tOC + .6)), 2);
        big(ctx, 'Zasocitinib', X1, CARD.y + 172, 76, span(t, tCa - .1, tCa + .35), { col: PAPER.ink, glow: false });
        caps(ctx, 'FDA DECISION DUE Q1 2027 · TAKEDA', X1 + 2, CARD.y + 222, span(t, tWM - .1, tWM + .35), { size: 21, col: PAPER.ink, spacing: .12 });
        caps(ctx, 'PSORIASIS, A SKIN DISEASE', X1 + 2, CARD.y + 262, span(t, tSk - .1, tSk + .35), { size: 21, col: PAPER.ink, spacing: .12 });
        ctx.restore();
      }
      B.seal(ctx, SEAL[0], SEAL[1], SEAL[2], t, { u: span(t, t19 + .35, t19 + .75) });
      if (t > t19 + .5) K.capsule(ctx, SEAL[0], SEAL[1], 76, -.55, t, { flat: true, a: span(t, t19 + .5, t19 + .8) });
      // the label: CURE? → (flips) TREATMENT
      const lu = span(t, tIC + .05, tIC + .4), lf = span(t, tTr - .12, tTr + .3);
      if (lu > 0) {
        const [lx, ly, lw, lh] = LBL, sy = Math.abs(Math.cos(Math.PI * lf)), bk = lf >= .5, e = expoOut(lu);
        ctx.save(); ctx.translate(lx, ly + (1 - e) * -30); ctx.scale(1, Math.max(.02, sy)); ctx.globalAlpha *= clamp(lu * 3);
        ctx.fillStyle = NIGHT.b; ctx.beginPath(); ctx.roundRect(-lw / 2, -lh / 2, lw, lh, 8); ctx.fill();
        ctx.strokeStyle = rgba(bk ? GOLD.lit : STEEL.lit, .9); ctx.lineWidth = 2.5; ctx.stroke();
        K.T(ctx, bk ? 'TREATMENT' : 'CURE?', 0, 13, { size: 36, weight: 700, col: bk ? GOLD.lit : STEEL.lit, align: 'center', spacing: .16 });
        ctx.restore();
      }
      caps(ctx, 'NOT A CURE', LBL[0], LBL[1] + 82, span(t, tNC - .1, tNC + .3), { size: 24, col: STEEL.lit, align: 'center', spacing: .24 });
      // the dispute: a steel tag on the card's corner
      B.noteTag(ctx, CARD.x + CARD.w - 12, CARD.y + 14, 330, t, { u: span(t, tNE - .15, tNE + .6), head: 'DISCOVERED BY A.I.?', title: 'Disputed', lines: ['TRACKER: COMPUTATIONAL', 'DESIGN, NOT EXPLICIT A.I.'] });
      ctx.restore();
    } };

  // ================================================================ S3 the life line → volunteers → the model → risks → cures → the bottleneck
  const LY = 540, AGE = (a) => lerp(260, 1660, a / 90), NOW = AGE(40), DISC = [1240, 470], OY = 470, MR1 = Tm.MR(1);
  const G = { cols: 10, rows: 8, dx: 50, dy: 58 }, gx0 = NOW - (G.cols - 1) * G.dx, gy0 = LY - 4 * G.dy;
  const cells = []; for (let j = 0; j < G.rows; j++) for (let i = 0; i < G.cols; i++) { const x = gx0 + i * G.dx, y = gy0 + j * G.dy; cells.push({ x, y, d: Math.hypot(x - NOW, y - LY), e: Math.hypot(x - DISC[0], y - DISC[1]) }); }
  const order = [...cells.keys()].sort((p, q) => cells[p].e - cells[q].e); order.forEach((k, n) => (cells[k].n = n));
  const rb = K.prng(17), BARS = Array.from({ length: 64 }, (_, j) => ({ x: 1450 + j * 11.6, h: 26 + 170 * rb() ** 1.6, a: .45 + .55 * rb() }));
  const camX = (t, s) => 360 * quartIO(span(t, s.r('1.23') - .45, s.r('1.23') + 1.1)) + 340 * quartIO(span(t, s.r('1.25') - .35, s.r('1.25') + .9)) + 640 * sineIO(span(t, s.r('1.26') - .5, s.r('1.26') + 1.0));
  const ZEND = (s) => 1 + .03 * span(MR1, s.a, MR1), z3 = (t, s) => 1 + .03 * span(t, s.a, MR1);
  const FN = (s) => [960 + camX(MR1, s), OY];   // the funnel sits exactly where the camera ends: its mouth is at (960, 470) on the cut
  const V = 420, ENT = 270;   // capsule speed (px/s) and the funnel's entry radius
  const slot = (k) => (k < 9 ? [128, Math.PI + k * 2 * Math.PI / 9] : k < 23 ? [192, Math.PI + .22 + (k - 9) * 2 * Math.PI / 14] : null);
  const S3 = { id: '1.21', out: { k: 'cut' },
    draw(ctx, t, s) {
      const tP = s.w('Predicting'), tIl = s.w('illness'), tMF = s.w('moving fast'), t22 = s.r('1.22'), tAI = s.w('A.I.'), tHR = s.w('health records'), tBr = s.w('British'), tVo = s.w('volunteers');
      const t23 = s.r('1.23'), tEs = s.w('estimates'), tPe = s.w('person\'s'), tRi = s.w('risk'), tTh = s.w('thousand'), tYA = s.w('years ahead');
      const t24 = s.r('1.24'), tRT = s.w('research tool'), tRu = s.w('rules for'), t25 = s.r('1.25'), tCu = s.w('cures'), tCo = s.w('come'), tFa = s.w('faster'), t26 = s.r('1.26'), tSl = s.w('slow');
      const cx = camX(t, s), [fx, fy] = FN(s), zE = ZEND(s);
      K.ground(ctx, t, { glow: [900, 470, 1100, .4], col: mixHex(P.blue0, CYAN.deep, .2 * span(t, t22, t22 + 1)), stars: 40, seed: 52 });
      ctx.save(); zoomAt(ctx, z3(t, s), 960, OY); ctx.translate(-cx, 0);
      // --- 1.21 one person's life line: born · today · risks ahead
      const lineIn = expoOut(span(t, s.a - .4, s.a + .9)), col22 = span(t, t22 - .1, t22 + .5), shrink = sineIO(col22);
      if (shrink < 1) {
        const L0 = lerp(lerp(NOW, AGE(0), lineIn), NOW, shrink), L1 = lerp(lerp(NOW, AGE(90), lineIn), NOW, shrink);
        ctx.fillStyle = rgba(P.cream, .85); ctx.fillRect(L0, LY - 2.5, NOW - L0, 5);
        ctx.save(); ctx.setLineDash([14, 11]); ctx.strokeStyle = rgba(STEEL.lit, .65); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(NOW, LY); ctx.lineTo(L1, LY); ctx.stroke(); ctx.restore();
        const ta = (1 - shrink) * span(t, s.a + .2, s.a + .7);
        ctx.fillStyle = rgba(P.cream, .85 * ta); ctx.fillRect(AGE(0) - 2, LY - 20, 4, 40);
        caps(ctx, 'BORN', AGE(0), LY + 56, ta, { size: 22, col: INK.sub, align: 'center', spacing: .22 });
        caps(ctx, 'TODAY', NOW, LY + 58, ta, { size: 26, col: P.cream, align: 'center', spacing: .26 });
        [10, 22, 31].forEach((a, i) => { const k = ta * span(t, s.a + .3 + i * .1, s.a + .6 + i * .1); ctx.fillStyle = rgba(P.cream, .6 * k); ctx.beginPath(); ctx.arc(AGE(a), LY, 7, 0, 7); ctx.fill(); });
        [48, 57, 63, 71].forEach((a, i) => {   // risks ahead (amber drops above the future)
          const k = span(t, tMF - .15 + i * .12, tMF + .3 + i * .12) * (1 - shrink); if (k <= 0) return; const x = AGE(a), y = LY - 66 - (i % 2) * 40, e = expoOut(k);
          ctx.strokeStyle = rgba(AMBER.base, .55 * k); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, LY - 8); ctx.lineTo(x, y + 18); ctx.stroke(); K.halo(ctx, x, y, 50, .3 * k, rgba(AMBER.base, 1), AMBER.core);
          ctx.fillStyle = AMBER.base; ctx.globalAlpha = clamp(k * 3); ctx.beginPath(); ctx.moveTo(x, y - 26 * e); ctx.quadraticCurveTo(x + 18 * e, y, x, y + 16 * e); ctx.quadraticCurveTo(x - 18 * e, y, x, y - 26 * e); ctx.fill(); ctx.globalAlpha = 1;
        });
        caps(ctx, 'RISKS AHEAD', AGE(60), LY + 58, span(t, tMF + .2, tMF + .6) * (1 - shrink), { size: 26, col: AMBER.lit, align: 'center', spacing: .24 });
      }
      // --- 1.22 the dot clones into a grid of volunteers; their records stream into the model disc
      const gIn = (c) => span(t, t22 + .3 + c.d * .0011, t22 + .65 + c.d * .0011), fade3 = 1 - span(t, t25 - .4, t25 + .4);
      cells.forEach((c) => { const k = c.d < 1 ? 1 : gIn(c); if (k <= 0 || fade3 <= 0) return; const lit = c.d < 1 ? 1 : .55; B.figureGlyph(ctx, c.x, c.y + 20, 40 * (.6 + .4 * expoOut(k)), mixHex(INK.sub, P.cream, lit * .6), clamp(k * 3) * (.55 + .45 * lit) * fade3); });
      if (t < t22 + .4) { const k = 1 - span(t, t22 + .2, t22 + .4); K.halo(ctx, NOW, LY, 60, .6 * k, rgba(P.cream, 1), '#ffffff'); ctx.fillStyle = rgba(P.cream, k); ctx.beginPath(); ctx.arc(NOW, LY, 12, 0, 7); ctx.fill(); }
      const du = span(t, tAI - .2, tAI + .5);
      if (du > 0) { K.machine(ctx, DISC[0], DISC[1], 76 * expoOut(du), t, { think: span(t, tHR, tHR + 1) * (1 - span(t, t25, t25 + 1)) }); caps(ctx, 'A.I. MODEL', DISC[0], DISC[1] + 128, span(t, tAI, tAI + .4) * (1 - span(t, t23 - .3, t23)), { size: 22, col: CYAN.body, align: 'center', spacing: .26 }); }
      cells.forEach((c) => {   // each volunteer's record card flies along an arc into the disc
        const te = tHR - .1 + c.n * .024, u = span(t, te, te + .8); if (u <= 0 || u >= 1) return; const e = sineIO(u), [x, y] = arcPt([c.x, c.y - 6], DISC, 90 + (c.y - DISC[1]) * .2, e);
        B.recordCard(ctx, x, y, lerp(30, 12, e), { a: clamp(u * 6) * (1 - span(u, .85, 1)), rot: .3 * (1 - e) });
      });
      const nu = span(t, tBr - .1, tBr + .35) * fade3;
      K.bigNum(ctx, '402,799', gx0 - 10, gy0 - 64, 78, nu);
      caps(ctx, 'VOLUNTEERS · UK BIOBANK', gx0 - 6, gy0 - 28, span(t, tVo - .1, tVo + .35) * fade3, { size: 21, col: P.cream, spacing: .2 });
      // --- 1.23 out of the disc: one person's line with a fan of risk bars (1,000+ diseases, up to 20 years ahead)
      const ol = span(t, tEs - .15, tEs + .75), cyan = span(t, t25 - .2, t25 + .6), lineEnd = 1316 + (fx - ENT - 1316) * expoOut(ol);
      if (ol > 0) { ctx.fillStyle = rgba(mixHex(P.cream, CYAN.body, cyan), .85); ctx.fillRect(1316, OY - 1.5, lineEnd - 1316, 3); if (cyan > 0) K.halo(ctx, (1316 + lineEnd) / 2, OY, 500, .12 * cyan, rgba(CYAN.body, 1), CYAN.core); }
      const pu = span(t, tPe - .1, tPe + .35) * (1 - span(t, t25 - .3, t25 + .2));
      if (pu > 0) { B.figureGlyph(ctx, 1410, OY - 2, 64 * expoOut(pu), P.cream, clamp(pu * 3)); caps(ctx, 'ONE PERSON', 1410, OY + 40, pu, { size: 18, col: INK.sub, align: 'center', spacing: .2 }); }
      const fold = span(t, t25 - .25, t25 + .55);
      BARS.forEach((b, j) => { const k = span(t, tRi - .1 + j * .014, tRi + .45 + j * .014) * (1 - expoIn(span(fold, j / 64 * .5, j / 64 * .5 + .5))); if (k <= 0) return; ctx.fillStyle = rgba(AMBER.base, b.a * clamp(k * 2)); ctx.fillRect(b.x - 2.5, OY - 3 - b.h * expoOut(k), 5, b.h * expoOut(k)); });
      const tu = span(t, tTh - .1, tTh + .35) * (1 - span(t, t25 - .3, t25 + .1));
      big(ctx, [['1,000+', .95], [' diseases', 0]], 1450, 226, 74, tu);
      const bu = span(t, tYA - .2, tYA + .5) * (1 - span(t, tRu - .4, tRu - .1));
      if (bu > 0) { const xb = 1410, xe = BARS[63].x + 4, e = sineIO(bu); ctx.save(); ctx.globalAlpha *= clamp(bu * 3); ctx.strokeStyle = rgba(STEEL.lit, .9); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xb, OY + 40); ctx.lineTo(xb, OY + 54); ctx.lineTo(lerp(xb, xe, e), OY + 54); if (e > .97) ctx.lineTo(xe, OY + 40); ctx.stroke(); ctx.restore();
        caps(ctx, 'UP TO 20 YEARS AHEAD', (xb + xe) / 2, OY + 96, span(bu, .3, 1), { size: 24, col: STEEL.lit, align: 'center', spacing: .22 }); }
      // --- 1.24 a research tool; rules for patients still in their infancy
      K.stamp(ctx, 'RESEARCH TOOL', 1830, 380, span(t, tRT - .05, tRT + .4), { col: STEEL.lit, size: 46, rot: -.08, off: span(t, t25 - .3, t25 + .3) });
      const ru = span(t, tRu - .15, tRu + .6), rOut = span(t, t25 - .3, t25 + .2);
      if (ru > 0 && rOut < 1) { ctx.save(); ctx.translate(0, -320 * expoIn(rOut)); B.noteTag(ctx, 1560, OY + 2, 360, t, { u: ru, head: 'RULES FOR PATIENTS', title: 'In their infancy', a: 1 - rOut }); ctx.restore(); }
      // --- 1.25 / 1.26 capsules leave the line faster and faster, run into the bottleneck and jam around its mouth
      const fu = span(t, t26 - .35, t26 + .6);
      if (fu > 0) B.funnel(ctx, fx, fy, 250, 90 / zE, t, { u: fu });
      const rate = (tt) => 1.3 + 8.7 * span(tt, tFa - .5, tFa + .5), pr = K.prng(29);
      let tt = t25 - .05, n = 0, cap = 0;
      while (tt < t && n < 80) {
        const age = t - tt, x = 1320 + V * age, jit = pr();
        if (x < fx - ENT) K.capsule(ctx, x, OY - 1 + 3 * Math.sin(tt * 7), 50, .06 * Math.sin(tt * 5), t, { glow: .35, a: clamp(age * 5) });
        else {   // captured: glide from the rim into its ring slot (tangent to the ring)
          const tIn = tt + (fx - ENT - 1320) / V, sl = slot(cap++), u = span(t, tIn, tIn + .75), e = expoOut(u);
          if (sl) { const [rr, a] = sl, sx = fx + Math.cos(a) * rr, sy = fy + Math.sin(a) * rr, [x2, y2] = arcPt([fx - ENT, OY], [sx, sy], 30 * (jit - .5), e); K.capsule(ctx, x2, y2, lerp(50, 46, e), lerp(0, a + Math.PI / 2, e) + .05 * Math.sin(t * 3 + n), t, { glow: .2 }); }
          else K.capsule(ctx, fx - ENT - 30 - (cap - 24) * 56, OY, 46, 0, t, { glow: .2 });
        }
        tt += 1 / rate(tt); n++;
      }
      ctx.restore();
      // type outside the world
      sayLine(ctx, t, [['Predicting', tP], ['illness', tIl]], 960, 330, 84, { align: 'center', out: 1 - span(t, t22 - .3, t22) });
      caps(ctx, 'IS MOVING FAST, TOO', 960, 394, span(t, tMF - .1, tMF + .35) * (1 - span(t, t22 - .3, t22)), { size: 26, col: GOLD.lit, align: 'center', spacing: .26 });
      const o5 = 1 - span(t, t26 - .4, t26 - .1);
      sayLine(ctx, t, [['The', s.w('the cures')], ['cures', tCu], ['come', tCo]], 960, 300, 80, { align: 'center', out: o5 });
      caps(ctx, 'FASTER THAN EVER', 960, 364, span(t, tFa - .1, tFa + .35) * o5, { size: 26, col: GOLD.lit, align: 'center', spacing: .28 });
      sayLine(ctx, t, [['What', t26], ['would', s.w('would still')], ['still', s.w('still be')], ['be', s.w('be slow')], ['slow?', tSl, .95]], 960, 158, 76, { align: 'center' });
    } };

  return [S1, S2, S3];
}
