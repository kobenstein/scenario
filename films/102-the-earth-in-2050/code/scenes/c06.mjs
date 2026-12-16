// Film 102 · c06 ACT 4: SET THE DIRECTION FIRST · THE RULE (4.01–4.19).
// S401 '4.01' (the subscribe ring has become the instrument's cyan ring) THE INSTRUMENT: the gold needle swings and is SET on the living
//      Earth: 1 DIRECTION; only then the ring spins up: 2 SPEED          carrier: PAN right, a gold light runs along the needle's track →
// S402 '4.02' A BLANKET FREEZE drops over a data centre; the same building rises across the border: BUILT ELSEWHERE (IEA) ·
//      4.03 the rule sheet comes down between them, its lines write themselves; CITY · STATE · COUNTRY
//                                                                     carrier: PORTAL into the rule sheet →
// S404 '4.04' THE RULE as a working diagram: a new data centre rolls up to the grid gate; the gate stays shut until its own clean-power
//      block docks; the 24 hours fill one by one: FOR EVERY HOUR IT RUNS · 4.05 the ground under it dries: the evaporation tower is struck
//      out, a closed loop stays · 4.06 an amber heat line runs to the town   carrier: PULL (the diagram shrinks into the valley building) →
// S407 '4.07' THE VALLEY 2050 (the hook's picture): its own power, the closed loop, the heat line: THE BUILDING FROM 2050
//                                                                     carrier: PULL (the valley shrinks into the last building of a queue) →
// S408 '4.08' THE LINE: data centres queue at the grid gate; the one with its own clean power hops to the front, the gate opens
//                                                                     carrier: PULL (the line shrinks into the Dublin pin) →
// S409 '4.09' IRELAND: data centres round Dublin; a gauge to AT LEAST 80 % NEW IRISH RENEWABLES (annual, within 6 years of connection) ·
//      4.10 the 24-hour strip: only the sunny hours match: HOURLY MATCH · NO COUNTRY YET
//                                                                     carrier: PAN right, the strip's gold bar travels and becomes the lid →
// S411 '4.11' EVERYTHING ELSE THAT BURNS: factory, power plant, furnace, car; the gold bar grows ONE SIZE LARGER and comes down as the
//      lid: A CAP ON CARBON · 4.12 the EU's cap: 2005 → today ≈ HALF · 4.13 the lid says HOW MUCH; below it two different ways: HOW? ·
//      4.14 the two ways part                                         carrier: PORTAL into the sun token →
// S415 '4.15' WAY 1 OF 2 (gold sun sign): sun, wind, batteries; a data centre that eases off at the evening peak (schematic) · 4.16 a
//      power line strides over the land, past your house: NEAR YOU    carrier: PAN right (the next way slides in) →
// S417 '4.17' WAY 2 OF 2 (violet steady sign): weather passes, the output stays flat: a nuclear plant, a geothermal well · 4.18 STEADY ·
//      COSTLY · LATE                                                  carrier: PAN right, a gold light →
// S419 '4.19' THE RULE SHEET in full light, every part on it, the signature line empty; a pen hovers and does not sign
//                                                                     HARD CUT at mid-roll 2 (c07: the sheet's top edge rhymes the lid line)
import * as K from '../lib/f102_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, back, big, caps, capsW, GOLD, CYAN, AMBER, INK, STEEL, LEAF, ASH, SEA, DRY, NIGHT, VIOLET2, PAPER } = K;
const { lab, env, zoomAt } = K;

// ----------------------------------------------------------------------- shared pieces
// the gold needle (direction): pivot (x, y), length L, angle th (screen radians)
export function needle(ctx, x, y, L, th, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(th);
  K.halo(ctx, L * .5, 0, L * .75, .2 * (o.glow ?? 1), GOLD.base, GOLD.core);
  ctx.fillStyle = K.lin(ctx, 0, -12, 0, 12, [[0, GOLD.core], [.5, GOLD.lit], [1, GOLD.base]]);
  ctx.beginPath(); ctx.moveTo(-L * .2, 0); ctx.lineTo(0, -12); ctx.lineTo(L, 0); ctx.lineTo(0, 12); ctx.closePath(); ctx.fill();
  ctx.fillStyle = GOLD.shade; ctx.beginPath(); ctx.arc(0, 0, 18, 0, 7); ctx.fill(); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(0, 0, 9, 0, 7); ctx.fill();
  if (o.lock) { const k = o.lock, r = lerp(40, 24, expoOut(k)); ctx.strokeStyle = rgba(GOLD.core, clamp(k * 3)); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke(); }
  ctx.restore();
}
// the cyan ring (speed): base circle + three arcs at angle `spin`; sp 0..1 how fast it runs (brighter)
export function speedRing(ctx, x, y, r, spin, a, sp = 0) {
  if (a <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  K.halo(ctx, x, y, r * 2.2, (.2 + .3 * sp) * a, CYAN.deep, CYAN.body);
  ctx.strokeStyle = rgba(CYAN.body, .3 * a); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  for (let i = 0; i < 3; i++) { ctx.strokeStyle = rgba(CYAN.body, (.85 - i * .22) * a); ctx.lineWidth = 5 - i * 1.4; ctx.beginPath(); ctx.arc(x, y, r + i * 14, spin + i * 2.1, spin + i * 2.1 + Math.PI * (1 + .3 * sp)); ctx.stroke(); }
  ctx.restore();
}
// a soft cover dropped over something: x centre, y0 its top when landed, w × h; u 0..1 the drop
function blanket(ctx, x, yTop, w, h, u, t) {
  if (u <= 0) return; const e = expoOut(clamp(u)), y0 = lerp(yTop - 460, yTop, e) + 6 * Math.sin(Math.PI * span(u, .55, 1));
  ctx.save(); ctx.globalAlpha *= clamp(u * 3);
  ctx.fillStyle = K.lin(ctx, 0, y0, 0, y0 + h, [[0, '#e4e9f6'], [1, '#a9b6d8']]);
  ctx.beginPath(); ctx.moveTo(x - w / 2, y0 + 34); ctx.quadraticCurveTo(x, y0 - 20, x + w / 2, y0 + 34); ctx.lineTo(x + w / 2 + 16, y0 + h);
  for (let i = 10; i >= 0; i--) ctx.lineTo(x - w / 2 - 16 + (w + 32) * i / 10, y0 + h + (i % 2 ? 9 : -5)); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba('#7f8db8', .55); ctx.lineWidth = 3; for (const f of [-.3, -.02, .28]) { ctx.beginPath(); ctx.moveTo(x + f * w, y0 + 30); ctx.quadraticCurveTo(x + f * w + 14, y0 + h * .55, x + f * w - 8, y0 + h - 4); ctx.stroke(); }
  caps(ctx, 'FREEZE', x, y0 + h * .55, clamp(u * 2), { size: 34, col: '#24305e', align: 'center', spacing: .3 });
  ctx.restore();
}
// a level chip: CITY / STATE / COUNTRY with nested rings (lvl 0..2)
function chip(ctx, x, y, label, lvl, u) {
  if (u <= 0) return; const e = expoOut(clamp(u)), w = 250, h = 70;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(0, (1 - e) * 30);
  ctx.fillStyle = rgba(NIGHT.a, .92); ctx.strokeStyle = rgba(GOLD.lit, .7); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, h / 2); ctx.fill(); ctx.stroke();
  for (let i = 0; i <= lvl; i++) { ctx.strokeStyle = rgba(GOLD.lit, i === lvl ? .95 : .4); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x - w / 2 + 42, y, 6 + i * 7, 0, 7); ctx.stroke(); }
  caps(ctx, label, x - w / 2 + 84, y + 8, 1, { size: 22, col: P.cream, spacing: .18 });
  ctx.restore();
}
// flat ground band from y0 down (night), with a soft top line
export function groundBand(ctx, y0, o = {}) {
  ctx.fillStyle = K.lin(ctx, 0, y0, 0, H, [[0, o.top || '#141d4c'], [1, o.bot || '#090e2c']]); ctx.fillRect(-W, y0, W * 3, H * 2);
  ctx.fillStyle = rgba(o.line || '#4a5aa8', .5); ctx.fillRect(-W, y0, W * 3, 2);
}
// a small navy plate behind a label on a busy picture
export const plate = (ctx, cx, cy, w, h, a) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rgba(NIGHT.a, .82); ctx.beginPath(); ctx.roundRect(cx - w / 2, cy - h / 2, w, h, h / 2); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .14); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); };
// a cloud (flat, two-tone)
export function cloud(ctx, x, y, s, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#c9cfe6'; for (const [dx, dy, r] of [[-40, 6, 30], [-8, -12, 40], [34, 2, 32], [62, 12, 22]]) { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, 7); ctx.fill(); } ctx.fillStyle = '#9aa3c6'; ctx.fillRect(x - 70 * s, y + 10 * s, 150 * s, 24 * s); ctx.restore(); }

export default async function c06(Tm, R) {
  const at = (ph, row, d = .5) => { try { return Tm.G(ph, 0, R[row] - .05); } catch { return R[row] + d; } };
  const MR2 = (() => { try { return Tm.MR(2); } catch { return R['4.19'] + 3.8; } })();

  // ================================================================ S401 THE INSTRUMENT: DIRECTION FIRST, THEN SPEED
  const NP = [600, 440], NL = 330, EL4 = [1470, 430], ER = 175;
  const thAim = Math.atan2(EL4[1] - NP[1], EL4[0] - NP[0]);
  const S401 = { id: '4.01', pre: .9,
    out: { k: 'fn', lead: .35, dur: 1.3, fn: K.panFn({ dir: -1, carrier: (ctx, u, t) => { const e = quartIO(u), x = lerp(EL4[0] - ER - 30, 330, e), y = lerp(EL4[1], 560, e); K.halo(ctx, x, y, 70, .85 * Math.sin(Math.PI * u), GOLD.base, GOLD.core); } }) },
    draw(ctx, t, s) {
      const tDir = at('direction', '4.01'), tFirst = at('first', '4.01'), tSpeed = at('speed', '4.01');
      K.ground(ctx, t, { glow: [1000, 440, 1100, .3], stars: 60, seed: 4 });
      // camera: from the subscribe ring (the pivot held where the ring was, 1.32×) out to the whole instrument
      const zo = sineIO(span(t, s.a, s.a + 1.9)), z = lerp(1.32, 1, zo) * (1 + .025 * sineIO(span(t, s.a + 1.9, s.b))), sx = lerp(540, NP[0], zo), sy = lerp(360, NP[1], zo);
      ctx.save(); ctx.translate(sx - NP[0] * z, sy - NP[1] * z); ctx.scale(z, z);
      // the living Earth it will be set on
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, EL4[0], EL4[1], ER * 2.2, [[0, rgba('#9fd17a', .2)], [1, rgba('#2a4fb0', 0)]]); ctx.fillRect(EL4[0] - ER * 2.2, EL4[1] - ER * 2.2, ER * 4.4, ER * 4.4); ctx.restore();
      K.earth(ctx, EL4[0], EL4[1], ER, t, { slot: 4, N: 330, lon: -60, spin: 3, green: .9, haze: 0, clouds: .7, glow: .8 });
      // the needle: idle sway → swings onto the Earth (overshoot) → locked
      const th0 = -2.35 + .35 * Math.sin(t * .8), sw = span(t, tDir - .15, tDir + .85), th = lerp(th0, thAim, back(sw)), lock = span(t, tFirst - .05, tFirst + .35);
      // the ring: still until SPEED, then it spins up
      const sp = sineIO(span(t, tSpeed - .2, tSpeed + .7)), spin = .15 * t + 7.5 * Math.max(0, t - tSpeed + .2) * sp;
      speedRing(ctx, NP[0], NP[1], 150, spin, 1, sp);
      // the track from the needle tip to the Earth (dashes run with the ring)
      const tk = span(t, tFirst - .1, tFirst + .5);
      if (tk > 0) { const x0 = NP[0] + Math.cos(thAim) * (NL + 18), y0 = NP[1] + Math.sin(thAim) * (NL + 18), x1 = EL4[0] - Math.cos(thAim) * (ER + 26), y1 = EL4[1] - Math.sin(thAim) * (ER + 26);
        ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .8 * tk); ctx.lineWidth = 3; ctx.setLineDash([14, 12]); ctx.lineDashOffset = -spin * 30; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, sineIO(tk)), lerp(y0, y1, sineIO(tk))); ctx.stroke(); ctx.restore(); }
      needle(ctx, NP[0], NP[1], NL, th, { lock, glow: 1 + 1.5 * Math.sin(Math.PI * lock) });
      if (lock > 0 && lock < 1) K.halo(ctx, NP[0], NP[1], 160, .5 * Math.sin(Math.PI * lock), GOLD.base, GOLD.core);
      ctx.restore();
      // labels (screen space, after the camera has settled)
      lab(ctx, '1 · DIRECTION', NP[0] + Math.cos(thAim) * 512, NP[1] + Math.sin(thAim) * 512 - 46, span(t, tFirst - .05, tFirst + .5), { size: 28, col: GOLD.lit });
      lab(ctx, '2 · SPEED', NP[0], NP[1] + 236, span(t, tSpeed - .05, tSpeed + .5), { size: 28, col: CYAN.body });
    } };

  // ================================================================ S402 A BLANKET FREEZE · BUILT ELSEWHERE · ONE RULE
  const GY2 = 700, L2 = 520, R2 = 1400, PAP = [960, 400, 300, 390], tR3 = at('rule', '4.03');
  const cam402 = (t, tRule) => { const k = sineIO(span(t, tRule - .3, tRule + 1.4)); return { z: 1 + .12 * k + .02 * sineIO(span(t, tRule + 1.4, tRule + 6)), fx: 960, fy: lerp(540, 430, k) }; };
  const S402 = { id: '4.02', pre: .25,
    out: { k: 'portal', lead: .4, dur: 1.3, ease: sineIO, fadeFrom: .2, fadeTo: .6, radius: 8, win: (t) => { const c = cam402(t, tR3); const [x, y, w, h] = PAP; return [c.fx + (x - w / 2 - c.fx) * c.z, c.fy + (y - h / 2 - c.fy) * c.z, w * c.z, h * c.z]; } },
    draw(ctx, t, s) {
      const t3 = s.r('4.03'), tBl = at('blanket', '4.02'), tFr = at('freeze', '4.02'), tSh = at('shifts', '4.02'), tEl = at('elsewhere', '4.02'), tAg = at('energy agency', '4.02');
      const tRule = at('rule', '4.03'), tCity = at('city', '4.03'), tState = at('state', '4.03'), tCountry = at('country', '4.03'), tWrite = at('write', '4.03');
      K.ground(ctx, t, { glow: [960, 560, 1200, .26], stars: 40, seed: 6 });
      const c = cam402(t, tRule); ctx.save(); zoomAt(ctx, c.z, c.fx, c.fy);
      const dim = 1 - .7 * sineIO(span(t, tRule - .4, tRule + .6));
      ctx.save(); ctx.globalAlpha *= dim;
      // two plots of land and the border between them
      ctx.fillStyle = K.lin(ctx, 0, GY2, 0, H, [[0, '#1a2352'], [1, '#0b1030']]); ctx.fillRect(-200, GY2, 1160, 600);
      ctx.fillStyle = K.lin(ctx, 0, GY2, 0, H, [[0, '#1d2858'], [1, '#0c1234']]); ctx.fillRect(960, GY2, 1160, 600);
      ctx.fillStyle = rgba('#4a5aa8', .5); ctx.fillRect(-200, GY2, 2320, 2);
      ctx.save(); ctx.strokeStyle = rgba(P.cream, .45); ctx.lineWidth = 3; ctx.setLineDash([12, 12]); ctx.beginPath(); ctx.moveTo(960, 300); ctx.lineTo(960, 860); ctx.stroke(); ctx.restore();
      caps(ctx, 'BORDER', 960, 290, span(t, s.a, s.a + .8), { size: 18, col: INK.sub, align: 'center', spacing: .3 });
      // HERE: the data centre, then the blanket freeze
      const fz = span(t, tBl - .15, tFr + .25);
      K.dcIcon(ctx, L2, GY2, 380, t, { steel: .35, slits: 1 - sineIO(span(t, tFr - .1, tFr + .4)) });
      blanket(ctx, L2, GY2 - 190, 440, 196, fz, t);
      // ELSEWHERE: the same building rises across the border, its gas stack with it
      const rs = span(t, tSh - .1, tEl + .3);
      if (rs > 0) { ctx.save(); ctx.beginPath(); ctx.rect(960, 0, 1200, GY2 + 1); ctx.clip(); ctx.translate(0, (1 - expoOut(rs)) * 190);
        K.gasPlant(ctx, R2 + 270, GY2, 1.2, t, { smoke: span(t, tEl, tEl + 1), col: ASH.shade }); K.dcIcon(ctx, R2, GY2, 380, t, { steel: .35 }); ctx.restore(); }
      // the shift: a dashed arc from here to there
      const ar = span(t, tSh - .05, tEl + .2);
      if (ar > 0) { ctx.save(); ctx.strokeStyle = rgba(STEEL.lit, .85); ctx.lineWidth = 4; ctx.setLineDash([16, 12]); ctx.beginPath(); const n = 40, e = sineIO(ar); let px = 0, py = 0;
        for (let i = 0; i <= n * e; i++) { const k = i / n; px = lerp(L2 + 60, R2 - 60, k); py = 470 - 170 * Math.sin(Math.PI * k); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.setLineDash([]);
        if (e > .96) { ctx.fillStyle = STEEL.lit; ctx.beginPath(); ctx.moveTo(R2 - 60, 486); ctx.lineTo(R2 - 84, 456); ctx.lineTo(R2 - 50, 452); ctx.closePath(); ctx.fill(); } ctx.restore(); }
      ctx.restore();
      plate(ctx, L2, 830, 300, 56, span(t, tFr - .05, tFr + .4) * dim); lab(ctx, 'FREEZE HERE', L2, 840, span(t, tFr - .05, tFr + .4) * dim, { size: 24, col: P.cream });
      plate(ctx, R2, 830, 360, 56, span(t, tEl - .05, tEl + .4) * dim); lab(ctx, 'BUILT ELSEWHERE', R2, 840, span(t, tEl - .05, tEl + .4) * dim, { size: 24, col: STEEL.lit });
      // 4.03 ONE RULE: the sheet comes down between them and writes itself; any city, state or country
      const pu = span(t, tRule - .55, tRule + .35);
      if (pu > 0) { const [x, y, w, h] = PAP, py = lerp(-260, y, expoOut(pu));
        Q.paper(ctx, x, py, t, { w, h, title: 'THE RULE', lines: Math.round(6 * sineIO(span(t, tRule + .2, tWrite + .4))), sign: 0, glow: .9 * pu, rot: -.02 * (1 - pu) }); }
      ctx.restore();
      chip(ctx, 660, 690, 'CITY', 0, span(t, tCity - .1, tCity + .35));
      chip(ctx, 960, 690, 'STATE', 1, span(t, tState - .1, tState + .35));
      chip(ctx, 1260, 690, 'COUNTRY', 2, span(t, tCountry - .1, tCountry + .35));
    } };

  // ================================================================ S404 THE RULE AT WORK
  const GY = 690, GATE = 740, DCX = 1120, DCW = 380, CBX = 1490, ZW = (t, s) => 1.26 + .04 * sineIO(span(t, s.a, s.b)), XS = (x, z) => 900 + (x - 900) * z;
  const HOUSES = [[70, 80], [160, 66], [255, 88], [350, 70]];
  const VCAM = { x: 300, y: 0, z: 1.12, fx: 1300, fy: 690 };   // the valley camera of 4.07 (the hook's framing of the building)
  const bldWin = (t) => { const [bx0, bx1, by, bh] = K.VAL.bld, c = { ...VCAM, x: VCAM.x + K.drift(t, 5, 2), y: VCAM.y + K.drift(t, 3, 4) }; const [x, y] = K.viewPt(c, .9, (bx0 + bx1) / 2, by - bh * .55); const z = 1.3; return [x - 400 * XS(DCX, z) / W, y - 225 * (GY - 62 * z) / H, 400, 225]; };
  const S404 = { id: '4.04', pre: .5,
    out: { k: 'pull', lead: .4, dur: 1.4, ease: sineIO, fadeFrom: .45, fadeTo: .95, radius: 14, win: (t) => bldWin(t) },
    draw(ctx, t, s) {
      const t4 = s.r('4.04'), t5 = s.r('4.05'), t6 = s.r('4.06');
      const tDC = at('data center', '4.04'), tGrid = at('grid connection', '4.04'), tOnly = at('only if', '4.04'), tBring = at('brings', '4.04'), tClean = at('clean power', '4.04'), tOwn = at('own', '4.04'), tHours = at('very hours', '4.04'), tRun = at('run', '4.04');
      const tWater = at('water', '4.05'), tScarce = at('scarce', '4.05'), tNo = at('no cooling', '4.05'), tEvap = at('evaporation', '4.05');
      const tHeat = at('waste heat', '4.06'), tWarm = at('warms', '4.06'), tTown = at('town', '4.06');
      K.ground(ctx, t, { glow: [1150, 560, 1100, .28], stars: 50, seed: 9 });
      const zw = ZW(t, s); ctx.save(); zoomAt(ctx, zw, 900, GY);
      groundBand(ctx, GY);
      // 4.05 the ground under the building dries out
      const dry = sineIO(span(t, tWater - .1, tScarce + .6));
      if (dry > 0) { ctx.save(); ctx.globalAlpha *= dry; ctx.fillStyle = K.rad(ctx, DCX, GY + 30, 420, [[0, rgba(DRY.base, .75)], [.7, rgba(DRY.shade, .5)], [1, rgba(DRY.shade, 0)]]); ctx.beginPath(); ctx.ellipse(DCX, GY + 34, 420, 60, 0, 0, 7); ctx.fill();
        ctx.strokeStyle = rgba(DRY.shade, .9); ctx.lineWidth = 2.5; const r = K.prng(5); for (let i = 0; i < 9; i++) { let x = DCX - 330 + i * 80 + r() * 30, y = GY + 14 + r() * 30; ctx.beginPath(); ctx.moveTo(x, y); for (let j = 0; j < 3; j++) { x += 14 + r() * 22; y += (r() - .5) * 18; ctx.lineTo(x, y); } ctx.stroke(); } ctx.restore(); }
      // the town (left) and the grid coming in over it
      const warm = HOUSES.map((h, i) => span(t, tWarm - .5 + (3 - i) * .12, tWarm + .1 + (3 - i) * .12));
      HOUSES.forEach(([x, w], i) => K.house(ctx, x, GY, w, t, { lit: .25 + .75 * warm[i], col: '#141c48' }));
      const p2 = Q.pylon(ctx, 470, GY - 6, 240, { col: STEEL.lit, a: .9 });
      Q.wire(ctx, [-120, 440], p2[0], 1, { col: rgba(STEEL.lit, .7), sag: 26 }); Q.wire(ctx, p2[1], [GATE - 90 + 150 * .28, GY - 150 + 30], 1, { col: rgba(STEEL.lit, .7), sag: 18 });
      // the grid gate: shut until the clean block has docked
      const open = sineIO(span(t, tOwn - .15, tOwn + .55));
      Q.gate(ctx, GATE, GY, 1, open, { col: STEEL.lit });
      // the data centre rolls up
      const dx = lerp(2250, DCX, expoOut(span(t, t4 - .35, tDC + .45))), lit = .25 + .75 * open;
      // connection gate → building: dashed while shut, gold once open
      const cw0 = [GATE + 100, GY - 46], cw1 = [dx - DCW / 2, GY - 60];
      if (open < 1) { ctx.save(); ctx.strokeStyle = rgba(STEEL.lit, .5 * (1 - open)); ctx.lineWidth = 3; ctx.setLineDash([10, 10]); ctx.beginPath(); ctx.moveTo(...cw0); ctx.lineTo(...cw1); ctx.stroke(); ctx.restore(); }
      if (open > 0) Q.wire(ctx, cw0, cw1, open, { col: GOLD.lit, lw: 4, sag: 6, glow: 1 });
      // 4.05 the evaporation tower on the roof (struck out) and the closed loop that stays
      const evU = span(t, tWater - .2, tWater + .5), evOut = span(t, tNo + .35, tNo + 1.1), loop = span(t, tEvap - .1, tEvap + .6);
      if (evU > 0 && evOut < 1) Q.evapTower(ctx, dx + 105, GY - DCW * .34 - 14 + (1 - expoOut(evU)) * 40, .55, t, { a: (1 - evOut) * clamp(evU * 2), plume: 1 - evOut });
      K.dcIcon(ctx, dx, GY, DCW, t, { slits: lit, solar: .9 });
      if (loop > 0) { const ly = GY - DCW * .34 - DCW * .05; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .9 * loop); ctx.lineWidth = 4; ctx.setLineDash([20, 10]); ctx.lineDashOffset = -t * 40; ctx.beginPath(); ctx.ellipse(dx + 20, ly, DCW * .38 * sineIO(loop), 14, 0, 0, 7); ctx.stroke(); ctx.restore(); }
      if (evOut < 1) { ctx.save(); ctx.globalAlpha *= 1 - evOut; Q.strike(ctx, dx + 40, GY - DCW * .34 - 120, dx + 175, GY - DCW * .34 + 6, span(t, tNo - .05, tNo + .3), { lw: 9 }); ctx.restore(); }
      // its own new clean power docks beside it
      const cb = expoOut(span(t, tBring - .15, tClean + .35)), cbx = lerp(2300, CBX, cb);
      if (cb > 0) { Q.cleanBlock(ctx, cbx, GY, 1.25, t); const wu = span(t, tClean + .2, tOwn + .1); if (wu > 0) Q.wire(ctx, [cbx - 100, GY - 70], [dx + DCW / 2, GY - 70], wu, { col: GOLD.lit, lw: 4, sag: 4, glow: 1 }); }
      // 4.06 the waste heat runs to the town
      const ht = sineIO(span(t, tHeat - .1, tWarm + .5));
      if (ht > 0) { const x0 = dx - DCW / 2, x1 = lerp(x0, 80, ht), yy = GY + 16;
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [lw, al] of [[16, .12], [6, .4], [2.5, .95]]) { ctx.strokeStyle = rgba(AMBER.base, al); ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x0, GY - 20); ctx.lineTo(x0 - 16, yy); ctx.lineTo(x1, yy); ctx.stroke(); }
        for (let i = 0; i < 10; i++) { const ph = ((t * .4 + i / 10) % 1), x = lerp(x0, 80, ph); if (x < x1) continue; ctx.fillStyle = rgba(AMBER.core, .9); ctx.beginPath(); ctx.arc(x, yy, 4, 0, 7); ctx.fill(); } ctx.restore(); }
      ctx.restore();
      // 4.04 the hours: every hour it runs is matched (the cursor fills them one by one)
      const su = env(t, tHours - .5, t5 + .2, .4, .45), cur = 24 * sineIO(span(t, tHours, tRun + .5));
      if (su > 0) { plate(ctx, 960, 800, 940, 104, su); Q.strip24(ctx, 540, 770, 840, 38, t, { u: su, fill: (h) => clamp(cur - h), col: GOLD, hours: true }); }
      // labels: one idea at a time
      const uGrid = env(t, tGrid - .05, tOwn + 1.2);
      const L = [['NEW DATA CENTER', XS(DCX, zw), 400, env(t, tDC - .1, tGrid + .6), P.cream],
        ['GRID CONNECTION', XS(GATE, zw), 400, uGrid, STEEL.lit],
        ['ITS OWN NEW CLEAN POWER', Math.min(XS(CBX, zw), 1560), 400, env(t, tClean - .1, tHours - .1), GOLD.lit],
        ['FOR EVERY HOUR IT RUNS', 960, 742, env(t, tHours - .1, t5 + .2), GOLD.lit],
        ['WATER SCARCE', XS(DCX, zw), 800, env(t, tScarce - .2, t6 - .1), DRY.lit],
        ['NO EVAPORATIVE COOLING', XS(DCX, zw), 370, env(t, tNo - .05, t6 + .1), P.cream],
        ['CLOSED LOOP', XS(DCX, zw), 424, env(t, tEvap + .2, t6 + .1), CYAN.body],
        ['WASTE HEAT → TOWN', 330, 400, env(t, tHeat - .05, s.b + 2), AMBER.lit]];
      for (const [txt, x, y, u, col] of L) if (u > 0) { plate(ctx, x, y - 9, capsW(txt, 24, .22) + 56, 52, u); lab(ctx, txt, x, y, u, { size: 24, col }); }
      if (open > 0 && uGrid > 0) { ctx.save(); ctx.globalAlpha *= uGrid; Q.tick(ctx, XS(GATE, zw) + capsW('GRID CONNECTION', 24, .22) / 2 + 44, 392, 30, span(t, tOwn + .1, tOwn + .5)); ctx.restore(); }
      if (dry > 0) K.drop(ctx, XS(DCX, zw) - capsW('WATER SCARCE', 24, .22) / 2 - 56, 798, 18, t, { dry: 1, a: env(t, tScarce - .2, t6 - .1) });
    } };

  // ================================================================ S407 THE VALLEY 2050: THE BUILDING FROM 2050
  const Q8 = { gate: 360, x0: 540, gap: 170, y: 700, w: 170 }, Z8 = 1.22, XQ = (x, z) => 900 + (x - 900) * z;
  const S407 = { id: '4.07', pre: .3,
    out: { k: 'pull', lead: .4, dur: 1.3, ease: sineIO, fadeFrom: .4, fadeTo: .92, radius: 12, win: [XQ(Q8.x0 + 6 * Q8.gap, Z8) - 120, Q8.y - 62 * Z8 - 66, 240, 135] },
    draw(ctx, t, s) {
      const t7 = s.r('4.07'), tBld = at('building', '4.07'), tFifty = at('fifty', '4.07');
      const cam = { ...VCAM, x: VCAM.x + K.drift(t, 5, 2), y: VCAM.y + K.drift(t, 3, 4) };
      const pb = sineIO(span(t, t7 + .2, s.b + .6)); cam.z = lerp(VCAM.z, 1.0, pb); cam.x = lerp(cam.x, 120, pb); cam.fx = lerp(VCAM.fx, 1050, pb);
      K.valley(ctx, t, { cam, door: 0, air: 1, turbines: 1, river: 1, loop: 1, heat: 1, label: 0, today: 0 });
      const [bx0, bx1, by, bh] = K.VAL.bld, mid = (bx0 + bx1) / 2;
      const [lx, ly] = K.viewPt(cam, .9, mid, by - bh - 150);
      const u = span(t, tBld - .2, tBld + .4);
      plate(ctx, lx, ly - 10, 640, 70, u); lab(ctx, 'THE BUILDING FROM 2050', lx, ly + 2, u, { size: 32, col: GOLD.lit, spacing: .2 });
      // its three rule parts, ticked in turn
      const parts = [['OWN POWER', bx0 + 150, by - bh - 40], ['CLOSED LOOP', mid + 120, by - bh - 40], ['HEAT → TOWN', bx0 - 120, by - 6]];
      parts.forEach(([txt, x, y], i) => { const k = span(t, tFifty - .5 + i * .22, tFifty + i * .22); if (k <= 0) return; const [px, py] = K.viewPt(cam, .9, x, y); plate(ctx, px, py - 8, capsW(txt, 20, .2) + 70, 44, k); Q.tick(ctx, px - capsW(txt, 20, .2) / 2 - 10, py - 10, 22, k); lab(ctx, txt, px + 12, py, k, { size: 20, col: i === 2 ? AMBER.lit : i === 1 ? CYAN.body : GOLD.lit, spacing: .2 }); });
      lab(ctx, '2050', 960, 128, span(t, s.a, s.a + .6), { size: 30, col: GOLD.lit, spacing: .3 });
    } };

  // ================================================================ S408 THE LINE: CLEAN POWER GOES FIRST
  const S408 = { id: '4.08', pre: .2,
    out: { k: 'pull', lead: .4, dur: 1.3, ease: sineIO, fadeFrom: .4, fadeTo: .92, radius: 12, win: () => { const [x, y] = FI.P(-6.26, 53.35); return [x - 70, y - 40, 140, 79]; } },
    draw(ctx, t, s) {
      const t8 = s.r('4.08'), tRet = at('return', '4.08'), tWho = at('whoever', '4.08'), tClean = at('clean power', '4.08'), tMove = at('moves', '4.08'), tFront = at('front', '4.08'), tLine = at('line', '4.08');
      K.ground(ctx, t, { glow: [900, 560, 1200, .26], stars: 40, seed: 12 });
      const z = Z8 + .03 * sineIO(span(t, s.a, s.b)); ctx.save(); zoomAt(ctx, z, 900, Q8.y);
      groundBand(ctx, Q8.y);
      // the hop: the clean-powered one jumps from the back to the front, the others step back one place
      const hop = span(t, tMove - .2, tFront + .5), e = quartIO(hop), open = sineIO(span(t, tFront + .3, tLine + .6));
      Q.gate(ctx, Q8.gate, Q8.y, 1, open, { col: STEEL.lit });
      caps(ctx, 'GRID', Q8.gate, Q8.y + 46, 1, { size: 20, col: INK.sub, align: 'center', spacing: .3 });
      for (let i = 0; i < 6; i++) { const x = Q8.x0 + i * Q8.gap + Q8.gap * e; K.dcIcon(ctx, x, Q8.y, Q8.w, t, { steel: .65, slits: .5 }); }
      const glow = span(t, tClean - .3, tClean + .4), hx = lerp(Q8.x0 + 6 * Q8.gap, Q8.x0, e), hy = Q8.y - 300 * Math.sin(Math.PI * e);
      K.halo(ctx, hx, hy - 50, 160, .5 * glow, GOLD.base, GOLD.core);
      K.dcIcon(ctx, hx, hy, Q8.w, t, { slits: 1, solar: 1 }); Q.cleanBlock(ctx, hx + 118, hy, .62, t);
      if (open > 0) Q.wire(ctx, [Q8.gate + 100, Q8.y - 46], [Q8.x0 - Q8.w / 2, Q8.y - 40], open, { col: GOLD.lit, lw: 4, sag: 4, glow: 1 });
      ctx.restore();
      const u1 = env(t, tRet - .1, tMove), u2 = span(t, tFront - .1, tFront + .4);
      plate(ctx, 960, 382, 380, 56, u1); lab(ctx, 'IN RETURN', 960, 392, u1, { size: 26, col: P.cream });
      plate(ctx, 820, 382, 600, 60, u2); lab(ctx, 'CLEAN POWER GOES FIRST', 820, 394, u2, { size: 28, col: GOLD.lit });
      const uo = env(t, tWho - .1, tMove - .1); plate(ctx, XQ(Q8.x0 + 6 * Q8.gap, z) + 20, 470, 300, 50, uo); lab(ctx, 'OWN CLEAN POWER', XQ(Q8.x0 + 6 * Q8.gap, z) + 20, 479, uo, { size: 22, col: GOLD.lit });
    } };

  // ================================================================ S409 IRELAND · HOURLY MATCH
  const FI = K.mapFrame({ lon0: -10.9, lon1: -5.2, lat0: 51.3, lat1: 55.5 }, [260, 140, 640, 640]);
  const DUB = [[-6.26, 53.35], [-6.42, 53.30], [-6.18, 53.42], [-6.50, 53.40], [-6.35, 53.22], [-8.47, 51.9], [-8.6, 52.66], [-9.05, 53.27]];
  const STRIP = [460, 560, 1000, 70];
  const S409 = { id: '4.09', pre: .2,
    out: { k: 'fn', lead: .4, dur: 1.4, fn: K.panFn({ dir: -1, carrier: (ctx, u, t) => { const e = quartIO(u), w = lerp(STRIP[2], 360, e), x = lerp(STRIP[0] + STRIP[2] / 2, 960 + W * (1 - e) * 0, e), y = lerp(STRIP[1] - 30, 300, e);
      ctx.save(); ctx.globalAlpha *= Math.sin(Math.PI * u) * .9 + .1 * (1 - u); ctx.fillStyle = K.lin(ctx, 0, y - 12, 0, y + 12, [[0, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(x - w / 2, y - 12, w, 24, 8); ctx.fill(); K.halo(ctx, x, y, w * .5, .3, GOLD.base, GOLD.core); ctx.restore(); } }) },
    draw(ctx, t, s) {
      const t9 = s.r('4.09'), t10 = s.r('4.10'), tIre = at('Ireland', '4.09'), tReq = at('requires', '4.09'), tLeast = at('least', '4.09'), tEighty = at('eighty', '4.09'), tIrish = at('Irish', '4.09');
      const tNo = at('No country', '4.10'), tHourly = at('hourly', '4.10'), tYet = at('yet', '4.10');
      K.ground(ctx, t, { glow: [960, 480, 1100, .28], stars: 50, seed: 3 });
      const mapA = 1 - .75 * sineIO(span(t, t10 - .5, t10 + .5)), z = 1.0 + .04 * sineIO(span(t, s.a, s.b));
      ctx.save(); zoomAt(ctx, z, 600, 460); ctx.globalAlpha *= mapA;
      K.mapDraw(ctx, FI, { land: '#18225e', landA: .85, shapes: [['GBR', rgba('#1a2360', .55), rgba(P.cream, .1), 1], ['IRL', rgba('#2a3a8a', .95), rgba(GOLD.lit, .6), 1]], lw: 2 });
      DUB.forEach(([lon, lat], i) => { const k = span(t, tReq - .2 + i * .07, tReq + .3 + i * .07); if (k <= 0) return; const [x, y] = FI.P(lon, lat); ctx.save(); ctx.globalAlpha *= k; K.dcIcon(ctx, x, y + 8, 46, t, { slits: 1 }); ctx.restore(); });
      ctx.restore();
      lab(ctx, 'IRELAND', 560, 128, span(t, tIre - .1, tIre + .5) * mapA, { size: 30, col: P.cream, spacing: .3 });
      // the gauge: at least 80 % of the annual demand from new Irish renewables
      const gu = span(t, tReq - .3, tReq + .6) * (1 - span(t, t10 - .6, t10 + .1)), v = .8 * sineIO(span(t, tLeast, tEighty + .6));
      if (gu > 0) { ctx.save(); ctx.globalAlpha *= clamp(gu * 2); ctx.fillStyle = rgba(NIGHT.a, .86); ctx.beginPath(); ctx.roundRect(1080, 200, 600, 470, 24); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .14); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
        Q.arcGauge(ctx, 1380, 520, 220, v, gu, { mark: .8 });
        if (v > .02) Q.count(ctx, Math.round(v * 100), 1380, 500, 104, gu, { suf: ' %' });
        caps(ctx, 'AT LEAST', 1380, 250, span(t, tLeast - .1, tLeast + .4) * gu, { size: 24, col: GOLD.lit, align: 'center', spacing: .3 });
        caps(ctx, 'NEW IRISH RENEWABLES', 1380, 590, span(t, tIrish - .4, tIrish + .3) * gu, { size: 24, col: P.cream, align: 'center', spacing: .2 });
        caps(ctx, 'OF ANNUAL DEMAND · WITHIN 6 YEARS OF CONNECTION', 1380, 632, span(t, tIrish - .2, tIrish + .5) * gu, { size: 17, col: INK.sub, align: 'center', spacing: .14 });
      }
      // 4.10 the hours: only the sunny hours match. HOURLY MATCH · NO COUNTRY YET
      const hu = span(t, t10 - .5, t10 + .3);
      if (hu > 0) { const [x, y, w, h] = STRIP; plate(ctx, 960, y + 36, w + 120, h + 130, hu);
        Q.strip24(ctx, x, y, w, h, t, { u: hu, fill: (hh) => hh >= 7 && hh <= 17 ? sineIO(span(t, t10 + .2 + (hh - 7) * .05, t10 + .7 + (hh - 7) * .05)) : .12, col: GOLD });
        caps(ctx, 'HOURLY MATCH', 960, y - 34, span(t, tHourly - .2, tHourly + .3), { size: 28, col: GOLD.lit, align: 'center', spacing: .26 });
        const nu = span(t, tNo - .1, tNo + .4); plate(ctx, 960, 724, 440, 60, nu); lab(ctx, 'NO COUNTRY YET', 960, 735, nu, { size: 28, col: P.cream }); }
    } };

  // ================================================================ S411 A CAP ON CARBON · EUROPE ≈ HALF · HOW MUCH, NOT HOW
  const LID = { x: 500, w: 920, y: 402 };
  const S411 = { id: '4.11', pre: .25,
    out: { k: 'portal', lead: .4, dur: 1.3, ease: sineIO, fadeFrom: .1, fadeTo: .5, radius: 70, win: (t) => { const c = tokPos(t, R['4.14'], at('disagree', '4.14')); return [c.L[0] - 70, c.L[1] - 70, 140, 140]; } },
    draw(ctx, t, s) {
      const t11 = s.r('4.11'), t12 = s.r('4.12'), t13 = s.r('4.13'), t14 = s.r('4.14');
      const tBurn = at('everything else', '4.11'), tSize = at('one size larger', '4.11'), tCap = at('cap on carbon', '4.11'), tHalf = at('halved', '4.12'), tCov = at('covers', '4.12');
      const tMuch = at('how much', '4.13'), tNot = at('not how', '4.13'), tDis = at('disagree', '4.14');
      K.ground(ctx, t, { glow: [960, 440, 1100, .28], stars: 50, seed: 15 });
      // the world under the cap shrinks left at 4.12 and comes back at 4.13; at NOT HOW its stacks leave and the cap stays
      const back13 = sineIO(span(t, t13 - .4, t13 + .5)), gone = sineIO(span(t, tNot - .5, tNot + .3));
      const sh = sineIO(span(t, t12 - .4, t12 + .7)) * (1 - back13);
      const wz = lerp(1, .62, sh), wx = lerp(0, -330, sh);
      ctx.save(); ctx.translate(wx + 960 * (1 - wz), 760 * (1 - wz) - 40 * sh); ctx.scale(wz, wz);
      groundBand(ctx, 770);
      const st = span(t, tBurn - .3, tBurn + .7); ctx.save(); ctx.translate(0, (1 - expoOut(st)) * 80 + gone * 60); ctx.globalAlpha *= clamp(st * 2) * (1 - gone);
      const lu = span(t, tCap - .45, tCap + .2), lidY = LID.y - (1 - expoOut(lu)) * 120;
      if (lu > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-400, lidY + 16, W + 800, H); ctx.clip(); Q.stacks(ctx, 920, 770, 1.4, t, { smoke: 1 }); ctx.restore(); }
      else Q.stacks(ctx, 920, 770, 1.4, t, { smoke: 1 });
      ctx.restore();
      // the bar from the hourly strip: grows one size larger, then comes down as the lid
      const grow = sineIO(span(t, tSize - .2, tSize + .6)), bw = lerp(360, LID.w, grow), bu = span(t, s.a, s.a + .3);
      if (lu < .34) { ctx.save(); ctx.globalAlpha *= bu * (1 - clamp(lu * 3)); ctx.fillStyle = K.lin(ctx, 0, 288, 0, 312, [[0, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(960 - bw / 2, lerp(300, 280, grow) - 12, bw, 24, 8); ctx.fill(); K.halo(ctx, 960, 300, bw * .5, .3, GOLD.base, GOLD.core); ctx.restore(); }
      if (lu > 0) Q.lid(ctx, LID.x, LID.y, LID.w, lu, t, {});
      lab(ctx, 'ONE SIZE LARGER', 960, 226, env(t, tSize - .1, tCap - .3), { size: 24, col: P.cream });
      lab(ctx, 'A CAP ON CARBON', 960, 352, env(t, tCap - .05, t12 + .2), { size: 32, col: GOLD.lit, spacing: .22 });
      // 4.13 the cap says HOW MUCH: a measure from the ground up to the cap
      const mu = span(t, tMuch - .35, tMuch + .45) * (1 - span(t, tNot - .2, tNot + .3));
      if (mu > 0) { const ytop = LID.y + 20, ybot = 766, yt = lerp(ybot, ytop, sineIO(mu)); ctx.save(); ctx.globalAlpha *= clamp(mu * 2); ctx.strokeStyle = GOLD.lit; ctx.fillStyle = GOLD.lit; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(1500, ybot); ctx.lineTo(1500, yt); ctx.stroke(); for (const [yy, d] of [[ybot, 1], [yt, -1]]) { ctx.beginPath(); ctx.moveTo(1500, yy - d * 2); ctx.lineTo(1490, yy - d * 18); ctx.lineTo(1510, yy - d * 18); ctx.closePath(); ctx.fill(); }
        ctx.beginPath(); ctx.moveTo(1484, ybot); ctx.lineTo(1516, ybot); ctx.moveTo(1484, yt); ctx.lineTo(1516, yt); ctx.stroke(); ctx.restore(); }
      lab(ctx, 'HOW MUCH', 960, LID.y - 50, span(t, tMuch - .25, tMuch + .3) * (1 - span(t, tNot - .2, tNot + .3)), { size: 30, col: GOLD.lit, spacing: .26 });
      ctx.restore();
      // 4.12 Europe's cap: the emissions it covers, 2005 → today: about half
      const euA = 1 - clamp(back13 * 2.2), eu = span(t, t12 - .2, t12 + .5) * euA;
      if (eu > 0) { const yb = 760, Hh = 380; ctx.save(); ctx.globalAlpha *= euA;
        caps(ctx, 'EU EMISSIONS TRADING · EMISSIONS COVERED', 1340, 300, span(t, t12 - .2, t12 + .5), { size: 20, col: INK.sub, align: 'center', spacing: .14 });
        Q.vbar(ctx, 1200, yb, 150, Hh, span(t, t12 - .1, t12 + .6), { col: ASH, label: '2005' });
        Q.vbar(ctx, 1480, yb, 150, Hh * .5, span(t, tHalf - .2, tHalf + .5), { col: GOLD, label: 'TODAY' });
        const hu = span(t, tHalf, tHalf + .6);
        if (hu > 0) { ctx.save(); ctx.globalAlpha *= hu; ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.setLineDash([8, 8]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1275, yb - Hh / 2); ctx.lineTo(1405, yb - Hh / 2); ctx.stroke(); ctx.restore();
          lab(ctx, '≈ HALF', 1480, yb - Hh / 2 - 40, hu, { size: 34, col: GOLD.lit }); }
        ctx.restore(); }
      // 4.13 NOT HOW: under the cap, two different ways. 4.14 they part
      const P2 = tokPos(t, t14, tDis);
      const tu = span(t, tNot - .3, tNot + .3);
      if (tu > 0) { lab(ctx, 'HOW ?', 960, 620, tu * (1 - span(t, tDis - .3, tDis)), { size: 30, col: P.cream, spacing: .3 });
        token(ctx, P2.L[0], P2.L[1], 64, t, 'sun', tu); token(ctx, P2.R[0], P2.R[1], 64, t, 'steady', span(t, tNot - .15, tNot + .45)); }
    } };
  function tokPos(t, t14, tDis = R['4.14'] + 1.36) { const k = sineIO(span(t, tDis - .5, tDis + .6)); return { L: [lerp(760, 520, k), lerp(610, 600, k)], R: [lerp(1160, 1400, k), lerp(610, 600, k)] }; }
  function token(ctx, x, y, r, t, kind, u) {
    if (u <= 0) return; const e = back(clamp(u)), C = kind === 'sun' ? GOLD : VIOLET2; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y); ctx.scale(e, e);
    K.halo(ctx, 0, 0, r * 2, .4, C.base, C.core); ctx.fillStyle = rgba(NIGHT.a, .9); ctx.strokeStyle = C.lit; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.stroke();
    if (kind === 'sun') { ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(0, 0, r * .32, 0, 7); ctx.fill(); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4 + t * .3; ctx.beginPath(); ctx.moveTo(Math.cos(q) * r * .48, Math.sin(q) * r * .48); ctx.lineTo(Math.cos(q) * r * .66, Math.sin(q) * r * .66); ctx.stroke(); } }
    else { ctx.strokeStyle = VIOLET2.lit; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (const dy of [-10, 12]) { ctx.beginPath(); ctx.moveTo(-r * .45, dy); ctx.lineTo(r * .45, dy); ctx.stroke(); } }
    ctx.restore();
  }

  // ================================================================ S415 WAY 1 OF 2: SUN, WIND, BATTERIES · LINES AND LAND
  const GY5 = 700;
  const S415 = { id: '4.15', pre: .45,
    out: { k: 'fn', lead: .35, dur: 1.4, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const t15 = s.r('4.15'), t16 = s.r('4.16');
      const tSun = at('sun', '4.15'), tWind = at('wind', '4.15'), tBat = at('batteries', '4.15'), tPlus = at('plus data centers', '4.15'), tEase = at('ease off', '4.15'), tPeak = at('peak', '4.15');
      const tLines = at('power lines', '4.16'), tLand = at('land', '4.16'), tNear = at('near you', '4.16');
      // dawn sky (gold over violet: the way of the sun)
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, GY5, [[0, '#0b1338'], [.5, '#2a2560'], [.85, '#6a4a78'], [1, '#d9a35a']]); ctx.fillRect(-W, -H, W * 3, H * 3);
      K.stars(ctx, 21, 50, t, [0, 0, W, 300], .5);
      const pan = sineIO(span(t, t16 - .5, t16 + 1.6)), cx = -260 * pan, z = 1.0 + .03 * sineIO(span(t, s.a, s.b));
      ctx.save(); zoomAt(ctx, z, 960, 600); ctx.translate(cx, 0);
      const su = span(t, tSun - .5, tSun + .6); Q.sun(ctx, 1500, lerp(720, 300, expoOut(su)), 64, t, { a: clamp(su * 2) });
      // ridge with turbines
      const ridge = (x) => GY5 - 120 + 30 * Math.sin(x * .004 + 1) + 12 * Math.sin(x * .013);
      ctx.fillStyle = '#3b2f6e'; ctx.beginPath(); ctx.moveTo(-600, GY5); for (let x = -600; x <= 2800; x += 40) ctx.lineTo(x, ridge(x)); ctx.lineTo(2800, GY5); ctx.closePath(); ctx.fill();
      const wu = span(t, tWind - .4, tWind + .5);
      for (let i = 0; i < 6; i++) { const x = 900 + i * 120, k = span(wu, i * .08, i * .08 + .5); if (k > 0) K.turbine(ctx, x, ridge(x) + 4, 120 + (i % 2) * 16, t, { ph: i * 1.3, spin: .4 + 1.6 * wu, col: '#e9e0cf', a: k }); }
      groundBand(ctx, GY5, { top: '#1b2350', bot: '#0b1030', line: '#6a6aa8' });
      // solar rows (the land fills with them at 4.16)
      const rows = 3 + Math.round(5 * sineIO(span(t, tLand - .3, tLand + .9)));
      for (let r = 0; r < rows; r++) for (let i = 0; i < 6; i++) { const k = span(t, tSun - .2 + (r * 6 + i) * .02, tSun + .4 + (r * 6 + i) * .02); if (k <= 0) continue; Q.solarPanel(ctx, 140 + i * 92 + (r % 2) * 40 + (r >= 3 ? 600 + (r - 3) * 30 : 0), GY5 + 40 + (r % 3) * 50, 74, t, { a: k }); }
      // batteries + the data centre that eases off
      const bu = span(t, tBat - .3, tBat + .4);
      for (let i = 0; i < 3; i++) Q.battery(ctx, 1110 + i * 60, GY5 + 120, .9, .55 + .4 * Math.sin(t * .8 + i), { a: span(bu, i * .2, i * .2 + .6) });
      K.dcIcon(ctx, 1420, GY5 + 130, 300, t, { slits: 1 - .65 * env(t, tEase - .1, t16 - .2), solar: 1, a: span(t, tPlus - .4, tPlus + .3) });
      // 4.16 a power line strides over the land, past your house
      const lu = span(t, tLines - .4, tLines + 1.2), P5 = [2200, 1800, 1400, 1000, 600, 200];
      let prev = null; P5.forEach((x, i) => { const k = span(lu, i * .12, i * .12 + .4); if (k <= 0) { prev = null; return; } const tips = Q.pylon(ctx, x, GY5 + 30, 260 * expoOut(k), { col: '#c9cfe6', a: k }); if (prev && k >= 1) { Q.wire(ctx, prev[0], tips[0], 1, { sag: 34 }); Q.wire(ctx, prev[1], tips[1], 1, { sag: 34 }); } prev = k >= 1 ? tips : null; });
      const hu = span(t, tNear - .8, tNear - .2);
      if (hu > 0) { K.house(ctx, 760, GY5 + 100, 110, t, { lit: .9, a: hu }); ctx.save(); ctx.globalAlpha *= hu; K.du(ctx, 860, GY5 + 100, 92, { pose: 'look', dir: 1, look: .55, light: 1 }); ctx.restore(); }
      ctx.restore();
      Q.chapterCard(ctx, t, 1, 2, 'SUN · WIND · BATTERIES', 70, 70, span(t, s.a + .2, s.a + .9), { sign: 'sun', col: GOLD });
      // the schematic: a day of grid demand, the evening peak; the data centre eases off
      const cu = env(t, tPlus - .2, t16 + .1);
      if (cu > 0) { const x0 = 1180, y0 = 330, w = 600, h = 200; plate(ctx, x0 + w / 2, y0 + 50, w + 80, h + 170, cu);
        ctx.save(); ctx.globalAlpha *= cu; const dem = (hh) => .38 + .18 * Math.sin((hh - 9) / 24 * 2 * Math.PI) + .38 * Math.exp(-((hh - 19) ** 2) / 5);
        ctx.fillStyle = rgba(STEEL.lit, .28); ctx.beginPath(); ctx.moveTo(x0, y0 + h); for (let i = 0; i <= 48; i++) { const hh = i / 2; ctx.lineTo(x0 + hh / 24 * w, y0 + h - dem(hh) * h * .9); } ctx.lineTo(x0 + w, y0 + h); ctx.closePath(); ctx.fill();
        const dip = sineIO(span(t, tEase - .2, tPeak + .3)), dc = (hh) => .3 - .2 * dip * Math.exp(-((hh - 19) ** 2) / 3);
        ctx.strokeStyle = CYAN.body; ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i <= 48; i++) { const hh = i / 2, X = x0 + hh / 24 * w, Y = y0 + h - dc(hh) * h * .9; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); ctx.restore();
        caps(ctx, 'GRID DEMAND', x0 + 10, y0 - 22, cu, { size: 18, col: STEEL.lit, spacing: .16 }); caps(ctx, 'DATA CENTER', x0 + 10, y0 + h + 34, cu, { size: 18, col: CYAN.body, spacing: .16 });
        caps(ctx, 'SCHEMATIC', x0 + w, y0 + h + 34, cu, { size: 14, col: INK.sub, align: 'right', spacing: .2 });
        lab(ctx, 'EASE OFF AT PEAK', x0 + w * 19 / 24, y0 - 60, span(t, tEase - .1, tEase + .4) * cu, { size: 24, col: CYAN.body }); }
      const nu = span(t, tNear - .1, tNear + .4); plate(ctx, 560, 580, 280, 56, nu); lab(ctx, 'NEAR YOU', 560, 590, nu, { size: 28, col: AMBER.lit });
      const lnu = env(t, tLines - .1, tNear - .2); plate(ctx, 960, 300, 470, 56, lnu); lab(ctx, 'POWER LINES · LAND', 960, 310, lnu, { size: 26, col: P.cream });
    } };

  // ================================================================ S417 WAY 2 OF 2: STEADY · NUCLEAR · GEOTHERMAL · COSTLY · LATE
  const GY7 = 700;
  const S417 = { id: '4.17', pre: .25,
    out: { k: 'fn', lead: .35, dur: 1.3, fn: K.panFn({ dir: -1, carrier: (ctx, u, t) => { const e = quartIO(u); K.halo(ctx, lerp(1500, 700, e), lerp(560, 400, e), 80, .8 * Math.sin(Math.PI * u), GOLD.base, GOLD.core); } }) },
    draw(ctx, t, s) {
      const t17 = s.r('4.17'), t18 = s.r('4.18');
      const tWeather = at('weather', '4.17'), tDepend = at('depend', '4.17'), tNuc = at('nuclear', '4.17'), tGeo = at('geothermal', '4.17');
      const tSteady = at('Steady', '4.18'), tCost = at('costly', '4.18'), tLate = at('late', '4.18');
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, GY7, [[0, '#0b1338'], [.6, '#2a2560'], [1, '#4d3b78']]); ctx.fillRect(-W, -H, W * 3, H * 3);
      K.stars(ctx, 33, 60, t, [0, 0, W, 320], .55);
      const z = 1.0 + .035 * sineIO(span(t, s.a, s.b)); ctx.save(); zoomAt(ctx, z, 1000, 600);
      // weather passes over (clouds, a sun that comes and goes)
      const wv = env(t, t17 - .4, tNuc + .4);
      Q.sun(ctx, 1500, 250, 44, t, { a: .6 * wv * (.55 + .45 * Math.sin(t * 1.1)) });   // the sun comes and goes behind the clouds
      for (let i = 0; i < 4; i++) cloud(ctx, ((t * 60 + i * 520) % 2400) - 300, 262 + (i % 2) * 70, .9 + (i % 3) * .2, .55 * wv);
      groundBand(ctx, GY7, { top: '#1d1f50', bot: '#0b0c2c', line: '#7a6ab8' });
      // what OTHERS WANT stands waiting on the horizon as dim silhouettes; each fills in when it is named
      const nu0 = span(t, tNuc - .35, tNuc + .45), gu0 = span(t, tGeo - .35, tGeo + .5), gh = span(t, s.a, s.a + .9);
      Q.nuclear(ctx, 760, GY7, 1.35, t, { a: .2 * gh * (1 - clamp(nu0 * 1.6)), col: VIOLET2 });
      if (gu0 < 1) { ctx.save(); ctx.globalAlpha *= .2 * gh * (1 - clamp(gu0 * 1.6)); ctx.fillStyle = VIOLET2.base; ctx.fillRect(1340, GY7 - 70, 170, 70); ctx.beginPath(); ctx.moveTo(1380, GY7 - 70); ctx.lineTo(1420, GY7 - 170); ctx.lineTo(1460, GY7 - 70); ctx.closePath(); ctx.fill(); ctx.restore(); }
      // the nuclear plant, the geothermal well (with its heat under the ground)
      const nu = span(t, tNuc - .35, tNuc + .45); ctx.save(); ctx.beginPath(); ctx.rect(-W, -H, W * 3, GY7 + H); ctx.clip(); ctx.translate(0, (1 - expoOut(nu)) * 260); Q.nuclear(ctx, 760, GY7, 1.35, t, { a: clamp(nu * 2), col: VIOLET2 }); ctx.restore();
      const gu = span(t, tGeo - .35, tGeo + .5);
      if (gu > 0) { ctx.save(); ctx.globalAlpha *= clamp(gu * 2);
        ctx.fillStyle = K.rad(ctx, 1420, GY7 + 190, 340, [[0, rgba(AMBER.base, .55)], [.6, rgba(AMBER.shade, .25)], [1, rgba(AMBER.shade, 0)]]); ctx.beginPath(); ctx.ellipse(1420, GY7 + 190, 340, 150, 0, 0, 7); ctx.fill();
        const dd = sineIO(span(gu, 0, .8)); ctx.strokeStyle = VIOLET2.lit; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1420, GY7); ctx.lineTo(1420, GY7 + 150 * dd); ctx.stroke();
        ctx.fillStyle = VIOLET2.base; ctx.fillRect(1340, GY7 - 70, 170, 70); ctx.fillStyle = VIOLET2.lit; ctx.beginPath(); ctx.moveTo(1380, GY7 - 70); ctx.lineTo(1420, GY7 - 170); ctx.lineTo(1460, GY7 - 70); ctx.closePath(); ctx.fill();
        for (let i = 0; i < 5; i++) { const ph = ((t * .25 + i / 5) % 1); ctx.fillStyle = rgba('#efe6ff', .4 * Math.sin(Math.PI * ph)); ctx.beginPath(); ctx.arc(1530 + ph * 40, GY7 - 90 - ph * 140, 18 + 30 * ph, 0, 7); ctx.fill(); }
        for (let i = 0; i < 4; i++) { const ph = ((t * .5 + i / 4) % 1); K.halo(ctx, 1420, GY7 + 150 - ph * 140, 26, .5 * Math.sin(Math.PI * ph), AMBER.base, AMBER.core); }
        ctx.restore(); }
      ctx.restore();
      Q.chapterCard(ctx, t, 2, 2, 'NUCLEAR · GEOTHERMAL', 70, 70, span(t, s.a + .2, s.a + .9), { sign: 'steady', col: VIOLET2 });
      lab(ctx, 'WHATEVER THE WEATHER', 1360, 400, env(t, tDepend - .1, tNuc + .2), { size: 26, col: VIOLET2.lit });
      // 4.18 STEADY · COSTLY · LATE: three small graphics on one plate
      const pu = span(t, t18 - .45, t18 + .2);
      if (pu > 0) { plate(ctx, 750, 790, 940, 110, pu);
        const s1 = span(t, tSteady - .1, tSteady + .5); if (s1 > 0) { ctx.save(); ctx.globalAlpha *= s1; ctx.strokeStyle = VIOLET2.lit; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(330, 786); ctx.lineTo(330 + 140 * sineIO(s1), 786); ctx.stroke(); ctx.restore(); caps(ctx, 'STEADY', 492, 794, s1, { size: 24, col: VIOLET2.lit, spacing: .24 }); }
        const s2 = span(t, tCost - .1, tCost + .5); if (s2 > 0) { Q.coinStack(ctx, 694, 812, 18, 2 + 7 * sineIO(s2), { a: s2 }); caps(ctx, 'COSTLY', 734, 794, s2, { size: 24, col: GOLD.lit, spacing: .24 }); }
        const s3 = span(t, tLate - .1, tLate + .5); if (s3 > 0) { ctx.save(); ctx.globalAlpha *= s3; ctx.strokeStyle = P.cream; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(906, 786); const xe = lerp(906, 1040, sineIO(s3)); ctx.lineTo(xe, 786); ctx.stroke(); ctx.fillStyle = P.cream; ctx.beginPath(); ctx.moveTo(xe + 14, 786); ctx.lineTo(xe - 4, 776); ctx.lineTo(xe - 4, 796); ctx.closePath(); ctx.fill(); ctx.restore(); caps(ctx, 'LATE', 1072, 794, s3, { size: 24, col: P.cream, spacing: .24 }); }
      }
    } };

  // ================================================================ S419 THE RULE SHEET: WHY ISN'T IT HAPPENING?
  const SHEET = [960, 570, 420, 540];   // top edge at y 300 = the lid line of 5.01
  const S419 = { id: '4.19', pre: .3,
    draw(ctx, t, s) {
      const t19 = s.r('4.19'), tRule = at('rule', '4.19'), tClear = at('clear', '4.19'), tWhy = at('why', '4.19');
      K.ground(ctx, t, { glow: [960, 500, 900, .42], stars: 40, seed: 18 });
      const z = 1.0 + .05 * sineIO(span(t, s.a, MR2)); ctx.save(); zoomAt(ctx, z, 960, 300);
      const [x, y, w, h] = SHEET, pu = span(t, s.a, s.a + .8);
      Q.paper(ctx, x, lerp(y + 60, y, expoOut(pu)), t, { w, h, title: 'THE RULE', lines: 0, sign: 0, glow: 1.2 * pu, a: clamp(pu * 2) });
      // its parts, as small icons on the sheet (one by one)
      const items = [['OWN CLEAN POWER', GOLD.lit], ['EVERY HOUR', GOLD.lit], ['NO EVAPORATION', CYAN.body], ['HEAT → TOWN', AMBER.lit], ['A CAP ON CARBON', GOLD.lit]];
      items.forEach(([txt, col], i) => { const k = span(t, tRule - .3 + i * .12, tRule + .2 + i * .12) * pu; if (k <= 0) return; const yy = y - h / 2 + 150 + i * 56;
        Q.tick(ctx, x - w / 2 + 52, yy - 9, 26, k, { col: GOLD.shade }); caps(ctx, txt, x - w / 2 + 84, yy, k, { size: 22, col: PAPER.ink, spacing: .14 }); });
      // the pen hovers over the empty signature line and does not sign
      const pe = span(t, tClear - .4, tClear + .4), sy = y + h / 2 - 64;
      if (pe > 0) { const hx = x - w / 2 + 70 + 30 * Math.sin(t * 1.3), hy = sy - 40 - 12 * Math.sin(t * 2.1) - (1 - expoOut(pe)) * 120;
        ctx.save(); ctx.globalAlpha *= clamp(pe * 2); ctx.translate(hx, hy); ctx.rotate(-.7); ctx.fillStyle = '#1b2453'; ctx.beginPath(); ctx.roundRect(-8, -110, 16, 110, 5); ctx.fill(); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(8, 0); ctx.lineTo(0, 22); ctx.closePath(); ctx.fill(); ctx.fillRect(-8, -112, 16, 10); ctx.restore(); }
      ctx.restore();
      lab(ctx, 'NOT SIGNED', SHEET[0] + SHEET[2] / 2 + 170, SHEET[1] + SHEET[3] / 2 - 56, span(t, tWhy - .1, tWhy + .4), { size: 26, col: P.cream, spacing: .3 });
    } };

  return [S401, S402, S404, S407, S408, S409, S411, S415, S417, S419];
}
