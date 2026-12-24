// Film 117 · c05 · Builder B1 · CH 2 · the dark lab bench: one tube, proteins, eleven organ ages (wow 2.09)
// rows 2.01–2.27 · 27 rows · ~1:51.4–3:18.3 (anchor on row ids / s.w(phrase) only; mid-roll 1 may sit after 1.16 or after 2.09)
// STATUS (B1, 23.12.): built. ONE world = the dark lab bench (BENCH y 840), the tube stands at TUBE, the printout hangs from its slot
//   at (PX, PY). Screen = world when the camera rests, so all shots meet on the same picture.
//   P1 (2.01–2.05) the cyan reading line of 1.16 (x 960) widens into the glass of ONE tube, amber blood fills it → push INTO the tube:
//      proteins drift as tiny written strokes → they sort into lanes, each organ its own handwriting (heart loops · liver zigzag · brain
//      coils) → pull back out: a wall of hundreds of tubes lights up behind the cyan disc (trained on many people) → the camera comes to
//      rest, the three handwritings run up the feed line into the slot of the printer (the carrier into the first rows, Selbstkritik ✓)
//   S5 (2.06–2.09, reference shot, refined): HEART · LIVER · BRAIN print row by row, the strokes keep running up the feed line, then the
//      other eight rows in one breath: 11 READINGS · 1 SAMPLE now sits lower left (the old empty corner, Selbstkritik ✓), the tube moved
//      right next to the paper (x 560) so the left column is free for words
//   P3 (2.10–2.14) a magnifier glides over the paper: under the glass every row is the same grey (NOT BY EYE) → the kidney row lifts off
//      as a strip of hundreds of hair-thin bars that tremble, a cyan line finds their pattern → the disc, a closed box WHY? is pushed off
//      the bench → a grid of tiny bodies flows into the disc, one young one glows gold → back on the paper: the kidney row flickers
//   P4 (2.15–2.20) truck right along the same bench: five figures, a tiny reading over each; over YOU (amber) one marker runs away (1 IN 5)
//      → push in: you stand easy, one organ glows inside you, its marker races; you breathe (NOTHING HURTS), the glow goes dark from the
//      outside (NOTHING SHOWS) → AGE 45: two rows lift into a small card, KIDNEYS far right, HEART on time → plate · moon · calendar,
//      three gold arrows bend to the kidney row (A TARGET)
//   P5 (2.21–2.27) the card flips: its back is the full paper of someone whose brain and immune rows read young (gold) → two bars RISK
//      OF DYING, the second less than half → it flips back to yours: SENTENCE stamp over the racing marker, struck out → the kidney row
//      becomes an address tag with a pin → the pin goes into the body outline at the kidneys → the whole bench shrinks into a lit lab
//      window, the doctor's window beside it stays dark.
// IN : MR1 hard cut (cyan line x 960 → the tube at x 960) or, if mid-roll 1 moves to 2.09, a short dissolve on the same line (c04 T3)
// OUT: iris out of the round window of the lab (c06 2.28: the tube light sinks, a second round window opens: the eye)
//   MR1 alt: if mid-roll 1 sits after 2.09, P3 starts on the MR with the printout in exactly the same place (form rhyme on the paper).
import * as K from '../lib/f117_kit.mjs';
const { P, W, H, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, GOLD, AMBER, CY, ASH, camKeys, withCam, camPt } = K;

// the reading of one 60-year-old (illustration, not data): most organs near 60, the kidneys well ahead (2.15/2.19), brain + immune young
export const READING = [['heart', 57], ['liver', 63], ['brain', 55], ['lung', 61], ['kidney', 71], ['intestine', 59], ['pancreas', 60], ['artery', 64], ['immune', 51], ['muscle', 62], ['fat', 58]];
// the back of the card (2.22): someone whose organs mostly read young, brain and immune system clearly
const YOUNG = [['heart', 54], ['liver', 58], ['brain', 46], ['lung', 57], ['kidney', 61], ['intestine', 56], ['pancreas', 59], ['artery', 60], ['immune', 44], ['muscle', 57], ['fat', 61]];
export const BENCH = 840, TUBE = [560, 846, 340], PX = 760, PY = 104, PW = 900, PRH = 56;
const ROWY = (i) => PY + 74 + i * PRH + PRH / 2, RX0 = PX + 320, RW = PW - 360, VX = (v) => RX0 + clamp((v - 20) / 70) * RW;
const KID = 4, CAPY = TUBE[1] - TUBE[2], FEED = [[TUBE[0], CAPY], [TUBE[0], 330], [PX - 40, PY + 60], [PX - 10, PY + 6]];
const bez = (u) => { const [a, b, c, d] = FEED, v = 1 - u; return [0, 1].map((k) => v * v * v * a[k] + 3 * v * v * u * b[k] + 3 * v * u * u * c[k] + u * u * u * d[k]); };
// ---- handwriting: each organ writes its proteins in its own stroke (0 heart = loops · 1 liver = zigzag · 2 brain = coil · 3+ generic hook)
function glyph(ctx, kind, x, y, s, rot, col, a = 1) {
  if (a <= 0 || s < .6) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, s * .16); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  if (kind === 0) for (let i = 0; i <= 40; i++) { const u = i / 40, px = s * (1.8 * u - .9) - s * .26 * Math.sin(u * Math.PI * 6), py = -s * .3 * Math.cos(u * Math.PI * 6); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  else if (kind === 1) { ctx.moveTo(-s, s * .25); for (let i = 1; i <= 6; i++) ctx.lineTo(-s + i * s / 3, i % 2 ? -s * .3 : s * .25); }
  else if (kind === 2) for (let i = 0; i <= 44; i++) { const u = i / 44, r = s * (.08 + .62 * u), q = u * Math.PI * 5; const px = Math.cos(q) * r, py = Math.sin(q) * r * .8; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  else { ctx.moveTo(-s * .8, 0); ctx.quadraticCurveTo(0, -s * .7, s * .4, 0); ctx.quadraticCurveTo(s * .7, s * .4, s * .9, -s * .2); }
  ctx.stroke(); ctx.restore();
}
const HAND = [GOLD.lit, '#ffe2c0', CY.lit];   // stroke colours of the three handwritings (inside the amber blood)
function bench(ctx, t, o = {}) {
  K.night(ctx, t, { glow: o.glow || [900, 430, 1000, .42], stars: 30, seed: 22 });
  ctx.fillStyle = K.lin(ctx, 0, BENCH, 0, BENCH + 260, [[0, '#121a50'], [1, '#060a24']]); ctx.fillRect(-3000, BENCH, 9000, 900);
  ctx.fillStyle = rgba(AMBER.lit, .18); ctx.fillRect(-3000, BENCH, 9000, 2);
}
function slot(ctx) { ctx.fillStyle = K.lin(ctx, 0, PY - 16, 0, PY + 2, [[0, '#1d2a6e'], [1, '#0d1440']]); ctx.fillRect(PX - 24, PY - 16, PW + 48, 18); ctx.fillStyle = CY.base; ctx.fillRect(PX - 24, PY - 16, PW + 48, 2); }
function feed(ctx, a = 1, u = 1) { if (a <= 0) return; ctx.save(); ctx.strokeStyle = rgba(AMBER.base, .55 * a); ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 40 * u; i++) { const [x, y] = bez(i / 40); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }
// strokes running up the feed line into the slot (kinds cycle), dens per second, between t0 and t1
function feedRun(ctx, t, t0, t1, kinds = [0, 1, 2], o = {}) {
  if (t < t0 || t > t1 + 1.6) return; const n = Math.floor((Math.min(t, t1) - t0) * (o.rate ?? 3));
  for (let k = Math.max(0, n - 6); k <= n; k++) { const tb = t0 + k / (o.rate ?? 3), u = (t - tb) / 1.4; if (u < 0 || u > 1) continue; const [x, y] = bez(sineIO(u));
    glyph(ctx, kinds[k % kinds.length], x, y, o.s ?? 13, -.6, HAND[kinds[k % kinds.length] % 3], Math.sin(Math.PI * u)); }
}
// a mini person pictogram for the grid of bodies (2.13)
function pict(ctx, x, y, s, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - s * .82, s * .14, 0, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(x - s * .2, y - s * .64, s * .4, s * .64, s * .14); ctx.fill(); }
function plateIcon(ctx, x, y, s, col) { ctx.strokeStyle = col; ctx.lineWidth = s * .07; ctx.beginPath(); ctx.arc(x, y, s * .42, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, s * .26, 0, 7); ctx.stroke(); }
function moonIcon(ctx, x, y, s, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, s * .4, 0, 7); ctx.arc(x + s * .18, y - s * .12, s * .34, 0, 7, true); ctx.fill('evenodd'); }
function calIcon(ctx, x, y, s, col) { ctx.strokeStyle = col; ctx.lineWidth = s * .07; ctx.beginPath(); ctx.roundRect(x - s * .4, y - s * .34, s * .8, s * .72, s * .08); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - s * .4, y - s * .12); ctx.lineTo(x + s * .4, y - s * .12); ctx.stroke();
  ctx.fillStyle = col; for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) ctx.fillRect(x - s * .26 + c * s * .2, y + s * .0 + r * s * .16, s * .1, s * .08); }
function magnifier(ctx, x, y, r) { ctx.save(); ctx.strokeStyle = '#dfe6ff'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.strokeStyle = '#2a3474'; ctx.beginPath(); ctx.moveTo(x + r * .72, y + r * .72); ctx.lineTo(x + r * 1.45, y + r * 1.45); ctx.stroke(); ctx.restore(); }
// the printout at its home (rows of a reading; extra options passed through)
function paper(ctx, t, rows, o = {}) { return K.printout(ctx, t, { x: PX, y: PY, w: PW, head: o.head || 'ONE BLOOD SAMPLE · ORGAN AGES', ref: o.ref ?? 60, rows: rows.map(([organ, v]) => ({ organ, v })), rowH: PRH, ...o }); }

export default async function c05(Tm, R) {
  const r = (id) => R[id];
  const MRi = (line) => { const i = (Tm.midrolls || []).findIndex((m) => m.line === line); return i < 0 ? 0 : i + 1; };
  const mrA = MRi('1.16'), mrB = MRi('2.09');
  // ================================================================ P1 one tube → proteins → handwriting → many people → the slot (2.01–2.05)
  const [tx, ty, th] = TUBE, TW = th * .22, liqTop = ty - th * .86 * .62;
  const ZIN = 22, LANE = [430, 560, 690];
  const cam1 = camKeys([[r('2.01') - 2, 1.6, tx, 676, 960, 568], [r('2.02') - .1, 1.75, tx, 680, 960, 568], [r('2.02') + 2.8, ZIN, tx, 748, 1150, 600], [r('2.04') + .1, ZIN * 1.04, tx, 748, 1150, 600],
    [r('2.04') + 2.6, .8, 1150, 520, 960, 560], [r('2.05') - .1, .82, 1150, 520, 960, 560], [r('2.05') + 1.7, 1, 960, 540, 960, 540], [r('2.06') + 1, 1, 960, 540, 960, 540]]);
  // proteins: world positions inside the liquid; sorted into lanes on 2.03
  const rrP = K.prng(4711), PROT = Array.from({ length: 150 }, (_, i) => { const rr = rrP; return { k: i % 3, x: tx - TW / 2 + 4 + rr() * (TW - 8), y: liqTop + 8 + rr() * (ty - TW / 2 - liqTop - 8), ph: rr() * 6, rot: rr() * 6, j: Math.floor(i / 3) / 50 }; });
  const RACK = [], rr = K.prng(808); for (let rI = 0; rI < 9; rI++) for (let c = 0; c < 18; c++) { RACK.push([1000 + c * 50 + (rI % 2) * 8, 200 + rI * 66 + 60, .35 + rr() * .45, rI, c]); }
  const DISC = [1450, 470];
  const P1 = { id: '2.01', pre: mrA ? (R2, T) => R2['2.01'] - T.MR(mrA) : .3, out: { k: 'cut' },
    draw(ctx, t, s) {
      const c = cam1(t), t2 = r('2.02'), t3 = r('2.03'), t4 = r('2.04'), t5 = r('2.05');
      const tBlood = s.w('blood', 0, r('2.01') + 1.6), tHand = s.w('handwriting', 0, t3 + 1.4), tTrain = s.w('trained', 0, t4 + 1.6), tApart = s.w('apart', 0, t4 + 5.4), tOld = s.w('how old', 0, t5 + 1.2);
      const glass = sineIO(span(t, s.a + .25, s.a + 1.1)), fill = sineIO(span(t, tBlood - .5, tBlood + .5)), inside = clamp((c.z - 4) / 5);
      const rackU = span(t, tTrain - .4, tTrain + 1.4) * (1 - span(t, t5 + .2, t5 + 1.3)), discU = span(t, t4 + .6, t4 + 1.4) * (1 - span(t, t5 + .5, t5 + 1.4));
      bench(ctx, t);
      withCam(ctx, c, () => {
        // the wall of tubes (2.04): hundreds of people's blood, lit in a wave
        if (rackU > 0) for (const [x, y, f, rI, cI] of RACK) { const wv = span(t, tTrain - .2 + (cI + rI) * .035, tTrain + .4 + (cI + rI) * .035); ctx.save(); ctx.globalAlpha *= rackU * (.35 + .65 * wv); K.tube(ctx, t, x, y, 56, { fill: f, glow: .25 * wv, label: false }); ctx.restore(); }
        if (inside < 1) { ctx.save(); ctx.globalAlpha *= 1 - inside; K.tube(ctx, t, tx, ty, th, { w: lerp(4, TW, glass), fill: .62 * fill, glow: .8 * fill, label: glass > .9 ? 'YOU' : false }); ctx.restore(); }
        // the feed line and the slot (2.05 on)
        const fa = span(t, t5 + .6, t5 + 1.5); if (fa > 0) { ctx.save(); ctx.globalAlpha *= fa; slot(ctx); ctx.restore(); feed(ctx, 1, sineIO(fa)); }
        if (discU > 0) { const dp = [lerp(DISC[0], PX + PW / 2, sineIO(span(t, t5 + .2, t5 + 1.4))), lerp(DISC[1], PY - 8, sineIO(span(t, t5 + .2, t5 + 1.4)))];
          if (rackU > .05) { ctx.save(); ctx.globalAlpha *= rackU * .5; ctx.strokeStyle = rgba(CY.base, .3); ctx.lineWidth = 1.5; for (let k = 0; k < RACK.length; k += 9) { const [x, y] = RACK[k]; ctx.beginPath(); ctx.moveTo(x, y - 30); ctx.lineTo(dp[0], dp[1]); ctx.stroke(); } ctx.restore(); }
          K.ai(ctx, dp[0], dp[1], 70 * lerp(1, .3, span(t, t5 + .2, t5 + 1.4)), t, { a: discU, think: span(t, tApart - .4, tApart + .4) * (1 - span(t, tApart + 1.4, tApart + 2)) });
          // the three handwritings told apart, on short threads to the right of the disc
          const ap = span(t, tApart - .3, tApart + .5) * (1 - span(t, t5 - .2, t5 + .4)); if (ap > 0) for (let k = 0; k < 3; k++) { const gx = dp[0] + 170, gy = dp[1] - 110 + k * 110; ctx.save(); ctx.globalAlpha *= ap; ctx.strokeStyle = rgba(CY.base, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(dp[0] + 60, dp[1]); ctx.lineTo(gx - 40, gy); ctx.stroke(); ctx.restore();
            glyph(ctx, k, gx, gy, 22, 0, HAND[k], ap); K.organIcon(ctx, ['heart', 'liver', 'brain'][k], gx + 70, gy, 44, { col: P.cream, a: ap }); }
        }
      });
      // the line of 1.16: the cut lands on it, it widens into the glass (the same drifting specks as c04 T3's last frames)
      K.dust(ctx, 22, 90, 960, 560, 800, 340, t, .8 * (1 - glass));
      if (glass < 1) { const lw = 1 - glass; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(CY.base, .25 * lw); ctx.fillRect(930, 300, 60, 540); ctx.fillStyle = rgba(CY.core, lw); ctx.fillRect(958.5, 300, 3, 540); K.lineGlint(ctx, t, lw); ctx.restore(); }
      // inside the tube: the amber blood fills the frame, proteins as written strokes (screen space, sized by the zoom)
      if (inside > 0) {
        const [xl] = camPt(c, tx - TW / 2, 0), [xr] = camPt(c, tx + TW / 2, 0), [, yt] = camPt(c, 0, liqTop);
        ctx.save(); ctx.globalAlpha *= inside; ctx.beginPath(); ctx.rect(xl, Math.max(-10, yt), xr - xl, H + 20); ctx.clip();
        ctx.fillStyle = K.lin(ctx, xl, 0, xr, 0, [[0, '#5a2c14'], [.4, '#8a4a20'], [.75, '#a8612a'], [1, '#5a2c14']]); ctx.fillRect(xl, -10, xr - xl, H + 20);
        ctx.fillStyle = K.rad(ctx, 1150, 560, 900, [[0, rgba(AMBER.base, .35)], [1, rgba(AMBER.base, 0)]]); ctx.fillRect(xl, -10, xr - xl, H + 20);
        const so = sineIO(span(t, tHand - .9, tHand + .9)) * (1 - sineIO(span(t, t4 + .3, t4 + 1.6)));
        for (const p of PROT) {
          const wx0 = p.x + Math.sin(t * .35 + p.ph) * 2.2, wy0 = p.y + Math.cos(t * .28 + p.ph) * 1.6;
          const lx = tx - TW / 2 + 6 + ((p.j + t * .006 * (p.k + 1)) % 1) * (TW - 12), ly = 748 + (LANE[p.k] - 600) / ZIN + Math.sin(t * 1.3 + p.ph) * .25;
          const [sx, sy] = camPt(c, lerp(wx0, lx, so), lerp(wy0, ly, so)), sz = Math.min(26, c.z * 1.15);
          glyph(ctx, p.k, sx, sy, sz, lerp(p.rot + t * .2, 0, so), HAND[p.k], .9);
        }
        ctx.strokeStyle = rgba('#fff0dc', .35); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xl + 6, 0); ctx.lineTo(xl + 6, H); ctx.moveTo(xr - 6, 0); ctx.lineTo(xr - 6, H); ctx.stroke();
        ctx.restore();
        // the organ each handwriting belongs to, outside the glass
        const iu = so * inside; if (iu > 0) LANE.forEach((ly, k) => { const nm = ['heart', 'liver', 'brain'][k]; K.organIcon(ctx, nm, 170, ly - 14, 60, { col: P.cream, a: iu }); caps(ctx, K.ORGAN_LABEL[nm], 170, ly + 42, iu, { size: 20, col: HAND[k], align: 'center', spacing: .2 }); });
      }
      // the three handwritings run up the feed line into the slot (2.05 → first rows of S5)
      feedRun(ctx, t, t5 + 1.2, r('2.06') + 3, [0, 1, 2]);
      // words
      K.say(ctx, t, { a: s.a + .5, ca: tBlood, b: t2 + .1, big: 'A single tube', caps: 'OF YOUR BLOOD', y: 300 });
      K.say(ctx, t, { a: s.w('thousands', 0, t2 + 1.4) - .1, ca: s.w('messages', 0, t2 + 3.6), b: t3 - .05, big: 'Thousands of proteins', caps: 'MESSAGES FROM YOUR ORGANS', size: 76, y: 200 });
      K.say(ctx, t, { a: s.w('each organ', 0, t3 + .1) - .1, a2: tHand - .1, b: t4 + .2, big: 'Each organ', big2: [['its own ', null], ['handwriting', K.GOLDT]], size: 76, y: 170 });
      K.say(ctx, t, { a: tTrain - .2, ca: s.w('huge number', 0, t4 + 3.2), b: t5 - .1, big: 'A learning algorithm', caps: 'TRAINED ON BLOOD FROM A HUGE NUMBER OF PEOPLE', size: 72, y: 230 });
      K.say(ctx, t, { a: tOld - .1, b: r('2.06') - .2, big: 'How old', big2: 'each one looks', size: 84, y: 360 });
    } };

  // ================================================================ S5 HEART · LIVER · BRAIN → ELEVEN READINGS FROM ONE SAMPLE (2.06–2.09, reference, refined)
  const t6 = R['2.06'], t7 = R['2.07'], t8 = R['2.08'], t9 = R['2.09'];
  const S5 = { id: '2.06', pre: .15, out: { k: 'cut' },
    draw(ctx, t, s) {
      bench(ctx, t);
      K.tube(ctx, t, tx, ty, th, { fill: .62, glow: .8, label: 'YOU' });
      const tE = s.w('Eleven', 0, t9), rowT = [t6, t7, t8];
      const rowU = (i) => (i < 3 ? span(t, rowT[i] - .15, rowT[i] + .55) : span(t, tE + .1 + (i - 3) * .11, tE + .7 + (i - 3) * .11));
      const nShown = t < tE ? 1 + sineIO(span(t, t7 - .3, t7 + .2)) + sineIO(span(t, t8 - .3, t8 + .2)) : 3 + 8 * expoOut(span(t, tE, tE + 1.4));   // motion critic 24.12.: the paper fed one row in ONE frame (pop at 132.3 / 133.2); now it slides out
      const full = 74 + 11 * PRH + 30, f0 = sineIO(span(t, s.a, s.a + .55)), frac = (t < t7 ? f0 : 1) * (74 + nShown * PRH + 18) / full;   // the paper starts out of the empty slot (no pop at the seam with P1)
      const endF = 1 - span(t, s.b - .5, s.b - .05);   // the words leave before the next shot (P3 or the mid-roll)
      feed(ctx); feedRun(ctx, t, s.a - 1, tE + .8, [0, 1, 2, 3], { rate: 3 });
      slot(ctx); paper(ctx, t, READING, { frac, rowU });
      ctx.fillStyle = CY.base; ctx.fillRect(PX - 24, PY - 16, PW + 48, 2);
      // left top: the three names as they print; lower left: the count (the old empty corner)
      const nu = 1 - span(t, tE - .4, tE);
      [['Heart.', t6], ['Liver.', t7], ['Brain.', t8]].forEach(([w, a], k) => K.say(ctx, t, { a: a + .05, b: tE + .05, big: w, size: 76, y: 250 + k * 86 }));
      const cu = span(t, tE - .1, tE + .5), tOne = s.w('one sample', 0, tE + 1.4);
      big(ctx, '11', 110, 640, 190, cu * endF, { glow: false, col: K.GOLDT });
      caps(ctx, 'READINGS', 120, 708, span(t, tE + .2, tE + .7) * endF, { size: 30, col: P.cream, spacing: .24 });
      caps(ctx, '1 SAMPLE', 120, 756, span(t, tOne - .1, tOne + .4) * endF, { size: 30, col: AMBER.lit, spacing: .24 });
      if (nu < 1 && span(t, tOne - .1, tOne + .4) > 0) { const pu = span(t, tOne - .1, tOne + .6) * endF; ctx.strokeStyle = rgba(AMBER.lit, .5 * pu); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(300, 748); ctx.quadraticCurveTo(420, 760, tx - TW / 2 - 12, 760 - 40 * pu); ctx.stroke(); }
    } };

  // ================================================================ P3 not by eye · too many proteins · not why · enough bodies · unsettling (2.10–2.14)
  const PAPERC = '#f1e6cc';
  const STRIP = [800, 330, 1000, 300], ROWR = [PX, ROWY(KID) - PRH / 2, PW, PRH];
  const patt = (i) => 70 + 46 * Math.sin(i * .085 + .4) + 26 * Math.sin(i * .23 + 1.3) + 12 * Math.sin(i * .61);
  const P3 = { id: '2.10', pre: mrB ? (R2, T) => R2['2.10'] - T.MR(mrB) : .1, out: { k: 'cut' },
    draw(ctx, t, s) {
      const t10 = r('2.10'), t11 = r('2.11'), t12 = r('2.12'), t13 = r('2.13'), t14 = r('2.14');
      const tHair = s.w('hair', 0, t11 + 3.8), tWhy = s.w('why', 0, t12 + 1.8), tBod = s.w('bodies', 0, t13 + 1.6), tYoung = s.w('younger', 0, t13 + 2.8), tUns = s.w('unsettling', 0, t14 + 1.6);
      bench(ctx, t); K.tube(ctx, t, tx, ty, th, { fill: .62, glow: .8, label: 'YOU' }); feed(ctx); slot(ctx);
      const flick = span(t, tUns - .6, tUns) * (1 - span(t, r('2.15') + .2, r('2.15') + .6));
      paper(ctx, t, READING, { sel: flick > 0 ? KID : undefined });
      if (flick > 0) { const fx = VX(71), fy = ROWY(KID), f = .5 + .5 * Math.sin(t * 19) * Math.sin(t * 7.3); K.halo(ctx, fx, fy, 60, .6 * flick * f, ASH.base, '#ffffff'); ctx.fillStyle = rgba(ASH.lit, flick * f); ctx.beginPath(); ctx.arc(fx + Math.sin(t * 31) * 2 * flick, fy, 12, 0, 7); ctx.fill(); }
      // 2.10 the magnifier: under the glass the rows are all the same grey
      const mg = span(t, t10, t10 + .4) * (1 - span(t, t11 - .3, t11 + .1));
      if (mg > 0) { const u = sineIO(span(t, t10 + .1, t11 - .2)), mx = lerp(1020, 1480, u), my = lerp(330, 600, u) + Math.sin(u * Math.PI) * -30, mr = 130;
        ctx.save(); ctx.globalAlpha *= mg; ctx.beginPath(); ctx.arc(mx, my, mr, 0, 7); ctx.clip(); ctx.fillStyle = PAPERC; ctx.fillRect(mx - mr, my - mr, mr * 2, mr * 2);
        for (let i = 0; i < 11; i++) { const yy = ROWY(i); ctx.fillStyle = rgba(ASH.base, .55); ctx.fillRect(RX0 - 10, yy - 6, RW + 20, 12); ctx.fillStyle = rgba(ASH.shade, .5); ctx.fillRect(PX + 40, yy - 8, 220, 16); }
        ctx.fillStyle = rgba('#ffffff', .12); ctx.beginPath(); ctx.ellipse(mx - mr * .35, my - mr * .4, mr * .4, mr * .2, -.6, 0, 7); ctx.fill(); ctx.restore();
        ctx.save(); ctx.globalAlpha *= mg; magnifier(ctx, mx, my, mr); ctx.restore(); }
      // 2.11 the kidney row lifts off: hundreds of hair-thin bars, each trembling; a cyan line finds their pattern
      const lift = sineIO(span(t, t11 - .1, t11 + 1)) * (1 - sineIO(span(t, t12 + .1, t12 + 1)));
      const dim = Math.max(lift, span(t, t12, t12 + .6) * (1 - span(t, t14 - .3, t14 + .5)));
      if (dim > 0) { ctx.fillStyle = rgba('#060a24', .62 * dim); ctx.fillRect(PX - 30, PY - 20, PW + 60, 760); }
      if (lift > 0) {
        const [x, y, w, h] = STRIP.map((v, k) => lerp(ROWR[k], v, lift));
        ctx.fillStyle = rgba('#03061a', .5 * lift); ctx.fillRect(x + 14, y + 20, w, h);
        ctx.fillStyle = PAPERC; ctx.fillRect(x, y, w, h);
        caps(ctx, 'KIDNEYS · 1 OF 11 ROWS', x + 30, y + 40 * (h / 300), lift, { size: 18 * Math.max(.5, h / 300), col: '#5a4a35', spacing: .16 });
        const N = 150, base = y + h - 34 * (h / 300), bu = span(t, t11 + .5, t11 + 1.6);
        for (let i = 0; i < N; i++) { const bh = (patt(i) + Math.sin(t * 7 + i * 1.7) * 4 + Math.sin(t * 11.3 + i * .9) * 2) * (h / 300) * bu, bx = x + 40 * (w / 1000) + i * (w - 80 * (w / 1000)) / N;
          ctx.fillStyle = rgba('#3a3040', .75); ctx.fillRect(bx, base - bh, Math.max(1, 2 * (w / 1000)), bh); }
        const ev = span(t, tHair - .2, tHair + 1.2); if (ev > 0) { ctx.strokeStyle = CY.deep; ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i <= N * ev; i++) { const bx = x + 40 * (w / 1000) + i * (w - 80 * (w / 1000)) / N, by = base - patt(i) * (h / 300) * bu - 8; i ? ctx.lineTo(bx, by) : ctx.moveTo(bx, by); } ctx.stroke(); }
      }
      // 2.12 the disc and the closed box WHY?, pushed off the bench · 2.13 a grid of bodies flows into the disc, one young one glows gold
      const du = span(t, t12 + .3, t12 + 1) * (1 - span(t, t14 - .2, t14 + .5)), DX = 1200, DY = 470;
      if (du > 0) {
        const bx = lerp(1900, 1520, expoOut(span(t, t12 + .7, t12 + 1.5))) + 700 * K.expoIn(span(t, tWhy + .5, tWhy + 1.5)), brot = .5 * K.expoIn(span(t, tWhy + .5, tWhy + 1.5)), bya = 1 - span(t, tWhy + 1, tWhy + 1.5);
        if (bya > 0) { ctx.save(); ctx.globalAlpha *= du * bya; ctx.translate(bx, DY + 20); ctx.rotate(brot); ctx.fillStyle = '#1d2866'; ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(-90, -70, 180, 140, 10); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(-90, -40); ctx.lineTo(90, -40); ctx.stroke(); K.T(ctx, 'WHY?', 0, 22, { size: 40, weight: 700, col: P.cream, align: 'center', spacing: .1 }); ctx.restore(); }
        const g = span(t, t13 - .2, t13 + .6); let gold = null;
        if (g > 0) for (let rI = 0; rI < 7; rI++) for (let cI = 0; cI < 11; cI++) { const d = cI * .09 + rI * .03, fl = sineIO(span(t, tBod - .6 + d, tBod + .5 + d)), x0 = 1420 + cI * 42, y0 = 240 + rI * 80, isG = rI === 3 && cI === 4;
          const x = lerp(x0, DX, fl), y = lerp(y0, DY + 20, fl), sc = lerp(1, .2, fl); if (fl >= 1 && !isG) continue;
          if (isG) { const gu = span(t, tYoung - .3, tYoung + .3); gold = [lerp(x0, DX + 120, sineIO(span(t, tYoung + .6, tYoung + 1.6))), lerp(y0, DY + 60, sineIO(span(t, tYoung + .6, tYoung + 1.6))), gu]; continue; }
          ctx.save(); ctx.globalAlpha *= g * du * (1 - fl * .6); pict(ctx, x, y, 46 * sc, '#8fa3e0'); ctx.restore(); }
        K.ai(ctx, DX, DY, 86, t, { a: du, think: span(t, tBod - .5, tBod + .2) * (1 - span(t, tBod + 1.6, tBod + 2.2)) });
        if (gold && gold[2] > 0) { K.halo(ctx, gold[0], gold[1] - 20, 60, .8 * gold[2] * du, GOLD.base, GOLD.core); ctx.save(); ctx.globalAlpha *= du * clamp(g * 2); pict(ctx, gold[0], gold[1], 46, K.mixHex('#8fa3e0', GOLD.lit, gold[2])); ctx.restore(); }
      }
      K.say(ctx, t, { a: s.w('no doctor', 0, t10 + .1) - .05, a2: s.w('by eye', 0, t10 + 1.4) - .1, b: t11 - .05, big: 'No doctor', big2: 'by eye', size: 84, y: 330 });
      K.say(ctx, t, { a: s.w('too many', 0, t11 + 1.6) - .1, ca: tHair - .1, b: t12 + .1, big: 'Too many proteins', caps: 'EACH ONE SHIFTING BY A HAIR', size: 72, y: 230 });
      K.say(ctx, t, { a: s.w("doesn't need", 0, t12 + .6) - .1, a2: tWhy - .1, b: t13 - .05, big: "It doesn't need", big2: [['to know ', null], ['why', '#cfd8ff']], size: 76, y: 300 });
      K.say(ctx, t, { a: tBod - .2, ca: tYoung, b: t14 - .05, big: 'Enough bodies', caps: 'TO KNOW WHAT A YOUNGER ONE LOOKS LIKE', size: 76, y: 300 });
      K.say(ctx, t, { a: (() => { try { return Tm.G('something', 0, r('2.14') - .5); } catch { return t14 + .9; } })() - .1, a2: (() => { try { return Tm.G('unsettling', 0, r('2.14') - .5); } catch { return t14 + 1.6; } })() - .1, b: r('2.15') + .4, big: 'Something', big2: [['unsettling', ASH.lit]], size: 84, y: 380 });
    } };

  // ================================================================ P4 one in five · feel fine · nothing hurts / shows · age 45 · a target (2.15–2.20)
  const FIG = [2950, 3150, 3350, 3550, 3750], YOU = 2, FH = 280, MINI = (x) => [x - 80, BENCH - FH - 70, 160];
  const rrO = K.prng(1313), OTHERS = FIG.map(() => Array.from({ length: 11 }, () => 60 + (rrO() - .5) * 11));
  const mini = (ctx, t, x, vals, o = {}) => { const [x0, y0, w] = MINI(x), X = (v) => x0 + clamp((v - 40) / 40) * w; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
    ctx.fillStyle = rgba('#8fa3e0', .35); ctx.fillRect(x0, y0 - 1.5, w, 3); ctx.fillStyle = rgba(CY.base, .8); ctx.fillRect(X(60) - 1, y0 - 12, 2, 24);
    vals.forEach((v, i) => { const run = i === KID && o.run != null ? o.run : null, vv = run != null ? lerp(60, v, run) : v, xm = X(vv), col = run != null ? ASH.lit : '#cfd8ff';
      if (run != null && run > 0) { ctx.fillStyle = K.lin(ctx, X(60), 0, xm, 0, [[0, rgba(ASH.lit, 0)], [1, rgba(ASH.lit, .6)]]); ctx.fillRect(X(60), y0 - 2, xm - X(60), 4); K.halo(ctx, xm, y0, 26, .5 * run * (o.glow ?? 1), ASH.base, '#ffffff'); }
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(xm, y0 + (i - 5) * .6, run != null ? 6 : 3.5, 0, 7); ctx.fill(); }); ctx.restore(); };
  const cam4 = camKeys([[r('2.15') - .2, 1, 960, 540, 960, 540], [r('2.15') + 2.4, 1, 3350, 560, 1250, 560], [r('2.16') - .1, 1.02, 3350, 560, 1250, 560], [r('2.16') + 1.8, 1.85, 3350, 650, 1250, 590],
    [r('2.19') - .1, 1.9, 3350, 650, 1250, 590], [r('2.19') + 1.4, 1.2, 3350, 640, 1640, 600], [r('2.21') + 2, 1.2, 3350, 640, 1640, 600]]);
  const CARD = [800, 300, 640], CROWS = [['kidney', 58], ['heart', 45]];
  const P4 = { id: '2.15', out: { k: 'cut' },
    draw(ctx, t, s) {
      const c = cam4(t), t15 = r('2.15'), t16 = r('2.16'), t17 = r('2.17'), t18 = r('2.18'), t19 = r('2.19'), t20 = r('2.20');
      const tAhead = s.w('far ahead', 0, t15 + 3.6), tRace = s.w('racing', 0, t16 + 3), tKid = s.w('kidneys', 0, t19 + 3), tFood = s.w('food', 0, t20 + 1.6), tSleep = s.w('sleep', 0, t20 + 2), tCheck = s.w('checkups', 0, t20 + 2.5), tTarget = s.w('target', 0, t20 + 3.6);
      const run = sineIO(span(t, tAhead - .8, tAhead + .6)), glow = span(t, t16 + .8, t16 + 1.8) * (1 - sineIO(span(t, s.w('shows', 0, t18 + .3) - .2, s.w('shows', 0, t18 + .3) + 1)));
      bench(ctx, t);
      withCam(ctx, c, () => {
        const fl2 = 1 - span(t, t15 + .2, t15 + .6);   // P3's flicker on the kidney row runs on across the seam
        K.tube(ctx, t, tx, ty, th, { fill: .62, glow: .8, label: 'YOU' }); feed(ctx); slot(ctx); paper(ctx, t, READING, { sel: fl2 > 0 ? KID : undefined });
        if (fl2 > 0) { const fx = VX(71), fy = ROWY(KID), f = .5 + .5 * Math.sin(t * 19) * Math.sin(t * 7.3); K.halo(ctx, fx, fy, 60, .6 * fl2 * f, ASH.base, '#ffffff'); ctx.fillStyle = rgba(ASH.lit, fl2 * f); ctx.beginPath(); ctx.arc(fx + Math.sin(t * 31) * 2 * fl2, fy, 12, 0, 7); ctx.fill(); }
        const fu = (k) => span(t, t15 + .9 + k * .12, t15 + 1.6 + k * .12);
        FIG.forEach((x, k) => { const a = fu(k), dimK = k === YOU ? 1 : 1 - .6 * span(t, t16, t16 + 1) - .4 * span(t, t19 - .4, t19 + .6);
          ctx.save(); ctx.globalAlpha *= a * dimK; const br = 1 + .012 * Math.sin(t * 1.5 + k);
          if (k === YOU) K.du(ctx, x, BENCH, FH * br, { view: 'front', hood: false, light: -1, back: .25, rim: AMBER.lit }); else K.person(ctx, x, BENCH, FH * .97 * br, { view: 'front', light: -1, back: .3, rim: '#cfd8ff' });
          ctx.restore();
          mini(ctx, t, x, k === YOU ? READING.map((q) => q[1]) : OTHERS[k], { a: a * dimK * (1 - span(t, t19, t19 + .8)), run: k === YOU ? run : null, glow: .6 + .4 * Math.sin(t * 6) });
        });
        // the organ that races, glowing inside you (an x-ray look through the coat), dark again on "Nothing shows"
        if (glow > 0) { const gx = FIG[YOU] + .05 * FH, gy = BENCH - .56 * FH, pu = .75 + .25 * Math.sin(t * 5); K.halo(ctx, gx, gy, 46, .75 * glow * pu, ASH.base, '#ffffff'); ctx.fillStyle = rgba('#ffffff', .85 * glow); ctx.beginPath(); ctx.ellipse(gx, gy, 6, 9, .3, 0, 7); ctx.fill();
          ctx.strokeStyle = rgba(ASH.lit, .5 * glow); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(gx + 8, gy - 6); ctx.lineTo(FIG[YOU] + 40, BENCH - FH - 66); ctx.stroke(); }
      });
      // 2.19 AGE 45: two rows lift out of you into a small card · 2.20 three choices bend to the kidney row
      const cu = span(t, tKid - 1.2, tKid - .2), cardA = cu * (1 - span(t, r('2.21') - .3, r('2.21'))) ;
      if (cu > 0) { const cx = lerp(1500, CARD[0], sineIO(cu)), cy = lerp(520, CARD[1], sineIO(cu)), cw = lerp(260, CARD[2], sineIO(cu));
        const out = K.printout(ctx, t, { x: cx, y: cy, w: cw, head: 'AGE 45 · 2 OF 11 READINGS', ref: 45, rows: CROWS.map(([organ, v]) => ({ organ, v })), rowH: 62, labelW: 250, u: cu, sel: span(t, tKid - .1, tKid + .3) > 0 ? 0 : undefined });
        if (cardA > 0 && out.rows.length) { const kr = out.rows[0], tgt = [kr.X(58), kr.y + kr.h / 2];
          [[plateIcon, tFood, 900], [moonIcon, tSleep, 1070], [calIcon, tCheck, 1240]].forEach(([fn, ta, ix], k) => { const iu = span(t, ta - .2, ta + .3); if (iu <= 0) return; const iy = 720;
            ctx.save(); ctx.globalAlpha *= iu; fn(ctx, ix, iy, 70, P.cream); ctx.restore();
            const au = span(t, ta + .1, ta + .9); if (au > 0) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath(); const n = 30;
              for (let i = 0; i <= n * au; i++) { const q = i / n, x = lerp(ix, tgt[0], q) + Math.sin(q * Math.PI) * (ix < tgt[0] ? -60 : 60), y = lerp(iy - 50, tgt[1] + 18, q) - Math.sin(q * Math.PI) * 40; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); } });
          const tg = span(t, tTarget - .2, tTarget + .4); if (tg > 0) { ctx.strokeStyle = rgba(GOLD.lit, tg); ctx.lineWidth = 3; for (const rr of [26, 40]) { ctx.beginPath(); ctx.arc(tgt[0], tgt[1], rr * K.back(tg), 0, 7); ctx.stroke(); } } }
      }
      K.ageStamp(ctx, t, 112, 236, { u: span(t, s.w('forty-five', 0, t19 + 1.6) - .1, s.w('forty-five', 0, t19 + 1.6) + .4) * (1 - span(t, r('2.21') - .4, r('2.21'))), from: 1, to: 45, k: span(t, s.w('forty-five', 0, t19 + 1.6) - .1, s.w('forty-five', 0, t19 + 1.6) + 1), size: 92 });
      { const tS = (() => { try { return Tm.G('something', 0, r('2.14') - .5); } catch { return r('2.14') + .9; } })(), tU = (() => { try { return Tm.G('unsettling', 0, r('2.14') - .5); } catch { return r('2.14') + 1.6; } })();
        K.say(ctx, t, { a: tS - .1, a2: tU - .1, b: r('2.15') + .4, big: 'Something', big2: [['unsettling', ASH.lit]], size: 84, y: 380 }); }
      K.say(ctx, t, { a: Math.max(s.w('one in five', 0, t15 + .5) - .1, t15 + 2.0), ca: tAhead - .2, b: t16 - .05, big: '≈ 1 in 5', caps: 'ONE ORGAN RACING AHEAD', size: 96, y: 330 });
      K.say(ctx, t, { a: s.w('perfectly fine', 0, t16 + 1) - .1, ca: tRace - .1, b: t17 - .05, big: 'Feel perfectly fine', caps: 'AND ONE PART OF YOU RACING', size: 72, y: 330 });
      K.say(ctx, t, { a: t17 + .05, b: t19 - .1, big: 'Nothing hurts.', size: 76, y: 330 });
      K.say(ctx, t, { a: s.w('shows', 0, t18 + .3) - .2, b: t19 - .1, big: 'Nothing shows.', size: 76, y: 418 });
      K.say(ctx, t, { a: tKid - .1, a2: s.w('not your heart', 0, t19 + 3.8) - .1, b: t20 - .05, big: [['Your ', null], ['kidneys,', ASH.lit]], big2: 'not your heart', size: 76, y: 470 });
      K.say(ctx, t, { a: tFood - .2, ca: tCheck, b: r('2.21') - .1, big: [['A ', null], ['target', K.GOLDT]], caps: 'FOOD · SLEEP · CHECKUPS', size: 84, y: 470 });
    } };

  // ================================================================ P5 flip it · read young · less than half · not a sentence · an address · where to look (2.21–2.27)
  // P5's camera: from where P4 left it (you at the right) back home to the tube while the card grows into the paper (same world)
  const tFlip0 = Tm.G ? (() => { try { return Tm.G('flip', 0, R['2.21'] - 1.5); } catch { return R['2.21'] + .5; } })() : R['2.21'] + .5;
  const youC = camKeys([[R['2.21'] - .2, 1.2, 3350, 640, 1640, 600], [tFlip0 + .4, 1.2, 3350, 640, 1640, 600], [tFlip0 + 1.7, 1, 960, 540, 960, 540], [R['2.27'] + 9, 1, 960, 540, 960, 540]]);
  const flipDraw = (ctx, cx, f, front, back) => { const k = Math.cos(Math.PI * clamp(f)); ctx.save(); ctx.translate(cx, 0); ctx.scale(Math.max(.002, Math.abs(k)), 1); ctx.translate(-cx, 0); (k >= 0 ? front : back)(); ctx.restore(); };
  const P5 = { id: '2.21', out: { k: 'iris', lead: .2, dur: 1.1, c: [722, 450, 50], pushA: .4, flare: [AMBER.core, CY.base] },
    draw(ctx, t, s) {
      const t21 = r('2.21'), t22 = r('2.22'), t23 = r('2.23'), t24 = r('2.24'), t25 = r('2.25'), t26 = r('2.26'), t27 = r('2.27');
      const tFlip = s.w('flip', 0, t21 + .5), tYoung = s.w('read young', 0, t22 + 1.6), tHalf = s.w('less than half', 0, t23 + 5), tSent = s.w('sentence', 0, t24 + 2), tAddr = s.w('address', 0, t25 + .6), tLook = s.w('where to look', 0, t26 + .8), tLabs = s.w('research labs', 0, t27 + 2.6), tDoc = s.w("doctor's office", 0, t27 + 4.4);
      const f1 = sineIO(span(t, tFlip - .25, tFlip + .65)), grow = sineIO(span(t, tFlip + .5, tFlip + 1.6)), f2 = sineIO(span(t, t24 - .1, t24 + .8));
      const zo = sineIO(span(t, tLabs - .8, tLabs + 1.4)), WIN = [830, 248, 740, 416], zs = lerp(1, WIN[2] / W, zo), zx = lerp(0, WIN[0], zo), zy = lerp(0, WIN[1], zo);
      // the facade of 2.27 (drawn under the shrinking bench)
      if (zo > 0) { K.night(ctx, t, { glow: [960, 380, 1100, .3], stars: 70, seed: 41 }); ctx.save(); ctx.globalAlpha *= clamp(zo * 1.5);
        ctx.fillStyle = K.lin(ctx, 0, 200, 0, 900, [[0, '#1a2566'], [1, '#111a4e']]); ctx.fillRect(650, 210, 940, 640); ctx.fillStyle = '#0e1544'; ctx.fillRect(640, 196, 960, 18);
        ctx.fillStyle = K.lin(ctx, 0, 300, 0, 900, [[0, '#18225e'], [1, '#101848']]); ctx.fillRect(1630, 330, 240, 520); ctx.fillStyle = '#0e1544'; ctx.fillRect(1620, 316, 260, 16);
        ctx.fillStyle = '#0a1035'; ctx.fillRect(1680, 430, 140, 130); ctx.strokeStyle = '#1e2a70'; ctx.lineWidth = 6; ctx.strokeRect(1680, 430, 140, 130);
        caps(ctx, 'RESEARCH LAB', 1200, 712, span(t, tLabs, tLabs + .5), { size: 26, col: CY.lit, align: 'center', spacing: .24 });
        caps(ctx, "YOUR DOCTOR", 1750, 600, span(t, tDoc - .2, tDoc + .4), { size: 22, col: ASH.lit, align: 'center', spacing: .2 });
        ctx.fillStyle = '#0a1035'; ctx.beginPath(); ctx.arc(722, 450, 50, 0, 7); ctx.fill(); ctx.strokeStyle = '#1e2a70'; ctx.stroke();
        const pl = span(t, s.b - 1.4, s.b - .3); if (pl > 0) { K.halo(ctx, 722, 450, 96, .7 * pl, AMBER.base, AMBER.core); ctx.fillStyle = rgba(AMBER.lit, .8 * pl); ctx.beginPath(); ctx.arc(722, 450, 48, 0, 7); ctx.fill(); }
        ctx.restore(); }
      ctx.save(); if (zo > 0) { ctx.beginPath(); ctx.rect(zx, zy, W * zs, H * zs); ctx.clip(); ctx.translate(zx, zy); ctx.scale(zs, zs); }
      bench(ctx, t);
      // you, where P4 left you, until the paper grows over that place
      const ya = 1 - span(t, tFlip + .2, tFlip + 1); if (ya > 0) withCam(ctx, youC(t), () => { ctx.save(); ctx.globalAlpha *= ya; K.du(ctx, FIG[YOU], BENCH, FH * (1 + .012 * Math.sin(t * 1.5 + 2)), { view: 'front', hood: false, light: -1, back: .25, rim: AMBER.lit }); ctx.restore(); });
      withCam(ctx, youC(t), () => K.tube(ctx, t, tx, ty, th, { fill: .62, glow: .8 * (1 - span(t, s.b - 1.6, s.b - .4)), label: 'YOU' }));
      // the card: front = your two rows, back = someone else's whole paper (young brain + immune); grows to the paper's home; flips back on 2.24
      const x = lerp(CARD[0], PX, grow), y = lerp(CARD[1], PY, grow), w = lerp(CARD[2], PW, grow), rh = lerp(36, PRH, grow), cxF = x + w / 2;
      const youngBand = span(t, tYoung - .4, tYoung + .6) * (1 - span(t, t23 + .2, t23 + 1)), pair = span(t, t23 + .2, t23 + 1) * (1 - span(t, t24 - .2, t24 + .2));
      const drawBack = () => { const o = K.printout(ctx, t, { x, y, w, head: 'ANOTHER PERSON · 60 · ORGAN AGES', ref: 60, rows: YOUNG.map(([organ, v]) => ({ organ, v })), rowH: rh, labelW: lerp(250, 320, grow) });
        o.rows.forEach((rw, i) => { const yv = YOUNG[i][1] < 58, two = i === 2 || i === 8, a = Math.max(yv ? youngBand : 0, two ? pair : 0); if (a <= 0) return; ctx.fillStyle = rgba(GOLD.base, .28 * a); ctx.fillRect(rw.x + 20, rw.y + 4, rw.w - 40, rw.h - 8);
          const xm = rw.X(YOUNG[i][1]); K.halo(ctx, xm, rw.y + rw.h / 2, 36, .6 * a, GOLD.base, GOLD.core); if (two && pair > 0) { ctx.strokeStyle = rgba(GOLD.shade, pair); ctx.lineWidth = 3; ctx.strokeRect(rw.x + 18, rw.y + 2, rw.w - 36, rw.h - 4); } }); };
      const drawCard = () => K.printout(ctx, t, { x, y, w, head: 'AGE 45 · 2 OF 11 READINGS', ref: 45, rows: CROWS.map(([organ, v]) => ({ organ, v })), rowH: 62, labelW: 250 });
      let mine = null;
      const drawMine = () => { mine = paper(ctx, t, READING, { sel: span(t, tSent - .4, tAddr + 1.5) > 0 && span(t, tAddr - .3, tAddr + .4) < 1 ? KID : undefined }); };
      const pa = 1 - span(t, tLook - .6, tLook + .2) + span(t, tLabs - 1.6, tLabs - .8);
      ctx.save(); ctx.globalAlpha *= clamp(pa);
      if (f2 <= 0) flipDraw(ctx, cxF, f1, drawCard, drawBack); else flipDraw(ctx, PX + PW / 2, f2, drawBack, drawMine);
      ctx.restore();
      // 2.24 SENTENCE over the racing marker, struck out
      const sx = VX(71), sy = ROWY(KID), st = span(t, tSent - .25, tSent + .2), strike = span(t, tSent + .7, tSent + 1.2), sOff = span(t, tAddr - .6, tAddr - .1);
      if (f2 >= 1 && st > 0 && sOff < 1) { K.stamp(ctx, 'SENTENCE', sx - 40, sy - 6, st * (1 - sOff), { size: 40, col: '#565466', rot: -.08 }); if (strike > 0) { ctx.save(); ctx.globalAlpha *= 1 - sOff; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sx - 190, sy + 6); ctx.lineTo(sx - 190 + 300 * expoOut(strike), sy - 18); ctx.stroke(); ctx.restore(); } }
      // 2.25 the kidney row becomes an address tag with a pin · 2.26 the pin goes into the body outline at the kidneys
      const tagU = sineIO(span(t, tAddr - .4, tAddr + .6)), tagA = span(t, tAddr - .4, tAddr - .2) * (1 - span(t, tLabs - 1.4, tLabs - .8));
      const bodyU = span(t, tLook - .7, tLook + .2) * (1 - span(t, tLabs - 1.4, tLabs - .8)), BX = 1260, BY = 830, BHh = 620;
      if (bodyU > 0) K.bodyMap(ctx, t, BX, BY, BHh, { u: bodyU, old: { kidney: span(t, tLook + .5, tLook + .8) } });
      if (tagA > 0) { const tgx = lerp(PX, 150, tagU), tgy = lerp(ROWY(KID) - 28, 470, tagU), tw = lerp(PW, 360, tagU), thh = lerp(PRH, 120, tagU);
        ctx.save(); ctx.globalAlpha *= tagA; ctx.fillStyle = rgba('#03061a', .5); ctx.fillRect(tgx + 10, tgy + 14, tw, thh);
        ctx.fillStyle = '#f1e6cc'; ctx.beginPath(); ctx.moveTo(tgx + 50 * tagU, tgy); ctx.lineTo(tgx + tw, tgy); ctx.lineTo(tgx + tw, tgy + thh); ctx.lineTo(tgx + 50 * tagU, tgy + thh); ctx.lineTo(tgx, tgy + thh / 2); ctx.closePath(); ctx.fill();
        if (tagU > .3) { ctx.fillStyle = '#0b1446'; ctx.beginPath(); ctx.arc(tgx + 40, tgy + thh / 2, 10, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .8 * tagU); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(tgx + 40, tgy + thh / 2); ctx.bezierCurveTo(tgx - 20, tgy + thh / 2 - 40, tgx - 40, tgy - 30, tgx - 10, tgy - 70); ctx.stroke(); }
        K.organIcon(ctx, 'kidney', tgx + 100, tgy + thh / 2, lerp(36, 56, tagU), { col: '#2a2236', lw: 3 }); K.T(ctx, 'KIDNEYS', tgx + 150, tgy + thh / 2 - 6, { size: lerp(19, 30, tagU), weight: 700, col: '#2a2236', spacing: .12 });
        caps(ctx, 'READS 71 · CALENDAR 60', tgx + 152, tgy + thh / 2 + 30, tagU, { size: 14, col: '#6a5a45', spacing: .14 }); ctx.restore();
        // the pin: from the tag's tip to the body's kidney point
        const [kx, ky] = [BX + .06 * BHh, BY - .56 * BHh], pf = K.back(span(t, tLook + .1, tLook + .8)), pinX = lerp(tgx + tw - 30, kx, sineIO(clamp(pf))), pinY = lerp(tgy + thh / 2, ky, sineIO(clamp(pf))) - 50 * Math.sin(Math.PI * clamp(pf));
        if (tagU > .5) { ctx.save(); ctx.globalAlpha *= tagA; ctx.strokeStyle = '#dfe6ff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(pinX, pinY); ctx.lineTo(pinX + 22, pinY - 34); ctx.stroke(); K.halo(ctx, pinX + 24, pinY - 38, 30, .5, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(pinX + 24, pinY - 38, 13, 0, 7); ctx.fill(); ctx.restore(); }
      }
      // 2.23 the risk bars, left column
      const bu = span(t, t23 + .6, t23 + 1.4) * (1 - span(t, t24 - .3, t24 + .1));
      if (bu > 0) { const b2 = span(t, tHalf - .4, tHalf + .5); ctx.save(); ctx.globalAlpha *= bu;
        ctx.fillStyle = rgba(ASH.base, .85); ctx.fillRect(120, 800 - 300 * expoOut(bu), 120, 300 * expoOut(bu)); ctx.fillStyle = K.GOLDT; ctx.fillRect(300, 800 - 130 * expoOut(b2), 120, 130 * expoOut(b2));
        ctx.setLineDash([10, 8]); ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(110, 650); ctx.lineTo(440, 650); ctx.stroke(); ctx.setLineDash([]); caps(ctx, 'HALF', 450, 657, b2, { size: 16, col: P.cream, spacing: .2 });
        caps(ctx, 'OTHERS', 180, 832, 1, { size: 16, col: ASH.lit, align: 'center', spacing: .16 }); caps(ctx, 'YOUNG BRAIN + IMMUNE', 360, 832, b2, { size: 16, col: GOLD.lit, align: 'center', spacing: .12 }); ctx.restore(); }
      ctx.restore();
      // words (screen space, after the zoom-out they stay left over the night)
      K.say(ctx, t, { a: tFlip - .3, b: Math.min(t22 + .1, s.w('some people', 0, t22 + .1) - .25), big: 'Now flip it.', size: 84, y: 400 });
      K.say(ctx, t, { a: s.w('some people', 0, t22 + .1) - .1, a2: tYoung - .1, b: Math.min(t23 + .3, s.w('brain', 0, t23 + 1) - .25), big: 'Organs', big2: [['that read ', null], ['young', K.GOLDT]], size: 84, y: 360 });
      K.say(ctx, t, { a: s.w('brain', 0, t23 + 1) - .1, ca: tHalf - .2, b: t24 - .1, big: [['Less than ', null], ['half', K.GOLDT]], caps: 'RISK OF DYING DURING THE STUDY', size: 80, y: 300 });
      K.say(ctx, t, { a: s.w('racing organ', 0, t24 + .4) - .1, a2: tSent - .2, b: tAddr - .2, big: 'A racing organ', big2: [["isn't a ", null], ['sentence', ASH.lit]], size: 76, y: 300 });
      K.say(ctx, t, { a: tAddr - .1, b: t26 + .1, big: [["It's an ", null], ['address', K.GOLDT]], size: 84, y: 330 });
      K.say(ctx, t, { a: tLook - .1, b: t27 - .05, big: 'Where to look', big2: [['first', K.GOLDT]], size: 84, y: 300 });
      K.say(ctx, t, { a: tLabs - .2, ca: tDoc - .1, b: s.b + .5, big: 'Research labs', caps: "NOT YET AT YOUR DOCTOR'S", size: 80, y: 330, out: false });
    } };
  return [P1, S5, P3, P4, P5];
}
