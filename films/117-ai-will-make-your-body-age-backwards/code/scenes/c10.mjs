// Film 117 · c10 · Builder B2 · CH 4 · the hall of machines: Insilico, it invents, 18 months, rentosertib, four clocks ≈ 3 years younger (wow 1),
// a pill carried to everything, the loop READS → DESIGNS → READS AGAIN (wow 2, 4.21), thousands before lunch
// rows 4.01–4.23 · ~8:00–9:28 (anchors are row ids / s.w(phrase) only; 4.01 starts on the mid-roll studio time T.MR(3))
// STATUS: built by B2 (23.12.). Critique log in docs/motion-kritik.md.
//   S01 4.01       HARD CUT (MR3) onto a building at night: one horizontal window band glows exactly where the tablet's side profile stood
//                  (centre 960/540, 420 × 66): INSILICO MEDICINE · ZHAVORONKOV'S COMPANY
//        carrier: PORTAL into the window band
//   S02 4.02–4.05  the hall (chapter world 4): two calm cyan discs A and B. 4.03 B draws a new shape into the empty air: IT INVENTS ·
//                  4.04 the camera drifts to A: mountains of data sheets, A's reading line combs them, ONE protein lights up (TNIK) ·
//                  4.05 to B: molecule after molecule is drawn, most go grey, the best are kept; the last one lands in a card
//        carrier: PORTAL into the kept card
//   S06 4.06–4.10  the card is a page: blank → the finished molecule; bars ≈ 18 MONTHS vs USUALLY 2.5–4 YEARS (to scale); 4.08 the page
//                  goes, the molecule presses into a flat round tablet: RENTOSERTIB; 4.09 lungs, the lower lobes stiffen like a scar;
//                  4.10 a tag REVERSE-AGING DRUG is struck through
//        carrier: PAN right along the same table to the patients' results
//   S11 4.11–4.12  WOW 1: a blood tube feeds four age rulers; all four gold markers glide left together into the band −2.7 … −3.5 years
//                  against the dummy pill (grey marker at 0): ≈ 3 YEARS YOUNGER · HIGHEST DOSE · AFTER 4 WEEKS
//        carrier: IRIS out of the little gold tablet of the HIGHEST DOSE legend
//   S13 4.13–4.17  the tablet turns slowly in the light: A PILL · it tips: SWALLOWED · gold circuit lines draw into it: SHAPED BY SOFTWARE ·
//                  it sinks into a body outline and runs as light through the blood to all eleven organ points: CARRIED TO EVERYTHING
//        carrier: PULL ROUND – the body shrinks into disc A in the hall
//   S18 4.18–4.23  the hall again: A reads a printout with eleven lines: READS · B draws a molecule: DESIGNS · a rectangular circuit trace
//                  runs from B back to A, A reads again, one marker slides left: READS AGAIN (WOW 2, the loop closes) · 4.22 a year bar with
//                  three dots: A HUMAN TEAM · 4.23 a tall column of thousands sorts itself, the first guess slides to the bottom
//        carrier: TILT DOWN (the trace runs on into c11 4.24)
import * as K from '../lib/f117_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, smooth, big, caps, GOLD, AMBER, ASH, CY, prng, halo, back, bump, Path2D } = K;

// ---------------------------------------------------------------- shared pieces
const BAND = [750, 507, 420, 66];                      // = the tablet's side profile at the end of 3.53 (r 210, side 1)
const DA = [1000, 400, 74], DB = [1580, 400, 74];      // the two discs of the hall (S02 and S18), world = screen at z 1
const FLOOR = 720;
// molecule(ctx, x, y, s, seed, u, o): a skeletal formula (hexagon rings, bonds, short side groups) drawn on bond by bond with u.
//   o.col · o.lw · o.a · o.glow. The same seed is always the same molecule.
const molCache = new Map();
function molSegs(seed) {
  if (molCache.has(seed)) return molCache.get(seed); const r = prng(seed), segs = [], hex = (cx, cy, rot) => { const p = []; for (let i = 0; i < 6; i++) { const a = rot + i * Math.PI / 3; p.push([cx + Math.cos(a), cy + Math.sin(a)]); } for (let i = 0; i < 6; i++) segs.push([p[i], p[(i + 1) % 6], i % 2 === 0 && r() < .5]); return p; };
  let p = hex(0, 0, Math.PI / 6), n = 2 + Math.floor(r() * 2);
  for (let k = 0; k < n; k++) { const v = p[Math.floor(r() * 6)], dx = v[0], dy = v[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    if (r() < .5) { const c = [v[0] + ux * 1.73, v[1] + uy * 1.73]; p = hex(c[0], c[1], Math.atan2(uy, ux) + Math.PI / 6 * (r() < .5 ? 1 : 0)); }   // a ring attached by a bond
    else { const e = [v[0] + ux * 1.2, v[1] + uy * 1.2]; segs.push([v, e, false]); const f = [e[0] + uy * .9, e[1] - ux * .9]; segs.push([e, f, r() < .5]); } }
  let mx = 0, my = 0, c = 0; for (const [a, b] of segs) { mx += a[0] + b[0]; my += a[1] + b[1]; c += 2; } mx /= c; my /= c;
  const out = segs.map(([a, b, d]) => [[a[0] - mx, a[1] - my], [b[0] - mx, b[1] - my], d]); molCache.set(seed, out); return out;
}
function molecule(ctx, x, y, s, seed, u, o = {}) {
  if (u <= 0) return; const segs = molSegs(seed), n = segs.length, k = u * n, col = o.col || GOLD.lit;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x, y); ctx.strokeStyle = col; ctx.lineWidth = o.lw ?? Math.max(2, s * .09); ctx.lineCap = 'round';
  if (o.glow) halo(ctx, 0, 0, s * 4, .4 * o.glow, GOLD.base, GOLD.core);
  for (let i = 0; i < n; i++) { const q = clamp(k - i); if (q <= 0) break; const [a, b, d] = segs[i], ex = lerp(a[0], b[0], q), ey = lerp(a[1], b[1], q);
    ctx.beginPath(); ctx.moveTo(a[0] * s, a[1] * s); ctx.lineTo(ex * s, ey * s); ctx.stroke();
    if (d && q >= 1) { const cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2, ix = -cx * .16, iy = -cy * .16; ctx.beginPath(); ctx.moveTo((a[0] * .8 + cx * .2 + ix) * s, (a[1] * .8 + cy * .2 + iy) * s); ctx.lineTo((b[0] * .8 + cx * .2 + ix) * s, (b[1] * .8 + cy * .2 + iy) * s); ctx.stroke(); } }
  ctx.restore();
}
// the hall of machines: deep back wall with tall light slots, a floor with a soft reflection line. o.dim 0..1
function hall(ctx, t, o = {}) {
  K.night(ctx, t, { glow: [1290, 380, 1100, .32], col: '#24357e', stars: 0, seed: 402 });
  ctx.fillStyle = K.lin(ctx, 0, -H, 0, FLOOR, [[0, '#070b2a'], [1, '#131c5a']]); ctx.fillRect(-W, -H, W * 3, FLOOR + H);
  for (let i = -6; i < 16; i++) { const x = 140 + i * 150; ctx.fillStyle = K.lin(ctx, 0, 40, 0, FLOOR, [[0, rgba(CY.base, 0)], [.6, rgba(CY.base, .07)], [1, rgba(CY.base, .02)]]); ctx.fillRect(x, 40, 22, FLOOR - 40); }
  ctx.fillStyle = K.lin(ctx, 0, FLOOR, 0, H + 300, [[0, '#0f1748'], [1, '#04071c']]); ctx.fillRect(-W, FLOOR, W * 3, H + 300);
  ctx.fillStyle = rgba(CY.lit, .22); ctx.fillRect(-W, FLOOR - 1, W * 3, 2);
  if (o.dim) { ctx.fillStyle = rgba('#03061a', .5 * o.dim); ctx.fillRect(-W, -H, W * 3, H * 3); }
}
function pedestal(ctx, x, r) { ctx.fillStyle = K.lin(ctx, 0, FLOOR - 150, 0, FLOOR, [[0, '#1a2466'], [1, '#0c1240']]); ctx.beginPath(); ctx.moveTo(x - r * .5, FLOOR); ctx.lineTo(x - r * .25, FLOOR - 230); ctx.lineTo(x + r * .25, FLOOR - 230); ctx.lineTo(x + r * .5, FLOOR); ctx.closePath(); ctx.fill(); ctx.fillStyle = rgba(CY.base, .25); ctx.beginPath(); ctx.ellipse(x, FLOOR, r * .9, 10, 0, 0, 7); ctx.fill(); }
function discs(ctx, t, o = {}) {
  for (const [D, k] of [[DA, 'a'], [DB, 'b']]) { pedestal(ctx, D[0], D[2]); K.ai(ctx, D[0], D[1], D[2], t, { a: o[k] ?? 1, think: o[k + 'Think'] ?? 0, label: o[k + 'Label'] }); }
}
// lungs: two flat lobes (front view), o.scar 0..1 the lower lobes stiffen (grey hatching creeps up, the outline goes rigid)
function lungs(ctx, t, x, y, s, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const sc = clamp(o.scar ?? 0);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y); ctx.scale(s * lerp(.9, 1, expoOut(u)), s * lerp(.9, 1, expoOut(u)));
  ctx.strokeStyle = rgba('#c3cdff', .8); ctx.lineWidth = .012; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -.62); ctx.lineTo(0, -.22); ctx.moveTo(0, -.22); ctx.quadraticCurveTo(-.08, -.16, -.16, -.12); ctx.moveTo(0, -.22); ctx.quadraticCurveTo(.08, -.16, .16, -.12); ctx.stroke();
  for (const sd of [-1, 1]) {
    const p = new Path2D(); p.moveTo(sd * .08, -.4); p.bezierCurveTo(sd * .4, -.52, sd * .52, -.05, sd * .48, .32); p.bezierCurveTo(sd * .46, .44, sd * .2, .42, sd * .1, .3); p.bezierCurveTo(sd * .06, .1, sd * .08, -.15, sd * .08, -.4); p.closePath();
    ctx.fillStyle = K.rad(ctx, sd * .25, -.05, .55, [[0, rgba(AMBER.lit, .35)], [1, rgba(AMBER.base, .12)]]); ctx.fill(p); ctx.stroke(p);
    if (sc > 0) { ctx.save(); ctx.clip(p); const top = lerp(.45, -.02, sc); ctx.fillStyle = rgba(ASH.base, .55 * sc); ctx.fillRect(-1, top, 2, 1); ctx.strokeStyle = rgba(ASH.lit, .75 * sc); ctx.lineWidth = .008;
      for (let k = -20; k < 20; k++) { ctx.beginPath(); ctx.moveTo(k * .05, top); ctx.lineTo(k * .05 + .3, top + .3); ctx.stroke(); } ctx.restore(); }
  }
  ctx.restore();
}
// a lit horizontal strip of windows: the band (S01)
function building(ctx, t, glow) {
  K.night(ctx, t, { glow: [960, 540, 1000, .3], col: '#2a3990', stars: 70, seed: 401 });
  ctx.fillStyle = K.lin(ctx, 0, 230, 0, 860, [[0, '#121a54'], [1, '#0c1242']]); ctx.fillRect(420, 230, 1080, 640);
  ctx.fillStyle = '#0a1038'; ctx.fillRect(400, 218, 1120, 18);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const y = 280 + r * 116, x = 470 + c * 140; if (y > BAND[1] - 50 && y < BAND[1] + BAND[3] + 10) continue; ctx.fillStyle = (r * 7 + c) % 5 === 2 ? rgba(AMBER.lit, .25) : '#0a1040'; ctx.fillRect(x, y, 84, 52); }
  ctx.fillStyle = K.lin(ctx, 0, 860, 0, H, [[0, '#0e1548'], [1, '#05081e']]); ctx.fillRect(-W, 860, W * 3, H); ctx.fillStyle = rgba('#8fa3e0', .18); ctx.fillRect(-W, 859, W * 3, 2);
  // the band: cream/gold like the tablet's profile, mullions every 70 px
  halo(ctx, 960, 540, 420, .45 * glow, GOLD.base, GOLD.core);
  ctx.fillStyle = K.lin(ctx, 0, BAND[1], 0, BAND[1] + BAND[3], [[0, '#fffaf0'], [.6, K.PAPER.body], [1, K.PAPER.edge]]); ctx.fillRect(...BAND);
  ctx.fillStyle = rgba('#0a1040', .55); for (let i = 1; i < 6; i++) ctx.fillRect(BAND[0] + i * 70 - 2, BAND[1], 4, BAND[3]);
}

export default async function c10(Tm, R) {
  const G = (ph, after, fb) => { try { return Tm.G(ph, 0, after); } catch { return fb; } };
  const r = (id) => R[id];
  // ================================================================ S01 INSILICO MEDICINE (hard cut from the tablet profile)
  const S01 = { id: '4.01', pre: (R2, T) => R2['4.01'] - T.MR(3), out: { k: 'portal', lead: .8, dur: 1.3, ease: sineIO, fadeFrom: .1, fadeTo: .5, win: BAND },
    draw(ctx, t, s) {
      building(ctx, t, .7 + .3 * span(t, s.a, s.a + 1));
      const nu = span(t, s.w('insilico', 0, r('4.01') + 3.5) - .3, s.w('insilico', 0, r('4.01') + 3.5) + .4);
      K.echo(ctx, t, r('4.01') + .2, s.b + .4, 'Already tried', '', { y: 330 });
      K.nameCard(ctx, 'Insilico Medicine', 'ZHAVORONKOV’S COMPANY', 140, 760, nu, { size: 64 });
    } };

  // ================================================================ S02 THE HALL: IT INVENTS · ONE PROTEIN · CANDIDATE AFTER CANDIDATE
  const r02 = r('4.02'), r03 = r('4.03'), r04 = r('4.04'), r05 = r('4.05'), r06 = r('4.06');
  const tInv = G('invents', r03 - .2, r03 + .3), tComb = G('combed', r04, r04 + 1.6), tProt = G('single protein', r04 + 2, r04 + 4.6), tDrew = G('drew', r05, r05 + 1.3), tKept = G('kept', r05 + 5, r05 + 7.4);
  const cam02 = K.camKeys([[r02 - 1, 1, 1290, 470, 1290, 470], [tComb - .3, 1, 1290, 470, 1290, 470], [tComb + 1.5, 1.25, DA[0], 430, 1250, 470], [tDrew - .6, 1.25, DA[0], 430, 1250, 470], [tDrew + 1, 1.1, DB[0], 430, 1520, 470], [r06 + 5, 1.1, DB[0], 430, 1520, 470]]);
  const CARD = [1190, 560, 200, 112.5];   // the kept molecule's card (screen); the portal goes in here
  const CANDS = [11, 12, 13, 19, 15, 8, 17, 21];   // index 5 (seed 8, three rings) is the one that is kept and becomes rentosertib's sketch
  const S02 = { id: '4.02', pre: 0, out: { k: 'portal', lead: .6, dur: 1.25, ease: sineIO, fadeFrom: .1, fadeTo: .55, win: CARD },
    draw(ctx, t, s) {
      const c = cam02(t);
      K.withCam(ctx, c, (ctx) => {
        hall(ctx, t);
        // mountains of data sheets behind A (4.04): stacked cream sheets, the reading line combs them, one protein lights up
        const mu = span(t, tComb - .6, tComb + .6); if (mu > 0) { const rr = prng(404); ctx.save(); ctx.globalAlpha *= mu;
          for (let i = 0; i < 90; i++) { const hx = DA[0] - 360 + rr() * 720, hill = 1 - Math.abs(hx - DA[0] + 40) / 380, hy = FLOOR - 20 - rr() * 260 * Math.max(.1, hill), w = 46 + rr() * 30;
            const v = rr(); ctx.fillStyle = mixHex('#2a3580', K.PAPER.body, .25 + .3 * v); ctx.fillRect(hx - w / 2, hy - w * .35, w, w * .7); ctx.strokeStyle = rgba(K.PAPER.lit, .35); ctx.lineWidth = 1; ctx.strokeRect(hx - w / 2, hy - w * .35, w, w * .7);
            ctx.fillStyle = rgba(K.PAPER.ink, .5); for (let q = 0; q < 3; q++) ctx.fillRect(hx - w * .38, hy - w * .2 + q * w * .14, w * (.5 + .26 * ((q + i) % 2)), 2); }   // data sheets: paper with lines, stacked into hills
          ctx.restore();
          const sw = span(t, tComb, tProt + .3); if (sw > 0 && sw < 1) K.scanLine(ctx, DA[0] - 360, lerp(FLOOR - 280, FLOOR - 20, (sw * 2) % 1), 720, { a: .8 });
          const pu = span(t, tProt - .2, tProt + .6); if (pu > 0) { const px = DA[0] + 150, py = FLOOR - 120; halo(ctx, px, py, 110, .7 * pu, GOLD.base, GOLD.core);
            ctx.save(); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.globalAlpha *= pu; ctx.beginPath(); for (let q = 0; q <= 40; q++) { const v = q / 40, x = px - 60 + v * 120, y = py + Math.sin(v * 9) * 18 * (v < .7 ? 1 : .3) - Math.cos(v * 3) * 10; q ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
            caps(ctx, 'TNIK', px, py + 62, pu, { size: 20, col: GOLD.lit, align: 'center', spacing: .3 }); } }
        discs(ctx, t, { aThink: bump(t, tComb, 4.5), bThink: bump(t, tInv - .3, 1.6) + bump(t, tDrew, 6) });
        // 4.03: B draws one new shape into the empty air above it
        const iu = span(t, tInv - .15, tInv + 1.1), ia = 1 - span(t, tComb - .4, tComb + .2); if (iu > 0 && ia > 0) molecule(ctx, DB[0], DB[1] - 200, 34, 7, iu, { a: ia, glow: .6 });
        // 4.05: candidate after candidate above B; most go grey and sink, the best turn gold and stay
        const KEEP = new Set([2, 5, 7]);
        CANDS.forEach((sd, i) => { const t0 = lerp(tDrew, tKept - .4, i / CANDS.length), u = span(t, t0, t0 + .7); if (u <= 0) return;
          const keep = KEEP.has(i), judge = span(t, t0 + .9, t0 + 1.4), x = DB[0] - 180 + (i % 4) * 120, y = DB[1] - 290 + Math.floor(i / 4) * 120, sink = keep ? 0 : 60 * judge;
          molecule(ctx, x, y + sink, 20, sd, u, { lw: 3, col: mixHex(CY.lit, keep ? GOLD.lit : ASH.base, judge), a: keep ? 1 : 1 - .75 * judge, glow: keep ? .5 * judge : 0 }); });
        caps(ctx, 'NO CHEMIST HAD SKETCHED THESE', DB[0], DB[1] - 390, span(t, G('no chemist', r05 + 2, r05 + 4.5) - .2, G('no chemist', r05 + 2, r05 + 4.5) + .4) * (1 - span(t, tKept, tKept + .4)), { size: 18, col: CY.lit, align: 'center', spacing: .24 });
      });
      // the kept molecule settles into its card (screen space; the portal goes into this card)
      const ku = sineIO(span(t, tKept - .1, tKept + 1)); if (ku > 0) { const [cx, cy] = K.camPt(c, DB[0] - 180 + 120, DB[1] - 290 + 120), x = lerp(cx, CARD[0] + CARD[2] / 2, ku), y = lerp(cy, CARD[1] + CARD[3] / 2, ku);
        ctx.save(); ctx.globalAlpha *= ku; ctx.fillStyle = K.lin(ctx, 0, CARD[1], 0, CARD[1] + CARD[3], [[0, K.PAPER.lit], [1, K.PAPER.body]]); ctx.fillRect(...CARD); ctx.restore();
        molecule(ctx, x, y, lerp(16 * c.z, 14, ku), CANDS[5], 1, { col: mixHex(GOLD.lit, '#8a6a1c', ku) }); }
      K.echo(ctx, t, r02 + .2, tInv - .1, ['Stranger', 'than reading'], '', { y: 330, size: 84 });
      K.echo(ctx, t, tInv + .05, tComb - .2, 'It invents', '', { y: 330, warm: .7 });
      K.echo(ctx, t, tComb - .05, r05, 'Mountains of data', 'ONE PROTEIN · DRIVES SCARRING · LINKED TO AGING', { y: 330 });
      K.echo(ctx, t, Math.max(tDrew - .1, r05 + .15), s.b + .4, ['Candidate after', 'candidate'], 'KEEP THE MOST PROMISING', { y: 330, size: 84 });
    } };

  // ================================================================ S06 18 MONTHS · RENTOSERTIB · LUNG SCAR · NOT DESIGNED FOR THAT
  const r07 = r('4.07'), r08 = r('4.08'), r09 = r('4.09'), r10 = r('4.10'), r11 = r('4.11');
  const PG = [880, 150, 800, 450], MC = [PG[0] + PG[2] / 2, PG[1] + PG[3] / 2], MONTH = 18, BX = 880, TAB = [1040, 330];
  const tFin = G('finished molecule', r06 + .5, r06 + 2), tUsu = G('two and a half', r07 + .5, r07 + 1.2), tRen = G('rentosertib', r08 + .3, r08 + 1.3), tLung = G('lung disease', r09 + .5, r09 + 1.6), tStiff = G('stiffens', r09 + 2, r09 + 3.1), tRev = G('reverse aging', r10 + 1, r10 + 2.1);
  const S06 = { id: '4.06', pre: 0, out: { k: 'fn', lead: .55, dur: 1.2, fn: (ctx, u, dA, dB) => { const e = quartIO(u), x = W * (1 - e); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, x, H); ctx.clip(); ctx.translate(-W * e, 0); dA(ctx); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W - x, H); ctx.clip(); ctx.translate(x, 0); dB(ctx); ctx.restore(); } },
    draw(ctx, t, s) {
      K.night(ctx, t, { glow: [1280, 420, 1000, .34], col: '#2e3d96', stars: 18, seed: 406 });
      const pk = sineIO(span(t, tRen - .9, tRen)), pa = 1 - span(t, tRen - .9, tRen - .2);
      // the page: blank, the molecule draws on to the finished form
      if (pa > 0) { ctx.save(); ctx.globalAlpha *= pa; ctx.fillStyle = rgba('#03061a', .4); ctx.fillRect(PG[0] + 10, PG[1] + 16, PG[2], PG[3]); ctx.fillStyle = K.lin(ctx, 0, PG[1], 0, PG[1] + PG[3], [[0, K.PAPER.lit], [1, K.PAPER.body]]); ctx.fillRect(...PG);
        caps(ctx, 'A BLANK PAGE', PG[0] + 30, PG[1] + 44, 1 - span(t, s.a + .6, tFin - .3), { size: 18, col: K.PAPER.ink2, spacing: .24 }); ctx.restore(); }
      const mu = span(t, s.a + .2, tFin + .2), ms = lerp(72, 30, pk);
      molecule(ctx, lerp(MC[0], TAB[0] + 230, pk) , lerp(MC[1], TAB[1], pk), ms * (1 - pk * .9), CANDS[5], mu, { col: mixHex('#8a6a1c', GOLD.lit, pk), lw: 5, a: 1 - span(pk, .6, 1) });
      // bars to scale: 1 month = MONTH px
      const ba = pa; if (ba > 0) { ctx.save(); ctx.globalAlpha *= ba;
        const b1 = expoOut(span(t, tFin - .2, tFin + .9)); if (b1 > 0) { ctx.fillStyle = GOLD.lit; ctx.fillRect(BX, 668, 18 * MONTH * b1, 22); caps(ctx, '≈ 18 MONTHS · INSILICO', BX, 652, b1, { size: 18, col: GOLD.lit, spacing: .22 }); }
        const b2 = expoOut(span(t, tUsu - .2, tUsu + 1.1)); if (b2 > 0) { ctx.fillStyle = ASH.base; ctx.fillRect(BX, 748, 30 * MONTH * b2, 22); ctx.save(); ctx.beginPath(); ctx.rect(BX + 30 * MONTH, 748, 18 * MONTH * span(b2, .55, 1), 22); ctx.clip(); ctx.fillStyle = rgba(ASH.base, .35); ctx.fillRect(BX + 30 * MONTH, 748, 18 * MONTH, 22); ctx.strokeStyle = rgba(ASH.lit, .7); ctx.lineWidth = 2; for (let k = 0; k < 30; k++) { ctx.beginPath(); ctx.moveTo(BX + 30 * MONTH + k * 14, 770); ctx.lineTo(BX + 30 * MONTH + k * 14 + 22, 748); ctx.stroke(); } ctx.restore();
          caps(ctx, 'USUALLY 2.5–4 YEARS', BX, 732, b2, { size: 18, col: ASH.lit, spacing: .22 }); }
        ctx.restore(); }
      // 4.08 the tablet: RENTOSERTIB · 4.09 it moves up-left, lungs appear · 4.10 the tag is struck through
      const tu = span(t, tRen - .4, tRen + .3), mv = sineIO(span(t, tLung - .8, tLung + .2));
      const tx = lerp(MC[0], TAB[0], mv), ty = lerp(MC[1] + 40, TAB[1], mv), tr = lerp(130, 70, mv);
      if (tu > 0) K.tablet(ctx, t, tx, ty, tr, { u: tu, circuit: 0 });
      caps(ctx, 'RENTOSERTIB', tx, ty + tr + 52, tu, { size: lerp(30, 22, mv), col: GOLD.lit, align: 'center', spacing: .28 });
      const lu = span(t, tLung - .4, tLung + .6); lungs(ctx, t, 1480, 470, 420, { u: lu, scar: sineIO(span(t, tStiff - .3, tStiff + 1.6)) });
      caps(ctx, 'LUNG FIBROSIS', 1480, 750, lu, { size: 20, col: '#c3cdff', align: 'center', spacing: .24 });
      caps(ctx, 'TISSUE STIFFENS LIKE AN OLD SCAR', 1480, 786, span(t, tStiff - .1, tStiff + .5), { size: 18, col: ASH.lit, align: 'center', spacing: .22 });
      const gu = span(t, tRev - .9, tRev - .3), strike = expoOut(span(t, tRev + .2, tRev + .7)); if (gu > 0) {
        const gx = TAB[0] - 140, gy = TAB[1] + 190, gw = K.capsW ? K.capsW('REVERSE-AGING DRUG', 20, .22) + 40 : 300;
        ctx.save(); ctx.globalAlpha *= gu; ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(gx, gy - 28, gw, 40, 8); ctx.stroke(); ctx.restore();
        caps(ctx, 'REVERSE-AGING DRUG', gx + 20, gy, gu * (1 - .45 * strike), { size: 20, col: P.cream, spacing: .22 });
        if (strike > 0) { ctx.fillStyle = P.cream; ctx.fillRect(gx - 8, gy - 10, (gw + 16) * strike, 4); }
        caps(ctx, 'NOT DESIGNED FOR THAT', gx, gy + 50, span(t, tRev + .5, tRev + 1), { size: 18, col: GOLD.lit, spacing: .22 }); }
      K.echo(ctx, t, r06 + .1, r07, ['A year', 'and a half'], 'FROM A BLANK PAGE TO A FINISHED MOLECULE', { y: 330, size: 84, warm: .6 });
      K.echo(ctx, t, Math.max(tUsu - .5, r07 + .15), r08, 'Usually 2.5–4 years', 'FOR THAT ONE STEP', { y: 330, size: 80 });
      K.echo(ctx, t, Math.max(tRen - .2, r08 + .15), r09, 'Rentosertib', 'THE DRUG', { y: 330, warm: .8 });
      K.echo(ctx, t, Math.max(tLung - .3, r09 + .15), r10, ['Built for', 'a lung disease'], '', { y: 330, size: 84 });
      K.echo(ctx, t, r10 + .15, s.b + .4, ['Not designed', 'to reverse aging'], '', { y: 330, size: 84 });
    } };

  // ================================================================ S11 WOW 1: FOUR CLOCKS, ONE DIRECTION · ≈ 3 YEARS YOUNGER
  const r12 = r('4.12'), r13 = r('4.13');
  const tFour = G('four different', r11 + 1.5, r11 + 3.5), tSame = G('same way', r11 + 3.5, r11 + 5.6), tDose = G('highest dose', r12 + 1.3, r12 + 3), tThree = G('three years', r12 + 2.5, r12 + 4), tDum = G('dummy', r12 + 4, r12 + 5.8);
  const RX = 1000, RW = 760, RYS = [390, 490, 590, 690], VMIN = -5, VMAX = 1, XV = (v) => RX + (v - VMIN) / (VMAX - VMIN) * RW;
  const LAND = [-2.71, -3.46, -3.1, -2.85];   // inside the reported band −2.71 … −3.46 (which clock gave which value is not shown; no numbers on the markers)
  const LEG = [1090, 806];   // legend: gold tablet · HIGHEST DOSE (the iris opens out of this tablet)
  const S11 = { id: '4.11', pre: 0, out: { k: 'iris', lead: .5, dur: 1.2, c: [LEG[0], LEG[1], 16] },
    draw(ctx, t, s) {
      K.night(ctx, t, { glow: [1300, 480, 1000, .34], col: '#2e3d96', stars: 18, seed: 411 });
      // the blood tube left of the rulers, amber lines run into each ruler
      const bu = span(t, s.a - .3, s.a + .5); K.tube(ctx, t, 880, 720, 360, { u: bu, fill: .7, glow: .5 });
      caps(ctx, 'PATIENTS’ BLOOD', 880, 772, bu, { size: 16, col: AMBER.lit, align: 'center', spacing: .22 });
      RYS.forEach((y, i) => { const ru = span(t, tFour - .6 + i * .18, tFour + .3 + i * .18); if (ru <= 0) return;
        K.pcbTrace(ctx, [[905, 470 + i * 30], [950, 470 + i * 30], [950, y], [RX - 14, y]], expoOut(ru), t, { col: AMBER.lit, w: 2.5, nodes: false });
        const mv = quartIO(span(t, tSame - .7 + i * .12, tSame + .9 + i * .12)), v = lerp(0, LAND[i], mv);
        K.ageRuler(ctx, t, RX, y, RW, { u: ru, min: VMIN, max: VMAX, ticks: 1, nums: false, v, ghost: mv > 0 ? 0 : null, col: GOLD.lit, label: '' });
        caps(ctx, `AGING CLOCK ${i + 1}`, RX, y - 26, ru, { size: 15, col: '#a9b2d8', spacing: .22 }); });
      // the dummy-pill line at 0 and the band −2.71 … −3.46
      const zu = span(t, tFour, tFour + .8); if (zu > 0) { ctx.save(); ctx.globalAlpha *= zu; ctx.fillStyle = rgba(ASH.lit, .8); ctx.fillRect(XV(0) - 1.5, RYS[0] - 40, 3, RYS[3] - RYS[0] + 70); ctx.restore(); caps(ctx, 'DUMMY PILL', XV(0), RYS[3] + 56, span(t, tDum - .3, tDum + .3), { size: 16, col: ASH.lit, align: 'center', spacing: .22 }); }
      const band = span(t, tThree - .3, tThree + .6); if (band > 0) { ctx.save(); ctx.globalAlpha *= band; ctx.fillStyle = rgba(GOLD.lit, .14); ctx.fillRect(XV(-3.46), RYS[0] - 40, XV(-2.71) - XV(-3.46), RYS[3] - RYS[0] + 70); ctx.restore();
        big(ctx, '≈ 3 years younger', RX, 250, 64, band, { glow: false, col: GOLD.lit }); caps(ctx, 'AFTER 4 WEEKS · 60 MG DAILY · VS DUMMY PILL', RX + 2, 292, band, { size: 17, col: P.cream, spacing: .2 }); }
      // legend: the gold tablet (the iris carrier opens from it)
      const lg = span(t, tDose - .3, tDose + .3); if (lg > 0) { K.tablet(ctx, t, LEG[0], LEG[1], 16, { u: lg }); caps(ctx, 'HIGHEST DOSE', LEG[0] + 32, LEG[1] + 7, lg, { size: 17, col: GOLD.lit, spacing: .22 }); }
      K.echo(ctx, t, r11 + .1, tSame - .2, 'Four aging clocks', 'THE PATIENTS’ BLOOD, RUN THROUGH EACH', { y: 330 });
      K.echo(ctx, t, tSame + .05, r12 + .2, ['All four moved', 'the same way'], '', { y: 330, size: 84, warm: .6 });
      K.echo(ctx, t, r12 + .35, s.b + .4, 'After four weeks', 'THE HIGHEST DOSE VS A DUMMY PILL', { y: 330 });
    } };

  // ================================================================ S13 A PILL · SWALLOWED · SHAPED BY SOFTWARE · CARRIED TO EVERYTHING
  const r14 = r('4.14'), r15 = r('4.15'), r16 = r('4.16'), r17 = r('4.17'), r18 = r('4.18');
  const BODY = [1300, 930, 720], BODYC = [1300, 540, 520];
  const tEv = G('everything', r17 + 2, r17 + 3.6), tBlood = G('blood', r17 + 1.5, r17 + 2.8);
  const S13 = { id: '4.13', pre: 0, out: { k: 'fn', lead: .5, dur: 1.4, fn: (ctx, u, dA, dB) => K.pullRound(ctx, u, [DA[0], DA[1], DA[2]], dA, dB, { from: BODYC, fadeFrom: .5, fadeTo: .9 }) },
    draw(ctx, t, s) {
      K.night(ctx, t, { glow: [1300, 470, 900, .36 + .12 * bump(t, r14 - .2, 1.2)], col: '#30409c', stars: 20, seed: 413 });
      const fall = span(t, r15 - .1, r15 + .5), sink = sineIO(span(t, r17 - .2, r17 + 1.1)), spin = (t - s.a) * .9;
      const side = .5 - .5 * Math.cos(spin) * (1 - fall * .5), ty = lerp(420, 470, expoIn(fall)) + 8 * Math.sin(Math.PI * fall), [bx, by] = [BODY[0], BODY[1] - .5 * BODY[2]];
      const tx = lerp(1300, bx, sink), y = lerp(ty, by, sink), rr = lerp(160, 18, sink);
      // the body outline (4.17), light runs through the blood to all eleven organs
      const bu = span(t, r17 - .3, r17 + .9), bm = K.bodyMap(ctx, t, BODY[0], BODY[1], BODY[2], { u: bu, points: Object.fromEntries(K.ORGANS.map((nm, i) => [nm, span(t, tBlood + .2 + i * .1, tBlood + .8 + i * .1)])) });
      if (bu > 0) K.ORGANS.forEach((nm, i) => { const [ox, oy] = bm.at(nm), q = span(t, tBlood - .3 + i * .1, tBlood + .5 + i * .1); if (q <= 0) return;
        K.pcbTrace(ctx, [[bx, by], [bx, lerp(by, oy, .5)], [ox, lerp(by, oy, .5)], [ox, oy]], q, t, { col: GOLD.lit, w: 2.2, nodes: false, a: 1 - .5 * span(t, tEv + .6, tEv + 1.5) }); });
      K.tablet(ctx, t, tx, y, rr, { u: span(t, s.a - .4, s.a + .3) * (1 - span(t, tBlood - .1, tBlood + .4)), side: lerp(side, 0, sink), circuit: span(t, r16 - .1, r16 + 1.2) });
      K.echo(ctx, t, r13 + .1, r14 + .05, 'Stay with that', '', { y: 330 });
      K.echo(ctx, t, r14 + .1, r15 + .05, 'A pill', '', { y: 330, warm: .7, size: 110 });
      K.echo(ctx, t, r15 + .15, r16 + .05, 'Swallowed', '', { y: 330, size: 110 });
      K.echo(ctx, t, r16 + .15, r17 + .05, ['Shaped largely', 'by software'], '', { y: 330, size: 84, warm: .6 });
      K.echo(ctx, t, r17 + .2, s.b + .4, ['Carried by the blood', 'to everything'], 'NOT AIMED AT ONE ORGAN', { y: 330, size: 76 });
    } };

  // ================================================================ S18 READS · DESIGNS · READS AGAIN (WOW 2) · A FEW IDEAS · THOUSANDS
  const r19 = r('4.19'), r20 = r('4.20'), r21 = r('4.21'), r22 = r('4.22'), r23 = r('4.23'), r24 = r('4.24');
  const tAgain = G('reads again', r21 + .5, r21 + 1.2), tMoved = G('what moved', r21 + 1.5, r21 + 2.4), tThou = G('thousands', r23 + .4, r23 + 1.4), tGuess = G('first guess', r23 + 4, r23 + 5.4);
  const PR = { x: 640, y: 500, w: 480 };   // the printout in front of disc A (left of it the echo column ends at y ~420)
  const LOOP = [[DB[0], DB[1] + 80], [DB[0], 600], [PR.x + PR.w + 6, 600]];
  // carrier into c11 (4.24): the camera TILTS DOWN out of the hall; the loop's trace runs on down to the patients (same x as disc B)
  const S18 = { id: '4.18', pre: 0, out: { k: 'fn', lead: .5, dur: 1.2, fn: (ctx, u, dA, dB) => { const e = quartIO(u), y = H * (1 - e); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, y); ctx.clip(); ctx.translate(0, -H * e); dA(ctx); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(0, y, W, H - y); ctx.clip(); ctx.translate(0, y); dB(ctx); ctx.restore(); } },
    draw(ctx, t, s) {
      // motion critic 24.12.: at 4.23 five groups competed (printout, two machines, molecule, year bar, column); the reading/designing
      // machinery steps further back when THOUSANDS arrives, so the frame is the year bar vs. the column
      const dim = span(t, r22 - .3, r22 + .6) * .6 + span(t, tThou - .6, tThou + .4) * .7;
      hall(ctx, t, { dim: 0 });
      discs(ctx, t, { aThink: bump(t, r19, 2.4) + bump(t, tAgain - .2, 2), bThink: bump(t, r20 - .2, 2.2), bLabel: span(t, r20, r20 + .5) > 0 ? 'DESIGNS' : '', a: 1 - dim * .5, b: 1 - dim * .5 });
      // 4.19 A reads the printout (eleven lines); 4.21 one marker slides left
      const pu = span(t, r19 - .3, r19 + .6), sl = quartIO(span(t, tMoved - .3, tMoved + .7));
      if (pu > 0) { ctx.save(); ctx.globalAlpha *= 1 - dim * .5; K.printout(ctx, t, { x: PR.x, y: PR.y, w: PR.w, u: pu, rowH: 25, ref: 60, rows: K.ORGANS.map((organ, i) => ({ organ, v: i === 2 ? lerp(66, 61, sl) : 60 + ((i * 37) % 9) - 4 })), sel: sl > 0 ? 2 : undefined }); ctx.restore();
        const sw = span(t, r19 + .2, r19 + 1.8) + span(t, tAgain, tAgain + 1.4) * (span(t, tAgain, tAgain + 1.4) < 1 ? 1 : 0); if ((sw > 0 && sw < 1)) K.scanLine(ctx, PR.x, PR.y + 40 + 270 * (sw % 1), PR.w, { a: .8 }); }
      caps(ctx, 'READS', DA[0] - 112, DA[1] + 8, span(t, r19, r19 + .5) * (1 - dim * .5), { size: 20, col: CY.lit, align: 'right', spacing: .2 });
      // 4.20 B draws a molecule
      molecule(ctx, DB[0], DB[1] - 200, 30, CANDS[5], span(t, r20 - .1, r20 + 1.2), { glow: .5, a: 1 - dim * .5 });
      // 4.21 the loop: a rectangular circuit trace from B back to A's printout; a light runs along it, then keeps circling (faster)
      const lu = span(t, r21 - .2, tAgain + .2); if (lu > 0) { K.pcbTrace(ctx, LOOP, expoOut(lu), t, { col: CY.lit, w: 4, pulse: span(t, tAgain, tAgain + .5), speed: .4 + .4 * span(t, r22, r23), a: 1 - dim * .4 });
        const fl = bump(t, tAgain - .1, 1.1); if (fl > 0) halo(ctx, LOOP[2][0], LOOP[2][1], 160, .7 * fl, CY.base, '#ffffff'); }
      // the trace runs on down out of frame at B's x (it leads the tilt into c11, where it arrives from the top)
      const dn = span(t, s.b - 1.6, s.b - .4); if (dn > 0) K.pcbTrace(ctx, [[DB[0], 600], [DB[0], H + 40]], dn, t, { col: GOLD.lit, w: 3, nodes: false });
      // 4.22 a year bar in front: three dots (a human team, a few ideas a year)
      const yu = span(t, r22 - .1, r22 + .7); if (yu > 0) { const y0 = 830, x0 = 1200, w = 600; ctx.save(); ctx.globalAlpha *= yu; ctx.fillStyle = rgba(P.cream, .35); ctx.fillRect(x0, y0 - 2, w * expoOut(yu), 4); ctx.restore();
        caps(ctx, 'ONE YEAR', x0, y0 + 36, yu, { size: 20, col: '#a9b2d8', spacing: .22 });
        [.22, .55, .83].forEach((f, i) => { const du = span(t, r22 + .4 + i * .3, r22 + .8 + i * .3); if (du > 0) { ctx.fillStyle = AMBER.lit; ctx.beginPath(); ctx.arc(x0 + w * f, y0, 9 * back(du), 0, 7); ctx.fill(); } }); }
      // 4.23 the column of thousands beside B sorts itself; the first guess (ringed) slides to the bottom
      const cu = span(t, tThou - .6, tThou + .2); if (cu > 0) { const cx = 1770, y0 = 130, n = 160, rr = prng(423), sort = quartIO(span(t, tThou + .3, tThou + 2.2)), slide = quartIO(span(t, tGuess - .4, tGuess + .8));
        const vals = Array.from({ length: n }, () => rr()); const order = vals.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]); const rank = new Array(n); order.forEach(([, i], k) => { rank[i] = k; });
        for (let i = 0; i < n; i++) { const pos = lerp(i, rank[i], sort), y = y0 + pos * 3.4, v = vals[i], col = mixHex(ASH.base, i === 0 ? AMBER.lit : CY.lit, lerp(.4, v, sort));
          ctx.fillStyle = rgba(col, cu * (.45 + .55 * v)); ctx.fillRect(cx - 40 + (i % 3) * 3, y, 60 + v * 30, 2.2); }
        // the first guess: index 0, ringed; its rank is near the bottom after the sort
        const pos0 = lerp(0, rank[0], sort), gy = y0 + lerp(pos0, n + 6, slide * 0) * 3.4; ctx.strokeStyle = rgba(AMBER.lit, cu); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx + 5, gy + 1, 66, 9, 0, 0, 7); ctx.stroke();
        caps(ctx, 'THOUSANDS', cx + 5, 98, cu, { size: 22, col: CY.lit, align: 'center', spacing: .24 });
        caps(ctx, 'FIRST GUESS', cx - 80, gy + 7, span(t, tGuess - .2, tGuess + .4), { size: 20, col: AMBER.lit, align: 'right', spacing: .2 }); }
      K.echo(ctx, t, r18 + .1, r19 + .05, 'How it was found', '', { y: 330 });
      K.echo(ctx, t, r19 + .15, r20 + .05, 'One machine reads', 'HOW OLD YOUR ORGANS ARE', { y: 330 });
      K.echo(ctx, t, r20 + .15, r21 + .05, 'Another designs', 'A MOLECULE', { y: 330 });
      K.echo(ctx, t, r21 + .15, r22 + .05, 'The first reads again', 'TO SEE WHAT MOVED', { y: 330, warm: .7 });
      K.echo(ctx, t, r22 + .15, r23 + .05, 'A human team', 'A FEW IDEAS A YEAR', { y: 330 });
      K.echo(ctx, t, r23 + .15, s.b + .4, ['Thousands', 'before lunch'], 'NEVER IN LOVE WITH ITS FIRST GUESS', { y: 330, size: 84, warm: .5 });
    } };
  return [S01, S02, S06, S11, S13, S18];
}
