// Film 108 · c06 IT BUILDS (4.01–4.07 + K3 / K3e–K3f).
// S1 '4.01' chapter IT BUILDS: the eye's rings flatten into a blueprint grid · 4.02 a house draws itself in cyan lines   carrier: PORTAL
//    into the house's window →
// S2 '4.03' THE HOUSE TOUR: Justine Moore's real post; a listing (A LINK) becomes a floor plan, a camera path walks through it with sound
//    rings: VIDEO TOUR · WITH SOUND · 4.04 earlier models ✗ ✗ ✗ ✗ · 4.05 6.3 ✓ · 9 HOURS AFTER LAUNCH (her words marked)   carrier: SLIDE →
// S3 '4.06' THE FIDGET SPINNER: a cyan wireframe turns on a streamer's screen · 4.07 it floats out of the screen   carrier: CUT on the
//    spinner (K3e) or the clip K3 opens out of the screen
// S4 'K3e' (ersatz) a 3D printer lays it down layer by layer in amber · K3f a second one: ×2      carrier: IRIS out of the second hub →
import { Path2D, PathOp } from '@napi-rs/canvas';
import * as K from '../lib/f108_kit.mjs';
import { clipShot, openFn } from './clips108.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, rise, caps, big, T, GOLD, CYAN, AMBER, NIGHT, INK, STEEL, PAPER } = K;
const { lab, env, drift, halo } = K;

// the fidget spinner outline (unit size: hub r .3, three lobes)
let SPIN = null;
function spinPath() {
  if (SPIN) return SPIN; let p = new Path2D(); p.arc(0, 0, .42, 0, Math.PI * 2);
  for (let i = 0; i < 3; i++) { const a = i * Math.PI * 2 / 3 - Math.PI / 2, q = new Path2D(); q.arc(Math.cos(a) * .72, Math.sin(a) * .72, .36, 0, Math.PI * 2); p = p.op(q, PathOp.Union);
    const b = new Path2D(); b.moveTo(Math.cos(a - .5) * .3, Math.sin(a - .5) * .3); b.lineTo(Math.cos(a - .32) * .8, Math.sin(a - .32) * .8); b.lineTo(Math.cos(a + .32) * .8, Math.sin(a + .32) * .8); b.lineTo(Math.cos(a + .5) * .3, Math.sin(a + .5) * .3); b.closePath(); p = p.op(b, PathOp.Union); }
  SPIN = p; return p;
}
// spinner(ctx, x, y, r, rot, o): o { mode 'wire' | 'solid', a, squash (y scale: a tilted view), layers (solid: stacked height px) }
function spinner(ctx, x, y, r, rot, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const sq = o.squash ?? 1, sp = spinPath();
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  if (o.mode === 'solid') {
    const L = o.layers ?? 0, n = Math.max(1, Math.round(L / 2));
    for (let i = 0; i < n; i++) { ctx.save(); ctx.translate(0, -i * 2); ctx.scale(r, r * sq); ctx.rotate(rot); ctx.fillStyle = i === n - 1 ? AMBER.lit : mixHex(AMBER.shade, AMBER.base, i / n); ctx.fill(sp); ctx.restore(); }
    ctx.save(); ctx.translate(0, -(n - 1) * 2); ctx.scale(r, r * sq); ctx.rotate(rot); ctx.fillStyle = rgba(NIGHT.a, .9); for (let i = -1; i < 3; i++) { const aa = i * Math.PI * 2 / 3 - Math.PI / 2; ctx.beginPath(); ctx.arc(i < 0 ? 0 : Math.cos(aa) * .72, i < 0 ? 0 : Math.sin(aa) * .72, i < 0 ? .2 : .2, 0, 7); ctx.fill(); } ctx.restore();
  } else {
    halo(ctx, 0, 0, r * 2.2, .3, CYAN.deep, CYAN.body);
    for (const [dy, al] of [[r * .16, .35], [0, 1]]) { ctx.save(); ctx.translate(0, dy); ctx.scale(r, r * sq); ctx.rotate(rot); ctx.lineWidth = 2.5 / r; ctx.strokeStyle = rgba(CYAN.core, al); ctx.stroke(sp);
      for (let i = -1; i < 3; i++) { const aa = i * Math.PI * 2 / 3 - Math.PI / 2; ctx.beginPath(); ctx.arc(i < 0 ? 0 : Math.cos(aa) * .72, i < 0 ? 0 : Math.sin(aa) * .72, .2, 0, 7); ctx.stroke(); } ctx.restore(); }
    ctx.strokeStyle = rgba(CYAN.body, .35); ctx.lineWidth = 1.2; for (let i = 0; i < 3; i++) { const aa = rot + i * Math.PI * 2 / 3 - Math.PI / 2, px = Math.cos(aa) * .72 * r, py = Math.sin(aa) * .72 * r * sq; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + r * .16); ctx.stroke(); }
  }
  ctx.restore();
}

// a house drawn in cyan lines (2-point-ish), draw 0..1
function house(ctx, x, y, s, u, t) {
  if (u <= 0) return; const segs = [[[-1, 0], [1, 0]], [[1, 0], [1, -.9]], [[1, -.9], [-1, -.9]], [[-1, -.9], [-1, 0]], [[-1.12, -.86], [0, -1.6]], [[0, -1.6], [1.12, -.86]],
    [[-.7, 0], [-.7, -.5]], [[-.7, -.5], [-.35, -.5]], [[-.35, -.5], [-.35, 0]], [[.2, -.62], [.7, -.62]], [[.7, -.62], [.7, -.3]], [[.7, -.3], [.2, -.3]], [[.2, -.3], [.2, -.62]], [[.6, -1.25], [.6, -1.5]], [[.6, -1.5], [.78, -1.5]], [[.78, -1.5], [.78, -1.12]]];
  ctx.save(); ctx.translate(x, y); ctx.lineCap = 'round'; halo(ctx, 0, -.7 * s, s * 2.2, .3 * u, CYAN.deep, CYAN.body);
  segs.forEach(([p, q], i) => { const k = span(u, i / segs.length * .8, i / segs.length * .8 + .2); if (k <= 0) return; ctx.strokeStyle = rgba(CYAN.core, .95); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(p[0] * s, p[1] * s); ctx.lineTo(lerp(p[0], q[0], k) * s, lerp(p[1], q[1], k) * s); ctx.stroke(); });
  const wu = span(u, .85, 1); if (wu > 0) { ctx.fillStyle = rgba(GOLD.lit, .5 * wu + .1 * Math.sin(t * 2) * wu); ctx.fillRect(.2 * s, -.62 * s, .5 * s, .32 * s); }
  ctx.restore();
}

// the floor plan with a walking camera path
function plan(ctx, x, y, w, h, t, u, pu) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  ctx.fillStyle = rgba(NIGHT.a, .85); ctx.fillRect(x, y, w, h); ctx.strokeStyle = rgba(CYAN.body, .9); ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h);
  const wl = [[.45, 0, .45, .38], [.45, .55, .45, 1], [0, .5, .3, .5], [.38, .5, .45, .5], [.45, .6, 1, .6], [.75, .6, .75, .8]];
  for (const [a, b, c, d] of wl) { ctx.beginPath(); ctx.moveTo(x + a * w, y + b * h); ctx.lineTo(x + c * w, y + d * h); ctx.stroke(); }
  caps(ctx, 'LIVING', x + .22 * w, y + .27 * h, 1, { size: 15, col: CYAN.body, align: 'center' }); caps(ctx, 'KITCHEN', x + .72 * w, y + .3 * h, 1, { size: 15, col: CYAN.body, align: 'center' }); caps(ctx, 'BEDROOM', x + .22 * w, y + .78 * h, 1, { size: 15, col: CYAN.body, align: 'center' });
  // the camera walks: a path through the rooms, the head with a viewing cone and little sound rings
  const path = [[.12, .9], [.25, .65], [.4, .47], [.6, .4], [.85, .25], [.88, .5], [.62, .8]];
  const f = pu * (path.length - 1), i = Math.min(path.length - 2, Math.floor(f)), k = f - i, px = x + lerp(path[i][0], path[i + 1][0], k) * w, py = y + lerp(path[i][1], path[i + 1][1], k) * h;
  ctx.strokeStyle = rgba(AMBER.lit, .7); ctx.lineWidth = 3; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo(x + path[0][0] * w, y + path[0][1] * h); for (let j = 1; j <= i; j++) ctx.lineTo(x + path[j][0] * w, y + path[j][1] * h); ctx.lineTo(px, py); ctx.stroke(); ctx.setLineDash([]);
  const dir = Math.atan2(path[i + 1][1] - path[i][1], path[i + 1][0] - path[i][0]);
  ctx.fillStyle = rgba(GOLD.lit, .18); ctx.beginPath(); ctx.moveTo(px, py); ctx.arc(px, py, 110, dir - .5, dir + .5); ctx.closePath(); ctx.fill();
  K.soundRings(ctx, px, py, t, { a: .8, n: 3, per: 1.4, r0: 8, r1: 70, w: 2 });
  ctx.fillStyle = AMBER.lit; ctx.beginPath(); ctx.arc(px, py, 10, 0, 7); ctx.fill();
  ctx.restore();
}

// a 3D printer (front view) printing the spinner; prog 0..1
function printer(ctx, x, y, s, t, prog, o = {}) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(0, 10, 330 * s, 20 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = K.lin(ctx, -300 * s, 0, 300 * s, 0, [[0, STEEL.shade], [.5, mixHex(STEEL.base, NIGHT.d, .4)], [1, STEEL.shade]]);
  ctx.fillRect(-300 * s, -560 * s, 26 * s, 560 * s); ctx.fillRect(274 * s, -560 * s, 26 * s, 560 * s); ctx.fillRect(-300 * s, -580 * s, 600 * s, 26 * s); ctx.fillRect(-320 * s, -20 * s, 640 * s, 30 * s);
  // the bed and the print
  ctx.fillStyle = mixHex(STEEL.base, NIGHT.d, .3); ctx.fillRect(-230 * s, -60 * s, 460 * s, 16 * s);
  const layers = prog * 26 * s; spinner(ctx, 0, -66 * s, 150 * s, .3, t, { mode: 'solid', squash: .34, layers });
  // the gantry rides up with the layers, the nozzle moves along the outline
  const gy = -66 * s - layers - 70 * s, nx = 150 * s * .8 * Math.sin(t * 5.3) * Math.cos(t * 1.7);
  ctx.fillStyle = STEEL.base; ctx.fillRect(-274 * s, gy - 14 * s, 548 * s, 22 * s);
  ctx.fillStyle = mixHex(STEEL.lit, NIGHT.d, .2); ctx.beginPath(); ctx.roundRect(nx - 34 * s, gy - 40 * s, 68 * s, 56 * s, 8 * s); ctx.fill();
  ctx.fillStyle = AMBER.lit; ctx.beginPath(); ctx.moveTo(nx - 10 * s, gy + 16 * s); ctx.lineTo(nx + 10 * s, gy + 16 * s); ctx.lineTo(nx, gy + 34 * s); ctx.fill();
  if (prog > 0 && prog < 1) { halo(ctx, nx, gy + 40 * s, 60 * s, .5, AMBER.base, AMBER.core); ctx.strokeStyle = rgba(AMBER.core, .9); ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(nx, gy + 34 * s); ctx.lineTo(nx, -66 * s - layers + 2); ctx.stroke(); }
  // the filament spool on top
  ctx.strokeStyle = rgba(AMBER.base, .9); ctx.lineWidth = 14 * s; ctx.beginPath(); ctx.arc(160 * s, -640 * s, 46 * s, 0, 7); ctx.stroke(); ctx.fillStyle = NIGHT.d; ctx.beginPath(); ctx.arc(160 * s, -640 * s, 20 * s, 0, 7); ctx.fill();
  ctx.restore(); void o;
}

export default async function c06(Tm, R) {
  // ================================================================ S1 IT BUILDS
  const HS = [960, 700, 210];   // house base x, y, size
  const S1 = { id: '4.01', out: { k: 'portal', lead: .5, dur: 1.2, win: [HS[0] + .2 * HS[2], HS[1] - .62 * HS[2], .5 * HS[2], .32 * HS[2]], ease: sineIO },
    draw(ctx, t, s) {
      const t2 = s.r('4.02'), tB = s.w('build');
      K.stage(ctx, t, { glow: [960, 520, 1100, .4], stars: 60 });
      // the blueprint grid spreads from the centre
      const gu = span(t, s.a - .3, s.a + 1.5);
      if (gu > 0) { ctx.save(); ctx.strokeStyle = rgba(CYAN.body, .14); ctx.lineWidth = 1.5; const r = 1200 * sineIO(gu);
        for (let x = 0; x <= W; x += 60) { if (Math.abs(x - 960) > r) continue; ctx.beginPath(); ctx.moveTo(x, 120); ctx.lineTo(x, 830); ctx.stroke(); }
        for (let y = 120; y <= 830; y += 60) { ctx.beginPath(); ctx.moveTo(960 - Math.min(r, 960), y); ctx.lineTo(960 + Math.min(r, 960), y); ctx.stroke(); } ctx.restore(); }
      const eu = 1 - span(t, t2 - .4, t2 + .4);
      K.eye(ctx, 960, 470, 120, t, { a: eu, listen: .3, look: [0, .3] });
      K.chapter(ctx, t, 'IT BUILDS', 'WHAT PEOPLE DID WITH IT', 960, 230, env(t, s.a - .1, t2 + .2, .6, .4));
      const k = sineIO(span(t, t2, s.b + .4)); ctx.save(); K.zoomAt(ctx, 1 + .08 * k, HS[0], HS[1] - 150);
      house(ctx, HS[0], HS[1], HS[2], span(t, t2 - .2, tB + .9), t); ctx.restore();
    } };

  // ================================================================ S2 THE HOUSE TOUR
  const S2 = { id: '4.03', out: { k: 'slide', lead: .5, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const tL = s.w('house listing'), tV = s.w('video tour'), tSo = s.w('with sound'), t4 = s.r('4.04'), tE = s.w('every new model'), t5 = s.r('4.05'), tHo = s.w('Hours after'), tN = s.w('nail it');
      K.stage(ctx, t, { glow: [560, 460, 900, .38], stars: 30 });
      big(ctx, 'Justine Moore', 120, 210, 60, span(t, s.a - .1, s.a + .6));
      caps(ctx, 'A.I. INVESTOR · ON X', 122, 254, span(t, s.a + .2, s.a + .9), { size: 20, col: INK.sub, spacing: .16 });
      K.postCard(ctx, t, 'F14', { x: 1090, y: 170, w: 720, u: span(t, s.a + .1, s.a + .9), marks: [['I gave it a Zillow link', tL - .3, .9], ['6.3 is the only one to nail it.', tN - .5, 1.1]], tilt: .01 });
      // the listing (cream paper, a house photo) → A LINK → the floor plan with a camera path
      const lu = span(t, tL - .5, tL + .3);
      if (lu > 0) { const e = expoOut(lu); ctx.save(); ctx.globalAlpha *= clamp(lu * 2); ctx.translate(0, (1 - e) * 60);
        ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(134, 312, 340, 300); ctx.fillStyle = PAPER.lit; ctx.fillRect(120, 300, 340, 300);
        ctx.fillStyle = K.lin(ctx, 0, 320, 0, 470, [[0, mixHex(NIGHT.c, P.blue0, .3)], [1, mixHex(AMBER.shade, NIGHT.c, .4)]]); ctx.fillRect(140, 320, 300, 160);
        ctx.fillStyle = mixHex(AMBER.shade, NIGHT.a, .3); ctx.beginPath(); ctx.moveTo(210, 470); ctx.lineTo(210, 410); ctx.lineTo(290, 360); ctx.lineTo(370, 410); ctx.lineTo(370, 470); ctx.fill(); ctx.fillStyle = rgba(AMBER.lit, .9); ctx.fillRect(250, 425, 26, 22); ctx.fillRect(310, 425, 26, 22);
        for (let i = 0; i < 3; i++) { ctx.fillStyle = rgba(PAPER.ink2, .45); ctx.fillRect(140, 508 + i * 26, [220, 280, 160][i], 9); }
        caps(ctx, 'HOUSE LISTING', 140, 586, 1, { size: 16, col: PAPER.ink, spacing: .16 }); ctx.restore();
        K.chip(ctx, 'A LINK', 290, 660, span(t, tL - .2, tL + .4), { col: AMBER, size: 20 }); }
      const pu = span(t, tV - .4, tV + .3);
      if (pu > 0) { K.pointer(ctx, 470, 450, 540, 450, pu, CYAN.body);
        plan(ctx, 560, 300, 440, 300, t, pu, sineIO(span(t, tV, t4 + .5)));
        lab(ctx, 'VIDEO TOUR · WITH SOUND', 780, 650, span(t, tSo - .3, tSo + .3), { size: 20, col: CYAN.core }); }
      // earlier models ✗ … 6.3 ✓
      const mu = span(t, t4 - .2, t4 + .8);
      for (let i = 0; i < 4; i++) K.chip(ctx, 'EARLIER MODEL', 230 + i * 250, 760, span(t, t4 + i * .25 - .2, tE + i * .15 + .2), { col: STEEL, size: 16, mark: span(t, tE + .2, tE + .7) > 0 ? 'x' : null });
      const nu = span(t, tN - .6, tN);
      K.chip(ctx, 'GPT-6.3 ASTRA', 1290, 760, nu, { col: CYAN, size: 20, mark: 'v' });
      lab(ctx, '9 HOURS AFTER LAUNCH', 1290, 708, span(t, tHo - .2, tHo + .4), { size: 20, col: GOLD.lit });
      void mu; void t5;
    } };

  // ================================================================ S3 THE FIDGET SPINNER ON THE SCREEN
  const SC = [460, 210, 860, 484];   // the monitor screen (16:9)
  const S3 = { id: '4.06', out: (n) => (n && n.id === 'K3' ? { k: 'fn', lead: .5, dur: 1.1, fn: openFn([SC[0], SC[1], SC[2]]) } : { k: 'slide', lead: .5, dur: 1.1, dir: -1 }),
    draw(ctx, t, s) {
      const tD = s.w('fidget spinner'), t7 = s.r('4.07'), tL = s.w('left the screen');
      K.stage(ctx, t, { glow: [890, 450, 1000, .4], stars: 30 });
      const [x, y, w, h] = SC, mu = span(t, s.a - .3, s.a + .5);
      ctx.save(); ctx.globalAlpha *= mu;
      ctx.fillStyle = '#0b0d1c'; ctx.beginPath(); ctx.roundRect(x - 22, y - 22, w + 44, h + 44, 18); ctx.fill(); ctx.fillRect(x + w / 2 - 20, y + h + 22, 40, 80); ctx.fillRect(x + w / 2 - 130, y + h + 98, 260, 14);
      ctx.fillStyle = K.lin(ctx, 0, y, 0, y + h, [[0, mixHex(NIGHT.c, CYAN.deep, .25)], [1, NIGHT.a]]); ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = rgba(CYAN.body, .12); ctx.lineWidth = 1; for (let gx = x + 40; gx < x + w; gx += 40) { ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke(); } for (let gy = y + 40; gy < y + h; gy += 40) { ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke(); }
      caps(ctx, 'LIVE', x + 24, y + 40, 1, { size: 16, col: AMBER.lit }); ctx.fillStyle = rgba(AMBER.base, .6 + .4 * Math.sin(t * 5)); ctx.beginPath(); ctx.arc(x + 84, y + 34, 7, 0, 7); ctx.fill();
      ctx.restore();
      // the spinner: drawn in on the screen, then it floats out toward you
      const du2 = span(t, s.a + .1, tD + .3), ex = sineIO(span(t, tL - .6, tL + 1.0));
      const sx = lerp(x + w / 2, 1460, ex), sy = lerp(y + h / 2, 560, ex), sr = lerp(150, 230, ex);
      ctx.save(); if (ex < .05) { ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); }
      spinner(ctx, sx, sy, sr * rise(du2), t * (1.2 + 2 * ex), t, { mode: 'wire', squash: lerp(1, .55, ex), a: clamp(du2 * 2) }); ctx.restore();
      lab(ctx, 'A FIDGET SPINNER · DESIGNED BY IT', x + w / 2, y + h + 160, span(t, tD, tD + .5) * (1 - span(t, t7 - .3, t7)), { size: 20, col: CYAN.core });
      lab(ctx, 'OFF THE SCREEN', 1460, 820, span(t, tL - .1, tL + .5), { size: 22, col: CYAN.core });
    } };
  const SK3 = clipShot(Tm, R, 'K3', '5.01', { into: [560, 260, 800] });

  // ================================================================ S4 K3e THE PRINTER (ersatz) · K3f TWICE
  const S4 = { id: 'K3e', out: { k: 'iris', lead: .45, dur: 1.1, c: [1500, 600, 40] },
    draw(ctx, t, s) {
      const tP = s.w('3D printer'), tw = s.has('K3f') ? s.r('K3f') : s.b - .8;
      K.stage(ctx, t, { glow: [900, 520, 1000, .42], col: AMBER.shade, stars: 24 });
      // the wireframe from the screen lands in the printer and turns solid
      const land = sineIO(span(t, s.a - .4, s.a + .9));
      printer(ctx, 860, 800, 1.0, t, span(t, s.a + .5, tw - .2));
      spinner(ctx, lerp(1460, 860, land), lerp(560, 600, land), lerp(230, 150, land), t * 1.5, t, { mode: 'wire', squash: lerp(.55, .34, land), a: 1 - span(t, s.a + .6, s.a + 1.4) });
      lab(ctx, 'HIS OWN 3D PRINTER', 420, 330, span(t, tP - .3, tP + .3), { size: 22, col: AMBER.lit });
      // twice: a second, finished spinner slides in beside it
      const tu = span(t, tw - .4, tw + .4);
      if (tu > 0) { const e = expoOut(tu); spinner(ctx, 1500, 640 + (1 - e) * 80, 130, .3 + t * .05, t, { mode: 'solid', squash: .34, layers: 26, a: clamp(tu * 2) });
        big(ctx, [['×2', .95]], 1500, 470, 110, tu, { align: 'center' }); }
    } };

  return [S1, S2, S3, SK3, S4];
}
