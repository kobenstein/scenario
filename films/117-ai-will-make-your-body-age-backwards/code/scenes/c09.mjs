// Film 117 · c09 · Builder B2 · CH 3 · the hand in the cell, Kyoto 2006, Yamanaka's four switches → C3, tuned by hand, the machines,
// LEITBILD anchor 2 (3.47 > 50× STRONGER, wow of chapter 3), a cell is not a body, something you could swallow (MR3)
// rows 3.33–3.53 (3.32 stands on Simon's page, c08 S29) · ~6:25–8:00 (anchors are row ids / s.w(phrase) only)
// STATUS: built by B2 (23.12.). Critique log in docs/motion-kritik.md.
//   S33 3.33       the reading room again (page turn from Simon's notebook): a human hand reaches in, presses the wrongly open leaf shut,
//                  lifts the needed one open: TO TRULY REWIND · CHANGE WHICH PAGES ARE OPEN
//        carrier: PULL ROUND – the cell shrinks into the MOON over Kyoto
//   S34 3.34–3.35  Kyoto at night (hills, a pagoda, the clinic, the lab). AGE-style counter KYOTO 2026 → 2006, then it shrinks up-left;
//                  name card SHINYA YAMANAKA; a figure in a long coat walks out of the lit clinic door towards the lab: LEFT THE CLINIC
//        carrier: PORTAL into the lit lab window
//   S36 3.36–3.37  the lab: four switches (OCT4 · SOX2 · KLF4 · MYC) on a panel, a young embryo cell glowing behind them; two figures,
//                  a small folded note passes between them: A PROMISE
//        carrier: PORTAL into the note → C3 (ORIGINAL FOOTAGE · SHINYA YAMANAKA · NOBEL LAUREATE · NOBEL PRIZE, 2017; the Nobel logo of
//                  the footage sits bottom RIGHT, the lower third bottom LEFT, so they never touch)
//   C3 pulls back into the opened note (rect [1050, 330, 400] in scenes/clips117.mjs)
//   S38 3.38–3.39  the note folds shut and slides into the colleague's pocket: NEVER NEEDED; the four switches click on: REAL · NOBEL 2012
//   S40 3.40–3.46  (continuous from S38: the lab fades, the panel shrinks to the 2006 end of a timeline) a hand tunes a switch: TUNED BY
//                  HAND; one dot ONE GUESS, a flask ONE EXPERIMENT, the dots step year by year; at 2026 a cyan disc: MACHINES DON'T SEARCH
//                  LIKE THAT; the camera trucks right; protein ribbons stream into the disc like words; OPENAI: two switches fly in and come
//                  out as two gold triangles … which grow into the triangles of the rewind button
//        carrier: MORPH – the two redesigned switches ARE the button's triangles; the leitbild opens out of them
//   S47 3.47–3.49  LEITBILD anchor 2: the glass floods, bars ORIGINAL vs NEW drawn to scale (×50): > 50× STRONGER; 3.48 the light sinks,
//                  a small dish in the corner: ONLY IN CELLS IN A LAB; 3.49 the 20-year line in the sky collapses to a dot: BEATEN
//        carrier: PORTAL into the dish
//   S50 3.50–3.51  the dish beside a whole body: A CELL ISN'T A BODY; lines from one switch to the eleven organs, most stop short
//        carrier: PAGE TURN → A BOLDER IDEA
//   S53 3.52–3.53  the switches fade, a flat round tablet lies on an open hand: SOMETHING YOU COULD SWALLOW; it lifts and turns to its thin
//                  side profile at the centre (MR3: the bar rhymes with the window band of 4.01, centre (960, 540), 420 × ~66)
import * as K from '../lib/f117_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, smooth, big, caps, GOLD, AMBER, ASH, CY, prng, halo, back, bump, Path2D, LEIT, BUTTON } = K;
const { ROOM3: ROOM, OPEN3: OPEN0 } = K;

const MOON = [1500, 210, 78], LABW = [1560, 540, 200, 112], NOTE_AT = [1610, 700], NOTE_W = 128;
const NOTE_INTO = [1050, 330, 400];
// Kyoto is framed 1.22× about (1240, 600): the moon and the lab window on screen (pull target from S33, portal window at the end of S34)
const KZ = 1.22, KF = [1240, 600], kz = (x, y) => [KF[0] + (x - KF[0]) * KZ, KF[1] + (y - KF[1]) * KZ];
const MOON_S = [...kz(MOON[0], MOON[1]), MOON[2] * KZ];
const LABW_S = (() => { const c = kz(LABW[0] + LABW[2] / 2, LABW[1] + LABW[3] / 2), k = KZ * 1.12; return [c[0] - LABW[2] * k / 2, c[1] - LABW[3] * k / 2, LABW[2] * k, LABW[3] * k]; })();   // C3 pulls back into this rect (scenes/clips117.mjs)
const PKS = .7, PY = 500;   // the panel's scale and height at the 2006 end of the timeline (S40; motion critic 24.12.: .5/560 → .7/500, it read too small on TV)
const PANEL = [1250, 610], FACTORS = ['OCT4', 'SOX2', 'KLF4', 'MYC'];
const TY = 700, X06 = 880, X26 = 1720, YX = (y) => X06 + (y - 2006) / 20 * (X26 - X06);

function flask(ctx, x, y, s, col, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.5, s * .08); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - s * .12, y - s * .5); ctx.lineTo(x - s * .12, y - s * .15); ctx.lineTo(x - s * .4, y + s * .4); ctx.lineTo(x + s * .4, y + s * .4); ctx.lineTo(x + s * .12, y - s * .15); ctx.lineTo(x + s * .12, y - s * .5); ctx.stroke();
  ctx.fillStyle = rgba(AMBER.base, .5); ctx.beginPath(); ctx.moveTo(x - s * .28, y + s * .17); ctx.lineTo(x + s * .28, y + s * .17); ctx.lineTo(x + s * .4, y + s * .4); ctx.lineTo(x - s * .4, y + s * .4); ctx.closePath(); ctx.fill(); ctx.restore();
}
function note(ctx, t, x, y, w, open, a = 1) {   // the promise note: open = 1 a sheet (w × w·9/16) with ink lines, 0 folded small
  if (a <= 0) return; const h = w * 9 / 16, fw = w * lerp(.24, 1, open), fh = h * lerp(.5, 1, open);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate((.04 + .006 * Math.sin(t * .8)) * (1 - open));
  halo(ctx, 0, 0, fw * 1.1, .35, AMBER.base, AMBER.lit);
  ctx.fillStyle = rgba('#03061a', .4); ctx.fillRect(-fw / 2 + 6, -fh / 2 + 9, fw, fh);
  ctx.fillStyle = K.lin(ctx, -fw / 2, -fh / 2, fw / 2, fh / 2, [[0, K.PAPER.lit], [1, K.PAPER.body]]); ctx.fillRect(-fw / 2, -fh / 2, fw, fh);
  ctx.strokeStyle = rgba(K.PAPER.edge, .9); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, -fh / 2); ctx.lineTo(0, fh / 2); ctx.stroke();
  if (open > .3) { ctx.save(); ctx.globalAlpha *= span(open, .3, .8); ctx.strokeStyle = rgba(K.PAPER.ink, .55); ctx.lineWidth = Math.max(1.5, w * .007); const r = prng(83);
    for (let i = 0; i < 4; i++) { const yy = -fh * .28 + i * fh * .17; ctx.beginPath(); ctx.moveTo(-fw * .4, yy); for (let k = 1; k <= 14; k++) ctx.lineTo(-fw * .4 + k * fw * .055 * (i === 3 ? .5 : 1), yy + (r() - .5) * fh * .05); ctx.stroke(); } ctx.restore(); }
  ctx.restore();
}
// the lab of 3.36–3.39 (and the first frames of S40): embryo cell, the switch panel, two figures. o.fade 0..1 the room goes (S40)
function lab(ctx, t, o = {}) {
  const fd = clamp(o.fade ?? 0), room = 1 - fd;
  K.night(ctx, t, { glow: [1250, 420, 950, .36 * room + .2], col: '#33409a', stars: Math.round(30 * fd), seed: 340 });
  if (room > 0) { ctx.save(); ctx.globalAlpha *= room;
    ctx.fillStyle = K.lin(ctx, 0, 0, 0, 820, [[0, '#0d1446'], [1, '#18216a']]); ctx.fillRect(-W, -H, W * 3, 820 + H); ctx.fillStyle = K.lin(ctx, 0, 820, 0, H, [[0, '#101a50'], [1, '#060a24']]); ctx.fillRect(-W, 820, W * 3, H);
    ctx.fillStyle = rgba('#8fa3e0', .2); ctx.fillRect(-W, 819, W * 3, 2);
    // the young cell: every page of its book open (that is what the four switches restore)
    const eg = o.embryo ?? .7; halo(ctx, 1250, 300, 420, .3 * eg, GOLD.base, GOLD.core);
    K.cell(ctx, t, 1250, 300, 210, { kind: 'embryo', u: o.embryoU ?? 1, glow: .4 + eg, seed: 6, book: { s: 120, lit: .5 + .5 * eg } });
    ctx.restore(); }
  // the panel with the four switches (it shrinks to the timeline in S40)
  const pk = o.panelK ?? 0, px = lerp(PANEL[0], X06, pk), py = lerp(PANEL[1], PY, pk), sc = lerp(1, PKS, pk);
  ctx.save(); ctx.translate(px, py); ctx.scale(sc, sc); ctx.translate(-PANEL[0], -PANEL[1]); ctx.globalAlpha *= o.panelA ?? 1;
  ctx.fillStyle = rgba('#03061a', .45); ctx.beginPath(); ctx.roundRect(PANEL[0] - 290 + 10, PANEL[1] - 95 + 14, 580, 220, 22); ctx.fill();
  ctx.fillStyle = K.lin(ctx, 0, PANEL[1] - 95, 0, PANEL[1] + 125, [[0, '#222d78'], [1, '#121a50']]); ctx.beginPath(); ctx.roundRect(PANEL[0] - 290, PANEL[1] - 95, 580, 220, 22); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.shade, .7); ctx.lineWidth = 2.5; ctx.stroke();
  K.switches(ctx, t, PANEL[0], PANEL[1], { n: 4, s: 64, gap: 124, u: o.switchU ?? 1, on: o.on || (() => 0), hide: o.hide, labels: pk > .5 ? null : FACTORS });
  ctx.restore();
  if (room > 0 && (o.people ?? 0) > 0) { ctx.save(); ctx.globalAlpha *= room * o.people;
    K.person(ctx, 790, 900, 380, { pose: 'stand', dir: 1, light: 1, back: .55, long: true, rim: GOLD.lit });
    K.person(ctx, 1700, 900, 360, { pose: 'stand', dir: -1, light: -1, back: .55, rim: AMBER.lit }); ctx.restore(); }
}

export default async function c09(Tm, R) {
  const G = (ph, after, fb) => { try { return Tm.G(ph, 0, after); } catch { return fb; } };
  // ================================================================ S33 TO TRULY REWIND: A HAND REACHES INTO THE CELL
  const r33 = R['3.33'], r34 = R['3.34'];
  const tReach = G('reach inside', r33 - .2, r33 + 1.6), tChange = G('change', r33 + 1, r33 + 3.4);
  const S33 = { id: '3.33', pre: 0, out: { k: 'fn', lead: .5, dur: 1.5, fn: (ctx, u, dA, dB) => K.pullRound(ctx, u, MOON_S, dA, dB, { from: [ROOM.cx, ROOM.cy, ROOM.r], fadeFrom: .5, fadeTo: .92 }) },
    draw(ctx, t, s) {
      K.night(ctx, t, { glow: [ROOM.bx, 520, 900, .4], col: '#3a4aa8', stars: 20, seed: 333 });
      K.roomCell(ctx, t, ROOM.cx, ROOM.cy, ROOM.r, {});
      const shutW = sineIO(span(t, tReach + .5, tReach + 1.3)), openN = sineIO(span(t, tChange + .1, tChange + .9)), rb = sineIO(span(t, tChange + .5, tChange + 1.5));
      const bk = K.cellBook(ctx, t, ROOM.bx, ROOM.by, ROOM.bs, { open: (i) => (i === 2 ? 1 - shutW : i === 5 ? openN : OPEN0[i]), wrong: shutW < .9 ? [2] : [],
        clips: [0, 1, 3, 6, 8, 9].concat(openN > .6 ? [5] : []), clipU: (i) => (i === 5 ? span(openN, .6, 1) : 1), weights: [4, 7, 10].concat(shutW > .5 ? [2] : []).concat(openN < .4 ? [5] : []), weightU: (i) => (i === 2 ? span(shutW, .5, 1) : 1),
        ribbon: { at: lerp(7.4, 5, rb), slip: 1 - rb } });
      // the hand: in from the top right, onto the tip of leaf 2 (presses it down), then under leaf 5 (lifts it)
      if (bk) { const p2 = bk.leaf(2), p5 = bk.leaf(5); const k1 = sineIO(span(t, tReach - .5, tReach + .5)), k2 = sineIO(span(t, tChange - .5, tChange + .2)), out = expoIn(span(t, tChange + 1.1, tChange + 2.2));
        const hx = lerp(lerp(1900, p2[0] + 8, k1), p5[0] + 10, k2), hy = lerp(lerp(-260, p2[1] + 6, k1), p5[1] - 10, k2) - 600 * out;
        K.reachHand(ctx, hx, hy, 150, lerp(.55, .2, k2), { a: 1 - out }); }
      K.echo(ctx, t, s.w('truly rewind', 0, r33 + .3) - .1, tChange - .1, 'To truly rewind', 'SOMEONE HAS TO REACH INSIDE THE CELL');
      K.echo(ctx, t, tChange, s.b + .3, ['Change which', 'pages are open'], '', { size: 84, warm: .7 });
    } };

  // ================================================================ S34 KYOTO 2006 · SHINYA YAMANAKA LEFT THE CLINIC
  const r35 = R['3.35'], r36 = R['3.36'];
  const kyoto = (ctx, t) => {
    K.night(ctx, t, { glow: [MOON[0], MOON[1] + 80, 1100, .46], col: '#33439a', stars: 80, seed: 334 });   // motion critic 24.12.: a little more moonlight (Kyoto read too dark)
    halo(ctx, MOON[0], MOON[1], MOON[2] * 2.6, .4, AMBER.base, AMBER.lit);
    ctx.fillStyle = K.rad(ctx, MOON[0] - 20, MOON[1] - 24, MOON[2] * 1.1, [[0, '#fff3dc'], [.7, AMBER.lit], [1, rgba(AMBER.lit, .8)]]); ctx.beginPath(); ctx.arc(MOON[0], MOON[1], MOON[2], 0, 7); ctx.fill();
    ctx.strokeStyle = rgba(AMBER.core, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(MOON[0], MOON[1], MOON[2] * .8, 0, 7); ctx.stroke();
    // far hills, the pagoda, near hills (one ground: the street)
    const hill = (pts, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-W, H); for (const [x, y] of pts) ctx.lineTo(x, y); ctx.lineTo(W * 2, H); ctx.closePath(); ctx.fill(); };
    hill([[-200, 620], [300, 560], [700, 600], [1100, 540], [1500, 590], [1900, 530], [2300, 600]], '#16205e');
    const pg = [1110, 548]; ctx.fillStyle = '#0b1242'; for (let i = 0; i < 5; i++) { const y = pg[1] - i * 30, w = 92 - i * 12; ctx.beginPath(); ctx.moveTo(pg[0] - w / 2 - 10, y); ctx.lineTo(pg[0] + w / 2 + 10, y); ctx.lineTo(pg[0] + w / 2 - 12, y - 12); ctx.lineTo(pg[0] - w / 2 + 12, y - 12); ctx.closePath(); ctx.fill(); ctx.fillRect(pg[0] - w / 2 + 16, y - 30, w - 32, 18); }
    ctx.fillRect(pg[0] - 2, pg[1] - 190, 4, 44);
    hill([[-200, 690], [400, 660], [900, 700], [1300, 670], [2300, 700]], '#0c1346');
    ctx.fillStyle = K.lin(ctx, 0, 760, 0, H, [[0, '#0e1548'], [1, '#05081e']]); ctx.fillRect(-W, 760, W * 3, H); ctx.fillStyle = rgba('#8fa3e0', .18); ctx.fillRect(-W, 759, W * 3, 2);
    const rr = prng(34); for (let i = 0; i < 40; i++) { ctx.fillStyle = rgba(AMBER.lit, .25 + rr() * .3); ctx.fillRect(rr() * 1900, 640 + rr() * 60, 2, 2); }
    // the clinic (left) and the lab (right)
    ctx.fillStyle = '#121b56'; ctx.fillRect(840, 600, 250, 160); ctx.beginPath(); ctx.moveTo(820, 604); ctx.lineTo(965, 548); ctx.lineTo(1110, 604); ctx.closePath(); ctx.fill();
    ctx.fillStyle = K.lin(ctx, 0, 680, 0, 760, [[0, AMBER.lit], [1, AMBER.base]]); ctx.fillRect(940, 680, 52, 80); halo(ctx, 966, 730, 120, .4, AMBER.base, AMBER.lit);
    caps(ctx, 'CLINIC', 966, 660, 1, { size: 20, col: rgba(AMBER.lit, .8), align: 'center', spacing: .3 });
    ctx.fillStyle = '#131c58'; ctx.fillRect(1480, 450, 380, 310); ctx.fillStyle = '#0c1240'; ctx.fillRect(1470, 440, 400, 14);
    for (const [x, y] of [[1500, 480], [1780, 480], [1500, 680], [1780, 680]]) { ctx.fillStyle = '#0a1040'; ctx.fillRect(x, y, 56, 40); }
    ctx.fillStyle = K.lin(ctx, 0, LABW[1], 0, LABW[1] + LABW[3], [[0, '#4a3a5a'], [1, '#2a2650']]); ctx.fillRect(...LABW); halo(ctx, LABW[0] + 100, LABW[1] + 56, 200, .3, AMBER.base, AMBER.lit);
    ctx.save(); ctx.beginPath(); ctx.rect(...LABW); ctx.clip(); K.cell(ctx, t, LABW[0] + 100, LABW[1] + 40, 46, { kind: 'embryo', glow: .6, seed: 6 }); ctx.restore();
    ctx.strokeStyle = '#070b28'; ctx.lineWidth = 6; ctx.strokeRect(...LABW);
    caps(ctx, 'LAB', LABW[0] + 100, LABW[1] - 22, 1, { size: 20, col: rgba(AMBER.lit, .7), align: 'center', spacing: .3 });
  };
  const S34 = { id: '3.34', pre: 0, out: { k: 'portal', lead: .55, dur: 1.25, ease: sineIO, fadeFrom: .1, fadeTo: .55, win: LABW_S },
    draw(ctx, t, s) {
      const tLeft = s.w('left the clinic', 0, r35 + 3.5), push = sineIO(span(t, r35 + 1, s.b - .6));
      ctx.save(); K.zoomAt(ctx, KZ, KF[0], KF[1]); K.zoomAt(ctx, 1 + .12 * push, LABW[0] + LABW[2] / 2, LABW[1] + LABW[3] / 2); kyoto(ctx, t);
      // the doctor walks out of the lit clinic door towards the lab
      const wk = span(t, tLeft - .2, tLeft + 3.2); if (wk > 0) { const x = lerp(966, 1390, sineIO(wk)); ctx.save(); ctx.globalAlpha *= clamp(wk * 6); K.person(ctx, x, 760, 172, { walk: wk < 1 ? t * 6 : undefined, pose: wk < 1 ? 'walk' : 'stand', dir: 1, light: -1, back: .7, long: true, rim: AMBER.lit, view: wk < 1 ? 'side' : 'back' }); ctx.restore(); }
      ctx.restore();
      // the stamp: KYOTO 2026 → 2006, then it shrinks up-left for the name card
      const su = span(t, r34 - .1, r34 + .4), up = sineIO(span(t, r35 - .3, r35 + .6));
      K.ageStamp(ctx, t, 110, lerp(470, 250, up), { u: su, from: 2026, to: 2006, k: span(t, s.w('twenty years', 0, r34 + .8) - .2, s.w('twenty years', 0, r34 + .8) + 1.4), size: lerp(140, 72, up), label: 'KYOTO' });
      const nu = span(t, s.w('yamanaka', 0, r35 + .5) - .2, s.w('yamanaka', 0, r35 + .5) + .5);
      K.nameCard(ctx, 'Shinya Yamanaka', 'A DOCTOR · AT HIS FATHER’S URGING', 140, 470, nu, { size: 72 });
      caps(ctx, '→ LEFT THE CLINIC', 142, 580, span(t, tLeft - .1, tLeft + .4), { size: 24, col: GOLD.lit, spacing: .2 });
      caps(ctx, 'HE FELT POWERLESS THERE', 142, 620, span(t, s.w('powerless', 0, r35 + 5) - .1, s.w('powerless', 0, r35 + 5) + .4), { size: 20, col: '#a9b2d8', spacing: .2 });
    } };

  // ================================================================ S36 THE FOUR SWITCHES · A PROMISE (portal into the note → C3)
  const r37 = R['3.37'], c3 = Tm.clip('C3'), tC3 = c3 ? c3.start : R['3.38'] - 16;
  const NOTE_WIN = [NOTE_AT[0] - NOTE_W / 2, NOTE_AT[1] - NOTE_W * 9 / 32, NOTE_W, NOTE_W * 9 / 16];   // = the note opened flat (the clip opens inside it)
  const S36 = { id: '3.36', pre: 0, out: { k: 'portal', lead: .75, dur: 1.25, ease: sineIO, fadeFrom: .2, fadeTo: .6, win: NOTE_WIN },
    draw(ctx, t, s) {
      const tSw = s.w('switches', 0, r36 + .9), tEmb = s.w('embryo', 0, r36 + 2.2), tProm = s.w('promise', 0, r37 + 4);
      lab(ctx, t, { switchU: span(t, tSw - .4, tSw + .6), embryo: .35 + .55 * sineIO(span(t, tEmb - .2, tEmb + .8)), embryoU: span(t, s.a - .3, s.a + .9), people: span(t, r37 - .2, r37 + .8) });
      const nu = span(t, tProm - .9, tProm + .1), unf = sineIO(span(t, s.b - 1.5, s.b - .8));   // handed over folded, then it opens flat just before the portal
      if (nu > 0) note(ctx, t, lerp(880, NOTE_AT[0], sineIO(nu)), NOTE_AT[1] - Math.sin(Math.PI * nu) * 60, NOTE_W, unf, clamp(nu * 3));
      K.echo(ctx, t, tSw - .2, r37, 'Switches', 'THAT KEEP AN EMBRYO YOUNG');
      K.echo(ctx, t, s.w('risky', 0, r37 + 1.2) - .1, s.b + .4, 'An unusual promise', 'THE PROJECT WAS THAT RISKY');
    } };

  // ================================================================ S38 NEVER NEEDED · THE SWITCHES WERE REAL
  const r38 = R['3.38'], r39 = R['3.39'], r40 = R['3.40'];
  const onAt = (t, tReal) => (i) => sineIO(span(t, tReal - .15 + i * .14, tReal + .3 + i * .14));
  const S38 = { id: '3.38', pre: 0, out: { k: 'cut' },
    draw(ctx, t, s) {
      const tReal = s.w('real', 0, r39 + .5), fold = sineIO(span(t, r38 + .1, r38 + 1.1)), go = sineIO(span(t, r38 + .9, r38 + 2));
      lab(ctx, t, { on: onAt(t, tReal), embryo: .9, people: 1 });
      const nx = lerp(NOTE_INTO[0] + NOTE_INTO[2] / 2, 1660, go), ny = lerp(NOTE_INTO[1] + NOTE_INTO[2] * 9 / 32, 700, go);
      note(ctx, t, nx, ny, lerp(NOTE_INTO[2], 70, Math.max(fold * .55, go)), 1 - fold, 1 - span(go, .8, 1));
      const fl = span(t, tReal + .5, tReal + 1.6); if (fl > 0) for (let i = 0; i < 4; i++) { const x = PANEL[0] + (i - 1.5) * 124; halo(ctx, x, PANEL[1] - 40, 110, .4 * Math.sin(Math.PI * clamp(fl * 1.2 - i * .1)), GOLD.base, GOLD.core); }
      K.echo(ctx, t, s.w('never needed', 0, r38 + .6) - .2, r39, 'Never needed', 'THE BACKUP JOB');
      K.echo(ctx, t, tReal - .1, s.b - .05, 'The switches were real', 'NOBEL PRIZE 2012', { size: 84, warm: .7 });
    } };

  // ================================================================ S40 TUNED BY HAND · ONE GUESS · MACHINES · PROTEIN WORDS · REDESIGN
  const r41 = R['3.41'], r42 = R['3.42'], r43 = R['3.43'], r44 = R['3.44'], r45 = R['3.45'], r46 = R['3.46'], r47 = R['3.47'];
  const tGuess = G('careful guess', r41 - .2, r41 + .2), tExp = G('experiment', r42 - .2, r42 + .3), tYear = G('one year', r43 - .2, r43 + .6);
  const tMach = G('machines', r44 - .2, r44 + .1), tOpen = G('openai', r46 - .2, r46 + 1.6), tTwo = G('two of those switches', r46 - .2, r46 + 2.6), tRed = G('redesign', r46 + 1, r46 + 4.4);
  const MORPH = r47 - .5;   // the triangles reach the button's geometry here; the morph carrier starts
  const yearT = (y) => (y <= 2007 ? tGuess : y <= 2013 ? lerp(tYear - .1, tYear + 1.9, (y - 2008) / 5) : lerp(r44 - .1, r45 + 1.5, (y - 2014) / 11));
  const triC0 = [(LEIT.triL[0][0] + LEIT.triR[2][0]) / 2, (LEIT.triL[1][1] + LEIT.triL[2][1]) / 2];
  // the morph: the two triangles ARE windows into the leitbild; they scale up about their centre until the glass is the whole frame
  // (the convex hull of the pair joins in from u .55, once its edges are mostly off-screen, so the gap between the triangles and the screen corners fill too)
  const HULL = (() => { const p = new Path2D(), q = [LEIT.triL[0], LEIT.triL[1], LEIT.triR[1], LEIT.triR[2], LEIT.triL[2]]; p.moveTo(...q[0]); for (const v of q.slice(1)) p.lineTo(...v); p.closePath(); return p; })();
  const scaled = (path, f) => { const m = new Path2D(); m.addPath(path, { a: f, b: 0, c: 0, d: f, e: triC0[0] * (1 - f), f: triC0[1] * (1 - f) }); return m; };
  const S40 = { id: '3.40', pre: 0, out: { k: 'fn', lead: r47 - MORPH, dur: 1.15, fn: (ctx, u, dA, dB) => {
      dA(ctx); const e = quartIO(u), f = 1 + 11 * e * e;
      ctx.save(); const m = scaled(BUTTON.L, f); m.addPath(scaled(BUTTON.R, f)); ctx.clip(m); dB(ctx); ctx.restore();
      const hk = span(u, .55, .85); if (hk > 0) { ctx.save(); ctx.globalAlpha *= hk; ctx.clip(scaled(HULL, f)); dB(ctx); ctx.restore(); } } },
    draw(ctx, t, s) {
      const k = quartIO(span(t, r40 - .05, r40 + 1.5)), pan = quartIO(span(t, r45 - .3, r45 + 1.6)), dx = -430 * pan;
      lab(ctx, t, { fade: k, panelK: k, on: () => 1, embryo: .9, people: 1 - k, panelA: 0 });   // room + people fade (the panel itself is drawn in the world below)
      ctx.save(); ctx.translate(dx, 0);
      // the panel at the 2006 end (two switches leave it at 3.46)
      const fly = sineIO(span(t, tTwo - .2, tTwo + 1.3));
      ctx.save(); const px = lerp(PANEL[0], X06, k), py = lerp(PANEL[1], PY, k), sc = lerp(1, PKS, k); ctx.translate(px, py); ctx.scale(sc, sc); ctx.translate(-PANEL[0], -PANEL[1]);
      ctx.fillStyle = K.lin(ctx, 0, PANEL[1] - 95, 0, PANEL[1] + 125, [[0, '#222d78'], [1, '#121a50']]); ctx.beginPath(); ctx.roundRect(PANEL[0] - 290, PANEL[1] - 95, 580, 220, 22); ctx.fill(); ctx.strokeStyle = rgba(GOLD.shade, .7); ctx.lineWidth = 2.5; ctx.stroke();
      const tune = Math.sin(t * 7) * .35 * bump(t, s.w('by hand', 0, r40 + 3.4) - .4, 1.8);
      K.switches(ctx, t, PANEL[0], PANEL[1], { n: 4, s: 64, gap: 124, on: (i) => (i === 1 ? 1 - .35 * bump(t, s.w('by hand', 0, r40 + 3.4) - .7, 2.2) + tune : 1), labels: k < .5 ? FACTORS : null });   // starts exactly as S38 left it (all on)
      if (fly > 0) for (const i of [1, 2]) { ctx.fillStyle = '#121a50'; ctx.fillRect(PANEL[0] + (i - 1.5) * 124 - 32, PANEL[1] - 60, 64, 120); }   // their empty sockets
      ctx.restore();
      // the timeline 2006 → 2026
      const lu = span(t, r40 + .3, r40 + 1.6); if (lu > 0) {
        ctx.fillStyle = rgba('#8fa3e0', .35); ctx.fillRect(X06, TY - 2, (X26 - X06) * expoOut(lu), 4);
        for (let y = 2006; y <= 2026; y++) { const x = YX(y), mj = y === 2006 || y === 2026 || (y % 5 === 0 && y !== 2025); if (x > X06 + (X26 - X06) * expoOut(lu) + 1) break; ctx.fillStyle = rgba('#8fa3e0', mj ? .6 : .3); ctx.fillRect(x - 1, TY + 6, 2, mj ? 16 : 9); if (mj) K.T(ctx, String(y), x, TY + 52, { size: 24, weight: 600, col: rgba('#a9b2d8', .8), align: 'center' }); }
        // one guess, one experiment, one year at a time (a dot and a small flask per year, by hand)
        for (let y = 2007; y <= 2025; y++) { const ty = yearT(y), du = span(t, ty - .1, ty + .25); if (du <= 0) continue; const x = YX(y);
          ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(x, TY, 9 * back(du), 0, 7); ctx.fill();
          const fu = y === 2007 ? span(t, tExp - .15, tExp + .3) : du; flask(ctx, x, TY - 58, y === 2007 ? 54 : 34, P.cream, fu * (y === 2007 ? 1 : .75));
          if (y === 2007) caps(ctx, '?', x, TY - 104, du * (1 - span(t, tExp - .2, tExp)), { size: 40, col: GOLD.lit, align: 'center' }); }
      }
      // the hand that tunes one switch (3.40)
      const th = s.w('by hand', 0, r40 + 3.4), hk = sineIO(span(t, th - 1.1, th - .2)) * (1 - expoIn(span(t, r41 - .9, r41 - .15)));
      if (hk > 0) K.reachHand(ctx, X06 + (1 - 1.5) * 124 * PKS + 4, PY - 110 * PKS * .6 - 600 * (1 - hk), 95, -.18, { a: clamp(hk * 3) });
      // the machine at 2026 (3.44) · protein shapes stream in like words (3.45) · OPENAI redesigns two switches (3.46)
      const mu = span(t, tMach - .2, tMach + .6), D = [X26, 470];
      if (mu > 0) { K.ai(ctx, D[0], D[1], 52 * expoOut(mu), t, { a: clamp(mu * 2), think: span(t, r45, r45 + 1) + bump(t, tRed - .4, 1.4) }); ctx.strokeStyle = rgba(CY.base, .5 * mu); ctx.lineWidth = 2; ctx.setLineDash([5, 6]); ctx.beginPath(); ctx.moveTo(D[0], D[1] + 60); ctx.lineTo(D[0], TY - 8); ctx.stroke(); ctx.setLineDash([]); }
      const pu = span(t, r45 - .1, r45 + .6) * (1 - span(t, r46 + .5, r46 + 1.4));
      if (pu > 0) { const r = prng(345); for (let i = 0; i < 16; i++) { const ph = ((t - r45) * .32 + i / 16) % 1, ent = ph, x = lerp(2420 - dx, D[0] + 40, sineIO(ent)), y = D[1] + Math.sin(i * 2.3) * 140 * (1 - ent) - 10, sz = lerp(1, .25, ent), a = pu * Math.sin(Math.PI * Math.min(1, ent * 1.1));
          ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(sz, sz); ctx.strokeStyle = i % 3 ? CY.lit : GOLD.lit; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-34, 0); for (let q = 0; q <= 12; q++) ctx.lineTo(-34 + q * 5.6, Math.sin(q * 1.4 + i) * 10 * (q > 8 ? .2 : 1)); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(34, -8); ctx.lineTo(44, 0); ctx.lineTo(34, 8); ctx.stroke(); ctx.restore(); r(); } }
      caps(ctx, 'OPENAI', D[0], D[1] + 128, span(t, tOpen - .1, tOpen + .4) * (1 - span(t, MORPH - .6, MORPH)), { size: 24, col: CY.lit, align: 'center', spacing: .3 });
      // two switches fly from the panel into the disc …
      if (fly > 0 && fly < 1) for (const i of [1, 2]) { const sx = lerp(PANEL[0], X06, k) + (i - 1.5) * 124 * PKS, q = clamp(fly * 1.1 - (i - 1) * .1), x = lerp(sx, D[0], sineIO(q)), y = lerp(PY, D[1], sineIO(q)) - Math.sin(Math.PI * q) * 180;
        ctx.save(); ctx.globalAlpha *= 1 - span(q, .85, 1); K.switches(ctx, t, x, y, { n: 1, s: 40, on: () => 1 }); ctx.restore(); }
      ctx.restore();
      // … and come out as two gold triangles that grow into the triangles of the rewind button (the morph carrier)
      const tri = span(t, tTwo + 1, tTwo + 1.6), grow = quartIO(span(t, Math.min(tRed, MORPH - 1.2), MORPH)); if (tri > 0) {   // they come out of the disc as the switches arrive, then grow for ≥ 1.2 s
        const c = [lerp(D[0] + dx + 210, triC0[0], grow), lerp(D[1], triC0[1], grow)], sc = lerp(.16 * back(tri), 1, grow);
        ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(sc, sc); ctx.translate(-triC0[0], -triC0[1]);
        halo(ctx, triC0[0], triC0[1], 700, .45 * (.6 + .4 * grow), GOLD.base, GOLD.core);
        for (const p of [BUTTON.L, BUTTON.R]) { ctx.fillStyle = K.lin(ctx, 1100, 200, 1740, 820, [[0, GOLD.core], [1, GOLD.lit]]); ctx.fill(p); }
        ctx.restore(); caps(ctx, 'REDESIGNED', D[0] + dx + 210, D[1] + 120, tri * (1 - grow), { size: 20, col: GOLD.lit, align: 'center', spacing: .3 }); }
      K.echo(ctx, t, Math.min(s.w('by hand', 0, r40 + 3.4) - .3, r40 + 1.1), r41, 'Tuned by hand', 'FOR ALMOST TWO DECADES', { y: 300 });
      K.echo(ctx, t, tGuess - .1, r42, 'One careful guess', '', { y: 300 });
      K.echo(ctx, t, tExp - .1, r43, 'One experiment', '', { y: 300 });
      K.echo(ctx, t, tYear - .1, r44, 'One year at a time', '', { y: 300 });
      K.echo(ctx, t, tMach - .1, r45, ['Machines don’t', 'search like that'], '', { y: 300, size: 84 });
      K.echo(ctx, t, s.w('shapes of proteins', 0, r45 + 2.5) - .4, r46, 'Protein shapes', 'LEARNED THE WAY A CHATBOT LEARNS WORDS', { y: 300 });
      K.echo(ctx, t, tTwo - .2, MORPH - .1, 'Redesign two switches', 'A MODEL BUILT AT OPENAI', { y: 300, size: 80 });
    } };

  // ================================================================ S47 LEITBILD ANCHOR 2: > 50× STRONGER · ONLY IN CELLS IN A LAB · BEATEN
  const r48 = R['3.48'], r49 = R['3.49'], r50 = R['3.50'];
  const DISH = [300, 742, 104], DISH_WIN = [DISH[0] - 160, DISH[1] - 90, 320, 180];
  const S47 = { id: '3.47', pre: 0, out: { k: 'portal', lead: .5, dur: 1.25, ease: sineIO, fadeFrom: .1, fadeTo: .55, win: DISH_WIN },
    draw(ctx, t, s) {
      const tF = s.w('fifty times', 0, r47 + 2), tBeat = s.w('beaten', 0, r49 + 2.6), calm = sineIO(span(t, r48 - .2, r48 + 1));
      const flash = bump(t, tF - .15, 1.6) * (1 - calm), z = 1 + .06 * sineIO(span(t, s.a + .4, s.b));
      K.leitbild(ctx, t, { cam: { z, fx: 1400, fy: 500 }, pulses: .9 * (1 - calm) + .2, breath: 1 + .6 * (1 - calm), press: flash, flood: .55 * flash + .25 * span(t, tF - .1, tF + .8) * (1 - calm), touch: .6 });
      // the bars, drawn to scale: ORIGINAL 14 px · NEW 50 × 14 = 700 px
      const bu = span(t, tF - .3, tF + .2), nu = quartIO(span(t, tF, tF + 1.1)), dim = 1 - .5 * span(t, r49 - .2, r49 + .4);
      if (bu > 0) { ctx.save(); ctx.globalAlpha *= dim;
        big(ctx, '> 50×', 110, 300, 150, bu, { glow: false, col: GOLD.lit });
        caps(ctx, 'STRONGER REPROGRAMMING SIGNAL', 116, 360, span(bu, .3, 1), { size: 24, col: P.cream, spacing: .2 });
        caps(ctx, 'ORIGINAL', 116, 420, bu, { size: 17, col: '#a9b2d8', spacing: .24 }); ctx.fillStyle = ASH.lit; ctx.fillRect(116, 432, 14, 22);
        caps(ctx, 'REDESIGNED', 116, 494, bu, { size: 17, col: GOLD.lit, spacing: .24 }); ctx.fillStyle = K.lin(ctx, 116, 0, 816, 0, [[0, GOLD.shade], [1, GOLD.core]]); ctx.fillRect(116, 506, 700 * nu, 22); if (nu > 0 && nu < 1) halo(ctx, 116 + 700 * nu, 517, 40, .7, GOLD.base, GOLD.core);
        ctx.restore(); }
      // 3.48 the small dish in the corner
      const du = span(t, r48 - .1, r48 + .6); if (du > 0) { K.dish(ctx, t, DISH[0], DISH[1], DISH[2], { u: du }); for (let i = 0; i < 5; i++) K.cell(ctx, t, DISH[0] - 50 + i * 26, DISH[1] - 6 + (i % 2) * 10, 12, { kind: 'skin', u: span(du, .3, 1), seed: 40 + i, glow: .5 });
        caps(ctx, 'ONLY IN CELLS IN A LAB', DISH[0], 820, span(du, .3, 1), { size: 19, col: P.cream, align: 'center', spacing: .22 }); }
      // 3.49 the 20-year line in the sky collapses to a dot
      const lu = span(t, r49 - .1, r49 + .5) * (1 - span(t, s.b - .4, s.b)), col = sineIO(span(t, tBeat - .5, tBeat + .3)); if (lu > 0) {
        const x0 = lerp(116, 790, col), x1 = 790; ctx.save(); ctx.globalAlpha *= lu; ctx.fillStyle = GOLD.lit; ctx.fillRect(x0, 598, x1 - x0, 4); ctx.beginPath(); ctx.arc(x1, 600, 6 + 4 * col, 0, 7); ctx.fill(); if (col > .3) halo(ctx, x1, 600, 50, .7 * col, GOLD.base, GOLD.core);
        K.T(ctx, '2006', x0, 640, { size: 18, weight: 600, col: '#a9b2d8', a: 1 - col }); K.T(ctx, '2026', x1, 640, { size: 18, weight: 600, col: '#a9b2d8', align: 'right' }); ctx.restore();
        caps(ctx, 'A 20-YEAR HABIT · BEATEN', 116, 690, span(t, tBeat - .2, tBeat + .3) * lu, { size: 24, col: GOLD.lit, spacing: .2 }); }
    } };

  // ================================================================ S50 A CELL ISN'T A BODY · EVERY ORGAN YOU OWN
  const r51 = R['3.51'], r52 = R['3.52'], r53 = R['3.53'];
  const DC = [700, 650, 230], BODY = [1440, 832, 640], REACH = { heart: 1, liver: 1, lung: 1 };
  const S50 = { id: '3.50', pre: 0, out: { k: 'fn', lead: .35, dur: 1.25, fn: (ctx, u, dA, dB) => K.pageTurn(ctx, u, dA, dB) },
    draw(ctx, t, s) {
      const tOrg = s.w('every organ', 0, r51 + 2);
      K.night(ctx, t, { glow: [1100, 520, 1000, .36], col: '#32419c', stars: 26, seed: 350 });
      K.dish(ctx, t, DC[0], DC[1], DC[2], { u: span(t, s.a - .4, s.a + .5) }); K.cell(ctx, t, DC[0], DC[1] - 10, 62, { kind: 'skin', glow: .8, seed: 41, u: span(t, s.a - .2, s.a + .7) });
      caps(ctx, 'A CELL IN A DISH', DC[0], DC[1] + 150, span(t, r50 + .3, r50 + .9), { size: 20, col: AMBER.lit, align: 'center', spacing: .24 });
      const bu = span(t, s.w('body', 0, r50 + 2) - .3, s.w('body', 0, r50 + 2) + .5);
      const reachU = (i) => span(t, tOrg - .6 + i * .08, tOrg + .9 + i * .08), pts = {};
      for (const [i, nm] of K.ORGANS.entries()) { if (REACH[nm]) pts[nm] = span(reachU(i), .9, 1); }
      const bm = K.bodyMap(ctx, t, BODY[0], BODY[1], BODY[2], { u: bu, points: pts });
      caps(ctx, 'A WHOLE BODY', BODY[0], 210, bu, { size: 20, col: '#c3cdff', align: 'center', spacing: .24 });
      // one switch at the dish; lines go out to all eleven organs, most stop short
      const su = span(t, r51 - .2, r51 + .4); if (su > 0) { const sw = [DC[0] + 150, DC[1] - 140]; K.switches(ctx, t, sw[0], sw[1], { n: 1, s: 38, u: su, on: () => 1 });
        K.ORGANS.forEach((nm, i) => { const [ox, oy] = bm.at(nm), q = reachU(i), lim = REACH[nm] ? 1 : .32 + .45 * ((i * 37) % 10) / 10, p = Math.min(q, lim) / 1; if (q <= 0) return;
          const pts2 = [], cx = (sw[0] + ox) / 2, cy = Math.min(sw[1], oy) - 90; for (let k = 0; k <= 24; k++) { const v = k / 24, a = (1 - v) ** 2, b = 2 * v * (1 - v), c = v * v; pts2.push([a * sw[0] + b * cx + c * ox, a * sw[1] + b * cy + c * oy]); }
          const fade = REACH[nm] ? 1 : 1 - .6 * span(q, lim, lim + .4); K.pcbTrace(ctx, pts2, p, t, { col: REACH[nm] ? GOLD.lit : rgba(GOLD.lit, .7), w: 2.5, nodes: false, a: fade });
          if (!REACH[nm] && q >= lim) { const [ex, ey] = K.polyAt(pts2, lim); ctx.strokeStyle = rgba(ASH.lit, .8 * fade); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ex, ey, 6, 0, 7); ctx.stroke(); }
          if (!REACH[nm]) { const al = span(q, lim, lim + .3); if (al > 0) { ctx.fillStyle = rgba(ASH.lit, .7 * al); ctx.beginPath(); ctx.arc(ox, oy, 6, 0, 7); ctx.fill(); } } }); }
      K.echo(ctx, t, r50 + .1, r51, 'A cell isn’t a body', 'STILL, A LAB IS NOT YOU', { y: 300, size: 84 });
      K.echo(ctx, t, tOrg - .2, s.b + .3, 'Every organ you own', 'A SWITCH WOULD HAVE TO REACH THEM ALL', { y: 300, size: 84 });
    } };

  // ================================================================ S53 A BOLDER IDEA · SOMETHING YOU COULD SWALLOW (MR3: tablet profile)
  // 3.53 runs into the mid-roll question; the shot ends on the studio time (MR3 hard cut). Beats: 'skipped' the switches sink away ·
  // 'straight for' a flat round tablet rises into the light · 'swallow' it turns to its thin side profile at the centre (the bar of 4.01)
  const S53 = { id: '3.52', pre: 0, out: { k: 'cut' },
    draw(ctx, t, s) {
      const tSkip = s.w('skipped', 0, r53 + .8), tStr = s.w('straight', 0, r53 + 2.9), tSw = s.w('swallow', 0, r53 + 4.2);
      const rise = sineIO(span(t, tStr - .5, tStr + .8)), turn = quartIO(span(t, tSw - .25, Math.min(s.b - .12, tSw + .75)));
      K.night(ctx, t, { glow: [960, 540, 950, .3 + .14 * rise], col: '#3a3f9a', stars: 22, seed: 353 });
      // the four switches: still there for 'a bolder idea', they sink and go dark on 'skipped'
      const sk = sineIO(span(t, tSkip - .1, tSkip + 1.3)), sa = (1 - sk) * span(t, s.a - .2, s.a + .6);
      if (sa > 0) { ctx.save(); ctx.globalAlpha *= sa; K.switches(ctx, t, 1250, 470 - 26 * sineIO(span(t, s.a - .4, tSkip)) + 116 * sk, { n: 4, s: 58, gap: 112, on: (i) => (1 - sk) * (.85 + .15 * Math.sin(t * 2.2 - i * .8)) }); ctx.restore(); }   // they drift up a little while the line asks (never frozen)
      // the tablet rises out of the dark into a warm pool, then turns side-on and settles exactly on the frame centre
      if (rise > 0) { const tx = lerp(1250, 960, turn), ty = lerp(lerp(760, 520, rise), 540, turn), tr = lerp(120, 210, turn);
        ctx.save(); ctx.globalAlpha *= .5 * rise * (1 - turn); ctx.fillStyle = K.rad(ctx, 1250, 700, 260, [[0, rgba(GOLD.lit, .35)], [1, rgba(GOLD.base, 0)]]); ctx.beginPath(); ctx.ellipse(1250, 700, 300, 70, 0, 0, 7); ctx.fill(); ctx.restore();
        K.tablet(ctx, t, tx, ty, tr, { u: rise, side: turn, circuit: .6 * (1 - turn) }); }
      K.echo(ctx, t, r52 + .35, tSkip - .15, 'A bolder idea', '');
      K.echo(ctx, t, tSkip - .1, tStr + .3, 'Skip the switches', 'WHAT IF A MACHINE WENT STRAIGHT FOR');
      K.echo(ctx, t, tStr + .35, s.b + .3, ['Something you', 'could swallow'], '', { size: 84, warm: .6 });
    } };
  return [S33, S34, S36, S38, S40, S47, S50, S53];
}
