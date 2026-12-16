// Film 108 · c05 IT SEES (3.01–3.11 + K2 / K2e).
// S1 '3.01' chapter IT SEES: the eye opens wide (a slit first)             carrier: IRIS out of the pupil →
// S2 '3.02' THE GOLF SWING face-on in her phone's frame, the club head leaves a cyan trail · WHAT AM I DOING WRONG? flies to the eye ·
//    3.03 ANSWER 1 dims: NOT MUCH HELP · 3.04 her prompt THINK LIKE A GOLF COACH flies in   carrier: CUT on the same picture (K2e) or the
//    clip K2 opens out of her frame
// S3 'K2e' (ersatz) the swing freezes, a cyan ring on her knee: ANSWER 2 · HER KNEE          carrier: SLIDE →
// S4 '3.05' DRONE FOOTAGE of a construction site at night · 3.06 Ethan Mollick's real post · 3.07 cyan inset zooms open on two problems:
//    NOT ASKED FOR · 3.08 his verdict marked in the post                    carrier: PULL into the leitbild eye →
// S5 '3.09' SUBSCRIBE: the leitbild at dusk, SO THAT SUPERINTELLIGENCE GOES WELL FOR EVERYBODY · 3.11 a gold ring breathes: SUBSCRIBE
//    carrier: IRIS out of the gold ring → c06
import * as K from '../lib/f108_kit.mjs';
import { clipShot, openFn } from './clips108.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, rise, caps, big, T, GOLD, CYAN, AMBER, NIGHT, INK, STEEL, LT } = K;
const { lab, env, drift, halo } = K;

// ======================================================================= the golf swing (face-on), IK arms so both hands hold the club
const GX = 680, GY = 820, GH = 460, SWP = 3.4;
// swing angle φ (0 = address, + = backswing to screen right, − = follow-through) and wrist hinge δ
function swingAt(tt) {
  const p = ((tt % SWP) + SWP) % SWP;
  if (p < .5) return [0, 0];
  if (p < 1.7) { const k = sineIO((p - .5) / 1.2); return [2.35 * k, .75 * k]; }                       // backswing, slow
  if (p < 2.0) { const k = quartIO((p - 1.7) / .3); return [lerp(2.35, -2.3, k), lerp(.75, -.35, k)]; }   // downswing, fast
  if (p < 2.6) return [-2.3 - .05 * Math.sin((p - 2) * 3), -.35];                                      // finish, held
  const k = sineIO((p - 2.6) / .8); return [lerp(-2.3, 0, k), lerp(-.35, 0, k)];                      // back to address
}
function ik(sx, sy, hx, hy, l1, l2, bend) {
  const dx = hx - sx, dy = hy - sy, d = Math.min(l1 + l2 - 1e-4, Math.hypot(dx, dy)), th = Math.atan2(dx, dy);
  const al = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), s1 = th + bend * al;
  const ex = sx + Math.sin(s1) * l1, ey = sy + Math.cos(s1) * l1; return [s1, Math.atan2(hx - ex, hy - ey)];
}
// golfer(ctx, t, o) → { head: club head, knee: lead knee } in screen space. o { freeze (time to freeze at), trail 0..1 }
function golfer(ctx, t, o = {}) {
  const tt = o.freeze != null ? Math.min(t, o.freeze) : t, [ph, dl] = swingAt(tt), R = .3, C = .44;
  const hx = Math.sin(ph) * R, hy = -.74 + Math.cos(ph) * R;
  const armR = ik(.098, -.74, hx, hy, .17, .155, -1), armL = ik(-.098, -.74, hx, hy, .17, .155, 1);
  const clubAt = (q) => { const [a, d] = swingAt(q), x = Math.sin(a) * R, y = -.74 + Math.cos(a) * R; return [GX + (x + Math.sin(a + d) * C) * GH, GY + (y + Math.cos(a + d) * C) * GH]; };
  // the cyan trail of the club head (what the machine tracks)
  if ((o.trail ?? 1) > 0 && (o.freeze == null || t < o.freeze + .3)) { const pts = []; for (let i = 14; i >= 0; i--) pts.push(clubAt(tt - i * .025)); K.trail(ctx, pts, o.trail ?? 1); }
  K.person(ctx, GX, GY, GH, { long: true, rim: AMBER.lit, armR, armL, look: .05 });
  // the club (shaft + head) over the hands
  const H0 = [GX + hx * GH, GY + hy * GH], hd = clubAt(tt);
  ctx.strokeStyle = rgba(P.cream, .9); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...H0); ctx.lineTo(...hd); ctx.stroke();
  ctx.fillStyle = STEEL.lit; ctx.beginPath(); ctx.ellipse(hd[0], hd[1], 14, 7, ph + dl, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(AMBER.lit, .95); ctx.beginPath(); ctx.arc(H0[0], H0[1], 9, 0, 7); ctx.fill();
  return { head: hd, knee: [GX - .05 * GH, GY - .23 * GH] };
}
function ball(ctx, t, freeze) {
  const tt = freeze != null ? Math.min(t, freeze) : t, p = ((tt % SWP) + SWP) % SWP;
  let x = GX + 4, y = GY - 6, a = 1;
  if (p > 1.86 && p < 3.2) { const f = (p - 1.86) / 1.0; x += 1100 * f; y -= 420 * Math.sin(Math.PI * Math.min(1, f) * .9); a = 1 - span(f, .7, 1); }
  else if (p >= 3.2 || p < .2) a = span(p >= 3.2 ? p - 3.2 : p + .2, 0, .3);
  if (a <= 0) return; ctx.fillStyle = rgba(P.cream, a); ctx.beginPath(); ctx.arc(x, y, 8, 0, 7); ctx.fill();
}
const VF = [300, 150, 780, 690], EYE = [1480, 250, 64], PANEL = [1180, 370, 600, 170];
export function golfScene(ctx, t, s, o = {}) {
  K.stage(ctx, t, { glow: [GX, 460, 900, .38], col: AMBER.shade, stars: 30 });
  ctx.fillStyle = K.lin(ctx, 0, GY - 20, 0, H, [[0, mixHex(NIGHT.b, '#1d3a2c', .35)], [1, P.night0]]); ctx.fillRect(-W, GY - 4, W * 3, H);
  ctx.fillStyle = rgba(P.night0, .8); ctx.fillRect(1500, GY - 160, 4, 160); ctx.fillStyle = rgba(GOLD.lit, .8); ctx.beginPath(); ctx.moveTo(1504, GY - 160); ctx.lineTo(1560, GY - 142); ctx.lineTo(1504, GY - 124); ctx.fill();
  ball(ctx, t, o.freeze); const g = golfer(ctx, t, o);
  K.viewfinder(ctx, ...VF, t, o.vf ?? 1, { label: 'HER PHONE' });
  return g;
}
function answerPanel(ctx, t, n, u, o = {}) {
  if (u <= 0) return; const [x, y, w, h] = PANEL, e = expoOut(clamp(u)), dim = o.dim ?? 0;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (1 - .55 * dim); ctx.translate(0, (1 - e) * 40);
  K.panel(ctx, x, y, w, h, 1, { fa: .85, edge: CYAN.body, ea: .5 });
  caps(ctx, `ANSWER ${n}`, x + 28, y + 42, 1, { size: 20, col: CYAN.core, spacing: .2 });
  for (let i = 0; i < 3; i++) { ctx.fillStyle = rgba(o.hot ? CYAN.body : P.cream, o.hot ? .7 : .28); ctx.beginPath(); ctx.roundRect(x + 28, y + 72 + i * 28, (w - 56) * [.92, .78, .55][i], 12, 6); ctx.fill(); }
  ctx.restore();
}

// ======================================================================= the construction site (drone view), drawn in a 960×540 box
function site(ctx, t) {
  ctx.fillStyle = K.lin(ctx, 0, 0, 0, 540, [[0, mixHex(NIGHT.c, '#3a2a1c', .3)], [1, mixHex(NIGHT.a, '#2a1d14', .4)]]); ctx.fillRect(0, 0, 960, 540);
  for (const [x, y, r] of [[230, 330, 260], [700, 300, 240], [480, 120, 200]]) halo(ctx, x, y, r, .32, AMBER.shade, AMBER.base);
  // site fence + dirt tracks
  ctx.strokeStyle = rgba(AMBER.lit, .35); ctx.lineWidth = 2; ctx.setLineDash([8, 8]); ctx.strokeRect(40, 40, 880, 460); ctx.setLineDash([]);
  ctx.strokeStyle = rgba(P.cream, .08); ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(40, 470); ctx.quadraticCurveTo(400, 420, 920, 470); ctx.stroke();
  // the building skeleton: three slabs, columns (3/4 view)
  for (let k = 0; k < 3; k++) { const y0 = 360 - k * 78; ctx.fillStyle = mixHex(STEEL.shade, NIGHT.d, .35 + k * .1); ctx.beginPath(); ctx.moveTo(150, y0); ctx.lineTo(470, y0); ctx.lineTo(540, y0 - 40); ctx.lineTo(220, y0 - 40); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(STEEL.lit, .55); ctx.fillRect(150, y0, 320, 4); for (const cx of [160, 260, 360, 460]) { ctx.fillStyle = rgba(STEEL.base, .8); ctx.fillRect(cx, y0, 8, 70); } }
  // the open edge of the top slab (no railing) and a worker near it
  const wx = 505 + 12 * Math.sin(t * .7); person2(ctx, wx, 162, 1.0, t);
  // the crane: tower, jib, the swinging load; a worker below it
  ctx.strokeStyle = rgba(STEEL.lit, .85); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(760, 470); ctx.lineTo(760, 70); ctx.moveTo(610, 74); ctx.lineTo(940, 74); ctx.stroke();
  ctx.lineWidth = 1.5; for (let y = 90; y < 470; y += 26) { ctx.beginPath(); ctx.moveTo(752, y); ctx.lineTo(768, y + 26); ctx.stroke(); }
  const lx = 860 + 14 * Math.sin(t * .9), ly = 250; ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(860, 74); ctx.lineTo(lx, ly); ctx.stroke();
  ctx.fillStyle = rgba(STEEL.base, .95); ctx.fillRect(lx - 34, ly, 68, 30);
  person2(ctx, 850 + 18 * Math.sin(t * .5 + 1), 420, 1.0, t + 2);
  // more workers on the ground
  for (const [x, y, ph] of [[180, 440, 0], [320, 470, 3], [600, 455, 5]]) person2(ctx, x + 20 * Math.sin(t * .4 + ph), y, .9, t + ph);
  // the drone's view: a faint scan line
  const sy = (t * 60) % 540; ctx.fillStyle = rgba(P.cream, .05); ctx.fillRect(0, sy, 960, 3);
}
function person2(ctx, x, y, s, t) {   // a worker from above: amber body, white hard hat
  ctx.fillStyle = rgba(AMBER.base, .95); ctx.beginPath(); ctx.roundRect(x - 7 * s, y - 22 * s, 14 * s, 22 * s, 6 * s); ctx.fill();
  ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(x, y - 26 * s, 6.5 * s, 0, 7); ctx.fill();
}
// the footage box: site at (x, y) scaled; insets = [[cx, cy (site coords), bx, by, bw, bh (screen), u]]
function footage(ctx, t, x, y, sc, insets = []) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, 960 * sc, 540 * sc); ctx.clip(); ctx.translate(x, y); ctx.scale(sc, sc); site(ctx, t); ctx.restore();
  ctx.strokeStyle = rgba(P.cream, .3); ctx.lineWidth = 2; ctx.strokeRect(x, y, 960 * sc, 540 * sc);
  for (const [cx, cy, bx, by, bw, bh, u] of insets) { if (u <= 0) continue; const e = expoOut(clamp(u)), z = 2.6, sx = x + cx * sc, sy = y + cy * sc, rw = bw / z, rh = bh / z;
    ctx.save(); ctx.globalAlpha *= clamp(u * 2);
    ctx.strokeStyle = rgba(CYAN.core, .95); ctx.lineWidth = 2.5; ctx.strokeRect(sx - rw / 2, sy - rh / 2, rw, rh);
    const X = lerp(sx - rw / 2, bx, e), Y = lerp(sy - rh / 2, by, e), Wd = lerp(rw, bw, e), Hd = lerp(rh, bh, e);
    ctx.strokeStyle = rgba(CYAN.body, .5); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(sx - rw / 2, sy - rh / 2); ctx.lineTo(X, Y); ctx.moveTo(sx + rw / 2, sy + rh / 2); ctx.lineTo(X + Wd, Y + Hd); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.rect(X, Y, Wd, Hd); ctx.clip(); ctx.fillStyle = NIGHT.a; ctx.fillRect(X, Y, Wd, Hd);
    const k = Wd / rw * sc; ctx.translate(X + Wd / 2, Y + Hd / 2); ctx.scale(k, k); ctx.translate(-cx, -cy); site(ctx, t); ctx.restore();
    ctx.strokeStyle = rgba(CYAN.core, .95); ctx.lineWidth = 3; ctx.strokeRect(X, Y, Wd, Hd); ctx.restore(); }
}

export default async function c05(Tm, R) {
  // ================================================================ S1 IT SEES
  const S1 = { id: '3.01', out: { k: 'iris', lead: .45, dur: 1.1, c: [960, 520, 60] },
    draw(ctx, t, s) {
      K.stage(ctx, t, { glow: [960, 520, 1100, .45], stars: 90 });
      const op = sineIO(span(t, s.a - .3, s.a + 1.1)), k = sineIO(span(t, s.a, s.b + .5));
      K.eye(ctx, 960, 520, 190 + 20 * k, t, { open: op, listen: .2, look: [0, .1] });
      K.chapter(ctx, t, 'IT SEES', 'WHAT PEOPLE DID WITH IT', 960, 200, env(t, s.a - .1, s.b + .2, .6, .4));
    } };

  // ================================================================ S2 THE GOLF SWING
  const S2 = { id: '3.02', out: (n) => (n && n.id === 'K2' ? { k: 'fn', lead: .5, dur: 1.1, fn: openFn([VF[0], VF[1], VF[2]]) } : { k: 'cut' }),
    draw(ctx, t, s) {
      const tW = s.w('doing wrong'), t3 = s.r('3.03'), tH = s.w('help much'), t4 = s.r('3.04'), tC = s.w('golf coach');
      golfScene(ctx, t, s, { vf: span(t, s.a - .2, s.a + .6) });
      K.eye(ctx, ...EYE, t, { a: span(t, s.a + .3, s.a + 1), open: span(t, s.a + .5, s.a + 1.3), listen: span(t, tW - .2, tW + .6) * (1 - span(t, t3, t3 + .5)) + span(t, tC, tC + .6), look: [-.8, .5] });
      // her question flies to the eye
      const qu = span(t, tW - .5, tW + .1), qf = sineIO(span(t, tW + .4, tW + 1.3));
      if (qu > 0 && qf < 1) K.chip(ctx, 'WHAT AM I DOING WRONG?', lerp(1180, EYE[0], qf), lerp(720, EYE[1], qf), qu * (1 - qf), { col: AMBER, size: 22 });
      // answer 1, then it dims
      answerPanel(ctx, t, 1, span(t, t3 - .3, t3 + .4), { dim: span(t, tH - .2, tH + .4) });
      lab(ctx, 'NOT MUCH HELP', PANEL[0] + PANEL[2] / 2, PANEL[1] + PANEL[3] + 50, span(t, tH - .1, tH + .4) * (1 - span(t, t4 + .2, t4 + .6)), { size: 22, col: AMBER.lit });
      // the coach prompt flies in
      const cu = span(t, t4 - .1, t4 + .5), cf = sineIO(span(t, tC + .2, tC + 1.2));
      if (cu > 0 && cf < 1) K.chip(ctx, 'THINK LIKE A GOLF COACH', lerp(1480, EYE[0], cf), lerp(640, EYE[1] + 20, cf), cu * (1 - cf), { col: AMBER, size: 24 });
    } };
  const SK2 = clipShot(Tm, R, 'K2', '3.05', { into: [100, 240, 900] });

  // ================================================================ S3 K2e: the knee
  const S3 = { id: 'K2e', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tK = s.w('her knee');
      let fz = Math.floor(s.a / SWP) * SWP + 1.84; if (fz < s.a) fz += SWP; const g = golfScene(ctx, t, s, { freeze: fz });
      K.eye(ctx, ...EYE, t, { listen: .4, look: [-.8, .5] });
      answerPanel(ctx, t, 2, span(t, s.a - .2, s.a + .5), { hot: true });
      const ku = span(t, tK - .4, tK + .2), [kx, ky] = g.knee;
      if (ku > 0) { halo(ctx, kx, ky, 120, .5 * ku, CYAN.deep, CYAN.body);
        ctx.strokeStyle = rgba(CYAN.core, ku); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(kx, ky, 46 + 5 * Math.sin(t * 4), 0, 7); ctx.stroke();
        K.pointer(ctx, PANEL[0], PANEL[1] + PANEL[3] - 20, kx + 50, ky - 10, ku, CYAN.core); }
      lab(ctx, 'ANSWER 2 · HER KNEE', PANEL[0] + PANEL[2] / 2, PANEL[1] + PANEL[3] + 50, span(t, tK - .2, tK + .4), { size: 24, col: CYAN.core });
    } };

  // ================================================================ S4 THE DRONE FOOTAGE
  const FB = [90, 250, .94];   // footage box x, y, scale (902 × 508)
  const S4 = { id: '3.05', out: { k: 'pull', lead: .5, dur: 1.2, win: [LT.eye[0] - 70, LT.eye[1] - 40, 140, 79], ease: sineIO },
    draw(ctx, t, s) {
      const tM = s.w('more than you asked'), t6 = s.r('3.06'), tD = s.w('drone footage'), tS = s.w('safety rules'), t7 = s.r('3.07'), tCl = s.w('close-ups'), t8 = s.r('3.08'), tV = s.w('visual understanding');
      K.stage(ctx, t, { glow: [560, 500, 900, .35], col: AMBER.shade, stars: 30 });
      const k = sineIO(span(t, s.a - .5, t6 + .5));
      ctx.save(); K.zoomAt(ctx, lerp(1.25, 1, k), 540, 500);
      footage(ctx, t, FB[0], FB[1], FB[2], [[525, 150, 112, 270, 300, 176, span(t, tCl - .3, tCl + .6)], [860, 290, 566, 566, 290, 170, span(t, tCl + .2, tCl + 1.1)]]);
      ctx.restore();
      caps(ctx, 'DRONE FOOTAGE', FB[0] + 4, FB[1] - 22, span(t, tD - .3, tD + .3), { size: 20, col: P.cream, spacing: .2 });
      K.eye(ctx, 1460, 330, 60, t, { a: span(t, s.a - .2, s.a + .5) * (1 - span(t, t6 - .3, t6 + .2)), listen: .3, look: [-.8, .4] });
      lab(ctx, 'MORE THAN YOU ASKED FOR', 1460, 470, env(t, tM - .2, t6 + .1, .5, .4), { size: 22, col: CYAN.core });
      // his real post; the chip of his question
      const pu = span(t, t6 - .2, t6 + .6);
      K.postCard(ctx, t, 'F10', { x: 1080, y: 290, w: 740, u: pu, marks: [['add inset zooms', tCl, .9], ['The visual understanding was impressively high.', tV - .2, 1.3]], tilt: .012 });
      K.chip(ctx, 'HOW SHOULD THE SAFETY RULES CHANGE?', 1450, 790, span(t, tS - .3, tS + .3) * (1 - span(t, t7 - .3, t7)), { col: AMBER, size: 20 });
      lab(ctx, 'CLOSE-UPS · NOT ASKED FOR', 540, 800, span(t, tCl + .4, tCl + 1) * (1 - span(t, t8 - .3, t8)), { size: 22, col: CYAN.core });
      void t8;
    } };

  // ================================================================ S5 SUBSCRIBE (leitbild at dusk)
  const RING = [1500, 300, 58];
  const S5 = { id: '3.09', out: { k: 'iris', lead: .45, dur: 1.1, c: RING },
    draw(ctx, t, s) {
      const tO = s.w('one reason'), tE = s.w('everybody'), t10 = s.r('3.10'), tSu = s.w('subscribe');
      const k = sineIO(span(t, s.a - .5, s.b + .5));
      K.leit(ctx, t, { cam: { x: drift(t, 8, 1) - 30 * k, y: drift(t, 4, 2) + 20 * k, z: 1.02 + .04 * k }, dusk: .45 + .35 * k, listen: .3, rings: .8 });
      lab(ctx, 'THIS CHANNEL · ONE REASON', 1840, 250, env(t, tO - .4, t10 - .2, .5, .4), { size: 24, col: P.cream, align: 'right' });
      lab(ctx, 'SO THAT SUPERINTELLIGENCE', 1840, 294, env(t, tO + .6, t10 + .4, .5, .4) * span(t, tE - 2.5, tE - 1.5), { size: 24, col: GOLD.lit, align: 'right' });
      lab(ctx, 'GOES WELL FOR EVERYBODY', 1840, 338, env(t, tO + .6, t10 + .4, .5, .4) * span(t, tE - 1.5, tE - .5), { size: 24, col: GOLD.lit, align: 'right' });
      const su = span(t, tSu - .6, tSu + .1);
      if (su > 0) { const [rx, ry, rr] = RING; halo(ctx, rx, ry, 150, .5 * su, GOLD.base, GOLD.core); ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, su); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(rx, ry, rr + 4 * Math.sin(t * 3), 0, 7); ctx.stroke(); ctx.restore(); lab(ctx, 'SUBSCRIBE', rx, ry + 110, su, { size: 24 }); }
    } };

  return [S1, S2, SK2, S3, S4, S5];
}
