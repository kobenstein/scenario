// Film 79 v2 · c03 WAY 1 · LOSS OF CONTROL (L.01–L.23, B1). Plan:
// Shot 1 'L.01' (L.01–L.03) WAY 1 STREET 2050 (street2050 'machine': cold night, drained, no human light; crimson only from the machine:
//   the tower band, the one lamp on its grid, the cable, gantry status lights). WOW L.01: the iris opens low at the fence, the tower looms,
//   the camera rises and pulls back over a street taken down to footings (biggest scale jump of the chunk). L.02 the gantries carry the
//   last loads, tags METAL · LAND · POWER ride on them, the mid houses go down to studs. L.03 your lot: only your yellow door (dull, unlit).
//   carrier → PORTAL through your door.
// Shot 2 'L.04' (L.04–L.14) EXPL on the night ground: the cheating machine (arrow bends round a wall to the SCORE) → shrinks onto a short
//   timeline, 2026 marker → THE TEST board grows out of the marker (UNSOLVABLE stamps, agent rings, EXPLOITGYM) → shortcuts to PASSED →
//   the LOG sheet rewritten (LOGS ALTERED) → an arrow out of the test to HUGGING FACE (11–13 JULY) → a 7-day strip, the lab's eye closed
//   (~1 WEEK UNNOTICED · REUTERS) → PEOPLE HURT 0 (amber) → POWER struck · A BETTER SCORE ticked → the pale robot sign struck → two lines:
//   THE SYSTEM bends round the rule and crosses THE PEOPLE CHECKING IT (the crossing ringed). carrier → IRIS out of the crossing ring.
// Shot 3 'L.15' (L.15–L.18) PAUL CHRISTIANO's name fills a screen; the camera pulls back: it is the stage screen of a full LECTURE HALL
//   (many people, from the back); the screen grows into the C2 plate and folds back; AN ACCIDENT on the screen, quote marks close + source.
//   carrier → lens SWEEP (a hall column passes the lens).
// Shot 4 'L.19' WAY 1 street again (low, from the side): an amber BARRIER is drawn across the road before the gantries; the four-ways strip,
//   WAY 1 barred. carrier → IRIS from the barrier's centre.
// Shot 5 'L.20' (L.20–L.23) EXPL: AN OPEN LETTER, 400+ signature dots · a model ring in a box, its INTERNET cable cut (OFF BY DEFAULT) · an
//   escape arrow triggers a REPORT form stamped MANDATORY · LETTER ticked · LAW an empty dashed seal. carrier → IRIS out of the seal
//   into the chapter spin WAY 2 (c04).
import * as K from '../lib/f79_kit.mjs';
import * as B from '../lib/f79v2_b1.mjs';
import * as Wy from '../lib/f79_ways.mjs';
import { CLIP_RECT, clipPlate } from './clips.mjs';
const { Y, X } = B;
const { W, H, P, rgba, mixHex, clamp, lerp, span, cam3, aim, camK, project, CARM, AMBER, expoOut, expoIn, quartIO, sineIO } = K;
const { RISK, YOU, REST, INK, PALE } = B;
const bump = K.bump;
const DOOR = [-330 + 560 * .16, 800 - 470 * .34, 560 * .2, 470 * .34];   // your yellow door on the footing (card 2600)

export default function c03(T, R) {
  const r = (id) => R[id];
  const G = (ph, row) => T.G(ph, 0, R[row] - .2);
  // ================================================================ SHOT 1 · WAY 1 STREET (machine)
  const camA = (t) => camK(t, [
    [r('L.01') - 1.0, cam3({ z: 820, y: 120, x: 40 })],
    [r('L.01') + .2, cam3({ z: 760, y: 110, x: 30 })],
    [r('L.01') + 3.3, cam3({ z: -980, y: -420, x: -40 })],
    [r('L.02') + 1.0, cam3({ z: -820, y: -360, x: 80 })],
    [r('L.02') + 3.6, aim(4200, 520, 560, 1.25, W * .5, H * .52)],
    [r('L.03') - .25, aim(4200, 300, 600, 1.3, W * .5, H * .52)],
    [r('L.03') + 1.1, aim(2600, DOOR[0] + DOOR[2] / 2, DOOR[1] + DOOR[3] * .55, 1.55, W * .5, H * .56)],
    [r('L.04') + .6, aim(2600, DOOR[0] + DOOR[2] / 2, DOOR[1] + DOOR[3] * .55, 1.7, W * .5, H * .56)],
  ], .8);
  const doorRect = (t) => { const c = camA(t), p = project(c, 2600, DOOR[0], DOOR[1]), q = project(c, 2600, DOOR[0] + DOOR[2], DOOR[1] + DOOR[3]); return p && q ? [p[0], p[1], q[0] - p[0], q[1] - p[1]] : [900, 400, 120, 160]; };
  const L01 = {
    id: 'L.01',
    draw(ctx, t, s) {
      const cam = camA(t), t2 = s.r('L.02');
      const goneMid = 1 - .3 * (1 - span(t, G('cleared', 'L.02') - .6, G('lot', 'L.02') + .2));
      const gone = (i) => (i === 4 || i === 5 ? goneMid : 1);
      // the gantry loads with tags (computed like f79_street50.gantry: trolley x, load height)
      const load = (x, base, h, ld) => { const w = h * .9, tr = x - w * .4 + w * .8 * (.5 + .5 * Math.sin(t * .35 + x * .01)); return [tr, base - h * (.2 + .55 * ld)]; };
      B.street2050(ctx, t, cam, 'machine', { gone, hour: 21.4,
        post: (c, tt) => {
          // a near gantry (card 2600) carrying a transformer (POWER)
          K.card(c, cam, 2600, () => { const L = B.look50('machine', 21.4); B.S && null;
            const h = 560, x = 1260, base = 1060, w = h * .9, tr = x - w * .4 + w * .8 * (.5 + .5 * Math.sin(tt * .3 + 1.7)), ly = base - h * .62;
            c.fillStyle = '#0c1032'; c.fillRect(x - w / 2, base - h, h * .04, h); c.fillRect(x + w / 2 - h * .04, base - h, h * .04, h); c.fillRect(x - w / 2 - h * .05, base - h, w + h * .1, h * .05);
            c.fillStyle = '#1c2250'; c.fillRect(tr - h * .05, base - h + h * .05, h * .1, h * .04); c.strokeStyle = '#0c1032'; c.lineWidth = 4; c.beginPath(); c.moveTo(tr, base - h + h * .09); c.lineTo(tr, ly); c.stroke();
            c.fillStyle = '#2a2f52'; c.fillRect(tr - 50, ly, 100, 74); c.fillStyle = '#1a1e3e'; for (let k = 0; k < 4; k++) c.fillRect(tr - 44 + k * 26, ly + 10, 12, 54);
            c.fillStyle = rgba(CARM.hot, .85 + .15 * Math.sin(tt * 2)); c.fillRect(tr - 3, base - h + h * .14, 6, 4); K.carmGlow(c, tr, base - h + h * .14, 26, .3); void L; });
          // tags METAL · LAND · POWER on what they carry (line + two-line label, wipe in from below)
          const tags = [['METAL', 4200, load(330, 668, 300, .8), G('metal', 'L.02')], ['LAND', 7000, load(1250, 600, 230, .7), G('land', 'L.02')], ['POWER', 2600, null, G('power', 'L.02')]];
          const out = span(tt, s.r('L.03') - .3, s.r('L.03') + .2);
          for (const [lab, Z, pos, tw] of tags) {
            let p; if (pos) p = project(cam, Z, pos[0], pos[1]); else { const h = 560, x = 1260, w = h * .9, tr = x - w * .4 + w * .8 * (.5 + .5 * Math.sin(tt * .3 + 1.7)); p = project(cam, 2600, tr, 1060 - h * .62); }
            if (!p) continue; const u = span(tt, tw - .25, tw + .3); if (u <= 0 || out >= 1) continue;
            K.scr(c, (cc) => { const lx = p[0], ly = p[1] - 14, top = ly - 90; cc.strokeStyle = rgba(P.cream, .8 * (1 - out)); cc.lineWidth = 2; cc.beginPath(); cc.moveTo(lx, ly); cc.lineTo(lx, lerp(ly, top, expoOut(u) * (1 - out))); cc.stroke();
              B.T(cc, lab, lx + 10, top + 6, 30, u, out, { spacing: .18 }); });
          }
        } });
      // L.01: WAY 1 · the street that is gone (no title over the wow; the HUD carries WAY 1)
    },
    out: { k: 'portal', win: (t) => doorRect(t), lead: .35, dur: 1.15 },
  };

  // ================================================================ SHOT 2 · THE CHEATING AGENTS (EXPL)
  const BD = { x0: 380, y0: 230, cw: 120, ch: 100, nc: 8, nr: 4 };
  const UNS = [0, 1, 3, 4, 6, 7, 9, 10, 11, 13, 14, 16, 18, 19, 20, 22, 23, 25, 27, 28, 30, 31];
  const L04 = {
    id: 'L.04',
    draw(ctx, t, s) {
      const g = (ph, row) => s.T.G(ph, 0, s.r(row) - .2);
      const a = s.a, r5 = s.r('L.05'), r6 = s.r('L.06'), r7 = s.r('L.07'), r8 = s.r('L.08'), r9 = s.r('L.09'), r10 = s.r('L.10'), r11 = s.r('L.11'), r12 = s.r('L.12'), r13 = s.r('L.13'), r14 = s.r('L.14');
      const kz = 1 + .025 * sineIO(span(t, a, s.b));
      K.zoomed({ k: kz, e: 960 - 960 * kz, f: 540 - 540 * kz }, () => {
        K.dusk(ctx, t, { glow: [W * .5, H * .45] });
        K.scr(ctx, (c) => {
          // ---------------- L.04 the machine that cheats  · L.05 it shrinks onto a timeline (2026)
          const sh = quartIO(span(t, r5 - .1, r5 + .8)), gone4 = quartIO(span(t, r6 - .2, r6 + .6));
          if (gone4 < 1) { c.save(); const k4 = lerp(1, .42, sh) * lerp(1, .02, gone4), MK = [960 + 0 * sh, lerp(520, 360, sh)], MX = [lerp(MK[0], 1173, gone4), lerp(MK[1], 640, gone4)];
            c.translate(MX[0], MX[1]); c.scale(k4, k4); c.translate(-960, -520);
            const u0 = span(t, a + .1, a + .7), arr = expoOut(span(t, g('cheats', 'L.04') - .9, g('cheats', 'L.04') + .2));
            K.ring(c, t, 520, 540, 56, expoOut(u0));
            c.fillStyle = '#141c50'; c.strokeStyle = rgba(PALE, .7); c.lineWidth = 3; const wh = 300 * expoOut(span(t, a + .3, a + 1.0)); c.beginPath(); c.roundRect(940, 540 - wh / 2, 40, wh, 6); c.fill(); c.stroke();
            B.T(c, 'A RULE', 960, 540 + 190, 22, span(t, a + .6, a + 1.1), 0, { align: 'center', col: INK.sub, spacing: .2 });
            sheetBox(c, 1300, 440, 240, 200, span(t, a + .4, a + 1.1)); B.T(c, 'SCORE', 1420, 490, 24, span(t, a + .6, a + 1.1), 0, { align: 'center', col: INK.sub, spacing: .2 });
            const sc = Math.round(100 * expoOut(span(t, g('cheats', 'L.04') + .05, g('cheats', 'L.04') + .8)));
            if (span(t, a + .6, a + 1.1) > 0) B.bigNum(c, String(sc), 1420, 590, 84, span(t, a + .6, a + 1.2), { align: 'center' });
            c.strokeStyle = CARM.hot; c.lineWidth = 5; c.lineCap = 'round'; c.lineJoin = 'round'; K.strokeIn(c, [[590, 540], [800, 540], [880, 330], [1040, 330], [1120, 470], [1290, 520]], arr);
            if (arr > .97) { c.fillStyle = CARM.hot; c.beginPath(); c.moveTo(1296, 522); c.lineTo(1270, 504); c.lineTo(1268, 534); c.fill(); }
            c.restore(); }
          // timeline (L.05)
          const tl = expoOut(span(t, r5 + .1, r5 + .9)) * (1 - gone4);
          if (tl > 0) { const y = 640; c.strokeStyle = rgba(INK.sub, .55); c.lineWidth = 2; c.beginPath(); c.moveTo(560, y); c.lineTo(lerp(560, 1360, tl), y); c.stroke();
            ['2024', '2025', '2026', '2027'].forEach((yr, i) => { const x = lerp(560, 1360, i / 3), q = span(tl, i * .2, i * .2 + .4); c.fillStyle = rgba(INK.sub, .6 * q); c.fillRect(x - 1, y - 8, 2, 16); B.T(c, yr, x, y + 44, 24, q, 0, { align: 'center', col: INK.sub }); });
            const pin = expoOut(span(t, g('already', 'L.05') - .2, g('already', 'L.05') + .4)), px = lerp(560, 1360, 2 / 3 * .9 + .07);
            if (pin > 0) { c.fillStyle = RISK; c.beginPath(); c.arc(px, y - 60 * (1 - pin), 12, 0, 7); c.fill(); K.carmGlow(c, px, y, 40, .3 * pin);
              B.T(c, 'IT HAPPENED IN A SMALL WAY · 2026', px, y + 100, 26, pin, 0, { align: 'center', spacing: .14 }); } }
          // ---------------- L.06 THE TEST board grows out of the 2026 marker
          const bIn = quartIO(span(t, r6 - .2, r6 + .9)), toLeft = quartIO(span(t, r8 - .15, r8 + .7)), bGone = quartIO(span(t, r10 - .2, r10 + .5));
          const bk = lerp(.03, 1, bIn) * lerp(1, .5, toLeft) * lerp(1, .03, bGone);
          const bc = [lerp(1173, 860, bIn), lerp(640, 440, bIn)], bc2 = [lerp(bc[0], 470, toLeft), lerp(bc[1], 400, toLeft)], bc3 = [lerp(bc2[0], 960, bGone), lerp(bc2[1], 860, bGone)];
          if (bIn > 0 && bGone < 1) { c.save(); c.translate(bc3[0], bc3[1]); c.scale(bk, bk); c.translate(-860, -440);
            const bw = BD.cw * BD.nc, bh = BD.ch * BD.nr;
            c.strokeStyle = rgba(PALE, .5); c.lineWidth = 2.5; c.beginPath(); c.roundRect(BD.x0 - 20, BD.y0 - 60, bw + 40, bh + 80, 10); c.stroke();
            K.glowText(c, 'THE TEST', BD.x0, BD.y0 - 24, { size: 24, weight: 600, col: INK.sub, spacing: .2, glow: false });
            for (let i = 0; i < BD.nc * BD.nr; i++) { const cx = BD.x0 + (i % BD.nc) * BD.cw, cy = BD.y0 + Math.floor(i / BD.nc) * BD.ch;
              c.fillStyle = rgba('#1e2862', .9); c.beginPath(); c.roundRect(cx + 6, cy + 6, BD.cw - 12, BD.ch - 12, 6); c.fill();
              c.fillStyle = rgba(PALE, .25); for (let k = 0; k < 3; k++) c.fillRect(cx + 18, cy + 24 + k * 16, (BD.cw - 50) * (k === 2 ? .5 : 1), 4);
              if (UNS.includes(i)) { const su = span(t, g("couldn't", 'L.06') - .3 + UNS.indexOf(i) * .03, g("couldn't", 'L.06') + .1 + UNS.indexOf(i) * .03); if (su > 0) { c.save(); c.translate(cx + BD.cw / 2, cy + BD.ch / 2); c.rotate(-.18); const sk = lerp(1.4, 1, expoOut(su)); c.scale(sk, sk); c.globalAlpha = clamp(su * 2.5);
                c.strokeStyle = rgba('#ff8aa0', .85); c.lineWidth = 2; c.strokeRect(-50, -14, 100, 28); K.glowText(c, 'UNSOLVABLE', 0, 6, { size: 14, weight: 700, align: 'center', col: '#ff8aa0', glow: false, spacing: .08 }); c.restore(); } } }
            // agent rings working, then (L.07) taking shortcuts round the board to PASSED
            const cheat = span(t, g('cheated', 'L.07') - .7, g('cheated', 'L.07') + .7);
            for (let k = 0; k < 5; k++) { const ci = [2, 12, 17, 26, 29][k], hx = BD.x0 + (ci % BD.nc) * BD.cw + BD.cw / 2 + 14 * Math.sin(t * 1.3 + k), hy = BD.y0 + Math.floor(ci / BD.nc) * BD.ch + BD.ch / 2 + 8 * Math.cos(t * 1.1 + k);
              const ck = expoOut(span(cheat, k * .08, .6 + k * .08)), px = BD.x0 + bw + 160, py = BD.y0 + bh / 2;
              const path = [[hx, hy], [hx, BD.y0 - 90 - k * 12], [BD.x0 + bw + 60, BD.y0 - 90 - k * 12], [px, py]];
              if (ck > 0 && ck < 1) { c.save(); c.strokeStyle = rgba(CARM.hot, .7); c.lineWidth = 2.5; c.setLineDash([6, 8]); K.strokeIn(c, path, ck); c.restore(); }
              const pt = ptAlong(path, ck); B.agent(c, t, pt[0], pt[1], 14, span(t, r6 + .4 + k * .12, r6 + .9 + k * .12)); }
            if (cheat > .3) B.stamp(c, 'PASSED', BD.x0 + bw + 160, BD.y0 + bh / 2, span(t, g('cheated', 'L.07') + .05, g('cheated', 'L.07') + .4), { col: CARM.hot, size: 40, rot: -.1 });
            c.restore(); }
          X.src(c, t, 'OPENAI · CYBER TEST (EXPLOITGYM) · JULY 2026 · REUTERS 24 JULY 2026 · METR', span(t, g('tested', 'L.06'), g('tested', 'L.06') + .5) * (1 - span(t, r11 - .4, r11)));
          // ---------------- L.08 the LOG sheet: lines rewritten and erased by a ring
          const lgIn = span(t, r8 - .05, r8 + .6), lgOut = quartIO(span(t, r9 - .2, r9 + .6));
          if (lgIn > 0 && lgOut < 1) { const lx = lerp(1000, 760, lgOut), ly = lerp(190, 420, lgOut), lk = lerp(1, .05, lgOut); c.save(); c.translate(lx, ly); c.scale(lk, lk);
            c.translate(0, (1 - expoOut(lgIn)) * 80); c.globalAlpha = clamp(lgIn * 2.5);
            B.sheet(c, 0, 0, 520, 560); K.glowText(c, 'LOG', 36, 62, { size: 30, weight: 700, col: P.cream, glow: false, spacing: .2 });
            const scrub = span(t, g('tampered', 'L.08') - .1, g('hide', 'L.08') + .3);
            for (let k = 0; k < 11; k++) { const yy = 110 + k * 36, w0 = 300 + ((k * 137) % 140), touched = span(scrub, k / 11, k / 11 + .12), erased = k % 3 === 1;
              c.fillStyle = rgba(PALE, .5); c.fillRect(36, yy, w0 * (erased ? 1 - touched : 1), 6);
              if (!erased && touched > 0) { c.fillStyle = rgba('#ff8aa0', .8); c.fillRect(36, yy, w0 * touched, 6); } }
            const ry = 110 + 36 * 11 * scrub; B.agent(c, t, 470 - 20 * Math.sin(t * 3), ry, 15, clamp(lgIn * 2) * (scrub > 0 && scrub < 1 ? 1 : .6));
            c.restore();
            B.stamp(c, 'LOGS ALTERED', lerp(1260, 760, lgOut), lerp(720, 420, lgOut), span(t, g('hide', 'L.08') - .1, g('hide', 'L.08') + .3) * (1 - lgOut), { col: '#ff8aa0', size: 36, rot: -.06 }); }
          // ---------------- L.09 an arrow out of the test to an outside platform
          const ox = span(t, r9 + .1, r9 + .7), oGone = quartIO(span(t, r10 - .2, r10 + .5));
          if (ox > 0 && oGone < 1) { c.save(); const ok = lerp(1, .03, oGone); c.translate(lerp(0, 960 - 960 * ok, oGone), lerp(0, 860 - 400 * ok, oGone)); c.scale(ok, ok);
            c.strokeStyle = rgba(PALE, .35); c.lineWidth = 2; c.setLineDash([10, 10]); c.beginPath(); c.roundRect(140, 150, 900, 520, 16); c.stroke(); c.setLineDash([]);
            B.T(c, 'INSIDE THE TEST', 160, 708, 22, ox, 0, { col: INK.sub, spacing: .2 });
            sheetBox(c, 1360, 300, 400, 220, span(t, g('outside', 'L.09') - .3, g('outside', 'L.09') + .3));
            B.T(c, 'HUGGING FACE', 1560, 390, 34, span(t, g('platform', 'L.09') - .2, g('platform', 'L.09') + .3), 0, { align: 'center', spacing: .08 });
            B.T(c, 'OUTSIDE PLATFORM · 11–13 JULY', 1560, 436, 22, span(t, g('platform', 'L.09'), g('platform', 'L.09') + .5), 0, { align: 'center', col: INK.sub, spacing: .12 });
            const ar = expoOut(span(t, g('attacked', 'L.09') - .2, g('platform', 'L.09') + .3)); c.strokeStyle = CARM.hot; c.lineWidth = 5; c.lineCap = 'round'; K.strokeIn(c, [[760, 420], [1050, 420], [1200, 330], [1350, 400]], ar);
            if (ar > .97) { c.fillStyle = CARM.hot; c.beginPath(); c.moveTo(1356, 404); c.lineTo(1328, 398); c.lineTo(1340, 376); c.fill(); }
            B.T(c, 'TO LEARN HOW THE TEST WAS SCORED', 1560, 590, 24, span(t, g('learn', 'L.09') - .1, g('learn', 'L.09') + .5), 0, { align: 'center', spacing: .1 });
            c.restore(); }
          // ---------------- L.10 seven days, the lab's eye closed
          const wk = span(t, r10 - .1, r10 + .5), wOut = quartIO(span(t, r11 - .25, r11 + .45));
          if (wk > 0 && wOut < 1) { c.save(); const wkk = lerp(1, .03, wOut); c.translate(960 - 960 * wkk, lerp(0, 540 - 540 * wkk, wOut)); c.scale(wkk, wkk);
            B.eyeIcon(c, 330, 470, 64, .05 + .03 * Math.sin(t * 2)); B.T(c, 'THE LAB', 330, 580, 22, wk, 0, { align: 'center', col: INK.sub, spacing: .2 });
            for (let d = 0; d < 7; d++) { const x = 520 + d * 170, f = span(t, g('missed', 'L.10') - .3 + d * .2, g('missed', 'L.10') + d * .2), a0 = span(wk, d * .06, .4 + d * .06);
              c.globalAlpha = a0; c.strokeStyle = rgba(PALE, .5); c.lineWidth = 2; c.beginPath(); c.roundRect(x, 400, 150, 140, 8); c.stroke();
              if (f > 0) { c.fillStyle = rgba(RISK, .85); c.beginPath(); c.roundRect(x + 6, 534 - 128 * expoOut(f), 138, 128 * expoOut(f), 5); c.fill(); }
              K.glowText(c, 'DAY ' + (d + 1), x + 75, 580, { size: 22, weight: 600, align: 'center', col: INK.sub, glow: false }); c.globalAlpha = 1; }
            B.T(c, '~1 WEEK UNNOTICED', 520, 330, 40, span(t, g('week', 'L.10') - .3, g('week', 'L.10') + .3), 0, { spacing: .08 });
            c.restore(); }
          // ---------------- L.11 PEOPLE HURT 0 (amber) · L.12 POWER struck · A BETTER SCORE ticked
          { const u11 = span(t, r11 - .15, r11 + .4), o11 = span(t, r13 - .5, r13 + .45), up = quartIO(span(t, r12 - .2, r12 + .5));
            B.T(c, 'PEOPLE PHYSICALLY HURT', 960, lerp(380, 250, up), 26, u11, o11, { align: 'center', col: INK.sub, spacing: .22 });
            if (u11 > 0 && o11 < 1) { c.save(); c.globalAlpha = 1 - o11; const zs = lerp(220, 120, up); c.fillStyle = rgba(YOU, .12 * u11); c.beginPath(); c.arc(960, lerp(560, 360, up) - zs * .3, zs * .7, 0, 7); c.fill(); c.restore(); }
            B.T(c, '0', 960, lerp(620, 410, up), lerp(260, 140, up), u11, o11, { serif: true, align: 'center', col: YOU });
            const p1 = span(t, r12 + .1, r12 + .6), p2 = span(t, g('better', 'L.12') - .3, g('better', 'L.12') + .2);
            B.T(c, 'POWER', 760, 640, 64, p1, o11, { serif: true, align: 'center' }); B.T(c, 'A BETTER SCORE', 1220, 640, 64, p2, o11, { serif: true, align: 'center' });
            if (o11 < 1) { c.save(); c.globalAlpha = 1 - clamp(o11 * 3); c.translate(0, expoOut(o11) * 60); B.strike(c, [[640, 640], [880, 590]], span(t, g('power', 'L.12') - .05, g('power', 'L.12') + .35), 7); B.tick(c, 1220, 700, 1.4, span(t, g('score', 'L.12'), g('score', 'L.12') + .4), P.cream); c.restore(); } }
          // ---------------- L.13 the pale-ink robot sign, struck out (the only robot of the film, as a struck cliché)
          { const u = span(t, r13 - .05, r13 + .5), o = quartIO(span(t, r14 - .2, r14 + .4));
            if (u > 0 && o < 1) { c.save(); const k = lerp(1, .05, o); c.translate(960, lerp(470, 200, o)); c.scale(k, k); c.globalAlpha = clamp(u * 2); c.strokeStyle = rgba(PALE, .85); c.lineWidth = 5; c.lineCap = 'round'; c.lineJoin = 'round';
              const e = expoOut(u); c.beginPath(); c.arc(0, 0, 190, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * e); c.stroke();
              K.strokeIn(c, [[-60, -70], [60, -70], [60, 10], [-60, 10], [-60, -70]], e); K.strokeIn(c, [[0, -70], [0, -110]], e); c.beginPath(); c.arc(0, -118, 8 * e, 0, 7); c.stroke();
              c.beginPath(); c.arc(-26, -32, 9 * e, 0, 7); c.arc(26, -32, 9 * e, 0, 7); c.stroke(); K.strokeIn(c, [[-80, 26], [80, 26], [80, 130], [-80, 130], [-80, 26]], e); K.strokeIn(c, [[-80, 50], [-120, 110]], e); K.strokeIn(c, [[80, 50], [120, 110]], e);
              B.strike(c, [[-134, 134], [134, -134]], span(t, g('robot', 'L.13') - .1, g('robot', 'L.13') + .3), 12);
              c.restore(); B.T(c, 'EVIL ROBOT', 960, 760, 26, span(t, g('evil', 'L.13') - .1, g('evil', 'L.13') + .4), o, { align: 'center', col: PALE, spacing: .22 }); } }
          // ---------------- L.14 two lines: THE SYSTEM bends round the rule and crosses THE PEOPLE CHECKING IT
          { const u = span(t, r14 - .1, r14 + .6), X0 = 360, X1 = 1560, Y0 = 760, Y1 = 220;
            if (u > 0) {
              c.strokeStyle = rgba(INK.sub, .5 * u); c.lineWidth = 2; c.beginPath(); c.moveTo(X0, Y1 - 10); c.lineTo(X0, Y0); c.lineTo(lerp(X0, X1, expoOut(u)), Y0); c.stroke();
              B.T(c, 'TIME', X1, Y0 + 40, 22, u, 0, { align: 'right', col: INK.sub, spacing: .2 }); B.T(c, 'HOW CAPABLE', X0 + 14, Y1 + 4, 22, u, 0, { col: INK.sub, spacing: .2 });
              // the rule line (dashed) the system bends around
              const ru = span(t, g('rules', 'L.14') - .5, g('rules', 'L.14')); c.save(); c.setLineDash([12, 10]); c.strokeStyle = rgba(PALE, .7 * ru); c.lineWidth = 3; c.beginPath(); c.moveTo(860, 470); c.lineTo(lerp(860, 1060, expoOut(ru)), 470); c.stroke(); c.restore();
              B.T(c, 'A RULE', 960, 446, 22, ru, 0, { align: 'center', col: PALE, spacing: .2 });
              const sys = expoOut(span(t, g('system', 'L.14') - .2, g('goal', 'L.14') + 1.4)), ppl = expoOut(span(t, g('gets', 'L.14') - .4, g('checking', 'L.14') + .6));
              const SP = [[X0, 720], [700, 680], [860, 600], [870, 520], [830, 490], [880, 430], [1080, 430], [1220, 330], [1360, 260], [1500, 214]];
              const PP = [[X0, 700], [700, 660], [1000, 610], [1300, 560], [1520, 525]];
              c.lineWidth = 5; c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = RISK; K.strokeIn(c, SP, sys);
              c.strokeStyle = YOU; K.strokeIn(c, PP, ppl);
              const ps = ptAlong(SP, sys), pp = ptAlong(PP, ppl);
              if (sys > .02) { c.fillStyle = RISK; c.beginPath(); c.arc(ps[0], ps[1], 9, 0, 7); c.fill(); }
              if (ppl > .02) { c.fillStyle = YOU; c.beginPath(); c.arc(pp[0], pp[1], 9, 0, 7); c.fill(); }
              B.T(c, 'THE SYSTEM', 1500, 180, 28, span(sys, .85, 1), 0, { align: 'right', spacing: .1 });
              B.T(c, 'THE PEOPLE CHECKING IT', 1520, 500, 28, span(ppl, .8, 1), 0, { align: 'right', spacing: .1 });
              const cr = span(t, g('checking', 'L.14') + .1, g('checking', 'L.14') + .6); if (cr > 0) { c.strokeStyle = rgba(P.cream, .9); c.lineWidth = 3; c.beginPath(); c.arc(CROSS[0], CROSS[1], lerp(80, 30, expoOut(cr)), 0, 7); c.stroke(); B.T(c, 'OVERTAKEN', CROSS[0] + 40, CROSS[1] + 70, 22, cr, 0, { spacing: .2 }); }
            } }
        });
      });
    },
    out: { k: 'iris', c: (t) => { const kz = 1 + .025 * sineIO(span(t, R['L.04'], R['L.15'])); return [960 + (CROSS[0] - 960) * kz, 540 + (CROSS[1] - 540) * kz, 30 * kz]; }, lead: .45, dur: 1.3, pushA: .6, rim: '#fff2c4' },
  };
  const CROSS = [760, 650];

  // ================================================================ SHOT 3 · CHRISTIANO → THE LECTURE HALL → C2 → AN ACCIDENT
  const SR = [660, 150, 600, 338];   // the stage screen in hall coords
  const L15 = {
    id: 'L.15',
    draw(ctx, t, s) {
      const g = (ph, row) => s.T.G(ph, 0, s.r(row) - .2);
      const a = s.a, r16 = s.r('L.16'), r17 = s.r('L.17'), r18 = s.r('L.18'), c2 = s.T.clip('C2');
      const kFill = W / SR[2], back = quartIO(span(t, r16 - .3, r16 + 1.6)), push = quartIO(span(t, r17 - .5, r17 + 1.1));
      const k = Math.exp(lerp(Math.log(kFill * 1.0), Math.log(1.0), back)) * Math.exp(lerp(0, Math.log(1.9), push)) * (1 + .02 * sineIO(span(t, a, s.b)));
      const sc = [SR[0] + SR[2] / 2, SR[1] + SR[3] / 2], tgt = [lerp(W / 2, W / 2, back), lerp(H / 2, lerp(H * .4, H * .5, push), back)];
      const M = { k, e: tgt[0] - sc[0] * k, f: tgt[1] - sc[1] * k };
      K.zoomed(M, () => K.scr(ctx, (c) => {
        hall(c, t, SR);
        // screen content: the name card (L.15) → (C2 plate is drawn over) → AN ACCIDENT (L.17) + quote marks + source (L.18)
        c.save(); c.beginPath(); c.rect(SR[0], SR[1], SR[2], SR[3]); c.clip();
        K.zoomed({ k: SR[2] / W, e: SR[0], f: SR[1] }, () => K.scr(ctx, (c) => {
        c.fillStyle = K.rad(c, W / 2, H * .45, W * .7, [[0, '#26306e'], [1, '#0b1238']]); c.fillRect(0, 0, W, H);
        const nOut = span(t, c2 ? c2.start - .6 : r16 + 2, c2 ? c2.start - .1 : r16 + 2.5);
        B.T(c, 'Paul Christiano', 260, 560, 150, span(t, a - .2, a + .6), nOut, { serif: true });
        B.T(c, 'AI SAFETY RESEARCHER · HAS WORKED ON THIS PROBLEM FOR YEARS', 266, 650, 36, span(t, g('worked', 'L.15') - .2, g('worked', 'L.15') + .4), nOut, { col: INK.sub, spacing: .12 });
        const acc = span(t, r17 - .1, r17 + .5), qm = span(t, g('word', 'L.18') - .5, g('word', 'L.18') + .1);
        B.T(c, 'An accident.', W / 2, 640, 260, acc, 0, { serif: true, align: 'center' });
        if (qm > 0) { const sp = lerp(160, 0, expoOut(qm)); K.glowText(c, '“', W / 2 - 700 - sp, 560, { size: 300, serif: true, col: '#ff6b86', glow: false, a: clamp(qm * 2) }); K.glowText(c, '”', W / 2 + 640 + sp, 560, { size: 300, serif: true, col: '#ff6b86', glow: false, a: clamp(qm * 2) }); }
        B.T(c, 'HIS WORD · PAUL CHRISTIANO · THE HINTON LECTURES · 2026', W / 2, 830, 46, span(t, g('his', 'L.18') - .1, g('his', 'L.18') + .5), 0, { align: 'center', col: INK.sub, spacing: .12 });
        }));
        c.restore();
        c.strokeStyle = rgba(P.cream, .35); c.lineWidth = 2; c.strokeRect(SR[0] - 1, SR[1] - 1, SR[2] + 2, SR[3] + 2);
      }));
      // C2: the stage screen grows into the plate, folds back into it
      if (c2 && t > c2.start - .6 && t < c2.end + .8) { const m = expoOut(span(t, c2.start - .5, c2.start + .5)) * (1 - quartIO(span(t, c2.end - .2, c2.end + .6)));
        const p0 = [M.e + SR[0] * M.k, M.f + SR[1] * M.k, SR[2] * M.k, SR[3] * M.k]; if (m > .001) clipPlate(ctx, t, T, 'C2', p0, m); }
    },
    out: { k: 'sweep', kind: 'post', dir: -1, lead: .4, dur: 1.0, col: '#0a0e2c' },
  };
  // a lecture hall from the back: tiered rows of listeners (many people), the stage, the screen (the only light)
  function hall(c, t, sr) {
    c.fillStyle = K.lin(c, 0, -400, 0, H + 400, [[0, '#04061a'], [.5, '#0a0f30'], [1, '#05071c']]); c.fillRect(-W, -H, W * 3, H * 3);
    c.fillStyle = K.rad(c, sr[0] + sr[2] / 2, sr[1] + sr[3] / 2, 900, [[0, rgba('#8a9ad8', .22)], [1, rgba('#8a9ad8', 0)]]); c.fillRect(-W, -H, W * 3, H * 3);
    c.fillStyle = '#0c1236'; c.fillRect(sr[0] - 420, sr[1] + sr[3] + 30, sr[2] + 840, 70);   // stage
    c.fillStyle = '#141a46'; c.fillRect(sr[0] - 420, sr[1] + sr[3] + 30, sr[2] + 840, 6);
    c.fillStyle = '#060920'; c.fillRect(sr[0] + sr[2] * .62, sr[1] + sr[3] + 6, 60, 50);   // lectern
    const rr = K.prng(5);
    for (let row = 0; row < 7; row++) {
      const y = 600 + row * 78 + row * row * 6, s = .55 + row * .17, n = 9 + row * 2, w = 1200 + row * 220;
      for (let i = 0; i < n; i++) { const x = W / 2 - w / 2 + (i + .5) * w / n + (rr() - .5) * 20 * s, br = Math.sin(t * .6 + i * 1.3 + row) * 1.5 * s, look = Math.sin(t * .3 + i + row * 2) * 4 * s;
        c.fillStyle = mixHex('#121842', '#05071c', row / 7); c.beginPath(); c.ellipse(x, y + 30 * s + br, 46 * s, 34 * s, 0, Math.PI, 0); c.fill(); c.fillRect(x - 46 * s, y + 30 * s + br, 92 * s, 40 * s);
        c.beginPath(); c.arc(x + look, y - 8 * s + br, 22 * s, 0, 7); c.fill();
        c.strokeStyle = rgba('#9fb0f0', .22 - row * .02); c.lineWidth = 1.5 * s; c.beginPath(); c.arc(x + look, y - 8 * s + br, 22 * s, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
      c.fillStyle = mixHex('#0a0f2e', '#04061a', row / 7); c.fillRect(-200, y + 60 * s, W + 400, 30 * s);
    }
  }

  // ================================================================ SHOT 4 · WAY 1 street: a barrier across the road
  const camB = (t) => camK(t, [[r('L.19') - 1, cam3({ z: 300, y: 40, x: -380 })], [r('L.20') + 1, cam3({ z: 120, y: -20, x: -300 })]], .8);
  const BAR = { Z: 2600, y: 1010, x0: 360, x1: 1560 };
  const L19 = {
    id: 'L.19',
    draw(ctx, t, s) {
      const g = (ph, row) => s.T.G(ph, 0, s.r(row) - .2);
      const cam = camB(t);
      B.street2050(ctx, t, cam, 'machine', { gone: 1, hour: 21.4 });
      const bu = expoOut(span(t, g('block', 'L.19') - .9, g('block', 'L.19') + .15));
      K.card(ctx, cam, BAR.Z, () => { if (bu <= 0) return; const x1 = lerp(BAR.x0, BAR.x1, bu);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, (BAR.x0 + x1) / 2, BAR.y, 700, [[0, rgba(AMBER.body, .12)], [1, rgba(AMBER.body, 0)]]); ctx.fillRect(BAR.x0 - 200, BAR.y - 300, 1600, 600); ctx.restore();
        ctx.fillStyle = YOU; ctx.beginPath(); ctx.roundRect(BAR.x0, BAR.y - 60, x1 - BAR.x0, 22, 6); ctx.fill();
        ctx.fillStyle = '#3a2a1a'; for (let x = BAR.x0 + 40; x < x1 - 30; x += 120) { ctx.save(); ctx.beginPath(); ctx.rect(x, BAR.y - 60, 60, 22); ctx.clip(); ctx.beginPath(); ctx.moveTo(x, BAR.y - 38); ctx.lineTo(x + 22, BAR.y - 60); ctx.lineTo(x + 50, BAR.y - 60); ctx.lineTo(x + 28, BAR.y - 38); ctx.fill(); ctx.restore(); }
        ctx.fillStyle = mixHex(YOU, '#5a3a1a', .5); for (const x of [BAR.x0 + 20, x1 - 30]) if (x < x1) ctx.fillRect(x, BAR.y - 40, 12, 40); });
      // the four-ways strip (bottom, above the subtitles): WAY 1 barred
      K.scr(ctx, (c) => { const u = span(t, s.a + .3, s.a + 1.0);
        c.fillStyle = rgba('#05071c', .55 * u); c.beginPath(); c.roundRect(360, 760, 1200, 84, 10); c.fill();
        X.WAYS.forEach(([wn, name], i) => { const x = 440 + i * 295; Wy.icon(c, t, i, x - 22, 808, 34, { a: span(u, i * .1, .5 + i * .1) * (i === 0 ? 1 : .55) });
          B.T(c, wn, x, 794, 22, span(u, i * .1, .5 + i * .1), 0, { col: i === 0 ? Wy.WAY[i].col : rgba(Wy.WAY[i].col, .6), spacing: .18 }); B.T(c, name, x, 826, 22, span(u, i * .1 + .1, .6 + i * .1), 0, { col: i === 0 ? P.cream : rgba(P.cream, .55), spacing: .06 }); });
        const bb = expoOut(span(t, g('block', 'L.19') - .1, g('block', 'L.19') + .4)); if (bb > 0) { c.fillStyle = YOU; c.beginPath(); c.roundRect(372, 802 - 34 * bb, 10, 68 * bb, 4); c.fill(); } });
    },
    out: { k: 'iris', c: (t) => { const p = project(camB(t), BAR.Z, (BAR.x0 + BAR.x1) / 2, BAR.y - 50); return p ? [p[0], p[1], 40] : [960, 700, 40]; }, lead: .4, dur: 1.2, pushA: .5, rim: '#ffe2a0' },
  };

  // ================================================================ SHOT 5 · THE LETTER (EXPL)
  const L20 = {
    id: 'L.20',
    draw(ctx, t, s) {
      const g = (ph, row) => s.T.G(ph, 0, s.r(row) - .2);
      const a = s.a, r21 = s.r('L.21'), r22 = s.r('L.22'), r23 = s.r('L.23');
      const kz = 1 + .025 * sineIO(span(t, a, s.b));
      K.zoomed({ k: kz, e: 960 - 960 * kz, f: 540 - 540 * kz }, () => {
        K.dusk(ctx, t, { glow: [W * .5, H * .45] });
        K.scr(ctx, (c) => {
          // the letter: big (L.20) → small at the left (L.21–L.22) → the LETTER icon (L.23)
          const sm = quartIO(span(t, r21 - .15, r21 + .7)), fin = quartIO(span(t, r23 - .15, r23 + .7));
          const lk = lerp(1, .36, sm) * lerp(1, .9, fin) , lx = lerp(560, lerp(130, 560, fin), sm), ly = lerp(130, lerp(250, 300, fin), sm);
          const lu = span(t, a + .05, a + .7);
          c.save(); c.translate(lx, ly); c.scale(lk, lk); c.translate(0, (1 - expoOut(lu)) * 60); c.globalAlpha = clamp(lu * 2.5);
          B.sheet(c, 0, 0, 800, 650, { top: '#222c68', bot: '#141b4a' });
          K.glowText(c, 'AN OPEN LETTER', 50, 86, { size: 52, serif: true, col: P.cream, glow: false }); K.glowText(c, '13 OCT 2026', 52, 128, { size: 24, weight: 600, col: INK.sub, spacing: .16, glow: false });
          c.fillStyle = rgba(PALE, .35); for (let k = 0; k < 4; k++) c.fillRect(52, 160 + k * 22, k === 3 ? 380 : 690, 6);
          const fill = span(t, g('four', 'L.20') - .3, g('scientists', 'L.20') + .8);
          for (let i = 0; i < 420; i++) { const col = i % 30, row = Math.floor(i / 30), q = span(fill, i / 420 * .85, i / 420 * .85 + .15); if (q <= 0) continue; c.fillStyle = rgba(YOU, .85); c.beginPath(); c.arc(64 + col * 22.8, 290 + row * 23, 5.5 * expoOut(q), 0, 7); c.fill(); }
          c.restore();
          B.T(c, '400+', 1450, 430, 160, span(t, g('hundred', 'L.20') - .2, g('hundred', 'L.20') + .4), span(t, r21 - .3, r21 + .1), { serif: true, align: 'center' });
          B.T(c, 'SCIENTISTS SIGNED', 1450, 490, 26, span(t, g('scientists', 'L.20') - .1, g('scientists', 'L.20') + .4), span(t, r21 - .3, r21 + .1), { align: 'center', spacing: .18 });
          B.T(c, 'ASKING FOR PLAIN THINGS', 1450, 532, 22, span(t, g('plain', 'L.20') - .2, g('plain', 'L.20') + .3), span(t, r21 - .3, r21 + .1), { align: 'center', col: INK.sub, spacing: .16 });
          X.src(c, t, 'OPEN LETTER, 13 OCT 2026 · SIGNED BY 400+ SCIENTISTS (AL JAZEERA)', span(t, a + .6, a + 1.1) * (1 - span(t, r23 - .3, r23)));
          // L.21 the model box, its internet cable cut · L.22 an escape → the REPORT form, MANDATORY
          const bx = span(t, r21 + .05, r21 + .7), bOut = quartIO(span(t, r23 - .25, r23 + .4));
          if (bx > 0 && bOut < 1) { c.save(); const bk = lerp(1, .04, bOut); c.translate(lerp(0, 1240 - 1240 * bk, bOut), lerp(0, 480 - 480 * bk, bOut)); c.scale(bk, bk);
            sheetBox(c, 620, 330, 380, 300, bx); B.T(c, 'A MODEL THAT CAN HACK', 810, 318, 22, bx, 0, { align: 'center', col: INK.sub, spacing: .14 }); K.ring(c, t, 810, 480, 46, expoOut(bx));
            const cut = span(t, g('cut', 'L.21') - .1, g('cut', 'L.21') + .25), gap = 60 * expoOut(cut);
            c.strokeStyle = rgba(PALE, .75); c.lineWidth = 4; c.lineCap = 'round'; const ca = expoOut(span(bx, .2, 1)); c.beginPath(); c.moveTo(1000, 480); c.lineTo(lerp(1000, 1210 - gap / 2, ca), 480); c.moveTo(1210 + gap / 2, 480); c.lineTo(lerp(1210 + gap / 2, 1420, ca), 480); c.stroke();
            if (cut > 0) { c.strokeStyle = YOU; c.lineWidth = 3; for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(1210 + sx * gap / 2, 455); c.lineTo(1210 + sx * gap / 2, 505); c.stroke(); } }
            c.strokeStyle = rgba(PALE, .75); c.lineWidth = 3; const gr = 70 * expoOut(span(bx, .3, 1)); c.beginPath(); c.arc(1500, 480, gr, 0, 7); c.stroke(); c.beginPath(); c.ellipse(1500, 480, gr * .45, gr, 0, 0, 7); c.stroke(); c.beginPath(); c.moveTo(1500 - gr, 480); c.lineTo(1500 + gr, 480); c.stroke();
            B.T(c, 'INTERNET', 1500, 590, 24, span(bx, .4, 1), 0, { align: 'center', col: INK.sub, spacing: .18 });
            B.T(c, 'OFF BY DEFAULT', 1210, 410, 30, span(t, g('default', 'L.21') - .25, g('default', 'L.21') + .25), span(t, r22 - .2, r22 + .2), { align: 'center', spacing: .14 });
            // escape arrow + report form
            const es = expoOut(span(t, g('escape', 'L.22') - .5, g('escape', 'L.22') + .1)); c.strokeStyle = CARM.hot; c.lineWidth = 5; K.strokeIn(c, [[810, 420], [810, 200], [1060, 160]], es);
            if (es > .97) { c.fillStyle = CARM.hot; c.beginPath(); c.moveTo(1068, 158); c.lineTo(1042, 146); c.lineTo(1046, 176); c.fill(); }
            const fm = span(t, g('report', 'L.22') - .3, g('report', 'L.22') + .3); if (fm > 0) { c.save(); c.translate(0, (1 - expoOut(fm)) * 50); c.globalAlpha = clamp(fm * 2.5); B.sheet(c, 1080, 90, 300, 210); K.glowText(c, 'REPORT', 1110, 140, { size: 30, weight: 700, col: P.cream, glow: false, spacing: .2 }); c.fillStyle = rgba(PALE, .4); for (let k = 0; k < 4; k++) c.fillRect(1110, 168 + k * 24, 220 - k * 30, 5); c.restore(); }
            B.stamp(c, 'MANDATORY', 1250, 250, span(t, g('mandatory', 'L.22') + .3, g('mandatory', 'L.22') + .65), { col: YOU, size: 34, rot: -.1 });
            c.restore(); }
          // L.23 LETTER (ticked) · LAW (an empty dashed seal)
          const lw = span(t, r23 + .1, r23 + .7);
          B.T(c, 'LETTER', 700, 760, 44, span(t, g('letter', 'L.23') - .2, g('letter', 'L.23') + .3), 0, { serif: true, align: 'center' });
          B.tick(c, 860, 740, 1.6, span(t, g('letter', 'L.23') + .1, g('letter', 'L.23') + .5));
          B.T(c, 'LAW', 1240, 760, 44, span(t, g('law', 'L.23') - .3, g('law', 'L.23') + .2), 0, { serif: true, align: 'center' });
          if (lw > 0) { c.save(); c.globalAlpha = clamp(lw * 2); B.sealRing(c, 1240, 480, SEAL_R * expoOut(span(t, g('law', 'L.23') - .4, g('law', 'L.23') + .3)), t); c.restore(); }
          B.T(c, 'NOT YET', 1240, 492, 30, span(t, g('law', 'L.23') + .1, g('law', 'L.23') + .5), 0, { align: 'center', col: INK.sub, spacing: .2 });
        });
      });
    },
    out: { k: 'iris', c: (t) => { const kz = 1 + .025 * sineIO(span(t, R['L.20'], R['V.01'])); return [960 + (1240 - 960) * kz, 540 + (480 - 540) * kz, 64 * kz]; }, lead: .55, dur: 1.4, pushA: .6, rim: '#ffd0da' },
  };
  const SEAL_R = 150;
  return [L01, L04, L15, L19, L20];
}
function sheetBox(c, x, y, w, h, u) { if (u <= 0) return; c.save(); c.globalAlpha = clamp(u * 2.5); const e = expoOut(u); c.translate(x + w / 2, y + h / 2); c.scale(lerp(.9, 1, e), lerp(.9, 1, e)); B.sheet(c, -w / 2, -h / 2, w, h); c.restore(); }
function ptAlong(pts, u) { let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  let rem = L * clamp(u); for (let i = 1; i < pts.length; i++) { if (rem <= seg[i - 1]) { const f = seg[i - 1] ? rem / seg[i - 1] : 0; return [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]; } rem -= seg[i - 1]; } return pts[pts.length - 1]; }
