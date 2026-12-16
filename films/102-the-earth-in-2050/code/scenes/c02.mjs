// Film 102 · c02 ACT 1a: THE SCALE and what it TAKES (1.01–1.09, clip slot C3).
// S101 '1.01' THE SCALE RISES behind your hill (the frame of H.19 continues without a seam): the two Earths sink into its pans ·
//      1.02 the hazy one melts into the left pan: TAKES (ash light) · 1.03 the living one into the right: GIVES BACK (gold light)
//                                                                     carrier: PORTAL into the TAKES pan's light →
// S104 '1.04' LOUISIANA: the U.S. map, the state in gold; the camera flies down to it · 1.05 one data center, then ten gas plants wire
//      up to it (counted) · 1.06 smoke, and a strip of decades runs under them
//                                                                     carrier: PULL (the diagram shrinks into one of the towns) →
// S107 '1.07' ERIN BROCKOVICH: towns on the horizon send their lights to her name · 1.08 a data center rises: a gold tick, NOT AGAINST
//      DATA CENTERS · 1.09 a contract drops in, its lines blacked out (secret), signed and sealed; the neighbours raise their hands too
//      late: SIGNED BEFORE ANYONE ASKED                               carrier: the contract becomes the clip's FRAME (clipIn) →
// C3   the clip slot (footage in a frame, else the quote card plate)  carrier: PULL into the Louisiana dot of the world map (c03, 1.10)
import * as K from '../lib/f102_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
import { TWO } from './c01.mjs';
import { SC, PLANE, WORLD, LA, tiltFn, scaleWorld, scalePt } from './scaleworld.mjs';
import { clipShot, clipIn } from './clips102.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, GOLD, CYAN, AMBER, INK, STEEL, LEAF, ASH, PAPER } = K;
const { lab, env, zoomAt } = K;

// a sunk / sinking Earth of the H.19 pair (same look as c01's twoEarths): side 'L' hazy (slot 1), 'R' living (slot 2)
function pairEarth(ctx, t, side, x, y, r, a) {
  if (a <= 0 || r < 1) return; const live = side === 'R';
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, x, y, r * 1.9, [[0, rgba(live ? '#9fd17a' : '#9a9488', .16 * a)], [1, rgba('#2a4fb0', 0)]]); ctx.fillRect(x - r * 2, y - r * 2, r * 4, r * 4); ctx.restore();
  K.earth(ctx, x, y, r, t, { a, slot: live ? 2 : 1, N: 420, lon: live ? -60 : 20, spin: 2, green: live ? .9 : 0, haze: live ? 0 : .95, clouds: live ? .7 : .3, glow: .8 });
}

export default async function c02(Tm, R) {
  const tilt = tiltFn(Tm, R);
  // ================================================================ S101 THE SCALE
  const a19 = R['H.19'] - .3, z19 = (t) => 1.06 - .05 * sineIO(span(t, a19 - .4, R['1.01'] + .8));   // c01's S19 zoom, continued exactly
  const camOf = (t) => ({ x: K.drift(t, 5, 3), y: K.drift(t, 2, 1), z: 1 });
  const zOf = (t) => z19(t) * (1 + .075 * sineIO(span(t, R['1.01'] + 1.6, R['1.03'] + 2.7)));
  const panScreen = (t, side) => {   // the pan's light (screen) at time t, with the shot's zoom
    const G = K.scaleGeom({ x: SC.x, y: SC.y, s: SC.s, tilt: tilt(t) }), p = side === 'L' ? G.pL : G.pR, [x, y] = scalePt(camOf(t), p[0], p[1] - 40 * SC.s), z = zOf(t);
    return [960 + (x - 960) * z, 600 + (y - 600) * z, z];
  };
  const S101 = { id: '1.01', out: { k: 'portal', lead: .45, dur: 1.35, ease: sineIO, fadeFrom: .18, fadeTo: .55, radius: 92,
    win: (t) => { const [x, y, z] = panScreen(t, 'L'); return [x - 165 * z, y - 93 * z, 330 * z, 186 * z]; } },
    draw(ctx, t, s) {
      const t1 = s.r('1.01'), t2 = s.r('1.02'), t3 = s.r('1.03');
      const tTake = s.w('takes', 0, t2 + 1.6), tGive = s.w('gives', 0, t3 + 1.0);
      const build = span(t, t1 + .15, t1 + 1.7);
      const sk = { L: sineIO(span(t, t1 + 1.25, t1 + 2.75)), R: sineIO(span(t, t1 + 1.45, t1 + 2.95)) };
      const gone = { L: span(t, tTake - .2, tTake + .75), R: span(t, tGive - .2, tGive + .75) };
      const pulse = Math.sin(Math.PI * span(t, s.b - .75, s.b - .05));   // the TAKES light swells: the camera goes in
      const at = (G, side) => {   // the Earth's place and size: from the pair in the sky down into its pan
        const k = sk[side], [x0, y0, r0] = TWO[side], p = side === 'L' ? G.pL : G.pR, r1 = 62, g = gone[side];
        const r = lerp(r0, r1, k) * (1 - .8 * sineIO(g)), x = lerp(x0, p[0], k), y = lerp(y0, p[1] + 4 * G.s - r1 * .58, k) + 26 * sineIO(g);
        return { x, y, r, a: 1 - sineIO(span(g, .2, 1)), top: y - r, beam: Math.min(G.eL[1], G.eR[1]) + 18 };
      };
      ctx.save(); zoomAt(ctx, zOf(t), 960, 600);
      const GG = K.scaleGeom({ x: SC.x, y: SC.y, s: SC.s, tilt: tilt(t) });
      const inPan = (side) => (c, x, y, sc) => { const e = at(GG, side); if (e.top >= e.beam) pairEarth(c, t, side, e.x, e.y, e.r, e.a); };
      scaleWorld(ctx, t, { cam: camOf(t), tilt: tilt(t), u: build, back: span(t, t1, t1 + 1.8),
        glowL: sineIO(gone.L) * (1 + .6 * pulse), glowR: sineIO(gone.R), labL: span(t, tTake + .2, tTake + .9), labR: span(t, tGive + .2, tGive + .9),
        panL: inPan('L'), panR: inPan('R'),
        inScale: (c, G) => { for (const side of ['L', 'R']) { const e = at(G, side); if (e.top < e.beam || build < .56) pairEarth(c, t, side, e.x, e.y, e.r, e.a); } } });
      ctx.restore();
    } };

  // ================================================================ S104 LOUISIANA
  const US = { lon0: -126, lon1: -66, lat0: 23, lat1: 50 }, F = K.mapFrame(US, [160, 96, 1600, 660]);
  const pLA = F.P(-91.9, 31.1), KZ = 3.3, TGT = [880, 360];
  const plants = Array.from({ length: 10 }, (_, i) => [470 + i * 109, 722]);
  const S104 = { id: '1.04', out: { k: 'pull', lead: .4, dur: 1.3, ease: sineIO, fadeFrom: .4, fadeTo: .92, radius: 16, win: [404, 560, 192, 108] },
    draw(ctx, t, s) {
      const t4 = s.r('1.04'), t5 = s.r('1.05'), t6 = s.r('1.06');
      const tLa = s.w('Louisiana', 0, t4 + .45), tDC = s.w('data center', 0, t5 + 1.1), tTen = s.w('ten', 0, t5 + 4.3), tGas = s.w('gas', 0, tTen + .45), tDec = s.w('decades', 0, t6 + 1.5);
      K.ground(ctx, t, { glow: [960, 400, 1000, .34], stars: 30 });
      const fly = quartIO(span(t, tLa + .25, tDC - .15)), k = Math.exp(Math.log(KZ) * fly), dim = 1 - .45 * span(t, tTen - .3, tTen + .6);
      const ox = lerp(pLA[0], TGT[0], fly), oy = lerp(pLA[1], TGT[1], fly);
      const toS = ([x, y]) => [ox + (x - pLA[0]) * k, oy + (y - pLA[1]) * k];
      ctx.save(); ctx.globalAlpha *= dim; ctx.translate(ox, oy); ctx.scale(k, k); ctx.translate(-pLA[0], -pLA[1]);
      const gl = env(t, tLa - .15, 1e9), lw = 1.4 / k;
      K.mapDraw(ctx, F, { land: '#141d55', landA: .9, shapes: [['USA', rgba('#23317a', .9), rgba(STEEL.lit, .3), 1], ['US-TX', null, rgba(STEEL.lit, .28 * fly), 1], ['US-AR', null, rgba(STEEL.lit, .28 * fly), 1], ['US-MS', null, rgba(STEEL.lit, .28 * fly), 1], ['US-LA', rgba(GOLD.base, .85 * gl), rgba(GOLD.core, .9 * gl), 1]], lw });
      ctx.restore();
      // the passing light of the map (alive while the camera rests)
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const sx = lerp(-200, 2100, span(t, s.a, tDC)); ctx.fillStyle = K.rad(ctx, sx, 360, 560, [[0, rgba('#6f86d8', .14 * dim)], [1, rgba('#6f86d8', 0)]]); ctx.fillRect(0, 0, W, 760); ctx.restore();
      const [lx, ly] = toS(pLA);
      K.pin(ctx, lx, ly, 'LOUISIANA', span(t, tLa - .05, tLa + .6) * (1 - span(t, tDC - .6, tDC - .1)), t, { h: 54 });
      // one data center (at the site), then ten gas plants wired to it
      const [dx, dy] = toS(F.P(LA[0], LA[1])), dcU = span(t, tDC - .15, tDC + .55);
      for (let i = 0; i < 10; i++) {
        const ui = span(t, tTen - .1 + i * .085, tTen + .35 + i * .085); if (ui <= 0) continue;
        const [px, py] = plants[i];
        Q.wire(ctx, [px, py - 44], [dx, dy - 20], ui, { col: rgba(ASH.lit, .5), lw: 2 });
      }
      if (dcU > 0) { K.halo(ctx, dx, dy - 30, 160, .45 * dcU, CYAN.deep, CYAN.body); ctx.save(); ctx.globalAlpha *= clamp(dcU * 2); ctx.translate(0, (1 - expoOut(dcU)) * 30); K.dcIcon(ctx, dx, dy, 170, t, { slits: 1 }); ctx.restore(); }
      lab(ctx, '1 DATA CENTER', dx + 112, dy - 76, span(t, tDC + .1, tDC + .7), { size: 24, col: CYAN.body, align: 'left' });
      const gu = span(t, tTen - .5, tTen + .3);
      if (gu > 0) { ctx.save(); ctx.globalAlpha *= gu; ctx.fillStyle = K.lin(ctx, 0, 640, 0, 860, [[0, rgba('#070b26', 0)], [.35, rgba('#070b26', .82)], [1, rgba('#070b26', .9)]]); ctx.fillRect(-W, 640, W * 3, 400);
        ctx.strokeStyle = rgba('#6f86d8', .3); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(400, 723); ctx.lineTo(1530, 723); ctx.stroke(); ctx.restore(); }
      const smokeU = span(t, tDec - 1.4, tDec + .2);
      for (let i = 0; i < 10; i++) {
        const ui = span(t, tTen - .1 + i * .085, tTen + .35 + i * .085); if (ui <= 0) continue; const [px, py] = plants[i];
        ctx.save(); ctx.globalAlpha *= clamp(ui * 2); ctx.translate(0, (1 - expoOut(ui)) * 26); K.gasPlant(ctx, px, py, .72, t, { smoke: .25 + .75 * smokeU, burn: smokeU }); ctx.restore();
      }
      const nOn = Math.round(10 * clamp((t - (tTen - .1)) / (.085 * 9 + .3)));
      if (nOn > 0) { big(ctx, [[String(nOn), .5]], 300, 748, 150, span(t, tTen - .1, tTen + .3), { align: 'center' }); caps(ctx, 'NEW GAS PLANTS', 300, 800, span(t, tGas - .05, tGas + .5), { size: 22, col: ASH.lit, align: 'center', spacing: .2 }); }
      // decades: a strip of years runs under the burning row
      const yu = span(t, tDec - 1.5, tDec - .9);
      if (yu > 0) { const cur = lerp(2026, 2056, sineIO(span(t, tDec - 1.1, tDec + 1.8))); Q.yearStrip(ctx, 470, 800, 981, [2026, 2036, 2046, 2056], cur, yu); }
      lab(ctx, 'DECADES', 1650, 760, span(t, tDec - .05, tDec + .5), { size: 30, col: P.cream });
    } };

  // ================================================================ S107 ERIN BROCKOVICH
  const TOWNS = [[500, 4, 1], [170, 4, 2], [1420, 4, 3], [1750, 4, 4]];   // x, houses, seed (the first one receives the Louisiana diagram)
  const HY = 806, PAP = [960, 452, 300, 390];
  const zSh = (t, s, t9) => 1 + .03 * sineIO(span(t, s.a, t9)) + .07 * sineIO(span(t, t9 - .2, s.b + .6));
  // the signed contract on screen (the shot's zoom applied): the frame the clip C3 opens in (clipIn: footage) or the portal (quote card)
  const win107 = (t, s) => { const z = zSh(t, s, s.r('1.09')), x = 960 + (PAP[0] - 960) * z, y = 560 + (PAP[1] - 560) * z; return [x - PAP[2] / 2 * z, y - PAP[3] / 2 * z, PAP[2] * z, PAP[3] * z]; };
  const S107 = { id: '1.07', pre: .25, out: clipIn(Tm, 'C3', { lead: .45, dur: 1.3, radius: 6, win: win107,
    plate: { k: 'portal', lead: .45, dur: 1.3, ease: sineIO, fadeFrom: .25, fadeTo: .6, radius: 6, win: win107 } }),
    draw(ctx, t, s) {
      const t7 = s.r('1.07'), t8 = s.r('1.08'), t9 = s.r('1.09');
      const tName = s.w('Brockovich', 0, t7 + 1.3), tTowns = s.w('towns', 0, t7 + 2.3), tDCs = s.w('data centers', 0, t8 + 1.2);
      const tSecret = s.w('secret', 0, t9 + .9), tSigned = s.w('signed', 0, t9 + 1.8), tAsk = s.w('ask', 0, t9 + 3.0), tQ = s.w('question', 0, t9 + 3.7);
      K.ground(ctx, t, { glow: [960, 360, 1000, .3], stars: 90 });
      ctx.save(); zoomAt(ctx, zSh(t, s, t9), 960, 560);
      // the land and the towns on the horizon
      ctx.fillStyle = K.lin(ctx, 0, HY - 10, 0, H, [[0, '#0b1240'], [1, '#050820']]); ctx.fillRect(-200, HY - 6, W + 400, H);
      ctx.strokeStyle = rgba('#6f86d8', .35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-200, HY - 6); ctx.lineTo(W + 200, HY - 6); ctx.stroke();
      const wins = [];
      for (const [tx, n, seed] of TOWNS) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, tx, HY - 20, 260, [[0, rgba(AMBER.base, .16)], [1, rgba(AMBER.base, 0)]]); ctx.fillRect(tx - 300, HY - 300, 600, 340); ctx.restore();
        const r = K.prng(seed); for (let i = 0; i < n; i++) { const w = 64 + r() * 34, x = tx + (i - (n - 1) / 2) * 88 + (r() - .5) * 20; K.house(ctx, x, HY - 4, w, t, { lit: .75 + .25 * Math.sin(t * .8 + i + seed) }); wins.push([x - w * .09, HY - 4 - w * .62 * .47]); } }
      // the towns' lights travel to her name
      const nm = span(t, tName - .35, tName + .5), nameY = lerp(300, 178, sineIO(span(t, tDCs - 1.0, tDCs - .2))), nameS = lerp(92, 66, sineIO(span(t, tDCs - 1.0, tDCs - .2)));
      wins.forEach(([wx, wy], i) => {
        const t0 = tTowns - .7 + i * .11, u = span(t, t0, t0 + 1.1); if (u <= 0 || u >= 1) return;
        const e = sineIO(u), tx = 960 + (i - wins.length / 2) * 14, ty = nameY + 30, cx = (wx + tx) / 2, cy = Math.min(wy, ty) - 120;
        const x = (1 - e) * (1 - e) * wx + 2 * (1 - e) * e * cx + e * e * tx, y = (1 - e) * (1 - e) * wy + 2 * (1 - e) * e * cy + e * e * ty;
        K.halo(ctx, x, y, 22, .8 * Math.sin(Math.PI * u), AMBER.base, AMBER.core); ctx.fillStyle = rgba(AMBER.core, Math.sin(Math.PI * u)); ctx.beginPath(); ctx.arc(x, y, 3.5, 0, 7); ctx.fill();
      });
      K.nameC(ctx, 'Erin Brockovich', 'ENVIRONMENTAL CAMPAIGNER', 960, nameY, nm, { size: nameS });
      // 1.08 a data center rises between the towns: she is not against it
      const dcU = span(t, tDCs - .55, tDCs + .35), back9 = span(t, tSecret - .5, tSecret + .4);
      if (dcU > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, HY - 4); ctx.clip(); ctx.globalAlpha *= 1 - .55 * back9; K.halo(ctx, 960, HY - 60, 300, .35 * dcU, CYAN.deep, CYAN.body); K.dcIcon(ctx, 960, HY - 4 + (1 - expoOut(dcU)) * 150, 420, t, { slits: 1 }); ctx.restore(); }
      const tk = span(t, tDCs - .05, tDCs + .45) * (1 - span(t, tSecret - .7, tSecret - .3)), lw8 = K.capsW('NOT AGAINST DATA CENTERS', 28, .22);
      Q.tick(ctx, 960 - lw8 / 2 - 44, 594, 52, tk); lab(ctx, 'NOT AGAINST DATA CENTERS', 960 + 22, 604, tk, { size: 28, col: GOLD.lit });
      // 1.09 the deal: a contract drops in front, its lines blacked out; signed, sealed; the neighbours ask too late
      const pu = span(t, tSecret - .45, tSecret + .35), red = span(t, tSecret - .05, tSecret + .5), sg = span(t, tSigned - .05, tSigned + .7), se = span(t, tSigned + .6, tSigned + 1.1);
      if (pu > 0) {
        const py = lerp(-260, PAP[1], expoOut(pu)), rot = -.03 * (1 - expoOut(pu));
        Q.paper(ctx, PAP[0], py, t, { w: PAP[2], h: PAP[3], title: 'AGREEMENT', lines: 7, sign: sg, seal: se, rot, glow: .4 * pu });
        if (red > 0) {   // the redaction bars sit on the paper's own lines (same transform as Q.paper)
          ctx.save(); ctx.translate(PAP[0], py); ctx.rotate(rot + K.drift(t, .004, PAP[0] * .01)); const r = K.prng(21);
          for (let i = 0; i < 7; i++) { const ki = span(red, i / 9, i / 9 + .35), ww = (PAP[2] - 60) * (.5 + .45 * r()); ctx.fillStyle = rgba('#141a3c', .92); ctx.fillRect(-PAP[2] / 2 + 28, -PAP[3] / 2 + 98 + i * PAP[3] * .055 - 5, ww * sineIO(ki), 14); }
          ctx.restore();
        }
      }
      const nb = span(t, tAsk - .6, tAsk + .2);
      Q.crowdFace(ctx, 330, HY + 40, t, { n: 5, gap: 56, h: 96, u: span(t, tSecret, tSecret + 1.2), face: 1, seed: 5 });
      Q.crowdFace(ctx, 1590, HY + 40, t, { n: 5, gap: 56, h: 96, u: span(t, tSecret + .2, tSecret + 1.4), face: -1, seed: 9 });
      for (const [x0, i] of [[250, 0], [330, 1], [410, 2], [1510, 3], [1590, 4], [1670, 5]]) { const k = span(t, tQ - .45 + i * .07, tQ + .05 + i * .07); if (k > 0) K.T(ctx, '?', x0, HY - 92 - 16 * expoOut(k), { size: 50, serif: true, col: P.cream, align: 'center', a: k * .92 }); }
      ctx.restore();
      lab(ctx, 'SIGNED BEFORE ANYONE ASKED', 960, 742, span(t, tQ + .15, tQ + .75), { size: 30, col: GOLD.lit });
    } };

  // ================================================================ C3 (clip slot) → the Louisiana dot of the world map (c03 S110)
  const WF = K.mapFrame(WORLD.view, WORLD.rect), [lx, ly] = WF.P(LA[0], LA[1]);
  const C3 = clipShot(Tm, R, 'C3', '1.10', { into: [lx - 64, ly - 36, 128] });

  return [S101, S104, S107, C3];
}
