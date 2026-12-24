// Film 116 · Station 4: Level 7 (which jobs go first), Level 8 (the trade, the new ending, the trap), Level 9 (scenario: the night shift),
// Level 10 (watch one number; the drawer) and the calm end image. Rows 7.01–10.37 + END. Every time comes from rows / words (s.r, s.w).
import { W, H, C, rgba, mix, clamp, sm, eout, eio, qio, back, sine, glide, ein, prng, addGlow, glowLine, pool, rr, poly, circle, fillC, capsule, line, text, cap, serif, withA, at, mixHex, lin, pr, env } from '../engine.mjs';
import { robot, you, person, handGrip, gripperGrip, disc, wall, sky, lamp, steam, windowPane, counter, stove, pan, plate, cup, drawer, icon, insert } from '../lib/kit.mjs';
import { axis, marker, bracket, arrow, arcArrow, facade, plan, robotTop, card, sparks, spark, dust, rig, cam, serifMix, player } from '../lib/kit2.mjs';
import { camPath, kitchenB, handOpen, facadeGraph } from '../lib/sets.mjs';
import { HOUSE } from './s1.mjs';

const night = (ctx, top = '#0a0d2e', bottom = '#1b1a52') => wall(ctx, { top, bottom, floor: 2000 });
const SRC = {
  figure: 'FIGURE AI (COMPANY FIGURES) · BMW PLANT SPARTANBURG · 2025',
  levine: 'SERGEY LEVINE · CO-FOUNDER, PHYSICAL INTELLIGENCE · 2026',
};
// an amber surprise spark (a small four-point star with a glow); s = size
const star = (ctx, x, y, a = 1, s = 1) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(a); addGlow(ctx, x, y, 28 * s, .85, C.amber, C.amberLt); ctx.fillStyle = C.amberLt; ctx.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? 3.6 * s : 13 * s, an = i * Math.PI / 4 - Math.PI / 2; ctx.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); } ctx.closePath(); ctx.fill(); ctx.restore(); };
const popStar = (ctx, x, y, t, t0, s = 1, a = 1) => { const u = pr(t, t0, .35, back); if (u > 0) star(ctx, x, y, a * clamp(u * 2), s * u); };
const ghost = (ctx, a, fn) => { if (a > 0) withA(ctx, a * .34, fn); };
// the three workplace panels from the hook (construction · coffee counter · auto shop), same drawing as H.07
function TRIO(ctx, t, i, x, y, w, h, a) {
  card(ctx, x + w / 2, y + h / 2, w, h, 0, a, null, { col: '#1b1d52', seed: i + 3 });
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#141a4c'); g.addColorStop(1, '#262660'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  const fy = y + h - 60; ctx.fillStyle = '#0f1135'; ctx.fillRect(x, fy, w, 60);
  if (i === 0) { ctx.fillStyle = '#3a3c7c'; for (let k = 0; k < 3; k++) ctx.fillRect(x + 40 + k * 140, y + 60, 26, fy - y - 60); ctx.fillRect(x + 20, y + 90, w - 40, 22); ctx.fillRect(x + 20, y + 260, w - 40, 22); person(ctx, x + 150, fy, 1, { pose: 'work', hat: 'hard', ph: t * 3 }); }
  if (i === 1) { ctx.fillStyle = '#34367a'; ctx.fillRect(x + 30, fy - 170, w - 60, 20); ctx.fillStyle = C.creamDk; rr(ctx, x + 60, fy - 300, 120, 130, 10); ctx.fill(); ctx.fillStyle = '#20225a'; ctx.fillRect(x + 80, fy - 240, 80, 40); icon.togo(ctx, x + 250, fy - 170, .7); person(ctx, x + 330, fy, 1, { pose: 'work', face: -1 }); }
  if (i === 2) { ctx.fillStyle = '#3a3c7c'; ctx.fillRect(x + 60, fy - 150, 20, 150); ctx.fillRect(x + 330, fy - 150, 20, 150); ctx.fillRect(x + 40, fy - 160, 330, 12); icon.car(ctx, x + 205, fy - 160, .95); person(ctx, x + 150, fy, 1, { pose: 'work', arms: [[2.6, .2], [2.4, .3]] }); }
  ctx.restore();
}
// an industrial arm on a base (x, y = base centre on the floor); a1 shoulder, a2 elbow; s scale
function indArm(ctx, x, y, s, a1, a2, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (o.alpha != null) ctx.globalAlpha *= o.alpha;
  ctx.fillStyle = C.roboSh; rr(ctx, -50, -36, 100, 36, 8); ctx.fill();
  const ex = Math.sin(a1) * 160, ey = -36 - Math.cos(a1) * 160, hx = ex + Math.sin(a1 + a2) * 130, hy = ey - Math.cos(a1 + a2) * 130;
  ctx.fillStyle = C.creamDk; capsule(ctx, 0, -36, ex, ey, 22); ctx.fill(); capsule(ctx, ex, ey, hx, hy, 17); ctx.fill();
  fillC(ctx, 0, -36, 18, C.joint); fillC(ctx, ex, ey, 16, C.joint); fillC(ctx, ex, ey, 6, C.cyan);
  ctx.translate(hx, hy); ctx.rotate(a1 + a2); ctx.fillStyle = C.roboSh; rr(ctx, -20, -12, 40, 18, 4); ctx.fill(); rr(ctx, -20, -40, 9, 30, 3); ctx.fill(); rr(ctx, 11, -40, 9, 30, 3); ctx.fill();
  ctx.restore();
  return { x: x + hx * s, y: y + hy * s };
}
// a warehouse rack (side view): uprights, shelves with boxes
function rack(ctx, x, y, w, h, seed = 1, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; const r = prng(seed);
  ctx.fillStyle = '#1b2a5a'; ctx.fillRect(x, y - h, 10, h); ctx.fillRect(x + w - 10, y - h, 10, h);
  for (let k = 0; k < 4; k++) { const sy = y - 20 - k * (h - 30) / 3.2; ctx.fillStyle = '#2a3a72'; ctx.fillRect(x, sy, w, 8); for (let b = 0; b < 4; b++) if (r() > .25) { ctx.fillStyle = r() > .5 ? C.apronSh : '#6a5a4a'; const bw = 30 + r() * 30; rr(ctx, x + 14 + b * (w - 28) / 4, sy - 26 - r() * 14, bw * .9, 26 + r() * 14, 3); ctx.fill(); } }
  ctx.restore();
}
// a long low warehouse (exterior silhouette) with a saw-tooth roof; returns the roof line points
function warehouse(ctx, x, y, w, h, teeth = 6, lit = .3, { rim = .35, body = '#141a4a' } = {}) {
  const pts = [[x, y - h]]; const tw = w / teeth; for (let k = 0; k < teeth; k++) { pts.push([x + k * tw + tw * .7, y - h - tw * .28]); pts.push([x + k * tw + tw * .7, y - h]); pts.push([x + (k + 1) * tw, y - h]); }
  ctx.fillStyle = body; poly(ctx, [...pts, [x + w, y], [x, y]]); ctx.fill();
  // the north-light glazing of each saw tooth glows faintly from inside, a thin rim of night sky light on the roof line
  for (let k = 0; k < teeth; k++) { ctx.fillStyle = rgba(C.cyanWhite, .1 + .3 * lit); poly(ctx, [[x + k * tw + tw * .7, y - h - tw * .28], [x + k * tw + tw * .7, y - h], [x + k * tw + tw * .78, y - h], [x + k * tw + tw * .78, y - h - tw * .25]]); ctx.fill(); }
  if (rim > 0) { ctx.strokeStyle = rgba(C.cream, rim); ctx.lineWidth = Math.max(1.5, w / 400); ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke(); }
  for (let k = 0; k < teeth; k++) { ctx.fillStyle = rgba(C.cyanWhite, .12 + .25 * lit); ctx.fillRect(x + k * tw + tw * .12, y - h + h * .3, tw * .5, h * .12); }
  ctx.fillStyle = rgba(C.gold, .45 + .4 * lit); ctx.fillRect(x + w * .08, y - h * .5, w * .07, h * .5); addGlow(ctx, x + w * .115, y - h * .25, w * .08, .3, C.gold, C.goldCore);
  return pts;
}
// the drawing desk of the closing call (card with a sketch, a pinned note); kind 'hand'
function drawingDesk(ctx, t, s, rMove, rPin) {
  night(ctx, '#0b0f30', '#1d1b55');
  cam(ctx, 960, 540, mix(1.0, 1.08, lin(s.a, s.b, t)), () => {
    lamp(ctx, 760, 60, 1, t, { poolY: 760, poolW: 1100 });
    ctx.fillStyle = '#20225a'; ctx.fillRect(-300, 760, 2600, 400);
    const mv = t > rMove ? Math.sin((t - rMove) * 1.7) : 0;
    card(ctx, 760, 560, 900, 560, -.02, 1, () => {
      ctx.strokeStyle = rgba('#26285c', .75); ctx.lineWidth = 3; ctx.lineCap = 'round';
      // a sketched gripper hand: palm, two fingers that open and close as the sketch moves
      ctx.save(); ctx.translate(-80, 40); ctx.rotate(-.2 + .08 * mv);
      ctx.strokeRect(-70, -40, 140, 80); ctx.beginPath(); ctx.moveTo(-200, 0); ctx.lineTo(-70, 0); ctx.moveTo(-200, -26); ctx.lineTo(-70, -26); ctx.moveTo(-200, 26); ctx.lineTo(-70, 26); ctx.stroke();
      const o = 20 + 18 * (.5 + .5 * mv);
      for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(70, d * 24); ctx.lineTo(150, d * o); ctx.lineTo(200, d * (o - 10)); ctx.stroke(); }
      ctx.beginPath(); ctx.arc(0, 0, 18, 0, 7); ctx.stroke(); ctx.restore();
      // construction lines
      ctx.setLineDash([8, 8]); line(ctx, -400, 200, 380, 200, rgba('#26285c', .35), 2); line(ctx, 200, -240, 200, 240, rgba('#26285c', .35), 2); ctx.setLineDash([]);
    }, { seed: 16 });
    const pin = pr(t, rPin, .5, back);
    withA(ctx, pin, () => { card(ctx, 1500, 380 - (1 - pin) * 40, 280, 220, .05, 1, () => { for (let k = 0; k < 4; k++) line(ctx, -100, -50 + k * 32, 100 - (k % 2) * 40, -50 + k * 32, rgba('#26285c', .6), 3); }, { seed: 17 }); fillC(ctx, 1500, 290, 12, C.amber); });
  });
}

export default async (T, R) => {
  const S = [];
  // ================= 7.01–7.02 · trust the skeptics on the timing (2036+), trust the curve on the direction (it points up) =================
  S.push({
    id: '7.01',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const r2 = s.r('7.02'), fadeArrows = 1 - pr(t, s.a, .6), dir = pr(t, r2 + .1, 1.4, eio);
      cam(ctx, 960, 540, mix(1.0, 1.05, lin(s.a, s.b, t)), () => {
        line(ctx, 140, 640, 1780, 640, rgba(C.cream, .7), 3);
        ['2026', '2030', '2036', '2040'].forEach((y, i) => { const x = 300 + i * 440; line(ctx, x, 630, x, 650, rgba(C.cream, .6), 2); cap(ctx, y, x, 690, 1, { size: 26, color: i === 2 ? C.amberLt : C.muted, align: 'center' }); });
        // the arrows of the previous picture leave; the amber 2036 mark stays and stretches out: 2036 or later
        if (fadeArrows > 0) withA(ctx, fadeArrows, () => { arrow(ctx, 560, 640, 560, 400, rgba(C.cyanWhite, .9), 5, 1, 22); arrow(ctx, 1500, 640, 1500, 400, rgba(C.amberLt, .9), 5, 1, 22); cap(ctx, 'OPTIMISTS', 560, 360, 1, { size: 26, align: 'center', color: C.cyanWhite }); cap(ctx, 'SKEPTICS', 1500, 360, 1, { size: 26, align: 'center', color: C.amberLt }); cap(ctx, 'BROOKS’ BET', 1180, 560, 1, { size: 28, align: 'center', color: C.amberLt }); });
        const g = 1 + .25 * Math.sin(t * 3); addGlow(ctx, 1180, 640, 60 * g, .8, C.amber, C.amberLt); fillC(ctx, 1180, 640, 10, C.amberLt);
        const ta = pr(t, s.a + .5, .8, eout); arrow(ctx, 1180, 600, mix(1180, 1720, ta), 600, rgba(C.amberLt, .85), 4, ta, 18, [12, 10]);
        cap(ctx, 'TIMING', 1180, 560, pr(t, s.a + .9, .5) * (1 - dir * .6), { size: 36, align: 'center', color: C.amberLt });
        // the curve: flat, then up; its arrow points up
        const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60, k = 1 / (1 + Math.exp(-(u - .72) * 13)); pts.push([200 + u * 1420, 600 - k * 380]); }
        if (dir > 0) { glowLine(ctx, pts, dir, { color: C.cream, width: 5, glowW: 20, head: dir < 1 }); if (dir >= 1) arrow(ctx, 1600, 260, 1622, 200, C.cream, 5, 1, 26); }
        cap(ctx, 'DIRECTION', 1500, 170, pr(t, r2 + 1.2, .5), { size: 36, align: 'right', color: C.cream });
      });
    },
    out: { k: 'iris', lead: .45, dur: 1.0, c: [1180, 640, 30] },
  });

  // ================= 7.03 · which jobs go first? the three workplaces from the hook return as cards =================
  S.push({
    id: '7.03',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1a1950');
      cam(ctx, 960, 520, mix(1.0, 1.04, lin(s.a, s.b, t)), () => {
        ['CONSTRUCTION', 'COFFEE COUNTER', 'AUTO SHOP'].forEach((L, i) => { const a = pr(t, s.a - .5 + i * .2, .5, eout), x = 120 + i * 570, y = 200 + (1 - a) * 80; TRIO(ctx, t, i, x, y, 540, 500, a); cap(ctx, L, x + 270, 760, a, { size: 28, align: 'center' }); });
        serif(ctx, '?', 960, 150, pr(t, s.a + .8, .5) * (.75 + .25 * Math.sin(t * 2.4)), { size: 110, align: 'center', color: C.amber });
      });
    },
    // carrier: the three cards squeeze into one horizontal band, which is the workday strip of the next shot
    // v2 (critic): identity at u = 0 (it jumped 180 px down at the start and pushed the labels into the subtitle zone, 686.63 s), sine ease, the last thin band fades
    out: { k: 'fn', lead: .7, dur: 1.5, fn: (ctx, u, dA, dB) => { const e = sine(u); dB(ctx); const ky = mix(1, .02, e); if (e < .995) { ctx.save(); ctx.globalAlpha *= 1 - sm(clamp((e - .84) / .15)); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); ctx.translate(0, mix(470, 650, e)); ctx.scale(1, ky); ctx.translate(0, -470); dA(ctx); ctx.restore(); } } },
  });

  // ================= 7.04–7.07 · how often does the work surprise you? sparks along the strip; the robot's number covers more of them =================
  S.push({
    id: '7.04',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#17164a');
      const r5 = s.r('7.05'), r6 = s.r('7.06'), r7 = s.r('7.07');
      const fill = t < r5 ? 0 : t < r6 ? mix(0, 18, pr(t, r5 + .2, 1.0, eout)) : t < r7 ? mix(18, 34, pr(t, r6 + .2, 1.0, eout)) : mix(34, 70, pr(t, r7 + .3, .8, back));
      cam(ctx, 1000, 600, mix(1.16, 1.06, lin(s.a, s.b, t)), () => {
        robot(ctx, 170, 800, .55, { face: 1, near: [1.0 + .15 * Math.sin(t * 2), .9, 0], far: [.8, 1.0, 0], noShadow: true, alpha: pr(t, r5 - .3, .6) });
        const X = axis(ctx, { x0: 300, x1: 1700, y: 650, s0: 0, s1: 100, fill, cab: true, faceH: 210, tickA: 0 });
        const r = prng(11); const sp = []; for (let k = 0; k < 26; k++) sp.push(3 + r() * 94);
        sp.sort((p, q) => p - q).forEach((v, k) => { const x = X(v), y = 600 - (k % 3) * 34, cov = v < fill; popStar(ctx, x, y, t, s.a + .5 + k * .1, cov ? 1 : 1.35, 1); if (cov && t > s.a + .5 + k * .1 + .4) { addGlow(ctx, x, y, 30, .7, C.cyan, C.cyanWhite); fillC(ctx, x, y, 6, C.cyanWhite); } });
        cap(ctx, 'SURPRISES', 960, 470, pr(t, s.a + 1.2, .5) * (1 - pr(t, r5, .4)), { size: 30, align: 'center', color: C.amberLt });
        cap(ctx, "THE ROBOT'S NUMBER", X(fill) + 18, 720 - 70, pr(t, r5 + .6, .5), { size: 26, color: C.cyanWhite });
        if (t > r6) { const la = env(t, r6, r7 + .2, .4, .4); bracket(ctx, X(0), X(34), 520, null, la); cap(ctx, 'A LONGER CHORE', X(17), 470, la, { size: 28, align: 'center' }); }
        if (t > r7 + .4) cap(ctx, 'HANDLED ALONE', X(35), 470, pr(t, r7 + .9, .5), { size: 28, align: 'center', color: C.cyanWhite });
      });
    },
    // carrier: the counter edge splits open; the coffee counter of the next room sits on the same line
    out: { k: 'seam', lead: .45, dur: 1.0, yA: 593, yB: 604 },
  });

  // ================= 7.08–7.11 · coffee counter, construction site, auto shop: each place has its own surprise (one pan through three rooms) =================
  S.push({
    id: '7.08',
    draw: (ctx, t, s) => {
      const r9 = s.r('7.09'), r10 = s.r('7.10'), r11 = s.r('7.11');
      const cx = camPath(t, [[s.a, { cx: 960, cy: 540, z: 1.06 }], [r9 - .85, { cx: 1000, cy: 540, z: 1.0 }], [r9 + .85, { cx: 2900, cy: 540, z: 1.0 }], [r10 - .85, { cx: 2940, cy: 540, z: 1.0 }], [r10 + .85, { cx: 4840, cy: 540, z: 1.0 }], [r11 - .85, { cx: 4880, cy: 540, z: 1.0 }], [r11 + .85, { cx: 6760, cy: 540, z: 1.04 }], [s.b, { cx: 6800, cy: 540, z: 1.06 }]]);
      cam(ctx, cx.cx, cx.cy, cx.z, () => {
        wall(ctx, { top: '#0c1033', bottom: '#1e1c56', floor: 800, floorCol: '#0b0c27', x0: -400, x1: 8200 });
        // --- coffee counter: the customer changes their mind mid-order; the cup swaps mid-pour
        { const ch = s.w('changes', 0, s.a + 2), sw = pr(t, ch, .35, eio);
          lamp(ctx, 960, 80, 1, t, { poolY: 600, poolW: 900 }); person(ctx, 1150, 800, 2.2, { pose: 'work', face: -1, col: C.silLt, rimCol: C.amberLt }); counter(ctx, 520, 1460, 600, { floor: 800 });
          ctx.fillStyle = C.creamDk; rr(ctx, 760, 420, 170, 180, 12); ctx.fill(); ctx.fillStyle = '#20225a'; ctx.fillRect(790, 470, 110, 50);
          const pour = t > s.a + .4 && t < ch + 1.6; if (pour) { ctx.fillStyle = rgba('#8a5a3a', .9); ctx.fillRect(842, 520, 6, 60); }
          at(ctx, 845, 598, 1, 0, () => { ctx.save(); ctx.scale(1, 1 - Math.sin(Math.PI * sw) * .9); if (sw < .5) icon.togo(ctx, 0, 0, .8); else cup(ctx, 0, 0, 1.3, {}); ctx.restore(); });
          person(ctx, 560, 800, 1.7, { pose: t > ch - .2 && t < ch + 1.4 ? 'wave' : 'stand', face: 1, col: C.silLt, rimCol: C.amberLt });
          popStar(ctx, 845, 520, t, ch + .1, 1.4); }
        // --- construction: the plan says one place, the wall stands in another
        { const ox = 1920, mm = s.w('plans', 0, r9 + 1.5);
          ctx.fillStyle = '#0d0f30'; ctx.fillRect(ox + 300, 800, 1400, 10);
          ctx.setLineDash([16, 12]); line(ctx, ox + 700, 800, ox + 700, 300, rgba(C.cyanWhite, .8), 4, pr(t, r9, .6)); ctx.setLineDash([]); cap(ctx, 'PLAN', ox + 700, 280, pr(t, r9 + .2, .5), { size: 26, align: 'center', color: C.cyanWhite });
          const wa = pr(t, r9 + .4, .6, eout); ctx.fillStyle = mixHex('#3a3c7c', C.creamDk, .3); for (let k = 0; k < 9; k++) for (let j = 0; j < 3; j++) if (k * .1 < wa) rr(ctx, ox + 860 + j * 46 + (k % 2) * 22, 800 - 46 * (k + 1), 42, 40, 3), ctx.fill();
          cap(ctx, 'REAL WALL', ox + 930, 280, pr(t, r9 + .8, .5), { size: 26, align: 'center' });
          if (t > mm) { const a = pr(t, mm, .4); arrow(ctx, ox + 712, 520, ox + 850, 520, rgba(C.amberLt, .9), 3, a, 14); arrow(ctx, ox + 850, 520, ox + 712, 520, rgba(C.amberLt, .9), 3, a, 14); }
          popStar(ctx, ox + 780, 470, t, mm + .1, 1.4);
          person(ctx, ox + 1300, 800, 1.7, { pose: 'point', face: -1, hat: 'hard', col: C.silLt, rimCol: C.amberLt }); }
        // --- auto shop: a car at highway speed, the rattle at the wheel
        { const ox = 3840, hw = s.w('highway', 0, r10 + 2);
          ctx.fillStyle = '#10123a'; ctx.fillRect(ox - 200, 700, 2300, 110); for (let k = 0; k < 14; k++) { const x = ox + ((k * 220 - (t - r10) * 1400) % 2400 + 2400) % 2400 - 200; ctx.fillStyle = rgba(C.cream, .5); ctx.fillRect(x, 752, 90, 6); }
          const bob = Math.sin(t * 40) * 2; icon.car(ctx, ox + 960, 720 + bob, 1.9);
          for (let k = 0; k < 5; k++) line(ctx, ox + 560 - k * 70, 640 + k * 14, ox + 640 - k * 70, 640 + k * 14, rgba(C.cream, .35), 3);
          if (t > hw) { const wa = pr(t, hw, .4); for (let k = 0; k < 3; k++) { ctx.strokeStyle = rgba(C.amberLt, .8 * wa * (1 - k * .25)); ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 12; i++) { const a0 = -Math.PI * .9 + i / 12 * Math.PI * .8; const rr0 = 90 + k * 26 + (i % 2) * 8; ctx.lineTo(ox + 1180 + Math.cos(a0) * rr0, 700 + Math.sin(a0) * rr0); } ctx.stroke(); } popStar(ctx, ox + 1180, 600, t, hw + .1, 1.4); }
          cap(ctx, 'HIGHWAY SPEED', ox + 960, 330, pr(t, r10 + .4, .5), { size: 28, align: 'center' }); }
        // --- the shop in the afternoon: the sun crosses the window, a mechanic under the car, a time strip grows
        { const ox = 5760, u = clamp((t - r11) / Math.max(1.5, s.b - r11));
          windowPane(ctx, ox + 260, 160, 520, 300, t, { moon: false, lit: .55 });
          const sa = Math.PI * (1 - u), sx = ox + 520 + Math.cos(sa) * 220, sy = 420 - Math.sin(sa) * 210; ctx.save(); ctx.beginPath(); ctx.rect(ox + 260, 160, 520, 300); ctx.clip(); fillC(ctx, sx, sy, 26, C.gold); addGlow(ctx, sx, sy, 70, .5, C.gold, C.goldCore); ctx.restore();
          ctx.fillStyle = '#3a3c7c'; ctx.fillRect(ox + 900, 640, 30, 160); ctx.fillRect(ox + 1560, 640, 30, 160); ctx.fillRect(ox + 880, 630, 730, 16);
          icon.car(ctx, ox + 1245, 630, 1.6);
          ctx.fillStyle = C.sil; capsule(ctx, ox + 1120, 790, ox + 1300, 790, 16); ctx.fill(); capsule(ctx, ox + 1300, 790, ox + 1380, 786, 10); ctx.fill();
          ctx.fillStyle = rgba(C.amber, .9); rr(ctx, ox + 360, 560, 600 * u, 26, 10); ctx.fill(); ctx.strokeStyle = rgba(C.cream, .5); ctx.lineWidth = 2; rr(ctx, ox + 360, 560, 600, 26, 10); ctx.stroke();
          cap(ctx, 'A WHOLE AFTERNOON', ox + 660, 540, pr(t, r11 + .4, .5), { size: 28, align: 'center', color: C.amberLt }); }
      });
    },
    // carrier: the afternoon time strip splits open into the week ribbon of the next shot
    out: { k: 'seam', lead: .45, dur: 1.0, yA: 575, yB: 467 },
  });

  // ================= 7.12–7.14 · your last week as a ribbon of seven days; the week before slides under it; leak, jam, crack, different =================
  const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  S.push({
    id: '7.12',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#17164a');
      const r13 = s.r('7.13'), r14 = s.r('7.14'), under = pr(t, r13 - .1, .9, eio), match = pr(t, r13 + 1.2, .8);
      const wsx = [s.w('leak', 0, r14 + 1.0), s.w('jam', 0, r14 + 1.4), s.w('crack', 0, r14 + 1.8), s.w('different', 0, r14 + 3.4)];
      const x0 = 150, dw = 232, same = [1, 1, 0, 1, 0, 1, 1];
      cam(ctx, 960, 540, mix(1.04, 1.0, lin(s.a, s.b, t)), () => {
        const seg = (y, lab, hi) => { cap(ctx, lab, x0, y - 66, 1, { size: 28, color: C.muted }); DAYS.forEach((d, i) => { const x = x0 + i * dw, ap = pr(t, s.a - .3 + i * .08, .4, eout); if (ap <= 0) return; withA(ctx, ap, () => { const h = hi(i); ctx.fillStyle = mixHex('#2c2e6e', '#1a6a8a', h); rr(ctx, x + 5, y - 32, dw - 10, 64, 10); ctx.fill(); if (h > 0) addGlow(ctx, x + dw / 2, y, 120, .3 * h, C.cyan, C.cyanWhite); cap(ctx, d, x + dw / 2, y + 66, 1, { size: 26, align: 'center', color: C.muted }); }); }); };
        seg(470, 'LAST WEEK', (i) => same[i] * match);
        if (under > 0) withA(ctx, under, () => { ctx.save(); ctx.translate(0, (1 - under) * 140); seg(700, 'THE WEEK BEFORE', (i) => same[i] * match); ctx.restore(); });
        if (match > 0) cap(ctx, 'THE SAME', x0 + 3.5 * dw, 600, match * (1 - pr(t, r14 + .6, .5)), { size: 28, align: 'center', color: C.cyanWhite });
        // leak · jam · crack · different: amber marks pop on the days that broke the pattern
        const mk = [[2, 'leak', -80], [4, 'jam', -100], [2, 'crack', 80], [4, 'odd', 110]];
        mk.forEach(([d, k, dx], i) => { const x = x0 + d * dw + dw / 2 + dx, y = 330, a = pr(t, wsx[i], .3, back); if (a <= 0) return;
          ctx.save(); ctx.translate(x, y); ctx.scale(1.6 * a, 1.6 * a); ctx.fillStyle = C.amber; ctx.strokeStyle = C.amberLt; ctx.lineWidth = 4;
          if (k === 'leak') { ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(22, 4, 0, 18); ctx.quadraticCurveTo(-22, 4, 0, -30); ctx.fill(); }
          if (k === 'jam') { for (let j = 0; j < 8; j++) { ctx.save(); ctx.rotate(j * Math.PI / 4 + .1); ctx.fillRect(-6, -30, 12, 12); ctx.restore(); } fillC(ctx, 0, 0, 20, C.amber); fillC(ctx, 0, 0, 7, '#1b1a52'); }
          if (k === 'crack') { ctx.beginPath(); ctx.moveTo(-26, -26); ctx.lineTo(-6, -4); ctx.lineTo(-14, 6); ctx.lineTo(10, 26); ctx.stroke(); }
          if (k === 'odd') { poly(ctx, [[-24, -10], [-4, -28], [26, -16], [16, 8], [24, 26], [-10, 18], [-26, 22]]); ctx.fill(); }
          ctx.restore(); star(ctx, x + 44, y - 44, a * .9, .9); line(ctx, x, y + 50, x, 432, rgba(C.amberLt, .6), 2, a);
          cap(ctx, ['LEAK', 'JAM', 'CRACK', 'DIFFERENT'][i], x, y - 70, clamp(a), { size: 26, align: 'center', color: C.amberLt }); });
      });
    },
    out: { k: 'cut' },
  });

  // ================= 8.01–8.08 · two cooks, same job title: one flips the same burger all night (no sparks), one cooks the market (many) =================
  S.push({
    id: '8.01', pre: (R, T) => R['8.01'] - T.MR(4),
    draw: (ctx, t, s) => {
      night(ctx, '#0b0d2e', '#1c1a50');
      const r2 = s.r('8.02'), r3 = s.r('8.03'), r4 = s.r('8.04'), r5 = s.r('8.05'), r6 = s.r('8.06'), r7 = s.r('8.07'), r8 = s.r('8.08');
      const bmw = env(t, r4 - .1, r6 + .1, .5, .5), arm = pr(t, r6 + .1, 1.0, eio), hard = env(t, r7 - .1, r8 + .6, .4, .5), empt = pr(t, r8, .5);
      cam(ctx, 960, 540, mix(1.0, 1.03, lin(s.a, s.b, t)), () => {
        line(ctx, 960, 160, 960, 820, rgba(C.cream, .15), 2);
        [480, 1440].forEach((cx, side) => {
          lamp(ctx, cx, 40, .9, t, { poolY: 560, poolW: 640 });
          // the cook stands behind the grill counter (legs hidden by the counter)
          if (side === 0) { const cookA = 1 - arm; if (cookA > 0) person(ctx, cx - 120 - arm * 200, 740, 2.0, { pose: 'work', face: 1, hat: 'chef', col: C.silLt, rimCol: C.amberLt, alpha: cookA }); }
          else person(ctx, cx + 150, 740, 2.0, { pose: 'work', face: -1, hat: 'chef', col: C.silLt, rimCol: C.amberLt });
          // the grill counter (its seven bars rhyme with the week ribbon)
          ctx.fillStyle = '#26285c'; ctx.fillRect(cx - 260, 560, 520, 18); ctx.fillStyle = '#1a1c4e'; ctx.fillRect(cx - 250, 578, 500, 162);
          for (let k = 0; k < 7; k++) { ctx.fillStyle = '#3a3c7c'; ctx.fillRect(cx - 240 + k * 70, 548, 60, 12); }
          // spark strip under each station
          ctx.fillStyle = '#16184a'; rr(ctx, cx - 260, 770, 520, 26, 10); ctx.fill(); ctx.strokeStyle = rgba(C.cream, .35); ctx.lineWidth = 2; rr(ctx, cx - 260, 770, 520, 26, 10); ctx.stroke();
          if (side === 0) {
            // left: the same flip, all night
            const ph = ((t - r2) * .9) % 1, fl = t > r2 ? Math.sin(Math.PI * ph) : 0;
            if (arm > 0) indArm(ctx, cx - 150, 560, .7, mix(-1.2, .55, arm), mix(.4, 1.2, arm) + .15 * fl, { alpha: arm });
            at(ctx, cx + 60, 540 - fl * 120, 1, fl * Math.PI, () => icon.burger(ctx, 0, 14, .8));
            if (hard > 0) { for (let k = 0; k < 4; k++) { ctx.strokeStyle = rgba(C.amberLt, .35 * hard); ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 12; i++) ctx.lineTo(cx - 120 + k * 80 + Math.sin(i * .9 + t * 5 + k) * 8, 520 - i * 18); ctx.stroke(); } withA(ctx, hard, () => { icon.box(ctx, cx - 290, 740, 1.3); cap(ctx, 'HEAVY', cx - 290, 600, 1, { size: 26, align: 'center', color: C.amberLt }); cap(ctx, 'HOT', cx + 40, 300, 1, { size: 26, align: 'center', color: C.amberLt }); }); }
            if (empt > 0) cap(ctx, 'NO SURPRISES', cx, 840, empt, { size: 26, align: 'center', color: C.cream });
            // shift tally (8.05)
            if (t > r5 - .2) { const n = Math.min(40, Math.floor(Math.max(0, t - r5) * 9)); withA(ctx, env(t, r5 - .2, r6 + .6, .3, .5), () => { cap(ctx, 'SHIFT', cx - 250, 220, 1, { size: 26, color: C.muted }); serif(ctx, String(1 + n), cx - 250, 300, 1, { size: 72, color: C.cream, glowA: .1 }); }); }
          } else {
            // right: whatever the market had that morning: the ingredients change, sparks pop
            const k = Math.floor(Math.max(0, t - r3) * 1.4), items = ['leek', 'tomato', 'egg', 'chili', 'orange', 'jar'];
            if (t > r3 - .3) for (let j = 0; j < 3; j++) { const it = items[(k + j * 2) % items.length], x = cx - 190 + j * 110, a = pr(t, r3 - .3 + j * .15, .4); withA(ctx, a, () => icon[it](ctx, x, 534, 1)); }
            withA(ctx, pr(t, r3 - .3, .5), () => icon.crate(ctx, cx + 60, 548, .9, k % 5));
            const r = prng(7); for (let q = 0; q < 9; q++) { const sx = cx - 230 + r() * 460; popStar(ctx, sx, 783, t, r3 + .4 + q * .35, .7); }
            cap(ctx, 'NEW EVERY DAY', cx, 840, pr(t, r3 + 1.2, .5), { size: 26, align: 'center', color: C.amberLt });
          }
        });
        // the BMW line returns, small, as an inset (8.04–8.05)
        if (bmw > 0) withA(ctx, bmw, () => { ctx.fillStyle = '#10123a'; rr(ctx, 680, 180, 560, 250, 14); ctx.fill(); ctx.strokeStyle = rgba(C.cream, .6); ctx.lineWidth = 3; rr(ctx, 680, 180, 560, 250, 14); ctx.stroke();
          ctx.save(); ctx.beginPath(); ctx.rect(680, 180, 560, 250); ctx.clip(); ctx.fillStyle = '#2a2c66'; ctx.fillRect(680, 370, 560, 14);
          for (let k = 0; k < 7; k++) { const x = 680 + ((k * 110 + (t - r4) * 60) % 770); ctx.fillStyle = C.creamDk; rr(ctx, x, 350, 46, 20, 4); ctx.fill(); }
          for (let k = 0; k < 3; k++) robot(ctx, 800 + k * 160, 430, .22, { sil: true, face: 1, near: [1.1 + .3 * Math.sin(t * 4 + k), .6, 0], noShadow: true });
          ctx.restore(); cap(ctx, 'SAME PARTS · SAME SPOT', 960, 466, pr(t, r5, .5), { size: 26, align: 'center', color: C.cream }); });
      });
      insert(ctx, t, r4 + .2, r6, SRC.figure);
    },
    // carrier: the two stations slide together into one column (the ranking column of the next shot)
    out: { k: 'fn', lead: .7, dur: 1.4, fn: (ctx, u, dA, dB) => { const e = sine(u); dB(ctx); const k = 1 - e; if (k < .005) return; ctx.save(); ctx.globalAlpha *= sm(clamp(k / .12)); ctx.beginPath(); ctx.rect(960 - 960 * k, 0, 1920 * k, H); ctx.clip(); ctx.translate(960, 540); ctx.scale(k, 1); ctx.translate(-960, -540); dA(ctx); ctx.restore(); } },
  });

  // ================= 8.09–8.11 · the pecking order flips: high pay + flat strip goes first; operator vs cleaner =================
  S.push({
    id: '8.09',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const r10 = s.r('8.10'), r11 = s.r('8.11'), flip = pr(t, s.a + .9, 1.1, eio), two = pr(t, r10 - .1, .9, eio), scene = pr(t, r11 - .1, .9, eio);
      // [label, usual slot (who goes first, by pay), slot by surprises (fewest first), surprises]
      const JOBS = [['HIGH PAY', 3, 0, 0], ['GOOD PAY', 2, 1, 1], ['LOW PAY', 0, 3, 4], ['LOW PAY', 1, 2, 3]];
      cam(ctx, 960, 540, 1, () => {
        withA(ctx, 1 - scene, () => {
          // the column flips: by pay the low-pay jobs sit on top (go first); by surprises the high-pay repetitive job jumps to the top
          JOBS.forEach(([L, usual, bySur, sur], i) => {
            const slot = mix(usual, bySur, flip), y = 260 + slot * 140, keep = i === 0 || i === 2, x = mix(960, i === 0 ? 560 : i === 2 ? 1360 : 960, two), a = keep ? 1 : 1 - two;
            card(ctx, x, mix(y, 430, two), 560, 118, 0, a, () => { cap(ctx, L, -250, 10, 1, { size: 28, color: '#26285c' }); ctx.fillStyle = '#16184a'; rr(ctx, 10, -15, 250, 30, 10); ctx.fill(); const rs = prng(i + 5); for (let q = 0; q < sur; q++) star(ctx, 34 + q * 52 + rs() * 10, 0, 1, .6); if (!sur) cap(ctx, 'NO SURPRISES', 135, 9, 1, { size: 26, align: 'center', color: C.muted }); }, { seed: 60 + i });
          });
          cap(ctx, 'THE USUAL GUESS · WHO GOES FIRST', 960, 170, (1 - two) * (1 - pr(t, s.a + .6, .4)), { size: 28, align: 'center', color: C.muted });
          cap(ctx, 'BY SURPRISES · FEWEST GO FIRST', 960, 170, (1 - two) * pr(t, s.a + 1.9, .4), { size: 28, align: 'center', color: C.cyanWhite });
          if (two > 0) {
            cap(ctx, 'GOES FIRST', 560, 330, pr(t, r10 + .9, .5), { size: 36, align: 'center', color: C.cyanWhite }); cap(ctx, 'STAYS LONGER', 1360, 330, pr(t, r10 + 1.6, .5), { size: 36, align: 'center', color: C.amberLt });
            const g = pr(t, r10 + .9, .6); if (g > 0) addGlow(ctx, 560, 430, 300, .2 * g, C.cyan, C.cyanWhite);
            const w = pr(t, r10 + .6, 2.2, eout); robot(ctx, mix(-140, 470, w), 780, .36, { face: 1, near: [mix(.4, 2.4, pr(t, r10 + 2.8, .8)), .3, 0], legs: [Math.sin(t * 7) * .3 * (1 - w), .2, -Math.sin(t * 7) * .3 * (1 - w), .2], alpha: two });
            person(ctx, 1360, 780, 1.5, { pose: 'work', face: -1, col: C.silLt, rimCol: C.amberLt, alpha: two * pr(t, r10 + 1.4, .6) });
          }
        });
        // operator at a machine loop meets a robot · a cleaner walks through a row of rooms, each different
        withA(ctx, scene, () => {
          ctx.fillStyle = '#0d0f30'; ctx.fillRect(-200, 760, 2400, 400);
          ctx.fillStyle = C.creamDk; rr(ctx, 220, 520, 260, 240, 12); ctx.fill(); ctx.fillStyle = '#20225a'; ctx.fillRect(250, 560, 120, 70); arcArrow(ctx, 350, 440, 50, t * 3, t * 3 + 4.5, rgba(C.cyan, .7), 4, 1);
          const meet = pr(t, s.w('robot', 0, r11 + 2.5), .9, eout); person(ctx, 560 - meet * 60, 760, 1.6, { pose: 'operate', face: -1, col: C.silLt, rimCol: C.amberLt }); robot(ctx, mix(900, 640, meet), 760, .42, { face: -1, legs: [Math.sin(t * 6) * .25 * (1 - meet), .2, -Math.sin(t * 6) * .25 * (1 - meet), .2], alpha: meet });
          cap(ctx, 'SAME MACHINE ALL DAY', 400, 300, 1, { size: 26, align: 'center' });
          // the cleaner's row of rooms (cutaway): every room holds something else
          const rx = 1000; ctx.fillStyle = '#121446'; ctx.fillRect(rx, 420, 860, 340); ctx.strokeStyle = C.creamDk; ctx.lineWidth = 4; ctx.strokeRect(rx, 420, 860, 340); for (let k = 1; k < 4; k++) line(ctx, rx + k * 215, 420, rx + k * 215, 700, C.creamDk, 4);
          icon.couch(ctx, rx + 107, 760, .45); icon.dishes(ctx, rx + 322, 750, .8); icon.box(ctx, rx + 537, 760, 1, 1); icon.tv(ctx, rx + 752, 700, .45, .6);
          const cu = ((t - r11) * .18) % 1, cxp = rx + 40 + cu * 780; person(ctx, cxp, 760, 1.2, { pose: 'walk', ph: t * 7, face: 1, col: C.silLt, rimCol: C.amberLt }); icon.vacuum(ctx, cxp + 40, 760, .9);
          popStar(ctx, rx + 322, 600, t, r11 + 1.6, .9); popStar(ctx, rx + 537, 600, t, r11 + 2.4, .9); popStar(ctx, rx + 752, 600, t, r11 + 3.2, .9);
          cap(ctx, 'EVERY ROOM DIFFERENT', rx + 430, 300, 1, { size: 26, align: 'center' });
        });
      });
    },
    // carrier: the next room of the cleaner's row opens: it holds the workshop (learn a trade)
    out: { k: 'portal', lead: .5, dur: 1.1, win: [1430, 420, 215, 280] },
  });

  // ================= 8.12–8.18 · "learn a trade": the toolbox handed down; your hands; parents, teachers, you said it; the advice held like a roof beam =================
  S.push({
    id: '8.12',
    draw: (ctx, t, s) => {
      const r13 = s.r('8.13'), r14 = s.r('8.14'), r15 = s.r('8.15'), r16 = s.r('8.16'), r17 = s.r('8.17'), r18 = s.r('8.18');
      const c = camPath(t, [[s.a, { cx: 960, cy: 560, z: 1.0 }], [r13 - .4, { cx: 960, cy: 600, z: 1.04 }], [r13 + .8, { cx: 1000, cy: 640, z: 2.0 }], [r14 - .5, { cx: 1000, cy: 640, z: 2.05 }], [r14 + .7, { cx: 960, cy: 560, z: .9 }], [r17 - .3, { cx: 960, cy: 540, z: .92 }], [r17 + .6, { cx: 960, cy: 440, z: .95 }], [s.b, { cx: 960, cy: 470, z: .96 }]]);
      const handA = pr(t, r13 + .2, .5), glowA = (1 - pr(t, r18 + .2, 1.4)) * handA;
      cam(ctx, c.cx, c.cy, c.z, () => {
        wall(ctx, { top: '#0c1033', bottom: '#1e1c56', floor: 800, floorCol: '#0b0c27', x0: -800, x1: 2800 });
        lamp(ctx, 960, 250, .8, t, { poolY: 800, poolW: 900 });
        // the workshop roof and its beam
        ctx.fillStyle = '#141640'; poly(ctx, [[-300, 200], [960, -60], [2220, 200], [2220, 240], [-300, 240]]); ctx.fill();
        ctx.fillStyle = mixHex('#3a2f4a', C.apronSh, .6); rr(ctx, -200, 200, 2320, 46, 6); ctx.fill(); for (let k = 0; k < 6; k++) { ctx.fillStyle = '#2a2448'; ctx.fillRect(100 + k * 340, 246, 22, 554); }
        const bl = pr(t, r17 + .3, .6); if (bl > 0) { addGlow(ctx, 960, 222, 500, .18 * bl, C.amber, C.amberLt); cap(ctx, 'LEARN A TRADE', 960, 234, bl, { size: 30, align: 'center', color: C.cream }); }
        // the handover: an adult hands the toolbox to a young one
        const hand = pr(t, s.a + .5, 1.4, eio), tbx = mix(860, 1000, hand), tby = 700;
        person(ctx, 700, 800, 1.9, { pose: 'carry', face: 1, col: C.silLt, rimCol: C.amberLt, alpha: 1 - pr(t, r14 - .2, .6) * .3 });
        person(ctx, 1250, 800, 1.45, { pose: hand > .9 ? 'carry' : 'stand', face: -1, col: C.silLt, rimCol: C.amberLt, alpha: 1 - pr(t, r14 - .2, .6) * .3 });
        icon.toolbox(ctx, tbx, tby, 1.2);
        // your amber hands on the handle, with a warm glow that fades at "not because hands are magic"
        if (handA > 0) { if (glowA > 0) addGlow(ctx, tbx, tby - 80, 120, .8 * glowA, C.amber, C.amberLt); withA(ctx, handA, () => handGrip(ctx, tbx, tby - 74 * 1.2, .24, { curl: 1, sleeve: true })); }
        // parents · teachers · you: three people said it (three small memory cards hang under the beam)
        const INK = '#26285c', vig = (x, a, k, lab, seed) => card(ctx, x, 410 + (1 - a) * 40, 360, 230, seed % 2 ? -.03 : .03, a, () => {
          line(ctx, -160, 86, 160, 86, rgba(INK, .5), 3);
          if (k === 0) { ctx.fillStyle = rgba(INK, .8); ctx.fillRect(-60, 20, 150, 8); ctx.fillRect(-50, 28, 6, 58); ctx.fillRect(80, 28, 6, 58); person(ctx, -90, 86, .62, { pose: 'sit', face: 1, col: INK, rim: false, noShadow: true }); person(ctx, 120, 86, .7, { pose: 'point', face: -1, col: INK, rim: false, noShadow: true }); }
          if (k === 1) { ctx.strokeStyle = rgba(INK, .8); ctx.lineWidth = 4; ctx.strokeRect(-40, -46, 170, 100); icon.wrench(ctx, 45, 4, .45, -.3); person(ctx, -100, 86, .72, { pose: 'point', face: 1, col: INK, rim: false, noShadow: true }); }
          if (k === 2) { you(ctx, -60, 86, .72, { pose: 'point', face: 1, noShadow: true }); person(ctx, 80, 86, .5, { pose: 'stand', face: -1, col: INK, rim: false, noShadow: true }); }
          cap(ctx, lab, 0, -82, 1, { size: 26, align: 'center', color: INK });
          serif(ctx, '“', -150, -40, 1, { size: 90, color: C.amber, glowA: 0 });
        }, { seed });
        vig(420, pr(t, r14, .5, eout), 0, 'PARENTS', 31); vig(960, pr(t, r15, .5, eout), 1, 'TEACHERS', 32); vig(1500, pr(t, r16, .5, eout), 2, 'YOU, TOO?', 33);
      });
    },
    out: { k: 'iris', lead: .45, dur: 1.0, c: () => [960, 540 + (222 - 470) * .96, 40] },
  });

  // ================= 8.19–8.21 · the protection was a missing piece of software: the disc's wedge slides in; the toolbox gets a new top tray =================
  S.push({
    id: '8.19',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const r20 = s.r('8.20'), r21 = s.r('8.21');
      const wIn = pr(t, s.w('improves', 0, r20 + .6) - .25, 1.1, eio), tray = pr(t, r21 + .3, 1.0, eio), open = pr(t, r21, .5, eout);
      cam(ctx, 960, mix(470, 540, tray), mix(1.06, 1.0, tray), () => {
        const dy = mix(330, 250, tray), dr = mix(170, 130, tray); disc(ctx, 960, dy, dr, { on: .5 + .5 * wIn, wedge: [-.55, .35], wedgeIn: wIn });
        const wa = 1 - wIn; if (wa > 0) { arrow(ctx, 1330, 300, 1180, 320, rgba(C.amberLt, .8), 3, wa * pr(t, s.a + .6, .4), 16); cap(ctx, 'SOFTWARE', 1350, 300, wa * pr(t, s.a + .8, .5), { size: 34, color: C.amberLt }); }
        if (t > r20) cap(ctx, 'IMPROVES', 960, 110, env(t, r20 + .3, r21, .4, .4), { size: 30, align: 'center', color: C.cyanWhite });
        // the old toolbox opens: a new top tray slides in with a small replica arm beside the old tools
        withA(ctx, tray, () => {
          ctx.save(); ctx.translate(960, 820); ctx.scale(1.9, 1.9);
          ctx.fillStyle = C.amberDk; rr(ctx, -110, -90, 220, 90, 8); ctx.fill(); ctx.fillStyle = C.amber; rr(ctx, -110, -90, 220, 18, 6); ctx.fill();
          const ty = -90 - 40 * open - 30 * tray; ctx.fillStyle = '#2a2c66'; rr(ctx, -100, ty, 200, 34, 6); ctx.fill(); ctx.strokeStyle = rgba(C.cream, .5); ctx.lineWidth = 2; rr(ctx, -100, ty, 200, 34, 6); ctx.stroke();
          icon.wrench(ctx, -60, ty + 14, .35, .1);
          ctx.fillStyle = C.robo; capsule(ctx, 40, ty + 26, 52, ty - 10, 5); ctx.fill(); capsule(ctx, 52, ty - 10, 80, ty - 2, 4); ctx.fill(); fillC(ctx, 52, ty - 10, 4, C.joint); ctx.fillStyle = C.amber; rr(ctx, 76, ty - 10, 10, 12, 3); ctx.fill();
          ctx.restore();
          cap(ctx, 'A NEW ENDING', 1240, 720, pr(t, r21 + 1.0, .5), { size: 32, color: C.cream });
        });
      });
    },
    // carrier: the full disc unrolls into the work ribbon of the next shot
    // v2 (critic): first an iris closes onto the disc (A was cut to the disc at u = 0 = a hard pop, 794.87 s), then the disc flattens into the strip; sine, fade at the end
    out: { k: 'fn', lead: .7, dur: 1.5, fn: (ctx, u, dA, dB) => { const e = sine(u), e1 = sm(clamp(e / .45)), e2 = sm(clamp((e - .38) / .62)); dB(ctx); if (e2 > .99) return; const r = Math.exp(mix(Math.log(1320), Math.log(158), e1)); ctx.save(); ctx.globalAlpha *= 1 - sm(clamp((e2 - .85) / .14)); ctx.translate(960, mix(250, 580, e2)); ctx.scale(mix(1, 4.75, e2), mix(1, .13, e2)); ctx.translate(-960, -250); ctx.beginPath(); ctx.arc(960, 250, r, 0, 7); ctx.clip(); dA(ctx); ctx.restore(); } },
  });

  // ================= 8.22–8.24 · move toward the messiest part: your ribbon gets dense with sparks; the fill eats the calm part first; you show the machine =================
  S.push({
    id: '8.22',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#17164a');
      const r23 = s.r('8.23'), r24 = s.r('8.24'), walk = pr(t, s.a + .3, Math.max(1.5, r23 - s.a - .3), sine), fill = mix(0, 64, pr(t, r23 + .1, 2.2, eio)), robo = pr(t, r24 - .1, .9, eio);
      cam(ctx, mix(960, 1060, robo), mix(540, 500, robo), mix(1, 1.04, robo), () => {
        const X = (v) => 200 + v * 15;   // 0..100 along the ribbon
        ctx.fillStyle = '#2c2e6e'; rr(ctx, X(0), 560, X(100) - X(0), 40, 10); ctx.fill();
        if (fill > 0) { glowLine(ctx, [[X(0), 580], [X(fill), 580]], 1, { color: C.cyan, width: 8, glowW: 26, head: true }); }
        const r = prng(21); for (let k = 0; k < 34; k++) { const v = 100 - Math.pow(r(), 2.2) * 100, cov = v < fill; if (!cov) popStar(ctx, X(v), 540 - (k % 3) * 26, t, s.a + .2 + k * .04, .75); }
        cap(ctx, 'CALM', X(18), 650, pr(t, s.a + .5, .5), { size: 26, align: 'center', color: C.muted }); cap(ctx, 'MESSY', X(88), 650, pr(t, s.a + .7, .5), { size: 26, align: 'center', color: C.amberLt });
        if (t > r23) cap(ctx, 'SHRINKS LAST', X(88), 692, pr(t, r23 + 1.0, .5), { size: 26, align: 'center', color: C.amberLt });
        you(ctx, mix(X(10), X(80), walk), 560, 1.5, { pose: t > s.w('show', 0, r24 + 3.5) ? 'point' : walk < 1 ? 'walk' : 'stand', ph: t * 8, face: 1 });
        // the jammed robot on the ribbon: you show the move once; ghost dots copy into its disc
        if (robo > 0) withA(ctx, robo, () => {
          const rx = X(96); robot(ctx, rx, 560, .42, { face: -1, near: [.9, .6, 0], eye: .6 + .4 * Math.sin(t * 9) * (1 - pr(t, s.w('show', 0, r24 + 3.5) + .8, .6)), noShadow: true });
          popStar(ctx, rx - 70, 330, t, r24 + .2, 1.2);
          const show = s.w('show', 0, r24 + 3.5); if (t > show) for (let k = 0; k < 6; k++) { const u = ((t - show) * .8 + k / 6) % 1; fillC(ctx, mix(X(80) + 30, rx - 10, u), mix(450, 250, u) - Math.sin(Math.PI * u) * 50, 6, rgba(C.cyanWhite, .85)); }
          disc(ctx, rx, 230, 30, { on: .4 + .6 * pr(t, show + .8, 1.0) });
          cap(ctx, 'CALLED WHEN THE PLAN FALLS APART', X(58), 250, env(t, r24 + .3, show + .2, .4, .4), { size: 26, align: 'center', color: C.amberLt });
        });
      });
    },
    // carrier: the work ribbon splits open on the line of the car lift
    out: { k: 'seam', lead: .45, dur: 1.0, yA: 623, yB: 598 },
  });

  // ================= 8.25 · at the auto shop: the robot rotates the tires; the person chasing the rattle lies under the car =================
  S.push({
    id: '8.25',
    draw: (ctx, t, s) => {
      cam(ctx, 960, 560, mix(1.0, 1.06, lin(s.a, s.b, t)), () => {
        wall(ctx, { top: '#0c1033', bottom: '#1e1c56', floor: 800, floorCol: '#0b0c27' });
        lamp(ctx, 960, 60, 1, t, { poolY: 800, poolW: 1100 });
        ctx.fillStyle = '#3a3c7c'; ctx.fillRect(560, 620, 30, 180); ctx.fillRect(1330, 620, 30, 180); ctx.fillRect(540, 610, 840, 16);
        icon.car(ctx, 960, 610, 2.1);
        // the robot swaps a tire (repeats); the person under the car listens (amber wave = the rattle)
        const ph = (t * .6) % 1; robot(ctx, 1560, 800, .55, { face: -1, near: [1.2, .5 + .3 * Math.sin(ph * 6.28), 0], far: [1.0, .6, 0], grip: 1 });
        ctx.fillStyle = '#16173e'; circle(ctx, 1440 - 30 * Math.sin(ph * 6.28), 720, 44); ctx.fill(); ctx.strokeStyle = C.creamDk; ctx.lineWidth = 6; circle(ctx, 1440 - 30 * Math.sin(ph * 6.28), 720, 44); ctx.stroke();
        ctx.fillStyle = C.silLt; capsule(ctx, 700, 788, 900, 788, 18); ctx.fill(); capsule(ctx, 560, 790, 700, 788, 12); ctx.fill();
        for (let k = 0; k < 3; k++) { const rr0 = 40 + k * 26 + ((t * 40) % 26); ctx.strokeStyle = rgba(C.amberLt, .7 * (1 - k * .3)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(900, 770, rr0, -Math.PI * .95, -Math.PI * .55); ctx.stroke(); }
        popStar(ctx, 980, 660, t, s.a + 1.2, 1.1);
        cap(ctx, 'CHASES THE RATTLE', 640, 300, pr(t, s.a + .6, .5), { size: 28, align: 'center', color: C.amberLt }); line(ctx, 640, 316, 820, 740, rgba(C.amberLt, .5), 2, pr(t, s.a + .8, .5));
        cap(ctx, 'ROTATES THE TIRES', 1560, 300, pr(t, s.a + 1.4, .5), { size: 28, align: 'center', color: C.muted });
      });
    },
    // carrier: the lift beam becomes the year line
    out: { k: 'seam', lead: .45, dur: 1.0, yA: 601, yB: 600 },
  });

  // ================= 8.26–8.27 · nobody honest can give you a year (the year marks blur); Levine has a sense of how it will feel: the flat part =================
  S.push({
    id: '8.26',
    draw: (ctx, t, s) => {
      sky(ctx, t, { top: '#05071c', bottom: '#1b1a4e', stars: .7 });
      const r27 = s.r('8.27'), fac = pr(t, r27 - .2, 1.0, eio);
      cam(ctx, 960, 540, 1, () => {
        withA(ctx, 1 - fac, () => {
          line(ctx, 160, 600, 1760, 600, rgba(C.cream, .75), 4);
          for (let i = 0; i < 8; i++) { const x = 260 + i * 200, yr = String(2027 + i * 2), bl = pr(t, s.a + .4 + i * .08, 1.2); line(ctx, x, 586, x, 614, rgba(C.cream, .6), 3); for (let k = 0; k < 5; k++) cap(ctx, yr, x + (k - 2) * 13 * bl, 672, (k === 2 ? 1 : .3) * (1 - bl * .6), { size: 34, align: 'center', color: C.muted }); }
          serif(ctx, '?', 960, 470, pr(t, s.a + .9, .5) * (.8 + .2 * Math.sin(t * 2.2)), { size: 200, align: 'center', color: C.amber });
          cap(ctx, 'WHICH YEAR?', 960, 250, pr(t, s.a + 1.2, .5), { size: 30, align: 'center', color: C.muted });
        });
        withA(ctx, fac, () => { ctx.fillStyle = '#0a0b24'; ctx.fillRect(-500, 790, 3000, 600); facadeGraph(ctx, t, (i, j) => (i < 4 ? .25 : 0), mix(0, .62, pr(t, r27 + .2, 2.0, eio))); });
      });
      insert(ctx, t, r27 + .2, s.b + 1, SRC.levine);
    },
    out: { k: 'cut' },
  });

  // ================= 8.29–8.33 · the slow start hides a trap: the flat stretch, clumsy clips, you look away; the line kinks up into a warehouse roof =================
  S.push({
    id: '8.29',
    draw: (ctx, t, s) => {
      sky(ctx, t, { top: '#04061a', bottom: '#15143e', stars: .8 });
      const r30 = s.r('8.30'), r31 = s.r('8.31'), r32 = s.r('8.32'), r33 = s.r('8.33'), kink = pr(t, r33 + .3, 1.4, eio);
      cam(ctx, mix(960, 1100, lin(s.a, r33, t)), 540, 1, () => {
        // the flat line runs on into the dark; the knee is half hidden ahead
        const pts = []; for (let i = 0; i <= 80; i++) { const u = i / 80, x = -100 + u * 2300, k = clamp((x - 1500) / 500); pts.push([x, 640 - k * k * 360 * kink]); }
        glowLine(ctx, pts, 1, { color: C.cream, width: 4, glowW: 16, head: false });
        ctx.save(); const g = ctx.createLinearGradient(1300, 0, 2100, 0); g.addColorStop(0, rgba('#04061a', 0)); g.addColorStop(1, rgba('#04061a', .85 * (1 - kink))); ctx.fillStyle = g; ctx.fillRect(1300, 200, 900, 600); ctx.restore();
        const knee = Math.max(env(t, s.a + 1, r30, .5, .5), pr(t, r33 + .8, .5)); if (knee > 0) { ctx.strokeStyle = rgba(C.amberLt, .5 * knee); ctx.setLineDash([8, 8]); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(1560, 600, 70, 0, 7); ctx.stroke(); ctx.setLineDash([]); cap(ctx, 'THE TRAP', 1560, 500, knee, { size: 26, align: 'center', color: C.amberLt }); }
        // you walk along it, relaxed; later you turn away
        const away = pr(t, r32, .6), wk = t < r32 ? 1 : 0; you(ctx, mix(500, 900, lin(s.a, r32, Math.min(t, r32))), 640, 1.6, { pose: away > .5 ? 'back' : 'walk', ph: t * 7 * wk, face: away > .5 ? -1 : 1 });
        // clumsy clips · missed deadlines · robots tipping over in front of crowds
        const pn = env(t, r30 - .1, r31 + .4, .4, .5);
        if (pn > 0) [[420, 'box'], [960, 'deadline'], [1500, 'stage']].forEach(([x, k], i) => { const a = pn * pr(t, r30 + i * .9, .4, eout); if (a <= 0) return; withA(ctx, a, () => {
          ctx.fillStyle = '#10123a'; rr(ctx, x - 220, 170, 440, 260, 12); ctx.fill(); ctx.strokeStyle = rgba(C.cream, .6); ctx.lineWidth = 3; rr(ctx, x - 220, 170, 440, 260, 12); ctx.stroke();
          ctx.save(); ctx.beginPath(); ctx.rect(x - 220, 170, 440, 260); ctx.clip(); const u = clamp((t - r30 - i * .9) / 1.2);
          if (k === 'box') { robot(ctx, x - 60, 420, .34, { face: 1, near: [.4 + u, .4, 0] }); at(ctx, x + 60, mix(300, 410, u * u), 1, u * 1.5, () => icon.box(ctx, 0, 0, .8, u)); }
          if (k === 'deadline') { line(ctx, x - 180, 360, x + 180, 360, rgba(C.cream, .6), 3); const mx = x - 60 + u * 150; line(ctx, mx, 330, mx, 390, C.amberLt, 4); cap(ctx, 'DEADLINE', mx, 310, 1, { size: 26, align: 'center', color: C.amberLt }); arrow(ctx, mx + 10, 400, mx + 70, 400, rgba(C.amberLt, .7), 3, 1, 12); }
          if (k === 'stage') { ctx.fillStyle = '#2a2c66'; ctx.fillRect(x - 220, 380, 440, 50); at(ctx, x, 380, 1, u * 1.3, () => robot(ctx, 0, 0, .3, { face: 1, noShadow: true })); for (let q = 0; q < 7; q++) fillC(ctx, x - 200 + q * 66, 425, 14, C.sil); }
          ctx.restore(); }); });
        if (t > r31 && t < r33) cap(ctx, 'NOTHING HAPPENING?', 700, 330, env(t, r31 + .2, r33, .4, .4), { size: 28, align: 'center', color: C.muted });
      });
    },
    // carrier: the dashed trap circle at the knee opens as an iris into the scenario
    out: { k: 'iris', lead: .5, dur: 1.1, c: [1420, 600, 70] },
  });

  // ================= 9.01 · SCENARIO: some night in the twenty-thirties; a warehouse runs with its lights turned low =================
  S.push({
    id: '9.01',
    draw: (ctx, t, s) => {
      sky(ctx, t, { top: '#03051a', bottom: '#141a46', stars: 1 });
      const r2 = s.r('9.02');
      cam(ctx, 960, 540, mix(1.0, 1.15, lin(s.a, s.b, t)), () => {
        ctx.fillStyle = '#080a22'; ctx.fillRect(-500, 760, 3000, 600);
        warehouse(ctx, 160, 760, 1600, 300, 8, .25);
        for (let k = 0; k < 6; k++) { const x = 300 + k * 260; ctx.fillStyle = '#141838'; ctx.fillRect(x, 520, 8, 240); addGlow(ctx, x + 4, 516, 60, .35, C.gold, C.goldCore); pool(ctx, x + 4, 770, 90, 14, .3, C.gold); }
        ctx.fillStyle = rgba(C.cyanWhite, .25); ctx.fillRect(820, 600, 280, 160); addGlow(ctx, 960, 680, 240, .2, C.cyan, C.cyanWhite);
        cap(ctx, 'LIGHTS LOW', 960, 360, pr(t, r2, .5), { size: 26, align: 'center', color: C.muted });
      });
    },
    out: { k: 'portal', lead: .5, dur: 1.1, win: (t, h) => { const z = mix(1.0, 1.15, lin(h.a, h.b, t)); return [960 + (820 - 960) * z, 540 + (600 - 540) * z, 280 * z, 160 * z]; } },
  });

  // ================= 9.02–9.05 · inside: aisles in dim cyan light, robots picking and packing; ghosts of the old night shift fade =================
  const aisles = (ctx, t, o = {}) => {
    const g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#06102a'); g.addColorStop(1, '#0d1c3e'); ctx.fillStyle = g; ctx.fillRect(-2000, -1000, 6000, 3200);
    ctx.fillStyle = '#081430'; ctx.fillRect(-2000, 820, 6000, 1000);
    for (let k = 0; k < 7; k++) { addGlow(ctx, -200 + k * 420, 60, 220, .12, C.cyan, C.cyanWhite); ctx.fillStyle = rgba(C.cyanWhite, .5); ctx.fillRect(-260 + k * 420, 56, 120, 6); }
    for (let k = 0; k < (o.n ?? 6); k++) rack(ctx, -300 + k * 460, 820, 320, 560, k + 3, .95);
  };
  S.push({
    id: '9.02',
    draw: (ctx, t, s) => {
      const r3 = s.r('9.03'), r4 = s.r('9.04'), r5 = s.r('9.05');
      cam(ctx, mix(900, 1060, lin(s.a, s.b, t)), 520, 1.0, () => {
        aisles(ctx, t);
        // robots move along the aisle floor, picking and packing
        for (let k = 0; k < 4; k++) { const sp = 150 + k * 30, x = ((t - s.a) * sp + k * 560) % 2600 - 400, a = pr(t, r3 - .3 + k * .2, .5); robot(ctx, x, 830, .46, { face: 1, near: [1.1 + .3 * Math.sin(t * 3 + k), .5, 0], far: [.9, .6, 0], grip: .8, legs: [Math.sin(t * 6 + k) * .25, .2, -Math.sin(t * 6 + k) * .25, .2], alpha: a, eye: 1 }); withA(ctx, a, () => icon.box(ctx, x + 120, 640, .6)); }
        // ghost of a person hauling boxes (9.04), ghost of one motion repeated until a shoulder gives out (9.05)
        ghost(ctx, env(t, r4 - .1, r5 + .2, .4, 1.2) * (1 - pr(t, r4 + 1.6, 1.4)), () => { person(ctx, 1240, 830, 2.0, { pose: 'carry', face: -1, col: C.cream, rim: false }); icon.box(ctx, 1200, 620, 1.2); });
        const sh = env(t, r5 - .1, s.b + .2, .4, .6) * (1 - pr(t, r5 + 2.0, 1.2)); ghost(ctx, sh, () => { const ph = Math.sin(t * 5); person(ctx, 1600, 830, 2.0, { pose: 'stand', face: -1, col: C.cream, rim: false, arms: [[1.6 + .9 * ph, .3], [.2, .1]] }); }); if (sh > 0) { addGlow(ctx, 1600 - 15 * 2, 830 - 122 * 2, 40, .5 * sh, C.amber, C.amberLt); }
      });
    },
    out: { k: 'slide', lead: .45, dur: 1.0, dir: -1 },
  });

  // ================= 9.06–9.09 · one woman watches the floor from a glass booth; she used to work these aisles; the first robot; her screen full of sparks =================
  S.push({
    id: '9.06',
    draw: (ctx, t, s) => {
      const r7 = s.r('9.07'), r8 = s.r('9.08'), r9 = s.r('9.09'), fb = env(t, r8 - .1, r9 + .1, .5, .5), scr = glide(t, r9 - .1, 1.0, 2.2);   // v2: the 3.6x push into her screen as a glide (877.5 s flag)
      cam(ctx, mix(960, 1410, scr), mix(540, 512, scr), mix(1.0, 3.6, scr), () => {
        aisles(ctx, t, { n: 6 });
        // the glass booth
        ctx.fillStyle = rgba('#0b1a3c', .85); ctx.fillRect(980, 300, 700, 520); ctx.strokeStyle = rgba(C.cyanWhite, .6); ctx.lineWidth = 6; ctx.strokeRect(980, 300, 700, 520); line(ctx, 1330, 300, 1330, 820, rgba(C.cyanWhite, .3), 3);
        ctx.fillStyle = '#1e2a5a'; ctx.fillRect(1100, 620, 460, 20);
        for (let k = 0; k < 2; k++) { ctx.fillStyle = '#0e1838'; rr(ctx, 1180 + k * 160, 470, 140, 100, 6); ctx.fill(); ctx.fillStyle = rgba(C.cyanWhite, .35); rr(ctx, 1188 + k * 160, 478, 124, 84, 4); ctx.fill(); }
        addGlow(ctx, 1330, 520, 200, .25, C.cyan, C.cyanWhite);
        person(ctx, 1330, 760, 1.6, { pose: 'sit', face: 1, col: C.silLt, rimCol: C.cyanWhite });
        // her screen (close): the floor plan with amber sparks
        if (scr > 0) { const sx = 1188 + 160, sy = 478; ctx.save(); ctx.beginPath(); ctx.rect(sx, sy, 124, 84); ctx.clip(); ctx.fillStyle = '#0a1a3a'; ctx.fillRect(sx, sy, 124, 84); ctx.strokeStyle = rgba(C.cyanWhite, .7); ctx.lineWidth = 1.2; for (let k = 0; k < 5; k++) ctx.strokeRect(sx + 8 + k * 23, sy + 10, 12, 64); const r = prng(4); for (let q = 0; q < 5; q++) { const px = sx + 10 + r() * 104, py = sy + 12 + r() * 60, a = pr(t, r9 + .4 + q * .3, .3, back); if (a > 0) { addGlow(ctx, px, py, 14, .9 * a, C.amber, C.amberLt); fillC(ctx, px, py, 4 * a, C.amberLt); } } ctx.restore(); }
        // ghost of her in the aisle (9.07)
        ghost(ctx, env(t, r7 - .1, r8, .4, .6), () => { person(ctx, 560, 830, 1.9, { pose: 'carry', face: 1, col: C.cream, rim: false }); icon.box(ctx, 610, 640, 1.0); });
        // flashback (9.08): the first robot rolls in, she holds a training tablet (warm tint)
        if (fb > 0) withA(ctx, fb, () => { ctx.fillStyle = rgba('#3a2a20', .55); ctx.fillRect(-600, -400, 3200, 1600); const rin = pr(t, r8 + .2, 1.6, eout); robot(ctx, mix(-200, 420, rin), 830, .52, { face: 1, legs: [Math.sin(t * 6) * .2 * (1 - rin), .2, -Math.sin(t * 6) * .2 * (1 - rin), .2] }); person(ctx, 760, 830, 1.9, { pose: 'carry', face: -1, col: mixHex(C.silLt, C.amberLt, .3), rimCol: C.amberLt }); ctx.fillStyle = '#0e1838'; rr(ctx, 700, 640, 70, 50, 6); ctx.fill(); ctx.fillStyle = rgba(C.cyanWhite, .6); rr(ctx, 706, 646, 58, 38, 4); ctx.fill(); cap(ctx, 'THE FIRST ROBOT', 560, 380, 1, { size: 28, align: 'center', color: C.amberLt }); });
      });
    },
    out: { k: 'slide', lead: .45, dur: 1.0, dir: -1 },
  });

  // ================= 9.10–9.11 · a man fixes a jammed gripper at a bench; behind him, the ghost of the forklift he used to drive =================
  S.push({
    id: '9.10',
    draw: (ctx, t, s) => {
      const r11 = s.r('9.11');
      cam(ctx, 960, 560, mix(1.06, 1.0, lin(s.a, s.b, t)), () => {
        aisles(ctx, t, { n: 6 });
        ghost(ctx, pr(t, r11, .6) * .9, () => { ctx.save(); ctx.translate(560, 830); ctx.scale(3.2, 3.2); icon.forklift(ctx, 0, 0, 1); ctx.restore(); });
        lamp(ctx, 1160, 300, .8, t, { poolY: 660, poolW: 700 });
        ctx.fillStyle = '#2a3a72'; ctx.fillRect(900, 660, 560, 18); ctx.fillStyle = '#1b2a5a'; ctx.fillRect(920, 678, 16, 152); ctx.fillRect(1424, 678, 16, 152);
        gripperGrip(ctx, 1120, 640, .34, { close: .5 + .5 * Math.sin(t * 2), rot: -.3 }); popStar(ctx, 1110, 590, t, s.a + .5, 1.1);
        person(ctx, 1500, 830, 1.9, { pose: 'work', face: -1, col: C.silLt, rimCol: C.cyanWhite });
        icon.wrench(ctx, 1040, 650, .5, -.2);
      });
    },
    out: { k: 'slide', lead: .45, dur: 1.0, dir: -1 },
  });

  // ================= 9.12–9.13 · 2:00 a.m.: a torn box stops a robot; she guides it through from her chair, once (replica arm) =================
  S.push({
    id: '9.12',
    draw: (ctx, t, s) => {
      const r13 = s.r('9.13'), guide = pr(t, r13 + .2, .8, eio), mv = t > r13 + .8 ? Math.sin(Math.min(1, (t - r13 - .8) / 2.2) * Math.PI) : 0;
      cam(ctx, mix(860, 1060, guide), 540, mix(1.04, .96, guide), () => {
        aisles(ctx, t, { n: 5 });
        cap(ctx, '2:00 AM', 300, 240, pr(t, s.a + .2, .5), { size: 34, color: C.cream });
        const halt = pr(t, s.w('torn', 0, s.a + 1.8) + .2, .3);
        robot(ctx, 820, 830, .62, { face: 1, near: [1.2 - .4 * mv, .5 + .8 * mv, .4 * mv], far: [1.0, .6, 0], grip: .6, eye: 1 - .3 * Math.sin(t * 8) * halt * (1 - mv) });
        icon.box(ctx, 1080, 830, 1.7, 1); popStar(ctx, 1080, 640, t, s.a + 2.0, 1.3);
        // her chair and the replica arm: she moves it once, the robot mirrors it
        if (guide > 0) withA(ctx, guide, () => { const g = rig(ctx, 1760, 830, 1.5, t, { ang: [.6 - .5 * mv, .9 + .6 * mv], chair: true, op: 1 }); for (let k = 0; k < 5; k++) { const u = ((t * .9) + k / 5) % 1; if (mv > 0) fillC(ctx, mix(1700, 900, u), 470 - Math.sin(Math.PI * u) * 90, 5, rgba(C.cyanWhite, .8)); } });
        cap(ctx, 'ONCE', 1300, 300, pr(t, s.w('once', 0, r13 + 2.8), .5), { size: 34, align: 'center', color: C.cyanWhite });
      });
    },
    // carrier: pull back out of one lit window of the first warehouse roof (9.14 starts close on it)
    out: { k: 'pull', lead: .5, dur: 1.1, win: [995, 565, 96, 60] },
  });

  // ================= 9.14–9.18 · WOW: by morning every warehouse knows the move: a cyan pulse runs from roof to roof; no memo, no retraining; one disc above =================
  // ten warehouses recede along the highway; the camera starts on the first roof (where the torn box was) and pulls back with the pulse
  const WH = (() => { const out = []; let x = -60; for (let k = 0; k < 10; k++) { const f = Math.pow(.78, k), w = 640 * f; out.push([x, 650 + 230 * f, w, 240 * f, Math.max(3, Math.round(7 - k * .5))]); x += w * .85; } return out; })();
  const cam914 = (t, s, r15) => camPath(t, [[s.a, { cx: 300, cy: 700, z: 2.1 }], [s.a + .7, { cx: 330, cy: 690, z: 1.95 }], [r15 - .2, { cx: 1180, cy: 640, z: .95 }], [s.b, { cx: 1196, cy: 636, z: .97 }]]);
  S.push({
    id: '9.14',
    draw: (ctx, t, s) => {
      const r15 = s.r('9.15'), r16 = s.r('9.16'), r17 = s.r('9.17'), r18 = s.r('9.18');
      const dawn = pr(t, s.a, s.b - s.a, sine), c = cam914(t, s, r15);
      sky(ctx, t, { top: mixHex('#04061a', '#1c2a66', dawn), bottom: mixHex('#141a46', '#5a4a7a', dawn), stars: 1 - dawn, dawn });
      cam(ctx, c.cx, c.cy, c.z, () => {
        ctx.fillStyle = '#070920'; ctx.fillRect(-800, 650, 4200, 900);
        addGlow(ctx, 2300, 650, 900, .25 * dawn, C.gold, C.goldCore);
        // the highway along the row (car lights drift toward the horizon)
        ctx.fillStyle = '#10123a'; poly(ctx, [[-800, 930], [2700, 662], [2700, 672], [-800, 990]]); ctx.fill();
        for (let k = 0; k < 22; k++) { const u = (k / 22 + (t - s.a) * .04) % 1, x = mix(-700, 2650, u), y = mix(960, 667, u); fillC(ctx, x, y, 4 * (1 - u * .7), rgba(C.gold, .75 * (1 - u * .5))); }
        const T0 = (k) => s.a + .6 + k * .45, all = env(t, r17 + .1, r18 + 1.2, .25, .9);
        for (let k = WH.length - 1; k >= 0; k--) {
          const [x, y, w, h, n] = WH[k], pts = warehouse(ctx, x, y, w, h, n, .2);
          const p = Math.max(t < r17 + .1 ? env(t, T0(k), T0(k) + 1.4, .12, 1.0) : 0, all, t > T0(k) + .3 ? .22 : 0);
          if (p > 0) { glowLine(ctx, pts, 1, { color: C.cyanWhite, width: 2 + 3 * p, glowW: 26 * p, head: false, alpha: Math.min(1, p * 1.2) }); addGlow(ctx, x + w / 2, y - h, w * .7, .35 * p, C.cyan, C.cyanWhite); }
        }
        // the pulse itself hops from roof to roof
        if (t < r17) { const kf = (t - s.a - .6) / .45; if (kf > 0 && kf < WH.length - 1) { const k0 = Math.floor(kf), f = kf - k0, A = WH[k0], B = WH[k0 + 1]; const px = mix(A[0] + A[2] / 2, B[0] + B[2] / 2, f), py = mix(A[1] - A[3] - 40 * Math.pow(.78, k0), B[1] - B[3] - 40 * Math.pow(.78, k0 + 1), f) - Math.sin(Math.PI * f) * 90 * Math.pow(.78, k0); addGlow(ctx, px, py, 60 * Math.pow(.85, k0), 1, C.cyan, C.cyanWhite); fillC(ctx, px, py, 9 * Math.pow(.85, k0), C.cyanWhite); } }
        // no memo: a paper memo drifts away · no retraining: an empty training room
        const mm = pr(t, r15 - .1, 1.8, eout); if (t > r15 - .1 && mm < 1) withA(ctx, (1 - mm) * pr(t, r15 - .1, .35, sine), () =>   /* v2: fades in (popped in at full alpha, 899.9 s) */ icon.memo(ctx, mix(820, 520, mm), mix(330, 80, mm), 1.8, mm * 1.6 - .2));
        const tr = env(t, r16 - .1, r17 + .1, .4, .5); if (tr > 0) withA(ctx, tr, () => { ctx.fillStyle = '#10123a'; rr(ctx, 1380, 120, 520, 300, 12); ctx.fill(); ctx.strokeStyle = rgba(C.cream, .6); ctx.lineWidth = 3; rr(ctx, 1380, 120, 520, 300, 12); ctx.stroke(); ctx.fillStyle = C.creamDk; rr(ctx, 1420, 160, 220, 120, 4); ctx.fill(); for (let k = 0; k < 4; k++) { ctx.fillStyle = '#2a2c66'; ctx.fillRect(1420 + k * 110, 370, 70, 12); ctx.fillRect(1466 + k * 110, 326, 12, 56); } cap(ctx, 'TRAINING ROOM · EMPTY', 1640, 100, 1, { size: 30, align: 'center', color: C.muted }); });
        // one disc above all roofs, a line down to every roof
        const d = pr(t, r18, 1.0, eout); if (d > 0) { disc(ctx, 1180, 230, 80, { on: d }); WH.forEach(([x, y, w, h]) => line(ctx, 1180, 320, x + w / 2, y - h - 30 * w / 640, rgba(C.cyan, .5 * d), 2.5)); }
        cap(ctx, 'ONE CORRECTION · EVERYWHERE · OVERNIGHT', 1180, 300, env(t, r17 + .3, r18 + .2, .4, .4), { size: 36, align: 'center', color: C.cyanWhite });
      });
    },
    // carrier: through the gold door of the fourth warehouse into the hall
    out: { k: 'portal', lead: .5, dur: 1.1, win: (t, h) => { const c = camPath(t, [[h.a, { cx: 1180, cy: 640, z: .95 }], [h.b, { cx: 1196, cy: 636, z: .97 }]]), [x, y, w, hh] = WH[3]; return [960 + (x + w * .08 - c.cx) * c.z, 540 + (y - hh * .5 - c.cy) * c.z, w * .07 * c.z, hh * .5 * c.z]; } },
  });

  // ================= 9.19–9.20 · the night shift is down to two people in a huge hall; pull back: the warehouse shrinks to a lit pane in the dark =================
  S.push({
    id: '9.19',
    draw: (ctx, t, s) => {
      const r20 = s.r('9.20'), back2 = pr(t, r20 - .1, Math.max(1.5, s.b - r20), eio);
      night(ctx, '#020310', '#05061a');
      const z = Math.exp(mix(Math.log(.62), Math.log(.09), back2));
      cam(ctx, 960, 470, z, () => {
        ctx.save(); ctx.beginPath(); ctx.rect(-640, -130, 3200, 1100); ctx.clip();
        aisles(ctx, t, { n: 8 });
        for (let k = 0; k < 5; k++) { const x = ((t - s.a) * 140 + k * 700) % 3400 - 700; robot(ctx, x, 830, .46, { face: 1, grip: .8, legs: [Math.sin(t * 6 + k) * .25, .2, -Math.sin(t * 6 + k) * .25, .2] }); }
        ctx.fillStyle = rgba('#0b1a3c', .85); ctx.fillRect(1700, 500, 380, 320); ctx.strokeStyle = rgba(C.cyanWhite, .6); ctx.lineWidth = 6; ctx.strokeRect(1700, 500, 380, 320); addGlow(ctx, 1890, 640, 160, .3, C.cyan, C.cyanWhite); person(ctx, 1890, 790, 1.4, { pose: 'sit', face: -1, col: C.silLt, rimCol: C.cyanWhite });
        lamp(ctx, 200, 420, .7, t, { poolY: 700, poolW: 460 }); ctx.fillStyle = '#2a3a72'; ctx.fillRect(40, 700, 320, 14); person(ctx, 420, 830, 1.6, { pose: 'work', face: -1, col: C.silLt, rimCol: C.cyanWhite });
        ctx.restore();
        ctx.strokeStyle = rgba(C.cyanWhite, .5 * back2); ctx.lineWidth = 3 / z; ctx.strokeRect(-640, -130, 3200, 1100);
      });
      cap(ctx, 'TWO PEOPLE', 960, 160, env(t, s.a + .5, r20 + .3, .5, .5), { size: 30, align: 'center', color: C.cream });
    },
    // carrier: the lit pane of the hall splits open on the horizon line of the hill
    out: { k: 'seam', lead: .45, dur: 1.0, yA: 535, yB: 600 },
  });

  // ================= 9.21 · so will you see it coming? you on a hill, looking at the horizon (hard cut at mid-roll 5) =================
  S.push({
    id: '9.21',
    draw: (ctx, t, s) => {
      sky(ctx, t, { top: '#03051a', bottom: '#1a1a4e', stars: 1, dawn: .25 });
      cam(ctx, 960, 540, mix(1.0, 1.05, lin(s.a, s.b, t)), () => {
        addGlow(ctx, 1300, 600, 500, .12, C.cyan, C.cyanWhite); line(ctx, -200, 600, 2200, 600, rgba(C.cyanWhite, .25), 2);
        ctx.fillStyle = '#080a22'; ctx.beginPath(); ctx.moveTo(-200, 1100); ctx.lineTo(-200, 720); ctx.quadraticCurveTo(500, 560, 1100, 700); ctx.quadraticCurveTo(1500, 780, 2200, 760); ctx.lineTo(2200, 1100); ctx.fill();
        you(ctx, 560, 650, 1.9, { pose: 'back', face: 1 });
      });
    },
    out: { k: 'cut' },
  });

  // ================= 10.01–10.06 · you will, if you watch the right thing: the couch, the light strip on the shelf; skip the staged shows; one number =================
  S.push({
    id: '10.01', pre: (R, T) => R['10.01'] - T.MR(5),
    draw: (ctx, t, s) => {
      const r2 = s.r('10.02'), r3 = s.r('10.03'), r4 = s.r('10.04'), r5 = s.r('10.05'), r6 = s.r('10.06');
      const vids = env(t, r2 - .1, r4 - .3, .5, .6), curt = pr(t, r3 + .2, .8, eio), num = env(t, r4 - .1, r5 + .3, .5, .5), tv = pr(t, r6 - .2, .8, eio);
      const c = camPath(t, [[s.a, { cx: 960, cy: 560, z: 1 }], [r4 - .1, { cx: 960, cy: 560, z: 1 }], [r4 + .8, { cx: 800, cy: 330, z: 1.35 }], [r5 - .2, { cx: 812, cy: 334, z: 1.38 }], [r5 + .5, { cx: 960, cy: 560, z: 1 }], [r6 - .2, { cx: 960, cy: 560, z: 1 }], [r6 + .6, { cx: 1120, cy: 560, z: 1.08 }], [s.b, { cx: 1120, cy: 560, z: 1.08 }]]);
      cam(ctx, c.cx, c.cy, c.z, () => {
        wall(ctx, { top: '#0c1033', bottom: '#1e1c56', floor: 820, floorCol: '#0b0c27' });
        // the wall shelf with its light strip (the number to watch)
        ctx.fillStyle = '#2a2c66'; ctx.fillRect(300, 380, 1100, 16); const sf = mix(0, 1100 * .42, pr(t, s.a + .4, 2.0, eout)); glowLine(ctx, [[300, 400], [300 + sf, 400]], 1, { color: C.cyan, width: 4, glowW: 18, head: true });
        lamp(ctx, 240, 300, .7, t, { poolY: 820, poolW: 500 });
        // couch (its backrest rhymes with the hill line of the last picture) and you on it
        icon.couch(ctx, 760, 820, 2.0); you(ctx, 760, 770, 1.9, { pose: 'sit', face: 1, look: tv > .5 ? -.05 : -.2 });
        // the couch table with a stack of reports that slides off (10.05)
        ctx.fillStyle = '#2a2c66'; ctx.fillRect(1060, 740, 220, 12); ctx.fillRect(1070, 752, 10, 68); ctx.fillRect(1260, 752, 10, 68);
        const off = pr(t, r5 + .2, .9, ein); for (let k = 0; k < 5; k++) at(ctx, 1170 + off * (90 + k * 30), 730 - k * 10 + off * off * (90 + k * 4), 1, off * (k - 2) * .4, () => { ctx.fillStyle = k % 2 ? C.cream : C.creamDk; rr(ctx, -50, -6, 100, 10, 2); ctx.fill(); });
        if (t > r5) cap(ctx, 'RESEARCH REPORTS', 1170, 660, env(t, r5, r6, .3, .3), { size: 26, align: 'center', color: C.muted });
        // the TV (10.06) with a robot video
        icon.tv(ctx, 1560, 600, 1.3, .3 + .7 * tv); if (tv > 0) withA(ctx, tv, () => robot(ctx, 1560, 590, .2, { face: 1, near: [1 + .3 * Math.sin(t * 3), .5, 0], noShadow: true }));
        // the dancing robot and the launch stage slide in and away; the curtain swings: operators behind it
        if (vids > 0) { const sl = (1 - vids) * -600; withA(ctx, vids, () => {
          player(ctx, 420 + sl, 130, 440, 250, t, { prog: (t * .3) % 1 }); ctx.save(); ctx.beginPath(); ctx.rect(420 + sl, 130, 440, 250); ctx.clip(); robot(ctx, 640 + sl, 340, .3, { face: 1, near: [2 + .8 * Math.sin(t * 6), .3, 0], far: [2 - .8 * Math.sin(t * 6), .3, 0], legs: [.3 * Math.sin(t * 6), .2, -.3 * Math.sin(t * 6), .2], lean: .1 * Math.sin(t * 6), noShadow: true }); ctx.restore(); cap(ctx, 'DANCING', 640 + sl, 118, 1, { size: 26, align: 'center', color: C.muted });
          player(ctx, 1000 + sl, 130, 440, 250, t, { prog: .6 }); ctx.save(); ctx.beginPath(); ctx.rect(1000 + sl, 130, 440, 250); ctx.clip(); ctx.fillStyle = '#2a2c66'; ctx.fillRect(1000 + sl, 330, 440, 50); robot(ctx, 1150 + sl, 330, .26, { face: 1, noShadow: true });
          for (let k = 0; k < 2; k++) person(ctx, 1300 + sl + k * 60, 330, .55, { pose: 'operate', face: -1, col: C.silLt, rimCol: C.amberLt });
          ctx.fillStyle = mixHex('#3a2a5a', C.amberDk, .35); const cw = mix(220, 30, curt); ctx.fillRect(1440 + sl - cw, 130, cw, 200); ctx.restore(); cap(ctx, 'LAUNCH EVENT', 1220 + sl, 118, 1, { size: 26, align: 'center', color: C.muted });
          if (curt > .5) cap(ctx, 'STAGED', 1220 + sl, 470, (curt - .5) * 2, { size: 28, align: 'center', color: C.amberLt }); }); }
        // one number: the longest chore a robot can tackle by itself, somewhere new
        if (num > 0) withA(ctx, num, () => { marker(ctx, 300 + 1100 * .42, 387, 'LONGEST CHORE · ALONE', '≈ 7 MIN', 1, { h: 120, size: 64, align: 'left', dx: 14 }); plan(ctx, { ox: 400, oy: 170, sc: .16, ...HOUSE }); cap(ctx, 'NEW PLACE', 458, 286, 1, { size: 26, align: 'center', color: C.muted }); });
      });
    },
    out: { k: 'portal', lead: .5, dur: 1.0, win: (t, h) => { const z = 1.08; return [960 + (1560 - 150 * 1.3 - 1120) * z, 560 + (600 - 180 * 1.3 - 560) * z, 300 * 1.3 * z, 180 * 1.3 * z]; } },
  });

  // ================= 10.07–10.11 · look closer at the next video: three checks (one take? new place? anyone steering?), then let the strip run =================
  S.push({
    id: '10.07',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const r8 = s.r('10.08'), r9 = s.r('10.09'), r10 = s.r('10.10'), r11 = s.r('10.11');
      cam(ctx, 960, 520, mix(1.02, 1.0, lin(s.a, s.b, t)), () => {
        player(ctx, 460, 110, 1000, 470, t, { prog: t > r11 ? .1 + .9 * pr(t, r11, 3, eio) : .1 });
        ctx.save(); ctx.beginPath(); ctx.rect(460, 110, 1000, 470); ctx.clip(); ctx.fillStyle = '#1e2058'; ctx.fillRect(460, 470, 1000, 110); counter(ctx, 600, 1360, 470, { floor: 580, cab: false }); robot(ctx, 900, 560, .55, { face: 1, near: [1.2 + .2 * Math.sin(t * 2), .5, 0], far: [1, .6, 0], grip: .6 }); cup(ctx, 1080, 446, 1.0, { steamT: t }); ctx.restore();
        // the three check slots (framed tiles; a tile lights cyan when its question is asked — no tick marks)
        const slot = (i, r0, lab, fn) => { const x = 460 + i * 350, a = pr(t, s.a + .5 + i * .15, .4, eout), on = pr(t, r0 + .2, .5); card(ctx, x + 150, 720, 300, 170, 0, a, null, { col: '#16184a', seed: 70 + i }); if (a <= 0) return; withA(ctx, a, () => { ctx.strokeStyle = rgba(on > 0 ? C.cyanWhite : C.cream, .35 + .6 * on); ctx.lineWidth = 3 + 2 * on; rr(ctx, x, 635, 300, 170, 10); ctx.stroke(); if (on > 0) addGlow(ctx, x + 150, 720, 160, .15 * on, C.cyan, C.cyanWhite); fn(x + 150, 715, on); cap(ctx, lab, x + 150, 610, 1, { size: 26, align: 'center', color: on > 0 ? C.cyanWhite : C.muted }); }); };
        slot(0, r8, 'ONE TAKE?', (x, y, on) => { ctx.fillStyle = rgba(C.cream, .25); rr(ctx, x - 110, y - 8, 220, 16, 8); ctx.fill(); ctx.fillStyle = rgba(C.cyanWhite, .9); rr(ctx, x - 110, y - 8, 220 * on, 16, 8); ctx.fill(); });
        slot(1, r9, 'NEW PLACE?', (x, y, on) => { plan(ctx, { ox: x - 58, oy: y - 45, sc: .16, ...HOUSE, wall: on > 0 ? C.cyanWhite : C.cream }); });
        slot(2, r10, 'ANYONE STEERING?', (x, y, on) => { rig(ctx, x - 30, y + 70, .55, t, { ang: [.6, .9], chair: true, op: 0 }); });
      });
    },
    // carrier: the video frame collapses into its progress line, which becomes the measuring strip
    out: { k: 'fn', lead: .7, dur: 1.4, fn: (ctx, u, dA, dB) => { const e = sine(u); dB(ctx); if (e > .995) return; const ky = mix(1, .01, e); ctx.save(); ctx.globalAlpha *= 1 - sm(clamp((e - .82) / .16)); /* v2: the band faded (vanished at e .97 = POP 945.93 s) */ ctx.translate(0, mix(540, 703, e)); ctx.scale(1, ky); ctx.translate(0, -540); dA(ctx); ctx.restore(); } },
  });

  // ================= 10.12–10.21 · today: minutes; the day it's hours: a whole shift; measure your own job: from "that's odd" to "fixed" =================
  // zones: counter strip (robot's number) at the bottom · your spans in the middle · the picture of the sentence on top
  S.push({
    id: '10.12',
    draw: (ctx, t, s) => {
      night(ctx, '#080a26', '#17164a');
      const r13 = s.r('10.13'), r14 = s.r('10.14'), r15 = s.r('10.15'), r16 = s.r('10.16'), r17 = s.r('10.17'), r18 = s.r('10.18'), r19 = s.r('10.19'), r20 = s.r('10.20'), r21 = s.r('10.21');
      const HR = 3600, DAY = 24 * HR, SHORT = 2 * HR, LONG = 4.6 * DAY;
      // semantic zoom (linear axis): 15 min → 10 hours (the day it's hours) → a working week (the longer problems)
      const z1 = pr(t, r13 + .1, 1.4, qio), z2 = pr(t, r20 + .1, 1.6, qio);
      const s1 = Math.exp(mix(mix(Math.log(900), Math.log(10 * HR), z1), Math.log(5.2 * DAY), z2));
      const robotFill = mix(413, SHORT, pr(t, r19 + .4, 1.8, eio));
      cam(ctx, 960, 540, mix(1.0, 1.03, lin(s.a, s.b, t)), () => {
        const reach = env(t, r19 + 2.2, r20 + .2, .7, .6); robot(ctx, 175, 860, .55, { face: 1, near: [mix(1.0 + .15 * Math.sin(t * 2), 2.3, reach), mix(.9, .25, reach), 0], far: [.8, 1.0, 0], noShadow: true });
        const X = axis(ctx, { x0: 380, x1: 1800, y: 690, s0: 0, s1, fill: robotFill, cab: true, faceH: 210, tickA: 1 - z2, labY: 62 });
        if (z2 > 0) ['MON', 'TUE', 'WED', 'THU', 'FRI'].forEach((d, i) => cap(ctx, d, X((i + .5) * DAY), 752, z2, { size: 26, align: 'center', color: C.muted }));
        const head = X(robotFill);
        cap(ctx, 'MINUTES', head + 18, 640, env(t, s.a + .4, r13 + .4, .5, .4), { size: 34, color: C.cyanWhite });
        // the day it's hours: a dashed preview runs to a whole shift
        const sh = env(t, r13 + .6, r14 + .2, .6, .6);
        if (sh > 0) withA(ctx, sh, () => { glowLine(ctx, [[X(413), 703], [X(8 * HR), 703]], pr(t, r13 + .6, 1.5, eio), { color: C.cyan, width: 5, glowW: 22, dash: [10, 10], head: true }); bracket(ctx, X(0), X(8 * HR), 610, null, pr(t, r13 + 1.9, .6)); cap(ctx, 'HOURS · ONE WHOLE SHIFT', X(4 * HR), 560, pr(t, r13 + 2.1, .5), { size: 34, align: 'center', color: C.cyanWhite }); });
        // your job (10.14): the toolbox comes forward, then settles as the marker of your spans
        const tbIn = pr(t, r14 + .1, .6, back), tbGo = pr(t, r15 - .2, .8, eio);
        if (tbIn > 0) { const x = mix(960, X(0) - 70, tbGo), y = mix(330, 520, tbGo), sc = mix(1.7, .7, tbGo) * clamp(tbIn); icon.toolbox(ctx, x, y, sc); cap(ctx, 'YOUR JOB', x, y - 150 * sc / 1.7 - 20, 1 - tbGo, { size: 32, align: 'center', color: C.amberLt }); }
        // the messiest problem of last week (10.15–10.16): the tangled cable in your amber hands
        const cb = env(t, r15, r17 - .1, .4, .5); if (cb > 0) withA(ctx, cb, () => { icon.cable(ctx, 960, 300, 2.0, t, mix(1, .25, pr(t, r16 + .6, 2.4, eio))); handGrip(ctx, 790, 300, .22, { curl: .8, sleeve: true }); handGrip(ctx, 1130, 300, .22, { curl: .8, flip: true, sleeve: true }); });
        // the span from "that's odd" (a spark) to "fixed" (a calm dot)
        const span = (dur, y, a, u) => { if (a <= 0) return; withA(ctx, a, () => { const xa = X(0), xb = X(dur * u); ctx.fillStyle = rgba(C.amber, .88); rr(ctx, xa, y - 10, Math.max(2, xb - xa), 20, 10); ctx.fill(); star(ctx, xa, y, 1, .9); if (u > .97) fillC(ctx, Math.min(xb, 1900), y, 10, C.cream); }); };
        const sA = pr(t, r16 + .1, .4), sU = pr(t, r16 + .5, 1.0, eout);
        span(SHORT, 540, sA, sU);
        cap(ctx, "THAT'S ODD", X(0) - 14, 506, sA, { size: 26, color: C.amberLt });
        const xs = X(SHORT); cap(ctx, 'FIXED', xs + 18, 549, sA * (sU > .97 ? 1 : 0) * (1 - pr(t, r17, .3)), { size: 26, color: C.cream }); cap(ctx, 'BEFORE LUNCH', xs + 18, 549, pr(t, r17 + .3, .4) * (1 - z2), { size: 26, color: C.cream });
        // maybe it ate your whole week: a second span runs far past the right edge at this scale
        const lA = pr(t, r18 + .1, .4), lU = pr(t, r18 + .3, 1.0, eout);
        if (lA > 0) { span(LONG, 450, lA, lU); const xe = Math.min(X(LONG * lU), 1860); if (X(LONG) > 1880) arrow(ctx, xe - 40, 450, 1900, 450, C.amberLt, 4, lA, 18); cap(ctx, 'A WHOLE WEEK', Math.min(X(LONG / 2), 1500), 414, pr(t, r18 + .8, .5), { size: 28, align: 'center', color: C.amberLt }); }
        // within reach (10.19): the robot's strip grows until it meets your short span
        if (t > r19) { const a = pr(t, r19 + 2.0, .5); cap(ctx, 'WITHIN REACH', head + 18, 640, a * (1 - z2), { size: 32, color: C.cyanWhite }); if (a > 0) addGlow(ctx, xs, 540, 70, .5 * a * (1 - z2), C.cyan, C.cyanWhite); }
        // the longer problems: the strip is far behind (10.20)
        if (t > r20) { const a = pr(t, r20 + 1.2, .6); arrow(ctx, head + 30, 600, X(LONG) - 30, 600, rgba(C.amberLt, .65), 3, a, 16, [12, 10]); cap(ctx, 'LATER', (head + X(LONG)) / 2, 586, a, { size: 32, align: 'center', color: C.amberLt }); }
        // you'll know before the headlines do (10.21): the head of the strip glows; the newspaper pages lag behind it
        if (t > r21 - .2) { const a = pr(t, r21 - .2, .5); addGlow(ctx, head, 703, 50 + 12 * Math.sin(t * 6), .8 * a, C.cyan, C.cyanWhite); for (let k = 0; k < 3; k++) { const pa = pr(t, r21 + k * .2, .5), lag = (t - r21) * 22; withA(ctx, pa, () => icon.page(ctx, 760 + k * 210 - lag, 250 + k * 14, 1.2, 2, -.12 + k * .1)); } cap(ctx, 'HEADLINES', 970 - (t - r21) * 22, 150, pr(t, r21 + .5, .5), { size: 28, align: 'center', color: C.muted }); arrow(ctx, 1180, 230, 1400, 230, rgba(C.muted, .6), 3, pr(t, r21 + .7, .5), 14, [10, 8]); cap(ctx, 'STILL LATER', 1420, 240, pr(t, r21 + .9, .5), { size: 26, color: C.muted }); }
      });
    },
    // carrier: the strip rises and becomes the under-cabinet light of the coffee kitchen (Leitbild 3)
    out: { k: 'fn', lead: .7, dur: 1.5, fn: (ctx, u, dA, dB) => { const e = sine(u); dB(ctx); const yl = mix(703, 207, e), top = mix(0, 207, e), bot = mix(H, 209, e); if (bot - top > 2) { ctx.save(); ctx.globalAlpha *= sm(clamp((bot - top) / 60)); ctx.beginPath(); ctx.rect(0, top, W, bot - top); ctx.clip(); ctx.translate(0, yl - 703); dA(ctx); ctx.restore(); }   /* v2: full frame at u = 0 (B showed above/below the band from the first frame) */ glowLine(ctx, [[mix(380, 560, e), yl], [mix(1800, 1260, e), yl]], 1, { color: C.cyanWhite, width: 6, glowW: 26, head: false, alpha: Math.sin(Math.PI * u) }); } },
  });

  // ================= 10.22–10.25 · LEITBILD 3: some year a robot makes that cup of coffee in a stranger's home; every time; watching is how it learned; NEVER breaks =================
  S.push({
    id: '10.22',
    draw: (ctx, t, s) => {
      const r23 = s.r('10.23'), r24 = s.r('10.24'), r25 = s.r('10.25');
      const c = camPath(t, [[s.a, { cx: 960, cy: 470, z: 1.0 }], [r23 - .2, { cx: 1000, cy: 520, z: 1.06 }], [r24, { cx: 960, cy: 540, z: 1.0 }], [s.b, { cx: 900, cy: 560, z: 1.08 }]]);
      cam(ctx, c.cx, c.cy, c.z, () => {
        kitchenB(ctx, t);
        // the coffee machine on the counter, the robot pours, the cup steams
        ctx.fillStyle = C.creamDk; rr(ctx, 1120, 430, 150, 170, 12); ctx.fill(); ctx.fillStyle = '#16284e'; ctx.fillRect(1146, 470, 98, 50);
        const pourOn = Math.sin((t - s.a) * 1.3) > -.2; if (pourOn) { ctx.fillStyle = rgba('#8a5a3a', .9); ctx.fillRect(1192, 520, 6, 52); }
        cup(ctx, 1195, 600, 1.4, { steamT: t });
        const demo = env(t, r24 - .1, r25 + .2, .4, .5), copy = Math.sin((t - r24) * 2.4) * demo;
        robot(ctx, 880, 900, .98, { face: 1, near: [1.5 + .1 * Math.sin(t * 1.3) + .25 * copy, .5 - .2 * copy, 0], far: [.9, .7, 0], grip: .5, eye: 1 });
        // every single time: cups in a row on the island, one per day
        const rowA = pr(t, r23 - .1, .5); if (rowA > 0) for (let k = 0; k < 9; k++) { const a = pr(t, r23 + k * .18, .35, back); if (a > 0) { cup(ctx, 420 + k * 130, 690, .9 * a, { a: clamp(a) }); if (k % 2 === 0) cap(ctx, ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN', 'MON', 'TUE'][k], 420 + k * 130, 740, clamp(a) * .9, { size: 26, align: 'center', color: C.muted }); } }
        // a human hand demonstrates, the robot copies (watching is how it learned)
        if (demo > 0) withA(ctx, demo, () => { handOpen(ctx, 1500, 300 + 30 * Math.sin((t - r24) * 2.4), .45, -.4 + .25 * Math.sin((t - r24) * 2.4), { spread: .7 }); for (let k = 0; k < 5; k++) { const u = ((t * .8) + k / 5) % 1; fillC(ctx, mix(1450, 1060, u), mix(320, 300, u) - Math.sin(Math.PI * u) * 50, 5, rgba(C.cyanWhite, .7)); } cap(ctx, 'WATCHING IS HOW IT LEARNED', 1500, 170, 1, { size: 26, align: 'center', color: C.cream }); });
      });
      // the stamp NEVER. breaks (10.25)
      const nv = pr(t, r25 - .1, .3, eout), br = pr(t, s.w('never', 0, r25 + 1.0) + .1, .6, eout);
      if (nv > 0) { const r = prng(9); for (let k = 0; k < 6; k++) { ctx.save(); ctx.beginPath(); ctx.rect(960 - 300 + k * 100, 150, 100, 300); ctx.clip(); ctx.translate((k - 2.5) * 30 * br, br * br * (80 + r() * 160)); ctx.rotate(br * (r() - .5) * .4); ctx.translate(960, 340); ctx.rotate(-.12); serif(ctx, 'NEVER.', 0, 0, nv * (1 - br * .7), { size: 190, align: 'center', color: C.cream, glowA: .3 }); ctx.restore(); } }
    },
    out: { k: 'portal', lead: .55, dur: 1.1, win: (t, h) => { const c = camPath(t, [[h.a, { cx: 960, cy: 470, z: 1.0 }], [h.b, { cx: 900, cy: 560, z: 1.08 }]]); return [960 + (1150 - c.cx) * c.z, 540 + (560 - c.cy) * c.z, 120 * c.z, 70 * c.z]; } },
  });

  // ================= 10.26–10.31 · tonight, your own sticking drawer: the little lift, the extra tug; still yours alone; the mind arrived first, the hands are next =================
  S.push({
    id: '10.26',
    draw: (ctx, t, s) => {
      const r27 = s.r('10.27'), r28 = s.r('10.28'), r29 = s.r('10.29'), r30 = s.r('10.30'), r31 = s.r('10.31');
      const lift = pr(t, r27 + .1, .5, eio) * (1 - pr(t, r28 + .1, .3)), tug = pr(t, r28 + .1, .25, eout), open = t < r28 + .1 ? .03 * lift : mix(.08, 1, back(clamp((t - r28 - .25) / .5), 1.3));
      const up = pr(t, r30 - .2, 1.0, eio) * (1 - pr(t, r31 - .1, 1.0, eio)), reach = pr(t, r31 + .1, 1.6, eio);
      const c = { cx: 960, cy: mix(mix(600, 560, pr(t, s.a, 1.5, eout)), 160, up), z: mix(mix(1.25, 1.1, pr(t, s.a, 1.5, eout)), .95, up) };
      cam(ctx, c.cx, c.cy, c.z, () => {
        night(ctx, '#0b0f30', '#1c1b52');
        // your own kitchen at night: the counter top, the cabinet with the drawer
        ctx.fillStyle = '#3a3a78'; poly(ctx, [[200, 200], [1720, 200], [1760, 236], [160, 236]]); ctx.fill(); ctx.fillStyle = '#6d6aa6'; ctx.fillRect(160, 236, 1600, 14); ctx.fillStyle = '#1f2259'; ctx.fillRect(160, 250, 1600, 900);
        lamp(ctx, 980, -260, 1, t, { poolY: 210, poolW: 700 });
        // the cyan disc glows above the kitchen (10.30)
        disc(ctx, 960, -260 + 20, 70, { on: .3 + .7 * pr(t, r30, .8) });
        const hb = drawer(ctx, 610, 420 - 6 * lift, 700, 250, open, t, { handle: false, inside: 'pans' });
        // warm light on your hand; the gripper waits in the shadow behind, then reaches toward the handle, mirroring you
        pool(ctx, hb.x, hb.y + 40, 380, 120, .4 + .3 * pr(t, r29, .8), C.amber);
        const gx = mix(hb.x + 520, hb.x + 260, reach), gy = mix(hb.y - 340, hb.y - 60, reach), shadeA = .45 + .55 * reach;
        withA(ctx, shadeA * pr(t, r29 - .2, .8), () => gripperGrip(ctx, gx, gy, .7, { close: mix(.1, .5, reach), rot: .1, flip: true }));
        handGrip(ctx, hb.x - (tug * 8), hb.y - 6 * lift, .78, { curl: 1, barW: hb.w / .78, rot: -.04 * lift });
        cap(ctx, 'THE LITTLE LIFT', 560, 360, env(t, r27, r28, .2, .3), { size: 32, align: 'center', color: C.amberLt });
        cap(ctx, 'THE EXTRA TUG', 560, 360, env(t, r28, r29 + .4, .2, .3), { size: 32, align: 'center', color: C.amberLt });
        cap(ctx, 'THE MIND ARRIVED FIRST', 960, -80, env(t, r30 + .3, r31, .4, .4), { size: 30, align: 'center', color: C.cyanWhite });
      });
    },
    out: { k: 'pull', lead: .55, dur: 1.2, win: [905, 526, 110, 76] },
  });

  // ================= 10.32–10.34 · this channel keeps watching that number with you: your window among a city of kitchen windows; the worktop light as the horizon =================
  S.push({
    id: '10.32',
    draw: (ctx, t, s) => {
      sky(ctx, t, { top: '#03051a', bottom: '#141a46', stars: .8 });
      const r33 = s.r('10.33'), r34 = s.r('10.34'), z = mix(1.0, .9, pr(t, s.a, 4, eio));
      cam(ctx, 960, 470, z, () => {
        // a city of kitchen windows: yours in the middle (lit from the start), the others glow on
        const cols = 13, rows = 6, cw = 110, ch = 76, gx = 36, gy = 36, x0 = 960 - (cols * (cw + gx) - gx) / 2, y0 = 120;
        ctx.fillStyle = '#0d0f30'; ctx.fillRect(x0 - 60, y0 - 50, cols * (cw + gx) + 84, rows * (ch + gy) + 70);
        const r = prng(31);
        for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const x = x0 + i * (cw + gx), y = y0 + j * (ch + gy), mine = i === 6 && j === 3, d = r(), on = mine ? 1 : pr(t, (d < .35 ? s.a + .5 + d * 8 : r33 + (d - .35) * 3), .5);
          ctx.fillStyle = mixHex('#0b0c28', '#ffd9a0', on * .9); ctx.fillRect(x, y, cw, ch); if (on > .05) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(C.amber, .1 * on); ctx.fillRect(x - 12, y - 12, cw + 24, ch + 24); ctx.restore(); ctx.fillStyle = rgba(C.cyanWhite, .7 * on); ctx.fillRect(x + 8, y + ch - 20, cw - 16, 3); } ctx.fillStyle = rgba('#0b0c28', .8); ctx.fillRect(x + cw / 2 - 1.5, y, 3, ch); }
        // the worktop light as the horizon
        glowLine(ctx, [[-400, 820], [2400, 820]], 1, { color: C.cyanWhite, width: 3, glowW: 20, head: false, alpha: .8 });
        ctx.fillStyle = '#05061a'; ctx.fillRect(-500, 826, 3000, 600);
        // you look up (10.34)
        you(ctx, 960, 820, 1.4, { pose: 'back', face: 1, look: -.4 * pr(t, r34, .6), alpha: pr(t, r34 - .4, .6) });
      });
    },
    // carrier: into your lit kitchen window, where the drawing desk stands
    out: { k: 'portal', lead: .5, dur: 1.1, win: [910.5, 527.4, 99, 68.4] },
  });

  // ================= 10.35–10.37 · want to learn how films like this are made? the sketch of the robot's hand moves; the note is pinned =================
  S.push({
    id: '10.35',
    draw: (ctx, t, s) => drawingDesk(ctx, t, s, s.r('10.36'), s.r('10.37')),
    out: { k: 'portal', lead: .55, dur: 1.2, win: (t, h) => { const z = mix(1.0, 1.08, lin(h.a, h.b, t)); return [960 + (1360 - 960) * z, 540 + (270 - 540) * z, 280 * z, 220 * z]; } },
  });

  // ================= END · the calm end image (15 s): your kitchen window from outside at night; steam; free dark areas left and right for the end screen =================
  S.push({
    id: 'END',
    draw: (ctx, t, s) => {
      sky(ctx, t, { top: '#02030f', bottom: '#0c0f30', stars: .5 });
      cam(ctx, 960, 520, mix(1.0, 1.05, lin(s.a, s.b, t)), () => {
        ctx.fillStyle = '#080a22'; ctx.fillRect(-600, 140, 3100, 1200);
        // the window, centred (the end-screen tiles sit left and right of it)
        const x = 780, y = 230, w = 360, h = 330;
        ctx.fillStyle = '#ffd9a0'; ctx.fillRect(x, y, w, h);
        ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
        const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#f6c98a'); g.addColorStop(1, '#e8a860'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
        ctx.fillStyle = '#5a3a5a'; ctx.fillRect(x, y + h - 90, w, 90); ctx.fillStyle = '#7a5a6a'; ctx.fillRect(x, y + h - 96, w, 10);
        ctx.fillStyle = rgba(C.cyanWhite, .8); ctx.fillRect(x + 20, y + h - 100, w - 40, 3);
        robot(ctx, x + 250, y + h + 140, .42, { face: -1, near: [.9, .7, 0], far: [.6, .8, 0], noShadow: true, alpha: .9 });
        ctx.restore();
        ctx.strokeStyle = '#0d0f2c'; ctx.lineWidth = 10; ctx.strokeRect(x, y, w, h); line(ctx, x + w / 2, y, x + w / 2, y + h, '#0d0f2c', 8); line(ctx, x, y + h * .45, x + w, y + h * .45, '#0d0f2c', 8);
        ctx.fillStyle = '#1a1c4e'; ctx.fillRect(x - 30, y + h, w + 60, 18);
        cup(ctx, x + 90, y + h, 1.1, { steamT: t });
        pool(ctx, x + w / 2, y + h + 200, 420, 60, .25, C.amber);
        glowLine(ctx, [[-400, 780], [2400, 780]], 1, { color: C.cyanWhite, width: 2, glowW: 14, head: false, alpha: .45 });
      });
    },
    out: { k: 'cut' },
  });
  return S;
};
