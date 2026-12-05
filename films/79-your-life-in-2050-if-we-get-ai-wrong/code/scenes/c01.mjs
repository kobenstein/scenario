// Film 79 v2 · c01 HOOK (H.01–R.07, LEAD; the quality bar for c02–c10, docs/BRIEF-builders.md).
// Shot 1 'H.01' (H.01–H.16): ONE continuous camera through YOUR STREET 2050 (street50 'empty': intact, nobody, no light), a new picture per
//   sentence: the stamp 2050 + IF WE GET AI WRONG · the pale-ink ghost of v1's "hard life" struck out · the pale residents wiped off · your
//   yellow door · facades catching first light · the corner · low over the asphalt · the ink car and the ink voice wiped off · every window
//   dark · WOW: the push down to the brass alarm clock lying on the centre line · close · rise high · ink cracks wiped off · push to the clock.
// carrier: IRIS out of the clock face → Shot 2 (its amber dot sits where the clock was).
// Shot 2 'R.01' (R.01–R.07): THE STREET AS A PLAN (lights out one by one, ?) · the struck DECLARATION OF WAR · the plan slides onto THE TABLE
//   (STAKE · YOUR STREET), the dot becomes the clock · the clock MORPHS into THE CYLINDER · chambers 1–6 · one bullet · the spin.
// Hand-over to c02 (R.08): the cylinder at CYL01 (screen centre, r 280), rotation cylRot(t, R) (the spin + its idle drift), felt ground.
// Anchors: row ids (s.r('H.12')) and phrases (s.w('wrong')), never seconds.
import * as K from '../lib/f79_kit.mjs';
import * as Y from '../lib/f79_cyl.mjs';
import * as X from '../lib/f79_x2.mjs';
import { street50, look, peopleSpots } from '../lib/f79_street50.mjs';
import { stampYear, HUDXY, YEAR_SIZE } from './hud.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, cam3, aim, camK, project, CARM, AMBER, expoOut, expoIn, quartIO, sineIO } = K;
const PALE = '#b8c4f0', PALEFIG = { base: '#c9d2f4', lit: '#eef2ff', shade: '#8f9ad0', deep: '#6a74a8', hem: .44 };
const CLOCK = { x: 960, y: 1010, s: 1, rot: -1.38 };   // on the FOCUS card (1700): lying on its side on the centre line
const CLOCK_C = [CLOCK.x, CLOCK.y - 52];               // its centre (design coords of card 1700)
// ---------------------------------------------------------------- hand-over to c02
export const CYL01 = { x: W / 2, y: H / 2 - 10, r: 280 };
const SPIN = { turns: 2.5, dur: 1.9, ant: .24 };
export const spinStart = (T, R) => T.G('spins', 0, R['R.07'] - .5);   // the spin lands on the word "spins"
export function cylRot(t, R, T) {   // rotation + angular velocity of the cylinder from R.04 on (idle → the spin on "spins" → idle); c02 calls it too
  const t0 = spinStart(T, R), pre = .03 * (t - R['R.04']);
  if (t < t0 - SPIN.ant) return { a: pre, v: .03 };
  const sp = Y.spin(t, t0, { from: .03 * (t0 - R['R.04']), ...SPIN });
  return { a: sp.a, v: sp.v };
}
// pale ink: a polyline drawn in, then wiped off along a moving edge (dir 1 = left→right)
function wipeClip(ctx, u, dir = 1) { const x = lerp(-60, W + 60, quartIO(u)); ctx.beginPath(); if (dir > 0) ctx.rect(x, -10, W - x + 80, H + 20); else ctx.rect(-80, -10, W - x + 80, H + 20); ctx.clip(); return x; }
function wipeBar(ctx, x, u) { if (u <= 0 || u >= 1) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, x - 70, 0, x + 70, 0, [[0, rgba(PALE, 0)], [.5, rgba('#dfe6ff', .22 * Math.sin(Math.PI * u))], [1, rgba(PALE, 0)]]); ctx.fillRect(x - 70, 0, 140, H); ctx.restore(); }
function strike(ctx, pts, u, w = 7) { if (u <= 0) return; ctx.save(); ctx.strokeStyle = CARM.hot; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.shadowColor = CARM.hot; ctx.shadowBlur = 16; K.strokeIn(ctx, pts, expoOut(u)); ctx.restore(); }

// ================================================================ SHOT 2 body, exported: c02 draws the same table + cylinder for its first frames
// (drawTableCyl(ctx, t, T, R) = this shot at time t; after R.04 + 1.05 it is the felt, the lamp pool and the cylinder at CYL01 turning by cylRot).
const TC = [W / 2, H / 2 + 30], DOT_T = [W / 2 - 120, H / 2 + 30], CLK_R = 46, KZ = CYL01.r / CLK_R;
export function drawTableCyl(ctx, t, T, R) {
      const s = { a: R['R.01'], r: (id) => R[id], w: (ph, nth = 0) => T.G(ph, nth, R['R.01'] - 1.5) };
      const a = s.a, t2 = s.r('R.02'), t3 = s.r('R.03'), t4 = s.r('R.04'), t5 = s.r('R.05'), t6 = s.r('R.06');
      // zoom from the table to the clock (R.04): clock centre DOT_T → CYL01 at KZ×
      const zu = quartIO(span(t, t4 - .35, t4 + 1.05)), k = Math.exp(lerp(0, Math.log(KZ), zu)) * (1 + .03 * sineIO(span(t, a, t4)));
      const cx = lerp(TC[0], DOT_T[0], zu), cy = lerp(TC[1], DOT_T[1], zu), tx = lerp(TC[0], CYL01.x, zu), ty = lerp(TC[1], CYL01.y, zu);
      const m = { k, e: tx - cx * k, f: ty - cy * k }, toScr = (x, y) => [m.e + x * m.k, m.f + y * m.k];
      K.dusk(ctx, t, { glow: [W * .42, H * .4] });
      const felt = expoOut(span(t, t3 - .2, t3 + .9)), slide = quartIO(span(t, t3 - .15, t3 + .95));
      K.zoomed(m, () => {
        if (felt > .01) X.table(ctx, t, { x: TC[0], y: TC[1], felt, players: span(t, t3 + .3, t3 + 1.3) * .8 });
        // the plan: big on the night ground (R.01–R.02), then small on the table as the stake (R.03)
        const lit = 12 * (1 - span(t, a + 1.1, a + 3.4)), q = span(t, s.w('empty') - .05, s.w('empty') + .4) * (1 - span(t, t2 - .2, t2 + .3));
        X.plan(ctx, t, { x: lerp(W / 2, W / 2 + 330, slide), y: lerp(H / 2, TC[1] - 10, slide), s: lerp(.74, .22, slide), u: span(t, a - .5, a + 1.2), lit, q, clock: 0 });
        K.scr(ctx, (c) => K.glowText(c, 'STAKE · YOUR STREET', W / 2 + 330, TC[1] + 150, { size: 24, weight: 600, align: 'center', col: X.INK.sub, spacing: .2, glow: false, a: span(t, t3 + .45, t3 + 1.0) }));
        // R.02: a pale-ink DECLARATION OF WAR drops onto the plan, struck crimson on "declared", wiped off before R.03
        if (t > t2 - .5 && t < t3 + .3) K.scr(ctx, (c) => {
          const d = expoOut(span(t, s.w('war') - .35, s.w('war') + .35)), wU = span(t, s.w('declared') + .45, t3 + .2);
          c.save(); const wx = wipeClip(c, wU, -1); c.translate(W / 2 + 340, lerp(-260, H / 2 - 30, d)); c.rotate(lerp(-.3, -.06, d));
          c.strokeStyle = rgba(PALE, .85); c.lineWidth = 3; c.fillStyle = rgba('#0b1238', .55); c.beginPath(); c.roundRect(-150, -190, 300, 380, 6); c.fill(); c.stroke();
          K.glowText(c, 'DECLARATION', 0, -112, { size: 36, serif: true, align: 'center', col: PALE, glow: false }); K.glowText(c, 'OF WAR', 0, -70, { size: 36, serif: true, align: 'center', col: PALE, glow: false });
          c.lineWidth = 2; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-110, -20 + i * 30); c.lineTo(i === 5 ? 20 : 110, -20 + i * 30); c.stroke(); }
          c.beginPath(); c.moveTo(30, 150); c.bezierCurveTo(60, 120, 80, 170, 110, 140); c.stroke();
          strike(c, [[-170, 150], [170, -150]], span(t, s.w('declared') - .1, s.w('declared') + .35), 8);
          c.restore(); wipeBar(c, wx, wU);
        });
      });
      // the clock: the amber dot leaves the plan for the middle of the table and grows into the brass clock (seen from above)
      const pc = [lerp(W / 2, W / 2 + 330, slide), lerp(H / 2, TC[1] - 10, slide)], mv = quartIO(span(t, t3 + .1, t3 + 1.1));
      const dx = lerp(pc[0], DOT_T[0], mv), dy = lerp(pc[1], DOT_T[1], mv) - 60 * Math.sin(Math.PI * mv), [sx, sy] = toScr(dx, dy);
      const grow = expoOut(span(t, t3 + .7, t4 + .1)), cr = lerp(12 * lerp(.74, .22, slide) / .74 * 1.4, CLK_R, grow) * m.k;
      const mu = span(t, t4 + .15, t4 + 1.35);
      K.scr(ctx, (c) => {
        if (grow < .05) { const g = 1 - grow * 20; c.fillStyle = K.rad(c, sx, sy, cr * 3.5, [[0, rgba(AMBER.core, .8)], [1, rgba(AMBER.body, 0)]]); c.fillRect(sx - cr * 3.5, sy - cr * 3.5, cr * 7, cr * 7); c.fillStyle = rgba('#e3b25c', g); c.beginPath(); c.arc(sx, sy, cr * .8, 0, 7); c.fill(); }
        if (grow > 0) {
          // a cold lamp pool on the felt (the table at night) + R.06 the click: a crimson breath around the loaded chamber
          c.fillStyle = K.rad(c, sx - cr * .6, sy - cr * .8, cr * 4.2, [[0, rgba('#9fb0f0', .12 * grow)], [1, rgba('#9fb0f0', 0)]]); c.fillRect(sx - cr * 5, sy - cr * 5, cr * 10, cr * 10);
          const rot = cylRot(t, R, T), bulletIn = span(t, s.w('bullet') - .2, s.w('bullet') + .35);
          c.save(); c.globalAlpha = Math.min(1, grow * 2.5);
          Y.clockToCyl(c, t, sx, sy, cr, mu, { rot: rot.a, spd: rot.v, loaded: 0, bulletIn, glow: .4 + .6 * span(t, t6, t6 + .6) + .5 * K.bump(t, s.w('bullet') + .15, .6) });
          c.restore();
          // R.05: the six chambers count 1–6, then sink back before the bullet
          const cu = (i) => span(t, s.w('Six') + .05 + i * .14, s.w('Six') + .4 + i * .14) * (1 - span(t, t6 - .35, t6 + .05));
          for (let i = 0; i < 6; i++) { const u = cu(i); if (u <= 0) continue; const [hx, hy, hr] = Y.chamberAt(sx, sy, cr, rot.a, i);
            c.save(); c.beginPath(); c.arc(hx, hy, hr * 1.05, 0, 7); c.clip(); K.glowText(c, String(i + 1), hx, hy + hr * .36 + (1 - expoOut(u)) * hr * 1.6, { size: hr * 1.05, serif: true, align: 'center', col: P.cream, glow: false }); c.restore();
            c.strokeStyle = rgba(AMBER.body, .7 * u); c.lineWidth = 3; c.beginPath(); c.arc(hx, hy, hr * 1.12, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * expoOut(u)); c.stroke(); }
        }
      });
      void t5;
}

export default function c01(T, R) {
  // ================================================================ SHOT 1 · YOUR STREET 2050 (one continuous camera)
  const r = (id) => R[id];
  const camS = (t) => camK(t, [
    [0, cam3({ z: -900, y: -560 })],
    [r('H.03'), cam3({ z: -560, y: -520 })],
    [r('H.05') - .1, cam3({ z: -260, y: -470, x: -60 })],
    [r('H.05') + 1.4, aim(2600, 185, 690, 1.45, W * .36, H * .58)],
    [r('H.07') + .3, cam3({ z: 520, x: -820, y: -60 })],          // H.06 + H.07: ONE slow pull along the facades (the beats are the cold light)
    [r('H.08') + 1.6, cam3({ z: 640, x: -720, y: 40 })],           // H.08: a small descent, low over the asphalt
    [r('H.09') + .8, aim(2600, 470, 960, 1.35, W * .62, H * .8)],  // H.09: the bay at your kerb
    [r('H.10') + .8, aim(2600, 380, 520, 1.45, W * .5, H * .46)],  // H.10: a tilt up to your window
    [r('H.11') + 1.4, cam3({ z: -700, y: -560 })],                 // H.11: back and up, every window dark (the clock stays below frame)
    [r('H.12') - .2, cam3({ z: -660, y: -540 })],
    [r('H.12') + 1.1, aim(1700, CLOCK_C[0], CLOCK_C[1] - 20, 2.3, W / 2, H * .56), 'q'],
    [r('H.13'), aim(1700, CLOCK_C[0], CLOCK_C[1] - 20, 2.7, W / 2, H * .56)],
    [r('H.13') + .9, aim(1700, CLOCK_C[0] - 10, CLOCK_C[1] - 30, 4.0, W / 2, H * .5)],
    [r('H.14') + .2, aim(1700, CLOCK_C[0] - 10, CLOCK_C[1] - 30, 4.15, W / 2, H * .5)],
    [r('H.15') - .2, cam3({ z: -1250, y: -150 }), 'q'],
    [r('H.16') + .2, cam3({ z: -1150, y: -170, x: 20 })],
    [r('R.01') + .6, aim(1700, CLOCK_C[0], CLOCK_C[1], 2.4, W / 2, H / 2)],
  ], .8);
  const clockScr = (t) => { const p = project(camS(t), 1700, CLOCK_C[0], CLOCK_C[1]); return p ? [p[0], p[1], 62 * p[2]] : [W / 2, H / 2, 60]; };
  const hlOrder = [6, 4, 0, 1, 3, 2, 5, 7];
  const H01 = {
    id: 'H.01',
    draw(ctx, t, s) {
      const g = (ph, row) => s.T.G(ph, 0, s.r(row) - .2);   // phrase inside its own row (this shot is long: fence every lookup)
      const t3 = s.r('H.03'), t4 = s.r('H.04'), t5 = s.r('H.05'), t6 = s.r('H.06'), t7 = s.r('H.07'), t8 = s.r('H.08'), t9 = s.r('H.09'), t10 = s.r('H.10'), t15 = s.r('H.15');
      const L = look('empty', lerp(6.5, 6.95, sineIO(span(t, 0, s.b + 1)))), cam = camS(t);   // the coldest hour, barely rising
      const hl = (i) => { const k = hlOrder.indexOf(i), u = span(t, t6 + k * .13, t6 + k * .13 + .5); return u <= 0 ? 0 : .55 * K.bump(t, t6 + k * .13, 1.1) + (i === 3 ? .9 * K.bump(t, t7 + .2, 1.3) : 0); };   // a cold light runs over the facades, nothing stays lit
      street50(ctx, t, cam, L, { v: 'empty', clock: { ...CLOCK, hh: 2.094, mm: -1.571 }, leaves: span(t, t8 - .6, t8 + .4), hl });
      // ---- H.01–H.02: the stamp 2050 rolls in, IF WE GET AI WRONG; it shrinks to the HUD stamp on H.03
      const tw = g('wrong', 'H.02'), sh = quartIO(span(t, t3, t3 + .9));
      if (t < t3 + .9) {
        K.scrim(ctx, 460, 150, 1000, 380, .5 * (1 - sh));
        ctx.save(); ctx.font = '170px "Instrument Serif", Inter'; const wb = ctx.measureText('2050').width; ctx.restore();
        const size = lerp(170, YEAR_SIZE, sh), xL = lerp(W / 2 - wb / 2, HUDXY[0], sh), yB = lerp(340, HUDXY[1], sh);
        const ru = expoOut(span(t, .25, 1.35));
        K.scr(ctx, (c) => { c.save(); c.beginPath(); c.rect(xL - 20, yB - size * 1.02, wb + 60, size * 1.25); c.clip(); stampYear(c, '2050', xL, yB + (1 - ru) * size * 1.1, size); c.restore(); });
      }
      const ex = span(t, t3 - .35, t3 + .15);
      K.caps(ctx, 'A SCENARIO · THE WORST CASE', W / 2, 150, span(t, .1, .8) * (1 - ex), { size: 24, align: 'center', col: '#c9cdea' });
      const x0 = W / 2 - K.measure('IF WE GET AI WRONG', 54, false, 600) / 2, xw = x0 + K.measure('IF WE GET AI ', 54, false, 600);
      K.words(ctx, 'IF WE GET AI', x0, 430, 54, span(t, g('If', 'H.02') - .1, g('If', 'H.02') + .6) * (1 - ex), { serif: false, weight: 600, glow: false });
      K.words(ctx, 'WRONG', xw, 430, 54, span(t, tw - .1, tw + .5) * (1 - ex), { serif: false, weight: 600, col: CARM.hot, glow: false });
      // ---- H.03: the pale-ink ghost of a "hard life" (v1: the tower, hedges, a queue), struck out crimson, wiped off
      if (t > t3 - .4 && t < t4 + .4) K.scr(ctx, (c) => {
        const inU = span(t, t3 + .35, t3 + 1.2), stU = span(t, g('hard', 'H.03') - .05, g('hard', 'H.03') + .4), wU = span(t, g('life', 'H.03') + .35, t4 + .25);
        c.save(); const wx = wipeClip(c, wU, 1);
        c.strokeStyle = rgba(PALE, .75); c.lineWidth = 3; c.lineCap = 'round'; c.lineJoin = 'round';
        const pt = (Z, u, v) => project(cam, Z, u, v);
        const a = pt(7000, 905, 668), b = pt(7000, 1015, 140), ring = pt(7000, 960, 120);   // the tower that never goes dark
        if (a && b) { K.strokeIn(c, [[a[0], a[1]], [a[0], b[1]], [b[0], b[1]], [b[0], a[1]]], expoOut(inU)); c.beginPath(); c.arc(ring[0], ring[1], 46 * ring[2] * expoOut(inU), 0, 7); c.stroke(); }
        for (const [x1, x2] of [[200, 560], [1360, 1720]]) { const p = pt(4200, x1, 790), q = pt(4200, x2, 735); if (!p || !q) continue;   // trimmed hedges
          c.beginPath(); c.roundRect(p[0], q[1], (q[0] - p[0]) * expoOut(inU), p[1] - q[1], 14 * p[2]); c.stroke(); }
        c.globalAlpha = .6 * clamp(inU * 1.5);
        for (let i = 0; i < 6; i++) { const p = pt(4200, 1150 + i * 62, 800); if (p) K.figureRaw(c, p[0], p[1], 150 * p[2], { dir: -1, look: -.2 }, PALEFIG, false); }   // a queue on the pavement
        c.globalAlpha = 1;
        K.glowText(c, 'A HARD LIFE', W * .3, 430, { size: 34, weight: 600, align: 'center', col: PALE, glow: false, spacing: .24, a: span(t, t3 + .12, t3 + .5) });   // after the title has sunk
        strike(c, [[W * .3 - 190, 446], [W * .3 + 190, 404]], stU, 6);
        strike(c, [[W * .22, H * .78], [W * .8, H * .26]], span(stU, .25, 1), 8);
        c.restore(); wipeBar(c, wx, wU);
      });
      // ---- H.04: the street's twelve residents as pale ink, wiped off in one sweep on "without"
      if (t > t4 - .4 && t < t5 + .2) K.scr(ctx, (c) => {
        const inU = span(t, t4 - .3, t4 + .5), wU = span(t, g('without', 'H.04') - .1, g('without', 'H.04') + .9);
        c.save(); const wx = wipeClip(c, wU, 1); c.save(); c.beginPath(); c.rect(-10, H * (1 - expoOut(inU)) - 40, W + 20, H + 60); c.clip();
        c.globalAlpha = .7; peopleSpots.forEach(([Z, x, base, h, d], i) => { const p = project(cam, Z, x, base); if (p) K.figureRaw(c, p[0], p[1], h * p[2], { dir: d, walk: K.walkPh(t, .4) + i }, PALEFIG, false); });
        c.restore(); c.restore(); wipeBar(c, wx, wU);
      });
      // ---- H.08: leaves drifting over the asphalt close to the lens (the only thing that moves)
      { const la = span(t, t8 - .5, t8 + .4) * (1 - span(t, t9 + .4, t10)); if (la > 0) K.scr(ctx, (c) => { const rr = K.prng(41);
        for (let i = 0; i < 7; i++) { const sp = 40 + rr() * 50, x = ((rr() * 2200 + t * sp) % 2400) - 240, y = 860 + rr() * 170 + Math.sin(t * 1.3 + i) * 14, sc = 1 + rr() * .8;
          c.save(); c.globalAlpha = la; c.translate(x, y); c.rotate(t * (.8 + rr()) + i); c.scale(sc, sc * (.45 + .4 * Math.abs(Math.sin(t * 1.6 + i))));
          c.fillStyle = mixHex(i % 2 ? '#6a6070' : '#5a5468', '#8a9ac8', .2); c.beginPath(); c.ellipse(0, 0, 16, 8, 0, 0, 7); c.fill(); c.restore(); } }); }   // leaves: cold, never warmer than the clock
      // ---- H.09: a pale-ink parked car in the empty bay, wiped off  · H.10: a pale-ink voice from the open window, wiped off
      if (t > t9 - .5 && t < t10 + .3) { const wU = span(t, g('car', 'H.09') + .05, g('car', 'H.09') + .75); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const wx = wipeClip(ctx, wU, -1);
        K.card(ctx, cam, 2600, () => { ctx.globalAlpha = span(t, t9 - .45, t9 + .05); K.inkCar(ctx, 470, 1015, 1.2, .8, PALE); }); ctx.restore(); wipeBar(ctx, wx, wU); }
      if (t > t10 - .4 && t < s.r('H.11') + .3) { const wU = span(t, g('voice', 'H.10') + .05, g('voice', 'H.10') + .7); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const wx = wipeClip(ctx, wU, -1);
        K.card(ctx, cam, 2600, () => { const a = span(t, t10 - .35, t10 + .1); ctx.strokeStyle = rgba(PALE, .8 * a); ctx.lineWidth = 4; ctx.lineCap = 'round';
          for (let k = 0; k < 3; k++) { const ph = (t * .9 + k / 3) % 1; ctx.globalAlpha = a * (1 - ph); ctx.beginPath(); ctx.arc(250, 473, 40 + ph * 120, -Math.PI * .2, Math.PI * .2); ctx.stroke(); }
          ctx.globalAlpha = a; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const x = 360 + i * 9, y = 473 + Math.sin(i * .9 + t * 9) * 22 * Math.sin(Math.PI * i / 40); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); });
        ctx.restore(); wipeBar(ctx, wx, wU); }
      // ---- H.15: pale-ink cracks and broken panes over the facades, wiped off ("Nothing here is broken")
      if (t > t15 - .45 && t < s.r('H.16') + .3) { const inU = span(t, t15 - .4, t15 + .3), wU = span(t, g('broken', 'H.15') + .1, g('broken', 'H.15') + .9);
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const wx = wipeClip(ctx, wU, 1);
        for (const [Z, cracks] of [[2600, [[[60, 380], [120, 450], [96, 520], [160, 600]], [[1700, 440], [1650, 520], [1720, 610]], [[1560, 300], [1610, 380]]]], [4200, [[[300, 520], [340, 580], [310, 640]], [[1360, 500], [1400, 570]]]]])
          K.card(ctx, cam, Z, () => { ctx.strokeStyle = rgba(PALE, .85); ctx.lineWidth = 4; ctx.lineCap = 'round'; for (const c of cracks) K.strokeIn(ctx, c, expoOut(inU));
            if (Z === 2600) for (const [x, y] of [[265, 472], [1710, 492]]) for (let k = 0; k < 6; k++) { const a = k * 1.05 + .3; K.strokeIn(ctx, [[x, y], [x + Math.cos(a) * 44, y + Math.sin(a) * 36]], expoOut(span(inU, k * .08, .6 + k * .08))); } });
        ctx.restore(); wipeBar(ctx, wx, wU); }
    },
    out: { k: 'iris', c: (t) => clockScr(t), lead: .7, dur: 1.8, pushA: .7, rim: '#ffe2a0' },
  };
  // ================================================================ SHOT 2 · PLAN → TABLE → CYLINDER (EXPL)
  const R01 = { id: 'R.01', draw: (ctx, t) => drawTableCyl(ctx, t, T, R), out: { k: 'cut' } };   // c02's first shot continues this picture exactly (see drawTableCyl)
  return [H01, R01];
}
