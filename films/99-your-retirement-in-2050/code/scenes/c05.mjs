// Film 99 · c05 (2.25–3.11, B2): PIECE 3 → THE SEAL → THE BATH → THE CARE HOME → MACHINES LIFT · PEOPLE GIVE TIME → THE PARK.
// One image field: the disc that fills the hollow wedge → its slice → the round seal on the envelope → half a circle → the bath (MR2 on the
// tub rim, y 640) → the care-home corridor (handrail y 640) → the dividing line → the leitbild park (subscribe 1).
// S_A '2.25' THE SLICE (2.25–2.35, one shot): frame 0 = the hollow wedge of c04 (K.SEAM_WEDGE, dashed gold); the machine-economy disc grows
//    behind it and the gold slice fills it (PIECE 3 OF 3 · something that grows); GPIF / CalPERS vaults take thin slices; Canada: workers'
//    and teachers' pension vaults pour coins into a data center and an unnamed lab on the disc's rim; the disc grows, the slice with it; an
//    open lock hangs beside it and falls at the crash; the disc shrinks (steel, no red); its light reaches a few figures of a crowd; the
//    pieces 1 + 2 fly out of the HUD pieces bar, the slice lifts out, the three become one round seal (each part lights on its word); the
//    seal presses onto the envelope (WOW: "good"); the envelope is the left half of a circle (MONEY), the right half is empty.
//                                                     carrier: the empty right half opens and the bathroom lies inside it →
// S_B '2.36' THE BATH (2.36–2.38): morning sun, you (yellow robe, white bun) on the tub rim, your cane against the tub; you try to stand and
//    sit back; WHO HELPS YOU THEN? (the empty doorway); a care machine rolls into the doorway, a question mark. MR2: hard cut on the rim (y 640).
// S_C '3.01' THE CARE HOME (3.01–3.11, interrupted by C2 Wright): corridor in Japan, handrail y 640, three care machines; name card JAMES
//    WRIGHT, a 16:9 frame → C2 opens out of it and pulls back into it; MORE WORK, NOT LESS (a carer plugs in a machine, another carries its
//    cable); the machines go into crates: KEPT: NONE; the camera pans along the rail to OTHER HOMES (sensors, a lift aid, a ledger machine,
//    the staff row grows: STAFF NUMBERS GREW); the lift aid's mast becomes the gold dividing line: LIFT · CARRY · KEEP THE RECORDS; the
//    right half opens into the leitbild park, the hour ring round the pair: PEOPLE GIVE TIME (WOW); the line dissolves into the path; the
//    park wide with many pairs (subscribe 1); a lamp by the path lights: SUBSCRIBE.
//                                                     carrier: the lamp's glow → the lamp of the armchair room (c06, circleMatch).
import * as K from '../lib/f99_kit.mjs';
import * as B from '../lib/f99_b2.mjs';
import { openFn, clipShot, cont } from './clips99.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, back, big, caps, capsW, measure, drift, prng, halo, lin, rad, T,
  GOLD, CYAN, STEEL, NIGHT, SUN, VIOLET, COLD, PAPER, INK, ROOM, SEAM_WEDGE, PARK } = K;
const PI = Math.PI;
export const FRAME_C2 = [1040, 190, 560];      // the 16:9 frame C2 opens out of / pulls back into (screen space)
export const C06_LAMP = [1415, 352, 40];       // the armchair room's lamp (c06 3.12 starts on it)
// piecewise glide: keys [[t, [values], d, ease]] — from t over d glide to values (the first key = the start values)
const track = (keys) => (t) => { let v = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [t1, v1, d = .9, ez = sineIO] = keys[i], e = ez(span(t, t1, t1 + d)); if (e <= 0) break; v = v.map((x, j) => lerp(x, v1[j], e)); } return v; };
const qb = (p0, c, p1, u) => [(1 - u) ** 2 * p0[0] + 2 * (1 - u) * u * c[0] + u * u * p1[0], (1 - u) ** 2 * p0[1] + 2 * (1 - u) * u * c[1] + u * u * p1[1]];

export default async function c05(Tm, R) {
  const memo = new Map(), Wd = (ph, row, nth = 0) => { const k = ph + '|' + row + '|' + nth; if (!memo.has(k)) memo.set(k, Tm.G(ph, nth, R[row] - .25)); return memo.get(k); };
  const MR2 = Tm.MR(2);

  // ======================================================================= S_A · the slice → the seal → the envelope → half a circle
  const tw = {
    missing: Wd('missing', '2.25'), something: Wd('something', '2.25'), that: Wd('that', '2.25'), grows: Wd('grows', '2.25'),
    already: Wd('already', '2.26'), buying: Wd('buying', '2.26'),
    teachers: Wd('teachers', '2.27'), workers: Wd('workers', '2.27'), funding: Wd('funding', '2.27'), data: Wd('data', '2.27'), buying2: Wd('buying', '2.27'), lab: Wd('lab', '2.27'),
    grow: Wd('grow', '2.28'), sgrows: Wd('grows', '2.28'), nothing: Wd('nothing', '2.29'), locks: Wd('locks', '2.29'), crash: Wd('crash', '2.30'), shrink: Wd('shrink', '2.30'),
    reach: Wd('reach', '2.31'), everyone0: Wd('everyone', '2.31'), pieces: Wd('pieces', '2.32'), together: Wd('together', '2.32'),
    everyone: Wd('everyone', '2.33'), fixed: Wd('fixed', '2.33'), share: Wd('share', '2.33'), something2: Wd('something', '2.33'), grows2: Wd('grows', '2.33'),
    thats: Wd("That's", '2.34'), pension: Wd('pension', '2.34'), of: Wd('of', '2.34'), good: Wd('good', '2.34'), y2050: Wd('2050', '2.34'),
    money: Wd('money', '2.35'), half: Wd('half', '2.35'), old: Wd('old', '2.35'), age: Wd('age', '2.35'),
  };
  const r25 = R['2.25'], r26 = R['2.26'], r27 = R['2.27'], r28 = R['2.28'], r31 = R['2.31'], r32 = R['2.32'], r34 = R['2.34'], r35 = R['2.35'];
  const SW = SEAM_WEDGE, A0 = SW.a0, A1 = SW.a1;
  // the disc: [x, y, r, rot, alpha]
  const disc = track([[0, [960, 500, 260, 0, 1]], [r26 - .45, [960, 470, 190, 0, 1], 1.4], [r27 - .3, [960, 615, 222, 0, 1], 1.1], [tw.grow - .35, [960, 540, 290, 0, 1], 1.1, expoOut],
    [tw.crash, [960, 548, 205, 0, 1], .75, expoOut], [r31 - .35, [960, 330, 165, PI, 1], 1.3], [tw.pieces - .1, [960, 400, 120, PI, 0], .65]]);
  const grow0 = (t) => .3 + .7 * expoOut(span(t, tw.missing - .08, tw.something - .05));
  const fill = (t) => expoOut(span(t, tw.something - .12, tw.grows + .45));
  // the seal: centre + radius ([x, y, R]) before it lands; the envelope [x, y, w]
  const env = track([[0, [960, 1320, 560]], [r34 - .25, [960, 690, 560], 1.15, expoOut], [r35 - .15, [800, 540, 300], 1.1]]);
  const landT = tw.good;
  const sealAt = (t) => { const e = env(t), tgt = [e[0], e[1] + e[2] * .062 - 3, e[2] * .118];
    const u = span(t, tw.thats - .05, landT), ant = Math.sin(PI * span(t, tw.thats - .3, tw.thats + .05)) * -10;
    if (u <= 0) return [960, 470 + ant + drift(t, 3, 2), 210];
    const k = u < 1 ? expoIn(u) * .35 + sineIO(u) * .65 : 1; return [lerp(960, tgt[0], k), lerp(470, tgt[1], k), lerp(210, tgt[2], k)]; };
  const HUDP = [[1744, 166], [1774, 166]], CENT = [[860, 412], [960, 586]];

  function vaultsGC(ctx, t) {   // 2.26: GPIF + CalPERS each take a thin slice
    const u = span(t, r26 + .05, r26 + .95), out = span(t, r27 - .35, r27 + .5); if (u <= 0 || out >= 1) return;
    const op = sineIO(span(t, tw.already - .1, tw.buying + .6)), d = disc(t);
    [[470, 'JAPAN · GPIF', -1, PI - .32], [1450, 'CALIFORNIA · CALPERS', 1, .08]].forEach(([vx, lab, s, qa], i) => {
      const x = vx + s * expoIn(out) * 520, y = 500 + (1 - expoOut(u)) * 320, a = clamp(u * 2) * (1 - out);
      const th = span(t, tw.buying - .15 + i * .18, tw.buying + .55 + i * .18);
      if (th > 0 && out < 1) {   // the thread from the thin wedge to the vault, the wedge lit on the disc
        const q = qa + .12, px = d[0] + Math.cos(q) * d[2] * .9, py = d[1] + Math.sin(q) * d[2] * .9;
        ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rgba(GOLD.lit, .85 * th); ctx.beginPath(); ctx.moveTo(d[0], d[1]); ctx.arc(d[0], d[1], d[2], qa, qa + .24); ctx.closePath(); ctx.fill();
        ctx.setLineDash([6, 6]); ctx.strokeStyle = rgba(GOLD.lit, .7 * th); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo((px + x) / 2, py - 120, x - s * 60, y - 40); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
      K.vault(ctx, x, y, 118, t, { open: op, glow: span(t, tw.already - .5, tw.already), label: lab, a, inside: (cx, xx, yy, r) => K.slice(cx, xx - r * .25, yy + r * .45, r * .9, -1.75, -1.35, t, { glow: .4 }) });
    });
    B.capsIn(ctx, 'ALREADY BUYING IT', 960, 790, t, tw.already, r27 - .2, { size: 24, col: GOLD.lit });
  }
  function building(ctx, d, q, kind, u, t) {   // a building standing radially on the disc rim at angle q
    if (u <= 0) return; const s = d[2] / 222, e = expoOut(u);
    ctx.save(); ctx.translate(d[0] + Math.cos(q) * d[2] * .985, d[1] + Math.sin(q) * d[2] * .985); ctx.rotate(q + PI / 2); ctx.scale(s * e, s * e); ctx.globalAlpha *= clamp(u * 3);
    const body = mixHex(NIGHT.d, COLD.deep, .5);
    if (kind === 'dc') {   // a data center under construction: blocks, a crane
      for (let i = 0; i < 4; i++) { const bh = i === 3 ? 38 * clamp(u * 1.5 - .3) : 52; ctx.fillStyle = lin(ctx, 0, -bh, 0, 0, [[0, mixHex(body, CYAN.deep, .5)], [1, body]]); ctx.fillRect(-78 + i * 39, -bh, 36, bh); ctx.fillStyle = rgba(CYAN.body, .55 + .3 * Math.sin(t * 2 + i)); for (let k = 0; k < 3; k++) ctx.fillRect(-72 + i * 39 + k * 10, -bh + 10, 5, 3); }
      ctx.fillStyle = mixHex(body, P.night0, .2); ctx.fillRect(66, -128, 5, 128); ctx.fillRect(20, -128, 90, 4); const hk = 30 + 18 * Math.sin(t * .8);
      ctx.fillRect(34, -124, 1.5, hk); ctx.fillStyle = mixHex(CYAN.deep, NIGHT.d, .3); ctx.fillRect(26, -124 + hk, 18, 12); K.machine(ctx, 68, -134, 5, t, { a: .9 });
    } else {   // a lab building WITHOUT a name: a taller block, lit floors, a small mast
      ctx.fillStyle = lin(ctx, -40, 0, 40, 0, [[0, mixHex(body, P.night0, .3)], [1, mixHex(body, CYAN.deep, .45)]]); ctx.fillRect(-40, -112, 80, 112);
      ctx.fillStyle = rgba(CYAN.body, .6); for (let f = 0; f < 6; f++) ctx.fillRect(-32, -102 + f * 17, 64, 4);
      ctx.fillStyle = mixHex(body, P.night0, .2); ctx.fillRect(-2, -140, 4, 28); halo(ctx, 0, -142, 14, .6 + .3 * Math.sin(t * 2.3), CYAN.body, CYAN.core);
    }
    ctx.restore();
  }
  function canada(ctx, t) {   // 2.27
    const out = span(t, r28 - .35, r28 + .6); if (t < r27 - .4 || out >= 1) return; const d = disc(t);
    const qDC = -2.4, qLab = -.3;
    building(ctx, d, qDC, 'dc', span(t, tw.data - .35, tw.data + .5) * (1 - out), t);
    building(ctx, d, qLab, 'lab', span(t, tw.buying2 - .2, tw.buying2 + .6) * (1 - out), t);
    const V = [[350, 640, "WORKERS’ PENSIONS", tw.workers, qDC, tw.funding], [1570, 640, "TEACHERS’ PENSIONS", tw.teachers, qLab, tw.buying2]];
    for (const [vx, vy, lab, tin, q, tf] of V) {
      const u = span(t, tin - .35, tin + .5), y = vy + (1 - expoOut(u)) * 300 + expoIn(out) * 420, a = clamp(u * 2) * (1 - out);
      if (a <= 0) continue;
      K.vault(ctx, vx, y, 102, t, { open: sineIO(span(t, tf - .4, tf + .2)), label: lab, a, inside: (cx, xx, yy, r) => { for (let k = 0; k < 5; k++) K.coin(cx, xx - r * .4 + k * r * .2, yy + r * .35 - (k % 2) * r * .12, r * .11, {}); } });
      const fu = span(t, tf - .1, tf + .4) * (1 - out); if (fu <= 0) continue;   // coins along an arc into the building on the rim
      const bx = d[0] + Math.cos(q) * d[2] * 1.12, by = d[1] + Math.sin(q) * d[2] * 1.12, p0 = [vx, y - 130], c = [(vx + bx) / 2, Math.min(y, by) - 260];
      for (let k = 0; k < 7; k++) { const ph = ((t - tf) * .55 + k / 7) % 1; if (t - tf + k / 7 / .55 < 0) continue; const p = qb(p0, c, [bx, by], sineIO(ph)); K.coin(ctx, p[0], p[1], 10, { a: fu * Math.sin(PI * ph), tilt: .3 }); }
    }
    const cu = span(t, r27 + .05, r27 + .6) * (1 - out);
    if (cu > 0) { caps(ctx, 'CANADIAN PUBLIC PENSIONS', 960, 196, cu, { size: 28, col: P.cream, align: 'center', spacing: .24 }); caps(ctx, 'DATA CENTERS · AN A.I. LAB', 960, 240, span(t, tw.data - .2, tw.data + .3) * (1 - out), { size: 24, col: GOLD.lit, align: 'center', spacing: .24 }); }
    K.source(ctx, 'CP24, 3 JUL 2026 · GOODWIN, 5 SEP 2025', span(t, r27 + .5, r27 + 1.1) * (1 - out));
  }
  function crowd(ctx, t, d) {   // 2.31: the slice's light reaches only a few
    const u = span(t, r31 - .1, r31 + .7) * (1 - span(t, r32 - .1, r32 + .5)); if (u <= 0) return;
    const m = PI / 2 + .45 + (d[3] - PI), ox = d[0] + Math.cos(m) * d[2] * 1.02, oy = d[1] + Math.sin(m) * d[2] * 1.02, bu = span(t, tw.reach - .35, tw.reach + .4);
    const bx = (y) => lerp(ox, ox - 40, (y - oy) / (800 - oy)), bw = (y) => lerp(22, 118, (y - oy) / (800 - oy));
    if (bu > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= u * bu; ctx.fillStyle = lin(ctx, 0, oy, 0, 820, [[0, rgba(GOLD.lit, .32)], [1, rgba(GOLD.lit, .06)]]);
      ctx.beginPath(); ctx.moveTo(ox - 22, oy); ctx.lineTo(ox + 22, oy); ctx.lineTo(bx(820) + bw(820), 820); ctx.lineTo(bx(820) - bw(820), 820); ctx.closePath(); ctx.fill(); ctx.restore(); }
    const rr = prng(905), lit = span(t, tw.everyone0 - .5, tw.everyone0 + .1);
    [[650, 44, 16], [722, 50, 15], [796, 56, 14]].forEach(([y, s, n], row) => { for (let i = 0; i < n; i++) {
      const x = 520 + (i + .5) * 880 / n + (rr() - .5) * 20, yy = y + (1 - expoOut(span(t, r31 - .1 + row * .08 + i * .012, r31 + .6 + row * .08))) * 40;
      const inB = Math.abs(x - bx(y)) < bw(y) * .78, col = inB ? mixHex(mixHex(NIGHT.d, STEEL.shade, .35), GOLD.lit, lit * bu) : mixHex(NIGHT.d, STEEL.shade, .35);
      K.figGlyph(ctx, x, yy + drift(t, 1.2, i + row * 9), s, col, { a: u * (inB ? 1 : .9), elder: (i + row) % 4 === 1 }); } });
  }
  function lockAt(ctx, t, d) {   // 2.29 an open lock hangs beside the slice; it falls at the crash
    const u = span(t, tw.nothing - .2, tw.nothing + .5), fall = span(t, tw.crash - .02, tw.crash + .8); if (u <= 0 || fall >= 1) return;
    const lx = d[0] + d[2] * .98, ly = d[1] - d[2] * .82 + expoIn(fall) * 640, sw = .12 * Math.sin(t * 1.6) + .1 * Math.sin(PI * span(t, tw.locks - .1, tw.locks + .6)) * Math.sin(t * 9) + fall * 1.2;
    ctx.save(); ctx.translate(lx, ly - 70); ctx.rotate(sw); ctx.translate(-lx, -(ly - 70)); ctx.globalAlpha *= 1 - fall * .6;
    ctx.strokeStyle = rgba(STEEL.lit, .25 * (1 - fall)); ctx.setLineDash([3, 6]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(lx, ly - 70); ctx.lineTo(lx, ly - 170); ctx.stroke(); ctx.setLineDash([]);   // nothing holds it
    K.lock(ctx, lx, ly, 86, u, { closed: 0 }); ctx.restore();
  }
  function drawA(ctx, t) {
    K.ground(ctx, t, K.seamGround(t, r25));   // = c04's last picture: the pool comes back up as the disc grows (default glow afterwards)
    const d = disc(t), g = grow0(t), f = fill(t), r = d[2] * (t < r26 ? g : 1), rot = d[3];
    // the disc (its hole stays until the slice has filled the wedge)
    const hole = f < .999 && t < r26;
    if (d[4] > 0 && g > .3001) {
      ctx.save(); ctx.globalAlpha *= d[4];
      const jolt = Math.sin(PI * span(t, tw.crash, tw.crash + .32)) * 9 + (t > tw.crash - .3 && t < tw.crash ? Math.sin(t * 80) * 2.2 * span(t, tw.crash - .3, tw.crash) : 0);
      K.econDisc(ctx, d[0], d[1] + jolt, r, t, { u: t < r26 ? clamp((g - .3) / .7) : 1, spin: rot, cut: hole ? { a0: A0, a1: A1, lift: 0, u: 1e-4 } : undefined });
      vaultsGC(ctx, t);
      const cr = Math.sin(PI * span(t, tw.crash - .02, tw.crash + .38));   // the crash: a steel crack + a cold flash on the rim (no red)
      if (cr > 0) { ctx.save(); ctx.strokeStyle = rgba(STEEL.core, .85 * cr); ctx.lineWidth = 3; ctx.beginPath(); const rr = prng(17); let x = d[0] - r * .9, y = d[1] + jolt - r * .2; ctx.moveTo(x, y); for (let i = 0; i < 9; i++) { x += r * .2; y += (rr() - .45) * r * .28; ctx.lineTo(x, y); } ctx.stroke();
        ctx.strokeStyle = rgba(STEEL.lit, .7 * cr); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(d[0], d[1] + jolt, r * 1.01, 0, 7); ctx.stroke(); ctx.restore(); }
      ctx.restore();
    }
    // the dashed hollow wedge (frame 0 = c04's last picture) until the slice fills it
    if (f < 1 && t < r26) { ctx.save(); ctx.setLineDash([8, 7]); ctx.strokeStyle = rgba(GOLD.lit, .55 * (1 - f)); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(SW.x, SW.y); ctx.arc(SW.x, SW.y, SW.r, A0, A1); ctx.closePath(); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
    // THE SLICE: on the disc, then out of it into the seal (S3)
    const fl0 = tw.pieces - .1, fl1 = tw.together + .75, fu = sineIO(span(t, fl0, fl1)), x3 = span(t, fl1 - .15, fl1 + .35);
    if (f > 0 && x3 < 1) {
      const sg = .55 + .5 * Math.sin(PI * span(t, tw.sgrows - .3, tw.sgrows + 1.0)) + .3 * span(t, tw.grow, tw.grow + .6);
      const sx = lerp(d[0], 960, fu), sy = lerp(d[1], 470, fu) + (t > tw.crash - .3 && t < tw.crash + .32 ? Math.sin(PI * span(t, tw.crash, tw.crash + .32)) * 9 : 0) - Math.sin(PI * fu) * 40;
      const sr = lerp(t < r26 ? SW.r * f : d[2], 210, fu), a0 = lerp(A0 + rot, -PI / 2 + (rot > PI / 2 ? -0 : 0), fu) - (fu > 0 ? 0 : 0), wq = lerp(A1 - A0, 2 * PI / 3, fu);
      const aa0 = lerp(A0 + rot, -PI / 2, fu);
      K.slice(ctx, sx, sy, Math.max(1, sr), aa0, aa0 + wq, t, { glow: Math.min(1, sg), a: 1 - x3 });
    }
    if (t < r26 + .2) {   // chapter card: PIECE 3 OF 3 · something that grows
      const cu = span(t, tw.missing - .1, tw.missing + .5) * (1 - span(t, r26 - .55, r26 - .1));
      if (cu > 0) { K.piece(ctx, 250, 452, 104, t, { tabs: [0, 0, 0, -1], label: '3', u: cu, hot: span(t, tw.grows - .2, tw.grows + .4) });
        caps(ctx, 'PIECE 3 OF 3', 184, 566, cu, { size: 22, col: GOLD.lit, spacing: .3 });
        ctx.save(); ctx.globalAlpha *= 1 - span(t, r26 - .55, r26 - .1); B.sayLine(ctx, t, [['something', tw.something]], 182, 646, 66); B.sayLine(ctx, t, [['that', tw.that], ['grows.', tw.grows, 1]], 182, 716, 66); ctx.restore(); }
    }
    canada(ctx, t);
    if (t > tw.nothing - .3 && t < tw.crash + 1) lockAt(ctx, t, d);
    if (t > r31 - .3 && t < r32 + .6) crowd(ctx, t, d);
    // the pieces 1 + 2 fly out of the HUD pieces bar, then all three become the round seal
    const pf = span(t, tw.pieces - .05, tw.together + .1), mo = sineIO(span(t, tw.together - .05, tw.together + .75));
    if (pf > 0 && mo < 1) [[HUDP[0], [1320, 110], CENT[0], '1', [0, 1, 0, 0]], [HUDP[1], [1560, 720], CENT[1], '2', [0, 1, 0, -1]]].forEach(([p0, c, p1, lab, tabs], i) => {
      const uu = sineIO(span(t, tw.pieces - .05 + i * .12, tw.together + .1 + i * .06)), p = qb([p0[0], p0[1] + 30], c, p1, uu), s = lerp(16, 120, expoOut(uu)) * (1 - .45 * mo);
      ctx.save(); ctx.globalAlpha *= clamp(uu * 6) * (1 - span(mo, .25, .8)); K.piece(ctx, p[0], p[1], s, t, { tabs, label: lab, u: 1, rot: (1 - uu) * (i ? -.6 : .5) }); ctx.restore(); });
    // the envelope (2.34) + the landing (WOW: "good")
    const e = env(t), sl = sealAt(t), lands = t >= landT;
    if (t > r34 - .3) {
      const bq = Math.sin(PI * span(t, landT, landT + .3));
      ctx.save(); ctx.translate(e[0], e[1]); ctx.scale(1 + .015 * bq, 1 - .03 * bq); ctx.translate(-e[0], -e[1]);
      K.envelope(ctx, e[0], e[1], e[2], t, { glow: 0 }); ctx.restore();
      if (lands) { const [sx, sy, sR] = sl; B.SEAL.forEach(([a0, a1], i) => B.sealSector(ctx, sx, sy, sR, a0, a1, t, { lit: .6, gap: 1.2 })); B.sealRim(ctx, sx, sy, sR, t, 1);
        const pr = span(t, landT, landT + .9); if (pr < 1) { ctx.save(); ctx.strokeStyle = rgba(GOLD.core, .75 * (1 - pr)); ctx.lineWidth = 4 * (1 - pr) + 1; ctx.beginPath(); ctx.arc(sx, sy, sR * (1.2 + 3.2 * expoOut(pr)), 0, 7); ctx.stroke(); ctx.restore(); halo(ctx, sx, sy, sR * 4, .55 * (1 - pr), GOLD.lit, GOLD.core); } }
      const so = 1 - span(t, r35 + .1, r35 + .6);
      B.sayLine(ctx, t, [['The', tw.thats + .1], ['pension', tw.pension], ['of', tw.of], ['a', tw.of + .12], ['good', tw.good, 1], ['2050.', tw.y2050]], 960, 236, 74, { align: 'center', out: so });
    }
    if (mo > 0 && !lands) {   // the seal: three sectors (S3 = the slice), its rim — drawn over the rising envelope
      const [sx, sy, sR] = sl, la = clamp((sR - 120) / 60), litT = [tw.everyone, tw.fixed, tw.something2], litE = [tw.everyone + .5, tw.share + .3, tw.grows2 + .3];
      B.SEAL.forEach(([a0, a1, l1, l2], i) => { const a = i === 2 ? clamp(x3 * 1.5) : sineIO(span(mo, .2, .85)), rr = sR * (i === 2 ? 1 : .72 + .28 * mo), lit = .25 + .75 * sineIO(span(t, litT[i] - .15, litE[i]));
        B.sealSector(ctx, sx, sy, rr, a0, a1, t, { lit, a, label: [l1, l2], la: la * span(t, litT[i] - .25, litT[i] + .2) * (i === 2 ? x3 : 1), gap: Math.max(1.5, sR * .02) }); });
      B.sealRim(ctx, sx, sy, sR, t, span(t, tw.together + .35, tw.together + 1.0));
      const fl = Math.sin(PI * span(t, tw.together + .55, tw.together + 1.4)); if (fl > 0) halo(ctx, sx, sy, sR * 2, .5 * fl, GOLD.lit, GOLD.core);
    }
    // 2.35: half a circle — MONEY — and the empty other half
    const cu = span(t, tw.money - .3, tw.money + .7);
    if (cu > 0) { const cx = 960, cy = 540, cr = 300, hu = span(t, tw.half - .25, tw.half + .5);
      ctx.save(); ctx.fillStyle = rgba(GOLD.base, .14 * cu); ctx.beginPath(); ctx.moveTo(cx, cy - cr); ctx.arc(cx, cy, cr, -PI / 2, -PI / 2 - PI * sineIO(cu), true); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, cr, -PI / 2, -PI / 2 - PI * sineIO(cu), true); ctx.stroke();
      ctx.strokeStyle = rgba(GOLD.lit, .55 * hu); ctx.setLineDash([10, 9]); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(cx, cy, cr, -PI / 2, -PI / 2 + PI * sineIO(hu)); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = rgba(GOLD.lit, .5 * cu); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, cy - cr); ctx.lineTo(cx, cy + cr); ctx.stroke(); ctx.restore();
      caps(ctx, 'MONEY', 812, 770, span(t, tw.money - .1, tw.money + .4), { size: 26, col: GOLD.lit, align: 'center', spacing: .3 }); }
  }
  // the empty right half opens: the bathroom lies inside it
  const halfOpen = (ctx, u, dA, dB, t) => {
    const cx = 960, cy = 540, e = quartIO(clamp(u)), z = 1 + .22 * e, r = Math.exp(lerp(Math.log(300), Math.log(2300), quartIO(span(u, .05, .85)))), x0 = lerp(cx, -80, quartIO(span(u, .35, 1)));
    ctx.save(); ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy); dA(ctx); ctx.restore();
    // the bath fades into the empty half over the first 0.22 s (lead pass: it popped in at u = 0, one frame, at 292.57 s)
    const fin = sineIO(span(u, 0, .15));
    ctx.save(); ctx.globalAlpha *= fin; ctx.beginPath(); ctx.rect(x0, -100, W + 200, H + 200); ctx.clip(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip(); dB(ctx); ctx.restore();
    if (e < .97) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .7 * (1 - e) * fin); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r, Math.max(-PI / 2, -PI / 2 - PI * span(u, .35, 1)), PI / 2); ctx.stroke(); ctx.restore(); }
  };
  const S_A = { id: '2.25', out: { k: 'fn', lead: .8, dur: 1.45, fn: halfOpen }, draw: drawA };

  // ======================================================================= S_B · the bath (MR2 on the tub rim, y 640)
  const tb = { other: Wd('other', '2.36'), bath: Wd('bath', '2.36'), alone: Wd('alone', '2.36'), who: Wd('Who', '2.37'), robot: Wd('robot', '2.38') };
  const camB = B.camKeys([{ t: 0, z: 1.0, cx: 960 }, { t: R['2.36'] + .3, z: 1.12, cx: 820, d: 3.4 }, { t: tb.who - .05, z: 1.0, cx: 1040, d: 1.5 }, { t: tb.robot + .1, z: 1.03, cx: 1110, d: 1.3 }], 1.3, { lockY: K.RAIL_Y });
  function drawB(ctx, t) {
    const c = camB(t); ctx.save(); B.camApply(ctx, c);
    B.bathroom(ctx, t, { sun: 1, steam: .7, spill: span(t, tb.robot - .5, tb.robot + .3) });
    // your cane against the tub
    ctx.strokeStyle = mixHex(P.night0, GOLD.shade, .35); ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(452, 797); ctx.lineTo(486, 600); ctx.quadraticCurveTo(492, 578, 514, 586); ctx.stroke();
    const tryUp = Math.sin(PI * span(t, tb.alone - 1.05, tb.alone + .25)) * .9, lk = .05 + .22 * sineIO(span(t, tb.who - .3, tb.who + .5));
    B.seated(ctx, B.BATH.you[0], B.BATH.you[1], 352, t, { who: 'you', view: 'side', dir: 1, floor: 800, robe: true, rise: tryUp * .6, lean: .03 + tryUp * .2, armR: [.55 + tryUp * .2, 1.25 - tryUp * .3], armL: [-.35 + tryUp * .25, -.15 + tryUp * .1], look: lk, back: .2 });
    // the care machine rolls into the doorway (from the corridor), a question mark
    const ru = expoOut(span(t, tb.robot - .55, tb.robot + .75)); if (ru > 0) { ctx.save(); ctx.beginPath(); ctx.rect(1440, 200, 260, 620); ctx.clip();
      B.careBot(ctx, lerp(1860, 1575, ru), 800, 236, t, { dir: -1, roll: -ru * 6, q: span(t, tb.robot + .05, tb.robot + .6) }); ctx.restore(); }
    ctx.restore();
    B.capsIn(ctx, 'WHO HELPS YOU THEN?', 960, 214, t, tb.who, MR2 + 2, { size: 30, col: P.cream });
  }
  const S_B = { id: '2.36', out: { k: 'cut' }, draw: drawB };

  // ======================================================================= S_C · the care home (3.01–3.11, C2 in between)
  const tc = { care: Wd('Care', '3.01'), japan: Wd('Japan', '3.01'), anth: Wd('Anthropologist', '3.02'), wright: Wd('Wright', '3.02'), robots: Wd('robots', '3.02'),
    more: Wd('More', '3.03'), notless: Wd('not', '3.03'), trial: Wd('trial', '3.04'), kept: Wd('kept', '3.04'), none: Wd('none', '3.04'),
    other: Wd('other', '3.05'), robots2: Wd('robots', '3.05'), sensors: Wd('sensors', '3.05'), took: Wd('took', '3.05'), staff: Wd('staff', '3.05'), grew: Wd('grew', '3.05'), shrank: Wd('shrank', '3.05'),
    dividing: Wd('dividing', '3.06'), line: Wd('line', '3.06'), lift: Wd('lift', '3.07'), carry: Wd('carry', '3.07'), keep: Wd('keep', '3.07'), records: Wd('records', '3.07'),
    people: Wd('People', '3.08'), give: Wd('give', '3.08'), time: Wd('time', '3.08'), goes: Wd('goes', '3.09'), well: Wd('well', '3.09'), for: Wd('for', '3.09', 1),   // the 2nd 'for' of 3.09 (goes well FOR everybody), not 'exists for'
    everybody: Wd('everybody', '3.09'),
    want: Wd('Want', '3.10'), subscribe: Wd('subscribe', '3.11') };
  const r301 = R['3.01'], r303 = R['3.03'], r305 = R['3.05'], r306 = R['3.06'], r308 = R['3.08'], r309 = R['3.09'], c2 = Tm.clip('C2');
  const LINE_X = 3130, BOTS1 = [420, 1000, 1580];
  const camC = B.camKeys([{ t: 0, z: 1.0, cx: 960 }, { t: r301 + .2, z: 1.02, cx: 1090, d: 3.4 }, { t: R['3.02'] + .2, z: .98, cx: 1010, d: 3.0 },
    { t: r303 - .2, z: 1.1, cx: 1010, d: 1.6 }, { t: R['3.04'] + .1, z: 1.0, cx: 990, d: 1.6 }, { t: r305 + .15, z: .95, cx: 2980, d: 2.8 }, { t: r306 - .1, z: .95, cx: LINE_X, d: 1.4 }], 1.3, { lockY: K.RAIL_Y });
  // the park side (3.08 →): its view camera, the many pairs, the lamp
  const parkCam = (t) => { const e = quartIO(span(t, r309 - .7, r309 + .35)), z = Math.exp(lerp(0, Math.log(.84), sineIO(span(t, r309 - .2, r309 + 2.6))));
    return { x: lerp(-480, 0, e) + drift(t, 8, 2), y: lerp(0, 20, sineIO(span(t, r309 - .2, r309 + 2.6))), z, fx: 960, fy: 640 }; };
  const LAMP = [1330, 850, 290];
  const lampAt = (t) => { const c = parkCam(t), p = K.viewPt(c, 1, LAMP[0], LAMP[1] - LAMP[2] + 2); return [p[0], p[1], 26 * p[2]]; };
  const PAIRS = [[660, 840, 210, 0], [1250, 790, 150, 1.3], [760, 760, 110, 2.1], [1120, 752, 92, .7], [930, 745, 70, 2.9], [430, 860, 250, 1.7], [1520, 860, 240, .4], [1010, 738, 56, 3.4]];
  function drawPark(ctx, t) {
    const c = parkCam(t), wide = span(t, r309 - .4, r309 + 1.2);
    K.park(ctx, t, { cam: c, warm: .55 + .25 * wide, pair: false, helper: false, birds: 7, birdsU: .3 + .4 * span(t, r309, r309 + 6), birdsT0: r308 - 1 });   // the flock's own clock (on the film clock it had drifted off screen)
    K.view(ctx, c, 1, () => {
      // depth order (lead pass): the many pairs, the helper and YOU + the carer are drawn far to near by their foot line, so a small far pair
      // never walks over your yellow coat (before: all pairs were drawn after the park's pair, two of them on top of you)
      const one = ([x, y, h, ph], i) => { const u = span(t, r309 - .2 + i * .22, r309 + .8 + i * .22); if (u <= 0) return; const yy = y + (t - r309) * (h * .006);
        B.pairI(ctx, x, yy, h, t, { a: u, walk: t * 3.1 + ph, cane: i % 3 === 0, swap: i % 2 === 1, bun: i % 2 === 0 }); };
      const order = PAIRS.map((p, i) => [p, i]).sort((p, q) => p[0][1] - q[0][1]);
      for (const [p, i] of order) if (p[1] < PARK.helper[1]) one(p, i);
      K.helper(ctx, PARK.helper[0], PARK.helper[1], PARK.helper[2], t, { carry: 'bags', step: t * 3.2, dir: -1 });
      for (const [p, i] of order) if (p[1] >= PARK.helper[1] && p[1] < PARK.pair[1]) one(p, i);
      K.pair(ctx, PARK.pair[0], PARK.pair[1], PARK.pair[2], t, {});
      for (const [p, i] of order) if (p[1] >= PARK.pair[1]) one(p, i);
      const lu = span(t, tc.subscribe - .35, tc.subscribe + .3), lp = B.parkLamp(ctx, LAMP[0], LAMP[1], LAMP[2], t, { on: lu, ring: span(t, tc.subscribe, tc.subscribe + .6) });
      if (lu > 0) caps(ctx, 'SUBSCRIBE', LAMP[0] + 46, LAMP[1] - LAMP[2] + 8, lu, { size: 22, col: SUN.hot, spacing: .3 });
    });
    const hu = span(t, tc.people - .2, tc.time + 1.6), px = K.viewPt(c, 1, PARK.pair[0], 0)[0], ho = 1 - span(t, r309 - .5, r309 + .4);
    if (hu > 0 && ho > 0) K.hourRing(ctx, px, 690, 168, t, { u: sineIO(hu), a: ho });
    B.sayLine(ctx, t, [['People', tc.people], ['give', tc.give], ['time.', tc.time, 1]], px, 248, 76, { align: 'center', out: 1 - span(t, r309 - .4, r309 + .2) });
    B.sayLine(ctx, t, [['goes', tc.goes], ['well', tc.well], ['for', tc.for], ['everybody.', tc.everybody, 1]], 960, 214, 64, { align: 'center', out: 1 - span(t, R['3.10'] + .4, R['3.10'] + 1.0) });
  }
  function drawCorridor(ctx, t, c) {
    ctx.save(); B.camApply(ctx, c); B.corridor(ctx, t, {});
    // home 1: three care machines; a carer plugs one in, another carries its cable; they go into crates
    const crate = (i) => sineIO(span(t, tc.kept - .2 + i * .22, tc.none + .45 + i * .22));
    BOTS1.forEach((x, i) => { const off = span(t, tc.trial, tc.kept); B.careBot(ctx, x, 800, 214, t, { dir: i === 2 ? -1 : 1, off, blink: i === 1 && t > r303 - .5 && t < tc.trial, plug: i === 1 && t > r303 - .4 && t < tc.kept ? [x - 150, 742] : null });
      const cu = crate(i); if (cu > 0) { const y = lerp(260, 800 - 240, cu); ctx.fillStyle = lin(ctx, x - 140, y, x + 140, y + 240, [[0, mixHex(PAPER.edge, GOLD.shade, .3)], [1, mixHex(PAPER.edge, NIGHT.b, .55)]]); ctx.globalAlpha = clamp(cu * 4); ctx.beginPath(); ctx.roundRect(x - 130, y, 260, 240, 6); ctx.fill();
        ctx.fillStyle = rgba(PAPER.lit, .45); ctx.fillRect(x - 130, y, 260, 3); ctx.fillStyle = rgba(NIGHT.a, .3); ctx.fillRect(x - 130, y + 110, 260, 18); ctx.globalAlpha = 1; } });
    B.socket(ctx, BOTS1[1] - 150, 742);
    const pk = span(t, r303 - .5, r303 + .3) * (1 - span(t, tc.trial - .2, tc.trial + .4));
    if (pk > 0) { ctx.save(); ctx.globalAlpha *= pk;
      K.carer(ctx, BOTS1[1] - 190, 800, 300, t, { dir: 1, lean: .32 + .04 * Math.sin(t * 1.3), armR: [.95, .55], armL: [.6, .4], look: -.2 });   // bends to the socket
      const wph = (t - r303) * 2.6; K.person(ctx, BOTS1[1] + 330 - (t - r303) * 36, 800, 290, { walk: wph, view: 'side', dir: -1, long: true, rim: mixHex(GOLD.lit, P.blue0, .25), armR: [.7, 2.2], armL: [.6, 2.1] });
      const hx = BOTS1[1] + 330 - (t - r303) * 36 - 50; ctx.strokeStyle = mixHex(PAPER.edge, NIGHT.b, .25); ctx.lineWidth = 4; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.ellipse(hx, 572 + k * 3, 26 - k * 4, 18 - k * 3, .2, 0, 7); ctx.stroke(); }
      ctx.restore(); }
    // home 2 (3.05 →): sensors, the lift aid, a carrying machine, a ledger machine; the staff row grows
    if (t > r305 - 1.5) {
      ctx.fillStyle = rad(ctx, 2620, 640, 760, [[0, rgba(CYAN.deep, .22)], [1, rgba(CYAN.deep, 0)]]); ctx.fillRect(1900, 120, LINE_X - 1900, 680);
      ctx.fillStyle = rad(ctx, 3720, 600, 820, [[0, rgba(SUN.gold, .16)], [1, rgba(SUN.gold, 0)]]); ctx.fillRect(LINE_X, 120, 1500, 680);
      [2240, 2600, 2960].forEach((x, i) => B.sensor(ctx, x, B.COR.ceil + 16, 30, t, { u: span(t, tc.sensors - .3 + i * .1, tc.sensors + .3 + i * .1) }));
      const lift = Math.max(span(t, tc.took - .3, tc.took + .6) * (1 - span(t, tc.staff, tc.staff + .8)) * .6, sineIO(span(t, tc.lift - .25, tc.lift + .7)));
      const mast = B.liftAid(ctx, 2200, 800, 340, t, { lift });
      const cw = span(t, tc.carry - .2, tc.carry + 1.4), bx = 2600 + Math.sin(PI * cw) * 70 - 20 * span(t, tc.took, tc.took + 1);
      B.careBot(ctx, bx, 800, 214, t, { carry: 'box', dir: 1, roll: (bx - 2600) / 30 });
      B.careBot(ctx, 2880, 800, 214, t, { ledger: Math.max(.25, span(t, tc.keep - .2, tc.records + .5)), dir: 1 });
      const STAFF = [3320, 3480, 3640, 3800, 3960, 4120];
      STAFF.forEach((sx, i) => { const nw = i >= 3, ar = nw ? span(t, tc.staff - .2 + (i - 3) * .3, tc.grew + .9 + (i - 3) * .3) : 1, x = nw ? lerp(4600 + i * 60, sx, expoOut(ar)) : sx; if (nw && ar <= 0) return;
        K.carer(ctx, x + drift(t, 2, i), 800, 262, t, { dir: -1, walk: nw && ar < .98 ? t * 3 : undefined, view: nw && ar < .98 ? 'side' : undefined, look: .05 + drift(t, .03, i), bag: i % 2 === 0 }); });
      // the dividing line (3.06): grows out of the rail at x LINE_X
      const lu = expoOut(span(t, tc.dividing - .1, tc.line + .5)), ld = 1 - span(t, r309 - .9, r309 - .1);
      if (lu > 0 && ld > 0) { ctx.save(); ctx.globalAlpha *= ld; halo(ctx, LINE_X, 640, 260 * lu, .35 * lu, GOLD.lit, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.fillRect(LINE_X - 2.5, 640 - 900 * lu, 5, 1800 * lu); ctx.restore(); }
    }
    ctx.restore();
  }
  function drawC(ctx, t) {
    const c = camC(t), lx = B.camPt(c, LINE_X, 0)[0], open = span(t, tc.people - .35, tc.people + .5), sweep = quartIO(span(t, r309 - .7, r309 + .35)), edge = lerp(lx, -80, sweep);
    if (edge > -60) drawCorridor(ctx, t, c);
    if (open > 0) { ctx.save(); ctx.beginPath(); ctx.rect(lerp(W + 40, edge, expoOut(open)), -100, W + 300, H + 200); ctx.clip(); drawPark(ctx, t); ctx.restore();
      if (sweep < 1) { ctx.save(); ctx.globalAlpha *= 1 - sweep; ctx.fillStyle = GOLD.lit; ctx.fillRect(lerp(W + 40, edge, expoOut(open)) - 2.5, -40, 5, H + 80); ctx.restore(); } }
    // type
    B.capsIn(ctx, 'MORE WORK, NOT LESS', 560, 214, t, tc.more, tc.trial, { size: 30, col: P.cream });
    if (t > tc.trial - .5 && t < r305 + .4) { const u = span(t, tc.trial - .1, tc.trial + .4) * (1 - span(t, r305 + .0, r305 + .4)); caps(ctx, 'WHEN THE TRIAL ENDED', 960, 238, u, { size: 24, col: INK.sub, align: 'center', spacing: .26 }); caps(ctx, 'KEPT: NONE', 960, 284, span(t, tc.none - .15, tc.none + .3) * (1 - span(t, r305, r305 + .4)), { size: 34, col: P.cream, align: 'center', spacing: .3 }); }
    if (t > tc.staff - .4 && t < r306 + .3) { const u = span(t, tc.grew - .3, tc.grew + .3) * (1 - span(t, r306 - .2, r306 + .3)); caps(ctx, 'STAFF NUMBERS GREW', 1440, 258, u, { size: 30, col: GOLD.lit, align: 'center', spacing: .24 }); caps(ctx, 'NOT SHRANK', 1440, 292, span(t, tc.shrank - .2, tc.shrank + .3) * (1 - span(t, r306 - .2, r306 + .3)), { size: 22, col: P.cream, align: 'center', spacing: .3 }); }
    if (t > r305 - .2 && t < r306 + 1) { const u = span(t, tc.other, tc.other + .6) * (1 - span(t, r306 + .2, r306 + .8)); K.source(ctx, 'SCHEMATIC · LEE, IIZUKA & EGGLESTON · LABOUR ECONOMICS 2025', u); }
    if (t > tc.lift - .4 && t < r308 + .6) { const o = 1 - span(t, r308 - .1, r308 + .4), ws = [['LIFT', tc.lift], ['·', tc.carry], ['CARRY', tc.carry], ['·', tc.keep], ['KEEP THE RECORDS', tc.keep]], wd = (s) => B.inkW(s, 26, .24), gap = 16,
        tot = ws.reduce((a, [s]) => a + wd(s), 0) + gap * (ws.length - 1); let x = 480 - tot / 2;
      for (const [s, tt] of ws) { caps(ctx, s, x, 274, span(t, tt - .1, tt + .35) * o, { size: 26, col: CYAN.body, spacing: .24 }); x += wd(s) + gap; } }
    // the 16:9 frame C2 opens out of (3.02) / pulls back into (3.03)
    const fin = span(t, tc.robots - .4, tc.robots + .3), fout = span(t, c2.end + 1.1, c2.end + 1.45), back2 = t > c2.end - .5;
    const fu = back2 ? 1 - fout : fin; if (fu > 0) { const [fx, fy, fw] = FRAME_C2, fh = fw * 9 / 16; ctx.save(); ctx.globalAlpha *= fu;
      ctx.fillStyle = rgba('#05070f', .92); ctx.beginPath(); ctx.roundRect(fx, fy, fw, fh, 10); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 2.5; ctx.stroke();
      caps(ctx, 'ORIGINAL FOOTAGE · JAPAN SOCIETY · 2023', fx + fw / 2, fy + fh / 2 + 8, 1, { size: 16, col: INK.sub, align: 'center', spacing: .2 }); ctx.restore(); }
    const nu = span(t, tc.anth - .1, tc.anth + .7) * (1 - span(t, c2.start - .9, c2.start - .4)); if (nu > 0) { ctx.fillStyle = lin(ctx, 60, 0, 980, 0, [[0, rgba(P.night0, .55 * nu)], [.75, rgba(P.night0, .35 * nu)], [1, rgba(P.night0, 0)]]); ctx.fillRect(60, 240, 920, 150); }
    K.nameCard(ctx, 'James Wright', 'ANTHROPOLOGIST · AUTHOR OF “ROBOTS WON’T SAVE JAPAN”', 150, 330, span(t, tc.anth - .1, tc.anth + .7) * (1 - span(t, c2.start - .9, c2.start - .4)), { size: 64, sub: 20 });
  }
  const S_C = { id: '3.01', pre: R['3.01'] - MR2, out: { k: 'fn', lead: .55, dur: .8, fn: openFn(FRAME_C2) }, draw: drawC };
  const C2 = clipShot(Tm, R, 'C2', '3.03', { into: FRAME_C2 });
  const S_C2 = cont(S_C, '3.03', R, Tm, { pre: 0, out: { k: 'fn', lead: .7, dur: 1.45, fn: K.circleMatch(lampAt, C06_LAMP, { pushA: 2.2, open: .85, rim: SUN.hot }) } });
  return [S_A, S_B, S_C, C2, S_C2];
}
