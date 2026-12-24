// Film 116 · Station 3: Level 4 (two clues, the two clocks HERO), channel calls, Level 5 (the first chat, a curve is not a kitchen),
// Level 6 (the skeptics' case). Rows 4.01–6.30.
import { W, H, C, rgba, mix, clamp, sm, eout, eio, qio, xout, back, sine, glide, prng, glow, addGlow, glowLine, pool, rr, poly, circle, fillC, capsule, line, text, cap, serif, withA, at, mixHex, lin, pr, env, drift } from '../engine.mjs';
import { robot, you, person, handGrip, gripperGrip, disc, wall, sky, lamp, steam, windowPane, counter, stove, pan, plate, cup, drawer, icon, insert } from '../lib/kit.mjs';
import { axis, marker, bracket, arrow, arcArrow, facade, plan, robotTop, route, card, sparks, spark, dust, rig, cam, serifMix, player } from '../lib/kit2.mjs';
import { camPath, kitchenA, kitchenB, handOpen, gripOpen, facadeGraph } from '../lib/sets.mjs';
import { HOUSE } from './s1.mjs';

const night = (ctx, top = '#0a0d2e', bottom = '#1b1a52') => wall(ctx, { top, bottom, floor: 2000 });
const SRC = {
  idc: 'IDC (VIA ROBOTICS & AUTOMATION NEWS) · HUMANOID SHIPMENTS JAN–JUN 2026',
  levine: 'SERGEY LEVINE · CO-FOUNDER, PHYSICAL INTELLIGENCE · 2026',
  pathak: 'DEEPAK PATHAK · CO-FOUNDER & CEO, SKILD AI · 2026',
  metr: 'METR · TIME HORIZONS · 2025 (CHATGPT LAUNCH 30 NOV 2022)',
  piblog: 'PHYSICAL INTELLIGENCE · π1 BLOG "PHYSICAL TASK HORIZON" · 2026',
  brooks: 'RODNEY BROOKS · CO-FOUNDER, iROBOT; CO-FOUNDER & CTO, ROBUST.AI · 2026',
  holson: 'BENJIE HOLSON · CREATOR OF THE "HUMANOID OLYMPICS", GENERAL ROBOTS · 2026',
  essay: 'RODNEY BROOKS · ESSAY "WHY TODAY\'S HUMANOIDS WON\'T LEARN DEXTERITY" · 2025',
  parada: 'CAROLINA PARADA · VP & HEAD OF ROBOTICS, GOOGLE DEEPMIND · 2026',
  score: 'RODNEY BROOKS · PREDICTIONS SCORECARD · 2026',
};
// a numbered cream clue card (1 / 2)
const clueCard = (ctx, x, y, w, h, rot, a, n, flip = 0) => { const sx = Math.cos(flip * Math.PI); if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(Math.max(.02, Math.abs(sx)), 1); card(ctx, 0, 0, w, h, rot, a, () => { if (sx > 0) serif(ctx, String(n), 0, 40, 1, { size: 150, align: 'center', color: '#26285c', glowA: 0 }); }, { seed: n + 20 }); ctx.restore(); };
// the three case cards (stones → cards): RELIABILITY · SPEED · WEIGHT
const CASE = ['RELIABILITY', 'SPEED', 'WEIGHT'];
function caseCards(ctx, t, { x = 960, y = 520, lit = [0, 0, 0], a = 1, up = 0, gap = 440, w = 380, h = 220 } = {}) {
  CASE.forEach((L, i) => { const cx = x + (i - 1) * gap, l = clamp(lit[i]); card(ctx, cx, y - up * 20, w, h, (i - 1) * .03 * (1 - up), a, () => { ctx.fillStyle = rgba(C.amber, .25 * l); ctx.fillRect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20); cap(ctx, L, 0, 12, 1, { size: Math.max(26, 32 * w / 380), color: l > .5 ? C.amberDeep : '#26285c', align: 'center' }); }, { seed: 30 + i }); if (l > 0) addGlow(ctx, cx, y - up * 20, w * .55, .25 * l, C.amber, C.amberLt); });
}

export default async (T, R) => {
  const S = [];
  // ================= 4.01–4.02 · two clues: two cream cards slide onto a dark table; card 1 flips into a factory exit =================
  S.push({
    id: '4.01', pre: (R, T) => R['4.01'] - T.MR(2),
    draw: (ctx, t, s) => {
      night(ctx, '#080a26', '#15143e');
      const r2 = s.r('4.02'), flip = pr(t, r2 + .1, .7, eio);
      cam(ctx, 960, 540, mix(1.0, 1.08, lin(s.a, s.b, t)), () => {
        ctx.fillStyle = '#121440'; ctx.fillRect(-400, 640, 2800, 600); pool(ctx, 960, 760, 700, 120, .5);
        lamp(ctx, 960, 60, 1.1, t, { poolY: 720, poolW: 1200 });
        clueCard(ctx, mix(-300, 700, pr(t, s.a, .7, eout)), 620, 380, 460, -.05, 1, 1, flip * .5);
        clueCard(ctx, mix(2200, 1220, pr(t, s.a + .25, .7, eout)), 630, 380, 460, .04, 1, 2);
        if (flip > .5) withA(ctx, (flip - .5) * 2, () => { ctx.save(); ctx.translate(700, 620); ctx.scale((flip - .5) * 2, 1); ctx.fillStyle = '#0e1034'; rr(ctx, -180, -220, 360, 440, 8); ctx.fill(); ctx.fillStyle = rgba(C.amber, .55); rr(ctx, -90, -60, 180, 240, 4); ctx.fill(); for (let k = 0; k < 2; k++) robot(ctx, -30 + k * 70 + ((t * 30) % 70), 180, .22, { sil: true, face: 1, legs: [Math.sin(t * 6 + k) * .3, .2, -Math.sin(t * 6 + k) * .3, .2], noShadow: true }); ctx.restore(); });
      });
    },
    out: { k: 'portal', lead: .5, dur: 1.0, win: [560, 380, 280, 400] },
  });

  // ================= 4.03–4.04 · one new humanoid roughly every ten minutes, day and night; more than five times a year earlier =================
  S.push({
    id: '4.03',
    draw: (ctx, t, s) => {
      const r4 = s.r('4.04'), rows = pr(t, r4 - .2, 1.0, eio);
      const dayU = (t - s.a) * .28, day = .5 + .5 * Math.sin(dayU * Math.PI * 2 - Math.PI / 2);
      sky(ctx, t, { top: mixHex('#04061a', '#22346f', day), bottom: mixHex('#1a184a', '#384a88', day), stars: (1 - day) * (1 - rows) });
      cam(ctx, 960, 540, mix(1.0, 1.02, lin(s.a, s.b, t)), () => {
        withA(ctx, 1 - rows, () => {
          // the factory: a long wall with lit windows at night and a big bright door
          ctx.fillStyle = '#10123a'; ctx.fillRect(-300, 300, 1060, 560); ctx.fillStyle = '#1b1d52'; ctx.fillRect(-300, 280, 1080, 26);
          for (let i = 0; i < 5; i++) { ctx.fillStyle = mixHex('#2a2c66', '#ffd9a0', (1 - day) * .8); ctx.fillRect(-140 + i * 150, 360, 90, 60); }
          ctx.fillStyle = rgba(C.gold, .85); rr(ctx, 520, 520, 200, 340, 4); ctx.fill(); addGlow(ctx, 620, 700, 260, .35, C.gold, C.goldCore);
          ctx.fillStyle = '#16184a'; ctx.fillRect(-300, 860, 2600, 300); line(ctx, -300, 860, 2400, 860, rgba(C.creamDk, .35), 2);
          // humanoids step out one by one (one every "10 minutes" of film time) and walk right
          const per = 1.15, el = t - s.a, n = Math.floor(el / per), pos = [];
          for (let k = 0; k < 8; k++) { const id = n - k; if (id < 0) continue; const age = el - id * per, x = 620 + age * 250; if (x > 2200) continue; pos.push(x);
            const a = clamp(age / .35); robot(ctx, x, 860, .48, { sil: true, face: 1, alpha: a, legs: [Math.sin(age * 6) * .32, .2, -Math.sin(age * 6) * .32, .2], near: [.15 * Math.sin(age * 6), .1, 0], far: [-.15 * Math.sin(age * 6), .1, 0] }); }
          // a bracket between the two newest walkers: 10 MIN
          if (pos.length >= 3) { const xa = pos[1], xb = pos[2]; bracket(ctx, xa, xb, 500, null, 1, { col: C.cream }); cap(ctx, '10 MIN', (xa + xb) / 2, 462, 1, { size: 26, align: 'center', color: C.cream }); }
          serifMix(ctx, '≈ 1 EVERY 10 MIN', 1340, 250, pr(t, s.a + 1.0, .6), { size: 96, align: 'center' });
          cap(ctx, 'DAY AND NIGHT · JAN–JUN 2026', 1340, 304, pr(t, s.a + 1.5, .5), { size: 26, align: 'center', color: C.cream });
        });
        // two rows: first half of 2025 sparse, first half of 2026 a crowd
        withA(ctx, rows, () => {
          cap(ctx, 'H1 2025', 120, 440, 1, { size: 30, color: C.muted }); cap(ctx, 'H1 2026', 120, 770, 1, { size: 30, color: C.cream });
          for (let k = 0; k < 9; k++) { const a = pr(t, r4 + .1 + k * .05, .3); if (a > 0) robot(ctx, 420 + k * 150, 480, .21, { sil: true, face: 1, noShadow: true, alpha: a }); }
          for (let k = 0; k < 46; k++) { const a = pr(t, r4 + .3 + k * .025, .25); if (a > 0) robot(ctx, 420 + k * 29, 810, .21, { sil: true, face: 1, noShadow: true, alpha: a }); }
          serifMix(ctx, '> 5×', 1840, 640, pr(t, r4 + 1.7, .5), { size: 120, align: 'right', color: C.cyanWhite });
        });
      });
      insert(ctx, t, s.a + .3, s.b + 1, SRC.idc);
    },
    out: { k: 'iris', lead: .45, dur: 1.0, c: [420 + 23 * 29, 760, 40] },
  });

  // ================= 4.05–4.08 · why so many bodies: every robot collects experience → one disc grows → it sends out more robots (a turning loop) =================
  S.push({
    id: '4.05',
    draw: (ctx, t, s) => {
      night(ctx, '#080a26', '#15143e');
      const r6 = s.r('4.06'), r7 = s.r('4.07'), r8 = s.r('4.08');
      const ring = pr(t, r8 + .3, 1.2, eio);
      cam(ctx, 960, 540, mix(1.0, .92, ring), () => {
        // the big disc at the top centre
        const bright = .25 + .75 * pr(t, r7, 1.6, eout);
        disc(ctx, 960, 260, 90 + 20 * pr(t, r7, 1.6, eout), { on: bright });
        // places out in the world (home, warehouse, street) with robots sending cyan dots up
        const places = [[380, 'home'], [960, 'warehouse'], [1540, 'street']];
        places.forEach(([x, k], i) => {
          const a = pr(t, r6 - .2 + i * .25, .5);
          withA(ctx, a, () => {
            ctx.fillStyle = '#16184a'; rr(ctx, x - 230, 580, 460, 300, 12); ctx.fill(); ctx.strokeStyle = rgba(C.creamDk, .4); ctx.lineWidth = 2; rr(ctx, x - 230, 580, 460, 300, 12); ctx.stroke();
            if (k === 'home') { icon.couch(ctx, x - 60, 840, .6); lamp(ctx, x + 120, 700, .4, t, { poolY: 860, poolW: 160 }); }
            if (k === 'warehouse') { for (let j = 0; j < 3; j++) { ctx.fillStyle = '#2a2c66'; ctx.fillRect(x - 200 + j * 150, 660, 110, 200); for (let q = 0; q < 3; q++) icon.crate(ctx, x - 145 + j * 150, 700 + q * 60, .5, j + q); } }
            if (k === 'street') { ctx.fillStyle = '#2a2c66'; ctx.fillRect(x - 230, 840, 460, 40); for (let j = 0; j < 3; j++) { ctx.fillStyle = '#20225a'; ctx.fillRect(x - 210 + j * 150, 640, 120, 200); } }
            robot(ctx, x + 40, 870, .3, { face: i % 2 ? -1 : 1, near: [1 + .3 * Math.sin(t * 2 + i), .5, 0], legs: [Math.sin(t * 3 + i) * .15, .1, -Math.sin(t * 3 + i) * .15, .1] });
          });
          // dots rise into the disc
          if (t > r6) for (let q = 0; q < 6; q++) { const u = ((t - r6) * .5 + q / 6 + i * .13) % 1, px = mix(x + 40, 960, eio(u)), py = mix(640, 300, eio(u)); fillC(ctx, px, py, 5, rgba(C.cyanWhite, .8 * (1 - u * .5) * a)); }
        });
        // empty discs above rows of bodies (4.05 opening)
        withA(ctx, 1 - pr(t, r6 - .3, .5), () => { for (let k = 0; k < 7; k++) { const x = 300 + k * 220; robot(ctx, x, 860, .3, { sil: true, face: 1, noShadow: true }); disc(ctx, x, 560, 30, { on: 0, ring: true }); } });
        // the loop: new robots fly out of the disc; a ring of arrows turns
        if (ring > 0) { for (let k = 0; k < 4; k++) arcArrow(ctx, 960, 560, 400, -Math.PI / 2 + k * Math.PI / 2 + t * .6, -Math.PI / 2 + k * Math.PI / 2 + t * .6 + 1.1 * ring, rgba(C.cyan, .8), 6, ring);
          cap(ctx, 'MORE ROBOTS → BETTER BRAIN → MORE ROBOTS', 960, 140, pr(t, r8 + .8, .5), { size: 26, align: 'center', color: C.cyanWhite }); }
      });
    },
    out: { k: 'iris', lead: .45, dur: 1.0, c: () => { const z = .92; return [960, 540 + (260 - 540) * z, 100]; } },
  });

  // ================= 4.09–4.13 · one brain for many bodies; what one learns, all can use; a second brain; two loops race; more loops =================
  S.push({
    id: '4.09',
    draw: (ctx, t, s) => {
      night(ctx, '#080a26', '#15143e');
      const r10 = s.r('4.10'), r11 = s.r('4.11'), r12 = s.r('4.12'), r13 = s.r('4.13');
      const two = glide(t, r11, 1.2, 2.0), race = pr(t, r12, .6), many = glide(t, r13, 1.0, 1.8);
      cam(ctx, mix(960, 1300, two), mix(540, 520, two), mix(1.0, .72, two) * mix(1, .8, many), () => {
        const brain = (bx, by, k, spin, A) => {
          const bodies = [[bx - 420, 'arm'], [bx - 140, 'humanoid'], [bx + 140, 'base'], [bx + 420, 'rig']];
          withA(ctx, A, () => {
            disc(ctx, bx, by, 80, { on: 1 });
            bodies.forEach(([x, kind], i) => {
              const y = by + 560; line(ctx, bx, by + 90, x, y - 230, rgba(C.cyan, .55), 2.5);
              if (kind === 'arm') { ctx.fillStyle = C.creamDk; rr(ctx, x - 60, y - 30, 120, 30, 6); ctx.fill(); capsule(ctx, x, y - 30, x + 40, y - 180, 16); ctx.fill(); capsule(ctx, x + 40, y - 180, x + 110, y - 150, 12); ctx.fill(); fillC(ctx, x + 40, y - 180, 12, C.joint); }
              if (kind === 'humanoid') robot(ctx, x, y, .36, { face: 1, near: [.6 + .2 * Math.sin(t * 2), .4, 0] });
              if (kind === 'base') { ctx.fillStyle = C.creamDk; rr(ctx, x - 80, y - 90, 160, 70, 14); ctx.fill(); fillC(ctx, x - 50, y - 18, 18, '#111232'); fillC(ctx, x + 50, y - 18, 18, '#111232'); capsule(ctx, x, y - 90, x, y - 200, 12); ctx.fill(); }
              if (kind === 'rig') { ctx.fillStyle = '#2a2c66'; ctx.fillRect(x - 100, y - 100, 200, 14); ctx.fillStyle = C.creamDk; for (const d of [-1, 1]) { capsule(ctx, x + d * 60, y - 100, x + d * 90, y - 200, 11); ctx.fill(); } }
            });
            if (spin > 0) arcArrow(ctx, bx, by + 300, 330, t * (k ? .9 : 1.6), t * (k ? .9 : 1.6) + 1.4, rgba(C.cyan, .7), 6, spin);
          });
          return bodies;
        };
        const B0 = brain(960, 200, 0, race, 1);
        // one body learns (amber spark) → up to the disc → down into all bodies
        const lu = (t - r10) / 2.4; if (lu > 0 && lu < 1.4) { const [x0] = B0[1]; spark(ctx, x0, 560 + 200 - 150, Math.min(1, lu * 3), { s: 1.2 }); if (lu > .3) { const u = clamp((lu - .3) / .4); fillC(ctx, mix(x0, 960, u), mix(600, 290, u), 8, C.amberLt); addGlow(ctx, mix(x0, 960, u), mix(600, 290, u), 30, .8, C.amber, C.amberLt); } if (lu > .7) B0.forEach(([x]) => { const u = clamp((lu - .7) / .5); fillC(ctx, mix(960, x, u), mix(290, 540, u), 7, C.amberLt); }); }
        if (two > 0) { brain(2100, 200, 1, race, two); cap(ctx, 'ANY ROBOT · ANY TASK · ONE BRAIN', 1530, 40, pr(t, r11 + .6, .5) * two, { size: 50, align: 'center', color: C.cyanWhite }); }
        // more loops start turning at once
        if (many > 0) for (let k = 0; k < 5; k++) withA(ctx, many * .7, () => { const x = 300 + k * 520, y = 1180; disc(ctx, x, y, 50, { on: .8 }); arcArrow(ctx, x, y, 110, t * (1 + k * .3), t * (1 + k * .3) + 1.6, rgba(C.cyan, .6), 5, 1); });
      });
      insert(ctx, t, s.a + .3, r11 - .1, SRC.levine);
      insert(ctx, t, r11 + .2, r12, SRC.pathak);
    },
    // carrier: the row of learning loops opens into the worktop of the hero clock
    out: { k: 'seam', lead: .45, dur: 1.0, yA: 940, yB: 600 },
  });

  // ================= 4.14–4.22 · HERO: the other clock. Desk worktop (chatbots) above the kitchen worktop (robots), one linear seconds axis =================
  S.push({
    id: '4.14',
    draw: (ctx, t, s) => {
      night(ctx, '#080a26', '#17164a');
      const r15 = s.r('4.15'), r16 = s.r('4.16'), r17 = s.r('4.17'), r18 = s.r('4.18'), r19 = s.r('4.19'), r20 = s.r('4.20'), r21 = s.r('4.21'), r22 = s.r('4.22');
      // semantic zoom of the shared seconds axis: a 60 s window; out to 480 s for π1; back to 60 s for the wow; out again for ≈10×
      const zo1 = pr(t, r19 + .1, 1.4, qio), back1 = pr(t, r21 - .1, 1.2, qio), zo2 = pr(t, r22 + .1, 1.2, qio);
      const s1 = t < r21 - .1 ? mix(60, 480, zo1) : t < r22 + .1 ? mix(480, 60, back1) : mix(60, 480, zo2);
      const wide = clamp((s1 - 60) / 200);
      const flip = pr(t, s.a + .1, .8, eio), deskIn = pr(t, s.a + .55, .9, eout), ctrIn = pr(t, r16 + .2, 1.4, eio);
      const yD = mix(560, 300, ctrIn), yC = mix(1400, 650, ctrIn), X0 = 300, X1 = 1780;
      const camZ = mix(1.08, 1.0, ctrIn) * (1 + .04 * pr(t, r21 + .5, 1.0, eout) * (1 - pr(t, r22, .8, eio)));
      if (flip < 1) clueCard(ctx, 960, 540, 380, 460, 0, 1 - pr(t, s.a + .6, .4), 2, flip * .5);
      cam(ctx, mix(700, 960, ctrIn), mix(520, 540, ctrIn), camZ * mix(1.4, 1, ctrIn), () => {
        // --- the desk (chatbot clock); legs and the person fade as it becomes the upper chart strip
        withA(ctx, deskIn, () => {
          const legA = 1 - ctrIn;
          if (legA > 0) withA(ctx, legA, () => { lamp(ctx, 300, yD - 330, .8, t, { poolY: yD - 20, poolW: 820 }); ctx.fillStyle = '#1a1c4e'; for (const lx of [X0 + 30, X1 - 50]) ctx.fillRect(lx, yD + 44, 16, 64); line(ctx, -300, yD + 108, 2300, yD + 108, rgba(C.creamDk, .25), 2); });
          const pRun = pr(t, r15 + .5, 2.2, eio), bRun = pr(t, r15 + 3.4, 1.6, eio), dem = env(t, r15, r16 + .5, .4, .5);
          if (dem > 0) withA(ctx, dem * (1 - .8 * bRun), () => {   // chair + a person seated at the desk
            ctx.fillStyle = '#23255e'; ctx.fillRect(70, yD + 38, 96, 10); ctx.fillRect(76, yD + 48, 8, 60); ctx.fillRect(152, yD + 48, 8, 60); ctx.fillRect(66, yD - 64, 10, 112);
            person(ctx, 104, yD + 80, 1.6, { pose: 'sit', face: 1, col: C.silLt, rimCol: C.amberLt, arms: [[1.35, .35], [1.15, .45]] });
          });
          const X = axis(ctx, { x0: X0, x1: X1, y: yD, s0: 0, s1, fill: t > r17 ? mix(0, 36, pr(t, r17 + .3, 1.6, eout)) : 0, top: '#2f2f6a', edge: '#55528e', face: '#17184a', faceH: 40, tickA: ctrIn * (1 - wide), labY: 38 });
          icon.monitor(ctx, 226, yD - 30, .95, .45 + .55 * Math.max(pRun > 0 ? .6 : 0, bRun));
          if (dem > 0) withA(ctx, dem, () => {
            const xe = X(24), xa = mix(X(0), xe, pRun), xb = mix(X(0), xe, bRun);
            if (pRun > 0) glowLine(ctx, [[X(0), yD + 13], [xa, yD + 13]], 1, { color: C.amber, width: 5, glowW: 22, head: pRun < 1 });
            if (bRun > 0) { disc(ctx, 226, yD - 210, 40, { on: bRun }); glowLine(ctx, [[X(0), yD + 13], [xb, yD + 13]], 1, { color: C.cyan, width: 5, glowW: 22, head: bRun < 1 }); }
            line(ctx, xe, yD - 60, xe, yD + 2, rgba(C.cream, .55), 2, Math.max(pRun, bRun));
            cap(ctx, 'TIME A PERSON NEEDS', xe, yD - 76, pRun * (1 - pr(t, r15 + 3.3, .3)), { size: 26, color: C.amberLt, align: 'center' });
            cap(ctx, 'CHATBOT, ALONE', xe, yD - 76, pr(t, r15 + 3.7, .4), { size: 26, color: C.cyanWhite, align: 'center' });
          });
          marker(ctx, X(36), yD, 'CHATGPT LAUNCH · 30 NOV 2022', '≈ 36 SEC', pr(t, r17 + 1.6, .5), { h: 80, size: mix(64, 44, wide), align: 'left', dx: 14 });
          const dt = env(t, r20 - .1, r21 + .2, .4, .4);
          if (dt > 0) withA(ctx, dt, () => { icon.brackets(ctx, 1150, yD - 64, 1.3); cap(ctx, 'CODE', 1196, yD - 54, 1, { size: 26, color: C.cyanWhite }); });
        });
        // --- the kitchen counter (robot clock) slides in under the desk
        if (ctrIn > 0) {
          robot(ctx, 170, yC + 150, .55, { face: 1, near: [1.0 + .15 * Math.sin(t * 2), .9, 0], far: [.8, 1.0, 0], noShadow: true });
          const fill = t < r18 ? 0 : t < r19 ? mix(0, 39, pr(t, r18 + .1, 1.0, eout)) : mix(39, 413, zo1);
          const X = axis(ctx, { x0: X0, x1: X1, y: yC, s0: 0, s1, fill, cab: true, faceH: 210, tickA: 1, labY: 62 });
          const Xd = (sec) => X0 + sec / s1 * (X1 - X0);
          marker(ctx, X(39), yC, 'APR 2026', '≈ 40 SEC', pr(t, r18 + .9, .5), { h: 150, size: mix(64, 44, wide), align: 'left', dx: 14 });
          const backA = t > r21 - .2 && t < r22 + .1 ? 1 - back1 : 1;
          if (t > r19) marker(ctx, X(413), yC, 'π1 · DEC 2026', '≈ 7 MIN', pr(t, r19 + 1.3, .5) * backA, { h: 190, size: 84 });
          // 4.20: code on the desk, laundry on the counter, two different tests
          const dt = env(t, r20 - .1, r21 + .2, .4, .4);
          if (dt > 0) withA(ctx, dt, () => { icon.basket(ctx, 1150, yC - 30, 1.0); cap(ctx, 'LAUNDRY', 1214, yC - 54, 1, { size: 26 });
            line(ctx, 160, 540, 740, 540, rgba(C.cream, .6), 2.5, 1, [14, 12]); line(ctx, 1180, 540, 1820, 540, rgba(C.cream, .6), 2.5, 1, [14, 12]); cap(ctx, 'DIFFERENT TESTS', 960, 550, 1, { size: 28, align: 'center' }); });
          // the wow: from the desk's 36 s a cream line drops onto the counter, right beside the 40 s mark
          const wl = pr(t, r21 + .6, .8, eout), wa = 1 - pr(t, r22 + .1, .5);
          if (wl > 0 && wa > 0) withA(ctx, wa, () => { const xm = Xd(36); glowLine(ctx, [[xm, yD + 13], [xm, mix(yD + 13, yC + 13, wl)]], 1, { color: C.cream, width: 4, glowW: 22, head: wl < 1 }); if (wl >= 1) addGlow(ctx, xm, yC + 13, 50, .8, C.cream, C.cyanWhite);
            serif(ctx, 'THE DAY CHATGPT ARRIVED', xm - 28, 588, pr(t, r21 + 1.3, .5), { size: 56, align: 'right' }); });
          // ≈ 10×: pi one is already well past it
          if (t > r22) { const ba = pr(t, r22 + 1.1, .6); bracket(ctx, X(39), X(413), 606, null, ba); serifMix(ctx, '≈ 10×', (X(39) + X(413)) / 2, 556, pr(t, r22 + 1.3, .5), { size: 80, align: 'center', color: C.cyanWhite }); addGlow(ctx, X(413), yC + 13, 60 + 10 * Math.sin((t - r22) * 4), .6 * ba); }
        }
      });
      insert(ctx, t, r15 + .2, r18, SRC.metr);
      insert(ctx, t, r18 + .2, s.b + 1, SRC.piblog);
    },
    // carrier: the whole chart collapses into the counter's front edge, which becomes the horizon of the next shot
    out: { k: 'fn', lead: .5, dur: 1.1, fn: (ctx, u, dA, dB) => { const e = qio(u); dB(ctx); const yl = mix(650, 700, e), up = mix(650, 0, e), dn = mix(430, 0, e); if (up + dn > 1) { ctx.save(); ctx.beginPath(); ctx.rect(0, yl - up, W, up + dn); ctx.clip(); ctx.translate(0, yl - 650); dA(ctx); ctx.restore(); } line(ctx, 0, yl, W, yl, rgba(C.cream, .9 * Math.sin(Math.PI * u)), 3); } },
  });

  // ================= 4.23–4.26 · channel call: the worktop becomes a horizon, a huge cyan ring rises; pairs of hands rise; you look up, lift a hand =================
  S.push({
    id: '4.23',
    draw: (ctx, t, s) => {
      sky(ctx, t, { top: '#04061a', bottom: '#1c1a4e', stars: 1, dawn: .4 });
      const r24 = s.r('4.24'), r25 = s.r('4.25'), r26 = s.r('4.26'), rise = pr(t, s.a + .3, 3.0, eio), bright = pr(t, r26 + .4, .8, eout);
      cam(ctx, 960, mix(560, 520, rise), mix(1.0, 1.06, lin(s.a, s.b, t)), () => {
        // the huge mind disc rises like a sun over the worktop horizon (the film's own cyan disc, not a ring)
        const ry = mix(1060, 640, rise), rr0 = 300;
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; addGlow(ctx, 960, ry, rr0 * 1.6, .2 + .25 * bright); ctx.restore();
        disc(ctx, 960, ry, rr0, { on: .55 + .45 * bright });
        // the horizon (the worktop line)
        ctx.fillStyle = '#080a22'; ctx.fillRect(-400, 700, 2800, 600); line(ctx, -400, 700, 2400, 700, rgba(C.cream, .8), 3);
        // many pairs of amber hands rise along the horizon
        for (let k = 0; k < 10; k++) { const x = 130 + k * 184 + (k >= 5 ? 40 : -40), up = pr(t, r24 + Math.abs(k - 4.5) * .14, .7, back); if (up <= 0) continue; handOpen(ctx, x - 24, 726 - up * 70, .28, -.15, { spread: .8 }); handOpen(ctx, x + 24, 726 - up * 70, .28, .15, { spread: .8, flip: true }); }
        // you in front, looking up; you lift a hand
        you(ctx, 960, 930, 2.2, { pose: t > r26 ? 'reach' : 'look', face: 1, look: -.55, alpha: pr(t, r25 - .3, .6), arms: t > r26 ? [[mix(.1, 2.6, pr(t, r26, .8, eio)), .1], [-.1, .05]] : undefined });
      });
    },
    out: { k: 'pull', lead: .5, dur: 1.0, win: [760, 330, 400, 300] },
  });

  // ================= 4.27–4.29 · the waitlist: a drawing desk with sketches of this film's robot and worktop; the sketched arm moves; a pinned note =================
  S.push({
    id: '4.27',
    draw: (ctx, t, s) => {
      night(ctx, '#0b0f30', '#1d1b55');
      const r28 = s.r('4.28'), r29 = s.r('4.29');
      cam(ctx, 960, 540, mix(1.0, 1.08, lin(s.a, s.b, t)), () => {
        lamp(ctx, 760, 60, 1, t, { poolY: 760, poolW: 1100 });
        ctx.fillStyle = '#20225a'; ctx.fillRect(-300, 760, 2600, 400);
        card(ctx, 760, 560, 900, 560, -.02, 1, () => {
          ctx.globalAlpha *= .55; robot(ctx, -200, 230, .55, { face: 1, near: [.9 + .35 * Math.sin((t - r28) * 1.6) * (t > r28 ? 1 : 0), .5, 0], far: [.5, .5, 0], noShadow: true, alpha: 1 });
          ctx.globalAlpha = .7; line(ctx, 40, 120, 380, 120, '#26285c', 4); for (let k = 0; k < 6; k++) line(ctx, 60 + k * 60, 130, 60 + k * 60, 146, '#26285c', 2);
        }, { seed: 14 });
        // the pinned note on the board
        const pin = pr(t, r29, .5, back);
        withA(ctx, pin, () => { card(ctx, 1500, 380 - (1 - pin) * 40, 280, 220, .05, 1, () => { for (let k = 0; k < 4; k++) line(ctx, -100, -50 + k * 32, 100 - (k % 2) * 40, -50 + k * 32, rgba('#26285c', .6), 3); }, { seed: 15 }); fillC(ctx, 1500, 290, 12, C.amber); });
      });
    },
    out: { k: 'portal', lead: .5, dur: 1.0, win: [1340, 250, 320, 260] },
  });

  // ================= 5.01–5.06 · your first chat: laughed, uneasy; it made things up, lost the thread; and still changed what you expected =================
  S.push({
    id: '5.01',
    draw: (ctx, t, s) => {
      const r2 = s.r('5.02'), r3 = s.r('5.03'), r4 = s.r('5.04'), r5 = s.r('5.05'), r6 = s.r('5.06');
      const zin = pr(t, r4 - .3, 1.2, eio), zout = pr(t, r6 - .2, 1.0, eio);
      const c = { cx: mix(mix(960, 1160, zin), 1060, zout), cy: mix(mix(560, 560, zin), 560, zout), z: mix(mix(1.0, 2.6, zin), 1.25, zout) };
      cam(ctx, c.cx, c.cy, c.z, () => {
        wall(ctx, { top: '#0a0d2e', bottom: '#1b1a52', floor: 900, floorCol: '#0b0c27' });
        windowPane(ctx, 300, 200, 260, 300, t, { moon: true });
        // table + laptop; you sitting at it
        ctx.fillStyle = '#2a2c66'; ctx.fillRect(700, 660, 900, 18); ctx.fillStyle = '#1c1e52'; ctx.fillRect(760, 678, 26, 230); ctx.fillRect(1514, 678, 26, 230);
        const warm = env(t, r2, r3 + .3, .3, .5), cool = pr(t, r3, .8);
        const bounce = t > r2 && t < r3 ? Math.abs(Math.sin((t - r2) * 9)) * 6 : 0, lean = pr(t, r3, .6, eio);
        you(ctx, 940 - lean * 30, 900 - bounce, 2.2, { pose: 'sit', face: 1, arms: [[1.3 - lean * .3, .7], [1.2 - lean * .3, .8]], look: -.1 - lean * .2 });
        const sx = 1160, sy = 660;
        icon.laptop(ctx, sx, sy, 1.5, 1);
        const gcol = warm > 0 ? mixHex(C.cyanWhite, C.amberLt, warm) : mixHex(C.cyanWhite, '#9ab8e8', cool);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; addGlow(ctx, sx, sy - 80, 320, .35 + .15 * Math.sin(t * 11) * warm, gcol, gcol); ctx.restore();
        // on the screen (a 180×120 px area around sx, sy-80): text lines; a crooked squiggle; a long line knots
        ctx.save(); ctx.beginPath(); ctx.rect(sx - 88, sy - 138, 176, 116); ctx.clip();
        for (let k = 0; k < 6; k++) { const y = sy - 126 + k * 18, w = [150, 120, 160, 90, 140, 110][k]; const cr = k === 2 && t > r4 + .3; if (cr) { ctx.strokeStyle = C.amberDk; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 20; i++) { const x = sx - 80 + i * w / 20; ctx.lineTo(x, y + Math.sin(i * 1.7 + t * 4) * 4 * pr(t, r4 + .3, .6)); } ctx.stroke(); } else line(ctx, sx - 80, y, sx - 80 + w, y, rgba('#26285c', .85), 4); }
        if (t > r5) { const u = pr(t, r5, 1.4, eio); ctx.strokeStyle = '#26285c'; ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i <= 50; i++) { const v = i / 50, x = sx - 80 + v * 160, ang = v * Math.PI * 4 * u; ctx.lineTo(x + Math.sin(ang) * 14 * u * Math.sin(Math.PI * v), sy - 30 + (Math.cos(ang) - 1) * 10 * u * Math.sin(Math.PI * v)); } ctx.stroke(); }
        ctx.restore();
        // the old beige computer with one blinking cursor dims away while the laptop answers in flowing lines
        if (t > r6 - .3) { const dim = pr(t, r6 + .6, 1.6), inA = pr(t, r6 - .3, .5, sine); withA(ctx, (1 - dim * .85) * inA, () => { ctx.translate(0, (1 - inA) * 26); ctx.fillStyle = C.creamDk;   /* v2: slides/fades in (popped in at full alpha, 531.0 s) */ rr(ctx, 1330, 520, 200, 150, 10); ctx.fill(); ctx.fillStyle = '#141530'; rr(ctx, 1346, 536, 168, 108, 6); ctx.fill(); if (Math.sin(t * 8) > 0) { ctx.fillStyle = C.cyanDim; ctx.fillRect(1362, 610, 14, 22); } ctx.fillStyle = C.creamSh; rr(ctx, 1320, 670, 220, 20, 6); ctx.fill(); });
          for (let k = 0; k < 5; k++) { const u = clamp((t - r6 - .4 - k * .3) / .5); if (u > 0) line(ctx, sx - 80, sy - 120 + k * 20, sx - 80 + 150 * u * [1, .8, .95, .7, .9][k], sy - 120 + k * 20, rgba(C.cyanDeep, .9), 4); } }
      });
    },
    out: { k: 'pull', lead: .5, dur: 1.0, win: [742, 400, 62, 56] },
  });

  // ================= 5.07–5.11 · what came next: windows light one after another (emails, code, homework); a toy became something people work beside =================
  S.push({
    id: '5.07',
    draw: (ctx, t, s) => {
      sky(ctx, t, { top: '#05071c', bottom: '#1b1a4e', stars: .7 });
      const r8 = s.r('5.08'), r9 = s.r('5.09'), r10 = s.r('5.10'), r11 = s.r('5.11'), grow = glide(t, r11 + .3, 1.6, 3.0);   // v2: 1.5x zoom as a glide (541 s flags)
      const kind = (t) => (t < r9 ? 0 : t < r10 ? 1 : 2);
      cam(ctx, mix(960, 1060, grow), mix(520, 470, grow), mix(1.0, 1.5, grow), () => {
        ctx.fillStyle = '#0a0b24'; ctx.fillRect(-500, 790, 3000, 600);
        facadeGraph(ctx, t, (i, j) => (i === 5 && j === 1 ? 1 : pr(t, s.a + .2 + ((i * 7 + j * 3) % 23) * .12, .3)), 1, { content: (c, x, y, w, h, i, j, u) => { if (t < r8) return; const k = (i + j) % 3 === 0 ? kind(t) : (i + j) % 3 === 1 ? Math.min(kind(t), 1) : 0; withA(c, u * pr(t, r8 + ((i + j) % 5) * .1, .3), () => { if (k === 0) icon.envelope(c, x + w / 2, y + h / 2, .7); else if (k === 1) icon.brackets(c, x + w / 2, y + h / 2, .7); else icon.notebook(c, x + w / 2, y + h / 2, .55); }); } });
        // one window grows: a toy box turns into a desk where people work beside a glowing disc
        if (grow > 0) { const [wx, wy] = [300 + 22 + 9 * 84, 790 - 558 + 40 + 26 + 2 * 82], W2 = mix(62, 520, grow), H2 = mix(56, 380, grow), cx = wx + 31, cy = wy + 28;
          ctx.fillStyle = '#ffd9a0'; ctx.fillRect(cx - W2 / 2, cy - H2 / 2, W2, H2); ctx.save(); ctx.beginPath(); ctx.rect(cx - W2 / 2, cy - H2 / 2, W2, H2); ctx.clip(); ctx.translate(cx, cy); ctx.scale(W2 / 520, H2 / 380);
          ctx.fillStyle = '#26285e'; ctx.fillRect(-260, 60, 520, 140); const toy = 1 - pr(t, r11 + 1.4, .8);
          withA(ctx, toy, () => icon.box(ctx, 0, 60, 1.6));
          withA(ctx, 1 - toy, () => { ctx.fillStyle = '#3a3c80'; ctx.fillRect(-220, 40, 440, 16); person(ctx, -120, 190, .9, { pose: 'work', face: 1, col: C.sil }); person(ctx, 140, 190, .9, { pose: 'work', face: -1, col: C.sil }); disc(ctx, 10, -60, 40, { on: 1 }); icon.laptop(ctx, -60, 40, .6, 1); icon.laptop(ctx, 80, 40, .6, 1); });
          ctx.restore(); }
      });
    },
    out: { k: 'portal', lead: .5, dur: 1.0, win: [1120, 220, 420, 320] },
  });

  // ================= 5.12 · LEITBILD 2: the robot at the stove, the laptop glow on the table beside it: that first chat, for bodies =================
  S.push({
    id: '5.12',
    draw: (ctx, t, s) => {
      // v2: camera starts higher (cy 560 -> 505) so the giant robot's head stays in frame during the push-out (was cut at the top)
      const c = camPath(t, [[s.a, { cx: 980, cy: 505, z: 1.12 }], [s.b, { cx: 900, cy: 520, z: 1.0 }]]);
      cam(ctx, c.cx, c.cy, c.z, () => {
        kitchenA(ctx, t, { stir: 1, youX: 2100, robotS: 1.22, armDrop: .3, panGlow: 1 });   // v2: same giant robot + pan glow as the opening (callback)
        // the table with the open laptop beside the robot
        ctx.fillStyle = '#2a2c66'; ctx.fillRect(1560, 700, 340, 16); ctx.fillStyle = '#1c1e52'; ctx.fillRect(1580, 716, 20, 190); ctx.fillRect(1860, 716, 20, 190);
        icon.laptop(ctx, 1720, 700, 1.1, 1);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; addGlow(ctx, 1720, 640, 260, .3); ctx.restore();
      });
    },
    out: { k: 'pull', lead: .5, dur: 1.0, win: [520, 600, 200, 140] },
  });

  // ================= 5.13–5.14 · in the labs the nothing, nothing part is over (a lab building at the flat part's end); but a curve is not a kitchen =================
  S.push({
    id: '5.13',
    draw: (ctx, t, s) => {
      sky(ctx, t, { top: '#05071c', bottom: '#1b1a4e', stars: .8 });
      const r14 = s.r('5.14'), bend = pr(t, r14 + .2, 1.4, eio);
      cam(ctx, 960, mix(520, 560, bend), 1.0, () => {
        ctx.fillStyle = '#0a0b24'; ctx.fillRect(-500, 790, 3000, 600);
        withA(ctx, 1 - bend, () => {
          const F = facadeGraph(ctx, t, (i, j) => (i < 2 ? .9 : 0), 0);
          // the lab building, lit, at the end of the flat part, with a marker
          ctx.fillStyle = '#1b1d52'; ctx.fillRect(110, 520, 160, 270); for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) { ctx.fillStyle = rgba(C.cyanWhite, .7); ctx.fillRect(130 + i * 70, 540 + j * 60, 50, 36); }
          cap(ctx, 'LABS', 190, 500, 1, { size: 26, align: 'center', color: C.cyanWhite });
          const [mx, my] = F.curve(.62); line(ctx, mx, my, mx, 420, rgba(C.cream, .7), 2.5, pr(t, s.a + .6, .5), [8, 8]); cap(ctx, '“NOTHING, NOTHING” · OVER', mx, 400, pr(t, s.a + .9, .5), { size: 26, align: 'center' });
        });
        // the curve bends down into the counter edge
        const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60, k = 1 / (1 + Math.exp(-(u - .78) * 22)); pts.push([300 + u * 1282, mix(840 - k * 120, 640, bend)]); }
        glowLine(ctx, pts, 1, { color: C.cream, width: mix(3, 6, bend), glowW: 16, head: false });
        if (bend > .3) withA(ctx, (bend - .3) / .7, () => counter(ctx, 300, 1582, 640, { floor: 900 }));
        cap(ctx, 'A CURVE IS NOT A KITCHEN', 960, 300, pr(t, r14 + 1.0, .5), { size: 34, align: 'center' });
      });
    },
    // carrier: the worktop edge becomes the line of the chatbot's sentence
    out: { k: 'seam', lead: .45, dur: 1.0, yA: 600, yB: 520 },
  });

  // ================= 5.15–5.16 · a chatbot slips: a bad sentence (harmless); a robot slips: the plate hits the floor =================
  S.push({
    id: '5.15',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const r16 = s.r('5.16'), sw = glide(t, r16 - .2, .8, 2.0);
      cam(ctx, mix(960, 2900, sw), 540, 1, () => {
        // a sentence line with one crooked word
        for (let k = 0; k < 7; k++) { const x = 380 + k * 170, w = [120, 90, 140, 110, 150, 80, 120][k]; if (k === 4) { ctx.save(); ctx.translate(x + w / 2, 520); ctx.rotate(.18 * Math.sin(t * 2)); ctx.fillStyle = C.amberDk; rr(ctx, -w / 2, -14, w, 28, 8); ctx.fill(); ctx.restore(); } else { ctx.fillStyle = rgba(C.cream, .8); rr(ctx, x, 506, w, 28, 8); ctx.fill(); } }
        cap(ctx, 'HARMLESS', 960, 640, pr(t, s.a + .8, .5), { size: 30, align: 'center', color: C.muted });
        // the plate slips from the gripper, falls, shatters
        const ox = 2880, tHit = s.w('floor', 0, r16 + 1.6), slip = tHit - .7, fall = clamp((t - slip - .2) / .5), hit = t > slip + .7;
        ctx.fillStyle = '#20225a'; ctx.fillRect(ox - 960, 760, 1920, 400); line(ctx, ox - 960, 760, ox + 960, 760, rgba(C.creamDk, .4), 2);
        gripperGrip(ctx, ox - 60, 300, .7, { close: t < slip ? 1 : .2, rot: -.1 });
        if (!hit) plate(ctx, ox - 70, mix(400, 740, fall * fall), 2.4, { rot: fall * 1.2 });
        else { const u = clamp((t - slip - .7) / .6), r = prng(3); for (let k = 0; k < 9; k++) { const ang = -Math.PI * (.1 + .8 * r()), v = 200 + r() * 260, px = ox - 70 + Math.cos(ang) * v * u, py = 750 + Math.sin(ang) * v * u * (1 - u) * 1.6; ctx.fillStyle = C.cream; at(ctx, px, Math.min(py, 756), 1, u * 6 + k, () => { poly(ctx, [[-14, -6], [16, -4], [6, 8]]); ctx.fill(); }); } sparks(ctx, ox - 70, 750, t - slip - .7, { n: 14, col: C.cream, speed: 300, life: .5 }); }
      });
    },
    // carrier: the floor where the plate broke splits open: the gap
    out: { k: 'seam', lead: .45, dur: 1.0, yA: 790, yB: 790 },
  });

  // ================= 5.17 · what stands between that curve and your home? a gap with three blank stones =================
  S.push({
    id: '5.17',
    draw: (ctx, t, s) => {
      sky(ctx, t, { top: '#05071c', bottom: '#1b1a4e', stars: .6 });
      cam(ctx, 960, 540, mix(1.0, 1.06, lin(s.a, s.b, t)), () => {
        ctx.fillStyle = '#0a0b24'; ctx.fillRect(-500, 760, 3000, 600);
        const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, k = 1 / (1 + Math.exp(-(u - .7) * 12)); pts.push([80 + u * 520, 740 - k * 360]); }
        glowLine(ctx, pts, 1, { color: C.cream, width: 4, glowW: 18, head: true });
        // your home on the right (warm window)
        ctx.fillStyle = '#1b1d52'; poly(ctx, [[1420, 760], [1420, 480], [1600, 360], [1780, 480], [1780, 760]]); ctx.fill(); ctx.fillStyle = rgba(C.gold, .9); ctx.fillRect(1540, 520, 120, 100); addGlow(ctx, 1600, 570, 140, .5, C.amber, C.amberLt);
        // three blank stones in the gap
        for (let k = 0; k < 3; k++) { const a = pr(t, s.a + .5 + k * .35, .5, back), x = 820 + k * 200; ctx.fillStyle = '#3a3c80'; at(ctx, x, 760 - 10 * a, a, 0, () => { poly(ctx, [[-70, 0], [-56, -60], [10, -80], [66, -50], [74, 0]]); ctx.fill(); ctx.fillStyle = rgba(C.cream, .15); poly(ctx, [[-56, -60], [10, -80], [20, -60], [-40, -44]]); ctx.fill(); }); }
      });
    },
    out: { k: 'cut' },
  });

  // ================= 6.01 · hype rose and crashed more than once: a decade line, three spotlights switch on over robots and die =================
  S.push({
    id: '6.01', pre: (R, T) => R['6.01'] - T.MR(3),
    draw: (ctx, t, s) => {
      night(ctx, '#05071c', '#120f3a');
      cam(ctx, 960, 540, mix(1.0, 1.05, lin(s.a, s.b, t)), () => {
        ctx.fillStyle = '#0d0f30'; ctx.fillRect(-400, 760, 2800, 600); line(ctx, 100, 780, 1820, 780, rgba(C.cream, .6), 3);
        ['1980', '1990', '2000', '2010', '2020'].forEach((y, i) => { const x = 220 + i * 370; line(ctx, x, 770, x, 792, rgba(C.cream, .6), 2); cap(ctx, y, x, 830, 1, { size: 26, color: C.muted, align: 'center' }); });
        for (let k = 0; k < 3; k++) { const x = 400 + k * 560, t0 = s.a + .3 + k * 1.75, on = env(t, t0, t0 + 2.0, .25, .7);
          ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, rgba(C.gold, .05 * on)); g.addColorStop(1, rgba(C.gold, .3 * on)); poly(ctx, [[x - 40, -100], [x + 40, -100], [x + 200, 760], [x - 200, 760]]); ctx.fillStyle = g; ctx.fill(); ctx.restore();
          pool(ctx, x, 766, 220, 30, on, C.gold); robot(ctx, x, 770, .45, { sil: true, face: 1, near: [1.2 + .6 * on, .2, 0], alpha: .4 + .6 * on, eye: on }); }
      });
      insert(ctx, t, s.a + .3, s.b + 1, SRC.brooks);
    },
    out: { k: 'fn', lead: .45, dur: .9, fn: (ctx, u, dA, dB) => { dA(ctx); const e = qio(u); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H * e); ctx.clip(); dB(ctx); ctx.restore(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(C.amberLt, .4 * Math.sin(Math.PI * u)); ctx.fillRect(0, H * e - 3, W, 6); ctx.restore(); } },
  });

  // ================= 6.02–6.03 · the case: three cards RELIABILITY · SPEED · WEIGHT; a video only has to get it right once (1×) =================
  S.push({
    id: '6.02',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const r3 = s.r('6.03'), vid = pr(t, r3 - .1, .9, eio);
      cam(ctx, 960, 540, mix(1.04, 1.0, lin(s.a, s.b, t)), () => {
        caseCards(ctx, t, { y: mix(500, 190, vid), lit: [pr(t, s.a + .8, .5), 0, 0], a: pr(t, s.a, .5), w: mix(380, 300, vid), h: mix(220, 150, vid), gap: mix(440, 340, vid) });
        // a video frame: one successful cup stack, played once
        withA(ctx, vid, () => {
          player(ctx, 560, 320, 800, 450, t, { prog: lin(r3, s.b, t) });
          lamp(ctx, 960, 330, .5, t, { poolY: 690, poolW: 420 }); ctx.fillStyle = '#2a2c66'; ctx.fillRect(700, 690, 520, 10);
          const st = pr(t, r3 + .6, .7, back); for (let k = 0; k < 3; k++) cup(ctx, 900 + k * 60, 690, 1.0, {}); cup(ctx, 930, mix(560, 632, st), 1.0, { a: st }); cup(ctx, 990, mix(560, 632, st), 1.0, { a: st });
          serifMix(ctx, '1×', 1420, 600, pr(t, r3 + 1.0, .5), { size: 130, align: 'left', color: C.amberLt });
        });
      });
    },
    // carrier: through the video frame into a real home (a video is right once, a home needs every day)
    out: { k: 'portal', lead: .5, dur: 1.1, win: [560, 320, 800, 450] },
  });

  // ================= 6.04 · a robot you buy: right every day, children and pets underfoot (days and nights cycle) =================
  S.push({
    id: '6.04',
    draw: (ctx, t, s) => {
      const d = (t - s.a) * .5, day = .5 + .5 * Math.sin(d * Math.PI * 2);
      cam(ctx, 960, 540, 1.04, () => {
        wall(ctx, { top: mixHex('#0a0d2e', '#2a3a7a', day), bottom: mixHex('#1b1a52', '#3a4a8a', day), floor: 880, floorCol: '#0b0c27' });
        windowPane(ctx, 1300, 180, 360, 300, t, { moon: day < .5, lit: day * .6 });
        counter(ctx, 200, 1200, 640, { floor: 880 });
        robot(ctx, 700, 880, .9, { face: 1, near: [1.3 + .2 * Math.sin(t * 2), .5, 0], far: [1, .6, 0], grip: .5 });
        const kx = 700 + Math.sin(t * 1.3) * 380, dx = 700 + Math.sin(t * 1.9 + 1) * 440;
        person(ctx, kx, 880, .85, { pose: 'walk', ph: t * 9, face: Math.cos(t * 1.3) > 0 ? 1 : -1, col: C.silLt, rimCol: C.amberLt });
        icon.dog(ctx, dx, 880, 1.1, t * 9);
        cap(ctx, 'EVERY DAY', 1480, 560, 1, { size: 32, align: 'center' }); cap(ctx, `DAY ${1 + Math.floor(d)}`, 1480, 610, 1, { size: 26, align: 'center', color: C.muted });
      });
    },
    // carrier: the worktop runs on as the row of test cups
    out: { k: 'seam', lead: .45, dur: 1.0, yA: 595, yB: 590 },
  });

  // ================= 6.05–6.06 · π1 isn't there yet: a reliability bar short of EVERY DAY; test cups, many tip over =================
  S.push({
    id: '6.05',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const r6 = s.r('6.06');
      cam(ctx, 960, 540, 1.0, () => {
        const x0 = 260, w = 1400, f = pr(t, s.a + .3, 1.2, eout) * .62;
        ctx.fillStyle = '#16184a'; rr(ctx, x0, 300, w, 60, 14); ctx.fill(); ctx.fillStyle = rgba(C.cyan, .6); rr(ctx, x0, 300, w * f, 60, 14); ctx.fill();
        line(ctx, x0 + w, 270, x0 + w, 390, rgba(C.amberLt, .9), 3); cap(ctx, 'EVERY DAY', x0 + w, 250, 1, { size: 26, align: 'right', color: C.amberLt });
        marker(ctx, x0 + w * f, 300 + 30 - 13, 'π1', null, pr(t, s.a + 1.2, .5), { h: 60, size: 40 });
        // test cups: many tip over
        ctx.fillStyle = '#2a2c66'; ctx.fillRect(160, 660, 1600, 14);
        for (let k = 0; k < 12; k++) { const x = 240 + k * 130, tip = [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0][k] ? pr(t, r6 + .2 + k * .12, .4, eio) : 0; at(ctx, x, 660, 1, tip * 1.45, () => cup(ctx, 0, 0, 1.1, {})); }
        cap(ctx, 'TEST TASKS', 960, 730, pr(t, r6, .5), { size: 28, align: 'center', color: C.cream });
      });
    },
    // carrier: the row of test cups becomes the YOU line
    out: { k: 'seam', lead: .45, dur: 1.0, yA: 690, yB: 600 },
  });

  // ================= 6.07–6.09 · the bar is higher for a machine: YOU and, higher, MACHINE; you burn the toast, you shrug; the robot goes back in its box =================
  S.push({
    id: '6.07',
    draw: (ctx, t, s) => {
      night(ctx, '#0b0f30', '#1d1b55');
      const r8 = s.r('6.08'), r9 = s.r('6.09'), sw = glide(t, r9 - .2, .9, 2.0);
      cam(ctx, mix(960, 2900, sw), 580, 1.18, () => {
        // two level lines on a wall
        withA(ctx, 1 - pr(t, r8 - .2, .5), () => { line(ctx, 300, 640, 1620, 640, rgba(C.amberLt, .9), 4); cap(ctx, 'YOU', 300, 620, 1, { size: 30, color: C.amberLt }); const mh = pr(t, s.a + .5, 1.0, back), ma = clamp(mh * 2.5); line(ctx, 300, mix(640, 360, mh), 1620, mix(640, 360, mh), rgba(C.cyanWhite, .9 * ma), 4); cap(ctx, 'MACHINE', 300, mix(620, 340, mh), ma, { size: 30, color: C.cyanWhite }); });
        // toaster scene (you)
        withA(ctx, pr(t, r8 - .3, .5), () => {
          lamp(ctx, 960, 60, 1, t, { poolY: 700, poolW: 1000 }); ctx.fillStyle = '#2a2c66'; ctx.fillRect(300, 700, 1320, 16);
          icon.toaster(ctx, 820, 700, 1.6); const pop = pr(t, r8 + .3, .3, back); icon.toast(ctx, 800, 700 - 100 - pop * 90, 1.4, 1); icon.toast(ctx, 860, 700 - 100 - pop * 70, 1.4, 1);
          if (pop > 0) for (let k = 0; k < 3; k++) steam(ctx, 830, 600 - pop * 120, t, .7, { n: 3, h: 120, w: 40, seed: k });
          you(ctx, 1200, 700, 1.9, { pose: t > r8 + .8 ? 'shrug' : 'stand', face: -1 });
        });
        // the robot's toast is burnt: it slides back into its shipping box
        const ox = 2880, back2 = pr(t, r9 + .8, 1.4, eio);
        ctx.fillStyle = '#2a2c66'; ctx.fillRect(ox - 700, 760, 1400, 16);
        icon.toaster(ctx, ox - 420, 760, 1.4); icon.toast(ctx, ox - 430, 660, 1.2, 1);
        ctx.save(); ctx.beginPath(); ctx.rect(ox - 400, -200, 1200, 960); ctx.clip(); robot(ctx, ox + 160, 760 + back2 * 520, .6, { face: -1, head: .2 * back2, near: [.3, .2, 0] }); ctx.restore();
        ctx.fillStyle = C.apronSh; ctx.fillRect(ox - 40, 560, 400, 200); ctx.fillStyle = C.apron; poly(ctx, [[ox - 40, 560], [ox + 360, 560], [ox + 400, 520 + 40 * back2], [ox - 80, 520 + 40 * back2]]); ctx.fill(); cap(ctx, 'RETURN', ox + 160, 680, back2, { size: 30, color: C.amberDeep, align: 'center' });
      });
    },
    // carrier: pull back, the reliability story files itself into its card
    out: { k: 'pull', lead: .5, dur: 1.1, win: (t, hA, hB) => { const z = mix(1, 1.08, lin(hB.a, hB.b, t)); return [960 + (330 - 960) * z, 540 + (430 - 540) * z, 380 * z, 220 * z]; } },
  });

  // ================= 6.10 · then there's speed (the second card lights) =================
  S.push({
    id: '6.10',
    draw: (ctx, t, s) => { night(ctx, '#0a0d2e', '#1b1a52'); cam(ctx, 960, 540, mix(1.0, 1.08, lin(s.a, s.b, t)), () => caseCards(ctx, t, { y: 540, lit: [1, pr(t, s.a + .3, .5), 0] })); },
    out: { k: 'portal', lead: .45, dur: .9, win: (t, h) => { const z = mix(1, 1.08, lin(h.a, h.b, t)); return [960 + (770 - 960) * z, 540 + (430 - 540) * z, 380 * z, 220 * z]; } },
  });

  // ================= 6.11–6.15 · the Humanoid Olympics sock: remarkable; 4–10× slower than you; fine for a demo; painful on a Monday morning =================
  S.push({
    id: '6.11',
    draw: (ctx, t, s) => {
      const r12 = s.r('6.12'), r13 = s.r('6.13'), r14 = s.r('6.14'), r15 = s.r('6.15');
      const toBars = glide(t, r13 - .2, .8, 1.4), toMon = glide(t, r15 - .2, 1.0, 1.8);
      night(ctx, '#0a0d2e', '#1b1a52');
      cam(ctx, mix(960, 2900, toMon), 540, 1, () => {
        // the sock bench: a two-finger gripper with wrist cameras turns a sock inside out
        withA(ctx, 1 - toBars * .85, () => {
          lamp(ctx, 960, 40, 1, t, { poolY: 700, poolW: 900 }); ctx.fillStyle = '#2a2c66'; ctx.fillRect(300, 700, 1320, 16);
          const done = pr(t, r12 + .3, .8, eio), wig = Math.sin(t * 3) * .2 * (1 - done);
          icon.sock(ctx, 960, 640, 2.6 * mix(1, .95, done), done);
          for (const d of [-1, 1]) { at(ctx, 960 + d * 160, 470 + 20 * Math.sin(t * 2 + d), 1, d * (.4 + wig), () => { ctx.fillStyle = C.creamDk; rr(ctx, -18, -200, 36, 200, 10); ctx.fill(); ctx.fillStyle = C.roboSh; rr(ctx, -40, 0, 22, 90, 6); ctx.fill(); rr(ctx, 18, 0, 22, 90, 6); ctx.fill(); ctx.fillStyle = '#26285c'; rr(ctx, -26, -120, 52, 34, 6); ctx.fill(); fillC(ctx, 0, -103, 9, C.cyan); }); }
          // a demo stage burst (6.14)
          const bu = t - r14; if (bu > 0 && bu < 1.2) { spark(ctx, 960, 420, bu, { s: 2 }); sparks(ctx, 960, 420, bu, { n: 26, speed: 380 }); }
        });
        // two time bars: you (amber, short) and the robot (cyan range 4× to 10×)
        withA(ctx, toBars * (1 - toMon), () => {
          const x0 = 360, u = 120; cap(ctx, 'YOU', x0, 380, 1, { size: 28, color: C.amberLt }); ctx.fillStyle = rgba(C.amber, .9); rr(ctx, x0, 400, u * pr(t, r13, .6, eout), 40, 10); ctx.fill();
          cap(ctx, 'ROBOT', x0, 520, 1, { size: 28, color: C.cyanWhite }); ctx.fillStyle = rgba(C.cyan, .85); rr(ctx, x0, 540, u * 4 * pr(t, r13 + .4, .8, eout), 40, 10); ctx.fill(); ctx.fillStyle = rgba(C.cyan, .3); rr(ctx, x0 + u * 4, 540, u * 6 * pr(t, r13 + 1.0, .8, eout), 40, 10); ctx.fill();
          serifMix(ctx, '4× – 10× SLOWER', x0 + u * 10 + 40, 590 - 10, pr(t, r13 + 1.4, .5), { size: 72, align: 'right' });
        });
        // Monday morning: you wait in your coat at the door frame, the robot still on the first sock, sunrise
        const ox = 2880;
        sky(ctx, t, { x0: ox - 960, x1: ox + 960, top: '#1a1a52', bottom: '#2a2a6a', stars: .2, dawn: toMon });
        withA(ctx, 1, () => { ctx.fillStyle = '#1a1c4e'; ctx.fillRect(ox - 960, 300, 1920, 800); windowPane(ctx, ox - 640, 340, 300, 260, t, { moon: false, lit: .5 * toMon }); ctx.fillStyle = '#0b0c27'; ctx.fillRect(ox - 960, 860, 1920, 300); ctx.fillStyle = '#0e1034'; ctx.fillRect(ox + 300, 380, 300, 480); ctx.strokeStyle = C.creamDk; ctx.lineWidth = 8; ctx.strokeRect(ox + 300, 380, 300, 480);
          you(ctx, ox + 450, 860, 2.4, { pose: 'stand', face: -1, arms: [[.2, .1], [-.1, .1]] });
          robot(ctx, ox - 200, 860, .62, { face: 1, near: [1.2 + .15 * Math.sin(t * 3), .4, 0], far: [1.0, .5, 0], grip: .6 }); icon.sock(ctx, ox - 50, 700, 1.2, 0);
          cap(ctx, 'MONDAY · 7:40', ox, 220, 1, { size: 30, align: 'center' }); });
      });
      insert(ctx, t, s.a + .3, r13, SRC.holson);
    },
    // carrier: pull back, the speed story files itself into its card
    out: { k: 'pull', lead: .5, dur: 1.1, win: (t, hA, hB) => { const z = mix(1, 1.08, lin(hB.a, hB.b, t)); return [960 + (770 - 960) * z, 540 + (430 - 540) * z, 380 * z, 220 * z]; } },
  });

  // ================= 6.16 · and there's weight (the third card lights) =================
  S.push({
    id: '6.16',
    draw: (ctx, t, s) => { night(ctx, '#0a0d2e', '#1b1a52'); cam(ctx, 960, 540, mix(1.0, 1.08, lin(s.a, s.b, t)), () => caseCards(ctx, t, { y: 540, lit: [1, 1, pr(t, s.a + .2, .5)] })); },
    out: { k: 'portal', lead: .45, dur: .9, win: (t, h) => { const z = mix(1, 1.08, lin(h.a, h.b, t)); return [960 + (1210 - 960) * z, 540 + (430 - 540) * z, 380 * z, 220 * z]; } },
  });

  // ================= 6.17–6.19 · heavy, and it can fall; Brooks' rule: 3 m (about 10 ft); in a small apartment that circle covers nearly everything =================
  const APT = { rooms: [[0, 0, 380, 260], [380, 0, 260, 260], [0, 260, 640, 200]], items: [{ k: 'counter', x: 400, y: 16, w: 220, h: 40 }, { k: 'stove', x: 560, y: 60, w: 50, h: 50 }, { k: 'couch', x: 30, y: 24, w: 190, h: 60 }, { k: 'table', x: 250, y: 170, w: 70 }, { k: 'bed', x: 420, y: 296, w: 190, h: 130 }], gaps: [[377, 120, 6, 80], [150, 257, 90, 6], [470, 257, 70, 6]] };
  S.push({
    id: '6.17',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const r18 = s.r('6.18'), r19 = s.r('6.19'), top = pr(t, r18 - .2, 1.0, eio), apt = pr(t, r19 - .1, 1.0, eio);
      cam(ctx, 960, 540, 1, () => {
        // side view: the robot tips over in a slow arc; a weight arrow
        withA(ctx, 1 - top, () => {
          ctx.fillStyle = '#20225a'; ctx.fillRect(-300, 820, 2600, 300); line(ctx, -300, 820, 2300, 820, rgba(C.creamDk, .4), 2);
          const fu = clamp((t - s.a - .7) / 1.2), tImp = s.a + 1.9, after = t - tImp; let tip = 1.42 * fu * fu; if (after > 0) tip -= .07 * Math.abs(Math.sin(after * 9)) * Math.exp(-after * 4);
          at(ctx, 1040, 820, 1, tip, () => robot(ctx, 0, 0, .95, { face: 1, near: [.5 + tip * .7, .3, 0], far: [.3 + tip * .7, .3, 0], noShadow: true }));
          if (after > 0 && after < 1) sparks(ctx, 1040 + 560, 812, after, { n: 16, col: C.creamDk, speed: 220, life: .7, g: 300, dir: -Math.PI / 2, spread: 2.4 });
          arrow(ctx, 700, 240, 700, 520, rgba(C.amberLt, .9), 6, pr(t, s.a + .3, .5), 26); cap(ctx, 'HEAVY', 736, 390, pr(t, s.a + .5, .5), { size: 32, color: C.amberLt });
        });
        // top view: the robot inside a 3 m circle; then the small apartment around it, you squeezed into a corner
        withA(ctx, top, () => {
          const sc = 1.15, ox = 960 - 320 * sc, oy = 590 - 230 * sc, P = (x, y) => [ox + x * sc, oy + y * sc];
          withA(ctx, apt, () => plan(ctx, { ox, oy, sc, ...APT }));
          const [cx, cy] = P(330, 200), R0 = 270 * sc * pr(t, r18, .8, eout);
          ctx.fillStyle = rgba(C.amber, .13); circle(ctx, cx, cy, R0); ctx.fill(); ctx.strokeStyle = rgba(C.amberLt, .9); ctx.lineWidth = 4; ctx.setLineDash([14, 10]); circle(ctx, cx, cy, R0); ctx.stroke(); ctx.setLineDash([]);
          robotTop(ctx, cx, cy, 1.5, t * .3);
          line(ctx, cx, cy, cx + R0, cy, rgba(C.amberLt, .9), 3, pr(t, r18 + .5, .4));
          serifMix(ctx, '3 M · ≈ 10 FT', cx, cy - 270 * sc - 28, pr(t, r18 + .7, .5), { size: 60, align: 'center' });
          const [yx, yy] = P(40, 450); you(ctx, yx, yy, 1.0, { pose: 'stand', face: 1, alpha: apt });
        });
      });
      insert(ctx, t, r18 + .2, s.b + 1, SRC.essay);
    },
    // carrier: pull back, the weight story files itself into its card
    out: { k: 'pull', lead: .5, dur: 1.1, win: (t, hA, hB) => { const z = mix(1, 1.06, lin(hB.a, hB.b, t)); return [960 + (1210 - 960) * z, 540 + (450 - 540) * z, 380 * z, 220 * z]; } },
  });

  // ================= 6.20 · the case deserves respect: the three cards stand up together =================
  S.push({
    id: '6.20',
    draw: (ctx, t, s) => { night(ctx, '#0a0d2e', '#1b1a52'); cam(ctx, 960, 540, mix(1.0, 1.06, lin(s.a, s.b, t)), () => caseCards(ctx, t, { y: 560, lit: [1, 1, 1], up: pr(t, s.a + .3, .8, back) })); },
    // carrier: the lower edge of the three cards becomes the shop shelf
    out: { k: 'seam', lead: .45, dur: 1.0, yA: 670, yB: 770 },
  });

  // ================= 6.21–6.22 · almost ready to buy? a boxed robot on a shop shelf, a question mark; a research bench under a lamp =================
  S.push({
    id: '6.21',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const r22 = s.r('6.22'), sw = glide(t, r22 - .2, .9, 2.0);
      cam(ctx, mix(960, 2900, sw), 540, 1, () => {
        ctx.fillStyle = '#2a2c66'; ctx.fillRect(400, 760, 1100, 16); ctx.fillRect(400, 360, 1100, 16);
        ctx.fillStyle = C.apron; rr(ctx, 760, 420, 400, 340, 10); ctx.fill(); ctx.fillStyle = '#16184a'; rr(ctx, 800, 460, 320, 260, 8); ctx.fill(); robot(ctx, 960, 710, .36, { face: 1, eye: .4 });
        serif(ctx, '?', 1260, 520, .6 + .4 * Math.sin(t * 2), { size: 120, color: C.amber, align: 'center' });
        const ox = 2880; lamp(ctx, ox, 80, 1, t, { poolY: 700, poolW: 900 }); ctx.fillStyle = '#2a2c66'; ctx.fillRect(ox - 600, 700, 1200, 16);
        const tip = (() => { const ph = t * .8; return [mix(.2, .6, .5 + .5 * Math.sin(ph)), mix(1.2, .8, .5 + .5 * Math.sin(ph))]; })();
        ctx.save(); ctx.translate(0, 0); ctx.restore();
        // a lab arm under the lamp (two links), cables, a notebook
        ctx.fillStyle = C.creamDk; rr(ctx, ox - 80, 670, 160, 30, 6); ctx.fill(); const ex = ox + Math.sin(tip[0]) * 200, ey = 670 - Math.cos(tip[0]) * 200, hx = ex + Math.sin(tip[0] + tip[1]) * 160, hy = ey - Math.cos(tip[0] + tip[1]) * 160; capsule(ctx, ox, 670, ex, ey, 18); ctx.fill(); capsule(ctx, ex, ey, hx, hy, 14); ctx.fill(); fillC(ctx, ex, ey, 14, C.joint); fillC(ctx, ex, ey, 5, C.cyan);
        icon.notebook(ctx, ox - 380, 690, 1.2); icon.cable(ctx, ox + 330, 690, 1, t, .4);
      });
      insert(ctx, t, r22 + .2, s.b + 1, SRC.parada);
    },
    out: { k: 'cut' },
  });

  // ================= 6.24 · that meal was a test, not a product: the plate under a lab lamp, label TEST =================
  S.push({
    id: '6.24',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      cam(ctx, 960, 560, mix(1.0, 1.1, lin(s.a, s.b, t)), () => {
        lamp(ctx, 960, 120, 1.1, t, { poolY: 700, poolW: 900 }); ctx.fillStyle = '#2a2c66'; ctx.fillRect(300, 700, 1320, 16);
        plate(ctx, 960, 690, 2.6, { food: 1 }); steam(ctx, 960, 640, t, .6, { n: 5, h: 220, w: 80 });
        card(ctx, 1320, 600, 220, 110, .06, pr(t, s.a + .5, .4, back), () => cap(ctx, 'TEST', 0, 14, 1, { size: 40, color: '#26285c', align: 'center' }), { seed: 40 });
      });
    },
    // carrier: the lab table line opens onto the time axis
    out: { k: 'seam', lead: .45, dur: 1.0, yA: 700, yB: 795 },
  });

  // ================= 6.25–6.26 · cooking in your kitchen every night is the hardest case; it waits at the far end of the time axis =================
  S.push({
    id: '6.25',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const r26 = s.r('6.26'), ax = pr(t, r26 - .2, 1.2, eio);
      cam(ctx, 960, 540, 1, () => {
        const cards = [[['SAME-SPOT', 'FACTORY'], 200, 560, 330], [['WAREHOUSE'], 300, 960, 800], [['COOKING', 'AT HOME,', 'EVERY NIGHT'], 470, 1360, 1610]];
        withA(ctx, ax, () => { arrow(ctx, 160, 760, 1830, 760, rgba(C.cream, .7), 3, 1, 18); for (let k = 0; k < 8; k++) line(ctx, 220 + k * 200, 750, 220 + k * 200, 770, rgba(C.cream, .5), 2); cap(ctx, 'TIME', 1830, 800, 1, { size: 26, align: 'right', color: C.muted }); });
        cards.forEach(([L, h, x0, x1], i) => {
          const a = pr(t, s.a + .3 + i * .45, .5, back), x = mix(x0, x1, ax), hh = mix(h, i === 2 ? 170 : 130, ax), w = mix(330, 260, ax), yb = mix(700, 740, ax);
          card(ctx, x, yb - hh / 2, w, hh, 0, a, () => { L.forEach((ln, j) => cap(ctx, ln, 0, -hh / 2 + 46 + j * 34, 1, { size: 26, color: '#26285c', align: 'center' })); if (i === 2 && ax < 1) withA(ctx, 1 - ax, () => { cup(ctx, -50, hh / 2 - 22, .7, {}); pan(ctx, 40, hh / 2 - 36, .55, { food: 1, t }); }); }, { seed: 50 + i });
          if (i === 2) { const ga = pr(t, s.a + 1.6, .6) * (1 - ax * .5); if (ga > 0) addGlow(ctx, x, yb - hh / 2, 300, .18 * ga, C.amber, C.amberLt); }
        });
        cap(ctx, 'HARDEST', 1360, 190, pr(t, s.a + 1.6, .5) * (1 - ax), { size: 30, align: 'center', color: C.amberLt });
        cap(ctx, 'LIKELY ONE OF THE LAST', 1610, 520, pr(t, r26 + 1.0, .5), { size: 28, align: 'center', color: C.amberLt }); line(ctx, 1610, 532, 1610, 640, rgba(C.amberLt, .7), 2, pr(t, r26 + 1.2, .4));
      });
    },
    // carrier: the far end of the time axis opens onto your living-room floor
    out: { k: 'seam', lead: .45, dur: 1.0, yA: 795, yB: 905 },
  });

  // ================= 6.27 · those evenings back will have to wait: you on the couch, a lamp; the kitchen behind you without a robot =================
  S.push({
    id: '6.27',
    draw: (ctx, t, s) => {
      cam(ctx, 960, 560, mix(1.05, 1.0, lin(s.a, s.b, t)), () => {
        wall(ctx, { top: '#0c1033', bottom: '#1e1c56', floor: 900, floorCol: '#0b0c27' });
        counter(ctx, 1100, 2200, 640, { floor: 900 }); stove(ctx, 1500, 640, t, { flame: 0, w: 220 });
        lamp(ctx, 600, 200, 1, t, { poolY: 900, poolW: 700 });
        icon.couch(ctx, 600, 900, 1.6);
        you(ctx, 600, 860, 1.9, { pose: 'sit', face: 1, look: -.1 });
      });
    },
    // carrier: the kitchen worktop behind you becomes Brooks' time line
    out: { k: 'seam', lead: .45, dur: 1.0, yA: 690, yB: 680 },
  });

  // ================= 6.28–6.30 · on the date, Brooks may win his bet; but the disagreement is about timing; even the skeptic isn't saying never =================
  S.push({
    id: '6.28',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const r29 = s.r('6.29'), r30 = s.r('6.30'), crack = pr(t, s.w('never', 0, r30 + 1.5), .6, eout);
      cam(ctx, 960, 540, 1, () => {
        line(ctx, 140, 640, 1780, 640, rgba(C.cream, .7), 3);
        ['2026', '2030', '2036', '2040'].forEach((y, i) => { const x = 300 + i * 440; line(ctx, x, 630, x, 650, rgba(C.cream, .6), 2); cap(ctx, y, x, 690, 1, { size: 26, color: i === 2 ? C.amberLt : C.muted, align: 'center' }); });
        const ba = pr(t, s.a + .3, .6); addGlow(ctx, 1180, 640, 60 * ba, .8 * ba, C.amber, C.amberLt); fillC(ctx, 1180, 640, 10 * ba, C.amberLt); cap(ctx, 'BROOKS’ BET', 1180, 560, ba, { size: 28, align: 'center', color: C.amberLt });
        // two arrows on one time line, one early, one late, both pointing the same way (up)
        const ar = pr(t, r29 + .2, .8, eout); arrow(ctx, 560, 640, 560, 640 - 240 * ar, rgba(C.cyanWhite, .9), 5, ar, 22); arrow(ctx, 1500, 640, 1500, 640 - 240 * ar, rgba(C.amberLt, .9), 5, ar, 22);
        cap(ctx, 'OPTIMISTS', 560, 360, ar, { size: 26, align: 'center', color: C.cyanWhite }); cap(ctx, 'SKEPTICS', 1500, 360, ar, { size: 26, align: 'center', color: C.amberLt });
        // NEVER cracks and breaks
        if (t > r30 - .3) { const a = pr(t, r30 - .3, .4); withA(ctx, a, () => { const r = prng(5); for (let k = 0; k < 6; k++) { const dx = (k - 2.5) * 70, off = crack * (k - 2.5) * 24, fall = crack * crack * (60 + r() * 120); ctx.save(); ctx.beginPath(); ctx.rect(960 - 210 + k * 70, 120, 70, 260); ctx.clip(); ctx.translate(off, fall); ctx.rotate(crack * (r() - .5) * .3); serif(ctx, 'NEVER.', 960, 300, 1 - crack * .6, { size: 170, align: 'center', color: C.cream, glowA: .3 }); ctx.restore(); } }); }
      });
      insert(ctx, t, s.a + .3, r29, SRC.score);
    },
    // carrier: match on the identical time line; 7.01 starts on the same line, arrows and labels, and lets them go itself
    out: { k: 'fn', lead: .1, dur: .2, fn: (ctx, u, dA, dB) => dB(ctx) },
  });
  return S;
};
function quart(x) { x = clamp(x); return x < .5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2; }
