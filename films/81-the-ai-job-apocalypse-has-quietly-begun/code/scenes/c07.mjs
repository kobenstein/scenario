// Film 81 · c07 SUBSCRIBE · 2030 · THE SIGN IS LIFTED (4.01–4.21, B2). Opens right after MR 3 on the place of the dark middle door.
// S1 '4.01' SUBSCRIBE 1: the middle door's place opens into a wide light, small figures walk toward it, you among them · 4.02 a figure
//    knocking at door 1 turns toward the light · 4.03 the light warms · 4.04 SUBSCRIBE (small caps, no button)
//                                                                          carrier: PULL, the whole light shrinks into the timeline's start point →
// S2 '4.05' ONE ANSWER: a point · 4.06 DARIO AMODEI name card (as reported by Axios, May 28, 2025), the countdown bar starts at MAY 2025 ·
//    4.07 100 entry-level desks, 50 go dark (Axios's paraphrase, no quotation marks) · 4.08 the bar runs out at 2030      carrier: 2030 opens →
// S3 '4.09' HE BUILDS IT · CRITICS: SPREADING FEAR                         carrier: pan right →
// S4 '4.10' the calm line, the next downturn and the bigger wave (Goldman, schematic)   carrier: the dip opens onto the street →
// S5 '4.11' GOOD TIMES: one door closes softly · 4.12 HARD TIMES: storm light, two doors walled up      carrier: pixel-matched seam (cut) →
// S6 '4.13' SCENARIO · 2030 (the year rolls, settles top left) · 4.14 a graduate at a closed door: NO FIRST JOB   carrier: PORTAL into the door →
// S7 '4.15' the office of experts, the beginners' desks empty · 4.16 it hums · 4.17 the experts leave, their lamps go out  carrier: IRIS from the last lamp →
// S8 '4.18' ANCHOR the glass door · 4.19 someone inside holds the NOT HIRING sign, turns it out · 4.20 turns it over and lifts it off ·
//    4.21 the door opens a hand's width, gold light on the street      out (B2 → B3): revealFn from the door's glass into A NEW DOOR
import * as K from '../lib/f81_kit.mjs';
import * as B2 from '../lib/f81_b2.mjs';
import { C06_CAM } from './c06.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, bump, big, caps, measure, GOLD, STEEL, AMBER, CYAN, NIGHT, INK, PAPER, GD, STREET } = K;
const src = (ctx, s, u) => K.source(ctx, s, u);
const HS = B2.HS;

export default async function c07(Tm, R) {
  // ================================================================ S1 subscribe: the light where the middle door was
  const D2 = [STREET.xs[1] - STREET.w / 2, STREET.gy - STREET.h, STREET.w, STREET.h], OPEN = [560, 300, 800, 500];
  const TL = { x0: 260, x1: 1660, y: 330 };
  const S1 = { id: '4.01', pre: R['4.01'] - Tm.MR(3), out: { k: 'pull', lead: .6, dur: 1.5, win: [TL.x0 - 40, TL.y - 22, 80, 44], radius: 6, fadeFrom: .55, fadeTo: .97 },
    draw(ctx, t, s) {
      const a = s.a, t2 = s.r('4.02'), t3 = s.r('4.03'), t4 = s.r('4.04'), tSub = s.w('subscribe');
      const cam = { ...C06_CAM, x: K.drift(t, 3, 9), z: 1 + .04 * sineIO(span(t, a + 1, s.b + .5)) };
      const op = expoOut(span(t, a + .05, a + 1.6)), warm = span(t, t3 - .2, t3 + .8);
      // the street stays, its doors dark; the light opens where door 2 was
      K.street(ctx, t, { cam, lit: [0, 0, 0], shut: [1, 1, 1], nums: 0, a: 1 - .35 * op });
      const r = [lerp(D2[0], OPEN[0], op), lerp(D2[1], OPEN[1], op), lerp(D2[2], OPEN[2], op), lerp(D2[3], OPEN[3], op)];
      K.view(ctx, cam, 1, () => {
        const col = mixHex(P.core1, GOLD.lit, .35 * warm);
        K.halo(ctx, r[0] + r[2] / 2, r[1] + r[3] * .5, r[2] * .9, .35 + .1 * warm, rgba(col, 1), '#ffffff');
        ctx.fillStyle = K.lin(ctx, 0, r[1], 0, r[1] + r[3], [[0, mixHex(col, GOLD.base, .45)], [.55, mixHex(col, GOLD.lit, .3)], [1, mixHex(col, '#ffffff', .35)]]); ctx.beginPath(); ctx.roundRect(r[0], r[1], r[2], r[3], 4); ctx.fill();
        ctx.save(); ctx.beginPath(); ctx.rect(r[0], r[1], r[2], r[3]); ctx.clip(); ctx.fillStyle = K.rad(ctx, r[0] + r[2] / 2, r[1] + r[3] * .72, r[2] * .55, [[0, rgba('#ffffff', .45)], [1, rgba('#ffffff', 0)]]); ctx.fillRect(r[0], r[1], r[2], r[3]);
        ctx.fillStyle = rgba(GOLD.shade, .22); ctx.beginPath(); ctx.moveTo(r[0], r[1] + r[3]); ctx.lineTo(r[0] + r[2] * .2, r[1] + r[3] * .78); ctx.lineTo(r[0] + r[2] * .8, r[1] + r[3] * .78); ctx.lineTo(r[0] + r[2], r[1] + r[3]); ctx.closePath(); ctx.fill(); ctx.restore();
        // the light on the ground
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 0, STREET.gy, 0, STREET.gy + 260, [[0, rgba(col, .35 * op)], [1, rgba(col, 0)]]);
        ctx.beginPath(); ctx.moveTo(r[0], STREET.gy); ctx.lineTo(r[0] + r[2], STREET.gy); ctx.lineTo(r[0] + r[2] + 420, STREET.gy + 260); ctx.lineTo(r[0] - 420, STREET.gy + 260); ctx.closePath(); ctx.fill(); ctx.restore();
        // small figures walk toward the light from both sides; you among them (yellow)
        const walkers = [[-1, 0, 160], [-1, .5, 120], [1, .2, 150], [1, .7, 130], [-1, 1.1, 140]];
        walkers.forEach(([side, d0, h], i) => { const k = span(t, a + .4 + d0, a + 7.5 + d0); if (k <= 0) return; const x0 = side < 0 ? 120 + i * 40 : 1800 - i * 30, x1 = 960 + side * (130 + i * 30);
          const x = lerp(x0, x1, sineIO(k)); ctx.save(); ctx.globalAlpha *= clamp(k * 4); K.person(ctx, x, STREET.gy + 8, h * .9, { pose: 'walk', walk: t * 4 + i, dir: -side, light: 1, long: i % 2 === 0 }); ctx.restore(); });
        const yk = span(t, a + .2, a + 6.5); K.you(ctx, lerp(1560, 1110, sineIO(yk)), STREET.gy + 8, 128, yk < 1 ? { pose: 'walk', walk: t * 4, dir: -1, back: .6 } : { pose: 'stand', dir: -1, look: .3, back: .7 });
        // 4.02: at door 1 someone is still knocking, then turns toward the light
        const turn = span(t, s.w('knocking') - .1, s.w('knocking') + .5), go = span(t, t3, t4 + 1.4);
        const kn = Math.max(0, Math.sin((t - t2) * 9)) * span(t, t2 - .4, t2) * (1 - turn);
        K.person(ctx, lerp(STREET.xs[0] + 150, 760, sineIO(go)), STREET.gy + 8, 150, go > 0 ? { pose: 'walk', walk: t * 4, dir: 1, light: 1 } : { pose: 'stand', dir: turn > .5 ? 1 : -1, look: .25, light: 1, armR: turn < .5 ? [2.0 - .25 * kn, 2.3 - .25 * kn] : undefined });
      });
      caps(ctx, 'SUBSCRIBE', 960, 850, span(t, tSub - .2, tSub + .3), { size: 24, align: 'center', col: P.cream, spacing: .4 });
    } };

  // ================================================================ S2 one answer: the countdown to 2030 · 100 entry-level desks, half go dark
  const MON = (y, m) => (y - 2025) * 12 + (m - 5);   // months after MAY 2025
  const tx = (mo) => lerp(TL.x0, TL.x1, mo / 60), NOW = MON(2026, 12);
  const GRID = { x: 300, y: 560, cols: 20, rows: 5, dx: 66, dy: 58, s: 40 };
  const S2 = { id: '4.05', out: { k: 'fn', lead: .5, dur: 1.15, fn: K.revealFn([TL.x1 - 300, 160, 340, 150], { edge: GOLD.lit, radius: 8 }) },
    draw(ctx, t, s) {
      const t6 = s.r('4.06'), t7 = s.r('4.07'), t8 = s.r('4.08'), tClock = s.w('clock'), tDis = s.w('disappear'), tRuns = s.w('runs out'), tThirty = s.w('thirty');
      K.ground(ctx, t, { glow: [960, 440, 1100, .38], stars: 40 });
      // the point (4.05) → the bar (from "clock")
      const pu = span(t, s.a - .3, s.a + .4); ctx.fillStyle = rgba(GOLD.core, pu); ctx.beginPath(); ctx.arc(TL.x0, TL.y, 9 + 3 * Math.sin(t * 2), 0, 7); ctx.fill(); K.halo(ctx, TL.x0, TL.y, 70, .3 * pu, rgba(GOLD.lit, 1), GOLD.core);
      caps(ctx, 'ONE ANSWER', TL.x0 + 30, TL.y - 30, span(t, s.w('one answer') - .2, s.w('one answer') + .3) * (1 - span(t, tClock - .4, tClock)), { size: 22, col: P.cream });
      const bu = span(t, tClock - .3, tClock + .9);
      if (bu > 0) { const xe = lerp(TL.x0, TL.x1, sineIO(bu)), run = sineIO(span(t, tRuns - .3, tThirty + .3)), xn = lerp(tx(NOW), TL.x1, run);
        ctx.fillStyle = rgba(STEEL.base, .25); ctx.beginPath(); ctx.roundRect(TL.x0, TL.y - 9, xe - TL.x0, 18, 9); ctx.fill();   // the whole window
        ctx.fillStyle = rgba(STEEL.base, .55); ctx.beginPath(); ctx.roundRect(TL.x0, TL.y - 9, Math.min(xe, xn) - TL.x0, 18, 9); ctx.fill();   // time gone
        if (xe > xn + 4) { ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(xn, TL.y - 9, xe - xn, 18, 9); ctx.fill(); }   // time left
        for (const yr of [2026, 2027, 2028, 2029]) { const x = tx(MON(yr, 5)); if (x > xe) continue; ctx.fillStyle = rgba(INK.sub, .6); ctx.fillRect(x - 1, TL.y + 14, 2, 10); caps(ctx, String(yr), x, TL.y + 50, 1, { size: 15, align: 'center', col: INK.faint }); }
        caps(ctx, 'MAY 2025', TL.x0, TL.y + 50, bu, { size: 16, col: INK.sub }); caps(ctx, 'MAY 2030', TL.x1, TL.y + 50, span(bu, .8, 1), { size: 16, align: 'right', col: GOLD.lit });
        const nu = span(t, tClock + .3, tClock + .8) * (1 - span(t, tRuns - .3, tRuns)); if (nu > 0) { ctx.fillStyle = rgba(P.cream, nu); ctx.fillRect(xn - 1.5, TL.y - 22, 3, 44); caps(ctx, 'NOW · DEC 2026', xn, TL.y - 34, nu, { size: 15, align: 'center', col: P.cream }); }
      }
      // 4.06 the name card (below the bar) → it makes room for the desks (4.07)
      const nk = span(t, t6 - .1, t6 + .7) * (1 - span(t, t7 - .5, t7));
      K.nameCard(ctx, 'Dario Amodei', 'CEO, ANTHROPIC · AS REPORTED BY AXIOS, MAY 28, 2025', TL.x0 + 26, 560, nk, { size: 72 });
      caps(ctx, 'HEAD OF ONE OF THE BIGGEST AI LABS', TL.x0 + 28, 650, nk * span(t, s.w('biggest') - .2, s.w('biggest') + .3), { size: 18, col: CYAN.body });
      // 4.07 the 100 desks; half of them go dark, one after another
      const gu = span(t, t7 - .3, t7 + 1.0), dark = span(t, tDis - .4, tDis + 1.6), fade = 1 - .55 * span(t, t8 + .2, t8 + 1.0);
      if (gu > 0) { for (let i = 0; i < 100; i++) { const c = i % GRID.cols, r = Math.floor(i / GRID.cols), ap = clamp(gu * 6 - (c + r) * .12); if (ap <= 0) continue;
          const ord = ((i * 37) % 100) / 100, off = i % 2 === (r % 2) ? clamp(dark * 1.6 - ord * .6) : 0;   // 50 of 100 (a checkerboard, revealed in a scattered order)
          B2.deskGlyph(ctx, GRID.x + c * GRID.dx, GRID.y + r * GRID.dy, GRID.s, 1 - off, ap * fade); }
        caps(ctx, 'HALF OF ENTRY-LEVEL OFFICE JOBS · WITHIN FIVE YEARS', GRID.x - 20, GRID.y - 70, span(t, s.w('half') - .1, s.w('half') + .4) * fade, { size: 22, col: P.cream });
        caps(ctx, "AXIOS'S PARAPHRASE OF HIS WARNING, NOT A QUOTE · 100 DESKS = ALL ENTRY-LEVEL OFFICE JOBS", GRID.x - 20, GRID.y - 42, span(t, s.w('warned') - .1, s.w('warned') + .4) * fade, { size: 15, col: INK.sub }); }
      // 4.08 the year
      const yk = span(t, tThirty - .1, tThirty + .4); if (yk > 0) B2.rollYear(ctx, t, { from: '2026', to: '2030', t0: tRuns - .4, tLand: tThirty + .1, tShrink: 1e9, cx: TL.x1 - 130, cy: 250, size: 120 });
      src(ctx, 'SOURCE: AXIOS, "BEHIND THE CURTAIN", MAY 28, 2025', span(t, t6, t6 + .5));
    } };

  // ================================================================ S3 he builds it · critics: spreading fear
  const S3 = { id: '4.09', pre: .2, out: { k: 'fn', lead: .5, dur: 1.2, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const tBuild = s.w('builds'), tCrit = s.w('critics'), tFear = s.w('fear');
      K.ground(ctx, t, { glow: [960, 470, 1000, .35], stars: 30 });
      B2.card(ctx, t, 220, 330, 680, 260, span(t, tBuild - .2, tBuild + .5), { head: 'HE BUILDS IT', lines: ['the technology', "he's warning about"], size: 52, col: CYAN.body,
        icon: (c, x, y) => K.machine(c, x + 6, y - 6, 14, t, { a: 1 }) });
      B2.card(ctx, t, 1020, 330, 680, 260, span(t, tCrit - .2, tCrit + .5), { head: 'HIS CRITICS SAY', lines: ["he's spreading", 'fear'], size: 52, hot: .4 * span(t, tFear - .2, tFear + .4) });
    } };

  // ================================================================ S4 the next downturn (schematic)
  const LY = 560, DIPX = 1260;
  const dipY = (x, d) => LY + 150 * d * Math.exp(-(((x - DIPX) / 170) ** 2));
  const S4 = { id: '4.10', pre: .2, out: { k: 'fn', lead: .5, dur: 1.2, fn: K.revealFn([DIPX - 200, LY - 40, 400, 220], { edge: STEEL.lit, radius: 10 }) },
    draw(ctx, t, s) {
      const tWave = s.w('bigger wave'), tDown = s.w('downturn'), tExpect = s.w('expect');
      K.ground(ctx, t, { glow: [DIPX, 520, 1000, .35], stars: 30 });
      const lu = span(t, s.a - .2, s.a + .9), d = sineIO(span(t, tDown - .6, tDown + .5)), wv = sineIO(span(t, tWave - .3, tWave + .9));
      ctx.save(); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); const xe = lerp(160, 1760, sineIO(lu));
      for (let x = 160; x <= xe; x += 6) { const y = dipY(x, d) + Math.sin(x * .012 + t * .6) * .9; x === 160 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); ctx.restore();
      // the bigger wave of cuts: a dashed wave rising above the dip
      if (wv > 0) { ctx.save(); ctx.strokeStyle = rgba(P.cream, .65 * wv); ctx.lineWidth = 2.5; ctx.setLineDash([10, 9]); ctx.lineDashOffset = -t * 14; ctx.beginPath();
        for (let x = DIPX - 420; x <= DIPX + 420; x += 6) { const env = Math.exp(-(((x - DIPX) / 190) ** 2)), y = LY - 300 * wv * env * (1 + .05 * Math.sin(x * .05 + t)); x === DIPX - 420 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); ctx.setLineDash([]); ctx.restore();
        caps(ctx, 'THE BIGGER WAVE OF JOB CUTS', DIPX, LY - 330 * wv - 20, wv, { size: 20, align: 'center', col: P.cream }); }
      caps(ctx, 'NEXT DOWNTURN', DIPX, LY + 200, span(t, tDown - .2, tDown + .3), { size: 22, align: 'center', col: STEEL.lit });
      caps(ctx, 'TODAY: CALM', 200, LY - 30, lu * (1 - .5 * wv), { size: 18, col: INK.sub });
      big(ctx, [["Goldman's economists ", 0], ['expect', .4]], 140, 250, 60, span(t, tExpect - .3, tExpect + .2) * (1 - span(t, tWave + .4, tWave + .8)));
      caps(ctx, 'SCHEMATIC · NO NUMBERS', 1760, 800, lu, { size: 15, align: 'right', col: INK.faint });
      src(ctx, 'SOURCE: GOLDMAN SACHS, OCT 2026 (VIA FORTUNE, OCT 22, 2026)', span(t, s.a, s.a + .5));
    } };

  // ================================================================ S5 good times / hard times (the street with four doors)
  const hsCam = (t) => ({ z: 1.0 + .035 * Math.sin(t * .11) + .002 * t % 1 * 0, fx: 960, fy: 600, x: K.drift(t, 4, 11) });
  const S5 = { id: '4.11', pre: .2, out: { k: 'cut' },
    draw(ctx, t, s) {
      const t12 = s.r('4.12'), tClose = s.w('close quietly'), tRebuild = s.w('rebuild');
      const storm = sineIO(span(t, t12 - .4, t12 + .9)), close = span(t, tClose - .3, tClose + 1.6), rb = span(t, tRebuild - .2, tRebuild + 1.4);
      B2.hardStreet(ctx, t, { cam: hsCam(t), storm, close, rebuild: rb });
      caps(ctx, 'GOOD TIMES', 960, 200, span(t, s.w('good times') - .1, s.w('good times') + .4) * (1 - span(t, t12 - .3, t12)), { size: 30, align: 'center', col: P.cream, spacing: .3 });
      caps(ctx, 'HARD TIMES', 960, 200, span(t, s.w('hard times') - .1, s.w('hard times') + .4), { size: 30, align: 'center', col: STEEL.lit, spacing: .3 });
      caps(ctx, 'REBUILT WITHOUT THOSE JOBS', 960, 240, span(t, s.w('without those') - .1, s.w('without those') + .4), { size: 20, align: 'center', col: INK.sub });
    } };

  // ================================================================ S6 SCENARIO 2030: the stamp, the graduate at the closed door
  const S6 = { id: '4.13', pre: S5.pre, out: { k: 'portal', lead: .5, dur: 1.25, win: (t) => S6.door || [1040, 480, 160, 300], radius: 2, fadeFrom: .1, fadeTo: .5 },
    draw(ctx, t, s) {
      const t14 = s.r('4.14'), tThirty = s.w('thirty'), tNo = s.w('no first'), tDeg = s.w('degree');
      const clearSt = sineIO(span(t, s.a + .2, t14)), push = sineIO(span(t, t14 - .6, s.b + .6));
      const c0 = hsCam(t), cam = { ...c0, z: c0.z + .55 * push, fx: lerp(960, HS.xs[2], push), fy: lerp(600, 700, push) };
      const gx = HS.xs[2] - 190;
      const r = B2.hardStreet(ctx, t, { cam, storm: 1 - clearSt, close: 1, rebuild: 1, lit: [.85, .85, lerp(.85, .18, span(t, t14 - .5, t14 + .3)), .85], draw: (c) => {
        const gk = span(t, t14 - .2, t14 + .6); if (gk <= 0) return; c.save(); c.globalAlpha *= clamp(gk * 2);
        const hands = K.person(c, gx, HS.gy + 4, 200, { pose: 'stand', dir: 1, look: .3, light: 1, long: true, armR: [.9, 1.3] }); B2.mortar(c, gx, HS.gy + 4, 200);
        if (hands && hands.R) { const [hx, hy] = hands.R; c.save(); c.translate(hx, hy); c.rotate(-.5); c.fillStyle = K.lin(c, -20, 0, 20, 0, [[0, PAPER.edge], [1, PAPER.lit]]); c.fillRect(-26, -6, 52, 12); c.fillStyle = rgba(GOLD.base, .9); c.fillRect(-3, -7, 6, 14); c.restore(); }
        c.restore(); } });
      S6.door = r.doors[2];
      B2.rollYear(ctx, t, { from: '2026', to: '2030', t0: s.a + .1, tLand: tThirty + .05, tShrink: tThirty + .55, place: 'SCENARIO · IF NOTHING CHANGES', cx: 960, cy: 560, size: 240, x0: 110, y0: 230, size0: 78 });
      const gp = K.viewPt(cam, 1, gx, HS.gy - 250);
      caps(ctx, 'A DEGREE', gp[0], gp[1] - 10, span(t, tDeg - .2, tDeg + .3) * (1 - span(t, tNo - .2, tNo)), { size: 20, align: 'center', col: P.cream });
      caps(ctx, 'NO FIRST JOB', gp[0], gp[1] - 10, span(t, tNo - .1, tNo + .4), { size: 22, align: 'center', col: GOLD.lit });
    } };

  // ================================================================ S7 the office of experts: no beginners · they retire, the lamps go out
  const DXS = [250, 530, 810, 1110, 1390, 1670], FY = 760, BEG = [1, 4];
  const EXP = [0, 2, 3, 5], LEAVE = [3, 0, 5, 2];   // the order the experts leave (the last lamp: desk 2)
  const lampOut = (t, s, k) => { const t0 = s.w('retire') - .55 + LEAVE.indexOf(k) * .42; return { stand: span(t, t0, t0 + .35), walk: span(t, t0 + .2, t0 + 1.9), off: span(t, t0 + .55, t0 + .9) }; };
  const S7 = { id: '4.15', pre: .2, out: { k: 'iris', lead: .4, dur: 1.5, c: () => [...(S7.last || [770, 560]), 8], rim: GOLD.core, pushA: .3 },
    draw(ctx, t, s) {
      const t16 = s.r('4.16'), t17 = s.r('4.17'), tExp = s.w('experts'), tBeg = s.w('beginners');
      const cam = { z: 1.12 + .05 * sineIO(span(t, s.a, s.b)), fx: 960, fy: 600, x: K.drift(t, 4, 12) };
      K.ground(ctx, t, { glow: [960, 520, 1000, .3], stars: 0 });
      const roomLit = 1 - .8 * span(t, s.w('retire'), s.w('retire') + 1.6);
      K.view(ctx, cam, 1, () => {
        ctx.fillStyle = mixHex(P.night1, mixHex(P.ind0, GOLD.shade, .14), roomLit); ctx.fillRect(-200, 120, W + 400, FY - 120);
        ctx.fillStyle = K.rad(ctx, 960, 420, 1000, [[0, rgba(GOLD.lit, .08 * roomLit)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(-200, 120, W + 400, FY - 120);
        ctx.fillStyle = K.lin(ctx, 0, FY, 0, H + 100, [[0, NIGHT.a], [1, P.night0]]); ctx.fillRect(-W, FY, W * 3, 500); ctx.fillStyle = rgba(P.blue0, .4); ctx.fillRect(-W, FY, W * 3, 2);
        // the exit on the right
        ctx.fillStyle = mixHex(NIGHT.c, P.night0, .3); ctx.fillRect(1820, 400, 90, FY - 400); ctx.fillStyle = rgba(GOLD.lit, .1 * roomLit); ctx.fillRect(1826, 406, 78, FY - 406);
        DXS.forEach((x, k) => { const beg = BEG.includes(k), L = beg ? null : lampOut(t, s, k), hum = .9 + .1 * Math.sin(t * 3.1 + k);
          const lamp = beg ? 0 : (1 - L.off) * hum;
          const d = K.desk(ctx, x, FY, 230, t, { who: beg || L.stand > 0 ? null : 'person', whoH: 260, dir: k < 3 ? 1 : -1, lamp, empty: beg || L.stand > 0, screen: beg ? .15 : 1 - L.off,
            screenFn: beg ? null : (c, sx, sy, sw, sh) => { for (let l = 0; l < 3; l++) { c.fillStyle = rgba(STEEL.base, .5 * (1 - L.off)); c.fillRect(sx + 6, sy + 8 + l * sh / 3.6, (sw - 16) * (.4 + .4 * ((l + k + Math.floor(t * 1.3)) % 2)), 3); } } });
          if (k === 2) S7.lampW = d.lamp;
          if (!beg && L.stand > 0 && L.walk < 1) { ctx.save(); ctx.globalAlpha *= 1 - span(L.walk, .7, 1); K.person(ctx, lerp(x + 20, 1880, sineIO(L.walk)), FY, 230, { pose: L.walk > 0 ? 'walk' : 'stand', walk: t * 4, dir: 1, light: 1, long: true }); ctx.restore(); }
          if (beg) caps(ctx, 'BEGINNER', x, FY + 50, span(t, tBeg - .2, tBeg + .4), { size: 16, align: 'center', col: INK.sub });
        });
      });
      S7.last = K.viewPt(cam, 1, ...(S7.lampW || [770, 560]));
      caps(ctx, 'EXPERTS', 960, 200, span(t, tExp - .2, tExp + .3) * (1 - span(t, t17 - .3, t17)), { size: 26, align: 'center', col: GOLD.lit });
      caps(ctx, 'NO BEGINNERS', 960, 236, span(t, tBeg - .2, tBeg + .3) * (1 - span(t, t17 - .3, t17)), { size: 22, align: 'center', col: INK.sub });
      caps(ctx, 'THE EXPERTS RETIRE', 960, 200, span(t, s.w('retire') - .2, s.w('retire') + .3), { size: 26, align: 'center', col: P.cream });
    } };

  // ================================================================ S8 ANCHOR: someone decides · the sign is lifted · the door opens a crack
  // the hand-over to B3 (5.01): the door's glass fills with the next shot's gold field (it swells in as light, ~0.35 s) and that window grows
  // to the full frame (as K.revealFn, but B glows in instead of popping into the glass)
  const glowReveal = (ctx, u, dA, dB, t) => { const e = quartIO(u), r = S8.door || [1260, 80, 480, 752], x = lerp(r[0], -20, e), y = lerp(r[1], -20, e), w = lerp(r[2], W + 40, e), h = lerp(r[3], H + 40, e), z = lerp(1, 1.06, e);
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2); dA(ctx); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 2 * (1 - e)); ctx.clip(); ctx.globalAlpha = K.smooth(span(u, 0, .3)); dB(ctx); ctx.restore();
    if (e < .97) { ctx.save(); ctx.strokeStyle = rgba(GOLD.core, .8 * (1 - e)); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x, y, w, h, 2 * (1 - e)); ctx.stroke(); ctx.restore(); } };
  const S8 = { id: '4.18', out: { k: 'fn', lead: .5, dur: 1.3, fn: glowReveal },
    draw(ctx, t, s) {
      const t19 = s.r('4.19'), t20 = s.r('4.20'), t21 = s.r('4.21'), tShut = s.w('keep it shut'), tOpen = s.w('open it'), tHave = s.w('already have');
      const cam = { z: 1.02 + .04 * sineIO(span(t, s.a, s.r('5.01'))), fx: 1420, fy: 540, x: K.drift(t, 5, 3) };
      const who = span(t, t19 - .3, t19 + .6), reach = span(t, s.w('decides') - .2, tShut) * (1 - .3 * span(t, t20 + 1.6, t21));
      const turn = span(t, tOpen - .5, tOpen + .1), lift = span(t, tOpen, t21 - .1), open = .16 * sineIO(span(t, tHave - .35, tHave + .9));
      const r = K.glassDoor(ctx, t, { cam, sign: 0, open, inside: .92 + .08 * span(t, t21, t21 + 1), you: { x: 900, y: 930, h: 150, look: .3 + .15 * span(t, t20, t21) + .04 * Math.sin(t * .8) } });
      B2.doorSignHand(ctx, t, { cam, who: who * (1 - span(t, t21 + .2, t21 + 1.2) * .3), reach, straight: span(t, tShut - .3, tShut + .3), turn, lift });
      S8.door = r.door;
      caps(ctx, 'SOMEONE DECIDES', 114, 330, span(t, s.w('decides') - .1, s.w('decides') + .4) * (1 - span(t, t20 - .3, t20)), { size: 30, col: P.cream });
      big(ctx, [['No door closes ', 0], ['by itself', .5]], 110, 330, 72, span(t, s.w('closes') - .3, s.w('by itself') + .2) * (1 - span(t, t19 - .3, t19)));
      caps(ctx, 'SOMEONE CAN DECIDE TO OPEN IT', 114, 330, span(t, s.w('can decide') - .1, s.w('can decide') + .4) * (1 - span(t, t21 - .5, t21 - .1)), { size: 30, col: GOLD.lit });
      big(ctx, [['Some ', 0], ['already have', .9]], 110, 440, 84, span(t, s.w('Some already') - .2, tHave + .3));
    } };

  return [S1, S2, S3, S4, S5, S6, S7, S8];
}
