// Film 100 · c11 (11.01–END, builder B2) · the close: leitbild visit 4 · Lomé and Lagos dance · not a gift, they built this · the kernsatz ·
//   subscribe 2 · the making · the team in Lomé switches the counter off · END: back to the golden ring over the village (thumbnail A)
// S1 '11.01' leitbild visit 4, wider and warmer than the hook: 2050 / POVERTY ENDS returns · 11.02 inside the ring the counter lands on 0
//                                                                   carrier: the village shrinks into a TV frame (pull) →
// S2 '11.03' THE NEWS: one screen, two streets at dawn, people dancing · LOMÉ · LAGOS
//                                                                   carrier: the camera flies into the Lomé street (portal) →
// S3 '11.04' NOT A GIFT: a gift box sinks out of the sky over the dancing street and goes hollow (dashed)
//                                                                   carrier: the hollow box folds flat into the plank of light →
// S4 '11.05' * THEY BUILT THIS: the floor of light; the builders step into the light (TOGO · KENYA · NIGERIA)
//                                                                   carrier: the light gathers into a full stop →
// S5 '11.06' Affordable. (that full stop) · 11.07 Never automatic. on the gold rule
//                                                                   carrier: the rule becomes the horizon of →
// S6 '11.08' SUBSCRIBE 2: a row of people at dawn; the light runs down the row to the last one on the counter · 11.10 your light comes on
//                                                                   carrier: the row was a sketch on a desk (pull) →
// S7 '11.11' THE MAKING: the desk with this film's sketches (the ring, the counter, the storyboard) · 11.13 the pinned note WAITLIST
//                                                                   carrier: the camera flies into the storyboard frame of the Lomé room (portal) →
// S8 '11.14' LOMÉ: the team at the big display showing 0; one hand switches it off · 11.15 the screen is dark, the sun's ring rises over the roofs
//                                                                   carrier: through the window (portal): the sun's ring is the leitbild ring →
// S9 'END' the golden ring over the village, centred (left and right thirds free for the end cards), 15 s calm, nothing new
import * as K from '../lib/f100_kit.mjs';
import * as B from '../lib/f100_b2.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, bump, big, caps, measure, maskLine, rise, halo, lin, rad, prng, GOLD, STEEL, AMBER, INK, CYAN, SUN, VIL, PAPER, DAWN, NIGHT } = K;

// ---------------------------------------------------------------- shared
// B.push replicated for carriers: the screen rect of a design rect under a shot's push at time t (s = {a, b})
const pushZ = (t, s, amt) => 1 + amt * sineIO(span(t, s.a - .5, s.b));
const pushedRect = ([x, y, w, h], t, s, amt, fx, fy) => { const z = pushZ(t, s, amt), cx = fx + K.drift(t, 4, 1), cy = fy + K.drift(t, 3, 3); return [cx + (x - cx) * z, cy + (y - cy) * z, w * z, h * z]; };
const pushedPt = ([x, y], t, s, amt, fx, fy) => { const r = pushedRect([x, y, 0, 0], t, s, amt, fx, fy); return [r[0], r[1]]; };
// a full-frame picture drawn into a 16:9 rect (a screen, a sheet) – exactly how K.portal / K.pull map the next picture
const inRect = (ctx, [x, y, w, h], fn, r = 0) => { ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.clip(); ctx.translate(x, y); ctx.scale(w / W, h / H); fn(ctx); ctx.restore(); };

// ---------------------------------------------------------------- the streets of 2050 at dawn (11.03 news, 11.04 full frame)
const crowdOf = (seed, n, x0, x1, y, h) => { const r = prng(seed), out = []; for (let i = 0; i < n; i++) out.push({ x: lerp(x0, x1, (i + .5) / n) + (r() - .5) * 46, y: y + (r() - .5) * 12, h: h * (.82 + r() * .28), ph: r() * 6.28, sp: 3.2 + r() * 1.7, dir: r() < .5 ? 1 : -1, long: r() < .4, kid: r() < .14 }); return out; };
// a dancer: upright, both arms above the shoulders (never through the T-pose), a bounce on the beat, a little sway
function dancer(ctx, d, t, rim) {
  const ph = t * d.sp + d.ph, b = Math.abs(Math.sin(ph)), sw = Math.sin(ph * .5), up = .5 + .5 * Math.sin(t * 1.15 + d.ph * 2), h = d.kid ? d.h * .62 : d.h;
  K.person(ctx, d.x + sw * h * .03, d.y - b * h * .035, h, { pose: 'stand', dir: d.dir, long: d.long, look: .3 + .25 * up, light: 1, rim, lean: .04 * sw,
    armR: [2.3 + .55 * up + .16 * Math.sin(ph), 2.55 + .45 * up + .22 * Math.sin(ph + .6)], armL: [-(2.2 + .6 * (1 - up) + .16 * Math.sin(ph + 1.3)), -(2.45 + .5 * (1 - up) + .22 * Math.sin(ph + 1.9))] });
}
const LOME_C = [...crowdOf(1101, 10, 120, 1800, 806, 150), ...crowdOf(1102, 8, 60, 1860, 918, 236)];
const LAGOS_C = [...crowdOf(1103, 11, 100, 1820, 806, 150), ...crowdOf(1104, 8, 60, 1860, 918, 236)];
function dawnSky(ctx, t, dawn, sx, sy) {
  ctx.fillStyle = lin(ctx, 0, -120, 0, 760, [[0, mixHex(P.night0, DAWN.a, dawn)], [.55, mixHex(P.ind1, DAWN.b, dawn)], [1, mixHex(NIGHT.edge, DAWN.glow, dawn * .9)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  K.stars(ctx, 77, 40, t, [0, 0, W, 360], .5 * (1 - dawn));
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, sx, sy, 1000, [[0, rgba(SUN.hot, .5 * dawn)], [.3, rgba(SUN.gold, .2 * dawn)], [1, rgba(SUN.deep, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
}
function street(ctx, t, dawn, y0) {
  ctx.fillStyle = lin(ctx, 0, y0, 0, H, [[0, mixHex(NIGHT.c, SUN.deep, .32 * dawn)], [.3, NIGHT.b], [1, P.night0]]); ctx.fillRect(-W, y0, W * 3, H * 2);
  B.pool(ctx, 1040, 880, 1000, .9 * dawn, SUN.hot, .18);
}
// Lomé: the low roofs and palms of the control room's window, the street full of people
function lomeStreet(ctx, t, o = {}) {
  const dawn = o.dawn ?? .8; dawnSky(ctx, t, dawn, 1180, 720);
  B.roofs(ctx, t, -30, W + 30, 728, dawn);
  street(ctx, t, dawn, 726);
  LOME_C.forEach((d) => dancer(ctx, d, t, SUN.hot));
}
// Lagos: towers and two cranes over the street
function lagosStreet(ctx, t, o = {}) {
  const dawn = o.dawn ?? .8; dawnSky(ctx, t, dawn, 760, 720);
  B.skyline(ctx, t, { x0: -20, x1: W + 20, y: 730, h: 330, seed: 46 });
  street(ctx, t, dawn, 726);
  LAGOS_C.forEach((d) => dancer(ctx, d, t, SUN.hot));
}

// ---------------------------------------------------------------- the gift box (11.04): pale steel paper (an institution's gift), a cream ribbon
// (x, y) = centre of the front face, s = edge; o { dim 0..1 (it goes hollow: dashed outline), a }
function giftBox(ctx, x, y, s, t, o = {}) {
  const d = clamp(o.dim ?? 0), a = (o.a ?? 1); if (a <= 0) return; const dx = s * .22, dy = s * .3, l = x - s / 2, r = x + s / 2, tp = y - s / 2, bt = y + s / 2;
  ctx.save(); ctx.globalAlpha *= a;
  const fill = 1 - d;
  if (fill > 0) { ctx.save(); ctx.globalAlpha *= fill;
    ctx.fillStyle = lin(ctx, l, 0, r, 0, [[0, STEEL.shade], [.55, STEEL.base], [1, mixHex(STEEL.shade, NIGHT.c, .3)]]); ctx.fillRect(l, tp, s, s);
    ctx.fillStyle = lin(ctx, 0, tp - dy, 0, tp, [[0, STEEL.lit], [1, STEEL.base]]); ctx.beginPath(); ctx.moveTo(l, tp); ctx.lineTo(l + dx, tp - dy); ctx.lineTo(r + dx, tp - dy); ctx.lineTo(r, tp); ctx.closePath(); ctx.fill();
    ctx.fillStyle = mixHex(STEEL.shade, NIGHT.a, .25); ctx.beginPath(); ctx.moveTo(r, tp); ctx.lineTo(r + dx, tp - dy); ctx.lineTo(r + dx, bt - dy); ctx.lineTo(r, bt); ctx.closePath(); ctx.fill();
    // the ribbon: a band down the front, across the lid, a bow
    ctx.fillStyle = mixHex(P.cream, STEEL.lit, .3); ctx.fillRect(x - s * .06, tp, s * .12, s);
    ctx.beginPath(); ctx.moveTo(x - s * .06, tp); ctx.lineTo(x - s * .06 + dx, tp - dy); ctx.lineTo(x + s * .06 + dx, tp - dy); ctx.lineTo(x + s * .06, tp); ctx.closePath(); ctx.fill();
    const bx = x + dx * .5, by = tp - dy * .5; ctx.beginPath(); ctx.ellipse(bx - s * .11, by - s * .05, s * .12, s * .065, -.5, 0, 7); ctx.ellipse(bx + s * .11, by - s * .05, s * .12, s * .065, .5, 0, 7); ctx.fill();
    ctx.restore(); }
  // hollow: the outline only, dashed (as the ghost counter: not real)
  if (d > 0) { ctx.save(); ctx.globalAlpha *= d; ctx.strokeStyle = rgba(STEEL.lit, .75); ctx.lineWidth = 3; ctx.setLineDash([12, 10]); ctx.lineDashOffset = -t * 14;
    ctx.beginPath(); ctx.rect(l, tp, s, s); ctx.moveTo(l, tp); ctx.lineTo(l + dx, tp - dy); ctx.lineTo(r + dx, tp - dy); ctx.lineTo(r, tp); ctx.moveTo(r + dx, tp - dy); ctx.lineTo(r + dx, bt - dy); ctx.lineTo(r, bt); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}

// ---------------------------------------------------------------- the desk (11.11–11.13): paper, ink, a gold marker
function sheet(ctx, cx, cy, w, h, rot, fn) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
  ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(-w / 2 + 10, -h / 2 + 14, w, h);
  ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.translate(-w / 2, -h / 2); fn(ctx, w, h); ctx.restore();
}
const ink = (ctx, a = 1, lw = 2.4, col = PAPER.ink) => { ctx.strokeStyle = rgba(col, .85 * a); ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; };
// a pencil figure (head and a coat), feet at (x, y)
function sketchFig(ctx, x, y, h, a = 1, col = PAPER.ink2) { ink(ctx, a, 2, col); ctx.beginPath(); ctx.arc(x, y - h * .86, h * .1, 0, 7); ctx.moveTo(x - h * .13, y - h * .7); ctx.lineTo(x - h * .2, y); ctx.lineTo(x + h * .2, y); ctx.lineTo(x + h * .13, y - h * .7); ctx.closePath(); ctx.stroke(); }
// the sketch of 11.08's row (the sheet the row shrinks into): horizon, sun, fifteen figures, one in gold marker
function rowSketch(ctx, w, h, t) {
  ink(ctx, 1, 2); ctx.beginPath(); ctx.moveTo(w * .04, h * .65); ctx.lineTo(w * .96, h * .65); ctx.stroke();
  ink(ctx, .7, 2, PAPER.ink2); ctx.beginPath(); ctx.arc(w * .5, h * .65, h * .2, Math.PI, 0); ctx.stroke();
  for (let i = 0; i < 15; i++) sketchFig(ctx, lerp(w * .13, w * .87, i / 14), h * .65, h * .18 * (.9 + .2 * ((i * 7) % 5) / 4), 1, i === 14 ? PAPER.mark : i === 5 ? PAPER.mark : PAPER.ink2);
  caps(ctx, '11.08', w * .05, h * .12, 1, { size: 15, col: PAPER.ink2, spacing: .16 });
}
// the room of 11.14 as a storyboard sketch: the display (0), the window, three figures from behind
function roomSketch(ctx, w, h) {
  ink(ctx, 1, 2); ctx.strokeRect(w * .12, h * .14, w * .48, h * .5); ctx.strokeRect(w * .68, h * .1, w * .26, h * .58); ctx.beginPath(); ctx.moveTo(w * .81, h * .1); ctx.lineTo(w * .81, h * .68); ctx.moveTo(w * .68, h * .34); ctx.lineTo(w * .94, h * .34); ctx.stroke();
  K.T(ctx, '0', w * .36, h * .5, { size: h * .34, serif: true, col: PAPER.mark, align: 'center' });
  [.24, .4, .56].forEach((fx) => sketchFig(ctx, w * fx, h * .98, h * .38, 1));
  caps(ctx, '11.14 · LOMÉ', w * .04, h * .09, 1, { size: 13, col: PAPER.ink2, spacing: .14 });
}

export default async function c11(Tm, R) {
  // ================================================================ S1 leitbild visit 4 · 2050 / POVERTY ENDS · the counter lands on 0
  const PANEL_L = [160, 250, 780, 439], PANEL_R = [980, 250, 780, 439], S2W = { a: R['11.03'], b: R['11.04'] };
  const S1 = { id: '11.01', out: { k: 'pull', lead: .6, dur: 2.0, ease: sineIO, fadeFrom: .45, fadeTo: .9, radius: 6, win: (t) => pushedRect(PANEL_L, t, S2W, .02, PANEL_L[0] + PANEL_L[2] / 2, PANEL_L[1] + PANEL_L[3] / 2) },
    draw(ctx, t, s) {
      const r2 = s.r('11.02'), tz = s.w('zero'), wide = sineIO(span(t, s.a - .6, r2 + 1.4));
      const cam = { x: K.drift(t, 6, 1), y: K.drift(t, 3, 4), z: lerp(1.04, .955, wide), fx: VIL.rx, fy: VIL.ry + 120 };
      const cu = span(t, s.w('the counter') - .2, s.w('counter') + .3), roll = sineIO(span(t, s.w('reads') - .25, tz + .1)), land = span(t, tz - .05, tz + .5);
      K.village(ctx, t, { cam, dawn: lerp(.45, .74, sineIO(span(t, s.a - .6, r2 + 1))), ring: 1, rays: 1 + .3 * bump(t, tz - .1, 2.4), crowd: 1, lift: .78 + .22 * land, you: { look: .9 }, counter: 3 * (1 - roll), counterA: cu });
      K.view(ctx, cam, .15, () => { caps(ctx, 'PEOPLE IN EXTREME POVERTY', VIL.rx, VIL.ry + 104, cu * .95, { size: 17, col: GOLD.lit, align: 'center', spacing: .24 });
        if (land > 0) halo(ctx, VIL.rx, VIL.ry, 170, .45 * bump(t, tz - .05, 1.8), rgba(GOLD.lit, 1), GOLD.core); });
      // the thumbnail's type returns (frame 0 of the film): 2050 on "twenty fifty", POVERTY ENDS right after; it sinks before the pull
      const tw = s.w('twenty fifty'), out = 1 - span(t, s.b - .62, s.b - .22), a1 = rise(span(t, tw - .1, tw + .55)) * out, a2 = rise(span(t, tw + .3, tw + .95)) * out;
      if (a1 > 0) maskLine(ctx, [['2050', 1]], 120, 300, 190, a1, { serif: false, weight: 800, glow: true });
      if (a2 > 0) { maskLine(ctx, [['POVERTY', 0]], 120, 420, 112, a2, { serif: false, weight: 800, glow: true }); maskLine(ctx, [['ENDS', 0]], 120, 530, 112, a2, { serif: false, weight: 800, glow: true }); }
    } };

  // ================================================================ S2 THE NEWS: one screen, Lomé and Lagos dancing
  const S2 = { id: '11.03', out: { k: 'portal', lead: .45, dur: 1.15, ease: sineIO, win: (t, h) => pushedRect(PANEL_L, t, h, .02, PANEL_L[0] + PANEL_L[2] / 2, PANEL_L[1] + PANEL_L[3] / 2) },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 470, 1100, .38] });
      B.push(ctx, t, s, { amt: .02, fx: PANEL_L[0] + PANEL_L[2] / 2, fy: PANEL_L[1] + PANEL_L[3] / 2 });
      const fx = PANEL_L[0] - 20, fy = PANEL_L[1] - 20, fw = PANEL_R[0] + PANEL_R[2] - PANEL_L[0] + 40, fh = PANEL_L[3] + 40;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 960, 470, 1150, [[0, rgba(SUN.hot, .14)], [1, rgba(SUN.hot, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
      ctx.fillStyle = '#04071c'; ctx.beginPath(); ctx.roundRect(fx, fy, fw, fh, 14); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .16); ctx.lineWidth = 2; ctx.stroke();
      inRect(ctx, PANEL_L, (c) => lomeStreet(c, t)); inRect(ctx, PANEL_R, (c) => lagosStreet(c, t));
      // the place names (in the picture, under each street)
      const go = 1 - span(t, s.b - .5, s.b - .15), lu = span(t, s.w('Lomé') - .2, s.w('Lomé') + .4) * go, gu = span(t, s.w('Lagos') - .2, s.w('Lagos') + .4) * go;
      caps(ctx, 'LOMÉ', PANEL_L[0] + PANEL_L[2] / 2, PANEL_L[1] + PANEL_L[3] + 66, lu, { size: 28, col: GOLD.lit, align: 'center', spacing: .32 });
      caps(ctx, 'LAGOS', PANEL_R[0] + PANEL_R[2] / 2, PANEL_R[1] + PANEL_R[3] + 66, gu, { size: 28, col: GOLD.lit, align: 'center', spacing: .32 });
    } };

  // ================================================================ S3 NOT A GIFT: the box sinks out of the sky and goes hollow
  const BOX = { x: 960, y: 400, s: 230 }, PLK2 = { x0: 300, x1: 1620, y: 764 };
  const boxY = (t, s) => lerp(-300, BOX.y, sineIO(span(t, s.a - .35, s.w('arrived') + .25)));
  const S3 = { id: '11.04',
    out: { k: 'fn', lead: .12, dur: 1.05, fn: (ctx, u, dA, dB, t) => {   // the hollow box folds flat and lies down as the plank of light
      B.seq(ctx, u, dA, dB, (c) => K.ground(c, t, G4), { aOut: [0, .45], bIn: [.4, .95] });
      const e = sineIO(span(u, 0, .85)), y = lerp(BOX.y, PLK2.y, e), w = lerp(BOX.s, PLK2.x1 - PLK2.x0, e), h = lerp(BOX.s, 0, e), a = 1 - span(u, .85, 1);
      ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = mixHex(STEEL.lit, GOLD.lit, e); ctx.lineWidth = lerp(3, 8, e); ctx.setLineDash(e < .7 ? [12, 10] : []); ctx.strokeRect(960 - w / 2, y - h / 2, w, h); ctx.restore();
      if (e > .5) halo(ctx, 960, y, 600, .3 * span(e, .5, 1) * a, rgba(GOLD.lit, 1), GOLD.core); } },
    draw(ctx, t, s) {
      lomeStreet(ctx, t);
      ctx.fillStyle = rgba(P.night0, .28 * span(t, s.a, s.a + .8)); ctx.fillRect(-W, -H, W * 3, H * 3);   // the street steps back for the box
      const dim = sineIO(span(t, s.w('arrived') - .05, s.w('arrived') + .55));
      giftBox(ctx, BOX.x + K.drift(t, 5, 2), boxY(t, s) + K.drift(t, 3, 5), BOX.s, t, { dim });
      caps(ctx, 'NOT A GIFT', BOX.x, BOX.y + BOX.s / 2 + 78, span(t, s.w('gift') + .05, s.w('gift') + .5), { size: 30, col: P.cream, align: 'center', spacing: .32 });
    } };

  // ================================================================ S4 * THEY BUILT THIS: the floor of light; the builders step into the light (no ladder: #79, chapter 4 only)
  const G4 = { glow: [960, 620, 1200, .45], col: mixHex(P.blue0, SUN.deep, .55), low: mixHex(P.ind0, '#3a2a40', .35) }, LAD = { x: 1000, yt: 250 };
  const GROUPS = [{ name: 'TOGO', sub: 'THE DATA TEAM', ps: [[420, 1, 0], [505, -1, 1], [590, 1, 0]] }, { name: 'KENYA', sub: 'THE VILLAGERS', ps: [[730, 1, 1], [800, 1, 2], [868, -1, 0]] },
    { name: 'NIGERIA', sub: 'THE FIELD WORKERS', ps: [[1170, 1, 0], [1255, -1, 1], [1340, 1, 0], [1425, -1, 1]] }];
  const LIGHT = [LAD.x, 560];
  const S4 = { id: '11.05',
    out: { k: 'fn', lead: .4, dur: 1.0, fn: (ctx, u, dA, dB, t) => {   // the light gathers into a gold point: the full stop of "Affordable."
      B.seq(ctx, u, dA, dB, (c) => K.ground(c, t, g5(t)), { aOut: [0, .5], bIn: [.35, .9] });
      const [px, py, pe] = dotAt(t), [x, y] = pushedPt([px, py], t, S5W, PZ5, W / 2, 480); dotDraw(ctx, x, y, t, pe); } },
    draw(ctx, t, s) {
      K.ground(ctx, t, G4);
      const bt = s.w('they built'), wow = sineIO(span(t, bt - .3, bt + 1.4));
      ctx.save(); B.zoomAt(ctx, lerp(1.1, 1, wow) + .01 * sineIO(span(t, bt + 1.4, s.b)), LAD.x + K.drift(t, 4, 1), 640 + K.drift(t, 3, 3));
      // the light of the morning behind what they built (the wow: the most light of the chunk)
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, LIGHT[0], LIGHT[1] + 80, 1400 * (.55 + .45 * wow), [[0, rgba(SUN.gold, .5 * (.35 + .65 * wow))], [.3, rgba(SUN.deep, .26 * (.35 + .65 * wow))], [1, rgba(SUN.deep, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
      K.plank(ctx, PLK2.x0, PLK2.x1, PLK2.y, t, { u: 1, glow: 1 + 1.6 * wow });
      halo(ctx, LIGHT[0], LIGHT[1], 360, .35 * wow, rgba(GOLD.lit, 1), GOLD.core);
      // the builders: out of the dark, group by group, a small step into the light
      GROUPS.forEach((g, gi) => g.ps.forEach(([x, dir, v], k) => { const st = sineIO(span(t, bt - .5 + gi * .2 + k * .06, bt + .45 + gi * .2 + k * .06)), h = (v === 2 ? 150 : 236 + 18 * ((k * 5 + gi) % 3)) * lerp(.95, 1, st);
        ctx.save(); ctx.globalAlpha *= lerp(.55, 1, st);
        K.person(ctx, x + dir * 6 * (1 - st), PLK2.y - 9, h, { pose: 'stand', dir, long: v === 1, look: .12 + .05 * Math.sin(t * .7 + k + gi), light: 1, rim: st > .02 ? mixHex(STEEL.shade, SUN.hot, st) : undefined, armR: [.2 + .05 * Math.sin(t * .9 + k), .12] });
        ctx.restore(); }));
      ctx.restore();
      // the three names (under the plank, in the picture's light)
      GROUPS.forEach((g, gi) => { const cx = g.ps.reduce((a, p) => a + p[0], 0) / g.ps.length, u = span(t, bt + .1 + gi * .2, bt + .6 + gi * .2) * (1 - span(t, s.b - .45, s.b - .1));
        caps(ctx, g.name, cx, PLK2.y + 62, u, { size: 24, col: GOLD.lit, align: 'center', spacing: .3 }); caps(ctx, g.sub, cx, PLK2.y + 92, u, { size: 16, col: P.cream, align: 'center', spacing: .2 }); });
    } };

  // ================================================================ S5 Affordable. · Never automatic. (the kernsatz of the hook, H.13 / H.14)
  const KZ = 140, KY = 440, wA = measure('Affordable', KZ, true), xA = W / 2 - (wA + 30) / 2, DOT = [xA + wA + 18, KY - 12], S5W = { a: R['11.06'], b: R['11.08'] };
  const RULE = { x: W / 2, y: 600, w: 760 }, HZ = 742, PZ5 = .035;
  // the full stop's path (S5 design space): the gathered light drifts to the start of the word, writes "Affordable" and stays as its full stop
  const TA = B.finder(Tm)('affordable', R['11.06'] - 1, R['11.06'] + 1.1), T0 = R['11.06'] - .4, S0 = [xA - 40, KY - 12];   // T0 = the start of the S4 carrier
  const WORD = [...'Affordable'], LX = WORD.map((_, i) => xA + measure(WORD.slice(0, i).join(''), KZ, true)), LW = WORD.map((ch) => measure(ch, KZ, true));
  // it never stops: it eases out of the light, hooks round and comes into the word from the left at the speed it then writes with (one
  // continuous move, no hold at the start of the word)
  const T1 = TA - .12, P1 = [800, 640], P2 = [S0[0] - 200, S0[1] + 6], D2 = (DOT[0] - S0[0]) * (T1 - T0) / (3 * 200);
  const bez = (a, b, c, d, k) => { const m = 1 - k; return m * m * m * a + 3 * m * m * k * b + 3 * m * k * k * c + k * k * k * d; };
  const dotAt = (t) => { if (t < T1) { const k = 1 - Math.cos(Math.PI / 2 * span(t, T0, T1)); return [bez(LIGHT[0], P1[0], P2[0], S0[0], k), bez(LIGHT[1], P1[1], P2[1], S0[1], k), k]; }
    return [S0[0] + (DOT[0] - S0[0]) * Math.sin(Math.PI / 2 * span(t, T1, T1 + D2)), S0[1], 1]; };
  const dotDraw = (ctx, x, y, t, e) => { halo(ctx, x, y, lerp(420, 70, e), lerp(.5, .45 + .1 * Math.sin(t * 2.1), e), rgba(GOLD.lit, 1), GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(x, y, lerp(30, 15, e), 0, 7); ctx.fill(); };
  const g5 = (t) => { const [x, y] = dotAt(t); return { glow: [lerp(960, x, .45), lerp(470, y, .45), 1000, .42] }; };   // the ground's light follows the point
  const S5 = { id: '11.06',
    out: { k: 'fn', lead: .5, dur: 1.2, fn: (ctx, u, dA, dB, t) => {   // the gold rule stretches into the horizon of the row
      B.seq(ctx, u, dA, dB, (c) => { dawnSky(c, t, .62 * span(u, .2, 1), 960, HZ + 40); c.fillStyle = rgba(P.night0, 1 - span(u, .2, 1)); c.fillRect(-W, -H, W * 3, H * 3); }, { aOut: [0, .4], bIn: [.45, .95] });
      const e = sineIO(span(u, .05, .8)), [x0, y0] = pushedPt([RULE.x - RULE.w / 2, RULE.y], t, S5W, PZ5, W / 2, 480), [x1] = pushedPt([RULE.x + RULE.w / 2, RULE.y], t, S5W, PZ5, W / 2, 480), a = 1 - span(u, .88, 1);
      ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rgba(GOLD.lit, .9); ctx.fillRect(lerp(x0, -20, e), lerp(y0, HZ - 1.5, e), lerp(x1 - x0, W + 40, e), 3); ctx.restore(); } },
    draw(ctx, t, s) {
      K.ground(ctx, t, g5(t));
      B.push(ctx, t, s, { amt: PZ5, fy: 480 });
      const tn = s.w('never'), tau = s.w('automatic');
      // the light of 11.05 writes the word (it appears behind the point) and stays as its full stop (the carrier draws it until s.a + .6)
      const [px, py, pe] = dotAt(t);
      if (t >= T1) WORD.forEach((ch, i) => { const u = clamp((px - LX[i] + 10) / (LW[i] + 26)); if (u > 0) big(ctx, [[ch, .5]], LX[i], KY, KZ, u); });   // letter by letter behind the point
      if (t >= s.a + .6) dotDraw(ctx, px, py, t, pe);
      const wN = measure('Never automatic.', 110, true);
      big(ctx, [['Never automatic.', 0]], W / 2 - wN / 2, 560, 110, span(t, tn - .15, tn + .45));
      const ru = sineIO(span(t, tau - .1, tau + .6)); ctx.fillStyle = rgba(GOLD.lit, .9); ctx.fillRect(RULE.x - RULE.w / 2 * ru, RULE.y, RULE.w * ru, 3);
    } };

  // ================================================================ S6 SUBSCRIBE 2: the row at dawn, the light runs to the last one on the counter · your light
  const ROW = (() => { const r = prng(1108), out = []; for (let i = 0; i < 15; i++) out.push({ x: lerp(230, 1690, i / 14) + (r() - .5) * 24, h: 236 * (.86 + r() * .22), dir: r() < .5 ? 1 : -1, long: r() < .45 }); return out; })();
  const YOU = 5, LAST = 14, MACH = [1290, 300];
  const SHEET_ROW = [190, 196, 600, 338], S7W = { a: R['11.11'], b: R['11.14'] };
  const S6 = { id: '11.08', out: { k: 'pull', lead: .6, dur: 3.0, ease: sineIO, fadeFrom: .5, fadeTo: .97, radius: 2, win: (t) => pushedRect(SHEET_ROW, t, S7W, .03, 960, 520) },
    draw(ctx, t, s) {
      const mu = sineIO(span(t, s.w('superintelligence') - .5, s.w('superintelligence') + 1.8));
      dawnSky(ctx, t, .62, 960, HZ + 40);
      B.push(ctx, t, s, { amt: .03, fx: 960, fy: 600 });
      // the arrival: a calm cyan disc rising over the horizon (small, far – the dawn stays the brightest light)
      ctx.save(); ctx.beginPath(); ctx.rect(-W, -H, W * 3, H + HZ); ctx.clip(); K.machine(ctx, MACH[0], lerp(HZ + 60, MACH[1], mu), 30, t, { a: .85 * clamp(mu * 3) }); ctx.restore();
      ctx.fillStyle = lin(ctx, 0, HZ, 0, H, [[0, mixHex(NIGHT.c, SUN.deep, .3)], [.35, NIGHT.b], [1, P.night0]]); ctx.fillRect(-W, HZ, W * 3, H);
      ctx.fillStyle = rgba(GOLD.lit, .9); ctx.fillRect(-W, HZ - 1.5, W * 3, 3);
      // the light runs down the row (goes well for everybody) and stays on the last one (down to the last person on that counter)
      const run = span(t, s.w('goes well') - .2, s.w('everybody') + .7), front = lerp(120, 1800, sineIO(run)), last = sineIO(span(t, s.w('last person') - .25, s.w('person') + .5)), sub = span(t, s.w('subscribe') - .15, s.w('subscribe') + .45);
      // backlight first (a silhouette against light reads at a glance): the passing light, the last one, your own light (11.10)
      const L = ROW[LAST], Y = ROW[YOU];
      ROW.forEach((p) => { const pass = run > 0 && run < 1 ? clamp(1 - Math.abs(p.x - front) / 240) : 0; if (pass > 0) halo(ctx, p.x, HZ - p.h * .55, p.h * .8, .45 * pass, GOLD.lit, GOLD.core); });
      if (last > 0) { halo(ctx, L.x, HZ - L.h * .55, L.h * 1.15, .85 * last, GOLD.lit, GOLD.core); halo(ctx, L.x, HZ - L.h * .6, L.h * .45, .35 * last, SUN.hot, SUN.core); }   // (hex colours: halo() reads rgba strings as black)
      if (sub > 0) halo(ctx, Y.x, HZ - Y.h * .55, Y.h * 1.15, .8 * sineIO(sub), SUN.hot, SUN.core);
      ROW.forEach((p, i) => { const pass = run > 0 && run < 1 ? clamp(1 - Math.abs(p.x - front) / 240) : 0, after = .22 * span(run, .3, 1), lit = i === LAST ? Math.max(pass, after, last) : Math.max(pass, after);
        if (i === YOU) K.du(ctx, p.x, HZ, p.h * .95, { pose: 'stand', look: .12 + .3 * span(t, s.w('want that') - .2, s.w('want that') + .6) * (1 - .6 * sub), light: 1 });
        else K.person(ctx, p.x, HZ, p.h, { pose: 'stand', dir: p.dir, long: p.long, look: .1 + .04 * Math.sin(t * .7 + i), light: 1, rim: lit > .02 ? mixHex(STEEL.shade, GOLD.core, lit) : undefined });
        if (pass > 0) B.pool(ctx, p.x, HZ + 4, 170, pass, GOLD.lit, .2); });
      if (last > 0) B.pool(ctx, L.x, HZ + 4, 260, 1.6 * last, GOLD.lit, .2);
      // 11.10 then subscribe: your light comes on (no logo)
      if (sub > 0) B.pool(ctx, Y.x, HZ + 4, 300, 1.6 * sineIO(sub), SUN.hot, .2);
    } };

  // ================================================================ S7 THE MAKING: the desk, this film's sketches · the pinned note WAITLIST
  const STORY = [1236, 548, 420, 236], NOTE = [600, 716];
  const S7 = { id: '11.11', out: { k: 'portal', lead: .7, dur: 3.0, ease: sineIO, win: (t, h) => pushedRect(STORY, t, h, .03, 960, 520) },
    draw(ctx, t, s) {
      // the desk from above (no lamp, no table edge): a dark blue top, a warm pool from the upper left
      ctx.fillStyle = lin(ctx, 0, 0, W, H, [[0, mixHex(NIGHT.c, '#3a2a40', .25)], [1, NIGHT.a]]); ctx.fillRect(-W, -H, W * 3, H * 3);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 640, 260, 1300, [[0, rgba(SUN.hot, .16)], [1, rgba(SUN.hot, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
      B.push(ctx, t, s, { amt: .03, fx: 960, fy: 520 });
      const sh = span(t, s.w('share my') - .2, s.w('soon') + .4), wl = span(t, s.w('waitlist') - .3, s.w('waitlist') + .4), pin = span(t, s.w('pinned') - .1, s.w('pinned') + .25);
      // the row of 11.08 (the sheet it shrank into)
      sheet(ctx, SHEET_ROW[0] + SHEET_ROW[2] / 2, SHEET_ROW[1] + SHEET_ROW[3] / 2, SHEET_ROW[2], SHEET_ROW[3], 0, (c, w, h) => rowSketch(c, w, h, t));
      // the ring of the leitbild (its circle draws itself while the knowledge is shared)
      sheet(ctx, 1100, 330, 400, 400, .05, (c, w, h) => { ink(c, 1, 3); B.ringArc(c, w / 2, h * .46, w * .32, .55 + .45 * sineIO(sh)); c.stroke(); ink(c, .8, 2.4, PAPER.ink2); B.ringArc(c, w / 2, h * .46, w * .21, 1); c.stroke();
        ink(c, .55, 2, PAPER.ink2); for (let i = 0; i < 14; i++) { const a = -Math.PI + i / 13 * Math.PI, r0 = w * .36, r1 = w * (.42 + .04 * (i % 2)); c.beginPath(); c.moveTo(w / 2 + Math.cos(a) * r0, h * .46 + Math.sin(a) * r0); c.lineTo(w / 2 + Math.cos(a) * r1, h * .46 + Math.sin(a) * r1); c.stroke(); }
        ink(c, .8, 2); c.beginPath(); c.moveTo(w * .06, h * .86); c.quadraticCurveTo(w * .5, h * .76, w * .94, h * .86); c.stroke();
        caps(c, 'THE RING = THE ZERO', w * .07, h * .96, 1, { size: 15, col: PAPER.ink2, spacing: .14 }); });
      // the counter: the number, struck through, and the zero in gold marker
      sheet(ctx, 1600, 330, 330, 250, -.04, (c, w, h) => { K.T(c, '811,000,000', w * .5, h * .34, { size: 46, serif: true, col: PAPER.ink, align: 'center' });
        ink(c, .9, 3, PAPER.mark); c.beginPath(); c.moveTo(w * .08, h * .3); c.lineTo(w * .92, h * .24); c.stroke(); K.T(c, '0', w * .5, h * .84, { size: 110, serif: true, col: PAPER.mark, align: 'center' }); });
      // the storyboard: three small frames and the frame of the next scene (the room in Lomé)
      [[360, 640, 'H.01'], [640, 640, '3.17'], [920, 640, '10.06']].forEach(([x, y, lab], i) => sheet(ctx, x, y, 250, 141, (i - 1) * .02, (c, w, h) => { ink(c, 1, 2); c.strokeRect(6, 6, w - 12, h - 12);
        ink(c, .8, 2, PAPER.ink2); B.ringArc(c, w * .62, h * .4, h * (i === 2 ? .3 : .22), 1); c.stroke(); c.beginPath(); c.moveTo(10, h * .72); c.lineTo(w - 10, h * .72); c.stroke(); caps(c, lab, 14, h - 14, 1, { size: 12, col: PAPER.ink2, spacing: .12 }); }));
      sheet(ctx, STORY[0] + STORY[2] / 2, STORY[1] + STORY[3] / 2, STORY[2], STORY[3], 0, (c, w, h) => roomSketch(c, w, h));
      // 11.13 the note, pinned: WAITLIST · PINNED COMMENT
      if (wl > 0) { const e = expoOut(wl); ctx.save(); ctx.globalAlpha *= clamp(wl * 2); ctx.translate(0, (1 - e) * 60);
        sheet(ctx, NOTE[0], NOTE[1], 360, 150, -.03, (c, w, h) => { K.T(c, 'Waitlist', w / 2, h * .5, { size: 54, serif: true, col: PAPER.ink, align: 'center' }); caps(c, 'PINNED COMMENT', w / 2, h * .82, 1, { size: 17, col: PAPER.ink2, align: 'center', spacing: .22 }); });
        const pz = 1 + .35 * (1 - expoOut(pin)) * (pin > 0 ? 1 : 0), px = NOTE[0], py = NOTE[1] - 64; ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.arc(px + 6, py + 9, 13 * pz, 0, 7); ctx.fill();
        ctx.fillStyle = rad(ctx, px - 4, py - 5, 18 * pz, [[0, GOLD.core], [.5, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.arc(px, py, 13 * pz, 0, 7); ctx.fill(); ctx.restore();
        if (pin > 0) halo(ctx, NOTE[0], NOTE[1] - 64, 80, .35 * bump(pin, 0, 1), rgba(GOLD.lit, 1), GOLD.core); }
      // a pencil
      ctx.save(); ctx.translate(1180, 846); ctx.rotate(-.42); ctx.fillStyle = mixHex(GOLD.base, AMBER.shade, .3); ctx.fillRect(-120, -7, 220, 14); ctx.fillStyle = PAPER.body; ctx.beginPath(); ctx.moveTo(100, -7); ctx.lineTo(128, 0); ctx.lineTo(100, 7); ctx.fill(); ctx.fillStyle = PAPER.ink; ctx.beginPath(); ctx.moveTo(120, -2.2); ctx.lineTo(128, 0); ctx.lineTo(120, 2.2); ctx.fill(); ctx.restore();
      // the light on the desk comes up as we arrive and goes down as we leave through the storyboard (less bright paper in fast motion)
      const dim = .34 * (1 - sineIO(span(t, s.a + 1.0, s.a + 3.0))) + .3 * sineIO(span(t, s.b - .7, s.b + .9));
      if (dim > .003) { ctx.fillStyle = rgba(P.night0, dim); ctx.fillRect(-W, -H, W * 3, H * 3); }
    } };

  // ================================================================ S8 LOMÉ: the team switches the counter off · the sun's ring rises over the roofs
  const [WX, WY, WW, WH] = B.LOME.win, WIN_C = [WX + WW / 2, WY + WH / 2], KB0 = Math.max(WW / W, WH / H);
  const SUNR = [WIN_C[0], WIN_C[1] + (VIL.ry - H / 2) * KB0, VIL.R * KB0, VIL.r * KB0];   // where END's ring sits inside the window when the push starts
  const TEAM = [[640, 950, 330, 1], [930, 965, 350, -1], [1190, 950, 322, 1]], ARM = [2.3, 2.5], SWX = 1296, SWY = 622;   // the hand of TEAM[2] at ARM lands on the switch
  const S8 = { id: '11.14', out: { k: 'portal', lead: 1.3, dur: 2.8, ease: sineIO, win: (t, h) => pushedRect(B.LOME.win, t, h, .03, 1150, 460) },
    draw(ctx, t, s) {
      const sw = s.w('switches'), off = s.w('it off'), tE = s.r('END');
      const dip = (c) => Math.max(0, 1 - Math.abs(t - c) / .04), on = t < off ? 1 - .55 * dip(off - .3) - .5 * dip(off - .14) : 1 - span(t, off, off + .1);
      const dawn = sineIO(span(t, off + .5, tE - 1.0)), sr = sineIO(span(t, off + .7, tE - 1.35));
      B.push(ctx, t, s, { amt: .03, fx: 1150, fy: 460 });
      B.lomeRoom(ctx, t, { dawn, sun: dawn, on, glowCol: GOLD.lit, ring: [SUNR[0], lerp(WY + WH + SUNR[2] * .2, SUNR[1], sr), SUNR[2], SUNR[3], clamp(sr * 2.5)],
        screen: (c, [x, y, w, h]) => { K.digits(c, 0, x + w / 2, y + h * .66, 250, { align: 'center', glow: .7, warm: 1 });
          caps(c, 'PEOPLE IN EXTREME POVERTY', x + w / 2, y + h * .84, 1, { size: 20, col: GOLD.lit, align: 'center', spacing: .24 }); caps(c, 'SCENARIO · 2050', x + w / 2, y + h * .92, 1, { size: 15, col: INK.sub, align: 'center', spacing: .24 }); } });
      if (dawn > 0) { const [dx, dy, dw, dh] = B.LOME.disp; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, dx + dw, dy, dx + dw * .3, dy + dh, [[0, rgba(SUN.hot, .1 * dawn)], [1, rgba(SUN.hot, 0)]]); ctx.fillRect(dx, dy, dw, dh); ctx.restore(); }   // the dark screen catches the morning
      caps(ctx, 'LOMÉ', WX + 24, WY + WH - 22, span(t, s.a - .2, s.a + .5) * (1 - dawn), { size: 20, col: P.cream, spacing: .3 });
      // the switch by the display (its small light goes out with the screen)
      ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .3); ctx.beginPath(); ctx.roundRect(SWX - 16, SWY - 26, 32, 52, 5); ctx.fill();
      ctx.fillStyle = mixHex(NIGHT.a, P.night0, .3); ctx.fillRect(SWX - 6, SWY - (on > .5 ? 16 : 2), 12, 18); halo(ctx, SWX, SWY - 18, 22, .5 * on, rgba(GOLD.lit, 1), GOLD.core);
      // the team that built the counter (the room of 10.11); one of them reaches the switch, lowers the arm, they look out of the window
      const reach = sineIO(span(t, sw - .5, sw)) * (1 - sineIO(span(t, off + 1.0, off + 1.45)));
      TEAM.forEach(([x, y, h, dir], i) => { const rim = mixHex(mixHex(GOLD.lit, P.night1, 1 - on), SUN.hot, dawn);
        K.person(ctx, x + (i === 2 ? 0 : K.drift(t, 4, i)), y, h, { pose: 'stand', view: 'back', dir, long: i === 2, look: .42 + .05 * Math.sin(t * .6 + i) - .2 * dawn, light: 1, rim,
          armR: i === 2 ? [lerp(.2, ARM[0], reach), lerp(.1, ARM[1], reach)] : undefined }); });
    } };

  // ================================================================ S9 END: the golden ring over the village, centred; the thirds stay free; 15 s calm
  const DXE = VIL.rx - W / 2;
  const S9 = { id: 'END',
    draw(ctx, t, s) {
      const cam = { x: K.drift(t, 5, 1), y: K.drift(t, 3, 4), z: 1 + .03 * sineIO(span(t, s.a - 1.5, s.b)), fx: VIL.rx, fy: VIL.ry + 60 };
      ctx.save(); ctx.translate(-DXE, 0);
      K.village(ctx, t, { cam, dawn: .7, ring: 1, crowd: 1, lift: .85, you: { x: VIL.rx, y: 1010, h: 268, look: .85 } });
      ctx.restore();
    } };

  return [S1, S2, S3, S4, S5, S6, S7, S8, S9];
}
