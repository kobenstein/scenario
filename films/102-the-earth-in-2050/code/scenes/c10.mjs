// Film 102 · c10 ACT S: 2050 · WHAT IT STANDS ON · THE KERNSATZ · SUBSCRIBE · THE END PICTURE (S.01–S.23 + END).
// S01  'S.01' (IRIS out of the gold seal on the permit, c09) THE EARTH 2050: the world fills the seal, glides right: 2050 in serif
//                                                         carrier: IRIS from the point of dawn light on the lit limb (as H.01 → H.03) →
// S02  'S.02' THE VALLEY 2050 again (wide at dawn, then in to the porch): the door opens, you step out · S.03 the camera looks up:
//      clear dawn sky, a flock of birds, the turbines turn · S.04 down to the river: a gold glint runs along the full river   carrier: PORTAL into the glint on the river →
// S05  'S.05' THE AMAZON from above (the river on its diagonal carries the glint on): the old scars are ringed (THE OLD SCARS) and
//      green over                       carrier: FOLD (the forest map tilts flat into the green field line of the cross-section) →
// S06  'S.06' THE CROSS-SECTION (one world, the camera trucks along it): under Punjab the water table rises back (PUNJAB · GROUNDWATER)
//      · S.07 truck right to the long quiet building: a whole planet's questions fly into it; SUN (a gold beam onto the solar roof) ·
//      WIND (the turbine spins up, its line runs in) · HEAT OF THE EARTH (tilt down the well to the amber rock) · S.08 up and over to
//      the town: the people lift lit signs with the building and a tick · S.09 back to the building: x-ray, the scan line uncovers
//      three foundation stones under it · S.10 stone 1: A QUESTION · S.11 stone 2: A RULE · S.12 stone 3: A YES (the pylon, a gold tick)
//                                                         carrier: SHRINK into the dawn point of the Earth (the leitbild, c01) →
// S13  'S.13' THE LEITBILD (the Kernsatz returns): the cyan ring draws round the Earth · S.14 it runs: HOW FAST · S.15 the camera comes
//      to you: you raise the gold needle, it swings onto the living Earth: DIRECTION · S.16 it locks on "first", a gold track runs to
//      the Earth, only then the ring runs · S.17 the camera pulls back: the Earth's rim lifts off as the gold ring of the channel:
//      THE GOOD TAKEOFF · SUBSCRIBE · S.18 the ring pulses · S.19 click: SUBSCRIBED · S.20 a quiet strip: sketch → flat → final:
//      HOW FILMS LIKE THIS ARE MADE · S.21 SOON · S.22 a pin drops: WAITLIST · PINNED COMMENT · S.23 the camera sinks: the Earth rises
//      over a night sea, a guarded beach, a lantern on the dune, a green turtle comes ashore and digs · END the end picture (15 s, the
//      left 60 % stays calm for the end cards; surf, lantern, stars and the turtle keep moving)
import { Path2D } from '@napi-rs/canvas';
import * as K from '../lib/f102_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
import { LEIT } from './c01.mjs';
import { needle } from './c06.mjs';
const { W, H, P, rgba, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, big, caps, GOLD, CYAN, AMBER, INK, STEEL, LEAF, SEA, NIGHT, PAPER, mixHex, prng } = K;
const { lab } = K;
const LN = Math.log;
const frac = (v) => v - Math.floor(v);
// a chain of camera keys; zoom moves in log space
function camChain(t, v0, keys) {
  const v = { ...v0 };
  for (const [t0, d, v1, ease] of keys) { const k = (ease || quartIO)(span(t, t0, t0 + d)); if (k <= 0) continue; for (const key in v1) v[key] = key === 'z' ? Math.exp(lerp(LN(v[key]), LN(v1[key]), k)) : lerp(v[key], v1[key], k); }
  return v;
}
// the Earth of this act shows the Americas (as frame 0) at the time it is given
const EOat = (t0) => ({ lon: -62 - t0, tilt: .44, spin: 1.0 });
export function winS01At() { return [900, 500, 120, 68]; }   // (kept for older imports; c09 now opens c10 with an iris from the seal)

// ======================================================================= THE CROSS-SECTION WORLD (S06)
const GY = 520;                                                                   // the ground line (world)
const LAYERS = [[0, '#4a3a33'], [62, '#3d312e'], [170, '#33292b'], [380, '#2a2228'], [590, '#33201f']];
const AQ = [GY + 170, GY + 380];                                                  // the aquifer band
const BLD = [2380, 3380, 118];                                                    // the long quiet building: x0, x1, height
const TURB = [[3570, 330, .4], [3830, 250, 2.2]];
const WELL = 3362;                                                                // the geothermal well
const STONES = [[2580, 'A QUESTION'], [2880, 'A RULE'], [3180, 'A YES']], SW = 290, SH = 140, SY = GY + 34;   // foundation stones
const HOUSES = [[3990, 84], [4110, 66], [4240, 92], [4385, 74], [4510, 86]];
const PWELLS = [80, 560, 1040], PRECH = [320, 800, 1280];                         // Punjab: solar tube wells, recharge pits
const SUNP = [1920, 180];                                                         // the sun (plane .35: above the building at the S.07 camera)
const TREES = (() => { const r = prng(41), L = []; for (let i = 0; i < 16; i++) L.push([1660 + r() * 700, 34 + r() * 30, r()]); for (let i = 0; i < 10; i++) L.push([4620 + r() * 700, 30 + r() * 30, r()]); return L; })();
const QBUB = (() => { const r = prng(93), L = []; for (let i = 0; i < 24; i++) L.push([r(), r(), r(), r()]); return L; })();
function section(ctx, t, cam, o) {
  const V = (d, fn) => K.view(ctx, cam, d, fn), S = (d, x, y) => K.viewPt(cam, d, x, y);
  const gyS = S(1, 0, GY)[1];
  // sky: 2050 dawn, anchored to the horizon line on screen
  ctx.fillStyle = K.lin(ctx, 0, gyS - 640, 0, gyS, [[0, '#0b1338'], [.42, '#2a2560'], [.78, '#6a4a78'], [1, '#e8b06a']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  V(.15, () => K.stars(ctx, 61, 90, t, [-900, -500, 5600, GY - 300], .45));
  // the sun (brightens on SUN)
  V(.35, () => { const su = o.sun ?? 0; K.halo(ctx, SUNP[0], SUNP[1], 520, .22 + .3 * su, '#f2c35a', '#fff3c8'); Q.sun(ctx, SUNP[0], SUNP[1], 40 + 6 * su, t, { a: .55 + .45 * su }); });
  // far hills on the horizon (plane .55)
  V(.55, () => { ctx.fillStyle = '#3b2f6e'; ctx.beginPath(); ctx.moveTo(-1400, GY + 300); for (let x = -1400; x <= 6400; x += 60) ctx.lineTo(x, GY - 34 - 26 * Math.sin(x * .0031 + 1.2) - 12 * Math.sin(x * .011)); ctx.lineTo(6400, GY + 300); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#232456'; ctx.beginPath(); ctx.moveTo(-1400, GY + 300); for (let x = -1400; x <= 6400; x += 60) ctx.lineTo(x, GY - 12 - 14 * Math.sin(x * .0047 + .3)); ctx.lineTo(6400, GY + 300); ctx.closePath(); ctx.fill(); });
  V(1, (z) => {
    // ---- underground: layers, the aquifer and its water, the hot rock
    LAYERS.forEach(([dy, c], i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-1600, GY + dy); for (let x = -1600; x <= 6600; x += 80) ctx.lineTo(x, GY + dy + (i ? 5 * Math.sin(x * .006 + i * 2) : 0)); ctx.lineTo(6600, GY + 1600); ctx.lineTo(-1600, GY + 1600); ctx.closePath(); ctx.fill(); });
    const hot = K.lin(ctx, 0, GY + 590, 0, GY + 900, [[0, rgba(AMBER.shade, 0)], [.5, rgba(AMBER.shade, .55)], [1, rgba(AMBER.base, .75)]]); ctx.fillStyle = hot; ctx.fillRect(-1600, GY + 590, 8200, 1200);
    const hg = o.heat ?? 0; if (hg > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, WELL, GY + 760, 700, [[0, rgba(AMBER.base, .45 * hg)], [1, rgba(AMBER.base, 0)]]); ctx.fillRect(WELL - 700, GY + 300, 1400, 1000); ctx.restore(); }
    // sand grains in the aquifer band
    const rg = prng(5); ctx.fillStyle = rgba('#5a4a44', .5); for (let i = 0; i < 520; i++) { const x = -1500 + rg() * 8000, y = AQ[0] + 8 + rg() * (AQ[1] - AQ[0] - 16); ctx.fillRect(x, y, 3, 3); }
    // the water in the aquifer (Punjab: its table rises with o.level)
    const wt = lerp(AQ[1] - 18, AQ[0] + 22, o.level ?? .8);
    ctx.fillStyle = K.lin(ctx, 0, wt, 0, AQ[1], [[0, rgba(SEA.base, .78)], [1, rgba(SEA.deep, .92)]]); ctx.beginPath(); ctx.moveTo(-1600, AQ[1]); for (let x = -1600; x <= 6600; x += 40) ctx.lineTo(x, wt + 5 * Math.sin(x * .012 + t * .7)); ctx.lineTo(6600, AQ[1]); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(SEA.core, .75); ctx.lineWidth = 3; ctx.beginPath(); for (let x = -1600; x <= 6600; x += 40) { const y = wt + 5 * Math.sin(x * .012 + t * .7); x === -1600 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
    // Punjab: recharge pits (gold arrows down into the water) and solar tube wells
    const rc = o.recharge ?? 0;
    if (rc > 0) for (const x of PRECH) { ctx.fillStyle = rgba(GOLD.lit, .75 * rc); ctx.fillRect(x - 3, GY - 6, 6, (wt - GY + 6) * sineIO(clamp(rc * 1.4))); for (let k = 0; k < 4; k++) { const ph = frac(t * .8 + k / 4 + x * .001), yy = lerp(GY, wt - 10, ph); ctx.fillStyle = rgba(GOLD.core, .9 * rc * Math.sin(Math.PI * ph)); ctx.beginPath(); ctx.moveTo(x - 11, yy - 9); ctx.lineTo(x, yy + 6); ctx.lineTo(x + 11, yy - 9); ctx.closePath(); ctx.fill(); }
      ctx.fillStyle = rgba(SEA.lit, .8); ctx.beginPath(); ctx.ellipse(x, GY - 3, 40, 7, 0, 0, 7); ctx.fill(); }
    for (const x of PWELLS) { ctx.fillStyle = rgba(STEEL.lit, .75); ctx.fillRect(x - 4, GY - 30, 8, wt - GY + 70); Q.solarPanel(ctx, x + 2, GY - 26, 70, t, {}); ctx.fillStyle = '#2b2a52'; ctx.fillRect(x - 20, GY - 30, 40, 30); }
    // the geothermal well: from the building down to the hot rock; heat rises in it
    { const y0 = GY - 4, y1 = GY + 720; ctx.fillStyle = rgba(GOLD.shade, .9); ctx.fillRect(WELL - 7, y0, 14, y1 - y0); ctx.fillStyle = rgba(GOLD.lit, .55 + .45 * hg); ctx.fillRect(WELL - 3, y0, 6, y1 - y0);
      if (hg > 0) for (let k = 0; k < 10; k++) { const ph = frac(t * .45 + k / 10), yy = lerp(y1, y0 + 10, ph); ctx.fillStyle = rgba(AMBER.core, .95 * hg * Math.sin(Math.PI * ph)); ctx.beginPath(); ctx.arc(WELL, yy, 6, 0, 7); ctx.fill(); }
      K.halo(ctx, WELL, y1, 120, .35 + .5 * hg, AMBER.base, AMBER.core); }
    // the three foundation stones under the building: the x-ray scan line uncovers them (S.09), they light one by one (S.10–S.12)
    const rv = o.reveal ?? -1e9;
    if (rv > SY) STONES.forEach(([x], i) => { const lit = o.lit ? o.lit[i] : 0, fl = o.flash ? o.flash[i] : 0;
      ctx.save(); ctx.beginPath(); ctx.rect(x - SW, SY - 60, SW * 2, rv - SY + 60); ctx.clip();
      if (lit > 0) K.halo(ctx, x, SY + SH / 2, 260, .45 * lit, GOLD.base, GOLD.core);
      ctx.fillStyle = rgba('#05081a', .5); ctx.beginPath(); ctx.roundRect(x - SW / 2 + 8, SY + 10, SW, SH, 12); ctx.fill();
      ctx.fillStyle = K.lin(ctx, x - SW / 2, SY, x + SW / 2, SY + SH, [[0, '#b9ae98'], [.6, '#9d927f'], [1, '#7c7262']]); ctx.beginPath(); ctx.roundRect(x - SW / 2, SY, SW, SH, 12); ctx.fill();
      ctx.strokeStyle = rgba(GOLD.base, .3 + .7 * lit); ctx.lineWidth = 3 + 2 * lit; ctx.stroke();
      ctx.fillStyle = rgba('#fff6d8', .22); ctx.fillRect(x - SW / 2 + 14, SY + 6, SW - 28, 4);
      ctx.fillStyle = K.lin(ctx, 0, SY + 18, 0, SY + SH - 18, [[0, mixHex(PAPER.body, '#b9ae98', .25)], [1, mixHex(PAPER.edge, '#9d927f', .3)]]); ctx.beginPath(); ctx.roundRect(x - SW / 2 + 18, SY + 18, SW - 36, SH - 36, 8); ctx.fill();
      ctx.restore();
      if (fl > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.lit, .8 * fl); ctx.lineWidth = 3 + 9 * fl; ctx.beginPath(); ctx.roundRect(x - SW / 2, SY, SW, SH, 12); ctx.stroke(); ctx.restore(); } });
    // ---- the surface: Punjab fields (rice), meadow, trees
    ctx.fillStyle = '#29466a'; ctx.fillRect(-1600, GY - 26, 3260, 26);
    const rp = prng(8); ctx.strokeStyle = LEAF.base; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let i = 0; i < 120; i++) { const x = -1560 + i * 26, h = 14 + rp() * 12; if (x > 1640) break; ctx.beginPath(); ctx.moveTo(x, GY - 24); ctx.quadraticCurveTo(x + 3, GY - 24 - h * .6, x + 7 * Math.sin(t * .8 + i), GY - 24 - h); ctx.stroke(); }
    ctx.fillStyle = '#1d3446'; ctx.fillRect(1660, GY - 10, 5000, 10);
    for (const [x, h, k] of TREES) { ctx.fillStyle = '#4a3a33'; ctx.fillRect(x - 3, GY - h * .6, 6, h * .6); ctx.fillStyle = k < .5 ? LEAF.shade : mixHex(LEAF.shade, LEAF.base, .5); ctx.beginPath(); ctx.ellipse(x + 2 * Math.sin(t * .6 + x), GY - h * .9, h * .42, h * .5, 0, 0, 7); ctx.fill(); }
    // ---- the long quiet building (x-ray: its body turns to a blueprint)
    building(ctx, t, o);
    // the wind turbines (the first spins up on WIND; a gold line runs from its foot to the building)
    const wd = o.wind ?? 0;
    TURB.forEach(([x, h, ph], i) => K.turbine(ctx, x, GY, h, t, { ph, col: '#e9e0cf', spin: i ? .5 : .35 + 1.6 * wd }));
    if (wd > 0) { const x1 = lerp(TURB[0][0], BLD[1], sineIO(clamp(wd * 1.5))); ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [lw, al] of [[12, .12], [4, .45], [2, .95]]) { ctx.strokeStyle = rgba(GOLD.lit, al * wd); ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(TURB[0][0], GY - 3); ctx.lineTo(x1, GY - 3); ctx.stroke(); } ctx.restore(); }
    // the town: houses with lit windows, the people with lit signs (S.08)
    for (const [x, w] of HOUSES) K.house(ctx, x, GY, w, t, { lit: .9 });
    if ((o.crowd ?? 0) > 0) K.crowd(ctx, 4250, GY, t, { n: 11, h: 64, gap: 52, signs: 'yes', u: o.crowd, seed: 12 });
    if (o.world) o.world(ctx, z);
  });
}
// the long quiet building (side view), plane 1; o.xray 0..1 (blueprint), o.solar 0..1 (roof lit by the sun's beam), o.q (questions flash)
function building(ctx, t, o) {
  const [x0, x1, h] = BLD, xr = clamp(o.xray ?? 0), top = GY - h, depth = 22;
  ctx.save(); ctx.globalAlpha *= 1 - .82 * xr;
  ctx.fillStyle = '#1b2453'; ctx.fillRect(x0, top, x1 - x0, h);
  ctx.fillStyle = '#2b3a7c'; ctx.beginPath(); ctx.moveTo(x0, top); ctx.lineTo(x1, top); ctx.lineTo(x1 - 34, top - depth); ctx.lineTo(x0 + 26, top - depth); ctx.closePath(); ctx.fill();
  // solar roof (lit by the sun on SUN: a gold sweep along the panels)
  const sl = o.solar ?? 0;
  for (let i = 0; i < 26; i++) { const u0 = i / 26, xa = lerp(x0 + 30, x1 - 40, u0), xb = xa + (x1 - x0 - 70) / 26 - 4; ctx.fillStyle = '#2d4fa8'; ctx.beginPath(); ctx.moveTo(xa, top - 5); ctx.lineTo(xb, top - 5); ctx.lineTo(xb - 9, top - depth + 6); ctx.lineTo(xa - 9, top - depth + 6); ctx.closePath(); ctx.fill();
    const g = Math.max(0, Math.sin(t * .8 - i * .35)) ** 6 * .6 + sl * clamp(1 - Math.abs(i / 25 - frac(t * .35)) * 4) * .9 + .25 * sl; if (g > .04) { ctx.fillStyle = rgba('#ffe7a3', Math.min(.9, g)); ctx.fill(); } }
  ctx.restore();
  // cyan slits (the machines inside) · the questions flash them
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) { const yy = GY - h * (.74 - i * .24); ctx.strokeStyle = rgba(CYAN.body, (.5 + .15 * Math.sin(t * 1.3 + i) + .35 * (o.q ?? 0)) * (1 - .5 * xr)); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0 + 22, yy); ctx.lineTo(x1 - 22, yy); ctx.stroke(); }
  ctx.restore();
  if (xr > 0) {   // the blueprint: outline, racks, a scan line running down
    ctx.save(); ctx.globalAlpha *= xr; ctx.strokeStyle = rgba(CYAN.body, .9); ctx.lineWidth = 2.5; ctx.strokeRect(x0, top, x1 - x0, h);
    ctx.beginPath(); ctx.moveTo(x0, top); ctx.lineTo(x0 + 26, top - depth); ctx.lineTo(x1 - 34, top - depth); ctx.lineTo(x1, top); ctx.stroke();
    ctx.strokeStyle = rgba(CYAN.body, .4); ctx.lineWidth = 1.5; for (let x = x0 + 40; x < x1 - 20; x += 46) { ctx.strokeRect(x, top + 22, 30, h - 40); }
    ctx.setLineDash([8, 8]); ctx.strokeStyle = rgba(CYAN.body, .5); ctx.beginPath(); ctx.moveTo(x0, GY); ctx.lineTo(x1, GY); ctx.stroke(); ctx.setLineDash([]);
    const sc = o.scan ?? -1; if (sc >= 0 && sc <= 1) { const y = lerp(top - depth, GY + 220, sc); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 0, y - 30, 0, y + 4, [[0, rgba(CYAN.body, 0)], [1, rgba(CYAN.body, .5)]]); ctx.fillRect(x0 - 40, y - 30, x1 - x0 + 80, 34); ctx.fillStyle = rgba(CYAN.core, .9); ctx.fillRect(x0 - 40, y, x1 - x0 + 80, 2); }
    ctx.restore();
  }
}
// the emblems on the stones (S.10–S.12), drawn on the stone at (x, y = its top)
function emblem(ctx, i, x, y, t, u, tk) {
  if (u <= 0) return; const e = back(clamp(u)) * 1.6; ctx.save(); ctx.translate(x, y + SH / 2); ctx.scale(e, e); ctx.globalAlpha *= clamp(u * 2);
  if (i === 0) { ctx.fillStyle = '#24306a'; ctx.beginPath(); ctx.roundRect(-34, -28, 68, 46, 12); ctx.fill(); ctx.beginPath(); ctx.moveTo(-14, 16); ctx.lineTo(-22, 32); ctx.lineTo(4, 16); ctx.fill(); K.T(ctx, '?', 0, 10, { size: 36, serif: true, col: GOLD.lit, align: 'center' }); }
  if (i === 1) { Q.paper(ctx, 0, 0, t, { w: 64, h: 82, title: '', lines: 3, sign: 1, seal: 0, signLine: false, a: 1 }); Q.seal(ctx, 16, 24, 11, 1); }
  if (i === 2) { Q.pylon(ctx, 0, 38, 78, { col: '#3a4470' }); }
  ctx.restore();
  if (i === 2 && tk > 0) Q.tick(ctx, x + 62, y + 30, 46, tk);
}

// ======================================================================= THE END: the Earth, the hill, the beach (S13)
// a green turtle from the side (x, y = ground under the shell), s scale (1 ≈ 150 px long), facing right; ph = crawl phase, dig 0..1
function turtleSide(ctx, x, y, s, ph, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale((o.dir ?? 1) * s, s); ctx.rotate(o.tilt ?? 0);
  const fr = Math.sin(ph), ff = Math.sin(ph + Math.PI * .9), heave = 2.5 * Math.max(0, Math.sin(ph));
  ctx.fillStyle = rgba('#05081a', .5); ctx.beginPath(); ctx.ellipse(0, 1, 86, 8, 0, 0, 7); ctx.fill();
  // far flippers (darker)
  ctx.fillStyle = LEAF.deep; ctx.save(); ctx.translate(30, -10 - heave); ctx.rotate(.9 + .7 * fr); ctx.beginPath(); ctx.ellipse(0, 24, 11, 30, -.2, 0, 7); ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(-50, -8 - heave); ctx.rotate(-.5 - .3 * ff); ctx.beginPath(); ctx.ellipse(-16, 6, 22, 8, .3, 0, 7); ctx.fill(); ctx.restore();
  // head and neck (no face)
  const hy = -20 - heave + 2 * Math.sin(ph * .5);
  ctx.fillStyle = LEAF.base; ctx.beginPath(); ctx.ellipse(56, hy + 4, 20, 13, -.1, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(74, hy, 19, 14, -.2, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(LEAF.lit, .5); ctx.beginPath(); ctx.ellipse(72, hy - 6, 12, 5, -.2, 0, 7); ctx.fill();
  // the shell (a low dome) with scutes and a lit top
  const sh = new Path2D(); sh.moveTo(-74, -8 - heave); sh.bezierCurveTo(-66, -62 - heave, 58, -66 - heave, 72, -10 - heave); sh.quadraticCurveTo(0, -2 - heave, -74, -8 - heave); sh.closePath();
  ctx.fillStyle = K.lin(ctx, 0, -62, 0, -6, [[0, LEAF.lit], [.45, LEAF.base], [1, LEAF.shade]]); ctx.fill(sh);
  ctx.save(); ctx.clip(sh); ctx.strokeStyle = rgba(LEAF.deep, .55); ctx.lineWidth = 2.5; ctx.beginPath();
  for (const xx of [-40, -8, 26]) { ctx.moveTo(xx, -60 - heave); ctx.lineTo(xx + 6, -4 - heave); } ctx.moveTo(-70, -30 - heave); ctx.quadraticCurveTo(0, -40 - heave, 70, -30 - heave); ctx.stroke();
  ctx.fillStyle = rgba('#fff6d8', .22); ctx.beginPath(); ctx.ellipse(-10, -50 - heave, 40, 10, -.05, 0, 7); ctx.fill(); ctx.restore();
  // near flippers (front paddles in the crawl, the rear one flicks sand when digging)
  ctx.fillStyle = mixHex(LEAF.shade, LEAF.base, .35);
  ctx.save(); ctx.translate(36, -8 - heave); ctx.rotate(.7 + .8 * ff); ctx.beginPath(); ctx.ellipse(0, 26, 12, 33, -.25, 0, 7); ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(-58, -6 - heave); ctx.rotate(-.3 - .5 * fr); ctx.beginPath(); ctx.ellipse(-18, 4, 24, 9, .25, 0, 7); ctx.fill(); ctx.restore();
  ctx.restore();
}
// the night beach under the Earth (side view): the sea from the horizon HZ, the surf, wet and dry sand, a dune in the right foreground
// with grass and the guard with the lantern; the left ~60 % stays calm (room for the end cards)
const HZ = 640;
const SURF = (x, t) => 772 + 8 * Math.sin(x * .004 + 1) + 9 * Math.sin(t * .62 + x * .0013);
const DUNE = (x) => 800 - 230 * sineIO(clamp((x - 1480) / 420)) + 5 * Math.sin(x * .02);
const BR = prng(207), BGRASS = Array.from({ length: 80 }, () => { const x = 1500 + BR() * 480; return [x, 10 + BR() * 16, BR() * 6.28]; });
const RIPS = (() => { const r = prng(77), L = []; for (let i = 0; i < 18; i++) L.push([r() * 1500 - 60, 820 + r() * 240, 60 + r() * 140, r() * 6.28]); return L; })();
const STAKES = [[1120, 814], [1250, 808], [1380, 816]];
function beach(ctx, t, o) {
  const dy = o.dy ?? 0, E = o.E;
  ctx.save(); ctx.translate(0, dy);
  // the sea: a band from the horizon; a soft light on it under the Earth
  ctx.fillStyle = K.lin(ctx, 0, HZ, 0, 800, [[0, '#16286e'], [.45, '#0f1d58'], [1, '#0a1442']]); ctx.fillRect(-W, HZ, W * 3, H * 2);
  if (E) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, E.cx, HZ + 10, E.R * 1.1, [[0, rgba('#3d6fd8', .32)], [1, rgba('#3d6fd8', 0)]]); ctx.fillRect(E.cx - E.R * 1.2, HZ, E.R * 2.4, 160); ctx.restore(); }
  ctx.fillStyle = rgba('#8fa6ee', .45); ctx.fillRect(-W, HZ, W * 3, 2);
  // the Earth's path of light: short glints on the swell, widest near the shore
  if (E) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = prng(5);
    for (let i = 0; i < 150; i++) { const v = r(), y = HZ + 4 + v * v * 125, wx = E.R * (.35 + .55 * v), x = E.cx + (r() - .5) * wx * 2, al = Math.max(0, Math.sin(t * (1.2 + r() * .8) + r() * 6.28)) ** 2; if (al < .05) continue;
      ctx.fillStyle = rgba('#d6e4ff', .55 * al * (1 - .4 * v)); ctx.fillRect(x, y, 8 + 34 * r() * (1 - v * .4), 2 + (v > .6 ? 1 : 0)); }
    ctx.restore(); }
  for (let j = 0; j < 5; j++) { const ph = frac(t * .06 + j / 5), y = lerp(HZ + 18, 762, ph); ctx.strokeStyle = rgba('#a9c4ff', .16 * Math.sin(Math.PI * ph)); ctx.lineWidth = 2; ctx.beginPath(); for (let x = -40; x <= W + 40; x += 40) { const yy = y + 4 * Math.sin(x * .01 + j); x === -40 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); }
  // the sand: dry sand down to the bottom, faint wind ripples
  const xs = []; for (let x = -60; x <= W + 60; x += 24) xs.push(x);
  ctx.fillStyle = K.lin(ctx, 0, 760, 0, H, [[0, '#35304e'], [.45, '#3d3654'], [1, '#2a2440']]); ctx.beginPath(); xs.forEach((x, i) => { const y = SURF(x, t); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.lineTo(W + 60, H + 400); ctx.lineTo(-60, H + 400); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba('#8c84a8', .1); ctx.lineWidth = 2; for (const [rx, ry, rw, rp] of RIPS) { ctx.beginPath(); ctx.moveTo(rx, ry); ctx.quadraticCurveTo(rx + rw / 2, ry - 6 + 3 * Math.sin(rp), rx + rw, ry + 2); ctx.stroke(); }
  // wet sand: a glossy band under the surf with the Earth mirrored in it
  ctx.fillStyle = rgba('#1e2448', .8); ctx.beginPath(); xs.forEach((x, i) => { const y = SURF(x, t); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); for (let i = xs.length - 1; i >= 0; i--) ctx.lineTo(xs[i], SURF(xs[i], t) + 34 + 5 * Math.sin(xs[i] * .01)); ctx.closePath(); ctx.fill();
  if (E) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const r = prng(9);
    for (let i = 0; i < 26; i++) { const x = E.cx + (r() - .5) * E.R * 1.1, y = SURF(x, t) + 6 + r() * 24, al = .5 + .5 * Math.sin(t * 1.1 + i); ctx.fillStyle = rgba('#5d86e8', .22 * al); ctx.fillRect(x, y, 3, 8 + r() * 14); }
    ctx.fillStyle = K.rad(ctx, E.cx, 790, E.R * .55, [[0, rgba('#3d6fd8', .2)], [1, rgba('#3d6fd8', 0)]]); ctx.fillRect(E.cx - E.R * .6, 770, E.R * 1.2, 50); ctx.restore(); }
  // the swash: the foam runs up and back; a lace of foam behind it
  const sw = .5 + .5 * Math.sin(t * .62);
  ctx.strokeStyle = rgba('#eef2ff', .8); ctx.lineWidth = 3.5; ctx.beginPath(); xs.forEach((x, i) => { const y = SURF(x, t) + 12 * sw; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke();
  ctx.strokeStyle = rgba('#eef2ff', .35); ctx.lineWidth = 2; ctx.setLineDash([26, 14, 8, 18]); ctx.lineDashOffset = -t * 10; ctx.beginPath(); xs.forEach((x, i) => { const y = SURF(x, t) - 8 + 4 * Math.sin(x * .02 + t) + 6 * sw; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = rgba('#eef2ff', .2); ctx.lineWidth = 7; ctx.beginPath(); xs.forEach((x, i) => { const y = SURF(x, t) - 16 + 3 * Math.sin(x * .013 - t * .8); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke();
  // the nest stakes (the guarded beach): they rise from the sand one by one, the rope runs between them
  if (o.stakes > 0) { ctx.save(); STAKES.forEach(([x, y], i) => { const u = expoOut(span(o.stakes, i * .22, i * .22 + .45)); if (u <= 0) return; ctx.fillStyle = '#c9b98c'; ctx.fillRect(x - 2.5, y - 30 * u, 5, 30 * u); ctx.fillStyle = rgba('#05081a', .35); ctx.beginPath(); ctx.ellipse(x + 3, y, 8, 2.5, 0, 0, 7); ctx.fill(); });
    const ru = span(o.stakes, .5, 1); if (ru > 0) { ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 1.6; ctx.beginPath(); const [a0, b0] = STAKES[0], [a2, b2] = STAKES[2], xe = lerp(a0, a2, ru); ctx.moveTo(a0, b0 - 24); for (let x = a0; x <= xe; x += 10) { const k = (x - a0) / (a2 - a0), seg = (k * 2) % 1; ctx.lineTo(x, lerp(b0, b2, k) - 24 + 6 * Math.sin(Math.PI * seg)); } ctx.stroke(); }
    ctx.restore(); }
  // the turtle: out of the surf, up the sand, then it digs (its track behind it)
  const tu = o.turtle; if (tu && tu.a > 0) {
    ctx.strokeStyle = rgba('#1c1934', .8); ctx.lineWidth = 3; for (let x = tu.x0 + 20; x < tu.x - 60; x += 15) { const yy = lerp(tu.y0, tu.y, (x - tu.x0) / Math.max(1, tu.x - tu.x0)) + 2; ctx.beginPath(); ctx.moveTo(x, yy - 6); ctx.lineTo(x + 7, yy); ctx.moveTo(x, yy + 6); ctx.lineTo(x + 7, yy + 1); ctx.stroke(); }
    if (tu.dig > 0) { ctx.save(); const r = prng(3); for (let i = 0; i < 9; i++) { const ph = frac(t * 1.3 + i / 9), x = tu.x - 100 * tu.s / .82 - ph * 70 - r() * 20, y = tu.y - 12 - 60 * ph * (1 - ph) * 3; ctx.fillStyle = rgba('#8c84a8', .5 * tu.dig * (1 - ph)); ctx.beginPath(); ctx.arc(x, y, 2.5, 0, 7); ctx.fill(); } ctx.restore(); }
    turtleSide(ctx, tu.x, tu.y, tu.s, tu.ph, { a: tu.a, tilt: tu.tilt });
    if (tu.wet > 0) { ctx.save(); ctx.strokeStyle = rgba('#eef2ff', .55); ctx.lineWidth = 2.5; for (let j = 0; j < 2; j++) { const ph = frac(t * .9 + j / 2), rr = 60 + 70 * ph; ctx.globalAlpha = tu.wet * (1 - ph) * .8; ctx.beginPath(); ctx.ellipse(tu.x, tu.y + 4, rr, rr * .12, 0, 0, 7); ctx.stroke(); } ctx.restore(); }
  }
  // the dune in the right foreground: grass on the crest, the guard walks in with the lantern
  const dune = new Path2D(); dune.moveTo(1330, H + 40); dune.quadraticCurveTo(1395, 830, 1480, DUNE(1480)); for (let x = 1500; x <= W + 60; x += 20) dune.lineTo(x, DUNE(x)); dune.lineTo(W + 60, H + 40); dune.closePath();
  ctx.fillStyle = K.lin(ctx, 0, 560, 0, H, [[0, '#1a2244'], [.5, '#141c3c'], [1, '#0c1230']]); ctx.fill(dune);
  ctx.save(); ctx.clip(dune); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba('#6f86d8', .35); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1400, 870); ctx.quadraticCurveTo(1430, 820, 1480, DUNE(1480)); for (let x = 1500; x <= W + 60; x += 20) ctx.lineTo(x, DUNE(x)); ctx.stroke(); ctx.restore();
  ctx.strokeStyle = rgba(LEAF.shade, .7); ctx.lineCap = 'round'; ctx.lineWidth = 2.4;
  for (const [gx, gs, gp] of BGRASS) { const gy = DUNE(gx) + 2, s2 = .25 * Math.sin(t * .9 + gp); ctx.beginPath(); for (let j = -2; j <= 2; j++) { const q = -Math.PI / 2 + j * .3 + s2; ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(q) * gs, gy + Math.sin(q) * gs); } ctx.stroke(); }
  if (o.guard > 0) { const gx = lerp(2010, 1770, sineIO(clamp(o.guard))), wk = o.guard < 1, gh = 92, gy = DUNE(gx) + 2; ctx.save(); ctx.globalAlpha *= clamp(o.guard * 3);
    const lx = gx - gh * .26, ly = gy - gh * .42 + Math.sin(t * 1.7) * 1.5, fl = .6 + .05 * Math.sin(t * 5.3) + .04 * Math.sin(t * 8.1);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, lx, gy, 150, [[0, rgba(AMBER.base, .28 * fl)], [1, rgba(AMBER.base, 0)]]); ctx.beginPath(); ctx.ellipse(lx, gy + 4, 150, 34, 0, 0, 7); ctx.fill(); ctx.restore();
    K.person(ctx, gx, gy, gh, { pose: wk ? 'walk' : 'stand', walk: wk ? t * 6 : undefined, dir: -1, long: true, light: -1, look: .1 + .05 * Math.sin(t * .6) });
    K.halo(ctx, lx, ly, 170, fl, AMBER.base, AMBER.core); ctx.fillStyle = AMBER.core; ctx.beginPath(); ctx.roundRect(lx - 5, ly - 6, 10, 11, 2); ctx.fill(); ctx.restore(); }
  ctx.restore();
}

export default async function c10(Tm, R) {
  const at = (ph, row, d = .5) => { try { return Tm.G(ph, 0, R[row] - .05); } catch { return R[row] + d; } };

  // ================================================================ S01 THE EARTH 2050 (out of the seal)
  const t01 = R['S.01'], a01 = t01 - .96, EO1 = EOat(t01 - .35);
  const E01 = (t) => { const k = sineIO(span(t, a01 - .1, t01 + .4)); return { cx: lerp(960, 1250, k), cy: lerp(540, 520, k), R: lerp(470, 400, k) * (1 + .03 * sineIO(span(t, t01 + .4, t01 + 2))) }; };
  const dawn01 = (t) => { const e = E01(t); const p = Q.globePt(e.cx, e.cy, e.R, t, EO1, 41, -104); return [p[0], p[1], 26]; };
  const S01 = { id: 'S.01', pre: .96,
    out: { k: 'iris', lead: .35, dur: 1.3, pushA: .9, c: (t) => dawn01(t) },
    draw(ctx, t) {
      const e = E01(t);
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#070a26'], [.55, '#0c1850'], [1, '#14246a']]); ctx.fillRect(-W, -H, W * 3, H * 3);
      ctx.save(); ctx.translate(-30 * sineIO(span(t, a01, t01 + 1.5)), 0); K.stars(ctx, 102, 150, t, [-100, -60, W + 200, H], .9); ctx.restore();
      ctx.fillStyle = K.rad(ctx, e.cx - 160, e.cy - 100, e.R * 2.2, [[0, rgba('#2a4fb0', .32)], [1, rgba('#2a4fb0', 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, e.cx - e.R * .62, e.cy - e.R * .5, e.R * 1.25, [[0, rgba('#e9c97e', .18)], [1, rgba('#e9c97e', 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
      K.earth(ctx, e.cx, e.cy, e.R, t, { ...EO1, N: 960, slot: 7, green: .35, clouds: .75 });
      // dawn light on the point the camera dives into next
      const d = dawn01(t), du = span(t, t01 + .3, t01 + .9);
      if (du > 0) K.halo(ctx, d[0], d[1], 46, .55 * du, GOLD.base, GOLD.core);
      big(ctx, [['2050', .85]], 470, 640, 230, span(t, t01 - .12, t01 + .5), { align: 'center' });
    } };

  // ================================================================ S02 THE VALLEY 2050 (S.02–S.04)
  const t02 = R['S.02'], tStep = at('step', 'S.02'), t03 = R['S.03'], tAir = at('air', 'S.03'), t04 = R['S.04'], tRiver = at('river', 'S.04'), t05 = R['S.05'];
  const cam02 = (t) => { const c = Q.chain(t, { x: 0, y: 0, z: 1.0, fx: 1000, fy: 470 }, [
    [t02 - .35, 1.5, { z: 1.55, fx: 360, fy: 760 }, quartIO],              // in to the porch: you step outside
    [tStep + 1.1, 1.3, { z: 1.42, fx: 470, fy: 740 }, sineIO],              // follow the step
    [t03 - .45, 1.7, { z: 1.12, fx: 960, fy: 540, y: -140 }, quartIO],      // look up: clean air, the flock
    [t04 - .15, 1.6, { z: 1.7, fx: 640, fy: 600, y: 0 }, quartIO],          // down to the full river
  ]); c.x += K.drift(t, 5, 2); c.y += K.drift(t, 3, 4); return c; };
  const glint02 = (t) => { const u = span(t, tRiver - .45, t05 - .55), x = lerp(140, 860, sineIO(u)); return { u, x, y: K.VAL.river(x) }; };
  const BIRDS = (() => { const r = prng(55), L = []; for (let i = 0; i < 13; i++) L.push([r() * 420, r() * 170, 1.1 + r() * .7, r() * 6.28]); return L; })();
  const S02 = { id: 'S.02', pre: .34,
    out: { k: 'portal', lead: .45, dur: 1.4, ease: sineIO, fadeFrom: .15, fadeTo: .55, radius: 8, win: (t) => { const g = glint02(t), p = K.viewPt(cam02(t), .7, g.x, g.y); return [p[0] - 150, p[1] - 56, 300, 112]; } },
    draw(ctx, t) {
      const cam = cam02(t), door = span(t, tStep - .05, tStep + .6), wk = span(t, tStep + .35, tStep + 2.0);
      const youX = lerp(320, 540, sineIO(wk)), walk = wk > 0 && wk < 1 ? (t - tStep) * 7 : null;
      K.valley(ctx, t, { cam, today: 0, air: 1, river: 1, turbines: 1, loop: 1, heat: 1, door, you: { x: youX, y: 860, h: 150, walk, pose: wk >= 1 ? 'look' : 'stand', view: 'back', look: wk >= 1 ? lerp(.3, .9, span(t, t03 - .4, t03 + .8)) : .3 },
        extra: (c2) => {
          // S.03 a flock crosses the clear sky (plane .45)
          const bu = span(t, t03 - .3, t04 + 1.6);
          if (bu > 0 && bu < 1) K.view(c2, cam, .6, () => { for (const [ox, oy, s, ph] of BIRDS) { const x = lerp(-450, 2100, bu) + ox, y = 230 + oy - 70 * Math.sin(Math.PI * bu), fl = Math.sin(t * 9 + ph); c2.strokeStyle = rgba('#1a1a3c', .85); c2.lineWidth = 3; c2.lineCap = 'round'; c2.beginPath(); c2.moveTo(x - 13 * s, y - 6 * s * fl); c2.quadraticCurveTo(x - 5 * s, y - 2 * s, x, y + 2 * s); c2.quadraticCurveTo(x + 5 * s, y - 2 * s, x + 13 * s, y - 6 * s * fl); c2.stroke(); } });
          // S.04 a gold glint runs along the full river (plane .7)
          const g = glint02(t);
          if (g.u > 0) K.view(c2, cam, .7, () => { c2.save(); c2.globalCompositeOperation = 'lighter'; for (let k = 0; k < 7; k++) { const x = g.x - k * 34, y = K.VAL.river(x); c2.fillStyle = rgba('#fff1cc', .7 * (1 - k / 7) * clamp(g.u * 6)); c2.fillRect(x - 18, y - 1.5, 36, 3); } c2.restore(); K.halo(c2, g.x, g.y, 70, .85 * clamp(g.u * 6), GOLD.base, GOLD.core); });
        } });
      lab(ctx, '2050', 960, 128, span(t, t02 - .1, t02 + .5), { size: 30, col: GOLD.lit, spacing: .3 });
    } };

  // ================================================================ S05 THE AMAZON (S.05)
  const tAm = at('Amazon', 'S.05'), tOld = at('old scars', 'S.05'), tTurned = at('turned', 'S.05'), tGreen = at('green', 'S.05');
  const z05 = (t) => 1.12 - .1 * sineIO(span(t, t05 - .6, t05 + 3.8));
  const glint05 = (t) => { const u = span(t, t05 - .6, t05 + 1.4), x = lerp(-60, 980, sineIO(u)); return { u, x, y: Q.RIVER_AM(x) }; };
  // the cross-section camera (S06) and where its ground line is on screen: the forest folds onto it
  let cam06 = null;
  const fold = (ctx, u, dA, dB, t) => {
    const e = sineIO(clamp(u)), c = cam06(t), gy = K.viewPt(c, 1, 0, GY)[1] - 12;
    dB(ctx);
    ctx.save(); ctx.globalAlpha = 1 - smooth(span(u, .72, 1)); ctx.translate(0, gy * e); ctx.scale(1 + .08 * e, Math.max(.004, 1 - e)); ctx.translate(-80 * e, 0);
    ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dA(ctx); ctx.restore();
    if (e > .05 && e < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 0, gy - 30, 0, gy + 30, [[0, rgba(LEAF.lit, 0)], [.5, rgba(LEAF.lit, .25 * Math.sin(Math.PI * e))], [1, rgba(LEAF.lit, 0)]]); ctx.fillRect(0, gy - 30, W, 60); ctx.restore(); }
  };
  const S05 = { id: 'S.05', pre: .3,
    out: { k: 'fn', lead: .35, dur: 1.25, fn: fold },
    draw(ctx, t) {
      const rg = sineIO(span(t, tTurned - .15, tGreen + .55)), z = z05(t);
      ctx.save(); K.zoomAt(ctx, z, 960, 560); ctx.translate(K.drift(t, 4, 2), K.drift(t, 3, 5));
      const holes = Q.forestTop(ctx, t, { clear: 1, regrow: rg, dawn: .75 + .25 * rg, seed: 11 });
      // the glint comes in along the river (the valley's river, seen from above)
      const g = glint05(t);
      if (g.u > 0 && g.u < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let k = 0; k < 8; k++) { const x = g.x - k * 30, y = Q.RIVER_AM(x); ctx.fillStyle = rgba('#fff1cc', .6 * (1 - k / 8) * Math.sin(Math.PI * g.u)); ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill(); } ctx.restore(); K.halo(ctx, g.x, g.y, 90, .8 * Math.sin(Math.PI * g.u), GOLD.base, GOLD.core); }
      // THE OLD SCARS: dashed rings round each clearing, turning leaf-green as the forest closes them
      holes.forEach(([cx, cy, r], i) => { if (r < 6) return; const u = span(t, tOld - .15 + i * .05, tOld + .45 + i * .05); if (u <= 0) return; const gg = span(t, tTurned + i * .06, tGreen + .3 + i * .06);
        ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (1 - .55 * span(t, tGreen + .6, tGreen + 1.4)); ctx.strokeStyle = gg > 0 ? mixHex(GOLD.lit, LEAF.lit, gg) : GOLD.lit; ctx.lineWidth = 3.5; ctx.setLineDash([12, 9]); ctx.lineDashOffset = -t * 12;
        ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.25 * 1.12 * lerp(.8, 1, sineIO(u)), r * 1.12 * lerp(.8, 1, sineIO(u)), .3, 0, 7); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
        if (gg > .6) Q.tick(ctx, cx + r * 1.1, cy - r * .9, 30, span(gg, .6, 1)); });
      ctx.restore();
      Q.backing(ctx, 960, 116, 420, 54, span(t, tAm - .15, tAm + .3));
      lab(ctx, 'AMAZON · 2050', 960, 128, span(t, tAm - .1, tAm + .4), { size: 30, col: GOLD.lit, spacing: .3 });
      Q.backing(ctx, 960, 488, 520, 70, span(t, tOld + .05, tOld + .45));
      lab(ctx, 'THE OLD SCARS', 960, 500, span(t, tOld + .1, tOld + .5), { size: 36, col: P.cream });
    } };

  // ================================================================ S06 THE CROSS-SECTION (S.06–S.12)
  const t06 = R['S.06'], tPunjab = at('Punjab', 'S.06'), tGW = at('groundwater', 'S.06'), tComing = at('coming back', 'S.06');
  const t07 = R['S.07'], tAnswer = at('answer', 'S.07'), tPlanet = at("planet's", 'S.07'), tQs = at('questions', 'S.07'), tSun = at('sun', 'S.07'), tWind = at('wind', 'S.07'), tHeat = at('heat', 'S.07'), tEarth = at('Earth itself', 'S.07');
  const t08 = R['S.08'], tWant = at('want one', 'S.08');
  const t09 = R['S.09'], tBuilding = at('building', 'S.09'), tStands = at('stands on', 'S.09');
  const t10 = R['S.10'], tMeeting = at('meeting', 'S.10'), t11 = R['S.11'], tMach = at('machines', 'S.11'), t12 = R['S.12'], tLine = at('power line', 'S.12'), tYes = at('yes', 'S.12'), t13 = R['S.13'];
  const ck = (t) => camChain(t, { cx: 600, cy: 680, z: 1.25 }, [
    [t06 - .3, 3.4, { z: 1.3, cx: 660 }, sineIO],
    [t07 - .5, 2.8, { cx: 2900, cy: 520, z: 1.1 }, sineIO],          // along the aquifer to the building (a calm truck, ~48 px/frame peak)
    [t07 + 2.3, 2.6, { cx: 2960, z: 1.12 }, sineIO],
    [tHeat - .75, 2.1, { cx: 3260, cy: 960, z: .95 }, sineIO],       // tilt down the well
    [t08 - 1.0, 2.6, { cx: 4250, cy: 480, z: 1.85 }, sineIO],        // up and over to the town
    [t09 + .05, 2.7, { cx: 2880, cy: 650, z: 1.05 }, sineIO],        // back to the building
    [t10 - .2, 1.2, { cx: 2580, cy: 640, z: 1.3 }, quartIO],
    [t11 - .2, 1.2, { cx: 2880, cy: 640, z: 1.3 }, quartIO],
    [t12 - .2, 1.2, { cx: 3180, cy: 640, z: 1.3 }, quartIO],
    [t12 + 1.2, 2.6, { z: 1.34 }, sineIO],
  ]);
  cam06 = (t) => { const c = ck(t); return { x: c.cx - 960 + K.drift(t, 5, 3), y: c.cy - 540 + K.drift(t, 3, 6), z: c.z, fx: 960, fy: 540 }; };
  // the S13 window the section shrinks into: the dawn point of the leitbild Earth (computed below)
  let winS13 = null;
  const shrink = (ctx, u, dA, dB, t) => {
    const e = sineIO(clamp(u)), [wx, wy, ww, wh] = winS13(t), k = Math.exp(lerp(0, LN(ww / W), e)), cx = lerp(W / 2, wx + ww / 2, e), cy = lerp(H / 2, wy + wh / 2, e);
    dB(ctx);
    ctx.save(); ctx.globalAlpha = 1 - smooth(span(u, .45, .95)); ctx.beginPath(); ctx.roundRect(cx - W / 2 * k, cy - H / 2 * k, W * k, H * k, 18 * e); ctx.clip(); ctx.transform(k, 0, 0, k, cx - W / 2 * k, cy - H / 2 * k); dA(ctx); ctx.restore();
    if (e > .3) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; K.halo(ctx, cx, cy, 160 * (1 - .5 * e), .6 * Math.sin(Math.PI * span(e, .3, 1)), GOLD.base, GOLD.core); ctx.restore(); }
  };
  const S06 = { id: 'S.06', pre: .14,
    out: { k: 'fn', lead: .5, dur: 1.4, fn: shrink },
    draw(ctx, t) {
      const cam = cam06(t), S = (d, x, y) => K.viewPt(cam, d, x, y);
      const level = lerp(.18, .86, sineIO(span(t, tGW - .2, tComing + .9))), recharge = span(t, tGW - .4, tGW + .3) * (1 - span(t, t07 + .3, t07 + 1.2));
      const sun = span(t, tSun - .2, tSun + .5), wind = span(t, tWind - .15, tWind + .9), heat = span(t, tHeat - .1, tEarth + .5);
      const crowd = span(t, tWant - .5, tWant + .9), xray = span(t, tBuilding - .2, tBuilding + .5);
      const tLit = [t10, t11, tLine], lit = tLit.map((t0, i) => span(t, t0 - .1, t0 + .4) * (1 - .55 * span(t, (tLit[i + 1] ?? 1e9) - .3, (tLit[i + 1] ?? 1e9) + .2)));
      const qFlash = QBUB.reduce((m, [r0], i) => { const ta = tAnswer - .2 + i * .1 + 1.15; return Math.max(m, 1 - clamp(Math.abs(t - ta) * 5)); }, 0);
      const sc0 = tBuilding - .1, sc1 = tStands + .4, scan = t > sc0 && t < sc1 ? span(t, sc0, sc1) : -1;
      const reveal = t <= sc0 ? -1e9 : t >= sc1 ? 1e9 : lerp(GY - BLD[2] - 22, GY + 220, scan), tRev = lerp(sc0, sc1, (SY + SH - (GY - BLD[2] - 22)) / (BLD[2] + 22 + 220));
      const flash = STONES.map((_, i) => Math.sin(Math.PI * span(t, tRev + i * .12, tRev + i * .12 + .6)));
      section(ctx, t, cam, { level, recharge, sun, wind, heat, crowd, xray, scan, reveal, flash, lit, solar: sun, q: qFlash,
        world: (c2) => {
          // S.07 the questions of a whole planet fly in from the sky into the building's slits
          QBUB.forEach(([r0, r1, r2, r3], i) => { const ta = tAnswer - .2 + i * .1, u = span(t, ta, ta + 1.2); if (u <= 0 || u >= 1) return;
            const x0 = 1950 + r0 * 2000, y0 = -80 - r1 * 120, x1 = BLD[0] + 120 + r2 * (BLD[1] - BLD[0] - 240), y1 = GY - BLD[2] * (.74 - Math.floor(r3 * 3) * .24), e = expoIn(u) * .3 + sineIO(u) * .7;
            const x = lerp(x0, x1, e) + 90 * Math.sin(Math.PI * e) * (r3 - .5), y = lerp(y0, y1, e) - 40 * Math.sin(Math.PI * e);
            Q.chatBubble(c2, x, y, 1.4 * (1 - .7 * span(u, .7, 1)), clamp(u * 5), { col: mixHex(P.cream, CYAN.core, .25) }); });
          // the sun's beam onto the roof (S.07 SUN)
          const beam = sun * (1 - span(t, t08 - .7, t08 - .1)); if (beam > 0) { const s0 = K.viewPt(cam, .35, ...SUNP), p0 = [(s0[0] - 960) / cam.z + 960 + cam.x, (s0[1] - 540) / cam.z + 540 + cam.y]; c2.save(); c2.globalCompositeOperation = 'lighter'; c2.fillStyle = K.lin(c2, p0[0], p0[1], (BLD[0] + BLD[1]) / 2, GY - BLD[2], [[0, rgba(GOLD.lit, .3 * beam)], [1, rgba(GOLD.lit, .08 * beam)]]);
            c2.beginPath(); c2.moveTo(p0[0] - 18, p0[1]); c2.lineTo(p0[0] + 18, p0[1]); c2.lineTo(BLD[1] - 60, GY - BLD[2] - 20); c2.lineTo(BLD[0] + 60, GY - BLD[2] - 20); c2.closePath(); c2.fill(); c2.restore(); }
          // the stones' emblems (S.10–S.12)
          STONES.forEach(([x], i) => { if (t < tRev) return; const tE = [t10, t11, tLine][i]; emblem(c2, i, x, SY, t, span(t, tE - .05, tE + .45), i === 2 ? span(t, tYes - .05, tYes + .35) : 0); });
        } });
      // labels (screen space, pinned to the world)
      const p1 = S(1, 700, GY + 120), gwU = span(t, tGW - .1, tGW + .4) * (1 - span(t, t07 - .1, t07 + .4));
      lab(ctx, 'PUNJAB · 2050', 960, 128, span(t, tPunjab - .1, tPunjab + .4) * (1 - span(t, t07 - .1, t07 + .4)), { size: 30, col: GOLD.lit, spacing: .3 });
      if (gwU > 0) { const wt = lerp(AQ[1] - 18, AQ[0] + 22, level), pw = S(1, 700, wt); Q.backing(ctx, pw[0], pw[1] - 52, 440, 56, gwU); lab(ctx, 'GROUNDWATER', pw[0], pw[1] - 40, gwU, { size: 30, col: SEA.core });
        const au = span(t, tComing - .2, tComing + .4); if (au > 0) { ctx.save(); ctx.globalAlpha *= au; ctx.fillStyle = GOLD.lit; const ax = pw[0] + 190, ay = pw[1] - 52 - 10 * Math.sin(t * 3); ctx.beginPath(); ctx.moveTo(ax - 14, ay + 6); ctx.lineTo(ax, ay - 14); ctx.lineTo(ax + 14, ay + 6); ctx.closePath(); ctx.fill(); ctx.fillRect(ax - 4, ay + 4, 8, 20); ctx.restore(); } }
      const sp = S(.35, SUNP[0], SUNP[1]), tp = S(1, TURB[0][0], GY - TURB[0][1]), hp = S(1, WELL + 30, GY + 640);
      const outHeat = 1 - span(t, t08 - .5, t08);
      lab(ctx, 'SUN', sp[0], sp[1] + 110, span(t, tSun - .05, tSun + .4) * (1 - span(t, tHeat - .3, tHeat + .1)), { size: 32, col: GOLD.lit });
      lab(ctx, 'WIND', tp[0], tp[1] - 40, span(t, tWind - .05, tWind + .4) * (1 - span(t, tHeat - .3, tHeat + .1)), { size: 32, col: P.cream });
      if (heat > 0) { Q.backing(ctx, hp[0], hp[1] - 12, 560, 60, heat * outHeat); lab(ctx, 'HEAT OF THE EARTH', hp[0], hp[1], span(t, tHeat + .05, tHeat + .5) * outHeat, { size: 32, col: AMBER.lit }); }
      // S.10–S.12 the stones' names
      STONES.forEach(([x, name], i) => { const tE = [t10, t11, tLine][i], u = span(t, tE + .05, tE + .5); if (u <= 0) return; const p = S(1, x, SY + SH + 50); lab(ctx, name, p[0], p[1], u, { size: 30, col: i === lit.indexOf(Math.max(...lit)) ? GOLD.lit : P.cream }); });
    } };

  // ================================================================ S13 THE LEITBILD · KERNSATZ · THE NEEDLE · SUBSCRIBE · THE END PICTURE
  const a13 = t13 - .8, tAI = at('A.I.', 'S.13'), t14 = R['S.14'], tFast = at('how fast', 'S.14'), t15 = R['S.15'], tDir = at('direction', 'S.15'), tOurs = at('ours', 'S.15');
  const t16 = R['S.16'], tFirst = at('first', 'S.16'), t17 = R['S.17'], tChan = at('channel', 'S.17'), tLiving = at('living Earth', 'S.17'), t18 = R['S.18'], t19 = R['S.19'], tSub = at('subscribe', 'S.19');
  const t20 = R['S.20'], t21 = R['S.21'], t22 = R['S.22'], tPin = at('pinned', 'S.22'), t23 = R['S.23'], tBeach = at('beach', 'S.23'), tGuard = at('guarded', 'S.23'), tTurtle = at('turtle', 'S.23'), tAshore = at('ashore', 'S.23'), tNest = at('nest', 'S.23');
  const EO13 = { ...EOat(t13), N: 1100, slot: 8 };
  // the Earth's place: the leitbild → small, right of centre (subscribe) → upper right over the sea (the end)
  const Eat = (t) => { const k1 = quartIO(span(t, t17 - .25, t17 + 1.9)), k2 = sineIO(span(t, t23 - .35, t23 + 2.6));
    const cx = lerp(lerp(LEIT.cx, 1210, k1), 1390, k2), cy = lerp(lerp(LEIT.cy, 470, k1), 470, k2), R0 = Math.exp(lerp(lerp(LN(LEIT.R), LN(270), k1), LN(380), k2)); return { cx, cy, R: R0 }; };
  // the leitbild camera (S.13–S.16): a slow drift, then in to you for the needle; later the hill sinks away
  const cam13 = (t) => { const c = camChain(t, { x: 0, y: 0, z: 1.0 }, [[a13, 1.6, { z: 1.0 }, sineIO], [t15 - .35, 1.7, { x: -230, y: 190, z: 1.45 }, quartIO], [t16 + 1.0, 1.5, { x: -60, y: 40, z: 1.08 }, sineIO]]);
    const zin = 1 + .22 * (1 - sineIO(span(t, a13, a13 + 1.7)));   // the shrink lands with the camera still close in: it settles back
    return { x: c.x + K.drift(t, 6, 1), y: c.y + K.drift(t, 3, 3), z: c.z * zin }; };
  const ringU = (t) => span(t, tAI - .2, tAI + 1.2) * (1 - span(t, tChan - .3, tChan + .8));
  const ringSp = (t) => .06 + .5 * sineIO(span(t, tFast - .5, tFast + .5)) - .52 * sineIO(span(t, t15 - .2, tOurs)) + .45 * sineIO(span(t, tFirst + .5, tFirst + 1.4));
  // ring phase = ∫ speed dt (so slowing down never jumps the dots back)
  const ringPh = (() => { const tab = []; let ph = 0; const t0 = a13 - 1, dt = 1 / 60; for (let tt = t0; tt <= t17 + 2; tt += dt) { tab.push(ph); ph += ringSp(tt) * dt; } return (t) => { const i = (t - t0) / dt; if (i <= 0) return 0; if (i >= tab.length - 1) return tab[tab.length - 1]; const j = Math.floor(i); return lerp(tab[j], tab[j + 1], i - j); }; })();
  const needleTh = (t, aim) => { const idle = -1.9 + .45 * Math.sin(t * 1.1) + .2 * Math.sin(t * 2.7), sw = span(t, tOurs - .5, tOurs + .5); return lerp(idle, aim, back(sw)); };
  winS13 = (t) => { const c = cam13(t), e = Eat(t), p = Q.globePt(e.cx, e.cy, e.R, t, EO13, 41, -104), q = K.viewPt(c, .55, p[0], p[1]); return [q[0] - 180, q[1] - 101, 360, 202]; };
  const S13 = { id: 'S.13', pre: .8,
    draw(ctx, t) {
      const c = cam13(t), E = Eat(t), V = (d, fn) => K.view(ctx, c, d, fn), sinkHill = expoIn(span(t, t17 - .3, t17 + 1.3)), end = span(t, t23 - .35, t23 + 2.6);
      // sky, stars (they drift as the camera pulls back and later sinks)
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#070a26'], [.55, '#0c1850'], [1, '#14246a']]); ctx.fillRect(-W, -H, W * 3, H * 3);
      V(.15, () => { ctx.save(); ctx.translate(0, 70 * quartIO(span(t, t17 - .25, t17 + 1.9)) - 90 * sineIO(end)); K.stars(ctx, 102, 170, t, [-200, -200, W + 300, H + 100], .9); ctx.restore(); });
      // the Earth (+ the machine's cyan ring until the channel's gold ring takes over)
      V(.55, () => {
        ctx.fillStyle = K.rad(ctx, E.cx - 200, E.cy - 120, E.R * 1.6, [[0, rgba('#2a4fb0', .35)], [1, rgba('#2a4fb0', 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, E.cx - E.R * .62, E.cy - E.R * .5, E.R * 1.25, [[0, rgba('#e9c97e', .2)], [.5, rgba('#e9c97e', .07)], [1, rgba('#e9c97e', 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
        const ru = ringU(t), green = .25 + .65 * sineIO(span(t, tLiving - .4, tLiving + 1.2));
        K.earth(ctx, E.cx, E.cy, E.R, t, { ...EO13, green, clouds: .75, ring: ru, ringR: 1.16, ringRy: .25, ringRot: -.16, ringSpeed: 0, ringPh: ringPh(t) });
        // S.16 the shimmer on the lit limb when the gold track arrives
        const sh = Math.sin(Math.PI * span(t, tFirst + .55, tFirst + 1.4)); if (sh > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.lit, .55 * sh); ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(E.cx, E.cy, E.R * 1.01, Math.PI * .85, Math.PI * 1.45); ctx.stroke(); ctx.restore(); }
        // S.17 the rim lifts off as the channel's gold ring
        const gr = span(t, tChan - .2, tChan + 1.2);
        if (gr > 0) { const rr = E.R * lerp(1.0, 1.24, expoOut(gr)), pulse = span(t, t18 + .1, t18 + 1.1), click = span(t, tSub + .05, tSub + .8), fade = 1 - span(t, t23 - .5, t23 + .4);
          const sw = -Math.PI / 2 + Math.PI * 2 * Math.min(.9999, sineIO(gr)), ga = clamp(gr * 2) * fade;   // (napi: an exact 2π arc from -π/2 draws nothing)
          ctx.save(); ctx.globalCompositeOperation = 'lighter';
          for (const [lw, al] of [[E.R * .09, .1], [E.R * .03, .26]]) { ctx.strokeStyle = rgba(GOLD.base, al * ga); ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(E.cx, E.cy, rr, -Math.PI / 2, sw); ctx.stroke(); }
          ctx.restore();
          ctx.strokeStyle = rgba(GOLD.lit, .95 * ga); ctx.lineWidth = Math.max(3, E.R * .012); ctx.beginPath(); ctx.arc(E.cx, E.cy, rr, -Math.PI / 2, sw); ctx.stroke();
          for (const [p0, w0] of [[pulse, 3], [click, 5]]) if (p0 > 0 && p0 < 1) { ctx.strokeStyle = rgba(GOLD.lit, .6 * (1 - p0) * fade); ctx.lineWidth = w0; ctx.beginPath(); ctx.arc(E.cx, E.cy, rr * (1 + .3 * expoOut(p0)), 0, 7); ctx.stroke(); } }
      });
      // the hill and you (S.13–S.16); the hill sinks away as the camera pulls back (S.17)
      if (sinkHill < 1) V(1, () => {
        ctx.save(); ctx.translate(-260 * sinkHill, 520 * sinkHill);
        const [hx, hy] = K.hill(ctx, t, { x: LEIT.hill[0], y: LEIT.hill[1], rim: 1 });
        const raise = sineIO(span(t, tDir - .3, tDir + .5)), arm = [lerp(.2, 1.95, raise), lerp(.1, 2.05, raise)];
        const hands = K.du(ctx, hx, hy + 2, 112, { pose: raise > .5 ? 'stand' : 'look', dir: 1, light: -1, back: .75, look: lerp(.8, .45, raise), armR: raise > 0 ? arm : undefined });
        // the gold needle in your raised hand: it swings onto the living Earth (ours) and locks on "first"
        const nu = span(t, tDir - .05, tDir + .45);
        if (nu > 0 && hands && hands.R) {
          const [px, py] = hands.R, eS = K.viewPt(c, .55, E.cx, E.cy), z1 = c.z, aimX = (eS[0] - 960) / z1 + 960 + c.x, aimY = (eS[1] - 540) / z1 + 540 + c.y, aim = Math.atan2(aimY - py, aimX - px);
          const th = needleTh(t, aim), lock = span(t, tFirst - .05, tFirst + .35), L = 150 * (.4 + .6 * expoOut(nu));
          if (nu < 1) K.halo(ctx, px, py, 80, .7 * (1 - nu), GOLD.base, GOLD.core);
          // the gold track from the tip to the Earth, after the lock
          const tk = span(t, tFirst + .05, tFirst + .75);
          if (tk > 0) { const x0 = px + Math.cos(aim) * (L + 12), y0 = py + Math.sin(aim) * (L + 12), dE = Math.hypot(aimX - x0, aimY - y0) - E.R * Math.pow(c.z, .55) / z1 * 1.02, x1 = x0 + Math.cos(aim) * dE * sineIO(tk), y1 = y0 + Math.sin(aim) * dE * sineIO(tk);
            ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .85 * (1 - span(t, t17 - .3, t17 + .4))); ctx.lineWidth = 3; ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore(); }
          ctx.save(); ctx.translate(px, py); ctx.scale(.62, .62); needle(ctx, 0, 0, L / .62, th, { a: clamp(nu * 2), lock, glow: 1 + 1.4 * Math.sin(Math.PI * lock) }); ctx.restore();
          if (lock > 0 && lock < 1) K.halo(ctx, px, py, 140, .6 * Math.sin(Math.PI * lock), GOLD.base, GOLD.core);
          const lp = [px + 70, py - 100];   // above the needle, in the dark sky (clear of the limb)
          lab(ctx, 'DIRECTION', lp[0], lp[1], span(t, tDir + .05, tDir + .5) * (1 - span(t, t17 - .5, t17 - .1)), { size: 26, col: GOLD.lit, spacing: .24 });
        }
        ctx.restore();
      });
      // S.14 HOW FAST (as at the Kernsatz 3.16)
      lab(ctx, 'HOW FAST', 560, 610, span(t, tFast - .15, tFast + .3) * (1 - span(t, t15 - .45, t15 - .05)), { size: 36, col: CYAN.body, spacing: .3 });
      // S.17–S.19 the channel: THE GOOD TAKEOFF · SUBSCRIBE (left of the Earth); S.20–S.22 the quiet strip and the pin
      const sOut = sineIO(span(t, t20 - .45, t20 + .25)), sIn = span(t, tChan - .05, tChan + .6);
      if (sIn > 0 && sOut < 1) { ctx.save(); ctx.translate(0, -110 * sOut); ctx.globalAlpha *= 1 - sOut;
        caps(ctx, 'THE GOOD TAKEOFF', 560, 430, sIn, { size: 40, col: GOLD.lit, align: 'center', spacing: .26 });
        const pk = span(t, tChan + .3, tChan + .9), click = span(t, tSub - .05, tSub + .25), on = click > .5;
        if (pk > 0) { const pw = 330, ph = 78, sc = (1 - .08 * Math.sin(Math.PI * click)) * lerp(.8, 1, expoOut(pk)); ctx.save(); ctx.translate(560, 520); ctx.scale(sc, sc); ctx.globalAlpha *= clamp(pk * 2);
          if (on) K.halo(ctx, 0, 0, 260, .35 * span(t, tSub, tSub + .4) * (1 - .6 * span(t, tSub + .8, tSub + 2)), GOLD.base, GOLD.core);
          ctx.fillStyle = on ? GOLD.lit : rgba(GOLD.base, .18); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(-pw / 2, -ph / 2, pw, ph, ph / 2); ctx.fill(); ctx.stroke();
          K.T(ctx, on ? 'SUBSCRIBED' : 'SUBSCRIBE', 0, ph * .17, { size: 30, weight: 700, col: on ? '#1b1a33' : GOLD.lit, align: 'center', spacing: .2 }); ctx.restore(); }
        ctx.restore(); }
      const cIn = span(t, t20 + .1, t20 + .75), cOut = expoIn(span(t, t23 - .5, t23 + .2));
      if (cIn > 0 && cOut < 1) { ctx.save(); ctx.translate(0, 90 * (1 - expoOut(cIn)) - 60 * cOut); ctx.globalAlpha *= clamp(cIn * 2) * (1 - cOut); making(ctx, t, { t20, t21, t22, tPin }); ctx.restore(); }
      // S.23 → END the night beach rises under the Earth
      if (end > 0) {
        const crawl = span(t, tTurtle - .55, tNest + .25), x = lerp(900, 1230, sineIO(crawl)), y = lerp(790, 850, sineIO(crawl)), dig = span(t, tNest, tNest + 1.2);
        const turtle = { x0: 900, y0: 790, x, y, s: lerp(.74, .86, sineIO(crawl)), ph: crawl < 1 ? t * 3.2 : t * 2.2, a: span(t, tTurtle - .8, tTurtle - .2), tilt: -.04 * (1 - crawl), dig, wet: 1 - span(t, tAshore - .3, tAshore + .9) };
        const eS = K.viewPt(c, .55, E.cx, E.cy);
        beach(ctx, t, { dy: 700 * (1 - sineIO(end)), E: { cx: eS[0], R: E.R * eS[2] }, guard: span(t, tGuard - 1.2, tGuard + .9), stakes: span(t, tGuard, tGuard + .8), turtle });
      }
    } };
  // the quiet strip (S.20–S.22): three small frames sketch → flat → final, then a pin drops on it
  function making(ctx, t, k) {
    const x0 = 170, y = 450, fw = 210, fh = 118, gap = 30, mx = x0 + (3 * fw + 2 * gap) / 2;
    caps(ctx, 'HOW FILMS LIKE THIS ARE MADE', mx, y - 46, 1, { size: 26, col: P.cream, align: 'center', spacing: .2 });
    for (let i = 0; i < 3; i++) {
      const u = span(t, k.t20 + .25 + i * .22, k.t20 + .75 + i * .22); if (u <= 0) continue; const x = x0 + i * (fw + gap), e = expoOut(u);
      ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(0, 16 * (1 - e));
      ctx.fillStyle = i === 0 ? '#e9e2cc' : i === 1 ? '#2a3a80' : '#0c1850'; ctx.beginPath(); ctx.roundRect(x, y, fw, fh, 6); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, fw, fh, 6); ctx.clip();
      const ex = x + fw * .7, ey = y + fh * .7, er = fh * .55;
      if (i === 0) { ctx.strokeStyle = rgba('#3a3560', .8); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(ex, ey, er, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y + fh * .86); ctx.quadraticCurveTo(x + fw * .25, y + fh * .74, x + fw * .45, y + fh); ctx.stroke(); }
      if (i === 1) { ctx.fillStyle = '#3d6fd8'; ctx.beginPath(); ctx.arc(ex, ey, er, 0, 7); ctx.fill(); ctx.fillStyle = '#7fae49'; ctx.beginPath(); ctx.arc(ex - er * .25, ey - er * .1, er * .45, 0, 7); ctx.fill(); ctx.fillStyle = '#0a1035'; ctx.beginPath(); ctx.moveTo(x, y + fh); ctx.quadraticCurveTo(x + fw * .2, y + fh * .72, x + fw * .45, y + fh); ctx.fill(); }
      if (i === 2) { K.earth(ctx, ex, ey, er, t, { ...EO13, N: 96, slot: 9, green: .9, glow: .8 }); ctx.fillStyle = '#05071a'; ctx.beginPath(); ctx.moveTo(x, y + fh); ctx.quadraticCurveTo(x + fw * .2, y + fh * .72, x + fw * .45, y + fh); ctx.fill(); ctx.fillStyle = P.coat; ctx.fillRect(x + fw * .18, y + fh * .7, 3, 7); }
      ctx.restore(); ctx.strokeStyle = rgba(P.cream, .3); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, fw, fh, 6); ctx.stroke();
      if (i < 2) { ctx.fillStyle = rgba(GOLD.lit, .8); const ax = x + fw + gap / 2, ay = y + fh / 2; ctx.beginPath(); ctx.moveTo(ax - 6, ay - 7); ctx.lineTo(ax + 6, ay); ctx.lineTo(ax - 6, ay + 7); ctx.closePath(); ctx.fill(); }
      ctx.restore();
    }
    lab(ctx, 'SOON', mx, y + fh + 64, span(t, k.t21 + .1, k.t21 + .6) * (1 - span(t, k.tPin - .5, k.tPin - .2)), { size: 30, col: GOLD.lit, spacing: .3 });
    const pu = span(t, k.t22 - .1, k.t22 + .5); if (pu > 0) {   // the pin drops onto the strip; the waitlist card under it
      const py = lerp(y - 160, y - 8, expoOut(clamp(pu * 1.3))), px = x0 + 3 * fw + 2 * gap - 18;
      ctx.save(); ctx.globalAlpha *= clamp(pu * 3); ctx.fillStyle = rgba('#05081a', .4); ctx.beginPath(); ctx.ellipse(px + 4, y + 4, 12, 4, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = GOLD.shade; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py - 26); ctx.stroke(); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(px, py - 32, 13, 0, 7); ctx.fill(); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(px - 4, py - 36, 4, 0, 7); ctx.fill(); ctx.restore();
      const wu = span(t, k.tPin - .15, k.tPin + .35); lab(ctx, 'WAITLIST · PINNED COMMENT', mx, y + fh + 64, wu, { size: 28, col: P.cream, spacing: .2 });
    }
  }

  return [S01, S02, S05, S06, S13];
}
