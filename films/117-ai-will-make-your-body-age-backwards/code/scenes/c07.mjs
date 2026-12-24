// Film 117 · c07 · Builder B2 · CH 3 · rust → the cell as a round reading room: the book of your DNA, clips, weights, the slipped bookmark
// rows 3.01–3.16 · ~4:30–5:18 (audio/timing.json 23.12.; anchors are row ids / s.w(phrase) only, never seconds)
// STATUS: built by B2 (23.12.). Shots, carriers and wow below; critique log in docs/motion-kritik.md.
// World of chapter 3 = ONE cell drawn as a round reading room (shelf ring, a lectern, the bound book of your DNA). The camera only travels
// inside that world (pull back to the tissue, push to the cover, the copy flies into a nerve cell, dive into the skin cell's book).
//   S1  3.01–3.03  HARD CUT (MR2: the marker bar of 2.40 → the rusty bolt, centre (960, 540), 520 × 40). Rust spots grow (RUST); 3.02 the
//                  wear bar below fills, a gold brake only slows its front (SLOW IT DOWN); 3.03 the camera pulls back: the rust image is a
//                  PRINTED PICTURE with a paper margin … and on "wrong" it TEARS down the middle.
//        carrier: TEAR (the picture of rust rips apart, the two halves fall away) → the reading room lies underneath
//   S4  3.04–3.07  one cell = a round reading room, the closed book on a lectern; 3.04 pull back: the same book glows in every cell of the
//                  tissue; 3.05 push to the cover: YOUR DNA; 3.06 the room becomes the SKIN cell, a copy of the book flies out into a NERVE
//                  cell: IDENTICAL COPIES; 3.07 both books open, different leaves stand open, the ribbons lie in different places
//        carrier: PORTAL into the skin cell (rect computed so the cell lands exactly on S7's cell)
//   S7  3.08–3.13  (reference shot, refined) the skin cell's book large: 3.08 gold clips hold leaves open ("hold"), grey weights press others
//                  shut ("press"); 3.09 AGE 20 → 60, push in; 3.10 a leaf that should stay shut falls open (cold light); 3.11 a needed leaf
//                  is pressed shut, its light goes out; 3.12 pull back: the book is whole; 3.13 the ribbon slips: LOST ITS PLACE (a dashed
//                  ghost shows where it belonged)
//        carrier: PULL ROUND – the reading room shrinks into the central skin cell of the microscope disc of the hook
//   S14 3.14–3.16  the round microscope disc, seven skin cells with tiny books; 3.14 they light up one after another (they remembered);
//                  3.15 push into the central cell's book: every leaf there (NOTHING TORN OUT); 3.16 R: the wrong leaf closes, the needed
//                  one opens, the ribbon slides BACK along its path with a ghost trail ‹‹ (ONLY MISFILED)
//        carrier: PULL ROUND (c08) – the cell shrinks into a glowing spot on the flank of the first mouse
// Wow of chapter 3 is 3.47 (c09); here the strongest beat is 3.13 (Kernsatz planted).
import * as K from '../lib/f117_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, smooth, big, caps, GOLD, AMBER, ASH, CY, prng, halo, back, Path2D } = K;

// ---------------------------------------------------------------- shared geometry: the reading room lives in the kit (K.ROOM3, K.OPEN3, K.lectern,
// K.roomCell, K.cellBook) because c09 (3.33) and the close (S.22–S.26) use the same room
const { ROOM3: ROOM, OPEN3: OPEN0, lectern, roomCell, cellBook } = K;
export const MOUSE_SPOT = [1413.5, 647.4, 15];   // c08 S17: the glowing cell on the flank of the treated mouse (S14 pulls round into it)
export const NERVE_OPEN = [0, 1, 1, 1, 0, 0, 1, 0, 0, 1, 1];
const CLIPS0 = [0, 1, 3, 5, 6, 8, 9], WEIGHTS0 = [2, 4, 7, 10];
const ribbonGhost = (ctx, t, x, y, s, at, a) => {   // a dashed outline where the ribbon belongs (3.13) / its trail when it slides back (3.16)
  if (a <= 0) return; const ang = lerp(-1.32, 1.32, at / 10), len = s * .95;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y + 2); ctx.rotate(ang); ctx.setLineDash([7, 7]); ctx.strokeStyle = rgba(AMBER.lit, .8); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-len * .025, 0); ctx.lineTo(-len * .025, -len); ctx.lineTo(len * .025, -len); ctx.lineTo(len * .025, 0); ctx.stroke(); ctx.restore();
};

// ---------------------------------------------------------------- S1 helpers: the rusty bolt and the tear
const BOLT = { x0: 700, x1: 1220, y: 540, h: 40 };
function bolt(ctx, t, rust, seed = 31) {
  const { x0, x1, y, h } = BOLT, hx = x0 - 54;
  const shape = new Path2D(); shape.roundRect(x0, y - h / 2, x1 - x0, h, 6);
  const head = new Path2D(); head.moveTo(hx, y - 40); head.lineTo(x0 + 4, y - 52); head.lineTo(x0 + 4, y + 52); head.lineTo(hx, y + 40); head.closePath();
  ctx.fillStyle = rgba('#03061a', .5); ctx.save(); ctx.translate(12, 22); ctx.fill(shape); ctx.fill(head); ctx.restore();
  ctx.fillStyle = K.lin(ctx, 0, y - h / 2, 0, y + h / 2, [[0, '#a7b0cf'], [.35, '#7d86a8'], [1, '#3a4170']]); ctx.fill(shape);
  ctx.fillStyle = K.lin(ctx, 0, y - 52, 0, y + 52, [[0, '#9aa3c4'], [.4, '#6e779c'], [1, '#2e3462']]); ctx.fill(head);
  ctx.strokeStyle = rgba('#20264e', .6); ctx.lineWidth = 2; for (let x = x0 + 190; x < x1 - 8; x += 13) { ctx.beginPath(); ctx.moveTo(x, y - h / 2 + 2); ctx.lineTo(x + 8, y + h / 2 - 2); ctx.stroke(); }   // the thread
  // rust: seeded spots that grow with `rust`, pitted, clipped to the metal
  const r = prng(seed); ctx.save(); const both = new Path2D(); both.addPath(shape); both.addPath(head); ctx.clip(both);
  for (let i = 0; i < 26; i++) {
    const sx = lerp(hx, x1, r()), sy = y + (r() - .5) * 90, st = r() * .7, R0 = 16 + r() * 46, k = sineIO(span(rust, st, st + .45)); if (k <= 0) continue;
    const rr = R0 * k; ctx.fillStyle = K.rad(ctx, sx, sy, rr, [[0, AMBER.deep], [.55, mixHex(AMBER.shade, AMBER.deep, .4)], [1, rgba(AMBER.shade, 0)]]); ctx.beginPath(); ctx.ellipse(sx, sy, rr * 1.4, rr, r() * 3, 0, 7); ctx.fill();
    for (let j = 0; j < 5; j++) { ctx.fillStyle = rgba(j % 2 ? AMBER.base : '#2a1408', .45 * k); ctx.beginPath(); ctx.arc(sx + (r() - .5) * rr * 1.6, sy + (r() - .5) * rr, 1.5 + r() * 3, 0, 7); ctx.fill(); }
  }
  ctx.restore();
  // flakes that crumble off and drift down (the one ambient motion of the shot)
  const rf = prng(seed + 7); for (let i = 0; i < 14; i++) { const fx = lerp(x0, x1, rf()), ph = (t * .18 + rf()) % 1, on = clamp((rust - .25) * 2); if (on <= 0) continue; const fy = y + 20 + ph * 260, k = Math.sin(Math.PI * ph) * on;
    ctx.fillStyle = rgba(AMBER.shade, .7 * k); ctx.save(); ctx.translate(fx + Math.sin(t + i) * 10, fy); ctx.rotate(t * (.5 + rf()) + i); ctx.fillRect(-3, -2, 6, 4); ctx.restore(); }
}
// the tear carrier: a jagged rip from top to bottom through the bolt; both halves of A fall away, B lies under it
const TEAR = (() => { const r = prng(77), pts = []; for (let i = 0; i <= 22; i++) { const v = i / 22; pts.push([lerp(1010, 905, v) + (i % 2 ? 1 : -1) * (6 + r() * 18), lerp(-40, H + 40, v)]); } return pts; })();
function tear(ctx, u, dA, dB) {
  dB(ctx);
  const open = smooth(span(u, 0, .28)), fly = expoIn(span(u, .22, 1)), d = 26 * open + 1500 * fly;
  for (const sd of [-1, 1]) {
    const p = new Path2D(); const xs = sd < 0 ? -W : W * 2; p.moveTo(xs, -H); for (const q of TEAR) p.lineTo(q[0], q[1]); p.lineTo(xs, H * 2); p.closePath();
    const cx = sd < 0 ? 480 : 1440, rot = sd * (.04 * open + .22 * fly);
    ctx.save(); ctx.translate(sd * d, (sd < 0 ? -.12 : .1) * d); ctx.translate(cx, 540); ctx.rotate(rot); ctx.translate(-cx, -540);
    ctx.save(); ctx.translate(14, 20); ctx.fillStyle = rgba('#02040f', .5 * (1 - fly)); ctx.fill(p); ctx.restore();
    ctx.save(); ctx.clip(p); dA(ctx); ctx.restore();
    ctx.strokeStyle = K.PAPER.lit; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.beginPath(); TEAR.forEach((q, i) => (i ? ctx.lineTo(q[0] + sd * 3, q[1]) : ctx.moveTo(q[0] + sd * 3, q[1]))); ctx.stroke();   // torn paper fibre
    ctx.restore();
  }
}

export default async function c07(Tm, R) {
  const G = (ph, after, fb) => { try { return Tm.G(ph, 0, after); } catch { return fb; } };
  // ================================================================ S1 RUST (hard cut) · SLOW IT DOWN · the picture tears
  const r1 = R['3.01'], r2 = R['3.02'], r3 = R['3.03'], r4 = R['3.04'];
  const tWrong = G('wrong', r3 - .2, r4 - .6), tSlow = G('slow it down', r2 - .2, r2 + 3);
  const S1 = { id: '3.01', pre: (R2, T) => R2['3.01'] - T.MR(2), out: { k: 'fn', lead: Math.max(.3, r4 - tWrong + .05), dur: 1.45, fn: (ctx, u, dA, dB) => tear(ctx, u, dA, dB) },
    draw(ctx, t, s) {
      const pic = sineIO(span(t, r3 - .1, r3 + 1.3)), push = sineIO(span(t, s.a, r3 + .2));
      // around the picture: the dark table (only seen once the camera pulls back)
      K.night(ctx, t, { glow: [960, 540, 1000, .3], col: '#2a3270', stars: 0 });
      ctx.save(); const z = lerp(1 + .2 * push, .8, pic); ctx.translate(960, 540); ctx.rotate(-.018 * pic); ctx.scale(z, z); ctx.translate(-960, -540);
      if (pic > 0) { ctx.fillStyle = rgba('#02040f', .55 * pic); ctx.fillRect(18, 30, W, H); ctx.fillStyle = K.PAPER.lit; ctx.fillRect(-34, -34, W + 68, H + 68); }   // the paper margin of the print
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#121633'], [1, '#07091c']]); ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = K.rad(ctx, 980, 520, 760, [[0, rgba('#5a5f8a', .35)], [1, rgba('#5a5f8a', 0)]]); ctx.fillRect(0, 0, W, H);
      const rust = lerp(.08, .62, sineIO(span(t, r1 - .2, tSlow))) + .12 * span(t, tSlow, r3 + 2);   // fast, then the brake: still growing, slower
      bolt(ctx, t, rust);
      caps(ctx, 'RUST', 960, 430, span(t, s.w('rust', 0, r1 + 1.2) - .1, s.w('rust', 0, r1 + 1.2) + .4) * (1 - span(t, r2, r2 + .4)), { size: 30, col: AMBER.lit, align: 'center', spacing: .4 });
      // 3.02 the wear bar under the bolt: it only fills; a gold brake grips its front and slows it
      const wb = span(t, r2 - .1, r2 + .5); if (wb > 0) {
        const bx = 700, bw = 520, by = 690, f = clamp(rust / .74), fx = bx + bw * f, br = span(t, tSlow - .2, tSlow + .3);
        ctx.save(); ctx.globalAlpha *= wb;
        ctx.fillStyle = rgba('#8fa3e0', .22); ctx.beginPath(); ctx.roundRect(bx, by - 7, bw, 14, 7); ctx.fill();
        ctx.fillStyle = K.lin(ctx, bx, 0, fx, 0, [[0, AMBER.deep], [1, AMBER.shade]]); ctx.beginPath(); ctx.roundRect(bx, by - 7, Math.max(14, bw * f), 14, 7); ctx.fill();
        caps(ctx, 'WEAR', bx, by - 26, 1, { size: 18, col: '#a9b2d8', spacing: .3 });
        const chev = lerp(3, 1, br); for (let i = 0; i < Math.round(chev); i++) caps(ctx, '›', fx + 14 + i * 14, by + 9, 1, { size: 26, col: AMBER.lit });
        if (br > 0) { const e = back(br); ctx.fillStyle = GOLD.lit; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.roundRect(fx + 6 - 5, by + sd * (24 - 10 * e) - (sd < 0 ? 16 : 0), 10, 16, 3); ctx.fill(); } halo(ctx, fx + 6, by, 30, .5 * br, GOLD.base, GOLD.core); }
        ctx.restore();
      }
      K.echo(ctx, t, r1 + .15, r2, 'Aging as rust', 'WHAT WE TEND TO PICTURE', { y: 330 });
      ctx.restore(); ctx.restore();
      // motion critic 24.12.: drawn in screen space; inside the camera truck it slid off the left edge (x0 ≈ -59)
      K.echo(ctx, t, r2 + .1, r3 + .1, ['Worn out', 'stays worn out'], 'AT BEST: SLOW IT DOWN', { y: 380, size: 84 });
      // 3.03 outside the print: MAY BE WRONG
      K.echo(ctx, t, r3 + .3, s.b + .6, 'May be wrong', 'FOR A LARGE PART OF AGING', { y: 330, x: 240 });
    } };

  // ================================================================ S4 THE SAME BOOK · YOUR DNA · IDENTICAL COPIES · DIFFERENT PAGES
  // world = the reading room at (1230, 540) r 300 (= S7's cell × 2/3); the camera maps world point f → screen point p at zoom z
  const r5 = R['3.05'], r6 = R['3.06'], r7 = R['3.07'], r8 = R['3.08'];
  const WC = [1230, 540, 300], KW = 300 / 450, SPINE = WC[1] + (ROOM.by - ROOM.cy) * KW, FAN = ROOM.bs * KW, COVER = 150;
  const SK = [1380, 620], ZS = 230 / 300, NV = [690, 560, 175];   // the skin cell on screen at 3.06 (r 230) · the nerve cell
  const camAt = (t, s) => {   // keyframes: start · pull back (the same book everywhere) · push to the cover · the room becomes the skin cell
    const tSame = s.w('same book', 0, r4 + 1.3);
    const k1 = quartIO(span(t, tSame - .5, tSame + 1.4)), k2 = quartIO(span(t, r5 - .45, r5 + .9)), k3 = quartIO(span(t, r6 - .2, r6 + 1.3));
    let z = lerp(1, .52, k1), fx = WC[0], fy = WC[1], px = WC[0], py = WC[1];
    z = lerp(z, 2.15, k2); fy = lerp(fy, SPINE - COVER * .5, k2); py = lerp(py, 520, k2); px = lerp(px, 1260, k2);
    z = lerp(z, ZS, k3); fy = lerp(fy, WC[1], k3); px = lerp(px, SK[0], k3); py = lerp(py, SK[1], k3);
    return { z, fx, fy, px, py };
  };
  const tissue = (() => { const r = prng(404), out = []; for (let j = -3; j <= 3; j++) for (let i = -4; i <= 3; i++) { if (!i && !j) continue; const x = WC[0] + i * 640 + (j % 2 ? 320 : 0) + (r() - .5) * 60, y = WC[1] + j * 560 + (r() - .5) * 60; out.push([x, y, 255 + r() * 45, Math.hypot(i, j), Math.floor(r() * 99)]); } return out; })();
  const S4 = { id: '3.04', pre: 0, out: { k: 'portal', lead: .35, dur: 1.2, ease: sineIO, fadeFrom: .2, fadeTo: .7, win: (() => { const k = 230 / 450; return [SK[0] - ROOM.cx * k, SK[1] - ROOM.cy * k, W * k, H * k]; })() },
    draw(ctx, t, s) {
      const c = camAt(t, s), tSame = s.w('same book', 0, r4 + 1.3), clone = span(t, r6 - .1, r6 + 1.2), opn = sineIO(span(t, r7 + .1, r7 + 1.3));
      K.night(ctx, t, { glow: [1150, 540, 1000, .38], col: '#34449e', stars: 26, seed: 304 });
      ctx.save(); ctx.translate(c.px, c.py); ctx.scale(c.z, c.z); ctx.translate(-c.fx, -c.fy);
      // the tissue: the same closed book glows in every cell (cloned outward from the centre, staggered by distance)
      const tu = (1 - span(t, r5 - .3, r5 + .5));
      if (tu > 0) for (const [x, y, rr, d, sd] of tissue) { const k = span(t, tSame - .45 + d * .1, tSame + .35 + d * .1) * tu; if (k <= 0) continue;
        roomCell(ctx, t, x, y, rr, { u: k, seed: sd, shelves: .7, glow: .55 }); lectern(ctx, x, y + rr * .51, FAN * rr / 300, k); K.bookCover(ctx, t, x, y + rr * .51, COVER * rr / 300, { u: k, title: 'YOUR DNA', lit: .7 }); }
      roomCell(ctx, t, WC[0], WC[1], WC[2], { u: span(t, s.a - .4, s.a + .5) });
      lectern(ctx, WC[0], SPINE, FAN, 1);
      // the book: closed (cover YOUR DNA) until 3.07, then the cover swings open and the leaves fan out between the boards
      if (opn < 1) K.bookCover(ctx, t, WC[0], SPINE, COVER, { u: span(t, s.a - .2, s.a + .6), title: 'YOUR DNA', title2: span(t, r5 - .2, r5 + .5) > 0 ? 'EVERY CELL · THE SAME' : '', lit: .5 + .5 * span(t, r5 - .2, r5 + .4), open: opn * 1.4, a: 1 });
      if (opn > 0) K.book(ctx, t, WC[0], SPINE, FAN, { boards: 1, n: 11, u: opn, open: (i) => OPEN0[i], text: 1, ribbon: { at: 5, slip: 0 } });
      ctx.restore();
      // 3.06 the copy: a second closed book flies out of the skin cell's book along an arc into a nerve cell (cloning)
      if (clone > 0) {
        const nu = sineIO(clone), bx0 = SK[0], by0 = SK[1] + (SPINE - WC[1]) * ZS, bx1 = NV[0], by1 = NV[1] + (SPINE - WC[1]) * (NV[2] / 300);
        roomCell(ctx, t, NV[0], NV[1], NV[2], { kind: 'nerve', u: span(t, r6 + .1, r6 + 1.1), seed: 9 });
        const bx = lerp(bx0, bx1, nu), by = lerp(by0, by1, nu) - Math.sin(Math.PI * nu) * 160, sc = lerp(ZS, NV[2] / 300, nu);
        if (clone > .02) { lectern(ctx, bx1, by1, FAN * NV[2] / 300, span(clone, .6, 1)); if (opn < 1) K.bookCover(ctx, t, bx, by, COVER * sc, { u: span(clone, 0, .3), title: 'YOUR DNA', lit: .7, open: opn * 1.4 }); }
        if (opn > 0) K.book(ctx, t, bx1, by1, FAN * NV[2] / 300, { boards: 1, n: 11, u: opn, open: (i) => NERVE_OPEN[i], text: 1, ribbon: { at: 2, slip: 0 } });
        caps(ctx, 'NERVE CELL', NV[0], 822, span(t, r6 + .6, r6 + 1.2), { size: 20, col: '#c3cdff', align: 'center', spacing: .24 });
        caps(ctx, 'SKIN CELL', SK[0], 822, span(t, r6 + .7, r6 + 1.3), { size: 20, col: AMBER.lit, align: 'center', spacing: .24 });
        caps(ctx, '=', (NV[0] + SK[0]) / 2 + 20, 600, span(t, s.w('identical', 0, r6 + 1.5) - .1, s.w('identical', 0, r6 + 1.5) + .3) * (1 - opn), { size: 64, col: GOLD.lit, align: 'center' });
      }
      // left: dim the tissue behind the words (the left column is the text column)
      if (tu > 0) { ctx.fillStyle = K.lin(ctx, 0, 0, 900, 0, [[0, rgba(K.NIGHT.top, .72 * tu * span(t, tSame - .4, tSame + .6))], [1, rgba(K.NIGHT.top, 0)]]); ctx.fillRect(-W, -H, W + 900, H * 3); }
      K.echo(ctx, t, tSame - .1, r5, 'The same book', 'IN EVERY CELL OF YOUR BODY');
      K.echo(ctx, t, s.w('dna', 0, r5 + .6), r6, 'Your DNA', 'THE BOOK', { warm: .8 });
      K.echo(ctx, t, s.w('identical', 0, r6 + 1.5) - .15, r7, 'Identical copies', 'A NERVE CELL · A SKIN CELL', { y: 270, size: 80 });
      K.echo(ctx, t, s.w('which pages', 0, r7 + 1.6) - .2, s.b + .3, 'Different pages open', 'THAT IS WHAT MAKES THEM DIFFERENT', { y: 270, size: 80 });
    } };

  // ================================================================ S7 THE MARKS DRIFT · THE CELL LOST ITS PLACE (3.08–3.13)
  const t9 = R['3.09'], t10 = R['3.10'], t11 = R['3.11'], t12 = R['3.12'], t13 = R['3.13'], t14 = R['3.14'];
  const { bx: BX, by: BY, bs: BS } = ROOM;
  const state7 = (t, tHold, tPress) => {   // the leaves, clips, weights and ribbon at time t (S14 starts from its end state)
    const fall = sineIO(span(t, t10 + .1, t10 + 1.1)), shut = sineIO(span(t, t11 + .1, t11 + 1.1)), slip = sineIO(span(t, t13 - .3, t13 + 1.1));
    return { fall, shut, slip,
      open: (i) => (i === 2 ? fall : i === 5 ? 1 - shut : OPEN0[i]),
      clips: CLIPS0.filter((i) => !(i === 5 && shut > .5)), weights: WEIGHTS0.filter((i) => !(i === 2 && fall > .4)).concat(shut > .3 ? [5] : []),
      clipU: (i) => span(t, tHold + i * .06, tHold + .55 + i * .06), weightU: (i) => (i === 5 ? span(t, t11, t11 + .6) : span(t, tPress + i * .05, tPress + .55 + i * .05)),
      ribbon: { at: lerp(5, 7.4, slip), slip } };
  };
  const S7 = { id: '3.08', pre: 0, out: { k: 'fn', lead: .45, dur: 1.35, fn: (ctx, u, dA, dB) => K.pullRound(ctx, u, [ROOM.cx, ROOM.cy, 120], dA, dB, { from: [ROOM.cx, ROOM.cy, ROOM.r], fadeFrom: .5, fadeTo: .9 }) },
    draw(ctx, t, s) {
      const tHold = s.w('hold', 0, r8 + 1.2), tPress = s.w('press', 0, r8 + 2.6);
      const z = 1 + .16 * sineIO(span(t, t9 - .2, t9 + 2.2)) - .16 * sineIO(span(t, t12 - .2, t12 + 1.4));
      K.night(ctx, t, { glow: [BX, 520, 900, .4], col: '#3a4aa8', stars: 20, seed: 38 });
      ctx.save(); K.zoomAt(ctx, z, BX, 560);
      roomCell(ctx, t, BX, 560, 450, {});
      const st = state7(t, tHold, tPress);
      cellBook(ctx, t, BX, BY, BS, { open: st.open, wrong: st.fall > .1 ? [2] : [], clips: st.clips, weights: st.weights, clipU: st.clipU, weightU: st.weightU, ribbon: st.ribbon });
      ribbonGhost(ctx, t, BX, BY, BS, 5, .7 * span(t, t13 + .4, t13 + 1) * (1 - span(t, s.b - .3, s.b)));
      ctx.restore();
      K.echo(ctx, t, tHold - .2, t9, 'Chemical marks', 'HOLD PAGES OPEN · PRESS OTHERS SHUT');
      K.echo(ctx, t, t10 + .15, t11, 'Falls open', 'A PAGE THAT SHOULD STAY CLOSED');
      K.echo(ctx, t, t11 + .15, t12, 'Pressed shut', 'A PAGE THE CELL NEEDS');
      K.echo(ctx, t, t12 + .2, t13, 'The book is fine', 'NOTHING TORN · NOTHING MISSING');
      K.echo(ctx, t, s.w('lost its place', 0, t13 + .9) - .1, s.b + .5, 'Lost its place', 'THE BOOKMARK SLIPPED', { warm: .85 });
      // 3.09: AGE rolls 20 → 60 (the drift); it fades when the page falls open
      const au = span(t, t9 - .1, t9 + .4) * (1 - span(t, t10 - .2, t10 + .3));
      K.ageStamp(ctx, t, 110, 742, { u: au, from: 20, to: 60, k: span(t, t9 + .1, t10 - .2), size: 150 });
      caps(ctx, 'THE MARKS DRIFT', 114, 806, au, { size: 26, col: GOLD.lit, spacing: .2 });
    } };

  // ================================================================ S14 THEY REMEMBERED · NOTHING TORN OUT · ONLY MISFILED (R)
  const t15 = R['3.15'], t16 = R['3.16'];
  const DISC = [1230, 560, 420], CELLS = [[1230, 560, 120, 5], [1032, 418, 98, 11], [1418, 404, 104, 12], [1468, 650, 96, 13], [1222, 812, 92, 14], [990, 690, 100, 15], [1290, 262, 70, 16], [1560, 840, 64, 17], [890, 250, 60, 18]];
  const kC = 120 / 450, bC = [ROOM.bx, ROOM.cy + (ROOM.by - ROOM.cy) * kC], sC = ROOM.bs * kC;   // the central cell's book in disc space
  const ZIN = 3.1, FOC = [1230, 600];
  const cam14 = (t) => { const k = quartIO(span(t, t15 - .35, t15 + 1.1)); return { z: lerp(1, ZIN, k), k }; };
  const endCell = [FOC[0] + (CELLS[0][0] - FOC[0]) * ZIN, FOC[1] + (CELLS[0][1] - FOC[1]) * ZIN, CELLS[0][2] * ZIN];
  const S14 = { id: '3.14', pre: 0, out: { k: 'fn', lead: .4, dur: 1.5, fn: (ctx, u, dA, dB) => K.pullRound(ctx, u, MOUSE_SPOT, dA, dB, { from: endCell, fadeFrom: .6, fadeTo: .95 }) },
    draw(ctx, t, s) {
      const c = cam14(t), tRem = s.w('remember', 0, t14 + 1.4);
      K.night(ctx, t, { glow: [1230, 540, 900, .3], col: '#2c3a8e', stars: 18, seed: 314 });
      ctx.save(); K.zoomAt(ctx, c.z, FOC[0], FOC[1]);
      // the round microscope disc of the hook: warm field, dark lens ring
      const [dx, dy, dr] = DISC;
      ctx.fillStyle = K.rad(ctx, dx - 80, dy - 90, dr * 1.1, [[0, rgba(AMBER.lit, .2)], [.7, rgba(AMBER.base, .09)], [1, rgba('#1a2460', .5)]]); ctx.beginPath(); ctx.arc(dx, dy, dr, 0, 7); ctx.fill();
      ctx.strokeStyle = '#0a0f34'; ctx.lineWidth = 46; ctx.beginPath(); ctx.arc(dx, dy, dr + 23, 0, 7); ctx.stroke();
      ctx.strokeStyle = rgba(GOLD.shade, .7); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(dx, dy, dr + 2, 0, 7); ctx.stroke(); ctx.strokeStyle = rgba(GOLD.lit, .25); ctx.beginPath(); ctx.arc(dx, dy, dr + 44, 0, 7); ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.arc(dx, dy, dr, 0, 7); ctx.clip();
      CELLS.forEach(([x, y, r, sd], i) => {
        const rem = sineIO(span(t, tRem - .5 + i * .16, tRem + .3 + i * .16)), centre = i === 0;
        roomCell(ctx, t, x, y, r, { seed: sd, glow: .5 + .5 * rem, shelves: centre ? 1 : .6 });
        if (rem > 0 && !centre) halo(ctx, x, y, r * 1.2, .35 * rem * (1 - c.k), GOLD.base, GOLD.core);
        const bx = x, by = y + (ROOM.by - ROOM.cy) * r / 450, bs = ROOM.bs * r / 450;
        if (centre) {
          // the central cell continues S7's end state; 3.16 R: everything slides back
          const back16 = sineIO(span(t, t16 + .05, t16 + 1.35)), fall = 1 - back16, shut = 1 - back16, at = lerp(7.4, 5, back16);
          cellBook(ctx, t, bx, by, bs, { open: (j) => (j === 2 ? fall : j === 5 ? 1 - shut : OPEN0[j]), wrong: fall > .1 ? [2] : [], lit: .6 + .4 * rem,
            clips: CLIPS0.filter((j) => !(j === 5 && back16 < .5)), weights: WEIGHTS0.filter((j) => !(j === 2 && back16 < .6)).concat(back16 < .7 ? [5] : []),
            clipU: (j) => (j === 5 ? span(back16, .5, 1) : 1), weightU: (j) => (j === 2 ? span(back16, .6, 1) : 1), ribbon: { at, slip: 1 - back16 } });
          if (back16 > 0 && back16 < 1) for (let g = 1; g <= 3; g++) ribbonGhost(ctx, t, bx, by, bs, lerp(7.4, 5, clamp(back16 - g * .08)), .3 * (1 - back16) * (1 - g * .25));   // the R trail
          const ru = span(t, t16 + .2, t16 + .6) * (1 - span(t, s.b - .2, s.b + .2)); if (ru > 0) { const ang = lerp(-1.32, 1.32, at / 10); K.T(ctx, '‹‹', bx + Math.sin(ang) * bs * 1.06 + 14, by - Math.cos(ang) * bs * 1.06, { size: 34, col: AMBER.lit, a: ru, align: 'center' }); }
        } else K.miniBook(ctx, t, bx, by, bs * .8, { open: (j) => [1, 0, 1, 1, 0, 1, 0][j], lit: .4 + .6 * rem, text: 0 });
      });
      ctx.restore(); ctx.restore();
      // motion critic 24.12.: zoomed in, the neighbouring rooms' bright fans crowded the frame around the one book that matters;
      // they sink into the night (a soft vignette around the central room) and the text side darkens a little more
      if (c.k > 0) { const [ex, ey, er] = endCell; ctx.fillStyle = K.rad(ctx, ex, ey, er * 1.75, [[0, rgba(K.NIGHT.top, 0)], [.6, rgba(K.NIGHT.top, 0)], [1, rgba(K.NIGHT.top, .72 * c.k)]]); ctx.fillRect(-W, -H, W * 3, H * 3); }
      ctx.fillStyle = K.lin(ctx, 0, 0, 980, 0, [[0, rgba(K.NIGHT.top, .82 * c.k)], [1, rgba(K.NIGHT.top, 0)]]); ctx.fillRect(-W, -H, W + 980, H * 3);
      K.echo(ctx, t, tRem - .3, t15, 'They could remember', 'THE SKIN CELLS FROM THE DISH');
      K.echo(ctx, t, s.w('torn out', 0, t15 + 1) - .2, t16, 'Nothing torn out', 'EVERY PAGE STILL THERE');
      K.echo(ctx, t, s.w('misfiled', 0, t16 + 1.2) - .1, s.b + .5, 'Only misfiled', 'BACK IN PLACE', { warm: .85 });
    } };
  return [S1, S4, S7, S14];
}
