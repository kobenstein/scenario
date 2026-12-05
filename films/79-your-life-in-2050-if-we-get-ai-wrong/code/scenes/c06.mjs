// Film 79 v2 · c06 WAY 4 · THE SLOW SLIDE (D.01–D.19 + C4, BUILDER B2). Plan (docs/shots.md, MOTION §3a, BRIEF):
// Shot 1 'D.01' EXPL: the seal ring of the unsigned agreement (c05) opens into the CHAPTER SPIN WAY 4 · The slow slide (the big cylinder turns
//   with the HUD cylinder). carrier: IRIS through an empty chamber → Shot 2.
// Shot 2 'D.02' SCENE (D.02–D.04): WAY 4 STREET 2050 at the cold end of the day: everything works (crate pods glide, crimson status strips),
//   the 12 residents and you (amber) on the pavements, no lit window · three pale-ink ways struck in turn (ACCIDENT · GERM · WAR) · low on the
//   road, the pods glide past the people. carrier: IRIS around you → Shot 3 (YOU sits where you stood).
// Shot 3 'D.05' EXPL (D.05–D.09, C4): THEN: YOU → WORK → EMPLOYER, TAXES → GOVERNMENT · NOW: the crimson ring takes both lines, yours go pale ·
//   DAVID DUVENAUD's name card under a small screen; the screen becomes the clip plate (C4). carrier: PORTAL OUT into a window of Shot 4.
// Shot 4 'D.10' MIX/SCENE (D.10–D.11): the WAY 4 street, people on it; a pale-ink pushing hand struck out (the people stay) · WOW D.11: the
//   people fade ONE BY ONE (present → pale outline → gone), you last; the pods keep gliding; slow pull back. carrier: IRIS on the last figure.
// Shot 5 'D.12' MIX (D.12–D.13): the street from above as a plan: LAND · WATER · POWER on the lots, the machine ring's lines reach for them ·
//   the exact wording card (Kulveit, Duvenaud et al. 2025). carrier: PORTAL through a lot → Shot 6.
// Shot 6 'D.14' SCENE (D.14–D.16): the WAY 4 street empty at nightfall, the pods still running · MACHINES DO THE WORK ✓ (not the danger) ·
//   lens sweep (a post) into the #74 QUOTE: the same street in 2050 gold, machines working, people on it.
//   carrier: IRIS out of the #74 sun → Shot 7 (the pie sits where the sun was).
// Shot 7 'D.17' EXPL (D.17–D.19): A SHARE (pie, no slice for you) and A SAY (table, no chair for you) → dashed amber: BEFORE YOU HOLD THEM ·
//   TODAY: WORK · TAXES · VOTE, three amber lines from you · they gather into a LEVER on a fulcrum, a sand timer: WHILE IT LASTS.
//   seam → c07 (P.01): out 'cut': scenes/c07.mjs draws drawD17() for its first frames and turns the lever into the four ways.
// Wow: D.11. Hard accents: the strikes (D.03), the plate. Anchors: rows and fenced phrases.
import * as K from '../lib/f79_kit.mjs';
import * as Y from '../lib/f79_cyl.mjs';
import * as X from '../lib/f79_x2.mjs';
import * as B from '../lib/f79v2_b2.mjs';
import * as Wy from '../lib/f79_ways.mjs';
import * as Q from '../lib/f74q_kit.mjs';
import * as QS from '../lib/f74q_street.mjs';
import { street50, look, peopleSpots, resident } from '../lib/f79_street50.mjs';
import { clipPlate, CLIP_RECT } from './clips.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, cam3, aim, camK, project, CARM, AMBER, expoOut, expoIn, quartIO, sineIO } = K;
const { txt, serif, env, RISK, YOU, REST, SUB, PALE, CREAM } = B;
const TAU = Math.PI * 2;
// ---------------------------------------------------------------- the WAY 4 street, graded (cold dusk going to night, no human light)
const FADE_GRADE = (k) => ({ desat: lerp(.66, .8, k), cold: lerp(.72, .92, k), tint: mixHex('#3a4380', '#262c5c', k) });
const YOU_AT = [560, 1050, 250];
function podsAt(t, list) { const out = []; for (const [t0, dir, y, s] of list) { const x = dir < 0 ? 2350 - 260 * (t - t0) : -420 + 220 * (t - t0); if (x > -500 && x < 2450) out.push([x, y, s, dir]); } return out; }
const PODS = [[300, -1, 1000, 1.05], [306.5, 1, 870, .72], [313, -1, 1000, 1.05], [321.2, -1, 1000, 1.05], [324.5, 1, 870, .72], [327.6, -1, 1000, 1.05], [331, 1, 870, .72],
  [352, -1, 1000, 1.05], [355.5, 1, 870, .72], [357.6, -1, 1000, 1.05], [361, 1, 870, .72], [366.5, -1, 1000, 1.05], [370, 1, 870, .72], [373.2, -1, 1000, 1.05], [377, 1, 870, .72]];
export function fadeStreet(ctx, t, cam, o = {}) {
  const night = o.night ?? 0, L = look('fading', lerp(19.9, 21.4, night));
  const you = o.you ?? 0;   // 0 present … 1 gone (pale outline in between)
  return street50(ctx, t, cam, L, { v: 'fading', people: o.people ?? 12, fade: o.fade, lamps: false, grade: FADE_GRADE(night), fore: false,
    near: (c, tt, oo) => { for (const [x, y, s, dir] of podsAt(tt, PODS)) oo.pin(x, y, () => K.pod(c, x, y, s, L, { dir, crates: true, t: tt })); if (o.near) o.near(c, tt, oo); },   // pods glued to the one ground (lib/f79_ground.mjs)
    focus: (c, tt) => { if (o.youShow !== false && you < 1) {
      if (you < .6) { c.save(); c.globalAlpha *= 1 - span(you, 0, .6); K.you(c, tt, YOU_AT[0], YOU_AT[1], YOU_AT[2], { look: .15 * Math.sin(tt * .4) }); c.restore(); }
      const g = Math.sin(Math.PI * span(you, .05, 1)) * .85; if (g > .01) { c.save(); c.globalAlpha *= g; K.figureRaw(c, YOU_AT[0], YOU_AT[1] - 8 * span(you, .3, 1), YOU_AT[2], { look: 0 }, B.PALEFIG, false); c.restore(); } }
      if (o.focus) o.focus(c, tt); } });
}
// ---------------------------------------------------------------- D.17–D.19 (exported: c07 continues this picture for its first frames)
const PIE = [600, 470, 190], TBL = [1380, 470], NODE_Y = [300, 520, 740], LEV = { x: 1010, y: 640, len: 1040 };
export function d17Times(T, R) {
  const G = (ph, row, n = 0) => T.G(ph, n, R[row] - .2);
  return { t17: R['D.17'], t18: R['D.18'], t19: R['D.19'], p1: R['P.01'], wBefore: G('before', 'D.17'), wShare: G('share', 'D.17'), wSay: G('say', 'D.17'),
    wToday: G('today', 'D.18'), wWork: G('work', 'D.18'), wTaxes: G('taxes', 'D.18'), wVote: G('vote', 'D.18'), wLev: G('leverage', 'D.19'), wWhile: G('while', 'D.19') };
}
// the lever's geometry at time t (c07 morphs it): returns { x, y, len, tilt, run, u }
export function leverAt(t, m) { const g = quartIO(span(t, m.t19 - .1, m.t19 + .9)); return { x: LEV.x, y: LEV.y, len: LEV.len, tilt: lerp(0, -.6, expoOut(span(t, m.wLev - .2, m.wLev + 1.2))) + .03 * Math.sin(t * .9), run: span(t, m.wWhile - .3, m.p1 + 8), u: g }; }
export function drawD17(ctx, t, T, R, o = {}) {
  const m = d17Times(T, R), ex = o.exit ?? 0;   // ex: c07's morph out (0..1)
  K.dusk(ctx, t, { glow: [W * .5, H * .45] });
  // A SHARE · A SAY (D.17), then they gather into you (D.18)
  const gather = quartIO(span(t, m.t18 - .3, m.t18 + .6)), gx = (x) => lerp(x, 520, gather), gy = (y) => lerp(y, 520, gather), gk = 1 - gather;
  if (gk > .01) {
    B.pie(ctx, t, gx(PIE[0]), gy(PIE[1]), PIE[2] * gk, { u: span(t, m.t17 - .1, m.t17 + .7), slices: [{ v: 58, col: RISK }, { v: 42, col: REST }], you: 16, gap: span(t, m.wShare - .2, m.wShare + .4) });
    K.zoomed({ k: .5 * gk, e: gx(TBL[0]) - TBL[0] * .5 * gk, f: gy(TBL[1]) - TBL[1] * .5 * gk }, () => {
      X.table(ctx, t, { x: TBL[0], y: TBL[1], felt: span(t, m.t17, m.t17 + .8), players: 1 });
      const ch = span(t, m.wSay - .2, m.wSay + .4); if (ch > 0) K.scr(ctx, (c) => { c.save(); c.setLineDash([8, 7]); c.lineDashOffset = -t * 8; c.strokeStyle = rgba(YOU, ch); c.lineWidth = 4; c.fillStyle = rgba(YOU, .12 * ch); c.beginPath(); c.ellipse(TBL[0] + 340, TBL[1] + 330, 40, 33, 0, 0, 7); c.fill(); c.stroke(); c.restore(); });
    });
    const lo = 1 - span(t, m.t18 - .5, m.t18 - .1);
    txt(ctx, 'MACHINES', PIE[0] + 210, PIE[1] - 160, span(t, m.t17 + .2, m.t17 + .7) * lo, { size: 22, col: SUB });
    txt(ctx, 'THEIR OWNERS', PIE[0] - 200, PIE[1] + 220, span(t, m.t17 + .3, m.t17 + .8) * lo, { size: 22, col: SUB, align: 'right' });
    txt(ctx, 'NO SLICE FOR YOU', PIE[0], PIE[1] + 270, env(t, m.t17 + .5, m.wShare, .5, .3), { size: 26, align: 'center' });
    txt(ctx, 'NO CHAIR FOR YOU', TBL[0], PIE[1] + 270, env(t, m.t17 + .8, m.wSay, .5, .3), { size: 26, align: 'center' });
    txt(ctx, 'A SHARE', PIE[0], PIE[1] + 270, span(t, m.wShare - .1, m.wShare + .4) * lo, { size: 30, align: 'center', col: '#ffd9a8' });
    txt(ctx, 'A SAY', TBL[0], PIE[1] + 270, span(t, m.wSay - .1, m.wSay + .4) * lo, { size: 30, align: 'center', col: '#ffd9a8' });
    txt(ctx, 'BEFORE YOU HOLD THEM', W / 2, 190, span(t, m.wBefore - .1, m.wBefore + .5) * lo, { size: 30, align: 'center' });
  }
  // TODAY: you, three amber lines WORK · TAXES · VOTE (D.18) → they gather into the LEVER (D.19)
  const lv = leverAt(t, m), you = span(t, m.t18 - .1, m.t18 + .6);
  if (you > 0) {
    const ys = 520 - 50 * lv.u, yx = lerp(520, 420, lv.u);
    txt(ctx, 'TODAY', 300, 200, env(t, m.wToday - .1, m.t19 + .2, .5, .4) * (1 - ex), { size: 26, col: SUB });
    const lab = ['WORK', 'TAXES', 'VOTE'], wt = [m.wWork, m.wTaxes, m.wVote];
    K.scr(ctx, (c) => {
      c.globalAlpha = 1 - ex;
      for (let i = 0; i < 3; i++) { const u = span(t, wt[i] - .3, wt[i] + .4); if (u <= 0) continue;
        const end = [lerp(1320, lerp(LEV.x + LEV.len * .48, LEV.x + LEV.len * .1, i / 2), lv.u), lerp(NODE_Y[i], LEV.y + (i - 1) * 8, lv.u)];
        const st = [lerp(yx + 130, LEV.x - LEV.len * .45, lv.u), lerp(ys - 20 + (i - 1) * 30, LEV.y + (i - 1) * 8, lv.u)];
        B.needLine(c, st[0], st[1], end[0], end[1], u * (1 - lv.u * .0), rgba(YOU, lerp(1, .0, span(lv.u, .7, 1))), 5); }
    });
    for (let i = 0; i < 3; i++) { const u = span(t, wt[i] - .2, wt[i] + .4); if (u <= 0) continue;
      const lx = lerp(1360, LEV.x - LEV.len * .45 + i * 160 + 40, lv.u), ly = lerp(NODE_Y[i] + 10, LEV.y - 34 - (i - 1) * 0, lv.u);
      txt(ctx, lab[i], lx, ly, u * (1 - ex), { size: lerp(36, 24, lv.u), col: '#ffd9a8' }); }
    if (lv.u > 0) { B.lever(ctx, t, LEV.x, LEV.y, LEV.len, lv.tilt * (1 - ex), lv.u * (1 - ex));
      txt(ctx, 'LEVERAGE', LEV.x + 200, LEV.y + 170, span(t, m.wLev - .1, m.wLev + .4) * (1 - ex), { size: 30 });
      B.sandTimer(ctx, t, 1660, 380, 1.1, lv.run, span(t, m.wWhile - .5, m.wWhile) * (1 - ex));
      txt(ctx, 'WHILE IT LASTS', 1660, 520, span(t, m.wWhile - .1, m.wWhile + .4) * (1 - ex), { size: 26, align: 'center' }); }
    B.youNode(ctx, t, yx, ys, you * (1 - ex), 0, { r: 110 });
  }
}
export default function c06(T, R) {
  const r = (id) => R[id], G = (ph, row, n = 0) => T.G(ph, n, R[row] - .2);
  // ================================================================ SHOT 1 · D.01 chapter spin WAY 4
  const d1 = r('D.01'), d2 = r('D.02');
  const CH = { x: 560, y: 440, r: 220 };
  const chamberIris = (t) => { const rot = B.hudRot(t, R).a, n = (((-Math.round(rot / (TAU / 6))) % 6) + 6) % 6, i = n === 0 ? 1 : n; return Y.chamberAt(CH.x, CH.y, CH.r, rot, i); };
  const D01 = {
    id: 'D.01',
    draw(ctx, t, s) {
      K.dusk(ctx, t, { glow: [W * .45, H * .42] });
      const rot = B.hudRot(t, R), g = expoOut(span(t, d1 - .4, d1 + .5));
      K.scr(ctx, (c) => Y.cylinder(c, t, CH.x, CH.y, CH.r * lerp(.7, 1, g), { rot: rot.a, spd: rot.v, loaded: 0, glow: .8 }));
      const WC = Wy.cards(T, R)[3];   // the chapter card WAY 4 OF 4 · The slow slide (lib/f79_ways.mjs)
      Wy.cardText(ctx, t, 3, WC.txt, WC.txtOut, { sub: 'IF NOTHING GOES WRONG AT ALL', subAt: G('wrong', 'D.01') - .2 });
    },
    out: { k: 'iris', c: (t) => chamberIris(t), lead: .55, dur: 1.5, pushA: .6, rim: '#b8c4f0' },
  };
  // ================================================================ SHOT 2 · WAY 4 street (D.02–D.04)
  const d3 = r('D.03'), d4 = r('D.04'), d5 = r('D.05');
  const camS2 = (t) => camK(t, [
    [d2 - .6, cam3({ z: 260, x: 220, y: -30 })],
    [d3 + .2, cam3({ z: 120, x: 260, y: -60 })],
    [d4 - .2, cam3({ z: 60, x: 200, y: -50 })],
    [d4 + 1.0, cam3({ z: 520, x: 120, y: 120 }), 'q'],   // low on the road: the pods glide past the people
    [d5 - .2, cam3({ z: 600, x: 80, y: 130 })],
  ], .8);
  const youScr = (cam) => { const p = project(cam, 1700, YOU_AT[0], YOU_AT[1] - YOU_AT[2] * .5); return p ? [p[0], p[1], YOU_AT[2] * .62 * p[2]] : [W / 2, H / 2, 80]; };
  const D02 = {
    id: 'D.02',
    draw(ctx, t, s) {
      const cam = camS2(t);
      fadeStreet(ctx, t, cam, { night: 0 });
      // D.03: three ways that need something to go wrong, as pale ink, struck in turn
      const items = [['ACCIDENT', G('accident', 'D.03')], ['GERM', G('germ', 'D.03')], ['WAR', G('war', 'D.03')]];
      const inU = span(t, d3 - .35, d3 + .3), wU = span(t, d4 - .3, d4 + .6);
      if (inU > 0 && wU < 1) K.scr(ctx, (c) => {
        c.save(); const wx = lerp(-60, W + 60, quartIO(wU)); c.beginPath(); c.rect(wx, -10, W + 80, H + 20); c.clip();
        items.forEach(([w, tw], i) => { const x = 560 + i * 400, y = 250, a = expoOut(span(inU, i * .15, .6 + i * .15));
          c.strokeStyle = rgba(PALE, .85 * a); c.lineWidth = 4; c.lineCap = 'round'; c.lineJoin = 'round';
          if (i === 0) { c.beginPath(); c.arc(x, y, 46, 0, 7); c.stroke(); K.strokeIn(c, [[x - 10, y - 30], [x + 8, y - 4], [x - 8, y + 4], [x + 10, y + 30]], a); }
          if (i === 1) { c.beginPath(); c.arc(x, y, 34, 0, 7); c.stroke(); for (let k = 0; k < 10; k++) { const an = k * TAU / 10 + .2; c.beginPath(); c.moveTo(x + Math.cos(an) * 36, y + Math.sin(an) * 36); c.lineTo(x + Math.cos(an) * 52, y + Math.sin(an) * 52); c.stroke(); c.beginPath(); c.arc(x + Math.cos(an) * 56, y + Math.sin(an) * 56, 4, 0, 7); c.stroke(); } }
          if (i === 2) { for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(x + sd * 70, y); c.lineTo(x + sd * 14, y); c.stroke(); c.beginPath(); c.moveTo(x + sd * 28, y - 14); c.lineTo(x + sd * 12, y); c.lineTo(x + sd * 28, y + 14); c.stroke(); } }
          K.glowText(c, w, x, y + 110, { size: 26, weight: 600, align: 'center', col: PALE, glow: false, a });
          const su = span(t, tw - .1, tw + .3); if (su > 0) { c.save(); c.strokeStyle = CARM.hot; c.lineWidth = 7; c.lineCap = 'round'; K.strokeIn(c, [[x - 100, y + 120], [x + 100, y - 70]], expoOut(su)); c.restore(); } });
        c.restore();
        if (wU > 0 && wU < 1) { c.globalCompositeOperation = 'lighter'; c.fillStyle = K.lin(c, wx - 70, 0, wx + 70, 0, [[0, rgba(PALE, 0)], [.5, rgba('#dfe6ff', .2 * Math.sin(Math.PI * wU))], [1, rgba(PALE, 0)]]); c.fillRect(wx - 70, 0, 140, H); }
      });
      txt(ctx, 'EVERYTHING WORKS', W / 2, 200, env(t, G('Everything', 'D.04') - .1, d5 - .1, .5, .35), { size: 30, align: 'center' });
    },
    out: { k: 'iris', c: (t) => { const c = youScr(camS2(t)), k = Math.max(.05, span(t, r('D.05') - .6, r('D.05') - .1)); return [c[0], c[1], c[2] * k]; }, lead: .6, dur: 1.5, pushA: .5, rim: '#ffd9a8' },
  };
  // ================================================================ SHOT 3 · the need mechanism + Duvenaud + C4 (D.05–D.09, C4)
  const d6 = r('D.06'), d7 = r('D.07'), d8 = r('D.08'), d9 = r('D.09'), c4 = T.clip('C4'), d10 = r('D.10');
  const wWork = G('work', 'D.06'), wTax = G('taxes', 'D.07'), wMach = G('machines', 'D.08'), wWork2 = G('work', 'D.08'), wTax2 = G('taxes', 'D.08');
  const YN = [560, 560], EMP = [1360, 360], GOV = [1360, 740], RING = [960, 200];
  const PLATE0 = [1080, 260, 640, 360];
  const D05 = {
    id: 'D.05',
    draw(ctx, t, s) {
      K.dusk(ctx, t, { glow: [W * .45, H * .5] });
      const away = quartIO(span(t, d9 - .3, d9 + .9)), mk = lerp(1, .55, away), m = { k: mk * (1 + .015 * sineIO(span(t, d5, d9))), e: 0, f: 0 }; m.e = lerp(0, 80, away); m.f = lerp(0, 240, away);
      K.zoomed(m, () => {
        txt(ctx, 'THEN', 300, 200, env(t, d5 + .2, d8 + .1, .5, .4), { size: 30, col: SUB });
        txt(ctx, 'NOW', 300, 200, env(t, d8 + .05, c4.start - .2, .45, .45), { size: 30, col: '#ff9ab0' });
        const pale = span(t, wWork2, wTax2 + .5);
        K.scr(ctx, (c) => {
          B.needLine(c, YN[0] + 130, YN[1] - 40, EMP[0] - 160, EMP[1], span(t, wWork - .4, wWork + .3), rgba(mixHex(YOU, PALE, span(t, wWork2 - .1, wWork2 + .5)), lerp(1, .4, span(t, wWork2 - .1, wWork2 + .5))), 5);
          B.needLine(c, YN[0] + 130, YN[1] + 30, GOV[0] - 160, GOV[1], span(t, wTax - .4, wTax + .3), rgba(mixHex(YOU, PALE, span(t, wTax2 - .1, wTax2 + .5)), lerp(1, .4, span(t, wTax2 - .1, wTax2 + .5))), 5);
          const ru = span(t, wMach - .5, wMach + .2); if (ru > 0) { B.labRing(c, t, RING[0], lerp(-80, RING[1], expoOut(ru)), 46, RISK, 1);
            B.needLine(c, RING[0] + 50, RING[1] + 20, EMP[0] - 150, EMP[1] - 20, span(t, wWork2 - .3, wWork2 + .3), RISK, 5);
            B.needLine(c, RING[0] + 20, RING[1] + 50, GOV[0] - 150, GOV[1] - 20, span(t, wTax2 - .3, wTax2 + .3), RISK, 5); }
        });
        txt(ctx, 'WORK', lerp(YN[0], EMP[0], .5) - 40, lerp(YN[1], EMP[1], .5) - 52, span(t, wWork - .1, wWork + .4), { size: 30, align: 'center', col: '#ffd9a8' });
        txt(ctx, 'TAXES', lerp(YN[0], GOV[0], .5) - 40, lerp(YN[1], GOV[1], .5) - 20, span(t, wTax - .1, wTax + .4), { size: 30, align: 'center', col: '#ffd9a8' });
        B.node(ctx, t, EMP[0], EMP[1], 'EMPLOYER', span(t, d6 - .1, d6 + .5));
        B.node(ctx, t, GOV[0], GOV[1], 'GOVERNMENT', span(t, d7 - .1, d7 + .5), { w: 330 });
        B.youNode(ctx, t, YN[0], YN[1], span(t, d5 - .9, d5 + .2), pale * .85, { r: 120 });
      });
      // D.09: the name card under a small screen; the screen grows into the clip plate (C4) and stays until it folds into the street
      const nu = env(t, d9 + .2, c4.start + .3, .6, .45);
      serif(ctx, 'David Duvenaud', PLATE0[0], PLATE0[1] + PLATE0[3] + 90, 64, nu);
      txt(ctx, 'UNIVERSITY OF TORONTO · FORMER TEAM LEAD AT AN AI LAB', PLATE0[0], PLATE0[1] + PLATE0[3] + 136, nu, { size: 22, col: SUB });
      const su = expoOut(span(t, d9 + .4, d9 + 1.2));
      if (su > 0) { const pm = sineIO(span(t, c4.start - .1, c4.start + .9));
        const from = [PLATE0[0] + PLATE0[2] / 2 * (1 - su), PLATE0[1] + PLATE0[3] / 2 * (1 - su), PLATE0[2] * su, PLATE0[3] * su];
        K.scr(ctx, () => clipPlate(ctx, t, T, 'C4', from, pm)); }
    },
    out: { k: 'fn', lead: .1, dur: 1.4, fn: (ctx, u, dA, dB, t) => B.portalOut(ctx, u, winRect(camS4(t)), dA, dB, { rim: '#b8c4f0' }) },
  };
  // ================================================================ SHOT 4 · D.10–D.11 the street, the hand, the people fade one by one
  const d11 = r('D.11'), d12 = r('D.12');
  const WIN = [1741, 430, 112, 88];
  const camS4 = (t) => camK(t, [
    [d10 - .2, cam3({ z: -120, y: -80, x: -40 })],
    [d11 - .1, cam3({ z: -60, y: -90, x: -30 })],
    [d12 - .3, cam3({ z: -420, y: -150, x: -10 })],
  ], .8);
  const winRect = (cam) => { const p = project(cam, 2600, WIN[0], WIN[1]); return p ? [p[0], p[1], WIN[2] * p[2], WIN[3] * p[2]] : [W / 2, H / 2, 60, 40]; };
  // fade order: far to near, you last (index 12)
  const ORDER = [5, 9, 6, 3, 10, 7, 4, 2, 11, 0, 8, 1];
  const fadeAt = (i) => d11 + .05 + ORDER.indexOf(i) * .13, youFade = () => d11 + .05 + 12 * .13 + .1;
  const fd = (t, i) => span(t, fadeAt(i), fadeAt(i) + .7);
  const D10 = {
    id: 'D.10',
    draw(ctx, t, s) {
      const cam = camS4(t), wPush = G('pushes', 'D.10');
      fadeStreet(ctx, t, cam, { night: .25 * span(t, d10, d12), fade: (i) => fd(t, i), you: span(t, youFade(), youFade() + .8),
        near: (c, tt) => { // the window that held the plate: a screen that goes out (a line, then dark)
          const off = span(tt, d10 + .5, d10 + .9), [x, y, w, h] = WIN; if (off < 1) { const k = 1 - expoIn(off); c.fillStyle = K.lin(c, 0, y, 0, y + h, [[0, '#26407e'], [1, '#0b1236']]); c.fillRect(x, y + h / 2 - h / 2 * k, w, Math.max(1.5, h * k)); } } });
      // D.10: a pale-ink pushing hand (it never touches anyone), struck out; the people stay
      const hu = span(t, d10 - .2, d10 + .4), wu = span(t, G('street', 'D.10') + .2, d11 + .1);
      if (hu > 0 && wu < 1) { const p = project(cam, 2600, 1390, 860); if (p) K.scr(ctx, (c) => { c.save(); const wx = lerp(-60, W + 60, quartIO(wu)); c.beginPath(); c.rect(wx, -10, W + 80, H + 20); c.clip();
        c.translate(p[0] - 150 * p[2], p[1] - 60 * p[2]); c.scale(p[2] * 1.3, p[2] * 1.3); c.strokeStyle = rgba(PALE, .85 * expoOut(hu)); c.lineWidth = 4; c.lineCap = 'round'; c.lineJoin = 'round';
        c.beginPath(); c.roundRect(-40, -50, 80, 90, 18); c.stroke(); for (let k = 0; k < 4; k++) { c.beginPath(); c.roundRect(-38 + k * 20, -110 + Math.abs(k - 1.5) * 10, 16, 64, 8); c.stroke(); } c.beginPath(); c.moveTo(-40, 0); c.quadraticCurveTo(-80, -10, -84, -40); c.stroke();
        c.beginPath(); c.moveTo(-10, 40); c.lineTo(-30, 120); c.moveTo(30, 40); c.lineTo(40, 120); c.stroke();
        c.restore(); B.strike(c, [[p[0] - 260 * p[2], p[1] + 40 * p[2]], [p[0] - 20 * p[2], p[1] - 230 * p[2]]].map(([a, b]) => [a, b]), span(t, wPush - .1, wPush + .3), 7); }); }
      txt(ctx, 'NOBODY PUSHES', W / 2, 190, env(t, wPush - .1, d11 - .05, .5, .35), { size: 30, align: 'center' });
      txt(ctx, 'THEY STOP NEEDING YOU', W / 2, 190, env(t, G('needing', 'D.11') - .1, d12 - .1, .5, .35), { size: 30, align: 'center' });
    },
    out: { k: 'iris', c: (t) => youScr(camS4(t)), lead: .35, dur: 1.4, pushA: .5, rim: '#b8c4f0' },
  };
  // ================================================================ SHOT 5 · D.12–D.13 the plan from above, the wording card
  const d13 = r('D.13'), d14 = r('D.14');
  const PL = { x: 620, y: 540, s: .62 };
  const lot = (i) => { const [side, k] = X.PLAN.houses[i]; return [PL.x + side * 190 * PL.s, PL.y + (-X.PLAN.h / 2 + 90 + k * 165) * PL.s]; };
  const tags = [[1, 'LAND', G('land', 'D.12')], [8, 'WATER', G('water', 'D.12')], [10, 'POWER', G('power', 'D.12')]];
  const PLAN_RING = [1220, 300];
  const D12 = {
    id: 'D.12',
    draw(ctx, t, s) {
      K.dusk(ctx, t, { glow: [W * .4, H * .5] });
      const sh = quartIO(span(t, d13 - .4, d13 + .6)), m = { k: lerp(1, .78, sh), e: 0, f: 0 }; m.e = lerp(0, -120, sh); m.f = lerp(0, 110, sh);
      K.zoomed(m, () => {
        X.plan(ctx, t, { x: PL.x, y: PL.y, s: PL.s, u: span(t, d12 - .6, d12 + .4), lit: 0 });
        // the pale outline of the last resident (you) stands where the iris opened
        const ru = span(t, d12 + .2, d12 + .8);
        K.scr(ctx, (c) => { if (ru > 0) B.labRing(c, t, PLAN_RING[0], PLAN_RING[1], 46 * expoOut(ru), RISK, 1);
          tags.forEach(([i, w, tw]) => { const u = span(t, tw - .35, tw + .3); if (u <= 0) return; const [lx, ly] = lot(i);
            c.strokeStyle = rgba(RISK, .8); c.lineWidth = 3; c.setLineDash([10, 8]); c.lineDashOffset = -t * 30; K.strokeIn(c, [[PLAN_RING[0] - 40, PLAN_RING[1] + 20], [lerp(PLAN_RING[0], lx, .5), lerp(PLAN_RING[1], ly, .5) - 60], [lx + 40, ly]], expoOut(u)); c.setLineDash([]);
            c.fillStyle = rgba(RISK, .25 * u); c.beginPath(); c.roundRect(lx - 50, ly - 36, 100, 72, 6); c.fill(); });
        });
        tags.forEach(([i, w, tw]) => { const [lx, ly] = lot(i); txt(ctx, w, lx, ly + 10, span(t, tw - .1, tw + .4), { size: 26, align: 'center' }); });
      });
      B.src(ctx, 'LAND · WATER · POWER: EXAMPLES, NOT FROM THE PAPER', span(t, d12 + 1, d12 + 1.6) * (1 - span(t, d13 - .4, d13)));
      X.quote(ctx, t, { x: 1000, y: 300, w: 780, size: 50, u: span(t, d13 - .1, d13 + 1.6) * (1 - span(t, d14 - .6, d14 - .1)), text: 'could plausibly lead to human extinction or similar outcomes', who: 'KULVEIT, DUVENAUD ET AL. · GRADUAL DISEMPOWERMENT · 2025' });
    },
    out: { k: 'portal', win: () => { const t = d14 - .5, sh = 1, mk = .78, [lx, ly] = lot(6), w = 160 * PL.s, h = 116 * PL.s; return [lx * mk - 120 - w / 2 * mk, ly * mk + 110 - h / 2 * mk, w * mk, h * mk]; }, lead: .5, dur: 1.4 },
  };
  // ================================================================ SHOT 6 · D.14–D.16 the empty street at nightfall → the #74 quote
  const d15 = r('D.15'), d16 = r('D.16'), d17 = r('D.17');
  const camS6 = (t) => camK(t, [
    [d14 - .5, cam3({ z: -500, y: -240, x: 0 })],
    [d16 - .3, cam3({ z: -380, y: -200, x: 30 })],
    [d17 + .2, cam3({ z: -330, y: -190, x: 40 })],
  ], .7);
  const L74 = Q.hourLook(10.5);
  const draw74 = (ctx, t, cam) => QS.street(ctx, t, cam, L74, { walkers: true, apples: true, bayTrees: 1, kids: true, roofBot: 1, fore: false });
  const sun74 = (cam) => { const p = project(cam, 40000, L74.sun[0], L74.sun[1]); return p ? [p[0], p[1], 70 * p[2]] : [W / 2, 200, 30]; };
  const D14 = {
    id: 'D.14',
    draw(ctx, t, s) {
      const cam = camS6(t), sw = span(t, d16 - .75, d16 + 1.05);
      const cold = () => fadeStreet(ctx, t, cam, { night: lerp(.5, 1, span(t, d14 - .5, d16)), people: 0, youShow: false });
      if (sw <= 0) cold(); else if (sw >= 1) draw74(ctx, t, cam);
      else K.sweep(ctx, sw, () => cold(), () => draw74(ctx, t, cam), { dir: -1, kind: 'post', col: '#0d1230' });
      txt(ctx, 'NOBODY HAS A REASON TO KEEP IT', W / 2, 180, env(t, G('reason', 'D.14') - .1, d15 - .05, .5, .35), { size: 28, align: 'center' });
      const mu = env(t, d15 + .2, d16 - .2, .5, .35);
      txt(ctx, 'MACHINES DO THE WORK', W / 2 + 30, 180, mu, { size: 32, align: 'center' });
      B.tick(ctx, W / 2 - 260, 168, 40, span(t, G('work', 'D.15') - .2, G('work', 'D.15') + .3) * (mu > .02 ? 1 : 0));
      txt(ctx, 'NOT THE DANGER', W / 2 + 30, 230, mu * span(t, G('work', 'D.15') - .1, G('work', 'D.15') + .4), { size: 24, align: 'center', col: SUB });
      const qa = env(t, d16 + .45, d17 + .3, .5, .35);
      txt(ctx, 'QUOTE · FILM #74 · IF WE GET AI RIGHT', W / 2, 180, qa, { size: 26, align: 'center', col: '#5a3a16' });
      txt(ctx, 'THEY DO IT TOO', W / 2, 232, qa * span(t, G('too', 'D.16') - .2, G('too', 'D.16') + .3), { size: 30, align: 'center', col: '#3a2410' });
    },
    out: { k: 'fn', lead: .75, dur: 2.4, fn: (ctx, u, dA, dB, t) => { const c = sun74(camS6(t)); B.irisLin(ctx, u, [c[0], c[1], c[2] * .5], dA, dB, { pushA: .4, rim: '#ffe2a0' }); } },
  };
  // ================================================================ SHOT 7 · D.17–D.19 (drawD17, exported for c07)
  const D17 = { id: 'D.17', draw: (ctx, t) => drawD17(ctx, t, T, R), out: { k: 'cut' } };
  return [D01, D02, D05, D10, D12, D14, D17];
}
