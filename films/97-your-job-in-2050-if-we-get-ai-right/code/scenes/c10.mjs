// Film 97 · c10 (B3) · E.01–END: leitbild 4 (who writes YOUR CHOICE? not a machine: YOU, with the people you work with = the warm wow),
// the kernsatz returns, every no brings that day closer, SUBSCRIBE 2, the making + the waitlist, Monday morning returns (c01's window, table,
// receipt and street), where does the money come from?, NEXT FILM, the 15 s end picture. Eight shots, seven carriers, no cut:
// L 'E.01' LEITBILD 4, the sun RISEN (its HOURS box above the town, B3.world10): c09's plan card lands on the sun · the camera leans to the
//    empty box, a pen glides in and hovers above it · E.02 the machine disc drifts toward the box and stops short: NOT A MACHINE · E.03 YOUR
//    hand (yellow sleeve) takes the pen and writes YOUR CHOICE; two colleagues' hands (indigo) rest on the sheet beside it; the box glows
//    full (wow) · E.04 the camera pulls back, night sinks over the town: the kernsatz as in M.09 ("say no." gold) · E.05 the night lifts,
//    the four lines flash one by one (every no won together), the camera leans toward the sun: THAT DAY COMES CLOSER, dawn · E.06 the town
//    at dawn, the mission line · E.07 the question · E.08 a subscribe light       carrier: the world shrinks into a storyboard frame →
// O 'E.09' THE MAKING: a desk at night, the pencil sketch of the timesheet draws itself, the storyboard (frame 1 = the world, live) · E.10
//    the next sketches · E.11 WAITLIST · PINNED COMMENT is pinned to the desk     carrier: storyboard frame 1 grows into the world (morphFn) →
// P 'E.12' MONDAY MORNING returns (as H.01/H.02): the town at dawn, the camera sinks to your block, your window lights on "morning"
//                                                                                carrier: PORTAL into your window (c01's parameters) →
// Q 'E.13' c01's TABLE: the rent receipt gets its PAID ("paid"); your time card (now: four lines, YOUR CHOICE); your hand takes it ("You go")
//                                                                                carrier: the card opens the street (revealFn) →
// R 'E.14' c01's STREET: you walk to the open workshop, card in hand; IN · BY CHOICE on "chose", the lamp, you step in
//                                                                                carrier: the street shrinks into the receipt's PAID field →
// S 'E.15' the receipt on the table: the PAID stamp lifts off ("wage") and becomes a ? ("where"): Where does the money come from?
//                                                                                carrier: the picture shrinks into the NEXT FILM card →
// T 'E.16' + END: the timesheet sun over the night town (YOUR CHOICE in its box); NEXT FILM · Your Money in 2050 (left third), it sinks away
//    before END; END (15 s): you walk the walkway toward the sun, a slow push, the left and right thirds free for the end cards.
import * as K from '../lib/f97_kit.mjs';
import * as B3 from '../lib/f97_b3.mjs';
import { Path2D } from '@napi-rs/canvas';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, drift, big, caps, measure, maskLine, rise, T, halo, lin, rad,
  GOLD, SHEET, SUN, KG, WIN, CH, WORLD, STREET, PAPER, NIGHT } = K;
const { zoomAt, zr, pulse } = B3;
const GW = mixHex(KG, GOLD.lit, .3);                 // the type gold of the one key word (as c02's kernsatz)
const TX = 132;                                      // the left third: where the type of E.05–E.08 stands (the sun keeps the centre)

// ================================================================ the world of c10 (B3.world10: the sun risen, its HOURS box above the town)
const SG = B3.sunGeom10(), SB = SG.box, BC = [SB[0] + SB[2] / 2, SB[1] + SB[3] / 2];
const VX = SB[0] + SG.w * .26, VY = SB[1] + SB[3] * .7;                               // where YOUR CHOICE is written (as K.timesheet writes it)
const VS = (() => { const b = SG.w * .072, m = measure('YOUR CHOICE', b, true, 600), mw = SB[2] * .64; return m > mw ? b * mw / m : b; })();
const VW = measure('YOUR CHOICE', VS, true, 600);
const BOXGLOW = .45;
const sunSheet = (o = {}) => ({ lines: [0, 1, 2, 3].map(() => ({ fill: 1 })), ink: .1, box: { text: o.text ?? 'YOUR CHOICE', u: o.u ?? 1, a: o.a ?? .95, glow: o.glow ?? BOXGLOW } });
// camera { x, y, z, fx, fy, ty }: K.view's camera plus a tilt ty (a tilt shifts every plane alike). L leans in with x = y = 0 and the zoom
// centre ON the box / the sun: the town below then sinks out of frame instead of climbing over the sun (a crane down would lift it).
const camW = (c) => ({ x: c.x ?? 0, y: c.y ?? 0, z: c.z, fx: c.fx ?? 960, fy: c.fy ?? 540 });
const mixCam = (a, b, u) => ({ z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), u)), fx: lerp(a.fx, b.fx, u), fy: lerp(a.fy, b.fy, u), ty: lerp(a.ty, b.ty, u) });
const C_ID = { z: 1, fx: 960, fy: 540, ty: 0 };
function world(ctx, t, c, o) { ctx.save(); ctx.translate(c.tx ?? 0, c.ty ?? 0); const r = B3.world10(ctx, t, { ...o, cam: camW(c) }); ctx.restore(); return r; }
function in4(ctx, c, fn) { ctx.save(); ctx.translate(0, c.ty ?? 0); K.view(ctx, camW(c), .4, fn); ctx.restore(); }   // the sun's plane

// ================================================================ L  leitbild 4 → the kernsatz → that day comes closer → SUBSCRIBE 2
// the box at (960, 470), plane-.4 zoom zd; zoom centre fy ABOVE the box: the nearer planes (bridge, walkway, you) sink out of the bottom of
// the frame in the close-up and rise back in on the pull-back (with fy on the box, you would stand huge in front of the town)
const boxCam = (zd, fy = 500) => ({ z: Math.pow(zd, 2.5), fx: 960, fy, ty: 470 - fy - (BC[1] - fy) * zd });
const sunCam = (zd) => ({ z: Math.pow(zd, 2.5), fx: 960, fy: SG.y, ty: 515 - SG.y });
function camL(t, tt) {
  let c = C_ID;
  c = mixCam(c, boxCam(1.75 + .1 * sineIO(span(t, tt.e2 - .3, tt.e4))), sineIO(span(t, tt.lPush, tt.e2 - .1)));
  c = mixCam(c, C_ID, sineIO(span(t, tt.e4 - .45, tt.e4 + 1.45)));
  c = mixCam(c, sunCam(1.3), sineIO(span(t, tt.brings - .2, tt.closer + 1.2)));
  c = mixCam(c, { z: Math.pow(1 + .045 * sineIO(span(t, tt.e6 + 1.5, tt.e9 + 1)), 2.5), fx: 960, fy: 520, ty: 0 }, sineIO(span(t, tt.e6 - .4, tt.e6 + 2.6)));
  return c;
}
// the pen: glides in on "who writes" and hovers over the box; your hand takes it ("You do"), writes YOUR CHOICE, lifts it and leaves
const PANG = .78, PLEN = 200, HL = 60;                // pen angle (the body runs down-right from the nib), pen length, palm length (plane .4)
function penState(t, tt) {
  const hov = [VX + 8 + 3 * Math.sin(t * 1.3), SB[1] - 26 + 4 * Math.sin(t * 1.7 + 1)];
  const inU = expoOut(span(t, tt.who - .35, tt.who + .65)), from = [hov[0] + 420, hov[1] + 330];
  let nib = [lerp(from[0], hov[0], inU), lerp(from[1], hov[1], inU)];
  const w0 = tt.wStart, w1 = tt.wEnd, set = sineIO(span(t, w0 - .32, w0)), wu = span(t, w0, w1), lift = sineIO(span(t, w1, w1 + .3)), out = sineIO(span(t, tt.e4 - .55, tt.e4 + .15));
  const wig = wu > 0 && wu < 1 ? Math.sin(t * 44) * 2.6 : 0, wx = VX + (VW + 4) * sineIO(wu);
  if (set > 0) nib = [lerp(nib[0], VX, set), lerp(nib[1], VY - 12, set)];
  if (wu > 0) nib = [wx, VY - 12 + wig];
  if (lift > 0) nib = [nib[0] + 24 * lift, nib[1] - 30 * lift];
  if (out > 0) nib = [nib[0] + 520 * out, nib[1] + 420 * out];
  return { nib, wu, inU, held: span(t, tt.e3 - .2, tt.e3 + .35), out, ang: PANG - .05 * Math.sin(t * 1.1) * (1 - set) };
}
function drawL(ctx, t, s, tt) {
  const c = camL(t, tt), dawn = .8 * sineIO(span(t, tt.closer - .5, tt.e6 + .8));
  // the sheet's own box glow (it also lights line 4) only comes with the pull-back; in the close-up the box glows by itself (in4 below)
  const glow = BOXGLOW * smooth(span(t, tt.e4 - .2, tt.e4 + 1.5)), boxLit = smooth(span(t, tt.wEnd - .1, tt.wEnd + .6)) * (1 - smooth(span(t, tt.e4 - .2, tt.e4 + 1.5)));
  const walk = Math.max(0, t - (tt.e5 + 1));          // you stand on the walkway all along (below the frame while the camera leans in)
  world(ctx, t, c, { dawn, home: 0, sheet: sunSheet({ text: '', u: 0, glow }),
    you: { x: 952, y: WORLD.gy - 6 * sineIO(clamp(walk / 14)), h: 128 - 6 * sineIO(clamp(walk / 14)), walk: walk > 0 ? 24 * walk : undefined, view: 'back', look: .3 } });
  const ps = penState(t, tt);
  in4(ctx, c, () => {
    // the wow: warm light blooms out of the filled box: it spills around the sheet and fills the box, the four lines stay readable
    const bl = pulse(t, tt.wEnd - .15, 1.6);
    if (boxLit > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.beginPath(); ctx.roundRect(SB[0], SB[1], SB[2], SB[3], 10); ctx.clip();
      ctx.fillStyle = rad(ctx, BC[0] + SB[2] * .05, BC[1], SB[2] * .62, [[0, rgba(SHEET.core, .5 * boxLit)], [1, rgba(SHEET.core, .12 * boxLit)]]); ctx.fillRect(SB[0], SB[1], SB[2], SB[3]); ctx.restore(); }
    if (bl > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const out = new Path2D(); out.rect(BC[0] - 900, BC[1] - 900, 1800, 1800); out.roundRect(SG.x0, SG.y0, SG.w, SG.h, SG.w * .05);
      ctx.save(); ctx.clip(out, 'evenodd'); ctx.fillStyle = rad(ctx, BC[0], BC[1], 620, [[0, rgba(SUN.halo, .3 * bl)], [.45, rgba(SUN.haze, .12 * bl)], [1, rgba(SUN.haze, 0)]]); ctx.fillRect(BC[0] - 900, BC[1] - 900, 1800, 1800); ctx.restore();
      ctx.beginPath(); ctx.roundRect(SB[0], SB[1], SB[2], SB[3], 10); ctx.clip(); ctx.fillStyle = rad(ctx, BC[0], BC[1], SB[2] * .6, [[0, rgba(SUN.halo, .26 * bl)], [1, rgba(SUN.haze, .05 * bl)]]); ctx.fillRect(SB[0], SB[1], SB[2], SB[3]); ctx.restore(); }
    // YOUR CHOICE, written behind the nib (from E.03 on it stays: the sheet's own box text is never used in L, so nothing swaps)
    const front = ps.wu >= 1 || t > tt.wEnd ? VX + VW + 12 : ps.wu > 0 ? ps.nib[0] + 2 : VX - 6;
    if (front > VX - 4) { ctx.save(); ctx.beginPath(); ctx.rect(VX - 4, SB[1], front - VX + 4, SB[3]); ctx.clip(); T(ctx, 'YOUR CHOICE', VX, VY, { size: VS, serif: true, col: SHEET.ink, a: .95 }); ctx.restore(); }
    // E.05: the four lines flash one by one (every no, won together)
    tt.flash.forEach((tf, i) => { const u = span(t, tf - .05, tf + .55); if (u <= 0 || u >= 1) return; const [lx, ly, lw, lh] = SG.lines[i], env = Math.sin(Math.PI * u), sx = lx + (lw + 160) * sineIO(u) - 80;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.beginPath(); ctx.rect(lx, ly, lw, lh); ctx.clip();
      ctx.fillStyle = rgba(CH[i + 1].col, .32 * env); ctx.fillRect(lx, ly, lw, lh);
      ctx.fillStyle = lin(ctx, sx - 80, 0, sx + 80, 0, [[0, rgba(SUN.edge, 0)], [.5, rgba(SUN.edge, .7 * env)], [1, rgba(SUN.edge, 0)]]); ctx.fillRect(sx - 80, ly, 160, lh); ctx.restore(); });
    // E.02: the machine disc drifts toward the box from the left and stops short; it backs away when your hand comes
    const du = span(t, tt.mach - .6, tt.mach + .3), back = sineIO(span(t, tt.e3 + .1, tt.e3 + 1.1));
    if (du > 0 && back < 1) {
      const D0 = [300, 640], D1 = [676, 672], e = quartIO(du), rec = .07 * Math.sin(Math.PI * span(t, tt.mach + .3, tt.mach + .75));
      const x = lerp(D0[0], D1[0], e - rec) - 140 * back, y = lerp(D0[1], D1[1], e - rec) + 30 * back;
      K.machine(ctx, x, y, 26, t, { a: 1 - back, think: .3 + .4 * pulse(t, tt.mach + .25, .6) });
    }
    // E.03: two colleagues' hands (indigo sleeves) come in beside the box and rest on the sheet; YOUR hand holds the pen
    const away = sineIO(span(t, tt.e4 - .5, tt.e4 + .2));
    const c1 = expoOut(span(t, tt.people - .15, tt.people + .45)), c2 = expoOut(span(t, tt.people + .12, tt.people + .72));
    if (c1 > 0 && away < 1) { const tip = [SB[0] + 64, SB[1] + SB[3] + 26], a = -.72, k = (1 - c1) + away, w = B3.wristFor(tip, a, HL, { pose: 'open' });
      B3.sleeve(ctx, w[0] - 380 * k, w[1] + 300 * k, a, HL, t, { pose: 'open', coat: B3.COAT_COLL, light: .9 }); }
    if (c2 > 0 && away < 1) { const tip = [SG.x0 + 26, SB[1] - 26], a = .1, k = (1 - c2) + away, w = B3.wristFor(tip, a, HL, { pose: 'guide' });
      B3.sleeve(ctx, w[0] - 460 * k, w[1] + 60 * k, a, HL, t, { pose: 'guide', coat: B3.COAT_COLL2, light: .9 }); }
    if (ps.inU > 0) {
      const ha = ps.ang + Math.PI - .12, ho = { pose: 'point', curl: .35 }, grip = [ps.nib[0] + Math.cos(ps.ang) * 50, ps.nib[1] + Math.sin(ps.ang) * 50];
      B3.pen(ctx, ps.nib[0], ps.nib[1], ps.ang, PLEN, t);
      const hk = expoOut(ps.held);
      if (hk > 0) { const wq = B3.wristFor(grip, ha, HL, ho); B3.sleeve(ctx, wq[0] + 420 * (1 - hk), wq[1] + 340 * (1 - hk), ha, HL, t, { ...ho, light: 1 }); }
    }
  });
  caps(ctx, 'NOT A MACHINE', W / 2, 800, span(t, tt.mach - .05, tt.mach + .35) * (1 - span(t, tt.e3 + .2, tt.e3 + .6)), { size: 34, col: P.cream, align: 'center', spacing: .3 });
  // E.04: night sinks over the town; the kernsatz returns as in M.09 (two lines, "say no." gold); E.05: the night lifts only once the type
  // has sunk (in the pause before "And every no"): no type ever lies over the bright sheet
  const v = smooth(span(t, tt.e4 - .1, tt.e4 + .6)) * (1 - smooth(span(t, tt.e5 + .05, tt.e5 + .6)));
  if (v > 0) { ctx.fillStyle = rgba(NIGHT.a, .76 * v); ctx.fillRect(-W, -H, W * 3, H * 3); }
  kernsatz(ctx, t, tt);
  // E.05 THAT DAY COMES CLOSER · E.06 the mission line · E.07 the question · E.08 the subscribe light (the left third, the sun keeps the centre)
  const cl = span(t, tt.closer - .4, tt.closer) * (1 - span(t, tt.e6 - .35, tt.e6 + .05));
  caps(ctx, 'THAT DAY', TX, 330, cl, { size: 40, col: P.cream, spacing: .26 });
  caps(ctx, 'COMES CLOSER', TX, 386, span(t, tt.closer - .25, tt.closer + .15) * (1 - span(t, tt.e6 - .3, tt.e6 + .1)), { size: 40, col: KG, spacing: .26 });
  const mo = 1 - span(t, tt.e7 - .3, tt.e7 + .1);
  caps(ctx, 'THE ARRIVAL OF', TX, 300, span(t, tt.arrival - .1, tt.arrival + .3) * mo, { size: 34, col: P.cream, spacing: .26 });
  caps(ctx, 'SUPERINTELLIGENCE', TX, 352, span(t, tt.superi - .1, tt.superi + .3) * mo, { size: 34, col: P.cream, spacing: .26 });
  caps(ctx, 'GOES WELL', TX, 404, span(t, tt.goes - .1, tt.goes + .3) * mo, { size: 34, col: P.cream, spacing: .26 });
  caps(ctx, 'FOR ', TX, 456, span(t, tt.goes + .25, tt.goes + .6) * mo, { size: 34, col: P.cream, spacing: .26 });
  caps(ctx, 'EVERYBODY', TX + K.capsW('FOR ', 34, .26), 456, span(t, tt.everybody - .1, tt.everybody + .3) * mo, { size: 34, col: KG, spacing: .26 });
  const qo = 1 - span(t, tt.e8 - .25, tt.e8 + .15);
  big(ctx, [['Want a future', 0]], TX, 330, 68, span(t, tt.e7 - .05, tt.e7 + .35) * qo);
  big(ctx, [['where work is', 0]], TX, 412, 68, span(t, tt.where7 - .05, tt.where7 + .35) * qo);
  big(ctx, [['your ', 0], ['choice?', .95]], TX, 494, 68, span(t, tt.choice7 - .05, tt.choice7 + .35) * qo);
  const su = span(t, tt.subscribe - .1, tt.subscribe + .3) * (1 - span(t, tt.e9 - .75, tt.e9 - .45)), lt = expoOut(span(t, tt.subscribe - .02, tt.subscribe + .3));
  if (su > 0) { const lx = TX + 12, ly = 412; halo(ctx, lx, ly, 90 * (.6 + .4 * lt), .55 * lt * su, WIN.lit, WIN.core); ctx.save(); ctx.globalAlpha *= su; ctx.fillStyle = mixHex(WIN.deep, WIN.core, lt); ctx.beginPath(); ctx.arc(lx, ly, 11, 0, 7); ctx.fill(); ctx.restore();
    caps(ctx, 'SUBSCRIBE', TX + 44, 426, su, { size: 42, col: KG, spacing: .3 }); }
}
// the kernsatz, laid out as c02's M.09 (line 1 at y 452, size 90; line 2 at y 668, size 172; "say no." gold, a gold rule under it)
const L1 = { y: 452, size: 90, words: ['Work ', 'becomes ', 'a ', 'choice ', 'the ', 'day ', 'you ', 'can'] };
const L2 = { y: 668, size: 172, words: ['afford ', 'to ', 'say ', 'no.'] };
const lay = (L) => { const ws = L.words.map((w) => measure(w, L.size)), x0 = 960 - ws.reduce((a, b) => a + b, 0) / 2; return ws.map((w, i) => [x0 + ws.slice(0, i).reduce((a, b) => a + b, 0), w]); };
const L1X = lay(L1), L2X = lay(L2);
function kernsatz(ctx, t, tt) {
  // the exit, staggered top → bottom, "say no." last: all of it sinks in the pause after "no." (before the night lifts, see drawL)
  const w = tt.k9, s1 = span(t, tt.e5 - .5, tt.e5 - .1), s2 = span(t, tt.e5 - .4, tt.e5), s3 = span(t, tt.e5 - .25, tt.e5 + .15);
  L1.words.forEach((wd, i) => { const u = span(t, w[i] - .08, w[i] + .3) * (1 - s1); if (u > 0) maskLine(ctx, [[wd, 0]], L1X[i][0], L1.y, L1.size, rise(u), { glow: true }); });
  L2.words.forEach((wd, i) => { const u = span(t, w[8 + i] - .08, w[8 + i] + .3) * (1 - (i < 2 ? s2 : s3)); if (u > 0) maskLine(ctx, [[wd, 0]], L2X[i][0], L2.y, L2.size, rise(u), { glow: true, col: i >= 2 ? GW : P.cream }); });
  const ru = span(t, w[11] + .3, w[11] + .9) * (1 - s3), x0 = L2X[2][0], x1 = L2X[3][0] + L2X[3][1];
  if (ru > 0) { ctx.fillStyle = rgba(GOLD.lit, .9); ctx.fillRect(x0, L2.y + 26, (x1 - x0) * expoOut(ru), 5); }
}

// ================================================================ O  the making: a desk at night, the sketches of this film's timesheet
const F1 = [1110, 138, 440, 247.5], F2 = [1110, 430, 440, 247.5], F3 = [1110, 722, 440, 247.5];   // the storyboard frames (16:9)
const PAPER1 = { x: 590, y: 520, w: 560, h: 700, rot: -.035 }, SKG = K.sheetGeom(590, 540, 400);
const LABEL = [236, 104, 430, 150];
const camO = (t, tt) => ({ z: 1 + .05 * sineIO(span(t, tt.e9 - .5, tt.e12)), fx: F1[0] + F1[2] / 2, fy: F1[1] + F1[3] / 2 });
const frameO = (t, tt) => { const c = camO(t, tt); return zr(F1, c.z, c.fx, c.fy); };
const F1cam = (t, tt) => mixCam(camL(Math.min(t, tt.e9 + .8), tt), C_ID, sineIO(span(t, tt.e9 + .9, tt.e11)));
const graphite = (a = .75) => rgba('#2c2a48', a);
const jit = (x, y, s, k = 2.4) => [x + (K.hash01(s, 1) - .5) * k * 2, y + (K.hash01(s, 2) - .5) * k * 2];
const skRect = (x, y, w, h, s) => [[jit(x - 7, y, s), jit(x + w + 6, y + 1, s + 1)], [jit(x + w, y - 6, s + 2), jit(x + w - 1, y + h + 7, s + 3)], [jit(x + w + 5, y + h, s + 4), jit(x - 6, y + h - 1, s + 5)], [jit(x + 1, y + h + 6, s + 6), jit(x, y - 7, s + 7)]];
// pencil strokes, drawn on with u (0..1 of their total length)
function pencil(ctx, lines, u, o = {}) {
  if (u <= 0) return;
  const lens = lines.map((pl) => { let L = 0; for (let i = 1; i < pl.length; i++) L += Math.hypot(pl[i][0] - pl[i - 1][0], pl[i][1] - pl[i - 1][1]); return L; });
  let left = lens.reduce((a, b) => a + b, 0) * clamp(u);
  ctx.save(); ctx.strokeStyle = o.col ?? graphite(); ctx.lineWidth = o.lw ?? 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const pl of lines) {
    if (left <= 0) break; ctx.beginPath(); ctx.moveTo(pl[0][0], pl[0][1]);
    for (let i = 1; i < pl.length && left > 0; i++) { const d = Math.hypot(pl[i][0] - pl[i - 1][0], pl[i][1] - pl[i - 1][1]); if (d <= left) { ctx.lineTo(pl[i][0], pl[i][1]); left -= d; } else { const k = left / d; ctx.lineTo(lerp(pl[i - 1][0], pl[i][0], k), lerp(pl[i - 1][1], pl[i][1], k)); left = 0; } }
    ctx.stroke();
  }
  ctx.restore();
}
const SK_OUT = (() => { const g = SKG, n = []; for (let i = 0; i <= 16; i++) { const a = Math.PI * i / 16; n.push([g.notch[0] - Math.cos(a) * g.notch[2] * 1.05, g.y0 + Math.sin(a) * g.notch[2] * 1.05]); }
  return [...skRect(g.x0, g.y0, g.w, g.h, 11), n, [jit(g.x0 + 20, g.y0 + g.w * .2, 19), jit(g.x1 ?? g.x0 + g.w - 20, g.y0 + g.w * .205, 20)]]; })();
const SK_LINES = SKG.lines.flatMap((r, i) => [...skRect(r[0], r[1], r[2], r[3], 30 + i * 9), [jit(r[0] + SKG.w * .175, r[1] - 3, 70 + i), jit(r[0] + SKG.w * .175, r[1] + r[3] + 4, 80 + i)],
  [jit(r[0] + SKG.w * .27, r[1] + r[3] * .7, 90 + i), jit(r[0] + r[2] - 14, r[1] + r[3] * .7, 100 + i)]]);
const SK_BOX = [...skRect(SKG.box[0], SKG.box[1], SKG.box[2], SKG.box[3], 120), [jit(SKG.box[0] + SKG.w * .3, SKG.box[1] + SKG.box[3] * .7, 130), jit(SKG.box[0] + SKG.box[2] - 20, SKG.box[1] + SKG.box[3] * .7, 131)]];
const SK_NOTE = (() => { const bx = SKG.box[0] + SKG.box[2] * .7, by = SKG.box[1] + SKG.box[3] + 6, sx = SKG.x0 + SKG.w - 82, sy = SKG.y0 - 60, ray = [];
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ray.push([[sx + 52 + Math.cos(a) * 30, sy + Math.sin(a) * 30], [sx + 52 + Math.cos(a) * 44, sy + Math.sin(a) * 44]]); }
  const circ = []; for (let i = 0; i <= 20; i++) { const a = i / 20 * Math.PI * 2.1; circ.push([sx + 52 + Math.cos(a) * 22, sy + Math.sin(a) * 22]); }
  return [[[bx, by + 4], [bx + 18, by + 42], [bx + 6, by + 34]], [[bx + 18, by + 42], [bx + 22, by + 28]], circ, ...ray]; })();
const SK2 = (() => { const [x, y, w, h] = F2; const L = []; L.push([[x + 6, y + h * .8], [x + w - 6, y + h * .8 + 2]]);   // the street: ground, the halls far, the open front, you with the card
  L.push([[x + 10, y + h * .55], [x + 40, y + h * .45], [x + 40, y + h * .55], [x + 70, y + h * .45], [x + 70, y + h * .55], [x + 100, y + h * .45], [x + 100, y + h * .55], [x + w * .36 - 24, y + h * .55]]);
  L.push(...skRect(x + w * .56, y + h * .28, w * .38, h * .52, 200)); L.push([[x + w * .53, y + h * .25], [x + w * .97, y + h * .25]]);
  L.push([[x + w * .74, y + h * .34], [x + w * .66, y + h * .74], [x + w * .84, y + h * .74], [x + w * .76, y + h * .34]]);
  // you, sketched as the film draws you (no stick figure): the head, the long raincoat as one outline with a little hatching, the legs
  // below the hem, the arm out with the time card
  const px = x + w * .36, gy = y + h * .8, hh = h * .44, cc = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI * 2; cc.push([px + Math.cos(a) * 8, gy - hh + 10 + Math.sin(a) * 9]); }
  const sh = gy - hh + 22, hem = gy - hh * .2;
  L.push(cc, [[px - 9, sh], [px - 12, sh + 8], [px - 17, hem], [px + 15, hem + 1], [px + 11, sh + 8], [px + 8, sh], [px - 9, sh]]);
  for (let i = 0; i < 4; i++) L.push([[px - 10 + i * 6, hem - 4], [px - 4 + i * 6, hem - 16]]);
  L.push([[px - 6, hem], [px - 7, gy]], [[px + 6, hem], [px + 8, gy]], [[px + 9, sh + 6], [px + 23, gy - hh * .56]], ...skRect(px + 21, gy - hh * .64, 10, 13, 230));
  return L; })();
const SK3 = (() => { const [x, y, w, h] = F3; const L = []; const r = (px, py, a) => [x + px * Math.cos(a) - py * Math.sin(a), y + px * Math.sin(a) + py * Math.cos(a)];   // the table: receipt, stamp, cup, the card
  const rc = [[110, 40], [220, 34], [228, 196], [118, 202], [110, 40]].map(([px, py]) => r(px, py, 0)); L.push(rc);
  L.push(...skRect(x + 132, y + 118, 78, 34, 300)); const cc = []; for (let i = 0; i <= 18; i++) { const a = i / 18 * Math.PI * 2.05; cc.push([x + 340 + Math.cos(a) * 36, y + 70 + Math.sin(a) * 36]); } L.push(cc);
  L.push(...skRect(x + 262, y + 132, 92, 104, 320)); return L; })();
function drawO(ctx, t, s, tt) {
  const c = camO(t, tt);
  ctx.save(); zoomAt(ctx, c.z, c.fx, c.fy);
  B3.deskNight(ctx, t, { pool: [800, 470, 1150], lamp: 1 });
  // the storyboard: a long paper strip, three frames; frame 1 is the world itself (live), 2 and 3 are pencil sketches (E.14 street, E.13 table)
  ctx.fillStyle = rgba('#02040f', .45); ctx.fillRect(1074, 112, 520, 1000);
  ctx.fillStyle = lin(ctx, 1060, 0, 1580, 0, [[0, PAPER.edge], [.08, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(1062, 100, 520, 1000);
  [F1, F2, F3].forEach((f, i) => { T(ctx, String(i + 1), 1084, f[1] + 30, { size: 26, serif: true, col: graphite(.8) }); ctx.strokeStyle = graphite(.6); ctx.lineWidth = 1.6; ctx.strokeRect(f[0] - 1, f[1] - 1, f[2] + 2, f[3] + 2); });
  ctx.save(); ctx.beginPath(); ctx.rect(F1[0], F1[1], F1[2], F1[3]); ctx.clip(); ctx.translate(F1[0], F1[1]); ctx.scale(F1[2] / W, F1[2] / W);
  world(ctx, t, F1cam(t, tt), { dawn: .8, home: 0, sheet: sunSheet({ glow: BOXGLOW }), you: null }); ctx.restore();
  ctx.fillStyle = rgba(PAPER.body, .25); ctx.fillRect(F2[0], F2[1], F2[2], F2[3]); ctx.fillRect(F3[0], F3[1], F3[2], F3[3]);
  pencil(ctx, SK2, span(t, tt.e10 - .1, tt.e10 + 1.3), { lw: 1.7 });
  pencil(ctx, SK3, span(t, tt.e10 + .6, tt.e11 + .2), { lw: 1.7 });
  // the big sketch: this film's timesheet in pencil, drawing itself (E.09), with the notes of the making
  ctx.save(); ctx.translate(PAPER1.x, PAPER1.y); ctx.rotate(PAPER1.rot + drift(t, .002, 3)); ctx.translate(-PAPER1.x, -PAPER1.y);
  ctx.fillStyle = rgba('#02040f', .45); ctx.fillRect(PAPER1.x - PAPER1.w / 2 + 14, PAPER1.y - PAPER1.h / 2 + 20, PAPER1.w, PAPER1.h);
  ctx.fillStyle = lin(ctx, 0, PAPER1.y - PAPER1.h / 2, 0, PAPER1.y + PAPER1.h / 2, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.fillRect(PAPER1.x - PAPER1.w / 2, PAPER1.y - PAPER1.h / 2, PAPER1.w, PAPER1.h);
  const a0 = tt.e9 + .1;
  pencil(ctx, SK_OUT, span(t, a0, a0 + .9), { lw: 2.4 });
  pencil(ctx, SK_LINES, span(t, a0 + .6, a0 + 1.9));
  SKG.lines.forEach((r, i) => { const u = span(t, a0 + 1.1 + i * .18, a0 + 1.4 + i * .18); if (u <= 0) return;
    T(ctx, String(i + 1), r[0] + SKG.w * .08, r[1] + r[3] * .7, { size: 34, serif: true, col: graphite(.85), align: 'center', a: u });
    caps(ctx, 'NO', r[0] + SKG.w * .2, r[1] + r[3] * .68, u, { size: 16, col: graphite(.8), spacing: .14 }); });
  caps(ctx, 'YOUR WEEK · 2050', SKG.x, SKG.y0 + SKG.w * .16, span(t, a0 + .7, a0 + 1.1), { size: 17, col: graphite(.8), align: 'center', spacing: .18 });
  pencil(ctx, SK_BOX, span(t, a0 + 1.7, a0 + 2.3));
  caps(ctx, 'HOURS:', SKG.box[0] + 12, SKG.box[1] + SKG.box[3] * .66, span(t, a0 + 2.0, a0 + 2.3), { size: 16, col: graphite(.85), spacing: .14 });
  pencil(ctx, SK_NOTE, span(t, a0 + 2.3, a0 + 3.0), { lw: 1.8 });
  caps(ctx, 'THE SHEET = THE SUN', SKG.x0 + 4, SKG.y0 - 50, span(t, a0 + 2.7, a0 + 3.0), { size: 15, col: graphite(.8), spacing: .16 });
  caps(ctx, 'YOUR CHOICE?', SKG.box[0] + SKG.box[2] * .7 - 30, SKG.box[1] + SKG.box[3] + 74, span(t, a0 + 2.5, a0 + 2.9), { size: 16, col: graphite(.85), spacing: .16 });
  ctx.restore();
  // a pencil lies beside the sketch
  ctx.save(); ctx.translate(992, 660); ctx.rotate(-1.62); ctx.fillStyle = rgba('#02040f', .4); ctx.fillRect(6, 6, 330, 16);
  ctx.fillStyle = lin(ctx, 0, -8, 0, 8, [[0, '#4a5698'], [.5, '#2d3a78'], [1, '#1a2352']]); ctx.fillRect(0, -8, 300, 16); ctx.fillStyle = GOLD.base; ctx.fillRect(300, -8, 12, 16); ctx.fillStyle = mixHex(PAPER.edge, '#8a6040', .3); ctx.fillRect(312, -8, 16, 16);
  ctx.fillStyle = PAPER.edge; ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(-34, 0); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#2c2a48'; ctx.beginPath(); ctx.moveTo(-24, -2.4); ctx.lineTo(-34, 0); ctx.lineTo(-24, 2.4); ctx.closePath(); ctx.fill(); ctx.restore();
  // E.11: the label slides onto the desk and is pinned ("pinned"): WAITLIST · PINNED COMMENT
  const li = expoOut(span(t, tt.waitlist - .2, tt.waitlist + .45));
  if (li > 0) {
    const [lx, ly, lw, lh] = LABEL, dx = -760 * (1 - li), pr = span(t, tt.pinned - .12, tt.pinned + .1), press = 1 - .025 * Math.sin(Math.PI * span(t, tt.pinned + .05, tt.pinned + .3));
    ctx.save(); ctx.translate(lx + lw / 2 + dx, ly + lh / 2); ctx.rotate(-.03 + .05 * (1 - li)); ctx.scale(press, press); ctx.translate(-lw / 2, -lh / 2);
    ctx.fillStyle = rgba('#02040f', .45); ctx.fillRect(12, 16, lw, lh); ctx.fillStyle = lin(ctx, 0, 0, 0, lh, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(0, 0, lw, lh);
    T(ctx, 'WAITLIST', 64, 74, { size: 56, serif: true, col: PAPER.ink });
    caps(ctx, 'PINNED COMMENT', 66, 118, 1, { size: 22, col: GOLD.shade, spacing: .24 });
    if (pr > 0) { const k = 1 + .9 * (1 - expoOut(pr)), py = 34; ctx.save(); ctx.globalAlpha *= clamp(pr * 3); ctx.fillStyle = rgba('#02040f', .5); ctx.beginPath(); ctx.ellipse(30 + 6 * k, py + 8 * k, 12 * k, 10 * k, 0, 0, 7); ctx.fill();
      ctx.fillStyle = rad(ctx, 26, py - 4, 16 * k, [[0, GOLD.core], [.5, GOLD.base], [1, GOLD.shade]]); ctx.beginPath(); ctx.arc(28, py, 12 * k, 0, 7); ctx.fill(); ctx.restore(); }
    ctx.restore();
  }
  ctx.restore();
}

// ================================================================ P  Monday morning returns: the town at dawn, the camera sinks to your window
const HWIN = WORLD.home, WC = [HWIN[0] + HWIN[2] / 2, HWIN[1] + HWIN[3] / 2];
// a breath of a push toward your block while the world grows out of the storyboard frame; the PORTAL then does the whole dive into the
// window in one even move (a separate push + portal stacked two zooms: seam Δ 22, this way ≤ 12)
function camP(t, tt) { const e = sineIO(span(t, tt.e12 - .7, tt.e12 + .9)); return { z: 1 + .05 * e, fx: WC[0], fy: WC[1], tx: 0, ty: 0 }; }
const winP = (t, tt) => { const c = camP(t, tt), r = K.viewRect(camW(c), .8, ...HWIN); return [r[0] + c.tx, r[1] + c.ty, r[2], r[3]]; };
function drawP(ctx, t, s, tt) {
  world(ctx, t, camP(t, tt), { dawn: .8 + .15 * sineIO(span(t, tt.e12 - .2, tt.morning + 1)), home: span(t, tt.morning - .08, tt.morning + .28), sheet: sunSheet({ glow: BOXGLOW }), you: null });
}

// ================================================================ Q  c01's table: rent PAID, your time card (four lines now, YOUR CHOICE), your hand
const RC = [720, 520, 330], CARD0 = [1255, 556, 290];
function cardState(t, tt) { const tY = tt.youGo, gr = span(t, tY + .1, tY + .3), e = quartIO(span(t, tY + .28, tY + 1.2));
  return { x: CARD0[0] + 40 * e, y: CARD0[1] - 70 * e, w: CARD0[2] * (1 + .16 * e), rot: .06 * (1 - quartIO(gr)), gr, lift: e, tY }; }
const camQ = (t, tt) => 1.025 + .045 * sineIO(span(t, tt.qA - .3, tt.e14 + 1.2));
function Qcard(t, tt) { const c = cardState(t, tt), z = camQ(t, tt), h = c.w * K.SHEET_AR; return zr([c.x - c.w / 2, c.y - h / 2, c.w, h], z, 980, 540); }
function drawQ(ctx, t, s, tt) {
  const c = cardState(t, tt), z = camQ(t, tt);
  ctx.save(); zoomAt(ctx, z, 980, 540);
  K.tableTop(ctx, t, { light: .85 + .15 * smooth(span(t, tt.qA - .4, tt.qA + .8)), cup: [1530, 250] });
  K.receipt(ctx, t, { x: RC[0], y: RC[1], w: RC[2], rot: -.05, stamp: span(t, tt.paid - .02, tt.paid + .38) });
  const sh = 1 + 2.2 * c.lift;
  ctx.save(); ctx.translate(10 * sh, 16 * sh); ctx.globalAlpha *= .4 - .15 * c.lift; ctx.fillStyle = P.night0; ctx.beginPath(); ctx.roundRect(c.x - c.w / 2, c.y - c.w * 1.25 / 2, c.w, c.w * 1.25, c.w * .05); ctx.fill(); ctx.restore();
  K.timesheet(ctx, t, { x: c.x, y: c.y, w: c.w, lit: 0, ink: .6, rot: c.rot, glow: false, lines: [0, 1, 2, 3].map(() => ({ fill: 1 })), box: { text: 'YOUR CHOICE', u: 1, a: .8 } });
  const reach = expoOut(span(t, c.tY - .45, c.tY + .12)), gx = c.x + c.w * .47, gy = c.y + c.w * .22;
  if (reach > 0) { const ang = -2.5, L = 112, tip = [gx - 8, gy], wx = tip[0] - Math.cos(ang) * L * 1.72, wy = tip[1] - Math.sin(ang) * L * 1.72;
    K.sleeveHand(ctx, lerp(wx + 640, wx, reach), lerp(wy + 420, wy, reach), ang, L, t, { pose: c.gr > .5 ? 'hold' : 'open', curl: c.gr * .35, light: .8 }); }
  ctx.restore();
}

// ================================================================ R  c01's street: to the workshop, card in hand, IN · BY CHOICE on "chose"
const YOU_H = 330, STOP = STREET.terminal - 86;
function youX(t, tt) {   // you walk at 230 px/s and glide to a stop left of the terminal (tA); once the card is in, you step in to the bench
  const tA = tt.chose - .55, v = 230, T0 = .5, inT = tt.chose + .5, k = clamp((t - (tA - T0)) / T0);
  const x0 = t < tA - T0 ? STOP - v * T0 / 2 - v * (tA - T0 - t) : STOP - v * T0 / 2 + v * T0 * (k - k * k / 2);
  const inside = sineIO(span(t, inT, inT + 1.3));
  return { x: x0 + 230 * inside, walk: x0 + 230 * inside, moving: t < tA - .08 || (inside > .02 && inside < .98), tA, inT };
}
function camR(t, tt) { const y = youX(t, tt), settle = sineIO(span(t, y.tA - 1.3, y.tA + .5)), into = sineIO(span(t, y.inT, y.inT + 1.8));
  return { x: lerp(y.x - 747, 870, settle) + 150 * into, y: 0, z: 1.22 + .12 * into, fx: 960, fy: 800 }; }
function drawR(ctx, t, s, tt) {
  const y = youX(t, tt), c = camR(t, tt), tC = tt.chose, card = span(t, tC - .45, tC - .1);
  K.street2050(ctx, t, { cam: c, dawn: .85, shopLamp: span(t, tC + .15, tC + .55), terminal: { text: 'IN · BY CHOICE', u: span(t, tC - .04, tC + .28), card }, termScale: 1.8 });
  K.view(ctx, c, 1, () => {
    const reach = sineIO(span(t, tC - .75, tC - .4)) * (1 - sineIO(span(t, tC + .1, tC + .55))), walking = y.moving && reach < .05;
    const o = walking ? { pose: 'walk', walk: K.walkPhase(y.walk, YOU_H), dir: 1, look: .12 } : { pose: 'stand', view: 'side', dir: 1, look: .18, armR: [lerp(.25, 1.42, reach), lerp(.2, 1.62, reach)] };
    const hands = K.you(ctx, y.x, STREET.gy, YOU_H, o);
    if (card <= 0 && hands && hands.R) { const [hx, hy] = hands.R; ctx.save(); ctx.translate(hx, hy); ctx.rotate(walking ? .1 * Math.sin(K.walkPhase(y.walk, YOU_H)) : -.2); ctx.fillStyle = SHEET.paper; ctx.fillRect(-9, -26, 22, 28); ctx.fillStyle = rgba(SHEET.ink2, .5); ctx.fillRect(-5, -20, 14, 2); ctx.fillRect(-5, -14, 14, 2); ctx.restore(); }
  });
}

// ================================================================ S  the receipt: the PAID stamp lifts off and becomes the question
const camS = (t, tt) => 1.02 + .035 * sineIO(span(t, tt.e15 - .4, tt.e16 + .6));
const recRot = (t) => -.05 + drift(t, .006, 2);                      // as K.receipt turns it
const STAMP_LOC = RC[2] * 1.36 * .17;                                   // the stamp field's centre below the receipt's centre (receipt-local)
const stampHome = (t) => { const r = recRot(t); return [RC[0] - Math.sin(r) * STAMP_LOC, RC[1] + Math.cos(r) * STAMP_LOC, r - .12]; };
const QPOS = [1262, 318];
function stampRect(t, tt) { const z = camS(t, tt), [x, y] = stampHome(t), p = [980 + (x - 980) * z, 540 + (y - 540) * z]; return [p[0] - 108, p[1] - 61, 216, 121.5]; }
function stamp(ctx, x, y, rot, k, q) {   // the receipt's PAID stamp (drawn as K.receipt draws it), centred at (x, y); q 0..1: PAID → a gold ?
  const w = RC[2], sw = w * .72, sh = w * 1.36 * .22;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  if (q < 1) { ctx.save(); ctx.globalAlpha *= 1 - smooth(q); ctx.strokeStyle = '#d99a1e'; ctx.lineWidth = w * .022; ctx.beginPath(); ctx.roundRect(-sw * .45, -sh * .42, sw * .9, sh * .84, 8); ctx.stroke();
    T(ctx, 'PAID', 0, sh * .2 - 18 * q, { size: w * .15, weight: 600, col: '#d99a1e', align: 'center', spacing: .2 }); ctx.restore(); }
  if (q > 0) { const e = expoOut(q); halo(ctx, 0, -sh * .3, 150 * e, .3 * e, GOLD.base, GOLD.core); T(ctx, '?', 0, sh * .62, { size: w * .52 * (.75 + .25 * e), serif: true, col: GW, align: 'center', a: smooth(q) }); }
  ctx.restore();
}
function drawS(ctx, t, s, tt) {
  const z = camS(t, tt), lu = span(t, tt.wage - .15, tt.wage + .75), q = span(t, tt.where - .12, tt.where + .4);
  ctx.save(); zoomAt(ctx, z, 980, 540);
  K.tableTop(ctx, t, { light: 1, cup: [1530, 250] });
  const v = smooth(span(t, tt.wage - .2, tt.where + .3)); if (v > 0) { ctx.fillStyle = rgba(NIGHT.a, .42 * v); ctx.fillRect(-W, -H, W * 3, H * 3); }
  K.receipt(ctx, t, { x: RC[0], y: RC[1], w: RC[2], rot: -.05, stamp: lu > 0 ? 0 : 1, empty: smooth(span(t, tt.wage + .1, tt.wage + .6)) });
  const [hx, hy, hr] = stampHome(t), e = quartIO(lu);
  if (lu > 0) { const x = lerp(hx, QPOS[0], e), y = lerp(hy, QPOS[1], e) - 90 * Math.sin(Math.PI * e), k = 1 + .55 * e;
    ctx.save(); ctx.globalAlpha *= .35 * (1 - q); ctx.fillStyle = P.night0; ctx.translate(18 * e, 26 * e); ctx.beginPath(); ctx.ellipse(x, y + 10, 120 * k, 40 * k, 0, 0, 7); ctx.fill(); ctx.restore();
    stamp(ctx, x, y, lerp(hr, 0, e), k, q); }
  else stamp(ctx, hx, hy, hr, 1, 0);
  ctx.restore();
  // Where does the money come from? (word by word, "money" gold), under the ?
  const ws = tt.qWords, words = ['Where ', 'does ', 'the ', 'money'], x0 = QPOS[0] - (measure(words.join(''), 66) / 2);
  let xx = x0; words.forEach((wd, i) => { const u = span(t, ws[i] - .08, ws[i] + .3); if (u > 0) maskLine(ctx, [[wd, i === 3 ? .95 : 0]], xx, 610, 66, rise(u), { glow: true }); xx += measure(wd, 66); });
  const w2 = ['come ', 'from?'], x2 = QPOS[0] - measure(w2.join(''), 66) / 2; xx = x2;
  w2.forEach((wd, i) => { const u = span(t, ws[4 + i] - .08, ws[4 + i] + .3); if (u > 0) maskLine(ctx, [[wd, 0]], xx, 692, 66, rise(u), { glow: true }); xx += measure(wd, 66); });
}

// ================================================================ T  NEXT FILM · the end picture: the timesheet sun over the night town, you on the walkway
const NF = [128, 236, 540, 303.75], NFR = 18;
const camT = (t, tt) => ({ z: Math.pow(1 + .035 * sineIO(span(t, tt.e16 - .5, tt.dur)), 2.5), fx: 960, fy: 600, ty: 0 });
function drawT(ctx, t, s, tt) {
  const t0 = tt.e16 - .5, p = clamp((t - t0) / (tt.dur - t0));
  world(ctx, t, camT(t, tt), { dawn: .1, home: 1, sheet: sunSheet({ glow: BOXGLOW + .08 * Math.sin(t * .7) }),
    you: { x: 960 - 4 * p, y: WORLD.gy + 2 - 14 * p, h: 134 - 22 * p, walk: 34 * Math.max(0, t - t0), view: 'back', look: .25 } });
  // the NEXT FILM card (the receipt with its ?, live), its captions; all of it sinks away before the end picture
  const ex = smooth(span(t, tt.end - .65, tt.end - .05)); if (ex >= 1) return;
  ctx.save(); ctx.globalAlpha *= 1 - ex; ctx.translate(0, 36 * expoIn(ex));
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(NF[0] + 10, NF[1] + 16, NF[2], NF[3], NFR); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(NF[0], NF[1], NF[2], NF[3], NFR); ctx.clip(); ctx.translate(NF[0], NF[1]); ctx.scale(NF[2] / W, NF[2] / W); drawS(ctx, t, s, tt); ctx.restore();
  const eu = smooth(span(t, tt.e16 + .7, tt.e16 + 1.2)); if (eu > 0) { ctx.strokeStyle = rgba(GOLD.lit, .8 * eu); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(NF[0], NF[1], NF[2], NF[3], NFR); ctx.stroke(); }
  caps(ctx, 'NEXT FILM', NF[0] + 2, NF[1] - 28, span(t, tt.nextFilm - .1, tt.nextFilm + .3), { size: 30, col: KG, spacing: .32 });
  const words = [['Your ', 0, tt.yourMoney], ['Money ', .95, tt.money], ['in ', 0, tt.in50], ['2050', 0, tt.y2050]];
  let xx = NF[0]; words.forEach(([wd, warm, tw]) => { const u = span(t, tw - .08, tw + .3); if (u > 0) maskLine(ctx, [[wd, warm]], xx, NF[1] + NF[3] + 92, 70, rise(u), { glow: true }); xx += measure(wd, 70); });
  ctx.restore();
}

export default async function c10(Tm, R) {
  const G = (ph, after) => Tm.G(ph, 0, after);
  const tt = {};
  tt.e1 = R['E.01']; tt.who = G('who writes', tt.e1); tt.box = G('that box', tt.who); tt.lPush = tt.e1 + .65;     // c09's card lands on the sun until E.01 + .8
  tt.e2 = R['E.02']; tt.mach = G('a machine', tt.e2);
  tt.e3 = R['E.03']; tt.people = G('the people', tt.e3); tt.workWith = G('work with', tt.people); tt.wStart = tt.e3 + .62; tt.wEnd = tt.workWith + .1;
  tt.e4 = R['E.04']; tt.k9 = []; { let a = tt.e4 - .05; for (const w of ['work', 'becomes', 'a', 'choice', 'the', 'day', 'you', 'can', 'afford', 'to', 'say', 'no']) { a = G(w, a); tt.k9.push(a); a += .01; } }
  tt.e5 = R['E.05']; tt.everyNo = G('every no', tt.e5); tt.win = G('you win', tt.everyNo); tt.together = G('together', tt.win); tt.brings = G('brings', tt.together); tt.closer = G('closer', tt.brings);
  tt.flash = [tt.everyNo + .22, tt.win + .06, tt.together + .12, tt.together + .5];
  tt.e6 = R['E.06']; tt.arrival = G('the arrival', tt.e6); tt.superi = G('superintelligence', tt.arrival); tt.goes = G('goes well', tt.superi); tt.everybody = G('everybody', tt.goes);
  tt.e7 = R['E.07']; tt.where7 = G('where work', tt.e7); tt.choice7 = G('your choice', tt.where7);
  tt.e8 = R['E.08']; tt.subscribe = G('subscribe', tt.e8);
  tt.e9 = R['E.09']; tt.e10 = R['E.10']; tt.e11 = R['E.11']; tt.waitlist = G('waitlist', tt.e11); tt.pinned = G('pinned', tt.waitlist);
  tt.e12 = R['E.12']; tt.morning = G('morning', tt.e12);
  tt.e13 = R['E.13']; tt.paid = G('paid', tt.e13); tt.qA = tt.e13 - .55;
  tt.e14 = R['E.14']; tt.youGo = G('you go', tt.e14); tt.chose = G('chose to', tt.youGo);
  tt.e15 = R['E.15']; tt.wage = G('wage', tt.e15); tt.where = G('where does', tt.wage);
  tt.qWords = []; { let a = tt.where - .01; for (const w of ['where', 'does', 'the', 'money', 'come', 'from']) { a = G(w, a); tt.qWords.push(a); a += .01; } }
  tt.e16 = R['E.16']; tt.nextFilm = G('next film', tt.e16); tt.yourMoney = G('your money', tt.nextFilm); tt.money = G('money', tt.yourMoney); tt.in50 = G('in twenty', tt.money); tt.y2050 = G('twenty fifty', tt.money);
  tt.end = R['END']; tt.dur = Tm.duration;
  const L = { id: 'E.01', draw: (ctx, t, s) => drawL(ctx, t, s, tt),
    out: { k: 'fn', lead: .6, dur: 1.7, fn: K.shrinkFn([0, 0, W, H], (t) => frameO(t, tt), { ease: K.trapEase(.3), fadeFrom: .5, fadeTo: .97, radius: 10 }) } };
  const O = { id: 'E.09', draw: (ctx, t, s) => drawO(ctx, t, s, tt),
    out: { k: 'fn', lead: 1, dur: 1.6, fn: K.morphFn((t) => frameO(t, tt), [0, 0, W, H], { ease: K.trapEase(.3), pushA: .96, radius: 10, fade: .05 }) } };
  const Pp = { id: 'E.12', draw: (ctx, t, s) => drawP(ctx, t, s, tt),
    out: { k: 'portal', lead: 1.22, dur: 3.0, ease: B3.lateEase(.5), dimA: 1, dimFrom: 0, dimCol: NIGHT.a, fadeTo: .3, win: (t) => winP(t, tt) } };
  const Q = { id: 'E.13', pre: .55, draw: (ctx, t, s) => drawQ(ctx, t, s, tt), out: { k: 'fn', lead: .35, dur: 1.3, fn: K.revealFn((t) => Qcard(t, tt), { pushA: 1.08, radius: 14 }) } };
  const Rr = { id: 'E.14', pre: -.6, draw: (ctx, t, s) => drawR(ctx, t, s, tt),
    out: { k: 'fn', lead: .4, dur: 1.35, fn: K.shrinkFn([0, 0, W, H], (t) => stampRect(t, tt), { ease: K.trapEase(.3), fadeFrom: .45, fadeTo: .95, radius: 14 }) } };
  const S = { id: 'E.15', draw: (ctx, t, s) => drawS(ctx, t, s, tt), out: { k: 'fn', lead: .55, dur: 1.45, fn: K.shrinkFn([0, 0, W, H], NF, { ease: K.trapEase(.3), fadeFrom: .995, fadeTo: 1, radius: NFR }) } };
  const Tt = { id: 'E.16', draw: (ctx, t, s) => drawT(ctx, t, s, tt) };
  return [L, O, Pp, Q, Rr, S, Tt];
}
