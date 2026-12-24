// Film 117 · c06 · Builder B1 · CH 2 · the second window: the eye photo, the optician, Zhavoronkov (C7 voice), aging clocks as rulers
// rows 2.28–2.40 + C7 · ~3:18.3–4:28.7 (anchor on row ids / s.w(phrase) / Tm.clip('C7') only; the real C7 cut is ~16 s, the slot moves)
// STATUS (B1, 23.12.): built. ONE world for 2.28–2.35: the optician's shop on a winter morning; its eye camera has a monitor (MON).
//   Q1 (2.28–2.33) the iris of c05 opens straight onto the monitor (camera = monitor fills the frame): a dark round window, the vessel
//      tree grows out of the optic disc (VESSELS + NERVES · NO CUTTING) → a photo frame, the cyan disc reads it, EYE AGE rolls to 66 →
//      a ruler: CALENDAR 60, the eye marker 66, a GAP bracket → pull back: it is the screen of an eye camera at the optician, you lean to
//      the lens, morning light from the shop window → FLASH, three dots wait on the screen, a slip rises: NEW PRESCRIPTION −1.25 and
//      next to it EYE AGE 58 (gold) – push onto the slip.
//   Q2 (2.34 → C7 → 2.35) the shop sinks into night, ALEX ZHAVORONKOV rises as a name card, his machines as three cyan discs, a doctor
//      whose thought bubble "?" pops on "rude" → C7 is AUDIO ONLY (the source picture is a podcast title card, never shown): our own
//      voice plate – his words rise at speaking pace over an amber voice line, the name card slides into the lower third
//      ALEX ZHAVORONKOV · INSILICO MEDICINE · ORIGINAL AUDIO · BIOCENTURY 2026 (clips-kandidaten.json: BioCentury Show ep. 127, 18.12.2026) →
//      2.35 a card: the needle is struck out, the camera flash stays (NO NEEDLE). No cut anywhere: the plate lives inside this one shot.
//   Q3 (2.36–2.40) a big 60 breaks into eleven small numbers → they fly onto eleven rulers (A SET OF READINGS) → AGING CLOCKS over them →
//      a birth certificate with a fixed date beside ONE ruler whose marker slides both ways (A CLOCK CAN MOVE) → the marker races ahead,
//      its gold trail becomes THE MR2 BAR: 520 × 40 centred on (960, 540), alone in the night at the cut (form rhyme: B2's rusted bolt, 3.01).
// IN : iris from c05's round lab window (722, 450; motion critic 24.12., was 800, 440)  ·  OUT: MR2 HARD CUT at T.MR(2) on the gold bar
import * as K from '../lib/f117_kit.mjs';
const { P, W, H, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, rise, big, caps, GOLD, AMBER, CY, ASH, DAWN, camKeys, withCam, camPt } = K;
import fs from 'node:fs';
let CFG = {}; try { CFG = JSON.parse(fs.readFileSync(new URL('../audio/clips_cfg.json', import.meta.url), 'utf8')); } catch {}

// ---- the optician's shop (world = screen at rest)
const FLOOR = 860, MON = [1230, 300, 320, 180], LENS = [1140, 548], SLIP = [1060, 630, 170], YOUX = 960, YOUH = 360;
const ZM = 1920 / MON[2], MONC = [MON[0] + MON[2] / 2, MON[1] + MON[3] / 2];
function inMon(ctx, fn) { ctx.save(); ctx.beginPath(); ctx.rect(MON[0], MON[1], MON[2], MON[3]); ctx.clip(); ctx.translate(MON[0], MON[1]); ctx.scale(MON[2] / 1920, MON[2] / 1920); fn(ctx); ctx.restore(); }
function glasses(ctx, x, y, s, col) { ctx.strokeStyle = col; ctx.lineWidth = s * .09; ctx.beginPath(); ctx.ellipse(x - s * .55, y, s * .42, s * .3, 0, 0, 7); ctx.moveTo(x + s * .97, y); ctx.ellipse(x + s * .55, y, s * .42, s * .3, 0, 0, 7); ctx.moveTo(x - s * .13, y - s * .05); ctx.quadraticCurveTo(x, y - s * .16, x + s * .13, y - s * .05); ctx.stroke(); }
function shop(ctx, t, o = {}) {
  ctx.fillStyle = K.lin(ctx, 0, 0, 0, FLOOR, [[0, '#1c1a4a'], [.7, '#33284e'], [1, '#43304a']]); ctx.fillRect(-200, -200, 2400, FLOOR + 200);
  // the shop window: winter morning light
  const [wx, wy, ww, wh] = [70, 130, 520, 600];
  ctx.fillStyle = K.lin(ctx, 0, wy, 0, wy + wh, [[0, '#6a6aa8'], [.55, DAWN.low], [1, '#f0c890']]); ctx.fillRect(wx, wy, ww, wh);
  ctx.fillStyle = rgba('#ffffff', .1); for (let i = 0; i < 40; i++) { const rr = ((i * 7919) % 97) / 97, q = ((i * 3571) % 89) / 89; ctx.beginPath(); ctx.arc(wx + rr * ww, wy + ((q * wh + t * 18 * (.6 + rr)) % wh), 2 + rr * 2, 0, 7); ctx.fill(); }   // snow
  ctx.strokeStyle = '#2a2450'; ctx.lineWidth = 14; ctx.strokeRect(wx, wy, ww, wh); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.moveTo(wx, wy + wh * .42); ctx.lineTo(wx + ww, wy + wh * .42); ctx.stroke();
  K.halo(ctx, wx + ww / 2, wy + wh * .6, 620, .28, DAWN.low, DAWN.sun);
  ctx.save(); ctx.translate(wx + ww * .5, FLOOR); ctx.scale(1, .18); ctx.fillStyle = K.rad(ctx, 0, 0, 800, [[0, rgba(DAWN.sun, .3)], [1, rgba(DAWN.sun, 0)]]); ctx.fillRect(-800, -800, 1600, 1600); ctx.restore();
  // shelves of frames on the right wall
  for (const sy of [250, 380, 510]) { ctx.fillStyle = '#241c44'; ctx.fillRect(1620, sy, 280, 10); for (let i = 0; i < 3; i++) glasses(ctx, 1670 + i * 90, sy - 22, 34, rgba('#d8c8f0', .45)); }
  ctx.fillStyle = K.lin(ctx, 0, FLOOR, 0, FLOOR + 220, [[0, '#2a1f40'], [1, '#120c26']]); ctx.fillRect(-200, FLOOR, 2400, 400);
  // the table and the eye camera
  ctx.fillStyle = '#1a1438'; ctx.fillRect(1040, 640, 540, 26); ctx.fillRect(1070, 666, 20, FLOOR - 666); ctx.fillRect(1530, 666, 20, FLOOR - 666);
  ctx.fillStyle = K.lin(ctx, 1150, 500, 1380, 640, [[0, '#d9dcef'], [1, '#9aa0c4']]); ctx.beginPath(); ctx.roundRect(1150, 488, 230, 152, 18); ctx.fill();
  ctx.fillStyle = '#20264e'; ctx.beginPath(); ctx.arc(LENS[0] + 10, LENS[1], 26, 0, 7); ctx.fill(); ctx.fillStyle = '#0b0f2a'; ctx.beginPath(); ctx.arc(LENS[0] + 6, LENS[1], 14, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(CY.base, .5 + .2 * Math.sin(t * 2)); ctx.beginPath(); ctx.arc(LENS[0] + 2, LENS[1] - 4, 4, 0, 7); ctx.fill();
  ctx.strokeStyle = '#8f95bd'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(1340, 488); ctx.lineTo(1380, MON[1] + MON[3] + 6); ctx.stroke();
  ctx.fillStyle = '#141838'; ctx.beginPath(); ctx.roundRect(MON[0] - 12, MON[1] - 12, MON[2] + 24, MON[3] + 24, 10); ctx.fill();
  // the slip printer at the left of the table
  ctx.fillStyle = '#b8bcd8'; ctx.fillRect(SLIP[0] - 4, SLIP[1] - 8, SLIP[2] + 8, 20);
}
function eyeScreen(ctx, t, s, T0) {   // the monitor content in its own 1920 × 1080 space
  const { tWin, tBack, tDir, tPhoto, tEst, tGap, tCal } = T0;
  ctx.fillStyle = '#060a22'; ctx.fillRect(0, 0, 1920, 1080);
  ctx.fillStyle = K.rad(ctx, 1220, 500, 700, [[0, rgba('#1a2466', .6)], [1, rgba('#060a22', 0)]]); ctx.fillRect(0, 0, 1920, 1080);
  const FX = 1220, FY = 500, FR = 330, du = span(t, tWin - .3, tWin + .8), photo = sineIO(span(t, tPhoto - .4, tPhoto + .5));
  if (photo > 0) { ctx.save(); ctx.translate(FX, FY); ctx.rotate(-.03 * photo); ctx.fillStyle = rgba('#03061a', .5 * photo); ctx.fillRect(-FR - 40 + 14, -FR - 40 + 20, FR * 2 + 80, FR * 2 + 120); ctx.fillStyle = rgba('#efe6d0', photo); ctx.fillRect(-FR - 40, -FR - 40, FR * 2 + 80, FR * 2 + 120);
    caps(ctx, 'RETINA · RIGHT EYE', -FR - 10, FR + 62, photo, { size: 22, col: '#5a4a35', spacing: .18 }); ctx.restore(); }
  ctx.save(); if (photo > 0) { ctx.translate(FX, FY); ctx.rotate(-.03 * photo); ctx.translate(-FX, -FY); }
  // motion critic 24.12.: the iris out of c05's lit round window landed on an almost black frame. The window's amber light now carries in:
  // a warm round glow stands where the eye will be and dims as the fundus appears
  const pre = 1 - span(t, tWin + .1, tWin + 1.4); if (pre > 0) { K.halo(ctx, FX, FY, FR * 1.25, .5 * pre, AMBER.base, AMBER.core); ctx.fillStyle = K.rad(ctx, FX, FY, FR, [[0, rgba(AMBER.lit, .55 * pre)], [.7, rgba(AMBER.shade, .35 * pre)], [1, rgba(AMBER.deep, 0)]]); ctx.beginPath(); ctx.arc(FX, FY, FR, 0, 7); ctx.fill(); }
  ctx.save(); ctx.globalAlpha *= .28 + .3 * pre; K.fundus(ctx, t, FX, FY, FR, { u: Math.max(du, .35 * pre) }); ctx.restore();
  const grow = sineIO(span(t, tBack - .2, tDir + .6)), od = [FX + FR * .32, FY - FR * .05];
  if (grow > 0) { ctx.save(); ctx.beginPath(); ctx.arc(od[0], od[1], 20 + grow * FR * 1.5, 0, 7); ctx.clip(); K.fundus(ctx, t, FX, FY, FR, { u: 1, read: span(t, tEst - .6, tEst + .8), scan: span(t, tPhoto + .5, tPhoto + 2.2) > 0 && span(t, tPhoto + .5, tPhoto + 2.2) < 1 ? span(t, tPhoto + .5, tPhoto + 2.2) : -1 }); ctx.restore(); }
  ctx.restore();
  const au = span(t, tPhoto + .2, tPhoto + .8); if (au > 0) K.ai(ctx, 820, 200, 54, t, { a: au, think: span(t, tPhoto + .5, tEst + .5) * (1 - span(t, tEst + .5, tEst + 1)) });
  // the readout: EYE AGE rolls to 66, then the ruler with the calendar line and the gap
  const eu = span(t, tEst - .3, tEst + .3); if (eu > 0) K.ageStamp(ctx, t, 120, 500, { u: eu, from: 20, to: 66, k: span(t, tEst - .2, tEst + 1.4), size: 150, label: 'ESTIMATED AGE · EYE', col: '#f3ead6' });
  const gu = span(t, tGap - .4, tGap + .6); if (gu > 0) { const out = K.ageRuler(ctx, t, 120, 700, 640, { u: gu, min: 40, max: 80, ref: 60, v: 66, ghost: 60, label: 'EYE 66', col: ASH.lit, nums: true, numSize: 28, labSize: 34, h: 9, r: 15 });   // motion critic 24.12.: 40–80 (was 20–90) so the 6-year gap is ~100 px, not 55
    caps(ctx, 'CALENDAR 60', out.X(60), 776, span(gu, .4, 1), { size: 26, col: CY.lit, align: 'center', spacing: .16 });
    const bu = span(t, tCal - .2, tCal + .5); if (bu > 0) { const x0 = out.X(60), x1 = out.X(66), yb = 620; ctx.strokeStyle = rgba(GOLD.lit, bu); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, yb + 16); ctx.lineTo(x0, yb); ctx.lineTo(x0 + (x1 - x0) * expoOut(bu), yb); if (bu > .9) ctx.lineTo(x1, yb + 16); ctx.stroke(); caps(ctx, 'GAP + 6', (x0 + x1) / 2, yb - 18, bu, { size: 32, col: GOLD.lit, align: 'center', spacing: .2 }); } }
}
// slip (prescription + the second number), x centre-left, rises from the printer
function slip(ctx, t, u, tNum) {
  if (u <= 0) return; const [x, y, w] = SLIP, h = 250 * expoOut(u);
  ctx.save(); ctx.beginPath(); ctx.rect(x - 10, y - h - 4, w + 20, h + 4); ctx.clip();
  ctx.fillStyle = '#f3ead6'; ctx.fillRect(x, y - 250, w, 250); const yy = y - 250;
  caps(ctx, 'NEW PRESCRIPTION', x + 14, yy + 32, 1, { size: 12, col: '#5a4a35', spacing: .14 }); K.T(ctx, 'R −1.25', x + 14, yy + 66, { size: 22, weight: 600, col: '#2a2236' }); K.T(ctx, 'L −1.00', x + 14, yy + 94, { size: 22, weight: 600, col: '#2a2236' });
  ctx.fillStyle = rgba('#5a4a35', .4); ctx.fillRect(x + 14, yy + 116, w - 28, 2);
  const nu = span(t, tNum - .2, tNum + .5); caps(ctx, 'EYE AGE', x + 14, yy + 150, nu, { size: 12, col: GOLD.shade, spacing: .2 });
  if (nu > 0) { K.halo(ctx, x + 60, yy + 200, 70, .45 * nu, GOLD.base, GOLD.core); K.T(ctx, '58', x + 14, yy + 222, { size: 64, serif: true, col: GOLD.shade, a: nu }); }
  ctx.restore();
}
// icons for 2.35
function syringe(ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(-.7); ctx.strokeStyle = col; ctx.lineWidth = s * .06; ctx.lineCap = 'round'; ctx.strokeRect(-s * .5, -s * .12, s * .7, s * .24); ctx.beginPath(); ctx.moveTo(s * .2, 0); ctx.lineTo(s * .62, 0); ctx.moveTo(-s * .5, 0); ctx.lineTo(-s * .7, 0); ctx.moveTo(-s * .7, -s * .14); ctx.lineTo(-s * .7, s * .14); for (let i = 1; i < 4; i++) { ctx.moveTo(-s * .5 + i * s * .17, -s * .12); ctx.lineTo(-s * .5 + i * s * .17, -s * .02); } ctx.stroke(); ctx.restore(); }
function camIcon(ctx, x, y, s, col, flash) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = s * .06; ctx.beginPath(); ctx.roundRect(x - s * .5, y - s * .3, s, s * .62, s * .08); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y + s * .02, s * .18, 0, 7); ctx.stroke(); ctx.strokeRect(x - s * .2, y - s * .42, s * .24, s * .12);
  if (flash > 0) { K.halo(ctx, x + s * .34, y - s * .44, s * .5, .7 * flash, GOLD.base, GOLD.core); ctx.strokeStyle = rgba(GOLD.lit, flash); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(x + s * .34 + Math.cos(a) * s * .14, y - s * .44 + Math.sin(a) * s * .14); ctx.lineTo(x + s * .34 + Math.cos(a) * s * .3, y - s * .44 + Math.sin(a) * s * .3); ctx.stroke(); } } ctx.restore(); }

export default async function c06(Tm, R) {
  const r = (id) => R[id];
  // ================================================================ Q1 the eye photo → the optician (2.28–2.33)
  const G = (ph, after, fb) => { try { return Tm.G(ph, 0, after); } catch { return fb; } };
  const t32 = r('2.32'), t33 = r('2.33'), tSec = G('second number', t33 - 1, t33 + 5.5);
  const cam1 = camKeys([[r('2.28') - 2, ZM, MONC[0], MONC[1], 960, 540], [t32 - .1, ZM, MONC[0], MONC[1], 960, 540], [t32 + 2.4, 1, 960, 560, 960, 540], [tSec - .8, 1.02, 960, 560, 960, 540],
    [tSec + 1.3, 2.1, SLIP[0] + SLIP[2] / 2, SLIP[1] - 130, 1250, 520], [r('2.34') + 2, 2.14, SLIP[0] + SLIP[2] / 2, SLIP[1] - 130, 1250, 520]]);
  const T0 = { tWin: G('window', r('2.28') - .5, r('2.28') + 1.4), tBack: G('back of your eye', r('2.29') - .5, r('2.29') + .2), tDir: G('directly', r('2.29'), r('2.29') + 5), tPhoto: G('single photo', r('2.30') - .5, r('2.30') + 1.8),
    tEst: G('estimate your age', r('2.30'), r('2.30') + 3.4), tGap: G('ahead of the calendar', r('2.31') - .5, r('2.31') + 1.4), tCal: G('that gap', r('2.31'), r('2.31') + 3) };
  const scene1 = (ctx, t, c, o = {}) => {
    const tFl = G('flash of light', t33 - .5, t33 + .3), tWait = G('waiting', t33, t33 + 2.2);
    withCam(ctx, c, () => {
      shop(ctx, t);
      inMon(ctx, (m) => { eyeScreen(m, t, null, T0); const wd = span(t, tFl + .4, tFl + .7) * (1 - span(t, tSec - .5, tSec)); if (wd > 0) { m.fillStyle = rgba('#060a22', .75 * wd); m.fillRect(0, 0, 1920, 1080); for (let i = 0; i < 3; i++) { const q = .5 + .5 * Math.sin(t * 5 - i * .9); m.fillStyle = rgba(CY.lit, wd * (.3 + .7 * q)); m.beginPath(); m.arc(860 + i * 100, 540, 26, 0, 7); m.fill(); } } });
      const lean = sineIO(span(t, t32 + .6, t32 + 2)); const br = 1 + .008 * Math.sin(t * 1.4);
      K.du(ctx, YOUX + 18 * lean, FLOOR, YOUH * br, { view: 'side', dir: 1, hood: false, light: -1, back: .25, rim: DAWN.sun, pose: 'look' });
      const fl = span(t, tFl - .05, tFl + .05) * (1 - span(t, tFl + .1, tFl + .7)); if (fl > 0) { K.halo(ctx, LENS[0], LENS[1], 260, fl, GOLD.base, '#ffffff'); ctx.fillStyle = rgba('#fff8e6', .35 * fl); ctx.fillRect(-500, -500, 3000, 2200); }
      slip(ctx, t, span(t, tSec - 1.4, tSec - .2), tSec);
    });
  };
  const Q1 = { id: '2.28', out: { k: 'cut' },
    draw(ctx, t, s) {
      const c = cam1(t); scene1(ctx, t, c);
      K.say(ctx, t, { a: T0.tWin - .2, b: Math.min(r('2.29') + .1, T0.tBack - .25), big: 'Another window', size: 84, y: 300 });
      K.say(ctx, t, { a: T0.tBack - .1, ca: s.w('without cutting', 0, r('2.29') + 5.4), b: r('2.30') - .05, big: 'The back of your eye', caps: 'BLOOD VESSELS + NERVES · NO CUTTING', size: 76, y: 200 });
      K.say(ctx, t, { a: T0.tPhoto - .1, b: r('2.31') - .05, big: 'One photo', size: 80, y: 200 });
      K.say(ctx, t, { a: T0.tCal - .2, ca: s.w('your health', 0, r('2.31') + 4.2), b: t32 - .1, big: 'The gap', caps: 'TENDS TO FOLLOW YOUR HEALTH', size: 80, y: 200 });
      K.say(ctx, t, { a: s.w('optician', 0, t32 + .8) - .2, b: t33 + .2, big: 'At the optician', caps: 'ONE MORNING', size: 80, y: 960 - 760, x: 650 });
      K.say(ctx, t, { a: tSec - .1, ca: s.w('nobody', 0, tSec + 1), b: r('2.34') - .05, big: 'A second number', caps: 'NOBODY HAS EVER SHOWN YOU', size: 80, y: 260 });
    } };

  // ================================================================ Q2 Zhavoronkov · C7 (audio only, our voice plate) · no needle (2.34 → C7 → 2.35)
  const C = Tm.clip('C7') || { start: r('2.34') + 8.5, end: r('2.34') + 20.5 }, cfg = CFG.C7 || {};
  const quote = cfg.transcript || '', words = quote.split(' ').filter(Boolean), YEAR = cfg.year || '2026';
  const LOWER = `INSILICO MEDICINE · ORIGINAL AUDIO · BIOCENTURY ${YEAR}`;
  // word times: clips_cfg 'word_t' (start of every word in s from the first sample of the cut, forced alignment on the real C7 cut, 24.12.),
  // else the cut's cues if they carry times ([[sec, text]]), otherwise spread over the slot by letters (speaking pace)
  const wordT = (() => { const a = C.start + .35, b = Math.max(a + 1, C.end - .9), L = words.map((w) => w.length + 2), tot = L.reduce((p, q) => p + q, 0); let acc = 0;
    if (!C.placeholder && Array.isArray(cfg.word_t) && cfg.word_t.length === words.length) return cfg.word_t.map((v) => C.start + v);
    const cues = Array.isArray(cfg.cues) && Array.isArray(cfg.cues[0]) ? cfg.cues : null;
    if (cues) { const out = []; cues.forEach(([sec, txt], i) => { const n = txt.split(' ').filter(Boolean).length, s0 = C.start + sec, s1 = cues[i + 1] ? C.start + cues[i + 1][0] : b; for (let k = 0; k < n; k++) out.push(lerp(s0, s1, k / n)); }); return out; }
    return words.map((w, i) => { const v = lerp(a, b, acc / tot); acc += L[i]; return v; }); })();
  const Q2 = { id: '2.34', out: { k: 'cut' },
    draw(ctx, t, s) {
      const t34 = r('2.34'), t35 = r('2.35'), tName = s.w('zhavoronkov', 0, t34 + .3), tRude = s.w('rude', 0, t34 + 5.6), tNeed = s.w('needle', 0, t35 + 4.5);
      const night = span(t, t34, t34 + 1.4), toQ3 = span(t, r('2.36') - .9, r('2.36') - .05);
      scene1(ctx, t, cam1(t)); ctx.fillStyle = rgba('#060a24', .93 * night); ctx.fillRect(-50, -50, W + 100, H + 100);
      // motion critic 24.12.: the optician stayed as a 7 % ghost under the whole voice plate (a double image for ~20 s): under the plate the
      // ground is the clean night of the film, the shop is gone
      const gone = span(t, C.start - 1.2, C.start - .2); if (gone > 0) { ctx.save(); ctx.globalAlpha *= gone; K.night(ctx, t, { glow: [960, 600, 1000, .3], stars: 40, seed: 31 }); ctx.restore(); }
      if (toQ3 > 0) { ctx.save(); ctx.globalAlpha *= toQ3; K.night(ctx, t, { glow: [960, 480, 1000, .38], stars: 40, seed: 31 }); K.dust(ctx, 31, 90, 960, 520, 820, 380, t, .7); K.ageStamp(ctx, t, 330, 600, { u: span(t, r('2.36') - .25, r('2.36') + .45), from: 60, to: 60, size: 230, align: 'center', label: 'CALENDAR' }); ctx.restore(); }   // melts into Q3's night
      const plate = span(t, C.start - .6, C.start + .2) * (1 - span(t, C.end - .1, C.end + .5));
      // his machines and the doctor's bubble (before the clip)
      const pre = span(t, t34 + .6, t34 + 1.6) * (1 - span(t, C.start - .8, C.start - .1));
      if (pre > 0) { [[1200, 250, 56], [1430, 210, 42], [1640, 270, 50]].forEach(([x, y, rr], k) => K.ai(ctx, x, y, rr, t + k, { a: pre * span(t, t34 + .6 + k * .2, t34 + 1.4 + k * .2), think: .2 }));
        ctx.save(); ctx.globalAlpha *= pre; K.person(ctx, 1500, 860, 300, { view: 'front', light: -1, back: .3, rim: '#cfd8ff' }); ctx.restore();
        const pop = span(t, tRude - .1, tRude + .45), bx = 1640, by = 470;
        if (pop < 1) { ctx.save(); ctx.globalAlpha *= pre * (1 - pop); const k = 1 + .3 * pop; ctx.fillStyle = rgba('#e6ecff', .9); for (const [dx, dy, rr] of [[0, 0, 62], [-50, 16, 44], [52, 14, 46], [-22, -30, 42], [26, -32, 44]]) { ctx.beginPath(); ctx.arc(bx + dx * k, by + dy * k, rr * k, 0, 7); ctx.fill(); }
          ctx.beginPath(); ctx.arc(1560, 560, 10, 0, 7); ctx.arc(1535, 600, 6, 0, 7); ctx.fill(); K.T(ctx, '?', bx, by + 26, { size: 76, serif: true, col: '#2a3474', align: 'center' }); ctx.restore(); }
        if (pop > 0 && pop < 1) for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, d = 60 + 130 * expoOut(pop); ctx.fillStyle = rgba('#e6ecff', .8 * (1 - pop) * pre); ctx.beginPath(); ctx.arc(bx + Math.cos(a) * d, by + Math.sin(a) * d * .8, 6 * (1 - pop), 0, 7); ctx.fill(); }
      }
      // the name card: big on 2.34, then it slides into the lower third of the voice plate
      const nu = span(t, tName - .3, tName + .5) * (1 - span(t, t35 + .2, t35 + .8)), slide = sineIO(span(t, C.start - .6, C.start + .4));
      if (nu > 0) { const x = 112, y = lerp(470, 772, slide), size = lerp(72, 52, slide);
        ctx.fillStyle = rgba(GOLD.lit, rise(nu)); ctx.fillRect(x - 26, y - size * .9, 5, size * 1.85 * rise(nu));
        big(ctx, 'Alex Zhavoronkov', x, y, size, nu, { glow: false, col: P.cream });
        caps(ctx, slide < .5 ? 'FOUNDER · INSILICO MEDICINE · BUILDS AGING CLOCKS' : LOWER, x + 2, y + size * .7 + 6, span(nu, .25, 1) * (1 - 4 * slide * (1 - slide)), { size: lerp(22, 20, slide), col: GOLD.lit, spacing: .16 }); }
      // the voice plate (C7): his words rise at speaking pace over an amber voice line
      if (plate > 0) {
        ctx.save(); ctx.globalAlpha *= plate;
        const size = words.length <= 26 ? 74 : 58, x0 = 160, wmax = 1560, lines = K.wrap(quote, size, wmax), lh = size * 1.26, y0 = words.length <= 26 ? 290 : 250; let n = 0;   // 24.12.: the real C7 cut is one sentence (21 words, 2 lines): bigger type, the plate stays full
        K.T(ctx, '“', x0 - 64, y0 + 20, { size: 150, serif: true, col: GOLD.lit, a: .55 });
        lines.forEach((ln, i) => { let xx = x0; for (const wd of ln.split(' ')) { const tw = wordT[n] ?? C.end, k = span(t, tw - .1, tw + .35); if (k > 0) K.maskLine(ctx, [[wd, 0]], xx, y0 + i * lh, size, K.rise(k), { glow: false, col: /photo|looking/.test(wd) ? K.GOLDT : P.cream }); xx += K.measure(wd + ' ', size, true); n++; } });
        // the voice line: amplitude follows the words being spoken
        let act = 0; for (const tw of wordT) act += Math.exp(-((t - tw - .12) ** 2) / .03); act = Math.min(1.2, act);
        const ly = 650; ctx.strokeStyle = rgba(AMBER.lit, .8); ctx.lineWidth = 3; ctx.beginPath();
        for (let x = 160; x <= 1760; x += 6) { const env = Math.sin(Math.PI * (x - 160) / 1600), y = ly + env * (act * 34 * Math.sin(x * .045 + t * 13) * Math.sin(x * .011 - t * 3) + 2 * Math.sin(x * .02 + t)); x === 160 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
        K.halo(ctx, 960, ly, 500, .12 + .12 * act, AMBER.base, AMBER.core);
        caps(ctx, 'ORIGINAL AUDIO', 1760, 700, 1, { size: 16, col: rgba(AMBER.lit, .8), align: 'right', spacing: .24 });
        ctx.restore();
      }
      // 2.35 the card: the needle struck out, the camera flash stays
      const cu = span(t, t35 - .1, t35 + .6) * (1 - span(t, r('2.36') - .7, r('2.36') - .1)); if (cu > 0) { const cx = 1240, cy = 470, k = expoOut(cu);
        ctx.save(); ctx.globalAlpha *= cu; ctx.fillStyle = rgba('#03061a', .5); ctx.fillRect(cx - 300 + 14, cy - 190 + 20, 600, 380); ctx.fillStyle = '#f1e6cc'; ctx.fillRect(cx - 300, cy - 190 + (1 - k) * 30, 600, 380);
        syringe(ctx, cx - 140, cy, 150, '#5a5466'); const st = span(t, tNeed - .15, tNeed + .35); if (st > 0) { ctx.strokeStyle = GOLD.shade; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx - 230, cy + 90); ctx.lineTo(cx - 230 + 180 * expoOut(st), cy + 90 - 180 * expoOut(st)); ctx.stroke(); }
        camIcon(ctx, cx + 140, cy + 10, 150, '#2a2236', span(t, tNeed + .3, tNeed + .7) * (.8 + .2 * Math.sin(t * 4)));
        caps(ctx, 'NO NEEDLE · ONE PHOTO', cx, cy + 160, span(t, tNeed + .3, tNeed + .8), { size: 20, col: '#5a4a35', align: 'center', spacing: .2 }); ctx.restore(); }
      K.say(ctx, t, { a: s.w("if he's right", 0, t35 + .1) - .1, a2: tNeed - .2, big: 'The most revealing test', big2: [['without a ', null], ['needle', K.GOLDT]], size: 72, y: 380, b: r('2.36') - .3 });
    } };

  // ================================================================ Q3 not one number · a set of readings · aging clocks · a clock can move · MR2 bar (2.36–2.40)
  const RD = [['heart', 57], ['liver', 63], ['brain', 55], ['lung', 61], ['kidney', 71], ['intestine', 59], ['pancreas', 60], ['artery', 64], ['immune', 51], ['muscle', 62], ['fat', 58]];
  const RX = 900, RW = 760, RY = (i) => 200 + i * 58, XV = (v, x0 = RX, w = RW) => x0 + clamp((v - 20) / 70) * w, KI = 4;
  const SCAT = RD.map((_, i) => { const a = i / 11 * Math.PI * 2 + .3; return [330 + Math.cos(a) * (170 + (i % 3) * 50), 520 + Math.sin(a) * (150 + (i % 2) * 60), (i % 2 ? 1 : -1) * .3]; });
  const MRt = Tm.MR ? Tm.MR(2) : r('2.40') + 3.8, BAR = [700, 520, 520, 40];
  const Q3 = { id: '2.36', out: { k: 'cut' },
    draw(ctx, t, s) {
      const t36 = r('2.36'), t37 = r('2.37'), t38 = r('2.38'), t39 = r('2.39'), t40 = r('2.40');
      const tOne = s.w('one number', 0, t36 + 1.2), tSet = s.w('readings', 0, t37 + .8), tCl = s.w('aging clocks', 0, t38 + 1.2), tMove = s.w('can move', 0, t39 + 3.4), tAhead = s.w('runs ahead', 0, t40 + 3);
      K.night(ctx, t, { glow: [960, 480, 1000, .38], stars: 40, seed: 31 }); K.dust(ctx, 31, 90, 960, 520, 820, 380, t, .7);
      const shat = span(t, tOne - .15, tOne + .2), fly = (i) => sineIO(span(t, tSet - .9 + i * .06, tSet + .1 + i * .06));
      const solo = sineIO(span(t, t39 - .2, t39 + 1.2)), raceU = sineIO(span(t, tAhead - 1.2, tAhead + .3)), toBar = sineIO(span(t, MRt - 1.7, MRt - .45));
      // the big 60, breaking into eleven numbers
      if (shat < 1) K.ageStamp(ctx, t, 330, 600, { u: span(t, r('2.36') - .25, r('2.36') + .45) * (1 - shat), from: 60, to: 60, size: 230, align: 'center', label: 'CALENDAR' });
      // eleven rulers (the readings); in 2.39 all but the kidneys fade and that one moves to the middle
      RD.forEach(([organ, v], i) => {
        const ru = span(t, tSet - .5 + i * .05, tSet + .3 + i * .05), isK = i === KI, fade = isK ? 0 : solo; if (ru <= 0 || fade >= 1) {} else {
          const y = isK ? lerp(RY(i), 560, solo) : RY(i), x0 = isK ? lerp(RX, 760, solo) : RX, w = isK ? lerp(RW, 960, solo) : RW;
          ctx.save(); ctx.globalAlpha *= (1 - fade) * (1 - toBar);
          let vv = v; if (isK) { const sl = span(t, tMove - .6, tMove + 1.8); vv = v + 6 * Math.sin(sl * Math.PI * 2) * (1 - sl * .3) + 17 * raceU; }
          const o = K.ageRuler(ctx, t, x0, y, w, { u: ru, ref: 60, v: fly(i) >= 1 ? vv : undefined, label: isK && raceU > 0 ? '' : undefined, col: vv > 60 ? ASH.lit : GOLD.lit, h: 5, r: 9, nums: isK && solo > .5, numSize: 20, ghost: isK && raceU > 0 ? 71 : undefined });
          K.organIcon(ctx, organ, x0 - 40, y, 32, { col: P.cream, a: ru * (1 - toBar) });
          ctx.restore();
          if (isK && raceU > 0 && toBar < 1) { const xa = XV(71, x0, w), xb = XV(vv, x0, w); ctx.save(); ctx.globalAlpha *= 1 - toBar; K.halo(ctx, xb, y, 60, .6 * raceU, GOLD.base, GOLD.core); ctx.fillStyle = K.lin(ctx, xa, 0, xb, 0, [[0, rgba(GOLD.base, .2)], [1, GOLD.lit]]); ctx.fillRect(xa, y - 6, xb - xa, 12); ctx.restore(); }
        }
        // the number of this reading: from the scatter of the 60 onto its marker
        const su = shat, f = fly(i); if (su > 0 && f < 1) { const [sx, sy, rot] = SCAT[i], x = lerp(lerp(330, sx, expoOut(su)), XV(v), f), y = lerp(lerp(560, sy, expoOut(su)), RY(i) - 24, f);
          ctx.save(); ctx.translate(x, y); ctx.rotate(rot * (1 - f)); K.T(ctx, String(v), 0, 0, { size: lerp(56, 22, f), serif: true, col: v > 60 ? ASH.lit : GOLD.lit, align: 'center' }); ctx.restore(); }
      });
      // AGING CLOCKS over the rulers
      const cl = span(t, tCl - .2, tCl + .4) * (1 - span(t, t39 - .2, t39 + .4)); if (cl > 0) caps(ctx, 'AGING CLOCKS · RULERS, NOT DIALS', RX - 60, 140, cl, { size: 26, col: CY.lit, spacing: .26 });
      // the birth certificate: one fixed date
      const bc = span(t, t39 + .1, t39 + .9) * (1 - span(t, MRt - 2.2, MRt - 1.4)); if (bc > 0) { const x = 130, y = 330 + (1 - expoOut(bc)) * 30; ctx.save(); ctx.globalAlpha *= bc;
        ctx.fillStyle = rgba('#03061a', .5); ctx.fillRect(x + 12, y + 16, 470, 330); ctx.fillStyle = '#f1e6cc'; ctx.fillRect(x, y, 470, 330); ctx.strokeStyle = rgba(GOLD.shade, .6); ctx.lineWidth = 3; ctx.strokeRect(x + 14, y + 14, 442, 302);
        caps(ctx, 'CERTIFICATE OF BIRTH', x + 235, y + 64, 1, { size: 20, col: '#5a4a35', align: 'center', spacing: .22 }); ctx.fillStyle = rgba('#5a4a35', .35); for (let k = 0; k < 3; k++) ctx.fillRect(x + 60, y + 100 + k * 26, 350, 3);
        caps(ctx, 'DATE OF BIRTH', x + 60, y + 210, 1, { size: 14, col: '#5a4a35', spacing: .2 }); K.T(ctx, '12 · 03 · 1966', x + 60, y + 258, { size: 40, serif: true, col: '#2a2236' });
        ctx.fillStyle = rgba(GOLD.base, .8); ctx.beginPath(); ctx.arc(x + 400, y + 250, 34, 0, 7); ctx.fill(); ctx.restore(); }
      // the MR2 bar: the gold trail of the racing marker becomes the bar at the centre (520 × 40), alone at the cut
      if (toBar > 0) { const y0 = 560, x0 = 760, w0 = 960, xa = XV(71, x0, w0), xb = XV(88, x0, w0); const gr = 1 - .035 * (1 - span(t, MRt - .45, MRt)), bx = lerp(xa, BAR[0] + BAR[2] * (1 - gr) / 2, toBar), by = lerp(y0 - 6, BAR[1] + BAR[3] * (1 - gr) / 2, toBar), bw = lerp(xb - xa, BAR[2] * gr, toBar), bh = lerp(12, BAR[3] * gr, toBar);   // the bar still grows by a hair into the cut
        K.halo(ctx, bx + bw / 2, by + bh / 2, 360 + 30 * Math.sin(t * 3.1), .45 * toBar * (.8 + .2 * Math.sin(t * 4.3)), GOLD.base, GOLD.core); ctx.fillStyle = K.lin(ctx, 0, by, 0, by + bh, [[0, GOLD.core], [.45, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, bh / 2); ctx.fill();
        // a slow sheen runs along the bar (it never stands still, also on the last frame before the cut)
        const shx = bx + ((t * .55) % 1) * bw; ctx.save(); ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, bh / 2); ctx.clip(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, shx - 90, 0, shx + 90, 0, [[0, rgba(GOLD.core, 0)], [.5, rgba(GOLD.core, .45 * toBar)], [1, rgba(GOLD.core, 0)]]); ctx.fillRect(shx - 90, by, 180, bh); ctx.restore(); }
      K.say(ctx, t, { a: s.a + .2, a2: tOne - .1, b: t37 + .1, big: 'Your age', big2: [["isn't ", null], ['one number', K.GOLDT]], size: 80, y: 220 });
      K.say(ctx, t, { a: tSet - .3, b: t38 + .05, big: 'A set of readings', size: 72, y: 220 });
      K.say(ctx, t, { a: tCl - .1, b: t39 - .1, big: [['Aging ', null], ['clocks', K.GOLDT]], size: 84, y: 220 });
      K.say(ctx, t, { a: tMove - .2, ca: tMove + .3, b: t40 + .1, big: [['A clock can ', null], ['move', K.GOLDT]], caps: 'A BIRTH DATE CANNOT', size: 76, y: 220 });
      K.say(ctx, t, { a: s.w('what is actually moving', 0, t40 + .2) - .1, b: MRt - .5, big: 'What is moving?', size: 84, y: 220 });
    } };
  return [Q1, Q2, Q3];
}
