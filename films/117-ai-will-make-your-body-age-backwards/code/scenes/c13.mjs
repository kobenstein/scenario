// Film 117 · c13 · Builder B3 · CH 5 · muscle, the suitcase goes up, the list on the fogged mirror, 70 on the stairs, WHEN, Zhavoronkov (C6 voice)
// rows 5.21–5.31 + C6 · ~11:27.3–12:19.5 (anchor on row ids / Tm.G(phrase) / Tm.clip('C6') only: the slot of a placeholder clip before it can move)
// Shots (4) – every carrier is an element of the shot before it:
//   E  (5.21–5.23) MUSCLE · WOW 5b: out of your coat sleeve (c12 portal) we are INSIDE the upper arm: flat muscle bundles breathing. 5.22 a few
//      bundles go ash (the quiet loss) while the camera pulls back out of the sleeve (log zoom 13 → 1) into a plane aisle at dawn: you, the
//      suitcase, the open overhead bin; it won't go up (it rises, wobbles, sinks · note 3 THE CASE sticks on the bin). 5.23 R: a round lens
//      on your arm: the ash bundles fill back gold (‹‹ REBUILDS), then the suitcase GLIDES up in one move (gold trail) and the lid closes; the
//      man waiting behind you never looks up from his phone, note 3 heals and lifts off. → PORTAL into the cabin window (an oval) …
//   F  (5.24–5.26) … which IS the bathroom mirror (rhyme of MR4 / c12): the glass fogs, a finger writes EYES · SKIN · THYMUS · MUSCLE,
//      5.25 LOOKING 30 is written and struck, 5.26 an action icon beside every line (see · heal · stay well · lift) + A BODY THAT ANSWERS.
//      → a sweep of FOG wipes across the frame (fn carrier) …
//   G  (5.27) … onto the stairs: AGE 70 rolls in; an ash ghost of you sitting at the foot (LOOKED AFTER) fades, you climb with someone you
//      love on your arm (STILL LOOKING AFTER SOMEONE). A round window of dawn light at the top → IRIS out of that light …
//   H  (5.28–5.31 + C6, runs THROUGH the clip slot: C6 is AUDIO ONLY, the source picture is a podcast title card, never shown) the question
//      in two halves WHICH | WHEN (the four icons under WHICH), 5.29 WHEN lights, 5.30 a calendar sheet TODAY falls in and is struck: NOT
//      TODAY. 5.31 the halves part, ALEX ZHAVORONKOV rises as a name card (HIS MACHINES DESIGNED RENTOSERTIB, three cyan discs) → C6: our
//      own voice plate (as B1 did for C7): his words rise on their spoken times (clips_cfg word_t), "no drug" and "one year of life"
//      in gold, an amber voice line follows his voice, the name card slides into the lower third ALEX ZHAVORONKOV · INSILICO MEDICINE ·
//      ORIGINAL AUDIO · BIOCENTURY 2026. At the end of the clip the words go and the voice line FLATTENS to a straight line (y 650,
//      x 160–1760) = the time axis 5.32 starts on (c14): a matched cut at the clip edge (clips117: C6 is AUDIO_ONLY, no clip shot).
// IN : portal out of your coat sleeve (c12 D, armRect)   OUT: cut at the end of C6 onto the same flat line (c14 5.32)
// Wow: 5.23 the suitcase glides up (chapter 5b). R gestures: 5.23 (the bundles refill, ‹‹).
import * as K from '../lib/f117_kit.mjs';
import fs from 'node:fs';
let CFG = {}; try { CFG = JSON.parse(fs.readFileSync(new URL('../audio/clips_cfg.json', import.meta.url), 'utf8')); } catch {}
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, back, caps, GOLD, AMBER, CY, ASH, DAWN, BATH, prng, halo, withCam, camPt, camPath, GOLDT } = K;

const [MX, MY, MRX, MRY] = BATH.mirror;
// ---------------------------------------------------------------- muscle bundles (flat, breathing): local frame, centred, long axis = x
// loss(i) 0..1 a bundle goes ash and thin · the bundles run across [-L, L] × [-Hh, Hh]
const BUN = (() => { const r = prng(521), out = []; let y = -1; while (y < 1) { const h = .1 + r() * .07; out.push({ y: y + h / 2, h: h * .9, ph: r() * 7, lossy: r() < .34 }); y += h; } return out; })();
function bundles(ctx, t, L, Hh, o = {}) {
  ctx.fillStyle = '#24122e'; ctx.fillRect(-L * 1.2, -Hh * 1.2, L * 2.4, Hh * 2.4);
  BUN.forEach((b, i) => {
    const ls = b.lossy ? clamp(o.loss ?? 0) * (1 - clamp(o.rebuild ?? 0)) : 0, br = 1 + .05 * Math.sin(t * 1.7 + b.ph);
    const hh = b.h * Hh * br * (1 - .42 * ls), yy = b.y * Hh;
    const base = mixHex(AMBER.base, ASH.base, ls), lit = mixHex(AMBER.lit, ASH.lit, ls), sh = mixHex(AMBER.shade, ASH.deep, ls);
    ctx.fillStyle = K.lin(ctx, 0, yy - hh / 2, 0, yy + hh / 2, [[0, lit], [.45, base], [1, sh]]);
    ctx.beginPath(); ctx.roundRect(-L * 1.2, yy - hh / 2, L * 2.4, hh, hh / 2); ctx.fill();
    // striations (the sarcomere bands): fine darker lines across the bundle
    ctx.strokeStyle = rgba(sh, .55); ctx.lineWidth = Hh * .006; const step = Hh * .028;
    for (let x = -L * 1.2 + ((t * Hh * .01) % step); x < L * 1.2; x += step) { ctx.beginPath(); ctx.moveTo(x, yy - hh * .42); ctx.lineTo(x, yy + hh * .42); ctx.stroke(); }
    if (o.glow && b.lossy) { const g = clamp(o.glow) * (1 - ls); if (g > 0) { ctx.fillStyle = rgba(GOLD.core, .22 * g); ctx.beginPath(); ctx.roundRect(-L * 1.2, yy - hh / 2, L * 2.4, hh, hh / 2); ctx.fill(); } }
  });
}
// a small flat eye icon (see) · a lung icon (stay well) for the mirror list (cream line art)
function eyeIcon(ctx, x, y, s, a, col) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = s * .09; ctx.beginPath(); ctx.moveTo(x - s * .5, y); ctx.quadraticCurveTo(x, y - s * .55, x + s * .5, y); ctx.quadraticCurveTo(x, y + s * .55, x - s * .5, y); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, s * .16, 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }

export default async function c13(Tm, R) {
  const r = (id) => R[id];
  const G = (ph, after, fb) => { try { const v = Tm.G(ph, 0, after); if (v - after < 9) return v; } catch {} if (process.env.GDBG) console.error('G miss', ph, after, fb); return fb; };   // a phrase found far after its row = a miss: use the fallback

  // ================================================================ E · MUSCLE · THE SUITCASE (5.21–5.23)
  const t21 = r('5.21'), t22 = r('5.22'), t23 = r('5.23'), t24 = r('5.24');
  const tMus = G('muscle', t21, t21 + .7), tLoss = G('quiet loss', t22, t22 + .2), tCase = G('suitcase', t22, t22 + 2.8), tUp = G('go up', t22, t22 + 3.6);
  const tRem = G('remembers', t23, t23 + .5), tReb = G('rebuild', t23, t23 + 1.3), tLift = G('lift it', t23, t23 + 2.5), tWait = G('person waiting', t23, t23 + 4.1), tQ = G('question', t23, t23 + 6.7);
  const YOU = [1180, 940, 540], MAN = [1660, 940, 500], BIN = [760, 140, 1160, 200], WIN = [150, 545, 250], WX = 1400;   // bins: x, y, w, h · windows: x0, y, spacing
  const SH = [YOU[0] + YOU[2] * (.098 * .74 - .01), YOU[1] - .74 * YOU[2]];   // your near shoulder (side view, facing right)
  const ARM0 = [.25, .2];   // the start pose: arm down, the case in your hand
  const UA = [SH[0] + Math.sin(ARM0[0]) * .085 * YOU[2], SH[1] + Math.cos(ARM0[0]) * .085 * YOU[2]], UROT = Math.atan2(Math.cos(ARM0[0]), Math.sin(ARM0[0]));
  // lift: 0 arm down · .35 at the chest · 1 overhead (into the bin). 5.22 it strains and sinks; 5.23 it glides all the way.
  const liftK = (t) => {
    const fail = .5 * sineIO(span(t, tCase - .5, tCase + .35)) - .28 * sineIO(span(t, tUp + .05, tUp + .8)) + .05 * Math.sin(t * 19) * span(t, tCase, tUp + .3) * (1 - span(t, tUp + .3, tUp + .6));
    const ok = expoOut(span(t, tLift - .15, tLift + 1.05)) * (1 - .22 * 0);
    return clamp(lerp(fail, 1, ok), 0, 1);
  };
  const armAt = (k) => (k < .35 ? [lerp(ARM0[0], 1.05, k / .35), lerp(ARM0[1], 2.0, k / .35)] : [lerp(1.05, 2.72, (k - .35) / .65), lerp(2.0, 3.02, (k - .35) / .65)]);
  const lidK = (t) => 1 - sineIO(span(t, tLift + 1.0, tLift + 1.6));   // 1 open · 0 closed
  // critic c12–c16: the muscle zoom-out starts earlier and lasts ~3.4 s instead of 2.6 s (it read as a jump)
  const camE = camPath([[t21 - 1.2, 13, UA[0], UA[1], 960, 540, 0], [tMus + .25, 9, UA[0], UA[1], 960, 540, 0], [Math.min(t22 + 2.4, tRem - 1.2), 1.0, 1240, 560, 1180, 540, 0],
    [tRem - .3, 1.0, 1240, 560, 1180, 540, 0], [tRem + .6, 1.12, 1180, 520, 1180, 540, 0], [tLift - .2, 1.12, 1180, 520, 1180, 540, 0], [tWait - .1, 1.02, 1300, 560, 1180, 540, 0], [t24 + 1, 1.04, 1330, 560, 1180, 540, 0]]);
  const winRect = (c) => { const [x0, y0] = camPt(c, WX - 55, WIN[1] - 75), [x1, y1] = camPt(c, WX + 55, WIN[1] + 75); return [x0, y0, x1 - x0, y1 - y0]; };
  const E = { id: '5.21', pre: 0,
    out: { k: 'portal', lead: .65, dur: 1.5, ease: sineIO, fadeTo: .3, radius: 60, win: (t) => winRect(camE(t)) },
    draw(ctx, t, s) {
      const c = camE(t), lk = liftK(t), arm = armAt(lk), lid = lidK(t), fib = span(c.z, 3.4, 6);
      K.night(ctx, t, { dawn: .9, glow: [1300, 500, 1100, .4], stars: 0, seed: 521 });
      withCam(ctx, c, () => {
        // the cabin: wall, oval windows with dawn light, seat backs, the bins
        ctx.fillStyle = K.lin(ctx, 0, 100, 0, 960, [[0, '#262b70'], [1, '#1a1e5a']]); ctx.fillRect(-200, 100, 2400, 900);
        for (let i = 0; i < 8; i++) { const x = WIN[0] + i * WIN[2], y = WIN[1];
          ctx.fillStyle = '#141850'; ctx.beginPath(); ctx.ellipse(x, y, 66, 86, 0, 0, 7); ctx.fill();
          ctx.fillStyle = K.lin(ctx, 0, y - 84, 0, y + 84, [[0, mixHex(DAWN.sun, '#ffffff', .2)], [.6, DAWN.low], [1, '#6a5ea8']]); ctx.beginPath(); ctx.ellipse(x, y, 55, 75, 0, 0, 7); ctx.fill();
          ctx.fillStyle = rgba(DAWN.sun, .7); ctx.beginPath(); ctx.arc(x + 14, y + 36, 14, Math.PI, 0); ctx.fill();
          halo(ctx, x, y + 120, 160, .16, DAWN.low, DAWN.sun); }
        for (let i = 0; i < 9; i++) { const x = -40 + i * 250; ctx.fillStyle = '#151a52'; ctx.beginPath(); ctx.roundRect(x, 670, 170, 290, 26); ctx.fill(); ctx.fillStyle = rgba('#e9e2d2', .5); ctx.beginPath(); ctx.roundRect(x + 30, 682, 110, 34, 10); ctx.fill(); }
        ctx.fillStyle = '#2b2f6e'; ctx.fillRect(-200, 940, 2400, 200); ctx.fillStyle = rgba(DAWN.sun, .2); ctx.fillRect(-200, 940, 2400, 2);
        // the bins: a long row; the one above you is open (its lid swings shut after the lift)
        const [bx, by, bw, bh] = BIN; ctx.fillStyle = '#30357a'; ctx.fillRect(-200, by, 2400, bh); ctx.fillStyle = rgba('#c4cff6', .25); ctx.fillRect(-200, by + bh - 4, 2400, 4);
        for (let x = -200; x < 2200; x += 330) { ctx.fillStyle = rgba('#05081e', .25); ctx.fillRect(x, by, 3, bh); }
        const ox = 1000, ow = 420; ctx.fillStyle = '#0d113e'; ctx.fillRect(ox, by + 18, ow, bh - 18);   // the open bin's dark inside
        // the case in your hands (drawn before the lid, so the closing lid covers it)
        const hands = (() => { ctx.save(); ctx.globalAlpha *= 0; const h = K.du(ctx, YOU[0], YOU[1], YOU[2], { view: 'side', dir: 1, hood: false, armR: arm, armL: [arm[0] - .08, arm[1] - .05] }); ctx.restore(); return h; })();
        const hx = (hands.R[0] + hands.L[0]) / 2, hy = (hands.R[1] + hands.L[1]) / 2, ok = span(t, tLift + .55, tLift + 1.0);
        const cs = 190, cx = lerp(hx + 30, ox + ow / 2, ok), cy = lerp(hy + (lk < .2 ? cs * .42 : -cs * .3 * span(lk, .2, .6)), by + bh - cs * .36, ok);
        if (lk > .6 || ok > 0) { for (let k = 1; k < 7; k++) { const tt = t - k * .045, kk = liftK(tt); if (kk <= .6 || kk >= .999) continue; ctx.fillStyle = rgba(GOLD.lit, .16 * (1 - k / 7)); ctx.beginPath(); ctx.arc(cx - 0, cy + k * 22, cs * .3, 0, 7); ctx.fill(); } }
        K.suitcase(ctx, cx, cy, cs, { fill: ['#e2cfa6', '#9a7f58'] });
        // the lid: swings from up (open) to down (closed) round its top hinge
        ctx.save(); ctx.translate(ox, by); const ang = -1.25 * lid; ctx.transform(1, 0, 0, Math.cos(ang), 0, 0); ctx.fillStyle = K.lin(ctx, 0, 0, 0, bh, [[0, '#3a4088'], [1, '#2a2f72']]); ctx.fillRect(0, lid > .5 ? -bh * .9 * Math.sin(-ang) * 0 : 0, ow, bh * (lid > .02 ? 1 : 1)); ctx.restore();
        if (lid > .02) { ctx.fillStyle = '#3a4088'; ctx.fillRect(ox, by - bh * .5 * lid, ow, 16); }   // the raised lid's edge
        const thud = span(t, tLift + 1.55, tLift + 1.9); if (thud > 0 && thud < 1) for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI, d = 30 + 90 * expoOut(thud); ctx.fillStyle = rgba('#eef2ff', .35 * (1 - thud)); ctx.beginPath(); ctx.arc(ox + ow / 2 + Math.cos(a) * d * 2.2, by + bh + Math.sin(a) * d * .3, 5, 0, 7); ctx.fill(); }
        // the man waiting behind you, eyes on his phone (he never knows)
        K.person(ctx, MAN[0], MAN[1], MAN[2], { view: 'side', dir: -1, light: 1, back: .45, rim: DAWN.sun, armR: [.9, 2.6], look: -.3 });
        ctx.fillStyle = rgba(CY.lit, .7); ctx.fillRect(MAN[0] - MAN[2] * .2, MAN[1] - MAN[2] * .83, 22, 34);
        // you
        K.du(ctx, YOU[0], YOU[1], YOU[2], { view: 'side', dir: 1, hood: false, armR: arm, armL: [arm[0] - .08, arm[1] - .05], look: .35 * lk, light: 1, back: .5, rim: mixHex(GOLD.lit, DAWN.sun, .5) });
        // note 3 (the case) sticks on the bin on "suitcase"; on 5.23 it heals and drifts up
        const nu = span(t, tCase - .2, tCase + .35), heal = span(t, tLift + .2, tLift + 1.2), pe = span(t, tQ - .4, tQ + .8);
        if (nu > 0) K.note(ctx, t, 'case', ox + ow + 150, by + bh / 2 + 6 - 90 * sineIO(pe), { u: nu, rot: .06, w: 150, heal, lit: heal, peel: pe });
        // the muscle inside the sleeve: full frame at the start, it shrinks back into your upper arm as the camera pulls out
        if (fib > 0) { ctx.save(); ctx.globalAlpha *= fib; ctx.translate(UA[0], UA[1]); ctx.beginPath(); ctx.arc(0, 0, 92, 0, 7); ctx.clip(); ctx.rotate(UROT);
          bundles(ctx, t, 100, 70, { loss: sineIO(span(t, tLoss - .3, tLoss + 1.4)) }); ctx.restore(); }
      });
      // 5.23 R: the lens on your arm: the ash bundles fill back in
      const lu = span(t, tRem - .3, tRem + .3) * (1 - span(t, tLift - .3, tLift + .2));
      if (lu > 0) { const [px, py] = camPt(c, UA[0] + 10, UA[1] + 20), lx = 560 + 0 * px, ly = 690, rr = 150 * expoOut(lu);
        ctx.save(); ctx.globalAlpha *= clamp(lu * 2); ctx.strokeStyle = rgba(GOLD.lit, .55); ctx.lineWidth = 2; ctx.setLineDash([6, 8]); ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(lx + rr * .7, ly - rr * .7); ctx.stroke(); ctx.setLineDash([]);
        ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, rr, 0, 7); ctx.clip(); ctx.translate(lx, ly); ctx.rotate(.2); bundles(ctx, t, rr * 1.1, rr, { loss: 1, rebuild: quartIO(span(t, tReb - .1, tReb + 1.1)), glow: span(t, tReb, tReb + .6) * (1 - span(t, tReb + 1.2, tReb + 2)) }); ctx.restore();
        ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(lx, ly, rr, 0, 7); ctx.stroke();
        caps(ctx, '‹‹ REBUILDS', lx, ly + rr + 40, span(t, tReb, tReb + .5), { size: 20, col: GOLD.lit, align: 'center', spacing: .22 });
        ctx.restore(); }
      // a soft scrim under the words while the bundles fill the frame
      if (fib > .3) { ctx.fillStyle = K.lin(ctx, 0, 0, 900, 0, [[0, rgba('#120818', .55 * fib)], [1, rgba('#120818', 0)]]); ctx.fillRect(0, 0, 900, H); }
      K.sayAll(ctx, t, [   // echoes in order: each leaves before the next rises (no two lines on top of each other)
        { a: t21 - .1, b: tLoss - .15, big: [['And then ', null], ['muscle', GOLDT]], size: 92, y: 450 },
        { a: tLoss - .2, ca: tCase, b: t23 - .05, big: 'The quiet loss', caps: "UNTIL THE SUITCASE WON'T GO UP", size: 80, y: 300 },
        { a: tRem - .3, a2: tReb - .2, b: tLift + .1, big: 'Muscle that', big2: [['remembers', GOLDT]], caps: 'HOW TO REBUILD', size: 80, y: 300 },
        { a: tLift + .2, ca: tWait, b: s.b + .25, big: 'Without', big2: 'thinking', caps: 'NOBODY BEHIND YOU KNOWS', size: 84, y: 300 },
      ]);
    } };

  // ================================================================ F · THE LIST ON THE FOGGED MIRROR (5.24–5.26)
  const t25 = r('5.25'), t26 = r('5.26'), t27 = r('5.27');
  const tList = G('list', t24, t24 + .7), tLook = G('looking thirty', t25, t25 + .9), tAns = G('answers', t26, t26 + 1.1), tAsk = G('ask something', t26, t26 + 1.8);
  const LINES = [['EYES', 'eye'], ['SKIN', 'skin'], ['THYMUS', 'thymus'], ['MUSCLE', 'muscle']], LX = MX - 150, LY0 = MY - 175, LDY = 74;
  const lineT = (i) => tList - .9 + i * .42;
  // critic: the camera stays close on the mirror while the list is written (z 1.28, not 1.0): the finger-writing reads on a TV
  const camF = (t) => { const k = sineIO(span(t, t24 - .4, t24 + 1.4)); return { z: lerp(1.62, 1.28, k), cx: lerp(MX, MX - 40, k), cy: lerp(MY, MY + 60, k), sx: lerp(960, 1180, k), sy: lerp(540, 480, k) }; };
  const ICX = MX + 160, icY = (i) => LY0 + i * LDY - 14;
  // the finger writes: a line of caps revealed left → right
  const fingerLine = (ctx, txt, x, y, u, size, col) => { if (u <= 0) return; const w = K.capsW ? K.capsW(txt, size, .12) : txt.length * size * .8; ctx.save(); ctx.beginPath(); ctx.rect(x - 10, y - size * 1.2, (w + 30) * sineIO(u), size * 1.6); ctx.clip(); caps(ctx, txt, x, y, 1, { size, col, spacing: .12 }); ctx.restore(); };
  const fogWrite = (t) => (ctx) => {
    LINES.forEach(([w, ic], i) => { const u = span(t, lineT(i), lineT(i) + .5); fingerLine(ctx, w, LX, LY0 + i * LDY, u, 40, rgba('#f6f2ff', .92));
      K.organIcon(ctx, ic, LX - 56, LY0 + i * LDY - 14, 50, { a: span(u, .5, 1), col: rgba('#f6f2ff', .9) }); });
    const lu = span(t, tLook - .7, tLook - .1); fingerLine(ctx, 'LOOKING 30', LX, LY0 + 4 * LDY + 12, lu, 40, rgba('#f6f2ff', .8));
    if (t > tLook) K.strike(ctx, LX - 4, LY0 + 4 * LDY - 2, 300, span(t, tLook, tLook + .4), { col: GOLD.lit, lw: 6, tilt: -.06 });
    // 5.26 action icons beside each line (see · heal · stay well · lift)
    const iu = (i) => span(t, tAns - .5 + i * .2, tAns + i * .2), col = GOLD.lit;
    eyeIcon(ctx, ICX, icY(0), 62, iu(0), col);
    if (iu(1) > 0) { ctx.save(); ctx.globalAlpha *= iu(1); ctx.translate(ICX, icY(1)); ctx.fillStyle = col; K.handIcon(ctx, 64); ctx.fill(); ctx.restore(); }
    K.organIcon(ctx, 'lung', ICX, icY(2), 60, { a: iu(2), col });
    if (iu(3) > 0) K.suitcase(ctx, ICX, icY(3), 52, { flat: true, col, a: iu(3) });
  };
  const F = { id: '5.24', pre: 0,
    out: { k: 'fn', lead: .7, dur: 1.7, fn: (ctx, u, dA, dB) => {   // a sweep of fog crosses the frame left → right and wipes the stairs in behind it
      const e = sineIO(clamp(u)), x = lerp(-300, W + 700, e);
      dA(ctx); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, Math.max(0, x - 120), H); ctx.clip(); dB(ctx); ctx.restore();
      ctx.save(); const g = K.lin(ctx, x - 700, 0, x + 120, 0, [[0, rgba('#c9d3ee', 0)], [.55, rgba('#c9d3ee', .42)], [.85, rgba('#dfe6fb', .5)], [1, rgba('#dfe6fb', 0)]]); ctx.fillStyle = g; ctx.fillRect(x - 700, 0, 820, H);
      for (let i = 0; i < 26; i++) { const r = prng(i + 300), yy = r() * H, xx = x - 340 + r() * 380; ctx.fillStyle = rgba('#ffffff', .08 + .08 * r()); ctx.beginPath(); ctx.ellipse(xx, yy, 40 + r() * 80, 10 + r() * 14, 0, 0, 7); ctx.fill(); }
      ctx.restore(); } },
    draw(ctx, t, s) {
      const c = camF(t), fog = sineIO(span(t, t24 - .6, t24 + .5));
      ctx.save(); ctx.translate(c.sx, c.sy); ctx.scale(c.z, c.z); ctx.translate(-c.cx, -c.cy);
      K.bathroom(ctx, t, { dawn: .92, lamp: .85, you: 1, reflect: .6 * (1 - fog), fog, write: fogWrite(t), notes: { cut: { u: 1, heal: 1, lit: .4 }, cold: { u: 1, heal: 1, lit: .4 }, case: { u: 1, heal: 1, lit: .4 } } });
      ctx.restore();
      K.sayAll(ctx, t, [   // echoes in order: each leaves before the next rises (no two lines on top of each other)
        { a: tList - .4, b: t25 + .05, big: 'What the list', big2: 'leaves out', size: 84, y: 330 },
        { a: tLook - .5, b: t26 + .05, big: [['Not ', null], ['looking 30', GOLDT]], size: 84, y: 360 },
        { a: tAns - .5, ca: tAsk, b: s.b + .3, big: 'A body', big2: [['that ', null], ['answers', GOLDT]], caps: 'WHEN YOU ASK SOMETHING OF IT', size: 84, y: 330 },
      ]);
    } };

  // ================================================================ G · SEVENTY, ON THE STAIRS (5.27)
  const t28 = r('5.28'), tSev = G('seventy', t27, t27 + .1), tAfter = G('looked after', t27, t27 + 2.4), tStill = G('still looking', t27, t27 + 3.5), tLove = G('you love', t27, t27 + 4.8);
  const ST = { x0: 900, y0: 860, n: 9, sw: 104, sh: 58 }, RW = [1690, 250, 88];   // stairs: foot (x0, y0), steps · round window (x, y, r)
  const stairPt = (k) => [ST.x0 + (k * ST.n + .5) * ST.sw, ST.y0 - (k * ST.n + 1) * ST.sh];   // feet on the tread
  const climb = (t) => .02 + .3 * sineIO(span(t, tStill - .8, t28 + 1.4));
  const camG = (t) => { const k = sineIO(span(t, t27 - .3, t28 + 1.2)); return { z: 1.0 + .06 * k, cx: lerp(1260, 1360, k), cy: lerp(560, 500, k), sx: 1260, sy: 560 }; };
  const G_ = { id: '5.27', pre: 0,
    out: { k: 'iris', lead: .4, dur: 1.3, pushA: .4, flare: [DAWN.sun, GOLD.base], c: (t) => { const c = camG(t), p = camPt(c, RW[0], RW[1]); return [p[0], p[1], RW[2] * c.z]; } },
    draw(ctx, t, s) {
      const c = camG(t);
      K.night(ctx, t, { dawn: .9, glow: [1500, 400, 1100, .4], stars: 0, seed: 527 });
      withCam(ctx, c, () => {
        // the stairwell wall, the round window of dawn at the top
        ctx.fillStyle = K.lin(ctx, 0, 0, 0, 1100, [[0, '#2a2f72'], [1, '#1b1f5c']]); ctx.fillRect(0, -200, 2400, 1400);
        halo(ctx, RW[0], RW[1], 420, .5, DAWN.low, DAWN.sun);
        ctx.fillStyle = '#141850'; ctx.beginPath(); ctx.arc(RW[0], RW[1], RW[2] + 14, 0, 7); ctx.fill();
        ctx.fillStyle = K.rad(ctx, RW[0] - 20, RW[1] - 20, RW[2], [[0, mixHex(DAWN.sun, '#ffffff', .4)], [.7, DAWN.sun], [1, DAWN.low]]); ctx.beginPath(); ctx.arc(RW[0], RW[1], RW[2], 0, 7); ctx.fill();
        ctx.strokeStyle = '#141850'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(RW[0] - RW[2], RW[1]); ctx.lineTo(RW[0] + RW[2], RW[1]); ctx.moveTo(RW[0], RW[1] - RW[2]); ctx.lineTo(RW[0], RW[1] + RW[2]); ctx.stroke();
        // the light falls down the stairs
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, RW[0], RW[1], ST.x0, ST.y0, [[0, rgba(DAWN.sun, .22)], [1, rgba(DAWN.sun, 0)]]); ctx.beginPath(); ctx.moveTo(RW[0] - 60, RW[1]); ctx.lineTo(RW[0] + 60, RW[1]); ctx.lineTo(ST.x0 + 200, ST.y0 + 40); ctx.lineTo(ST.x0 - 260, ST.y0 + 40); ctx.closePath(); ctx.fill(); ctx.restore();
        // the steps + the rail
        for (let i = 0; i < ST.n + 2; i++) { const x = ST.x0 + i * ST.sw, y = ST.y0 - i * ST.sh; ctx.fillStyle = mixHex('#30357a', '#3c4288', i / ST.n); ctx.fillRect(x, y - ST.sh, 2400, ST.sh + 2); ctx.fillStyle = rgba(DAWN.sun, .3); ctx.fillRect(x, y - ST.sh, 2400, 3); }
        ctx.fillStyle = '#25296c'; ctx.fillRect(-200, ST.y0, 2600, 300);
        ctx.strokeStyle = rgba(GOLD.lit, .55); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(ST.x0 - 40, ST.y0 - 330); ctx.lineTo(ST.x0 - 40 + ST.n * ST.sw * 1.1, ST.y0 - 330 - ST.n * ST.sh * 1.1); ctx.stroke();
        // the ghost: you, looked after (ash, dashed), at the foot of the stairs
        const gh = span(t, tAfter - .5, tAfter) * (1 - span(t, tStill - .2, tStill + .5)); if (gh > 0) { ctx.save(); ctx.globalAlpha *= .55 * gh; K.du(ctx, ST.x0 - 200, ST.y0, 300, { pose: 'sit', hood: false, light: -1, back: .9, rim: ASH.lit }); ctx.restore(); caps(ctx, 'LOOKED AFTER', ST.x0 - 200, ST.y0 - 240, gh, { size: 18, col: ASH.lit, align: 'center', spacing: .22 }); }
        // the two of you climbing: the one you love a step ahead, your hand under the elbow
        const k = climb(t), walking = t > tStill - .6 && t < t28 + 1.4, ph = k * 60;
        const [ax, ay] = stairPt(k + .2), [bx, by] = stairPt(k);
        K.person(ctx, ax, ay, 400, { view: 'side', dir: 1, light: -1, back: .4, rim: DAWN.sun, long: true, lean: .12, walk: walking ? ph : undefined, armR: [2.2, 2.5] });
        K.du(ctx, bx, by, 420, { view: 'side', dir: 1, hood: false, light: -1, back: .4, rim: mixHex(GOLD.lit, DAWN.sun, .4), lean: .05, walk: walking ? ph + 2 : undefined, armR: [1.75, 1.75] });
      });
      K.ageStamp(ctx, t, 130, 760, { u: span(t, tSev - .3, tSev + .3), from: 70, to: 70, size: 150, label: 'AGE' });
      caps(ctx, 'STILL LOOKING AFTER SOMEONE', 134, 820, span(t, tStill, tStill + .5) * (1 - span(t, s.b - .4, s.b)), { size: 22, col: GOLD.lit, spacing: .2 });
      K.sayAll(ctx, t, [   // echoes in order: each leaves before the next rises (no two lines on top of each other)
        { a: tSev - .2, ca: tAfter, b: tStill - .1, big: 'At seventy', caps: 'LOOKED AFTER …', size: 88, y: 330 },
        { a: tStill - .1, b: s.b + .2, big: 'Or still', big2: [['looking after', GOLDT]], caps: 'SOMEONE YOU LOVE', size: 84, y: 330 },
      ]);
    } };

  // ================================================================ H · WHICH | WHEN · NOT TODAY · ZHAVORONKOV → C6 voice plate (5.28–5.31 + C6)
  const C = Tm.clip('C6') || { start: r('5.31') + 3.9, end: r('5.31') + 17.7 };
  const t29 = r('5.29'), t30 = r('5.30'), t31 = r('5.31');
  const tWhich = G('which part', t28, t28 + .1), tHalf = G('only half', t28, t28 + 1.7), tWhen = G('when', t29, t29 + .8), tToday = G('today', t30, t30 + .2);
  const tMan = G('man whose', t31, t31 + .3), tMach = G('machines', t31, t31 + .7), tRento = G('rentosertib', t31, t31 + 1.7);
  // C6: his words on their spoken times: clips_cfg 'word_t' (start of every word in s from the first sample of the cut, pocketsphinx forced
  // alignment on the real C6 cut, 24.12.: 'There is no drug … optimized individual.', 11.44 s). Gold: "no drug" and "one year of life".
  // Fallback (no word_t / placeholder): the words spread over the slot by letters.
  const C6W = (CFG.C6 && CFG.C6.transcript || 'There is no drug that has conclusively demonstrated the ability to give you one year of life if you are a healthy, optimized individual.').split(' ').filter(Boolean);
  const C6T = CFG.C6 && Array.isArray(CFG.C6.word_t) && CFG.C6.word_t.length === C6W.length && !C.placeholder ? CFG.C6.word_t : null;
  const PW = (() => { const L = C6W.map((w) => w.length + 1), tot = L.reduce((p, q) => p + q, 0); let acc = 0; const a = .05, b = Math.max(a + 1, C.end - C.start - .6);
    return C6W.map((w, k) => { const v = C6T ? C6T[k] : lerp(a, b, acc / tot); acc += L[k]; const lw = w.toLowerCase().replace(/[^a-z]/g, '');
      return { w, t: C.start + v, gold: (k === 2 || k === 3) && /^(no|drug)$/.test(lw) || /^(one|year|of|life)$/.test(lw) && k > 10 && k < 17 }; }); })();
  const LOWER = 'INSILICO MEDICINE · ORIGINAL AUDIO · BIOCENTURY 2026';
  const VL = { y: 650, x0: 160, x1: 1760 };   // the voice line = the time axis of 5.32 (c14 starts on it)
  const H_ = { id: '5.28', pre: 0, out: { k: 'cut' },   // the clip edge: c14 5.32 starts on the same flat line
    draw(ctx, t, s) {
      const plate = span(t, C.start - .6, C.start + .2), endK = span(t, C.end - .15, C.end + .6);
      K.night(ctx, t, { dawn: lerp(.9, .55, sineIO(span(t, t31, C.start))), glow: [960, lerp(470, VL.y, plate), 1000, .32], stars: Math.round(18 + 12 * plate), seed: 531 });
      K.dust(ctx, 531, 90, 960, 520, 900, 380, t, .7 * (1 - .55 * endK));   // critic: a little dust stays alive on the flat line (no frozen frames before the cut)
      // the camera drifts slowly back from the iris until the voice plate opens (1.05 → 1: no frozen frames on the quiet question)
      const zH = 1 + .14 * (1 - sineIO(span(t, s.a - .3, s.a + 3.6))) + .03 * (1 - span(t, s.a, C.start - .6)); ctx.save(); K.zoomAt(ctx, zH, 1340, 430); ctx.translate(0, 10 * Math.sin(t * .9));
      // WHICH | WHEN: the question in two halves
      const qa = span(t, tWhich - .4, tWhich + .2) * (1 - span(t, tMan - .4, tMan + .3)), split = sineIO(span(t, tMan - .4, tMan + .5));
      if (qa > 0) { ctx.save(); ctx.globalAlpha *= qa;
        const lx = 1080 - 260 * split, rx = 1600 + 260 * split, wl = span(t, tWhen - .3, tWhen + .3);
        ctx.fillStyle = rgba(P.cream, .35); ctx.fillRect(1338, 220 + (1 - expoOut(span(t, tHalf - .3, tHalf + .4))) * 220, 4, 500 * expoOut(span(t, tHalf - .3, tHalf + .4)));
        K.big(ctx, 'WHICH', lx, 380, 132, span(t, tWhich - .3, tWhich + .3), { align: 'center', glow: false, col: mixHex(P.cream, '#9aa3cf', wl * .6) });
        K.big(ctx, 'WHEN', rx, 380, 132, span(t, tHalf - .1, tHalf + .4), { align: 'center', glow: false, col: wl > .02 ? GOLDT : P.cream });
        if (wl > 0) halo(ctx, rx, 340, 300, .35 * wl, GOLD.base, GOLD.core);
        // the four icons under WHICH (the list of the mirror), large, two by two; each with its word
        ['eye', 'skin', 'thymus', 'muscle'].forEach((ic, i) => { const ia = span(t, tWhich + i * .12, tWhich + .4 + i * .12) * (1 - wl * .45), ix = lx - 95 + (i % 2) * 190, iy = 500 + Math.floor(i / 2) * 150;
          K.organIcon(ctx, ic, ix, iy, 92, { a: ia, col: P.cream }); caps(ctx, ['EYES', 'SKIN', 'THYMUS', 'MUSCLE'][i], ix, iy + 70, ia * .8, { size: 20, col: '#c4cff6', align: 'center', spacing: .2 }); });
        // under WHEN (5.29): a dashed time line runs out to a gold "?" (the half nobody has answered yet)
        const wt = span(t, tWhen - .2, tWhen + .8); if (wt > 0) { ctx.save(); ctx.globalAlpha *= wt; ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 20; ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(rx - 200, 560); ctx.lineTo(rx - 200 + 380 * expoOut(wt), 560); ctx.stroke(); ctx.restore();
          for (let k = 0; k < 5; k++) { const kk = span(wt, k * .15, k * .15 + .3); ctx.fillStyle = rgba(P.cream, .7 * kk); ctx.fillRect(rx - 200 + k * 80 - 2, 546, 4, 28); }
          K.T(ctx, '?', rx + 222, 590, { size: 110, serif: true, col: GOLDT, a: span(wt, .6, 1) * (1 - span(t, tToday - .6, tToday - .1)), align: 'center' }); }
        // 5.30 the sheet TODAY falls in under WHEN and is struck: NOT TODAY
        const cu = span(t, tToday - .55, tToday - .05); if (cu > 0) { K.calSheet(ctx, rx, 580, 230, { u: cu, word: 'TODAY', head: 'DATE', rot: -.04 });
          K.strike(ctx, rx - 96, 616, 192, span(t, tToday + .05, tToday + .4), { col: GOLD.shade, lw: 10, tilt: -.1 });
          caps(ctx, 'NOT TODAY', rx, 760, span(t, tToday + .2, tToday + .6), { size: 34, col: GOLD.lit, align: 'center', spacing: .24 }); }
        ctx.restore(); }
      // 5.31 his machines: three cyan discs (they designed rentosertib), gone as the plate opens
      const dm = span(t, tMach - .3, tMach + .5) * (1 - span(t, C.start - .9, C.start - .1));
      if (dm > 0) [[1240, 330, 64], [1480, 280, 48], [1700, 350, 56]].forEach(([x, y, rr], k) => K.ai(ctx, x, y, rr, t + k, { a: dm * span(t, tMach - .2 + k * .15, tMach + .5 + k * .15), think: .35 }));
      const mol = span(t, tRento - .2, tRento + .5) * (1 - span(t, C.start - .9, C.start - .1));
      if (mol > 0) { ctx.save(); ctx.globalAlpha *= mol; ctx.strokeStyle = CY.lit; ctx.lineWidth = 4; const hx = 1480, hy = 520, R0 = 46; ctx.beginPath(); for (let i = 0; i <= 6; i++) { const a = i / 6 * Math.PI * 2 + Math.PI / 6; ctx.lineTo(hx + Math.cos(a) * R0, hy + Math.sin(a) * R0); } ctx.stroke();
        ctx.beginPath(); ctx.moveTo(hx + R0 * .87, hy - R0 * .5); ctx.lineTo(hx + R0 * 1.9, hy - R0); ctx.lineTo(hx + R0 * 2.8, hy - R0 * .5); ctx.moveTo(hx - R0 * .87, hy + R0 * .5); ctx.lineTo(hx - R0 * 1.8, hy + R0); ctx.stroke();
        for (const [dx, dy] of [[1.9, -1], [2.8, -.5], [-1.8, 1]]) { ctx.fillStyle = CY.base; ctx.beginPath(); ctx.arc(hx + dx * R0, hy + dy * R0, 9, 0, 7); ctx.fill(); }
        caps(ctx, 'RENTOSERTIB · DESIGNED BY AI', hx, hy + 112, 1, { size: 26, col: CY.lit, align: 'center', spacing: .2 }); ctx.restore();
        [[1240, 330], [1480, 280], [1700, 350]].forEach(([x, y]) => { ctx.save(); ctx.globalAlpha *= mol * .5; ctx.setLineDash([5, 7]); ctx.strokeStyle = CY.lit; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y + 60); ctx.lineTo(1480, 470); ctx.stroke(); ctx.restore(); }); }
      ctx.restore();
      // the name card: big on 5.31, slides into the lower third of the voice plate, gone before the line flattens
      const nu = span(t, tMan - .2, tMan + .5) * (1 - span(t, C.end - .1, C.end + .4)), slide = sineIO(span(t, C.start - .6, C.start + .4));
      if (nu > 0) { const x = 112, y = lerp(560, 772, slide), size = lerp(76, 52, slide);
        ctx.fillStyle = rgba(GOLD.lit, K.rise(nu)); ctx.fillRect(x - 26, y - size * .9, 5, size * 1.85 * K.rise(nu));
        K.big(ctx, 'Alex Zhavoronkov', x, y, size, nu, { glow: false, col: P.cream });
        caps(ctx, slide < .5 ? 'HIS MACHINES DESIGNED RENTOSERTIB' : LOWER, x + 2, y + size * .7 + 6, span(nu, .25, 1) * (1 - 4 * slide * (1 - slide)), { size: lerp(22, 20, slide), col: GOLD.lit, spacing: .16 }); }
      // the voice plate (C6): his words rise at speaking pace; the voice line follows him and flattens at the end
      if (plate > 0) {
        ctx.save(); ctx.globalAlpha *= plate;
        const size = PW.length <= 26 ? 74 : 62, x0 = 160, wmax = 1560, txt = PW.map((p) => p.w).join(' '), lines = K.wrap(txt, size, wmax), lh = size * 1.26, y0 = PW.length <= 26 ? 280 : 250,   // 24.12.: real C6 cut 24 words: bigger type
        wa = 1 - span(t, C.end - .05, C.end + .45); let n = 0;
        K.T(ctx, '“', x0 - 64, y0 + 20, { size: 150, serif: true, col: GOLD.lit, a: .55 * wa });
        if (wa > 0) lines.forEach((ln, i) => { let xx = x0; for (const wd of ln.split(' ')) { const p = PW[n] || { t: C.end, gold: false }, k = span(t, p.t - .1, p.t + .35) * wa; if (k > 0) K.maskLine(ctx, [[wd, 0]], xx, y0 + i * lh, size, K.rise(k), { glow: false, col: p.gold ? GOLDT : P.cream }); xx += K.measure(wd + ' ', size, true); n++; } });
        let act = 0; for (const p of PW) act += Math.exp(-((t - p.t - .12) ** 2) / .03); act = Math.min(1.2, act) * (1 - endK);
        ctx.strokeStyle = rgba(AMBER.lit, .8); ctx.lineWidth = 3; ctx.beginPath();
        for (let x = VL.x0; x <= VL.x1; x += 6) { const env = Math.sin(Math.PI * (x - VL.x0) / (VL.x1 - VL.x0)), y = VL.y + env * (act * 34 * Math.sin(x * .045 + t * 13) * Math.sin(x * .011 - t * 3) + 2 * (1 - endK) * Math.sin(x * .02 + t)); x === VL.x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
        halo(ctx, 960, VL.y, 500, (.12 + .12 * act) * (1 - .6 * endK), AMBER.base, AMBER.core);
        // after the last word: one soft glint runs along the flat line (the voice becomes the time axis of 5.32), gone before the match cut
        { const gu = span(t, C.end + .15, s.b - .05); if (gu > 0 && gu < 1) { const gx = lerp(VL.x0, VL.x1, sineIO(gu)), ga = Math.sin(Math.PI * gu); halo(ctx, gx, VL.y, 90, .55 * ga, GOLD.lit, GOLD.core); ctx.fillStyle = rgba(GOLD.core, .9 * ga); ctx.beginPath(); ctx.arc(gx, VL.y, 5, 0, 7); ctx.fill(); } }
        caps(ctx, 'ORIGINAL AUDIO', VL.x1, VL.y + 50, 1 - endK, { size: 16, col: rgba(AMBER.lit, .8), align: 'right', spacing: .24 });
        ctx.restore();
      }
      K.sayAll(ctx, t, [   // echoes in order: each leaves before the next rises (no two lines on top of each other)
        { a: tHalf - .5, b: t29 + .05, big: 'Only half', big2: 'of the question', size: 80, y: 300, x: 110 },
        { a: tWhen - .3, b: t30 + .1, big: [['The other half: ', null]], big2: [['when', GOLDT]], size: 76, y: 300 },
        { a: tToday - .3, b: tMan - .3, big: [['Not ', null], ['today', GOLDT]], size: 92, y: 330 },
      ]);
    } };

  return [E, F, G_, H_];
}
