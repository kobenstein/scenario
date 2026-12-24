// Film 116 · Station 2: Level 2 (the body knows, nothing to read) + Level 3 (repeat, the stage trick, BMW, examples). Rows 2.01–3.35.
import { W, H, C, rgba, mix, clamp, sm, eout, eio, qio, xout, back, sine, glide, prng, glow, addGlow, glowLine, pool, rr, poly, circle, fillC, capsule, line, text, cap, serif, withA, at, mixHex, lin, pr, env, drift } from '../engine.mjs';
import { robot, you, person, handGrip, gripperGrip, disc, wall, sky, lamp, steam, windowPane, counter, stove, pan, plate, cup, drawer, icon, insert } from '../lib/kit.mjs';
import { axis, marker, bracket, arrow, arcArrow, facade, plan, robotTop, route, card, sparks, spark, dust, rig, cam, serifMix, player, shelves } from '../lib/kit2.mjs';
import { camPath, kitchenA, kitchenB, handOpen, gripOpen, facadeGraph } from '../lib/sets.mjs';
import { HOUSE } from './s1.mjs';

const night = (ctx, top = '#0a0d2e', bottom = '#1b1a52') => wall(ctx, { top, bottom, floor: 2000 });
const SRC = {
  goldberg: 'KEN GOLDBERG · ROBOTICIST, UC BERKELEY · 2025',
  pathak: 'DEEPAK PATHAK · CO-FOUNDER & CEO, SKILD AI · 2026',
  tesla: 'TESLA "WE, ROBOT" EVENT · OCT 2024 · ROBOTS STEERED REMOTELY',
  brooks: 'RODNEY BROOKS · CO-FOUNDER, iROBOT; CO-FOUNDER & CTO, ROBUST.AI · 2026',
  score: 'RODNEY BROOKS · PREDICTIONS SCORECARD · 2026',
  figure: 'FIGURE AI (COMPANY FIGURES) · BMW PLANT SPARTANBURG · 2025',
};
// ---------- local props ----------
// industrial arm on a floor base; a1 shoulder, a2 elbow (0 = straight up); returns the tool tip
function indArm(ctx, x, y, s, a1, a2, { col = C.creamDk, alpha = 1 } = {}) {
  if (alpha <= 0) return [x, y];
  const L1 = 260 * s, L2 = 220 * s, sx = x, sy = y - 110 * s;
  const ex = sx + Math.sin(a1) * L1, ey = sy - Math.cos(a1) * L1, tx = ex + Math.sin(a1 + a2) * L2, ty = ey - Math.cos(a1 + a2) * L2;
  withA(ctx, alpha, () => {
    ctx.fillStyle = '#2a2c66'; rr(ctx, x - 90 * s, y - 40 * s, 180 * s, 40 * s, 8 * s); ctx.fill();
    ctx.fillStyle = col; rr(ctx, x - 50 * s, y - 120 * s, 100 * s, 84 * s, 16 * s); ctx.fill();
    ctx.fillStyle = col; capsule(ctx, sx, sy, ex, ey, 34 * s); ctx.fill(); capsule(ctx, ex, ey, tx, ty, 26 * s); ctx.fill();
    fillC(ctx, sx, sy, 30 * s, C.joint); fillC(ctx, ex, ey, 24 * s, C.joint); fillC(ctx, ex, ey, 9 * s, C.amber);
    ctx.fillStyle = '#26285c'; rr(ctx, tx - 16 * s, ty - 8 * s, 32 * s, 46 * s, 6 * s); ctx.fill();
  });
  return [tx, ty + 40 * s];
}
function highChair(ctx, x, y, s) {
  ctx.fillStyle = '#3a3c80'; for (const dx of [-70, 70]) { ctx.save(); ctx.translate(x + dx * s, y); ctx.rotate(dx > 0 ? -.12 : .12); ctx.fillRect(-7 * s, -330 * s, 14 * s, 330 * s); ctx.restore(); }
  ctx.fillStyle = '#4a4c94'; rr(ctx, x - 80 * s, y - 340 * s, 160 * s, 22 * s, 6 * s); ctx.fill();
  ctx.fillStyle = '#3a3c80'; rr(ctx, x - 70 * s, y - 520 * s, 16 * s, 190 * s, 6 * s); ctx.fill(); rr(ctx, x - 70 * s, y - 520 * s, 120 * s, 16 * s, 6 * s); ctx.fill();
  ctx.fillStyle = '#5a5ca4'; rr(ctx, x + 30 * s, y - 420 * s, 110 * s, 16 * s, 6 * s); ctx.fill();
}
function stringLights(ctx, t, x0, x1, y, sag, { n = 18, a = 1, seed = 2 } = {}) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = rgba('#0b0d2a', .9); ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i <= 40; i++) { const u = i / 40, xx = mix(x0, x1, u), yy = y + Math.sin(Math.PI * u) * sag; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke();
  for (let i = 0; i < n; i++) { const u = (i + .5) / n, xx = mix(x0, x1, u), yy = y + Math.sin(Math.PI * u) * sag + 8, f = .75 + .25 * Math.sin(t * 2.3 + i * 1.7); addGlow(ctx, xx, yy, 16, .5 * f, C.amber, C.amberLt); fillC(ctx, xx, yy, 4.5, rgba(C.amberLt, f)); }
  ctx.restore();
}
function walker(ctx, x, y, s, t, a = 1) { withA(ctx, a, () => { ctx.fillStyle = C.creamDk; rr(ctx, x - 70 * s, y - 90 * s, 140 * s, 40 * s, 14 * s); ctx.fill(); for (let i = 0; i < 3; i++) for (const sd of [-1, 1]) { const lx = x + (-50 + i * 50) * s, ph = Math.sin(t * 5 + i * 2 + (sd > 0 ? Math.PI : 0)) * .25; ctx.strokeStyle = C.creamDk; ctx.lineWidth = 7 * s; ctx.beginPath(); ctx.moveTo(lx, y - 70 * s); ctx.lineTo(lx + sd * 26 * s + ph * 20 * s, y - 100 * s + Math.abs(ph) * 10 * s); ctx.lineTo(lx + sd * 40 * s + ph * 26 * s, y); ctx.stroke(); } fillC(ctx, x + 64 * s, y - 70 * s, 7 * s, C.cyan); }); }
function cleaner(ctx, x, y, s, a = 1) { withA(ctx, a, () => { ctx.fillStyle = '#3a3c80'; ctx.beginPath(); ctx.ellipse(x, y - 14 * s, 90 * s, 22 * s, 0, 0, 7); ctx.fill(); ctx.fillStyle = C.creamDk; ctx.beginPath(); ctx.ellipse(x, y - 24 * s, 86 * s, 18 * s, 0, 0, 7); ctx.fill(); fillC(ctx, x + 30 * s, y - 26 * s, 5 * s, C.cyan); }); }
function cart(ctx, x, y, s, a = 1) { withA(ctx, a, () => { ctx.fillStyle = C.creamDk; rr(ctx, x - 80 * s, y - 210 * s, 160 * s, 170 * s, 14 * s); ctx.fill(); ctx.fillStyle = '#2a2c66'; rr(ctx, x - 60 * s, y - 190 * s, 120 * s, 60 * s, 8 * s); ctx.fill(); fillC(ctx, x - 20 * s, y - 160 * s, 9 * s, C.cyan); fillC(ctx, x + 20 * s, y - 160 * s, 9 * s, C.cyan); for (const dx of [-55, 55]) { fillC(ctx, x + dx * s, y - 22 * s, 22 * s, '#111232'); fillC(ctx, x + dx * s, y - 22 * s, 8 * s, C.creamSh); } }); }
function humanOutline(ctx, x, y, s, a = 1) { withA(ctx, a, () => { ctx.strokeStyle = rgba(C.cream, .7); ctx.lineWidth = 3; ctx.setLineDash([8, 8]); circle(ctx, x, y - 160 * s, 18 * s); ctx.stroke(); rr(ctx, x - 22 * s, y - 136 * s, 44 * s, 76 * s, 10 * s); ctx.stroke(); line(ctx, x - 10 * s, y - 60 * s, x - 12 * s, y, rgba(C.cream, .7), 3, 1, [8, 8]); line(ctx, x + 10 * s, y - 60 * s, x + 12 * s, y, rgba(C.cream, .7), 3, 1, [8, 8]); ctx.setLineDash([]); }); }
const toddler = (ctx, x, y, s, p) => you(ctx, x, y, s, p);

export default async (T, R) => {
  const S = [];
  // ================= 2.01–2.02 · your body: walking with a bag (reflex threads), tiptoe at the high shelf (centre of mass) =================
  S.push({
    id: '2.01', pre: (R, T) => R['2.01'] - T.MR(1),
    draw: (ctx, t, s) => {
      const r2 = s.r('2.02'), toShelf = pr(t, r2 - .4, 1.1, eio);
      const c = camPath(t, [[s.a, { cx: 760, cy: 520, z: 1.25 }], [r2 - .4, { cx: 820, cy: 500, z: 1.15 }], [r2 + .8, { cx: 1100, cy: 420, z: 1.1 }], [s.b, { cx: 1120, cy: 400, z: 1.14 }]]);
      cam(ctx, c.cx, c.cy, c.z, () => {
        wall(ctx, { top: '#0c1033', bottom: '#1e1c56', floor: 900, floorCol: '#0b0c27' });
        // high shelf with glasses; the counter below; the hero lamp
        lamp(ctx, 1150, 120, 1, t, { poolY: 900, poolW: 900 });
        ctx.fillStyle = '#3a3a78'; ctx.fillRect(1100, 250, 520, 14); for (let i = 0; i < 4; i++) icon.glass(ctx, 1170 + i * 110, 250, .9, 1);
        counter(ctx, 1300, 2400, 640, { floor: 900 });
        // you: walk in with the bag (the horizontal bag edge rhymes the drawer handle of the cut), then stretch on tiptoe
        const wx = mix(380, 1180, pr(t, s.a, r2 - s.a, sm)), tip = pr(t, r2 + .2, .7, eio), sc = 3.2;
        const Y = you(ctx, wx, 900 - tip * 26, sc, { pose: tip > 0 ? 'reach' : 'walk', ph: t * 6, face: 1, arms: tip > 0 ? [[mix(.3, 2.75, tip), .05], [.9, .7]] : [[.9, .7], [Math.sin(t * 6) * .4, .2]] });
        // reflex threads glowing inside the coat silhouette (amber), stronger on the beat
        const rf = .35 + .35 * Math.sin(t * 3);
        for (let k = 0; k < 5; k++) { const yy = 900 - tip * 26 - (50 + k * 14) * sc; line(ctx, wx - 18 + k * 6, yy, wx + 10 - k * 4, yy - 30, rgba(C.amberLt, rf * .6), 2); }
        // the bag (held in the far arm)
        icon.bag(ctx, wx + 46, 900 - tip * 26 - 40 * sc, 1.3);
        // centre-of-mass dot on its balance arc over the foot
        if (tip > 0) { const sw = Math.sin((t - r2) * 2.6) * (1 - pr(t, r2 + 1.5, 1.2)) * .3, cx0 = wx, cy0 = 900 - 70 * sc; ctx.strokeStyle = rgba(C.amberLt, .7 * tip); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx0, 900, 900 - cy0, -Math.PI / 2 - .35, -Math.PI / 2 + .35); ctx.stroke(); const px = cx0 + Math.sin(sw) * (900 - cy0), py = 900 - Math.cos(sw) * (900 - cy0); addGlow(ctx, px, py, 34, .9 * tip, C.amber, C.amberLt); fillC(ctx, px, py, 9, C.amberLt); line(ctx, px, py, cx0, 900, rgba(C.amberLt, .5 * tip), 2, 1, [6, 8]); }
      });
    },
    out: { k: 'portal', lead: .5, dur: 1.0, win: [1040, 120, 260, 200] },
  });

  // ================= 2.03–2.04 · close: your hand closes on a wet glass; the bag corner stretches, the other hand slides under =================
  S.push({
    id: '2.03',
    draw: (ctx, t, s) => {
      night(ctx, '#0b0f30', '#1d1b55');
      const r4 = s.r('2.04'), pan2 = glide(t, r4 - .3, 1.0, 2.0);   // v2: slow glide (201.7 s whip pan)
      cam(ctx, mix(960, 2900, pan2), 540, 1.0, () => {
        // glass + hand (left set)
        const close = pr(t, s.a + .2, .9, eio);
        ctx.fillStyle = '#2b2b66'; ctx.fillRect(-300, 760, 2600, 16);
        pool(ctx, 960, 768, 380, 40, .7);
        icon.glass(ctx, 960, 760, 4.2, 1);
        handGrip(ctx, 960 - 10, 560 - (1 - close) * 30, 1.25, { curl: close, rot: -.05, barW: 0 });
        for (let k = 0; k < 4; k++) { const u = ((t * .7 + k / 4) % 1); fillC(ctx, 870 + k * 40, 600 + u * 160, 5, rgba(C.cyanWhite, .8 * (1 - u))); }
        for (const [x, d] of [[760, 1], [1170, -1]]) arrow(ctx, x - d * 60, 560 + 10 * Math.sin(t * 6), x, 560, rgba(C.amberLt, .9), 3, close * (1 - pan2), 14);
        // the bag (right set): the corner stretches, stress lines, the other hand slides under just in time
        const ox = 2900, tear = pr(t, r4 + .3, .9, eio), save = pr(t, r4 + .9, .7, back);
        icon.bag(ctx, ox, 760, 4.0, tear * .8);
        for (let k = 0; k < 4; k++) line(ctx, ox + 120 + k * 16, 720 - k * 30, ox + 200, 700 - k * 30, rgba(C.amberLt, .7 * tear * (1 - save * .6)), 2.5);
        handOpen(ctx, mix(ox + 700, ox + 140, save), 860, .9, -Math.PI / 2 - .05, { spread: .6, a: 1 });
        handGrip(ctx, ox - 30, 330, 1.0, { curl: 1, rot: .1, barW: 0 });
      });
    },
    out: { k: 'portal', lead: .5, dur: 1.0, win: [1030, 520, 300, 260] },
  });

  // ================= 2.05 · as a toddler: blocks, falls, ghost copies of the tries pile up =================
  S.push({
    id: '2.05',
    draw: (ctx, t, s) => {
      night(ctx, '#0b0f30', '#1d1b55');
      const z = mix(1.9, 1.6, pr(t, s.a, s.b - s.a, sine));
      cam(ctx, 1080, 660, z, () => {
        ctx.fillStyle = '#26285e'; ctx.fillRect(-400, 800, 2800, 400); pool(ctx, 960, 806, 600, 70, .8);
        lamp(ctx, 960, 60, 1, t, { poolY: 806, poolW: 1000 });
        // ghost tries pile up behind (more each second)
        const n = Math.floor(lin(s.a, s.b, t) * 9) + 1;
        for (let g = 0; g < n; g++) { const x = 1500 - (g % 5) * 110, y = 790 - Math.floor(g / 5) * 26; withA(ctx, .22, () => { for (let k = 0; k < 3 - (g % 3); k++) icon.block(ctx, x + (k % 2) * 8, y - k * 44, .9, C.creamDk, (g * .3 + k) * .15); }); }
        // the current try: stack three blocks, the tower wobbles and falls, repeat
        const cyc = 2.6, ph = ((t - s.a) % cyc) / cyc, fall = clamp((ph - .62) / .25);
        for (let k = 0; k < 3; k++) { const up = clamp(ph * 4 - k), bx = 980 + Math.sin(k * 2.1) * 6, by = 800 - 22 - k * 46;
          if (up <= 0) continue; const fx = bx + fall * (60 + k * 70), fy = by + fall * fall * (k * 46), rot = fall * (1 + k) * .9;
          icon.block(ctx, fx, fy, 1.05, [C.amber, C.cyanDim, C.cream][k], rot); }
        toddler(ctx, 860, 800, 1.45, { pose: 'sit', face: 1, arms: [[1.3 + .3 * Math.sin(t * 5), .4], [1.0, .5]] });
      });
    },
    // carrier: the floor line runs on into the next room
    out: { k: 'seam', lead: .45, dur: 1.0, yA: 775, yB: 790 },
  });

  // ================= 2.06–2.07 · high chair: every throw an arc (a data plot); then empty, the robot beside it, far too big =================
  S.push({
    id: '2.06',
    draw: (ctx, t, s) => {
      night(ctx, '#0b0f30', '#1d1b55');
      const r7 = s.r('2.07'), empty = pr(t, r7 - .2, .8), pull = pr(t, r7, 1.6, eio);
      cam(ctx, mix(900, 1040, pull), mix(560, 470, pull), mix(1.08, .82, pull), () => {
        ctx.fillStyle = '#26285e'; ctx.fillRect(-600, 820, 3200, 500);
        highChair(ctx, 640, 820, 1.2);
        if (empty < 1) withA(ctx, 1 - empty, () => toddler(ctx, 640 + 6, 820 - 352 * 1.2 + 10, 1.25, { pose: 'sit', face: 1, arms: [[2.0 + .6 * Math.sin(t * 4), .2], [1, .5]] }));
        // throw arcs (each throw leaves its dotted arc; together a plot)
        const throws = 7, x0 = 760, y0 = 820 - 420 * 1.2;
        for (let i = 0; i < throws; i++) { const t0 = s.a + .25 + i * .5, u = clamp((t - t0) / .7); if (u <= 0) continue; const vx = 380 + (i * 97 % 260), vy = -260 - (i * 61 % 140), g = 900, d = .9, pts = [];
          for (let k = 0; k <= 30; k++) { const tt = d * k / 30 * u; pts.push([x0 + vx * tt, y0 + vy * tt + .5 * g * tt * tt]); }
          ctx.save(); ctx.strokeStyle = rgba(C.amberLt, .55); ctx.lineWidth = 2.5; ctx.setLineDash([3, 9]); ctx.beginPath(); pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore();
          const [hx, hy] = pts[pts.length - 1]; if (u < 1) icon.spoon(ctx, hx, hy, 1.2, t * 9 + i); else fillC(ctx, hx, Math.min(hy, 816), 6, C.amberLt); }
        // axes of the "plot"
        withA(ctx, pr(t, s.a + 1.5, .6) * (1 - empty), () => { line(ctx, 760, 824, 1700, 824, rgba(C.cream, .5), 2); cap(ctx, 'EVERY THROW AN EXPERIMENT', 1240, 300, 1, { size: 26, color: C.amberLt, align: 'center' }); });
        // the robot steps in beside the empty chair, far too big
        robot(ctx, 1240, 820, 1.25, { face: -1, head: -.15, near: [.25, .2, 0], far: [.15, .2, 0], alpha: pr(t, r7 - .1, .6), eye: 1 });
      });
    },
    out: { k: 'iris', lead: .45, dur: 1.0, c: () => { const z = .82, hx = 1240 - 30 * 1.25, hy = 820 - 620 * 1.25 + 40; return [960 + (hx - 1040) * z, 540 + (hy - 470) * z, 30]; } },
  });

  // ================= 2.08 · two discs: the chatbot disc above a tower of pages, the robot disc above bare floor =================
  S.push({
    id: '2.08',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      cam(ctx, 960, 540, mix(1.0, 1.06, lin(s.a, s.b, t)), () => {
        ctx.fillStyle = '#20225a'; ctx.fillRect(-400, 860, 2800, 300);
        const grow = pr(t, s.a + .2, 2.2, eout), r = prng(4);
        for (let k = 0; k < 40 * grow; k++) { ctx.fillStyle = [C.cream, C.creamDk, C.creamSh][k % 3]; rr(ctx, 560 - 120 + (r() - .5) * 16, 860 - (k + 1) * 13, 240, 11, 2); ctx.fill(); }
        disc(ctx, 560, 860 - 40 * grow * 13 - 120, 80, { on: 1 });
        cap(ctx, 'CHATBOT', 560, 900 - 40 * 13 - 300 + 80, 1, { size: 26, align: 'center', color: C.cyanWhite });
        disc(ctx, 1360, 560, 80, { on: .35, flicker: .3, t });
        robot(ctx, 1360, 860, .45, { face: -1, eye: .6 });
        cap(ctx, 'ROBOT', 1360, 430, 1, { size: 26, align: 'center', color: C.cyanWhite });
        line(ctx, 1160, 860, 1560, 860, rgba(C.cream, .5), 2, 1, [10, 10]);
      });
    },
    out: { k: 'portal', lead: .5, dur: 1.0, win: [440, 340, 240, 300] },
  });

  // ================= 2.09–2.10 · flying along endless shelves of pages; articles, forum threads, recipes fly in =================
  S.push({
    id: '2.09',
    draw: (ctx, t, s) => {
      night(ctx, '#05071c', '#120f3a');
      const r10 = s.r('2.10');
      shelves(ctx, t, { vx: 960, vy: 470, d: (t - s.a) * .9, fillAmt: 1 });
      addGlow(ctx, 960, 470, 70, .9); disc(ctx, 960, 470, 26, { on: 1, ring: false });
      // pages fly in from the camera into the shelves (three kinds)
      for (let i = 0; i < 12; i++) { const t0 = r10 + (i % 6) * .45 + Math.floor(i / 6) * .2, u = clamp((t - t0) / 1.4); if (u <= 0 || u >= 1) continue; const side = i % 2 ? 1 : -1, z = mix(.3, 2.6, eio(u)), sc = 1 / z * 2.2, x = 960 + side * (300 + i * 20) * sc, y = 470 + (i % 3 - 1) * 120 * sc; icon.page(ctx, x, y, 1.4 * sc, i % 3, side * .2 * (1 - u)); }
      const lab = ['ARTICLES', 'FORUM POSTS', 'RECIPES'];
      lab.forEach((L, i) => cap(ctx, L, 960, 760 + i * 0, env(t, r10 + .2 + i * 1.6, r10 + 1.8 + i * 1.6, .3, .3), { size: 30, align: 'center' }));
    },
    out: { k: 'pull', lead: .5, dur: 1.0, win: [610, 560, 170, 120] },
  });

  // ================= 2.11–2.12 · you sit reading; a ribbon of years unrolls to the horizon; farming is a short end piece =================
  S.push({
    id: '2.11',
    draw: (ctx, t, s) => {
      sky(ctx, t, { top: '#06081f', bottom: '#221f5a', stars: .7 });
      const r12 = s.r('2.12'), unroll = pr(t, s.a + .5, 3.2, eio);
      ctx.fillStyle = '#0d0f30'; ctx.fillRect(-400, 640, 2800, 600);
      // the ribbon in perspective from your chair to the horizon
      const P = (u) => { const z = 1 + u * 40; return [mix(640, 1560, 1 - 1 / z), 640 + 96 / z]; };
      const wdt = (u) => 120 / (1 + u * 40);
      ctx.save(); ctx.beginPath(); const N = 60; for (let i = 0; i <= N; i++) { const u = i / N * unroll, [x, y] = P(u); i ? ctx.lineTo(x, y - wdt(u) * .2) : ctx.moveTo(x, y - wdt(u) * .2); } for (let i = N; i >= 0; i--) { const u = i / N * unroll, [x, y] = P(u); ctx.lineTo(x, y + wdt(u) * .3); } ctx.closePath(); ctx.fillStyle = rgba(C.cream, .85); ctx.fill(); ctx.restore();
      for (let k = 1; k < 30; k++) { const u = k / 30; if (u > unroll) break; const [x, y] = P(u); line(ctx, x, y - wdt(u) * .2, x, y + wdt(u) * .3, rgba(C.creamSh, .9), 1.5); }
      // farming: a tiny field at the very far end of the ribbon
      const farm = pr(t, r12 + .2, .8, eout);
      if (farm > 0) { const [fx, fy] = P(unroll * .985); ctx.fillStyle = rgba(C.gold, farm); rr(ctx, fx - 4, fy - 6, 18, 8, 2); ctx.fill(); addGlow(ctx, fx + 5, fy - 2, 30, .7 * farm, C.amber, C.amberLt); line(ctx, fx + 5, fy - 12, fx + 5, 470, rgba(C.amberLt, .7), 2, farm, [6, 8]); serif(ctx, 'FARMING · 11,700 YEARS', fx + 20, 450, farm, { size: 64, align: 'right' }); }
      serifMix(ctx, '≈ 100,000 YEARS', 960, 250, pr(t, s.a + 1.6, .7), { size: 96, align: 'center' });
      cap(ctx, 'OF READING, NONSTOP', 960, 300, pr(t, s.a + 2, .6), { size: 26, align: 'center', color: C.muted });
      // you in an armchair with a book, lamp
      lamp(ctx, 470, 360, .8, t, { poolY: 760, poolW: 420 });
      ctx.fillStyle = '#2a2c66'; rr(ctx, 380, 640, 220, 70, 16); ctx.fill(); rr(ctx, 360, 560, 40, 150, 12); ctx.fill(); rr(ctx, 580, 600, 34, 110, 12); ctx.fill();
      you(ctx, 470, 700, 1.3, { pose: 'sit', face: 1, arms: [[1.2, .9], [1.1, .9]], look: .35 });
      card(ctx, 545, 585, 70, 50, -.1, 1, null, { seed: 3 });
      insert(ctx, t, s.a + .3, s.b + 3, SRC.goldberg);
    },
    // carrier: into the far end of the ribbon of years: the movement corridor opens there
    out: { k: 'portal', lead: .5, dur: 1.2, win: [1497, 620, 80, 45] },
  });

  // ================= 2.13–2.17 · turn around: the movement shelves are empty; slots with a sock, a tomato, a sliding glass; a torch =================
  S.push({
    id: '2.13',
    draw: (ctx, t, s) => {
      night(ctx, '#05071c', '#120f3a');
      const r14 = s.r('2.14'), r15 = s.r('2.15'), r16 = s.r('2.16'), r17 = s.r('2.17');
      shelves(ctx, t, { vx: 960, vy: 470, d: .3 + (t - s.a) * .05, fillAmt: 0 });
      dust(ctx, t, 300, 120, 1320, 700, { n: 60, a: .8 });
      cap(ctx, 'MOVEMENT', 960, 160, pr(t, s.a + .3, .6) * (1 - pr(t, r14 - .3, .4) * .4), { size: 40, align: 'center' });
      // three slots open in the empty shelf wall, one per sentence; each shows a motion trace, nothing written
      const slot = (i, t0, fn) => { const a = pr(t, t0 - .2, .5, eout); if (a <= 0) return; const x = 420 + i * 540, y = 470; withA(ctx, a, () => { ctx.fillStyle = '#121446'; rr(ctx, x - 230, y - 190, 460, 380, 16); ctx.fill(); ctx.strokeStyle = rgba(C.creamDk, .6); ctx.lineWidth = 3; rr(ctx, x - 230, y - 190, 460, 380, 16); ctx.stroke(); ctx.save(); rr(ctx, x - 228, y - 188, 456, 376, 14); ctx.clip(); fn(x, y, t - t0); ctx.restore(); }); };
      slot(0, r14, (x, y, tt) => { const u = (tt * .5) % 1, ph = u * Math.PI * 2; icon.sock(ctx, x - 20, y + 60, 2.2, .5 - .5 * Math.cos(ph)); handGrip(ctx, x + 20 - 40 * Math.sin(ph), y - 20 + 30 * Math.cos(ph), .55, { curl: .8, rot: 1.5 - 1.5 * Math.cos(ph) });   /* v2: periodic, no wrap jump (sock toggled every 1 s, grip rot jumped 3 rad every 2 s = the 244–256 s pops) */ ctx.strokeStyle = rgba(C.amberLt, .6); ctx.lineWidth = 3; ctx.setLineDash([4, 8]); ctx.beginPath(); ctx.ellipse(x, y - 10, 70, 50, 0, 0, Math.PI * 2 * Math.min(1, tt)); ctx.stroke(); ctx.setLineDash([]); });
      slot(1, r15, (x, y, tt) => { const q = .5 + .5 * Math.sin(tt * 3.5), sq = 1 - .12 * q; at(ctx, x, y + 60, 1, 0, () => { ctx.save(); ctx.scale(1 / sq, sq); icon.tomato(ctx, 0, -40, 3.0); ctx.restore(); }); for (const d of [-1, 1]) { handGrip(ctx, x + d * (150 - 40 * q), y + 10, .5, { curl: .9, rot: d * 1.5 }); ctx.strokeStyle = rgba(C.amberLt, .5 + .4 * q); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y + 20, 120 - 20 * q, d > 0 ? -.5 : Math.PI - .5, d > 0 ? .5 : Math.PI + .5); ctx.stroke(); } });
      slot(2, r16, (x, y, tt) => { const u = clamp(tt / 1.6), slide = clamp(u * 2), catchU = clamp((u - .45) * 3); const gx = x - 60 + slide * 170, gy = y + 80 + catchU * catchU * 0 + (slide >= 1 ? Math.min(60, (u - .5) * 200) * (1 - catchU) : 0); ctx.fillStyle = '#2b2b66'; ctx.fillRect(x - 230, y + 80, 330, 12); for (let k = 1; k < 5; k++) withA(ctx, .15 * (5 - k), () => icon.glass(ctx, gx - k * 22, gy, 1.2, 0)); icon.glass(ctx, gx, gy, 1.2, 1); if (catchU > 0) handGrip(ctx, gx, gy - 30, .5, { curl: catchU, rot: 0 }); });
      // a torch beam sweeps the empty shelves
      const tb = pr(t, r17 - .2, .6); if (tb > 0) { const ang = -.6 + 1.2 * sm(lin(r17, s.b, t)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(960, 1150, 0, 960, 1150, 1200); g.addColorStop(0, rgba(C.gold, .25 * tb)); g.addColorStop(1, rgba(C.gold, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(960, 1150); ctx.arc(960, 1150, 1400, -Math.PI / 2 + ang - .16, -Math.PI / 2 + ang + .16); ctx.closePath(); ctx.fill(); ctx.restore(); }
      insert(ctx, t, r17 + .2, s.b + 1, SRC.pathak);
    },
    out: { k: 'cut' },
  });

  // ================= 2.19–2.20 · nobody wrote it down: a blank page, the pen lifts; it lived in human bodies (amber threads) =================
  S.push({
    id: '2.19',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const r20 = s.r('2.20'), sw = glide(t, r20 - .2, 1.0, 1.8);
      cam(ctx, mix(860, 1180, sw), 540, mix(1.1, 1.0, sw), () => {
        // the notebook page (left), pen hovers and lifts
        card(ctx, 640, 520, 520, 640, -.04, 1, () => { for (let i = 0; i < 12; i++) line(ctx, -220, -250 + i * 46, 220, -250 + i * 46, rgba(C.creamSh, .45), 1.5); }, { seed: 6 });
        const hov = Math.sin(t * 2) * 10, lift = pr(t, s.a + 1.2, .8, eio);
        at(ctx, 700 + 30 * Math.sin(t * .9), 470 - hov - lift * 140, 1, -.7, () => { ctx.fillStyle = C.creamDk; rr(ctx, -12, -150, 24, 170, 8); ctx.fill(); ctx.fillStyle = '#26285c'; poly(ctx, [[-12, 20], [12, 20], [0, 50]]); ctx.fill(); ctx.fillStyle = C.amber; ctx.fillRect(-12, -150, 24, 26); });
        // the human silhouette with glowing amber threads (right)
        withA(ctx, sw, () => {
          person(ctx, 1500, 900, 3.6, { pose: 'work', col: C.sil, rim: true, rimCol: C.amberLt });
          const r = prng(11);
          for (let k = 0; k < 16; k++) { const x0 = 1500 + (r() - .5) * 60, y0 = 900 - 3.6 * (90 + r() * 40), x1 = 1500 + 3.6 * (30 + r() * 40), y1 = 900 - 3.6 * (60 + r() * 70), ph = t * 1.5 + k; ctx.strokeStyle = rgba(C.amberLt, .55 + .35 * Math.sin(ph)); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2 + 30 * Math.sin(ph), (y0 + y1) / 2 - 40, x1, y1); ctx.stroke(); }
        });
      });
    },
    out: { k: 'portal', lead: .5, dur: 1.0, win: [400, 220, 420, 560] },
  });

  // ================= 2.21 · every new kitchen a first day on the job: the robot hesitates; kitchens slide past =================
  S.push({
    id: '2.21',
    draw: (ctx, t, s) => {
      const k = (t - s.a) / Math.max(1, s.b - s.a), shift = Math.floor(k * 3), f = eio(clamp(k * 3 - shift) * 3 - 2);
      cam(ctx, 960 + (shift + f) * 0, 540, 1.04, () => {
        const off = (shift + f) * 2400;
        ctx.save(); ctx.translate(-off % 2400, 0);
        for (let q = 0; q < 2; q++) { ctx.save(); ctx.translate(q * 2400, 0); ctx.beginPath(); ctx.rect(-600, -1200, 2400, 3600); ctx.clip(); kitchenB(ctx, t, {}); for (let i = 0; i < 6; i++) { ctx.fillStyle = '#060b20'; ctx.fillRect(-60 + i * 260, 190, 190, 130); } ctx.restore(); }
        ctx.restore();
        // the robot stays in place (the kitchens slide past it), head turning, hand hovering
        const look = Math.sin(t * 1.3) * .2;
        robot(ctx, 900, 900, 1.0, { face: 1, head: look, near: [.9 + .15 * Math.sin(t * 2), .6, 0], far: [.3, .3, 0], grip: .8, eye: .8 + .2 * Math.sin(t * 3) });
        serif(ctx, '?', 1010, 220, .5 + .5 * Math.sin(t * 2), { size: 90, color: C.amber, align: 'center' });
      });
    },
    // carrier: the kitchen worktop opens onto the factory floor
    out: { k: 'seam', lead: .45, dur: 1.0, yA: 600, yB: 795 },
  });

  // ================= 3.01–3.04 · for decades: a factory arm repeats; the same weld, every day; move the car and it welds thin air =================
  S.push({
    id: '3.01',
    draw: (ctx, t, s) => {
      const r2 = s.r('3.02'), r3 = s.r('3.03'), r4 = s.r('3.04');
      wall(ctx, { top: '#090c26', bottom: '#191a4a', floor: 860, floorCol: '#0a0b22' });
      // high windows: sun and moon cycle (a day count ticks)
      const day = t > r3 ? (t - r3) * 2.2 : 0;
      for (let i = 0; i < 5; i++) { const x = 220 + i * 320; ctx.fillStyle = '#0d1236'; ctx.fillRect(x, 90, 220, 130); const u = (day + i * .05) % 1; ctx.fillStyle = rgba(u < .5 ? C.gold : C.cyanWhite, .7); circle(ctx, x + 20 + u * 180, 160 - Math.sin(u * Math.PI) * 40, 12); ctx.fill(); ctx.strokeStyle = '#05071c'; ctx.lineWidth = 6; ctx.strokeRect(x, 90, 220, 130); }
      // year marks slide along the wall
      ['1980', '2000', '2020'].forEach((y, i) => { const x = 1900 - (t - s.a) * 140 - i * 520 + 400; serif(ctx, y, x, 330, clamp(1 - Math.abs(x - 960) / 1100), { size: 74, align: 'center', color: C.muted, glowA: 0 }); });
      // conveyor and car
      ctx.fillStyle = '#2a2c66'; ctx.fillRect(-200, 780, 2400, 20); for (let k = 0; k < 30; k++) fillC(ctx, (k * 80 - (t * 30) % 80), 805, 9, '#141640');
      const move = pr(t, r4 + .3, .6, eio), carX = 1200 + move * 120;
      icon.car(ctx, carX, 780, 1.6);
      // the arm: one arc, again and again (ghost copies stack on 3.02)
      const cyc = (t * .9) % 1, a1 = mix(.25, .75, sm(cyc < .5 ? cyc * 2 : 2 - cyc * 2)), a2 = mix(1.5, 1.0, sm(cyc < .5 ? cyc * 2 : 2 - cyc * 2));
      if (t > r2 && t < r3 + .5) for (let g = 1; g < 6; g++) indArm(ctx, 720, 860, 1.0, mix(.25, .75, g / 6), mix(1.5, 1.0, g / 6), { alpha: .12 * env(t, r2, r3 + .5, .4, .4) });
      const tip = indArm(ctx, 720, 860, 1.0, a1, a2);
      // weld: sparks at the tip at the end of each arc (on the car, or in thin air after the car moved)
      const weld = cyc > .4 && cyc < .6 && t > r3 - .3;
      if (weld) { sparks(ctx, tip[0], tip[1], (cyc - .4) * 2, { n: 22, seed: Math.floor(t * .9), speed: 340 }); addGlow(ctx, tip[0], tip[1], 40, .9, C.amber, C.amberLt); }
      // an amber hand measures the gap (one hand's width)
      if (move > 0) { const gx = tip[0]; handOpen(ctx, gx + 70, tip[1] - 10, .32, Math.PI / 2, { spread: 0, a: pr(t, r4 + .8, .5) }); cap(ctx, 'ONE HAND’S WIDTH', gx + 60, tip[1] - 120, pr(t, r4 + 1.0, .5), { size: 26, align: 'center', color: C.amberLt }); }
      if (t > r3) cap(ctx, `DAY ${1 + Math.floor(day)}`, 1700, 300, pr(t, r3, .5), { size: 28, align: 'right' });
    },
    out: { k: 'iris', lead: .45, dur: 1.0, c: [760, 520, 26] },
  });

  // ================= 3.05–3.08 · you have seen the videos: a player; dancing, a backflip, drinks; the frame tilts, a seam, a cable =================
  const playerAt = (t, s) => { const r7 = s.r('3.07'); return { x: 360, y: 150, w: 1200, h: 675, tilt: pr(t, r7, .8, eio) * -.05 }; };
  S.push({
    id: '3.05',
    draw: (ctx, t, s) => {
      night(ctx, '#05071c', '#120f3a');
      const r6 = s.r('3.06'), r7 = s.r('3.07'), r8 = s.r('3.08'), P = playerAt(t, s);
      cam(ctx, 960, 500, mix(1.0, 1.05, lin(s.a, s.b, t)), () => {
        // the cable slips out from behind the frame
        const cb = pr(t, r8, 1.0, eio); if (cb > 0) { ctx.strokeStyle = C.creamDk; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(P.x + P.w - 40, P.y + P.h - 40); ctx.bezierCurveTo(P.x + P.w + 60, P.y + P.h + 40 * cb, P.x + P.w + 160 * cb, 900, P.x + P.w + 380 * cb, 960); ctx.stroke(); }
        player(ctx, P.x, P.y, P.w, P.h, t, { prog: lin(s.a, s.b, t), tilt: P.tilt, seam: pr(t, r7 + .3, .6) });
        // inside: humanoid silhouettes dance, one backflips, one carries a tray
        ctx.save(); ctx.translate(P.x + P.w / 2, P.y + P.h / 2); ctx.rotate(P.tilt); ctx.translate(-P.w / 2, -P.h / 2); rr(ctx, 6, 6, P.w - 12, P.h - 12, 12); ctx.clip();
        const a = pr(t, r6 - .3, .6);
        withA(ctx, a, () => {
          ctx.fillStyle = '#1a1c50'; ctx.fillRect(0, 0, P.w, P.h); stringLights(ctx, t, 0, P.w, 60, 40, { n: 14 });
          ctx.fillStyle = '#26285e'; ctx.fillRect(0, P.h - 120, P.w, 120);
          const d = Math.sin(t * 5);
          robot(ctx, 260, P.h - 110, .42, { sil: true, face: 1, near: [2.4 + .4 * d, .3, 0], far: [2.6 - .4 * d, .3, 0], legs: [.2 * d, .3, -.2 * d, .3] });
          const fu = ((t - r6) * .6) % 1; at(ctx, 600, P.h - 110 - Math.sin(Math.PI * fu) * 220, 1, fu * Math.PI * 2, () => robot(ctx, 0, 0, .42, { sil: true, face: 1, legs: [.6, 1, .6, 1], near: [2.6, .4, 0], far: [2.6, .4, 0], noShadow: true }));
          const Rb = robot(ctx, 940, P.h - 110, .42, { sil: true, face: -1, near: [1.5, -.2, 0], far: [1.4, -.1, 0], legs: [.1 * Math.sin(t * 3), .1, -.1 * Math.sin(t * 3), .1] });
          if (Rb.hand) { ctx.fillStyle = C.creamDk; rr(ctx, Rb.hand.x - 70, Rb.hand.y - 14, 120, 10, 4); ctx.fill(); for (let k = 0; k < 3; k++) icon.glass(ctx, Rb.hand.x - 50 + k * 34, Rb.hand.y - 14, .45, 0); }
        });
        ctx.restore();
        // a play triangle (the weld spark became it) before the video starts
        withA(ctx, 1 - a, () => { ctx.fillStyle = C.amberLt; poly(ctx, [[930, 450], [930, 530], [1000, 490]]); ctx.fill(); addGlow(ctx, 960, 490, 60, .5, C.amber, C.amberLt); });
      });
    },
    out: { k: 'portal', lead: .5, dur: 1.0, win: (t, h) => { const P = playerAt(t, h), z = 1.05; return [960 + (P.x - 960) * z, 540 + (P.y - 500) * z, P.w * z, P.h * z]; } },
  });

  // ================= 3.09–3.13 · the party stage; the camera tracks behind the wall (wow S2): operators steer; the diagram; BODY; MIND · BORROWED =================
  S.push({
    id: '3.09',
    draw: (ctx, t, s) => {
      const r10 = s.r('3.10'), r11 = s.r('3.11'), r12 = s.r('3.12'), r13 = s.r('3.13');
      const behind = pr(t, r10 - .2, 2.2, qio), diag = pr(t, r11, 1.2, eio);
      // camera: front of the stage → swings behind the wall (stage moves left, backstage comes in) → pulls back to the cutaway diagram
      const c = { cx: mix(mix(960, 1500, behind), 1240, diag), cy: mix(520, 500, diag), z: mix(mix(1.05, 1.15, behind), .78, diag) };
      cam(ctx, c.cx, c.cy, c.z, () => {
        night(ctx, '#05071c', '#120f3a');
        // stage (x 300…1450), wall at 1500, backstage (1540…2500)
        ctx.fillStyle = '#26285e'; ctx.fillRect(200, 760, 1300, 40); ctx.fillStyle = '#16184a'; ctx.fillRect(200, 800, 1300, 200);
        lamp(ctx, 850, -140, 1.2, t, { poolY: 770, poolW: 1200 }); lamp(ctx, 2000, -60, 1.0, t, { poolY: 800, poolW: 900, on: .8 * pr(t, r10 - .3, .8) });
        stringLights(ctx, t, 220, 1480, 160, 70, { n: 22, a: 1 });
        for (let i = 0; i < 3; i++) { const x = 420 + i * 380, ph = t * 2 + i; const B = robot(ctx, x, 760, .5, { sil: true, face: 1, near: [1.3 + .2 * Math.sin(ph), .2, 0], far: [.9, .4, 0], grip: .5, head: .1 * Math.sin(ph * .5) }); if (B.hand) { icon.glass(ctx, B.hand.x + 40, B.hand.y + 60, .55, 0); if (Math.sin(ph) > .3) line(ctx, B.hand.x + 20, B.hand.y + 30, B.hand.x + 40, B.hand.y + 50, rgba(C.amberLt, .8), 3); }
          person(ctx, x + 170, 760, 1.6, { pose: i === 1 ? 'wave' : 'stand', face: -1, col: C.sil }); }
        // BODY label: the robot bodies glow cream on 3.12
        const bodyA = pr(t, r12, .6); if (bodyA > 0) { for (let i = 0; i < 3; i++) { ctx.strokeStyle = rgba(C.cream, .8 * bodyA); ctx.lineWidth = 3; rr(ctx, 420 + i * 380 - 110, 400, 220, 370, 30); ctx.stroke(); } cap(ctx, 'BODY', 800, 360, bodyA, { size: 40, align: 'center' }); }
        // the wall (cutaway edge) and backstage operators with replica arms; a line from each operator to a robot
        ctx.fillStyle = '#0e1034'; ctx.fillRect(1490, 80, 40, 940); ctx.strokeStyle = rgba(C.cream, .5 * (1 - diag * .3)); ctx.lineWidth = 3; ctx.strokeRect(1490, 80, 40, 940);
        ctx.fillStyle = '#090b26'; ctx.fillRect(1530, 80, 1100, 940);
        for (let i = 0; i < 3; i++) { const x = 1700 + i * 300; rig(ctx, x, 800, .85, t, { op: 1, ang: [.4 + .25 * Math.sin(t * 2 + i), .9], chair: false });
          const l = pr(t, r10 + .4 + i * .3, .6); if (l > 0) { const rx = 420 + i * 380, ry = 520; ctx.strokeStyle = rgba(C.amberLt, .6 * l); ctx.lineWidth = 2.5; ctx.setLineDash([8, 10]); ctx.beginPath(); ctx.moveTo(x + 30, 640); ctx.quadraticCurveTo((x + rx) / 2, 200, mix(x + 30, rx, l), mix(640, ry, l)); ctx.stroke(); ctx.setLineDash([]); } }
        // MIND · BORROWED: a cyan disc rises from the middle operator's head, a cyan line to the robot
        const mA = pr(t, r13, .7, eout); if (mA > 0) { const ox = 2000 + 150 * .85 + 2, oy = 800 - 146 * .85 * .95; const dy = oy - 160 * mA; disc(ctx, ox, dy, 46, { on: mA }); glowLine(ctx, [[ox, dy], [1100, 300], [800, 420]], mA, { color: C.cyan, width: 3, glowW: 14, head: true }); serifMix(ctx, 'MIND · BORROWED', ox, dy - 80, pr(t, r13 + .4, .5), { size: 60, align: 'center' }); }
        // diagram labels
        withA(ctx, diag, () => { cap(ctx, 'STAGE', 850, 60, 1, { size: 36, align: 'center' }); cap(ctx, 'WALL', 1510, 60, 1, { size: 36, align: 'center' }); cap(ctx, 'BACKSTAGE', 2050, 60, 1, { size: 36, align: 'center' }); });
      });
      insert(ctx, t, s.a + .3, r11, SRC.tesla);
    },
    // carrier: the stage edge opens onto the builder's bench on the same line
    out: { k: 'seam', lead: .45, dur: 1.0, yA: 700, yB: 700 },
  });

  // ================= 3.14–3.15 · a robot builder's career on one long bench; the cleaner rolls; a cart beside a human outline =================
  S.push({
    id: '3.14',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const r15 = s.r('3.15'), pan2 = glide(t, r15 - .2, 1.4, 2.2);
      cam(ctx, mix(900, 1500, pan2), 540, mix(1.0, 1.1, pan2), () => {
        ctx.fillStyle = '#3a3a78'; ctx.fillRect(-300, 700, 2900, 18); ctx.fillStyle = '#1f2259'; ctx.fillRect(-300, 718, 2900, 400);
        const items = [(a) => indArm(ctx, 300, 700, .55, .3 + .2 * Math.sin(t * 1.5), 1.2, { alpha: a }), (a) => walker(ctx, 760, 700, 1.0, t, a), (a) => cleaner(ctx, 1180 + (t > r15 ? Math.sin((t - r15) * 1.2) * 120 : 0), 700, 1.2, a), (a) => cart(ctx, 1640, 700, 1.0, a)];
        items.forEach((f, i) => { const a = .3 + .7 * pr(t, s.a + .5 + i * .9, .5); pool(ctx, [300, 760, 1180, 1640][i], 708, 200, 26, a > .4 ? .7 : .1); f(a); });
        humanOutline(ctx, 1900, 700, 1.9, pr(t, r15 + 1.2, .6));
        cap(ctx, 'LOOKS NOTHING LIKE A PERSON', 1770, 300, pr(t, r15 + 1.8, .5), { size: 26, align: 'center', color: C.muted });
      });
      insert(ctx, t, s.a + .3, s.b + 1, SRC.brooks);
    },
    // carrier: the long bench opens onto the floor of the home
    out: { k: 'seam', lead: .45, dur: 1.0, yA: 765, yB: 905 },
  });

  // ================= 3.16 · deployments in the home: through the window a far booth with an operator; a thin cyan line =================
  S.push({
    id: '3.16',
    draw: (ctx, t, s) => {
      const c = camPath(t, [[s.a, { cx: 900, cy: 540, z: 1.0 }], [s.b, { cx: 1100, cy: 500, z: 1.12 }]]);
      cam(ctx, c.cx, c.cy, c.z, () => {
        wall(ctx, { top: '#0c1033', bottom: '#1e1c56', floor: 860, floorCol: '#0b0c27' });
        windowPane(ctx, 1200, 200, 520, 360, t, { moon: false });
        // the far booth inside the window: a tiny lit box with an operator
        ctx.fillStyle = rgba(C.amber, .5); rr(ctx, 1560, 380, 90, 60, 4); ctx.fill(); person(ctx, 1605, 440, .35, { pose: 'operate', col: '#0b0c27', rim: false });
        lamp(ctx, 560, 160, .9, t, { poolY: 860, poolW: 700 });
        icon.couch(ctx, 560, 860, 1.2);
        const B = robot(ctx, 980, 860, .6, { face: -1, near: [1.1 + .2 * Math.sin(t * 1.6), .5, 0], far: [.6, .4, 0], grip: .4 });
        glowLine(ctx, [[1605, 400], [1300, 300], [B.head.x, B.head.y + 20]], pr(t, s.a + .8, 1.2, eio), { color: C.cyan, width: 2.5, glowW: 12, head: true, dash: [8, 10] });
      });
    },
    out: { k: 'cut' },
  });

  // ================= 3.18–3.19 · Brooks likes robots (warm bench); his bet: after 2036 a hand threads a needle, a gripper fumbles =================
  S.push({
    id: '3.18',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const r19 = s.r('3.19'), sw = glide(t, r19 - .2, 1.0, 2.0);
      cam(ctx, mix(960, 2900, sw), 540, 1, () => {
        // warm bench
        lamp(ctx, 960, 120, 1.1, t, { poolY: 700, poolW: 1300 });
        ctx.fillStyle = '#3a3a78'; ctx.fillRect(100, 700, 1700, 18); ctx.fillStyle = '#1f2259'; ctx.fillRect(100, 718, 1700, 400);
        indArm(ctx, 420, 700, .55, .3 + .2 * Math.sin(t * 1.5), 1.2); walker(ctx, 820, 700, 1.0, t); cleaner(ctx, 1160, 700, 1.2); cart(ctx, 1520, 700, 1.0);
        // the bet: a year mark 2036 →, a needle; an amber hand threads it, a gripper fumbles; two skill bars
        const ox = 2880;
        serifMix(ctx, '2036 →', ox, 200, 1, { size: 96, align: 'center' });
        line(ctx, ox - 600, 520, ox + 600, 520, rgba(C.cream, .3), 2);
        const nd = (x) => { ctx.fillStyle = C.creamDk; rr(ctx, x - 4, 330, 8, 190, 4); ctx.fill(); ctx.strokeStyle = C.night || '#080b27'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, 350, 2.5, 9, 0, 0, 7); ctx.stroke(); };
        nd(ox - 300); nd(ox + 300);
        const th = pr(t, r19 + .6, 1.6, eio); ctx.strokeStyle = C.amberLt; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(ox - 500, 300); ctx.quadraticCurveTo(ox - 400, 300 + 40 * (1 - th), mix(ox - 360, ox - 260, th), 350); ctx.stroke();
        handGrip(ctx, mix(ox - 380, ox - 280, th) - 40, 330, .45, { curl: 1, rot: .4 });
        const fum = Math.sin(t * 7) * 30; gripperGrip(ctx, ox + 330 + fum, 330 + Math.cos(t * 5) * 20, .4, { close: .6 + .3 * Math.sin(t * 9) });
        ctx.fillStyle = rgba(C.amber, .85); rr(ctx, ox - 540, 640, 480 * pr(t, r19 + 1, 1.2, eout), 26, 8); ctx.fill(); cap(ctx, 'YOUR HANDS', ox - 540, 620, 1, { size: 26, color: C.amberLt });
        ctx.fillStyle = rgba(C.cyan, .7); rr(ctx, ox + 60, 640, 90 * pr(t, r19 + 1.2, 1.2, eout), 26, 8); ctx.fill(); cap(ctx, 'ROBOT HANDS', ox + 60, 620, 1, { size: 26, color: C.cyanWhite });
      });
      insert(ctx, t, r19 + .2, s.b + 1, SRC.score);
    },
    out: { k: 'portal', lead: .5, dur: 1.0, win: [1150, 220, 240, 220] },
  });

  // ================= 3.20 · flashy toys: the party humanoid shrinks into a wind-up toy on a shelf, hopping, its key turning =================
  S.push({
    id: '3.20',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const sh = pr(t, s.a + .2, 1.8, eio), sc = mix(1.0, .3, sh), toyY = mix(900, 640, sh);
      cam(ctx, 960, 540, mix(1.0, 1.25, pr(t, s.a + 1.6, s.b - s.a - 1.6, sine)), () => {
        ctx.fillStyle = '#3a3a78'; ctx.fillRect(560, 640, 800, 16); ctx.fillStyle = '#23255f'; ctx.fillRect(560, 656, 800, 30); pool(ctx, 960, 648, 300, 30, .4 + .4 * sh);
        lamp(ctx, 960, 160, .8, t, { poolY: 640, poolW: 600, on: sh });
        const hop = sh > .9 ? Math.abs(Math.sin((t - s.a) * 7)) * 14 : 0, wob = sh > .9 ? Math.sin((t - s.a) * 7) * .08 : 0;
        at(ctx, 960, toyY - hop, 1, wob, () => robot(ctx, 0, 0, .9 * sc, { sil: true, face: 1, near: [2.2 + .3 * Math.sin(t * 9), .4, 0], far: [2.0 - .3 * Math.sin(t * 9), .4, 0], legs: [.25 * Math.sin(t * 9), .2, -.25 * Math.sin(t * 9), .2], noShadow: sh > .5 }));
        const kx = 960 - 70 * .9 * sc, ky = toyY - hop - 380 * .9 * sc;
        withA(ctx, sh, () => at(ctx, kx, ky, 1, 0, () => { ctx.fillStyle = C.gold; ctx.fillRect(-26, -3, 26, 6); at(ctx, -30, 0, 1, (t - s.a) * 5, () => { rr(ctx, -4, -26, 8, 52, 4); ctx.fill(); fillC(ctx, 0, -26, 10, C.gold); fillC(ctx, 0, 26, 10, C.gold); }); }));
      });
    },
    out: { k: 'portal', lead: .5, dur: 1.0, win: (t, h) => { const z = 1.25; const kx = 960 - 70 * .9 * .3 - 30, ky = 640 - 380 * .9 * .3; return [960 + (kx - 960) * z - 45, 540 + (ky - 540) * z - 45, 90, 90]; } },
  });

  // ================= 3.21 · if you earn your living with your hands, you're safe? your hands with a wrench, calm warm light =================
  S.push({
    id: '3.21',
    draw: (ctx, t, s) => {
      night(ctx, '#0b0f30', '#1d1b55');
      cam(ctx, 960, 540, mix(1.0, 1.06, lin(s.a, s.b, t)), () => {
        lamp(ctx, 960, 60, 1.2, t, { poolY: 760, poolW: 1200 });
        ctx.fillStyle = '#2b2b66'; ctx.fillRect(-300, 760, 2600, 16);
        icon.wrench(ctx, 960, 560, 3.6, -.25 + .05 * Math.sin(t * .8));
        handGrip(ctx, 820, 600, 1.0, { curl: 1, rot: -.25 });
        handOpen(ctx, 1260, 720, .8, -.4, { spread: .5 });
      });
    },
    out: { k: 'slide', lead: .45, dur: 1.0, dir: -1 },
  });

  // ================= 3.22 · humanoids have already clocked in: a time card is punched IN =================
  S.push({
    id: '3.22',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const punch = pr(t, s.w('clocked in', 0, s.a + 1.2), .25, xout);
      cam(ctx, 960, 540, 1 + .03 * Math.exp(-Math.max(0, t - s.w('clocked in', 0, s.a + 1.2)) * 8) * (punch > 0 ? 1 : 0), () => {
        card(ctx, 960, 560, 420, 560, -.03, 1, () => { cap(ctx, 'TIME CARD', 0, -220, 1, { size: 28, color: '#26285c', align: 'center' }); for (let i = 0; i < 7; i++) line(ctx, -170, -160 + i * 50, 170, -160 + i * 50, rgba(C.creamSh, .8), 1.5); if (punch > 0) { withA(ctx, punch, () => { ctx.save(); ctx.rotate(-.12); ctx.strokeStyle = C.amberDk; ctx.lineWidth = 5; rr(ctx, -90, -110, 180, 90, 10); ctx.stroke(); text(ctx, 'IN', 0, -46, { size: 64, weight: 600, color: C.amberDk, align: 'center' }); ctx.restore(); }); } }, { seed: 8 });
        const sy = mix(120, 380, pr(t, s.a + .3, .5, eio)) - punch * 0; at(ctx, 960, sy, 1, 0, () => { ctx.fillStyle = '#2a2c66'; rr(ctx, -60, -260, 120, 220, 10); ctx.fill(); ctx.fillStyle = C.creamDk; rr(ctx, -90, -50, 180, 50, 8); ctx.fill(); });
      });
    },
    out: { k: 'portal', lead: .5, dur: 1.0, win: [800, 400, 320, 260] },
  });

  // ================= 3.23–3.28 · BMW: an assembly line, several humanoids, 6 months of 10-h shifts, 90,000+ parts; no party, just the job =================
  S.push({
    id: '3.23',
    draw: (ctx, t, s) => {
      const r24 = s.r('3.24'), r25 = s.r('3.25'), r26 = s.r('3.26'), r27 = s.r('3.27'), r28 = s.r('3.28');
      const wide = pr(t, r28 - .2, 1.6, eio);
      cam(ctx, mix(960, 960, wide), mix(520, 470, wide), mix(1.08, .8, wide), () => {
        wall(ctx, { top: '#090c26', bottom: '#191a4a', floor: 780, floorCol: '#0a0b22', x0: -1400, x1: 3400 });
        lamp(ctx, 960, -40, 1.3, t, { poolY: 780, poolW: 1500 });
        // party string lights drop out of the frame; guest silhouettes fade (No party. No audience.)
        stringLights(ctx, t, -100, 2000, 120 + pr(t, r25, .8, eio) * 900, 60, { n: 26, a: 1 - pr(t, r25 + .5, .5) });
        for (let i = 0; i < 4; i++) person(ctx, 100 + i * 520, 900, 1.5, { pose: 'stand', face: i % 2 ? -1 : 1, col: C.sil, alpha: (1 - pr(t, r26, .6)) * pr(t, s.a, .3) * .7 });
        // the line moves on: car bodies slide right one station per cycle
        const cyc = 3.0, k = (t - s.a) / cyc, step = Math.floor(k), f = eio(clamp((k - step) * 3 - 2));
        ctx.fillStyle = '#2a2c66'; ctx.fillRect(-1400, 700, 4800, 22);
        for (let i = -2; i < 7; i++) icon.car(ctx, -300 + (i + step + f) * 560 - step * 560 + (step % 1), 700, 1.3, C.creamDk);
        for (let i = 0; i < 4; i++) { const x = -20 + i * 560 + 230, ph = (k - step); const B = robot(ctx, x, 780, .52, { sil: true, face: -1, near: [mix(1.4, .9, Math.sin(ph * Math.PI)), .4, 0], far: [.9, .5, 0], grip: .5 }); }
        // shift bars fill a six-month strip
        const sb = pr(t, s.a + .5, 3.5, eio); withA(ctx, 1 - wide * .6, () => { const x0 = 360, w = 1200; cap(ctx, '6 MONTHS · 10-H SHIFTS', x0, 160, pr(t, s.a + .4, .5), { size: 30 }); for (let d = 0; d < 26; d++) { const u = clamp(sb * 26 - d); ctx.fillStyle = rgba(C.cyan, .2 + .6 * u); rr(ctx, x0 + d * (w / 26), 190, w / 26 - 6, 34, 4); ctx.fill(); } });
        // parts flow into a bin, a counter
        const pc = pr(t, r24, 2.4, eout); if (t > r24 - .3) { withA(ctx, pr(t, r24 - .3, .4) * (1 - wide * .6), () => { ctx.fillStyle = '#2a2c66'; rr(ctx, 1500, 520, 200, 140, 10); ctx.fill(); for (let i = 0; i < 5; i++) { const u = ((t * 1.3 + i / 5) % 1); icon.block(ctx, 1600 + Math.sin(i) * 30, 360 + u * 180, .5, C.amber, i); } serif(ctx, (Math.round(pc * 90) * 1000).toLocaleString('en-US') + (Math.round(pc * 90) >= 90 ? '+' : ''), 1600, 330, 1, { size: 84, align: 'center' }); cap(ctx, 'PARTS', 1600, 380, 1, { size: 26, align: 'center' }); }); }
        // you, small at the edge, watching (wide)
        you(ctx, 1940, 780, 1.0, { pose: 'look', face: -1, alpha: wide });
      });
      insert(ctx, t, s.a + .3, r25, SRC.figure);
    },
    out: { k: 'pull', lead: .5, dur: 1.0, win: [700, 380, 300, 170] },
  });

  // ================= 3.29 · only where every day looks like the last: identical day frames stack like cards =================
  const dayCard = (ctx, x, y, w, h, rot, a, odd) => card(ctx, x, y, w, h, rot, a, () => { ctx.fillStyle = '#1b1d52'; ctx.fillRect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 34); ctx.fillStyle = '#2a2c66'; ctx.fillRect(-w / 2 + 12, h / 2 - 60, w - 24, 10); icon.car(ctx, -10, h / 2 - 60, .5 * w / 300); robot(ctx, w * .28, h / 2 - 32, .16 * w / 300, { sil: true, face: -1, near: [1.2, .4, 0], noShadow: true }); if (odd) { ctx.fillStyle = '#1b1d52'; ctx.fillRect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 34); icon.box(ctx, 0, h / 2 - 40, .9 * w / 300, 1); } }, { seed: 12 });
  S.push({
    id: '3.29',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const n = 9;
      cam(ctx, 960, 540, mix(1.0, 1.05, lin(s.a, s.b, t)), () => {
        for (let i = 0; i < n; i++) { const a = pr(t, s.a + i * .22, .4, eout), x = 520 + i * 110, y = 560 - i * 20 + (1 - a) * 80; dayCard(ctx, x, y, 300, 220, (i % 3 - 1) * .04, a, i === n - 1 && t > s.r('3.30') - 1.2); }
        cap(ctx, 'SAME PART · SAME SPOT · EVERY DAY', 960, 220, pr(t, s.a + .6, .5), { size: 28, align: 'center' });
      });
    },
    out: { k: 'portal', lead: .5, dur: 1.0, win: [1250, 290, 300, 220] },
  });

  // ================= 3.30–3.31 · for anything new, examples: an odd box, the robot stops; ghosts stream into its disc; kitchen plans flip past =================
  S.push({
    id: '3.30',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const r31 = s.r('3.31'), arrive = pr(t, s.a + .1, .8, eout);
      cam(ctx, 960, 540, 1.0, () => {
        ctx.fillStyle = '#2a2c66'; ctx.fillRect(-300, 780, 2600, 20);
        icon.box(ctx, mix(1900, 1000, arrive), 780, 1.8, 1);
        const stop = pr(t, s.a + .9, .3);
        robot(ctx, 600, 860, .62, { face: 1, near: [mix(1.2, .5, stop), .4, 0], far: [.6, .5, 0], grip: .8 * stop, eye: 1 });
        const dx = 600 + 22 * .62, dy = 860 - 430 * .62, dr = 46;
        const fillD = pr(t, s.a + 1.2, (r31 - s.a), eout); disc(ctx, dx, dy, dr, { on: .3 + .7 * fillD });
        // example ghosts stream into the disc
        for (let i = 0; i < 18; i++) { const u = ((t * .6 + i / 18) % 1); if (t < s.a + 1.2) break; const sx = 1900 - (i % 6) * 120, sy = 200 + (i % 4) * 90, x = mix(sx, dx, eio(u)), y = mix(sy, dy, eio(u)); withA(ctx, (1 - u) * .7, () => icon.box(ctx, x, y + 20, .45 * (1 - u * .6), i % 2)); }
        // kitchen plans flip past the disc; then a new one turns warm and known
        if (t > r31 - .2) { const k = (t - r31) * 4; for (let i = 0; i < 3; i++) { const j = Math.floor(k) - i; if (j < 0 || j > 11) continue; const u = k - Math.floor(k); withA(ctx, (1 - i * .35) * pr(t, r31 - .2, .3), () => plan(ctx, { ox: 1100 - i * 40 - u * 40, oy: 180 + i * 16, sc: .42, ...HOUSE, wall: C.creamDk })); }
          const warm = pr(t, r31 + 3.2, .8); if (warm > 0) withA(ctx, warm, () => { const P = plan(ctx, { ox: 1100, oy: 180, sc: .42, ...HOUSE, wall: C.amberLt }); addGlow(ctx, ...P(605, 120), 40, .8, C.amber, C.amberLt); }); }
      });
    },
    out: { k: 'pull', lead: .5, dur: 1.0, win: [910, 564, 62, 56] },
  });

  // ================= 3.32–3.35 · the facade graph returns: where are robots on the ChatGPT path? the dot on the flat part, toward the knee, two weights =================
  S.push({
    id: '3.32',
    draw: (ctx, t, s) => {
      sky(ctx, t, { top: '#05071c', bottom: '#1b1a4e', stars: .8 });
      const r33 = s.r('3.33'), r34 = s.r('3.34'), r35 = s.r('3.35');
      cam(ctx, 960, mix(520, 770, pr(t, r35 - .3, 1.1, eio)), mix(1.0, 1.04, lin(s.a, s.b, t)), () => {
        ctx.fillStyle = '#0a0b24'; ctx.fillRect(-500, 790, 3000, 600);
        const F = facadeGraph(ctx, t, (i, j) => (i < 3 ? .5 * pr(t, s.a, .5) : 0), 1);
        const u = t < r34 ? mix(.12, .3, pr(t, r33, .8, eio)) : mix(.3, .62, pr(t, r34 + .2, 1.4, eio));
        const [px, py] = F.curve(u), da = pr(t, s.a + .5, .5, back);
        addGlow(ctx, px, py, 40 * da, .9); fillC(ctx, px, py, 11 * da, C.cyanWhite);
        serif(ctx, '?', px, py - 34, pr(t, s.a + .8, .4) * (1 - pr(t, r35, .4)), { size: 64, align: 'center', color: C.cyanWhite });
        // two weights hang from the dot: an evening window (couch lamp) and a toolbox
        const wA = pr(t, r35 + .2, .7, back);
        if (wA > 0) { for (const [d, k] of [[-1, 'eve'], [1, 'tool']]) { const hx = px + d * 110, hy = py + 40 + 40 * wA, sw = Math.sin(t * 1.6 + d) * 8; line(ctx, px, py, hx + sw, hy, rgba(C.cream, .7), 2.5, wA);
          withA(ctx, wA, () => { if (k === 'eve') { ctx.fillStyle = '#1b1d52'; rr(ctx, hx + sw - 60, hy, 120, 96, 8); ctx.fill(); ctx.fillStyle = rgba(C.gold, .85); rr(ctx, hx + sw - 50, hy + 10, 100, 76, 6); ctx.fill(); icon.couch(ctx, hx + sw, hy + 80, .24); } else icon.toolbox(ctx, hx + sw, hy + 92, 1.2); }); } }
      });
    },
    out: { k: 'cut' },
  });
  return S;
};
