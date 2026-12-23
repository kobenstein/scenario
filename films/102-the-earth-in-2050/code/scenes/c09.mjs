// Film 102 · c09 ACT 7: THE DATES (7.01–7.26 + C2).
// S701 '7.01' (HARD CUT at mid-roll 3: the gold ring round the Earth stays, the Earth inside it becomes a turtle's shell) THE NIGHT BEACH
//      from above: the camera pulls back from the shell, a green sea turtle swims to the surf and crawls up the sand (GREEN SEA TURTLE) ·
//      7.02 the IUCN scale EX … LC, the marker on EN: ENDANGERED · 7.03 the marker slides to LC: LEAST CONCERN · 7.04 a cyan machine disc
//      drifts in over the beach and is struck out · 7.05 people with lanterns walk the dune and fence the nests: GUARDED BEACHES ·
//      7.06 the camera pans out to sea: a trawler's net, its gold escape hatch opens, a small turtle slips out: NEW NETS
//                                                                   carrier: PULL (the beach shrinks into the first card on a rail) →
// S707 '7.07' THE VALLEY of today, the quiet building; the beach card on a rail above it clones into four cards, the dates stamp on them
//      (2027 · 2030 · 2035 · 2040) · 7.08 2027 lights, twelve months fill · 7.09 an A–G label slides out of the card to the building, the
//      marker runs A → G, a fridge with the same sticker: EU RATING FOR DATA CENTERS · 7.10 THE GOOD VERSION brackets the later cards; THE
//      RULE rises from the town and is signed: NO CLEAN POWER, NO CONNECTION · 7.11 the rule flies into the 2030 card, a spark drops to the
//      building and 2050 opens round it as a circle of light (solar roof, turbines, closed loop) · 7.12 its own clean block docks: OWN
//      CLEAN POWER · 7.13–7.16 2035, 2040: the circle widens over the valley; a chart: WORLD EMISSIONS VS 2025 −45 % · −69 % · 7.17 the
//      circle snaps shut, the bars go dashed: NOT ON TRACK · 7.18 a thermometer to ≈ 2.8 °C (TODAY'S POLICIES · BY 2100) · 7.19 the camera
//      pushes to your porch, the door opens, you step out · 7.20 YES: pylons rise on the hills, a wind turbine near the houses, the new
//      line carries light into the town                              carrier: PORTAL into a lit window of the town →
// S721 '7.21' THE TOWN MEETING: a data centre rolls up beside the town on the hall's screen; you stand up: 2 QUESTIONS · 1 WHERE DOES ITS
//      POWER COME FROM? the 24 hours fill · 7.22 2 HOW DOES IT COOL? · 7.23 BILL · AIR · RIVER, a gold tick on each word · 7.24 GUILT, struck
//                                                                   carrier: PORTAL into the hall's screen →
// S725 '7.25' your phone: one tiny question bubble beside the huge cyan disc of ALL OF A.I.: NOT THE PROBLEM · the name card HANNAH
//      RITCHIE · DATA SCIENTIST · OUR WORLD IN DATA                  carrier: the name card becomes the clip's FRAME (clipIn) →
// C2   CLIP C2 Ritchie (footage in a frame, else the quote card plate)        carrier: PULL back into the hall's screen →
// S726 '7.26' THE HALL again: the camera moves from the screen down to the council table: the audience's gold arrows press on the
//      PERMIT, it is signed and sealed                              carrier: IRIS out of the gold seal (c10 S.01: the Earth fills it) →
import * as K from '../lib/f102_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
import { clipShot, clipFull, clipIn } from './clips102.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, back, big, caps, capsW, GOLD, CYAN, AMBER, INK, STEEL, LEAF, SEA, NIGHT, PAPER, mixHex, prng } = K;
const { lab } = K;
const frac = (v) => v - Math.floor(v);
const LN = Math.log;
// a camera chain whose zoom moves in log space (a pull-back from 4× to 1× reads as one even move)
function camChain(t, v0, keys) {
  const v = { ...v0 };
  for (const [t0, d, v1, ease] of keys) { const k = (ease || quartIO)(span(t, t0, t0 + d)); if (k <= 0) continue; for (const key in v1) v[key] = key === 'z' ? Math.exp(lerp(LN(v[key]), LN(v1[key]), k)) : lerp(v[key], v1[key], k); }
  return v;
}

// ======================================================================= THE NIGHT BEACH from above (S701; live inside the first card of S707)
const SURF = (x, t) => 640 + 12 * Math.sin(x * .0042 + 1) + 6 * Math.sin(x * .011 + .4) + 7 * Math.sin(t * .55 + x * .0016);
const DUNE = (x) => 236 + 30 * Math.sin(x * .0036 + .5) + 12 * Math.sin(x * .012 + 2);
const NESTS = [[420, 344], [700, 376], [1236, 352], [1530, 326]];
// guards: from [x0, y0] they walk to [x1, y1] beside a nest; the lantern hangs on the sea side
const GUARDS = [[[-160, 300], [470, 330]], [[-300, 380], [760, 400]], [[2080, 300], [1180, 360]], [[2240, 280], [1584, 320]], [[1040, 60], [1006, 372]]];
const BEACH_R = prng(711), GRASS = Array.from({ length: 130 }, () => { const x = -300 + BEACH_R() * 2520; return [x, DUNE(x) - 16 - BEACH_R() * 150, 7 + BEACH_R() * 10, BEACH_R() * 6.28]; });
const RIPPLE = Array.from({ length: 90 }, () => [-300 + BEACH_R() * 2520, 250 + BEACH_R() * 340, 18 + BEACH_R() * 40, BEACH_R()]);
const GLINT = Array.from({ length: 70 }, () => [BEACH_R(), BEACH_R(), 8 + BEACH_R() * 26, BEACH_R() * 6.28]);
function makeBeach(k) {
  const { a, tSurf, tArr, NH, tGuard, t706, tChg, tNets } = k;
  // the turtle: swims to the surf, then crawls up the sand in NH heaves (never stops: speed .2 … 1.8 of the mean)
  const turtleAt = (t) => {
    if (t < tSurf) { const e = sineIO(span(t, a + .2, tSurf)); return { x: lerp(960, 958, e), y: lerp(930, 652, e), dir: -Math.PI / 2, ph: 2.6 * (t - a), water: 1 }; }
    const u = span(t, tSurf, tArr), e = u - .8 * Math.sin(2 * Math.PI * u * NH) / (2 * Math.PI * NH), dig = Math.max(0, t - tArr);   // after arrival she digs: the flippers keep moving
    return { x: lerp(958, 930, e) + 3 * Math.sin(u * 9), y: lerp(652, 418, e) + 2 * Math.sin(dig * 1.3), dir: Math.atan2(-234, -28) + .06 * Math.sin(2 * Math.PI * u * NH) + .04 * Math.sin(dig * .9), ph: 2.6 * (tSurf - a) + 2 * Math.PI * NH * u + 1.4 * dig, water: 0 };
  };
  const guardAt = (i, t) => {
    const [[x0, y0], [x1, y1]] = GUARDS[i], t0 = tGuard - .55 + i * .16, d = 1.9, u = span(t, t0, t0 + d), e = sineIO(u);
    const x = lerp(x0, x1, e), y = lerp(y0, y1, e), walk = Math.atan2(y1 - y0, x1 - x0), face = lerp(walk, Math.PI / 2 + (x1 < 960 ? -.25 : .25), sineIO(span(t, t0 + d - .5, t0 + d + .4)));
    return { x, y, hd: face, ph: Math.hypot(x1 - x0, y1 - y0) * e / 16, arr: t0 + d, u };
  };
  const boatAt = (t) => [1060 - 6 * (t - t706), 1040];
  function draw(ctx, t, c, o = {}) {
    ctx.save(); ctx.translate(960, 540); ctx.scale(c.z, c.z); ctx.translate(-c.cx, -c.cy);
    const x0 = c.cx - 960 / c.z - 30, x1 = c.cx + 960 / c.z + 30, y0 = c.cy - 540 / c.z - 30, y1 = c.cy + 540 / c.z + 30, z = c.z;
    // sand (cool night sand, wind ripples)
    ctx.fillStyle = K.lin(ctx, 0, 180, 0, 700, [[0, '#2b2746'], [.55, '#3b3450'], [1, '#4a4054']]); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    ctx.strokeStyle = rgba('#8c84a8', .09); ctx.lineWidth = 2 / Math.min(z, 2);
    for (const [rx, ry, rl, rp] of RIPPLE) { if (rx < x0 - 60 || rx > x1 + 60 || ry < y0 || ry > y1) continue; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.quadraticCurveTo(rx + rl / 2, ry - 5 - 3 * rp, rx + rl, ry); ctx.stroke(); }
    // dunes with grass (top)
    ctx.fillStyle = K.lin(ctx, 0, 60, 0, 280, [[0, '#0f1834'], [1, '#1a2340']]); ctx.beginPath(); ctx.moveTo(x0, y0); for (let x = Math.floor(x0 / 30) * 30; x <= x1 + 30; x += 30) ctx.lineTo(x, DUNE(x)); ctx.lineTo(x1 + 30, y0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(LEAF.shade, .55); ctx.lineCap = 'round';
    for (const [gx, gy, gs, gp] of GRASS) { if (gx < x0 - 20 || gx > x1 + 20 || gy < y0 - 20 || gy > y1) continue; const sw = .25 * Math.sin(t * .9 + gp); ctx.lineWidth = 2.2; ctx.beginPath(); for (let j = -2; j <= 2; j++) { const q = -Math.PI / 2 + j * .32 + sw; ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(q) * gs, gy + Math.sin(q) * gs); } ctx.stroke(); }
    // nests: a square of four stakes with tape (they appear as the guard reaches them)
    NESTS.forEach(([nx, ny], i) => {
      const g = guardAt(i, t), u = span(t, g.arr - .35, g.arr + .35); if (u <= 0) return;
      ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = rgba('#5a5068', .55); ctx.beginPath(); ctx.ellipse(nx, ny, 22, 18, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]); ctx.strokeRect(nx - 28, ny - 28, 56 * sineIO(u), 56 * sineIO(u)); ctx.setLineDash([]);
      ctx.fillStyle = '#c9b98c'; for (const [sx, sy] of [[-28, -28], [28, -28], [28, 28], [-28, 28]]) { ctx.beginPath(); ctx.arc(nx + sx, ny + sy, 3.2, 0, 7); ctx.fill(); }
      ctx.restore();
    });
    // the turtle's track on the sand (two rows of flipper marks), from the surf to the turtle
    const tu = turtleAt(t);
    if (t > tSurf) {
      const n = Math.floor(Math.hypot(tu.x - 958, tu.y - 652) / 13); ctx.strokeStyle = rgba('#231f3a', .75); ctx.lineWidth = 3;
      for (let i = 1; i < n; i++) { const q = i / Math.max(1, n), x = lerp(958, tu.x, q), y = lerp(652, tu.y, q) + 40; if (y > SURF(x, t) - 6 || y < tu.y + 70) continue; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + sd * 30, y); ctx.lineTo(x + sd * 40, y + 6); ctx.stroke(); } }
    }
    // wet sand, the swash, the sea
    const xs = []; for (let x = Math.floor(x0 / 24) * 24; x <= x1 + 24; x += 24) xs.push(x);
    ctx.fillStyle = rgba('#232848', .8); ctx.beginPath(); xs.forEach((x, i) => { const y = SURF(x, t) - 60 - 6 * Math.sin(x * .01); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); for (let i = xs.length - 1; i >= 0; i--) ctx.lineTo(xs[i], SURF(xs[i], t) + 2); ctx.closePath(); ctx.fill();
    const sea = () => { ctx.beginPath(); xs.forEach((x, i) => { const y = SURF(x, t); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.lineTo(xs[xs.length - 1], y1 + 40); ctx.lineTo(xs[0], y1 + 40); ctx.closePath(); };
    sea(); ctx.fillStyle = K.lin(ctx, 0, 620, 0, 1200, [[0, '#17387c'], [.35, '#0e2a6a'], [1, '#071848']]); ctx.fill();
    // the turtle in the water (under the surface: ripples and glints run over it)
    if (tu.water) { ctx.save(); ctx.globalAlpha *= .9; Q.turtle(ctx, tu.x, tu.y, .75, tu.ph, { speed: 1, dir: tu.dir }); ctx.restore();
      ctx.save(); sea(); ctx.clip(); ctx.fillStyle = rgba('#103074', .22); ctx.fillRect(tu.x - 120, tu.y - 140, 240, 280); ctx.restore();
      ctx.strokeStyle = rgba('#cfe0ff', .22); ctx.lineWidth = 2.5; for (let j = 0; j < 3; j++) { const ph = frac(t * .7 + j / 3), rr = 70 + 90 * ph; ctx.globalAlpha = .9 * (1 - ph); ctx.beginPath(); ctx.ellipse(tu.x, tu.y + 30, rr * .8, rr, 0, .3, Math.PI - .3); ctx.stroke(); } ctx.globalAlpha = 1; }
    // incoming wave lines, foam, the moon's path of glints
    ctx.save(); sea(); ctx.clip();
    for (let j = 0; j < 6; j++) { const ph = frac(t * .07 + j / 6), off = 40 + 560 * (1 - ph); ctx.strokeStyle = rgba('#a9c4ff', .16 * Math.sin(Math.PI * ph)); ctx.lineWidth = 2.5; ctx.beginPath(); xs.forEach((x, i) => { const y = SURF(x, t) + off + 8 * Math.sin(x * .02 + j); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); }
    ctx.globalCompositeOperation = 'lighter';
    for (const [gu, gv, gl, gp] of GLINT) { const y = 700 + gv * 520, x = 600 + (gu - .5) * (80 + (y - 640) * .5); const al = Math.max(0, Math.sin(t * 2.3 + gp)) ** 2; if (al < .05) continue; ctx.fillStyle = rgba('#fff1cc', .45 * al); ctx.fillRect(x - gl / 2, y, gl, 2.2); }
    ctx.restore();
    ctx.strokeStyle = rgba('#eef2ff', .75); ctx.lineWidth = 3.2; ctx.beginPath(); xs.forEach((x, i) => { const y = SURF(x, t); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke();
    const sw = Math.sin(t * .55); ctx.strokeStyle = rgba('#eef2ff', .28); ctx.lineWidth = 6; ctx.beginPath(); xs.forEach((x, i) => { const y = SURF(x, t) + 22 + 10 * sw + 5 * Math.sin(x * .013); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke();
    // the turtle on the sand
    if (!tu.water) Q.turtle(ctx, tu.x, tu.y, .75, tu.ph, { speed: 1, dir: tu.dir });
    if (o.ring > 0) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, o.ring); ctx.lineWidth = 5 / z; ctx.shadowColor = rgba(GOLD.base, .9 * o.ring); ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(tu.x, tu.y, 348 / 4.4, 0, 7); ctx.stroke(); ctx.restore(); }
    // the guards with their lanterns
    for (let i = 0; i < GUARDS.length; i++) {
      const g = guardAt(i, t); if (g.u <= 0) continue;
      const lx = g.x + Math.cos(g.hd + Math.PI / 2) * 24, ly = g.y + Math.sin(g.hd + Math.PI / 2) * 24 + 1.5 * Math.sin(t * 2 + i);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, lx, ly, 150, [[0, rgba(AMBER.base, .3)], [.5, rgba(AMBER.base, .1)], [1, rgba(AMBER.base, 0)]]); ctx.fillRect(lx - 150, ly - 150, 300, 300); ctx.restore();
      ctx.save(); ctx.translate(g.x, g.y); ctx.rotate(g.hd); const st = g.u < 1 ? Math.sin(g.ph) * 8 : 0;
      ctx.fillStyle = '#0d1130'; ctx.beginPath(); ctx.ellipse(st, -8, 8, 4.5, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(-st, 8, 8, 4.5, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#262c60'; ctx.beginPath(); ctx.ellipse(0, 0, 11, 21, 0, 0, 7); ctx.fill(); ctx.fillStyle = rgba(AMBER.lit, .35); ctx.beginPath(); ctx.ellipse(0, 6, 9, 14, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#141838'; ctx.beginPath(); ctx.arc(1, 0, 9.5, 0, 7); ctx.fill(); ctx.restore();
      K.halo(ctx, lx, ly, 34, .7, AMBER.base, AMBER.core); ctx.fillStyle = AMBER.core; ctx.beginPath(); ctx.arc(lx, ly, 4.5, 0, 7); ctx.fill();
    }
    // the trawler and its net (7.06): the gold escape hatch opens, a small turtle slips out
    const [bx, by] = boatAt(t);
    if (bx < x1 + 200) {
      const mx = bx + 120, my = by + 12, nw = 380, nh = nw * .42, hatch = sineIO(span(t, tChg - .1, tChg + .5));
      const hx = mx + nw * .62, hy = my - nh * (1 - .62 * .7) / 2 + Math.sin(t * 1.4 + .62 * 6) * 6 * .62;
      const su = span(t, tChg + .15, tNets + .2), so = span(t, tNets + .2, tNets + 1.6);
      const sx = so > 0 ? lerp(hx, hx - 90, sineIO(so)) : lerp(mx + 300, hx, sineIO(su)), sy = so > 0 ? lerp(hy - 6, hy - 170, sineIO(so)) : lerp(my + 4, hy - 6, sineIO(su));
      Q.turtle(ctx, sx, sy, .26, t * 3, { speed: 1, dir: so > 0 ? Math.atan2(-164, -90) : Math.atan2(hy - my - 10, hx - mx - 300) });
      ctx.strokeStyle = rgba('#cfd8ff', .35); ctx.lineWidth = 1.6; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(bx + 66, by + sd * 14); ctx.lineTo(mx, my + sd * nh / 2); ctx.stroke(); }
      Q.netTED(ctx, mx, my, nw, t, { hatch });
      if (hatch > 0) K.halo(ctx, hx, hy, 60, .45 * hatch, GOLD.base, GOLD.core);
      ctx.strokeStyle = rgba('#dfe8ff', .3); ctx.lineWidth = 2.5; for (let j = 0; j < 4; j++) { const ph = frac(t * .5 + j / 4), L = 40 + 160 * ph; ctx.globalAlpha = .9 * (1 - ph); ctx.beginPath(); ctx.moveTo(bx + 70 + L, by - 18 - L * .35); ctx.lineTo(bx + 70, by); ctx.lineTo(bx + 70 + L, by + 18 + L * .35); ctx.stroke(); } ctx.globalAlpha = 1;
      ctx.fillStyle = '#1b2250'; ctx.beginPath(); ctx.moveTo(bx - 82, by); ctx.quadraticCurveTo(bx - 50, by - 27, bx + 10, by - 27); ctx.lineTo(bx + 70, by - 22); ctx.lineTo(bx + 70, by + 22); ctx.lineTo(bx + 10, by + 27); ctx.quadraticCurveTo(bx - 50, by + 27, bx - 82, by); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = rgba(P.cream, .35); ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = '#2c3574'; ctx.fillRect(bx - 8, by - 14, 36, 28);
      K.halo(ctx, bx + 52, by, 40, .5, AMBER.base, AMBER.core); ctx.fillStyle = '#eef2ff'; ctx.beginPath(); ctx.arc(bx - 34, by, 3.5, 0, 7); ctx.fill();
    }
    ctx.restore();
  }
  return { turtleAt, guardAt, boatAt, draw };
}

// ======================================================================= the rail of dated cards over the valley (S707)
export const BC = [234, 150, 192, 108];            // the beach card (16:9): the window S701 shrinks into
const CW = 164, CH = 92, RY = 204, YC = [[640, '2027'], [880, '2030'], [1120, '2035'], [1360, '2040']];
// a lit window of the town (house 3 of the valley, plane depth 1): the portal into the town meeting
const HW = (() => { const [x, y, w] = K.VAL.houses[2], h = w * .62; return [x - w * .2, y - h * .62, w * .22, h * .3]; })();
// the town meeting hall (S721, S726): rows of people from behind, a screen and a council table at the front; you stand in row 2
const SCR = [560, 150, 800, 330], SCR169 = [960 - 330 * 16 / 18, 150, 330 * 16 / 9, 330], YOU = [2, 3];
function seat(ctx, x, y, sc, tone) { ctx.fillStyle = '#2a3366'; ctx.beginPath(); ctx.ellipse(x, y + 40 * sc, 52 * sc, 50 * sc, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = mixHex('#3a4378', '#5a6290', tone); ctx.beginPath(); ctx.arc(x, y - 22 * sc, 24 * sc, 0, 7); ctx.fill(); }
function hall(ctx, t, o = {}) {
  ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#141a46'], [1, '#0a0f2e']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = rgba('#1a2152', .7); for (let i = 0; i < 9; i++) ctx.fillRect(80 + i * 220, 60, 120, 560);
  const [sx, sy, sw, sh] = SCR; ctx.fillStyle = '#16204e'; ctx.fillRect(sx, sy, sw, sh);
  if (o.screen) { ctx.save(); ctx.beginPath(); ctx.rect(sx, sy, sw, sh); ctx.clip(); o.screen(ctx); ctx.restore(); }
  ctx.strokeStyle = rgba(P.cream, .22); ctx.lineWidth = 3; ctx.strokeRect(sx, sy, sw, sh);
  K.halo(ctx, 960, 300, 640, .2 + .04 * Math.sin(t * 1.3), '#6f86d8', '#cfe0f4');
  // the council table at the front (a long table, three seated members, a lamp)
  ctx.fillStyle = '#231f4c'; ctx.beginPath(); ctx.roundRect(640, 556, 640, 22, 6); ctx.fill(); ctx.fillStyle = '#1a1840'; ctx.fillRect(660, 578, 600, 48);
  for (const [mx, tone] of [[760, .3], [1160, .6]]) { ctx.fillStyle = mixHex('#3a4378', '#5a6290', tone); ctx.beginPath(); ctx.arc(mx, 512, 20, 0, 7); ctx.fill(); ctx.fillStyle = '#2a3366'; ctx.beginPath(); ctx.ellipse(mx, 560, 40, 34, 0, Math.PI, 0); ctx.fill(); }
  K.halo(ctx, 1240, 540, 90, .4, AMBER.base, AMBER.core);
  if (o.table) o.table(ctx);
  const r = prng(17);
  for (let row = 0; row < 4; row++) {
    const y = 680 + row * 90, n = 9 + row, sc = .8 + row * .16;
    for (let i = 0; i < n; i++) { const x = 960 + (i - (n - 1) / 2) * 150 * sc + (r() - .5) * 20; if (row === YOU[0] && i === YOU[1]) { if (o.you) o.you(ctx, x, y, sc); continue; } seat(ctx, x, y, sc, r()); }
    if (o.after) o.after(ctx, row);
  }
}
// the hall screen's 16:9 clip window: the plate / footage of C2 lives there in S726
function clipMini(ctx, t, Tm) {
  const [x, y, w, h] = SCR169; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.translate(x, y); ctx.scale(w / W, h / H); clipFull(ctx, t, Tm, 'C2'); ctx.restore();
}

export default async function c09(Tm, R) {
  const at = (ph, row, d = .5) => { try { return Tm.G(ph, 0, R[row] - .05); } catch { return R[row] + d; } };
  const MR3 = (() => { try { return Tm.MR(3); } catch { return R['7.01'] - 1.5; } })();

  // ================================================================ S701 THE NIGHT BEACH (7.01–7.06)
  const a701 = MR3, tGreen = at('green', '7.01'), t702 = R['7.02'], tEnd = at('endangered', '7.02'), t703 = R['7.03'], tLeast = at('least', '7.03'),
    t704 = R['7.04'], tMach = at('machine', '7.04'), tDid = at('did that', '7.04'), t705 = R['7.05'], tGuard = at('guarded', '7.05'),
    t706 = R['7.06'], tChg = at('changed', '7.06'), tNets = at('nets', '7.06');
  const tSurf = t702 + 2.2, tArr = t706 + 1.8;
  const BW = makeBeach({ a: a701, tSurf, tArr, NH: 9, tGuard, t706, tChg, tNets });
  const cam701 = (t) => {
    const tu = BW.turtleAt(t), k1 = sineIO(span(t, a701 + .6, a701 + 4.25));
    let z = Math.exp(lerp(LN(4.4 * (1 - .015 * span(t, a701, a701 + .6))), LN(1.3), k1)), cy = lerp(tu.y + 40 / 4.4, 720, k1);
    return camChain(t, { z, cx: 960, cy }, [[t702 + .9, 3.0, { z: 1.06, cy: 600 }, sineIO], [t704 + 1.0, 2.2, { z: 1.0, cy: 470 }, sineIO], [t706 - .3, 2.0, { z: 1.1, cx: 1200, cy: 830 }, quartIO], [t706 + 1.8, 6, { z: 1.13, cx: 1190 }, sineIO]]);
  };
  const S701 = { id: '7.01', pre: (Rr) => Rr['7.01'] - MR3,
    out: { k: 'pull', lead: .4, dur: 1.3, ease: sineIO, fadeFrom: .5, fadeTo: .95, radius: 8, win: BC },
    draw(ctx, t) {
      const c = cam701(t);
      BW.draw(ctx, t, c, { ring: 1 - span(t, a701 + 1.2, a701 + 2.6) });
      // GREEN SEA TURTLE (under the shell while the camera pulls back)
      lab(ctx, 'GREEN SEA TURTLE', 960, 812, span(t, tGreen - .1, tGreen + .4) * (1 - span(t, t703 + .2, t703 + .7)), { size: 30, col: LEAF.lit });
      // 7.02 / 7.03 the IUCN scale: EN → LC
      const su = span(t, t702 - .15, t702 + .55) * (1 - span(t, t704 - .25, t704 + .2)), pos = lerp(3, 6, quartIO(span(t, tLeast - .2, tLeast + .75)));
      if (su > 0) {
        ctx.save(); ctx.translate(0, -30 * (1 - expoOut(su))); Q.statusScale(ctx, 560, 196, 800, pos, su); ctx.restore();
        const cw = 800 / 7, en = span(t, tEnd - .1, tEnd + .4) * (1 - span(t, tLeast - .3, tLeast)), lc = span(t, tLeast + .25, tLeast + .75);
        caps(ctx, 'ENDANGERED', 560 + 3.5 * cw, 272, en * su, { size: 26, col: P.cream, align: 'center', spacing: .18 });
        lab(ctx, 'LEAST CONCERN', 560 + 6.5 * cw - 40, 272, lc * su, { size: 28 });
      }
      // 7.04 a machine disc drifts in over the beach and is struck out
      const mu = span(t, tMach - .35, tMach + .35), mo = span(t, tDid + .45, tDid + 1.4);
      if (mu > 0 && mo < 1) {
        const mx = 1480 + 520 * expoIn(mo), my = lerp(250, 330, expoOut(mu));
        K.machine(ctx, mx, my, 62, t, { a: clamp(mu * 2) * (1 - .6 * span(t, tDid, tDid + .4)) * (1 - mo), think: .6 });
        ctx.save(); ctx.globalAlpha *= 1 - mo; Q.strike(ctx, mx - 92, my + 70, mx + 92, my - 70, span(t, tDid - .05, tDid + .3), { lw: 9 }); ctx.restore();
      }
      // 7.05 GUARDED BEACHES · 7.06 NEW NETS (at the hatch)
      lab(ctx, 'GUARDED BEACHES', 960, 150, span(t, tGuard - .05, tGuard + .45) * (1 - span(t, t706 - .1, t706 + .3)), { size: 30, col: AMBER.lit });
      const [bx, by] = BW.boatAt(t), hx = bx + 120 + 380 * .62, hy = by + 12 - 160 * .34, hs = [960 + (hx - c.cx) * c.z, 540 + (hy - c.cy) * c.z];
      lab(ctx, 'NEW NETS', hs[0], hs[1] - 120, span(t, tChg - .05, tChg + .45) * (1 - span(t, tNets + 1.0, tNets + 1.4)), { size: 30 });
    } };

  // ================================================================ S707 THE VALLEY: DECISIONS WITH DATES (7.07–7.20)
  const a707 = R['7.07'] - .4, tQuiet = at('quiet building', '7.07'), tDec = at('decisions', '7.07'), tDates = at('dates', '7.07'),
    t708 = R['7.08'], tNext = at('next twelve', '7.08'), tMonths = at('months', '7.08'),
    t709 = R['7.09'], tGrade = at('grading', '7.09'), tAG = at('from A to', '7.09'), tLike = at('like refrigerators', '7.09'),
    t710 = R['7.10'], tGood = at('good version', '7.10'), tCities = at('cities', '7.10'), tRule = at('rule', '7.10'), tNoClean = at('no clean', '7.10'), tNoConn = at('no connection', '7.10'),
    t711 = R['7.11'], tOwn = at('own clean power', '7.12'), t713 = R['7.13'], t714 = R['7.14'], tHalved = at('halved', '7.14'),
    t715 = R['7.15'], tThirds = at('thirds', '7.16'), tNot = at('not on track', '7.17'), tTrack = at('track', '7.17'),
    t718 = R['7.18'], tThree = at('three degrees', '7.18'), t719 = R['7.19'], tYou = at('you', '7.19', 2), t720 = R['7.20'], tYes = at('yes', '7.20'),
    tLine = at('power line', '7.20'), tTurb = at('wind turbine', '7.20'), tSee = at('see', '7.20');
  const tAct = [t708, t711, t713, t715];
  const cam707 = (t) => Q.chain(t, { z: 1.0, fx: 960, fy: 540, x: 0, y: 0 }, [
    [a707, 9, { z: 1.035, fx: 1180 }, sineIO],
    [t709 - .3, 1.8, { z: 1.12, fx: 1300, fy: 560 }, quartIO],
    [t710 + .1, 1.8, { z: 1.1, fx: 820, fy: 600 }, quartIO],
    [t711 - .4, 1.5, { z: 1.0, fx: 960, fy: 540 }, quartIO],
    [t713, 9, { z: 1.03 }, sineIO],
    [t719 - .1, 2.4, { z: 1.3, fx: 330, fy: 780 }, quartIO],
    [t720 + .2, 2.4, { z: 1.24, fx: 520, fy: 720 }, sineIO],
  ]);
  const BLD = [1380, 668];                                     // the building's centre (plane .9): 2050 opens round it
  const irisR = (t) => { let r = 0; [[t711, 470], [t713, 1000], [t715, 2400]].forEach(([t0, r1]) => { r = lerp(r, r1, expoOut(span(t, t0 + .3, t0 + 1.8))); }); return r * (1 - expoIn(span(t, tNot + .05, tTrack + .1))); };
  const valleyO = (t, today) => {
    const door = sineIO(span(t, t719 + .5, t719 + 1.3)), wk = span(t, tYou - .9, tYou + .35);
    const you = door > .3 ? { x: lerp(318, 470, sineIO(wk)), y: 860, h: 150, walk: wk > 0 && wk < 1 ? wk * 9 : undefined, pose: wk >= 1 ? 'look' : 'stand', dir: 1, look: lerp(.2, .55, span(t, tTurb, tTurb + 1)), a: clamp((door - .3) * 3) } : null;
    return { cam: cam707(t), today, air: today ? .55 : 1, river: today ? .9 : 1, loop: 1, heat: today ? 0 : 1, turbines: 1, door, you };
  };
  const PYL = [[700, 112], [960, 120], [1220, 112]];                 // new pylons on the mid hills (plane .55): x, height
  const hill55 = (x) => 548 + 22 * Math.sin(x * .004 + .4) + 10 * Math.sin(x * .013 + 2);
  const S707 = { id: '7.07', pre: .4,
    out: { k: 'portal', lead: .45, dur: 1.45, ease: sineIO, fadeFrom: .15, fadeTo: .5, radius: 2, win: (t) => K.viewRect(cam707(t), 1, ...HW) },
    draw(ctx, t) {
      const cam = cam707(t), V = (d, fn) => K.view(ctx, cam, d, fn), S = (d, x, y) => K.viewPt(cam, d, x, y);
      // the valley of today; 2050 opens in a circle round the building (each dated card drops a spark into it)
      const ir = irisR(t), bc = S(.9, ...BLD);
      K.valley(ctx, t, valleyO(t, 1));
      if (ir > 1) {
        ctx.save(); ctx.beginPath(); ctx.arc(bc[0], bc[1], ir, 0, 7); ctx.clip(); K.valley(ctx, t, valleyO(t, 0)); ctx.restore();
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [lw, al] of [[34, .1], [10, .3], [3, .9]]) { ctx.strokeStyle = rgba(GOLD.lit, al); ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(bc[0], bc[1], ir, 0, 7); ctx.stroke(); } ctx.restore();
      }
      // 7.07 the quiet building (a thin pin up from its roof)
      const pinU = span(t, tQuiet - .1, tQuiet + .6) * (1 - span(t, tDec - .5, tDec));
      if (pinU > 0) V(.9, () => { const x = 1380, y0 = 626; ctx.strokeStyle = rgba(P.cream, .7 * pinU); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 - 90 * sineIO(pinU)); ctx.stroke(); ctx.fillStyle = rgba(P.cream, pinU); ctx.beginPath(); ctx.arc(x, y0 - 90 * sineIO(pinU), 5, 0, 7); ctx.fill(); });
      // the rail of dated cards (screen space; leaves upward at 7.19). Drawn early: the A–G label and THE RULE pass in front of it
      const railOut = expoIn(span(t, t719 - .1, t719 + .7));
      if (railOut < 1) { ctx.save(); ctx.translate(0, -300 * railOut); rail(ctx, t); ctx.restore(); }
      // 7.09 the A–G label slides out of the 2027 card to the building; a fridge wears the same sticker
      const agIn = span(t, t709 - .15, t709 + .8), agOut = span(t, t710 - .25, t710 + .35);
      if (agIn > 0 && agOut < 1) {
        const cp = [YC[0][0], RY], e = expoOut(agIn), hl = lerp(-1.2, 7.4, span(t, tAG - .25, tAG + 1.5));
        const ip = S(.9, 1150, 352), s9 = lerp(.12, .48 * ip[2], e) * (1 - .9 * expoIn(agOut));
        Q.labelAG(ctx, lerp(cp[0] - 30, ip[0], e), lerp(cp[1] - 20, ip[1], e), s9, span(t, tGrade - .3, tGrade + .7) * (1 - agOut), { hl });
        V(.9, () => {
          const fu = span(t, tLike - .25, tLike + .4) * (1 - agOut);
          if (fu > 0) { ctx.save(); ctx.globalAlpha *= clamp(fu * 2); ctx.translate(0, 30 * (1 - expoOut(fu))); fridge(ctx, 1468, 512, 1); ctx.restore(); }
          caps(ctx, 'EU RATING FOR DATA CENTERS', 1290, 580, span(t, tGrade + .2, tGrade + .7) * (1 - agOut), { size: 22, col: P.cream, align: 'center', spacing: .16 });
          const lk = span(t, tGrade + .2, tGrade + .8) * (1 - agOut); if (lk > 0) { ctx.strokeStyle = rgba(P.cream, .45 * lk); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1254, 594); ctx.lineTo(1254, 628); ctx.stroke(); }
        });
      }
      // 7.10 THE RULE rises from the town and is signed; it flies into the 2030 card at 7.11
      const ru = span(t, tCities - .3, tCities + .7), rFly = span(t, t711 - .55, t711 - .05);
      if (ru > 0 && rFly < 1) {
        const p0 = S(1, 800, 500), p1 = [YC[1][0], RY], e = sineIO(rFly), px = lerp(p0[0], p1[0], e), py = lerp(p0[1] + (1 - expoOut(ru)) * 260, p1[1], e), sc = lerp(Math.pow(cam.z, 1), CH / 270, e);
        ctx.save(); ctx.translate(px, py); ctx.scale(sc, sc);
        Q.paper(ctx, 0, 0, t, { w: 210, h: 270, title: 'THE RULE', titleSize: 22, lines: Math.round(5 * sineIO(span(t, tRule - .2, tRule + .5))), sign: span(t, tRule + .35, tNoClean + .2), glow: .6 * ru * (1 - e), a: clamp(ru * 2) });
        ctx.restore();
        const cu = (1 - span(t, t711 - .7, t711 - .35));
        V(1, () => { lab(ctx, 'NO CLEAN POWER,', 930, 380, span(t, tNoClean - .1, tNoClean + .4) * cu, { size: 30, col: P.cream, align: 'left' }); lab(ctx, 'NO CONNECTION', 930, 424, span(t, tNoConn - .1, tNoConn + .4) * cu, { size: 30, align: 'left' }); });
      }
      // 7.12 its own clean power docks beside it
      const cbU = span(t, tOwn - .6, tOwn + .3) * (1 - span(t, tNot, tTrack + .1));
      if (cbU > 0) V(.9, () => { Q.cleanBlock(ctx, lerp(2200, 1790, expoOut(cbU)), 708, .72, t, { a: clamp(cbU * 2) }); lab(ctx, 'OWN CLEAN POWER', 1520, 560, span(t, tOwn - .05, tOwn + .45) * (1 - span(t, t713 - .3, t713 + .1)), { size: 28 }); });
      // 7.20 YES: pylons rise on the hills, a turbine near the houses; the new line carries light into the town
      const yesU = span(t, tYes - .1, tYes + .4);
      const pyl = PYL.map(([x, h], i) => { const u = expoOut(span(t, tLine - .35 + i * .16, tLine + .45 + i * .16)); return { u, base: S(.55, x, hill55(x) + 6), top: S(.55, x, hill55(x) + 6 - h * u), h, x }; });
      if (pyl[0].u > 0) {
        V(.55, () => pyl.forEach((p) => { if (p.u <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(p.x - 80, 0, 160, hill55(p.x) + 8); ctx.clip(); Q.pylon(ctx, p.x, hill55(p.x) + 6 + p.h * (1 - p.u), p.h, { col: '#c9cfe6', a: .95 }); ctx.restore(); }));
        const tips = pyl.map((p) => S(.55, p.x - p.h * .28, hill55(p.x) + 6 - p.h * .8)), wu = span(t, tLine + .3, tLine + 1.4), glow = span(t, tSee - .4, tSee + .8);
        const town = S(1, 830, 776);
        for (let i = 0; i < tips.length - 1; i++) Q.wire(ctx, tips[i + 1], tips[i], clamp(wu * 3 - i), { sag: 12, col: rgba('#c9cfe6', .85), glow: glow });
        Q.wire(ctx, tips[0], town, clamp(wu * 3 - 2), { sag: 30, col: rgba('#c9cfe6', .85), glow });
        if (glow > 0) { const q = clamp(span(t, tSee - .2, tSee + 1.0)), pts = [tips[2], tips[1], tips[0], town], seg = Math.min(2, Math.floor(q * 3)), qq = q * 3 - seg, a0 = pts[seg], b0 = pts[seg + 1]; const x = lerp(a0[0], b0[0], qq), y = lerp(a0[1], b0[1], qq) + (seg === 2 ? 30 : 12) * 4 * qq * (1 - qq); K.halo(ctx, x, y, 40, .8 * (1 - span(t, tSee + .9, tSee + 1.2)), GOLD.base, GOLD.core); }
      }
      const tuU = expoOut(span(t, tTurb - .4, tTurb + .6));
      if (tuU > 0) V(.9, () => { ctx.save(); ctx.beginPath(); ctx.rect(860, 0, 300, 728); ctx.clip(); K.turbine(ctx, 1010, 728 + 300 * (1 - tuU), 300, t, { ph: 1.1, col: '#e9e0cf', spin: .2 + 1.0 * span(t, tTurb + .4, tTurb + 2) }); ctx.restore(); });
      if (yesU > 0) { const hp = S(1.3, 470, 700); Q.tick(ctx, hp[0] + 58, hp[1] - 64, 46, span(t, tYes - .05, tYes + .35)); lab(ctx, 'YES', hp[0] + 120, hp[1] - 50, yesU * (1 - span(t, tSee + .6, tSee + 1.0)), { size: 40, align: 'left' }); }
      // the spark from each dated card into the building (2030, 2035, 2040)
      for (let i = 1; i < 4; i++) { const s0 = tAct[i] - .05, u = span(t, s0, s0 + .4); if (u <= 0 || u >= 1) continue; const e = expoIn(u), c0 = [YC[i][0], RY + CH / 2], x = lerp(c0[0], bc[0], e), y = lerp(c0[1], bc[1], e) - 80 * Math.sin(Math.PI * e);
        K.halo(ctx, x, y, 50, .9, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); }
      // the chart panel (7.14–7.17) → the thermometer (7.18); NOT ON TRACK
      const pIn = expoOut(span(t, t714 - .25, t714 + .55)), pOut = expoIn(span(t, t719 - .15, t719 + .6));
      if (pIn > 0 && pOut < 1) { ctx.save(); ctx.translate(720 * (1 - pIn) + 760 * pOut, 0); panel(ctx, t); ctx.restore(); }
      lab(ctx, 'NOT ON TRACK', 700, 420, span(t, tTrack - .1, tTrack + .4) * (1 - span(t, t719 - .2, t719 + .3)), { size: 38, col: P.cream });
    } };
  function rail(ctx, t) {
    const dead = span(t, tNot, tTrack + .2);
    // the beach card: the turtle's decisions, live
    ctx.save(); ctx.beginPath(); ctx.roundRect(BC[0], BC[1], BC[2], BC[3], 8); ctx.clip(); ctx.translate(BC[0], BC[1]); ctx.scale(BC[2] / W, BC[3] / H); BW.draw(ctx, t, cam701(t), { ring: 0 }); ctx.restore();
    ctx.strokeStyle = rgba(GOLD.lit, .55 + .3 * span(t, R['7.07'] + 1.4, R['7.07'] + 2.2) * (1 - span(t, tDec + .5, tDec + 1.4))); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(BC[0], BC[1], BC[2], BC[3], 8); ctx.stroke();
    // the rail line, then four cards clone out of the beach card and slide to their dates
    const lu = span(t, tDec - .2, tDec + 1.0); if (lu > 0) { ctx.fillStyle = rgba(P.cream, .22); ctx.fillRect(BC[0] + BC[2], RY - 1, (YC[3][0] - BC[0] - BC[2]) * sineIO(lu), 2); }
    // the good version: a gold bracket over 2030–2040
    const gv = span(t, tGood - .1, tGood + .6) * (1 - dead);
    if (gv > 0) { const xa = YC[1][0] - CW / 2, xb = YC[3][0] + CW / 2, y = RY - CH / 2 - 16; ctx.strokeStyle = rgba(GOLD.lit, .8 * gv); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(xa, y + 8); ctx.lineTo(xa, y); ctx.lineTo(lerp(xa, xb, sineIO(gv)), y); if (gv >= 1) ctx.lineTo(xb, y + 8); ctx.stroke(); lab(ctx, 'THE GOOD VERSION', (xa + xb) / 2, y - 14, gv, { size: 22 }); }
    YC.forEach(([x, yr], i) => {
      const u = span(t, tDec - .2 + i * .12, tDec + .7 + i * .12); if (u <= 0) return;
      const e = expoOut(u), cx = lerp(BC[0] + BC[2] / 2, x, e), s = lerp(.55, 1, e);
      const act = span(t, tAct[i] - .15, tAct[i] + .25), on = act * (1 - dead * (i ? 1 : .6)), lift = -6 * on;
      ctx.save(); ctx.translate(cx, RY + lift); ctx.scale(s, s);
      if (on > 0) K.halo(ctx, 0, 0, 120, .45 * on, GOLD.base, GOLD.core);
      ctx.fillStyle = rgba('#05081a', .4); ctx.beginPath(); ctx.roundRect(-CW / 2 + 6, -CH / 2 + 8, CW, CH, 7); ctx.fill();
      ctx.fillStyle = K.lin(ctx, -CW / 2, -CH / 2, CW / 2, CH / 2, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(-CW / 2, -CH / 2, CW, CH, 7); ctx.fill();
      if (on > 0) { ctx.strokeStyle = rgba(GOLD.base, on); ctx.lineWidth = 4; ctx.stroke(); }
      const st = span(t, tDates - .1 + i * .1, tDates + .3 + i * .1); if (st > 0) { const k = back(st), sz = 46 * lerp(1.5, 1, k); K.T(ctx, yr, 0, 16 * lerp(1.5, 1, k), { size: sz, serif: true, col: PAPER.ink, align: 'center', a: clamp(st * 2) }); }
      ctx.restore();
    });
    // 7.08 the next twelve months fill under 2027
    const mu = span(t, tNext - .2, tNext + .3) * (1 - span(t, t709 - .3, t709 + .2));
    if (mu > 0) { const x0 = YC[0][0] - CW / 2, y = RY + CH / 2 + 14, cw = CW / 12, f = sineIO(span(t, tNext, tMonths + .9));
      ctx.save(); ctx.globalAlpha *= mu; for (let m = 0; m < 12; m++) { ctx.fillStyle = rgba(STEEL.base, .35); ctx.fillRect(x0 + m * cw + 1, y, cw - 2, 10); const k = clamp(f * 12 - m); if (k > 0) { ctx.fillStyle = GOLD.lit; ctx.fillRect(x0 + m * cw + 1, y, (cw - 2) * k, 10); } }
      ctx.restore(); caps(ctx, 'NEXT 12 MONTHS', YC[0][0], y + 40, mu, { size: 18, col: INK.sub, align: 'center', spacing: .16 }); }
  }
  function panel(ctx, t) {
    const x = 1170, y = 266, w = 600, h = 306, dash = t > tTrack - .05, cU = 1 - span(t, t718 - .2, t718 + .3), thU = span(t, t718 - .05, t718 + .6);
    ctx.save(); ctx.fillStyle = rgba(NIGHT.a, .84); ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .16); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    if (cU > 0) {
      ctx.save(); ctx.globalAlpha *= cU; ctx.translate(0, -30 * (1 - cU));
      caps(ctx, 'WORLD EMISSIONS · VS 2025', x + w / 2, y + 40, span(t, t714 - .1, t714 + .4), { size: 20, col: P.cream, align: 'center', spacing: .16 });
      const yb = y + 236, hh = 160;
      Q.vbar(ctx, x + 120, yb, 70, hh, span(t, t714, t714 + .7), { col: STEEL, label: '2025' });
      Q.vbar(ctx, x + 300, yb, 70, hh * .55, span(t, tHalved - .35, tHalved + .45), { col: GOLD, label: '2035', val: '−45 %', valSize: 40, dashed: dash });
      Q.vbar(ctx, x + 480, yb, 70, hh * .31, span(t, tThirds - .35, tThirds + .45), { col: GOLD, label: '2040', val: '−69 %', valSize: 40, dashed: dash });
      ctx.fillStyle = rgba(P.cream, .3); ctx.fillRect(x + 50, yb, w - 100, 2);
      ctx.restore();
    }
    if (thU > 0) {
      ctx.save(); ctx.globalAlpha *= clamp(thU * 2); ctx.translate(0, 30 * (1 - expoOut(thU)));
      Q.thermo(ctx, x + 120, y + 250, 200, .74 * sineIO(span(t, t718 + .2, tThree + .4)), thU, { r: 26, ticks: [[.39, '1.5 °C']] });
      ctx.restore();
      const cu = span(t, tThree - .35, tThree + .35);
      if (cu > 0) { ctx.save(); ctx.globalAlpha *= clamp(cu * 2); Q.count(ctx, 2.8, x + 380, y + 150, 80, cu, { dec: 1, pre: '≈ ', suf: ' °C', warm: .2 }); ctx.restore(); }
      caps(ctx, 'TODAY’S POLICIES', x + 380, y + 206, span(t, tThree, tThree + .5), { size: 22, col: P.cream, align: 'center', spacing: .16 });
      caps(ctx, 'BY 2100', x + 380, y + 240, span(t, tThree + .15, tThree + .65), { size: 20, col: INK.sub, align: 'center', spacing: .16 });
    }
  }
  function fridge(ctx, x, yb, s) {
    const w = 84 * s, h = 168 * s; ctx.fillStyle = K.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, '#f1ece0'], [1, '#c9c2b2']]); ctx.beginPath(); ctx.roundRect(x - w / 2, yb - h, w, h, 8 * s); ctx.fill();
    ctx.fillStyle = rgba('#6e6a72', .6); ctx.fillRect(x - w / 2, yb - h * .64, w, 2 * s); ctx.fillRect(x + w / 2 - 12 * s, yb - h * .9, 4 * s, h * .18); ctx.fillRect(x + w / 2 - 12 * s, yb - h * .55, 4 * s, h * .22);
    for (let i = 0; i < 7; i++) { ctx.fillStyle = mixHex(GOLD.base, STEEL.shade, i / 6); ctx.fillRect(x - w / 2 + 10 * s, yb - h * .48 + i * 7 * s, (16 + i * 3) * s, 5 * s); }
  }

  // ================================================================ S721 THE TOWN MEETING (7.21–7.24)
  const a721 = R['7.21'] - .4, tComes = at('comes', '7.21'), tAsk = at('ask', '7.21'), tQs = at('questions', '7.21'), tWhere = at('where does', '7.21'),
    tHour = at('hour by hour', '7.21'), t722 = R['7.22'], tCool = at('cool', '7.22'), t723 = R['7.23'], tBill = at('bill', '7.23'), tAir = at('air', '7.23'),
    tRiver = at('river', '7.23'), t724 = R['7.24'], tGuilt = at('guilt', '7.24'), t725 = R['7.25'];
  const zHall = (t) => 1 + .09 * sineIO(span(t, a721, t723)) + .02 * sineIO(span(t, t723, t725));
  const standU = (t) => back(span(t, tAsk - .35, tAsk + .45));
  const youHall = (t) => (ctx, x, y, sc) => { const k = standU(t); K.du(ctx, x, lerp(1060, 924, k), 250, { pose: k > .6 ? 'look' : 'stand', view: 'back', dir: 1, light: 1, back: .5, look: .2 + .2 * k }); };
  const S721 = { id: '7.21', pre: .4,
    out: { k: 'portal', lead: .35, dur: 1.4, ease: sineIO, fadeFrom: .12, fadeTo: .45, radius: 4, win: (t) => { const z = zHall(t); return [960 + (SCR[0] - 960) * z, 330 + (SCR[1] - 330) * z, SCR[2] * z, SCR[3] * z]; } },
    draw(ctx, t) {
      ctx.save(); K.zoomAt(ctx, zHall(t), 960, 330);
      hall(ctx, t, { you: youHall(t), screen: (c2) => screen721(c2, t) });
      ctx.restore();
    } };
  function screen721(ctx, t) {
    const [sx, sy, sw, sh] = SCR, cx = sx + sw / 2;
    // A: a data centre rolls up beside the town (it leaves upward when the questions come)
    const qa = expoIn(span(t, tQs - .3, tQs + .3));
    if (qa < 1) {
      ctx.save(); ctx.translate(0, -sh * qa); const gy = sy + 270;
      ctx.fillStyle = rgba('#2a3a80', .5); ctx.fillRect(sx, gy, sw, 2);
      for (const [hx, hw] of [[640, 60], [716, 48], [784, 56]]) K.house(ctx, hx, gy, hw, t, { lit: .9 });
      K.dcIcon(ctx, lerp(sx + sw + 220, 1080, expoOut(span(t, tComes - .3, tComes + .7))), gy, 300, t, { slits: 1 });
      ctx.restore();
    }
    if (qa > 0) {
      const q1 = span(t, tWhere - .15, tWhere + .4), tile = expoIn(span(t, t723 - .35, t723 + .15));
      ctx.save(); ctx.translate(0, -sh * tile);
      lab(ctx, '2 QUESTIONS', cx, sy + 46, span(t, tQs - .1, tQs + .4), { size: 24 });
      caps(ctx, '1 · WHERE DOES ITS POWER COME FROM?', cx, sy + 98, q1, { size: 27, col: P.cream, align: 'center', spacing: .1 });
      Q.strip24(ctx, sx + 80, sy + 122, sw - 160, 54, t, { u: span(t, tHour - .3, tHour + .6), fill: (hh) => .35 + .45 * Math.max(0, Math.sin((hh - 6) / 12 * Math.PI)) + .12 * Math.sin(hh * .9 + 1) });
      caps(ctx, '2 · HOW DOES IT COOL?', cx - 30, sy + 268, span(t, tCool - .5, tCool), { size: 27, col: P.cream, align: 'center', spacing: .1 });
      K.drop(ctx, cx + 210, sy + 258, 15, t, { a: span(t, tCool - .3, tCool + .2) });
      ctx.restore();
      // 7.23 BILL · AIR · RIVER (a tick on each word) · 7.24 GUILT, struck
      if (tile > 0) {
        const g = span(t, t724 - .15, t724 + .4);
        ctx.save(); ctx.translate(0, sh * (1 - expoOut(span(t, t723 - .2, t723 + .5))) - sh * expoIn(g));
        [['BILL', tBill], ['AIR', tAir], ['RIVER', tRiver]].forEach(([s, tw], i) => {
          const x = cx + (i - 1) * 230, y = sy + 150; ctx.save();
          ctx.fillStyle = rgba('#24306a', .9); ctx.beginPath(); ctx.roundRect(x - 95, y - 110, 190, 220, 14); ctx.fill();
          icon723(ctx, i, x, y - 22, t);
          caps(ctx, s, x, y + 82, 1, { size: 24, col: P.cream, align: 'center', spacing: .16 });
          Q.tick(ctx, x + 64, y - 80, 40, span(t, tw - .05, tw + .35));
          ctx.restore();
        });
        ctx.restore();
        const gk = span(t, t724 + .05, t724 + .6);
        if (gk > 0) { ctx.save(); ctx.translate(0, sh * .5 * (1 - expoOut(gk))); big(ctx, [['GUILT', .1]], cx, sy + 200, 96, gk, { align: 'center' }); Q.strike(ctx, cx - 190, sy + 175, cx + 190, sy + 150, span(t, tGuilt + .05, tGuilt + .4), { lw: 10 }); ctx.restore(); }
      }
    }
  }
  function icon723(ctx, i, x, y, t) {
    if (i === 0) { ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(x - 30, y - 40, 60, 78, 5); ctx.fill(); ctx.fillStyle = rgba(PAPER.ink2, .45); for (let j = 0; j < 4; j++) ctx.fillRect(x - 20, y - 26 + j * 14, j === 3 ? 22 : 40, 4); K.T(ctx, '$', x + 12, y + 30, { size: 26, weight: 700, col: PAPER.ink, align: 'center' }); }
    if (i === 1) { ctx.strokeStyle = rgba('#dfe8ff', .9); ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let j = 0; j < 3; j++) { const yy = y - 22 + j * 22, ph = t * 1.6 + j; ctx.beginPath(); ctx.moveTo(x - 44, yy); ctx.bezierCurveTo(x - 20, yy - 12 * Math.sin(ph), x + 10, yy + 12 * Math.sin(ph), x + 38 - j * 10, yy); ctx.stroke(); } }
    if (i === 2) { ctx.fillStyle = K.lin(ctx, 0, y - 20, 0, y + 30, [[0, SEA.lit], [1, SEA.shade]]); ctx.beginPath(); ctx.moveTo(x - 50, y + 34); for (let xx = -50; xx <= 50; xx += 5) ctx.lineTo(x + xx, y - 6 + 9 * Math.sin(xx * .09 + t * 2)); ctx.lineTo(x + 50, y + 34); ctx.closePath(); ctx.fill(); ctx.strokeStyle = rgba(SEA.core, .8); ctx.lineWidth = 3; ctx.beginPath(); for (let xx = -40; xx <= 40; xx += 5) ctx.lineTo(x + xx, y + 12 + 6 * Math.sin(xx * .1 + t * 2.4)); ctx.stroke(); }
  }

  // ================================================================ S725 YOUR QUESTION · ALL OF A.I. · HANNAH RITCHIE (7.25)
  const a725 = R['7.25'] - .4, tChat = at('chatbot', '7.25'), tQuest = at('question', '7.25'), tNotP = at('not the problem', '7.25'), tSays = at('says', '7.25');
  const NC = [960, 770];
  const S725 = { id: '7.25', pre: .2,
    // the name card is the frame the clip C2 opens in (clipIn: footage) or the portal into the quote card
    out: clipIn(Tm, 'C2', { lead: .45, dur: 1.4, radius: 10, win: [NC[0] - 300, NC[1] - 150, 600, 220],
      plate: { k: 'portal', lead: .45, dur: 1.4, ease: sineIO, fadeFrom: .12, fadeTo: .5, radius: 10, win: [NC[0] - 300, NC[1] - 150, 600, 220] } }),
    draw(ctx, t) {
      ctx.save(); K.zoomAt(ctx, 1 + .04 * sineIO(span(t, a725, a725 + 7)), 820, 520);
      K.ground(ctx, t, { glow: [1400, 420, 900, .3], stars: 50, seed: 25 });
      // the whole of A.I.: one big cyan disc
      const du = span(t, a725 + .2, a725 + 1.0);
      K.machine(ctx, 1400, 410, 230 * (.9 + .1 * expoOut(du)), t, { a: clamp(du * 2), think: .5 });
      lab(ctx, 'ALL OF A.I.', 1400, 700, span(t, a725 + .6, a725 + 1.2), { size: 30, col: CYAN.body });
      // you with your phone; one small question floats up
      const hands = K.du(ctx, 360, 900, 300, { pose: 'hold', dir: 1, light: 1, back: .35, look: -.25 });
      const ph = hands && hands.R ? hands.R : [430, 700];
      K.halo(ctx, ph[0] + 6, ph[1] - 10, 70, .5, CYAN.deep, CYAN.core); ctx.fillStyle = '#121a44'; ctx.beginPath(); ctx.roundRect(ph[0] - 10, ph[1] - 34, 30, 52, 6); ctx.fill(); ctx.fillStyle = rgba(CYAN.core, .85); ctx.beginPath(); ctx.roundRect(ph[0] - 6, ph[1] - 29, 22, 40, 4); ctx.fill();
      const bu = span(t, tChat - .3, tChat + .7), bp = expoOut(bu), bx = lerp(ph[0] + 6, 650, bp), by = lerp(ph[1] - 30, 470, bp) - 6 * Math.sin(t * 1.4);
      Q.chatBubble(ctx, bx, by, .8, bu);
      lab(ctx, 'YOUR QUESTION', 650, 560, span(t, tQuest - .1, tQuest + .4), { size: 26, col: P.cream });
      Q.tick(ctx, 740, 452, 44, span(t, tNotP - .05, tNotP + .4));
      lab(ctx, 'NOT THE PROBLEM', 650, 604, span(t, tNotP + .1, tNotP + .6), { size: 28 });
      ctx.restore();
      K.nameC(ctx, 'Hannah Ritchie', 'DATA SCIENTIST · OUR WORLD IN DATA', NC[0], NC[1], span(t, tSays - .15, tSays + .8), { size: 66 });
    } };

  // ================================================================ C2 → back into the hall's screen
  const C2 = clipShot(Tm, R, 'C2', '7.26', { into: [SCR169[0], SCR169[1], SCR169[2]], nextA: R['7.26'] - .4 });   // S726 starts .4 before its row

  // ================================================================ S726 THE PERMIT (7.26)
  const a726 = R['7.26'] - .4, tPress = at('pressure', '7.26'), tPermits = at('permits', '7.26'), tSigned = at('signed', '7.26');
  const PM = [960, 470];                                       // the permit on the council table (hall coordinates)
  const camHall = (t) => Q.chain(t, { z: 1, fx: 960, fy: 330 }, [[a726 + .25, 2.0, { z: 1.5, fx: 960, fy: 500 }, quartIO], [tSigned - .2, 3, { z: 1.62, fy: 486 }, sineIO]]);
  // the gold seal on the permit, in screen space: c10 opens out of it (IRIS: the world of 2050 fills the seal)
  const sealAt = (t) => { const c = camHall(t), z = c.z * (1 + .012 * Math.sin(Math.PI * span(t, tSigned + .3, tSigned + .55))); return [c.fx + (PM[0] + 23 - c.fx) * z, c.fy + (PM[1] + 54 - c.fy) * z, 36 * z]; };
  const S726 = { id: '7.26', pre: .4,
    out: { k: 'iris', lead: .35, dur: 1.35, pushA: .6, rim: GOLD.core, c: (t) => sealAt(t) },
    draw(ctx, t) {
      const c = camHall(t), bump = .012 * Math.sin(Math.PI * span(t, tSigned + .3, tSigned + .55));
      ctx.save(); K.zoomAt(ctx, c.z * (1 + bump), c.fx, c.fy);
      hall(ctx, t, {
        you: (c2, x, y) => K.du(c2, x, 924, 250, { pose: 'look', view: 'back', dir: 1, light: 1, back: .5, look: .3 }),
        screen: (c2) => { clipMini(c2, t, Tm); const dm = sineIO(span(t, a726 + .3, a726 + 1.1)); if (dm > 0) { c2.fillStyle = rgba('#101848', .9 * dm); c2.fillRect(SCR[0], SCR[1], SCR[2], SCR[3]); } lab(c2, 'PERMITS', 960, 318, span(t, tPermits - .15, tPermits + .35), { size: 30 }); },
        table: (c2) => {
          const pu = span(t, a726 + .2, a726 + .9);
          Q.paper(c2, PM[0], PM[1] + 30 * (1 - expoOut(pu)), t, { w: 170, h: 240, title: 'PERMIT', titleSize: 18, lines: 3, sign: span(t, tSigned - .1, tSigned + .45), seal: span(t, tSigned + .25, tSigned + .65), glow: .5 * span(t, tPress, tPress + .6), a: clamp(pu * 2) });
        },
        after: (c2, row) => {   // gold arrows rise from the people toward the permit (pressure), row by row
          if (row !== 3) return; const r = prng(33);
          for (let k = 0; k < 26; k++) { const sx = 300 + r() * 1320, sy = 700 + r() * 260, t0 = tPress - .3 + r() * .7, u = span(t, t0, t0 + .9); if (u <= 0) { r(); continue; } const e = expoOut(u), x = lerp(sx, PM[0] + (r() - .5) * 120, e), y = lerp(sy, PM[1] + 110, e), a = (1 - span(u, .8, 1)) * .9;
            chevron(c2, x, y, Math.atan2(PM[1] + 110 - sy, PM[0] - sx), a); }
        },
      });
      ctx.restore();
    } };
  function chevron(ctx, x, y, q, a) { if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(q); ctx.strokeStyle = rgba(GOLD.lit, a); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.shadowColor = rgba(GOLD.base, .8 * a); ctx.shadowBlur = 10; ctx.beginPath(); ctx.moveTo(-10, -12); ctx.lineTo(4, 0); ctx.lineTo(-10, 12); ctx.stroke(); ctx.restore(); }

  return [S701, S707, S721, S725, C2, S726];
}
