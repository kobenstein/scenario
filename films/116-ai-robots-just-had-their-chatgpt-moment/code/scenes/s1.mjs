// Film 116 · Station 1: Hook + Level 1 (rows H.01–1.20). One shot per set; beats on row starts (s.r) and words (s.w). No seconds.
import { W, H, C, rgba, mix, clamp, sm, eout, eio, qio, xout, back, sine, glide, prng, glow, addGlow, glowLine, pool, rr, poly, circle, fillC, capsule, line, text, cap, serif, withA, at, mixHex, lin, pr, env, drift, spring } from '../engine.mjs';
import { robot, you, person, handGrip, gripperGrip, disc, wall, sky, lamp, steam, windowPane, counter, stove, pan, plate, cup, drawer, icon, insert } from '../lib/kit.mjs';
import { axis, marker, bracket, arrow, arcArrow, facade, plan, robotTop, route, card, sparks, spark, dust, rig, cam, serifMix, player } from '../lib/kit2.mjs';
import { toS, rectS, camPath, kitchenA, kitchenB, handOpen, gripOpen, facadeGraph } from '../lib/sets.mjs';

const MID = { cx: 960, cy: 540, z: 1 };
const night = (ctx, top = '#0a0d2e', bottom = '#1b1a52') => wall(ctx, { top, bottom, floor: 2000 });
export const SRC = {
  woz: 'STEVE WOZNIAK · APPLE CO-FOUNDER · 2007',
  piblog: 'PHYSICAL INTELLIGENCE · π1 BLOG "PHYSICAL TASK HORIZON" · 2026',
  levine1: 'SERGEY LEVINE · CO-FOUNDER, PHYSICAL INTELLIGENCE; PROFESSOR, UC BERKELEY · 2026',
};
// house plan used by the coffee test, the practice comparison and later checks
export const HOUSE = { rooms: [[0, 0, 420, 300], [420, 0, 300, 300], [0, 300, 300, 260], [300, 300, 420, 260]], items: [{ k: 'counter', x: 440, y: 20, w: 260, h: 44 }, { k: 'stove', x: 640, y: 70, w: 60, h: 60 }, { k: 'sink', x: 500, y: 20, w: 70, h: 44 }, { k: 'table', x: 560, y: 200, w: 90 }, { k: 'couch', x: 40, y: 40, w: 200, h: 70 }, { k: 'bed', x: 40, y: 360, w: 160, h: 150 }, { k: 'counter', x: 330, y: 330, w: 120, h: 40 }], gaps: [[420, 120, 0, 70], [150, 300, 80, 0], [300, 400, 0, 70], [560, 300, 80, 0], [0, 180, 0, 70]] };

export default async (T, R) => {
  const S = [];
  // ================= H.01–H.02 · Leitbild kitchen =================
  const camK = (t, s) => camPath(t, [[0, { cx: 960, cy: 560, z: 1 }], [s.w('ChatGPT', 0, 2.6), { cx: 900, cy: 520, z: 1.07 }], [s.w('ChatGPT', 0, 2.6) + 1.8, { cx: 860, cy: 520, z: 1.16 }], [s.r('H.02') + .1, { cx: 880, cy: 540, z: 1.12 }], [s.r('H.02') + 2.2, { cx: 1120, cy: 600, z: 1.18 }], [s.b, { cx: 1180, cy: 700, z: 1.3 }]]);
  S.push({
    id: 'H.01',
    draw: (ctx, t, s) => {
      const c = camK(t, s), rest = pr(t, s.r('H.02') + .6, 1.4, eio), mom = s.w('ChatGPT', 0, 2.6);
      cam(ctx, c.cx, c.cy, c.z, () => {
        // v2 (critic, gate 9): the thumbnail's scale (a giant robot, a small you looking up at it) and its warm grainy pan glow
        kitchenA(ctx, t, { stir: 1 - rest, panOnStove: rest, handRest: rest, flame: 1 + .6 * Math.exp(-Math.max(0, t - mom) * 2) * (t > mom ? 1 : 0), steamA: 1, drawer: 0, eye: 1 + .5 * Math.exp(-Math.max(0, t - mom) * 3) * (t > mom ? 1 : 0), robotS: 1.26, armDrop: .3, youX: 300, youS: 1.1, youFace: 1, youLook: -.6, panGlow: 1 + .5 * Math.exp(-Math.max(0, t - mom) * 2) * (t > mom ? 1 : 0) });
      });
    },
    out: { k: 'portal', lead: .55, dur: 1.0, win: (t, h) => { const c = camK(t, h); return rectS(c, 1150 - 40, 690 - 30, 380, 170); } },
  });

  // ================= H.03 · the drawer that always sticks: jam, yank, pans, onto the flame =================
  const drawerState = (t, s) => {
    const yk = s.w('yanks', 0, s.a + .4), st = s.w('sticks', 0, s.a + 1.8), fp = s.w('finds', 0, s.a + 2.4), ck = s.w('cooks', 0, s.a + 3.4);
    const tug = pr(t, yk, .22, eout) * .1, jam = t > yk + .22 && t < st + .15 ? Math.sin((t - yk) * 70) * 6 * Math.exp(-(t - yk - .22) * 6) : 0;
    const open = t < st + .15 ? tug : mix(.1, 1, back(clamp((t - st - .15) / .45), 1.4));
    return { yk, st, fp, ck, open, jam, lift: pr(t, fp + .1, .9, eio), toStove: pr(t, ck - .2, 1.0, eio) };
  };
  const camD = (t, s) => { const d = drawerState(t, s); return camPath(t, [[s.a, { cx: 960, cy: 560, z: 1.05 }], [d.st, { cx: 960, cy: 600, z: 1.1 }], [d.fp, { cx: 960, cy: 560, z: 1.0 }], [d.fp + .9, { cx: 960, cy: 380, z: .95 }], [d.ck + 1, { cx: 980, cy: 120, z: 1.0 }], [s.b, { cx: 990, cy: 100, z: 1.04 }]]); };
  S.push({
    id: 'H.03',
    draw: (ctx, t, s) => {
      const d = drawerState(t, s), c = camD(t, s);
      cam(ctx, c.cx, c.cy, c.z, () => {
        night(ctx, '#0c1033', '#1e1c56');
        // counter top with stove above the drawer
        ctx.fillStyle = '#3a3a78'; poly(ctx, [[200, 200], [1720, 200], [1760, 236], [160, 236]]); ctx.fill(); ctx.fillStyle = '#6d6aa6'; ctx.fillRect(160, 236, 1600, 14);
        ctx.fillStyle = '#1f2259'; ctx.fillRect(160, 250, 1600, 900);
        stove(ctx, 1000, 214, t, { flame: 1, w: 300 }); lamp(ctx, 980, -260, 1, t, { poolY: 210, poolW: 700 });
        const hb = drawer(ctx, 610, 420, 700, 250, d.open, t, { handle: false, jolt: d.jam });
        // gripper: comes down to the handle, pulls, then lifts a pan out and carries it up onto the flame
        const reach = pr(t, s.a, .5, eout);
        if (d.lift <= 0) gripperGrip(ctx, hb.x + 30 + (1 - reach) * 300, hb.y - (1 - reach) * 260, .78, { close: mix(.1, 1, reach), barW: hb.w, rot: .05 });
        else {
          // v2 (critic): no jump at lift start (10.63 s pop). The handle bar stays exactly where the gripper held it, the gripper glides from the
          // handle to the pan (opens on the way, closes on the pan handle), the pan fades in and only rises once it is gripped.
          const u = d.lift, v = d.toStove, g = sm(clamp(u / .35)), u2 = clamp((u - .3) / .7), px = mix(hb.x - 40, 1000, v), py = mix(mix(hb.y - 120, hb.y - 420, u2), 160, v);
          at(ctx, hb.x + 30, hb.y, 1, .05, () => { ctx.scale(.78, .78); const bw = hb.w; ctx.fillStyle = C.gold; rr(ctx, -bw / 2, -10, bw, 20, 10); ctx.fill(); ctx.fillStyle = rgba(C.goldCore, .6); rr(ctx, -bw / 2 + 8, -8, bw - 16, 5, 3); ctx.fill(); });
          withA(ctx, g, () => pan(ctx, px, py, 1.6, { food: v, t }));
          gripperGrip(ctx, mix(hb.x + 30, px + 170, g), mix(hb.y, py - 4, g), mix(.78, .55, g), { close: 1 - .8 * Math.sin(Math.PI * g), rot: mix(.05, -.2, g) });
          if (v > .6) steam(ctx, px, py - 40, t, (v - .6) * 2.5, { n: 6, h: 260, w: 140 });
        }
      });
    },
    out: { k: 'pull', lead: .5, dur: 1.0, win: () => { const [a, b] = [460 + 430 * 1.35, 140 + 55 * 1.35]; return [a - 52, b - 40, 104, 80]; } },
  });

  // ================= H.04 · top-view plan: it knows every cupboard =================
  const KPLAN = { rooms: [[0, 0, 740, 560]], items: [{ k: 'counter', x: 20, y: 20, w: 700, h: 70 }, { k: 'counter', x: 650, y: 90, w: 70, h: 330 }, { k: 'stove', x: 300, y: 24, w: 90, h: 62 }, { k: 'sink', x: 470, y: 24, w: 100, h: 62 }, { k: 'table', x: 300, y: 330, w: 170 }], gaps: [[0, 380, 0, 110]] };
  const CUPS = [[60, 55, 'pans'], [180, 55, 'cups'], [430, 55, 'pans'], [610, 55, 'spice'], [685, 160, 'cups'], [685, 300, 'spice']];
  S.push({
    id: 'H.04',
    draw: (ctx, t, s) => {
      night(ctx, '#090c2c', '#15184a');
      const z = mix(1.35, 1.45, lin(s.a, s.b, t));
      cam(ctx, 960, 540, z / 1.35, () => {
        const P = plan(ctx, { ox: 460, oy: 140, sc: 1.35, ...KPLAN });
        // lamp over the table (amber circle from above) - the next carrier
        const [lx, ly] = P(385, 330); addGlow(ctx, lx, ly, 150, .5, C.amber, C.goldCore); fillC(ctx, lx, ly, 26, C.goldCore);
        // cupboard contents appear as cyan outlines, the robot path runs straight to each
        const pts = [[380, 470], [380, 170], [120, 120], [450, 120], [600, 140], [600, 230], [600, 330]];
        const u = lin(s.a + .2, s.b - .2, t), n = pts.length - 1, seg = Math.min(n - 1, Math.floor(u * n)), f = eio(u * n - seg);
        const [ax, ay] = P(...pts[seg]), [bx, by] = P(...pts[seg + 1]);
        CUPS.forEach(([cx, cy, k], i) => {
          const a = i === 2 ? 1 : pr(t, s.a + .3 + i * .28, .4); const [x, y] = P(cx, cy); if (a <= 0) return;
          ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.cyan; ctx.lineWidth = 3; rr(ctx, x - 52, y - 40, 104, 80, 8); ctx.stroke();
          if (k === 'pans') { circle(ctx, x - 14, y, 22); ctx.stroke(); line(ctx, x + 8, y, x + 40, y, C.cyan, 3); }
          else if (k === 'cups') { for (const dx of [-24, 0, 24]) { rr(ctx, x + dx - 9, y - 14, 18, 26, 4); ctx.stroke(); } }
          else { for (const dx of [-20, 0, 20]) { rr(ctx, x + dx - 7, y - 18, 14, 34, 5); ctx.stroke(); } }
          ctx.restore(); addGlow(ctx, x, y, 60 * a, .25 * a);
        });
        route(ctx, pts.slice(0, seg + 2).map((p) => P(...p)), (seg + f) / (seg + 1), { col: C.cyan, w: 3, dash: [10, 10], head: false, a: .7 });
        robotTop(ctx, mix(ax, bx, f), mix(ay, by, f), 1.3, Math.atan2(by - ay, bx - ax));
      });
    },
    out: { k: 'iris', lead: .45, dur: 1.0, c: (t, h) => { const z = mix(1.35, 1.45, lin(h.a, h.b, t)) / 1.35; return [960 + (460 + 385 * 1.35 - 960) * z, 540 + (140 + 330 * 1.35 - 540) * z, 26 * z]; } },
  });

  // ================= H.05 · seven evenings, eaten by chores, given back =================
  const CH = ['dishes', 'basket', 'vacuum', 'dishes', 'basket', 'vacuum', 'dishes'], DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  S.push({
    id: 'H.05',
    draw: (ctx, t, s) => {
      night(ctx, '#0b0e30', '#1d1b55');
      const back1 = s.w('give you back', 0, s.a + 1), z = mix(1.02, 1.08, lin(s.a, s.b, t));
      cam(ctx, 960, 560, z, () => {
        ctx.fillStyle = '#2b2b66'; ctx.fillRect(-200, 700, 2400, 14); ctx.fillStyle = '#15174a'; ctx.fillRect(-200, 714, 2400, 400);
        for (let i = 0; i < 7; i++) {
          const x = 240 + i * 240, gone = pr(t, back1 + .15 + i * .22, .5, eio), a = pr(t, s.a + i * .08, .4);
          withA(ctx, a, () => {
            line(ctx, x, -100, x, 360, '#0a0c22', 3); ctx.fillStyle = '#1c1b45'; poly(ctx, [[x - 50, 382], [x - 22, 350], [x + 22, 350], [x + 50, 382]]); ctx.fill();
            const warm = .35 + .65 * gone; addGlow(ctx, x, 384, 120, .4 * warm, C.amber, C.goldCore); pool(ctx, x, 700, 130, 26, warm);
            ctx.fillStyle = mixHex('#2a2c66', '#3a3c86', gone); rr(ctx, x - 56, 620, 112, 54, 16); ctx.fill(); rr(ctx, x - 64, 596, 22, 80, 8); ctx.fill(); rr(ctx, x + 42, 596, 22, 80, 8); ctx.fill();
            // chore: sits in the evening, then flies off in an arc to the right
            const fx = mix(x, 2300, eio(gone)), fy = 640 - Math.sin(Math.PI * gone) * 300;
            if (gone < 1) withA(ctx, 1 - gone * .3, () => icon[CH[i]](ctx, fx, fy, .9));
            if (gone > .3) you(ctx, x + 6, 676, .62, { pose: 'sit', alpha: (gone - .3) / .7 });
            cap(ctx, DAYS[i], x, 770, a, { size: 26, color: C.muted, align: 'center' });
          });
        }
        // the robot walks along the row and lifts the chores away
        const ru = lin(back1 - .2, s.b - .3, t), rx = mix(80, 1900, ru);
        robot(ctx, rx, 700, .42, { face: 1, legs: [Math.sin(t * 7) * .3, .2, -Math.sin(t * 7) * .3, .2], near: [1.4 + .3 * Math.sin(t * 7), .3, 0], far: [-.3 * Math.sin(t * 7), .2, 0], alpha: pr(t, back1 - .3, .4) });
      });
    },
    out: { k: 'pull', lead: .45, dur: 1.0, win: () => { const z = 1.12, wx = 960 - 20 * 1.4, wy = 930 - 498 * 1.4; return [960 + (wx - 960) * z - 60, 540 + (wy - 540) * z - 35, 120, 70]; } },
  });

  // ================= H.06 · the kitchen stands on your work; a gripper pulls the cup out, the stack drops and wobbles =================
  const stackU = (t, s) => { const pull = s.w('pays for', 0, s.a + 1.4); return { pull, u: pr(t, pull, .6, eio), drop: pr(t, pull + .35, .55, back) }; };
  const hatAt = (t, s) => { const { drop } = stackU(t, s); return [960, 930 - (320 - 100 * drop) * 1.4]; };
  S.push({
    id: 'H.06',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1a1950');
      const { pull, u, drop } = stackU(t, s), wob = Math.sin((t - pull - .6) * 9) * .05 * Math.exp(-Math.max(0, t - pull - .9) * 1.6) * (t > pull + .6 ? 1 : 0);
      cam(ctx, 960, 540, mix(1.1, 1.0, pr(t, s.a, 1.8, eio)), () => {
        ctx.fillStyle = '#121440'; ctx.fillRect(-500, 930, 3000, 400);
        at(ctx, 960, 930, 1.4, 0, () => {
          // stack of your work (bottom to top): toolbox, wrench on a block, coffee cup, hard hat, the little kitchen
          icon.toolbox(ctx, 0, 0, 1.4);
          ctx.fillStyle = '#2b2d6c'; rr(ctx, -90, -190, 180, 86, 6); ctx.fill(); icon.wrench(ctx, 0, -150, .9, 0);
          at(ctx, u * 330, -u * 40, 1, u * .3, () => icon.togo(ctx, 0, -192, 1.1));
          at(ctx, 0, 100 * drop, 1, wob, () => {
            icon.hardhat(ctx, 0, -298, 1.2);
            at(ctx, 0, -348, 1, wob * .6, () => {
              ctx.fillStyle = '#1c1f55'; ctx.fillRect(-150, -230, 300, 230); ctx.strokeStyle = C.cream; ctx.lineWidth = 4; ctx.strokeRect(-150, -230, 300, 230);
              ctx.fillStyle = '#2f3170'; ctx.fillRect(-140, -70, 280, 70); ctx.fillStyle = '#5d5a98'; ctx.fillRect(-140, -74, 280, 6);
              lamp(ctx, -20, -150, .45, t, { poolY: -74, poolW: 200 }); windowPane(ctx, 60, -200, 70, 80, t, { moon: true });
              you(ctx, -90, -4, .5, { pose: drop > .5 ? 'shrug' : 'stand', face: 1 });
            });
          });
        });
        // gripper from the right takes the cup (cup centre in world: x 960 + u*462, y 930 - 240*1.4)
        const ox = mix(2200, 1079, pr(t, pull - .9, .8, eout)) + u * 462;
        gripOpen(ctx, ox, 930 - 240 * 1.4 - u * 56, .62, -Math.PI / 2, { open: 1 - pr(t, pull - .1, .2) });
      });
    },
    out: { k: 'portal', lead: .45, dur: 1.0, win: (t, h) => { const [x, y] = hatAt(t, h); return [x - 100, y - 70, 200, 110]; } },
  });

  // ================= H.07 · three workplaces; a robot steps into each =================
  const TRIO = (ctx, t, i, x, y, w, h, a, rob) => {
    card(ctx, x + w / 2, y + h / 2, w, h, 0, a, null, { col: '#1b1d52', seed: i + 3 });
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#141a4c'); g.addColorStop(1, '#262660'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    const fy = y + h - 60; ctx.fillStyle = '#0f1135'; ctx.fillRect(x, fy, w, 60);
    if (i === 0) { ctx.fillStyle = '#3a3c7c'; for (let k = 0; k < 3; k++) ctx.fillRect(x + 40 + k * 140, y + 60, 26, fy - y - 60); ctx.fillRect(x + 20, y + 90, w - 40, 22); ctx.fillRect(x + 20, y + 260, w - 40, 22); person(ctx, x + 150, fy, 1, { pose: 'work', hat: 'hard', ph: t * 3 }); }
    if (i === 1) { ctx.fillStyle = '#34367a'; ctx.fillRect(x + 30, fy - 170, w - 60, 20); ctx.fillStyle = C.creamDk; rr(ctx, x + 60, fy - 300, 120, 130, 10); ctx.fill(); ctx.fillStyle = '#20225a'; ctx.fillRect(x + 80, fy - 240, 80, 40); icon.togo(ctx, x + 250, fy - 170, .7); person(ctx, x + 330, fy, 1, { pose: 'work', face: -1 }); steam(ctx, x + 120, fy - 300, t, .7, { n: 3, h: 90, w: 20 }); }
    if (i === 2) { ctx.fillStyle = '#3a3c7c'; ctx.fillRect(x + 60, fy - 150, 20, 150); ctx.fillRect(x + 330, fy - 150, 20, 150); ctx.fillRect(x + 40, fy - 160, 330, 12); icon.car(ctx, x + 205, fy - 160, .95); person(ctx, x + 150, fy, 1, { pose: 'work', arms: [[2.6, .2], [2.4, .3]] }); }
    if (rob > 0) robot(ctx, x + w - 70 + (1 - rob) * 220, fy, .42, { face: -1, sil: true, legs: [Math.sin(t * 6) * .25 * (1 - rob), .2, -Math.sin(t * 6) * .25 * (1 - rob), .2], alpha: clamp(rob * 2) });
    ctx.restore();
  };
  S.push({
    id: 'H.07',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1a1950');
      const ws = [s.w('construction', 0, s.a), s.w('coffee counter', 0, s.a + 1), s.w('auto shop', 0, s.a + 2)];
      const c = { cx: 960 + 30 * lin(s.a, s.b, t), cy: 520, z: 1.0 };
      cam(ctx, c.cx, c.cy, c.z, () => {
        ws.forEach((w0, i) => { const a = pr(t, w0 - .2, .45, eout), x = 120 + i * 570, y = 230 + (1 - a) * 80; TRIO(ctx, t, i, x, y, 540, 560, a, pr(t, w0 + .5, .9, eout)); });
      });
    },
    out: { k: 'portal', lead: .45, dur: 1.0, win: [1280, 520, 300, 300] },
  });

  // ================= H.08 · your hands and a gripper close the gap =================
  S.push({
    id: 'H.08',
    draw: (ctx, t, s) => {
      night(ctx, '#0b0e31', '#1d1b55');
      const g1 = s.w('ChatGPT did', 0, s.b - 1.8), close = pr(t, s.a, (g1 - s.a) * .9, eio), glowU = pr(t, g1 - .2, .8);
      cam(ctx, 960, 540, mix(1.0, 1.06, lin(s.a, s.b, t)), () => {
        const gap = mix(520, 120, close);
        handOpen(ctx, 960 - gap / 2 - 150, 600, .95, Math.PI / 2 - .08, { spread: 1 });
        handOpen(ctx, 960 - gap / 2 - 210, 470, .8, Math.PI / 2 + .1, { spread: .8, a: .9 });
        gripOpen(ctx, 960 + gap / 2 + 150, 560, .95, -Math.PI / 2 + .05, { open: 1 });
        // the gap becomes a glowing line (the ground of the next picture)
        if (glowU > 0) glowLine(ctx, [[960 - 400 * glowU, 790], [960 + 400 * glowU, 790]], 1, { color: C.cream, width: 3, glowW: 22, alpha: glowU, head: false });
      });
    },
    out: { k: 'portal', lead: .5, dur: 1.0, win: [560, 770, 800, 40] },
  });

  // ================= H.09 · facade graph: nothing, nothing, everywhere =================
  S.push({
    id: 'H.09',
    draw: (ctx, t, s) => {
      sky(ctx, t, { top: '#05071c', bottom: '#1b1a4e', stars: .8 });
      const n1 = s.w('Nothing', 0, s.a), n2 = s.w('nothing', 1, s.a + .8), ev = s.w('everywhere', 0, s.a + 1.8);
      const blip = (tt) => Math.max(0, 1 - Math.abs(t - tt - .25) * 3);
      const lit = (i, j) => { if (i === 3 && j === 4) return blip(n1); if (i === 10 && j === 2) return blip(n2); const k = (i + (5 - j) * .6) / 18; return pr(t, ev - .1 + k * .7, .25); };
      cam(ctx, 960, 520, mix(.98, 1.04, lin(s.a, s.b, t)), () => { ctx.fillStyle = '#0a0b24'; ctx.fillRect(-500, 790, 3000, 600); facadeGraph(ctx, t, lit, lin(s.a, ev + .9, t)); });
    },
    out: { k: 'iris', lead: .45, dur: 1.0, c: [1300, 720, 20] },
  });

  // ================= H.10 · 2007, one cup (Wozniak) =================
  const cup2007 = (ctx, t, s, z) => {
    night(ctx, '#090b26', '#191744');
    cam(ctx, 960, 560, z, () => {
      ctx.fillStyle = '#25255a'; ctx.fillRect(-400, 700, 2800, 16); ctx.fillStyle = '#151640'; ctx.fillRect(-400, 716, 2800, 500);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, rgba(C.gold, .02)); g.addColorStop(1, rgba(C.gold, .18)); poly(ctx, [[900, -100], [1020, -100], [1180, 700], [740, 700]]); ctx.fillStyle = g; ctx.fill(); ctx.restore();
      pool(ctx, 960, 706, 260, 40, 1, C.gold);
      cup(ctx, 960, 704, 1.6, {});
    });
    serif(ctx, '2007', 1700, 200, pr(t, s.a + .2, .6), { size: 120, align: 'right', color: C.cream });
  };
  S.push({
    id: 'H.10',
    draw: (ctx, t, s) => { cup2007(ctx, t, s, mix(1.0, 1.1, lin(s.a, s.b, t))); insert(ctx, t, s.a + .3, s.b + 5, SRC.woz); },
    out: { k: 'pull', lead: .45, dur: 1.0, win: () => { const P = (x, y) => [580 + x * 1.05, 230 + y * 1.05]; const [a, b] = P(605, 120); return [a - 40, b - 30, 80, 60]; } },
  });

  // ================= H.11–H.12 · the coffee test as a route through a stranger's plan, then NEVER. =================
  S.push({
    id: 'H.11',
    draw: (ctx, t, s) => {
      night(ctx, '#090c2c', '#15184a');
      const w0 = s.w('walk into', 0, s.a + .5), w1 = s.w('cup of coffee', 0, s.a + 2.6), nv = s.r('H.12'), stamp = pr(t, nv, .35, xout);
      const z = mix(1.0, 1.04, lin(s.a, s.b, t)) * (1 + .02 * Math.sin(Math.max(0, t - nv) * 40) * Math.exp(-Math.max(0, t - nv) * 8) * (t > nv ? 1 : 0));
      cam(ctx, 960, 540, z, () => {
        withA(ctx, 1 - .55 * stamp, () => {
          const P = plan(ctx, { ox: 580, oy: 230, sc: 1.05, ...HOUSE });
          const pts = [[-120, 215], [60, 215], [210, 150], [380, 150], [470, 150], [560, 130], [605, 120]].map((p) => P(...p));
          const hd = route(ctx, pts, lin(w0, w1 + .3, t), { col: C.cream, w: 4 });
          robotTop(ctx, ...(hd || pts[0]), 1, 0, pr(t, w0 - .3, .3) * (1 - pr(t, w1 + .4, .3)));
          const [cx, cy] = P(605, 120); fillC(ctx, cx, cy, 18, C.cream); fillC(ctx, cx, cy, 11, '#4a2c1a'); addGlow(ctx, cx, cy, 50, .3 * pr(t, w1, .4), C.gold, C.goldCore);
          cap(ctx, '2007', 1360, 240, pr(t, s.a, .5), { size: 26, color: C.muted, align: 'left' });
        });
        if (stamp > 0) {
          const k = mix(1.7, 1, stamp);
          at(ctx, 960, 470, k, -.05, () => { serif(ctx, 'NEVER.', 0, 60, stamp, { size: 230, align: 'center', color: C.cream, glowA: .4 }); });
          const qa = pr(t, nv + .5, .5);
          text(ctx, '“We never will see a robot that makes a cup of coffee, never.”', 960, 640, { size: 40, font: 'Instrument Serif', align: 'center', alpha: qa });
          cap(ctx, 'STEVE WOZNIAK · 2007', 960, 700, qa, { size: 22, color: C.muted, align: 'center' });
        }
      });
    },
    out: { k: 'pull', lead: .5, dur: 1.0, win: [870, 595, 150, 96] },
  });

  // ================= H.13–H.17 · a stranger's kitchen, one continuous camera =================
  const camB = (t, s) => camPath(t, [[s.a, { cx: 960, cy: 560, z: 1.0 }], [s.r('H.14'), { cx: 900, cy: 560, z: 1.08 }], [s.r('H.15') - .3, { cx: 980, cy: 560, z: 1.08 }], [s.r('H.15') + 1.4, { cx: 1780, cy: 600, z: 1.0 }], [s.r('H.16') + .8, { cx: 1700, cy: 560, z: .92 }], [s.r('H.17') - .3, { cx: 1500, cy: 560, z: .92 }], [s.r('H.17') + 1.3, { cx: 1000, cy: 600, z: 1.05 }], [s.b, { cx: 980, cy: 600, z: 1.1 }]]);
  S.push({
    id: 'H.13',
    draw: (ctx, t, s) => {
      const c = camB(t, s), in13 = pr(t, s.a, 1.6, eio), card13 = pr(t, s.w('given a recipe', 0, s.a + 2.2), .7, xout);
      const ing = s.r('H.14'), take = s.r('H.16'), meal = s.r('H.17');
      cam(ctx, c.cx, c.cy, c.z, () => {
        kitchenB(ctx, t);
        // the robot is wheeled in on a dolly by a person, who leaves
        const rx = mix(-300, 700, in13);
        if (t < meal) {
          ctx.fillStyle = '#2b3c74'; rr(ctx, rx - 110, 890, 220, 14, 6); ctx.fill(); fillC(ctx, rx - 80, 906, 10, '#0b0d2a'); fillC(ctx, rx + 80, 906, 10, '#0b0d2a');
          person(ctx, rx - 220 - pr(t, s.a + 1.6, 1.2) * 600, 900, 1.15, { pose: in13 < 1 ? 'operate' : 'walk', ph: t * 7, face: in13 < 1 ? 1 : -1, alpha: 1 - pr(t, s.a + 2.2, .6) });
        }
        const serve = pr(t, meal, 1.0, eio);
        const R = robot(ctx, mix(rx, 760, serve), t < meal ? 888 : 900, 1.0, { face: 1, near: [mix(.5, 1.3, pr(t, ing, .6, eio)) + .05 * Math.sin(t * 2), mix(.3, .5, serve), 0], far: [.4, .5, 0], grip: .4, head: .1, eye: 1 });
        // recipe card slides across the counter (this is where NEVER. landed)
        card(ctx, mix(1400, 940, card13), 640, 150, 96, -.04, card13 || (t > s.a + 2.8 ? 1 : 0), () => { ctx.fillStyle = rgba(C.creamSh, .9); for (let i = 0; i < 4; i++) ctx.fillRect(-56, -26 + i * 16, i ? 112 : 70, 6); }, { seed: 9 });
        // odd ingredients drop and get a scan ring; lines link them to the card
        const ings = [['tomato', 1080, 690], ['leek', 1250, 694], ['egg', 1410, 690], ['jar', 1540, 696], ['chili', 1660, 690]];
        ings.forEach(([k, x, y], i) => { const d = pr(t, ing + .15 + i * .32, .45, back), yy = mix(y - 400, y - 22, d); if (d <= 0) return; icon[k](ctx, x, yy, 1.1); const sc = pr(t, ing + .55 + i * .32, .6); if (sc > 0 && sc < 1) { ctx.strokeStyle = rgba(C.cyan, 1 - sc); ctx.lineWidth = 3; circle(ctx, x, yy, 20 + sc * 50); ctx.stroke(); } if (sc > 0) line(ctx, 1000, 650, x, yy, rgba(C.cyan, .35), 1.5, sc, [6, 8]); });
        // the empty leader rig beside the kitchen: slack cable that straightens into the unbroken timeline bar
        const tk = pr(t, take, 1.0, eio);
        rig(ctx, 1980, 900, 1.2, t, { op: 0, slack: 1 - tk, ang: [.5, 1.0] });
        if (tk > 0) {
          const y = 820, x0 = mix(1480, 1100, tk), x1 = mix(1480, 2300, tk);
          glowLine(ctx, [[x0, y], [x1, y]], 1, { color: C.cream, width: 5, glowW: 18, head: false, alpha: tk });
          const secs = Math.max(0, t - take) * 9 + 12; text(ctx, `00:${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(Math.floor(secs % 60)).padStart(2, '0')}`, x1 - 10, y - 24, { size: 28, weight: 600, color: C.cream, align: 'right', alpha: tk, spacing: 3 });
          // camera on a tripod in the corner, amber REC dot
          withA(ctx, tk, () => { ctx.fillStyle = '#26285c'; rr(ctx, 2140, 560, 110, 66, 8); ctx.fill(); fillC(ctx, 2150, 593, 22, '#0b0d2a'); line(ctx, 2195, 626, 2160, 760, '#26285c', 6); line(ctx, 2195, 626, 2230, 760, '#26285c', 6); fillC(ctx, 2236, 574, 7, C.amber); });
        }
        // the meal: a plate set on the island, steam
        if (serve > 0) { plate(ctx, 980, 688, 1.4, { food: 1 }); steam(ctx, 980, 660, t, serve, { n: 5, h: 200, w: 70 }); }
      });
    },
    out: { k: 'cut' },
  });

  // ================= H.19 · back to 2007; push into the cup, its rim becomes the robot eye =================
  S.push({
    id: 'H.19',
    draw: (ctx, t, s) => { cup2007(ctx, t, s, mix(1.05, 2.4, pr(t, s.a + .4, s.b - s.a - .2, eio))); insert(ctx, t, s.a + .2, s.b - .2, SRC.woz); },
    out: { k: 'iris', lead: .45, dur: 1.0, c: [960, 482, 70] },
  });

  // ================= H.20–H.22 · the robot eye watches people make coffee; lines fall apart; watching = learning today =================
  S.push({
    id: 'H.20',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const fail = s.r('H.21'), today = s.r('H.22'), sw = glide(t, today - .2, 1.0, 2.0);   // v2: slow glide, was a 1-s whip pan
      cam(ctx, mix(960, 2900, sw), 540, 1, () => {
        // the eye (left) and three people at a counter (right)
        const ex = 330, ey = 470, dim = 1 - .6 * pr(t, fail + .8, 1);
        disc(ctx, ex, ey, 92, { on: dim, ring: true });
        fillC(ctx, ex, ey, 34, rgba('#0b1838', .9)); fillC(ctx, ex, ey, 14, rgba(C.cyanWhite, dim));
        lamp(ctx, 1330, 120, .9, t, { poolY: 660, poolW: 1100 });
        ctx.fillStyle = '#3a3a78'; ctx.fillRect(820, 660, 1100, 14); ctx.fillStyle = '#101138'; ctx.fillRect(820, 674, 1100, 500);
        const P = [[1000, 'grind'], [1330, 'pour'], [1660, 'stir']];
        P.forEach(([x, k], i) => {
          const ph = t * 2 + i, arms = k === 'grind' ? [[1.4 + .2 * Math.sin(ph * 3), .3], [1.1, .4]] : k === 'pour' ? [[1.7 + .2 * Math.sin(ph), -.3], [1, .5]] : [[1.3, .4 + .3 * Math.sin(ph * 4)], [1, .5]];
          person(ctx, x, 900, 1.3, { pose: 'work', arms, face: -1, col: C.silLt, rimCol: C.amberLt });
          cup(ctx, x - 120, 658, .8, {});
          // sight line and a small cyan trace flowing toward the eye (scatters after "no machine could ever learn")
          const la = pr(t, s.a + .2 + i * .3, .5) * (1 - pr(t, fail + .6, .8));
          line(ctx, ex + 100, ey, x - 60, 560, rgba(C.cyan, .5), 2, la, [4, 10]);
          for (let k2 = 0; k2 < 6; k2++) { const u = ((t * .5 + k2 / 6 + i * .2) % 1), sc = pr(t, fail + .2, .9), px = mix(x - 60, ex + 100, u), py = mix(560, ey, u) + sc * (u * u * 260) * (k2 % 2 ? 1 : -.6); fillC(ctx, px, py, 4, rgba(C.cyan, .8 * (1 - sc * u) * pr(t, s.a + .4 + i * .3, .4) * Math.sin(Math.PI * u))); }
        });
        // today: a human hand demonstrates a pour, cyan dots copy the path into a robot arm which repeats it
        const ox = 1960 + 960;
        const pp = (x) => .5 - .5 * Math.cos(Math.PI * x), ph2 = pp((t - today) * .55), path = (u) => [Math.cos(u * Math.PI) * -120, -Math.sin(u * Math.PI) * 90];   // v2: ping-pong, the loop wrapped = 79.8/80.4 s pops
        withA(ctx, sw, () => {
          ctx.fillStyle = '#2b2b66'; ctx.fillRect(ox - 900, 700, 1800, 14);
          const [hx, hy] = path(ph2);
          handGrip(ctx, ox - 420 + hx, 520 + hy, .55, { curl: 1, rot: -.3 });
          for (let k2 = 0; k2 < 18; k2++) { const u = k2 / 18; const [px, py] = path(u); fillC(ctx, ox - 420 + px, 520 + py, 3.5, rgba(C.amberLt, .6)); const v = clamp((t - today) * .6 - u * .3); if (v > 0) fillC(ctx, mix(ox - 420 + px, ox + 360 + px, eio(v)), mix(520 + py, 470 + py, eio(v)), 4, rgba(C.cyan, .9 * (1 - v * .4))); }
          const [rx, ry] = path(pp((t - today - .6) * .55));
          gripperGrip(ctx, ox + 360 + rx, 470 + ry, .5, { close: 1, rot: -.3 });
        });
      });
    },
    out: { k: 'portal', lead: .5, dur: 1.0, win: [1150, 330, 360, 300] },
  });

  // ================= H.23–H.26 · BODY / MIND: backwards; the body can; the mind runs the hands; an unfamiliar room =================
  S.push({
    id: 'H.23',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const flip = pr(t, s.w('backwards', 0, s.a + 1.5), .7, back), body = s.r('H.24'), mind = s.r('H.25'), room = s.r('H.26');
      const toRobot = glide(t, body - .3, 1.0, 2.0);   // v2: slow glide (was a 1-s whip pan, 85.0 s flag)
      cam(ctx, mix(960, 2900, toRobot), 540, 1, () => {
        // two plinths; their heights swap (backwards)
        const hb = mix(380, 200, flip), hm = mix(200, 380, flip);
        for (const [x, h, lab, col] of [[700, hb, 'BODY', C.cream], [1220, hm, 'MIND', C.cyan]]) {
          ctx.fillStyle = '#2b2d6c'; rr(ctx, x - 130, 800 - h, 260, h, 8); ctx.fill(); ctx.fillStyle = '#3a3c86'; ctx.fillRect(x - 130, 800 - h, 260, 12);
          cap(ctx, lab, x, 800 - h - 34, pr(t, s.a + .2, .5), { size: 34, color: col, align: 'center' });
        }
        arcArrow(ctx, 960, 560, 170, Math.PI * 1.15, Math.PI * 1.15 + Math.PI * .7 * flip, C.amber, 5, flip);
        // the robot body: lifts a crate easily, steps; then the mind disc runs its fingers; then the room rearranges
        const ox = 2880, lift = pr(t, body + .4, .8, eio), strings = pr(t, mind - .2, .7), rm = pr(t, room, 1.2, eio), slack = pr(t, room + .5, .8);
        // room around (cupboards slide to new places on "unfamiliar")
        for (let i = 0; i < 5; i++) { const x0 = ox - 760 + i * 330, x1 = ox - 760 + ((i * 3 + 2) % 5) * 330; ctx.fillStyle = '#17194c'; ctx.fillRect(mix(x0, x1, rm), 180 + (i % 2) * 40 * rm, 260, 190); }
        ctx.fillStyle = '#2b2b66'; ctx.fillRect(ox - 900, 820, 1800, 14);
        const R = robot(ctx, ox - 120, 830, .95, { face: 1, near: [mix(.3, 1.1, lift) - (t > mind ? .25 * Math.sin((t - mind) * 2) * (1 - slack) : 0), mix(.2, .5, lift), 0], far: [mix(.3, 1.0, lift), .5, 0], grip: .4, eye: 1 - .7 * slack, legs: [.08 * Math.sin(t * 2), .1, -.08 * Math.sin(t * 2), .1] });
        if (lift > 0 && t < mind + .4) icon.box(ctx, R.hand.x + 40, R.hand.y + 50 - lift * 10, 1.4 * (1 - pr(t, mind - .2, .5)));
        if (t < body + 3.2) { ctx.strokeStyle = rgba(C.cream, .6 * Math.sin(Math.PI * pr(t, body + .3, 2.4))); ctx.lineWidth = 3; rr(ctx, ox - 330, 180, 420, 660, 30); ctx.stroke(); }
        if (strings > 0) {
          const dx = ox + 120 + 40 * Math.sin(t * 1.3) * (1 - slack), dy = 220;
          disc(ctx, dx, dy, 60, { on: 1 - .6 * slack, flicker: rm > 0 ? .8 * (1 - slack * .5) : 0, t, alpha: strings });
          for (let k = 0; k < 3; k++) { const hx = R.hand.x + (k - 1) * 14, hy = R.hand.y + 40, sag = slack * 120; ctx.strokeStyle = rgba(C.cyan, .7 * strings * (1 - slack * .5)); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(dx + (k - 1) * 20, dy + 50); ctx.quadraticCurveTo((dx + hx) / 2, (dy + hy) / 2 + sag, hx, hy); ctx.stroke(); }
        }
      });
    },
    out: { k: 'iris', lead: .45, dur: 1.0, c: (t) => [960 + 120 + 40 * Math.sin(t * 1.3) * 0, 220, 60] },
  });

  // ================= H.27–H.28 · chatbots got their mind (2022); robots now (2026) =================
  S.push({
    id: 'H.27',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const r2 = s.r('H.28');
      cam(ctx, 960, 540, mix(1.0, 1.05, lin(s.a, s.b, t)), () => {
        for (const [x, w0, yr, kind] of [[640, s.a + .2, '2022', 'laptop'], [1280, r2 + .2, '2026', 'robot']]) {
          const a = pr(t, w0 - .4, .5), on = pr(t, w0 + .3, .6);
          withA(ctx, a, () => {
            ctx.fillStyle = '#2b2d6c'; rr(ctx, x - 170, 700, 340, 160, 8); ctx.fill(); ctx.fillStyle = '#3a3c86'; ctx.fillRect(x - 170, 700, 340, 12);
            if (kind === 'laptop') icon.laptop(ctx, x, 700, 1.4, on); else robot(ctx, x, 700, .42, { face: -1, eye: on, near: [.2, .2, 0] });
            disc(ctx, x, 300, 70, { on, alpha: a });
            line(ctx, x, 380, x, kind === 'laptop' ? 540 : 410, rgba(C.cyan, .6), 2, on, [5, 8]);
            serif(ctx, yr, x, 210, on, { size: 72, align: 'center' });
          });
        }
      });
    },
    out: { k: 'portal', lead: .5, dur: 1.0, win: [1110, 690, 340, 40] },
  });

  // ================= H.29–H.30 · the counter edge becomes a time axis; your job will sit on it =================
  S.push({
    id: 'H.29',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const tb = s.r('H.30'), u = pr(t, s.a, .9, eio), tick = pr(t, s.a + .5, 1.0);
      cam(ctx, 960, mix(600, 560, pr(t, s.a, 2, eio)), mix(1.12, 1.0, pr(t, s.a, 2.4, eio)), () => {
        // kitchen props stand on the worktop and step aside as the ticks arrive
        const props = [['jar', 420], ['toaster', 760], ['cup', 1120], ['jar', 1480]];
        props.forEach(([k, x], i) => { const g = pr(t, s.a + .4 + i * .12, .7, eio); withA(ctx, 1 - g, () => { const yy = 590 - g * 30; if (k === 'cup') cup(ctx, x, yy, .9, {}); else icon[k](ctx, x, yy, 1.2); }); });
        // you walk in behind the counter (it hides your legs) and set a toolbox down at an unknown point; a dashed marker waits above it
        const wk = pr(t, tb, 1.6, eio), bx = mix(2150, 1260, wk), placed = pr(t, tb + 1.7, .4), down = pr(t, tb + 1.4, .5, eio);
        you(ctx, bx + 200, 950, 4.4, { pose: down > 0 ? 'carry' : 'walk', ph: t * 6, face: -1, arms: down > 0 ? [[mix(1.0, 1.5, down), mix(.6, .2, down)], [mix(.9, 1.4, down), .3]] : undefined });
        const X = axis(ctx, { x0: 180, x1: 1740, y: 620, s0: 0, s1: 600, fill: 0, tickA: tick, maxSec: 600, cab: true, faceH: 470 });
        addGlow(ctx, X(0), 633, 30 + 10 * Math.sin(t * 4), .8 * u);
        icon.toolbox(ctx, mix(bx + 40, 1260, down), mix(560 + Math.sin(t * 6) * 4, 590, down), .9);
        line(ctx, 1260, 480, 1260, 300, rgba(C.amber, .8), 2.5, placed, [8, 8]);
        serif(ctx, '?', 1260, 280, placed, { size: 90, align: 'center', color: C.amber });
      });
    },
    out: { k: 'iris', lead: .5, dur: 1.0, c: [180, 633, 30] },
  });

  // ================= 1.01–1.03 · pi one; a person steers by remote control, a clock runs; then nobody at the controls =================
  S.push({
    id: '1.01',
    draw: (ctx, t, s) => {
      const r2 = s.r('1.02'), r3 = s.r('1.03');
      const c = camPath(t, [[s.a, { cx: 760, cy: 480, z: 2.4 }], [s.a + 2.2, { cx: 760, cy: 480, z: 2.2 }], [r2, { cx: 900, cy: 560, z: 1.0 }], [s.b, { cx: 960, cy: 560, z: 1.03 }]]);
      cam(ctx, c.cx, c.cy, c.z, () => {
        wall(ctx, { top: '#0b0f33', bottom: '#1c1b54', floor: 900 });
        counter(ctx, 980, 1330, 640, { floor: 900 });
        const op = 1 - pr(t, r3, 1.3, eio), work = Math.sin(t * 1.6);
        const R = robot(ctx, 760, 900, .95, { face: 1, near: [1.25 + .25 * work, .35, .1], far: [1.0 - .2 * work, .5, 0], grip: .5, disc: pr(t, s.a + .3, .8), eye: 1 });
        icon.towel(ctx, 1160 + 30 * work, 640, 1.4, clamp(.5 + .5 * work));
        rig(ctx, 1520, 900, 1.2, t, { op: t < r2 ? 0 : op, ang: [.4 + .25 * work, .9], slack: .2, alpha: pr(t, r2 - .6, .6) });
        // the clock: the strip under the counter runs (amber while a person steers, cyan when nobody does)
        const run1 = clamp((t - r2 - .3) / 5), run2 = clamp((t - r3 - .8) / 4.5);
        if (t < r3 + .8) { if (run1 > 0) glowLine(ctx, [[1000, 653], [1000 + 320 * run1, 653]], 1, { color: C.amber, width: 5, glowW: 22 }); }
        else if (run2 > 0) glowLine(ctx, [[1000, 653], [1000 + 320 * run2, 653]], 1, { color: C.cyan, width: 5, glowW: 22 });
        if (R.disc) text(ctx, 'π1', R.chest.x, R.chest.y + 8, { size: 22, weight: 600, color: '#062a3a', align: 'center', alpha: pr(t, s.a + .5, .5) });
      });
      serifMix(ctx, 'π1', 420, 430, env(t, s.a + .6, r2 - .2, .5, .5), { size: 150, align: 'center', color: C.cyanWhite });
      cap(ctx, 'PHYSICAL INTELLIGENCE', 420, 500, env(t, s.a + .8, r2 - .2, .5, .5), { size: 30, align: 'center' });
    },
    out: { k: 'portal', lead: .5, dur: 1.0, win: [1060, 560, 220, 110] },
  });

  // ================= 1.04 · the rule: the longest chore it gets at least half done alone =================
  const TR = [['cup', 1, 1], ['towel', 2, .9], ['sandwich', 3, .66], ['dishes', 5, .34], ['basket', 8, .14]];
  S.push({
    id: '1.04',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const half = s.w('at least half', 0, s.a + 2), z = mix(1.0, 1.04, lin(s.a, s.b, t));
      cam(ctx, 960, 540, z, () => {
        ctx.fillStyle = '#2b2b66'; ctx.fillRect(-300, 700, 2600, 14); ctx.fillStyle = '#16174a'; ctx.fillRect(-300, 714, 2600, 500);
        let x = 150; const unit = 72;
        TR.forEach(([k, len, done], i) => {
          const w = len * unit + 60, a = pr(t, s.a + .1 + i * .2, .45, eout);
          withA(ctx, a, () => {
            ctx.fillStyle = '#26285e'; rr(ctx, x, 600, w, 90, 12); ctx.fill(); ctx.strokeStyle = rgba(C.cream, .5); ctx.lineWidth = 2; rr(ctx, x, 600, w, 90, 12); ctx.stroke();
            const f = pr(t, half - .6 + i * .15, 1.4, eio) * done; ctx.fillStyle = rgba(C.cyan, .55); rr(ctx, x + 6, 606, (w - 12) * f, 78, 8); ctx.fill();
            line(ctx, x + w / 2, 590, x + w / 2, 700, rgba(C.amber, .9), 2.5, pr(t, half, .4), [6, 6]);
            const ik = k === 'sandwich' ? 'card' : k === 'cup' ? null : k;
            if (ik) icon[ik](ctx, x + w / 2, 560, .7); else cup(ctx, x + w / 2, 575, .55, {});
          });
          if (i === 2) { const ba = pr(t, half + 1.6, .6); bracket(ctx, x, x + w, 470, null, ba, { col: C.cyan }); cap(ctx, 'ITS NUMBER', x + w / 2, 420, ba, { size: 28, color: C.cyanWhite, align: 'center' }); }
          x += w + 40;
        });
        cap(ctx, 'HALF', 1840, 650, pr(t, half, .5), { size: 26, color: C.amber, align: 'right' });
      });
    },
    // carrier: the strip of task bars closes up into the worktop of the robot clock
    out: { k: 'seam', lead: .45, dur: 1.0, yA: 690, yB: 600 },
  });

  // ================= 1.05–1.12 · the robot clock: 8 s, 40 s, nearly 7 min; one motion vs a chain; ×10; 8 months; faster than expected =================
  S.push({
    id: '1.05',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const r6 = s.r('1.06'), r7 = s.r('1.07'), r8 = s.r('1.08'), r9 = s.r('1.09'), r10 = s.r('1.10'), r11 = s.r('1.11'), r12 = s.r('1.12');
      // semantic zoom: seconds shown at the right edge of the axis (linear)
      const race = pr(t, r7 + .2, 1.6, qio);
      const s1 = t < r7 ? 60 : t < r8 ? mix(60, 480, race) : t < r9 ? mix(480, 20, pr(t, r8, 1.0, qio)) : t < r12 ? mix(20, 480, pr(t, r9, 1.0, qio)) : 480;
      const fill = t < r6 ? mix(0, 8, pr(t, s.a + .5, 1.2, eout)) : t < r7 ? mix(8, 39, pr(t, r6 + .2, 1.2, eout)) : mix(39, 413, race);
      const lift = pr(t, r12 - .2, 1.2, eio);
      // the camera pulls back while the strip races (1.07), then settles
      const z = t < r7 ? mix(1.06, 1.1, lin(s.a, r7, t)) : mix(1.1, .97, race) + .03 * pr(t, r7 + 2, 1.5, eio);
      const zoomedOut = s1 > 150;
      cam(ctx, 960, mix(560, 470, lift), z, () => {
        const X = axis(ctx, { x0: 200, x1: 1720, y: 640, s0: 0, s1, fill, tickA: 1 - lift * .7, cab: true, faceH: 260, A: 1 - lift * .55 });
        // the robot works behind the far end of the counter; faster while the strip races
        const ph = t * (t > r7 && t < r8 ? 6 : 2.2);
        robot(ctx, 1790, 900, .55, { face: -1, near: [1.2 + .25 * Math.sin(ph), .5, 0], far: [.9 + .2 * Math.cos(ph), .6, 0], grip: .5, noShadow: true, alpha: 1 - lift });
        // markers: when zoomed out, 8 s and 40 s shrink to dots so their labels never collide
        const k = 1 - lift;
        const a8 = pr(t, s.a + 1.0, .5) * k, a40 = pr(t, r6 + 1.0, .5) * k;
        marker(ctx, X(8), 640, zoomedOut ? null : '2025', zoomedOut ? null : '≈ 8 SEC', a8 * (t > r8 - .2 && t < r9 + .6 ? 0 : 1), { h: 170, size: 64 });
        marker(ctx, X(39), 640, zoomedOut ? null : 'APR 2026', zoomedOut ? '40 SEC' : '≈ 40 SEC', a40 * (t > r8 - .2 && t < r9 + .6 ? 0 : 1), { h: zoomedOut ? 110 : 170, size: zoomedOut ? 40 : 64, align: zoomedOut ? 'left' : 'center' });
        if (t > r7) marker(ctx, X(413), 640, 'π1 · DEC 2026', '≈ 7 MIN', pr(t, r7 + 1.6, .5) * k * (t > r8 - .2 && t < r9 + .6 ? 0 : 1), { h: 300, size: 96 });
        // one motion inside the 8-second piece
        if (t > r8 && t < r9 + .4) { const u = ((t - r8) / 2.6) % 1, a = env(t, r8 + .3, r9 + .4, .4, .3); withA(ctx, a, () => { const x0 = X(0), x8 = X(8); ctx.strokeStyle = rgba(C.cyan, .7); ctx.lineWidth = 3; rr(ctx, x0, 520, x8 - x0, 100, 12); ctx.stroke(); cap(ctx, '8 SEC', (x0 + x8) / 2, 500, 1, { size: 26, color: C.cyanWhite, align: 'center' }); const gx = mix(x0 + 120, x8 - 120, eio(u)), gy = 560 - Math.sin(Math.PI * u) * 140; cup(ctx, gx, gy + 60, .9, {}); gripperGrip(ctx, gx, gy - 40, .4, { close: 1, rot: -.2 }); }); }
        // a chain of small decisions along the 7 minutes
        if (t > r9 + .5 && t < r10 + .3) { const n = 24, a = env(t, r9 + .5, r10 + .3, .4, .3); for (let i = 0; i < n; i++) { const sec = 6 + i * (407 / n), on = pr(t, r9 + .8 + i * .14, .3); fillC(ctx, X(sec), 600, 9, rgba(on > 0 ? C.cyanWhite : C.muted, a * (.35 + .65 * on))); if (i % 4 === 0) withA(ctx, a * on, () => icon[['towel', 'dishes', 'jar', 'basket', 'shirt', 'glass'][(i / 4) % 6]](ctx, X(sec), 560, .55)); } }
        // ×10: the 40-second bar copied end to end ten times (on the cabinet face, under the strip)
        if (t > r10) { const a = pr(t, r10, .4) * k; for (let i = 0; i < 10; i++) { const u = pr(t, r10 + .3 + i * .12, .3, eout); if (u <= 0) continue; ctx.fillStyle = rgba(C.cyan, .5 * a); rr(ctx, X(i * 41.3) + 2, 740, (X(41.3) - X(0)) * u - 4, 26, 6); ctx.fill(); } bracket(ctx, X(0), X(413), 784, null, pr(t, r10 + 1.6, .5) * k, { up: false }); serifMix(ctx, '×10', X(413) + 30, 790, pr(t, r10 + 1.6, .5) * k, { size: 64, align: 'left' }); }
        // 8 months: a month ruler under it
        if (t > r11) { const a = pr(t, r11, .5) * k; const M = ['APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']; M.forEach((m, i) => { const x = mix(X(39), X(413), i / 8); line(ctx, x, 690, x, 702, rgba(C.cream, .9), 2, a); cap(ctx, m, x, 726, a * pr(t, r11 + i * .06, .3), { size: 26, color: C.cream, align: 'center' }); }); serifMix(ctx, '8 MONTHS', mix(X(39), X(413), .5), 470, a, { size: 64, align: 'center' }); }
      });
      insert(ctx, t, s.a + .2, r12 - .1, SRC.piblog);
      // faster than he would have thought: the three points rise as a line, a dashed expected line stays below
      if (t > r12 - .3) {
        const a = pr(t, r12, .6);
        withA(ctx, a, () => {
          const ox = 560, oy = 560, w = 800, h = 360, P = [[0, 8], [.6, 39], [.95, 413]], Y = (v) => oy - Math.sqrt(v / 413) * h;
          line(ctx, ox, oy, ox + w, oy, rgba(C.cream, .6), 2); line(ctx, ox, oy, ox, oy - h - 20, rgba(C.cream, .6), 2);
          const exp = [[ox, Y(8)], [ox + w, Y(8) - 110]]; line(ctx, exp[0][0], exp[0][1], exp[1][0], exp[1][1], rgba(C.muted, .9), 3, pr(t, r12 + .4, .6), [12, 10]);
          cap(ctx, 'EXPECTED', ox + w + 16, Y(8) - 104, pr(t, r12 + .8, .5), { size: 26, color: C.muted });
          glowLine(ctx, P.map(([u, v]) => [ox + u * w, Y(v)]), pr(t, r12 + .6, 1.4, eio), { color: C.cyan, width: 5, glowW: 22 });
          P.forEach(([u, v]) => fillC(ctx, ox + u * w, Y(v), 8, C.cyanWhite));
          cap(ctx, 'ACTUAL', ox + .95 * w + 20, Y(413) + 8, pr(t, r12 + 1.8, .5), { size: 26, color: C.cyanWhite });
          cap(ctx, 'APR 2025', ox, oy + 40, 1, { size: 26, color: C.muted, align: 'center' }); cap(ctx, 'DEC 2026', ox + .95 * w, oy + 40, 1, { size: 26, color: C.muted, align: 'center' });
        });
        insert(ctx, t, r12 + .2, s.b + 3, SRC.levine1);
      }
    },
    out: { k: 'portal', lead: .5, dur: 1.0, win: [1250, 140, 160, 120] },
  });

  // ================= 1.13 · unpacked the groceries, put away the laundry (drawer cameo) =================
  S.push({
    id: '1.13',
    draw: (ctx, t, s) => {
      const lau = s.w('put away the laundry', 0, s.a + 2.6);
      const c = camPath(t, [[s.a, { cx: 860, cy: 520, z: 1.05 }], [lau, { cx: 980, cy: 560, z: 1.1 }], [s.b, { cx: 1140, cy: 620, z: 1.18 }]]);
      cam(ctx, c.cx, c.cy, c.z, () => {
        kitchenB(ctx, t);
        // shelf with groceries landing on it
        ctx.fillStyle = '#3a5594'; ctx.fillRect(1180, 380, 420, 12);
        const items = ['jar', 'orange', 'egg', 'jar'], up = s.a + .3;
        icon.bag(ctx, 1000, 600, 1.2);
        items.forEach((k, i) => { const u = pr(t, up + i * .45, .5, eio); const x = mix(1000, 1230 + i * 100, u), y = mix(520, 372, u) - Math.sin(Math.PI * u) * 80; icon[k](ctx, x, y - (k === 'jar' ? 0 : 18), .9); });
        const d = pr(t, lau + .3, .9, back) - pr(t, lau + 1.6, .6) * .9;
        drawer(ctx, 1260, 680, 300, 100, clamp(d), t, { inside: 'shirt', jolt: t > lau + .3 && t < lau + .45 ? 4 * Math.sin(t * 80) : 0 });
        const fold = pr(t, lau, .6);
        // v2 (critic): the arm eases out of its folding loop (it jumped at 'laundry'), the shirt fades in and out (it popped on and off, 165.4 s)
        const R = robot(ctx, 820, 900, 1.0, { face: 1, near: [mix(1.3 + .3 * Math.sin(t * 3), 1.0, pr(t, lau - .35, .5, sine)), .6, 0], far: [.9, .7, 0], grip: .5 });
        const shA = pr(t, lau - .3, .3, sine) * (1 - pr(t, lau + .9, .3, sine));
        if (shA > 0) withA(ctx, shA, () => icon.shirt(ctx, mix(R.hand.x + 60, 1410, pr(t, lau + .4, .6)), mix(R.hand.y + 60, 700, pr(t, lau + .4, .6)), .9, fold));
      });
    },
    // carrier: pull back, this kitchen was the practice room all along (it shrinks into the PRACTICE frame)
    out: { k: 'pull', lead: .5, dur: 1.1, win: [100, 200, 1400, 700] },
  });

  // ================= 1.14–1.15 · practice room vs. that house =================
  S.push({
    id: '1.14',
    draw: (ctx, t, s) => {
      const r15 = s.r('1.15'), sl = pr(t, r15, 1.0, eio);
      night(ctx, '#0b0f30', '#1a1c50');
      cam(ctx, 960 + sl * 520, 540, 1, () => {
        // practice room: bare counters, grid floor, ghost copies of the robot repeating chores
        ctx.fillStyle = '#121447'; ctx.fillRect(100, 200, 1400, 700); ctx.strokeStyle = rgba(C.cream, .5); ctx.lineWidth = 3; ctx.strokeRect(100, 200, 1400, 700);
        for (let k = 0; k < 12; k++) line(ctx, 100 + k * 120, 780, 100 + k * 120, 900, rgba(C.muted, .25), 1.5);
        ctx.fillStyle = '#2b2d6c'; ctx.fillRect(300, 640, 1000, 14);
        for (let g = 0; g < 4; g++) { const ph = t * 1.8 - g * .9; robot(ctx, 420 + g * 260, 900, .62, { face: 1, near: [1.2 + .3 * Math.sin(ph), .4, 0], far: [.8, .5, 0], alpha: g ? .32 : 1, noShadow: !!g }); icon.towel(ctx, 520 + g * 260, 640, .8, clamp(.5 + .5 * Math.sin(ph))); }
        cap(ctx, 'PRACTICE', 800, 260, pr(t, s.a + .3, .5), { size: 34, align: 'center' });
        // the stranger's house: a plan with no trace in it
        withA(ctx, sl, () => {
          plan(ctx, { ox: 1720, oy: 280, sc: .95, ...HOUSE });
          cap(ctx, 'THAT HOUSE', 2060, 250, 1, { size: 34, align: 'center' });
          line(ctx, 1600, 200, 1600, 900, rgba(C.amber, .7), 3, 1, [10, 10]);
        });
      });
    },
    out: { k: 'portal', lead: .5, dur: 1.0, win: [1680, 280, 300, 300] },
  });

  // ================= 1.16 · it doesn't get it right every time: the orange slips =================
  const orangeAt = (t, s) => { const slip = s.a + .9, u = clamp((t - slip) / 1.2); const fall = Math.min(1, u * 2.2), roll = clamp((u - .45) / .55); return { x: mix(980, 1500, eio(roll)), y: mix(430, 618, fall * fall), rot: roll * 9, slip }; };
  S.push({
    id: '1.16',
    draw: (ctx, t, s) => {
      cam(ctx, 1080, 560, 1.25, () => {
        kitchenB(ctx, t);
        const o = orangeAt(t, s);
        robot(ctx, 700, 900, 1.0, { face: 1, near: [1.55, .2, 0], far: [.8, .5, 0], grip: t < o.slip ? .2 : .7 });
        icon.orange(ctx, o.x, o.y, 1.1, o.rot);
      });
    },
    out: { k: 'iris', lead: .45, dur: 1.0, c: (t, h) => { const o = orangeAt(t, h); return [960 + (o.x - 1080) * 1.25, 540 + (o.y - 560) * 1.25, 28]; } },
  });

  // ================= 1.17–1.19 · 7 min looks small; the dishwasher runs longer; one other clock (teaser) =================
  S.push({
    id: '1.17',
    draw: (ctx, t, s) => {
      night(ctx, '#0a0d2e', '#1b1a52');
      const r18 = s.r('1.18'), r19 = s.r('1.19'), tz = pr(t, r19 + .3, 1.2, qio);
      const s1 = mix(3600, 480, tz), up = pr(t, r19, 1.0, eio);
      cam(ctx, 960, mix(560, 600, up), 1, () => {
        const X = axis(ctx, { x0: 200, x1: 1720, y: 700, s0: 0, s1, fill: 413, maxSec: 7200 });
        marker(ctx, X(413), 700, null, '7 MIN', pr(t, s.a + .2, .5) * (1 - tz * .4), { h: 120, size: 72 });
        // dishwasher with its cycle bar
        const dw = pr(t, r18, .6, eout);
        withA(ctx, dw * (1 - up), () => { ctx.fillStyle = C.creamDk; rr(ctx, 1520, 520, 150, 150, 8); ctx.fill(); ctx.fillStyle = '#26285c'; rr(ctx, 1540, 560, 110, 90, 6); ctx.fill(); fillC(ctx, 1640, 538, 6, C.cyan); const w = pr(t, r18 + .3, 1.6, eio); line(ctx, X(0), 790, mix(X(0), 2200, w), 790, rgba(C.cream, .85), 6, 1, [16, 10]); cap(ctx, 'DISHWASHER', X(0), 830, w, { size: 26, color: C.muted }); });
        // the second worktop (a desk) slides in above, dim: ChatGPT's point
        if (up > 0) {
          withA(ctx, up * .85, () => {
            const Xd = axis(ctx, { x0: 200, x1: 1720, y: 400, s0: 0, s1, fill: 0, tickA: 0, top: '#2a2a5c', edge: '#4a4882', face: '#17184a', faceH: 90 });
            icon.monitor(ctx, 120, 370, .7, .6);
            marker(ctx, Xd(36), 400, 'CHATGPT · 2022', null, pr(t, r19 + 1.2, .5), { h: 90, size: 40 });
            line(ctx, Xd(36), 420, Xd(36), 700, rgba(C.cream, .5), 2, pr(t, r19 + 1.6, .6), [6, 8]);
          });
          marker(ctx, X(413), 700, 'π1', null, pr(t, r19 + 2.0, .5), { h: 70, size: 40 });
        }
      });
    },
    out: { k: 'portal', lead: .5, dur: 1.0, win: [140, 640, 140, 120] },
  });

  // ================= 1.20 · why did the ordinary stay out of reach for decades? the handle recedes down a corridor of years =================
  S.push({
    id: '1.20',
    draw: (ctx, t, s) => {
      night(ctx, '#080a26', '#15143e');
      const u = pr(t, s.w('stay out of reach', 0, s.a + 2.5) - .5, 3.2, eio);
      const vx = 960, vy = 470;
      // corridor walls in perspective with year marks rushing past
      for (let k = 0; k < 9; k++) { const z = ((k + u * 6) % 9) + .5, sc = 2.6 / z, a = clamp(1.2 - z / 9); ctx.strokeStyle = rgba(C.muted, .35 * a); ctx.lineWidth = 2; ctx.strokeRect(vx - 900 * sc, vy - 520 * sc, 1800 * sc, 1040 * sc); }
      const YRS = ['1970', '1980', '1990', '2000', '2010', '2020'];
      YRS.forEach((y, i) => { const z = 6 - i - u * 5.2 + 1.2; if (z < .7 || z > 5) return; const sc = 2.0 / z, side = i % 2 ? 1 : -1; serif(ctx, y, vx + side * 900 * sc * .42, vy - 360 * sc * .35, clamp(1.4 - z / 4.5) * clamp((z - .7) * 2), { size: Math.min(150, 64 * sc), align: 'center', color: C.muted, glowA: 0 }); });
      // the handle recedes, the gripper reaches after it
      const hs = mix(1.0, .22, u), hy = mix(620, vy + 20, u);
      withA(ctx, 1, () => { at(ctx, vx, hy, hs, 0, () => { ctx.fillStyle = '#2b2d6a'; rr(ctx, -330, -120, 660, 240, 10); ctx.fill(); ctx.fillStyle = C.gold; rr(ctx, -170, -14, 340, 28, 14); ctx.fill(); }); });
      gripOpen(ctx, 1260 + 80 * Math.sin(t * .8), 900 - pr(t, s.a, 1.2, eout) * 60, .9, -.5, { open: .8 });
    },
    out: { k: 'cut' },
  });
  return S;
};
